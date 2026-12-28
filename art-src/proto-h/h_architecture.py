"""Low-poly architecture kit. Dimensions and baked vertex coordinates are metres."""
import math
from pathlib import Path

import bpy
import bmesh
from mathutils import Vector

ART = Path(__file__).resolve().parents[2] / "public" / "proto-h" / "art"
TAU = math.tau
LIMESTONE = (2, 4)
STONE = (2, 7)
SLATE = (2, 11)
DARK = (0, 13)
IRON = (8, 8)
BRASS = (4, 5)
WOOD = (1, 7)
TIMBER = (1, 11)
SKIN = (12, 5)
ROOF = 10


class Part:
    """Collect independent solid components into one identity-transform tier mesh."""
    def __init__(self, name):
        self.name = name
        self.vertices = []
        self.faces = []
        self.swatches = []

    def solid(self, points, polygons, swatch):
        start = len(self.vertices)
        self.vertices.extend(points)
        for polygon in polygons:
            self.faces.append(tuple(start + i for i in polygon))
            self.swatches.append(swatch)

    def loft(self, rings, swatch):
        sides, levels = len(rings[0]), len(rings)
        faces = [tuple(reversed(range(sides)))]
        for j in range(levels - 1):
            for i in range(sides):
                k = (i + 1) % sides
                faces.append((j*sides+i, j*sides+k, (j+1)*sides+k, (j+1)*sides+i))
        faces.append(tuple((levels-1)*sides+k for k in range(sides)))
        self.solid([v for ring in rings for v in ring], faces, swatch)

    def block(self, x, y, z, width, depth, height, swatch, cut=0):
        """Dressed stone or timber, clipped corners in plan; z is bottom."""
        a, b = width/2, depth/2
        c = min(cut, a*.45, b*.45)
        outline = [(-a+c,-b), (a-c,-b), (a,-b+c), (a,b-c),
                   (a-c,b), (-a+c,b), (-a,b-c), (-a,-b+c)] if c else [(-a,-b),(a,-b),(a,b),(-a,b)]
        self.loft([[(x+dx,y+dy,h) for dx,dy in outline] for h in (z,z+height)], swatch)

    def round(self, x, y, profile, swatch, sides=8, angle=0):
        """Turn a silhouette [(height, radius), ...] into a faceted object."""
        self.loft([[(x+r*math.cos(TAU*i/sides+angle),y+r*math.sin(TAU*i/sides+angle),z)
                    for i in range(sides)] for z,r in profile], swatch)

    def beam(self, a, b, width, swatch, depth=None, sides=4):
        p, q = Vector(a), Vector(b)
        axis = (q-p).normalized()
        basis = Vector((0,1,0))
        if abs(basis.dot(axis))>.9:
            basis = Vector((1,0,0))
        u = axis.cross(basis).normalized()
        v = axis.cross(u).normalized()
        section = [(u*dx + v*dy) for dx,dy in
                   [(-width/2,-(depth or width)/2),(width/2,-(depth or width)/2),
                    (width/2,(depth or width)/2),(-width/2,(depth or width)/2)]]
        self.loft([[tuple(p+offset) for offset in section],[tuple(q+offset) for offset in section]],swatch)

    def panel(self, x, y, z, outline, thick, swatch):
        """Extrude an XZ silhouette toward the viewer (local -Y)."""
        self.loft([[(x+dx,y+d,z+dz) for dx,dz in outline] for d in (0,-thick)],swatch)

    def gable(self, x, y, z, width, depth, rise, swatch):
        self.panel(x,y+depth/2,z,[(-width/2,0),(width/2,0),(0,rise)],depth,swatch)

    def door(self, x, y, z, width, height, swatch=TIMBER):
        def arch(w,h):
            return [(-w/2,0),(w/2,0),(w/2,.68*h),(.36*w,.87*h),
                    (0,h),(-.36*w,.87*h),(-w/2,.68*h)]
        self.panel(x,y,z,arch(width,height),.17,LIMESTONE)
        self.panel(x,y-.17,z,arch(width*.76,height*.84),.06,swatch)
        for fraction in (.24,.53):
            self.block(x,y-.245,z+height*fraction,width*.72,.06,height*.065,IRON,0)
        self.block(x,y-.245,z,width*.05,.06,height*.7,DARK,0)

    def slit(self, x, y, z, width, height):
        self.panel(x,y,z,[(-width/2,0),(width/2,0),(width/2,height*.68),
                          (0,height),(-width/2,height*.68)],.08,DARK)
        self.block(x,y-.04,z-.06,width*1.3,.2,.12,LIMESTONE)

    def cut_roof(self,x,y,rings,swatch):
        outlines = []
        for z,w,d in rings:
            c=min(w*.09,d*.11)
            outlines.append([(x+dx,y+dy,z) for dx,dy in
                [(-w/2+c,-d/2),(w/2-c,-d/2),(w/2,-d/2+c),(w/2,d/2-c),
                 (w/2-c,d/2),(-w/2+c,d/2),(-w/2,d/2-c),(-w/2,-d/2+c)]])
        self.loft(outlines,swatch)


def make_material(name, image):
    material = bpy.data.materials.new(name)
    material.use_nodes=True
    tree=material.node_tree
    shader=tree.nodes.get("Principled BSDF")
    texture=tree.nodes.new("ShaderNodeTexImage")
    texture.image=image
    texture.interpolation="Closest"
    tree.links.new(texture.outputs["Color"],shader.inputs["Base Color"])
    shader.inputs["Roughness"].default_value=1.0
    if name=="Glow":
        tree.links.new(texture.outputs["Color"],shader.inputs["Emission Color"])
        shader.inputs["Emission Strength"].default_value=1.0
    return material


def build(asset, budget, design):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system='METRIC'
    collection=bpy.context.collection
    root=bpy.data.objects.new(asset,None)
    collection.objects.link(root)
    image=bpy.data.images.load(str(ART/"palette/palette_h.png"))
    image.colorspace_settings.name="sRGB"
    materials={}
    parts={key:Part(key) for key in ("Base","T2_Add","T3_Add","Ruin","FlagCloth")}
    design(parts)
    tri_count=0
    bounds=[]
    for key,part in parts.items():
        if not part.faces:
            continue
        mesh=bpy.data.meshes.new(asset+"_"+key)
        mesh.from_pydata(part.vertices,[],part.faces)
        mesh.update()
        uv=mesh.uv_layers.new(name="Palette")
        local_slots={}
        for poly,(row,col) in zip(mesh.polygons,part.swatches):
            name={11:"Glow",12:"Tint"}.get(row,"Atlas")
            if name not in local_slots:
                if name not in materials:
                    materials[name]=make_material(name,image)
                local_slots[name]=len(mesh.materials)
                mesh.materials.append(materials[name])
            poly.material_index=local_slots[name]
            for loop in poly.loop_indices:
                uv.data[loop].uv=((col+.5)/16,1-(row+.5)/16)
        bm=bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
        bmesh.ops.triangulate(bm,faces=list(bm.faces))
        bm.to_mesh(mesh)
        bm.free()
        obj=bpy.data.objects.new(key,mesh)
        collection.objects.link(obj)
        obj.parent=root
        if key=="Ruin":
            assert len(mesh.polygons)<=500 and max(v[2] for v in part.vertices)<=.8001
        else:
            tri_count+=len(mesh.polygons)
            bounds.extend(part.vertices)
    low=tuple(min(p[i] for p in bounds) for i in range(3))
    high=tuple(max(p[i] for p in bounds) for i in range(3))
    assert tri_count<=budget and abs(low[2])<.001
    print(f"{asset}: {tri_count}/{budget} tris excluding Ruin, bounds Blender {low} to {high}, bones=0")
    path=ART/"models"/"buildings"/(asset+".glb")
    path.parent.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(path),export_format="GLB",export_yup=True,
        export_animations=False,export_morph=False,export_skins=False,export_extras=False)
    assert path.stat().st_size<=120*1024, f"File exceeds 120 KiB: {path.stat().st_size}"


def rubble(part, width, depth, central, accent):
    """An exposed broken foundation, picked stones and a fallen piece of the superstructure."""
    part.block(0,0,0,width*.88,depth*.84,.15,SLATE,.3)
    for i,(x,y,r,h) in enumerate([(-.33,.24,.15,.65),(-.23,.29,.13,.53),(.32,.18,.15,.72),
            (.34,-.24,.13,.48),(-.34,-.22,.095,.42),(-.13,-.29,.09,.36),(.08,.19,.11,.38),
            (.20,-.23,.10,.48),(.27,.30,.13,.41),(0,-.10,.11,.38)]):
        part.round(x*width,y*depth,[(.13,r*width),(.13+h*.7,r*width*.78),(.13+h*.88,r*width*.48)],
                   (2,5+i%5),sides=4+i%2,angle=i*.56)
    part.beam((-.31*width,-.08*depth,.22),(.19*width,.18*depth,.39),.26,central)
    part.beam((-.14*width,.19*depth,.40),(.20*width,-.16*depth,.27),.22,accent)
