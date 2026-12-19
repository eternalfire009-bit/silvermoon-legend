"""Engraved medals, the Silvermoon crest, and gem-market miniatures.
Coordinates of each relief are authored on a 256 square and anti-aliased at export.
"""
from math import sin,cos,pi,tau
from PIL import Image,ImageDraw,ImageOps
from heraldry_h import blend,PALETTES,glyph
from surface_h import place

GOLD=('#fff1be','#d8ad59','#98703d','#514039')
SILVER=('#f7f5df','#c0cecf','#78939f','#45536b')
BRONZE=('#ffe3a4','#c38a57','#8d5843','#503d40')
PURPLE=('#fbe5ff','#bc8ecf','#805995','#4c3b64')
INK='#302c37'


class Relief:
    def __init__(self,size=(256,256),scale=3):
        self.size=size;self.scale=scale
        self.im=Image.new('RGBA',(size[0]*scale,size[1]*scale))
        self.d=ImageDraw.Draw(self.im)
    def ps(self,p):return [(round(x*self.scale),round(y*self.scale)) for x,y in p]
    def poly(self,p,col,edge=None,thick=2):
        poly=self.ps(p);self.d.polygon(poly,fill=col)
        if edge:self.d.line(poly+poly[:1],fill=edge,width=max(1,round(thick*self.scale)),joint='curve')
    def line(self,p,col,w):
        self.d.line(self.ps(p),fill=col,width=max(1,round(w*self.scale)),joint='curve')
    def circle(self,x,y,a,b,fill,stroke=None,w=2):
        bounds=tuple(round(v*self.scale) for v in (x-a,y-b,x+a,y+b))
        self.d.ellipse(bounds,fill=fill,outline=stroke,width=max(1,round(w*self.scale)))
    def glyph(self,name,color,box):
        place(self.im,glyph(name,color),[b*self.scale for b in box])
    def diamond(self,x,y,r,pal,angle=0):
        def rot(u,v):return (x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle))
        top=rot(0,-r);left=rot(-r*.72,-r*.24);right=rot(r*.72,-r*.24);mid=rot(0,-r*.05);bottom=rot(0,r)
        self.poly([top,right,bottom,left],pal[1],pal[3],.8)
        self.poly([top,right,mid,left],pal[0]);self.poly([right,bottom,mid],pal[2])
    def star(self,x,y,r,shade):
        self.poly([(x,y-r),(x+r*.18,y-r*.18),(x+r,y),(x+r*.18,y+r*.18),(x,y+r),(x-r*.18,y+r*.18),(x-r,y),(x-r*.18,y-r*.18)],shade)
    def result(self):return self.im.resize(self.size,Image.Resampling.LANCZOS)


def goblet_shield(b,x,y,s,pal,fill):
    hi,mid,shade,edge=pal
    def points(pts):return [(x+a*s,y+n*s) for a,n in pts]
    b.poly(points([(-37,-36),(0,-46),(37,-36),(34,8),(25,28),(0,46),(-25,28),(-34,8)]),mid,edge,2.6*s)
    b.poly(points([(-31,-31),(0,-39),(31,-31),(28,7),(20,24),(0,38),(-20,24),(-28,7)]),fill,shade,1.5*s)
    b.line(points([(-31,3),(-34,-32),(0,-42),(29,-34)]),hi,2*s)
    b.line(points([(30,-17),(27,9),(17,27),(0,40)]),edge,2*s)


def laurels(b,x,y,r,pal,leafcount=7,spread=0):
    hi,mid,shade,edge=pal
    for s in (-1,1):
        points=[]
        for j in range(leafcount+1):
            t=j/leafcount
            a=pi*(.46-.75*t)
            px=x+s*(r*cos(a)+spread);py=y+r*sin(a)
            points.append((px,py))
            if j==leafcount:continue
            ln=(.20+.03*t)*r
            b.poly([(px,py),(px+s*ln*.86,py-ln*.11),(px+s*ln*.97,py-ln*.95),(px+s*ln*.32,py-ln*.68)],mid,edge,.75)
            b.line([(px+s*ln*.28,py-ln*.36),(px+s*ln*.79,py-ln*.80)],hi,.85)
        b.line(points,shade,r*.035)


def crescent(b,x,y,s,pal):
    hi,mid,shade,edge=pal
    outline=[(.53,-.92),(.10,-.99),(-.28,-.9),(-.62,-.69),(-.89,-.34),(-.97,.03),(-.88,.43),(-.65,.75),(-.32,.94),(.02,1.0),(.34,.93),(.69,.72),(.89,.42),(.61,.56),(.29,.61),(-.02,.54),(-.27,.34),(-.41,.05),(-.41,-.23),(-.26,-.55),(-.02,-.75),(.27,-.86)]
    points=lambda v:[(x+i*s,y+j*s) for i,j in v]
    b.poly(points(outline),mid,edge,1.9)
    b.line(points([(.15,-.94),(-.28,-.84),(-.63,-.6),(-.84,-.26),(-.90,.09),(-.77,.44)]),hi,2.2)
    b.line(points([(-.33,.47),(-.05,.67),(.30,.69),(.60,.62)]),shade,2.6)


def emblem():
    b=Relief()
    laurels(b,128,138,69,BRONZE,8,4)
    goblet_shield(b,128,144,1.50,SILVER,'#383c53')
    b.glyph('sword','silver',(67,27,129,158))
    crescent(b,128,129,64,GOLD)
    for x,y,s in ((170,54,13),(192,86,7),(86,48,6)):b.star(x,y,s,GOLD[0])
    b.diamond(128,206,12,PURPLE)
    return b.result()


def ribbon(b,x,y,pal,depth=62):
    hi,mid,shade,edge=pal
    for side in (-1,1):
        p=[(x+side*9,y),(x+side*47,y-10),(x+side*60,y+depth),(x+side*38,y+depth-9),(x+side*24,y+depth+7)]
        b.poly(p,shade,edge,1.8);b.line([(x+side*30,y+4),(x+side*43,y+depth-9)],mid,3)


def medal(level=1,rank=False):
    b=Relief();x=128;y=124
    if rank:
        pal=[GOLD,SILVER,BRONZE,('#dce1cd','#9bafa5','#758a83','#4c605f')][level-1]
        jewel=['gold','blue','ember','green'][level-1]
        ornament=5-level;gem='crown' if level==1 else 'shield' if level==2 else 'wing' if level==3 else 'flag'
    else:
        jewel=('silver','brown','brown','green','green','blue','blue','red','red','purple','purple')[level]
        grade=PALETTES[jewel];pal=SILVER if level==0 else (GOLD if level>=7 else grade)
        ornament=level;gem='lock' if level==0 else 'diamond' if level<5 else 'shield' if level<9 else 'crown'
    ribbon(b,x,y+25,PALETTES[jewel],50)
    if ornament>=3 or rank:laurels(b,x,y+8,63+min(5,ornament),pal,4+min(4,ornament//2))
    # Multiple levels change the number of facets and silhouette, as well as the enamel.
    tips=8+2*min(4,ornament//2)
    rim=[(x+(65 if j%2 else 74)*cos(j*pi/tips-pi/2), y+(65 if j%2 else 74)*sin(j*pi/tips-pi/2)) for j in range(2*tips)]
    b.poly(rim,pal[2],pal[3],2)
    for r,c in ((64,pal[1]),(59,pal[0]),(56,pal[3]),(52,PALETTES[jewel][2]),(47,PALETTES[jewel][3])):
        b.circle(x,y,r,r,c)
    if rank:
        b.glyph(gem,jewel,(x-35,y-35,70,72))
    else:
        b.glyph(gem,jewel,(x-32,y-33,64,66))
    b.diamond(x,y+58,7 if ornament<6 else 10,PALETTES[jewel])
    if ornament>=4:
        for side in (-1,1):
            for j in range(1+min(2,(ornament-4)//2)):
                px=x+side*(62+j*8);py=y-7-j*10
                b.poly([(px,py+10),(px+side*18,py-5),(px+side*26,py-23),(px+side*9,py-17)],pal[1],pal[3],1.4)
                b.line([(px+side*8,py-6),(px+side*19,py-18)],pal[0],1.3)
    if ornament>=8:b.glyph('crown','gold',(98,28,60,32))
    if ornament>=10:
        for side in (-1,1):b.diamond(x+side*43,y-52,9,PURPLE)
    return b.result()


def gem_sku(index):
    b=Relief()
    blue=('#ddffff','#79dbe9','#4698c7','#415581')
    violet=('#f0eaff','#b9a4df','#9170b2','#544473')
    # A graduated family: a loose gem, trio, velvet pouch, two coffers, the royal chest.
    if index==0:
        b.diamond(128,137,78,blue,-.20)
        b.star(169,66,15,SILVER[0])
    elif index==1:
        for x,y,s,a in ((81,145,44,-.31),(141,111,66,.09),(182,157,38,.45)):
            b.diamond(x,y,s,blue,a)
        b.star(182,65,12,blue[0])
    else:
        if index==2:
            b.poly([(53,157),(77,123),(68,101),(89,110),(125,108),(146,101),(159,126),(188,150),(193,184),(168,208),(83,209),(57,195)],'#675784','#353346',3)
            b.line([(71,140),(95,137),(137,140),(161,132)],GOLD[1],6)
            b.line([(84,147),(76,165),(77,190)],'#9883a6',5)
        else:
            side=9*(index-3);x0=51-side;x1=194+side
            b.poly([(x0,125),(x0+12,76-side),(x0+27,66-side),(x1-10,64-side),(x1+2,80-side),(x1,136)],'#70513f',INK,4)
            b.poly([(x0+8,121),(x0+21,79-side),(x1-15,75-side),(x1-6,121)],'#342d3d',GOLD[2],3)
            b.poly([(x0,126),(x1,124),(x1-5,193+side),(x0+6,207+side)],'#886048',INK,3)
            b.poly([(x0,126),(x1,124),(x1-4,141),(x0+3,145)],GOLD[1],GOLD[3],2)
            b.poly([(x0+7,190),(x1-4,178),(x1-5,191+side),(x0+7,204+side)],GOLD[2])
            for x in (x0+22,x1-23):
                b.poly([(x,139),(x+10,138),(x+9,193+side),(x,194+side)],GOLD[1],BRONZE[2],1.8)
            b.diamond(125,161,18,GOLD)
        gems=[(88,121,29,-.52),(125,103,39,.08),(158,124,28,.38)]
        if index>=3:gems=[(71,121,24,-.51),(92,101,30,-.34),(126,91,42,.09),(154,102,31,.38),(180,120,25,.53)]
        if index>=4:gems += [(91,121,23,-.18),(150,127,24,.28),(109,72,22,-.25)]
        if index>=5:gems += [(179,90,31,.36),(67,97,27,-.60),(202,141,24,.34),(34,178,23,-.57)]
        for j,(x,y,s,a) in enumerate(gems):b.diamond(x,y,s,violet if j%5==4 else blue,a)
        for x,y,r in ((73,76,9),(166,65,7),(187,95,6))[:index-1]:b.star(x,y,r,blue[0])
    return b.result()


def battle_pass(kind):
    b=Relief()
    c={'free':SILVER,'paid':GOLD,'locked':('#d8d2c3','#a09b94','#706d70','#4a4954'),'claimed':PALETTES['green'],'emblem':GOLD}[kind]
    if kind=='emblem':
        laurels(b,128,143,72,GOLD,7)
        b.glyph('wing','gold',(21,67,78,93));b.im.alpha_composite(ImageOps.mirror(glyph('wing','gold')).resize((77*b.scale,93*b.scale)),(160*b.scale,67*b.scale))
        goblet_shield(b,128,131,1.57,GOLD,'#45425b')
        crescent(b,131,129,31,SILVER);b.diamond(129,188,10,PURPLE)
    else:
        for r,col in ((86,c[3]),(81,c[0]),(76,c[1]),(68,c[2]),(63,c[3])):b.circle(128,128,r,r,col)
        b.glyph({'free':'scroll','paid':'crown','locked':'lock','claimed':'check'}[kind],
                {'free':'silver','paid':'gold','locked':'brown','claimed':'green'}[kind],(84,83,87,87))
        b.diamond(128,54,8,c);b.diamond(128,202,8,c)
    return b.result()
