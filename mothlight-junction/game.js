// Mothlight Junction: moon-moths want the station lamps. One finger moves the trolley; the lamp fires by itself.
// Plain canvas and Web Audio, no libraries, so older iPads can run it.
'use strict';
(function () {
const $ = (id) => document.getElementById(id);
const cv = $('c'), g = cv.getContext('2d');
const H = 1000, RAIL = 905, LAMPY = 742, TAU = Math.PI * 2;   // the world is always 1000 high; W follows the screen
let W = 1333, scale = 1, bg = null;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- settings ---------- */
const PACES = {
  Gentle: { fire: .46, dive: 8, gap: 1.9, nibble: 6, aim: 150 },
  Steady: { fire: .42, dive: 5.6, gap: 1.2, nibble: 4, aim: 90 },
  Lively: { fire: .36, dive: 4, gap: .75, nibble: 2.8, aim: 50 },
};
const KINDS = {
  dusty:   { hp: 1, r: 34, pts: 10, wing: '#ffd9c2', spot: '#e2557b', body: '#7a3b52' },
  lantern: { hp: 2, r: 38, pts: 20, wing: '#7ff0dc', spot: '#126d78', body: '#0f4a5a' },
  velvet:  { hp: 3, r: 46, pts: 30, wing: '#c9a4ff', spot: '#5a2bb0', body: '#33176b' },
  duchess: { hp: 26, r: 118, pts: 500, wing: '#ffb347', spot: '#b3133b', body: '#5c0f2c' },
};
// Dances: moth p (0 to 1 along the flock) at time t gives a place from -1 to 1 around the middle of the sky.
const DANCES = {
  ring:   (p, t) => [Math.cos(p * TAU + t * .5), .8 * Math.sin(p * TAU + t * .5)],
  eight:  (p, t) => { const a = p * 4.4 + t * .55; return [Math.sin(a), .7 * Math.sin(2 * a)]; },
  flower: (p, t) => { const a = p * TAU + t * .3, r = .65 + .35 * Math.cos(3 * a + t * .5); return [r * Math.cos(a) * 1.1, r * Math.sin(a)]; },
  arrow:  (p, t) => { const q = p * 2 - 1; return [q * .85 + .15 * Math.sin(t * .6), .6 - Math.abs(q) * 1.2]; },
  ripple: (p, t) => { const q = p * 2 - 1; return [q, .6 * Math.sin(q * 4 + t * 1.1)]; },
  shell:  (p, t) => { const a = p * 9 + t * .5, r = .25 + .75 * p; return [r * Math.cos(a), .85 * r * Math.sin(a)]; },
  twins:  (p, t) => { const s = p < .5 ? -1 : 1, a = p * 2 * TAU + t * .7 * s; return [s * .55 + .4 * Math.cos(a), .6 * Math.sin(a)]; },
};
const NIGHTS = [
  ['First lamps', '#241552', [['arrow', 'dusty', 7], ['ring', 'dusty', 8]]],
  ['The milk train', '#1b2560', [['ripple', 'dusty', 9], ['eight', 'dusty', 9]]],
  ['Teal wings', '#0f3357', [['ring', 'dusty', 9], ['arrow', 'lantern', 5]]],
  ['Fog on the points', '#2e2a55', [['flower', 'dusty', 10], ['twins', 'lantern', 6]]],
  ['Two by two', '#3a1a52', [['twins', 'dusty', 12], ['ripple', 'lantern', 7]]],
  ['The Duchess calls', '#4a1338', [['ring', 'dusty', 8], ['duchess', 'duchess', 1]]],
  ['Velvet hour', '#231060', [['shell', 'dusty', 11], ['arrow', 'velvet', 5]]],
  ['Goods train late', '#14395a', [['eight', 'lantern', 8], ['ripple', 'velvet', 5]]],
  ['Petals', '#4d1a55', [['flower', 'lantern', 10], ['flower', 'dusty', 12]]],
  ['Full moon', '#1d2f6b', [['shell', 'lantern', 9], ['twins', 'velvet', 6]]],
  ['Last train home', '#33134a', [['eight', 'velvet', 7], ['ring', 'lantern', 10], ['ripple', 'dusty', 12]]],
  ['The Duchess returns', '#55102f', [['shell', 'velvet', 7], ['duchess', 'duchess', 1], ['flower', 'dusty', 12]]],
];

// Every night comes round twice: the second pass has two more moths in each flock (never a second Duchess).
for (const n of NIGHTS) n[2].push(...n[2].filter((w) => w[1] !== 'duchess').map(([d, k, c]) => [d, k, c + 2]));

/* ---------- saved on this device only ---------- */
const KEY = 'mothlight-1';
let save = { night: 0, best: 0, pace: 'Gentle', mute: false, score: 0 };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run or private mode */ }
if (!PACES[save.pace]) save.pace = 'Gentle';
save.night = clamp(save.night | 0, 0, NIGHTS.length - 1);
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* plays on without saving */ } };

/* ---------- sound: every hit plays the next note of a slow tune ---------- */
let ac = null, out = null;
function wake() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); out = ac.createGain(); out.connect(ac.destination);
  }
  out.gain.value = save.mute ? 0 : .5;
  if (ac.state !== 'running') { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); }
}
function tone(f, len, vol, type, to) {
  if (!ac || save.mute || ac.state !== 'running') return;
  const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime;
  o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + len);
  o.connect(v); v.connect(out); o.start(t); o.stop(t + len);
}
const SCALE = [294, 330, 392, 440, 523, 587, 659, 784], TUNE = [0, 2, 4, 3, 5, 4, 2, 1, 3, 5, 7, 6, 4, 5, 3, 2];
let note = 0;
const chime = (up) => { const f = SCALE[TUNE[note++ % TUNE.length]] * (up || 1); tone(f, .5, .28); tone(f * 2, .3, .08, 'sine'); };

/* ---------- game state ---------- */
const S = { mode: 'title', night: 0, score: 0, t: 0, moths: [], bolts: [], bits: [], lamps: [], wave: 0, waveT: 0, fireT: 0, triple: 0, fly: null, flyT: 12, idle: 0, endT: 0, x: 600, tx: 600 };
const pace = () => PACES[save.pace];
const lampX = (i) => W * (i + .5) / 7;

function startNight(n, score) {
  Object.assign(S, { mode: 'play', night: n, score, startScore: score, t: 0, moths: [], bolts: [], bits: [], wave: 0, waveT: 0, fireT: 0, triple: 0, fly: null, flyT: 12, idle: 0, endT: 0 });
  S.lamps = Array.from({ length: 7 }, () => ({ lit: true, k: 1 }));
  save.night = n; save.score = score; store();
  paintBg(); spawn(); hud(); show(false);
}
function spawn() {
  const [dance, kind, n] = NIGHTS[S.night][2][S.wave++], K = KINDS[kind];
  const order = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - .5);
  S.waveT = 0;
  for (let i = 0; i < n; i++) S.moths.push({ kind, r: K.r, hp: K.hp, max: K.hp, dance, p: n > 1 ? i / (dance === 'ring' || dance === 'flower' || dance === 'twins' ? n : n - 1) : 0,
    age: -i * .14, st: 'dance', dive: kind === 'duchess' ? 4 : 3.5 + order[i] * pace().gap, x: W / 2, y: -200, flap: Math.random() * 9, hurt: 0 });
}
function sendDown(m) {
  const lit = S.lamps.map((l, i) => i).filter((i) => S.lamps[i].lit);
  if (!lit.length) return;
  const free = lit.filter((i) => !S.moths.some((o) => o.lamp === i && o.st !== 'away'));
  const from = free.length ? free : lit;
  Object.assign(m, { st: 'dive', lamp: from[Math.floor(Math.random() * from.length)], u: 0, x0: m.x, y0: m.y });
}
function burst(x, y, col, n) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(40, 260); S.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(.4, 1), col, r: rnd(3, 8) }); } }
const say = (txt, x, y) => S.bits.push({ txt, x, y, vx: 0, vy: -60, life: 1.3, col: '#fff4dc' });

function hit(m) {
  m.hp--; m.hurt = .12;
  if (m.hp > 0) { tone(180, .1, .12, 'square', 120); return; }
  const K = KINDS[m.kind];
  m.dead = true; S.score += K.pts; chime(m.kind === 'velvet' ? .5 : 1); burst(m.x, m.y, K.wing, m.kind === 'duchess' ? 70 : 14);
  if (m.kind === 'duchess') { say('Good night, Duchess!', W / 2, 380); [1, 1.25, 1.5, 2].forEach((f, i) => setTimeout(() => tone(294 * f, .9, .25), i * 140)); }
  hud();
}
function catchFly(f) {
  const i = S.lamps.findIndex((l) => !l.lit);
  if (i >= 0) { S.lamps[i].lit = true; say('Lamp back on!', clamp(f.x, 160, W - 160), f.y); }
  else { S.triple = 10; say('Triple light!', clamp(f.x, 160, W - 160), f.y); }
  burst(f.x, f.y, '#fff07a', 24); chime(2); S.fly = null; S.flyT = rnd(16, 24);
}

function update(dt) {
  S.t += dt; S.waveT += dt; S.idle += dt;
  if (held !== null) S.idle = 0;   // a finger resting still is still playing
  if (S.idle > 25) { pause('Still there?', 'I stopped the game so the lamps are safe. Carry on when you like.'); return; }
  const P = pace(), nx = S.x + (S.tx - S.x) * Math.min(1, dt * 11);
  S.x = clamp(nx, 60, W - 60);
  if (keys) { S.tx = clamp(S.tx + keys * 700 * dt, 60, W - 60); S.idle = 0; }

  S.triple = Math.max(0, S.triple - dt); S.fireT -= dt;
  if (S.fireT <= 0) {
    S.fireT = P.fire; tone(900, .06, .025, 'sine', 1300);
    for (const vx of S.triple ? [-150, 0, 150] : [0]) S.bolts.push({ x: S.x, y: RAIL - 95, vx });
  }
  for (const b of S.bolts) {
    // Aim help: the light bends a little towards the nearest moth above it.
    let near = null, d = P.aim;
    for (const m of S.moths) if (m.age > 0 && m.y < b.y && m.y > 20) { const e = Math.abs(m.x - b.x); if (e < d) { d = e; near = m; } }
    if (near) b.vx += clamp((near.x - b.x) * 6 - b.vx, -1500 * dt, 1500 * dt);
    b.x += b.vx * dt; b.y -= 900 * dt;
    for (const m of S.moths) if (!m.dead && Math.hypot(m.x - b.x, m.y - b.y) < m.r + 12) { b.y = -99; hit(m); break; }
    if (S.fly && b.y > 0 && Math.hypot(S.fly.x - b.x, S.fly.y - b.y) < 60) { b.y = -99; catchFly(S.fly); }
  }
  S.bolts = S.bolts.filter((b) => b.y > -20);

  const R = Math.min(W * .40, 430);
  for (const m of S.moths) {
    m.age += dt; m.flap += dt * (m.st === 'dive' ? 13 : 9); m.hurt -= dt;
    if (m.age < 0) continue;
    if (m.kind === 'duchess') {
      const e = Math.min(1, m.age / 3);
      m.x = W / 2 + Math.sin(m.age * .45) * (W / 2 - 150); m.y = -150 + e * 430 + Math.sin(m.age * .9) * 60;
      m.dive -= dt;
      if (m.dive < 0) { m.dive = P.gap * 1.6; const k = { kind: 'dusty', r: 34, hp: 1, max: 1, age: 1, x: m.x, y: m.y, flap: 0, hurt: 0 }; sendDown(k); if (k.st) (S.born = S.born || []).push(k); }
    } else if (m.st === 'dance') {
      const [a, b] = DANCES[m.dance](m.p, S.waveT), e = 1 - Math.pow(1 - Math.min(1, m.age / 2.4), 3);
      m.x = W / 2 + a * R; m.y = -120 + (300 + b * 170 + 120) * e;
      m.dive -= dt; if (m.dive < 0) sendDown(m);
    } else if (m.st === 'dive') {
      if (!S.lamps[m.lamp].lit) { sendDown(m); if (!S.lamps[m.lamp].lit) m.st = 'away'; continue; }
      m.u = Math.min(1, m.u + dt / P.dive);
      const lx = lampX(m.lamp), sway = Math.sin(m.u * 11) * 70 * (1 - m.u);
      m.x = clamp(m.x0 + (lx - m.x0) * m.u + sway, 30, W - 30); m.y = m.y0 + (LAMPY - 34 - m.y0) * m.u;
      if (m.u >= 1) { m.st = 'nibble'; m.n = P.nibble; tone(140, .35, .2, 'sawtooth', 100); }
    } else if (m.st === 'nibble') {
      const L = S.lamps[m.lamp];
      m.x = lampX(m.lamp) + Math.sin(m.age * 3) * 16; m.y = LAMPY - 34 + Math.sin(m.age * 5) * 8; m.n -= dt;
      if (!L.lit) m.st = 'away';
      else if (m.n <= 0) { L.lit = false; m.st = 'away'; tone(330, .8, .3, 'triangle', 90); burst(m.x, LAMPY, '#ffc861', 12); }
    } else { m.y -= 330 * dt; if (m.y < -140) m.dead = true; }
  }
  if (S.born) { S.moths.push(...S.born); S.born = null; }
  S.moths = S.moths.filter((m) => !m.dead);

  if (S.fly) { S.fly.x += S.fly.v * dt; S.fly.y = 520 + Math.sin(S.t * 2) * 50; if (S.fly.x < -80 || S.fly.x > W + 80) { S.fly = null; S.flyT = rnd(16, 24); } }
  else if ((S.flyT -= dt) < 0) { const l = Math.random() < .5; S.fly = { x: l ? -60 : W + 60, y: 520, v: (l ? 1 : -1) * 110 }; }

  if (S.wave < NIGHTS[S.night][2].length && S.moths.length <= 3 && S.waveT > 3) spawn();
  const lit = S.lamps.filter((l) => l.lit).length;
  if (!lit) return end(false);
  if (S.wave >= NIGHTS[S.night][2].length && !S.moths.length && (S.endT += dt) > 1.3) end(true, lit);
}
function effects(dt) {
  for (const b of S.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; }
  S.bits = S.bits.filter((b) => b.life > 0);
  for (const l of S.lamps) l.k += ((l.lit ? 1 : 0) - l.k) * Math.min(1, dt * 5);
}

/* ---------- cards and buttons ---------- */
function hud() {
  $('score').textContent = S.score;
  $('info').textContent = 'Night ' + (S.night + 1) + '  ·  Best ' + Math.max(save.best, S.score);
}
function show(on, title, text, go) {
  $('card').hidden = !on; $('hud').hidden = on;
  if (!on) return;
  $('title').textContent = title; $('text').textContent = text; $('go').textContent = go;
  $('fresh').hidden = !(save.night > 0); buttons();
}
function buttons() {
  $('snd').textContent = save.mute ? 'Sound is off' : 'Sound is on';
  $('paces').innerHTML = Object.keys(PACES).map((p) => `<button data-p="${p}" aria-pressed="${p === save.pace}">${p}</button>`).join('');
}
function pause(title, text) { if (S.mode !== 'play') return; S.mode = 'pause'; show(true, title || 'Paused', text || 'Take your time.', 'Carry on'); }
function end(won, lit) {
  if (won) S.score += lit * 25;
  save.best = Math.max(save.best, S.score);
  if (!won) {
    S.mode = 'dark'; S.score = S.startScore;
    show(true, 'Lights out', 'The moths got every lamp this time. They light up again just fine.', 'Try this night again');
  } else if (S.night === NIGHTS.length - 1) {
    S.mode = 'win'; save.night = 0; save.score = 0;
    show(true, 'Morning at last', 'You kept the lamps burning for all 12 nights. Score: ' + S.score + '.', 'Play again');
  } else {
    S.mode = 'done'; save.night = S.night + 1; save.score = S.score;
    show(true, 'Night ' + (S.night + 1) + ' done', lit + (lit === 1 ? ' lamp' : ' lamps') + ' still lit. Bonus ' + lit * 25 + '. Next: ' + NIGHTS[S.night + 1][0] + '.', 'Next night');
    [1, 1.5, 2].forEach((f, i) => setTimeout(() => tone(294 * f, .8, .22), i * 160));
  }
  store();
}
$('go').onclick = () => {
  wake();
  if (S.mode === 'pause') { S.mode = 'play'; S.idle = 0; show(false); } else if (S.mode === 'dark') startNight(S.night, S.startScore);
  else startNight(save.night, save.score);
};
$('fresh').onclick = () => { wake(); startNight(0, 0); };
$('pause').onclick = () => pause();
$('snd').onclick = () => { save.mute = !save.mute; store(); wake(); buttons(); if (!save.mute) chime(); };
$('paces').onclick = (e) => { const p = e.target.dataset.p; if (p) { save.pace = p; store(); buttons(); } };

/* ---------- one finger, anywhere on the screen ---------- */
let held = null;
const aim = (px) => { S.tx = clamp(px / innerWidth * W, 60, W - 60); S.idle = 0; };
if (window.PointerEvent) {
  // the newest finger wins, so a resting palm does not lock the trolley
  cv.addEventListener('pointerdown', (e) => { held = e.pointerId; wake(); aim(e.clientX); });
  addEventListener('pointermove', (e) => { if (e.pointerId === held) aim(e.clientX); });
  addEventListener('pointerup', (e) => { if (e.pointerId === held) held = null; });
  addEventListener('pointercancel', (e) => { if (e.pointerId === held) held = null; });
} else for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => { wake(); aim(e.changedTouches[0].clientX); });
for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => e.preventDefault(), { passive: false });
for (const n of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(n, (e) => e.preventDefault());
let keys = 0;
addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') keys = -1; if (e.key === 'ArrowRight') keys = 1; if (e.key === 'Escape') pause(); });
addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); if (ac) ac.suspend(); } });

/* ---------- pictures ---------- */
function moth(c, K, open) {   // one moth, wings 1 = wide open
  const wing = (s) => {
    c.save(); c.scale(s * (.35 + .65 * open), 1);
    c.fillStyle = K.wing;
    c.beginPath(); c.moveTo(4, -8); c.bezierCurveTo(26, -58, 84, -52, 78, -20); c.bezierCurveTo(74, 4, 34, 12, 4, 6); c.fill();
    c.beginPath(); c.moveTo(4, 2); c.bezierCurveTo(40, 4, 62, 26, 46, 44); c.bezierCurveTo(36, 54, 14, 40, 4, 16); c.fill();
    c.fillStyle = K.spot; c.beginPath(); c.arc(52, -24, 12, 0, TAU); c.fill(); c.beginPath(); c.arc(33, 27, 7, 0, TAU); c.fill();
    c.fillStyle = '#fff8e6'; c.beginPath(); c.arc(54, -26, 4.5, 0, TAU); c.fill();
    c.strokeStyle = K.spot; c.lineWidth = 3; c.beginPath(); c.moveTo(8, -8); c.quadraticCurveTo(38, -10, 72, -14); c.stroke();
    c.restore();
  };
  wing(1); wing(-1);
  c.fillStyle = K.body; c.beginPath(); c.ellipse(0, 6, 9, 27, 0, 0, TAU); c.fill();
  c.fillStyle = K.wing; for (const y of [8, 17, 25]) c.fillRect(-7, y, 14, 3);
  c.fillStyle = K.body; c.beginPath(); c.arc(0, -20, 11, 0, TAU); c.fill();
  c.strokeStyle = K.wing; c.lineWidth = 3; c.lineCap = 'round';
  for (const s of [1, -1]) { c.beginPath(); c.moveTo(3 * s, -28); c.quadraticCurveTo(8 * s, -46, 22 * s, -48); c.stroke(); for (const k of [.45, .75]) { c.beginPath(); c.moveTo(3 * s + 15 * s * k, -30 - 17 * k); c.lineTo(3 * s + 15 * s * k + 7 * s, -26 - 17 * k); c.stroke(); } }
  c.fillStyle = '#fff'; for (const s of [1, -1]) { c.beginPath(); c.arc(5 * s, -22, 4.6, 0, TAU); c.fill(); }
  c.fillStyle = '#1c1238'; for (const s of [1, -1]) { c.beginPath(); c.arc(5 * s, -21, 2.3, 0, TAU); c.fill(); }
}
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
function glow(col, r) { const c = canvas(r * 2, r * 2), x = c.getContext('2d'), q = x.createRadialGradient(r, r, 0, r, r, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, r * 2, r * 2); return c; }
const FR = 7, SPR = {}, LAMPGLOW = glow('rgba(255,196,92,.75)', 128), BOLTGLOW = glow('rgba(255,246,180,.9)', 32), MOTHGLOW = {};
for (const k in KINDS) {
  const s = KINDS[k].r / 42 * 1.6;   // drawn once each, then stamped: quick on old iPads
  SPR[k] = Array.from({ length: FR }, (_, i) => { const c = canvas(180 * s, 130 * s), x = c.getContext('2d'); x.scale(s, s); x.translate(90, 68); moth(x, KINDS[k], i / (FR - 1)); return c; });
  MOTHGLOW[k] = glow(KINDS[k].wing + '55', 64);
}

function paintBg() {
  bg = canvas(W * scale, H * scale); const c = bg.getContext('2d'); c.scale(scale, scale);
  let seed = S.night * 97 + 11; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647; R();
  const sky = c.createLinearGradient(0, 0, 0, 800); sky.addColorStop(0, '#0d0a26'); sky.addColorStop(.55, NIGHTS[S.night][1]); sky.addColorStop(1, '#c4566b'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; for (let i = 0; i < 130; i++) { c.globalAlpha = .2 + R() * .6; c.beginPath(); c.arc(R() * W, R() * 560, 1 + R() * 1.8, 0, TAU); c.fill(); } c.globalAlpha = 1;
  const mx = W * (.2 + .6 * ((S.night * .37) % 1)), my = 210, q = c.createRadialGradient(mx, my, 60, mx, my, 330); q.addColorStop(0, 'rgba(255,236,190,.4)'); q.addColorStop(1, 'rgba(255,236,190,0)'); c.fillStyle = q; c.fillRect(0, 0, W, 700);
  c.fillStyle = '#ffeec4'; c.beginPath(); c.arc(mx, my, 92, 0, TAU); c.fill();
  c.fillStyle = '#ecd29c'; for (const [a, b, r] of [[-34, -20, 18], [22, 26, 24], [38, -36, 11], [-22, 42, 10]]) { c.beginPath(); c.arc(mx + a, my + b, r, 0, TAU); c.fill(); }
  [['#5b2a5e', 610, 60, .006], ['#3a1c4f', 670, 44, .009], ['#24123c', 735, 26, .013]].forEach(([col, y, a, f], i) => {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 10; x += 10) c.lineTo(x, y + Math.sin(x * f + i * 2 + S.night) * a + Math.sin(x * f * 2.3 + i) * a * .35); c.lineTo(W, H); c.fill();
  });
  // the station
  const sx = W * .5; c.fillStyle = '#170b2b';
  c.fillRect(sx - 190, 690, 380, 140); c.beginPath(); c.moveTo(sx - 215, 694); c.lineTo(sx - 165, 636); c.lineTo(sx + 165, 636); c.lineTo(sx + 215, 694); c.fill();
  c.fillRect(sx - 34, 560, 68, 90); c.beginPath(); c.moveTo(sx - 44, 564); c.lineTo(sx, 520); c.lineTo(sx + 44, 564); c.fill();
  c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(sx, 596, 22, 0, TAU); c.fill(); c.strokeStyle = '#170b2b'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx, 580); c.lineTo(sx, 596); c.lineTo(sx + 12, 602); c.stroke();
  c.fillStyle = '#ff9e4f'; for (const x of [-160, -100, 64, 124]) c.fillRect(sx + x, 724, 36, 50);
  c.fillStyle = '#4b2338'; c.fillRect(sx - 24, 722, 48, 100);
  // platform, sleepers and rails
  c.fillStyle = '#6b4a66'; c.fillRect(0, 822, W, 40); c.fillStyle = '#ffd58a'; c.fillRect(0, 822, W, 6);
  c.fillStyle = '#2a1a33'; c.fillRect(0, 862, W, H - 862);
  c.fillStyle = '#5d3f3a'; for (let x = 8; x < W; x += 46) c.fillRect(x, RAIL + 2, 26, 46);
  for (const y of [RAIL, RAIL + 34]) { c.fillStyle = '#d9dbe8'; c.fillRect(0, y, W, 5); c.fillStyle = '#6a6f86'; c.fillRect(0, y + 5, W, 5); }
}
function stamp(img, x, y, w, h) { g.drawImage(img, x - w / 2, y - h / 2, w, h); }
function trolley(x) {
  const y = RAIL;
  const beam = g.createLinearGradient(0, y - 90, 0, y - 620); beam.addColorStop(0, S.triple ? 'rgba(255,240,122,.42)' : 'rgba(255,226,150,.26)'); beam.addColorStop(1, 'rgba(255,226,150,0)');
  g.fillStyle = beam; g.beginPath(); g.moveTo(x - 14, y - 92); g.lineTo(x - 78, y - 620); g.lineTo(x + 78, y - 620); g.lineTo(x + 14, y - 92); g.fill();
  g.fillStyle = '#c8374a'; g.fillRect(x - 66, y - 34, 132, 22); g.fillStyle = '#ffc861'; g.fillRect(x - 66, y - 34, 132, 5);
  for (const s of [-40, 40]) { const a = x / 22; g.fillStyle = '#1b1024'; g.beginPath(); g.arc(x + s, y - 12, 19, 0, TAU); g.fill(); g.strokeStyle = '#d9dbe8'; g.lineWidth = 4; g.beginPath(); g.arc(x + s, y - 12, 14, 0, TAU); g.moveTo(x + s + Math.cos(a) * 14, y - 12 + Math.sin(a) * 14); g.lineTo(x + s - Math.cos(a) * 14, y - 12 - Math.sin(a) * 14); g.stroke(); }
  g.fillStyle = '#8a5a1f'; g.fillRect(x - 12, y - 56, 24, 24); g.fillStyle = '#e0a53a'; g.beginPath(); g.moveTo(x - 18, y - 54); g.lineTo(x - 30, y - 92); g.lineTo(x + 30, y - 92); g.lineTo(x + 18, y - 54); g.fill();
  g.fillStyle = '#fff6cf'; g.beginPath(); g.ellipse(x, y - 92, 30, 8, 0, 0, TAU); g.fill();
  // the driver, cap on, looking up
  g.fillStyle = '#2f5fa8'; g.fillRect(x - 60, y - 66, 26, 34); g.fillStyle = '#f2c19a'; g.beginPath(); g.arc(x - 47, y - 78, 14, 0, TAU); g.fill();
  g.fillStyle = '#22386b'; g.fillRect(x - 62, y - 95, 30, 11); g.fillRect(x - 40, y - 87, 16, 4); g.fillStyle = '#f4f4f4'; g.beginPath(); g.ellipse(x - 42, y - 71, 8, 4, 0, 0, TAU); g.fill();
}
function draw() {
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bg, 0, 0); g.setTransform(scale, 0, 0, scale, 0, 0);
  S.lamps.forEach((l, i) => {
    const x = lampX(i); g.fillStyle = '#120a20'; g.fillRect(x - 5, LAMPY + 14, 10, 84); g.fillRect(x - 16, LAMPY + 92, 32, 8); g.fillRect(x - 17, LAMPY - 24, 34, 7);
    if (l.k > .03) { g.globalAlpha = l.k; const s = 230 + Math.sin(S.t * 3 + i) * 8; stamp(LAMPGLOW, x, LAMPY, s, s); g.globalAlpha = 1; }
    g.fillStyle = l.k > .5 ? '#fff0b8' : '#55506a'; g.beginPath(); g.arc(x, LAMPY, 19, 0, TAU); g.fill(); g.strokeStyle = '#120a20'; g.lineWidth = 4; g.stroke();
  });
  for (const m of S.moths) {
    if (m.age < 0) continue;
    const s = m.r / 42, f = SPR[m.kind][Math.round((.5 + .5 * Math.sin(m.flap)) * (FR - 1))];
    stamp(MOTHGLOW[m.kind], m.x, m.y, m.r * 4.4, m.r * 4.4);
    if (m.hurt > 0) g.globalAlpha = .5; stamp(f, m.x, m.y, 180 * s, 130 * s); g.globalAlpha = 1;
    if (m.st === 'nibble') { g.strokeStyle = '#ff5e5e'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(lampX(m.lamp), LAMPY - 14, 66, -TAU / 4, -TAU / 4 + TAU * Math.max(0, m.n / pace().nibble)); g.stroke(); }
    if (m.kind === 'duchess') { g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(m.x - 90, m.y - 158, 180, 14); g.fillStyle = '#ffc861'; g.fillRect(m.x - 90, m.y - 158, 180 * m.hp / m.max, 14); }
  }
  if (S.fly) { const p = 120 + Math.sin(S.t * 8) * 22; stamp(BOLTGLOW, S.fly.x, S.fly.y, p, p); g.fillStyle = '#fff07a'; g.beginPath(); g.arc(S.fly.x, S.fly.y, 15, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(S.fly.x + 15 * s, S.fly.y - 15, 15, 7, s * -.7 + Math.sin(S.t * 30) * .3, 0, TAU); g.fill(); } }
  for (const b of S.bolts) { stamp(BOLTGLOW, b.x, b.y, 54, 84); g.fillStyle = '#fffbe0'; g.beginPath(); g.ellipse(b.x, b.y, 6, 20, 0, 0, TAU); g.fill(); }
  if (S.mode !== 'title') trolley(S.x);
  g.textAlign = 'center';
  for (const b of S.bits) { g.globalAlpha = Math.min(1, b.life * 1.6); g.fillStyle = b.col; if (b.txt) { g.font = '800 40px "Avenir Next","Trebuchet MS",sans-serif'; g.fillText(b.txt, b.x, b.y); } else { g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); } }
  if (S.mode === 'play' && S.t < 4) { g.globalAlpha = Math.min(1, 4 - S.t); g.fillStyle = '#fff4dc'; g.font = '800 ' + Math.min(52, W * .06) + 'px "Avenir Next","Trebuchet MS",sans-serif'; g.fillText(NIGHTS[S.night][0], W / 2, 420); g.font = '600 ' + Math.min(32, W * .042) + 'px "Avenir Next","Trebuchet MS",sans-serif'; g.fillText('Slide a finger. The lamp fires by itself.', W / 2, 470); }
  g.globalAlpha = 1;
}
function resize() {
  const d = Math.min(window.devicePixelRatio || 1, 2), old = W;
  cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); scale = cv.height / H; W = cv.width / scale;
  const k = W / old; for (const a of [S.moths, S.bolts, S.bits]) for (const o of a) { o.x *= k; if (o.x0) o.x0 *= k; }
  S.x *= k; S.tx *= k; if (S.fly) S.fly.x *= k;
  paintBg();
}
addEventListener('resize', resize);

let last = 0;
function step(dt) { if (S.mode === 'play') update(dt); if (S.mode !== 'pause') effects(dt); if (S.mode === 'title') S.t += dt; }
function frame(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!api.manual) { step(dt); draw(); } requestAnimationFrame(frame); }
const api = window.MJ = { S, save, step, draw, startNight, NIGHTS, moth, KINDS, manual: false };   // used by the play tests

S.night = save.night; S.lamps = Array.from({ length: 7 }, () => ({ lit: true, k: 1 })); S.x = S.tx = W / 2; resize();
show(true, 'Mothlight Junction', 'Moon-moths want the station lamps. Slide one finger to move the trolley. The lamp fires by itself.', save.night ? 'Carry on: Night ' + (save.night + 1) : 'Play');
requestAnimationFrame(frame);
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
