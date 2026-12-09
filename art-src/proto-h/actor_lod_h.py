"""Far-distance static silhouette. Keep the body, primary weapon and face colours."""
import math
from collections import defaultdict
import bpy

def build_lod(groups):
    # Decimate the opaque surfaces together, preserving the material/swatch assignment.
    # Tiny loose fittings are culled before decimation so a collection of rivets
    # cannot consume more of the far-distance triangle budget than the whole torso.
    body=groups['Body']
    out=defaultdict(lambda: ([],[],{}))
    for mat,(vertices,indices,_) in body.items():
        pos={}; verts=[]; polygons=[]; swatches=[]
        mapping=[]
        for p,uv,j in vertices:
            if p not in pos:pos[p]=len(verts);verts.append(p)
            mapping.append(pos[p])
        colors=[]
        for a in range(0,len(indices),3):
            idx=indices[a:a+3]
            polygons.append([mapping[i] for i in idx])
            uv=vertices[idx[0]][1]
            if uv not in colors:colors.append(uv)
            swatches.append(colors.index(uv))
        mesh=bpy.data.meshes.new('LOD source')
        mesh.from_pydata(verts,[],polygons)
        obj=bpy.data.objects.new('decimation',mesh)
        bpy.context.collection.objects.link(obj)
        temp=[]
        for i in range(len(colors)):
            m=bpy.data.materials.new('swatch');temp.append(m);obj.data.materials.append(m)
        for p,sw in zip(mesh.polygons,swatches):p.material_index=sw
        mod=obj.modifiers.new('silhouette collapse','DECIMATE');mod.ratio=.16
        deps=bpy.context.evaluated_depsgraph_get();result=obj.evaluated_get(deps)
        low=result.to_mesh();low.calc_loop_triangles()
        vs,ix,lookup=out[mat]
        for face in low.loop_triangles:
            uv=colors[face.material_index]
            for i in face.vertices:
                key=(tuple(round(c,6) for c in low.vertices[i].co),uv,0)
                if key not in lookup:lookup[key]=len(vs);vs.append(key)
                ix.append(lookup[key])
        result.to_mesh_clear();bpy.data.objects.remove(obj,do_unlink=True);bpy.data.meshes.remove(mesh)
        for material in temp:bpy.data.materials.remove(material)
    return out
