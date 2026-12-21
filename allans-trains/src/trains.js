// Train simulation: movement along loops, automatic safety braking, station stops, signals.
import * as THREE from 'three';
import { buildEngine, buildCar, S } from './models.js';
import { TRAIN_TYPES } from './roster.js';
import { stationS } from './layout.js';

const GAP = 0.25; // cm between vehicles
const SAFETY = 14; // cm kept clear behind the train in front
export const kmhToCms = (kmh) => (kmh / 3.6) * (100 / 87);
export const cmsToKmh = (cms) => (cms * 3.6 * 87) / 100;
const JOINT = 15.7; // rail joint spacing, cm (13.7 m real)

let nextId = 1;
export class Train {
  constructor(engine, typeKey, loop, s) {
    this.id = nextId++;
    this.engine = engine;
    this.typeKey = typeKey;
    this.loop = loop;
    this.s = s;
    this.speed = 0; // cm/s, + = forward
    this.throttle = 0; // 0..1
    this.dir = 1;
    this.auto = true;
    this.state = 'run';
    this.dwell = 0;
    this.travel = 0;
    this.vmax = kmhToCms(engine.maxKmh);
    this.cruise = Math.min(this.vmax * 0.7, kmhToCms(80));
    this.vehicles = [...buildEngine(engine)];
    for (const k of TRAIN_TYPES[typeKey].cars) this.vehicles.push(buildCar(k, engine));
    this.group = new THREE.Group();
    let off = 0;
    for (const v of this.vehicles) {
      v.offset = off;
      off += v.length + (v.gapAfter === 0 ? 0 : GAP);
      this.group.add(v.group);
    }
    this.length = off;
    // bogie offsets for clickety-clack (from front of train)
    this.bogies = [];
    for (const v of this.vehicles) {
      const c = v.offset + v.length / 2;
      this.bogies.push(c - v.pivot, c + v.pivot);
    }
    this.bogieJoint = this.bogies.map(() => 0);
    this.wheelDist = 0;
    this.chuffCount = 0;
    this.whistleCooldown = 0;
    this.notch = 0;
    this._p = new THREE.Vector3();
    this._a = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this.events = [];
    this.place();
  }

  get tail() {
    return this.s - this.length;
  }
  get kmh() {
    return Math.abs(cmsToKmh(this.speed));
  }
  get isSteam() {
    return this.engine.kind === 'steam';
  }

  place() {
    const L = this.loop;
    for (const v of this.vehicles) {
      const c = this.s - v.offset - v.length / 2;
      L.pos(c + v.pivot, this._a);
      L.pos(c - v.pivot, this._b);
      v.group.position.copy(this._a).add(this._b).multiplyScalar(0.5);
      v.group.rotation.y = Math.atan2(-(this._a.z - this._b.z), this._a.x - this._b.x);
    }
  }

  // world position of the loco front and a point for cameras
  frontPos(out = new THREE.Vector3()) {
    return this.loop.pos(this.s, out);
  }
}

export class Railway {
  constructor(layout) {
    this.layout = layout;
    this.loops = layout.loops;
    this.signals = layout.signals;
    this.trains = [];
    this.group = new THREE.Group();
    this.stationS = {};
    for (const L of Object.values(this.loops)) this.stationS[L.name] = stationS(L);
  }

  // find the biggest free gap on a loop and return a front position that centres a train in it
  findSpace(loop, len) {
    const others = this.trains.filter((t) => t.loop === loop);
    if (!others.length) return loop.wrap(this.stationS[loop.name] + len / 2);
    let best = null;
    for (const o of others) {
      // gap from o.front forward to the next train's tail
      let gap = Infinity, nxt = null;
      for (const p of others) {
        const d = loop.wrap(p.tail - o.s);
        if (p !== o && d < gap) {
          gap = d;
          nxt = p;
        }
      }
      if (others.length === 1) gap = loop.length - o.length;
      if (!best || gap > best.gap) best = { gap, from: o.s };
    }
    if (best.gap < len + SAFETY * 2 + 20) return null;
    return loop.wrap(best.from + best.gap / 2 + len / 2);
  }

  add(engine, typeKey, loopName) {
    const order = loopName === 'main' ? this.preferredLoops(engine).filter((l) => l !== this.loops.branch) : loopName ? [this.loops[loopName]] : this.preferredLoops(engine);
    for (const L of order) {
      const len = this.estimateLength(engine, typeKey);
      const s = this.findSpace(L, len);
      if (s === null) continue;
      const t = new Train(engine, typeKey, L, s);
      this.trains.push(t);
      this.group.add(t.group);
      return t;
    }
    return null;
  }
  estimateLength(engine, typeKey) {
    // build once to measure (cheap enough) – cached per combo
    this._lenCache = this._lenCache || {};
    const k = engine.id + typeKey;
    if (!this._lenCache[k]) {
      const t = new Train(engine, typeKey, Object.values(this.loops)[0], 0);
      this._lenCache[k] = t.length;
      t.group.traverse((o) => o.geometry && o.geometry.dispose());
    }
    return this._lenCache[k];
  }
  preferredLoops(engine) {
    const L = this.loops;
    const small = engine.type === 'tank' || engine.type === 'railmotor';
    const counts = (l) => this.trains.filter((t) => t.loop === l).length;
    const mains = [L.outer, L.inner].sort((a, b) => counts(a) - counts(b));
    return small ? [L.branch, ...mains] : [...mains, L.branch];
  }
  remove(train) {
    this.trains = this.trains.filter((t) => t !== train);
    this.group.remove(train.group);
    train.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }

  occupied(loop, a, b, except) {
    // is any train on [a, b] (wrapping), b after a
    const span = loop.wrap(b - a);
    for (const t of this.trains) {
      if (t.loop !== loop || t === except) continue;
      const head = loop.wrap(t.s - a);
      const tail = loop.wrap(t.tail - a);
      if (head <= span || tail <= span || tail > head) return true;
    }
    return false;
  }

  update(dt) {
    const sigsBy = {};
    for (const sg of this.signals) (sigsBy[sg.loop.name] = sigsBy[sg.loop.name] || []).push(sg);
    for (const name in sigsBy) sigsBy[name].sort((a, b) => a.s - b.s);
    // signal aspects
    for (const name in sigsBy) {
      const list = sigsBy[name];
      list.forEach((sg, i) => {
        const nxt = list[(i + 1) % list.length];
        const end = list.length === 1 ? sg.s + sg.loop.length * 0.5 : nxt.s;
        let clear = !this.occupied(sg.loop, sg.s, end);
        if (sg.starter) {
          // hold the starter at danger while an auto train dwells at the platform
          for (const t of this.trains) if (t.loop === sg.loop && t.auto && t.state === 'dwell' && t.dwell > 1 && t.dwell < (t.isSteam ? 14 : 10)) clear = false;
        }
        sg.clear = clear;
        const target = clear ? 0.75 : 0;
        sg.angle += (target - sg.angle) * Math.min(1, dt * 3);
        sg.pivot.rotation.x = -sg.angle;
        sg.lamp.material = clear ? GREEN : RED;
      });
    }

    for (const t of this.trains) {
      const L = t.loop;
      t.events.length = 0;
      // distance to the next train in the direction of travel
      const moving = t.auto ? 1 : t.dir;
      let gap = Infinity;
      for (const o of this.trains) {
        if (o === t || o.loop !== L) continue;
        const d = moving > 0 ? L.wrap(o.tail - t.s) : L.wrap(t.tail - o.s);
        gap = Math.min(gap, d);
      }
      let target;
      if (t.auto) {
        target = t.cruise;
        const stopFront = L.wrap(this.stationS[L.name] + Math.min(t.length / 2, L.name === 'branch' ? 40 : 95));
        const toStation = L.wrap(stopFront - t.s);
        if (t.state === 'run') {
          if (toStation < 400 && toStation > 1 && t.travel > 150) t.state = 'stopping';
        }
        if (t.state === 'stopping') {
          target = Math.min(target, Math.sqrt(2 * 5 * Math.max(0, toStation - 0.5)) + 0.4);
          if (toStation < 1.2 || toStation > L.length - 5) {
            target = 0;
            if (Math.abs(t.speed) < 0.3) {
              t.state = 'dwell';
              t.dwell = 0;
              t.travel = 0;
            }
          }
        }
        if (t.state === 'dwell') {
          target = 0;
          t.dwell += dt;
          const starter = (sigsBy[L.name] || []).find((sg) => sg.starter);
          const wait = t.isSteam ? 14 : 10;
          if (t.dwell > wait && (!starter || starter.clear)) {
            // whistle and go
            if (t.dwell > wait && !t.departWhistle) {
              t.events.push('depart');
              t.departWhistle = true;
            }
            if (t.dwell > wait + 1.5) {
              t.state = 'run';
              t.departWhistle = false;
            }
          }
        }
        // obey red signals
        for (const sg of sigsBy[L.name] || []) {
          if (sg.clear) continue;
          const d = L.wrap(sg.s - 4 - t.s);
          if (d < 200) target = Math.min(target, d < 0.8 ? 0 : Math.sqrt(2 * 6 * d));
        }
        t.dir = 1;
      } else {
        target = t.throttle * t.vmax * t.dir;
      }
      // safety braking (never bump the train in front)
      const safe = Math.sqrt(2 * 14 * Math.max(0, gap - SAFETY));
      if (Math.abs(target) > safe) target = Math.sign(target || moving) * safe;
      if (gap < SAFETY * 0.9 && Math.sign(target) === moving) target = 0;
      t.blocked = gap < SAFETY * 2 && Math.abs(t.speed) < 0.5 && (t.auto || t.throttle > 0.05);

      // momentum
      const acc = t.engine.kind === 'steam' ? 4.5 : 6;
      const dv = target - t.speed;
      const rate = Math.abs(target) < Math.abs(t.speed) || Math.sign(target) !== Math.sign(t.speed) ? 12 : acc;
      t.speed += Math.sign(dv) * Math.min(Math.abs(dv), rate * dt);
      t.working = Math.abs(target) > Math.abs(t.speed) + 0.5 || (Math.abs(target) > 1 && Math.abs(t.speed) > 1) ? Math.min(1, 0.35 + Math.abs(dv) / 6) : 0;
      t.notch = Math.max(0, Math.min(1, Math.abs(target) / t.vmax + (dv * Math.sign(t.speed || 1) > 0.5 ? 0.3 : 0)));

      const ds = t.speed * dt;
      t.s = L.wrap(t.s + ds);
      t.travel += Math.abs(ds);
      t.wheelDist += ds;
      t.place();

      // wheels and rods
      for (const v of t.vehicles) {
        for (const w of v.wheels) w.mesh.rotation.z = -t.wheelDist / (w.r * S);
        if (v.rods.length) {
          const D = v.wheels[0] ? v.wheels[0].r : 0.7;
          for (const r of v.rods) r.update(-t.wheelDist / (D * S));
        }
      }
      // exhaust beats (steam: 2 per cylinder per revolution)
      if (t.isSteam) {
        const st = t.engine.sound.steam;
        const revs = Math.abs(t.wheelDist) / S / (Math.PI * t.engine.dims.driver);
        const beats = Math.floor(revs * st.cyl * 2);
        if (beats !== t.chuffCount) {
          if (Math.abs(beats - t.chuffCount) < 4) t.events.push('chuff');
          t.chuffCount = beats;
        }
      }
      // clickety-clack
      for (let i = 0; i < t.bogies.length; i++) {
        const j = Math.floor((t.wheelDist - t.bogies[i]) / JOINT);
        if (j !== t.bogieJoint[i]) {
          if (Math.abs(t.speed) > 0.8) t.events.push(i < 2 ? 'clackLoco' : 'clack');
          t.bogieJoint[i] = j;
        }
      }
      // auto whistle near the tunnel and at level crossing-ish spots
      t.whistleCooldown -= dt;
      if (t.auto && t.whistleCooldown < 0 && Math.abs(t.speed) > 5) {
        for (const [TL, s0, s1] of this.layout.tunnelBounds) {
          if (TL !== L) continue;
          const d = L.wrap(s0 - t.s);
          const d2 = L.wrap(s1 - t.s);
          if (Math.min(d, d2) < 30 && Math.min(d, d2) > 20) {
            t.events.push('whistle');
            t.whistleCooldown = 12;
          }
        }
      }
    }
  }
}

const RED = new THREE.MeshStandardMaterial({ color: 0xff2a1a, emissive: 0xff2a1a, emissiveIntensity: 1.5 });
const GREEN = new THREE.MeshStandardMaterial({ color: 0x2aff6a, emissive: 0x2aff6a, emissiveIntensity: 1.5 });
