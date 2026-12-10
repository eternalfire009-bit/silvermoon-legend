"""Silvermoon citadel. Four corner bastions and a stepped gold keep."""
from pathlib import Path
import sys
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from h_architecture import *
from district_pass2_h import pilot_ruin

BUDGET=5000

def turret(part,x,y,r,h,cap):
    part.round(x,y,[(.18,r*1.15),(.56,r*1.15),(.8,r),(.77*h,r*.88),
                    (.77*h+.24,r),(h,r)],STONE,6,math.pi/6)
    part.round(x,y,[(h-.32,r),(h-.20,r*1.14),(h,r*1.14)],LIMESTONE,6,math.pi/6)
    part.round(x,y,[(h,r*1.22),(h+.16,r*1.22),(h+.85,r*.77),
                    (h+1.8,.05)],(10,cap),6,math.pi/6)
    part.slit(x,y-r*.925-.03,h*.49,.22*r,.91)

def design(p):
    base,two,three=p["Base"],p["T2_Add"],p["T3_Add"]
    base.block(0,0,0,7.2,6.9,.32,SLATE,.45)
    base.block(0,.12,.32,5.55,5.12,3.45,STONE,.28)
    base.block(0,.12,.42,5.7,5.28,.35,LIMESTONE,.3)
    base.block(0,.12,3.48,5.83,5.45,.42,LIMESTONE,.26)
    base.cut_roof(0,.12,[(3.9,6.18,5.8),(4.11,6.18,5.8),(5.45,3.28,3.0)],(10,2))
    base.cut_roof(0,.12,[(5.34,3.65,3.36),(5.47,3.65,3.36),(6.63,.35,.35)],(10,0))
    for x in (-2.3,2.3):
        base.block(x,-2.43,.75,.51,.32,2.78,LIMESTONE)
        base.slit(x*.6,-2.47,1.87,.50,1.24)
    base.door(0,-2.46,.40,1.79,2.66)
    for i in range(3):
        base.block(0,-3.46+i*.26,.01,2.16-i*.09,.39,.12+i*.12,LIMESTONE)
    # Tall pennant that remains visible even before the rear donjon is purchased.
    base.round(0,.12,[(6.05,.14),(8.70,.11)],BRASS,8)
    flag=p["FlagCloth"]
    flag.panel(0,.11,7.52,[(.09,.02),(.61,.14),(1.08,.08),(1.66,.28),(1.23,.65),
                           (1.66,.98),(1.06,.77),(.55,.81),(.09,.92)],.13,(12,5))
    for x in (-2.85,2.85):
        turret(two,x,-2.02,.85,3.25,2)
    for x in (-2.65,2.65):
        turret(three,x,2.15,.91,4.68,0)
    # Rear keep grows from the lower gold roof, with a lantern and tall spire.
    three.block(0,1.18,4.28,2.74,2.35,2.88,STONE,.16)
    three.block(0,1.18,6.71,2.87,2.51,.44,LIMESTONE,.16)
    for x in (-.53,.53):
        three.slit(x,-.04,5.63,.48,1.08)
    three.cut_roof(0,1.18,[(7.15,3.22,2.9),(7.38,3.22,2.9),(8.51,1.53,1.4),
                          (9.56,.30,.26)],(10,1))
    three.round(0,1.18,[(9.51,.13),(10.14,.14),(10.28,.25),(10.67,.04)],BRASS,8)
    pilot_ruin(p["Ruin"],"main",7.18,7.18,1)

if __name__=="__main__":
    build("bld_main",BUDGET,design)
