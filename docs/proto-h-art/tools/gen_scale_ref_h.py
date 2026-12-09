#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate scale_reference_h.json (measured sizes of current primitives + accepted ranges for validate_glb_h.py)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = {}
def e(i, h, fp=None, **k):
    d = {'height': list(h)}
    if fp: d['footprint_max'] = list(fp)
    d.update(k); E[i] = d
# 建築（含所有 Tier 節點，不含 Ruin）
e('bld_main',(5,15),(10.5,10.5),note='Lv8 現行：牆高 7、屋頂頂 12.25、旗桿 15；腳印 8.7²；碰撞 r=3.2')
e('bld_barracks',(2.8,6.5),(7.5,6),r=3.0,current='6×2.4×4')
e('bld_magic',(7,10.5),(5.5,5.5),r=2.6,current='圓柱塔 r1.8–2.2×5＋錐頂＋球，總高約 8.4')
e('bld_ironmine',(2.8,5.5),(5,4.5),r=2.4,current='3.6×2.2×3')
e('bld_lumber',(2.5,5.5),(5,4.5),r=2.4,current='3.6×2×3')
e('bld_quarry',(2.5,5.5),(5,4.5),r=2.4,current='3.6×2×3')
e('bld_shop',(2.8,5.5),(5.5,5),r=2.4,current='4×2.2×3.4')
e('bld_smith',(3,6),(6.2,5.2),r=2.6,current='4.6×2.4×3.8')
e('bld_forge',(3.5,6.5),(6,5.2),r=2.6,current='4.4×2.4×3.8')
e('bld_crystalw',(4.5,7),(5,4.5),r=2.4,current='3.6×2.2×3＋懸浮水晶高 4.6')
e('bld_canteen',(3,6.5),(6.5,5.5),r=2.6,current='5×2.4×4')
e('bld_logi',(2.8,5.5),(5.5,5),r=2.4,current='4×2.2×3.4')
e('bld_dungeon',(3.6,6),(7,5),r=3.0,current='兩柱±1.8、高 3.6、橫樑 4.8 於 y=4')
e('bld_gate',(3,4.5),(4,3),r=1.6,current='兩柱±1.2、高 3.2、環 r1.05')
for L in range(1,6):
    e(f'bld_tower_lv{L}',(4.2,5.2),(3,3),r=1.2,current='圓柱 r1×3.6＋平台 2.6²，總高 4.5')
    e(f'bld_wall_lv{L}',(1.6,2.4),(4.3,0.9),r=0.55,current='4×1.8×0.45，兩端柱高 2.1')
e('bld_con_s',(1.5,4.5),(3.5,3.5),r=1.3); e('bld_con_m',(1.5,4.5),(6,6),r=2.4); e('bld_con_l',(1.5,4.5),(7.5,7.5),r=3.0)
e('bld_ai_base',(5,11),(14,8),current='6×3.2×6 屋＋兩塔 x=±6＋8 m 旗桿')
# 角色
e('hero_knight',(1.7,2.1),(1.8,1.8)); e('hero_mage',(1.7,2.1),(1.8,1.8)); e('hero_archer',(1.7,2.1),(1.8,1.8))
for k in ('shield','bow','spear','mage','healer'): e(f'unit_{k}',(1.6,2.0),(1.5,1.5),current='現行 1.81 m，r=0.4')
e('unit_villager',(1.5,1.9),(1.5,1.5))
e('mob_slime',(0.7,1.2),(1.6,1.6),r=0.5); e('mob_scorpion',(0.9,1.6),(2.4,2.4),r=0.5,note='最終尺寸（已含程式 scale 0.85）')
e('mob_skeleton',(1.6,2.0),(1.7,1.7),r=0.6); e('mob_wolf',(0.9,1.5),(2.4,2.4),r=0.6); e('mob_golem',(2.0,2.8),(3.2,3.2),r=0.95)
e('mob_obsidian',(2.2,3.1),(3.4,3.4),r=1.0,note='最終尺寸（已含程式 scale 1.1）'); e('mob_mercenary',(1.5,1.9),(1.6,1.6),r=0.45)
e('boss_mini_lord',(3.2,4.2),(4.5,4.5),r=1.1); e('boss_crown_colossus',(4.5,5.6),(6,6),r=1.5)
for k in ('winter','spring','hallow','moon'): e(f'boss_fest_{k}',(2.5,4.5),(5,5))
# 道具（樹／岩石／尖岩／石柱請做「一般大小」，隨機縮放我在程式端重調）
e('tree_pine',(3.4,4.6),(3,3),current='幹 1.6＋錐 2.6，頂 3.9'); e('tree_dead',(2.8,4.5),(3,3))
for k in 'abc': e(f'rock_{k}',(0.8,2.2),(3,3))
for k in 'ab': e(f'spire_{k}',(3,5.5),(3,3)); e(f'column_{k}',(3,5),(2.2,2.2))
e('throne_altar',(0.2,1.5),(16,16),current='圓台 r7–7.5，厚 0.3'); e('lair_stones',(0.2,0.8),(6.5,6.5),current='5 顆小石在 r2.6 圓周')
e('flag_territory',(4,5.2),(2,2),current='桿 4.5，旗面 1.3×0.8 於 3.9')
for k in ('wood','stone','iron','crystal'): e(f'node_{k}',(0.8,2.2),(2.5,2.5),r=0.9)
e('chest_dungeon',(0.6,1.3),(1.6,1.6)); e('drop_coin',(0.05,0.4),(0.9,0.9)); e('drop_gear',(0.2,0.8),(1.2,1.2)); e('drop_potion',(0.2,0.7),(0.8,0.8))
e('proj_arrow',(0.0,0.3),(1.2,1.2),current='0.04×0.04×0.75'); e('proj_orb',(0.2,0.7),(0.7,0.7),current='球 r0.2')
# 英雄裝備（原點在握把／掛點，不檢查底部）
for k in ('dagger','long','broad','katana','moon'): e(f'wpn_{k}',(0.9,2.0),(1.0,1.0),current='刀身 1.25（×1.25 縮放）')
for k in ('wstaff','ostaff','cstaff','astaff','mstaff'): e(f'wpn_{k}',(1.4,2.2),(1.0,1.0),current='杖身 1.7')
for k in ('sbow','lbow','cbow','ebow','mbow'): e(f'wpn_{k}',(0.9,1.5),(1.2,1.2),current='弧半徑 0.55')
e('wpn_shield',(0.7,1.0),(1.0,1.0),current='圓盤 r0.42')
for k in ('tcloak','ecloak','mcloak'): e(f'cloak_{k}',(0.7,1.3),(1.0,1.0),current='0.62×0.95')
for k in ('cap','ironhelm','khelm'): e(f'helm_{k}',(0.2,0.6),(0.6,0.6))
ref = {
 'note': '單位公尺。expected.<id>.height = 驗收接受的高度範圍；footprint_max = 水平方向最大邊長上限。r = 現行碰撞半徑。尺寸皆為「最終螢幕尺寸」（已含程式裡的 scale 係數）。',
 'units': {'scale': '1 unit = 1 m', 'up': '+Y', 'forward': '+Z', 'origin': '底部中心（腳印中心、y=0）'},
 'camera': {'type': 'PerspectiveCamera', 'fov_vertical_deg': 45, 'near': 0.5, 'far': 200, 'target_height': 0.8, 'offset_per_zoom': {'up': 13, 'back': 10}, 'zoom_default': 1.3, 'zoom_range': [0.7, 2.0], 'portrait_extra': 1.35, 'pitch_deg_default': 51, 'distance_default_m': 20.7, 'px_per_m_at_900px_height': {'default': 52, 'zoom_0.7': 97, 'zoom_2.0': 34}},
 'lights': {'hemisphere': {'sky': '0xfff2dc', 'ground': '0x8a6a44', 'intensity_day': 1.5, 'intensity_night': 0.65}, 'directional': {'color': '0xffe2b8', 'intensity_day': 2.2, 'intensity_night': 0.45, 'position': [18, 40, 12]}, 'shadows': 'none (blob shadow only)', 'fog': 'Fog(SKY, 34, 80)'},
 'world': {'tile_size_m': 28, 'tiles': '26x26', 'rings': 7, 'regions': 24, 'ground_texture_repeat': 110},
 'ring_colors_rgb_0_1': {'7': [0.56,0.76,0.40], '6': [0.70,0.74,0.44], '5': [0.62,0.58,0.50], '4': [0.78,0.56,0.42], '3': [0.86,0.72,0.50], '2': [0.50,0.46,0.52], '1': [0.42,0.34,0.48]},
 'instancing_caps': {'trees': 1100, 'rocks': 4200, 'spires': 500, 'columns': 400, 'walls': 1000, 'units_on_screen': 80, 'mobs_per_type': 70},
 'expected': E,
}
json.dump(ref, open(os.path.join(ROOT, 'scale_reference_h.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('entries', len(E))
