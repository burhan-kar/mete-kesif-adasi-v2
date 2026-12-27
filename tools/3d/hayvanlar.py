"""Hayvanlar oyununun 12 karakteri: ortak.py kalıbıyla, Pofi'nin stilinde.

    blender -b -P tools/3d/hayvanlar.py                        # hepsi → models/<id>.glb
    blender -b -P tools/3d/hayvanlar.py -- kedi fil            # yalnızca bunlar
    blender -b -P tools/3d/hayvanlar.py -- --kontrol /tmp/k    # ayrıca /tmp/k/<id>.png kontrol görselleri

Kimlikler src/core/art.js içindeki ANIMALS ile aynıdır.
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from ortak import Karakter, INK

CREAM = "#FFF1DC"
STD_HEAD = ((0, -0.05, 1.86), (0.95, 0.80, 0.80))


def burun_agiz(k, muz, muz_z=1.60, nose=None, nose_z=1.73, agiz_z=1.50, muz_r=0.30, muz_s=(1.35, 0.55, 0.78), nose_s=(1.35, .7, .85), nose_r=.085):
    """Ağız bölgesi + burun + konuşan ağız (kedi, köpek, ayı, aslan ... için ortak)."""
    k.ball("muzzle", muz_r, (0, k.face(0, muz_z, -0.10), muz_z), muz_s, muz, 22, 12)
    if nose:
        k.ball("nose", nose_r, (0, k.face(0, nose_z, 0.13 + (muz_r - .3)), nose_z), nose_s, nose, 14, 8, rough=.4)
    k.agiz(agiz_z, genis=.16, lift=.10 + (muz_r - .3))


def kulak_kedi(k, renk, ic="#FF9AAE", x=0.55, z=2.42, r=0.33, boy=0.62):
    for sx, s in ((-1, "l"), (1, "r")):
        k.cone(f"ear_{s}", r, boy, (x * sx, -0.02, z), (0, 0.38 * sx, 0), renk)
        k.cone(f"earin_{s}", r * .6, boy * .68, (0, 0, 0), (0, 0, 0), ic, 0.3)
        k.child(f"earin_{s}", f"ear_{s}", (0, -0.10, 0.04))


def kulak_yuvarlak(k, renk, ic, x=0.62, z=2.47, r=0.24):
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"ear_{s}", r, (x * sx, 0.02, z), (1, .55, 1), renk, 16, 10)
        k.ball(f"earin_{s}", r * .58, (0, 0, 0), (1, .3, 1), ic, 12, 8)
        k.child(f"earin_{s}", f"ear_{s}", (0, -r * .42, -0.01))


def yan_kulak(k, renk, ic, x=0.80, z=2.15, r=0.24, scale=(1.5, .45, .75)):
    """Başın yanından dışa uzanan kulak (inek, koyun, maymun); dönme noktası baş yanı."""
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"ear_{s}", r, (x * sx, 0.0, z), scale, renk, 16, 10, shift=(r * 1.2 * sx, 0, 0))
        k.ball(f"earin_{s}", r * .62, (0, 0, 0), (scale[0], .3, scale[2]), ic, 12, 8)
        k.child(f"earin_{s}", f"ear_{s}", (r * 1.25 * sx, -r * .3, 0))


def kuyruk(k, pts, w, renk, uc=None, uc_r=0.11, taper=0.35):
    k.tube("tail", pts, w, renk, taper=taper)
    if uc:
        k.ball("tailtip", uc_r, (0, 0, 0), (1, 1, 1.15), uc, 14, 8)
        o = pts[-1]; b = pts[0]
        k.child("tailtip", "tail", (o[0] - b[0], o[1] - b[1], o[2] - b[2]))


def biyik(k, z=1.62):
    for sx, s in ((-1, "l"), (1, "r")):
        for i, dz in enumerate((0.05, -0.02, -0.09)):
            x0 = 0.30 * sx
            k.tube(f"whisker_{s}{i}", [(x0, k.face(x0, z + dz, 0.02), z + dz),
                                       (x0 + 0.30 * sx, k.face(x0, z + dz, 0.06), z + dz + dz * 0.8),
                                       (x0 + 0.55 * sx, k.face(x0, z + dz, 0.08), z + dz * 2.2)], .012, INK)


# ---------------------------------------------------------------- hayvanlar
def kedi():
    k = Karakter("kedi", *STD_HEAD); F = "#FFA54F"
    k.govde(F, pati=CREAM); k.bas(F)
    burun_agiz(k, CREAM, nose="#FF7A93")
    k.gozler(.37, 1.98, .20, yanak_x=.64, yanak_z=1.66)
    biyik(k)
    kulak_kedi(k, F)
    for i, x in enumerate((-0.17, 0, 0.17)):
        zt = 2.52 if x == 0 else 2.47
        k.tube(f"stripe{i}", [(x * 1.1, k.face(x, zt, -0.035), zt), (x, k.face(x, zt - 0.17, -0.035), zt - 0.17)], .045, "#E9792F")
    kuyruk(k, [(0, .58, .40), (.10, .95, .55), (.30, 1.10, .95), (.30, .98, 1.38), (.12, .92, 1.58)], .11, F, uc=CREAM, uc_r=.10)
    return k, dict()


def kopek():
    k = Karakter("kopek", *STD_HEAD); F, DK = "#EDBB84", "#9A6440"
    k.govde(F, pati=CREAM); k.bas(F)
    k.ball("patch_eye_r", .26, (.37, k.face(.37, 2.0, -0.08), 2.0), (1, .35, 1.05), DK, 18, 10)
    burun_agiz(k, CREAM, muz_r=.34, muz_s=(1.3, .62, .8), nose=INK, nose_r=.11, nose_s=(1.4, .8, .9), nose_z=1.70, agiz_z=1.47)
    k.gozler(.36, 1.98, .20, yanak_x=.63, yanak_z=1.66)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"ear_{s}", .36, (.78 * sx, 0, 2.35), (.55, .35, 1.25), DK, 16, 10, shift=(0, 0, -.40), rot=(0, -.28 * sx, 0))
    kuyruk(k, [(0, .55, .45), (0, .80, .75), (.06, .86, 1.08)], .09, F, uc=CREAM, uc_r=.09, taper=.3)
    return k, dict(kulak="sark")


def inek():
    k = Karakter("inek", *STD_HEAD); W, S, P = "#FFFDF8", "#4B4157", "#FFB8C6"
    k.govde(W, belly=None, ayak=S)
    k.ball("spot_1", .30, (.35, -.53, 1.0), (1, .3, .8), S, 16, 8, rot=(0, .3, 0))
    k.ball("spot_2", .28, (-.42, .45, .9), (1, .3, .85), S, 16, 8, rot=(0, -.4, 0))
    k.bas(W)
    k.ball("spot_head", .30, (-.45, k.face(-.45, 2.18, -0.07), 2.18), (1, .32, .85), S, 16, 8)
    ys = k.face(0, 1.55, -0.07)
    k.ball("snout", .42, (0, ys, 1.55), (1.25, .58, .74), P, 24, 12)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"nostril_{s}", .065, (.16 * sx, ys - .245, 1.60), (1, .5, 1.3), INK, 10, 6)
    k.agiz(1.43, genis=.14, y=ys - .235)
    k.gozler(.38, 2.03, .19, yanak_x=.66, yanak_z=1.76)
    for sx, s in ((-1, "l"), (1, "r")):
        k.cone(f"horn_{s}", .11, .32, (.40 * sx, 0, 2.52), (0, .45 * sx, 0), CREAM, flat=1.0)
    yan_kulak(k, W, P, x=.82, z=2.18)
    kuyruk(k, [(0, .55, .80), (.08, .78, .62), (.16, .88, .30)], .045, W, uc=S, uc_r=.11, taper=0)
    return k, dict(kulak="sark")


def koyun():
    k = Karakter("koyun", (0, -0.05, 1.84), (0.82, 0.70, 0.76)); WO, FA, DK = "#FFF8EE", "#F4D6B8", "#5C4A4A"
    k.govde(WO, belly=None, kol=DK, ayak=DK)
    import math
    n = 0
    for z, rr, cnt in ((1.05, .60, 9), (.62, .66, 9)):
        for i in range(cnt):
            a = 2 * math.pi * i / cnt + (0.3 if z < 1 else 0)
            k.ball(f"wool_{n}", .30, (rr * math.cos(a), .58 * math.sin(a), z), (1, 1, .95), WO, 14, 8); n += 1
    k.bas(FA)
    for i, (x, z, r) in enumerate(((0, 2.55, .30), (-.32, 2.45, .27), (.32, 2.45, .27), (-.16, 2.62, .22), (.16, 2.62, .22))):
        k.ball(f"wool_top{i}", r, (x, k.HC.y + .1, z), (1, 1, .9), WO, 14, 8)
    k.ball("muzzle", .26, (0, k.face(0, 1.55, -0.06), 1.55), (1.35, .55, .78), "#FBE6D2", 20, 10)
    k.ball("nose", .07, (0, k.face(0, 1.64, 0.12), 1.64), (1.5, .7, .8), "#C27A7A", 12, 8)
    k.agiz(1.48, genis=.13, lift=.13)
    k.gozler(.33, 1.92, .18, yanak_x=.56, yanak_z=1.62)
    yan_kulak(k, DK, "#F2B6C0", x=.72, z=2.02, r=.20)
    k.ball("tail", .20, (0, .62, .62), (1, 1, 1), WO, 14, 8)
    return k, dict(kulak="sark")


def aslan():
    k = Karakter("aslan", *STD_HEAD); F, M = "#FFC24D", "#F0892A"
    k.govde(F, pati=CREAM)
    import math
    hc = k.HC
    k.ball("mane", 1.15, (hc.x, hc.y + .28, hc.z), (1.0, .5, .95), M, 28, 14)
    for i in range(14):
        a = 2 * math.pi * i / 14
        k.ball(f"mane_{i}", .34, (1.08 * math.cos(a), hc.y + .20, hc.z + 1.0 * math.sin(a)), (1, .6, 1), M, 14, 8)
    k.bas(F)
    kulak_yuvarlak(k, F, CREAM, x=.60, z=2.48, r=.21)
    burun_agiz(k, CREAM, nose="#8A4B3C", nose_r=.10, nose_s=(1.5, .8, .9))
    k.gozler(.36, 1.98, .20, yanak_x=.64, yanak_z=1.66)
    kuyruk(k, [(0, .55, .40), (.15, .95, .45), (.35, 1.10, .80), (.32, 1.05, 1.10)], .06, F, uc=M, uc_r=.15, taper=0)
    return k, dict()


def fil():
    k = Karakter("fil", (0, -0.05, 1.88), (1.0, 0.85, 0.82)); G, PI = "#A9B9D9", "#F6B8C8"
    k.govde(G, belly="#C6D3EA")
    k.bas(G)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"ear_{s}", .62, (.80 * sx, .10, 1.98), (.95, .22, 1.05), G, 22, 12, shift=(.5 * sx, 0, 0), rot=(0, 0, -.25 * sx))
        k.ball(f"earin_{s}", .45, (0, 0, 0), (.8, .15, .85), PI, 18, 10)
        k.child(f"earin_{s}", f"ear_{s}", (.52 * sx, -.12, 0))
    yf = k.face(0, 1.66, 0)
    k.tube("trunk", [(0, yf + .08, 1.66), (0, yf - .22, 1.40), (0, yf - .34, 1.10), (0, yf - .52, .96)], .16, G, taper=.35)
    k.agiz(1.30, genis=.15, lift=.02)
    k.gozler(.40, 2.02, .17, yanak_x=.66, yanak_z=1.74)
    kuyruk(k, [(0, .55, .75), (.06, .78, .55), (.12, .86, .32)], .04, G, uc="#7E8CAE", uc_r=.08, taper=0)

    def trunk_talk(k):
        return {k.parts["trunk"]: {"rotation_euler": k.rot(k.parts["trunk"], (1, 0, 0, 0), (10, -.9, 0, 0), (26, -.9, 0, 0), (36, 0, 0, 0))}}

    def trunk_idle(k):
        return {k.parts["trunk"]: {"rotation_euler": k.rot(k.parts["trunk"], (1, 0, 0, 0), (30, 0, .12, 0), (66, 0, -.12, 0), (96, 0, 0, 0))}}
    return k, dict(kulak="sark", ekstra_talk=trunk_talk, ekstra_idle=trunk_idle)


def kurbaga():
    k = Karakter("kurbaga", (0, -0.05, 1.62), (1.05, 0.78, 0.62)); G, B = "#7ACB5A", "#D8F2B0"
    k.govde(G, belly=B)
    k.bas(G)
    bumps = {}
    for sx, s in ((-1, "l"), (1, "r")):
        c = (.45 * sx, -.10, 2.10)
        k.ball(f"head_bump_{s}", .30, c, (1, .9, .95), G, 18, 10)
        bumps[sx] = c

    def bump_y(x, z, l):
        import math
        c = bumps[1 if x > 0 else -1]
        q = 1 - ((x - c[0]) / .30) ** 2 - ((z - c[2]) / .285) ** 2
        return c[1] - .27 * math.sqrt(max(0, q)) - l
    k.gozler(.45, 2.12, .21, yanak=None, yfn=bump_y)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"cheek_{s}", .14, (.62 * sx, k.face(.62 * sx, 1.55, -.02), 1.55), (1, .35, .6), "#FF9AAE", 14, 8)
    k.agiz(1.52, genis=.34, lift=.02)
    return k, dict(kulak=None, kuyruk=None)


def ayi():
    k = Karakter("ayi", *STD_HEAD); F, CR = "#B47B4E", "#F2D3AA"
    k.govde(F, belly=CR, pati=CR); k.bas(F)
    kulak_yuvarlak(k, F, CR)
    burun_agiz(k, CR, muz_r=.33, muz_s=(1.3, .6, .8), nose=INK, nose_r=.10, nose_s=(1.4, .8, .9), nose_z=1.70, agiz_z=1.48)
    k.gozler(.36, 2.0, .18, yanak_x=.63, yanak_z=1.68)
    k.ball("tail", .16, (0, .62, .45), (1, 1, 1), F, 12, 8)
    return k, dict()


def tavsan():
    k = Karakter("tavsan", *STD_HEAD); F, PI = "#F7F3F7", "#FFB3C6"
    k.govde(F, belly="#FFFFFF"); k.bas(F)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"ear_{s}", .21, (.30 * sx, .05, 2.48), (.8, .45, 2.6), F, 16, 10, shift=(0, 0, .48), rot=(0, .14 * sx, 0))
        k.ball(f"earin_{s}", .13, (0, 0, 0), (.7, .3, 2.6), PI, 12, 8)
        k.child(f"earin_{s}", f"ear_{s}", (0, -.075, .48))
    k.ball("muzzle", .25, (0, k.face(0, 1.6, -.08), 1.6), (1.5, .55, .8), "#FFFFFF", 20, 10)
    k.ball("nose", .07, (0, k.face(0, 1.70, .12), 1.70), (1.4, .7, .8), "#FF8FA8", 12, 8, rough=.4)
    k.agiz(1.55, genis=.12, lift=.12)
    k.ball("teeth", .07, (0, k.face(0, 1.45, .06), 1.45), (1.3, .4, 1.1), "#FFFFFF", 12, 8, rough=.3)
    k.gozler(.36, 1.98, .20, yanak_x=.62, yanak_z=1.66)
    k.ball("tail", .20, (0, .66, .5), (1, 1, 1), "#FFFFFF", 14, 8)
    return k, dict()


def ordek():
    k = Karakter("ordek", *STD_HEAD); Y, O = "#FFD43B", "#FF9A2E"
    k.govde(Y, belly="#FFF3B0", ayak=O)
    k.bas(Y)
    k.ball("beak_top", .28, (0, k.face(0, 1.64, -.05), 1.64), (1.35, .75, .40), O, 20, 10)
    k.ball("beak_low", .26, (0, k.face(0, 1.54, -.12), 1.54), (1.2, .70, .30), "#F08422", 18, 10, shift=(0, -.08, 0))
    k.agiz(1.55, genis=.1, y=k.HC.y)                 # gagadan konuşur: ağız içeride, görünmez
    k.gozler(.36, 2.0, .19, yanak_x=.62, yanak_z=1.70)
    k.tube("tuft", [(0, -.05, 2.62), (.02, -.10, 2.86), (.13, -.16, 2.92)], .05, Y)
    k.cone("tail", .18, .36, (0, .60, .75), (-.9, 0, 0), Y, flat=.5)

    def beak(k):
        return {k.parts["beak_low"]: {"rotation_euler": k.rot(k.parts["beak_low"], *[(f, a, 0, 0) for f, a in ((1, 0), (5, .45), (10, .1), (15, .5), (20, .1), (24, .45), (29, .1), (36, 0))])}}
    return k, dict(kulak=None, ekstra_talk=beak)


def maymun():
    k = Karakter("maymun", *STD_HEAD); F, FA = "#9C6B45", "#F3D2A8"
    k.govde(F, belly=FA, pati=FA); k.bas(F)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"face_{s}", .36, (.24 * sx, k.face(.24 * sx, 1.98, -.08), 1.98), (1, .4, 1.05), FA, 20, 10)
    k.ball("muzzle", .38, (0, k.face(0, 1.58, -.06), 1.58), (1.3, .55, .85), FA, 22, 12)
    for sx, s in ((-1, "l"), (1, "r")):
        k.ball(f"nostril_{s}", .045, (.07 * sx, k.face(.07 * sx, 1.70, .19), 1.70), (1, .5, 1.2), INK, 8, 6)
    k.agiz(1.52, genis=.16, lift=.20)
    k.gozler(.25, 2.0, .18, yanak_x=.55, yanak_z=1.62, yfn=lambda x, z, l: k.face(x, z, l + .07))
    yan_kulak(k, F, FA, x=.80, z=1.98, r=.26, scale=(.75, .45, 1))
    kuyruk(k, [(0, .55, .45), (.2, .95, .55), (.45, 1.05, .95), (.38, .95, 1.30), (.18, .90, 1.25), (.20, .86, 1.05)], .07, F, taper=.2)
    return k, dict(kulak="sark")


def panda():
    k = Karakter("panda", *STD_HEAD); W, B = "#FFFFFF", "#3A3550"
    k.govde(W, belly=None, kol=B, ayak=B); k.bas(W)
    kulak_yuvarlak(k, B, "#5A5370")
    for sx, s in ((-1, "l"), (1, "r")):
        x = .36 * sx
        k.ball(f"patch_eye_{s}", .31, (x, k.face(x, 1.94, -0.04), 1.94), (.9, .35, 1.2), B, 18, 10, rot=(0, .45 * sx, 0))
    k.gozler(.36, 1.98, .17, yanak_x=.64, yanak_z=1.64, yfn=lambda x, z, l: k.face(x, z, l + .09))
    burun_agiz(k, W, muz_r=.28, nose=B, nose_r=.09, nose_s=(1.4, .8, .9), nose_z=1.70, agiz_z=1.50)
    k.ball("tail", .14, (0, .62, .48), (1, 1, 1), W, 12, 8)
    return k, dict()


HAYVANLAR = dict(kedi=kedi, kopek=kopek, inek=inek, koyun=koyun, aslan=aslan, fil=fil, kurbaga=kurbaga,
                 ayi=ayi, tavsan=tavsan, ordek=ordek, maymun=maymun, panda=panda)

if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    kontrol = None
    if "--kontrol" in args:
        i = args.index("--kontrol"); kontrol = args[i + 1]; del args[i:i + 2]
        os.makedirs(kontrol, exist_ok=True)
    for ad in (args or HAYVANLAR):
        k, opts = HAYVANLAR[ad]()
        k.kur()
        k.standart_klipler(**opts)
        k.disa_aktar(os.path.join(kontrol, f"{ad}.png") if kontrol else None)
