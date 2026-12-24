// Sound engine. Everything is synthesised with Web Audio, so it works offline on an iPad.
// If a real recording is present in sounds/ (see sounds/CREDITS.md) it is used instead.
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.8;
    this.voices = new Map();
    this.samples = {};
    this._v = new THREE.Vector3();
    this._r = new THREE.Vector3();
  }

  async start() {
    if (this.ctx) {
      if (this.ctx.state !== 'running') await this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC({ latencyHint: 'interactive' });
    const c = this.ctx;
    this.master = c.createGain();
    this.master.gain.value = this.volume;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 10;
    comp.ratio.value = 4;
    this.master.connect(comp).connect(c.destination);
    // a little "room" reverb so it sounds like a hall, not a headphone test
    this.reverb = c.createConvolver();
    this.reverb.buffer = this.impulse(1.6, 2.5);
    this.reverbSend = c.createGain();
    this.reverbSend.gain.value = 0.22;
    this.reverbSend.connect(this.reverb).connect(this.master);
    this.noise = this.makeNoise(3);
    this.brown = this.makeBrown(4);
    this.click = this.makeClick();
    // play a silent buffer: unlocks iOS
    const b = c.createBufferSource();
    b.buffer = c.createBuffer(1, 1, 22050);
    b.connect(c.destination);
    b.start();
    if (c.state !== 'running') await c.resume();
    this.loadSamples();
    // quiet room tone
    const room = c.createBufferSource();
    room.buffer = this.brown;
    room.loop = true;
    const rg = c.createGain();
    rg.gain.value = 0.025;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 300;
    room.connect(lp).connect(rg).connect(this.master);
    room.start();
  }

  async loadSamples() {
    // optional real recordings – listed in sounds/manifest.json
    try {
      const r = await fetch('sounds/manifest.json', { cache: 'no-cache' });
      if (!r.ok) return;
      const list = await r.json();
      for (const item of list) {
        try {
          const ab = await (await fetch('sounds/' + item.file)).arrayBuffer();
          this.samples[item.id] = { ...item, buffer: await this.ctx.decodeAudioData(ab) };
        } catch (e) {
          /* skip a sample that will not decode */
        }
      }
    } catch (e) {
      /* no manifest: synth only */
    }
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.setTargetAtTime(this.enabled ? v : 0, this.ctx.currentTime, 0.05);
  }
  setEnabled(on) {
    this.enabled = on;
    this.setVolume(this.volume);
  }

  makeNoise(sec) {
    const c = this.ctx;
    const b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  makeBrown(sec) {
    const c = this.ctx;
    const b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3.5;
    }
    return b;
  }
  makeClick() {
    const c = this.ctx;
    const n = Math.floor(c.sampleRate * 0.06);
    const b = c.createBuffer(1, n, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const t = i / c.sampleRate;
      d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 90) * 0.8 + Math.sin(t * 2 * Math.PI * 1900) * Math.exp(-t * 60) * 0.5 + Math.sin(t * 2 * Math.PI * 3400) * Math.exp(-t * 80) * 0.3;
    }
    return b;
  }
  impulse(sec, decay) {
    const c = this.ctx;
    const n = c.sampleRate * sec;
    const b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay);
    }
    return b;
  }

  // ---- per-train voice ----
  voice(train) {
    let v = this.voices.get(train.id);
    if (v) return v;
    const c = this.ctx;
    v = { train };
    v.out = c.createGain();
    v.out.gain.value = 0;
    v.pan = c.createStereoPanner ? c.createStereoPanner() : null;
    // engine sounds go through a duck gain so the whistle cuts through them
    v.duck = c.createGain();
    v.duck.gain.value = this.hornNodes && this.hornNodes.size ? 0.25 : 1;
    v.wout = c.createGain(); // whistle path: same distance level, not ducked
    v.wout.gain.value = 0;
    const dest = v.pan || this.master;
    if (v.pan) v.pan.connect(this.master);
    v.out.connect(v.duck).connect(dest);
    v.wout.connect(dest);
    v.out.connect(this.reverbSend);
    v.wout.connect(this.reverbSend);
    const snd = train.engine.sound;
    if (snd.steam) {
      // simmer: steam leaking, louder when stopped
      v.hiss = c.createBufferSource();
      v.hiss.buffer = this.noise;
      v.hiss.loop = true;
      const hp = c.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 2500;
      v.hissGain = c.createGain();
      v.hissGain.gain.value = 0;
      v.hiss.connect(hp).connect(v.hissGain).connect(v.out);
      v.hiss.start(0, Math.random() * 2);
      v.pumpT = Math.random() * 2;
      v.idleT = 0;
    }
    if (snd.diesel || snd.electric) {
      const d = snd.diesel || { kind: 'electric', idle: 50, full: 100 };
      v.osc1 = c.createOscillator();
      v.osc1.type = 'sawtooth';
      v.osc2 = c.createOscillator();
      v.osc2.type = 'square';
      v.lp = c.createBiquadFilter();
      v.lp.type = 'lowpass';
      v.lp.frequency.value = 300;
      v.lp.Q.value = 3;
      v.engGain = c.createGain();
      v.engGain.gain.value = 0;
      // amplitude "chug" for Alcos
      v.trem = c.createGain();
      v.trem.gain.value = 1;
      v.lfo = c.createOscillator();
      v.lfo.type = 'sine';
      v.lfoDepth = c.createGain();
      v.lfoDepth.gain.value = d.kind === 'alco' ? 0.45 : d.kind === 'petrol' ? 0.2 : 0.12;
      v.lfo.connect(v.lfoDepth).connect(v.trem.gain);
      v.osc1.connect(v.lp);
      const o2g = c.createGain();
      o2g.gain.value = 0.5;
      v.osc2.connect(o2g).connect(v.lp);
      v.lp.connect(v.trem).connect(v.engGain).connect(v.out);
      // turbo / blower
      v.turbo = c.createBufferSource();
      v.turbo.buffer = this.noise;
      v.turbo.loop = true;
      v.turboF = c.createBiquadFilter();
      v.turboF.type = 'bandpass';
      v.turboF.Q.value = 6;
      v.turboF.frequency.value = 1200;
      v.turboGain = c.createGain();
      v.turboGain.gain.value = 0;
      v.turbo.connect(v.turboF).connect(v.turboGain).connect(v.out);
      if (d.kind === 'electric') {
        v.osc1.type = 'sine';
        v.osc2.type = 'triangle';
        v.lp.frequency.value = 2000;
      }
      for (const o of [v.osc1, v.osc2, v.lfo]) o.start();
      v.turbo.start(0, Math.random() * 2);
      v.d = d;
      v.rpm = 0;
    }
    this.voices.set(train.id, v);
    return v;
  }

  dropVoice(train) {
    const v = this.voices.get(train.id);
    if (!v) return;
    v.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    setTimeout(() => {
      for (const k of ['hiss', 'osc1', 'osc2', 'lfo', 'turbo']) if (v[k]) try { v[k].stop(); } catch (e) {}
      v.out.disconnect();
      v.wout.disconnect();
    }, 400);
    this.voices.delete(train.id);
  }

  spatial(pos, camera, focusId, train) {
    const d = camera.position.distanceTo(pos);
    let g = 1 / (1 + Math.pow(d / 140, 1.6));
    if (focusId === train.id) g = Math.max(g, 0.55);
    this._r.set(1, 0, 0).applyQuaternion(camera.quaternion);
    this._v.copy(pos).sub(camera.position).normalize();
    const pan = clamp(this._v.dot(this._r) * 0.85, -0.9, 0.9);
    return { g: clamp(g, 0, 1), pan };
  }

  update(dt, trains, camera, focusId) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    for (const t of trains) {
      const v = this.voice(t);
      const loco = t.vehicles.find((x) => x.isLoco) || t.vehicles[0];
      const sp = this.spatial(loco.group.position, camera, focusId, t);
      v.out.gain.setTargetAtTime(sp.g, now, 0.08);
      v.wout.gain.setTargetAtTime(Math.max(sp.g, 0.75), now, 0.08);
      if (v.pan) v.pan.pan.setTargetAtTime(sp.pan, now, 0.08);
      v.level = sp.g;
      const speed = Math.abs(t.speed);
      if (v.hiss) {
        const stopped = speed < 0.5;
        v.hissGain.gain.setTargetAtTime(stopped ? 0.035 : 0.012, now, 0.3);
        if (stopped) {
          v.idleT += dt;
          v.pumpT -= dt;
          if (v.pumpT < 0) {
            this.pump(v);
            v.pumpT = 1.6 + Math.random() * 0.8;
          }
          if (v.idleT > 20 && Math.random() < dt / 25) this.blowOff(v);
        } else v.idleT = 0;
        // cylinder cocks hiss when starting off
        if (t.working && speed > 0.3 && speed < 3 && Math.random() < dt * 6) this.cocks(v);
      }
      if (v.osc1) {
        const d = v.d;
        const target = d.kind === 'electric' ? speed / t.vmax : t.auto && t.state === 'dwell' ? 0 : t.notch;
        v.rpm += (target - v.rpm) * Math.min(1, dt * (target > v.rpm ? 0.6 : 0.9));
        if (d.kind === 'electric') {
          const f = 60 + v.rpm * 900;
          v.osc1.frequency.setTargetAtTime(f, now, 0.1);
          v.osc2.frequency.setTargetAtTime(f * 1.5, now, 0.1);
          v.engGain.gain.setTargetAtTime(0.03 + v.rpm * 0.08, now, 0.1);
          v.turboF.frequency.setTargetAtTime(700, now, 0.2);
          v.turboGain.gain.setTargetAtTime(0.08, now, 0.2);
          v.lfo.frequency.setTargetAtTime(3, now, 0.2);
        } else {
          const f = d.idle + (d.full - d.idle) * v.rpm;
          v.osc1.frequency.setTargetAtTime(f, now, 0.15);
          v.osc2.frequency.setTargetAtTime(f / 2, now, 0.15);
          v.lp.frequency.setTargetAtTime(180 + v.rpm * 900, now, 0.15);
          v.lfo.frequency.setTargetAtTime(f / (d.kind === 'alco' ? 2 : 4), now, 0.15);
          v.engGain.gain.setTargetAtTime(0.16 + v.rpm * 0.22, now, 0.15);
          const turbo = d.kind === 'emdTurbo' || d.kind === 'alco' ? 1 : 0.3;
          v.turboF.frequency.setTargetAtTime(900 + v.rpm * 2800, now, 0.3);
          v.turboGain.gain.setTargetAtTime(turbo * (0.02 + v.rpm * v.rpm * 0.12), now, 0.3);
        }
      }
      for (const e of t.events) {
        if (e === 'chuff') this.chuff(v, t);
        else if (e === 'clack' || e === 'clackLoco') this.clack(v, t, e === 'clackLoco');
        else if (e === 'whistle') this.whistle(t, 1.2);
        else if (e === 'depart') this.departSignal(t);
      }
    }
  }

  // ---- one-shot sounds ----
  chuff(v, t) {
    if (v.level < 0.01) return;
    const c = this.ctx;
    const now = c.currentTime;
    const st = t.engine.sound.steam;
    const speed = Math.abs(t.speed);
    const work = t.working || (speed > 1 ? 0.12 : 0);
    if (work <= 0.01 && speed > 3) return; // coasting: no exhaust beat
    const dur = clamp(0.34 - speed * 0.009, 0.06, 0.34);
    const peak = (0.25 + work * 0.75) * st.bark * 0.9;
    const real = this.samples['chuffs-tank'];
    if (real) {
      const slot = Math.floor(Math.random() * real.slots);
      const s2 = c.createBufferSource();
      s2.buffer = real.buffer;
      s2.playbackRate.value = (st.rate ?? 1) * (0.96 + Math.random() * 0.08);
      const g2 = c.createGain();
      const d2 = clamp(dur * 1.1, 0.08, 0.3);
      g2.gain.setValueAtTime(peak * 1.5, now);
      g2.gain.setValueAtTime(peak * 1.5, now + d2 * 0.6);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + d2 / (st.rate ?? 1));
      s2.connect(g2).connect(v.out);
      s2.start(now, slot * real.slot, d2 / (st.rate ?? 1) + 0.02);
      // a little synthetic body under the real beat for the big engines
      if ((st.rate ?? 1) < 0.9) {
        const o = c.createOscillator();
        o.frequency.setValueAtTime(80, now);
        o.frequency.exponentialRampToValueAtTime(40, now + 0.09);
        const og = c.createGain();
        og.gain.setValueAtTime(peak * 0.45, now);
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        o.connect(og).connect(v.out);
        o.start(now);
        o.stop(now + 0.12);
      }
      t.lastChuff = performance.now();
      return;
    }
    const src = c.createBufferSource();
    src.buffer = this.noise;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 380 + Math.random() * 260 + speed * 6;
    bp.Q.value = 0.7;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2400;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(bp).connect(lp).connect(g).connect(v.out);
    src.start(now, Math.random() * 2, dur + 0.05);
    // body thump
    const o = c.createOscillator();
    o.frequency.setValueAtTime(90, now);
    o.frequency.exponentialRampToValueAtTime(45, now + 0.08);
    const og = c.createGain();
    og.gain.setValueAtTime(peak * 0.5, now);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    o.connect(og).connect(v.out);
    o.start(now);
    o.stop(now + 0.1);
    t.lastChuff = performance.now();
  }

  clack(v, t, loco) {
    if (v.level < 0.04) return;
    const c = this.ctx;
    const now = c.currentTime;
    const speed = Math.abs(t.speed);
    const src = c.createBufferSource();
    src.buffer = this.click;
    src.playbackRate.value = 0.85 + Math.random() * 0.3;
    const g = c.createGain();
    g.gain.value = clamp(0.05 + speed * 0.006, 0, 0.22) * (loco ? 1.3 : 1);
    src.connect(g).connect(v.out);
    src.start(now);
  }

  // one strike of a small bell: the level crossing, and the end of a job
  bell(f, vol, when = 0, pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, now = c.currentTime + when, g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null;
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    for (const [r, a] of [[1, 1], [2.76, 0.45], [5.4, 0.2]]) {
      const o = c.createOscillator(), og = c.createGain();
      o.frequency.value = f * r;
      og.gain.value = a;
      o.connect(og).connect(g);
      o.start(now);
      o.stop(now + 0.95);
    }
    if (p) { p.pan.value = pan; g.connect(p).connect(this.master); } else g.connect(this.master);
    g.connect(this.reverbSend);
  }
  chime() {
    [784, 988, 1175].forEach((f, i) => this.bell(f, 0.16, i * 0.17));
  }
  crossingBell(dt, crossing, camera) {
    if (!crossing.closed) { this._bellT = 0; return; }
    this._bellT = (this._bellT || 0) - dt;
    if (this._bellT > 0) return;
    this._bellT = 0.42;
    const g = 0.16 / (1 + Math.pow(camera.position.distanceTo(crossing.pos) / 90, 2));
    if (g > 0.006) this.bell(1310, g);
  }

  pump(v) {
    if (v.level < 0.03) return;
    const c = this.ctx;
    const now = c.currentTime;
    for (const [dt, f] of [[0, 700], [0.32, 500]]) {
      const src = c.createBufferSource();
      src.buffer = this.noise;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = 2;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, now + dt);
      g.gain.exponentialRampToValueAtTime(0.12, now + dt + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dt + 0.2);
      src.connect(bp).connect(g).connect(v.out);
      src.start(now + dt, Math.random(), 0.25);
    }
  }
  blowOff(v) {
    const c = this.ctx;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = this.noise;
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.22, now + 0.4);
    g.gain.setValueAtTime(0.22, now + 3);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
    src.connect(hp).connect(g).connect(v.out);
    src.start(now, 0, 2.9);
    src.loop = true;
    src.stop(now + 4.3);
    v.train.blowOff = performance.now();
  }
  cocks(v) {
    const c = this.ctx;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = this.noise;
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1200;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    src.connect(hp).connect(g).connect(v.out);
    src.start(now, Math.random(), 0.55);
    v.train.cocksT = performance.now();
  }

  // ---- whistle and horn (press-and-hold or timed) ----
  startHorn(train) {
    if (!this.ctx) return;
    this.stopHorn(train);
    const v = this.voice(train);
    const c = this.ctx;
    const now = c.currentTime;
    const snd = train.engine.sound;
    const nodes = [];
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    const spec = snd.whistle || snd.horn || {};
    const sample = spec.sample ? this.samples[spec.sample] : null;
    if (snd.whistle && !sample) {
      const w = snd.whistle;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = w.f * 6;
      for (const ratio of w.chord) {
        const f = w.f * ratio;
        const o = c.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(f * 0.9, now);
        o.frequency.exponentialRampToValueAtTime(f, now + 0.12);
        const og = c.createGain();
        og.gain.value = 0.32 / w.chord.length + 0.08;
        o.connect(og).connect(lp);
        const o2 = c.createOscillator();
        o2.type = 'sine';
        o2.frequency.setValueAtTime(f * 2 * 0.9, now);
        o2.frequency.exponentialRampToValueAtTime(f * 2.003, now + 0.12);
        const o2g = c.createGain();
        o2g.gain.value = 0.05;
        o2.connect(o2g).connect(lp);
        // breath noise around each note
        const n = c.createBufferSource();
        n.buffer = this.noise;
        n.loop = true;
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f;
        bp.Q.value = 12;
        const ng = c.createGain();
        ng.gain.value = w.breath * 1.6;
        n.connect(bp).connect(ng).connect(lp);
        // slight vibrato
        const vib = c.createOscillator();
        vib.frequency.value = 5 + Math.random();
        const vg = c.createGain();
        vg.gain.value = f * 0.004;
        vib.connect(vg).connect(o.frequency);
        nodes.push(o, o2, n, vib);
      }
      lp.connect(g);
      g.gain.exponentialRampToValueAtTime(0.7, now + 0.09);
    } else if (sample) {
      const src = c.createBufferSource();
      src.buffer = sample.buffer;
      src.loop = !!sample.loopStart;
      if (sample.loopStart) {
        src.loopStart = sample.loopStart;
        src.loopEnd = sample.loopEnd;
      }
      src.playbackRate.value = spec.rate ?? 1;
      src.connect(g);
      nodes.push(src);
      g.gain.exponentialRampToValueAtTime(sample.gain ?? 0.8, now + 0.04);
    } else if (snd.horn) {
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2200;
      for (const f of snd.horn.notes) {
        const o = c.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f * 0.97, now);
        o.frequency.exponentialRampToValueAtTime(f, now + 0.08);
        const og = c.createGain();
        og.gain.value = 0.22 / snd.horn.notes.length + 0.05;
        o.connect(og).connect(lp);
        nodes.push(o);
      }
      lp.connect(g);
      g.gain.exponentialRampToValueAtTime(1.0, now + 0.06);
    }
    // v1.10: samples are level-matched in sounds/manifest.json (gain), so every engine
    // whistles at the same loudness; boost it well above the engines, with a limiter
    const boost = c.createGain();
    boost.gain.value = 3.2;
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -6;
    lim.knee.value = 2;
    lim.ratio.value = 12;
    lim.attack.value = 0.002;
    lim.release.value = 0.1;
    g.connect(boost).connect(lim).connect(v.wout);
        v.wout.gain.setTargetAtTime(Math.max(v.level ?? 0.5, 0.75), now, 0.01);
    for (const o of this.voices.values()) o.duck.gain.setTargetAtTime(0.25, now, 0.05);
    for (const n of nodes) n.start(now);
    this.hornNodes = this.hornNodes || new Map();
    this.hornNodes.set(train.id, { g, nodes });
    train.whistling = true;
  }
  stopHorn(train) {
    if (!this.hornNodes) return;
    const h = this.hornNodes.get(train.id);
    if (!h) return;
    const now = this.ctx.currentTime;
    h.g.gain.cancelScheduledValues(now);
    h.g.gain.setValueAtTime(Math.max(0.0001, h.g.gain.value), now);
    h.g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    for (const n of h.nodes) n.stop(now + 0.3);
    this.hornNodes.delete(train.id);
    train.whistling = false;
    if (!this.hornNodes.size) for (const o of this.voices.values()) o.duck.gain.setTargetAtTime(1, now + 0.15, 0.15);
  }
  whistle(train, sec) {
    if (!this.ctx) return;
    if (this.hornNodes && this.hornNodes.has(train.id)) return; // already blowing: do not cut it short
    this.startHorn(train);
    const mine = this.hornNodes.get(train.id);
    setTimeout(() => this.hornNodes.get(train.id) === mine && this.stopHorn(train), sec * 1000);
  }
  departSignal(train) {
    // two short toots
    this.whistle(train, 0.35);
    setTimeout(() => this.voices.has(train.id) && this.whistle(train, 0.5), 600); // not if it was taken off
  }
  preview(engine) {
    // whistle/horn of an engine not on the layout (catalogue)
    const fake = { id: 'preview-' + engine.id, engine, vehicles: [], speed: 0 };
    const v = this.voice(fake);
    v.out.gain.value = 0.8;
    this.whistle(fake, 1.1);
    setTimeout(() => this.dropVoice(fake), 2500);
  }
}
