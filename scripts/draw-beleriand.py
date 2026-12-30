"""Draws assets/beleriand.webp: an original, wood-burned chart of Beleriand.

A free sketch of the geography, squeezed into the app's 9:16 portrait, so nothing
is copied from a published map. Landmark positions match PLACES in
src/data/beleriand.ts. Run: python3 scripts/draw-beleriand.py
"""
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

random.seed(7)
np.random.seed(7)
W, H, K = 1080, 1935, 2
w, h = W * K, H * K
ink = Image.new('L', (w, h), 0)
d = ImageDraw.Draw(ink)
fill = Image.new('L', (w, h), 0)  # knocks earlier ink out behind a landmark
P = lambda x, y: (x * w, y * h)


def smooth(pts, n=24):
    """Catmull-Rom through fractional points -> pixels."""
    p = [P(*q) for q in pts]
    p = [p[0]] + p + [p[-1]]
    out = []
    for i in range(1, len(p) - 2):
        a, b, c, e = p[i - 1], p[i], p[i + 1], p[i + 2]
        for s in range(n):
            t = s / n
            out.append(tuple(
                0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t
                       + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t ** 3) for k in (0, 1)))
    return out + [p[-2]]


def wobble(pts, amt):
    out, ox, oy = [], 0, 0
    for x, y in pts:
        ox, oy = ox * .8 + random.gauss(0, amt), oy * .8 + random.gauss(0, amt)
        out.append((x + ox, y + oy))
    return out


def stroke(pts, a, b, v=235):
    """A line whose width runs from a to b."""
    for i in range(len(pts) - 1):
        r = a + (b - a) * i / len(pts)
        d.line([pts[i], pts[i + 1]], fill=v, width=max(1, round(r)))
        x, y = pts[i]
        d.ellipse([x - r / 2, y - r / 2, x + r / 2, y + r / 2], fill=v)


def clear(poly):
    d.polygon(poly, fill=0)


def peak(x, y, s, v=235):
    """One mountain, base centre at x, y (pixels); lit from the west, hatched east."""
    top = (x + random.uniform(-.08, .08) * s, y - s * random.uniform(.95, 1.25))
    l, r = (x - s * .62, y), (x + s * .62, y + s * .04)
    clear([l, top, r])
    jag = lambda a, b: wobble([(a[0] + (b[0] - a[0]) * t / 7, a[1] + (b[1] - a[1]) * t / 7) for t in range(8)], s * .02)
    stroke(jag(l, top), 3, 5, v)
    stroke(jag(top, r), 7, 5, v)
    for t in np.linspace(.12, .95, 8):
        a = (top[0] + (r[0] - top[0]) * t, top[1] + (r[1] - top[1]) * t)
        ln = s * (.12 + .32 * t)
        d.line([a, (a[0] - ln * .55, a[1] + ln * .45)], fill=int(v * .8), width=3)
    rid = [top, (top[0] - s * .05, top[1] + s * .3), (top[0] + s * .06, top[1] + s * .55)]
    d.line(rid, fill=int(v * .7), width=3)


def ridge(pts, size, step=.62, rows=1):
    line = smooth(pts)
    todo, acc = [], 0
    for i in range(1, len(line)):
        acc += math.dist(line[i], line[i - 1])
        if acc > size * K * step:
            acc = 0
            for q in range(rows):
                todo.append((line[i][0] + random.uniform(-.3, .3) * size * K,
                             line[i][1] + (q - rows / 2) * size * K * .5 + random.uniform(-.15, .15) * size * K))
    for x, y in sorted(todo, key=lambda t: t[1]):
        peak(x, y, size * K * random.uniform(.75, 1.25))


def tree(x, y, s):
    clear([(x - s * .45, y), (x, y - s * 1.2), (x + s * .45, y)])
    d.line([(x, y), (x, y + s * .25)], fill=220, width=4)
    for j in range(4):
        yy, ww = y - s * 1.2 + s * .32 * (j + 1), s * .15 * (j + 1)
        d.line([(x - ww, yy), (x, yy - s * .3), (x + ww, yy)], fill=220, width=4)
    d.line([(x + s * .1, y - s * .5), (x + s * .35, y - s * .05)], fill=200, width=5)


def forest(cx, cy, rx, ry, n, s=15, hole=None):
    pts = []
    while len(pts) < n:
        a, r = random.uniform(0, 6.283), math.sqrt(random.random())
        x, y = cx + rx * r * math.cos(a), cy + ry * r * math.sin(a)
        if hole and abs(x - hole[0]) < hole[2] and abs(y - hole[1]) < hole[3]:
            continue
        pts.append(P(x, y))
    for x, y in sorted(pts, key=lambda t: t[1]):
        tree(x, y, s * K * random.uniform(.8, 1.2))


def tower(x, y, ww, hh, roof=True, v=240):
    """Tower with base centre at pixels x, y."""
    top = y - hh
    clear([(x - ww / 2, y), (x - ww / 2, top), (x, top - ww * 1.5), (x + ww / 2, top), (x + ww / 2, y)])
    d.line([(x - ww / 2, y), (x - ww / 2, top)], fill=v, width=4)
    d.line([(x + ww / 2, y), (x + ww / 2, top)], fill=v, width=6)
    if roof:
        d.line([(x - ww * .7, top), (x, top - ww * 1.7), (x + ww * .7, top), (x - ww * .7, top)], fill=v, width=4)
    else:
        d.line([(x - ww * .65, top), (x + ww * .65, top)], fill=v, width=6)
    for j in range(int(hh // 34)):
        yy = y - 22 - j * 34
        d.line([(x - ww * .1, yy), (x - ww * .1, yy - 10)], fill=v, width=4)
    for j in range(int(hh // 12)):
        d.line([(x + ww * .2, y - j * 12), (x + ww / 2, y - j * 12 - 4)], fill=int(v * .7), width=2)


def arch(x, y, ww, hh, v=250):
    d.pieslice([x - ww / 2, y - hh, x + ww / 2, y - hh + ww], 180, 360, fill=v)
    d.rectangle([x - ww / 2, y - hh + ww / 2, x + ww / 2, y], fill=v)


# --- the sea -----------------------------------------------------------------
coast = [(.17, -.02), (.14, .08), (.2, .16), (.13, .215), (.05, .26), (.1, .33), (.055, .42), (.14, .47), (.17, .55),
         (.13, .63), (.2, .7), (.27, .76), (.25, .81), (.37, .845), (.5, .84), (.57, .87), (.55, .93), (.62, 1.02)]
shore = wobble(smooth(coast, 40), 1.6)
sea = Image.new('L', (w, h), 0)
ImageDraw.Draw(sea).polygon(shore + [(0, h + 60), (-60, h), (-60, -60)], fill=255)
for k in range(1, 9):  # water lines fading away from the shore
    m = sea.resize((w // 4, h // 4)).filter(ImageFilter.GaussianBlur(k * 5.2)).point(lambda v: 255 if v > 128 + k * 13 else 0)
    e = m.filter(ImageFilter.FIND_EDGES).resize((w, h)).filter(ImageFilter.GaussianBlur(2)).point(lambda v: min(255, v * 3))
    ink.paste(Image.new('L', (w, h), max(40, 170 - k * 17)), (0, 0), ImageChops.multiply(e, sea).point(lambda v: 255 if v > 90 else 0))
stroke(shore, 8, 9)
# the Isle of Balar
isle = wobble(smooth([(.3, .915), (.36, .9), (.42, .915), (.4, .945), (.33, .95), (.3, .915)], 20), 1.5)
clear(isle); stroke(isle, 6, 6)
peak(*P(.36, .935), 40)

# --- rivers ------------------------------------------------------------------
stroke(wobble(smooth([(.44, .305), (.415, .37), (.4, .44), (.43, .51), (.47, .57), (.455, .64), (.47, .72), (.45, .78), (.46, .845)]), 1.2), 5, 16)
stroke(wobble(smooth([(.27, .4), (.285, .5), (.27, .6), (.31, .68), (.38, .74), (.455, .755)]), 1.2), 4, 9)
stroke(wobble(smooth([(.64, .425), (.655, .49), (.6, .535), (.47, .57)]), 1), 4, 8)
stroke(wobble(smooth([(.735, .43), (.78, .5), (.77, .58), (.68, .625), (.55, .635), (.46, .635)]), 1), 4, 9)
stroke(wobble(smooth([(.8, .4), (.83, .5), (.8, .6), (.79, .7), (.76, .8), (.72, .9), (.7, 1.01)]), 1.2), 5, 15)
for y in (.6, .68, .75, .82):
    stroke(wobble(smooth([(.93, y - .02), (.87, y + .008), (.795 - (y - .6) * .25, y + .005)]), 1), 3, 7)

# --- mountains ---------------------------------------------------------------
ridge([(.36, .135), (.5, .12), (.66, .125), (.84, .11), (1.02, .12)], 44, rows=2)          # the Iron Mountains
ridge([(.21, .1), (.22, .17), (.21, .235)], 32)                                              # Ered Lómin
ridge([(.385, .19), (.4, .25), (.37, .315), (.29, .345), (.2, .37)], 38, rows=1)           # Ered Wethrin
ridge([(.12, .435), (.2, .43), (.27, .405)], 26)
ridge([(.55, .315), (.66, .3), (.78, .32)], 28, rows=2)                                      # Dorthonion
ridge([(.56, .375), (.67, .385), (.79, .37)], 34)                                            # Ered Gorgoroth
ridge([(.93, .28), (.94, .4), (.92, .5), (.94, .6), (.93, .7), (.95, .8), (.94, .9)], 44, rows=1)  # Ered Luin
ridge([(.36, .668), (.5, .685), (.63, .7), (.72, .715)], 20)                                 # Andram
# the Encircling Mountains
ring = [(.5 + .078 * math.cos(a), .405 + .042 * math.sin(a)) for a in np.linspace(0, 6.283, 17)[:-1]]
for x, y in sorted(ring, key=lambda t: t[1]):
    peak(*P(x, y), 62)

# --- forests -----------------------------------------------------------------
forest(.62, .555, .135, .058, 150, hole=(.62, .562, .058, .034))
forest(.365, .545, .045, .035, 30, 13)
forest(.63, .84, .11, .07, 90, 14)
forest(.62, .325, .07, .012, 16, 12)
forest(.345, .8, .03, .012, 12, 12)

# --- landmarks ---------------------------------------------------------------
# Thangorodrim: three black peaks and their reek
x, y = P(.6, .185)
for dx, s in ((-105, 190), (110, 200), (0, 290)):
    peak(x + dx, y, s, 255)
    top = y - s * 1.0
    d.polygon([(x + dx, top), (x + dx + s * .6, y), (x + dx + s * .12, y)], fill=215)
arch(x - 6, y, 46, 62)
for j in range(5):
    cx, cy = x + 14 * j + random.uniform(-8, 8), y - 330 - 34 * j
    d.arc([cx - 30 - 9 * j, cy - 26, cx + 30 + 9 * j, cy + 26], 130, 420, fill=150 - 18 * j, width=6)
# Gondolin upon its hill
x, y = P(.5, .417)
clear([(x - 74, y), (x - 50, y - 60), (x + 50, y - 60), (x + 74, y)])
d.arc([x - 80, y - 34, x + 80, y + 36], 180, 360, fill=220, width=5)
for dx, ww, hh in ((-44, 20, 34), (44, 20, 36), (-23, 22, 58), (24, 22, 54), (0, 24, 92)):
    tower(x + dx, y - 26, ww, hh)
# Menegroth: a gate in a wooded hill, and its bridge
x, y = P(.62, .578)
hill = smooth([(.572, .578), (.59, .553), (.62, .541), (.65, .553), (.668, .578)])
clear(hill); stroke(hill, 6, 6)
arch(x, y - 2, 50, 74)
for dx in (-52, 52):
    arch(x + dx, y - 8, 20, 30, 200)
for dx, dy in ((-70, -46), (-36, -76), (0, -90), (38, -76), (72, -44)):
    tree(x + dx, y + dy, 26)
# Nargothrond: doors above the river
x, y = P(.235, .655)
hill = smooth([(.165, .655), (.19, .625), (.235, .612), (.28, .628), (.3, .655)])
clear(hill); stroke(hill, 6, 6)
for dx, ww, hh in ((-50, 32, 48), (0, 38, 62), (50, 32, 48)):
    arch(x + dx, y - 2, ww, hh)
d.line([(x - 130, y + 2), (x + 130, y + 2)], fill=220, width=5)
# Belegost: a door in the Blue Mountains
x, y = P(.85, .545)
peak(x, y, 175, 245)
arch(x - 6, y, 48, 66)
# Vinyamar by the sea
x, y = P(.15, .405)
for dx, ww, hh in ((-30, 20, 44), (28, 20, 38), (0, 26, 76)):
    tower(x + dx, y, ww, hh, roof=False)
# Dor-lómin: a hall among the hills
x, y = P(.3, .315)
clear([(x - 54, y), (x - 54, y - 36), (x, y - 76), (x + 54, y - 36), (x + 54, y)])
d.line([(x - 60, y - 32), (x, y - 76), (x + 60, y - 32)], fill=245, width=8)
d.line([(x - 46, y - 38), (x - 46, y), (x + 46, y), (x + 46, y - 38)], fill=235, width=5)
arch(x, y, 22, 34)
# Mithrim: the lake, and a white ship burning on the firth
lake = wobble(smooth([(.26, .232), (.3, .222), (.345, .23), (.33, .247), (.28, .25), (.26, .232)]), 1)
clear(lake); stroke(lake, 5, 5)
for j in range(3):
    d.line([P(.283 + j * .01, .233 + j * .005), P(.32 + j * .004, .233 + j * .005)], fill=130, width=3)
x, y = P(.085, .165)
d.polygon([(x - 62, y - 16), (x + 62, y - 16), (x + 38, y + 14), (x - 38, y + 14)], fill=235)
d.line([(x, y - 16), (x, y - 104)], fill=235, width=6)
d.polygon([(x + 4, y - 100), (x + 50, y - 30), (x + 4, y - 26)], fill=170)
d.line([(x - 62, y - 16), (x - 84, y - 48)], fill=235, width=7)
# compass
x, y = P(.13, .9)
for a in range(8):
    r = 88 if a % 2 == 0 else 46
    t = a * math.pi / 4
    q = lambda b, rr: (x + rr * math.sin(b), y - rr * math.cos(b))
    d.polygon([(x, y), q(t - .22, r * .3), q(t, r)], fill=235)
    d.line([(x, y), q(t + .22, r * .3), q(t, r)], fill=235, width=4)
d.ellipse([x - 58, y - 58, x + 58, y + 58], outline=190, width=4)

# --- burn it into the wood ---------------------------------------------------
ink = ink.resize((W, H), Image.LANCZOS)
a = np.asarray(ink, float) / 255
soft = np.asarray(ink.filter(ImageFilter.GaussianBlur(5)), float) / 255
wide = np.asarray(ink.filter(ImageFilter.GaussianBlur(22)), float) / 255


def noise(sx, sy):
    n = Image.fromarray((np.random.rand(H // sy + 2, W // sx + 2) * 255).astype('uint8')).resize((W, H), Image.BICUBIC)
    return np.asarray(n, float) / 255 - .5


yy, xx = np.mgrid[0:H, 0:W]
bend = noise(300, 260) * 60
grain = np.sin((yy + bend * 2.2) / 7.5) * .35 + np.sin((yy + bend * 3) / 19) * .5 + noise(240, 3) * 1.5 + noise(60, 2) * .7
tone = 1 + grain * .035 + noise(420, 420) * .13
base = np.array([205, 172, 124]) * tone[..., None]
seam = np.asarray(sea.resize((W, H)).filter(ImageFilter.GaussianBlur(3)), float)[..., None] / 255
base = base * (1 - seam * np.array([.13, .1, .05]))
north = np.exp(-(((xx / W - .6) / .3) ** 2 + ((yy / H - .14) / .085) ** 2))[..., None]
base = base * (1 - north * np.array([.3, .4, .46]))
green = np.exp(-(((xx / W - .62) / .16) ** 2 + ((yy / H - .555) / .07) ** 2))[..., None]
base = base * (1 - green * np.array([.16, .03, .14]))
edge = np.clip(np.minimum.reduce([xx, W - xx, yy, H - yy]) / 130, 0, 1)[..., None]
base = base * (.62 + .38 * edge ** .6)
dark = np.array([44, 26, 14])
burn = np.clip(a * .92 + soft * .28, 0, 1)[..., None]
img = base * (1 - wide[..., None] * .3) * (1 - burn) + dark * burn
out = Path(__file__).resolve().parent.parent / 'assets' / 'beleriand.webp'
Image.fromarray(np.clip(img, 0, 255).astype('uint8')).save(out, quality=88, method=6)
print(out, out.stat().st_size)
