// Hi-fi layer for Wolff Crescent: sun shadows, real trees, kerbs, grass, cars, house details. Needs THREE and is used by world.js and app.js.
"use strict";
const Hi = (() => {
  const T = THREE, X = {}, SUN = X.SUN = new T.Vector3(-.55, .95, -.62).normalize();
  const hash = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rr = (a, b) => a + (b - a) * rnd();
  const lin = (r, g, b) => { const c = new T.Color().setRGB(r / 255, g / 255, b / 255, T.SRGBColorSpace); return [c.r, c.g, c.b]; };
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  // ---------- one sun, two shadow maps: sharp near the player, wide further out ----------
  {
    const s = T.ShaderChunk.lights_fragment_begin, a = s.indexOf('#if ( NUM_DIR_LIGHTS > 0 )'), b = s.indexOf('#if ( NUM_RECT_AREA_LIGHTS'), d = s.slice(a, b), info = d.match(/getDirectionalLightInfo\([^;]*;/)[0], re = d.match(/RE_Direct\([^;]*;/)[0];
    const sh = i => `getShadow( directionalShadowMap[ ${i} ], directionalLightShadows[ ${i} ].shadowMapSize, directionalLightShadows[ ${i} ].shadowBias, directionalLightShadows[ ${i} ].shadowRadius, vDirectionalShadowCoord[ ${i} ] )`;
    T.ShaderChunk.lights_fragment_begin = s.slice(0, a) + `#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
    { DirectionalLight directionalLight = directionalLights[ 0 ]; ${info}
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
    if ( receiveShadow ) { vec2 e0 = abs( vDirectionalShadowCoord[ 0 ].xy / vDirectionalShadowCoord[ 0 ].w - .5 ), e1 = abs( vDirectionalShadowCoord[ 1 ].xy / vDirectionalShadowCoord[ 1 ].w - .5 ); float m0 = max( e0.x, e0.y ), m1 = max( e1.x, e1.y );
      if ( m0 < .485 ) directLight.color *= ${sh(0)}; else if ( m1 < .49 ) directLight.color *= mix( ${sh(1)}, 1., smoothstep( .4, .49, m1 ) ); }
    #endif
    ${re} }
    #endif\n` + s.slice(b);
  }

  // ---------- small mesh builder ----------
  class B {
    constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
    v(p, n, c, u) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c[0], c[1], c[2]); this.u.push(u[0], u[1]); }
    q(a, b, c, d, n, k, u) { const U = u || [[0, 0], [1, 0], [1, 1], [0, 1]], N = Array.isArray(n[0]) ? n : [n, n, n, n], K = Array.isArray(k[0]) ? k : [k, k, k, k]; for (const i of [0, 1, 2, 0, 2, 3]) this.v([a, b, c, d][i], N[i], K[i], U[i]); }
    geo() { const g = new T.BufferGeometry, f = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); f('uv', this.u, 2); return g; }
  }
  const norm = v => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function tube(g, P, R, col, N = 6) { // P points, R radii
    const ring = P.map((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)], d = norm([q[0] - o[0], q[1] - o[1], q[2] - o[2]]), a = norm(cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), b = cross(d, a); return Array.from({ length: N + 1 }, (_, k) => { const t = k / N * 6.2832, n = [0, 1, 2].map(j => a[j] * Math.cos(t) + b[j] * Math.sin(t)); return { p: [0, 1, 2].map(j => p[j] + n[j] * R[i]), n }; }); });
    let L = 0; for (let i = 1; i < P.length; i++) { const l0 = L; L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]) * 3; for (let k = 0; k < N; k++) { const a = ring[i - 1][k], b = ring[i - 1][k + 1], c = ring[i][k + 1], d = ring[i][k]; g.q(b.p, a.p, d.p, c.p, [b.n, a.n, d.n, c.n], col, [[(k + 1) / N, l0], [k / N, l0], [k / N, L], [(k + 1) / N, L]]); } }
  }
  const TILE = [[0, .5], [.5, .5], [0, 0], [.5, 0]]; // leaf atlas: gum, broad, conifer, shrub
  function card(g, c, sx, sy, tile, n, ao, up = 0) { // a leaf spray facing a random way
    const a = rnd() * 6.283, tilt = (rnd() - .5) * 1.6 * (1 - up), r = [Math.cos(a), 0, Math.sin(a)], f = [-Math.sin(a), 0, Math.cos(a)], u = [f[0] * Math.sin(tilt), Math.cos(tilt), f[2] * Math.sin(tilt)];
    const P = (i, j) => [c[0] + r[0] * i * sx + u[0] * j * sx, c[1] + (r[1] * i + u[1] * j) * sy, c[2] + r[2] * i * sx + u[2] * j * sx], [tu, tv] = TILE[tile], fl = rnd() < .5 ? 1 : 0, U = (x, y) => [tu + .004 + .492 * (fl ? 1 - x : x), tv + .004 + .492 * y], k = ao * rr(.88, 1.12);
    g.q(P(-.5, -.5), P(.5, -.5), P(.5, .5), P(-.5, .5), n, [k, k, k], [U(0, 0), U(1, 0), U(1, 1), U(0, 1)]);
  }
  // Unit trees: height 1, crown radius 1. Scaled by real height and radius.
  function treeGum(sd) {
    seed = sd; const w = new B, l = new B, bark = [.78, .72, .64], A = .46; const lean = [rr(-.1, .1), 0, rr(-.1, .1)], fork = [lean[0], rr(.3, .38), lean[2]];
    tube(w, [[0, -.03, 0], [lean[0] * .3, fork[1] * .4, lean[2] * .4], fork], [.046, .036, .03], bark, 8);
    const cl = []; for (let i = 0; i < 24; i++) { const t = (i + .5) / 24, r = Math.sqrt(t) * .8, a = i * 2.39996 + rr(-.3, .3); cl.push([Math.cos(a) * r, .62 + .3 * (1 - t * t) * rr(.55, 1.05) - .1 * t * rnd(), Math.sin(a) * r]); }
    const limbs = []; for (let i = 0; i < 5; i++) { const a = i * 1.2566 + rr(-.3, .3), e = [Math.cos(a) * rr(.35, .5), rr(.58, .7), Math.sin(a) * rr(.35, .5)], m = [(fork[0] + e[0]) * .5 + rr(-.05, .05), (fork[1] + e[1]) * .5 - .03, (fork[2] + e[2]) * .5]; tube(w, [fork, m, e], [.024, .017, .011], bark, 6); limbs.push(e, m); }
    for (const c of cl) { const e = limbs.reduce((b, q) => Math.hypot(q[0] - c[0], q[2] - c[2], q[1] - c[1]) < Math.hypot(b[0] - c[0], b[2] - c[2], b[1] - c[1]) ? q : b), m = [(e[0] + c[0]) / 2, (e[1] + c[1]) / 2 - .02, (e[2] + c[2]) / 2]; tube(w, [e, m, c], [.012, .008, .004], bark, 4);
      for (let k = 0; k < 8; k++) { const o = [rr(-.17, .17), rr(-.075, .06), rr(-.17, .17)], p = [c[0] + o[0], c[1] + o[1], c[2] + o[2]], n = norm([p[0] * .5 + o[0] * 3, .55 + o[1] * 6, p[2] * .5 + o[2] * 3]); card(l, p, .4, .4 * A * 1.05, 0, n, .5 + .5 * smooth(-.1, .1, o[1]) * smooth(.5, .85, p[1]), .55); } }
    return [w, l];
  }
  function treeRound(sd) {
    seed = sd; const w = new B, l = new B, bark = [.36, .29, .23]; tube(w, [[0, -.03, 0], [.01, .2, 0], [.02, .5, .02]], [.07, .055, .03], bark, 7);
    for (let i = 0; i < 6; i++) { const a = i * 1.047 + rr(-.3, .3); tube(w, [[.01, rr(.2, .32), 0], [Math.cos(a) * .3, .45, Math.sin(a) * .3], [Math.cos(a) * .6, rr(.55, .75), Math.sin(a) * .6]], [.028, .018, .006], bark, 5); }
    for (let i = 0; i < 30; i++) { const y = 1 - 2 * (i + .5) / 30, r = Math.sqrt(1 - y * y), a = i * 2.39996, k = rr(.62, .82), c = [Math.cos(a) * r * k, .6 + y * .33 * rr(.85, 1.1), Math.sin(a) * r * k];
      for (let j = 0; j < 7; j++) { const o = [rr(-.22, .22), rr(-.09, .09), rr(-.22, .22)], p = [c[0] + o[0], c[1] + o[1], c[2] + o[2]], n = norm([p[0] + o[0] * 2, (p[1] - .55) * 2 + .25 + o[1] * 4, p[2] + o[2] * 2]); card(l, p, .5, .22, 1, n, .5 + .5 * smooth(.3, .85, p[1]) * smooth(.3, .85, Math.hypot(p[0], (p[1] - .6) * 2.4, p[2]) + .15)); } }
    return [w, l];
  }
  function treeCone(sd) {
    seed = sd; const w = new B, l = new B; tube(w, [[0, -.03, 0], [0, .5, 0], [0, .97, 0]], [.06, .035, .006], [.34, .27, .21], 6);
    for (let i = 0; i < 15; i++) { const t = i / 15, y = .1 + t * .84, R = (1 - t) * .8 + .06; for (let k = 0; k < 9 - (t * 4 | 0); k++) { const a = k * 6.283 / (9 - (t * 4 | 0)) + i * .7 + rr(-.2, .2); for (const q of [.45, .85]) { const p = [Math.cos(a) * R * q, y - q * .05, Math.sin(a) * R * q]; card(l, p, .42 * (1 - t * .55), .16 * (1 - t * .4), 2, norm([p[0], .35, p[2]]), .45 + .55 * q); } } }
    return [w, l];
  }
  function bush(sd) {
    seed = sd; const l = new B; for (let i = 0; i < 44; i++) { const y = rnd(), a = i * 2.39996, r = Math.sqrt(1 - y * y * .85) * rr(.45, .74), p = [Math.cos(a) * r, .1 + y * .68, Math.sin(a) * r]; card(l, p, .78, .5, 3, norm([p[0], p[1] * .9, p[2]]), .24 + .76 * smooth(.05, .8, p[1]) * smooth(.3, .75, Math.hypot(...p))); }
    return [null, l];
  }

  const leafPatch = (m, wind) => {
    m.onBeforeCompile = q => {
      q.uniforms.uT = X.time; q.vertexShader = q.vertexShader.replace('void main() {', 'uniform float uT;\nvoid main() {').replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
        { vec2 wp = instanceMatrix[3].xz + position.xz * 3.; float s = sin(uT * 1.1 + wp.x * .4) + .5 * sin(uT * 2.7 + wp.y * .9 + position.y * 9.); transformed.xz += s * ${wind} * position.y; }
        #endif`);
      q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n{ vec2 tx = vMapUv * 1024.; float lod = max(0., .5 * log2(max(dot(dFdx(tx), dFdx(tx)), dot(dFdy(tx), dFdy(tx))))); diffuseColor.a *= 1. + lod * .28; }')
        .replace('#include <lights_lambert_pars_fragment>', T.ShaderChunk.lights_lambert_pars_fragment.replace('saturate( dot( geometryNormal, directLight.direction ) )', '( saturate( dot( geometryNormal, directLight.direction ) * .72 + .28 ) )'));
    };
  };
  X.time = { value: 0 }; X.near = { value: 46 }; X.far = { value: 900 };
  const VIEWS = 8; let kinds = [], list = [], order = [], imp, need = 0, lastX = 1e9, lastZ = 1e9;
  const KIND = { gum: [0, 1], round: [2, 3], cone: [4], bush: [5, 6] };

  X.trees = (scene, renderer, tex, L, gy, touch) => { // L: {x, z, h, r, k, c}
    const geos = [treeGum(101), treeGum(977), treeRound(33), treeRound(612), treeCone(71), bush(19), bush(808)], bark = new T.MeshLambertMaterial({ map: tex.bark, vertexColors: true }), leaf = new T.MeshLambertMaterial({ map: tex.leaf, alphaTest: .42, side: T.DoubleSide, vertexColors: true, color: '#ffffff' }), low = new T.MeshLambertMaterial({ map: tex.leaf, alphaTest: .42, side: T.DoubleSide, vertexColors: true }); leafPatch(leaf, '.010'); leafPatch(low, '.02');
    X.near.value = touch ? 34 : 46; list = L; for (const t of L) { const o = KIND[t.k]; t.v = o[hash(t.x, t.z) * o.length | 0]; t.y = gy(t.x, t.z); t.a = hash(t.z, t.x) * 6.283; }
    order = L.map((_, i) => i);
    kinds = geos.map(([w, l], v) => { const n = Math.max(1, Math.min(L.filter(t => t.v === v).length, touch ? 700 : 2600)), a = new T.InstancedMesh(l.geo(), v > 4 ? low : leaf, n), b = w && new T.InstancedMesh(w.geo(), bark, n); a.setColorAt(0, new T.Color(1, 1, 1)); if (b) b.instanceMatrix = a.instanceMatrix; for (const m of [a, b]) if (m) { m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.count = 0; scene.add(m); } return { a, b, n, near: 0, all: 0 }; });
    // far trees: pictures of the same models, taken from 8 sides in the same sunlight
    const S = touch ? 160 : 256, rt = new T.WebGLRenderTarget(VIEWS * S, 7 * S, { type: T.HalfFloatType, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true }), sc = new T.Scene, asp = [2.3, 2.3, 1.7, 1.7, 3, 1.1, 1.1];
    sc.add(new T.HemisphereLight(X.hemi.color, X.hemi.groundColor, X.hemi.intensity)); const dl = new T.DirectionalLight(X.sunCol, X.sunI); dl.position.copy(SUN); sc.add(dl); const oc = new T.OrthographicCamera(-1.25, 1.25, 1, 0, .1, 20), oldT = renderer.toneMapping, oldS = renderer.shadowMap.enabled; renderer.toneMapping = T.NoToneMapping; renderer.shadowMap.enabled = false;
    const cc = renderer.getClearColor(new T.Color), ca = renderer.getClearAlpha(); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.autoClear = false;
    geos.forEach(([w, l], v) => { const g = new T.Group, mk = (q, m) => { const k = m.clone(); k.onBeforeCompile = m.onBeforeCompile; g.add(new T.Mesh(q.geo(), k)); }; if (w) mk(w, bark); mk(l, v > 4 ? low : leaf); g.scale.y = asp[v]; sc.add(g); oc.top = 1.12 * asp[v]; oc.bottom = -.04 * asp[v]; oc.updateProjectionMatrix();
      for (let k = 0; k < VIEWS; k++) { const a = k * Math.PI * 2 / VIEWS; oc.position.set(Math.cos(a) * 8, 0, Math.sin(a) * 8); oc.lookAt(0, 0, 0); rt.viewport.set(k * S, v * S, S, S); rt.scissor.set(k * S, v * S, S, S); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(sc, oc); } sc.remove(g); });
    rt.scissorTest = false; rt.viewport.set(0, 0, VIEWS * S, 7 * S); renderer.setRenderTarget(null); renderer.autoClear = true; renderer.setClearColor(cc, ca); renderer.toneMapping = oldT; renderer.shadowMap.enabled = oldS;
    const g = new T.InstancedBufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const A = new Float32Array(L.length * 4), C = new Float32Array(L.length * 4), Y = new Float32Array(L.length);
    L.forEach((t, i) => { A.set([t.x, t.z, t.h, t.r], i * 4); C.set([...t.c, t.v], i * 4); Y[i] = t.y; }); g.setAttribute('aP', new T.InstancedBufferAttribute(A, 4)); g.setAttribute('aC', new T.InstancedBufferAttribute(C, 4)); g.setAttribute('aY', new T.InstancedBufferAttribute(Y, 1)); g.instanceCount = L.length;
    imp = new T.Mesh(g, new T.ShaderMaterial({
      fog: true, side: T.DoubleSide, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, { uM: { value: null }, uN: { value: 0 }, uF: { value: 900 } }]),
      vertexShader: `attribute vec4 aP; attribute vec4 aC; attribute float aY; uniform float uN, uF; varying vec2 vU; varying vec3 vC;
      #include <fog_pars_vertex>
      void main(){ vec3 b=vec3(aP.x,aY,aP.y),e=cameraPosition-b; float d=length(e.xz),a=atan(e.z,e.x),k=mod(floor(a/${(Math.PI * 2 / VIEWS).toFixed(6)}+.5),${VIEWS}.);
        float cut=aC.w>4.5?uN*.6:uN; vec3 r=normalize(vec3(e.z,0.,-e.x)),w=b+r*position.x*1.25*aP.w+vec3(0.,1.,0.)*mix(-.04,1.12,position.y)*aP.z; vC=aC.rgb;
        vU=vec2((k+clamp(position.x*.5+.5,.004,.996))/${VIEWS}.,(aC.w+clamp(position.y,.004,.996))/7.); vec4 mvPosition=viewMatrix*vec4(w,1.); gl_Position=d<cut||d>uF?vec4(2.,2.,2.,1.):projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
      fragmentShader: `uniform sampler2D uM; varying vec2 vU; varying vec3 vC;
      #include <common>
      #include <fog_pars_fragment>
      void main(){ vec4 c=texture2D(uM,vU); if(c.a<.4)discard; vec3 q=c.rgb/c.a; gl_FragColor=vec4(q*mix(vC,vec3(.8),smoothstep(1.06,1.16,q.r/q.g))*.9,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      }` })); imp.material.uniforms.uM.value = rt.texture; imp.material.uniforms.uN = X.near; imp.material.uniforms.uF = X.far; imp.frustumCulled = false; scene.add(imp); X.imp = imp;
  };
  const M = new T.Matrix4, Q = new T.Quaternion, UP = new T.Vector3(0, 1, 0), pv = new T.Vector3, sv = new T.Vector3, CC = new T.Color;
  function sortTrees(x, z, R) { // fill the model batches, closest first
    const d = new Float32Array(list.length); for (let i = 0; i < list.length; i++) d[i] = Math.hypot(list[i].x - x, list[i].z - z);
    const near = order.filter(i => d[i] < R).sort((a, b) => d[a] - d[b]), N = X.near.value + 3; for (const k of kinds) k.near = k.all = 0;
    for (const i of near) { const t = list[i], k = kinds[t.v]; if (k.all >= k.n) continue; Q.setFromAxisAngle(UP, t.a); M.compose(pv.set(t.x, t.y - .03, t.z), Q, t.v > 4 ? sv.set(t.r * (.78 + .5 * hash(t.x, 7)), t.h, t.r * (.78 + .5 * hash(t.z, 3))) : sv.set(t.r, t.h, t.r)); k.a.setMatrixAt(k.all, M); k.a.setColorAt(k.all, CC.setRGB(...t.c)); k.all++; if (d[i] < (t.v > 4 ? N * .6 + 2 : N)) k.near = k.all; }
    for (const k of kinds) { k.a.instanceMatrix.needsUpdate = true; k.a.instanceColor.needsUpdate = true; }
  }

  // ---------- lights ----------
  X.lights = (scene, touch) => {
    X.hemi = new T.HemisphereLight('#c8dbee', '#a39a80', 2.5); X.sunCol = new T.Color('#fff0d8'); X.sunI = 3.5; scene.add(X.hemi);
    X.suns = [[36, touch ? 1024 : 2048], [150, touch ? 1024 : 2048]].map(([r, s], i) => { const l = new T.DirectionalLight(X.sunCol, X.sunI), c = l.shadow.camera; l.castShadow = true; c.left = c.bottom = -r; c.right = c.top = r; c.near = 1; c.far = 420; l.shadow.mapSize.set(s, s); l.shadow.bias = i ? -.0012 : -.0005; l.shadow.normalBias = i ? .25 : .035; l.shadow.radius = i ? 1 : 1.3; l.shadow.autoUpdate = false; l.R = r; scene.add(l, l.target); return l; });
  };
  X.frame = (x, y, z, t, force) => { // call once per frame, before render
    X.time.value = t; for (const k of kinds) { k.a.count = k.near; if (k.b) k.b.count = k.near; }
    const mv = Math.hypot(x - lastX, z - lastZ); if (mv > 3.5 || force) { lastX = x; lastZ = z; sortTrees(x, z, 165); for (const k of kinds) { k.a.count = k.near; if (k.b) k.b.count = k.near; } need = 1; }
    X.suns.forEach((l, i) => { const p = l.at || (l.at = { x: 1e9, z: 1e9 }), far = Math.hypot(x - p.x, z - p.z); if (far > (i ? 28 : 5) || force) { p.x = x; p.z = z; l.target.position.set(x, y, z); l.position.copy(l.target.position).addScaledVector(SUN, 210); l.target.updateMatrixWorld(); l.updateMatrixWorld(); l.shadow.needsUpdate = true; for (const k of kinds) { k.a.count = i ? k.all : Math.max(k.a.count, k.near); if (k.b) k.b.count = k.a.count; } } });
    if (grass) grass(x, z);
    for (const c of cars) c.visible = Math.hypot(c.position.x - x, c.position.z - z) < 75;
  };

  // ---------- grass blades near the feet, on photo pixels that are lawn ----------
  let grass = null; const cars = [];
  X.grass = (scene, tex, photo, gy, touch) => {
    const n = touch ? 70 : 118, step = touch ? .36 : .3, g = new B; for (let k = 0; k < 2; k++) { const a = k * 1.57 + .4, c = Math.cos(a) * .24, s = Math.sin(a) * .24; g.q([-c, 0, -s], [c, 0, s], [c, 1, s], [-c, 1, -s], [0, 1, 0], [[.62, .62, .62], [.62, .62, .62], [1.1, 1.1, 1.1], [1.1, 1.1, 1.1]]); }
    const mat = new T.MeshLambertMaterial({ map: tex.grass, alphaTest: .35, side: T.DoubleSide, vertexColors: true }); leafPatch(mat, '.02'); const m = new T.InstancedMesh(g.geo(), mat, n * n); m.frustumCulled = false; m.receiveShadow = true; m.setColorAt(0, CC); scene.add(m); const cellOf = new Int32Array(n * n * 2).fill(1 << 30); let li = 1e9, lj = 1e9; const half = n * step / 2;
    grass = (x, z) => {
      const ci = Math.round(x / step), cj = Math.round(z / step); if (Math.abs(ci - li) + Math.abs(cj - lj) < 3) return; li = ci; lj = cj; let ch = 0;
      for (let j = cj - (n >> 1); j < cj + (n >> 1); j++) for (let i = ci - (n >> 1); i < ci + (n >> 1); i++) {
        const s = ((j % n + n) % n) * n + (i % n + n) % n, d = Math.hypot(i - ci, j - cj) * step / half, fade = 1 - smooth(.7, 1, d); if (cellOf[s * 2] === i && cellOf[s * 2 + 1] === j && d < .66) continue; cellOf[s * 2] = i; cellOf[s * 2 + 1] = j; ch = 1;
        const wx = (i + hash(i, j) - .5) * step, wz = (j + hash(j, i) - .5) * step, p = photo(wx, wz); let h = 0; if (p) { const gr = p[1] - p[2], l = p[0] + p[1] + p[2]; h = smooth(20, 36, gr) * smooth(-13, 0, p[1] - p[0]) * (1 - smooth(480, 560, l)) * smooth(120, 200, l) * (.045 + .075 * hash(i + 3, j)) * fade; }
        if (h < .012) M.makeScale(0, 0, 0); else { Q.setFromAxisAngle(UP, hash(i, j + 9) * 6.283); M.compose(pv.set(wx, gy(wx, wz) - .008, wz), Q, sv.set(1, h, 1)); const c = lin(p[0], p[1], p[2]), k = 1.75; m.setColorAt(s, CC.setRGB(c[0] * k, c[1] * k, c[2] * k * .95)); } m.setMatrixAt(s, M);
      }
      if (ch) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
    };
  };

  // ---------- kerbs ----------
  X.dips = [];
  X.findDips = H => { const runs = H.kerb.map(q => { const o = []; for (let i = 0; i < q.length; i += 2) o.push([q[i] / 100, q[i + 1] / 100]); return o; });
    for (const c of H.cross) { let b = null, bd = 8; for (const r of runs) for (const p of r) { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); if (d < bd) { bd = d; b = p; } } if (b) X.dips.push(b); }
  };
  X.kerbs = (scene, H, hAt, kerbMat, vergeMat) => {
    const g = new B, v = new B, roadP = H.road.map(rs => rs.map(q => { const o = []; for (let i = 0; i < q.length; i += 2) o.push([q[i] / 100, q[i + 1] / 100]); return o; })), W = X.W, onRoad = (x, z) => roadP.some(r => W.inside(x, z, r[0]) && !r.slice(1).some(h => W.inside(x, z, h)));
    const runs = H.kerb.map(q => { const o = []; for (let i = 0; i < q.length; i += 2) o.push([q[i] / 100, q[i + 1] / 100]); return o; });
    const dip = p => { let k = 0; for (const d of X.dips) { const l = Math.hypot(p[0] - d[0], p[1] - d[1]); if (l < 4) k = Math.max(k, 1 - smooth(2, 3.1, l)); } return k; };
    for (const R of runs) {
      const m = R.length >> 1, t = norm([R[m + 1][0] - R[m][0], 0, R[m + 1][1] - R[m][1]]), sd = onRoad(R[m][0] - t[2] * .8, R[m][1] + t[0] * .8) ? -1 : 1; let prev = null, L = 0;
      R.forEach((p, i) => {
        const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], d = norm([b[0] - a[0], 0, b[1] - a[1]]), o = [-d[2] * sd, d[0] * sd], y = hAt(p[0], p[1]), k = dip(p), top = .025 - .085 * k; if (i) L += Math.hypot(p[0] - a[0], p[1] - a[1]);
        const P = (e, h) => [p[0] + o[0] * e, y + h, p[1] + o[1] * e], row = [P(-.34, -.118), P(-.04, -.108), P(.03 + .1 * k, top - .015), P(.07 + .12 * k, top), P(.27, top + .004), P(.3, top - .03)], vr = [P(.26, top - .002), P(.75, top * .5 - .002), P(1.35, .004)];
        if (prev) {
          const c = .9 + .16 * hash(i, L), up = [0, 1, 0], fc = [-o[0] * .8, .6, -o[1] * .8], N = [up, up, fc, up, up, up], K = [.8, .74, .92, 1, 1, .8];
          const Z = (G, A, Bb, u) => sd < 0 ? G(A[1], A[0], Bb[0], Bb[1], u) : G(A[0], A[1], Bb[1], Bb[0], u);
          for (let s = 0; s < row.length - 1; s++) { const n = s === 1 ? fc : up, kc = q => [c * q, c * q * .97, c * q * .9], uv = [[s * .2, L], [s * .2 + .2, L], [s * .2 + .2, prev.L], [s * .2, prev.L]]; const q = [row[s], row[s + 1], prev.row[s + 1], prev.row[s]], C = [K[s], K[s + 1], K[s + 1], K[s]].map(kc); const f = cross([q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], [q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]]); f[1] > 0 ? g.q(...q, n, C, uv) : g.q(q[1], q[0], q[3], q[2], n, [C[1], C[0], C[3], C[2]], [uv[1], uv[0], uv[3], uv[2]]); }
          for (let s = 0; s < 2; s++) { const q = [vr[s], vr[s + 1], prev.vr[s + 1], prev.vr[s]], uv = q.map(e => X.uv(e[0], e[2])), f = (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]) - (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]); f > 0 ? v.q(...q, [0, 1, 0], [1, 1, 1], uv) : v.q(q[1], q[0], q[3], q[2], [0, 1, 0], [1, 1, 1], [uv[1], uv[0], uv[3], uv[2]]); }
        }
        prev = { row, vr, L };
      });
    }
    for (const [b, m] of [[g, kerbMat], [v, vergeMat]]) { const q = new T.Mesh(b.geo(), m); q.receiveShadow = true; q.matrixAutoUpdate = false; scene.add(q); }
  };
  // one letterbox beside each driveway
  X.letterboxes = (cellAt, hAt, H, blocked) => {
    const K = [[158, 124, 108], [222, 214, 196], [70, 76, 78], [160, 152, 138], [132, 100, 88]].map(c => lin(...c));
    X.dips.forEach((d, i) => { const c = H.cross.reduce((b, q) => Math.hypot(q[0] - d[0], q[1] - d[1]) < Math.hypot(b[0] - d[0], b[1] - d[1]) ? q : b), n = norm([c[0] - d[0], 0, c[1] - d[1]]), s = hash(i, 4) < .5 ? 1 : -1, x = d[0] + n[0] * 1.9 - n[2] * 2.9 * s, z = d[1] + n[2] * 1.9 + n[0] * 2.9 * s; if (Math.hypot(c[0] - d[0], c[1] - d[1]) < .5 || blocked(x, z)) return;
      const g = cellAt(x, z).plain, y = hAt(x, z), k = K[i % 5], a = Math.atan2(n[2], n[0]); if (i % 3) { const wl = cellAt(x, z).wall, ca = Math.cos(a), sa = Math.sin(a), V = (u, v, h) => [x + ca * u * .15 - sa * v * .18, y + h, z + sa * u * .15 + ca * v * .18], f = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let j = 0; j < 4; j++) { const p = f[j], q = f[(j + 1) % 4]; wl.quad(V(...q, -.2), V(...p, -.2), V(...p, .8), V(...q, .8), k.map(v => v * .85 + .04), .3, .83); } g.box(x, y + .8, z, .36, .05, .42, k.map(v => v * .8), a); g.box(x - n[0] * .155, y + .6, z - n[2] * .155, .02, .035, .22, [.02, .02, .02], a); } else { g.box(x, y - .2, z, .07, 1.05, .07, [.3, .3, .3], a); g.box(x, y + .84, z, .4, .26, .26, k, a); } });
  };
  // The road sits 13 cm below the kerb top. This map holds the drop, 0.25 m per pixel.
  X.dropMap = H => {
    const [x0, z0, S] = H.box, n = S * 4, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }), p = new Path2D; g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
    for (const rs of H.road) for (const q of rs) { for (let i = 0; i < q.length; i += 2) { const x = (q[i] / 100 - x0) * 4, z = (q[i + 1] / 100 - z0) * 4; i ? p.lineTo(x, z) : p.moveTo(x, z); } p.closePath(); }
    g.lineJoin = 'round'; for (let k = 0; k < 8; k++) { g.strokeStyle = `rgb(${k * 32 + 31},0,0)`; g.lineWidth = 2 * 4 * (1.15 - k * .1); g.stroke(p); } g.fillStyle = '#f00'; g.fill(p, 'evenodd');
    const d = g.getImageData(0, 0, n, n).data, a = new Uint8Array(n * n); for (let i = 0; i < a.length; i++) a[i] = d[i * 4];
    { const t = X.roadTex = new T.DataTexture(a, n, n, T.RedFormat); t.minFilter = t.magFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; X.box = H.box; }
    X.drop = (x, z) => { const u = (x - x0) * 4, v = (z - z0) * 4; if (u < 1 || v < 1 || u > n - 2 || v > n - 2) return 0; const i = u | 0, j = v | 0, f = u - i, h = v - j, k = j * n + i, e = Math.min(u, v, n - u, n - v) / 40; return -.13 / 255 * Math.min(1, e) * ((a[k] * (1 - f) + a[k + 1] * f) * (1 - h) + (a[k + n] * (1 - f) + a[k + n + 1] * f) * h); };
  };

  // ---------- parked cars ----------
  X.cars = async (scene, H, gy, env) => {
    const [hd, bf] = await Promise.all([fetch('cars.json').then(r => r.json()), fetch('cars.bin').then(r => r.arrayBuffer())]), MK = { sedan: 'sedan', wagon: 'sedan', suv: 'hatch', hatch: 'hatch', ute: 'ute' }, G = {};
    for (const [k, [o, n, ni]] of Object.entries(hd)) { const p = new Int16Array(bf, o, n * 4), q = new Int8Array(bf, o + n * 8, n * 4), c = new Uint8Array(bf, o + n * 12, n * 4), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), id = new Uint16Array(bf.slice(o + n * 16, o + n * 16 + ni * 2)); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { pos[i * 3 + j] = p[i * 4 + j] / 1000; nor[i * 3 + j] = q[i * 4 + j] / 127; col[i * 3 + j] = c[i * 4 + 3] === 100 ? -1 : (c[i * 4 + j] / 255) ** 2; } G[k] = { pos: new T.BufferAttribute(pos, 3), nor: new T.BufferAttribute(nor, 3), col, id: new T.BufferAttribute(id, 1) }; }
    const mat = new T.MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: '#777', envMap: env, combine: T.AddOperation, reflectivity: .16 });
    for (const [x, z, a, c, k] of H.cars) { const s = G[MK[k]], g = new T.BufferGeometry, pc = new T.Color(c), col = s.col.slice(); for (let i = 0; i < col.length; i += 3) if (col[i] < 0) { col[i] = pc.r; col[i + 1] = pc.g; col[i + 2] = pc.b; } g.setAttribute('position', s.pos); g.setAttribute('normal', s.nor); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(s.id); const m = new T.Mesh(g, mat), ry = Math.PI / 2 - a * Math.PI / 180, L = 1.3, dx = Math.sin(ry), dz = Math.cos(ry), h1 = gy(x + dx * L, z + dz * L), h0 = gy(x - dx * L, z - dz * L), w1 = gy(x + dz * .75, z - dx * .75), w0 = gy(x - dz * .75, z + dx * .75); m.rotation.set(-Math.atan2(h1 - h0, 2 * L), ry, Math.atan2(w1 - w0, 1.5), 'YXZ'); m.position.set(x, (h1 + h0) / 2, z); m.castShadow = m.receiveShadow = true; scene.add(m); cars.push(m); X.blockCar && X.blockCar(x, z, dx, dz); }
  };

  // ---------- house details ----------
  const WHITE = lin(236, 234, 226), BRONZE = lin(74, 62, 52), GREY = lin(120, 122, 122);
  // A window or door on wall A-B. o = outward normal. All boxes stand proud of the brick.
  X.opening = (c, px, pz, dx, dz, ox, oz, fl, lo, hi, hw, door, sd) => {
    const fr = sd < .55 ? WHITE : sd < .8 ? BRONZE : GREY, P = (u, y, o) => [px + dx * u + ox * o, fl + y, pz + dz * u + oz * o];
    const box = (u0, u1, y0, y1, o, k, g = c.plain) => { const q = (a, b, cc, d, s) => g.quad(a, b, cc, d, [k[0] * s, k[1] * s, k[2] * s]); q(P(u1, y0, o), P(u0, y0, o), P(u0, y1, o), P(u1, y1, o), 1); q(P(u1, y1, o), P(u0, y1, o), P(u0, y1, 0), P(u1, y1, 0), 1); q(P(u1, y0, 0), P(u0, y0, 0), P(u0, y0, o), P(u1, y0, o), 1); q(P(u0, y0, o), P(u0, y0, 0), P(u0, y1, 0), P(u0, y1, o), 1); q(P(u1, y0, 0), P(u1, y0, o), P(u1, y1, o), P(u1, y1, 0), 1); };
    const f = .055, t = (sd * 37 | 0) % 4 / 4; if (door) {
      const dc = [lin(94, 48, 36), lin(44, 66, 62), lin(62, 58, 52), lin(150, 146, 134), lin(120, 74, 40)][sd * 5 | 0]; box(-hw - f, -hw, 0, hi + f, .05, fr); box(hw, hw + f, 0, hi + f, .05, fr); box(-hw, hw, hi, hi + f, .05, fr); box(-hw, hw, .02, hi, .022, dc); for (const y of [.25, 1.15]) for (const s of [-1, 1]) box(s * hw * .5 - hw * .34, s * hw * .5 + hw * .34, y, y + .75, .03, [dc[0] * .8, dc[1] * .8, dc[2] * .8]); box(hw - .13, hw - .09, .95, 1.1, .07, lin(200, 196, 180));
      box(-hw - .5, hw + .5, -.45, .0, 1.15, lin(176, 170, 158)); const s = P(-hw - .32, 1.85, 0); c.plain.box(s[0] + ox * .08, s[1], s[2] + oz * .08, .12, .22, .12, lin(60, 60, 58)); return;
    }
    const quad = (o, u0, u1, y0, y1, a, b) => c.glass.tri3(P(u1, y0, o), P(u0, y0, o), P(u0, y1, o), P(u1, y1, o), a, b); quad(.012, -hw, hw, lo, hi, t + .004, t + .246);
    box(-hw - f, -hw, lo - f, hi + f, .045, fr); box(hw, hw + f, lo - f, hi + f, .045, fr); box(-hw, hw, hi, hi + f, .045, fr); box(-hw, hw, lo - f, lo, .045, fr); const n = hw > 1 ? 2 : 1; for (let i = 1; i <= n; i++) { const u = n === 1 ? .0 : -hw + 2 * hw * i / 3; box(u - .022, u + .022, lo, hi, .036, fr); }
    box(-hw - .1, hw + .1, lo - f - .085, lo - f, .085, X.sill || lin(150, 104, 84));
  };
  X.garage = (c, A, B, dx, dz, ox, oz, fl, l, sd) => { // panel-lift door in the middle of wall A-B
    const hw = Math.min(2.5, l / 2 - .45), mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2, k = [lin(222, 216, 202), lin(96, 100, 104), lin(196, 186, 166)][sd * 3 | 0], P = (u, y, o) => [mx + dx * u + ox * o, fl + y, mz + dz * u + oz * o], q = (u0, u1, y0, y1, o, c2) => c.plain.quad(P(u1, y0, o), P(u0, y0, o), P(u0, y1, o), P(u1, y1, o), c2), t = (a, m) => a.map(v => v * m);
    q(-hw - .1, hw + .1, -.4, 2.3, .015, t(k, .55)); for (let i = 0; i < 5; i++) { q(-hw, hw, -.1 + i * .46, .345 + i * .46, .03, k); q(-hw + .1, hw - .1, -.02 + i * .46, i * .46, .034, t(k, .8)); q(-hw + .1, hw - .1, .24 + i * .46, .26 + i * .46, .034, t(k, .8)); }
  };
  X.gutter = (g, a, b, y, k) => { // eaves gutter outside edge a-b, already in the right winding
    const L = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, ox = (b[2] - a[2]) / L, oz = -(b[0] - a[0]) / L, w = .11, h = .1, P = (q, o, d) => [q[0] + ox * o, q[1] + d, q[2] + oz * o], q4 = (p, q, r, s, m) => { const c = [k[0] * m, k[1] * m, k[2] * m]; g.quad(p, q, r, s, c); g.quad(q, p, s, r, c); };
    q4(P(b, w, -h), P(a, w, -h), P(a, w, .015), P(b, w, .015), 1); q4(P(b, 0, -h), P(a, 0, -h), P(a, w, -h), P(b, w, -h), .8); q4(P(b, w, -.02), P(a, w, -.02), P(a, 0, -.02), P(b, 0, -.02), .35);
  };
  X.ridge = (g, a, b, k) => { const d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = norm([-d[2], 0, d[0]]), w = .12, h = .075, P = (q, i, y) => [q[0] + s[0] * w * i, q[1] + y, q[2] + s[2] * w * i], q4 = (p, q, r, t, m) => { const c = [k[0] * m, k[1] * m, k[2] * m]; g.quad(p, q, r, t, c); g.quad(q, p, t, r, c); }; q4(P(a, 1, -.03), P(b, 1, -.03), P(b, .45, h), P(a, .45, h), 1); q4(P(a, .45, h), P(b, .45, h), P(b, -.45, h), P(a, -.45, h), 1.08); q4(P(a, -.45, h), P(b, -.45, h), P(b, -1, -.03), P(a, -1, -.03), 1); };
  X.lin = lin; X.smooth = smooth; X.hash = hash;
  return X;
})();
