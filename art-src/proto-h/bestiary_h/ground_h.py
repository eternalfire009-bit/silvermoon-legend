"""30 Hz combat choreography. Ground compensation evaluates the skinned geometry."""
import math
import numpy as np
from mathutils import Matrix,Quaternion
from rig_humanoid_h import quat

def rot(x=0,y=0,z=0):return quat(x,y,z)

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
