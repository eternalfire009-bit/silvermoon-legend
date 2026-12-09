"""Rock strata, archaeology, crystals and the territorial landmarks."""
from math import sin, cos, pi, tau
from world_mesh_h import STONE, CHALK, SHALE, BARK, WOOD, GOLD, IRON, DARK
from flora_h import pos


def rock(p,name,lod=False):
    # Each outcrop uses its own formation: granite erratic, cleft basalt,
    # ochre talus, interleaved shelves, mossy capstone, cairn or weathered column.
    if name in ('a','b','c','big'):
        designs={
            'a':[(-.13,.02,.0,.85,.72,1.01,(2,8),5),(.48,.06,.0,.38,.47,.61,(2,9),2)],
            'b':[(-.24,-.07,.0,.50,.73,1.46,(8,10),3),(.29,.07,.0,.42,.60,1.19,(8,9),4)],
            'c':[(-.39,-.04,.0,.49,.58,.71,(1,6),3),(.22,.18,.0,.61,.65,1.04,(2,6),8),(.33,-.31,.0,.36,.31,.47,(2,7),2)],
            'big':[(-.19,.04,.0,1.40,1.24,2.94,(2,7),5),(.84,.16,.0,.67,.77,1.84,(2,9),11),(-.75,-.48,.0,.55,.69,.99,(2,8),4)]}
        for i,(x,y,z,w,d,h,c,seed) in enumerate(designs[name]):
            if lod:
                if i>0:continue
                p.lathe(0,0,[(0,w*.8,d*.7),(h*.37,w*1.11,d),(h,w*.55,d*.50)],c,5,angle=.35)
            else:p.blob(x,y,z,w,d,h,c,9 if name=='big' else 8,(w*.22,d*.11),.19,seed)
    elif name in ('d','sand'):
        sandy=name=='sand'; c=(4,9) if sandy else (2,8)
        h=1.21 if sandy else .72
        if lod:
            p.lathe(0,0,[(0,.76,.48),(.31*h,1.04,.68),(.70*h,.80,.56),(h,.56,.39)],c,5)
        else:
            levels=[(0,.78,.59),(.17*h,1.03,.70),(.30*h,1.0,.69),(.33*h,.89,.65),(.55*h,.91,.60),(.61*h,.78,.56),(.81*h,.83,.53),(h,.61,.38)]
            levels=[(z,w,d,.099*(z/h),.07*sin(z/h*3.4)) for z,w,d in levels]
            p.lathe(0,0,levels,c,8,.54,pattern=lambda j,i:(c[0],max(0,c[1]-[0,1,3,1,3,0,2][j]+int(i%4==0))))
    elif name=='e':
        if lod:
            p.lathe(0,0,[(0,.56,.57),(.43,.81,.65),(.86,.49,.40)],(2,7),5,cap=(3,7))
        else:
            p.blob(0,0,0,.79,.66,.82,(2,7),9,(.11,.03),.13,4,cap=(3,7))
            for i,(x,y,h,s) in enumerate(((-.28,-.24,.60,.27),(.22,.03,.76,.34),(.32,-.17,.65,.23))):
                p.lathe(x,y,[(h,s*.85,s*.59),(h+.08,s,s*.70),(h+.16,s*.51,s*.37)],(3,8-i),6)
    elif name=='f':
        for i,(x,y,z,w,d,h) in enumerate(((-.48,.06,0,.79,.62,.69),(.61,.02,0,.68,.60,.87),(.07,0,.56,.66,.58,.61))):
            if lod:p.lathe(x,y,[(z,w,d),(z+h,w*.55,d*.46)],(2,8-i),4)
            else:p.blob(x,y,z,w,d,h,(2,8-i),7,(.12,-.03),.14,i+3)
    elif name=='dark':
        p.lathe(0,0,[(0,.80,.61),(.54,.95,.63),(.98,.61,.49,.10,.02),(1.22,.32,.25,.18,.02)],(7,14),4 if lod else 8)
        if not lod:
            for i in range(3):
                a=i*2.03
                p.beam((.87*cos(a),.59*sin(a),.43),(.42*cos(a)+.16,.39*sin(a),1.13),.041,(11,11),4,tip=.026)
    elif name=='pebbles':
        for i in range(3 if lod else 7):
            a=i*2.40;r=.43*(i/7)**.53
            x,y=cos(a)*r,sin(a)*r*.69;w=.09+.11*(1-i/8)
            p.lathe(x,y,[(0,w*.84,w*.62),(w*.45,w,w*.79),(w*.81,w*.54,w*.43)],(2,7+i%4),3 if lod else 5,angle=a)
    else:raise KeyError(name)


def shard(p,x,y,z,h,r,c,lod=False,lean=(0,0)):
    dx,dy=lean
    p.lathe(x,y,[(z,r*.67,r*.58),(z+h*.19,r,r*.88,dx*.12,dy*.12),
                 (z+h*.72,r*.71,r*.57,dx*.65,dy*.65),(z+h,r*.035,r*.026,dx,dy)],c,4 if lod else 6,.39,
            pattern=lambda band,i: c if c[0] in (11,12) else (c[0],min(15,max(0,c[1]+(i%3)-1))))


def crystalgarden(p,name,lod):
    if name in ('spire_a','spire_b'):
        high=3.95 if name=='spire_a' else 4.64
        colors=(12,6)
        shard(p,-.08,0,0,high,.69,colors,lod,(.37 if name=='spire_a' else -.39,.12))
        if not lod:
            shard(p,.27,.19,0,high*.55,.39,colors,False,(.28,-.19))
    else:
        blue=name in ('node_crystal','crystal_deco')
        cs=(11,6) if blue else (7,14)
        h=(1.75 if name!='obsidian_shard' else 2.03)
        for i,(x,y,s,dx,dy) in enumerate(((0,.03,1,.11,.13),(-.34,-.06,.67,-.31,.04),(.28,-.19,.52,.18,-.27),(.17,.29,.49,.16,.15))):
            if lod and i in (2,3):continue
            if lod:p.lathe(x,y,[(0,.24*s),(.65*h*s,.30*s),(h*s,.021,.021,dx,dy)],(6,5) if blue else (7,13),4)
            else:shard(p,x,y,0,h*s,.30*s,cs if i%2==0 else (6,6) if blue else (11,11),False,(dx,dy))
        if name=='node_crystal' and not lod:p.blob(0,0,0,.70,.58,.31,(2,10),7,seed=6)


def column(p,cracked,lod=False):
    h=3.62 if cracked else 4.40
    p.lathe(0,0,[(0,.89),(.22,.91),(.33,.77),(.51,.77),(.64,.66),(h-.53,.56),(h-.39,.72),(h-.22,.78),(h,.80)],(2,6 if cracked else 4),5 if lod else 9,pi/9)
    if not lod:
        for j in range(5):
            a=tau*j/5
            p.beam(pos(a,.65,.67),pos(a,.57,h-.54),.065,(2,9),4)
        if cracked:
            p.panel(.07,-.61,1.40,[(0,0),(.10,.47),(.05,.68),(.18,.92),(.13,.95),(-.04,.68),(.01,.43)],.05,(2,12))
        else:p.lathe(0,0,[(h-.31,.785),(h-.21,.795)],(4,8),9,pi/9)


def ritual(p,aid):
    if aid=='throne_altar':
        p.lathe(0,0,[(0,7.2),(.15,7.42),(.26,7.20),(.36,6.87),(.43,6.55)],(7,11),24)
        p.ring(0,0,.433,5.68,5.84,.023,GOLD,32)
        p.ring(0,0,.434,3.97,4.06,.015,(8,5),24)
        for i in range(12):
            a=tau*i/12
            p.lathe(5.22*cos(a),5.22*sin(a),[(.43,.35,.18),(.48,.31,.16)],(11,11),4,a)
    else:
        for i in range(5):
            a=i*tau/5+.31
            p.blob(2.45*cos(a),2.45*sin(a),0,.39,.37,.48+.07*(i%3),(2,7+i%3),6,seed=i+6)


def marrow(p,aid,lod):
    bone=(9,4);bleach=(9,2)
    if aid=='ribcage':
        for j in range(3 if lod else 5):
            y=(j/(2 if lod else 4)-.5)*2.48
            h=2.12+.35*cos(y*1.6);w=.94+.25*cos(y)
            for s in (-1,1):
                joints=[(s*w,y,0),(s*w*.94,y+.04,h*.52),(s*w*.58,y+.10,h*.89),(s*.07,y+.12,h)]
                if lod:joints.pop(1)
                for k,(a,b) in enumerate(zip(joints,joints[1:])):
                    p.beam(a,b,.11+.031*k,bone,3 if lod else 5,tip=.12+.029*k)
        p.beam((0,-1.28,2.10),(0,1.35,2.12),.13,bleach,4 if lod else 6)
    else:
        if lod:
            p.lathe(-.15,0,[(0,.25,.22),(.37,.32,.25),(.48,.17,.17)],bone,5)
            p.beam((-.39,.11,.08),(.38,-.18,.09),.066,bone,4)
        else:
            p.blob(-.17,.03,.06,.32,.27,.40,bone,7,seed=3)
            p.block(-.16,-.19,.02,.35,.19,.18,bone,.06)
            for dx in (-.10,.10):
                p.panel(-.16+dx,-.212,.20,[(-.065,0),(.058,0),(.085,.09),(-.04,.107)],.04,(1,13))
            for j in range(3):
                y=.24-j*.22;p.beam((-.41,y+.10,.067),(.54,y-.11,.08),.060,bleach,5)
                p.lathe(.53,y-.11,[(.035,.07),(.11,.09),(.16,.059)],bleach,5)
            p.block(.10,.18,0,.22,.28,.10,(2,10),.04)


def ruins(p,aid,lod):
    if aid=='ruin_arch':
        for s in (-1,1):
            x=1.50*s
            p.block(x,0,0,.94,.91,.26,STONE,0 if lod else .095)
            for j in range(1 if lod else 4):
                n=1 if lod else 4
                p.block(x,0,.26+j*2.40/n,.64+.09*(j%2),.69,2.40/n-.023,(2,6+j%3),0 if lod else .065)
        for i in range(5 if lod else 11):
            n=5 if lod else 11;a=i*pi/n+.008;b=(i+1)*pi/n-.008
            r=1.70 if i==n-3 else 1.89
            profile=[(k*cos(t),2.63+k*sin(t)) for k,t in ((1.27,a),(r,a),(r,b),(1.27,b))]
            p.panel(0,-.34,0,profile,.67,(2,5+i%4))
        if not lod:p.blob(-1.39,-.09,2.7,.45,.37,.16,(3,8),6,seed=3)
    else:
        levels=[[1,1,1,1,1],[1,1,1,1,1],[1,1,0,1,1],[1,0,0,0,1]]
        if lod:
            for i,h in enumerate((1.58,1.04,.66,1.0,1.60)):
                p.block((i-2)*.65,0,0,.65,.57,h,(2,8))
        else:
            for j,layer in enumerate(levels):
                for i,on in enumerate(layer):
                    if on:p.block((i-2)*.65+(j%2)*.15,0,j*.39,.64,.51,.38,(2,5+(i+2*j)%4),.055 if (i+j)%4==0 else 0)
            for x,z in ((-1.19,1.53),(.74,1.15)):
                p.blob(x,.02,z,.39,.23,.13,(3,8),5,seed=2)


def deposits(p,aid):
    if aid=='node_stone':
        for i,(x,y,r,h) in enumerate(((-.37,.04,.66,1.19),(.34,.08,.49,.85),(.01,-.33,.36,.48),(.02,.35,.29,.50))):
            p.blob(x,y,0,r,r*.83,h,(2,6+i),8,seed=4+i)
    else:
        p.blob(-.04,.06,0,.8,.68,1.17,(8,12),9,(.17,.06),.14,5)
        for i,(x,y,z,r) in enumerate(((-.34,-.20,.54,.30),(.21,-.32,.71,.24),(.48,.12,.49,.27),(-.28,.23,.81,.17))):
            shard(p,x,y,z,.58,r,(11,2+i%2),False,(x*.36,y*.36))
