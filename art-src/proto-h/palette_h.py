"""Build the shared sRGB swatch atlas and its machine-readable index (stdlib only)."""
import json
import struct
import zlib
from pathlib import Path

DEST = Path(__file__).resolve().parents[2] / "public/proto-h/art/palette"

# Ordinary rows interpolate between art-directed endpoints in encoded sRGB.
RAMPS = [
    ("Value", "Neutral ink, lettering-free ornaments and white accents", "ffffff", "181821"),
    ("Heartwood", "Timber, earth and leather", "f1c996", "3a2521"),
    ("Limestone", "Warm cut stone and masonry", "f4e4c8", "48444a"),
    ("Meadow", "Foliage and moss", "e1edaf", "284d46"),
    ("Bullion", "Sand, gilding and sunlit ochre", "fff1ac", "82502b"),
    ("Ember", "Rust, red cloth and flame", "ffbd78", "6d283b"),
    ("Lagoon", "Water, blue enamel and crystal", "c4f3e7", "22465f"),
    ("Amethyst", "Sorcery and violet cloth", "f1d5f4", "442b64"),
    ("Forged", "Steel, iron and silver", "f0f0dc", "384151"),
    ("Linen", "Skin and neutral cloth", "fbe3c1", "77534e"),
    ("Roof", "City skin replacement; roofing only", "", ""),
    ("Luminous", "Glow material; ore, eyes, arcana", "", ""),
    ("Dye ground", "Tint material; neutral ground for runtime colour", "d8d8d6", "a7a7a7"),
    ("Reserve A", "Reserved for future additions", "f6ead7", "e8d7c1"),
    ("Reserve B", "Reserved for future additions", "ebe9f4", "c7c3d8"),
    ("Reserve C", "Reserved for future additions", "e4eddf", "bbcdbf"),
]
SPECIAL = {
    10: "efd58e d9b56a b88849 946338 d78c67 b95e4e 95463f 713943 c4a5df a17cc9 775da7 54447e 91a0af 677888 4c5969 394050".split(),
    11: "fff2a4 ffd070 ffa648 ff772d c6fff1 8ff7ec 56d9ec 38bcee f4d5ff dcb0ff c18cff a375ef fff8dc e3f3ff ddf7ba bbe97d".split(),
}

def colour(row, col):
    if row in SPECIAL:
        return bytes.fromhex(SPECIAL[row][col])
    start, end = [bytes.fromhex(value) for value in RAMPS[row][2:]]
    return bytes(round(a + (b-a)*col/15) for a,b in zip(start,end))

def chunk(kind, data):
    return struct.pack(">I",len(data)) + kind + data + struct.pack(">I",zlib.crc32(kind+data))

def main():
    DEST.mkdir(parents=True,exist_ok=True)
    pixels, swatches = bytearray(), []
    for row, (name, use, *_) in enumerate(RAMPS):
        scan = bytearray([0])
        for col in range(16):
            rgb = colour(row,col)
            scan.extend(rgb * 16)
            swatches.append(dict(row=row, column=col, name=f"{name} {col:02}", use=use, hex="#"+rgb.hex()))
        pixels.extend(scan * 16)
    header = struct.pack(">IIBBBBB",256,256,8,2,0,0,0)
    image = b"\x89PNG\r\n\x1a\n"+chunk(b"IHDR",header)+chunk(b"sRGB",b"\0")+chunk(b"IDAT",zlib.compress(pixels,9))+chunk(b"IEND",b"")
    (DEST/"palette_h.png").write_bytes(image)
    (DEST/"palette_h.json").write_text(json.dumps(dict(size=256, cell_size=16, origin="top left", swatches=swatches),indent=2)+"\n",encoding="utf8", newline="\n")

if __name__ == "__main__":
    main()
