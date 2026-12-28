"""Motion phrases in game axes, authored at 30 Hz. Each profession has a characteristic
guard, stride and impact line; root grounding comes from evaluating the actual skinned vertices.
"""
import math
import numpy as np
from mathutils import Quaternion
from c2b_rig import quat
from math import sin,cos,pi
# stance: shoulders R/L pitch and roll, elbows R/L flex, torso turn, neck aim,
# thigh, forearm cadence, knee lift, lead, signed attack anticipation/impact orientation.
STYLE={
 'hero_knight':(-16,-8,-13,9,-20,-17,-8,7,34,27,36,.00,-107,20),
 'hero_mage':(-40,-6,-6,20,-32,-12,9,-11,30,22,26,.22,-122,-25),
 'hero_archer':(-27,-41,-23,15,-55,-8,19,-18,35,29,40,.40,-112,-14),
 'unit_shield':(-22,-42,-13,12,-15,-39,-16,13,31,22,21,.55,-102,12),
 'unit_spear':(-12,-3,-4,8,-15,-10,8,-5,38,24,33,.73,-112,9),
 'unit_bow':(-36,-21,5,23,-49,-13,-20,15,33,29,37,.90,-104,-18),
 'unit_mage':(-10,-31,-11,25,-12,-41,-7,12,29,20,25,.12,-135,-31),
 'unit_healer':(-8,-24,-14,39,-8,-35,16,-17,31,21,29,.33,-118,-22),
 'unit_knight':(-33,-25,16,-14,-36,-33,0,-2,30,21,20,.60,-144,7),
 'unit_engineer':(-25,-10,-21,15,-41,-19,13,-13,31,28,33,.78,-120,20),
 'unit_militia':(-13,-31,-26,3,-22,-48,21,-15,35,25,39,.14,-113,28),
 'unit_villager':(-4,-13,2,24,-13,-52,-18,19,30,25,27,.47,-82,25),
 'unit_villager_f':(-21,-27,10,7,-34,-37,17,-9,32,26,30,.82,-88,20),
 'mob_mercenary':(-36,-10,9,19,-56,-8,-24,17,37,30,43,.70,-101,28)}
def performance(role,secondaries):
    a,b,c,d,e,f,tw,head,stride,swing,knee,lead,wind,impact=STYLE[role]
    idx=list(STYLE).index(role);hero=role.startswith('hero');bow=role.endswith(('bow','archer'))
    caster=role.endswith(('mage','healer'));long=role.endswith(('spear','mage','healer'))
    angles={'UpperArm.R':(a,0,c),'UpperArm.L':(b,0,d),'LowerArm.R':(e,0,0),'LowerArm.L':(f,0,0),
            'Chest':(0,tw,0),'Head':(0,head,0),'Hips':(0,-tw*.19,0)}
    # Keep long carried shafts near vertical in the idle bind. The right wrist compensates the bent elbow.
    if long:angles['Hand.R']=(-a-e,0,-c)
    name_list=['Hips','Spine','Chest','Neck','Head']+[p+'.'+s for s in ['R','L'] for p in ['UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot']]+secondaries
    clips={}
    def make(name,frames,pose):
        tracks={}
        for j in name_list:
            keys=[quat(*pose(j,t/frames[-1])) for t in frames]
            if any(abs(k[3]-1)>1e-7 or sum(abs(v) for v in k[:3])>1e-6 for k in keys):tracks[(j,'rotation')]=keys
        clips[name]=(frames,tracks)
    def idle(j,t):
        x,y,z=angles.get(j,(0,0,0));p=2*pi*(t+lead);v=sin(p);v2=cos(p)
        if j=='Chest':x+=2.3*v;y+=(3+idx%3)*v2
        if j=='Head':x+=2.6*v2;y+=(4+idx%4)*v;z+=2.8*v2
        if j=='Spine':x+=2.2*v
        if j=='LowerArm.R':x+=(12 if role=='unit_engineer' else 3)*v2
        if j=='UpperArm.L':z+=3*v
        if j in secondaries:x+=(3 if j!='Plume' else 9)*v
        return x,y,z
    make('Idle',[0,15,30,45,60],idle)
    for move,end in [('Walk',27+idx%4),('Run',17+idx%3)]:
        running=move=='Run'
        def gait(j,t):
            p=2*pi*(t+lead);v=sin(p);p2=cos(p);sg=1 if j.endswith('.L') else -1
            x,y,z=angles.get(j,(0,0,0));arm=(swing+11 if running else swing);thigh=stride*(1.37 if running else 1)
            if j.startswith('UpperLeg'):x=sg*thigh*v;z=sg*(4 if role in ('unit_knight','unit_shield') else 1)
            elif j.startswith('LowerLeg'):x=(knee+(15 if running else 0))*max(0,-sg*p2)**1.5
            elif j.startswith('Foot'):x=-sg*thigh*v-(knee+13*running)*max(0,-sg*p2)**1.5*.8
            elif j.startswith('UpperArm'):x=x*.55-sg*arm*v;z*=.8
            elif j.startswith('LowerArm'):x=x*.54+(-16 if running else 0)+sg*5*p2
            elif j=='Hand.R' and long:
                x=-(a*.55+arm*v+e*.54+(-16 if running else 0)-5*p2)+(-12 if role=='unit_spear' else -5)
                z=-c*.8
            elif j=='Hips':y+=4.5*v;z+=2.5*p2
            elif j=='Chest':x+=6 if running else 1;y-=6*v
            elif j=='Head':x+=3*p2;y+=2*v
            elif j in secondaries:x+=(-24 if running and j.startswith('Cape') else -5)+(15 if running else 6)*sin(p-.55);z+=4*p2
            return x,y,z
        make(move,sorted(set(round(k*end/8) for k in range(9))),gait)
    def staged(j,poses,t,baseline=True):
        times,bybone=poses;v=bybone.get(j)
        base=angles.get(j,(0,0,0)) if baseline else (0,0,0)
        if v is None:return base
        i=min(len(times)-2,max(0,np.searchsorted(times,t,side='right')-1));q=(t-times[i])/(times[i+1]-times[i])
        return tuple(base[k]+v[i][k]*(1-q)+v[i+1][k]*q for k in range(3))
    def phrase(name,frames,curves,base=True):
        denom=frames[-1];poses=([x/denom for x in frames],curves);make(name,frames,lambda j,t:staged(j,poses,t,base))
    def wave(v,ax=0):
        return [tuple(a if i==ax else 0 for i in range(3)) for a in v]
    af=[0,5,10,14,20]
    attack={'UpperArm.R':[(0,0,0),(wind*.69,-tw*.5,-24),(impact,tw,-6),(impact*.78,tw*.5,4),(0,0,0)],
           'LowerArm.R':wave([0,-32,-4,4,0]),'UpperArm.L':wave([0,-25,-56,-19,0]),'LowerArm.L':wave([0,-14,-31,-8,0]),
           'Chest':wave([0,-19-idx%9,23+idx%12,12,0],1),'Spine':wave([0,-9,14,7,0]),'Hips':wave([0,-8,12,3,0],1),
           'Head':wave([0,9,-13,-6,0],1),'UpperLeg.L':wave([0,10,-25,-11,0]),'UpperLeg.R':wave([0,-9,17,9,0]),
           'LowerLeg.L':wave([0,38,12,7,0]),'LowerLeg.R':wave([0,12,28,4,0]),'Foot.L':wave([0,-21,18,4,0]),
           'Hand.R':wave([0,-8,17,13,0],2)}
    if long:attack['Hand.R']=wave([0,-25,18,4,0])
    if caster:
        attack['UpperArm.R']=wave([0,wind+abs(a)*.6,-21,-36,0]);attack['UpperArm.L']=wave([0,-21,-81,-42,0])
    if bow:
        attack['UpperArm.L']=[(0,0,0),(-56,0,8),(-87,4,5),(-68,1,8),(0,0,0)]
        attack['UpperArm.R']=[(0,0,0),(-72,-41,-36),(-42,47,-41),(-24,32,-24),(0,0,0)]
        attack['LowerArm.R']=[(0,0,0),(-36,-43,0),(-6,55,0),(4,22,0),(0,0,0)]
    if role=='unit_shield':
        attack['UpperArm.L']=wave([0,12,-97,-39,0]);attack['LowerArm.L']=wave([0,-10,22,4,0])
    if role=='unit_spear':
        attack['UpperArm.R']=wave([0,9,-102,-51,0]);attack['Hand.R']=wave([0,-36,-53,-22,0])
    if role=='unit_knight':attack['UpperArm.L']=wave([0,-108,-12,-34,0])
    for s in secondaries:attack[s]=wave([0,14,-22,-8,0])
    phrase('Attack',af,attack)
    hit=[0,3,6,10];side=-1 if (idx%2) else 1
    hc={'Chest':wave([0,-12-idx%7,-6,0]),'Head':wave([0,-15-idx%8,-5,0]),'Spine':wave([0,side*11,side*3,0],2),
       'UpperArm.L':wave([0,-22 if role=='unit_shield' else -7-idx%8,-4,0]),'LowerLeg.R':wave([0,7+idx%6,4,0])}
    # Defend into the dominant hand, or turn an exposed shoulder away.
    hc['LowerArm.R']=wave([0,(a-e)*.91,(a-e)*.39,0])
    hc['Chest']=[(0,0,0),(-13-idx%7,tw*.72,c*.65),(-6,tw*.26,c*.23),(0,0,0)]
    hc['Head']=[(0,0,0),(-15-idx%8,head*.8,d*.42),(-5,head*.4,d*.22),(0,0,0)]
    if role=='mob_mercenary':
        hc['UpperArm.L']=[(0,0,0),(-53,29,22),(-27,13,10),(0,0,0)]
        hc['Chest']=wave([0,33,16,0],1)
        hc['Head']=wave([0,-26,-9,0],1)
    phrase('Hit',hit,hc)
    # Buckle first, drop onto the hip second; only then release the shoulders and head.
    death=[0,5,10,17,23,30];sg=1 if role in ('hero_archer','unit_shield','unit_villager_f','unit_healer','unit_mage') else -1
    dc={'Hips':[(0,0,0),(-8,0,0),(-28,sg*5,sg*7),(-78,sg*9,sg*12),(-96,sg*12,sg*(8+idx)),(-96,sg*12,sg*(8+idx))],
        'Spine':wave([0,8,27,14,9,9]),'Chest':wave([0,6,17,9,6,6]),'UpperLeg.L':wave([0,-23,-41,-2,9,9]),'UpperLeg.R':wave([0,-12,-29,3,13,13]),
        'LowerLeg.L':wave([0,33,66,45,31,31]),'LowerLeg.R':wave([0,28,54,37,24,24]),
        'Head':[(0,0,0),(5,2,0),(13,sg*9,sg*5),(4,sg*15,sg*12),(-9,sg*(20+idx),sg*13),(-9,sg*(20+idx),sg*13)],
        'UpperArm.R':wave([0,7,-12,-24,-35,-35],2),'UpperArm.L':wave([0,-10,17,31,42,42],2),
        'LowerArm.R':wave([0,9,21,8,2,2]),'LowerArm.L':wave([0,-8,-23,-6,-1,-1])}
    # Ground choreography. A bowman rolls away from his bow; a mason drops first on
    # a working knee; a knight's heavy cuirass takes him straight over his planted heel.
    # Values are lean/twist, two knee folds, two shoulder rolls, two elbow bends and head turn.
    fall={
      'hero_knight':(-102,-8,46,17,-48,20,6,-22,-22),
      'hero_archer':(-112,26,23,75,-17,64,-74,-18,31),
      'hero_mage':(-88,-34,58,20,-72,8,-37,-64,-34),
      'unit_shield':(-101,18,74,66,-8,37,-58,-71,32),
      'unit_spear':(-108,-20,16,41,-65,17,7,-36,-31),
      'unit_bow':(-98,-33,61,13,-16,72,-59,-6,-25),
      'unit_mage':(-82,31,29,61,-77,48,-14,-72,30),
      'unit_healer':(-101,4,44,59,-13,27,-82,-20,-28),
      'unit_knight':(-101,-6,18,16,-23,22,-19,-15,8),
      'unit_engineer':(-104,33,76,26,-65,57,-55,-29,40),
      'unit_militia':(-100,-25,41,68,-69,13,-25,-70,26),
      'unit_villager':(-111,27,56,35,-21,66,-74,-81,-34),
      'unit_villager_f':(-104,-23,68,31,-16,31,-60,-74,31),
      'mob_mercenary':(-108,36,43,17,-79,24,-20,3,-31)}
    tilt,roll,lk,rk,ar,al,er,el,look=fall[role]
    dc['Hips']=[(0,0,0),(-6,roll*.12,roll*.18),(-34,roll*.34,roll*.33),(tilt*.76,roll*.81,roll*.65),(tilt,roll,roll*.76),(tilt,roll,roll*.76)]
    dc['Chest']=wave([0,tw*.2,tw*.8,tw*.57,tw*.43,tw*.43],1)
    for side,k,br,elbow in [('L',lk,al,el),('R',rk,ar,er)]:
        dc['UpperLeg.'+side]=wave([0,-k*.32,-k*.73,-k*.24,-k*.19,-k*.19])
        dc['LowerLeg.'+side]=wave([0,k*.51,k*1.21,k*.9,k,k])
        dc['UpperArm.'+side]=[(0,0,0),(br*.10,0,br*.21),(br*.37,elbow*.27,br*.46),(elbow*.29,br*.12,br*.83),(elbow*.37,br*.22,br),(elbow*.37,br*.22,br)]
        dc['LowerArm.'+side]=wave([0,elbow*.32,elbow*.83,elbow*.70,elbow,elbow])
    dc['Head']=[(0,0,0),(8,look*.26,-4),(18,look*.41,look*.25),(6,look*.80,look*.39),(-10,look,look*.56),(-10,look,look*.56)]
    for s in secondaries:dc[s]=wave([0,7,-7,-13,-12,-12])
    phrase('Death',death,dc,False)
    # Long equipment is released into the fall plane; a staff must not lever the body off the floor.
    if long or role in ('unit_villager','unit_knight'):
        frames,dt=clips['Death'];wr=[]
        for n in range(len(frames)):
            orient=Quaternion((1,0,0,0))
            for bone in ['Hips','Spine','Chest','UpperArm.R','LowerArm.R']:
                v=dt.get((bone,'rotation'))
                if v:
                    zq=v[n];orient=orient @ Quaternion((zq[3],*zq[:3]))
            yaw=Quaternion((0,1,0),math.radians(roll));horizontal=yaw @ Quaternion((1,0,0),pi*.5)
            local=orient.inverted() @ horizontal
            q=Quaternion((1,0,0,0)).slerp(local,[0,.02,.09,.61,1,1][n])
            wr.append((q.x,q.y,q.z,q.w))
        dt[('Hand.R','rotation')]=wr
    if 'Attack' in clips:
        cc={'UpperArm.R':wave([0,-47,-115,-70,0]),'UpperArm.L':wave([0,-31,-88,-56,0]),
            'Head':wave([0,-8,-18,-5,0]),'Chest':wave([0,-7,-18,7,0]),'Hand.L':wave([0,5,16,6,0],2)}
        if role=='unit_healer':cc['UpperArm.L']=[(0,0,0),(-18,0,17),(-63,0,47),(-48,0,28),(0,0,0)]
        if role=='hero_knight':cc['UpperArm.L']=wave([0,-27,-74,-25,0],2)
        phrase('Cast',[0,7,14,21,28],cc)
    if hero:
        phrase('Jump',[0,4,10,16,21,25],{'UpperLeg.L':wave([0,-33,-66,-46,-26,0]),'UpperLeg.R':wave([0,-28,-46,-33,-12,0]),
               'LowerLeg.L':wave([0,44,60,45,24,0]),'LowerLeg.R':wave([0,40,55,42,19,0]),'UpperArm.R':wave([0,14,-48,-39,-5,0]),'CapeHem':wave([0,10,-36,-31,9,0])})
    if role in ('unit_villager','unit_villager_f','unit_engineer'):
        if role.startswith('unit_villager'):
            def carry(j,t):
                p=t*2*pi+lead
                if j.startswith('UpperArm'):return -55+4*sin(p),0,13 if j.endswith('R') else -13
                if j.startswith('LowerArm'):return -25,0,0
                if j.startswith('UpperLeg'):return (18 if j.endswith('R') else -18)*sin(p),0,0
                if j.startswith('LowerLeg'):return 18*max(0,(1 if j.endswith('R') else -1)*cos(p)),0,0
                return idle(j,t)
            make('Carry',[0,7,14,21,28],carry)
        for work in (['Chop','Mine','Farm','Build'] if role.startswith('unit_villager') else ['Build','Repair']):
            lift={'Chop':-111,'Mine':-128,'Farm':-57,'Build':-79,'Repair':-36}[work]
            phrase(work,[0,7,13,19,26],{'UpperArm.R':wave([0,lift*.55,lift,lift*.11,0]),'UpperArm.L':wave([0,-16,-31,-8,0]),
                'LowerArm.R':wave([0,-18,-39,-6,0]),'Chest':wave([0,-5,-10,13,0]),'Head':wave([0,-4,-7,9,0]),'UpperLeg.L':wave([0,-5,-12,-7,0]),'FarmGrip':wave([0,-lift*.50+18,-lift*.92+39,-lift*.09+6,0])})
        if role=='unit_villager':
            # Hide the fork's bound mesh while the game equips the chosen profession tool.
            for move in ['Carry','Chop','Mine','Farm','Build']:
                frames,tracks=clips[move]
                tracks['FarmGrip','scale']=[(.001,.001,.001)]*len(frames)
    return clips


def grounded(bones,clips,by_joint):
    """Evaluate every authored 30 Hz frame, align the lowest full-detail vertex.
    Save resulting Root Y as its own sampled channel. The horizontal root never moves.
    """
    positions={k:np.asarray(list(p),dtype=float) for k,p in by_joint.items() if p}
    rest={n:np.asarray(p) for n,_,p in bones}
    result={}
    for cn,(frames,tracks) in clips.items():
        end=frames[-1]; corrections=[]
        for frame in range(end+1):
            idx=min(max(0,np.searchsorted(frames, frame,side='right')-1),len(frames)-2)
            f=(frame-frames[idx])/(frames[idx+1]-frames[idx])
            transforms={};low=math.inf
            for name,parent,pos in bones:
                off=rest[name]-(rest[parent] if parent else 0)
                m=np.eye(4)
                for typ in ('rotation','scale','translation'):
                    keys=tracks.get((name,typ))
                    if keys is None:continue
                    a=keys[idx];b=keys[idx+1]
                    if typ=='rotation':
                        qa=Quaternion((a[3],*a[:3])); qb=Quaternion((b[3],*b[:3]))
                        m[:3,:3]=np.array(qa.slerp(qb,float(f)).to_matrix())
                    elif typ=='scale':m[:3,:3]=m[:3,:3]@np.diag(np.asarray(a)*(1-f)+np.asarray(b)*f)
                    else:off=np.asarray(a)*(1-f)+np.asarray(b)*f
                m[:3,3]=off
                if parent:m=transforms[parent]@m
                transforms[name]=m
                if name in positions:
                    ys=(positions[name]-rest[name])@m[1,:3]+m[1,3]
                    low=min(low,float(min(ys)))
            # The deliberate airborne portion is additive; leave grounding exact on landing.
            lift=0
            t=frame/end
            if cn=='Jump':lift=.40*max(0,math.sin(math.pi*min(1,max(0,(t-.16)/.66))))
            if 'BodyJoint' in rest and cn in ('Walk','Run'):
                lift=(.055 if cn=='Walk' else .085)*max(0,math.sin(2*math.pi*(t-.24)))
            corrections.append((0,round(-low+lift,6),0))
        result[cn]=(frames,tracks,{('Root','translation'):(list(range(end+1)),corrections)})
    return result
