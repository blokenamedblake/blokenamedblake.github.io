// Track loops: a closed path sampled every STEP cm, with arc-length lookup.
import * as THREE from 'three';

export const STEP = 1; // cm between samples
export const RAIL_TOP = 0.92; // cm above the board

export class Loop {
  constructor(name, points2d, opts = {}) {
    this.name = name;
    this.label = opts.label || name;
    this.colour = opts.colour || '#ffffff';
    // resample to even spacing
    const raw = points2d;
    const cum = [0];
    for (let i = 1; i <= raw.length; i++) {
      const a = raw[i - 1], b = raw[i % raw.length];
      cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const total = cum[cum.length - 1];
    const n = Math.round(total / STEP);
    this.n = n;
    this.length = total;
    this.x = new Float32Array(n);
    this.z = new Float32Array(n);
    let j = 0;
    for (let i = 0; i < n; i++) {
      const s = (i / n) * total;
      while (cum[j + 1] < s) j++;
      const t = (s - cum[j]) / (cum[j + 1] - cum[j] || 1);
      const a = raw[j], b = raw[(j + 1) % raw.length];
      this.x[i] = a[0] + (b[0] - a[0]) * t;
      this.z[i] = a[1] + (b[1] - a[1]) * t;
    }
    this.ds = total / n;
  }
  wrap(s) {
    const L = this.length;
    return ((s % L) + L) % L;
  }
  // position at distance s (writes into out Vector3)
  pos(s, out = new THREE.Vector3()) {
    s = this.wrap(s) / this.ds;
    const i = Math.floor(s) % this.n;
    const k = (i + 1) % this.n;
    const t = s - Math.floor(s);
    out.set(this.x[i] + (this.x[k] - this.x[i]) * t, RAIL_TOP, this.z[i] + (this.z[k] - this.z[i]) * t);
    return out;
  }
  tangent(s, out = new THREE.Vector3()) {
    const a = this.pos(s - 1.5, new THREE.Vector3());
    const b = this.pos(s + 1.5, out);
    return b.sub(a).setY(0).normalize();
  }
  // nearest s to a world point (coarse)
  nearest(x, z) {
    let best = 1e9, bi = 0;
    for (let i = 0; i < this.n; i += 2) {
      const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2;
      if (d < best) {
        best = d;
        bi = i;
      }
    }
    return { s: bi * this.ds, d: Math.sqrt(best) };
  }
}

// rounded rectangle, travelling anticlockwise when viewed from above (+y)
export function roundedRect(cx, cz, hx, hz, r, segPerArc = 48) {
  const pts = [];
  const corners = [
    [cx + hx - r, cz + hz - r, 0],
    [cx - hx + r, cz + hz - r, Math.PI / 2],
    [cx - hx + r, cz - hz + r, Math.PI],
    [cx + hx - r, cz - hz + r, (3 * Math.PI) / 2],
  ];
  // start on the right straight, go towards +z (front) – this order traces the shape
  for (const [ox, oz, a0] of corners) {
    for (let i = 0; i <= segPerArc; i++) {
      const a = a0 + (i / segPerArc) * (Math.PI / 2);
      pts.push([ox + Math.cos(a) * r, oz + Math.sin(a) * r]);
    }
  }
  // the arcs above go in +angle order, i.e. from +x towards +z. Reverse so that on the
  // front straight (large z) trains run left-to-right (+x) as seen from the front edge.
  return pts.reverse();
}
