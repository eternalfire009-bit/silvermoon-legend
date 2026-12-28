"""V11 Blender character sculpts. Bind space uses +Y up, +Z forward."""
from c2b_cast import *
from c2b_rig import quat
from c2b_mesh import ART
import math
# base uniform, stance, headwear, signature colours, body height
CAST={
'unit_xbow':('unit_spear','unit_bow','cap',GREEN,LEATHER,BRASS,1.76),
'unit_rattan':('unit_militia','unit_shield','straw',A(4,8),LEATHER,A(4,4),1.57),
'unit_lcav':('unit_spear','unit_spear','helm',ROYAL,EARTH,SILVER,1.65),
'unit_scout':('unit_bow','unit_militia','hood',A(7,12),LEATHER,STEEL,1.58),
'unit_rogue':('unit_militia','unit_militia','cowl',PLUM,GUN,LILAC,1.7),
'hero_paladin':('unit_shield','hero_knight','halo',LINEN,SILVER,GOLD,1.94),
'hero_rogue':('unit_militia','hero_archer','cowl',PLUM,GUN,A(7,5),1.76),
'hero_priest':('unit_healer','unit_healer','veil',LINEN,GREEN,GOLD,1.76),
'hero_berserker':('unit_shield','unit_knight','mane',A(9,4),LEATHER,RED,1.96),
'hero_lancer':('unit_shield','hero_mage','wing',ROYAL,SILVER,GOLD,1.77),
'hero_ranger':('unit_spear','hero_archer','hood',GREEN,EARTH,BRASS,1.8),
'hero_summoner':('unit_mage','unit_mage','turban',TEAL,A(6,14),GOLD,1.78),
'mhero_orc_warlord':('unit_shield','unit_knight','tusk',A(3,10),EARTH,LINEN,3.15),
'mhero_lich':('unit_mage','hero_mage','crown',GUN,A(7,13),A(3,5),2.86),
'mhero_spider_queen':('unit_healer','unit_healer','spider',PLUM,GUN,A(7,5),2.45),
'unit_repeater':('unit_shield','unit_bow','cap',GREEN,STEEL,GOLD,1.84),
'unit_paladin':('unit_shield','unit_shield','helm',WHITE,STEEL,GOLD,1.85),
'unit_hcav':('unit_shield','unit_spear','wing',ROYAL,GUN,GOLD,1.77),
'unit_assassin':('unit_spear','mob_mercenary','mask',GUN,PLUM,LILAC,1.79)}
HORSES={'hero_lancer','unit_hcav','unit_lcav'}
def disc(f,x,y,z,r,bone,c,n=12):
    f.rod((x,y,z-.025),(x,y,z+.025),r,r,bone,c,n if f.detail else 6)

def regalia(f,id):
    base,_,hat,main,sub,trim,_=CAST[id]
    hero=id.startswith(('hero_','mhero_'))
    j='Head'
    steel=STEEL if id!='hero_lancer' else SILVER
    if hat in ('cap','straw','helm','halo','wing','turban','crown','tusk','spider','mane'):
        crown={'straw':A(4,6),'cap':GREEN,'turban':TEAL,'tusk':GUN,'mane':RED,'spider':PLUM,'crown':GUN}.get(hat,steel)
        f.ring([(0,1.623,-.025,.28,.24),(0,1.713,-.025,.269,.23),(0,1.815,-.032,.16,.15),(0,1.84,-.05,.075,.06)],j,crown)
        f.band(0,1.613,-.016,.285,.247,.038,j,trim)
        if hat=='straw':
            f.ring([(0,1.618,0,.387,.34),(0,1.651,0,.374,.333),(0,1.882,0,.04,.04)],j,A(4,6),12)
        if hat in ('cap','wing'):
            for k in range(2 if hat=='wing' else 1):
                s=1 if k else -1
                f.spike((s*.185,1.72,-.01),(s*.36,1.99,-.18),.094,.089,j,trim)
        if hat=='halo':
            for k in range(12):
                t=k*pi/6; u=t+pi/6
                f.rod((.354*cos(t),1.646+.354*sin(t),-.195),(.354*cos(u),1.646+.354*sin(u),-.195),.031,.031,j,GOLD,6)
        if hat in ('tusk','mane','crown','spider'):
            for s in (-1,1):
                for k in range(3):
                    f.spike((s*(.09+k*.085),1.76-k*.035,0),(s*(.14+k*.14),2.05-k*.068,-.112),.091,.12,j,trim if hat!='mane' else RED)
                if hat=='tusk':f.spike((s*.096,1.353,.212),(s*.131,1.462,.281),.042,.032,j,LINEN)
                if hat in ('crown','spider'):
                    disc(f,.101*s,1.516,.267,.049,j,('Glow',11,4 if hat=='crown' else 10))
    else:
        f.ring([(0,1.366,-.105,.27,.157),(0,1.55,-.071,.306,.226),(0,1.692,-.01,.289,.265),(0,1.818,-.046,.198,.18),(0,1.89,-.124,.068,.083)],j,main)
        for s in (-1,1):
            f.rod((s*.243,1.358,.048),(s*.233,1.652,.107),.065,.077,j,main,8)
            f.rod((s*.237,1.611,.135),(0,1.688,.24),.02,.032,j,trim,6)
        if hat in ('cowl','mask'):
            f.ring([(0,1.286,.075,.147,.169),(0,1.447,.068,.237,.199)],j,sub)
    if hat in ('crown','spider','veil','turban'):
        for side in (-1,1):
            f.plate([(side*.164,1.667),(side*.262,1.642),(side*.284,1.453),(side*.236,1.276),(side*.19,1.414)],.122,.171,j,main if hat!='spider' else GUN,.036)
    if hat=='crown':
        f.plate([(-.076,1.396),(.076,1.396),(.097,1.329),(-.097,1.329)],.239,.034,j,INK)
        for i in range(-2,3):
            f.band(i*.035,1.329,.259,.0145,.023,.065,j,LINEN,5)
        for side in [-1,1]:
            disc(f,side*.103,1.512,.266,.082,j,INK)
            disc(f,side*.103,1.512,.298,.038,j,('Glow',11,4))
    if hat=='turban':
        f.crescent(0,1.64,.252,.086,j,GOLD)
        f.spike((0,1.718,0),(.152,2.044,-.191),.109,.114,j,TEAL)
    if hat=='mane':
        for i in range(-2,3):f.spike((i*.063,1.77,-.017),(i*.102,2.033-.033*abs(i),-.277),.112,.141,j,A(5,11))
    if hat=='cap' and id=='unit_repeater':
        for side in [-1,1]:f.rod((side*.224,1.667,.057),(side*.207,1.428,.113),.058,.049,j,STEEL,7)
    if id=='hero_rogue':
        f.crescent(0,1.681,.247,.081,j,GOLD)
        for i in range(3):f.spike((.144,1.731,-.001),(.289+i*.052,1.941-.073*i,.049),.056,.088,j,LILAC)
    if hero or id in ('unit_repeater','unit_assassin','unit_hcav'):
        for s,side in ((1,'L'),(-1,'R')):
            joint='UpperArm.'+side
            f.bulb((s*.295,1.203,.003),(.186,.145,.168),joint,sub if hat!='mane' else A(1,6),12 if f.detail else 5,4 if f.detail else 2)
            if hat in ('mask','tusk','mane','spider','wing'):
                f.spike((s*.35,1.244,0),(s*.525,1.46,-.07),.071,.093,joint,trim)
            if f.detail:
                f.band(s*.297,1.13,0,.177,.17,.032,joint,trim)
                for i in range(3):
                    f.bulb((s*(.16-.015*i),.898+.084*i,.157),(.028,.035,.028),'Chest',trim,7,2)
    if hero or id in HORSES or hat in ('cap','cowl'):
        f.ring([(0,1.175,0,.295,.192),(0,1.262,0,.216,.182),(0,1.315,0,.186,.152)],'Chest',main if hat!='halo' else WHITE)
        if id not in HORSES:
            f.plate([(-.227,1.222),(.227,1.222),(.321,.49),(0,.355),(-.317,.491)],-.182,.052,'Chest',main)
    if id.startswith('unit_') and f.detail:
        f.group('Promoted_Add')
        f.plate([(-.14,1.16),(0,1.103),(.14,1.16),(.093,1.045),(0,.986),(-.093,1.045)],.201,.027,'Chest',GOLD,.015)
    f.group('HeldDefault')

def equipment11(f,id):
    _,_,hat,main,sub,trim,_=CAST[id]
    j='Hand.R';l='Hand.L'
    if id in ('unit_rattan','unit_paladin','hero_paladin','unit_lcav'):
        r=.215 if id=='unit_lcav' else .313
        if id in ('unit_rattan','unit_lcav'):
            disc(f,.39,.713,.283,r,l,EARTH,16)
            for k in range(5 if f.detail else 2):
                disc(f,.39,.713,.297+.014*k,r*(.91-.147*k),l,trim if k%2==0 else main,16)
            disc(f,.39,.713,.389,.07,l,BRASS)
        else:
            for k,col in enumerate((GOLD,WHITE,ROYAL)):
                z=.29+k*.036;t=1-k*.18
                f.plate([(.39+x*t,.735+y*t) for x,y in [(-.29,.31),(0,.446),(.29,.31),(.258,-.116),(0,-.452),(-.258,-.116)]],z,.046,l,col,.037)
            f.crescent(.39,.755,.426,.096,l,GOLD)
    if id in ('unit_xbow','unit_repeater'):
        w=.402 if id=='unit_repeater' else .328
        f.rod((-.365,.72,-.185),(-.365,.72,.624),.069,.047,j,LEATHER,8)
        for k in range(2 if id=='unit_repeater' else 1):
            for s in (-1,1):
                f.rod((-.365,.737+.104*k,.49),(-.365+s*w,.747+.104*k,.311),.051,.023,j,trim,7)
                f.rod((-.365+s*w,.747+.104*k,.311),(-.365,.747+.104*k,.113),.012,.012,j,LINEN,4)
        f.band(-.365,.761,.234,.084,.139,.162,j,sub,6)
        for k in (-1,0,1):f.rod((-.365+k*.051,.92,.151),(-.365+k*.051,.92,.547),.019,.014,j,SILVER,5)
    if id in ('unit_scout','hero_ranger'):
        size=.28 if id=='unit_scout' else .53
        for s in (-1,1):
            f.rod((.38,.714,.18),(.386,.714+s*size*.64,.106),.034,.029,l,BRASS,7)
            f.rod((.386,.714+s*size*.64,.106),(.39,.714+s*size,-.019),.029,.017,l,LEATHER,7)
        f.rod((.39,.714-size,-.019),(.39,.714+size,-.019),.012,.012,l,LINEN,5)
        if id=='hero_ranger':
            f.rod((-.156,.67,-.237),(.21,1.356,-.255),.103,.126,'Chest',LEATHER,10)
            for k in range(3):f.rod((.18+k*.044,1.199,-.255),(.31+k*.049,1.53,-.25),.024,.029,'Chest',GOLD,6)
    if id in ('unit_rogue','unit_scout','unit_assassin','hero_rogue','unit_rattan','unit_paladin'):
        for s,b in [(-1,j)]+([(1,l)] if id in ('unit_rogue','unit_assassin','hero_rogue') else []):
            x=.366*s;length=.58 if id=='unit_paladin' else .41 if hat=='mask' else .304
            f.rod((x,.59,.116),(x,.879,.116),.032,.032,b,EARTH,6)
            f.rod((x-.09,.827,.116),(x+.09,.827,.116),.029,.029,b,trim,6)
            f.plate([(x-.051,.842),(x+.051,.842),(x+.047, .844+length*.68),(x+.093*s,.86+length),(x-.04,.844+length*.60)],.135,.044,b,SILVER,.023)
    if id in HORSES or id in ('hero_priest','hero_summoner','mhero_lich','hero_berserker','mhero_orc_warlord','hero_paladin'):
        top=1.29 if id=='hero_paladin' else 1.39 if hat in ('tusk','mane') else 1.79 if id not in HORSES else (1.68 if id=='unit_lcav' else 2.07)
        x=-.371;f.rod((x,.32,.12),(x,top,.12),.039,.037,j,LEATHER,9)
        if id in HORSES:
            f.spike((x,top,.12),(x,top+.348,.12),.082,.072,j,SILVER)
            f.plate([(x,top-.03),(x-.347,top-.154),(x,top-.236)],.124,.024,j,ROYAL)
        elif hat in ('mane','tusk'):
            for s in (-1,1):f.plate([(x,top),(x+.304*s,top+.132),(x+.382*s,top-.246),(x,top-.16)],.15,.129,j,STEEL,.056)
        elif hat=='halo':
            f.rod((x-.209,top,.11),(x+.209,top,.11),.134,.134,j,GOLD,8)
            disc(f,x,top,.245,.083,j,ROYAL)
        else:
            disc(f,x,top,.116,.145,j,GOLD)
            f.bulb((x,top,.142),(.104,.164,.095),j,('Glow',11,4 if hat=='crown' else 8),10,4)
            if hat=='veil':f.plate([(.21,.529),(.504,.529),(.504,.907),(.21,.907)],.209,.132,l,LEATHER,.045)
            else:
                for k in range(3):f.bulb((.405+.117*cos(k*2.094),1.021+.113*sin(k*2.094),.193),(.07,.089,.07),l,GLOW,6,2)
def mount(f,id,spider):
    f.group('Mount')
    light=id=='unit_lcav'
    body=GUN if spider else LEATHER if light else LINEN if id=='hero_lancer' else A(8,12)
    trim=LILAC if spider else GOLD if not light else BRASS
    n=(14 if spider else 7 if id=='unit_hcav' else 10) if f.detail else 5
    j='Horse_Spine'
    f.bulb((0,.93,-.06),(.43 if spider else .31,.342,.732),j,body,n,5 if f.detail else 2)
    if spider:
        f.bulb((0,1.017,-.63),(.58,.483,.61),j,PLUM,n,5 if f.detail else 2)
        for s in [-1,1]:
            for k in range(3):
                f.spike((s*.31,.99,-.816+.237*k),(s*.59,1.52,-1.04+.265*k),.136,.125,j,LILAC)
                f.bulb((s*(.088+.097*k),.968,.647-.074*k),(.055,.067,.067),j,('Glow',11,10),8,3)
    else:
        h='Horse_Head'
        f.rod((0,1.019,.343),(0,1.547,.744),.251,.156,h,body,n)
        f.bulb((0,1.554,.812),(.171,.223,.252),h,body,n,4)
        f.rod((0,1.61,.851),(0,1.316,1.115),.151,.12,h,body,n)
        f.bulb((0,1.324,1.114),(.147,.117,.124),h,EARTH,n,3)
        f.rod((0,1.481,.971),(0,1.418,1.03),.158,.155,h,trim,n)
        f.rod((0,1.684,.603),(0,1.26,.183),.109,.161,h,EARTH,8)
        f.rod((0,1.06,-.674),(0,.51,-.98),.074,.136,'Horse_Spine',EARTH,8)
        for s in [-1,1]:
            f.spike((s*.094,1.713,.742),(s*.166,1.925,.734),.077,.069,h,body)
            f.bulb((s*.149,1.607,.931),(.044,.044,.044),h,INK,7,2)
            if not light:f.rod((s*.237,.972,-.46),(s*.238,.969,.395),.154,.152,j,ROYAL,7)
        if not light:
            f.plate([(-.124,1.714),(.124,1.714),(0,1.417)],1.063,.071,h,SILVER,.066)
            f.band(0,1.072,-.068,.328,.569,.074,j,GOLD,10)
    joints=[(j,'Root',(0,.932,0))]
    if not spider:joints.append(('Horse_Head',j,(0,1.082,.349)))
    for ix in range(8 if spider else 4):
        s=1 if ix%2 else -1
        z=(-.56+.375*(ix//2)) if spider else (-.47 if ix<2 else .408)
        a=('Claw' if spider else 'Horse_Leg')+str(ix);b=a+'_shin'
        start=(.208*s,.91,z);knee=(s*(.826 if spider else .224),1.23 if spider else .464,z*(1.6 if spider else 1))
        foot=(s*(1.163 if spider else .23),.067 if spider else .131,z*(2.1 if spider else 1))
        if spider:
            a='Claw'+str(ix);b=a
            joints.append((a,j,start))
        else:joints.extend([(a,j,start),(b,a,knee)])
        f.rod(start,knee,.122,.086,a,body,n if spider else 7)
        f.rod(knee,foot,.095,.029 if spider else .064,b,PLUM if spider else body,n if spider else 7)
        f.bulb(knee,(.112,.109,.11),a,trim if spider else body,6 if f.detail else 4,2 if f.detail else 1)
        f.band(foot[0],0,foot[2],.058 if spider else .089,.069 if spider else .113,foot[1]+.02,b,INK,7)
    return joints

def sculpt(id,low):
    base,pose,hat,main,sub,trim,height=CAST[id];index=list(CAST).index(id)
    spider=hat=='spider';mounted=id in HORSES or spider
    hero=id.startswith(('hero','mhero'))
    f=Form(base,low)
    f.n=5 if low else (9 if mounted and not hero else 16 if hero else 11)
    if id.startswith('mhero'):f.n=5 if low else 20
    if not low and id in ('unit_hcav','unit_repeater'):f.n=7 if id=='unit_hcav' else 10
    COL[base]=(main,sub,trim)
    f.iris=[EARTH,TEAL,GREEN,BRASS,ROYAL,PLUM][index%6];f.eye_space=.095+.003*(index%6);f.smile=.009+.004*(index%4)
    uniform(f)
    # Different facial widths, jaw contours, eye colours, smiles and skin values per class.
    f.group('Body');start=len(f.m.parts[f.m.group])
    head(f)
    body=f.m.parts[f.m.group]
    for k in range(start,len(body)):
        verts,faces,j,c=body[k]
        if j=='Head':
            if c==SKIN:c=A(3,9) if hat=='tusk' else LINEN if hat=='crown' else A(9,[1,3,2,0,4][index%5])
            body[k]=([(x*(.945+.018*(index%7)+max(0,1.475-y)*.25),y,z) for x,y,z in verts],faces,j,c)
    regalia(f,id);equipment11(f,id)
    scale=height/1.84
    width=1.23 if hat in ('tusk','mane') else .92 if hat in ('hood','veil') else 1
    def fit(p,j):
        x,y,z=p
        if j=='Root':return (0,0,0)
        if mounted:
            if 'Leg' in j or 'Foot' in j:
                x+=.163*(1 if j.endswith('L') else -1)
            return x*width*scale,y*scale+.69,z*scale-.106
        return x*width*scale,y*scale,z*scale
    for g,parts in f.m.parts.items():
        f.m.parts[g]=[([fit(p,j) for p in verts],faces,{'Headband':'Head','Feather':'Head','Robe':'Hips','Tabard':'Hips','HoodTip':'Head'}.get(j,j),c) for verts,faces,j,c in parts if not (spider and ('Leg' in j or 'Foot' in j))]
    bones=[]
    for name,par,(x,y,z) in humanoid():
        y={'Head':1.297,'Neck':1.255,'Chest':1.064,'Spine':.79,'Hips':.64,'UpperArm':1.18,'LowerArm':.944,'Hand':.745,'UpperLeg':.635,'LowerLeg':.349,'Foot':.13}.get(name.split('.')[0],y)
        bones.append((name,par,fit((x,y,z),name)))
    if mounted:bones+=mount(f,id,spider)
    return f.m,bones

def motion(id,bones):
    role=CAST[id][1];idx=list(CAST).index(id)
    import c2b_motion as motionlib
    old=motionlib.STYLE[role]
    values=list(old)
    values[8]=max(values[8],32); values[10]+=idx%4;values[11]=(idx*.179)%1
    if id=='mhero_lich':values[8]=33;values[9]=20;values[10]=23
    values[2]+=idx%5*3-6;values[7]+=idx%3*7-7
    motionlib.STYLE[role]=values
    clips=performance(role,[])
    motionlib.STYLE[role]=old
    if id.startswith('hero') and 'Jump' not in clips:clips['Jump']=performance('hero_knight',[])['Jump']
    if not id.startswith('hero'):clips.pop('Jump',None)
    if id.startswith('mhero'):
        frames=[0,8,18,24,30];tracks={}
        for bone,seq in [('UpperArm.R',[0,-134,12,8,0]),('UpperArm.L',[0,-118,-4,5,0]),('Chest',[0,-24,31,13,0]),('Head',[0,-14,22,8,0]),('LowerLeg.L',[0,8,25,14,0])]:
            tracks[bone,'rotation']=[quat(x,0,0) for x in seq]
        clips['Slam']=(frames,tracks)
    if id in HORSES or id=='mhero_spider_queen':
        spider=id=='mhero_spider_queen'
        for name,(frames,tracks) in clips.items():
            pace=name in ('Run','Walk')
            for j,par,pos in bones[18:]:
                keys=[]
                for t in frames:
                    phase=t/frames[-1];wave=2*pi*phase
                    fall=min(1,phase/.74) if name=='Death' else 0
                    if j=='Horse_Spine':q=quat(3*sin(wave) if not fall else 0,0,86*fall)
                    elif j=='Horse_Head':q=quat((9 if pace else 4)*sin(wave)-22*fall,6*cos(wave)*(1-fall),0)
                    else:
                        k=int(''.join(filter(str.isdigit,j)))
                        v=wave+pi*((k+k//2)%2)
                        if name=='Run':v=wave+(k%2)*.92+(k//2)*2.48
                        a=(38 if name=='Run' else 25) if pace else 0
                        q=quat(a*(max(0,cos(v)) if j.endswith('_shin') else sin(v))+32*fall,0,(-1 if k%2 else 1)*18*fall)
                    keys.append(q)
                tracks[j,'rotation']=keys
            if name=='Death':
                pos=bones[1][2]
                tracks['Hips','translation']=[(pos[0]-.6*min(1,k/22),pos[1]-.99*min(1,k/22),pos[2]) for k in frames]
    if id in HORSES:
        ts,at=clips['Attack']
        at['Hand.R','rotation']=[quat(k) for k in (29,66,185,137,29)]
        tms,tr=clips['Idle']
        for side,sg in [('L',1),('R',-1)]:
            for bone,angle in [('UpperLeg',-39),('LowerLeg',45)]:
                tr[bone+'.'+side,'rotation']=[quat(angle+sg*2*sin(2*pi*t/tms[-1]),0,sg*9) for t in tms]
    if id=='mhero_lich':
        frames,tracks=clips['Run']
        for side in ('R','L'):
            tracks['UpperLeg.'+side,'rotation']=[quat((1 if side=='R' else -1)*40*sin(2*pi*t/frames[-1]+values[11])) for t in frames]
        for bone,angle in [('Hand.R',33),('UpperArm.R',-34),('LowerArm.R',-22)]:
            tracks[bone,'rotation']=[quat(angle+5*sin(2*pi*t/frames[-1])) for t in frames]
    if id in ('unit_xbow','unit_repeater'):
        for name in ('Idle','Walk','Run','Attack'):
            ticks,channels=clips[name]
            for idx,t in enumerate(ticks):
                # Keep stock horizontal through the wind-up; settle into the shoulder on release.
                v=t/ticks[-1];wind=sin(pi*v)**2 if name=='Attack' else 0
                from mathutils import Quaternion
                if name=='Attack':
                    for bone,keys in [('UpperArm.R',[-36,-14,-96,-82,-36]),('LowerArm.R',[-49,-50,-9,-24,-49]),('UpperArm.L',[-21,-42,-79,-62,-21])]:
                        channels[bone,'rotation'][idx]=quat(keys[idx],0,-8 if bone.endswith('R') else 10)
                orientation=Quaternion()
                for part in ('Hips','Spine','Chest','UpperArm.R','LowerArm.R'):
                    q=channels.get((part,'rotation'),[quat()]*len(ticks))[idx]
                    orientation=orientation @ Quaternion((q[3],*q[:3]))
                target=quat(12*(1-wind),-4*(1-wind),-5*(1-wind))
                wrist=orientation.inverted() @ Quaternion((target[3],*target[:3]))
                channels.setdefault(('Hand.R','rotation'),[quat()]*len(ticks))[idx]=(wrist.x,wrist.y,wrist.z,wrist.w)
        frames,dt=clips['Death']
        dt['Hips','rotation'][-2:]=[quat(-99,0,0)]*2
        dt['Hand.R','rotation']=[quat(0,0,0),quat(),quat(10),quat(45),quat(-10),quat(-10)]
    return clips

def actor(id):
    mesh,bones=sculpt(id,False);lod,_=sculpt(id,True)
    folder='heroes' if id.startswith('hero') else 'bosses' if id.startswith('mhero') else 'units'
    export(id,folder,9000,mesh,bones,motion(id,bones),(.26,.49,.79),SOCKETS,low=lod)
