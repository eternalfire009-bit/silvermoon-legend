"""Make a documented portrait from its GLB. Requires Blender and Pillow.
Set BLENDER_EXE to the Blender executable if it is not on PATH.
"""
import json,os,shutil,subprocess,tempfile
from pathlib import Path
from PIL import Image,ImageOps

def build(name):
    root=Path(__file__).resolve().parents[2];art=root/'public/proto-h/art'
    model=name[4:].removesuffix('_p');tier=1;promoted=name.endswith('_p')
    if model.startswith('boss_mini_'):tier=int(model[-1]);model='boss_mini_lord';promoted=tier>1
    if model.startswith('bld_main_t'):tier=int(model[-1]);model='bld_main'
    if model=='boss_crown':model='boss_crown_colossus'
    if model in ('bld_tower','bld_wall'):model+='_lv3'
    with tempfile.TemporaryDirectory() as td:
        tmp=Path(td);source=Path(__file__).parent/'illustrations'/(name+'_studio.png')
        if source.is_file():raw=source
        else:
            glb=next((art/'models').glob('*/'+model+'.glb'))
            job=tmp/'scene.json';job.write_text(json.dumps([{'path':str(glb),'pictures':[(name,tier,promoted)]}]),encoding='utf8')
            blender=os.environ.get('BLENDER_EXE') or shutil.which('blender') or r'C:\Program Files\Blender Foundation\Blender 5.2\blender.exe'
            subprocess.run([blender,'-b','-t','5','--python-exit-code','1','-P',str(Path(__file__).with_name('portrait_blender_h.py')),'--',str(job),str(tmp)],check=True)
            raw=tmp/(name+'.png')
        im=Image.open(raw).convert('RGBA');im=im.crop(im.getchannel('A').point(lambda a:255 if a>=25 else 0).getbbox())
        if name.startswith(('ptr_hero_','ptr_unit_','ptr_boss_','ptr_mob_')) and 'slime' not in name:
            im=im.crop((0,0,im.width,round(im.height*.71)))
        if name=='ptr_bld_magic':im=im.crop((0,0,im.width,round(im.height*.73)))
        im=ImageOps.contain(im,(224,224),Image.Resampling.LANCZOS)
        out=Image.new('RGBA',(256,256));out.paste(im,((256-im.width)//2,(256-im.height)//2))
        out.putalpha(out.getchannel('A').point(lambda a:0 if a<26 else a))
        destination=art/'icons/portraits'/(name+'.webp');destination.parent.mkdir(exist_ok=True,parents=True)
        out.save(destination,quality=89,method=6,exact=True)
