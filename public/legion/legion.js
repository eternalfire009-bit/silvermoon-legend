'use strict';
(() => {
// ================= 銀月軍團：吞併戰場（原型 v0.2） =================
// 單檔 Canvas 2D，無建置步驟。存檔 key：legion-save-v2（與銀月傳說主遊戲分開）
const ATLAS = {"hero":{"knight":{"y":0,"cw":93,"ch":90,"cols":26,"ax":46.5,"ay":89.0,"s":0.5,"n":104,"hS":169},"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170},"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"npc":{"guard":{"y":0,"cw":75,"ch":96,"cols":24,"ax":37.5,"ay":94.5,"s":0.5,"n":60,"d3":1,"nd":1,"hS":173},"healer":{"y":290,"cw":53,"ch":88,"cols":24,"ax":26.5,"ay":87.5,"s":0.5,"n":60,"d3":1,"nd":1,"hS":168},"pet_black_panther":{"y":700,"cw":85,"ch":66,"cols":24,"ax":42.4,"ay":65.2,"s":0.4,"n":36,"d3":1,"hS":142}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_arrow_rain_0":[914,0,128,128],"fx_arrow_rain_1":[1044,0,128,128],"fx_arrow_rain_2":[1174,0,128,128],"fx_arrow_rain_3":[1304,0,128,128],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_counter_barrier_0":[784,464,128,96],"fx_counter_barrier_1":[914,464,128,96],"fx_counter_barrier_2":[1044,464,128,96],"fx_counter_barrier_3":[1174,464,128,96],"fx_wind_shot_0":[1304,464,96,96],"fx_wind_shot_1":[1402,464,96,96],"fx_wind_shot_2":[1500,464,96,96],"fx_wind_shot_3":[1598,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_precision_0":[98,562,96,96],"fx_precision_1":[196,562,96,96],"fx_precision_2":[294,562,96,96],"fx_precision_3":[392,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_portal_spin_0":[1018,562,96,96],"fx_portal_spin_1":[1116,562,96,96],"fx_portal_spin_2":[1214,562,96,96],"fx_portal_spin_3":[1312,562,96,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"rock_snow":[1978,660,64,64],"rock_volcanic":[0,726,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_smith_smoke_0":[872,726,48,48],"fx_smith_smoke_1":[922,726,48,48],"fx_smith_smoke_2":[972,726,48,48],"fx_smith_smoke_3":[1022,726,48,48],"ground_marker":[1072,726,64,32],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32],"fx_projectile_magic_0":[1206,726,32,32],"fx_projectile_magic_1":[1240,726,32,32],"fx_projectile_magic_2":[1274,726,32,32],"fx_projectile_magic_3":[1308,726,32,32],"fx_water_splash_0":[1342,726,32,32],"fx_water_splash_1":[1376,726,32,32],"fx_water_splash_2":[1410,726,32,32],"fx_water_splash_3":[1444,726,32,32],"fx_aura_haste_0":[1478,726,64,24],"fx_aura_haste_1":[1544,726,64,24],"fx_aura_haste_2":[1610,726,64,24],"fx_aura_haste_3":[1676,726,64,24],"fx_projectile_arrow_0":[1742,726,48,16]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024},"town":{"tree_charred":[1408,222,96,128],"tree_desert":[1310,222,96,128],"prop_flag_red":[1832,1371,64,72],"prop_flag_blue":[1766,1371,64,72],"prop_fence_h":[1634,1371,64,72],"prop_fence_post":[1700,1371,64,72],"gate_chaos":[98,394,96,128],"gate_pride":[1800,222,96,128],"cave_chaos_temple":[0,222,300,170]}};
const ART_BASE = '../assets/art-preview/';
const Q = new URLSearchParams(location.search);
const DEBUG = Q.get('debug') === '1';
const AUTO = Q.get('auto') === '1';
let SPEED = +(Q.get('speed') || (DEBUG ? 4 : 1)) || 1;
const SAVE_KEY = 'legion-save-v2';
const WR = 2700; // 世界半徑
const CAP = 220; // 單一軍團兵數上限（超過改為升級）
const SP = 1.35; // 距離比例（角色變大後，陣型、射程等一起放大）

let seed = ((+Q.get('seed')) || (Date.now() ^ (Math.random() * 1e9))) >>> 0;
function rand() { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rr = (a, b) => a + (b - a) * rand();
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rand() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot;
const fmt = n => Math.round(n).toLocaleString('en-US');
const mr = (a, b) => a + (b - a) * Math.random();

// ================= AI 設定（資料驅動）=================
// 每個欄位的意義：
//  aggression 追殺領主的意願（和打野比較時的權重）
//  huntDelay  保護期結束後再過幾秒才開始主動追殺領主
//  chaseTime  最多追同一個領主幾秒，追不到就放棄一陣子
//  rest       吞併一個領主後休整幾秒（只打野、不追人）
//  reaction   多久重新判斷一次（秒，越小越機靈）
//  sight      視野
//  fleeAt     對手戰力 ÷ 自己 ≥ 這個值就逃跑
//  attackAt   自己戰力 ÷ 對手 ≥ 這個值就主動進攻
//  campRatio  只打戰力 ≤ 自己 × 這個值的中立營地（越小越謹慎）
//  campGiveUp 打營地時自己戰力掉到營地的幾倍以下就撤退
//  skillUse   戰鬥中每次判斷時施放技能的機率
//  upgradeSmart 0 = 升級亂選，1 = 挑主力兵種
//  startTroops 開局額外兵力
//  judgeNoise 判斷對手戰力的誤差
//  circleSafety 對毒圈的警覺（越高越早進圈）
//  cardTier   AI 兵種與技能的卡片階級（0 白 ~ 4 金），會再加上玩家平均階級的一部分
const PEACE = 90; // 開局保護期（秒）：領主之間不會交戰
const AI_PROFILES = {
  weak:   { label: '弱', aggression: 0.6, huntDelay: 75, chaseTime: 8,  rest: 25, reaction: 1.0, sight: 560, fleeAt: 2.6, attackAt: 1.3, campRatio: 0.85, campGiveUp: 0.9, skillUse: 0.15, upgradeSmart: 0.2, startTroops: -2, judgeNoise: 0.4, circleSafety: 0.5, cardTier: 0 },
  normal: { label: '中', aggression: 0.8, huntDelay: 45, chaseTime: 12, rest: 20, reaction: 0.55, sight: 700, fleeAt: 1.9, attackAt: 1.45, campRatio: 0.8, campGiveUp: 1.0, skillUse: 0.45, upgradeSmart: 0.6, startTroops: 0, judgeNoise: 0.2, circleSafety: 0.8, cardTier: 1 },
  strong: { label: '強', aggression: 1.0, huntDelay: 30, chaseTime: 14, rest: 15, reaction: 0.3, sight: 860, fleeAt: 1.45, attackAt: 1.5, campRatio: 0.72, campGiveUp: 1.1, skillUse: 0.85, upgradeSmart: 1, startTroops: 3, judgeNoise: 0.05, circleSafety: 1, cardTier: 2 },
};
const DIFFICULTY = {
  easy:   { n: '簡單', mix: ['weak', 'weak', 'weak', 'weak', 'weak', 'weak', 'normal', 'normal', 'normal'] },
  normal: { n: '普通', mix: ['weak', 'weak', 'weak', 'normal', 'normal', 'normal', 'normal', 'strong', 'strong'] },
  hard:   { n: '困難', mix: ['normal', 'normal', 'strong', 'strong', 'strong', 'strong', 'strong', 'strong', 'strong'] },
};
const AI_NAMES = ['黑鴉·莫德', '鐵壁·葛倫', '赤焰·薇拉', '霜狼·伊瓦', '毒牙·卡斯', '銀弓·艾琳', '狂戰·布魯克', '幽影·賽勒', '聖騎·羅蘭', '血斧·歐格', '月刃·希兒'];
const AI_COLORS = ['#c070ff', '#ff7a2f', '#3fe0d0', '#ff4f6d', '#a0e04a', '#8fa8ff', '#f2f2f2', '#d39a5f', '#ff9fd0'];

// ================= 兵種（10 種＋3 種稀有）=================
// beats：攻擊這些兵種時 ×1.6；反過來被它們打 ×0.7
// mdr：受到弓箭／弩箭傷害減免；fireWeak：被火（法師、龍騎）打時額外倍率
const UNITS = [
  { id: 'shield', n: '盾兵', role: '坦克', spr: 'guard', h: 50, c: '#d4aa4f', ic: 'sk24', hp: 105, atk: 5.5, cd: 1.0, range: 22, spd: 175, beats: ['archer', 'xbow'], mdr: 0.4, d: '厚盾擋下 40% 弓弩傷害，前排肉盾' },
  { id: 'spear', n: '矛兵', role: '反騎', spr: 'm41', h: 50, c: '#d8584a', ic: 'sk30', hp: 64, atk: 8, cd: 1.0, range: 34, spd: 175, beats: ['cav', 'knight'], d: '長矛克制騎兵與騎士' },
  { id: 'vine', n: '藤甲兵', role: '擋箭', spr: 'm49', h: 48, c: '#79b83f', ic: 'sk12', hp: 78, atk: 7, cd: 1.0, range: 22, spd: 175, beats: ['archer', 'spear'], mdr: 0.5, fireWeak: 2, d: '藤甲擋下一半箭傷，但非常怕火' },
  { id: 'knight', n: '騎士', role: '重裝', spr: 'knight', h: 54, c: '#e6e6f0', ic: 'sk34', hp: 100, atk: 10, cd: 1.1, range: 24, spd: 170, beats: ['vine', 'assassin'], d: '高血高攻的重裝近戰' },
  { id: 'cav', n: '騎兵', role: '突擊', spr: 'pet_black_panther', h: 42, c: '#4f8fe6', ic: 'sk4', hp: 62, atk: 9, cd: 0.9, range: 24, spd: 235, beats: ['archer', 'xbow', 'mage'], charge: 2, d: '速度最快，換目標第一擊 2 倍，專衝後排' },
  { id: 'archer', n: '弓箭手', role: '遠程', spr: 'elf', h: 50, c: '#5fbf5a', ic: 'sk6', hp: 38, atk: 8, cd: 1.2, range: 185, spd: 175, beats: ['spear', 'assassin'], proj: 'arrow', d: '射程最遠的遠程部隊' },
  { id: 'xbow', n: '弩兵', role: '破甲', spr: 'm31', h: 50, c: '#9aa7b8', ic: 'sk37', hp: 50, atk: 13, cd: 1.8, range: 160, spd: 170, beats: ['knight', 'shield'], proj: 'bolt', pierce: 1, d: '弩箭破甲，無視盾牌減傷' },
  { id: 'mage', n: '法師', role: '範圍', spr: 'mage', h: 50, c: '#e0743a', ic: 'sk17', hp: 34, atk: 9, cd: 1.6, range: 160, spd: 170, beats: ['vine', 'shield'], proj: 'fire', splash: 45, fire: 1, d: '火球範圍傷害，燒藤甲特別痛' },
  { id: 'assassin', n: '刺客', role: '刺殺', spr: 'm61', h: 48, c: '#9b6bd6', ic: 'sk27', hp: 46, atk: 11, cd: 0.8, range: 22, spd: 225, beats: ['mage', 'priest'], crit: 0.25, backline: 1, d: '繞到後排獵殺法師、祭司與弓手' },
  { id: 'priest', n: '祭司', role: '治療', spr: 'healer', h: 50, c: '#f3e7b5', ic: 'sk13', hp: 42, atk: 4, cd: 1.4, range: 150, spd: 170, beats: [], heal: 9, d: '不太會打，但會持續治療附近友軍' },
  // 稀有中立部隊（地圖偶爾出現，打贏就加入）
  { id: 'dragon', n: '龍騎', role: '稀有', rare: 1, spr: 'm43', h: 74, c: '#ff5a2a', ic: 'sk33', hp: 340, atk: 30, cd: 1.6, range: 175, spd: 180, beats: ['knight', 'shield', 'spear', 'vine'], proj: 'fire', splash: 70, fire: 1, d: '噴火範圍攻擊的飛龍' },
  { id: 'colossus', n: '寒冰巨像', role: '稀有', rare: 1, spr: 'm57', h: 78, c: '#8fd0ff', ic: 'sk19', hp: 760, atk: 26, cd: 1.4, range: 36, spd: 150, beats: ['shield', 'spear', 'vine', 'knight'], splash: 55, d: '踩踏周圍的巨大冰像' },
  { id: 'wolfrider', n: '霜狼騎', role: '稀有', rare: 1, spr: 'm23', h: 64, c: '#cfe6ff', ic: 'sk22', hp: 320, atk: 24, cd: 0.8, range: 30, spd: 245, beats: ['archer', 'xbow', 'mage', 'priest', 'assassin'], charge: 2.5, d: '極快的狼騎，專吃後排' },
  // 技能召喚物（不會出現在卡片與升級選項）
  { id: 'skel', n: '骷髏兵', summon: 1, spr: 'm54', h: 48, c: '#d8d0c0', ic: 'sk28', hp: 55, atk: 7, cd: 1.0, range: 22, spd: 185, beats: [], d: '' },
  { id: 'wolf', n: '戰狼', summon: 1, spr: 'm8', h: 44, c: '#b0b8c0', ic: 'sk22', hp: 70, atk: 10, cd: 0.8, range: 22, spd: 245, beats: ['archer', 'mage'], d: '' },
];
const UI_IDX = {}; UNITS.forEach((u, i) => { UI_IDX[u.id] = i; u.ti = i; });
for (const u of UNITS) { u.beatIdx = u.beats.map(b => UI_IDX[b]); }
const NORMAL_UNITS = UNITS.filter(u => !u.rare && !u.summon);
for (const u of UNITS) { u.aggro = Math.max(210, u.range + 80); u.ranged = u.range > 60; }
const BEAT = UNITS.map(a => UNITS.map(b => a.beatIdx.includes(b.ti) ? 1.6 : b.beatIdx.includes(a.ti) ? 0.7 : 1));
function beatsBy(t) { return UNITS.filter(b => b.beatIdx.includes(t)).map(b => b.n); }

// ================= 圖像 =================
const SPR = {
  knight: { src: 'hero', key: 'knight' }, elf: { src: 'hero', key: 'elf' }, mage: { src: 'hero', key: 'mage' },
  guard: { src: 'npc', key: 'guard' }, healer: { src: 'npc', key: 'healer' }, pet_black_panther: { src: 'npc', key: 'pet_black_panther' },
};
for (const k in ATLAS.mon) SPR['m' + k] = { src: 'mon', key: k };

// ================= 局內升級（只強化你軍中現有的兵種；不強化領主）=================
// 每種兵都有：攻擊、防禦、生命；再加上兵種專屬選項
const UPG_COMMON = [
  { k: 'atk', n: '攻擊', d: (u) => `${u.n}攻擊力 +15%`, v: 0.15 },
  { k: 'def', n: '防禦', d: (u) => `${u.n}受到的傷害 -10%`, v: 0.1 },
  { k: 'hp', n: '生命', d: (u) => `${u.n}生命上限 +20%`, v: 0.2 },
];
const UPG_SPECIAL = {
  shield: [{ k: 'reflect', n: '盾反', d: (u) => `盾兵被近戰攻擊時反彈 20% 傷害`, v: 0.2 }],
  spear: [{ k: 'counter', n: '槍陣', d: (u) => `矛兵打騎兵、騎士時再 +30%`, v: 0.3 }],
  vine: [{ k: 'regen', n: '再生', d: (u) => `藤甲兵每秒回復 1.5% 生命`, v: 0.015 }],
  knight: [{ k: 'cleave', n: '橫掃', d: (u) => `騎士攻擊濺射周圍 30%`, v: 0.3 }],
  cav: [{ k: 'charge', n: '衝鋒', d: (u) => `騎兵換目標的第一擊再 +1 倍`, v: 1 }, { k: 'spd', n: '疾馳', d: (u) => `騎兵移動速度 +15%`, v: 0.15 }],
  archer: [{ k: 'range', n: '射程', d: (u) => `弓箭手射程 +18%`, v: 0.18 }, { k: 'aspd', n: '連射', d: (u) => `弓箭手攻擊速度 +20%`, v: 0.2 }],
  xbow: [{ k: 'range', n: '射程', d: (u) => `弩兵射程 +18%`, v: 0.18 }, { k: 'counter', n: '破甲', d: (u) => `弩兵打騎士、盾兵時再 +30%`, v: 0.3 }],
  mage: [{ k: 'splash', n: '範圍', d: (u) => `法師火球範圍 +30%`, v: 0.3 }, { k: 'burn', n: '烈焰', d: (u) => `法師命中後燃燒，3 秒共 40% 傷害`, v: 0.4 }],
  assassin: [{ k: 'crit', n: '致命', d: (u) => `刺客暴擊率 +15%`, v: 0.15 }],
  priest: [{ k: 'heal', n: '聖療', d: (u) => `祭司治療量 +35%`, v: 0.35 }],
  dragon: [], colossus: [], wolfrider: [], skel: [], wolf: [],
};
function baseUp() { return { atk: 1, def: 1, hp: 1, reflect: 0, counter: 0, regen: 0, cleave: 0, charge: 0, spd: 1, range: 1, aspd: 1, splash: 1, burn: 0, crit: 0, heal: 1 }; }
function applyUpg(up, k, v) { if (k === 'def') up.def *= 1 - v; else if (['atk', 'hp', 'spd', 'range', 'aspd', 'splash', 'heal'].includes(k)) up[k] += v; else up[k] += v; }
const xpNeed = l => 22 + 14 * (l - 1);

// ================= 領主技能卡（開局選 3 張帶進戰場）=================
// r：稀有度（0 普通、1 稀有、2 史詩，影響掉落機率）。t：卡片階級 0~4（白綠藍紫金），效果隨階級提升
const SKILLS = [
  { id: 'meteor', n: '流星', ic: 'sk33', r: 0, cd: 20, d: t => `最密集的敵群落下流星，造成 ${Math.round(60 * sm(t))} 傷害＋25% 最大生命` },
  { id: 'chain', n: '雷霆鎖鏈', ic: 'sk21', r: 0, cd: 14, d: t => `閃電連鎖 ${5 + t} 個敵人，各 ${Math.round(70 * sm(t))} 傷害` },
  { id: 'warcry', n: '戰吼', ic: 'sk34', r: 0, cd: 24, d: t => `全軍攻擊 +${Math.round(30 * sm(t))}%，持續 6 秒` },
  { id: 'heal', n: '治癒之光', ic: 'sk13', r: 0, cd: 24, d: t => `全軍回復 ${Math.round(30 * sm(t))}% 生命` },
  { id: 'arrowrain', n: '箭雨', ic: 'sk11', r: 0, cd: 20, d: t => `敵群上空箭雨 3 秒，每秒 ${Math.round(26 * sm(t))} 傷害` },
  { id: 'quake', n: '震地', ic: 'sk2', r: 0, cd: 24, d: t => `震暈身邊敵人 ${(1.5 + 0.2 * t).toFixed(1)} 秒並造成 ${Math.round(25 * sm(t))} 傷害` },
  { id: 'haste', n: '疾風', ic: 'sk18', r: 0, cd: 22, d: t => `全軍移動 +35%、攻速 +${Math.round(25 * sm(t))}%，6 秒` },
  { id: 'frostnova', n: '冰霜新星', ic: 'sk42', r: 0, cd: 22, d: t => `冰凍身邊敵人 ${(1.5 + 0.25 * t).toFixed(1)} 秒，造成 ${Math.round(30 * sm(t))} 傷害` },
  { id: 'firestorm', n: '烈焰風暴', ic: 'sk17', r: 1, cd: 24, d: t => `敵群處燃起火海 5 秒，每秒 ${Math.round(18 * sm(t))} 傷害` },
  { id: 'judgment', n: '審判', ic: 'sk15', r: 1, cd: 16, d: t => `對附近最強的敵兵降下 ${Math.round(260 * sm(t))} 點神聖傷害` },
  { id: 'holyshield', n: '神聖護盾', ic: 'sk32', r: 1, cd: 26, d: t => `全軍受到傷害 -${Math.round(40 + 5 * t)}%，持續 5 秒` },
  { id: 'root', n: '荊棘纏繞', ic: 'sk20', r: 1, cd: 20, d: t => `敵群無法移動 ${(3 + 0.4 * t).toFixed(1)} 秒，期間受傷 +15%` },
  { id: 'drain', n: '靈魂汲取', ic: 'sk38', r: 1, cd: 22, d: t => `吸取身邊敵人 ${Math.round(40 * sm(t))} 生命，治療自己的部隊` },
  { id: 'poison', n: '毒霧', ic: 'sk31', r: 1, cd: 22, d: t => `毒霧 6 秒，每秒 ${Math.round(12 * sm(t))} 傷害並緩速 40%` },
  { id: 'wolves', n: '狼群召喚', ic: 'sk22', r: 1, cd: 30, d: t => `召喚 ${3 + t} 匹戰狼協助作戰 25 秒` },
  { id: 'skeletons', n: '亡者召喚', ic: 'sk28', r: 1, cd: 30, d: t => `召喚 ${5 + t} 名骷髏兵協助作戰 25 秒` },
  { id: 'charge', n: '衝鋒號角', ic: 'sk14', r: 1, cd: 20, d: t => `全軍速度翻倍 2.5 秒，下一擊傷害 +${Math.round(100 * sm(t))}%` },
  { id: 'berserk', n: '狂暴', ic: 'sk0', r: 1, cd: 26, d: t => `全軍攻擊 +${Math.round(60 * sm(t))}%，但受到傷害 +20%，6 秒` },
  { id: 'execute', n: '斬首', ic: 'sk26', r: 2, cd: 25, d: t => `重擊附近敵方領主 ${Math.round(140 * sm(t))} 點＋10% 最大生命（無視護衛）` },
  { id: 'silence', n: '沉默詛咒', ic: 'sk29', r: 2, cd: 28, d: t => `附近敵方領主 ${6 + t} 秒無法施放技能，法師與祭司停手 3 秒` },
  { id: 'conscript', n: '緊急徵召', ic: 'sk3', r: 2, cd: 45, d: t => `立刻徵召 ${3 + t} 名你最多的兵種（永久加入）` },
  { id: 'revive', n: '英靈復甦', ic: 'sk39', r: 2, cd: 40, d: t => `復活最近 10 秒陣亡的 ${6 + 2 * t} 名士兵` },
  { id: 'timestop', n: '時間凝滯', ic: 'sk16', r: 2, cd: 40, d: t => `凍結身邊所有敵人 ${(2 + 0.3 * t).toFixed(1)} 秒` },
  { id: 'kingblade', n: '王者之劍', ic: 'sk1', r: 2, cd: 24, d: t => `領主 8 秒內攻擊 ×${(2.5 + 0.3 * t).toFixed(1)} 並橫掃周圍` },
];
function sm(t) { return 1 + 0.3 * (t || 0); }
const SK = {}; SKILLS.forEach(s => SK[s.id] = s);
const STARTER_SKILLS = ['meteor', 'warcry', 'heal', 'chain', 'arrowrain', 'quake'];

// ================= 毒圈 =================
const PHASES = [
  { wait: 125, shrink: 45, r: 0.64, dps: 0.03 },
  { wait: 60, shrink: 38, r: 0.40, dps: 0.05 },
  { wait: 50, shrink: 32, r: 0.22, dps: 0.08 },
  { wait: 38, shrink: 28, r: 0.09, dps: 0.12 },
  { wait: 28, shrink: 24, r: 0.0, dps: 0.18 },
];

// ================= 局外：卡片、裝備、寶箱 =================
const TIER = [{ n: '白', f: 'frame_white', c: '#d8d8d8' }, { n: '綠', f: 'frame_green', c: '#6fd06f' }, { n: '藍', f: 'frame_blue', c: '#5aa9ff' }, { n: '紫', f: 'frame_purple', c: '#c77dff' }, { n: '金', f: 'frame_gold', c: '#ffc24a' }];
const CARD_NEED = [10, 20, 30, 40];   // 升到下一階需要的重複卡片數
const MAT_NEED = [40, 120, 300, 700]; // 升到下一階需要的強化石
const GRAR = [{ n: '普通', m: 1, f: 'frame_white' }, { n: '精良', m: 2, f: 'frame_green' }, { n: '稀有', m: 3.2, f: 'frame_blue' }, { n: '史詩', m: 5, f: 'frame_purple' }, { n: '傳說', m: 8, f: 'frame_gold' }];
const GSLOT = {
  weapon: { n: '武器', ic: 'sk40', names: ['鐵劍', '精鋼長劍', '符文劍', '黑曜戰斧', '屠龍刃'] },
  helm: { n: '頭盔', ic: 'sk5', names: ['皮帽', '鐵盔', '騎士盔', '秘銀盔', '龍角冠'] },
  armor: { n: '鎧甲', ic: 'sk35', names: ['皮甲', '鎖子甲', '騎士板甲', '秘銀鎧', '龍鱗鎧'] },
  acc: { n: '飾品', ic: 'sk38', names: ['銅戒', '軍徽', '狼牙項鍊', '月光護符', '王者印璽'] },
};
const CHEST_T = [null,
  { n: '米色寶箱', gear: [55, 30, 12, 3, 0], uc: 12, sc: 4, mat: 40, skr: [80, 18, 2], c: '#e8d9b0' },
  { n: '銀色寶箱', gear: [25, 38, 27, 9, 1], uc: 24, sc: 8, mat: 90, skr: [62, 30, 8], c: '#cfd8e3' },
  { n: '金色寶箱', gear: [4, 20, 40, 28, 8], uc: 45, sc: 15, mat: 180, skr: [45, 38, 17], c: '#ffc24a' },
];
const expNeed = l => 100 + 60 * (l - 1);

// ================= 美術載入（失敗時改用簡單圖形）=================
const IMG = {}, IMG_OK = {};
let artPending = 0, artTotal = 0;
const ART_FILES = { hero: 'b5-heroes.webp', npc: 'b5-npc.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp' };
const ART_VER = { tile2: 21, town: 21 };
function artUrl(n, f) { return new URL(ART_BASE + f + '?v=' + (ART_VER[n] || 24), document.baseURI).href; }
function loadArt(done) {
  const names = Object.keys(ART_FILES); artPending = artTotal = names.length;
  let fired = false; const finish = () => { if (fired) return; fired = true; buildGround(); done(); };
  const fin = () => { artPending--; const el = document.getElementById('loadBar'); if (el) el.style.width = ((artTotal - artPending) / artTotal * 100) + '%'; if (artPending === 0) finish(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; fin(); };
    im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = artUrl(n, ART_FILES[n]);
  }
  // 場景道具（焦樹、旗幟、斷柱、遺跡門）較大，背景載入，沒載到也能玩
  const t = new Image(); IMG.town = t; t.onload = () => { IMG_OK.town = true; }; t.onerror = () => { IMG_OK.town = false; }; t.src = artUrl('town', 'pv-town.webp');
  setTimeout(() => { if (artPending > 0) { artPending = 0; finish(); } }, 15000); // 網路太慢時不卡住
}
function srcOf(sp) { const sm = ATLAS[sp.src][sp.key]; if (!sm) return [null, null]; const n = sp.src === 'mon' ? 'm' + (sm.g + 1) : sp.src; return IMG_OK[n] ? [IMG[n], sm] : [null, sm]; }

// 每種角色依顯示大小預先縮圖成小畫布（走路 8 格＋攻擊 6 格，右向與鏡像），之後每隻兵只要一次 drawImage
const SCACHE = new Map();
const AACT = { walk: [16, 8], attack: [48, 6] };
function sprCache(name, px) {
  const q = Math.max(12, Math.round(px / 8) * 8);
  const ck = name + '|' + q; const c0 = SCACHE.get(ck); if (c0) return c0;
  const sp = SPR[name]; if (!sp) return null; const [im, sm] = srcOf(sp); if (!im) return null;
  const k = q / ((sm.hS || 170) * sm.s);
  const fw = Math.ceil(sm.cw * k), fh = Math.ceil(sm.ch * k);
  const cv = document.createElement('canvas'); cv.width = fw * 14; cv.height = fh * 2;
  const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
  let col = 0;
  for (const act of ['walk', 'attack']) {
    const [st, n] = AACT[act];
    for (let f = 0; f < n; f++) {
      const i = (sm.d3 ? st * 3 / 4 : st) + 1 * n + f;
      const sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
      g.drawImage(im, sx, sy, sm.cw, sm.ch, col * fw, 0, fw, fh);
      g.save(); g.translate(col * fw + fw, fh); g.scale(-1, 1); g.drawImage(im, sx, sy, sm.cw, sm.ch, 0, 0, fw, fh); g.restore();
      col++;
    }
  }
  const c = { cv, fw, fh, ax: sm.ax * k, ay: sm.ay * k, q };
  SCACHE.set(ck, c); return c;
}
function drawSpr(ctx, name, x, y, h, act, f, left, flash, zpx, sy2) {
  const c = sprCache(name, h * zpx); if (!c) return false;
  const s = h / c.q, col = act === 'attack' ? 8 + f : f, sy = left ? c.fh : 0, ax = left ? c.fw - c.ax : c.ax;
  const k2 = sy2 || 1;
  const dx = x - ax * s, dy = y - c.ay * s * k2, dw = c.fw * s, dh = c.fh * s * k2;
  ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh);
  if (flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, flash * 6) * (ctx.globalAlpha || 1); ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  return true;
}
function drawUI(ctx, key, x, y, w, h, al) {
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  if (al !== undefined) ctx.globalAlpha = al;
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h / 2, w, h);
  if (al !== undefined) ctx.globalAlpha = 1;
  return true;
}
function drawTown(ctx, key, x, y, w, al) { // 以底部中心為錨點
  const r = ATLAS.town[key]; if (!r || !IMG_OK.town) return false;
  const h = w * r[3] / r[2];
  if (al !== undefined) ctx.globalAlpha = al;
  ctx.drawImage(IMG.town, r[0], r[1], r[2], r[3], x - w / 2, y - h * 0.94, w, h);
  if (al !== undefined) ctx.globalAlpha = 1;
  return true;
}

// ================= 地面：暗色戰場（泥土、碎石、苔蘚，石板遺跡另外疊）=================
// 1024 方塊無縫 pattern：深色泥土為底，用柔邊斑塊混入其他地磚，最後壓暗並加上明暗起伏
let GROUND = null, PLAZAS = [], SHADOW = null, VIGNETTE = null, VIG_KEY = '';
function tileSrc(set, key, v) { const T = set === 'tile2' ? ATLAS.tile2 : ATLAS.tile; const y = T[key]; const im = IMG[set]; if (y === undefined || !IMG_OK[set]) return null; return [im, (v || 0) * 128, y]; }
function tilePattern(g, src, rot) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const cg = c.getContext('2d');
  cg.drawImage(src[0], src[1], src[2], 128, 128, 0, 0, 128, 128);
  const p = g.createPattern(c, 'repeat');
  if (rot && p.setTransform) p.setTransform(new DOMMatrix().rotate(rot));
  return p;
}
function blobMask(S, n, soft, rnd) {
  const m = document.createElement('canvas'); m.width = m.height = S; const g = m.getContext('2d');
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, d = rnd() * S * 0.22, x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d, r = S * (0.18 + rnd() * 0.18);
    const gr = g.createRadialGradient(x, y, r * (1 - soft), x, y, r); gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }
  return m;
}
function stamp(g, W, src, S, x, y, n, soft, alpha, rnd) {
  const c = document.createElement('canvas'); c.width = c.height = S; const cg = c.getContext('2d');
  cg.fillStyle = tilePattern(cg, src, Math.floor(rnd() * 4) * 90); cg.fillRect(0, 0, S, S);
  cg.globalCompositeOperation = 'destination-in'; cg.drawImage(blobMask(S, n, soft, rnd), 0, 0);
  g.globalAlpha = alpha;
  for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const px = x + ox - S / 2, py = y + oy - S / 2; if (px < W && py < W && px + S > 0 && py + S > 0) g.drawImage(c, px, py); }
  g.globalAlpha = 1;
}
function buildGround() {
  let s = 1234567; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const W = 1024, cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('2d');
  const base = tileSrc('tile', '20');
  if (!base) { g.fillStyle = '#2a231c'; g.fillRect(0, 0, W, W); GROUND = cv; return; }
  g.fillStyle = tilePattern(g, base, 0); g.fillRect(0, 0, W, W);
  const mix = [['tile', '15', 0.75], ['tile', '17', 0.85], ['tile2', '12', 0.6], ['tile2', '19', 0.7], ['tile2', '23', 0.55], ['tile', '18', 0.45], ['tile', '20', 1]];
  for (let i = 0; i < 26; i++) {
    const m = mix[i % mix.length]; const src = tileSrc(m[0], m[1], Math.floor(rnd() * 4)) || base;
    stamp(g, W, src, 200 + Math.floor(rnd() * 220), rnd() * W, rnd() * W, 5, 0.9, m[2], rnd);
  }
  // 明暗起伏
  for (let i = 0; i < 22; i++) {
    const x = rnd() * W, y = rnd() * W, r = 90 + rnd() * 220, dark = rnd() < 0.65;
    for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      gr.addColorStop(0, dark ? 'rgba(8,6,10,0.35)' : 'rgba(255,220,170,0.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r);
    }
  }
  g.fillStyle = 'rgba(16,12,18,0.42)'; g.fillRect(0, 0, W, W);
  GROUND = cv;
  // 遺跡石板地（放在營地與廢墟處）
  PLAZAS = [];
  const ps = [['tile', '1'], ['tile', '4'], ['tile', '21'], ['tile', '22'], ['tile', '1'], ['tile', '6']];
  for (let i = 0; i < ps.length; i++) {
    const S = 360, c = document.createElement('canvas'); c.width = c.height = S; const cg = c.getContext('2d');
    const src = tileSrc(ps[i][0], ps[i][1], i % 4); if (!src) continue;
    cg.fillStyle = tilePattern(cg, src, (i % 4) * 90); cg.fillRect(0, 0, S, S);
    // 破損：挖掉一些小洞
    cg.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < 7; k++) { const x = rnd() * S, y = rnd() * S, r = 14 + rnd() * 34; const gr = cg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,0.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); cg.fillStyle = gr; cg.fillRect(x - r, y - r, 2 * r, 2 * r); }
    cg.globalCompositeOperation = 'destination-in'; cg.drawImage(blobMask(S, 6, 0.55, rnd), 0, 0);
    cg.globalCompositeOperation = 'source-atop'; cg.fillStyle = i === 2 ? 'rgba(20,16,24,0.55)' : 'rgba(20,16,24,0.42)'; cg.fillRect(0, 0, S, S);
    PLAZAS.push(c);
  }
}
function buildShadow() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 32; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 16, 2, 32, 16, 30); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.setTransform(1, 0, 0, 0.5, 0, 8); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SHADOW = c;
}
function vignette(W, H) {
  const k = W + 'x' + H; if (VIG_KEY === k) return VIGNETTE; VIG_KEY = k;
  const c = document.createElement('canvas'); c.width = Math.max(2, W >> 1); c.height = Math.max(2, H >> 1); const g = c.getContext('2d');
  const gr = g.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.35, c.width / 2, c.height / 2, Math.hypot(c.width, c.height) * 0.56);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,2,8,0.62)'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  VIGNETTE = c; return c;
}
// CSS 圖示（取自 UI 圖集）
function iconEl(key, size) {
  const r = ATLAS.ui[key]; const d = document.createElement('div'); d.className = 'ic';
  d.style.width = d.style.height = size + 'px';
  if (r && IMG_OK.ui) {
    const f = size / Math.max(r[2], r[3]), W = IMG.ui.naturalWidth, H = IMG.ui.naturalHeight;
    d.style.background = `url(${IMG.ui.src}) no-repeat`; d.style.backgroundSize = `${W * f}px ${H * f}px`; d.style.backgroundPosition = `${-r[0] * f}px ${-r[1] * f}px`;
  } else { d.style.background = 'radial-gradient(#6b5532,#1a140e)'; }
  return d;
}
function framedIcon(key, frame, size) {
  const w = document.createElement('div'); w.style.cssText = `position:relative;width:${size}px;height:${size}px;flex:none`;
  const a = iconEl(key, size * 0.8); a.style.cssText += `;position:absolute;left:${size * 0.1}px;top:${size * 0.1}px`;
  w.appendChild(a); if (frame) { const f = iconEl(frame, size); f.style.cssText += ';position:absolute;left:0;top:0;background-color:transparent'; w.appendChild(f); }
  return w;
}
// 兵種頭像（從角色圖裁出走路第一格）
const PORT = new Map();
function unitPortrait(ti, size) {
  const U = UNITS[ti]; const cv = document.createElement('canvas'); cv.width = cv.height = size * 2; cv.style.width = cv.style.height = size + 'px'; cv.className = 'port';
  const g = cv.getContext('2d');
  const c = sprCache(U.spr, size * 2 * (U.rare ? 0.9 : 0.95));
  if (c) { const s = 1; g.drawImage(c.cv, 0, 0, c.fw, c.fh, size - c.ax, size * 2 * 0.97 - c.ay, c.fw, c.fh); }
  else { g.fillStyle = U.c; g.beginPath(); g.arc(size, size, size * 0.6, 0, 7); g.fill(); }
  return cv;
}

// ================= 存檔（legion-save-v2；v1 舊存檔不讀取）=================
function defCards() {
  const c = {};
  for (const u of NORMAL_UNITS) c['u_' + u.id] = { n: 0, t: 0 };
  for (const s of STARTER_SKILLS) c['s_' + s] = { n: 0, t: 0 };
  return c;
}
function defSave() { return { v: 2, lvl: 1, exp: 0, mat: 60, chests: { 1: 1, 2: 0, 3: 0 }, inv: [], eq: { weapon: null, helm: null, armor: null, acc: null }, cards: defCards(), loadout: ['meteor', 'warcry', 'heal'], army: { shield: 5, spear: 3, archer: 3, priest: 1 }, diff: 'normal', stats: { matches: 0, wins: 0, best: 0, kills: 0, top3: 0 }, nid: 1 }; }
let SAVE = defSave();
function loadSave() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (s && s.v === 2) {
      const d = defSave(); SAVE = Object.assign(d, s);
      SAVE.chests = Object.assign(d.chests, s.chests || {}); SAVE.eq = Object.assign(d.eq, s.eq || {}); SAVE.stats = Object.assign(d.stats, s.stats || {});
      SAVE.cards = Object.assign(defCards(), s.cards || {});
      if (!Array.isArray(SAVE.inv)) SAVE.inv = [];
      if (!Array.isArray(SAVE.loadout)) SAVE.loadout = d.loadout;
      SAVE.loadout = SAVE.loadout.filter(id => SK[id] && SAVE.cards['s_' + id]).slice(0, 3);
    }
  } catch (e) { SAVE = defSave(); }
}
function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { } }
function gearById(id) { return SAVE.inv.find(g => g.id === id) || null; }
function cardOf(kind, id) { return SAVE.cards[kind + '_' + id] || null; }
function unitTier(ti) { const c = SAVE.cards['u_' + UNITS[ti].id]; return c ? c.t : 0; }
function skillTier(id) { const c = SAVE.cards['s_' + id]; return c ? c.t : 0; }
// 領主能力只來自裝備
const HERO_BASE = { atk: 26, hp: 700, def: 0 };
function heroStats() {
  const b = { atk: HERO_BASE.atk, hp: HERO_BASE.hp, def: HERO_BASE.def };
  for (const s in GSLOT) { const g = gearById(SAVE.eq[s]); if (g) for (const k in g.st) b[k] += g.st[k]; }
  b.def = Math.min(0.6, b.def);
  return b;
}
function avgUnitTier() { let s = 0; for (const u of NORMAL_UNITS) s += unitTier(u.ti); return s / NORMAL_UNITS.length; }

// ================= 戰場模擬 =================
let G = null;
const dist = (a, b) => hyp(a.x - b.x, a.y - b.y);
function hostile(a, b) { return a !== b && !(a.neutral && b.neutral) && (a.neutral || b.neutral || G.t >= PEACE); }
const GA = 2.39996;

function makeArmy(o) {
  const a = { id: G.armies.length, name: o.name, color: o.color, isPlayer: !!o.isPlayer, neutral: !!o.neutral, profKey: o.prof || null, prof: o.prof ? AI_PROFILES[o.prof] : null,
    units: [], hero: null, kills: 0, absorbed: 0, recruited: 0, alive: true, place: 0, dmgFrom: {}, lastCombat: -99, engageCount: 0,
    skills: [], bf: {}, silence: 0, think: rand() * 0.5, goal: null, mode: '', home: o.home || null, power: 0, maxPower: 0, fx: 0, fy: 0, nvx: 0, nvy: 1, tick: rand() * 0.5,
    lvl: o.lvl || 1, origCount: 0, rare: !!o.rare, ctype: o.ctype, deathT: 0, popT: 0,
    xp: 0, lv: 1, up: [], upl: [], tier: o.tier || [], fallen: [], black: {}, heroKills: 0, picks: [] };
  G.armies.push(a); return a;
}
function upOf(A, ti) { return A.up[ti] || (A.up[ti] = baseUp()); }
function lvlMul(l) { return [1 + 0.3 * (l - 1), 1 + 0.25 * (l - 1)]; }
function statUnit(u) {
  const T = UNITS[u.ti], A = u.army, up = upOf(A, u.ti), [hm, am] = lvlMul(u.lvl), tm = 1 + 0.12 * (A.tier[u.ti] || 0);
  const f = u.maxHp ? u.hp / u.maxHp : 1;
  u.maxHp = T.hp * hm * tm * up.hp; u.hp = Math.max(1, f * u.maxHp); u.atk = T.atk * am * tm;
}
function makeUnit(a, ti, lvl, x, y) {
  const T = UNITS[ti];
  const u = { army: a, ti, lvl, spr: T.spr, x, y, vx: 0, vy: 0, hp: 1, maxHp: 0, atk: 0, cd: rand() * T.cd, tgt: null, search: rand() * 0.3,
    burn: 0, burnDps: 0, burnSrc: null, frz: 0, stun: 0, root: 0, slow: 0, sil: 0, flash: 0, atkA: 0, anim: rand() * 10, left: rand() < 0.5,
    hero: false, dead: false, newTgt: true, glow: 0, r: T.rare ? 16 : 9, si: 0, h: T.h, ttl: 0, chg: 0 };
  statUnit(u); u.hp = u.maxHp;
  a.units.push(u); G.units.push(u); return u;
}
function setLevel(u, l) { u.lvl = l; statUnit(u); }
function makeHero(a, spr, x, y, st) {
  const u = { army: a, ti: -1, lvl: 1, spr, x, y, vx: 0, vy: 0, hp: st.hp, maxHp: st.hp, atk: st.atk, def: st.def || 0, cd: 0, range: 40, spd: 165, tgt: null, search: 0,
    burn: 0, burnDps: 0, burnSrc: null, frz: 0, stun: 0, root: 0, slow: 0, sil: 0, flash: 0, atkA: 0, anim: 0, left: false, hero: true, dead: false, newTgt: true, glow: 0, r: 15, si: 0, h: 84 };
  a.hero = u; G.units.push(u); return u;
}
function upow(u) { if (u.hero) return 0; const T = UNITS[u.ti], up = u.army.up[u.ti]; return (u.maxHp * u.atk * (up ? up.atk / up.def : 1) / T.cd) / 42 * (T.splash ? 1.5 : 1) * (T.heal ? 1.6 : 1) * (0.5 + 0.5 * u.hp / u.maxHp); }
function calcPower(a) { let p = 0; for (const u of a.units) p += upow(u); if (a.hero && !a.hero.dead) p += 40 * (0.4 + 0.6 * a.hero.hp / a.hero.maxHp); return p; }
function bf(A, k, d) { const b = A.bf[k]; return b && b.t > 0 ? b.v : d; }
function setBf(A, k, v, t) { A.bf[k] = { v, t }; }

// ---------- 空間格網（快速找最近敵人）----------
const CELL = 80; let GN = 0, gHead = null, gNext = null;
function cellXY(v) { return clamp(((v + WR) / CELL) | 0, 0, GN - 1); }
function gridBuild() {
  const U = G.units; GN = Math.ceil(WR * 2 / CELL) + 1;
  if (!gHead || gHead.length !== GN * GN) gHead = new Int32Array(GN * GN);
  gHead.fill(-1);
  if (!gNext || gNext.length < U.length) gNext = new Int32Array(Math.max(2048, U.length * 2));
  for (let i = 0; i < U.length; i++) { const u = U[i], c = cellXY(u.y) * GN + cellXY(u.x); gNext[i] = gHead[c]; gHead[c] = i; }
  G.gridLen = U.length;
}
function query(x, y, r, fn) {
  const x0 = cellXY(x - r), x1 = cellXY(x + r), y0 = cellXY(y - r), y1 = cellXY(y + r), U = G.units;
  for (let gy = y0; gy <= y1; gy++) for (let gx = x0; gx <= x1; gx++) for (let i = gHead[gy * GN + gx]; i !== -1; i = gNext[i]) { const u = U[i]; if (!u.dead) fn(u); }
}
function dxq(a, b) { return hyp(a.x - b.x, a.y - b.y); }
function campR(c) { return 16 * Math.sqrt(c.origCount) + 40; }
// 中立營地只在有人靠近營地或被攻擊時才反擊；軍團也只在領主靠近營地時才去打它（路過不會誤觸）
function nearestEnemy(u, r, guardR) {
  const A = u.army; let best = null, bd = r * r; const home = A.neutral ? A.home : null;
  const hot = G.t - A.lastCombat < 2, pvp = G.t - (A.lastPvp || -99) < 2, engaged = A.neutral && hot, cr = A.neutral ? campR(A) + 60 : 0, H = A.hero;
  const T = u.ti >= 0 ? UNITS[u.ti] : null, back = T && (T.backline || T.charge);
  query(u.x, u.y, r, e => {
    if (!hostile(A, e.army)) return;
    if (home && !engaged && hyp(e.x - home.x, e.y - home.y) > cr) return;
    if (!home && e.army.neutral && H && !(e.tgt && e.tgt.army === A) && hyp(H.x - e.army.home.x, H.y - e.army.home.y) > campR(e.army) + 170) return;
    if (!home && !e.army.neutral && !pvp && !(e.tgt && e.tgt.army === A) && (dxq(e, u) > r * 0.45)) return; // 對其他軍團：要貼近（或已在交戰）才開打
    if (guardR && H && hyp(e.x - H.x, e.y - H.y) > guardR) return; // 護衛只打靠近領主的敵人
    const dx = e.x - u.x, dy = e.y - u.y; let d2 = (dx * dx + dy * dy) * (e.hero ? (home ? 8 : 2.5) : 1);
    if (back && e.ti >= 0) { const E = UNITS[e.ti]; if (E.ranged || E.heal) d2 *= T.backline ? 0.3 : 0.55; }
    if (u.ti >= 0 && e.ti >= 0 && BEAT[u.ti][e.ti] > 1) d2 *= 0.7;
    if (d2 < bd) { if (home && hyp(e.x - home.x, e.y - home.y) > 320) return; bd = d2; best = e; }
  });
  return best;
}
function enemiesNear(A, x, y, r) { const out = []; query(x, y, r, e => { if (hostile(A, e.army) && hyp(e.x - x, e.y - y) <= r) out.push(e); }); return out; }
function alliesNear(A, x, y, r) { const out = []; query(x, y, r, e => { if (e.army === A && !e.hero && hyp(e.x - x, e.y - y) <= r) out.push(e); }); return out; }

// ---------- 開局 ----------
function aiTiers(P) {
  const avg = avgUnitTier(), base = clamp(Math.round(P.cardTier * 0.6 + avg * 0.7), 0, 4);
  return UNITS.map((u, i) => u.rare || u.summon ? 0 : clamp(base + (rand() < 0.3 ? 1 : 0) - (rand() < 0.25 ? 1 : 0), 0, 4));
}
function newMatch(diffKey, opts = {}) {
  if (Q.get('seed')) seed = (+Q.get('seed')) >>> 0;
  G = { t: 0, armies: [], units: [], camps: [], proj: [], fx: [], texts: [], parts: [], feed: [], decals: [], props: [], plazas: [], zones: [], delayed: [], corpses: [], pings: [],
    over: false, paused: false, spectate: false, shake: 0, banner: null, aliveN: 0, diff: diffKey, totalN: 10, endT: 0, stepN: 0, rareNext: 70 + rand() * 20, rareN: 0 };
  const C = { cx: 0, cy: 0, r: WR, sx: 0, sy: 0, sr: WR, ncx: 0, ncy: 0, nr: WR * PHASES[0].r, phase: 0, state: 'wait', timer: PHASES[0].wait, dmgT: 0 };
  { const ang = rand() * 6.283, d = rand() * (WR - C.nr) * 0.6; C.ncx = Math.cos(ang) * d; C.ncy = Math.sin(ang) * d; }
  G.circle = C;
  // 出生點：10 個領主平均分布在外圈
  const spawns = []; const a0 = rand() * 6.283;
  for (let i = 0; i < 10; i++) { const a = a0 + i * 6.283 / 10 + rr(-0.12, 0.12), d = WR * rr(0.76, 0.84); spawns.push({ x: Math.cos(a) * d, y: Math.sin(a) * d }); }
  // 玩家：領主能力只看裝備；兵種強度看卡片階級
  const hs = heroStats();
  const pa = makeArmy({ name: '你', color: '#ffd34d', isPlayer: true, prof: AUTO ? 'strong' : null, tier: UNITS.map(u => u.rare || u.summon ? 0 : unitTier(u.ti)) });
  makeHero(pa, 'knight', spawns[0].x, spawns[0].y, hs);
  for (const id in SAVE.army) { const ti = UI_IDX[id]; for (let k = 0; k < SAVE.army[id]; k++) makeUnit(pa, ti, 1, spawns[0].x + rr(-50, 50), spawns[0].y + rr(-50, 50)); }
  pa.skills = SAVE.loadout.map(id => ({ id, t: skillTier(id), cd: 3 }));
  G.player = pa;
  // AI 領主
  const mix = (DIFFICULTY[diffKey] || DIFFICULTY.normal).mix.slice(); const names = AI_NAMES.slice().sort(() => rand() - 0.5);
  for (let i = 0; i < 9; i++) {
    const pk = mix[i], P = AI_PROFILES[pk], sp = spawns[i + 1];
    const a = makeArmy({ name: names[i], color: AI_COLORS[i], prof: pk, tier: aiTiers(P) });
    const hm = 1 + 0.18 * P.cardTier + 0.1 * avgUnitTier();
    makeHero(a, pick(['knight', 'elf', 'mage']), sp.x, sp.y, { hp: 700 * hm, atk: 26 * hm, def: 0.04 * P.cardTier });
    const n = Math.max(7, 12 + P.startTroops + ri(-1, 2));
    const core = [pick(['shield', 'knight', 'vine']), pick(['spear', 'shield', 'cav']), pick(['archer', 'xbow', 'mage']), pick(['priest', 'assassin', 'archer'])];
    for (let j = 0; j < n; j++) makeUnit(a, UI_IDX[core[j % 4]], 1, sp.x + rr(-50, 50), sp.y + rr(-50, 50));
    const pool = SKILLS.slice().sort(() => rand() - 0.5).slice(0, 3);
    a.skills = pool.map(s => ({ id: s.id, t: clamp(P.cardTier + Math.round(avgUnitTier() * 0.5), 0, 4), cd: 5 + rand() * 10 }));
  }
  G.aliveN = 10;
  // 中立營地：越靠中央等級越高；都是一般兵種
  const camps = []; let tries = 0;
  while (camps.length < 50 && tries++ < 5000) {
    const ang = rand() * 6.283, d = Math.sqrt(rand()) * (WR - 150); const x = Math.cos(ang) * d, y = Math.sin(ang) * d;
    if (camps.some(c => hyp(c.x - x, c.y - y) < 300)) continue;
    if (spawns.some(s => hyp(s.x - x, s.y - y) < 400)) continue;
    camps.push({ x, y, d });
  }
  for (const s of spawns) for (let k = 0; k < 2; k++) { const ang = rand() * 6.283; camps.push({ x: s.x + Math.cos(ang) * rr(430, 560), y: s.y + Math.sin(ang) * rr(430, 560), d: WR, easy: true }); }
  for (const c of camps) {
    let lvl = c.easy ? 1 : clamp(1 + Math.floor(Math.max(0, (1 - c.d / WR) - 0.15) * 7.5 + rand()), 1, 6);
    let ds = 1e9; for (const sp of spawns) ds = Math.min(ds, hyp(sp.x - c.x, sp.y - c.y)); lvl = Math.min(lvl, 1 + Math.floor(ds / 380)); /* 出生點附近不放高等營地 */
    const U = pick(NORMAL_UNITS);
    spawnCamp(c.x, c.y, U.ti, lvl, c.easy ? ri(4, 6) : 4 + lvl + ri(0, 4));
  }
  // 場景：遺跡石板、焦樹、岩石、斷柱、旗幟
  for (const c of G.camps) if (rand() < 0.55) G.plazas.push({ x: c.home.x + rr(-30, 30), y: c.home.y + rr(-20, 20), k: ri(0, 5), s: rr(0.75, 1.15), rot: ri(0, 3) });
  for (let i = 0; i < 26; i++) { const ang = rand() * 6.283, d = Math.sqrt(rand()) * (WR - 100); G.plazas.push({ x: Math.cos(ang) * d, y: Math.sin(ang) * d, k: ri(0, 5), s: rr(0.8, 1.4), rot: ri(0, 3) }); }
  const clear = (x, y, r) => !G.camps.some(c => hyp(c.home.x - x, c.home.y - y) < campR(c) + r) && !spawns.some(s => hyp(s.x - x, s.y - y) < 180);
  const P2 = (k, n, w0, w1, r) => { for (let i = 0, t = 0; i < n && t < n * 6; t++) { const ang = rand() * 6.283, d = Math.sqrt(rand()) * (WR - 60); const x = Math.cos(ang) * d, y = Math.sin(ang) * d; if (!clear(x, y, r)) continue; G.props.push({ k, x, y, w: rr(w0, w1), left: rand() < 0.5 }); i++; } };
  P2('tree_charred', 90, 90, 150, 50); P2('rock_volcanic', 120, 34, 70, 30); P2('rock_desert', 50, 30, 60, 30); P2('prop_fence_post', 50, 40, 60, 30); P2('gate_chaos', 4, 130, 160, 80); P2('gate_pride', 3, 130, 160, 80);
  for (const c of G.camps) if (rand() < 0.6) { const ang = rand() * 6.283, r = campR(c) + 14; G.props.push({ k: rand() < 0.5 ? 'prop_flag_red' : 'prop_flag_blue', x: c.home.x + Math.cos(ang) * r, y: c.home.y + Math.sin(ang) * r * 0.8, w: 54, left: false }); }
  for (let i = 0; i < 200; i++) { const ang = rand() * 6.283, d = Math.sqrt(rand()) * WR; G.decals.push({ x: Math.cos(ang) * d, y: Math.sin(ang) * d, s: rr(0.6, 1.6) }); }
  G.props.sort((a, b) => a.y - b.y);
  for (const a of G.armies) a.power = a.maxPower = calcPower(a);
  return G;
}
function spawnCamp(x, y, ti, lvl, n, rare) {
  const U = UNITS[ti];
  const c = makeArmy({ name: (rare ? '稀有 ' : '') + U.n, color: rare ? '#d070ff' : '#888', neutral: true, home: { x, y }, lvl, ctype: ti, rare });
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = (U.rare ? 40 : 16) * Math.sqrt(i) + 8; makeUnit(c, ti, lvl, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8); }
  c.origCount = n; G.camps.push(c); return c;
}
function spawnRare() {
  const C = G.circle, keys = ['dragon', 'colossus', 'wolfrider'], k = keys[G.rareN % 3]; G.rareN++;
  const cx = C.state === 'final' ? C.cx : C.ncx, cy = C.state === 'final' ? C.cy : C.ncy, R = Math.max(150, (C.state === 'final' ? C.r : C.nr) * 0.75);
  let pos = null;
  for (let t = 0; t < 60 && !pos; t++) {
    const ang = rand() * 6.283, d = Math.sqrt(rand()) * R, x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d;
    if (hyp(x, y) > WR - 150) continue;
    if (G.armies.some(a => !a.neutral && a.alive && a.hero && hyp(a.hero.x - x, a.hero.y - y) < 450)) continue;
    if (G.camps.some(c => hyp(c.home.x - x, c.home.y - y) < 200)) continue;
    pos = { x, y };
  }
  if (!pos) return;
  const n = { dragon: 3, colossus: 2, wolfrider: 4 }[k], lvl = clamp(2 + Math.floor(G.t / 100), 2, 7);
  const c = spawnCamp(pos.x, pos.y, UI_IDX[k], lvl, n, true);
  G.pings.push({ x: pos.x, y: pos.y, t: 0, camp: c });
  G.banner = { s: `稀有部隊出現：${UNITS[UI_IDX[k]].n} ×${n}！`, sub: '擊敗它們，就會加入你的軍團', t: 0, c: '#e7a6ff' };
  G.feed.unshift({ s: `★ 稀有部隊 ${UNITS[UI_IDX[k]].n} 出現了`, t: G.t, me: true }); if (G.feed.length > 5) G.feed.pop();
  addFx('portal_spin', pos.x, pos.y - 20, 200, 1.2);
}

// ---------- 經驗與局內升級 ----------
function gainXp(A, n) {
  if (!A || A.neutral || !A.alive) return;
  A.xp += n;
  while (A.xp >= xpNeed(A.lv)) {
    A.xp -= xpNeed(A.lv); A.lv++;
    const opts = upgOptions(A, 3);
    if (!opts.length) continue;
    if (A.isPlayer && !AUTO) { A.picks.push(opts); if (A.hero) addFx('levelup', A.hero.x, A.hero.y - 20, 150, 0.8); onPlayerLevel(); }
    else { const o = aiPickUpg(A, opts); doUpg(A, o); if (A.isPlayer && A.hero) { addFx('levelup', A.hero.x, A.hero.y - 20, 150, 0.8); txt(A.hero.x, A.hero.y - 100, o.label, '#ffe08a', 18, 1.4); } }
  }
}
function armyCounts(A) { const c = new Array(UNITS.length).fill(0); for (const u of A.units) c[u.ti]++; return c; }
function upgOptions(A, n) {
  const cnt = armyCounts(A), pool = [];
  for (let ti = 0; ti < UNITS.length; ti++) {
    if (!cnt[ti] || UNITS[ti].summon) continue;
    const U = UNITS[ti], list = UPG_COMMON.concat(UPG_SPECIAL[U.id] || []);
    for (const o of list) { const l = ((A.upl[ti] || {})[o.k] || 0); if (l >= 8) continue; pool.push({ ti, k: o.k, v: o.v, w: Math.sqrt(cnt[ti]) * (o.k === 'atk' || o.k === 'hp' ? 1.2 : 1), label: `${U.n} ${o.n}+`, desc: o.d(U, l), lvl: l, ic: U.ic }); }
  }
  const out = [];
  while (out.length < n && pool.length) {
    let tot = 0; for (const o of pool) tot += o.w; let x = rand() * tot, k = 0;
    while (k < pool.length - 1 && (x -= pool[k].w) > 0) k++;
    const o = pool.splice(k, 1)[0];
    if (out.length < 2 && pool.length >= 2 && out.some(p => p.ti === o.ti) && rand() < 0.6) { const alt = pool.findIndex(p => p.ti !== o.ti); if (alt >= 0) { pool.push(o); out.push(pool.splice(alt, 1)[0]); continue; } }
    out.push(o);
  }
  return out;
}
function doUpg(A, o) {
  const up = upOf(A, o.ti); applyUpg(up, o.k, o.v);
  const L = A.upl[o.ti] || (A.upl[o.ti] = {}); L[o.k] = (L[o.k] || 0) + 1;
  if (o.k === 'hp') for (const u of A.units) if (u.ti === o.ti) statUnit(u);
  if (A.isPlayer) G.lastUpg = o;
}
function aiPickUpg(A, opts) {
  const smart = A.prof ? A.prof.upgradeSmart : 1;
  if (rand() > smart) return opts[ri(0, opts.length - 1)];
  const cnt = armyCounts(A); let best = opts[0], bs = -1;
  for (const o of opts) { const s = cnt[o.ti] * (o.k === 'atk' ? 1.2 : o.k === 'hp' || o.k === 'def' ? 1.1 : 1) + rand(); if (s > bs) { bs = s; best = o; } }
  return best;
}

// ---------- 傷害 ----------
function txt(x, y, s, col, size, life, vy) { if (G.texts.length > 70) G.texts.shift(); G.texts.push({ x, y, s, c: col, size: size || 14, t: 0, life: life || 0.9, vy: vy === undefined ? -40 : vy }); }
function burst(x, y, col, n, sp) { for (let i = 0; i < n; i++) { if (G.parts.length > 420) G.parts.shift(); const a = Math.random() * 6.283, v = mr(0.3, 1) * (sp || 120); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, t: 0, life: mr(0.3, 0.7), c: col, s: mr(1.5, 3.5) }); } }
function addFx(k, x, y, size, dur, delay) { if (G.fx.length > 90) return; G.fx.push({ k, x, y, size, dur, t: -(delay || 0) }); }
function involvesPlayer(a, b) { return (a && a.isPlayer) || (b && b.isPlayer); }
function unitAtk(u) { const A = u.army; if (u.hero) return u.atk * bf(A, 'blade', 1); const up = A.up[u.ti]; return u.atk * (up ? up.atk : 1) * bf(A, 'atk', 1) * bf(A, 'berserk', 1); }

function hit(src, tgt, mult, kind) {
  if (tgt.dead) return 0;
  const A = src.army, S = src.ti >= 0 ? UNITS[src.ti] : null, up = S ? upOf(A, src.ti) : null;
  let d = unitAtk(src) * mult * rr(0.85, 1.15), big = false, label = '';
  if (S && tgt.ti >= 0) { const b = BEAT[src.ti][tgt.ti]; d *= b; if (b > 1 && up.counter) d *= 1 + up.counter; }
  if (tgt.ti >= 0) { const Tt = UNITS[tgt.ti]; if (S && S.fire && Tt.fireWeak) d *= Tt.fireWeak; if (kind === 'missile' && Tt.mdr && !(S && S.pierce)) d *= 1 - Tt.mdr; }
  if (S) {
    if (rand() < (S.crit || 0) + up.crit) { d *= 2; big = true; label = '暴擊'; }
    if (S.charge && src.newTgt) { d *= S.charge + up.charge; big = true; label = '衝鋒'; }
    if (src.chg > 0) { d *= 1 + src.chg; src.chg = 0; big = true; }
  }
  src.newTgt = false;
  const dealt = applyDamage(tgt, d, A, big, label);
  if (S && up.cleave && kind === 'melee') aoe(tgt.x, tgt.y, 50, d * up.cleave, A, 0, tgt);
  if (src.hero && bf(A, 'blade', 0)) aoe(tgt.x, tgt.y, 70, d * 0.6, A, 0, tgt);
  if (S && up.burn && !tgt.dead) { tgt.burn = 3; tgt.burnDps = d * up.burn / 3; tgt.burnSrc = A; }
  if (kind === 'melee' && tgt.ti >= 0 && !src.dead) { const tu = tgt.army.up[tgt.ti]; if (tu && tu.reflect) applyDamage(src, d * tu.reflect, tgt.army, false, ''); }
  return dealt;
}
function applyDamage(tgt, d, srcArmy, big, label, noGuard) {
  if (tgt.dead) return 0;
  const TA = tgt.army;
  if (tgt.ti >= 0) { const up = TA.up[tgt.ti]; if (up) d *= up.def; }
  d *= bf(TA, 'dr', 1) * (TA.bf.berserk && TA.bf.berserk.t > 0 ? 1.2 : 1);
  if (tgt.root > 0) d *= 1.15;
  if (tgt.hero) { d *= 1 - (tgt.def || 0); if (srcArmy && srcArmy.neutral) d *= 0.5; else if (G.t < PEACE + 30) d *= 0.5; /* 保護期剛結束的緩衝 */ if (!noGuard) { if (TA.units.length >= 6) d *= 0.3; else if (TA.units.length >= 2) d *= 0.55; } }
  tgt.hp -= d; tgt.flash = 0.12;
  if (srcArmy) {
    if (G.t - TA.lastCombat > 4) TA.engageCount = TA.units.length + 1;
    if (G.t - srcArmy.lastCombat > 4) srcArmy.engageCount = srcArmy.units.length + 1;
    TA.dmgFrom[srcArmy.id] = (TA.dmgFrom[srcArmy.id] || 0) + d; TA.lastCombat = G.t; srcArmy.lastCombat = G.t; if (!TA.neutral && !srcArmy.neutral) { TA.lastPvp = G.t; srcArmy.lastPvp = G.t; }
  }
  if (d >= 1 && involvesPlayer(TA, srcArmy) && camOn(tgt)) {
    const busy = G.texts.length > 28;
    if ((big || tgt.hero || label) && !(busy && Math.random() < 0.7)) txt(tgt.x + mr(-6, 6), tgt.y - tgt.h, (label ? label + ' ' : '') + Math.round(d), big ? '#ffb347' : TA.isPlayer ? '#ff6a6a' : '#fff', big ? 22 : 16, 0.8);
    else if (!busy && Math.random() < 0.22) txt(tgt.x + mr(-8, 8), tgt.y - tgt.h, Math.round(d), TA.isPlayer ? '#ff8a8a' : '#f2ead8', 13, 0.6);
  }
  if (tgt.hp <= 0) killUnit(tgt, srcArmy);
  return d;
}
function aoe(x, y, r, d, A, pct, excl, fx) {
  let n = 0;
  for (const e of enemiesNear(A, x, y, r)) if (e !== excl) { const dd = d + (pct ? e.maxHp * pct * (e.hero ? 0.25 : 1) : 0); applyDamage(e, dd, A, false, ''); if (fx) fx(e); n += dd; }
  return n;
}
function killUnit(u, killer) {
  if (u.dead) return; u.dead = true;
  const A = u.army;
  if (!u.hero) { const i = A.units.indexOf(u); if (i >= 0) A.units.splice(i, 1); }
  burst(u.x, u.y - 10, u.hero ? '#ffd34d' : '#7a1a14', u.hero ? 30 : 6, u.hero ? 200 : 90);
  if (camOn(u) && G.corpses.length < 140) G.corpses.push({ spr: u.spr, x: u.x, y: u.y, h: u.h, left: u.left, t: 0 });
  if (!u.hero && !A.neutral && !u.ttl) { A.fallen.push({ ti: u.ti, lvl: u.lvl, t: G.t, x: u.x, y: u.y }); if (A.fallen.length > 40) A.fallen.shift(); }
  if (killer && !killer.neutral) { killer.kills++; gainXp(killer, u.hero ? 60 : u.ti >= 0 && UNITS[u.ti].rare ? 25 : u.ttl ? 1 : 3 + u.lvl); }
  if (u.hero) eliminate(A, killer, '陣亡');
  else if (A.neutral && A.units.length === 0 && A.alive) campDefeated(A);
}
function topDamager(A, maxD) {
  let best = null, bv = 0;
  for (const id in A.dmgFrom) { const B = G.armies[id]; if (!B || B.neutral || !B.alive || !B.hero || B.hero.dead) continue; if (maxD && A.hero && dist(B.hero, A.hero) > maxD) continue; if (A.dmgFrom[id] > bv) { bv = A.dmgFrom[id]; best = B; } }
  return best;
}
function campDefeated(c) {
  c.alive = false; G.camps.splice(G.camps.indexOf(c), 1);
  const pi = G.pings.findIndex(p => p.camp === c); if (pi >= 0) G.pings.splice(pi, 1);
  const w = topDamager(c, 0); if (!w) return;
  const n = c.origCount;
  const added = recruit(w, n, c.ctype, c.lvl, c.home.x, c.home.y);
  w.recruited += n; gainXp(w, 6 * c.lvl + (c.rare ? 40 : 0));
  if (w.isPlayer) { txt(w.hero.x, w.hero.y - 100, '+' + n + ' ' + UNITS[c.ctype].n, c.rare ? '#e7a6ff' : '#ffd34d', 34, 1.6, -30); G.shake = Math.max(G.shake, 4); w.popT = 1; addFx('levelup', c.home.x, c.home.y, 150, 0.7); if (c.rare) G.banner = { s: `${UNITS[c.ctype].n} 加入了你的軍團！`, t: 0, c: '#e7a6ff' }; }
  else if (camOn(c.home)) txt(c.home.x, c.home.y - 60, '+' + n, w.color, 24, 1.2);
  if (c.rare && !w.isPlayer) { G.feed.unshift({ s: `${w.name} 收服了稀有部隊 ${UNITS[c.ctype].n}`, t: G.t, me: false }); if (G.feed.length > 5) G.feed.pop(); }
  burst(c.home.x, c.home.y, '#ffd34d', 26, 180);
  return added;
}
function recruit(w, n, ti, lvl, x, y) {
  let made = 0;
  for (let i = 0; i < n; i++) {
    if (w.units.length >= CAP) { const u = w.units[ri(0, w.units.length - 1)]; if (u && u.lvl < 12) setLevel(u, u.lvl + 1); continue; }
    const u = makeUnit(w, ti, lvl, x + rr(-30, 30), y + rr(-30, 30)); u.glow = 1; made++;
  }
  return made;
}
function eliminate(A, killer, why) {
  if (!A.alive) return; A.alive = false; A.deathT = G.t;
  (G.log || (G.log = [])).push(`${G.t | 0}s ${A.name}(${A.profKey || 'P'}) ${why} by ${killer ? killer.name : '-'} units ${A.units.length} lv ${A.lv} mode ${A.mode} pow ${A.power | 0} vs ${killer ? killer.power | 0 : 0}`);
  if (A.hero) { A.hero.dead = true; A.hero.hp = 0; }
  A.place = G.aliveN; G.aliveN--;
  const w = (killer && !killer.neutral && killer.alive && killer.hero && !killer.hero.dead) ? killer : topDamager(A, 900);
  const left = A.units.filter(u => !u.dead && !u.ttl); for (const u of A.units) if (u.ttl) u.dead = true; A.units = [];
  let n = 0;
  if (w) {
    for (const u of left) {
      if (w.units.length >= CAP) { u.dead = true; const v = w.units[ri(0, w.units.length - 1)]; if (v && v.lvl < 12) setLevel(v, v.lvl + 1); continue; }
      u.army = w; u.tgt = null; u.glow = 1.2; u.burn = 0; w.units.push(u); statUnit(u); n++;
      if (w.isPlayer && G.parts.length < 400) G.parts.push({ x: u.x, y: u.y - 12, vx: 0, vy: 0, t: 0, life: 0.7, c: '#ffd34d', s: 3, to: w.hero });
    }
    w.absorbed += n; w.heroKills++; if (w.prof) w.restUntil = G.t + w.prof.rest;
    if (w.isPlayer) { G.banner = { s: `吞併 ${A.name}！ +${n}`, t: 0, c: '#ffd34d' }; G.shake = Math.max(G.shake, 9); w.popT = 1.2; addFx('judgment', A.hero.x, A.hero.y, 180, 0.7); }
    else if (A.isPlayer) G.banner = { s: `你被 ${w.name} 吞併了`, t: 0, c: '#ff6a6a' };
    txt(w.hero.x, w.hero.y - 105, '+' + n, w.isPlayer ? '#ffd34d' : w.color, w.isPlayer ? 46 : 28, 1.8, -26);
  } else {
    for (const u of left) { u.dead = true; burst(u.x, u.y - 8, '#5a3a6a', 3, 60); }
    if (A.isPlayer) G.banner = { s: why === '毒圈' ? '你被毒圈吞噬了' : '你的領主倒下了', t: 0, c: '#ff6a6a' };
  }
  G.feed.unshift({ s: w ? `${w.name} 吞併了 ${A.name}（+${n}）` : `${A.name} ${why === '毒圈' ? '死於毒圈' : '倒下了'}`, t: G.t, me: A.isPlayer || (w && w.isPlayer) });
  if (G.feed.length > 5) G.feed.pop();
  if (A.isPlayer) onPlayerOut();
  if (G.aliveN <= 1) { const win = G.armies.find(a => !a.neutral && a.alive); if (win) win.place = 1; endMatch(); }
}

// ---------- 領主技能 ----------
function clusterPoint(A, x, y, r) {
  const es = enemiesNear(A, x, y, r); if (!es.length) return null;
  let best = es[0], bc = -1; const smp = es.length > 24 ? es.filter((_, k) => k % Math.ceil(es.length / 24) === 0) : es;
  for (const e of smp) { let c = 0; for (const f of es) if (Math.abs(f.x - e.x) < 100 && Math.abs(f.y - e.y) < 100) c++; if (c > bc) { bc = c; best = e; } }
  return { x: best.x, y: best.y, n: bc, es };
}
function later(t, fn) { G.delayed.push({ t: G.t + t, fn }); }
function say(A, s, c) { const h = A.hero; if (h && camOn(h)) txt(h.x, h.y - 110, s, c || '#ffe08a', 20, 1.2); }
// 回傳 true 表示施放成功（進入冷卻）
function castSkill(A, i) {
  const S = A.skills[i]; if (!S || !A.alive || S.cd > 0 || G.over) return false;
  if (A.silence > 0) { if (A.isPlayer) toast('你被沉默了！', 1000); return false; }
  const h = A.hero, D = SK[S.id], m = sm(S.t), t = S.t; if (!h || h.dead) return false;
  const need = (r) => { const p = clusterPoint(A, h.x, h.y, r); if (!p && A.isPlayer) toast('附近沒有敵人', 1000); return p; };
  const near = (r) => enemiesNear(A, h.x, h.y, r);
  let ok = true;
  switch (S.id) {
    case 'meteor': { const p = need(480); if (!p) return false; addFx('meteor', p.x, p.y - 50, 230, 0.55); later(0.45, () => { aoe(p.x, p.y, 120, 60 * m, A, 0.25, null); burst(p.x, p.y, '#ff9a3a', 30, 260); shakeFor(A, p, 8); }); break; }
    case 'chain': { const p = need(420); if (!p) return false; let cur = h, hitL = new Set(), n = 5 + t;
      for (let k = 0; k < n; k++) { let b = null, bd = 1e9; for (const e of enemiesNear(A, cur.x, cur.y, k ? 220 : 420)) { if (hitL.has(e)) continue; const d = dxq(e, cur) * (e.hero ? 1.5 : 1); if (d < bd) { bd = d; b = e; } } if (!b) break;
        hitL.add(b); G.fx.push({ k: 'bolt', x: cur.x, y: cur.y - (cur.h || 40) * 0.6, x2: b.x, y2: b.y - b.h * 0.5, t: 0, dur: 0.3 }); applyDamage(b, 70 * m, A, true, ''); cur = b; } break; }
    case 'warcry': setBf(A, 'atk', 1 + 0.3 * m, 6); addFx('holy_ward', h.x, h.y - 20, 170, 0.8); say(A, '戰吼！'); break;
    case 'heal': for (const u of A.units) { u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.3 * m); } addFx('heal', h.x, h.y - 30, 200, 0.8); for (const u of A.units) if (Math.random() < 0.15 && camOn(u)) addFx('heal', u.x, u.y - 20, 50, 0.6); say(A, '治癒之光', '#9effa0'); break;
    case 'arrowrain': { const p = need(460); if (!p) return false; G.zones.push({ x: p.x, y: p.y, r: 150, t: 0, dur: 3, dps: 26 * m, A, k: 'arrow', tick: 0 }); break; }
    case 'quake': { const es = near(220); if (!es.length && A.isPlayer) { toast('附近沒有敵人', 1000); return false; } for (const e of es) { e.stun = Math.max(e.stun, 1.5 + 0.2 * t); applyDamage(e, 25 * m, A, false, ''); } addFx('counter_barrier', h.x, h.y - 10, 260, 0.6); shakeFor(A, h, 7); break; }
    case 'haste': setBf(A, 'spd', 1.35, 6); setBf(A, 'aspd', 1 + 0.25 * m, 6); addFx('aura_haste', h.x, h.y - 30, 170, 0.8); say(A, '疾風！'); break;
    case 'frostnova': { const es = near(210); if (!es.length && A.isPlayer) { toast('附近沒有敵人', 1000); return false; } for (const e of es) { e.frz = Math.max(e.frz, 1.5 + 0.25 * t); applyDamage(e, 30 * m, A, false, ''); } G.fx.push({ k: 'ring', x: h.x, y: h.y, r: 210, c: '#9fe0ff', t: 0, dur: 0.6 }); break; }
    case 'firestorm': { const p = need(460); if (!p) return false; G.zones.push({ x: p.x, y: p.y, r: 120, t: 0, dur: 5, dps: 18 * m, A, k: 'fire', tick: 0 }); break; }
    case 'judgment': { const es = near(460); if (!es.length) { if (A.isPlayer) toast('附近沒有敵人', 1000); return false; } let b = es[0]; for (const e of es) if (!e.hero && (b.hero || e.maxHp * (e.ti >= 0 && UNITS[e.ti].rare ? 3 : 1) > b.maxHp)) b = e; addFx('judgment', b.x, b.y - 30, 160, 0.6); later(0.3, () => { if (!b.dead) applyDamage(b, 260 * m, A, true, '審判'); }); break; }
    case 'holyshield': setBf(A, 'dr', 1 - (0.4 + 0.05 * t), 5); addFx('magic_barrier', h.x, h.y - 30, 200, 0.9); say(A, '神聖護盾', '#9fd8ff'); break;
    case 'root': { const p = need(440); if (!p) return false; for (const e of enemiesNear(A, p.x, p.y, 150)) e.root = Math.max(e.root, 3 + 0.4 * t); G.fx.push({ k: 'ring', x: p.x, y: p.y, r: 150, c: '#7fdc5a', t: 0, dur: 0.8 }); break; }
    case 'drain': { const es = near(180); if (!es.length && A.isPlayer) { toast('附近沒有敵人', 1000); return false; } let tot = 0; for (const e of es) tot += applyDamage(e, 40 * m, A, false, ''); const per = tot / Math.max(1, A.units.length); for (const u of A.units) u.hp = Math.min(u.maxHp, u.hp + per * 1.5); addFx('heal', h.x, h.y - 30, 160, 0.7); G.fx.push({ k: 'ring', x: h.x, y: h.y, r: 180, c: '#c77dff', t: 0, dur: 0.6 }); break; }
    case 'poison': { const p = need(440); if (!p) return false; G.zones.push({ x: p.x, y: p.y, r: 130, t: 0, dur: 6, dps: 12 * m, A, k: 'poison', tick: 0, slow: 1 }); break; }
    case 'wolves': case 'skeletons': { const ti = UI_IDX[S.id === 'wolves' ? 'wolf' : 'skel'], n = (S.id === 'wolves' ? 3 : 5) + t, lv = Math.max(1, Math.round(1 + G.t / 90) + t);
      for (let k = 0; k < n; k++) { const u = makeUnit(A, ti, lv, h.x + rr(-60, 60), h.y + rr(-50, 50)); u.ttl = 25; u.glow = 1; } addFx('portal_spin', h.x, h.y - 20, 150, 0.8); say(A, S.id === 'wolves' ? '狼群！' : '亡者甦醒', '#d0c8ff'); break; }
    case 'charge': setBf(A, 'spd', 2, 2.5); for (const u of A.units) u.chg = 1 * m; addFx('aura_haste', h.x, h.y - 30, 180, 0.6); say(A, '衝鋒！'); break;
    case 'berserk': setBf(A, 'berserk', 1 + 0.6 * m, 6); addFx('flame_weapon', h.x, h.y - 30, 160, 0.8); say(A, '狂暴！', '#ff8a6a'); break;
    case 'execute': { let b = null, bd = 520; for (const a of G.armies) { if (a === A || a.neutral || !a.alive || !a.hero || !hostile(A, a)) continue; const d = dist(a.hero, h); if (d < bd) { bd = d; b = a.hero; } } if (!b) { if (A.isPlayer) toast('附近沒有敵方領主', 1000); return false; }
      addFx('crit_flash', b.x, b.y - 40, 140, 0.4); applyDamage(b, 140 * m + b.maxHp * 0.1, A, true, '斬首', true); break; }
    case 'silence': { let n = 0; for (const a of G.armies) { if (a === A || a.neutral || !a.alive || !a.hero || !hostile(A, a)) continue; if (dist(a.hero, h) < 560) { a.silence = 6 + t; n++; txt(a.hero.x, a.hero.y - 110, '沉默', '#c77dff', 18, 1.2); } }
      for (const e of near(240)) if (e.ti >= 0 && (UNITS[e.ti].heal || UNITS[e.ti].splash)) e.sil = 3; if (!n && !near(240).length && A.isPlayer) { toast('附近沒有敵人', 1000); return false; } G.fx.push({ k: 'ring', x: h.x, y: h.y, r: 240, c: '#b070ff', t: 0, dur: 0.7 }); break; }
    case 'conscript': { const cnt = armyCounts(A); let ti = UI_IDX.shield, bc = -1; for (let k = 0; k < cnt.length; k++) if (!UNITS[k].summon && !UNITS[k].rare && cnt[k] > bc) { bc = cnt[k]; ti = k; } let lv = 1, s = 0; for (const u of A.units) s += u.lvl; if (A.units.length) lv = Math.max(1, Math.round(s / A.units.length));
      recruit(A, 3 + t, ti, lv, h.x, h.y); addFx('levelup', h.x, h.y - 20, 160, 0.7); say(A, `徵召 ${UNITS[ti].n} ×${3 + t}`); break; }
    case 'revive': { const now = G.t, list = A.fallen.filter(f => now - f.t < 10).slice(-(6 + 2 * t)); if (!list.length) { if (A.isPlayer) toast('最近沒有陣亡的士兵', 1000); return false; }
      for (const f of list) { if (A.units.length >= CAP) break; const u = makeUnit(A, f.ti, f.lvl, f.x, f.y); u.hp = u.maxHp * 0.6; u.glow = 1.2; addFx('heal', f.x, f.y - 20, 60, 0.6); } A.fallen = A.fallen.filter(f => !list.includes(f)); say(A, `英靈復甦 ×${list.length}`, '#9effa0'); break; }
    case 'timestop': { const es = near(320); if (!es.length && A.isPlayer) { toast('附近沒有敵人', 1000); return false; } for (const e of es) e.frz = Math.max(e.frz, 2 + 0.3 * t); G.fx.push({ k: 'ring', x: h.x, y: h.y, r: 320, c: '#e8e0ff', t: 0, dur: 0.9 }); shakeFor(A, h, 5); break; }
    case 'kingblade': setBf(A, 'blade', 2.5 + 0.3 * t, 8); addFx('flame_weapon', h.x, h.y - 40, 150, 0.8); say(A, '王者之劍！'); break;
    default: ok = false;
  }
  if (ok) { S.cd = D.cd; if (A.isPlayer) G.lastCast = { i, t: G.t }; }
  return ok;
}
function shakeFor(A, p, s) { if (A.isPlayer || camOn(p)) G.shake = Math.max(G.shake, A.isPlayer ? s : s * 0.4); }

// ---------- 每步更新 ----------
function step(dt) {
  if (!G || G.paused) return;
  if (G.over && !G.spectate) return;
  G.t += dt; G.stepN++;
  gridBuild();
  updCircle(dt);
  if (G.t >= G.rareNext && G.circle.phase < 4) { spawnRare(); G.rareNext = G.t + rr(55, 75); }
  for (const a of G.armies) if (a.alive) updArmy(a, dt);
  const U = G.units;
  for (let i = 0; i < G.gridLen; i++) { const u = U[i]; if (!u.dead) updUnit(u, dt); }
  updProj(dt);
  for (let i = G.delayed.length - 1; i >= 0; i--) { const d = G.delayed[i]; if (G.t >= d.t) { G.delayed.splice(i, 1); d.fn(); } }
  for (let i = G.zones.length - 1; i >= 0; i--) {
    const z = G.zones[i]; z.t += dt; z.tick -= dt;
    if (z.tick <= 0) { z.tick = 0.25; if (z.A.alive) for (const e of enemiesNear(z.A, z.x, z.y, z.r)) { applyDamage(e, z.dps * 0.25, z.A, false, ''); if (z.slow) e.slow = 0.5; } }
    if (z.t > z.dur) G.zones.splice(i, 1);
  }
  for (let i = G.fx.length - 1; i >= 0; i--) { const f = G.fx[i]; f.t += dt; if (f.t > f.dur) G.fx.splice(i, 1); }
  for (let i = G.texts.length - 1; i >= 0; i--) { const t = G.texts[i]; t.t += dt; t.y += t.vy * dt; if (t.t > t.life) G.texts.splice(i, 1); }
  for (let i = G.parts.length - 1; i >= 0; i--) { const p = G.parts[i]; p.t += dt; if (p.to) { const k = Math.min(1, dt * 7); p.x += (p.to.x - p.x) * k; p.y += (p.to.y - 20 - p.y) * k; } else { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; } if (p.t > p.life) G.parts.splice(i, 1); }
  for (let i = G.corpses.length - 1; i >= 0; i--) { const c = G.corpses[i]; c.t += dt; if (c.t > 1.2) G.corpses.splice(i, 1); }
  for (const p of G.pings) p.t += dt;
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 20);
  if (G.banner) { G.banner.t += dt; if (G.banner.t > 3) G.banner = null; }
  // 移除死亡單位
  let j = 0; for (let i = 0; i < U.length; i++) { const u = U[i]; if (!u.dead || (u.hero && G.t - u.army.deathT < 1.5)) U[j++] = u; } U.length = j;
}
function updCircle(dt) {
  const C = G.circle, P = PHASES[Math.min(C.phase, PHASES.length - 1)];
  C.timer -= dt;
  if (C.state === 'wait' && C.timer <= 0 && C.phase < PHASES.length) { C.state = 'shrink'; C.timer = P.shrink; C.sx = C.cx; C.sy = C.cy; C.sr = C.r; }
  else if (C.state === 'shrink') {
    const k = 1 - Math.max(0, C.timer) / P.shrink;
    C.cx = C.sx + (C.ncx - C.sx) * k; C.cy = C.sy + (C.ncy - C.sy) * k; C.r = C.sr + (C.nr - C.sr) * k;
    if (C.timer <= 0) {
      C.phase++; C.cx = C.ncx; C.cy = C.ncy; C.r = C.nr;
      if (C.phase < PHASES.length) { C.state = 'wait'; C.timer = PHASES[C.phase].wait; C.nr = WR * PHASES[C.phase].r; const ang = rand() * 6.283, d = rand() * Math.max(0, C.r - C.nr) * 0.85; C.ncx = C.cx + Math.cos(ang) * d; C.ncy = C.cy + Math.sin(ang) * d; }
      else { C.state = 'final'; C.timer = 0; }
    }
  }
  C.dmgT -= dt;
  if (C.dmgT <= 0) {
    C.dmgT = 0.5;
    const dps = C.phase === 0 && C.state === 'wait' ? 0.03 : PHASES[Math.min(C.phase, PHASES.length - 1)].dps * (C.state === 'final' ? 2 : 1);
    for (const u of G.units) {
      if (u.dead || u.army.neutral) continue;
      if (hyp(u.x - C.cx, u.y - C.cy) > C.r) {
        const d = u.maxHp * dps * 0.5 * (u.hero ? 0.6 : 1); u.hp -= d; u.flash = 0.08;
        if (u.hero && u.army.isPlayer) txt(u.x, u.y - 90, '毒 ' + Math.round(d), '#c77dff', 15, 0.7);
        if (u.hp <= 0) { if (u.hero) { u.dead = true; eliminate(u.army, null, '毒圈'); } else killUnit(u, null); }
      }
    }
  }
}
function updArmy(a, dt) {
  a.tick -= dt; a.popT = Math.max(0, a.popT - dt); a.silence -= dt;
  for (const k in a.bf) a.bf[k].t -= dt;
  for (const s of a.skills) s.cd = Math.max(0, s.cd - dt);
  if (a.tick <= 0) {
    a.tick = 0.25; a.power = calcPower(a); if (a.power > a.maxPower) a.maxPower = a.power;
    for (const k in a.dmgFrom) a.dmgFrom[k] *= 0.9;
    if (!a.neutral && a.hero && !a.hero.dead && G.t > PEACE + 30 && G.t - a.lastCombat < 1.2 && a.units.length <= Math.max(2, a.engageCount * 0.25)) {
      const top = topDamager(a, 500);
      if (top && top.power > a.power * 2.8) { if (camOn(a.hero)) txt(a.hero.x, a.hero.y - 100, '潰敗！', '#ff6a6a', 26, 1.4); eliminate(a, top, '潰敗'); return; }
    }
  }
  // 護衛：每 4 名中有 1 名（優先盾兵、騎士、祭司）貼身保護領主
  for (let i = 0; i < a.units.length; i++) { const u = a.units[i]; u.si = i; }
  if (a.neutral) { a.fx = a.home.x; a.fy = a.home.y; return; }
  if ((G.stepN + a.id) % 30 === 0) { let g = 0; const want = a.units.length >= 8 ? Math.ceil(a.units.length / 4) : 0; for (const u of a.units) { const T = UNITS[u.ti]; u.guard = false; if (g < want && (T.id === 'shield' || T.id === 'knight' || T.id === 'priest')) { u.guard = true; g++; } } for (const u of a.units) { if (g >= want) break; if (!u.guard && !UNITS[u.ti].ranged) { u.guard = true; g++; } } }
  const h = a.hero; if (!h || h.dead) return;
  // 領主移動
  let mx = 0, my = 0;
  if (a.isPlayer && !AUTO) { const v = inputVec(); mx = v[0]; my = v[1]; }
  else { a.think -= dt; if (a.think <= 0) { a.think = (a.prof ? a.prof.reaction : 0.4) * rr(0.8, 1.2); aiThink(a); } const v = aiMove(a); mx = v[0]; my = v[1]; }
  const sp = h.spd * Math.min(1.5, bf(a, 'spd', 1)) * (h.frz > 0 || h.stun > 0 || h.root > 0 ? 0 : 1) * (h.slow > 0 ? 0.6 : 1);
  const k = Math.min(1, dt * 10); h.vx += (mx * sp - h.vx) * k; h.vy += (my * sp - h.vy) * k;
  h.x += h.vx * dt; h.y += h.vy * dt;
  const r0 = hyp(h.x, h.y); if (r0 > WR - 10) { h.x *= (WR - 10) / r0; h.y *= (WR - 10) / r0; }
  const spd = hyp(h.vx, h.vy); if (spd > 20) { a.nvx += (h.vx / spd - a.nvx) * Math.min(1, dt * 3); a.nvy += (h.vy / spd - a.nvy) * Math.min(1, dt * 3); if (Math.abs(h.vx) > 8) h.left = h.vx < 0; h.anim += dt * spd / 26; }
  const R = 21 * Math.sqrt(a.units.length + 1) + 26;
  a.fx = h.x - a.nvx * R * 0.35; a.fy = h.y - a.nvy * R * 0.35;
  if (G.t - a.lastCombat > 3) h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.03 * dt);
}
function updUnit(u, dt) {
  u.flash -= dt; u.atkA -= dt; u.cd -= dt; if (u.glow > 0) u.glow -= dt * 0.8;
  if (u.slow > 0) u.slow -= dt; if (u.root > 0) u.root -= dt; if (u.sil > 0) u.sil -= dt;
  if (u.burn > 0) { u.burn -= dt; if (Math.random() < dt * 4) burst(u.x, u.y - 12, '#ff8a2a', 1, 40); applyDamage(u, u.burnDps * dt, u.burnSrc && u.burnSrc.alive ? u.burnSrc : null, false, ''); if (u.dead) return; }
  if (u.ttl > 0) { u.ttl -= dt; if (u.ttl <= 0) { burst(u.x, u.y - 10, '#9a8aff', 6, 80); killUnit(u, null); return; } }
  if (u.frz > 0) { u.frz -= dt; return; }
  if (u.stun > 0) { u.stun -= dt; return; }
  const A = u.army;
  if (u.hero) { heroAttack(u, dt); return; }
  const T = UNITS[u.ti], up = upOf(A, u.ti);
  if (up.regen && u.hp < u.maxHp) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * up.regen * dt);
  const anchor = A.neutral ? A.home : A.hero;
  if (!anchor) return;
  const guard = !A.neutral && u.guard, leash = A.neutral ? 300 : guard ? 175 : 340;
  const range = T.range * (T.ranged ? up.range : 1);
  if (u.tgt && (u.tgt.dead || !hostile(A, u.tgt.army) || hyp(u.x - anchor.x, u.y - anchor.y) > leash || hyp(u.tgt.x - u.x, u.tgt.y - u.y) > T.aggro * 1.7)) u.tgt = null;
  u.search -= dt;
  // 祭司：優先治療
  if (T.heal && u.cd <= 0 && u.sil <= 0 && u.search <= 0) {
    let low = null, lv = 0.92; for (const o of alliesNear(A, u.x, u.y, range)) { const f = o.hp / o.maxHp; if (f < lv) { lv = f; low = o; } }
    if (!low && A.hero && !A.hero.dead && A.hero.hp / A.hero.maxHp < 0.9 && dxq(A.hero, u) < range) low = A.hero;
    if (low) { u.cd = T.cd * rr(0.9, 1.1); u.atkA = 0.3; u.left = low.x < u.x; const amt = u.atk * 2.2 * up.heal * (low.hero ? 3 : 1); low.hp = Math.min(low.maxHp, low.hp + amt); if (camOn(low) && Math.random() < 0.5) addFx('heal', low.x, low.y - low.h * 0.4, 46, 0.5); u.search = 0.2; }
  }
  if (!u.tgt && u.search <= 0) { u.search = 0.25 + rand() * 0.15; if (hyp(u.x - anchor.x, u.y - anchor.y) < leash) { const t = nearestEnemy(u, T.aggro * (T.ranged ? up.range : 1), guard ? 210 : 0); if (t) { u.tgt = t; u.newTgt = true; } } }
  let tx, ty, arrive = 30, sp = T.spd * up.spd * Math.min(2, bf(A, 'spd', 1)) * (u.slow > 0 ? 0.6 : 1);
  const t = u.tgt;
  if (t) {
    const d = hyp(t.x - u.x, t.y - u.y);
    if (d <= range + t.r + u.r) {
      u.left = t.x < u.x;
      if (u.cd <= 0 && u.sil <= 0) {
        u.cd = T.cd / (T.ranged ? up.aspd : 1) / bf(A, 'aspd', 1) * rr(0.9, 1.1);
        u.atkA = 0.3;
        if (T.ranged) G.proj.push({ x: u.x, y: u.y - u.h * 0.55, sx: u.x, sy: u.y - u.h * 0.55, tgt: t, src: u, t: 0, dur: Math.max(0.12, d / 520), k: T.proj || 'holy', tx: t.x, ty: t.y });
        else { hit(u, t, 1, 'melee'); if (T.splash) { aoe(t.x, t.y, T.splash * up.splash, unitAtk(u) * 0.5, A, 0, t); if (camOn(t)) G.fx.push({ k: 'ring', x: t.x, y: t.y, r: T.splash, c: '#bfe8ff', t: 0, dur: 0.35 }); } if (camOn(t) && Math.random() < 0.3) addFx('hit_spark', t.x + mr(-5, 5), t.y - t.h * 0.5, 40, 0.25); }
      }
      u.vx *= 0.7; u.vy *= 0.7; tx = u.x; ty = u.y;
    } else { tx = t.x; ty = t.y; arrive = 0; }
  } else {
    let i = u.si, r, ang;
    if (A.neutral) { r = (A.rare ? 40 : 16) * Math.sqrt(i + 0.6) + 8; ang = i * GA + A.id; }
    else if (guard) { r = 34 + 9 * (i % 6); ang = i * 1.7 + G.t * 0.1; }
    else { r = 21 * Math.sqrt(i + 0.6) + 34; ang = i * GA + A.id; }
    const bx = guard ? A.hero.x : A.fx, by = guard ? A.hero.y : A.fy;
    tx = bx + Math.cos(ang) * r; ty = by + Math.sin(ang) * r * 0.82;
    if (A.neutral) sp *= 0.6;
  }
  if (u.root > 0) { u.vx = u.vy = 0; tx = undefined; }
  if (tx !== undefined && (tx !== u.x || ty !== u.y)) {
    const dx = tx - u.x, dy = ty - u.y, d = hyp(dx, dy);
    if (d > 2) { const f = arrive ? Math.min(1, d / arrive) : 1, dv = sp * f / d; const k = Math.min(1, dt * 8); u.vx += (dx * dv - u.vx) * k; u.vy += (dy * dv - u.vy) * k; }
    else { u.vx *= 0.8; u.vy *= 0.8; }
  }
  // 分離，避免疊成一團
  let px = 0, py = 0, cnt = 0; const SEP = u.r + 9, S2 = SEP * SEP;
  query(u.x, u.y, SEP, o => { if (o === u || cnt > 5) return; const dx = u.x - o.x, dy = u.y - o.y, d2 = dx * dx + dy * dy; if (d2 < S2 && d2 > 0.01) { const d = Math.sqrt(d2), f = (SEP - d) / d; px += dx * f; py += dy * f; cnt++; } });
  u.x += (u.vx + px * 6) * dt; u.y += (u.vy + py * 6) * dt;
  const r0 = hyp(u.x, u.y); if (r0 > WR) { u.x *= WR / r0; u.y *= WR / r0; }
  const s = hyp(u.vx, u.vy); if (s > 12) { u.anim += dt * s / 26; if (!t && Math.abs(u.vx) > 6) u.left = u.vx < 0; }
}
function heroAttack(u, dt) {
  u.search -= dt;
  if (u.search <= 0) { u.search = 0.2; u.tgt = nearestEnemy(u, 90); }
  const t = u.tgt;
  if (t && !t.dead && hyp(t.x - u.x, t.y - u.y) <= u.range + t.r + 4 && u.cd <= 0) {
    u.cd = 0.8; u.atkA = 0.3; if (hyp(u.vx, u.vy) < 20) u.left = t.x < u.x;
    hit(u, t, 1, 'melee'); if (camOn(t)) addFx('hit_spark', t.x, t.y - t.h * 0.5, 50, 0.25);
    if (u.army.isPlayer) G.shake = Math.max(G.shake, 1.5);
  }
}
function updProj(dt) {
  for (let i = G.proj.length - 1; i >= 0; i--) {
    const p = G.proj[i]; p.t += dt; const k = p.t / p.dur;
    if (!p.tgt.dead) { p.tx = p.tgt.x; p.ty = p.tgt.y; }
    const tx = p.tx, ty = p.ty - p.tgt.h * 0.5;
    p.x = p.sx + (tx - p.sx) * k; p.y = p.sy + (ty - p.sy) * k - Math.sin(Math.min(1, k) * Math.PI) * (p.k === 'arrow' ? 22 : 8);
    p.ang = Math.atan2(ty - p.sy, tx - p.sx);
    if (k >= 1) {
      G.proj.splice(i, 1);
      const src = p.src, A = src.army; if (!A) continue;
      const T = UNITS[src.ti];
      if (!p.tgt.dead && hostile(A, p.tgt.army)) hit(src, p.tgt, 1, p.k === 'fire' ? 'fire' : 'missile');
      if (T && T.splash && A.alive !== false) { const up = upOf(A, src.ti), r = T.splash * up.splash; aoe(p.tx, p.ty, r, unitAtk(src) * 0.55, A, 0, p.tgt, e => { if (T.fire && e.ti >= 0 && UNITS[e.ti].fireWeak) applyDamage(e, unitAtk(src) * 0.4, A, false, ''); }); if (camOn(p)) { addFx('hit_spark', p.tx, p.ty - 10, r * 1.4, 0.3); burst(p.tx, p.ty - 10, '#ff8a2a', 5, 100); } }
    }
  }
}

// ================= AI 領主 =================
// 營地的「有效戰力」：考慮克制關係（它克制我的兵就更危險）
function campPow(a, c) {
  const cnt = a._cnt && a._cntT > G.t - 1 ? a._cnt : (a._cnt = armyCounts(a), a._cntT = G.t, a._cnt);
  let n = 0, mine = 0, theirs = 0; for (let ti = 0; ti < cnt.length; ti++) if (cnt[ti]) { n += cnt[ti]; mine += cnt[ti] * BEAT[ti][c.ctype]; theirs += cnt[ti] * BEAT[c.ctype][ti]; }
  if (!n) return c.power * 1.5;
  return c.power * (theirs / mine) * (UNITS[c.ctype].splash ? 1.3 : 1);
}
function campScore(a, c, my, P, h, C) {
  if (campPow(a, c) > my * P.campRatio) return 0;
  if (a.black[c.id] > G.t) return 0;
  const d = hyp(c.home.x - h.x, c.home.y - h.y), inC = hyp(c.home.x - C.ncx, c.home.y - C.ncy) < Math.max(C.nr, 200) + 150;
  return (c.origCount * c.lvl * (c.rare ? 3 : 1)) / (d + 300) * (inC ? 1 : 0.25);
}
function bestCampScore(a, my, P, h, C) { let b = 0; for (const c of G.camps) { const s = campScore(a, c, my, P, h, C); if (s > b) b = s; } return b; }
// 判斷順序：躲毒圈 → 逃離強敵 → 追殺弱敵 → 打中立營地 → 往圈內移動
function perceived(a, b) { const n = a.prof ? a.prof.judgeNoise : 0; return b.power * (1 + (rand() * 2 - 1) * n); }
function aiThink(a) {
  const prev = a.mode, prevGoal = a.goal;
  const P = a.prof || AI_PROFILES.strong, h = a.hero, C = G.circle, my = Math.max(1, a.power);
  const dNow = hyp(h.x - C.cx, h.y - C.cy), dNext = hyp(h.x - C.ncx, h.y - C.ncy);
  const soon = C.state === 'shrink' || C.state === 'final' || (C.state === 'wait' && C.timer < 6 + 14 * P.circleSafety);
  if (dNow > C.r - 50 || (soon && dNext > C.nr * 0.8 && C.nr > 0) || (C.nr === 0 && soon && dNext > 60)) { a.goal = { x: C.ncx + rr(-30, 30), y: C.ncy + rr(-30, 30) }; a.mode = 'circle'; }
  else a.mode = '';
  // 打營地打輸了：撤退，並且 40 秒內不再碰這個營地
  if (prev === 'camp' && prevGoal && prevGoal.camp && prevGoal.camp.alive && G.t - a.lastCombat < 1 && a.units.length < a.engageCount * 0.7 && my < campPow(a, prevGoal.camp) * P.campGiveUp) {
    a.black[prevGoal.camp.id] = G.t + 40; a.mode = 'flee'; const c = prevGoal.camp.home; const dx = h.x - c.x, dy = h.y - c.y, d = hyp(dx, dy) || 1; a.goal = { x: h.x + dx / d * 450, y: h.y + dy / d * 450 }; return;
  }
  const huntOK = G.t > PEACE + P.huntDelay && G.t > (a.restUntil || 0);
  let threat = null, td = 1e9, prey = null, ps = 0;
  for (const b of G.armies) {
    if (b === a || b.neutral || !b.alive || !b.hero) continue;
    const d = dist(b.hero, h); if (d > P.sight) continue;
    const bp = Math.max(1, perceived(a, b));
    const losing = G.t - a.lastCombat < 1.5 && a.units.length < a.engageCount * 0.6 && (a.dmgFrom[b.id] || 0) > 0 && bp / my >= 1.2 && d < 600;
    if ((losing || (G.t > PEACE - 20 && bp / my >= P.fleeAt && d < P.sight * 0.8)) && d < td) { threat = b; td = d; }
    if (huntOK && d < P.sight * 0.75 && my / bp >= P.attackAt && !(a.noChase && a.noChase[b.id] > G.t)) { const s = (b.units.length + 5) * 1.6 * P.aggression / (d + 300); if (s > ps) { ps = s; prey = b; } }
  }
  if (threat && a.mode !== 'circle') {
    let dx = h.x - threat.hero.x, dy = h.y - threat.hero.y; const d = hyp(dx, dy) || 1; dx /= d; dy /= d;
    const cx = C.ncx - h.x, cy = C.ncy - h.y, cd = hyp(cx, cy) || 1; dx += cx / cd * 0.7; dy += cy / cd * 0.7;
    a.goal = { x: h.x + dx * 450, y: h.y + dy * 450 }; a.mode = 'flee';
  } else if (a.mode === 'circle') { /* 已設定 */ }
  else if (prey && ps >= bestCampScore(a, my, P, h, C)) {
    if (!(prev === 'hunt' && prevGoal && prevGoal.ref === prey.hero)) a.chaseT0 = G.t;
    if (G.t - a.chaseT0 > P.chaseTime) { (a.noChase || (a.noChase = {}))[prey.id] = G.t + 12; a.goal = null; a.mode = ''; }
    else { a.goal = { ref: prey.hero }; a.mode = 'hunt'; }
  }
  else {
    let bc = null, bs = 0;
    for (const c of G.camps) { const s = campScore(a, c, my, P, h, C); if (s > bs) { bs = s; bc = c; } }
    if (bc) { a.goal = { x: bc.home.x, y: bc.home.y, camp: bc }; a.mode = 'camp'; }
    else if (prev === 'wander' && prevGoal && !prevGoal.ref && hyp(prevGoal.x - h.x, prevGoal.y - h.y) > 60 && hyp(prevGoal.x - C.ncx, prevGoal.y - C.ncy) < C.nr + 50) { a.goal = prevGoal; a.mode = 'wander'; }
    else { const ang = rand() * 6.283, r = rand() * Math.max(80, C.nr * 0.7); a.goal = { x: C.ncx + Math.cos(ang) * r, y: C.ncy + Math.sin(ang) * r }; a.mode = 'wander'; }
  }
  // 技能：戰鬥中依設定機率施放
  if (G.t - a.lastCombat < 1.2 && rand() < P.skillUse && a.skills.length) {
    const order = a.skills.map((s, i) => i).filter(i => a.skills[i].cd <= 0).sort(() => rand() - 0.5);
    for (const i of order) if (castSkill(a, i)) break;
  }
}
function aiMove(a) {
  const h = a.hero, g = a.goal; if (!g) return [0, 0];
  let tx = g.x, ty = g.y;
  if (g.ref) { if (g.ref.dead) { a.goal = null; return [0, 0]; } tx = g.ref.x; ty = g.ref.y; }
  if (g.camp && !g.camp.alive) { a.goal = null; a.think = 0; return [0, 0]; }
  let dx = tx - h.x, dy = ty - h.y; const d = hyp(dx, dy);
  // 繞開打不過的營地與強敵；保護期快結束時遠離所有對手，避免一開打就互撞
  if (d > 1) { let ax = dx / d, ay = dy / d; const my = Math.max(1, a.power), P = a.prof || AI_PROFILES.strong;
    for (const c of G.camps) { if (c === g.camp || campPow(a, c) <= my * P.campRatio) continue; const cx = h.x - c.home.x, cy = h.y - c.home.y, cd = hyp(cx, cy), R = campR(c) + 220; if (cd < R && cd > 1) { const w = (R - cd) / R * 2.2; ax += cx / cd * w; ay += cy / cd * w; } }
    const calm = G.t > PEACE - 20 && G.t < PEACE + P.huntDelay;
    if (a.mode !== 'hunt') for (const b of G.armies) { if (b === a || b.neutral || !b.alive || !b.hero || (!calm && b.power < my * 0.7)) continue; const cx = h.x - b.hero.x, cy = h.y - b.hero.y, cd = hyp(cx, cy), R = 21 * Math.sqrt(b.units.length + 1) + (calm ? 480 : 340); if (cd < R && cd > 1) { const w = (R - cd) / R * 2.5; ax += cx / cd * w; ay += cy / cd * w; } }
    const n = hyp(ax, ay) || 1; dx = ax / n * d; dy = ay / n * d; }
  const stop = g.camp ? 16 * Math.sqrt(g.camp.units.length + 1) + 75 : g.ref ? 20 : 16;
  if (d < stop) { if (a.mode === 'wander') a.think = Math.min(a.think, 0.05); return [0, 0]; }
  // 正在打營地或交戰時放慢，讓部隊跟上
  const slow = (G.t - a.lastCombat < 0.6 && a.mode !== 'flee' && a.mode !== 'circle') ? 0.35 : 1;
  return [dx / d * slow, dy / d * slow];
}

// ================= 繪圖 =================
const cv = document.getElementById('cv'); const ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1; const CAM = { x: 0, y: 0, z: 1, tx: 0, ty: 0 }; let PAT = null, PATSRC = null;
const ASH = []; for (let i = 0; i < 40; i++) ASH.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.6, v: Math.random() * 0.02 + 0.01, p: Math.random() * 6 });
function resize() {
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (w !== W || h !== H || d !== DPR) { W = w; H = h; DPR = d; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
}
function camOn(p) { const m = 100 / CAM.z; return Math.abs(p.x - CAM.x) < W / 2 / CAM.z + m && Math.abs(p.y - CAM.y) < H / 2 / CAM.z + m; }
function w2s(x, y) { return [(x - CAM.x) * CAM.z + W / 2, (y - CAM.y) * CAM.z + H / 2]; }
const compact = () => W < 640 || H < 480;
function focusArmy() {
  if (G.player.alive) return G.player;
  let b = null; for (const a of G.armies) if (!a.neutral && a.alive && (!b || a.power > b.power)) b = a; return b || G.player;
}
function groundFill(x0, y0, x1, y1) {
  if (GROUND) { if (PATSRC !== GROUND) { PAT = ctx.createPattern(GROUND, 'repeat'); PATSRC = GROUND; } ctx.fillStyle = PAT; }
  else ctx.fillStyle = '#2a231c';
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
}
function unitFrame(u) {
  const moving = hyp(u.vx, u.vy) > 12;
  return u.atkA > 0 ? ['attack', clamp(Math.floor((1 - u.atkA / 0.3) * 6), 0, 5)] : ['walk', moving ? Math.floor(u.anim) % 8 : 0];
}
function render(dt) {
  resize();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#070605'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (!G || !document.getElementById('hud').classList.contains('on')) { drawLobbyScene(dt); return; }
  if (!SHADOW) buildShadow();
  const F = focusArmy(), fh = F.hero;
  const blobR = 21 * Math.sqrt(F.units.length + 1) + 26;
  const base = clamp(Math.min(W, H) / (compact() ? 700 : 820), 0.42, 1.3);
  const zt = base * clamp(1.12 - blobR / 900, 0.66, 1);
  CAM.z += (zt - CAM.z) * Math.min(1, dt * 2);
  const ct = G.camOv || fh; if (ct) { CAM.x += (ct.x - CAM.x) * Math.min(1, dt * 6); CAM.y += (ct.y - CAM.y) * Math.min(1, dt * 6); }
  const z = CAM.z, sh = G.shake, sx = sh ? (Math.random() * 2 - 1) * sh : 0, sy = sh ? (Math.random() * 2 - 1) * sh : 0;
  ctx.setTransform(DPR * z, 0, 0, DPR * z, DPR * (W / 2 + sx) - CAM.x * DPR * z, DPR * (H / 2 + sy) - CAM.y * DPR * z);
  ctx.imageSmoothingQuality = 'high';
  const vx0 = CAM.x - W / 2 / z - 40, vx1 = CAM.x + W / 2 / z + 40, vy0 = CAM.y - H / 2 / z - 40, vy1 = CAM.y + H / 2 / z + 40;
  const inV = (x, y, m) => x > vx0 - m && x < vx1 + m && y > vy0 - m && y < vy1 + m;
  groundFill(vx0, vy0, vx1, vy1);
  // 遺跡石板
  for (const p of G.plazas) { const c = PLAZAS[p.k]; if (!c || !inV(p.x, p.y, 220 * p.s)) continue; const s = 360 * p.s; ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, 0.78); ctx.rotate(p.rot * 1.5708); ctx.drawImage(c, -s / 2, -s / 2, s, s); ctx.restore(); }
  // 世界邊界
  ctx.beginPath(); ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0); ctx.moveTo(WR, 0); ctx.arc(0, 0, WR, 0, 6.2832, true); ctx.fillStyle = '#060506'; ctx.fill('evenodd');
  ctx.beginPath(); ctx.arc(0, 0, WR, 0, 6.2832); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.lineWidth = 18; ctx.stroke();
  const P = G.player, PP = Math.max(1, P.power), zpx = z * DPR;
  // 技能地面區域
  for (const zn of G.zones) {
    if (!inV(zn.x, zn.y, zn.r)) continue;
    const al = clamp(Math.min(zn.t * 4, (zn.dur - zn.t) * 2), 0, 1), col = zn.k === 'fire' ? '255,110,40' : zn.k === 'poison' ? '120,220,80' : '230,220,180';
    const gr = ctx.createRadialGradient(zn.x, zn.y, zn.r * 0.2, zn.x, zn.y, zn.r); gr.addColorStop(0, `rgba(${col},${0.35 * al})`); gr.addColorStop(1, `rgba(${col},0)`);
    ctx.save(); ctx.translate(zn.x, zn.y); ctx.scale(1, 0.7); ctx.translate(-zn.x, -zn.y); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(zn.x, zn.y, zn.r, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  // 中立營地標記
  ctx.textAlign = 'center';
  for (const c of G.camps) {
    if (!inV(c.home.x, c.home.y, 160)) continue;
    const r = campR(c);
    ctx.beginPath(); ctx.ellipse(c.home.x, c.home.y, r, r * 0.6, 0, 0, 6.2832); ctx.fillStyle = c.rare ? 'rgba(120,40,160,.25)' : 'rgba(0,0,0,.25)'; ctx.fill();
    if (c.rare) { ctx.lineWidth = 3; ctx.strokeStyle = `rgba(220,140,255,${0.5 + 0.3 * Math.sin(G.t * 4)})`; ctx.stroke(); }
    const ratio = (P.alive ? campPow(P, c) : c.power) / PP, col = ratio < 0.6 ? '#9be08f' : ratio < 1.1 ? '#ffd36b' : '#ff6a6a';
    if (c.rare || (P.alive && dist(c.home, P.hero) < 900)) {
      const y = c.home.y - r * 0.6 - 48, U = UNITS[c.ctype];
      const s = `Lv${c.lvl} ${c.name} ×${c.units.length}`;
      ctx.font = `bold ${Math.round(14 / z)}px "Noto Sans TC",sans-serif`;
      ctx.lineWidth = 3 / z; ctx.strokeStyle = '#000'; ctx.strokeText(s, c.home.x + 10 / z, y); ctx.fillStyle = c.rare ? '#e7a6ff' : col; ctx.fillText(s, c.home.x + 10 / z, y);
      drawUI(ctx, U.ic, c.home.x - ctx.measureText(s).width / 2 - 4 / z, y - 5 / z, 20 / z, 20 / z);
      // 克制提示：你的軍隊有克制它的兵種
      const cnt = P._cnt; if (cnt) { let good = 0, bad = 0; for (let ti = 0; ti < cnt.length; ti++) if (cnt[ti]) { const b = BEAT[ti][c.ctype]; if (b > 1) good += cnt[ti]; else if (b < 1) bad += cnt[ti]; }
        const hs = good > bad && good > 0 ? '你有克制兵種' : bad > good ? '小心：它克制你' : ''; if (hs) { ctx.font = `bold ${Math.round(11 / z)}px "Noto Sans TC",sans-serif`; ctx.strokeText(hs, c.home.x, y + 15 / z); ctx.fillStyle = good > bad ? '#8fe0ff' : '#ff9a7a'; ctx.fillText(hs, c.home.x, y + 15 / z); } }
    }
  }
  // 場景道具（焦樹、岩石、斷柱、遺跡門、旗幟）
  for (const p of G.props) {
    if (!inV(p.x, p.y, p.w * 1.5)) continue;
    if (p.k.startsWith('rock')) { ctx.drawImage(SHADOW, p.x - p.w * 0.6, p.y - p.w * 0.2, p.w * 1.2, p.w * 0.45); drawUI(ctx, p.k, p.x, p.y - p.w * 0.35, p.w, p.w); }
    else { ctx.drawImage(SHADOW, p.x - p.w * 0.5, p.y - p.w * 0.15, p.w, p.w * 0.32); drawTown(ctx, p.k, p.x, p.y, p.w); }
  }
  // 屍體淡出
  for (const c of G.corpses) { if (!inV(c.x, c.y, 60)) continue; ctx.globalAlpha = clamp(1 - c.t / 1.2, 0, 1) * 0.8; drawSpr(ctx, c.spr, c.x, c.y, c.h, 'walk', 0, c.left, 0, zpx, clamp(1 - c.t * 0.6, 0.3, 1)); }
  ctx.globalAlpha = 1;
  // 單位：先畫陰影與腳底（兵種色＋陣營外框），再依 y 排序畫角色
  const vis = [];
  for (const u of G.units) if (inV(u.x, u.y, 80)) vis.push(u);
  vis.sort((a, b) => a.y - b.y);
  for (const u of vis) {
    if (u.dead) continue;
    const A = u.army, rw = u.hero ? 30 : u.r + 4;
    if (vis.length < 380) ctx.drawImage(SHADOW, u.x - rw * 1.3, u.y - rw * 0.42, rw * 2.6, rw * 0.9);
    if (u.hero) {
      const pul = 0.5 + 0.5 * Math.sin(G.t * 3 + A.id);
      const gr = ctx.createRadialGradient(u.x, u.y, 4, u.x, u.y, 54); gr.addColorStop(0, hexA(A.color, 0.35 + 0.15 * pul)); gr.addColorStop(1, hexA(A.color, 0));
      ctx.save(); ctx.translate(u.x, u.y); ctx.scale(1, 0.5); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, 54, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.ellipse(u.x, u.y, 28, 12, 0, 0, 6.2832); ctx.lineWidth = 3.5; ctx.strokeStyle = A.color; ctx.stroke();
      continue;
    }
    ctx.beginPath(); ctx.ellipse(u.x, u.y, u.r + 2, (u.r + 2) * 0.5, 0, 0, 6.2832); ctx.fillStyle = UNITS[u.ti].c; ctx.globalAlpha = A.neutral ? 0.4 : 0.7; ctx.fill(); ctx.globalAlpha = 1;
    if (!A.neutral) { ctx.lineWidth = A.isPlayer ? 2.6 : 2; ctx.strokeStyle = A.color; ctx.stroke(); }
    if (u.glow > 0) { ctx.beginPath(); ctx.ellipse(u.x, u.y, 11 + (1 - u.glow) * 18, 5.5 + (1 - u.glow) * 9, 0, 0, 6.2832); ctx.strokeStyle = `rgba(255,211,77,${clamp(u.glow, 0, 1)})`; ctx.lineWidth = 2.5; ctx.stroke(); }
    if (u.root > 0) { ctx.beginPath(); ctx.ellipse(u.x, u.y, u.r + 6, (u.r + 6) * 0.5, 0, 0, 6.2832); ctx.strokeStyle = '#6fd04a'; ctx.lineWidth = 2.5; ctx.stroke(); }
  }
  for (const u of vis) {
    const A = u.army;
    let al = 1; if (u.dead) { al = clamp(1 - (G.t - A.deathT) / 1.5, 0, 1); if (al <= 0) continue; ctx.globalAlpha = al; }
    if (u.hero && !u.dead) drawBanner(u);
    const [act, f] = unitFrame(u);
    if (u.ttl > 0 && u.ttl < 3) ctx.globalAlpha = 0.5 + 0.5 * Math.sin(G.t * 20);
    const ok = drawSpr(ctx, u.spr, u.x, u.y, u.h, act, f, u.left, u.flash, zpx);
    ctx.globalAlpha = 1;
    if (!ok) { ctx.beginPath(); ctx.arc(u.x, u.y - u.h * 0.4, u.hero ? 16 : 9, 0, 6.2832); ctx.fillStyle = u.hero ? A.color : UNITS[u.ti].c; ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.stroke(); }
    if (u.frz > 0) { ctx.fillStyle = 'rgba(150,210,255,.42)'; ctx.beginPath(); ctx.ellipse(u.x, u.y - u.h * 0.45, u.h * 0.28, u.h * 0.52, 0, 0, 6.2832); ctx.fill(); }
    if (u.stun > 0) { for (let k = 0; k < 3; k++) { const a = G.t * 5 + k * 2.09; ctx.fillStyle = '#ffe36a'; ctx.beginPath(); ctx.arc(u.x + Math.cos(a) * 10, u.y - u.h - 4 + Math.sin(a) * 3, 2.5, 0, 6.2832); ctx.fill(); } }
    if (u.sil > 0 || (u.hero && A.silence > 0)) { ctx.fillStyle = '#b070ff'; ctx.beginPath(); ctx.arc(u.x, u.y - u.h - 8, 4, 0, 6.2832); ctx.fill(); }
    if (u.dead) ctx.globalAlpha = 1;
    if (u.hero && !u.dead) drawHeroTag(u, PP, z);
    else if (!u.hero && u.hp < u.maxHp && (A.isPlayer || u.tgt) && z > 0.45) { const w = u.r * 2.2; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(u.x - w / 2, u.y - u.h - 5, w, 3); ctx.fillStyle = A.isPlayer ? '#7fe07a' : A.neutral ? '#d8c27a' : '#ff6a5a'; ctx.fillRect(u.x - w / 2, u.y - u.h - 5, w * clamp(u.hp / u.maxHp, 0, 1), 3); }
  }
  // 投射物
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#efe0b8'; ctx.lineWidth = 2; ctx.beginPath();
  for (const p of G.proj) { if (p.k !== 'arrow' || !inV(p.x, p.y, 20)) continue; const c = Math.cos(p.ang) * 10, s = Math.sin(p.ang) * 10; ctx.moveTo(p.x - c, p.y - s); ctx.lineTo(p.x + c, p.y + s); }
  ctx.stroke();
  ctx.strokeStyle = '#9aa7b8'; ctx.lineWidth = 3.4; ctx.beginPath();
  for (const p of G.proj) { if (p.k !== 'bolt' || !inV(p.x, p.y, 20)) continue; const c = Math.cos(p.ang) * 8, s = Math.sin(p.ang) * 8; ctx.moveTo(p.x - c, p.y - s); ctx.lineTo(p.x + c, p.y + s); }
  ctx.stroke(); ctx.lineCap = 'butt';
  for (const p of G.proj) { if ((p.k !== 'fire' && p.k !== 'holy') || !inV(p.x, p.y, 20)) continue; const big = p.src.ti >= 0 && UNITS[p.src.ti].rare ? 2 : 1;
    if (!drawUI(ctx, (p.k === 'fire' ? 'fx_projectile_fireball_' : 'fx_projectile_magic_') + (Math.floor(p.t * 20) % 4), p.x, p.y, 26 * big, 26 * big)) { ctx.fillStyle = '#ff8a2a'; ctx.fillRect(p.x - 3, p.y - 3, 6, 6); } }
  // 特效
  for (const f of G.fx) {
    if (f.t < 0) continue;
    const k = f.t / f.dur;
    if (f.k === 'ring') { ctx.save(); ctx.translate(f.x, f.y); ctx.scale(1, 0.6); ctx.beginPath(); ctx.arc(0, 0, f.r * (0.3 + 0.7 * k), 0, 6.2832); ctx.strokeStyle = f.c; ctx.globalAlpha = 1 - k; ctx.lineWidth = 6; ctx.stroke(); ctx.globalAlpha = (1 - k) * 0.2; ctx.fillStyle = f.c; ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; continue; }
    if (f.k === 'bolt') { ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#cfe6ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x, f.y); const n = 5; for (let i = 1; i < n; i++) ctx.lineTo(f.x + (f.x2 - f.x) * i / n + mr(-10, 10), f.y + (f.y2 - f.y) * i / n + mr(-10, 10)); ctx.lineTo(f.x2, f.y2); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha = 1; continue; }
    if (!f.size) continue;
    const n = f.k === 'hit_spark' || f.k === 'crit_flash' ? 3 : 4, fr = clamp(Math.floor(k * n), 0, n - 1);
    const al = k > 0.75 ? (1 - k) * 4 : 1;
    const r = ATLAS.ui['fx_' + f.k + '_0']; const asp = r ? r[3] / r[2] : 1;
    drawUI(ctx, 'fx_' + f.k + '_' + fr, f.x, f.y, f.size, f.size * asp, clamp(al, 0, 1));
  }
  for (const zn of G.zones) { if (!inV(zn.x, zn.y, zn.r)) continue; const n = zn.k === 'arrow' ? 4 : 3; for (let i = 0; i < n; i++) { const a = G.t * 2 + i * 6.283 / n + zn.x, rr2 = zn.r * 0.5; const fx = zn.x + Math.cos(a) * rr2, fy = zn.y + Math.sin(a) * rr2 * 0.6;
    if (zn.k === 'arrow') drawUI(ctx, 'fx_arrow_rain_' + (Math.floor(G.t * 10 + i) % 4), fx, fy - 30, 70, 90, 0.85); else if (zn.k === 'fire') drawUI(ctx, 'fx_flame_weapon_' + (Math.floor(G.t * 10 + i) % 4), fx, fy - 20, 60, 60, 0.85); else { ctx.fillStyle = 'rgba(140,230,90,.18)'; ctx.beginPath(); ctx.arc(fx, fy - 10, 30, 0, 6.2832); ctx.fill(); } } }
  for (const p of G.parts) { ctx.globalAlpha = clamp(1 - p.t / p.life, 0, 1); ctx.fillStyle = p.c; ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  ctx.globalAlpha = 1;
  // 毒圈
  const C = G.circle;
  ctx.beginPath(); ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0); ctx.moveTo(C.cx + Math.max(0.1, C.r), C.cy); ctx.arc(C.cx, C.cy, Math.max(0.1, C.r), 0, 6.2832, true);
  ctx.fillStyle = 'rgba(70,16,100,0.42)'; ctx.fill('evenodd');
  ctx.beginPath(); ctx.arc(C.cx, C.cy, Math.max(0.1, C.r), 0, 6.2832); ctx.strokeStyle = 'rgba(190,110,255,.85)'; ctx.lineWidth = 5 / z; ctx.stroke();
  if (C.state !== 'final') { ctx.setLineDash([16 / z, 12 / z]); ctx.beginPath(); ctx.arc(C.ncx, C.ncy, Math.max(0.1, C.nr), 0, 6.2832); ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2 / z; ctx.stroke(); ctx.setLineDash([]); }
  // 浮動文字
  ctx.textAlign = 'center';
  for (const t of G.texts) {
    const k = t.t / t.life, sc = t.size >= 30 ? (k < 0.15 ? 0.6 + k / 0.15 * 0.6 : k < 0.25 ? 1.2 - (k - 0.15) * 2 : 1) : 1;
    ctx.globalAlpha = clamp((1 - k) * 2.2, 0, 1);
    ctx.font = `900 ${Math.round(t.size * sc / Math.max(z, 0.55))}px "Noto Sans TC",sans-serif`;
    ctx.lineWidth = 4 / Math.max(z, 0.55); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(t.s, t.x, t.y); ctx.fillStyle = t.c; ctx.fillText(t.s, t.x, t.y);
  }
  ctx.globalAlpha = 1;
  if (P.alive && hyp(P.hero.x - C.cx, P.hero.y - C.cy) > C.r) {
    const h = P.hero, a = Math.atan2(C.ncy - h.y, C.ncx - h.x); ctx.save(); ctx.translate(h.x + Math.cos(a) * 80, h.y + Math.sin(a) * 80); ctx.rotate(a);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-10, -12); ctx.lineTo(-10, 12); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  // 氛圍：灰燼與暗角
  ctx.fillStyle = 'rgba(255,170,110,.35)';
  for (const a of ASH) { a.y -= a.v * (dt || 0.016); a.p += dt || 0.016; if (a.y < -0.02) { a.y = 1.02; a.x = Math.random(); } ctx.fillRect(((a.x + Math.sin(a.p) * 0.01 - CAM.x * 0.00004) % 1 + 1) % 1 * W, a.y * H, a.s, a.s); }
  drawHUD(dt);
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function drawBanner(u) { // 領主背後的軍旗
  const A = u.army, x = u.x + (u.left ? 18 : -18), y = u.y - 4, top = y - 112, w = Math.sin(G.t * 4 + A.id) * 3;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, top); ctx.stroke();
  ctx.fillStyle = '#d8b25a'; ctx.beginPath(); ctx.arc(x, top, 3.5, 0, 6.2832); ctx.fill();
  const d = u.left ? 1 : -1;
  ctx.fillStyle = A.color; ctx.beginPath(); ctx.moveTo(x, top + 4); ctx.lineTo(x + d * (30 + w), top + 10 + w * 0.5); ctx.lineTo(x + d * (24 + w), top + 22); ctx.lineTo(x + d * (30 + w), top + 34 - w * 0.5); ctx.lineTo(x, top + 38); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1.5; ctx.stroke();
}
function drawHeroTag(u, PP, z) {
  const A = u.army, y = u.y - 96, sc = 1 / Math.max(z, 0.6);
  const ratio = A.power / PP, col = A.isPlayer ? '#ffd34d' : ratio > 1.3 ? '#ff6a6a' : ratio > 0.77 ? '#ffd36b' : '#9be08f';
  ctx.font = `bold ${Math.round(14 * sc)}px "Noto Sans TC",sans-serif`; ctx.textAlign = 'center';
  const s = A.isPlayer ? `你 Lv${A.lv} · ${fmt(A.power)}` : `${A.name} Lv${A.lv} · ${fmt(A.power)}`;
  ctx.lineWidth = 3 * sc; ctx.strokeStyle = '#000'; ctx.strokeText(s, u.x, y - 9 * sc); ctx.fillStyle = col; ctx.fillText(s, u.x, y - 9 * sc);
  const w = 54; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(u.x - w / 2, y, w, 5); ctx.fillStyle = A.color; ctx.fillRect(u.x - w / 2, y, w * clamp(u.hp / u.maxHp, 0, 1), 5);
  if (bf(A, 'atk', 0) || bf(A, 'berserk', 0) || bf(A, 'blade', 0)) { ctx.strokeStyle = 'rgba(255,200,100,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(u.x, u.y, 36, 15, 0, 0, 6.2832); ctx.stroke(); }
  if (bf(A, 'dr', 0)) { ctx.strokeStyle = 'rgba(140,200,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(u.x, u.y - 40, 34, 50, 0, 0, 6.2832); ctx.stroke(); }
}
function threatCol(a) { const r = a.power / Math.max(1, G.player.power); return r > 1.3 ? '#ff5a5a' : r > 0.77 ? '#ffd36b' : '#8fe08a'; }
function hudText(s, x, y, size, col, align, w) { ctx.font = `${w || 700} ${size}px "Noto Sans TC",sans-serif`; ctx.textAlign = align || 'left'; ctx.lineWidth = Math.max(2, size / 5); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
function drawHUD(dt) {
  const P = G.player, cp = compact(), F = focusArmy();
  const sat = 8;
  P._cnt = armyCounts(P);
  // 上方中央：戰力＋軍團等級
  const pop = P.popT > 0 ? 1 + Math.sin(P.popT / 1.2 * Math.PI) * 0.25 : 1;
  ctx.save(); ctx.translate(W / 2, sat + (cp ? 28 : 32)); ctx.scale(pop, pop);
  hudText((F === P ? '戰力 ' : F.name + ' 戰力 ') + fmt(F.power), 0, 0, cp ? 22 : 28, '#ffd34d', 'center', 900); ctx.restore();
  const bw = cp ? 150 : 220, bx = W / 2 - bw / 2, by = sat + (cp ? 38 : 44);
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(bx, by, bw, 7); ctx.fillStyle = '#7fd0ff'; ctx.fillRect(bx, by, bw * clamp(F.xp / xpNeed(F.lv), 0, 1), 7);
  ctx.strokeStyle = 'rgba(184,146,74,.8)'; ctx.lineWidth = 1; ctx.strokeRect(bx - 0.5, by - 0.5, bw + 1, 8);
  hudText(`軍團 Lv${F.lv}`, bx - 6, by + 8, cp ? 11 : 13, '#bfe6ff', 'right', 800);
  // 兵種數量（前 6 名）
  const cnt = armyCounts(F), order = cnt.map((n, i) => [n, i]).filter(p => p[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, cp ? 5 : 7);
  let y2 = by + (cp ? 24 : 28); const isz = cp ? 18 : 22; ctx.font = `800 ${cp ? 12 : 14}px "Noto Sans TC",sans-serif`;
  let tw = ctx.measureText(`兵 ${F.units.length}`).width + 10; for (const [n, i] of order) tw += isz + ctx.measureText(String(n)).width + 10;
  let x = W / 2 - tw / 2; hudText(`兵 ${F.units.length}`, x, y2, cp ? 12 : 14, '#efe6d4'); x += ctx.measureText(`兵 ${F.units.length}`).width + 10;
  for (const [n, i] of order) { drawUI(ctx, UNITS[i].ic, x + isz / 2, y2 - isz * 0.35, isz, isz); x += isz + 1; hudText(String(n), x, y2, cp ? 12 : 14, UNITS[i].c, 'left', 800); x += ctx.measureText(String(n)).width + 9; }
  if (G.t < PEACE) hudText(cp ? `保護期 ${Math.ceil(PEACE - G.t)} 秒` : `保護期 ${Math.ceil(PEACE - G.t)} 秒：領主之間不會交戰，先打野壯大`, W / 2, y2 + (cp ? 17 : 22), cp ? 11 : 13, '#9be08f', 'center', 700);
  if (P.picks.length && !G.picking) hudText(`升級待選 ×${P.picks.length}`, W / 2, y2 + (cp ? 32 : 40), cp ? 12 : 14, '#ffe08a', 'center', 900);
  // 左上：存活、擊殺、毒圈
  const C = G.circle; let cs, cc = '#e8d8ff';
  if (C.state === 'wait') cs = `毒圈 ${Math.ceil(C.timer)} 秒後收縮`; else if (C.state === 'shrink') { cs = '毒圈收縮中！'; cc = '#ff9ad0'; } else { cs = '最終決戰'; cc = '#ff6a6a'; }
  const lx = 10, fs = cp ? 12 : 14;
  if (!cp || H > W) {
    hudText(`存活 ${G.aliveN} / ${G.totalN}`, lx, sat + 16, fs + 2, '#efe6d4');
    hudText(`擊敗領主 ${P.heroKills || 0}　收編 ${P.absorbed + P.recruited}`, lx, sat + 16 + fs + 6, fs, '#d8ccb4', 'left', 500);
    hudText(cs, lx, sat + 16 + (fs + 6) * 2, fs, cc);
  } else { hudText(`存活 ${G.aliveN}/${G.totalN}　${cs}`, lx, sat + 16, fs, cc); }
  // 右上：小地圖
  const R = cp ? 46 : 62, mx = W - R - 10, my = sat + R + 2, sc = R / WR;
  ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, 6.2832); ctx.fillStyle = 'rgba(28,22,18,.88)'; ctx.fill(); ctx.clip();
  ctx.beginPath(); ctx.rect(mx - R, my - R, R * 2, R * 2); ctx.moveTo(mx + C.cx * sc + Math.max(0.1, C.r * sc), my + C.cy * sc); ctx.arc(mx + C.cx * sc, my + C.cy * sc, Math.max(0.1, C.r * sc), 0, 6.2832, true); ctx.fillStyle = 'rgba(120,40,170,.55)'; ctx.fill('evenodd');
  if (C.state !== 'final') { ctx.beginPath(); ctx.arc(mx + C.ncx * sc, my + C.ncy * sc, Math.max(0.1, C.nr * sc), 0, 6.2832); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.fillStyle = 'rgba(200,200,200,.35)'; for (const c of G.camps) if (!c.rare) ctx.fillRect(mx + c.home.x * sc - 1, my + c.home.y * sc - 1, 2, 2);
  const fh = F.hero;
  for (const a of G.armies) {
    if (a.neutral || !a.alive || a === F) continue;
    if (fh && dist(a.hero, fh) > 1800) continue;
    ctx.fillStyle = threatCol(a); ctx.beginPath(); ctx.arc(mx + a.hero.x * sc, my + a.hero.y * sc, 3, 0, 6.2832); ctx.fill();
  }
  for (const p of G.pings) { const k = (p.t % 1.2) / 1.2; ctx.strokeStyle = `rgba(230,150,255,${1 - k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx + p.x * sc, my + p.y * sc, 3 + k * 12, 0, 6.2832); ctx.stroke(); ctx.fillStyle = '#e7a6ff'; ctx.beginPath(); ctx.arc(mx + p.x * sc, my + p.y * sc, 3, 0, 6.2832); ctx.fill(); }
  if (fh) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx + fh.x * sc, my + fh.y * sc, 3.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(mx, my, R, 0, 6.2832); ctx.strokeStyle = '#b8924a'; ctx.lineWidth = 2; ctx.stroke();
  // 擊殺訊息
  let fy = my + R + 18;
  for (const f of G.feed) { const age = G.t - f.t; if (age > 6) continue; ctx.globalAlpha = clamp((6 - age) / 1.5, 0, 1); hudText(f.s, W - 10, fy, cp ? 11 : 12, f.me ? '#ffd34d' : '#d8ccb4', 'right', 600); fy += cp ? 15 : 17; }
  ctx.globalAlpha = 1;
  // 畫面邊緣：附近對手與稀有部隊方向
  const edge = (wx, wy, col, label) => {
    const [sx, sy] = w2s(wx, wy); if (sx > 0 && sx < W && sy > 0 && sy < H) return;
    const ang = Math.atan2(sy - H / 2, sx - W / 2), m = 30;
    const tx = clamp(W / 2 + Math.cos(ang) * W, m, W - m), ty = clamp(H / 2 + Math.sin(ang) * H, m + (compact() ? 120 : 100), H - m - 90);
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-6, -9); ctx.lineTo(-6, 9); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    hudText(label, clamp(tx - Math.cos(ang) * 24, 24, W - 24), ty - Math.sin(ang) * 24 + 4, 11, col, 'center', 800);
  };
  if (fh) {
    for (const a of G.armies) { if (a.neutral || !a.alive || a === F) continue; if (dist(a.hero, fh) > 1500) continue; edge(a.hero.x, a.hero.y, threatCol(a), fmt(a.power)); }
    for (const p of G.pings) if (p.camp.alive) edge(p.x, p.y, '#e7a6ff', '★' + UNITS[p.camp.ctype].n);
  }
  // 大字橫幅
  if (G.banner) { const b = G.banner, k = b.t / 3; ctx.globalAlpha = k < 0.08 ? k * 12 : k > 0.8 ? (1 - k) * 5 : 1; const s = k < 0.08 ? 0.8 + k * 2.5 : 1; ctx.save(); ctx.translate(W / 2, H * 0.27); ctx.scale(s, s); hudText(b.s, 0, 0, cp ? 22 : 32, b.c, 'center', 900); if (b.sub) hudText(b.sub, 0, cp ? 22 : 30, cp ? 12 : 15, '#efe6d4', 'center', 700); ctx.restore(); ctx.globalAlpha = 1; }
  if (P.alive && hyp(P.hero.x - C.cx, P.hero.y - C.cy) > C.r) hudText('你在毒圈外！往白色圈內移動', W / 2, H * 0.36, cp ? 15 : 18, '#ff9ad0', 'center', 800);
  if (G.spectate) hudText('觀戰中（3 倍速）', W / 2, H - 24, 14, '#d8ccb4', 'center');
  // 搖桿
  if (JOY) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(JOY.ox, JOY.oy, 55, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fill(); ctx.strokeStyle = '#b8924a'; ctx.lineWidth = 2; ctx.stroke();
    let dx = JOY.x - JOY.ox, dy = JOY.y - JOY.oy; const d = hyp(dx, dy); if (d > 55) { dx *= 55 / d; dy *= 55 / d; }
    ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(JOY.ox + dx, JOY.oy + dy, 24, 0, 6.2832); ctx.fillStyle = '#e6c27a'; ctx.fill(); ctx.globalAlpha = 1; }
  updSkillBtns();
}
// 大廳背景：行軍隊伍
let LOB = null;
function drawLobbyScene(dt) {
  if (!LOB) { LOB = { t: 0, u: [] }; const sp = ['guard', 'm41', 'elf', 'pet_black_panther', 'guard', 'm31', 'mage', 'healer', 'm49', 'knight', 'm61']; for (let i = 0; i < 40; i++) LOB.u.push({ x: (Math.random() * 2400 - 200), y: Math.random(), s: sp[i % sp.length], a: Math.random() * 8 }); LOB.u.push({ x: 600, y: 0.55, s: 'knight', a: 0, hero: 1 }); LOB.u.push({ x: 300, y: 0.2, s: 'm43', a: 0, big: 1 }); }
  LOB.t += dt || 0.016;
  const z = clamp(Math.min(W, H) / 520, 0.7, 1.6);
  ctx.setTransform(DPR * z, 0, 0, DPR * z, 0, 0);
  const vw = W / z, vh = H / z;
  ctx.save(); ctx.translate(-LOB.t * 10 % 1024, 0); groundFill(0, 0, vw + 1024, vh); ctx.restore();
  if (!SHADOW) buildShadow();
  const list = LOB.u.slice().sort((a, b) => a.y - b.y);
  for (const u of list) { u.x += (u.hero ? 22 : 26) * (dt || 0.016); u.a += (dt || 0.016) * 9; if (u.x > vw + 100) u.x = -100; const y = vh * (0.45 + u.y * 0.5), h = u.hero ? 90 : u.big ? 90 : 54; ctx.drawImage(SHADOW, u.x - h * 0.4, y - h * 0.12, h * 0.8, h * 0.26); drawSpr(ctx, u.s, u.x, y, h, 'walk', Math.floor(u.a) % 8, false, 0, z * DPR); }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.2, W / 2, H / 2, Math.max(W, H) * 0.75); g.addColorStop(0, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,.85)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// ================= 操作 =================
const KEYS = {}; let JOY = null; const MOUSE = { down: false, x: 0, y: 0 };
const SKEY = [['KeyQ', 'Digit1', 'Space'], ['KeyE', 'Digit2'], ['KeyR', 'Digit3']];
addEventListener('keydown', e => {
  KEYS[e.code] = true;
  if (!G || G.over) return;
  if ($('sPick').classList.contains('on')) { const n = +e.key; if (n >= 1 && n <= 3) { const c = document.querySelectorAll('#pickC .card')[n - 1]; if (c) c.click(); } return; }
  for (let i = 0; i < 3; i++) if (SKEY[i].includes(e.code)) { castSkill(G.player, i); e.preventDefault(); }
  if (e.code === 'Escape') openMenu();
});
addEventListener('keyup', e => { KEYS[e.code] = false; });
addEventListener('blur', () => { for (const k in KEYS) KEYS[k] = false; MOUSE.down = false; JOY = null; });
cv.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') { if (e.button === 0) { MOUSE.down = true; MOUSE.x = e.clientX; MOUSE.y = e.clientY; } }
  else if (!JOY) JOY = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: e.clientX, y: e.clientY };
  try { cv.setPointerCapture(e.pointerId); } catch (_) { }
  e.preventDefault();
});
cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { MOUSE.x = e.clientX; MOUSE.y = e.clientY; } else if (JOY && JOY.id === e.pointerId) { JOY.x = e.clientX; JOY.y = e.clientY; } });
const pUp = e => { if (e.pointerType === 'mouse') MOUSE.down = false; else if (JOY && JOY.id === e.pointerId) JOY = null; };
cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', pUp);
cv.addEventListener('contextmenu', e => e.preventDefault());
function inputVec() {
  let x = 0, y = 0;
  if (KEYS.KeyW || KEYS.ArrowUp) y -= 1; if (KEYS.KeyS || KEYS.ArrowDown) y += 1; if (KEYS.KeyA || KEYS.ArrowLeft) x -= 1; if (KEYS.KeyD || KEYS.ArrowRight) x += 1;
  if (x || y) { const d = hyp(x, y); return [x / d, y / d]; }
  if (JOY) { const dx = JOY.x - JOY.ox, dy = JOY.y - JOY.oy, d = hyp(dx, dy); if (d > 8) { const m = Math.min(1, d / 50); return [dx / d * m, dy / d * m]; } return [0, 0]; }
  if (MOUSE.down && G.player.hero) { const [sx, sy] = w2s(G.player.hero.x, G.player.hero.y); const dx = MOUSE.x - sx, dy = MOUSE.y - sy, d = hyp(dx, dy); if (d > 16) { const m = Math.min(1, d / 70); return [dx / d * m, dy / d * m]; } }
  return [0, 0];
}
for (let i = 0; i < 3; i++) {
  const b = document.getElementById('sk' + i);
  b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (G && !G.over) castSkill(G.player, i); });
}
function updSkillBtns() {
  if (!G) return;
  for (let i = 0; i < 3; i++) {
    const b = document.getElementById('sk' + i), S = G.player.skills[i];
    if (!S) { b.style.display = 'none'; continue; } b.style.display = '';
    const full = SK[S.id].cd, cd = S.cd;
    b.querySelector('.cdv').style.setProperty('--p', cd > 0 ? (cd / full).toFixed(3) : 0);
    const t = G.player.silence > 0 ? '靜' : cd > 0 ? String(Math.ceil(cd)) : ''; const el = b.querySelector('.cdt'); if (el.textContent !== t) el.textContent = t;
    b.classList.toggle('rdy', cd <= 0);
  }
}
// ================= 介面 =================
const $ = id => document.getElementById(id);
function show(id) { for (const s of document.querySelectorAll('.scr')) s.classList.toggle('on', s.id === id); }
let toastT = 0;
let toastDismiss = false;
function toast(s, ms, dismissOnMove) { const t = $('toast'); t.innerHTML = s; t.style.display = 'block'; toastDismiss = !!dismissOnMove; t.dataset.t0 = performance.now(); clearTimeout(toastT); toastT = setTimeout(() => { t.style.display = 'none'; }, ms || 2500); }
function toastMoveCheck() { if (!toastDismiss) return; const t = $('toast'); if (performance.now() - t.dataset.t0 < 2500) return; const v = inputVec(); if (v[0] || v[1]) { toastDismiss = false; t.style.display = 'none'; } }
function h(tag, attrs, ...kids) { const e = document.createElement(tag); if (attrs) for (const k in attrs) { if (k === 'on') for (const ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); else if (k === 'style') e.style.cssText = attrs.style; else if (k === 'html') e.innerHTML = attrs.html; else if (attrs[k] != null) e.setAttribute(k, attrs[k]); } for (const c of kids) if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); return e; }
function iconBg(el, key, size) { const r = ATLAS.ui[key]; if (r && IMG_OK.ui) { const f = size / r[2]; el.style.backgroundImage = `url(${IMG.ui.src})`; el.style.backgroundSize = `${IMG.ui.naturalWidth * f}px ${IMG.ui.naturalHeight * f}px`; el.style.backgroundPosition = `${-r[0] * f}px ${-r[1] * f}px`; } }
function setSkillIcons() {
  const keys = ['Q', 'E', 'R'];
  for (let i = 0; i < 3; i++) { const b = $('sk' + i), S = G && G.player.skills[i]; if (!S) continue; iconBg(b, SK[S.id].ic, b.offsetWidth || 64); b.querySelector('.kl').textContent = SK[S.id].n + ' ' + keys[i]; b.style.borderColor = TIER[S.t].c; }
}

function startMatch() {
  newMatch(SAVE.diff);
  const P = G.player; CAM.x = P.hero.x; CAM.y = P.hero.y; CAM.z = 0.8;
  show(null); $('hud').classList.add('on'); setSkillIcons();
  const touch = matchMedia('(pointer: coarse)').matches;
  toast((touch ? '<b>手指在螢幕上拖曳</b>就能移動' : '<b>移動</b>：WASD／方向鍵，或按住滑鼠　<b>技能</b>：Q E R（或 1 2 3）') + '<br><b>靠近中立部隊自動開戰</b>，打贏就加入你；吞掉較弱的領主，兵全歸你<br>擊殺得經驗，<b>升級時三選一強化兵種</b>・毒圈會縮小・活到最後就是第一名', 9000, true);
}
// ---------- 局內升級三選一 ----------
function onPlayerLevel() { if (!G.picking && G.player.alive && !G.over) setTimeout(openUpgPick, 250); }
function openUpgPick() {
  const P = G.player; if (G.picking || !P.picks.length || !P.alive || G.over) return;
  if ($('sMenu').classList.contains('on')) { setTimeout(openUpgPick, 500); return; }
  const opts = P.picks.shift(); G.picking = true; G.paused = true;
  const C = $('pickC'); C.innerHTML = '';
  $('pickT').textContent = `軍團升級！Lv ${P.lv - P.picks.length}`;
  $('pickS').textContent = '選一項強化（只強化你軍中現有的兵種，本局有效）';
  const cnt = armyCounts(P);
  opts.forEach((o, i) => {
    const U = UNITS[o.ti];
    const card = h('div', { class: 'card upc', style: `border-color:${U.c}`, on: { click: () => { doUpg(P, o); G.picking = false; txt(P.hero.x, P.hero.y - 110, o.label, '#ffe08a', 20, 1.4); addFx('levelup', P.hero.x, P.hero.y - 20, 140, 0.7); if (P.picks.length) openUpgPick(); else { show(null); G.paused = false; } } } },
      h('div', { class: 'key' }, String(i + 1)), unitPortrait(o.ti, 64),
      h('div', { class: 'nm', style: `color:${U.c}` }, o.label), h('div', { class: 'rt' }, `${U.n} ×${cnt[o.ti]}　Lv${o.lvl}→${o.lvl + 1}`),
      h('div', { class: 'ds' }, o.desc));
    C.appendChild(card);
  });
  show('sPick');
}
function onPlayerOut() { G.endShown = false; G.picking = false; setTimeout(() => { if (G && !G.endShown && !G.spectate) endScreen(); }, AUTO ? 50 : 1300); }
function endMatch() {
  G.over = true;
  if (G.spectate) { G.spectate = false; setTimeout(resultScreen, 800); return; }
  setTimeout(() => { if (G && !G.endShown) endScreen(); }, 900);
}
function endScreen() {
  if (!G) return; G.endShown = true; G.paused = false; $('toast').style.display = 'none';
  const P = G.player, win = P.alive && (P.place === 1 || G.aliveN <= 1); if (win) P.place = 1;
  const E = $('endP'); E.innerHTML = '';
  E.appendChild(h('h2', null, win ? '大獲全勝！' : '戰敗'));
  E.appendChild(h('div', { class: 'place pop' }, `第 ${P.place} 名`));
  E.appendChild(h('div', { class: 'hint' }, `擊敗領主 ${P.heroKills || 0} · 殲敵 ${P.kills} · 收編 ${P.absorbed + P.recruited} · 軍團 Lv${P.lv} · 最高戰力 ${fmt(P.maxPower)}`));
  const row = h('div', { style: 'display:grid;gap:10px;margin-top:16px' }, h('button', { class: 'btn big', id: 'bResult', on: { click: resultScreen } }, '查看結算'));
  if (!G.over) row.appendChild(h('button', { class: 'btn dim', id: 'bSpectate', on: { click: () => { G.spectate = true; show(null); } } }, '觀戰到結束（3 倍速）'));
  E.appendChild(row); show('sEnd');
}
function grantRewards() {
  const P = G.player; if (G.rewards) return G.rewards;
  const place = P.place || G.aliveN;
  const hk = P.heroKills || 0, exp = Math.round(40 + (11 - place) * 18 + hk * 15 + Math.min(60, P.kills * 0.3));
  const r = { place, exp, chest: place <= 3 ? 4 - place : 0, mat: 0, cards: [], lvUp: 0 };
  if (!r.chest) { // 第 4 名以後：經驗＋材料＋少量卡片，不會空手
    r.mat = Math.max(15, 40 - (place - 4) * 4) + hk * 5;
    const n = place <= 6 ? 3 : 2; for (let i = 0; i < n; i++) { const id = pick(NORMAL_UNITS).id, k = ri(1, 3), ex = r.cards.find(c => c.id === id); if (ex) ex.n += k; else r.cards.push({ k: 'u', id, n: k }); }
    if (Math.random() < (place <= 6 ? 0.6 : 0.35)) r.cards.push({ k: 's', id: rollSkill([85, 14, 1]).id, n: 1 });
    SAVE.mat += r.mat; for (const c of r.cards) addCard(c.k, c.id, c.n);
  } else { SAVE.chests[r.chest]++; SAVE.stats.top3++; }
  const lv0 = SAVE.lvl; SAVE.exp += exp; while (SAVE.exp >= expNeed(SAVE.lvl)) { SAVE.exp -= expNeed(SAVE.lvl); SAVE.lvl++; SAVE.chests[1]++; }
  if (SAVE.lvl > lv0) r.lvUp = SAVE.lvl;
  const st = SAVE.stats; st.matches++; if (place === 1) st.wins++; if (!st.best || place < st.best) st.best = place; st.kills += hk;
  writeSave();
  G.rewards = r; return r;
}
function cardChip(c) {
  const isU = c.k === 'u', U = isU ? UNITS[UI_IDX[c.id]] : SK[c.id];
  const d = h('div', { class: 'cchip' }, isU ? unitPortrait(UI_IDX[c.id], 40) : framedIcon(U.ic, TIER[skillTier(c.id)].f, 40), h('small', null, `${U.n}`), h('b', null, '×' + c.n));
  if (c.isNew) d.appendChild(h('span', { class: 'badge', style: 'background:#7a3fd0' }, '新'));
  return d;
}
function resultScreen() {
  if (!G) return lobby();
  if (!G.player.place) G.player.place = G.aliveN;
  G.paused = false; G.picking = false;
  $('toast').style.display = 'none';
  const r = grantRewards(), P = G.player, R = $('resP'); R.innerHTML = '';
  R.appendChild(h('h2', { style: 'text-align:center' }, '戰役結算'));
  R.appendChild(h('div', { class: 'place', style: 'text-align:center;font-size:48px' }, `第 ${r.place} 名`));
  const kv = h('div', { class: 'kv' });
  const add = (k, v) => { kv.appendChild(h('span', null, k)); kv.appendChild(h('b', null, v)); };
  add('擊敗領主', String(P.heroKills || 0)); add('殲敵', String(P.kills)); add('吞併／招募士兵', String(P.absorbed + P.recruited)); add('軍團等級', 'Lv' + P.lv); add('最高戰力', fmt(P.maxPower)); const st2 = P.alive ? G.t : P.deathT; add('存活時間', `${Math.floor(st2 / 60)} 分 ${Math.floor(st2 % 60)} 秒`);
  add('領主經驗', '+' + r.exp);
  R.appendChild(kv);
  if (r.chest) {
    const ct = CHEST_T[r.chest];
    R.appendChild(h('div', { class: 'row pop', style: 'justify-content:center;gap:12px;margin:8px 0' }, chestIcon(r.chest, 72), h('div', null, h('div', { style: `font-weight:800;font-size:20px;color:${ct.c}` }, '獲得 ' + ct.n), h('div', { class: 'hint' }, '內含裝備、兵種卡、技能卡、強化石'))));
  } else {
    R.appendChild(h('div', { class: 'hint', style: 'text-align:center' }, '前三名才有寶箱，這次也有收穫：'));
    const row = h('div', { class: 'row pop', style: 'justify-content:center;flex-wrap:wrap;gap:8px;margin:8px 0' }, h('div', { class: 'cchip' }, iconEl('diamond_hud', 34), h('small', null, '強化石'), h('b', null, '+' + r.mat)));
    for (const c of r.cards) row.appendChild(cardChip(c));
    R.appendChild(row);
  }
  if (r.lvUp) R.appendChild(h('div', { style: 'text-align:center;color:var(--gold);font-weight:800;margin:6px 0' }, `領主升級！Lv ${r.lvUp}（獲得米色寶箱）`));
  const row = h('div', { style: 'display:grid;gap:8px;margin-top:10px' });
  if (r.chest) row.appendChild(h('button', { class: 'btn big', id: 'bOpenNow', on: { click: () => { G = null; $('hud').classList.remove('on'); revealChest(r.chest, true); } } }, '立刻開寶箱'));
  row.appendChild(h('button', { class: r.chest ? 'btn' : 'btn big', id: 'bBack', on: { click: lobby } }, '返回營地'));
  R.appendChild(row);
  show('sRes');
}
function openMenu() { if (!G || G.over || G.picking) return; G.paused = true; show('sMenu'); }
$('menuBtn').addEventListener('click', openMenu);
$('mResume').addEventListener('click', () => { show(null); if (G) G.paused = false; });
$('mQuit').addEventListener('click', () => { if (!G) return; const P = G.player; if (P.alive) { P.place = G.aliveN; P.alive = false; P.deathT = G.t; } G.over = true; G.paused = false; resultScreen(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.over && !G.paused && !AUTO) openMenu(); });

// ================= 營地（局外）=================
function chestIcon(t, size) { const e = iconEl('icon_mall', size); e.style.filter = ['', 'sepia(.7) saturate(.6) brightness(1.15)', 'grayscale(1) brightness(1.3) contrast(1.1)', 'saturate(1.5) brightness(1.1) drop-shadow(0 0 8px rgba(255,190,60,.8))'][t]; return e; }
function addCard(k, id, n) { const key = k + '_' + id; const c = SAVE.cards[key]; if (c) { c.n += n; return false; } SAVE.cards[key] = { n: n - 1, t: 0 }; return true; } // 第一張用來解鎖
function canUp(c) { return c && c.t < 4 && c.n >= CARD_NEED[c.t] && SAVE.mat >= MAT_NEED[c.t]; }
function doCardUp(c) { if (!canUp(c)) return false; c.n -= CARD_NEED[c.t]; SAVE.mat -= MAT_NEED[c.t]; c.t++; writeSave(); return true; }
function rollSkill(w) { const r = rollRar(w); const pool = SKILLS.filter(s => s.r === r); return pick(pool.length ? pool : SKILLS); }
function rollRar(w) { let t = 0; for (const x of w) t += x; let r = Math.random() * t; for (let i = 0; i < w.length; i++) { if ((r -= w[i]) < 0) return i; } return 0; }
function upCount() { let n = 0; for (const k in SAVE.cards) if (canUp(SAVE.cards[k])) n++; return n; }
function progBar(c) {
  if (c.t >= 4) return h('div', { class: 'pb max' }, h('i', { style: 'width:100%' }), h('span', null, '已達金階'));
  const need = CARD_NEED[c.t], p = Math.min(1, c.n / need);
  return h('div', { class: 'pb' + (c.n >= need ? ' full' : '') }, h('i', { style: `width:${p * 100}%;background:${TIER[c.t + 1].c}` }), h('span', null, `${c.n} / ${need}`));
}
function lobby() {
  G = null; $('hud').classList.remove('on'); $('toast').style.display = 'none';
  const P = $('lobbyP'); P.innerHTML = '';
  const need = expNeed(SAVE.lvl), hs = heroStats();
  const chestN = SAVE.chests[1] + SAVE.chests[2] + SAVE.chests[3];
  P.appendChild(h('div', { style: 'text-align:center' }, h('h1', null, '銀月軍團'), h('div', { class: 'sub' }, '吞併戰場 · 原型 v0.2')));
  P.appendChild(h('div', { class: 'lob-top' },
    h('div', { style: 'flex:1' }, h('div', { style: 'font-weight:700' }, `領主等級 Lv ${SAVE.lvl}`), h('div', { class: 'bar', style: 'margin-top:4px' }, h('i', { style: `width:${Math.min(100, SAVE.exp / need * 100)}%` })), h('div', { class: 'hint' }, `經驗 ${SAVE.exp} / ${need}（升級送米色寶箱）`)),
    h('div', { style: 'text-align:right' }, h('div', { class: 'hint' }, '強化石'), h('div', { class: 'row', style: 'justify-content:flex-end;gap:4px;font-size:22px;font-weight:800;color:#9fd8ff' }, iconEl('diamond_hud', 22), fmt(SAVE.mat)))));
  // 領主＋技能
  const ld = h('div', { class: 'loadout', on: { click: () => skillScreen() } });
  for (let i = 0; i < 3; i++) { const id = SAVE.loadout[i]; ld.appendChild(h('div', { class: 'ldslot' }, id ? framedIcon(SK[id].ic, TIER[skillTier(id)].f, 52) : h('div', { class: 'ldempty' }, '+'), h('small', null, id ? SK[id].n : '空'), h('small', { class: 'kk' }, ['Q', 'E', 'R'][i]))); }
  P.appendChild(h('div', { class: 'herobox' },
    h('div', { style: 'flex:1;min-width:120px' }, h('div', { style: 'font-weight:800;color:var(--gold)' }, '領主能力（只來自裝備）'), h('div', { class: 'hint', style: 'color:#d8ccb4' }, `攻擊 ${Math.round(hs.atk)}　生命 ${Math.round(hs.hp)}　減傷 ${Math.round(hs.def * 100)}%`), h('div', { class: 'hint' }, '出征技能（點擊更換）')), ld));
  const dRow = h('div', { class: 'row', style: 'justify-content:center;margin:10px 0' }, h('span', { class: 'hint' }, '對手強度'));
  for (const k in DIFFICULTY) dRow.appendChild(h('span', { class: 'chip' + (SAVE.diff === k ? ' on' : ''), on: { click: () => { SAVE.diff = k; writeSave(); lobby(); } } }, DIFFICULTY[k].n));
  P.appendChild(dRow);
  P.appendChild(h('button', { class: 'btn big', id: 'bStart', on: { click: startMatch } }, '出　征'));
  const army = Object.keys(SAVE.army).map(id => `${UNITS[UI_IDX[id]].n}×${SAVE.army[id]}`).join('、');
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin:6px 0 12px' }, `開局部隊：${army} · 一場約 5～8 分鐘，10 位領主混戰`));
  const uc = upCount();
  const bU = h('button', { class: 'btn', id: 'bUnits', style: 'position:relative', on: { click: () => unitScreen() } }, '兵種'); if (uc) bU.appendChild(h('span', { class: 'badge', style: 'background:#2f9a4a' }, '↑'));
  const bS = h('button', { class: 'btn', id: 'bSkills', on: { click: () => skillScreen() } }, '技能');
  const bG = h('button', { class: 'btn', id: 'bGear', on: { click: () => gearScreen() } }, '裝備');
  const cb = h('button', { class: 'btn', id: 'bChest', style: 'position:relative', on: { click: chestScreen } }, '寶箱'); if (chestN) cb.appendChild(h('span', { class: 'badge' }, String(chestN)));
  P.appendChild(h('div', { class: 'grid4' }, bU, bS, bG, cb));
  const st = SAVE.stats;
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin-top:12px' }, `戰績：${st.matches} 場 · 第一名 ${st.wins} 次 · 前三名 ${st.top3} 次${st.best ? ' · 最佳第 ' + st.best + ' 名' : ''}`));
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin-top:6px' }, h('a', { href: '../' }, '回到銀月傳說'), '　·　', h('a', { href: '#', on: { click: e => { e.preventDefault(); if (confirm('確定清除這個小遊戲的存檔？（不影響銀月傳說）')) { SAVE = defSave(); writeSave(); lobby(); } } } }, '清除存檔')));
  show('sLobby');
}
// ---------- 兵種卡 ----------
function unitScreen(sel) {
  const P = $('unitP'); P.innerHTML = '';
  P.appendChild(h('div', { class: 'row', style: 'justify-content:space-between' }, h('h2', null, '兵種'), h('div', { class: 'row', style: 'gap:4px;color:#9fd8ff;font-weight:800' }, iconEl('diamond_hud', 20), fmt(SAVE.mat))));
  P.appendChild(h('div', { class: 'hint', style: 'margin:4px 0 10px' }, '重複的兵種卡可以升階（白→綠→藍→紫→金），每階生命與攻擊 +12%。克制：攻擊被克兵種傷害 ×1.6，被克制時 ×0.7。'));
  const grid = h('div', { class: 'ugrid' });
  for (const U of NORMAL_UNITS) {
    const c = cardOf('u', U.id), t = c.t, tm = 1 + 0.12 * t;
    const card = h('div', { class: 'ucard' + (sel === U.id ? ' sel' : ''), style: `border-color:${TIER[t].c}`, 'data-u': U.id, on: { click: () => unitScreen(U.id) } },
      h('div', { class: 'uport', style: `background:radial-gradient(circle at 50% 60%,${hexA(U.c, 0.35)},rgba(0,0,0,0) 70%)` }, unitPortrait(U.ti, 62)),
      h('div', { class: 'unm' }, h('span', { style: `color:${U.c}` }, U.n), h('span', { class: 'tier', style: `color:${TIER[t].c}` }, TIER[t].n + '階')),
      h('div', { class: 'ust' }, `❤ ${Math.round(U.hp * tm)}　⚔ ${(U.atk * tm).toFixed(1)}`),
      progBar(c));
    if (canUp(c)) card.appendChild(h('span', { class: 'badge', style: 'background:#2f9a4a' }, '↑'));
    grid.appendChild(card);
  }
  P.appendChild(grid);
  if (sel) {
    const U = UNITS[UI_IDX[sel]], c = cardOf('u', sel), t = c.t, tm = 1 + 0.12 * t, tn = 1 + 0.12 * Math.min(4, t + 1);
    const d = h('div', { class: 'bld', style: 'flex-direction:column;align-items:stretch' },
      h('div', { class: 'row' }, unitPortrait(U.ti, 72), h('div', { style: 'flex:1' }, h('div', { style: `font-weight:800;font-size:18px;color:${U.c}` }, `${U.n}　`, h('span', { style: `color:${TIER[t].c};font-size:14px` }, TIER[t].n + '階'), h('span', { class: 'hint' }, `　${U.role}`)), h('div', { class: 'hint', style: 'color:#d8ccb4' }, U.d),
        h('div', { class: 'hint' }, `克制：${U.beats.map(b => UNITS[UI_IDX[b]].n).join('、') || '無'}　被克：${beatsBy(U.ti).join('、') || '無'}`))),
      h('div', { class: 'kv', style: 'margin:8px 0 4px' }, h('span', null, '生命'), h('b', null, `${Math.round(U.hp * tm)}${t < 4 ? ' → ' + Math.round(U.hp * tn) : ''}`), h('span', null, '攻擊'), h('b', null, `${(U.atk * tm).toFixed(1)}${t < 4 ? ' → ' + (U.atk * tn).toFixed(1) : ''}`), h('span', null, '射程／速度'), h('b', null, `${U.range}／${U.spd}`)),
      progBar(c));
    if (t < 4) d.appendChild(h('button', { class: 'btn', id: 'bUnitUp', style: 'margin-top:8px', disabled: canUp(c) ? null : '', on: { click: () => { if (doCardUp(c)) { toast(`${U.n} 升到 ${TIER[c.t].n}階！`, 1500); unitScreen(sel); } } } }, `升階：${CARD_NEED[t]} 張卡＋${MAT_NEED[t]} 強化石`));
    P.appendChild(d);
  }
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:12px', on: { click: lobby } }, '返回'));
  show('sUnits');
  if (sel) { const el = P.querySelector('.bld'); if (el) el.scrollIntoView({ block: 'nearest' }); }
}
// ---------- 技能卡與出征配置 ----------
let skillSlot = 0;
function skillScreen(sel) {
  const P = $('skillP'); P.innerHTML = '';
  P.appendChild(h('div', { class: 'row', style: 'justify-content:space-between' }, h('h2', null, '技能'), h('div', { class: 'row', style: 'gap:4px;color:#9fd8ff;font-weight:800' }, iconEl('diamond_hud', 20), fmt(SAVE.mat))));
  P.appendChild(h('div', { class: 'hint', style: 'margin:4px 0 8px' }, '出征前選 3 張技能卡，就是領主在戰場上的主動技能（Q／E／R，手機為右下 3 顆按鈕）。點上方欄位選擇要替換的位置。'));
  const ld = h('div', { class: 'loadout big' });
  for (let i = 0; i < 3; i++) { const id = SAVE.loadout[i]; ld.appendChild(h('div', { class: 'ldslot' + (skillSlot === i ? ' sel' : ''), on: { click: () => { skillSlot = i; skillScreen(sel); } } }, id ? framedIcon(SK[id].ic, TIER[skillTier(id)].f, 58) : h('div', { class: 'ldempty' }, '+'), h('small', null, id ? SK[id].n : '空'), h('small', { class: 'kk' }, ['Q', 'E', 'R'][i]))); }
  P.appendChild(ld);
  const list = h('div', { class: 'slist' });
  const RN = ['普通', '稀有', '史詩'], RC = ['#c9d2dc', '#6fb1ff', '#d39bff'];
  for (const S of SKILLS.slice().sort((a, b) => (cardOf('s', b.id) ? 1 : 0) - (cardOf('s', a.id) ? 1 : 0) || a.r - b.r)) {
    const c = cardOf('s', S.id), owned = !!c, eq = SAVE.loadout.indexOf(S.id);
    const row = h('div', { class: 'scard' + (owned ? '' : ' locked') + (sel === S.id ? ' sel' : ''), 'data-s': S.id, on: { click: () => skillScreen(S.id) } },
      framedIcon(S.ic, owned ? TIER[c.t].f : 'frame_white', 52),
      h('div', { style: 'flex:1;min-width:0' },
        h('div', null, h('b', null, S.n), h('span', { style: `color:${RC[S.r]};font-size:11px;margin-left:6px` }, RN[S.r]), owned ? h('span', { style: `color:${TIER[c.t].c};font-size:12px;margin-left:6px` }, TIER[c.t].n + '階') : null, eq >= 0 ? h('span', { class: 'eqtag' }, ['Q', 'E', 'R'][eq]) : null),
        h('div', { class: 'hint', style: 'color:#d8ccb4' }, S.d(owned ? c.t : 0) + `　冷卻 ${S.cd} 秒`),
        owned ? progBar(c) : h('div', { class: 'hint' }, '尚未取得（寶箱掉落）')));
    list.appendChild(row);
    if (sel === S.id && owned) {
      const act = h('div', { class: 'row', style: 'gap:8px;margin:-2px 0 8px 60px;flex-wrap:wrap' });
      if (eq < 0) act.appendChild(h('button', { class: 'btn', id: 'bEquipSk', on: { click: e => { e.stopPropagation(); SAVE.loadout[skillSlot] = S.id; SAVE.loadout = SAVE.loadout.filter((x, i, a) => x && a.indexOf(x) === i); skillSlot = Math.min(2, SAVE.loadout.length); writeSave(); skillScreen(S.id); } } }, `放入 ${['Q', 'E', 'R'][Math.min(skillSlot, SAVE.loadout.length)]} 欄`));
      else if (SAVE.loadout.length > 1) act.appendChild(h('button', { class: 'btn dim', on: { click: e => { e.stopPropagation(); SAVE.loadout.splice(eq, 1); writeSave(); skillScreen(S.id); } } }, '卸下'));
      if (c.t < 4) act.appendChild(h('button', { class: 'btn', id: 'bSkillUp', disabled: canUp(c) ? null : '', on: { click: e => { e.stopPropagation(); if (doCardUp(c)) { toast(`${S.n} 升到 ${TIER[c.t].n}階！`, 1500); skillScreen(S.id); } } } }, `升階：${CARD_NEED[c.t]} 張＋${MAT_NEED[c.t]} 強化石`));
      if (c.t < 4) act.appendChild(h('span', { class: 'hint' }, '下一階：' + S.d(c.t + 1)));
      list.appendChild(act);
    }
  }
  P.appendChild(list);
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:12px', on: { click: lobby } }, '返回'));
  show('sSkills');
}
// ---------- 裝備 ----------
function makeGear(slot, rar) {
  const m = GRAR[rar].m * (0.85 + Math.random() * 0.3), st = {};
  if (slot === 'weapon') st.atk = Math.round(6 * m);
  else if (slot === 'helm') st.hp = Math.round(80 * m);
  else if (slot === 'armor') { st.hp = Math.round(55 * m); st.def = +(0.022 * m).toFixed(3); }
  else { st.atk = Math.round(3 * m); st.hp = Math.round(40 * m); }
  return { id: SAVE.nid++, slot, rar, name: GSLOT[slot].names[rar], st };
}
function statLines(st) { const o = []; if (st.atk) o.push('領主攻擊 +' + st.atk); if (st.hp) o.push('領主生命 +' + st.hp); if (st.def) o.push('領主減傷 +' + (st.def * 100).toFixed(1) + '%'); return o; }
const SALV = [8, 20, 50, 120, 300];
function gearCard(g, size) {
  const d = h('div', { style: 'display:flex;flex-direction:column;align-items:center' }, framedIcon(GSLOT[g.slot].ic, GRAR[g.rar].f, size || 72));
  d.appendChild(h('div', { class: 'g' + g.rar, style: 'font-weight:800;margin-top:6px;font-size:16px' }, `${GRAR[g.rar].n}・${g.name}`));
  d.appendChild(h('div', { class: 'hint' }, GSLOT[g.slot].n + '　' + statLines(g.st).join('　')));
  return d;
}
function gearScreen(sel) {
  const P = $('gearP'); P.innerHTML = '';
  P.appendChild(h('h2', null, '領主裝備'));
  P.appendChild(h('div', { class: 'hint' }, '裝備是領主力量的唯一來源（局內升級只強化士兵）。'));
  const top = h('div', { class: 'grid4', style: 'margin:12px 0' });
  for (const s in GSLOT) {
    const g = gearById(SAVE.eq[s]);
    top.appendChild(h('div', { class: 'slot ' + (g ? 'gb' + g.rar : ''), on: { click: () => g && gearScreen(g.id) } }, framedIcon(GSLOT[s].ic, g ? GRAR[g.rar].f : null, 52), h('small', { class: g ? 'g' + g.rar : '' }, g ? g.name : GSLOT[s].n + '（空）')));
  }
  P.appendChild(top);
  const hs = heroStats();
  P.appendChild(h('div', { class: 'hint', style: 'color:#d8ccb4' }, `領主：攻擊 ${Math.round(hs.atk)}　生命 ${Math.round(hs.hp)}　減傷 ${Math.round(hs.def * 100)}%`));
  if (sel) {
    const g = gearById(sel);
    if (g) {
      const eqd = SAVE.eq[g.slot] === g.id;
      const d = h('div', { class: 'bld', style: 'flex-direction:column' }, gearCard(g, 64));
      const row = h('div', { class: 'row' });
      if (!eqd) row.appendChild(h('button', { class: 'btn', on: { click: () => { SAVE.eq[g.slot] = g.id; writeSave(); gearScreen(g.id); } } }, '裝備'));
      else row.appendChild(h('span', { class: 'hint' }, '已裝備'));
      if (!eqd) row.appendChild(h('button', { class: 'btn dim', on: { click: () => { SAVE.inv.splice(SAVE.inv.indexOf(g), 1); SAVE.mat += SALV[g.rar]; writeSave(); toast(`分解獲得強化石 ${SALV[g.rar]}`, 1500); gearScreen(); } } }, `分解（+${SALV[g.rar]} 強化石）`));
      d.appendChild(row); P.appendChild(d);
    }
  }
  P.appendChild(h('h3', { style: 'margin:12px 0 8px;font-size:16px' }, `背包（${SAVE.inv.length}/40）`));
  const inv = h('div', { class: 'inv' }); const eqd = Object.values(SAVE.eq);
  for (const g of SAVE.inv.slice().sort((a, b) => b.rar - a.rar || a.slot.localeCompare(b.slot))) {
    inv.appendChild(h('div', { class: 'slot gb' + g.rar, style: g.id === sel ? 'outline:2px solid #fff' : '', on: { click: () => gearScreen(g.id) } }, framedIcon(GSLOT[g.slot].ic, GRAR[g.rar].f, 44), h('small', { class: 'g' + g.rar }, g.name + (eqd.includes(g.id) ? '（裝備中）' : ''))));
  }
  if (!SAVE.inv.length) inv.appendChild(h('div', { class: 'hint' }, '還沒有裝備，去開寶箱吧。'));
  P.appendChild(inv);
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:14px', on: { click: lobby } }, '返回'));
  show('sGear');
}
// ---------- 寶箱 ----------
function openChest(tier) {
  if (!SAVE.chests[tier]) return null;
  SAVE.chests[tier]--;
  const T = CHEST_T[tier], out = { gear: [], cards: [], mat: Math.round(T.mat * (0.85 + Math.random() * 0.3)) };
  const ng = tier === 3 && Math.random() < 0.5 ? 2 : 1;
  for (let i = 0; i < ng; i++) {
    const slot = pick(Object.keys(GSLOT)), g = makeGear(slot, rollRar(T.gear));
    if (SAVE.inv.length >= 40) { const eqd = Object.values(SAVE.eq); const low = SAVE.inv.filter(x => !eqd.includes(x.id)).sort((a, b) => a.rar - b.rar)[0]; if (low) { SAVE.inv.splice(SAVE.inv.indexOf(low), 1); SAVE.mat += SALV[low.rar]; } }
    SAVE.inv.push(g);
    const cur = gearById(SAVE.eq[slot]); g.auto = !cur || cur.rar < g.rar; if (g.auto) SAVE.eq[slot] = g.id;
    out.gear.push(g);
  }
  // 兵種卡：分成 2～3 疊
  let left = T.uc; const stacks = tier === 1 ? 2 : 3;
  for (let i = 0; i < stacks; i++) { const n = i === stacks - 1 ? left : Math.max(1, Math.round(left * rr(0.3, 0.55))); left -= n; const U = pick(NORMAL_UNITS); const ex = out.cards.find(c => c.k === 'u' && c.id === U.id); if (ex) ex.n += n; else out.cards.push({ k: 'u', id: U.id, n }); }
  // 技能卡：1～2 疊
  left = T.sc; const ss = tier === 1 ? 1 : 2;
  for (let i = 0; i < ss; i++) { const n = i === ss - 1 ? left : Math.max(1, Math.round(left * 0.5)); left -= n; const S = rollSkill(T.skr); const ex = out.cards.find(c => c.k === 's' && c.id === S.id); if (ex) ex.n += n; else out.cards.push({ k: 's', id: S.id, n }); }
  for (const c of out.cards) c.isNew = addCard(c.k, c.id, c.n);
  SAVE.mat += out.mat;
  writeSave(); return out;
}
function chestScreen() {
  const P = $('chestP'); P.innerHTML = '';
  P.appendChild(h('h2', null, '寶箱'));
  P.appendChild(h('div', { class: 'hint', style: 'margin:4px 0 12px' }, '第 1 名金色、第 2 名銀色、第 3 名米色寶箱；領主升級也送米色寶箱。寶箱內含裝備、兵種卡、技能卡與強化石。'));
  let any = false;
  for (let t = 3; t >= 1; t--) {
    const n = SAVE.chests[t]; if (!n) continue; any = true;
    P.appendChild(h('div', { class: 'bld' }, chestIcon(t, 56), h('div', { style: 'flex:1;text-align:left' }, h('div', { style: `font-weight:800;color:${CHEST_T[t].c}` }, CHEST_T[t].n + ' ×' + n), h('div', { class: 'hint' }, ['', '裝備多為普通、精良；兵種卡 12、技能卡 4', '有機會開出史詩；兵種卡 24、技能卡 8', '稀有以上機率高、可能 2 件裝備；兵種卡 45、技能卡 15'][t])),
      h('button', { class: 'btn', 'data-tier': t, on: { click: () => revealChest(t) } }, '開啟')));
  }
  if (!any) P.appendChild(h('div', { class: 'hint', style: 'margin:20px 0' }, '目前沒有寶箱，出征打進前三名吧！'));
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:12px', on: { click: lobby } }, '返回'));
  show('sChest');
}
function revealChest(t) {
  const P = $('chestP'); P.innerHTML = '';
  const box = chestIcon(t, 130); box.classList.add('shk'); box.style.margin = '20px auto';
  P.appendChild(h('h2', { style: `color:${CHEST_T[t].c}` }, CHEST_T[t].n)); P.appendChild(box);
  show('sChest');
  setTimeout(() => {
    const r = openChest(t); P.innerHTML = '';
    if (!r) return chestScreen();
    P.appendChild(h('h2', null, '開出了！'));
    for (const g of r.gear) { const c = gearCard(g, 84); c.classList.add('pop'); c.style.margin = '10px 0'; if (g.auto) c.appendChild(h('div', { class: 'hint', style: 'color:#9be08f' }, '已自動裝備（比原本的好）')); P.appendChild(c); }
    const row = h('div', { class: 'row pop', style: 'justify-content:center;flex-wrap:wrap;gap:8px;margin:10px 0' }, h('div', { class: 'cchip' }, iconEl('diamond_hud', 34), h('small', null, '強化石'), h('b', null, '+' + r.mat)));
    for (const c of r.cards) row.appendChild(cardChip(c));
    P.appendChild(row);
    if (r.cards.some(c => c.isNew && c.k === 's')) P.appendChild(h('div', { class: 'hint', style: 'color:#d39bff' }, '解鎖新技能！到「技能」放進出征欄位。'));
    if (upCount()) P.appendChild(h('div', { class: 'hint', style: 'color:#9be08f' }, '有卡片可以升階了！'));
    const btns = h('div', { class: 'row', style: 'justify-content:center;margin-top:12px;flex-wrap:wrap' });
    if (SAVE.chests[t]) btns.appendChild(h('button', { class: 'btn', id: 'bMore', on: { click: () => revealChest(t) } }, `再開一個（剩 ${SAVE.chests[t]}）`));
    btns.appendChild(h('button', { class: 'btn dim', on: { click: chestScreen } }, '返回'));
    P.appendChild(btns);
  }, 800);
}

// ================= 主迴圈 =================
let last = performance.now(), acc = 0; const PERF = { render: 0, frame: 16, step: 0 };
function frame(now) {
  requestAnimationFrame(frame);
  const el = Math.min(0.1, (now - last) / 1000); last = now;
  if (G && !G.paused && (!G.over || G.spectate)) {
    acc += el * SPEED * (G.spectate ? 3 : 1); let n = 0; const DT = 1 / 60;
    const s0 = performance.now();
    while (acc >= DT && n < 48 && !G.paused) { step(DT); acc -= DT; n++; }
    if (n) PERF.step = PERF.step * 0.95 + (performance.now() - s0) / n * 0.05;
    if (n >= 48 || G.paused) acc = 0;
  }
  const r0 = performance.now();
  try { render(el); } catch (e) { console.error(e); }
  PERF.render = PERF.render * 0.95 + (performance.now() - r0) * 0.05; PERF.frame = PERF.frame * 0.95 + el * 1000 * 0.05;
  if (G && G.player && G.player.alive) toastMoveCheck();
}
// 測試用掛勾
window.__legion = { PERF, get G() { return G; }, get SAVE() { return SAVE; }, startMatch, lobby, openChest, writeSave, loadSave, castSkill, unitScreen, skillScreen, gearScreen, chestScreen, revealChest, addCard, spawnRare, gainXp, openUpgPick, upgOptions, recruit, UI_IDX, UNITS, SKILLS, AI_PROFILES,
  step: (sec) => { const n = Math.round(sec * 60); for (let i = 0; i < n && G && !(G.over && !G.spectate) && !G.paused; i++) step(1 / 60); },
  setSpeed: s => { SPEED = s; },
  stress: () => { const P = G.player, h = P.hero; for (const id of ['shield', 'archer', 'cav', 'mage', 'knight', 'priest']) recruit(P, 36, UI_IDX[id], 3, h.x, h.y); let k = 0;
    for (const a of G.armies) { if (a === P || a.neutral || !a.alive || k > 1) continue; a.hero.x = h.x + (k ? -340 : 340); a.hero.y = h.y + 80; for (const id of k ? ['spear', 'xbow', 'vine', 'assassin'] : ['knight', 'mage', 'archer', 'cav']) recruit(a, 50, UI_IDX[id], 3, a.hero.x, a.hero.y); for (const u of a.units) { u.x = a.hero.x + rr(-110, 110); u.y = a.hero.y + rr(-110, 110); } k++; }
    for (const u of P.units) { u.x = h.x + rr(-110, 110); u.y = h.y + rr(-110, 110); } } };
loadSave(); show('sLoad');
requestAnimationFrame(frame);
loadArt(() => { lobby(); if (Q.get('start') === '1') startMatch(); });

})();
