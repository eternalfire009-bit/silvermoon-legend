"""Architectural kits for the two factions; distances in metres."""
from c2b_cast import *
from c2b_mesh import Glb, ART, rigid_meshes
from math import pi,cos,sin
J='Root'
STONE=A(0,8); WOOD=A(1,8); DARK=A(1,13)
def town(id):
    f=Form('unit_spear',False)
    def box(x,y,z,w,h,d,c):
        f.ring([(x,y,z,w*.707107,d*.707107),(x,y+h,z,w*.707107,d*.707107)],J,c,4)
    def post(x,y,z,r,h,c,n=8):
        f.band(x,y,z,r,r,h,J,c,n)
    def rock(x,y,z,w,h,d,c,n=7):
        f.bulb((x,y+h,z),(w,h,d),J,c,n,2)
    def pole(p,q,r,c):f.rod(p,q,r,r,J,c,6)
    def flag(x,y,z,h,c):
        pole((x,y,z),(x,y+h,z),.043,DARK)
        f.plate([(x,y+h-.03),(x+h*.54,y+h-.151),(x+h*.46,y+h-.26),(x+h*.56,y+h-.47),(x,y+h-.38)],z,.048,J,c)
    def spike(x,y,z,h,c):f.spike((x,y,z),(x,y+h,z),.142,.142,J,c,7)
    def cart(x,y,z):
        box(x,y+.17,z,.86,.42,.65,WOOD)
        for k in (-1,1):
            for i in (-1,1):f.rod((x+k*.385,y+.195,z+i*.275),(x+k*.385,y+.195,z+i*.392),.17,.17,J,GUN,8)
        for a in range(5):rock(x+.253*cos(a*2.4),y+.505,z+.20*sin(a*2.4),.167,.156,.16,GOLD if a else ('Glow',11,1),5)
    def shield(x,y,z):
        f.rod((x,y,z),(x,y,z+.121),.344,.301,J,ROYAL,10)
        f.rod((x,y,z+.122),(x,y,z+.212),.154,.112,J,GOLD,8)
    f.group('Base')
    if id.startswith('drop'):
        if id=='drop_material':
            rock(0,0,0,.213,.182,.197,WOOD,10);post(0,.294,0,.082,.075,DARK)
            f.ring([(0,.36,0,.079,.078),(0,.444,0,.149,.126)],J,WOOD,7)
            rock(.172,0,.121,.113,.091,.126,STEEL,6)
        else:
            for k in range(3):
                x=(k-1)*.107;y=.24 if k==1 else .124;c=(('Glow',11,7) if k==1 else A(6,4+4*k)) if id=='drop_shard' else (A(6,9) if k else SILVER)
                f.ring([(x,0,0,.081,.083),(x*1.32,y,.024,.107,.107),(x*1.61,y+.141,0,.006,.006)],J,c,6)
                if id=='drop_enhstone':post(x,.043,0,.109,.038,SILVER,5)
                else:post(x,.024,0,.09,.061,GOLD,6)
    elif id.startswith('terr'):
        level=6-int(id[-1]);h=[0,1.21,1.43,1.68,1.1,1.28][level]
        c=[0,WOOD,STONE,BRASS,SILVER,GOLD][level]
        post(0,0,0,.345,.123,DARK if level==1 else STEEL)
        post(0,.12,0,.238,h-.24,WOOD if level==1 else STONE,6)
        post(0,h-.167,0,.293,.13,c)
        spike(0,h-.04,0,.12,c)
        if level>=2:box(0,.235,0,.493,.135,.492,c)
        if level>=3:
            f.plate([(0,h-.224),(.18,h-.45),(0,h-.706),(-.18,h-.45)],.242,.067,J,c,.055)
            post(0,.125,0,.32,.104,c)
        if level>=4:flag(0,h-.102,0,.998 if level==4 else 1.29,ROYAL if level==4 else RED)
        if level==5:
            for s in [-1,1]:spike(.254*s,h-.01,0,.34,GOLD)
    elif id=='bld_mtown_wall':
        for k in range(10):
            x=(k-4.5)*.4;h=1.319+.095*(k%3)
            box(x,0,0,.373,h,.363,WOOD if k%2 else DARK)
            f.spike((x,h,0),(x,h+.35,0),.25,.25,J,A(1,5),4)
        box(0,.671,.192,4,.198,.126,DARK)
        f.group('T2_Add')
        box(0,.33,.193,4,.109,.126,WOOD)
        f.group('T3_Add')
        box(0,1.164,.193,4,.146,.121,STEEL)
        f.group('Ruin')
        for k in range(5):box((k-2)*.799,0,0,.356,.256+.26*(k%2),.358,DARK)
        pole((-1.892,.084,.278),(1.87,.24,.208),.117,WOOD)
    else:
        monster='mtown' in id
        tower=id.endswith('tower');mine=id.endswith('goldmine');forge=id.endswith('forge');camp=id.endswith('barracks')
        guild=id=='bld_guild';ward=id=='bld_hospital';hall=id.endswith('hall')
        roof=A(10,13 if monster else 5 if ward else 2 if guild else 9)
        wall=GUN if monster else LINEN if ward else A(2,4)
        w=2.45 if tower else 5.3 if hall else 4.56
        h=2.78 if tower else 2.55 if hall else 1.91
        box(0,0,0,w,.193,3.8,STONE)
        if mine:
            for i in range(9):
                x=1.41*cos(i*.698);z=1.07*sin(i*.698)-.24
                rock(x,.147,z,.823,.88+.49*(i%3)/2,.743,[STONE,STEEL,GUN][i%3])
            box(0,.16,1.422,1.56,1.51,.294,INK)
            for s in [-1,1]:
                box(s*.82,.18,1.604,.205,1.62,.23,DARK);box(.325*s,.19,1.94,.073,.064,1.24,STEEL)
                pole((s*.8,1.169,1.743),(s*.313,1.73,1.743),.096,WOOD)
            box(0,1.739,1.64,2.1,.241,.36,WOOD);cart(.082,.244,2.105)
        elif forge:
            post(0,.17,0,1.25,.68,GUN,12);post(0,.85,0,1.067,.106,('Glow',11,2),12)
            for i in range(12):
                x,z=1.21*cos(i*pi/6),1.21*sin(i*pi/6)
                post(x,.78,z,.238,.376,STONE,6)
            for k in range(5):rock(-1.52+.24*(k%2),.2,1.55-k*.352,.2,.186,.193,LINEN)
            for s in [-1,1]:spike(s*.43,.95,.22,.88,('Glow',11,1))
        else:
            if camp:
                f.ring([(0,.194,0,2.02,1.68),(0,1.482,0,1.239,1.123),(0,2.648,0,.119,.128)],J,roof,10)
            else:
                box(0,.17,0,w*.751,h,2.58,wall if not tower else DARK)
                for s in (-1,1):
                    for k in (-1,1):
                        box(s*w*.37,.181,1.265*k,.194,h+.082,.201,DARK)
                        box(s*w*.37,.18,k*1.265,.316,.401,.314,STONE)
                box(0,h+.078,0,w*.921,.194,3.1,DARK)
                f.ring([(0,h+.218,0,w*.642,2.19),(0,h+.372,0,w*.642,2.19),(0,h+(2.27 if monster else 1.336),0,w*.12,.16)],J,roof,4)
                if monster:
                    for s in (-1,1):spike(s*w*.344,h+.333,1.22,.962,LINEN)
            box(0,.23,1.327,.955,1.348,.12,DARK)
            for s in (-1,1):
                box(s*.261,.236,1.424,.48,1.234,.133,WOOD)
                post(s*.104,.741,1.494,.049,.086,GOLD,6)
                box(s*.582,.218,1.364,.151,1.455,.171,STONE)
            box(0,1.541,1.384,1.46,.212,.234,STONE)
            for k in range(3):box(0,.018,1.77+k*.211,1.59,.322-.092*k,.261,STONE)
            if guild:
                box(-1.263,.271,1.641,1.18,.192,.39,DARK)
                for i in range(4):
                    x=-1.773+i*.328
                    pole((x,.39,1.654),(x,1.364+i*.126,1.654),.045,WOOD)
                    spike(x,1.364+i*.126,1.654,.37,SILVER)
                    if i==1:box(x,1.367,1.654,.488,.074,.083,GOLD)
                shield(-1.42,.755,1.849)
                for s in (-1,1):pole((1.56,1.032,1.68),(1.313,1.032+s*.61,1.68),.055,WOOD)
                flag(1.86,.233,1.356,1.986,ROYAL)
            if ward:
                for s in [-1,1]:
                    pole((s*1.29,.19,2.02),(s*1.29,1.7,2.02),.069,DARK)
                    post(s*1.586,.193,1.627,.345,.38,WOOD)
                    for i in range(4):rock(s*1.586+.154*cos(i*1.52),.519,1.63+.201*sin(i*1.52),.163,.221,.159,GREEN)
                box(0,1.7,1.79,2.852,.142,.948,LINEN)
                for k in range(6):box((k-2.5)*.447,1.536,2.234,.42,.274,.103,GREEN if k%2 else LINEN)
            if camp or hall:
                for s in (-1,1):
                    for k in range(4):
                        x=s*(.933+k*.32)
                        post(x,.156,1.6,.103,.697,DARK,5);spike(x,.81,1.6,.409,LINEN)
                f.group('FlagCloth' if hall else 'Base')
                flag(-1.448,.227,1.29,2.623,T if hall else RED)
        if hall:
            f.group('Base')
            for side in [-1,1]:
                for k in range(4):
                    x=side*(1.15+.226*k)
                    rock(x,1.893,1.354,.143,.226,.159,LINEN,7)
                    spike(x,2.176,1.392,.427,BRASS)
        if mine:
            f.group('T2_Add')
            for side in (-1,1):
                x=1.16*side
                box(x,.195,.1,.25,3.21,.26,DARK)
                pole((x,.32,1.21),(x,3.08,.1),.109,WOOD)
                for i in range(4):
                    rock(side*(1.18+i*.13),1.232+.155*i,1.03-.18*i,.219,.23,.198,GOLD,6)
            box(0,3.21,.102,2.95,.28,.33,WOOD)
            f.group('T3_Add')
            for side in (-1,1):
                pole((side*1.117,3.42,.1),(0,4.44,.1),.119,DARK)
                f.rod((0,4.065,.21),(0,4.065,.431),.387,.362,J,BRASS,9)
            box(0,3.883,1.075,.237,.224,2.042,WOOD)
            pole((0,4.007,1.978),(0,2.964,1.978),.039,DARK)
            post(0,2.533,1.979,.324,.431,WOOD,8)
            post(0,2.812,1.979,.352,.087,STEEL,8)
            for k in range(5):rock(.17*cos(k*1.26),2.942,1.979+.17*sin(k*1.26),.135,.105,.135,GOLD,5)
        elif ward:
            f.group('T2_Add')
            for side in (-1,1):
                x=side*1.836
                box(x,.195,-.24,.92,1.306,2.42,LINEN)
                f.ring([(x,1.446,-.24,.79,1.834),(x,2.38,-.24,.096,1.455)],J,roof,4)
                for i in range(3):
                    box(x,1.005,.983,.718,.35,.09,GREEN)
                    box(x+.228*(i-1),.49,1.025,.068,.986,.095,WOOD)
            f.group('T3_Add')
            post(0,2.17,-.55,.78,1.735,LINEN,10)
            post(0,3.264,-.55,.837,.39,GREEN,10)
            f.ring([(0,3.834,-.55,.991,.991),(0,4.242,-.55,.878,.878),(0,4.612,-.55,.573,.573),(0,4.841,-.55,.167,.167)],J,roof,12)
            flag(0,4.815,-.55,1.19,GREEN)
            for k in range(8):
                u=k*pi/4;post(.77*sin(u),3.063,.77*cos(u)-.55,.076,.734,LINEN,5)
        elif forge:
            f.group('T2_Add')
            for side in (-1,1):
                x=side*1.45
                post(x,.19,-.95,.443,2.135,GUN,7)
                for k in range(3):post(x,.458+.721*k,-.95,.48,.121,BRASS,7)
                post(x,2.32,-.95,.404,.081,('Glow',11,2))
            f.group('T3_Add')
            post(0,.19,-1.038,.658,3.175,DARK,9)
            for k in range(3):post(0,1.793+.759*k,-1.038,.715,.136,STEEL,9)
            for k in range(6):spike(.484*cos(k*1.047),3.391,-1.038+.484*sin(k*1.047),.785,LINEN)
            for k in range(3):spike(.241*(k-1),3.36,-1.11,1.01 if k==1 else .54,('Glow',11,2))
        elif camp:
            f.group('T2_Add')
            for side in (-1,1):
                x=side*1.444
                f.ring([(x,.181,-.749,.872,.883),(x,1.491,-.749,.751,.751),(x,2.258,-.749,.044,.046)],J,roof,8)
                for k in range(6):
                    z=k*.365-.977;post(2.065*side,.184,z,.117,.844,DARK,6);spike(2.065*side,1.021,z,.434,LINEN)
            f.group('T3_Add')
            for side in (-1,1):
                pole((side*1.842,.21,.731),(-side*.545,3.524,.841),.093,WOOD)
                flag(side*1.444,2.147,-.749,1.123,RED)
            flag(0,2.48,0,1.834,RED)
            shield(0,2.477,1.031)
        elif tower:
            f.group('T2_Add')
            box(0,2.242,0,2.53,.27,3.016,WOOD)
            for side in (-1,1):
                for k in range(4):
                    x=side*1.111;z=k*.769-1.184;post(x,2.472,z,.107,.569,DARK,5);spike(x,3.012,z,.394,LINEN)
            f.group('T3_Add')
            flag(0,4.837,0,1.823,RED)
            for side in (-1,1):
                pole((side*1.112,2.439,1.347),(side*.475,1.413,1.284),.1,WOOD)
                post(side*.89,2.457,1.338,.146,.81,EARTH)
                spike(side*.89,3.208,1.338,.619,('Glow',11,2))
        else:
            f.group('T2_Add')
            for s in (-1,1):
                x=s*w*.373;z=-1.071
                post(x,.191,z,.393,h+1.107,DARK if monster else STONE,8)
                post(x,h+1.15,z,.482,.172,BRASS,8)
                f.ring([(x,h+1.3,z,.523,.526),(x,h+2.093,z,.059,.061)],J,roof,8)
                if not tower:flag(x,h+1.856,z,1.05,RED if monster else GREEN if ward else ROYAL)
            f.group('T3_Add')
            post(0,h*.62,-.556,.717,h*.64+1.45,wall,10)
            post(0,h*1.26+1.311,-.556,.847,.233,GOLD if not monster else STEEL,10)
            f.ring([(0,h*1.26+1.517,-.556,.957,.951),(0,h*1.26+2.928,-.556,.096,.093)],J,roof,10)
            if not tower:
                for k in range(8):
                    t=k*pi/4;spike(.726*sin(t),h*1.26+1.491,.726*cos(t)-.556,.554,GOLD if not monster else LINEN)
        f.group('Ruin')
        for k in range(3):
            for m in range(2):
                box((k-1)*w*.327,0,(m-.5)*1.822,w*.328,.108,1.823,STONE)
        for side in (-1,1):
            x=side*w*.344
            box(x,.108,-.91,.41,.83 if side<0 else .43,.45,WOOD if camp or tower or mine else wall)
            pole((x,.211,-1.26),(side*.31,.542,.516),.142,WOOD if not monster else DARK)
        if camp:
            f.ring([(-.41,.113,-.3,.883,.722),(-.54,.748,-.34,.077,.067)],J,roof,8)
            for k in range(4):spike(-.82+k*.45,.146,1.285,.429,LINEN)
        if tower:
            box(.201,.24,-.9,1.43,.216,1.2,DARK)
            flag(.226,.357,-.735,.908,RED)
        if hall:
            for side in (-1,1):
                spike(side*.884,.162,1.131,.677,LINEN)
                box(side*1.158,.15,-.31,.572,.509,.487,GUN)
        if forge:
            for k in range(8):post(.854*cos(k*pi/4),.108,.854*sin(k*pi/4),.22,.324,STEEL,6)
        if ward:
            for i in range(3):rock(.83+i*.17,.112,1.154,.163,.231,.219,GREEN)
        if guild:
            pole((.98,.154,1.143),(-.54,.782,1.244),.104,DARK)
            box(-.867,.126,1.181,.273,.69,.276,WOOD)
        if mine:
            for side in (-1,1):
                box(side*.813,.11,.638,.24,.776,.243,DARK)
                pole((side*.836,.765,.651),(side*.144,.311,.761),.114,WOOD)

        for k in range(7):
            x=(w*.37)*cos(k*.92);z=1.24*sin(k*.92)
            rock(x,.086,z,.32,.162+.075*(k%2),.323,roof if k%3==0 else wall,5)
        if mine:
            box(.32,.12,1.186,.97,.265,.582,WOOD)
            for s in (-1,1):rock(.34+.215*s,.33,1.172,.171,.114,.178,GOLD,5)
        elif ward:
            box(0,.12,.62,1.71,.13,.689,LINEN)
            for s in [-1,1]:box(0,.134,.62+.324*s,2.021,.123,.11,GREEN)
        elif guild:shield(-.686,.381,1.437)
        elif forge:post(0,.108,0,.738,.218,GUN);post(0,.32,0,.537,.027,('Glow',11,1))
        else:
            for i in range(2 if tower else 3):pole((-w*.37,.218,i*.352),(w*.32,.427,-.34+i*.24),.123,WOOD if tower else LINEN)
            if hall:box(.312,.135,.923,1.272,.069,.716,RED)
    return f.m

def static(id):
    geom=town(id)
    groups=rigid_meshes(geom,[(J,None,(0,0,0))])
    glb=Glb();doc=glb.doc;doc['nodes'].append({'name':id,'children':[]})
    png=(ART/'palette/palette_h.png').read_bytes()
    doc['images']=[dict(name='palette_h',mimeType='image/png',bufferView=glb.buffer(png))]
    doc['samplers']=[dict(magFilter=9728,minFilter=9728)]
    doc['textures']=[dict(source=0,sampler=0)]
    mats=sorted({m for group in groups.values() for m in group})
    doc['materials']=[]
    for m in mats:
        pbr={'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':1}
        if m=='Tint':pbr['baseColorFactor']=[.93,.073,.062,1]
        obj={'name':m,'pbrMetallicRoughness':pbr}
        if m=='Glow':obj.update(emissiveTexture={'index':0},emissiveFactor=[1,1,1])
        doc['materials'].append(obj)
    for group,parts in groups.items():
        prim=[]
        for mat,(verts,indices,_) in parts.items():
            pos,uv,_=zip(*verts)
            attrs={'POSITION':glb.accessor(pos,'VEC3','f',min=list(map(min,zip(*pos))),max=list(map(max,zip(*pos)))),
                   'TEXCOORD_0':glb.accessor(uv,'VEC2','f')}
            prim.append(dict(attributes=attrs,material=mats.index(mat),indices=glb.accessor([(x,) for x in indices],'SCALAR','H')))
        doc['nodes'][0]['children'].append(len(doc['nodes']))
        doc['nodes'].append(dict(name=group,mesh=len(doc['meshes'])))
        doc['meshes'].append(dict(name=group,primitives=prim))
    glb.write(ART/'models'/('buildings' if id.startswith('bld') else 'props')/(id+'.glb'))
