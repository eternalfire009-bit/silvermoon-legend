"""Species-specific pose direction and 30-fps keyframes. Axes are joint-local in bind space."""
from math import pi,sin,cos
from rig_humanoid_h import quat

# Species direction: walk amplitude, arm arc, pulse frequency, yaw, resting shoulder pitch,
# attack design, handedness and resting spine/arm pose. These are visible acting choices.
PROFILES={
'mini_lord':(33,23,1,15,-16,'maul',-1,12),
'crown_colossus':(30,20,2,-19,12,'hammer',1,-16),
'fest_winter':(32,21,2,9,7,'pounce',-1,19),
'fest_spring':(35,28,3,-13,-10,'gore',1,22),
'fest_hallow':(38,27,1,23,-21,'reap',1,-14),
'fest_moon':(31,25,2,-24,-25,'lance',-1,-23),
'golem':(28,17,1,-8,17,'stomp',-1,21),
'obsidian':(36,26,3,22,-25,'lunge',1,-18),
'skeleton':(37,27,3,-17,-17,'saber',-1,25),
'bonearcher':(32,22,2,21,-32,'draw',1,-18),
'ghoul_shaman':(29,24,3,-20,21,'totem',-1,29),
'throne_guard':(30,19,1,13,-8,'halberd',1,-24),
'sporeling':(30,31,2,17,19,'puff',1,29),
'spitter':(33,24,3,-17,-5,'spit',-1,-16),
'bomber':(40,32,3,23,-30,'barrel',1,11),
'ruin_sentinel':(27,18,2,-24,7,'beam',-1,-12),
'shard_stalker':(32,24,3,19,-15,'rake',1,17)}
def key(id):return id.split('_',1)[1]
def motion(id,bones):
    tag=key(id);stride,arm,pulse,yaw,slant,act,hand,spread=PROFILES[tag]
    names=[n for n,p,v in bones]; rest={n:tuple(p) for n,par,p in bones}
    bear=tag in ('fest_winter','fest_spring','spitter')
    short=tag in ('sporeling','spitter','bomber')
    rig={}
    def add(name,fs,func):
        tracks={}
        for j,n in enumerate(names):
            if n=='Root':continue
            xyz=[func(n,j,f/fs[-1]) for f in fs]
            if any(sum(abs(x) for x in v)>.01 for v in xyz):
                tracks[n,'rotation']=[quat(*v) for v in xyz]
        rig[name]=(fs,tracks)
        return tracks
    def side(n):return 1 if n.endswith('.L') else -1 if n.endswith('.R') else 0
    def idle(n,j,t):
        s=side(n);wave=sin(2*pi*t); delayed=sin(2*pi*t+.60)-sin(.60)
        if n=='Head':return (-.12*slant+wave*3.8,yaw*.57+delayed*(4+pulse),0)
        if n in ('Chest','Spine','Hips','Neck'):return ((slant*.16 if n=='Chest' else 0)+wave*2, yaw*.09+wave*pulse,delayed*.8)
        if n.startswith('UpperArm'):return (slant*s*.51+s*wave*(2+pulse),s*yaw*.25,-s*spread*.43)
        if n.startswith('LowerArm'):return (-abs(spread)*.43+delayed*pulse,s*spread*.17,0)
        if n.startswith('Hand'):return (s*spread*.32+s*delayed*2,-s*slant*.47,0)
        if n.startswith('Orbit'):return (wave*(4+j%3),wave*10+int(n[5:])*3,delayed*7)
        if n in ('Tail','Wick','SporeA','SporeB','BowTip','Keg','Cap'):return (wave*(5+pulse),delayed*yaw*.44,0)
        if n.startswith('Leg') or n.startswith('Knee'):return (wave*(1.5+j%3),s*2,s*delayed*.8)
        return (0,0,0)
    add('Idle',[0,10,21,33,45,57,66],idle)
    def gait(run):
        def pose(n,j,t):
            s=side(n);u=2*pi*t;v=sin(u);w=cos(u); step=stride*(1.37 if run else 1)
            if n.startswith('UpperLeg'):
                if tag=='spitter':step*=.72
                # Four-legged bosses retain a diagonal trot, breaking into a wider lope at high speed.
                return (s*step*v, s*(4 if run else 2)*w, s*(3.0 if bear else 1.5)*v)
            if n.startswith('LowerLeg'):return (max(0,-s*v)*(step*.8),0,0)
            if n.startswith('Foot'):return (-s*step*v*.35-max(0,-s*v)*(step*.38),0,0)
            if n.startswith('UpperArm'):return (slant*s*.40-s*(arm*(1.52 if run else 1))*v,s*yaw*.23, -s*spread*.39+s*w*2.5)
            if n.startswith('LowerArm'):return (-abs(spread)*.28+s*(7 if run else 4)*v,0,0)
            if n.startswith('Hand'):return (0,s*slant*.22+s*3*v,0)
            if n.startswith('Leg') or n.startswith('Knee'):
                k=int(n[3] if n.startswith('Leg') else n[4]);phase=(pi if s<0 else 0)+k*(.45 if run else 1)*pi
                if run:phase=(s*.19+k*.61)*pi
                p=sin(u+phase)
                if tag=='shard_stalker':step*=.82
                return ((step if n.startswith('Leg') else 17)*p,0,s*(4 if run else 3)*cos(u+phase))
            if n in ('Chest','Spine','Neck','Head','Hips'):
                return ((4 if run and n=='Chest' else 0)+sin(u*2)*(.8 if bear else 1.4),yaw*.14+v*(1+j%3),-w*(1+j%2))
            if n.startswith('Orbit'):
                k=int(n[5:]);return ((21 if run else 13)*sin(u+k),23*sin(u+k/2),6*cos(u+k))
            if n in ('Tail','Cap','Keg','Wick','SporeA','SporeB'):return (v*(4 if not run else 8),w*(5 if not run else 10),0)
            return (0,0,0)
        return pose
    add('Walk',[0,4,8,12,16,20,24,28,32],gait(False));add('Run',[0,3,5,7,10,13,15,17,20],gait(True))
    def keypose(t,middle=.5):
        frames=[0,.27,middle,.70,1] if middle==.5 else [0,.25,.45,.60,.78,1]
        values=([0,-.76,1,.33,0] if middle==.5 else [0,-.58,-1,1,.35,0])
        for k in range(len(frames)-1):
            if t<=frames[k+1]:
                r=(t-frames[k])/(frames[k+1]-frames[k]);return values[k]*(1-r)+values[k+1]*r
        return 0
    def strike(n,j,t,slam=False):
        s=side(n);u=keypose(t,.60 if slam else .5);p=sin(pi*t)
        if n=='Chest':return (u*(28 if slam or act in ('puff','hammer','stomp','gore','rake') else 15),hand*u*yaw,0)
        if n=='Hips':return (u*7,hand*u*(11+pulse),hand*u*3)
        if n in ('Spine','Neck'):return (u*(10 if bear else 7),hand*u*5,0)
        if n=='Head':return (u*(24 if act in ('spit','beam','pounce','gore') else 9),-hand*u*(8+pulse),u*2)
        if n.startswith('UpperArm'):
            hit=92 if slam else 61
            if act=='draw':return (-p*(90 if s>0 else 62),s*u*(10 if s>0 else 41),s*p*(11 if s>0 else 40))
            if act in ('totem','puff','barrel'):return (-p*(112 if s<0 else 76)+u*24,s*u*8,-s*p*19)
            if act in ('pounce','gore','hammer','stomp'):return (u*hit,s*u*11,s*(-p*15+u*9))
            return (u*hit*(1 if s==hand or slam else .41),s*u*yaw,-s*u*17)
        if n.startswith('LowerArm'):return (-p*(31 if s==hand else 20)+u*13,s*u*(21 if act=='draw' else 9),0)
        if n.startswith('Hand'):return (u*(21 if act=='lance' else 16),s*u*14,s*u*(27 if s==hand else 10))
        if n.startswith('UpperLeg'):return (-p*15+s*u*14,0,s*u*4)
        if n.startswith('LowerLeg'):return (p*30-s*u*11,0,0)
        if n.startswith('Foot'):return (-p*14+s*u*6,0,0)
        if n.startswith('Knee') or n.startswith('Leg'):return ((-u*43 if n.startswith('Leg') else p*28)*(.6+.1*(j%5)),s*u*6,s*u*8)
        if n.startswith('Orbit'):return (u*(20+j%7),u*(30+j*3),u*(12-j))
        if n in ('Cap','Pouch','Tail','Keg','BowTip','Tongue','SporeA','SporeB','Wick'):return (u*(18+j%8),hand*u*12,0)
        return (0,0,0)
    attack=add('Attack',[0,5,10,14,20],strike)
    if act=='spit':
        attack['Pouch','scale']=[(1,1,1),(1.33,1.37,1.32),(.74,.84,.83),(.93,.92,.91),(1,1,1)]
    if id.startswith('boss'):
        add('Slam',[0,10,18,24,31,40],lambda n,j,t:strike(n,j,t,True))
    def hit(n,j,t):
        s=side(n);v=(1-t)*sin(min(1,t/.31)*pi/2) if t else 0
        if n in ('Chest','Head'):return (-v*(19+pulse),v*yaw*.55,hand*v*4)
        if 'Arm' in n or n.startswith('Hand'):return (s*v*(12+j%8),s*v*6,s*v*spread*.4)
        if n.startswith('Orbit') or n in ('Pouch','Keg','Cap','Tail','Wick'):return (v*18,-v*yaw,0)
        return (0,0,0)
    add('Hit',[0,2,4,7,10],hit)
    def falling(n,j,t):
        s=side(n);k=min(1,t/.76);soft=k*k*(3-2*k);buck=sin(pi*k)
        if n=='Hips':return ((-96 if not bear else 12)*soft,hand*8*soft,hand*(15 if not bear else 75)*soft)
        if n in ('Spine','Chest','Neck'):return ((11 if n=='Chest' else 6)*soft+13*buck,hand*5*soft,0)
        if n=='Head':return (14*soft,hand*21*soft,hand*12*soft)
        if n.startswith('UpperLeg'):return ((-18-s*10)*soft-30*buck,s*11*soft,s*12*soft)
        if n.startswith('LowerLeg'):return ((28+s*11)*soft+59*buck,0,s*6*soft)
        if n.startswith('UpperArm'):return ((-16+s*12)*soft+s*17*buck,s*14*soft,s*(24+abs(spread)*.66)*soft)
        if n.startswith('LowerArm') or n.startswith('Hand'):return (-25*soft+s*12*buck,s*18*soft,s*15*soft)
        if n.startswith(('Leg','Knee','Orbit')):return ((32+j%9)*soft,s*21*soft,(j%2*2-1)*24*soft)
        if n in ('Cap','Pouch','Tail','Keg','BowTip','Wick','SporeA','SporeB'):return (-32*soft,hand*19*soft,hand*12*soft)
        return (0,0,0)
    fs=[0,5,11,17,23,27,32,36]
    death=add('Death',fs,falling)
    if (not id.startswith('boss') and tag not in ('skeleton','bonearcher','ghoul_shaman')) or tag in ('fest_winter','fest_spring'):
        death['Hips','scale']=[(1,1-.36*min(1,f/(36*.75)),1) for f in fs]
    if act in ('totem','puff'):
        def ritual(n,j,t):
            p=sin(pi*t)**1.5;v=sin(pi*2*t)
            if n.startswith('UpperArm'):return (-p*(130 if act=='puff' or side(n)<0 else 68),0,-side(n)*p*26)
            if n=='Head':return (-p*22,v*6,0)
            if n=='Chest':return (-p*12,v*5,0)
            if n=='Cap':return (-p*20,v*12,0)
            if n.startswith('Spore'):return (0,v*19,side(n)*p*12)
            return strike(n,j,t) if n.startswith('Hand') else (0,0,0)
        F=[0,5,10,15,20,25,30];cast=add('Cast',F,ritual)
        if act=='puff':cast['Cap','scale']=[(1+.17*sin(pi*f/30),1-.14*sin(pi*f/30),1+.17*sin(pi*f/30)) for f in F]
    if act=='barrel':
        def fuse(n,j,t):
            a,y,z=gait(True)(n,j,t)
            if n=='Wick':return (22*sin(4*pi*t),19*sin(6*pi*t),17*cos(4*pi*t))
            if n=='Head':return (a-7,16*sin(2*pi*t),z)
            return (a,y,z)
        add('Fuse',[0,3,6,9,12,15,18,21,24],fuse)
        ex=add('Explode',[0,4,8,10,13,18],lambda n,j,t:(side(n)*60*t,side(n)*34*t,side(n)*23*t))
        ex['Hips','scale']=[(v,v,v) for v in (1,.91,1.26,.78,.17,.008)]
    return rig
