"""Raster packaging and deterministic V11 procedural artwork. Requires Pillow + NumPy."""
from pathlib import Path
import math, json, os, random, shutil, subprocess, tempfile
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageOps
from plates import plate
from c2b_proof import GLB,paint as render
LIB=Path(__file__).resolve().parent
ROOT=LIB.parents[2]; ART=ROOT/'public/proto-h/art'
res=Image.Resampling.LANCZOS
def record(id):
    for path in sorted(LIB.glob('inventory*.json')):
        obj=json.loads(path.read_text('utf8'))
        if id in obj:return obj[id]
    raise KeyError(id)
def size(im,w):
    return im.resize((w,w),res)
def centered(im,dim,extent):
    img=im.convert('RGBA')
    bb=img.getchannel('A').point(lambda a:255 if a>16 else 0).getbbox()
    img=img.crop(bb);k=extent/max(img.size)
    img=img.resize((round(img.width*k),round(img.height*k)),res)
    out=Image.new('RGBA',(dim,dim))
    out.alpha_composite(img,((dim-img.width)//2,(dim-img.height)//2))
    return out
def portrait(id):
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        temp=Path(temp);path=ART/record(id[4:])['path']
        jobs=temp/'render.json';jobs.write_text(json.dumps([{'path':str(path),'pictures':[[id,1,False]]}]),'utf8')
        exe=os.getenv('BLENDER_EXE') or shutil.which('blender') or r'C:\Program Files\Blender Foundation\Blender 5.2\blender.exe'
        env=dict(os.environ);env.pop('SSLKEYLOGFILE',None)
        subprocess.run([exe,'-b','-t','3','--python-exit-code','1','-P',str(LIB/'studio.py'),'--',str(jobs),str(temp)],check=True,stdout=subprocess.DEVNULL,env=env)
        return centered(Image.open(temp/(id+'.png')),256,222)
def ground(id):
    kind=id.split('_')[-1]
    rng=random.Random(id);R=rng.randint
    colors={'forest':['#465630','#6c7b3e','#aea052','#834f2d'],'farm':['#614429','#855730','#a47543','#392819'],
            'stone':['#847b70','#9d9687','#c4bcaa','#59534f'],'gold':['#695446','#9d7960','#f6c346','#44363a'],'iron':['#424249','#676067','#c26935','#352e2e']}[kind]
    im=Image.new('RGB',(512,512),colors[0]);d=ImageDraw.Draw(im)
    for i in range(2100):
        x,y=R(-15,515),R(-16,511);r=R(2,12)
        d.ellipse((x,y,x+r,y+r//2),fill=rng.choice(colors[:2]))
    if kind in ('stone','gold','iron'):
        points={(i,j):(i*76+R(-24,24),j*64+R(-20,20)) for i in range(-1,10) for j in range(-1,11)}
        for i in range(-1,9):
            for j in range(-1,10):
                poly=[points[a] for a in [(i,j),(i+1,j),(i+1,j+1),(i,j+1)]]
                d.polygon(poly,fill=rng.choice(colors[:2]),outline=colors[3],width=3)
                d.line(poly[:2],fill='#a69989' if kind=='stone' else '#93806b',width=3)
        if kind!='stone':
            for _ in range(7):
                x,y=R(66,413),R(90,465)
                for step in range(7):
                    xx,yy=x+R(-15,30),y-R(9,29)
                    d.line((x,y,xx,yy),colors[3],13);d.line((x,y,xx,yy),colors[2],7)
                    d.line((x,y,x+4,y-4),'#ffeb98' if kind=='gold' else '#ec9a66',4);x,y=xx,yy
    elif kind=='farm':
        for x in range(-112,550,39):
            pts=[(x+int(3*math.cos(j*.55))+j*3,16*j) for j in range(34)]
            d.line(pts,colors[3],12);d.line([(a+7,b) for a,b in pts],colors[2],6)
    else:
        for k in range(10):
            x,y=R(20,470),R(50,400)
            for n in range(8):
                xx=x+R(-36,26);yy=y+R(10,23)
                d.line((x,y,xx,yy),'#483823',17-2*n);d.line((x,y,xx,yy),'#856339',max(1,9-n));x,y=xx,yy
        for i in range(230):
            x,y=R(2,510),R(2,510);c=rng.choice(colors[1:]);s=R(5,13)
            d.polygon([(x-s,y+5),(x,y-4),(x+s,y-5),(x+4,y+3)],fill=c)
            d.line((x-s,y+5,x+s,y-5),'#564636',1)
    for _ in range(120):
        x,y=R(15,490),R(7,498);q=R(2,7)
        d.ellipse((x,y,x+q*2,y+q),colors[3]);d.ellipse((x,y-1,x+q,y+q-2),colors[1])
    ar=np.asarray(im,dtype=float);ar+=np.random.default_rng(sum(id.encode())).normal(0,3.5,(512,512,1))
    y,x=np.mgrid[:512,:512];a=np.clip((np.minimum.reduce([x,y,511-x,511-y])-3)/66,0,1)
    a=a*a*(3-2*a)
    out=Image.fromarray(np.clip(ar,0,255).astype('uint8'));out.putalpha(Image.fromarray((a*236).astype('uint8')))
    return out
def fx(id):
    rng=random.Random(id);out=Image.new('RGBA',(512,512));d=ImageDraw.Draw(out)
    color=(255,255,247,248)
    if id in ('fx_promote','fx_heal'):
        color=(255,224,123,237) if id=='fx_promote' else (145,255,192,232)
        for i in range(24):
            x=rng.randrange(98,411);y=rng.randrange(57,440)
            if id=='fx_heal':
                w=rng.randint(7,22);d.line((x-w,y,x+w,y),color,7);d.line((x,y-w,x,y+w),color,7)
            else:d.polygon([(x-3,y+38),(x,y-27),(x+4,y+34)],color)
        d.ellipse((73,393,439,461),outline=color,width=6)
    elif id.endswith(('paladin','priest','summoner')):
        for radius in [115,175,196]:
            d.ellipse((256-radius,256-radius,256+radius,256+radius),outline=color,width=6 if radius!=175 else 3)
        count=6 if 'summoner' in id else 4 if 'priest' in id else 8
        for i in range(count):
            t=2*math.pi*i/count
            def pt(r,a=0):return (256+r*math.cos(t+a),256+r*math.sin(t+a))
            d.polygon([pt(44),pt(145,-.088),pt(223),pt(145,.088)],color)
        if 'summoner' in id:
            d.line([pt(160,k*math.pi*2/3) for k in range(4)],color,6)
        elif id=='fx_h_paladin':
            d.polygon([(238,26),(274,26),(270,314),(328,314),(256,415),(184,314),(242,314)],color)
            for k in (-1,1):d.line((256,310,256+k*97,264),color,12)
        elif 'priest' in id:d.ellipse((219,219,293,293),fill=color)
        else:d.polygon([(256,161),(331,200),(301,293),(256,338),(211,293),(181,200)],outline=color,width=11)
    elif id.endswith(('ranger','repeater','lancer','hcav')):
        count=5 if 'repeater' in id else 3 if 'ranger' in id else 1
        for k in range(count):
            x,y=392,256+(k-(count-1)*.5)*74
            d.polygon([(32,256+(y-256)*.58),(x-61,y-8),(x-83,y-26),(x+68,y),(x-83,y+26),(x-61,y+8)],color)
        if count==1:
            for s in [-1,1]:
                for i in range(3 if 'hcav' in id else 2):d.line([(69,256+s*(126-i*34)),(211,256+s*(101-i*35)),(387,256)],color,8)
    else:
        for k in range(3 if 'berserker' in id else 2):
            t0=math.pi*(k*.67+.22) if 'berserker' in id else k*2.5
            pts=[(256+(195-18*k)*math.cos(t0+t),256+(195-18*k)*math.sin(t0+t)) for t in np.linspace(0,2.83,54)]
            d.polygon(pts+[(256+(178-18*k)*math.cos(t0+t),256+(166-18*k)*math.sin(t0+t)) for t in np.linspace(2.55,0,54)],color)
        if 'assassin' in id:d.polygon([(70,412),(224,237),(429,96),(272,277)],color)
    for _ in range(48):
        x,y=rng.randrange(37,475),rng.randrange(39,468)
        if (x-256)**2+(y-256)**2<226**2:d.ellipse((x,y,x+4,y+4),color)
    halo=Image.new('RGBA',out.size,color);halo.putalpha(out.getchannel('A').filter(ImageFilter.GaussianBlur(10)))
    return size(Image.alpha_composite(halo,out),256)
def ornaments(id):
    out=Image.new('RGBA',(512,128) if id=='ui_quest_bar' else (256,256))
    d=ImageDraw.Draw(out)
    if id=='ui_quest_bar':
        for k,c in [(1,'#3c261d'),(4,'#eab35a'),(7,'#724325'),(13,'#402721'),(16,'#bd8847'),(19,'#ecd49a')]:
            d.rounded_rectangle((k,k,511-k,127-k),max(1,22-k),c)
        for x in (17,494):
            for y in (17,110):
                for radius,c in ((13,'#42241a'),(10,'#ffcb62'),(6,'#875028')):
                    d.polygon([(x-radius,y),(x,y-radius),(x+radius,y),(x,y+radius)],c)
        return out
    if id=='ic_shard_frame':
        for i in range(4):
            frag=Image.new('RGBA',out.size);f=ImageDraw.Draw(frag)
            f.polygon([(3,66),(4,18),(31,2),(75,2),(52,24),(33,30),(8,149)],'#23415f')
            f.polygon([(9,45),(14,14),(66,6),(37,20),(17,62)],'#7de9ef')
            f.polygon([(14,14),(37,20),(17,62)],'#388eae')
            f.polygon([(42,42),(60,28),(71,32),(51,53)],'#96fdfb')
            f.line([(78,12),(104,5),(113,14),(168,10),(158,18),(213,8)],'#d4af5a',6)
            out.alpha_composite(frag.rotate(i*90))
        return size(out,128)
    empty=id.endswith('empty');badge=id=='ui_enh_badge'
    for r,c in ((119,'#282127'),(111,'#ced1cd' if empty else '#ffd886'),(101,'#55565d' if empty else '#96633b'),(90,'#313039' if badge else '#a52730'),(78,'#3b4353' if badge else '#d73d38')):
        d.ellipse((128-r,128-r,128+r,128+r),c)
    if empty:
        d.ellipse((32,32,224,224),'#636773')
        d.ellipse((44,44,212,212),(0,0,0,0))
    elif not badge:
        piece=Image.new('RGBA',out.size);p=ImageDraw.Draw(piece)
        p.rounded_rectangle((49,99,207,157),20,'#ffeacc','#5b3223',6)
        p.rectangle((103,104,153,152),'#c7996e')
        for x in (74,86,170,182):
            for y in (119,137):p.ellipse((x-3,y-3,x+3,y+3),'#ae6943')
        out.alpha_composite(piece.rotate(42))
    return size(out,64)
def paint(id):
    rec=record(id);path=ART/rec['path'];path.parent.mkdir(parents=True,exist_ok=True)
    src=LIB/'painted'/(id+'.png')
    if id.startswith('ptr_'):im=portrait(id)
    elif id.startswith('tile_res_'):im=ground(id)
    elif id.startswith('fx_'):im=fx(id)
    elif id.startswith('ui_bg_'):im=Image.open(src.with_suffix('.webp')).convert('RGB')
    elif id.startswith('ic_tile_lv'):
        model=GLB(ART/record('terr_lv'+id[-1])['path'])
        im=centered(render(model.pose(),18,18,size=144),48,45)
    elif src.exists():
        if id.startswith(('ic_tile','ic_map')):
            n=48 if id.startswith('ic_map') else 64
            im=centered(Image.open(src),n,n-3)
        else:
            kind='equipment' if id.startswith('ic_eq') else 'resource'
            if id.startswith('ic_sk'):
                kind='mage' if any(k in id for k in ('summoner','rogue','assassin','priest')) else 'ranger' if 'ranger' in id or 'repeater' in id else 'knight'
            im=plate(kind);im.alpha_composite(centered(Image.open(src),256,208))
    else:im=ornaments(id)
    if rec['notes']:
        im.save(path.with_stem(id+'_256'),lossless=True,method=5)
        if not id.startswith('ptr_'):im=size(im,128)
    im.save(path,lossless=not id.startswith('ui_bg'),quality=92,method=5)
