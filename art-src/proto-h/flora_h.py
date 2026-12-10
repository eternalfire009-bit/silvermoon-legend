"""Botanical silhouettes for the seven biomes. All dimensions are metres."""
from math import sin, cos, tau, pi
from world_mesh_h import BARK, WOOD, STONE, CHALK
LEAF=(3,7,'Leaf')
LIGHT=(3,4,'Leaf')
DRY=(4,9,'Leaf')


def pos(angle,r,z):
    return (cos(angle)*r,sin(angle)*r,z)


def foliage(p,x,y,z,rx,ry,h,col,seed,sides=7):
    p.blob(x,y,z,rx,ry,h,col,sides,(.13*rx,-.06*ry),.18,seed)


def roots(p,r,h,n=5):
    for i in range(n):
        a=tau*i/n+.31
        p.beam(pos(a,r,.13),pos(a,r*.18,h),r*.12,BARK,4,tip=r*.17)


def oak(p,big,lod):
    h=5.83 if big else 4.58
    width=1.63 if big else 1.28
    p.lathe(0,0,[(0,.43, .35),(.43,.32,.30),(1.89,.25,.24,.10,.02),(h*.65,.19,.18,.24,.09)],(1,10),4 if lod else 7)
    if not lod:roots(p,.88,.51)
    clusters=[(-.68,.17,.48,.84),(.69,.23,.51,.79),(.12,-.66,.52,.76),(.08,.06,.68,1.0)]
    if big:clusters=[(-.90,.12,.48,.84),(.90,.35,.54,.84),(.39,-.64,.50,.86),(-.10,-.10,.71,.95)]
    for i,(x,y,z,s) in enumerate(clusters):
        if lod and i==2:continue
        if not lod:
            p.beam((.10,.03,h*.32),(x*.99,y*.99,h*(z+.11)),.15,BARK,5,tip=.095)
        if lod:
            p.lathe(x,y,[(z*h,width*s*.57),((z+.13)*h,width*s),((z+.28)*h,width*s*.44)],(3,7-i%2,'Leaf'),4,angle=i*.37)
        else:
            foliage(p,x,y,z*h,width*s,width*s*.90,(1-z)*h if i==3 else h*.29,(3,8-i,'Leaf'),i+2)


def conifer(p,tall,lod):
    h=5.55 if tall else 4.06
    w=1.12 if tall else 1.28
    p.lathe(0,0,[(0,.24),(.32,.20),(h*.72,.12)],(1,9),4 if lod else 7)
    if not lod:roots(p,.56,.29,4)
    layers=((.27,1),(.53,.76),(.78,.42)) if tall else ((.28,1),(.46,.85),(.63,.64),(.79,.39))
    for j,(fr,r) in enumerate(layers):
        if lod and j==1:continue
        n=5 if lod else 12
        rings=[]
        for k,(z,s) in enumerate(((fr,.70),(fr+.025,1),(min(.99,fr+(.23 if tall else .18)),.57),(min(1,fr+(.32 if tall else .25)),.03))):
            ring=[]
            for i in range(n):
                a=tau*i/n+j*.63
                length=w*r*s*(1 if lod or i%2==0 else .70)
                notch=0 if lod or k>=2 else (-.05*h if i%2==0 else .018*h)
                ring.append((length*cos(a),length*sin(a),z*h+notch))
            rings.append(ring)
        basecol=(3,10-j,'Leaf')
        p.loft(rings,basecol,pattern=lambda band,i:(3,max(0,basecol[1]-(1 if band==2 else 0)+(i%3==1)), 'Leaf'))


def birch(p,lod):
    pale=(0,2)
    for n,(x,y,h) in enumerate(((-.12,.05,4.47),(.33,-.16,3.66))):
        p.lathe(x,y,[(0,.19 if n==0 else .15),(h*.41,.14),(h*.73,.09,.09,.13,.04)],pale,4 if lod else 6)
        if not lod:
            for j in range(4):
                z=.46+j*.51
                p.panel(x+.025*sin(j),y-.133,z,[(-.113,0),(.085,.035),(.07,.11),(-.04,.075)],.03,(1,12))
        for j,(dx,dy,f) in enumerate(((-.43,.18,.55),(.39,-.13,.60),(.10,.04,.75))):
            if lod and j!=2:continue
            if not lod:p.beam((x,y,h*.37),(x+dx,y+dy,h*(f+.08)),.085,pale,4,tip=.046)
            if lod:p.lathe(x+dx,y+dy,[(h*.49,.55),(h*.72,.77),(h,.22)],(3,5,'Leaf'),5)
            else:foliage(p,x+dx,y+dy,h*f,.6,.47,(1-f)*h if j==2 else .83,(3,5+j%2,'Leaf'),n*6+j,5)


def deadwood(p,split,lod):
    h=3.92 if split else 3.56
    roots(p,.69,.48,1 if lod else 5)
    route=[(0,0,0),(.08,.04,h*.41),(-.16,.1,h*.69),(-.42,.16,h*.87),(-.26,.16,h)]
    for i,(a,b) in enumerate(zip(route,route[1:])):
        p.beam(a,b,[.34,.24,.17,.11][i],BARK,3 if lod else 7,tip=[.24,.17,.11,.04][i])
    for j in range(2 if lod else (7 if split else 5)):
        a=j*2.48+(.14 if split else .78)
        z=h*(.35+.070*(j%5))
        r=1.22-(j%3)*.12
        elbow=pos(a,r*.69,z+.31)
        tip=pos(a+.23,r,z+.83+.17*(j%2))
        p.beam((.02,.06,z),elbow,.145,(1,10),4 if lod else 5,tip=.10)
        p.beam(elbow,tip,.10,(1,8),4 if lod else 5,tip=.028)
        if not lod and j%2==0:
            p.beam(elbow,pos(a-.26,r*.87,z+.69),.072,WOOD,4,tip=.019)


def palm_leaf(p,x,y,z,a,length,width,drop,low):
    ribs=[]
    for t,w in ((0,.05),(.27,.74),(.54,1),(.80,.63),(1,.03)):
        r=t*length;zz=z+sin(t*pi)*.28-drop*t*t
        ribs.append([(x+r*cos(a)-s*w*width*sin(a),y+r*sin(a)+s*w*width*cos(a),zz+(.066 if s==0 else 0)) for s in (-1,0,1)])
    for k,(one,two) in enumerate(zip(ribs,ribs[1:])):
        for j in (0,1):
            pts=[one[j],two[j],two[j+1],one[j+1]]
            c=(3,5+k%2+j,'Leaf')
            p.face(pts,c)
            # Two-sided modelled lamina. Avoid duplicate intersecting reverse faces.
    lower=[(v[0],v[1],v[2]-.028) for rib in ribs for v in (rib[0],rib[2])]
    for i in range(4):p.face([lower[2*i+1],lower[2*i+3],lower[2*i+2],lower[2*i]],(3,9,'Leaf'))


def palm(p,lod):
    p.lathe(0,0,[(0,.30),(.67,.23,.20,.04,0),(1.86,.21,.18,.30,.03),(3.1,.16,.15,.46,.08),(4.06,.22,.21,.38,.12)],(1,6),4 if lod else 8)
    if not lod:
        for j in range(5):
            z=.46+j*.62
            x=.43*sin(z/4.0*pi*.64)
            p.lathe(x,.04,[(z,.23-j*.011),(z+.093,.22-j*.011)],(1,10),7)
    n=4 if lod else 9
    for i in range(n):
        a=i*tau/n+.3;length=1.50+.20*cos(i*1.2)
        if lod:
            p.face([(.38,.12,4.07),(.38+cos(a)*.73-sin(a)*.26,.12+sin(a)*.73+cos(a)*.26,4.22),(.38+length*cos(a),.12+length*sin(a),3.60),(.38+cos(a)*.73+sin(a)*.26,.12+sin(a)*.73-cos(a)*.26,4.22)],LEAF)
        else:palm_leaf(p,.38,.12,4.07,a,length,.36,.45+.34*(i%2),False)
    if not lod:
        for i in range(3):
            a=i*tau/3
            p.lathe(.38+.22*cos(a),.12+.22*sin(a),[(3.76,.12),(3.96,.20),(4.12,.10)],(1,10),6)


def cactus(p,barrel,lod):
    if barrel:
        for j,(x,y,r,h) in enumerate(((-.29,.07,.31,.57),(.15,.07,.43,.76),(.32,-.33,.23,.44))):
            n=4 if lod else 9
            p.lathe(x,y,[(0,r*.6),(h*.32,r),(h*.70,r*.95),(h,r*.42)],(3,8),n,angle=.25,
                    pattern=lambda band,i:(3,6+2*(i%2)))
            if not lod:
                p.lathe(x,y,[(h-.02,.07),(h+.06,.115),(h+.13,.04)],(5,5+j),5)
    else:
        p.lathe(0,0,[(0,.25),(.35,.30),(1.78,.27),(2.06,.17),(2.13,.05)],(3,9),3 if lod else 9,
                pattern=lambda j,i:(3,6+2*(i%2)))
        for side,z in ((-1,.76),(1,1.13)):
            elbow=(side*.40,0,z+.11);end=(side*.40,0,z+.58)
            p.beam((0,0,z),elbow,.165,(3,8),3 if lod else 7)
            p.beam(elbow,end,.145,(3,7),3 if lod else 7,tip=.108)
            if not lod:p.lathe(side*.40,0,[(z+.56,.108),(z+.64,.039)],(3,6),6)
        if not lod:
            for j in range(4):
                p.beam((-.04,-.27,.33+j*.38),(-.08,-.31,.43+j*.38),.038,(4,3),3,tip=.012)


def bush(p,bloom,lod):
    for j,(x,y,z,r,h) in enumerate(((-.42,.02,0,.43,.73),(.36,.0,0,.46,.83),(.01,.16,.07,.50,.97))):
        if lod:
            p.lathe(x,y,[(z,r*.55),(z+h*.53,r),(z+h,r*.44)],LEAF,4)
        else:foliage(p,x,y,z,r,r*.82,h,(3,8-j,'Leaf'),j+1,6)
    if not lod:
        for j in range(6):
            a=j*2.39;x=.49*cos(a);y=.26*sin(a)-.15;z=.54+.18*(j%2)
            if bloom:
                star=[(x+(.14 if k%2==0 else .056)*cos(k*pi/5),y+(.14 if k%2==0 else .056)*sin(k*pi/5),z+.064) for k in range(10)]
                for k in range(10):p.face([(x,y,z+.04),star[k],star[(k+1)%10]],(5,4+j%3))
                p.lathe(x,y,[(z+.052,.046),(z+.085,.038)],(8,1),4)
            else:p.lathe(x,y,[(z,.044),(z+.06,.078),(z+.11,.035)],(5,11),5)


def blades(p,lod,flower):
    for i in range(3 if lod else 8):
        a=i*2.4; r=.20+.04*sin(a); x,y=r*.67*cos(a),r*.67*sin(a)
        h=.28+.20*((i*7)%9)/8; length=.14+.12*cos(i)**2
        tip=(x+length*cos(a),y+length*sin(a),h)
        mid=(x+length*.42*cos(a),y+length*.42*sin(a),h*.48)
        width=.065
        edges=[(mid[0]-s*width*sin(a),mid[1]+s*width*cos(a),mid[2]) for s in (-1,1)]
        start=(x,y,0);ridge=(mid[0]+.045*cos(a),mid[1]+.045*sin(a),mid[2])
        for tri in ((start,edges[0],ridge),(start,ridge,edges[1]),(ridge,edges[0],tip),(ridge,tip,edges[1])):
            p.face(tri,LEAF)
        if not lod:p.face([start,edges[1],tip,edges[0]],(3,9,'Leaf'))
    if flower:
        for i in range(1 if lod else 3):
            a=i*2.2;x=.23*cos(a);y=.21*sin(a);h=.4+.05*i
            p.beam((x*.83,y*.83,.03),(x,y,h),.026,(3,8,'Leaf'),3)
            p.lathe(x,y,[(h-.03,.04),(h+.02,.095),(h+.055,.045)],(5 if i%2 else 4,3),3 if lod else 4)


def stump(p,lod):
    p.lathe(0,0,[(0,.42),(.15,.36),(.45,.28),(.52,.29)],(1,11),5 if lod else 9,cap=(1,4))
    if not lod:
        roots(p,.56,.30,4)
        p.ring(0,0,.521,.13,.15,.008,(1,8),9)
        p.ring(.017,.012,.521,.060,.08,.009,(1,7),7)


def logs(p,lod,node=False):
    scale=1.13 if node else 1
    for j,(x,h) in enumerate(((-.25,.19),(.16,.19),(-.03,.49))):
        if lod and j==1:continue
        r=.192*scale;z=h*scale
        p.beam((x,-.53,z),(x,.52,z),r,(1,10-j),4 if lod else 8)
        if not lod:
            p.beam((x,-.546,z),(x,-.530,z),r*.83,(1,4),6)
            p.beam((x,-.555,z),(x,-.545,z),r*.39,(1,8),5)
    if node:
        p.lathe(.53,.36,[(0,.29),(.53,.26),(.99,.16)],BARK,7,cap=(1,4))
        p.beam((.53,.36,.69),(.76,.38,1.30),.046,BARK,5,tip=.024)
        foliage(p,.75,.38,1.05,.23,.18,.43,LEAF,3,5)


def fungi(p,lod):
    for i,(x,y,h) in enumerate(((-.26,.13,.40),(.16,.1,.56),(.29,-.18,.34))):
        if lod and i==2:continue
        p.lathe(x,y,[(0,.065),(.63*h,.081)],(9,2),3 if lod else 6)
        levels=[(h*.63,.39*h),(h*.70,.47*h),(h*.93,.29*h),(h,.11*h)]
        p.lathe(x,y,[levels[i] for i in (0,1,3)] if lod else levels,(5,8),4 if lod else 6)
        if not lod:
            for k in range(2):
                a=k*2.34+i
                p.lathe(x+.17*h*cos(a),y+.17*h*sin(a),[(.946*h,.041),(.962*h,.038)],(9,1),3)


def plant(p,aid,lod=False):
    if aid.startswith('tree_oak'):oak(p,aid.endswith('_b'),lod)
    elif aid.startswith('tree_pine'):conifer(p,aid.endswith('_b'),lod)
    elif aid.startswith('tree_dead'):deadwood(p,aid.endswith('_b'),lod)
    elif aid=='tree_birch':birch(p,lod)
    elif aid=='tree_palm':palm(p,lod)
    elif aid.startswith('cactus_'):cactus(p,aid.endswith('_b'),lod)
    elif aid.startswith('bush_'):bush(p,aid.endswith('_b'),lod)
    elif aid in ('grass_tuft','flower_patch'):blades(p,lod,aid=='flower_patch')
    elif aid=='stump':stump(p,lod)
    elif aid in ('log_pile','node_wood'):logs(p,lod,aid=='node_wood')
    elif aid=='mushroom_cluster':fungi(p,lod)
    else:raise KeyError(aid)
