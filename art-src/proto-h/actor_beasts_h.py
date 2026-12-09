"""Sand pack and dune scorpion. Leg pivots follow their anatomical gait."""
import math
from actor_forms_h import *
from actor_motion_h import rot

def animal_moves(bones,scorp):
    clips={}
    def add(c,fs,curves,extra=None):
        tr={(j,'rotation'):[rot(*t) for t in values] for j,values in curves.items()}
        if extra:tr.update(extra)
        clips[c]=(fs,tr)
    def xs(seq):return [(x,0,0) for x in seq]
    body='Torso';head='Head'
    add('Idle',[0,15,30,45,60],{head:xs([0,-4,0,3,0]),'Tail':[(0,x,0) for x in [0,5,0,-6,0]]})
    legnames=[j for j,_,_ in bones if j.startswith('Leg')]
    for name,end,amp in [('Walk',28,25),('Run',18,34)]:
        fs=[round(end*i/8) for i in range(9)];ds=[2*math.pi*f/end for f in fs];curves={}
        for j in legnames:
            idx=int(j[3]);side=j[-1]
            p=(math.pi if side=='L' else 0)+idx*(math.pi if not scorp else math.pi*.63)
            if not scorp and name=='Run':p=(.37 if side=='L' else 0)+idx*math.pi*.79
            curves[j]=[(amp*math.sin(t+p),0,(-4 if side=='R' else 4)*math.cos(t+p)) for t in ds]
            knee='Knee'+j[3:]
            if knee in [b[0] for b in bones]:
                curves[knee]=xs([14*max(0,math.cos(t+p)) for t in ds])
        curves['Tail']=[(-3+4*math.cos(t),6*math.sin(t),0) for t in ds]
        curves[body]=xs([(2 if name=='Walk' else 4)*math.sin(2*t) for t in ds])
        add(name,fs,curves)
    if scorp:
        attack={'Tail':xs([0,-32,48,16,0]),'Tail2':xs([0,-20,35,10,0]),head:xs([0,-11,20,7,0])}
        for s in [-1,1]:
            attack['Pincer.'+('L' if s==1 else 'R')]=[(0,s*a,0) for a in [0,14,-20,-9,0]]
    else:
        attack={body:xs([0,-11,28,14,0]),head:xs([0,-35,25,5,0]),'Tail':xs([0,21,-18,-8,0]),
                'Leg0.L':xs([0,-18,-49,-27,0]),'Leg0.R':xs([0,-19,-46,-21,0])}
    add('Attack',[0,5,9,13,18],attack)
    add('Hit',[0,3,6,9],{head:xs([0,-17,-6,0]),body:xs([0,-5,-2,0])})
    y=next(p[1] for n,par,p in bones if n==body)
    add('Death',[0,6,13,20,23,30],{body:[(0,0,x) for x in [0,10,38,68,79,79]],
        head:xs([0,-13,18,33,37,37]),'Tail':xs([0,-13,8,20,29,29])},{
        (body,'scale'):[(1,x,1) for x in [1,1.03,.87,.70,.61,.61]],
        (body,'translation'):[(0,y*x,0) for x in [1,.91,.73,.53,.50,.50]]})
    return clips

def wolf():
    m=Sculpt(); fur=A(1,8); sand=A(4,8); snow=A(9,2); mask=A(1,13);shine=A(4,3)
    bones=[('Root',None,(0,0,0)),('Torso','Root',(0,.60,0)),('Head','Torso',(0,.87,.43)),
           ('Tail','Torso',(0,.74,-.56))]
    bulb(m,(0,.685,-.026),(.248,.273,.57),'Torso',fur,14,6)
    bulb(m,(0,.724,.236),(.262,.319,.329),'Torso',sand,12,5)
    bulb(m,(0,.801,.399),(.221,.238,.225),'Torso',snow,10,4)
    for s in [-1,1]:
        for j in range(3):
            x=s*(.104+.046*j);z=.365-.076*j
            sweep(m,[(x,.900,z,.089),(x+s*.064,.783,z-.048,.10),
                     (x+s*.059,.622+.012*j,z-.085,.019)],'Torso',A(4,5+j*2),7)
    bulb(m,(0,.944,.49),(.209,.201,.197),'Head',sand,12,5)
    bulb(m,(0,.870,.648),(.133,.090,.170),'Head',snow,10,4)
    bulb(m,(0,.909,.777),(.098,.062,.079),'Head',mask,9,3)
    bulb(m,(0,.813,.637),(.107,.049,.135),'Head',A(1,12),8,3)
    for s in [-1,1]:
        x=s*.148
        m.plaque([(s*.045,1.047),(s*.216,1.285),(s*.238,1.058),(s*.18,.99)],
                 .454,.145,'Head',mask,.032)
        m.plaque([(s*.103,1.052),(s*.198,1.216),(s*.195,1.059)],.474,.05,'Head',A(5,10))
        m.plaque([(s*.035,.986),(s*.19,1.03),(s*.196,.974),(s*.078,.94)],
                 .635,.072,'Head',mask,.014)
        bulb(m,(s*.13,.982,.638),(.047,.031,.018),'Head',shine,8,3)
        bulb(m,(s*.14,.982,.65),(.015,.027,.012),'Head',INK,7,2)
        sweep(m,[(s*.083,.857,.70,.033),(s*.083,.81,.71,.006)],'Head',CREAM,7)
    for idx,z in [(0,.334),(1,-.405)]:
        for s,side in [(1,'L'),(-1,'R')]:
            j=f'Leg{idx}.{side}';k=f'Knee{idx}.{side}';
            bones += [(j,'Torso',(s*.157,.662,z)),(k,j,(s*.173,.348,z-.024))]
            bulb(m,(s*.178,.548,z),(.112,.18,.144),j,fur,9,4)
            sweep(m,[(s*.173,.41,z,.081),(s*.172,.285,z-.036,.067),
                     (s*.175,.13,z+.025,.050)],k,sand,9)
            bulb(m,(s*.175,.089,z+.061),(.098,.089,.124),k,mask,9,3)
            for a in [-.041,.041]:
                bulb(m,(s*.175+a,.046,z+.137),(.036,.041,.067),k,A(9,5),7,2)
    sweep(m,[(0,.765,-.411,.113),(.015,.733,-.602,.139),(.048,.64,-.745,.118),
             (.089,.524,-.87,.076),(.124,.493,-.952,.019)],'Tail',fur,10)
    sweep(m,[(.069,.586,-.799,.102),(.098,.526,-.879,.077),(.128,.492,-.962,.013)],'Tail',snow,9)
    m.group='Elite_Add'
    for s in [-1,1]:
        sweep(m,[(s*.107,1.04,.426,.075),(s*.163,1.167,.367,.070),(s*.26,1.291,.33,.014)],'Head',T,8)
        for i in range(3):
            sweep(m,[(s*.1,.92-i*.02,.18-i*.135,.046),(s*.14,.998,.095-i*.135,.048),
                     (s*.19,1.073,.028-i*.135,.009)],'Torso',GOLD,6)
    return m,bones,animal_moves(bones,False),(.61,.36,.19)

def scorpion():
    m=Sculpt(); shell=A(5,12);rug=A(1,11);edge=A(4,6);tooth=A(8,3)
    bones=[('Root',None,(0,0,0)),('Torso','Root',(0,.382,0)),('Head','Torso',(0,.419,.31)),
           ('Tail','Torso',(0,.385,-.45)),('Tail2','Tail',(0,.80,-.683)),('Sting','Tail2',(0,1.105,-.40))]
    bulb(m,(0,.373,-.146),(.267,.175,.446),'Torso',shell,12,5)
    for j in range(4):
        bulb(m,(0,.422,-.442+j*.142),(.212+.013*j,.145,.113),'Torso',A(5,10+j%3),9,3)
    bulb(m,(0,.422,.289),(.27,.188,.233),'Head',rug,12,4)
    for s in [-1,1]:
        bulb(m,(s*.11,.533,.442),(.091,.061,.071),'Head',INK,9,3)
        bulb(m,(s*.109,.552,.482),(.055,.040,.029),'Head',G(1),7,2)
        sweep(m,[(s*.106,.381,.415,.062),(s*.095,.317,.50,.057),(s*.155,.336,.581,.013)],'Head',tooth,7)
    for idx,z in enumerate([.219,.062,-.108,-.289]):
        for s,side in [(1,'L'),(-1,'R')]:
            j=f'Leg{idx}.{side}'
            bones.append((j,'Torso',(s*.200,.409,z)))
            outer=.495+.036*(idx in (1,2)); bend=z+.116-.051*idx
            sweep(m,[(s*.199,.410,z,.066),(s*(outer-.101),.487,bend,.068),
                     (s*outer,.416,bend-.035,.049),(s*(outer+.084),.173,bend-.108,.034),
                     (s*(outer+.123),.012,bend-.153,.008)],j,rug,7)
            bulb(m,(s*(outer-.087),.478,bend),(.068,.058,.069),j,edge,6,2)
    for s,side in [(1,'L'),(-1,'R')]:
        j='Pincer.'+side;bones.append((j,'Head',(s*.194,.41,.344)))
        sweep(m,[(s*.166,.413,.298,.080),(s*.284,.417,.413,.071),(s*.393,.45,.552,.082)],j,shell,9)
        bulb(m,(s*.403,.46,.606),(.145,.12,.198),j,edge,12,4)
        sweep(m,[(s*.466,.438,.697,.072),(s*.502,.448,.829,.050),
                 (s*.454,.454,.918,.010)],j,rug,7)
        sweep(m,[(s*.35,.449,.713,.066),(s*.326,.456,.807,.04),
                 (s*.381,.459,.875,.010)],j,tooth,8)
    for i,(y,z,r,j) in enumerate([(.464,-.527,.13,'Tail'),(.611,-.656,.127,'Tail'),
         (.767,-.67,.115,'Tail'),(.918,-.612,.112,'Tail2'),(1.054,-.499,.104,'Tail2'),
         (1.122,-.351,.091,'Sting')]):
        bulb(m,(0,y,z),(r,r*1.05,r*1.03),j,shell if i%2==0 else edge,9,3)
    sweep(m,[(0,1.13,-.355,.084),(0,1.128,-.222,.067),(0,1.029,-.150,.042),
             (0,.934,-.128,.009)],'Sting',A(5,3),8)
    m.group='Elite_Add'
    for s in [-1,1]:
        for i in range(3):
            sweep(m,[(s*.172,.498,.10-i*.13,.057),(s*.219,.592,.072-i*.13,.042),
                     (s*.25,.678,.043-i*.13,.009)],'Torso',T,7)
    bulb(m,(0,.588,.29),(.065,.064,.075),'Head',T,10,3)
    return m,bones,animal_moves(bones,True),(.79,.41,.18)
