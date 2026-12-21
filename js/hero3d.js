/* b.seven homepage hero: the b7 mark in 3D (chrome-edged sun, seven rays, horizon bar)
   rising over a synthwave grid, then run through a VHS tape shader.
   All colours come from b7-tokens.css through tok(). */
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export function start(canvas, tok, { calm, glitchUntil }) {
  const C = n => new THREE.Color(tok(n));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(C("sky-3"), 30, 120);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);

  /* ---- sky dome: gradient by height ---- */
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { c1: { value: C("sky-1") }, c2: { value: C("sky-2") }, c3: { value: C("sky-3") }, c4: { value: C("sky-4") }, c5: { value: C("sky-5") } },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 c1,c2,c3,c4,c5; varying vec3 vP;
      void main(){ float h = vP.y;
        vec3 c = mix(c5, c4, smoothstep(-.02,.05,h)); c = mix(c, c3, smoothstep(.05,.16,h)); c = mix(c, c2, smoothstep(.16,.36,h)); c = mix(c, c1, smoothstep(.36,.75,h));
        if (h < -.02) c = c5 * .15;
        gl_FragColor = vec4(c,1.); }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), skyMat);
  scene.add(sky);

  /* chrome reflects this sunset: bake the sky into an environment map */
  const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(sky.geometry, skyMat));
  const sunBlob = new THREE.Mesh(new THREE.SphereGeometry(30, 16, 8), new THREE.MeshBasicMaterial({ color: C("sun") }));
  sunBlob.position.set(0, 20, -170); envScene.add(sunBlob);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;

  /* ---- stars ---- */
  const sp = [];
  for (let i = 0; i < 700; i++) {
    const a = Math.random() * Math.PI * 2, e = 0.18 + Math.random() * 1.2, r = 180;
    sp.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r);
  }
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)),
    new THREE.PointsMaterial({ color: C("white"), size: 1.1, sizeAttenuation: false, transparent: true, opacity: 0.8, fog: false }));
  scene.add(stars);

  /* ---- the striped retro sun on the horizon ---- */
  const sunMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { top: { value: C("sun-top") }, bot: { value: C("sun-bottom") }, t: { value: 0 } },
    vertexShader: `varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 top, bot; uniform float t; varying vec2 vU;
      void main(){ vec2 p = vU*2.-1.; float d = length(p); if (d > 1.) discard;
        float y = vU.y; vec3 c = mix(bot, top, smoothstep(.1,.9,y)) * 1.6;
        float band = fract((1.-y)*9. + t*.25); float cut = step(y, .55) * step(band, mix(.05,.5,1.-y/.55));
        if (cut > .5) discard;
        gl_FragColor = vec4(c, smoothstep(1.,.97,d)); }`
  });
  const sun = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), sunMat);
  sun.position.set(0, 7, -150); scene.add(sun);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(40, 48), new THREE.MeshBasicMaterial({ color: C("sun-glow"), transparent: true, opacity: 0.12, depthWrite: false, fog: false }));
  halo.position.set(0, 7, -152); scene.add(halo);

  /* ---- neon mountains, left and right ---- */
  function ridge(side) {
    const g = new THREE.PlaneGeometry(120, 30, 30, 8); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), edge = Math.abs(x) > 58 || Math.abs(z) > 14;
      const peak = Math.max(0, Math.sin(x * 0.11 + side) * 9 + Math.sin(x * 0.31 + side * 3) * 4 + 6) * (1 - Math.abs(z) / 15);
      p.setY(i, edge ? 0 : peak);
    }
    g.computeVertexNormals();
    const m = new THREE.Group();
    m.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: C("ridge"), fog: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
    m.add(new THREE.LineSegments(new THREE.WireframeGeometry(g), new THREE.LineBasicMaterial({ color: C("ridge-edge"), transparent: true, opacity: 0.7, fog: false })));
    m.position.set(side * 78, 0, -100);
    return m;
  }
  scene.add(ridge(-1), ridge(1));

  /* ---- the grid floor, scrolling toward us ---- */
  const gridMat = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, line: { value: C("grid") }, base: { value: C("ink") }, fogC: { value: C("sky-4") }, glow: { value: C("pink") } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float t; uniform vec3 line, base, fogC, glow; varying vec3 vW;
      void main(){ vec2 g = vec2(vW.x, vW.z + t*6.) / 4.;
        vec2 f = abs(fract(g-.5)-.5) / fwidth(g); float l = 1. - min(min(f.x,f.y), 1.);
        float d = length(vW.xz); float near = smoothstep(150., 6., d);
        vec3 c = base + line * l * near * 2.2 + glow * .25 * smoothstep(40.,150.,-vW.z);
        c = mix(c, fogC * .7, smoothstep(60., 150., -vW.z));
        gl_FragColor = vec4(c,1.); }`
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), gridMat);
  floor.rotation.x = -Math.PI / 2; floor.position.z = -90; scene.add(floor);

  /* ---- THE MARK: b7-mark.svg rebuilt in 3D (64-unit drawing, horizon at y=44) ---- */
  const mark = new THREE.Group(), U = 1 / 10, P = (x, y) => new THREE.Vector3((x - 32) * U, (44 - y) * U, 0);
  const chrome = new THREE.MeshStandardMaterial({ color: C("silver"), metalness: 1, roughness: 0.12, envMapIntensity: 1.4 });
  const face = new THREE.ShaderMaterial({
    uniforms: { top: { value: C("sun") }, bot: { value: C("pink") }, t: { value: 0 }, R: { value: 18 * U } },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 top, bot; uniform float t, R; varying vec3 vP;
      void main(){ float y = clamp(vP.y / R, 0., 1.); vec3 c = mix(bot, top, smoothstep(.05,.95,y)) * .85;
        float band = fract(y*7. - t*.35); c *= 1. - .35 * step(y,.5) * step(band,.25);
        c += vec3(.35) * pow(max(0., 1. - abs(vP.x/R + y - 1.2) * 3.), 6.);   /* sheen sweep */
        gl_FragColor = vec4(c,1.); }`
  });
  const semi = new THREE.Shape(); semi.absarc(0, 0, 18 * U, 0, Math.PI, false); semi.lineTo(18 * U, 0);
  const domeGeo = new THREE.ExtrudeGeometry(semi, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 64 });
  domeGeo.translate(0, 0, -0.25);
  const dome = new THREE.Mesh(domeGeo, [face, chrome]);
  const sunRise = new THREE.Group(); sunRise.add(dome); mark.add(sunRise);

  const rayMat = new THREE.MeshStandardMaterial({ color: C("amber"), emissive: C("amber"), emissiveIntensity: 0.8, metalness: 0.3, roughness: 0.3 });
  const RAYS = [[32, 18, 32, 11], [22.3, 21.8, 17.7, 16.6], [41.7, 21.8, 46.3, 16.6], [15.6, 30.2, 9, 27.8], [48.4, 30.2, 55, 27.8], [12.6, 39.6, 5.8, 39.2], [51.4, 39.6, 58.2, 39.2]];
  const order = [5, 3, 1, 0, 2, 4, 6];                    // left to right, like a sunrise sweep
  const rays = RAYS.map(([x1, y1, x2, y2]) => {
    const a = P(x1, y1), b = P(x2, y2), len = a.distanceTo(b);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, len, 6, 16), rayMat.clone());
    const pivot = new THREE.Group(); pivot.position.copy(a);
    pivot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    m.position.y = len / 2; pivot.add(m); mark.add(pivot);
    return { pivot, m };
  });
  function bar(x1, x2, y, r, col, k) {
    const len = (x2 - x1) * U, m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 24),
      new THREE.MeshStandardMaterial({ color: C(col), emissive: C(col), emissiveIntensity: k, metalness: 0.2, roughness: 0.3 }));
    m.rotation.z = Math.PI / 2; m.position.copy(P((x1 + x2) / 2, y)); mark.add(m); return m;
  }
  const horizon = bar(8, 56, 44, 0.16, "cream", 0.7);
  const under = bar(16, 48, 51, 0.12, "blue", 1.1);
  // the mark sits in a little window: the dome rises from behind the horizon bar
  const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hz = new THREE.Vector3();
  dome.material[0].clippingPlanes = dome.material[1].clippingPlanes = [clip];
  renderer.localClippingEnabled = true;
  scene.add(mark);

  /* light for the chrome and capsules */
  scene.add(new THREE.HemisphereLight(C("sky-5"), C("night"), 1.1));
  const key = new THREE.DirectionalLight(C("sun"), 1.4); key.position.set(-3, 4, 6); scene.add(key);
  const rim = new THREE.PointLight(C("pink"), 40, 20); rim.position.set(3, 3, -3); scene.add(rim);

  /* ---- post: bloom + VHS tape ---- */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.4, 0.92);
  composer.addPass(bloom);
  const vhs = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, t: { value: 0 }, glitch: { value: 0 }, res: { value: new THREE.Vector2(1, 1) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D tDiffuse; uniform float t, glitch; uniform vec2 res; varying vec2 vUv;
      float rnd(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv; float row = floor(uv.y * res.y / 2.);
        float bandY = fract(t * .045) * 1.4 - .2, inBand = 1. - smoothstep(0., .035, abs(uv.y - bandY));
        uv.x += (rnd(vec2(row, floor(t*24.))) - .5) * (.0012 + inBand * .02 + glitch * .06);
        uv.x += sin(uv.y * 3. + t * 1.3) * .0008;
        float ca = .0018 + inBand * .006 + glitch * .012;
        vec3 c;
        c.r = texture2D(tDiffuse, uv + vec2(ca, 0.)).r;
        c.g = texture2D(tDiffuse, uv).g;
        c.b = texture2D(tDiffuse, uv - vec2(ca, 0.)).b;
        /* chroma bleed: VHS smears colour sideways */
        vec3 smear = (texture2D(tDiffuse, uv + vec2(.004,0.)).rgb + texture2D(tDiffuse, uv - vec2(.004,0.)).rgb) * .5;
        float L = dot(c, vec3(.299,.587,.114)); c = mix(c, vec3(L) + (smear - vec3(dot(smear, vec3(.299,.587,.114)))), .35);
        float n = rnd(uv * res + t); c += (n - .5) * (.05 + inBand * .3);
        c *= .93 + .07 * sin(uv.y * res.y * 1.6);
        gl_FragColor = vec4(c, 1.); }`
  });
  composer.addPass(vhs);
  composer.addPass(new OutputPass());

  /* ---- sizing + pointer parallax ---- */
  const look = new THREE.Vector3();
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    vhs.uniforms.res.value.set(w, h);
    camera.aspect = w / h;
    const narrow = w / h < 1;
    camera.fov = narrow ? 64 : 42;
    camera.updateProjectionMatrix();
    mark.position.set(0, narrow ? 7.6 : 6.75, 0);
    mark.scale.setScalar(narrow ? 1.2 : 0.95);
  }
  addEventListener("resize", resize); resize();
  const ptr = { x: 0, y: 0 }, cam = { x: 0, y: 0 };
  addEventListener("pointermove", e => { ptr.x = e.clientX / innerWidth - 0.5; ptr.y = e.clientY / innerHeight - 0.5; }, { passive: true });

  let visible = true, t = calm ? 10 : 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  const ease = k => 1 - Math.pow(1 - Math.min(Math.max(k, 0), 1), 3);
  const pop = k => { k = Math.min(Math.max(k, 0), 1); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };

  window.__hero = { get t() { return t; }, skip() { t = Math.max(t, 6); } };   // for tests
  return {
    tick(dt, now) {
      if (!visible) return;
      t += dt;
      // intro: the sun rises, then the seven rays pop out one by one
      sunRise.position.y = -2.2 * (1 - ease((t - 0.9) / 1.4));
      rays.forEach((r, i) => {
        const k = pop((t - 2.0 - order.indexOf(i) * 0.12) / 0.5);
        r.pivot.scale.set(1, Math.max(0.001, k), 1);
        r.m.material.emissiveIntensity = 0.55 + 0.6 * Math.max(0, Math.sin(t * 2.2 - order.indexOf(i) * 0.6));
      });
      horizon.scale.y = under.scale.y = ease((t - 0.4) / 0.8) || 0.001;
      face.uniforms.t.value = sunMat.uniforms.t.value = gridMat.uniforms.t.value = calm ? 0 : t;
      vhs.uniforms.t.value = t;
      vhs.uniforms.glitch.value = now < glitchUntil() ? 1 : Math.max(0, 1 - (t - 0.3) / 0.7);
      // gentle float + turn, and the camera leans with the pointer
      if (!calm) {
        mark.rotation.y = Math.sin(t * 0.45) * 0.28 + ptr.x * 0.5;
        mark.rotation.x = ptr.y * 0.15;
        mark.position.y += Math.sin(t * 1.1) * 0.0025;
        cam.x += (ptr.x * 2.2 - cam.x) * 0.04; cam.y += (-ptr.y * 0.8 - cam.y) * 0.04;
      }
      camera.position.set(cam.x, 2.2 + cam.y, 16);
      look.set(cam.x * 0.3, 4.4, 0); camera.lookAt(look);
      stars.rotation.y = t * 0.004;
      mark.updateMatrixWorld(); clip.constant = -horizon.getWorldPosition(hz).y;
      composer.render(dt);
    }
  };
}
