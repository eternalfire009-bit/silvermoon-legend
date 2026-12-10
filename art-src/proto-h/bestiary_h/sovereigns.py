"""Winter bear, paper-dance Nian, lantern harvest sovereign and the silver court."""
from creature_shapes import *

def winter_nian(spring):
    C=Clay(); fur=A(5,7) if spring else A(8,1); shade=A(5,11) if spring else A(8,5)
    mane=GOLD if spring else A(6,2); mark=G(2) if spring else G(6)
    bones=[('Root',None,(0,0,0)),('Hips','Root',(0,.96,-.46)),('Spine','Hips',(0,1.08,-.10)),('Chest','Spine',(0,1.20,.42)),('Neck','Chest',(0,1.33,.67)),('Head','Neck',(0,1.45,.84))]
    C.oval('Hips',(0,1.07,-.45),(.62,.56,.65),fur,22,9)
    C.oval('Chest',(0,1.22,.25),(.73,.64,.72),fur,22,9)
    C.oval('Neck',(0,1.48,.53),(.62,.56,.50),shade,18,7)
    C.oval('Head',(0,1.52,.89),(.54,.46,.48),fur,22,9)
    C.oval('Head',(0,1.37,1.24),(.39,.25,.38),IV if not spring else GOLD,18,6)
    C.oval('Head',(0,1.45,1.51),(.233,.129,.132),DARK,16,5)
    C.oval('Head',(0,1.225,1.26),(.25,.095,.24),shade,14,5)
    for sign,side in [(1,'L'),(-1,'R')]:
        x=.43*sign
        limb(C,bones,side,True,x,(x,1.19,.43),(sign*.49,.67,.49),(sign*.50,.15,.59),1.19,fur,shade,3)
        limb(C,bones,side,False,x,(x,1.03,-.61),(sign*.465,.62,-.88),(sign*.48,.15,-.64),1.10,fur,shade,3)
        C.oval('Head',(sign*.38,1.86,.74),(.144,.167,.09),shade,13,6)
        C.oval('Head',(sign*.38,1.89,.808),(.089,.11,.032),mane,11,4)
        C.eye('Head',sign*.287,1.62,1.258,.092,.074,mark,True)
        C.stake('Head',(sign*.224,1.34,1.485),(sign*.258,1.125,1.456),.065,.010,BONE,9)
        # A collar that follows the silhouette, with chunky wedges instead of scattered "fur" noise.
        for j in range(7):
            y=1.72-j*.062; xx=.415+.06*sin(j*pi/6);zz=.986-j*.070
            C.line('Neck',[(sign*xx,y,zz,.146),(sign*(xx+.10),y-.07,zz-.025,.149),(sign*(xx+.145),y-.21,zz-.08,.015)],mane if j%3==0 else fur,10)
        for j in range(3):
            xx=.34+j*.098;C.oval('UpperArm.'+side,(sign*xx,1.52-j*.048,.375),(.13,.21,.17),fur if j%2 else mane,12,4)
    if spring:
        # The Nian is a dancing temple lion: raised gilded brows, scroll ears and visible fangs.
        C.plate('Head',[(-.085,1.79),(0,1.921),(.085,1.79),(0,1.70)],1.266,.035,GOLD,.025)
        C.oval('Head',(0,1.793,1.286),(.04,.058,.023),G(3),10,4)
        for s in (-1,1):
            C.line('Head',[(s*.135,1.705,1.275,.047),(s*.257,1.77,1.295,.065),(s*.366,1.763,1.215,.057),(s*.415,1.694,1.163,.034)],GOLD,10)
            C.oval('Head',(s*.435,1.788,.895),(.156,.148,.081),A(5,11),12,5)
            C.ring('Head',(s*.43,1.794,.961),.100,.10,.027,GOLD,15)
            C.line('Head',[(s*.238,1.375,1.472,.085),(s*.26,1.241,1.535,.070),(s*.224,1.11,1.542,.01)],IV,10)
            for j in range(5):
                z=.85-j*.14;x=.36+.07*sin(j*pi/4);y=1.78-j*.024
                C.line('Neck',[(s*x,y,z,.125),(s*(x+.12),y+.099,z-.05,.124),(s*(x+.23),y+.13,z-.07,.067),(s*(x+.27),y+.094,z-.06,.015)],FIRE if j%2 else A(5,11),10)
            for j in range(3):
                C.line('Head',[(s*(.22+j*.09),1.72,.73,.10),(s*(.28+j*.115),1.97,.65,.11),(s*(.37+j*.13),2.075+j*.025,.53,.065),(s*(.34+j*.14),2.19+j*.025,.49,.009)],GOLD if j%2==0 else FIRE,10)
            C.line('Head',[(s*.28,1.33,1.42,.039),(s*.49,1.28,1.49,.045),(s*.62,1.36,1.46,.032),(s*.67,1.46,1.38,.009)],GOLD,9)
        for k in range(4):
            z=-.6+k*.29
            C.oval('Chest' if k>1 else 'Hips',(0,1.66+(k>1)*.14,z),(.42,.15,.212),GOLD if k%2 else FIRE,18,5)
        addj(bones,'Tail','Hips',(0,1.24,-.85))
        C.line('Tail',[(0,1.24,-.83,.20),(.02,1.43,-1.18,.14),(.14,1.60,-1.32,.18),(.22,1.69,-1.35,.08)],FIRE,12)
        C.ring('Head',(0,1.78,1.235),.099,.112,.031,GOLD,14)
    else:
        addj(bones,'Tail','Hips',(0,1.20,-.9))
        C.oval('Tail',(0,1.15,-1.036),(.13,.125,.15),fur,12,4)
        # Glacial saddleguard and blue crystal insignia embedded in her shoulder, not a human breastplate.
        for s in (-1,1):
            for j in range(4):
                xx=s*(.28+j*.080);y=1.69-j*.052
                C.line('Chest',[(xx,y,.08,.114),(xx+s*.04,y+.13,.052,.09),(xx+s*.095,y+.30-j*.02,.01,.014)],mark if j==0 else mane,8)
        for j in range(5):
            C.line('Spine',[(0,1.53,-.56+j*.15,.068),(0,1.65,-.59+j*.15,.084),(.02,1.75,-.62+j*.15,.01)],mane,8)
    return C.m,bones

def harvest():
    C=Clay(); b=biped_bones()
    # Enormous ribbed lantern on stilt-like roots, with root feet and hooked branch fingers.
    for s,side in [(1,'L'),(-1,'R')]:
        leg='UpperLeg.'+side; shin='LowerLeg.'+side; foot='Foot.'+side
        C.line(leg,[(s*.145,.82,0,.114),(s*.225,.60,-.014,.093),(s*.166,.445,.012,.075)],OAK,12)
        C.line(shin,[(s*.166,.445,.012,.080),(s*.117,.30,.003,.10),(s*.183,.111,.040,.07)],A(3,13),12)
        for j in range(3):
            x=s*(.13+j*.048);C.line(foot,[(s*.185,.13,.03,.074),(x,.063,.11,.067),(x+.028*s,.029,.225+j*.018,.023)],OAK,9)
        arm='UpperArm.'+side;lo='LowerArm.'+side;hand='Hand.'+side
        C.line(arm,[(s*.27,1.38,0,.12),(s*.44,1.31,-.015,.11),(s*.463,1.12,0,.076)],OAK,12)
        C.line(lo,[(s*.43,1.15,0,.085),(s*.54,1.025,.045,.085),(s*.50,.91,.10,.067)],A(3,11),10)
        for j in range(4):
            x=s*(.43+j*.055);C.line(hand,[(s*.5,.93,.085,.051),(x,.865,.131,.045),(x+s*.018,.783,.174,.032),(x,.765,.213,.010)],OAK,8)
        # Leaves at shoulders and waist telegraph the branch joints.
        for bname,y,xx in [('UpperArm.'+side,1.36,.3),('Hips',.87,.18)]:
            for j in range(4):
                x=s*(xx+.023*j);z=.05-j*.059
                C.line(bname,[(x,y,z,.07),(x+s*.12,y+.065+j*.016,z-.035,.087),(x+s*.22,y+.024,z-.065,.009)],A(3,5+j),9)
    for name,y,r in [('Chest',1.29,.34),('Head',1.805,.46)]:
        for j in range(11):
            a=2*pi*j/11
            C.oval(name,(r*.52*cos(a),y,r*.44*sin(a)),(r*.60,r*.81,r*.61),A(5,4+j%3),16,6)
    C.line('Head',[(0,2.095,-.03,.098),(.015,2.23,-.06,.072),(.135,2.33,-.12,.043),(.175,2.3,-.17,.015)],A(3,12),11)
    for s in (-1,1):
        eye=[(s*.055,1.86),(s*.327,1.999),(s*.261,1.823),(s*.139,1.80)]
        C.plate('Head',eye,.408,.045,DARK,.025)
        C.plate('Head',[(s*.105,1.86),(s*.286,1.946),(s*.235,1.849)],.441,.022,G(1),.01)
    C.plate('Head',[(-.31,1.774),(-.19,1.712),(-.10,1.755),(.018,1.691),(.09,1.745),(.195,1.71),(.31,1.785),(.235,1.647),(.003,1.607),(-.20,1.635)],.397,.064,INK,.044)
    for x in (-.145,0,.145): C.stake('Head',(x,1.726-.04*(x==0),.428),(x+.01,1.664-.04*(x==0),.432),.031,.007,G(1),7)
    for j in range(6):
        x=(j-2.5)*.07
        C.line('Chest',[(x,1.113,.22,.027),(x*1.40,1.01,.243,.043),(x*1.60,.893,.205,.017)],A(3,6+j%4),8)
    # Carved black gash and amber interior stand proud of the forward pumpkin lobe.
    C.plate('Head',[(-.318,1.789),(-.233,1.737),(-.146,1.746),(-.093,1.70),(-.023,1.72),(.061,1.688),(.154,1.744),(.230,1.738),(.312,1.794),(.227,1.638),(.087,1.592),(-.10,1.60),(-.219,1.652)],.497,.025,DARK,.015)
    for x,h in [(-.19,.054),(-.048,.084),(.095,.055),(.20,.034)]:
        y=1.71+.06*abs(x)/.2
        C.plate('Head',[(x-.034,y),(x+.036,y-.01),(x+.006,y-h)],.519,.018,G(1),.005)
    for sign in (-1,1):
        C.plate('Head',[(sign*.052,1.868),(sign*.278,1.992),(sign*.257,1.847),(sign*.13,1.817)],.464,.032,DARK,.012)
        C.plate('Head',[(sign*.10,1.868),(sign*.255,1.948),(sign*.223,1.867),(sign*.147,1.847)],.486,.015,G(1),.005)
    C.line('Chest',[(-.16,1.44,-.05,.095),(-.34,1.53,-.10,.077),(-.44,1.68,-.11,.053),(-.425,1.77,-.07,.029)],MOSS,9)
    return C.m,b

def remodel(m,bones,id):
    # Measured anatomical remapping, applied to the keyed pivots as well as to the skin.
    def warp(x,y,z,j):
        h=y/(5.13 if id.endswith('colossus') else 3.40 if id.startswith('boss') else 2.58)
        sign=1 if x>=0 else -1
        if id.endswith('colossus'):
            arm='Arm' in j or 'Hand' in j
            return (x*(1.45 if arm else 1+.28*max(0,min(1,h))),y*(.74 if h<.38 else 1) if not arm else y-.63*(1.6-h),z*(1.25 if arm else 1.10))
        if id.endswith('obsidian'):
            return (x*(1.36 if 'Arm' in j or 'Hand' in j else .90)+.11*h,y,z*(1.40 if 'Arm' in j else .84)+.36*h*h)
        if id.endswith('golem'):
            return (x*(1.55 if 'Arm' in j or 'Hand' in j else 1.30),y*(.85 if h<.38 else .97),z*1.28)
        if id.endswith('moon'): return (x*(.88 if 'Leg' not in j else .93),y*1.10,z*.90)
        return (x,y,z)
    for name,parts in m.parts.items():
        for i,(v,f,j,c) in enumerate(parts):parts[i]=([warp(*p,j) for p in v],f,j,c)
    return [(j,par,warp(*p,j)) for j,par,p in bones]
