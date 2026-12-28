"""Shared opaque, beveled icon plate. Source coordinates are 256 square."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps, ImageFilter
from math import sin, cos, pi
ROOT=Path(__file__).resolve().parents[2]
COLORS={
 "resource":("#bfa55e","#5b4029","#322b28","#dbc686","#715637"),
 "equipment":("#a29a83","#554d43","#343337","#cdbb93","#625c51"),
 "knight":("#7597aa","#324961","#27384b","#b5b8ac","#566b78"),
 "mage":("#9c80aa","#513b66","#35283e","#c3a1b8","#755a82"),
 "ranger":("#829e75","#355644","#253b34","#b7bc8e","#536c57"),
}
def plate(kind):
    top,shade,under,highlight,edge=COLORS[kind]
    im=Image.new("RGBA",(512,512)); d=ImageDraw.Draw(im)
    for box,r,fill in [(0,58,under),(3,56,highlight),(9,50,edge),(14,46,under),(17,44,top),(21,41,shade)]:
        d.rounded_rectangle((box,box,511-box,511-box),radius=r,fill=fill)
    # Engraved corner brackets and diagonal facets; the playable center stays quiet.
    for i in range(4):
        corner=Image.new("RGBA",im.size); pd=ImageDraw.Draw(corner)
        pd.polygon([(27,96),(27,46),(44,29),(96,29),(79,36),(49,36),(36,48),(36,76)],fill=top)
        pd.line([(39,61),(39,48),(48,39),(62,39)],fill=highlight,width=3)
        pd.polygon([(48,46),(52,50),(48,54),(44,50)],fill=highlight)
        im.alpha_composite(corner.rotate(90*i))
    return im.resize((256,256),Image.Resampling.LANCZOS)
