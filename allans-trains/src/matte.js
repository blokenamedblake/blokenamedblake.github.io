// Allan's Railway v3 – cheap paint for scenery. The idea comes from the sealed Opus 5.6 bake-off entry (r1),
// which drew twice as fast as this version did.
import * as THREE from 'three';

// soft shadow edges from four fixed samples, not five scattered ones: less work and no grain
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/,
  `vec2 so = radius * 0.42; vec3 sc = shadowCoord.xyz;
   shadow = 0.25 * ( texture( shadowMap, sc + vec3( -so.x, -so.y * 0.4, 0. ) ) + texture( shadowMap, sc + vec3( so.x * 0.4, -so.y, 0. ) )
     + texture( shadowMap, sc + vec3( so.x, so.y * 0.4, 0. ) ) + texture( shadowMap, sc + vec3( -so.x * 0.4, so.y, 0. ) ) );`);

// grass, brick, timber and ballast do not shine, so they do not need the shiny-paint shader.
// SKY stands in for the soft light the reflections used to give.
export const SKY = { up: { value: new THREE.Color() }, down: { value: new THREE.Color() } };
export function setSky(env) {
  SKY.up.value.setRGB(0.8, 0.83, 0.9).multiplyScalar(env * Math.PI * 0.9);
  SKY.down.value.setRGB(0.5, 0.44, 0.34).multiplyScalar(env * Math.PI * 0.9);
}
const done = new Map();
function matte(m) {
  if (done.has(m)) return done.get(m);
  let n = m;
  if (m.isMeshStandardMaterial && !m.isMeshPhysicalMaterial && m.metalness < 0.5 && !m.normalMap && m.emissive.getHex() === 0 && !m.userData.live) {
    n = new THREE.MeshLambertMaterial({ color: m.color, map: m.map, vertexColors: m.vertexColors, alphaTest: m.alphaTest, side: m.side, transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite });
    n.userData = m.userData;
    const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    n.onBeforeCompile = (sh, r) => {
      before.call(m, sh, r);
      sh.uniforms.skyUp = SKY.up;
      sh.uniforms.skyDown = SKY.down;
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform vec3 skyUp;\nuniform vec3 skyDown;\nvoid main() {').replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nirradiance += mix(skyDown, skyUp, 0.5 + 0.5 * dot(normal, viewMatrix[1].xyz));');
    };
    n.customProgramCacheKey = () => 'matte' + key;
  }
  done.set(m, n);
  return n;
}
export function useMatte(group) {
  group.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(matte) : matte(o.material);
    // draw solid things first, leaves next, the big backdrops last: what is hidden is then skipped
    if (!Array.isArray(o.material) && o.material.alphaTest > 0) o.renderOrder = 0.4;
  });
}
