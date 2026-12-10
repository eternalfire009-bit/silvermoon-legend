"""Iron works: timber-framed adit, ore cart, headframe and large winding wheel."""
from pathlib import Path
import sys
sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from h_architecture import *
from district_pass2_h import pilot_ruin

BUDGET=2500

def design(p):
    base,two,three=p["Base"],p["T2_Add"],p["T3_Add"]
    base.block(0,0,0,4.58,4.18,.17,SLATE,.35)
    # Mountain side at the back; entrance on the south (-Y) wall.
    base.cut_roof(-.23,.46,[(.17,3.63,2.71),(.74,3.47,2.59),
                              (1.63,2.89,2.04),(2.31,2.1,1.33)],(2,11))
    base.block(-.28,-.82,.16,2.39,.18,1.95,DARK,.18)
    for x in (-1.53,.97):
        base.beam((x,-.95,.17),(x*.90,-.94,2.22),.31,WOOD,.35)
    base.block(-.26,-.94,1.98,2.91,.43,.43,WOOD,.08)
    base.cut_roof(-.25,.21,[(2.41,3.47,2.83),(2.51,3.49,2.85),(2.95,2.62,1.74)],
                  (10,14))
    # Rails guide the eye from the cart into the adit.
    for y in (-1.81,-1.36,-.91):
        base.block(-.25,y,.17,1.64,.18,.13,WOOD,0)
    for x in (-.78,.28):
        base.block(x,-1.39,.29,.11,1.23,.10,IRON,0)
    # Orange-red hopper on its iron undercarriage; four exposed wheels.
    for x in (-.77,.27):
        for y in (-1.70,-1.14):
            base.beam((x-.08,y,.56),(x+.08,y,.56),.41,IRON,.39)
    base.cut_roof(-.25,-1.42,[(.52,.97,.68),(.69,1.23,.90),(1.14,1.40,1.05)],(5,6))
    base.block(-.25,-1.42,1.13,1.44,1.06,.12,IRON)
    for x,y,h,s in [(-.56,-1.47,.39,.25),(-.12,-1.40,.52,.29),(.15,-1.63,.28,.19)]:
        base.round(x,y,[(1.24,s*.74),(1.24+h*.5,s),(1.24+h,s*.26)],(8,4),5)
    base.round(1.69,-.82,[(.17,.10),(2.79,.08)],WOOD,6)
    p["FlagCloth"].panel(1.66,-.86,2.00,[(-.03,.04),(-.63,.22),(-.45,.47),(-.63,.67),(-.03,.78)],.08,SKIN)
    # A-frame hoist with two legs. The big wheel is open in the middle.
    for y in (-.41,1.12):
        for x in (-1,1):
            two.beam((-.31+x*1.37,y,.35),(-.31+x*.43,y,3.42),.24,TIMBER)
        two.beam((-1.36,y,1.03),(.44,y,2.69),.17,WOOD)
    two.block(-.31,.35,3.25,1.55,1.98,.28,WOOD)
    cx,cy,cz=-.31,-.49,3.65
    def wheel_point(i):
        angle=i*TAU/10
        return (cx+.68*math.cos(angle),cy,cz+.68*math.sin(angle))
    for i in range(10):
        three.beam(wheel_point(i),wheel_point(i+1),.16,(8,6))
        if not i%2:
            three.beam((cx,cy,cz),wheel_point(i),.13,(8,10))
    three.beam((cx,cy-.12,cz),(cx,1.22,cz),.23,BRASS)
    three.beam((cx+.57,cy,cz+.28),(cx+.60,cy,1.43),.075,IRON)
    # A mobile lamp on the highest frame (emissive, no cast light baked into mesh).
    three.round(1.42,-.68,[(1.73,.16),(1.85,.22),(2.12,.18),(2.22,.11)],(11,0),6)
    pilot_ruin(p["Ruin"],"ironmine",4.49,4.10,13)

if __name__=="__main__":
    build("bld_ironmine",BUDGET,design)
