"""Make one cosmetic/FX entry, or use --all. Pillow and NumPy; Blender for the seven city portraits.
Run from a checkout containing B1. On an independent branch set SILVERMOON_ART_INPUT to B1's
public/proto-h/art so the city silhouette and swatch bytes come from the approved assets.
"""
import os
import sys
import shutil
import subprocess
from pathlib import Path
from PIL import Image
from cosmetic_flags_h import COLORS,flag
from cosmetic_fx_h import SIZE,texture
HERE=Path(__file__).resolve().parent
ART=HERE.parents[1]/'public/proto-h/art'
SOURCE=Path(os.environ.get('SILVERMOON_ART_INPUT',ART))
BLENDER=os.environ.get('BLENDER') or shutil.which('blender')
ROOFS={
 'sdef':None,
 's_green':('dfe9b0','70aa74','325a4f','213e3b'),
 's_gold':('fff6b5','ffd762','eeb63d','b77a25'),
 's_winter':('f4f9ed','cbded9','91b0c2','58758b'),
 's_spring':('f6b798','ce5948','a7393d','672c39'),
 's_hallow':('ffd091','e58949','ab4c32','573444'),
 's_moon':('e5eeef','b1c1d9','787caa','50547e'),
}
def make_skin(variant):
    src=SOURCE/'palette/palette_h.png'
    dst=ART/'palette'/('skin_'+variant+'.png');dst.parent.mkdir(exist_ok=True,parents=True)
    stops=ROOFS[variant]
    if not stops:
        dst.write_bytes(src.read_bytes());return dst
    image=Image.open(src).convert('RGB')
    # Four ramps preserve the light/dark tint groups originally authored on row 10.
    rgb=[bytes.fromhex(c) for c in stops]
    for col in range(16):
        k=col%4;group=col//4
        color=tuple(max(0,min(255,round(v*(1-.051*group)+((6,3,8)[i] if group==2 else 0))))
                    for i,v in enumerate(rgb[k]))
        image.paste(color,(col*16,10*16,col*16+16,11*16))
    image.save(dst,optimize=True);return dst
def city(variants):
    if not BLENDER:raise SystemExit('Set BLENDER to the Blender executable for city portraits.')
    args=[BLENDER,'-b','-t','2','--python-exit-code','1','-P',str(HERE/'cosmetic_city_h.py'),'--',
          str(SOURCE/'models/buildings/bld_main.glb')]
    for variant in variants:
        args += [str(make_skin(variant)),str(ART/'ui/cosmetics'/('ic_skin_'+variant+'.webp'))]
    subprocess.run(args,check=True)
def build(asset):
    if asset.startswith('skin_'):make_skin(asset[5:]);return
    if asset.startswith('ic_skin_'):city([asset[8:]]);return
    if asset.startswith('flag_'):im=flag(asset[5:]);folder=ART/'ui/cosmetics'
    elif asset.startswith('fx_'):im=texture(asset[3:]);folder=ART/'fx'
    else:raise ValueError(asset)
    folder.mkdir(exist_ok=True,parents=True)
    im.save(folder/(asset+'.webp'),format='WEBP',quality=94,method=6,exact=True)
if __name__=='__main__':
    if '--all' in sys.argv:
        for kind in COLORS:build('flag_'+kind)
        for kind in SIZE:build('fx_'+kind)
        city(ROOFS)
    else:build(sys.argv[1])
