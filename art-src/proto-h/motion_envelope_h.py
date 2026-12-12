"""Check skinned vertices at gameplay frame rate (not rest accessor bounds).
Motion is retimed on integer frames. Adapt pose accents to the model's collision
envelope and compensate vertical drift at the pelvis, never on the root.
"""
from mathutils import Matrix, Quaternion, Vector
import numpy as np


def quaternion(value):
    x,y,z,w=value
    return Quaternion((w,x,y,z))


def xyzw(q):
    return (q.x,q.y,q.z,q.w)


def fit_clips(bones,clips,points):
    rest={name:Vector(pos) for name,_,pos in bones}
    offsets={n:rest[n]-rest[p] if p else rest[n] for n,p,_ in bones}
    local={n:np.array(list(coords),dtype=float)-np.array(rest[n]) for n,coords in points.items()}
    points_all=np.concatenate([a+np.array(rest[n]) for n,a in local.items()])
    ref=points_all.max(axis=0)-points_all.min(axis=0)
    carrier='Hips' if 'Hips' in rest else 'BodyJoint'

    def pose(tracks,frames,frame):
        j=next((j for j in range(len(frames)-1) if frame<=frames[j+1]),len(frames)-2)
        t=(frame-frames[j])/(frames[j+1]-frames[j])
        world={}
        positions=[]
        for name,parent,_ in bones:
            loc=offsets[name]
            rot=Quaternion()
            scale=Vector((1,1,1))
            for key in ('rotation','translation','scale'):
                channel=tracks.get((name,key))
                if channel is None:continue
                a,b=channel[j:j+2]
                if key=='rotation':
                    rot=quaternion(a).slerp(quaternion(b),t)
                elif key=='scale':
                    scale=Vector(a).lerp(Vector(b),t)
                else:
                    loc=Vector(a).lerp(Vector(b),t)
            m=Matrix.LocRotScale(loc,rot,scale)
            if parent:m=world[parent]@m
            world[name]=m
            if name in local:
                mat=np.array(m)
                positions.append(local[name]@mat[:3,:3].T+mat[:3,3])
        xyz=np.concatenate(positions)
        return xyz.min(axis=0),xyz.max(axis=0)

    results={}
    for clip,(frames,original) in clips.items():
        def at_strength(factor):
            tracks={}
            for (joint,key),values in original.items():
                if key=='rotation':
                    scaled=[xyzw(Quaternion().slerp(quaternion(q),factor)) for q in values]
                else:
                    base=Vector((1,1,1)) if key=='scale' else offsets[joint]
                    scaled=[tuple(base.lerp(Vector(v),factor)) for v in values]
                tracks[(joint,key)]=scaled
            return tracks

        def test(tracks):
            deviations=[]
            for n in range(frames[-1]+1):
                low,high=pose(tracks,frames,n)
                deviations.append(max(abs((high-low)/ref-1)))
            return max(deviations)
        factor=1.
        tracks=at_strength(factor)
        while test(tracks)>.092:
            factor*=.88
            tracks=at_strength(factor)
        # Keep the lowest contact patch on the floor at every sampled pose.
        contacts=[]
        contact_frames=list(range(frames[-1]+1))
        for f in contact_frames:
            low,_=pose(tracks,frames,f)
            v=offsets[carrier].copy()
            v.y-=low[1]
            contacts.append(tuple(v))
        all_bounds=[pose(tracks,frames,f) for f in range(frames[-1]+1)]
        deviation=max(max(abs((hi-lo)/ref-1)) for lo,hi in all_bounds)
        drift=max(abs(lo[1]+contacts[f][1]-offsets[carrier].y) for f,(lo,_) in enumerate(all_bounds))
        additional={}
        if max(abs(v[1]-offsets[carrier].y) for v in contacts)>1e-5:
            additional[(carrier,'translation')]=(contact_frames, contacts)
        print(f'  {clip}: gesture {factor:.2f}; silhouette deviation={100*deviation:.2f}%, ground drift={drift:.4f} m')
        results[clip]=(frames,tracks,additional)
    return results
