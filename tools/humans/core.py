"""Reads the CC0 MakeHuman data (base mesh, shape targets, rig, fitted assets).
Units are decimetres, y is up and the face looks along +z, as in the source files."""
import gzip, json, os, re
import numpy as np

MH = os.environ.get('MH_ROOT', '/home/user/makehumancommunity')
D = MH + '/mpfb2/src/mpfb/data/'
PK = MH + '/packs/x/'
SYS = PK + 'legacy-mh_system_CC0/'
N = 19158


def read_obj(path):
    v, t, f, ft, grp, g = [], [], [], [], {}, ''
    for l in open(path, errors='ignore'):
        p = l.split()
        if not p: continue
        if p[0] == 'v': v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt': t.append([float(x) for x in p[1:3]])
        elif p[0] == 'g': g = p[1] if len(p) > 1 else ''
        elif p[0] == 'f':
            q = [x.split('/') for x in p[1:]]
            grp.setdefault(g, []).append(len(f)); f.append([int(x[0]) - 1 for x in q]); ft.append([int(x[1]) - 1 if len(x) > 1 and x[1] else 0 for x in q])
    return np.array(v), np.array(t or [[0, 0]]), f, ft, grp


V0, VT, F, FT, GRP = read_obj(D + '3dobjs/base.obj')


def target(rel):
    d = np.zeros((N, 3)); p = D + 'targets/' + rel + '.target.gz'
    for l in gzip.open(p, 'rt'):
        if l[0] == '#' or not l.strip(): continue
        a = l.split(); d[int(a[0])] = [float(x) for x in a[1:4]]
    return d


RIG = json.load(open(D + 'rigs/standard/rig.game_engine.json'))
RIG = RIG.get('bones', RIG)
JOINT = {k: sorted({i for f in fs for i in F[f]}) for k, fs in GRP.items() if k.startswith('joint')}


def bone_verts(b):
    h = RIG[b]['head']; s = h['strategy']
    if s == 'CUBE': return JOINT[h['cube_name']]
    if s == 'VERTEX': return [h['vertex_index']]
    if s == 'MEAN': return h['vertex_indices']
    raise ValueError(s)


BONES = []
def _walk(p):
    for k, v in RIG.items():
        if (v.get('parent') or '') == p: BONES.append(k); _walk(k)
_walk('')
W = np.zeros((N, len(BONES)))
for k, l in json.load(open(D + 'rigs/standard/weights.game_engine.json'))['weights'].items():
    for i, w in l: W[i, BONES.index(k)] = w
W /= np.maximum(W.sum(1, keepdims=True), 1e-9)

RACE = ('caucasian', 'asian', 'african')


def macro_names():
    """name -> file. Muscle and weight are combined as separate steps from the average."""
    o = {}
    for g in ('male', 'female'):
        for a in ('baby', 'child', 'young', 'old'):
            for r in RACE: o[f'race/{r}/{g}/{a}'] = f'macrodetails/{r}-{g}-{a}'
            u = f'macrodetails/universal-{g}-{a}-'
            o[f'avg/{g}/{a}'] = u + 'averagemuscle-averageweight'
            if a == 'baby': continue
            for m in ('min', 'max'):
                o[f'mus/{m}/{g}/{a}'] = u + f'{m}muscle-averageweight'
                o[f'wei/{m}/{g}/{a}'] = u + f'averagemuscle-{m}weight'
                o[f'hei/{m}/{g}/{a}'] = f'macrodetails/height/{g}-{a}-averagemuscle-averageweight-{m}height'
    return o


def body(g='male', age='young', race={'caucasian': .5, 'asian': .15, 'african': .35}, extra=()):
    v = V0 + target(f'macrodetails/universal-{g}-{age}-averagemuscle-averageweight')
    for r, w in race.items(): v = v + w * target(f'macrodetails/{r}-{g}-{age}')
    for t, w in extra: v = v + w * target(t)
    return v


class Clo:
    """A fitted asset: every vertex hangs on three base vertices plus an offset."""
    def __init__(s, path):
        s.dir = os.path.dirname(path); s.ref = np.zeros((0, 3), int); s.scale = {}; s.dele = []; s.obj = None
        R, B, O = [], [], []; mode = ''
        for l in open(path, errors='ignore'):
            p = l.split()
            if not p or p[0][0] == '#': continue
            if p[0] == 'obj_file': s.obj = p[1]
            elif p[0] in ('x_scale', 'y_scale', 'z_scale'): s.scale[p[0][0]] = (int(p[1]), int(p[2]), float(p[3]))
            elif p[0] == 'verts': mode = 'v'
            elif p[0] == 'delete_verts': mode = 'd'
            elif p[0] in ('weights', 'material', 'name', 'tag', 'z_depth', 'uuid', 'basemesh', 'max_pole', 'description', 'author', 'license', 'homepage', 'vertexboneweights_file'): pass
            elif mode == 'v':
                if len(p) == 1: R.append([int(p[0])] * 3); B.append([1, 0, 0]); O.append([0, 0, 0])
                elif len(p) >= 9: R.append([int(x) for x in p[:3]]); B.append([float(x) for x in p[3:6]]); O.append([float(x) for x in p[6:9]])
            elif mode == 'd':
                t = ' '.join(p).replace(' - ', '-')
                for x in t.split():
                    a = x.split('-'); s.dele += list(range(int(a[0]), int(a[-1]) + 1))
        s.ref, s.bary, s.off = np.array(R), np.array(B, float), np.array(O, float)
        s.v, s.t, s.f, s.ft, s.g = read_obj(os.path.join(s.dir, s.obj))
        assert len(s.v) == len(s.ref), (path, len(s.v), len(s.ref))

    def fit(s, v):
        k = np.array([abs(v[s.scale[a][0], i] - v[s.scale[a][1], i]) / s.scale[a][2] if a in s.scale else 1 for i, a in enumerate('xyz')])
        return (v[s.ref] * s.bary[:, :, None]).sum(1) + s.off * k


def tris(f):
    return np.array([[q[0], q[i], q[i + 1]] for q in f for i in range(1, len(q) - 1)])


def split_uv(f, ft):
    """one output vertex per (vertex, uv) pair -> source vertex, uv index, triangles"""
    m, sv, su, T = {}, [], [], []
    for a, b in zip(f, ft):
        q = []
        for i, j in zip(a, b):
            if (i, j) not in m: m[(i, j)] = len(sv); sv.append(i); su.append(j)
            q.append(m[(i, j)])
        for i in range(1, len(q) - 1): T.append([q[0], q[i], q[i + 1]])
    return np.array(sv), np.array(su), np.array(T)
