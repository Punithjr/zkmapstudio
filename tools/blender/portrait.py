"""A studio picture of one character, made with Blender Cycles.

In Character Studio choose a character and a move and save the GLB file, then:
    pip install bpy
    python tools/blender/portrait.py character.glb picture.png --move idea --feel smile

The file brings the shape, the skeleton and the colours. This script adds what
the file cannot carry: combed hair, woven cloth, leather, glassy eyes, soft skin,
three studio lights, a pale grey wall and a floor that takes a soft shadow.
"""
import argparse
import math
import sys

import bpy
import bmesh  # comes with bpy, so after it
from mathutils import Vector

a = argparse.ArgumentParser()
a.add_argument('glb'); a.add_argument('png')
a.add_argument('--move', default='idea'); a.add_argument('--feel', default='smile')
a.add_argument('--time', type=float, default=1.0, help='second of the move')
a.add_argument('--turn', type=float, default=12, help='camera to the side, in degrees')
a.add_argument('--size', default='1536x2048'); a.add_argument('--samples', type=int, default=96)
a.add_argument('--look', default='', help='x,y,w,h: only this part of the picture, 0..1 from the top left')
a.add_argument('--blend', default='', help='also save the Blender file here')
o = a.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:])

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=o.glb)
sc = bpy.context.scene
rig = next(x for x in sc.objects if x.type == 'ARMATURE')
body = [x for x in sc.objects if x.type == 'MESH' and any(m.type == 'ARMATURE' for m in x.modifiers)]

# ---- the pose
act = next((x for x in bpy.data.actions if x.name.split('_')[0] == o.move or x.name == o.move), None)
if not act:
    sys.exit(f"no move '{o.move}' in the file; it has: {', '.join(x.name for x in bpy.data.actions)}")
rig.animation_data_create()
for t in rig.animation_data.nla_tracks:
    t.mute = True
rig.animation_data.action = act
if hasattr(rig.animation_data, 'action_slot') and act.slots:
    rig.animation_data.action_slot = act.slots[0]
sc.frame_set(int(act.frame_range[0] + o.time * sc.render.fps))
for x in body:
    if x.data.shape_keys and o.feel in x.data.shape_keys.key_blocks:
        x.data.shape_keys.key_blocks[o.feel].value = 0.9


# ---- the materials
def bsdf(m):
    return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')


def put(m, **k):
    b = bsdf(m)
    for n, v in k.items():
        s = b.inputs[n.replace('_', ' ')]
        for l in list(s.links):
            m.node_tree.links.remove(l)
        s.default_value = v


def bump(m, height, strength, dist):
    t = m.node_tree
    n = t.nodes.new('ShaderNodeBump'); n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist
    t.links.new(height, n.inputs['Height']); t.links.new(n.outputs['Normal'], bsdf(m).inputs['Normal'])


def coords(m, kind, sx, sy, sz=1):
    t = m.node_tree
    c = t.nodes.new('ShaderNodeTexCoord'); p = t.nodes.new('ShaderNodeMapping')
    p.inputs['Scale'].default_value = (sx, sy, sz)
    t.links.new(c.outputs[kind], p.inputs['Vector'])
    return p.outputs['Vector']


def combed(m):
    t = m.node_tree
    n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = 3
    t.links.new(coords(m, 'UV', 42, 0.7), n.inputs['Vector'])
    bump(m, n.outputs[0], 0.55, 0.006); put(m, Roughness=0.48)


def woven(m):
    t = m.node_tree
    c = t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(coords(m, 'UV', 210, 210), c.inputs[0]); s = []
    for k in 'XY':
        n = t.nodes.new('ShaderNodeMath'); n.operation = 'SINE'; t.links.new(c.outputs[k], n.inputs[0]); s.append(n)
    n = t.nodes.new('ShaderNodeMath'); n.operation = 'MULTIPLY'; t.links.new(s[0].outputs[0], n.inputs[0]); t.links.new(s[1].outputs[0], n.inputs[1])
    bump(m, n.outputs[0], 0.45, 0.002); put(m, Roughness=0.9)


def leather(m):
    t = m.node_tree
    n = t.nodes.new('ShaderNodeTexVoronoi'); n.inputs['Scale'].default_value = 260
    t.links.new(coords(m, 'Object', 1, 1), n.inputs['Vector'])
    bump(m, n.outputs['Distance'], 0.12, 0.001)
    put(m, Roughness=0.36, Coat_Weight=0.5, Coat_Roughness=0.18)


def clay(m):
    put(m, Roughness=0.62, Subsurface_Weight=0.22, Subsurface_Scale=0.03, Specular_IOR_Level=0.3)
    bsdf(m).inputs['Subsurface Radius'].default_value = (1, 0.45, 0.3)


KIND = {'hair': combed, 'brows': combed, 'tache': combed, 'beard': combed, 'suit': woven, 'jacket': woven, 'lapel': woven,
        'shoe': leather, 'belt': leather, 'face': clay, 'skin': clay, 'ears': clay, 'lids': clay,
        'eyes': lambda m: put(m, Roughness=0.12, Coat_Weight=1, Coat_Roughness=0.02),
        'iris': lambda m: put(m, Roughness=0.25, Coat_Weight=1, Coat_Roughness=0.02)}
KIND.update({k: woven for k in 'shirt panche pyjama kurta jeans jeans-f shorts tee tee-f towel turban kameez churidar dupatta'.split()})
for x in body:
    name = x.name.split('.')[0]
    for s in x.material_slots:
        s.material = s.material.copy()
        if name in KIND:
            KIND[name](s.material)
    # points that lie on each other become one, and Blender works out the normals anew
    b = bmesh.new(); b.from_mesh(x.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); b.to_mesh(x.data); b.free()
    if x.data.attributes.get('custom_normal'):
        x.data.attributes.remove(x.data.attributes['custom_normal'])
    for p in x.data.polygons:
        p.use_smooth = True
    if len(x.data.polygons) < 6000 and name not in ('eyes', 'iris', 'glint', 'buckle', 'buttons'):  # fine nets are smooth already
        q = x.modifiers.new('smooth', 'SUBSURF'); q.levels = 0; q.render_levels = 1


# ---- how big is the figure in this pose
dg = bpy.context.evaluated_depsgraph_get()
pts = []
for x in body:
    e = x.evaluated_get(dg); me = e.to_mesh()
    pts += [e.matrix_world @ v.co for v in me.vertices]
    e.to_mesh_clear()
lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
H, mid = hi.z - lo.z, (lo + hi) / 2

# ---- wall and floor in one curved sheet
prof = [(-6 * H, 0), (1.2 * H, 0)] + [(1.2 * H + 1.2 * H * math.sin(t), 1.2 * H * (1 - math.cos(t))) for t in [i * math.pi / 32 for i in range(1, 17)]] + [(2.4 * H, 9 * H)]
v = [(s * 9 * H, y, lo.z + z) for y, z in prof for s in (-1, 1)]
me = bpy.data.meshes.new('wall'); me.from_pydata(v, [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(prof) - 1)])
wall = bpy.data.objects.new('wall', me); sc.collection.objects.link(wall)
for p in me.polygons:
    p.use_smooth = True
m = bpy.data.materials.new('wall'); m.use_nodes = True; put(m, Base_Color=(0.6, 0.605, 0.615, 1), Roughness=0.95, Specular_IOR_Level=0.1); me.materials.append(m)


# ---- three lights
def lamp(name, at, size, watt, colour):
    d = bpy.data.lights.new(name, 'AREA'); d.shape = 'DISK'; d.size = size * H; d.energy = watt * H * H; d.color = colour
    l = bpy.data.objects.new(name, d); sc.collection.objects.link(l); l.location = mid + Vector(at) * H
    l.rotation_euler = (mid + Vector((0, 0, 0.15 * H)) - l.location).to_track_quat('-Z', 'Y').to_euler()


lamp('key', (-1.5, -2.1, 1.7), 1.5, 92, (1, 0.965, 0.92))
lamp('fill', (2.3, -1.9, 0.6), 2.2, 32, (0.88, 0.93, 1))
lamp('rim', (1.1, 1.5, 1.6), 1.3, 30, (1, 0.93, 0.84))
w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.9, 0.93, 1, 1); bg.inputs[1].default_value = 0.42

# ---- camera
W, Hp = map(int, o.size.split('x')); c = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', c); sc.collection.objects.link(cam); sc.camera = cam
c.lens = 85; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36
need = max(H * 1.2, (hi.x - lo.x) * 1.2 * Hp / W); dist = need * c.lens / c.sensor_height; q = math.radians(o.turn)
aim = Vector((mid.x, mid.y, mid.z)); cam.location = aim + Vector((math.sin(q) * dist, -math.cos(q) * dist, 0.1 * dist))
cam.rotation_euler = (aim - cam.location).to_track_quat('-Z', 'Y').to_euler()

# ---- the picture
r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = W, Hp, 100; r.filepath = o.png; r.image_settings.file_format = 'PNG'
if o.look:
    x, y, ww, hh = map(float, o.look.split(',')); r.use_border = r.use_crop_to_border = True
    r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x, x + ww, 1 - y - hh, 1 - y
cy = sc.cycles; cy.samples = o.samples; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02; cy.use_denoising = True; cy.max_bounces = 6
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
if o.blend:
    bpy.ops.wm.save_as_mainfile(filepath=o.blend)
bpy.ops.render.render(write_still=True)
print('saved', o.png)
