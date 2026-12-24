// Allan's Railway v3 – driver's jobs and the logbook. Optional, gentle, nothing to lose.
import { stationS } from './layout.js';
import { cmsToKmh, stopPoint } from './trains.js';
import { carriesPeople } from './life.js';

const LOG_KEY = 'allans-railway-log';
const metres = (cm) => Math.round((cm * 0.87) / 5) * 5; // model centimetres to real metres, to the nearest 5
const isPax = (t) => t.vehicles.some((v) => carriesPeople(v.kind)) || t.engine.type === 'railmotor';
const place = (app, t) => (t.loop.name === 'branch' ? app.theme.halt : app.theme.station).replace(/\w+/g, (w) => w[0] + w.slice(1).toLowerCase());
const call = (t) => (t.isSteam ? 'whistle' : 'horn');

// ---- steps that jobs are made of
const S = {
  stop: (text) => ({
    marker: true,
    text: (a, t) => text || `Stop at ${place(a, t)}, with the front at the marker`,
    note: (a, t, c) => { const d = c.toMark(); return d < 0 ? 'A little past it. That will do nicely.' : `Marker in ${metres(d)} m`; },
    done: (a, t, c) => { const e = c.markError(); if (Math.abs(t.speed) < 0.06 && Math.abs(e) <= 26) { c.err = Math.abs(e); return true; } return false; },
  }),
  board: { text: () => 'Wait while everyone gets on', note: (a, t) => (t.boarding ? `${t.boarding.on} on, ${t.boarding.left} to come` : ''), start: (a, t, c) => (c.pax0 = t.pax || 0), done: (a, t, c, dt) => { c.w = (c.w || 0) + dt; if (t.boarding) c.on = t.boarding.on; return c.w > 3 && (!t.boarding || t.boarding.left <= 0); } },
  whistle: { text: (a, t) => `Blow the ${call(t)}: right away!`, done: (a, t) => !!t.whistling },
  lap: { text: () => 'Open the lever and go once around', bar: (a, t, c) => c.moved / (t.loop.length - 190), note: (a, t, c) => { const l = t.loop.length - 190; return `${Math.min(99, Math.round((100 * c.moved) / l))}% of the way`; }, done: (a, t, c) => c.moved > t.loop.length - 190 },
  steady: (lo, hi) => ({ text: () => `Hold her between ${lo} and ${hi} km/h`, bar: (a, t, c) => (c.h || 0) / 40, note: (a, t, c) => { const v = t.kmh; return v < lo ? 'A little faster' : v > hi ? 'Ease her back a touch' : `Lovely. ${Math.max(0, Math.ceil(40 - (c.h || 0)))} seconds to go`; }, done: (a, t, c, dt) => { if (t.kmh >= lo && t.kmh <= hi) c.h = (c.h || 0) + dt; return (c.h || 0) > 40; } }),
  crossing: {
    text: (a, t) => `Blow the ${call(t)} for the level crossing`,
    note: (a, t, c) => { const d = c.toCrossing(); return d > 130 ? `Crossing in ${metres(d)} m` : 'Now!'; },
    done: (a, t, c) => { const d = c.toCrossing(); return !!t.whistling && d < 130 && t.kmh > 2; },
  },
  shed: { text: () => 'Sit back and watch', note: (a, t) => (t.visit && t.visit.phase !== 'stop' ? a.layout.shed.text(t) : ''), start: (a, t) => { if (t.boarding) a.layout.life.crowd.depart(t); a.layout.shed.start(t); }, done: (a, t) => !t.visit },
};

export const JOBS = [
  { id: 'pax', title: 'Passenger run', blurb: 'Pick up the passengers, go once around, and bring them home.', why: (a, t) => (isPax(t) ? null : `${t.engine.number} has no carriages on.`), steps: () => [S.stop(), S.board, S.whistle, S.lap, S.stop('Bring them home: stop at the marker')] },
  { id: 'steady', title: 'A steady hand', blurb: 'Hold an even speed, the way a good driver does.', why: () => null, steps: (t) => { const m = Math.min(55, Math.round((t.engine.maxKmh * 0.62) / 5) * 5); return [S.whistle, S.steady(m - 6, m + 6), S.stop('Now bring her gently to the marker')]; } },
  { id: 'crossing', title: 'Mind the crossing', blurb: 'Whistle for the level crossing, then stop at the station.', why: (a, t) => (t.loop.name === 'branch' ? `${t.engine.number} is on the branch line. The crossing is on the main line.` : null), steps: () => [S.crossing, S.stop()] },
  { id: 'shed', title: 'Visit the Roundhouse', blurb: 'The engine leaves its carriages, rides the turntable and takes water.', nsw: true, why: (a, t) => a.layout.shed.why(t, a.railway), steps: () => [S.shed] },
];

export class Jobs {
  constructor(app) {
    this.app = app;
    this.job = null;
    this.log = { km: 0, pax: 0, jobs: 0, best: null, engines: [], shed: 0 };
    // take only the entries that make sense, so a damaged logbook cannot stop the railway
    try {
      const l = JSON.parse(localStorage.getItem(LOG_KEY) || '{}');
      for (const k of ['km', 'pax', 'jobs', 'shed', 'best']) if (Number.isFinite(l[k])) this.log[k] = l[k];
      if (Array.isArray(l.engines)) this.log.engines = l.engines;
    } catch (e) {}
    this.saveT = 0;
  }
  list() { return JOBS.filter((j) => !j.nsw || this.app.layout.shed); }
  // the best train for a job: the selected one if it can, else any that can
  trainFor(j) {
    const a = this.app, all = a.railway.trains.filter((t) => !t.visit), sel = a.selected;
    return [sel, ...all].find((t) => t && !t.visit && !j.why(a, t)) || null;
  }
  start(j, t) {
    const a = this.app;
    if (a.selected !== t) a.select(t);
    this.job = { def: j, t, steps: j.steps(t), i: -1, c: null };
    if (j.id !== 'shed') {
      t.throttle = Math.min(1, Math.abs(t.speed) / t.vmax);
      t.auto = false;
      t.pendingDir = 0;
      t.dir = 1;
    }
    this.next();
    a.setView('follow');
  }
  next() {
    const J = this.job, a = this.app, t = J.t;
    J.i++;
    if (J.i >= J.steps.length) return this.finish();
    const L = t.loop;
    const old = J.c || {};
    J.c = {
      moved: 0, w0: t.wheelDist, err: old.err, on: old.on,
      markError: () => { const d = L.wrap(t.s - stopPoint(t, L)); return d > L.length / 2 ? d - L.length : d; },
      toMark: () => { const d = L.wrap(stopPoint(t, L) - t.s); return d > L.length - 26 ? d - L.length : d; },
      toCrossing: () => { const h = a.layout.life.crossing.hits.find((x) => x.L === L); return h ? L.wrap(h.s - t.s) : 1e9; },
    };
    const s = J.steps[J.i];
    if (s.start) s.start(a, t, J.c);
    a.ui.jobCard();
  }
  finish() {
    const { def, t, c } = this.job, a = this.app;
    let msg = 'Job done. Nicely driven.';
    this.log.jobs++;
    if (def.id === 'shed') { this.log.shed++; msg = `${t.engine.number} is turned, watered and ready.`; }
    else if (c.err != null) {
      const cm = c.err;
      if (this.log.best == null || cm < this.log.best) this.log.best = Math.round(cm * 10) / 10;
      const where = cm < 1 ? 'Spot on the marker!' : `${cm.toFixed(cm < 10 ? 1 : 0)} cm from the marker. ${cm < 4 ? 'A lovely stop.' : 'Good stop.'}`;
      msg = where + (def.id === 'pax' ? ` ${c.on ? c.on + ' passengers' : 'Everyone'} home safe.` : '');
    }
    this.job = null;
    this.save();
    a.ui.jobDone(def.title, msg);
    a.audio.chime && a.audio.chime();
  }
  stop() { this.job = null; this.app.ui.jobCard(); }
  save() { try { localStorage.setItem(LOG_KEY, JSON.stringify(this.log)); } catch (e) {} }
  update(dt) {
    const a = this.app, J = this.job;
    for (const t of a.railway.trains) {
      const d = Math.abs(t.wheelDist - (t.logW ?? t.wheelDist));
      t.logW = t.wheelDist;
      if (d < 20) this.log.km += (d * 0.87) / 1000;
      if (d > 0 && !t.logged) { t.logged = true; if (!this.log.engines.includes(t.engine.id)) this.log.engines.push(t.engine.id); }
      const on = t.boarding ? t.boarding.on : 0;
      if (on > (t.logOn || 0)) this.log.pax += on - (t.logOn || 0);
      t.logOn = on;
    }
    this.saveT += dt;
    if (this.saveT > 6) { this.saveT = 0; this.save(); }
    if (!J) return;
    if (!a.railway.trains.includes(J.t)) return this.stop();
    const s = J.steps[J.i];
    if (J.t.auto && J.def.id !== 'shed') { a.ui.toast('Auto driver has the train. The job is put away.'); return this.stop(); }
    J.c.moved = Math.abs(J.t.wheelDist - J.c.w0);
    if (s.done(a, J.t, J.c, dt)) this.next();
  }
  marker() {
    const J = this.job;
    return J && J.steps[J.i] && J.steps[J.i].marker ? J.t : null;
  }
}
