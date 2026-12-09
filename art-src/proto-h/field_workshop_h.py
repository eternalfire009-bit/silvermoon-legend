"""Model generators for the harvestable objects, heraldry and dungeon rewards."""
from math import pi, cos, sin, radians
from world_mesh_h import Model, BARK, WOOD, GOLD, IRON, STONE, DARK
from flora_h import plant
from stonework_h import rock, crystalgarden, marrow, ruins, ritual, deposits, column


def banner(m):
    shaft=m.part()
    shaft.lathe(-.36,0,[(0,.25),(.13,.27),(.24,.13),(4.50,.073),(4.72,.033)],(1,9),7)
    shaft.beam((-.50,0,4.18),(.94,0,4.18),.07,GOLD,6)
    shaft.lathe(-.36,0,[(4.41,.09),(4.51,.17),(4.76,.025)],GOLD,5)
    cloth=m.part('Cloth')
    for j in range(4):
        x=-.27+j*.31
        za=3.33+.12*cos(j*.9);zb=3.33+.12*cos((j+1)*.9)
        ya=.07*sin(j*1.9);yb=.07*sin((j+1)*1.9)
        outline=[(x,ya,za),(x+.31,yb,zb),(x+.31,yb,4.14),(x,ya,4.14)]
        front=[(a,b-.025,c) for a,b,c in outline];back=[(a,b+.025,c) for a,b,c in outline]
        cloth.loft([back,front],(12,5+j%2))
        shaft.beam((x,ya,4.12),(x,0,4.20),.025,GOLD,5)


def chest(m):
    p=m.part('Body')
    xext=.67;yext=.41
    p.block(0,0,0,xext*2,yext*2,.50,(1,8),.045)
    for z in (0,.39):
        p.block(0,0,z,1.39,.85,.105,IRON,.04)
    for x in (-.48,.48):
        p.block(x,0,.07,.115,.86,.40,GOLD)
    p.block(0,0,.486,1.18,.66,.025,(1,14),.035)
    p.block(0,-.45,.29,.16,.08,.24,GOLD,.04)
    p.ring(0,-.50,.38,.045,.067,.022,(8,4),8,True)
    hinge=(0,.385,.486)
    lid=m.part('Lid',hinge)
    for j in range(7):
        x=-.67+j*.19
        # Arched transverse slats with bronze reinforcement strips.
        outline=[(x,-.40,.50),(x,.40,.50),(x,.38,.68),(x,.22,.81),(x,-.13,.84),(x,-.36,.72)]
        # Cross-section normal along +X.
        rings=[[(a+u,b,c) for a,b,c in outline] for u in (0,.185)]
        lid.loft(rings,(8,5) if j in (1,5) else (1,5+(j%2)))
    for x in (-.48,.48):
        lid.beam((x-.10,.402,.49),(x+.10,.402,.49),.068,GOLD,8)
    # Open away from the player around the back seam; hold at full extension.
    times=[0,4/30,12/30,22/30,26/30,1]
    m.animation=('Open','Lid',times,[(sin(radians(-a)/2),0,0,cos(radians(-a)/2)) for a in (0,2,66,107,102,102)])


def loot(p,aid):
    if aid=='drop_coin':
        p.lathe(0,0,[(0,.30),(.035,.35),(.14,.35),(.165,.30)],(4,6),11)
        p.ring(0,0,.165,.245,.29,.012,(11,0),12)
        p.lathe(0,0,[(.167,.18,.15),(.196,.13,.11)],(4,2),4,pi/4)
    elif aid=='drop_gear':
        p.lathe(0,0,[(0,.23,.18),(.10,.34,.24),(.29,.35,.26),(.43,.22,.17),(.52,.11,.09),(.65,.20,.15)],(12,6),8,cap=(1,11))
        p.lathe(0,0,[(.43,.21,.17),(.49,.17,.14)],GOLD,8)
        for s in (-1,1):
            p.beam((.045*s,-.15,.47),(.16*s,-.26,.29),.032,(1,6),4)
    elif aid=='drop_potion':
        p.lathe(0,0,[(0,.15),(.08,.23),(.29,.23),(.39,.105),(.48,.077)],(12,4),9)
        p.lathe(0,0,[(.40,.11),(.48,.11)],(4,5),8)
        p.lathe(0,0,[(.48,.075),(.56,.082),(.572,.070)],(1,7),7)
        p.panel(.03,-.226,.15,[(-.06,0),(.03,.01),(.06,.11),(-.036,.08)],.015,(9,1))
    elif aid=='proj_arrow':
        p.beam((0,.34,.092),(0,-.31,.092),.026,(1,6),6)
        p.beam((0,-.26,.092),(0,-.48,.092),.088,(8,3),4,tip=.003)
        for i in range(3):
            a=i*2*pi/3
            pts=[(0,.16,.092),(.082*cos(a),.33,.092+.082*sin(a)),(.091*cos(a),.42,.092+.091*sin(a)),(0,.37,.092)]
            thin=[(x+.009*sin(a),y,z-.009*cos(a)) for x,y,z in pts]
            p.loft([pts,thin],(9,2))
    else:
        p.lathe(0,-.05,[(0,.06),(.08,.18),(.21,.215),(.37,.12),(.42,.04)],(11,10),8)
        p.beam((0,.05,.18),(0,.36,.15),.13,(7,7),6,tip=.025)


def sign(p,lod):
    if lod:
        p.lathe(0,0,[(0,.11),(1.60,.11)],BARK,3)
        p.block(0,0,1.14,.87,.11,.30,WOOD)
        return
    p.block(0,0,0,.17,.17,1.61,BARK)
    p.panel(0,-.105,1.16,[(-.49,0),(.27,0),(.47,.16),(.28,.30),(-.49,.30)],.14,(1,5))
    if not lod:
        p.panel(.06,.06,.81,[(-.49,.11),(-.32,0),(.37,0),(.37,.25),(-.33,.25)],.13,(1,8))
        for z in (1.25,1.40):p.beam((-.07,-.11,z),(-.07,-.14,z),.030,IRON,5)


def build(aid):
    m=Model(aid,'props')
    if aid=='flag_territory':banner(m)
    elif aid=='chest_dungeon':chest(m)
    elif aid.startswith(('drop_','proj_')):loot(m.part(),aid)
    elif aid in ('throne_altar','lair_stones'):ritual(m.part(),aid)
    elif aid in ('node_iron','node_stone'):deposits(m.part(),aid)
    elif aid=='node_wood':plant(m.part(),aid)
    elif aid.startswith(('column_','spire_')) or aid=='node_crystal':
        if aid.startswith('column_'):column(m.part(),aid.endswith('_b'))
        else:crystalgarden(m.part(),aid,False)
    else:
        for low in (False,True):
            p=m.part('LOD1' if low else 'Body')
            if aid.startswith('rock_'):rock(p,aid[5:],low)
            elif aid in ('pebbles','boulder_big'):rock(p,'pebbles' if aid=='pebbles' else 'big',low)
            elif aid in ('crystal_deco','obsidian_shard'):crystalgarden(p,aid,low)
            elif aid in ('bone_pile','ribcage'):marrow(p,aid,low)
            elif aid.startswith('ruin_'):ruins(p,aid,low)
            elif aid=='signpost':sign(p,low)
            else:plant(p,aid,low)
    return m.save()
