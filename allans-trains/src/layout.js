// The model railway: room, baseboard, track and scenery.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Loop, roundedRect, RAIL_TOP } from './track.js';
import { mat, textTexture, S } from './models.js';
import * as LM from './landmarks.js';
import { buildBackscene, flockDetail, grassTufts, foliageTex, weatherboardMat, brickMat, corrugatedMat, addPeople } from './realism.js';

export const BOARD = { hx: 360, hz: 225 };

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const R = rng(1076);

// --- static batcher: merges many small meshes per material (few draw calls for iPad)
class Batcher {
  constructor() {
    this.bins = new Map();
  }
  add(geo, material, matrix) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(matrix);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!this.bins.has(material)) this.bins.set(material, []);
    this.bins.get(material).push(g);
  }
  box(w, h, d, material, x, y, z, ry = 0) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(1, 1, 1));
    this.add(new THREE.BoxGeometry(w, h, d), material, m);
  }
  geo(geo, material, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
    this.add(geo, material, m);
  }
  build(parent, castShadow = true) {
    for (const [material, geos] of this.bins) {
      const merged = mergeGeometries(geos, false);
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  }
}

function canvasTex(w, h, paint, repeat) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  paint(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}
function noise(g, w, h, n, cols, rMin, rMax, alpha = 0.25) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = alpha * (0.4 + R() * 0.6);
    g.fillStyle = cols[Math.floor(R() * cols.length)];
    g.beginPath();
    g.arc(R() * w, R() * h, rMin + R() * (rMax - rMin), 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

export function buildLayout(scene, T) {
  const loops = T.loops();
  const animate = [];
  const layout = new THREE.Group();
  scene.add(layout);

  // ---------------- room ----------------
  const floorTex = canvasTex(512, 512, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = ['#6b4a2e', '#77553a', '#5f4128', '#704d31'][i % 4];
      g.fillRect(0, i * 64, w, 64);
      g.fillStyle = 'rgba(0,0,0,.35)';
      g.fillRect(0, i * 64, w, 2);
      g.fillRect(((i * 197) % 400) + 50, i * 64, 2, 64);
    }
    noise(g, w, h, 600, ['#3a2614', '#8a6a48'], 1, 6, 0.15);
  }, [6, 6]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.8 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -85;
  floor.receiveShadow = true;
  layout.add(floor);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xd9cdb4, roughness: 0.95 });
  const walls = [
    [0, 1200 - 700, 0],
    [-1100, 0, Math.PI / 2],
    [1100, 0, -Math.PI / 2],
  ];
  for (const [x, z, ry] of walls) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(2400, 600), wallMat);
    w.position.set(x, 215, ry === 0 ? -700 : z);
    w.rotation.y = ry;
    layout.add(w);
  }
  // window (bright sky) on back wall
  const winTex = canvasTex(256, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#a8d4ff');
    gr.addColorStop(1, '#eaf6ff');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#7a9b5a';
    g.fillRect(0, h * 0.78, w, h * 0.22);
    g.strokeStyle = '#f2efe6';
    g.lineWidth = 8;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.beginPath();
    g.moveTo(w / 2, 0);
    g.lineTo(w / 2, h);
    g.stroke();
  });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(420, 210), new THREE.MeshBasicMaterial({ map: winTex }));
  win.position.set(-250, 200, -699);
  layout.add(win);

  // ---------------- baseboard ----------------
  const bb = new Batcher();
  const wood = mat(0x7a5532, { rough: 0.7 });
  const fascia = mat(0x2d3a2a, { rough: 0.6 });
  bb.box(BOARD.hx * 2 + 4, 10, 4, fascia, 0, -5, BOARD.hz + 2);
  bb.box(BOARD.hx * 2 + 4, 10, 4, fascia, 0, -5, -BOARD.hz - 2);
  bb.box(4, 10, BOARD.hz * 2, fascia, BOARD.hx + 2, -5, 0);
  bb.box(4, 10, BOARD.hz * 2, fascia, -BOARD.hx - 2, -5, 0);
  bb.box(BOARD.hx * 2, 2, BOARD.hz * 2, wood, 0, -1.2, 0);
  for (const x of [-330, 0, 330]) for (const z of [-200, 200]) bb.box(7, 75, 7, wood, x, -47, z);
  bb.build(layout);
  // brass plaque on the front fascia
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 7),
    new THREE.MeshStandardMaterial({ map: textTexture("ALLAN'S RAILWAY  ·  " + T.plaque, { w: 1024, h: 112, bg: '#c9a24a', fg: '#2a1d05', font: 'bold 64px Georgia', border: '#6b4e14' }), metalness: 0.6, roughness: 0.35 }),
  );
  plaque.position.set(0, -5, BOARD.hz + 4.1);
  layout.add(plaque);

  // ---------------- ground texture (painted, includes roads and track shoulders) -------------
  const GW = 2048, GH = Math.round((2048 * BOARD.hz) / BOARD.hx);
  const toPx = (x, z) => [((x + BOARD.hx) / (BOARD.hx * 2)) * GW, ((z + BOARD.hz) / (BOARD.hz * 2)) * GH];
  const pxPerCm = GW / (BOARD.hx * 2);
  const groundTex = canvasTex(GW, GH, (g, w, h) => {
    g.fillStyle = T.ground.base;
    g.fillRect(0, 0, w, h);
    // big soft paddock patches: greener in the gullies, drier on the rises
    for (let i = 0; i < 70; i++) {
      const x = R() * w, y = R() * h, rx = 60 + R() * 220, ry = 40 + R() * 140;
      const gr = g.createRadialGradient(x, y, 0, x, y, rx);
      const col = T.ground.patches[Math.floor(R() * T.ground.patches.length)];
      gr.addColorStop(0, `rgba(${col},0.5)`);
      gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr;
      g.beginPath();
      g.ellipse(x, y, rx, ry, R() * 3, 0, Math.PI * 2);
      g.fill();
    }
    noise(g, w, h, 4000, T.ground.n1, 4, 26, 0.22);
    noise(g, w, h, 9000, T.ground.n2, 1, 4, 0.35);
    // roads: gravel shoulders, then weathered country bitumen with lighter wheel tracks
    const roads = [
      [9, (gg) => {
        gg.moveTo(...toPx(-360, 120));
        gg.bezierCurveTo(...toPx(-250, 110), ...toPx(-200, 70), ...toPx(-120, 80));
        gg.lineTo(...toPx(-40, 90));
      }],
      [7, (gg) => {
        gg.moveTo(...toPx(360, -40));
        gg.bezierCurveTo(...toPx(300, -40), ...toPx(280, 10), ...toPx(250, 30));
      }],
    ];
    g.lineCap = 'round';
    for (const [wd, path] of roads) {
      for (const [col, k] of [['#a8997a', 1.35], ['#56534d', 1], ['rgba(120,116,108,.5)', 0.55], ['#5a5751', 0.25]]) {
        g.strokeStyle = col;
        g.lineWidth = wd * k * pxPerCm;
        g.beginPath();
        path(g);
        g.stroke();
      }
    }
    // track shoulders (ballast spill)
    for (const L of Object.values(loops)) {
      g.strokeStyle = 'rgba(90,84,74,.55)';
      g.lineWidth = 7.5 * pxPerCm;
      g.beginPath();
      for (let i = 0; i <= L.n; i += 4) {
        const [px, pz] = toPx(L.x[i % L.n], L.z[i % L.n]);
        i ? g.lineTo(px, pz) : g.moveTo(px, pz);
      }
      g.stroke();
    }
    // roundhouse yard (cinders)
    if (T.id === 'nsw') {
      g.fillStyle = 'rgba(70,64,56,.55)';
      g.beginPath();
      g.ellipse(...toPx(-190, -10), 75 * pxPerCm, 62 * pxPerCm, 0, 0, Math.PI * 2);
      g.fill();
    }
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(BOARD.hx * 2, BOARD.hz * 2), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  flockDetail(ground.material, 70);
  layout.add(ground);
  layout.add(buildBackscene(BOARD, T.backscene));

  // ---------------- track ----------------
  const ballastTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#77716a';
    g.fillRect(0, 0, w, h);
    noise(g, w, h, 1500, ['#5a554f', '#9a948c', '#6b5f52', '#4a4540'], 0.6, 2.2, 0.8);
  }, [1, 1]);
  const ballastMat = new THREE.MeshStandardMaterial({ map: ballastTex, roughness: 1 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x5e4433, metalness: 0.25, roughness: 0.75 });
  const railTopMat = new THREE.MeshStandardMaterial({ color: 0xd8dade, metalness: 0.9, roughness: 0.2 });
  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const sleeperCols = [0x4a3626, 0x3f3024, 0x55402e, 0x4d4238, 0x3a2e26, 0x5b4a3a].map((c) => new THREE.Color(c));
  const gauge = 1.435 * S;
  for (const L of Object.values(loops)) {
    layout.add(ribbon(L, [[-2.6, 0.02], [-1.7, 0.55], [1.7, 0.55], [2.6, 0.02]], ballastMat, 2, 0.08));
    for (const side of [-1, 1]) {
      const o = side * gauge / 2;
      layout.add(ribbon(L, [[o - 0.12, 0.6], [o - 0.12, RAIL_TOP - 0.02], [o + 0.12, RAIL_TOP - 0.02], [o + 0.12, 0.6]], railMat, 2, 0));
      layout.add(ribbon(L, [[o - 0.1, RAIL_TOP], [o + 0.1, RAIL_TOP]], railTopMat, 2, 0, true));
    }
    // sleepers
    const spacing = 0.69;
    const count = Math.floor(L.length / spacing);
    const sg = new THREE.BoxGeometry(0.3, 0.17, 3.0);
    const im = new THREE.InstancedMesh(sg, sleeperMat, count);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3(), t = new THREE.Vector3();
    const q = new THREE.Quaternion();
    for (let i = 0; i < count; i++) {
      const s = i * spacing;
      L.pos(s, p);
      L.tangent(s, t);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-t.z, t.x) + (R() - 0.5) * 0.04);
      m4.compose(p.setY(0.62), q, new THREE.Vector3(1, 1, 1));
      im.setMatrixAt(i, m4);
      im.setColorAt(i, sleeperCols[Math.floor(R() * sleeperCols.length)]);
    }
    im.receiveShadow = true;
    layout.add(im);
  }

  // ---------------- scenery ----------------
  const sc = new Batcher();
  const free = (x, z, clear = 12) => {
    if (Math.abs(x) > BOARD.hx - 6 || Math.abs(z) > BOARD.hz - 6) return false;
    for (const L of Object.values(loops)) if (L.nearest(x, z).d < clear) return false;
    for (const b of blockers) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < b[2] ** 2) return false;
    return true;
  };
  const blockers = [];
  const block = (x, z, r) => blockers.push([x, z, r]);

  // station: GOULBURN on the front straights
  const platMat = mat(0x9e968a, { rough: 0.9 });
  const edgeMat = mat(0xe8e2d0, { rough: 0.8 });
  const brick = brickMat(T.stationWall ?? 0x9a4b32, true);
  const plainBrick = brickMat(0x8e4a30, false, [2, 1]);
  const cream = mat(0xe4d7b5, { rough: 0.8 });
  const roofIron = corrugatedMat(0x8a9096, [8, 1]);
  const roofPlain = mat(0x7c8288, { rough: 0.5, metal: 0.5 });
  const greenTrim = mat(0x2f4d33, { rough: 0.7 });
  // front platform (outside the outer track)
  sc.box(200, 1.3, 9, platMat, 0, 0.65, 182 + 6.6);
  sc.box(200, 0.2, 0.8, edgeMat, 0, 1.35, 182 + 2.5);
  // inner platform (inside the inner track) + station building
  sc.box(200, 1.3, 12, platMat, 0, 0.65, 173 - 8.1);
  sc.box(200, 0.2, 0.8, edgeMat, 0, 1.35, 173 - 2.5);
  sc.box(70, 6, 9, brick, 0, 4, 173 - 13);
  sc.box(24, 8, 10, brick, 0, 5, 173 - 13);
  const hip = new THREE.ConeGeometry(1, 1, 4).rotateY(Math.PI / 4);
  sc.geo(hip, roofPlain, 0, 7 + 2.5, 173 - 13, 0, 52, 5, 8);
  sc.geo(hip, roofPlain, 0, 9 + 2.5, 173 - 13, 0, 18, 5, 8.5);
  for (let x = -32; x <= 32; x += 6) sc.box(2.2, 3.5, 0.2, greenTrim, x, 3.2, 173 - 8.4);
  // awnings with posts
  sc.box(140, 0.4, 7, roofIron, 0, 9.5, 173 - 7);
  sc.box(80, 0.4, 6, roofIron, 0, 8.5, 182 + 7);
  for (let x = -66; x <= 66; x += 12) sc.box(0.5, 8.2, 0.5, greenTrim, x, 5.4, 173 - 4.5);
  for (let x = -36; x <= 36; x += 12) sc.box(0.5, 7.2, 0.5, greenTrim, x, 4.9, 182 + 9);
  block(0, 160, 75);
  // seats and lamp posts
  for (let x = -90; x <= 90; x += 30) {
    // station bench: timber slats on cast-iron ends
    const slat = mat(0x8a6238, { rough: 0.85 }), iron = mat(0x2b3a2e, { rough: 0.6, metal: 0.3 });
    for (let k = 0; k < 3; k++) sc.box(4, 0.1, 0.22, slat, x + 10, 1.75, 182 + 8.6 + k * 0.28);
    for (let k = 0; k < 2; k++) sc.box(4, 0.22, 0.08, slat, x + 10, 2.1 + k * 0.32, 182 + 9.45);
    for (const dx of [-1.8, 1.8]) sc.box(0.12, 1.1, 0.9, iron, x + 10 + dx, 1.85, 182 + 9.0);
    sc.geo(new THREE.CylinderGeometry(0.15, 0.2, 7, 6), greenTrim, x, 4.8, 182 + 10.5);
  }
  // nameboards
  for (const [x, z] of [[-80, 182 + 10.4], [80, 182 + 10.4], [-80, 173 - 13.4], [80, 173 - 13.4]]) {
    const nb = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshStandardMaterial({ map: textTexture(T.station, { w: 512, h: 86, bg: '#f4f1e6', fg: '#1a1a1a', font: 'bold 58px Arial', border: '#1a1a1a', radius: 4 }), side: THREE.DoubleSide }));
    nb.position.set(x, 3.6, z);
    nb.rotation.z = (R() - 0.5) * 0.05;
    layout.add(nb);
    sc.box(0.3, 3.0, 0.3, greenTrim, x - 3.8, 2.6, z - 0.2);
    sc.box(0.3, 3.0, 0.3, greenTrim, x + 3.8, 2.6, z - 0.2);
  }

  // branch halt: ROUNDHOUSE SIDING
  const bz = -12 + 78;
  sc.box(90, 1.3, 8, platMat, 60, 0.65, bz + 6.1);
  sc.box(90, 0.2, 0.8, edgeMat, 60, 1.35, bz + 2.5);
  sc.box(18, 6, 6, cream, 60, 4.3, bz + 8);
  sc.geo(hip, mat(0xa33b2a, { rough: 0.6 }), 60, 9.3, bz + 8, 0, 14, 3, 6);
  const hb = new THREE.Mesh(new THREE.PlaneGeometry(11, 1.4), new THREE.MeshStandardMaterial({ map: textTexture(T.halt, { w: 640, h: 82, bg: '#f4f1e6', fg: '#1a1a1a', font: 'bold 48px Arial', border: '#1a1a1a', radius: 4 }), side: THREE.DoubleSide }));
  hb.position.set(30, 3.6, bz + 9.6);
  hb.rotation.z = 0.025;
  sc.box(0.3, 3.0, 0.3, greenTrim, 30 - 4.7, 2.6, bz + 9.4);
  sc.box(0.3, 3.0, 0.3, greenTrim, 30 + 4.7, 2.6, bz + 9.4);
  layout.add(hb);
  block(60, bz + 8, 50);

  // roundhouse + turntable (a nod to Goulburn) – NSW only; other states have their own landmarks
  const rhx = -195, rhz = -12;
  const hill = T.hill;
  const ctx = { layout, sc, free, block, mat, R, findSpot, meshAt, brickMat, weatherboardMat, corrugatedMat, foliageTex, hill, hillHeight, animate };
  if (T.id === 'nsw') {
    const ttR = 21;
    const pit = new THREE.Mesh(new THREE.CylinderGeometry(ttR, ttR, 1.2, 48), mat(0x4a4540, { rough: 1 }));
    pit.position.set(rhx, 0.3, rhz);
    pit.receiveShadow = true;
    layout.add(pit);
    const bridge = new THREE.Group();
    bridge.add(new THREE.Mesh(new THREE.BoxGeometry(ttR * 2, 1, 4), mat(0x2b2b2b)));
    for (const z of [-0.83, 0.83]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(ttR * 2, 0.3, 0.25), railTopMat);
      r.position.set(0, 0.6, z);
      bridge.add(r);
    }
    bridge.position.set(rhx, 1.0, rhz);
    layout.add(bridge);
    const brickRH = brickMat(0x8e4630, true);
    const stalls = 11;
    for (let i = 0; i < stalls; i++) {
      const a = Math.PI * 0.55 + (i / (stalls - 1)) * Math.PI * 0.9;
      const cx = rhx + Math.cos(a) * (ttR + 26), cz = rhz - Math.sin(a) * (ttR + 26);
      const ry = a;
      // roof sections and back wall
      sc.box(30, 0.8, 12.5, roofIron, cx, 13, cz, ry);
      const bx = rhx + Math.cos(a) * (ttR + 41), bzz = rhz - Math.sin(a) * (ttR + 41);
      sc.box(0.9, 12.5, 12.5, brickRH, bx, 6.3, bzz, ry);
      // stall pillar
      const a2 = a + Math.PI * 0.9 / (stalls - 1) / 2;
      sc.box(1.2, 12.5, 1.2, brickRH, rhx + Math.cos(a2) * (ttR + 12), 6.3, rhz - Math.sin(a2) * (ttR + 12));
      // radial stall road
      for (const o of [-0.83, 0.83]) {
        const len = 30;
        const mx = rhx + Math.cos(a) * (ttR + 15), mz = rhz - Math.sin(a) * (ttR + 15);
        const px = -Math.sin(a) * o, pz = -Math.cos(a) * o;
        sc.box(len, 0.3, 0.22, railTopMat, mx + px, 0.4, mz + pz, ry);
      }
    }
    block(rhx, rhz, 75);
    // water tank & coal stage near the roundhouse
    sc.geo(new THREE.CylinderGeometry(6, 6, 7, 20), mat(0x5a2a22, { rough: 0.7 }), rhx + 50, 15, rhz + 48);
    for (const [dx, dz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) sc.box(0.8, 11.5, 0.8, mat(0x3d3d3d), rhx + 50 + dx, 5.75, rhz + 48 + dz);
    block(rhx + 50, rhz + 48, 10);
  } else LM[T.id](ctx);

  // tunnel through a hill on the back straight
  const tunnelBounds = [];
  for (const L of [loops.outer, loops.inner]) {
    let s0 = null, s1 = null;
    for (let i = 0; i < L.n; i++) {
      const hgt = hillHeight(hill, L.x[i], L.z[i]);
      if (hgt > 14) {
        if (s0 === null || i * L.ds < s0) s0 = i * L.ds;
        if (s1 === null || i * L.ds > s1) s1 = i * L.ds;
      }
    }
    tunnelBounds.push([L, s0, s1]);
  }
  layout.add(buildHill(hill, loops, tunnelBounds[0]));
  const tunnelMat = new THREE.MeshStandardMaterial({ color: 0x1b1a18, roughness: 1, side: THREE.DoubleSide });
  // one double-track tunnel tube using the outer loop path offset to the middle
  {
    const [L, s0, s1] = tunnelBounds[0];
    const geo = archTube(L, s0 - 4, s1 + 4, -4.5, 9.5, 11);
    const tube = new THREE.Mesh(geo, tunnelMat);
    tube.castShadow = true; // keeps the tunnel floor in shade
    layout.add(tube);
    const stoneCol = T.portal ?? T.stationWall ?? 0x9a9284;
    for (const [s, out] of [[s0 - 4, -1], [s1 + 4, 1]]) {
      const p = L.pos(s), t = L.tangent(s);
      const portal = buildPortal(stoneCol);
      portal.position.set(p.x, 0, p.z);
      // local +x points out of the tunnel; local z is the lateral offset from the outer track
      portal.rotation.y = Math.atan2(-t.z, t.x) + (out > 0 ? 0 : Math.PI);
      portal.children.forEach((c) => (c.position.z += out > 0 ? -4.5 : 4.5));
      layout.add(portal);
    }
  }

  // pond and truss bridge on the branch back straight
  const pond = T.water;
  const water = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: pond.colour, roughness: pond.dry ? 1 : 0.15, metalness: pond.dry ? 0 : 0.3 }));
  water.rotation.x = -Math.PI / 2;
  water.scale.set(pond.rx, pond.rz, 1);
  water.position.set(pond.x, 0.12, pond.z);
  layout.add(water);
  const bank = new THREE.Mesh(new THREE.RingGeometry(0.92, 1.12, 40), mat(0x5a4a32, { rough: 1 }));
  bank.rotation.x = -Math.PI / 2;
  bank.scale.set(pond.rx, pond.rz, 1);
  bank.position.set(pond.x, 0.1, pond.z);
  layout.add(bank);
  block(pond.x, pond.z, 36);
  if (pond.bridge === 'trestle') {
    // low timber trestle: pile bents, headstocks, stringers and a timber handrail
    const L = loops.branch;
    const timber = mat(0x6a5440, { rough: 0.95 }), timberDark = mat(0x4a3a2c, { rough: 1 });
    const { s } = L.nearest(pond.x, pond.z);
    const len = pond.rx * 2 + 6;
    for (let d = -len / 2; d <= len / 2; d += 4.6) {
      const p = L.pos(s + d), t = L.tangent(s + d);
      const nx = -t.z, nz = t.x, ry = Math.atan2(-t.z, t.x);
      for (const o of [-1.6, -0.55, 0.55, 1.6]) sc.geo(new THREE.CylinderGeometry(0.22, 0.26, 1.4, 6), timberDark, p.x + nx * o, -0.1, p.z + nz * o);
      sc.box(0.5, 0.35, 4.2, timber, p.x, 0.5, p.z, ry);
      for (const o of [-2.3, 2.3]) {
        sc.box(0.25, 2.2, 0.25, timber, p.x + nx * o, 1.5, p.z + nz * o, ry);
        sc.geo(new THREE.CylinderGeometry(0.18, 0.18, 2.6, 5), timberDark, p.x + nx * o * 0.75, 0.1, p.z + nz * o * 0.75, ry, 1, 1, 1, 0, o > 0 ? 0.5 : -0.5);
      }
    }
    for (let d = -len / 2; d < len / 2; d += 2) {
      const p = L.pos(s + d + 1), t = L.tangent(s + d + 1), ry = Math.atan2(-t.z, t.x), nx = -t.z, nz = t.x;
      for (const o of [-1.1, 1.1]) sc.box(2.05, 0.3, 0.45, timber, p.x + nx * o, 0.35, p.z + nz * o, ry);
      for (const o of [-2.3, 2.3]) sc.box(2.05, 0.18, 0.18, timber, p.x + nx * o, 2.5, p.z + nz * o, ry);
    }
  } else {
    const L = loops.branch;
    const bridgeSteel = mat(0x3c4a3c, { rough: 0.6, metal: 0.4 });
    const { s } = L.nearest(pond.x, pond.z);
    const p = L.pos(s), t = L.tangent(s);
    const ry = Math.atan2(-t.z, t.x);
    const len = 44;
    const grp = new THREE.Group();
    for (const z of [-2.6, 2.6]) {
      grp.add(meshAt(new THREE.BoxGeometry(len, 0.6, 0.5), bridgeSteel, 0, 0.5, z));
      grp.add(meshAt(new THREE.BoxGeometry(len - 4, 0.5, 0.5), bridgeSteel, 0, 6.5, z));
      for (let i = 0; i <= 8; i++) {
        const x = -len / 2 + 2 + i * ((len - 4) / 8);
        grp.add(meshAt(new THREE.BoxGeometry(0.35, 6, 0.35), bridgeSteel, x, 3.5, z));
        if (i < 8) {
          const d = meshAt(new THREE.BoxGeometry(0.25, 7.3, 0.25), bridgeSteel, x + (len - 4) / 16, 3.5, z);
          d.rotation.z = (i % 2 ? 1 : -1) * 0.6;
          grp.add(d);
        }
      }
    }
    for (let i = 0; i <= 4; i++) grp.add(meshAt(new THREE.BoxGeometry(0.4, 0.4, 5.6), bridgeSteel, -len / 2 + 2 + i * ((len - 4) / 4), 6.7, 0));
    grp.position.set(p.x, 0, p.z);
    grp.rotation.y = ry;
    grp.traverse((o) => (o.castShadow = true));
    layout.add(grp);
    for (const dx of [-len / 2, len / 2]) {
      const ab = meshAt(new THREE.BoxGeometry(3, 1.4, 8), mat(0x8d8578), 0, 0.3, 0);
      ab.position.set(p.x + Math.cos(ry) * dx, 0.3, p.z - Math.sin(ry) * dx);
      ab.rotation.y = ry;
      layout.add(ab);
    }
  }

  // houses (country town)
  const houseCols = [0xe9dfc7, 0xd8c9a3, 0xc7b79a, 0xf0e6d0, 0xb8a07c];
  const roofCols = [mat(0x8a2e24, { rough: 0.6 }), roofPlain, mat(0x3f5a3a, { rough: 0.6 })];
  const houseSpots = [[-120, 110], [-95, 125], [-150, 128], [-60, 120], [-170, 100], [250, 40], [285, 20], [270, 70], [235, 95], [300, 100], [-300, -100], [-290, 50]];
  for (const [x, z] of T.houses ? houseSpots : []) {
    if (!free(x, z, 16)) continue;
    const w = 11 + R() * 5, d = 9 + R() * 3, h = 4.5 + R() * 1.5;
    const ry = (R() - 0.5) * 0.3;
    sc.box(w, h, d, weatherboardMat(houseCols[Math.floor(R() * houseCols.length)]), x, h / 2, z, ry);
    sc.geo(hip, roofCols[Math.floor(R() * roofCols.length)], x, h + 2.2, z, ry, w * 0.78, 4.4, d * 0.78);
    sc.box(w, 0.25, 3, roofIron, x, h - 0.8, z + d / 2 + 1.5, ry);
    // veranda posts and a stump base
    for (let k = 0; k < 4; k++) {
      const px = -w / 2 + 0.4 + (k * (w - 0.8)) / 3;
      sc.box(0.25, h - 0.9, 0.25, mat(0xf3efe2, { rough: 0.8 }), x + Math.cos(ry) * px + Math.sin(ry) * (d / 2 + 2.8), (h - 0.9) / 2, z - Math.sin(ry) * px + Math.cos(ry) * (d / 2 + 2.8), ry);
    }
    sc.box(w + 0.2, 0.5, d + 0.2, mat(0x6a5a48, { rough: 1 }), x, 0.25, z, ry);
    sc.box(1.2, 6, 1.2, plainBrick, x + w * 0.3, h + 2.5, z - d * 0.2, ry);
    block(x, z, 12);
  }
  // pub / general store
  if (T.houses && free(-210, 105, 16)) {
    sc.box(22, 9, 12, brickMat(0xc9a77a, true), -210, 4.5, 105);
    sc.box(22, 0.4, 4, roofIron, -210, 4.5, 113);
    sc.box(22, 0.4, 4, roofIron, -210, 9.2, 113);
    sc.geo(hip, roofPlain, -210, 11.5, 105, 0, 16, 5, 9);
    block(-210, 105, 16);
  }

  // ---------------- hobbyist touches: built on weekends, with love ----------------
  hobbyist(layout, sc, free, block, { rhx, rhz, T });

  // telegraph poles along the outer main
  const poleMat = mat(0x5b4a3a, { rough: 0.9 });
  {
    const L = loops.outer;
    for (let s = 0; s < L.length; s += 42) {
      const p = L.pos(s), t = L.tangent(s);
      const nx = -t.z, nz = t.x;
      const x = p.x + nx * 9, z = p.z + nz * 9;
      if (!free(x, z, 6) || hillHeight(hill, x, z) > 0.5) continue;
      sc.geo(new THREE.CylinderGeometry(0.22, 0.3, 11, 6), poleMat, x, 5.5, z);
      sc.box(3.6, 0.3, 0.3, poleMat, x, 10.2, z, Math.atan2(-t.z, t.x) + Math.PI / 2);
    }
  }

  if (T.id === 'nsw') {
    // fences and sheep paddock + the Big Merino
    const fenceMat = mat(0x8a7a62, { rough: 0.95 });
    const paddock = { x: 230, z: -150, w: 120, d: 50 };
    const sheepSpots = [];
    for (let i = 0; i < 26; i++) {
      const x = paddock.x - paddock.w / 2 + R() * paddock.w, z = paddock.z - paddock.d / 2 + R() * paddock.d;
      if (free(x, z, 10)) sheepSpots.push([x, z, R() * Math.PI * 2]);
    }
    for (let i = 0; i < 18; i++) {
      const x = -300 + R() * 90, z = 140 + R() * 70;
      if (free(x, z, 10)) sheepSpots.push([x, z, R() * Math.PI * 2]);
    }
    const sheepBody = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), mat(0xeeeadf, { rough: 1 }), sheepSpots.length);
    const sheepHead = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 8, 6), mat(0x2a2422, { rough: 1 }), sheepSpots.length);
    sheepSpots.forEach(([x, z, a], i) => {
      sheepBody.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 1.0, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a), new THREE.Vector3(1.3, 0.85, 0.85)));
      sheepHead.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x + Math.cos(a) * 1.4, 1.3, z - Math.sin(a) * 1.4));
    });
    for (const m of [sheepBody, sheepHead]) {
      m.castShadow = true;
      layout.add(m);
    }
    const bigMerino = buildBigMerino();
    bigMerino.position.set(315, 0, -185);
    bigMerino.rotation.y = -2.4;
    layout.add(bigMerino);
    block(315, -185, 26);
    // paddock fence
    for (let x = paddock.x - paddock.w / 2; x <= paddock.x + paddock.w / 2; x += 6) {
      for (const z of [paddock.z - paddock.d / 2, paddock.z + paddock.d / 2]) if (free(x, z, 7)) sc.box(0.4, 2.4, 0.4, fenceMat, x, 1.2, z);
    }
  }

  // gum trees (instanced)
  const trees = [];
  let tries = 0;
  const TT = T.trees;
  while (trees.length < TT.count && tries++ < 6000) {
    const x = (R() * 2 - 1) * (BOARD.hx - 8), z = (R() * 2 - 1) * (BOARD.hz - 8);
    if (!free(x, z, 13)) continue;
    // keep the front edge clear so the trains are visible
    if (z > 196 && Math.abs(x) < 250) continue;
    if (hill.bare && hillHeight(hill, x, z) > 1.5) continue;
    trees.push([x, z, 0.7 + R() * 0.7, hillHeight(hill, x, z)]);
  }
  const trunkGeo = new THREE.CylinderGeometry(0.35, 0.7, 1, 6);
  trunkGeo.translate(0, 0.5, 0);
  const trunks = new THREE.InstancedMesh(trunkGeo, mat(TT.trunk, { rough: 0.9 }), trees.length);
  const canopyGeo = new THREE.SphereGeometry(1, 9, 7);
  const pa = canopyGeo.attributes.position;
  // lumpy, but the same at the seam vertices so there are no cracks
  for (let i = 0; i < pa.count; i++) {
    const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
    const h = Math.sin(Math.round(x * 50) * 12.99 + Math.round(y * 50) * 78.23 + Math.round(z * 50) * 37.72) * 43758.5;
    const k = 0.82 + 0.32 * (h - Math.floor(h));
    pa.setXYZ(i, x * k, y * k, z * k);
  }
  canopyGeo.computeVertexNormals();
  const CL = 10;
  const canopies = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ roughness: 1, map: foliageTex(), alphaTest: 0.45, side: THREE.DoubleSide }), trees.length * CL);
  const greens = TT.greens.map((c) => new THREE.Color(c));
  trees.forEach(([x, z, k, y0], i) => {
    const h = TT.height * k;
    trunks.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y0, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.16, 0, (R() - 0.5) * 0.16)), new THREE.Vector3(k, h, k)));
    // gums carry their foliage in loose clumps, with sky showing through
    const base = greens[Math.floor(R() * greens.length)];
    for (let j = 0; j < CL; j++) {
      const a = R() * 6.28, rr = (1.2 + R() * 5.0) * k * TT.spread;
      const ox = Math.cos(a) * rr, oz = Math.sin(a) * rr, oy = h * (0.62 + R() * 0.45);
      const sc3 = (1.5 + R() * 1.4) * k;
      canopies.setMatrixAt(i * CL + j, new THREE.Matrix4().compose(new THREE.Vector3(x + ox, y0 + oy, z + oz), new THREE.Quaternion().setFromEuler(new THREE.Euler(R(), R() * 6, R())), new THREE.Vector3(sc3, sc3 * 0.5, sc3)));
      canopies.setColorAt(i * CL + j, base.clone().offsetHSL((R() - 0.5) * 0.03, 0, (R() - 0.5) * 0.08).multiplyScalar(1.5));
    }
  });
  const branches = new THREE.InstancedMesh(trunkGeo, trunks.material, trees.length * 3);
  trees.forEach(([x, z, k, y0], i) => {
    for (let j = 0; j < 3; j++) {
      const a = R() * 6.28;
      branches.setMatrixAt(i * 3 + j, new THREE.Matrix4().compose(new THREE.Vector3(x, y0 + TT.height * k * 0.45, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6)), new THREE.Vector3(k * 0.5, TT.height * k * 0.5, k * 0.5)));
    }
  });
  branches.castShadow = true;
  layout.add(branches);
  for (const m of [trunks, canopies]) {
    m.castShadow = true;
    m.receiveShadow = true;
    layout.add(m);
  }
  // little cars on the roads
  const carCols = [0xb03a2e, 0x2e5fb0, 0xe8e0c8, 0x3a6b3a, 0xd9a82e];
  // HO-scale cars: a 1960s sedan shape with glass, chrome and wheels
  const glass = mat(0x22303a, { rough: 0.15, metal: 0.4 });
  const chrome = mat(0xd0d4d8, { rough: 0.2, metal: 0.9 });
  const tyre = mat(0x161616, { rough: 0.9 });
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14).rotateX(Math.PI / 2);
  for (const [x, z, ry] of [[-280, 115, 0.1], [-150, 84, -0.1], [300, -38, 0], [-228, 112, 0.05], [-60, 92, -0.05]]) {
    const c = mat(carCols[Math.floor(R() * carCols.length)], { rough: 0.3, metal: 0.35 });
    const at = (dx, dz) => [x + Math.cos(ry) * dx + Math.sin(ry) * dz, z - Math.sin(ry) * dx + Math.cos(ry) * dz];
    sc.box(5.2, 0.8, 2.0, c, at(0, 0)[0], 0.85, at(0, 0)[1], ry);
    sc.box(2.7, 0.75, 1.75, glass, at(-0.25, 0)[0], 1.6, at(-0.25, 0)[1], ry);
    sc.box(2.4, 0.12, 1.8, c, at(-0.25, 0)[0], 2.0, at(-0.25, 0)[1], ry);
    for (const dx of [-2.62, 2.62]) sc.box(0.12, 0.25, 2.05, chrome, at(dx, 0)[0], 0.6, at(dx, 0)[1], ry);
    for (const [dx, dz] of [[-1.65, 1.0], [1.65, 1.0], [-1.65, -1.0], [1.65, -1.0]]) sc.geo(wheelGeo, tyre, at(dx, dz)[0], 0.42, at(dx, dz)[1], ry);
  }

  // stock fence (posts and wire) along the main line, the other side from the telegraph poles
  {
    const L = loops.outer;
    const posts = [], wires = [];
    let prev = null;
    for (let s = 0; s < L.length; s += 5) {
      const p = L.pos(s), t = L.tangent(s);
      const x = p.x + t.z * 12, z = p.z - t.x * 12;
      const ok = free(x, z, 9) && hillHeight(hill, x, z) < 0.3;
      if (ok) {
        posts.push([x, z]);
        if (prev) wires.push([prev, [x, z]]);
        prev = [x, z];
      } else prev = null;
    }
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 1.5, 0.25), mat(0x6a5a46, { rough: 1 }), posts.length);
    posts.forEach(([x, z], i) => pm.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.75, z)));
    const wm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.04, 0.04), mat(0x9a9a98, { rough: 0.4, metal: 0.6 }), wires.length * 3);
    wires.forEach(([[ax, az], [bx, bz]], i) => {
      const len = Math.hypot(bx - ax, bz - az), ry = Math.atan2(-(bz - az), bx - ax);
      for (let k = 0; k < 3; k++) wm.setMatrixAt(i * 3 + k, new THREE.Matrix4().compose(new THREE.Vector3((ax + bx) / 2, 0.45 + k * 0.42, (az + bz) / 2), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(len, 1, 1)));
    });
    pm.castShadow = true;
    layout.add(pm, wm);
  }

  // grass tufts: scattered over the paddocks and along the ballast shoulders
  const tuftSpots = [];
  for (let i = 0, n = 0; i < 14000 && n < 3600; i++) {
    const x = (R() * 2 - 1) * (BOARD.hx - 4), z = (R() * 2 - 1) * (BOARD.hz - 4);
    if (!free(x, z, 6)) continue;
    tuftSpots.push([x, hillHeight(hill, x, z), z, 0.8 + R() * 0.9]);
    n++;
  }
  for (const L of Object.values(loops)) {
    for (let s = R() * 8; s < L.length; s += 3 + R() * 7) {
      const p = L.pos(s), t = L.tangent(s), side = R() < 0.5 ? 1 : -1, o = side * (4.6 + R() * 2);
      const x = p.x - t.z * o, z = p.z + t.x * o;
      let ok = true;
      for (const M of Object.values(loops)) if (M.nearest(x, z).d < 4.2) ok = false;
      if (ok && hillHeight(hill, x, z) < 0.5) tuftSpots.push([x, 0, z, 0.6 + R() * 0.6]);
    }
  }
  const L_clear = (x, z) => Object.values(loops).every((L) => L.nearest(x, z).d > 5);
  layout.add(grassTufts(tuftSpots));
  // reeds round the pond edge (taller, darker tufts)
  const reeds = [];
  for (let a = 0; a < Math.PI * 2; a += 0.09) {
    if (pond.dry || R() < 0.35) continue;
    const k = 1.03 + R() * 0.12;
    const x = pond.x + Math.cos(a) * pond.rx * k, z = pond.z + Math.sin(a) * pond.rz * k;
    if (L_clear(x, z)) reeds.push([x, 0, z, 1.3 + R() * 0.9]);
  }
  layout.add(grassTufts(reeds));

  // platform clutter: luggage trolleys, a red post box, milk cans, a parcels scale
  const steelGrey = mat(0x55595c, { rough: 0.6, metal: 0.4 });
  const timber = mat(0x7a5a3a, { rough: 0.9 });
  for (const [x, z] of [[-70, 190.5], [55, 191], [62, 167]]) {
    sc.box(3.4, 0.25, 1.6, timber, x, 2.1, z);
    sc.box(0.2, 2.2, 1.6, steelGrey, x - 1.8, 2.4, z);
    for (const dz of [-0.7, 0.7]) sc.geo(new THREE.CylinderGeometry(0.35, 0.35, 0.2, 10).rotateX(Math.PI / 2), mat(0x222222), x - 1, 1.65, z + dz);
  }
  sc.geo(new THREE.CylinderGeometry(0.28, 0.3, 1.3, 14), mat(0xb3261e, { rough: 0.45 }), -20, 1.95, 191.5);
  sc.geo(new THREE.SphereGeometry(0.3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb3261e, { rough: 0.45 }), -20, 2.6, 191.5);
  for (let i = 0; i < 6; i++) sc.geo(new THREE.CylinderGeometry(0.2, 0.24, 0.65, 12), mat(0xc9ccd0, { rough: 0.3, metal: 0.7 }), 72 + (i % 3) * 0.6, 1.62, 70 + Math.floor(i / 3) * 0.6);

  // little people waiting for trains, and a few around town
  const people = [];
  for (let x = -92; x <= 92; x += 9 + R() * 14) if (R() < 0.75) people.push([x, 182 + 5.5 + R() * 4, -Math.PI / 2 + (R() - 0.5) * 1.5, 1.3]);
  for (let x = -95; x <= 95; x += 10 + R() * 14) if (Math.abs(x) > 38 && R() < 0.7) people.push([x, 173 - 5.5 - R() * 3, Math.PI / 2 + (R() - 0.5) * 1.5, 1.3]);
  for (let x = 25; x <= 100; x += 12 + R() * 14) people.push([x, 66 + 5 + R() * 3, -Math.PI / 2 + (R() - 0.5), 1.3]);
  people.push([-205, 119, 0.4], [-213, 120, -0.3], [-198, 121, 2.5], [-140, 92, 1.2], [-60, 104, 0.3], [262, 112, -1.2]);
  // railfans with a view of the main line
  people.push([140, 206, -Math.PI / 2 - 0.3], [146, 207, -Math.PI / 2 + 0.2], [-160, 206, -Math.PI / 2]);
  addPeople(sc, mat, people.filter(([x, z, , y0]) => y0 || free(x, z, 3)));

  sc.build(layout);

  // ---------------- signals ----------------
  const signals = [];
  const sigSpots = { outer: [0, 1 / 3, 2 / 3], inner: [0, 1 / 3, 2 / 3], branch: [0, 0.5] };
  for (const [name, fracs] of Object.entries(sigSpots)) {
    const L = loops[name];
    const half = name === 'branch' ? 50 : 105;
    for (const f of fracs) {
      const s = L.wrap(stationS(L) + half + f * L.length);
      if (hillHeight(hill, L.pos(s).x, L.pos(s).z) > 0) continue;
      const sig = buildSignal();
      const p = L.pos(s), t = L.tangent(s);
      sig.group.position.set(p.x - t.z * 4.2, 0, p.z + t.x * 4.2);
      sig.group.rotation.y = Math.atan2(-t.z, t.x);
      layout.add(sig.group);
      signals.push({ loop: L, s, ...sig, clear: true, starter: f === 0 });
    }
  }

  return { group: layout, loops, signals, hill, tunnelBounds, animate };
}

export function stationS(L) {
  // nearest point to the middle of the station / halt
  if (L.name === 'branch') return L.nearest(60, 66).s;
  return L.nearest(0, L.name === 'outer' ? 182 : 173).s;
}

function meshAt(geo, material, x, y, z) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

// sweep a 2D profile (lateral offset, height) along a loop
function ribbon(L, profile, material, step = 2, drop = 0, flat = false) {
  const n = Math.floor(L.length / step);
  const pos = [], nor = [], uv = [], idx = [];
  const p = new THREE.Vector3(), t = new THREE.Vector3();
  const np = profile.length;
  for (let i = 0; i <= n; i++) {
    const s = (i % n) * step;
    L.pos(s, p);
    L.tangent(s, t);
    const nx = -t.z, nz = t.x; // left normal
    for (let k = 0; k < np; k++) {
      const [o, h] = profile[k];
      pos.push(p.x + nx * o, h - drop, p.z + nz * o);
      nor.push(0, 1, 0);
      uv.push(k / (np - 1), (i * step) / 6);
    }
  }
  for (let i = 0; i < n; i++)
    for (let k = 0; k < np - 1; k++) {
      const a = i * np + k, b = a + 1, c = a + np, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true;
  m.castShadow = !flat;
  return m;
}

function archTube(L, s0, s1, offset, radius, height) {
  const pos = [], idx = [];
  const segs = 16;
  const steps = Math.ceil((s1 - s0) / 2);
  const p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    const s = s0 + ((s1 - s0) * i) / steps;
    L.pos(s, p);
    L.tangent(s, t);
    const nx = -t.z, nz = t.x;
    for (let k = 0; k <= segs; k++) {
      const a = (k / segs) * Math.PI;
      const o = offset + Math.cos(a) * radius;
      const h = Math.sin(a) * height;
      pos.push(p.x + nx * o, h, p.z + nz * o);
    }
  }
  for (let i = 0; i < steps; i++)
    for (let k = 0; k < segs; k++) {
      const a = i * (segs + 1) + k, b = a + 1, c = a + segs + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function hillHeight(h, x, z) {
  const dx = (x - h.x) / h.rx, dz = (z - h.z) / h.rz;
  const d = Math.sqrt(dx * dx + dz * dz);
  if (d >= 1) return 0;
  const t = 1 - d;
  return h.h * Math.min(1, t * t * (3 - 2 * t) * 1.6);
}

function buildHill(h, loops, tb) {
  const [TL, ts0, ts1] = tb || [loops.outer, -1, -1];
  const g = new THREE.PlaneGeometry(h.rx * 2, h.rz * 2, 120, 60);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + h.x, z = p.getZ(i) + h.z;
    const n = Math.sin(x * 0.11) * Math.cos(z * 0.13) * 1.6;
    let y = hillHeight(h, x, z);
    if (y > 0) {
      const o = loops.outer.nearest(x, z);
      const d = Math.min(o.d, loops.inner.nearest(x, z).d);
      const on = TL === loops.outer;
      const deep = on && o.s > ts0 + 4 && o.s < ts1 - 4;
      const band = on && ((o.s >= ts0 - 4 && o.s <= ts0 + 4) || (o.s >= ts1 - 4 && o.s <= ts1 + 4));
      const di = loops.inner.nearest(x, z).d;
      const footprint = o.d < 14.5 && di < 14.5;
      const behindFace = o.d < 20 && di < 20;
      if (deep) y = Math.max(y, Math.min(16.5, 16.5 - Math.max(0, d - 12) * 0.6));
      else if (band && footprint) y = 0;
      else if (band && behindFace) y = Math.max(y, 16.5);
      // outside the tunnel: a cutting with sloped, grassy banks leading up to the portals
      else y = Math.min(y, Math.max(0, (d - 6.5) * 1.15));
    }
    p.setXYZ(i, x, y > 0 ? y + n * Math.min(1, y / 6) : -0.5, z);
  }
  g.computeVertexNormals();
  const col = [];
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const c = new THREE.Color().setHSL(h.hue + R() * 0.04, h.sat, (h.bare ? 0.27 : 0.2) + y / 260 + R() * 0.04);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: false }));
  m.receiveShadow = true;
  m.castShadow = true;
  return m;
}

// stone tunnel portal like a hobbyist's cast plaster one: arched face with voussoirs and
// keystone, pilasters, coping and wing walls that hold back the cutting banks
const portalTex = new Map();
function stoneTexture(colour) {
  if (portalTex.has(colour)) return portalTex.get(colour);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const base = new THREE.Color(colour);
  g.fillStyle = '#5c564d';
  g.fillRect(0, 0, 256, 256);
  for (let row = 0, y = 0; y < 256; row++, y += 32) {
    let x = row % 2 ? -24 : 0;
    while (x < 256) {
      const w = 40 + Math.floor(R() * 30);
      const k = 0.8 + R() * 0.35;
      g.fillStyle = `rgb(${Math.min(255, base.r * 255 * k) | 0},${Math.min(255, base.g * 255 * k) | 0},${Math.min(255, base.b * 255 * k) | 0})`;
      g.fillRect(x + 2, y + 2, w - 3, 29);
      g.fillStyle = 'rgba(255,255,255,.08)';
      g.fillRect(x + 2, y + 2, w - 3, 3);
      g.fillStyle = 'rgba(0,0,0,.12)';
      g.fillRect(x + 2, y + 27, w - 3, 4);
      x += w;
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / 16, 1 / 16);
  t.anisotropy = 4;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, color: 0xffffff });
  portalTex.set(colour, m);
  return m;
}
function buildPortal(colour) {
  const stone = stoneTexture(colour);
  const dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(colour).multiplyScalar(0.8), roughness: 0.9 });
  const group = new THREE.Group();
  const W = 16, H = 17, AW = 10, AH = 11.6; // half-width, height, arch half-width and height
  const arch = (sh, aw, ah, cw) => {
    sh.moveTo(-aw, 0);
    for (let i = 0; i <= 24; i++) {
      const a = Math.PI - (i / 24) * Math.PI;
      sh.lineTo(Math.cos(a) * aw, Math.sin(a) * ah);
    }
    sh.lineTo(aw, 0);
    if (cw) sh.closePath();
  };
  const add = (geo, m, x, y, z) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  // face wall with the arched opening; shape x = lateral, extruded back into the hill
  const face = new THREE.Shape();
  face.moveTo(-W, 0);
  face.lineTo(W, 0);
  face.lineTo(W, H);
  face.lineTo(-W, H);
  face.closePath();
  const hole = new THREE.Path();
  arch(hole, AW, AH, true);
  face.holes.push(hole);
  const fg = new THREE.ExtrudeGeometry(face, { depth: 3, bevelEnabled: false, curveSegments: 24 });
  fg.rotateY(-Math.PI / 2); // extrusion now runs along -x (into the hill), shape x along +z
  add(fg, stone, 0, 0, 0);
  // voussoir ring standing proud of the face
  const ring = new THREE.Shape();
  arch(ring, AW + 2.2, AH + 2.2, false);
  ring.lineTo(AW, 0);
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI;
    ring.lineTo(Math.cos(a) * AW, Math.sin(a) * AH);
  }
  ring.closePath();
  const rg = new THREE.ExtrudeGeometry(ring, { depth: 0.6, bevelEnabled: false, curveSegments: 24 });
  rg.rotateY(-Math.PI / 2);
  add(rg, dark, 0.6, 0, 0);
  // voussoir joints
  for (let i = 1; i < 14; i++) {
    const a = (i / 14) * Math.PI;
    const j = add(new THREE.BoxGeometry(0.7, 2.2, 0.15), new THREE.MeshStandardMaterial({ color: 0x4a453e, roughness: 1 }), 0.35, Math.sin(a) * (AH + 1.1), Math.cos(a) * (AW + 1.1));
    j.rotation.x = Math.PI / 2 - a;
  }
  add(new THREE.BoxGeometry(1.2, 3, 2.4), dark, 0.6, AH + 1.4, 0); // keystone
  // darkness a little way in: trains vanish into it, and the hill behind stays hidden
  const plug = new THREE.Shape();
  arch(plug, AW, AH, true);
  const pg = new THREE.ShapeGeometry(plug, 24);
  pg.rotateY(-Math.PI / 2);
  add(pg, new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.DoubleSide }), -3.6, 0, 0).castShadow = false;
  // pilasters, string course and coping
  for (const z of [-W + 1.4, W - 1.4]) add(new THREE.BoxGeometry(1.0, H, 2.8), dark, 0.5, H / 2, z);
  add(new THREE.BoxGeometry(1.0, 0.8, W * 2), dark, 0.5, AH + 3.6, 0);
  add(new THREE.BoxGeometry(2.0, 1.2, W * 2 + 1.6), dark, 0.2, H + 0.6, 0);
  // wing walls splaying out along the cutting
  for (const s of [1, -1]) {
    const wing = new THREE.Shape();
    wing.moveTo(0, 0);
    wing.lineTo(14, 0);
    wing.lineTo(14, 4);
    wing.lineTo(0, H - 1);
    wing.closePath();
    const wg = new THREE.ExtrudeGeometry(wing, { depth: 1.6, bevelEnabled: false });
    const m = add(wg, stone, 0, 0, s * (W - 0.4) + (s < 0 ? -1.6 : 0));
    m.rotation.y = -s * 0.45;
  }
  return group;
}

function buildSignal() {
  const group = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 14, 8), mat(0xeeeeee, { rough: 0.6 }));
  post.position.y = 7;
  post.castShadow = true;
  group.add(post);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1, 8), mat(0x222222));
  cap.position.y = 14.4;
  group.add(cap);
  const pivot = new THREE.Group();
  pivot.position.set(-0.4, 12, 0);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 4.2), mat(0xc8231b, { rough: 0.5 }));
  arm.position.z = 2.1;
  arm.castShadow = true;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.8, 0.5), mat(0xffffff));
  stripe.position.z = 1.1;
  arm.add(stripe);
  pivot.add(arm);
  group.add(pivot);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff2a1a, emissive: 0xff2a1a, emissiveIntensity: 1.5 }));
  lamp.position.set(-0.5, 11.3, 0.9);
  group.add(lamp);
  return { group, pivot, lamp, angle: 0 };
}

function buildBigMerino() {
  const g = new THREE.Group();
  const wool = mat(0xe8e2d0, { rough: 1 });
  const face = mat(0xd9cdb5, { rough: 0.9 });
  const add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = true;
    o.receiveShadow = true;
    g.add(o);
    return o;
  };
  add(new THREE.SphereGeometry(1, 24, 16), wool, 0, 10, 0, 11, 6.5, 6.5);
  for (const [x, z] of [[-6, -3.5], [-6, 3.5], [6, -3.5], [6, 3.5]]) add(new THREE.CylinderGeometry(1.3, 1.1, 6, 10), face, x, 3, z);
  add(new THREE.SphereGeometry(1, 20, 14), face, 11, 13.5, 0, 3.8, 3.4, 3.0);
  add(new THREE.SphereGeometry(1, 12, 10), mat(0x222222), 14.2, 13, 0, 0.6, 0.6, 1.2);
  for (const s of [1, -1]) {
    const horn = add(new THREE.TorusGeometry(1.7, 0.55, 8, 20), mat(0xcdbf9a, { rough: 0.6 }), 10.5, 14.5, s * 3.0);
    horn.rotation.y = Math.PI / 2;
  }
  // wool folds
  for (let i = -2; i <= 2; i++) add(new THREE.TorusGeometry(6.3, 0.5, 6, 24), wool, i * 3.2, 10, 0, 1, 1, 1).rotation.y = Math.PI / 2;
  const base = add(new THREE.BoxGeometry(30, 1, 16), mat(0x8d8578), 0, 0.5, 0);
  base.castShadow = false;
  return g;
}

const HAND = 'Noteworthy, "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive';

function findSpot(free, x, z, clear) {
  for (let r = 0; r < 60; r += 4)
    for (let a = 0; a < 6.28; a += 0.5) {
      const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      if (free(px, pz, clear)) return [px, pz];
    }
  return null;
}

function handCard(text, w, h, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = opts.bg || '#f6f1e2';
  g.fillRect(0, 0, w, h);
  g.fillStyle = opts.fg || '#22303f';
  g.font = opts.font || `bold ${Math.round(h / 4)}px ${HAND}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const lines = text.split('\n');
  lines.forEach((l, i) => {
    g.save();
    g.translate(w / 2, (h * (i + 1)) / (lines.length + 1));
    g.rotate((i % 2 ? 1 : -1) * 0.012);
    g.fillText(l, 0, 0);
    g.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function plane(tex, w, h, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }));
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz, 'YXZ');
  m.receiveShadow = true;
  return m;
}

function hobbyist(layout, sc, free, block, { rhx, rhz, T }) {
  // 1. the corner that isn't finished yet: bare ply, pencil lines, paint tin and brush
  const corner = findSpot(free, -322, -196, 22);
  if (corner) {
    const [cx, cz] = corner;
    const ply = document.createElement('canvas');
    ply.width = 256;
    ply.height = 256;
    const g = ply.getContext('2d');
    g.fillStyle = '#d9b98a';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = `rgba(150,110,60,${0.1 + R() * 0.15})`;
      g.lineWidth = 1 + R() * 2;
      g.beginPath();
      const y0 = R() * 256;
      g.moveTo(0, y0);
      g.bezierCurveTo(80, y0 + (R() - 0.5) * 30, 170, y0 + (R() - 0.5) * 30, 256, y0 + (R() - 0.5) * 20);
      g.stroke();
    }
    g.strokeStyle = 'rgba(60,60,70,.55)';
    g.lineWidth = 1.5;
    for (let i = 32; i < 256; i += 64) {
      g.beginPath();
      g.moveTo(i, 10);
      g.lineTo(i + 3, 246);
      g.moveTo(10, i);
      g.lineTo(246, i - 2);
      g.stroke();
    }
    g.fillStyle = 'rgba(60,60,70,.7)';
    g.font = `bold 22px ${HAND}`;
    g.fillText('creek here?', 40, 120);
    g.fillText('gums x6', 150, 200);
    const t = new THREE.CanvasTexture(ply);
    t.colorSpace = THREE.SRGBColorSpace;
    layout.add(plane(t, 40, 34, cx, 0.25, cz, -Math.PI / 2, 0.1));
    // paint tin with a green rim, lid leaning on it, and a brush
    sc.geo(new THREE.CylinderGeometry(2.2, 2.2, 3.2, 20), mat(0xbfc3c7, { rough: 0.35, metal: 0.6 }), cx + 12, 1.8, cz + 8);
    sc.geo(new THREE.CylinderGeometry(2.0, 2.0, 0.2, 20), mat(0x5d6b3c, { rough: 0.6 }), cx + 12, 3.45, cz + 8);
    sc.geo(new THREE.CylinderGeometry(2.3, 2.3, 0.15, 20), mat(0xbfc3c7, { rough: 0.35, metal: 0.6 }), cx + 15.5, 2.2, cz + 8, 0, 1, 1, 1, 0, 1.2);
    sc.box(7, 0.35, 0.6, mat(0xb5462e), cx + 6, 0.55, cz + 12, 0.5);
    sc.box(1.6, 0.5, 0.9, mat(0x3a2c20), cx + 2.6, 0.55, cz + 14.2, 0.5);
    layout.add(plane(handCard('TO DO:\ngrass + gums\n(Sat arvo)', 256, 192), 7, 5.2, cx - 8, 0.35, cz + 12, -Math.PI / 2, -0.25));
    block(cx, cz, 28);
  }

  // 2. a little modeller painting the number on 1076 – the "6" isn't done yet
  const spot = findSpot(free, rhx + 70, rhz - 60, 9);
  if (spot) {
    const [px, pz] = spot;
    const board = document.createElement('canvas');
    board.width = 256;
    board.height = 128;
    const g = board.getContext('2d');
    g.fillStyle = '#17181a';
    g.fillRect(0, 0, 256, 128);
    g.strokeStyle = '#b3261e';
    g.lineWidth = 5;
    g.strokeRect(10, 10, 236, 108);
    g.fillStyle = '#efe6cc';
    g.font = 'bold 72px Arial';
    g.textBaseline = 'middle';
    g.fillText('107', 34, 66);
    g.fillRect(186, 36, 8, 14);
    const t = new THREE.CanvasTexture(board);
    t.colorSpace = THREE.SRGBColorSpace;
    const easel = new THREE.Group();
    easel.add(plane(t, 6, 3, 0, 3.4, 0));
    for (const dx of [-2.4, 2.4]) easel.add(meshAt(new THREE.BoxGeometry(0.25, 4.8, 0.25), mat(0x6b4a2a), dx, 2.4, -0.2));
    // the painter: overalls, shirt, hat, arm up with a brush
    const over = mat(0x2e4a7a, { rough: 0.8 });
    easel.add(meshAt(new THREE.CylinderGeometry(0.55, 0.6, 2.2, 10), over, 4.2, 1.1, 1.6));
    easel.add(meshAt(new THREE.CylinderGeometry(0.6, 0.55, 1.3, 10), mat(0xc0392b, { rough: 0.8 }), 4.2, 2.8, 1.6));
    easel.add(meshAt(new THREE.SphereGeometry(0.48, 12, 10), mat(0xe0b394), 4.2, 3.85, 1.6));
    easel.add(meshAt(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 14), mat(0x7a6a4a), 4.2, 4.25, 1.6));
    const arm = meshAt(new THREE.BoxGeometry(0.3, 1.6, 0.3), mat(0xc0392b), 3.6, 3.3, 0.9);
    arm.rotation.set(0.9, 0.6, 0);
    easel.add(arm);
    easel.add(meshAt(new THREE.BoxGeometry(0.12, 0.9, 0.12), mat(0xb5462e), 3.1, 3.7, 0.35));
    easel.position.set(px, 0, pz);
    easel.rotation.y = 0.5;
    layout.add(easel);
    block(px, pz, 8);
  }

  // 3. the modeller's tea mug and its ring on the board (front right corner)
  const mx = BOARD.hx - 14, mz = BOARD.hz - 12;
  sc.geo(new THREE.CylinderGeometry(3.1, 2.9, 7.5, 24), mat(0xf2efe6, { rough: 0.3 }), mx, 3.75, mz);
  sc.geo(new THREE.TorusGeometry(1.7, 0.45, 8, 16, Math.PI), mat(0xf2efe6, { rough: 0.3 }), mx + 3.2, 4, mz, Math.PI / 2, 1, 1, 1, 0, -Math.PI / 2);
  sc.geo(new THREE.CylinderGeometry(2.8, 2.8, 0.1, 24), mat(0x4a2c18, { rough: 0.2 }), mx, 7.0, mz);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.7, 3.2, 32), new THREE.MeshBasicMaterial({ color: 0x5a3a1e, transparent: true, opacity: 0.35 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(mx - 8, 0.15, mz + 2);
  layout.add(ring);
  layout.add(plane(handCard('1076', 128, 64, { bg: '#f2efe6', fg: '#b3261e', font: 'bold 40px Arial' }), 3, 1.5, mx, 4, mz + 3.05));

  // 4. hand-written card pinned to the front fascia
  layout.add(plane(handCard(T.card, 512, 192), 34, 12.5, -BOARD.hx + 60, -4.5, BOARD.hz + 4.2, 0, 0, -0.03));

  // 5. one fascia panel cut from a different offcut, with masking tape: "paint me"
  sc.box(90, 10, 4.2, mat(0x3c4a36, { rough: 0.7 }), 190, -5, BOARD.hz + 2.1);
  layout.add(plane(handCard('paint me', 256, 64, { bg: '#e9dcae', fg: '#333', font: `bold 34px ${HAND}` }), 12, 3, 190, -2.5, BOARD.hz + 4.35, 0, 0, 0.04));
}
