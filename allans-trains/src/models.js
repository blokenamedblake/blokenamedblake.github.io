// Procedural HO-scale models. Everything is built in REAL metres inside a group,
// then the group is scaled by S (1:87, in centimetres) so 1 world unit = 1 cm of model.
import * as THREE from 'three';
import { LIVERY } from './roster.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HIFI, applyHiFi, applyBodies } from './hifi.js';
import { weatherVehicle, steamDetail, dieselDetail, chimney, dome, detailedWheelset, couplingRod, detail1076 } from './detail.js';

export const S = 100 / 87; // cm of model per real metre
export const GAUGE = 1.435; // real metres

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.rough ?? 0.62,
    metalness: opts.metal ?? 0.08,
    map: opts.map || null,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
    transparent: !!opts.transparent,
    side: opts.side ?? THREE.FrontSide,
  });
  matCache.set(key, m);
  return m;
}
export const M = {
  black: () => mat(0x1a1a1c, { rough: 0.7 }),
  steel: () => mat(0x8a8d90, { rough: 0.35, metal: 0.7 }),
  rod: () => mat(0xb9bcc0, { rough: 0.25, metal: 0.85 }),
  brass: () => mat(LIVERY.brass, { rough: 0.3, metal: 0.85 }),
  glass: () => mat(0x1b2530, { rough: 0.1, metal: 0.3 }),
  bufferRed: () => mat(0xa8261c, { rough: 0.55 }),
  coal: () => mat(0x111111, { rough: 0.95 }),
  lamp: () => mat(0xfff2c0, { emissive: 0xfff2c0, emissiveIntensity: 1.4 }),
  tail: () => mat(0xff2a1a, { emissive: 0xff2a1a, emissiveIntensity: 1.2 }),
  bogie: () => mat(0x222222, { rough: 0.8 }),
};

function shadow(m) {
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
export function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = shadow(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material));
  m.position.set(x, y, z);
  return m;
}
// cylinder along the X axis
export function cylX(r, len, material, x = 0, y = 0, z = 0, seg = 20) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.rotateZ(Math.PI / 2);
  const m = shadow(new THREE.Mesh(g, material));
  m.position.set(x, y, z);
  return m;
}
// cylinder upright (Y axis)
export function cylY(r, h, material, x = 0, y = 0, z = 0, seg = 16, rTop) {
  const m = shadow(new THREE.Mesh(new THREE.CylinderGeometry(rTop ?? r, r, h, seg), material));
  m.position.set(x, y + h / 2, z);
  return m;
}

// ---------- textures ----------
const texCache = new Map();
function spokeTexture(color, spokes = 14) {
  const key = 'spoke' + color + spokes;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const col = '#' + new THREE.Color(color).getHexString();
  g.fillStyle = '#0c0c0c';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = col;
  g.lineWidth = 7;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    g.beginPath();
    g.moveTo(64, 64);
    g.lineTo(64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58);
    g.stroke();
  }
  g.lineWidth = 9;
  g.beginPath();
  g.arc(64, 64, 56, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = col;
  g.beginPath();
  g.arc(64, 64, 14, 0, Math.PI * 2);
  g.fill();
  // counterweight
  g.beginPath();
  g.arc(64, 64, 52, 0.4, 1.6);
  g.lineTo(64, 64);
  g.fill();
  g.fillStyle = '#ddd';
  g.beginPath();
  g.arc(64, 64, 4, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

export function textTexture(text, { w = 256, h = 64, bg = '#c9a24a', fg = '#1a1a1a', font = 'bold 44px Georgia', border = null, radius = 8 } = {}) {
  const key = [text, w, h, bg, fg, font, border].join('|');
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (bg) {
    g.fillStyle = bg;
    roundRect(g, 0, 0, w, h, radius);
    g.fill();
  }
  if (border) {
    g.strokeStyle = border;
    g.lineWidth = 4;
    roundRect(g, 4, 4, w - 8, h - 8, radius);
    g.stroke();
  }
  g.fillStyle = fg;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
function plateOval(x, cx, cy, rx, ry) {
  x.save();
  x.beginPath();
  x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  x.fillStyle = '#b8913e';
  x.fill();
  x.beginPath();
  x.ellipse(cx, cy, rx - 9, ry - 8, 0, 0, Math.PI * 2);
  x.fillStyle = '#2f5a3e';
  x.fill();
  x.fillStyle = '#e2c27a';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = 'bold 21px Arial';
  x.fillText('VULCAN FOUNDRY', cx, cy - 31);
  x.font = 'bold 16px Arial';
  x.fillText('LIMITED ENGINEERS', cx, cy - 11);
  x.font = 'bold 19px Arial';
  x.fillText('No 995  1884', cx, cy + 9);
  x.font = 'bold 14px Arial';
  x.fillText('NEWTON-LE-WILLOWS', cx, cy + 28);
  x.fillText('LANCASHIRE', cx, cy + 44);
  x.restore();
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// a flat decal on both sides of a vehicle (z = ±zOff), facing outwards
function sideDecals(group, tex, w, h, x, y, zOff) {
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.4, metalness: 0.2 });
  for (const s of [1, -1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    p.position.set(x, y, zOff * s);
    if (s < 0) p.rotation.y = Math.PI;
    group.add(p);
  }
}

// ---------- running gear ----------
function wheelset(group, vehicle, x, dia, color = 0x1a1a1a, spokes = 0) {
  const r = dia / 2;
  const side = mat(0x2a2a2a, { rough: 0.5, metal: 0.5 });
  const cap = spokes ? mat(0xffffff, { map: spokeTexture(color, spokes), rough: 0.6 }) : mat(color, { rough: 0.6 });
  const g = new THREE.CylinderGeometry(r, r, 0.14, spokes ? 24 : 14);
  g.rotateX(Math.PI / 2);
  const holder = new THREE.Group();
  // plain disc wheels look the same when turning, so they can be merged (fewer draw calls)
  holder.userData.dynamic = !!spokes;
  holder.position.set(x, r, 0);
  for (const s of [1, -1]) {
    const w = shadow(new THREE.Mesh(g, spokes ? [side, cap, cap] : cap));
    w.position.z = s * (GAUGE / 2 + 0.07);
    holder.add(w);
  }
  const axle = cylX(0.08, GAUGE, M.steel());
  axle.rotation.y = Math.PI / 2;
  holder.add(axle);
  group.add(holder);
  if (spokes) vehicle.wheels.push({ mesh: holder, r });
  return holder;
}

function bogie(group, vehicle, x, axles = 2, dia = 0.95, wheelbase = 2.4) {
  const frame = box(wheelbase + dia * 0.9, 0.45, 2.3, M.bogie(), x, dia / 2 + 0.05, 0);
  group.add(frame);
  for (let i = 0; i < axles; i++) {
    const ax = x - wheelbase / 2 + (axles === 1 ? wheelbase / 2 : (i * wheelbase) / (axles - 1));
    wheelset(group, vehicle, ax, dia);
  }
}

function buffers(group, xEnd, y, dir) {
  group.add(box(0.25, 0.45, 2.7, M.bufferRed(), xEnd - dir * 0.12, y, 0));
  for (const z of [0.85, -0.85]) {
    group.add(cylX(0.1, 0.45, M.steel(), xEnd + dir * 0.18, y, z, 10));
    group.add(cylX(0.22, 0.06, M.steel(), xEnd + dir * 0.42, y, z, 14));
  }
  group.add(box(0.4, 0.25, 0.3, M.black(), xEnd + dir * 0.2, y - 0.25, 0));
}
function coupler(group, xEnd, dir) {
  group.add(box(0.6, 0.22, 0.3, M.black(), xEnd + dir * 0.1, 0.85, 0));
}

function newVehicle(lengthM, pivotM) {
  const group = new THREE.Group();
  const inner = new THREE.Group();
  inner.scale.setScalar(S);
  group.add(inner);
  return {
    group,
    inner,
    lengthM,
    length: lengthM * S,
    pivot: pivotM * S,
    wheels: [],
    rods: [],
    chimneys: [],
    cabEye: null,
    lights: [],
    isLoco: false,
  };
}

// valve gear: coupling rods + main rod + piston rod, animated by wheel angle
function valveGear(g, v, xs, D, cylX0, sideZ) {
  const r = D * 0.2;
  const y0 = D / 2;
  const span = xs[xs.length - 1] - xs[0];
  for (const s of [1, -1]) {
    const z = s * (sideZ);
    const coupling = v.detailed ? couplingRod(span, xs.map((x) => x - xs[0] - span / 2)) : box(span, 0.13, 0.06, M.rod(), 0, 0, z);
    g.add(coupling);
    if (v.detailed) {
      coupling.userData.dynamic = true;
      v.rods.push({
        phase: s > 0 ? 0 : Math.PI / 2,
        update(theta) {
          const a = theta + this.phase;
          coupling.position.set(xs[0] + span / 2 + Math.cos(a) * r, y0 + Math.sin(a) * r, z);
        },
      });
      continue;
    }
    const main = box(1, 0.15, 0.06, M.rod(), 0, 0, z + s * 0.07);
    g.add(main);
    const piston = box(1, 0.07, 0.07, M.rod(), 0, 0, z + s * 0.07);
    g.add(piston);
    const cross = box(0.35, 0.28, 0.1, M.steel(), 0, 0, z + s * 0.07);
    g.add(cross);
    for (const m of [coupling, main, piston, cross]) m.userData.dynamic = true;
    v.rods.push({
      phase: s > 0 ? 0 : Math.PI / 2,
      update(theta) {
        const a = theta + this.phase;
        const cx = Math.cos(a) * r, cy = Math.sin(a) * r;
        coupling.position.set(xs[0] + span / 2 + cx, y0 + cy, z);
        // main rod from crank pin on the 2nd (or main) driver to the crosshead
        const mainX = xs[Math.min(1, xs.length - 1)];
        const px = mainX + cx, py = y0 + cy;
        const L = Math.abs(cylX0 - mainX) - 0.6;
        const dirSign = Math.sign(cylX0 - mainX);
        const hx = px + dirSign * Math.sqrt(Math.max(0.01, L * L - (py - y0) ** 2));
        main.scale.x = L;
        main.position.set((px + hx) / 2, (py + y0) / 2, z + s * 0.07);
        main.rotation.z = Math.atan2(py - y0, px - hx) + (dirSign > 0 ? Math.PI : 0);
        cross.position.set(hx, y0, z + s * 0.07);
        const pl = Math.abs(cylX0 - hx);
        piston.scale.x = pl;
        piston.position.set((cylX0 + hx) / 2, y0, z + s * 0.07);
      },
    });
  }
}

// ---------- STEAM ----------
function steamEngineBody(e, lengthM, opts) {
  const v = newVehicle(lengthM, lengthM * 0.3);
  v.isLoco = true;
  v.detailed = e.id === 'x10-1076';
  const g = v.inner;
  const c = e.colours;
  const D = e.dims.driver;
  const R = e.dims.boilerR;
  const body = mat(c.body, { rough: 0.45, metal: 0.15 });
  const smoke = mat(c.smokebox ?? 0x1a1a1a, { rough: 0.6 });
  const front = lengthM / 2;
  const rear = -lengthM / 2;
  const foot = Math.max(D + 0.12, 1.3);
  const by = foot + 0.25 + R; // boiler centre
  const cabLen = opts.tank ? 2.0 : 2.5;
  const cabRear = rear + (opts.tank ? 1.4 : 0.2);
  const cabFront = cabRear + cabLen;
  const smokeLen = 1.3;
  const boilerFront = front - 0.9;

  // frames + footplate
  g.add(box(lengthM - 0.4, 0.7, 1.05, M.black(), 0, D / 2 + 0.25, 0));
  g.add(box(lengthM - 0.2, 0.08, 2.8, body, 0, foot, 0));
  // boiler
  g.add(cylX(R, boilerFront - smokeLen - cabFront + 0.2, body, (boilerFront - smokeLen + cabFront) / 2, by, 0));
  // boiler bands
  for (let x = cabFront + 0.8; x < boilerFront - smokeLen - 0.2; x += 1.4) g.add(cylX(R + 0.02, 0.07, M.brass(), x, by, 0));
  // smokebox + door
  g.add(cylX(R * 1.04, smokeLen, smoke, boilerFront - smokeLen / 2, by, 0));
  g.add(cylX(R * 0.85, 0.08, smoke, boilerFront + 0.02, by, 0));
  g.add(cylX(0.08, 0.12, M.steel(), boilerFront + 0.08, by, 0, 8));
  // smokebox saddle
  g.add(box(smokeLen * 0.8, by - foot, 1.2, smoke, boilerFront - smokeLen / 2, (by + foot) / 2, 0));
  // chimney
  const chimH = opts.tank ? 1.15 : 0.55;
  const chX = boilerFront - smokeLen / 2;
  g.add(chimney(chimH, 0.27, smoke, chX, by + R * 0.8, 0));
  v.chimneys.push(new THREE.Vector3(chX, by + R * 0.8 + chimH + 0.1, 0));
  // dome + safety valves
  const domeMat = c.dome === LIVERY.brass ? M.brass() : mat(c.dome ?? c.body, { rough: 0.45 });
  const domeX = (cabFront + boilerFront - smokeLen) / 2 + 0.3;
  const domeH = opts.tank ? 0.62 : 0.45;
  g.add(dome(domeH + 0.42, 0.42, domeMat, domeX, by + R * 0.75, 0));
  g.add(cylY(0.13, 0.35, M.brass(), cabFront + 0.5, by + R * 0.85, 0, 10));
  // headlamp
  const lamp = cylX(0.17, 0.35, M.black(), boilerFront - 0.25, by + R + 0.25, 0, 12);
  g.add(lamp);
  const lens = cylX(0.13, 0.04, M.lamp(), boilerFront - 0.06, by + R + 0.25, 0, 12);
  g.add(lens);
  v.lights.push(lens);
  // firebox
  if (!opts.tank) g.add(box(2.0, by - foot + R * 0.6, 2.0, body, cabFront + 1.0, (foot + by + R * 0.6) / 2, 0));
  // cab
  const cabTop = by + R + 0.55;
  const cab = new THREE.Group();
  cab.add(box(cabLen, cabTop - foot, 0.08, body, 0, (cabTop + foot) / 2, 1.38));
  cab.add(box(cabLen, cabTop - foot, 0.08, body, 0, (cabTop + foot) / 2, -1.38));
  cab.add(box(0.08, cabTop - foot, 2.8, body, cabLen / 2, (cabTop + foot) / 2, 0));
  const roof = box(cabLen + 0.5, 0.1, 3.0, mat(0x222222), 0, cabTop + 0.05, 0);
  cab.add(roof);
  // windows
  for (const s of [1, -1]) {
    if (!opts.tank) cab.add(box(0.9, 0.8, 0.02, M.glass(), -0.2, cabTop - 0.75, s * 1.43));
    if (opts.tank) {
      const sp = cylX(0.27, 0.03, M.glass(), cabLen / 2 + 0.05, cabTop - 0.6, s * 0.95, 18);
      cab.add(sp);
    } else cab.add(box(0.03, 0.5, 0.55, M.glass(), cabLen / 2 + 0.05, cabTop - 0.6, s * 0.95));
  }
  cab.position.x = cabRear + cabLen / 2;
  g.add(cab);
  v.cabEye = new THREE.Vector3(cabRear + cabLen / 2, cabTop - 0.5, 0.9);
  v.cabLean = cabLen * 0.62; // the driver leans right out past the front of the cab
  // lining
  if (c.lining) {
    const lm = mat(c.lining, { rough: 0.5 });
    for (const s of [1, -1]) g.add(box(lengthM - 0.4, 0.05, 0.02, lm, 0, foot - 0.12, s * 1.41));
  }
  // cylinders
  const cylXpos = front - 1.6;
  const cy = D / 2 + 0.05;
  if (v.detailed) {
    // 1076 has inside cylinders (photos): one block between the frames
    g.add(box(1.0, 0.7, 1.0, smoke, cylXpos + 0.1, cy + 0.35, 0));
  } else
    for (const s of [1, -1]) {
      g.add(cylX(0.36, 1.2, smoke, cylXpos, cy + 0.05, s * 1.1, 14));
      g.add(box(1.0, 0.5, 0.35, smoke, cylXpos, cy + 0.55, s * 1.05));
    }
  // buffers
  buffers(g, front, 1.05, 1);
  if (opts.tank) buffers(g, rear, 1.05, -1);
  else coupler(g, rear, -1);
  // wheels
  const n = e.dims.drivers;
  const spacing = D + 0.18;
  const xs = [];
  const driverMid = opts.tank ? 0 : (cabFront + cylXpos) / 2 - 0.6;
  for (let i = 0; i < n; i++) xs.push(driverMid - ((n - 1) * spacing) / 2 + i * spacing);
  for (const x of xs) {
    if (v.detailed) detailedWheelset(g, v, x, D, 14);
    else wheelset(g, v, x, D, c.wheels ?? 0x1a1a1a, 16);
  }
  const lead = e.dims.leading ?? 0;
  for (let i = 0; i < lead; i++) wheelset(g, v, cylXpos - 0.2 + (lead === 1 ? 0.3 : i * 1.0 - 0.5) + 0.6, 0.9, 0x1a1a1a, 10);
  const trail = e.dims.trailing ?? 0;
  for (let i = 0; i < trail; i++) wheelset(g, v, cabRear + 0.9 - i * 1.0, 1.1, 0x1a1a1a, 12);
  valveGear(g, v, xs, D, cylXpos, GAUGE / 2 + 0.22);
  // number plates
  const numTex = textTexture(e.number, { w: 256, h: 96, bg: '#c9a24a', fg: '#1a1a1a', font: 'bold 64px Georgia', border: '#5c4310' });
  if (!opts.tank) sideDecals(g, numTex, 1.0, 0.38, cabRear + cabLen / 2, foot + 0.9, 1.43);
  // front number on buffer beam
  const fn = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), new THREE.MeshStandardMaterial({ map: textTexture(e.number, { w: 256, h: 84, bg: null, fg: opts.tank ? '#efe6cc' : '#f5e3a0', font: opts.tank ? 'bold 64px Arial' : 'bold 64px Georgia' }), transparent: true }));
  fn.position.set(front + 0.03, 1.05, 0);
  fn.rotation.y = Math.PI / 2;
  g.add(fn);
  v.parts = { by, R, foot, cabRear, cabFront, boilerFront, smokeLen, body, cabTop, front, rear, xs };
  steamDetail(g, e, v.parts, !!opts.tank);
  return v;
}

function tankEngine(e) {
  const L = e.dims.length;
  const v = steamEngineBody(e, L, { tank: true });
  const g = v.inner;
  const { by, R, foot, cabRear, cabFront, boilerFront, smokeLen, body, rear } = v.parts;
  // side tanks
  const tankFront = boilerFront - smokeLen - 0.1;
  const tLen = tankFront - cabFront;
  const tTop = by + R * 0.3;
  for (const s of [1, -1]) g.add(box(tLen, tTop - foot, 0.7, body, cabFront + tLen / 2, (tTop + foot) / 2, s * (R + 0.35)));
  // coal bunker
  g.add(box(cabRear - rear - 0.2, 1.5, 2.6, body, (cabRear + rear) / 2 + 0.1, foot + 0.75, 0));
  g.add(box(cabRear - rear - 0.4, 0.25, 2.3, M.coal(), (cabRear + rear) / 2 + 0.1, foot + 1.55, 0));
  // tank side as on the real 1076 (photos, Aug 2025): black, one red lining line, plain
  // cream numbers painted by Allan, oval green-and-brass Vulcan Foundry plate on the rivet line
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  const bodyHex = '#' + new THREE.Color(e.colours.body).getHexString();
  const lineHex = '#' + new THREE.Color(e.colours.lining ?? 0xb3261e).getHexString();
  x.fillStyle = bodyHex;
  x.fillRect(0, 0, 1024, 512);
  x.strokeStyle = lineHex;
  x.lineWidth = 12;
  roundRect(x, 34, 34, 956, 444, 22);
  x.stroke();
  x.fillStyle = 'rgba(255,255,255,.08)';
  for (let i = 60; i < 1000; i += 34) {
    x.beginPath();
    x.arc(i, 14, 5, 0, Math.PI * 2);
    x.arc(i, 330, 5, 0, Math.PI * 2);
    x.fill();
  }
  x.font = 'bold 230px Arial';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = '#efe6cc';
  x.fillText(e.number, 512, 190);
  if (e.id === 'x10-1076') plateOval(x, 512, 400, 150, 62);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  sideDecals(g, t, tLen * 0.96, (tTop - foot) * 0.92, cabFront + tLen / 2, (tTop + foot) / 2, R + 0.71);
  // red-lined panels on the cab side and bunker side
  const panel = document.createElement('canvas');
  panel.width = 256;
  panel.height = 256;
  const px = panel.getContext('2d');
  px.fillStyle = bodyHex;
  px.fillRect(0, 0, 256, 256);
  px.strokeStyle = lineHex;
  px.lineWidth = 9;
  roundRect(px, 22, 22, 212, 212, 16);
  px.stroke();
  const pt = new THREE.CanvasTexture(panel);
  pt.colorSpace = THREE.SRGBColorSpace;
  const cabLen = cabFront - cabRear;
  sideDecals(g, pt, cabLen * 0.85, 1.0, cabRear + cabLen / 2, foot + 0.6, 1.43);
  sideDecals(g, pt, (cabRear - rear) * 0.8, 1.2, (cabRear + rear) / 2 + 0.1, foot + 0.75, 1.32);
  if (v.detailed && HIFI.scene) applyHiFi(v, e.dims.driver * 0.2);
  else if (v.detailed) detail1076(v, e, v.parts, v.parts.xs);
  return [v];
}

function tender(e, lenM, streamlined) {
  const v = newVehicle(lenM, lenM * 0.3);
  const g = v.inner;
  const c = e.colours;
  const body = mat(c.body, { rough: 0.45, metal: 0.15 });
  const top = 3.6;
  g.add(box(lenM - 0.4, 0.5, 1.2, M.black(), 0, 1.0, 0));
  g.add(box(lenM - 0.3, top - 1.35, 2.85, body, 0, (top + 1.35) / 2, 0));
  if (streamlined) {
    const roof = cylX(1.42, lenM - 0.3, body, 0, top, 0, 24);
    roof.scale.set(1, 0.25, 1);
    g.add(roof);
  } else {
    g.add(box(lenM - 1.2, 0.35, 2.5, M.coal(), 0.3, top + 0.1, 0));
    for (let i = 0; i < 7; i++) {
      const lump = shadow(new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 + Math.random() * 0.2), M.coal()));
      lump.position.set(-lenM / 2 + 1.5 + Math.random() * (lenM - 3), top + 0.25, (Math.random() - 0.5) * 1.8);
      g.add(lump);
    }
  }
  if (c.stripe) for (const s of [1, -1]) g.add(box(lenM - 0.3, 0.12, 0.02, mat(c.stripe), 0, 2.4, s * 1.44));
  if (c.lining) for (const s of [1, -1]) g.add(box(lenM - 0.6, 0.05, 0.02, mat(c.lining), 0, top - 0.25, s * 1.435));
  sideDecals(g, textTexture(e.railway || 'N S W G R', { w: 512, h: 96, bg: null, fg: c.stripe ? '#f2c230' : '#d8b25a', font: 'bold 60px Georgia' }), 2.6, 0.45, 0, 2.9, 1.44);
  const bl = lenM * 0.3;
  bogie(g, v, bl, 2, 0.95, 1.8);
  bogie(g, v, -bl, 2, 0.95, 1.8);
  coupler(g, lenM / 2, 1);
  coupler(g, -lenM / 2, -1);
  return v;
}

function tenderEngine(e, streamlined) {
  const tl = e.dims.tenderLen;
  const el = e.dims.length - tl - 0.4;
  const v = steamEngineBody(e, el, { tank: false });
  if (streamlined) streamlineCasing(v, e);
  return [v, tender(e, tl, streamlined)];
}

function streamlineCasing(v, e) {
  const g = v.inner;
  const { by, R, foot, cabFront, boilerFront, front, body } = v.parts;
  const c = e.colours;
  const len = boilerFront - cabFront + 0.3;
  const cas = cylX(R * 1.22, len, body, cabFront + len / 2 - 0.1, by + 0.1, 0, 28);
  g.add(cas);
  const nose = shadow(new THREE.Mesh(new THREE.SphereGeometry(R * 1.22, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), body));
  nose.rotation.z = -Math.PI / 2;
  nose.scale.set(1, 0.9, 1);
  nose.position.set(boilerFront + 0.15, by + 0.1, 0);
  g.add(nose);
  // valances over the wheels
  for (const s of [1, -1]) {
    g.add(box(front - cabFront - 0.2, 0.9, 0.08, body, (front + cabFront) / 2 - 0.1, foot - 0.25, s * 1.42));
    g.add(box(front - cabFront + 0.8, 0.14, 0.03, mat(c.stripe), (front + cabFront) / 2, foot + 0.15, s * 1.45));
    g.add(box(len, 0.1, 0.03, mat(c.stripe), cabFront + len / 2, by + 0.2, s * (R * 1.22 + 0.01)));
  }
  // whiskers on the nose
  for (const yy of [-0.25, 0.05]) {
    const w = box(0.04, 0.09, 1.6, mat(c.stripe), boilerFront + 0.15 + R * 1.1 * 0.9, by + yy, 0);
    g.add(w);
  }
  v.chimneys[0].set(boilerFront - 0.6, by + R * 1.22 + 0.2, 0);
}

function garratt(e) {
  const c = e.colours;
  const body = mat(c.body, { rough: 0.45, metal: 0.15 });
  const D = e.dims.driver;
  const parts = [];
  const unitLen = 10.6;
  const boilerLen = 12.6;
  function engineUnit(frontTank) {
    const v = newVehicle(unitLen, 3.2);
    v.isLoco = true;
    const g = v.inner;
    g.add(box(unitLen - 0.4, 0.8, 1.05, M.black(), 0, D / 2 + 0.3, 0));
    g.add(box(unitLen - 0.3, 0.08, 2.8, body, 0, D + 0.15, 0));
    const xs = [];
    for (let i = 0; i < 4; i++) xs.push(-2.3 + i * (D + 0.12) - 0.6);
    for (const x of xs) wheelset(g, v, x, D, c.wheels, 16);
    wheelset(g, v, unitLen / 2 - 1.0, 0.85, 0x1a1a1a, 10);
    wheelset(g, v, -unitLen / 2 + 0.8, 0.85, 0x1a1a1a, 10);
    const cylXpos = frontTank ? unitLen / 2 - 1.9 : -unitLen / 2 + 1.9;
    for (const s of [1, -1]) g.add(cylX(0.38, 1.2, M.black(), cylXpos, D / 2 + 0.1, s * 1.1, 14));
    valveGear(g, v, frontTank ? xs : [...xs].reverse(), D, cylXpos, GAUGE / 2 + 0.22);
    const tankTop = 3.7;
    const tLen = unitLen - 2.6;
    const tx = frontTank ? 0.9 : -0.9;
    g.add(box(tLen, tankTop - D - 0.2, 2.6, body, tx, (tankTop + D + 0.2) / 2, 0));
    const roof = cylX(1.3, tLen, body, tx, tankTop, 0, 24);
    roof.scale.set(1, 0.22, 1);
    g.add(roof);
    if (c.lining) for (const s of [1, -1]) g.add(box(tLen - 0.4, 0.05, 0.02, mat(c.lining), tx, tankTop - 0.25, s * 1.31));
    if (!frontTank) g.add(box(tLen - 1, 0.3, 2.2, M.coal(), tx, tankTop + 0.25, 0));
    if (frontTank) {
      const lens = cylX(0.16, 0.05, M.lamp(), unitLen / 2 - 0.3 + 0.2, tankTop + 0.15, 0, 12);
      g.add(cylX(0.2, 0.4, M.black(), unitLen / 2 - 0.4, tankTop + 0.15, 0, 12));
      g.add(lens);
      v.lights.push(lens);
      buffers(g, unitLen / 2, 1.05, 1);
      coupler(g, -unitLen / 2, -1);
    } else {
      buffers(g, -unitLen / 2, 1.05, -1);
      coupler(g, unitLen / 2, 1);
    }
    return v;
  }
  const front = engineUnit(true);
  const mid = newVehicle(boilerLen, boilerLen / 2 - 0.2);
  mid.isLoco = true;
  {
    const g = mid.inner;
    const R = e.dims.boilerR * 1.12;
    const by = 3.05;
    const bL = boilerLen - 3.4;
    g.add(box(boilerLen - 0.4, 0.5, 2.2, M.black(), 0, 1.6, 0));
    // the boiler cradle rests on pivots on both engine units: its running plate and girders
    // run over the inner ends of the units, so the three parts read as one Garratt
    const ov = 1.6;
    const full = boilerLen + 2 * ov;
    g.add(box(full, 0.1, 2.8, body, 0, 1.9, 0));
    for (const s of [1, -1]) {
      g.add(box(full, 0.26, 0.05, body, 0, 1.76, s * 1.4));
      g.add(box(full - 0.6, 0.55, 0.14, M.black(), 0, 1.55, s * 0.85));
      if (c.lining) g.add(box(full - 0.4, 0.05, 0.02, mat(c.lining), 0, 1.76, s * 1.43));
      // handrail along the running plate
      g.add(box(full - 1.0, 0.04, 0.04, M.steel(), 0, 2.85, s * 1.32));
    }
    for (const d of [1, -1]) {
      // pivot casting on the engine unit, and the flexible steam pipe down to its cylinders
      g.add(cylY(0.6, 0.27, M.black(), d * (boilerLen / 2 + ov - 0.8), 1.58, 0, 18));
      g.add(cylY(0.18, 0.35, M.steel(), d * (boilerLen / 2 + ov - 0.8), 1.5, 0, 10));
      g.add(box(ov + 0.6, 0.18, 0.18, M.black(), d * (boilerLen / 2 + ov / 2 - 0.2), 2.05, -0.55));
    }
    g.add(cylX(R, bL - 1.3, body, (boilerLen / 2 - 1.3 - (bL - 1.3) / 2) - 0.1, by, 0, 26));
    g.add(cylX(R * 1.03, 1.4, mat(0x1a1a1a), boilerLen / 2 - 0.75, by, 0, 26));
    g.add(cylY(0.3, 0.5, mat(0x1a1a1a), boilerLen / 2 - 0.75, by + R * 0.85, 0));
    mid.chimneys.push(new THREE.Vector3(boilerLen / 2 - 0.75, by + R + 0.5, 0));
    g.add(cylY(0.45, 0.45, body, 0.5, by + R * 0.8, 0));
    g.add(box(2.2, 1.9, 2.2, body, -boilerLen / 2 + 3.9, by + 0.1, 0));
    const cabLen = 2.6;
    const cx = -boilerLen / 2 + 1.5;
    const cabTop = 4.15;
    g.add(box(cabLen, cabTop - 1.8, 2.9, body, cx, (cabTop + 1.8) / 2, 0));
    g.add(box(cabLen + 0.3, 0.1, 3.05, mat(0x222222), cx, cabTop + 0.05, 0));
    for (const s of [1, -1]) g.add(box(1.0, 0.8, 0.02, M.glass(), cx, cabTop - 0.8, s * 1.46));
    if (c.lining) for (const s of [1, -1]) g.add(box(cabLen - 0.3, 0.05, 0.02, mat(c.lining), cx, 2.2, s * 1.46));
    sideDecals(g, textTexture(e.number, { w: 256, h: 96, bg: '#c9a24a', fg: '#1a1a1a', font: 'bold 64px Georgia', border: '#5c4310' }), 1.0, 0.38, cx, 2.9, 1.47);
    sideDecals(g, textTexture('CITY OF CANBERRA', { w: 512, h: 72, bg: '#1a1a1a', fg: '#e2c05a', font: 'bold 40px Georgia', border: '#c9a24a' }), 2.6, 0.36, 1.0, by - R - 0.05, R + 0.06);
    mid.cabEye = new THREE.Vector3(cx, cabTop - 0.5, 0.9);
    mid.cabLean = 2.4;
    const lamp = cylX(0.12, 0.05, M.lamp(), boilerLen / 2 + 0.05, by + R + 0.1, 0, 10);
    g.add(lamp);
    mid.lights.push(lamp);
  }
  const rear = engineUnit(false);
  front.gapAfter = 0;
  mid.gapAfter = 0;
  parts.push(front, mid, rear);
  return parts;
}

// ---------- DIESEL / ELECTRIC ----------
function dieselBase(e, L) {
  const v = newVehicle(L, L * 0.33);
  v.isLoco = true;
  const g = v.inner;
  const c = e.colours;
  const body = mat(c.body, { rough: 0.45, metal: 0.15 });
  const stripe = mat(c.stripe ?? 0xf2c230, { rough: 0.5 });
  const deck = 1.45;
  g.add(box(L - 0.2, 0.45, 2.85, mat(0x2a2a2a), 0, deck - 0.2, 0));
  // fuel tank
  g.add(box(L * 0.32, 0.8, 2.2, mat(0x2a2a2a), 0, deck - 0.75, 0));
  const axles = e.wheels.startsWith('Bo') ? 2 : 3;
  const tri = e.type === 'electric' && e.number.startsWith('8650');
  const bx = L * 0.33;
  if (tri) {
    for (const x of [-bx, 0, bx]) bogie(g, v, x, 2, 1.0, 2.0);
  } else {
    bogie(g, v, bx, axles, 1.0, axles === 3 ? 3.4 : 2.4);
    bogie(g, v, -bx, axles, 1.0, axles === 3 ? 3.4 : 2.4);
  }
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  // handrails
  for (const s of [1, -1]) g.add(box(L - 1.5, 0.04, 0.04, M.steel(), 0, deck + 0.9, s * 1.38));
  dieselDetail(g, L, deck);
  return { v, g, body, stripe, deck, c };
}

function headlight(v, g, x, y, dir = 1) {
  const l = cylX(0.13, 0.05, M.lamp(), x + dir * 0.02, y, 0, 12);
  g.add(l);
  v.lights.push(l);
  for (const z of [0.6, -0.6]) {
    const m = cylX(0.08, 0.05, dir > 0 ? M.lamp() : M.tail(), x + dir * 0.02, 1.9, z, 10);
    g.add(m);
  }
}

function cab(g, x, len, width, deck, top, body, dir, stripe) {
  g.add(box(len, top - deck, width, body, x, (top + deck) / 2, 0));
  g.add(box(len + 0.1, 0.12, width + 0.1, mat(0x333333), x, top + 0.06, 0));
  for (const s of [1, -1]) g.add(box(len * 0.55, 0.7, 0.02, M.glass(), x, top - 0.6, s * (width / 2 + 0.01)));
  g.add(box(0.02, 0.7, width * 0.8, M.glass(), x + dir * (len / 2 + 0.01), top - 0.6, 0));
  if (stripe) g.add(box(0.03, 0.4, width * 0.95, stripe, x + dir * (len / 2 + 0.02), deck + 0.5, 0));
}

function hoodUnit(e, doubleCab) {
  const L = e.dims.length;
  const { v, g, body, stripe, deck, c } = dieselBase(e, L);
  const hoodTop = 3.55;
  const cabTop = 3.95;
  const cabLen = 2.4;
  const sh = e.dims.shortHood ?? 2.6;
  const front = L / 2 - 0.4;
  const cabX = front - sh - cabLen / 2;
  // short hood
  g.add(box(sh, hoodTop - 0.4 - deck, 1.9, body, front - sh / 2, (hoodTop - 0.4 + deck) / 2, 0));
  g.add(box(0.03, 0.7, 1.9, stripe, front + 0.01, deck + 0.6, 0));
  cab(g, cabX, cabLen, 2.8, deck, cabTop, body, 1, null);
  let longStart = cabX - cabLen / 2;
  let longEnd = -L / 2 + 0.4;
  if (doubleCab) {
    const cab2 = longEnd + sh + cabLen / 2;
    g.add(box(sh, hoodTop - 0.4 - deck, 1.9, body, longEnd + sh / 2, (hoodTop - 0.4 + deck) / 2, 0));
    g.add(box(0.03, 0.7, 1.9, stripe, longEnd - 0.01, deck + 0.6, 0));
    cab(g, cab2, cabLen, 2.8, deck, cabTop, body, -1, null);
    longEnd = cab2 + cabLen / 2;
  }
  const lh = longStart - longEnd;
  g.add(box(lh, hoodTop - deck, 2.0, body, (longStart + longEnd) / 2, (hoodTop + deck) / 2, 0));
  g.add(box(lh, 0.08, 2.0, mat(c.roof ?? 0x444444), (longStart + longEnd) / 2, hoodTop + 0.04, 0));
  if (!doubleCab) g.add(box(0.03, 1.0, 2.0, stripe, longEnd - 0.01, deck + 0.8, 0));
  // side stripe and louvres
  for (const s of [1, -1]) {
    g.add(box(L - 0.8, 0.14, 0.03, stripe, 0, deck + 0.05, s * 1.44));
    for (let x = longEnd + 1; x < longStart - 0.6; x += 1.1) g.add(box(0.7, 0.5, 0.02, mat(0x222222), x, hoodTop - 0.6, s * 1.01));
  }
  // exhaust stack
  g.add(cylY(0.15, 0.25, mat(0x111111), (longStart + longEnd) / 2 + 1, hoodTop, 0));
  v.chimneys.push(new THREE.Vector3((longStart + longEnd) / 2 + 1, hoodTop + 0.3, 0));
  headlight(v, g, front, hoodTop - 0.6, 1);
  sideDecals(g, textTexture(e.number, { w: 256, h: 80, bg: null, fg: '#f2c230', font: 'bold 60px Arial' }), 1.0, 0.32, cabX, cabTop - 1.5, 1.42);
  v.cabEye = new THREE.Vector3(cabX + 0.6, cabTop - 0.5, 0.8);
  return [v];
}

function cabUnit44(e) {
  const L = e.dims.length;
  const { v, g, body, stripe, deck, c } = dieselBase(e, L);
  const top = 3.9;
  const noseLen = 2.2;
  const front = L / 2 - 0.3;
  const bodyStart = front - noseLen;
  const rearX = -L / 2 + 0.3;
  const bl = bodyStart - rearX;
  g.add(box(bl, top - deck, 2.85, body, (bodyStart + rearX) / 2, (top + deck) / 2, 0));
  const roof = cylX(1.43, bl, mat(c.roof ?? 0x444444), (bodyStart + rearX) / 2, top - 0.05, 0, 24);
  roof.scale.set(1, 0.22, 1);
  g.add(roof);
  // streamlined nose: lower rounded hood + raked windscreen
  const noseH = 2.75;
  const nose = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1.425, 1.425, noseH - deck, 28, 1, false, 0, Math.PI), body));
  nose.scale.set(noseLen / 1.425 * 0.9, 1, 1);
  nose.position.set(bodyStart, (noseH + deck) / 2, 0);
  g.add(nose);
  const nTop = shadow(new THREE.Mesh(new THREE.SphereGeometry(1.425, 28, 12, 0, Math.PI, 0, Math.PI / 2), body));
  nTop.scale.set(noseLen / 1.425 * 0.9, 0.5, 1);
  nTop.position.set(bodyStart, noseH, 0);
  g.add(nTop);
  const ws = box(0.08, 1.15, 2.6, M.glass(), bodyStart + 0.25, top - 0.65, 0);
  ws.rotation.z = -0.35;
  g.add(ws);
  // yellow whiskers on the nose
  for (const yy of [deck + 0.45, deck + 0.75]) {
    const wsk = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1.44, 1.44, 0.12, 28, 1, false, 0, Math.PI), stripe));
    wsk.scale.set(noseLen / 1.425 * 0.9, 1, 1);
    wsk.position.set(bodyStart, yy, 0);
    g.add(wsk);
  }
  for (const s of [1, -1]) {
    g.add(box(bl, 0.1, 0.03, stripe, (bodyStart + rearX) / 2, deck + 0.45, s * 1.44));
    g.add(box(bl, 0.1, 0.03, stripe, (bodyStart + rearX) / 2, deck + 0.75, s * 1.44));
    g.add(box(1.1, 0.6, 0.02, M.glass(), bodyStart - 0.8, top - 0.7, s * 1.435));
    for (let x = rearX + 1.2; x < bodyStart - 2.5; x += 1.6) g.add(box(1.1, 0.45, 0.02, mat(0x2a1210), x, top - 0.6, s * 1.435));
  }
  g.add(box(0.03, 0.9, 2.8, stripe, rearX - 0.01, deck + 0.6, 0));
  const hl = cylX(0.15, 0.05, M.lamp(), bodyStart + noseLen * 0.88, noseH + 0.25, 0, 12);
  g.add(hl);
  v.lights.push(hl);
  sideDecals(g, textTexture(e.number, { w: 256, h: 80, bg: null, fg: '#f2c230', font: 'bold 60px Arial' }), 1.0, 0.32, bodyStart - 2.2, top - 1.4, 1.44);
  if (c.logo) sideDecals(g, textTexture('', { w: 128, h: 128, bg: '#9fc4b8', fg: '#6e2219', font: 'bold 52px Arial', radius: 64 }), 0.7, 0.7, (bodyStart + rearX) / 2, top - 1.5, 1.44);
  g.add(cylY(0.15, 0.2, mat(0x111111), 0, top + 0.1, 0));
  v.chimneys.push(new THREE.Vector3(0, top + 0.35, 0));
  v.cabEye = new THREE.Vector3(bodyStart - 0.3, top - 0.6, 0.7);
  return [v];
}

function cabUnit81(e, electric) {
  const L = e.dims.length;
  const { v, g, body, stripe, deck, c } = dieselBase(e, L);
  const top = 4.0;
  const f = L / 2 - 0.3;
  const r = -L / 2 + 0.3;
  g.add(box(f - r - 2.6, top - deck, 2.85, body, (f + r) / 2, (top + deck) / 2, 0));
  for (const [x, dir] of [[f - 1.3, 1], [r + 1.3, -1]]) {
    g.add(box(2.6, top - deck, 2.85, stripe, x, (top + deck) / 2, 0));
    g.add(box(0.03, 0.85, 2.5, M.glass(), x + dir * 1.31, top - 0.65, 0));
    for (const s of [1, -1]) g.add(box(0.9, 0.7, 0.02, M.glass(), x, top - 0.65, s * 1.435));
    for (const z of [0.7, -0.7]) g.add(cylX(0.1, 0.05, dir > 0 ? M.lamp() : M.tail(), x + dir * 1.31, deck + 0.5, z, 10));
  }
  g.add(box(f - r, 0.12, 2.9, mat(c.roof ?? 0x555555), (f + r) / 2, top + 0.06, 0));
  for (const s of [1, -1]) {
    g.add(box(f - r - 2.6, 0.3, 0.03, stripe, (f + r) / 2, deck + 0.55, s * 1.44));
    for (let x = r + 3; x < f - 3; x += 1.2) g.add(box(0.8, 0.5, 0.02, mat(0x333333), x, top - 0.7, s * 1.435));
  }
  const hl = cylX(0.14, 0.05, M.lamp(), f + 0.03, top - 0.15, 0, 12);
  g.add(hl);
  v.lights.push(hl);
  sideDecals(g, textTexture(e.number, { w: 256, h: 80, bg: null, fg: '#ffffff', font: 'bold 60px Arial' }), 1.1, 0.34, f - 3.6, top - 1.2, 1.44);
  if (electric) {
    const pm = M.steel();
    for (const px of [L * 0.18, -L * 0.18]) {
      g.add(box(1.2, 0.25, 1.2, mat(0x333333), px, top + 0.25, 0));
      const a1 = box(0.06, 1.2, 0.06, pm, px - 0.25, top + 0.9, 0);
      a1.rotation.z = 0.5;
      const a2 = box(0.06, 1.2, 0.06, pm, px + 0.25, top + 0.9, 0);
      a2.rotation.z = -0.5;
      g.add(a1, a2);
      g.add(box(0.12, 0.06, 1.8, pm, px, top + 1.45, 0));
    }
  } else {
    g.add(cylY(0.15, 0.2, mat(0x111111), 0, top + 0.1, 0));
    v.chimneys.push(new THREE.Vector3(0, top + 0.35, 0));
  }
  v.cabEye = new THREE.Vector3(f - 1.0, top - 0.5, 0.7);
  return [v];
}

function xptPower(e, reversed) {
  const L = e.dims.length;
  const { v, g, body, stripe, deck, c } = dieselBase(e, L);
  const top = 3.85;
  const noseLen = 3.0;
  const f = L / 2 - 0.2;
  const r = -L / 2 + 0.3;
  const bs = f - noseLen;
  g.add(box(bs - r, top - deck, 2.85, body, (bs + r) / 2, (top + deck) / 2, 0));
  const roof = cylX(1.43, bs - r, body, (bs + r) / 2, top - 0.05, 0, 24);
  roof.scale.set(1, 0.18, 1);
  g.add(roof);
  // wedge nose
  const shape = new THREE.Shape();
  shape.moveTo(0, deck);
  shape.lineTo(noseLen, deck);
  shape.lineTo(noseLen, deck + 0.9);
  shape.quadraticCurveTo(noseLen * 0.6, top - 0.2, 0, top);
  shape.lineTo(0, deck);
  const ng = new THREE.ExtrudeGeometry(shape, { depth: 2.85, bevelEnabled: false });
  ng.translate(0, 0, -1.425);
  const nose = shadow(new THREE.Mesh(ng, stripe));
  nose.position.x = bs;
  g.add(nose);
  const ws = box(0.06, 0.9, 2.3, M.glass(), bs + noseLen * 0.35, top - 0.55, 0);
  ws.rotation.z = -0.9;
  g.add(ws);
  for (const s of [1, -1]) g.add(box(bs - r, 0.55, 0.03, stripe, (bs + r) / 2, deck + 1.0, s * 1.44));
  const hl = cylX(0.12, 0.05, M.lamp(), f + 0.02, deck + 0.6, 0.5, 10);
  g.add(hl);
  v.lights.push(hl);
  sideDecals(g, textTexture(e.number, { w: 256, h: 80, bg: null, fg: '#1b3f8f', font: 'bold 54px Arial' }), 1.2, 0.36, bs - 1.5, top - 0.9, 1.44);
  v.cabEye = new THREE.Vector3(bs + 0.6, top - 0.5, 0.6);
  g.add(cylY(0.12, 0.15, mat(0x111111), r + 3, top + 0.15, 0));
  v.chimneys.push(new THREE.Vector3(r + 3, top + 0.35, 0));
  if (reversed) {
    v.inner.rotation.y = Math.PI;
    v.isLoco = false;
    v.cabEye = null;
    v.chimneys = [];
  }
  return v;
}

function railmotor(e) {
  const L = e.dims.length;
  const v = newVehicle(L, L * 0.32);
  v.isLoco = true;
  const g = v.inner;
  const c = e.colours;
  const lower = mat(c.body, { rough: 0.45 });
  const upper = mat(c.upper, { rough: 0.5 });
  const deck = 1.3;
  const top = 3.5;
  g.add(box(L - 0.6, 0.4, 2.5, mat(0x222222), 0, deck - 0.2, 0));
  g.add(box(L - 0.4, 1.0, 2.75, lower, 0, deck + 0.5, 0));
  g.add(box(L - 0.4, top - deck - 1.0, 2.75, upper, 0, (top + deck + 1.0) / 2, 0));
  const roof = cylX(1.4, L - 0.3, mat(c.roof), 0, top, 0, 24);
  roof.scale.set(1, 0.3, 1);
  g.add(roof);
  for (const s of [1, -1]) for (let x = -L / 2 + 1.0; x < L / 2 - 0.8; x += 1.05) g.add(box(0.75, 0.75, 0.02, M.glass(), x, deck + 1.5, s * 1.385));
  for (const d of [1, -1]) {
    g.add(box(0.02, 0.75, 2.2, M.glass(), d * (L / 2 - 0.19), deck + 1.5, 0));
    const hl = cylX(0.12, 0.05, d > 0 ? M.lamp() : M.tail(), d * (L / 2 - 0.15), top + 0.1, 0, 10);
    g.add(hl);
    if (d > 0) v.lights.push(hl);
    g.add(box(0.15, 0.9, 1.4, mat(0x333333), d * (L / 2 - 0.15), deck + 0.4, 0));
  }
  sideDecals(g, textTexture(e.number, { w: 256, h: 80, bg: null, fg: '#e8d8a8', font: 'bold 54px Georgia' }), 1.2, 0.36, 0, deck + 0.5, 1.39);
  bogie(g, v, L * 0.32, 2, 0.9, 2.0);
  bogie(g, v, -L * 0.32, 2, 0.9, 2.0);
  g.add(cylY(0.08, 0.6, mat(0x111111), -L / 2 + 2, top, 1.0));
  v.chimneys.push(new THREE.Vector3(-L / 2 + 2, top + 0.6, 1.0));
  v.cabEye = new THREE.Vector3(L / 2 - 1.2, top - 0.9, 0.6);
  return [v];
}

// ---------- ROLLING STOCK ----------
const STOCK_COL = { indianRed: LIVERY.indianRed, roof: 0x4b4b4b };
function carriage(old, sch = {}) {
  const L = old ? 14.0 : 20.0;
  const v = newVehicle(L, L * 0.34);
  const g = v.inner;
  const body = mat(sch.body ?? STOCK_COL.indianRed, { rough: 0.55 });
  const deck = 1.3;
  const top = 3.55;
  const bl = old ? L - 1.6 : L - 0.6;
  g.add(box(L - 0.4, 0.3, 2.5, mat(0x1d1d1d), 0, deck - 0.15, 0));
  g.add(box(bl, top - deck, 2.8, body, 0, (top + deck) / 2, 0));
  const roof = cylX(1.45, bl + 0.4, mat(0x3c3c3c), 0, top, 0, 24);
  roof.scale.set(1, 0.28, 1);
  g.add(roof);
  g.add(box(bl * 0.8, 0.35, 1.3, mat(0x3c3c3c), 0, top + 0.45, 0));
  const lining = mat(sch.lining ?? 0xd9b65e);
  for (const s of [1, -1]) {
    for (let x = -bl / 2 + 0.8; x < bl / 2 - 0.5; x += old ? 0.95 : 1.15) g.add(box(old ? 0.6 : 0.8, 0.7, 0.02, M.glass(), x, top - 0.9, s * 1.41));
    g.add(box(bl, 0.04, 0.02, lining, 0, top - 0.45, s * 1.415));
    g.add(box(bl, 0.04, 0.02, lining, 0, deck + 0.9, s * 1.415));
  }
  if (old) for (const d of [1, -1]) g.add(box(0.7, 0.08, 2.6, mat(0x222222), d * (L / 2 - 0.45), deck + 0.05, 0));
  sideDecals(g, textTexture(sch.text ?? 'N.S.W.G.R.', { w: 512, h: 72, bg: null, fg: '#' + new THREE.Color(sch.lining ?? 0xd9b65e).getHexString(), font: 'bold 44px Georgia' }), sch.text && sch.text.length > 12 ? 4.4 : 2.2, 0.3, 0, deck + 0.45, 1.42);
  if (old) {
    wheelset(g, v, L * 0.3, 1.0);
    wheelset(g, v, -L * 0.3, 1.0);
    v.pivot = L * 0.3 * S;
  } else {
    bogie(g, v, L * 0.34, 2, 0.95, 2.4);
    bogie(g, v, -L * 0.34, 2, 0.95, 2.4);
  }
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  return v;
}

function fourWheeler(L, build) {
  const v = newVehicle(L, L * 0.3);
  const g = v.inner;
  g.add(box(L - 0.2, 0.35, 2.4, mat(0x1d1d1d), 0, 1.05, 0));
  wheelset(g, v, L * 0.3, 0.95);
  wheelset(g, v, -L * 0.3, 0.95);
  for (const d of [1, -1]) buffers(g, d * (L / 2), 1.05, d);
  build(g, v);
  return v;
}

function louvreVan() {
  return fourWheeler(8.5, (g) => {
    const body = mat(0x6b2a1c, { rough: 0.75 });
    g.add(box(8.0, 2.4, 2.75, body, 0, 2.45, 0));
    const roof = cylX(1.4, 8.2, mat(0x555555), 0, 3.6, 0, 20);
    roof.scale.set(1, 0.2, 1);
    g.add(roof);
    for (const s of [1, -1]) {
      for (let i = 0; i < 6; i++) g.add(box(1.6, 0.06, 0.04, mat(0x4a1c12), -2.5, 2.4 + i * 0.25, s * 1.39));
      for (let i = 0; i < 6; i++) g.add(box(1.6, 0.06, 0.04, mat(0x4a1c12), 2.5, 2.4 + i * 0.25, s * 1.39));
      g.add(box(2.2, 2.0, 0.04, mat(0x5a2418), 0, 2.4, s * 1.39));
    }
    sideDecals(g, textTexture('LV 1234', { w: 256, h: 64, bg: null, fg: '#eee', font: 'bold 40px Arial' }), 1.0, 0.25, -2.5, 1.65, 1.4);
  });
}
function sTruck() {
  return fourWheeler(7.5, (g) => {
    const body = mat(0x2c2622, { rough: 0.8 });
    g.add(box(7.0, 1.3, 2.7, body, 0, 1.9, 0));
    const tarp = Math.random() < 0.5;
    if (tarp) {
      const t = cylX(1.3, 6.8, mat(0x2d3326, { rough: 0.9 }), 0, 2.6, 0, 16);
      t.scale.set(1, 0.5, 1);
      g.add(t);
    } else g.add(box(6.6, 0.5, 2.4, mat(0x7b6a4a, { rough: 1 }), 0, 2.5, 0));
  });
}
function tanker() {
  return fourWheeler(8.0, (g) => {
    const t = cylX(1.1, 7.0, mat(0x2a2a2a, { rough: 0.4, metal: 0.4 }), 0, 2.4, 0, 22);
    g.add(t);
    g.add(cylY(0.4, 0.4, mat(0x2a2a2a), 0, 3.4, 0));
    sideDecals(g, textTexture('FUEL OIL', { w: 512, h: 72, bg: null, fg: '#e8c030', font: 'bold 40px Arial' }), 2.6, 0.35, 0, 2.4, 1.11);
  });
}
function brakeVan(four) {
  if (four)
    return fourWheeler(7.5, (g) => {
      const body = mat(0x6b2a1c, { rough: 0.75 });
      g.add(box(5.6, 2.3, 2.7, body, -0.6, 2.4, 0));
      const roof = cylX(1.4, 7.0, mat(0x555555), 0, 3.55, 0, 20);
      roof.scale.set(1, 0.2, 1);
      g.add(roof);
      for (const s of [1, -1]) g.add(box(0.6, 0.6, 0.02, M.glass(), 1.2, 2.9, s * 1.36));
      g.add(cylY(0.08, 0.6, mat(0x111111), -1.5, 3.6, 0.6));
      for (const z of [0.9, -0.9]) g.add(cylX(0.1, 0.05, M.tail(), -3.77, 2.0, z, 10));
    });
  const L = 12;
  const v = newVehicle(L, L * 0.33);
  const g = v.inner;
  g.add(box(L - 0.4, 0.3, 2.5, mat(0x1d1d1d), 0, 1.15, 0));
  g.add(box(L - 2, 2.5, 2.8, mat(0x6b2a1c, { rough: 0.7 }), 0, 2.55, 0));
  const roof = cylX(1.45, L - 1.6, mat(0x555555), 0, 3.8, 0, 20);
  roof.scale.set(1, 0.2, 1);
  g.add(roof);
  for (const s of [1, -1]) for (const x of [-3, 0, 3]) g.add(box(0.7, 0.6, 0.02, M.glass(), x, 3.0, s * 1.41));
  for (const z of [0.9, -0.9]) g.add(cylX(0.1, 0.05, M.tail(), -L / 2 + 0.95, 2.0, z, 10));
  bogie(g, v, L * 0.33, 2, 0.9, 2.0);
  bogie(g, v, -L * 0.33, 2, 0.9, 2.0);
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  return v;
}
function hopper() {
  const L = 12.5;
  const v = newVehicle(L, L * 0.33);
  const g = v.inner;
  const col = [0x5b5f63, 0x6a6e72, 0x4f5357][Math.floor(Math.random() * 3)];
  const body = mat(col, { rough: 0.6, metal: 0.3 });
  g.add(box(L - 0.3, 0.3, 2.4, mat(0x1d1d1d), 0, 1.15, 0));
  g.add(box(L - 0.8, 2.5, 2.9, body, 0, 2.7, 0));
  for (const x of [-3.5, 0, 3.5]) {
    const chute = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.4, 1.0, 4), body));
    chute.rotation.y = Math.PI / 4;
    chute.position.set(x, 1.0, 0);
    g.add(chute);
  }
  for (const s of [1, -1]) for (let x = -L / 2 + 1; x < L / 2 - 0.5; x += 1.4) g.add(box(0.1, 2.4, 0.06, body, x, 2.7, s * 1.47));
  const coal = box(L - 1.2, 0.35, 2.6, M.coal(), 0, 4.0, 0);
  g.add(coal);
  bogie(g, v, L * 0.33, 2, 0.95, 1.9);
  bogie(g, v, -L * 0.33, 2, 0.95, 1.9);
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  return v;
}
const BOX_COLOURS = [0x8a2b1f, 0x1f4f8a, 0x2c6b3a, 0xb7b7b0, 0xc98a1e, 0x6b6b6b, 0x8a1f5a];
function containerFlat() {
  const L = 17.5;
  const v = newVehicle(L, L * 0.36);
  const g = v.inner;
  g.add(box(L - 0.2, 0.45, 2.7, mat(0x2a2a2a), 0, 1.25, 0));
  for (const x of [-4.4, 4.4]) {
    if (Math.random() < 0.15) continue;
    const c = BOX_COLOURS[Math.floor(Math.random() * BOX_COLOURS.length)];
    g.add(box(6.06, 2.59, 2.44, mat(c, { rough: 0.7 }), x, 1.5 + 1.3, 0));
    for (const s of [1, -1]) for (let k = -2.8; k <= 2.8; k += 0.35) g.add(box(0.05, 2.4, 0.03, mat(c, { rough: 0.9 }), x + k, 2.8, s * 1.23));
  }
  bogie(g, v, L * 0.36, 2, 0.9, 1.9);
  bogie(g, v, -L * 0.36, 2, 0.9, 1.9);
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  return v;
}
function xptCar(e) {
  const L = 24.0;
  const v = newVehicle(L, L * 0.35);
  const g = v.inner;
  const body = mat(LIVERY.xptSilver, { rough: 0.3, metal: 0.6 });
  const blue = mat(LIVERY.tlBlue, { rough: 0.4 });
  const deck = 1.3;
  const top = 3.8;
  g.add(box(L - 0.4, top - deck, 2.85, body, 0, (top + deck) / 2, 0));
  const roof = cylX(1.43, L - 0.4, body, 0, top - 0.05, 0, 24);
  roof.scale.set(1, 0.18, 1);
  g.add(roof);
  for (const s of [1, -1]) {
    g.add(box(L - 0.6, 0.55, 0.03, blue, 0, deck + 1.0, s * 1.44));
    g.add(box(L - 2.0, 0.7, 0.02, M.glass(), 0, top - 0.95, s * 1.432));
  }
  bogie(g, v, L * 0.35, 2, 0.9, 2.5);
  bogie(g, v, -L * 0.35, 2, 0.9, 2.5);
  coupler(g, L / 2, 1);
  coupler(g, -L / 2, -1);
  return v;
}

// ---------- merge static parts: far fewer draw calls (important on iPad) ----------
export function optimise(v) {
  const inner = v.inner;
  inner.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(inner.matrixWorld).invert();
  const bins = new Map();
  const remove = [];
  inner.traverse((o) => {
    if (o === inner || !o.isMesh) return;
    let p = o;
    while (p && p !== inner) {
      if (p.userData.dynamic) return;
      p = p.parent;
    }
    if (Array.isArray(o.material)) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const key = o.material;
    if (!bins.has(key)) bins.set(key, []);
    bins.get(key).push(g);
    remove.push(o);
  });
  for (const o of remove) o.parent.remove(o);
  // drop now-empty groups
  for (const c of [...inner.children]) if (c.isGroup && !c.userData.dynamic && c.children.length === 0) inner.remove(c);
  for (const [material, geos] of bins) {
    const m = new THREE.Mesh(mergeGeometries(geos, false), material);
    m.castShadow = true;
    m.receiveShadow = true;
    inner.add(m);
    for (const g of geos) g.dispose();
  }
  weatherVehicle(v);
  return v;
}

// ---------- public ----------
export function buildEngine(e) {
  const vs = buildEngineRaw(e);
  if (HIFI.bodies[e.id]) applyBodies(vs, e.id);
  return vs.map(optimise);
}
export function buildCar(kind, e) {
  return optimise(buildCarRaw(kind, e));
}
function buildEngineRaw(e) {
  switch (e.type) {
    case 'tank':
      return tankEngine(e);
    case 'tender':
      return tenderEngine(e, false);
    case 'streamliner':
      return tenderEngine(e, true);
    case 'garratt':
      return garratt(e);
    case 'hood':
      return hoodUnit(e, false);
    case 'hood2':
      return hoodUnit(e, true);
    case 'cab44':
      return cabUnit44(e);
    case 'cab81':
      return cabUnit81(e, false);
    case 'electric':
      return cabUnit81(e, true);
    case 'xpt':
      return [xptPower(e, false)];
    case 'railmotor':
      return railmotor(e);
  }
  throw new Error('unknown type ' + e.type);
}

function buildCarRaw(kind, e) {
  switch (kind) {
    case 'carriage':
      return carriage(false, { text: e && e.stockText });
    case 'carriageOld':
      return carriage(true, { text: e && e.stockText });
    case 'carriageSpirit':
      return carriage(false, { body: 0x1d3a8a, lining: 0xd9b240, text: 'SPIRIT OF PROGRESS' });
    case 'carriageVR':
      return carriage(false, { body: 0x6e2419, lining: 0xd9b65e, text: 'V.R.' });
    case 'carriageSAR':
      return carriage(false, { body: 0x5a2a20, lining: 0xd9b65e, text: 'S.A.R.' });
    case 'carriageTGR':
      return carriage(true, { body: 0x7a2a20, lining: 0xe8dcb0, text: 'T.G.R.' });
    case 'louvre':
      return louvreVan();
    case 'sTruck':
      return sTruck();
    case 'tanker':
      return tanker();
    case 'brakeVan':
      return brakeVan(false);
    case 'brakeVan4':
      return brakeVan(true);
    case 'hopper':
      return hopper();
    case 'container':
      return containerFlat();
    case 'xptCar':
      return xptCar(e);
    case 'xptRear':
      return xptPower(e, true);
  }
  throw new Error('unknown car ' + kind);
}
