"""Tintable, antialiased masks. Each texture has a different intended blend and footprint."""
import math
import random
import numpy as np
from PIL import Image, ImageDraw,ImageFilter

SIZE={'soft':(64,64),'ring':(128,128),'slash':(256,128),'scorch':(128,128),
      'spark':(64,64),'pillar':(64,256),'shadow':(128,128),'lvup':(256,256)}
def smooth(a):return np.minimum(1,np.maximum(0,a))
def texture(effect):
    w,h=SIZE[effect];S=3
    y,x=np.mgrid[0:h*S,0:w*S]
    x=(x+.5)/(w*S)*2-1;y=(y+.5)/(h*S)*2-1
    r=np.hypot(x,y);a=np.arctan2(y,x)
    ink=Image.new('L',(w*S,h*S));d=ImageDraw.Draw(ink)
    def xy(p):return [((xx+1)*w*S/2,(yy+1)*h*S/2) for xx,yy in p]
    def line(p,col,width):d.line(xy(p),fill=col,width=max(1,int(width*S)),joint='curve')
    def polygon(p,col):d.polygon(xy(p),fill=col)
    def star(xx,yy,rx,ry,alpha):
        polygon([(xx,yy-ry),(xx+rx*.15,yy-ry*.14),(xx+rx,yy),(xx+rx*.15,yy+ry*.14),
                 (xx,yy+ry),(xx-rx*.15,yy+ry*.14),(xx-rx,yy),(xx-rx*.15,yy-ry*.14)],alpha)
    if effect=='soft':
        v=.96*np.exp(-6*r*r)*(smooth((.96-r)/.23)**2)
    elif effect=='ring':
        v=np.exp(-((r-.735)/.035)**2)*(.73+.21*np.sin(3*a+.2))+.19*np.exp(-((r-.74)/.096)**2)
        v+=.21*np.exp(-((r-.627)/.014)**2)*smooth(.5+.7*np.cos(2*a-.6))
    elif effect=='shadow':
        radius=np.hypot(x/.92,y/.80)
        v=.66*smooth(1-radius**1.9)**1.65+.11*np.exp(-6.2*radius**2)*smooth((1-radius)/.18)
    elif effect=='pillar':
        v=np.exp(-((x-.028*np.sin(2*y))/.182)**2)*(.79-.30*(1-y))
        v+=.17*np.exp(-(x/.46)**2)+.18*np.exp(-((x+.23-.019*y)/.067)**2)+.14*np.exp(-((x-.26)/.049)**2)
        v+=.48*np.exp(-((x/.51)**2+((y-.80)/.13)**2))
        v*=smooth((1-abs(y))/.20)**.65*smooth((.94-abs(x))/.26)
    elif effect=='slash':
        # Separate tip, thick striking edge and near-parallel speed filaments.
        th=np.linspace(-2.62,.04,90);px=.02+.90*np.cos(th);py=.45+1.14*np.sin(th)
        for j in range(4):
            left=[];right=[]
            for i,(xx,yy) in enumerate(zip(px,py)):
                t=i/(len(px)-1);width=(.020+j*.024)*math.sin(t*math.pi)**.80
                left.append((xx,yy+.13*j+width));right.append((xx,yy+.13*j-width))
            polygon(left+right[::-1],int(250-j*47))
        for xx,yy in [(.61,-.43),(.41,-.68),(.09,-.81)]:star(xx,yy,.032,.053,165)
        v=np.asarray(ink,dtype=float)/255;v+=.18*np.asarray(ink.filter(ImageFilter.GaussianBlur(S*2.6)))/255
    elif effect=='spark':
        for i,(l,wid) in enumerate([(.91,.061),(.41,.063),(.72,.042),(.33,.052),(.61,.047),(.79,.043),(.35,.04),(.65,.045)]):
            aa=i*math.pi/4+.23;ux,uy=math.cos(aa),math.sin(aa);vx,vy=-uy,ux
            polygon([(ux*.05+vx*wid,uy*.05+vy*wid),(ux*l,uy*l),(ux*.09-vx*wid,uy*.09-vy*wid),(0,0)],220 if i%2 else 252)
        v=np.asarray(ink,dtype=float)/255+.79*np.exp(-39*r*r);v+=.16*np.exp(-11*r*r)
    elif effect=='scorch':
        rng=random.Random(449)
        v=.63*np.exp(-7*r*r)*(.82+.16*np.sin(a*5+2.7*r)+.1*np.cos(a*11-1.8*r))
        for i in range(11):
            aa=2*math.pi*i/11+rng.uniform(-.13,.13);length=rng.uniform(.50,.87)
            pts=[(.09*math.cos(aa),.09*math.sin(aa))]
            for f in [.29,.43,.62,.82,1]:
                q=aa+rng.uniform(-.12,.12);pt=(length*f*math.cos(q),length*f*math.sin(q));pts.append(pt)
            for k in range(1,len(pts)):line(pts[k-1:k+1],235-26*k,3.4-k*.41)
            j=2;q=aa+.58;line([pts[j],(pts[j][0]+.18*math.cos(q),pts[j][1]+.18*math.sin(q))],132,1.0)
        for i in range(43):
            aa=rng.uniform(-math.pi,math.pi);rr=rng.uniform(.31,.87);xx=rr*math.cos(aa);yy=rr*math.sin(aa);l=rng.uniform(.008,.027)
            polygon([(xx-l,yy),(xx,yy-l*.50),(xx+l,yy+.008),(xx+.002,yy+l*.77)],rng.randint(37,108))
        v+=np.asarray(ink,dtype=float)/255*.76
    else:
        ring=np.exp(-((r-.66)/.017)**2)+.54*np.exp(-((r-.74)/.012)**2)
        v=ring*(.64+.27*np.sin(a*3))+.17*np.exp(-((r-.68)/.063)**2)
        for i in range(8):
            theta=2*math.pi*i/8+.12;c=math.cos(theta);s=math.sin(theta);vv=(-s,c)
            polygon([(c*.62,s*.62),(c*.695+vv[0]*.039,s*.695+vv[1]*.039),
                     (c*.80,s*.80),(c*.695-vv[0]*.039,s*.695-vv[1]*.039)],231)
        for xx,yy,k in [(.17,-.54,.05),(-.44,-.24,.065),(.49,.21,.035),(-.18,.54,.032),(.33,.43,.021)]:
            star(xx,yy,k,k*1.5,212)
        v+=np.asarray(ink,dtype=float)/255
    alpha=Image.fromarray((np.clip(v,0,1)*255).astype('uint8')).resize((w,h),Image.Resampling.LANCZOS)
    image=Image.new('RGBA',(w,h),(255,255,255,0));image.putalpha(alpha);return image
