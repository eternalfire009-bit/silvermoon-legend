"""Woven heraldry for Silvermoon. The field fills the flag UV; no text or holes."""
import math
import numpy as np
from PIL import Image,ImageDraw,ImageFilter

COLORS={
 'def': ('203f67','326586','c8dfe0','ecdc97'),
 'b_pass': ('293c54','46657b','d6e4e2','b0b7ae'),
 'b_flame': ('541f2a','8d3632','ee9f47','ffd786'),
 'vip10': ('30244f','664474','d0a359','ffdc89'),
 'b_shield': ('193e47','3c665f','b6d2c1','e2c683'),
 'b_winter': ('254b70','4b7995','ccecf4','fff3c5'),
 'b_spring': ('6b1d23','ae3d32','efc568','ffdf8a'),
 'b_hallow': ('352441','523957','e1864b','ffcd79'),
 'b_moon': ('223146','3e536d','cdd9e5','edf0df')}
S=3
def rgb(h):return tuple(bytes.fromhex(h))
def curve(seq,steps=12):
    out=[seq[0]];p=np.array(seq[0],float)
    for c1,c2,e in seq[1:]:
        a=np.array(c1);b=np.array(c2);q=np.array(e)
        for t in np.arange(1,steps+1)/steps:
            out.append(tuple((1-t)**3*p+3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3*q))
        p=q
    return out
def reflected(points):return [(-x,y) for x,y in points]
def crescent(radius,dx,dy=0):
    mask=Image.new('L',(256*S,160*S))
    d=ImageDraw.Draw(mask);x=128;y=80
    d.ellipse(((x-radius)*S,(y-radius)*S,(x+radius)*S,(y+radius)*S),fill=255)
    r=radius*.87
    d.ellipse(((x+dx-r)*S,(y+dy-r)*S,(x+dx+r)*S,(y+dy+r)*S),fill=0)
    return mask
def flag(kind):
    dark,field,metal,light=map(rgb,COLORS[kind])
    Y,X=np.mgrid[0:160*S,0:256*S]/S
    # Twill weave and woven edge, subtle enough for a 1.1-metre flag on a phone.
    level=.66+.16*np.cos((X-23)*.054)+.065*np.cos(X*.117+Y*.009)+.017*np.cos((X-Y)*3.14)
    level+=.04*np.sin(Y*3.14)+.07*(1-abs(Y-80)/80)
    values=np.clip(np.array(dark)+(np.array(field)-dark)*level[...,None],0,255).astype('uint8')
    im=Image.fromarray(values);d=ImageDraw.Draw(im)
    def xy(ps):return [(round((128+x)*S),round((80+y)*S)) for x,y in ps]
    def poly(ps,c):d.polygon(xy(ps), fill=c)
    def line(ps,c,w):d.line(xy(ps),fill=c,width=max(1,round(w*S)),joint='curve')
    def dot(x,y,r,c):d.ellipse(((128+x-r)*S,(80+y-r)*S,(128+x+r)*S,(80+y+r)*S),fill=c)
    def star(x,y,r,c,p=4):
        poly([(x+math.sin(i*math.pi/p)*(r if i%2==0 else r*.29),
               y-math.cos(i*math.pi/p)*(r if i%2==0 else r*.29)) for i in range(2*p)],c)
    def metal_shape(points):
        poly([(x+1,y+2) for x,y in points],dark)
        poly(points,metal)
        line(points[:max(2,len(points)//3)],light,.9)
    # Split field and inner stitched selvedge.
    for s in [-1,1]:
        poly([(s*124,-74),(s*85,-74),(s*110,-34),(s*110,34),(s*85,74),(s*124,74)],dark)
        for k in range(2):
            xx=71+10*k
            line([(s*xx,-66),(s*(xx+18),-33),(s*(xx+18),33),(s*xx,66)],metal,1.5-k*.5)
        for k in range(3):
            star(s*(103+3*(k%2)),-24+24*k,3 if k!=1 else 5,metal)
    for y in [-69,69]:
        line([(-120,y),(120,y)],metal,1.8)
        for x in range(-119,121,8):line([(x,y+(4 if y>0 else -4)),(x+4,y+(4 if y>0 else -4))],metal,.6)
    if kind in ('def','b_moon'):
        mask=crescent(36 if kind=='def' else 43,16 if kind=='def' else 18,-9)
        im.paste(metal,(0,0),mask);d=ImageDraw.Draw(im)
        star(15,-11,12,light);star(31,6,5,light)
        if kind=='b_moon':
            for s in [-1,1]:
                pts=curve([(s*52,10),((s*42,30),(s*26,44),(s*3,47))])
                line(pts,light,1.7);star(s*48,20,3.5,light)
        else:metal_shape([(-11,15),(0,6),(11,15),(0,39)])
    elif kind=='b_pass':
        for sg in [-1,1]:
            for i in range(4):
                root=(7+2*i,15+i*4)
                points=curve([root,((19+i,12+i*3),(33+i*3,-8+i*5),(49-i*4,-26+i*8)),
                             ((46-i*3,-11+i*7),(33,8+i*4),(19+i,18+i*5)),
                             ((14,24+i*2),(9,24+i*2),root)])
                metal_shape(points if sg>0 else reflected(points))
        metal_shape([(0,-35),(8,-10),(2,-12),(2,33),(0,40),(-2,33),(-2,-12),(-8,-10)])
    elif kind=='b_flame':
        shape=curve([(-24,17),((-37,-4),(-7,-21),(-11,-38)),((-5,-35),(0,-29),(1,-18)),
            ((9,-30),(10,-43),(7,-50)),((31,-34),(30,-17),(24,-8)),
            ((31,-14),(36,-19),(36,-21)),((44,-3),(35,20),(17,31)),((3,41),(-11,37),(-24,17))])
        metal_shape(shape)
        poly(curve([(-8,21),((-12,8),(0,0),(4,-16)),((11,-7),(17,2),(12,13)),
                    ((17,12),(19,8),(20,5)),((23,28),(6,35),(-8,21))]),light)
    elif kind=='vip10':
        metal_shape([(-38,-17),(-21,-6),(-18,-27),(-5,-13),(0,-39),(8,-13),(23,-29),(23,-6),(39,-17),
                     (30,13),(22,20),(-23,20),(-31,12)])
        poly([(-24,9),(24,9),(21,15),(-22,15)],dark);star(0,-4,7,light)
        for sg in [-1,1]:
            for k in range(5):
                xx=16+6*k;y=33-k*4
                metal_shape([(sg*xx,y),(sg*(xx+3),y-9),(sg*(xx+8),y-14),(sg*(xx+8),y-6)])
    elif kind=='b_shield':
        metal_shape([(-37,-30),(0,-22),(37,-30),(33,5),(23,26),(0,43),(-23,26),(-33,5)])
        poly([(-29,-20),(0,-14),(29,-20),(25,5),(18,21),(0,33),(-18,21),(-25,5)],dark)
        metal_shape([(-20,12),(-20,-12),(-14,-12),(-14,-5),(-8,-5),(-8,-12),(-2,-12),(-2,-5),(4,-5),(4,-12),
                    (10,-12),(10,-5),(16,-5),(16,-12),(21,-12),(21,12)])
        poly([(-4,12),(-4,5),(0,1),(4,5),(4,12)],dark)
    elif kind=='b_winter':
        for k in range(6):
            a=k*math.pi/3
            def pt(v,w):return (v*math.sin(a)+w*math.cos(a),v*math.cos(a)-w*math.sin(a))
            line([pt(0,0),pt(39,0)],metal,3.5)
            for v in [19,29]:
                for z in [-1,1]:line([pt(v-4,0),pt(v+5,9*z)],light,2)
            poly([pt(33,0),pt(40,3.5),pt(46,0),pt(40,-3.5)],metal)
        star(0,0,10,light,6)
    elif kind=='b_spring':
        # Lantern with curved ribs, hanging knot and a gold cloud-scroll canopy.
        shape=curve([(-11,-23),((-34,-19),(-36,-5),(-31,9)),((-27,23),(-14,25),(-10,25)),
                     ((1,28),(5,28),(14,24)),((37,17),(37,-7),(29,-17)),
                     ((21,-25),(0,-28),(-11,-23))])
        metal_shape(shape)
        for n in [-16,0,16]:
            pts=curve([(n*.58,-21),((n*1.5,-12),(n*1.58,13),(n*.55,23))]);line(pts,dark,1.8)
        for y in [-27,26]:line([(-14,y),(14,y)],light,3.5)
        line([(0,-29),(0,-39),(10,-45),(20,-41)],metal,2)
        for x in [-5,0,5]:line([(x,30),(x,41-abs(x)*.5)],metal,2)
    else:
        shape=curve([(0,-24),((-13,-33),(-33,-28),(-37,-13)),((-45,9),(-29,31),(-11,32)),
                     ((-2,30),(0,35),(11,32)),((32,34),(45,9),(38,-12)),((34,-27),(15,-31),(0,-24))])
        metal_shape(shape)
        metal_shape([(-6,-26),(-2,-38),(10,-42),(18,-40),(6,-34),(5,-24)])
        for s in [-1,1]:poly([(s*6,-3),(s*24,-11),(s*20,2)],dark)
        poly([(-23,11),(-9,17),(-4,13),(4,19),(11,13),(23,8),(19,18),(6,25),(-7,24),(-18,20)],dark)
    for s in [-1,1]:
        for x in [-49,49]:star(x,s*47,2.3,light)
    return im.resize((256,160),Image.Resampling.LANCZOS)
