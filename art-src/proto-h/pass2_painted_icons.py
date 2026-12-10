"""Build Pass 2 icons from the painted alpha masters and checked-in UI plates. Requires Pillow."""
from pathlib import Path
from PIL import Image,ImageFilter
ROOT=Path(__file__).resolve().parents[2]
SOURCE=Path(__file__).parent/'painted_h'
RESAMPLE=Image.Resampling.LANCZOS
def build(file):
    name=file.stem
    with Image.open(file) as src:
        art=src.convert('RGBA')
        bbox=art.getchannel('A').point(lambda a:255 if a>=16 else 0).getbbox()
        if not bbox:raise ValueError(f'Empty master {name}')
        art=art.crop(bbox)
    if name=='sbow':
        # Show the short bow laid across the slot so its compact arc and string read together.
        art=art.rotate(55,Image.Resampling.BICUBIC,expand=True)
        art=art.crop(art.getchannel('A').getbbox())
    tile=name.startswith('ic_tile_');resource=name.startswith('ic_') and not tile
    if tile:
        out=Image.new('RGBA',(256,256))
    else:
        plate='resource' if resource else 'equipment'
        path=SOURCE/(plate+'-plate.webp')
        with Image.open(path) as p:frame=p.convert('RGBA').resize((256,256),RESAMPLE)
        out=Image.new('RGBA',(256,256),'#4e3925' if resource else '#353339')
        out.alpha_composite(frame)
    art.thumbnail((226,226) if tile else (218,218),RESAMPLE)
    pos=((256-art.width)//2,(256-art.height)//2)
    out.alpha_composite(art,pos)
    group='tiles' if tile else ('res' if resource else 'items')
    id=name if tile or resource else 'ic_eq_'+name
    dest=ROOT/'public/proto-h/art/icons'/group
    dest.mkdir(parents=True,exist_ok=True)
    for size in ((64,) if tile else (128,256)):
        suffix='_256' if size==256 else ''
        im=out.resize((size,size),RESAMPLE)
        if not tile:im=im.convert('RGB')
        im.save(dest/f'{id}{suffix}.webp',format='WEBP',quality=95,alpha_quality=100,method=6,exact=True)
if __name__=='__main__':
    for p in sorted(SOURCE.glob('*.png')):build(p)
