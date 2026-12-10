"""Render C2b busts with Blender Cycles. Usage: blender -b -P c2b_portraits.py -- model.glb ...
Every result is rendered from the actual rig, with optional visible promoted pauldrons.
"""
import bpy,sys,math
from pathlib import Path
from mathutils import Vector
def aim(ob,p): ob.rotation_euler=(Vector(p)-ob.location).to_track_quat('-Z','Y').to_euler()
def emit(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(path))
    objs=list(bpy.context.scene.objects)
    for obj in objs:
        if obj.type=='ARMATURE':obj.data.pose_position='REST'
    scene=bpy.context.scene
    scene.render.engine='CYCLES';scene.cycles.samples=8;scene.cycles.use_denoising=False
    scene.render.resolution_x=scene.render.resolution_y=256;scene.render.resolution_percentage=100
    scene.render.film_transparent=True;scene.view_settings.view_transform='Standard';scene.render.image_settings.file_format='WEBP'
    scene.render.image_settings.color_mode='RGBA';scene.render.image_settings.quality=96
    scene.world=bpy.data.worlds.new('Soft grey studio');scene.world.use_nodes=True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.73,.76,.82,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.54
    for name,at,power,tint in [('Warm key',(-4,-5,8),1.95,(1,.90,.80)),('Azure fill',(5,-3,3),.70,(.78,.87,1)),('Rim',(0,4,6),1.5,(1,.94,.83))]:
        lamp=bpy.data.lights.new(name,'SUN');lamp.energy=power;lamp.color=tint
        obj=bpy.data.objects.new(name,lamp);scene.collection.objects.link(obj);obj.location=at;aim(obj,(0,0,0))
    cam=bpy.data.objects.new('Bust lens',bpy.data.cameras.new('Bust'));scene.collection.objects.link(cam);scene.camera=cam
    h={'unit_knight':2.,'unit_shield':1.55,'unit_spear':1.85,'unit_bow':1.7,'unit_mage':1.8,'unit_healer':1.7,'unit_engineer':1.65,'unit_militia':1.65,'unit_villager':1.65,'unit_villager_f':1.55,'mob_mercenary':1.7}.get(path.stem,1.8)
    dep=bpy.context.evaluated_depsgraph_get()
    for promoted in ([False,True] if path.stem.startswith('unit_') else [False]):
        for obj in objs:
            if obj.type!='MESH':continue
            n=obj;names=[]
            while n:names.append(n.name.split('.')[0]);n=n.parent
            obj.hide_render='LOD1' in names or ('Promoted_Add' in names or 'Elite_Add' in names) and not promoted
        # Chest-up portrait independently framed from held weapon bounds. Fill the body, keep the face unobstructed.
        cam.data.type='ORTHO';cam.data.ortho_scale=h*.59
        focus=Vector((0,-.02,h*.763));v=Vector((.19,-.96,.20)).normalized()
        cam.location=focus+v*12;aim(cam,focus)
        art=path.parents[2];out=art/'icons/portraits';out.mkdir(exist_ok=True,parents=True)
        dest=out/('ptr_'+path.stem+('_p' if promoted else '')+'.webp')
        # Add breathing room to the bust without a background plate.
        border=.07;scene.render.use_border=True;scene.render.use_crop_to_border=False
        scene.render.border_min_x=scene.render.border_min_y=border;scene.render.border_max_x=scene.render.border_max_y=1-border
        scene.render.filepath=str(dest);bpy.ops.render.render(write_still=True)
        dest.with_stem(dest.stem+'_256').write_bytes(dest.read_bytes())
for arg in sys.argv[sys.argv.index('--')+1:]:emit(Path(arg).resolve())
