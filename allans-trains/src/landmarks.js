// Allan's Railway – the special scenery for each state layout.
// Each function gets ctx = { layout, sc, free, block, mat, R, findSpot, meshAt, brickMat, weatherboardMat, corrugatedMat, hill, hillHeight }
import * as THREE from 'three';

function windowWall(cols, rows, frame, glass) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = frame;
  g.fillRect(0, 0, 256, 512);
  const cw = 256 / cols, rh = 512 / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const k = Math.random();
      g.fillStyle = k < 0.1 ? '#c8d2da' : glass;
      g.fillRect(i * cw + 2, j * rh + 3, cw - 4, rh - 6);
    }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.3 });
}

// tree ferns: a dark hairy trunk and a rosette of arching fronds
export function treeFerns(ctx, spots) {
  const { layout, mat } = ctx;
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.45, 0.6, 1, 8).translate(0, 0.5, 0), mat(0x3a2a1e, { rough: 1 }), spots.length);
  const frondGeo = new THREE.PlaneGeometry(1, 0.32, 4, 1);
  const p = frondGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + 0.5;
    p.setXYZ(i, x, -0.55 * x * x + 0.35 * x, p.getY(i) * (1 - x * 0.7));
  }
  frondGeo.rotateX(-Math.PI / 2);
  frondGeo.computeVertexNormals();
  const N = 9;
  const fronds = new THREE.InstancedMesh(frondGeo, new THREE.MeshStandardMaterial({ color: 0x5f7f3a, roughness: 0.9, side: THREE.DoubleSide }), spots.length * N);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  spots.forEach(([x, z, h], i) => {
    trunk.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0, z), q.identity(), new THREE.Vector3(1, h, 1)));
    for (let j = 0; j < N; j++) {
      e.set(0, (j / N) * Math.PI * 2 + i, -0.25 + Math.random() * 0.2, 'YXZ');
      fronds.setMatrixAt(i * N + j, m.compose(new THREE.Vector3(x, h, z), q.setFromEuler(e), new THREE.Vector3(4.2, 4.2, 4.2)));
    }
  });
  for (const o of [trunk, fronds]) {
    o.castShadow = true;
    o.receiveShadow = true;
    layout.add(o);
  }
}

export function vic(ctx) {
  const { layout, sc, free, block, mat, R, findSpot, brickMat } = ctx;
  // the city end: twin office towers like the Princes Gate towers that stood over the station
  const curtain = windowWall(8, 20, '#7c8086', '#2c3a46');
  const towers = [[-215, -5, 26, 52, 13], [-165, -45, 26, 52, 13]];
  for (const [x, z, w, h, d] of towers) {
    sc.box(w, h, d, curtain, x, h / 2, z, 0.12);
    sc.box(w + 1, 1, d + 1, mat(0x9a9ea2, { rough: 0.5 }), x, h + 0.5, z, 0.12);
    sc.box(w + 4, 1.2, d + 4, mat(0xa8a49a, { rough: 0.9 }), x, 0.6, z, 0.12);
    block(x, z, 22);
  }
  // older brick city buildings and a plaza
  for (const [x, z, w, h, d, c] of [[-250, 60, 24, 14, 14, 0x9a4b32], [-220, 85, 20, 10, 12, 0xb07a4a], [-150, 40, 22, 12, 12, 0x8a4a30], [-120, -95, 18, 9, 12, 0xa0603a]]) {
    if (!free(x, z, 12)) continue;
    sc.box(w, h, d, brickMat(c, true), x, h / 2, z);
    sc.box(w + 0.6, 0.6, d + 0.6, mat(0xd9c9a0), x, h + 0.3, z);
    block(x, z, Math.max(w, d) * 0.7);
  }
  // tree ferns in the gullies (Dandenong Ranges)
  const ferns = [];
  for (let i = 0; i < 900 && ferns.length < 70; i++) {
    const x = 40 + R() * 300, z = -200 + R() * 260;
    if (free(x, z, 9)) ferns.push([x, z, 1.5 + R() * 3.5]);
  }
  for (let i = 0; i < 600 && ferns.length < 100; i++) {
    const x = -320 + R() * 280, z = -200 + R() * 60;
    if (free(x, z, 9)) ferns.push([x, z, 1.5 + R() * 3]);
  }
  treeFerns(ctx, ferns);
  for (const [x, z] of ferns) block(x, z, 3);
  // a little timber goods shed at the halt
  const shed = findSpot(free, 140, 40, 10);
  if (shed) {
    sc.box(12, 6, 8, mat(0x8a5a3a, { rough: 0.9 }), shed[0], 3, shed[1]);
    sc.box(13, 0.4, 9, ctx.corrugatedMat(0x9aa0a6, [4, 1]), shed[0], 6.3, shed[1]);
    block(shed[0], shed[1], 9);
  }
}

export function sa(ctx) {
  const { layout, sc, free, block, mat, R, findSpot } = ctx;
  const stone = mat(0xc9a77a, { rough: 0.95 });
  const stoneDark = mat(0xa98a62, { rough: 0.95 });
  // the ruins of Farina: roofless stone walls with empty doorways
  const ruins = [[-215, -20, 0.1], [-185, 30, -0.2], [-240, 55, 0.3], [-160, -60, 0]];
  for (const [x, z, ry] of ruins) {
    if (!free(x, z, 14)) continue;
    const w = 14 + R() * 6, d = 10 + R() * 4;
    const at = (dx, dz) => [x + Math.cos(ry) * dx + Math.sin(ry) * dz, z - Math.sin(ry) * dx + Math.cos(ry) * dz];
    const wall = (dx, dz, len, along, h) => {
      const [px, pz] = at(dx, dz);
      sc.box(along ? len : 0.8, h, along ? 0.8 : len, R() < 0.5 ? stone : stoneDark, px, h / 2, pz, ry);
    };
    wall(0, -d / 2, w, true, 4 + R() * 2);
    wall(-w / 2, 0, d, false, 3 + R() * 3);
    wall(w / 2, 0, d * 0.6, false, 2 + R() * 2);
    wall(-w / 4, d / 2, w / 2 - 1.5, true, 2.5 + R() * 2);
    wall(w / 3, d / 2, w / 3, true, 1.2 + R());
    // fallen stone
    for (let k = 0; k < 6; k++) {
      const [px, pz] = at((R() - 0.5) * w, (R() - 0.5) * d);
      sc.box(0.8 + R(), 0.5, 0.6 + R() * 0.5, stoneDark, px, 0.25, pz, R() * 3);
    }
    block(x, z, 14);
  }
  // Southern Cross style windmill and a corrugated tank on a stand
  const wm = findSpot(free, 230, 100, 12);
  if (wm) {
    const [x, z] = wm;
    const steel = mat(0x8a8e92, { rough: 0.5, metal: 0.6 });
    const grp = new THREE.Group();
    for (const [dx, dz] of [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 21, 0.25), steel);
      leg.position.set(dx * 0.55, 10.5, dz * 0.55);
      leg.rotation.set(-dz * 0.045, 0, dx * 0.045);
      grp.add(leg);
    }
    for (let y = 4; y < 20; y += 4) {
      const ring = new THREE.Mesh(new THREE.BoxGeometry(4.4 - y * 0.12, 0.15, 4.4 - y * 0.12), steel);
      ring.position.y = y;
      grp.add(ring);
    }
    const head = new THREE.Group();
    head.position.set(0, 21.5, 0);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.8, 10).rotateZ(Math.PI / 2), steel);
    head.add(hub);
    const wheel = new THREE.Group();
    wheel.position.x = 0.6;
    for (let i = 0; i < 18; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.6, 0.7), steel);
      b.position.y = 2.4;
      const arm = new THREE.Group();
      arm.rotation.x = (i / 18) * Math.PI * 2;
      b.rotation.y = 0.5;
      arm.add(b);
      wheel.add(arm);
    }
    head.add(wheel);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(5, 2.2, 0.08), mat(0xd8d4c8, { rough: 0.6 }));
    tail.position.set(-3.4, 0.4, 0);
    head.add(tail);
    grp.add(head);
    grp.traverse((o) => (o.castShadow = true));
    grp.position.set(x, 0, z);
    layout.add(grp);
    ctx.animate.push((dt) => (wheel.rotation.x += dt * 1.6));
    // tank on a timber stand
    sc.geo(new THREE.CylinderGeometry(4.5, 4.5, 5, 24), ctx.corrugatedMat(0x9aa0a4, [10, 1]), x + 10, 8.5, z + 4);
    for (const [dx, dz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) sc.box(0.6, 6, 0.6, mat(0x7a6048), x + 10 + dx, 3, z + 4 + dz);
    // a trough
    sc.box(8, 1, 1.6, steel, x - 6, 0.5, z + 6);
    block(x + 4, z + 2, 14);
  }
  // camels resting near the ruins (the Old Ghan is named for the Afghan cameleers)
  const camelCol = mat(0xb88a58, { rough: 0.95 });
  const camelDark = mat(0x8a6038, { rough: 0.95 });
  for (let i = 0, n = 0; i < 200 && n < 6; i++) {
    const x = -290 + R() * 180, z = -110 + R() * 200;
    if (!free(x, z, 8)) continue;
    n++;
    const ry = R() * 6.28;
    const at = (dx, dz) => [x + Math.cos(ry) * dx + Math.sin(ry) * dz, z - Math.sin(ry) * dx + Math.cos(ry) * dz];
    const sph = new THREE.SphereGeometry(1, 12, 8);
    sc.geo(sph, camelCol, x, 2.4, z, ry, 1.6, 0.7, 0.6);
    sc.geo(sph, camelCol, ...[at(0.1, 0)[0]], 3.05, at(0.1, 0)[1], ry, 0.7, 0.6, 0.45);
    sc.geo(new THREE.CylinderGeometry(0.22, 0.3, 1.9, 8), camelCol, at(1.9, 0)[0], 3.0, at(1.9, 0)[1], ry, 1, 1, 1, 0, -0.6);
    sc.geo(sph, camelDark, at(2.6, 0)[0], 3.8, at(2.6, 0)[1], ry, 0.55, 0.28, 0.25);
    for (const [dx, dz] of [[-1, -0.35], [-1, 0.35], [1, -0.35], [1, 0.35]]) sc.box(0.22, 1.9, 0.22, camelCol, at(dx, dz)[0], 0.95, at(dx, dz)[1], ry);
    block(x, z, 4);
  }
  // saltbush and bluebush: low grey-green mounds everywhere
  const bush = [];
  for (let i = 0; i < 4000 && bush.length < 650; i++) {
    const x = (R() * 2 - 1) * 350, z = (R() * 2 - 1) * 215;
    if (free(x, z, 6)) bush.push([x, z, 0.6 + R() * 1.1]);
  }
  const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: ctx.foliageTex() }), bush.length);
  const cols = [0x8a9a7a, 0x9aa48a, 0x7a8a6a, 0xa8a88a].map((c) => new THREE.Color(c));
  bush.forEach(([x, z, k], i) => {
    bm.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion(), new THREE.Vector3(k * 1.3, k * 0.8, k * 1.2)));
    bm.setColorAt(i, cols[Math.floor(R() * cols.length)]);
  });
  bm.castShadow = true;
  bm.receiveShadow = true;
  layout.add(bm);
  // two railway workers' cottages in stone and a goods shed
  for (const [x, z] of [[-110, 110], [-140, 120]]) {
    if (!free(x, z, 12)) continue;
    sc.box(12, 5, 9, stone, x, 2.5, z);
    sc.box(13, 0.4, 10, ctx.corrugatedMat(0xa0a4a8, [4, 1]), x, 5.6, z, 0, 1, 1, 1);
    block(x, z, 11);
  }
}

export function tas(ctx) {
  const { layout, sc, free, block, mat, R, findSpot, brickMat } = ctx;
  // the smelter stack on the bare hills (Queenstown, Mt Lyell)
  const st = findSpot(free, -150, -140, 8);
  if (st) {
    sc.geo(new THREE.CylinderGeometry(1.6, 2.6, 46, 16), brickMat(0x8e4a30, false, [1, 6]), st[0], 23, st[1]);
    sc.geo(new THREE.CylinderGeometry(1.8, 1.8, 1.2, 16), mat(0x3a3a3a), st[0], 46.3, st[1]);
    sc.box(16, 7, 10, ctx.corrugatedMat(0x8a8e92, [4, 1]), st[0] + 12, 3.5, st[1] + 4);
    block(st[0] + 5, st[1] + 2, 14);
  }
  // man ferns in the rainforest gullies
  const ferns = [];
  for (let i = 0; i < 1200 && ferns.length < 80; i++) {
    const x = (R() * 2 - 1) * 340, z = (R() * 2 - 1) * 200;
    if (free(x, z, 9) && ctx.hillHeight(ctx.hill, x, z) < 1) ferns.push([x, z, 1.2 + R() * 3]);
  }
  treeFerns(ctx, ferns);
  for (const [x, z] of ferns) block(x, z, 3);
  // a Hobart sandstone bond store near the station
  for (const [x, z] of [[-250, 100], [230, 100]]) {
    if (!free(x, z, 14)) continue;
    sc.box(24, 10, 12, mat(0xc8b48a, { rough: 0.95 }), x, 5, z);
    sc.box(24.5, 0.6, 12.5, mat(0xa8946a), x, 10.3, z);
    block(x, z, 16);
  }
}
