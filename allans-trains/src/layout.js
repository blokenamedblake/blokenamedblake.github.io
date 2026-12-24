// The model railway: room, baseboard, track and scenery.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Loop, roundedRect, RAIL_TOP } from './track.js';
import { mat, textTexture, S } from './models.js';
import * as LM from './landmarks.js';
import { foliageTex, weatherboardMat, brickMat, corrugatedMat, addPeople } from './realism.js';
import { buildRoom, paintedSky, openCountry } from './room.js';
import { smooth, seeThrough, plantTrees, plantScrub, plantGrass, groundMaterial, waterMesh } from './nature.js';
import { buildLife } from './life.js';
import { buildShed } from './shed.js';

export const BOARD = { hx: 360, hz: 225 };

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const R = rng(1076);
const TT_POS = [-195, -12]; // turntable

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
    const g = new THREE.BoxGeometry(w, h, d);
    if (material.userData.wall) {
      const uv = g.attributes.uv, fit = (l) => Math.max(0.5, Math.round((l / (h * 2)) * 2) / 2);
      for (let i = 0; i < 24; i++) if (i < 8 || i > 15) uv.setX(i, uv.getX(i) * fit(i < 8 ? d : w));
    }
    this.add(g, material, m);
  }
  geo(geo, material, x, y, z, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
    this.add(geo, material, m);
  }
  build(parent, castShadow = true) {
    for (const [material, geos] of this.bins) {
      const merged = mergeGeometries(geos, false);
      if (!material.userData.fade) {
        material.userData.fade = true;
        seeThrough(material);
      }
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

  const indoor0 = layout.children.length;
  const room = buildRoom(layout, T);

  // ---------------- baseboard ----------------
  const bb = new Batcher();
  const wood = mat(0x7a5532, { rough: 0.7 });
  const fascia = mat(0x2d3a2a, { rough: 0.6 });
  bb.box(BOARD.hx * 2 + 4, 10, 4, fascia, 0, -5, BOARD.hz + 2);
  bb.box(BOARD.hx * 2 + 4, 10, 4, fascia, 0, -5, -BOARD.hz - 2);
  bb.box(4, 10, BOARD.hz * 2, fascia, BOARD.hx + 2, -5, 0);
  bb.box(4, 10, BOARD.hz * 2, fascia, -BOARD.hx - 2, -5, 0);
  bb.box(BOARD.hx * 2, 2, BOARD.hz * 2, wood, 0, -5, 0);
  for (const x of [-330, 0, 330]) for (const z of [-200, 200]) bb.box(7, 75, 7, wood, x, -47, z);
  bb.build(layout);
  // brass plaque on the front fascia
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(64, 7),
    new THREE.MeshStandardMaterial({ map: textTexture("ALLAN'S RAILWAY  ·  " + T.plaque, { w: 1024, h: 112, bg: '#c9a24a', fg: '#2a1d05', font: 'bold 64px Georgia', border: '#6b4e14' }), metalness: 0.6, roughness: 0.35 }),
  );
  plaque.position.set(0, -5, BOARD.hz + 4.1);
  layout.add(plaque);

  const sky = paintedSky(BOARD, T.backscene);
  layout.add(sky.group);
  const indoor = layout.children.slice(indoor0); // the room, the table and the sky board
  const open = openCountry(BOARD, sky, T, groundMaterial(null, !!T.ground.dirt));
  layout.add(open.group);
  // on the footplate and beside the line you are in the country, not in the train room
  const setInside = (on) => {
    open.group.visible = on;
    for (const o of indoor) o.visible = !on;
  };


  // ---------------- roads: from the board edge, over the main line, through town to the station ----------------
  const roadCurve = new THREE.CatmullRomCurve3(T.road.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const roadPts = roadCurve.getSpacedPoints(Math.round(roadCurve.getLength() / 2));
  const roadD = (x, z) => {
    let b = 1e9;
    for (const p of roadPts) b = Math.min(b, (p.x - x) ** 2 + (p.z - z) ** 2);
    return Math.sqrt(b);
  };
  // the way into the Roundhouse, and the way out again (NSW)
  const spurs = T.id === 'nsw' ? shedPaths(loops.branch) : null;
  const lines = [...Object.values(loops), ...(spurs ? [spurs.inn, spurs.out] : [])];
  // how far every spot on the board is from the nearest track: worked out once, then looked up
  const FC = 2, FW = Math.round((BOARD.hx * 2) / FC) + 1, FH = Math.round((BOARD.hz * 2) / FC) + 1;
  const field = new Float32Array(FW * FH).fill(1e4);
  for (const L of lines) for (let i = 0; i < L.n; i++) {
    const gx = (L.x[i] + BOARD.hx) / FC, gz = (L.z[i] + BOARD.hz) / FC, a = Math.round(gx), b = Math.round(gz);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const q = a + dx, w = b + dz;
      if (q >= 0 && w >= 0 && q < FW && w < FH) field[w * FW + q] = Math.min(field[w * FW + q], Math.hypot(q - gx, w - gz) * FC);
    }
  }
  for (const [y0, y1, st] of [[0, FH, 1], [FH - 1, -1, -1]]) for (let y = y0; y !== y1; y += st) for (let k = 0; k < FW; k++) {
    const x = st > 0 ? k : FW - 1 - k, i = y * FW + x;
    for (const [dx, dy, c] of [[-st, 0, 1], [0, -st, 1], [-st, -st, 1.4142], [st, -st, 1.4142]]) {
      const a = x + dx, b = y + dy;
      if (a >= 0 && b >= 0 && a < FW && b < FH) field[i] = Math.min(field[i], field[b * FW + a] + c * FC);
    }
  }
  const trackD = (x, z) => field[Math.min(FH - 1, Math.max(0, Math.round((z + BOARD.hz) / FC))) * FW + Math.min(FW - 1, Math.max(0, Math.round((x + BOARD.hx) / FC)))];

  // ---------------- track ----------------
  const ballastTex = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#8a857d';
    g.fillRect(0, 0, w, h);
    noise(g, w, h, 1500, ['#6a655f', '#aaa49b', '#7d7265', '#5b5650', '#b9b3a8'], 0.8, 2.4, 0.9);
  }, [1, 1]);
  const ballastMat = new THREE.MeshStandardMaterial({ map: ballastTex, roughness: 1, color: 0xcfc8bd });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x5e4433, metalness: 0.25, roughness: 0.75 });
  const railTopMat = new THREE.MeshStandardMaterial({ color: 0xd8dade, metalness: 0.9, roughness: 0.2 });
  railMat.userData.fade = railTopMat.userData.fade = true; // rails never turn see-through
  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const sleeperCols = [0x4a3626, 0x3f3024, 0x55402e, 0x4d4238, 0x3a2e26, 0x5b4a3a].map((c) => new THREE.Color(c));
  const gauge = 1.435 * S;
  for (const L of lines) {
    layout.add(ribbon(L, [[-2.6, 0.02], [-1.7, 0.55], [1.7, 0.55], [2.6, 0.02]], ballastMat, 2, 0.08));
    for (const side of [-1, 1]) {
      const o = side * gauge / 2;
      layout.add(ribbon(L, [[o - 0.12, 0.6], [o - 0.12, RAIL_TOP - 0.02], [o + 0.12, RAIL_TOP - 0.02], [o + 0.12, 0.6]], railMat, 2, 0));
      layout.add(ribbon(L, [[o - 0.1, RAIL_TOP], [o + 0.1, RAIL_TOP]], railTopMat, 2, 0, true));
    }
    // sleepers
    const spacing = 0.69;
    const count = Math.floor(L.length / spacing) - (L.open ? 6 : 0);
    const sg = new THREE.BoxGeometry(0.3, 0.17, 3.0);
    const im = new THREE.InstancedMesh(sg, sleeperMat, count);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3(), t = new THREE.Vector3();
    const q = new THREE.Quaternion();
    for (let i = 0; i < count; i++) {
      const s = (L.open && L.open < 0 ? 4 : 0) + i * spacing;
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
    if (trackD(x, z) < clear) return false;
    if (roadD(x, z) < 4 + clear * 0.55) return false;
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
  const [rhx, rhz] = TT_POS;
  const hill = T.hill;
  const ctx = { layout, sc, free, block, mat, R, findSpot, meshAt, brickMat, weatherboardMat, corrugatedMat, foliageTex, hill, hillHeight, animate };
  let shedParts = null;
  if (T.id === 'nsw') {
    const ttR = 21;
    const pit = new THREE.Mesh(new THREE.CircleGeometry(ttR + 0.4, 48).rotateX(-Math.PI / 2), mat(0x57514a, { rough: 1 }));
    pit.position.set(rhx, -1.75, rhz);
    pit.receiveShadow = true;
    layout.add(pit);
    sc.geo(new THREE.CylinderGeometry(ttR + 0.3, ttR + 0.3, 2.2, 56, 1, true), mat(0x8a5a44, { rough: 0.95, side: THREE.DoubleSide }), rhx, -0.75, rhz);
    sc.geo(new THREE.RingGeometry(ttR + 0.2, ttR + 1.7, 56).rotateX(-Math.PI / 2), mat(0xa39a8a, { rough: 0.9 }), rhx, 0.34, rhz);
    sc.geo(new THREE.TorusGeometry(ttR - 1.6, 0.14, 5, 56).rotateX(-Math.PI / 2), railMat, rhx, -1.6, rhz);
    const bridge = new THREE.Group();
    bridge.add(new THREE.Mesh(new THREE.BoxGeometry(ttR * 2, 1, 4), mat(0x2b2b2b)));
    for (const z of [-0.83, 0.83]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(ttR * 2, 0.3, 0.25), railTopMat);
      r.position.set(0, 0.6, z);
      bridge.add(r);
    }
    for (const z of [-1.9, 1.9]) {
      bridge.add(meshAt(new THREE.BoxGeometry(ttR * 2 - 1, 1.5, 0.35), mat(0x3a4a40, { rough: 0.6 }), 0, -0.9, z));
      bridge.add(meshAt(new THREE.BoxGeometry(ttR * 2 - 3, 0.12, 0.12), mat(0xe8e2d0), 0, 2.4, z * 1.25));
      for (let x = -18; x <= 18; x += 6) bridge.add(meshAt(new THREE.BoxGeometry(0.14, 1.9, 0.14), mat(0xe8e2d0), x, 1.45, z * 1.25));
      bridge.add(meshAt(new THREE.BoxGeometry(ttR * 2 - 1, 0.16, 0.9), mat(0x7a6048, { rough: 0.95 }), 0, 0.5, z * 1.05));
    }
    bridge.position.set(rhx, 0.17, rhz);
    layout.add(bridge);
    weld(bridge);
    shedParts = { bridge };
    const brickRH = brickMat(0x8e4630, true), stalls = 11, A0 = Math.PI * 0.53, A1 = Math.PI * 1.47, dA = (A1 - A0) / stalls;
    const slab = (r0, r1, h0, h1, thick, m, uvk) => { // a curved slab from radius r0 to r1, sloping h0 to h1
      const pos = [], uv = [], N = stalls * 2;
      const P = (i, r, h) => { const a = A0 + ((A1 - A0) * i) / N; return [rhx + Math.cos(a) * r, h, rhz - Math.sin(a) * r]; };
      const quad = (p, q, u, w, uu) => { for (const [k, c] of [[p, 0], [q, 1], [u, 2], [p, 0], [u, 2], [w, 3]]) { pos.push(...k); uv.push(...uu[c]); } };
      for (let i = 0; i < N; i++) {
        const u0 = (i / N) * uvk, u1 = ((i + 1) / N) * uvk, U = [[u0, 0], [u1, 0], [u1, 1], [u0, 1]];
        quad(P(i, r0, h0), P(i, r1, h1), P(i + 1, r1, h1), P(i + 1, r0, h0), [U[0], U[3], U[2], U[1]]);
        quad(P(i + 1, r0, h0 - thick), P(i + 1, r1, h1 - thick), P(i, r1, h1 - thick), P(i, r0, h0 - thick), U);
        quad(P(i, r0, h0 - thick), P(i, r0, h0), P(i + 1, r0, h0), P(i + 1, r0, h0 - thick), U);
        quad(P(i + 1, r1, h1 - thick), P(i + 1, r1, h1), P(i, r1, h1), P(i, r1, h1 - thick), U);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      sc.add(g, m, new THREE.Matrix4());
    };
    const r0 = ttR + 13, r1 = ttR + 42, shedRoof = corrugatedMat(0x7d8488, [1, 1]);
    slab(r0 - 1.5, (r0 + r1) / 2 - 3, 12.6, 14.6, 0.5, shedRoof, 11);
    slab((r0 + r1) / 2 + 3, r1 + 1.2, 14.6, 12.2, 0.5, shedRoof, 11);
    slab((r0 + r1) / 2 - 4, (r0 + r1) / 2 + 4, 17, 17, 0.45, shedRoof, 11); // smoke lantern
    slab((r0 + r1) / 2 - 3.2, (r0 + r1) / 2 - 2.8, 16.6, 16.6, 2.2, mat(0x39454a, { rough: 0.4 }), 11);
    slab((r0 + r1) / 2 + 2.8, (r0 + r1) / 2 + 3.2, 16.6, 16.6, 2.2, mat(0x39454a, { rough: 0.4 }), 11);
    slab(r0 - 1.6, r0 - 0.7, 12.5, 12.5, 1.5, greenTrim, 1); // beam over the doors
    const at = (a, r) => [rhx + Math.cos(a) * r, rhz - Math.sin(a) * r];
    for (let i = 0; i <= stalls; i++) {
      const a = A0 + dA * i, [px, pz] = at(a, r0 - 0.4), [qx, qz] = at(a, (r0 + r1) / 2);
      sc.box(1.3, 12, 1.3, plainBrick, px, 6, pz, a);
      if (i === 0 || i === stalls) sc.box(r1 - r0, 12, 0.9, brickRH, qx, 6, qz, a);
      else sc.box(0.5, 14, 0.5, greenTrim, qx, 7, qz, a);
      if (i === stalls) continue;
      const m = a + dA / 2, [bx, bz2] = at(m, r1);
      sc.box(0.9, 12, 2 * r1 * Math.sin(dA / 2) + 0.4, brickRH, bx, 6, bz2, m);
      const [mx, mz] = at(m, (ttR + r1) / 2 - 1);
      for (const o of [-0.83, 0.83]) sc.box(r1 - ttR - 3, 0.3, 0.22, railTopMat, mx - Math.sin(m) * o, 0.77, mz - Math.cos(m) * o, m);
      const [vx, vz] = at(m, r0 + 8);
      sc.geo(new THREE.CylinderGeometry(0.7, 0.5, 2.6, 10), mat(0x3a3a3a), vx, 14.6, vz);
      for (const s of [-1, 1]) if (R() < 0.55) { // timber doors, some standing open
        const [dx, dz] = at(m + s * dA * 0.46, r0 - 3.2);
        sc.box(5.4, 10.4, 0.35, mat(0x35543c, { rough: 0.8 }), dx, 5.4, dz, m + s * 0.12);
      }
    }
    sc.geo(new THREE.RingGeometry(ttR + 0.3, r1, 40, 1, A0, A1 - A0).rotateX(-Math.PI / 2), mat(0x4b453d, { rough: 1 }), rhx, 0.3, rhz);
    sc.geo(new THREE.CircleGeometry(ttR + 0.35, 40, A0, A1 - A0).rotateX(-Math.PI / 2), mat(0x57514a, { rough: 1 }), rhx, -1.72, rhz);
    block(rhx, rhz, 75);
    // water tank & coal stage near the roundhouse
    sc.geo(new THREE.CylinderGeometry(6, 6, 7, 20), mat(0x5a2a22, { rough: 0.7 }), rhx + 72, 15, rhz + 2);
    for (const [dx, dz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) sc.box(0.8, 11.5, 0.8, mat(0x3d3d3d), rhx + 72 + dx, 5.75, rhz + 2 + dz);
    block(rhx + 72, rhz + 2, 10);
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
  layout.add(buildHill(hill, loops, tunnelBounds[0], T));
  const topY = hillSurface(hill, loops, tunnelBounds[0]);
  // the same, remembered on a 3 cm grid: the cameras ask many times a second
  const tops = new Map();
  const hillTop = (x, z) => {
    const i = Math.round(x / 3), j = Math.round(z / 3), k = i * 4096 + j;
    let y = tops.get(k);
    if (y === undefined) tops.set(k, (y = topY(i * 3, j * 3)));
    return y;
  };
  const onHill = (x, z) => Math.abs(x - hill.x) < hill.rx * 1.3 && Math.abs(z - hill.z) < hill.rz * 1.9 && topY(x, z) > 0;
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
      weld(portal);
      layout.add(portal);
    }
  }

  // pond and truss bridge on the branch back straight
  const pond = { ...T.water, rx: 17, rz: 27 };
  const pondR = (a) => 1 + 0.13 * Math.sin(a * 2 + 0.6) + 0.1 * Math.sin(a * 3 + 2.1) + 0.05 * Math.sin(a * 7);
  const pondK = (x, z) => { // 0 in the middle, 1 at the water's edge
    const dx = (x - pond.x) / pond.rx, dz = (z - pond.z) / pond.rz;
    return Math.hypot(dx, dz) / pondR(Math.atan2(dz, dx));
  };
  if (!pond.dry) {
    const edge = [];
    for (let i = 0; i < 56; i++) { const a = (i / 56) * Math.PI * 2, r = pondR(a) * 1.02; edge.push([pond.x + Math.cos(a) * pond.rx * r, pond.z + Math.sin(a) * pond.rz * r]); }
    layout.add(waterMesh(edge, -0.75, pond.colour, animate));
  }
  sc.box(pond.rx * 2 + 10, 0.8, 5.4, mat(0x4b4a44, { rough: 0.9 }), pond.x, -0.42, pond.z);
  block(pond.x, pond.z, 34);
  if (pond.bridge === 'trestle') {
    // low timber trestle: pile bents, headstocks, stringers and a timber handrail
    const L = loops.branch;
    const timber = mat(0x6a5440, { rough: 0.95 }), timberDark = mat(0x4a3a2c, { rough: 1 });
    const { s } = L.nearest(pond.x, pond.z);
    const len = pond.rx * 2 + 12;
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
    weld(grp);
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
  const houseSpots = [];
  for (let i = 40; i < roadPts.length - 30; i += 7) for (const side of [-1, 1]) {
    if (R() < 0.42) continue;
    const p = roadPts[i], q = roadPts[i + 1], l = Math.hypot(q.x - p.x, q.z - p.z) || 1, o = side * (14.5 + R() * 9);
    houseSpots.push([p.x - ((q.z - p.z) / l) * o, p.z + ((q.x - p.x) / l) * o, Math.atan2(((q.z - p.z) / l) * side, (-(q.x - p.x) / l) * side)]);
  }
  for (const [x, z, face] of T.houses ? houseSpots : []) {
    if (!free(x, z, 16) || hillHeight(hill, x, z) > 0) continue;
    const w = 11 + R() * 5, d = 9 + R() * 3, h = 4.5 + R() * 1.5;
    const ry = face + (R() - 0.5) * 0.12, vo = d / 2 + 1.5; // the verandah looks at the road
    sc.box(w, h, d, weatherboardMat(houseCols[Math.floor(R() * houseCols.length)]), x, h / 2, z, ry);
    sc.geo(hip, roofCols[Math.floor(R() * roofCols.length)], x, h + 2.2, z, ry, w * 0.78, 4.4, d * 0.78);
    sc.box(w, 0.25, 3, roofIron, x + Math.sin(ry) * vo, h - 0.8, z + Math.cos(ry) * vo, ry);
    // veranda posts and a stump base
    for (let k = 0; k < 4; k++) {
      const px = -w / 2 + 0.4 + (k * (w - 0.8)) / 3;
      sc.box(0.25, h - 0.9, 0.25, mat(0xf3efe2, { rough: 0.8 }), x + Math.cos(ry) * px + Math.sin(ry) * (d / 2 + 2.8), (h - 0.9) / 2, z - Math.sin(ry) * px + Math.cos(ry) * (d / 2 + 2.8), ry);
    }
    sc.box(w + 0.2, 0.5, d + 0.2, mat(0x6a5a48, { rough: 1 }), x, 0.25, z, ry);
    sc.box(1.2, 6, 1.2, plainBrick, x + w * 0.3, h + 2.5, z - d * 0.2, ry);
    block(x, z, 19);
  }
  // pub / general store
  if (T.houses && free(-215, 118, 16)) {
    sc.box(22, 9, 12, brickMat(0xc9a77a, true), -215, 4.5, 118);
    sc.box(22, 0.4, 4, roofIron, -215, 4.5, 126);
    sc.box(22, 0.4, 4, roofIron, -215, 9.2, 126);
    sc.geo(hip, roofPlain, -215, 11.5, 118, 0, 16, 5, 9);
    block(-215, 118, 16);
  }

  // ---------------- hobbyist touches: built on weekends, with love ----------------
  hobbyist(layout, sc, free, block, { rhx, rhz, T });

  // telegraph poles along the outer main
  const poles = [];
  const poleMat = mat(0x5b4a3a, { rough: 0.9 });
  {
    const L = loops.outer;
    for (let s = 0; s < L.length; s += 42) {
      const p = L.pos(s), t = L.tangent(s);
      const nx = -t.z, nz = t.x;
      const x = p.x + nx * 9, z = p.z + nz * 9;
      if (!free(x, z, 6) || hillHeight(hill, x, z) > 0.5) continue;
      sc.geo(new THREE.CylinderGeometry(0.22, 0.3, 11, 6), poleMat, x, 5.5, z);
      poles.push([x, z, 0.5]);
      sc.box(3.6, 0.3, 0.3, poleMat, x, 10.2, z, Math.atan2(-t.z, t.x) + Math.PI / 2);
    }
  }

  // ---------------- rolling ground ----------------
  // paddocks rise and fall between the lines; tracks, roads and buildings keep their level pads
  const lift = new Float32Array(FW * FH);
  for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) {
    const x = i * FC - BOARD.hx, z = j * FC - BOARD.hz;
    let k = smooth(13, 46, field[j * FW + i]) * smooth(3, 26, Math.min(BOARD.hx - Math.abs(x), BOARD.hz - Math.abs(z)));
    if (k > 0) k *= smooth(7, 26, roadD(x, z));
    if (k > 0) for (const b of blockers) k *= smooth(b[2] * 0.85, b[2] + 17, Math.hypot(x - b[0], z - b[1]));
    if (onHill(x, z)) k = 0;
    const n = 0.55 + 0.3 * Math.sin(x * 0.031 + 1.1) * Math.cos(z * 0.037 - 0.4) + 0.22 * Math.sin(x * 0.067 - z * 0.051) + 0.09 * Math.sin(x * 0.17 + z * 0.13);
    let y = k * n * (T.ground.relief ?? 9);
    const pk = pondK(x, z);
    if (pk < 1.35) y = Math.min(y, -2.4 + 2.4 * smooth(0.72, 1.18, pk));
    if (T.id === 'nsw' && Math.hypot(x - rhx, z - rhz) < 21.5) y = -3;
    lift[j * FW + i] = y;
  }
  const gY = (x, z) => {
    const u = Math.min(FW - 1.001, Math.max(0, (x + BOARD.hx) / FC)), v = Math.min(FH - 1.001, Math.max(0, (z + BOARD.hz) / FC));
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = j * FW + i;
    return (lift[q] * (1 - a) + lift[q + 1] * a) * (1 - b) + (lift[q + FW] * (1 - a) + lift[q + FW + 1] * a) * b;
  };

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
      sheepBody.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 1.0 + gY(x, z), z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a), new THREE.Vector3(1.3, 0.85, 0.85)));
      sheepHead.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x + Math.cos(a) * 1.4, 1.3 + gY(x, z), z - Math.sin(a) * 1.4));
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
      for (const z of [paddock.z - paddock.d / 2, paddock.z + paddock.d / 2]) if (free(x, z, 7)) sc.box(0.4, 2.4, 0.4, fenceMat, x, 1.2 + gY(x, z), z);
    }
  }

  // trees, planted in loose groups the way they grow: thick on the hill and in the gullies, open in the paddocks
  const trees = [], TT = T.trees;
  const wild = (x, z) => 0.5 + 0.5 * Math.sin(x * 0.026 + 2) * Math.cos(z * 0.031 + 1) + 0.25 * Math.sin(x * 0.06 - z * 0.05);
  for (let tries = 0; trees.length < TT.count && tries < 9000; tries++) {
    const x = (R() * 2 - 1) * (BOARD.hx - 9), z = (R() * 2 - 1) * (BOARD.hz - 9);
    if (onHill(x, z)) {
      const y = topY(x, z);
      if (hill.bare ? R() < 0.93 : R() < 0.35) continue;
      if (y < 9 || (trackD(x, z) < 15 && y < 16)) continue;
      trees.push([x, z, 0.45 + R() * 0.4, y - 0.4]);
      continue;
    }
    if (!free(x, z, 14) || R() > wild(x, z) * 1.1) continue;
    if (z > 130 && Math.abs(x) < 250) continue; // keep the front clear, so you can see the trains
    trees.push([x, z, 0.72 + R() * 0.6, gY(x, z)]);
  }
  plantTrees(layout, T, trees);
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

  // paint the ground now that everything is planted: soft shade under each tree and building
  const GW = 2048, GH = Math.round((2048 * BOARD.hz) / BOARD.hx), pxPerCm = GW / (BOARD.hx * 2);
  const toPx = (x, z) => [(x + BOARD.hx) * pxPerCm, (z + BOARD.hz) * pxPerCm];
  let groundPx = null;
  const groundTex = canvasTex(GW, GH, (g, w, h) => {
    g.fillStyle = T.ground.base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const x = R() * w, y = R() * h, r = 70 + R() * 230, col = T.ground.patches[Math.floor(R() * T.ground.patches.length)];
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${col},.55)`);
      gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    noise(g, w, h, 5200, T.ground.n1, 3, 20, 0.13);
    noise(g, w, h, 12000, T.ground.n2, 0.7, 2.6, 0.24);
    const blob = (x, z, r, col, a) => {
      const [px, pz] = toPx(x, z), q = r * pxPerCm, gr = g.createRadialGradient(px, pz, 0, px, pz, q);
      gr.addColorStop(0, `rgba(${col},${a})`);
      gr.addColorStop(0.55, `rgba(${col},${a * 0.55})`);
      gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr;
      g.fillRect(px - q, pz - q, q * 2, q * 2);
    };
    // greener where water sits, leaf litter under the trees
    if (!pond.dry) for (let i = 0; i < 26; i++) { const a = R() * 6.28; blob(pond.x + Math.cos(a) * pond.rx * 1.3, pond.z + Math.sin(a) * pond.rz * 1.25, 16, T.ground.lush || '96,112,56', 0.36); }
    for (const [x, z, k] of trees) blob(x, z, 11 * k * (TT.spread + 0.35), T.ground.litter || '66,56,34', 0.5);
    // roads: gravel edge, worn bitumen, lighter wheel tracks, centre line
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const stroke = (col, wd, off = 0, dash = []) => {
      g.strokeStyle = col;
      g.lineWidth = wd * pxPerCm;
      g.setLineDash(dash);
      g.beginPath();
      roadPts.forEach((p, i) => {
        const q = roadPts[Math.min(roadPts.length - 1, i + 1)], o = roadPts[Math.max(0, i - 1)], l = Math.hypot(q.x - o.x, q.z - o.z) || 1;
        const [a, b] = toPx(p.x - ((q.z - o.z) / l) * off, p.z + ((q.x - o.x) / l) * off);
        i ? g.lineTo(a, b) : g.moveTo(a, b);
      });
      g.stroke();
      g.setLineDash([]);
    };
    for (let k = 0; k < 5; k++) stroke(`rgba(${T.ground.verge || '158,140,104'},.24)`, 13.5 - k * 0.9);
    const ends = [roadPts[2], roadPts[roadPts.length - 1]];
    for (const [col, r] of [['#a3957a', 8.6], [T.ground.dirt ? '#9b6038' : '#5b5953', 7.4]]) for (const e of ends) { const [a, b] = toPx(e.x, e.z); g.fillStyle = col; g.beginPath(); g.arc(a, b, r * pxPerCm, 0, 6.28); g.fill(); }
    if (T.ground.dirt) {
      stroke('#a4673d', 8.6);
      for (const o of [-3, -1.2, 1.2, 3]) stroke('rgba(120,66,36,.5)', 0.8, o);
    } else {
      stroke('#5b5953', 8.6);
      for (const o of [-3, -1.2, 1.2, 3]) stroke('rgba(124,120,110,.4)', 0.9, o);
      stroke('rgba(226,220,200,.75)', 0.28, 0, [9, 11]);
    }
    // ballast spill and oil along the lines
    for (const L of lines) {
      for (const [col, wd] of [['rgba(92,84,70,.3)', 10.5], ['rgba(92,84,72,.5)', 7.6], ['rgba(58,50,42,.35)', 2.4]]) {
        g.strokeStyle = col;
        g.lineWidth = wd * pxPerCm;
        g.beginPath();
        for (let i = 0; i <= L.n - (L.open ? 1 : 0); i += 4) { const [a, b] = toPx(L.x[i % L.n], L.z[i % L.n]); i ? g.lineTo(a, b) : g.moveTo(a, b); }
        g.stroke();
      }
    }
    if (T.id === 'nsw') { // cinders in the Roundhouse yard
      for (let i = 0; i < 46; i++) { const a = R() * 6.28, r = Math.sqrt(R()); blob(rhx + 6 + Math.cos(a) * r * 62, rhz + Math.sin(a) * r * 50, 22, '62,56,50', 0.34); }
    }
    for (const b of blockers) if (b[2] < 24) blob(b[0], b[1], b[2] * 0.95, '40,36,24', 0.3);
    groundPx = g.getImageData(0, 0, w, h).data;
  });
  const gg = new THREE.PlaneGeometry(BOARD.hx * 2, BOARD.hz * 2, 180, 112).rotateX(-Math.PI / 2);
  for (let i = 0, a = gg.attributes.position; i < a.count; i++) a.setY(i, gY(a.getX(i), a.getZ(i)));
  gg.computeVertexNormals();
  const ground = new THREE.Mesh(gg, groundMaterial(groundTex, !!T.ground.dirt));
  ground.receiveShadow = true;
  ground.renderOrder = 0.6;
  layout.add(ground);

  // grass takes the colour of the ground it stands on, so it reads as turf and not as spikes
  const under = (x, z, k) => {
    const [a, b] = toPx(x, z), i = (Math.min(GH - 1, Math.max(0, b | 0)) * GW + Math.min(GW - 1, Math.max(0, a | 0))) * 4;
    return new THREE.Color().setRGB(groundPx[i] / 255, groundPx[i + 1] / 255, groundPx[i + 2] / 255, THREE.SRGBColorSpace).offsetHSL((R() - 0.5) * 0.02, 0, 0).multiplyScalar(k);
  };
  const freeG = (x, z) => {
    if (trackD(x, z) < 5 || roadD(x, z) < 6.2) return false;
    if (Math.abs(x) < 104 && z > 153 && z < 195) return false;
    if (Math.abs(x - 60) < 48 && z > 62 && z < 79) return false;
    if (T.id === 'nsw' && Math.hypot(x - rhx, z - rhz) < 66) return false;
    for (const b of blockers) if (b[2] < 24 && (x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] * 0.62) ** 2) return false;
    return true;
  };
  const grass = [], G = T.grass || { n: 10500, h: 1 };
  for (let i = 0; i < 40000 && grass.length < G.n; i++) {
    const x = (R() * 2 - 1) * (BOARD.hx - 3), z = (R() * 2 - 1) * (BOARD.hz - 3);
    if (!freeG(x, z) || onHill(x, z)) continue;
    // grows in drifts
    const d = 0.5 + 0.5 * Math.sin(x * 0.09 + 3 * Math.sin(z * 0.05)) * Math.cos(z * 0.1 + 2 * Math.sin(x * 0.04));
    if (R() > 0.12 + d) continue;
    const k = (0.6 + R() * 0.7) * G.h;
    grass.push({ x, y: gY(x, z), z, w: 0.95 * (0.7 + R() * 0.8), h: k * (0.55 + d * 0.6), c: under(x, z, 1.38 + R() * 0.4) });
  }
  for (const L of lines) for (let s = R() * 4; s < L.length; s += 2 + R() * 5) {
    const p = L.pos(s), t = L.tangent(s), o = (R() < 0.5 ? 1 : -1) * (4.4 + R() * 1.8), x = p.x - t.z * o, z = p.z + t.x * o;
    if (trackD(x, z) < 3.8 || roadD(x, z) < 6 || hillHeight(hill, x, z) > 0.1 || pondK(x, z) < 1.2 || Math.abs(x) > BOARD.hx - 2) continue;
    if (Math.abs(z - 178) < 20 && Math.abs(x) < 104) continue;
    if (Math.abs(z - 72) < 9 && Math.abs(x - 60) < 48) continue;
    grass.push({ x, y: 0, z, w: 0.9 + R() * 0.5, h: 0.45 + R() * 0.5, c: under(x, z, 1.55) });
  }
  plantGrass(layout, grass);
  if (!pond.dry) {
    const reeds = [];
    for (let a = 0; a < 6.28; a += 0.055) {
      const r = pondR(a) * (0.97 + R() * 0.17), x = pond.x + Math.cos(a) * pond.rx * r, z = pond.z + Math.sin(a) * pond.rz * r;
      if (trackD(x, z) < 5.5 || Math.sin(a * 4) < -0.4) continue;
      reeds.push({ x, y: gY(x, z) - 0.2, z, w: 0.55 + R() * 0.5, h: 1.3 + R() * 2.3, c: new THREE.Color(0x6a7440).multiplyScalar(0.8 + R() * 0.8) });
    }
    plantGrass(layout, reeds, { tall: true });
  }
  if (T.scrub) {
    const list = [];
    for (let i = 0; i < 9000 && list.length < T.scrub.n; i++) {
      const x = (R() * 2 - 1) * 352, z = (R() * 2 - 1) * 218;
      if (!free(x, z, 6.5) || onHill(x, z) || (z > 190 && Math.abs(x) < 110)) continue;
      list.push([x, gY(x, z), z, (0.8 + R() * 1.1) * T.scrub.k]);
    }
    plantScrub(layout, list, T.scrub.cols, T.scrub.leaf);
  }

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
  people.push([-205, 129, 0.4], [-213, 130, -0.3], [-60, 104, 0.3]);
  // railfans with a view of the main line
  people.push([140, 206, -Math.PI / 2 - 0.3], [146, 207, -Math.PI / 2 + 0.2], [-160, 206, -Math.PI / 2]);
  addPeople(sc, mat, people.filter(([x, z, , y0]) => y0 || free(x, z, 3)));

  // ---------------- signals ----------------
  const signals = [];
  const life = buildLife({ T, layout, loops, sc, mat, R, animate, roadPts, roadD, seeThrough });
  const shed = shedParts ? buildShed({ layout, spurs, ...shedParts, centre: TT_POS }) : null;
  sc.build(layout);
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

  return { group: layout, loops, signals, hill, hillTop, tunnelBounds, animate, life, shed, room, sky, open, setInside, trees: [...trees, ...poles] };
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
    const s = L.open ? i * step : (i % n) * step;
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
      // facing UP. Up to v2.0 these faced down, so the ballast and the bright railheads were never seen
      const a = i * np + k, b = a + 1, c = a + np, d = c + 1;
      idx.push(a, b, c, b, d, c);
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

// height of the hill skin at a spot: ridges and gullies on top, tunnel cover and cuttings below
function hillSurface(h, loops, [TL, ts0, ts1]) {
  return (x, z) => {
    let y = hillHeight(h, x, z);
    if (Math.abs(x - h.x) > h.rx * 1.3 || Math.abs(z - h.z) > h.rz * 1.9) return -0.5;
    const rough = Math.sin(x * 0.11) * Math.cos(z * 0.13) * 1.6 + Math.sin(x * 0.29 + z * 0.17) * 0.6;
    const crest = smooth(0.62, 1, y / h.h) * (5.5 * Math.sin(x * 0.043 + 1) * Math.cos(z * 0.05) + 3.2 * Math.sin(x * 0.09 + z * 0.06 + 2) + 4.5);
    const o = loops.outer.nearest(x, z), di = loops.inner.nearest(x, z).d, d = Math.min(o.d, di);
    const deep = o.s > ts0 + 4 && o.s < ts1 - 4;
    const band = (o.s >= ts0 - 4 && o.s <= ts0 + 4) || (o.s >= ts1 - 4 && o.s <= ts1 + 4);
    const inside = Math.min(o.s - ts0, ts1 - o.s); // how far in from the nearer portal
    if (deep) y = Math.max(y, Math.min(16.5, 16.5 - Math.max(0, d - 12) * (0.55 + 1.5 * (1 - smooth(0, 34, inside))))) + crest * smooth(ts0 + 4, ts0 + 30, o.s) * smooth(ts1 - 4, ts1 - 30, o.s);
    else if (inside < -0.5 && inside > -5.5 && o.d < 21.5 && di < 21.5) return -0.5; // the stone face stands here
    else if (band && o.d < 14.5 && di < 14.5) return -0.5;
    else if (band && o.d < 20 && di < 20) y = Math.max(y, 16.5);
    else if (y <= 0) return -0.5;
    // outside the tunnel: a cutting with sloped, grassy banks leading up to the portals
    else y = Math.min(y, Math.max(0, (d - 6.5) * 1.15));
    return y > 0 ? y + rough * Math.min(1, y / 6) : -0.5;
  };
}
function buildHill(h, loops, tb, T) {
  const top = hillSurface(h, loops, tb);
  const g = new THREE.PlaneGeometry(h.rx * 2.6, h.rz * 3.8, 170, 110);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + h.x, z = p.getZ(i) + h.z;
    p.setXYZ(i, x, top(x, z), z);
  }
  g.computeVertexNormals();
  // grass where it is flat, rock where it is steep, with bands like real beds of stone
  const turf = T.ground.patches.map((c) => new THREE.Color(`rgb(${c})`)), rock = new THREE.Color(h.rock || 0x8d8068), col = [], c = new THREE.Color(), nrm = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const steep = smooth(0.86, 0.6, nrm.getY(i) + 0.05 * Math.sin(x * 0.4 + z * 0.3));
    c.copy(turf[0]).lerp(turf[1 % turf.length], 0.5 + 0.5 * Math.sin(x * 0.07 + z * 0.05)).lerp(turf[2 % turf.length], 0.35 + 0.35 * Math.sin(x * 0.031 - z * 0.09));
    if (h.bare) c.lerp(rock, 0.55);
    c.lerp(rock.clone().multiplyScalar(0.82 + 0.2 * Math.sin(y * 1.5 + x * 0.05) + R() * 0.08), steep);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = groundMaterial(null, !!T.ground.dirt);
  m.vertexColors = true;
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = mesh.castShadow = true;
  return mesh;
}

// the two Roundhouse roads: in from the back of the branch, out to the front
function shedPaths(branch) {
  const [cx, cz] = TT_POS;
  const din = new THREE.Vector2(0.8, -0.6), dout = new THREE.Vector2(0.86, 0.51).normalize();
  const bez = (a, b, c, d) => new THREE.CubicBezierCurve3(...[a, b, c, d].map(([x, z]) => new THREE.Vector3(x, 0, z))).getSpacedPoints(260).map((v) => [v.x, v.z]);
  const inn = new Loop('shed-in', bez([-33, -90], [-86, -90], [cx + din.x * 74, cz + din.y * 74], [cx + din.x * 21, cz + din.y * 21]), { open: -1 });
  const out = new Loop('shed-out', bez([cx + dout.x * 21, cz + dout.y * 21], [cx + dout.x * 78, cz + dout.y * 78], [-88, 66], [-33, 66]), { open: 1 });
  return { inn, out, din, dout, sIn: branch.nearest(-33, -90).s, sOut: branch.nearest(-33, 66).s };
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
// joins the still parts of a group that share a material: same picture, far fewer draw calls
function weld(group) {
  const by = new Map();
  for (const o of [...group.children]) {
    if (!o.isMesh || o.children.length || Array.isArray(o.material)) continue;
    o.updateMatrix();
    let g = o.geometry.clone().applyMatrix4(o.matrix);
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    const k = o.material.uuid + o.castShadow + o.receiveShadow;
    if (!by.has(k)) by.set(k, { o, list: [], old: [] });
    by.get(k).list.push(g);
    by.get(k).old.push(o);
  }
  for (const { o, list, old } of by.values()) {
    if (list.length < 2) continue;
    const g = mergeGeometries(list, false);
    if (!g) continue;
    const m = new THREE.Mesh(g, o.material);
    m.castShadow = o.castShadow;
    m.receiveShadow = o.receiveShadow;
    old.forEach((x) => group.remove(x));
    group.add(m);
  }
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
  group.traverse((o) => { if (o.isMesh && !o.material.userData.fade) { o.material.userData.fade = true; seeThrough(o.material); } });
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
