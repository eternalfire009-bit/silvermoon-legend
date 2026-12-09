"""High-resolution UI surfaces, joinable map textures, and articulated metal frames."""
from PIL import Image,ImageDraw,ImageFont,ImageColor,ImageOps
import numpy as np
import math,random
from heraldry_h import glyph,blend,PALETTES

def place(canvas,object,box,fit=True):
    x,y,w,h=map(round,box)
    item=object.convert('RGBA')
    if fit:
        bbox=item.getchannel('A').getbbox()
        if bbox:item=item.crop(bbox)
    item=ImageOps.contain(item,(max(1,w),max(1,h)),Image.Resampling.LANCZOS)
    canvas.alpha_composite(item,(x+(w-item.width)//2,y+(h-item.height)//2))
    return canvas

def surface(size,material='walnut',seed=17):
    w,h=size; y,x=np.mgrid[0:h,0:w];rng=np.random.default_rng(seed)
    if material=='walnut':
        base=[61,44,42];wave=4.7*np.sin(x*.052+np.sin(y*.017)*1.6+np.sin(x*.012-y*.023)) +2.6*np.sin(x*.27+y*.022+2*np.sin(x*.019))
    elif material=='parchment':
        base=[126,107,78];wave=3*np.sin(x*.017+y*.053)+3*np.cos(x*.071+y*.013)
    else:
        base=[40,47,53];wave=1.7*np.sin(x*.31)+1.8*np.sin(y*.32)
    shade=(.48-x/w)*10+(.55-y/h)*8 + wave+rng.normal(0,1.25,(h,w))
    return Image.fromarray(np.clip(np.array(base)+shade[:,:,None],0,255).astype(np.uint8)).convert('RGBA')

def frame(size,color='gold',thickness=.075,center='hole',round_frame=False,level=2,rect_open=None):
    w,h=size;k=2; W,H=w*k,h*k
    im=(surface((W,H),'walnut') if center=='wood' else surface((W,H),'leather') if center=='leather' else Image.new('RGBA',(W,H)))
    d=ImageDraw.Draw(im); hi,mid,lo,deep=PALETTES.get(color,(None,)*4)
    if hi is None:
        hi=blend(color,'#fff1b8',.48);mid=color;lo=blend(color,'#37313a',.6);deep=blend(lo,'#191c30',.5)
    width=max(k*2,round(min(W,H)*thickness));rad=max(2,min(W,H)//14)
    def border(inset,paint,weight):
        box=(inset,inset,W-1-inset,H-1-inset)
        if box[2]<=inset or box[3]<=inset:return
        if round_frame:d.ellipse(box,outline=paint,width=weight)
        else:d.rounded_rectangle(box,radius=max(2,rad-inset//3),outline=paint,width=weight)
    border(1,deep,width);border(k,hi,max(k,width//8));border(max(k+1,width//5),mid,max(k,width//2));border(max(2*k,width-3*k),lo,2*k);border(width,hi,k)
    if round_frame:
        for i in range(4):
            a=math.pi/2*i+math.pi/4
            x=(W/2)+(W/2-width*.55)*math.cos(a);y=(H/2)+(H/2-width*.55)*math.sin(a);r=max(2,width*.24)
            d.polygon([(x,y-r),(x+r,y),(x,y+r),(x-r,y)],fill=hi)
    else:
        for cx,cy,sx,sy in ((0,0,1,1),(W-1,0,-1,1),(0,H-1,1,-1),(W-1,H-1,-1,-1)):
            def pts(ps):return [(cx+sx*a,cy+sy*b) for a,b in ps]
            l=width*(1.9+.22*level);p=width*.29
            d.polygon(pts([(p,l),(p,width*.65),(width*.66,p),(l,p),(l*.78,width*.57),(width*.94,width*.57),(width*.57,width*.94),(width*.57,l*.75)]),fill=mid)
            d.line(pts([(p,l*.85),(p,width*.67),(width*.67,p),(l*.9,p)]),fill=hi,width=k)
            v=width*.8;r=width*.22
            d.polygon(pts([(v,v-r),(v+r,v),(v,v+r),(v-r,v)]),fill=hi)
    if rect_open:
        a,b,c,e=rect_open
        d.rounded_rectangle((a*k,b*k,c*k,e*k),radius=max(4,k*9),fill=(0,0,0,0))
    return im.resize(size,Image.Resampling.LANCZOS)

def map_texture(ring):
    tones={7:('#8ec266','grass'),6:('#b3bd70','dune'),5:('#9e9480','shale'),4:('#c78f6b','canyon'),3:('#dbb880','stone'),2:('#807585','obsidian'),1:('#6b577a','throne')}
    color,name=tones[ring];base=ImageColor.getrgb(color);s=128;im=Image.new('RGB',(s,s),base);rng=random.Random(ring*781+13);dr=ImageDraw.Draw(im)
    for j in range(75 if ring==7 else 46):
        x,y=rng.randrange(s),rng.randrange(s);r=rng.randint(3,8);shade=blend(color,'#eee3bd' if j%3 else '#352a36',rng.uniform(.07,.2))
        if name=='grass':p=[(-r,0),(-r//2,1),(-r//2,-r//2),(0,0),(r//2,-r),(r//2,-1),(r,1)]
        elif name=='dune':p=[(-r*2,3),(-r,1),(0,-1),(r,-1),(r*2,0)]
        elif name in ('obsidian','shale','stone'):p=[(-r,r//2),(-r//2,-r//2),(r//2,-r),(r,-1),(r//3,r//2)]
        else:p=[(-r*2,0),(-r//2,-2),(r//2,1),(r,r//2),(r*2,0)]
        for dx in (-s,0,s):
            for dy in (-s,0,s):
                pts=[(x+a+dx,y+b+dy)for a,b in p]
                if name in ('obsidian','shale','stone'):dr.polygon(pts,fill=shade)
                else:dr.line(pts,fill=shade,width=2)
    im=im.resize((64,64),Image.Resampling.LANCZOS)
    arr=np.array(im,dtype=float);arr+=np.array(base)-arr.mean(axis=(0,1));arr=np.clip(arr,0,255).astype('uint8')
    arr[-1]=arr[0];arr[:,-1]=arr[:,0]
    return Image.fromarray(arr)
