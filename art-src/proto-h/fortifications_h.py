"""Landmarks, siege works and the five instanced fortification silhouettes."""
from math import sin, cos, pi
from town_workshop_h import foundation, rubble, timber, crystal, commercial
from world_mesh_h import Model, SHALE, STONE, CHALK, WOOD, BARK, GOLD, IRON, DARK


def portal(m,kind):
    arcane=kind=='gate'
    p,t,u=[m.part(k) for k in ('Base','T2_Add','T3_Add')]
    w,d=(3.62,2.58) if arcane else (5.96,3.88)
    foundation(p,w,d)
    span=1.23 if arcane else 1.86
    height=2.94 if arcane else 3.23
    for side in (-1,1):
        x=side*span
        p.lathe(x,.10,[(.19,.52),(.48,.50),(.58,.38),(height-.26,.29),(height-.11,.42),(height,.40)],(8,8) if arcane else (2,8),8,pi/8)
        for z in (.61,height-.55):
            p.lathe(x,.10,[(z,.37),(z+.14,.39)],(8,4),8,pi/8)
        p.lathe(x,.10,[(height,.36),(height+.20,.35),(height+.41,.20)],(10,11),8,pi/8)
        crystal(t,x,.10,height+.30,.23,.59,(11,6 if arcane else 10))
        for j in range(3):
            t.block(x,.10-.33,.83+j*.47,.15,.075,.23,(8,3),.04)
        if arcane:
            u.ring(x,.10,height+.40,.23,.29,.07,GOLD,10,True)
        else:
            u.lathe(x,-.85,[(.21,.30),(.55,.27),(2.56,.17),(2.69,.30)],(2,10),6)
            crystal(u,x,-.85,2.69,.19,.44,(11,10))
    if arcane:
        z=1.68
        ring=m.part('Ring',(0,0,z))
        ring.ring(0,0,z,1.0,1.21,.16,(8,6),16,True)
        ring.ring(0,-.17,z,1.055,1.12,.035,(11,6),16,True)
        for i in range(8):
            a=i*pi/4; xx,zz=1.13*cos(a),z+1.13*sin(a)
            ring.beam((xx,-.19,zz),(xx,-.23,zz),.085,GOLD,5)
        disc=m.part('Disc',(0,0,z))
        for i in range(5):
            a=i*2*pi/5
            pts=[(r*cos(a+o),.06,z+r*sin(a+o)) for r,o in ((.11,-.22),(.91,.30),(.65,.52),(.22,.38))]
            # The central aperture stays open between the five energy arms.
            disc.face(pts,(11,6));disc.face(list(reversed(pts)),(11,6))
        disc.ring(0,.07,z,.84,.93,.05,(11,7),14,True)
        for side in (-1,1):p.block(side*.83,-.61,.18,.54,.66,.18,STONE,.07)
    else:
        # Individual voussoirs with wedge-shaped beds. No slab across the doorway.
        for i in range(11):
            a=i*pi/11+.013;b=(i+1)*pi/11-.013
            profile=[(r*cos(q),2.38+r*sin(q)) for r,q in ((1.41,a),(1.91,a),(1.91,b),(1.41,b))]
            p.panel(0,-.35,0,profile,.86,(2,5+i%3))
        for i in range(6):
            for side in (-1,1):p.block(side*1.61,.04,.20+i*.36,.49,.82,.32,(2,5+i%3),.045)
        # A recessed violet energy surface with an inlaid, hollow outer ring.
        p.panel(0,.34,.24,[(-1.32,0),(1.32,0),(1.32,2.25),(.99,3.17),(0,3.54),(-.99,3.17),(-1.32,2.25)],.10,(7,12))
        p.ring(0,.32,1.89,.80,.89,.10,(11,10),12,True)
        crystal(u,0,.01,4.18,.30,.62,(11,10))
    rubble(m.part('Ruin'),w,d,(10,11))


def stronghold(m):
    p,t,u=[m.part(k) for k in ('Base','T2_Add','T3_Add')]
    from town_workshop_h import roof, entrance, window
    foundation(p,11.8,7.0)
    p.block(0,.63,.21,5.28,4.12,2.57,(2,8),.29)
    for yy in (-1.44,2.69):
        for xx in (-2.49,2.49):p.block(xx,yy,.22,.43,.41,2.62,(2,3),.08)
    roof(p,0,.63,2.76,5.75,4.50,1.43,14,.25)
    entrance(p,0,-1.58,1.49,2.20)
    for side in (-1,1):
        x=side*4.57
        p.lathe(x,-1.19,[(.20,.90),(.50,.92),(2.51,.70),(2.77,.97)],STONE,8,pi/8)
        p.lathe(x,-1.19,[(2.76,1.03),(3.12,.95),(3.99,.15)],(10,12),8,pi/8)
        window(p,side*1.75,-1.49,1.05,.63)
        t.block(side*3.35,.12,.23,1.7,.68,1.12,SHALE,.10)
        for i in (-.48,.0,.48):t.block(side*3.35+i,.12,1.34,.29,.62,.30,(2,6))
        u.lathe(x,-1.19,[(3.88,.13),(4.65,.10),(4.79,.04)],GOLD,6)
    t.block(0,1.04,3.40,2.26,2.20,1.07,STONE,.20)
    roof(t,0,1.04,4.45,2.51,2.45,.95,13,.22)
    u.block(0,1.04,4.65,1.24,1.22,1.09,(2,6),.16)
    roof(u,0,1.04,5.64,1.66,1.61,.76,13)
    p.lathe(-1.34,.25,[(3.60,.11),(7.75,.08),(7.88,.04)],GOLD,7)
    m.part('FlagCloth').polygon([(-1.27,.29,6.50),(-.65,.18,6.65),(.62,.36,6.48),(.33,.31,6.97),(.66,.39,7.50),(-.66,.18,7.34),(-1.27,.29,7.37)],.04,(12,4))
    rubble(m.part('Ruin'),11.8,7,(10,12))


LEVELS=[(1,8),(2,7),(8,10),(6,11),(7,9)]


def tower(m,lv):
    p=m.part()
    c=LEVELS[lv-1]
    p.lathe(0,0,[(0,1.03),(.25,1.08),(.38,.91),(3.10,.77),(3.32,1.03)],c,8,pi/8)
    p.block(0,0,3.28,2.51,2.49,.35,c,.17)
    p.block(0,0,3.61,2.62,2.58,.18,(c[0],max(0,c[1]-3)),.16)
    for a in range(8):
        t=a*pi/4+pi/8
        p.beam((.78*cos(t),.78*sin(t),2.80),(1.13*cos(t),1.13*sin(t),3.42),.105,(1,9) if lv==1 else (8,9),4)
    for x,y in ((-.99,-.99),(.99,-.99),(.99,.99),(-.99,.99)):
        p.block(x,y,3.79,.44,.44,.72,c,.07)
    for side in (-1,1):
        for x,y,w,d in ((0,side*1.02,.96,.30),(side*1.02,0,.30,.90)):
            p.block(x,y,3.77,w,d,.27,c)
    p.panel(0,-.87,.32,[(-.24,0),(.24,0),(.24,.65),(0,.92),(-.24,.65)],.08,DARK)
    if lv>1:
        for z in (.65,1.78,2.84):p.lathe(0,0,[(z,1.01-z*.065),(z+.10,1.0-z*.065)],(c[0],c[1]-2),8,pi/8)
    if lv>=3:
        for x in (-1,1):
            p.block(x,-1.02,4.44,.52,.52,.14,(8,5),.08)
    if lv>=4:
        for x in (-1,1):
            p.lathe(x,1.0,[(4.43,.25),(4.56,.27),(4.88,.04)],(c[0],c[1]-3),5)
    if lv==5:p.ring(0,-.89,2.21,.22,.30,.08,(7,3),8,True)


def wall(m,lv):
    p=m.part()
    c=LEVELS[lv-1]
    if lv==1:
        for j in range(8):
            x=-1.48+j*.424
            p.lathe(x,0,[(0,.235),(1.49,.235),(1.77,.065)],(1,7+j%3),4,pi/4)
        p.block(0,.10,.36,3.72,.17,.17,BARK)
        p.block(0,.10,1.08,3.72,.17,.17,BARK)
    else:
        p.block(0,0,0,3.75,.43,1.58,c)
        p.block(0,0,1.53,3.75,.48,.18,(c[0],c[1]-3))
        for j in (-1,0,1):
            if lv==2:p.block(j*1.02,-.22,.73,.83,.07,.15,(2,5))
            else:p.block(j*1.02,-.22,.29,.12,.07,1.11,(8,6))
    for side in (-1,1):
        x=side*1.87
        p.block(x,0,0,.32,.56,1.99,c)
        p.block(x,0,1.94,.39,.62,.14,(c[0],max(0,c[1]-3)))
        if lv>=4:p.lathe(x,0,[(2.08,.20),(2.30,.04)],(c[0],c[1]-4),4,pi/4)
    if lv==5:p.panel(0,-.30,.80,[(-.18,.20),(0,0),(.18,.20),(0,.47)],.035,(7,3))


def site(m,scale):
    r={'s':1.34,'m':2.47,'l':3.15}[scale]
    a=m.part('Stage1');b=m.part('Stage2')
    a.block(0,0,0,1.89*r,1.74*r,.16,STONE,.14)
    for x in (-r*.73,r*.73):
        for y in (-r*.64,r*.64):
            a.block(x,y,.12,.19,.20,.68,BARK)
            b.block(x,y,.76,.20,.21,1.27,WOOD)
    for y in (-r*.64,r*.64):
        b.block(0,y,1.15,r*1.60,.17,.13,WOOD)
        b.block(0,y,1.89,r*1.60,.17,.15,BARK)
        timber(b,(-r*.68,y,.78),(r*.11,y,1.89),.082)
    for x in (-r*.73,r*.73):b.block(x,0,1.88,.15,r*1.46,.15,WOOD)
    for j in range(3):b.block((j-1)*r*.38,r*.39,1.99,r*.30,r*.62,.085,(1,5+j))
    for j in range(3):a.block(-r*.41,-r*.26+j*.13,.17,r*.50,.11,.095,(1,5+j))


def build(aid):
    m=Model(aid,'buildings')
    name=aid.removeprefix('bld_')
    if name.startswith('tower_lv'):tower(m,int(name[-1]))
    elif name.startswith('wall_lv'):wall(m,int(name[-1]))
    elif name.startswith('con_'):site(m,name[-1])
    elif name in ('gate','dungeon'):portal(m,name)
    elif name=='ai_base':stronghold(m)
    else:commercial(m,name)
    return m.save()
