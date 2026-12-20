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
            x=s*getattr(f,"eye_space",.102)
            # Flatten the sides of every eye around the head to keep the gaze coherent at a three-quarter view.
            quad=[(.044,1.517),(.068,1.547),(.114,1.558),(.162,1.545),(.17,1.518),(.151,1.482),(.101,1.472),(.064,1.482)]
            outline=[(s*xx,yy) for xx,yy in quad]
            f.plate(outline,.224,.037,j,INK,.008)
            f.plate([(x+(xx-x)*.84,1.515+(yy-1.515)*.74) for xx,yy in outline],.235,.012,j,WHITE,.003)
            f.bulb((x,1.516,.239),(.035,.038,.015),j,getattr(f,"iris",TEAL if h else EARTH),10 if f.detail else 5,3 if f.detail else 1)
            if f.detail:
                f.bulb((x,1.517,.251),(.0215,.027,.009),j,INK,7,2)
                f.plate([(x-.014,1.528),(x+.001,1.529),(x-.001,1.541),(x-.015,1.540)],.26,.009,j,WHITE)
            f.plate([(s*.048,1.56),(s*.110,1.577),(s*.169,1.59),(s*.18,1.577),(s*.126,1.559),(s*.052,1.54)],.218,.041,j,A(8,13) if h else EARTH,.006)
        f.bulb((0,1.446,.232),(.037,.042,.031),j,SHADOW,9 if f.detail else 5,3 if f.detail else 1)
        smile=getattr(f,"smile",.012)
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
