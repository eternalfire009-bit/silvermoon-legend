"""Anatomical accents, asymmetric anticipation and follow-through for each species."""
from math import sin,cos,pi
from mathutils import Quaternion,Euler
from rig_humanoid_h import quat

# Shoulder yaw L/R, forearm roll L/R, chin yaw, chest twist, hand flexion L/R,
# leg stance L/R, phase offset, recoil cadence. The asymmetry matches the weapon or anatomy.
STANCES={
'mini_lord':(-14,27,22,-11,14,-8,-18,26,4,-8,.12,1),
'crown_colossus':(32,-37,-28,28,-3,0,-27,-23,16,-15,.45,2),
'fest_winter':(-21,21,14,-14,0,-4,18,18,-12,12,.05,2),
'fest_spring':(18,-13,-23,16,21,12,8,-12,3,-5,.36,3),
'fest_hallow':(-33,10,37,19,-23,15,34,-28,12,-4,.68,2),
'fest_moon':(22,33,16,-35,-17,-13,-12,32,-6,-12,.20,1),
'golem':(18,-21,28,-31,6,-10,-22,25,22,-25,.61,1),
'obsidian':(-12,-25,-29,20,25,14,-28,-7,-20,9,.24,3),
'skeleton':(28,-9,24,33,-20,4,30,10,-7,20,.76,3),
'bonearcher':(-41,29,32,-34,20,-17,22,-22,-22,-7,.47,2),
'ghoul_shaman':(37,13,-32,-18,-21,15,-16,-35,9,12,.84,2),
'throne_guard':(-39,12,-20,-35,6,7,29,23,24,4,.43,1),
'sporeling':(-32,34,14,-13,24,-12,-38,35,-17,-8,.18,2),
'spitter':(33,-35,-10,10,-24,2,16,-16,27,-23,.56,3),
'bomber':(17,-38,38,21,24,-15,-31,20,-20,21,.07,3),
'ruin_sentinel':(0,0,0,0,33,18,0,0,0,0,.54,2),
'shard_stalker':(-16,-18,17,34,-18,-18,31,-26,11,-22,.72,3),
'wolf':(0,0,0,0,18,-11,0,0,15,1,.22,2),
'scorpion':(0,0,0,0,-18,-14,0,0,-20,3,.79,3)}
def direct(id,bones,clips):
    tag=id.split('_',1)[1];L,R,el,er,chin,torso,wl,wr,kl,kr,phase,beat=STANCES[tag]
    for action,(frames,tracks) in clips.items():
        for j,(n,par,p) in enumerate(bones):
            if n=='Root':continue
            s=1 if n.endswith('.L') else -1 if n.endswith('.R') else 0
            arm=L if s>0 else R;elbow=el if s>0 else er;wrist=wl if s>0 else wr;knee=kl if s>0 else kr
            if n.startswith('UpperArm'): posture=(0,arm*.72,-arm*.35)
            elif n.startswith('LowerArm'): posture=(elbow*.42,elbow,elbow*.18)
            elif n.startswith('Hand'): posture=(wrist*.56,wrist*.50,wrist)
            elif n in ('Chest','Torso'): posture=(0,torso*.47,torso*.22)
            elif n in ('Neck','Head'): posture=(chin*.16,chin*(.62 if n=='Head' else .34),chin*.20)
            elif n=='Hips': posture=(0,torso*.24,0)
            elif n.startswith(('UpperLeg','LowerLeg','Foot')):posture=(0,knee*.68,knee*.18)
            elif n.startswith(('Leg','Knee','Pincer')):posture=(0,knee*(.4+.16*(j%3)),knee*.25)
            elif n.startswith('Orbit'):posture=(chin*.39,torso*(.85+j*.06),chin*.38)
            elif n in ('Tail','Tail2','Cap','Wick','Tongue','Keg','Pouch','BowTip','SporeA','SporeB'):posture=(chin*.29,torso*.77,-chin*.60)
            else:continue
            if tag=='shard_stalker' and action in ('Walk','Run') and n.startswith(('Leg','Knee')):posture=tuple(v*.19 for v in posture)
            prior=tracks.get((n,'rotation'),[(0,0,0,1)]*len(frames));qs=[]
            for i,f in enumerate(frames):
                t=f/frames[-1]
                if action=='Death':
                    t=min(t,.72)/.72
                    # Already braced creatures topple toward their weighted side. Limbs relax
                    # into different final positions, not mirrored versions of the standing pose.
                    gain=.32+1.21*t;lag=sin(pi*t+phase*pi)*sin(pi*t)
                elif action in ('Walk','Run','Fuse'):
                    gain=.69;lag=sin(2*pi*(t+phase)+(0 if s>0 else pi))
                elif action=='Idle':
                    gain=.74;lag=sin(2*pi*(t+phase))
                elif action=='Hit':
                    gain=.69;lag=sin(pi*t)**.8*(1+cos(2*pi*(t+phase)*beat)*.24)
                else:
                    gain=.68;lag=sin(pi*t)*(sin(2*pi*(t+phase)) if action in ('Cast','Slam') else cos(pi*(t-.5)*beat))
                k=.40 if action=='Idle' else .64 if action in ('Walk','Run') else .95
                offset=quat(*(a*(gain+k*lag) for a in posture))
                old=prior[i];q=Quaternion((offset[3],*offset[:3]))@Quaternion((old[3],*old[:3]));qs.append((q.x,q.y,q.z,q.w))
            tracks[n,'rotation']=qs
    if tag in ('fest_winter','fest_spring'):
        # A quadruped buckles at all four hocks and turns its nose to the ground.
        fs,tr=clips['Death'];sign=1 if tag=='fest_spring' else -1
        targets={'Hips':(23,sign*9,18*sign),'Spine':(16,0,6*sign),'Chest':(47,-sign*8,8*sign),'Neck':(28,sign*22,0),'Head':(12,-sign*12,30*sign)}
        for side,s in [('L',1),('R',-1)]:
            targets.update({'UpperArm.'+side:(-65+s*18,-s*20,s*35),'LowerArm.'+side:(88+s*12,0,0),'Hand.'+side:(-20,0,s*14),'UpperLeg.'+side:(-47-s*11,0,s*26),'LowerLeg.'+side:(85+s*7,0,0),'Foot.'+side:(-18,0,0)})
        for n,angles in targets.items():
            arr=tr.get((n,'rotation'),[(0,0,0,1)]*len(fs));dest=quat(*angles)
            end=Quaternion((dest[3],*dest[:3]));vals=[]
            for i,f in enumerate(fs):
                old=arr[i];q=Quaternion((old[3],*old[:3]))
                t=max(0,min(1,(f/fs[-1]-.12)/.55));q=q.slerp(end,t*t*(3-2*t))
                vals.append((q.x,q.y,q.z,q.w))
            tr[n,'rotation']=vals
    if tag in ('fest_moon','ghoul_shaman'):
        fs,tr=clips['Death']
        for n in ('Chest','Neck','Head'):
            vals=tr.get((n,'rotation'))
            if not vals:continue
            for i,f in enumerate(fs):
                k=min(1,f/(fs[-1]*.70));a=quat(0,0,(-1 if tag=='fest_moon' else 1)*7*k)
                old=vals[i];q=Quaternion((a[3],*a[:3]))@Quaternion((old[3],*old[:3]));vals[i]=(q.x,q.y,q.z,q.w)
        if tag=='ghoul_shaman':tr['Hips','scale']=[(1,1-.32*min(1,f/(fs[-1]*.70)),1) for f in fs]
    if tag=='fest_moon':
        # The lunar standard lands along his side. Fold the elbow and let go with the wrist.
        fs,tr=clips['Death']
        for n,angles in [('UpperArm.R',(-35,-27,-65)),('LowerArm.R',(-30,45,-66)),('Hand.R',(28,-52,81)),('Hips',(-114,4,13))]:
            arr=tr[n,'rotation'];dest=quat(*angles);end=Quaternion((dest[3],*dest[:3]))
            for i,f in enumerate(fs):
                t=max(0,min(1,(f/fs[-1]-.37)/.34))
                old=arr[i];q=Quaternion((old[3],*old[:3])).slerp(end,t)
                arr[i]=(q.x,q.y,q.z,q.w)
    return clips
