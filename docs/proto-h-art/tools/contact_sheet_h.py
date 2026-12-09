#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""contact_sheet_h.py — 把一批預覽圖（PNG／WebP）拼成一張接觸表，每格標註檔名（ID）。純 PIL。
用法：python3 contact_sheet_h.py out.png file1.png file2.webp ... [--cols 5] [--cell 256] [--title batch-1]
灰底、每格下方印檔名（去副檔名）。遊戲鏡頭預覽請加 --bg checker 以顯示透明。"""
import sys, os, argparse
from PIL import Image, ImageDraw, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('files', nargs='+')
ap.add_argument('--cols', type=int, default=5); ap.add_argument('--cell', type=int, default=256); ap.add_argument('--title', default='')
ap.add_argument('--bg', default='gray', choices=['gray', 'checker'])
a = ap.parse_args()
cell, cols = a.cell, a.cols; pad = 8; lab = 22; top = 30 if a.title else 0
rows = (len(a.files) + cols - 1) // cols
W = cols * (cell + pad) + pad; H = top + rows * (cell + lab + pad) + pad
sheet = Image.new('RGB', (W, H), (58, 58, 64)); d = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype('DejaVuSans.ttf', 13)
except Exception: font = ImageFont.load_default()
if a.title: d.text((pad, 8), a.title, fill=(240, 240, 240), font=font)
def checker(n):
    im = Image.new('RGB', (n, n), (90, 90, 96)); p = im.load()
    for y in range(n):
        for x in range(n):
            if ((x // 16) + (y // 16)) % 2: p[x, y] = (110, 110, 116)
    return im
for i, f in enumerate(a.files):
    r, c = divmod(i, cols); x = pad + c * (cell + pad); y = top + pad + r * (cell + lab + pad)
    tile = checker(cell) if a.bg == 'checker' else Image.new('RGB', (cell, cell), (84, 84, 90))
    try:
        im = Image.open(f).convert('RGBA'); im.thumbnail((cell, cell)); tile.paste(im, ((cell - im.width) // 2, (cell - im.height) // 2), im)
    except Exception as e: d.text((x + 4, y + 4), 'ERR ' + str(e)[:30], fill=(255, 120, 120), font=font)
    sheet.paste(tile, (x, y)); d.text((x, y + cell + 3), os.path.splitext(os.path.basename(f))[0][:34], fill=(230, 230, 230), font=font)
sheet.save(a.out); print('saved', a.out, sheet.size)
