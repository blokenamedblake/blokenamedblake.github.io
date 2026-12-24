// Builds the Latham world from data.json. Units: metres. x = east, z = south, y = up.
"use strict";
const World = (() => {
  const T = THREE, W = {};
  const X0 = -1240, Z0 = -1400, STEP = 4, NX = 621, NZ = 681;      // fine height grid
  const CH = 128, SX = 1240 * 2, SZ = 680 * 4;                     // ground chunk size, world size
  const SUN = { x: .55, z: .62 };                                  // shadow direction (sun in the north-west)
  const H = new Float32Array(NX * NZ);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const hash = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
  const pts = a => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 10, a[i + 1] / 10]); return r; };
  const inside = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const segD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  W.inside = inside; W.segD = segD;

  // ---------- heights ----------
  function heightAt(x, z) {
    let u = (x - X0) / STEP, v = (z - Z0) / STEP;
    u = Math.max(0, Math.min(NX - 1.001, u)); v = Math.max(0, Math.min(NZ - 1.001, v));
    const i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * NX + i;
    return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + NX] * (1 - a) + H[k + NX + 1] * a) * b;
  }
  W.height = heightAt; const gy = (x, z) => heightAt(x, z) + (Hi.drop ? Hi.drop(x, z) : 0); W.gy = gy;
  function buildHeights([, x0, z0, st, nc, nr, e]) {
    const g = (i, j) => e[Math.max(0, Math.min(nr - 1, j)) * nc + Math.max(0, Math.min(nc - 1, i))] / 100;
    const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const u = i * STEP / st, v = j * STEP / st, a = Math.floor(u), b = Math.floor(v), r = [];
      for (let q = -1; q < 3; q++) r.push(cr(g(a - 1, b + q), g(a, b + q), g(a + 1, b + q), g(a + 2, b + q), u - a));
      H[j * NX + i] = cr(r[0], r[1], r[2], r[3], v - b);
    }
  }
  function carve(poly, depth, soft, closed) {
    const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
    const i0 = Math.max(0, Math.floor((Math.min(...xs) - soft - X0) / STEP)), i1 = Math.min(NX - 1, Math.ceil((Math.max(...xs) + soft - X0) / STEP));
    const j0 = Math.max(0, Math.floor((Math.min(...ys) - soft - Z0) / STEP)), j1 = Math.min(NZ - 1, Math.ceil((Math.max(...ys) + soft - Z0) / STEP));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = X0 + i * STEP, z = Z0 + j * STEP; let f = 0;
      let d = 1e9; for (let k = 0; k < poly.length - (closed ? 0 : 1); k++) d = Math.min(d, segD(x, z, poly[k], poly[(k + 1) % poly.length]));
      const rim = closed ? .4 : 1; // banks meet the water at its edge, then drop to the bed
      if (closed && inside(x, z, poly)) f = rim + (1 - rim) * Math.min(1, d / 4); else if (d < soft) f = rim * (1 - d / soft);
      if (f) H[j * NX + i] -= depth * f;
    }
  }

  // ---------- collision and lookup grid ----------
  const CG = 8, cgrid = new Map(), key = (a, b) => a * 4096 + b;
  function addSeg(ax, az, bx, bz) {
    const s = [ax, az, bx, bz], n = Math.ceil(Math.hypot(bx - ax, bz - az) / 4) + 1, done = new Set();
    for (let i = 0; i <= n; i++) { const k = key(Math.floor((ax + (bx - ax) * i / n) / CG) + 2048, Math.floor((az + (bz - az) * i / n) / CG) + 2048); if (!done.has(k)) { done.add(k); cgrid.has(k) ? cgrid.get(k).push(s) : cgrid.set(k, [s]); } }
  }
  W.collide = (p, R) => {
    for (let it = 0; it < 3; it++) {
      const a = Math.floor(p.x / CG) + 2048, b = Math.floor(p.z / CG) + 2048; let hit = false;
      for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of cgrid.get(key(a + i, b + j)) || []) {
        const dx = s[2] - s[0], dz = s[3] - s[1], L = dx * dx + dz * dz, t = L ? Math.max(0, Math.min(1, ((p.x - s[0]) * dx + (p.z - s[1]) * dz) / L)) : 0;
        const nx = p.x - s[0] - t * dx, nz = p.z - s[1] - t * dz, d = Math.hypot(nx, nz), r = R + (L ? 0 : .25);
        if (d < r && d > 1e-6) { p.x += nx / d * (r - d); p.z += nz / d * (r - d); hit = true; }
      }
      if (!hit) break;
    }
  };
  W.inBuilding = (x, z) => W.blds.some(b => !b.open && x > b.bb[0] && x < b.bb[2] && z > b.bb[1] && z < b.bb[3] && inside(x, z, b.p));

  // ---------- decks (bridges, stepping stones) ----------
  const decks = [];
  W.ground = (x, z) => {
    let h = gy(x, z);
    for (const d of decks) if (x > d.bb[0] && x < d.bb[2] && z > d.bb[1] && z < d.bb[3]) for (let i = 1; i < d.p.length; i++) {
      const a = d.p[i - 1], b = d.p[i], dx = b[0] - a[0], dz = b[1] - a[1], t = ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz);
      if (t >= -.02 && t <= 1.02 && segD(x, z, a, b) < d.w / 2) h = Math.max(h, a[2] + (b[2] - a[2]) * t);
    }
    return h;
  };

  // ---------- geometry helper ----------
  class Geo {
    constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
    tri(a, b, c, col, ua, ub, uc) {
      const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2];
      let nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      this.p.push(...a, ...b, ...c); this.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      if (typeof col === 'function') this.c.push(...col(a), ...col(b), ...col(c)); else for (let i = 0; i < 3; i++) this.c.push(col[0], col[1], col[2]);
      this.u.push(...(ua || [0, 0]), ...(ub || [0, 0]), ...(uc || [0, 0]));
    }
    quad(a, b, c, d, col, w = 1, h = 1) { this.tri(a, b, c, col, [0, 0], [w, 0], [w, h]); this.tri(a, c, d, col, [0, 0], [w, h], [0, h]); }
    tri3(a, b, c, d, u0, u1) { const k = [1, 1, 1]; this.tri(a, b, c, k, [u0, 0], [u1, 0], [u1, 1]); this.tri(a, c, d, k, [u0, 0], [u1, 1], [u0, 1]); }
    box(x, y, z, sx, sy, sz, col, ang = 0) {
      const c = Math.cos(ang), s = Math.sin(ang), P = (a, b, d) => [x + a * sx / 2 * c - d * sz / 2 * s, y + b * sy, z + a * sx / 2 * s + d * sz / 2 * c];
      const f = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let i = 0; i < 4; i++) { const a = f[i], b = f[(i + 1) % 4]; this.quad(P(b[0], 0, b[1]), P(a[0], 0, a[1]), P(a[0], 1, a[1]), P(b[0], 1, b[1]), col); }
      this.quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), col);
    }
    mesh(mat) {
      if (!this.p.length) return null; const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2));
      g.computeBoundingSphere(); const m = new T.Mesh(g, mat); m.matrixAutoUpdate = false; return m;
    }
  }
  const col = h => { const c = new T.Color(h); return [c.r, c.g, c.b]; };
  const tint = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
  const canvasTex = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const cells = new Map(), CELL = 192;
  const cell = (x, z) => { const a = Math.floor(x / CELL), b = Math.floor(z / CELL), k = a + ',' + b; if (!cells.has(k)) cells.set(k, { x: (a + .5) * CELL, z: (b + .5) * CELL, wall: new Geo, render: new Geo, roof: new Geo, metal: new Geo, glass: new Geo, fence: new Geo, plain: new Geo, roofP: new Geo, metalP: new Geo, trees: [[], [], [], []], grp: new T.Group }); return cells.get(k); };

  // ---------- buildings ----------
  const BRICK = ['#a87c6c', '#94796b', '#d6c4a4', '#b08a74', '#c2a486', '#9c8172', '#dccdb2', '#a4705e', '#b59c88'].map(col), RENDER = ['#d9d3c5', '#cfc8b8', '#b9b6ae', '#e4e0d6'].map(col);
  const ROOF = ['#8c4a35', '#6b4a3e', '#4b4d50', '#7a3f31', '#5d5a57', '#9a5a40', '#3f4a4c'].map(col);
  W.blds = []; const EST = [];
  function building(r, idx) {
    const [, kind, est, name, poly, ang4, rr] = r, p = pts(poly), n = p.length, ang = ang4 / 1e4;
    let mn = 1e9, mx = -1e9, cx = 0, cz = 0; const bb = [1e9, 1e9, -1e9, -1e9];
    for (const q of p) { const h = heightAt(q[0], q[1]); mn = Math.min(mn, h); mx = Math.max(mx, h); cx += q[0] / n; cz += q[1] / n; bb[0] = Math.min(bb[0], q[0]); bb[1] = Math.min(bb[1], q[1]); bb[2] = Math.max(bb[2], q[0]); bb[3] = Math.max(bb[3], q[1]); }
    const c = cell(cx, cz), h1 = hash(cx, cz), h2 = hash(cz, cx), fl = mn + (mx - mn) * .8 + .15, eh = kind === 's' ? 2.2 : kind === 'c' ? 3.6 : 2.55, e = fl + eh;
    const wc = kind === 's' ? col('#b9b7a8') : tint(BRICK[h1 * BRICK.length | 0], .9 + h2 * .2), rc = kind === 'c' ? col('#8f9698') : tint(ROOF[h2 * ROOF.length | 0], .9 + h1 * .2);
    const real = W.H && W.H.roof[idx], roofC = real ? Hi.lin(...real) : rc;
    const b = { p, bb, name, est, kind, roof: real ? `rgb(${real})` : '', x: cx, z: cz, e, rects: [], ang }; W.blds.push(b);
    let run = 0;
    for (let i = 0; i < n; i++) {
      const A = p[i], B = p[(i + 1) % n], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < .05) continue;
      // polygon runs anticlockwise in (x,z), so the outside is on this side
      const ox = (B[1] - A[1]) / L, oz = -(B[0] - A[0]) / L, y0 = mn - .6;
      c.wall.quad([B[0], y0, B[1]], [A[0], y0, A[1]], [A[0], e, A[1]], [B[0], e, B[1]], wc, L / 1.2, (e - y0) / 1.2);
      addSeg(A[0], A[1], B[0], B[1]);
      if (kind !== 's' && L > 2.6) {
        const k = Math.max(1, Math.floor(L / (kind === 'c' ? 3.2 : 4)));
        for (let j = 0; j < k; j++) {
          const door = kind === 'h' && L > 7 && j === (k >> 1) && i % 2 === 0, t = (j + .5) / k, w = door ? .5 : Math.min(1.1, L / k * .33), lo = door ? .02 : .9, hi = door ? 2.1 : kind === 'c' ? 2.7 : 2.1;
          const px = A[0] + (B[0] - A[0]) * t, pz = A[1] + (B[1] - A[1]) * t, dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
          Hi.opening(c, px, pz, dx, dz, ox, oz, fl, lo, hi, w, door, hash(cx, cz * 1.7));
        }
      }
      run += L;
    }
    const ca = Math.cos(ang), sa = Math.sin(ang), P = (x, z, y) => [x * ca - z * sa, y, x * sa + z * ca], ov = kind === 's' ? .15 : .5, TN = kind === 's' ? .15 : .42;
    for (let i = 0; i < rr.length; i += 4) {
      const x0 = rr[i] / 10 - ov, z0 = rr[i + 1] / 10 - ov, x1 = rr[i + 2] / 10 + ov, z1 = rr[i + 3] / 10 + ov, w = x1 - x0, d = z1 - z0, m = Math.min(w, d) / 2, y = e + m * TN;
      b.rects.push([x0, z0, x1, z1]);
      const r0 = w >= d ? [x0 + m, z0 + m] : [x0 + m, z0 + m], r1 = w >= d ? [x1 - m, z0 + m] : [x0 + m, z1 - m];
      const a0 = P(x0, z0, e), a1 = P(x1, z0, e), a2 = P(x1, z1, e), a3 = P(x0, z1, e), R0 = P(r0[0], r0[1], y), R1 = P(r1[0], r1[1], y), S = m / Math.cos(Math.atan(TN));
      const tr = (q, a, bb2, L) => c.roof.tri(a, bb2, q, roofC, [0, 0], [L, 0], [L / 2, S]);
      const qd = (a, bb2, q, q2, L) => { c.roof.tri(a, bb2, q, roofC, [0, 0], [L, 0], [L - m, S]); c.roof.tri(a, q, q2, roofC, [0, 0], [L - m, S], [m, S]); };
      if (w >= d) { qd(a1, a0, R0, R1, w); qd(a3, a2, R1, R0, w); tr(R0, a0, a3, d); tr(R1, a2, a1, d); }
      else { qd(a0, a3, R1, R0, d); qd(a2, a1, R0, R1, d); tr(R0, a1, a0, w); tr(R1, a3, a2, w); }
      if (kind !== 's') { const rk = tint(roofC, .8); Hi.ridge(c.plain, R0, R1, rk); for (const [q, s] of w >= d ? [[a0, R0], [a3, R0], [a1, R1], [a2, R1]] : [[a0, R0], [a1, R0], [a2, R1], [a3, R1]]) Hi.ridge(c.plain, q, s, rk); }
      const fc = col('#e9e4d6'), dn = q => [q[0], q[1] - .16, q[2]];
      for (const [q, s] of [[a0, a1], [a1, a2], [a2, a3], [a3, a0]]) { c.plain.quad(dn(s), dn(q), q, s, fc); if (kind === 'h') Hi.gutter(c.plain, q, s, e, fc); }
      c.plain.quad(dn(a0), dn(a1), dn(a2), dn(a3), col('#cfcabb'));
    }
    if (!rr.length) {
      const sh = p.map(q => new T.Vector2(q[0], q[1]));
      for (const f of T.ShapeUtils.triangulateShape(sh, [])) { const q = f.map(i => [p[i][0], e, p[i][1]]); c.plain.tri(q[2], q[1], q[0], roofC); c.plain.tri(q[0], q[1], q[2], roofC); }
    }
    if (est) EST.push([cx, e + 3.4, cz]);
  }
  // ---------- houses traced from aerial photos ----------
  // wing = [type, colour, A, B, C]: rectangle on side AB, out to C. h hip, g gable, F flat with walls, f open carport, s shed
  function house(r) {
    const metal = r[1], TN = .4, W2 = r[2].map(w => {
      const [ax, az, bx, bz, cx, cz] = w.slice(2).map(v => v / 10), L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L; let vx = -uz, vz = ux, d = (cx - ax) * vx + (cz - az) * vz; const fl = d < 0; if (fl) { d = -d; vx = -vx; vz = -vz; }
      const P = (u, v) => [ax + ux * u + vx * v, az + uz * u + vz * v]; let ring = [P(0, 0), P(L, 0), P(L, d), P(0, d)]; if (fl) ring.reverse();
      return { t: w[0], c: tint(col(w[1]), .95), L, d, P, ring, uv: (x, z) => [(x - ax) * ux + (z - az) * uz, (x - ax) * vx + (z - az) * vz] };
    });
    const base = ws => { let a = 1e9, b = -1e9; for (const w of ws) for (const q of w.ring) { const h = heightAt(q[0], q[1]); a = Math.min(a, h); b = Math.max(b, h); } return [a, a + (b - a) * .8 + .15]; };
    const main = W2.filter(w => 'hgF'.includes(w.t)), [mn, fl] = base(main), e = fl + 2.55, wh = (house.n = (house.n || 0) + 1) * .618 % 1, wc = metal ? RENDER[wh * RENDER.length | 0] : BRICK[wh * BRICK.length | 0], h1 = hash(main[0].ring[0][1], 3);
    const cells0 = main[0].ring[0], inWing = (x, z, me) => main.some(w => { if (w === me) return false; const [u, v] = w.uv(x, z); return u > .1 && u < w.L - .1 && v > .1 && v < w.d - .1; });
    const topAt = (x, z) => { let y = e; for (const w of main) { const [u, v] = w.uv(x, z); if (u < -.3 || v < -.3 || u > w.L + .3 || v > w.d + .3 || w.t === 'F') continue; y = Math.max(y, e + TN * Math.max(0, w.t === 'g' ? Math.min(v, w.d - v) : Math.min(u, v, w.L - u, w.d - v))); } return y; };
    for (const w of W2) {
      const c = cell(w.ring[0][0], w.ring[0][1]), open = w.t === 'f', shed = w.t === 's', [m2, f2] = shed || open ? base([w]) : [mn, fl], E = shed ? f2 + 2.3 : open ? Math.max(f2, m2 + .3) + 2.35 : e, G = metal || shed || open ? c.metalP : c.roofP, inset = open || shed || w.t === 'F' ? .05 : .5, { L, d, P } = w, Q = (u, v, y) => { const q = P(u, v); return [q[0], y, q[1]]; };
      const mu = P(L / 2, d / 2), ku = Math.max(.5, (L - 1.9) / L), kv = Math.max(.5, (d - 1.9) / d), pc = q => { const [u, v] = w.uv(q[0], q[2]), s = P(L / 2 + (u - L / 2) * ku, d / 2 + (v - d / 2) * kv); return [...Hi.uv(s[0], s[1]), 0]; };
      const up = (a, b2, q, ua, ub, uc) => { const n = (b2[2] - a[2]) * (q[0] - a[0]) - (b2[0] - a[0]) * (q[2] - a[2]); n > 0 ? G.tri(a, b2, q, pc, ua, ub, uc) : G.tri(a, q, b2, pc, ua, uc, ub); };
      if (open) {
        const tk = .14; { const uc = tint(col('#b9b4a6'), .9), bc = col('#8f887a'); c.metal.quad(Q(0, d, E), Q(L, d, E), Q(L, 0, E), Q(0, 0, E), uc, L / 1.2, d / 1.2); const nb = Math.max(2, Math.round((L > d ? L : d) / 1.8)); for (let i = 0; i <= nb; i++) { const f = i / nb, q = L > d ? [[L * f, .05], [L * f, d - .05]] : [[.05, d * f], [L - .05, d * f]], o = L > d ? [.035, 0] : [0, .035], A = s => Q(q[0][0] + o[0] * s, q[0][1] + o[1] * s, E - .13), B2 = s => Q(q[1][0] + o[0] * s, q[1][1] + o[1] * s, E - .13), U = v => [v[0], E, v[2]]; for (const s of [-1, 1]) { c.plain.quad(A(s), B2(s), U(B2(s)), U(A(s)), bc); c.plain.quad(B2(s), A(s), U(A(s)), U(B2(s)), bc); } c.plain.quad(A(1), B2(1), B2(-1), A(-1), tint(bc, .8)); c.plain.quad(B2(1), A(1), A(-1), B2(-1), tint(bc, .8)); } }
        up(Q(0, 0, E + tk), Q(L, 0, E + tk), Q(L, d, E + tk), [0, 0], [L, 0], [L, d]); up(Q(0, 0, E + tk), Q(L, d, E + tk), Q(0, d, E + tk), [0, 0], [L, d], [0, d]);
        for (const [a, b2] of [[[0, 0], [L, 0]], [[L, 0], [L, d]], [[L, d], [0, d]], [[0, d], [0, 0]]]) { const q = [Q(...a, E), Q(...b2, E), Q(...b2, E + tk), Q(...a, E + tk)], k = col('#e4e2da'); c.plain.quad(...q, k); c.plain.quad(q[1], q[0], q[3], q[2], k); }
        for (const [u, v] of [[.15, .15], [L - .15, .15], [L - .15, d - .15], [.15, d - .15]]) { const q = P(u, v); if (!inWing(q[0], q[1])) { const y = heightAt(q[0], q[1]); c.plain.box(q[0], y - .1, q[1], .1, E - y + .1, .1, col('#d8d6cc')); } }
      } else {
        // walls, outward facing; ring runs the same way as the mapped buildings
        const cx = (w.ring[0][0] + w.ring[2][0]) / 2, cz = (w.ring[0][1] + w.ring[2][1]) / 2, ring = w.ring.map((q, i) => { const n = w.ring[(i + 1) % 4], p = w.ring[(i + 3) % 4], l1 = Math.hypot(n[0] - q[0], n[1] - q[1]), l2 = Math.hypot(p[0] - q[0], p[1] - q[1]); return [q[0] + ((n[0] - q[0]) / l1 + (p[0] - q[0]) / l2) * inset, q[1] + ((n[1] - q[1]) / l1 + (p[1] - q[1]) / l2) * inset]; }), WC = shed ? tint(w.c, .85) : wc, wg = shed ? c.metal : metal ? c.render : c.wall, y0 = m2 - .6, us = shed ? 1.2 : 1.2;
        for (let i = 0; i < 4; i++) {
          const A = ring[i], B = ring[(i + 1) % 4], l = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / l, dz = (B[1] - A[1]) / l, ox = dz, oz = -dx; addSeg(A[0], A[1], B[0], B[1]);
          wg.quad([B[0], y0, B[1]], [A[0], y0, A[1]], [A[0], E, A[1]], [B[0], E, B[1]], WC, l / us, (E - y0) / us);
          const isEnd = Math.abs(l + 2 * inset - d) < .02 && Math.abs(dx * (P(1, 0)[0] - P(0, 0)[0]) + dz * (P(1, 0)[1] - P(0, 0)[1])) < .1;
          if (w.t === 'g' && isEnd || shed && isEnd) { const T2 = shed ? .18 : TN, y = E + (d / 2) * T2 - .06; { const g3 = shed ? wg : c.render, gc = shed ? WC : metal ? tint(WC, .92) : [col('#d8cfba'), col('#8a6f58'), col('#e4e0d4'), col('#a89a84')][wh * 4 | 0], mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2; g3.tri([B[0], E, B[1]], [A[0], E, A[1]], [mx, y, mz], gc, [0, 0], [l / us, 0], [l / us / 2, (y - E) / us]); if (!shed) { for (let h = .22; h < y - E - .05; h += .22) { const f = 1 - h / (y - E), o = .012, q = (s, yy) => [mx + (s < 0 ? A[0] - mx : B[0] - mx) * f + ox * o, yy, mz + (s < 0 ? A[1] - mz : B[1] - mz) * f + oz * o]; c.plain.quad(q(1, E + h - .02), q(-1, E + h - .02), q(-1, E + h), q(1, E + h), tint(gc, .62)); } const e2 = inset + .03, q = (s, yy, t) => [mx + (s < 0 ? A[0] - dx * inset - mx : B[0] + dx * inset - mx) * t + ox * e2, yy, mz + (s < 0 ? A[1] - dz * inset - mz : B[1] + dz * inset - mz) * t + oz * e2], top = E + (d / 2) * T2, bc = col(h1 < .5 ? '#ece8dc' : '#7a6553'); for (const s of [-1, 1]) { const a = q(s, E - .16, 1), b2 = q(s, top - .16, 0), c2 = q(s, top + .05, 0), d2 = q(s, E + .05, 1); c.plain.quad(a, b2, c2, d2, bc); c.plain.quad(b2, a, d2, c2, bc); } } } }
          if (shed && isEnd && i > 1) { const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], hw = Math.min(1.4, l * .32), o = .04; if (l > 2) c.plain.quad([m[0] + dx * hw + ox * o, f2, m[1] + dz * hw + oz * o], [m[0] - dx * hw + ox * o, f2, m[1] - dz * hw + oz * o], [m[0] - dx * hw + ox * o, f2 + 2, m[1] - dz * hw + oz * o], [m[0] + dx * hw + ox * o, f2 + 2, m[1] + dz * hw + oz * o], tint(w.c, .7)); }
          if (shed) continue;
          if (l > 3.4 && w.t !== 'F') { const mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2; if (!inWing(mx + ox * .7, mz + oz * .7, w) && r[5].some(v => { const p = pts(v[1]); return [.9, 1.6].some(o => inside(mx + ox * o, mz + oz * o, p)); })) { Hi.garage(c, A, B, dx, dz, ox, oz, fl, l, h1); continue; } }
          const k = Math.max(1, Math.floor(l / 3.8)); if (l < 2) continue;
          for (let j = 0; j < k; j++) {
            const t = (j + .5) / k, px = A[0] + (B[0] - A[0]) * t, pz = A[1] + (B[1] - A[1]) * t; if (inWing(px, pz, w) || inWing(px + ox * .7, pz + oz * .7, w)) continue;
            const door = w === main[0] && k > 2 && j === (k >> 1) && i % 2 === 0, hw = door ? .5 : Math.min(1, l / k * .32), lo = door ? .02 : .9, hi = 2.1;
            Hi.opening(c, px, pz, dx, dz, ox, oz, fl, lo - (j % 2 ? 0 : .35 * (h1 > .4)), hi, hw * (door ? 1 : 1.15), door, h1);
          }
        }
        if (w.t === 'F') { up(Q(0, 0, E + .15), Q(L, 0, E + .15), Q(L, d, E + .15), [0, 0], [L, 0], [L, d]); up(Q(0, 0, E + .15), Q(L, d, E + .15), Q(0, d, E + .15), [0, 0], [L, d], [0, d]); }
        else {
          const T2 = shed ? .18 : TN, long = L >= d, m = Math.min(L, d) / 2, hip = w.t === 'h', y = E + (hip ? m : d / 2) * T2, S = (hip ? m : d / 2) * Math.hypot(1, T2);
          const a0 = Q(0, 0, E), a1 = Q(L, 0, E), a2 = Q(L, d, E), a3 = Q(0, d, E);
          if (!hip) { const r0 = Q(0, d / 2, y), r1 = Q(L, d / 2, y); up(a0, a1, r1, [0, 0], [L, 0], [L, S]); up(a0, r1, r0, [0, 0], [L, S], [0, S]); up(a3, a2, r1, [0, 0], [L, 0], [L, S]); up(a3, r1, r0, [0, 0], [L, S], [0, S]); }
          else { const r0 = long ? Q(m, d / 2, y) : Q(L / 2, m, y), r1 = long ? Q(L - m, d / 2, y) : Q(L / 2, d - m, y), qd = (a, b2, q, p, l) => { up(a, b2, q, [0, 0], [l, 0], [l - m, S]); up(a, q, p, [0, 0], [l - m, S], [m, S]); }, tr = (a, b2, q, l) => up(a, b2, q, [0, 0], [l, 0], [l / 2, S]); if (long) { qd(a0, a1, r1, r0, L); qd(a3, a2, r1, r0, L); tr(a0, a3, r0, d); tr(a1, a2, r1, d); } else { qd(a0, a3, r1, r0, d); qd(a1, a2, r1, r0, d); tr(a0, a1, r0, L); tr(a3, a2, r1, L); } }
          if (!shed) { const rk = metal ? tint(w.c, .95) : tint(w.c, .72); const Rg = (p, q) => Hi.ridge(c.plain, p, q, rk); if (!hip) Rg(Q(0, d / 2, y), Q(L, d / 2, y)); else { const r0 = long ? Q(m, d / 2, y) : Q(L / 2, m, y), r1 = long ? Q(L - m, d / 2, y) : Q(L / 2, d - m, y); Rg(r0, r1); for (const [p, q] of long ? [[a0, r0], [a3, r0], [a1, r1], [a2, r1]] : [[a0, r0], [a1, r0], [a2, r1], [a3, r1]]) Rg(p, q); } const cw = (a1[0] - a0[0]) * (a3[2] - a0[2]) - (a1[2] - a0[2]) * (a3[0] - a0[0]) > 0, E4 = cw ? [[a0, a1], [a1, a2], [a2, a3], [a3, a0]] : [[a1, a0], [a2, a1], [a3, a2], [a0, a3]]; E4.forEach(([p, q], i) => { if (hip || (i % 2 === 0)) Hi.gutter(c.plain, p, q, E, col(metal ? '#8d9396' : h1 < .5 ? '#ece8dc' : '#6d5a4a')); }); }
          const k = col(shed ? '#c9c9c4' : h1 < .5 ? '#ece8dc' : '#7a6553'), dn = q => [q[0], q[1] - .15, q[2]]; for (const [q, p] of [[a0, a1], [a1, a2], [a2, a3], [a3, a0]]) { c.plain.quad(dn(q), dn(p), p, q, k); c.plain.quad(dn(p), dn(q), q, p, k); }
          c.plain.quad(dn(a0), dn(a1), dn(a2), dn(a3), tint(k, .85)); c.plain.quad(dn(a3), dn(a2), dn(a1), dn(a0), tint(k, .85));
        }
      }
      const bb = bbOf(w.ring, 0); W.blds.push({ p: w.ring, bb, name: '', est: 0, open, kind: open || shed ? 's' : 'h', roof: r[2][W2.indexOf(w)][1], x: (bb[0] + bb[2]) / 2, z: (bb[1] + bb[3]) / 2, e: E, rects: [], ang: 0 });
    }
    // solar panels lie on whatever roof is under them
    for (const s of r[3]) { const [ax, az, bx, bz, cx, cz] = s.map(v => v / 10), L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, d = (cx - ax) * -uz + (cz - az) * ux, c = cell(ax, az), k = col('#1c2b45'), n = Math.max(1, Math.round(L / 1.1)), q = Math.max(1, Math.round(Math.abs(d) / 1.1)), P = (u, v) => { const x = ax + ux * u - uz * v, z = az + uz * u + ux * v; return [x, topAt(x, z) + .1, z]; };
      for (let i = 0; i < n; i++) for (let j = 0; j < q; j++) { const g = .04, a = P((i + g) * L / n, (j + g) * d / q), b2 = P((i + 1 - g) * L / n, (j + g) * d / q), e2 = P((i + 1 - g) * L / n, (j + 1 - g) * d / q), f = P((i + g) * L / n, (j + 1 - g) * d / q); c.plain.quad(a, b2, e2, f, k); c.plain.quad(f, e2, b2, a, k); } }
    for (const p of r[4]) { const q = pts(p), mx = q.reduce((a, b2) => a + b2[0], 0) / q.length, mz = q.reduce((a, b2) => a + b2[1], 0) / q.length; fill(17, q.map(a => [mx + (a[0] - mx) * 1.35, mz + (a[1] - mz) * 1.35]), '#d6d0c2'); fill(18, q, '#3f9fc9'); }
    for (const [c, p] of r[5]) fill(20, pts(p), c);
    for (const [x, z, R2] of r[6].map(v => v.map(a => a / 10))) { const c = cell(x, z).plain, y = heightAt(x, z); for (let i = 0; i < 10; i++) { const a = i * .628, b2 = a + .628, V = (q, k, h) => [x + Math.cos(q) * R2 * k, y + h, z + Math.sin(q) * R2 * k]; c.tri(V(b2, .85, .8), V(a, .85, .8), [x, y + .8, z], col('#22262a')); c.quad(V(b2, 1, .82), V(a, 1, .82), V(a, .85, .82), V(b2, .85, .82), col('#2f7fc4')); if (i % 3 === 0) c.box(V(a, .95, 0)[0], y, V(a, .95, 0)[2], .06, .8, .06, col('#8a9296')); } }
  }
  function solar(b) {
    if (!b || !b.rects.length || b.sol) return; b.sol = 1;
    const r = b.rects.reduce((a, q) => (q[2] - q[0]) * (q[3] - q[1]) > (a[2] - a[0]) * (a[3] - a[1]) ? q : a), ca = Math.cos(b.ang), sa = Math.sin(b.ang), w = r[2] - r[0], d = r[3] - r[1], m = Math.min(w, d) / 2;
    let best = null;
    for (const [nx, nz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { const wz = nx * sa + nz * ca, side = nx ? d : w, s = -wz + (side > 2 * m + 1 ? .35 : 0); if (!best || s > best.s) best = { s, nx, nz, side }; }
    const { nx, nz, side } = best, mx = (r[0] + r[2]) / 2, mz = (r[1] + r[3]) / 2, ex = nx ? (nx < 0 ? r[0] : r[2]) : mx, ez = nz ? (nz < 0 ? r[1] : r[3]) : mz, hw = Math.max(.9, Math.min(3.2, side / 2 - m * .75)), c = cell(b.x, b.z);
    const P = (s, t) => { const x = ex - nx * t + (nz ? s : 0), z = ez - nz * t + (nx ? s : 0); return [x * ca - z * sa, b.e + t * .42 + .09, x * sa + z * ca]; };
    const t0 = m * .25, t1 = m * .78, q = [P(-hw, t0), P(hw, t0), P(hw, t1), P(-hw, t1)], k = col('#1b2a44');
    c.plain.quad(q[0], q[1], q[2], q[3], k); c.plain.quad(q[1], q[0], q[3], q[2], k);
  }

  // ---------- ground painting ----------
  const AREA = { grassland: '#a39c62', park: '#8f9e58', school: '#a7a468', grass: '#93a35a', wood: '#7f8a4c', wet: '#6f8553', rock: '#a39a88', boulder: '#8f877a', play: '#c69f66', parking: '#6d6e6e', pitch: '#6f9c48', water: '#5f6b4a' };
  const layers = [];                                         // {bb, path, fill|stroke, w, dash}
  const bbOf = (p, m) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const q of p) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } return [b[0] - m, b[1] - m, b[2] + m, b[3] + m]; };
  const P2 = (p, close) => { const q = new Path2D; p.forEach((a, i) => i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1])); if (close) q.closePath(); return q; };
  const fill = (z, p, c) => layers.push({ z, bb: bbOf(p, 0), path: P2(p, 1), fill: c });
  const line = (z, p, c, w, dash) => layers.push({ z, bb: bbOf(p, w), path: P2(p), stroke: c, w, dash });
  const shade = [];                                          // {bb, add(path)}
  let noise = null, blotch = null;
  function makeNoise() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), d = g.createImageData(256, 256);
    for (let i = 0; i < 65536; i++) { const v = rnd() < .5 ? 0 : 255; d.data[i * 4] = d.data[i * 4 + 1] = v; d.data[i * 4 + 2] = v * .6; d.data[i * 4 + 3] = rnd() * 34; } g.putImageData(d, 0, 0); blotch = document.createElement('canvas'); blotch.width = blotch.height = 256; const g2 = blotch.getContext('2d');
    for (let i = 0; i < 40; i++) { const x = rnd() * 256, y = rnd() * 256, r = 14 + rnd() * 34; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); q.addColorStop(0, i % 2 ? 'rgba(225,205,120,.16)' : 'rgba(60,85,35,.14)'); q.addColorStop(1, 'rgba(0,0,0,0)'); for (const k of [g, g2]) { k.fillStyle = q; k.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } } }
    noise = c;
  }
  function paint(g, x0, z0, w, h, s, items, sh) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#9b9c5c'; g.fillRect(0, 0, w, h);
    const M = () => g.setTransform(s, 0, 0, s, -x0 * s, -z0 * s); g.lineJoin = 'round'; let noised = false;
    const nz = () => { noised = true; const ns = s < 1 ? 90 / 256 : 12 / 256; g.save(); g.setTransform(s * ns, 0, 0, s * ns, 0, 0); const pt = g.createPattern(s < 1 ? blotch : noise, 'repeat'); const ox = -((x0 / ns) % 256), oy = -((z0 / ns) % 256); g.translate(ox, oy); g.fillStyle = pt; g.fillRect(-256, -256, w / (s * ns) + 1024, h / (s * ns) + 1024); g.restore(); };
    M();
    for (const it of items) {
      if (!noised && it.z >= 20) { nz(); M(); }
      if (it.fill) { g.fillStyle = it.fill; g.fill(it.path); }
      else { g.strokeStyle = it.stroke; g.lineWidth = Math.max(it.w, .6 / s); g.setLineDash(it.dash || []); g.lineCap = it.dash ? 'butt' : 'round'; g.stroke(it.path); }
    }
    if (!noised) { nz(); M(); }
    if (W.photo) { const b = W.H.box, k = W.photo.width / b[2]; g.drawImage(W.photo, b[0], b[1] - W.H.dz, b[2], b[2]); if (s > 1) { M(); g.setLineDash([]); for (const b of W.blds) if (hit([b.bb[0] - 2, b.bb[1] - 2, b.bb[2] + 2, b.bb[3] + 2], x0, z0, w / s)) { const p = P2(b.p, 1); for (const lw of [2.6, 1.8, 1.1, .5]) { g.strokeStyle = 'rgba(24,22,18,.11)'; g.lineWidth = lw; g.stroke(p); } } } }
    const p = new Path2D; for (const q of sh) q.add(p); g.fillStyle = 'rgba(28,36,58,.3)'; g.fill(p); g.setLineDash([]);
  }
  const chunks = [], hit = (b, x, z, s) => b[0] < x + s && b[2] > x && b[1] < z + s && b[3] > z;
  let overTex, far = 700, texNear = 1024;
  function chunkGeo(x, z, step, hf = heightAt) {
    const n = CH / step, P = [], N = [], U = [], O = [], I = [], w = n + 3;
    for (let j = -1; j <= n + 1; j++) for (let i = -1; i <= n + 1; i++) {
      const a = Math.max(0, Math.min(n, i)), b = Math.max(0, Math.min(n, j)), px = Math.min(X0 + SX, x + a * step), pz = Math.min(Z0 + SZ, z + b * step), sk = a !== i || b !== j, y = hf(px, pz);
      P.push(px, y - (sk ? 2.5 : 0), pz); const nx = heightAt(px - 3, pz) - heightAt(px + 3, pz), nz = heightAt(px, pz - 3) - heightAt(px, pz + 3), l = Math.hypot(nx, 6, nz); N.push(nx / l, 6 / l, nz / l);
      U.push((px - x) / CH, 1 - (pz - z) / CH); O.push((px - X0) / SX, 1 - (pz - Z0) / SZ);
    }
    for (let j = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.uvNear = new T.Float32BufferAttribute(U, 2); g.uvFar = new T.Float32BufferAttribute(O, 2); g.setAttribute('uv', g.uvFar); g.setIndex(I); g.computeBoundingSphere(); return g;
  }
  // fine grain close to the camera, so the ground is not blurry underfoot
  const grain = q => {
    q.uniforms.uDet = { value: W.tex.detail }; q.uniforms.uRd = { value: Hi.roadTex }; q.uniforms.uBx = { value: new T.Vector3(...Hi.box) };
    q.vertexShader = q.vertexShader.replace('void main() {', 'varying vec3 gW;\nvoid main() {').replace('#include <fog_vertex>', '#include <fog_vertex>\ngW = vec3(position.xz, -mvPosition.z);');
    q.fragmentShader = q.fragmentShader.replace('void main() {', 'varying vec3 gW; uniform sampler2D uDet, uRd; uniform vec3 uBx;\nvoid main() {')
      .replace('#include <map_fragment>', `#include <map_fragment>
      { float f = 1. - smoothstep(18., 95., gW.z); if (f > 0.) { vec3 a = texture2D(uDet, gW.xy * .62).rgb, b = texture2D(uDet, gW.yx * .17 + .37).rgb, c = texture2D(uDet, gW.xy * .043).rgb; vec3 k = diffuseColor.rgb; float s = k.r + k.g + k.b + 1e-4, gr = smoothstep(.0, .045, (k.g * 1.06 - max(k.r, k.b)) / s + .5 * (k.g - k.b) / s - .03), br = smoothstep(.75, 1.25, s); vec2 ru = (gW.xy - uBx.xy) / uBx.z; float rd = ru.x > .02 && ru.y > .02 && ru.x < .98 && ru.y < .98 ? smoothstep(.985, 1., texture2D(uRd, ru).r) : 0.; gr *= 1. - rd; br *= 1. - rd; float lm = dot(k, vec3(.3, .55, .15)); k = mix(k, lm * vec3(1.06, 1., .9), br * .8); k = mix(k, lm * vec3(1.05, 1., .9), smoothstep(-.12, .06, (k.b - k.r) / max(lm, .01))); k.b = min(k.b, lm * .93); float bl = dot(k, vec3(.3, .55, .15)); k *= bl > .24 ? (.24 + (bl - .24) * .3) / bl : 1.; k = mix(k, max(k, vec3(.045, .043, .034)), .8); diffuseColor.rgb = mix(k, mix(k, vec3(lm), .55) * vec3(.5, .5, .515), rd);
        float n = 1. - smoothstep(5., 30., gW.z); vec3 m = 1. + ((a - .5) * vec3(1.9, .95, 1.) * n + (b - .5) * vec3(1.1, .6, .6) + (c - .5) * .5) * f; float t = mix(mix(m.g, m.b, br), m.r * m.r, gr); diffuseColor.rgb *= clamp(t, .25, 2.2); } }`);
  }; W.grain = grain;
  const cvs = {};
  function chunkPaint(c, px) {
    const cv = cvs[px] || (cvs[px] = Object.assign(document.createElement('canvas'), { width: px, height: px }));
    if (!c.items) { c.items = layers.filter(l => hit(l.bb, c.x, c.z, CH)); c.sh = shade.filter(l => hit(l.bb, c.x, c.z, CH)); }
    paint(cv.getContext('2d'), c.x, c.z, px, px, px / CH, c.items, []);
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; W.renderer.initTexture(t);
    if (c.mat) { c.mat.map.dispose(); c.mat.map = t; } else { c.mat = new T.MeshLambertMaterial({ map: t }); c.mat.onBeforeCompile = grain; }
    const fineG = px === texNear && W.H && hit([W.H.box[0], W.H.box[1], W.H.box[0] + 400, W.H.box[1] + 400], c.x, c.z, CH); if (c.near && c.fineG !== fineG) { c.near.dispose(); c.near = null; }
    if (!c.near) c.fineG = fineG, c.near = chunkGeo(c.x, c.z, fineG ? 1 : 4, gy), c.near.setAttribute('uv', c.near.uvNear); c.mesh.receiveShadow = true;
    c.mesh.geometry = c.near; c.mesh.material = c.mat; c.px = px;
  }
  let farMat;
  W.update = (x, z, budget = 1) => {
    const jobs = [];
    for (const c of chunks) {
      const d = Math.max(0, Math.hypot(Math.max(0, Math.abs(c.x + CH / 2 - x) - CH / 2), Math.max(0, Math.abs(c.z + CH / 2 - z) - CH / 2)));
      c.mesh.visible = d < far;
      const want = d < 45 ? texNear : d < 190 ? texNear / 4 : 0;
      if (want > c.px) jobs.push([d + (c.px ? 40 : 0), c, want]);
      else if (c.px && d > 260) { c.mat.map.dispose(); c.mat.dispose(); c.mat = null; c.near.dispose(); c.near = null; c.mesh.geometry = c.farGeo; c.mesh.material = farMat; c.px = 0; }
      else if (c.px > texNear / 4 && d > 110) jobs.push([900, c, texNear / 4]);
    }
    jobs.sort((a, b) => a[0] - b[0]); for (const j of jobs.slice(0, budget)) chunkPaint(j[1], j[2]);
    for (const c of cells.values()) { const d = Math.hypot(c.x - x, c.z - z) - CELL * .7; c.grp.visible = d < far; if (c.fine) c.fine.visible = d < far * .4; }
    for (const s of signs) s.visible = Math.hypot(s.position.x - x, s.position.z - z) < 110;
    return jobs.length;
  };
  W.setQuality = (f, t) => { far = f; if (t) texNear = t; };

  // ---------- trees ----------
  // genus index -> model
  const MODEL = [0, 0, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 0, 3, 0], signs = [];

  // ---------- load ----------
  W.build = async (D, renderer, scene, tick) => {
    W.renderer = renderer; const by = k => D.filter(r => r[0] === k), one = k => by(k)[0];
    const maxA = 8; buildHeights(one('elev')); W.bound = pts(one('bound')[1]);
    const natural = heightAt, water = by('area').filter(a => a[1] === 'water').map(a => pts(a[4]));
    const wl = water.map(p => p.map(q => natural(q[0], q[1]))), roads = by('road').map(r => ({ cls: r[1], name: r[2], w: r[3] / 10, br: /stepping/i.test(r[2]) ? 3 : r[4], one: r[5], dirt: r[6], cross: r[7], p: pts(r[8]) }));
    for (const r of roads) if (r.br === 1 || r.br === 3) { const a = r.p[0], b = r.p[r.p.length - 1], h0 = natural(a[0], a[1]), h1 = natural(b[0], b[1]); let L = 0; const s = r.p.map((q, i) => L += i ? Math.hypot(q[0] - r.p[i - 1][0], q[1] - r.p[i - 1][1]) : 0); decks.push({ r, w: r.w + (r.cls === 'r' ? 1.5 : .6), bb: bbOf(r.p, r.w), p: r.p.map((q, i) => [q[0], q[1], Math.max(h0 + (h1 - h0) * s[i] / L, r.cls === 'r' ? natural(q[0], q[1]) + .04 : -99)]) }); }
    const H0 = H.slice(); for (const p of water) carve(p, 1.7, 9, true);
    for (const s of by('stream')) { const p = pts(s[3]); if (!water.some(w => p.some(q => inside(q[0], q[1], w)))) carve(p, .5, 6, false); }
    // keep the banks at bridge ends at their natural height, so paths meet the deck
    for (const d of decks) if (d.r.br === 1) for (const q of [d.p[0], d.p[d.p.length - 1]]) { const i0 = Math.round((q[0] - X0) / STEP), j0 = Math.round((q[1] - Z0) / STEP); for (let j = j0 - 3; j <= j0 + 3; j++) for (let i = i0 - 3; i <= i0 + 3; i++) { const k = j * NX + i, e = Math.hypot(X0 + i * STEP - q[0], Z0 + j * STEP - q[1]), f = Math.max(0, Math.min(1, (10 - e) / 5)); if (H[k] !== undefined) H[k] += (H0[k] - H[k]) * f; } }
    for (const d of decks) if (d.r.br === 3) { const y = Math.min(...d.p.map(q => q[2])) - .5; d.p.forEach(q => { q[2] = y; }); }
    W.roads = roads; W.areas = by('area').filter(a => a[2]).map(a => ({ name: a[2], p: pts(a[4]) })); W.areas.forEach(a => { a.bb = bbOf(a.p, 0); a.x = (a.bb[0] + a.bb[2]) / 2; a.z = (a.bb[1] + a.bb[3]) / 2; });
    W.H = W.hifi; Hi.W = W; Hi.dropMap(W.H); { const [x0, z0, S] = W.H.box; Hi.uv = (x, z) => [(x - x0) / S, 1 - (z + W.H.dz - z0) / S]; }
    await tick('Placing buildings…');

    // ground layers, painted in z order
    const ZA = { grassland: 1, park: 2, school: 3, grass: 4, wood: 5, wet: 6, rock: 7, pitch: 12, play: 13, boulder: 14, water: 15, parking: 22 };
    for (const a of by('area')) fill(ZA[a[1]], pts(a[4]), AREA[a[1]]);
    for (const l of one('lots')[1]) { const p = pts(l); fill(10, p, hash(p[0][0], p[0][1]) < .5 ? '#93a058' : '#9aa35e'); }
    for (const s of by('stream')) line(16, pts(s[3]), s[1] === 'drain' ? '#8e8a78' : '#5c6e58', s[1] === 'drain' ? 1.4 : 2.6);
    const dv = one('drives')[1]; for (let i = 0; i < dv.length; i += 6) line(20, pts(dv.slice(i, i + 6)), hash(i, 3) < .6 ? '#bdb8ac' : '#a9917c', 3);
    for (const r of roads) {
      if (r.br === 1 || r.br === 2 || r.br === 3) continue;
      if ('fcs'.includes(r.cls)) { line(23, r.p, '#a29d8c', r.w + .15); line(24, r.p, r.dirt ? '#b79a70' : r.cls === 'c' ? '#8b8a86' : '#c9c5b8', r.w); }
      else if (r.cls === 'p' || r.cls === 't') line(21, r.p, '#b0946a', r.w);
      else if (r.cls === 'v') line(25, r.p, r.dirt ? '#b0946a' : '#74736f', r.w);
      else { line(26, r.p, '#cbc8bd', r.w + .7); line(27, r.p, '#5c5d5f', r.w); if (r.w >= 7.4) line(28, r.p, '#e9e7dc', .13, r.one ? [3, 9] : r.w > 8.2 ? [3, 6] : [3, 9]); }
    }
    by('bld').forEach((r, i) => building(r, i)); W.nBld = W.blds.length; by('house').forEach(house); W.nTraced = by('house').length;
    layers.sort((a, b) => a.z - b.z); makeNoise();
    for (const b of W.blds) { const L = b.kind === 's' ? 1.4 : 2.3; shade.push({ bb: [b.bb[0], b.bb[1], b.bb[2] + 3, b.bb[3] + 3], add: q => { for (let k = 0; k < 4; k++) { const ox = SUN.x * L * k / 3 * 1.3, oz = SUN.z * L * k / 3 * 1.3; b.p.forEach((a, i) => i ? q.lineTo(a[0] + ox, a[1] + oz) : q.moveTo(a[0] + ox, a[1] + oz)); q.closePath(); } } }); }
    await tick('Growing trees…');

    // fences
    const fc = ['#8d7a64', '#786a5a', '#a59a86', '#6f7a6c', '#94877a'].map(col), fe = one('fence')[1];
    for (let i = 0; i < fe.length; i += 4) {
      const [ax, az, bx, bz] = fe.slice(i, i + 4).map(v => v / 10), L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 5), C = fc[hash(Math.round(ax / 30), Math.round(az / 30)) * 5 | 0], c = cell((ax + bx) / 2, (az + bz) / 2); addSeg(ax, az, bx, bz);
      for (let k = 0; k < n; k++) { const a = [ax + (bx - ax) * k / n, az + (bz - az) * k / n], b = [ax + (bx - ax) * (k + 1) / n, az + (bz - az) * (k + 1) / n], ha = heightAt(...a), hb = heightAt(...b); c.fence.quad([a[0], ha - .3, a[1]], [b[0], hb - .3, b[1]], [b[0], hb + 1.65, b[1]], [a[0], ha + 1.65, a[1]], C, L / n / 1.05, 1); const ux = (b[0] - a[0]) / (L / n) * .04, uz = (b[1] - a[1]) / (L / n) * .04, T3 = tint(C, .8); c.fence.quad([a[0] - uz, ha + 1.68, a[1] + ux], [b[0] - uz, hb + 1.68, b[1] + ux], [b[0] + uz, hb + 1.68, b[1] - ux], [a[0] + uz, ha + 1.68, a[1] - ux], T3, .1, .1); for (const s of [1, -1]) c.fence.quad([a[0] - uz * s, ha + 1.6, a[1] + ux * s], [b[0] - uz * s, hb + 1.6, b[1] + ux * s], [b[0] - uz * s, hb + 1.68, b[1] + ux * s], [a[0] - uz * s, ha + 1.68, a[1] + ux * s], T3, .1, .1); if (k === 0 || L > 6) c.plain.box(a[0], ha - .3, a[1], .09, 2.0, .09, tint(C, .5)); }
    }
    // trees
    const tr = one('tree')[1], TL = [], KN = ['gum', 'bush2', 'cone', 'round']; W.nTree = tr.length / 5 + W.H.trees.length;
    for (let i = 0; i < tr.length; i += 5) {
      const x = tr[i] / 10, z = tr[i + 1] / 10, g = tr[i + 2], h = tr[i + 3] / 10, r = Math.max(.8, tr[i + 4] / 10); let m = MODEL[g]; if (g === 0 && hash(x, z) < .4) m = 3;
      { const v = .8 + .4 * hash(z, x), k = m === 3 ? [.36, .43, .25] : m === 2 ? [.24, .3, .2] : [.33, .36, .28]; TL.push({ x, z, h, r, k: m === 2 ? 'cone' : m === 3 || m === 1 ? 'round' : 'gum', c: k.map((q, i) => q * v * 1.25 * (i === 0 ? .85 + .4 * hash(x, 5) : 1)) }); } if (h > 7) addSeg(x, z, x, z);
      const L = h * .28; shade.push({ bb: [x - r, z - r, x + r + L, z + r + L], add: q => { const cx = x + SUN.x * L, cz = z + SUN.z * L; q.moveTo(cx + r, cz); q.ellipse(cx, cz, r, r * .9, 0, 0, 6.2832); q.closePath(); } });
    }
    const pc = (a, k, sat = .72) => { const c = Hi.lin(...a.map(v => Math.min(150, v))), l = c[0] * .3 + c[1] * .6 + c[2] * .1; return c.map((v, i) => Math.min(1.1, (l + (v - l) * sat) * k * [1, 1.0, .92][i])); };
    for (const [x, z, g, h, r, ...c] of W.H.trees) { let m = MODEL[g]; if (g === 0 && hash(x, z) < .25) m = 3; if (h < 6 && r < 3.2 && h / r < 2.2) m = 3; TL.push({ x, z, h, r: Math.max(r, h * .22), k: m === 2 ? 'cone' : m === 3 || m === 1 ? 'round' : 'gum', c: pc(c, m === 0 ? 3.5 : 3.1, m === 0 ? .5 : .72).map((v, i) => v * (m === 0 ? [.9, 1, 1.12][i] : 1)) }); if (h > 7) addSeg(x, z, x, z); const L = h * .28; shade.push({ bb: [x - r, z - r, x + r + L, z + r + L], add: q => { const cx = x + SUN.x * L, cz = z + SUN.z * L; q.moveTo(cx + r, cz); q.ellipse(cx, cz, r, r * .9, 0, 0, 6.2832); q.closePath(); } }); }
    for (const [x, z, r, ...c] of W.H.shrubs) if (!W.inBuilding(x, z)) TL.push({ x, z, h: r * (.95 + .5 * hash(x, z)) + .12, r: r * .98, k: 'bush', c: pc(c, 2.7, .55) });
    W.TL = TL; Hi.findDips(W.H); Hi.letterboxes(cell, gy, W.H, (x, z) => W.inBuilding(x, z) || Hi.drop(x, z) < -.02);
    // point furniture
    const PL = { wood: col('#7a6a58'), steel: col('#9aa3a5'), dark: col('#3c4246'), white: col('#f2f0e6'), red: col('#c0392b'), org: col('#e07b2c'), blue: col('#2b6ca8'), yel: col('#f0b93a'), conc: col('#b9b4a6') };
    const li = one('light')[1];
    for (let i = 0; i < li.length; i += 4) { const x = li[i] / 10, z = li[i + 1] / 10, h = li[i + 2] / 10, a = li[i + 3] / 100, y = heightAt(x, z), c = cell(x, z).plain; c.box(x, y - .2, z, .13, h + .2, .13, PL.steel); if (h > 4) { c.box(x + Math.cos(a) * .8, y + h - .08, z + Math.sin(a) * .8, 1.7, .08, .08, PL.steel, a); c.box(x + Math.cos(a) * 1.7, y + h - .16, z + Math.sin(a) * 1.7, .6, .12, .25, PL.white, a); } else c.box(x, y + h, z, .4, .25, .4, PL.white); }
    const clear = () => { for (const r of roads) for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n, g = Math.floor(x / CG) + 2048, h = Math.floor(z / CG) + 2048; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const l = cgrid.get(key(g + u, h + v)); if (l) for (let m = l.length; m--;) if (l[m][0] === l[m][2] && l[m][1] === l[m][3] && segD(l[m][0], l[m][1], a, b) < 1) l.splice(m, 1); } } } };
    W.pois = []; const towers = [];
    for (const q of one('points')[1]) {
      if (q[0] === 'solar') { solar(W.blds[q[1]]); continue; }
      const x = q[1] / 10, z = q[2] / 10, y = heightAt(x, z), c = cell(x, z).plain, a = (q[4] || 0) / 100, k = q[0]; if (q[3]) W.pois.push({ name: q[3], x, z });
      if (k === 'pole') { c.box(x, y - .3, z, .28, 9.3, .28, PL.wood); c.box(x, y + 8.4, z, 1.9, .12, .12, PL.wood, hash(x, z) * 3); addSeg(x, z, x, z); }
      else if (k === 'tower') { towers.push([x, z]); for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.box(x + dx * 1.6, y - .5, z + dz * 1.6, .25, 14, .25, PL.steel); c.box(x, y + 13, z, 1.6, 13, 1.6, PL.steel); for (const h of [17, 20.5, 24]) c.box(x, y + h, z, 9, .3, .3, PL.steel); }
      else if (k.startsWith('bus')) { c.box(x, y, z, .08, 2.7, .08, PL.steel); c.box(x, y + 2.2, z, .5, .6, .06, PL.blue, a + 1.57); if (k === 'bus1') { const bx = x - Math.cos(a) * 1.8, bz = z - Math.sin(a) * 1.8; c.box(bx - Math.cos(a) * .7, y, bz - Math.sin(a) * .7, .1, 2.3, 3.4, PL.conc, a); c.box(bx, y + 2.3, bz, 1.9, .14, 3.8, PL.org, a); c.box(bx - Math.cos(a) * .4, y + .4, bz - Math.sin(a) * .4, .4, .08, 2.4, PL.wood, a); } }
      else if (k === 'signal') { c.box(x, y, z, .14, 3.6, .14, PL.dark); c.box(x, y + 2.8, z, .35, .95, .35, PL.dark); c.box(x, y + 3.45, z, .37, .2, .37, PL.red); c.box(x, y + 2.88, z, .37, .2, .37, col('#2faa5a')); }
      else if (k === 'bench') { c.box(x, y + .42, z, 1.7, .08, .45, PL.wood); c.box(x - .6, y, z, .1, .45, .4, PL.dark); c.box(x + .6, y, z, .1, .45, .4, PL.dark); }
      else if (k === 'table') { c.box(x, y + .7, z, 1.8, .08, .8, PL.wood); c.box(x, y, z, .5, .7, .5, PL.dark); c.box(x, y + .4, z + .7, 1.8, .06, .3, PL.wood); c.box(x, y + .4, z - .7, 1.8, .06, .3, PL.wood); }
      else if (k === 'slide') { c.box(x, y, z, 1.1, 1.6, 1.1, PL.blue); for (let i = 0; i < 6; i++) c.box(x + .8 + i * .4, y, z, .42, 1.4 - i * .23, .6, PL.yel); }
      else if (k === 'swing') { for (const s of [-1.6, 1.6]) for (const t of [-.7, .7]) c.box(x + s, y, z + t * .6, .09, 2.3, .09, PL.red); c.box(x, y + 2.3, z, 3.4, .1, .1, PL.red); for (const s of [-.7, .7]) { c.box(x + s, y + .5, z, .45, .06, .2, PL.dark); c.box(x + s, y + .5, z, .03, 1.8, .03, PL.steel); } }
      else if (k === 'springy') { c.box(x, y, z, .15, .5, .15, PL.dark); c.box(x, y + .5, z, .9, .4, .25, PL.yel); }
      else if (k === 'post_box') c.box(x, y, z, .5, 1.3, .5, PL.red); else if (k === 'telephone') c.box(x, y, z, .9, 2.2, .9, PL.org);
      else if (k === 'bbq') c.box(x, y, z, 1.4, .95, .8, PL.conc); else if (k === 'drinking_water') c.box(x, y, z, .3, 1, .3, PL.steel); else if (k === 'info') { c.box(x, y, z, .1, 1.2, .1, PL.wood); c.box(x, y + .9, z, 1.1, .8, .08, PL.wood); }
    }
    for (const b of W.blds) if (b.name) W.pois.push({ name: b.name, x: b.x, z: b.z });
    clear(); // no trunk or pole may block a mapped path
    // wires
    const wv = [], hW = q => { const t = towers.some(t => Math.hypot(t[0] - q[0], t[1] - q[1]) < 4); return heightAt(q[0], q[1]) + (t ? 24 : 8.6); };
    for (const w of one('wires')[1]) { const p = pts(w); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], ha = hW(a), hb = hW(b), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; for (const o of [-.7, .7]) { let pv = null; for (let k = 0; k <= 5; k++) { const t = k / 5, v = [a[0] + (b[0] - a[0]) * t + nx * o, ha + (hb - ha) * t - 4 * t * (1 - t) * Math.min(3, L * .018), a[1] + (b[1] - a[1]) * t + nz * o]; if (pv) wv.push(...pv, ...v); pv = v; } } } }
    const wg = new T.BufferGeometry; wg.setAttribute('position', new T.Float32BufferAttribute(wv, 3)); scene.add(new T.LineSegments(wg, (() => { const m = new T.LineBasicMaterial({ color: '#33383b', transparent: true, opacity: .6 }); m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\ngl_FragColor.a *= 1. - fogFactor;'); }; return m; })()));
    // bridges and stones
    for (const d of decks) {
      const road = d.r.cls === 'r';
      if (d.r.br === 3) { for (let i = 1; i < d.p.length; i++) { const a = d.p[i - 1], b = d.p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.1)); for (let k = 0; k < n; k++) { const t = (k + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = a[2] + (b[2] - a[2]) * t; cell(x, z).plain.box(x, y - 2, z, .85, 2, .95, tint(PL.conc, .8 + .3 * hash(k, i)), hash(i, k)); } } continue; }
      for (let i = 1; i < d.p.length; i++) {
        const a = d.p[i - 1], b = d.p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .1) continue; const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, w = d.w / 2, c = cell(a[0], a[1]).plain, C = road ? col('#5c5d5f') : col('#a08c70');
        const Q = (q, s, dy) => [q[0] - uz * w * s, q[2] + dy, q[1] + ux * w * s];
        c.quad(Q(a, 1, 0), Q(b, 1, 0), Q(b, -1, 0), Q(a, -1, 0), C);
        for (const s of [1, -1]) { const lo = -.6, hi = road ? .5 : 0, q = [Q(a, s, lo), Q(b, s, lo), Q(b, s, hi), Q(a, s, hi)]; c.quad(...q, PL.conc); c.quad(q[1], q[0], q[3], q[2], PL.conc); const n = Math.max(1, Math.round(L / 2)); for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t - uz * w * s, z = a[1] + (b[1] - a[1]) * t + ux * w * s, y = a[2] + (b[2] - a[2]) * t; c.box(x, y, z, .08, 1.1, .08, PL.steel); } const r = [Q(a, s, 1.05), Q(b, s, 1.05), Q(b, s, 1.15), Q(a, s, 1.15)]; c.quad(...r, PL.steel); c.quad(r[1], r[0], r[3], r[2], PL.steel); }
      }
    }
    await tick('Painting the ground…');

    // materials
    const X = W.tex, L = o => new T.MeshLambertMaterial({ vertexColors: true, ...o }), ns = (x, y = x) => new T.Vector2(x, y);
    // roofs on Wolff Crescent: vertex colour carries the photo position
    const roofPhoto = q => { q.uniforms.uPh = { value: W.photoTex }; q.fragmentShader = q.fragmentShader.replace('void main() {', 'uniform sampler2D uPh;\nvoid main() {').replace('#include <color_fragment>', '{ vec3 p = texture2D(uPh, vColor.xy).rgb; diffuseColor.rgb *= p * 1.35; }'); };
    const mw = L({ color: new T.Color(1.4, 1.4, 1.4), map: X.brick, normalMap: X.brickN, normalScale: ns(.9) }), mrn = L({}), mr = L({ map: X.tile, normalMap: X.tileN, normalScale: ns(.7) }), mm = L({ normalMap: X.ribN, normalScale: ns(.55), side: T.DoubleSide }), mf = L({ map: X.plank, side: T.DoubleSide }), mp = L({}), mrp = L({ map: X.tile, normalMap: X.tileN, normalScale: ns(.7) }), mmp = L({ normalMap: X.ribN, normalScale: ns(.55), side: T.DoubleSide }), mg = new T.MeshPhongMaterial({ map: X.window, shininess: 140, specular: '#999', envMap: X.env, combine: T.MixOperation, reflectivity: .42 });
    mrp.onBeforeCompile = roofPhoto; mrp.color.setScalar(.8); mmp.onBeforeCompile = roofPhoto; mmp.color.setScalar(.62); mmp.customProgramCacheKey = () => 'mmp';
    const M = new T.Matrix4, Qn = new T.Quaternion, up = new T.Vector3(0, 1, 0), pv = new T.Vector3, sv = new T.Vector3, cc = new T.Color;
    for (const c of cells.values()) {
      for (const [g, m] of [[c.wall, mw], [c.render, mrn], [c.roof, mr], [c.roofP, mrp], [c.metalP, mmp], [c.metal, mm], [c.glass, mg], [c.fence, mf], [c.plain, mp]]) { const q = g.mesh(m); if (q) { q.castShadow = g !== c.glass; q.receiveShadow = true; c.grp.add(q); if (g === c.glass) c.fine = q; } } c.wall = c.metal = c.roof = c.glass = c.fence = c.plain = null;
      scene.add(c.grp);
    }
    Hi.trees(scene, renderer, X, W.TL, gy, W.touch);
    // water
    const wm = new T.MeshPhongMaterial({ color: '#4f7180', shininess: 90, specular: '#cfe6ee', transparent: true, opacity: .88, side: T.DoubleSide });
    water.forEach((p, k) => { const g = new T.BufferGeometry, v = []; for (const f of T.ShapeUtils.triangulateShape(p.map(q => new T.Vector2(q[0], q[1])), [])) for (const i of f) v.push(p[i][0], wl[k][i] - .75, p[i][1]); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); scene.add(new T.Mesh(g, wm)); });
    { const vm = new T.MeshLambertMaterial({ map: W.photoTex }), g2 = q => { grain(q); }, km = L({ map: X.concrete }); vm.onBeforeCompile = g2; Hi.kerbs(scene, W.H, heightAt, km, vm); }
    Hi.blockCar = (x, z, dx, dz) => { for (const s of [-1.1, 0, 1.1]) addSeg(x + dx * s, z + dz * s, x + dx * s + .01, z + dz * s); };
    Hi.cars(scene, W.H, gy, X.env); Hi.grass(scene, X, W.photoPx, gy, W.touch);
    // street signs at junctions
    const nodeRoads = new Map, nk = q => q[0].toFixed(1) + ',' + q[1].toFixed(1);
    for (const r of roads) if (r.cls === 'r' && r.name) for (const q of r.p) { const k = nk(q); if (!nodeRoads.has(k)) nodeRoads.set(k, { q, n: new Map }); nodeRoads.get(k).n.set(r.name, r); }
    const seen = new Set, blade = {};
    for (const { q, n } of nodeRoads.values()) {
      if (n.size < 2 || !(inside(q[0], q[1], W.bound))) continue; const id = [...n.keys()].sort().join('|'); if (seen.has(id + Math.round(q[0] / 60) + Math.round(q[1] / 60))) continue; seen.add(id + Math.round(q[0] / 60) + Math.round(q[1] / 60));
      let spot = null; for (let R = 6; R < 14 && !spot; R++) for (let a = .4; a < 6.6 && !spot; a += .785) { const x = q[0] + Math.cos(a) * R, z = q[1] + Math.sin(a) * R; if (!roads.some(r => 'rvfc'.includes(r.cls) && r.p.some((p, i) => i && segD(x, z, r.p[i - 1], p) < r.w / 2 + .5)) && !W.inBuilding(x, z)) spot = [x, z]; } if (!spot) continue;
      const g = new T.Group; g.position.set(spot[0], heightAt(...spot), spot[1]); const pole = new T.Mesh(new T.BoxGeometry(.08, 3, .08), new T.MeshLambertMaterial({ color: '#9aa3a5' })); pole.position.y = 1.5; g.add(pole);
      [...n.entries()].slice(0, 3).forEach(([nm, r], i) => {
        if (!blade[nm]) { const t = canvasTex(512, 64, (g, w, h) => { g.fillStyle = '#0f4a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#fff'; g.font = '800 38px Overpass,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, w / 2, h / 2 + 3, w - 30); }); blade[nm] = new T.MeshBasicMaterial({ map: t }); }
        const j = r.p.findIndex(p => nk(p) === nk(q)), o = r.p[j ? j - 1 : 1], an = Math.atan2(o[1] - q[1], o[0] - q[0]);
        for (const s of [0, Math.PI]) { const m = new T.Mesh(new T.PlaneGeometry(1.9, .24), blade[nm]); m.position.y = 2.95 - i * .28; m.rotation.y = -an + s; m.translateZ(.045); g.add(m); }
      }); g.visible = false; signs.push(g); scene.add(g);
    } W.nSign = signs.length;
    // estimated-house markers
    const em = new T.InstancedMesh(new T.OctahedronGeometry(.9), new T.MeshBasicMaterial({ color: '#ffc845' }), EST.length); EST.forEach((e, i) => em.setMatrixAt(i, M.makeTranslation(...e))); em.visible = false; em.frustumCulled = false; scene.add(em); W.estMesh = em; W.nEst = EST.length;
    // overview picture: far ground + maps
    const S = .72, ov = document.createElement('canvas'); ov.width = SX * S; ov.height = SZ * S; paint(ov.getContext('2d'), X0, Z0, ov.width, ov.height, S, layers, shade);
    const cp = document.createElement('canvas'); cp.width = ov.width; cp.height = ov.height; cp.getContext('2d').drawImage(ov, 0, 0); overTex = new T.CanvasTexture(cp); overTex.colorSpace = T.SRGBColorSpace; overTex.anisotropy = 4; farMat = new T.MeshLambertMaterial({ map: overTex });
    const g = ov.getContext('2d'); g.setTransform(S, 0, 0, S, -X0 * S, -Z0 * S); for (const p of water) { g.fillStyle = '#4b86a8'; g.fill(P2(p, 1)); }
    for (const r of roads) if (r.br === 1) { g.strokeStyle = '#5c5d5f'; g.lineWidth = Math.max(1.5, r.w); g.lineCap = 'butt'; g.stroke(P2(r.p)); }
    for (const b of W.blds) { g.fillStyle = b.roof || (b.kind === 'c' ? '#d9d4c4' : '#a4543a'); g.fill(P2(b.p, 1)); }
    g.strokeStyle = '#ffc845'; g.lineWidth = 4; g.setLineDash([14, 9]); g.stroke(P2(W.bound, 1)); W.overview = ov; W.mapS = S; W.X0 = X0; W.Z0 = Z0;
    for (let z = Z0; z < Z0 + SZ; z += CH) for (let x = X0; x < X0 + SX; x += CH) { const c = { x, z, px: 0, farGeo: chunkGeo(x, z, 16) }; c.mesh = new T.Mesh(c.farGeo, farMat); c.mesh.matrixAutoUpdate = false; scene.add(c.mesh); chunks.push(c); }
    return W;
  };
  return W;
})();
