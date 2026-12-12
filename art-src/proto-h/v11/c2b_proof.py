"""Render turntables, gameplay-scale views and keyed breakdowns from the actual GLB.
Run: python proof_h.py model.glb output_dir [--batch N]. Requires NumPy, Pillow.
The optional --batch flag also writes tier or action breakdown sheets.
"""
import argparse, json, math, struct
from collections import defaultdict
from io import BytesIO
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def matrix(node):
    if 'matrix' in node:return np.array(node['matrix']).reshape(4,4).T
    x,y,z,w=node.get('rotation',(0,0,0,1))
    m=np.eye(4)
    m[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],
                        [2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],
                        [2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]) @ np.diag(node.get('scale',(1,1,1)))
    m[:3,3]=node.get('translation',(0,0,0));return m

def unit(a):return a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-20)
def compose(a,b):return np.einsum('ij,vj->vi',a,b)
class GLB:
    def __init__(self,path):
        b=Path(path).read_bytes();size=struct.unpack_from('<I',b,12)[0];d=json.loads(b[20:20+size]);self.doc=d
        self.raw=b[28+size:];self.nodes=d['nodes'];self.clips={}
        self.parents={c:i for i,n in enumerate(self.nodes) for c in n.get('children',[])}
        def view(i):
            v=d['bufferViews'][i];start=v.get('byteOffset',0);return self.raw[start:start+v['byteLength']]
        self.pixels=np.asarray(Image.open(BytesIO(view(d['images'][0]['bufferView']))).convert('RGB'))
        self.accs={}
        def acc(i):
            if i in self.accs:return self.accs[i]
            a=d['accessors'][i];v=d['bufferViews'][a['bufferView']]
            dtype=np.dtype({5126:'<f4',5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4'}[a['componentType']])
            dim={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
            offset=v.get('byteOffset',0)+a.get('byteOffset',0)
            data=np.ndarray((a['count'],dim),dtype,buffer=self.raw,offset=offset,strides=(v.get('byteStride',dim*dtype.itemsize),dtype.itemsize)).copy()
            if a.get('normalized'):data=np.maximum(-1,data.astype(float)/np.iinfo(dtype).max)
            self.accs[i]=data;return data
        for an in d.get('animations',[]):
            chans=defaultdict(dict);dur=0
            for c in an['channels']:
                s=an['samplers'][c['sampler']];k=c['target']['path'];t=acc(s['input']).ravel();v=acc(s['output'])
                if s.get('interpolation')=='CUBICSPLINE':v=v[1::3]
                chans[c['target']['node']][k]=(t,v,s.get('interpolation','LINEAR'));dur=max(dur,float(t[-1]))
            self.clips[an['name']]=(chans,dur)
        self.parts=[]
        for i,node in enumerate(self.nodes):
            if 'mesh' not in node:continue
            names=set();p=i
            while p is not None:
                names.add(self.nodes[p].get('name',''));p=self.parents.get(p)
            for pr in d['meshes'][node['mesh']]['primitives']:
                a=pr['attributes'];verts=acc(a['POSITION']);hom=np.column_stack([verts,np.ones(len(verts))])
                ind=(acc(pr['indices']).ravel() if 'indices' in pr else np.arange(len(verts))).reshape(-1,3)
                uv=acc(a['TEXCOORD_0'])[ind[:,0]];px=np.minimum(255,(uv*256).astype(int))%256
                rgb=self.pixels[px[:,1],px[:,0]].astype(float)
                mat=d['materials'][pr.get('material',0)]
                factor=np.array(mat.get('pbrMetallicRoughness',{}).get('baseColorFactor',[1,1,1,1])[:3])
                if np.any(factor!=1):
                    srgb=rgb/255
                    linear=np.where(srgb<=.04045,srgb/12.92,((srgb+.055)/1.055)**2.4)*factor
                    rgb=255*np.where(linear<=.0031308,linear*12.92,1.055*np.maximum(0,linear)**(1/2.4)-.055)
                skin=None
                if 'skin' in node and 'JOINTS_0' in a:
                    s=d['skins'][node['skin']];joint=acc(a['JOINTS_0']);weight=acc(a['WEIGHTS_0'])
                    inv=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1) if 'inverseBindMatrices'in s else np.tile(np.eye(4),(len(s['joints']),1,1))
                    skin=(s['joints'],joint,weight,inv)
                glow=d['materials'][pr.get('material',0)]['name']=='Glow'
                self.parts.append((i,names,ind,hom,rgb,skin,glow))
    def pose(self,clip=None,time=0,tier=3,ruin=False,promoted=True):
        ch,dur=self.clips.get(clip,({},0));t=dur*time; cache={}
        def world(i):
            if i in cache:return cache[i]
            n=self.nodes[i]
            if i in ch:
                n=dict(n)
                for k,(ts,vals,interp) in ch[i].items():
                    ix=int(np.clip(np.searchsorted(ts,t,side='right')-1,0,len(ts)-1));j=min(ix+1,len(ts)-1)
                    f=0 if j==ix or interp=='STEP' else max(0,min(1,(t-ts[ix])/(ts[j]-ts[ix])))
                    v,w=vals[ix],vals[j]
                    if k=='rotation':
                        dot=np.dot(v,w)
                        if dot<0:w=-w;dot=-dot
                        ang=np.arccos(np.clip(dot,-1,1))
                        n[k]=unit((1-f)*v+f*w) if ang<.001 else (math.sin((1-f)*ang)*v+math.sin(f*ang)*w)/math.sin(ang)
                    else:n[k]=(1-f)*v+f*w
            a=matrix(n);cache[i]=world(self.parents[i])@a if i in self.parents else a;return cache[i]
        vertices=[];colors=[];luminous=[]
        hidden={'LOD1','Damaged'}
        if tier!=1:hidden.add('T1_Only')
        if tier!=2:hidden.add('T2_Only')
        if tier<3:hidden.update(('T3_Add','Band3_Add'))
        if tier<2:hidden.update(('T2_Add','Band2_Add'))
        if not promoted:hidden.update(('Promoted_Add','Elite_Add','Band2_Add','Band3_Add'))
        for i,names,ind,hom,rgb,skin,glow in self.parts:
            if bool('Ruin' in names)!=ruin or hidden & names:continue
            if skin is None:v=compose(world(i),hom)
            else:
                node_ids,joint,weights,inv=skin
                mats=np.array([world(j) for j in node_ids])@inv
                v=np.einsum('vjik,vk,vj->vi',mats[joint],hom,weights,optimize=True)
            vertices.append(v[ind,:3]);colors.append(rgb);luminous.append(np.full(len(ind),glow))
        if not vertices:return None
        return np.concatenate(vertices),np.concatenate(colors),np.concatenate(luminous)

def basis(angle,pitch):
    a,p=np.deg2rad([angle,pitch]);forward=np.array([np.sin(a)*np.cos(p),np.sin(p),np.cos(a)*np.cos(p)])
    right=unit(np.cross([0,1,0],forward));up=unit(np.cross(forward,right));return np.array([right,up,forward])

def project(v,angle,pitch,game=False):
    b=basis(angle,pitch)
    if game:
        cam=np.array([0,.8,0])+20.7*b[2];rel=(v-cam)@b.T;depth=np.maximum(.5,-rel[...,2])
        view=rel[...,:2]*(450/math.tan(math.pi/8))/depth[...,None];view[...,1]*=-1
        return view,rel[...,2],b
    view=v@b.T
    return view[...,:2]*np.array([1,-1]),view[...,2],b

def bounds(p):
    p=p.reshape(-1,2);return p.min(0),p.max(0)

def paint(mesh,angle=22,pitch=20,size=220,game=False,frame=None):
    if mesh is None:return Image.new('RGBA',(size,size))
    v,col,glow=mesh;p,z,b=project(v,angle,pitch,game)
    mn,mx=(bounds(p) if frame is None else frame)
    if game:
        w,h=np.ceil(mx-mn+24).astype(int);scale=1;center=(mn+mx)*.5
    else:w=h=size;scale=(size*.89)/max(.001,(mx-mn).max());center=(mn+mx)*.5
    aa=2;xy=((p-center)*scale+np.array([w,h])*.5)*aa
    normal=unit(np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]));normal=np.where((normal@b[2])[:,None]<0,-normal,normal)
    main=np.maximum(0,normal@unit(np.array([-.55,.83,.64])));rim=np.maximum(0,normal@unit(np.array([.86,.24,-.62])))
    light=(.66+.41*main+.12*rim)[:,None]*np.array([1.03,1.,.97])
    rgb=np.clip(col*np.where(glow[:,None],1.12,light),0,255).astype('u1')
    im=Image.new('RGBA',(int(w)*aa,int(h)*aa));draw=ImageDraw.Draw(im)
    order=np.argsort(z.mean(axis=1));coords=np.rint(xy).reshape(-1,6).astype('i4').tolist();colors=rgb.tolist()
    for i in order:draw.polygon(coords[i],fill=tuple(colors[i])+(255,))
    return im.resize((int(w),int(h)),Image.Resampling.LANCZOS)

def scale_mesh(x):
    # Extruded body sections remain visible at a steep game camera pitch.
    triangles=[]
    def cut(points,depth):
        center=np.asarray(points).mean(axis=0)
        for i,(px,py) in enumerate(points):
            qx,qy=points[(i+1)%len(points)]
            triangles.extend([[(x+center[0],center[1],depth),(x+px,py,depth),(x+qx,qy,depth)],
                              [(x+px,py,-depth),(x+px,py,depth),(x+qx,qy,depth)],
                              [(x+px,py,-depth),(x+qx,qy,depth),(x+qx,qy,-depth)]])
    cut([(-.09,1.90),(.09,1.90),(.123,1.81),(.092,1.69),(0,1.65),(-.092,1.69),(-.123,1.81)],.10)
    cut([(-.065,1.69),(.065,1.69),(.09,1.59),(-.09,1.59)],.065)
    cut([(-.215,1.59),(0,1.64),(.215,1.59),(.17,1.32),(.135,1.03),(.155,.87),(-.155,.87),(-.135,1.03),(-.17,1.32)],.105)
    for sign in (-1,1):
        cut([(sign*a,b) for a,b in [(0,.93),(.153,.94),(.187,.61),(.169,.14),(.194,.015),(.068,0),(.057,.38),(.026,.67)]],.083)
        cut([(sign*a,b) for a,b in [(.16,1.57),(.226,1.55),(.273,1.31),(.335,1.10),(.316,1.035),(.262,1.06),(.20,1.27),(.14,1.43)]],.056)
    return np.array(triangles),np.tile([92,108,112],(len(triangles),1)),np.zeros(len(triangles),bool)

BG='#26343b';PANEL='#36484f'
def strip(images):
    w,h=images[0].size; board=Image.new('RGB',((w+2)*len(images),h+4),BG)
    for i,img in enumerate(images):board.paste(img,(i*(w+2),2),img)
    return board

def proof(path,out,breakdowns=False):
    aid=path.stem;g=GLB(path);out.mkdir(parents=True,exist_ok=True)
    base=g.pose(tier=1,promoted=False);high=g.pose()
    angles=(18,100,185,280); turn=strip([paint(high,a,21) for a in angles]);turn.save(out/(aid+'_turn.png'))
    iswear=aid.startswith(('wpn_','helm_','cloak_','proj_'))
    # Socket-space equipment is lifted in the turn/game proof to stand at ground level.
    game=g.pose(tier=1,promoted=False)
    if iswear:game=(game[0]-[0,game[0][...,1].min(),0],game[1],game[2])
    figure=scale_mesh(game[0][...,0].max()+.63)
    composite=tuple(np.concatenate((a,b)) for a,b in zip(game,figure))
    im=paint(composite,0,51,game=True);back=Image.new('RGB',im.size,'#bbc3b8');back.paste(im,(0,0),im);back.save(out/(aid+'_game.png'))
    if not breakdowns:return
    folder=out.parent.parent.parent.parent/'docs/proto-h-art/previews'/('batch-'+str(breakdowns))
    folder.mkdir(exist_ok=True,parents=True)
    if 'Idle' in g.clips:
        names=['Idle','Walk','Attack','Death'];times=[.2,.24,.50,1.]
        poses=[g.pose(n,t,tier=1,promoted=False) for n,t in zip(names,times)]
        def combined(candidates,angle):
            p=np.concatenate([project(m[0],angle,15)[0].reshape(-1,2) for m in candidates]);return bounds(p)
        frame=combined(poses,25)
        strip([paint(m,25,15,160,frame=frame) for m in poses]).save(folder/(aid+'_poses.png'))
        if int(breakdowns)==1:
            for name in ('Walk','Run','Attack','Death'):
                poses=[g.pose(name,i/7,tier=1,promoted=False) for i in range(8)]
                frame=combined(poses,52)
                strip([paint(m,52,15,150,frame=frame) for m in poses]).save(folder/(aid+'_'+name.lower()+'.png'))
    if ('Ruin' in {n.get('name') for n in g.nodes}):
        poses=[g.pose(tier=i) for i in [1,2,3]]+[g.pose(ruin=True)]
        strip([paint(m,28,31,160) for m in poses]).save(folder/(aid+'_tiers.png'))
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('model',type=Path);ap.add_argument('output',type=Path);ap.add_argument('--batch',type=int,default=0)
    a=ap.parse_args();proof(a.model,a.output,a.batch)
