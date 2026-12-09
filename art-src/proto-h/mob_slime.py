"""Blender background entry point for the meadow slime and its elite crest."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from character_mesh_h import Sculpt,export
from rig_humanoid_h import quat

BUDGET=500
bones=[('Root',None,(0,0,0)),('BodyJoint','Root',(0,0,0)),('Crest','BodyJoint',(0,.72,-.07))]
model=Sculpt()
body=('Tint',12,1)
model.rings([(0,0,0,.38,.35),(-.025,.09,.02,.54,.46),
             (0,.29,0,.59,.51),(.03,.54,-.025,.53,.475),
             (.065,.76,-.05,.38,.31),(.07,.85,-.08,.21,.16),(.11,.88,-.09,.09,.07)],
             'BodyJoint',body,11,.12)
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
clips={}
def squash(name,frames,heights,leans):
    clips[name]=(frames,{('BodyJoint','scale'):[(1+(1-h)*.5,h,1+(1-h)*.5) for h in heights],
                        ('Crest','rotation'):[quat(a,0,0) for a in leans]})
squash('Idle',[0,29,60],[1,1.035,1],[0,4,0])
squash('Walk',[0,7,14,21,28],[1,.955,1.035,.964,1],[0,6,-4,4,0])
squash('Run',[0,4,9,14,18],[1,.924,1.055,.935,1],[0,9,-7,5,0])
squash('Attack',[0,5,9,13,18],[1,.925,1.076,.967,1],[0,-16,15,4,0])
squash('Hit',[0,3,6,9],[1,.93,1.026,1],[0,-16,6,0])
squash('Death',[0,8,18,24,30],[1,1.035,.92,.914,.914],[0,-6,14,20,20])
export('mob_slime','mobs',BUDGET,model,bones,clips,(.22,.79,.14))
