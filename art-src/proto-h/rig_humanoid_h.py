"""Humanoid H rig. Rest positions are in metres, Y up and +Z forward.
All bind axes are aligned so gestures can be shared without a retargeting map.
A joint record is (name, parent, rest-world pivot).
"""
from math import radians
from mathutils import Euler


def humanoid(scale=1.0):
    bones = [
        ('Root', None, (0, 0, 0)), ('Hips', 'Root', (0, .78, 0)),
        ('Spine', 'Hips', (0, .91, 0)), ('Chest', 'Spine', (0, 1.16, 0)),
        ('Neck', 'Chest', (0, 1.43, 0)), ('Head', 'Neck', (0, 1.49, .01)),
    ]
    for side, sign in [('L', 1), ('R', -1)]:
        for name, parent, x, y, z in [
            ('UpperArm', 'Chest', .27, 1.37, 0), ('LowerArm', 'UpperArm', .34, 1.13, .012),
            ('Hand', 'LowerArm', .37, .94, .07), ('UpperLeg', 'Hips', .147, .78, 0),
            ('LowerLeg', 'UpperLeg', .165, .44, .014), ('Foot', 'LowerLeg', .18, .13, .01),
        ]:
            bones.append((f'{name}.{side}', parent if parent in ('Chest', 'Hips') else f'{parent}.{side}',
                          (x * sign, y, z)))
    return [(name, parent, tuple(v*scale for v in pos)) for name, parent, pos in bones]


SOCKETS = {'Socket_Weapon_R':'Hand.R', 'Socket_Offhand_L':'Hand.L',
           'Socket_Back':'Chest', 'Socket_Head':'Head'}


def quat(x=0, y=0, z=0):
    q = Euler(tuple(map(radians, (x,y,z))), 'XYZ').to_quaternion()
    return (q.x, q.y, q.z, q.w)


def gestures(lord=False):
    """Sparse 30 fps animation keys; non-looping poses have explicit recovery/hold."""
    clips = {}
    def gesture(name, frames, curves):
        tracks = {}
        for joint, axes in curves.items():
            tracks[(joint,'rotation')] = [quat(*a) for a in axes]
        clips[name] = (frames, tracks)

    def xs(angles):
        return [(a,0,0) for a in angles]
    def ys(angles):
        return [(0,a,0) for a in angles]
    gesture('Idle',[0,30,60], {'Chest':xs([0,-2,0]),'Head':ys([0,-4,0]),
                               'LowerArm.R':xs([0,-3,0])})
    for name, frames, amount in [('Walk',[0,7,14,21,28],12),('Run',[0,4,9,14,18],20)]:
        curves = {'Chest':ys([0,4,0,-4,0])}
        for side,sign in [('L',1),('R',-1)]:
            stride=[0,sign*amount,0,-sign*amount,0]
            curves['UpperLeg.'+side]=xs(stride)
            curves['LowerLeg.'+side]=xs([max(0,-a)*1.25 for a in stride])
            curves['Foot.'+side]=xs([-a-max(0,-a)*1.25 for a in stride])
            curves['UpperArm.'+side]=xs([-a*.48 for a in stride])
        gesture(name,frames,curves)
    def zs(angles):
        return [(0,0,a) for a in angles]
    gesture('Attack',[0,5,9,13,18],{
        'Chest':ys([0,-6,8,3,0]),
        'UpperArm.R':zs([0,-9,7,3,0]),
        'LowerArm.R':xs([0,-7,4,1,0]),'Hand.R':zs([0,-16,-105,-42,0]),'Head':ys([0,8,-7,-2,0])})
    if lord:
        gesture('Slam',[0,9,17,21,28,35],{
            'UpperArm.R':zs([0,-12,-18,8,4,0]),'LowerArm.R':xs([0,-3,-8,5,2,0]),
            'Hand.R':zs([0,-17,-22,-156,-70,0]),
            'UpperArm.L':zs([0,8,14,-7,-3,0]),'Chest':xs([0,-2,-4,5,2,0]),
            'Head':xs([0,-5,-8,7,2,0])})
    gesture('Hit',[0,3,6,9],{'Chest':xs([0,-9,-5,0]),'Head':ys([0,12,5,0]),
                               'UpperArm.L':xs([0,-10,-6,0])})
    gesture('Death',[0,7,16,24,30],{
        'Spine':zs([0,-4,9,12,12]),'Chest':zs([0,-4,10,12,12]),
        'Head':xs([0,-5,15,20,20]),'UpperArm.L':zs([0,3,-7,-10,-10]),
        'Hand.R':zs([0,-5,-90,-145,-145]),
        'UpperLeg.R':xs([0,1,-26,-38,-38]),'LowerLeg.R':xs([0,0,49,71,71]),
        'Foot.R':xs([0,-1,-23,-33,-33]),'UpperLeg.L':xs([0,0,-24,-32,-32]),
        'LowerLeg.L':xs([0,0,52,66,66]),'Foot.L':xs([0,0,-28,-34,-34])})
    return clips


def create_blender_rig():
    """Instantiate an editable armature in an artist's Blender scene.

    The procedural GLBs and these Blender actions use identical pivots/gestures.
    Re-express game-axis rotations in each edit bone's local basis for posing.
    """
    import bpy
    from mathutils import Matrix, Quaternion, Vector
    armature=bpy.data.armatures.new('Humanoid H')
    obj=bpy.data.objects.new('Humanoid H',armature)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj
    obj.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    hierarchy=humanoid()
    def blender_point(p):
        return Vector((p[0],-p[2],p[1]))
    for name,parent,pivot in hierarchy:
        edit=armature.edit_bones.new(name)
        edit.head=blender_point(pivot)
        children=[(n,p) for n,par,p in hierarchy if par==name]
        if name=='Root': edit.tail=edit.head+Vector((0,0,.12))
        elif name.startswith('Foot'): edit.tail=edit.head+Vector((0,-.13,-.045))
        elif children: edit.tail=blender_point(children[0][1])
        else: edit.tail=edit.head+Vector((0,0,.17 if name=='Head' else -.08))
        if parent: edit.parent=armature.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.context.view_layer.update()
    for name,parent in SOCKETS.items():
        empty=bpy.data.objects.new(name,None)
        bpy.context.collection.objects.link(empty)
        empty.empty_display_size=.045
        empty.parent=obj
        empty.parent_type='BONE'
        empty.parent_bone=parent
        bpy.context.view_layer.update()
        empty.matrix_world=Matrix.Translation(armature.bones[parent].head_local)
    game_basis=Matrix.Rotation(radians(90),4,'X').to_quaternion()
    obj.animation_data_create()
    bpy.context.scene.render.fps=30
    for name,(frames,tracks) in gestures().items():
        action=bpy.data.actions.new(name)
        action.use_fake_user=True
        obj.animation_data.action=action
        for (joint,path),keys in tracks.items():
            bone=obj.pose.bones[joint]
            basis=bone.bone.matrix_local.to_quaternion().inverted() @ game_basis
            for frame,key in zip(frames,keys):
                x,y,z,w=key
                bone.rotation_quaternion=basis @ Quaternion((w,x,y,z)) @ basis.inverted()
                bone.keyframe_insert(data_path='rotation_quaternion',frame=frame,group=joint)
    obj.animation_data.action=bpy.data.actions['Idle']
    for bone in obj.pose.bones: bone.matrix_basis.identity()
    bpy.context.scene.frame_set(0)
    return obj


if __name__=='__main__':
    create_blender_rig()
