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


