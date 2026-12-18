# Blender models for the rest of the roster (v1.9): one generic builder per engine type.
# Run one engine per process:  python build_roster.py <id>
# Reads blender/roster.json (made by: node blender/dump_roster.mjs).
# Sizes follow src/models.js, so the game's own moving wheels and rods line up:
# the game keeps spoked wheels + valve gear and swaps everything else for these bodies.
import sys, math, os, json
from kit import *

HERE = os.path.dirname(os.path.abspath(__file__))
ID = sys.argv[1]
E = {e['id']: e for e in json.load(open(os.path.join(HERE, 'roster.json')))}[ID]
OUT = os.path.join(HERE, '..', 'models', ID + '.glb')
GAUGE = 1.435
WZ = GAUGE / 2 + 0.07
SIDE_R = (math.pi / 2, 0, 0)
SIDE_L = (math.pi / 2, 0, math.pi)
FRONT_FACE = (math.pi / 2, 0, math.pi / 2)
C = E['colours']
DIMS = E['dims']
RAIL = E.get('railway') or 'N S W G R'
VR = RAIL == 'V R'
SAR = RAIL == 'S A R'

def col(k, default):
    v = C.get(k, default)
    return v if isinstance(v, int) else default

BODY = mat('body', col('body', 0x17181a), 0.45, 0.05, 0.6)
SMOKE = mat('smokebox', col('smokebox', 0x17181a), 0.7, 0.1)
STRIPE = mat('stripe', col('stripe', 0xf2c230), 0.45, 0.0, 0.4)
LINING = mat('lining', col('lining', col('stripe', 0xb3261e)), 0.45, 0.0, 0.5)
ROOF = mat('roof', col('roof', 0x2a2a2a), 0.6, 0.1)
DOME = BRASS if C.get('dome') == 0xc9a24a else mat('dome', col('dome', col('body', 0x17181a)), 0.45, 0.05, 0.6)
BRAKE = mat('brake', 0x3a332c, 0.9)
LAMP = mat('lamp', 0xfff2c0, 0.2, 0.0, 0.0, 1.2)
TAIL = mat('tail', 0xd02010, 0.3, 0.0, 0.0, 0.8)
FIRE = mat('fire', 0xff7a1a, 0.5, 0.0, 0.0, 3.0)
UNDER = mat('under', 0x2a2a2a, 0.7, 0.15)
GRILLE = mat('grille', 0x1a1a1a, 0.8, 0.2)

def two_sides(s, size, x, y, z, material, extrude=0.006):
    text_mesh(s, size, x, -y, z, SIDE_R, material, extrude)
    text_mesh(s, size, x, y, z, SIDE_L, material, extrude)

def disc_wheel(x, r, material=FRAME):
    for s in (1, -1):
        y = s * WZ
        cyl(r, 0.12, x, y, r, material, axis='Y', seg=28)
        cyl(r * 0.35, 0.18, x, y, r, material, axis='Y', seg=16)
        cyl(r * 1.06, 0.03, x, y - s * 0.06, r, DARKSTEEL, axis='Y', seg=28)
    cyl(0.08, GAUGE + 0.1, x, 0, r, STEEL, axis='Y', seg=10)

def bogie(xc, axles, r, wheelbase, material=FRAME, wheels=True):
    for s in (1, -1):
        y = s * (WZ + 0.17)
        box(wheelbase + 2 * r + 0.3, 0.12, 0.16, xc, y, r + 0.42, material, bevel=0.02)
        for i in range(axles):
            ax = xc - wheelbase / 2 + (wheelbase * i / (axles - 1) if axles > 1 else wheelbase / 2)
            box(0.42, 0.18, 0.5, ax, y, r, material, bevel=0.03)
            for k in range(4):
                cyl(0.07, 0.24, ax + (k - 1.5) * 0.11, y, r + 0.2, DARKSTEEL, axis='Z', seg=8)
        box(max(0.4, wheelbase - 0.2), 0.12, 0.12, xc, y, r * 0.55, material, bevel=0.02)
    box(0.5, 2.0, 0.3, xc, 0, r + 0.35, material, bevel=0.02)
    if wheels:
        for i in range(axles):
            ax = xc - wheelbase / 2 + (wheelbase * i / (axles - 1) if axles > 1 else wheelbase / 2)
            disc_wheel(ax, r)

def buffers_and_hook(xe, d, z=1.05, beam=RED, width=2.72):
    box(0.2, width, 0.46, xe - d * 0.1, 0, z, beam, bevel=0.015)
    for s in (1, -1):
        y = s * 0.85
        cyl(0.17, 0.08, xe + d * 0.04, y, z, FRAME, seg=20)
        cyl(0.11, 0.36, xe + d * 0.24, y, z, FRAME, seg=20)
        cyl(0.065, 0.2, xe + d * 0.48, y, z, STEEL, seg=14)
        cyl(0.22, 0.05, xe + d * 0.6, y, z, STEEL, seg=28)
    box(0.34, 0.1, 0.09, xe + d * 0.2, 0, z - 0.11, DARKSTEEL, bevel=0.01)
    tube([(xe + d * 0.36, 0, z - 0.11), (xe + d * 0.42, 0, z - 0.18), (xe + d * 0.38, 0, z - 0.26)], 0.03, DARKSTEEL)
    for yy in (0.7, 0, -0.7):  # lamp irons
        box(0.04, 0.08, 0.2, xe + d * 0.03, yy, z + 0.35, FRAME)

def auto_coupler(xe, d, z=0.85):
    box(0.6, 0.3, 0.22, xe + d * 0.1, 0, z, DARKSTEEL, bevel=0.03)
    box(0.18, 0.36, 0.3, xe + d * 0.42, 0, z, DARKSTEEL, bevel=0.03)

def arch_roof(x0, x1, hw, z, rise, material, thick=0.05, seg=18):
    """thin curved roof sheet (cab roofs)"""
    bm = bmesh.new()
    rows = []
    for xx in (x0, x1):
        rows.append([bm.verts.new((xx, -hw + 2 * hw * i / seg, z + rise * (1 - ((-hw + 2 * hw * i / seg) / hw) ** 2))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    r = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    bmesh.ops.translate(bm, verts=[e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, -thick))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(bm, material, None, smooth=True)

def arch_top(x0, x1, hw, z, rise, material, seg=20):
    """solid rounded top (carbody roofs, tender tops), closed at both ends"""
    bm = bmesh.new()
    rows = []
    for xx in (x0, x1):
        rows.append([bm.verts.new((xx, -hw + 2 * hw * i / seg, z + rise * math.sqrt(max(0, 1 - ((-hw + 2 * hw * i / seg) / hw) ** 2)))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    bm.faces.new(list(reversed(rows[0])))
    bm.faces.new(rows[1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(bm, material, None, smooth=True)

def chimney(h, r, material, x, z):
    lathe([(r * 1.6, 0), (r * 1.25, 0.1), (r * 1.02, h * 0.25), (r, h * 0.85), (r * 1.18, h * 0.93), (r * 1.24, h), (r * 0.88, h), (r * 0.85, h * 0.8)], x, 0, z, material, seg=28, close_top=False)

def dome(h, r, material, x, z):
    pts = [(r * 1.2, 0), (r * 1.02, 0.06), (r, h * 0.45)]
    for i in range(1, 7):
        a = i / 6 * math.pi / 2
        pts.append((r * math.cos(a) + 0.001, h * 0.45 + math.sin(a) * h * 0.55))
    lathe(pts, x, 0, z, material, seg=28)

def window_frame(x, y, z, w, h, s):
    box(w, 0.02, h, x, y, z, GLASS)
    for dz in (h / 2, -h / 2):
        box(w + 0.06, 0.03, 0.04, x, y + s * 0.006, z + dz, STEEL)
    for dx in (w / 2, -w / 2):
        box(0.04, 0.03, h + 0.06, x + dx, y + s * 0.006, z, STEEL)

def coal_heap(x0, x1, hw, z, n=70):
    for i in range(n):
        xx = x0 + (i * 0.618 % 1) * (x1 - x0)
        yy = ((i * 0.377) % 1 - 0.5) * 2 * hw
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.13 + (i % 5) * 0.03)
        xform(bm, T(xx, yy, z + 0.12 * (1 - abs(yy) / hw)))
        add(bm, COAL, None)

# =====================================================================================
# STEAM (tender, streamliner, tank): mirrors steamEngineBody() in src/models.js
def steam_engine(e, L, tank, streamlined):
    D = e['dims']['driver']
    R = e['dims']['boilerR']
    front, rear = L / 2, -L / 2
    foot = max(D + 0.12, 1.3)
    by = foot + 0.25 + R
    cab_len = 2.0 if tank else 2.5
    cab_rear = rear + (1.4 if tank else 0.2)
    cab_front = cab_rear + cab_len
    smoke_len = 1.3
    bf = front - 0.9
    cab_top = by + R + 0.55
    cyl_x = front - 1.6
    cy = D / 2 + 0.05
    n = e['dims']['drivers']
    sp = D + 0.18
    mid = 0 if tank else (cab_front + cyl_x) / 2 - 0.6
    xs = [mid - (n - 1) * sp / 2 + i * sp for i in range(n)]
    lead = e['dims'].get('leading', 0) or 0
    trail = e['dims'].get('trailing', 0) or 0
    lead_x = [cyl_x - 0.2 + (0.3 if lead == 1 else i * 1.0 - 0.5) + 0.6 for i in range(lead)]
    trail_x = [cab_rear + 0.9 - i * 1.0 for i in range(trail)]

    # frames with lightening holes, footplate with valance, lining and rivets
    for s in (1, -1):
        box(L - 0.4, 0.05, 0.75, 0, s * 0.55, D / 2 + 0.25, FRAME, bevel=0.01)
        for x in xs[:-1]:
            cyl(0.16, 0.07, x + sp / 2, s * 0.55, D / 2 + 0.32, DARKSTEEL, axis='Y', seg=16)
        # horn guides round each axle
        for x in xs:
            box(0.4, 0.08, 0.36, x, s * 0.58, D / 2 + 0.05, FRAME, bevel=0.01)
    box(L - 0.2, 2.8, 0.07, 0, 0, foot, BODY, bevel=0.01)
    for s in (1, -1):
        box(L - 0.25, 0.05, 0.22, 0, s * 1.4, foot - 0.1, BODY, bevel=0.01)
        if C.get('lining') and not streamlined:
            box(L - 0.5, 0.01, 0.04, 0, s * 1.428, foot - 0.12, LINING)
        for i in range(int((L - 0.8) / 0.22) + 1):
            rivet(rear + 0.4 + i * 0.22, s * 1.43, foot - 0.04, 0.018, BODY)
    # boiler: barrel, bands, clack valves, washout plugs
    blen = bf - smoke_len - cab_front + 0.2
    bx = (bf - smoke_len + cab_front) / 2
    cyl(R, blen, bx, 0, by, BODY, seg=48)
    x = cab_front + 0.8
    while x < bf - smoke_len - 0.2:
        cyl(R + 0.012, 0.07, x, 0, by, BRASS if C.get('body') != 0x17181a else BODY, seg=48)
        x += 1.4
    for s in (1, -1):
        cyl(0.08, 0.14, bf - smoke_len - 0.4, s * (R * 0.7), by + R * 0.7, BRASS, axis='Z', seg=12)
        tube([(cab_front + 0.15, s * (R * 0.82 + 0.1), by + R * 0.62), (bf - 0.15, s * (R * 0.82 + 0.1), by + R * 0.62)], 0.022, STEEL, sides=6)
        for xx in [cab_front + 0.3 + k * 1.0 for k in range(int((bf - cab_front - 0.4) / 1.0) + 1)]:
            cyl(0.015, 0.1, xx, s * (R * 0.82 + 0.05), by + R * 0.62, STEEL, axis='Y', seg=6)
        tube([(cab_front + 0.05, s * (R + 0.04), by - R * 0.55), (bf - smoke_len, s * (R + 0.04), by - R * 0.55)], 0.035, BRASS, sides=6)
    # smokebox, door with hinges + dart, saddle
    cyl(R * 1.04, smoke_len, bf - smoke_len / 2, 0, by, SMOKE, seg=48)
    sphere(R * 0.92, bf, 0, by, SMOKE, seg=36, rings=12, scale=(0.14, 1, 1))
    cyl(0.07, 0.16, bf + 0.16, 0, by, STEEL, seg=12)
    box(0.04, 0.05, R * 0.9, bf + 0.12, 0, by, STEEL)
    for dz in (0.35, -0.35):
        box(0.04, R * 0.9, 0.07, bf + 0.1, -R * 0.35, by + dz * R, FRAME)
    box(smoke_len * 0.8, 1.2, by - foot, bf - smoke_len / 2, 0, (by + foot) / 2, SMOKE, bevel=0.02)
    # chimney, dome, safety valves, whistle
    chim_h = 1.15 if tank else 0.55
    if streamlined:
        cyl(0.3, 0.18, bf - 0.6, 0, by + R * 1.22, FRAME, axis='Z', seg=24)
    else:
        chimney(chim_h, 0.27, SMOKE, bf - smoke_len / 2, by + R * 0.8)
        dome_h = 0.62 if tank else 0.45
        dome(dome_h + 0.42, 0.42, DOME, (cab_front + bf - smoke_len) / 2 + 0.3, by + R * 0.75)
        for yy in (0.13, -0.13):
            lathe([(0.1, 0), (0.08, 0.05), (0.07, 0.25), (0.09, 0.28), (0.001, 0.3)], cab_front + 0.5, yy, by + R * 0.85, BRASS, seg=14)
        lathe([(0.04, 0), (0.07, 0.1), (0.07, 0.3), (0.001, 0.38)], cab_front + 0.12, -0.25, by + R * 0.9, BRASS, seg=14)
        # headlamp (NSW electric headlight on the smokebox top)
        cyl(0.17, 0.35, bf - 0.25, 0, by + R + 0.25, FRAME, seg=20)
        cyl(0.13, 0.03, bf - 0.06, 0, by + R + 0.25, LAMP, seg=20)
        box(0.3, 0.2, 0.12, bf - 0.3, 0, by + R + 0.05, FRAME)
        # firebox (tender engines)
        if not tank:
            box(2.0, 2.0, by - foot + R * 0.6, cab_front + 1.0, 0, (foot + by + R * 0.6) / 2, BODY, bevel=0.06)
    # cylinders: casting, end covers, steam chest, slide bars
    for s in (1, -1):
        y = s * 1.1
        cyl(0.36, 1.2, cyl_x, y, cy + 0.05, SMOKE, seg=28)
        for xe in (cyl_x - 0.6, cyl_x + 0.6):
            cyl(0.4, 0.06, xe, y, cy + 0.05, SMOKE, seg=28)
            for i in range(10):
                a = 2 * math.pi * i / 10
                rivet(xe + (0.03 if xe > cyl_x else -0.03), y + math.cos(a) * 0.33, cy + 0.05 + math.sin(a) * 0.33, 0.018, DARKSTEEL)
        box(1.0, 0.35, 0.5, cyl_x, s * 1.05, cy + 0.55, SMOKE, bevel=0.03)
        for dz in (0.09, -0.09):
            box(1.3, 0.04, 0.04, cyl_x - 1.25, s * (GAUGE / 2 + 0.29), cy + dz, STEEL)
        box(0.2, 0.12, 0.5, cyl_x - 1.95, s * (GAUGE / 2 + 0.29), cy + 0.1, FRAME)  # motion bracket
        # steam pipe from smokebox to cylinder
        tube([(bf - smoke_len / 2, s * R * 0.9, by - R * 0.3), (cyl_x + 0.1, s * 1.05, cy + 0.85)], 0.09, SMOKE, sides=10)
    # brake blocks on the coupled wheels, sandboxes, sand pipes
    for x in xs:
        for s in (1, -1):
            box(0.12, 0.12, 0.5, x - D / 2 - 0.08, s * WZ, D * 0.47, BRAKE, bevel=0.01)
    if not tank and not streamlined:
        for s in (1, -1):
            box(0.5, 0.3, 0.35, front - 2.6, s * 1.15, foot + 0.18, BODY, bevel=0.04)
    # leading and trailing truck frames (the game turns their wheels)
    for x in lead_x:
        for s in (1, -1):
            box(0.5, 0.08, 0.3, x, s * (WZ + 0.17), 0.65, FRAME, bevel=0.02)
            box(0.25, 0.14, 0.3, x, s * (WZ + 0.12), 0.45, FRAME, bevel=0.02)
    for x in trail_x:
        for s in (1, -1):
            box(0.6, 0.08, 0.3, x, s * (WZ + 0.17), 0.75, FRAME, bevel=0.02)
            box(0.3, 0.14, 0.34, x, s * (WZ + 0.12), 0.55, FRAME, bevel=0.02)
    # buffer beam front; tank engines also at the rear, tender engines a drawbar
    buffers_and_hook(front, 1, 1.05, RED if not streamlined else BODY)
    if tank:
        buffers_and_hook(rear, -1, 1.05)
    else:
        box(0.5, 0.25, 0.2, rear - 0.05, 0, 0.95, DARKSTEEL, bevel=0.02)
    # cab: sides with cut-out, front with spectacle windows, curved roof, backhead
    for s in (1, -1):
        box(cab_len, 0.06, cab_top - foot, cab_rear + cab_len / 2, s * 1.4, (cab_top + foot) / 2, BODY, bevel=0.02)
        if tank:
            pass
        else:
            window_frame(cab_rear + cab_len / 2 - 0.2, s * 1.435, cab_top - 0.75, 0.9, 0.75, s)
        if C.get('lining') and not streamlined:
            lining(cab_rear + 0.12, cab_rear + cab_len - 0.12, foot + 0.15, cab_top - 1.25, s * 1.433, 0.08)
        # handrails at the cab entrance, steps
        tube([(cab_rear + 0.08, s * 1.46, foot + 0.2), (cab_rear + 0.08, s * 1.46, foot + 1.6)], 0.02, STEEL, sides=6)
        for dz in (-0.4, -0.8):
            box(0.5, 0.3, 0.04, cab_rear + 0.3, s * 1.3, foot + dz, DARKSTEEL)
        box(0.05, 0.05, 0.9, cab_rear + 0.08, s * 1.42, foot - 0.45, FRAME)
        box(0.05, 0.05, 0.9, cab_rear + 0.52, s * 1.42, foot - 0.45, FRAME)
    box(0.08, 2.8, cab_top - foot, cab_front, 0, (cab_top + foot) / 2, BODY, bevel=0.02)
    for s in (1, -1):
        if tank:
            cyl(0.27, 0.03, cab_front + 0.05, s * 0.95, cab_top - 0.6, GLASS, seg=24)
            cyl(0.3, 0.02, cab_front + 0.06, s * 0.95, cab_top - 0.6, BRASS, seg=24)
        else:
            box(0.03, 0.55, 0.5, cab_front + 0.05, s * 0.95, cab_top - 0.6, GLASS)
    arch_roof(cab_rear - 0.25, cab_front + 0.2, 1.5, cab_top, 0.2, ROOF if C.get('roof') else BODY)
    box(0.06, 1.8, 1.5, cab_front - 0.1, 0, foot + 1.1, DARKSTEEL)
    box(0.03, 0.4, 0.04, cab_front - 0.14, 0, foot + 0.6, FIRE)
    for s in (1, -1):
        cyl(0.09, 0.04, cab_front - 0.14, s * 0.4, foot + 1.5, BRASS, seg=20)
    # number: brass plate (NSW, CR) or gold numerals on the cab side (VR, SAR)
    num = e['number']
    if tank:
        pass
    elif VR or SAR:
        two_sides(num, 0.3, cab_rear + cab_len / 2, 1.44, foot + 0.85, STRIPE if streamlined else BRASS, 0.01)
    else:
        for s in (1, -1):
            box(1.0, 0.03, 0.36, cab_rear + cab_len / 2, s * 1.44, foot + 0.9, BRASS, bevel=0.02)
        two_sides(num, 0.25, cab_rear + cab_len / 2, 1.46, foot + 0.9, FRAME, 0.01)
    # front number on the buffer beam
    if not streamlined:
        text_mesh(num, 0.22, front + 0.01, 0, 1.08, FRONT_FACE, CREAM if tank else BRASS, 0.005)
    # smoke deflectors on the big VR engines
    if VR and not streamlined and not tank:
        for s in (1, -1):
            box(1.6, 0.04, by + R - foot, bf - 0.9, s * (R + 0.35), (by + R + foot) / 2 + 0.05, BODY, bevel=0.015)
    return dict(front=front, rear=rear, foot=foot, by=by, R=R, bf=bf, cab_front=cab_front, cab_rear=cab_rear,
                cab_top=cab_top, cyl_x=cyl_x, xs=xs, D=D, smoke_len=smoke_len)

def streamline_casing(p, pointed):
    by, R, foot, bf, cab_front, cab_rear, front, cab_top = p['by'], p['R'], p['foot'], p['bf'], p['cab_front'], p['cab_rear'], p['front'], p['cab_top']
    RC = R * 1.22
    CY = by + 0.1
    cyl(RC, bf - cab_front + 0.1, (bf + cab_front) / 2, 0, CY, BODY, seg=48)
    nose_len = 1.6 if pointed else 1.15
    prof = []
    for i in range(0, 13):
        a = i / 12 * math.pi / 2
        rr = RC * math.cos(a) if not pointed else RC * math.cos(a) ** 0.8
        prof.append((rr + 0.001, nose_len * math.sin(a)))
    lathe(prof, bf + 0.05, 0, CY, BODY, seg=48, axis='X')
    for s in (1, -1):
        box(bf - cab_front, 0.06, CY - foot, (bf + cab_front) / 2, s * RC * 0.92, (CY + foot) / 2, BODY, bevel=0.02)
        box(front - cab_front + 0.2, 0.07, 0.45, (front + cab_front) / 2, s * 1.4, foot - 0.14, BODY, bevel=0.025)
        box(front - cab_rear - 0.3, 0.01, 0.12, (front + cab_rear) / 2, s * 1.437, foot + 0.05, STRIPE)
        tube([(cab_front, s * (RC + 0.005), CY + 0.2), (bf, s * (RC + 0.005), CY + 0.2)], 0.035, STRIPE, sides=6)
        tube([(cab_front + 0.3, s * (RC + 0.12), CY + 0.6), (bf - 0.2, s * (RC + 0.12), CY + 0.6)], 0.02, STEEL, sides=6)
    for dz in ((-0.25, 0.05) if not pointed else (-0.35, -0.15, 0.05)):
        pts = []
        for i in range(13):
            a = -math.pi / 2 + i / 12 * math.pi
            rr = math.sqrt(max(0.01, RC * RC - dz * dz))
            pts.append((bf + 0.05 + nose_len * 0.96 * math.cos(a) * rr / RC, math.sin(a) * rr, CY + dz))
        tube(pts, 0.035, STRIPE, sides=6)
    # headlight in the nose, dome fairing, chimney lip
    cyl(0.17, 0.4, bf + nose_len * 0.45, 0, CY + RC * 0.85, BODY, seg=24)
    cyl(0.14, 0.03, bf + nose_len * 0.45 + 0.21, 0, CY + RC * 0.85, LAMP, seg=24)
    sphere(0.55, (bf + cab_front) / 2, 0, CY + RC - 0.15, BODY, seg=28, rings=10, scale=(1.4, 0.8, 0.5))
    # skirted pilot under the nose
    box(0.8, 2.6, 0.7, front - 0.4, 0, 1.0, BODY, bevel=0.06)

def tender(e, TL, streamlined):
    TOP = 3.6
    box(TL - 0.4, 1.2, 0.5, 0, 0, 1.0, FRAME, bevel=0.02)
    box(TL - 0.3, 2.85, TOP - 1.35, 0, 0, (TOP + 1.35) / 2, BODY, bevel=0.04, seg=3)
    if streamlined:
        arch_top(-TL / 2 + 0.15, TL / 2 - 0.15, 1.425, TOP, 0.4, BODY)
        for s in (1, -1):
            box(TL - 0.3, 0.01, 0.12, 0, s * 1.432, 2.4, STRIPE)
            box(TL - 0.3, 0.01, 0.12, 0, s * 1.432, TOP - 0.15, STRIPE)
            box(TL - 0.2, 0.08, 0.55, 0, s * 1.42, 1.15, BODY, bevel=0.02)
        cyl(0.25, 0.1, -TL / 2 + 1.6, 0, TOP + 0.4, BODY, axis='Z', seg=24)
    else:
        # flared coal rails, coal heap, water filler at the back, tool boxes
        for s in (1, -1):
            box(TL - 1.6, 0.05, 0.45, 0.5, s * 1.38, TOP + 0.2, BODY, bevel=0.01)
        box(0.05, 2.8, 0.7, TL / 2 - 1.1, 0, TOP + 0.3, BODY, bevel=0.01)  # coal plate
        box(TL - 1.8, 2.6, 0.2, 0.4, 0, TOP + 0.05, COAL)
        coal_heap(-TL / 2 + 1.6, TL / 2 - 1.3, 1.1, TOP + 0.15, n=int(TL * 9))
        cyl(0.3, 0.12, -TL / 2 + 0.8, 0, TOP + 0.06, BODY, axis='Z', seg=24)
        cyl(0.24, 0.06, -TL / 2 + 0.8, 0, TOP + 0.15, DARKSTEEL, axis='Z', seg=24)
        for s in (1, -1):
            box(0.6, 0.35, 0.3, TL / 2 - 0.6, s * 1.0, TOP + 0.15, BODY, bevel=0.02)
            if C.get('lining'):
                lining(-TL / 2 + 0.3, TL / 2 - 0.3, 1.55, TOP - 0.2, s * 1.428, 0.1)
            for i in range(int((TL - 0.6) / 0.25) + 1):
                rivet(-TL / 2 + 0.3 + i * 0.25, s * 1.432, TOP - 0.05, 0.018, BODY)
                rivet(-TL / 2 + 0.3 + i * 0.25, s * 1.432, 1.42, 0.018, BODY)
    # lettering
    lett = BRASS if not streamlined else STRIPE
    two_sides(RAIL, 0.36, 0, 1.44, 2.9, lett, 0.005)
    # ladder at the rear, rear buffers, lamp
    for i in range(6):
        box(0.03, 0.5, 0.03, -TL / 2 + 0.12, 0.5, 1.6 + i * 0.35, STEEL)
    for yy in (0.25, 0.75):
        box(0.03, 0.03, 2.1, -TL / 2 + 0.12, yy, 2.45, STEEL)
    buffers_and_hook(-TL / 2, -1, 1.05)
    cyl(0.13, 0.15, -TL / 2 - 0.02, -0.9, TOP - 0.3, FRAME, seg=16)
    cyl(0.1, 0.02, -TL / 2 - 0.1, -0.9, TOP - 0.3, TAIL, seg=16)
    box(0.5, 0.25, 0.2, TL / 2 + 0.05, 0, 0.95, DARKSTEEL, bevel=0.02)
    # bogies (fixed wheels in the game, so the model carries them)
    for xc in (TL * 0.3, -TL * 0.3):
        bogie(xc, 2, 0.475, 1.8)

def tank_extras(e, p):
    by, R, foot, bf, cab_front, cab_rear, rear, sl = p['by'], p['R'], p['foot'], p['bf'], p['cab_front'], p['cab_rear'], p['rear'], p['smoke_len']
    tank_front = bf - sl - 0.1
    tl = tank_front - cab_front
    ttop = by + R * 0.3
    for s in (1, -1):
        box(tl, 0.7, ttop - foot, cab_front + tl / 2, s * (R + 0.35), (ttop + foot) / 2, BODY, bevel=0.03)
        lining(cab_front + 0.12, tank_front - 0.12, foot + 0.12, ttop - 0.12, s * (R + 0.703), 0.09)
        for i in range(int(tl / 0.2) + 1):
            rivet(cab_front + 0.05 + i * 0.2, s * (R + 0.705), ttop - 0.05, 0.018, BODY)
    text_mesh(e['number'], 0.32, cab_front + tl / 2, -(R + 0.71), (ttop + foot) / 2, SIDE_R, BRASS, 0.008)
    text_mesh(e['number'], 0.32, cab_front + tl / 2, R + 0.71, (ttop + foot) / 2, SIDE_L, BRASS, 0.008)
    # tank fillers, bunker with coal, rear spectacles
    for s in (1, -1):
        cyl(0.13, 0.08, tank_front - 0.4, s * (R + 0.35), ttop + 0.04, BODY, axis='Z', seg=16)
    bl = cab_rear - rear - 0.2
    box(bl, 2.6, 1.5, (cab_rear + rear) / 2 + 0.1, 0, foot + 0.75, BODY, bevel=0.03)
    for s in (1, -1):
        lining((cab_rear + rear) / 2 + 0.1 - bl / 2 + 0.1, (cab_rear + rear) / 2 + 0.1 + bl / 2 - 0.1, foot + 0.12, foot + 1.38, s * 1.303, 0.08)
    coal_heap(rear + 0.4, cab_rear - 0.2, 0.9, foot + 1.5, n=25)

# =====================================================================================
# DIESEL / ELECTRIC: mirrors dieselBase() and friends
def diesel_base(e, L):
    deck = 1.45
    box(L - 0.2, 2.85, 0.45, 0, 0, deck - 0.2, UNDER, bevel=0.03)
    box(L * 0.32, 2.2, 0.8, 0, 0, deck - 0.75, UNDER, bevel=0.08)
    for s in (1, -1):
        for xx in (-L * 0.32 / 2 + 0.6, L * 0.32 / 2 - 0.6):
            cyl(0.1, 0.06, xx, s * 1.1, deck - 0.6, DARKSTEEL, axis='Y', seg=16)  # fuel fillers
        box(1.0, 0.25, 0.45, -L * 0.25, s * 1.25, deck - 0.65, UNDER, bevel=0.02)  # battery boxes
        box(0.8, 0.25, 0.4, L * 0.25, s * 1.25, deck - 0.65, UNDER, bevel=0.02)
    axles = 2 if e['wheels'].startswith('Bo') else 3
    tri = e['type'] == 'electric' and e['number'].startswith('8650')
    bx = L * 0.33
    if tri:
        for x in (-bx, 0, bx):
            bogie(x, 2, 0.5, 2.0)
    else:
        for x in (bx, -bx):
            bogie(x, axles, 0.5, 3.4 if axles == 3 else 2.4)
    for xe, d in ((L / 2, 1), (-L / 2, -1)):
        auto_coupler(xe, d)
        # pilot with footsteps
        box(0.2, 2.7, 0.5, xe - d * 0.2, 0, 0.6, UNDER, bevel=0.03)
        for s in (1, -1):
            box(0.5, 0.3, 0.04, xe - d * 0.5, s * 1.3, deck - 0.5, STEEL)
            box(0.5, 0.3, 0.04, xe - d * 0.5, s * 1.3, deck - 0.9, STEEL)
            tube([(xe - d * 0.25, s * 1.2, deck), (xe - d * 0.25, s * 1.2, deck + 1.2)], 0.025, STEEL, sides=6)
        # hoses
        for s in (1, -1):
            tube([(xe - d * 0.05, s * 0.45, 0.95), (xe + d * 0.1, s * 0.45, 0.75), (xe + d * 0.05, s * 0.45, 0.55)], 0.035, FRAME, sides=6)
    # side handrails on stanchions
    for s in (1, -1):
        tube([(-(L - 1.5) / 2, s * 1.38, deck + 0.9), ((L - 1.5) / 2, s * 1.38, deck + 0.9)], 0.02, STEEL, sides=6)
        n = max(3, round((L - 1.5) / 1.4))
        for i in range(n + 1):
            cyl(0.018, 0.9, -(L - 1.5) / 2 + (L - 1.5) * i / n, s * 1.38, deck + 0.45, STEEL, axis='Z', seg=6)
        for i in range(int((L - 0.6) / 0.3) + 1):
            rivet(-L / 2 + 0.3 + i * 0.3, s * 1.43, deck - 0.4, 0.018, UNDER)
    return deck

def end_lights(x, d, deck, top_light_z, two=True):
    cyl(0.17, 0.12, x + d * 0.04, 0, top_light_z, FRAME, seg=20)
    cyl(0.13, 0.02, x + d * 0.1, 0, top_light_z, LAMP, seg=20)
    for yy in (0.6, -0.6):
        cyl(0.09, 0.06, x + d * 0.03, yy, 1.9, FRAME, seg=14)
        cyl(0.07, 0.02, x + d * 0.06, yy, 1.9, LAMP if d > 0 else TAIL, seg=14)

def hood_cab(x, ln, w, deck, top, d, stripe_front):
    box(ln, w, top - deck, x, 0, (top + deck) / 2, BODY, bevel=0.04)
    box(ln + 0.12, w + 0.1, 0.1, x, 0, top + 0.05, ROOF, bevel=0.02)
    for s in (1, -1):
        window_frame(x + d * 0.25, s * (w / 2 + 0.01), top - 0.6, ln * 0.45, 0.65, s)
        window_frame(x - d * 0.7, s * (w / 2 + 0.01), top - 0.6, 0.35, 0.65, s)
    for yy in (0.6, -0.6):
        box(0.02, 0.95, 0.7, x + d * (ln / 2 + 0.01), yy, top - 0.6, GLASS)
    box(0.03, w * 0.95, 0.4, x + d * (ln / 2 + 0.02), 0, deck + 0.5, STRIPE) if stripe_front else None
    # horn and wipers
    cyl(0.05, 0.4, x, 0.4, top + 0.2, STEEL, seg=10)
    cyl(0.08, 0.1, x + d * 0.22, 0.4, top + 0.2, STEEL, seg=12)

def hood_unit(e, double):
    L = e['dims']['length']
    deck = diesel_base(e, L)
    hood_top, cab_top, cab_len = 3.55, 3.95, 2.4
    sh = e['dims'].get('shortHood', 2.6)
    front = L / 2 - 0.4
    cab_x = front - sh - cab_len / 2
    # short hood with number boards and headlight
    box(sh, 1.9, hood_top - 0.4 - deck, front - sh / 2, 0, (hood_top - 0.4 + deck) / 2, BODY, bevel=0.06)
    box(0.03, 1.9, 0.7, front + 0.01, 0, deck + 0.6, STRIPE)
    end_lights(front, 1, deck, hood_top - 0.6)
    hood_cab(cab_x, cab_len, 2.8, deck, cab_top, 1, False)
    long_start = cab_x - cab_len / 2
    long_end = -L / 2 + 0.4
    if double:
        cab2 = long_end + sh + cab_len / 2
        box(sh, 1.9, hood_top - 0.4 - deck, long_end + sh / 2, 0, (hood_top - 0.4 + deck) / 2, BODY, bevel=0.06)
        box(0.03, 1.9, 0.7, long_end - 0.01, 0, deck + 0.6, STRIPE)
        end_lights(long_end, -1, deck, hood_top - 0.6)
        hood_cab(cab2, cab_len, 2.8, deck, cab_top, -1, False)
        long_end = cab2 + cab_len / 2
    else:
        box(0.03, 2.0, 1.0, long_end - 0.01, 0, deck + 0.8, STRIPE)
        end_lights(long_end, -1, deck, hood_top - 0.3)
    lh = long_start - long_end
    lx = (long_start + long_end) / 2
    box(lh, 2.0, hood_top - deck, lx, 0, (hood_top + deck) / 2, BODY, bevel=0.06)
    arch_top(long_end, long_start, 1.0, hood_top - 0.02, 0.12, ROOF)
    for s in (1, -1):
        box(L - 0.8, 0.03, 0.14, 0, s * 1.44, deck + 0.05, STRIPE)
        # louvres with slats, and hood doors
        x = long_end + 1
        while x < long_start - 0.6:
            box(0.7, 0.02, 0.5, x, s * 1.005, hood_top - 0.6, GRILLE)
            for k in range(5):
                box(0.68, 0.03, 0.025, x, s * 1.01, hood_top - 0.8 + k * 0.1, BODY)
            box(0.02, 0.02, hood_top - deck - 0.3, x + 0.55, s * 1.005, (hood_top + deck) / 2, FRAME)
            x += 1.1
        cyl(0.16, 0.02, lx - 1.6, s * 1.005, hood_top - 1.4, STEEL, axis='Y', seg=16)  # door handle plates
    # roof: exhaust stack, radiator fans, dynamic brake grille
    cyl(0.16, 0.3, lx + 1, 0, hood_top + 0.1, FRAME, axis='Z', seg=16)
    for xf in (long_end + 1.0, long_end + 2.2):
        cyl(0.42, 0.06, xf, 0, hood_top + 0.12, GRILLE, axis='Z', seg=24)
        cyl(0.46, 0.03, xf, 0, hood_top + 0.15, STEEL, axis='Z', seg=24)
    two_sides(e['number'], 0.3, cab_x, 1.43, cab_top - 1.5, STRIPE, 0.005)
    if e.get('railway') == 'TGR':
        two_sides('TGR', 0.28, lx, 1.01, hood_top - 1.35, STRIPE, 0.005)

def cab81(e, electric):
    L = e['dims']['length']
    deck = diesel_base(e, L)
    top = 4.0
    f, r = L / 2 - 0.3, -L / 2 + 0.3
    box(f - r - 2.6, 2.85, top - deck, (f + r) / 2, 0, (top + deck) / 2, BODY, bevel=0.04)
    for x, d in ((f - 1.3, 1), (r + 1.3, -1)):
        box(2.6, 2.85, top - deck, x, 0, (top + deck) / 2, STRIPE, bevel=0.06)
        # raked windscreen pair, number box, lights
        for yy in (0.65, -0.65):
            box(0.03, 1.05, 0.8, x + d * 1.31, yy, top - 0.65, GLASS)
        box(0.04, 0.1, 0.9, x + d * 1.31, 0, top - 0.65, BODY)
        for s in (1, -1):
            window_frame(x, s * 1.435, top - 0.65, 0.9, 0.7, s)
            tube([(x - d * 0.9, s * 1.45, deck + 0.1), (x - d * 0.9, s * 1.45, deck + 1.8)], 0.02, STEEL, sides=6)
        for yy in (0.7, -0.7):
            cyl(0.1, 0.06, x + d * 1.31, yy, deck + 0.5, FRAME, seg=14)
            cyl(0.08, 0.02, x + d * 1.34, yy, deck + 0.5, LAMP if d > 0 else TAIL, seg=14)
        cyl(0.15, 0.1, x + d * 1.31, 0, top - 0.15, FRAME, seg=18)
        cyl(0.12, 0.02, x + d * 1.36, 0, top - 0.15, LAMP, seg=18)
        cyl(0.05, 0.5, x, 0.4, top + 0.2, STEEL, seg=10)  # horn
    arch_top(r, f, 1.45, top - 0.03, 0.12, ROOF)
    for s in (1, -1):
        box(f - r - 2.6, 0.03, 0.3, (f + r) / 2, s * 1.44, deck + 0.55, STRIPE)
        x = r + 3
        while x < f - 3:
            box(0.8, 0.02, 0.5, x, s * 1.435, top - 0.7, GRILLE)
            for k in range(5):
                box(0.78, 0.03, 0.025, x, s * 1.44, top - 0.9 + k * 0.1, BODY)
            x += 1.2
    two_sides(e['number'], 0.3, f - 3.6, 1.445, top - 1.2, mat('white', 0xf4f4f0, 0.5), 0.005)
    if electric:
        # two pantographs: base frame, insulators, lower and upper arms, pan head
        for px in (L * 0.18, -L * 0.18):
            box(1.3, 1.3, 0.12, px, 0, top + 0.18, DARKSTEEL, bevel=0.02)
            for yy in (0.5, -0.5):
                for xx in (0.5, -0.5):
                    lathe([(0.07, 0), (0.1, 0.04), (0.06, 0.08), (0.1, 0.12), (0.06, 0.16), (0.08, 0.2)], px + xx, yy, top + 0.05, mat('insul', 0x8a3a2a, 0.4), seg=10)
            for yy in (0.4, -0.4):
                tube([(px - 0.45, yy, top + 0.3), (px + 0.15, yy, top + 0.95), (px - 0.25, yy, top + 1.45)], 0.03, STEEL, sides=6)
            box(0.14, 1.9, 0.05, px - 0.25, 0, top + 1.48, STEEL, bevel=0.01)
            box(0.1, 1.4, 0.04, px - 0.35, 0, top + 1.45, STEEL)
            tube([(px + 0.5, 0, top + 0.25), (px + 0.9, 0, top + 0.25)], 0.05, STEEL, sides=8)
    else:
        cyl(0.18, 0.2, 0, 0, top + 0.12, FRAME, axis='Z', seg=16)
        for xf in (-L * 0.25, -L * 0.25 + 1.4):
            cyl(0.5, 0.06, xf, 0, top + 0.12, GRILLE, axis='Z', seg=24)
            cyl(0.55, 0.03, xf, 0, top + 0.16, STEEL, axis='Z', seg=24)

def xpt_power(e):
    L = e['dims']['length']
    deck = diesel_base(e, L)
    top, nose = 3.85, 3.0
    f, r = L / 2 - 0.2, -L / 2 + 0.3
    bs = f - nose
    box(bs - r, 2.85, top - deck, (bs + r) / 2, 0, (top + deck) / 2, BODY, bevel=0.05)
    arch_top(r, bs, 1.425, top - 0.03, 0.22, BODY)
    # wedge nose: loft of rounded cross-sections
    bm = bmesh.new()
    rings = []
    N = 10
    SEG = 16
    for k in range(N + 1):
        t = k / N
        xx = bs + nose * t
        h_top = deck + 0.9 + (top - deck - 0.9) * (1 - t) ** 1.6
        hw = 1.425 * (1 - 0.25 * t ** 2)
        ring = []
        for i in range(SEG + 1):
            a = math.pi * i / SEG
            yy = -hw * math.cos(a)
            zz = deck + (h_top - deck) * (0.7 + 0.3 * math.sin(a)) if 0 < i < SEG else deck
            ring.append(bm.verts.new((xx, yy, zz)))
        rings.append(ring)
    for k in range(N):
        for i in range(SEG):
            bm.faces.new((rings[k][i], rings[k][i + 1], rings[k + 1][i + 1], rings[k + 1][i]))
    bm.faces.new(rings[N])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, STRIPE, None, smooth=True)
    # windscreen on the slope, headlights, sides stripe and number
    bm = bmesh.new()
    t0, t1 = 0.05, 0.4
    def zt(t):
        return deck + 0.9 + (top - deck - 0.9) * (1 - t) ** 1.6 + 0.02
    v = [bm.verts.new(p) for p in ((bs + nose * t1, -1.0, zt(t1)), (bs + nose * t1, 1.0, zt(t1)), (bs + nose * t0, 1.1, zt(t0)), (bs + nose * t0, -1.1, zt(t0)))]
    bm.faces.new(v)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, GLASS, None)
    for yy in (0.6, -0.6):
        cyl(0.13, 0.05, f + 0.02, yy, deck + 0.6, LAMP, seg=16)
    for s in (1, -1):
        box(bs - r, 0.03, 0.55, (bs + r) / 2, s * 1.44, deck + 1.0, STRIPE)
        box(bs - r, 0.03, 0.08, (bs + r) / 2, s * 1.44, deck + 0.62, mat('xpt_orange', 0xe0702a, 0.5))
        window_frame(bs - 0.8, s * 1.435, top - 0.6, 0.8, 0.55, s)
        x = r + 1.5
        while x < bs - 2.5:
            box(1.0, 0.02, 0.45, x, s * 1.435, top - 0.55, GRILLE)
            x += 1.4
    two_sides(e['number'], 0.3, bs - 1.5, 1.445, top - 0.9, STRIPE, 0.005)
    cyl(0.12, 0.15, r + 3, 0, top + 0.2, FRAME, axis='Z', seg=16)

def railmotor_body(e):
    L = e['dims']['length']
    deck, top = 1.3, 3.5
    lower = BODY
    upper = mat('upper', col('upper', 0xd8c9a3), 0.5, 0.0, 0.4)
    box(L - 0.6, 2.5, 0.4, 0, 0, deck - 0.2, UNDER, bevel=0.02)
    box(L - 0.4, 2.75, 1.0, 0, 0, deck + 0.5, lower, bevel=0.03)
    box(L - 0.4, 2.75, top - deck - 1.0, 0, 0, (top + deck + 1.0) / 2, upper, bevel=0.03)
    arch_top(-L / 2 + 0.15, L / 2 - 0.15, 1.4, top, 0.42, ROOF)
    for s in (1, -1):
        x = -L / 2 + 1.0
        while x < L / 2 - 0.8:
            window_frame(x, s * 1.385, deck + 1.5, 0.75, 0.75, s)
            x += 1.05
        box(L - 0.4, 0.01, 0.06, 0, s * 1.38, deck + 1.0, mat('beading', 0x2a1510, 0.5))
        # doors with grab handles near each end
        for d in (1, -1):
            tube([(d * (L / 2 - 0.5), s * 1.4, deck + 0.2), (d * (L / 2 - 0.5), s * 1.4, deck + 1.4)], 0.02, BRASS, sides=6)
    for d in (1, -1):
        box(0.02, 2.2, 0.75, d * (L / 2 - 0.19), 0, deck + 1.5, GLASS)
        cyl(0.12, 0.06, d * (L / 2 - 0.15), 0, top + 0.1, FRAME, seg=16)
        cyl(0.1, 0.02, d * (L / 2 - 0.11), 0, top + 0.1, LAMP if d > 0 else TAIL, seg=16)
        box(0.15, 1.4, 0.9, d * (L / 2 - 0.15), 0, deck + 0.4, UNDER, bevel=0.03)
        auto_coupler(d * L / 2, d, 0.9)
    two_sides(e['number'], 0.3, 0, 1.39, deck + 0.5, mat('cream_lettering', 0xe8d8a8, 0.5), 0.005)
    # engine and radiator under the floor, exhaust up the side
    box(2.5, 1.4, 0.6, 0, 0, deck - 0.6, UNDER, bevel=0.04)
    cyl(0.08, 0.6, -L / 2 + 2, 1.0, top + 0.3, FRAME, axis='Z', seg=10)
    for xc in (L * 0.32, -L * 0.32):
        bogie(xc, 2, 0.45, 2.0)

# =====================================================================================
t = E['type']
group('V0')
if t in ('tender', 'streamliner'):
    TL = DIMS['tenderLen']
    el = DIMS['length'] - TL - 0.4
    streamlined = t == 'streamliner'
    p = steam_engine(E, el, False, streamlined)
    if streamlined:
        streamline_casing(p, pointed=SAR)
        if not DIMS.get('leading'):
            # no leading truck in the game: the model carries a fixed bogie
            bogie(p['cyl_x'], 2, 0.43, 1.3)
        if not DIMS.get('trailing'):
            disc_wheel(p['cab_rear'] + 1.3, 0.55)
            for s in (1, -1):
                box(1.4, 0.1, 0.3, p['cab_rear'] + 1.3, s * (WZ + 0.15), 0.75, FRAME, bevel=0.02)
    group('V1')
    tender(E, TL, streamlined)
    join_groups(['V0', 'V1'])
elif t == 'tank':
    p = steam_engine(E, DIMS['length'], True, False)
    tank_extras(E, p)
    join_groups(['V0'])
elif t in ('hood', 'hood2'):
    hood_unit(E, t == 'hood2')
    join_groups(['V0'])
elif t in ('cab81', 'electric'):
    cab81(E, t == 'electric')
    join_groups(['V0'])
elif t == 'xpt':
    xpt_power(E)
    join_groups(['V0'])
elif t == 'railmotor':
    railmotor_body(E)
    join_groups(['V0'])
else:
    raise SystemExit('no builder for ' + t)
export(OUT)
