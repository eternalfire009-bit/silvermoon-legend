"""The bone levy and hired freeblade. Outlines and cross sections are in world metres."""
import math
from actor_forms_h import *
from actor_motion_h import gestures_v2
from rig_humanoid_h import humanoid,quat

def raider(role):
    skel=role=='mob_skeleton';m=Sculpt()
    ivory=A(9,2);bone_shade=A(2,7);steel=A(8,6);tunic=A(9,1)
    for s,side in [(1,'L'),(-1,'R')]:
        def part(j,c,levels,n=9):
            m.rings([(s*x,y,z,rx,rz) for x,y,z,rx,rz in levels],j+'.'+side,c,n,math.pi/n)
        def limb(joint,start,end,width,c):
            x,y,z=start;X,Y,Z=end
            sweep(m,[(s*x,y,z,width*1.12),(s*(.79*x+.21*X),.79*y+.21*Y,.79*z+.21*Z,width*.68),
                     (s*(.24*x+.76*X),.24*y+.76*Y,.24*z+.76*Z,width*.71),(s*X,Y,Z,width)],joint+'.'+side,c,6)
        if skel:
            limb('UpperLeg',(.133,.765,0),(.168,.447,.019),.076,ivory)
            for dx in [-.035,.032]:
                limb('LowerLeg',(.167+dx,.426,.009),(.177+dx,.132,.012),.040,ivory)
            limb('UpperArm',(.279,1.369,0),(.337,1.137,.008),.060,ivory)
            for dx in [-.023,.025]:
                limb('LowerArm',(.34+dx,1.131,.025),(.368+dx,.956,.072),.027,ivory)
            for name,x,y,z,r in [('UpperArm',.27,1.366,0,.079),('LowerArm',.34,1.14,.018,.054),
                                 ('LowerLeg',.163,.443,.026,.073),('Hand',.373,.925,.083,.069)]:
                bulb(m,(s*x,y,z),(r,r,r),name+'.'+side,bone_shade,7,3)
            for j in range(4):
                xx=s*(.117+j*.031)
                sweep(m,[(xx,.114,0,.028),(xx,.071,.057,.026),(xx,.039,.122+j*.007,.019),
                         (xx,.018,.165+j*.006,.014)],'Foot.'+side,ivory,6)
        else:
            part('Foot',BROWN,[(.176,0,.051,.102,.168),(.18,.068,.053,.119,.181),(.169,.177,0,.089,.109)])
            part('LowerLeg',BROWN,[(.17,.10,.01,.085,.096),(.166,.293,0,.105,.117),(.166,.435,.009,.092,.106)])
            part('UpperLeg',A(8,12),[(.166,.427,0,.091,.109),(.144,.663,-.008,.123,.128),(.129,.802,0,.117,.137)])
            part('UpperArm',tunic,[(.343,1.098,.008,.082,.093),(.313,1.237,.01,.105,.107),(.274,1.392,-.003,.121,.124)])
            part('LowerArm',A(8,9),[(.363,.968,.066,.080,.087),(.344,1.123,.022,.103,.101)])
            bulb(m,(s*.365,.933,.071),(.087,.087,.092),'Hand.'+side,BROWN,10,3)
            for j in range(3):
                bulb(m,(s*(.321+j*.046),.911,.144),(.027,.046,.031),'Hand.'+side,A(1,10),6,3)
            part('UpperArm',steel,[(.319,1.285,0,.137,.145),(.304,1.379,-.008,.16,.158),(.263,1.445,-.02,.09,.102)])
            for yy in [.20,.295]:
                part('LowerLeg',A(1,5),[(.169,yy-.017,0,.106,.113),(.17,yy+.022,0,.105,.114)],8)
    if skel:
        for j in range(8):
            y=.845+j*.052
            bulb(m,(0,y,-.024),(.065,.043,.070),'Chest' if y>1.11 else 'Spine',bone_shade,8,3)
        for s in [-1,1]:
            for j in range(5):
                y=1.306-j*.048;w=.226-.015*max(0,j-1)
                sweep(m,[(s*.032,y,-.043,.029),(s*w,y+.013,-.015,.038),(s*(w+.008),y-.026,.09,.036),
                         (s*(w*.65),y-.067,.156,.030),(s*.047,y-.081,.155,.022)],'Chest',ivory,6)
            sweep(m,[(s*.013,1.298,.12,.042),(s*.13,1.351,.112,.054),(s*.252,1.355,.009,.042)],'Chest',ivory,8)
            bulb(m,(s*.097,.766,.013),(.124,.088,.102),'Hips',ivory,8,3)
        bulb(m,(0,1.632,.011),(.214,.219,.178),'Head',ivory,12,5)
        for s in [-1,1]:
            bulb(m,(s*.088,1.651,.162),(.077,.058,.036),'Head',INK,9,3)
            bulb(m,(s*.089,1.651,.187),(.028,.022,.013),'Head',G(2),7,2)
            bulb(m,(s*.139,1.555,.11),(.055,.053,.055),'Head',bone_shade,8,3)
        m.plaque([(0,1.617),(.033,1.555),(-.034,1.555)],.18,.025,'Head',INK)
        bulb(m,(0,1.501,.085),(.132,.074,.104),'Head',ivory,10,3)
        for j in range(6):
            bulb(m,((j-2.5)*.033,1.528,.173),(.016,.030,.016),'Head',CREAM,6,2)
        m.plaque([(-.19,1.333),(.201,1.364),(.12,1.283),(-.152,1.203)],.157,.068,'Chest',T,.016)
    else:
        m.rings([(0,.637,-.014,.281,.191),(0,.786,0,.245,.178),(0,.912,0,.211,.151),
                 (0,1.124,0,.234,.171),(0,1.317,-.012,.284,.194),(0,1.408,-.015,.22,.143)],'Chest',tunic,11)
        m.rings([(0,.815,0,.25,.167),(0,.886,0,.239,.167)],'Hips',BROWN,10)
        m.plaque([(-.193,1.37),(-.112,1.393),(.202,.979),(.162,.899)],.192,.092,'Chest',BROWN,.023)
        m.plaque([(-.173,1.329),(.124,1.374),(.102,1.251),(-.115,1.172)],.20,.062,'Chest',T,.011)
        bulb(m,(0,1.607,.026),(.198,.178,.157),'Head',SKIN,12,5)
        m.rings([(0,1.643,.005,.231,.20),(0,1.708,-.009,.238,.199),(0,1.782,-.014,.175,.158),
                 (0,1.829,-.03,.076,.061)],'Head',steel,11)
        for s in [-1,1]:
            m.plaque([(s*.018,1.642),(s*.152,1.663),(s*.145,1.63),(s*.039,1.617)],.184,.035,'Head',INK,.012)
            bulb(m,(s*.103,1.631,.186),(.024,.018,.012),'Head',CREAM,7,2)
            m.plaque([(s*.025,1.552),(s*.139,1.56),(s*.155,1.504),(s*.073,1.478)],.154,.06,'Head',A(1,14),.02)
        bulb(m,(0,1.589,.185),(.039,.052,.04),'Head',SKIN,8,3)
    # Buckler has an iron rim, embossed enamel inset and central forged boss.
    for radius,z,c in [(.223,.21,BRONZE),(.199,.24,A(1,8)),(.153,.253,T)]:
        outline=[(.36+radius*math.cos(2*math.pi*i/12),1.031+radius*math.sin(2*math.pi*i/12)) for i in range(12)]
        m.plaque(outline,z,.055,'Hand.L',c,.022)
    bulb(m,(.36,1.029,.273),(.081,.081,.048),'Hand.L',steel,10,3)
    for j in range(6):
        a=2*math.pi*j/6
        bulb(m,(.36+.185*math.cos(a),1.03+.185*math.sin(a),.242),(.020,.021,.016),'Hand.L',SILVER,6,2)
    m.plaque([(-.398,.960),(-.341,.968),(-.392,1.361),(-.487,1.621),(-.458,1.34)],.118,.061,'Hand.R',SILVER,.024)
    sweep(m,[(-.461,1.011,.102,.030),(-.376,.973,.103,.032),(-.297,.968,.103,.025)],'Hand.R',BRONZE,8)
    m.group='Elite_Add'
    for s in [-1,1]:
        sweep(m,[(s*.12,1.723,-.008,.058),(s*.163,1.815,-.035,.05),
                 (s*.217,1.891,-.055,.009)],'Head',A(4,5),8)
    emblem(m,0,1.746,.113,.066,.074,'Head',T)
    return m,humanoid(),gestures_v2(role),(.48,.55,.59) if not skel else (.53,.27,.53)
