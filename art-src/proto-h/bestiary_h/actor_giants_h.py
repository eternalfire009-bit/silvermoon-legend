"""Carved giants and festival sovereigns in bind space. Primary silhouette varies by event."""
import math
from actor_forms_h import *
from actor_motion_h import gestures_v2
from rig_humanoid_h import humanoid,SOCKETS

def scale_model(m,scale):
    for parts in m.parts.values():
        for i,(verts,faces,joint,color) in enumerate(parts):
            parts[i]=([(x*scale,y*scale,z*scale) for x,y,z in verts],faces,joint,color)

def giant(role):
    crown='crown_colossus' in role; boss=role.startswith('boss')
    winter=role.endswith('winter'); spring=role.endswith('spring'); moon=role.endswith('moon')
    hallow=role.endswith('hallow'); obs=role.endswith('obsidian')
    skin,shade,edge,jewel,metal,tint=(
        (A(9,1),A(8,7),A(6,2),G(6),A(8,4),(.47,.76,.95)) if winter else
        (A(5,7),A(5,13),A(4,4),G(1),A(4,8),(.87,.22,.15)) if spring else
        (A(5,5),A(7,14),A(7,6),G(1),A(4,9),(.60,.25,.74)) if hallow else
        (A(8,3),A(6,13),A(6,5),G(13),A(4,4),(.39,.63,.84)) if moon else
        (A(2,7),A(5,13),A(8,4),G(2),A(4,4),(.7,.23,.14)) if crown else
        (A(8,14),A(7,15),A(7,8),G(9),A(8,8),(.54,.28,.67)) if obs else
        (A(2,8),A(2,14),A(2,4),G(2),A(4,8),(.57,.42,.26)))
    m=Sculpt(); n=15 if boss else 9
    def ring(j,c,v,segments=None):m.rings(v,j,c,segments or n,math.pi/(segments or n))
    furry=winter or spring
    # Burly torsos begin with a keystone that remains recognizable from the side view.
    ring('Hips',shade,[(0,.644,.007,.258,.183),(0,.714,0,.30,.212),(0,.855,0,.285,.201),(0,.933,0,.21,.157)])
    ring('Chest',skin,[(0,.880,-.006,.213,.18),(0,1.014,-.008,.329,.226),(0,1.205,0,.411,.258),
                       (0,1.355,-.012,.418,.238),(0,1.452,-.021,.29,.197),(0,1.466,0,.166,.14)])
    for s in [-1,1]:
        for k in range(2 if not crown else 4):
            xx=.117+k*(.074 if crown else .11)
            m.plaque([(s*(xx-.075),1.337),(s*(xx+.052),1.396),(s*(xx+.101),1.278),
                      (s*(xx+.019),1.135),(s*(xx-.057),1.195)],
                     .196-k*.012,.105,'Chest',edge if k%2==0 else skin,.044)
        for k in range(3):
            x=.056+.078*k
            m.plaque([(s*(x-.052),.848),(s*(x+.054),.865),(s*(x+.075),.715),(s*x,.59),(s*(x-.046),.70)],
                     .173-k*.009,.071,'Hips',edge if k==1 else shade,.034)
    if not furry and not hallow:
        emblem(m,0,1.18,.279,.133,.189,'Chest',shade)
        emblem(m,0,1.18,.308,.092,.133,'Chest',metal)
        emblem(m,0,1.183,.335,.061,.096,'Chest',jewel)
    else:
        ring('Chest',metal,[(0,1.348,0,.337,.246),(0,1.384,0,.332,.242)],n)
        for j in range(5):
            a=math.pi*(.17+j*.165)
            x=.242*math.cos(a);y=1.27-.059*math.sin(a);z=.185+.067*math.sin(a)
            bulb(m,(x,y,z),(.047,.075,.039),'Chest',metal if j%2==0 else jewel,9,3)
    for side,s in [('L',1),('R',-1)]:
        leg='LowerLeg.'+side;thigh='UpperLeg.'+side;up='UpperArm.'+side;lo='LowerArm.'+side
        foot='Foot.'+side;hand='Hand.'+side
        def section(j,c,lev):ring(j,c,[(s*x,y,z,rx,rz) for x,y,z,rx,rz in lev])
        section(foot,shade,[(.183,0,.062,.134,.194),(.191,.065,.074,.160,.219),(.180,.174,.017,.113,.143)])
        section(leg,skin,[(.174,.115,.006,.092,.112),(.18,.255,.003,.133,.141),(.178,.377,.006,.145,.15),
                         (.159,.457,.016,.110,.132)])
        section(thigh,shade,[(.167,.427,0,.113,.135),(.166,.571,-.011,.143,.151),
                            (.148,.732,0,.153,.174),(.134,.808,0,.127,.141)])
        bulb(m,(s*.171,.411,.087),(.115,.14,.10),leg,edge,n,3)
        section(up,skin,[(.366,1.063,.008,.113,.135),(.371,1.192,-.009,.141,.155),
                        (.32,1.382,-.01,.169,.168),(.286,1.427,-.018,.137,.137)])
        section(up,edge,[(.363,1.274,-.005,.167,.183),(.37,1.365,-.012,.203,.195),(.315,1.467,-.018,.181,.154),
                         (.268,1.506,-.031,.114,.107)])
        section(lo,skin,[(.384,.937,.062,.112,.137),(.39,1.054,.047,.150,.151),(.361,1.171,.02,.14,.145)])
        section(hand,shade,[(.375,.829,.065,.093,.105),(.39,.911,.079,.146,.143),(.376,.993,.066,.114,.114)])
        for j in range(3):
            xx=.297+.069*j
            bulb(m,(s*xx,.868,.149),(.043,.068,.048),hand,edge,9 if boss else 7,3)
            if furry:
                sweep(m,[(s*xx,.847,.169,.026),(s*(xx+.006),.812,.188,.020),(s*xx,.801,.212,.005)],hand,CREAM,7)
        if boss:
            for j in range(3):
                xx=.104+.072*j
                bulb(m,(s*xx,.068,.195),(.048,.047,.077),foot,edge,9,3)
            for j in range(3):
                y=1.067+j*.058
                ring(lo,metal,[(s*.374,y-.028,.043,.143,.146),(s*.37,y+.014,.045,.145,.146)],10)
        if not furry:
            for j in range(3 if boss else 2):
                xx=.281+.092*j; yy=1.368+.007*j
                sweep(m,[(s*xx,yy,-.02,.081),(s*(xx+.029),yy+.13,-.041,.092),
                         (s*(xx+.100),yy+.231+(j%2)*.065,-.078,.012)],up,edge if j%2==0 else metal,9)
        if furry:
            for j in range(3):
                xx=.272+.066*j
                sweep(m,[(s*xx,1.45,-.015,.092),(s*(xx+.075),1.384,-.026,.095),
                         (s*(xx+.12),1.235-.034*j,-.039,.014)],up,skin if j!=1 else edge,9)
    # Squat neck with a collar. All actors use distinct facial silhouettes, not recoloured masks.
    ring('Chest',shade,[(0,1.387,0,.221,.155),(0,1.492,-.007,.161,.14)])
    if winter or spring:
        bulb(m,(0,1.659,.015),(.255,.233,.211),'Head',skin,16,6)
        bulb(m,(0,1.558,.17),(.162,.121,.145),'Head',CREAM,12,4)
        bulb(m,(0,1.605,.268),(.099,.071,.063),'Head',shade,11,4)
        for s in [-1,1]:
            bulb(m,(s*.197,1.827,-.02),(.094,.089,.068),'Head',skin,10,4)
            bulb(m,(s*.205,1.83,.024),(.052,.047,.028),'Head',shade,9,3)
            bulb(m,(s*.119,1.69,.194),(.059,.047,.028),'Head',shade,10,4)
            bulb(m,(s*.127,1.69,.218),(.024,.025,.014),'Head',jewel,8,3)
            sweep(m,[(s*.097,1.531,.238,.046),(s*.106,1.459,.246,.026),
                     (s*.095,1.426,.25,.008)],'Head',CREAM,8)
            if spring:
                for j in range(4):
                    x=.15+j*.035
                    sweep(m,[(s*x,1.686-j*.042,.053,.077),(s*(x+.058),1.672-j*.056,.061,.083),
                             (s*(x+.107),1.577-j*.059,.078,.010)],'Head',A(5,4+j),10)
                sweep(m,[(s*.133,1.782,-.044,.084),(s*.181,1.905,-.048,.071),
                         (s*.254,1.98,-.087,.044),(s*.299,1.981,-.127,.010)],'Head',GOLD,10)
                sweep(m,[(s*.129,1.58,.239,.022),(s*.214,1.528,.254,.032),
                         (s*.263,1.531,.222,.023),(s*.29,1.574,.195,.009)],'Head',GOLD,7)
            else:
                for j in range(3):
                    x=.157+.039*j
                    sweep(m,[(s*x,1.637-j*.021,.095,.075),(s*(x+.033),1.574-j*.015,.091,.066),
                             (s*(x+.016),1.454-j*.028,.09,.015)],'Head',CREAM,8)
        if spring:
            emblem(m,0,1.777,.204,.079,.085,'Head',GOLD)
            bulb(m,(0,1.779,.231),(.046,.05,.018),'Head',jewel,9,3)
    elif hallow:
        for j in range(9):
            a=2*math.pi*j/9
            bulb(m,(.14*math.cos(a),1.675,.12*math.sin(a)),(.148,.225,.13),'Head',A(5,3+j%3),11,5)
        sweep(m,[(0,1.858,0,.071),(.030,1.955,-.041,.061),(.123,1.983,-.083,.023)],'Head',A(3,10),8)
        for s in [-1,1]:
            m.plaque([(s*.031,1.684),(s*.204,1.751),(s*.172,1.633)],.229,.028,'Head',shade,.019)
            m.plaque([(s*.065,1.682),(s*.170,1.724),(s*.153,1.662)],.25,.021,'Head',jewel)
        m.plaque([(-.16,1.607),(-.046,1.57),(0,1.589),(.043,1.557),(.16,1.611),(.113,1.525),
                  (0,1.501),(-.126,1.526)],.226,.033,'Head',shade,.017)
    else:
        ring('Head',shade,[(0,1.444,0,.116,.131),(0,1.535,.015,.188,.179),
             (0,1.706,-.007,.20,.19),(0,1.796,-.035,.137,.124)])
        for s in [-1,1]:
            m.plaque([(s*.009,1.735),(s*.159,1.782),(s*.215,1.706),(s*.164,1.54),
                      (s*.066,1.464),(s*.012,1.56)],.136,.155,'Head',skin,.066)
            m.plaque([(s*.018,1.664),(s*.168,1.706),(s*.142,1.651),(s*.036,1.632)],.204,.031,'Head',jewel,.008)
        emblem(m,0,1.601,.202,.048,.133,'Head',edge)
        for s in [-1,1]:
            if moon or crown or obs:
                sweep(m,[(s*.124,1.733,-.041,.083),(s*.212,1.846,-.075,.077),
                         (s*.265,1.974,-.095,.047),(s*.227,2.050,-.103,.009)],'Head',metal if boss else A(7,7),9)
    if crown:
        for j in range(11):
            a=2*math.pi*j/11
            x=.214*math.cos(a);z=.173*math.sin(a)
            sweep(m,[(x,1.731,z,.047),(x*1.13,1.874,z*1.1,.054),
                     (x*1.2,2.006+.038*math.cos(3*a),z*1.23,.009)],'Head',metal,10)
        for s in [-1,1]:
            for i in range(6):
                y=.953+i*.07;x=.03+.026*i
                sweep(m,[(s*x,y,.225,.024),(s*(x+.097),y+.024,.222,.025),
                         (s*(x+.201),y+.094,.147,.014)],'Chest',metal,10)
            for j in range(3):
                x=s*(.306+j*.055)
                bulb(m,(x,1.398,.113),(.052,.073,.043),'UpperArm.'+('L' if s==1 else 'R'),jewel,12,4)
    if crown:
        # Cast miniature citadels on each pauldron echo the giant throne and keep.
        for side,sign in [('L',1),('R',-1)]:
            joint='UpperArm.'+side
            for k,(xx,zz,hi) in enumerate([(.32,-.12,1.65),(.406,-.108,1.624),(.373,-.042,1.694)]):
                x=sign*xx
                ring(joint,edge,[(x,1.396,zz,.067,.069),(x,1.429,zz,.078,.077),
                                 (x,hi-.103,zz,.055,.058),(x,hi-.086,zz,.070,.066)],10)
                ring(joint,metal,[(x,hi-.089,zz,.076,.074),(x,hi-.048,zz,.064,.06),
                                  (x,hi+.041,zz,.011,.010)],10)
                bulb(m,(x,hi-.109,zz+.055),(.024,.033,.016),joint,jewel,8,3)
            leg='LowerLeg.'+side
            xx=sign*.174
            emblem(m,xx,.339,.173,.062,.12,leg,metal)
            emblem(m,xx,.345,.194,.031,.071,leg,jewel)
    if obs:
        # Asymmetric black-glass fault fan, with little exposed magenta seams.
        for k in range(5):
            x=-.22+k*.103; h=.193+.117*math.sin(k*1.13)**2
            sweep(m,[(x,1.288,-.14,.068),(x*1.13,1.412,-.208,.105),
                     (x*1.47,1.45+h,-.24-h*.39,.010)],'Chest',A(7,9+k%3),6)
            sweep(m,[(x*.96,1.358,-.22,.023),(x*1.18,1.465,-.266,.031),
                     (x*1.27,1.505,-.273,.005)],'Chest',G(9),6)
        for s in [-1,1]:
            sweep(m,[(s*.062,1.17,.302,.016),(s*.144,1.127,.252,.026),
                     (s*.225,1.169,.22,.014)],'Chest',jewel,7)
    if moon:
        # Lunar champion bears a circular battle standard and crescent atop a lance.
        sweep(m,[(-.389,.38,.098,.035),(-.387,1.28,.096,.043),(-.387,1.67,.09,.04)],'Hand.R',metal,10)
        for s in [-1,1]:
            sweep(m,[(-.386,1.593,.093,.047),(-.386+s*.104,1.689,.09,.054),
                     (-.386+s*.131,1.786,.082,.045),(-.386+s*.086,1.857,.071,.011)],'Hand.R',SILVER,9)
    if hallow:
        sweep(m,[(-.39,.31,.095,.034),(-.39,.98,.093,.044),(-.38,1.61,.086,.042)],'Hand.R',EBONY,10)
        m.plaque([(-.38,1.573),(-.43,1.68),(-.582,1.688),(-.676,1.603),(-.726,1.426),
                  (-.611,1.548),(-.487,1.576)],.115,.057,'Hand.R',STEEL,.025)
    if not boss:
        m.group='Elite_Add'
        for s in [-1,1]:
            for j in range(2):
                x=.150+j*.082
                sweep(m,[(s*x,1.707,-.025,.072),(s*(x+.023),1.825,-.044,.064),
                         (s*(x+.047),1.955-j*.034,-.054,.009)],'Head',T,8)
    else:
        # Embroidered half-capes separate their metallic and cloth areas at mobile size.
        for s in [-1,1]:
            m.plaque([(s*.018,1.413),(s*.271,1.415),(s*.35,1.09),(s*.312,.575),
                      (s*.195,.68),(s*.096,.551)],-.145,.105,'Chest',T,.019)
            for j in range(3):
                x=s*(.072+.059*j)
                sweep(m,[(x,1.387,-.256,.020),(x*1.10,1.08,-.264,.026),
                         (x*1.26,.731-.033*j,-.262,.011)],'Chest',metal if j==0 else edge,8)
        ring('Hips',metal,[(0,.817,.007,.284,.205),(0,.861,.004,.28,.203)],n)
    scale=2.48 if crown else (1.67 if boss else (1.38 if obs else 1.30))
    scale_model(m,scale)
    bones=humanoid(scale);clips=gestures_v2(role)
    if crown or not boss:
        shoulder_width=1.14 if crown else 1.22
        for parts in m.parts.values():
            for i,(verts,faces,joint,color) in enumerate(parts):
                parts[i]=([(x*shoulder_width,y,z) for x,y,z in verts],faces,joint,color)
        bones=[(n,par,(x*shoulder_width,y,z)) for n,par,(x,y,z) in bones]
    if not boss:
        # Stone bodies have fused neck and spine; sixteen rigid rock joints instead of a human skin.
        keep=[b for b in bones if b[0] not in ('Spine','Neck')]
        bones=[(n,{'Spine':'Hips','Neck':'Chest'}.get(par,par),p) for n,par,p in keep]
        for _,tracks in clips.values():
            for key in list(tracks):
                if key[0] in ('Neck','Spine'):del tracks[key]
        clips['Hit'][1][('Chest','rotation')]=[__import__('rig_humanoid_h').quat(x,0,0) for x in (0,-16,-8,0)]
    elif moon or hallow:
        clips['Death'][1][('Hand.R','rotation')]=[__import__('rig_humanoid_h').quat(x,0,0) for x in (0,4,8,7,8,8)]
    return m,bones,clips,tint
