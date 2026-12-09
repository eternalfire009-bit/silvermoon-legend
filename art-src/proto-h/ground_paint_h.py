"""Toroidal ground painting. Recreate individual tiles with Pillow and NumPy.

Each ring has its own bed material, fracture pattern and small pieces of scenery.
All variants share a narrow painted border from the same periodic field, including
marks that cross it. This keeps mixed tile corners continuous.
"""
from math import cos, sin, pi, tau
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
ART=Path(__file__).resolve().parents[2]/'public/proto-h/art/terrain'
SIZE=512
TARGET={1:(107,87,122),2:(128,117,133),3:(219,184,128),4:(199,143,107),5:(158,148,128)}
Y,X=np.mgrid[0:SIZE,0:SIZE].astype(np.float32)
TAU=np.pi*2


def wave(rng,X,Y,scales):
    out=np.zeros_like(X)
    for k,amplitude in scales:
        for j in range(3):
            x=int(rng.integers(-k,k+1)); y=int(rng.integers(-k,k+1))
            if x==0 and y==0:x+=1
            out+=amplitude/3*np.sin(TAU*(x*X+y*Y)/SIZE+rng.random()*TAU)
    return out


def fractures(rng,cells,tilt=.0,squeeze=1):
    # Wrapped Delaunay dual, with a different tone per stone face and distance to its edge.
    xx=(X+tilt*SIZE/TAU*np.sin(TAU*Y/SIZE))/SIZE*cells
    yy=Y/SIZE*cells
    ox=xx.astype(np.int32);oy=yy.astype(np.int32)
    seeds=rng.uniform(.10,.90,(cells,cells,2))
    hues=rng.uniform(-1,1,(cells,cells))
    first=np.full_like(X,1e4);second=first.copy();tone=np.zeros_like(X)
    for i in (-1,0,1):
        for j in (-1,0,1):
            a,b=ox+i,oy+j
            delta=seeds[a%cells,b%cells]
            d=(a+delta[:,:,0]-xx)**2+squeeze*(b+delta[:,:,1]-yy)**2
            better=d<first
            tone=np.where(better,hues[a%cells,b%cells],tone)
            second=np.where(better,first,np.minimum(second,d));first=np.minimum(first,d)
    return tone,(np.sqrt(second)-np.sqrt(first))*SIZE/cells


def rotate(pts,ang,center,sx,sy):
    c,s=cos(ang),sin(ang);x,y=center
    return [(x+u*sx*c-v*sy*s,y+u*sx*s+v*sy*c) for u,v in pts]


def motifs(image,ring,seed):
    rng=np.random.default_rng(seed)
    target=TARGET[ring]
    def shade(value,accent=(0,0,0)):
        return tuple(int(np.clip(c+value+a,0,255)) for c,a in zip(target,accent))
    draw=ImageDraw.Draw(image)
    def mark(points,center,ang,sx,sy,color,width=0):
        pts=rotate(points,ang,center,sx,sy)
        # Replicate across the edge on the torus.
        x0,y0=center
        dxs=[0]+([SIZE] if x0<55 else [-SIZE] if x0>SIZE-55 else [])
        dys=[0]+([SIZE] if y0<55 else [-SIZE] if y0>SIZE-55 else [])
        for dx in dxs:
            for dy in dys:
                v=[(round(x+dx),round(y+dy)) for x,y in pts]
                if width:draw.line(v,fill=color,width=width,joint='curve')
                else:draw.polygon(v,fill=color)
    # Irregular groups leave open ground for the hero and troops.
    for _ in range({1:46,2:68,3:47,4:62,5:69}[ring]):
        center=rng.uniform(0,SIZE,2);a=rng.random()*tau;k=rng.uniform(.64,1.28)
        kind=int(rng.integers(0,10))
        if ring==5 and kind<2:
            # Weathered ribs and split bone shards embedded in dusty clay.
            mark([(-9,-1),(-5,-2),(4,-1),(8,-4),(10,-2),(7,1),(1,1),(-5,2),(-8,4),(-11,2)],center,a,k,k,shade(16,(4,2,-2)))
            mark([(-7,1),(-3,-.3),(4,.0)],center,a,k,k,shade(26,(3,2,0)),1)
        elif ring==5 and kind<5:
            for j in range(3):
                mark([(-1,1),(2,-6-j),(1,0),(5,-3),(2,2)],center,a+j*.73,k,k,shade(-13,(0,1,-4)))
        elif ring==4 and kind<5:
            # Eroded sandstone edges form small bands sloping in several directions.
            length=rng.uniform(14,30)
            for j in range(2+kind%2):
                pts=[(-length,.6+j*4),(-length*.43,-2+j*4),(2,.4+j*4),(length*.50,-1.6+j*3.3),(length,1+j*2)]
                mark(pts,center,a,k,k,shade(10-j*4,(4,-1,-4)),2 if j==0 else 1)
        elif ring==3 and kind<4:
            # Exposed pieces of a former pavement: bevelled sandstone/tessera.
            pat=[(-12,-6),(8,-6),(11,-4),(10,5),(-7,7),(-13,3)]
            mark(pat,center,a,k,k,shade(-7,(3,2,-1)))
            mark([(-11,-4),(7,-5),(10,-3)],center,a,k,k,shade(12,(2,2,0)),2)
            mark([(-2,-5),(-3,-1),(0,2),(-2,6)],center,a,k,k,shade(-12),1)
        elif ring==2 and kind<7:
            # Long thin vitreous splinters with a single cold bevel.
            mark([(-10,0),(3,-3),(11,-1),(2,3),(-5,2)],center,a,k,k,shade(-16,(1,-2,4)))
            mark([(-9,0),(3,-2),(8,-1),(1,0)],center,a,k,k,shade(10,(1,-3,8)))
        elif ring==1 and kind<5:
            # Tiny coloured inlay stones and worn amethyst rhombs, never a stamped glyph.
            mark([(-8,0),(-1,-4),(8,0),(0,4)],center,a,k,k,shade(-14,(3,-2,4)))
            mark([(-7,0),(-1,-3),(5,0),(-1,1)],center,a,k,k,shade(16,(5,0,7)))
            if kind==1:mark([(-10,-6),(-1,-8),(9,-3)],center,a,k,k,shade(10,(5,4,-5)),1)
        else:
            for i in range(2+kind%3):
                v=center+rng.uniform(-12,12,2)
                r=rng.uniform(1,3.5)*k
                mark([(-r,-r*.2),(-r*.4,-r*.7),(r*.65,-r*.51),(r,.2),(0,r*.72)],v,a,k,k,shade(rng.integers(-14,9)))
    # The three middle rings use different geological strata. Keep large marks
    # local to deposits so the troop silhouettes still read against quiet ground.
    for n in range({1:9,2:17,3:11,4:16,5:15}[ring]):
        center=rng.uniform(0,SIZE,2);a=rng.uniform(0,tau);k=rng.uniform(.75,1.25)
        if ring==1:
            # Gold-metal lozenges set into faint violet marble, beveled at one end.
            for offset in (-15,0,15):
                q=np.array(rotate([(offset,0)],a,center,1,1)[0])
                mark([(-7,0),(0,-4),(7,0),(0,4)],q,a,k,k,shade(-12,(6,-1,3)))
                mark([(-5,0),(0,-2.7),(5,0),(0,2.7)],q,a,k,k,shade(12,(12,4,-9)))
            mark([(-23,-4),(-12,-9),(0,-12),(13,-9),(23,-4)],center,a,k,k,shade(8,(7,4,-8)),2)
        elif ring==2:
            for j in range(3):
                tip=rng.uniform(7,17);q=center+rng.uniform(-10,10,2);angle=a+rng.uniform(-.4,.4)
                mark([(-tip,2),(-2,-4),(tip,-2),(4,4)],q,angle,k,k,shade(-22,(1,-1,6)))
                mark([(-tip,2),(-2,-4),(tip,-2),(0,.6)],q,angle,k,k,shade(9,(6,0,14)))
                mark([(-tip,2),(0,.6),(tip,-2)],q,angle,k,k,shade(17,(5,1,9)),1)
        elif ring==3:
            # Corners of hand-cut blocks exposed among smaller tessera.
            for dx,dy in [(-11,0),(11,0),(0,15)]:
                q=np.array(rotate([(dx,dy)],a,center,k,k)[0])
                mark([(-9,-5),(7,-5),(10,-2),(9,5),(-8,5),(-10,2)],q,a,k,k,shade(-8,(2,1,-1)))
                mark([(-10,2),(-9,-4),(7,-4)],q,a,k,k,shade(11,(3,1,-3)),2)
                mark([(7,-4),(10,-2),(9,5),(-8,5)],q,a,k,k,shade(-17,(3,-1,-2)),1)
        elif ring==4:
            # Narrow dark shale lips with a terracotta seam immediately above.
            pat=[(-22,2),(-11,-3),(7,-4),(20,-2),(8,0),(-5,0),(-14,4)]
            mark(pat,center,a,k,k,shade(-14,(3,-1,-3)))
            mark([(-20,2),(-9,-2),(6,-3),(17,-1)],center,a,k,k,shade(15,(3,-1,-5)),2)
            mark([(-12,6),(-1,3),(9,3)],center,a,k,k,shade(7),2)
        else:
            # Flat desiccated blades and split twigs, with no cast shadow.
            for j in range(4):
                h=rng.uniform(7,17);xoff=rng.uniform(-10,10)
                mark([(xoff,5),(xoff-2,0),(xoff-5,-h),(xoff,-4),(xoff+2,4)],center,a+j*.41,k,k,shade(-14,(5,1,-5)))
                mark([(xoff,3),(xoff-1,-3),(xoff-4,-h+2)],center,a+j*.41,k,k,shade(14,(5,3,-4)),1)
    return image


def field(ring,variant):
    seed=ring*1997+variant*137
    rng=np.random.default_rng(seed)
    broad=wave(rng,X,Y,[(2,10),(4,9),(8,5),(19,3),(56,2)])
    mottle=wave(rng,X,Y,[(35,2),(62,2),(120,1.5)])
    tone,edge=fractures(rng,{1:7,2:9,3:8,4:11,5:12}[ring],tilt=.32 if ring==4 else .16,squeeze=1.7 if ring==2 else 1)
    if ring==5:
        faded=np.clip((broad+8)/15,.18,1)
        bed=4*tone+broad*.84-13*np.exp(-edge*.74)*faded+2.9*np.exp(-((edge-2)/1.3)**2)*faded
    elif ring==4:
        warp=wave(rng,X,Y,[(2,3.6),(4,2.1)])
        ridge=np.cos(TAU*(2*X+6*Y)/SIZE+warp)
        bed=broad+7*np.clip((ridge-.37)*1.5,0,1)**2-3*np.clip((ridge-.87)*8,0,1)+2*tone
    elif ring==3:
        # Warped flagstone courses, mostly buried beneath ochre sand.
        warp=wave(rng,X,Y,[(3,1.8),(7,1.6)])
        fade=np.clip((broad+3)/15,.12,.92)
        bed=.64*broad+6*tone-15*np.exp(-edge*.43)*fade+6*np.exp(-((edge-2.6)/1.6)**2)*fade+warp
    elif ring==2:
        bed=broad*.55+tone*10-17*np.exp(-edge*.73)+7*np.exp(-((edge-1.9)/.98)**2)
    else:
        # Broad violet tessellated slabs with occasional pale mineral veining.
        bright=np.maximum(.12,np.clip((broad+8)/17,0,1))
        bed=broad*.61+7*tone-15*np.exp(-edge*.65)+12*np.exp(-((edge-1.9)/1.05)**2)*bright
    variation=bed*1.12+mottle*.83
    rgb=np.array(TARGET[ring])[None,None,:]+variation[:,:,None]+broad[:,:,None]*np.array([.10,-.03,.03 if ring in (1,2) else -.14])[None,None,:]
    image=motifs(Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)),ring,seed+73)
    return np.asarray(image).astype(np.float32)


def ground(ring,variant):
    shared=field(ring,0);art=field(ring,variant)
    d=np.minimum.reduce([X,Y,SIZE-1-X,SIZE-1-Y])
    u=np.clip((d-9)/46,0,1);u=u*u*(3-2*u)
    arr=shared+(art-shared)*u[:,:,None]
    # A constant correction only in the interior keeps every variant's edge identical.
    arr+=u[:,:,None]*(np.array(TARGET[ring])-arr.mean(axis=(0,1)))/u.mean()
    arr[:,0,:]=arr[:,-1,:]=(arr[:,0,:]+arr[:,-1,:])*.5
    arr[0,:,:]=arr[-1,:,:]=(arr[0,:,:]+arr[-1,:,:])*.5
    return Image.fromarray(np.clip(np.rint(arr),0,255).astype(np.uint8))


def build(aid):
    ART.mkdir(parents=True,exist_ok=True)
    if aid=='tile_owner_overlay':
        y,x=np.mgrid[0:256,0:256]
        dist=np.minimum.reduce((x,y,255-x,255-y))
        a=np.clip(77*(1-np.clip(dist/16,0,1))**2+11*np.exp(-((dist-5)/2.6)**2),0,100)
        a+=((x+y)%33<2)*9
        rgba=np.full((256,256,4),255,np.uint8);rgba[:,:,3]=np.rint(a).astype(np.uint8)
        im=Image.fromarray(rgba)
        im.save(ART/(aid+'.webp'),lossless=True,method=6)
    else:
        _,r,v=aid.split('_')
        im=ground(int(r[1:]),int(v))
        im.save(ART/(aid+'.webp'),quality=89,method=6)
