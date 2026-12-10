"""C2b cast. Sculpt coordinates are metres before each character's fitted proportion transform.
Circular cross-sections follow the same anatomical landmarks in both LODs.
"""
from math import sin, cos, pi
from mathutils import Vector
from c2b_mesh import Sculpt, export
from c2b_rig import humanoid, SOCKETS
from c2b_motion import performance

HEIGHT={'hero_knight':1.8,'hero_mage':1.8,'hero_archer':1.8,'unit_shield':1.55,'unit_spear':1.85,'unit_bow':1.7,'unit_mage':1.8,'unit_healer':1.7,'unit_knight':2.,'unit_engineer':1.65,'unit_militia':1.65,'unit_villager':1.65,'unit_villager_f':1.55,'mob_mercenary':1.7}
def A(r,c):return ('Atlas',r,c)
T=('Tint',12,2)
WHITE=A(0,0); INK=A(0,15); SILVER=A(8,2); STEEL=A(8,8); GUN=A(8,13); GOLD=A(4,3); BRASS=A(4,9)
LINEN=A(2,1); LEATHER=A(1,10); EARTH=A(1,14); SKIN=A(9,1); SHADOW=A(9,5); BLUSH=A(5,2)
ROYAL=A(6,13); TEAL=A(6,8); RED=A(5,14); GREEN=A(3,12); PLUM=A(7,14); LILAC=A(7,8)
GLOW=('Glow',11,8)
HERO=('hero_knight','hero_archer','hero_mage')
VILL=('unit_villager','unit_villager_f')
COL={'hero_knight':(SILVER,ROYAL,GOLD),'hero_mage':(ROYAL,LINEN,SILVER),'hero_archer':(GREEN,LEATHER,GOLD),
     'unit_shield':(STEEL,GREEN,GUN),'unit_knight':(GUN,RED,STEEL),'unit_spear':(A(4,7),LEATHER,BRASS),
     'unit_bow':(GREEN,LEATHER,A(3,5)),'unit_mage':(PLUM,LILAC,BRASS),'unit_healer':(LINEN,GOLD,WHITE),
     'unit_engineer':(LEATHER,LINEN,BRASS),'unit_militia':(A(4,8),A(1,11),EARTH),'unit_villager':(LINEN,LEATHER,A(4,5)),
     'unit_villager_f':(GREEN,LINEN,A(3,6)),'mob_mercenary':(LINEN,T,GUN)}
# The first number fits the structural silhouette (hair, hat, hood or plume), excluding equipment.
CROWN={'unit_knight':2.02,'unit_mage':1.98,'unit_bow':1.89,'unit_villager':1.83,'unit_shield':1.81,'unit_healer':1.82,
       'unit_engineer':1.81,'unit_villager_f':1.81,'unit_spear':1.84,'unit_militia':1.81,'mob_mercenary':1.88}
WIDTH={'unit_knight':1.06,'unit_shield':1.13,'unit_spear':.87,'unit_mage':.92,'unit_bow':.92,'unit_engineer':1.07,'unit_villager_f':.92}
SECOND={'hero_knight':['Cape','CapeHem','Hair'],'hero_mage':['Cape','CapeHem','Hair'],'hero_archer':['Cape','CapeHem','Hair'],
    'unit_knight':['Plume'],'unit_mage':['Robe','HoodTip'],'unit_healer':['Robe'],'unit_bow':['Feather'],'unit_spear':['Pennon'],
    'unit_engineer':['Apron'],'unit_villager':['Sack','FarmGrip'],'unit_villager_f':['Apron','Basket'],'unit_militia':['Headband'],'mob_mercenary':['Crest'],'unit_shield':['Tabard']}

class Form:
    def __init__(self,role,low):
        self.m=Sculpt(); self.low=low; self.role=role; self.detail=not low
        self.n=(18 if role in HERO else (8 if role=="unit_villager_f" else 10 if role in VILL else 12)) if not low else 5
    def group(self,name): self.m.group='LOD1' if self.low else name
    def ring(self,levels,j,c,n=None):
        self.m.rings(levels,j,c,n or self.n,pi/(n or self.n))
    def bulb(self,center,rad,j,c,n=None,lat=None):
        x,y,z=center; a,b,d=rad; n=n or self.n; lat=lat or (5 if self.detail else 2)
        # True shared poles and regularly spaced latitudes avoid micro-triangle cap fans.
        vs=[(x,y-b,z)];faces=[]
        for k in range(1,lat+1):
            p=(k/(lat+1)-.5)*pi
            for i in range(n):
                th=2*pi*(i+.5)/n
                vs.append((x+a*cos(p)*cos(th),y+b*sin(p),z+d*cos(p)*sin(th)))
        top=len(vs);vs.append((x,y+b,z))
        for i in range(n):
            h=(i+1)%n;faces.append((0,i+1,h+1))
            for k in range(lat-1):
                a0=1+k*n+i; b0=1+k*n+h;faces.append((a0,a0+n,b0+n,b0))
            faces.append((1+(lat-1)*n+i,top,1+(lat-1)*n+h))
        self.m.solid(vs,faces,j,c)
    def rod(self,p,q,r,s,j,c,n=None):
        p=Vector(p);q=Vector(q);d=(q-p).normalized()
        guide=Vector((0,0,1)) if abs(d.z)<.9 else Vector((0,1,0))
        u=d.cross(guide).normalized();v=d.cross(u).normalized();n=n or (8 if self.detail else 4)
        rings=[];faces=[]
        for o,w in [(p,r),(q,s)]:
            rings.extend([tuple(o+w*(cos(2*pi*i/n)*u+sin(2*pi*i/n)*v)) for i in range(n)])
        faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
        faces.extend((i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n))
        self.m.solid(rings,faces,j,c)
    def plate(self,xy,z,thick,j,c,ridge=0):self.m.plaque(xy,z,thick,j,c,ridge)
    def band(self,x,y,z,rx,rz,h,j,c,n=None):
        self.ring([(x,y,z,rx*.97,rz*.97),(x,y+h,z,rx,rz)],j,c,n)
    def crescent(self,x,y,z,r,j,c):
        path=[(-.72,.80),(-.97,.35),(-1,-.13),(-.78,-.61),(-.33,-.91),(.18,-.96),(.65,-.70),(.96,-.22),(.99,.10),(.65,-.28),(.22,-.46),(-.17,-.40),(-.46,-.18),(-.60,.18),(-.57,.53)]
        self.plate([(x+a*r,y+b*r) for a,b in path],z,.027,j,c)
    def spike(self,p,q,rx,rz,j,c,n=None):
        x,y,z=p;xx,yy,zz=q;n=n or (7 if self.detail else 4)
        verts=[(x+rx*cos(2*pi*i/n),y,z+rz*sin(2*pi*i/n)) for i in range(n)]+[(xx,yy,zz)]
        faces=[tuple(reversed(range(n)))]+[(i,(i+1)%n,n) for i in range(n)]
        self.m.solid(verts,faces,j,c)

def uniform(f):
    r=f.role;main,sub,trim=COL[r]; h=r in HERO;kn=r=='unit_knight';shield=r=='unit_shield';female=r=='unit_villager_f'
    plate=h or kn or shield or r=='mob_mercenary'
    f.group('Body')
    f.ring([(0,.55,-.012,.242,.16),(0,.68,0,.219,.154),(0,.83,0,.219,.16),(0,1.07,-.007,.267,.18),(0,1.22,-.016,.24,.159),(0,1.28,-.012,.167,.12)],'Chest',main)
    f.band(0,.68,0,.234,.172,.077,'Hips',LEATHER)
    f.plate([(-.066,.69),(.067,.69),(.072,.764),(-.067,.767)],.18,.031,'Hips',trim,.014)
    f.band(0,1.245,-.003,.155,.132,.07,'Neck',sub)
    for s,side in [(1,'L'),(-1,'R')]:
        arm='UpperArm.'+side; lower='LowerArm.'+side;hand='Hand.'+side;leg='UpperLeg.'+side;knee='LowerLeg.'+side;foot='Foot.'+side
        def rings(ls,j,c):f.ring([(s*x,y,z,a,b) for x,y,z,a,b in ls],j,c)
        rings([(.144,.32,0,.097,.095),(.14,.47,0,.117,.123),(.128,.61,-.012,.129,.14),(.118,.686,-.018,.122,.12)],leg,sub if not h else GUN)
        rings([(.158,.105,0,.092,.096),(.157,.223,0,.103,.114),(.152,.37,.005,.099,.101)],knee,GUN if plate else EARTH)
        rings([(.155,0,.055,.119,.163),(.155,.035,.069,.13,.176),(.153,.105,.067,.13,.175),(.154,.20,-.004,.099,.103)],foot,STEEL if h or kn else LEATHER)
        if f.detail:
            f.band(s*.156,.035,.072,.131,.174,.021,foot,GUN if plate else EARTH)
            f.band(s*.154,.175,.002,.105,.11,.047,knee,trim if h or kn else LEATHER)
            if plate:f.bulb((s*.152,.357,.087),(.11,.106,.062),knee,SILVER if h else STEEL,10,3)
        rings([(.336,.924,.007,.083,.094),(.316,1.047,-.005,.109,.114),(.265,1.17,-.011,.121,.119)],arm,main)
        rings([(.36,.742,.058,.082,.086),(.348,.832,.039,.104,.105),(.333,.965,.017,.087,.089)],lower,STEEL if h or kn else LEATHER if plate or r in ('unit_bow','unit_spear') else sub)
        f.bulb((s*.364,.718,.075),(.095,.103,.097),hand,GUN if kn or h and r!='hero_mage' else SKIN)
        f.bulb((s*.312,.738,.122),(.046,.063,.047),hand,STEEL if kn else SKIN,7 if f.detail else 4,2 if f.detail else 1)
        if f.detail:
            f.band(s*.352,.776,.053,.094,.104,.037,lower,trim if plate else EARTH,9)
        if plate or r in ('unit_spear','unit_militia'):
            width=.175 if kn else .15 if h or shield else .115
            f.bulb((s*.277,1.16,-.014),(width,.146,.156),arm,SILVER if h else STEEL if kn or shield else LEATHER if r=='unit_spear' else main)
            if f.detail:f.band(s*.29,1.105,.002,width*.98,.151,.033,arm,trim)
        if f.detail and h:
            for y in [.825,.902,1.005]:
                f.rod((s*.042,y,.179),(s*.19,y+.075,.131),.021,.027,'Chest',trim,7)
            f.plate([(s*.03,.70),(s*.18,.70),(s*.201,.50),(s*.11,.412),(s*.047,.472)],.15,.081,'Hips',STEEL,.022)
    if h:
        if r=='hero_mage':
            f.ring([(0,.388,-.02,.278,.18),(0,.422,-.018,.271,.178),(0,.72,0,.216,.155)],'Hips',LINEN)
            for s in (-1,1):
                f.plate([(s*.081,.686),(s*.188,.704),(s*.266,.419),(s*.152,.341)],.132,.086,'Hips',ROYAL,.028)
        f.band(0,1.195,.002,.209,.169,.087,'Neck',ROYAL)
        f.crescent(0,1.126,.201,.082,'Chest',GOLD)
        f.plate([(-.125,.68),(.127,.68),(.118,.397),(0,.294),(-.116,.398)],.181,.06,'Hips',ROYAL,.019)
        if f.detail:f.crescent(0,.477,.206,.052,'Hips',GOLD)
    elif r=='unit_shield':
        if f.detail:
            # Broken rows of mail scallops beneath the bevor, raised against the dark cuirass.
            for row in range(4):
                for col in range(5-row%2):
                    x=(col-(4-row%2)/2)*.072;y=.80+row*.079
                    f.plate([(x-.031,y+.027),(x+.03,y+.027),(x+.027,y),(x,y-.03),(x-.029,y)],.177-.65*x*x,.014,'Chest',STEEL if (row+col)%2 else GUN,.015)
        f.plate([(-.077,.68),(.077,.68),(.073,.422),(0,.375),(-.073,.422)],.174,.035,'Tabard',T)
    elif r in ('unit_mage','unit_healer','unit_villager_f','hero_mage'):
        joint='Robe' if r in ('unit_mage','unit_healer') else 'Hips'
        f.ring([(0,.108,-.016,.319,.233),(0,.154,-.015,.326,.234),(0,.46,-.01,.264,.19),(0,.72,-.008,.215,.155)],joint,main)
        f.band(0,.142,-.012,.32,.235,.033,joint,trim)
        if r!='unit_villager_f':f.plate([(-.079,.7),(.079,.7),(.126,.173),(0,.125),(-.12,.175)],.226,.08,joint,sub,.012)
    elif r in ('unit_spear','unit_knight','mob_mercenary'):
        f.plate([(-.15,1.19),(.15,1.19),(.117,.77),(.148,.512),(0,.401),(-.146,.513)],.186,.073,'Chest',T if r in ('unit_knight','mob_mercenary') else main,.010)
        if f.detail:f.plate([(0,1.114),(.025,1.043),(.086,1.022),(.025,1.003),(0,.91),(-.026,1.004),(-.087,1.024),(-.025,1.046)],.208,.02,'Chest',GOLD)
    if r in ('unit_engineer','unit_villager_f'):
        f.plate([(-.13,1.20),(.134,1.20),(.164,.97),(.193,.56),(.151,.491),(-.149,.50),(-.198,.56)],.179,.050,'Apron',LEATHER if r=='unit_engineer' else LINEN,.023)
        if f.detail:
            for x in [-.087,.087]:f.plate([(x-.044,.755),(x+.043,.755),(x+.037,.662),(x,.64),(x-.037,.664)],.211,.018,'Apron',EARTH if r=='unit_engineer' else A(2,4))
    if r=='unit_militia' and f.detail:
        for row in range(4):
            for col in range(3):
                x=(col-1)*.1+.018*(row%2);y=.814+row*.098
                f.plate([(x-.048,y),(x,y+.052),(x+.048,y),(x,y-.052)],.176-.7*x*x,.016,'Chest',A(4,7+(row+col)%2),.016)


def head(f):
    r=f.role;h=r in HERO;j='Head';main,sub,trim=COL[r];n=f.n;f.group('Body')
    if r!='unit_knight':
        f.ring([(0,1.282,.047,.086,.082),(0,1.307,.05,.157,.133),(0,1.368,.053,.209,.16),(0,1.445,.049,.246,.183),
                (0,1.548,.032,.255,.196),(0,1.634,.007,.251,.202),(0,1.71,-.009,.20,.174),(0,1.746,-.017,.12,.113)],j,SKIN)
        for s in [-1,1]:
            f.bulb((s*.244,1.466,.013),(.045,.067,.047),j,SHADOW,8 if f.detail else 4,3 if f.detail else 1)
            x=s*.102
            # Flatten the sides of every eye around the head to keep the gaze coherent at a three-quarter view.
            quad=[(.044,1.517),(.068,1.547),(.114,1.558),(.162,1.545),(.17,1.518),(.151,1.482),(.101,1.472),(.064,1.482)]
            outline=[(s*xx,yy) for xx,yy in quad]
            f.plate(outline,.224,.037,j,INK,.008)
            f.plate([(x+(xx-x)*.84,1.515+(yy-1.515)*.74) for xx,yy in outline],.235,.012,j,WHITE,.003)
            f.bulb((x,1.516,.239),(.035,.038,.015),j,TEAL if h else EARTH,10 if f.detail else 5,3 if f.detail else 1)
            if f.detail:
                f.bulb((x,1.517,.251),(.0215,.027,.009),j,INK,7,2)
                f.plate([(x-.014,1.528),(x+.001,1.529),(x-.001,1.541),(x-.015,1.540)],.26,.009,j,WHITE)
            f.plate([(s*.048,1.56),(s*.110,1.577),(s*.169,1.59),(s*.18,1.577),(s*.126,1.559),(s*.052,1.54)],.218,.041,j,A(8,13) if h else EARTH,.006)
        f.bulb((0,1.446,.232),(.037,.042,.031),j,SHADOW,9 if f.detail else 5,3 if f.detail else 1)
        smile=.012 if r in HERO else .018 if r in ('unit_militia','unit_villager_f','unit_engineer') else .009
        f.plate([(-.061,1.39),(-.027,1.379),(.012,1.377),(.047,1.385),(.068,1.385+smile),(.055,1.372),(.026,1.361),(-.015,1.359),(-.047,1.37)],.230,.041,j,A(9,13),.005)
        if f.detail and r in HERO:
            f.plate([(-.019,1.378),(.010,1.38),(.045,1.386),(.026,1.377),(-.003,1.374)],.238,.012,j,LINEN)
    if h or r in ('unit_militia','unit_engineer','unit_villager','unit_villager_f','unit_bow'):
        hair=A(0,2) if h else EARTH
        f.ring([(0,1.60,-.035,.254,.176),(0,1.67,-.038,.254,.203),(0,1.744,-.049,.196,.168),(0,1.774,-.053,.107,.089)],j,hair)
        for i in range(9 if f.detail else 5):
            t=(i/(8 if f.detail else 4)-.5)*2.84
            x=.233*sin(t); z=.188*cos(t)-.012;y=1.652+.032*abs(sin(t))
            w=.065 if f.detail else .092
            f.spike((x,y,z),(x+.035+.05*sin(t),y-.085-.029*cos(t+i),z+.035),w,.067,j,A(0,i%3+1) if h else A(1,13+i%3),7 if f.detail else 4)
        if h:
            f.bulb((0,1.521,-.105),(.252,.232,.15),'Hair',A(0,4),14 if f.detail else 6,4 if f.detail else 2)
            for i in range(9 if f.detail else 4):
                a=pi*i/(8 if f.detail else 3);xx=.226*cos(a);zz=-.061-.15*sin(a)
                f.spike((xx,1.514,zz),(xx+.035*cos(a),1.361+.026*sin(i*3),zz-.045),.079,.073,'Hair',A(0,2+i%4))
            for i in range(10 if f.detail else 5):
                a=i*2*pi/(10 if f.detail else 5);x=.164*cos(a);z=-.053+.13*sin(a)
                f.spike((x,1.726,z),(x+.070*cos(a)+.035,1.813+.036*sin(a*3+.4),z-.05),.094,.099,'Hair',A(0,1+i%4),8 if f.detail else 4)
            f.band(0,1.618,-.001,.25,.208,.031,j,SILVER)
            for s in [-1,1]:
                f.plate([(0,1.592),(s*.095,1.626),(s*.232,1.634),(s*.224,1.656),(s*.095,1.653),(0,1.624)],.209,.057,j,GOLD,.013)
            f.crescent(0,1.633,.249,.061,j,SILVER)
            f.plate([(0,1.596),(.029,1.635),(0,1.677),(-.029,1.633)],.266,.027,j,TEAL,.016)
            return
    if r in ('unit_shield','unit_spear','mob_mercenary','unit_knight'):
        knight=r=='unit_knight'
        dark=GUN if knight else STEEL
        f.ring([(0,1.598,-.016,.269,.221),(0,1.66,-.025,.276,.231),(0,1.735,-.036,.238,.211),(0,1.797,-.037,.161,.15),(0,1.825,-.031,.062,.066)],j,dark)
        if r=='unit_shield':
            f.ring([(0,1.588,.002,.334,.284),(0,1.617,-.004,.356,.293),(0,1.652,-.018,.273,.229)],j,STEEL)
            f.band(0,1.602,-.005,.347,.287,.019,j,SILVER)
        else:
            f.band(0,1.591,-.005,.268,.224,.038,j,SILVER)
        if knight:
            f.ring([(0,1.267,.022,.14,.123),(0,1.321,.026,.21,.175),(0,1.477,.026,.268,.205),(0,1.634,.006,.269,.219)],j,GUN)
            f.plate([(-.215,1.51),(0,1.468),(.215,1.51),(.206,1.571),(0,1.532),(-.21,1.572)],.231,.084,j,INK,.021)
            f.plate([(-.205,1.495),(0,1.45),(.203,1.497),(.173,1.333),(0,1.282),(-.173,1.334)],.222,.087,j,STEEL,.037)
            if f.detail:
                for x in [-.113,-.057,.057,.113]:f.plate([(x-.010,1.35),(x+.009,1.351),(x+.013,1.433),(x-.011,1.436)],.258-abs(x)*.19,.022,j,GUN)
            f.band(0,1.811,-.042,.075,.084,.044,j,BRASS)
            for i in range(5 if f.detail else 2):
                z=-.05-i*.053
                f.bulb((0,1.906-i*.014,z),(.074-i*.004,.113,.090),'Plume',A(5,10+i),8 if f.detail else 4,3)
                f.spike((0,1.91-i*.012,z),(0,1.90-i*.041,z-.13),.065,.074,'Plume',RED)
        if r=='unit_spear':
            f.plate([(-.029,1.684),(.027,1.684),(.035,1.495),(0,1.47),(-.029,1.495)],.238,.039,j,SILVER,.019)
        if r=='mob_mercenary':
            for s in [-1,1]:
                f.plate([(s*.19,1.67),(s*.35,1.86),(s*.345,1.76),(s*.292,1.706),(s*.358,1.743),(s*.274,1.624)],.067,.096,'Crest',SILVER,.021)
        if not knight:
            for s in [-1,1]:
                f.plate([(s*.194,1.622),(s*.262,1.637),(s*.267,1.45),(s*.218,1.383),(s*.196,1.41)],.087,.122,j,dark,.025)
    elif r in ('unit_mage','unit_healer','unit_villager_f','unit_bow'):
        c=main if r not in ('unit_villager_f','unit_healer') else LINEN
        f.ring([(0,1.609,-.032,.277,.207),(0,1.674,-.051,.286,.234),(0,1.755,-.06,.23,.196),(0,1.802,-.067,.128,.108)],j,c)
        for s in [-1,1]:
            f.plate([(s*.026,1.65),(s*.114,1.715),(s*.234,1.685),(s*.293,1.54),(s*.286,1.34),(s*.205,1.275),(s*.193,1.365),(s*.227,1.486),(s*.202,1.61),(s*.112,1.654)],.159,.219,j,c,.046)
            if f.detail:f.rod((s*.035,1.646,.2),(s*.19,1.682,.164),.018,.017,j,trim)
        if r=='unit_mage':
            f.ring([(0,1.707,-.059,.245,.216),(.055,1.819,-.09,.176,.148),(.112,1.924,-.119,.102,.086),(.163,1.961,-.124,.058,.051),(.204,1.926,-.108,.017,.024)],'HoodTip',PLUM)
        if r=='unit_bow':
            f.plate([(.158,1.659),(.302,1.899),(.311,1.79),(.259,1.744),(.291,1.752),(.202,1.662)],-.018,.055,'Feather',A(5,5),.022)
        if r=='unit_villager_f':f.bulb((.224,1.37,-.146),(.10,.09,.08),j,LINEN)
    elif r=='unit_villager':
        f.ring([(0,1.609,0,.35,.294),(0,1.633,0,.37,.308),(0,1.665,-.014,.246,.209),(0,1.754,-.029,.23,.183),(0,1.809,-.035,.164,.138),(0,1.824,-.036,.083,.073)],j,A(4,6))
        f.band(0,1.66,-.014,.245,.207,.042,j,LEATHER)
    elif r=='unit_engineer':
        f.ring([(0,1.638,-.024,.255,.217),(0,1.737,-.03,.239,.205),(0,1.797,-.042,.163,.136),(0,1.812,-.044,.079,.072)],j,LEATHER)
        for s in [-1,1]:
            f.bulb((s*.118,1.69,.162),(.09,.081,.062),j,BRASS)
            f.bulb((s*.118,1.69,.209),(.067,.057,.028),j,A(6,9),8,3)
            if f.detail:f.plate([(s*.117,1.714),(s*.15,1.715),(s*.118,1.681)],.236,.015,j,A(6,2))
    elif r=='unit_militia':
        f.band(0,1.596,-.012,.258,.206,.057,j,RED)
        f.plate([(.178,1.627),(.281,1.65),(.369,1.62),(.267,1.606),(.343,1.55),(.254,1.578)],-.088,.049,'Headband',RED)


def equipment(f):
    r=f.role; h=r in HERO;f.group('Body'); j='Hand.R';k='Hand.L'
    x=-.379; z=.11
    if h:
        f.group('Cape_Default')
        # Back-facing royal mantle is wider than the shoulders, with shaped side gores and descending folds.
        def level(y,width,z0,scallop):
            n=9 if f.detail else 5
            return [(u*width,y-scallop*cos(u*pi*2)**2,z0-.077*cos(u*2*pi))
                    for u in [-1+2*i/(n-1) for i in range(n)]]
        rows=[level(1.248,.220,-.159,0),level(1.02,.317,-.189,0),level(.74,.36,-.237,0),level(.43,.396,-.282,.024),level(.207,.432,-.34,.102)]
        for i in range(4):
            for a in range(len(rows[0])-1):
                vs=[rows[i][a],rows[i][a+1],rows[i+1][a+1],rows[i+1][a]]
                back=[(u,v,w-.021) for u,v,w in vs]
                f.m.solid(vs+back,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(3,7,6,2)],'Cape' if i<2 else 'CapeHem',T)
        f.group('HeldDefault')
    if r=='unit_knight':f.group('HeldDefault')
    if r in ('hero_knight','unit_knight','unit_shield','mob_mercenary'):
        if r=='unit_knight':x=-.16;z=.245
        y=.73;length=.59 if r in HERO else .42 if r=='unit_shield' else .61
        f.rod((x,y+.145,z),(x,y-.107,z),.04,.039,j,LEATHER)
        f.bulb((x,y+.151,z),(.051,.061,.049),j,GOLD,8 if f.detail else 4,2)
        f.plate([(x-.14,y-.081),(x-.09,y-.044),(x,y-.061),(x+.09,y-.044),(x+.14,y-.081),(x+.13,y-.111),(x,y-.105),(x-.128,y-.113)],z+.036,.069,j,GOLD,.015)
        wide=.072 if r=='unit_knight' else .051
        f.plate([(x-wide,y-.097),(x+wide,y-.097),(x+wide*.74,y-length),(x,y-length-.10),(x-wide*.74,y-length)],z+.026,.057,j,SILVER,.028)
    if r in ('unit_shield','unit_militia','mob_mercenary'):
        if r=='unit_shield':
            center=.355
            outline=[(-.197,.13),(.196,.13),(.196,1.00),(.158,1.047),(-.137,1.047),(-.197,.977)]
            f.plate([(center+a,b) for a,b in outline],.279,.122,k,GUN,.016)
            f.plate([(center+a*.86,.587+(b-.587)*.9) for a,b in outline],.302,.062,k,T,.017)
            if f.detail:
                f.plate([(center-.046,.854),(center+.046,.854),(center+.06,.51),(center,.415),(center-.055,.51)],.332,.024,k,SILVER,.013)
                for s in [-1,1]:
                    for y in [.198,.631,.969]:f.bulb((center+s*.152,y,.316),(.022,.025,.014),k,BRASS,7,2)
        else:
            x0=.358; cy=.775; radius=.255 if r=='unit_militia' else .17
            f.rod((x0,cy,.202),(x0,cy,.279),radius,radius,k,STEEL,16 if f.detail else 7)
            f.rod((x0,cy,.277),(x0,cy,.301),radius*.88,radius*.88,k,LEATHER if r=='unit_militia' else T,14 if f.detail else 6)
            f.bulb((x0,cy,.315),(.078,.078,.05),k,SILVER,9 if f.detail else 5,3)
            if f.detail and r=='unit_militia':
                for a in [-.111,0,.111]:f.rod((x0+a,cy-radius*.74,.303),(x0+a,cy+radius*.74,.303),.009,.008,k,EARTH,4)
    if r=='unit_militia':
        f.rod((x,.47,z),(x,1.07,z),.038,.032,j,LEATHER)
        f.plate([(x-.03,.96),(x-.16,.953),(x-.222,1.004),(x-.203,1.139),(x-.121,1.102),(x-.018,1.07)],.162,.093,j,STEEL,.028)
    if r in ('hero_mage','unit_mage','unit_healer','unit_spear'):
        maxy=2.73 if r=='unit_spear' else 2.11 if r in ('unit_mage','hero_mage') else 1.91
        # Fit prop height after conversion into metres (the visible spear tip sits around 2.8 m).
        maxy=maxy*CROWN.get(r,1.846)/HEIGHT[r]
        f.rod((x,.082,z),(x,maxy-.27,z),.035,.034,j,LEATHER,10 if f.detail else 5)
        f.band(x,maxy-.34,z,.051,.051,.078,j,BRASS)
        if r=='unit_spear':
            f.plate([(x,maxy),(x-.078,maxy-.244),(x-.042,maxy-.318),(x+.042,maxy-.318),(x+.076,maxy-.244)],z+.049,.08,j,SILVER,.046)
            f.plate([(x,maxy-.33),(x-.237,maxy-.37),(x-.132,maxy-.427),(x-.266,maxy-.499),(x,maxy-.469)],z,.025,'Pennon',A(4,7))
        elif r=='unit_healer':
            cy=maxy-.124
            f.rod((x,cy,z-.039),(x,cy,z+.036),.113,.113,j,GOLD,12)
            for i in range(8 if f.detail else 4):
                a=2*pi*i/(8 if f.detail else 4); dx,dy=cos(a),sin(a)
                f.plate([(x+.084*dx-.031*dy,cy+.084*dy+.031*dx),(x+.15*dx,cy+.15*dy),(x+.084*dx+.031*dy,cy+.084*dy-.031*dx)],z+.026,.046,j,BRASS)
            f.bulb((x,cy,z+.049),(.058,.058,.032),j,('Glow',11,0),8,2)
        else:
            for s in [-1,1]:
                f.rod((x,maxy-.333,z),(x+s*.093,maxy-.218,z),.047,.034,j,BRASS)
                f.rod((x+s*.093,maxy-.218,z),(x+s*.087,maxy-.119,z),.034,.013,j,GOLD)
            f.ring([(x,maxy-.277,z,.031,.028),(x,maxy-.174,z,.089,.075),(x,maxy-.142,z,.083,.073),(x,maxy-.012,z,.015,.014)],j,GLOW if r=='unit_mage' else ('Glow',11,6),7)
    if r in ('unit_bow','hero_archer'):
        pts=[(.389,.252,.107),(.489,.376,.112),(.542,.541,.125),(.49,.698,.132),(.44,.749,.128),(.49,.819,.126),(.54,1.015,.119),(.493,1.173,.112),(.398,1.312,.109)]
        for i,(p,q) in enumerate(zip(pts,pts[1:])):f.rod(p,q,.035 if i not in (0,7) else .022,.036 if i!=7 else .017,k,BRASS if h else LEATHER)
        f.rod(pts[0],pts[-1],.009,.009,k,LINEN,4)
        sx=.24 if h else -.214;sz=-.08 if h else -.18
        f.rod((sx,.48 if h else .83,sz),(sx+.07,.89 if h else 1.39,sz-.065),.074,.097,'Hips' if h else 'Chest',LEATHER)
        for i in range(3):
            px=sx+.037*i;yy=.95 if h else 1.47
            f.rod((px,yy-.14,sz-.053),(px+.02,yy,sz-.063),.013,.013,'Hips' if h else 'Chest',BRASS,5)
            f.plate([(px-.022,yy-.018),(px-.024,yy+.047),(px+.017,yy+.018),(px+.047,yy+.053),(px+.037,yy-.019)],sz-.05,.027,'Hips' if h else 'Chest',A(5,6))
    if r=='unit_engineer':
        f.rod((x,.51,z),(x,1.127,z),.043,.04,j,LEATHER)
        f.rod((x-.172,1.097,z),(x+.118,1.097,z),.10,.103,j,A(1,6),8)
        for a in [-.137,.073]:
            f.rod((x+a,1.097,z),(x+a+.036,1.097,z),.104,.104,j,STEEL,8)
    if r in VILL:
        f.group('HeldDefault')
        if r=='unit_villager':
            j='FarmGrip'
            f.rod((x,.055,z),(x,1.42,z),.035,.034,j,A(1,7))
            f.plate([(x-.145,1.62),(x-.112,1.431),(x-.037,1.405),(x-.02,1.654),(x+.013,1.414),(x+.09,1.432),(x+.14,1.641),(x+.13,1.411),(x+.038,1.334),(x-.046,1.333),(x-.132,1.399)],.15,.057,j,STEEL,.016)
            f.bulb((.244,1.004,-.193),(.206,.256,.156),'Sack',A(4,7))
            f.band(.244,1.206,-.172,.082,.079,.053,'Sack',LEATHER)
        else:
            f.ring([(.251,.539,.086,.09,.10),(.256,.598,.103,.162,.132),(.259,.754,.107,.182,.143),(.26,.795,.11,.18,.146)],'Basket',A(4,9))
            f.band(.26,.757,.112,.185,.148,.043,'Basket',A(4,5))
            for i,(dx,dy,c) in enumerate([(-.084,.016,RED),(.005,.041,GREEN),(.071,.026,A(5,1)),(.092,-.021,PLUM),(-.023,-.034,TEAL)]):
                f.bulb((.26+dx,.797+dy,.11+.025*sin(i)),(.058,.065,.057),'Basket',c,8 if f.detail else 4,2)
        f.group('Body')
    if r not in HERO and f.detail:
        f.group('Elite_Add' if r=='mob_mercenary' else 'Promoted_Add')
        # Heraldic shoulder fan, 0.32 m tall, visible beyond the outline even in the game camera.
        for sign,side in [(-1,'R'),(1,'L')]:
            j2='UpperArm.'+side
            f.bulb((sign*.303,1.197,-.053),(.145,.124,.12),j2,BRASS,10,3)
            f.plate([(sign*.244,1.20),(sign*.309,1.48),(sign*.351,1.42),(sign*.392,1.538),(sign*.414,1.395),(sign*.374,1.275),(sign*.333,1.222)],-.002,.086,j2,GOLD,.024)
        f.group('Body')

def assemble(role,low):
    f=Form(role,low);f.group('Body');uniform(f);head(f);equipment(f)
    scale=HEIGHT[role]/CROWN.get(role,1.846)
    w=WIDTH.get(role,1.0);sz=lambda pos:(pos[0]*scale*w,pos[1]*scale,pos[2]*scale)
    for key,parts in f.m.parts.items():
        def fitted(v,j):
            x,y,z=v
            if role=='unit_knight' and key=='Body':
                dx,dz={'LowerArm.R':(.095,.059),'Hand.R':(.175,.135),'LowerArm.L':(-.026,.05),'Hand.L':(-.062,.084)}.get(j,(0,0))
                x+=dx;z+=dz
            return sz((x,y,z))
        f.m.parts[key]=[([fitted(v,j) for v in verts],faces,j,c) for verts,faces,j,c in parts]
    return f.m,sz

def build(role):
    from c2b_rig import quat
    sculpt,fit=assemble(role,False);lod,_=assemble(role,True)
    # Rest pivots are adapted to the shortened torso and enlarged cranium.
    bones=[]
    for name,par,p in humanoid():
        x,y,z=p
        if name=='Head':y=1.297
        elif name=='Neck':y=1.255
        elif name=='Chest':y=1.064
        elif name=='Spine':y=.79
        elif name=='Hips':y=.64
        elif 'Arm' in name or 'Hand' in name:y={'UpperArm':1.18,'LowerArm':.944,'Hand':.745}[name.split('.')[0]]
        elif 'Leg' in name or 'Foot' in name:y={'UpperLeg':.635,'LowerLeg':.349,'Foot':.13}[name.split('.')[0]]
        if role=='unit_knight':
            dx,dz={'LowerArm.R':(.095,.059),'Hand.R':(.175,.135),'LowerArm.L':(-.026,.05),'Hand.L':(-.062,.084)}.get(name,(0,0))
            x+=dx;z+=dz
        bones.append((name,par,fit((x,y,z))))
    anchor={'Cape':('Chest',(0,1.24,-.158)),'CapeHem':('Cape',(0,.75,-.24)),'Hair':('Head',(0,1.67,-.045)),
        'Plume':('Head',(0,1.81,-.04)),'Robe':('Hips',(0,.70,0)),'HoodTip':('Head',(0,1.71,-.07)),
        'Feather':('Head',(.18,1.67,-.03)),'Pennon':('Hand.R',(-.38,1.7,.11)),'Apron':('Chest',(0,1.17,.159)),
        'Sack':('Chest',(.24,1.17,-.18)),'FarmGrip':('Hand.R',(-.38,.73,.11)),'Basket':('Hips',(.25,.68,.07)),'Headband':('Head',(.20,1.62,-.08)),
        'Crest':('Head',(0,1.68,.01)),'Tabard':('Hips',(0,.68,.17))}
    for name in SECOND[role]:
        par,pos=anchor[name];bones.append((name,par,fit(pos)))
    tint=(.12,.31,.76) if role in HERO else (.29,.51,.24) if role=='unit_shield' else (.74,.21,.12) if role in ('unit_knight','mob_mercenary') else (.44,.52,.39)
    return export(role,'heroes' if role in HERO else 'mobs' if role.startswith('mob_') else 'units',
           7000 if role in HERO else 3000 if role in VILL else 4000,sculpt,bones,performance(role,SECOND[role]),tint,SOCKETS,low=lod)
