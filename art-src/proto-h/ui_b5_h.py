"""Reproduce Silvermoon v2 inventory art and interface from the shipped masters.

Python 3.10+ with Pillow and NumPy. Each ID has an individual entry point.
Weapon sources in illustrations/ui5 are transparent renders of the corresponding
B2 GLB; render_item_h.object_portrait() can render replacement geometry.
"""
import json, math, sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageOps,ImageColor
import numpy as np
from heraldry_h import glyph,PALETTES,blend
from plate_h_v2 import compose_icon,export_icon,plate
from surface_h import frame,place,surface,map_texture
SRC=Path(__file__).resolve().parent
DEST=SRC.parents[1]/'public/proto-h/art'
ROWS=json.loads((SRC/'ui5_catalog.json').read_text(encoding='utf8'))
ART=SRC/'illustrations/ui5'
SLOTS=dict(weapon='dagger',helm='ironhelm',armor='plate',pants='lpants',boots='iboots',gloves='igloves',ring='rring',earring='sear',necklace='dneck',cloak='tcloak')
STAT={'str':('fist','ember'),'dex':('wing','green'),'int':('book','purple'),'con':('shield','brown'),'hp':('heart','red'),'mp':('water','blue'),'atk':('sword','silver'),'def':('shield','blue'),'hit':('target','gold'),'crit':('spark','ember'),'power':('crest','purple')}
TILE={'wood':('tree','green'),'stone':('mountain','silver'),'iron':('stone','brown'),'crystal':('crystal','purple'),'gold':('coin','gold'),'diamond':('diamond','blue'),'ruin':('castle','purple'),'throne':('throne','gold')}
MARK={'crown':('crown','gold'),'player':('arrow','silver'),'base':('castle','gold'),'ai_base':('fort','red'),'boss':('skull','red'),'lord':('crown','purple'),'ally':('crest','blue'),'flag':('flag','gold'),'siege':('flame','red'),'ruin':('book','purple'),'quest':('arrow','gold')}
BUFF={'dmg':('sword','ember'),'def':('shield','silver'),'aspd':('wing','green'),'eye':('eye','gold'),'evade':('leaf','blue'),'hp':('heart','red')}
RARITY=['#e8e4dc','#5ad85a','#4a9aff','#ff5a4a','#c070ff','#ffc23a','#e9f0ff']
def source(aid):
    path=ART/(aid+'.webp')
    if not path.exists():raise FileNotFoundError(f'Illustration required: {path}')
    return Image.open(path).convert('RGBA')
def plate_art(aid):
    if aid.startswith('ic_buff_'):
        return glyph(*BUFF[aid.removeprefix('ic_buff_')]),'equipment'
    if (ART/(aid+'.webp')).exists():im=source(aid)
    else:
        # The legacy neutral PNG remains separately available byte-for-byte.
        legacy=(DEST/ROWS[aid]['path']).with_suffix('.png')
        if not legacy.exists():raise FileNotFoundError(aid)
        im=Image.open(legacy).convert('RGBA')
    color='resource' if aid.startswith('ic_res_') else 'equipment'
    if aid.startswith('ic_sk_'):color={'k':'knight','m':'mage','a':'ranger'}[aid.split('_')[2]]
    return im,color
def save(im,out,cap=None,opaque=False,lossless=False):
    out.parent.mkdir(parents=True,exist_ok=True)
    if opaque:im=im.convert('RGB')
    for q in (91,86,80,75,67,56):
        im.save(out,format='WEBP',quality=q,method=5,lossless=lossless,exact=True)
        if cap is None or out.stat().st_size<=cap*1024:return
    raise ValueError(f'Size budget exceeded: {out}')
def canvas_glyph(size,token):
    return place(Image.new('RGBA',size),glyph(*token),(max(1,size[0]*.04),max(1,size[1]*.04),size[0]*.92,size[1]*.92))
def backdrop(aid,size):
    im=ImageOps.fit(source(aid).convert('RGB'),size,method=Image.Resampling.LANCZOS)
    if aid.startswith('ui_bg_'):
        # Confine important local contrast to the left, but preserve wall / room texture on right.
        rgb=np.array(im,dtype=float);w,h=size;x=np.linspace(0,1,w)[None,:,None]
        mask=np.clip((x-.34)/.31,0,1);mask=mask*mask*(3-2*mask)
        dim=rgb*.59+np.array([14,16,22]);rgb=rgb*(1-mask)+dim*mask
        return Image.fromarray(np.uint8(np.clip(rgb,0,255)))
    return im
def larger_map(size,mini):
    w,h=size; im=frame(size,'gold',.054 if not mini else .098,'wood',level=4)
    d=ImageDraw.Draw(im); inset=(53 if mini else 41); outline=(inset-5,inset-5,w-inset+4,h-inset+4)
    d.rounded_rectangle(outline,radius=11,fill='#1b222d',outline='#ad9572',width=2)
    d.rounded_rectangle((inset,inset,w-inset-1,h-inset-1),radius=8,fill=(0,0,0,0))
    locations=[(.11,.11),(.89,.11),(.11,.89),(.89,.89)] if mini else [(.024,.036),(.976,.036),(.024,.964),(.976,.964)]
    for j,(xx,yy) in enumerate(locations):
        length=int(min(size)*(.105 if mini else .031));place(im,glyph('diamond','blue'),(w*xx-length/2,h*yy-length/2,length,length))
    return im
def bag_panel(size):
    im=surface(size,'walnut');w,h=size;split=int(w*.39);d=ImageDraw.Draw(im)
    leather=surface((w-split-30,h-56),'leather');im.alpha_composite(leather,(split+7,28))
    for x in (19,split-2,w-21):d.line((x,21,x,h-22),fill='#ac956c',width=3)
    for y in range(49,h-44,13):d.line((split+14,y,split+14,y+6),fill='#867c6b',width=1)
    for y in (22,h-25):d.line((18,y,w-19,y),fill='#93846d',width=3)
    im.alpha_composite(frame(size,'gold',.019,level=3))
    return im.convert('RGB')
def render(aid):
    row=ROWS[aid];out=DEST/row['path'];size=tuple(row['size'])
    if aid.startswith(('ic_eq_','ic_it_','ic_sk_','ic_res_','ic_buff_')):
        art,family=plate_art(aid);export_icon(compose_icon(art,family),out);return
    if aid.startswith('ui_bg_') or aid.startswith('ui_inv_doll_bg_'):
        save(backdrop(aid,size),out,120 if aid.startswith('ui_bg_') else None,opaque=True);return
    if aid.startswith('ic_slot_'):
        obj=source('ic_eq_'+SLOTS[aid[8:]]); surf=Image.new('RGBA',obj.size,'#6a6050');surf.putalpha(obj.getchannel('A'))
        im=place(Image.new('RGBA',size),surf,(4,4,size[0]-8,size[1]-8))
    elif aid.startswith('ic_stat_'):im=canvas_glyph(size,STAT[aid[8:]])
    elif aid.startswith('ic_tile_'):im=canvas_glyph(size,TILE[aid[8:]])
    elif aid.startswith('ic_map_'):im=canvas_glyph(size,MARK[aid[7:]])
    elif aid.startswith('ui_map_tile_'):
        save(map_texture(int(aid[-1])),out,opaque=True,lossless=True);return
    elif aid.startswith('ui_map_frame_'):im=larger_map(size,aid.endswith('mini'))
    elif aid=='ui_map_compass':im=canvas_glyph(size,('compass','gold'))
    elif aid.startswith('ui_frame_q'):im=frame(size,RARITY[int(aid[-1])],.058+int(aid[-1])*.0025,level=int(aid[-1]))
    elif aid=='ui_inv_panel_bg':save(bag_panel(size),out,110,opaque=True);return
    elif aid=='ui_inv_slot' or aid=='ui_inv_slot_locked':
        im=frame(size,'brown',.066,'leather')
        if aid.endswith('locked'):place(im,glyph('lock','brown'),(24,23,48,50))
        save(im,out,opaque=True);return
    elif aid=='ui_inv_slot_sel':im=frame(size,'gold',.087,level=5)
    elif aid=='ui_inv_cp_badge':
        im=frame(size,'gold',.087,'leather',level=4);place(im,glyph('crest','gold'),(11,11,68,70))
    else:raise KeyError(aid)
    save(im,out)
if __name__=='__main__':
    for aid in sys.argv[1:] or ROWS:render(aid)
