# -*- coding: utf-8 -*-
# gen_v2_overlay.py — v2（全量製作）覆蓋層：由 gen_spec_h.py 在輸出前 exec。
# 1) 提高 3D 預算（角色、怪、王、道具）  2) 補遊戲用到但 CSV 缺的資產  3) 把批次重排為 B1（PR#9 修正）+ B2–B6
import re, json, os
M = 'models'
# ------------------------------------------------------------------ 1. 新增 3D 道具（樹、石、地表裝飾）
DEC = [
 # id, 名稱, 優先, 說明
 ('tree_oak_a','橡樹 A（闊葉）','P1','新手平原／林地主力樹：圓潤分層樹冠（3–4 團）、粗樹幹與樹根；葉＝Leaf 材質、幹＝Atlas。總高 4–5 m'),
 ('tree_oak_b','橡樹 B（大樹）','P1','比 A 更寬大、樹冠不對稱，可有一根粗枝；總高 5–6.5 m'),
 ('tree_pine_b','杉樹（高瘦）','P1','三層錐形樹冠＋樹幹，比 tree_pine 瘦長；總高 4.5–6 m'),
 ('tree_birch','白樺','P2','白幹＋黑斑、疏朗小樹冠；總高 3.5–5 m'),
 ('tree_palm','棕櫚（蠍沙丘）','P2','彎曲樹幹＋放射狀葉片（Leaf）；總高 4–5 m'),
 ('tree_dead_b','枯樹 B','P2','與 tree_dead 不同剪影：分叉多、有一根斷枝；骷髏荒原／狼嚎峽谷用'),
 ('cactus_a','仙人掌 A','P2','蠍沙丘：主幹＋2 臂，圓潤、有刺點；高 1.5–2.5 m'),
 ('cactus_b','仙人掌 B（球狀）','P2','蠍沙丘：矮圓球團簇＋小花；高 0.5–0.9 m'),
 ('bush_a','灌木 A','P1','圓團灌木，3 球疊合＋小果點；高 0.8–1.2 m；Leaf 材質'),
 ('bush_b','灌木 B（開花）','P2','同上但帶彩色小花（色盤第 8 列暖色點）'),
 ('grass_tuft','草叢','P1','一叢 5–8 片草葉，高 0.4–0.7 m，Leaf 材質；大量 Instanced 撒在平原（遊戲會隨機旋轉／縮放）'),
 ('flower_patch','花叢','P2','草叢＋3–5 朵小花；高 0.4–0.6 m'),
 ('mushroom_cluster','蘑菇叢','P3','2–3 朵紅帽白點蘑菇；高 0.3–0.6 m'),
 ('stump','樹墩（裝飾）','P2','年輪切面＋根；高 0.5 m'),
 ('log_pile','原木堆（裝飾）','P2','3–4 根原木，與 node_wood 不同（不可採集）'),
 ('rock_d','岩石 D（扁平石板）','P1','與 A/B/C 剪影不同：扁平、有層理；寬 1.5–2.5 m、高 0.5–0.9 m'),
 ('rock_e','岩石 E（苔蘚岩）','P1','頂面長苔（Leaf 色塊），新手平原／林地用；寬約 1.5 m'),
 ('rock_f','岩石 F（岩塊群）','P2','3 塊大小岩疊在一起的群組；寬 2–3 m'),
 ('rock_sand','砂岩（蠍沙丘）','P2','暖黃風蝕岩，帶橫向紋；寬 1.5–2.5 m'),
 ('rock_dark','黑岩（黑曜深淵）','P2','黑紫色稜面岩，邊緣帶一點 Glow 紫光；寬 1.5–2.5 m'),
 ('pebbles','碎石堆','P1','5–8 顆小石，貼地散落，總寬約 1 m'),
 ('boulder_big','巨石','P2','高 2.5–3.5 m 的大圓石，有碰撞 r≈1.6；稀有地標用'),
 ('bone_pile','骨堆（骷髏荒原）','P2','頭骨＋肋骨＋散骨，約 1.2 m'),
 ('ribcage','巨獸肋骨','P2','半埋在地的巨大肋骨拱，高 2.5 m；骷髏荒原地標'),
 ('crystal_deco','裝飾水晶簇','P2','3–5 根不同高的晶柱（Glow），高 0.8–2 m；巨石遺跡／黑曜深淵'),
 ('ruin_arch','斷裂石拱門','P2','巨石遺跡地標：半塌拱門，寬 4 m、高 4.5 m，碰撞用 2 根柱'),
 ('ruin_wall','殘牆','P2','斷牆片段，長 3–4 m、高 1.2–2 m，有缺口與青苔'),
 ('obsidian_shard','黑曜石尖晶','P2','黑底紫邊的尖晶叢，高 1–2.5 m；黑曜深淵'),
 ('signpost','路標','P3','木製路標牌（無文字），高 1.6 m；領地邊界可用'),
]
for id,zh,pr,note in DEC:
    add('3D 地圖道具',id,zh,id,'3D',pr,'B4','≤600 tris','新畫',note+'。需含 LOD1 節點；Instanced 用。',f'{M}/props/{id}.glb')
# ------------------------------------------------------------------ 2. 新增 2D：背包／商店／地圖／HUD／開始畫面
IC='128×128 WebP'
def a2(cat,id,zh,code,pr,spec,note='',path=''):
    add(cat,id,zh,code,'2D',pr,'B5',spec,'新畫',note,path)
# 背包
a2('2D 背包介面','ui_inv_panel_bg','背包面板底圖（暗木＋皮革質感）','renderInv #pInv','P1','1024×768 WebP（不透明，≤110 KB）','左側 40% 留給裝備人偶、右側 60% 留給格子與屬性；中間不放高對比花紋，字要讀得清楚。四角有金屬包角','ui/inv/ui_inv_panel_bg.webp')
for k,zh in (('knight','騎士'),('mage','法師'),('archer','弓箭手')):
    a2('2D 背包介面',f'ui_inv_doll_bg_{k}',f'裝備人偶舞台・{zh}','#dollC 背後','P1','384×512 WebP（不透明）',f'角色站台（石台＋職業色光暈）；中間留空給 3D 角色（遊戲用 hero_{k}.glb 即時渲染）',f'ui/inv/ui_inv_doll_bg_{k}.webp')
a2('2D 背包介面','ui_inv_slot','裝備／背包格（空）','cellH','P1','96×96 WebP（不透明，9-slice 邊 16 px）','深色凹槽＋金屬細框；稀有度框（ui_frame_q*）會疊在上面','ui/inv/ui_inv_slot.webp')
a2('2D 背包介面','ui_inv_slot_sel','格子選取框','invSel','P1','96×96 WebP（透明）','金色發光邊框','ui/inv/ui_inv_slot_sel.webp')
a2('2D 背包介面','ui_inv_slot_locked','格子鎖定','locked cell','P2','96×96 WebP（不透明）','','ui/inv/ui_inv_slot_locked.webp')
a2('2D 背包介面','ui_inv_cp_badge','戰力徽章底圖','cpBox','P2','256×96 WebP（透明，無字）','','ui/inv/ui_inv_cp_badge.webp')
for k,zh in (('weapon','武器'),('helm','頭盔'),('armor','盔甲'),('pants','褲子'),('boots','鞋子'),('gloves','手套'),('ring','戒指'),('earring','耳環'),('necklace','項鍊'),('cloak','披風')):
    a2('2D 背包介面',f'ic_slot_{k}',f'空欄位提示・{zh}','SLOTS.'+k+'（ghostIcon）','P1','64×64 WebP（透明）','單色剪影（暗金 #6a6050）；目前遊戲用程式畫的簡陋圖示',f'ui/inv/ic_slot_{k}.webp')
for k,zh in (('str','力量 STR'),('dex','敏捷 DEX'),('int','智力 INT'),('con','體質 CON'),('hp','生命'),('mp','魔力'),('atk','攻擊'),('def','防禦'),('hit','命中'),('crit','暴擊'),('power','戰力')):
    a2('2D 背包介面',f'ic_stat_{k}',f'屬性圖示・{zh}','ATTR_N / statG','P2','64×64 WebP（透明）','在 24 px 下可辨識',f'ui/inv/ic_stat_{k}.webp')
# 遷城捲軸（ITEMS 以外的消耗品）
a2('2D 圖示・道具','ic_it_reloc','遷城卷軸','S.cons.reloc','P1',IC+'（不透明底板 alpha 255）','與 ic_it_home 同系列但不同色（藍紫）','icons/items/ic_it_reloc.webp')
# 商店／面板背景
for id,zh,code,note in [('shop','商店（藥水）','openShop id=pot','貨架＋藥水瓶＋櫃檯，暖黃木調'),('smith','武器店','openShop id=gear','**使用者回報現在背景太普通**：做成有武器架、鐵砧、牆上掛劍／盾／弓的鍛造鋪內景，要有景深與暖色爐光'),('forge','鐵匠鋪（強化）','openForge','熔爐、鐵錘、火光，橘紅色調'),('mage','魔法店（技能三選一）','openMage','高塔內部、書架、水晶球、紫色魔光'),('barracks','兵營','barracksH','練兵場一角：木欄、兵器架、軍旗'),('town','城鎮管理','renderTown','俯瞰小鎮（淡化，作為半透明背景）'),('build','建造選單','renderBuild','工地／藍圖桌'),('dungeon','地下城','pDun','幽暗石窟入口'),('dead','死亡畫面','pDead','暗色、倒下的劍，中央留空')]:
    a2('2D 面板背景',f'ui_bg_{id}',f'面板背景・{zh}',code,'P1' if id in ('smith','shop','forge','mage','barracks') else 'P2','960×540 WebP（不透明，≤120 KB）',note+'。**中央與右側 60% 要低對比（文字會疊上去）**，主視覺偏左或偏上；不畫字。',f'ui/bg/ui_bg_{id}.webp')
# 小地圖／大地圖
a2('2D 地圖介面','ui_map_frame_mini','小地圖外框','#mm minimap','P1','256×256 WebP（透明，中央鏤空 150 px 圓角方）','金屬＋寶石角飾，內緣陰影；要壓住遊戲內粗糙的方格地圖（遊戲同時換成下面的 ui_map_tile_r*）','ui/map/ui_map_frame_mini.webp')
a2('2D 地圖介面','ui_map_frame_big','大地圖外框','drawBigMap','P1','1024×768 WebP（透明，中央鏤空）','羊皮紙＋金屬邊的地圖桌風格','ui/map/ui_map_frame_big.webp')
a2('2D 地圖介面','ui_map_compass','指北針','minimap','P2','128×128 WebP（透明）','','ui/map/ui_map_compass.webp')
for ring,zh,hexc in [(7,'新手平原','#8ec266'),(6,'蠍沙丘','#b3bd70'),(5,'骷髏荒原','#9e9480'),(4,'狼嚎峽谷','#c78f6b'),(3,'巨石遺跡','#dbb880'),(2,'黑曜深淵','#807585'),(1,'巨像王座','#6b577a')]:
    a2('2D 地圖介面',f'ui_map_tile_r{ring}',f'地圖地塊紋理・{zh}','TILE_FILL / drawBigMap','P1','64×64 WebP（不透明，四向無縫）','小地圖／大地圖每個地塊的底紋（草點、沙紋、碎石…），低對比；平均色約 '+hexc+'（±8%）；擁有者顏色會疊在上面',f'ui/map/ui_map_tile_r{ring}.webp')
for id,zh,note in [('player','玩家箭頭','會旋轉；白＋黑邊'),('base','主城圖示','現行 castleIcon（脈動）'),('ai_base','AI 基地','Tint 上色'),('boss','皇冠王／守護者標記','紅色圓＋白邊'),('lord','區域領主標記','紫色皇冠'),('ally','我方部隊點','小圖'),('flag','領地旗點','金框'),('siege','圍城警示','紅色'),('ruin','遺跡標記','紫色'),('quest','任務目標指引','金色箭頭')]:
    a2('2D 地圖介面',f'ic_map_{id}',f'地圖標記・{zh}','drawMinimap / drawBigMap','P2','48×48 WebP（透明）',note,f'ui/map/ic_map_{id}.webp')
# HUD
for id,zh,sz,note in [('portrait_frame','玩家頭像框','160×160 透明','HUD 左上圓形頭像外框（職業色可由程式 Tint）'),('skillslot','技能欄位框','112×112 透明','HUD 下方 1–4 技能鍵，含鎖定／冷卻／可用三態（3 張）'),('potslot','藥水欄位框','112×112 透明','HUD 下方 5–8 藥水鍵'),('bar_hp','血條外框＋填色','256×32 透明','紅色'),('bar_mp','魔力條','256×32 透明','藍色'),('bar_exp','經驗條','256×16 透明','金色'),('auto_btn','掛機按鈕','128×128 透明（開／關 2 態）','右下「掛機」'),('joy_base','虛擬搖桿底座','256×256 透明','觸控'),('joy_knob','虛擬搖桿把手','128×128 透明','觸控')]:
    a2('2D HUD',f'ui_hud_{id}',zh,'index.html HUD','P1' if id in ('portrait_frame','skillslot','potslot','bar_hp','bar_mp') else 'P2',sz+' WebP',note,f'ui/hud/ui_hud_{id}.webp')
for id,zh in [('build','建造'),('map','地圖'),('troops','部隊'),('bag','背包'),('town','城鎮'),('mall','商城'),('settings','設定'),('recall','全軍召回'),('gather','全軍集結')]:
    a2('2D HUD',f'ic_btn_{id}',f'按鈕圖示・{zh}','右上選單','P1','64×64 WebP（透明）','24–32 px 要能辨識；取代現在的純文字按鈕',f'ui/hud/ic_btn_{id}.webp')
a2('2D 介面套件','ui_start_bg','開始／職業選擇畫面背景','#pStart','P1','1280×720 WebP（不透明，≤150 KB）','銀月大陸遠景（城堡、月亮、山脈）；中下方留空給職業卡','ui/kit/ui_start_bg.webp')
a2('2D 介面套件','ui_emblem','銀月徽記（無文字）','title','P1','512×512 WebP（透明）','新月＋劍／盾，金銀色；做遊戲 icon 與開始畫面標誌','ui/kit/ui_emblem.webp')
a2('2D 介面套件','ui_plate','圖示共用底板（5 色）','icon plate','P1','128×128 WebP ×5（道具灰褐／技能藍(騎士)／紫(法師)／綠(弓)／資源暖黃）','所有 ic_* 的共用底板（圓角方形、不透明 alpha 255、四角透明），其他圖示先畫在底板上再輸出','ui/kit/ui_plate.webp')

for id,zh in (('shield','盾兵'),('bow','弓兵'),('spear','槍兵'),('mage','法師兵'),('healer','治療兵'),('villager','村民')):
    add('2D 頭像',f'ptr_unit_{id}_p',f'{zh}（晉升後）','兵營面板（晉升單位）','2D','P1' if id!='villager' else 'P3','B1' if id=='shield' else 'B2','256×256 WebP（透明）；用 Promoted_Add 顯示後渲染；不重畫'+('；villager 無晉升，此項可略' if id=='villager' else ''),path=f'icons/portraits/ptr_unit_{id}_p.webp')
# ------------------------------------------------------------------ 3. 三角面範圍（min,max）與骨頭
TRI = {}
def T(ids, mn, mx):
    for i in ids: TRI[i] = (mn, mx)
T(['hero_knight','hero_mage','hero_archer'], 3500, 7000)
T(['unit_shield','unit_bow','unit_spear','unit_mage','unit_healer'], 2000, 4000)
T(['unit_villager'], 1500, 3000)
T(['mob_slime'], 600, 1200); T(['mob_scorpion','mob_wolf'], 1500, 3000); T(['mob_skeleton','mob_golem','mob_mercenary'], 2000, 4000); T(['mob_obsidian'], 2200, 4500)
T(['boss_mini_lord'], 4500, 9000); T(['boss_crown_colossus'], 7000, 14000); T(['boss_fest_winter','boss_fest_spring','boss_fest_hallow','boss_fest_moon'], 4500, 9000)
for r in ROWS:
    i = r['id']
    if i.startswith('wpn_'): TRI[i] = (150, 900)
    elif i.startswith('cloak_'): TRI[i] = (150, 800)
    elif i.startswith('helm_'): TRI[i] = (150, 900)
    elif i.startswith('tree_'): TRI[i] = (250, 600)
    elif i.startswith('cactus_'): TRI[i] = (100, 350)
    elif i.startswith('bush_'): TRI[i] = (100, 350)
    elif i.startswith('rock_') or i in ('boulder_big',): TRI[i] = (150, 600) if i == 'boulder_big' else (80, 300)
    elif i in ('pebbles','obsidian_shard','spire_a','spire_b'): TRI[i] = (40, 300)
    elif i.startswith('column_'): TRI[i] = (80, 350)
    elif i in ('grass_tuft','flower_patch'): TRI[i] = (30, 150)
    elif i in ('mushroom_cluster','stump','log_pile'): TRI[i] = (50, 250)
    elif i in ('bone_pile',): TRI[i] = (80, 300)
    elif i in ('ribcage','crystal_deco'): TRI[i] = (100, 500)
    elif i in ('ruin_arch',): TRI[i] = (200, 700)
    elif i in ('ruin_wall',): TRI[i] = (100, 400)
    elif i == 'signpost': TRI[i] = (40, 200)
    elif i.startswith('node_'): TRI[i] = (200, 700)
    elif i == 'chest_dungeon': TRI[i] = (300, 900)
    elif i == 'drop_coin': TRI[i] = (40, 200)
    elif i in ('drop_gear','drop_potion'): TRI[i] = (60, 250)
    elif i.startswith('proj_'): TRI[i] = (30, 150)
    elif i == 'throne_altar': TRI[i] = (500, 2200)
    elif i == 'lair_stones': TRI[i] = (100, 500)
    elif i == 'flag_territory': TRI[i] = (80, 350)
    elif i.startswith('bld_tower'): TRI[i] = (150, 800)
    elif i.startswith('bld_wall'): TRI[i] = (30, 250)
    elif i.startswith('bld_con'): TRI[i] = (150, 600)
    elif i == 'bld_main': TRI[i] = (1200, 6000)
    elif i.startswith('bld_'):
        m = re.match(r'≤(\d+) tris', r['budget']); TRI[i] = (700, int(m.group(1)) if m else 3000)
ROW = {r['id']: r for r in ROWS}
for i,(mn,mx) in TRI.items():
    r = ROW.get(i)
    if not r or r['type'] != '3D': continue
    b = r['budget']
    if re.match(r'≤\d+ tris', b): b = re.sub(r'^≤\d+ tris', f'≤{mx} tris（下限 {mn}）', b, count=1)
    else: b = f'≤{mx} tris（下限 {mn}）；' + b
    b = b.replace('≤20 骨','≤28 骨').replace('≤24 骨','≤32 骨').replace('≤16 骨','≤24 骨')
    r['budget'] = b
BONES = {'hero':28,'unit':28,'mob':24,'boss':32}
# 角色／怪／王必須含 LOD1
for r in ROWS:
    if r['category'] in ('3D 英雄','3D 士兵','3D 怪物','3D 王') and 'LOD1' not in r['budget']: r['budget'] += '；含 LOD1 節點（≤30% 三角面，遠距離用）'
# ------------------------------------------------------------------ 4. 特別備註
n = ROW.get('bld_shop')
if n: n['notes'] = '⚠ 使用者回報：?art=new 預覽裡商店「Lv1 看起來完全是另一個醜東西」。原因＝預覽只接了 4 棟建築（主基地／兵營／魔法店／鐵礦廠），**商店還沒有模型，所有等級都顯示舊的綠色屋頂方塊**。這次請做出完整商店，T1／T2／T3 必須一眼看得出是同一棟（同腳印、同屋頂形狀、同招牌位置，只加建）。 ' + n['notes']
for i,nt in (('ic_sk_k_bash','使用者點名：重擊'),('ic_sk_k_charge','使用者點名：衝鋒斬（口述「衝擊」）'),('ic_sk_k_sever','使用者點名：斷筋斬（口述「斷金斬」）'),('ic_sk_k_judge','使用者點名：審判之劍')):
    if i in ROW: ROW[i]['notes'] = nt + '；' + ROW[i]['notes'] if ROW[i]['notes'] else nt
for r in ROWS:
    if r['category'] in ('2D 圖示・技能','2D 圖示・裝備','2D 圖示・道具','2D 圖示・資源','2D 圖示・增益'):
        if r['id'].startswith('ic_') and '底板' not in r['budget']: r['budget'] = '128×128 WebP（不透明底板，alpha 255；另輸出 256×256 的 _256 版）；畫在共用底板 ui_plate 上；32 px 可辨識；不畫字'
        if r['id'].startswith('ic_eq_') and r['id'][6:] in ('dagger','long','broad','katana','moon','wstaff','ostaff','cstaff','astaff','mstaff','sbow','lbow','cbow','ebow','mbow'): r['notes'] = (r['notes']+'；' if r['notes'] else '') + '請直接用對應的 wpn_* GLB 渲染（同一視角：45° 斜放），保持 3D 與圖示一致'
# ------------------------------------------------------------------ 5. 批次重排
BN = {'B1':'B1 修正（PR #9 退回項）','B2':'B2 角色、兵種、英雄裝備','B3':'B3 怪物、王、全部建築','B4':'B4 地圖道具、樹石、地形','B5':'B5 圖示、背包介面、商店背景、地圖介面','B6':'B6 HUD、介面套件、商城、活動、外觀、特效'}
def bt(r):
    i, c = r['id'], r['category']
    if r['batch'] == 'B1': return 'B1'
    if c in ('3D 英雄','3D 士兵','3D 英雄裝備') or i.startswith('ptr_unit_') or i.startswith('ptr_hero_'): return 'B2'
    if c in ('3D 怪物','3D 王','3D 建築') or i.startswith('ptr_mob_') or i.startswith('ptr_boss_') or i.startswith('ptr_bld_'): return 'B3'
    if c in ('3D 地圖道具','2D 地形'): return 'B4'
    if c in ('2D 商城UI','2D 外觀','2D 特效貼圖','2D HUD','2D 介面套件'): return 'B6'
    return 'B5'
for r in ROWS: r['batch'] = bt(r)
# 頭像規則
for r in ROWS:
    if r['category'] == '2D 頭像': r['budget'] = r['budget'].replace('不重畫','不重畫；**主體需佔畫面 80–90%（半身／近景裁切，非全身小人）**')
# ------------------------------------------------------------------ 6. 輸出給驗收腳本與規格
json.dump({'note':'id -> [min_tris, max_tris]（由 gen_spec_h.py 產生；validate_glb_h.py 讀取）','bones_max':BONES,'tris':{k:list(v) for k,v in TRI.items()}}, open(os.path.join(ROOT,'tri_budget_h.json'),'w',encoding='utf8'), ensure_ascii=False, indent=1)
_bc = collections.OrderedDict()
for r in ROWS:
    d = _bc.setdefault(r['batch'], collections.Counter()); d['n'] += 1; d['glb'] += 1 if (r['type']=='3D' and r['path'].endswith('.glb')) else 0; d['2d'] += 1 if r['type']=='2D' else 0; d[r['priority']] += 1
BATCHSUM = '| 批次 | 內容 | 項目數 | GLB | 2D 圖 | P1 | P2 | P3 |\n|---|---|---:|---:|---:|---:|---:|---:|\n'
for k in sorted(_bc): BATCHSUM += f"| {k} | {BN.get(k,k)} | {_bc[k]['n']} | {_bc[k]['glb']} | {_bc[k]['2d']} | {_bc[k]['P1']} | {_bc[k]['P2']} | {_bc[k]['P3']} |\n"
BATCHSUM += f"| **合計** | | **{len(ROWS)}** | **{sum(v['glb'] for v in _bc.values())}** | **{sum(v['2d'] for v in _bc.values())}** | | | |\n"
json.dump({k:dict(v) for k,v in _bc.items()}, open('/tmp/_batch_counts_h.json','w'), ensure_ascii=False, indent=1)
