"""Pofi'nin oyun içi 3D modeli: low-poly, dört animasyonlu, GLB olarak dışa aktarılır.

    python3 tools/3d/pofi.py                 # models/pofi.glb
    python3 tools/3d/pofi.py kontrol.png     # ayrıca her klipten kareler içeren kontrol görseli

Kurallar: önce -Y'ye bakar, 1 birim = gövde yarıçapı. Ölçekler ağa işlenir (nesne ölçeği 1),
kollar omuzdan döner. Mürekkep kontur burada yok: oyunda src/island/pofi3d.js ekler.
"""
import bpy, math, os, sys
from mathutils import Matrix, Vector
D, C = bpy.data, bpy.context
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "models", "pofi.glb"))
bpy.ops.wm.read_factory_settings(use_empty=True)
C.scene.render.fps = 24


def renk(h):
    """#RRGGBB → lineer RGBA"""
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in v) + (1,)


def mat(name, hexcode, rough):
    m = D.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = renk(hexcode)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = 0.0
    return m


M = {k: mat(k, h, r) for k, h, r in (
    ("coral", "#FF7A5C", .62), ("peach", "#FFC2A8", .7), ("green", "#5BBA6F", .6), ("lime", "#7ACB5A", .6),
    ("white", "#FFFFFF", .35), ("ink", "#3B2C5A", .4), ("pink", "#FF8FA3", .7), ("agiz", "#8E2C48", .6), ("dil", "#FF6F91", .6))}
parts = {}


def add(name, o, m):
    o.name = o.data.name = name
    o.data.materials.clear(); o.data.materials.append(M[m])
    o.data.shade_smooth()
    parts[name] = o
    return o


def ball(name, r, loc, scale, m, seg=20, ring=12, shift=(0, 0, 0)):
    """Ölçeği ve kaymayı ağa işler: nesnenin merkezi (dönme noktası) loc'ta kalır."""
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(0, 0, 0), segments=seg, ring_count=ring)
    o = C.object
    o.data.transform(Matrix.Translation(shift) @ Matrix.Diagonal((*scale, 1)))
    o.location = loc
    return add(name, o, m)


def tube(name, pts, w, m, origin):
    """Yumuşak, yuvarlak uçlu çizgi (kaş, gülümseme, filiz sapı)"""
    cu = D.curves.new(name, "CURVE"); cu.dimensions = "3D"
    cu.bevel_depth = w; cu.bevel_resolution = 3; cu.resolution_u = 5; cu.use_fill_caps = True
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
    for p, q in zip(sp.bezier_points, pts):
        p.co = Vector(q) - Vector(origin); p.handle_left_type = p.handle_right_type = "AUTO"
    o = D.objects.new(name, cu); C.scene.collection.objects.link(o)
    C.view_layer.update()
    me = D.meshes.new_from_object(o.evaluated_get(C.evaluated_depsgraph_get()))
    n = D.objects.new(name, me); D.objects.remove(o); C.scene.collection.objects.link(n)
    n.location = origin
    return add(name, n, m)


def skin(x, z, lift=0.0):
    """Gövde yüzeyinde (x, z) noktasının ön taraftaki derinliği"""
    return -0.92 * math.sqrt(max(0, 1 - x * x - ((z - 1.0) / 1.05) ** 2)) - lift


ball("body", 1.0, (0, 0, 1.0), (1.0, 0.92, 1.05), "coral", 32, 20)
ball("belly", 0.58, (0, -0.66, 0.56), (1.0, 0.30, 0.66), "peach", 24, 14)
tube("smile", [(x, skin(x, 0.80 - 0.10 * (1 - (x / .21) ** 2), .045), 0.80 - 0.10 * (1 - (x / .21) ** 2)) for x in (-.21, -.11, 0, .11, .21)], .032, "ink", (0, -.93, .74))
ball("mouth", 0.18, (0, -0.915, 0.73), (1.0, 0.34, 0.86), "agiz", 20, 12)
ball("tongue", 0.11, (0, -0.965, 0.665), (1.0, 0.30, 0.55), "dil", 14, 8)
for sx, s in ((-1, "l"), (1, "r")):
    ball(f"eye_{s}", 0.29, (0.33 * sx, -0.80, 1.27), (0.98, 0.55, 1.12), "white", 22, 14)
    ball(f"pupil_{s}", 0.155, (0.315 * sx, -0.935, 1.25), (1, 0.62, 1.18), "ink", 16, 10)
    ball(f"shine_{s}", 0.056, (0.315 * sx + 0.06, -1.018, 1.345), (1, 0.8, 1), "white", 10, 6)
    ball(f"cheek_{s}", 0.17, (0.71 * sx, -0.655, 0.93), (1, 0.35, 0.62), "pink", 14, 8)
    tube(f"brow_{s}", [((.17 + k * .19) * sx, skin((.17 + k * .19) * sx, z, .03), z) for k, z in ((0, 1.665), (1, 1.705), (2, 1.615))], .034, "ink", (.36 * sx, -.62, 1.67))
    # kol: omuzdan döner; ağ, omuzdan aşağı sarkar
    ball(f"arm_{s}", 0.25, (0.86 * sx, -0.10, 1.03), (0.74, 0.74, 1.28), "coral", 18, 12, (0, 0, -0.245))
    ball(f"foot_{s}", 0.34, (0.42 * sx, -0.22, 0.12), (1.0, 1.25, 0.45), "coral", 18, 10)
tube("stem", [(0, 0, 1.96), (-.012, 0, 2.18), (.045, 0, 2.40)], .046, "ink", (0, 0, 2.0))
for sx, s, rot, k, m in ((-1, "l", 0.62, 1.0, "lime"), (1, "r", -0.62, 1.05, "green")):
    # yaprak: sapa bağlandığı uçtan döner
    ball(f"leaf_{s}", 0.34, (0.035, 0, 2.33 if s == "l" else 2.37), (k, 0.22, k * 0.50), m, 16, 10, (0.30 * k * sx, 0, 0))
    parts[f"leaf_{s}"].rotation_euler = (0, rot, 0.18 * sx)
REST = 0.5                                   # kolların dinlenme açısı (dışa doğru)
for sx, s in ((-1, "l"), (1, "r")):
    parts[f"arm_{s}"].rotation_euler = (0, -REST * sx, 0)
for n in ("mouth", "tongue"):
    parts[n].scale = (.01, .01, .01)         # ağız yalnızca konuşurken açılır

root = D.objects.new("Pofi", None); C.scene.collection.objects.link(root)
C.view_layer.update()
for o in parts.values():
    o.parent = root

# ---------- animasyonlar (24 kare/sn; her klip ayrı bir NLA izi) ----------
REST_POSE = {o: (o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in [root, *parts.values()]}


def clip(name, end, tracks):
    """tracks: {nesne: {özellik: [(kare, (x,y,z)), ...]}}"""
    for o, props in tracks.items():
        o.animation_data_create()
        o.animation_data.action = D.actions.new(f"{name}_{o.name}")
        for prop, keys in props.items():
            assert keys[0][0] == 1 and keys[-1][0] == end, (name, o.name, prop)
            for f, v in keys:
                setattr(o, prop, v); o.keyframe_insert(prop, frame=f)
        t = o.animation_data.nla_tracks.new(); t.name = name
        t.strips.new(name, 1, o.animation_data.action)
        o.animation_data.action = None
        o.location, o.rotation_euler, o.scale = (v.copy() for v in REST_POSE[o])
    CLIPS[name] = end


CLIPS = {}
P = parts
one = lambda *k: [(f, (s, s, s)) for f, s in k]
sq = lambda *k: [(f, (x, x, z)) for f, x, z in k]                   # ez-uza
yaw = lambda o, *k: [(f, (REST_POSE[o][1].x, a, REST_POSE[o][1].z)) for f, a in k]
rise = lambda *k: [(f, (0, 0, z)) for f, z in k]
arm = lambda s, *k: yaw(P[f"arm_{s}"], *[(f, -a * (1 if s == "r" else -1)) for f, a in k])

# 1) idle: nefes, yaprak salınımı, göz kırpma
blink = lambda: [(1, (1, 1, 1)), (68, (1, 1, 1)), (71, (1.04, 1, .06)), (73, (1.04, 1, .06)), (77, (1, 1, 1)), (96, (1, 1, 1))]
clip("idle", 96, {
    P["body"]: {"scale": sq((1, 1, 1), (24, 1.025, .97), (48, 1, 1), (72, 1.025, .97), (96, 1, 1))},
    root: {"location": rise((1, 0), (24, .02), (48, 0), (72, .02), (96, 0))},
    P["leaf_l"]: {"rotation_euler": yaw(P["leaf_l"], (1, .62), (32, .50), (64, .72), (96, .62))},
    P["leaf_r"]: {"rotation_euler": yaw(P["leaf_r"], (1, -.62), (32, -.72), (64, -.50), (96, -.62))},
    P["arm_l"]: {"rotation_euler": arm("l", (1, REST), (24, REST + .1), (48, REST), (72, REST + .1), (96, REST))},
    P["arm_r"]: {"rotation_euler": arm("r", (1, REST), (24, REST + .1), (48, REST), (72, REST + .1), (96, REST))},
    **{P[f"{n}_{s}"]: {"scale": blink()} for n in ("eye", "pupil", "shine") for s in "lr"}})

# 2) wave: kol omuzdan kalkar ve sallanır, gövde öbür yana hafif eğilir
clip("wave", 48, {
    P["arm_r"]: {"rotation_euler": arm("r", (1, REST), (8, 2.65), (14, 2.05), (20, 2.65), (26, 2.05), (32, 2.65), (38, 2.2), (48, REST))},
    P["arm_l"]: {"rotation_euler": arm("l", (1, REST), (10, REST + .25), (38, REST + .25), (48, REST))},
    root: {"rotation_euler": [(1, (0, 0, 0)), (9, (0, -.10, 0)), (36, (0, -.10, 0)), (48, (0, 0, 0))],
           "location": rise((1, 0), (9, .05), (14, 0), (20, .05), (26, 0), (32, .05), (48, 0))},
    P["body"]: {"scale": sq((1, 1, 1), (8, .98, 1.03), (14, 1.02, .98), (20, .98, 1.03), (26, 1.02, .98), (32, .98, 1.03), (48, 1, 1))}})

# 3) jump: çömelme, sıçrama, iniş
clip("jump", 36, {
    root: {"location": rise((1, 0), (6, 0), (15, 1.15), (19, 1.2), (28, 0), (36, 0))},
    P["body"]: {"scale": sq((1, 1, 1), (6, 1.10, .86), (12, .92, 1.12), (19, .97, 1.05), (28, 1.12, .84), (32, .98, 1.03), (36, 1, 1))},
    P["arm_l"]: {"rotation_euler": arm("l", (1, REST), (6, .2), (14, 2.5), (20, 2.3), (28, .7), (36, REST))},
    P["arm_r"]: {"rotation_euler": arm("r", (1, REST), (6, .2), (14, 2.5), (20, 2.3), (28, .7), (36, REST))},
    P["leaf_l"]: {"rotation_euler": yaw(P["leaf_l"], (1, .62), (12, -.15), (22, 1.0), (30, .3), (36, .62))},
    P["leaf_r"]: {"rotation_euler": yaw(P["leaf_r"], (1, -.62), (12, .15), (22, -1.0), (30, -.3), (36, -.62))}})

# 4) talk: gülümseme çizgisi yerini açılıp kapanan ağza bırakır
seq = ((1, .35), (4, 1.0), (7, .5), (10, 1.12), (14, .4), (17, .9), (20, .6), (24, 1.1), (28, .45), (32, .95), (36, .35))
clip("talk", 36, {
    P["smile"]: {"scale": one((1, .01), (36, .01))},
    P["mouth"]: {"scale": [(f, (.75 + k * .25, 1, k)) for f, k in seq]},
    P["tongue"]: {"scale": [(f, (.75 + k * .25, 1, max(.25, k * .9))) for f, k in seq]}})

# ---------- dışa aktar ----------
C.scene.frame_start, C.scene.frame_end = 1, 96
C.scene.frame_set(1)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_animations=True, export_animation_mode="NLA_TRACKS",
                          export_apply=True, export_yup=True, export_optimize_animation_size=False)
tris = 0
for o in parts.values():
    o.data.calc_loop_triangles(); tris += len(o.data.loop_triangles)
print(f"KLIPLER={CLIPS}  UCGEN={tris}  GLB={os.path.getsize(OUT) // 1024} KB")

# ---------- kontrol görseli: her klipten kareler ----------
if len(sys.argv) > 1:
    sc = C.scene
    sc.render.engine = "CYCLES"; sc.cycles.samples = 12; sc.render.resolution_x = sc.render.resolution_y = 300
    sc.view_settings.view_transform = "Standard"
    sc.world = D.worlds.new("w"); sc.world.use_nodes = True
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (.55, .75, .95, 1)
    sun = D.objects.new("gunes", D.lights.new("gunes", "SUN")); sun.data.energy = 2.6; sun.rotation_euler = (.7, .25, .3); sc.collection.objects.link(sun)
    cam = D.objects.new("kamera", D.cameras.new("kamera")); cam.data.lens = 50; cam.location = (0, -9.2, 1.75); cam.rotation_euler = (1.545, 0, 0)
    sc.collection.objects.link(cam); sc.camera = cam
    shots = [("idle", 1), ("idle", 72), ("wave", 8), ("wave", 14), ("wave", 20), ("jump", 6), ("jump", 18), ("jump", 28), ("talk", 4), ("talk", 7), ("talk", 10), ("talk", 14)]
    paths = []
    for i, (name, f) in enumerate(shots):
        for o in [root, *parts.values()]:
            for t in (o.animation_data.nla_tracks if o.animation_data else []):
                t.mute = t.name != name
            if not (o.animation_data and any(t.name == name for t in o.animation_data.nla_tracks)):
                o.location, o.rotation_euler, o.scale = (v.copy() for v in REST_POSE[o])
        sc.frame_set(f)
        paths.append(f"/tmp/pofi_{i:02d}.png"); sc.render.filepath = paths[-1]
        bpy.ops.render.render(write_still=True)
    from PIL import Image
    w = Image.new("RGB", (300 * 6, 300 * 2))
    for i, p in enumerate(paths):
        w.paste(Image.open(p).convert("RGB"), (300 * (i % 6), 300 * (i // 6)))
    w.save(sys.argv[1]); print("kontrol:", sys.argv[1], [f"{n}{f}" for n, f in shots])
