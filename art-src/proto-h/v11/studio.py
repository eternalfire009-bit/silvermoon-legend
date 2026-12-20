"""Blender headless: -P portrait_blender_h.py -- jobs.json temp_directory"""
import sys,json,math
from pathlib import Path
import bpy
from mathutils import Vector
ARGS=sys.argv[sys.argv.index("--")+1:]
OUT=Path(ARGS[1]);OUT.mkdir(exist_ok=True,parents=True)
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
    scene.cycles.samples = 10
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
    scene.render.resolution_x = scene.render.resolution_y = 480
    save(scene,name)

def save(scene,name):
    scene.render.filepath = str(OUT / (name+".png"))
    bpy.ops.render.render(write_still=True)


for job in json.loads(Path(ARGS[0]).read_text(encoding='utf8')):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=job['path'])
    objects=list(bpy.context.scene.objects)
    for obj in objects:
        if obj.type=='ARMATURE':obj.data.pose_position='REST'
    scene,cam=setup()
    for name,tier,promoted in job['pictures']:
        set_variant(objects,tier=tier,upgraded=promoted)
        hidden={'LOD1'}
        if tier<3:hidden.add('Band3_Add')
        if tier<2:hidden.add('Band2_Add')
        for obj in objects:
            if obj.type=='MESH' and not present(obj,hidden):obj.hide_render=True
        pitch=32 if 'bld_' in name else 16
        if 'ptr_bld' in name:
            photograph(scene,cam,geometry(objects),26,32,name)
        else:
            rig=next(o for o in objects if o.type=='ARMATURE')
            head=rig.matrix_world @ rig.data.bones['Head'].head_local
            mounted=name.endswith(('lcav','hcav','lancer'))
            spider=name.endswith('spider_queen')
            s=1.85 if 'warlord' in name else 1.56 if 'lich' in name else 1.32 if spider else 1.0
            focus=head+Vector((0,-.32 if mounted else -.045,.006 if mounted else .036*s))
            if mounted:focus.z-=.055
            theta=math.radians(41 if mounted else 17)
            cam.location=focus+Vector((math.sin(theta),-math.cos(theta),.20))*15
            aim(cam,focus)
            cam.data.type='ORTHO'
            cam.data.ortho_scale=1.94 if mounted else 1.30*s
            scene.render.resolution_x=scene.render.resolution_y=384
            save(scene,name)
