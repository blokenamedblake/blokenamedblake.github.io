// Allan's Railway v3 – a visit to the Roundhouse. The engine leaves its carriages, runs round to the
// back road, stops on the turntable, is turned, takes water, and comes out the front to collect them.
import * as THREE from 'three';

const DEG = Math.PI / 180;
const ease = (k) => k * k * (3 - 2 * k);

export function buildShed({ spurs, bridge, centre }) {
  const { inn, out, din, dout, sIn, sOut } = spurs, RAD = 21;
  const psi = (x, z) => Math.atan2(-z, x);
  const headIn = psi(-din.x, -din.y), headOut = psi(dout.x, dout.y);
  const swing = Math.atan2(Math.sin(headOut - headIn), Math.cos(headOut - headIn));
  bridge.rotation.y = headIn;
  const C = new THREE.Vector3(centre[0], 0, centre[1]);
  let idle = 0;

  const path = (len, pos) => ({ length: len, wrap: (s) => s, pos, tangent(s, o = new THREE.Vector3()) { const a = pos(s - 1.5, new THREE.Vector3()), b = pos(s + 1.5, o); return b.sub(a).setY(0).normalize(); } });

  const engineLength = (t) => { let l = 0; for (const v of t.vehicles) if (!v.kind) l = Math.max(l, v.offset + v.length); return l; };
  const PHASES = {
    lift: 'Setting the carriages aside', in: 'Off to the Roundhouse', settle: 'On the turntable', turn: 'Turning', water: 'Taking water', out: 'Coming out again', drop: 'Collecting the carriages',
  };
  return {
    home: sOut + 60,
    text: (t) => PHASES[t.visit.phase],
    // only when it has the branch to itself, and only if it fits on the turntable
    why(t, railway) {
      if (t.visit) return 'It is already on its way.';
      if (t.loop.name !== 'branch') return `${t.engine.number} is on the main line. Only the branch line leads to the Roundhouse.`;
      if (railway.trains.some((o) => o !== t && o.loop === t.loop)) return 'Another train is on the branch line.';
      if (engineLength(t) > RAD * 2 - 1) return `${t.engine.number} is too long for the turntable.`;
      return null;
    },
    start(t) {
      const el = engineLength(t);
      t.visit = { phase: 'stop', k: 0, el, u: 0, auto: t.auto, cars: t.vehicles.filter((v) => v.kind) };
      t.boarding = null;
    },
    update(t, dt) {
      const v = t.visit, L = t.loop, acc = 4.5;
      const step = (stop, top) => {
        const want = Math.min(top, Math.sqrt(2 * 3.4 * Math.max(0, stop - v.u)));
        t.speed += Math.max(-9 * dt, Math.min(acc * dt, want - t.speed));
        const ds = Math.min(Math.max(0, t.speed * dt), Math.max(0, stop - v.u));
        v.u += ds;
        t.wheelDist += ds;
        t.working = want > t.speed + 0.3 ? 0.8 : 0.35;
        t.notch = 0.4;
        return stop - v.u < 0.08;
      };
      const next = (p) => { v.phase = p; v.k = 0; };
      const lift = (k) => { for (const c of v.cars) { c.lift = ease(k) * 46; c.group.visible = k < 0.995; } };
      v.k += dt;
      if (v.phase === 'stop') {
        t.speed += Math.max(-9 * dt, Math.min(9 * dt, -t.speed));
        t.s = L.wrap(t.s + t.speed * dt);
        t.wheelDist += t.speed * dt;
        if (Math.abs(t.speed) < 0.05) {
          t.speed = 0;
          next(v.cars.length ? 'lift' : 'in');
          let d = L.wrap(sIn - t.s);
          if (d < 24) d += L.length;
          v.s0 = t.s;
          v.d = d;
          v.path = path(d + inn.length, (s, o = new THREE.Vector3()) => (s < d ? L.pos(v.s0 + s, o) : inn.pos(s - d, o)));
          t.events.push('whistle');
        }
      } else if (v.phase === 'lift') {
        lift(Math.min(1, v.k / 2.6));
        if (v.k > 2.8) next('in');
      } else if (v.phase === 'in') {
        v.off = v.u > v.d + v.el;
        if (step(v.d + inn.length + RAD + v.el / 2, v.u > v.d - 20 ? 9 : 22)) { t.speed = 0; next('settle'); }
      } else if (v.phase === 'settle') {
        if (v.k > 1.2) { next('turn'); t.events.push('clack'); }
      } else if (v.phase === 'turn') {
        const T = Math.abs(swing) / (13 * DEG), k = Math.min(1, v.k / T);
        v.turn = swing * ease(k);
        bridge.rotation.y = headIn + v.turn;
        if (k >= 1) next('water');
      } else if (v.phase === 'water') {
        t.waterT = v.k;
        if (v.k > 4.5) {
          next('out');
          v.turn = 0;
          v.u = v.el / 2;
          v.end = RAD + out.length;
          v.path = path(v.end, (s, o = new THREE.Vector3()) => (s < v.end ? out.pos(s - RAD, o) : L.pos(sOut + s - v.end, o)));
          t.events.push('whistle');
        }
      } else if (v.phase === 'out') {
        v.off = v.u < v.end;
        if (step(v.end + t.length + 3, v.u < v.end + v.el ? 9 : 14)) {
          t.s = L.wrap(sOut + v.u - v.end);
          t.speed = 0;
          v.path = null;
          v.off = false;
          next('drop');
          idle = 0;
        }
      } else if (v.phase === 'drop') {
        lift(1 - Math.min(1, v.k / 2.6));
        if (!v.cars.length || v.k > 2.8) {
          lift(0);
          t.auto = v.auto;
          t.throttle = 0;
          t.dir = 1;
          t.state = 'run';
          t.travel = 0;
          t.visit = null;
          t.visits = (t.visits || 0) + 1;
        }
      }
      if (t.visit && v.phase !== 'out' && v.phase !== 'drop') idle = 0;
      t.place();
      if (t.visit && v.turn) {
        const c = Math.cos(v.turn), s = Math.sin(v.turn);
        for (const w of t.vehicles) {
          if (w.kind) continue;
          const g = w.group, dx = g.position.x - C.x, dz = g.position.z - C.z;
          g.position.x = C.x + dx * c + dz * s;
          g.position.z = C.z - dx * s + dz * c;
          g.rotation.y += v.turn;
        }
      }
    },
    // the table swings back by itself, ready for the next engine
    rest(dt, busy) {
      if (busy) return;
      const d = Math.atan2(Math.sin(headIn - bridge.rotation.y), Math.cos(headIn - bridge.rotation.y));
      bridge.rotation.y += Math.sign(d) * Math.min(Math.abs(d), 13 * DEG * dt);
    },
  };
}
