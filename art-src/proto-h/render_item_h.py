"""Rasterize the actual glTF triangles and UV swatches to a transparent object portrait.

No textures or meshes are traced from screenshots. All opt-in nodes are excluded
unless selected. This also renders T2 roof palette alternatives for the city menu.
"""
from io import BytesIO
import json, math, struct
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

def read_model(path, stages):
    blob=Path(path).read_bytes()
    n=struct.unpack_from('<I',blob,12)[0]; doc=json.loads(blob[20:20+n]); binary=blob[28+n:]
    def acc(ix):
        a=doc['accessors'][ix]; v=doc['bufferViews'][a['bufferView']]
        dt=np.dtype({5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']])
        width={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        return np.ndarray((a['count'],width),dtype=dt,buffer=binary,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',width*dt.itemsize),dt.itemsize))
    bv=doc['bufferViews'][doc['images'][0]['bufferView']]; p=bv.get('byteOffset',0)
    palette=Image.open(BytesIO(binary[p:p+bv['byteLength']])).convert('RGB')
    vertices=[];colors=[];materials=[]
    skip={'LOD1','T1_Only','T2_Add','T3_Add','T2_Only','Ruin','Damaged','Promoted_Add','Elite_Add','Band2_Add','Band3_Add'}-set(stages)
    def node(ix, parent):
        n=doc['nodes'][ix]
        if n.get('name') in skip:return
        if 'matrix' in n: local=np.array(n['matrix']).reshape((4,4)).T
        else:
            x,y,z,w=n.get('rotation',[0,0,0,1]); rot=np.array([[1-2*y*y-2*z*z,2*x*y-2*w*z,2*x*z+2*w*y],[2*x*y+2*w*z,1-2*x*x-2*z*z,2*y*z-2*w*x],[2*x*z-2*w*y,2*y*z+2*w*x,1-2*x*x-2*y*y]])
            local=np.eye(4); local[:3,:3]=rot@np.diag(n.get('scale',[1,1,1]));local[:3,3]=n.get('translation',[0,0,0])
        m=parent@local
        if 'mesh' in n:
            for prim in doc['meshes'][n['mesh']]['primitives']:
                pts=acc(prim['attributes']['POSITION']); uv=acc(prim['attributes']['TEXCOORD_0'])
                tri=acc(prim['indices']).reshape(-1,3) if 'indices' in prim else np.arange(len(pts)).reshape(-1,3)
                nodes=pts@ m[:3,:3].T + m[:3,3]
                vertices.extend(nodes[tri]); colors.extend(np.clip((uv[tri[:,0]]*256).astype(int),0,255));materials.extend([doc['materials'][prim['material']]['name']]*len(tri))
        for child in n.get('children',[]):node(child,m)
    for i in doc['scenes'][doc.get('scene',0)]['nodes']:node(i,np.eye(4))
    return np.array(vertices),np.array(colors),np.array(materials),palette

def object_portrait(path, *, manner='gear', replacement=None, length=460):
    triangles,uv,materials,palette=read_model(path,('T2_Add','T2_Only') if manner=='town' else ())
    if replacement is not None:palette=replacement
    radiance=np.array(palette)[uv[:,1],uv[:,0]].astype(float)
    is_town=manner=='town'; is_wpn=path.stem.startswith('wpn_');is_bow='bow' in path.stem
    yaw,pitch=(27,25) if is_town else ((16,12) if is_bow else (18,14))
    angle=math.radians(yaw); pitch=math.radians(pitch)
    eye=np.array([math.sin(angle)*math.cos(pitch),math.sin(pitch),math.cos(angle)*math.cos(pitch)])
    right=np.array([math.cos(angle),0,-math.sin(angle)]);up=np.cross(eye,right)
    u=triangles@right;v=-triangles@up
    if is_wpn:
        # diagonal item portraits; original sockets keep weapon upright.
        ang=math.radians(-33);u,v=u*math.cos(ang)-v*math.sin(ang),u*math.sin(ang)+v*math.cos(ang)
    depth=triangles@eye
    normal=np.cross(triangles[:,1]-triangles[:,0],triangles[:,2]-triangles[:,0]);norm=np.linalg.norm(normal,axis=1)
    normal/=np.maximum(norm[:,None],1.e-12); normal=np.where((normal@eye)[:,None]<0,-normal,normal)
    light=np.array([-.5,.82,.75]);light/=np.linalg.norm(light)
    factor=.72+.34*np.maximum(normal@light,0)+.075*np.maximum(normal[:,1],0)
    factor[materials=='Glow']=1.11
    col=np.clip(radiance*factor[:,None],0,255).astype(np.uint8)
    side=length*2; margin=.075;scale=(1-2*margin)*side/max(np.ptp(u),np.ptp(v),.001)
    xy=np.stack([(u-(u.max()+u.min())/2)*scale+side/2,(v-(v.max()+v.min())/2)*scale+side/2],axis=-1).round().astype(int)
    im=Image.new('RGBA',(side,side));d=ImageDraw.Draw(im)
    for j in np.argsort(depth.mean(axis=1)):
        if norm[j]<1.e-9:continue
        pts=[tuple(p) for p in xy[j]];d.polygon(pts,fill=tuple(col[j])+(255,))
    return im.resize((length,length),Image.Resampling.LANCZOS)
