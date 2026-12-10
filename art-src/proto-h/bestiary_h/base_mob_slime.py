"""Blender background entry point for the meadow slime and its elite crest."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from character_mesh_h import Sculpt,export
from rig_humanoid_h import quat

BUDGET=1200
bones=[('Root',None,(0,0,0)),('BodyJoint','Root',(0,0,0)),('Crest','BodyJoint',(0,.72,-.07))]
model=Sculpt()
body=('Tint',12,1)
model.rings([(0,0,0,.38,.35),(-.025,.09,.02,.54,.46),
             (0,.29,0,.59,.51),(.03,.54,-.025,.53,.475),
             (.065,.76,-.05,.38,.31),(.07,.85,-.08,.21,.16),(.11,.88,-.09,.09,.07)],
             'BodyJoint',body,15,.12)
# A pale scalloped collar of gel and two emphatic inset eyes read at 45 pixels.
for x in [-.20,.20]:
    s=-1 if x<0 else 1
    eye=[(x-.108,.51-s*.022),(x-.071,.59-s*.018),(x+.064,.60+s*.018),
         (x+.112,.52+s*.015),(x+.059,.40+s*.014),(x-.055,.40-s*.01)]
    model.plaque(eye,.445,.082,'BodyJoint',('Atlas',3,1),.015)
    model.plaque([(x-.041,.53),(x+.026,.547),(x+.049,.445),(x-.033,.431)],
                 .475,.034,'BodyJoint',('Atlas',0,15),.01)
model.plaque([(-.078,.335),(.097,.345),(.048,.296),(-.035,.29)],.505,.033,'BodyJoint',('Atlas',3,14))
# Small secondary lobes ride the skin of the body rather than floating above it.
model.rings([(-.30,.68,.06,.125,.10),(-.30,.76,.04,.099,.075),(-.29,.80,.05,.055,.042)],
            'BodyJoint',('Tint',12,0),7)
model.group='Elite_Add'
model.rings([(.08,.79,-.06,.25,.21),(.08,.865,-.06,.215,.175)],'Crest',('Atlas',4,6),7)
for x,h in [(-.095,.992),(.081,1.095),(.23,1.008)]:
    model.rings([(x,.84,-.06,.075,.075),(x,.901,-.06,.08,.055),
                 (x+.015,h,-.065,.008,.008)],'Crest',('Atlas',4,2),4,.785)
# Pressed bubbles, an amber seed and the forest reflection gathered across its upper lobe.
from actor_forms_h import bulb,A,G,sweep
from actor_motion_h import gels
model.group='Body'
for x,y,z,r in [(-.27,.70,.21,.087),(-.382,.57,.246,.047),(.288,.46,.345,.073),
                  (.398,.30,.322,.047),(.055,.733,.26,.047),(-.345,.23,.365,.058)]:
    bulb(model,(x,y,z),(r,r*.79,r*.40),'BodyJoint',A(3,2),8,3)
for s in [-1,1]:
    bulb(model,(s*.198,.52,.473),(.029,.036,.018),'BodyJoint',A(0,0),7,2)
    sweep(model,[(s*.33,.382,.399,.019),(s*.375,.39,.375,.032),(s*.405,.411,.357,.016)],'BodyJoint',A(3,5),6)
bulb(model,(.032,.272,.492),(.080,.068,.027),'BodyJoint',A(4,5),9,3)
bulb(model,(.034,.279,.516),(.047,.044,.018),'BodyJoint',G(12),7,2)
RESULT=('mob_slime','mobs',BUDGET,model,bones,gels(),(.22,.79,.14))
