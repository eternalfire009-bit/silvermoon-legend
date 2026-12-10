"""Build each complete skeleton, palette surface and movement set in game space."""
from pathlib import Path
from creature_shapes import *
from character_mesh_h import export
from rig_humanoid_h import SOCKETS,quat
from species_motion import motion
from sovereigns import winter_nian,harvest,remodel
from bones_and_court import marrow,court
P3='mob_slime mob_scorpion mob_wolf mob_skeleton mob_golem mob_obsidian boss_mini_lord boss_crown_colossus boss_fest_winter boss_fest_spring boss_fest_hallow boss_fest_moon'.split()
P4='mob_sporeling mob_spitter mob_bonearcher mob_bomber mob_ghoul_shaman mob_ruin_sentinel mob_shard_stalker mob_throne_guard'.split()
HEIGHT=dict(zip(P3+P4,[1.13,1.47,1.41,1.95,2.57,2.96,4.03,5.20,3.52,3.72,3.67,3.86,1.28,1.18,1.83,1.43,2.05,2.32,1.52,2.85]))
TINT={'mob_slime':(.22,.79,.14),'mob_scorpion':(.76,.38,.18),'mob_wolf':(.64,.39,.19),'mob_golem':(.58,.4,.23),'mob_obsidian':(.55,.24,.73),'boss_crown_colossus':(.52,.24,.15),'boss_mini_lord':(.50,.20,.72),'boss_fest_moon':(.32,.55,.82)}
def model(id):
    clips=None;socket={}
    if id in ('mob_scorpion','mob_wolf'):
        from actor_beasts_h import scorpion,wolf
        m,b,clips,tc=(scorpion if id.endswith('scorpion') else wolf)()
        # The entire pack signals Elite at camera scale with two long amber quills.
        C=Clay();C.m=m;name='Head';p=dict((n,v) for n,par,v in b)[name]
        C.elite(name,0,p[1]+.09,p[2]-.08,.10,.32,G(2) if id.endswith('wolf') else G(3))
        F,tr=clips['Attack']
        for j,n in enumerate([n for n,par,p in b if n.startswith(('Leg','Knee','Pincer'))]):
            if (n,'rotation') not in tr:tr[n,'rotation']=[quat(v*(1+j%3*.18),0,(-1)**j*v*.35) for v in [0,13,-18,-7,0]]
        F,tr=clips['Death']
        for j,n in enumerate([n for n,par,p in b if n.startswith(('Leg','Knee','Pincer'))]):
            tr[n,'rotation']=[quat(v*(1+j%3*.18),0,(-1)**j*v*.72) for v in [0,-7,13,31,37,37]]
    elif id=='mob_slime':
        from base_mob_slime import RESULT
        _,__,___,m,b,clips,tc=RESULT
        # Lobes and seed form their own articulated surface; the cap follows a separate crest.
        old=list(m.parts['Body'])
        for k,ix in enumerate(range(len(old)-12,len(old)-3)):
            v,fs,j,col=old[ix]
            p=tuple(sum(w[n] for w in v)/len(v) for n in range(3))
            bone=addj(b,'Lobe'+str(k),'BodyJoint',p)
            m.parts['Body'][ix]=(v,fs,bone,col)
            for action,(frames,tr) in clips.items():
                vals=[]
                for frame in frames:
                    t=frame/frames[-1]
                    a=sin(2*pi*t)*(7+k*.8) if action!='Death' else min(1,t/.72)*(23+k)
                    vals.append(quat(a,(-1)**k*a*.65,a*.3))
                tr[bone,'rotation']=vals
        C=Clay();C.m=m;C.elite('Crest',.06,.87,-.06,.10,.30,G(5))
    elif id in ('mob_golem','mob_obsidian','boss_crown_colossus','boss_fest_moon'):
        from actor_giants_h import giant
        m,b,_,tc=giant(id);b=remodel(m,b,id)
        C=Clay();C.m=m
        if id=='boss_fest_moon':
            # Chunky broken-lunar standard and a radial translucent blue moon on the back.
            C.switch('Body');C.ring('Chest',(0,2.45,-.39),.56,.62,.084,SILV,23)
            for k in range(8):
                a=2*pi*k/8;x=.55*cos(a);y=2.45+.60*sin(a)
                C.oval('Chest',(x,y,-.40),(.076,.090,.066),G(6) if k%2 else GOLD,10,3)
            for s in (-1,1):
                C.line('UpperArm.'+('L' if s>0 else 'R'),[(s*.53,2.22,-.034,.13),(s*.82,2.44,-.05,.15),(s*.91,2.73,-.08,.081),(s*.84,2.85,-.094,.012)],SILV,9)
        elif id=='boss_crown_colossus':
            for s,side in [(1,'L'),(-1,'R')]:
                C.oval('Hand.'+side,(s*1.26,1.345,.205),(.489,.472,.427),A(2,10),18,6)
                for j in range(4):
                    C.oval('Hand.'+side,(s*(.96+j*.172),1.226,.490),(.119,.199,.137),GOLD if j==1 else A(2,7),12,5)
            C.ring('Head',(0,4.44,-.48),.68,.72,.091,GOLD,22)
        else:
            C.elite('Chest',0,1.858,-.29,.38,.56,G(9) if id=='mob_obsidian' else G(2))
    elif id=='boss_mini_lord':
        from base_boss_mini_lord import RESULT
        _,__,___,m,b,_,tc,*rest=RESULT;C=Clay();C.m=m
        C.switch('Band2_Add')
        for s,side in [(1,'L'),(-1,'R')]:
            C.line('UpperArm.'+side,[(s*.69,2.59,-.06,.161),(s*.86,2.88,-.10,.193),(s*1.03,3.18,-.15,.088),(s*1.10,3.21,-.18,.014)],GOLD,11)
        C.switch('Band3_Add');C.ring('Chest',(0,2.83,-.38),.73,.86,.102,G(2),24)
        for k in range(5):
            a=.18*pi+k*.16*pi;x=.75*cos(a);y=2.83+.83*sin(a)
            C.stake('Chest',(x,y,-.39),(x*1.26,y+.29,-.41),.089,.014,GOLD,9)
    else:
        craft={'mob_skeleton':lambda:marrow(False),'boss_fest_winter':lambda:winter_nian(False),'boss_fest_spring':lambda:winter_nian(True),'boss_fest_hallow':harvest}
        m,b=craft[id]()
    if id=="boss_fest_spring":
        for parts in m.parts.values():
            for i,(vs,f,j,c) in enumerate(parts):parts[i]=([(x,y,z*.92) for x,y,z in vs],f,j,c)
        b=[(n,p,(x,y,z*.92)) for n,p,(x,y,z) in b]
    b=resize(m,b,HEIGHT[id])
    if clips is None:clips=motion(id,b)
    if id!="mob_slime":
        from acting import direct
        clips=direct(id,b,clips)
    if id.startswith('boss') or id=='mob_skeleton':socket=SOCKETS
    export(id,'bosses' if id.startswith('boss') else 'mobs',20000,m,b,clips,TINT.get(id,(.71,.55,.34)),socket)
