// Allan's Railway v3 – day, evening and night. One button. Changes glide over a few seconds.
import * as THREE from 'three';
import { M } from './models.js';
import { LIT } from './realism.js';
import { setSky } from './matte.js';

const P = {
  day: { sun: 0xffedd2, sunI: 2.75, at: [-400, 640, 330], sky: 0xdceaff, soil: 0x77694a, hemi: 1.35, env: 0.4, exp: 1.06, back: 0xffffff, backE: 0.34, win: 0xffffff, dark: 0 },
  evening: { sun: 0xffa050, sunI: 2.7, at: [-620, 250, 300], sky: 0xa9b2dc, soil: 0x7a5a40, hemi: 0.78, env: 0.26, exp: 1.06, back: 0xffcfae, backE: 0.28, win: 0xffb070, dark: 0.55 },
  night: { sun: 0x8fa8e6, sunI: 0.62, at: [330, 640, 260], sky: 0x5468a8, soil: 0x1e2230, hemi: 0.7, env: 0.12, exp: 1.18, back: 0x5a668e, backE: 0.12, win: 0x1c2748, dark: 1 },
};
export const TIMES = ['day', 'evening', 'night'];

export class Daylight {
  constructor(app) {
    this.app = app;
    this.now = null;
    this.k = 1;
    const s = new THREE.Scene();
    s.name = 'beams';
    this.beams = new Map();
    this.set('day', true);
  }
  set(name, instant) {
    this.name = P[name] ? name : 'day';
    const to = P[this.name], c = (h) => new THREE.Color(h);
    this.to = { ...to, sun: c(to.sun), sky: c(to.sky), soil: c(to.soil), back: c(to.back), win: c(to.win), at: new THREE.Vector3(...to.at) };
    this.from = this.now || this.to;
    this.k = instant ? 1 : 0;
    this.apply(this.k);
  }
  apply(k) {
    const e = k * k * (3 - 2 * k), a = this.from, b = this.to, n = {}, app = this.app;
    for (const q of Object.keys(b)) n[q] = typeof b[q] === 'number' ? a[q] + (b[q] - a[q]) * e : a[q].clone().lerp(b[q], e);
    this.now = n;
    app.sun.color.copy(n.sun);
    app.sun.intensity = n.sunI;
    app.sunDir.copy(n.at).normalize();
    app.hemi.color.copy(n.sky);
    app.hemi.groundColor.copy(n.soil);
    app.hemi.intensity = n.hemi;
    app.scene.environmentIntensity = n.env;
    setSky(n.env);
    app.renderer.toneMappingExposure = n.exp;
    const { sky, room, life, open } = app.layout;
    open.mat.color.copy(n.back).multiplyScalar(0.62 + n.backE);
    open.stars.visible = n.dark > 0.6;
    sky.mat.color.copy(n.back);
    sky.mat.emissive.copy(n.back);
    sky.mat.emissiveIntensity = n.backE;
    sky.stars.visible = n.dark > 0.6;
    sky.stars.material.opacity = Math.max(0, n.dark - 0.6) * 2.2;
    room.winM.color.copy(n.win);
    room.glow.color.setHex(0x3a3630).lerp(new THREE.Color(0xffd9a0), n.dark * 0.8);
    for (const m of LIT) m.emissiveIntensity = n.dark * 0.95;
    const g = M.glass();
    g.emissive.setHex(0xffc070);
    g.emissiveIntensity = n.dark * 0.75;
    life.glow.lamps.color.setHex(0xe9e4d4).lerp(new THREE.Color(0xffe2ae), n.dark);
    life.glow.pools.opacity = n.dark * 0.36;
    life.glow.poolMesh.visible = n.dark > 0.02;
    app.smoke.setLight(0.34 + 0.66 * (1 - n.dark * 0.82), n.dark > 0.3 && n.dark < 0.8 ? 1 : 0);
  }
  // headlight: a glow on the lamp, a soft cone in the air and light on the track ahead
  beam(t) {
    const group = new THREE.Group(), tex = this.app.layout.life.glow.tex;
    const mk = (o) => new THREE.MeshBasicMaterial({ color: 0xffe6b4, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, ...o });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(46, 15).rotateX(-Math.PI / 2), mk({ map: tex, opacity: 0.6 }));
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 8;
    const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 64, 0);
    gr.addColorStop(0, 'rgba(255,255,255,.5)');
    gr.addColorStop(0.4, 'rgba(255,255,255,.12)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 8);
    const ct = new THREE.CanvasTexture(c);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 0.3, 30, 20, 1, true).translate(0, 15, 0).rotateZ(-Math.PI / 2), mk({ map: ct, opacity: 0.16, side: THREE.DoubleSide }));
    const uv = cone.geometry.attributes.uv, ps = cone.geometry.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / 30, 0.5);
    const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xffe9c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    star.scale.setScalar(4.2);
    group.add(pool, cone, star);
    group.userData = { pool, cone, star };
    this.app.scene.add(group);
    return group;
  }
  update(dt) {
    if (this.k < 1) {
      this.k = Math.min(1, this.k + dt / 3);
      this.apply(this.k);
    }
    const on = this.now.dark > 0.25, trains = this.app.railway.trains;
    for (const [t, g] of this.beams) if (!trains.includes(t)) { this.app.scene.remove(g); this.beams.delete(t); }
    for (const t of trains) {
      let g = this.beams.get(t);
      if (!g) { if (!on) continue; this.beams.set(t, (g = this.beam(t))); }
      g.visible = on;
      if (!on) continue;
      const v = t.vehicles[0], a = v.group.rotation.y, c = Math.cos(a), s = -Math.sin(a), p = v.group.position, f = v.length / 2;
      const y = t.isSteam ? 4.1 : 3.3;
      const { pool, cone, star } = g.userData;
      star.position.set(p.x + c * (f + 0.1), y, p.z + s * (f + 0.1));
      cone.position.copy(star.position);
      cone.rotation.set(0, a, -0.06, 'YXZ');
      const L = t.track, q = L.pos(t.ts + 20), h = L.tangent(t.ts + 20);
      if (t.visit && t.visit.turn) q.set(p.x + c * (f + 20), 0, p.z + s * (f + 20));
      pool.position.set(q.x, 1.02, q.z);
      pool.rotation.y = t.visit && t.visit.turn ? a : Math.atan2(-h.z, h.x);
      const k = Math.min(1, (this.now.dark - 0.25) * 1.6);
      pool.material.opacity = 0.62 * k;
      cone.material.opacity = 0.09 * k;
      star.material.opacity = k;
    }
  }
}
