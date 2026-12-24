// Allan's Railway – main: renderer, cameras, loop, saving.
import * as THREE from 'three';
import { preloadHiFi } from './hifi.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildLayout } from './layout.js';
import { Railway } from './trains.js';
import { AudioEngine } from './audio.js';
import { Smoke } from './smoke.js';
import { ENGINES, TRAIN_TYPES, engineById } from './roster.js';
import { S, M } from './models.js';
import { UI } from './ui.js';
import { FOCUS } from './nature.js';
import { Daylight } from './daylight.js';
import { useMatte } from './matte.js';
import { Jobs } from './jobs.js';
import { stopPoint } from './trains.js';
import { THEMES, currentTheme, saveKey, LAYOUT_KEY } from './themes.js';

export const VERSION = '3.2';
const SETTINGS_KEY = 'allans-railway-settings'; // sound, time of day and help: the same on every layout
const MAX_TRAINS = 9;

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
    this.controls.addEventListener('start', () => (this.dragging = true));
    this.controls.addEventListener('end', () => { this.dragging = false; this.ownAngle = true; this.followAz = null; this.dragT = 1.5; });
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
    M.glass().userData.live = true; // glows at night
    useMatte(this.layout.group);
    for (const o of this.layout.sky.group.children) if (o.isMesh) o.renderOrder = 0.7;
    this.railway = new Railway(this.layout);
    this.scene.add(this.railway.group);
    this.smoke = new Smoke(this.scene);
    this.audio = new AudioEngine();
    this.daylight = new Daylight(this);
    this.jobs = new Jobs(this);
    this.addMarker();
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
    this.hemi = new THREE.HemisphereLight(0xdceaff, 0x77694a, 1.35);
    this.scene.add(this.hemi);
    const sun = new THREE.DirectionalLight(0xffedd2, 2.75);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 50;
    sun.shadow.camera.far = 1900;
    sun.shadow.radius = 2.2;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    this.sunDir = new THREE.Vector3(-0.5, 0.8, 0.4).normalize();
    this.shadowHalf = 0;
  }
  // point the shadow map at what the camera sees: close views get crisp shadows for the same cost
  aimShadows() {
    const cam = this.camera, c = this._sc || (this._sc = new THREE.Vector3()), f = this._sf || (this._sf = new THREE.Vector3());
    let half = 430;
    if (this.view === 'layout' || this.view === 'follow') {
      const d = cam.position.distanceTo(this.controls.target);
      half = d < 90 ? 95 : d < 150 ? 150 : d < 260 ? 250 : 430;
      c.copy(this.controls.target);
      if (half < 430) c.addScaledVector(cam.getWorldDirection(f).setY(0).normalize(), half * 0.35);
    } else {
      half = 170;
      cam.getWorldDirection(f).setY(0).normalize();
      c.copy(cam.position).addScaledVector(f, 125);
    }
    if (half === 430) c.set(0, 0, 0);
    const sh = this.sun.shadow, sc = sh.camera;
    if (half !== this.shadowHalf) {
      this.shadowHalf = half;
      sc.left = -half;
      sc.right = half;
      sc.top = half === 430 ? 330 : half;
      sc.bottom = half === 430 ? -330 : -half;
      sc.updateProjectionMatrix();
      sh.normalBias = half < 200 ? 0.12 : 0.5;
      sh.bias = half < 200 ? -0.0004 : -0.0007;
    }
    // move in whole shadow pixels, so edges do not crawl
    const px = (half * 2) / sh.mapSize.x, m = this._sm || (this._sm = new THREE.Matrix4()), q = this._sq || (this._sq = new THREE.Quaternion());
    m.lookAt(this.sunDir, f.set(0, 0, 0), THREE.Object3D.DEFAULT_UP);
    q.setFromRotationMatrix(m);
    c.setY(0).applyQuaternion(q.clone().invert());
    c.x = Math.round(c.x / px) * px;
    c.y = Math.round(c.y / px) * px;
    c.applyQuaternion(q);
    this.sun.target.position.copy(c);
    this.sun.position.copy(c).addScaledVector(this.sunDir, 900);
  }

  // the brass-edged "stop here" board for driver's jobs
  addMarker() {
    const g = new THREE.Group(), m = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 7, 8), m(0xf1eee4));
    post.position.y = 3.5;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const x = cv.getContext('2d');
    x.translate(64, 64);
    x.rotate(Math.PI / 4);
    for (const [c, r] of [['#1c1c1e', 44], ['#f6c945', 39], ['#1c1c1e', 33], ['#f6c945', 29]]) { x.fillStyle = c; x.fillRect(-r, -r, r * 2, r * 2); }
    x.rotate(-Math.PI / 4);
    x.fillStyle = '#1c1c1e';
    x.font = 'bold 25px Arial';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('STOP', 0, 2);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    const board = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
    board.scale.setScalar(5.6);
    board.position.y = 8.6;
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf6c945, transparent: true, opacity: 0.85 }));
    line.position.set(0, 1.0, 0);
    line.name = 'line';
    g.add(post, board, line);
    g.visible = false;
    this.marker = g;
    this.scene.add(g);
  }
  updateMarker() {
    const t = this.jobs.marker(), g = this.marker;
    g.visible = !!t;
    if (!t) return;
    const s = stopPoint(t, t.loop), p = t.loop.pos(s), d = t.loop.tangent(s), side = t.loop.name === 'outer' ? 1 : -1;
    const o = t.loop.name === 'branch' ? 3.9 : t.loop.name === 'outer' ? 3.6 : 3.2;
    const k = t.loop.name === 'branch' ? 1 : side; // on the platform side
    g.position.set(p.x, 0, p.z + k * o);
    g.children[2].position.z = -k * o;
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.frameView();
    this.smoke.setScale(h * this.renderer.getPixelRatio());
  }

  // ---------- trains ----------
  addTrain(engineId, typeKey, loopName) {
    if (this.railway.trains.length >= MAX_TRAINS) return null;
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

  // Allan tapped a train: from Whole layout go to it, in Follow (the view he can turn and zoom)
  pick(t) {
    if (this.view === 'layout') this.view = 'follow';
    this.select(t);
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
          // (an engine away at the Roundhouse is saved back on the branch)
          s: Math.round((t.visit ? this.layout.shed.home : t.s) * 10) / 10,
          speed: t.visit ? 0 : Math.round(t.speed * 10) / 10,
          throttle: t.throttle,
          dir: t.dir,
          state: t.state,
          dwell: t.dwell,
        })),
        selected: this.selected ? this.railway.trains.indexOf(this.selected) : 0,
        view: this.view,
        cam: [this.camera.position.toArray().map((v) => Math.round(v)), this.controls.target.toArray().map((v) => Math.round(v))],
        savedAt: Date.now(),
        time: this.daylight.name,
        volume: this.audio.volume,
        sound: this.audio.enabled,
        helpSeen: this.helpSeen,
      };
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(data));
      const { time, volume, sound, helpSeen } = data;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ time, volume, sound, helpSeen }));
    } catch (e) {}
  }
  load() {
    let data = null;
    try {
      data = JSON.parse(localStorage.getItem(this.SAVE_KEY) || 'null');
    } catch (e) {}
    // an empty list is a railway he cleared himself: leave it empty. Damaged entries are skipped.
    const num = (v, d) => (Number.isFinite(v) ? v : d);
    const put = (list) => {
      for (const item of list) {
        const e = item && engineById(item.id);
        if (!e) continue;
        const loop = item.loop === 'main' || this.railway.loops[item.loop] ? item.loop : undefined;
        const t = this.railway.add(e, TRAIN_TYPES[item.type] ? item.type : e.defaultTrain, loop);
        if (!t) continue;
        if (item.auto === false) t.auto = false;
        if (Number.isFinite(item.s)) {
          t.s = t.loop.wrap(item.s);
          t.speed = num(item.speed, 0);
          t.throttle = Math.max(0, Math.min(1, num(item.throttle, 0)));
          t.dir = item.dir === -1 ? -1 : 1;
          t.state = ['run', 'stopping', 'dwell'].includes(item.state) ? item.state : 'run';
          t.dwell = num(item.dwell, 0);
          t.place();
        }
      }
    };
    const saved = data && Array.isArray(data.trains) ? data.trains : null;
    if (saved) put(saved);
    this.resumed = !!saved && (!saved.length || this.railway.trains.length > 0);
    if (!this.resumed) put(this.theme.trains);
    this.railway.untangle();
    this.restore = this.resumed ? { selected: data.selected, view: data.view, cam: data.cam } : null;
    let set = null;
    try {
      set = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    } catch (e) {}
    set = set || data; // saves from before v3.2 kept these with each layout
    if (set) {
      this.audio.volume = Math.max(0, Math.min(1, num(set.volume, 0.8)));
      this.audio.enabled = set.sound ?? true;
      this.helpSeen = !!set.helpSeen;
      if (['day', 'evening', 'night'].includes(set.time)) this.daylight.set(set.time, true);
    }
    this.selected = this.railway.trains.find((t) => t.engine.id === 'x10-1076') || this.railway.trains[0] || null;
    if (this.restore && this.railway.trains[this.restore.selected]) this.selected = this.railway.trains[this.restore.selected];
  }
  applyRestore() {
    const r = this.restore;
    if (!r) return;
    const ok = (p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
    if (!['layout', 'follow', 'trackside', 'cab'].includes(r.view)) r.view = 'layout';
    if (r.view === 'layout' && Array.isArray(r.cam) && ok(r.cam[0]) && ok(r.cam[1])) {
      this.camera.position.fromArray(r.cam[0]);
      this.controls.target.fromArray(r.cam[1]);
      this.controls.update();
    } else if (r.view !== 'layout') this.setView(r.view);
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
  // v2 put the picture in the middle of the screen, half behind the controller. This moves the
  // middle of the picture to the middle of the free space.
  freeArea() {
    const w = window.innerWidth, h = window.innerHeight, box = (id) => { const e = document.getElementById(id); return e ? e.getBoundingClientRect() : null; };
    const p = box('panel'), s = box('strip'), b = box('topbar');
    const open = p && p.width && !document.getElementById('panel').classList.contains('collapsed') && w > h;
    return { l: 0, r: open ? p.left - 6 : w, t: b ? b.bottom : 0, b: s && s.height ? s.top : h };
  }
  frameView() {
    const w = window.innerWidth, h = window.innerHeight, f = this.freeArea();
    const x = w / 2 - (f.l + f.r) / 2, y = h / 2 - (f.t + f.b) / 2;
    const at = this.frameAt || (this.frameAt = { x, y });
    at.x = x;
    at.y = this.view === 'cab' ? 0 : y;
    this.camera.setViewOffset(w, h, at.x, at.y, w, h);
    this.free = f;
  }
  setOverview(instant) {
    this.view = 'layout';
    this.controls.enabled = true;
    const portrait = window.innerWidth < window.innerHeight;
    // step back just far enough for the whole board to fit the free space
    this.frameView();
    const f = this.free, dir = new THREE.Vector3(0, 0.76, 0.65).normalize(), target = new THREE.Vector3(0, 0, -20);
    const cam = this.camera.clone(), v = new THREE.Vector3();
    cam.fov = 42;
    cam.clearViewOffset();
    let d = 420;
    for (; d < 1090; d += 10) {
      cam.position.copy(target).addScaledVector(dir, d);
      cam.lookAt(target);
      cam.updateMatrixWorld();
      let ok = true;
      for (const [x, z] of [[-322, 200], [322, 200], [-322, -150], [322, -150], [0, 205]]) {
        v.set(x, 0, z).project(cam);
        if (Math.abs(v.x) * window.innerWidth > f.r - f.l || (v.y < 0 && -v.y * window.innerHeight > f.b - f.t)) ok = false;
      }
      if (ok) break;
    }
    this.flyTo(target.clone().addScaledVector(dir, d), target, instant);
  }
  setView(v) {
    this.view = v;
    this.frameView();
    this.layout.setInside(v === 'cab' || v === 'trackside');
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
    if (v === 'layout') { this.setOverview(); this.ui && this.ui.refresh(); return; }
    if (!this.selected) return;
    if (v === 'follow') {
      this.ownAngle = false;
      this.hillLift = 0;
      const p = this.locoPos(this.selected);
      // from the front quarter, on the side that looks towards the painted sky, close enough to see the rods
      const d = this.selected.track.tangent(this.selected.ts), side = d.x >= 0 ? 1 : -1;
      const n = new THREE.Vector3(-d.z * side, 0, d.x * side);
      if (n.z < 0) n.negate();
      const off = d.clone().multiplyScalar(31).addScaledVector(n, 47).setY(11.5);
      p.y += 4.5;
      this.flyTo(p.clone().add(off), p);
    }
    this.followAz = null;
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
      if (this.view === 'follow' && this.selected) a.t1 = this.locoPos(this.selected).setY(4.5);
      this.camera.position.lerpVectors(a.p0, a.p1, e);
      this.controls.target.lerpVectors(a.t0, a.t1, e);
      if (a.k >= 1) this.camAnim = null;
    }
    const t = this.selected;
    if (this.view === 'follow' && t && !this.camAnim) {
      const p = this.locoPos(t);
      p.y = 4.5;
      const delta = p.clone().sub(this.controls.target);
      this.controls.target.add(delta);
      this.camera.position.add(delta);
      this.swing(t, dt);
      this.clearHill(t, dt);
    }
    if (this.view === 'cab' && t) {
      // Driver's view: the driver leans out of the cab on the right-hand side, above the
      // footplate, so the boiler, cab roof and tender never block the view. Running
      // backwards, the view moves to the back of the train (the guard's view).
      const L = t.track;
      if (Math.abs(t.speed) > 0.3) this.cabDir = t.speed < 0 ? -1 : 1;
      const dir = this.cabDir || 1;
      const s0 = new THREE.Vector3(), tg = new THREE.Vector3();
      let sEye, side, height;
      if (dir > 0) {
        const cv = t.vehicles.find((v) => v.isLoco && v.cabEye) || t.vehicles[0];
        sEye = t.ts - cv.offset - cv.length / 2 + (cv.cabEye ? (cv.cabEye.x + (cv.cabLean || 0)) * S : cv.length * 0.3);
        side = 2.15 * S; // the side that keeps the engine clear of the controller panel
        height = 4.3 * S;
      } else {
        sEye = t.ts - (t.visit ? t.visit.el : t.length) - 1.5;
        side = 0;
        height = 4.6 * S;
      }
      L.pos(sEye, s0);
      L.tangent(sEye, tg);
      const eye = new THREE.Vector3(s0.x - tg.z * side, height, s0.z + tg.x * side);
      const ahead = L.pos(sEye + dir * 70);
      if (t.visit && t.visit.turn) {
        // on the turntable: look along the engine as it swings round
        const g = (t.vehicles.find((v) => v.isLoco) || t.vehicles[0]).group, c = Math.cos(g.rotation.y), s = -Math.sin(g.rotation.y);
        eye.set(g.position.x - c * 1.5 - s * side, height, g.position.z - s * 1.5 + c * side);
        ahead.set(eye.x + c * 70, 0, eye.z + s * 70);
      }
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
      const L = t.track, p = this.locoPos(t), dir = t.speed < -0.1 ? -1 : 1, ts = t.ts;
      let need = !this.trackside;
      if (this.trackside) {
        const far = this.trackside.pos.distanceTo(p), before = this.trackside.far ?? far;
        this.trackside.far = far;
        if (far > before && far > 85) this.trackside.passed += dt;
        need = this.trackside.passed > 1.2 || far > 260 || this.trackside.path !== L || (this.trackside.hidden > 2.5 && Math.abs(t.speed) > 1);
        this.trackside.hidden = this.inTunnel(t) ? this.trackside.hidden + dt : 0;
        this.trackside.rock = !this.inTunnel(t) && this.hillInWay(this.trackside.pos, p.clone().setY(4)) > 0 ? this.trackside.rock + dt : 0;
        if (this.trackside.rock > 0.3 && this.trackside.age > 2) need = true;
        this.trackside.age += dt;
      }
      const old = this.trackside;
      if (old && old.path === L && (old.wait = (old.wait || 0) - dt) > 0) need = false;
      const spot = need ? this.findTrackside(t, L, ts, dir) : null;
      // about to go into the tunnel, and no spot ahead can see it: stay and watch it go in
      if (need && old && old.path === L && !this.inTunnel(t) && this.hillInWay(spot, p.clone().setY(4)) > 0) {
        need = false;
        old.wait = 0.7;
      }
      if (need) {
        this.trackside = { path: L, pos: spot, passed: 0, hidden: 0, rock: 0, age: 0 };
        this.camera.position.copy(spot);
      }
      const look = p.clone();
      look.y = 3;
      const m = new THREE.Matrix4().lookAt(this.camera.position, look, new THREE.Vector3(0, 1, 0));
      this.camera.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m), need ? 1 : Math.min(1, dt * 4));
      // like a photographer with a zoom lens: a train far off still fills the frame
      const want = Math.min(42, Math.max(17, 2 * Math.atan(15 / Math.max(1, p.distanceTo(this.camera.position))) * 57.3));
      this.camera.fov += (want - this.camera.fov) * (need ? 1 : Math.min(1, dt * 1.5));
      this.camera.updateProjectionMatrix();
    }
    if (this.controls.enabled) this.controls.update();
    // scenery in front of the chosen engine turns see-through
    const show = (this.view === 'follow' || this.view === 'trackside') && t && !this.inTunnel(t);
    FOCUS.on.value += ((show ? 1 : 0) - FOCUS.on.value) * Math.min(1, dt * 6);
    if (t) FOCUS.pos.value.copy(this.locoPos(t)).setY(2.4);
  }

  // is the hill between two spots? (0 = clear, else how far the line would have to be raised at the camera end)
  hillInWay(c, p) {
    const n = Math.ceil(Math.hypot(c.x - p.x, c.z - p.z) / 4);
    let up = 0;
    for (let i = 1; i <= n; i++) {
      const k = i / n, y = p.y + (c.y - p.y) * k;
      up = Math.max(up, (this.layout.hillTop(p.x + (c.x - p.x) * k, p.z + (c.z - p.z) * k) + 1.5 - y) / Math.max(0.35, k));
    }
    return up;
  }
  // Follow: rise over the hill when it hides the engine, and come down again afterwards
  clearHill(t, dt) {
    const c = this.camera.position, p = this.locoPos(t), was = this.hillLift || 0;
    p.y = 4.5;
    c.y -= was;
    const over = this.layout.hillTop(c.x, c.z) + 5 - c.y;
    const want = Math.min(70, Math.max(0, over, this.inTunnel(t) ? 0 : this.hillInWay(c, p)));
    this.hillLift = was + (want - was) * Math.min(1, dt * (want > was ? 6 : 1.2));
    c.y += this.hillLift;
  }

  // Follow: when the line curves so that we would look along the train, swing gently round to its side again.
  // It keeps the side Allan picked by dragging, and never moves while his finger is down.
  swing(t, dt) {
    if (this.dragging || (this.dragT = (this.dragT || 0) - dt) > 0) return;
    const c = this.camera.position, o = this.controls.target, az = Math.atan2(c.z - o.z, c.x - o.x);
    if (this.followAz == null) this.followAz = az;
    const d = t.track.tangent(t.ts), hd = Math.atan2(d.z, d.x), W = (a) => Math.atan2(Math.sin(a), Math.cos(a)), LIM = 0.95;
    let want = this.followAz;
    if (!this.ownAngle) {
      // nobody has picked an angle: stay ahead of the engine, looking back along the train
      const f = t.speed < -0.3 ? hd + Math.PI : hd, r = W(az - f), side = r < 0 ? -1 : 1;
      want = f + side * Math.min(1.3, Math.max(0.8, Math.abs(r)));
      this.followAz = want;
    }
    const rel = W(want - hd), al = Math.abs(rel);
    if (al < LIM || al > Math.PI - LIM) {
      const mid = al < LIM ? hd : hd + Math.PI, A = mid + LIM, B = mid - LIM, k = (a) => Math.abs(W(a - this.followAz)) + 0.8 * Math.abs(W(a - az));
      want = k(A) < k(B) ? A : B;
    }
    const turn = W(want - az), goal = Math.sign(turn) * Math.min(0.55, Math.abs(turn) * 0.9);
    this.swingV = (this.swingV || 0) + (goal - (this.swingV || 0)) * Math.min(1, dt * 2);
    const a = this.swingV * dt, x = c.x - o.x, z = c.z - o.z, cs = Math.cos(a), sn = Math.sin(a);
    c.x = o.x + x * cs - z * sn;
    c.z = o.z + x * sn + z * cs;
  }

  inTunnel(t) {
    const b = this.layout.tunnelBounds.find((x) => x[0] === t.loop), p = this.locoPos(t);
    return !!b && !t.visit && t.s > b[1] && t.s < b[2] && p.z < 0;
  }
  // try spots beside the line ahead and keep the best: sky or hills behind the train, nothing in the way
  findTrackside(t, L, ts, dir) {
    let best = null;
    const a = new THREE.Vector3(), tg = new THREE.Vector3(), q = new THREE.Vector3();
    const now = this.inTunnel(t) ? null : this.locoPos(t).setY(4), top = this.layout.hillTop;
    for (const ahead of [70, 95, 120, 150, 40, 20]) for (const side of [-1, 1]) for (const [off, h] of [[15, 5.2], [21, 7], [28, 10]]) {
      const s = ts + dir * ahead;
      L.pos(s, a);
      L.tangent(s, tg);
      const pos = new THREE.Vector3(a.x - tg.z * off * side, h, a.z + tg.x * off * side);
      if (Math.abs(pos.x) > 352 || Math.abs(pos.z) > 218) continue;
      if (top(pos.x, pos.z) > h - 2.5) continue; // never inside the hill
      let sc = pos.z > a.z ? 14 : -14; // facing the back of the board
      if (now && this.hillInWay(pos, now) > 0) sc -= 120;
      let near = 1e9;
      for (const M of Object.values(this.layout.loops)) near = Math.min(near, M.nearest(pos.x, pos.z).d);
      if (near < 6) sc -= 40;
      if (Math.abs(pos.z - 178) < 26 && Math.abs(pos.x) < 108) sc -= pos.z > 180 ? 16 : 60;
      if (Math.abs(pos.z - 74) < 11 && Math.abs(pos.x - 60) < 52) sc -= 40;
      const hl = this.layout.hill;
      if (((pos.x - hl.x) / hl.rx) ** 2 + ((pos.z - hl.z) / hl.rz) ** 2 < 1) sc -= 60;
      // trees between here and the train as it comes past
      for (const k of [0.25, 0.6, 1, 1.25]) {
        L.pos(ts + dir * ahead * k, q);
        if (this.hillInWay(pos, q.setY(4)) > 0) sc -= 12;
        const dx = q.x - pos.x, dz = q.z - pos.z, l2 = dx * dx + dz * dz || 1;
        for (const [x, z, tk] of this.layout.trees) {
          const u = ((x - pos.x) * dx + (z - pos.z) * dz) / l2;
          if (u < -0.05 || u > 1) continue;
          const d = Math.hypot(x - pos.x - dx * u, z - pos.z - dz * u);
          if (d < 4 * tk) sc -= 3.5;
          if (u < 0.12 && Math.hypot(x - pos.x, z - pos.z) < 7) sc -= 12;
        }
      }
      sc -= Math.abs(ahead - 95) * 0.03;
      if (!best || sc > best.sc) best = { sc, pos };
    }
    return best ? best.pos : a.clone().setY(9);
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
        this.pick(best.t);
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
    for (const t of this.railway.trains) {
      t.stopT = Math.max(0, (t.stopT || 0) - dt);
      if (!t.emergency) continue;
      if (!t.stopT) {
        this.ui.toast(`Emergency stop! ${t.engine.number} was too close to ${t.emergency}.`);
        t.events.push('whistle');
      }
      t.stopT = 3;
      t.emergency = null;
    }
    // smoke
    for (const t of this.railway.trains) {
      const isSteam = t.engine.kind === 'steam';
      for (const v of t.vehicles) {
        for (const c of v.chimneys) {
          const p = c.clone();
          v.inner.localToWorld(p);
          if (isSteam) {
            if (t.events.includes('chuff')) this.smoke.puff(p, 'coal', t.working || 0.2, t.speed * Math.cos(v.group.rotation.y), -t.speed * Math.sin(v.group.rotation.y));
            else if (Math.random() < dt * 2.2) this.smoke.puff(p, 'coal', 0.05);
            if (t.visit && t.visit.phase === 'water' && Math.random() < dt * 9) this.smoke.puff(p.clone().setY(p.y - 1), 'steamWhite', 0.15);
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
    this.jobs.update(dt);
    this.updateMarker();
    this.ui.tags();
    this.daylight.update(dt);
    this.aimShadows();
    this.audio.crossingBell(dt, this.layout.life.crossing, this.camera);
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
    // the way out if a save ever stops the game: set it aside and begin this layout again
    document.getElementById('fatal-fresh').onclick = () => {
      try {
        const k = saveKey(currentTheme());
        localStorage.setItem(k + ':broken', localStorage.getItem(k) || '');
        localStorage.removeItem(k);
      } catch (x) {}
      location.reload();
    };
    console.error(e);
  }
});
// keep a full copy of the game on the iPad, so it opens with no internet (see sw.js)
// (not on this PC's own test server, where it would hide a fresh build; add ?offline to test it)
if ('serviceWorker' in navigator && window.isSecureContext && (!/^(localhost|127\.)/.test(location.hostname) || location.search === '?offline')) {
  window.addEventListener('load', () => setTimeout(() => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch((e) => console.warn('Offline copy not made:', e)), 4000));
}
export { ENGINES };
