"""Weld short edges on the same joint and decimate each articulated surface independently."""
from collections import defaultdict
import numpy as np
import bpy

def assemble(out, points, indices, uv, joint):
    vs, fs, known = out
    for index in indices:
        key=(tuple(round(float(v),6) for v in points[index]), tuple(uv), joint)
        if key not in known:
            known[key]=len(vs); vs.append(key)
        fs.append(known[key])

def pieces(parts):
    for mat,(verts,inds,_) in parts.items():
        atlases=defaultdict(list)
        for idx in np.asarray(inds).reshape(-1,3):
            p,uv,j=verts[idx[0]]
            atlases[j,uv].append([verts[i][0] for i in idx])
        for (joint,uv),tris in atlases.items():
            points,faces=np.unique(np.asarray(tris).reshape(-1,3),axis=0,return_inverse=True)
            yield mat,joint,uv,points,faces.reshape(-1,3)

def welded(points,faces):
    # Contract only the shortest edge of undersized faces, keeping neighbours watertight.
    for _ in range(18):
        tr=points[faces]
        areas=np.linalg.norm(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]),axis=1)*.5
        tiny=np.flatnonzero(areas < .00002505)
        if len(tiny)==0: break
        links=np.arange(len(points))
        for k in tiny:
            f=faces[k]
            pairs=[(f[0],f[1]),(f[1],f[2]),(f[2],f[0])]
            a,b=min(pairs,key=lambda ab: np.sum((points[ab[0]]-points[ab[1]])**2))
            while links[a]!=a:a=links[a]
            while links[b]!=b:b=links[b]
            if a!=b:links[max(a,b)]=min(a,b)
        while np.any(links!=links[links]): links=links[links]
        faces=links[faces]
        faces=faces[(faces[:,0]!=faces[:,1])&(faces[:,1]!=faces[:,2])&(faces[:,0]!=faces[:,2])]
        if not len(faces):break
    return points, faces

def meshmap():return defaultdict(lambda:([],[],{}))
def clean(groups):
    out={}
    for name,parts in groups.items():
        dst=meshmap()
        for mat,j,uv,pts,fs in pieces(parts):
            pts,fs=welded(pts,fs)
            if len(fs):assemble(dst[mat],pts,fs.ravel(),uv,j)
        out[name]=dst
    return out

def build_lod(groups,asset_id):
    out=meshmap()
    for mat,j,uv,pts,fs in pieces(groups['Body']):
        if len(fs)<12: continue
        mesh=bpy.data.meshes.new('articulated LOD');mesh.from_pydata(pts.tolist(),[],fs.tolist())
        obj=bpy.data.objects.new('silhouette',mesh);bpy.context.collection.objects.link(obj)
        mod=obj.modifiers.new('collapse facets','DECIMATE');mod.ratio=.20
        ev=obj.evaluated_get(bpy.context.evaluated_depsgraph_get());low=ev.to_mesh();low.calc_loop_triangles()
        p=np.asarray([list(v.co) for v in low.vertices]);f=np.asarray([list(t.vertices) for t in low.loop_triangles],dtype=int).reshape(-1,3)
        if len(f):
            p,f=welded(p,f)
            assemble(out[mat],p,f.ravel(),uv,j)
        ev.to_mesh_clear();bpy.data.objects.remove(obj,do_unlink=True);bpy.data.meshes.remove(mesh)
    return {k:v for k,v in out.items() if v[1]}
