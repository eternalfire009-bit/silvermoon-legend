"""Casting and chasing tools for the Silvermoon character workshop (Y up, +Z forward)."""
import math
from mathutils import Vector
from character_mesh_h import Sculpt

def A(row,col): return ('Atlas',row,col)
def G(col): return ('Glow',11,col)
T=('Tint',12,4)
STEEL=A(8,5); SILVER=A(8,1); IRON=A(8,13); GOLD=A(4,3); BRONZE=A(4,10)
BROWN=A(1,11); EBONY=A(1,15); CREAM=A(9,1); SKIN=A(9,6); INK=A(0,15)

def bulb(m,center,radii,bone,color,n=10,lat=4):
    """Truncated ends make the gems and casting seams legible at game scale."""
    x,y,z=center; a,b,c=radii
    levels=[]
    for j in range(lat+1):
        phi=math.pi*(j/lat-.5)
        k=max(.08, math.cos(phi))
        levels.append((x,y+b*math.sin(phi),z,a*k,c*k))
    m.rings(levels,bone,color,n,math.pi/n)

def sweep(m,points,bone,color,n=8):
    """Circular cross sections perpendicular to a curved centreline (x,y,z,r ...)."""
    vs=[]; faces=[]; last=None
    for i,p in enumerate(points):
        center=Vector(p[:3]); radius=p[3]
        axis=(Vector(points[min(i+1,len(points)-1)][:3])-Vector(points[max(0,i-1)][:3])).normalized()
        if last is None:
            ref=Vector((0,0,1)) if abs(axis.z)<.9 else Vector((1,0,0))
            u=ref.cross(axis).normalized()
        else:
            u=(last-axis*last.dot(axis)).normalized()
        v=axis.cross(u); last=u
        for j in range(n):
            th=2*math.pi*j/n
            vs.append(tuple(center+u*(radius*math.cos(th))+v*(radius*math.sin(th))))
    faces.append(tuple(reversed(range(n))))
    for i in range(len(points)-1):
        for j in range(n):
            a=i*n+j;b=i*n+(j+1)%n; faces.append((a,b,b+n,a+n))
    faces.append(tuple(range(len(vs)-n,len(vs))))
    m.solid(vs,faces,bone,color)

def emblem(m,x,y,z,w,h,bone,color):
    m.plaque([(x,y+h),(x+w,y+.12*h),(x+w*.54,y-.53*h),(x,y-h),
              (x-w*.54,y-.53*h),(x-w,y+.12*h)],z,.025,bone,color,.025)

def armor_fittings(m, royal=False):
    """Raised stitched brass, swept cheek guards, overlapping lames and knuckles."""
    copper=GOLD if royal else BRONZE
    steel=A(7,10) if royal else A(8,4)
    for sign,side in [(-1,'R'),(1,'L')]:
        arm='UpperArm.'+side; hand='Hand.'+side; leg='LowerLeg.'+side
        for y,rx,rz in [(1.313,.178,.158),(1.36,.182,.165)]:
            x=sign*(.325 if royal else .289)
            m.rings([(x,y-.025,0,rx*.91,rz*.90),(x,y,0,rx,rz),(x,y+.027,0,rx*.96,rz*.97)],arm,copper,10)
        for y, x in [(.993,.364),(1.079,.35)]:
            m.rings([(sign*x,y-.023,.046,.09,.10),(sign*x,y+.025,.047,.094,.104)],'LowerArm.'+side,copper,8)
        for k in range(3):
            xx=sign*(.318+k*.047)
            bulb(m,(xx,.914,.142),(.031,.067,.037),hand,steel,6,2)
        for y,rx in [(.19,.091),(.34,.108)]:
            m.rings([(sign*.169,y-.018,.01,rx,.108),(sign*.169,y+.019,.012,rx*1.05,.111)],leg,copper,8)
        bulb(m,(sign*.169,.092,.156),(.106,.055,.067),'Foot.'+side,steel,9,3)
        m.plaque([(sign*.145,1.642),(sign*.211,1.627),(sign*.217,1.50),(sign*.162,1.438),(sign*.135,1.54)],
                  .095,.13,'Head',steel,.031)
        sweep(m,[(sign*.09,1.35,.175,.027),(sign*.183,1.295,.207,.031),(sign*.23,1.19,.172,.018)],'Chest',copper,7)
        for i in range(3):
            x=sign*(.092+i*.052)
            m.plaque([(x-.035,.853),(x+.033,.854),(x+.044,.733),(x,.687),(x-.035,.733)],
                     .183-i*.017,.032,'Hips',steel,.018)
    emblem(m,0,.910,.184,.079,.055,'Hips',copper)
    if not royal:
        # Glazed nasal ridge and two distinct eye windows in a dark visor.
        for s in [-1,1]:
            m.plaque([(s*.022,1.623),(s*.136,1.643),(s*.113,1.607),(s*.029,1.596)],.225,.022,'Head',A(6,2))
        sweep(m,[(0,1.51,.195,.019),(0,1.605,.217,.030),(0,1.675,.20,.021)],'Head',copper,7)
        for s in [-1,1]:
            for x,y in [(.173,1.262),(.180,1.105),(.116,.89)]:
                bulb(m,(.355+s*x,y,.292),(.023,.024,.013),'Hand.L',SILVER,7,2)
        for s in [-1,1]:
            sweep(m,[(.355+s*.12,.985,.319,.017),(.355+s*.165,1.07,.317,.023),(.355+s*.153,1.198,.31,.010)],'Hand.L',SILVER,6)
        # Long plume rolls backward along the cap: visible from above and behind.
        sweep(m,[(0,1.768,.07,.061),(0,1.838,.025,.079),(0,1.867,-.09,.081),
                 (.012,1.835,-.195,.064),(.022,1.746,-.244,.012)],'Head',A(5,9),10)
    else:
        # Splayed layered fanlets, riveted maul rings and a sculpted aureole diadem.
        for s,side in [(-1,'R'),(1,'L')]:
            for j in range(3):
                x=.32+.09*j; y=1.395-.018*j
                sweep(m,[(s*x,y,-.015,.086),(s*(x+.045),y+.148,-.048,.071),
                         (s*(x+.13),y+.238,-.09,.018)],'UpperArm.'+side,BRONZE if j==1 else steel,10)
            for j in range(3):
                x=s*(.09+.052*j)
                sweep(m,[(x,1.692,.015,.048),(x*1.13,1.769,.014,.052),
                         (x*1.32,1.84+.034*j,-.026,.012)],'Head',GOLD,8)
            for j in range(3):
                y=1.136+j*.061
                sweep(m,[(s*.014,y,.253,.015),(s*.119,y+.016,.238,.022),
                         (s*.229,y+.064,.17,.013)],'Chest',BRONZE,8)
        for j in range(6):
            y=.72+j*.092
            m.rings([(-.394,y,.10,.047,.047),(-.394,y+.038,.1,.049,.049)],'Hand.R',A(8,4),8)
        for j in range(6):
            theta=2*math.pi*j/6
            x=-.393+.184*math.cos(theta); z=.1+.137*math.sin(theta)
            sweep(m,[(x,1.393,z,.041),(x,1.51,z,.066),(x,1.623,z,.039)],'Hand.R',BRONZE,9)
        emblem(m,0,1.038,.20,.074,.139,'Chest',GOLD)
