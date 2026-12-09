# -*- coding: utf-8 -*-
"""h_common.py — 銀月大陸 proto-h 的 Blender 共用函式（起手式，Codex 可自由改寫／取代）

⚠ 這份是參考起手式：寫的時候的環境沒有 Blender，所以沒有在 Blender 裡實測過。若有 API 版本差異請直接修，
   不影響規格（規格看 docs/proto-h-art/ART_SPEC_H.md）。用法：在每個 <id>.py 最上面
       import sys, os; sys.path.insert(0, os.path.dirname(__file__)); from h_common import *
   執行：blender -b -P art-src/proto-h/<id>.py
"""
import bpy, bmesh, math, os
from mathutils import Vector

PAL_PX, CELL = 256, 16
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'proto-h', 'art'))
PALETTE_PNG = os.path.join(OUT, 'palette', 'palette_h.png')

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = 'METRIC'; bpy.context.scene.unit_settings.scale_length = 1.0

# ---------- 色盤 ----------
def swatch_uv(row, col):
    """色盤第 row 列第 col 格的中央 UV（Blender UV 原點在左下，所以 row 0 在圖的最上面）"""
    return ((col + 0.5) * CELL / PAL_PX, 1 - (row + 0.5) * CELL / PAL_PX)

_mats = {}
def material(name):
    """name ∈ Atlas / Tint / Glow / Leaf；全部吃同一張色盤"""
    if name in _mats: return _mats[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes.get('Principled BSDF')
    img = bpy.data.images.load(PALETTE_PNG); img.colorspace_settings.name = 'sRGB'
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = img; tex.interpolation = 'Closest'
    nt.links.new(tex.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 1.0
    if name == 'Glow':
        nt.links.new(tex.outputs['Color'], bsdf.inputs['Emission Color']); bsdf.inputs['Emission Strength'].default_value = 1.0
    _mats[name] = m; return m

def paint(obj, row, col, mat='Atlas'):
    """整個物件的所有面 UV 縮到同一格中央，並指定材質"""
    me = obj.data
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    u, v = swatch_uv(row, col)
    for l in me.uv_layers.active.data: l.uv = (u, v)
    me.materials.clear(); me.materials.append(material(mat)); return obj

# ---------- 積木 ----------
def _finish(obj, loc, rot, parent, flat=True):
    obj.location = loc; obj.rotation_euler = tuple(math.radians(a) for a in rot)
    if parent: obj.parent = parent
    if flat:
        for p in obj.data.polygons: p.use_smooth = False
    return obj
def box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, sw=(0, 8), mat='Atlas'):
    """size=(x,y,z)，loc 是中心（Blender 座標：Z 向上；正面朝 −Y）"""
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.active_object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True); paint(o, *sw, mat=mat); return _finish(o, loc, rot, parent)
def cyl(name, r, h, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, sw=(0, 8), seg=8, r2=None, mat='Atlas'):
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=(r if r2 is None else r2), depth=h); o = bpy.context.active_object; o.name = name
    paint(o, *sw, mat=mat); return _finish(o, loc, rot, parent)
def sphere(name, r, loc=(0, 0, 0), parent=None, sw=(0, 8), seg=8, ring=6, scale=(1, 1, 1), mat='Atlas'):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=r); o = bpy.context.active_object; o.name = name; o.scale = scale
    bpy.ops.object.transform_apply(scale=True); paint(o, *sw, mat=mat); return _finish(o, loc, (0, 0, 0), parent)
def group(name, parent=None):
    o = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(o)
    if parent: o.parent = parent
    return o

# ---------- 檢查與匯出 ----------
def tris(objs):
    n = 0
    for o in objs:
        if o.type == 'MESH':
            me = o.data; me.calc_loop_triangles(); n += len(me.loop_triangles)
    return n
def descendants(root): return [root] + [c for o in root.children_recursive for c in [o]]
def export_glb(root, path, budget=None):
    """匯出 root 與其子孫為 GLB（+Y Up；Blender 的 −Y 正面 → glTF +Z）"""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    objs = descendants(root); t = tris([o for o in objs if o.name not in ('Ruin', 'Damaged') and 'Ruin' not in [p.name for p in o.parent_recursive]])
    print(f'[{root.name}] tris={t}' + (f' (budget {budget})' if budget else ''))
    if budget and t > budget: raise SystemExit(f'三角面超過預算：{t} > {budget}')
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = root
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                              export_animations=True, export_skins=True, export_morph=False, export_image_format='AUTO')
    print('exported', path, round(os.path.getsize(path) / 1024, 1), 'KB')

# ---------- 預覽 ----------
def game_camera(target=(0, 0, 0.8)):
    """遊戲鏡頭：垂直 FOV 45°、俯角 51°、距離 ≈ 20.7 m。模型正面朝 Blender 的 −Y（＝glTF +Z，遊戲鏡頭就在 +Z 側看過來），所以鏡頭放在 −Y 側"""
    cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; cam.angle_y = math.radians(45)
    o = bpy.data.objects.new('cam', cam); bpy.context.collection.objects.link(o)
    d = 20.7; pitch = math.radians(51)
    o.location = (target[0], target[1] - d * math.cos(pitch), target[2] + d * math.sin(pitch))
    o.rotation_euler = (math.radians(90 - 51), 0, 0)
    bpy.context.scene.camera = o; return o
def render_views(prefix, root, size=512):
    """輸出 prefix_0/90/180/270.png（轉盤）與 prefix_game.png（遊戲鏡頭）。再用 tools/contact_sheet_h.py 拼圖。"""
    sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE_NEXT' if hasattr(bpy.types, 'RENDER_PT_eevee_next') else 'BLENDER_EEVEE'
    sc.render.film_transparent = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.render.resolution_x = sc.render.resolution_y = size
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 3; sun.rotation_euler = (math.radians(50), 0, math.radians(30)); bpy.context.collection.objects.link(sun)
    cam = game_camera()
    for a in (0, 90, 180, 270):
        root.rotation_euler[2] = math.radians(a); sc.render.filepath = f'{prefix}_{a}.png'; bpy.ops.render.render(write_still=True)
    root.rotation_euler[2] = 0
