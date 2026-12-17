// Smoke and steam puffs: one Points draw call for all particles (cheap on iPad).
import * as THREE from 'three';

const MAX = 700;

export class Smoke {
  constructor(scene) {
    this.pos = new Float32Array(MAX * 3);
    this.vel = new Float32Array(MAX * 3);
    this.age = new Float32Array(MAX).fill(1e9);
    this.life = new Float32Array(MAX).fill(1);
    this.size = new Float32Array(MAX);
    this.alpha = new Float32Array(MAX);
    this.shade = new Float32Array(MAX);
    this.grow = new Float32Array(MAX);
    this.base = new Float32Array(MAX);
    this.a0 = new Float32Array(MAX);
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    g.setAttribute('shade', new THREE.BufferAttribute(this.shade, 1));
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.5, 'rgba(255,255,255,.55)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    this.material = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, scale: { value: 600 } },
      vertexShader: `
        attribute float size; attribute float alpha; attribute float shade;
        varying float vA; varying float vS; uniform float scale;
        void main(){ vA=alpha; vS=shade; vec4 mv=modelViewMatrix*vec4(position,1.0);
          gl_PointSize = size*scale/max(1.0,-mv.z); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `
        uniform sampler2D map; varying float vA; varying float vS;
        void main(){ vec4 t=texture2D(map, gl_PointCoord); gl_FragColor=vec4(vec3(vS), t.a*vA); }`,
      transparent: true,
      depthWrite: false,
    });
    this.points = new THREE.Points(g, this.material);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  setScale(h) {
    this.material.uniforms.scale.value = h * 0.9;
  }

  // kind: 'steam' (white/grey), 'coal' (dark grey), 'diesel' (dark, thin)
  puff(p, kind = 'coal', strength = 1, vx = 0, vz = 0) {
    const i = this.next;
    this.next = (this.next + 1) % MAX;
    this.pos[i * 3] = p.x + (Math.random() - 0.5) * 0.4;
    this.pos[i * 3 + 1] = p.y;
    this.pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * 0.4;
    const up = kind === 'diesel' ? 4 : 9 + strength * 9;
    this.vel[i * 3] = vx * 0.3 + (Math.random() - 0.5) * 2;
    this.vel[i * 3 + 1] = up * (0.7 + Math.random() * 0.5);
    this.vel[i * 3 + 2] = vz * 0.3 + (Math.random() - 0.5) * 2;
    this.age[i] = 0;
    this.life[i] = kind === 'steamWhite' ? 1.6 : kind === 'diesel' ? 2.0 : 3.2 + Math.random() * 1.5;
    this.base[i] = kind === 'diesel' ? 1.0 : 1.4;
    this.grow[i] = kind === 'diesel' ? 2.5 : 5.5;
    this.a0[i] = (kind === 'diesel' ? 0.25 : kind === 'steamWhite' ? 0.55 : 0.55) * Math.min(1, 0.4 + strength);
    this.shade[i] = kind === 'steamWhite' ? 0.95 : kind === 'diesel' ? 0.18 : 0.55 + Math.random() * 0.2;
  }

  update(dt) {
    for (let i = 0; i < MAX; i++) {
      const a = (this.age[i] += dt);
      const L = this.life[i];
      if (a > L) {
        this.alpha[i] = 0;
        this.size[i] = 0;
        continue;
      }
      const k = a / L;
      const drag = Math.exp(-dt * 1.6);
      this.vel[i * 3] *= drag;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * drag + 1.2 * dt;
      this.vel[i * 3 + 2] *= drag;
      this.vel[i * 3] += 1.5 * dt; // gentle draught across the room
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] = this.base[i] + this.grow[i] * Math.sqrt(k);
      this.alpha[i] = this.a0[i] * (1 - k) * Math.min(1, a * 8);
    }
    const at = this.points.geometry.attributes;
    at.position.needsUpdate = at.size.needsUpdate = at.alpha.needsUpdate = at.shade.needsUpdate = true;
  }
}
