# Blender models for the NSW starter engines: 3801, 4488, 6029.
# Run one engine per process:  python build_engines.py c38-3801   (needs: pip install bpy)
# Each vehicle of an engine is one object named V0, V1, ... in models/<id>.glb.
# Sizes and positions match src/models.js, so the game's own wheels and rods line up:
# the game keeps its moving wheels and rods and swaps the rest for these bodies.
import sys, math, os
from kit import *

ID = sys.argv[1] if len(sys.argv) > 1 else 'c38-3801'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models', ID + '.glb')
GAUGE = 1.435
WZ = GAUGE / 2 + 0.07
SIDE_R = (math.pi / 2, 0, 0)        # text on the right side (Blender -Y)
SIDE_L = (math.pi / 2, 0, math.pi)  # text on the left side (Blender +Y)

def both_sides_text(s, size, x, y_abs, z, material, extrude=0.006):
    text_mesh(s, size, x, -y_abs, z, SIDE_R, material, extrude)
    text_mesh(s, size, -x if False else x, y_abs, z, SIDE_L, material, extrude)

def disc_wheel(x, r, material, tyre=None):
    """Static wheelset (not driven): disc wheel with a raised hub and tyre, both sides + axle."""
    for s in (1, -1):
        y = s * WZ
        cyl(r, 0.12, x, y, r, material, axis='Y', seg=28)
        cyl(r * 0.35, 0.18, x, y, r, material, axis='Y', seg=16)
        cyl(r * 1.06, 0.03, x, y - s * 0.06, r, tyre or DARKSTEEL, axis='Y', seg=28)
    cyl(0.08, GAUGE + 0.1, x, 0, r, STEEL, axis='Y', seg=10)

def bogie_frame(xc, wheelbase, r, material, axles=2, springs=True):
    for s in (1, -1):
        y = s * (WZ + 0.17)
        # cast side frame: top chord, lower chords dipping between axles, axle boxes
        box(wheelbase + 2 * r + 0.3, 0.12, 0.16, xc, y, r + 0.42, material, bevel=0.02)
        for i in range(axles):
            ax = xc - wheelbase / 2 + (wheelbase * i / max(1, axles - 1) if axles > 1 else wheelbase / 2)
            box(0.42, 0.18, 0.5, ax, y, r, material, bevel=0.03)
            if springs:
                for k in range(4):
                    cyl(0.07, 0.24, ax + (k - 1.5) * 0.11, y, r + 0.2, DARKSTEEL, axis='Z', seg=8)
        box(wheelbase - 0.2, 0.12, 0.12, xc, y, r * 0.55, material, bevel=0.02)
    box(0.5, 2.0, 0.3, xc, 0, r + 0.35, material, bevel=0.02)  # bolster

def buffers_and_hook(xe, d, z=1.06, beam=RED, width=2.72):
    box(0.2, width, 0.46, xe - d * 0.1, 0, z, beam, bevel=0.015)
    for s in (1, -1):
        y = s * 0.85
        cyl(0.17, 0.08, xe + d * 0.04, y, z, FRAME, seg=20)
        cyl(0.11, 0.36, xe + d * 0.24, y, z, FRAME, seg=20)
        cyl(0.065, 0.2, xe + d * 0.48, y, z, STEEL, seg=14)
        cyl(0.22, 0.05, xe + d * 0.6, y, z, STEEL, seg=28)
    box(0.34, 0.1, 0.09, xe + d * 0.2, 0, z - 0.11, DARKSTEEL, bevel=0.01)
    tube([(xe + d * 0.36, 0, z - 0.11), (xe + d * 0.42, 0, z - 0.18), (xe + d * 0.38, 0, z - 0.26)], 0.03, DARKSTEEL)
    tube([(xe + d * 0.1, -0.4, z - 0.1), (xe + d * 0.3, -0.4, z - 0.25), (xe + d * 0.34, -0.4, z - 0.55)], 0.035, FRAME)

def outside_cylinders(xc, cy, body, d=1, r=0.38, length=1.2):
    for s in (1, -1):
        y = s * 1.1
        cyl(r, length, xc, y, cy, body, seg=28)
        for xe in (xc - length / 2, xc + length / 2):
            cyl(r + 0.04, 0.06, xe, y, cy, body, seg=28)
            for i in range(10):
                a = 2 * math.pi * i / 10
                rivet(xe + (0.03 if xe > xc else -0.03), y + math.cos(a) * (r - 0.03), cy + math.sin(a) * (r - 0.03), 0.02, DARKSTEEL)
        # steam chest above, slide bars behind
        box(length * 0.8, 0.34, 0.42, xc, s * 1.06, cy + r + 0.16, body, bevel=0.03)
        for dz in (0.09, -0.09):
            box(1.3, 0.04, 0.04, xc - d * (length / 2 + 0.65), s * (GAUGE / 2 + 0.29), cy - 0.05 + dz, STEEL)

# =====================================================================================
if ID == 'c38-3801':
    GREEN = mat('c38_green', 0x1e5a3a, 0.45, 0.05, 0.6)
    YELLOW = mat('c38_yellow', 0xf2c230, 0.45, 0.0, 0.4)
    # ---- engine (V0): numbers from the game model ----
    group('V0')
    L, FRONT, REAR = 13.1, 6.55, -6.55
    FOOT, BY, R = 1.87, 2.97, 0.85
    CAB_REAR, CAB_FRONT, CAB_TOP = -6.35, -3.85, 4.37
    BF = 5.65
    XS = [-1.98, -0.05, 1.88]
    DR = 0.875
    CYL_X, CYL_Y = 6.55 - 1.6, DR + 0.05
    RC = R * 1.22          # casing radius
    CY = BY + 0.1          # casing centre
    # frames and running plate
    for s in (1, -1):
        box(L - 0.6, 0.04, 0.8, -0.2, s * 0.6, 1.25, FRAME, bevel=0.01)
    box(L - 0.4, 2.7, 0.06, -0.1, 0, FOOT, FRAME)
    # streamlined casing: smokebox-to-cab tube with a bullet nose
    cyl(RC, BF - CAB_FRONT + 0.1, (BF + CAB_FRONT) / 2, 0, CY, GREEN, seg=48)
    prof = []
    for i in range(0, 13):
        a = i / 12 * math.pi / 2
        prof.append((RC * math.cos(a) + 0.001, 1.15 * math.sin(a)))
    lathe(prof, BF + 0.05, 0, CY, GREEN, seg=48, axis='X')
    # the casing skirts down to the running plate and over the wheels (valances)
    for s in (1, -1):
        box(BF - CAB_FRONT, 0.06, CY - FOOT, (BF + CAB_FRONT) / 2, s * RC * 0.92, (CY + FOOT) / 2, GREEN, bevel=0.02)
        box(FRONT - CAB_FRONT + 0.2, 0.07, 0.42, (FRONT + CAB_FRONT) / 2, s * 1.4, FOOT - 0.12, GREEN, bevel=0.025)
        # yellow lines: along the valance, along the casing, and the whiskers on the nose
        box(FRONT - CAB_REAR - 0.3, 0.01, 0.11, (FRONT + CAB_REAR) / 2, s * 1.437, FOOT + 0.05, YELLOW)
        tube([(CAB_FRONT, s * (RC + 0.005), CY + 0.25), (BF, s * (RC + 0.005), CY + 0.25)], 0.03, YELLOW, sides=6)
    for dz in (-0.25, 0.05):
        pts = []
        for i in range(13):
            a = -math.pi / 2 + i / 12 * math.pi
            # wrap round the nose at this height
            rr = math.sqrt(max(0.01, RC * RC - dz * dz))
            pts.append((BF + 0.05 + 1.1 * math.cos(a) * rr / RC, math.sin(a) * rr, CY + dz))
        tube(pts, 0.035, YELLOW, sides=6)
    # nose door ring and headlight on top of the nose
    lathe([(0.32, 0), (0.3, 0.06), (0.001, 0.08)], BF + 0.85, 0, CY + 0.55, GREEN, seg=24)
    cyl(0.17, 0.4, BF + 0.55, 0, CY + RC + 0.05, GREEN, seg=24)
    cyl(0.14, 0.03, BF + 0.76, 0, CY + RC + 0.05, mat('lamp', 0xfff2c0, 0.2, 0.0, 0.0, 1.2), seg=24)
    # flush chimney and dome fairing on top of the casing
    cyl(0.32, 0.18, 5.05, 0, CY + RC - 0.05, FRAME, axis='Z', seg=24)
    sphere(0.55, 1.4, 0, CY + RC - 0.15, GREEN, seg=28, rings=10, scale=(1.4, 0.8, 0.5))
    # front: low pilot with buffers and hook under the nose
    box(0.8, 2.6, 0.7, FRONT - 0.4, 0, 1.0, GREEN, bevel=0.06)
    buffers_and_hook(FRONT, 1, 1.06, GREEN, 2.6)
    # outside cylinders (the game draws the rods)
    outside_cylinders(CYL_X, CYL_Y, GREEN, 1)
    # leading bogie and trailing truck (fixed wheels; the game turns the coupled wheels)
    for x in (CYL_X - 0.65, CYL_X + 0.65):
        disc_wheel(x, 0.43, FRAME)
    bogie_frame(CYL_X, 1.3, 0.43, FRAME)
    disc_wheel(CAB_REAR + 1.3, 0.55, FRAME)
    for s in (1, -1):
        box(1.4, 0.1, 0.3, CAB_REAR + 1.3, s * (WZ + 0.15), 0.75, FRAME, bevel=0.02)
    # brake blocks on the coupled wheels
    for x in XS:
        for s in (1, -1):
            box(0.12, 0.12, 0.5, x - DR - 0.08, s * WZ, DR * 0.95, mat('brake', 0x3a332c, 0.9), bevel=0.01)
    # cab: streamlined front corners, side windows, curved roof, number plate
    cl = CAB_FRONT - CAB_REAR
    for s in (1, -1):
        box(cl, 0.06, CAB_TOP - FOOT, (CAB_FRONT + CAB_REAR) / 2, s * 1.4, (CAB_TOP + FOOT) / 2, GREEN, bevel=0.03)
        box(1.0, 0.02, 0.8, CAB_FRONT - 0.85, s * 1.435, CAB_TOP - 0.75, GLASS)
        box(0.7, 0.02, 0.8, CAB_REAR + 0.6, s * 1.435, CAB_TOP - 0.75, GLASS)
        box(cl, 0.01, 0.11, (CAB_FRONT + CAB_REAR) / 2, s * 1.437, CAB_TOP - 1.35, YELLOW)
        # brass number plate
        box(1.0, 0.03, 0.36, (CAB_FRONT + CAB_REAR) / 2, s * 1.44, FOOT + 1.05, BRASS, bevel=0.02)
    text_mesh('3801', 0.27, (CAB_FRONT + CAB_REAR) / 2, -1.46, FOOT + 1.05, SIDE_R, FRAME, 0.01)
    text_mesh('3801', 0.27, (CAB_FRONT + CAB_REAR) / 2, 1.46, FOOT + 1.05, SIDE_L, FRAME, 0.01)
    box(0.08, 2.8, CAB_TOP - CY - 0.6, CAB_FRONT, 0, (CAB_TOP + CY + 0.6) / 2, GREEN, bevel=0.02)
    for s in (1, -1):
        box(0.03, 0.6, 0.55, CAB_FRONT + 0.05, s * 0.9, CAB_TOP - 0.55, GLASS)
    bm = bmesh.new()
    seg = 18
    rows = []
    for xx in (CAB_REAR - 0.1, CAB_FRONT + 0.1):
        rows.append([bm.verts.new((xx, -1.48 + 2.96 * i / seg, CAB_TOP + 0.22 * (1 - ((-1.48 + 2.96 * i / seg) / 1.48) ** 2))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    r = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    bmesh.ops.translate(bm, verts=[e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, -0.05))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, GREEN, None, smooth=True)
    # cab interior glimpse: backhead and firebox glow
    box(0.06, 1.8, 1.6, CAB_FRONT - 0.1, 0, FOOT + 1.2, DARKSTEEL)
    box(0.03, 0.4, 0.04, CAB_FRONT - 0.14, 0, FOOT + 0.7, mat('fire', 0xff7a1a, 0.5, 0.0, 0.0, 3.0))
    for s in (1, -1):
        cyl(0.1, 0.04, CAB_FRONT - 0.14, s * 0.4, FOOT + 1.6, BRASS, seg=20)
    # handrails along the casing, steps up to the cab
    for s in (1, -1):
        tube([(CAB_FRONT + 0.2, s * (RC + 0.12), CY + 0.6), (BF - 0.2, s * (RC + 0.12), CY + 0.6)], 0.02, STEEL, sides=6)
        for xx in (CAB_REAR + 0.2, CAB_REAR + 0.7):
            box(0.05, 0.05, 0.9, xx, s * 1.4, FOOT - 0.45, FRAME)
        for dz in (-0.4, -0.8):
            box(0.55, 0.32, 0.04, CAB_REAR + 0.45, s * 1.3, FOOT + dz, DARKSTEEL)

    # ---- tender (V1) ----
    group('V1')
    TL = 9.5
    TOP = 3.6
    box(TL - 0.3, 2.85, TOP - 1.35, 0, 0, (TOP + 1.35) / 2, GREEN, bevel=0.04, seg=3)
    bm = bmesh.new()
    seg = 20
    rows = []
    for xx in (-TL / 2 + 0.15, TL / 2 - 0.15):
        rows.append([bm.verts.new((xx, -1.425 + 2.85 * i / seg, TOP + 0.4 * math.sqrt(max(0, 1 - ((-1.425 + 2.85 * i / seg) / 1.425) ** 2)))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    for k in (0, 1):
        f = bm.faces.new(rows[k] if k else list(reversed(rows[k])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, GREEN, None, smooth=True)
    for s in (1, -1):
        box(TL - 0.3, 0.01, 0.11, 0, s * 1.432, 2.4, YELLOW)
        box(TL - 0.3, 0.01, 0.11, 0, s * 1.432, TOP - 0.15, YELLOW)
        box(TL - 0.2, 0.08, 0.55, 0, s * 1.42, 1.15, GREEN, bevel=0.02)  # skirt over the bogies
    text_mesh('N S W G R', 0.36, 0, -1.44, 2.95, SIDE_R, YELLOW, 0.005)
    text_mesh('N S W G R', 0.36, 0, 1.44, 2.95, SIDE_L, YELLOW, 0.005)
    # water filler, ladder, rear lamp
    cyl(0.25, 0.1, -TL / 2 + 1.6, 0, TOP + 0.4, GREEN, axis='Z', seg=24)
    for i in range(6):
        box(0.03, 0.5, 0.03, -TL / 2 + 0.12, 0.5, 1.6 + i * 0.35, STEEL)
    box(0.15, 2.5, 0.45, -TL / 2 - 0.05, 0, 1.06, RED, bevel=0.01)
    for s in (1, -1):
        cyl(0.11, 0.36, -TL / 2 - 0.2, s * 0.85, 1.06, FRAME, seg=18)
        cyl(0.2, 0.05, -TL / 2 - 0.42, s * 0.85, 1.06, STEEL, seg=24)
    for xc in (TL * 0.3, -TL * 0.3):
        bogie_frame(xc, 1.8, 0.475, FRAME)
        for x in (xc - 0.9, xc + 0.9):
            disc_wheel(x, 0.475, FRAME)
    box(TL - 0.8, 0.12, 0.4, 0, 0, 1.0, FRAME)
    join_groups(['V0', 'V1'])

# =====================================================================================
elif ID == 'c44-4488':
    RED44 = mat('c44_red', 0x6e2219, 0.45, 0.05, 0.6)
    YEL = mat('c44_yellow', 0xf2c230, 0.45, 0.0, 0.4)
    ROOF = mat('c44_roof', 0x4a4a4a, 0.6, 0.1)
    DUCK = mat('c44_duckegg', 0x9fc4b8, 0.5)
    GRILLE = mat('grille', 0x241210, 0.8, 0.2)
    group('V0')
    L = 17.3
    DECK, TOP = 1.45, 3.9
    FRONT, NOSE = L / 2 - 0.3, 2.2
    BS = FRONT - NOSE
    RX = -L / 2 + 0.3
    BX = L * 0.33
    # underframe, fuel tank, battery boxes
    box(L - 0.2, 2.85, 0.45, 0, 0, DECK - 0.2, FRAME, bevel=0.03)
    box(L * 0.32, 2.2, 0.8, 0, 0, DECK - 0.75, FRAME, bevel=0.08)
    for s in (1, -1):
        box(1.2, 0.3, 0.5, -L * 0.2, s * 1.2, DECK - 0.7, FRAME, bevel=0.03)
    # body: long carbody with rounded roof
    box(BS - RX, 2.85, TOP - DECK, (BS + RX) / 2, 0, (TOP + DECK) / 2, RED44, bevel=0.06, seg=3)
    bm = bmesh.new()
    seg = 20
    rows = []
    for xx in (RX, BS):
        rows.append([bm.verts.new((xx, -1.425 + 2.85 * i / seg, TOP + 0.3 * math.sqrt(max(0, 1 - ((-1.425 + 2.85 * i / seg) / 1.425) ** 2)))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    bm.faces.new(list(reversed(rows[0])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, ROOF, None, smooth=True)
    # streamlined nose: half-lathe shapes, raked windscreen
    NH = 2.75
    prof = [(1.425, 0.0)]
    for i in range(1, 9):
        a = i / 8 * math.pi / 2
        prof.append((1.425 * math.cos(a) + 0.001, (NH - DECK) * 0.5 * math.sin(a)))
    nose = lathe([(1.425, -(NH - DECK)), (1.425, 0)] + prof[1:], BS, 0, NH, RED44, seg=40)
    nose.scale = (NOSE / 1.425 * 0.92, 1, 1)
    # cut the back half off by scaling: the back half sits inside the body anyway
    # windscreen and cab front
    bm = bmesh.new()
    v = [bm.verts.new(p) for p in ((BS, -1.35, NH), (BS, 1.35, NH), (BS - 0.6, 1.3, TOP - 0.05), (BS - 0.6, -1.3, TOP - 0.05))]
    bm.faces.new(v)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, RED44, None)
    for s in (1, -1):
        bm = bmesh.new()
        v = [bm.verts.new(p) for p in ((BS - 0.04, s * 0.15, NH + 0.15), (BS - 0.04, s * 1.2, NH + 0.15), (BS - 0.5, s * 1.15, TOP - 0.15), (BS - 0.5, s * 0.15, TOP - 0.15))]
        bm.faces.new(v)
        xform(bm, T(0.03, 0, 0))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        add(bm, GLASS, None)
    # yellow whiskers round the nose, side stripes
    for zz in (DECK + 0.45, DECK + 0.75):
        pts = [(RX + 0.05, -1.437, zz), (BS, -1.437, zz)]
        for i in range(1, 12):
            a = -math.pi / 2 + i / 12 * math.pi
            pts.append((BS + NOSE * 0.92 * math.cos(a) * 1.005, 1.437 * math.sin(a), zz))
        pts += [(BS, 1.437, zz), (RX + 0.05, 1.437, zz)]
        tube(pts, 0.05, YEL, sides=6)
    # cab side windows, engine-room grilles, number and logo
    for s in (1, -1):
        y = s * 1.432
        box(1.1, 0.02, 0.62, BS - 0.8, y, TOP - 0.7, GLASS)
        box(0.1, 0.03, 1.6, BS - 1.5, y, DECK + 1.2, RED44)  # door seam
        for xg in [RX + 1.0 + i * 1.6 for i in range(int((BS - 2.6 - RX - 1.0) / 1.6) + 1)]:
            box(1.15, 0.02, 0.5, xg, y, TOP - 0.6, GRILLE)
            for k in range(6):
                box(1.1, 0.03, 0.025, xg, y + s * 0.005, TOP - 0.8 + k * 0.08, RED44)
        cyl(0.36, 0.02, (BS + RX) / 2, y, TOP - 1.5, DUCK, axis='Y', seg=32)
        tube([(BS - 0.2, s * 1.45, DECK + 0.2), (BS - 0.2, s * 1.45, DECK + 1.6)], 0.02, STEEL, sides=6)
        tube([(RX + 0.2, s * 1.45, DECK + 0.2), (RX + 0.2, s * 1.45, DECK + 1.6)], 0.02, STEEL, sides=6)
    text_mesh('4488', 0.3, BS - 2.2, -1.445, TOP - 1.4, SIDE_R, YEL, 0.005)
    text_mesh('4488', 0.3, BS - 2.2, 1.445, TOP - 1.4, SIDE_L, YEL, 0.005)
    # rear end: flat with yellow panel, door, steps
    box(0.03, 2.6, 0.9, RX - 0.01, 0, DECK + 0.6, YEL)
    box(0.04, 0.7, 1.7, RX - 0.03, 0, DECK + 1.2, RED44)
    # roof details: exhaust, radiator fans, horn
    cyl(0.17, 0.25, 0, 0, TOP + 0.3, FRAME, axis='Z', seg=16)
    for xf in (RX + 1.4, RX + 3.0):
        cyl(0.55, 0.08, xf, 0, TOP + 0.3, GRILLE, axis='Z', seg=28)
        cyl(0.6, 0.04, xf, 0, TOP + 0.34, ROOF, axis='Z', seg=28)
    cyl(0.05, 0.35, BS - 0.9, 0.3, TOP + 0.35, STEEL, seg=10)
    # headlight in the nose, marker lights
    cyl(0.18, 0.12, BS + NOSE * 0.86, 0, NH + 0.25, RED44, seg=20)
    cyl(0.14, 0.02, BS + NOSE * 0.9, 0, NH + 0.25, mat('lamp', 0xfff2c0, 0.2, 0.0, 0.0, 1.2), seg=20)
    # couplers and pilots
    for xe, d in ((L / 2, 1), (-L / 2, -1)):
        box(0.5, 0.3, 0.25, xe - d * 0.05, 0, 0.9, DARKSTEEL, bevel=0.03)
        box(0.25, 2.6, 0.5, xe - d * 0.25, 0, 0.55, YEL if d > 0 else FRAME, bevel=0.03)
    # three-axle bogies with fixed wheels (sliding rods are not used on diesels)
    for xc in (BX, -BX):
        bogie_frame(xc, 3.4, 0.5, FRAME, axles=3)
        for x in (xc - 1.7, xc, xc + 1.7):
            disc_wheel(x, 0.5, FRAME)
    join_groups(['V0'])

# =====================================================================================
elif ID == 'ad60-6029':
    RWHEEL = mat('wheel_red', 0xa82a20, 0.5)
    group('V0')
    D = 1.397
    UL = 10.6
    TT = 3.7
    def engine_unit(front, name):
        group(name)
        d = 1 if front else -1
        xs = [-2.9, -1.383, 0.134, 1.651]
        # frames, deck
        for s in (1, -1):
            box(UL - 0.5, 0.05, 0.85, 0, s * 0.58, D / 2 + 0.3, FRAME, bevel=0.01)
        box(UL - 0.3, 2.8, 0.08, 0, 0, D + 0.15, PAINT, bevel=0.01)
        for s in (1, -1):
            box(UL - 0.3, 0.05, 0.22, 0, s * 1.4, D + 0.05, PAINT, bevel=0.01)
            box(UL - 0.6, 0.01, 0.04, 0, s * 1.43, D + 0.05, LINE)
        # tank (front unit: water; rear unit: coal bunker and water)
        tl = UL - 2.6
        tx = 0.9 * d
        th = TT - D - 0.2
        NR = 0.9 if front else 0.0  # front tank: rounded front top edge (photo of 6029)
        F = tx + tl / 2
        box(tl - NR, 2.6, th, tx - NR / 2, 0, (TT + D + 0.2) / 2, PAINT, bevel=0.05, seg=3)
        if front:
            box(NR, 2.6, TT - NR - D - 0.2, F - NR / 2, 0, (TT - NR + D + 0.2) / 2, PAINT, bevel=0.04)
            cyl(NR, 2.6, F - NR, 0, TT - NR + 0.001, PAINT, axis='Y', seg=40)
        bm = bmesh.new()
        seg = 20
        rows = []
        for xx in (tx - tl / 2, F - NR):
            rows.append([bm.verts.new((xx, -1.3 + 2.6 * i / seg, TT + 0.3 * math.sqrt(max(0, 1 - ((-1.3 + 2.6 * i / seg) / 1.3) ** 2)))) for i in range(seg + 1)])
        for i in range(seg):
            bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
        bm.faces.new(list(reversed(rows[0])))
        bm.faces.new(rows[1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        add(bm, PAINT, None, smooth=True)
        for s in (1, -1):
            lining(tx - tl / 2 + 0.15, tx + tl / 2 - 0.15, D + 0.4, TT - 0.15, s * 1.303, 0.12)
            # rivet lines on the tank
            for zz in (D + 0.3, TT - 0.05):
                for i in range(int(tl / 0.25) + 1):
                    rivet(tx - tl / 2 + 0.05 + i * 0.25, s * 1.31, zz)
        if not front:
            # coal space on top of the rear unit
            for i in range(60):
                xx = tx - tl / 2 + 0.6 + (i * 0.618 % 1) * (tl - 1.2)
                yy = ((i * 0.377) % 1 - 0.5) * 2.0
                bm = bmesh.new()
                bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.14 + (i % 5) * 0.03)
                xform(bm, T(xx, yy, TT + 0.25 + 0.1 * (1 - abs(yy))))
                add(bm, COAL, None)
        else:
            # headlight and number on the front of the tank
            # big headlight on top at the front, number in cream on the tank front
            cyl(0.1, 0.3, F - 0.75, 0, TT + 0.05, PAINT, axis='Z', seg=16)
            cyl(0.3, 0.42, F - 0.7, 0, TT + 0.4, PAINT, seg=28)
            cyl(0.33, 0.06, F - 0.47, 0, TT + 0.4, BRASS, seg=28)
            cyl(0.26, 0.03, F - 0.45, 0, TT + 0.4, mat('lamp', 0xfff2c0, 0.2, 0.0, 0.0, 1.2), seg=28)
            text_mesh('6029', 0.42, F + 0.01, 0, D + 1.35, (math.pi / 2, 0, math.pi / 2), CREAM, 0.008)
        # water filler, ladders, handrails
        cyl(0.28, 0.12, tx, 0, TT + 0.32, PAINT, axis='Z', seg=24)
        for s in (1, -1):
            tube([(tx - tl / 2 + 0.2, s * 1.35, D + 0.6), (tx + tl / 2 - 0.2, s * 1.35, D + 0.6)], 0.02, STEEL, sides=6)
        # cylinders at the outer end
        cyl_x = d * (UL / 2 - 1.9)
        outside_cylinders(cyl_x, D / 2 + 0.1, PAINT, d)
        # pony truck frames, brake blocks, sandboxes
        for x in xs:
            for s in (1, -1):
                box(0.12, 0.12, 0.55, x + D / 2 + 0.08, s * WZ, D * 0.47, mat('brake', 0x3a332c, 0.9), bevel=0.01)
        for s in (1, -1):
            box(1.2, 0.1, 0.25, 4.3 if front else -4.5, s * (WZ + 0.15), 0.6, FRAME)
        # buffer beam at the outer end; pivot plate at the inner end
        buffers_and_hook(d * UL / 2, d, 1.05)
        cyl(0.75, 0.12, -d * (UL / 2 - 0.8), 0, D + 0.22, FRAME, axis='Z', seg=24)
    engine_unit(True, 'V0')
    # ---- boiler unit (V1) ----
    group('V1')
    BL = 12.6
    BY, R = 3.05, 1.12
    OV = 1.6
    full = BL + 2 * OV
    box(full, 2.8, 0.1, 0, 0, 1.9, PAINT, bevel=0.01)
    for s in (1, -1):
        box(full, 0.05, 0.26, 0, s * 1.4, 1.76, PAINT, bevel=0.01)
        box(full - 0.4, 0.01, 0.04, 0, s * 1.43, 1.76, LINE)
        box(full - 0.6, 0.14, 0.55, 0, s * 0.85, 1.55, FRAME, bevel=0.02)
        tube([(-BL / 2 + 3.0, s * 1.32, 2.85), (BL / 2 - 0.4, s * 1.32, 2.85)], 0.02, STEEL, sides=6)
    # boiler, bands, smokebox, chimney, dome, safety valves
    SBX = BL / 2 - 0.75
    cyl(R, BL - 4.8, (SBX - 0.7 + (-BL / 2 + 3.0)) / 2, 0, BY, PAINT, seg=48)
    for x in [-2.0 + i * 1.6 for i in range(5)]:
        cyl(R + 0.012, 0.06, x, 0, BY, PAINT, seg=48)
    cyl(R * 1.04, 1.5, SBX, 0, BY, FRAME, seg=48)
    sphere(R * 0.9, SBX + 0.75, 0, BY, FRAME, seg=36, rings=12, scale=(0.15, 1, 1))
    cyl(0.07, 0.2, SBX + 0.9, 0, BY, STEEL, seg=12)
    box(1.2, 1.4, BY - 1.9, SBX, 0, (BY + 1.9) / 2, FRAME, bevel=0.02)
    lathe([(0.48, -0.1), (0.38, 0.0), (0.33, 0.1), (0.32, 0.35), (0.36, 0.42), (0.28, 0.42), (0.27, 0.3)], SBX, 0, BY + R - 0.02, FRAME, seg=28, close_top=False)
    prof = [(0.6, -0.05), (0.5, 0.02), (0.45, 0.15)]
    for i in range(1, 7):
        a = i / 6 * math.pi / 2
        prof.append((0.45 * math.cos(a) + 0.001, 0.15 + 0.3 * math.sin(a)))
    lathe(prof, 0.5, 0, BY + R - 0.05, PAINT, seg=28)
    for yy in (0.15, -0.15):
        lathe([(0.1, 0), (0.08, 0.05), (0.07, 0.25), (0.09, 0.28), (0.001, 0.3)], -2.6, yy, BY + R - 0.02, BRASS, seg=14)
    lathe([(0.05, 0), (0.08, 0.1), (0.08, 0.35), (0.001, 0.42)], -3.0, -0.4, BY + R, BRASS, seg=14)
    # boiler handrails and nameplate
    for s in (1, -1):
        tube([(-BL / 2 + 3.2, s * (R + 0.12), BY + 0.5), (SBX - 0.6, s * (R + 0.12), BY + 0.5)], 0.02, STEEL, sides=6)
        box(2.8, 0.03, 0.34, 1.0, s * (R + 0.04), BY - R + 0.1, BRASS, bevel=0.02)
    text_mesh('CITY OF CANBERRA', 0.2, 1.0, -(R + 0.07), BY - R + 0.1, SIDE_R, FRAME, 0.008)
    text_mesh('CITY OF CANBERRA', 0.2, 1.0, R + 0.07, BY - R + 0.1, SIDE_L, FRAME, 0.008)
    # firebox between the frames
    box(2.2, 2.2, 1.9, -BL / 2 + 3.9, 0, BY + 0.1, PAINT, bevel=0.06)
    # cab: side windows, curved roof, number plate, lining
    CX, CL, CT = -BL / 2 + 1.5, 2.6, 4.35
    for s in (1, -1):
        box(CL, 0.06, CT - 1.9, CX, s * 1.45, (CT + 1.9) / 2, PAINT, bevel=0.03)
        box(1.0, 0.02, 0.8, CX + 0.3, s * 1.485, CT - 0.8, GLASS)
        lining(CX - CL / 2 + 0.12, CX + CL / 2 - 0.12, 2.0, CT - 1.15, s * 1.483, 0.08)
        box(1.0, 0.03, 0.38, CX, s * 1.49, 2.55, BRASS, bevel=0.02)
    text_mesh('6029', 0.28, CX, -1.51, 2.55, SIDE_R, FRAME, 0.01)
    text_mesh('6029', 0.28, CX, 1.51, 2.55, SIDE_L, FRAME, 0.01)
    box(0.08, 2.95, CT - 1.9, CX + CL / 2, 0, (CT + 1.9) / 2, PAINT, bevel=0.02)
    box(0.08, 2.95, 1.0, CX - CL / 2, 0, 2.4, PAINT, bevel=0.02)
    for s in (1, -1):
        cyl(0.24, 0.03, CX + CL / 2 + 0.04, s * 0.85, CT - 0.6, GLASS, seg=24)
    bm = bmesh.new()
    seg = 18
    rows = []
    for xx in (CX - CL / 2 - 0.25, CX + CL / 2 + 0.1):
        rows.append([bm.verts.new((xx, -1.53 + 3.06 * i / seg, CT + 0.22 * (1 - ((-1.53 + 3.06 * i / seg) / 1.53) ** 2))) for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    r = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
    bmesh.ops.translate(bm, verts=[e for e in r['geom'] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, -0.05))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(bm, PAINT, None, smooth=True)
    box(0.06, 1.9, 1.5, CX + CL / 2 - 0.12, 0, 2.9, DARKSTEEL)
    box(0.03, 0.4, 0.04, CX + CL / 2 - 0.16, 0, 2.4, mat('fire', 0xff7a1a, 0.5, 0.0, 0.0, 3.0))
    # pivot castings and steam pipes to each unit
    for d in (1, -1):
        cyl(0.6, 0.27, d * (BL / 2 + OV - 0.8), 0, 1.72, FRAME, axis='Z', seg=24)
        cyl(0.18, 0.35, d * (BL / 2 + OV - 0.8), 0, 1.64, STEEL, axis='Z', seg=12)
        tube([(d * (BL / 2 - 0.6), -0.55, BY - 0.6), (d * (BL / 2 + 0.4), -0.55, 2.05), (d * (BL / 2 + OV), -0.55, 2.0)], 0.08, FRAME, sides=8)
    engine_unit(False, 'V2')
    join_groups(['V0', 'V1', 'V2'])

export(OUT)
