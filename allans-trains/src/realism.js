// Allan's Railway – the "real model railway" look: painted backscene, static grass,
// grass tufts, model-tree foliage, textured buildings and little people.
import * as THREE from 'three';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const R = rng(1885);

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
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

// every wall with windows keeps a second picture, only of its windows, for the night
export const LIT = [];
function lit(m, w, h, paint, repeat) {
  m.emissiveMap = tex(w, h, (c) => {
    c.fillStyle = '#000';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffc872';
    paint(c);
  }, repeat);
  m.emissive = new THREE.Color(0xffffff);
  m.emissiveIntensity = 0;
  LIT.push(m);
  return m;
}

// ---------- foliage texture: the look of clump foliage / rubberised horsehair ----------
let foliage = null;
export function foliageTex() {
  if (foliage) return foliage;
  // v1.10: lacy leaf dabs on a clear background, so sky shows through the clumps
  foliage = tex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const v = R();
      c.fillStyle = v < 0.3 ? 'rgba(52,62,36,1)' : v < 0.65 ? 'rgba(128,138,96,1)' : 'rgba(92,104,66,1)';
      c.beginPath();
      // gum leaves: narrow, hanging ellipses
      c.ellipse(R() * w, R() * h, 0.8 + R() * 1.4, 2.2 + R() * 3.2, (R() - 0.5) * 0.9, 0, Math.PI * 2);
      c.fill();
    }
  }, [2, 2]);
  return foliage;
}

// ---------- building textures ----------
const texCache = new Map();
function cached(key, make) {
  if (!texCache.has(key)) texCache.set(key, make());
  return texCache.get(key);
}
const hex = (c) => '#' + c.toString(16).padStart(6, '0');

// weatherboard cottage wall: boards, two sash windows with frames, a door
export function weatherboardMat(colour, trim = '#f3efe2') {
  return cached('wb' + colour + trim, () => {
    const t = tex(256, 128, (c, w, h) => {
      c.fillStyle = hex(colour);
      c.fillRect(0, 0, w, h);
      for (let y = 4; y < h; y += 7) {
        c.fillStyle = 'rgba(0,0,0,.16)';
        c.fillRect(0, y, w, 1.5);
        c.fillStyle = 'rgba(255,255,255,.08)';
        c.fillRect(0, y + 1.5, w, 1);
      }
      const win = (x) => {
        c.fillStyle = trim;
        c.fillRect(x - 3, 30, 40, 52);
        const g = c.createLinearGradient(x, 34, x + 34, 78);
        g.addColorStop(0, '#2c3a48');
        g.addColorStop(0.55, '#55687a');
        g.addColorStop(1, '#1f2932');
        c.fillStyle = g;
        c.fillRect(x, 34, 34, 44);
        c.fillStyle = trim;
        c.fillRect(x, 54, 34, 3);
        c.fillRect(x + 15.5, 34, 3, 44);
        c.fillStyle = 'rgba(0,0,0,.25)';
        c.fillRect(x - 4, 82, 42, 3);
      };
      win(22);
      win(196);
      c.fillStyle = trim;
      c.fillRect(110, 40, 36, 88);
      c.fillStyle = ['#7a2e22', '#2f4d33', '#28466e'][Math.floor(R() * 3)];
      c.fillRect(114, 44, 28, 84);
      c.fillStyle = '#d4b35a';
      c.fillRect(136, 88, 3, 3);
      const sh = c.createLinearGradient(0, 0, 0, h);
      sh.addColorStop(0, 'rgba(0,0,0,.18)');
      sh.addColorStop(0.15, 'rgba(0,0,0,0)');
      sh.addColorStop(0.9, 'rgba(0,0,0,0)');
      sh.addColorStop(1, 'rgba(60,40,20,.25)');
      c.fillStyle = sh;
      c.fillRect(0, 0, w, h);
    });
    return lit(new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), 256, 128, (c) => { for (const x of [22, 196]) for (const [a, b] of [[0, 0], [18.5, 0], [0, 23], [18.5, 23]]) c.fillRect(x + a, 34 + b, 15.5, 20); });
  });
}

// face brick with mortar, sandstone sills and arched windows (station style)
export function brickMat(colour = 0x9a4b32, windows = true, repeat = [1, 1]) {
  return cached('br' + colour + windows + repeat, () => {
    const base = new THREE.Color(colour);
    const t = tex(256, 128, (c, w, h) => {
      c.fillStyle = '#b9ab92';
      c.fillRect(0, 0, w, h);
      for (let row = 0, y = 0; y < h; row++, y += 5) {
        for (let x = (row % 2) * -6; x < w; x += 12) {
          const k = 0.82 + R() * 0.3;
          c.fillStyle = `rgb(${Math.min(255, base.r * 255 * k)},${Math.min(255, base.g * 255 * k)},${Math.min(255, base.b * 255 * k)})`;
          c.fillRect(x + 0.6, y + 0.6, 11, 4);
        }
      }
      if (windows) {
        for (const x of [24, 92, 160, 220]) {
          c.fillStyle = '#e2d3ac';
          c.beginPath();
          c.moveTo(x - 4, 92);
          c.lineTo(x - 4, 50);
          c.arc(x + 12, 50, 16, Math.PI, 0);
          c.lineTo(x + 28, 92);
          c.fill();
          c.fillStyle = '#26323c';
          c.beginPath();
          c.moveTo(x, 90);
          c.lineTo(x, 50);
          c.arc(x + 12, 50, 12, Math.PI, 0);
          c.lineTo(x + 24, 90);
          c.fill();
          c.fillStyle = '#e8e0c8';
          c.fillRect(x + 11, 40, 2, 50);
          c.fillRect(x, 66, 24, 2);
          c.fillStyle = '#d9c9a0';
          c.fillRect(x - 6, 92, 36, 5);
        }
      }
      c.fillStyle = 'rgba(40,30,20,.25)';
      c.fillRect(0, h - 10, w, 10);
    }, repeat);
    const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
    m.userData.wall = true;
    return windows ? lit(m, 256, 128, (c) => { for (const x of [24, 92, 160, 220]) { c.beginPath(); c.moveTo(x, 90); c.lineTo(x, 50); c.arc(x + 12, 50, 12, Math.PI, 0); c.lineTo(x + 24, 90); c.fill(); } c.fillStyle = '#000'; for (const x of [24, 92, 160, 220]) { c.fillRect(x + 11, 36, 2, 56); c.fillRect(x, 66, 24, 2); } }, repeat) : m;
  });
}

// corrugated iron, a bit weathered
export function corrugatedMat(colour = 0x8a9096, repeat = [6, 1]) {
  return cached('ci' + colour + repeat, () => {
    const base = new THREE.Color(colour);
    const t = tex(64, 64, (c, w, h) => {
      for (let x = 0; x < w; x++) {
        const k = 0.88 + 0.14 * Math.sin((x / w) * Math.PI * 8);
        c.fillStyle = `rgb(${base.r * 255 * k},${base.g * 255 * k},${base.b * 255 * k})`;
        c.fillRect(x, 0, 1, h);
      }
      for (let i = 0; i < 40; i++) {
        c.fillStyle = 'rgba(120,70,40,.18)';
        c.fillRect(R() * w, R() * h, 1 + R() * 3, 2 + R() * 8);
      }
    }, repeat);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, metalness: 0.2 });
  });
}

// ---------- little people (HO figures, about 2 cm tall) ----------
const CLOTHES = [0x2e4a7a, 0x7a2e22, 0x3a5a3a, 0x8a7a5a, 0x333338, 0xc8b88a, 0x5a3a6a, 0xd0d0c8, 0x9a5a2a];
const SKIN = [0xe0b394, 0xc89070, 0x9a6a4a, 0xf0c8a8];
export function addPeople(sc, mat, spots) {
  const body = new THREE.CylinderGeometry(0.33, 0.38, 0.85, 8);
  const legs = new THREE.CylinderGeometry(0.3, 0.26, 0.95, 8);
  const head = new THREE.SphereGeometry(0.21, 10, 8);
  const hat = new THREE.CylinderGeometry(0.3, 0.3, 0.06, 10);
  const crown = new THREE.CylinderGeometry(0.18, 0.2, 0.14, 10);
  for (const [x, z, ry, y0 = 0] of spots) {
    const k = 0.92 + R() * 0.16;
    const shirt = mat(CLOTHES[Math.floor(R() * CLOTHES.length)], { rough: 0.85 });
    const pants = mat([0x2a2a30, 0x3a3a48, 0x5a4a3a, 0x2e3a4e][Math.floor(R() * 4)], { rough: 0.9 });
    const skin = mat(SKIN[Math.floor(R() * SKIN.length)], { rough: 0.7 });
    sc.geo(legs, pants, x, y0 + 0.48 * k, z, ry, k, k, k);
    sc.geo(body, shirt, x, y0 + 1.36 * k, z, ry, k, k, k * 0.8);
    sc.geo(head, skin, x, y0 + 1.98 * k, z, ry, k, k, k);
    if (R() < 0.55) {
      const hc = mat([0x6b5a3a, 0x2a2a2a, 0xe8e0c8][Math.floor(R() * 3)], { rough: 0.8 });
      sc.geo(hat, hc, x, y0 + 2.12 * k, z, ry, k, k, k);
      sc.geo(crown, hc, x, y0 + 2.22 * k, z, ry, k, k, k);
    }
  }
}
