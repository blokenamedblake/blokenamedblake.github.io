# Shared Blender helpers for Allan's Railway models (real metres; X forward, Y left, Z up).
import bpy, bmesh, math, os
from mathutils import Vector, Matrix

GROUP = ['Body']
def group(name):
    GROUP[0] = name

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
def add(bm, material, group=None, smooth=False, name='part'):
    group = group or GROUP[0]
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

def box(sx, sy, sz, x, y, z, material, group=None, bevel=0.0, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    xform(bm, Matrix.Diagonal((sx, sy, sz, 1)))
    if bevel:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=seg, profile=0.5, affect='EDGES')
    xform(bm, T(x, y, z))
    return add(bm, material, group, smooth=bool(bevel))

def cyl(r, length, x, y, z, material, axis='X', seg=24, r2=None, group=None, caps=True, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=length)
    if axis == 'X':
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'Y'))
    elif axis == 'Y':
        xform(bm, Matrix.Rotation(math.pi / 2, 4, 'X'))
    xform(bm, T(x, y, z))
    ob = add(bm, material, group, smooth=smooth)
    return ob

def sphere(r, x, y, z, material, group=None, seg=12, rings=8, scale=(1, 1, 1)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=rings, radius=r)
    xform(bm, Matrix.Diagonal((*scale, 1)))
    xform(bm, T(x, y, z))
    return add(bm, material, group, smooth=True)

def lathe(profile, x, y, z, material, seg=28, axis='Z', group=None, close_top=True):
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

def tube(points, r, material, group=None, sides=8, closed=False):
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
    return add(bm, material, None, smooth=True)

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
    return add(bm, material, None)


def join_groups(names):
    """Join each group's objects into one object named after the group."""
    ctx = bpy.context
    out = []
    for n in names:
        objs = PARTS.get(n, [])
        if not objs:
            continue
        for o in ctx.view_layer.objects:
            o.select_set(False)
        for o in objs:
            o.select_set(True)
        ctx.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
        ob = ctx.view_layer.objects.active
        ob.name = n
        try:
            bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
        except Exception as e:
            print('smooth skipped', e)
        out.append(ob)
    return out

def export(path):
    tris = 0
    for o in bpy.data.objects:
        if o.type == 'MESH':
            o.data.calc_loop_triangles()
            tris += len(o.data.loop_triangles)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True,
                              export_materials='EXPORT', export_cameras=False, export_lights=False)
    print('WROTE', path, os.path.getsize(path), 'TRIS', tris)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    PARTS.clear()
