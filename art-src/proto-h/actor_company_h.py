"""Playable heroes and the home garrison. Armour, hats and tools are authored by class."""
import math
from character_mesh_h import Sculpt, export
from rig_humanoid_h import humanoid,SOCKETS
from actor_forms_h import A,G,T,bulb,sweep,emblem,IRON,BRONZE,STEEL,SILVER,SKIN,BROWN,GOLD,CREAM,INK,EBONY
from actor_motion_h import gestures_v2

UNIFORMS = {
 'hero_knight': (A(8,4),A(8,11),A(6,10),GOLD,(.20,.39,.69)),
 'hero_mage': (A(7,8),A(7,14),A(6,4),GOLD,(.46,.29,.70)),
 'hero_archer': (A(3,9),A(1,12),A(3,3),A(4,6),(.29,.51,.29)),
 'unit_bow': (A(3,9),A(1,12),A(1,7),BRONZE,(.38,.57,.30)),
 'unit_spear': (A(5,10),A(8,11),STEEL,BRONZE,(.70,.29,.19)),
 'unit_mage': (A(6,8),A(6,14),A(7,4),SILVER,(.26,.42,.76)),
 'unit_healer': (CREAM,A(3,11),A(6,3),GOLD,(.35,.65,.51)),
 'unit_villager': (A(9,5),A(1,12),A(4,5),A(1,4),(.74,.53,.27)),
}

def helmet(m,role,base,shade,trim,n):
    if role in ('hero_mage','unit_mage'):
        # Swept cloth crown, intentionally lopsided, with a broad octagonal brim.
        m.rings([(0,1.695,-.012,.287,.241),(0,1.721,-.018,.313,.255),
                 (.020,1.754,-.025,.22,.189),(.046,1.842,-.041,.152,.128),
                 (.118,1.928,-.071,.079,.079),(.206,1.910,-.099,.008,.008)],'Head',base,n)
        m.rings([(.024,1.751,-.025,.208,.187),(.043,1.795,-.032,.184,.158)],'Head',trim,n)
        emblem(m,0,1.782,.158,.052,.080,'Head',G(9))
    elif role=='unit_healer':
        # A nun's coif frames the face and folds into a green shoulder veil.
        m.rings([(0,1.67,-.020,.22,.183),(0,1.80,-.038,.219,.18),
                 (0,1.876,-.05,.148,.13),(0,1.896,-.045,.057,.064)],'Head',CREAM,n)
        for s in [-1,1]:
            m.plaque([(s*.115,1.8),(s*.224,1.785),(s*.262,1.60),(s*.238,1.407),
                      (s*.155,1.477),(s*.181,1.652)],.07,.177,'Head',CREAM,.027)
        emblem(m,0,1.773,.151,.057,.074,'Head',GOLD)
    elif 'archer' in role or 'bow' in role:
        # Pointed hood with a split opening, arrow fletching deliberately breaks the hood silhouette.
        m.rings([(0,1.677,-.02,.222,.172),(0,1.763,-.038,.239,.20),
                 (.009,1.844,-.066,.171,.157),(.032,1.862,-.165,.124,.104),
                 (.067,1.80,-.249,.018,.021)],'Head',base,n)
        for s in [-1,1]:
            m.plaque([(s*.08,1.746),(s*.21,1.77),(s*.244,1.625),(s*.19,1.486),
                      (s*.141,1.49),(s*.19,1.642)],.108,.152,'Head',base,.021)
        sweep(m,[(-.14,1.74,-.006,.036),(-.197,1.83,-.036,.048),(-.264,1.913,-.078,.011)],'Head',A(5,6),7)
    elif role=='unit_villager':
        m.rings([(0,1.687,-.026,.244,.193),(.012,1.723,-.034,.251,.20),
                 (.024,1.798,-.055,.203,.166),(.060,1.824,-.058,.103,.09)],'Head',base,n)
        m.rings([(0,1.685,.028,.243,.20),(0,1.712,.013,.235,.19)],'Head',shade,n)
    else:
        # Two-piece casque. Heavy knight gains a fluted brow, raised comb and cheek plates.
        m.rings([(0,1.662,-.012,.229,.195),(0,1.707,-.012,.242,.207),(0,1.785,-.024,.216,.183),
                 (0,1.847,-.036,.140,.119),(0,1.87,-.045,.05,.062)],'Head',A(8,4),n)
        m.rings([(0,1.674,-.008,.235,.194),(0,1.715,-.012,.240,.202)],'Head',trim,n)
        for s in [-1,1]:
            m.plaque([(s*.158,1.69),(s*.224,1.70),(s*.23,1.555),(s*.17,1.467),(s*.14,1.55)],
                     .082,.155,'Head',A(8,5),.024)
        sweep(m,[(0,1.792,.091,.06),(0,1.865,.031,.076),(0,1.913,-.08,.088),
                 (0,1.87,-.18,.060),(.008,1.79,-.252,.012)],'Head',A(5,6) if role=='hero_knight' else base,10)

def person(role):
    hero=role.startswith('hero'); village=role.endswith('villager')
    knight='knight' in role or 'spear' in role
    caster=role.endswith(('mage','healer')); hunter=role.endswith(('archer','bow'))
    base,shade,accent,trim,tint=UNIFORMS[role]
    m=Sculpt();n=14 if hero else 10
    def ring(levels,j,c,sides=None):m.rings(levels,j,c,n if sides is None else sides,math.pi/(sides or n))
    # Heads share anchor points for helmets, but each costume exposes a different face and hairstyle.
    ring([(0,1.444,.025,.09,.095),(0,1.469,.036,.154,.147),(0,1.54,.039,.20,.165),
          (0,1.665,.022,.222,.188),(0,1.758,-.008,.202,.175),(0,1.808,-.02,.122,.102)],'Head',SKIN)
    for s in [-1,1]:
        bulb(m,(s*.209,1.609,.005),(.048,.062,.041),'Head',SKIN,8,3)
        x=s*.088
        m.plaque([(x-.060,1.626),(x-.045,1.654),(x+.056,1.650),(x+.053,1.618),(x,1.603)],
                 .201,.03,'Head',CREAM,.008)
        bulb(m,(x+s*.005,1.632,.205),(.026,.027,.011),'Head',A(0,14),8,3)
        m.plaque([(s*.027,1.673),(s*.125,1.687),(s*.158,1.669),(s*.047,1.656)],
                 .191,.045,'Head',shade,.008)
        bulb(m,(s*.165,1.555,.118),(.039,.035,.023),'Head',A(9,8),6,2)
    bulb(m,(0,1.589,.207),(.038,.047,.038),'Head',A(9,7),8,3)
    m.plaque([(-.051,1.523),(.047,1.526),(.022,1.511),(-.042,1.512)],.189,.025,'Head',A(1,10))
    helmet(m,role,base,shade,trim,n)
    # Raised collar, shoulder yoke and fitted overcoat. Metal, leather and cloth overlap.
    ring([(0,.765,0,.224,.158),(0,.924,0,.209,.14),(0,1.091,-.005,.251,.181),
          (0,1.275,-.012,.282,.196),(0,1.398,-.019,.231,.152)],'Chest',base)
    ring([(0,1.35,0,.206,.146),(0,1.421,0,.189,.142),(0,1.467,.004,.132,.118)],'Neck',accent)
    ring([(0,.815,0,.235,.165),(0,.901,0,.229,.164)],'Hips',EBONY)
    emblem(m,0,.858,.165,.068,.055,'Hips',trim)
    if caster:
        ring([(0,.46,-.027,.306,.222),(0,.52,-.029,.317,.222),(0,.76,-.012,.254,.177),
              (0,.904,0,.20,.142)],'Hips',base)
        ring([(0,.457,-.026,.306,.223),(0,.501,-.025,.313,.224)],'Hips',trim)
        m.plaque([(-.073,1.35),(.074,1.35),(.04,1.01),(.066,.666),(0,.573),(-.065,.667),(-.044,1.01)],
                 .188,.052,'Chest',T,.013)
        for s in [-1,1]:
            sweep(m,[(s*.205,1.363,.086,.033),(s*.144,1.274,.162,.041),
                     (s*.093,1.176,.197,.027),(0,1.095,.197,.011)],'Chest',trim,8)
    elif knight:
        for j,(y,w) in enumerate([(.997,.188),(1.065,.213),(1.139,.242),(1.233,.266)]):
            m.plaque([(-w,y+.065),(-w*.6,y+.087),(0,y+.042),(w*.6,y+.087),(w,y+.065),(w*.81,y-.022),
                      (0,y-.084),(-w*.82,y-.02)],.159+.016*j,.13,'Chest',A(8,8-j),.059)
        for s in [-1,1]:
            m.plaque([(s*.067,.865),(s*.213,.874),(s*.264,.638),(s*.151,.576),(s*.091,.637)],
                     .156,.118,'Hips',A(8,8),.026)
        emblem(m,0,1.25,.255,.063,.102,'Chest',trim)
    else:
        m.plaque([(-.172,1.374),(-.101,1.386),(.194,.973),(.164,.897)],
                 .17,.085,'Chest',BROWN,.022)
        bulb(m,(.094,1.024,.199),(.060,.049,.030),'Chest',trim,8,3)
        ring([(0,.66,-.014,.279,.188),(0,.741,-.01,.273,.183),(0,.863,0,.218,.157)],'Hips',base)
    if not village:
        for s in [-1,1]:
            m.plaque([(s*.026,1.372),(s*.192,1.376),(s*.248,.91),(s*.254,.636),
                      (s*.132,.72),(s*.069,.648)],-.119,.112,'Chest',T,.01)
    for side,s in [('L',1),('R',-1)]:
        def limb(j,ls,c,nside=None):ring([(s*x,y,z,a,b) for x,y,z,a,b in ls],j+'.'+side,c,nside)
        limb('Foot',[(.173,0,.052,.104,.17),(.173,.054,.065,.127,.185),(.175,.11,.057,.121,.17),(.172,.187,-.008,.091,.085)],EBONY)
        limb('Foot',[(.18,.084,.095,.119,.147),(.18,.143,.068,.109,.124),(.173,.172,.009,.09,.088)],STEEL if knight else BROWN)
        limb('LowerLeg',[(.169,.126,-.004,.077,.08),(.17,.234,.007,.094,.102),(.163,.377,.003,.104,.107),(.163,.464,.015,.088,.091)],shade)
        limb('UpperLeg',[(.159,.421,.003,.091,.099),(.159,.562,-.005,.116,.122),(.134,.746,-.011,.122,.14),(.125,.805,0,.108,.119)],A(8,11) if knight else shade)
        for y,rx in [(.18,.093),(.326,.105)]:
            limb('LowerLeg',[(.168,y-.017,.006,rx,.105),(.168,y+.019,.006,rx+.002,.105)],trim if knight else BROWN,8)
        bulb(m,(s*.161,.432,.078),(.106,.093,.068),'LowerLeg.'+side,accent,10 if hero else 8,3)
        limb('UpperArm',[(.338,1.098,.024,.077,.083),(.315,1.245,.006,.100,.110),(.276,1.391,-.002,.108,.099)],base)
        limb('LowerArm',[(.363,.962,.058,.072,.076),(.35,1.048,.046,.094,.09),(.338,1.134,.018,.092,.092)],BROWN if hunter or village else shade)
        limb('Hand',[(.373,.875,.084,.065,.064),(.374,.939,.077,.083,.081),(.36,1.005,.052,.073,.069)],SKIN if caster or village else shade)
        for ix in range(3):
            xx=s*(.324+ix*.044)
            bulb(m,(xx,.918,.135),(.028,.055,.026),'Hand.'+side,SKIN if caster or village else accent,7 if hero else 6,2)
        limb('UpperArm',[(.31,1.265,0,.126,.135),(.292,1.363,-.006,.151,.142),(.268,1.424,-.008,.098,.104)],accent)
        if knight or hero:
            limb('UpperArm',[(.31,1.318,-.006,.161,.162),(.291,1.394,-.011,.176,.169),
                           (.267,1.46,-.004,.116,.11)],STEEL if knight else base)
            limb('UpperArm',[(.313,1.308,.002,.161,.158),(.304,1.342,-.002,.171,.164)],trim)
        if hero:
            for i in range(3):
                y=1.03+i*.074
                sweep(m,[(s*.026,y,.186,.017),(s*.131,y+.029,.18,.024),(s*.205,y+.070,.137,.016)],'Chest',trim,8)
            for i in range(2):
                xx=s*(.221+i*.065)
                bulb(m,(xx,1.371,.128),(.033,.041,.027),'UpperArm.'+side,trim,8,3)
            bulb(m,(s*.114,.778,.145),(.068,.077,.038),'Hips',trim,8,3)
    gear(m,role)
    if village:
        # Foreman rank: copper-buckled cap, oxblood neckerchief and guild compass badge.
        m.group='Promoted_Add'
        ring([(0,1.704,-.014,.252,.204),(.010,1.746,-.021,.249,.195)],'Head',A(4,5),12)
        m.plaque([(-.078,1.704),(.080,1.704),(.055,1.786),(-.055,1.786)],
                 .184,.044,'Head',A(4,3),.014)
        m.plaque([(-.039,1.721),(.039,1.721),(0,1.758)],.204,.017,'Head',A(8,10))
        ring([(0,1.365,0,.207,.155),(0,1.425,0,.190,.145)],'Neck',A(5,11),10)
        m.plaque([(-.078,1.382),(.105,1.375),(.086,1.275),(.023,1.182)],
                 .172,.044,'Chest',A(5,10),.020)
        emblem(m,-.113,1.198,.201,.056,.078,'Chest',A(4,4))
        sweep(m,[(-.168,1.745,.036,.023),(-.219,1.822,-.026,.026),
                 (-.243,1.870,-.068,.009)],'Head',A(4,6),7)
    if role.startswith('unit') and not village:
        m.group='Promoted_Add'
        if hunter or caster:
            for s in [-1,1]:
                sweep(m,[(s*.142,1.718,-.014,.031),(s*.222,1.805,-.067,.062),
                         (s*.287,1.876,-.115,.013)],'Head',trim,8)
        for s,side in [(1,'L'),(-1,'R')]:
            ring([(s*.30,1.35,0,.143,.138),(s*.294,1.418,-.008,.153,.148),
                  (s*.27,1.472,-.015,.093,.092)],'UpperArm.'+side,trim,9)
            emblem(m,s*.178,1.31,.141,.047,.071,'Chest',GOLD)
    if hero:
        # A separate breast insignia and cast trim keep each hero readable without sockets filled.
        emblem(m,0,1.256,.227,.072,.107,'Chest',trim)
        emblem(m,0,1.26,.249,.046,.067,'Chest',G(8 if caster else 12))
    return m,tint

def gear(m,role):
    if role=='unit_spear':
        sweep(m,[(-.37,.194,.097,.033),(-.37,.43,.096,.04),(-.37,1.67,.096,.032)],'Hand.R',BROWN,9)
        m.plaque([(-.37,1.53),(-.435,1.678),(-.37,1.968),(-.306,1.678)],.13,.069,'Hand.R',SILVER,.028)
        m.plaque([(-.37,1.603),(-.54,1.544),(-.486,1.405),(-.623,1.365),(-.41,1.378)],.087,.038,'Hand.R',T,.014)
    elif role=='unit_bow':
        sweep(m,[(.385,.524,.113,.018),(.482,.583,.11,.037),(.514,.796,.099,.043),
                 (.392,.996,.083,.040),(.475,1.197,.089,.048),(.436,1.387,.103,.030),(.37,1.461,.113,.014)],'Hand.L',BRONZE,9)
        sweep(m,[(.385,.524,.113,.008),(.367,1.462,.113,.008)],'Hand.L',CREAM,5)
    if role.endswith(('bow','archer')):
        sweep(m,[(-.178,.806,-.149,.085),(.15,1.359,-.203,.10),(.19,1.434,-.216,.112)],'Chest',BROWN,10)
        for i in range(3):
            x=.154+.043*i; y=1.50+.058*(i%2)
            sweep(m,[(x-.06,y-.125,-.218,.016),(x+.034,y+.063,-.22,.015)],'Chest',BRONZE,6)
            m.plaque([(x-.006,y-.036),(x+.018,y+.065),(x+.075,y+.107),(x+.063,y+.024)],-.191,.035,'Chest',A(5,7),.012)
    if role in ('unit_mage','unit_healer'):
        sweep(m,[(-.37,.20,.09,.029),(-.37,.44,.087,.036),(-.37,1.45,.087,.046),(-.37,1.62,.088,.030)],'Hand.R',BROWN,9)
        if role=='unit_mage':
            for s in [-1,1]:
                sweep(m,[(-.37,1.48,.10,.050),(-.37+s*.096,1.58,.1,.042),(-.37+s*.082,1.70,.098,.013)],'Hand.R',GOLD,8)
            bulb(m,(-.37,1.666,.093),(.077,.116,.068),'Hand.R',G(8),8,3)
        else:
            m.plaque([(-.40,1.50),(-.40,1.624),(-.504,1.63),(-.501,1.711),(-.40,1.71),(-.40,1.802),
                      (-.34,1.802),(-.34,1.71),(-.239,1.71),(-.237,1.63),(-.34,1.624),(-.34,1.50)],.127,.067,'Hand.R',GOLD,.013)
            bulb(m,(-.37,1.669,.144),(.042,.055,.018),'Hand.R',G(6),8,3)
    if role=='unit_villager':
        sweep(m,[(-.37,.77,.09,.032),(-.37,1.20,.09,.039)],'Hand.R',BROWN,8)
        sweep(m,[(-.507,1.23,.09,.072),(-.468,1.23,.09,.091),(-.271,1.21,.09,.073),(-.231,1.184,.09,.038)],'Hand.R',IRON,8)
        bulb(m,(.206,.851,-.037),(.113,.119,.105),'Hips',BROWN,8,3)
        m.plaque([(-.149,1.221),(.139,1.217),(.179,.776),(.103,.689),(-.13,.694),(-.177,.76)],
                 .173,.073,'Chest',A(1,8),.009)

def build(role):
    m,tint=person(role)
    hero=role.startswith('hero')
    moves=gestures_v2(role)
    if role in ('unit_spear','unit_mage','unit_healer'):
        frames,tracks=moves['Death']
        # Loosen the grip: the long haft lands parallel to the floor rather than catching the fall.
        from rig_humanoid_h import quat
        tracks[('Hand.R','rotation')]=[quat(x,0,0) for x in (0,4,8,7,8,8)]
    export(role,'heroes' if hero else 'units',7000 if hero else 4000,m,humanoid(),moves,tint,SOCKETS)
