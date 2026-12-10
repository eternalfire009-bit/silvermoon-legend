"""Distinct workshop skylines, salvage piles and the residential/agricultural district."""
from math import cos, sin, pi, tau
from world_mesh_h import Model, Part, SHALE, STONE, CHALK, WOOD, BARK, GOLD, IRON, DARK
from town_workshop_h import foundation, timber, window, entrance, chimney, roof, crystal, crate, cask, anvil, COTTAGES
from district_roofs_h import pitched

TRADE = ('canteen','crystalw','logi','quarry','smith','lumber')


def millwheel(p,x,y,z,r,colour=WOOD,paddles=True):
    p.ring(x,y,z,r*.74,r,.14,colour,12,True)
    p.beam((x,y+.20,z),(x,y-.16,z),r*.19,IRON,8)
    for i in range(6):
        a=i*pi/3
        u,v=x+cos(a)*r*.94,z+sin(a)*r*.94
        p.beam((x,y-.04,z),(u,y-.04,v),r*.075,BARK,4)
        if paddles:p.block(u,y+.04,v-r*.09,.13,.40,r*.18,WOOD)


def upper(m,kind):
    w,d,h,rise,sw=COTTAGES[kind]
    t=m.part('T2_Add');u=m.part('T3_Add')
    # The finished street-facing building stays in Base. New facilities stack
    # over the rear eaves, leaving the door and the original parcel visible.
    work={'lumber':(3.03,4.02,5.45),'quarry':(2.67,3.70,5.42),
          'smith':(3.22,4.31,5.86),'crystalw':(3.41,4.66,6.70),
          'canteen':(3.23,4.44,6.32),'logi':(2.97,4.02,5.42)}
    lo,mid,top=work[kind]; y=d*(.39 if kind=='logi' else .32); half=w*.47
    if kind=='logi':mid+=.31
    if kind=='quarry':mid+=.065
    t.block(0,y,lo-.49,w*.95,d*.59,mid-lo+.41,(2,6) if kind in ('smith','quarry') else (1,6),.10)
    t.block(0,y,mid-.16,w*1.03,d*.68,.14,(10,sw),.09)
    for j in (-1,0,1):
        t.block(j*w*.34,y,mid-.035,.10,d*.68,.042,(10,max(0,sw-2)))
    for s in (-1,1):
        t.block(half*s,y,lo-.40,.17,d*.65,mid-lo+.36,(1,11))
    if kind in ('lumber','quarry','logi'):
        for x in (-w*.27,0,w*.27):
            t.panel(x,y-d*.305,lo-.19,[(-.32,0),(.32,0),(.32,.48),(-.32,.48)],.10,(1,13))
            timber(t,(x-.28,y-d*.315,lo-.16),(x+.28,y-d*.315,lo+.24),.054,WOOD)
    else:
        for x in (-w*.28,.03,w*.28):window(t,x,y-d*.31,lo-.19,.48)
    back=d*.50+.40
    u.block(0,back-.04,mid-.09,w*.99,.44,max(.2,top-mid-.70),(1,7) if kind in ('logi','lumber','quarry') else (2,7),.06)
    for side in (-1,1):
        u.beam((side*w*.47,back-.26,mid-.02),(side*w*.23,back-.26,top-.63),.085,WOOD,4)
    roof(u,0,back-.065,top-.65,w*1.04,.78,.46,sw,.80)
    # The continuous rear gallery roof spans the plot. Wide sloping eaves keep the upgraded silhouette legible from overhead.
    outer=(w+.53)/2;z=top-.06
    u.loft([[(-outer,back-.40,z-.34),(outer,back-.40,z-.34),(outer,back+.14,z-.34),(-outer,back+.14,z-.34)], [(-outer+.08,back-.15,z),(outer-.08,back-.15,z),(outer-.08,back+.15,z),(-outer+.08,back+.15,z)]], (10,sw))
    for s in (-1,1):
        u.beam((s*(outer-.14),back+.01,mid-.12),(s*(outer-.14),back+.01,z-.24),.095,BARK,4)
    if kind=='logi':
        # Pair of continuous covered cargo galleries from the hoist back to the loading doors.
        for s in (-1,1):
            x=s*(w*.5+.13)
            u.block(x,0,mid-.08,.24,d*1.34,.21,(1,8))
            for yy in (-d*.58,d*.56):u.block(x,yy,mid,.12,.13,top-mid-.20,BARK)
            u.block(x,0,top-.20,.30,d*1.35,.14,(10,3))
        for x in (-w*.42,w*.42):t.block(x,y-.13,lo-.29,.28,d*.78,mid-lo+.22,(1,5))
    # Class-specific machinery defines the third-tier skyline.
    if kind=='lumber':
        # Head-frame of the powered saw hoist, with a large flywheel.
        for x in (-half*.87,half*.87):
            u.beam((x,y-.32,mid-.09),(x,y-.18,top-.18),.15,BARK,4)
            u.beam((x,y+.43,mid-.09),(x,y-.18,top-.18),.13,WOOD,4)
        u.block(0,y-.19,top-.27,2*half,.25,.23,IRON)
        millwheel(u,-.37,y-.36,mid+.53,.60)
    elif kind=='quarry':
        for x in (-half*.92,half*.92):
            for yy in (y-.40,y+.42):
                u.beam((x,yy,mid-.08),(x*.93,yy,top-.19),.13,WOOD,4)
        u.block(0,y-.38,top-.24,w*.99,.23,.21,BARK)
        u.block(0,y+.40,top-.24,w*.99,.23,.21,BARK)
        for x in (-.98,-.35,.34,.98):u.block(x,y,top-.14,.19,1.07,.13,IRON)
        u.beam((.44,y-.47,top-.23),(.44,y-.47,mid+.32),.037,IRON,5)
        u.block(.44,y-.48,mid+.09,.74,.51,.34,CHALK,.08)
    elif kind=='logi':
        u.block(-.50,y,mid-.09,w*.65,d*.54,.79,(1,5),.10)
        pitched(u,-.50,y,mid+.65,w*.74,d*.65,top-mid-.66,sw)
        for x in (-w*.28,.07):u.block(x,y-d*.286,mid+.02,.35,.10,.45,(1,13))
        u.beam((half*.42,y,mid-.09),(half*.82,y,top-.21),.14,BARK,4)
        u.beam((half*.72,y-.3,top-.24),(half*.92,y+.3,top-.24),.17,WOOD,4)
    elif kind=='canteen':
        u.block(0,y,mid-.08,w*.77,d*.53,.82,(9,3),.10)
        pitched(u,0,y,mid+.68,d*.69,w*.88,top-mid-.70,4,'wide')
        for x in (-w*.26,0,w*.26):window(u,x,y-d*.277,mid+.07,.37)
        chimney(u,-w*.42,y+.23,mid-.17,1.35,.23)
    elif kind=='smith':
        for x,frac in ((-w*.32,.99),(0,.80),(w*.32,.92)):
            ht=(top-mid)*frac
            u.lathe(x,y,[(mid-.10,.45),(mid+.30,.40),(mid+ht-.25,.30),(mid+ht-.14,.39),(mid+ht,.39)],(2,9),8)
            u.lathe(x,y,[(mid+ht-.03,.29),(mid+ht+.008,.29)],DARK,8)
            u.lathe(x,y,[(mid+.15,.44),(mid+.23,.44)],IRON,8)
        u.block(0,y,mid+.23,w*.87,.22,.18,(8,10))
    else:
        for x,f in ((-w*.33,.72),(0,1),(w*.33,.77)):
            rad=.30 if x else .46
            u.lathe(x,y,[(mid-.06,rad*1.1),(mid+.22,rad),(mid+.30,rad*.8)],GOLD,6)
            crystal(u,x,y,mid+.22,rad,(top-mid-.22)*f,(11,6 if x else 9))
        u.ring(0,y-.05,mid+.66,.51,.62,.10,(8,4),10,True)


def collapsed(p,kind,w,d,sw):
    # Individual wreckage laid into the footprint, leaving negative space
    # between the surviving foundation and the fallen machinery.
    p.block(0,0,0,w*.94,d*.93,.095,SHALE,min(.18,w*.08))
    seed=sum(map(ord,kind))
    for i in range(4):
        x=((i*7+seed)%13/13-.48)*w*.73
        y=((i*11+seed)%17/17-.5)*d*.68
        p.blob(x,y,.08,.115*w,.10*d,.24+.05*(i%3),(2,6+(i+seed)%5),4+(i%2),seed=seed+i)
    for side in (-1,1):
        x=w*(.28 if side==1 else -.30);y=d*(.12 if side==1 else -.20)
        outline=[(x-.16*w,y-.07*d,.15),(x+.10*w,y-.10*d,.20),(x+.16*w,y+.05*d,.39),(x-.09*w,y+.07*d,.48)]
        p.polygon(outline,.055,(10,sw if side==1 else max(0,sw-1)))
    if kind in ('lumber','ironmine','logi'):
        if kind=='lumber':
            for j in range(3):
                x=(j-1)*.36
                p.beam((x-.55,-.6,.23),(x+.32,.68,.43),.16,BARK,7)
                p.beam((x-.55,-.60,.23),(x-.56,-.62,.23),.126,(1,4),7)
        else:
            p.block(.12,-.18,.31,1.22,.75,.24,WOOD,.06)
            for xx in (-.38,.56):
                p.beam((xx,-.72,.30),(xx,-.51,.30),.24,IRON,7)
                p.beam((xx,.11,.30),(xx,.32,.30),.24,IRON,7)
            if kind=='ironmine':p.blob(.13,-.18,.50,.40,.26,.23,(8,9),6)
            else:p.block(.12,-.12,.54,.69,.43,.22,(1,5))
    elif kind in ('smith','forge'):
        if kind=='smith':anvil(p,0,-.20,.10)
        else:
            p.ring(0,-.18,.13,.42,.63,.14,(8,9),10)
            p.lathe(.28,.36,[(.10,.28),(.32,.35),(.65,.25)],(2,12),6)
    elif kind in ('crystalw','magic','gate','dungeon'):
        if kind in ('gate','magic'):p.ring(0,0,.21,.69,.83,.13,GOLD,12)
        for j in range(3 if kind!='dungeon' else 2):
            x=(j-1)*.49
            p.beam((x,0,.26),(x+.47,.57,.44+j*.06),.19,(11,7+j),5,tip=.028)
        if kind=='dungeon':p.panel(0,-.65,.14,[(-.75,0),(.66,0),(.59,.23),(-.30,.49),(-.63,.35)],.32,(7,10))
    elif kind in ('house','canteen','shop'):
        if kind=='canteen':
            p.lathe(0,-.32,[(.09,.34),(.21,.49),(.50,.51),(.56,.41)],(5,8),9)
            for x in (-.47,.47):p.ring(x,-.34,.40,.09,.14,.06,IRON,7,True)
        elif kind=='shop':
            for j in range(3):p.block((j-1)*.43,-.27,.24,.39,.75,.12,(10,2 if j%2 else 5))
            p.beam((-.59,-.58,.31),(.64,-.43,.52),.07,WOOD,4)
        else:
            p.block(.36,.16,.10,.55,.45,.53,(2,8),.055)
            p.block(.32,.20,.60,.59,.50,.10,(2,4))
    elif kind=='farm':
        p.ring(.02,.16,.24,.52,.72,.11,WOOD,10)
        for j in range(5):
            a=j*tau/5
            p.beam((.02,.16,.33),(.02+.64*cos(a),.16+.64*sin(a),.36),.057,BARK,4)
        timber(p,(-.85,-.43,.13),(.69,-.49,.26),.10)
    elif kind=='quarry':
        for x,y,z,a in ((-.53,-.28,.10,.70),(.37,.03,.12,.58),(-.40,-.23,.35,.42)):
            p.block(x,y,z,a,a*.72,.24,CHALK,.055)
        p.beam((-.78,.45,.17),(.70,.45,.47),.10,BARK,4)
    elif kind=='barracks':
        for x in (-.60,.02,.64):
            p.beam((x-.49,-.55,.17),(x+.39,.58,.43),.065,WOOD,5)
            p.beam((x+.39,.58,.43),(x+.59,.81,.52),.12,(8,6),4,tip=.01)
        p.beam((-.69,-.75,.24),(-.10,-.04,.40),.37,(8,9),6)
    else:
        p.lathe(-.23,.15,[(.10,.73),(.32,.69),(.54,.51)],(2,6),6)
        for j in range(4):
            a=j*tau/4
            p.block(-.23+.53*cos(a),.15+.53*sin(a),.49,.26,.25,.27,(2,3))
        p.beam((-.72,-.55,.12),(.85,-.39,.42),.07,GOLD,6)
        p.polygon([(.35,-.42,.38),(.91,-.43,.44),(1.16,-.73,.25),(.58,-.78,.19)],.04,(12,5) if kind=='ai_base' else (4,8))


def pilot_ruin(part,kind,w,d,sw):
    wreck=Part('Ruin')
    collapsed(wreck,kind,w,d,sw)
    for face,swatch in wreck.faces:part.solid(face,[(0,1,2)],swatch)


def house(m):
    b,t,u=[m.part(k) for k in ('Base','T2_Add','T3_Add')]
    foundation(b,2.81,2.82)
    b.block(0,.18,.20,2.42,2.10,1.20,(9,4),.07)
    for s in (-1,1):
        b.block(s*1.07,.16,.22,.13,2.13,1.19,BARK)
        b.block(s*1.10,-.91,.22,.13,.16,1.21,BARK)
    entrance(b,-.40,-.94,.77,1.10);window(b,.65,-.92,.62,.50)
    pitched(b,0,.14,1.40,2.70,2.37,.72,4)
    chimney(b,.91,.53,1.23,1.04,.17)
    t.block(0,.20,1.58,2.28,2.00,1.04,(9,3),.07)
    for s in (-1,1):
        t.block(s*1.03,.17,1.63,.13,2.05,.99,BARK)
        t.beam((s*1.03,-.82,1.71),(s*.58,-.82,2.54),.058,WOOD,4)
        window(t,.57*s,-.83,2.03,.40)
        t.block(.57*s,-1.02,1.94,.59,.26,.16,WOOD)
        for j in (-1,0,1):t.lathe(.57*s+j*.15,-1.02,[(2.09,.068),(2.18,.086),(2.22,.04)],(3,5+j),5)
    pitched(t,0,.20,2.57,2.68,2.44,.85,11)
    u.block(.13,.44,2.74,1.87,1.47,.92,(2,5),.08)
    pitched(u,.13,.42,3.59,2.21,1.88,.64,11)
    u.block(.13,-.48,2.71,1.03,.71,.62,(9,2),.04)
    pitched(u,.13,-.48,3.27,1.22,.94,.46,10)
    window(u,.13,-.86,2.88,.34)
    u.block(-.08,-1.00,2.57,1.83,.60,.14,BARK)
    for j in range(6):u.block(-.90+j*.33,-1.24,2.66,.069,.07,.38,WOOD)
    u.block(-.08,-1.24,3.02,1.80,.08,.09,GOLD)
    u.panel(.82,-1.27,2.00,[(-.15,.70),(.15,.70),(.15,.15),(0,0),(-.15,.15)],.045,(12,5))
    collapsed(m.part('Ruin'),'house',2.8,2.8,4)


def paddy(p,x,y,w,d,z,plants=True):
    p.block(x,y,z,w,d,.087,(1,9),.10)
    p.block(x,y,z+.065,w-.12,d-.15,.035,(6,5),.08)
    if plants:
        for i in range(4):
            xx=x+(i/3-.5)*(w-.46)
            p.block(xx,y,z+.098,.080,d*.74,.047,(3,7))
            for j in (-1,0,1):
                yy=y+j*d*.27
                p.face([(xx-.055,yy,z+.13),(xx-.12,yy+.015,z+.36),(xx+.025,yy+.04,z+.13)],(3,5+i%2))
                p.face([(xx-.03,yy+.05,z+.13),(xx+.12,yy+.07,z+.33),(xx+.07,yy+.10,z+.13)],(3,6+i%2))


def farm(m):
    b,t,u=[m.part(k) for k in ('Base','T2_Add','T3_Add')];crop=m.part('Crop')
    b.block(0,0,0,5,5,.105,(1,6),.20)
    for s in (-1,1):paddy(crop,s*1.15,-.98,2.13,2.30,.095)
    for j in (-1,0,1):
        b.block(j*.31,-2.31,.10,.26,.30,.08,(2,6))
    b.block(-1.95,.69,.10,.12,.13,1.35,BARK)
    b.beam((-2.36,.69,1.12),(-1.54,.69,1.22),.07,WOOD,4)
    b.panel(-1.95,.64,.61,[(-.46,.61),(-.20,.66),(.15,.67),(.41,.54),(.30,.40),(.16,.47),(.22,0),(-.18,.055),(-.14,.45),(-.35,.40)],.10,(9,4))
    b.blob(-1.95,.69,1.25,.18,.16,.29,(4,7),6)
    b.lathe(-1.95,.69,[(1.51,.30),(1.55,.31),(1.70,.11)],(4,6),7)
    for s in (-1,1):paddy(t,s*1.15,1.18,2.13,2.00,.10)
    for y in (-2,-.72,.70,2.10):
        for s in (-1,1):t.block(s*2.36,y,.13,.13,.14,.45,WOOD)
    for s in (-1,1):t.block(s*2.36,.04,.42,.087,4.30,.115,BARK)
    t.block(.98,1.29,.18,1.20,1.21,.83,(1,6),.05)
    pitched(t,.98,1.29,.98,1.52,1.43,.43,3)
    t.panel(.97,.67,.22,[(-.27,0),(.27,0),(.27,.63),(-.27,.63)],.07,(1,11))
    u.block(-1.03,1.18,.18,1.79,1.65,.41,(2,7),.12)
    paddy(u,-1.04,1.18,1.76,1.62,.55)
    for x in (.60,1.46):u.block(x,1.30,.90,.15,.96,.69,BARK)
    u.lathe(1.03,1.30,[(1.32,.65),(1.60,.71),(2.16,.70)],(1,5),7)
    u.lathe(1.03,1.30,[(2.14,.83),(2.27,.76),(2.70,.09)],(10,4),7)
    millwheel(u,-.13,.70,1.07,.92)
    for s in (-1,1):u.beam((-.13+s*.49,.66,.24),(-.13,.66,1.08),.11,BARK,4)
    collapsed(m.part('Ruin'),'farm',5,5,4)


def build(aid):
    import fortifications_h as old
    m=Model(aid,'buildings');kind=aid.removeprefix('bld_')
    if kind=='house':house(m)
    elif kind=='farm':farm(m)
    elif kind=='wall_lv3':
        old.wall(m,3);p=m.part()
        for x in (-1.29,1.29):
            p.loft([[(x+a,b,z) for a,b in ((-w,-d),(w,-d),(w,d),(-w,d))] for z,w,d in ((0,.21,.42),(.22,.21,.42),(1.23,.14,.29),(1.52,.14,.28))],(8,7))
        for x in (-.89,0,.89):p.block(x,0,1.71,.49,.42,.31,(8,9))
    else:
        if kind=='ai_base':
            old.stronghold(m);w,d,sw=11.8,7,12
        elif kind in ('gate','dungeon'):
            old.portal(m,kind);w,d,sw=(3.62,2.58,11) if kind=='gate' else (5.96,3.88,11)
        else:
            old.commercial(m,kind)
            w,d,h,rise,sw=COTTAGES[kind];w+=.55;d+=1.19
            if kind in TRADE:upper(m,kind)
        m.parts.pop('Ruin')
        collapsed(m.part('Ruin'),kind,w,d,sw)
    return m.save()
