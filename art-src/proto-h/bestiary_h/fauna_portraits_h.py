"""Recreate a lossless 256 px transparent faceplate from its final GLB and studio lighting."""
import os,sys,tempfile,shutil,subprocess,json
from pathlib import Path
from PIL import Image,ImageOps
def build(name):
    code=Path(__file__).resolve().parent
    art=code.parents[2]/'public/proto-h/art';id=name.removeprefix('ptr_');tier=1
    if id.startswith('boss_mini_'):tier=int(id[-1]);id='boss_mini_lord'
    if id=='boss_crown':id='boss_crown_colossus'
    m=next((art/'models').glob('*/'+id+'.glb'))
    blender=os.environ.get('BLENDER_EXE') or shutil.which('blender') or r"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"
    with tempfile.TemporaryDirectory() as temp:
        temp=Path(temp);job=temp/'portrait.json';job.write_text(json.dumps([{'path':str(m),'pictures':[(name,tier,tier>1)]}]),encoding='utf8')
        subprocess.run([blender,'-b','-t','4','--python-exit-code','1','-P',str(code/'fauna_studio_h.py'),'--',str(job),str(temp)],check=True)
        im=Image.open(temp/(name+'.png')).convert('RGBA')
        im=im.crop(im.getchannel('A').point(lambda x:255 if x>19 else 0).getbbox())
        if id not in ('mob_slime','mob_scorpion','mob_shard_stalker','mob_spitter'):
            im=im.crop((0,0,im.width,round(im.height*.71)))
        im=ImageOps.contain(im,(226,226),Image.Resampling.LANCZOS);out=Image.new('RGBA',(256,256))
        out.paste(im,((256-im.width)//2,(256-im.height)//2));out.putalpha(out.getchannel('A').point(lambda v:0 if v<24 else v))
        destination=art/'icons/portraits'/(name+'.webp');destination.parent.mkdir(parents=True,exist_ok=True)
        out.save(destination,lossless=True,method=6)
