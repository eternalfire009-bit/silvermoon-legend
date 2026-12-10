"""The building hammer is hand-socket geometry. It only appears during Build;
village baskets/forks stay in the separate HeldDefault group for the host game."""
import json,struct
from pathlib import Path
from c2b_cast import Form,A,STEEL,LEATHER,BRASS,build as build_character
from c2b_mesh import ART,Glb,rigid_meshes
def build(role):
    build_character(role)
    path=ART/'models/units'/(role+'.glb');raw=path.read_bytes();n=struct.unpack_from('<I',raw,12)[0]
    g=Glb();g.doc=json.loads(raw[20:20+n]);g.data=bytearray(raw[28+n:]);doc=g.doc
    f=Form(role,False);j='Root'
    f.rod((0,-.101,0),(0,.319,0),.033,.031,j,LEATHER,7)
    f.rod((-.111,.285,0),(.132,.285,0),.068,.075,j,STEEL,8)
    f.rod((-.104,.285,0),(-.071,.285,0),.073,.074,j,BRASS,7)
    v,indices,_=rigid_meshes(f.m,[(j,None,(0,0,0))])['Body']['Atlas'];pos,uv,_=zip(*v)
    prim={'attributes':{'POSITION':g.accessor(pos,'VEC3','f',min=list(map(min,zip(*pos))),max=list(map(max,zip(*pos)))),
                        'TEXCOORD_0':g.accessor(uv,'VEC2','f')},'indices':g.accessor([(x,) for x in indices],'SCALAR','H'),
          'material':next(i for i,m in enumerate(doc['materials']) if m['name']=='Atlas')}
    node=len(doc['nodes']);mesh=len(doc['meshes'])
    hand=next(n for n in doc['nodes'] if n['name']=='Hand.R')
    hand.setdefault('children',[]).append(node)
    doc['nodes'].append({'name':'WorkHammer','mesh':mesh,'scale':[.001,.001,.001]})
    doc['meshes'].append({'name':'WorkHammer','primitives':[prim]})
    anim=next(a for a in doc['animations'] if a['name']=='Build')
    idx=len(anim['samplers']);ts=g.accessor([(0.,),(.8666667,)],'SCALAR','f',min=[0.],max=[.8666667])
    values=g.accessor([(1.,1.,1.),(1.,1.,1.)],'VEC3','f')
    anim['samplers'].append({'input':ts,'output':values,'interpolation':'STEP'})
    anim['channels'].append({'sampler':idx,'target':{'node':node,'path':'scale'}})
    g.write(path)
