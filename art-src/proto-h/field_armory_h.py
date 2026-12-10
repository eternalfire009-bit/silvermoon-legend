"""Socket fittings, weapon profiles and articulated cloaks for the C2b hero rig."""
import json,struct
from math import pi,tau,cos,sin
from pathlib import Path
import armory_h as old
from armory_h import Workshop,BRASS,STEEL,BRIGHT,DARK,LEATHER,OAK,EBONY


def blade(m,k):
    # Blades have a real diamond section, with a hollow fuller in the wide blade.
    w=(.092,.080,.157)[k];h=(.68,1.09,.99)[k]
    old.handle(m,0,-(.14,.23,.17)[k],.094,(.043,.05,.054)[k])
    if k==0:
        for s in (-1,1):m.face([(s*x,y) for x,y in [(0,.075),(.105,.037),(.19,.09),(.165,.148),(.09,.111),(.01,.135)]],-.038,.076,BRASS)
        m.lathe([(0,-.20,0,.032,.028),(0,-.157,0,.061,.045),(0,-.124,0,.040,.028)],DARK,6)
        bands=[(.13,.71),(.22,1.07),(.59,.82),(.84,.006)]
    elif k==1:
        m.face([(-.22,.07),(-.20,.13),(-.058,.163),(.058,.163),(.20,.13),(.22,.07),(.03,.102),(-.03,.102)],-.036,.072,STEEL)
        m.lathe([(0,-.34,0,.025,.021),(0,-.29,0,.085,.060),(0,-.232,0,.066,.043),(0,-.21,0,.037,.028)],BRASS,8)
        bands=[(.14,1.13),(.25,.97),(.70,.87),(1.08,.50),(1.24,.005)]
    else:
        for s in (-1,1):
            m.face([(s*x,y) for x,y in [(0,.115),(.09,.078),(.196,.10),(.23,.22),(.188,.25),(.162,.173),(.056,.17)]],-.048,.096,BRASS)
        m.lathe([(0,-.24,0,.054,.04),(0,-.20,0,.08,.055),(0,-.155,0,.045,.033)],BRASS,8)
        bands=[(.14,.70),(.25,1.04),(.57,1.01),(.83,1.02),(1.01,.64),(1.15,.005)]
    sections=[]
    for y,ratio in bands:
        r=w*ratio;z=.040*min(1,ratio*3)
        if k==2:
            sections.append([(-r,y,0),(-.54*r,y,z),(-.19*r,y,z*.51),(.19*r,y,z*.51),(.54*r,y,z),(r,y,0),(0,y,-z*.85)])
        else:sections.append([(-r,y,0),(0,y,z),(r,y,0),(0,y,-z*.81)])
    m.section(sections,STEEL,[BRIGHT,STEEL,(8,12),STEEL,BRIGHT,(8,9),(8,5)] if k==2 else [BRIGHT,STEEL,(8,9),(8,6)])
    m.jewel(0,.13,.040,.083,.091,.026,[(3,4),(6,6),(5,8)][k])


def stage_staff(m,k):
    if k not in (0,2):old.staff(m,k);return
    old.handle(m,0,-.11,.11,.053)
    m.lathe([(0,-.68,0,.037,.035),(.045,-.48,0,.044,.039),(0,-.11,0,.047,.044),(0,.11,0,.050,.046),(-.06,.46,0,.064,.054),(0,.66,0,.062,.056)],OAK if k==0 else (8,12),8)
    for y in (-.65,.52):m.bar(0,0,y,y+.055,.069,BRASS,7)
    if k==0:
        # A single asymmetric shepherd's crook with a bud and a recessed spiral.
        m.lathe([(0,.64,0,.066,.056),(-.07,.78,0,.081,.062),(-.15,.89,0,.078,.064),(-.13,1.0,0,.066,.054),(-.025,1.060,0,.058,.052),(.075,1.033,0,.046,.042),(.095,.958,0,.037,.036),(.054,.923,0,.019,.022)],OAK,7)
        m.face([(-.089,.77),(-.23,.83),(-.28,.92),(-.17,.88),(-.07,.82)],.04,.037,(3,7))
    else:
        # Three outward-splayed crystalline prongs with a silver setting.
        m.lathe([(0,.60,0,.067,.059),(0,.71,0,.14,.106),(0,.77,0,.11,.097)],BRIGHT,7)
        for x,y,h,lean,c in [(-.084,.70,.28,-.145,6),(0,.75,.39,0,8),(.09,.70,.23,.17,7)]:
            m.lathe([(x,y,0,.047,.051),(x+lean*.28,y+h*.26,0,.084,.069),(x+lean*.64,y+h*.68,0,.065,.052),(x+lean,y+h,0,.006,.008)],(11,c),5)


def ranger_bow(m,k):
    # Work about the true centre of the grip. The string occupies its own existing node.
    heights=(.54,.64,.65,.64,.63);h=heights[k]
    old.handle(m,0,-.093,.093,.046)
    profile=[
        [(.00,0,.047),(.20,-.017,.063),(.52,.023,.049),(.81,.110,.039),(1,.174,.014)],
        [(.00,0,.042),(.19,-.04,.054),(.44,-.033,.055),(.73,.018,.043),(.93,.081,.029),(1,.087,.010)],
        [(.00,0,.055),(.17,-.024,.086),(.40,-.057,.080),(.67,.012,.063),(.85,.130,.045),(1,.100,.028)],
        [(.00,0,.046),(.20,-.034,.074),(.48,.009,.052),(.69,.106,.053),(.83,.143,.038),(1,.094,.015)],
        [(.00,0,.048),(.24,-.057,.066),(.52,-.025,.065),(.70,.063,.066),(.87,.178,.042),(1,.147,.017)]][k]
    col=[OAK,(1,9),STEEL,(3,8),BRIGHT][k]
    for s in (-1,1):
        rows=[(x,s*t*h,0,w,w*.59) for t,x,w in profile]
        m.lathe(rows if s>0 else rows[::-1],col,7)
        if k==2:
            m.face([(0,s*.12),(-.112,s*.13),(-.142,s*.275),(-.102,s*.32),(-.031,s*.27)],-.036,.072,DARK)
            m.jewel(-.091,s*.22,.042,.067,.065,.024,BRASS)
        if k==3:
            for t in (.31,.74):
                x= -.04 if t<.50 else .10;y=s*h*t
                m.face([(x,y),(x-.062,y+s*.035),(x-.111,y+s*.128),(x-.034,y+s*.105),(x+.028,y+s*.049)],-.020,.046,(3,4))
        if k==4:m.jewel(.004,s*.31,.046,.090,.155,.027,(11,7))
    xx=profile[-1][1]
    m.node='String';m.lathe([(xx,-h,0,.008,.008),(xx,h,0,.008,.008)],(9,3),4);m.node='Body'


def cloth(m,k):
    colours=[(1,8),(3,8),(7,9)];base=colours[k];top=.29
    ys=[top,top-.13,top-.33,top-.65,top-(.96,1.06,1.14)[k]]
    widths=[[.18,.36,.39,.35,.25],[.16,.32,.35,.37,.31],[.19,.37,.38,.43,.45]][k]
    cols=(11,13,15)[k];rows=[]
    for j,(y,w) in enumerate(zip(ys,widths)):
        t=j/4;row=[]
        for i in range(cols):
            u=i/(cols-1)*2-1
            zz=-.17+.11*u*u-.13*t+(.028+.033*t)*cos(u*pi*(2 if k==0 else 3))
            yy=y
            if j==4:
                if k==0:yy+=.04*abs(u)+.032*cos(3*pi*u)
                elif k==1:yy+=.115*abs(u)+(.119 if i%2==0 else 0)
                else:yy+=.13*u*u+.041*cos(4*pi*u)
            row.append((u*w,yy,zz))
        rows.append(row)
    for j in range(4):
        for i in range(cols-1):
            a,b,c,d=rows[j][i],rows[j+1][i],rows[j+1][i+1],rows[j][i+1]
            shade=(base[0],base[1]+(i%3)-1)
            if k==2 and (i in (0,cols-2) or j==3):shade=(8,3)
            if k==1 and i in (2,cols-4):shade=(12,5)
            if k==0 and i in (0,cols-2):shade=(12,9)
            m.tri(a,b,c,shade);m.tri(a,c,d,shade)
            rev=lambda q:(q[0],q[1],q[2]-.028)
            m.tri(rev(c),rev(b),rev(a),shade);m.tri(rev(d),rev(c),rev(a),shade)
            for e,f,ok in [(b,c,j==3),(a,d,j==0),(a,b,i==0),(c,d,i==cols-2)]:
                if ok:m.tri(e,f,rev(f),shade);m.tri(e,rev(f),rev(e),shade)
    if k==2:
        # Silver crescent appliqué on the outward shoulder yoke, visible from behind.
        for j in range(10):
            a=pi*.80+j*pi*1.40/10;b=pi*.80+(j+1)*pi*1.40/10
            m.face([(.14*cos(a),-.015+.14*sin(a)),(.14*cos(b),-.015+.14*sin(b)),(.10*cos(b),.015+.10*sin(b)),(.10*cos(a),.015+.10*sin(a))],-.315,.019,BRIGHT)
    elif k==1:
        for j in range(2):
            for s in (-1,1):
                x=s*.044;y=-.06-j*.135
                m.face([(x,y),(x+s*.138,y+.062),(x+s*.156,y+.124),(x+s*.057,y+.096)],-.305,.024,(3,4+j))
    # Hood of the wayfarer, leaf mantle of the elven ranger, and upright imperial collar.
    if k==0:
        m.lathe([(0,top-.13,-.185,.21,.11),(0,top+.005,-.167,.22,.137),(0,top+.097,-.155,.12,.11),(.025,top+.14,-.158,.046,.062)],(1,7),9)
        m.face([(-.13,top-.10),(.13,top-.10),(.112,top+.020),(0,top+.065),(-.112,top+.015)],-.073,.018,(1,13))
        m.jewel(.08,top-.080,-.052,.08,.082,.022,BRASS)
    elif k==1:
        for s in (-1,1):
            m.face([(s*.027,top+.02),(s*.18,top+.045),(s*.34,top-.085),(s*.24,top-.17),(s*.11,top-.115)],-.14,.055,(3,6))
            m.jewel(s*.15,top-.035,-.077,.13,.058,.020,(4,5))
        m.jewel(0,top-.078,-.083,.095,.14,.045,(11,5))
    else:
        m.face([(-.25,top+.113),(-.094,top+.065),(0,top+.024),(.094,top+.065),(.25,top+.113),(.21,top-.069),(0,top-.154),(-.21,top-.069)],-.177,.076,(8,5))
        for s in (-1,1):m.jewel(s*.18,top-.03,-.075,.087,.085,.028,(12,4))
        # Silver crescent clasp, open at its top.
        for j in range(8):
            a=pi*.80+j*pi*1.40/8;b=pi*.80+(j+1)*pi*1.40/8
            m.face([(.095*cos(a),top-.04+.095*sin(a)),(.095*cos(b),top-.04+.095*sin(b)),(.067*cos(b),top-.03+.067*sin(b)),(.067*cos(a),top-.03+.067*sin(a))],-.063,.025,BRIGHT)


def skin_cloth(path):
    import math
    data=path.read_bytes();jn=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+jn]);buf=bytearray(data[28+jn:]);views=doc['bufferViews'];accs=doc['accessors']
    def acc(rows,fmt,comp,type_):
        buf.extend(b'\0'*(-len(buf)%4));start=len(buf);fmt='<'+fmt*len(rows[0])
        for row in rows:buf.extend(struct.pack(fmt,*row))
        views.append({'buffer':0,'byteOffset':start,'byteLength':len(buf)-start})
        accs.append({'bufferView':len(views)-1,'componentType':comp,'count':len(rows),'type':type_});return len(accs)-1
    y=(.24,-.105,-.48);indices=[]
    for i,name in enumerate(('Cape_Mount','Cape_Mid','Cape_Hem')):
        parent=indices[-1] if indices else 0;idx=len(doc['nodes']);indices.append(idx)
        doc['nodes'][parent].setdefault('children',[]).append(idx)
        doc['nodes'].append({'name':name,'translation':[0,y[i]-(y[i-1] if i else 0),0]})
    inverse=[]
    for h in y:inverse.append([1,0,0,0,0,1,0,0,0,0,1,0,0,-h,0,1])
    ib=acc(inverse,'f',5126,'MAT4')
    doc['skins']=[{'name':'CloakDrape','skeleton':indices[0],'joints':indices,'inverseBindMatrices':ib}]
    for n in doc['nodes']:
        if 'mesh' not in n:continue
        n['skin']=0
        for pr in doc['meshes'][n['mesh']]['primitives']:
            at=pr['attributes'];pos=accs[at['POSITION']];view=views[pos['bufferView']];start=view.get('byteOffset',0)+pos.get('byteOffset',0)
            joints=[];weights=[]
            for j in range(pos['count']):
                py=struct.unpack_from('<fff',buf,start+j*view.get('byteStride',12))[1]
                a,b=(0,1) if py>=y[1] else (1,2);f=max(0,min(1,(py-y[a])/(y[b]-y[a])))
                joints.append((a,b,0,0));weights.append((1-f,f,0,0))
            at['JOINTS_0']=acc(joints,'B',5121,'VEC4');at['WEIGHTS_0']=acc(weights,'f',5126,'VEC4')
    buf.extend(b'\0'*(-len(buf)%4));doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(j)+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)

def build(aid):
    kind=next(k for k,items in old.ITEMS.items() if aid in items);idx=old.ITEMS[kind].index(aid);m=Workshop()
    if kind=='sword' and idx<3:blade(m,idx)
    elif kind=='sword':old.sword(m,idx)
    elif kind=='staff':stage_staff(m,idx)
    elif kind=='bow':ranger_bow(m,idx)
    elif kind=='shield':old.shield(m)
    elif kind=='cloak':cloth(m,idx)
    else:old.helmet(m,idx)
    # Preserve the right-hand grip. C2b's head socket is at its base; the
    # lining sits over the brow. Rescale reach within each class collision range.
    if kind!='cloak':
        sx,sy,sz=(1.23,1.18,1.25) if kind!='helmet' else (1.28,1.10,1.28)
        if kind=='shield':sx,sy,sz=1.17,1.17,1.25
        if kind=='bow':sy=min(1.18,1.48/(2*(.54,.64,.65,.64,.63)[idx]))
        for node,fs in m.parts.items():
            def fit(p):
                return (p[0]*sx,p[1]*sy+(.268 if kind=='helmet' else 0),p[2]*sz)
            m.parts[node]=[(fit(a),fit(b),fit(c),sw) for a,b,c,sw in fs]
    old.save(m,aid)
    if kind=='cloak':skin_cloth(old.ART/'models/heroes'/(aid+'.glb'))
