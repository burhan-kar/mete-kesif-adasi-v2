"""Hayvan karakterleri için ortak Blender kalıbı (Pofi ile aynı stil).

Her hayvan, Karakter sınıfıyla parça parça kurulur; animasyonlar parça adlarından üretilir:
  body, belly, head, arm_l/r (+paw), foot_l/r, ear_l/r, tail, eye_/pupil_/shine_, mouth, tongue, smile
Baştaki her şey 'neck' boşluğuna bağlanır, böylece baş tek parça gibi döner.

Kurallar: önce -Y'ye bakar, Z yukarı, 1 birim ≈ gövde yarıçapı. Ölçekler ağa işlenir.
Klipler: idle (nefes, göz kırpma, kulak/kuyruk), happy (sevinç zıplaması), talk (konuşma/hayvan sesi).
Mürekkep konturu oyun ekler (src/core/creatures3d.js).
"""
import bpy, math, os, subprocess
from mathutils import Matrix, Vector

D, C = bpy.data, bpy.context
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
INK = "#3B2C5A"


def renk(h):
    """#RRGGBB → lineer RGBA"""
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in v) + (1,)


class Karakter:
    def __init__(self, ad, bas_merkez, bas_yaricap):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        C.scene.render.fps = 24
        self.ad = ad
        self.parts = {}
        self.mats = {}
        self.HC, self.HR = Vector(bas_merkez), Vector(bas_yaricap)
        self.neck_z = bas_merkez[2] - bas_yaricap[2] * 0.75

    # ---------- malzeme ve temel şekiller ----------
    def mat(self, hexcode, rough=0.65):
        key = (hexcode, rough)
        if key not in self.mats:
            m = D.materials.new(f"m{len(self.mats)}"); m.use_nodes = True
            b = m.node_tree.nodes["Principled BSDF"]
            b.inputs["Base Color"].default_value = renk(hexcode)
            b.inputs["Roughness"].default_value = rough
            b.inputs["Metallic"].default_value = 0.0
            self.mats[key] = m
        return self.mats[key]

    def _add(self, name, o, color, rough=0.65):
        o.name = o.data.name = name
        o.data.materials.clear(); o.data.materials.append(self.mat(color, rough))
        o.data.shade_smooth()
        self.parts[name] = o
        return o

    def ball(self, name, r, loc, scale, color, seg=20, ring=12, shift=(0, 0, 0), rot=(0, 0, 0), rough=0.65):
        """Ölçek ve kayma ağa işlenir: dönme noktası loc'ta kalır."""
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(0, 0, 0), segments=seg, ring_count=ring)
        o = C.object
        o.data.transform(Matrix.Translation(shift) @ Matrix.Diagonal((*scale, 1)))
        o.location = loc; o.rotation_euler = rot
        return self._add(name, o, color, rough)

    def cone(self, name, r, depth, loc, rot, color, flat=0.62, tip=0.16):
        """Tabanı loc'ta, ucu yukarı; dönme noktası taban."""
        bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=r, radius2=r * tip, depth=depth, location=(0, 0, 0))
        o = C.object
        o.data.transform(Matrix.Diagonal((1, flat, 1, 1)) @ Matrix.Translation((0, 0, depth / 2)))
        o.location = loc; o.rotation_euler = rot
        bev = o.modifiers.new("yumusak", "BEVEL"); bev.width = r * 0.18; bev.segments = 3
        C.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier="yumusak")
        return self._add(name, o, color)

    def tube(self, name, pts, w, color, origin=None, taper=0.0):
        """Yuvarlak uçlu çizgi; dönme noktası origin (verilmezse ilk nokta)."""
        origin = Vector(origin if origin is not None else pts[0])
        cu = D.curves.new(name, "CURVE"); cu.dimensions = "3D"
        cu.bevel_depth = w; cu.bevel_resolution = 3; cu.resolution_u = 6; cu.use_fill_caps = True
        sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
        for i, (p, q) in enumerate(zip(sp.bezier_points, pts)):
            p.co = Vector(q) - origin; p.handle_left_type = p.handle_right_type = "AUTO"
            p.radius = 1.0 - taper * i / max(1, len(pts) - 1)
        o = D.objects.new(name, cu); C.scene.collection.objects.link(o)
        C.view_layer.update()
        me = D.meshes.new_from_object(o.evaluated_get(C.evaluated_depsgraph_get()))
        n = D.objects.new(name, me); D.objects.remove(o); C.scene.collection.objects.link(n)
        n.location = origin
        return self._add(name, n, color)

    def child(self, name, parent, loc):
        """Parçayı başka bir parçaya bağlar (yerel konum)."""
        o = self.parts[name]; o.parent = self.parts[parent]; o.location = loc; o.rotation_euler = (0, 0, 0)

    # ---------- baş yüzeyi ----------
    def face(self, x, z, lift=0.0):
        """Baş yüzeyinde (x, z) noktasının ön derinliği; lift>0 dışarı taşır."""
        HC, HR = self.HC, self.HR
        q = 1 - (x / HR.x) ** 2 - ((z - HC.z) / HR.z) ** 2
        return HC.y - HR.y * math.sqrt(max(0.0, q)) - lift

    # ---------- hazır kalıplar ----------
    def bas(self, color, rough=0.7):
        self.ball("head", 1.0, tuple(self.HC), tuple(self.HR), color, 32, 20, rough=rough)

    def gozler(self, ex, ez, r=0.20, yanak="#FF9AAE", yanak_x=None, yanak_z=None, pupil=0.6, yfn=None):
        """Beyaz göz + iri göz bebeği + parıltı + pembe yanak. yfn: gözün oturduğu yüzey (varsayılan baş)."""
        f = yfn or self.face
        for sx, s in ((-1, "l"), (1, "r")):
            x = ex * sx
            self.ball(f"eye_{s}", r, (x, f(x, ez, -0.05), ez), (0.92, 0.5, 1.12), "#FFFFFF", 20, 12, rough=.35)
            self.ball(f"pupil_{s}", r * pupil, (x * 0.96, f(x, ez, 0.035), ez - r * 0.1), (1, 0.6, 1.2), INK, 16, 10, rough=.4)
            self.ball(f"shine_{s}", r * 0.23, (x * 0.96 + r * 0.22, f(x, ez, 0.10), ez + r * 0.3), (1, .8, 1), "#FFFFFF", 10, 6, rough=.3)
            if yanak:
                yx = (yanak_x or ex + 0.27) * sx
                yz = yanak_z or ez - 0.32
                self.ball(f"cheek_{s}", 0.14, (yx, self.face(yx, yz, -0.02), yz), (1, 0.35, 0.6), yanak, 14, 8)

    def agiz(self, z, genis=0.17, lift=0.06, x0=0.0, y=None):
        """Gülümseme çizgisi + konuşurken açılan ağız ve dil (dinlenmede gizli)."""
        fy = (lambda x, zz, l: y if y is not None else self.face(x, zz, l))
        pts = [(x0 + x, fy(x, z + dz, lift), z + dz) for x, dz in ((-genis, .03), (-genis / 2, -.025), (0, .03), (genis / 2, -.025), (genis, .03))] \
            if genis < 0.2 else [(x0 + x, fy(x, z + dz, lift), z + dz) for x, dz in ((-genis, .05), (-genis / 2, -.02), (0, -.04), (genis / 2, -.02), (genis, .05))]
        self.tube("smile", pts, .024, INK, (x0, fy(0, z, lift), z))
        self.ball("mouth", 0.13, (x0, fy(0, z, lift - 0.03), z), (1.0, 0.4, 0.9), "#8E2C48", 16, 10)
        self.ball("tongue", 0.08, (x0, fy(0, z - 0.04, lift + 0.01), z - 0.04), (1.0, 0.35, 0.6), "#FF6F91", 12, 8)
        for n in ("mouth", "tongue"):
            self.parts[n].scale = (.01, .01, .01)

    def govde(self, color, belly="#FFF1DC", z=0.78, r=0.75, kol=None, ayak=None, pati=None):
        """Tombul gövde, karın, omuzdan dönen kollar, ayaklar."""
        self.ball("body", r, (0, 0, z), (1.0, 0.88, 1.02), color, 28, 16)
        if belly:
            self.ball("belly", r * 0.61, (0, -r * 0.75, z - 0.12), (1.0, 0.32, 0.82), belly, 22, 12)
        for sx, s in ((-1, "l"), (1, "r")):
            self.ball(f"arm_{s}", 0.19, (0.50 * sx, -0.42, z + 0.12), (0.85, 0.85, 1.35), kol or color, 16, 10, (0, 0, -0.20))
            if pati:
                self.ball(f"paw_{s}", 0.15, (0, 0, 0), (1, 0.9, 0.75), pati, 14, 8)
                self.child(f"paw_{s}", f"arm_{s}", (0, -0.05, -0.28))
            self.ball(f"foot_{s}", 0.25, (0.34 * sx, -0.30, 0.11), (1.0, 1.3, 0.5), ayak or color, 16, 10)

    # ---------- düzen, animasyon, dışa aktarma ----------
    BAS_PARCALARI = ("head", "muzzle", "snout", "nose", "nostril", "mouth", "tongue", "smile", "stripe", "eye_", "pupil", "shine",
                     "cheek", "whisker", "ear", "brow", "horn", "mane", "tuft", "trunk", "beak", "patch_eye", "teeth", "face",
                     "wool_top", "spot_head")

    def kur(self):
        """Hiyerarşi: Kök → (gövde parçaları, boyun → baş parçaları)."""
        self.neck = D.objects.new("neck", None); self.neck.location = (0, 0, self.neck_z)
        C.scene.collection.objects.link(self.neck)
        self.root = D.objects.new(self.ad.capitalize(), None); C.scene.collection.objects.link(self.root)
        C.view_layer.update()
        self.neck.parent = self.root
        for name, o in self.parts.items():
            if o.parent: continue
            world = o.matrix_world.copy()
            o.parent = self.neck if name.startswith(self.BAS_PARCALARI) else self.root
            o.matrix_world = world
        C.view_layer.update()
        self.ANIM = [self.root, self.neck, *self.parts.values()]
        self.REST = {o: (o.location.copy(), o.rotation_euler.copy(), o.scale.copy()) for o in self.ANIM}
        self.CLIPS = {}

    def clip(self, name, end, tracks):
        """tracks: {nesne: {özellik: [(kare, (x,y,z)), ...]}} — her klip ayrı NLA izi."""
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
            o.location, o.rotation_euler, o.scale = (v.copy() for v in self.REST[o])
        self.CLIPS[name] = end

    def rot(self, o, *k):
        r = self.REST[o][1]
        return [(f, (r.x + a, r.y + b, r.z + c)) for f, a, b, c in k]

    def standart_klipler(self, kulak="seğir", kuyruk="salla", ekstra_idle=None, ekstra_happy=None, ekstra_talk=None):
        """Parça adlarına göre idle / happy / talk kliplerini üretir.
        kulak: 'seğir' (dik kulak) | 'sark' (sarkık kulak, pervane gibi sallanır) | None
        """
        P, N = self.parts, self.neck
        sq = lambda *k: [(f, (x, x, z)) for f, x, z in k]
        one = lambda *k: [(f, (s, s, s)) for f, s in k]
        nz = self.neck_z
        has = lambda n: n in P
        blink = [(1, (1, 1, 1)), (60, (1, 1, 1)), (63, (1.05, 1, .07)), (65, (1.05, 1, .07)), (69, (1, 1, 1)), (96, (1, 1, 1))]
        side = lambda s: 1 if s == "r" else -1

        def arm(s, *k):
            r = self.REST[P[f"arm_{s}"]][1]
            return [(f, (r.x, r.y - a * side(s), r.z)) for f, a in k]

        # 1) idle
        t = {
            P["body"]: {"scale": sq((1, 1, 1), (24, 1.03, .97), (48, 1, 1), (72, 1.03, .97), (96, 1, 1))},
            N: {"location": [(f, (0, 0, nz + d)) for f, d in ((1, 0), (24, -.015), (48, 0), (72, -.015), (96, 0))],
                "rotation_euler": self.rot(N, (1, 0, 0, 0), (30, 0, .05, 0), (70, 0, -.05, 0), (96, 0, 0, 0))},
            **{P[f"{n}_{s}"]: {"scale": blink} for n in ("eye", "pupil", "shine") for s in "lr" if has(f"{n}_{s}")},
        }
        if has("tail") and kuyruk:
            t[P["tail"]] = {"rotation_euler": self.rot(P["tail"], (1, 0, 0, 0), (24, 0, -.22, .12), (48, 0, 0, 0), (72, 0, .22, -.12), (96, 0, 0, 0))}
        if has("ear_r") and kulak == "seğir":
            t[P["ear_r"]] = {"rotation_euler": self.rot(P["ear_r"], (1, 0, 0, 0), (40, 0, 0, 0), (43, -.25, .15, 0), (47, 0, 0, 0), (96, 0, 0, 0))}
        if has("ear_r") and kulak == "sark":
            for s in "lr":
                t[P[f"ear_{s}"]] = {"rotation_euler": self.rot(P[f"ear_{s}"], (1, 0, 0, 0), (36, 0, .12 * side(s), 0), (72, 0, -.05 * side(s), 0), (96, 0, 0, 0))}
        if ekstra_idle: t.update(ekstra_idle(self))
        self.clip("idle", 96, t)

        # 2) happy
        root = self.root
        t = {
            root: {"location": [(f, (0, 0, z)) for f, z in ((1, 0), (6, 0), (15, .9), (19, .95), (28, 0), (36, 0))]},
            P["body"]: {"scale": sq((1, 1, 1), (6, 1.10, .86), (12, .93, 1.10), (19, .97, 1.04), (28, 1.10, .86), (32, .98, 1.03), (36, 1, 1))},
            N: {"rotation_euler": self.rot(N, (1, 0, 0, 0), (6, .12, 0, 0), (15, -.18, 0, 0), (28, .08, 0, 0), (36, 0, 0, 0))},
        }
        for s in "lr":
            if has(f"arm_{s}"):
                t[P[f"arm_{s}"]] = {"rotation_euler": arm(s, (1, 0), (6, -.1), (14, 2.2), (20, 2.0), (28, .25), (36, 0))}
            if has(f"ear_{s}"):
                amp = .5 if kulak == "sark" else .15
                t[P[f"ear_{s}"]] = {"rotation_euler": self.rot(P[f"ear_{s}"], (1, 0, 0, 0), (12, 0, -amp * side(s), 0), (24, 0, amp * .7 * side(s), 0), (36, 0, 0, 0))}
        if has("tail") and kuyruk:
            t[P["tail"]] = {"rotation_euler": self.rot(P["tail"], (1, 0, 0, 0), (12, -.35, 0, 0), (22, -.45, .25, 0), (30, -.2, -.2, 0), (36, 0, 0, 0))}
        if ekstra_happy: t.update(ekstra_happy(self))
        self.clip("happy", 36, t)

        # 3) talk
        seq = ((1, .2), (5, 1.0), (10, 1.15), (15, .9), (20, .5), (24, .95), (29, .4), (36, .2))
        t = {
            N: {"rotation_euler": self.rot(N, (1, 0, 0, 0), (8, -.16, 0, .06), (22, -.12, 0, -.06), (36, 0, 0, 0))},
            P["smile"]: {"scale": one((1, .01), (36, .01))},
            P["mouth"]: {"scale": [(f, (.8 + k * .3, 1, k)) for f, k in seq]},
            P["tongue"]: {"scale": [(f, (.8 + k * .3, 1, max(.25, k * .85))) for f, k in seq]},
        }
        if has("tail") and kuyruk:
            t[P["tail"]] = {"rotation_euler": self.rot(P["tail"], (1, 0, 0, 0), (18, 0, .18, 0), (36, 0, 0, 0))}
        if ekstra_talk: t.update(ekstra_talk(self))
        self.clip("talk", 36, t)

    def disa_aktar(self, kontrol=None):
        out = os.path.join(ROOT, "models", f"{self.ad}.glb")
        C.scene.frame_start, C.scene.frame_end = 1, 96
        C.scene.frame_set(1)
        bpy.ops.object.select_all(action="SELECT")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_animations=True, export_animation_mode="NLA_TRACKS",
                                  export_apply=True, export_yup=True, export_optimize_animation_size=False)
        tris = 0
        for o in self.parts.values():
            o.data.calc_loop_triangles(); tris += len(o.data.loop_triangles)
        print(f"HAYVAN={self.ad} KLIPLER={self.CLIPS} UCGEN={tris} GLB={os.path.getsize(out) // 1024} KB")
        if kontrol:
            self.kontrol(kontrol)

    def kontrol(self, png):
        """Her klipten kareler render eder ve ffmpeg ile tek görselde birleştirir."""
        sc = C.scene
        engines = {e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items}
        sc.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engines else "BLENDER_EEVEE"
        sc.render.resolution_x = sc.render.resolution_y = 320
        sc.view_settings.view_transform = "Standard"
        sc.world = D.worlds.new("w"); sc.world.use_nodes = True
        bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.55, .75, .95, 1); bg.inputs[1].default_value = .9
        sun = D.objects.new("gunes", D.lights.new("gunes", "SUN")); sun.data.energy = 3.0; sun.rotation_euler = (.75, .25, .35)
        sc.collection.objects.link(sun)
        cam = D.objects.new("kamera", D.cameras.new("kamera")); cam.data.lens = 50
        cam.location = (2.8, -8.2, 2.5); cam.rotation_euler = (1.43, 0, 0.33)
        sc.collection.objects.link(cam); sc.camera = cam
        shots = [("idle", 1), ("idle", 64), ("happy", 6), ("happy", 15), ("happy", 28), ("talk", 10)]
        tmp = f"/tmp/{self.ad}_kare"; os.makedirs(tmp, exist_ok=True)
        for i, (name, f) in enumerate(shots):
            for o in self.ANIM:
                tracks = o.animation_data.nla_tracks if o.animation_data else []
                for t in tracks: t.mute = t.name != name
                if not any(t.name == name for t in tracks):
                    o.location, o.rotation_euler, o.scale = (v.copy() for v in self.REST[o])
            sc.frame_set(f)
            sc.render.filepath = f"{tmp}/{i:02d}.png"
            bpy.ops.render.render(write_still=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{tmp}/%02d.png", "-vf", "tile=3x2", png], check=True)
        print("kontrol:", png)
