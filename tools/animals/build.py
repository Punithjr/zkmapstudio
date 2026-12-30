"""Animals for the 3D Film Studio, shaped here from smooth-joined rods: python build.py <output folder> [names]
Metres, y up, facing +z. Every point keeps up to four bones; the browser moves the bones (app/src/animal.ts)."""
import sys, json, gzip, struct
import numpy as np
from skimage.measure import marching_cubes

V = lambda *a: np.array(a, float)


class Shape:
    def __init__(s): s.rods, s.bones, s.eyes = [], [], []
    def bone(s, name, parent, p): s.bones.append((name, parent, V(*p)))
    def rod(s, bone, a, b, ra, rb=None, tag='fur', k=.03, flat=(1, 1, 1), fur=1.): s.rods.append((bone, V(*a), V(*b), ra, ra if rb is None else rb, tag, k, V(*flat), fur))
    def both(s, bone, a, b, *r, **o):
        for n, x in (('l', 1), ('r', -1)): s.rod(bone.replace('*', n), V(*a) * [x, 1, 1], V(*b) * [x, 1, 1], *r, **o)


def rod_d(p, r):
    _, a, b, ra, rb, _, _, flat, _ = r; m = (a + b) / 2; q = (p - m) / flat; a2, b2 = (a - m) / flat, (b - m) / flat; ab = b2 - a2; t = np.clip(((q - a2) @ ab) / max(ab @ ab, 1e-9), 0, 1); return (np.linalg.norm(q - a2 - t[:, None] * ab, axis=1) - (ra + (rb - ra) * t)) * flat.min()


def field(s, p):
    d = np.full(len(p), 9.)
    for r in s.rods:
        e = rod_d(p, r); k = r[6]; h = np.clip(.5 + .5 * (d - e) / k, 0, 1); d = d * (1 - h) + e * h - k * h * (1 - h)
    return d


def quad(h, l, chest, belly, hip, neck, nr, head, muz, mr, leg, ear, tail, foot='paw', k=.05, fur=1., legw=.8, body_y=None, snout_drop=.25, jaw=True, taper=1.):
    """h shoulder height, l trunk length, neck (forward, up), head radius, muzzle length, mr muzzle radii, leg radii (top, knee, ankle, foot)"""
    s = Shape(); by = h - chest * .85 if body_y is None else body_y; F, B = V(0, by, l / 2), V(0, by, -l / 2); W = chest * legw
    N = F + V(0, chest * .35, chest * .35); H = N + V(0, neck[1], neck[0]); s.h = h
    s.bone('root', -1, (0, by, 0)); s.bone('hips', 0, B); s.bone('chest', 0, F); s.bone('neck', 2, N); s.bone('head', 3, H); d = V(0, -snout_drop, 1); d /= np.linalg.norm(d); s.bone('jaw', 4, H + d * head * .3 + V(0, -head * .35, 0))
    s.bone('ear_l', 4, H + V(head * .6, head * .7, -head * .2)); s.bone('ear_r', 4, H + V(-head * .6, head * .7, -head * .2)); T = B + V(0, hip * .55, -hip * .75); tl, tr, dr = tail; tv = V(0, -dr, -(1 - dr)); tv /= np.linalg.norm(tv)
    for i in range(3): s.bone(f'tail{i + 1}', 1 if i == 0 else 7 + i, T + tv * tl * i / 3)
    top, knee, ank, ft = leg
    for f, z, P in (('f', F[2] - chest * .1, 2), ('b', B[2] + hip * .05, 1)):
        for sd, x in (('l', W), ('r', -W)):
            i = len(s.bones); back = f == 'b'; ky, ay = (by * .52, h * .17); s.bone(f'{f}{sd}1', P, (x, by - chest * .15, z)); s.bone(f'{f}{sd}2', i, (x, ky, z + (.07 if back else -.02) * h)); s.bone(f'{f}{sd}3', i + 1, (x, ay, z + (-.09 if back else 0) * h))
    # trunk
    s.rod('chest', F, F * [1, 1, .3] + V(0, 0, 0), chest, (chest + belly) / 2, k=k * 1.5, flat=(.86, 1, 1)); s.rod('root', F * [1, 1, .4], B * [1, 1, .4] + V(0, 0, 0), (chest + belly) / 2, belly, k=k * 1.5, flat=(.88, 1, 1)); s.rod('hips', B * [1, 1, .4], B, belly, hip, k=k * 1.5, flat=(.88, 1, 1))
    s.rod('neck', F + V(0, chest * .15, 0), N + (H - N) * .4, nr * 1.35, nr, k=k * 1.6, flat=(.85, 1, 1)); s.rod('neck', N, H - V(0, 0, head * .3), nr * 1.1, nr * .85, k=k, flat=(.85, 1, 1))
    # head
    s.rod('head', H - d * head * .25, H + d * head * .35, head, head * .85, k=k * .6, flat=(.9, 1, 1)); M = H + d * (head * .5 + muz) - V(0, head * .18, 0); s.rod('head', H + d * head * .4 - V(0, head * .1, 0), M, mr[0], mr[1], k=k * .7, fur=.35); s.rod('head', M + d * mr[1] * .75 + V(0, mr[1] * .35, 0), M + d * mr[1] * .8 + V(0, mr[1] * .35, 0), mr[1] * .42, tag='nose', k=.012, fur=0)
    if jaw: s.rod('jaw', H + d * head * .45 - V(0, head * .5, 0), M - V(0, mr[1] * .75, 0) - d * mr[1] * .1, mr[0] * .62, mr[1] * .6, k=k * .35, fur=.35)
    s.M, s.H, s.d, s.N, s.F, s.B, s.T, s.tv = M, H, d, N, F, B, T, tv
    # legs
    for f in 'fb':
        J = lambda i: [b[2] for b in s.bones if b[0] == f'{f}l{i}'][0]; A, K, C = J(1), J(2), J(3); G = V(C[0], ft * .55, C[2] + ft * .55)
        s.both(f'{f}*1', A, K, top * (1.25 if f == 'b' else 1), knee, k=k, flat=(.8, 1, 1.1)); s.both(f'{f}*2', K, C, knee, ank, k=k * .4, fur=.6); s.both(f'{f}*3', C, G, ank, ft * .75, k=k * .3, fur=.4, tag='hoof' if foot == 'hoof' and False else 'leg')
        if foot == 'hoof': s.both(f'{f}*3', G * [1, 0, 1] + V(0, .012, 0), G * [1, 0, 1] + V(0, ft * .8, 0), ft * .95, ft * .8, tag='hoof', k=.008, fur=0)
        elif foot == 'paw':
            for t in (-1, 0, 1): s.both(f'{f}*3', G + V(t * ft * .5, -ft * .1, 0), G + V(t * ft * .6, -ft * .12, ft * .5), ft * .45, ft * .38, tag='leg', k=.01, fur=.3)
        else: s.both(f'{f}*3', C, G * [1, 0, 1] + V(0, ft * .45, 0), ank, ft * .95, tag='leg', k=.03, fur=.3)
    # tail and ears
    for i in range(3): s.rod(f'tail{i + 1}', T + tv * tl * i / 3, T + tv * tl * (i + 1) / 3, tr * (1 - .25 * i * taper), tr * (1 - .25 * (i + 1) * taper), k=.02, tag='tail', fur=1)
    kind, es, er = ear
    if kind == 'up': s.both('ear_*', H + V(head * .5, head * .55, -head * .15), H + V(head * .62, head * .7 + es, -head * .2), er, er * .3, k=.015, flat=(1, 1, .45), tag='ear', fur=.4)
    if kind == 'round': s.both('ear_*', H + V(head * .62, head * .75, -head * .2), H + V(head * .72, head * .85 + es, -head * .2), er, er * .9, k=.012, flat=(1, 1, .4), tag='ear', fur=.5)
    if kind == 'side': s.both('ear_*', H + V(head * .75, head * .45, -head * .3), H + V(head * .8 + es, head * .35, -head * .35), er * .8, er * .45, k=.012, flat=(1, .8, .45), tag='ear', fur=.4)
    if kind == 'drop': s.both('ear_*', H + V(head * .7, head * .5, -head * .1), H + V(head * .95, head * .4 - es, 0), er * .8, er, k=.012, flat=(.4, 1, 1), tag='ear', fur=.5)
    s.eye(head * .17, .58, .22, .42)
    return s


def eye(s, r, out, up, fwd):
    hd = [x for x in s.rods if x[0] == 'head'][0]; rad = hd[3]
    for x in (1, -1):  # pressed onto the finished surface
        d = V(x * out, up, fwd); d /= np.linalg.norm(d); t = np.linspace(0, rad * 2.4, 300); p = s.H + d * t[:, None]; f = field(s, p); i = np.where(f > 0)[0]; q = p[i[0]] if len(i) else s.H + d * rad; s.eyes.append([*(q - d * r * .45), r])
Shape.eye = eye


def species():
    o = {}
    def cow():
        s = quad(1.35, 1.25, .36, .4, .34, (.42, .16), .19, .17, .26, (.125, .1), (.15, .075, .05, .065), ('side', .2, .075), (.75, .028, .93), 'hoof', .09, .25, .55, snout_drop=.75)
        H = s.H; s.rod('chest', s.F + V(0, .3, -.12), s.F + V(0, .4, -.2), .17, .12, k=.14); s.rod('neck', s.N + V(0, -.2, .1), s.F + V(0, -.35, .2), .05, .07, k=.1, flat=(.5, 1, 1)); s.rod('tail3', s.T + s.tv * .72, s.T + s.tv * .92, .045, .015, tag='tuft', k=.02)
        s.both('head', H + V(.09, .13, -.05), H + V(.17, .27, -.07), .033, .026, tag='horn', k=.012, fur=0); s.both('head', H + V(.17, .27, -.07), H + V(.14, .42, -.02), .026, .008, tag='horn', k=.01, fur=0); s.rod('hips', s.B + V(0, -.34, .12), s.B + V(0, -.4, .14), .11, .09, tag='udder', k=.06, fur=0); return s
    o['cow'] = cow, dict(fur='#efe6d8', leg='#e4d8c6', tail='#efe6d8', tuft='#3a2c22', ear='#e2c9b4', nose='#4a3a35', horn='#5b5046', hoof='#2c2622', udder='#d9a795', pat='patch', c2='#9a5f38'), .012
    o['bull'] = cow, dict(fur='#d8d3cb', leg='#c9c3ba', tail='#d8d3cb', tuft='#201a18', ear='#c2b2a8', nose='#28211f', horn='#4a423b', hoof='#1f1b19', udder='#d8d3cb', pat='grey', c2='#77716b'), .012
    o['goat'] = lambda: (lambda s: (s.both('head', s.H + V(.035, .08, -.03), s.H + V(.06, .2, -.12), .02, .008, tag='horn', k=.008, fur=0), s.rod('jaw', s.M - V(0, .05, .03), s.M - V(0, .14, .02), .02, .006, tag='tuft', k=.01), s)[-1])(quad(.68, .62, .17, .19, .155, (.16, .17), .085, .085, .11, (.06, .042), (.075, .036, .024, .03), ('side', .12, .035), (.13, .025, .2), 'hoof', .045, .5, .55, snout_drop=.6)), dict(fur='#7a4a2c', leg='#3a261a', tail='#4a2e1c', tuft='#2a1c14', ear='#6a4028', nose='#2a1d18', horn='#4d453d', hoof='#1d1815', pat='belly', c2='#e6d8c4'), .02
    o['dog'] = lambda: quad(.56, .55, .135, .115, .115, (.13, .17), .078, .085, .1, (.055, .04), (.068, .034, .025, .033), ('up', .075, .042), (.34, .026, .1), 'paw', .04, .8, .6, snout_drop=.3), dict(fur='#b9803f', leg='#c99a5e', tail='#a8722f', ear='#8d5a26', nose='#17120f', pat='belly', c2='#ecd9b8'), .018
    o['fox'] = lambda: quad(.4, .46, .1, .088, .088, (.09, .11), .062, .072, .1, (.042, .02), (.05, .024, .018, .024), ('up', .09, .04), (.42, .052, .32), 'paw', .035, 1.4, .6, snout_drop=.25, taper=.1), dict(fur='#c2561c', leg='#2a1a14', tail='#b5501c', ear='#2a1a14', nose='#120e0d', pat='fox', c2='#f3ece2'), .03
    o['cat'] = lambda: quad(.3, .34, .075, .075, .07, (.05, .09), .05, .062, .022, (.034, .024), (.04, .021, .017, .022), ('up', .045, .032), (.32, .017, -.2), 'paw', .025, .9, .6, snout_drop=.15, taper=.3), dict(fur='#8b8178', leg='#a59b90', tail='#6e655d', ear='#7a6f66', nose='#a86a62', pat='tabby', c2='#4b433c'), .016
    def lion():
        s = quad(1.02, 1.05, .27, .22, .22, (.22, .2), .17, .165, .13, (.105, .08), (.13, .07, .052, .075), ('round', .02, .05), (.75, .03, .6), 'paw', .08, .4, .6, snout_drop=.3)
        s.rod('neck', s.F + V(0, .05, .1), s.H - V(0, .02, .17), .3, .24, tag='mane', k=.08, fur=7); s.rod('neck', s.F - V(0, .1, -.12), s.H - V(0, .2, .1), .2, .13, tag='mane', k=.08, fur=7); s.rod('tail3', s.T + s.tv * .72, s.T + s.tv * .84, .055, .03, tag='tuft', k=.02, fur=2); return s
    o['lion'] = lion, dict(fur='#c69552', leg='#cfa362', tail='#bd8b48', tuft='#3a2415', mane='#6b3f1c', ear='#a87840', nose='#3a231c', pat='belly', c2='#ecd6ae'), .014
    o['tiger'] = lambda: quad(.95, 1.15, .24, .22, .21, (.22, .14), .155, .155, .11, (.1, .075), (.125, .066, .05, .072), ('round', .015, .05), (.85, .038, .65), 'paw', .08, .5, .6, snout_drop=.3, taper=.3), dict(fur='#cf7a26', leg='#d28a3c', tail='#cf7a26', ear='#2a1a12', nose='#9c5a50', pat='tiger', c2='#f4ead9'), .016
    o['bear'] = lambda: quad(1.0, .95, .33, .35, .33, (.24, .06), .22, .185, .13, (.1, .07), (.17, .12, .095, .11), ('round', .015, .06), (.08, .05, .4), 'paw', .1, 1.4, .55, snout_drop=.35), dict(fur='#1d1816', leg='#1d1816', tail='#1d1816', ear='#1d1816', nose='#0d0b0a', pat='bear', c2='#b99a72'), .05
    o['rabbit'] = lambda: quad(.2, .2, .062, .078, .082, (.045, .055), .04, .05, .018, (.032, .022), (.03, .018, .014, .019), ('up', .13, .02), (.03, .028, -.3), 'paw', .03, 1.4, .55, snout_drop=.3), dict(fur='#e9e3da', leg='#efeae2', tail='#ffffff', ear='#e3cfc6', nose='#c88a85', pat='belly', c2='#ffffff'), .018
    o['mouse'] = lambda: quad(.09, .13, .032, .04, .04, (.03, .01), .026, .03, .028, (.018, .008), (.014, .008, .006, .009), ('round', .012, .022), (.17, .005, .15), 'paw', .018, 1, .6, snout_drop=.35), dict(fur='#8a7a6c', leg='#c9a79a', tail='#c9a298', ear='#c9a298', nose='#c98f88', pat='belly', c2='#d8ccc0'), .006
    def elephant():
        s = quad(2.6, 2.0, .78, .92, .8, (.55, .1), .5, .5, .1, (.3, .24), (.38, .27, .23, .27), ('no', 0, 0), (1.2, .05, .95), 'pad', .22, 0, .56, snout_drop=.9, body_y=1.75, jaw=False); H = s.H; p = [H + V(0, -.2, .45), H + V(0, -.75, .72), H + V(0, -1.25, .72), H + V(0, -1.62, .82)]; s.rods = [r for r in s.rods if r[5] != 'nose']
        for i in range(3): s.bone(f'trunk{i + 1}', 4 if i == 0 else len(s.bones) - 1, p[i]); s.rod(f'trunk{i + 1}', p[i], p[i + 1], .22 - .05 * i, .17 - .05 * i, k=.1, tag='trunk')
        s.rod('jaw', H + V(0, -.4, .3), H + V(0, -.58, .5), .13, .06, k=.08)
        s.both('head', H + V(.2, -.3, .5), H + V(.25, -.6, .95), .055, .045, tag='tusk', k=.02, fur=0); s.both('head', H + V(.25, -.6, .95), H + V(.22, -.55, 1.25), .045, .015, tag='tusk', k=.02, fur=0)
        s.both('ear_*', H + V(.45, .1, -.15), H + V(.85, .1, -.4), .34, .4, tag='ear', k=.03, flat=(1, 1, .1)); s.both('ear_*', H + V(.55, -.2, -.2), H + V(.75, -.45, -.3), .3, .2, tag='ear', k=.05, flat=(1, 1, .1)); s.eyes = []; s.eye(.05, .75, .02, .42); return s
    o['elephant'] = elephant, dict(fur='#77706c', leg='#6d6662', tail='#6a6460', ear='#857a75', trunk='#7b736e', tusk='#eee3c8', nose='#77706c', pat='wrinkle', c2='#a08a82'), 0
    def monkey():
        s = quad(.46, .36, .1, .095, .095, (.05, .12), .055, .08, .025, (.045, .036), (.05, .028, .022, .03), ('round', .01, .028), (.62, .015, -.35), 'paw', .035, 1.0, .6, snout_drop=.2, taper=.4); s.rod('head', s.H + V(0, .0, .045), s.H + V(0, -.03, .055), .057, .05, tag='face', k=.012, fur=0); s.eyes = []; s.eye(.0125, .36, .1, .9); return s
    o['monkey'] = monkey, dict(fur='#8f7b60', leg='#6d5a46', tail='#7d6a52', ear='#b98a76', nose='#8a5a4c', face='#b27f6c', pat='belly', c2='#cfc0a6'), .025
    def turtle():
        s = Shape(); s.h = .22; s.bone('root', -1, (0, .1, 0)); s.bone('hips', 0, (0, .1, -.12)); s.bone('chest', 0, (0, .1, .1)); s.bone('neck', 2, (0, .1, .17)); s.bone('head', 3, (0, .14, .27)); s.bone('jaw', 4, (0, .13, .29))
        s.rod('root', (0, .115, -.06), (0, .115, .05), .15, .15, tag='shell', k=.02, flat=(1, .72, 1.12), fur=0); s.rod('root', (0, .075, -.08), (0, .075, .07), .15, .15, tag='plate', k=.012, flat=(1, .32, 1.15), fur=0); s.rod('neck', (0, .09, .15), (0, .13, .25), .035, .03, k=.02, tag='skin'); s.rod('head', (0, .14, .27), (0, .135, .32), .04, .028, k=.015, tag='skin'); s.H = V(0, .14, .27)
        for f, z, P in (('f', .11, 2), ('b', -.13, 1)):
            for sd, x in (('l', 1), ('r', -1)): i = len(s.bones); s.bone(f'{f}{sd}1', P, (x * .1, .08, z)); s.bone(f'{f}{sd}2', i, (x * .15, .05, z)); s.bone(f'{f}{sd}3', i + 1, (x * .16, .02, z)); s.rod(f'{f}{sd}1', (x * .1, .075, z), (x * .155, .045, z), .036, .03, k=.02, tag='skin'); s.rod(f'{f}{sd}3', (x * .155, .045, z), (x * .165, .018, z + .015), .03, .024, k=.012, tag='skin')
        s.rod('hips', (0, .07, -.2), (0, .05, -.28), .018, .005, tag='skin', k=.02); s.eye(.0085, .7, .3, .55); return s
    o['turtle'] = turtle, dict(fur='#5d6b3a', skin='#6f7c4a', shell='#5a4a2c', plate='#c4ad70', pat='shell', c2='#8f7a3e'), 0
    def bird(sz, beak, bl, bd, tl, legc=1, fat=1.):
        s = Shape(); s.h = .26 * sz; P = lambda *a: V(*a) * sz
        s.bone('root', -1, P(0, .16, 0)); s.bone('hips', 0, P(0, .15, -.06)); s.bone('chest', 0, P(0, .17, .05)); s.bone('neck', 2, P(0, .2, .08)); s.bone('head', 3, P(0, .25, .11)); s.bone('jaw', 4, P(0, .24, .14)); s.bone('wing_l', 2, P(.05, .19, .05)); s.bone('wing_r', 2, P(-.05, .19, .05)); s.bone('tail1', 1, P(0, .14, -.1)); s.bone('bl1', 1, P(.028, .11, -.01)); s.bone('br1', 1, P(-.028, .11, -.01)); s.bone('bl3', 9, P(.03, .02, .0)); s.bone('br3', 10, P(-.03, .02, .0))
        s.rod('root', P(0, .15, -.05), P(0, .17, .05), .05 * sz * fat, .058 * sz * fat, k=.03 * sz); s.rod('hips', P(0, .145, -.05), P(0, .135, -.12), .04 * sz * fat, .02 * sz, k=.03 * sz); s.rod('neck', P(0, .18, .06), P(0, .235, .1), .042 * sz, .034 * sz, k=.03 * sz); s.rod('head', P(0, .25, .11), P(0, .25, .125), .037 * sz, .033 * sz, k=.01 * sz); s.H = P(0, .25, .11)
        s.rod('head', P(0, .248, .135), P(0, .243 - bd * .6, .145 + bl), .017 * sz, .005 * sz, tag='beak', k=.005 * sz, flat=(.7, 1, 1)); s.rod('jaw', P(0, .236, .137), P(0, .235 - bd * .4, .137 + bl * .6), .01 * sz, .004 * sz, tag='beak', k=.004 * sz)
        s.rod('tail1', P(0, .135, -.1), P(0, .12, -.13 - tl), .022 * sz, .026 * sz, tag='tail', k=.02 * sz, flat=(1.3, .3, 1))
        for n, x in (('l', 1), ('r', -1)): s.rod(f'wing_{n}', P(x * .054, .175, .05), P(x * .05, .14, -.13), .038 * sz, .012 * sz, tag='wing', k=.008 * sz, flat=(.35, 1, 1)); s.rod(f'b{n}1', P(x * .028, .12, -.01), P(x * .03, .06, -.012), .018 * sz, .007 * sz, tag='fur', k=.012 * sz); s.rod(f'b{n}3', P(x * .03, .06, -.012), P(x * .03, .008, 0), .0055 * sz, .005 * sz, tag='foot', k=.003 * sz, fur=0); [s.rod(f'b{n}3', P(x * .03, .007, 0), P(x * (.03 + dx), .005, dz), .0055 * sz, .0035 * sz, tag='foot', k=.003 * sz, fur=0) for dx, dz in ((0, .038), (.018, .03), (-.018, .03), (0, -.025))]
        s.eye(.0075 * sz, .75, .2, .45); return s
    o['crow'] = lambda: bird(1.25, 0, .045, .01, .06), dict(fur='#16161b', wing='#101118', tail='#101118', beak='#1c1a1a', foot='#222020', pat='crow', c2='#4a4a52'), .004
    o['parrot'] = lambda: bird(1.05, 0, .02, .035, .13), dict(fur='#3fa334', wing='#2b8a2c', tail='#2f8f6a', beak='#c8281e', foot='#8a7a70', pat='parrot', c2='#d2425c'), .004
    def hen():
        s = bird(1.7, 0, .022, .01, .03, fat=1.35); z = 1.7
        for i, a in enumerate((.09, .11, .125)): s.rod('head', V(0, .285, a) * z, V(0, .305 - .004 * i, a - .004) * z, .0095 * z, .006 * z, tag='comb', k=.006, fur=0, flat=(.5, 1, 1))
        s.rod('jaw', V(0, .225, .13) * z, V(0, .205, .132) * z, .008 * z, .009 * z, tag='comb', k=.004, fur=0, flat=(.6, 1, 1)); s.rod('tail1', V(0, .15, -.09) * z, V(0, .22, -.17) * z, .03 * z, .03 * z, tag='tail', k=.04, flat=(.4, 1, 1)); return s
    o['hen'] = hen, dict(fur='#8f4a22', wing='#6e3516', tail='#2a2220', beak='#c99a3c', foot='#c99a3c', comb='#c0221c', pat='crow', c2='#c98a4a'), .008
    return o


rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(p, f, seed=0):
    r = np.random.default_rng(seed); o = 0
    for k in range(7): d = r.normal(0, 1, 3); o = o + np.sin(p @ d * f + r.uniform(0, 6.3) + 1.3 * np.sin(p @ r.normal(0, 1, 3) * f * .8))
    return o / 3.2


def colours(s, c, v, n, tags, names):
    base = np.array([rgb(c.get(t, c['fur'])) for t in names]); col = tags @ base; c2, pat = rgb(c['c2']), c['pat']; h = s.h; y, z, up = v[:, 1] / h, v[:, 2] / h, n[:, 1]; fur = tags[:, [i for i, t in enumerate(names) if t in ('fur', 'leg', 'tail', 'trunk', 'skin', 'wing')]].sum(1); mix = lambda w, k: col * (1 - (w * fur)[:, None]) + k * (w * fur)[:, None]; H = getattr(s, 'H', V(0, h, 0)); trunk = np.exp(-((v[:, 0] / h) / .02) ** 2)
    muzz = sm(0, .12 * h, v[:, 2] - H[2]) * sm(.02 * h, -.05 * h, v[:, 1] - H[1])
    if pat == 'patch': col = mix(sm(.05, .25, noise(v, 3.1, 4)) * sm(.35, .5, y), c2)
    if pat == 'grey': col = mix(np.clip(sm(.75, 1.05, y) * .6 + sm(.35, .1, y) * .4, 0, 1), c2)
    if pat in ('belly', 'fox', 'tiger'): w = np.clip(sm(-.35, -.85, up) * sm(.3, .45, y) + muzz * .9, 0, 1); col = mix(w, c2)
    if pat == 'fox': i = names.index('tail'); t = np.linalg.norm(v - s.T, axis=1); col = col * (1 - (tags[:, i] * sm(.3, .36, t))[:, None]) + c2 * (tags[:, i] * sm(.3, .36, t))[:, None]
    if pat in ('tiger', 'tabby'): f = 26 if pat == 'tiger' else 30; k = np.sin((z + .12 * noise(v, 6 / h, 2)) * f + 2.4 * np.abs(v[:, 0]) / h) + .35 * noise(v, 14 / h, 3); w = sm(.45, .75, k) * sm(-.9, -.3, up) * (1 - .6 * muzz); col = mix(w * (.95 if pat == 'tiger' else .6), rgb('#1b120d') if pat == 'tiger' else c2)
    if pat == 'bear': col = mix(sm(.5, .9, muzz), c2)
    if pat == 'wrinkle': col = col * (1 + .1 * noise(v, 9, 5)[:, None]); col = mix(sm(.75, 1.1, np.abs(noise(v, 5, 6))) * .25, c2)
    if pat == 'shell': i = names.index('shell'); a = np.abs(np.sin(v[:, 0] * 34)) * np.abs(np.sin(v[:, 2] * 30 + .8)); w = tags[:, i] * sm(.25, .6, a); col = col * (1 - w[:, None]) + c2 * w[:, None]
    if pat == 'crow': col = mix(np.exp(-((v[:, 1] - H[1] * .84) / (.1 * h)) ** 2) * sm(.02 * h, .1 * h, v[:, 2]) * .8, c2)
    if pat == 'parrot': col = mix(np.exp(-((v[:, 1] - H[1] * .9) / (.035 * h)) ** 2) * sm(0, .1 * h, v[:, 2]), c2)
    return np.clip(col * (1 + .06 * noise(v, 40 / h, 8)[:, None]), 0, 1)


def build(name, make, c, furlen, out, want=9000):
    s = make(); pts = np.array([q for r in s.rods for q in (r[1], r[2])]); rad = max(max(r[3], r[4]) * r[7].max() for r in s.rods); lo, hi = pts.min(0) - rad - .02, pts.max(0) + rad + .02; step = ((hi - lo).prod() / 1.6e6) ** (1 / 3)
    n = np.ceil((hi - lo) / step).astype(int) + 1; g = np.stack(np.meshgrid(*[lo[i] + np.arange(n[i]) * step for i in range(3)], indexing='ij'), -1).reshape(-1, 3); d = field(s, g).reshape(n); v, f, _, _ = marching_cubes(d, 0, spacing=(step,) * 3); v += lo
    import bpy
    me = bpy.data.meshes.new('m'); me.from_pydata(v.tolist(), [], f[:, ::-1].tolist()); ob = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 3; m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, want * 2 / len(f)); ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); ev.calc_loop_triangles()
    v = np.array([x.co[:] for x in ev.vertices]); f = np.array([t.vertices[:] for t in ev.loop_triangles]); e = step * .5; N = np.stack([field(s, v + np.eye(3)[i] * e) - field(s, v - np.eye(3)[i] * e) for i in range(3)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    if np.einsum('ij,ij->i', np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), N[f[:, 0]]).mean() < 0: f = f[:, ::-1]
    D = np.stack([rod_d(v, r) for r in s.rods], 1); D -= D.min(1, keepdims=True); names = sorted({r[5] for r in s.rods}); soft = np.exp(-D / (.004 * s.h + .001)); tags = np.stack([np.max([soft[:, i] for i, r in enumerate(s.rods) if r[5] == t], 0) for t in names], 1); tags /= tags.sum(1, keepdims=True)
    bn = [b[0] for b in s.bones]; bw = np.exp(-D / (.045 * s.h)); w = np.zeros((len(v), len(bn)))
    for i, r in enumerate(s.rods): w[:, bn.index(r[0])] = np.maximum(w[:, bn.index(r[0])], bw[:, i])
    i4 = np.argsort(-w, 1)[:, :4]; x = np.take_along_axis(w, i4, 1) ** 1.6; x /= x.sum(1, keepdims=True); q = np.floor(x * 255 + .5); q[:, 0] += 255 - q.sum(1); fl = (np.exp(-D / (.01 * s.h)) * [r[8] for r in s.rods]).sum(1) / np.exp(-D / (.01 * s.h)).sum(1); col = colours(s, c, v, N, tags, names)
    J = [i for i, r in enumerate(s.rods) if r[0] == 'jaw' and r[5] in ('fur', 'beak')]; Hd = [i for i, r in enumerate(s.rods) if r[0] == 'head' and r[5] in ('fur', 'beak', 'nose')]
    if J and Hd: hh = [r for r in s.rods if r[0] == 'head'][0]; w0 = np.exp(-((D[:, J].min(1) - D[:, Hd].min(1)) / (.0055 * s.h)) ** 2) * np.exp(-np.minimum(D[:, J].min(1), D[:, Hd].min(1)) / (.02 * s.h)) * sm(.35 * hh[3], .75 * hh[3], (v - s.H) @ getattr(s, 'd', V(0, 0, 1))); col = col * (1 - .8 * w0[:, None]) + rgb('#2a1210') * .8 * w0[:, None]; fl = fl * (1 - w0 * .9)
    for e in s.eyes: q0 = np.linalg.norm(v - np.array(e[:3]), axis=1) / e[3]; fl = fl * sm(1.7, 3.6, q0); w0 = sm(1.9, 1.2, q0); col = col * (1 - .75 * w0[:, None])
    v[:, 1] -= 0; arr = dict(v=v.astype('<f4'), n=np.round(N * 127).astype('i1'), c=np.round(col * 255).astype('u1'), f=np.round(np.clip(fl / 8, 0, 1) * 255).astype('u1'), tri=f.astype('<u2'), si=i4.astype('u1'), sw=q.astype('u1')); meta = dict(bones=[[b[0], b[1], *map(lambda t: round(float(t), 4), b[2])] for b in s.bones], eyes=[[round(float(t), 4) for t in e] for e in s.eyes], h=s.h, fur=furlen, arrays={}); blob = b''
    for k, a in arr.items(): a = np.ascontiguousarray(a); blob += b'\0' * (-len(blob) % 4); meta['arrays'][k] = [a.dtype.str.lstrip('<|'), len(blob), int(a.size)]; blob += a.tobytes()
    h = json.dumps(meta, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); raw = gzip.compress(struct.pack('<I', len(h)) + h + blob, 9, mtime=0); open(f'{out}/{name}.bin', 'wb').write(raw); print(name, len(v), 'points', len(raw) // 1000, 'kB', 'lowest', v[:, 1].min().round(3), flush=True)


if __name__ == '__main__':
    import os
    os.makedirs(sys.argv[1], exist_ok=True); o = species()
    for k in sys.argv[2:] or o: build(k, *o[k], sys.argv[1])
