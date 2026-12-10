"""Blender-generated socket props for profession loops. Grips point +Y, cargo stands at y=0."""
from pathlib import Path
import os
from c2b_mesh import Glb,rigid_meshes,ART
from c2b_cast import Form,A,LEATHER,EARTH,BRASS,SILVER,STEEL,GUN,LINEN,GOLD,GREEN,RED
def build(aid):
    f=Form('unit_villager',False);f.group('Body');j='Root'
    if aid.startswith('tool_'):
        size={'tool_axe':.56,'tool_pick':.71,'tool_hoe':.78}[aid]
        f.rod((0,-.18,0),(0,size,0),.038,.031,j,A(1,7),8)
        f.rod((0,-.14,0),(0,.045,0),.042,.041,j,LEATHER,8)
        f.rod((0,size-.077,0),(0,size+.018,0),.057,.054,j,BRASS,7)
        if aid=='tool_axe':
            f.plate([(-.04,size+.071),(.102,size+.065),(.257,size+.142),(.291,size+.043),(.268,size-.126),(.124,size-.025),(-.044,size-.037)],.049,.1,j,STEEL,.024)
            f.plate([(.257,size+.142),(.291,size+.043),(.268,size-.126),(.233,size-.089),(.251,size+.034),(.234,size+.101)],.054,.109,j,SILVER,.009)
        if aid=='tool_pick':
            f.plate([(-.348,size-.147),(-.279,size-.023),(-.122,size+.073),(.044,size+.08),(.229,size+.024),(.326,size-.062),(.24,size-.039),(.072,size+.003),(-.092,size+.002),(-.269,size-.092)],.044,.077,j,GUN,.022)
            f.rod((0,size+.015,0),(0,size+.086,0),.064,.043,j,STEEL,7)
        if aid=='tool_hoe':
            f.rod((0,size,0),(.123,size-.017,0),.041,.042,j,GUN,7)
            f.plate([(.093,size+.033),(.172,size+.011),(.24,size-.137),(.219,size-.182),(.131,size-.138)],.082,.166,j,STEEL,.028)
    elif aid=='carry_wood':
        for y,z in [(.089,-.077),(.09,.079),(.216,0)]:
            f.rod((-.253,y,z),(.249,y,z),.088,.082,j,LEATHER,6)
            f.rod((.246,y,z),(.257,y,z),.071,.066,j,A(4,6),6)
        for x in [-.141,.143]:
            f.plate([(x-.018,.014),(x+.017,.014),(x+.017,.264),(x-.016,.273)],.153,.274,j,A(4,9))
    elif aid=='carry_stone':
        f.ring([(0,0,0,.18,.13),(-.02,.073,0,.246,.174),(.017,.167,-.012,.195,.15),(.026,.24,.003,.148,.119),(.046,.268,.012,.082,.061)],j,A(8,7),8)
        f.plate([(-.071,.067),(.098,.199),(.096,.163),(-.034,.061)],.154,.031,j,SILVER)
    elif aid=='carry_gold':
        f.ring([(0,0,0,.122,.102),(0,.061,0,.183,.14),(0,.149,0,.183,.154),(0,.206,0,.125,.108),(0,.231,0,.087,.082)],j,LEATHER,7)
        for x,y,z in [(-.069,.202,.013),(.052,.216,.031),(.016,.205,-.061)]:
            f.ring([(x,y-.024,z,.054,.053),(x,y+.02,z,.066,.056),(x+.012,y+.063,z,.039,.032)],j,GOLD,5)
    elif aid=='carry_food':
        f.ring([(0,0,0,.111,.104),(0,.036,0,.146,.114),(0,.172,0,.184,.152),(0,.198,0,.184,.152)],j,A(4,7),8)
        f.band(0,.164,0,.191,.159,.037,j,A(4,3),8)
        for x,y,z,col in [(-.075,.205,0,GREEN),(.059,.211,-.039,RED),(.029,.232,.061,A(5,3))]:
            f.bulb((x,y,z),(.066,.077,.059),j,col,5,2)
    geom=rigid_meshes(f.m,[(j,None,(0,0,0))])['Body'];g=Glb();doc=g.doc
    png=Path(os.environ.get('SILVERMOON_PALETTE',ART/'palette/palette_h.png')).read_bytes()
    doc['images']=[{'name':'palette_h','mimeType':'image/png','bufferView':g.buffer(png)}]
    doc['samplers']=[{'magFilter':9728,'minFilter':9728}];doc['textures']=[{'source':0,'sampler':0}]
    doc['materials']=[{'name':'Atlas','pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}}]
    vs,ix,_=geom['Atlas'];ps,uv,ji=zip(*vs)
    attrs={'POSITION':g.accessor(ps,'VEC3','f',min=list(map(min,zip(*ps))),max=list(map(max,zip(*ps)))),'TEXCOORD_0':g.accessor(uv,'VEC2','f')}
    doc['meshes']=[{'name':'Body','primitives':[{'attributes':attrs,'indices':g.accessor([(i,) for i in ix],'SCALAR','H'),'material':0}]}]
    doc['nodes']=[{'name':aid,'mesh':0}]
    dst=ART/'models/props'/(aid+'.glb');g.write(dst);print(aid,len(ix)//3,dst.stat().st_size)
