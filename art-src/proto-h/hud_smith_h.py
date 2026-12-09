"""Small-screen controls and nine-slice components for the Silvermoon HUD."""
from math import sin,cos,tau,pi
import numpy as np
from PIL import Image,ImageDraw,ImageOps
from heraldry_h import glyph,blend,PALETTES
from surface_h import frame,place,surface
from plate_h_v2 import plate,compose_icon
from court_insignia_h import Relief,GOLD,SILVER,BRONZE,emblem

TOOLS={'build':('hammer','gold'),'map':('map','green'),'troops':('helm','blue'),
       'bag':('bag','brown'),'town':('castle','silver'),'mall':('diamond','purple'),
       'settings':('gear','silver'),'recall':('horn','gold'),'gather':('flag','red')}


def border(width,height,col='gold',centre='leather',active=False):
    # All hard corner ornaments fit inside the 24x24 cap region; the long runs tile freely.
    scale=2;w=width*scale;h=height*scale
    im=Image.new('RGBA',(w,h))
    if centre!='hole':
        inner=surface((w,h),'walnut' if centre=='wood' else 'leather')
        mask=Image.new('L',(w,h));ImageDraw.Draw(mask).rounded_rectangle((2,2,w-3,h-3),radius=15 if h>70 else 8,fill=255)
        im.paste(inner,mask=mask)
    d=ImageDraw.Draw(im);c=PALETTES[col]
    radius=min(9,height*.19)
    for off,tone,thickness in ((.5,c[3],3),(1.6,c[0],1.1),(3,c[1],1.6),(5,c[2],1),(6.2,c[3],.8)):
        d.rounded_rectangle((round(off*scale),round(off*scale),round(w-1-off*scale),round(h-1-off*scale)),
                            radius=max(1,round((radius-off*.45)*scale)),outline=tone,width=max(1,round(thickness*scale)))
    length=min(21,height*.39);rim=min(9,height*.1)
    for cx,cy,sx,sy in ((0,0,1,1),(w-1,0,-1,1),(0,h-1,1,-1),(w-1,h-1,-1,-1)):
        def offsets(pts):return [(round(cx+sx*x*scale),round(cy+sy*y*scale)) for x,y in pts]
        d.polygon(offsets([(3,length),(4,7),(7,4),(length,3),(length*.69,6.5),(8,7.3),(7.1,9),(6.6,length*.72)]),fill=c[1])
        d.line(offsets([(4,length*.74),(5.1,8),(8,5.1),(length*.74,4)]),fill=c[0],width=scale)
        r=min(2,height*.036)
        d.polygon(offsets([(rim,rim-r),(rim+r,rim),(rim,rim+r),(rim-r,rim)]),fill=c[0])
    if active:d.line((width*.26*scale,h-4*scale,width*.74*scale,h-4*scale),fill=c[0],width=2*scale)
    return im.resize((width,height),Image.Resampling.LANCZOS)


def button(aid):
    name=aid.removeprefix('ic_btn_')
    sign,col=TOOLS[name]
    # Recall and rally use opposed motion cues as well as different centre symbols.
    im=glyph(sign,col)
    if name=='recall':
        b=Relief();place(b.im,im,(64*b.scale,30*b.scale,145*b.scale,156*b.scale));b.line([(70,99),(40,134),(71,167)],GOLD[1],9)
        b.line([(41,134),(121,134)],GOLD[0],7);im=b.result()
    if name=='gather':
        b=Relief();place(b.im,im,(74*b.scale,28*b.scale,124*b.scale,176*b.scale))
        for x,s in ((40,1),(217,-1)):
            b.poly([(x,154),(x+s*39,154),(x+s*39,143),(x+s*61,160),(x+s*39,177),(x+s*39,167),(x,167)],GOLD[1],GOLD[3],1)
        im=b.result()
    return compose_icon(im,'equipment')


def portrait_frame():
    im=frame((160,160),'silver',.075,'hole',True)
    b=Relief((160,160));b.diamond(80,9,7,GOLD);b.diamond(80,151,8,PALETTES['blue'])
    im.alpha_composite(b.result())
    return im


def slots(skill=True,state='ready'):
    im=frame((112,112),('gold' if skill else 'silver') if state=='ready' else 'silver' if state=='locked' else 'blue',.082,'hole',level=3)
    if state=='locked':
        coat=Image.new('RGBA',(112,112));d=ImageDraw.Draw(coat);d.rounded_rectangle((9,9,102,102),radius=5,fill=(29,33,43,161))
        place(coat,glyph('lock','silver'),(40,37,33,39));im.alpha_composite(coat)
    elif state=='cooldown':
        coat=Image.new('RGBA',(112,112));d=ImageDraw.Draw(coat);d.pieslice((13,13,99,99),-90,150,fill=(35,54,66,134))
        d.arc((13,13,99,99),-90,150,fill=(159,208,224,225),width=3);im.alpha_composite(coat)
    return im


def bar(kind,size):
    w,h=size;k=3
    colours=PALETTES[{'hp':'red','mp':'blue','exp':'gold'}[kind]]
    rail=border(w,h,'brown' if h>16 else 'gold','hole')
    fill=Image.new('RGBA',(w*k,h*k));d=ImageDraw.Draw(fill)
    margin=round((4 if h<=16 else 6)*k); bevel=max(2,round(h*.16*k))
    pts=[(margin+bevel,margin),(w*k-margin-bevel,margin),(w*k-margin,h*k//2),(w*k-margin-bevel,h*k-margin),(margin+bevel,h*k-margin),(margin,h*k//2)]
    d.polygon(pts,fill=colours[2])
    d.polygon([(margin+bevel,margin+1),(w*k-margin-bevel,margin+1),(w*k-margin-2*bevel,h*k*.45),(margin+bevel*.65,h*k*.49)],fill=colours[1])
    d.line([(margin+bevel,margin+1),(w*k-margin-bevel,margin+1)],fill=colours[0],width=max(1,k))
    out=fill.resize((w,h),Image.Resampling.LANCZOS)
    combined=out.copy();combined.alpha_composite(rail)
    return combined,rail,out


def joy(kind):
    if kind=='base':
        r=Relief((256,256));x=y=128
        for a,col in ((116,(37,40,53,80)),(109,(110,116,119,97)),(105,(42,50,59,68)),(89,(37,44,52,55))):r.circle(x,y,a,a,col)
        for i in range(8):
            a=tau*i/8
            u,v=cos(a),sin(a)
            r.poly([(x+u*96-v*5,y+v*96+u*5),(x+u*104,y+v*104),(x+u*96+v*5,y+v*96-u*5)],(211,207,186,159))
        r.circle(128,128,65,65,None,(180,177,160,65),1.6)
        return r.result()
    r=Relief((128,128));r.circle(64,64,53,53,'#363c4a','#b7ab91',2);r.circle(64,64,46,46,'#525c61','#797870',3)
    r.circle(64,64,35,35,'#626b69','#3f4652',1.4);r.diamond(64,64,10,SILVER)
    return r.result()


def autocast(active):
    r=Relief((128,128));c=PALETTES['green' if active else 'silver']
    r.circle(64,64,57,57,c[3],c[1],3);r.circle(64,64,49,49,'#343d43',c[2],2)
    for i in (0,1):
        start=-2.45+i*pi
        curve=[(64+32*cos(start+j*1.93/18),64+32*sin(start+j*1.93/18)) for j in range(19)]
        r.line(curve,c[1],5)
        a=start+1.93;x,y=curve[-1];u,v=-sin(a),cos(a)
        r.poly([(x+u*9,y+v*9),(x-u*6-v*6,y-v*6+u*6),(x-u*6+v*6,y-v*6-u*6)],c[0])
    r.diamond(64,64,9,c)
    return r.result()


def hud(aid):
    if aid.startswith('ic_btn_'):
        im=button(aid)
        return {suffix:im.resize((n,n),Image.Resampling.LANCZOS) for suffix,n in (('',64),('_128',128),('_256',256))}
    if aid=='ui_hud_portrait_frame':return {'':portrait_frame()}
    if aid=='ui_hud_skillslot':return {'':slots(), '_locked':slots(True,'locked'),'_cooldown':slots(True,'cooldown')}
    if aid=='ui_hud_potslot':return {'':slots(False)}
    if aid.startswith('ui_hud_bar_'):
        k=aid.rsplit('_',1)[1];p,f,i=bar(k,(256,16 if k=='exp' else 32))
        return {'':p,'_frame':f,'_fill':i}
    if aid.startswith('ui_hud_joy_'):return {'':joy(aid.rsplit('_',1)[1])}
    if aid=='ui_hud_auto_btn':return {'':autocast(False),'_on':autocast(True)}
    if aid=='ui_plate':
        return {suffix:plate(name).resize((128,128),Image.Resampling.LANCZOS) for suffix,name in
                (('','equipment'),('_knight','knight'),('_mage','mage'),('_ranger','ranger'),('_resource','resource'))}
    if aid=='ui_emblem':return {'':emblem().resize((512,512),Image.Resampling.LANCZOS)}
    raise KeyError(aid)


def components(aid):
    if aid=='ui_kit_panel':return {'':border(192,192,'gold','wood')}
    if aid=='ui_kit_btn':
        return {'':border(128,64,'gold','wood'),'_pressed':border(128,64,'brown','leather',True),'_disabled':border(128,64,'silver','leather')}
    if aid=='ui_kit_tab':return {'':border(128,48,'gold','wood',True),'_inactive':border(128,48,'brown','leather')}
    if aid=='ui_kit_bar':return {'':border(256,32,'silver','hole')}
    if aid=='ui_kit_notice':return {'':border(512,64,'silver'),'_warn':border(512,64,'red'),'_big':border(512,64,'gold','wood',True)}
    if aid=='ui_vip_namebar':return {'':border(192,64,'purple','hole')}
    if aid=='ui_siege_wavebar':return {'':border(256,64,'red','hole')}
    raise KeyError(aid)
