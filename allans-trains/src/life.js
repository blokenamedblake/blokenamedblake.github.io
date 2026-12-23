// Allan's Railway v3 – the living layout: passengers who catch the trains, cars, and a level crossing.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Loop } from './track.js';

const part = (geo, x, y, z, c, rx = 0, rz = 0) => {
  const g = (geo.index ? geo.toNonIndexed() : geo).rotateX(rx).rotateZ(rz).translate(x, y, z);
  const n = g.attributes.position.count, k = new THREE.Color(c), a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
};
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

// ---------- passengers ----------
const PLATFORM = {
  outer: { y: 1.3, edge: 184.9, z: [186.4, 191.6], x: [-92, 92], out: [[-97, 188.5], [97, 188.5]] },
  inner: { y: 1.3, edge: 170.3, z: [165.6, 168.6], x: [-92, 92], out: [[-18, 165], [18, 165], [-97, 166]] },
  branch: { y: 1.3, edge: 68.8, z: [70, 71.2], x: [18, 102], out: [[60, 70.6], [103, 73]] },
};
export const carriesPeople = (k) => !!k && /carriage|xpt/.test(k);
const WALK = 3.1; // cm a second: a brisk walk at this scale

class Crowd {
  constructor(layout) {
    this.max = 96;
    this.folk = [];
    const legs = mergeGeometries([part(new THREE.CylinderGeometry(0.13, 0.1, 0.95, 6), 0.02, 0.48, 0.13, 0xffffff), part(new THREE.CylinderGeometry(0.13, 0.1, 0.95, 6), -0.02, 0.48, -0.13, 0xffffff), part(new THREE.BoxGeometry(0.34, 0.1, 0.17), 0.06, 0.05, 0.13, 0x443322), part(new THREE.BoxGeometry(0.34, 0.1, 0.17), 0.06, 0.05, -0.13, 0x443322)]);
    const top = mergeGeometries([part(new THREE.CylinderGeometry(0.27, 0.22, 0.78, 8).scale(0.72, 1, 1.12), 0, 1.32, 0, 0xffffff), part(new THREE.CylinderGeometry(0.075, 0.065, 0.72, 5), 0.05, 1.3, 0.35, 0xe8e8e8, 0.1), part(new THREE.CylinderGeometry(0.075, 0.065, 0.72, 5), 0.05, 1.3, -0.35, 0xe8e8e8, -0.1)]);
    const head = mergeGeometries([part(new THREE.SphereGeometry(0.19, 9, 7), 0, 1.92, 0, 0xe2b08c), part(new THREE.CylinderGeometry(0.29, 0.29, 0.045, 10), 0, 2.03, 0, 0x4a3a28), part(new THREE.CylinderGeometry(0.16, 0.19, 0.16, 9), 0, 2.12, 0, 0x5a4632), part(new THREE.SphereGeometry(0.07, 5, 4), 0.05, 0.95, 0.37, 0xe2b08c), part(new THREE.SphereGeometry(0.07, 5, 4), 0.05, 0.95, -0.37, 0xe2b08c)]);
    this.m = [legs, top, head].map((g) => {
      const im = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }), this.max);
      im.castShadow = true;
      im.receiveShadow = true;
      im.frustumCulled = false;
      im.count = 0;
      layout.add(im);
      return im;
    });
    const C = (l) => l.map((c) => new THREE.Color(c));
    this.pants = C([0x2a2c36, 0x3c3a48, 0x5e4c38, 0x2e3a52, 0x6a6458]);
    this.shirts = C([0x33538c, 0x8c3226, 0x406a44, 0xa08c5c, 0x3a3c46, 0xd6c49a, 0x68467a, 0xdad8cc, 0xb06a30, 0x4a8088]);
    this.hats = C([0xffffff, 0xd8d0c8, 0xbfae98]);
    this.want = { outer: 14, inner: 12, branch: 9 };
    this.refill = {};
    for (const n of Object.keys(PLATFORM)) {
      for (let i = 0; i < this.want[n]; i++) this.waiter(n, true);
      this.refill[n] = 5;
    }
  }
  waiter(name, there) {
    if (this.folk.length >= this.max) return;
    const P = PLATFORM[name], o = P.out[Math.floor(Math.random() * P.out.length)];
    const spot = [P.x[0] + Math.random() * (P.x[1] - P.x[0]), P.z[0] + Math.random() * (P.z[1] - P.z[0])];
    if (name === 'branch' && Math.abs(spot[0] - 60) < 10) spot[1] = P.z[0];
    const [x, z] = there ? spot : o;
    this.folk.push({ p: name, st: there ? 'wait' : 'come', x, z, tx: spot[0], tz: spot[1], a: Math.random() * 6, k: 0.94 + Math.random() * 0.16, age: there ? 1 : 0, ph: Math.random() * 6, c: [this.pants, this.shirts, this.hats].map((l) => l[Math.floor(Math.random() * l.length)]), v: WALK * (0.85 + Math.random() * 0.3) });
  }
  // the doors of a stopped train, as spots on the platform
  doors(t) {
    const P = PLATFORM[t.loop.name], out = [];
    for (const v of t.vehicles) {
      if (!carriesPeople(v.kind) && t.engine.type !== 'railmotor') continue;
      const c = Math.cos(v.group.rotation.y);
      for (const o of [-v.length * 0.36, v.length * 0.36]) {
        const x = v.group.position.x + c * o;
        if (x > P.x[0] - 3 && x < P.x[1] + 3) out.push(x);
      }
    }
    return out;
  }
  arrive(t) {
    const doors = this.doors(t), name = t.loop.name, P = PLATFORM[name];
    t.boarding = { on: 0, off: 0, left: 0 };
    if (!doors.length) return;
    for (const f of this.folk) {
      if (f.p !== name || (f.st !== 'wait' && f.st !== 'come')) continue;
      const d = doors.reduce((a, b) => (Math.abs(b - f.x) < Math.abs(a - f.x) ? b : a));
      if (Math.abs(d - f.x) > 30) continue;
      Object.assign(f, { st: 'board', tx: d + (Math.random() - 0.5) * 0.8, tz: P.edge, t, wait: Math.random() * 1.6 });
      t.boarding.left++;
    }
    const off = Math.min(t.pax || 0, 3 + Math.floor(Math.random() * 6));
    for (let i = 0; i < off && this.folk.length < this.max; i++) {
      this.waiter(name, false);
      const f = this.folk[this.folk.length - 1], d = doors[Math.floor(Math.random() * doors.length)], o = P.out[Math.floor(Math.random() * P.out.length)];
      Object.assign(f, { st: 'leave', x: d, z: P.edge, tx: o[0], tz: o[1], wait: 0.3 + i * 0.5, age: 0 });
      t.boarding.off++;
      t.pax--;
    }
  }
  // the train has gone: anyone still walking to it goes back to waiting
  depart(t) {
    for (const f of this.folk) if (f.t === t && f.st === 'board') Object.assign(f, { st: 'wait', t: null, tz: PLATFORM[f.p].z[0] + 0.5 });
    t.boarding = null;
  }
  update(dt) {
    for (const n of Object.keys(PLATFORM)) {
      this.refill[n] -= dt;
      if (this.refill[n] < 0) {
        this.refill[n] = 2 + Math.random() * 4;
        if (this.folk.filter((f) => f.p === n && f.st !== 'leave').length < this.want[n]) this.waiter(n, false);
      }
    }
    let n = 0;
    for (const f of this.folk) {
      f.age += dt * 2;
      if (f.wait > 0) f.wait -= dt;
      const dx = f.tx - f.x, dz = f.tz - f.z, d = Math.hypot(dx, dz);
      const go = f.st !== 'wait' && !(f.wait > 0) && d > 0.12;
      if (go) {
        const s = Math.min(d, f.v * dt);
        f.x += (dx / d) * s;
        f.z += (dz / d) * s;
        f.ph += dt * 9;
        const want = Math.atan2(-dz, dx);
        f.a += Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)) * Math.min(1, dt * 8);
      } else if (!(f.wait > 0)) {
        if (f.st === 'come') f.st = 'wait';
        else if (f.st === 'board') {
          f.st = 'gone';
          if (f.t && f.t.boarding) {
            f.t.boarding.on++;
            f.t.boarding.left--;
            f.t.pax = (f.t.pax || 0) + 1;
          }
        } else if (f.st === 'leave') f.st = 'gone';
      }
      if (f.st === 'gone') continue;
      const k = f.k * Math.min(1, f.age), bob = go ? Math.abs(Math.sin(f.ph)) * 0.07 : 0;
      M4.compose(V.set(f.x, PLATFORM[f.p].y + bob, f.z), Q.setFromAxisAngle(UP, f.a + (go ? Math.sin(f.ph) * 0.08 : Math.sin(f.age * 0.11 + f.ph) * 0.25)), SC.setScalar(Math.max(0.01, k)));
      this.m.forEach((m, i) => {
        m.setMatrixAt(n, M4);
        m.setColorAt(n, f.c[i]);
      });
      n++;
    }
    this.folk = this.folk.filter((f) => f.st !== 'gone');
    for (const m of this.m) {
      m.count = n;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }
}

// ---------- cars: a 1960s sedan and a ute ----------
function carGeo(ute) {
  const sh = (pts, w, bev) => {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(s, { depth: w - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, steps: 1 }).translate(0, 0, -w / 2 + bev);
  };
  const body = [part(sh([[-2.55, 0.5], [2.5, 0.5], [2.55, 1.0], [2.3, 1.12], [0.95, 1.2], [-1.4, 1.2], [-2.5, 1.14], [-2.62, 0.95]], 1.95, 0.1), 0, 0, 0, 0xffffff)];
  body.push(part(new THREE.BoxGeometry(ute ? 1.35 : 1.95, 0.09, 1.55), ute ? 0.05 : -0.25, 1.86, 0, 0xffffff));
  if (ute) body.push(part(new THREE.BoxGeometry(1.75, 0.06, 1.6), -1.6, 1.24, 0, 0x3a332c));
  const glass = part(sh(ute ? [[-0.72, 1.2], [1.1, 1.2], [0.6, 1.8], [-0.55, 1.8]] : [[-1.65, 1.2], [1.05, 1.2], [0.55, 1.8], [-1.1, 1.8]], 1.6, 0.06), 0, 0, 0, 0x1b2731);
  const dark = [glass];
  for (const x of [-1.6, 1.6]) for (const z of [-0.86, 0.86]) {
    dark.push(part(new THREE.CylinderGeometry(0.4, 0.4, 0.28, 14), x, 0.42, z, 0x151515, Math.PI / 2));
    dark.push(part(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 10), x, 0.42, z, 0xb8bcc0, Math.PI / 2));
  }
  for (const x of [-2.68, 2.66]) dark.push(part(new THREE.BoxGeometry(0.1, 0.17, 1.95), x, 0.66, 0, 0xc4c8cc));
  const lamp = [part(new THREE.SphereGeometry(0.15, 8, 6), 2.56, 0.95, 0.68, 0xfff0c8), part(new THREE.SphereGeometry(0.15, 8, 6), 2.56, 0.95, -0.68, 0xfff0c8), part(new THREE.BoxGeometry(0.08, 0.16, 0.36), -2.66, 0.98, 0.7, 0xd02418), part(new THREE.BoxGeometry(0.08, 0.16, 0.36), -2.66, 0.98, -0.7, 0xd02418)];
  return [body, dark, lamp].map((l) => mergeGeometries(l));
}

export function buildLife({ T, layout, loops, sc, mat, R, animate, roadPts }) {
  const crowd = new Crowd(layout);
  const glow = { lamps: new THREE.MeshBasicMaterial({ color: 0xe9e4d4 }), pools: null };

  // ---- the road as a circuit: out on one side, back on the other, turning at each end
  const n = roadPts.length, LANE = 2.1, A = [], B = [];
  for (let i = 2; i < n; i++) {
    const p = roadPts[i], q = roadPts[Math.min(n - 1, i + 1)], o = roadPts[i - 1], l = Math.hypot(q.x - o.x, q.z - o.z) || 1, ux = (q.x - o.x) / l, uz = (q.z - o.z) / l;
    A.push([p.x + uz * LANE, p.z - ux * LANE]); // keep left
    B.push([p.x - uz * LANE, p.z + ux * LANE]);
  }
  const arc = (from, to) => {
    const cx = (from[0] + to[0]) / 2, cz = (from[1] + to[1]) / 2, a0 = Math.atan2(from[1] - cz, from[0] - cx), r = LANE, out = [];
    for (let i = 1; i < 12; i++) out.push([cx + Math.cos(a0 + (i / 12) * Math.PI) * r * 1.0, cz + Math.sin(a0 + (i / 12) * Math.PI) * r]);
    return out;
  };
  const circuit = new Loop('road', [...A, ...arc(A[A.length - 1], B[B.length - 1]), ...B.reverse(), ...arc(B[B.length - 1], A[0])]);

  // ---- level crossing: found where the road meets the main lines
  const hits = [];
  for (const L of [loops.outer, loops.inner]) {
    let b = 1e9, at = 0, s = 0;
    roadPts.forEach((p, i) => {
      if (p.x > -200) return;
      const h = L.nearest(p.x, p.z);
      if (h.d < b) { b = h.d; at = i; s = h.s; }
    });
    hits.push({ L, i: at, s });
  }
  const i0 = Math.min(hits[0].i, hits[1].i), i1 = Math.max(hits[0].i, hits[1].i);
  const mid = roadPts[Math.round((i0 + i1) / 2)], a0 = roadPts[i0 - 2], a1 = roadPts[i1 + 2], L0 = Math.hypot(a1.x - a0.x, a1.z - a0.z), ux = (a1.x - a0.x) / L0, uz = (a1.z - a0.z) / L0, ry = Math.atan2(-uz, ux);
  const timber = mat(0x5f4c3a, { rough: 0.95 }), white = mat(0xf1eee4, { rough: 0.6 }), red = mat(0xc0281c, { rough: 0.5 }), black = mat(0x1c1c1e, { rough: 0.6 });
  // timber deck, level with the rails, between and beside them
  for (const h of hits) {
    const p = h.L.pos(h.s), t = h.L.tangent(h.s), r = Math.atan2(-t.z, t.x), nx = -t.z, nz = t.x;
    for (const [o, w] of [[0, 1.05], [-1.7, 1.2], [1.7, 1.2]]) sc.box(9.6, 0.42, w, timber, p.x + nx * o, 0.67, p.z + nz * o, r);
  }
  const booms = [], lampsRed = [new THREE.MeshBasicMaterial({ color: 0x4a1410 }), new THREE.MeshBasicMaterial({ color: 0x4a1410 })];
  const gapA = Math.hypot(roadPts[i0].x - mid.x, roadPts[i0].z - mid.z) + 9.5, gapB = Math.hypot(roadPts[i1].x - mid.x, roadPts[i1].z - mid.z) + 9.5;
  for (const [d, side] of [[-gapA, 1], [gapB, -1]]) {
    const bx = mid.x + ux * d - uz * side * -5.4, bz = mid.z + uz * d + ux * side * -5.4;
    sc.geo(new THREE.CylinderGeometry(0.2, 0.26, 6.4, 8), white, bx, 3.2, bz);
    sc.box(1.1, 1.5, 1.0, mat(0x8d9296, { rough: 0.6, metal: 0.3 }), bx, 0.75, bz, ry);
    for (const s of [-0.75, 0.75]) sc.geo(new THREE.BoxGeometry(0.12, 3.0, 0.5), white, bx - ux * side * -0.3, 5.6, bz - uz * side * -0.3, ry, 1, 1, 1, s);
    lampsRed.forEach((m, i) => {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), m);
      l.position.set(bx + -uz * (i ? 0.75 : -0.75) + ux * side * -0.35 * -1, 3.9, bz + ux * (i ? 0.75 : -0.75));
      layout.add(l);
    });
    const g = new THREE.Group(), arm = new THREE.Group();
    g.position.set(bx, 1.5, bz);
    g.rotation.y = ry;
    for (let k = 0; k < 6; k++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 1.62), k % 2 ? red : white);
      seg.position.z = side * (0.9 + k * 1.62);
      seg.castShadow = true;
      arm.add(seg);
    }
    g.add(arm);
    layout.add(g);
    booms.push({ arm, side });
  }
  // St Andrew's cross style "whistle" boards on the approaches
  const crossing = { closed: false, k: 0, t: 0, hits, pos: new THREE.Vector3(mid.x, 2, mid.z), booms };

  // ---- cars
  const kinds = [carGeo(false), carGeo(true)], paint = [0xb23a2c, 0x3565a8, 0xe9e2ca, 0x3f7a55, 0xe0a83a, 0x7fb0b8].map((c) => new THREE.Color(c));
  const cars = Array.from({ length: 6 }, (_, i) => ({ s: (i / 6) * circuit.length + R() * 20, v: 0, top: 12 + R() * 4, k: i % 3 === 2 ? 1 : 0, c: paint[i] }));
  const mats = [new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.15 }), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.2 }), new THREE.MeshBasicMaterial({ vertexColors: true })];
  const meshes = kinds.map((g, k) => g.map((geo, j) => {
    const im = new THREE.InstancedMesh(geo, mats[j], cars.filter((c) => c.k === k).length);
    im.castShadow = j < 2;
    im.frustumCulled = false;
    layout.add(im);
    return im;
  }));
  kinds.forEach((_, k) => cars.filter((c) => c.k === k).forEach((c, i) => { meshes[k][0].setColorAt(i, c.c); }));
  const stops = [[mid.x - ux * (gapA + 4), mid.z - uz * (gapA + 4), 1], [mid.x + ux * (gapB + 4), mid.z + uz * (gapB + 4), -1]].map(([x, z, d]) => circuit.nearest(x + uz * LANE * d, z - ux * LANE * d).s);
  const p = new THREE.Vector3(), t = new THREE.Vector3();
  const drive = (dt) => {
    for (const c of cars) {
      let want = c.top;
      for (const o of cars) {
        if (o === c) continue;
        const gap = circuit.wrap(o.s - c.s) - 6.5;
        if (gap < 30) want = Math.min(want, Math.sqrt(2 * 12 * Math.max(0, gap - 2)));
      }
      if (crossing.closed) for (const s of stops) { const d = circuit.wrap(s - c.s); if (d < 45) want = Math.min(want, d < 0.8 ? 0 : Math.sqrt(2 * 10 * d)); }
      const e = Math.min(circuit.wrap(A.length * 2 - c.s + 8), circuit.wrap(-c.s + 6));
      if (e < 16) want = Math.min(want, 5);
      c.v += Math.max(-26 * dt, Math.min(7 * dt, want - c.v));
      c.s = circuit.wrap(c.s + Math.max(0, c.v) * dt);
    }
    kinds.forEach((_, k) => cars.filter((c) => c.k === k).forEach((c, i) => {
      circuit.pos(c.s, p);
      circuit.tangent(c.s, t);
      M4.compose(p.setY(0.02), Q.setFromAxisAngle(UP, Math.atan2(-t.z, t.x)), SC.setScalar(1));
      for (const m of meshes[k]) m.setMatrixAt(i, M4);
    }));
    for (const l of meshes) for (const m of l) m.instanceMatrix.needsUpdate = true;
  };

  // ---- lamps: along the platforms and the road, with a pool of light under each at night
  const spots = [];
  if (T.id === 'nsw') for (const [x, z] of [[-168, -52], [-160, 28], [-196, -44], [-222, -12], [-196, 22]]) {
    spots.push([x, z, x > -170 ? 10 : 0, 0.05]);
    if (x > -170) sc.geo(new THREE.CylinderGeometry(0.16, 0.24, 10, 6), mat(0x2f4d33, { rough: 0.7 }), x, 5, z);
  }
  for (let x = -90; x <= 90; x += 30) spots.push([x, 192.5, 8.6, 1.3], [x, 161.2, 0, 1.3]);
  for (let x = 20; x <= 100; x += 27) spots.push([x, 74.6, 0, 1.3]);
  for (let i = 60; i < n - 5; i += 24) {
    const a = roadPts[i], b = roadPts[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z) || 1, x = a.x - ((b.z - a.z) / l) * 6.2, z = a.z + ((b.x - a.x) / l) * 6.2;
    spots.push([x, z, 9.4, 0.05]);
    sc.geo(new THREE.CylinderGeometry(0.16, 0.24, 9.4, 6), mat(0x2f4d33, { rough: 0.7 }), x, 4.7, z);
  }
  const globes = spots.filter((s) => s[2]), gi = new THREE.InstancedMesh(new THREE.SphereGeometry(0.55, 10, 8), glow.lamps, globes.length);
  globes.forEach(([x, z, h], i) => gi.setMatrixAt(i, M4.makeTranslation(x, h, z)));
  layout.add(gi);
  const pc = document.createElement('canvas');
  pc.width = pc.height = 128;
  const pg = pc.getContext('2d'), gr = pg.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [k, v] of [[0, 1], [0.25, 0.62], [0.55, 0.2], [1, 0]]) gr.addColorStop(k, `rgba(255,255,255,${v})`);
  pg.fillStyle = gr;
  pg.fillRect(0, 0, 128, 128);
  glow.tex = new THREE.CanvasTexture(pc);
  glow.pools = new THREE.MeshBasicMaterial({ map: glow.tex, color: 0xffb865, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const pi = new THREE.InstancedMesh(new THREE.PlaneGeometry(30, 30).rotateX(-Math.PI / 2), glow.pools, spots.length);
  spots.forEach(([x, z, , y], i) => pi.setMatrixAt(i, M4.makeTranslation(x, y + 0.12, z)));
  pi.visible = false;
  layout.add(pi);
  glow.poolMesh = pi;

  return {
    crowd, crossing, glow, cars, circuit,
    update(dt, trains) {
      crowd.update(dt);
      // the crossing closes well before a train and opens once it has gone past
      let shut = false;
      for (const tr of trains) for (const h of hits) {
        if (tr.loop !== h.L) continue;
        const ahead = tr.speed >= 0 ? h.L.wrap(h.s - tr.s) : h.L.wrap(tr.tail - h.s);
        const on = h.L.wrap(h.s - tr.tail) < tr.length + 5;
        if (on || (Math.abs(tr.speed) > 0.4 && ahead < Math.max(45, Math.abs(tr.speed) * 5))) shut = true;
      }
      crossing.closed = shut;
      crossing.k += Math.max(-dt / 2.2, Math.min(dt / 1.8, (shut ? 1 : 0) - crossing.k));
      crossing.t += dt;
      for (const b of booms) b.arm.rotation.x = -b.side * (1 - crossing.k) * 1.35;
      const f = Math.floor(crossing.t * 2.4) % 2;
      lampsRed.forEach((m, i) => m.color.setHex(crossing.closed && f === i ? 0xff3a22 : 0x4a1410));
      drive(dt);
    },
  };
}
