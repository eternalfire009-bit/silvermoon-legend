"""A small lexicon of enamel inlays and cut-metal reliefs for Silvermoon's map and HUD.

The emblems are drawn above layout size before resampling. Their outlines can also
be used as single-ink engravings for empty equipment slots.
"""
import math
from PIL import Image,ImageDraw,ImageOps,ImageColor

PALETTES={
 'gold':('#fff0bd','#d9b86e','#9b7846','#554338'), 'silver':('#f8f3dc','#bcd1d0','#729399','#47506a'),
 'red':('#ffe2ad','#ef8066','#c34c51','#663749'), 'blue':('#e0fcf5','#72c7df','#377caa','#324767'),
 'green':('#ecf5b8','#a9ce84','#528e72','#36554c'), 'purple':('#f8e3ff','#c697da','#9462b0','#4e446d'),
 'brown':('#f7d79d','#bc9268','#91694d','#514442'), 'ember':('#fff6b2','#ffc366','#ea754a','#933f43')}
BG='#302e36'
def blend(a,b,t):
    a=ImageColor.getrgb(a) if isinstance(a,str) else a
    b=ImageColor.getrgb(b) if isinstance(b,str) else b
    return tuple(round(x*(1-t)+y*t) for x,y in zip(a,b))
def poly(x):return [tuple(map(float,p.split(','))) for p in x.split()]
class Brush:
    def __init__(self,colors):
        self.im=Image.new('RGBA',(320,320));self.d=ImageDraw.Draw(self.im);self.c=PALETTES[colors]
    def path(self,points,fill,edge=0):
        if isinstance(points,str):points=poly(points)
        p=[(round(3.2*x),round(3.2*y)) for x,y in points]
        self.d.polygon(p,fill=fill)
        if edge:self.d.line(p+[p[0]],fill=BG,width=round(3.2*edge),joint='curve')
    def line(self,pts,col,w=2):
        if isinstance(pts,str):pts=poly(pts)
        self.d.line([(round(3.2*x),round(3.2*y)) for x,y in pts], fill=col,width=round(w*3.2),joint='curve')
    def egg(self,box,fill,outline=None,w=1):
        self.d.ellipse(tuple(round(k*3.2) for k in box),fill=fill,outline=outline,width=max(1,round(w*3.2)))
    def facet(self,body,light,shade=None):
        self.path(body,self.c[1],2.5);self.path(light,self.c[0])
        if shade:self.path(shade,self.c[2])
    def gem(self,x,y,r):
        self.path([(x,y-r),(x+r*.79,y-r*.34),(x+r*.72,y+r*.4),(x,y+r),(x-r*.72,y+r*.38),(x-r*.79,y-r*.34)],self.c[1],1.8)
        self.path([(x,y-r*.78),(x-r*.60,y-r*.27),(x,y+.01*r),(x+r*.49,y-r*.25)],self.c[0]);self.path([(x,y),(x+r*.55,y-r*.2),(x+r*.51,y+r*.34),(x,y+r*.77)],self.c[2])
    def star(self,x,y,r,ratio=.35,n=4,ang=-math.pi/2):
        pts=[(x+math.cos(ang+i*math.pi/n)*r*(1 if i%2==0 else ratio),y+math.sin(ang+i*math.pi/n)*r*(1 if i%2==0 else ratio)) for i in range(n*2)]
        self.path(pts,self.c[0],1)
    def output(self):return self.im.resize((256,256),Image.Resampling.LANCZOS)
def glyph(shape,col='gold'):
    b=Brush(col);h,m,s,z=b.c
    if shape=='sword':
        b.facet('20,79 14,73 63,25 88,11 75,36 30,84','25,74 66,28 82,17 31,71','31,76 81,20 73,34 33,79')
        b.line('15,62 37,86',z,7);b.line('13,59 36,82',h,4);b.line('25,76 11,91',z,7);b.line('22,78 12,88',m,4)
    elif shape=='shield':
        b.facet('50,8 83,19 79,56 68,74 50,90 30,76 19,55 16,19','50,14 23,23 26,55 35,67 31,28 50,23','53,24 75,24 71,54 62,70 50,81')
        b.gem(49,46,15)
    elif shape=='heart':
        b.facet('50,87 14,52 9,37 14,22 27,14 40,17 50,27 60,17 72,14 85,21 92,35 88,49','19,29 29,21 40,23 32,30 19,45','51,78 84,42 87,33 86,47 52,82')
    elif shape in ('mountain','stone'):
        b.facet('7,73 23,41 40,35 47,17 65,26 82,51 94,75 70,86 28,86','12,72 27,46 43,42 34,61 24,71','47,22 60,32 74,60 62,55 51,58')
        b.line('44,73 55,62 74,65 86,73',z,3)
    elif shape=='tree':
        b.path('44,63 55,63 60,90 39,90',z,1);b.facet('9,70 28,46 18,49 35,30 31,32 50,7 68,31 63,29 82,49 72,46 91,70 66,76 50,71 29,77','19,65 46,31 50,16 51,47 36,62','57,47 68,56 61,55 81,68 59,68')
    elif shape=='crystal':
        b.gem(49,47,38);b.gem(24,66,18);b.gem(76,64,21)
    elif shape=='diamond':
        b.facet('8,34 28,17 70,17 92,35 50,84','15,36 30,23 45,23 34,38','53,76 63,38 85,37')
        b.line('11,36 88,36',h,2);b.line('35,37 50,77 64,37 53,23 47,23 35,37',z,1.5)
    elif shape=='coin':
        b.egg((14,21,87,86),s,z,3);b.egg((13,15,85,77),m,z,2.5);b.egg((19,21,79,72),None,h,2);b.gem(49,46,19)
    elif shape=='compass':
        b.egg((11,11,89,89),z,h,3);b.egg((17,17,83,83),None,m,1.5)
        for i in range(8):
            a=i*math.pi/4;v=(math.sin(a),-math.cos(a));u=(-v[1],v[0]);r=33 if i%2==0 else 23
            b.path([(50+v[0]*r,50+v[1]*r),(50+u[0]*5,50+u[1]*5),(50-u[0]*5,50-u[1]*5)],m if i%2==0 else s)
            b.path([(50+v[0]*r,50+v[1]*r),(50,50),(50+u[0]*5,50+u[1]*5)],h)
        b.egg((46,46,54,54),h)
    elif shape in ('crest','star','spark'):
        b.star(50,49,40, .43 if shape=='crest' else .25, 5 if shape=='crest' else 4)
        if shape=='spark':b.star(77,26,12);b.star(21,72,8)
    elif shape=='throne':
        b.facet('22,62 24,29 31,22 31,12 43,19 50,9 58,20 70,13 70,23 78,29 76,64 64,68 37,68','30,30 34,25 48,24 61,25 66,30 58,33 43,31 33,36','68,29 72,33 70,59 65,61')
        b.path('34,39 45,33 59,33 66,40 63,62 37,62',z,1)
        b.gem(50,45,7);b.path('18,57 29,53 35,62 66,62 73,52 84,56 83,67 76,69 73,85 64,85 64,75 37,75 34,85 25,85 23,69 17,67',m,2)
        b.line('32,66 65,66 72,60',h,2)
    elif shape=='crown':
        b.facet('12,26 35,39 50,12 64,39 88,25 79,72 21,72','18,32 37,45 50,22 50,48 30,54 23,56','53,50 65,44 80,34 74,65 54,65')
        b.path('21,75 78,75 80,82 20,82',m,1.6);b.gem(50,57,8)
    elif shape in ('castle','fort'):
        b.facet('10,34 18,34 18,41 24,41 24,34 32,34 32,48 37,48 37,24 44,24 44,31 54,31 54,24 63,24 63,48 69,48 69,34 76,34 76,41 82,41 82,34 90,34 86,83 13,83','17,48 23,48 19,76 16,76','55,39 60,38 60,73 57,73')
        b.path('42,83 42,64 49,56 58,64 58,83',z);b.line('11,83 88,83',h,2)
    elif shape=='flag':
        b.line('25,13 25,90',z,7);b.line('24,14 24,89',h,3)
        b.facet('29,18 47,15 69,25 88,22 76,36 88,44 68,48 48,38 30,41','32,22 47,20 67,28 68,33 47,27 32,30','69,36 80,31 76,38 81,43 69,45')
        b.egg((18,7,31,21),m,z,2)
    elif shape=='arrow':
        b.facet('49,8 84,80 51,68 18,80','48,17 49,59 25,73','53,66 53,23 77,75')
    elif shape=='eye':
        b.facet('5,50 20,32 40,22 60,22 81,32 96,50 80,68 57,78 37,76 18,65','11,49 27,34 43,28 65,28 82,38 62,33 44,33 28,39','14,56 36,67 56,70 82,58 74,67 52,75 34,71')
        b.egg((34,32,67,68),s,z,2);b.egg((44,40,57,60),z);b.egg((40,36,48,45),h)
    elif shape=='target':
        for rr,cc in [(40,m),(31,z),(22,h),(14,s),(7,h)]:b.egg((50-rr,50-rr,50+rr,50+rr),cc)
        b.line('23,78 71,31',z,6);b.line('24,76 71,31',h,3)
    elif shape=='wing':
        b.facet('13,72 21,51 40,25 75,11 87,12 72,23 90,19 74,36 82,33 64,52 66,50 50,67 41,63 31,78 22,87','21,67 30,47 47,29 77,16 53,33','32,71 52,49 68,40 60,51 45,66')
        b.line('21,78 43,49 69,29',z,2)
    elif shape=='flame':
        b.facet('48,7 63,33 64,44 74,34 85,50 85,64 74,81 54,90 30,85 17,72 13,55 25,35 29,51 39,43','44,20 44,46 33,60 28,66 25,60 23,53 21,63 27,75 37,79 48,66 51,50','55,82 69,73 76,57 77,47 80,61 74,76 64,82')
    elif shape=='book':
        b.facet('15,22 62,11 86,24 85,76 37,87 15,72','20,24 61,16 77,24 38,34','42,40 80,29 79,70 43,80')
        b.line('38,36 38,82',z,3);b.line('20,65 37,76 77,67',h,2);b.gem(59,53,11)
    elif shape=='bag':
        b.facet('25,28 31,18 43,13 59,13 70,20 75,28 84,38 83,80 74,88 24,87 15,79 15,39','31,25 36,20 45,18 58,18 65,22 69,27 62,25 55,23 44,23 36,27','66,46 77,39 77,77 69,82')
        b.path('20,36 77,35 69,52 51,58 29,52',s,1.6);b.gem(49,54,7)
    elif shape=='scroll':
        b.facet('24,16 74,16 86,27 83,34 70,34 65,74 71,77 73,84 23,84 14,76 18,67 25,67 32,29 20,28 17,23','24,20 71,20 76,25 32,25','61,33 66,33 60,70 32,75 32,70 55,66')
        b.line('28,76 66,76',z,2);b.gem(48,48,10)
    elif shape in ('flask','water'):
        b.facet('38,12 61,12 62,22 59,26 61,42 77,60 78,74 68,86 32,86 21,76 20,63 37,43 40,26 37,22','42,17 57,17 57,21 42,21','57,45 67,57 69,65 62,61')
        b.path('25,63 34,59 45,64 61,58 75,62 74,74 65,81 34,81 26,73',m)
        b.line('35,48 28,60',h,4)
    elif shape=='leaf':
        b.facet('15,76 17,54 29,34 54,21 82,12 82,39 70,63 46,77 25,77','23,67 27,48 39,37 68,24 48,41','31,71 63,48 74,29 67,54 49,68')
        b.line('14,86 60,41',s,4)
    elif shape=='helm':
        b.facet('15,55 18,37 29,21 49,14 68,19 80,32 85,54 75,78 61,87 59,61 51,53 41,60 39,85 22,76','22,49 27,34 42,23 53,21 43,29 35,48','59,29 70,32 78,45 57,42')
        b.line('23,55 40,53 51,48 72,52',z,5);b.line('52,48 51,69',s,4)
    elif shape=='hammer':
        b.line('21,84 60,39',z,13);b.line('23,81 59,40',m,8)
        b.facet('36,24 47,12 59,11 88,37 88,47 75,57 63,52 39,34','43,26 50,17 56,17 77,36 67,39','66,44 82,40 80,48 74,52')
    elif shape=='gear':
        p=[(50+math.cos(i*math.pi/12)*(40 if i%3!=1 else 30),50+math.sin(i*math.pi/12)*(40 if i%3!=1 else 30)) for i in range(24)];b.path(p,m,2);b.egg((27,27,73,73),s,h,2);b.egg((39,39,61,61),z)
    elif shape=='moon':
        b.path('73,11 56,12 38,20 24,35 20,50 22,64 31,78 46,88 62,90 76,85 86,73 73,75 60,71 50,61 45,48 46,36 54,23',m,2)
        b.line('39,24 29,36 26,48 28,61',h,2.5);b.star(73,40,10)
    elif shape=='snow':
        for a in (0,60,120):
            # Radially repeated opposing ice rakes.
            layer=Image.new('RGBA',(320,320));d=ImageDraw.Draw(layer)
            d.line((160,37,160,283),fill=h,width=13);d.line([(126,64),(160,94),(194,64)],fill=m,width=10);d.line([(126,256),(160,226),(194,256)],fill=m,width=10)
            b.im.alpha_composite(layer.rotate(a))
        b.gem(50,50,13)
    elif shape=='flower':
        for i in range(6):
            a=i*math.pi/3; x=50+math.cos(a)*22;y=50+math.sin(a)*22;b.egg((x-15,y-15,x+15,y+15),m,z,2)
        b.gem(50,50,13)
    elif shape=='lock':
        b.egg((26,13,74,66),None,m,8);b.facet('19,40 80,40 80,79 71,87 28,87 19,79','25,46 73,46 70,51 30,51','73,56 75,56 75,76 67,80')
        b.egg((44,53,56,65),z);b.path('48,60 53,60 55,73 45,73',z)
    elif shape=='skull':
        b.facet('17,28 34,13 59,12 78,21 87,36 85,60 70,68 66,84 36,84 32,70 16,61 12,41','22,32 36,20 58,18 72,23 54,22 37,26','76,49 81,42 79,61 68,66')
        b.path('23,47 43,51 38,61 25,59',z);b.path('55,51 75,46 75,57 59,62',z);b.path('45,69 50,58 54,69',z)
    elif shape=='quiver':
        b.facet('24,51 54,37 68,49 49,84 32,86 24,74','30,53 36,49 38,77 34,78','43,77 53,52 60,48 52,69')
        for k in (0,11,21):b.line([(37+k,47),(53+k,16)],h,3);b.path([(49+k,24),(48+k,12),(54+k,16),(62+k,12),(56+k,24)],m)
    elif shape=='map':
        b.facet('10,25 33,15 61,25 89,14 88,74 62,86 33,75 9,85','15,29 31,23 30,68 15,75','39,23 57,28 58,77 38,70')
        b.line('64,70 75,46 70,38',z,2);b.star(75,34,7)
    elif shape=='horn':
        b.facet('16,78 27,63 37,50 44,26 61,13 83,13 89,24 84,41 67,46 56,45 51,62 35,78 23,84','24,75 40,52 49,31 58,25 52,38 46,58','60,36 66,21 77,17 81,18 74,35')
    elif shape=='fist':
        b.facet('19,48 18,36 26,28 34,31 35,19 44,17 50,24 57,17 65,20 68,27 76,25 82,34 78,56 68,69 64,87 32,87 30,70 17,63','23,38 28,33 33,37 31,46 26,47','68,38 76,32 75,47 69,53')
        b.line('24,53 36,47 53,51 58,59 44,64',z,3)
    elif shape=='check':
        b.facet('9,49 21,39 39,57 77,16 91,25 41,84','15,49 20,46 37,62 40,70','44,69 83,24 84,28')
    else:raise ValueError('Unrecognized emblem '+shape)
    return b.output()
