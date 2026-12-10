"""Authoring recipes for Silvermoon's trade district, fortifications and work sites."""
from math import pi, sin, cos, tau
from world_mesh_h import Model, SHALE, STONE, CHALK, WOOD, BARK, GOLD, IRON, DARK

TILE=(10,3)
CREAM=(9,2)
RUST=(5,10)
TEAL=(6,10)


def timber(p,a,b,r=.11,colour=BARK):
    p.beam(a,b,r,colour,4,phase=pi/4)


def roof(p,x,y,z,w,d,rise,col,hip=.18):
    # Overhanging hip roof with separate raised ridge and visible bands of clay slates.
    for i,(u,v,c) in enumerate(((0,.30,col),(.28,.54,max(0,col-1)),(.52,.77,col),(.75,1,max(0,col-2)))):
        def ring(t):
            a=w*(1-t*(1-hip))/2; b=d*(1-t*.96)/2
            return [(x-a,y-b,z+t*rise),(x+a,y-b,z+t*rise),(x+a,y+b,z+t*rise),(x-a,y+b,z+t*rise)]
        p.loft([ring(u),ring(v)],(10,c))
    p.block(x,y,z+rise-.03,w*hip+.16,d*.08+.08,.12,(10,max(0,col-2)),.05)


def foundation(p,w,d):
    p.block(0,0,0,w,d,.14,SHALE,.16)
    p.block(0,0,.12,w*.985,d*.985,.105,STONE,.15)


def wall_shell(p,w,d,h,wall):
    y=.16
    p.block(0,y,.19,w,d,h,wall,.12)
    p.block(0,y,.20,w+.08,d+.08,.28,(2,9),.13)
    p.block(0,y,h+.10,w+.08,d+.08,.14,BARK)
    for x in (-w*.47,w*.47):
        for yy in (y-d*.47,y+d*.47): p.block(x,yy,.29,.18,.18,h-.11,BARK)
    for x in (-.30*w,.30*w):
        p.block(x,y+d/2,.36,.14,.13,h-.17,WOOD)
    for xx in (-1,1):
        side=xx*w/2
        for j in (-1,1):
            timber(p,(side,y+j*d*.42,.48),(side,y,h+.05),.105)
        p.block(side,y,h*.52,.135,d,.115,WOOD)


def entrance(p,x,y,w,h):
    shape=[(-.5*w,0),(.5*w,0),(.5*w,h*.67),(.39*w,h*.88),(0,h),(-.39*w,h*.88),(-.5*w,h*.67)]
    p.panel(x,y,.23,shape,.20,(2,3))
    p.panel(x,y-.034,.23,[(a*.79,b*.87) for a,b in shape],.07,BARK)
    for dx in (-.2,0,.2):
        p.block(x+dx*w,y-.044,.24,.027,.036,h*.62,(1,6))
    for v in (.20,.52):
        p.block(x,y-.064,.23+v*h,w*.69,.04,.06,IRON)
    p.block(x+w*.18,y-.103,.23+h*.41,.085,.09,.09,GOLD,.018)


def window(p,x,y,z,size):
    w=size; h=size*.95
    p.block(x,y,z,w,.18,h,(1,10),.045)
    p.block(x,y-.105,z+.075,w*.77,.07,h*.76,(6,12))
    p.block(x,y-.15,z+.09,.07,.055,h*.69,GOLD)
    p.block(x,y-.145,z+h*.47,w*.78,.06,.065,GOLD)
    p.block(x,y-.10,z-.04,w*1.17,.24,.095,CHALK)


def awning(p,x,y,z,w,d,colors):
    n=7
    for i in range(n):
        x0=x-w*.5+i*w/n; x1=x0+w/n
        p.polygon([(x0,y-d,z-.42),(x1,y-d,z-.42),(x1,y,z),(x0,y,z)],.085,colors[i%len(colors)])
        p.panel((x0+x1)/2,y-d-.025,z-.58,[(-(x1-x0)*.5,.16),(-(x1-x0)*.5,.02),(0,-.085),((x1-x0)*.5,.02),((x1-x0)*.5,.16)],.07,colors[i%len(colors)])
    for a in (-1,1):
        xx=x+a*(w*.5-.10)
        p.block(xx,y-d+.035,.22,.115,.115,z-.55,BARK)
        timber(p,(xx,y-d+.035,z-.9),(xx,y-.12,z-.17),.065,GOLD)


def cask(p,x,y,z,r,h,wood=WOOD):
    p.lathe(x,y,[(z,r*.83),(z+h*.20,r),(z+h*.76,r),(z+h,r*.83)],wood,8)
    for u in (.21,.72):p.lathe(x,y,[(z+h*u,r*1.025),(z+h*(u+.11),r*1.025)],IRON,8)


def crate(p,x,y,z,s):
    p.block(x,y,z,s,s*.82,s*.82,(1,5))
    for v in (0,.72):
        p.block(x,y,z+v*s,s*1.025,s*.86,s*.10,BARK)
    timber(p,(x-.39*s,y-.421*s,z+.09*s),(x+.38*s,y-.421*s,z+.71*s),.075*s,WOOD)


def chimney(p,x,y,z,h,r=.32):
    p.block(x,y,z,r*2,r*1.7,h,STONE,.07)
    p.block(x,y,z+h-.32,r*2.28,r*2.05,.18,CHALK,.08)
    p.block(x,y,z+h-.14,r*2.1,r*1.9,.14,BARK,.06)
    p.block(x,y,z+h-.03,r*1.4,r*1.12,.045,DARK)


def crest(p,x,y,z,kind):
    # Pictorial signs only. Designs stand proud of the front wall for the in-game camera.
    p.block(x,y+.16,z+.47,.11,.45,.72,BARK)
    p.block(x,y-.14,z+.70,.12,.69,.11,IRON)
    for dx in (-.23,.23):
        p.block(x+dx,y-.36,z+.34,.055,.075,.26,IRON)
    p.panel(x,y-.40,z,[(-.39,.43),(-.43,.10),(-.25,-.12),(.25,-.12),(.43,.1),(.39,.43)],.09,GOLD)
    p.panel(x,y-.427,z,[(-.32,.36),(-.34,.11),(-.20,-.05),(.20,-.05),(.34,.11),(.32,.36)],.045,(6,12))
    if kind=='shop':
        for a,b,r in ((-.13,.09,.095),(.04,.08,.11),(.15,.18,.083)):
            p.beam((x+a,y-.46,z+b),(x+a,y-.51,z+b),r,(4,3),8)
    elif kind in ('smith','forge'):
        p.panel(x,y-.46,z,[(-.17,-.005),(-.04,.10),(-.07,.17),(-.23,.24),(.20,.24),(.10,.12),(.05,.095),(.17,-.005)],.025,CHALK)
    elif kind=='lumber':
        timber(p,(x-.18,y-.48,z+.02),(x+.16,y-.48,z+.27),.055,CHALK)
        p.panel(x+.03,y-.49,z+.19,[(0,0),(.15,-.12),(.22,.04),(.12,.14)],.03,(8,2))
    elif kind=='crystalw':
        p.panel(x,y-.48,z+.10,[(-.16,.09),(0,-.12),(.17,.09),(0,.27)],.03,(11,6))
    elif kind=='canteen':
        p.panel(x,y-.48,z+.07,[(-.23,.16),(-.14,0),(.08,-.04),(.20,.09),(.23,.16)],.04,CREAM)
    else:
        p.panel(x,y-.48,z,[(-.17,.12),(0,.29),(.2,.13),(0,-.01)],.04,(4,3))


def anvil(p,x,y,z):
    p.block(x,y,z,.55,.48,.17,SHALE,.06)
    p.block(x,y,z+.14,.32,.30,.20,IRON,.05)
    p.panel(x,y-.17,z+.31,[(-.50,.19),(-.29,.01),(-.12,-.015),(.38,-.015),(.38,.20)],.34,(8,5))


def crystal(p,x,y,z,r,h,c):
    p.lathe(x,y,[(z,r*.45),(z+h*.18,r),(z+h*.69,r*.94),(z+h,r*.025)],c,5,.25)


def logs(p,x,y,z,scale=1):
    for dx,dz in ((-.24,.19),(.19,.19),(-.03,.50)):
        xx=x+dx*scale; zz=z+dz*scale; r=.21*scale
        p.beam((xx,y-.41*scale,zz),(xx,y+.41*scale,zz),r,BARK,8)
        p.beam((xx,y-.425*scale,zz),(xx,y-.411*scale,zz),r*.84,(1,3),8)
        p.beam((xx,y-.433*scale,zz),(xx,y-.426*scale,zz),r*.34,(1,7),7)


def crane(p,x,y,z,angle=1):
    p.block(x,y,z,.19,.22,1.45,WOOD)
    p.beam((x,y,z+1.0),(x+.63*angle,y,z+1.43),.08,BARK,4)
    p.block(x+.32*angle,y,z+1.42,.86,.18,.14,WOOD)
    p.beam((x+.67*angle,y-.02,z+.88),(x+.67*angle,y-.02,z+1.45),.035,IRON,5)
    p.ring(x+.67*angle,y-.02,z+.85,.065,.10,.065,IRON,8,True)


def rubble(p,w,d,accent):
    p.block(0,0,0,.92*w,.90*d,.14,SHALE,.18)
    for i,(xx,yy,r,h) in enumerate(((-.32,.23,.12,.42),(-.22,.25,.1,.6),(.30,.21,.14,.52),(.32,-.21,.10,.32),(-.28,-.24,.13,.44),(.08,.10,.15,.54),(.17,-.19,.09,.35))):
        p.blob(xx*w,yy*d,.12,r*w,r*d,h,(2,6+i%5),5,seed=i+1)
    timber(p,(-.32*w,-.04*d,.22),(.24*w,.17*d,.42),.13)
    p.polygon([(-.18*w,-.24*d,.24),(.1*w,-.26*d,.23),(.15*w,-.10*d,.44),(-.12*w,-.08*d,.48)],.08,accent)


# width and depth of walls, eaves height, roof rise, palette roofing swatch
COTTAGES={
    'shop':(3.9,2.56,2.12,1.35,3),
    'lumber':(3.3,2.38,1.93,1.19,3),
    'quarry':(3.38,2.38,1.92,1.02,13),
    'smith':(4.12,2.85,2.27,1.34,13),
    'forge':(4.12,2.82,2.21,1.16,15),
    'crystalw':(3.22,2.32,2.12,1.42,10),
    'canteen':(4.55,3.05,2.26,1.50,4),
    'logi':(3.86,2.56,2.01,1.22,2),
}


def commercial(m,kind):
    w,d,h,rise,sw=COTTAGES[kind]
    fw,fd=w+.55,d+1.19
    base,t2,t3=[m.part(k) for k in ('Base','T2_Add','T3_Add')]
    foundation(base,fw,fd)
    face=.16-d/2
    wall_shell(base,w,d,h,(1,5) if kind in ('lumber','logi') else (9,3) if kind in ('shop','canteen') else (2,6))
    from district_roofs_h import street
    street(base,t2,t3,kind,w,d,h,rise,sw)
    entrance(base,-w*.19,face-.10,1.02,1.55)
    window(base,w*.20,face-.09,.82,.68)
    crest(base,w*.30,face-.12,1.60,kind)
    for i in (0,1):base.block(-w*.19,face-.27-i*.16,.10,1.32,.40,.17-i*.07,CHALK,.05)
    if kind=='shop':
        awning(base,.23,face-.02,2.15,w*.86,.66,[(10,1),(10,5)])
        base.block(.89,face-.55,.19,.98,.39,.48,BARK,.055)
        for i in range(4):
            base.lathe(.53+i*.24,face-.55,[(.66,.12),(.80,.13),(.86,.07)],(3+i%3,5),6)
        cask(t2,-w*.405,face-.38,.20,.25,.67)
        # A second little trading-counter dormer is entirely inside the eaves.

        for x in (-.92,.92):
            t3.lathe(x,.17,[(h+rise-.03,.11),(h+rise+.32,.10),(h+rise+.45,.035)],GOLD,6)

    elif kind=='lumber':
        logs(base,w*.31,face-.33,.18)
        blade=[(.46*cos(2*pi*i/22)*(.80 if i%2 else 1),.46*sin(2*pi*i/22)*(.80 if i%2 else 1)) for i in range(22)]
        t2.panel(-1.05,face-.30,.71,blade,.07,(8,5))
        crane(t3,.38,.40,h+.76)
        logs(t3,w*.37,.64,.18,.65)
    elif kind=='quarry':
        for i in range(3):
            base.block(.73+i*.22,face-.31,.19,.40,.38,.27+i*.065,(2,4+i),.10)
        crane(t2,.79,.49,h+.59,-1)
        for x in (-.86,.83):t3.block(x,.15,h+rise+.10,.53,.5,.31,STONE,.08)
        t3.beam((-.86,.16,h+rise+.41),(.85,.16,h+rise+.41),.13,IRON,6)
    elif kind in ('smith','forge'):
        anvil(base,1.25,face-.35,.20)
        chimney(base,-.98,.81,h-.03,1.59 if kind=='smith' else 2.15,.36)
        if kind=='forge':
            base.panel(.04,face-.11,.32,[(-.45,0),(.45,0),(.43,.32),(.22,.60),(-.22,.60),(-.44,.32)],.16,(11,3))
            for xx in (-.25,0,.25):base.block(xx,face-.18,.32,.07,.07,.43,IRON)
            cask(t2,1.54,.76,.23,.27,.80)
            chimney(t3,.63,1.03,h+.48,1.70,.26)
        else:
            for dx in (-.19,0,.19):
                t2.beam((1.34+dx,face-.30,.55),(1.34+dx,face-.30,1.47+dx),.045,(8,2),4)
                t2.block(1.34+dx,face-.30,.91,.22,.11,.08,GOLD)
            cask(t3,-1.55,face-.28,.22,.29,.76)
        roof(t2,.79,-.09,h+.68,1.03,.80,.64,sw)
        t3.lathe(-.98,.81,[(h+1.43,.47),(h+1.82,.46),(h+2.03,.26)],(8,6),8)
    elif kind=='crystalw':
        base.lathe(0,.16,[(h+rise,.38),(h+rise+.22,.32)],GOLD,8)
        crystal(base,0,.16,h+rise+.34,.42,.91,(11,6))
        for x in (-.93,.93):
            crystal(t2,x,face-.36,.20,.21,.73,(6,7))
            crystal(t3,x,.54,h+.76,.22,.69,(11,7))
    elif kind=='canteen':
        chimney(base,-1.29,.77,h-.02,1.61,.30)
        awning(base,1.0,face,1.98,1.61,.63,[(10,4),(10,1)])
        cask(t2,1.87,face-.25,.23,.25,.62)
        t2.block(.87,face-.56,.23,1.18,.28,.49,BARK)
        t3.lathe(.75,.43,[(h+rise-.32,.43),(h+rise+.30,.40),(h+rise+.43,.24)],(8,7),9)
        t3.lathe(.75,.43,[(h+rise+.43,.47),(h+rise+.76,.07)],(10,5),9)
    else:
        for x,y,s in ((1.11,face-.25,.54),(1.62,face-.15,.42),(1.26,face-.22,.42)):
            crate(base,x,y,.20 if x!=1.26 else .65,s)
        crane(t2,-.93,.61,h+.42)
        roof(t3,.91,.16,h+.75,.96,1.17,.69,sw)
        cask(t3,-1.5,face-.22,.20,.26,.57)
    # Keep tier additions legible when seen from above: eave brackets and ridge caps.
    for x in (-w*.43,w*.43):
        for yy in (face,face+d):
            t2.block(x,yy,h-.17,.24,.22,.39,CHALK,.05)
    for x in (-w*.30,w*.30):
        t3.beam((x,face+.13,h+.51),(x*.52,.13,h+rise+.19),.085,(10,max(0,sw-2)),4,phase=pi/4)
    rubble(m.part('Ruin'),fw,fd,(10,sw))
