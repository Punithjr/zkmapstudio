"""Moustache, beard, turban, sandals and jewellery, all made here."""
from tailor import *
from mathutils import Vector

SKIN = [F[i] for i in BO]
def tree(b, more=()):
    vs, fs = [tuple(x) for x in b.v[:13380]], list(SKIN)
    for u in more: o = len(vs); vs += [tuple(x) for x in u.v]; fs += [[i + o for i in q] for q in u.f]
    return BVHTree.FromPolygons(vs, fs)


def grid(P, closed_u=False, closed_v=False, su=1, sv=1):
    n, m = P.shape[:2]; f, uv = [], []
    for i in range(n if closed_u else n - 1):
        for j in range(m if closed_v else m - 1):
            a, b = (i + 1) % n, (j + 1) % m; f.append([i * m + j, i * m + b, a * m + b, a * m + j]); uv.append([(i / n * su, j / m * sv), (i / n * su, (j + 1) / m * sv), ((i + 1) / n * su, (j + 1) / m * sv), ((i + 1) / n * su, j / m * sv)])
    return Cloth(P.reshape(-1, 3), f, uv)


def join(cs):
    v, f, uv, o = [], [], [], 0
    for c in cs: v.append(c.v); f += [[i + o for i in q] for q in c.f]; uv += c.uv; o += len(c.v)
    return Cloth(np.concatenate(v), f, uv)


def pipe(path, r, seg=6, closed=False):
    p = np.array(path, float); n = len(p); r = np.broadcast_to(np.array(r, float), n); t = np.roll(p, -1, 0) - np.roll(p, 1, 0)
    if not closed: t[0], t[-1] = p[1] - p[0], p[-1] - p[-2]
    t /= np.linalg.norm(t, axis=1, keepdims=True); up = np.array([.13, .97, .21]); a = np.cross(t, up); a /= np.linalg.norm(a, axis=1, keepdims=True); b = np.cross(t, a); an = np.arange(seg) / seg * 2 * np.pi
    return grid(p[:, None] + r[:, None, None] * (a[:, None] * np.cos(an)[None, :, None] + b[:, None] * np.sin(an)[None, :, None]), closed, True)


def bead(c, r, seg=8, rings=6, squash=1):
    a, h = np.arange(seg) / seg * 2 * np.pi, np.linspace(0, np.pi, rings); return grid(np.array([[[c[0] + r * np.sin(y) * np.cos(x), c[1] + r * squash * np.cos(y), c[2] + r * np.sin(y) * np.sin(x)] for x in a] for y in h]), False, True)


def hair_cards(b, region, n, length, width, dirf, lift, seed=1, steps=3):
    """many little strips of strands growing out of the skin"""
    rng = np.random.default_rng(seed); T = tree(b); tri = tris(SKIN); c = b.v[tri].mean(1); ok = region(c) > 0; tri = tri[ok]; ar = np.linalg.norm(np.cross(b.v[tri[:, 1]] - b.v[tri[:, 0]], b.v[tri[:, 2]] - b.v[tri[:, 0]]), axis=1) * region(c[ok]); V, Fc, UV = [], [], []
    for k in rng.choice(len(tri), n, p=ar / ar.sum()):
        r = rng.dirichlet([1, 1, 1]); p = r @ b.v[tri[k]]; co, no, _, _ = T.find_nearest(Vector(p)); no = np.array(no); d = dirf(p) + rng.normal(0, .16, 3); d -= no * (d @ no); d /= np.linalg.norm(d); s = np.cross(no, d); L = length(p) * rng.uniform(.7, 1.15); w = width * rng.uniform(.8, 1.3); u0 = rng.integers(0, 4) / 4; o = len(V)
        for j in range(steps + 1):
            t = j / steps; q = p + d * L * t + no * (.004 + L * lift * np.sin(t * 2.2)); co, nn, _, _ = T.find_nearest(Vector(q)); h = (q - np.array(co)) @ np.array(nn)
            if h < .008: q = np.array(co) + np.array(nn) * .008
            for e in (-1, 1): V.append(q + s * e * w / 2 * (1 - .25 * t))
        for j in range(steps): Fc.append([o + 2 * j, o + 2 * j + 1, o + 2 * j + 3, o + 2 * j + 2]); UV.append([(u0, 1 - j / steps), (u0 + .25, 1 - j / steps), (u0 + .25, 1 - (j + 1) / steps), (u0, 1 - (j + 1) / steps)])
    return Cloth(V, Fc, UV)


tache = lambda c: ((c[:, 1] > 7.645) & (c[:, 1] < 7.775) & (abs(c[:, 0]) < .3) & (c[:, 2] > 1.36) & (c[:, 1] < 7.79 - .28 * abs(c[:, 0]))) * 1.
def beard_area(c):
    x, y, z = abs(c[:, 0]), c[:, 1], c[:, 2]; line = 7.52 + np.clip((x - .3) / .35, 0, 1) * .75; under = z > .62 + np.clip(7.15 - y, 0, 1) * 1.2
    a = (y < line) & (y > 6.95) & under & (z > .5) & ~((y > 7.36) & (x < .2)); lip = (x < .34) & (x > .24) & (y > 7.4) & (y < 7.72) & (z > 1.3); return (a | lip) * 1. * np.clip((line - y) / .12 + .35, .2, 1)
def side(p, down): return np.array([np.sign(p[0] + 1e-4) * (1 if abs(p[0]) > .03 else .35), -down, -.25 * abs(p[0])])


def moustache(b, long=1, n=460):
    return hair_cards(b, tache, n, lambda p: (.09 + .3 * abs(p[0]) * max(1 - abs(p[0]) * 1.2, .3)) * long, .03, lambda p: side(p, .75 if long <= 1 else .42), .07 if long <= 1 else .11, 3)
def beard(b, L=.13, n=1900):
    down = lambda p: np.array([.15 * np.sign(p[0]), -1, .1 if p[1] < 7.3 else -.05]); return join([hair_cards(b, beard_area, n, lambda p: L * (1 + (.8 if p[1] < 7.35 and abs(p[0]) < .4 else 0)), .04, down, .05, 5), moustache(b, .9, 420)])


def turban(b, turns=9):
    """cloth wound round the head"""
    T = tree(b); top_y = b.v[:13380, 1].max(); c = np.array([0, top_y - 1.05, .42]); n, m = 72, 40; P = np.zeros((n, m, 3))
    for i in range(n):
        a = 2 * np.pi * i / n; low = .28 + .16 * np.cos(a)   # higher over the brow, lower at the back
        for j in range(m):
            e = low + (np.pi / 2 - low) * j / (m - 1); d = np.array([np.sin(a) * np.cos(e), np.sin(e), np.cos(a) * np.cos(e)]); hit, _, _, r = T.ray_cast(Vector(c + d * 3), Vector(-d), 3); r = 3 - r if r else .8
            wrap = (e - low) * turns / 1.3 + .35 * np.sin(a) * np.cos(e); fold = abs(np.sin(wrap * np.pi)) ** .6
            P[i, j] = c + d * (r + .06 + (.2 * np.cos((e - low) * .95)) * min(1, .25 + j / 5) + .055 * fold)
    return grid(P, True, False, 6, 4)


def sandals(b):
    fl = b.floor; out = []
    for s in (1, -1):
        p = b.v[:13380]; q = p[(p[:, 0] * s > 0) & (p[:, 1] < fl + .35)]
        from scipy.spatial import ConvexHull
        h = q[:, [0, 2]]; h = h[ConvexHull(h).vertices]; c = h.mean(0); L = np.r_[h, h[:1]]; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]; t = np.linspace(0, d[-1], 41)[:-1]; o = np.c_[np.interp(t, d, L[:, 0]), np.interp(t, d, L[:, 1])]
        for _ in range(2): o = (np.roll(o, 1, 0) + np.roll(o, -1, 0) + 2 * o) / 4
        o = c + (o - c) * 1.05; lay = lambda k, y: np.c_[c[0] + (o[:, 0] - c[0]) * k, np.full(40, y), c[1] + (o[:, 1] - c[1]) * k]
        out.append(grid(np.array([lay(.0, fl - .012), lay(.98, fl - .012), lay(1, fl - .03), lay(1, fl - .16), lay(.98, fl - .18), lay(0, fl - .18)]), False, True))
        z0, z1 = h[:, 1].min(), h[:, 1].max(); T = tree(b)
        for zc, w, tilt in ((z0 + (z1 - z0) * .69, .2, .12), (z0 + (z1 - z0) * .52, .13, -.1)):
            R = []
            for a in np.linspace(-.12, np.pi + .12, 26):
                row = []
                for e in (-1, -.4, .4, 1):
                    z = zc + e * w + tilt * np.cos(a); x0 = q[abs(q[:, 2] - z) < .15][:, 0]; mid, hw = (x0.min() + x0.max()) / 2, (x0.max() - x0.min()) / 2; o3 = Vector((mid, fl + .12, z)); d3 = Vector((np.cos(a), max(np.sin(a), -.1), 0)).normalized(); far = o3 + d3 * 2; hit = T.ray_cast(far, -d3, 2)[0]; hit = hit if hit is not None else o3 + d3 * hw; row.append(np.array(hit) + np.array(d3) * .035)
                R.append(row)
            out.append(grid(np.array(R)))
    return join(out)


def round_neck(b, over, front_y, side_x=.62, back=.35, gap=.05, n=64):
    """a chain lying on the chest: points of a loop pushed onto the skin or the clothes"""
    T = tree(b, over); nk = b.neck; ray = lambda o, d: (lambda h: np.array(h) if h is not None else None)(T.ray_cast(Vector(np.array(o) + np.array(d) * 4), Vector(-np.array(d)), 4)[0])
    A = ray([0, nk[1] + back, nk[2]], [0, 0, -1.]); Z = ray([0, front_y, nk[2]], [0, 0, 1.]); e2 = Z - A; e2 /= np.linalg.norm(e2); c = A + e2 * ((nk[2] + .25 - A[2]) / e2[2]); pts = []  # a tilted ring: high behind the neck, low on the chest
    for k in range(n):
        a = 2 * np.pi * k / n; d = np.array([np.sin(a), 0, 0]) + e2 * np.cos(a); q = ray(c, d); q = c + d if q is None else q; pts.append(q + d * gap)
    p = np.array(pts)
    for _ in range(14): p = (np.roll(p, 1, 0) + np.roll(p, -1, 0) + 2 * p) / 4
    return p


def necklace(b, over):
    q = round_neck(b, over, b.neck[1] - .4, back=.2, gap=.07); p = q[0]
    return join([pipe(q, .035, 6, True), bead(p + [0, -.16, .03], .085, 10, 7, .9)] + [bead(x + [0, -.045, .01], .042, 6, 5) for x in list(q[:14]) + list(q[-13:])])


def earrings(b):
    out = []
    for s in (1, -1):
        e = b.v[[i for i in range(13380) if .6 < b.v[i, 0] * s < .9 and b.eye[1] - .55 < b.v[i, 1] < b.eye[1] - .1 and .2 < b.v[i, 2] < .8]]; p = e[e[:, 1].argmin()] + [s * .035, .045, .03]; r = np.linspace(0, 1, 7); a = np.arange(12) / 12 * 2 * np.pi
        bell = np.array([[[p[0] + np.sin(x * np.pi / 2) * .11 * np.cos(t), p[1] - .16 - .13 * (1 - np.cos(x * np.pi / 2)), p[2] + np.sin(x * np.pi / 2) * .11 * np.sin(t)] for t in a] for x in r]); out += [bead(p, .055), pipe([p, p - [0, .08, 0], p - [0, .17, 0]], .015), grid(bell, False, True)] + [bead(bell[-1, k] - [0, .025, 0], .02, 5, 4) for k in range(0, 12, 2)]
    return join(out)


def bangles(b, n=5):
    out = []
    for s in (1, -1):
        w, e = b.wr * [s, 1, 1], b.el * [s, 1, 1]; ax = (w - e) / np.linalg.norm(w - e); u = np.cross(ax, [0, 0, 1.]); u /= np.linalg.norm(u); v = np.cross(ax, u); T = tree(b)
        for k in range(n):
            c = w - ax * (.22 + k * .085); R = []
            for a in np.arange(28) / 28 * 2 * np.pi: d = u * np.cos(a) + v * np.sin(a); h = T.ray_cast(Vector(c + d * 1.2), Vector(-d), 1.2)[0]; R.append(np.linalg.norm(np.array(h) - c) if h is not None else .3)
            r = max(R) + .025; out.append(pipe([c + (u * np.cos(a) + v * np.sin(a)) * r for a in np.arange(28) / 28 * 2 * np.pi], .03, 6, True))
    return join(out)


def forehead(b, kind):
    T = tree(b); y0 = b.eye[1]
    def patch(x0, x1, y0, y1, n, m, rnd=False):
        P = np.zeros((n, m, 3))
        for i in range(n):
            for j in range(m):
                if rnd: r, a = i / (n - 1), 2 * np.pi * j / m; x, y = (x0 + x1) / 2 + (x1 - x0) / 2 * r * np.cos(a), (y0 + y1) / 2 + (y1 - y0) / 2 * r * np.sin(a)
                else: x, y = x0 + (x1 - x0) * i / (n - 1), y0 + (y1 - y0) * j / (m - 1)
                h, no, _, _ = T.ray_cast(Vector((x, y, 4)), Vector((0, 0, -1)), 5); P[i, j] = np.array(h) + np.array(no) * (.012 if not rnd or i < n - 1 else .004)
        return grid(P, False, rnd)
    if kind == 'bindi': return patch(-.04, .04, y0 + .24, y0 + .32, 5, 16, True)
    if kind == 'tilaka': return patch(-.022, .022, y0 + .2, y0 + .52, 5, 12)
    return join([patch(-.36, .36, y0 + h, y0 + h + .05, 30, 3) for h in (.36, .45, .54)] + [patch(-.045, .045, y0 + .43, y0 + .52, 5, 14, True)])
