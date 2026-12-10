"""Trade-district rooflines and street silhouettes, authored per workshop."""
from math import cos,sin,pi
from town_workshop_h import roof, timber
from world_mesh_h import BARK, WOOD, IRON, STONE, GOLD, CHALK


def pitched(p,x,y,z,w,d,h,sw,axis='long',hip=.15):
    # Two tiled roof planes and an actual triangular pediment; front = -Y.
    def xyz(a,b,v):
        return (x+a,y+b,z+v) if axis=='long' else (x+b,y+a,z+v)
    aw=w/2;ad=d/2
    for side in (-1,1):
        v0=0 if side==1 else 1
        for j in range(3):
            t=j/3; u=(j+1)/3
            pts=[xyz(side*aw*(1-t),-ad+t*hip,h*t),xyz(side*aw*(1-t),ad-t*hip,h*t),
                 xyz(side*aw*(1-u),ad-u*hip,h*u),xyz(side*aw*(1-u),-ad+u*hip,h*u)]
            if side==-1:pts.reverse()
            if axis!='long':pts.reverse()
            p.polygon(pts,.10,(10,min(15,max(0,sw+(j%2)-v0))))
    for s in (-1,1):
        b=s*(ad-.16)
        p.face([xyz(-aw*.93,b,0),xyz(0,b,h*.96),xyz(aw*.93,b,0)],(1,7))
        p.face([xyz(aw*.93,b,0),xyz(0,b,h*.96),xyz(-aw*.93,b,0)],(1,7))
        timber(p,xyz(-aw*.94,b,.025),xyz(0,b,h*.98),.087,WOOD)
        timber(p,xyz(aw*.94,b,.025),xyz(0,b,h*.98),.087,WOOD)
    timber(p,xyz(0,-ad+hip,h),xyz(0,ad-hip,h),.105,(10,max(0,sw-2)))


def street(p,t,u,kind,w,d,h,rise,sw):
    face=.16-d/2
    if kind=='shop':
        roof(p,0,.16,h+.16,w+.34,d+.36,rise,sw,.24)
        # A true, high dormer becomes the T2 merchant's clock and bell lantern.
        t.block(-.76,-.27,h+.64,.91,.79,.78,(9,4),.045)
        pitched(t,-.76,-.27,h+1.41,1.10,1.03,.49,sw)
        t.beam((-.76,-.70,h+1.04),(-.76,-.75,h+1.04),.24,GOLD,12)
        t.beam((-.76,-.756,h+1.04),(-.76,-.77,h+1.04),.165,(6,11),10)
        u.lathe(.71,.17,[(h+rise-.20,.24),(h+rise+.39,.24)],(8,5),6)
        u.lathe(.71,.17,[(h+rise+.35,.35),(h+rise+.61,.21),(h+rise+.83,.045)],(10,1),6)
    elif kind=='lumber':
        pitched(p,-.59,.14,h+.13,w*.83,d+.43,rise+.22,3)
        roof(p,w*.33,.17,h-.08,w*.36,d+.42,.53,3,.04)
        # Ventilated triangular sawmill gable.
        for i in range(-2,3):p.block(-.59+i*.125,face-.13,h+.24,.066,.08,.40-.09*abs(i),IRON)
        for y in (.36,.70):
            p.beam((w*.23,y,h+.31),(w*.52,y,h+.05),.10,WOOD,4)
    elif kind=='quarry':
        # Large loading gantry and a low, offset shelter leave the quarried blocks exposed.
        pitched(p,-.64,.16,h+.06,w*.78,d+.29,rise-.20,13,'long',.03)
        p.block(w*.35,.1,h+.08,.80,d*.84,.14,STONE,.06)
        for y in (face+.11,.16+d*.41):
            p.block(w*.40,y,h+.15,.23,.22,1.13,WOOD)
        p.block(w*.40,.16,h+1.23,.27,d*.91,.25,BARK)
        for y in (.03,.56):
            p.beam((w*.40,y,h+1.21),(w*.24,y,h+.54),.07,IRON,5)
        for j in range(2):
            p.block(w*.26,-.29+j*.37,h+.19,.49,.33,.36,(2,5+j),.05)
    elif kind=='smith':
        pitched(p,0,.16,h+.14,d+.35,w+.38,rise-.15,14,'wide',.10)
        # The weapon shop's broad sword hangs from a raised ridge saddle.
        p.block(.60,.16,h+rise+.05,.66,.31,.19,(8,8),.06)
        p.panel(.6,.025,h+rise+.16,[(-.10,0),(.10,0),(.145,.57),(0,.90),(-.145,.57)],.14,(8,2))
        p.block(.60,.04,h+rise+.26,.54,.17,.10,GOLD,.04)
        for s in (-1,1):t.beam((.60+.62*s,.16,h+rise-.19),(.60,.16,h+rise+.18),.075,(10,13),4)
    elif kind=='forge':
        # A round kiln emerges from one end of a charcoal shed.
        pitched(p,.85,.14,h+.10,w*.64,d+.39,rise*.65,15,'long',.04)
        px=-.88; py=.32
        p.lathe(px,py,[(h-.22,1.13),(h+.19,1.19),(h+.51,1.01),(h+.88,.66),(h+1.11,.34)],(2,11),10)
        for j in range(3):
            z=h+.11+j*.22;rad=1.19-.14*j
            p.lathe(px,py,[(z,rad),(z+.09,rad-.025)],(8,7),10)
        for j in range(3):
            x=px+(j-1)*.36
            p.block(x,py-.95,h+.23,.15,.16,.30,(11,3),.05)
    elif kind=='crystalw':
        # Beacon roof on a chamfered drum, with a ring of blue condenser fins.
        p.block(0,.16,h+.11,w+.26,d+.31,.16,(10,10),.30)
        p.lathe(0,.16,[(h+.20,1.18,1.0),(h+.65,1.09,.92),(h+.98,.78,.69),(h+rise+.25,.31,.29)],(10,10),8,pi/8)
        for i in range(6):
            a=i*pi/3
            p.beam((1.1*cos(a),.16+.95*sin(a),h+.46),(.49*cos(a),.16+.42*sin(a),h+rise+.13),.074,(10,8),4)
    elif kind=='canteen':
        pitched(p,0,.16,h+.12,d+.40,w+.47,rise-.05,4,'wide',.12)
        # Recessed steam vent along the ridge and a warm copper kettle with twin handles.
        px=.85;py=.18;z=h+rise-.03
        p.lathe(px,py,[(z,.21),(z+.18,.43),(z+.40,.42),(z+.50,.29)],(5,8),9)
        p.lathe(px,py,[(z+.49,.35),(z+.60,.26),(z+.66,.09)],(8,4),9)
        for i in (-1,1):p.ring(px+i*.37,py,z+.32,.10,.15,.065,(8,5),8,True)
    else:
        # Timber freight hall with a gambrel roof. A winch projects from the upper loft.
        z=h+.10
        for side in (-1,1):
            path=[(w*.55,0),(w*.38,rise*.73),(w*.15,rise)]
            for j,((a,b),(c,e)) in enumerate(zip(path,path[1:])):
                pts=[(side*a,face-.13,z+b),(side*a,face+d+.13,z+b),(side*c,face+d+.13,z+e),(side*c,face-.13,z+e)]
                if side<0:pts.reverse()
                p.polygon(pts,.09,(10,sw+j))
        p.block(0,.16,z+rise-.06,w*.31,d+.29,.11,(10,sw))
        p.panel(0,face-.095,z,[(-w*.50,0),(w*.50,0),(w*.37,rise*.68),(w*.15,rise*.96),(-w*.15,rise*.96),(-w*.37,rise*.68)],.19,(1,7))
        p.block(0,face-.15,z+.26,.67,.08,.54,(1,11))
        for s in (-1,1):
            timber(p,(s*.31,face-.22,z+.28),(-s*.31,face-.22,z+.75),.064,WOOD)
        p.block(0,face-.19,z+.89,.13,.56,.13,IRON)
