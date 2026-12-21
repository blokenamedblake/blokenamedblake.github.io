// Optional Blender model of 1076 (v1.6 comparison test). Loaded only when chosen.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const MODEL_KEY = 'allans-railway-1076model';
// engines with a Blender model. 'full' replaces everything (1076);
// 'body' keeps the game's moving wheels and rods and swaps the rest.
export const MODEL_FILES = {
  'x10-1076': { file: '1076.glb', kind: 'full' },
  'c38-3801': { file: 'c38-3801.glb', kind: 'body' },
  'c44-4488': { file: 'c44-4488.glb', kind: 'body' },
  'ad60-6029': { file: 'ad60-6029.glb', kind: 'body' },
  'z12-1210': { file: 'z12-1210.glb', kind: 'body' },
  'c38-3813': { file: 'c38-3813.glb', kind: 'body' },
  'c36-3642': { file: 'c36-3642.glb', kind: 'body' },
  'd59-5910': { file: 'd59-5910.glb', kind: 'body' },
  'd50-5221': { file: 'd50-5221.glb', kind: 'body' },
  'vr-s300': { file: 'vr-s300.glb', kind: 'body' },
  'vr-r707': { file: 'vr-r707.glb', kind: 'body' },
  'vr-na6a': { file: 'vr-na6a.glb', kind: 'body' },
  'cr-nm25': { file: 'cr-nm25.glb', kind: 'body' },
  'sar-520': { file: 'sar-520.glb', kind: 'body' },
  'cph-1': { file: 'cph-1.glb', kind: 'body' },
  'c40-4004': { file: 'c40-4004.glb', kind: 'body' },
  'c45-4532': { file: 'c45-4532.glb', kind: 'body' },
  'c421-42106': { file: 'c421-42106.glb', kind: 'body' },
  'c81-8124': { file: 'c81-8124.glb', kind: 'body' },
  'c82-8218': { file: 'c82-8218.glb', kind: 'body' },
  'c86-8650': { file: 'c86-8650.glb', kind: 'body' },
  'xpt-xp2000': { file: 'xpt-xp2000.glb', kind: 'body' },
  'tgr-x1': { file: 'tgr-x1.glb', kind: 'body' },
  'tgr-x3': { file: 'tgr-x3.glb', kind: 'body' },
};
export const HIFI = { wanted: false, scene: null, bodies: {}, bytes: 0, ms: 0, count: 0, error: null };

export function wantHiFi() {
  try {
    return localStorage.getItem(MODEL_KEY) !== 'standard'; // Blender is the default from v1.8
  } catch (e) {
    return false;
  }
}
export function setHiFi(on) {
  try {
    localStorage.setItem(MODEL_KEY, on ? 'blender' : 'standard');
  } catch (e) {}
}

// quantised attributes -> plain floats, so the shared merge + grime code works in metres
function floatAttr(a) {
  const n = a.count, k = a.itemSize;
  const out = new Float32Array(n * k);
  const get = ['getX', 'getY', 'getZ', 'getW'];
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) out[i * k + j] = a[get[j]](i);
  return new THREE.BufferAttribute(out, k);
}
function plainGeometry(g, m) {
  const out = new THREE.BufferGeometry();
  for (const name of Object.keys(g.attributes)) out.setAttribute(name, floatAttr(g.attributes[name]));
  if (g.index) out.setIndex(Array.from(g.index.array));
  if (m) out.applyMatrix4(m);
  return out;
}

async function loadGLB(file) {
  const res = await fetch('models/' + file + '?v=1.10');
  if (!res.ok) throw new Error(file + ' ' + res.status);
  const buf = await res.arrayBuffer();
  HIFI.bytes += buf.byteLength;
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(buf, '');
  gltf.scene.updateMatrixWorld(true);
  return gltf.scene;
}

// 1076: one static group (body, in metres) + moving wheel and rod groups
function prepFull(src) {
  const root = new THREE.Group();
  const moving = (o) => {
    for (let p = o; p; p = p.parent) if (/^(Wheel\d|Rod[LR])$/.test(p.name)) return p;
    return null;
  };
  const groups = new Map();
  src.traverse((o) => {
    if (!o.isMesh) return;
    const mv = moving(o);
    if (!mv) {
      root.add(new THREE.Mesh(plainGeometry(o.geometry, o.matrixWorld), o.material));
      return;
    }
    if (!groups.has(mv)) {
      const g = new THREE.Group();
      g.name = mv.name;
      g.position.setFromMatrixPosition(mv.matrixWorld);
      g.userData.dynamic = true;
      root.add(g);
      groups.set(mv, g);
    }
    const g = groups.get(mv);
    const rel = new THREE.Matrix4().makeTranslation(-g.position.x, -g.position.y, -g.position.z).multiply(o.matrixWorld);
    g.add(new THREE.Mesh(plainGeometry(o.geometry, rel), o.material));
  });
  return root;
}
// other engines: one group of static meshes per vehicle (V0, V1, ...)
function prepBodies(src) {
  const out = [];
  src.traverse((o) => {
    if (!o.isMesh) return;
    let p = o;
    while (p && !/^V\d$/.test(p.name)) p = p.parent;
    if (!p) return;
    const i = +p.name.slice(1);
    out[i] = out[i] || new THREE.Group();
    out[i].add(new THREE.Mesh(plainGeometry(o.geometry, o.matrixWorld), o.material));
  });
  return out;
}

// which engines this layout will show: its saved trains, or its starting trains
function neededIds(theme, saveKey) {
  const ids = new Set(theme.trains.map((t) => t.engine || t.id || t[0]));
  try {
    const d = JSON.parse(localStorage.getItem(saveKey) || 'null');
    if (d && d.trains) for (const t of d.trains) ids.add(t.id);
  } catch (e) {}
  return [...ids].filter((id) => MODEL_FILES[id]);
}

export async function preloadHiFi(theme, saveKey) {
  HIFI.wanted = wantHiFi();
  if (!HIFI.wanted) return;
  const t0 = performance.now();
  try {
    const ids = neededIds(theme, saveKey);
    await Promise.all(ids.map(async (id) => {
      const m = MODEL_FILES[id];
      const src = await loadGLB(m.file);
      if (m.kind === 'full') HIFI.scene = prepFull(src);
      else HIFI.bodies[id] = prepBodies(src);
      HIFI.count++;
    }));
    HIFI.ms = Math.round(performance.now() - t0);
  } catch (e) {
    HIFI.error = String(e && e.message ? e.message : e);
    console.warn('Blender models not loaded:', e);
  }
}

// an engine added from the shed after start-up: fetch its model first (one small file)
export async function ensureHiFi(id) {
  const m = MODEL_FILES[id];
  if (!HIFI.wanted || !m || (m.kind === 'full' ? HIFI.scene : HIFI.bodies[id])) return;
  try {
    const t0 = performance.now();
    const src = await loadGLB(m.file);
    if (m.kind === 'full') HIFI.scene = prepFull(src);
    else HIFI.bodies[id] = prepBodies(src);
    HIFI.count++;
    HIFI.ms += Math.round(performance.now() - t0);
  } catch (e) {
    console.warn('Blender model not loaded:', id, e);
  }
}

// keep the game's moving parts (wheels, rods), swap the rest for the Blender body
export function applyBodies(vs, id) {
  const bodies = HIFI.bodies[id];
  if (!bodies) return;
  vs.forEach((v, i) => {
    const b = bodies[i];
    if (!b) return;
    for (const c of [...v.inner.children]) if (!c.userData.dynamic) v.inner.remove(c);
    for (const m of b.children) {
      const mesh = new THREE.Mesh(m.geometry, m.material);
      mesh.castShadow = mesh.receiveShadow = true;
      v.inner.add(mesh);
    }
    v.hifi = true;
  });
}

// swap a code-built 1076 for the Blender one (same size, couplings and pivot)
export function applyHiFi(v, crank) {
  const g = v.inner;
  for (const c of [...g.children]) g.remove(c);
  v.wheels = [];
  v.rods = [];
  const sc = HIFI.scene.clone(true);
  for (const c of [...sc.children]) g.add(c);
  g.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  const byName = (n) => g.children.find((c) => c.name === n);
  for (const n of ['Wheel0', 'Wheel1', 'Wheel2']) {
    const w = byName(n);
    if (w) v.wheels.push({ mesh: w, r: w.position.y });
  }
  const r0 = v.wheels[0] ? v.wheels[0].r : 0.61;
  for (const [n, phase] of [['RodR', 0], ['RodL', Math.PI / 2]]) {
    const rod = byName(n);
    if (!rod) continue;
    const z = rod.position.z;
    v.rods.push({
      update(theta) {
        const a = theta + phase;
        rod.position.set(Math.cos(a) * crank, r0 + Math.sin(a) * crank, z);
      },
    });
  }
  v.chimneys = [new THREE.Vector3(2.62, 4.12, 0)];
  v.hifi = true;
}
