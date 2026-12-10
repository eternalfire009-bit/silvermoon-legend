"""Silvermoon armory. Run a per-item entry or supply item IDs to this file.
All dimensions are metres, Y is vertical and Z faces the viewer. The hand
socket is at the origin, with a different hang point for helmets and cloaks.
"""
import json
import math
import os
import struct
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / 'public/proto-h/art'
TAU = math.tau
BRASS, STEEL, BRIGHT, DARK = (4,5), (8,7), (8,1), (8,13)
LEATHER, OAK, EBONY = (1,8), (1,5), (1,13)
GEMS = [(3,6), (4,6), (11,6), (11,10), (11,13)]

class Workshop:
    """Polygonal relief, fluted sections and swept bands share palette cells."""
    def __init__(self):
        self.parts = defaultdict(list)
        self.node = 'Body'

    def tri(self, a,b,c, colour):
        self.parts[self.node].append((tuple(a),tuple(b),tuple(c),colour))

    def section(self, rings, colour, facets=None):
        n = len(rings[0])
        for i in range(1,n-1):
            self.tri(rings[0][0],rings[0][i+1],rings[0][i],colour)
            self.tri(rings[-1][0],rings[-1][i],rings[-1][i+1],colour)
        for k,(low,high) in enumerate(zip(rings, rings[1:])):
            for i in range(n):
                j=(i+1)%n
                c=facets[i%len(facets)] if facets else colour
                self.tri(low[i],low[j],high[j],c)
                self.tri(low[i],high[j],high[i],c)

    def lathe(self, rows, colour, sides=8, facets=None):
        # A row is x,y,z,radius in X,radius in Z. Clockwise around Y, viewed above.
        self.section([[(x+rx*math.cos(TAU*i/sides),y,z-rz*math.sin(TAU*i/sides))
                       for i in range(sides)] for x,y,z,rx,rz in rows],colour,facets)

    def bar(self, x,z,y0,y1,r,colour,n=10):
        self.lathe([(x,y0,z,r*.85,r*.85),(x,y0+.18*(y1-y0),z,r,r),
                    (x,y1-.18*(y1-y0),z,r,r),(x,y1,z,r*.85,r*.85)],colour,n)

    def face(self, outline, z, thick, colour):
        # Convex relief, winding corrected in XY so the front face points along +Z.
        area=sum(x*v-u*y for (x,y),(u,v) in zip(outline,outline[1:]+outline[:1]))
        if area<0: outline=list(reversed(outline))
        self.section([[(x,y,z) for x,y in outline],[(x,y,z+thick) for x,y in outline]],colour)

    def jewel(self,x,y,z,w,h,depth,colour):
        a=[(x,y+h/2,z),(x-w/2,y,z),(x,y-h/2,z),(x+w/2,y,z)]
        for i in range(4):
            self.tri(a[i],a[(i+1)%4],(x,y,z+depth),colour)
            self.tri(a[(i+1)%4],a[i],(x,y,z-depth*.3),colour)

def handle(m,x,y0,y1,r,colour=LEATHER):
    m.bar(x,0,y0,y1,r,colour)
    for i in range(5):
        y=y0+(y1-y0)*(i+.35)/5
        m.lathe([(x,y,0,r*1.04,r*1.04),(x,y+.014,0,r*1.04,r*1.04)],BRASS if i in (0,4) else EBONY,7)

def sword(m,k):
    height=[.75,1.20,1.10,1.17,1.29][k]
    width=[.16,.158,.226,.145,.222][k]
    handle(m,0,-.18,.10,.047+(k==2)*.014)
    m.lathe([(0,-.24,0,.018,.018),(0,-.203,0,.071,.052),(0,-.15,0,.038,.03)],BRASS,8)
    for sign in (-1,1):
        scale=[.14,.21,.235,.125,.265][k]
        outline=[(.002,.078),(.58*scale,.082),(scale,.065 if k==2 else .15),
                 (.94*scale,.17 if k!=2 else .125),(.44*scale,.156),(.018,.147)]
        m.face([(sign*x,y) for x,y in outline],-.031,.063,BRASS if k!=3 else DARK)
    if k==3:
        m.lathe([(0,.092,0,.13,.094),(0,.112,0,.13,.094)],BRASS,12)
    profile=[(0,.50),(.08,.60),(.45,.47),(.82,.39),(1,.006)]
    if k==2: profile=[(0,.43),(.12,.65),(.44,.57),(.78,.58),(1,.005)]
    if k==4: profile=[(0,.42),(.10,.65),(.19,.48),(.62,.51),(.79,.70),(1,.005)]
    rows=[]
    for t,w in profile:
        x=(.198*t*t if k==3 else -.082*t*t if k==4 else 0)
        y=.139+t*height
        rows.append([(x-w*width,y,0),(x,y,.035*(1-t*.8)),(x+w*width,y,0),(x,y,-.024*(1-t*.8))])
    m.section(rows,STEEL,[BRIGHT,STEEL,(8,10),(8,4)])
    gem=[(5,5),(6,6),(5,9),(1,7),(11,7)][k]
    m.jewel(0,.129,.038,.091,.104,.025,gem)
    if k==4:
        for s in (-1,1):
            m.face([(s*.06,.18),(s*.16,.21),(s*.22,.34),(s*.18,.32),(s*.11,.26)],-.013,.033,BRIGHT)
        m.jewel(-.024,.59,.032,.033,.42,.009,(11,7))

def staff(m,k):
    # Distinct woodland crook, branching oak, crystal cage, astrolabe and silver crescent.
    rows=[(0,-.69,0,.032,.033),(-.028,-.48,0,.041,.045),(0,-.04,0,.047,.05),
          (.026,.37,0,.046,.043),(-.018,.63,0,.067,.054),(0,.76,0,.058,.052)]
    m.lathe(rows,[OAK,LEATHER,(8,11),(7,10),DARK][k],9)
    handle(m,0,-.11,.10,.048)
    for y,r in ((-.68,.055),(.62,.074),(.72,.077)):
        m.bar(-.012,0,y,y+.038,r,BRASS if k!=2 else BRIGHT,9)
    for s in (-1,1):
        coords=[(0,.70,.06),(s*.105,.805,.045),(s*.145,.94,.028),(s*.09,1.05,.009)]
        if k==0: coords=[(0,.69,.065),(s*.087,.81,.049),(s*.10,.90,.038),(s*.051,.98,.015)]
        if k==1: coords=[(0,.69,.068),(s*.13,.82,.045),(s*.18,.9,.032),(s*.20,1.05,.013)]
        if k==4: coords=[(0,.69,.064),(s*.14,.76,.047),(s*.21,.91,.042),(s*.19,1.02,.03),(s*.095,1.095,.003)]
        m.lathe([(x,y,0,r,r*.78) for x,y,r in coords], [OAK,(1,5),BRIGHT,BRASS,BRIGHT][k],7)
    if k==1:
        for s in (-1,1):
            m.face([(s*.105,.81),(s*.21,.83),(s*.25,.91),(s*.17,.90)],.018,.022,(3,5))
    if k==3:
        for rot in (0,.7):
            rings=[]
            for i in range(17):
                t=TAU*i/16
                rings.append([((.193+.014*math.cos(v))*math.cos(t)*math.cos(rot),.925+(.16+.014*math.cos(v))*math.sin(t),
                               (.193+.014*math.cos(v))*math.cos(t)*math.sin(rot)+.014*math.sin(v)) for v in (0,TAU/3,2*TAU/3)])
            m.section(rings,BRASS)
    m.lathe([(0,.80,0,.016,.014),(0,.89,0,.084,.06),(0,.96,0,.071,.065),
             (0,1.055 if k>=2 else 1.,0,.007,.007)],GEMS[k],6)

def bow(m,k):
    height=[.55,.70,.63,.67,.69][k]
    handle(m,-.13,-.085,.085,.036)
    for s in (-1,1):
        rows=[]
        for t,x,w in [(0,-.13,.046),(.20,-.15,.062),(.43,-.11,.061),(.66,-.016,.048),(.83,.068,.031),(1,.111,.013)]:
            if k==1:x-=.045*math.sin(t*math.pi)
            if k>=2:x+=.052*math.sin(2*math.pi*t)
            rows.append((x,s*t*height,0,w,w*.58))
        if s<0:rows.reverse()
        m.lathe(rows,[OAK,(1,8),STEEL,(3,7),BRIGHT][k],8)
        if k>=2:
            sy=s*.31
            m.face([(-.138,sy),(-.215,sy+s*.07),(-.237,sy+s*.166),(-.14,sy+s*.098)],-.023,.046,BRASS if k!=3 else (3,3))
        if k==4:
            m.jewel(-.143,s*.22,.033,.072,.15,.021,(11,7))
    m.node='String'
    m.lathe([(.111,-height,0,.009,.009),(.111,height,0,.009,.009)],(9,3),5)
    m.node='Body'

def shield(m):
    # Ring and metal boss projects out of the plank face; bind in grip space.
    def disc(r,z,radials,colors):
        rings=[]
        for radius,depth in radials:
            rings.append([(radius*math.cos(TAU*i/16),radius*math.sin(TAU*i/16),depth+z) for i in range(16)])
        m.section(rings,colors)
    disc(.42,0,[(.36,-.035),(.42,-.023),(.423,.025),(.38,.047)],STEEL)
    disc(.36,.04,[(.36,.001),(.36,.018),(.32,.027)],OAK)
    for s in (-1,1):
        m.face([(s*.154,-.30),(s*.184,-.27),(s*.184,.27),(s*.154,.30)],.062,.008,EBONY)
    disc(.12,.06,[(.126,.005),(.113,.045),(.083,.081),(.025,.110)],BRASS)
    for i in range(12):
        t=i*TAU/12
        m.jewel(.384*math.cos(t),.384*math.sin(t),.039,.027,.035,.017,BRIGHT)

def cloak(m,k):
    # Two heavy folds drape backward from the shoulders; hem and collar rise in relief.
    w=[.32,.38,.43][k]; h=[.84,.98,1.12][k]
    levels=[(0,.41,.01),(.10,.85,-.008),(.28,.82,-.05),(.61,.93,-.119),(1,1,-.18)]
    sw=[(1,8),(3,8),(7,9)][k]
    front=[]
    for t,span,depth in levels:
        level=[]
        for i in range(13):
            u=(i-6)/6
            scallop=(.05*math.cos(math.pi*3*u)+.026*abs(u)) if t==1 else 0
            z=depth+.085*u*u+.034*math.cos(4*math.pi*u)*(t*.65+.35)
            level.append((w*span*u,-h*t+scallop,z))
        front.append(level)
    for j in range(4):
        for i in range(12):
            a,b,c,d=front[j][i],front[j+1][i],front[j+1][i+1],front[j][i+1]
            colour=BRASS if i in (0,11) and k==2 else (12,6) if i in (1,10) else (sw[0],min(15,sw[1]+(i%3)-1))
            m.tri(a,b,c,colour);m.tri(a,c,d,colour)
            back=lambda p:(p[0],p[1],p[2]-.027)
            m.tri(back(c),back(b),back(a),sw);m.tri(back(d),back(c),back(a),sw)
            if j==3:m.section([[b,c,(c[0],c[1]+.023,c[2])],[back(b),back(c),back((c[0],c[1]+.023,c[2]))]],BRASS if k==2 else sw)
    for s in (-1,1):
        m.jewel(s*w*.38,-.061,.035,.067,.068,.022,BRASS)
    if k>0:m.jewel(0,-.22,-.022,.12,.20,.026,GEMS[4 if k==2 else 0])

def helmet(m,k):
    profiles=[(0,.19,.16),(.05,.225,.185),(.17,.205,.18),(.25,.136,.14),(.286,.03,.035)]
    col=[LEATHER,STEEL,(8,4)][k]
    m.lathe([(0,y,0,x,z) for y,x,z in profiles],col,12,[col,(col[0],max(0,col[1]-1)),col])
    m.lathe([(0,.035,0,.224,.19),(0,.072,0,.229,.196)],OAK if not k else BRASS,12)
    if k:
        for s in (-1,1):
            m.face([(s*.18,.105),(s*.219,.028),(s*.195,-.099),(s*.116,-.063),(s*.13,.058)],.064,.063,col)
        m.face([(-.036,.16),(.036,.16),(.024,-.04),(0,-.079),(-.026,-.04)],.153,.05,BRASS)
    if k==2:
        m.face([(-.13,.204),(-.067,.337),(.042,.401),(.118,.39),(.094,.34),(.17,.319),(.072,.258),(.02,.213)],-.027,.067,(5,7))
        for s in (-1,1):
            m.face([(s*.032,.133),(s*.179,.157),(s*.194,.114),(s*.12,.082),(s*.045,.091)],.161,.039,BRIGHT)
    if k==0:
        m.face([(-.07,.088),(.05,.112),(.084,.077),(.016,.024)],.175,.027,(1,4))
        m.jewel(.08,.094,.198,.029,.03,.009,BRASS)

ITEMS={'sword':['wpn_'+a for a in ('dagger','long','broad','katana','moon')],
       'staff':['wpn_'+a for a in ('wstaff','ostaff','cstaff','astaff','mstaff')],
       'bow':['wpn_'+a for a in ('sbow','lbow','cbow','ebow','mbow')],
       'shield':['wpn_shield'],'cloak':['cloak_'+a for a in ('tcloak','ecloak','mcloak')],
       'helmet':['helm_'+a for a in ('cap','ironhelm','khelm')]}

def save(m,aid):
    buf=bytearray(); views=[]; acc=[]
    def view(data):
        while len(buf)%4:buf.append(0)
        start=len(buf);buf.extend(data); views.append(dict(buffer=0,byteOffset=start,byteLength=len(data)));return len(views)-1
    def accessor(data,kind,typ,fmt,bounds=False):
        n=len(data);dim=len(data[0]);v=view(struct.pack('<'+fmt*(dim*n),*(v for row in data for v in row)))
        a=dict(bufferView=v,count=n,type=typ,componentType=kind)
        if bounds:a.update(min=list(map(min,zip(*data))),max=list(map(max,zip(*data))))
        acc.append(a);return len(acc)-1
    atlas=os.getenv('SILVERMOON_PALETTE')
    palette=Path(atlas) if atlas else ART/'palette/palette_h.png'
    image=view(palette.read_bytes());materials=[]; meshes=[];nodes=[dict(name=aid,children=[])]
    for name,triangles in m.parts.items():
        groups=defaultdict(list)
        for a,b,c,sw in triangles:
            groups[{11:'Glow',12:'Tint'}.get(sw[0],'Atlas')].append((a,b,c,sw))
        prim=[]
        for mat,faces in groups.items():
            if mat not in materials:materials.append(mat)
            p=[];uv=[];ind=[];seen={}
            for a,b,c,(r,col) in faces:
                for v in [a,b,c]:
                    key=(v,r,col)
                    if key not in seen:
                        seen[key]=len(p);p.append(v);uv.append(((col+.5)/16,(r+.5)/16))
                    ind.append((seen[key],))
            prim.append(dict(attributes={'POSITION':accessor(p,5126,'VEC3','f',True),'TEXCOORD_0':accessor(uv,5126,'VEC2','f')},
                             indices=accessor(ind,5123,'SCALAR','H'),material=materials.index(mat)))
        nodes[0]['children'].append(len(nodes));nodes.append(dict(name=name,mesh=len(meshes)))
        meshes.append(dict(name=aid+'_'+name,primitives=prim))
    mats=[]
    for mat in materials:
        item=dict(name=mat,doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture={'index':0},metallicFactor=0,roughnessFactor=1))
        if mat=='Glow':item.update(emissiveFactor=[.72,.72,.72],emissiveTexture={'index':0})
        mats.append(item)
    doc=dict(asset={'version':'2.0','generator':'Silvermoon Armory'},scene=0,scenes=[{'nodes':[0]}],nodes=nodes,meshes=meshes,materials=mats,
             images=[dict(name='palette_h',mimeType='image/png',bufferView=image)],textures=[{'source':0,'sampler':0}],
             samplers=[dict(magFilter=9728,minFilter=9728)],buffers=[dict(byteLength=len(buf))],bufferViews=views,accessors=acc)
    j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4);buf.extend(b'\0'*(-len(buf)%4))
    dest=ART/'models/heroes'/(aid+'.glb');dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(j)+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+
                     struct.pack('<I4s',len(buf),b'BIN\0')+buf)

def build(aid):
    kind=next(k for k,items in ITEMS.items() if aid in items);k=ITEMS[kind].index(aid);m=Workshop()
    if kind=='shield':shield(m)
    else:{'sword':sword,'staff':staff,'bow':bow,'cloak':cloak,'helmet':helmet}[kind](m,k)
    save(m,aid)

if __name__=='__main__':
    for aid in sys.argv[1:] or sum(ITEMS.values(),[]):build(aid)
