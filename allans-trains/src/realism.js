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

// ---------- painted backscene: a curved hardboard sky panel along the back ----------
export function buildBackscene(BOARD, P) {
  const H = 78;
  const r = 70;
  const side = 150; // how far it runs down each side
  const hx = BOARD.hx + 1, hz = BOARD.hz + 1;
  const pts = [];
  const arc = (cx, cz, a0, a1) => {
    for (let i = 0; i <= 16; i++) {
      const a = a0 + ((a1 - a0) * i) / 16;
      pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
  };
  pts.push([-hx, -hz + side]);
  arc(-hx + r, -hz + r, Math.PI, Math.PI * 1.5);
  arc(hx - r, -hz + r, Math.PI * 1.5, Math.PI * 2);
  pts.push([hx, -hz + side]);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = cum[cum.length - 1];
  const pos = [], uv = [], idx = [];
  pts.forEach(([x, z], i) => {
    pos.push(x, -0.5, z, x, H, z);
    uv.push(cum[i] / total, 0, cum[i] / total, 1);
  });
  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const W = 4096, Hp = 512;
  const sky = tex(W, Hp, (c) => {
    const gr = c.createLinearGradient(0, 0, 0, Hp);
    gr.addColorStop(0, '#6f9fcf');
    gr.addColorStop(0.55, '#a9c8e3');
    gr.addColorStop(0.8, '#e3ecef');
    gr.addColorStop(1, '#efeee6');
    c.fillStyle = gr;
    c.fillRect(0, 0, W, Hp);
    // brush-painted cumulus: soft puffs with grey undersides
    for (let k = 0; k < 26; k++) {
      const cx = R() * W, cy = 60 + R() * 170, sz = 40 + R() * 70;
      for (let j = 0; j < 9; j++) {
        const px = cx + (R() - 0.5) * sz * 3, py = cy + (R() - 0.5) * sz * 0.6;
        const rr = sz * (0.4 + R() * 0.6);
        const rg = c.createRadialGradient(px, py - rr * 0.2, rr * 0.1, px, py, rr);
        rg.addColorStop(0, 'rgba(255,255,255,0.85)');
        rg.addColorStop(0.6, 'rgba(240,243,247,0.5)');
        rg.addColorStop(1, 'rgba(220,228,236,0)');
        c.fillStyle = rg;
        c.beginPath();
        c.arc(px, py, rr, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = 'rgba(150,160,175,0.12)';
      c.beginPath();
      c.ellipse(cx, cy + sz * 0.35, sz * 1.5, sz * 0.18, 0, 0, Math.PI * 2);
      c.fill();
    }
    // far blue ranges, then nearer grey-green hills, then a painted tree line
    const ridge = (base, amp, col, f1, f2) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, Hp);
      for (let x = 0; x <= W; x += 8) {
        const y = base - amp * (0.5 + 0.3 * Math.sin(x * f1 + 1.3) + 0.2 * Math.sin(x * f2 + 0.4) + 0.08 * Math.sin(x * 0.05));
        c.lineTo(x, y);
      }
      c.lineTo(W, Hp);
      c.fill();
    };
    ridge(350, 90, P.ridges[0], 0.0021, 0.0063);
    ridge(392, 70, P.ridges[1], 0.0034, 0.0091);
    ridge(430, 40, P.ridges[2], 0.006, 0.017);
    for (let x = 0; x < W; x += 5 + R() * 9) {
      const y = 440 + R() * 18, rr = 4 + R() * 9;
      c.fillStyle = P.trees[Math.floor(R() * P.trees.length)];
      c.beginPath();
      c.ellipse(x, y - rr, rr * 0.8, rr, 0, 0, Math.PI * 2);
      c.fill();
    }
    // paddocks and a fence line blending into the real ground
    const gg = c.createLinearGradient(0, 455, 0, Hp);
    gg.addColorStop(0, P.ground[0]);
    gg.addColorStop(1, P.ground[1]);
    c.fillStyle = gg;
    c.fillRect(0, 455, W, Hp - 455);
    c.strokeStyle = 'rgba(80,70,55,.5)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(0, 470);
    c.lineTo(W, 466);
    c.stroke();
  });
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: sky, roughness: 1, side: THREE.DoubleSide }));
  m.receiveShadow = true;
  // the hardboard edge and the timber battens holding it up
  const grp = new THREE.Group();
  grp.add(m);
  const batten = new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.9 });
  for (let i = 1; i < pts.length - 1; i += 6) {
    const [x, z] = pts[i];
    const b = new THREE.Mesh(new THREE.BoxGeometry(2, H, 2), batten);
    const len = Math.hypot(x, z) || 1;
    b.position.set(x + (x / len) * 1.6, H / 2 - 0.5, z + (z / len) * 1.6);
    grp.add(b);
  }
  return grp;
}

// ---------- static grass: a fine flock detail multiplied over the painted ground ----------
export function flockDetail(material, scale = 60) {
  const d = tex(256, 256, (c, w, h) => {
    c.fillStyle = '#9e9e9e';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = 110 + Math.floor(R() * 110);
      const tint = R();
      c.fillStyle = tint < 0.15 ? `rgb(${v + 30},${v + 22},${v - 20})` : tint < 0.3 ? `rgb(${v - 30},${v - 20},${v - 40})` : `rgb(${v},${v},${v})`;
      const x = R() * w, y = R() * h;
      c.fillRect(x, y, 1 + R() * 1.6, 1 + R() * 1.6);
    }
  }, [1, 1]);
  d.colorSpace = THREE.NoColorSpace;
  material.onBeforeCompile = (sh) => {
    sh.uniforms.flock = { value: d };
    sh.uniforms.flockScale = { value: scale };
    sh.fragmentShader = sh.fragmentShader
      .replace('void main() {', 'uniform sampler2D flock;\nuniform float flockScale;\nvoid main() {')
      .replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb *= texture2D(flock, vMapUv * flockScale).rgb * 1.6;');
  };
  material.customProgramCacheKey = () => 'flock' + scale;
}

// ---------- grass tufts (like the self-adhesive tufts modellers use) ----------
export function grassTufts(spots) {
  const pos = [], col = [];
  const blades = 9;
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2 + R() * 0.5;
    const lean = 0.25 + R() * 0.35, h = 0.7 + R() * 0.6, w = 0.09;
    const bx = Math.cos(a) * 0.12, bz = Math.sin(a) * 0.12;
    const tx = bx + Math.cos(a) * lean, tz = bz + Math.sin(a) * lean;
    const px = -Math.sin(a) * w, pz = Math.cos(a) * w;
    pos.push(bx - px, 0, bz - pz, bx + px, 0, bz + pz, tx, h, tz);
    col.push(0.22, 0.27, 0.12, 0.22, 0.27, 0.12, 0.72, 0.66, 0.38);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 }), spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const tints = [0xffffff, 0xe8f0d0, 0xfff0c8, 0xd8e0c0, 0xf4e0a8, 0xc8d8a8].map((c) => new THREE.Color(c));
  spots.forEach(([x, y, z, k], i) => {
    q.setFromAxisAngle(up, R() * 6.28);
    m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(k, k * (0.8 + R() * 0.5), k));
    im.setMatrixAt(i, m);
    im.setColorAt(i, tints[Math.floor(R() * tints.length)]);
  });
  im.receiveShadow = true;
  return im;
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
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 });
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
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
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
