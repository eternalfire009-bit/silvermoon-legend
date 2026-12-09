"""Blender 5.2: blender -b -P render_pilot.py -- <temporary PNG folder> [ids...].

Re-import exported GLBs so the proofs also exercise the runtime coordinate conversion.
finish_pilot.py combines these renders with Pillow; it does not redraw portraits.
"""
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

ART = Path(__file__).resolve().parents[2] / "public/proto-h/art"
IDS = ["bld_main", "bld_barracks", "bld_magic", "bld_ironmine", "unit_shield", "mob_slime", "boss_mini_lord"]
ARGS = sys.argv[sys.argv.index("--")+1:]
OUT = Path(ARGS[0])
OUT.mkdir(exist_ok=True, parents=True)

def present(obj, hidden):
    while obj:
        if obj.name.split(".")[0] in hidden:
            return False
        obj = obj.parent
    return True

def set_variant(objects, tier=3, ruin=False, upgraded=False):
    hidden = {"Ruin", "Damaged"}
    if tier != 1:
        hidden.add("T1_Only")
    if tier != 2:
        hidden.add("T2_Only")
    if tier < 3:
        hidden.add("T3_Add")
    if tier < 2:
        hidden.add("T2_Add")
    if not upgraded:
        hidden.update(("Elite_Add", "Promoted_Add", "Band2_Add", "Band3_Add"))
    for obj in objects:
        if obj.type == "MESH":
            obj.hide_render = (present(obj, {"Ruin"}) if ruin else not present(obj, hidden))

def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()

def setup():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.render.film_transparent = True
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "Standard"
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.world = bpy.data.worlds.new("StudioAmbient")
    scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value = (.56,.55,.53,1)
    scene.world.node_tree.nodes["Background"].inputs[1].default_value = .62
    for name, direction, power, color in [
        ("Warm key",(-4,-6,8),2.1,(1,.92,.81)),
        ("Sky fill",(4,-1,4),.85,(.78,.88,1)),
        ("Rim",(1,4,6),1.35,(1,.94,.85)),
    ]:
        light = bpy.data.lights.new(name, "SUN")
        light.energy, light.color = power, color
        obj = bpy.data.objects.new(name,light)
        scene.collection.objects.link(obj)
        obj.location = direction
        aim(obj,(0,0,0))
    camera = bpy.data.objects.new("Proof camera",bpy.data.cameras.new("Proof lens"))
    scene.collection.objects.link(camera)
    scene.camera = camera
    return scene, camera

def geometry(objects):
    deps = bpy.context.evaluated_depsgraph_get()
    points = []
    for obj in objects:
        if obj.type == "MESH" and not obj.hide_render:
            ev = obj.evaluated_get(deps)
            points.extend(ev.matrix_world @ v.co for v in ev.data.vertices)
    return points

def photograph(scene, cam, points, angle, pitch, name):
    theta, phi = map(math.radians,(angle,pitch))
    towards = Vector((math.sin(theta)*math.cos(phi),-math.cos(theta)*math.cos(phi),math.sin(phi)))
    cam.location = towards*30
    aim(cam,(0,0,0))
    right = cam.rotation_euler.to_matrix() @ Vector((1,0,0))
    up = cam.rotation_euler.to_matrix() @ Vector((0,1,0))
    xs, ys = [p.dot(right) for p in points], [p.dot(up) for p in points]
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = 1.13*max(max(xs)-min(xs),max(ys)-min(ys))
    cam.location += right*((min(xs)+max(xs))/2) + up*((min(ys)+max(ys))/2)
    scene.render.resolution_x = scene.render.resolution_y = 384
    save(scene,name)

def save(scene,name):
    scene.render.filepath = str(OUT / (name+".png"))
    bpy.ops.render.render(write_still=True)

def scale_figure(x):
    # Front-facing 1.90 m silhouette, extruded so the pitched camera sees a solid figure.
    outline = [(0,1.90),(.10,1.86),(.12,1.74),(.075,1.64),(.22,1.58),(.30,1.39),
               (.36,1.12),(.29,1.09),(.19,1.30),(.15,1.36),(.15,.99),(.18,.83),
               (.18,.51),(.21,.06),(.22,0),(.075,0),(.045,.43),(0,.80)]
    profile = outline + [(-a,b) for a,b in reversed(outline[1:-1])]
    count = len(profile)
    verts = [(x+a,y,z) for y in (-.11,.11) for a,z in profile]
    faces = [tuple(reversed(range(count))),tuple(range(count,2*count))]
    faces += [(i,(i+1)%count,(i+1)%count+count,i+count) for i in range(count)]
    mesh=bpy.data.meshes.new("Scale silhouette")
    mesh.from_pydata(verts,[],faces)
    ob=bpy.data.objects.new("1.9 m",mesh)
    bpy.context.scene.collection.objects.link(ob)
    mat=bpy.data.materials.new("Scale slate")
    mat.use_nodes = True
    mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.10,.13,.15,1)
    mesh.materials.append(mat)
    return ob

def game_view(scene,cam,points,aid):
    # 900 px vertical and 45 degrees at 20.7 m: 52.49 px/m on target plane.
    scene.render.resolution_x, scene.render.resolution_y = 1152, 900
    cam.data.type="PERSP"
    cam.data.sensor_fit="VERTICAL"
    cam.data.sensor_height=32
    cam.data.lens=16/math.tan(math.radians(22.5))
    target=Vector((0,0,.8))
    pitch=math.radians(51)
    cam.location=target+Vector((0,-20.7*math.cos(pitch),20.7*math.sin(pitch)))
    aim(cam,target)
    bpy.context.view_layer.update()
    # Sensor shift recentres tall towers without zooming or changing the perspective.
    coords=[world_to_camera_view(scene,cam,p) for p in points]
    cam.data.shift_y=(max(p.y for p in coords)+min(p.y for p in coords))/2-.5
    scale_figure(max(p.x for p in points)+.68)
    save(scene,aid+"_game")

def render(aid):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    glb, = (ART/"models").glob("*/"+aid+".glb")
    bpy.ops.import_scene.gltf(filepath=str(glb))
    objects=list(bpy.context.scene.objects)
    for obj in objects:
        if obj.type == "ARMATURE":
            obj.data.pose_position="REST"
    scene,cam=setup()
    set_variant(objects)
    points=geometry(objects)
    for angle in (0,90,180,270):
        photograph(scene,cam,points,angle,16,aid+"_"+str(angle))
    if aid=="bld_main":
        for tier in (1,2,3):
            set_variant(objects,tier=tier)
            photograph(scene,cam,geometry(objects),25,35,"ptr_bld_main_t"+str(tier))
    else:
        set_variant(objects,tier=1)
        portrait="ptr_boss_mini_1" if aid=="boss_mini_lord" else "ptr_"+aid
        photograph(scene,cam,geometry(objects),25,35,portrait)
    if aid.startswith("bld_"):
        set_variant(objects,ruin=True)
        photograph(scene,cam,geometry(objects),25,35,aid+"_alternate")
    else:
        set_variant(objects,upgraded=True)
        photograph(scene,cam,geometry(objects),25,24,aid+"_alternate")
    set_variant(objects)
    game_view(scene,cam,points,aid)

for asset in ARGS[1:] or IDS:
    if asset not in IDS:
        raise ValueError(asset)
    render(asset)
