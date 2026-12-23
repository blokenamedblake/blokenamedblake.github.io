// Allan's Railway v3 – trees, grass, rolling ground and water.
// Everything is instanced in map squares, so the parts you cannot see are not drawn.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const R = rng(1804);
const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------- see-through scenery: anything between the camera and the followed engine fades ----------
export const FOCUS = { pos: { value: new THREE.Vector3() }, on: { value: 0 }, size: { value: 9 } };
const FADE_V = '\nvarying vec3 vFadeP;';
const FADE_F = `
varying vec3 vFadeP; uniform vec3 uFocus; uniform float uFocusOn; uniform float uFocusR;
void fadeForEngine(){
  if (uFocusOn < 0.01) return;
  vec3 ax = uFocus - cameraPosition; float L = length(ax); ax /= L;
  vec3 p = vFadeP - cameraPosition; float t = dot(p, ax);
  if (t > L - 5.0 || t < 0.0) return;
  float d = length(p - ax * t) / (uFocusR * (0.35 + 0.65 * t / L));
  float keep = smoothstep(0.75, 1.35, d) + (1.0 - uFocusOn);
  float n = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  if (n > keep) discard;
}`;
// adds the fade to a material, on top of any other shader change it already has
export function seeThrough(m, extra, crown) {
  const prev = extra || m.onBeforeCompile;
  const key = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
  m.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.uniforms.uFocus = FOCUS.pos;
    sh.uniforms.uFocusOn = FOCUS.on;
    sh.uniforms.uFocusR = FOCUS.size;
    if (crown) { // a tree goes as a whole, so no stumps are left behind
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
        varying float vKeep; uniform vec3 uFocus; uniform float uFocusOn; uniform float uFocusR;`).replace('#include <project_vertex>', `#include <project_vertex>
        { vec3 c = (modelMatrix * instanceMatrix * vec4(0.0, ${crown[0].toFixed(2)}, 0.0, 1.0)).xyz, f = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 ax = uFocus - cameraPosition; float L = length(ax); ax /= L;
          float t = dot(c - cameraPosition, ax), tf = dot(f - cameraPosition, ax);
          float r = ${crown[1].toFixed(2)} * length(instanceMatrix[0].xyz) + uFocusR * 0.62;
          float d = min(length(c - cameraPosition - ax * clamp(t, 0.0, L)), length(f - cameraPosition - ax * clamp(tf, 0.0, L)) + r * 0.45) / r;
          float near = 1.0 - smoothstep(L - 7.0, L + 1.0, t);
          vKeep = 1.0 - near * uFocusOn * (1.0 - smoothstep(0.9, 1.15, d));
          if (vKeep < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); } // quite gone: do not draw it at all`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vKeep;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if (vKeep < 0.99 && fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) > vKeep) discard;`);
      return;
    }
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>' + FADE_V).replace(
      '#include <project_vertex>',
      `#include <project_vertex>
      { vec4 fw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        fw = instanceMatrix * fw;
      #endif
        vFadeP = (modelMatrix * fw).xyz; }`,
    );
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>' + FADE_F).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n  fadeForEngine();');
  };
  m.customProgramCacheKey = () => 'fade3' + key + (extra ? extra.name : '') + (crown || '');
  return m;
}

// ---------- cut-out textures without dark fringes ----------
// A canvas stores clear pixels as black, and black bleeds into the edges when the picture shrinks.
// v2's trees went dark and speckled that way. Here the clear pixels keep the leaf colour.
function cutout(size, paint, fill) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d', { willReadFrequently: true });
  paint(g, size);
  const im = g.getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4, o = ((size - 1 - y) * size + x) * 4, a = im[i + 3] / 255;
      for (let k = 0; k < 3; k++) out[o + k] = im[i + k] * a + fill[k] * (1 - a);
      out[o + 3] = im[i + 3];
    }
  const t = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
// leaves keep the same cover when far away, and are lit like a round crown, not like flat cards
function leafShader(sh) {
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 tx = vMapUv * vec2(textureSize(map, 0)); float lod = max(0.0, 0.5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx)))));
        diffuseColor.a = min(1.0, diffuseColor.a * (1.0 + lod * 0.32)); }`)
    .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize(vNormal); nonPerturbedNormal = normal;');
}
const leafMat = (map, opts = {}, crown = null) => seeThrough(new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.42, alphaToCoverage: true, ...opts }), leafShader, crown);

const LEAF = {
  // hanging sprays of narrow gum leaves
  gum: () => cutout(256, (g, s) => {
    for (let k = 0; k < 46; k++) {
      const a = R() * 6.28, r = Math.sqrt(R()) * s * 0.36, x = s / 2 + Math.cos(a) * r, y = s / 2 + Math.sin(a) * r * 0.86;
      for (let i = 0; i < 9; i++) {
        const v = 150 + R() * 100;
        g.fillStyle = `rgb(${v * 0.95},${v},${v * 0.86})`;
        g.beginPath();
        g.ellipse(x + (R() - 0.5) * 26, y + (R() - 0.5) * 22, 2.1 + R() * 1.6, 8 + R() * 7, (R() - 0.5) * 1.5, 0, 6.28);
        g.fill();
      }
    }
  }, [176, 182, 156]),
  // small grey leaves (saltbush): no green in the paint, so the plant colour stays true
  grey: () => cutout(256, (g, s) => {
    for (let i = 0; i < 620; i++) {
      const a = R() * 6.28, r = Math.sqrt(R()) * s * 0.44, v = 120 + R() * 125;
      g.fillStyle = `rgb(${v},${v},${v * 0.95})`;
      g.beginPath();
      g.ellipse(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r, 2 + R() * 2.4, 4 + R() * 4, R() * 3, 0, 6.28);
      g.fill();
    }
  }, [170, 170, 160]),
  // small round leaves in dense pads (rainforest)
  dense: () => cutout(256, (g, s) => {
    for (let i = 0; i < 900; i++) {
      const a = R() * 6.28, r = Math.sqrt(R()) * s * 0.44, v = 130 + R() * 115;
      g.fillStyle = `rgb(${v * 0.86},${v},${v * 0.7})`;
      g.beginPath();
      g.ellipse(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r, 3 + R() * 3.5, 4.5 + R() * 4, R() * 3, 0, 6.28);
      g.fill();
    }
  }, [160, 184, 130]),
};

// ---------- trees ----------
const UP = new THREE.Vector3(0, 1, 0);
function limb(p0, p1, r0, r1, seg, tint, out) {
  const d = p1.clone().sub(p0);
  p0 = p0.clone().addScaledVector(d.clone().normalize(), -r0 * 0.45); // overlap, so joints do not show
  d.copy(p1).sub(p0);
  const len = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1, true).translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize())).translate(p0.x, p0.y, p0.z);
  const n = g.attributes.position.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    // smooth white bark with darker, peeling strips near the foot
    const k = tint * lerp(0.62, 1, smooth(0, 5, g.attributes.position.getY(i))) * (0.9 + R() * 0.14);
    col.set([k, k * 0.985, k * 0.955], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.push(g);
}
const KINDS = {
  // open-crowned gum, leaves in separate clouds at the ends of the limbs
  gum: { leaf: 'gum', fork: 0.38, limbs: 7, reach: 0.34, rise: 0.66, clump: 0.15, cards: 9, flat: 0.8, r: 0.036 },
  // mountain ash: a very tall clean trunk, small high crown
  ash: { leaf: 'gum', fork: 0.52, limbs: 8, reach: 0.17, rise: 0.46, clump: 0.115, cards: 8, flat: 0.95, r: 0.026 },
  // mulga: low and wide, several stems
  mulga: { leaf: 'gum', fork: 0.16, limbs: 6, reach: 0.52, rise: 0.68, clump: 0.24, cards: 8, flat: 0.62, r: 0.04 },
  // myrtle and sassafras: dark, full crown nearly to the ground
  myrtle: { leaf: 'dense', fork: 0.22, limbs: 9, reach: 0.27, rise: 0.66, clump: 0.17, cards: 9, flat: 0.95, r: 0.034 },
};
function growTree(kind, H) {
  const K = KINDS[kind], wood = [], leaves = [];
  const top = new THREE.Vector3((R() - 0.5) * H * 0.1, H * K.fork, (R() - 0.5) * H * 0.1);
  const r = H * K.r;
  const mid = top.clone().multiplyScalar(0.5).add(new THREE.Vector3((R() - 0.5) * H * 0.04, 0, (R() - 0.5) * H * 0.04));
  const base = new THREE.Vector3(0, -0.6, 0);
  limb(base, mid, r * 1.35, r, 8, 1, wood);
  limb(mid, top, r, r * 0.82, 7, 1, wood);
  const crown = new THREE.Vector3(top.x, H * (K.fork + 1) * 0.5, top.z);
  const ends = [];
  const lead = new THREE.Vector3(top.x + (R() - 0.5) * H * 0.1, H * 0.93, top.z + (R() - 0.5) * H * 0.1);
  limb(top, lead, r * 0.75, r * 0.2, 5, 0.96, wood);
  ends.push(lead);
  for (let i = 0; i < K.limbs; i++) {
    const a = (i / K.limbs) * 6.28 + R() * 0.7, t = R();
    const from = top.clone().lerp(lead, t * 0.62);
    const reach = H * K.reach * (0.65 + R() * 0.55) * (1 - t * 0.35);
    const to = new THREE.Vector3(from.x + Math.cos(a) * reach, Math.min(H * 0.97, from.y + H * K.rise * (0.3 + R() * 0.5) * (1 - t * 0.5)), from.z + Math.sin(a) * reach);
    const elbow = from.clone().lerp(to, 0.5);
    elbow.y -= H * 0.035;
    limb(from, elbow, r * 0.55, r * 0.36, 5, 0.97, wood);
    limb(elbow, to, r * 0.36, r * 0.12, 4, 0.94, wood);
    ends.push(to);
    if (R() < 0.7) ends.push(elbow.clone().lerp(to, 0.55).add(new THREE.Vector3((R() - 0.5) * H * 0.16, H * 0.07, (R() - 0.5) * H * 0.16)));
  }
  const pos = [], nor = [], uv = [], col = [];
  const q = new THREE.Quaternion(), v = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3();
  for (const e of ends) {
    const cs = H * K.clump * (0.8 + R() * 0.45);
    for (let k = 0; k < K.cards; k++) {
      c.set((R() - 0.5) * 1.5, (R() - 0.5) * 1.15 * K.flat, (R() - 0.5) * 1.5).multiplyScalar(cs).add(e);
      q.setFromEuler(new THREE.Euler((R() - 0.5) * 1.7, R() * 6.28, (R() - 0.5) * 0.9));
      const w = cs * (0.85 + R() * 0.4);
      const P = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([x, y]) => v.set(x, y * 0.85, 0).applyQuaternion(q).add(c).clone());
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const p = P[i];
        pos.push(p.x, p.y, p.z);
        // light it as a rounded clump inside a rounded crown
        n.copy(p).sub(e).normalize().multiplyScalar(0.75).add(v.copy(p).sub(crown).normalize().multiplyScalar(0.6));
        n.y += 0.55;
        n.normalize();
        nor.push(n.x, n.y, n.z);
        uv.push(i === 0 || i === 3 ? 0 : 1, i < 2 ? 0 : 1);
        // darker underneath and in the middle, where less light gets in
        const o = 0.5 + 0.34 * smooth(-1.1, 1.1, (p.y - e.y) / cs) + 0.24 * smooth(-0.5, 0.5, (p.y - crown.y) / (H * 0.5));
        col.push(o, o, o * 0.94);
      }
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  lg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  lg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return { wood: mergeGeometries(wood), leaves: lg };
}

// puts instances into map squares, one mesh per square, so off-screen squares cost nothing
export function scatter(parent, geo, material, items, { nx = 4, nz = 3, hx = 360, hz = 225, cast = true, receive = true } = {}) {
  const cells = new Map();
  for (const it of items) {
    const cx = Math.min(nx - 1, Math.max(0, Math.floor(((it.x + hx) / (2 * hx)) * nx)));
    const cz = Math.min(nz - 1, Math.max(0, Math.floor(((it.z + hz) / (2 * hz)) * nz)));
    const k = cx + cz * nx;
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(it);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), e = new THREE.Euler();
  for (const list of cells.values()) {
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach((it, i) => {
      q.setFromEuler(e.set(it.rx || 0, it.ry || 0, it.rz || 0));
      im.setMatrixAt(i, m.compose(p.set(it.x, it.y || 0, it.z), q, Array.isArray(it.k) ? s.set(...it.k) : s.setScalar(it.k ?? 1)));
      if (it.c) im.setColorAt(i, it.c);
    });
    im.castShadow = cast;
    im.receiveShadow = receive;
    im.computeBoundingSphere();
    parent.add(im);
  }
}

export function plantTrees(parent, T, spots) {
  const TT = T.trees, kind = TT.kind || 'gum', V = 4;
  const crown = [TT.height * 0.66, TT.height * 0.34];
  const bark = seeThrough(new THREE.MeshLambertMaterial({ color: TT.trunk, vertexColors: true }), null, crown);
  const leaf = leafMat(LEAF[KINDS[kind].leaf](), {}, crown);
  const vars = Array.from({ length: V }, () => growTree(kind, TT.height));
  const greens = TT.greens.map((c) => new THREE.Color(c));
  const by = vars.map(() => []);
  for (const [x, z, k, y] of spots) {
    const c = greens[Math.floor(R() * greens.length)].clone().offsetHSL((R() - 0.5) * 0.03, (R() - 0.5) * 0.08, (R() - 0.5) * 0.05).multiplyScalar(TT.bright ?? 1.75);
    by[Math.floor(R() * V)].push({ x, y, z, ry: R() * 6.28, rx: (R() - 0.5) * 0.07, rz: (R() - 0.5) * 0.07, k: [k, k * (0.9 + R() * 0.25), k], c });
  }
  const white = new THREE.Color(1, 1, 1);
  vars.forEach((v, i) => {
    scatter(parent, v.leaves, leaf, by[i], { nx: 5, nz: 3 });
    scatter(parent, v.wood, bark, by[i].map((t) => ({ ...t, c: white })), { nx: 5, nz: 3 });
  });
}

// ---------- low scrub made of leaf cards (saltbush, blackberry, tea-tree) ----------
export function plantScrub(parent, spots, cols, leaf = 'dense', bright = leaf === 'grey' ? 1.25 : 1.7) {
  const pos = [], nor = [], uv = [], col = [];
  const q = new THREE.Quaternion(), v = new THREE.Vector3();
  for (let k = 0; k < 9; k++) {
    const c = new THREE.Vector3((R() - 0.5) * 0.9, 0.45 + (R() - 0.5) * 0.35, (R() - 0.5) * 0.9);
    q.setFromEuler(new THREE.Euler((R() - 0.5) * 1.6, R() * 6.28, (R() - 0.5) * 0.8));
    const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => v.set(x * 0.72, y * 0.55, 0).applyQuaternion(q).add(c).clone());
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const p = P[i], n = p.clone().setY(p.y + 0.4).normalize(), o = 0.55 + 0.45 * smooth(0, 0.9, p.y);
      pos.push(p.x, Math.max(-0.05, p.y), p.z);
      nor.push(n.x, n.y, n.z);
      uv.push(i === 0 || i === 3 ? 0 : 1, i < 2 ? 0 : 1);
      col.push(o, o, o);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const C = cols.map((c) => new THREE.Color(c).multiplyScalar(bright));
  scatter(parent, g, leafMat(LEAF[leaf]()), spots.map(([x, y, z, k]) => ({ x, y, z, k: [k * 1.25, k, k * 1.15], ry: R() * 6.28, c: C[Math.floor(R() * C.length)] })), { nx: 5, nz: 3 });
}

// ---------- static grass: cards tinted with the ground colour beneath them ----------
export function plantGrass(parent, spots, { tall = false } = {}) {
  const map = cutout(128, (g, s) => {
    for (let i = 0; i < 44; i++) {
      const x = s * (0.12 + 0.76 * R()), h = s * (tall ? 0.25 + 0.72 * R() ** 1.6 : 0.4 + R() * 0.55), lean = (R() - 0.5) * s * 0.36, v = 165 + R() * 85;
      g.strokeStyle = `rgb(${v},${v * 0.98},${v * 0.86})`;
      g.lineWidth = tall ? 3.2 : 2.6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, s + 2);
      g.quadraticCurveTo(x + lean * 0.2, s - h * 0.6, x + lean, s - h);
      g.stroke();
    }
  }, [205, 201, 178]);
  const pos = [], nor = [], uv = [], col = [];
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI + 0.2, c = Math.cos(a), s = Math.sin(a);
    for (const [x, y, u, w] of [[-1, 0, 0, 0], [1, 0, 1, 0], [1, 1, 1, 1], [-1, 0, 0, 0], [1, 1, 1, 1], [-1, 1, 0, 1]]) {
      pos.push(x * c, y - 0.04, x * s);
      nor.push(0, 1, 0);
      uv.push(u, w);
      const o = y ? 1.16 : 0.92;
      col.push(o, o, o);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = leafMat(map, { alphaTest: 0.35 });
  scatter(parent, g, m, spots.map((p) => ({ x: p.x, y: p.y, z: p.z, k: [p.w, p.h, p.w], ry: R() * 6.28, c: p.c })), { nx: 6, nz: 4, cast: false });
}

// ---------- ground: painted colours, with fibres and earth added close up ----------
export function groundMaterial(map, dusty) {
  const s = 512, c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, s, s);
  const wrap = (fn, x, y) => { for (const dx of [0, -s, s]) for (const dy of [0, -s, s]) if (x + dx > -30 && x + dx < s + 30 && y + dy > -30 && y + dy < s + 30) fn(x + dx, y + dy); };
  for (let i = 0; i < 260; i++) {
    const v = R() < 0.5 ? 70 : 185, r = 10 + R() * 22;
    wrap((x, y) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${v},${v},${v},.2)`);
      gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }, R() * s, R() * s);
  }
  for (let i = 0; i < (dusty ? 5200 : 15000); i++) {
    const v = 60 + R() * 150, a = R() * 6.28, l = dusty ? 1.2 : 3 + R() * 5;
    g.strokeStyle = g.fillStyle = `rgba(${v},${v},${v},.55)`;
    g.lineWidth = 1 + R() * 0.8;
    wrap((x, y) => {
      g.beginPath();
      if (dusty) { g.arc(x, y, 0.8 + R() * 1.6, 0, 6.28); g.fill(); }
      else { g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    }, R() * s, R() * s);
  }
  const d = new THREE.CanvasTexture(c);
  d.wrapS = d.wrapT = THREE.RepeatWrapping;
  d.anisotropy = 8;
  const m = new THREE.MeshLambertMaterial({ map });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uDet = { value: d };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vGp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGp = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDet; varying vec3 vGp;').replace('#include <map_fragment>', `#include <map_fragment>
      { float fine = texture2D(uDet, vGp.xz * 0.045).r, mid = texture2D(uDet, vGp.zx * 0.0131 + 0.37).r, wide = texture2D(uDet, vGp.xz * 0.0031).r;
        diffuseColor.rgb *= (0.42 + fine * 1.16) * (0.72 + mid * 0.56);
        diffuseColor.rgb *= mix(vec3(1.07, 0.99, 0.86), vec3(0.93, 1.03, 0.98), smoothstep(0.42, 0.58, wide)); }`);
  };
  m.customProgramCacheKey = () => 'ground3';
  return m;
}

// ---------- water: ripples, a dark deep middle and a soft edge ----------
export function waterMesh(outline, y, colour, animate) {
  const s = 128, h = new Float32Array(s * s);
  const w = Array.from({ length: 14 }, () => [Math.round((R() - 0.5) * 14), Math.round((R() - 0.5) * 14), R() * 6.28, 0.4 + R()]);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) for (const [a, b, ph, k] of w) h[j * s + i] += k * Math.sin(((i * a + j * b) / s) * 6.2832 + ph);
  const px = new Uint8Array(s * s * 4);
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) {
      const dx = h[j * s + ((i + 1) % s)] - h[j * s + ((i + s - 1) % s)], dz = h[((j + 1) % s) * s + i] - h[((j + s - 1) % s) * s + i];
      const n = new THREE.Vector3(-dx * 0.16, -dz * 0.16, 1).normalize();
      px.set([n.x * 127 + 128, n.y * 127 + 128, n.z * 127 + 128, 255], (j * s + i) * 4);
    }
  const nt = new THREE.DataTexture(px, s, s);
  nt.wrapS = nt.wrapT = THREE.RepeatWrapping;
  nt.generateMipmaps = true;
  nt.minFilter = THREE.LinearMipmapLinearFilter;
  nt.magFilter = THREE.LinearFilter;
  nt.repeat.set(0.055, 0.055);
  nt.needsUpdate = true;
  const cx = outline.reduce((a, p) => a + p[0], 0) / outline.length, cz = outline.reduce((a, p) => a + p[1], 0) / outline.length;
  const pos = [cx, y, cz], uv = [cx, cz], col = [0.5, 0.55, 0.6], idx = [];
  const rings = [0.55, 0.85, 1.04], tint = [[0.6, 0.66, 0.68], [0.95, 1, 0.92], [1.5, 1.35, 1.0]], n = outline.length;
  rings.forEach((k, r) => outline.forEach(([x, z]) => {
    pos.push(cx + (x - cx) * k, y, cz + (z - cz) * k);
    uv.push(cx + (x - cx) * k, cz + (z - cz) * k);
    col.push(...tint[r]);
  }));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    idx.push(0, 1 + j, 1 + i);
    for (let r = 0; r < 2; r++) idx.push(1 + r * n + i, 1 + r * n + j, 1 + (r + 1) * n + i, 1 + r * n + j, 1 + (r + 1) * n + j, 1 + (r + 1) * n + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ color: colour, vertexColors: true, roughness: 0.09, metalness: 0.35, normalMap: nt, normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 2.6, side: THREE.DoubleSide });
  animate.push((dt) => {
    nt.offset.x += dt * 0.008;
    nt.offset.y += dt * 0.005;
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  return mesh;
}
