"""B1 shield infantry. Run with blender -b -P art-src/proto-h/unit_shield.py."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from character_mesh_h import Sculpt,export
from rig_humanoid_h import humanoid,gestures,SOCKETS

BUDGET=4000
m=Sculpt()
steel=('Atlas',8,5)
light=('Atlas',8,2)
iron=('Atlas',8,13)
leather=('Atlas',1,13)
brass=('Atlas',4,5)
cloth=('Tint',12,3)
# Boots have flat soles. The flared greaves and knee guards overlap at the pivots.
for sign,side in [(1,'L'),(-1,'R')]:
    x=sign*.16
    def limb(name,profile,swatch,n=6):
        m.rings([(sign*a,b,c,d,e) for a,b,c,d,e in profile],name+'.'+side,swatch,n)
    limb('Foot',[(.17,0,.043,.111,.185),(.17,.08,.045,.12,.19),(.17,.19,-.005,.088,.10)],leather)
    limb('LowerLeg',[(.17,.115,0,.075,.082),(.166,.35,.006,.096,.112),
                     (.161,.445,.016,.103,.092)],steel)
    limb('UpperLeg',[(.16,.412,0,.085,.093),(.139,.705,-.01,.112,.132),
                     (.128,.798,0,.102,.115)],iron)
    m.plaque([(x-.086,.44),(x-.082,.5),(x,.542),(x+.081,.49),(x+.063,.405),(x,.374)],
             .117,.045,'LowerLeg.'+side,light,.026)
    limb('UpperArm',[(.335,1.12,.018,.075,.087),(.302,1.32,-.011,.098,.108),
                      (.27,1.395,0,.101,.085)],leather)
    limb('LowerArm',[(.365,.972,.065,.074,.087),(.344,1.135,.015,.092,.11)],steel)
    limb('Hand',[(.37,.883,.076,.069,.066),(.37,.918,.088,.083,.086),
                 (.365,.989,.065,.076,.082)],iron)
    limb('UpperArm',[(.295,1.273,0,.139,.135),(.284,1.406,0,.172,.158),
                     (.262,1.475,-.009,.09,.083)],steel)
# Tassets, articulated cuirass, collar and a short split mantle.
m.rings([(0,.66,0,.284,.2),(0,.83,0,.241,.166),(0,.97,0,.196,.15)],'Hips',iron)
m.rings([(0,.857,0,.234,.169),(0,.928,0,.235,.169)],'Hips',leather)
m.rings([(0,.914,0,.201,.148),(0,1.115,0,.236,.19),(0,1.304,0,.295,.213),
         (0,1.408,-.008,.255,.163)],'Chest',steel,8)
m.plaque([(-.211,1.307),(-.138,1.36),(.012,1.304),(.143,1.36),(.212,1.302),
          (.159,1.16),(0,1.076),(-.151,1.158)],.18,.087,'Chest',light,.064)
m.rings([(0,1.355,0,.19,.15),(0,1.47,0,.165,.135)],'Neck',iron)
m.plaque([(-.235,1.37),(.235,1.37),(.249,.67),(.049,.725),(-.10,.646),(-.298,.716)],
         -.114,.106,'Chest',cloth)
# Kettle helm and the dark continuous face opening, laid under a projecting brow.
m.rings([(0,1.453,.011,.129,.126),(0,1.51,.018,.178,.165),
         (0,1.713,.016,.186,.171),(0,1.754,.006,.148,.153)],'Head',iron,8)
m.rings([(0,1.644,.012,.23,.216),(0,1.699,0,.213,.197),
         (0,1.797,-.015,.136,.138),(0,1.835,-.022,.037,.047)],'Head',steel,8)
m.plaque([(-.158,1.634),(0,1.643),(.154,1.634),(.141,1.54),(0,1.473),(-.137,1.536)],
         .159,.068,'Head',light,.055)
m.plaque([(-.144,1.633),(0,1.616),(.143,1.632),(.138,1.594),(0,1.578),(-.136,1.597)],
         .205,.051,'Head',iron,.007)
# Raised rim, enamel field and angular moon-device on a large heater shield.
def shield(points,depth,thick,color,ridge=.0):
    m.plaque([(.355+x,y) for x,y in points],depth,thick,'Hand.L',color,ridge)
outline=[(-.254,1.235),(-.20,1.34),(0,1.303),(.20,1.34),(.254,1.235),
         (.21,.932),(.14,.78),(0,.663),(-.14,.78),(-.21,.932)]
shield(outline,.265,.087,brass,.012)
shield([(x*.845,1+(y-1)*.854) for x,y in outline],.287,.029,cloth,.012)
shield([(-.126,1.10),(-.071,1.18),(-.084,1.077),(0,1.006),(.087,1.077),(.078,1.18),
        (.13,1.096),(.095,.991),(0,.923),(-.09,.991)],.32,.026,light)
# Guard's short sword angles outward, clear of the shield and of his face.
m.plaque([(-.415,.982),(-.349,.976),(-.426,1.315),(-.539,1.553),
          (-.508,1.302)],.126,.058,'Hand.R',light,.025)
m.plaque([(-.488,.98),(-.297,.938),(-.29,.978),(-.473,1.025)],
         .147,.093,'Hand.R',brass,.008)
m.group='Promoted_Add'
m.rings([(-.287,1.365,0,.16,.161),(-.271,1.45,-.005,.171,.159),
         (-.25,1.51,-.005,.083,.095)],'UpperArm.R',brass,7)
m.plaque([(-.07,1.775),(-.065,1.877),(-.168,1.972),(-.06,1.961),(.007,1.914),(.029,1.791)],
         .009,.097,'Head',('Atlas',5,7),.015)
from actor_forms_h import armor_fittings
from actor_motion_h import gestures_v2
m.group='Body'
armor_fittings(m)
export('unit_shield','units',BUDGET,m,humanoid(),gestures_v2("unit_shield"),(.19,.43,.63),SOCKETS)
