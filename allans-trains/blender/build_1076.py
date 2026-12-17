# Builds the detailed Blender model of NSWGR X10 class 1076 and exports models/1076.glb.
# Run:  python build_1076.py   (needs the "bpy" package: pip install bpy)
# Units: real metres. Blender axes: X = forward, Y = left, Z = up.
# Dimensions match the code model in src/models.js so couplings, wheels and the
# driver's view line up. Matched to photos of 1076 (Goulburn): inside cylinders,
# tall plain chimney, bell dome, round spectacles, open-back cab, red-lined panels.
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models', '1076.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)

# ---------- materials ----------
def lin(h):
    c = [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]

MATS = {}
def mat(name, hexcol, rough=0.5, metal=0.0, coat=0.0, emis=0.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*lin(hexcol), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat:
        b.inputs['Coat Weight'].default_value = coat
        b.inputs['Coat Roughness'].default_value = 0.25
    if emis:
        b.inputs['Emission Color'].default_value = (*lin(hexcol), 1)
        b.inputs['Emission Strength'].default_value = emis
    MATS[name] = m
    return m

PAINT = mat('paint_black', 0x161617, 0.5, 0.05, 0.6)
FRAME = mat('frame_black', 0x1b1b1c, 0.75, 0.1)
RED = mat('buffer_red', 0xa3241a, 0.55, 0.0, 0.3)
LINE = mat('lining_red', 0xb3261e, 0.45, 0.0, 0.5)
CREAM = mat('number_cream', 0xefe6cc, 0.5)
STEEL = mat('steel', 0x9a9ea2, 0.3, 0.85)
DARKSTEEL = mat('dark_steel', 0x4a4c4f, 0.45, 0.7)
BRASS = mat('brass', 0xc9a24a, 0.28, 0.9)
GREEN = mat('plate_green', 0x2f5a32, 0.5)
GLASS = mat('glass', 0x1b2530, 0.05, 0.3)
COAL = mat('coal', 0x101010, 0.9)
TIMBER = mat('timber', 0x6b4a2e, 0.85)
LAMPRED = mat('lamp_red', 0xb3261e, 0.45, 0.0, 0.3)
GAUGEFACE = mat('gauge_face', 0xf2eee0, 0.4)

# ---------- mesh helpers (everything goes through bmesh, no operators) ----------
PARTS = {}  # group name -> list of objects
def add(bm, material, group='Body', smooth=False, name='part'):
    me = bpy.data.meshes.new(name)
    if smooth:
        for f in bm.faces:
            f.smooth = True
    bm.to_mesh(me)
    bm.free()
    me.materials.append(material)
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    PARTS.setdefault(group, []).append(ob)
    return ob

def xform(bm, m):
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)

def T(x, y, z):
    return Matrix.Translation((x, y, z))

def box(sx, sy, sz, x, y, z, material, group='Body', bevel=0.0, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    xform(bm, Matrix.Diagonal((sx, sy, sz, 1)))
    if bevel:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=seg, profile=0.5, affect='EDGES')
    xform(bm, T(x, y, z))
    return add(bm, material, group, smooth=bool(bevel))

def cyl(r, length, x, y, z, material, axis='X', seg=24, r2=None, group='Body', caps=True, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=length)
    if axis == 'X':
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'Y'))
    elif axis == 'Y':
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(x, y, z))
    ob = add(bm, material, group, smooth=smooth)
    return ob

def sphere(r, x, y, z, material, group='Body', seg=12, rings=8, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r)
    xform(bm, Matrix.Diagonal((*scale, 1)))
    xform(bm, T(x, y, z))
    return add(bm, material, group, smooth=True)

def lathe(profile, x, y, z, material, seg=28, axis='Z', group='Body', close_top=True):
    """profile: list of (radius, height) from bottom to top. Revolved about the local Z axis."""
    bm = bmesh.new()
    rings = []
    for (r, h) in profile:
        ring = []
        for i in range(seg):
            a = 2 * math.pi * i / seg
            ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), h)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]))
    if close_top and profile[-1][0] > 0.002:
        bm.faces.new(list(reversed(rings[-1])))
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if axis == 'X':
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'Y'))
    elif axis == 'Y':
        xform(bm, Matrix.Rotation(-math.pi / 2, 4, 'X'))
    xform(bm, T(x, y, z))
    return add(bm, material, group, smooth=True)

def tube(points, r, material, group='Body', sides=8, closed=False):
    """Pipe or handrail along a list of 3D points."""
    bm = bmesh.new()
    pts = [Vector(p) for p in points]
    n = len(pts)
    rings = []
    prev_side = None
    for i, p in enumerate(pts):
        if closed:
            t = (pts[(i + 1) % n] - pts[(i - 1) % n])
        else:
            t = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)])
        t.normalize()
        up = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
        s = t.cross(up)
        if prev_side is not None and s.dot(prev_side) < 0:
            s = -s
        s.normalize()
        prev_side = s
        u = s.cross(t).normalized()
        ring = []
        for k in range(sides):
            a = 2 * math.pi * k / sides
            ring.append(bm.verts.new(p + (s * math.cos(a) + u * math.sin(a)) * r))
        rings.append(ring)
    last = n if closed else n - 1
    for i in range(last):
        A, B = rings[i], rings[(i + 1) % n]
        for k in range(sides):
            l = (k + 1) % sides
            bm.faces.new((A[k], A[l], B[l], B[k]))
    if not closed:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(bm, material, group, smooth=True)

def arc(cx, cz, r, a0, a1, n=8):
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cz + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]

def panel_outline(x0, x1, z0, z1, notch):
    """Lining with concave (notched) corners, as on 1076. Returns (x, z) points, anticlockwise."""
    pts = arc(x0, z0, notch, 0, math.pi / 2)
    pts += arc(x0, z1, notch, -math.pi / 2, 0)
    pts += arc(x1, z1, notch, math.pi, 3 * math.pi / 2)
    pts += arc(x1, z0, notch, math.pi / 2, math.pi)
    return pts

def lining(x0, x1, z0, z1, yface, notch=0.09, r=0.014):
    pts = panel_outline(x0, x1, z0, z1, notch)
    tube([(x, yface, z) for (x, z) in pts], r, LINE, sides=6, closed=True)

def rivet(x, y, z, r=0.022, material=PAINT):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r)
    xform(bm, T(x, y, z))
    return add(bm, material, 'Body', smooth=True)

def rivet_row(x0, x1, y, z, step=0.11, material=PAINT, axis='X'):
    n = max(1, int(round(abs(x1 - x0) / step)))
    for i in range(n + 1):
        t = x0 + (x1 - x0) * i / n
        if axis == 'X':
            rivet(t, y, z, material=material)
        else:
            rivet(x0 if False else y, 0, 0)  # unused

def text_mesh(s, size, x, y, z, rot, material, extrude=0.006):
    cu = bpy.data.curves.new('txt', 'FONT')
    cu.body = s
    cu.size = size
    cu.extrude = extrude
    cu.align_x = 'CENTER'
    cu.align_y = 'CENTER'
    ob = bpy.data.objects.new('txt', cu)
    bpy.context.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bpy.data.objects.remove(ob)
    bm = bmesh.new()
    bm.from_mesh(me)
    xform(bm, Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[0], 4, 'X'))
    xform(bm, T(x, y, z))
    return add(bm, material, 'Body')

# ---------- key dimensions (same as src/models.js) ----------
L = 8.4
FRONT, REAR = L / 2, -L / 2
D = 1.22
WR = D / 2
FOOT = 1.34          # top of running plate
BY = 2.21            # boiler centre
BR = 0.62            # boiler radius
CAB_REAR, CAB_FRONT = -2.8, -0.8
SMOKE_REAR, SMOKE_FRONT = 2.0, 3.3
TANK_FRONT = 1.95
TANK_TOP = 2.45
TANK_IN, TANK_OUT = 0.6, 1.3
CAB_TOP = 3.38
GAUGE = 1.435
WZ = GAUGE / 2 + 0.07   # wheel centre plane (side)
XS = [-1.4, 0.0, 1.4]
CRANK = D * 0.2
ROD_Y = WZ + 0.16

# ---------- frames, running plate, buffer beams ----------
for s in (1, -1):
    box(L - 0.5, 0.035, 0.85, 0, s * 0.58, 0.88, FRAME, bevel=0.008)
    # valance along the running plate edge
    box(L - 0.1, 0.04, 0.2, 0, s * 1.31, FOOT - 0.1, PAINT, bevel=0.01)
box(L - 0.1, 2.66, 0.05, 0, 0, FOOT - 0.025, PAINT, bevel=0.01)
for xe, d in ((FRONT, 1), (REAR, -1)):
    box(0.2, 2.72, 0.46, xe - d * 0.1, 0, 1.06, RED, bevel=0.015)
    for z in (0.92, 1.2):
        for yy in (-1.15, -0.45, 0.45, 1.15):
            rivet(xe + d * 0.003, yy, z, 0.02, DARKSTEEL)
    for s in (1, -1):
        y = s * 0.85
        # long "Spratt" style buffers: tapered housing, ram, oval-ish head
        cyl(0.17, 0.08, xe + d * 0.04, y, 1.06, FRAME, seg=20)
        cyl(0.13, 0.42, xe + d * 0.28, y, 1.06, FRAME, r2=0.1, seg=20) if d > 0 else cyl(0.1, 0.42, xe + d * 0.28, y, 1.06, FRAME, r2=0.13, seg=20)
        cyl(0.065, 0.22, xe + d * 0.55, y, 1.06, STEEL, seg=14)
        cyl(0.22, 0.05, xe + d * 0.68, y, 1.06, STEEL, seg=28)
    # draw hook and screw coupling
    box(0.34, 0.1, 0.09, xe + d * 0.2, 0, 0.95, DARKSTEEL, bevel=0.01)
    tube([(xe + d * 0.36, 0, 0.95), (xe + d * 0.42, 0, 0.88), (xe + d * 0.38, 0, 0.8)], 0.03, DARKSTEEL)
    tube([(xe + d * 0.42, -0.05, 0.88), (xe + d * 0.55, -0.05, 0.86), (xe + d * 0.62, -0.05, 0.74)], 0.018, STEEL)
    # vacuum / air hose
    tube([(xe + d * 0.1, -0.35, 0.95), (xe + d * 0.3, -0.35, 0.8), (xe + d * 0.35, -0.35, 0.5)], 0.035, FRAME)
    # lamp irons
    for yy in (-0.8, 0, 0.8):
        box(0.03, 0.06, 0.16, xe + d * 0.01, yy, FOOT + 0.08, DARKSTEEL)

# front lamps (red, as in the photos)
for yy in (-0.8, 0.8):
    box(0.24, 0.22, 0.3, FRONT - 0.15, yy, FOOT + 0.2, LAMPRED, bevel=0.02)
    cyl(0.07, 0.02, FRONT - 0.02, yy, FOOT + 0.22, GLASS, seg=14)
    cyl(0.06, 0.1, FRONT - 0.15, yy, FOOT + 0.42, DARKSTEEL, axis='Z', seg=10)

# ---------- boiler, smokebox, chimney, dome ----------
cyl(BR, SMOKE_REAR - CAB_FRONT + 0.05, (SMOKE_REAR + CAB_FRONT) / 2, 0, BY, PAINT, seg=48)
for x in (-0.15, 0.55, 1.3):
    cyl(BR + 0.012, 0.05, x, 0, BY, PAINT, seg=48)
# smokebox, with rivet rings
cyl(BR + 0.05, SMOKE_FRONT - SMOKE_REAR, (SMOKE_FRONT + SMOKE_REAR) / 2, 0, BY, FRAME, seg=48)
for xr in (SMOKE_REAR + 0.06, SMOKE_FRONT - 0.06):
    for i in range(28):
        a = 2 * math.pi * i / 28
        rivet(xr, math.cos(a) * (BR + 0.06), BY + math.sin(a) * (BR + 0.06), 0.02, FRAME)
# smokebox front plate and dished door
cyl(BR + 0.06, 0.05, SMOKE_FRONT + 0.02, 0, BY, FRAME, seg=48)
sphere(0.52, SMOKE_FRONT + 0.04, 0, BY, FRAME, seg=36, rings=12, scale=(0.18, 1, 1))
for dz in (0.28, -0.28):
    box(0.03, 0.75, 0.07, SMOKE_FRONT + 0.11, -0.12, BY + dz, DARKSTEEL, bevel=0.01)
cyl(0.05, 0.14, SMOKE_FRONT + 0.15, 0, BY, STEEL, seg=12)
box(0.03, 0.4, 0.04, SMOKE_FRONT + 0.22, 0, BY, STEEL)
box(0.03, 0.04, 0.3, SMOKE_FRONT + 0.22, 0, BY, STEEL)
# saddle
box(1.1, 1.05, BY - FOOT, (SMOKE_REAR + SMOKE_FRONT) / 2, 0, (BY + FOOT) / 2, FRAME, bevel=0.02)
# chimney: tall plain stovepipe with flared base and capuchon-less lip
CHX = 2.62
base = BY + BR + 0.02
lathe([(0.42, -0.14), (0.36, -0.06), (0.27, 0.02), (0.215, 0.14), (0.2, 0.3), (0.205, 0.9), (0.215, 1.08), (0.25, 1.12), (0.255, 1.18), (0.2, 1.18), (0.19, 1.0)], CHX, 0, base, PAINT, seg=32, close_top=False)
# bell-shaped dome with a finial
DX = 0.85
db = BY + BR - 0.03
prof = [(0.5, -0.06), (0.42, 0.02), (0.36, 0.12), (0.35, 0.3)]
for i in range(1, 9):
    a = i / 8 * math.pi / 2
    prof.append((0.35 * math.cos(a) + 0.001, 0.3 + 0.42 * math.sin(a)))
lathe(prof, DX, 0, db, PAINT, seg=32)
lathe([(0.06, 0), (0.05, 0.08), (0.03, 0.1), (0.045, 0.16), (0.001, 0.2)], DX, 0, db + 0.72, PAINT, seg=12)
# safety valves and whistle near the cab
for yy in (0.12, -0.12):
    lathe([(0.08, 0), (0.06, 0.05), (0.05, 0.22), (0.07, 0.25), (0.001, 0.27)], CAB_FRONT + 0.35, yy, BY + BR - 0.02, BRASS, seg=14)
lathe([(0.04, 0), (0.035, 0.1), (0.06, 0.12), (0.06, 0.3), (0.035, 0.32), (0.001, 0.36)], CAB_FRONT + 0.12, -0.35, BY + BR + 0.05, BRASS, seg=14)

# boiler handrails: along both sides and round the smokebox front
hr_z = BY + BR * 0.55
hr_y = BR + 0.12
pts = [(CAB_FRONT + 0.1, -hr_y, hr_z), (SMOKE_FRONT - 0.1, -hr_y, hr_z)]
pts += [(SMOKE_FRONT + 0.12, -hr_y * math.cos(a), hr_z + 0.06 * math.sin(a)) for a in [i / 10 * math.pi for i in range(11)]]
pts += [(SMOKE_FRONT - 0.1, hr_y, hr_z), (CAB_FRONT + 0.1, hr_y, hr_z)]
tube(pts, 0.018, STEEL, sides=6)
for x in (CAB_FRONT + 0.1, 0.6, 1.8, SMOKE_FRONT - 0.1):
    for s in (1, -1):
        tube([(x, s * (BR - 0.02), hr_z - 0.02), (x, s * hr_y, hr_z)], 0.012, STEEL, sides=5)

# ---------- side tanks ----------
tl = TANK_FRONT - CAB_FRONT
for s in (1, -1):
    yc = s * (TANK_IN + TANK_OUT) / 2
    box(tl, TANK_OUT - TANK_IN, TANK_TOP - FOOT, (TANK_FRONT + CAB_FRONT) / 2, yc, (TANK_TOP + FOOT) / 2, PAINT, bevel=0.025, seg=3)
    face = s * (TANK_OUT + 0.003)
    lining(CAB_FRONT + 0.12, TANK_FRONT - 0.12, FOOT + 0.12, TANK_TOP - 0.12, face, 0.1)
    # rivet lines as in the photos: along the top, the bottom and one third up; vertical at the ends
    ry = s * (TANK_OUT + 0.012)
    for z in (TANK_TOP - 0.05, FOOT + 0.05, FOOT + (TANK_TOP - FOOT) * 0.37):
        n = int(tl / 0.11)
        for i in range(n + 1):
            rivet(CAB_FRONT + 0.05 + (tl - 0.1) * i / n, ry, z)
    for x in (CAB_FRONT + 0.05, TANK_FRONT - 0.05):
        for i in range(9):
            rivet(x, ry, FOOT + 0.1 + i * (TANK_TOP - FOOT - 0.2) / 8)
    # rivets round the tank top
    for i in range(int(tl / 0.13) + 1):
        rivet(CAB_FRONT + 0.05 + i * 0.13, s * (TANK_OUT - 0.04), TANK_TOP + 0.005)
    # tank filler
    cyl(0.17, 0.08, TANK_FRONT - 0.45, s * 0.95, TANK_TOP + 0.04, PAINT, axis='Z', seg=24)
    sphere(0.17, TANK_FRONT - 0.45, s * 0.95, TANK_TOP + 0.08, PAINT, seg=20, rings=6, scale=(1, 1, 0.25))
    cyl(0.03, 0.05, TANK_FRONT - 0.3, s * 0.95, TANK_TOP + 0.1, STEEL, axis='Z', seg=8)
    # number (cream, plain sans) and oval Vulcan Foundry plate
    rot = (math.pi / 2, 0, 0) if s < 0 else (math.pi / 2, 0, math.pi)
    nx = (TANK_FRONT + CAB_FRONT) / 2 + 0.05
    text_mesh('1076', 0.42, nx, s * (TANK_OUT + 0.006), FOOT + (TANK_TOP - FOOT) * 0.66, rot, CREAM)
    py = s * (TANK_OUT + 0.012)
    pz = FOOT + (TANK_TOP - FOOT) * 0.37
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=0.2, radius2=0.2, depth=0.025)
    xform(bm, Matrix.Diagonal((1.45, 1, 1, 1)))
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(nx, py, pz))
    add(bm, GREEN, 'Body', smooth=True)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=0.215, radius2=0.215, depth=0.02)
    xform(bm, Matrix.Diagonal((1.45, 1, 1, 1)))
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(nx, py - s * 0.004, pz))
    add(bm, BRASS, 'Body', smooth=True)
    text_mesh('VULCAN 995', 0.07, nx, py + s * 0.014, pz + 0.02, rot, BRASS, 0.003)

# ---------- Westinghouse pump (front right) and sandbox (front left) ----------
PX = TANK_FRONT + 0.3
PY = -1.0   # right side (Blender -Y = right when facing forward)
cyl(0.2, 0.5, PX, PY, FOOT + 0.27, FRAME, axis='Z', seg=24)
cyl(0.22, 0.04, PX, PY, FOOT + 0.53, FRAME, axis='Z', seg=24)
cyl(0.15, 0.45, PX, PY, FOOT + 0.78, FRAME, axis='Z', seg=24)
lathe([(0.17, 0), (0.17, 0.04), (0.12, 0.08), (0.001, 0.1)], PX, PY, FOOT + 1.0, FRAME, seg=20)
tube([(PX, PY, FOOT + 0.9), (PX - 0.3, PY + 0.15, FOOT + 1.0), (CAB_FRONT + 0.5, PY + 0.25, TANK_TOP + 0.08)], 0.025, DARKSTEEL)
tube([(PX + 0.15, PY, FOOT + 0.3), (PX + 0.5, PY + 0.2, FOOT + 0.1), (FRONT - 0.3, PY + 0.4, FOOT - 0.2)], 0.025, DARKSTEEL)
box(0.42, 0.34, 0.38, PX, 1.02, FOOT + 0.19, PAINT, bevel=0.02)
box(0.46, 0.38, 0.04, PX, 1.02, FOOT + 0.39, PAINT, bevel=0.01)
# lubricators either side of the smokebox
for s in (1, -1):
    box(0.2, 0.14, 0.2, SMOKE_FRONT - 0.2, s * 1.05, FOOT + 0.1, BRASS, bevel=0.01)

# ---------- cab ----------
cab_len = CAB_FRONT - CAB_REAR
for s in (1, -1):
    y = s * 1.3
    # lower side sheet up to the waist, full-height front part, doorway behind it
    box(cab_len, 0.04, TANK_TOP - FOOT, (CAB_FRONT + CAB_REAR) / 2, y, (TANK_TOP + FOOT) / 2, PAINT, bevel=0.012)
    box(0.55, 0.04, CAB_TOP - TANK_TOP, CAB_FRONT - 0.275, y, (CAB_TOP + TANK_TOP) / 2, PAINT, bevel=0.012)
    # beading round the doorway
    tube([(CAB_FRONT - 0.55, y, TANK_TOP), (CAB_FRONT - 0.55, y, CAB_TOP - 0.25), (CAB_FRONT - 0.5, y, CAB_TOP - 0.12)], 0.02, PAINT, sides=6)
    tube([(CAB_REAR + 0.02, y, FOOT + 0.1), (CAB_REAR + 0.02, y, TANK_TOP + 0.02), (CAB_FRONT - 0.55, y, TANK_TOP + 0.02)], 0.018, PAINT, sides=6)
    # rear roof pillar
    box(0.08, 0.08, CAB_TOP - TANK_TOP, CAB_REAR + 0.06, s * 1.22, (CAB_TOP + TANK_TOP) / 2, PAINT, bevel=0.01)
    # red-lined panel on the lower cab side
    lining(CAB_REAR + 0.12, CAB_FRONT - 0.12, FOOT + 0.12, TANK_TOP - 0.12, s * 1.325, 0.08)
    # cab grab rails (brass) and steps
    tube([(CAB_REAR + 0.1, s * 1.36, FOOT + 0.25), (CAB_REAR + 0.1, s * 1.36, TANK_TOP + 0.5)], 0.02, BRASS, sides=6)
    tube([(CAB_FRONT - 0.6, s * 1.36, FOOT + 0.25), (CAB_FRONT - 0.6, s * 1.36, TANK_TOP + 0.5)], 0.02, BRASS, sides=6)
    for dz, w in ((-0.38, 0.32), (-0.78, 0.36)):
        box(0.5, w, 0.04, CAB_REAR + 0.38, s * (1.32 - (w - 0.32)), FOOT + dz, DARKSTEEL, bevel=0.005)
    for xx in (CAB_REAR + 0.14, CAB_REAR + 0.62):
        box(0.05, 0.05, 0.82, xx, s * 1.31, FOOT - 0.41, FRAME)
# spectacle plate with round windows and brass rims
box(0.05, 2.6, CAB_TOP - TANK_TOP, CAB_FRONT, 0, (CAB_TOP + TANK_TOP) / 2, PAINT, bevel=0.01)
for s in (1, -1):
    cyl(0.25, 0.03, CAB_FRONT + 0.02, s * 0.85, CAB_TOP - 0.55, GLASS, seg=32)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=32, radius1=0.27, radius2=0.27, depth=0.05)
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'Y'))
    xform(bm, T(CAB_FRONT + 0.035, s * 0.85, CAB_TOP - 0.55))
    add(bm, BRASS, 'Body', smooth=True)
    tube([(CAB_FRONT + 0.04, s * 0.85 + 0.27 * math.cos(a), CAB_TOP - 0.55 + 0.27 * math.sin(a)) for a in [i / 32 * 2 * math.pi for i in range(32)]], 0.02, BRASS, sides=6, closed=True)
# curved roof that overhangs the rear, as on 1076
bm = bmesh.new()
segs = 16
x0, x1 = CAB_REAR - 0.35, CAB_FRONT + 0.06
rows = []
for xx in (x0, x1):
    row = []
    for i in range(segs + 1):
        yy = -1.4 + 2.8 * i / segs
        zz = CAB_TOP + 0.18 * (1 - (yy / 1.4) ** 2)
        row.append(bm.verts.new((xx, yy, zz)))
    rows.append(row)
top = rows
for i in range(segs):
    bm.faces.new((top[0][i], top[0][i + 1], top[1][i + 1], top[1][i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
r = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
verts = [e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)]
bmesh.ops.translate(bm, verts=verts, vec=(0, 0, -0.035))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
add(bm, PAINT, 'Body', smooth=True)
tube([(x0, -1.4, CAB_TOP - 0.01), (x1, -1.4, CAB_TOP - 0.01)], 0.02, PAINT, sides=6)
tube([(x0, 1.4, CAB_TOP - 0.01), (x1, 1.4, CAB_TOP - 0.01)], 0.02, PAINT, sides=6)
# rain strips
for yy in (-0.9, 0.9):
    tube([(x0 + 0.05, yy, CAB_TOP + 0.18 * (1 - (yy / 1.4) ** 2) + 0.01), (x1 - 0.05, yy, CAB_TOP + 0.18 * (1 - (yy / 1.4) ** 2) + 0.01)], 0.012, PAINT, sides=5)

# cab interior: backhead, firebox door, gauges, gauge glasses, regulator, reverser, floor, seats
BX = CAB_FRONT - 0.06
box(0.06, 1.7, CAB_TOP - FOOT - 0.4, BX, 0, (CAB_TOP + FOOT) / 2 - 0.15, DARKSTEEL, bevel=0.02)
box(0.05, 0.6, 0.45, BX - 0.05, 0, FOOT + 0.75, FRAME, bevel=0.02)
box(0.04, 0.06, 0.5, BX - 0.08, 0.34, FOOT + 0.75, BRASS)
cyl(0.03, 0.12, BX - 0.1, 0, FOOT + 0.78, BRASS, seg=10)
for s in (1, -1):
    cyl(0.11, 0.05, BX - 0.06, s * 0.4, CAB_TOP - 0.75, BRASS, seg=24)
    cyl(0.095, 0.01, BX - 0.09, s * 0.4, CAB_TOP - 0.75, GAUGEFACE, seg=24)
    cyl(0.03, 0.42, BX - 0.1, s * 0.62, FOOT + 1.25, GLASS, axis='Z', seg=10)
    for zz in (FOOT + 1.03, FOOT + 1.47):
        box(0.08, 0.08, 0.06, BX - 0.1, s * 0.62, zz, BRASS, bevel=0.01)
    box(0.42, 0.36, 0.05, CAB_REAR + 0.45, s * 0.92, FOOT + 0.75, TIMBER, bevel=0.01)
tube([(BX - 0.08, 0.0, CAB_TOP - 1.05), (BX - 0.25, 0.25, CAB_TOP - 1.1), (BX - 0.35, 0.45, CAB_TOP - 1.2)], 0.025, STEEL, sides=6)
tube([(CAB_FRONT - 0.5, -0.95, FOOT), (CAB_FRONT - 0.62, -0.95, FOOT + 0.95)], 0.03, STEEL, sides=6)
sphere(0.05, CAB_FRONT - 0.62, -0.95, FOOT + 0.98, BRASS)
box(cab_len - 0.1, 2.5, 0.04, (CAB_FRONT + CAB_REAR) / 2, 0, FOOT + 0.04, TIMBER)
# fire glow behind the door gap
box(0.02, 0.5, 0.02, BX - 0.09, 0, FOOT + 0.52, mat('fire', 0xff7a1a, 0.5, 0.0, 0.0, 3.0))

# ---------- bunker with coal ----------
BK0, BK1 = REAR + 0.05, CAB_REAR - 0.02
BTOP = FOOT + 1.25
box(BK1 - BK0, 2.5, BTOP - FOOT, (BK0 + BK1) / 2, 0, (BTOP + FOOT) / 2, PAINT, bevel=0.03, seg=3)
for s in (1, -1):
    lining(BK0 + 0.12, BK1 - 0.12, FOOT + 0.12, BTOP - 0.12, s * 1.253, 0.08)
    for i in range(12):
        rivet(BK0 + 0.06 + i * (BK1 - BK0 - 0.12) / 11, s * 1.258, BTOP - 0.05)
# rear panel lining
pts = panel_outline(-1.0, 1.0, FOOT + 0.12, BTOP - 0.12, 0.08)
tube([(BK0 - 0.003, y, z) for (y, z) in pts], 0.014, LINE, sides=6, closed=True)
tube([(BK0 + 0.05, -1.25, BTOP), (BK0 + 0.05, 1.25, BTOP), (BK1, 1.25, BTOP), (BK1, -1.25, BTOP)], 0.02, PAINT, sides=6, closed=True)
# rear ladder steps and grab rail
for dz in (0.35, 0.7):
    box(0.06, 0.4, 0.03, BK0 - 0.04, 0.6, FOOT + dz, DARKSTEEL)
tube([(BK0 - 0.06, 0.38, FOOT + 0.2), (BK0 - 0.06, 0.38, BTOP + 0.1)], 0.02, STEEL, sides=6)
# coal heap
seed = 11
def rnd():
    global seed
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
for i in range(90):
    lx = BK0 + 0.15 + rnd() * (BK1 - BK0 - 0.3)
    ly = (rnd() - 0.5) * 2.2
    lz = BTOP - 0.06 + rnd() * 0.12 + 0.12 * (1 - abs(ly) / 1.1)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.07 + rnd() * 0.06)
    for v in bm.verts:
        v.co *= 0.75 + rnd() * 0.5
    xform(bm, Matrix.Rotation(rnd() * 3, 4, 'Z') @ Matrix.Rotation(rnd() * 3, 4, 'X'))
    xform(bm, T(lx, ly, lz))
    add(bm, COAL, 'Body')

# ---------- underneath: axleboxes, springs, brake gear, sanding pipes ----------
for x in XS:
    for s in (1, -1):
        box(0.34, 0.08, 0.36, x, s * 0.63, WR, DARKSTEEL, bevel=0.01)
        for k in range(5):
            box(0.95 - k * 0.14, 0.12, 0.035, x, s * 0.63, WR + 0.22 + k * 0.038, DARKSTEEL)
        # brake block and hanger on the front of each wheel
        box(0.1, 0.12, 0.42, x + WR + 0.07, s * WZ, WR + 0.05, mat('brake', 0x3a332c, 0.9), bevel=0.01)
        tube([(x + WR + 0.1, s * WZ, WR + 0.25), (x + WR + 0.12, s * 0.62, FOOT - 0.2)], 0.025, DARKSTEEL, sides=5)
    box(0.06, 1.3, 0.06, x + WR + 0.1, 0, WR + 0.05, DARKSTEEL)
for s in (1, -1):
    tube([(XS[0] + WR + 0.1, s * 0.75, WR + 0.05), (XS[-1] + WR + 0.1, s * 0.75, WR + 0.05)], 0.025, DARKSTEEL, sides=6)
    # sanding pipes to the leading wheels
    tube([(TANK_FRONT + 0.3, s * 1.0, FOOT), (XS[-1] + WR + 0.25, s * WZ, 0.6), (XS[-1] + WR * 0.75, s * WZ, 0.12)], 0.018, FRAME, sides=5)
    # injector delivery pipes from cab to the boiler clack
    tube([(CAB_FRONT - 0.2, s * 1.1, FOOT - 0.1), (CAB_FRONT + 0.3, s * 1.15, FOOT - 0.15), (1.2, s * 0.9, FOOT - 0.12), (1.6, s * 0.7, BY - 0.35)], 0.028, BRASS, sides=6)
    # cylinder drain / exhaust under the smokebox (inside cylinders)
    cyl(0.32, 1.0, 2.75, s * 0.33, 0.95, FRAME, seg=24)
# guard irons
for s in (1, -1):
    box(0.05, 0.06, 0.5, FRONT - 0.3, s * WZ, 0.55, DARKSTEEL)
    box(0.05, 0.06, 0.5, REAR + 0.3, s * WZ, 0.55, DARKSTEEL)

# ---------- wheelsets (one object each, rotate about the axle) ----------
def wheel_into(bm_list_black, bm_list_steel, side, phase):
    """Builds one wheel at origin (axle along Y). phase = crank angle in the X-Z plane."""
    y0 = side * WZ
    out = side  # outward direction on Y
    # tyre with tread and flange on the inside
    w = 0.14
    yi, yo = y0 - out * w / 2, y0 + out * w / 2
    prof = [(WR * 0.88, yo), (WR, yo), (WR, yi + out * 0.035), (WR * 1.07, yi + out * 0.015), (WR * 1.07, yi), (WR * 0.88, yi)]
    seg = 40
    bm = bmesh.new()
    rings = []
    for (rr, yy) in prof:
        ring = [bm.verts.new((rr * math.cos(2 * math.pi * i / seg), yy, rr * math.sin(2 * math.pi * i / seg))) for i in range(seg)]
        rings.append(ring)
    for k in range(len(rings)):
        A, B = rings[k], rings[(k + 1) % len(rings)]
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((A[i], A[j], B[j], B[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm_list_steel.append(bm)
    # rim (black inner ring)
    bm = bmesh.new()
    rings = []
    for (rr, yy) in ((WR * 0.8, y0 - out * 0.05), (WR * 0.89, y0 - out * 0.05), (WR * 0.89, y0 + out * 0.055), (WR * 0.8, y0 + out * 0.055)):
        rings.append([bm.verts.new((rr * math.cos(2 * math.pi * i / seg), yy, rr * math.sin(2 * math.pi * i / seg))) for i in range(seg)])
    for k in range(4):
        A, B = rings[k], rings[(k + 1) % 4]
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((A[i], A[j], B[j], B[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm_list_black.append(bm)
    # tapered spokes
    n = 13
    for i in range(n):
        a = 2 * math.pi * (i + 0.5) / n
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=0.045, radius2=0.03, depth=WR * 0.66)
        xform(bm, Matrix.Diagonal((1, 0.75, 1, 1)))
        xform(bm, T(0, 0, WR * 0.17 + WR * 0.33))
        xform(bm, Matrix.Rotation(-a + math.pi / 2, 4, 'Y'))
        xform(bm, T(0, y0, 0))
        bm_list_black.append(bm)
    # hub
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=20, radius1=WR * 0.24, radius2=WR * 0.2, depth=0.2)
    xform(bm, Matrix.Rotation(-out * math.pi / 2, 4, 'X'))
    xform(bm, T(0, y0, 0))
    bm_list_black.append(bm)
    # balance weight opposite the crank: a solid annular sector between the spokes
    bm = bmesh.new()
    a0, a1 = phase + math.pi - 0.7, phase + math.pi + 0.7
    k = 10
    inner_r, outer_r = WR * 0.38, WR * 0.82
    vs = []
    for yy in (y0 - out * 0.04, y0 + out * 0.04):
        ring = []
        for i in range(k + 1):
            a = a0 + (a1 - a0) * i / k
            ring.append(bm.verts.new((outer_r * math.cos(a), yy, outer_r * math.sin(a))))
        for i in range(k, -1, -1):
            a = a0 + (a1 - a0) * i / k
            ring.append(bm.verts.new((inner_r * math.cos(a), yy, inner_r * math.sin(a))))
        vs.append(ring)
    m = len(vs[0])
    bm.faces.new(vs[0])
    bm.faces.new(list(reversed(vs[1])))
    for i in range(m):
        j = (i + 1) % m
        bm.faces.new((vs[0][i], vs[0][j], vs[1][j], vs[1][i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm_list_black.append(bm)
    # crank boss and pin
    cx, cz = math.cos(phase) * CRANK, math.sin(phase) * CRANK
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=18, radius1=0.12, radius2=0.1, depth=0.09)
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(cx, y0 + out * 0.08, cz))
    bm_list_black.append(bm)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=0.055, radius2=0.055, depth=0.2)
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(cx, y0 + out * 0.18, cz))
    bm_list_steel.append(bm)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=12, radius1=0.075, radius2=0.075, depth=0.03)
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(cx, y0 + out * 0.28, cz))
    bm_list_steel.append(bm)

def merge_bms(bms):
    me_all = bmesh.new()
    for b in bms:
        tmp = bpy.data.meshes.new('tmp')
        b.to_mesh(tmp)
        b.free()
        me_all.from_mesh(tmp)
        bpy.data.meshes.remove(tmp)
    return me_all

WHEELBLACK = mat('wheel_black', 0x141416, 0.55, 0.1, 0.3)
for idx, x in enumerate(XS):
    black, steel = [], []
    # three.js +Z (right) = Blender -Y. Right side crank phase 0, left side phase 90 deg.
    # Angles here are in the three.js X-Y plane = Blender X-Z plane, same sense.
    wheel_into(black, steel, -1, 0.0)
    wheel_into(black, steel, 1, math.pi / 2)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=14, radius1=0.08, radius2=0.08, depth=GAUGE + 0.1)
    xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    steel.append(bm)
    bb = merge_bms(black)
    me = bpy.data.meshes.new('w')
    for f in bb.faces:
        f.smooth = True
    bb.to_mesh(me)
    bb.free()
    me.materials.append(WHEELBLACK)
    bs = merge_bms(steel)
    me2 = bpy.data.meshes.new('ws')
    for f in bs.faces:
        f.smooth = True
    bs.to_mesh(me2)
    bs.free()
    me2.materials.append(STEEL)
    ob = bpy.data.objects.new('Wheel%d' % idx, me)
    bpy.context.collection.objects.link(ob)
    ob.location = (x, 0, WR)
    ob2 = bpy.data.objects.new('Wheel%d_steel' % idx, me2)
    bpy.context.collection.objects.link(ob2)
    ob2.parent = ob

# ---------- coupling rods (fluted, with bosses), one object per side ----------
ROD = mat('rod_steel', 0xb9bcc0, 0.22, 0.9)
for name, side in (('RodR', -1), ('RodL', 1)):
    bms = []
    span = XS[-1] - XS[0]
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    xform(bm, Matrix.Diagonal((span, 0.05, 0.11, 1)))
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=0.01, segments=2, profile=0.5, affect='EDGES')
    bms.append(bm)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    xform(bm, Matrix.Diagonal((span - 0.35, 0.02, 0.05, 1)))
    xform(bm, T(0, side * 0.022, 0))
    bms.append(bm)
    for x in XS:
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=20, radius1=0.12, radius2=0.12, depth=0.06)
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
        xform(bm, T(x, 0, 0))
        bms.append(bm)
    bb = merge_bms(bms)
    me = bpy.data.meshes.new(name)
    for f in bb.faces:
        f.smooth = True
    bb.to_mesh(me)
    bb.free()
    me.materials.append(ROD)
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    ob.location = (0, side * ROD_Y, WR)

# ---------- join static parts into one Body object ----------
body = PARTS['Body']
ctx = bpy.context
for o in ctx.view_layer.objects:
    o.select_set(False)
for o in body:
    o.select_set(True)
ctx.view_layer.objects.active = body[0]
bpy.ops.object.join()
B = ctx.view_layer.objects.active
B.name = 'Body'
# merge duplicate materials slots happens at export; shade smooth by angle keeps hard edges crisp
try:
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
except Exception as e:
    print('smooth-by-angle skipped:', e)

tris = 0
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.data.calc_loop_triangles()
        tris += len(o.data.loop_triangles)
print('TRIANGLES', tris)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
draco = '--draco' in sys.argv
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_apply=True,
                          export_draco_mesh_compression_enable=draco, export_draco_mesh_compression_level=7,
                          export_materials='EXPORT', export_extras=False, export_cameras=False, export_lights=False)
print('WROTE', OUT, os.path.getsize(OUT))
