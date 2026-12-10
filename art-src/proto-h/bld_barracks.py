"""Timber drill hall, ridged tiled gable and a three-lance standard."""
from pathlib import Path
import sys
sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from h_architecture import *
from district_pass2_h import pilot_ruin

BUDGET=3000

def design(p):
    base,two,three=p["Base"],p["T2_Add"],p["T3_Add"]
    base.block(0,0,0,6.22,4.50,.25,SLATE,.24)
    base.block(0,.12,.25,5.5,3.28,.42,STONE)
    base.block(0,.12,.67,5.36,3.2,1.74,(1,5))
    # Long eaves, clipped hipped ends and a second course at the ridge.
    base.cut_roof(0,.12,[(2.36,6.10,3.92),(2.52,6.12,3.94),
                         (3.66,4.92,1.04),(3.96,4.44,.14)],(10,6))
    base.cut_roof(0,.12,[(3.16,5.54,2.38),(3.25,5.54,2.38),
                           (3.70,4.91,1.0),(3.98,4.43,.18)],(10,4))
    base.block(0,-1.52,2.02,5.39,.17,.23,TIMBER,0)
    for x in (-2.47,-1.15,1.15,2.47):
        base.block(x,-1.52,.59,.21,.24,1.81,TIMBER,0)
    for side in (-1,1):
        base.beam((side*1.24,-1.58,.82),(side*2.4,-1.58,1.99),.19,TIMBER,.13)
        base.block(side*2.67,.1,1.53,.13,3.22,.20,TIMBER,0)
    base.door(0,-1.50,.25,1.64,1.99)
    # Three polearms always visible on the near-left training rack.
    for i,x in enumerate((-2.45,-2.04,-1.63)):
        h=(3.09,3.48,3.18)[i]
        base.round(x,-1.99,[(.19,.064),(h-.45,.064)],WOOD,6)
        base.round(x,-1.99,[(h-.52,.061),(h-.38,.154),(h,.012)],(8,3),4)
    base.block(-2.04,-1.99,.91,1.23,.17,.16,TIMBER)
    base.round(2.61,-1.59,[(.23,.10),(3.67,.07)],TIMBER,6)
    p["FlagCloth"].panel(2.58,-1.62,2.76,[(-.04,.02),(-.76,.22),(-.49,.54),(-.80,.78),(-.04,.90)],.08,SKIN)
    # Reinforced camp: shield and sword rack, braced buttresses front and back.
    for x in (-2.6,2.6):
        for y in (-1.52,1.61):
            two.block(x,y,.25,.45,.56,.59,LIMESTONE)
            two.beam((x*1.04,y*1.11,.78),(x*.96,y*.92,2.26),.23,TIMBER)
    shield=[(-.37,.61),(-.33,.22),(0,-.12),(.33,.22),(.37,.61),(0,.79)]
    for x in (1.4,2.16):
        two.panel(x,-1.76,.85,shield,.13,BRASS)
        two.panel(x,-1.9,.90,[(a*.76,b*.8) for a,b in shield],.045,(6,12))
    # The T3 watch belfry breaks the roofline; openings remain open on all sides.
    three.block(-.48,.35,3.53,1.33,1.04,.31,LIMESTONE)
    for x in (-1.05,.09):
        for y in (-.03,.73):
            three.block(x,y,3.81,.16,.16,1.12,TIMBER,0)
    three.round(-.48,.35,[(4.10,.27),(4.26,.21),(4.53,.15)],BRASS,8)
    three.cut_roof(-.48,.35,[(4.85,1.63,1.44),(5.01,1.63,1.44),(5.67,.25,.20)],(10,5))
    pilot_ruin(p["Ruin"],"barracks",6.09,4.24,2)

if __name__=="__main__":
    build("bld_barracks",BUDGET,design)
