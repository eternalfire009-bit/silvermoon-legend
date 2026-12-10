"""B1 regional lord. Shared humanoid motion; three plated mantle ranks."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from character_mesh_h import Sculpt,export
from rig_humanoid_h import humanoid,gestures,SOCKETS

BUDGET=9000
m=Sculpt()
dark=('Atlas',8,15)
armor=('Atlas',7,13)
edge=('Atlas',8,7)
copper=('Atlas',4,8)
gold=('Atlas',4,4)
fire=('Glow',11,2)
cloth=('Tint',12,4)
def gem(x,y,z,w,h,bone,stone):
    m.plaque([(x,y+h),(x+w,y),(x,y-h),(x-w,y)],z,.035,bone,stone,w*.36)

for side,sign in [('L',1),('R',-1)]:
    def armor_piece(joint,levels,color,n=7):
        m.rings([(sign*x,y,z,rx,rz) for x,y,z,rx,rz in levels],joint+'.'+side,color,n)
    armor_piece('Foot',[(.19,0,.05,.133,.228),(.19,.076,.064,.148,.239),
                        (.18,.176,0,.098,.123)],dark)
    armor_piece('LowerLeg',[(.18,.102,.01,.093,.117),(.168,.27,0,.119,.14),
                             (.162,.44,.018,.119,.136)],armor)
    armor_piece('UpperLeg',[(.16,.419,0,.10,.13),(.15,.67,-.01,.148,.156),
                             (.125,.799,0,.135,.132)],dark)
    x=sign*.168
    m.plaque([(x,.548),(x+.114,.434),(x+.057,.324),(x,.237),(x-.08,.335),(x-.113,.444)],
             .126,.064,'LowerLeg.'+side,edge,.047)
    gem(x,.428,.177,.057,.091,'LowerLeg.'+side,armor)
    armor_piece('UpperArm',[(.348,1.064,.011,.102,.105),(.334,1.258,0,.129,.135),
                            (.28,1.385,0,.137,.125)],dark)
    armor_piece('LowerArm',[(.372,.942,.075,.102,.118),(.352,1.084,.042,.143,.14),
                            (.337,1.169,.02,.153,.128)],armor)
    armor_piece('Hand',[(.373,.841,.085,.091,.092),(.374,.913,.09,.122,.114),
                        (.366,.986,.058,.097,.105)],dark)
    for i in range(3):
        armor_piece('Hand',[(.312+i*.053,.846,.15,.021,.032),
                            (.322+i*.05,.926,.159,.032,.039)],edge,5)
    # Segmented flaring shoulder fans; each set follows its own upper arm.
    armor_piece('UpperArm',[(.36,1.254,0,.168,.169),(.35,1.32,0,.199,.193),
                            (.298,1.399,-.018,.161,.163)],edge)
    armor_piece('UpperArm',[(.346,1.307,-.006,.192,.191),(.326,1.41,-.013,.218,.211),
                            (.274,1.506,-.01,.127,.132)],armor)
    armor_piece('UpperArm',[(.443,1.425,-.037,.08,.079),(.536,1.547,-.047,.053,.061),
                            (.574,1.61,-.044,.009,.009)],copper,5)
# Broad wedge cuirass over a layered fauld. Gold pectoral forms a broken crown.
m.rings([(0,.72,.008,.29,.191),(0,.828,0,.288,.203),(0,.967,0,.225,.173)],'Hips',dark)
m.rings([(0,.836,0,.284,.189),(0,.898,.004,.266,.197)],'Hips',copper)
m.rings([(0,.902,0,.226,.156),(0,1.073,-.005,.270,.208),
         (0,1.283,0,.345,.249),(0,1.438,-.007,.28,.183)],'Chest',armor)
for sign in [-1,1]:
    m.plaque([(sign*x,y) for x,y in [(0,1.178),(.075,1.338),(.306,1.394),(.251,1.275),(.164,1.192)]],
             .202,.099,'Chest',copper,.035)
    m.plaque([(sign*x,y) for x,y in [(.04,.854),(.213,.877),(.269,.669),(.16,.566),(.093,.703)]],
             .165,.059,'Hips',armor,.039)
gem(0,1.224,.244,.103,.135,'Chest',dark)
gem(0,1.225,.28,.062,.085,'Chest',fire)
m.rings([(0,1.383,0,.212,.151),(0,1.498,-.009,.161,.133)],'Neck',dark)
# Segmented war mask, flared crown cheeks, inverted V-shaped ember eye slits.
m.rings([(0,1.453,0,.132,.136),(0,1.562,.005,.182,.178),
         (0,1.72,-.007,.192,.169),(0,1.812,-.019,.109,.118)],'Head',dark,8)
for sign in [-1,1]:
    m.plaque([(sign*x,y) for x,y in [(0,1.707),(.157,1.752),(.186,1.646),(.12,1.531),(.06,1.501)]],
             .154,.09,'Head',armor,.038)
    m.plaque([(sign*x,y) for x,y in [(.022,1.645),(.141,1.688),(.125,1.638),(.034,1.614)]],
             .199,.045,'Head',fire)
    m.rings([(sign*.137,1.706,-.015,.079,.085),(sign*.215,1.767,-.021,.087,.076),
             (sign*.266,1.873,-.056,.043,.046),(sign*.249,1.947,-.062,.008,.008)],
             'Head',copper,5)
gem(0,1.62,.205,.035,.115,'Head',edge)
# Heavy swallowtail mantle on the back, split for running clearance.
for sign in [-1,1]:
    m.plaque([(sign*x,y) for x,y in [(.014,1.395),(.25,1.39),(.334,.66),(.191,.739),(.083,.595),(.03,.849)]],
             -.144,.117,'Chest',cloth,.015)
# Broad, flanged royal maul. It is keyed to Hand.R for the impact at 21/35 frames.
m.rings([(-.394,.627,.098,.036,.036),(-.393,1.392,.101,.042,.042)],'Hand.R',copper,7)
m.rings([(-.393,1.345,.097,.133,.121),(-.393,1.415,.099,.218,.166),
         (-.393,1.607,.105,.241,.176),(-.393,1.682,.097,.167,.121)],'Hand.R',dark,8)
for x in [-.535,-.251]:
    m.plaque([(x-.06,1.409),(x-.049,1.614),(x+.035,1.667),(x+.079,1.454),
              (x+.029,1.392)],.229,.159,'Hand.R',edge,.047)
gem(-.393,1.515,.261,.071,.126,'Hand.R',copper)
gem(-.393,1.515,.283,.042,.079,'Hand.R',fire)
m.group='Band2_Add'
for sign,side in [(-1,'R'),(1,'L')]:
    m.rings([(sign*.321,1.42,-.018,.195,.174),(sign*.308,1.484,-.03,.169,.18),
             (sign*.278,1.543,-.033,.093,.103)],'UpperArm.'+side,gold,7)
    gem(sign*.169,.757,.204,.064,.097,'Hips',gold)
m.group='Band3_Add'
for sign in [-1,1]:
    m.rings([(sign*.153,1.734,-.064,.074,.069),(sign*.218,1.827,-.103,.089,.078),
             (sign*.202,1.953,-.115,.043,.039),(sign*.155,2.004,-.115,.006,.006)],
             'Head',gold,5)
    m.plaque([(sign*x,y) for x,y in [(.08,1.434),(.314,1.56),(.276,1.403),(.13,1.335)]],
             .110,.116,'Chest',gold,.035)
gem(0,1.738,.164,.068,.098,'Head',gold)
gem(0,1.744,.195,.038,.057,'Head',('Glow',11,9))
from actor_forms_h import armor_fittings
from actor_motion_h import gestures_v2
m.group='Body'
armor_fittings(m, royal=True)
# Rank II adds two wing-shaped gold gorgets, rank III lengthens into a swept sunburst.
from actor_forms_h import sweep,bulb,A,G
for tier,count,length in [('Band2_Add',3,.14),('Band3_Add',4,.22)]:
    m.group=tier
    for sign,side in [(-1,'R'),(1,'L')]:
        for j in range(count):
            x=sign*(.22+j*.055); y=1.39-j*.022; z=-.077-j*.024
            sweep(m,[(x,y,z,.063),(x+sign*.048,y+.107,z-.023,.065),
                     (x+sign*(length+.018*j),y+.17+.021*j,z-.06,.013)],'UpperArm.'+side,A(4,4+j),8)
        bulb(m,(sign*.225,1.435,-.048),(.084,.062,.071),'UpperArm.'+side,G(9),9,3)
scale=1.90
for parts in m.parts.values():
    for i,(v,faces,joint,color) in enumerate(parts):
        parts[i]=([(x*scale,y*scale,z*scale) for x,y,z in v],faces,joint,color)
RESULT=('boss_mini_lord','bosses',BUDGET,m,humanoid(scale),gestures_v2("boss_mini_lord"),(.50,.20,.72),SOCKETS)
