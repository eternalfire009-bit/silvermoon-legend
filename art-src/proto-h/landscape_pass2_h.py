"""Hand-placed canopy shapes, geological profiles and prospecting sites. Dimensions in metres."""
from math import sin, cos, pi, tau
from world_mesh_h import Part, Model, STONE, WOOD, BARK, SHALE, CHALK, IRON, GOLD, DARK

LEAF='Leaf'
def canopy(p,x,y,z,rx,ry,h,shade,seed,low=False):
    if low:
        p.lathe(x,y,[(z,rx*.78,ry*.76),(z+h*.50,rx,ry),(z+h,rx*.36,ry*.42)],(3,shade,LEAF),4,.31*seed)
    else:p.blob(x,y,z,rx,ry,h,(3,shade,LEAF),7,(.10,-.03),.17,seed)


def oaktree(p,kind,low):
    if kind=='tree_oak_a':
        p.lathe(0,0,[(0,.48,.40),(.37,.31,.28),(1.65,.27,.26,.12,0),(2.95,.14,.14,.23,.05)],BARK,4 if low else 7)
        clusters=[(-.79,.10,2.25,.95,.86,1.27,8),(.76,.17,2.59,1.03,.90,1.28,6),(.12,-.52,2.30,.90,.85,1.20,7),(-.18,.03,3.21,.99,.96,1.38,5)]
    else:
        # Pollarded double-trunk oak with two high shoulders and an open heart.
        for s in (-1,1):
            p.lathe(s*.21,0,[(0,.39,.35),(.55,.33,.27),(2.1,.25,.22,s*.41,.04),(3.74,.14,.15,s*.86,.11)],(1,9 if s<0 else 11),4 if low else 7)
        clusters=[(-1.26,.04,3.43,1.02,1.0,1.46,7),(1.37,.19,3.86,1.02,.91,1.62,5),(.37,.30,4.56,.99,.90,1.28,6),(-.75,-.59,3.34,.78,.75,1.07,8)]
    for i,(x,y,z,w,d,h,c) in enumerate(clusters):
        if low and ((i==2 and kind.endswith('a')) or (i==3 and kind.endswith('b'))):continue
        if not low:p.beam((x*.19,0,z*.49),(x,y,z+h*.27),.16,BARK,5,tip=.09)
        canopy(p,x,y,z,w,d,h,c,i+4,low)
    if not low:
        for i in range(5):
            a=i*tau/5+.21;p.beam((cos(a)*.70,sin(a)*.62,.10),(cos(a)*.18,sin(a)*.15,.61),.12,(1,9),4,tip=.15)


def faces(p,kind,low):
    if kind=='rock_a':
        if low:p.lathe(0,0,[(0,.84,.65),(.60,.85,.69),(1.03,.40,.46)],STONE,5)
        else:
            p.blob(-.09,0,0,.92,.73,1.03,(2,7),8,(.13,-.07),.14,6)
            for i,(x,y,w,h) in enumerate(((.55,.23,.28,.36),(-.51,-.24,.23,.28),(.40,-.41,.20,.20))):p.blob(x,y,.02,w,w*.71,h,(2,9),5,seed=5+i)
    elif kind=='rock_b':
        for i,(x,y,h,w) in enumerate(((-.34,.06,1.40,.48),(.18,.24,1.06,.39),(.47,-.22,.69,.34))):
            if low and i==2:continue
            p.lathe(x,y,[(0,w,w*.82),(h*.73,w*.88,w*.68),(h,w*.65,w*.53,.09,.04)],(8,8+i),3 if low else 6,.14+i*.44)
        if not low:
            for x,y,h in ((-.56,-.08,.80),(.29,.37,.68)):
                p.beam((x,y,.15),(x+.07,y,h),.055,(2,5),4)
    elif kind=='rock_d':
        for i,(x,y,z,w,d,h) in enumerate(((-.13,0,0,.94,.64,.26),(.10,.06,.23,.82,.53,.24),(-.17,-.04,.45,.72,.48,.28))):
            if low:p.lathe(x,y,[(z,w,d),(z+h,w*.86,d*.92)],(2,8-i),4)
            else:p.lathe(x,y,[(z,w*.87,d*.87),(z+.045,w,d),(z+h*.73,w*.98,d),(z+h,w*.82,d*.90)],(2,8-i),7,.20+i*.11)
    else:
        # Wind-cut desert mushroom, the cap overhangs a narrow pedestal.
        rows=[(0,.56,.48),(.18,.48,.39),(.66,.29,.26),(.79,.44,.40),(.87,1.02,.69),(1.12,.89,.59),(1.24,.56,.41)]
        if low:rows=[rows[j] for j in (0,2,4,6)]
        p.lathe(0,0,rows,(4,9),4 if low else 8,.20,pattern=lambda j,i:(4,max(0,9+(j%2)-(i%3))))
        if not low:
            p.blob(.55,-.20,.01,.24,.22,.22,(4,8),5,seed=5)
            p.blob(-.57,.22,.01,.31,.24,.30,(4,6),5,seed=7)


def needle(p,x,y,z,h,w,dx,dy,col,low=False):
    rs=[(z,w*.65,w*.53),(z+.23*h,w,w*.68,.11*dx,.11*dy),(z+.76*h,w*.72,w*.54,.63*dx,.63*dy),(z+h,.022,.019,dx,dy)]
    if low:rs=[rs[0],rs[2],rs[3]]
    p.lathe(x,y,rs,col,3 if low else 6,.38)


def shards(p,kind,low):
    if kind=='spire_a':
        # A single tapering natural obelisk, its split foot framed in pale crystal.
        needle(p,-.08,0,0,3.95,.63,.20,.11,(12,6),low)
        if not low:
            for x,y,h in ((-.49,-.04,1.35),(.38,.20,1.05)):needle(p,x,y,0,h,.22,x*.34,-.10,(8,7))
    elif kind=='spire_b':
        # Two leaning prongs rise from a fractured saddle with a clear opening.
        for s,h in ((-1,4.64),(1,3.47)):
            needle(p,s*.28,0,0,h,.47,s*.54,.035,(12,5+s),low)
        if not low:p.blob(.02,.04,0,.69,.52,.82,(7,12),6,seed=3)
    elif kind=='crystal_deco':
        for j,(x,y,h,w,dx,dy) in enumerate(((0,.02,1.77,.31,.08,.05),(-.32,-.05,1.02,.24,-.20,0),(.31,.05,1.14,.22,.24,.03),(.10,-.30,.65,.17,.07,-.20),(-.10,.26,.86,.18,-.15,.21))):
            if low and j>=2:continue
            needle(p,x,y,0,h,w,dx,dy,(11,6+j%3),low)
        if not low:p.blob(0,0,0,.59,.45,.22,(6,10),6,seed=10)
    else:
        # A single hooked blade of black glass and an offset violet fracture.
        p.lathe(-.05,0,[(0,.39,.26),(.35,.47,.26),(.92,.28,.15,.17,0),(1.61,.17,.10,.23,.03),(2.03,.014,.019,-.09,.03)],(7,14),4 if low else 7,.13)
        if not low:
            p.panel(-.03,-.16,.53,[(0,0),(.20,.17),(.16,.38),(.25,.64),(.09,.45),(.12,.23)],.04,(11,10))
            p.blob(.18,.06,0,.31,.31,.31,(7,11),5,seed=7)


def pine(p,x,y,s,low,colour):
    p.lathe(x,y,[(0,.17*s),(1.70*s,.115*s)],BARK,3 if low else 6)
    for j in ([0,2] if low else (0,1,2)):
        z=(.61+j*.46)*s;w=(.72-j*.11)*s
        p.lathe(x,y,[(z,w*.90,w*.80),(z+.11*s,w,w*.88),(z+(1.00-.07*j)*s,.035*s,.04*s)],(3,colour-j,LEAF),4 if low else 7,j*.18)


def fieldtree(p,x,y,s,low,colour,seed):
    p.beam((x,y,0),(x+s*.095,y,1.17*s),.18*s,(1,8),4 if low else 6,tip=.12*s)
    canopy(p,x,y,1.01*s,.83*s,.66*s,.86*s,colour,seed,low)
    if not low:canopy(p,x+.16*s,y+.08*s,1.52*s,.59*s,.60*s,.65*s,colour-2,seed+3)


def forest(p,k,low):
    layouts=[
        [(-1.9,.5,.91,0),(-1.2,1.8,1.06,0),(.1,1.4,1.28,1),(1.55,1.47,1.05,0),(1.65,-.12,1.05,1),(.36,-1.66,.91,0),(-1.39,-1.50,1.02,0)],
        [(-1.78,-.96,1.11,1),(-1.68,.76,1.16,1),(-.19,1.55,.98,1),(1.71,1.42,.88,0),(1.67,-.50,1.20,1),(.30,-1.47,1.10,0)],
        [(-1.65,-1.48,.88,0),(-1.81,.33,1.08,0),(-.98,1.65,1.10,1),(.94,1.75,.97,0),(1.63,.13,1.05,1),(.99,-1.52,1.13,0),(.11,-.05,1.24,0)]]
    for i,(x,y,s,conifer) in enumerate(layouts[k]):
        if low and i%3==1:continue
        if conifer:pine(p,x,y,s,low,9+k%2)
        else:fieldtree(p,x,y,s,low,7+i%3,3+i)
    for i,(x,y) in enumerate(((.02,-2.10),(-.55,-.7))):
        if not low:p.lathe(x,y,[(0,.30),(.12,.24),(.37,.20)],(1,9),7,cap=(1,4))


def quarry(p,k,low):
    for i,(x,y,w,d,h) in enumerate(((-1.38,.65,.90,.95,1.12),(-.18,1.10,1.12,.88,1.57),(1.22,.78,1.07,1.,1.33),(1.59,-.46,.65,.75,.80))):
        x=(-x if k else x);h*=1+.22*((i+k)%2)
        levels=[(0,w,d),(h*.54,w*.97,d*.86),(h,w*.66,d*.62,(-1)**i*.12,.19)]
        p.lathe(x,y,levels,(2,4+i),4 if low else 7,.18*i)
        if not low:
            for j in (-1,1):p.block(x+j*.34,y-d*.64,h*.36,.10,.20,.25,(2,10))
    for i,(x,y,size) in enumerate(((-1.08,-.80,.84),(-.19,-1.42,.67),(.72,-.80,.73),(1.28,-1.46,.40))):
        if low and i>1:continue
        p.block((-x if k else x),y,0,size,size*.72,.24+.07*(i%2),(2,5+i),0 if low else .105)
        if not low:p.block((-x if k else x)+.05,y+.03,.24+.07*(i%2),size*.76,size*.64,.14,(2,4),.035)


def goldmine(p,k,low):
    for i,(x,y,w,d,h) in enumerate(((-1.43,.66,.95,1.29,1.30),(.02,.98,1.42,1.04,2.32),(1.37,.51,.96,1.17,1.55))):
        if k:x=-x;h*=1+.16*(i==0)
        if low:p.lathe(x,y,[(0,w,d),(h*.55,w*.92,d*.88),(h,w*.53,d*.55)],SHALE,4)
        else:p.blob(x,y,0,w,d,h,(2,9+i),8,(.15,.15),.13,3+i)
    x=.41 if k else -.44;y=-.49
    p.panel(x,y,.015,[(-.62,0),(.63,0),(.56,.89),(.36,1.22),(-.39,1.22),(-.60,.91)],.49,(1,14))
    for s in (-1,1):p.beam((x+s*.64,y-.09,.06),(x+s*.53,y-.05,1.27),.145,BARK,4)
    p.block(x,y-.07,1.18,1.54,.37,.22,WOOD)
    if not low:
        for i in (-1,1):
            p.beam((x+i*.27,-1.95,.04),(x+i*.27,-.45,.09),.044,IRON,4)
            px=1.12*i
            p.beam((px,-.13,.47),(px+.31,-.02,.80),.077,(11,1),5)
            p.beam((px+.31,-.02,.80),(px+.18,.02,1.0),.056,(11,2),5)
        for j in range(5):p.block(x,-1.80+j*.26,.015,.80,.103,.052,WOOD)


def farmland(p,k,low):
    p.block(0,0,0,5.8,5.6,.12,(1,7),.33)
    count=3 if low else 7
    for i in range(count):
        at=-2.21+4.42*i/(count-1);z=.12;ang=-1 if k==1 else 1
        if k==2:
            p.block(0,at,z,4.98,.38 if not low else .56,.11,(1,9+i%2),0 if low else .095)
        elif not low:
            p.lathe(at,0,[(z,.22,2.42),(z+.09,.18,2.45),(z+.14,.08,2.32)],(1,8+i%3),6,pi/6)
        else:p.block(at,0,z,.42,4.70,.13,(1,9))
        if not low:
            for j in (-1,0,1):
                x,y=(j*1.30,at) if k==2 else (at,j*1.27+.21*(i%2))
                p.face([(x-.11,y-.07,.24),(x-.18,y+.045,.42),(x+.03,y,.25)],(3,6))
                p.face([(x,y,.25),(x+.16,y+.07,.45),(x+.08,y-.08,.25)],(3,8))
    for i in range(1 if low else 4):
        x=(-1)**i*(2.08+.16*(i%2));y=(-1)**(i//2)*2.15
        if low:p.block(x,y,.11,.32,.27,.15,(2,6))
        else:p.blob(x,y,.09,.21,.18,.16+.02*k,(2,6+i%2),5,seed=i+3)


def field_layout(p,k):
    if k!=1:return
    for j,(vertices,swatch) in enumerate(p.faces):
        if min(v[2] for v in vertices)<.115:continue
        p.faces[j]=(tuple((.92*x-.17*y,.17*x+.92*y,z) for x,y,z in vertices),swatch)


def marker(p,r):
    for x in (-r,r):
        for y in (-r,r):
            p.beam((x,y,0),(x,y,.62),.042,WOOD,3)
            s=1 if x<0 else -1
            p.face([(x,y,.59),(x+s*.25,y+.030,.52),(x,y,.40)],(12,4))
            p.face([(x,y,.40),(x+s*.25,y+.030,.52),(x,y,.59)],(12,4))

RESOURCE={'forest':forest,'quarry':quarry,'goldmine':goldmine,'farmland':farmland}
def build(aid):
    m=Model(aid,'props')
    for low in (False,True):
        p=m.part('LOD1' if low else 'Body')
        if aid=='mushroom_cluster':
            from flora_h import fungi
            fungi(p,low)
        elif aid.startswith('node_'):
            _,kind,letter=aid.split('_');RESOURCE[kind](p,ord(letter)-97,low)
            if kind=='farmland':field_layout(p,ord(letter)-97)
        elif aid.startswith('tree_'):oaktree(p,aid,low)
        elif aid.startswith('rock_'):faces(p,aid,low)
        else:shards(p,aid,low)
    if aid.startswith('node_'):marker(m.part('Marker'),2.81 if kind in ('forest','farmland') else 2.36)
    return m.save()
