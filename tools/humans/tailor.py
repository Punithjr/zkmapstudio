"""Cuts and drapes the Indian clothes that no free pack has (saree, panche, kurta, ...).
Patterns start from MakeHuman's body-following helper mesh, Blender's cloth solver drapes them,
and the result is hung back on the base mesh so it follows every body shape."""
import sys
import numpy as np
import bpy
from mathutils.bvhtree import BVHTree
from core import *

TI = GRP['helper-tights']; SK = GRP['helper-skirt']; BO = GRP['body']
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


class Cloth:
    """v positions, f polygons, uv per corner, fields per vertex (hem distance, ...)"""
    def __init__(s, v, f, uv=None, **fld): s.v, s.f, s.uv, s.fld = np.array(v, float), [list(q) for q in f], uv, {k: np.array(x, float) for k, x in fld.items()}

    def compact(s):
        u = sorted({i for q in s.f for i in q}); m = {o: n for n, o in enumerate(u)}
        s.v = s.v[u]; s.fld = {k: x[u] for k, x in s.fld.items()}; s.f = [[m[i] for i in q] for q in s.f]; return s

    def clip(s, d, keep_both=False):
        """keeps d >= 0; cuts through the polygons. With keep_both returns a side per face instead."""
        d = np.where(np.abs(d) < 1e-6, 1e-6, d); v, fl = list(s.v), {k: list(x) for k, x in s.fld.items()}; cut = {}; F2, U2, side = [], [], []
        def mid(a, b):
            k = (min(a, b), max(a, b)); t = d[k[0]] / (d[k[0]] - d[k[1]])
            if k not in cut:
                cut[k] = len(v); v.append(s.v[k[0]] * (1 - t) + s.v[k[1]] * t)
                for n in fl: fl[n].append(s.fld[n][k[0]] * (1 - t) + s.fld[n][k[1]] * t)
            return cut[k], (t if k[0] == a else 1 - t)
        for n, q in enumerate(s.f):
            for sg in ((1, -1) if keep_both else (1,)):
                o, ou = [], []; uq = s.uv[n] if s.uv else [(0, 0)] * len(q)
                for i in range(len(q)):
                    a, b, ua, ub = q[i], q[(i + 1) % len(q)], np.array(uq[i]), np.array(uq[(i + 1) % len(q)])
                    if d[a] * sg > 0: o.append(a); ou.append(tuple(ua))
                    if d[a] * d[b] < 0: c, t = mid(a, b); o.append(c); ou.append(tuple(ua * (1 - t) + ub * t))
                if len(o) > 2: F2.append(o); U2.append(ou); side.append(0 if sg > 0 else 1)
        s.v, s.f, s.uv, s.fld = np.array(v), F2, (U2 if s.uv else None), {k: np.array(x) for k, x in fl.items()}
        return np.array(side) if keep_both else s.compact()

    def normals(s):
        n = np.zeros_like(s.v)
        for q in s.f:
            for i in range(1, len(q) - 1):
                c = np.cross(s.v[q[i]] - s.v[q[0]], s.v[q[i + 1]] - s.v[q[0]])
                for k in (q[0], q[i], q[i + 1]): n[k] += c
        return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)

    def nb(s):
        o = [set() for _ in s.v]
        for q in s.f:
            for i in range(len(q)): o[q[i]].add(q[i - 1]); o[q[i - 1]].add(q[i])
        return [list(x) for x in o]

    def smooth(s, n, k=.5, w=None):
        nb = s.nb()
        for _ in range(n):
            a = np.array([s.v[x].mean(0) if x else s.v[i] for i, x in enumerate(nb)]); s.v += (a - s.v) * k * (1 if w is None else w[:, None])
        return s

    def edge(s):
        c = {}
        for q in s.f:
            for i in range(len(q)): k = tuple(sorted((q[i - 1], q[i]))); c[k] = c.get(k, 0) + 1
        return [k for k, n in c.items() if n == 1]


class Body:
    def __init__(s, g):
        s.g = g; s.v = body(g)
        j = lambda b: s.v[bone_verts(b)].mean(0)
        s.sh, s.el, s.wr = j('upperarm_l'), j('lowerarm_l'), j('hand_l'); s.neck, s.hip, s.knee, s.ank = j('neck_01'), j('thigh_l'), j('calf_l'), j('foot_l')
        s.crotch = s.v[[i for i in range(13380) if abs(s.v[i, 0]) < .05 and s.hip[1] - 2 < s.v[i, 1] < s.hip[1]], 1].min(); s.floor = s.v[:13380, 1].min()
        s.tree = BVHTree.FromPolygons([tuple(x) for x in s.v], [F[i] for i in BO])
        s.waist = s.hip[1] + (1.35 if g == 'female' else .9)
        s.eye = s.v[JOINT['joint-l-eye']].mean(0)

    def arm(s, v):
        """how far along the arm: 0 shoulder, 1 elbow, 2 wrist (both sides), and the angle round it"""
        p = v.copy(); p[:, 0] = abs(p[:, 0]); a, b = s.el - s.sh, s.wr - s.el
        t1 = ((p - s.sh) @ a) / (a @ a); t2 = ((p - s.el) @ b) / (b @ b); t = np.where(t2 > 0, 1 + t2, np.minimum(t1, 1))
        ax = np.where((t2 > 0)[:, None], b / np.linalg.norm(b), a / np.linalg.norm(a)); o = np.where((t2 > 0)[:, None], s.el, s.sh); r = p - o; r = r - (r * ax).sum(1)[:, None] * ax
        z = np.array([0, 0, 1.]); up = np.cross(z, ax); ang = np.arctan2(r[:, 2], (r * up).sum(1)); far = np.linalg.norm(r, axis=1)
        return t, ang, far, abs(v[:, 0]) > s.sh[0] * .62


def tights(b, part):
    """the helper suit round the body: part 'top' or 'legs'"""
    c = Cloth(b.v, [F[i] for i in TI]).compact(); t, _, far, side = b.arm(c.v); low = c.v[:, 1]
    arm = side & (t > .0) & (far < 1.4) & (low > b.crotch)
    return c, t, arm


def uv_of(b, c):
    """flat pattern coordinates in decimetres: round the body and round each sleeve"""
    t, ang, _, side = b.arm(c.v); L = (np.linalg.norm(b.el - b.sh), np.linalg.norm(b.wr - b.el)); th = np.arctan2(c.v[:, 0], c.v[:, 2] - .1); uv = []
    for q in c.f:
        sleeve = np.mean(t[q]) > .12 and np.all(side[q]) and np.mean(c.v[q][:, 1]) > b.waist
        if sleeve: a = ang[q].copy(); w = t[q]; h = np.where(w < 1, w * L[0], L[0] + (w - 1) * L[1]); R = .55
        else: a = th[q].copy(); h = -c.v[q][:, 1]; R = 1.45
        for i in range(1, len(a)):
            while a[i] - a[0] > np.pi: a[i] -= 2 * np.pi
            while a[i] - a[0] < -np.pi: a[i] += 2 * np.pi
        uv.append([(x * R, -y) for x, y in zip(a, h)])
    return uv


def ring(b, y, n, ease, side_y=.35):
    """convex outline of the body (no arms) at a height, as n points by angle"""
    from scipy.spatial import ConvexHull
    body_only = b.v[sorted({i for f in TI for i in F[f]})]; t, _, far, sd = b.arm(body_only); q = body_only[~(sd & (t > .05) & (far < 1.25) & (body_only[:, 1] > b.hip[1] + .6))]; q = q[abs(q[:, 1] - y) < side_y][:, [0, 2]]
    h = q[ConvexHull(q).vertices]; c = np.array([0, (h[:, 1].max() + h[:, 1].min()) / 2]); o = []
    for k in range(n):
        a = 2 * np.pi * k / n; d = np.array([np.sin(a), np.cos(a)]); best = 0
        for i in range(len(h)):
            p0, p1 = h[i] - c, h[(i + 1) % len(h)] - c; e = p1 - p0; m = np.array([d, -e]).T
            if abs(np.linalg.det(m)) < 1e-9: continue
            r, u = np.linalg.solve(m, p0)
            if -1e-6 <= u <= 1 + 1e-6 and r > best: best = r
        o.append(c + d * (best + ease))
    return np.array(o)


def tube(b, y0, y1, n, rows, ease, flare, pleat=0, front=.6, power=1.0):
    """a skirt: rings from the waist down, never narrower than what is above it"""
    base = ring(b, y0, n, ease); c = base.mean(0); rad = np.linalg.norm(base - c, axis=1); d = (base - c) / rad[:, None]; V, Fc, UV, hem = [], [], [], []
    ang = np.array([2 * np.pi * k / n for k in range(n)]); fr = np.exp(-(np.angle(np.exp(1j * ang)) / front) ** 2)
    for r in range(rows + 1):
        s = r / rows; y = y0 + (y1 - y0) * s
        if y > b.crotch - 1: rad = np.maximum(rad, np.linalg.norm(ring(b, y, n, ease) - c, axis=1))
        q = rad + flare * s ** power + pleat * fr * np.sin(ang * 26) * (.35 + .65 * s) * min(1, s * 6) + pleat * fr * .6 * min(1, s * 4)
        for k in range(n): p = c + d[k] * q[k]; V.append([p[0], y, p[1]]); hem.append(y - y1)
    L = 2 * np.pi * rad.mean()
    for r in range(rows):
        for k in range(n):
            k2 = (k + 1) % n; Fc.append([r * n + k, (r + 1) * n + k, (r + 1) * n + k2, r * n + k2]); u0, u1 = k / n * L, (k + 1) / n * L; v0, v1 = -(y0 - y1) * r / rows, -(y0 - y1) * (r + 1) / rows; UV.append([(u0, v0), (u0, v1), (u1, v1), (u1, v0)])
    return Cloth(V, Fc, UV, hem=hem, top=[r // n for r in range(len(V))])


def drape(b, c, pin, frames=45, over=(), thick=.06, stiff=5, mass=.25, sub=0, shrink=0):
    """Blender cloth: pin is 0..1 per vertex, over = clothes underneath"""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.gravity = (0, -9.81, 0); sc.frame_end = frames
    def mesh(name, v, f):
        m = bpy.data.meshes.new(name); m.from_pydata([tuple(x / 10) for x in v], [], f); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o); return o
    solids = [mesh('body', b.v[:13380], [F[i] for i in BO])] + [mesh('under', u.v, u.f) for u in over]
    for o in solids:
        o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = .004; o.collision.cloth_friction = 12; o.collision.use_culling = False
    o = mesh('cloth', c.v, c.f); g = o.vertex_groups.new(name='pin')
    for i, w in enumerate(pin):
        if w > 0: g.add([i], float(w), 'REPLACE')
    m = o.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = 7; s.mass = mass; s.tension_stiffness = s.compression_stiffness = stiff * 3; s.shear_stiffness = stiff; s.bending_stiffness = .4; s.air_damping = 2.5; s.vertex_group_mass = 'pin'; s.pin_stiffness = 1; s.shrink_min = shrink
    m.collision_settings.distance_min = thick / 10; m.collision_settings.collision_quality = 3; m.point_cache.frame_end = frames
    for f in range(1, frames + 1): sc.frame_set(f)
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); c.v = np.array([x.co[:] for x in e.data.vertices]) * 10
    assert np.isfinite(c.v).all() and abs(c.v).max() < 20, 'cloth exploded'
    return c


def subdivide(c):
    """one smooth subdivision that keeps uv and fields"""
    bpy.ops.wm.read_factory_settings(use_empty=True); m = bpy.data.meshes.new('m'); m.from_pydata([tuple(x) for x in c.v], [], c.f); o = bpy.data.objects.new('m', m); bpy.context.scene.collection.objects.link(o); ul = m.uv_layers.new(name='u'); k = 0
    for q in c.uv:
        for p in q: ul.data[k].uv = p; k += 1
    for n, x in c.fld.items(): m.attributes.new(n, 'FLOAT', 'POINT').data.foreach_set('value', x)
    s = o.modifiers.new('s', 'SUBSURF'); s.levels = 1; s.boundary_smooth = 'PRESERVE_CORNERS'; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; ul = e.uv_layers[0].data
    f = [list(p.vertices) for p in e.polygons]; uv = [[tuple(ul[i].uv) for i in p.loop_indices] for p in e.polygons]
    return Cloth([v.co[:] for v in e.vertices], f, uv, **{n: [d.value for d in e.attributes[n].data] for n in c.fld})


def push_out(b, c, gap, tree=None):
    """nothing may sink into the body (or the cloth below)"""
    from mathutils import Vector
    for i, p in enumerate(c.v):
        co, no, _, d = (tree or b.tree).find_nearest(Vector(p), 1.5)
        if co is None: continue
        h = (Vector(p) - co).dot(no)
        if h < gap: c.v[i] = np.array(co + no * max(gap, 0) + (Vector(p) - co - no * h) * .5)
    return c


# ---------------------------------------------------------------- patterns
def top(b, sleeve, y_low, ease, neck=(.55, .75, 1.0), v_neck=0, flare=0, hem_sleeve=True, belly=0):
    """shirt, blouse or kurta body. sleeve: 1 = elbow, 2 = wrist"""
    c, t, arm = tights(b, 'top'); front = c.v[:, 2] > b.neck[2]
    # neck hole: an ellipse round the neck, deeper in front
    n = b.neck; dx, dy = c.v[:, 0] / (neck[0] + .0), (n[1] + .35 - c.v[:, 1]); deep = np.where(front, neck[2], neck[1]); hole = np.sqrt(dx ** 2 + (dy / deep) ** 2) - 1
    if v_neck: hole = np.where(front, np.minimum(hole, 99), hole); hole = np.where(front & (dy > 0), abs(dx) * 1.35 + dy / (deep + v_neck) - 1, hole)
    hole = np.where(arm, 1, hole); c.fld = dict(neck=hole, cuff=np.where(arm, sleeve - t, 9), low=np.where(arm, 9, c.v[:, 1] - y_low))
    c.clip(c.fld['neck']); c.clip(c.fld['cuff']); c.clip(c.fld['low']); c.uv = uv_of(b, c)
    nrm = c.normals(); L = np.linalg.norm(b.el - b.sh); c.fld['cuff'] = c.fld['cuff'] * L; c.fld['neck'] = np.maximum(c.fld['neck'], 0) * .6
    c.v += nrm * ease; t2, _, _, _ = b.arm(c.v); c = subdivide(c); c.smooth(4, .5, sm(.02, .3, np.minimum(np.minimum(c.fld['neck'], c.fld['cuff']), c.fld['low']))); return c


def extend(b, c, y1, rows, flare, slit=None, ease=.12):
    """lengthens a top downwards from its hem (kurta, frock)"""
    e = [k for k in c.edge() if c.fld['low'][k[0]] < 1e-3 and c.fld['low'][k[1]] < 1e-3]; nx = {}
    for x, y in e: nx.setdefault(x, []).append(y); nx.setdefault(y, []).append(x)
    s = min(nx, key=lambda i: (abs(c.v[i, 0]), -c.v[i, 2])); lp = [s]; p = None
    while True:
        q = [i for i in nx[lp[-1]] if i != p][0]; p = lp[-1]
        if q == s: break
        lp.append(q)
    P = c.v[lp]
    if np.cross(P[1] - P[0], [0, 1, 0])[2] < 0 and False: lp.reverse()
    n = len(lp); cen = P.mean(0); y0 = P[:, 1].mean(); V, Fc, UV = list(c.v), list(c.f), list(c.uv); fld = {k: list(x) for k, x in c.fld.items()}; d = (P - cen)[:, [0, 2]]; rad = np.linalg.norm(d, axis=1); d = d / rad[:, None]; prev = lp
    arc = np.arctan2(P[:, 0], P[:, 2] - .1); hull = [ring(b, y0 + (y1 - y0) * r / rows, 72, ease) for r in range(rows + 1) if y0 + (y1 - y0) * r / rows > b.crotch - 1.2]
    for r in range(1, rows + 1):
        y = y0 + (y1 - y0) * r / rows
        if r < len(hull):
            h = hull[r] - cen[[0, 2]]; ha, hr = np.arctan2(h[:, 0], h[:, 1]), np.linalg.norm(h, axis=1); o = np.argsort(ha); rad = np.maximum(rad, np.interp(np.arctan2(d[:, 0], d[:, 1]), ha[o], hr[o], period=2 * np.pi))
        new = []
        for k in range(n):
            p = cen[[0, 2]] + d[k] * (rad[k] + flare * (r / rows)); new.append(len(V)); V.append(np.array([p[0], y, p[1]]))
            for f in fld: fld[f].append(9.)
            fld['low'][-1] = y - y1
        for k in range(n):
            k2 = (k + 1) % n; q = [prev[k], prev[k2], new[k2], new[k]]
            if slit is not None and y < slit and min(abs(abs(arc[k]) - np.pi / 2), abs(abs(arc[k2]) - np.pi / 2)) < .03 and (abs(arc[k]) - np.pi / 2) * (abs(arc[k2]) - np.pi / 2) <= 0: continue
            a = arc[k], arc[k2]; a = (a[0], a[1] + (2 * np.pi if a[1] - a[0] < -np.pi else -2 * np.pi if a[1] - a[0] > np.pi else 0)); h0, h1 = V[prev[k]][1], y
            Fc.append(q); UV.append([(a[0] * 1.45, h0), (a[1] * 1.45, h0), (a[1] * 1.45, h1), (a[0] * 1.45, h1)])
        prev = new
    L = np.array(fld['low'])
    for i in range(len(c.v)): L[i] = L[i] + (y0 - y1) if L[i] < 8 else 9
    fld['low'] = L; o = Cloth(V, Fc, UV, **fld); a = sum(q0 @ q1 for q0, q1 in [(np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]]), (V[q[0]] - cen) * [1, 0, 1]) for q in Fc[len(c.f):]])
    if a < 0:
        for i in range(len(c.f), len(o.f)): o.f[i].reverse(); o.uv[i].reverse()
    return o


def legs(b, y_low, ease, wide=0):
    """trousers, shorts, leggings"""
    c, t, arm = tights(b, 'legs'); y = c.v[:, 1]; c.fld = dict(low=y - y_low, waist=b.waist + .3 - y); c.fld['waist'] = np.where(arm, -1, c.fld['waist']); c.clip(c.fld['waist']); c.clip(c.fld['low'])
    th = np.arctan2(c.v[:, 0] - np.sign(c.v[:, 0]) * b.hip[0] * .9, c.v[:, 2] + .1); c.uv = []
    for q in c.f:
        a = th[q].copy()
        for i in range(1, len(a)): a[i] += -2 * np.pi * np.round((a[i] - a[0]) / (2 * np.pi))
        c.uv.append([(x * .85, h) for x, h in zip(a, c.v[q][:, 1])])
    nrm = c.normals(); s = sm(b.hip[1] - .5, y_low, c.v[:, 1]) if wide else 0; s = np.clip((b.hip[1] - c.v[:, 1]) / (b.hip[1] - y_low), 0, 1); c.v += nrm * (ease + wide * s)[:, None]
    c = subdivide(c); c.smooth(3, .5, sm(.02, .3, np.minimum(c.fld['low'], c.fld['waist']))); return c


def sash(b, inner, outer, under, folds=5, amp=.07, n=80, m=22, gap=.12, tight=()):
    """a cloth strip between two edge lines (rough points outside the body), laid on whatever is below it"""
    from mathutils import Vector
    from scipy.interpolate import PchipInterpolator as P
    vs, fs, o = [], [], 0
    for v, f in [(b.v[:13380], [F[i] for i in BO])] + [(u.v, u.f) for u in under]: vs += [tuple(x) for x in v]; fs += [[i + o for i in q] for q in f]; o += len(v)
    T = BVHTree.FromPolygons(vs, fs); k = np.arange(len(inner)); s = np.linspace(0, len(inner) - 1, n); A, B = P(k, np.array(inner, float))(s), P(k, np.array(outer, float))(s); V = np.zeros((n, m, 3))
    wide = np.linalg.norm(A - B, axis=1); widest = wide.max()
    for i in range(n):
        for j in range(m): V[i, j] = A[i] + (B[i] - A[i]) * j / (m - 1)
    def lay(V, g):
        O = V.copy()
        for i in range(n):
            for j in range(m):
                co, no, _, d = T.find_nearest(Vector(V[i, j])); h = (Vector(V[i, j]) - co).dot(no)
                O[i, j] = np.array(co + no * g) if (i / (n - 1) * (len(inner) - 1)) < tight[1] and (i / (n - 1) * (len(inner) - 1)) > tight[0] else (np.array(co + no * g) if h < g else V[i, j])
        return O
    V = lay(V, gap)
    for _ in range(6):
        Q = V.copy(); Q[1:-1] = (V[:-2] + V[2:] + 2 * V[1:-1]) / 4; Q[:, 1:-1] = (Q[:, :-2] + Q[:, 2:] + 2 * Q[:, 1:-1]) / 4; V = lay(Q, gap)
    # gathered where the strip is narrow
    for i in range(n):
        for j in range(m):
            co, no, _, _ = T.find_nearest(Vector(V[i, j])); V[i, j] += np.array(no) * amp * (1 - .6 * wide[i] / widest) * (1 + np.sin(j / (m - 1) * folds * 2 * np.pi))
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(V[:, m // 2], axis=0), axis=1))]; Fc, UV = [], []; WW = widest
    for i in range(n - 1):
        for j in range(m - 1): Fc.append([i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j]); u = lambda a, c: (c / (m - 1) * WW, L[a]); UV.append([u(i, j), u(i, j + 1), u(i + 1, j + 1), u(i + 1, j)])
    jj = np.tile(np.arange(m), n) / (m - 1) * WW; ll = np.repeat(L, m); return Cloth(V.reshape(-1, 3), Fc, UV, hem=np.minimum(jj, WW - jj), end=L[-1] - ll, start=ll, row=np.repeat(s, m))


def make(name):
    """one finished garment (and the clothes it was draped over)"""
    g = 'male' if name in ('kurta', 'pyjama', 'panche', 'shorts', 'towel') else 'female'; b = Body(g); z = lambda c: np.zeros(len(c.v)); w = b.waist; sh, nk = b.sh, b.neck
    if name == 'pyjama': return b, legs(b, b.ank[1] + .25, .1, .42), []
    if name == 'shorts': return b, legs(b, b.knee[1] + .45, .1, .45), []
    if name == 'churidar': return b, legs(b, b.ank[1] + .15, .05, .06), []
    if name == 'kurta': c = top(b, 1.93, b.crotch + .5, .15, v_neck=.55); c = extend(b, c, b.knee[1] + .5, 15, .35, slit=b.crotch - .3); return b, drape(b, c, z(c), 34, over=[legs(b, b.ank[1] + .25, .1, .42)]), []
    if name == 'panche': c = tube(b, w, b.ank[1] + .05, 150, 46, .1, .35, pleat=.2); return b, drape(b, c, (c.fld['top'] < 2) * 1., 34), []
    if name == 'blouse': return b, top(b, .72, w + .25, .05, neck=(.8, .5, 1.25)), []
    if name == 'langa': c = tube(b, w + .1, b.ank[1] - .3, 170, 40, .08, 2.3, pleat=.12, front=9); return b, drape(b, c, (c.fld['top'] < 2) * 1., 34), []
    if name == 'saree': c = tube(b, w + .05, b.ank[1] - .5, 170, 48, .08, .7, pleat=.2); return b, drape(b, c, (c.fld['top'] < 2) * 1., 34), []
    if name == 'kameez': c = top(b, 1.2, b.crotch + .6, .1, neck=(.85, .5, 1.1)); c = extend(b, c, b.knee[1] + .3, 15, .5, slit=b.crotch - .2); return b, drape(b, c, z(c), 34, over=[legs(b, b.ank[1] + .15, .05, .06)]), []
    if name == 'frock': c = top(b, .5, w + .1, .1, neck=(.85, .5, .9)); c = extend(b, c, b.knee[1] + .1, 16, 1.7); return b, drape(b, c, z(c), 34), []
    bl = top(b, .72, w + .25, .05, neck=(.8, .5, 1.25)); y = sh[1]
    if name == 'pallu':
        sk = tube(b, w + .05, w - 2.5, 100, 14, .12, .15); inner = [(-1.6, w + .25, -.4), (-1.75, w + 1.0, 1.0), (-.65, y - 1.3, 1.9), (.55, y + .35, 1.2), (.75, y + 1.15, .1), (.65, y + .3, -1.2), (.45, w + .8, -1.5), (.35, w - 1.2, -1.75)]
        outer = [(-1.7, w - .25, -.4), (-1.0, w - .1, 1.6), (1.1, w + .7, 1.7), (1.65, y - .5, 1.3), (1.55, y + .95, .15), (1.75, y - .1, -1.2), (2.0, w + .8, -1.5), (2.15, w - 1.2, -1.8)]
        c = sash(b, inner, outer, [bl, sk], folds=6, tight=(-1, 5.6)); r = c.fld['row']; return b, drape(b, c, np.where(r < .4, 1, np.where((r > 3.6) & (r < 4.4), 1, np.where(r < 5.2, .25, 0))), 26, over=[bl, sk]), [bl, sk]
    if name == 'dupatta':
        km = top(b, .7, b.crotch + .6, .13, neck=(.85, .5, 1.1)); inner = [(.8, w - .8, -1.7), (.75, y + .3, -1.3), (.75, y + 1.1, .1), (.6, y - .1, 1.5), (0, y - .75, 1.8), (-.6, y - .1, 1.5), (-.75, y + 1.1, .1), (-.75, y + .3, -1.3), (-.8, w - .8, -1.7)]
        outer = [(1.7, w - .8, -1.7), (1.65, y - .1, -1.2), (1.45, y + .95, .15), (1.3, y - .9, 1.7), (0, y - 2.0, 2.0), (-1.3, y - .9, 1.7), (-1.45, y + .95, .15), (-1.65, y - .1, -1.2), (-1.7, w - .8, -1.7)]
        c = sash(b, inner, outer, [km], folds=5, n=110, tight=(.6, 7.4)); r = c.fld['row']; return b, drape(b, c, np.where((abs(r - 2) < .3) | (abs(r - 6) < .3), 1, np.where(abs(r - 4) < 2, .2, 0)), 26, over=[km]), [km]
    if name == 'towel':
        km = top(b, 1.9, b.crotch + .5, .17); inner = [(.85, w + 1.2, 2.0), (.8, y - .5, 1.8), (.95, y + .75, .15), (.8, y - .5, -1.3), (.85, w + 1.6, -1.5)]; outer = [(1.75, w + 1.2, 2.0), (1.75, y - .5, 1.7), (1.8, y + .5, .15), (1.75, y - .5, -1.3), (1.8, w + 1.6, -1.5)]
        c = sash(b, inner, outer, [km], folds=3, n=60, m=16, tight=(.7, 3.3)); r = c.fld['row']; return b, drape(b, c, np.where(abs(r - 2) < .35, 1, .1), 26, over=[km]), [km]
    raise SystemExit(name)


NAMES = ['pyjama', 'shorts', 'churidar', 'kurta', 'panche', 'towel', 'blouse', 'langa', 'saree', 'kameez', 'frock', 'pallu', 'dupatta']
if __name__ == '__main__':
    import pickle
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name in sys.argv[2:]: b, c, under = make(name); pickle.dump(dict(g=b.g, v=c.v, f=c.f, uv=c.uv, fld=c.fld), open(f'{out}/{name}.pkl', 'wb')); print('sewn', name, len(c.v), 'points')
