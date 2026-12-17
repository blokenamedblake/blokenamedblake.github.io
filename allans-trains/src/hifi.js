// Optional Blender model of 1076 (v1.6 comparison test). Loaded only when chosen.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const MODEL_KEY = 'allans-railway-1076model';
export const HIFI = { wanted: false, scene: null, bytes: 0, ms: 0, error: null };

export function wantHiFi() {
  try {
    return localStorage.getItem(MODEL_KEY) === 'blender';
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

export async function preloadHiFi() {
  HIFI.wanted = wantHiFi();
  if (!HIFI.wanted) return;
  const t0 = performance.now();
  try {
    const res = await fetch('models/1076.glb?v=1.6');
    if (!res.ok) throw new Error('model file ' + res.status);
    const buf = await res.arrayBuffer();
    HIFI.bytes = buf.byteLength;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.parseAsync(buf, '');
    const src = gltf.scene;
    src.updateMatrixWorld(true);
    // rebuild as: one static group (body, in metres) + moving wheel and rod groups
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
        const m = new THREE.Mesh(plainGeometry(o.geometry, o.matrixWorld), o.material);
        root.add(m);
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
    HIFI.scene = root;
    HIFI.ms = Math.round(performance.now() - t0);
  } catch (e) {
    HIFI.error = String(e && e.message ? e.message : e);
    console.warn('Blender 1076 not loaded:', e);
  }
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
