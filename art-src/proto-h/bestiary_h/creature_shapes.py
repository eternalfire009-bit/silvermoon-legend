"""Creature modelling brush set. Coordinates are (right,up,front) in metres."""
import math
from actor_forms_h import A,G,T,Sculpt,sweep
from mathutils import Vector
from rig_humanoid_h import humanoid
from math import pi,sin,cos
IV=A(9,1);BONE=A(4,2);GOLD=A(4,5);COPPER=A(4,9);DARK=A(0,14)
OAK=A(1,9);IRON=A(8,11);STEEL=A(8,5);SILV=A(8,2)
SKIN=A(3,8);INK=A(7,15);PUR=A(7,8);FIRE=A(5,5);MOSS=A(3,10)

class Clay:
    def __init__(self,facets=1.0): self.m=Sculpt();self.facets=facets
    def oval(self,b,p,r,c,seg=12,lat=5,angle=0):
        x,y,z=p;rx,ry,rz=r;seg=max(5,round(seg*self.facets));lat=max(2,round(lat*self.facets))
        # Point poles avoid the tiny end polygons of truncated UV spheres.
        v=[(x,y-ry,z)]; fs=[]
        for k in range(1,lat+1):
            ph=pi*(k/(lat+1)-.5)
            for i in range(seg):
                t=2*pi*i/seg+angle;v.append((x+rx*cos(ph)*cos(t),y+ry*sin(ph),z+rz*cos(ph)*sin(t)))
        v.append((x,y+ry,z))
        for i in range(seg):
            s=1+i;t=1+(i+1)%seg;fs.append((0,s,t))
            for k in range(lat-1):
                a=s+k*seg; b0=t+k*seg;fs.append((a,a+seg,b0+seg,b0))
            fs.append((s+(lat-1)*seg,len(v)-1,t+(lat-1)*seg))
        self.m.solid(v,fs,b,c)
    def line(self,b,points,c,n=9): sweep(self.m,points,b,c,max(4,round(n*self.facets)))
    def stake(self,b,start,end,r1,r2,c,n=8):
        a=Vector(start);v=Vector(end)-a
        self.line(b,[(*a,r1),(*(a+v*.22),r1*1.05),(*(a+v*.76),r1*.28+r2*.72),(*end,r2)],c,n)
    def cross(self,b,levels,c,n=10):
        self.m.rings(levels,b,c,n,pi/n)
    def plate(self,b,outline,z,depth,c,ridge=.025):
        self.m.plaque(outline,z,depth,b,c,ridge)
    def eye(self,b,x,y,z,w,h,iris,angry=False):
        self.oval(b,(x,y,z),(w,h,w*.42),DARK,10,3)
        self.oval(b,(x,y,z+w*.28),(w*.69,h*.72,w*.30),iris,10,3)
        if angry:
            s=1 if x>0 else -1
            self.line(b,[(x-s*w*.91,y+h*.20,z+w*.38,h*.36),(x+s*w*.72,y+h*.83,z+w*.21,h*.35)],INK,7)
    def shield(self,b,x,y,z,w,h,c,trim):
        outline=[(x-w*.78,y+h),(x+w*.78,y+h),(x+w,y+h*.80),(x+w*.91,y-h*.60),(x,y-h),(x-w*.91,y-h*.60),(x-w,y+h*.8)]
        self.plate(b,outline,z,.10,trim,.04)
        self.plate(b,[(x+(a-x)*.84,y+(e-y)*.85) for a,e in outline],z+.037,.035,c,.046)
    def ring(self,b,center,rx,ry,thick,c,n=18):
        x,y,z=center
        pts=[(x+rx*cos(2*pi*i/n),y+ry*sin(2*pi*i/n),z,thick) for i in range(n+1)]
        self.line(b,pts,c,6)
    def switch(self,node):self.m.group=node
    def elite(self,b,x,y,z,w,h,c):
        self.switch('Elite_Add')
        for s in (-1,1):
            self.line(b,[(x+s*w,y,z,.082),(x+s*(w+.08),y+h*.43,z-.04,.12),(x+s*(w+.18),y+h*.79,z-.09,.085),(x+s*(w+.11),y+h,z-.10,.008)],c,8)
        self.switch('Body')

def resize(m,bones,height):
    ys=[v[1] for chunks in m.parts.values() for vs,fs,n,c in chunks for v in vs]
    scale=height/(max(ys)-min(ys));base=min(ys)
    def shift(p):return (p[0]*scale,(p[1]-base)*scale,p[2]*scale)
    for name,parts in m.parts.items():
        for i,(vs,fs,j,c) in enumerate(parts):parts[i]=([shift(p) for p in vs],fs,j,c)
    return [(n,parent,shift(p) if parent or n!='Root' else (0,0,0)) for n,parent,p in bones]

def addj(b,n,par,p):b.append((n,par,p));return n
def limb(C,bones,side,front,x,hip,knee,foot,size,skin,trim,claws=0):
    names=('UpperArm','LowerArm','Hand') if front else ('UpperLeg','LowerLeg','Foot')
    joints=[n+'.'+side for n in names]
    a,k,f=hip,knee,foot;s=size
    for j,parent,p in zip(joints,['Chest' if front else 'Hips']+joints[:2],[a,k,f]):addj(bones,j,parent,p)
    C.line(joints[0],[(*a,.17*s),(*(Vector(a).lerp(Vector(k),.38)),.206*s),(*k,.125*s)],skin,12)
    C.line(joints[1],[(*k,.13*s),(*(Vector(k).lerp(Vector(f),.38)),.145*s),(*f,.098*s)],trim,11)
    C.oval(joints[2],(f[0],.115*s,f[2]+.060*s),(.15*s,.115*s,.22*s),skin,12,4)
    for n in range(claws):
        off=(n-(claws-1)/2)*.070*s
        C.stake(joints[2],(f[0]+off,.087*s,f[2]+.145*s),(f[0]+off,.04*s,f[2]+.288*s),.038*s,.006*s,BONE,6)
    return joints

def biped_bones(h=1.0):
    return humanoid(h)
