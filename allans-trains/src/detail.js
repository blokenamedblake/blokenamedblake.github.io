// v1.5 model realism: paint finish, weathering, rivets, pipework, and the detailed 1076.
// All sizes in REAL metres (the vehicle group is scaled to HO later).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mat, box, cylX, cylY, M, GAUGE } from './models.js';

// ---------- finish: satin paint + grime, done in the shader (no extra draw calls) ----------
const GRIME_PARS = `
varying vec3 vGrimeP;
float gHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float gNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(gHash(i), gHash(i + vec3(1,0,0)), f.x), mix(gHash(i + vec3(0,1,0)), gHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(gHash(i + vec3(0,0,1)), gHash(i + vec3(1,0,1)), f.x), mix(gHash(i + vec3(0,1,1)), gHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`;
function grimeShader(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vGrimeP;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGrimeP = position;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\n' + GRIME_PARS)
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      float gN = gNoise(vGrimeP * vec3(5.0, 1.2, 5.0)) * 0.6 + gNoise(vGrimeP * 23.0) * 0.4;
      float gLow = smoothstep(1.8, 0.25, vGrimeP.y);
      float gGrime = clamp(gLow * 0.5 + (gN - 0.5) * 0.3, 0.0, 0.65);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.115, 0.085, 0.06), gGrime * 0.55);
      diffuseColor.rgb = max(diffuseColor.rgb, vec3(0.014));`
    )
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.95, gGrime);');
}
const wCache = new Map();
export function weathered(m) {
  if (wCache.has(m)) return wCache.get(m);
  let out = m;
  const lit = m.emissive && m.emissive.getHex() !== 0;
  if (!lit && m.isMeshStandardMaterial && m.roughness >= 0.15 && m.metalness < 0.8) {
    const glossy = !m.map && m.roughness <= 0.5 && m.metalness <= 0.2;
    if (glossy) {
      // satin enamel with a clear coat, like a well-kept model
      out = new THREE.MeshPhysicalMaterial({
        color: m.color, roughness: 0.5, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.28, side: m.side,
      });
    } else out = m.clone();
    out.onBeforeCompile = grimeShader;
    out.customProgramCacheKey = () => 'grime1';
  }
  wCache.set(m, out);
  return out;
}
export function weatherVehicle(v) {
  v.inner.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(weathered) : weathered(o.material);
  });
}

// ---------- small parts ----------
const rivetGeo = new THREE.BoxGeometry(0.045, 0.045, 0.045);
export function rivetRow(g, x0, x1, y, z, step = 0.14, material = M.black()) {
  for (let x = x0; x <= x1 + 1e-6; x += step) {
    const r = new THREE.Mesh(rivetGeo, material);
    r.position.set(x, y, z);
    g.add(r);
  }
}
function lathe(points, seg = 18) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg);
}
function meshAt(geo, material, x, y, z) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = m.receiveShadow = true;
  m.position.set(x, y, z);
  return m;
}
// chimney with a flared base and a lipped top
export function chimney(h, r, material, x, y, z) {
  return meshAt(lathe([[r * 1.6, 0], [r * 1.25, 0.1], [r * 1.02, h * 0.25], [r, h * 0.85], [r * 1.18, h * 0.93], [r * 1.24, h], [r * 0.88, h], [r * 0.85, h * 0.8]]), material, x, y, z);
}
// rounded dome on a skirt
export function dome(h, r, material, x, y, z) {
  const pts = [[r * 1.2, 0], [r * 1.02, 0.06], [r, h * 0.45]];
  for (let i = 1; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push([r * Math.cos(a) + 0.001, h * 0.45 + Math.sin(a) * h * 0.55]);
  }
  return meshAt(lathe(pts), material, x, y, z);
}

// handrail on stanchions along X
export function handrail(g, x0, x1, y, z, stanchionH = 0.12) {
  g.add(cylX(0.022, x1 - x0, M.steel(), (x0 + x1) / 2, y, z, 6));
  const n = Math.max(2, Math.round((x1 - x0) / 1.0) + 1);
  for (let i = 0; i < n; i++) g.add(cylY(0.015, stanchionH, M.steel(), x0 + ((x1 - x0) * i) / (n - 1), y - stanchionH, z, 5));
}

// extra detail every steam engine gets
export function steamDetail(g, e, p, tank) {
  const { by, R, foot, cabFront, boilerFront, smokeLen, front, rear } = p;
  // boiler handrails, whistle, injector pipes, reversing rod
  for (const s of [1, -1]) {
    handrail(g, cabFront + 0.15, boilerFront - 0.15, by + R * 0.62, s * (R * 0.82 + 0.1), 0.1);
    g.add(cylX(0.035, boilerFront - smokeLen - cabFront, M.brass(), (boilerFront - smokeLen + cabFront) / 2, by - R * 0.55, s * (R + 0.04), 6));
    rivetRow(g, rear + 0.4, front - 0.4, foot - 0.07, s * 1.405, 0.22);
  }
  g.add(cylY(0.05, 0.32, M.brass(), cabFront + 0.12, by + R * 0.9, -0.25, 8));
  g.add(box(cabFront - (front - 1.6) + 1.5, 0.05, 0.05, M.black(), (cabFront + front - 1.6) / 2 - 0.4, foot + 0.35, -1.25));
  // smokebox door detail: dart handle, hinge straps
  g.add(box(0.06, 0.05, R * 0.9, M.steel(), boilerFront + 0.1, by, 0));
  for (const dy of [0.35, -0.35]) g.add(box(0.04, 0.07, R * 0.9, M.black(), boilerFront + 0.07, by + dy * R, R * 0.35));
  // lamp irons on the buffer beam
  for (const z of [0.7, 0, -0.7]) g.add(box(0.04, 0.2, 0.08, M.black(), front + 0.03, 1.4, z));
  // sandboxes ahead of the leading driver
  if (!tank) for (const s of [1, -1]) g.add(box(0.5, 0.35, 0.3, mat(e.colours.body, { rough: 0.45, metal: 0.15 }), front - 2.6, foot + 0.18, s * 1.15));
}

export function dieselDetail(g, L, deck) {
  for (const s of [1, -1]) {
    // stanchions for the side handrail, grab rails at the ends
    const n = Math.max(3, Math.round((L - 1.5) / 1.4));
    for (let i = 0; i <= n; i++) g.add(cylY(0.02, 0.9, M.steel(), -(L - 1.5) / 2 + ((L - 1.5) * i) / n, deck, s * 1.38, 5));
    for (const d of [1, -1]) {
      g.add(cylY(0.025, 1.2, M.steel(), d * (L / 2 - 0.25), deck, s * 1.2, 5));
      g.add(box(0.5, 0.05, 0.3, M.steel(), d * (L / 2 - 0.5), deck - 0.5, s * 1.3));
    }
    rivetRow(g, -L / 2 + 0.3, L / 2 - 0.3, deck - 0.4, s * 1.43, 0.3);
  }
}

// ---------- detailed 1076 ----------
// geometric spoked wheel: one black mesh + one steel mesh per side, rotating with the axle
const wheelGeoCache = new Map();
function wheelGeos(r, spokes, phase, outward) {
  const key = [r, spokes, phase, outward].join();
  if (wheelGeoCache.has(key)) return wheelGeoCache.get(key);
  const blackParts = [];
  const steelParts = [];
  // tyre with flange on the inner side (axis along Z after rotate)
  const w = 0.14;
  const tyre = lathe([[r * 0.88, -w / 2], [r, -w / 2], [r, w / 2 - 0.03], [r * 1.07, w / 2 - 0.01], [r * 1.07, w / 2], [r * 0.88, w / 2], [r * 0.88, -w / 2]], 28);
  tyre.rotateX(Math.PI / 2);
  if (outward > 0) tyre.rotateY(Math.PI); // flange on the inside
  steelParts.push(tyre);
  const centre = new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.16, 14);
  centre.rotateX(Math.PI / 2);
  blackParts.push(centre);
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const sp = new THREE.BoxGeometry(r * 0.72, 0.07, 0.06);
    sp.translate(r * 0.54, 0, 0);
    sp.rotateZ(a);
    blackParts.push(sp);
  }
  // balance weight opposite the crank
  const bw = new THREE.CylinderGeometry(r * 0.86, r * 0.86, 0.08, 12, 1, false, 0, 1.5);
  bw.rotateX(Math.PI / 2);
  bw.rotateZ(phase + Math.PI - 0.75 + Math.PI / 2);
  blackParts.push(bw);
  // crank boss + pin
  const cr = r * 0.8;
  const boss = new THREE.CylinderGeometry(0.1, 0.1, 0.12, 10);
  boss.rotateX(Math.PI / 2);
  boss.translate(Math.cos(phase) * cr * 0.5, Math.sin(phase) * cr * 0.5, outward * 0.06);
  blackParts.push(boss);
  const pin = new THREE.CylinderGeometry(0.055, 0.055, 0.22, 8);
  pin.rotateX(Math.PI / 2);
  pin.translate(Math.cos(phase) * cr * 0.5, Math.sin(phase) * cr * 0.5, outward * 0.12);
  steelParts.push(pin);
  const out = [mergeGeometries(blackParts.map((g) => g.index ? g.toNonIndexed() : g)), mergeGeometries(steelParts.map((g) => g.index ? g.toNonIndexed() : g))];
  wheelGeoCache.set(key, out);
  return out;
}
export function detailedWheelset(group, vehicle, x, dia, spokes) {
  const r = dia / 2;
  const holder = new THREE.Group();
  holder.userData.dynamic = true;
  holder.position.set(x, r, 0);
  const black = mat(0x161618, { rough: 0.55 });
  const steel = mat(0x9a9ea2, { rough: 0.3, metal: 0.8, side: THREE.DoubleSide });
  for (const s of [1, -1]) {
    const [bg, sg] = wheelGeos(r, spokes, s > 0 ? 0 : Math.PI / 2, s);
    const side = new THREE.Group();
    side.position.z = s * (GAUGE / 2 + 0.07);
    for (const [geo, m] of [[bg, black], [sg, steel]]) {
      const mesh = new THREE.Mesh(geo, m);
      mesh.castShadow = mesh.receiveShadow = true;
      side.add(mesh);
    }
    holder.add(side);
  }
  const axle = cylX(0.08, GAUGE, M.steel());
  axle.rotation.y = Math.PI / 2;
  holder.add(axle);
  group.add(holder);
  vehicle.wheels.push({ mesh: holder, r });
  return holder;
}
// coupling rod with bosses at each crank pin (moves as one piece)
export function couplingRod(span, xsRel) {
  const grp = new THREE.Group();
  grp.add(box(span, 0.11, 0.05, M.rod()));
  grp.add(box(span - 0.3, 0.04, 0.052, mat(0x8f9296, { rough: 0.3, metal: 0.85 }), 0, 0, 0.002)); // flute
  for (const x of xsRel) {
    const b = cylX(0.11, 0.07, M.rod(), x, 0, 0, 12);
    b.rotation.set(0, Math.PI / 2, 0);
    grp.add(b);
  }
  return grp;
}

export function detail1076(v, e, p, wheelXs) {
  const g = v.inner;
  const { by, R, foot, cabRear, cabFront, boilerFront, smokeLen, cabTop, front, rear } = p;
  const body = mat(e.colours.body, { rough: 0.45, metal: 0.15 });
  const red = M.bufferRed();
  const tankFront = boilerFront - smokeLen - 0.1;
  const tTop = by + R * 0.3;
  const tz = R + 0.35;
  // raised rivets on the tank seams and the cab side
  for (const s of [1, -1]) {
    const z = s * (tz + 0.36);
    rivetRow(g, cabFront + 0.08, tankFront - 0.08, tTop - 0.06, z, 0.12, body);
    rivetRow(g, cabFront + 0.08, tankFront - 0.08, foot + 0.08, z, 0.12, body);
    rivetRow(g, cabFront + 0.08, tankFront - 0.08, foot + (tTop - foot) * 0.28, z, 0.16, body);
    for (let y = foot + 0.15; y < tTop - 0.1; y += 0.13) {
      g.add(meshAt(rivetGeo, body, cabFront + 0.06, y, z));
      g.add(meshAt(rivetGeo, body, tankFront - 0.06, y, z));
    }
    rivetRow(g, cabRear + 0.08, cabFront - 0.08, cabTop - 0.12, s * 1.43, 0.13, body);
    // tank filler lid
    g.add(cylY(0.17, 0.08, body, tankFront - 0.45, tTop, s * tz, 14));
    g.add(cylY(0.06, 0.05, M.brass(), tankFront - 0.45, tTop + 0.08, s * tz, 8));
    // cab entry grab rails and safety steps
    g.add(cylY(0.022, 1.2, M.brass(), cabRear + 0.08, foot + 0.2, s * 1.46, 6));
    g.add(cylY(0.022, 1.2, M.brass(), cabFront - 0.08, foot + 0.2, s * 1.46, 6));
    for (const [dy, dz] of [[-0.35, 0], [-0.75, 0.05]]) g.add(box(0.5, 0.04, 0.32, M.steel(), cabRear + 0.4, foot + dy, s * (1.3 + dz)));
    g.add(box(0.04, 0.8, 0.05, M.black(), cabRear + 0.17, foot - 0.4, s * 1.42));
    g.add(box(0.04, 0.8, 0.05, M.black(), cabRear + 0.63, foot - 0.4, s * 1.42));
    // springs and axle boxes behind the wheels, brake blocks on each wheel
    for (const x of wheelXs) {
      g.add(box(0.36, 0.34, 0.24, M.black(), x, e.dims.driver / 2, s * 0.62));
      for (let k = 0; k < 4; k++) g.add(box(0.9 - k * 0.15, 0.04, 0.16, mat(0x2b2b2d, { rough: 0.5, metal: 0.4 }), x, e.dims.driver / 2 + 0.24 + k * 0.045, s * 0.62));
      g.add(box(0.1, 0.35, 0.14, mat(0x3a332c, { rough: 0.9 }), x - e.dims.driver / 2 - 0.06, e.dims.driver * 0.45, s * (GAUGE / 2 + 0.07)));
    }
    // sanding pipes down to the leading wheel
    g.add(cylY(0.02, foot - 0.25, M.black(), wheelXs[wheelXs.length - 1] + e.dims.driver / 2 + 0.1, 0.25, s * (GAUGE / 2 + 0.07), 5));
  }
  // Westinghouse pump, front right of the running plate, and a sandbox on the left
  const px = tankFront + 0.25;
  g.add(cylY(0.2, 0.55, M.black(), px, foot, 1.08, 14));
  g.add(cylY(0.16, 0.5, M.black(), px, foot + 0.55, 1.08, 14));
  g.add(cylY(0.2, 0.06, M.black(), px, foot + 1.05, 1.08, 14));
  g.add(cylX(0.03, tankFront - cabFront, M.steel(), (tankFront + cabFront) / 2, foot + 0.9, 1.0, 6));
  g.add(box(0.45, 0.4, 0.35, body, px, foot + 0.2, -1.05));
  g.add(box(0.47, 0.05, 0.37, body, px, foot + 0.42, -1.05));
  // smokebox front ring of rivets
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    g.add(meshAt(rivetGeo, M.black(), boilerFront + 0.05, by + Math.sin(a) * R * 0.95, Math.cos(a) * R * 0.95));
  }
  // timber buffer beams with bolt heads; screw couplings
  for (const [xe, d] of [[front, 1], [rear, -1]]) {
    for (const z of [-1.1, -0.4, 0.4, 1.1]) g.add(meshAt(rivetGeo, M.steel(), xe + d * 0.005, 1.05 + (z > 0 ? 0.12 : -0.12), z));
    g.add(box(0.3, 0.1, 0.1, M.steel(), xe + d * 0.2, 0.92, 0));
    g.add(box(0.2, 0.05, 0.05, M.steel(), xe + d * 0.36, 0.88, 0.04));
  }
  // coal: loose lumps heaped in the bunker
  const lump = new THREE.DodecahedronGeometry(0.12, 0);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const bw = cabRear - rear - 0.5;
  for (let i = 0; i < 46; i++) {
    const lx = (cabRear + rear) / 2 + 0.1 + (rnd() - 0.5) * bw;
    const lz = (rnd() - 0.5) * 2.1;
    const m = meshAt(lump, M.coal(), lx, foot + 1.66 + rnd() * 0.12 - Math.abs(lz) * 0.06, lz);
    m.rotation.set(rnd() * 3, rnd() * 3, 0);
    m.scale.setScalar(0.7 + rnd() * 0.7);
    g.add(m);
  }
  // cab interior (seen through the open back): backhead, firebox door, gauges, regulator, floor
  const bx = cabFront - 0.1;
  const plate = mat(0x2a2a2a, { rough: 0.6, metal: 0.3 });
  g.add(box(0.06, cabTop - foot - 0.3, 1.8, plate, bx, (cabTop + foot) / 2 - 0.1, 0));
  g.add(box(0.05, 0.42, 0.55, M.black(), bx - 0.05, foot + 0.75, 0));
  g.add(box(0.03, 0.46, 0.06, M.brass(), bx - 0.08, foot + 0.75, 0.3));
  g.add(cylX(0.1, 0.04, M.brass(), bx - 0.05, cabTop - 0.55, 0.38, 14));
  g.add(cylX(0.1, 0.04, M.brass(), bx - 0.05, cabTop - 0.55, -0.38, 14));
  for (const z of [0.6, -0.6]) {
    g.add(cylY(0.035, 0.38, M.glass(), bx - 0.07, foot + 1.15, z, 8));
    g.add(cylY(0.05, 0.04, M.brass(), bx - 0.07, foot + 1.13, z, 8));
    g.add(cylY(0.05, 0.04, M.brass(), bx - 0.07, foot + 1.53, z, 8));
  }
  g.add(box(0.05, 0.05, 0.7, M.rod(), bx - 0.12, cabTop - 0.9, 0.1));
  g.add(box(0.06, 0.9, 0.06, M.rod(), cabFront - 0.6, foot + 0.45, -0.95));
  g.add(box(cabFront - cabRear - 0.1, 0.03, 2.6, mat(0x6b4a2e, { rough: 0.85 }), (cabFront + cabRear) / 2, foot + 0.06, 0));
  for (const z of [0.95, -0.95]) g.add(box(0.4, 0.06, 0.35, mat(0x6b4a2e, { rough: 0.85 }), cabRear + 0.4, foot + 0.75, z));
  // brass spectacle rims on the cab front
  for (const s of [1, -1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.035, 6, 20), M.brass());
    ring.rotation.y = Math.PI / 2;
    ring.position.set(cabFront + 0.06, cabTop - 0.6, s * 0.95);
    g.add(ring);
  }
}
