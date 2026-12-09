"""Static far-distance mesh source. Frozen topology avoids Blender's nondeterministic
choice between equal-cost edge collapses. Each .lod contains only positions, palette
cells and face indices. Edits to the bind mesh trigger an explicit LOD rebuild.
"""
import hashlib
import io
import os
from pathlib import Path
import struct
import zlib

def signature(body):
    h=hashlib.sha256()
    for mat in sorted(body):
        vs,indices,_=body[mat];h.update(mat.encode('ascii'))
        for p,uv,j in vs:
            h.update(struct.pack('<3f2fB',*p,*uv,j))
        h.update(struct.pack('<%dH'%len(indices),*indices))
    return h.digest()[:16]

def encode_lod(stamp,surfaces):
    payload=bytearray(b'HL01'+stamp+bytes([len(surfaces)]))
    for material,(vertices,indices,_) in surfaces.items():
        name=material.encode('ascii');payload.extend(bytes([len(name)])+name)
        payload.extend(struct.pack('<II',len(vertices),len(indices)))
        for p,(u,v),_ in vertices:
            payload.extend(struct.pack('<3fB',*p,(int(v*16)<<4)|int(u*16)))
        payload.extend(struct.pack('<%dH'%len(indices),*indices))
    return zlib.compress(payload,9)

def build_lod(groups,asset):
    path=Path(__file__).resolve().with_name('lods')/(asset+'.lod')
    stamp=signature(groups['Body'])
    if os.environ.get('SILVERMOON_REBAKE_LOD')=='1':
        from actor_lod_bake_h import bake
        result=bake(groups)
        path.parent.mkdir(exist_ok=True);path.write_bytes(encode_lod(stamp,result))
        return result
    stream=io.BytesIO(zlib.decompress(path.read_bytes()))
    if stream.read(4)!=b'HL01' or stream.read(16)!=stamp:
        raise ValueError(f'LOD and edited Body differ for {asset}. Set SILVERMOON_REBAKE_LOD=1 to regenerate the far mesh, and review its silhouette.')
    result={}
    for _ in range(stream.read(1)[0]):
        material=stream.read(stream.read(1)[0]).decode('ascii')
        nv,ni=struct.unpack('<II',stream.read(8));verts=[]
        for p in struct.iter_unpack('<3fB',stream.read(nv*13)):
            uv=(((p[3]&15)+.5)/16,((p[3]>>4)+.5)/16)
            verts.append((tuple(round(x,6) for x in p[:3]),uv,0))
        inds=struct.unpack('<%dH'%ni,stream.read(2*ni));result[material]=(verts,inds,{})
    return result
