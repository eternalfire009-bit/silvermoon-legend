"""Build each complete skeleton, palette surface and movement set in game space."""
from pathlib import Path
from creature_shapes import *
from character_mesh_h import export
from rig_humanoid_h import SOCKETS,quat
from species_motion import motion
from bones_and_court import marrow,court
from wildlife import capfolk,toad,bomber,sentinel,stalker
P3='mob_slime mob_scorpion mob_wolf mob_skeleton mob_golem mob_obsidian boss_mini_lord boss_crown_colossus boss_fest_winter boss_fest_spring boss_fest_hallow boss_fest_moon'.split()
P4='mob_sporeling mob_spitter mob_bonearcher mob_bomber mob_ghoul_shaman mob_ruin_sentinel mob_shard_stalker mob_throne_guard'.split()
HEIGHT=dict(zip(P3+P4,[1.13,1.47,1.41,1.95,2.57,2.96,4.03,5.20,3.52,3.72,3.67,3.86,1.28,1.18,1.83,1.43,2.05,2.32,1.52,2.85]))
TINT={'mob_slime':(.22,.79,.14),'mob_scorpion':(.76,.38,.18),'mob_wolf':(.64,.39,.19),'mob_golem':(.58,.4,.23),'mob_obsidian':(.55,.24,.73),'boss_crown_colossus':(.52,.24,.15),'boss_mini_lord':(.50,.20,.72),'boss_fest_moon':(.32,.55,.82)}
def model(id):
    clips=None;socket={}
    craft={'mob_sporeling':capfolk,'mob_spitter':toad,'mob_bonearcher':lambda:marrow(True),'mob_bomber':bomber,'mob_ghoul_shaman':lambda:court(True),'mob_ruin_sentinel':sentinel,'mob_shard_stalker':stalker,'mob_throne_guard':lambda:court(False)}
    m,b=craft[id]()
    b=resize(m,b,HEIGHT[id])
    if clips is None:clips=motion(id,b)
    if id!="mob_slime":
        from acting import direct
        clips=direct(id,b,clips)
    if id.startswith('boss') or id=='mob_skeleton':socket=SOCKETS
    export(id,'bosses' if id.startswith('boss') else 'mobs',20000,m,b,clips,TINT.get(id,(.71,.55,.34)),socket)

def acid():
    from character_mesh_h import Glb,rigid_meshes,ART
    C=Clay()
    C.oval('Root',(0,0,.015),(.103,.106,.147),G(15),9,3)
    C.line('Root',[(.008,0,-.05,.076),(.01,.015,-.144,.059),(.034,.036,-.224,.034),(.054,.051,-.268,.008)],A(3,6),7)
    from remesh_h import clean
    groups=clean(rigid_meshes(C.m,[('Root',None,(0,0,0))]))
    g=Glb();d=g.doc;d['scenes']=[{'nodes':[0]}];d['nodes']=[{'name':'proj_spit','mesh':0}]
    buf=g.buffer((ART/'palette/palette_h.png').read_bytes())
    d['images']=[{'name':'palette_h','mimeType':'image/png','bufferView':buf}];d['textures']=[{'source':0,'sampler':0}];d['samplers']=[{'magFilter':9728,'minFilter':9728}]
    mats=sorted(groups['Body']);d['materials']=[]
    for mat in mats:
        m={'name':mat,'pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}}
        if mat=='Glow':m.update(emissiveTexture={'index':0},emissiveFactor=[1,1,1])
        d['materials'].append(m)
    pp=[]
    for mat,(vs,ix,_) in groups['Body'].items():
        pos,uv,j=zip(*vs); pp.append({'material':mats.index(mat),'attributes':{'POSITION':g.accessor(pos,'VEC3','f',min=list(map(min,zip(*pos))),max=list(map(max,zip(*pos)))),'TEXCOORD_0':g.accessor(uv,'VEC2','f')},'indices':g.accessor([(i,) for i in ix],'SCALAR','H')})
    d['meshes']=[{'name':'Acid glob','primitives':pp}];g.write(ART/'models/props/proj_spit.glb')
