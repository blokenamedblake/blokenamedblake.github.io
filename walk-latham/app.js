// Camera, controls, signs and map for Walk Latham.
"use strict";
(async () => {
  const $ = id => document.getElementById(id), touch = matchMedia('(pointer:coarse)').matches, T = THREE;
  $('help').textContent = touch
    ? 'Real streets, paths, creek and hills. Left thumb walks. Right thumb looks around. Tap the round map to jump anywhere.'
    : 'Real streets, paths, creek and hills. W A S D or arrow keys walk, mouse looks, Shift runs, R walks by itself, M opens the map, Esc frees the mouse.';
  const fail = m => { $('go').textContent = m; };
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { return fail('This device cannot show 3D'); }
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(70, 1, .1, 4000), HAZE = '#b9cbdc';
  const Q = new URLSearchParams(location.search), pxCap = touch ? 9e5 : 1.7e6; let ratio = 1, far = touch ? 520 : 900; { const full = innerWidth * innerHeight; ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(pxCap / full)); }
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .88; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  const fog = scene.fog = new T.Fog(HAZE, far * .3, far); scene.background = new T.Color(HAZE);
  Hi.lights(scene, touch);
  // textures
  const TL = new T.TextureLoader, tex = {}, wrap = (t, n = 8) => { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = touch ? 2 : n; return t; }, ld = (k, f, srgb, x = 1, y = x) => TL.loadAsync('tex/' + f).then(t => { wrap(t).repeat.set(x, y); if (srgb) t.colorSpace = T.SRGBColorSpace; tex[k] = t; });
  const img = u => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = u; });
  let skyImg, photoImg, hifi;
  try { [skyImg, photoImg, hifi] = await Promise.all([img('tex/sky.webp'), img('wolff.webp'), fetch('hifi.json').then(r => r.json()), ld('brick', 'brick.webp', 1, .714, .698), ld('brickN', 'brick_n.webp', 0, .714, .698), ld('tile', 'tile.webp', 1, .76, .78), ld('tileN', 'tile_n.webp', 0, .76, .78), ld('ribN', 'rib_n.webp', 0, .8), ld('plank', 'plank.webp', 1), ld('bark', 'bark.webp', 1), ld('leaf', 'leaf.png', 1), ld('grass', 'grass.png', 1), ld('detail', 'detail.webp', 0), ld('window', 'window.webp', 1)]); } catch (e) { console.error(e); return fail('Could not load the pictures. Reload to try again.'); }
  tex.leaf.wrapS = tex.leaf.wrapT = tex.grass.wrapS = tex.grass.wrapT = T.ClampToEdgeWrapping;
  { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#b5aea1'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 9000; i++) { const v = 120 + Math.random() * 120 | 0; g.fillStyle = `rgba(${v},${v},${v * .94 | 0},.22)`; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); } g.fillStyle = 'rgba(70,64,56,.45)'; g.fillRect(0, 0, 256, 1); tex.concrete = wrap(new T.CanvasTexture(c)); tex.concrete.colorSpace = T.SRGBColorSpace; tex.concrete.repeat.set(1, .4); }
  // sky photo, turned so its sun sits where the light comes from
  const skyT = new T.Texture(skyImg); skyT.colorSpace = T.SRGBColorSpace; skyT.wrapS = T.RepeatWrapping; skyT.generateMipmaps = false; skyT.minFilter = T.LinearFilter; skyT.needsUpdate = true;
  const TURN = .6 - (Math.atan2(Hi.SUN.z, Hi.SUN.x) / (2 * Math.PI) + .5), VT = 1088 / 2048;
  { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'), o = ((-TURN % 1) + 1) % 1 * 1024;  for (const k of [-1024, 0]) g.drawImage(skyImg, 0, 0, skyImg.width, skyImg.height * .5 / VT, o + k, 0, 1024, 256); { const q = g.createLinearGradient(0, 240, 0, 512); q.addColorStop(0, '#39422c'); q.addColorStop(.12, '#4b523a'); q.addColorStop(.3, '#6b6a60'); q.addColorStop(1, '#5c5c50'); g.fillStyle = q; g.fillRect(0, 250, 1024, 262); g.filter = 'blur(3px)'; for (let i = 0; i < 260; i++) { const x = i * 4, h = 10 + 16 * Math.abs(Math.sin(i * .21) * Math.sin(i * .083 + 1)) + 6 * Math.random(); g.fillStyle = ['#2f3a24', '#3b472c', '#48533a', '#8a7a68'][i % 23 === 0 ? 3 : i % 3]; g.beginPath(); g.ellipse(x, 256, 11, h, 0, 0, 7); g.fill(); } g.filter = 'none'; } const e = tex.env = new T.CanvasTexture(c); e.mapping = T.EquirectangularReflectionMapping; e.colorSpace = T.SRGBColorSpace; }
  const sky = new T.Mesh(new T.SphereGeometry(3000, 48, 24), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, toneMapped: false, uniforms: { sk: { value: skyT }, hz: { value: new T.Color(HAZE).convertLinearToSRGB() } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 hz;uniform sampler2D sk;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 tos(vec3 c){return pow(c,vec3(1./2.2));}
    void main(){vec3 v=normalize(d);float e=v.y,u=atan(v.z,v.x)/6.2831853+.5+${TURN.toFixed(5)},t=acos(clamp(e,-1.,1.))/3.14159265;vec3 c=tos(textureLod(sk,vec2(u,1.-min(t,.497)/${VT.toFixed(5)}),0.).rgb);c=pow(c,vec3(.8,.76,.84));c=mix(c,vec3(dot(c,vec3(.33))),.04);c=mix(hz,c,smoothstep(.0,.13,e)*.75+.25);
    float a=atan(v.z,-v.x),w=.35+.65*smoothstep(-.2,.9,dot(normalize(v.xz),normalize(vec2(-1.,.55))));float r=.012+.062*w*(n(vec2(a*5.,1.))*.6+n(vec2(a*13.,4.))*.3+n(vec2(a*31.,9.))*.1);float r2=r*.62+.012*n(vec2(a*9.,20.));vec3 hc=vec3(.42,.52,.63);c=mix(c,mix(hz,hc,.62),smoothstep(.0012,-.0012,e-r));c=mix(c,mix(hz,hc*vec3(.82,.9,.86),.85),smoothstep(.0012,-.0012,e-r2));
    c=mix(c,hz,smoothstep(r2*.9,-.035,e));gl_FragColor=vec4(c,1.);}` }));
  sky.renderOrder = -1; scene.add(sky);
  const size = () => { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = cam.aspect < 1 ? 78 : 68; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size();

  let W; Hi.far.value = far;
  try {
    const r = await fetch('data.json'); if (!r.ok) throw Error(r.status); const D = await r.json();
    if (document.fonts) await Promise.race([document.fonts.load('800 38px Overpass'), new Promise(f => setTimeout(f, 1500))]).catch(() => { });
    // photo: soft edge so it melts into the painted suburb
    { const n = touch ? 2048 : 4096, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.drawImage(photoImg, 0, 0, n, n); g.globalCompositeOperation = 'destination-in'; for (const [x, y] of [[1, 0], [0, 1]]) { const q = g.createLinearGradient(0, 0, x * n, y * n); q.addColorStop(0, '#0000'); q.addColorStop(.05, '#000'); q.addColorStop(.95, '#000'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, n, n); }
      World.photo = c; World.hifi = hifi; World.touch = touch; World.tex = tex; const t = World.photoTex = new T.Texture(touch ? c : photoImg); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
      const m = document.createElement('canvas'); m.width = m.height = 1600; const h = m.getContext('2d', { willReadFrequently: true }); h.drawImage(photoImg, 0, 0, 1600, 1600); const d = h.getImageData(0, 0, 1600, 1600).data, [bx, bz, bs] = hifi.box; World.photoPx = (x, z) => { const u = (x - bx) * 4 | 0, v = (z + hifi.dz - bz) * 4 | 0; if (u < 40 || v < 40 || u > 1559 || v > 1559 || Hi.drop(x, z) < -.004) return null; const i = (v * 1600 + u) * 4; return [d[i], d[i + 1], d[i + 2]]; }; }
    W = await World.build(D, renderer, scene, m => { $('go').textContent = m; return new Promise(f => setTimeout(f, 20)); });
  } catch (e) { console.error(e); return fail('Could not load the map. Reload to try again.'); }
  W.setQuality(far, touch ? 1024 : 1536);
  $('credit').textContent += ` ${W.nEst} houses in the wider suburb are estimates placed on real blocks.`;

  // ---------- player ----------
  // every start is a random spot on a random Latham street (longer streets come up more often); nothing is remembered between visits
  const segs = []; let segL = 0; for (const r of W.roads) if (r.cls === 'r' && r.name) for (let i = 1; i < r.p.length; i++) { const a = r.p[i - 1], b = r.p[i]; if (W.inside(a[0], a[1], W.bound) && W.inside(b[0], b[1], W.bound)) segs.push([a, b, segL += Math.hypot(b[0] - a[0], b[1] - a[1])]); }
  const randomSpot = () => { const q = Math.random() * segL, [a, b] = segs.find(s => s[2] >= q), t = Math.random(), f = Math.random() < .5 ? 1 : -1; return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, yaw: Math.atan2(-(b[0] - a[0]) * f, -(b[1] - a[1]) * f), pitch: .03 }; };
  const P = randomSpot(), TITLE = { x: P.x, z: P.z }; let playing = false;
  const okPos = s => s && [s.x, s.z, s.yaw].every(Number.isFinite) && Math.abs(s.x) < 1230 && s.z > -1390 && s.z < 1310;
  const load = s => { if (okPos(s)) Object.assign(P, { x: s.x, z: s.z, yaw: s.yaw, pitch: +s.pitch || 0 }); };
  try { localStorage.removeItem('walk-latham-3'); } catch (e) { } // old versions saved the last position
  const hot = window.claude && window.claude.hot; const snap = () => ({ x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch });
  if (hot) { try { hot.snapshot(snap); hot.ready ? hot.ready(d => load(d)) : load(hot.data); } catch (e) { } }
  const keys = {}, joy = { x: 0, y: 0 }; let auto = false, run = false, eye = W.ground(P.x, P.z) + 1.65, bob = 0;
  const near = (x, z) => W.inside(x, z, W.bound) || W.bound.some((a, i) => W.segD(x, z, a, W.bound[(i + 1) % W.bound.length]) < 45);
  function place(x, z, yaw) { // land on the nearest free spot
    let best = null; for (let r = 0; r < 40 && !best; r += 1.5) for (let a = 0; a < 6.28 && !best; a += .5) { const p = { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r }, q = { ...p }; W.collide(p, .4); if (Math.hypot(p.x - q.x, p.z - q.z) < .01 && !W.inBuilding(p.x, p.z) && near(p.x, p.z)) best = p; }
    if (!best) return false; P.x = best.x; P.z = best.z; if (yaw !== undefined) P.yaw = yaw; P.pitch = 0; eye = W.ground(P.x, P.z) + 1.65; for (let i = 0; i < 12; i++) W.update(P.x, P.z, 1); return true;
  }
  function step(dt) {
    let f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) - joy.y, s = (keys.d ? 1 : 0) - (keys.a ? 1 : 0) + joy.x; if (auto && !f) f = 1;
    P.yaw -= ((keys.arrowright ? 1 : 0) - (keys.arrowleft ? 1 : 0)) * 1.7 * dt;
    const l = Math.hypot(f, s), v = (run || keys.shift ? 8.5 : 3.2) * Math.min(1, l);
    if (l > .05) {
      f /= l; s /= l; let d = v * dt; const dx = -Math.sin(P.yaw) * f + Math.cos(P.yaw) * s, dz = -Math.cos(P.yaw) * f - Math.sin(P.yaw) * s;
      while (d > 0) { const q = Math.min(d, .25), o = { x: P.x, z: P.z }; d -= q; P.x += dx * q; P.z += dz * q; W.collide(P, .4); if (!near(P.x, P.z) || W.inBuilding(P.x, P.z)) { P.x = o.x; P.z = o.z; break; } } bob += v * dt;
    }
    const g = W.ground(P.x, P.z) + 1.65; eye += (g - eye) * Math.min(1, dt * 12);
  }

  // ---------- input ----------
  const press = (b, on) => { b.setAttribute('aria-pressed', on); return on; };
  const mapOpen = () => !$('map').hidden;
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (/^(input|select)$/i.test(e.target.tagName)) return; if (k === 'm' && playing) { mapOpen() ? closeMap() : openMap(); return; } if (k === 'r' && playing && !mapOpen() && !e.repeat) { auto = press($('auto'), !auto); return; } if (k === 'escape' && mapOpen()) return closeMap(); if (!playing || mapOpen()) return; keys[k] = true; if (/^arrow/.test(k)) e.preventDefault(); if ('ws'.includes(k) || k === 'arrowdown') auto = press($('auto'), false); });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  const view = $('view'); let look = null, stick = null;
  const turn = (dx, dy, k) => { P.yaw -= dx * k; P.pitch = Math.max(-1.3, Math.min(1.3, P.pitch - dy * k)); };
  const lock = () => { if (!touch && view.requestPointerLock) { try { const r = view.requestPointerLock(); r && r.catch && r.catch(() => { }); } catch (e) { } } };
  view.addEventListener('pointerdown', e => {
    if (!playing) return; view.focus(); try { view.setPointerCapture(e.pointerId); } catch (_) { }
    if (e.pointerType === 'mouse') { lock(); look = { id: e.pointerId, x: e.clientX, y: e.clientY }; return; }
    if (e.clientX < innerWidth * .5 && !stick) { stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; auto = press($('auto'), false); $('stick').hidden = false; $('stick').style.left = e.clientX + 'px'; $('stick').style.top = e.clientY + 'px'; }
    else if (!look) look = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  view.addEventListener('pointermove', e => {
    if (document.pointerLockElement === view) return turn(e.movementX, e.movementY, .0023);
    if (stick && e.pointerId === stick.id) { let dx = (e.clientX - stick.x) / 50, dy = (e.clientY - stick.y) / 50; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } joy.x = dx; joy.y = dy; $('stick').firstElementChild.style.transform = `translate(${dx * 40}px,${dy * 40}px)`; }
    else if (look && e.pointerId === look.id) { turn(e.clientX - look.x, e.clientY - look.y, .005); look.x = e.clientX; look.y = e.clientY; }
  });
  const up = e => { if (stick && e.pointerId === stick.id) { stick = null; joy.x = joy.y = 0; $('stick').hidden = true; $('stick').firstElementChild.style.transform = ''; } if (look && e.pointerId === look.id) look = null; };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up); addEventListener('contextmenu', e => e.preventDefault());
  $('auto').onclick = () => { auto = press($('auto'), !auto); }; $('run').onclick = () => { run = press($('run'), !run); };

  // ---------- where am I ----------
  const named = W.roads.filter(r => r.cls === 'r' && r.name || r.name && r.br === 3);
  function where() {
    let b = null, bd = 16; for (const r of named) for (let i = 1; i < r.p.length; i++) { const d = W.segD(P.x, P.z, r.p[i - 1], r.p[i]) - r.w / 2; if (d < bd) { bd = d; b = r.name; } }
    if (!b) for (const a of W.areas) if (W.inside(P.x, P.z, a.p)) { b = a.name; break; }
    if (!b) { let d0 = 1e9; for (const r of named) for (let i = 1; i < r.p.length; i++) { const d = W.segD(P.x, P.z, r.p[i - 1], r.p[i]); if (d < d0) { d0 = d; b = 'Near ' + r.name; } } }
    let n = null, nd = 90; for (const q of W.pois.concat(W.areas)) { const d = Math.hypot(q.x - P.x, q.z - P.z); if (d < nd && q.name !== b) { nd = d; n = q; } }
    if ($('where').textContent !== b) $('where').textContent = b; $('nearby').textContent = n ? `${n.name}, ${Math.round(nd / 5) * 5} m` : `${Math.round(W.ground(P.x, P.z) + 550)} m above sea level`;
  }
  const arrow = (g, x, y, s) => { g.save(); g.translate(x, y); g.rotate(-P.yaw); g.beginPath(); g.moveTo(0, -s); g.lineTo(s * .7, s * .8); g.lineTo(0, s * .4); g.lineTo(-s * .7, s * .8); g.closePath(); g.fillStyle = '#ffc845'; g.strokeStyle = '#17231d'; g.lineWidth = s * .2; g.stroke(); g.fill(); g.restore(); };
  const mg = $('mc').getContext('2d');
  function mini() { const m = 300, s = W.mapS; mg.fillStyle = '#9b9c5c'; mg.fillRect(0, 0, 264, 264); mg.drawImage(W.overview, (P.x - m / 2 - W.X0) * s, (P.z - m / 2 - W.Z0) * s, m * s, m * s, 0, 0, 264, 264); arrow(mg, 132, 132, 17); }

  // ---------- map ----------
  const big = $('big'), bg = big.getContext('2d'); let showEst = false;
  const MX = W.X0 + 60, MZ = W.Z0 + 70, MW = 2330, MH = 2590; // map window, metres
  function drawBig() { big.width = MW * W.mapS; big.height = MH * W.mapS; bg.drawImage(W.overview, (W.X0 - MX) * W.mapS, (W.Z0 - MZ) * W.mapS); if (showEst) { bg.fillStyle = '#ffc845'; for (const b of W.blds) if (b.est) bg.fillRect((b.x - MX) * W.mapS - 4, (b.z - MZ) * W.mapS - 4, 8, 8); } arrow(bg, (P.x - MX) * W.mapS, (P.z - MZ) * W.mapS, 30); fit(); }
  function fit() { const w = $('mapwrap'), k = Math.min(w.clientWidth / big.width, w.clientHeight / big.height); big.style.width = big.width * k + 'px'; big.style.height = big.height * k + 'px'; }
  function openMap() { if (document.pointerLockElement) document.exitPointerLock(); for (const k in keys) keys[k] = false; auto = press($('auto'), false); $('map').hidden = false; $('hud').hidden = true; drawBig(); $('close').focus(); }
  function closeMap() { $('map').hidden = true; $('hud').hidden = false; view.focus(); }
  addEventListener('resize', () => mapOpen() && fit());
  $('mini').onclick = openMap; $('close').onclick = closeMap;
  big.onclick = e => { const r = big.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * big.width / W.mapS + MX, z = (e.clientY - r.top) / r.height * big.height / W.mapS + MZ; if (place(x, z)) { closeMap(); lock(); } };
  $('est').onclick = () => { showEst = press($('est'), !showEst); W.estMesh.visible = showEst; $('est').textContent = showEst ? 'Hide estimated houses' : 'Show estimated houses'; drawBig(); };
  const go = {}; { // jump list: streets inside Latham, and named places
    const st = {}; for (const r of W.roads) if (r.cls === 'r' && r.name) { const i = r.p.length >> 1, a = r.p[Math.max(0, i - 1)], b = r.p[Math.min(r.p.length - 1, i)]; let L = 0; r.p.forEach((q, j) => { if (j) L += Math.hypot(q[0] - r.p[j - 1][0], q[1] - r.p[j - 1][1]); }); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (W.inside(m[0], m[1], W.bound) && (!st[r.name] || L > st[r.name].L)) st[r.name] = { x: m[0], z: m[1], yaw: Math.atan2(-(b[0] - a[0]), -(b[1] - a[1])), L }; }
    const pl = {}; for (const q of W.pois.concat(W.areas)) if (W.inside(q.x, q.z, W.bound) && !st[q.name] && !/^SR /.test(q.name)) pl[q.name] = pl[q.name] || q;
    const s3 = W.roads.find(r => r.br === 3); if (s3) pl[s3.name] = { x: s3.p[0][0], z: s3.p[0][1], yaw: Math.atan2(-(s3.p[1][0] - s3.p[0][0]), -(s3.p[1][1] - s3.p[0][1])) };
    for (const [lab, o] of [['Places', pl], ['Streets', st]]) { const g = document.createElement('optgroup'); g.label = lab; for (const n of Object.keys(o).sort()) { const q = document.createElement('option'); q.value = q.textContent = n; g.append(q); go[n] = o[n]; } $('jump').append(g); }
  }
  $('jump').onchange = e => { const g = go[e.target.value]; e.target.value = ''; if (g && place(g.x, g.z, g.yaw)) closeMap(); };

  // ---------- loop ----------
  $('go').onclick = () => { playing = true; $('start').hidden = true; $('hud').hidden = false; view.focus(); for (let i = 0; i < 50 && !place(P.x, P.z); i++) Object.assign(P, randomSpot()); lock(); where(); mini(); };
  let last = performance.now(), slow = 0, tHud = 0, ft = 16, spin = 0;
  function draw(dt) {
    if (playing) { if (!mapOpen()) step(dt); cam.position.set(P.x, eye + Math.sin(bob * 2.6) * .025, P.z); cam.rotation.set(P.pitch, P.yaw, 0, 'YXZ'); }
    else { spin += dt * .03; const { x, z } = TITLE; cam.position.set(x + Math.sin(spin + 2.4) * 135, W.height(x, z) + 48, z + Math.cos(spin + 2.4) * 150); cam.lookAt(x, W.height(x, z) - 6, z); }
    sky.position.copy(cam.position); W.update(cam.position.x, cam.position.z, 1); const fx = playing ? P.x : TITLE.x, fz = playing ? P.z : TITLE.z; Hi.frame(fx, W.height(fx, fz), fz, performance.now() / 1000); renderer.render(scene, cam);
  }
  function frame(t) {
    requestAnimationFrame(frame); if (window.__stop) return; const dt = Math.min(.1, (t - last) / 1000); last = t; draw(dt);
    if (!playing || document.hidden) return; ft += (dt * 1000 - ft) * .04; slow = ft > 37 ? slow + dt : 0;
    if (slow > 3) { slow = -4; if (ratio > .6) { ratio = Math.max(.6, ratio * .85); size(); } else if (far > 320) { far *= .8; fog.near = far * .3; fog.far = far; Hi.far.value = far; W.setQuality(far); } }
    if (t - tHud > 180) { tHud = t; where(); mini(); }
  }
  $('go').disabled = false; $('go').textContent = 'Start walking'; requestAnimationFrame(frame);
  window.__scene = scene; window.__walk = { P, W, draw, step, place, where, mini, keys, renderer, cam, go, near, still(x, z, yaw, pitch = 0) { P.x = x; P.z = z; P.yaw = yaw; P.pitch = pitch; eye = W.ground(x, z) + 1.65; for (let i = 0; i < 60 && W.update(x, z, 4); i++); draw(0); where(); mini(); } };
})();
