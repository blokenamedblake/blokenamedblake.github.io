// Allan's Railway – main: renderer, cameras, loop, saving.
import * as THREE from 'three';
import { preloadHiFi } from './hifi.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildLayout } from './layout.js';
import { Railway } from './trains.js';
import { AudioEngine } from './audio.js';
import { Smoke } from './smoke.js';
import { ENGINES, engineById } from './roster.js';
import { S } from './models.js';
import { UI } from './ui.js';
import { THEMES, currentTheme, saveKey, LAYOUT_KEY } from './themes.js';

export const VERSION = '1.10';

class App {
  constructor() {
    const canvas = document.getElementById('scene');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    // soft room reflections, so paint, brass and rails catch the light like real models
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.32;
    pmrem.dispose();
    this.scene.background = new THREE.Color(0x2b2a26);
    this.scene.fog = new THREE.Fog(0x2b2a26, 1400, 2600);
    this.camera = new THREE.PerspectiveCamera(42, 1, 1, 5000);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 18;
    this.controls.maxDistance = 1100;
    this.controls.maxPolarAngle = Math.PI * 0.47;
    this.controls.rotateSpeed = 0.6;
    this.controls.zoomSpeed = 0.9;
    this.controls.screenSpacePanning = false;

    this.addLights();
    this.theme = currentTheme();
    this.SAVE_KEY = saveKey(this.theme);
    this.layout = buildLayout(this.scene, this.theme);
    this.railway = new Railway(this.layout);
    this.scene.add(this.railway.group);
    this.smoke = new Smoke(this.scene);
    this.audio = new AudioEngine();
    this.view = 'layout';
    this.selected = null;
    this.camAnim = null;
    this.trackside = null;

    this.load();
    this.ui = new UI(this);
    this.setOverview(true);
    this.applyRestore();
    // save every few seconds and whenever the iPad hides the page
    this.saveT = 0;
    const saveNow = () => this.save();
    window.addEventListener('pagehide', saveNow);
    document.addEventListener('visibilitychange', () => document.hidden && saveNow());
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 200));
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.audio.ctx) this.audio.ctx.resume();
    });
    this.setupPicking(canvas);
    this.clock = new THREE.Clock();
    this.fpsT = 0;
    this.fpsN = 0;
    this.perfChecked = false;
    this.renderer.setAnimationLoop(() => this.frame());
  }

  addLights() {
    const hemi = new THREE.HemisphereLight(0xdfe9ff, 0x5a4a30, 0.7);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe4bf, 2.5);
    sun.position.set(-380, 700, 320);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -430;
    sc.right = 430;
    sc.top = 300;
    sc.bottom = -300;
    sc.near = 100;
    sc.far = 1600;
    sun.shadow.bias = -0.0006;
    sun.shadow.radius = 2.5; // soft edges (PCF, 5 taps)
    sun.shadow.normalBias = 0.6;
    this.scene.add(sun);
    this.sun = sun;
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.45);
    fill.position.set(500, 300, -200);
    this.scene.add(fill);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.smoke.setScale(h * this.renderer.getPixelRatio());
  }

  // ---------- trains ----------
  addTrain(engineId, typeKey, loopName) {
    const e = engineById(engineId);
    const t = this.railway.add(e, typeKey || e.defaultTrain, loopName);
    if (t) {
      this.select(t);
      this.save();
    }
    return t;
  }
  removeTrain(t) {
    this.audio.stopHorn(t);
    this.audio.dropVoice(t);
    this.railway.remove(t);
    if (this.selected === t) this.select(this.railway.trains[0] || null);
    this.save();
  }
  select(t) {
    this.selected = t;
    if (this.view === 'follow' || this.view === 'cab' || this.view === 'trackside') this.setView(this.view);
    this.ui && this.ui.refresh();
  }

  save() {
    try {
      const data = {
        v: VERSION,
        trains: this.railway.trains.map((t) => ({
          id: t.engine.id,
          type: t.typeKey,
          loop: t.loop.name,
          auto: t.auto,
          // where each train is and what it is doing, so Allan carries on where he left off
          s: Math.round(t.s * 10) / 10,
          speed: Math.round(t.speed * 10) / 10,
          throttle: t.throttle,
          dir: t.dir,
          state: t.state,
          dwell: t.dwell,
        })),
        selected: this.selected ? this.railway.trains.indexOf(this.selected) : 0,
        view: this.view,
        cam: [this.camera.position.toArray().map((v) => Math.round(v)), this.controls.target.toArray().map((v) => Math.round(v))],
        savedAt: Date.now(),
        volume: this.audio.volume,
        sound: this.audio.enabled,
        helpSeen: this.helpSeen,
      };
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(data));
    } catch (e) {}
  }
  load() {
    let data = null;
    try {
      data = JSON.parse(localStorage.getItem(this.SAVE_KEY) || 'null');
    } catch (e) {}
    const list = data && data.trains && data.trains.length ? data.trains : this.theme.trains;
    for (const item of list) {
      const e = engineById(item.id);
      if (!e) continue;
      const t = this.railway.add(e, item.type || e.defaultTrain, item.loop);
      if (!t) continue;
      if (item.auto === false) t.auto = false;
      if (typeof item.s === 'number') {
        t.s = t.loop.wrap(item.s);
        t.speed = item.speed || 0;
        t.throttle = item.throttle || 0;
        t.dir = item.dir || 1;
        t.state = item.state || 'run';
        t.dwell = item.dwell || 0;
        t.place();
      }
    }
    this.resumed = !!(data && data.trains && data.trains.length);
    this.restore = data && data.trains && data.trains.length ? { selected: data.selected, view: data.view, cam: data.cam } : null;
    if (data) {
      this.audio.volume = data.volume ?? 0.8;
      this.audio.enabled = data.sound ?? true;
      this.helpSeen = !!data.helpSeen;
    }
    this.selected = this.railway.trains.find((t) => t.engine.id === 'x10-1076') || this.railway.trains[0] || null;
    if (this.restore && this.railway.trains[this.restore.selected]) this.selected = this.railway.trains[this.restore.selected];
  }
  applyRestore() {
    const r = this.restore;
    if (!r) return;
    if (r.view === 'layout' && r.cam) {
      this.camera.position.fromArray(r.cam[0]);
      this.controls.target.fromArray(r.cam[1]);
      this.controls.update();
    } else if (r.view && r.view !== 'layout') this.setView(r.view);
    this.restore = null;
  }
  // swap to another state's layout: save this one, remember the choice, and reload
  switchLayout(id) {
    if (!THEMES[id] || id === this.theme.id) return;
    this.save();
    try {
      localStorage.setItem(LAYOUT_KEY, id);
    } catch (e) {}
    location.reload();
  }
  resetLayout() {
    for (const t of [...this.railway.trains]) this.removeTrain(t);
    for (const item of this.theme.trains) this.railway.add(engineById(item.id), item.type, item.loop);
    this.select(this.railway.trains[0]);
    this.save();
  }

  // ---------- cameras ----------
  setOverview(instant) {
    this.view = 'layout';
    this.controls.enabled = true;
    const portrait = window.innerWidth < window.innerHeight;
    this.flyTo(portrait ? new THREE.Vector3(0, 820, 760) : new THREE.Vector3(0, 430, 560), new THREE.Vector3(0, 0, portrait ? 60 : 10), instant);
  }
  setView(v) {
    this.view = v;
    const fov = v === 'cab' ? 62 : 42;
    if (this.camera.fov !== fov) {
      this.camera.fov = fov;
      this.camera.near = v === 'cab' ? 0.4 : 1;
      this.camera.updateProjectionMatrix();
    }
    if (v === 'cab') {
      this.cabSnap = true;
      this.cabDir = 0;
      this.camAnim = null;
    }
    this.controls.enabled = v === 'layout' || v === 'follow';
    if (v === 'layout') return this.setOverview();
    if (!this.selected) return;
    if (v === 'follow') {
      const p = this.locoPos(this.selected);
      const off = new THREE.Vector3(60, 45, 75);
      this.flyTo(p.clone().add(off), p);
    }
    if (v === 'trackside') this.trackside = null;
    this.ui && this.ui.refresh();
  }
  flyTo(pos, target, instant) {
    if (instant) {
      this.camera.position.copy(pos);
      this.controls.target.copy(target);
      this.controls.update();
      return;
    }
    this.camAnim = { p0: this.camera.position.clone(), t0: this.controls.target.clone(), p1: pos, t1: target, k: 0 };
  }
  locoPos(t, out = new THREE.Vector3()) {
    const loco = t.vehicles.find((v) => v.isLoco) || t.vehicles[0];
    return out.copy(loco.group.position);
  }

  updateCamera(dt) {
    if (this.camAnim) {
      const a = this.camAnim;
      a.k = Math.min(1, a.k + dt / 1.1);
      const e = a.k < 0.5 ? 2 * a.k * a.k : 1 - Math.pow(-2 * a.k + 2, 2) / 2;
      if (this.view === 'follow' && this.selected) a.t1 = this.locoPos(this.selected);
      this.camera.position.lerpVectors(a.p0, a.p1, e);
      this.controls.target.lerpVectors(a.t0, a.t1, e);
      if (a.k >= 1) this.camAnim = null;
    }
    const t = this.selected;
    if (this.view === 'follow' && t && !this.camAnim) {
      const p = this.locoPos(t);
      const delta = p.clone().sub(this.controls.target);
      this.controls.target.add(delta);
      this.camera.position.add(delta);
    }
    if (this.view === 'cab' && t) {
      // Driver's view: the driver leans out of the cab on the right-hand side, above the
      // footplate, so the boiler, cab roof and tender never block the view. Running
      // backwards, the view moves to the back of the train (the guard's view).
      const L = t.loop;
      if (Math.abs(t.speed) > 0.3) this.cabDir = t.speed < 0 ? -1 : 1;
      const dir = this.cabDir || 1;
      const s0 = new THREE.Vector3(), tg = new THREE.Vector3();
      let sEye, side, height;
      if (dir > 0) {
        const cv = t.vehicles.find((v) => v.isLoco && v.cabEye) || t.vehicles[0];
        sEye = t.s - cv.offset - cv.length / 2 + (cv.cabEye ? cv.cabEye.x * S : cv.length * 0.3);
        side = 2.15 * S; // the side that keeps the engine clear of the controller panel
        height = 4.3 * S;
      } else {
        sEye = t.s - t.length - 1.5;
        side = 0;
        height = 4.6 * S;
      }
      L.pos(sEye, s0);
      L.tangent(sEye, tg);
      const eye = new THREE.Vector3(s0.x - tg.z * side, height, s0.z + tg.x * side);
      const ahead = L.pos(sEye + dir * 70);
      ahead.y = window.innerWidth < window.innerHeight ? -9 : 0;
      this.camera.position.copy(eye);
      const look = new THREE.Matrix4().lookAt(eye, ahead, new THREE.Vector3(0, 1, 0));
      const q = new THREE.Quaternion().setFromRotationMatrix(look);
      if (this.cabSnap) this.camera.quaternion.copy(q);
      else this.camera.quaternion.slerp(q, Math.min(1, dt * 5));
      this.cabSnap = false;
      this.camAnim = null;
    }
    if (this.view === 'trackside' && t) {
      const L = t.loop;
      const p = this.locoPos(t);
      const dir = t.speed < -0.1 ? -1 : 1;
      let need = !this.trackside;
      if (this.trackside) {
        const ahead = L.wrap((this.trackside.s - t.s) * dir);
        const gone = ahead > L.length / 2 && this.trackside.pos.distanceTo(p) > 110;
        if (gone) this.trackside.passed += dt;
        need = this.trackside.passed > 1.5 || this.trackside.pos.distanceTo(p) > 320;
      }
      if (need) {
        // stand beside the line ahead of the train
        const s = L.wrap(t.s + dir * 140);
        const q = L.pos(s), tg = L.tangent(s);
        const side = Math.random() < 0.5 ? 1 : -1;
        this.trackside = { s, pos: new THREE.Vector3(q.x - tg.z * 16 * side, 5.5, q.z + tg.x * 16 * side), passed: 0 };
        this.camera.position.copy(this.trackside.pos);
      }
      const look = p.clone();
      look.y = 3;
      const m = new THREE.Matrix4().lookAt(this.camera.position, look, new THREE.Vector3(0, 1, 0));
      this.camera.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m), need ? 1 : Math.min(1, dt * 4));
    }
    if (this.controls.enabled) this.controls.update();
  }

  setupPicking(canvas) {
    const ray = new THREE.Raycaster();
    let down = null;
    canvas.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY, t: performance.now() }));
    canvas.addEventListener('pointerup', (e) => {
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (moved > 8 || performance.now() - down.t > 450) return;
      const m = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      ray.setFromCamera(m, this.camera);
      let best = null;
      for (const t of this.railway.trains) {
        const hit = ray.intersectObject(t.group, true)[0];
        if (hit && (!best || hit.distance < best.d)) best = { t, d: hit.distance };
      }
      if (best) {
        this.select(best.t);
        this.ui.flash(best.t);
      }
    });
  }

  frame() {
    const dt = Math.min(0.05, this.clock.getDelta());
    for (const f of this.layout.animate) f(dt);
    this.saveT += dt;
    if (this.saveT > 5) {
      this.saveT = 0;
      this.save();
    }
    this.railway.update(dt);
    // smoke
    for (const t of this.railway.trains) {
      const isSteam = t.engine.kind === 'steam';
      for (const v of t.vehicles) {
        for (const c of v.chimneys) {
          const p = c.clone();
          v.inner.localToWorld(p);
          if (isSteam) {
            if (t.events.includes('chuff')) this.smoke.puff(p, 'coal', t.working || 0.2, t.speed * Math.cos(v.group.rotation.y), -t.speed * Math.sin(v.group.rotation.y));
            else if (Math.random() < dt * 1.2) this.smoke.puff(p, 'coal', 0.05);
            if (t.cocksT && performance.now() - t.cocksT < 300 && Math.random() < 0.5) {
              const q = p.clone();
              q.y = 1.2;
              this.smoke.puff(q, 'steamWhite', 0.2);
            }
          } else if (t.engine.kind === 'diesel' && t.notch > 0.2 && Math.random() < dt * 10 * t.notch) {
            this.smoke.puff(p, 'diesel', t.notch);
          }
        }
      }
      if (isSteam && t.whistling && Math.random() < 0.6) {
        const v = t.vehicles.find((x) => x.chimneys.length);
        if (v) {
          const p = v.chimneys[0].clone();
          p.x -= 1.2;
          v.inner.localToWorld(p);
          this.smoke.puff(p, 'steamWhite', 0.3);
        }
      }
    }
    this.smoke.update(dt);
    this.updateCamera(dt);
    this.audio.update(dt, this.railway.trains, this.camera, this.view === 'cab' || this.view === 'follow' ? this.selected?.id : null);
    this.renderer.render(this.scene, this.camera);
    this.ui.tick(dt);
    // performance guard: if the iPad struggles, drop resolution and shadow detail once
    this.fpsT += dt;
    this.fpsN++;
    if (!this.perfChecked && this.fpsT > 4) {
      const fps = this.fpsN / this.fpsT;
      this.perfChecked = true;
      if (fps < 40 && this.pixelRatio > 1.2) {
        this.pixelRatio = 1.2;
        this.renderer.setPixelRatio(1.2);
        this.sun.shadow.mapSize.set(1024, 1024);
        this.sun.shadow.map?.dispose();
        this.sun.shadow.map = null;
        this.resize();
      }
    }
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  {
    const theme = currentTheme();
    await preloadHiFi(theme, saveKey(theme));
  }
  try {
    window.app = new App();
  } catch (e) {
    document.getElementById('fatal').style.display = 'flex';
    document.getElementById('fatal-msg').textContent = String(e && e.message ? e.message : e);
    console.error(e);
  }
});
export { ENGINES };
