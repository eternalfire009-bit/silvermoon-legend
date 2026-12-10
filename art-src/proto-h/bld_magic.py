"""The single magic shop: a violet pinacle with a suspended astral lens."""
from pathlib import Path
import sys
sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from h_architecture import *
from district_pass2_h import pilot_ruin

BUDGET=3000

def design(p):
    base,two,three=p["Base"],p["T2_Add"],p["T3_Add"]
    a=math.pi/8
    base.round(0,0,[(0,2.20),(.22,2.20),(.44,2.05),(.61,2.05)],SLATE,8,a)
    base.round(0,0,[(.61,1.80),(1.03,1.63),(3.73,1.30),
                     (4.21,1.66),(4.51,1.66)],(2,4),8,a)
    base.round(0,0,[(.61,1.83),(.78,1.83),(.90,1.72)],(7,10),8,a)
    base.round(0,0,[(3.73,1.41),(3.91,1.60),(4.04,1.60)],(4,6),8,a)
    base.round(0,0,[(4.46,1.64),(4.55,1.83),(4.83,1.83)],(7,10),8,a)
    base.round(0,0,[(4.83,2.19),(5.00,2.19),(5.29,1.72),(5.97,1.45),
                     (6.43,.95)],(10,10),8,a)
    base.round(0,0,[(6.29,1.14),(6.40,1.14),(6.95,.72),(7.63,.22)],(10,8),8,a)
    base.round(0,0,[(7.58,.30),(7.74,.38),(7.87,.20)],BRASS,8,a)
    base.round(0,0,[(7.82,.045),(8.10,.39),(8.27,.37),(8.65,.025)],(11,9),8,a)
    base.door(0,-1.51,.29,1.14,2.16,(7,12))
    for side in (-1,1):
        base.block(side*1.04,-1.14,2.59,.37,.20,.9,(7,9),.13)
        base.panel(side*1.04,-1.28,2.68,[(-.11,.40),(0,.70),(.11,.40),(0,.07)],.06,(11,8))
    base.beam((1.26,-.49,3.75),(1.98,-.58,4.25),.11,BRASS)
    p["FlagCloth"].panel(1.70,-.62,3.22,[(-.20,.85),(.19,1),(.19,.18),(-.05,0),(-.20,.17)],.08,SKIN)
    # Four sculpted flying buttresses read as a star from overhead.
    for index in range(4):
        angle=TAU*(index+.5)/4
        dx,dy=math.cos(angle),math.sin(angle)
        inner=(dx*1.31,dy*1.31,3.15)
        outer=(dx*2.06,dy*2.06,1.45)
        two.beam(inner,outer,.34,(2,5))
        two.round(dx*2.06,dy*2.06,[(.30,.34),(1.31,.26),(1.52,.33),(1.76,.22)],(7,7),6)
        two.round(dx*2.06,dy*2.06,[(1.75,.14),(1.96,.22),(2.28,.035)],(11,8),5)
    # Open brass half-meridians, rather than a solid outer dome, frame the jewel.
    for angle in (.04,math.pi/2):
        radius=.72
        for j in range(10):
            def point(k):
                arc=-.88*math.pi+k*1.76*math.pi/10
                return (math.sin(arc)*radius*math.cos(angle),math.sin(arc)*radius*math.sin(angle),
                        8.18-math.cos(arc)*radius)
            three.beam(point(j),point(j+1),.09,BRASS)
    pilot_ruin(p["Ruin"],"magic",4.32,4.32,10)

if __name__=="__main__":
    build("bld_magic",BUDGET,design)
