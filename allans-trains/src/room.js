// Allan's Railway v3 – the shed around the layout, and the painted sky behind it.
// v2 had no fourth wall: low views looked out into black. Now there is a whole room.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const R = rng(1210);
function tex(w, h, paint, repeat) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}
const lam = (o) => new THREE.MeshLambertMaterial(o);

export function buildRoom(layout, T) {
  const lamps = []; // things that glow when it gets dark
  const X = 1150, Z0 = -760, Z1 = 1250, Y0 = -85, H = 620;
  const add = (geo, mat, x, y, z, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    if (geo.type === 'PlaneGeometry') m.renderOrder = 0.7;
    layout.add(m);
    return m;
  };
  // floorboards
  const boards = tex(1024, 1024, (g, w, h) => {
    const n = 12, bh = h / n;
    for (let i = 0; i < n; i++) {
      let x = -R() * 300;
      while (x < w) {
        const l = 300 + R() * 420, v = 0.8 + R() * 0.32;
        g.fillStyle = `rgb(${126 * v},${88 * v},${56 * v})`;
        g.fillRect(x, i * bh, l, bh);
        for (let k = 0; k < 16; k++) {
          g.strokeStyle = `rgba(${R() < 0.6 ? '50,28,12' : '190,140,95'},${0.05 + R() * 0.12})`;
          g.lineWidth = 0.6 + R() * 1.6;
          const y = i * bh + R() * bh;
          g.beginPath();
          g.moveTo(x, y);
          g.bezierCurveTo(x + l * 0.3, y + (R() - 0.5) * 9, x + l * 0.6, y + (R() - 0.5) * 9, x + l, y);
          g.stroke();
        }
        g.fillStyle = 'rgba(20,10,4,.6)';
        g.fillRect(x + l - 1.5, i * bh, 2, bh);
        x += l;
      }
      g.fillStyle = 'rgba(20,10,4,.65)';
      g.fillRect(0, i * bh, w, 2);
    }
  }, [5, 5]);
  const floor = add(new THREE.PlaneGeometry(X * 2, Z1 - Z0), lam({ map: boards }), 0, Y0, (Z0 + Z1) / 2, -Math.PI / 2);
  floor.receiveShadow = true;
  // a worn rug under the layout, so the board does not float on the timber
  const rug = tex(512, 320, (g, w, h) => {
    g.fillStyle = '#4a3a30';
    g.fillRect(0, 0, w, h);
    for (const [i, c] of [[12, '#8f7c5c'], [18, '#38423a'], [34, '#8f7c5c'], [38, '#54443a']]) { g.fillStyle = c; g.fillRect(i, i, w - 2 * i, h - 2 * i); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,230,200'},.07)`; g.fillRect(R() * w, R() * h, 2, 1); }
  });
  add(new THREE.PlaneGeometry(1120, 760), lam({ map: rug }), 0, Y0 + 0.5, 30, -Math.PI / 2).receiveShadow = true;

  // walls: painted boards above, stained tongue-and-groove below. One-sided, so from outside you see in.
  const wall = tex(1024, 512, (g, w, h) => {
    g.fillStyle = '#d8cbab';
    g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(90,70,40,.13)'; g.fillRect(x, 0, 2, h * 0.68); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 2, 0, 1.5, h * 0.68); }
    g.fillStyle = '#4c5b46';
    g.fillRect(0, h * 0.68, w, h * 0.32);
    for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.24)'; g.fillRect(x, h * 0.68, 1.5, h * 0.3); }
    g.fillStyle = '#7b5431';
    g.fillRect(0, h * 0.665, w, 12);
    g.fillRect(0, h * 0.965, w, h * 0.04);
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(40,25,10,.22)');
    gr.addColorStop(0.3, 'rgba(40,25,10,0)');
    gr.addColorStop(1, 'rgba(30,20,10,.3)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, [3, 1]);
  const wallM = lam({ map: wall });
  const midZ = (Z0 + Z1) / 2, D = Z1 - Z0;
  add(new THREE.PlaneGeometry(X * 2, H), wallM, 0, Y0 + H / 2, Z0);
  add(new THREE.PlaneGeometry(X * 2, H), wallM, 0, Y0 + H / 2, Z1, 0, Math.PI);
  add(new THREE.PlaneGeometry(D, H), wallM, -X, Y0 + H / 2, midZ, 0, Math.PI / 2);
  add(new THREE.PlaneGeometry(D, H), wallM, X, Y0 + H / 2, midZ, 0, -Math.PI / 2);
  // ceiling: boards and rafters
  const ceil = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#b9a888';
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) { g.fillStyle = 'rgba(60,40,20,.28)'; g.fillRect(0, y, w, 1.5); }
    g.fillStyle = '#6e4e30';
    g.fillRect(0, 0, 26, h);
    g.fillStyle = 'rgba(0,0,0,.25)';
    g.fillRect(26, 0, 8, h);
  }, [9, 6]);
  add(new THREE.PlaneGeometry(X * 2, D), lam({ map: ceil, emissive: 0x3a3020 }), 0, Y0 + H, midZ, Math.PI / 2);

  // windows with a garden outside
  const view = tex(512, 320, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h);
    s.addColorStop(0, '#8fc1ec');
    s.addColorStop(0.75, '#e4f1f6');
    g.fillStyle = s;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const x = R() * w, y = h * (0.62 + R() * 0.4), v = 70 + R() * 70;
      g.fillStyle = `rgba(${v * 0.75},${v},${v * 0.5},.85)`;
      g.beginPath();
      g.ellipse(x, y, 14 + R() * 26, 10 + R() * 18, 0, 0, 6.28);
      g.fill();
    }
    g.fillStyle = '#efe9da';
    for (const x of [0, w / 2 - 8, w - 16]) g.fillRect(x, 0, 16, h);
    for (const y of [0, h * 0.42, h - 16]) g.fillRect(0, y, w, 16);
  });
  const winM = new THREE.MeshBasicMaterial({ map: view });
  const frame = [];
  const boxAt = (list, w, h, d, x, y, z, ry = 0) => list.push(new THREE.BoxGeometry(w, h, d).toNonIndexed().rotateY(ry).translate(x, y, z));
  for (const [x, z, ry] of [[-560, Z0 + 3, 0], [560, Z0 + 3, 0], [-X + 3, 236, Math.PI / 2], [X - 3, 236, -Math.PI / 2], [-520, Z1 - 3, Math.PI], [520, Z1 - 3, Math.PI]]) {
    add(new THREE.PlaneGeometry(330, 200), winM, x, 290, z, 0, ry);
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const [w, h, dx, dy] of [[362, 16, 0, 108], [390, 14, 0, -108], [16, 216, -173, 0], [16, 216, 173, 0]]) boxAt(frame, w, h, 10, x + c * dx, 290 + dy, z - s * dx, ry);
  }
  // door and shelves, framed pictures: the things you see behind the trains in low views
  boxAt(frame, 190, 400, 10, 0, Y0 + 200, Z1 - 5);
  for (const y of [120, 215]) boxAt(frame, 420, 8, 46, 0, y, Z0 + 26);
  for (const y of [70, 160, 250]) for (const x of [-X + 26, X - 26]) boxAt(frame, 46, 8, 460, x, y, -330);
  const trim = lam({ color: 0x8a6238 });
  layout.add(new THREE.Mesh(mergeGeometries(frame), trim));
  const goods = new Map();
  const col = (c) => goods.get(c) || goods.set(c, []).get(c);
  const cols = [0x8c2f24, 0x2d5240, 0x2b4570, 0xc79a3a, 0xd9ceb0, 0x5a4a3c];
  const row = (n, place) => { for (let i = 0; i < n; i++) place(i, col(cols[Math.floor(R() * cols.length)])); };
  for (const y of [124, 219]) row(9, (i, l) => { const h = 22 + R() * 34; boxAt(l, 32 + R() * 10, h, 34, -185 + i * 46, y + h / 2, Z0 + 26); });
  for (const s of [-1, 1]) for (const y of [74, 164, 254]) row(10, (i, l) => { const h = 20 + R() * 40; boxAt(l, 34, h, 26 + R() * 14, s * (X - 26), y + h / 2, -535 + i * 46); });
  for (const [c, l] of goods) if (l.length) layout.add(new THREE.Mesh(mergeGeometries(l), lam({ color: c })));

  const poster = (title, sub, bg, fg) => tex(256, 360, (g, w, h) => {
    g.fillStyle = '#e9dfc4';
    g.fillRect(0, 0, w, h);
    g.fillStyle = bg;
    g.fillRect(12, 12, w - 24, h - 96);
    g.fillStyle = 'rgba(255,240,200,.85)';
    g.beginPath();
    g.arc(w * 0.7, 74, 30, 0, 6.28);
    g.fill();
    g.fillStyle = fg;
    g.beginPath();
    g.moveTo(12, 200);
    for (let x = 12; x <= w - 12; x += 8) g.lineTo(x, 196 + 14 * Math.sin(x * 0.03) + 8 * Math.sin(x * 0.09));
    g.lineTo(w - 12, h - 84);
    g.lineTo(12, h - 84);
    g.fill();
    // engine, side on
    g.fillStyle = '#17181a';
    g.fillRect(56, 196, 104, 26);
    g.fillRect(150, 172, 38, 50);
    g.fillRect(70, 170, 13, 28);
    g.fillRect(104, 184, 20, 16);
    for (const x of [78, 110, 142, 172]) { g.beginPath(); g.arc(x, 230, 13, 0, 6.28); g.fill(); }
    g.fillStyle = '#2a2018';
    g.textAlign = 'center';
    g.font = 'bold 30px Georgia';
    g.fillText(title, w / 2, h - 48);
    g.font = '17px Georgia';
    g.fillText(sub, w / 2, h - 22);
  });
  for (const [x, z, ry, t] of [[-250, Z1 - 4, Math.PI, ['GOULBURN', 'by steam', '#7fa7b8', '#5f7a4a']], [250, Z1 - 4, Math.PI, ['1076', 'Goulburn Roundhouse', '#c98a4a', '#6d4a2c']], [-X + 4, -40, Math.PI / 2, ['THE GHAN', 'Farina to Alice', '#d99a5a', '#a5532e']], [X - 4, -40, -Math.PI / 2, ['3801', 'Newcastle Flyer', '#5f8f8a', '#2d5a3e']]])
    add(new THREE.PlaneGeometry(105, 148), lam({ map: poster(...t) }), x, 270, z, 0, ry);

  // two enamel lamp shades over the layout (glow in the evening)
  const shadeM = lam({ color: 0x2f4d3c, side: THREE.DoubleSide }), glow = new THREE.MeshBasicMaterial({ color: 0x3a3630 });
  for (const x of [-190, 190]) {
    add(new THREE.CylinderGeometry(1, 1, 130, 6), lam({ color: 0x222222 }), x, 470, -150);
    add(new THREE.CylinderGeometry(9, 46, 30, 32, 1, true), shadeM, x, 395, -150);
    add(new THREE.SphereGeometry(13, 16, 12), glow, x, 384, -150);
  }
  lamps.push(glow);
  return { winM, glow };
}

// ---------- the painted backscene ----------
export function paintedSky(BOARD, P) {
  const H = 112, r = 80, side = 330;
  const hx = BOARD.hx + 1, hz = BOARD.hz + 1, pts = [];
  const arc = (cx, cz, a0) => { for (let i = 0; i <= 20; i++) { const a = a0 + ((Math.PI / 2) * i) / 20; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); } };
  for (let z = -hz + side; z > -hz + r + 5; z -= 24) pts.push([-hx, z]);
  arc(-hx + r, -hz + r, Math.PI);
  arc(hx - r, -hz + r, Math.PI * 1.5);
  for (let z = -hz + r + 10; z <= -hz + side + 1; z += 24) pts.push([hx, z]);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[cum.length - 1], pos = [], uv = [], idx = [];
  pts.forEach(([x, z], i) => {
    // the board steps down towards the front, like a cut hardboard panel
    const h = H * (0.42 + 0.58 * Math.min(1, Math.max(0, (hz * 0.42 - z) / 150)));
    pos.push(x, -0.5, z, x, h, z);
    uv.push(cum[i] / total, 0, cum[i] / total, (h + 0.5) / (H + 0.5));
  });
  for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const W = 4096, Hp = 512;
  const map = tex(W, Hp, (g) => {
    const s = g.createLinearGradient(0, 0, 0, 400);
    s.addColorStop(0, P.sky?.[0] || '#4a86bf');
    s.addColorStop(0.55, P.sky?.[1] || '#93bfe0');
    s.addColorStop(1, P.sky?.[2] || '#e6e9df');
    g.fillStyle = s;
    g.fillRect(0, 0, W, Hp);
    // clouds from layered noise: flat grey bases, bright tops
    const cw = 1024, ch = 200, cc = document.createElement('canvas');
    cc.width = cw;
    cc.height = ch;
    const cg = cc.getContext('2d'), im = cg.createImageData(cw, ch);
    const N = 64, grid = Float32Array.from({ length: N * N }, () => R());
    const n2 = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
      const q = (a, b) => grid[(((b % N) + N) % N) * N + (((a % N) + N) % N)];
      return (q(xi, yi) * (1 - u) + q(xi + 1, yi) * u) * (1 - v) + (q(xi, yi + 1) * (1 - u) + q(xi + 1, yi + 1) * u) * v;
    };
    const fbm = (x, y) => { let a = 0, k = 0.5; for (let o = 0; o < 5; o++) { a += k * n2(x, y); x *= 2; y *= 2; k *= 0.5; } return a; };
    for (let y = 0; y < ch; y++)
      for (let x = 0; x < cw; x++) {
        const sq = 1 + (y / ch) * 1.6; // clouds pack together towards the horizon
        const f = (yy) => fbm((x / cw) * 15, (yy / ch) * 3.6 * sq);
        const d = f(y) - 0.5 + 0.06 * Math.sin(x * 0.019) - 0.05 * Math.abs(y / ch - 0.45);
        const a = Math.min(1, Math.max(0, d * 9)), lit = Math.min(1, Math.max(0, 0.62 + (f(y) - f(y - 9)) * 5));
        const i = (y * cw + x) * 4;
        im.data[i] = 196 + 59 * lit;
        im.data[i + 1] = 204 + 48 * lit;
        im.data[i + 2] = 216 + 32 * lit;
        im.data[i + 3] = 235 * a * Math.min(1, Math.max(0, (y / ch - 0.05) * 6)); // clear blue at the very top
      }
    cg.putImageData(im, 0, 0);
    g.imageSmoothingQuality = 'high';
    g.drawImage(cc, 0, 10, W, 300);
    // ranges: the far ones fade into the haze, the near ones carry tree texture
    const ridge = (base, amp, c, freq, seed, rough, trees) => {
      const y = (x) => base - amp * (fbm(x * freq + seed, seed) * 1.6 - 0.35) - rough * fbm(x * freq * 9 + seed, 3.3);
      const col = new THREE.Color(c), top = col.clone().offsetHSL(0, 0.02, 0.05), bot = col.clone().lerp(new THREE.Color('#dfe3dc'), 0.14);
      const gr = g.createLinearGradient(0, base - amp, 0, base + 40);
      gr.addColorStop(0, '#' + top.getHexString());
      gr.addColorStop(1, '#' + bot.getHexString());
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, Hp);
      for (let x = 0; x <= W; x += 3) g.lineTo(x, y(x));
      g.lineTo(W, Hp);
      g.fill();
      // bush on the slopes: many small soft marks in lines that follow the hill
      for (let i = 0; i < trees; i++) {
        const x = R() * W, yy = y(x), dy = R() ** 1.5 * (Hp - yy) * 0.6, k = 0.7 + R() * 1.7;
        if (fbm(x * 0.012 + seed, dy * 0.05) < 0.42) continue;
        g.fillStyle = `rgba(${R() < 0.66 ? '40,58,34' : '196,196,140'},${0.1 + R() * 0.2})`;
        g.beginPath();
        g.ellipse(x, yy + dy, k * 1.7, k * 0.9, 0, 0, 6.28);
        g.fill();
      }
    };
    ridge(338, 120, P.ridges[0], 0.0021, 4, 5, 0);
    ridge(382, 88, P.ridges[1], 0.0034, 11, 7, 16000);
    ridge(424, 52, P.ridges[2], 0.0052, 23, 6, 26000);
    const gg = g.createLinearGradient(0, 432, 0, Hp);
    gg.addColorStop(0, P.ground[0]);
    gg.addColorStop(1, P.ground[1]);
    g.fillStyle = gg;
    g.beginPath();
    g.moveTo(0, Hp);
    for (let x = 0; x <= W; x += 6) g.lineTo(x, 440 - 9 * fbm(x * 0.004, 40));
    g.lineTo(W, Hp);
    g.fill();
    // painted gums: trunk, shadow side, sunlit side
    const list = Array.from({ length: 620 }, () => ({ x: R() * W, d: R() })).sort((a, b) => a.d - b.d);
    for (const { x, d } of list) {
      const k = 5 + d * 15, y = 441 + d * 34;
      g.strokeStyle = 'rgba(196,186,166,.8)';
      g.lineWidth = 0.8 + d * 1.6;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (R() - 0.5) * 3, y - k * 1.3);
      g.stroke();
      const c = new THREE.Color(P.trees[Math.floor(R() * P.trees.length)]);
      for (let j = 0; j < 9; j++) {
        const lx = (R() - 0.5) * k * 1.5, ly = -k * (1.1 + R() * 0.8);
        g.fillStyle = '#' + c.clone().offsetHSL(0, 0, lx < 0 ? 0.06 + R() * 0.04 : -0.03).getHexString();
        g.beginPath();
        g.ellipse(x + lx, y + ly, k * (0.28 + R() * 0.2), k * (0.2 + R() * 0.12), 0, 0, 6.28);
        g.fill();
      }
      g.fillStyle = 'rgba(40,45,20,.16)';
      g.beginPath();
      g.ellipse(x + k * 0.4, y + 1, k * 0.9, 2 + d * 2, 0, 0, 6.28);
      g.fill();
    }
  });
  const grp = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.3 });
  grp.add(new THREE.Mesh(geo, mat));
  // stars for the night, on a skin just in front of the board
  const sp = [], tmp = new THREE.Vector3();
  for (let i = 0; i < 460; i++) {
    let d = R() * total, k = 1;
    while (k < pts.length - 1 && cum[k] < d) k++;
    const u = (d - cum[k - 1]) / (cum[k] - cum[k - 1] || 1), x = pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * u, z = pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * u;
    const y = 46 + R() * 64;
    if (y > H * (0.42 + 0.58 * Math.min(1, Math.max(0, (hz * 0.42 - z) / 150))) - 3) continue;
    tmp.set(-x, 0, -z).normalize();
    sp.push(x + tmp.x * 1.2, y, z + tmp.z * 1.2);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xfff4dc, size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0 }));
  stars.visible = false;
  grp.add(stars);
  return { group: grp, mat, stars, map };
}

// "Inside the model": from the footplate and the lineside the train room gives way to open country all round.
// The same painted sky, wrapped right round the horizon (once there, once back, so it has no seam),
// and paddocks that carry on past the edge of the board.
export function openCountry(BOARD, sky, T, groundMat) {
  const grp = new THREE.Group(), N = 96, RAD = 900, pos = [], uv = [], idx = [];
  // [distance, height, how far up the picture]
  const rows = [[RAD, -34, 0], [RAD, 290, 0.94], [RAD * 0.8, 560, 0.97], [RAD * 0.45, 740, 0.985], [1, 800, 0.995]];
  for (const [r, y, v] of rows) for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.6;
    pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
    uv.push(1 - Math.abs(1 - (i / N) * 2), v);
  }
  for (let q = 0; q < rows.length - 1; q++) for (let i = 0; i < N; i++) { const a = q * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ map: sky.map, side: THREE.DoubleSide, fog: false });
  const dome = new THREE.Mesh(g, mat);
  dome.renderOrder = 0.8;
  grp.add(dome);
  // paddocks: a frame of ground from the board edge to the horizon, fading to the painted ground colour
  const hx = BOARD.hx, hz = BOARD.hz, gp = [], gc = [], gi = [], M = 120, near = new THREE.Color(T.ground.base), far = new THREE.Color(T.backscene.ground[0]), c = new THREE.Color();
  const steps = [0, 30, 90, 220, 420, 700];
  for (const d of steps) for (let i = 0; i <= M; i++) {
    const a = (i / M) * Math.PI * 2, k = Math.min(hx / Math.abs(Math.cos(a) || 1e-6), hz / Math.abs(Math.sin(a) || 1e-6)), r = Math.min(RAD + 6, d === 700 ? RAD + 6 : k + d);
    gp.push(Math.cos(a) * r, d ? -0.5 + 2.2 * Math.sin(a * 5 + d) * Math.min(1, d / 200) + (d > 300 ? (d - 300) * 0.02 : 0) : -0.25, Math.sin(a) * r);
    c.copy(near).lerp(far, Math.min(1, d / 300)).multiplyScalar(0.94 + R() * 0.1);
    gc.push(c.r, c.g, c.b);
  }
  for (let q = 0; q < steps.length - 1; q++) for (let i = 0; i < M; i++) { const a = q * (M + 1) + i, b = a + M + 1; gi.push(a, a + 1, b, b, a + 1, b + 1); }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  gg.setAttribute('color', new THREE.Float32BufferAttribute(gc, 3));
  gg.setIndex(gi);
  gg.computeVertexNormals();
  const n = gg.attributes.normal;
  if (n.getY(M * 2) < 0) { gg.setIndex(gi.map((_, i) => gi[i - (i % 3) + [0, 2, 1][i % 3]])); gg.computeVertexNormals(); }
  groundMat.vertexColors = true;
  const land = new THREE.Mesh(gg, groundMat);
  land.renderOrder = 0.7;
  grp.add(land);
  const sp = [];
  for (let i = 0; i < 900; i++) { const a = R() * 6.283, e = 0.16 + R() * 1.25; sp.push(Math.cos(a) * Math.cos(e) * 700, Math.sin(e) * 700, Math.sin(a) * Math.cos(e) * 700); }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(sg, sky.stars.material);
  stars.renderOrder = 0.9;
  grp.add(stars);
  grp.visible = false;
  return { group: grp, mat, stars };
}
