#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate art-assets-h.csv and the asset tables in ART_SPEC_H.md for 銀月大陸 proto-h.
Run: python3 tools/gen_spec_h.py   (from the folder that contains tools/)
Inventory source of truth: /workspace/proto-h-dev/src10out/main.js (assembled from src10)."""
import csv, os, json, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SM_CSV = '/workspace/sm-art-spec/docs/art-assets.csv'
sm = {}
if os.path.exists(SM_CSV):
    for r in csv.DictReader(open(SM_CSV, encoding='utf8')): sm[r['id']] = r['name_zh']
ROWS = []   # dict rows
def add(cat, id, zh, code, typ, prio, batch, budget, reuse='新畫', note='', path=''):
    ROWS.append(dict(category=cat, id=id, name_zh=zh, game_name=code, type=typ, priority=prio, batch=batch, budget=budget, reuse_sm=reuse, notes=note, path=path))
def R(smid, how='完全相同'):
    if smid in sm: return f'{how}：{smid}（{sm[smid]}）'
    return '新畫'
M = 'models'
# ---------------- 3D：建築 ----------------
# (id, zh, game key, prio, batch, tris, footprint note)
B = [
 ('main','主基地','main','P1','B1',5000,'碰撞半徑 r=3.2；目前積木 (5.5+0.4·Lv)² × (3+0.5·Lv)，Lv1≈5.9×5.9×3.5 → Lv8≈8.7×8.7×7；Lv2 起側邊有圓塔，Lv3 起金屋頂，旗桿高 7+Lv；3 個外觀等級 T1=Lv1–2、T2=Lv3–5、T3=Lv6–8；含 FlagCloth 節點'),
 ('barracks','兵營','barracks','P1','B1',3000,'r=3.0；目前 6×2.4×4 木屋＋紅屋頂＋門前 3 根長槍；Lv1–5 → T1/T2/T3 = Lv1–2 / 3–4 / 5'),
 ('magic','魔法店（玩家稱「魔法殿」）','magic','P1','B1',3000,'r=2.6；目前圓柱塔 r1.8–2.2×高5＋紫色錐頂＋頂端發光球，總高約 8.4 m；Lv1–5。⚠ 全圖只能蓋 1 座'),
 ('ironmine','鐵礦廠','ironmine','P1','B1',2500,'r=2.4；目前 3.6×2.2×3 深色屋＋橘色礦車；每分鐘產鐵礦；Lv1–5'),
 ('lumber','伐木廠','lumber','P1','B2',2500,'r=2.4；目前 3.6×2×3 木屋＋門前原木堆；Lv1–5'),
 ('quarry','採石場','quarry','P1','B2',2500,'r=2.4；目前 3.6×2×3 石屋＋門前石塊；Lv1–5'),
 ('shop','商店','shop','P1','B2',2500,'r=2.4；目前 4×2.2×3.4 綠屋頂＋斜遮陽棚；Lv1–5'),
 ('smith','武器店','smith','P1','B2',2800,'r=2.6；目前 4.6×2.4×3.8 灰石屋＋門前鐵砧；Lv1–5'),
 ('forge','鐵匠鋪','forge','P1','B2',3000,'r=2.6；目前 4.4×2.4×3.8 深灰石屋＋煙囪＋爐火球＋鐵砧；全圖限 1 座；Lv1–5'),
 ('crystalw','魔晶提煉所','crystalw','P2','B3',2800,'r=2.4；目前 3.6×2.2×3 藍屋頂＋屋頂上方懸浮魔晶（高4.6）；需主基地 Lv2'),
 ('canteen','食堂','canteen','P2','B3',2800,'r=2.6；目前 5×2.4×4 橘屋頂＋煙囪；回血與經驗加成'),
 ('logi','後勤','logi','P2','B3',2500,'r=2.4；目前 4×2.2×3.4 橄欖綠屋頂＋門前 3 個木箱；全圖限 1 座'),
 ('dungeon','地下城入口','dungeon','P2','B3',3000,'r=3.0；目前兩根方柱（±1.8，高3.6）＋橫樑 4.8 寬於 y=4＋紫色發光門面；全圖限 1 座'),
 ('gate','傳送門','gate','P2','B3',2000,'r=1.6；目前兩根圓柱（±1.2，高3.2）＋青色圓環 r1.05 於 y1.7＋發光圓盤（旋轉）；環與圓盤請做成獨立節點 Ring / Disc 以便旋轉'),
]
for id,zh,code,pr,bt,tr,note in B:
    add('3D 建築',f'bld_{id}',zh,code,'3D',pr,bt,f'≤{tr} tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點',note=note,path=f'{M}/buildings/bld_{id}.glb')
for L in range(1,6):
    add('3D 建築',f'bld_tower_lv{L}',f'防禦塔 Lv{L}','tower','3D','P1','B2' ,'≤800 tris；單一網格、單一材質（Instanced）',note=['目前 圓柱 r1.0×高3.6＋平台 2.6×0.4×2.6 於 y3.8＋四角垛口 0.4×0.5×0.4（總高4.5 m），碰撞 r=1.2。Lv1 木製（#a07040）','Lv2 石製（#b0aca0）','Lv3 鐵製（#6a7080）','Lv4 鋼藍（#5a6a9a）','Lv5 紫晶（#7a5aa0）'][L-1]+'。一座塔一個 GLB，不含 Ruin（遊戲用縮放壓扁表示殘骸）' if L==1 else ['','石製（#b0aca0）','鐵製（#6a7080）','鋼藍（#5a6a9a）','紫晶（#7a5aa0）'][L-1]+'；同一輪廓，細節逐級加料',path=f'{M}/buildings/bld_tower_lv{L}.glb')
for L in range(1,6):
    add('3D 建築',f'bld_wall_lv{L}',f'圍欄 Lv{L}','wall','3D','P1','B2','≤250 tris；單一網格、單一材質（Instanced 最多 1000 片）',note=('一片 4 m 長×1.8 m 高×0.45 m 厚，兩端柱 0.3×2.1×0.6（x=±1.9），可首尾相接，碰撞圓 r=0.55 × 4 顆；' if L==1 else '')+['木柵（#9a6a3a）','石牆（#a0a09a）','鐵牆（#5e6470）','鋼藍（#4a5a7a）','深紫鋼（#3a3a5a）'][L-1],path=f'{M}/buildings/bld_wall_lv{L}.glb')
for s,r,nm in (('s','1.3 / 1.6','小型（防禦塔 r1.3、傳送門）'),('m','2.4 / 2.6','中型（多數建築）'),('l','3.0 / 3.2','大型（兵營、地下城、主基地）')):
    add('3D 建築',f'bld_con_{s}',f'工地（{nm}）','conMesh / scaffold','3D','P2','B3','≤600 tris；含 Stage1（地基＋4 短柱）與 Stage2（半成品＋鷹架）節點',note=f'對應碰撞半徑 r={r}；目前積木：圓盤地基 r×1.05、四角木柱 0.14、半透明方塊 1.3 高、橫桿 2 層',path=f'{M}/buildings/bld_con_{s}.glb')
add('3D 建築','bld_ai_base','AI 基地（4 個 AI 共用，換色）','refreshAIBases','3D','P2','B3','≤3500 tris；Tint 材質放旗幟與屋頂',note='目前：6×3.2×6 屋＋兩座防禦塔（x=±6、z=5）＋8 m 旗桿；被滅後只剩 r3 暗色圓盤（做成 Ruin 節點）。4 個 AI：狂風 #e05050、月影 #9a6aff、鐵血 #e0a030、白狐 #30c0b0',path=f'{M}/buildings/bld_ai_base.glb')
# ---------------- 3D：英雄 ----------------
for k,zh,code,note in (('knight','騎士','knight','近戰，血厚；目前用同一隻機器人＋藍色身體＋程式拼的劍。'),('mage','法師','mage','遠程，射程 7；拿法杖。'),('archer','弓箭手','archer','遠程，射程 8；拿弓。')):
    add('3D 英雄',f'hero_{k}',zh,code,'3D','P1','B4','≤3000 tris；≤20 骨；人形共用骨架；動畫 Idle/Walk/Run/Attack/Cast/Hit/Death/Jump',note=note+' 全高 1.9 m（現行 robot.glb 縮放到 1.9 m）。取代 robot.glb；武器另外做、掛 Socket_Weapon_R',path=f'{M}/heroes/hero_{k}.glb')
WPN=[('dagger','短劍','knight'),('long','長劍','knight'),('broad','闊劍','knight'),('katana','武士刀','knight'),('moon','銀月之劍','knight'),('wstaff','木杖','mage'),('ostaff','橡木杖','mage'),('cstaff','水晶杖','mage'),('astaff','魔導杖','mage'),('mstaff','銀月法杖','mage'),('sbow','短弓','archer'),('lbow','長弓','archer'),('cbow','複合弓','archer'),('ebow','精靈弓','archer'),('mbow','銀月之弓','archer')]
for id,zh,cl in WPN:
    add('3D 英雄裝備',f'wpn_{id}',f'武器・{zh}',id,'3D','P2','B5','≤300 tris；原點在握把、刀身/杖身沿 +Y',note={'knight':'劍：刀身目前 0.09×1.25×0.03（×1.25 縮放）','mage':'法杖：杖身 1.7 m，頂端環＋寶石','archer':'弓：弧長半徑 0.55；弦獨立節點'}[cl]+('；傳說級（rare），可加發光 Glow 節點' if id in ('moon','mstaff','mbow') else ''),path=f'{M}/heroes/wpn_{id}.glb')
add('3D 英雄裝備','wpn_shield','騎士盾（圓盾）','shieldMesh','3D','P2','B5','≤300 tris',note='目前 圓盤 r0.42×厚0.08，木色 #8a5a2a；掛 Socket_Offhand_L',path=f'{M}/heroes/wpn_shield.glb')
for id,zh in (('tcloak','旅行斗篷'),('ecloak','精靈斗篷'),('mcloak','銀月披風')): add('3D 英雄裝備',f'cloak_{id}',f'披風・{zh}',id,'3D','P3','B6','≤300 tris；Tint 材質',note='目前 一片 0.62×0.95 平面掛在背後；改成有厚度的披風，掛 Socket_Back',path=f'{M}/heroes/cloak_{id}.glb')
for id,zh in (('cap','皮帽'),('ironhelm','鐵盔'),('khelm','騎士頭盔')): add('3D 英雄裝備',f'helm_{id}',f'頭盔・{zh}',id,'3D','P3','B6','≤400 tris；掛 Socket_Head',note='目前遊戲內頭盔沒有 3D 外觀（只有圖示），此項為新增',path=f'{M}/heroes/helm_{id}.glb')
# ---------------- 3D：士兵 ----------------
U=[('shield','盾兵','shield','B1','血厚減傷、擋在前面；射程 1.7；舉盾＋短劍。'),('bow','弓兵','bow','B2','遠程射程 9；可進駐防禦塔；拿短弓。'),('spear','槍兵','spear','B2','射程 2.2；對大型怪 ×1.8；長槍。（巡邏兵＝槍兵／弓兵換金色 Tint，不另做）'),('mage','法師兵','mage','B2','範圍魔法 r2.5，射程 8；法杖。'),('healer','治療兵','healer','B2','治療你與附近士兵，射程 8；白袍＋法杖／手持聖物。')]
for id,zh,code,bt,note in U:
    add('3D 士兵',f'unit_{id}',zh,'UNIT.'+code,'3D','P1',bt,'≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death',note=note+' 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL）',path=f'{M}/units/unit_{id}.glb')
add('3D 士兵','unit_villager','村民','mkVill','3D','P2','B3','≤1200 tris；≤20 骨；動畫 Idle/Walk/Build（敲擊）/Carry/Hit/Death',note='目前與士兵共用同一個積木人（暖黃 Tint）；施工時走到工地。新增 Build 動畫（錘子敲打）',path=f'{M}/units/unit_villager.glb')
# ---------------- 3D：怪物 ----------------
MOB=[('slime','綠史萊姆',0,'Lv2，新手平原','r0.5 h0.9 scale1；身體橢球約 1.1×0.9×1.1 m（目前 3 顆球＋白眼）。史萊姆沒有腿，Walk 用擠壓位移','B1','≤500 tris','P1'),
('scorpion','沙蠍',1,'Lv4，蠍沙丘','r0.5 h1.0 scale0.85；身長約 1.5 m（含鉗）、尾針高到 1.4 m','B2','≤1200 tris','P1'),
('skeleton','骷髏兵',2,'Lv8，骷髏荒原','r0.6 h1.8；持短劍與圓盾；與人形共用骨架即可','B2','≤1500 tris','P1'),
('wolf','沙狼',3,'Lv11，狼嚎峽谷','r0.6 h1.1；身長約 1.85 m（鼻到尾），四足','B2','≤1500 tris','P1'),
('golem','岩石魔',4,'Lv15，巨石遺跡','r0.95 h2.3；寬約 2.1 m；岩塊拼成、胸口橘色發光','B2','≤1500 tris','P1'),
('obsidian','黑曜岩魔',5,'Lv20，黑曜深淵','r1.0 h2.5（scale1.1）；目前與岩石魔共用模型，這次請做成有明顯差異的黑曜石版本（黑色／紫色晶尖）','B2','≤1500 tris','P1'),
('mercenary','傭兵',6,'Lv5，也是 4 個 AI 的士兵（AI 以 Tint 上色）','r0.45 h1.7；白衣＋頭盔＋長劍＋小盾；與人形共用骨架','B2','≤1500 tris','P1')]
for id,zh,i,where,note,bt,tr,pr in MOB:
    add('3D 怪物',f'mob_{id}',zh,f'MOBS[{i}]','3D',pr,bt,f'{tr}；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death',note=f'{where}。{note}。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做',path=f'{M}/mobs/mob_{id}.glb')
# ---------------- 3D：王 ----------------
add('3D 王','boss_mini_lord','小王（區域領主，24 區共用）','spawnCoreBoss','3D','P1','B1','≤4000 tris；≤24 骨；含 Band2_Add / Band3_Add 節點；動畫 Idle/Walk/Run/Attack/Slam/Hit/Death',note='外域 Lv≈RING_LV+5、中域、內域各一種外觀等級（Band1/2/3）。目前＝機器人×1.9（高 3.6 m）＋紫色 Tint，r=1.1，h=3.8。有「Slam」範圍重擊。「XX 領主」每區一隻、要擊殺指定數量的怪才會出現',path=f'{M}/bosses/boss_mini_lord.glb')
add('3D 王','boss_crown_colossus','皇冠王（巨像王）','spawnBoss / BOSS','3D','P1','B2','≤5000 tris；≤24 骨；動畫 Idle/Walk/Run/Attack/Slam/Hit/Death',note='地圖正中央「巨像王座」，Lv26、HP4200、r=1.5、h=5。目前＝機器人×2.6（高 4.95 m）＋紅色 Tint。全圖只有 1 隻，主視覺最重要的一隻；周圍有 10 根石柱＋r7 祭壇（見道具）',path=f'{M}/bosses/boss_crown_colossus.glb')
for k,zh,note in (('winter','雪原巨熊（冬日祭）','冰藍'),('spring','年獸（春節祭）','紅金'),('hallow','南瓜魔王（萬聖夜）','橘紫'),('moon','銀月守衛（銀月祭）','銀白')):
    add('3D 王',f'boss_fest_{k}',zh,'FESTS.'+k,'3D','P3','B6','≤4000 tris；動畫同小王',note=f'目前是一般怪（依玩家等級挑 Lv2–5 怪）×3 HP＋{note} Tint；此項為專屬模型，P3 可先用 Tint 版',path=f'{M}/bosses/boss_fest_{k}.glb')
# ---------------- 3D：道具 ----------------
P=[('tree_pine','樹（針葉）','P1','B2','≤300 tris','目前 樹幹圓柱 r0.18–0.25×1.6＋圓錐葉 r1.2×2.6（總高 3.9 m），每棵隨機縮放 0.8–1.5。葉子必須是獨立材質 Leaf（遊戲在玩家附近做溶解透視）；葉色用 Tint（新手平原綠、蠍沙丘沙黃、骷髏荒原枯黃）。新手平原／蠍沙丘 2 棵/格、骷髏荒原 1 棵/格；最多 1100 棵 Instanced'),
('tree_dead','枯樹','P2','B3','≤300 tris','骷髏荒原用，目前＝同一棵樹縮短 80% 並染成枯褐；請做真的枯枝形狀'),
('rock_a','岩石 A','P1','B2','≤150 tris','目前＝十二面體 r=1，隨機縮放 0.5–2.6（大的有碰撞）。3 種變體 A/B/C，最多 4200 顆 Instanced'),('rock_b','岩石 B','P1','B2','≤150 tris',''),('rock_c','岩石 C','P1','B2','≤150 tris',''),
('spire_a','尖岩柱 A','P2','B3','≤120 tris','目前＝六角錐 r=1，高 2.5–5×縮放 1.1–2.5；狼嚎峽谷紅褐 #b06c47、黑曜深淵暗紫 #523d6b。Tint 上色'),('spire_b','尖岩柱 B','P2','B3','≤120 tris',''),
('column_a','石柱（完整）','P2','B3','≤200 tris','目前 圓柱 r0.8–0.9、高 1–4.5；巨石遺跡／黑曜深淵與王座外圈 10 根（r=14 圓周）。碰撞 r=1'),('column_b','石柱（斷裂）','P2','B3','≤200 tris',''),
('throne_altar','王座祭壇','P2','B3','≤800 tris','中央圓台 r7（目前 r7→7.5 厚 0.3，紫灰 #6a5a7a）；皇冠王站在這上面。可加符文、台階'),
('lair_stones','巢穴標記石圈','P2','B3','≤200 tris','每格一個：5 顆小石 r2.6 圓周（目前 十二面體 ×0.36）；佔領後中央插領地旗'),
('flag_territory','領地旗','P1','B2','≤150 tris；含 Cloth 節點（Tint）','目前 旗桿 r0.07×4.5 m＋旗面 1.3×0.8（x 偏移 0.65、高 3.9）；顏色=擁有者（玩家藍 #4a8aff、AI 四色）；佔領進行中旗子會從地下升起（桿 y 位移 −4.5×0.7）'),
('node_wood','資源點・木材','P1','B2','≤250 tris','目前 樹墩＋2 根橫放原木＋小樹苗，約 1.2 m；碰撞 r=0.9；被採集會縮小（scale 0.7–1.0）'),
('node_stone','資源點・石材','P1','B2','≤250 tris','目前 兩塊十二面體（0.9 / 0.5）'),
('node_iron','資源點・鐵礦','P1','B2','≤250 tris','目前 深灰岩＋橘色 #e07a3a 礦塊（發光處放 Glow 材質）'),
('node_crystal','資源點・魔晶','P1','B2','≤250 tris','目前 三根八面體水晶（#6ad8ff）高約 1.8 m；Glow 材質'),
('chest_dungeon','地下城寶箱','P2','B3','≤400 tris','地下城 3 波打完出現；含 Open 動畫（蓋子翻開 1 秒，clip 名 Open）'),
('drop_coin','掉落・金幣','P2','B3','≤80 tris','目前 圓盤；旋轉 0.5 rad/s；Glow 邊緣；最多 COIN_CAP 個 Instanced'),
('drop_gear','掉落・裝備','P2','B3','≤120 tris','所有裝備共用一個「掉落袋／寶箱粒」模型，程式用稀有度顏色（白綠藍紅紫金白金）上 Tint'),
('drop_potion','掉落・藥水','P2','B3','≤100 tris','藥水瓶，Tint 上色（紅/橙/藍/捲軸）'),
('proj_arrow','箭矢（弓兵、防禦塔、弓箭手）','P2','B3','≤60 tris','目前 0.04×0.04×0.75 m 米色；沿 +Z 飛行；防禦塔箭 ×1.2'),
('proj_orb','魔彈（法師、法師兵）','P2','B3','≤120 tris','目前 球 r0.2 紫色 #b08aff 加法混合；請做成可 Additive 的發光球＋小尾巴')]
for id,zh,pr,bt,tr,note in P:
    add('3D 地圖道具',id,zh,id,'3D',pr,bt,tr,note=note,path=f'{M}/props/{id}.glb')
# ---------------- 2D：頭像（由 GLB 渲染）----------------
PT='256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫'
for id,zh,pr,bt in [('main_t1','主基地 T1（Lv1–2）','P1','B1'),('main_t2','主基地 T2（Lv3–5）','P1','B1'),('main_t3','主基地 T3（Lv6–8）','P1','B1')]:
    add('2D 頭像',f'ptr_bld_{id}',zh,'城鎮管理／建造選單','2D',pr,bt,PT,path=f'icons/portraits/ptr_bld_{id}.webp')
for id,zh,pr,bt in [('barracks','兵營','P1','B1'),('magic','魔法店','P1','B1'),('ironmine','鐵礦廠','P1','B1'),('lumber','伐木廠','P1','B2'),('quarry','採石場','P1','B2'),('shop','商店','P1','B2'),('smith','武器店','P1','B2'),('forge','鐵匠鋪','P1','B2'),('crystalw','魔晶提煉所','P2','B3'),('canteen','食堂','P2','B3'),('logi','後勤','P2','B3'),('dungeon','地下城入口','P2','B3'),('gate','傳送門','P2','B3'),('tower','防禦塔','P1','B2'),('wall','圍欄','P1','B2')]:
    add('2D 頭像',f'ptr_bld_{id}',zh,'BLD.'+id,'2D',pr,bt,PT,path=f'icons/portraits/ptr_bld_{id}.webp')
for id,zh,pr,bt in [('shield','盾兵','P1','B1'),('bow','弓兵','P1','B2'),('spear','槍兵','P1','B2'),('mage','法師兵','P1','B2'),('healer','治療兵','P1','B2'),('villager','村民','P2','B3')]:
    add('2D 頭像',f'ptr_unit_{id}',zh,'兵營面板左側清單','2D',pr,bt,PT+'；另需「晉升後」版本 _p',path=f'icons/portraits/ptr_unit_{id}.webp')
for id,zh,pr,bt in [('slime','綠史萊姆','P1','B1'),('scorpion','沙蠍','P1','B2'),('skeleton','骷髏兵','P1','B2'),('wolf','沙狼','P1','B2'),('golem','岩石魔','P1','B2'),('obsidian','黑曜岩魔','P1','B2'),('mercenary','傭兵','P1','B2')]:
    add('2D 頭像',f'ptr_mob_{id}',zh,'地圖提示／圖鑑／地下城','2D',pr,bt,PT,path=f'icons/portraits/ptr_mob_{id}.webp')
for id,zh,pr,bt in [('mini_1','小王・外域','P1','B1'),('mini_2','小王・中域','P1','B2'),('mini_3','小王・內域','P1','B2'),('crown','皇冠王（巨像王）','P1','B2')]:
    add('2D 頭像',f'ptr_boss_{id}',zh,'討伐進度／傷害排行／全服公告','2D',pr,bt,PT,path=f'icons/portraits/ptr_boss_{id}.webp')
for k,zh in (('winter','雪原巨熊'),('spring','年獸'),('hallow','南瓜魔王'),('moon','銀月守衛')): add('2D 頭像',f'ptr_boss_fest_{k}',zh,'祭典活動','2D','P3','B6',PT,path=f'icons/portraits/ptr_boss_fest_{k}.webp')
for k,zh in (('knight','騎士'),('mage','法師'),('archer','弓箭手')): add('2D 頭像',f'ptr_hero_{k}',zh,'職業選擇卡／HUD 頭像','2D','P1','B4',PT,path=f'icons/portraits/ptr_hero_{k}.webp')
# ---------------- 2D：圖示 ----------------
IC='128×128 WebP（透明）；與 3D 同一套色盤；不畫文字'
EQ={ # proto id: (zh, slot, sm id, how)
'dagger':('短劍','weapon','eq_000_short_sword','完全相同'),'long':('長劍','weapon','eq_002_long_sword','完全相同'),'broad':('闊劍','weapon','eq_004_twohand_sword','近似，需修改'),'katana':('武士刀','weapon','eq_003_katana','完全相同'),'moon':('銀月之劍','weapon','eq_006_silver_longsword','僅供參考'),
'wstaff':('木杖','weapon','eq_020_wood_staff','完全相同'),'ostaff':('橡木杖','weapon','eq_021_oak_wand','近似'),'cstaff':('水晶杖','weapon','eq_022_crystal_staff','完全相同'),'astaff':('魔導杖','weapon','eq_023_mana_wand','近似'),'mstaff':('銀月法杖','weapon','eq_025_mithril_staff','僅供參考'),
'sbow':('短弓','weapon','eq_011_short_bow','完全相同'),'lbow':('長弓','weapon','eq_012_long_bow','完全相同'),'cbow':('複合弓','weapon','eq_130_composite_bow','完全相同'),'ebow':('精靈弓','weapon','eq_015_elf_longbow','近似'),'mbow':('銀月之弓','weapon','eq_016_mithril_bow','僅供參考'),
'cap':('皮帽','helm','eq_028_leather_cap','完全相同'),'ironhelm':('鐵盔','helm','eq_029_iron_helm','完全相同'),'khelm':('騎士頭盔','helm','eq_032_knight_visor','近似'),
'cloth':('布衣','armor',None,''),'leather':('皮甲','armor','eq_038_leather_armor','完全相同'),'chain':('鎖子甲','armor','eq_040_chain_mail','完全相同'),'plate':('板甲','armor','eq_043_steel_plate','近似'),
'cpants':('布褲','pants',None,''),'lpants':('皮褲','pants',None,''),'ilegs':('鐵護腿','pants',None,''),
'shoes':('布鞋','boots','eq_150_cloth_shoes','完全相同'),'lboots':('皮靴','boots','eq_062_leather_boots','完全相同'),'iboots':('鐵靴','boots','eq_063_iron_boots','完全相同'),
'lgloves':('皮手套','gloves','eq_056_leather_gloves','完全相同'),'igloves':('鐵手套','gloves','eq_057_iron_gloves','完全相同'),'pgloves':('力量手套','gloves','eq_060_power_gloves','完全相同'),
'bring':('銅戒指','ring','eq_084_copper_ring','完全相同'),'sring':('銀戒指','ring','eq_085_silver_ring','完全相同'),'rring':('紅寶石戒指','ring',None,''),
'pear':('珍珠耳環','earring',None,''),'sear':('藍寶耳環','earring',None,''),'mear':('魔力耳環','earring','eq_103_mana_earring','近似'),
'bneck':('骨項鍊','necklace',None,''),'lneck':('生命項鍊','necklace','eq_097_life_necklace','完全相同'),'dneck':('龍牙項鍊','necklace','eq_184_dragon_tooth_necklace','完全相同'),
'tcloak':('旅行斗篷','cloak','eq_140_traveler_cloak','近似'),'ecloak':('精靈斗篷','cloak','eq_050_elf_cloak','完全相同'),'mcloak':('銀月披風','cloak',None,'')}
for id,(zh,slot,smid,how) in EQ.items():
    add('2D 圖示・裝備',f'ic_eq_{id}',zh,f'ITEMS.{id}（{slot}）','2D','P1' if slot!='cloak' or id!='mcloak' else 'P2','B5',IC,reuse=(R(smid,how) if smid else '新畫'),path=f'icons/items/ic_eq_{id}.webp')
for id,zh,smid,how in [('red','紅色藥水','item_red_potion','完全相同'),('orange','橙色藥水',None,''),('blue','藍色藥水','item_blue_potion','完全相同'),('home','回家捲軸','item_recall_scroll','近似')]:
    add('2D 圖示・道具',f'ic_it_{id}',zh,f'ITEMS.{id}','2D','P1','B5',IC,reuse=(R(smid,how) if smid else '新畫'),path=f'icons/items/ic_it_{id}.webp')
SKM={'k_bash':('重擊','skill_00_bash','近似'),'k_whirl':('旋風斬','skill_04_whirlwind','完全相同'),'k_power':('攻擊強化',None,''),'k_charge':('衝鋒斬',None,''),'k_quake':('震地擊','skill_03_stun_smash','近似'),'k_iron':('鋼鐵意志','skill_01_tough_armor','近似'),'k_sever':('斷筋斬',None,''),'k_storm':('劍刃風暴',None,''),'k_rage':('狂暴','skill_02_berserk','完全相同'),'k_judge':('審判之劍','skill_40_judgment_sword','完全相同'),'k_rift':('大地崩裂',None,''),'k_undying':('不屈',None,''),
'm_heal':('治癒術','skill_13_heal','完全相同'),'m_fire':('火球術','skill_17_fireball','完全相同'),'m_bolt':('雷電','skill_21_lightning','近似'),'m_burst':('爆裂術',None,''),'m_ice':('冰錐術','skill_19_ice_spike','完全相同'),'m_amp':('魔力增幅','skill_38_mana_amp','完全相同'),'m_meteor':('隕石術','skill_33_meteor','完全相同'),'m_ray':('雷霆一擊',None,''),'m_bigheal':('大治癒術',None,''),'m_hell':('地獄火',None,''),'m_death':('死亡射線',None,''),'m_shield':('魔法屏障','skill_29_magic_barrier','完全相同'),
'a_power':('強力射擊',None,''),'a_multi':('多重箭','skill_06_triple_arrow','近似'),'a_eye':('鷹眼','skill_36_hawk_eye','完全相同'),'a_pierce':('穿透箭',None,''),'a_rain':('箭雨','skill_11_arrow_rain','完全相同'),'a_wind':('疾風','skill_07_wind_dash','近似'),'a_snipe':('狙擊',None,''),'a_bomb':('爆炸箭',None,''),'a_evade':('迴避本能',None,''),'a_fatal':('致命一擊',None,''),'a_meteor':('流星箭雨',None,''),'a_bless':('精靈祝福',None,'')}
for id,(zh,smid,how) in SKM.items():
    cl={'k':'騎士','m':'法師','a':'弓箭手'}[id[0]]
    add('2D 圖示・技能',f'ic_sk_{id}',zh,f'SK.{id}（{cl}）','2D','P1','B5',IC+'；技能石圓角方框風格',reuse=(R(smid,how) if smid else '新畫'),path=f'icons/skills/ic_sk_{id}.webp')
RES=[('wood','木材','',''),('stone','石材','',''),('iron','鐵礦','item_mat_iron','完全相同'),('crystal','魔晶','item_mat_crystal','近似'),('gold','金幣','item_gold_coin','完全相同'),('dia','鑽石','item_diamond','完全相同'),('ember','紅焰石','',''),('soul','紫魂晶','',''),('scale','金龍鱗','item_mat_scale','近似'),('heart','白金之心','',''),('badge','軍功徽章','',''),('tome','遺跡兵書','',''),('token','祭典代幣（4 個祭典 Tint 共用）','','')]
for id,zh,smid,how in RES:
    pr='P1'; bt='B1' if id in ('wood','stone','iron','crystal') else 'B5'
    pilot_new = id in ('wood','stone','iron','crystal')
    rz = ('新畫（Pilot：用來驗證新風格，即使有舊圖也請重畫；舊圖僅供參考：' + smid + '）') if (pilot_new and smid) else (R(smid,how) if smid else '新畫')
    add('2D 圖示・資源',f'ic_res_{id}',zh,f'MAT_N/SPM.{id}','2D',pr,bt,IC+'；另需 32×32 小尺寸可辨識（HUD 資源列）',reuse=rz,path=f'icons/res/ic_res_{id}.webp')
for i,(n,c) in enumerate([('白','#e8e4dc'),('綠','#5ad85a'),('藍','#4a9aff'),('紅','#ff5a4a'),('紫','#c070ff'),('金','#ffc23a'),('白金','#eaf8ff')]):
    smid=['ui_frame_white','ui_frame_green','ui_frame_blue','ui_frame_red','ui_frame_purple','ui_frame_gold',None][i]
    add('2D 圖示・稀有度框',f'ui_frame_q{i}',f'稀有度框・{n}',f'RAR[{i}] {c}','2D','P1','B5','128×128 WebP（透明，中空）',reuse=(R(smid,'顏色需對齊 '+c) if smid else '新畫（白金，需有流光感）'),path=f'ui/frames/ui_frame_q{i}.webp')
for id,zh,smid in [('dmg','傷害','buff_berserk'),('def','受到傷害減少','buff_shield'),('aspd','攻速與移速','buff_haste_green'),('eye','命中與暴擊','buff_hawk_eye'),('evade','閃避',None),('hp','最大生命',None)]:
    add('2D 圖示・增益',f'ic_buff_{id}',zh,f'BUFFS.{id}','2D','P2','B5',IC,reuse=(R(smid,'可參考') if smid else '新畫'),path=f'icons/buffs/ic_buff_{id}.webp')
for id,zh,ch in [('wood','林地','林'),('stone','採石場','石'),('iron','鐵礦場','鐵'),('crystal','魔晶礦','晶'),('gold','金礦','金'),('diamond','鑽石礦','鑽'),('ruin','特殊遺跡','遺'),('throne','王座','王')]:
    add('2D 圖示・地塊類型',f'ic_tile_{id}',zh,f'KIND_N.{id}（地圖上目前用單字「{ch}」）','2D','P2','B5','64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨',path=f'icons/tiles/ic_tile_{id}.webp')
add('2D 圖示・地塊類型','ic_map_crown','皇冠標記（地圖上的小王／皇冠王）','crownMark','2D','P2','B5','64×64 WebP（透明）',path='icons/tiles/ic_map_crown.webp')
# ---------------- 2D：商城／UI ----------------
for id,zh in [('dia','鑽石'),('vip','VIP'),('pass','戰令'),('earn','收益'),('rank','排行'),('fest','活動'),('cos','外觀')]:
    add('2D 商城UI',f'ui_mall_{id}',f'商城分頁橫幅・{zh}','MALL_TABS.'+id,'2D','P2','B6','960×320 WebP（≤90 KB）；中央留空給文字；不畫字',path=f'ui/mall/ui_mall_{id}.webp')
for sku,d,p in [('d60',60,30),('d300',300,150),('d680',680,330),('d1280',1280,590),('d3280',3280,1490),('d6480',6480,2990)]:
    add('2D 商城UI',f'ui_sku_{sku}',f'鑽石禮包 {d}','SKU.'+sku,'2D','P2','B6','256×256 WebP（透明）；越貴越大堆、越華麗（NT$'+str(p)+'）',path=f'ui/mall/ui_sku_{sku}.webp')
add('2D 商城UI','ui_sku_pass','銀月戰令商品圖','SKU.pass','2D','P2','B6','512×256 WebP',path='ui/mall/ui_sku_pass.webp')
for i in range(11):
    add('2D 商城UI',f'ui_vip_{i}',f'VIP {i} 徽章','VIP_XP / VIP_PERK','2D','P2','B6','128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊）' ,path=f'ui/vip/ui_vip_{i}.webp')
add('2D 商城UI','ui_vip_namebar','名牌 VIP 框','VIP Lv1 perk','2D','P3','B6','9-slice 192×64 WebP',path='ui/vip/ui_vip_namebar.webp')
for id,zh,sz in [('pass_emblem','戰令徽章','256×256'),('pass_node_free','戰令節點・免費軌','128×128'),('pass_node_paid','戰令節點・付費軌','128×128'),('pass_node_locked','戰令節點・未解鎖','128×128'),('pass_node_claimed','戰令節點・已領','128×128')]:
    add('2D 商城UI',f'ui_{id}',zh,'PASS_LV=30','2D','P2','B6',sz+' WebP（透明）',path=f'ui/pass/ui_{id}.webp')
for k,zh in (('winter','冬日祭'),('spring','春節祭'),('hallow','萬聖夜'),('moon','銀月祭')):
    add('2D 商城UI',f'ui_fest_{k}',f'節慶橫幅・{zh}','FESTS.'+k,'2D','P2','B6','960×320 WebP（≤90 KB）',path=f'ui/fest/ui_fest_{k}.webp')
add('2D 商城UI','ui_siege_banner','圍城戰橫幅（20 波）','SIEGE_MAX=20','2D','P2','B6','960×160 WebP',path='ui/siege/ui_siege_banner.webp')
add('2D 商城UI','ui_siege_wavebar','圍城波數條框','圍城進度','2D','P2','B6','9-slice 256×64 WebP',path='ui/siege/ui_siege_wavebar.webp')
for i,zh in enumerate(['第 1 名','第 2 名','第 3 名','4–10 名']):
    add('2D 商城UI',f'ui_rank_medal_{i+1}',f'排行獎牌・{zh}','王傷害排行／圍城排行','2D','P2','B6','128×128 WebP（透明）',path=f'ui/rank/ui_rank_medal_{i+1}.webp')
for id,zh in (('crown','皇冠霸主'),('slayer','屠王者'),('shield','城牆之盾')):
    add('2D 商城UI',f'ui_title_{id}',f'稱號底圖・{zh}','S.v9.title','2D','P3','B6','512×96 WebP（透明，無字）',path=f'ui/rank/ui_title_{id}.webp')
COSB=[('def','預設藍'),('b_pass','戰令白銀'),('b_flame','戰令烈焰'),('vip10','VIP 紫金'),('b_shield','城牆之盾'),('b_winter','冬日雪花'),('b_spring','春節金紅'),('b_hallow','萬聖南瓜'),('b_moon','銀月')]
for id,zh in COSB: add('2D 外觀',f'flag_{id}',f'旗幟布面・{zh}',f'COS.{id}','2D','P2','B6','256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字',path=f'ui/cosmetics/flag_{id}.webp')
COSS=[('sdef','預設'),('s_green','冬青屋頂'),('s_gold','王者金頂'),('s_winter','雪頂'),('s_spring','朱紅瓦'),('s_hallow','南瓜屋'),('s_moon','銀月瓦')]
for id,zh in COSS:
    add('2D 外觀',f'skin_{id}',f'城市外觀色盤・{zh}',f'COS.{id}','2D','P3','B6','與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂'+('' if id=='sdef' else ''),path=f'palette/skin_{id}.png')
    add('2D 外觀',f'ic_skin_{id}',f'城市外觀預覽・{zh}',f'COS.{id}','2D','P3','B6','256×256 WebP（透明）；主基地 T2 套用該色盤的渲染',path=f'ui/cosmetics/ic_skin_{id}.webp')
for id,zh,sz,pr in [('panel','面板外框（深色木＋金屬）','9-slice 192×192','P3'),('btn','按鈕（正常／按下／停用 三態）','9-slice 128×64 ×3','P3'),('tab','分頁籤（選中／未選）','9-slice 128×48 ×2','P3'),('bar','血／魔／經驗條外框','9-slice 256×32','P3'),('notice','通知列底圖（warn／big／normal）','9-slice 512×64 ×3','P3'),('loading','載入畫面主視覺','1920×1080 WebP（≤300 KB，無字）','P3'),('class_card','職業選擇卡底圖','256×384 WebP','P3')]:
    add('2D 介面套件',f'ui_kit_{id}',zh,'index.html CSS','2D',pr,'B7',sz,path=f'ui/kit/ui_kit_{id}.webp')
# ---------------- 2D：地形 / FX ----------------
RINGS=[(7,'新手平原','#8ec266','tile_grass'),(6,'蠍沙丘','#b3bd70','tile_sand'),(5,'骷髏荒原','#9e9480','tile_dry_grass'),(4,'狼嚎峽谷','#c78f6b','tile_rock_ground'),(3,'巨石遺跡','#dbb880','tile_ruin_stone'),(2,'黑曜深淵','#807585','tile_volcanic'),(1,'巨像王座','#6b577a','tile_marble_floor')]
for ring,zh,hexc,smt in RINGS:
    for v in range(1,5):
        add('2D 地形',f'tile_r{ring}_{v}',f'{zh} 地磚 變體 {v}',f'RING_NAME[{ring}]','2D','P1' if ring in (7,6) else 'P2','B1' if ring in (7,6) else 'B3','512×512 WebP，四向無縫，≤90 KB；平均色約 '+hexc+'（±8%）',reuse=f'僅供參考：{smt}（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋）',note='純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查）',path=f'terrain/tile_r{ring}_{v}.webp')
add('2D 地形','tile_owner_overlay','領地覆蓋層（邊框＋斜紋，Tint）','ovMesh（28×28 m，alpha 0.16）','2D','P3','B7','256×256 WebP（透明）；柔邊框＋極淡斜線；遊戲用擁有者顏色上 Tint',path='terrain/tile_owner_overlay.webp')
for id,zh,sz,note in [('soft','柔邊圓點粒子','64×64','粒子用，加法混合'),('ring','衝擊波環','128×128','ringFx'),('slash','斬擊弧光','256×128','slash 技能'),('scorch','焦痕貼花','128×128','boom／meteor／quake'),('spark','受擊火花','64×64','hit'),('pillar','光柱（漸層）','64×256','pillarFx、掉落光柱'),('shadow','腳底陰影 blob','128×128','blobTex'),('lvup','升級光環','256×256','levelup')]:
    add('2D 特效貼圖',f'fx_{id}',zh,'particle / FX','2D','P3','B7',sz+' WebP（透明，白色為主以便程式上色）；'+note,reuse='可參考：銀月傳說 fx_*',path=f'fx/fx_{id}.webp')
# ---------------- shared ----------------
add('共用資源','palette_h','共用色盤貼圖（全部 GLB 共用）','—','2D','P1','B1','256×256 PNG；16×16 格 × 每格 16 px；＋ palette_h.json 說明每格用途',note='版面見 ART_SPEC_H.md §3.2。第 10 列是屋頂列（城市外觀會換這列）',path='palette/palette_h.png')
add('共用資源','rig_humanoid_h','人形共用骨架與動畫（Blender 檔）','—','3D','P1','B1','—',note='英雄×3、士兵×5、村民、傭兵、骷髏共用同一組骨架與骨名；動畫只做一次再套用。以 art-src/proto-h/rig_humanoid_h.blend（或 .py）交付',path='art-src/proto-h/rig_humanoid_h.py')

exec(open(os.path.join(HERE,'gen_v2_overlay.py'),encoding='utf8').read())
# ---------------- outputs ----------------
fields=['id','category','name_zh','game_name','type','priority','batch','budget','reuse_sm','path','notes']
with open(os.path.join(ROOT,'art-assets-h.csv'),'w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=fields,extrasaction='ignore'); w.writeheader()
    for r in ROWS: w.writerow(r)
cnt=collections.OrderedDict()
for r in ROWS: cnt.setdefault(r['category'],collections.Counter())[r['priority']]+=1
def esc(s): return str(s).replace('|','／').replace('\n',' ')
tables={}
cats=list(cnt.keys())
for c in cats:
    rs=[r for r in ROWS if r['category']==c]
    t='| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |\n|---|---|---|---|---|---|---|---|---|\n'
    for r in rs: t+=f"| `{r['id']}` | {esc(r['name_zh'])} | {esc(r['game_name'])} | {r['type']} | {r['priority']} | {r['batch']} | {esc(r['budget'])} | {esc(r['reuse_sm'])} | {esc(r['notes'])} |\n"
    tables[c]=t
summ='| 類別 | 數量 | P1 | P2 | P3 |\n|---|---:|---:|---:|---:|\n'; tot=collections.Counter()
for c in cats:
    n=sum(cnt[c].values()); summ+=f"| {c} | {n} | {cnt[c]['P1']} | {cnt[c]['P2']} | {cnt[c]['P3']} |\n"; tot.update(cnt[c])
summ+=f"| **合計** | **{sum(tot.values())}** | **{tot['P1']}** | **{tot['P2']}** | **{tot['P3']}** |\n"
n3=sum(1 for r in ROWS if r['type']=='3D' and r['path'].endswith('.glb')); n2=sum(1 for r in ROWS if r['type']=='2D')
tpl=open(os.path.join(HERE,'ART_SPEC_H.template.md'),encoding='utf8').read()
body=''
for c in cats:
    body+=f"\n### {c}（{sum(cnt[c].values())}）\n\n{tables[c]}\n"
tpl=tpl.replace('{{BATCHSUM}}',BATCHSUM).replace('{{SUMMARY}}',summ).replace('{{TABLES}}',body).replace('{{N3D}}',str(n3)).replace('{{N2D}}',str(n2)).replace('{{NTOTAL}}',str(len(ROWS)))
# pilot
pil=[r for r in ROWS if r['batch']=='B1']
pt='| ID | 名稱 | 型別 | 預算／尺寸 | 輸出路徑 |\n|---|---|---|---|---|\n'
for r in pil: pt+=f"| `{r['id']}` | {esc(r['name_zh'])} | {r['type']} | {esc(r['budget'])} | `public/proto-h/art/{r['path']}` |\n"
tpl=tpl.replace('{{PILOT}}',pt).replace('{{NPILOT}}',str(len(pil)))
open(os.path.join(ROOT,'ART_SPEC_H.md'),'w',encoding='utf-8').write(tpl)
json.dump({'counts':{c:dict(v) for c,v in cnt.items()},'total':len(ROWS),'glb':n3,'2d':n2,'pilot':[r['id'] for r in pil]},open('/tmp/_counts_h.json','w'),ensure_ascii=False,indent=1)
print('total',len(ROWS),'glb',n3,'2d',n2,'pilot',len(pil))
for c in cats: print(c,sum(cnt[c].values()),dict(cnt[c]))
