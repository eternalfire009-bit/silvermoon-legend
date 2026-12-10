"""Seven continuous ground materials. Distinct deposits share a periodic boundary per ring."""
from math import sin,cos,pi,tau
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from ground_paint_h import field,wave,X,Y,SIZE,TARGET

TARGET={**TARGET,6:(179,189,112),7:(142,194,102)}
LOCATIONS=[
    [(95,120),(232,87),(395,178),(166,294),(329,346),(102,411)],
    [(157,74),(358,84),(85,248),(291,227),(417,360),(219,419)],
    [(86,76),(283,126),(433,219),(175,238),(92,379),(323,414)],
    [(122,174),(228,81),(393,126),(295,274),(159,398),(423,409)]]

def illustrated_bed(ring,variant):
    rng=np.random.default_rng(ring*332+variant*139);hue=TARGET[ring]
    if ring<=5:return field(ring,variant)
    broad=wave(rng,X,Y,[(3,7),(6,5),(14,3),(44,2)])
    if ring==6:
        warp=wave(rng,X,Y,[(2,1.4),(4,.9)])
        dune=np.sin(tau*(X*3+Y*12)/512+warp)
        relief=6*np.maximum(0,dune)**4-3*np.maximum(0,-dune)**8
        v=broad+relief
    else:
        v=broad+wave(rng,X,Y,[(21,2),(45,3),(78,2)])
    arr=np.array(hue)[None,None]+v[:,:,None]*[1.01,1.0,.78]
    im=Image.fromarray(np.clip(arr,0,255).astype('u1'));d=ImageDraw.Draw(im)
    for i in range(1400 if ring==7 else 660):
        x,y=rng.integers(0,512,2);w=rng.integers(2,8);v=rng.integers(-11,10)
        color=tuple(int(c+v) for c in hue)
        if ring==7:d.line((x,y,x+w*.43,y-w),fill=color,width=1)
        else:d.line((x,y,x+w,y-1),fill=color,width=1)
    return np.asarray(im).astype('f4')

def landmarks(image,ring,variant):
    target=np.array(TARGET[ring]);scale=2
    canvas=Image.new('RGBA',(SIZE*scale,SIZE*scale))
    draw=ImageDraw.Draw(canvas)
    def pigment(v,shift=(0,0,0)):
        return tuple(np.clip(target+v+shift,0,255).astype(int))+(255,)
    def draw_at(centre,a):
        x,y=centre;c,s=cos(a),sin(a)
        def mark(poly,col,width=0):
            pts=[((x+c*u-s*v)*scale,(y+s*u+c*v)*scale) for u,v in poly]
            if width:draw.line(pts,fill=col,width=round(width*scale),joint='curve')
            else:draw.polygon(pts,fill=col)
        return mark
    for i,place in enumerate(LOCATIONS[variant-1]):
        rng=np.random.default_rng(428*ring+961*variant+i*53);a=rng.uniform(-.7,.7)+(i%2)*.45
        x,y=place
        def around(spread):
            return (x+rng.uniform(-spread,spread),y+rng.uniform(-spread*.7,spread*.7))
        if ring==7:
            # Directional grass blades and low five-petal wildflowers on the sunny side.
            for j in range(14+4*(i%2)):
                q=around(25);m=draw_at(q,a+rng.uniform(-.5,.5))
                for k in (-1,0,1):
                    h=rng.uniform(6,15);u=k*3
                    m([(u,2),(u-2,-2),(u+k*5-2,-h),(u+k*4,-h+2),(u+2,1)],pigment(-20,(0,-1,-4)))
                    m([(u,0),(u+k*2-1,-h*.65)],pigment(8,(3,2,-2)),1)
                if (i+variant)%3==0 and j%2==0:
                    for k in range(5):
                        t=k*tau/5;m([(0,-8),(cos(t)*3,-8+sin(t)*3),(cos(t+.6)*2.7,-8+sin(t+.6)*2.7)],pigment(30,(33,4,0)))
                    m([(0,-7),(1,-9),(-1,-9)],pigment(-7,(25,3,-17)))
            if (i+variant)%3==1:
                for j in range(6):
                    m=draw_at(around(22),a);w=rng.uniform(3,8)
                    m([(-w,0),(-w*.5,-4),(w*.6,-3),(w,1),(0,3)],pigment(-11,(-1,-7,7)))
        elif ring==6:
            m=draw_at(place,a)
            for j in range(4+(variant%3)):
                h=j*5.3
                m([(-39,h),(-24,h-3),(-4,h-4),(14,h-2),(31,h+1)],pigment(-13,(2,0,-3)),2.1)
                m([(-32,h+2),(-15,h-1),(1,h-2),(17,h)],pigment(13,(3,1,-3)),1.7)
            if (i+variant)%2==0:
                for j in range(6):
                    for k in (-1,1):
                        xx=-27+j*9;yy=26+3*sin(j*.7)
                        m([(xx,yy+k*4),(xx+3,yy+k*7),(xx+4,yy+k*6)],pigment(-23,(6,-4,-7)),1.5)
        elif ring==5:
            m=draw_at(place,a)
            if (i+variant)%2:
                for j in range(5):
                    xx=-20+j*8;h=9+6*sin(j*pi/4)
                    m([(xx-2,8),(xx-4,2),(xx-3,-h*.6),(xx,-h),(xx+4,-h-2),(xx+2,-h+1),(xx,-3),(xx+2,7)],pigment(19,(5,2,-4)))
                    m([(xx+2,-h-1),(xx,-h*.5),(xx,3)],pigment(-5,(6,2,-6)),1)
                m([(-28,8),(-12,6),(4,7),(19,6),(28,9)],pigment(11,(6,3,-5)),3)
            else:
                m([(-36,-7),(-17,-1),(-9,-4),(-3,4),(11,6),(17,13),(32,17)],pigment(-23),2.5)
                m([(-3,4),(1,-7),(14,-13),(15,-22)],pigment(-19),2)
        elif ring==4:
            m=draw_at(place,a);n=3+variant%2
            for j in range(n):
                o=j*6;end=37-j*7
                m([(-36+j*4,o+2),(-19,o-1),(0,o-4),(20,o-2),(end,o-4),(12,o+3),(-9,o+3),(-21,o+6)],pigment(-15,(4,0,-5)))
                m([(-30,o+2),(-17,o),(0,o-3),(15,o-2)],pigment(15,(6,-1,-6)),2)
        elif ring==3:
            for j in range(3+i%3):
                pos=(x+(j%3-1)*21,y+(j//3)*16);m=draw_at(pos,a*.27);w=10+rng.uniform(-2,3)
                m([(-w,-8),(w-3,-9),(w,-6),(w-2,7),(-w+3,8),(-w,5)],pigment(-17,(3,2,-3)))
                m([(-w+1,-6),(w-4,-7),(w-2,-5),(w-3,5),(-w+3,6)],pigment(5,(4,2,-3)))
                m([(-w+1,3),(-w+2,-5),(w-5,-6)],pigment(14,(4,2,-2)),1.5)
                if j==2:m([(-4,-6),(1,-2),(-1,2),(3,6)],pigment(-16),1.4)
        elif ring==2:
            for j in range(4+variant%3):
                m=draw_at(around(20),a+rng.uniform(-.36,.36));w=rng.uniform(7,19)
                m([(-w,1),(-2,-6),(w,-4),(w*.52+2,3),(-1,6)],pigment(-27,(2,-4,4)))
                m([(-w,1),(-2,-6),(w,-4),(0,.5)],pigment(10,(9,-3,17)))
                m([(-w,1),(0,.5),(w,-4)],pigment(29,(9,4,15)),1.7)
        else:
            m=draw_at(place,a*.55)
            # Dressed squares with recessed corners carry worn heraldic floor inlay.
            m([(-24,-21),(19,-21),(24,-16),(24,20),(-17,20),(-24,14)],pigment(-16,(1,-3,4)))
            m([(-21,-18),(17,-18),(20,-14),(20,16),(-15,16),(-20,12)],pigment(3,(0,-3,3)))
            motifs=[[(-12,3),(-6,-8),(0,3),(5,-7),(11,2)], [(-12,6),(0,-9),(12,6),(-12,6)],
                    [(-10,-6),(2,-6),(10,0),(2,7),(-7,7)], [(-11,4),(-3,-6),(4,1),(11,-8)]]
            m(motifs[(i+variant)%4],pigment(21,(12,6,-8)),2.3)
            m([(-17,-14),(-12,-14),(-12,-10)],pigment(16,(9,5,-5)),1.5)
    image=image.convert('RGBA');image.alpha_composite(canvas.resize((SIZE,SIZE),Image.Resampling.LANCZOS));return image.convert('RGB')

def build(aid):
    _,r,v=aid.split('_');ring=int(r[1:]);variant=int(v)
    shared=illustrated_bed(ring,0);unique=illustrated_bed(ring,variant)
    d=np.minimum.reduce((X,Y,511-X,511-Y));f=np.clip((d-8)/22,0,1);f=f*f*(3-2*f);f=f[:,:,None]
    arr=shared+(unique-shared)*f
    arr+=f*(np.array(TARGET[ring])-arr.mean((0,1)))/f.mean()
    arr[0]=arr[-1]=(arr[0]+arr[-1])*.5;arr[:,0]=arr[:,-1]=(arr[:,0]+arr[:,-1])*.5
    im=landmarks(Image.fromarray(np.clip(np.rint(arr),0,255).astype('u1')),ring,variant)
    # Fixed channel steps preserve identical boundary pixels following WebP decoding.
    pixels=np.asarray(im,dtype=np.uint16);im=Image.fromarray(np.minimum(255,((pixels+2)//4)*4).astype('u1'))
    dest=Path(__file__).resolve().parents[2]/'public/proto-h/art/terrain';dest.mkdir(exist_ok=True,parents=True)
    im.save(dest/(aid+'.webp'),lossless=True,method=6,exact=True)
