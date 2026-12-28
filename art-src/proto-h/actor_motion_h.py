"""30 Hz combat choreography. Ground compensation evaluates the skinned geometry."""
import math
import numpy as np
from mathutils import Matrix,Quaternion
from rig_humanoid_h import quat

def rot(x=0,y=0,z=0):return quat(x,y,z)

def gestures_v2(role):
    clips={}
    boss=role.startswith('boss')
    caster=role.endswith(('mage','healer')); bow=role.endswith(('archer','bow'))
    def add(name,frames,curves,other=None):
        data={(bone,'rotation'):[rot(*p) for p in pts] for bone,pts in curves.items()}
        if other:data.update(other)
        clips[name]=(frames,data)
    def xs(v):return [(a,0,0) for a in v]
    def ys(v):return [(0,a,0) for a in v]
    def zs(v):return [(0,0,a) for a in v]
    add('Idle',[0,15,30,45,60],{'Chest':xs([0,-2,-4,-2,0]),'Head':ys([0,3,0,-3,0]),'LowerArm.R':xs([0,2,4,2,0])})
    for name,end,thigh,arms,knee in [('Walk',28,33,24,29),('Run',18,43,31,51)]:
        frames=sorted({round(i*end/8) for i in range(9)})
        ph=[2*math.pi*f/end for f in frames]
        curves={'Chest':[(5 if name=='Run' else 0,3*math.sin(t),0) for t in ph],
                'Spine':ys([3*math.sin(t) for t in ph])}
        for side,sgn in [('L',1),('R',-1)]:
            stride=[sgn*thigh*math.sin(t) for t in ph]
            bend=[knee*max(0,-sgn*math.cos(t))**1.3 for t in ph]
            curves['UpperLeg.'+side]=xs(stride)
            curves['LowerLeg.'+side]=xs(bend)
            curves['Foot.'+side]=xs([-u-v*.72 for u,v in zip(stride,bend)])
            curves['UpperArm.'+side]=xs([-sgn*arms*math.sin(t) for t in ph])
            curves['LowerArm.'+side]=xs([(-27 if name=='Run' else -9)+7*sgn*math.cos(t) for t in ph])
        add(name,frames,curves)
    if bow:
        attack={'UpperArm.L':xs([0,-36,-97,-64,0]),'UpperArm.R':[(0,0,0),(-34,-18,-30),(-62,39,-52),(-27,18,-30),(0,0,0)],
                'LowerArm.R':ys([0,-52,44,23,0]),'Chest':ys([0,-13,14,7,0]),'Head':ys([0,-8,4,2,0])}
    elif caster:
        attack={'UpperArm.R':xs([0,-112,-42,-26,0]),'UpperArm.L':xs([0,-45,-87,-50,0]),
                'LowerArm.R':ys([0,25,-14,-6,0]),'Chest':xs([0,-14,18,7,0]),'Head':xs([0,-7,10,3,0])}
    else:
        attack={'UpperArm.R':[(0,0,0),(-85,3,-32),(24,-21,-11),(-8,-10,-4),(0,0,0)],
                'LowerArm.R':xs([0,-39,-12,-4,0]),'UpperArm.L':xs([0,-15,-33,-19,0]),
                'Chest':ys([0,-23,24,12,0]),'Hips':ys([0,-5,9,4,0]),'Head':ys([0,10,-8,-2,0])}
    add('Attack',[0,5,9,13,18],attack)
    add('Hit',[0,3,6,9],{'Spine':xs([0,-12,-6,0]),'Head':xs([0,-13,-5,0]),'UpperArm.L':xs([0,-9,-5,0])})
    # Falling onto the back, the legs buckle before the shoulders touch down.
    add('Death',[0,5,11,18,23,30],{'Hips':xs([0,-5,-31,-73,-101,-101]),
        'UpperLeg.L':xs([0,-8,13,-6,-11,-11]),'UpperLeg.R':xs([0,-15,8,2,6,6]),
        'LowerLeg.L':xs([0,15,41,24,16,16]),'LowerLeg.R':xs([0,24,44,12,8,8]),
        'Head':xs([0,-10,-8,9,6,6]),'UpperArm.R':zs([0,13,-22,-39,-45,-45]),
        'UpperArm.L':zs([0,-11,25,49,53,53]),'Hand.R':xs([0,9,-20,-47,-59,-59])})
    if boss:
        add('Slam',[0,7,15,21,27,35],{'UpperArm.R':xs([0,-82,-148,5,-19,0]),'LowerArm.R':xs([0,-27,-41,-6,-14,0]),
            'UpperArm.L':xs([0,-43,-89,-36,-19,0]),'Spine':xs([0,-9,-19,24,12,0]),
            'Head':xs([0,-6,-13,11,5,0]),'UpperLeg.L':xs([0,-10,-14,-26,-12,0])})
    if caster or bow and role.startswith('hero') or role=='hero_knight':
        add('Cast',[0,7,14,20,27],{'UpperArm.L':[(0,0,0),(-44,0,20),(-108,0,29),(-78,0,19),(0,0,0)],
             'UpperArm.R':[(0,0,0),(-42,0,-19),(-110,0,-31),(-68,0,-16),(0,0,0)],
             'Chest':xs([0,-6,-14,8,0]),'Head':xs([0,-7,-14,3,0])})
    if role.startswith('hero'):
        add('Jump',[0,4,9,15,20,24],{'UpperLeg.L':xs([0,-35,-61,-40,-20,0]),'UpperLeg.R':xs([0,-30,-51,-35,-17,0]),
            'LowerLeg.L':xs([0,55,67,52,34,0]),'LowerLeg.R':xs([0,47,56,39,26,0]),
            'UpperArm.R':xs([0,20,-69,-56,-25,0]),'UpperArm.L':xs([0,18,-62,-42,-14,0])})
    if role=='unit_villager':
        add('Build',[0,7,12,16,24],{'UpperArm.R':xs([0,-87,-108,12,0]),'Chest':xs([0,-6,-9,17,0]),
            'Head':xs([0,6,0,11,0]),'LowerArm.R':xs([0,-34,-49,-8,0])})
    return clips

def gels():
    clips={}
    def add(name,frames,y,lean,wide=None,bounce=None):
        if wide is None: wide=[1+(1-v)*1.15 for v in y]
        tracks={('BodyJoint','scale'):[(x,h,x) for x,h in zip(wide,y)],
                ('Crest','rotation'):[rot(v,0,0) for v in lean]}
        clips[name]=(frames,tracks)
    add('Idle',[0,15,30,45,60],[1,.914,1,1.086,1],[0,3,0,-3,0])
    add('Walk',[0,5,9,14,19,23,28],[1,.902,.953,1.092,1.044,.91,1],[0,8,5,-9,-2,8,0])
    add('Run',[0,3,7,10,14,18],[1,.895,1.10,1.036,.903,1],[0,10,-15,-8,12,0])
    add('Attack',[0,5,9,13,18],[1,.71,1.30,.86,1],[0,16,-20,7,0])
    add('Hit',[0,3,6,9],[1,.895,1.08,1],[0,-14,7,0])
    add('Death',[0,5,12,19,23,30],[1,1.13,.69,.32,.19,.19],[0,9,-15,-34,-42,-42])
    return clips

def grounded(bones,clips,by_joint):
    """Evaluate every authored 30 Hz frame, align the lowest full-detail vertex.
    Save resulting Root Y as its own sampled channel. The horizontal root never moves.
    """
    positions={k:np.asarray(list(p),dtype=float) for k,p in by_joint.items() if p}
    rest={n:np.asarray(p) for n,_,p in bones}
    result={}
    for cn,(frames,tracks) in clips.items():
        end=frames[-1]; corrections=[]
        for frame in range(end+1):
            idx=min(max(0,np.searchsorted(frames, frame,side='right')-1),len(frames)-2)
            f=(frame-frames[idx])/(frames[idx+1]-frames[idx])
            transforms={};low=math.inf
            for name,parent,pos in bones:
                off=rest[name]-(rest[parent] if parent else 0)
                m=np.eye(4)
                for typ in ('rotation','scale','translation'):
                    keys=tracks.get((name,typ))
                    if keys is None:continue
                    a=keys[idx];b=keys[idx+1]
                    if typ=='rotation':
                        qa=Quaternion((a[3],*a[:3])); qb=Quaternion((b[3],*b[:3]))
                        m[:3,:3]=np.array(qa.slerp(qb,float(f)).to_matrix())
                    elif typ=='scale':m[:3,:3]=m[:3,:3]@np.diag(np.asarray(a)*(1-f)+np.asarray(b)*f)
                    else:off=np.asarray(a)*(1-f)+np.asarray(b)*f
                m[:3,3]=off
                if parent:m=transforms[parent]@m
                transforms[name]=m
                if name in positions:
                    ys=(positions[name]-rest[name])@m[1,:3]+m[1,3]
                    low=min(low,float(min(ys)))
            # The deliberate airborne portion is additive; leave grounding exact on landing.
            lift=0
            t=frame/end
            if cn=='Jump':lift=.40*max(0,math.sin(math.pi*min(1,max(0,(t-.16)/.66))))
            if 'BodyJoint' in rest and cn in ('Walk','Run'):
                lift=(.055 if cn=='Walk' else .085)*max(0,math.sin(2*math.pi*(t-.24)))
            corrections.append((0,round(-low+lift,6),0))
        result[cn]=(frames,tracks,{('Root','translation'):(list(range(end+1)),corrections)})
    return result
