"""Builds lib/humans from the CC0 sources: python build.py <sewn folder> <output folder> [part ...]"""
import pickle, struct
from PIL import Image, ImageDraw, ImageFilter
from extras import *

SEWN, OUT = sys.argv[1], sys.argv[2]; PART = sys.argv[3:] or ['base', 'packs', 'own', 'pictures']
B = {g: Body(g) for g in ('male', 'female')}
SCALE = (5399, 11998, 791, 881, 962, 5320)


def pack(name, meta, arrays):
    meta = dict(meta, arrays={}); blob = b''
    for k, a in arrays.items():
        a = np.ascontiguousarray(a); blob += b'\0' * (-len(blob) % 4); meta['arrays'][k] = [a.dtype.str.lstrip('<|'), len(blob), int(a.size)]; blob += a.tobytes()
    h = json.dumps(meta, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4)
    raw = gzip.compress(struct.pack('<I', len(h)) + h + blob, 9, mtime=0); open(f'{OUT}/{name}.bin', 'wb').write(raw); print(f'{name}: {len(raw) / 1e3:.0f} kB')


def four(w):
    i = np.argsort(-w, 1)[:, :4]; x = np.take_along_axis(w, i, 1); x = x / x.sum(1, keepdims=True); q = np.floor(x * 255 + .5); q[:, 0] += 255 - q.sum(1); return i.astype('u1'), q.astype('u1')


def core(b):
    """chest and hips: this skin is left out of every person, whatever they wear"""
    p = b.v[:13380]; t, _, far, sd = b.arm(p); arm = sd & (t > .1) & (far < 1.5); hip = (p[:, 1] < b.hip[1] + .5) & (p[:, 1] > b.crotch - .9) & (abs(p[:, 0]) < 2.4); chest = (p[:, 1] < b.neck[1] - 1.15) & (p[:, 1] > b.waist + .45) & (abs(p[:, 0]) < 1.95) & ~arm
    return hip | chest


MIRROR = None
def even(d):
    """the same on both halves of the face"""
    global MIRROR
    if MIRROR is None: from scipy.spatial import cKDTree; MIRROR = cKDTree(V0).query(V0 * [-1, 1, 1])[1]
    return (d + d[MIRROR] * [-1, 1, 1]) / 2


def base():
    f, ft = [F[i] for i in BO], [FT[i] for i in BO]; sv, su, tri = split_uv(f, ft); si, sw = four(W); T, X = [], []; meta = dict(bones=[[k, BONES.index(RIG[k]['parent']) if RIG[k].get('parent') else -1] for k in BONES], targets={}, joints=[])
    J = []
    for k in BONES: q = bone_verts(k); meta['joints'].append([len(J), len(q)]); J += q
    for e in ('l', 'r'): q = JOINT[f'joint-{e}-eye']; meta['joints'].append([len(J), len(q)]); J += q
    n = 0
    def add(name, d, step=.002):
        nonlocal n; q = np.round(d / step).astype(int); ids = np.where(q.any(1))[0]; assert abs(q).max() < 32767; meta['targets'][name] = [n, len(ids)]; T.append(ids.astype('<u2')); X.append(q[ids].astype('<i2')); n += len(ids)
    for k, p in macro_names().items(): add(k, target(p))
    two = lambda s: sum(target(s.replace('l-', x, 1)) for x in ('l-', 'r-'))
    for k, (a, z) in dict(
        eyeSize=('eyes/l-eye-scale-decr', 'eyes/l-eye-scale-incr'), eyeOpen=('eyes/l-eye-height2-decr', 'eyes/l-eye-height2-incr'), eyeTilt=('eyes/l-eye-corner1-down', 'eyes/l-eye-corner1-up'), eyeApart=('eyes/l-eye-trans-in', 'eyes/l-eye-trans-out'), noseWidth=('nose/nose-scale-horiz-decr', 'nose/nose-scale-horiz-incr'),
        noseLong=('nose/nose-scale-vert-decr', 'nose/nose-scale-vert-incr'), noseOut=('nose/nose-scale-depth-decr', 'nose/nose-scale-depth-incr'), noseHump=('nose/nose-hump-decr', 'nose/nose-hump-incr'), noseTip=('nose/nose-point-down', 'nose/nose-point-up'), mouthWide=('mouth/mouth-scale-horiz-decr', 'mouth/mouth-scale-horiz-incr'),
        lipFull=(('mouth/mouth-upperlip-volume-decr', 'mouth/mouth-lowerlip-volume-decr'), ('mouth/mouth-upperlip-volume-incr', 'mouth/mouth-lowerlip-volume-incr')), jaw=('chin/chin-bones-decr', 'chin/chin-bones-incr'), chinWide=('chin/chin-width-decr', 'chin/chin-width-incr'), chinLong=('chin/chin-height-decr', 'chin/chin-height-incr'),
        chinOut=('chin/chin-prominent-decr', 'chin/chin-prominent-incr'), cheek=('cheek/l-cheek-volume-decr', 'cheek/l-cheek-volume-incr'), cheekBone=('cheek/l-cheek-bones-decr', 'cheek/l-cheek-bones-incr'), faceFat=('head/head-fat-decr', 'head/head-fat-incr'), faceWide=('head/head-scale-horiz-decr', 'head/head-scale-horiz-incr'), faceLong=('head/head-scale-vert-decr', 'head/head-scale-vert-incr'), forehead=('forehead/forehead-scale-vert-decr', 'forehead/forehead-scale-vert-incr'), ears=('ears/l-ear-scale-decr', 'ears/l-ear-scale-incr'), oval=('head/head-square', 'head/head-oval')).items():
        for s, t in (('-', a), ('+', z)): add(f'face/{k}{s}', sum((two if x.split('/')[1].startswith('l-') else target)(x) for x in ([t] if isinstance(t, str) else t)))
    E = lambda **k: sum(w * target('expression/units/caucasian/' + x.replace('_', '-')) for x, w in k.items()); lr = lambda x, w: {x.replace('*', 'left'): w, x.replace('*', 'right'): w}
    for k, d in dict(
        calm=E(mouth_corner_puller=.3, **lr('eyebrows_*_inner_up', .3), **lr('eyebrows_*_up', .15)), blink=E(**lr('eye_*_closure', 1)), smile=E(mouth_corner_puller=.9, mouth_part_later=.25, **lr('eye_*_slit', .25)), sad=E(mouth_depression=.8, **lr('eyebrows_*_inner_up', 1), **lr('eye_*_slit', .2)), angry=E(mouth_compression=.6, nose_compression=.6, **lr('eyebrows_*_down', 1), **lr('eye_*_slit', .3)),
        surprise=E(mouth_open=.42, **lr('eyebrows_*_up', 1), **lr('eyebrows_*_inner_up', .7), **lr('eye_*_opened_up', 1)), fear=E(mouth_retraction=.6, mouth_open=.2, **lr('eyebrows_*_inner_up', 1), **lr('eye_*_opened_up', .9)), disgust=E(mouth_elevation=.7, **lr('nose_*_elevation', .9), **lr('eyebrows_*_down', .5), **lr('eye_*_slit', .3)),
        aa=E(mouth_open=.62), ee=E(mouth_open=.2, mouth_retraction=.55), oo=E(mouth_open=.22, mouth_pursing=.8), oh=E(mouth_open=.5, mouth_pursing=.45), mm=E(mouth_compression=.7), ff=E(mouth_open=.08, mouth_elevation=.35)).items(): add('look/' + k, even(d))
    pack('base', meta, dict(v=V0.astype('<f4'), src=sv.astype('<u2'), uv=np.round(VT[su] * 65535).clip(0, 65535).astype('<u2'), tri=tri.astype('<u2'), si=si, sw=sw, jv=np.array(J, '<u2'), core=np.where(core(B['female']))[0].astype('<u2'), ti=np.concatenate(T), tx=np.concatenate(X)))


# ---- fitted pieces -------------------------------------------------------------
def hang(b, P, faces):
    """each point -> three base vertices, weights and offset"""
    T = BVHTree.FromPolygons([tuple(x) for x in b.v], [list(map(int, t)) for t in faces]); R, Q, O = [], [], []
    for p in P:
        co, _, i, _ = T.find_nearest(Vector(p)); t = faces[i]; a, c, d = b.v[t]; co = np.array(co); m = np.linalg.lstsq(np.c_[np.array([a, c, d]).T, ].tolist() + [[1, 1, 1]], np.r_[co, 1], rcond=None)[0]; m = np.clip(m, 0, 1); m /= m.sum(); R.append(t); Q.append(m); O.append(p - m @ np.array([a, c, d]))
    return np.array(R), np.array(Q), np.array(O)


def near_nb(n, f):
    nb = [set() for _ in range(n)]
    for q in f:
        for i in range(len(q)): nb[q[i]].add(q[i - 1]); nb[q[i - 1]].add(q[i])
    return nb


def covered(b, v, f, tube=None, edge=None):
    """skin that this piece hides"""
    T = BVHTree.FromPolygons([tuple(x) for x in v], f); n = Cloth(b.v[:13380], SKIN).normals(); hit = np.zeros(13380, bool)
    for i in range(13380): h = T.ray_cast(Vector(b.v[i] - n[i] * .5), Vector(n[i]), 1.25); hit[i] = h[0] is not None
    if tube: t, _, far, sd = b.arm(b.v[:13380]); hit |= (b.v[:13380, 1] > tube[0]) & (b.v[:13380, 1] < tube[1]) & (abs(b.v[:13380, 0]) < 2.6) & ~(sd & (far < 1.0) & (t > .6) & (t < 3))
    nb = near_nb(13380, SKIN)
    grow = lambda h: np.array([h[i] or any(h[j] for j in nb[i]) for i in range(13380)]); less = lambda h: np.array([h[i] and all(h[j] for j in nb[i]) for i in range(13380)])
    for k in (grow, grow, grow, less, less, less): hit = k(hit)   # no single holes
    p = b.v[:13380]; keep = hit & (p[:, 1] < b.neck[1] - 1.7) & (p[:, 1] > b.crotch - .5) & (abs(p[:, 0]) < b.sh[0] * .9) & (p[:, 1] < (99 if edge else b.waist - .2)) if edge is not None else 0
    for _ in range(2): hit = less(hit)
    hit = hit | keep
    return np.where(hit)[0]


def piece(name, b, ref, bary, off, scale, f, ft, t, w, group=None, hide=(), **meta):
    sv, su, tri = split_uv(f, ft); order, counts = None, [len(tri)]
    if group is not None:
        g = np.concatenate([[group[i]] * (len(q) - 2) for i, q in enumerate(f)]); order = np.argsort(g, kind='stable'); tri = tri[order]; counts = [int((g == k).sum()) for k in range(int(group.max()) + 1)]
    si, sw = four(w[sv]); uv = np.array(t)[su]; lo, hi = uv.min(0), uv.max(0); hi = np.where(hi - lo < 1e-6, lo + 1, hi)
    pack(name, dict(meta, groups=counts, uv=[*map(float, lo), *map(float, hi)], scale=scale), dict(ref=ref.astype('<u2'), bary=bary.astype('<f4'), off=off.astype('<f4'), src=sv.astype('<u2'), uv=np.round((uv - lo) / (hi - lo) * 65535).astype('<u2'), tri=tri.astype('<u2'), si=si, sw=sw, hide=np.array(hide, '<u2')))


def packs():
    def one(name, path, g, keep=None, hide=False, w=None, eyes=False):
        c = Clo(path); b = B[g]; v = c.fit(b.v); f, ft = c.f, c.ft
        if keep: k = [i for i, q in enumerate(f) if keep(v[q].mean(0))]; f, ft = [f[i] for i in k], [ft[i] for i in k]
        u = sorted({i for q in f for i in q}); m = {o: n for n, o in enumerate(u)}; f = [[m[i] for i in q] for q in f]; ww = np.maximum((W[c.ref] * c.bary[:, :, None]).sum(1), 0) if w is None else np.tile(np.eye(len(BONES))[BONES.index(w)], (len(v), 1)); ww /= ww.sum(1, keepdims=True)
        cor = np.array([1 if np.mean([c.t[j][0] for j in q]) > .85 and np.mean([c.t[j][1] for j in q]) < .15 else 0 for q in ft]) if name == 'eyes' else None
        piece(name, b, c.ref[u], c.bary[u], c.off[u], [list(c.scale[a]) for a in 'xyz'] if c.scale else [], f, ft, c.t, ww[u], cor, hide=covered(b, v[u], f, edge=True if name != 'shoes' else None) if hide else ())
    H = SYS + 'hair/'
    for h, g in dict(short01='male', short02='male', short04='male', afro01='male', long01='female', ponytail01='female', bob02='female').items(): one('hair-' + h, f'{H}{h}/{h}.mhclo', g)
    def part(name, path, want, move=None, w=None):  # some strands of a hair piece, moved to a new place on the head
        c = Clo(path); b = B['female']; v = c.fit(b.v); par = list(range(len(v)))
        def fd(i):
            while par[i] != i: par[i] = par[par[i]]; i = par[i]
            return i
        for q in c.f:
            for i in q[1:]: par[fd(i)] = fd(q[0])
        n = {}
        for i in range(len(v)): n.setdefault(fd(i), []).append(i)
        up = {k for k, x in n.items() if want(v[x])}; o = [fd(q[0]) in up for q in c.f]; f, ft = [q for q, k in zip(c.f, o) if k], [q for q, k in zip(c.ft, o) if k]; u = sorted({i for q in f for i in q}); m = {a: k for k, a in enumerate(u)}; f = [[m[i] for i in q] for q in f]; p = v[u]; p = move(p) if move else p
        tri = np.array(tris(SKIN)); R, Q, O = hang(b, p, tri[(b.v[tri][:, :, 1] > b.neck[1] + .3).all(1)]); x = np.zeros((len(p), len(BONES))); h = sm(4.9, 5.9, p[:, 1]) if w else np.ones(len(p)); x[:, BONES.index('head')] = h; x[:, BONES.index('spine_03')] = 1 - h
        piece(name, b, R, Q, O, [], f, ft, c.t, x)
    BUN = PK + 'legacy-community_hair_pack1_CC0/reverse_french_braid_bun_01_variation/rev_fr_braidbun1.mhclo'
    part('hair-cap', f'{H}ponytail01/ponytail01.mhclo', lambda p: p[:, 2].max() > -.3); part('hair-braid', f'{H}braid01/braid01.mhclo', lambda p: p[:, 2].max() < 0, lambda p: np.c_[p[:, 0] - .04, 7.42 - (6.24 - p[:, 1]) * 1.32, p[:, 2] - .16], 1)
    def knot(p):
        q = p - [0, 8.0, .38]; a = np.radians(-112); return np.c_[q[:, 0], q[:, 1] * np.cos(a) - q[:, 2] * np.sin(a), q[:, 1] * np.sin(a) + q[:, 2] * np.cos(a)] * 1.05 + [0, 7.2, -.68]
    part('hair-knot', BUN, lambda p: p[:, 1].min() > 7.4, knot)
    one('eyes', SYS + 'eyes/high-poly/high-poly.mhclo', 'male', w='head'); one('teeth', SYS + 'teeth/teeth_base/teeth_base.mhclo', 'male', w='head'); one('tongue', SYS + 'tongue/tongue01/tongue01.mhclo', 'male', w='head'); one('lashes', SYS + 'eyelashes/eyelashes02/eyelashes02.mhclo', 'female', w='head')
    for i, n in ((1, '008'), (2, '010'), (3, '001'), (4, '009')): one(f'brows{i}', SYS + f'eyebrows/eyebrow{n}/eyebrow{n}.mhclo', 'male', w='head')
    C = SYS + 'clothes/'
    def split(name, low, high, g):
        c = Clo(f'{C}{name}/{name}.mhclo'); par = list(range(len(c.v)))
        def fd(i):
            while par[i] != i: par[i] = par[par[i]]; i = par[i]
            return i
        for q in c.f:
            for i in q[1:]: par[fd(i)] = fd(q[0])
        v = c.fit(B[g].v); n = {}
        for i in range(len(v)): n.setdefault(fd(i), []).append(i)
        up = {k for k, x in n.items() if v[x][:, 1].max() > 3.5}; o = [fd(q[0]) in up for q in c.f]; F0, T0 = c.f, c.ft
        for nm, s in ((high, True), (low, False)):
            if not nm: continue
            f, ft = [q for q, k in zip(F0, o) if k == s], [q for q, k in zip(T0, o) if k == s]; u = sorted({i for q in f for i in q}); m = {a: k for k, a in enumerate(u)}; f = [[m[i] for i in q] for q in f]; w = np.maximum((W[c.ref] * c.bary[:, :, None]).sum(1), 0); w /= w.sum(1, keepdims=True)
            piece(nm, B[g], c.ref[u], c.bary[u], c.off[u], [list(c.scale[a]) for a in 'xyz'], f, ft, c.t, w[u], hide=covered(B[g], v[u], f, edge=True))
    split('male_casualsuit03', 'jeans', 'shirt', 'male'); split('male_casualsuit06', None, 'tee', 'male'); split('male_elegantsuit01', 'suit-legs', 'suit', 'male'); split('female_casualsuit01', 'jeans-f', 'tee-f', 'female'); split('female_elegantsuit01', 'skirt-f', 'shirt-f', 'female'); one('shoes', C + 'shoes03/shoes03.mhclo', 'male', hide=True)


def own():
    skirt = np.array(tris([F[i] for i in SK])); suit = np.array(tris([F[i] for i in TI])); skin = np.array(tris(SKIN)); hd = lambda b: skin[(b.v[skin][:, :, 1] > b.neck[1] + .3).all(1)]
    only = set(os.environ.get('ONLY', '').split())  # names, to build a few pieces again
    def one(name, g, c, faces, smooth=0, border=0, end=0, hide=False, tube=None, w=None, relax=0, band=None):
        if only and name not in only: return
        b = B[g]; group = None
        if band:  # the joint between the body and the skirt of the garment
            nb = [list(x) for x in near_nb(len(c.v), c.f)]; t, _, far, sd = b.arm(c.v); k = np.exp(-((c.v[:, 1] - band) / .75) ** 2) * ~(sd & (far < 1.2) & (t > .5)) * (c.fld['low'] > .3) * .8
            for _ in range(40): c.v = c.v + (np.array([c.v[x].mean(0) if x else c.v[i] for i, x in enumerate(nb)]) - c.v) * k[:, None]
        if relax: c.smooth(relax, .5)
        if border: s = np.minimum(c.fld['hem'], c.fld.get('end', 99) - end) if end else c.fld['hem']; s2 = c.clip(border - s, True); group = 1 - s2 if False else np.where(s2 == 0, 1, 0)
        R, Q, O = hang(b, c.v, faces); ww = (W[R] * Q[:, :, None]).sum(1) if w is None else np.tile(np.eye(len(BONES))[BONES.index(w)], (len(c.v), 1))
        if smooth:
            nb = [list(x) for x in near_nb(len(c.v), c.f)]
            for _ in range(smooth): ww = np.array([(ww[x].mean(0) + ww[i]) / 2 if x else ww[i] for i, x in enumerate(nb)])
        ww = ww / ww.sum(1, keepdims=True); f = c.f; t, ft = [], []
        m = {}
        for q in c.uv:
            r = []
            for p in q:
                k = (round(p[0], 4), round(p[1], 4))
                if k not in m: m[k] = len(t); t.append(k)
                r.append(m[k])
            ft.append(r)
        ref = lambda a, i: [int(SCALE[a * 2]), int(SCALE[a * 2 + 1]), float(abs(b.v[SCALE[a * 2], i] - b.v[SCALE[a * 2 + 1], i]))]
        piece(name, b, R, Q, O, [ref(0, 0), ref(1, 1), ref(2, 2)], f, ft, t, ww, group, covered(b, c.v, c.f, tube, None if name == 'blouse' else name in ('kurta', 'kameez', 'frock')) if hide else (), **({'lift': .18} if name == 'sandals' else {'sewn': int(g == 'female')} if faces is not skin and w is None else {}))
    def sewn(n): d = pickle.load(open(f'{SEWN}/{n}.pkl', 'rb')); c = Cloth(d['v'], d['f'], d['uv'], **d['fld']); return c
    trunk = lambda b: np.concatenate([skirt, suit[(b.v[suit][:, :, 1] > b.crotch + .4).all(1)]])
    for n, g, bd in (('pyjama', 'male', 0), ('shorts', 'male', 0), ('churidar', 'female', .12)):
        c = sewn(n); c.fld['hem'] = c.fld['low']; one(n, g, c, suit, 3, bd, hide=True)
    for n, g, bd in (('kurta', 'male', .1), ('kameez', 'female', .2), ('frock', 'female', .2), ('blouse', 'female', .1)):
        c = sewn(n); c.fld['hem'] = np.minimum(np.minimum(np.where(c.fld['low'] < 8, c.fld['low'], 9), c.fld['cuff']), c.fld['neck']); b = B[g]; low = c.v[:, 1].min(); one(n, g, c, trunk(b), 6 if n != 'blouse' else 2, bd, hide=True, relax=2 if n != 'blouse' else 0, tube=None if n == 'blouse' else (low + .5, b.waist), band=b.waist + .7 if n in ('kurta', 'kameez') else None)
    for n, g, bd in (('panche', 'male', .3), ('langa', 'female', .5), ('saree', 'female', .45)): c = sewn(n); b = B[g]; one(n, g, c, trunk(b), 14, bd, hide=True, tube=(c.v[:, 1].min() + .5, b.waist - .3), relax=1)
    for n, g, bd, e in (('pallu', 'female', .4, 1.8), ('dupatta', 'female', .16, 0), ('towel', 'male', .14, .3)): c = sewn(n); one(n, g, c, trunk(B[g]), 8, bd, e, relax=1)
    m, f = B['male'], B['female']; bl = [sewn('blouse')]
    one('tache1', 'male', moustache(m), hd(m), w='head'); one('tache2', 'male', moustache(m, 1.6, 620), hd(m), w='head'); one('beard1', 'male', beard(m), hd(m), w='head'); one('beard2', 'male', beard(m, .36, 2300), hd(m), w='head'); one('turban', 'male', turban(m), hd(m), w='head')
    for n in ('bindi', 'tilaka', 'vibhuti'): one(n, 'female' if n == 'bindi' else 'male', forehead(f if n == 'bindi' else m, n), hd(f if n == 'bindi' else m), w='head')
    one('necklace', 'female', necklace(f, bl), skin, 4); one('earrings', 'female', earrings(f), hd(f), w='head'); one('bangles', 'female', bangles(f), skin); one('sandals', 'male', sandals(m), skin, 6)


def pictures():
    def save(im, n, q=82, size=None): im = im if not size else im.resize((size, size), Image.LANCZOS); im.save(f'{OUT}/{n}.webp', quality=q, method=6); print(n, os.path.getsize(f'{OUT}/{n}.webp') // 1000, 'kB')
    for a, x in (('young', ''), ('middle', ''), ('old', '')):
        for g in ('male', 'female'):
            for r, l in (('caucasian', 'light'), ('african', 'dark')):
                d = f"{SYS}skins/{'middleage' if a == 'middle' else a}_{r}_{g}/"; p = [q for q in os.listdir(d) if q.endswith('.png')][0]; save(Image.open(d + p).convert('RGB'), f'skin-{l}-{a}-{g}', 80)
    def grey(im, lo=.35):
        """hair and cloth keep only their light and shade, the colour is chosen in the studio"""
        im = im.convert('RGBA'); a = np.array(im, float); l = a[..., :3] @ [.3, .59, .11]; ok = a[..., 3] > 128; s = np.clip(l / max(np.percentile(l[ok], 97), 1), 0, 1); s = lo + (1 - lo) * s; return Image.fromarray(np.dstack([s * 255] * 3 + [a[..., 3]]).astype('u1'))
    for h in ('short01', 'short02', 'short04', 'afro01', 'long01', 'braid01', 'ponytail01', 'bob02'):
        d = f'{SYS}hair/{h}/'; p = [q for q in os.listdir(d) if q.endswith('_diffuse.png')][0]; save(grey(Image.open(d + p), .12), 'hair-' + h, 80, 1024)
    for i, n in ((1, '008'), (2, '010'), (3, '001'), (4, '009')): save(Image.open(SYS + f'eyebrows/eyebrow{n}/eyebrow{n}.png').convert('RGBA'), f'brows{i}', 85, 512)
    save(Image.open(SYS + 'eyelashes/eyelashes02/eyelashes02.png').convert('RGBA'), 'lashes', 85, 512); save(Image.open(SYS + 'teeth/teeth_base/teeth.png').convert('RGB'), 'teeth', 82, 1024); save(Image.open(SYS + 'tongue/tongue01/tongue01_diffuse.png').convert('RGB'), 'tongue', 82, 256)
    for n in ('brown', 'brownlight', 'green', 'blue', 'grey'): save(Image.open(SYS + f'eyes/materials/{n}_eye.png').convert('RGB'), 'eye-' + n, 88, 1024)
    C = SYS + 'clothes/'
    for n, o in (('male_casualsuit03', 'shirt'), ('male_casualsuit06', 'tee'), ('female_casualsuit01', 'tee-f'), ('female_elegantsuit01', 'shirt-f')): save(Image.open(f'{C}{n}/{n}_ao.png').convert('RGB'), o + '-shade', 80, 1024); save(Image.open(f'{C}{n}/{n}_normal.png').convert('RGB'), o + '-bump', 85, 1024)
    save(grey(Image.open(C + 'male_casualsuit03/male_casualsuit03_diffuse.png'), .5).convert('RGB'), 'shirt-stripe', 80, 1024); save(grey(Image.open(C + 'female_elegantsuit01/female_elegantsuit01_diffuse.png'), .5).convert('RGB'), 'shirt-f-stripe', 80, 1024)
    save(Image.open(C + 'male_casualsuit03/male_casualsuit03_diffuse.png').convert('RGB'), 'jeans', 80, 1024); save(Image.open(C + 'female_casualsuit01/female_casualsuit01_diffuse.png').convert('RGB'), 'jeans-f', 80, 1024); save(Image.open(C + 'male_elegantsuit01/male_elegantsuit01_diffuse.png').convert('RGB'), 'suit', 85, 1024); save(Image.open(C + 'shoes03/shoes03_diffuse.png').convert('RGB'), 'shoes', 82, 512)
    # strands for moustache and beard
    rng = np.random.default_rng(4); im = Image.new('RGBA', (512, 512), (255, 255, 255, 0)); dr = ImageDraw.Draw(im)
    for c in range(4):
        for _ in range(38):
            x = c * 128 + rng.uniform(12, 116); x2 = np.clip(x + rng.normal(0, 14), c * 128 + 4, c * 128 + 124); e = rng.uniform(0, 190); k = int(rng.uniform(110, 255)); m = (x + x2) / 2 + rng.normal(0, 6); pts = [((1 - t) ** 2 * x + 2 * t * (1 - t) * m + t * t * x2, 512 - (512 - e) * t) for t in np.linspace(0, 1, 14)]
            for i in range(13): dr.line([pts[i], pts[i + 1]], fill=(k, k, k, 255), width=max(1, int(4 * (1 - i / 13) + 1)))
    save(im, 'strands', 88)
    # masks in skin picture space
    def mask(fn, name, blur):
        v = {'m': B['male'].v, 'f': B['female'].v}['m']; val = fn(v[:13380]); im = Image.new('L', (1024, 1024)); d = ImageDraw.Draw(im)
        for i in BO: x = np.mean([val[j] for j in F[i]]); x > .02 and d.polygon([(VT[j][0] * 1024, (1 - VT[j][1]) * 1024) for j in FT[i]], fill=int(min(1, x) * 255))
        im = im.filter(ImageFilter.GaussianBlur(blur)); return im
    e = B['male'].eye; t = mask(tache, 't', 5); br = mask(beard_area, 'b', 9)
    scalp = mask(lambda v: sm(-.15, .25, v[:, 1] - (e[1] + .62 - np.clip(1.25 - v[:, 2], 0, 1.6) * .75) - .9 * np.clip(.35 - v[:, 2], 0, 1) * 0) * (v[:, 1] > 7.3) * (1 - ((abs(v[:, 0]) > .7) & (v[:, 1] < 8.4) & (v[:, 2] > .25))), 's', 7)
    save(Image.merge('RGB', (t, br, scalp)), 'mask', 90); lip = Image.open(D + 'textures/mpfb_lips.jpg').convert('L'); save(lip, 'lips', 85, 1024)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for p in PART: globals()[p]()
