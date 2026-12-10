"""Render the selected architectural icons from their GLBs with the game's approved studio."""
from pathlib import Path
import json,os,subprocess,shutil,tempfile
from PIL import Image,ImageOps

def render(names):
    src=Path(__file__).resolve().parent;art=src.parents[1]/'public/proto-h/art'
    dest=art/'icons/portraits';dest.mkdir(exist_ok=True,parents=True)
    schedule={}
    for name in names:
        model=name.removeprefix('ptr_');tier=1
        if model.startswith('bld_main_t'):tier=int(model[-1]);model='bld_main'
        if model=='bld_wall':model='bld_wall_lv3'
        schedule.setdefault(model,[]).append([name,tier,False])
    blender=os.environ.get('BLENDER_EXE') or shutil.which('blender') or r'C:\Program Files\Blender Foundation\Blender 5.2\blender.exe'
    with tempfile.TemporaryDirectory(dir=dest) as raw:
        tmp=Path(raw);jobs=tmp/'jobs.json'
        jobs.write_text(json.dumps([{'path':str(art/'models/buildings'/(n+'.glb')),'pictures':pics} for n,pics in schedule.items()]),encoding='utf8')
        env=dict(os.environ);env.pop('SSLKEYLOGFILE',None)
        subprocess.run([blender,'-b','-t','3','--python-exit-code','1','-P',str(src/'portrait_blender_h.py'),'--',str(jobs),str(tmp)],check=True,env=env)
        for name in names:
            im=Image.open(tmp/(name+'.png')).convert('RGBA')
            im=im.crop(im.getchannel('A').point(lambda a:255 if a>=25 else 0).getbbox())
            im=ImageOps.contain(im,(220,220),Image.Resampling.LANCZOS);out=Image.new('RGBA',(256,256))
            out.paste(im,((256-im.width)//2,(256-im.height)//2))
            out.putalpha(out.getchannel('A').point(lambda a:0 if a<25 else a))
            out.save(dest/(name+'.webp'),quality=91,method=6,exact=True)
