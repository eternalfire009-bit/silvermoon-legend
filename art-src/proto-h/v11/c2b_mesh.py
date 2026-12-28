"""Flat-shaded Blender mesh builder and compact deterministic glTF skin writer.
Geometry is authored in the game's right-handed +Y-up / +Z-front convention.
Blender mesh tessellation preserves the authored planar facets. Only per-joint
animated channels are serialized, avoiding the cost of sampling 18 bones at 30 Hz.
"""
import json
import math
import struct
from collections import defaultdict
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector

ART = Path(__file__).resolve().parents[3] / 'public' / 'proto-h' / 'art'


class Sculpt:
    def __init__(self):
        self.parts = defaultdict(list)
        self.group = 'Body'

    def solid(self, vertices, faces, bone, color):
        self.parts[self.group].append((vertices, faces, bone, color))

    def rings(self, levels, bone, color, sides=8, phase=0):
        """Stack elliptical planar rings. Each level is cx,cy,cz,rx,rz."""
        v = []
        for x,y,z,rx,rz in levels:
            for i in range(sides):
                angle=2*math.pi*(i/sides)+phase
                v.append((x+rx*math.cos(angle),y,z+rz*math.sin(angle)))
        faces=[tuple(range(sides))]
        for j in range(len(levels)-1):
            for i in range(sides):
                a=j*sides+i
                b=j*sides+(i+1)%sides
                faces.append((a,a+sides,b+sides,b))
        faces.append(tuple(reversed(range(len(v)-sides,len(v)))))
        self.solid(v,faces,bone,color)

    def plaque(self, outline, depth, thick, bone, color, ridge=0):
        """Extruded XY polygon with an optional raised frontal facet ridge."""
        points=list(outline)
        area=sum(x*y2-y*x2 for (x,y),(x2,y2) in zip(points,points[1:]+points[:1]))
        if area<0: points.reverse()
        n=len(points)
        v=[(x,y,depth-thick) for x,y in points]+[(x,y,depth) for x,y in points]
        f=[tuple(reversed(range(n)))]
        for i in range(n):
            j=(i+1)%n
            f.append((i,j,j+n,i+n))
        if ridge:
            v.append((sum(p[0] for p in points)/n,sum(p[1] for p in points)/n,depth+ridge))
            f += [(i+n,(i+1)%n+n,2*n) for i in range(n)]
        else:
            f.append(tuple(range(n,2*n)))
        self.solid(v,f,bone,color)


def rigid_meshes(sculpt, bones):
    """Tessellate Blender meshes. Per glTF 2.0, omitting NORMAL specifies flat normals."""
    names=[x[0] for x in bones]
    groups={}
    for group, parts in sculpt.parts.items():
        by_material=defaultdict(lambda: ([], [], {}))
        for vertices,faces,joint,swatch in parts:
            mesh=bpy.data.meshes.new('Facet')
            mesh.from_pydata(vertices,[],faces)
            mesh.update()
            mesh.calc_loop_triangles()
            material,row,col=swatch
            verts,inds,known=by_material[material]
            uv=((col+.5)/16,(row+.5)/16)
            for tri in mesh.loop_triangles:
                if tri.area < .000025:
                    continue
                for index in tri.vertices:
                    point=tuple(round(float(a),6) for a in mesh.vertices[index].co)
                    record=(point,uv,names.index(joint))
                    if record not in known:
                        known[record]=len(verts)
                        verts.append(record)
                    inds.append(known[record])
            bpy.data.meshes.remove(mesh)
        groups[group]=by_material
    return groups


class Glb:
    def __init__(self):
        self.data=bytearray()
        self.doc={'asset':{'version':'2.0','generator':'Silvermoon / Blender procedural sculpt'},
                  'scene':0,'scenes':[{'nodes':[0]}],'nodes':[],'meshes':[],
                  'accessors':[],'bufferViews':[]}

    def buffer(self,data,**kwargs):
        self.data.extend(bytes((-len(self.data))%4))
        views=self.doc['bufferViews']
        views.append(dict(buffer=0,byteOffset=len(self.data),byteLength=len(data),**kwargs))
        self.data.extend(data)
        return len(views)-1

    def accessor(self,values,kind,fmt,**kwargs):
        gl_type={'f':5126,'H':5123,'B':5121}[fmt]
        flat=[e for a in values for e in a]
        data=struct.pack('<'+str(len(flat))+fmt,*flat)
        info=dict(bufferView=self.buffer(data),componentType=gl_type,
                  count=len(values),type=kind,**kwargs)
        result=self.doc['accessors']
        result.append(info)
        return len(result)-1

    def write(self,path):
        self.doc['buffers']=[{'byteLength':len(self.data)}]
        text=json.dumps(self.doc,separators=(',',':'),allow_nan=False).encode()
        text+=b' '*((-len(text))%4)
        self.data.extend(bytes((-len(self.data))%4))
        out=struct.pack('<4sIIII',b'glTF',2,28+len(text)+len(self.data),len(text),0x4e4f534a)
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_bytes(out+text+struct.pack('<II',len(self.data),0x004e4942)+self.data)


def export(asset_id,folder,budget,sculpt,bones,clips,tint,sockets=None,low=None):
    groups=rigid_meshes(sculpt,bones)
    detailed=rigid_meshes(low,bones)
    # Separate distance mesh is built with the same original part-to-joint binding.
    groups["LOD1"] = simplify_distance(detailed["LOD1"])
    glb=Glb()
    doc=glb.doc
    doc['nodes'].append({'name':asset_id,'children':[]})
    names=[b[0] for b in bones]
    joints={name:index+1 for index,name in enumerate(names)}
    rest={n:Vector(p) for n,_,p in bones}
    inv=[]
    for name,parent,p in bones:
        offset=rest[name]-rest[parent] if parent else rest[name]
        doc['nodes'].append({'name':name,'translation':list(offset)})
        doc['nodes'][joints.get(parent,0)].setdefault('children',[]).append(joints[name])
        x,y,z=p
        inv.append((1,0,0,0,0,1,0,0,0,0,1,0,-x,-y,-z,1))
    doc['skins']=[{'name':'Skeleton','skeleton':1,'joints':list(joints.values()),
                   'inverseBindMatrices':glb.accessor(inv,'MAT4','f')}]
    for socket,parent in (sockets or {}).items():
        doc['nodes'][joints[parent]].setdefault('children',[]).append(len(doc['nodes']))
        doc['nodes'].append({'name':socket})

    import os
    png=Path(os.environ.get('SILVERMOON_PALETTE',ART/'palette/palette_h.png')).read_bytes()
    doc['images']=[{'name':'palette_h','mimeType':'image/png','bufferView':glb.buffer(png)}]
    doc['samplers']=[{'magFilter':9728,'minFilter':9728}]
    doc['textures']=[{'source':0,'sampler':0}]
    materials=sorted({name for group in groups.values() for name in group})
    doc['materials']=[]
    for mat in materials:
        pbr={'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}
        if mat=='Tint': pbr['baseColorFactor']=[*tint,1]
        obj={'name':mat,'pbrMetallicRoughness':pbr}
        if mat=='Glow': obj.update(emissiveTexture={'index':0},emissiveFactor=[1,1,1])
        doc['materials'].append(obj)
    triangles=0
    all_positions=[]
    extent_by_joint=defaultdict(set)
    for group,parts in groups.items():
        primitives=[]
        for mat,(verts,indices,_) in parts.items():
            pos,uv,joint=zip(*verts)
            if group == 'LOD1':
                surviving_indices = []
                for offset in range(0, len(indices), 3):
                    face = indices[offset:offset+3]
                    a, b, c = (Vector(pos[i]) for i in face)
                    if (b-a).cross(c-a).length >= .00005:
                        surviving_indices.extend(face)
                indices = surviving_indices

            all_positions.extend(pos)
            if group != "LOD1":
                for v,j in zip(pos,joint):extent_by_joint[names[j]].add(v)
            # JOINTS_0 and normalized WEIGHTS_0 use four bytes each per vertex.
            attr={'POSITION':glb.accessor(pos,'VEC3','f',min=list(map(min,zip(*pos))),
                                          max=list(map(max,zip(*pos)))),
                  'TEXCOORD_0':glb.accessor(uv,'VEC2','f'),
                  'JOINTS_0':glb.accessor([(j,0,0,0) for j in joint],'VEC4','B'),
                  'WEIGHTS_0':glb.accessor([(255,0,0,0)]*len(pos),'VEC4','B',normalized=True)}
            if group in ('Body','Mount'):
                import numpy as np
                points=np.asarray(pos)
                faces=np.asarray(indices).reshape(-1,3)
                corners=points[faces]
                normal=np.cross(corners[:,1]-corners[:,0],corners[:,2]-corners[:,0])
                per_vertex=np.zeros_like(points)
                for k in range(3):
                    np.add.at(per_vertex,faces[:,k],normal)
                lengths=np.linalg.norm(per_vertex,axis=1)
                per_vertex[lengths<1e-12]=[0,1,0]
                per_vertex /= np.linalg.norm(per_vertex,axis=1)[:,None]
                attr['NORMAL']=glb.accessor(per_vertex.tolist(),'VEC3','f')
            primitives.append({'attributes':attr,'material':materials.index(mat),
                               'indices':glb.accessor([(x,) for x in indices],'SCALAR','H')})
            if group!="LOD1":triangles+=len(indices)//3
        doc['nodes'][0]['children'].append(len(doc['nodes']))
        doc['nodes'].append({'name':group,'skin':0,'mesh':len(doc['meshes'])})
        doc['meshes'].append({'name':group,'primitives':primitives})

    from c2b_motion import grounded
    clips=grounded(bones,clips,extent_by_joint)
    doc['animations']=[]
    for name,(frames,tracks,additional) in clips.items():
        times=[[f/30] for f in frames]
        time=glb.accessor(times,'SCALAR','f',min=times[0],max=times[-1])
        samplers,channels=[],[]
        all_tracks={key:(time,value) for key,value in tracks.items()}
        for key,(extra_frames,values) in additional.items():
            extra=glb.accessor([[f/30] for f in extra_frames],'SCALAR','f',min=[0],max=[extra_frames[-1]/30])
            all_tracks[key]=(extra,values)
        for (bone,path),(timeline,values) in all_tracks.items():
            out=glb.accessor(values,'VEC4' if path=='rotation' else 'VEC3','f')
            channels.append({'sampler':len(samplers),'target':{'node':joints[bone],'path':path}})
            samplers.append({'input':timeline,'output':out,'interpolation':'LINEAR'})
        doc['animations'].append({'name':name,'channels':channels,'samplers':samplers})
    if triangles>budget:print('OVER',triangles,budget)
    path=ART/'models'/folder/(asset_id+'.glb')
    glb.write(path)
    extents=[round(max(a)-min(a),3) for a in zip(*all_positions)]
    print(f'{asset_id}: triangles={triangles}/{budget}, metres={extents}, bones={len(bones)}, bytes={path.stat().st_size}')

def simplify_distance(group):
    """Reduce already stylised far-distance components independently per joint so feet,
    weapons and cape retain their original weights. Each polygon keeps its swatch."""
    import bpy
    from collections import defaultdict
    result={}
    for material,(verts,idx,_) in group.items():
        bybone=defaultdict(list)
        for a in range(0,len(idx),3):
            tri=idx[a:a+3];bybone[verts[tri[0]][2]].append(tri)
        out=[];out_ix=[];lookup={}
        def vertex(p,uv,bone):
            key=(tuple(round(float(c),6) for c in p),uv,bone)
            if key not in lookup:lookup[key]=len(out);out.append(key)
            out_ix.append(lookup[key])
        for bone,tris in bybone.items():
            if len(tris)<22:
                for tri in tris:
                    for i in tri:vertex(*verts[i])
                continue
            points=[];registered={};faces=[];swatches=[];col=[]
            for tri in tris:
                face=[]
                for i in tri:
                    p,uv,_=verts[i]
                    if p not in registered:registered[p]=len(points);points.append(p)
                    face.append(registered[p])
                faces.append(face)
                if uv not in swatches:swatches.append(uv)
                col.append(swatches.index(uv))
            limits=[list(map(min,zip(*points))),list(map(max,zip(*points)))]
            me=bpy.data.meshes.new('Distance joint')
            me.from_pydata(points,[],faces);me.update()
            ob=bpy.data.objects.new('Distance cast',me);bpy.context.collection.objects.link(ob)
            mats=[]
            for i in swatches:
                mat=bpy.data.materials.new('Swatch');mats.append(mat);me.materials.append(mat)
            for face,color in zip(me.polygons,col):face.material_index=color
            mod=ob.modifiers.new('Preserve weighted outline','DECIMATE');mod.ratio=.53
            dep=bpy.context.evaluated_depsgraph_get();ev=ob.evaluated_get(dep);mesh=ev.to_mesh();mesh.calc_loop_triangles()
            for tri in mesh.loop_triangles:
                for i in tri.vertices:
                    point=mesh.vertices[i].co
                    low=limits[0];high=limits[1]
                    vertex([max(low[k],min(high[k],point[k])) for k in range(3)],swatches[tri.material_index],bone)
            ev.to_mesh_clear();bpy.data.objects.remove(ob,do_unlink=True);bpy.data.meshes.remove(me)
            for mat in mats:bpy.data.materials.remove(mat)
        if out_ix:result[material]=(out,out_ix,lookup)
    return result
