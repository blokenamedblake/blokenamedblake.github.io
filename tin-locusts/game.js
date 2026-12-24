// Tin Locusts: wind-up insects march on a rail yard. Old arcade rules, one finger, auto-fire.
// Plain canvas and Web Audio, no libraries, so older iPads can run it.
'use strict';
(function () {
const $ = (id) => document.getElementById(id);
const cv = $('c'), g = cv.getContext('2d');
const H = 1000, GROUND = 930, SHIPY = 868, COVERY = 716, TAU = Math.PI * 2;   // the world is always 1000 high; W follows the screen
let W = 1333, scale = 1, cell = 90, bg = null;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- settings ---------- */
// slow/fast: seconds per marching step with a full swarm / with one left. shots: most rivets in the air. fat: how forgiving his shot is.
const PACES = {
  Gentle: { slow: .85, fast: .17, shots: 1, gap: 2.2, fall: 250, lives: 5, fat: 14, bolt: 1350 },
  Steady: { slow: .68, fast: .11, shots: 2, gap: 1.4, fall: 330, lives: 4, fat: 8, bolt: 1250 },
  Lively: { slow: .52, fast: .07, shots: 3, gap: .85, fall: 420, lives: 3, fat: 4, bolt: 1250 },
};
const PTS = { h: 15, b: 25, m: 40 };
// h hopper, b beetle, m mantis. Each wave has its own shape.
const WAVES = [
  ['Clocking on', ['...mm...', '..bbbb..', '.hhhhhh.', 'hhhhhhhh']],
  ['Two gangs', ['mmm..mmm', 'bbb..bbb', 'hhh..hhh', 'hhh..hhh']],
  ['The arch', ['.mmmmmm.', 'bbbbbbbb', 'hh....hh', 'hh....hh', 'hh....hh']],
  ['Checked load', ['m.m.m.m.', '.b.b.b.b', 'b.b.b.b.', '.h.h.h.h', 'h.h.h.h.']],
  ['Arrowhead', ['mmmmmmmm', '.bbbbbb.', '..bbbb..', '..hhhh..', '...hh...']],
  ['Signal box', ['mmmmmmmm', 'b......b', 'b.mmmm.b', 'b......b', 'hhhhhhhh']],
  ['Points failure', ['mm....mm', '.bb..bb.', '..bbbb..', '.hh..hh.', 'hh....hh']],
  ['Three sidings', ['mm.mm.mm', 'bb.bb.bb', 'bb.bb.bb', 'hh.hh.hh', 'hh.hh.hh']],
  ['Diamond freight', ['...mm...', '.mmbbmm.', 'mbbbbbbm', '.hhbbhh.', '...hh...']],
  ['End of the line', ['mmmmmmmm', 'mbbbbbbm', 'bbbbbbbb', 'bhhhhhhb', 'hhhhhhhh']],
];

/* ---------- pixel pictures ---------- */
const COL = { K: '#ffd75e', G: '#e08a3c', D: '#7a3d17', E: '#fff', W: '#dff6ff', A: '#ffd75e', Y: '#8b97a5', L: '#c9d3dc', R: '#d8433f', H: '#dfe7ee', O: '#5c6875', T: '#38c9b4', C: '#2f7fd6', S: '#c9d3dc', P: '#f3e6c4', B: '#b3392f', X: '#0b1a22' };
const ART = {
  h: [['....KK..........', '...K..K.........', '....KK..........', '....K.....AA....', '..GGGGGGGG..A...', '.GGDGGDGGGEEG...', 'GGGGGGGGGGEXG...', '.YYYYYYYYYYY....'], ['..L.L...L.L.....', '.L...L.L...L....'], ['...L.L.L.L......', '..L..L.L..L.....']],
  b: [['.....KK.........', '....K..K........', '.....KK.........', '...RRRRRRR......', '..RRDRRRDRRR....', '.RRRRRRRRRRREE..', '.RDRRRDRRRDREXH.', '.YYYYYYYYYYYYY.H'], ['..OO...OO...OO..', '..OL...OL...OL..'], ['..LO...LO...LO..', '..OO...OO...OO..']],
  m: [['KK.......TTT....', 'KK......TTEXH...', '..K.....TTTT.H..', '..TT.....TT..H..', '.TTTT...TTT.H...', 'TTDTTTTTTTTH....', 'TTTTDTTTTT......', '.YYYYYYYY.......'], ['..L..L.L........', '.L..L...L.......'], ['...L.L..L.......', '...L..L.L.......']],
};
const SHIP = ['.......WW.......', '.......SS.......', '.......SS.......', '..CCC..SS..KK...', '..CWC.SSSS.KK...', '.CCCCCCCCCCCCCC.', 'CCCCCCCCCCCCCCCC', 'BBBBBBBBBBBBBBBB', '..OO..OOOO..OO..', '..OO..OOOO..OO..'];
const MAIL = ['.....PPPPPPPPPPPP.....', '..PPPPPPPPPPPPPPPPPP..', '.PPPBBPPPPPPPPPPBBPPPB', 'PPPBBBBPPPPPPPPBBBBPBB', '.PPPBBPPPPPPPPPPBBPPPB', '..PPPPPPPPPPPPPPPPPP..', '.....PPPPPPPPPPPP.....', '.......Y......Y.......', '.......GGGGGGGG.......', '........GGGGGG........'];
function pic(rows) { const c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length; const x = c.getContext('2d'); rows.forEach((r, j) => [...r].forEach((k, i) => { if (COL[k]) { x.fillStyle = COL[k]; x.fillRect(i, j, 1, 1); } })); return c; }
const SPR = {}; for (const k in ART) SPR[k] = [1, 2].map((f) => pic(ART[k][0].concat(ART[k][f])));
const SHIPPIC = pic(SHIP), MAILPIC = pic(MAIL);

/* ---------- saved on this device only ---------- */
const KEY = 'tin-locusts-1';
let save = { wave: 0, best: 0, pace: 'Gentle', mute: false };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run or private mode */ }
if (!PACES[save.pace]) save.pace = 'Gentle';
save.wave = clamp(save.wave | 0, 0, WAVES.length - 1);
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* plays on without saving */ } };

/* ---------- sound: clockwork, not music ---------- */
let ac = null, out = null, noise = null;
function wake() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); out = ac.createGain(); out.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  out.gain.value = save.mute ? 0 : .5;
  if (ac.state !== 'running') { const p = ac.resume(); if (p && p.catch) p.catch(() => {}); }
}
function voice(src, len, vol) { const v = ac.createGain(), t = ac.currentTime; v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.0008, t + len); src.connect(v); v.connect(out); src.start(t); src.stop(t + len); }
const quiet = () => !ac || save.mute || ac.state !== 'running';
function tone(f, len, vol, type, to) { if (quiet()) return; const o = ac.createOscillator(); o.type = type || 'square'; o.frequency.setValueAtTime(f, ac.currentTime); if (to) o.frequency.exponentialRampToValueAtTime(to, ac.currentTime + len); voice(o, len, vol); }
function hiss(len, vol, rate) { if (quiet()) return; const b = ac.createBufferSource(); b.buffer = noise; b.playbackRate.value = rate; voice(b, len, vol); }
const tick = (n) => { hiss(.05, .3, n % 2 ? 1.1 : .7); tone(n % 2 ? 118 : 88, .09, .3, 'triangle'); };   // tick, tock: faster as the swarm thins

/* ---------- game state ---------- */
const S = { mode: 'title', wave: 0, score: 0, lives: 5, t: 0, bugs: [], shot: null, rivets: [], bits: [], cover: [], x: 600, tx: 600, idle: 0 };
const pace = () => PACES[save.pace];
const bx = (b) => S.rows[b.r] + (b.c - 3.5) * cell, by = (b) => S.oy + b.r * 66;

function startWave(n, score, lives) {
  Object.assign(S, { mode: 'play', wave: n, score, lives, t: 0, bugs: [], shot: null, rivets: [], bits: [], idle: 0, dir: 1, ox: W / 2, oy: 175 + Math.min(n, 5) * 14, rows: Array(5).fill(W / 2), queue: [], stepT: 1, steps: 0, gapT: 2.5, mail: null, mailT: rnd(9, 16), down: 0, safe: 2, endT: 0 });
  WAVES[n][1].forEach((row, r) => [...row].forEach((k, c) => { if (k !== '.') S.bugs.push({ k, r, c }); }));
  S.total = S.bugs.length; makeCover(); save.wave = n; store(); paintBg(); hud(); show(false);
}
function makeCover() {   // three coal wagons that get chewed away, one small block at a time
  const U = Math.min(8, W / 110), n = 3; S.cover = [];
  for (let i = 0; i < n; i++) { const cells = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 20; c++) if (r > 2 || (r === 2 && c > 1 && c < 18) || (r === 1 && ((c > 3 && c < 9) || (c > 10 && c < 17))) || (r === 0 && c > 11 && c < 15)) cells.push([c, r]); S.cover.push({ x: W * (i + .5) / n - 10 * U, U, cells }); }
}
function chew(x, y, rad) {   // true if something was there; takes a bite
  for (const w of S.cover) {
    if (x < w.x - 6 || x > w.x + 20 * w.U + 6 || y < COVERY - 6 || y > COVERY + 9 * w.U + 6) continue;
    const near = (q) => Math.hypot(w.x + (q[0] + .5) * w.U - x, COVERY + (q[1] + .5) * w.U - y);
    if (w.cells.some((q) => near(q) < w.U * 1.1)) { w.cells = w.cells.filter((q) => near(q) > rad * w.U); return true; }
  }
  return false;
}
function burst(x, y, cols, n) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(60, 330); S.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(.3, .8), col: cols[i % cols.length], r: rnd(5, 11) }); } }
const say = (txt, x, y) => S.bits.push({ txt, x, y, vx: 0, vy: -40, life: 1.3, col: '#ffd75e' });

function lose() {
  if (S.safe > 0 || S.down > 0) return;
  S.lives--; S.down = 1.5; S.shot = null; S.rivets = []; burst(S.x, SHIPY, ['#2f7fd6', '#c9d3dc', '#ffb03a'], 34); hiss(.8, .7, .35); tone(160, .8, .3, 'sawtooth', 40); hud();
}
function step() {
  const half = cell * .42, d = S.dir * cell * .17, xs = S.bugs.map((b) => S.ox + (b.c - 3.5) * cell);
  if (Math.max(...xs) + d > W - half - 8 || Math.min(...xs) + d < half + 8) { S.dir *= -1; S.oy += 30; } else S.ox += d;
  S.steps++; tick(S.steps);
  for (let r = 0; r < 5; r++) S.queue.push({ r: 4 - r, t: r * .022, x: S.ox });   // the bottom row moves first and the rest follow
}
function update(dt) {
  S.t += dt; S.idle = held !== null || keys ? 0 : S.idle + dt;
  if (S.idle > 25) return pause('Still there?', 'I stopped the game for you. Carry on when you like.');
  if (keys) S.tx = clamp(S.tx + keys * 720 * dt, 60, W - 60);
  if (S.down > 0) {   // the short wait after being hit: everything holds still
    if ((S.down -= dt) > 0) return;
    if (S.lives <= 0) return end(false);
    S.safe = 2.2;
  }
  S.x = clamp(S.x + clamp((S.tx - S.x) * Math.min(1, dt * 14), -1100 * dt, 1100 * dt), 60, W - 60); S.safe -= dt;
  const P = pace(), full = S.bugs.length / S.total;

  if ((S.stepT -= dt) < 0 && S.bugs.length) { step(); S.stepT += P.fast + (P.slow - P.fast) * full; if (S.stepT < 0) S.stepT = 0; }
  for (const q of S.queue) if ((q.t -= dt) <= 0) S.rows[q.r] = q.x;
  S.queue = S.queue.filter((q) => q.t > 0);

  // One shot in the air at a time: a miss costs time, a hit reloads at once.
  if (!S.shot && S.t > .6) { S.shot = { x: S.x, y: SHIPY - 40 }; tone(720, .12, .1, 'square', 240); }
  if (S.shot) {
    const s = S.shot; s.y -= P.bolt * dt;
    const b = S.bugs.find((q) => Math.abs(bx(q) - s.x) < cell * .34 + P.fat && Math.abs(by(q) - s.y) < 34);
    if (b) { S.bugs.splice(S.bugs.indexOf(b), 1); S.score += PTS[b.k]; burst(bx(b), by(b), ['#ffd75e', '#c9d3dc', b.k === 'm' ? '#38c9b4' : b.k === 'b' ? '#d8433f' : '#e08a3c'], 14); hiss(.18, .4, .8); tone(300, .16, .16, 'square', 70); S.shot = null; hud(); }
    else if (S.mail && Math.abs(S.mail.x - s.x) < 84 && Math.abs(S.mail.y - s.y) < 40) { const p = [75, 125, 200][Math.floor(Math.random() * 3)]; S.score += p; say('+' + p, clamp(S.mail.x, 90, W - 90), S.mail.y + 60); burst(S.mail.x, S.mail.y, ['#f3e6c4', '#b3392f', '#fff'], 30); [523, 659, 880].forEach((f, i) => setTimeout(() => tone(f, .15, .16), i * 90)); S.mail = null; S.shot = null; S.mailT = rnd(18, 28); hud(); }
    else if (chew(s.x, s.y, 1.5) || s.y < 60) S.shot = null;
    else { const r = S.rivets.find((q) => Math.abs(q.x - s.x) < 16 && Math.abs(q.y - s.y) < 26); if (r) { r.dead = true; S.shot = null; burst(r.x, r.y, ['#ffb03a'], 6); } }
  }

  if ((S.gapT -= dt) < 0 && S.rivets.length < P.shots && S.bugs.length) {
    S.gapT = P.gap * rnd(.6, 1.3);
    const low = {}; for (const b of S.bugs) if (!low[b.c] || low[b.c].r < b.r) low[b.c] = b;   // only the lowest in a column can fire
    const l = Object.values(low), b = Math.random() < .35 ? l.sort((p, q) => Math.abs(bx(p) - S.x) - Math.abs(bx(q) - S.x))[0] : l[Math.floor(Math.random() * l.length)];
    S.rivets.push({ x: bx(b), y: by(b) + 30 });
  }
  for (const r of S.rivets) {
    r.y += P.fall * dt;
    if (r.y > GROUND) { r.dead = true; burst(r.x, GROUND, ['#ffb03a'], 4); } else if (chew(r.x, r.y, 1.9)) r.dead = true;
    else if (Math.abs(r.x - S.x) < 46 && Math.abs(r.y - SHIPY) < 34) { r.dead = true; lose(); }
  }
  S.rivets = S.rivets.filter((r) => !r.dead);

  if (S.mail) { S.mail.x += S.mail.v * dt; if (S.mail.x < -120 || S.mail.x > W + 120) { S.mail = null; S.mailT = rnd(18, 28); } }
  else if ((S.mailT -= dt) < 0) { const l = Math.random() < .5; S.mail = { x: l ? -110 : W + 110, y: 118, v: (l ? 1 : -1) * 120 }; tone(392, .3, .12, 'triangle'); setTimeout(() => tone(330, .4, .12, 'triangle'), 260); }

  const deep = S.bugs.length ? Math.max(...S.bugs.map(by)) : 0;
  if (deep > COVERY - 30) for (const b of S.bugs) if (by(b) > COVERY - 40) chew(bx(b), by(b) + 20, 3.2);
  if (deep > SHIPY - 60) { S.oy = 175; S.safe = 0; lose(); say('They got through!', W / 2, 520); }   // costs a life, then they start again from the top
  if (!S.bugs.length && (S.endT += dt) > 1) end(true);
}
function effects(dt) { for (const b of S.bits) { b.x += b.vx * dt; b.y += b.vy * dt; if (!b.txt) b.vy += 500 * dt; b.life -= dt; } S.bits = S.bits.filter((b) => b.life > 0); }

/* ---------- cards and buttons ---------- */
function hud() { $('score').textContent = S.score; $('info').textContent = 'Wave ' + (S.wave + 1) + '  Best ' + Math.max(save.best, S.score); }
function show(on, title, text, go) {
  $('card').hidden = !on; $('hud').hidden = on; if (!on) return;
  $('title').textContent = title; $('text').textContent = text; $('go').textContent = go; $('fresh').hidden = !(save.wave > 0); buttons();
}
function buttons() {
  $('snd').textContent = save.mute ? 'Sound is off' : 'Sound is on';
  $('paces').innerHTML = Object.keys(PACES).map((p) => `<button data-p="${p}" aria-pressed="${p === save.pace}">${p}</button>`).join('');
}
function pause(title, text) { if (S.mode !== 'play') return; S.mode = 'pause'; show(true, title || 'Paused', text || 'Take your time.', 'Carry on'); }
function end(won) {
  save.best = Math.max(save.best, S.score);
  if (!won) { S.mode = 'over'; show(true, 'Game over', 'Score ' + S.score + '. Best ' + save.best + '. You can start again from this wave.', 'Play again'); tone(220, .9, .2, 'square', 80); }
  else {
    [392, 523, 784].forEach((f, i) => setTimeout(() => tone(f, .25, .16), i * 130));
    if (S.wave === WAVES.length - 1) { S.mode = 'win'; save.wave = 0; show(true, 'Yard saved', 'All 10 waves beaten. Score ' + S.score + '.', 'Play again'); }
    else { S.mode = 'done'; save.wave = S.wave + 1; const more = S.lives < pace().lives; if (more) S.lives++; show(true, 'Wave ' + (S.wave + 1) + ' cleared', (more ? 'You get one engine back. ' : '') + 'Next: ' + WAVES[S.wave + 1][0] + '.', 'Next wave'); }
  }
  store();
}
$('go').onclick = () => {
  wake();
  if (S.mode === 'pause') { S.mode = 'play'; S.idle = 0; show(false); } else if (S.mode === 'done') startWave(save.wave, S.score, S.lives); else startWave(save.wave, 0, pace().lives);
};
$('fresh').onclick = () => { wake(); startWave(0, 0, pace().lives); };
$('pause').onclick = () => pause();
$('snd').onclick = () => { save.mute = !save.mute; store(); wake(); buttons(); tone(523, .15, .15); };
$('paces').onclick = (e) => { const p = e.target.dataset.p; if (p) { save.pace = p; store(); buttons(); } };

/* ---------- one finger, anywhere on the screen ---------- */
let held = null, keys = 0;
const aim = (px) => { S.tx = clamp(px / innerWidth * W, 60, W - 60); S.idle = 0; };
if (window.PointerEvent) {
  // the newest finger wins, so a resting palm does not lock the engine
  cv.addEventListener('pointerdown', (e) => { held = e.pointerId; wake(); aim(e.clientX); });
  addEventListener('pointermove', (e) => { if (e.pointerId === held) aim(e.clientX); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (e.pointerId === held) held = null; });
} else for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => { wake(); aim(e.changedTouches[0].clientX); });
for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => e.preventDefault(), { passive: false });
for (const n of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(n, (e) => e.preventDefault());
addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') keys = -1; if (e.key === 'ArrowRight') keys = 1; if (e.key === 'Escape') pause(); });
addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); if (ac) ac.suspend(); } });

/* ---------- drawing ---------- */
function paintBg() {   // painted tiny, then blown up, so the yard is made of chunky pixels
  const w = Math.ceil(W / 6), h = Math.ceil(H / 6); bg = document.createElement('canvas'); bg.width = w; bg.height = h; const c = bg.getContext('2d');
  let seed = 7 + S.wave * 31; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647; R();
  ['#041a24', '#062430', '#08303e', '#0c3f4d', '#17525a', '#3d6457', '#8a6a42', '#c9763a'].forEach((col, i) => { c.fillStyle = col; const y = [0, 40, 68, 90, 106, 118, 127, 133][i]; c.fillRect(0, y, w, h); if (i) for (let x = 0; x < w; x += 2) c.fillRect(x, y - 2, 1, 1); });
  for (let i = 0; i < 60; i++) { c.fillStyle = R() < .5 ? '#7fb7bd' : '#3f7f8a'; c.fillRect(R() * w | 0, R() * 86 | 0, 1, 1); }
  c.fillStyle = '#052029'; let x = 0; while (x < w) { const k = R(), bw = 8 + R() * 16 | 0, bh = 5 + R() * 12 | 0; c.fillRect(x, 140 - bh, bw, 20); if (k < .3) { c.fillRect(x + 2, 128 - bh, 3, 14); } else if (k < .5) { for (let i = 0; i < bw / 2; i++) c.fillRect(x + i, 140 - bh - i / 2 | 0, bw - i * 2, 1); } x += bw + (R() * 5 | 0); }
  c.fillStyle = '#ffb03a'; for (let i = 0; i < w / 9; i++) c.fillRect(R() * w | 0, 137 + R() * 2 | 0, 1, 1);
  c.fillStyle = '#10222a'; c.fillRect(0, 141, w, h);
  c.fillStyle = '#5a3a22'; for (let i = 0; i < w; i += 5) c.fillRect(i, 153, 3, 5);
  c.fillStyle = '#b9c6cf'; c.fillRect(0, 153, w, 1); c.fillStyle = '#6e7c87'; c.fillRect(0, 157, w, 1);
}
const stamp = (img, x, y, w, flip) => { const h = w * img.height / img.width; if (flip) { g.save(); g.translate(x, 0); g.scale(-1, 1); g.drawImage(img, -w / 2, y - h / 2, w, h); g.restore(); } else g.drawImage(img, x - w / 2, y - h / 2, w, h); };
function draw() {
  g.setTransform(scale, 0, 0, scale, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(bg, 0, 0, bg.width * 6, bg.height * 6);
  if (S.mode === 'title') return;
  for (const w of S.cover) for (const [c, r] of w.cells) { g.fillStyle = r < 3 ? ((c + r) % 2 ? '#2b333b' : '#414b55') : r === 3 ? '#f0a24a' : r === 8 ? '#59301a' : c % 5 === 0 ? '#8f4a22' : '#b8622e'; g.fillRect(w.x + c * w.U, COVERY + r * w.U, w.U + .5, w.U + .5); }
  for (const b of S.bugs) stamp(SPR[b.k][S.steps % 2], bx(b), by(b), cell * .94, S.dir < 0);
  if (S.mail) stamp(MAILPIC, S.mail.x, S.mail.y, 150, S.mail.v < 0);
  g.fillStyle = '#ff8a2a'; for (const r of S.rivets) { g.fillRect(r.x - 9, r.y - 15, 18, 8); g.fillRect(r.x - 4, r.y - 7, 8, 24); }
  if (S.shot) { g.fillStyle = '#fff'; g.fillRect(S.shot.x - 4, S.shot.y - 18, 8, 34); g.fillStyle = '#8fd8ff'; g.fillRect(S.shot.x - 4, S.shot.y + 16, 8, 10); }
  if (S.down <= 0 && (S.safe <= 0 || S.t * 8 % 2 < 1.3)) stamp(SHIPPIC, S.x, SHIPY + 18, 104);
  for (let i = 0; i < S.lives; i++) stamp(SHIPPIC, 40 + i * 58, 976, 44);
  g.textAlign = 'center';
  for (const b of S.bits) { g.globalAlpha = Math.min(1, b.life * 2); g.fillStyle = b.col; if (b.txt) { g.font = '700 42px "Courier New",monospace'; g.fillText(b.txt, b.x, b.y); } else g.fillRect(b.x - b.r / 2, b.y - b.r / 2, b.r, b.r); }
  if (S.mode === 'play' && S.t < 3) { g.globalAlpha = Math.min(1, 3 - S.t); g.fillStyle = '#ffd75e'; g.font = '700 ' + Math.min(54, W * .065) + 'px "Courier New",monospace'; g.fillText(WAVES[S.wave][0], W / 2, 620); }
  g.globalAlpha = 1;
}
function resize() {
  const d = Math.min(window.devicePixelRatio || 1, 2), old = W;
  cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d); scale = cv.height / H; W = cv.width / scale; cell = Math.min(94, W * .1);
  const k = W / old; for (const a of [S.rivets, S.bits]) for (const o of a) o.x *= k;
  for (const o of [S.shot, S.mail]) if (o) o.x *= k;
  S.x *= k; S.tx *= k; if (S.rows) { S.ox *= k; S.rows = S.rows.map((x) => x * k); for (const q of S.queue) q.x *= k; }
  for (const w of S.cover) { const mid = (w.x + 10 * w.U) * k; w.U = Math.min(8, W / 110); w.x = mid - 10 * w.U; }
  paintBg();
}
addEventListener('resize', resize);

let last = 0;
function tickAll(dt) { if (S.mode === 'play') update(dt); if (S.mode !== 'pause') effects(dt); }
function frame(t) { const dt = Math.min(.04, (t - last) / 1000 || 0); last = t; if (!api.manual) { tickAll(dt); draw(); } requestAnimationFrame(frame); }
const api = window.TL = { S, save, step: tickAll, draw, startWave, WAVES, PACES, SPR, SHIPPIC, bx, by, get cell() { return cell; }, manual: false };   // used by the play tests

S.wave = save.wave; S.x = S.tx = W / 2; resize();
show(true, 'Tin Locusts', 'Wind-up locusts are marching on the yard. Slide one finger to move. Your engine fires by itself.', save.wave ? 'Carry on: Wave ' + (save.wave + 1) : 'Play');
requestAnimationFrame(frame);
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
