"""Seasonal paintings, siege heraldry and the Silvermoon shop presentation."""
from pathlib import Path
from PIL import Image,ImageOps
from heraldry_h import glyph,blend,PALETTES
from surface_h import place,frame
from court_insignia_h import Relief,GOLD,SILVER,BRONZE,emblem,medal,battle_pass,gem_sku
from hud_smith_h import hud,components,border

SRC=Path(__file__).resolve().parent/'illustrations/ui6'
ART=Path(__file__).resolve().parents[2]/'public/proto-h/art/ui'


def painting(aid,size):
    with Image.open(SRC/(aid+'.webp')) as im:
        return ImageOps.fit(im.convert('RGB'),size,method=Image.Resampling.LANCZOS)


def pass_product():
    # Folded leather pass cover, raised spine, and a sunken enamel clasp.
    b=Relief((512,256),2)
    for offset,c in ((7,'#473748'),(4,'#886752'),(0,'#b7956c')):
        p=[(44,96+offset),(288,35+offset),(466,110+offset),(224,223+offset)]
        b.poly(p,c,'#3a303d',2)
    b.poly([(46,90),(289,29),(466,104),(226,214)],'#564559','#5c463e',3)
    b.poly([(60,91),(286,39),(447,104),(225,202)],'#6e5673',GOLD[1],2)
    b.poly([(77,92),(285,47),(428,105),(225,193)],'#514956',GOLD[2],1.7)
    b.line([(65,97),(224,192)],'#9c7d73',6)
    for x,y,dir_ in ((103,91,1),(287,54,-1),(225,179,-1),(401,106,1)):
        b.diamond(x,y,6,GOLD)
    im=b.result();place(im,battle_pass('emblem'),(194,57,117,120))
    return im


def title_plate(aid):
    kind=aid.rsplit('_',1)[1];pal={'crown':'gold','slayer':'red','shield':'silver'}[kind]
    sign={'crown':'crown','slayer':'sword','shield':'shield'}[kind]
    c=PALETTES[pal];b=Relief((512,96),2)
    # Split and folded ribbon ends. Quiet centre is reserved for the generated title.
    b.poly([(17,29),(111,22),(118,72),(18,82),(35,55)],c[2],c[3],2)
    b.poly([(495,29),(401,22),(394,72),(494,82),(477,55)],c[2],c[3],2)
    b.poly([(54,23),(458,23),(447,72),(65,72)],c[3],c[1],2.5)
    b.line([(76,27),(436,27)],c[0],1.5);b.line([(77,67),(435,67)],c[2],1.6)
    for x,s in ((61,1),(451,-1)):
        b.diamond(x,48,24,c);b.glyph(sign,pal,(x-13,35,27,26));b.diamond(x+s*30,48,6,c)
    return b.result()


def contents(aid):
    if aid.startswith('ui_hud_') or aid.startswith('ic_btn_') or aid in ('ui_emblem','ui_plate'):
        return hud(aid)
    if aid=='ui_start_bg':return {'':painting(aid,(1280,720))}
    if aid=='ui_kit_loading':return {'':painting(aid,(1920,1080))}
    if aid=='ui_kit_class_card':return {'':painting(aid,(256,384))}
    if aid.startswith('ui_kit_') or aid in ('ui_vip_namebar','ui_siege_wavebar'):
        return components(aid)
    if aid.startswith(('ui_mall_','ui_fest_')):return {'':painting(aid,(960,320))}
    if aid=='ui_siege_banner':return {'':painting(aid,(960,160))}
    if aid=='ui_sku_pass':return {'':pass_product()}
    if aid.startswith('ui_sku_d'):
        n=['60','300','680','1280','3280','6480'].index(aid.removeprefix('ui_sku_d'))
        return {'':gem_sku(n)}
    if aid.startswith('ui_vip_'):return {'':medal(int(aid.rsplit('_',1)[1])).resize((128,128),Image.Resampling.LANCZOS)}
    if aid.startswith('ui_rank_medal_'):return {'':medal(int(aid[-1]),True).resize((128,128),Image.Resampling.LANCZOS)}
    if aid.startswith('ui_title_'):return {'':title_plate(aid)}
    if aid.startswith('ui_pass_'):
        label=aid.rsplit('_',1)[1];n=256 if label=='emblem' else 128
        return {'':battle_pass(label).resize((n,n),Image.Resampling.LANCZOS)}
    raise KeyError(aid)


def build(aid):
    if aid.startswith(('ic_btn_','ui_hud_')):folder='hud'
    elif aid.startswith('ui_mall_') or aid.startswith('ui_sku_'):folder='mall'
    elif aid.startswith(('ui_title_','ui_rank_')):folder='rank'
    elif aid.startswith('ui_fest_'):folder='fest'
    elif aid.startswith('ui_vip_'):folder='vip'
    elif aid.startswith('ui_pass_'):folder='pass'
    elif aid.startswith('ui_siege_'):folder='siege'
    else:folder='kit'
    path=ART/folder;path.mkdir(parents=True,exist_ok=True)
    for suffix,im in contents(aid).items():
        out=path/(aid+suffix+'.webp')
        if im.mode=='RGB':
            limit=(300 if aid=='ui_kit_loading' else 150 if aid=='ui_start_bg' else 90)*1024
            for quality in (89,87,85,82,79,75,69):
                im.save(out,quality=quality,method=6)
                if out.stat().st_size<=limit:break
            if out.stat().st_size>limit:raise ValueError(out)
        else:
            # Preserve the exact alpha profile of sockets, UI cutouts and overlay controls.
            im.save(out,quality=90,method=6,exact=True)
