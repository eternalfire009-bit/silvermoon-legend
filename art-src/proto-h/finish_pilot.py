"""Assemble the B1 proofs from Blender PNGs. Requires Python 3, Pillow and NumPy.

python art-src/proto-h/finish_pilot.py <temporary PNG folder>
"""
import csv
import hashlib
import json
import struct
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
ART = ROOT/"public/proto-h/art"
DOC = ROOT/"docs/proto-h-art"
SOURCE = Path(sys.argv[1])
ROWS = [r for r in csv.DictReader((DOC/"art-assets-h.csv").open(encoding="utf-8-sig")) if r["batch"] == "B1"]
IDS = [r["id"] for r in ROWS if r["path"].endswith(".glb")]
BG, PANEL, LINE = "#17242b", "#2c3d43", "#54686a"
INK, SOFT, BRASS = "#f2eee0", "#bccac3", "#ddbd79"

def font(size,bold=False):
    for family in (("segoeuib.ttf","DejaVuSans-Bold.ttf") if bold else ("segoeui.ttf","DejaVuSans.ttf")):
        try:
            return ImageFont.truetype(family,size)
        except OSError:
            continue
    return ImageFont.load_default()

def put(canvas,im,rect,*,native=False):
    x,y,w,h=rect
    im=im.convert("RGBA")
    if not native:
        im=ImageOps.contain(im,(w,h),Image.Resampling.LANCZOS)
    if im.width>w or im.height>h:
        raise ValueError(f"Preview overflow: {im.size} in {rect}")
    canvas.paste(im,(x+(w-im.width)//2,y+(h-im.height)//2),im)

def cropped(name):
    im=Image.open(SOURCE/(name+".png")).convert("RGBA")
    bounds=im.getchannel("A").getbbox()
    if not bounds:
        raise ValueError(f"Empty render: {name}")
    return im.crop(bounds)

def portraits():
    for row in ROWS:
        if not row["id"].startswith("ptr_"):
            continue
        im=Image.open(SOURCE/(row["id"]+".png")).convert("RGBA").resize((256,256),Image.Resampling.LANCZOS)
        im.putalpha(im.getchannel("A").point(lambda v: 0 if v<26 else v))
        path=ART/row["path"]
        path.parent.mkdir(parents=True,exist_ok=True)
        im.save(path,"WEBP",quality=89,method=6,exact=True)

def turntable(aid):
    # Four rotations in reading order. Lower left is the exact-scale camera;
    # lower right is a turnaround inset of the wreck or the upgraded actor.
    game=cropped(aid+"_game")
    inset=204
    width=max(920,game.width+inset+60)
    top=220
    bottom=max(170,game.height+30)
    sheet=Image.new("RGB",(width,top+bottom+3),BG)
    draw=ImageDraw.Draw(sheet)
    for i,angle in enumerate((0,90,180,270)):
        x=i*width//4
        draw.rectangle((x+2,2,(i+1)*width//4-2,top-2),fill=PANEL)
        put(sheet,Image.open(SOURCE/(aid+"_"+str(angle)+".png")),(x+4,4,width//4-8,top-8))
    # Low-contrast neutral backing behind the physical scale silhouette.
    draw.rectangle((2,top+2,width-inset-8,sheet.height-2),fill="#7c8985")
    put(sheet,game,(6,top+4,width-inset-18,bottom-4),native=True)
    draw.rectangle((width-inset-5,top+2,width-2,sheet.height-2),fill=PANEL)
    put(sheet,cropped(aid+"_alternate"),(width-inset+3,top+10,inset-14,bottom-20))
    out=ART/"_previews"/(aid+"_turn.png")
    out.parent.mkdir(parents=True,exist_ok=True)
    sheet.save(out,optimize=True)

def gltf(path):
    data=path.read_bytes()
    length=struct.unpack_from("<I",data,12)[0]
    return json.loads(data[20:20+length])

def model_info(path):
    doc=gltf(path)
    # Budgeted tris exclude the Ruin and optional Damaged subtree as in validate_glb_h.
    def count(idx):
        node=doc["nodes"][idx]
        if node.get("name") in {"Ruin","Damaged"}:
            return 0
        total=0
        if "mesh" in node:
            for prim in doc["meshes"][node["mesh"]]["primitives"]:
                acc=prim["indices"] if "indices" in prim else prim["attributes"]["POSITION"]
                total+=doc["accessors"][acc]["count"]//3
        return total+sum(count(child) for child in node.get("children",[]))
    return dict(triangles=sum(count(i) for i in doc["scenes"][doc.get("scene",0)]["nodes"]),
                clips=[a["name"] for a in doc.get("animations",[])],
                bones=max((len(s["joints"]) for s in doc.get("skins",[])),default=0))

def manifest():
    ids={r["path"]:r["id"] for r in ROWS}
    entries=[]
    files=sorted(p for p in ART.rglob("*") if p.is_file() and p.name!="MANIFEST.json")
    files+=sorted((ROOT/"art-src/proto-h").glob("*.py"))
    files+=[DOC/"previews/batch-1.png"]
    for path in files:
        data=path.read_bytes()
        if path.suffix in {".py", ".json"}:
            data=data.replace(b"\r\n", b"\n")  # Git stores text with LF line endings.
        key=path.relative_to(ART).as_posix() if path.is_relative_to(ART) else path.relative_to(ROOT).as_posix()
        entry=dict(id=ids.get(key,path.stem),path=path.relative_to(ROOT).as_posix(),
                   bytes=len(data),sha256=hashlib.sha256(data).hexdigest())
        if path.suffix==".glb":
            entry.update(model_info(path))
        entries.append(entry)
    (ART/"MANIFEST.json").write_text(json.dumps(dict(batch="B1",files=entries),indent=2)+"\n",encoding="utf8", newline="\n")

def rig_diagram():
    # Axonometric projection of joint heads, taken from the delivered skin.
    import numpy as np
    doc=gltf(ART/"models/units/unit_shield.glb")
    parent={c:i for i,n in enumerate(doc["nodes"]) for c in n.get("children",[])}
    def world(i):
        n=doc["nodes"][i]
        if "matrix" in n:
            local=np.array(n["matrix"]).reshape(4,4).T
        else:
            x,y,z,w=n.get("rotation",(0,0,0,1))
            local=np.eye(4)
            local[:3,:3]=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],
                             [2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],
                             [2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])@np.diag(n.get("scale",[1]*3))
            local[:3,3]=n.get("translation",[0]*3)
        return world(parent[i])@local if i in parent else local
    joints=doc["skins"][0]["joints"]
    pts={i:world(i)[:3,3] for i in joints}
    def point(i):
        x,y,z=pts[i]
        return (110+88*(x*.95+z*.24),183-88*y)
    im=Image.new("RGBA",(220,200))
    d=ImageDraw.Draw(im)
    for i in joints:
        if parent.get(i) in joints:
            d.line((point(parent[i]),point(i)),fill=SOFT,width=4)
    for i in joints:
        x,y=point(i)
        d.ellipse((x-3,y-3,x+3,y+3),fill=BRASS)
    return im

def contact():
    width,cell,margin=1200,224,32
    rows=(len(ROWS)+4)//5
    sheet=Image.new("RGB",(width,108+rows*218+24),BG)
    d=ImageDraw.Draw(sheet)
    d.text((margin,18),"SILVERMOON CONTINENT",font=font(34,True),fill=INK)
    d.text((margin,65),"PROTO-H     /     PILOT  01",font=font(16,True),fill=BRASS)
    d.text((width-220,69),"30 ASSETS    /    BATCH 1",font=font(14),fill=SOFT)
    for i,row in enumerate(ROWS):
        aid=row["id"]
        x=margin+(i%5)*(cell+4); y=108+(i//5)*218
        d.rounded_rectangle((x,y,x+cell,y+207),radius=8,fill=PANEL)
        if aid in IDS:
            im=cropped(aid+"_0")
            path=ART/row["path"]
            info=model_info(path)
            detail=f"{info['triangles']:,} tris   /   {path.stat().st_size/1024:.1f} KiB"
        elif aid=="rig_humanoid_h":
            im=rig_diagram()
            detail="18 joints"
        else:
            im=Image.open(ART/row["path"])
            detail=f"{im.width} × {im.height}"
        put(sheet,im,(x+8,y+6,cell-16,143))
        d.text((x+12,y+153),aid,font=font(16,True),fill=INK)
        d.text((x+12,y+178),detail,font=font(13),fill=SOFT)
    out=DOC/"previews/batch-1.png"
    out.parent.mkdir(parents=True,exist_ok=True)
    sheet.save(out,optimize=True)

if __name__=="__main__":
    portraits()
    for asset in IDS:
        turntable(asset)
    contact()
    manifest()
