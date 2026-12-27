#!/usr/bin/env python3
"""Fredoka'da bulunmayan Türkçe harfleri (ş Ş ğ Ğ İ) aynı stilde ekler.

    python3 tools/font/turkce-harfler.py giriş.woff2 çıkış.woff2

Fredoka SIL OFL 1.1 lisanslıdır ve "ayrılmış ad" içermez; değiştirip dağıtmak serbesttir.
Kalınlık ekseni korunur: her parça 300 ve 700 kalınlığında ayrı ölçülüp ara değerler font tarafından üretilir.
"""
import math
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import ttProgram
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent, GlyphCoordinates, flagOnCurve
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib import instancer

src, dst = sys.argv[1:3]
font = TTFont(src)
glyf, hmtx, gvar = font['glyf'], font['hmtx'], font['gvar']
masters = [instancer.instantiateVariableFont(TTFont(src), {'wght': w}) for w in (300, 700)]


def box(name):
    """Glifin iki uç kalınlıktaki sınırları: [(xMin,yMin,xMax,yMax,ilerleme), ...]"""
    out = []
    for m in masters:
        g = m['glyf'][name]
        g.recalcBounds(m['glyf'])
        out.append((g.xMin, g.yMin, g.xMax, g.yMax, m['hmtx'][name][0]))
    return out


def lig(name):
    return font.getBestCmap()[ord(name)]


order = list(font.getGlyphOrder())


def add(name, glyph, adv, deltas):
    """deltas: 300→700 arasındaki nokta farkları (son dördü ölçü noktaları)"""
    order.append(name)
    font.setGlyphOrder(order)
    glyf.glyphs[name] = glyph
    glyph.recalcBounds(glyf)
    hmtx.metrics[name] = (adv[0], glyph.xMin)
    gvar.variations[name] = [TupleVariation({'wght': (0.0, 1.0, 1.0)}, deltas + [(0, 0), (adv[1] - adv[0], 0), (0, 0), (0, 0)])]


# ---------- kısa işareti (˘): yuvarlak uçlu, sığ bir yay ----------
def breve_points(half, depth, thick, y0, n=8, cap=4):
    """Merkezi x=0, en alt noktası y0. (x, y, eğri üstünde mi) listesi döner."""
    r = thick / 2
    R = (half * half + depth * depth) / (2 * depth)
    th = math.asin(min(1, half / R))
    cy = y0 + r + R
    pts = []

    def arc(cx, cy_, rad, a0, a1, k):
        step = (a1 - a0) / k
        for i in range(k):
            a, b = a0 + i * step, a0 + (i + 1) * step
            mid, rr = (a + b) / 2, rad / math.cos(step / 2)
            pts.append((cx + rad * math.cos(a), cy_ + rad * math.sin(a), 1))
            pts.append((cx + rr * math.cos(mid), cy_ + rr * math.sin(mid), 0))

    down = -math.pi / 2
    ends = [(R * math.cos(down + s * th), cy + R * math.sin(down + s * th)) for s in (-1, 1)]
    # Saat yönünde: alt kenar sağdan sola, sol uç, üst kenar soldan sağa, sağ uç
    arc(0, cy, R + r, down + th, down - th, n)
    arc(*ends[0], r, down - th, down - th - math.pi, cap)
    arc(0, cy, R - r, down - th, down + th, n)
    arc(*ends[1], r, down + th + math.pi, down + th, cap)
    return pts


dots = box(lig('¨'))                       # iki nokta: işaretlerin yüksekliği ve kalınlığı buradan
size = [b[3] - b[1] for b in dots]         # nokta çapı
g_box = box('g')
shape = []
for i in (0, 1):
    thick = size[i] * (0.80 if i == 0 else 0.76)
    half = (g_box[i][2] - g_box[i][0]) * 0.235
    depth = half * 0.66
    shape.append(breve_points(half, depth, thick, dots[i][1] - size[i] * 0.10))
p0, p1 = shape
br = Glyph()
br.numberOfContours = 1
br.endPtsOfContours = [len(p0) - 1]
br.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y, _ in p0])
br.flags = bytearray(flagOnCurve if on else 0 for *_, on in p0)
br.program = ttProgram.Program()
br.program.fromBytecode(b'')
add('uni0306', br, (0, 0), [(round(b[0]) - round(a[0]), round(b[1]) - round(a[1])) for a, b in zip(p0, p1)])


# ---------- harfler: taban + işaret ----------
def compose(name, char, base, mark, offsets):
    """offsets: işaretin iki uç kalınlıktaki (x, y) kayması"""
    comps = []
    for gname, (x, y), flags in ((base, (0, 0), 0x0200), (mark, offsets[0], 0)):   # 0x0200: ölçüler tabandan
        c = GlyphComponent()
        c.glyphName, c.x, c.y = gname, round(x), round(y)
        c.flags = 0x0002 | 0x0004 | flags
        comps.append(c)
    gl = Glyph()
    gl.numberOfContours = -1
    gl.components = comps
    adv = [m['hmtx'][base][0] for m in masters]
    d = (round(offsets[1][0]) - round(offsets[0][0]), round(offsets[1][1]) - round(offsets[0][1]))
    add(name, gl, adv, [(0, 0), d])
    for table in font['cmap'].tables:
        if table.isUnicode():
            table.cmap[ord(char)] = name


def center(base, mark, dy, shift=(0, 0)):
    b, m = box(base), box(mark) if mark != 'uni0306' else [(0, 0, 0, 0, 0)] * 2
    return [((b[i][0] + b[i][2]) / 2 - (m[i][0] + m[i][2]) / 2 + shift[i], dy[i]) for i in (0, 1)]


# İşaretlerin büyük harflerdeki yükselişi, fontun kendi Ü harfinden ölçülür
ue, Ue = box(lig('ü')), box(lig('Ü'))
rise = [Ue[i][3] - ue[i][3] for i in (0, 1)]
ced = 'uni0327'
c_low = [box('c')[i][1] - box('s')[i][1] for i in (0, 1)]
compose('scedilla', 'ş', 's', ced, center('s', ced, [-v for v in c_low]))
ccedil = [box(lig('Ç'))[i][1] - box(lig('ç'))[i][1] for i in (0, 1)]                 # Ç'de kedillanın yükselişi
S_low = [box('C')[i][1] - box('S')[i][1] for i in (0, 1)]
compose('Scedilla', 'Ş', 'S', ced, center('S', ced, [ccedil[i] - S_low[i] for i in (0, 1)]))
compose('gbreve', 'ğ', 'g', 'uni0306', center('g', 'uni0306', [0, 0]))
compose('Gbreve', 'Ğ', 'G', 'uni0306', center('G', 'uni0306', rise))
per = box('period')
dot_up = [Ue[i][3] - per[i][3] for i in (0, 1)]                                     # nokta, Ü'nün noktalarıyla aynı hizada
compose('Idotaccent', 'İ', 'I', 'period', center('I', 'period', dot_up))

if 'HVAR' in font:           # yeni glifleri içermediği için kaldırılır; genişlikler gvar'dan okunur
    del font['HVAR']
font.flavor = 'woff2'
font.save(dst)
check = TTFont(dst).getBestCmap()
missing = [ch for ch in 'abcçdefgğhıijklmnoöprsştuüvyzABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZâîûqwxQWX0123456789' if ord(ch) not in check]
print('eksik harf:', missing or 'yok')
