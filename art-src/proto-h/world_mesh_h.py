"""Small indexed mesh writer for the Silvermoon architecture and landscape workshops.

Design coordinates are right/back/up in metres; exported positions are right/up/front.
Every face samples the centre of a single swatch in the project's exact palette.
"""
from collections import defaultdict
from pathlib import Path
from math import cos, sin, sqrt, tau
import json
import os
import struct

ART = Path(__file__).resolve().parents[2] / 'public/proto-h/art'
WOOD, BARK, SAND = (1,7), (1,12), (4,6)
STONE, CHALK, SHALE = (2,8), (2,3), (2,13)
GOLD, IRON, DARK = (4,5), (8,8), (0,14)


def sub(a,b):
    return tuple(x-y for x,y in zip(a,b))


def cross(a,b):
    return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])


def normal(v):
    length=sqrt(sum(x*x for x in v)) or 1
    return tuple(x/length for x in v)


def gl(v):
    return (v[0],v[2],-v[1])


class Part:
    def __init__(self, name, pivot=(0,0,0)):
        self.name=name
        self.pivot=pivot
        self.faces=[]

    def face(self,points,swatch):
        # Cap triangulation is a fan; all outlines used for caps are convex.
        for j in range(1,len(points)-1):
            tri=(points[0],points[j],points[j+1])
            area=cross(sub(tri[1],tri[0]),sub(tri[2],tri[0]))
            if sum(x*x for x in area)>1e-14:
                self.faces.append((tri,swatch))

    def loft(self,rings,colour,cap=None,pattern=None):
        self.face(list(reversed(rings[0])),colour)
        for j,(bottom,top) in enumerate(zip(rings,rings[1:])):
            for i in range(len(bottom)):
                n=(i+1)%len(bottom)
                self.face([bottom[i],bottom[n],top[n],top[i]],pattern(j,i) if pattern else colour)
        self.face(rings[-1],cap or colour)

    def block(self,x,y,z,w,d,h,colour,cut=0):
        a,b=w/2,d/2
        c=min(cut,a*.6,b*.6)
        outline=[(-a+c,-b),(a-c,-b),(a,-b+c),(a,b-c),(a-c,b),(-a+c,b),(-a,b-c),(-a,-b+c)] if c else [(-a,-b),(a,-b),(a,b),(-a,b)]
        self.loft([[(x+p,y+q,z+r) for p,q in outline] for r in (0,h)],colour)

    def lathe(self,x,y,levels,colour,sides=8,angle=0,cap=None,pattern=None):
        rings=[]
        for level in levels:
            z,rx,*etc=level
            ry,dx,dy=(etc+[rx,0,0])[:3] if len(etc)==0 else (etc+[0,0])[:3]
            rings.append([(x+dx+rx*cos(angle+tau*i/sides),y+dy+ry*sin(angle+tau*i/sides),z) for i in range(sides)])
        self.loft(rings,colour,cap,pattern)

    def beam(self,start,end,radius,colour,sides=6,tip=None,phase=0):
        axis=normal(sub(end,start))
        u=normal(cross((0,1,0) if abs(axis[1])<.95 else (1,0,0),axis))
        v=cross(axis,u)
        rings=[]
        for center,r in ((start,radius),(end,radius if tip is None else tip)):
            rings.append([tuple(center[j]+r*(u[j]*cos(phase+i*tau/sides)+v[j]*sin(phase+i*tau/sides)) for j in range(3)) for i in range(sides)])
        self.loft(rings,colour)

    def panel(self,x,y,z,profile,d,colour):
        # CCW seen from front; front normal is -Y.
        self.loft([[(x+a,y+b,z+h) for a,h in profile] for b in (d,0)],colour)

    def polygon(self,outline,thick,colour):
        self.loft([[(x,y,z+v) for x,y,z in outline] for v in (-thick,0)],colour)

    def ring(self,x,y,z,r1,r2,depth,colour,sides=16,vertical=False):
        def point(t,r,a):
            if vertical:
                return (x+r*cos(t),y-a,z+r*sin(t))
            return (x+r*cos(t),y+r*sin(t),z+a)
        for i in range(sides):
            a,b=tau*i/sides,tau*(i+1)/sides
            for strip in (((r1,0),(r2,0)),((r2,0),(r2,depth)),((r2,depth),(r1,depth)),((r1,depth),(r1,0))):
                (r,h),(s,k)=strip
                # Cross-section traverses inside to outside along bottom.
                self.face([point(a,r,h),point(b,r,h),point(b,s,k),point(a,s,k)],colour)

    def blob(self,x,y,z,rx,ry,h,c,sides=7,slant=(0,0),rough=.11,seed=1,cap=None):
        # Four contour rings with different shoulders and a direction of erosion.
        rings=[]
        for j,(v,r) in enumerate(((0,.70),(.21,1),(.68,.87),(1,.42))):
            ring=[]
            for i in range(sides):
                a=i*tau/sides+seed*.36
                k=1+rough*sin(i*3.8+seed*1.37+j*.69)
                dz=0 if j in (0,3) else (.05*h*sin(i*2.81+seed+j))
                ring.append((x+rx*k*r*cos(a)+v*slant[0],y+ry*k*r*sin(a)+v*slant[1],z+v*h+dz))
            rings.append(ring)
        row,col,*mat=c
        pat=lambda j,i:(row,max(0,min(15,col+((i+seed+j//2)%4-1))),*mat)
        self.loft(rings,c,cap,pat)


class Model:
    def __init__(self,aid,folder):
        self.id=aid
        self.folder=folder
        self.parts={}
        self.animation=None

    def part(self,name='Body',pivot=(0,0,0)):
        if name not in self.parts:
            self.parts[name]=Part(name,pivot)
        return self.parts[name]

    def save(self):
        binary=bytearray()
        views,accs,mats,nodes,meshes=[],[],[],[{'name':self.id,'children':[]}],[]
        matids={}
        def view(data,target=None):
            binary.extend(b'\0'*(-len(binary)%4)); offset=len(binary); binary.extend(data)
            v=dict(buffer=0,byteOffset=offset,byteLength=len(data))
            if target:v['target']=target
            views.append(v)
            return len(views)-1
        def acc(values,code,components,fmt,typ,target=None,bounds=False):
            data=b''.join(struct.pack('<'+fmt*components,*v) for v in values)
            a=dict(bufferView=view(data,target),componentType=code,count=len(values),type=typ)
            if bounds:
                a.update(min=list(map(min,zip(*values))),max=list(map(max,zip(*values))))
            accs.append(a)
            return len(accs)-1
        def material(name):
            if name not in matids:
                m={'name':name,'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}}
                if name=='Glow':m.update(emissiveFactor=[1,1,1],emissiveTexture={'index':0})
                matids[name]=len(mats); mats.append(m)
            return matids[name]
        for part in self.parts.values():
            if not part.faces:continue
            groups=defaultdict(list)
            for face,sw in part.faces:
                row,col,*override=sw
                mat=override[0] if override else {11:'Glow',12:'Tint'}.get(row,'Atlas')
                groups[mat].append((face,(row,col)))
            prims=[]
            for mat,faces in groups.items():
                lut={}; verts=[]; uv=[]; inds=[]
                for face,(row,col) in faces:
                    for v in face:
                        p=tuple(round(i,6) for i in gl(sub(v,part.pivot)))
                        key=p+(row,col)
                        if key not in lut:
                            lut[key]=len(verts); verts.append(p); uv.append(((col+.5)/16,(row+.5)/16))
                        inds.append((lut[key],))
                prims.append(dict(attributes={'POSITION':acc(verts,5126,3,'f','VEC3',34962,True),'TEXCOORD_0':acc(uv,5126,2,'f','VEC2',34962)},indices=acc(inds,5123,1,'H','SCALAR',34963),material=material(mat)))
            nodes[0]['children'].append(len(nodes))
            node=dict(name=part.name,mesh=len(meshes))
            if any(part.pivot):node['translation']=list(gl(part.pivot))
            nodes.append(node);meshes.append(dict(name=part.name,primitives=prims))
        img=Path(os.environ.get('SILVERMOON_PALETTE',ART/'palette/palette_h.png'))
        doc={'asset':{'version':'2.0','generator':'Silvermoon landscape workshop'},'scene':0,'scenes':[{'nodes':[0]}],
             'nodes':nodes,'meshes':meshes,'accessors':accs,'bufferViews':views,'materials':mats,
             'images':[{'bufferView':view(img.read_bytes()),'mimeType':'image/png','name':'palette_h'}],
             'samplers':[{'magFilter':9728,'minFilter':9728,'wrapS':33071,'wrapT':33071}],
             'textures':[{'sampler':0,'source':0}]}
        if self.animation:
            name,target,seconds,quats=self.animation
            idx=next(i for i,n in enumerate(nodes) if n['name']==target)
            doc['animations']=[dict(name=name,samplers=[dict(input=acc([(t,) for t in seconds],5126,1,'f','SCALAR',bounds=True),output=acc(quats,5126,4,'f','VEC4'),interpolation='LINEAR')],channels=[dict(sampler=0,target=dict(node=idx,path='rotation'))])]
        doc['buffers']=[{'byteLength':len(binary)}]
        binary.extend(b'\0'*(-len(binary)%4))
        header=json.dumps(doc,separators=(',',':')).encode()
        header+=b' '*(-len(header)%4)
        file=struct.pack('<4sII',b'glTF',2,28+len(header)+len(binary))+struct.pack('<I4s',len(header),b'JSON')+header+struct.pack('<I4s',len(binary),b'BIN\0')+binary
        out=ART/'models'/self.folder/(self.id+'.glb');out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(file)
        return out
