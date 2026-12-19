"""Blender headless: -P cosmetic_city_h.py -- main-building.glb skin1.png output1.webp [...]"""
import sys
import math
from pathlib import Path
import bpy
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]
def aim(o,xyz):o.rotation_euler=(Vector(xyz)-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=args[0])
scene=bpy.context.scene
for ob in list(scene.objects):
    node=ob
    while node:
        if node.name in {'Ruin','Damaged','T3_Add','T1_Only'}:
            ob.hide_render=True;break
        node=node.parent
visible=[o for o in scene.objects if o.type=='MESH' and not o.hide_render]
scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=True
scene.render.resolution_x=scene.render.resolution_y=256;scene.render.resolution_percentage=100
scene.render.film_transparent=True;scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.color_mode='RGBA';scene.render.image_settings.quality=93
scene.view_settings.view_transform='Standard'
scene.world=bpy.data.worlds.new('Town daylight');scene.world.use_nodes=True
scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.60,.61,.63,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.52
for j,(direction,power,color) in enumerate([((-4,-6,8),2.2,(1,.94,.85)),((4,-2,5),.78,(.81,.90,1)),((2,6,7),1.04,(1,.91,.79))]):
    lamp=bpy.data.lights.new('light'+str(j),'SUN');lamp.energy=power;lamp.color=color
    obj=bpy.data.objects.new('studio',lamp);scene.collection.objects.link(obj);obj.location=direction;aim(obj,(0,0,0))
cam=bpy.data.objects.new('Town portrait camera',bpy.data.cameras.new('Orthographic'))
scene.collection.objects.link(cam);scene.camera=cam
phi=math.radians(33);a=math.radians(27)
cam.location=Vector((math.sin(a)*math.cos(phi),-math.cos(a)*math.cos(phi),math.sin(phi)))*30;aim(cam,(0,0,0))
R=cam.rotation_euler.to_matrix();right=R@Vector((1,0,0));up=R@Vector((0,1,0))
points=[ob.matrix_world@v.co for ob in visible for v in ob.data.vertices]
xx=[v.dot(right) for v in points];yy=[v.dot(up) for v in points]
cam.data.type='ORTHO';cam.data.ortho_scale=max(max(xx)-min(xx),max(yy)-min(yy))/.875
cam.location+=right*(min(xx)+max(xx))/2+up*(min(yy)+max(yy))/2
for palette,out in zip(args[1::2],args[2::2]):
    img=bpy.data.images.load(palette,check_existing=False);img.colorspace_settings.name='sRGB'
    for material in bpy.data.materials:
        if material.node_tree:
            for node in material.node_tree.nodes:
                if node.type=='TEX_IMAGE':node.image=img;node.interpolation='Closest'
    Path(out).parent.mkdir(exist_ok=True,parents=True);scene.render.filepath=out
    bpy.ops.render.render(write_still=True)
