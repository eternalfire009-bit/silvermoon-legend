'use strict';
(() => {
// ================= 銀月軍團：吞併戰場（原型） =================
// 單檔 Canvas 2D，無建置步驟。存檔 key：legion-save-v1（與銀月傳說主遊戲分開）
const ATLAS = {"hero":{"knight":{"y":0,"cw":93,"ch":90,"cols":26,"ax":46.5,"ay":89.0,"s":0.5,"n":104,"hS":169},"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170},"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"npc":{"guard":{"y":0,"cw":75,"ch":96,"cols":24,"ax":37.5,"ay":94.5,"s":0.5,"n":60,"d3":1,"nd":1,"hS":173}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_projectile_arrow_0":[1742,726,48,16]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536}};
const ART_BASE = '../assets/art-preview/';
const Q = new URLSearchParams(location.search);
const DEBUG = Q.get('debug') === '1';
const AUTO = Q.get('auto') === '1';
let SPEED = +(Q.get('speed') || (DEBUG ? 4 : 1)) || 1;
const SAVE_KEY = 'legion-save-v1';
const WR = 2100; // 世界半徑
const CAP = 260; // 單一軍團兵數上限（超過改為升級）

// ---------- 亂數（局內可用 ?seed= 重現）----------
let seed = ((+Q.get('seed')) || (Date.now() ^ (Math.random() * 1e9))) >>> 0;
function rand() { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rr = (a, b) => a + (b - a) * rand();
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rand() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot;
const fmt = n => Math.round(n).toLocaleString('en-US');

// ================= AI 設定（資料驅動）=================
// 每個欄位的意義：
//  aggression 追殺領主的意願（和打野比較時的權重）
//  chaseTime  最多追同一個領主幾秒，追不到就放棄一陣子
//  rest       吞併一個領主後休整幾秒（只打野、不追人），避免一路連吃
//  reaction   多久重新判斷一次（秒，越小越機靈）
//  sight      視野（看得到多遠的對手）
//  fleeAt     對手戰力 ÷ 自己 ≥ 這個值就逃跑
//  attackAt   自己戰力 ÷ 對手 ≥ 這個值就主動進攻（開局 PEACE 秒內不主動打其他領主）
//  campRatio  只打戰力 ≤ 自己 × 這個值的中立營地
//  chestRange 多遠以內的寶箱會去撿
//  skillUse   戰鬥中每次判斷時施放技能的機率
//  runeSmart  0 = 亂選符文，1 = 會挑能連動的
//  startTroops 開局額外兵力
//  judgeNoise 判斷對手戰力的誤差（弱 AI 常看錯）
//  circleSafety 對毒圈的警覺（越高越早進圈）
// 之後要加新的 AI 個性，直接在這裡加一組即可。
const PEACE = 90; // 開局保護期（秒）：領主之間不會交戰，大家先打野
const AI_PROFILES = {
  weak:   { label: '弱', aggression: 0.6, chaseTime: 8,  rest: 25, reaction: 1.1, sight: 420, fleeAt: 2.8, attackAt: 1.2, campRatio: 1.25, chestRange: 300, skillUse: 0.12, runeSmart: 0,   startTroops: -2, judgeNoise: 0.45, circleSafety: 0.4 },
  normal: { label: '中', aggression: 0.8, chaseTime: 12, rest: 20, reaction: 0.6, sight: 520, fleeAt: 1.9, attackAt: 1.45, campRatio: 0.9, chestRange: 500, skillUse: 0.45, runeSmart: 0.5, startTroops: 0,  judgeNoise: 0.2,  circleSafety: 0.8 },
  strong: { label: '強', aggression: 1.0, chaseTime: 14, rest: 15, reaction: 0.3, sight: 640, fleeAt: 1.45, attackAt: 1.5, campRatio: 0.7, chestRange: 700, skillUse: 0.85, runeSmart: 1,   startTroops: 3,  judgeNoise: 0.05, circleSafety: 1 },
};
const DIFFICULTY = {
  easy:   { n: '簡單', mix: ['weak', 'weak', 'weak', 'weak', 'weak', 'weak', 'normal', 'normal', 'normal'] },
  normal: { n: '普通', mix: ['weak', 'weak', 'weak', 'normal', 'normal', 'normal', 'normal', 'strong', 'strong'] },
  hard:   { n: '困難', mix: ['normal', 'normal', 'strong', 'strong', 'strong', 'strong', 'strong', 'strong', 'strong'] },
};
const AI_NAMES = ['黑鴉·莫德', '鐵壁·葛倫', '赤焰·薇拉', '霜狼·伊瓦', '毒牙·卡斯', '銀弓·艾琳', '狂戰·布魯克', '幽影·賽勒', '聖騎·羅蘭', '血斧·歐格', '月刃·希兒'];
const AI_COLORS = ['#c070ff', '#ff7a2f', '#3fe0d0', '#ff4f6d', '#a0e04a', '#8fa8ff', '#f2f2f2', '#d39a5f', '#ff9fd0'];

// ================= 兵種 =================
const T_INF = 0, T_ARC = 1, T_CAV = 2;
const TYPES = [
  { n: '步兵', c: '#d65a4a', hp: 62, atk: 7, cd: 1.0, range: 16, spd: 150, aggro: 150 },
  { n: '弓兵', c: '#5fbf5a', hp: 36, atk: 7.5, cd: 1.25, range: 135, spd: 150, aggro: 185 },
  { n: '騎兵', c: '#4f8fe6', hp: 52, atk: 8.5, cd: 0.9, range: 18, spd: 190, aggro: 165 },
];
const BEATS = [T_ARC, T_CAV, T_INF]; // 步兵>弓兵、弓兵>騎兵、騎兵>步兵
function rps(a, b) { if (a < 0 || b < 0) return 1; if (BEATS[a] === b) return 1.5; if (BEATS[b] === a) return 0.65; return 1; }

// ================= 圖像 =================
const SPR = {
  guard: { src: 'npc', key: 'guard', h: 30 }, archer: { src: 'hero', key: 'elf', h: 30 }, wolfrider: { src: 'mon', key: '8', h: 26 },
  knight: { src: 'hero', key: 'knight', h: 50 }, elf: { src: 'hero', key: 'elf', h: 50 }, mage: { src: 'hero', key: 'mage', h: 50 },
};
for (const k in ATLAS.mon) SPR['m' + k] = { src: 'mon', key: k, h: [23, 25, 43, 58].includes(+k) ? 40 : 28 };
const SOLDIER_SPR = ['guard', 'archer', 'wolfrider'];
const MON_POOL = { 0: [['m49', 'm54'], ['m31', 'm16'], ['m17', 'm57', 'm41']], 1: [['m9'], ['m42'], ['m58']], 2: [['m8', 'm27'], ['m23', 'm22'], ['m61']] };
const MON_NAMES = { m8: '狼人', m9: '沼澤史萊姆', m16: '雪怪', m17: '冰晶魔像', m23: '霜鬃獸', m22: '石像鬼', m25: '炎龍', m27: '洞窟蜘蛛', m31: '活鎧甲', m41: '黑暗騎士', m42: '水蛇', m43: '赤龍', m49: '蜥蜴人', m54: '骷髏兵', m57: '寒冰巨像', m58: '藍龍', m61: '暗影石像鬼' };

// ================= 符文（每局重置，同符文最多 3 級）=================
const RAR = [{ n: '普通', w: 60 }, { n: '稀有', w: 30 }, { n: '史詩', w: 10 }];
const L3 = (a, l) => a[clamp(l, 0, 3)];
const RUNES = [
  { id: 'burn', n: '燃燒箭矢', ic: 'sk8', r: 0, tag: T_ARC, d: l => `弓兵的箭會點燃敵人，3 秒內每秒造成 ${Math.round(L3([0, 35, 50, 65], l))}% 攻擊力`, ap: (m, l) => { m.burn = L3([0, .35, .5, .65], l); } },
  { id: 'spread', n: '野火蔓延', ic: 'sk17', r: 1, syn: 'burn', d: l => `燃燒中的敵人死亡時，火焰擴散到附近 ${l + 1} 個敵人`, ap: (m, l) => { m.spread = l + 1; } },
  { id: 'focus', n: '致命專注', ic: 'sk27', r: 0, d: l => `全軍暴擊率 +${L3([0, 8, 14, 20], l)}%（暴擊 2 倍傷害）`, ap: (m, l) => { m.crit += L3([0, .08, .14, .2], l); } },
  { id: 'boom', n: '爆裂暴擊', ic: 'sk26', r: 1, syn: 'focus', d: l => `暴擊時引發爆炸，對周圍敵人造成 ${L3([0, 40, 60, 80], l)}% 傷害`, ap: (m, l) => { m.boom = L3([0, .4, .6, .8], l); } },
  { id: 'wall', n: '盾牆', ic: 'sk24', r: 0, tag: T_INF, d: l => `步兵受到的傷害 -${L3([0, 20, 30, 40], l)}%`, ap: (m, l) => { m.wall = L3([0, .2, .3, .4], l); } },
  { id: 'thorn', n: '反擊之刺', ic: 'sk23', r: 1, tag: T_INF, syn: 'wall', d: l => `步兵被近戰攻擊時，反彈 ${L3([0, 25, 40, 55], l)}% 傷害`, ap: (m, l) => { m.thorn = L3([0, .25, .4, .55], l); } },
  { id: 'charge', n: '騎兵衝鋒', ic: 'sk4', r: 0, tag: T_CAV, d: l => `騎兵每換一個目標，第一擊造成 ${L3([0, 2.5, 3, 3.5], l)} 倍傷害`, ap: (m, l) => { m.charge = L3([0, 2.5, 3, 3.5], l); } },
  { id: 'trample', n: '鐵蹄踐踏', ic: 'sk0', r: 1, tag: T_CAV, syn: 'charge', d: l => `騎兵攻擊會濺射周圍敵人 ${L3([0, 30, 45, 60], l)}%`, ap: (m, l) => { m.trample = L3([0, .3, .45, .6], l); } },
  { id: 'banner', n: '戰旗鼓舞', ic: 'sk9', r: 0, d: l => `全軍攻擊力 +${L3([0, 10, 18, 26], l)}%`, ap: (m, l) => { m.atk *= 1 + L3([0, .1, .18, .26], l); } },
  { id: 'leech', n: '鮮血契約', ic: 'sk35', r: 1, d: l => `全軍造成傷害的 ${L3([0, 8, 12, 16], l)}% 轉為自己的生命`, ap: (m, l) => { m.leech = L3([0, .08, .12, .16], l); } },
  { id: 'persuade', n: '勸降', ic: 'sk36', r: 1, d: l => `擊敗中立營地時，招募數量 +${L3([0, 30, 55, 80], l)}%`, ap: (m, l) => { m.persuade = L3([0, .3, .55, .8], l); } },
  { id: 'absorb', n: '收編', ic: 'sk1', r: 2, syn: 'persuade', d: l => `吞併敵方領主時，降兵回滿血、升 ${L3([0, 1, 1, 2], l)} 級，並額外多 ${L3([0, 10, 20, 30], l)}% 兵`, ap: (m, l) => { m.absorb = L3([0, .1, .2, .3], l); m.absorbLv = L3([0, 1, 1, 2], l); } },
  { id: 'swift', n: '疾行', ic: 'sk7', r: 0, d: l => `全軍移動速度 +${L3([0, 12, 20, 28], l)}%`, ap: (m, l) => { m.spd *= 1 + L3([0, .12, .2, .28], l); } },
  { id: 'volley', n: '連射', ic: 'sk6', r: 0, tag: T_ARC, syn: 'burn', d: l => `弓兵攻擊速度 +${L3([0, 25, 40, 55], l)}%`, ap: (m, l) => { m.volley = 1 / (1 + L3([0, .25, .4, .55], l)); } },
  { id: 'revenge', n: '復仇之魂', ic: 'sk29', r: 2, syn: 'boom', d: l => `我方士兵陣亡時，${L3([0, 25, 35, 45], l)}% 機率爆炸傷害周圍敵人`, ap: (m, l) => { m.revenge = L3([0, .25, .35, .45], l); } },
  { id: 'frost', n: '寒霜之觸', ic: 'sk42', r: 1, d: l => `攻擊有 ${L3([0, 8, 12, 16], l)}% 機率冰凍目標 1.2 秒`, ap: (m, l) => { m.frost = L3([0, .08, .12, .16], l); } },
  { id: 'fury', n: '英雄之怒', ic: 'sk40', r: 2, d: l => `領主技能冷卻 -${L3([0, 25, 40, 55], l)}%，領主攻擊 +30%`, ap: (m, l) => { m.skillCd = 1 - L3([0, .25, .4, .55], l); m.heroAtk = 1.3; } },
];
const RUNE = {}; for (const r of RUNES) RUNE[r.id] = r;
function baseMods() { return { atk: 1, spd: 1, crit: 0.05, burn: 0, spread: 0, boom: 0, wall: 0, thorn: 0, charge: 0, trample: 0, leech: 0, persuade: 0, absorb: 0, absorbLv: 0, volley: 1, revenge: 0, frost: 0, skillCd: 1, heroAtk: 1 }; }

// ================= 毒圈階段 =================
const PHASES = [
  { wait: 90, shrink: 45, r: 0.64, dps: 0.03 },
  { wait: 60, shrink: 38, r: 0.40, dps: 0.05 },
  { wait: 50, shrink: 32, r: 0.22, dps: 0.08 },
  { wait: 38, shrink: 28, r: 0.09, dps: 0.12 },
  { wait: 28, shrink: 24, r: 0.0, dps: 0.18 },
];

// ================= 局外：裝備與基地 =================
const GRAR = [{ n: '普通', m: 1, f: 'frame_white' }, { n: '精良', m: 2, f: 'frame_green' }, { n: '稀有', m: 3, f: 'frame_blue' }, { n: '史詩', m: 5, f: 'frame_purple' }, { n: '傳說', m: 8, f: 'frame_gold' }];
const GSLOT = {
  weapon: { n: '武器', ic: 'sk40', names: ['鐵劍', '精鋼長劍', '符文劍', '黑曜戰斧', '屠龍刃'] },
  armor: { n: '防具', ic: 'sk35', names: ['皮甲', '鎖子甲', '騎士板甲', '秘銀鎧', '龍鱗鎧'] },
  acc: { n: '飾品', ic: 'sk38', names: ['銅戒', '軍徽', '狼牙項鍊', '月光護符', '王者印璽'] },
};
const CHEST_T = [null,
  { n: '木製寶箱', w: [60, 30, 9, 1, 0], c: '#b08a5a' },
  { n: '白銀寶箱', w: [25, 40, 27, 7, 1], c: '#cfd8e3' },
  { n: '黃金寶箱', w: [5, 25, 40, 25, 5], c: '#ffc24a' },
  { n: '王者寶箱', w: [0, 10, 35, 40, 15], c: '#ff8a3a' },
];
const BASE_B = [
  { id: 'barracks', n: '兵營', ic: 'sign', max: 5, cost: l => Math.round(80 * Math.pow(l + 1, 1.6)), d: l => `開局兵力 +${3 * l}` },
  { id: 'training', n: '訓練場', ic: 'icon_craft', max: 3, cost: l => [150, 350, 700][l] || 0, d: l => ['尚未解鎖', '開局帶弓兵', '開局帶弓兵＋騎兵', '開局士兵升為 2 級'][l] },
  { id: 'altar', n: '符文祭壇', ic: 'tele', max: 3, cost: l => [200, 450, 900][l] || 0, d: l => ['尚未解鎖', '開局先選 1 個符文', '＋稀有、史詩符文更常出現', '＋寶箱改為四選一'][l] },
];
const expNeed = l => 100 + 60 * (l - 1);

// ================= 美術載入（失敗時改用簡單圖形）=================
const IMG = {}, IMG_OK = {};
let artPending = 0, artTotal = 0;
const ART_FILES = { hero: 'b5-heroes.webp', npc: 'b5-npc.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp' };
function loadArt(done) {
  const names = Object.keys(ART_FILES); artPending = artTotal = names.length;
  const fin = () => { artPending--; const el = document.getElementById('loadBar'); if (el) el.style.width = ((artTotal - artPending) / artTotal * 100) + '%'; if (artPending === 0) done(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; if (n === 'tile') buildGround(); fin(); };
    im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = new URL(ART_BASE + ART_FILES[n] + '?v=24', document.baseURI).href;
  }
  setTimeout(() => { if (artPending > 0) { artPending = 0; done(); } }, 15000); // 網路太慢時不卡住
}
function srcOf(sp) { const sm = ATLAS[sp.src][sp.key]; if (!sm) return [null, null]; const n = sp.src === 'mon' ? 'm' + (sm.g + 1) : sp.src; return IMG_OK[n] ? [IMG[n], sm] : [null, sm]; }

// 每種角色依顯示大小預先縮圖成小畫布（走路 8 格＋攻擊 6 格，右向與鏡像），之後每隻兵只要一次 drawImage
const SCACHE = new Map();
const AACT = { walk: [16, 8], attack: [48, 6] };
function sprCache(name, px) {
  const q = Math.max(12, Math.round(px / 6) * 6);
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
function drawSpr(ctx, name, x, y, h, act, f, left, flash, zpx) {
  const c = sprCache(name, h * zpx); if (!c) return false;
  const s = h / c.q, col = act === 'attack' ? 8 + f : f, sy = left ? c.fh : 0, ax = left ? c.fw - c.ax : c.ax;
  const dx = x - ax * s, dy = y - c.ay * s, dw = c.fw * s, dh = c.fh * s;
  ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh);
  if (flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, flash * 6); ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  return true;
}
function drawUI(ctx, key, x, y, w, h, al) {
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  if (al !== undefined) ctx.globalAlpha = al;
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h / 2, w, h);
  if (al !== undefined) ctx.globalAlpha = 1;
  return true;
}
// 地面：草地＋泥土拼成 512 方塊做 pattern，再壓暗成暗黑奇幻色調
let GROUND = null, DECAL = null;
function buildGround() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  const T = ATLAS.tile, grassY = T['2'];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const v = (x * 7 + y * 3 + ((x * y) % 3)) % 4;
    g.save(); g.translate(x * 128 + 64, y * 128 + 64); g.rotate(((x + y * 2) % 4) * Math.PI / 2);
    g.drawImage(IMG.tile, v * 128, grassY, 128, 128, -64, -64, 128, 128); g.restore();
  }
  g.fillStyle = 'rgba(14,18,12,0.38)'; g.fillRect(0, 0, 512, 512);
  GROUND = cv;
}
function buildDecal() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(40,26,14,0.55)'); gr.addColorStop(1, 'rgba(40,26,14,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); DECAL = cv;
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

// ================= 存檔 =================
function defSave() { return { v: 1, lvl: 1, exp: 0, gold: 0, chests: { 1: 1, 2: 0, 3: 0, 4: 0 }, inv: [], eq: { weapon: null, armor: null, acc: null }, base: { barracks: 0, training: 0, altar: 0 }, diff: 'normal', stats: { matches: 0, wins: 0, best: 0, kills: 0 }, nid: 1 }; }
let SAVE = defSave();
function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.v === 1) { const d = defSave(); SAVE = Object.assign(d, s); SAVE.chests = Object.assign(d.chests, s.chests || {}); SAVE.base = Object.assign(d.base, s.base || {}); SAVE.eq = Object.assign(d.eq, s.eq || {}); SAVE.stats = Object.assign(d.stats, s.stats || {}); } } catch (e) { SAVE = defSave(); }
}
function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { } }
function gearById(id) { return SAVE.inv.find(g => g.id === id) || null; }
function metaBonus() {
  const b = { heroAtk: 0, heroHp: 0, unitAtk: 0, unitHp: 0, troops: 0, runeLuck: 0 };
  const lv = Math.min(30, SAVE.lvl) - 1; b.unitAtk += lv * 0.01; b.unitHp += lv * 0.01;
  for (const s of ['weapon', 'armor', 'acc']) { const g = gearById(SAVE.eq[s]); if (g) for (const k in g.st) b[k] += g.st[k]; }
  return b;
}

// ================= 戰場模擬 =================
let G = null;
const dist = (a, b) => hyp(a.x - b.x, a.y - b.y);
function hostile(a, b) { return a !== b && !(a.neutral && b.neutral) && (a.neutral || b.neutral || G.t >= PEACE); }

function makeArmy(o) {
  const a = { id: G.armies.length, name: o.name, color: o.color, isPlayer: !!o.isPlayer, neutral: !!o.neutral, profKey: o.prof || null, prof: o.prof ? AI_PROFILES[o.prof] : null,
    units: [], hero: null, runes: {}, mods: baseMods(), kills: 0, absorbed: 0, recruited: 0, alive: true, place: 0, dmgFrom: {}, lastCombat: -99, engageCount: 0,
    skillCd: [0, 0], buff: 0, think: rand() * 0.5, goal: null, mode: '', home: o.home || null, power: 0, maxPower: 0, bonus: o.bonus || {}, fx: 0, fy: 0, nvx: 0, nvy: 1, tick: rand() * 0.5,
    lvl: o.lvl || 1, origCount: 0, elite: !!o.elite, ctype: o.ctype, spr: o.spr, deathT: 0, popT: 0 };
  G.armies.push(a); return a;
}
function lvlMul(l) { return [1 + 0.35 * (l - 1), 1 + 0.3 * (l - 1)]; }
function makeUnit(a, type, lvl, spr, x, y) {
  const T = TYPES[type], b = a.bonus, [hm, am] = lvlMul(lvl);
  const hp = T.hp * hm * (1 + (b.unitHp || 0));
  const u = { army: a, type, lvl, spr, x, y, vx: 0, vy: 0, hp, maxHp: hp, atk: T.atk * am * (1 + (b.unitAtk || 0)), cd: rand() * T.cd, range: T.range, spd: T.spd,
    tgt: null, search: rand() * 0.3, burn: 0, burnDps: 0, burnSrc: null, frz: 0, flash: 0, atkA: 0, anim: rand() * 10, left: rand() < 0.5, hero: false, dead: false, newTgt: true, glow: 0, r: 6, si: 0, h: SPR[spr] ? SPR[spr].h : 28 };
  a.units.push(u); G.units.push(u); return u;
}
function setLevel(u, l) { const T = TYPES[u.type], b = u.army.bonus, [hm, am] = lvlMul(l); const f = u.hp / u.maxHp; u.lvl = l; u.maxHp = T.hp * hm * (1 + (b.unitHp || 0)); u.hp = u.maxHp * f; u.atk = T.atk * am * (1 + (b.unitAtk || 0)); }
function makeHero(a, spr, x, y, st) {
  const u = { army: a, type: -1, lvl: 1, spr, x, y, vx: 0, vy: 0, hp: st.hp, maxHp: st.hp, atk: st.atk, cd: 0, range: 32, spd: 135, tgt: null, search: 0, burn: 0, burnDps: 0, burnSrc: null, frz: 0, flash: 0, atkA: 0, anim: 0, left: false, hero: true, dead: false, newTgt: true, glow: 0, r: 11, si: 0, h: 50 };
  a.hero = u; G.units.push(u); return u;
}
function upow(u) { if (u.hero) return 0; return (u.maxHp * u.atk / TYPES[u.type].cd) / 42 * (0.5 + 0.5 * u.hp / u.maxHp); }
function calcPower(a) { let p = 0; for (const u of a.units) p += upow(u); if (a.hero && !a.hero.dead) p += 40 * (0.4 + 0.6 * a.hero.hp / a.hero.maxHp); return p; }

// ---------- 空間格網（快速找最近敵人）----------
const CELL = 64; let GN = 0, gHead = null, gNext = null;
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
function campR(c) { return 12 * Math.sqrt(c.origCount) + 30; }
// 中立營地只在有人靠近營地或被攻擊時才反擊；軍團也只在領主靠近營地時才去打它（路過不會誤觸）
function nearestEnemy(u, r) {
  const A = u.army; let best = null, bd = r * r; const home = A.neutral ? A.home : null;
  const hot = G.t - A.lastCombat < 2, engaged = A.neutral && hot, cr = A.neutral ? campR(A) + 45 : 0, H = A.hero;
  query(u.x, u.y, r, e => {
    if (!hostile(A, e.army)) return;
    if (home && !engaged && hyp(e.x - home.x, e.y - home.y) > cr) return;
    if (!home && e.army.neutral && H && !(e.tgt && e.tgt.army === A) && hyp(H.x - e.army.home.x, H.y - e.army.home.y) > campR(e.army) + 130) return;
    if (!home && !e.army.neutral && !hot && !(e.tgt && e.tgt.army === A) && (dxq(e, u) > r * 0.55)) return; // 對其他軍團：要貼近（或已在交戰）才開打
    const dx = e.x - u.x, dy = e.y - u.y, d2 = (dx * dx + dy * dy) * (e.hero ? 2.5 : 1);
    if (d2 < bd) { if (home && hyp(e.x - home.x, e.y - home.y) > 250) return; bd = d2; best = e; }
  });
  return best;
}
function enemiesNear(A, x, y, r) { const out = []; query(x, y, r, e => { if (hostile(A, e.army) && hyp(e.x - x, e.y - y) <= r) out.push(e); }); return out; }

// ---------- 開局 ----------
function newMatch(diffKey, opts = {}) {
  if (Q.get('seed')) seed = (+Q.get('seed')) >>> 0;
  G = { t: 0, armies: [], units: [], camps: [], chests: [], proj: [], fx: [], texts: [], parts: [], feed: [], decals: [], over: false, paused: false, spectate: false, shake: 0, banner: null, aliveN: 0, diff: diffKey, pickQueue: 0, totalN: 10, endT: 0, stepN: 0 };
  const C = { cx: 0, cy: 0, r: WR, sx: 0, sy: 0, sr: WR, ncx: 0, ncy: 0, nr: WR * PHASES[0].r, phase: 0, state: 'wait', timer: PHASES[0].wait, dmgT: 0 };
  { const ang = rand() * 6.283, d = rand() * (WR - C.nr) * 0.6; C.ncx = Math.cos(ang) * d; C.ncy = Math.sin(ang) * d; }
  G.circle = C;
  const mb = metaBonus(), B = SAVE.base;
  // 出生點：10 個領主平均分布在外圈
  const spawns = []; const a0 = rand() * 6.283;
  for (let i = 0; i < 10; i++) { const a = a0 + i * 6.283 / 10 + rr(-0.12, 0.12), d = WR * rr(0.76, 0.84); spawns.push({ x: Math.cos(a) * d, y: Math.sin(a) * d }); }
  // 玩家
  const pa = makeArmy({ name: '你', color: '#ffd34d', isPlayer: true, prof: AUTO ? 'strong' : null, bonus: { unitAtk: mb.unitAtk, unitHp: mb.unitHp } });
  makeHero(pa, 'knight', spawns[0].x, spawns[0].y, { hp: 700 * (1 + mb.heroHp), atk: 26 * (1 + mb.heroAtk) });
  const troops = 10 + 3 * B.barracks + Math.round(mb.troops), slv = B.training >= 3 ? 2 : 1;
  for (let i = 0; i < troops; i++) {
    let t = T_INF; if (B.training >= 1 && i % 10 >= 6) t = T_ARC; if (B.training >= 2 && i % 10 >= 8) t = T_CAV;
    makeUnit(pa, t, slv, SOLDIER_SPR[t], spawns[0].x + rr(-40, 40), spawns[0].y + rr(-40, 40));
  }
  pa.runeLuck = mb.runeLuck; G.player = pa;
  // AI 領主
  const mix = (DIFFICULTY[diffKey] || DIFFICULTY.normal).mix.slice(); const names = AI_NAMES.slice().sort(() => rand() - 0.5);
  for (let i = 0; i < 9; i++) {
    const pk = mix[i], P = AI_PROFILES[pk], sp = spawns[i + 1];
    const a = makeArmy({ name: names[i], color: AI_COLORS[i], prof: pk, bonus: pk === 'strong' ? { unitAtk: Math.min(0.12, mb.unitAtk * 0.6), unitHp: Math.min(0.12, mb.unitHp * 0.6) } : {} });
    makeHero(a, pick(['knight', 'elf', 'mage']), sp.x, sp.y, { hp: 700, atk: 26 });
    const n = Math.max(6, 10 + P.startTroops + ri(-1, 2));
    for (let j = 0; j < n; j++) { const t = rand() < 0.62 ? T_INF : rand() < 0.55 ? T_ARC : T_CAV; makeUnit(a, t, 1, SOLDIER_SPR[t], sp.x + rr(-40, 40), sp.y + rr(-40, 40)); }
    a.runeLuck = 0;
  }
  G.aliveN = 10;
  // 中立營地：越靠中央等級越高
  const camps = []; let tries = 0;
  while (camps.length < 46 && tries++ < 4000) {
    const ang = rand() * 6.283, d = Math.sqrt(rand()) * (WR - 120); const x = Math.cos(ang) * d, y = Math.sin(ang) * d;
    if (camps.some(c => hyp(c.x - x, c.y - y) < 230)) continue;
    if (spawns.some(s => hyp(s.x - x, s.y - y) < 300)) continue;
    camps.push({ x, y, d });
  }
  // 出生點附近保證有兩個弱營地
  for (const s of spawns) for (let k = 0; k < 2; k++) { const ang = rand() * 6.283; camps.push({ x: s.x + Math.cos(ang) * rr(330, 430), y: s.y + Math.sin(ang) * rr(330, 430), d: WR, easy: true }); }
  for (const c of camps) {
    let lvl = c.easy ? 1 : clamp(1 + Math.floor((1 - c.d / WR) * 5.2 + rand() * 1.3), 1, 6);
    const type = ri(0, 2), tier = lvl <= 2 ? 0 : lvl <= 4 ? 1 : 2, spr = pick(MON_POOL[type][tier]);
    spawnCamp(c.x, c.y, type, lvl, spr, c.easy ? ri(4, 6) : 5 + lvl + ri(0, 4), false);
  }
  for (let k = 0; k < 3; k++) { const ang = k * 2.09 + rand(), d = rr(80, WR * 0.22); spawnCamp(Math.cos(ang) * d, Math.sin(ang) * d, T_ARC, 9, pick(['m25', 'm43']), 6, true); }
  // 寶箱
  for (let i = 0; i < 26; i++) { const ang = rand() * 6.283, d = Math.sqrt(rand()) * (WR - 150); G.chests.push({ x: Math.cos(ang) * d, y: Math.sin(ang) * d, gold: false, t: rand() * 6 }); }
  // 地面裝飾
  for (let i = 0; i < 260; i++) { const ang = rand() * 6.283, d = Math.sqrt(rand()) * WR; G.decals.push({ x: Math.cos(ang) * d, y: Math.sin(ang) * d, k: rand() < 0.45 ? 'rock' : 'dirt', s: rr(0.5, 1.4) }); }
  for (const a of G.armies) a.power = a.maxPower = calcPower(a);
  if (B.altar >= 1) G.pickQueue = 1; // 符文祭壇：開局先選一個
  return G;
}
function spawnCamp(x, y, type, lvl, spr, n, elite) {
  const c = makeArmy({ name: (elite ? '精英 ' : '') + (MON_NAMES[spr] || '怪物'), color: '#888', neutral: true, home: { x, y }, lvl, ctype: type, spr, elite });
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 12 * Math.sqrt(i) + 6; makeUnit(c, type, lvl, spr, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8); }
  c.origCount = n; G.camps.push(c); return c;
}

// ---------- 傷害 ----------
function txt(x, y, s, col, size, life, vy) { if (G.texts.length > 70) G.texts.shift(); G.texts.push({ x, y, s, c: col, size: size || 14, t: 0, life: life || 0.9, vy: vy === undefined ? -40 : vy }); }
const mr = (a, b) => a + (b - a) * Math.random();
function burst(x, y, col, n, sp) { for (let i = 0; i < n; i++) { if (G.parts.length > 420) G.parts.shift(); const a = Math.random() * 6.283, v = mr(0.3, 1) * (sp || 120); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, t: 0, life: mr(0.3, 0.7), c: col, s: mr(1.5, 3.5) }); } }
function addFx(k, x, y, size, dur, delay) { G.fx.push({ k, x, y, size, dur, t: -(delay || 0) }); }
function involvesPlayer(a, b) { return (a && a.isPlayer) || (b && b.isPlayer); }

function hit(src, tgt, mult, ranged) {
  if (tgt.dead) return;
  const A = src.army, m = A.mods;
  let d = src.atk * mult * m.atk * (src.hero ? m.heroAtk : 1) * rr(0.85, 1.15);
  if (A.buff > 0) d *= 1.4;
  d *= rps(src.type, tgt.type);
  const crit = rand() < m.crit; if (crit) d *= 2;
  let charged = false;
  if (src.type === T_CAV && m.charge && src.newTgt) { d *= m.charge; charged = true; }
  src.newTgt = false;
  const dealt = applyDamage(tgt, d, A, crit || charged, charged ? '衝鋒' : '');
  if (m.leech && !src.dead) src.hp = Math.min(src.maxHp, src.hp + dealt * m.leech);
  if (src.type === T_ARC && m.burn && !tgt.dead) { tgt.burn = 3; tgt.burnDps = src.atk * m.atk * m.burn; tgt.burnSrc = A; }
  if (m.frost && !tgt.dead && rand() < m.frost) { tgt.frz = 1.2; }
  if (crit && m.boom) { aoe(tgt.x, tgt.y, 55, d * m.boom, A, 0, tgt); addFx('crit_flash', tgt.x, tgt.y - 10, 60, 0.3); }
  if (src.type === T_CAV && m.trample) aoe(tgt.x, tgt.y, 40, d * m.trample, A, 0, tgt);
  const TM = tgt.army.mods;
  if (!ranged && tgt.type === T_INF && TM.thorn && !src.dead) applyDamage(src, d * TM.thorn, tgt.army, false, '');
}
function applyDamage(tgt, d, srcArmy, big, label) {
  if (tgt.dead) return 0;
  const TA = tgt.army, tm = TA.mods;
  if (tgt.type === T_INF && tm.wall) d *= 1 - tm.wall;
  if (tgt.hero) { if (TA.units.length >= 6) d *= 0.3; else if (TA.units.length >= 2) d *= 0.55; }
  tgt.hp -= d; tgt.flash = 0.12;
  if (srcArmy) {
    if (G.t - TA.lastCombat > 4) TA.engageCount = TA.units.length + 1;
    if (G.t - srcArmy.lastCombat > 4) srcArmy.engageCount = srcArmy.units.length + 1;
    TA.dmgFrom[srcArmy.id] = (TA.dmgFrom[srcArmy.id] || 0) + d; TA.lastCombat = G.t; srcArmy.lastCombat = G.t;
  }
  if (d >= 1 && involvesPlayer(TA, srcArmy) && camOn(tgt)) {
    const busy = G.texts.length > 28;
    if ((big || tgt.hero || label) && !(busy && Math.random() < 0.7)) txt(tgt.x + mr(-6, 6), tgt.y - tgt.h, (label ? label + ' ' : '') + Math.round(d), big ? '#ffb347' : TA.isPlayer ? '#ff6a6a' : '#fff', big ? 20 : 15, 0.8);
    else if (!busy && Math.random() < 0.22) txt(tgt.x + mr(-8, 8), tgt.y - tgt.h, Math.round(d), TA.isPlayer ? '#ff8a8a' : '#f2ead8', 12, 0.6);
  }
  if (tgt.hp <= 0) killUnit(tgt, srcArmy);
  return d;
}
function aoe(x, y, r, d, A, pct, excl) {
  for (const e of enemiesNear(A, x, y, r)) if (e !== excl) applyDamage(e, d + (pct ? e.maxHp * pct : 0), A, false, '');
}
function killUnit(u, killer) {
  if (u.dead) return; u.dead = true;
  const A = u.army;
  if (!u.hero) { const i = A.units.indexOf(u); if (i >= 0) A.units.splice(i, 1); }
  burst(u.x, u.y - 10, u.hero ? '#ffd34d' : '#7a1a14', u.hero ? 30 : 6, u.hero ? 200 : 90);
  if (killer && !killer.neutral) killer.kills++;
  if (u.burn > 0 && u.burnSrc && u.burnSrc.mods.spread) {
    const BS = u.burnSrc; let n = BS.mods.spread;
    for (const e of enemiesNear(BS, u.x, u.y, 80)) { if (n-- <= 0) break; if (e.burn <= 0) { e.burn = 3; e.burnDps = Math.max(u.burnDps, 3); e.burnSrc = BS; burst(e.x, e.y - 10, '#ff8a2a', 4, 60); } }
  }
  if (!u.hero && A.mods.revenge && rand() < A.mods.revenge) { aoe(u.x, u.y, 55, 20 + u.maxHp * 0.5, A, 0, null); addFx('hit_spark', u.x, u.y - 8, 70, 0.3); burst(u.x, u.y, '#b06bff', 10, 140); }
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
  const w = topDamager(c, 0); if (!w) return;
  const n = Math.round(c.origCount * (1 + w.mods.persuade));
  const added = recruit(w, n, c.ctype, c.lvl, c.spr, c.home.x, c.home.y);
  w.recruited += n;
  if (w.isPlayer) { txt(w.hero.x, w.hero.y - 70, '+' + n, '#ffd34d', 40, 1.6, -30); G.shake = Math.max(G.shake, 4); w.popT = 1; addFx('levelup', c.home.x, c.home.y, 120, 0.7); }
  else if (camOn(c.home)) txt(c.home.x, c.home.y - 50, '+' + n, w.color, 22, 1.2);
  burst(c.home.x, c.home.y, '#ffd34d', 26, 180);
  if (c.elite || rand() < 0.35) G.chests.push({ x: c.home.x + rr(-20, 20), y: c.home.y + rr(-20, 20), gold: c.elite, t: 0 });
  return added;
}
function recruit(w, n, type, lvl, spr, x, y) {
  let made = 0;
  for (let i = 0; i < n; i++) {
    if (w.units.length >= CAP) { const u = w.units[ri(0, w.units.length - 1)]; if (u && u.lvl < 12) setLevel(u, u.lvl + 1); continue; }
    const u = makeUnit(w, type, lvl, spr, x + rr(-30, 30), y + rr(-30, 30)); u.glow = 1; made++;
  }
  return made;
}
function eliminate(A, killer, why) {
  if (!A.alive) return; A.alive = false; A.deathT = G.t;
  (G.log || (G.log = [])).push(`${G.t | 0}s ${A.name}(${A.profKey || 'P'}) ${why} by ${killer ? killer.name : '-'} units ${A.units.length} mode ${A.mode} pow ${A.power | 0} vs ${killer ? killer.power | 0 : 0}`);
  if (A.hero) { A.hero.dead = true; A.hero.hp = 0; }
  A.place = G.aliveN; G.aliveN--;
  const w = (killer && !killer.neutral && killer.alive && killer.hero && !killer.hero.dead) ? killer : topDamager(A, 700);
  const left = A.units.slice(); A.units = [];
  let n = 0;
  if (w) {
    const M = w.mods;
    for (const u of left) {
      if (u.dead) continue;
      if (w.units.length >= CAP) { u.dead = true; const v = w.units[ri(0, w.units.length - 1)]; if (v && v.lvl < 12) setLevel(v, v.lvl + 1); continue; }
      u.army = w; u.tgt = null; u.glow = 1.2; u.burn = 0; w.units.push(u); n++;
      if (M.absorbLv) { setLevel(u, u.lvl + M.absorbLv); u.hp = u.maxHp; }
      if (w.isPlayer && G.parts.length < 400) G.parts.push({ x: u.x, y: u.y - 12, vx: 0, vy: 0, t: 0, life: 0.7, c: '#ffd34d', s: 3, to: w.hero });
    }
    if (M.absorb && left.length) { const extra = Math.round(left.length * M.absorb), s = left[0]; recruit(w, extra, s.type, s.lvl, s.spr, w.hero.x, w.hero.y); n += extra; }
    w.absorbed += n; w.heroKills = (w.heroKills || 0) + 1; if (w.prof) w.restUntil = G.t + w.prof.rest;
    if (w.isPlayer) { G.banner = { s: `吞併 ${A.name}！ +${n}`, t: 0, c: '#ffd34d' }; G.shake = Math.max(G.shake, 9); w.popT = 1.2; addFx('judgment', A.hero.x, A.hero.y, 150, 0.7); }
    else if (A.isPlayer) G.banner = { s: `你被 ${w.name} 吞併了`, t: 0, c: '#ff6a6a' };
    txt(w.hero.x, w.hero.y - 75, '+' + n, w.isPlayer ? '#ffd34d' : w.color, w.isPlayer ? 44 : 26, 1.8, -26);
  } else {
    for (const u of left) { u.dead = true; burst(u.x, u.y - 8, '#5a3a6a', 3, 60); }
    if (A.isPlayer) G.banner = { s: why === '毒圈' ? '你被毒圈吞噬了' : '你的領主倒下了', t: 0, c: '#ff6a6a' };
  }
  G.feed.unshift({ s: w ? `${w.name} 吞併了 ${A.name}（+${n}）` : `${A.name} ${why === '毒圈' ? '死於毒圈' : '倒下了'}`, t: G.t, me: A.isPlayer || (w && w.isPlayer) });
  if (G.feed.length > 5) G.feed.pop();
  if (A.isPlayer) onPlayerOut();
  if (G.aliveN <= 1) { const win = G.armies.find(a => !a.neutral && a.alive); if (win) win.place = 1; endMatch(); }
}

// ---------- 技能 ----------
const SKILLS = [{ n: '戰吼', ic: 'sk34', cd: 24 }, { n: '流星', ic: 'sk33', cd: 22 }];
function castSkill(A, i) {
  if (!A.alive || A.skillCd[i] > 0 || G.over) return false;
  const h = A.hero;
  if (i === 0) {
    A.buff = 6; A.skillCd[0] = SKILLS[0].cd * A.mods.skillCd;
    for (const u of A.units) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.2);
    addFx('holy_ward', h.x, h.y - 20, 130, 0.8);
    if (camOn(h)) txt(h.x, h.y - 80, '戰吼！攻擊 +40%', '#ffe08a', 20, 1.2);
    return true;
  }
  const es = enemiesNear(A, h.x, h.y, 340); if (!es.length) { if (A.isPlayer) toast('附近沒有敵人', 1200); return false; }
  let best = es[0], bc = -1; const smp = es.length > 24 ? es.filter((_, k) => k % Math.ceil(es.length / 24) === 0) : es;
  for (const e of smp) { let c = 0; for (const f of es) if (Math.abs(f.x - e.x) < 90 && Math.abs(f.y - e.y) < 90) c++; if (c > bc) { bc = c; best = e; } }
  A.skillCd[1] = SKILLS[1].cd * A.mods.skillCd;
  const x = best.x, y = best.y;
  addFx('meteor', x, y - 40, 190, 0.55);
  G.fx.push({ k: 'boom', x, y, A, t: -0.45, dur: 0.01, size: 0 });
  return true;
}

// ---------- 每步更新 ----------
function step(dt) {
  if (!G || G.paused) return;
  if (G.over && !G.spectate) return;
  G.t += dt; G.stepN++;
  gridBuild();
  updCircle(dt);
  for (const a of G.armies) if (a.alive) updArmy(a, dt);
  const U = G.units;
  for (let i = 0; i < G.gridLen; i++) { const u = U[i]; if (!u.dead) updUnit(u, dt); }
  updProj(dt);
  for (let i = G.fx.length - 1; i >= 0; i--) { const f = G.fx[i]; f.t += dt; if (f.k === 'boom' && f.t >= 0) { G.fx.splice(i, 1); if (f.A.alive) { aoe(f.x, f.y, 95, 70, f.A, 0.3, null); burst(f.x, f.y, '#ff9a3a', 30, 240); if (f.A.isPlayer || camOn(f)) G.shake = Math.max(G.shake, f.A.isPlayer ? 8 : 3); } continue; } if (f.t > f.dur) G.fx.splice(i, 1); }
  for (let i = G.texts.length - 1; i >= 0; i--) { const t = G.texts[i]; t.t += dt; t.y += t.vy * dt; if (t.t > t.life) G.texts.splice(i, 1); }
  for (let i = G.parts.length - 1; i >= 0; i--) { const p = G.parts[i]; p.t += dt; if (p.to) { const k = Math.min(1, dt * 7); p.x += (p.to.x - p.x) * k; p.y += (p.to.y - 20 - p.y) * k; } else { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; } if (p.t > p.life) G.parts.splice(i, 1); }
  // 撿寶箱
  for (let i = G.chests.length - 1; i >= 0; i--) {
    const c = G.chests[i]; c.t += dt;
    for (const a of G.armies) {
      if (!a.alive || a.neutral || !a.hero) continue;
      if (hyp(a.hero.x - c.x, a.hero.y - c.y) < 36) { G.chests.splice(i, 1); onChest(a, c); break; }
    }
  }
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 20);
  if (G.banner) { G.banner.t += dt; if (G.banner.t > 2.6) G.banner = null; }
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
        if (u.hero && u.army.isPlayer) txt(u.x, u.y - 60, '毒 ' + Math.round(d), '#c77dff', 15, 0.7);
        if (u.hp <= 0) { if (u.hero) { u.dead = true; eliminate(u.army, null, '毒圈'); } else killUnit(u, null); }
      }
    }
  }
}
function updArmy(a, dt) {
  a.tick -= dt; a.buff -= dt; a.popT = Math.max(0, a.popT - dt);
  a.skillCd[0] = Math.max(0, a.skillCd[0] - dt); a.skillCd[1] = Math.max(0, a.skillCd[1] - dt);
  if (a.tick <= 0) {
    a.tick = 0.25; a.power = calcPower(a); if (a.power > a.maxPower) a.maxPower = a.power;
    for (const k in a.dmgFrom) a.dmgFrom[k] *= 0.9;
    if (!a.neutral && a.hero && !a.hero.dead && G.t - a.lastCombat < 1.2 && a.units.length <= Math.max(2, a.engageCount * 0.25)) {
      const top = topDamager(a, 450);
      if (top && top.power > a.power * 2.8) { if (camOn(a.hero)) txt(a.hero.x, a.hero.y - 70, '潰敗！', '#ff6a6a', 26, 1.4); eliminate(a, top, '潰敗'); return; }
    }
  }
  for (let i = 0; i < a.units.length; i++) a.units[i].si = i;
  if (a.neutral) { a.fx = a.home.x; a.fy = a.home.y; return; }
  const h = a.hero; if (!h || h.dead) return;
  // 領主移動
  let mx = 0, my = 0;
  if (a.isPlayer && !AUTO) { const v = inputVec(); mx = v[0]; my = v[1]; }
  else { a.think -= dt; if (a.think <= 0) { a.think = (a.prof ? a.prof.reaction : 0.4) * rr(0.8, 1.2); aiThink(a); } const v = aiMove(a); mx = v[0]; my = v[1]; }
  const sp = h.spd * a.mods.spd * (h.frz > 0 ? 0 : 1);
  const k = Math.min(1, dt * 10); h.vx += (mx * sp - h.vx) * k; h.vy += (my * sp - h.vy) * k;
  h.x += h.vx * dt; h.y += h.vy * dt;
  const r0 = hyp(h.x, h.y); if (r0 > WR - 10) { h.x *= (WR - 10) / r0; h.y *= (WR - 10) / r0; }
  const spd = hyp(h.vx, h.vy); if (spd > 20) { a.nvx += (h.vx / spd - a.nvx) * Math.min(1, dt * 3); a.nvy += (h.vy / spd - a.nvy) * Math.min(1, dt * 3); if (Math.abs(h.vx) > 8) h.left = h.vx < 0; h.anim += dt * spd / 22; }
  const R = 15 * Math.sqrt(a.units.length + 1) + 18;
  a.fx = h.x - a.nvx * R * 0.35; a.fy = h.y - a.nvy * R * 0.35;
  if (G.t - a.lastCombat > 3) h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.03 * dt);
}
const GA = 2.39996;
function updUnit(u, dt) {
  u.flash -= dt; u.atkA -= dt; u.cd -= dt; if (u.glow > 0) u.glow -= dt * 0.8;
  if (u.burn > 0) { u.burn -= dt; if (Math.random() < dt * 4) burst(u.x, u.y - 12, '#ff8a2a', 1, 40); applyDamage(u, u.burnDps * dt, u.burnSrc && u.burnSrc.alive ? u.burnSrc : null, false, ''); if (u.dead) return; }
  if (u.frz > 0) { u.frz -= dt; return; }
  const A = u.army;
  if (u.hero) { heroAttack(u, dt); return; }
  const anchor = A.neutral ? A.home : A.hero;
  if (!anchor) return;
  const leash = A.neutral ? 230 : 270;
  if (u.tgt && (u.tgt.dead || !hostile(A, u.tgt.army) || hyp(u.x - anchor.x, u.y - anchor.y) > leash || hyp(u.tgt.x - u.x, u.tgt.y - u.y) > TYPES[u.type].aggro * 1.7)) u.tgt = null;
  u.search -= dt;
  if (!u.tgt && u.search <= 0) { u.search = 0.25 + rand() * 0.15; if (hyp(u.x - anchor.x, u.y - anchor.y) < leash) { const t = nearestEnemy(u, TYPES[u.type].aggro); if (t) { u.tgt = t; u.newTgt = true; } } }
  let tx, ty, arrive = 30, sp = u.spd * A.mods.spd;
  const t = u.tgt;
  if (t) {
    const d = hyp(t.x - u.x, t.y - u.y);
    if (d <= u.range + t.r + u.r) {
      u.left = t.x < u.x;
      if (u.cd <= 0) {
        u.cd = TYPES[u.type].cd * (u.type === T_ARC ? A.mods.volley : 1) / (A.buff > 0 ? 1.3 : 1) * rr(0.9, 1.1);
        u.atkA = 0.3;
        if (u.range > 40) G.proj.push({ x: u.x, y: u.y - u.h * 0.55, sx: u.x, sy: u.y - u.h * 0.55, tgt: t, src: u, t: 0, dur: Math.max(0.12, d / 460), fire: !!A.mods.burn });
        else { hit(u, t, 1, false); if (camOn(t) && Math.random() < 0.3) addFx('hit_spark', t.x + mr(-5, 5), t.y - t.h * 0.5, 34, 0.25); }
      }
      u.vx *= 0.7; u.vy *= 0.7; tx = u.x; ty = u.y;
    } else { tx = t.x; ty = t.y; arrive = 0; }
  } else {
    const i = u.si, r = (A.neutral ? 12 : 15) * Math.sqrt(i + 0.6) + (A.neutral ? 6 : 24), ang = i * GA + A.id;
    tx = A.fx + Math.cos(ang) * r; ty = A.fy + Math.sin(ang) * r * 0.82;
    if (A.neutral) sp *= 0.6;
  }
  if (tx !== undefined && (tx !== u.x || ty !== u.y)) {
    const dx = tx - u.x, dy = ty - u.y, d = hyp(dx, dy);
    if (d > 2) { const f = arrive ? Math.min(1, d / arrive) : 1, dv = sp * f / d; const k = Math.min(1, dt * 8); u.vx += (dx * dv - u.vx) * k; u.vy += (dy * dv - u.vy) * k; }
    else { u.vx *= 0.8; u.vy *= 0.8; }
  }
  // 分離，避免疊成一團
  let px = 0, py = 0, cnt = 0;
  query(u.x, u.y, 12, o => { if (o === u || cnt > 5) return; const dx = u.x - o.x, dy = u.y - o.y, d2 = dx * dx + dy * dy; if (d2 < 144 && d2 > 0.01) { const d = Math.sqrt(d2), f = (12 - d) / d; px += dx * f; py += dy * f; cnt++; } });
  u.x += (u.vx + px * 6) * dt; u.y += (u.vy + py * 6) * dt;
  const r0 = hyp(u.x, u.y); if (r0 > WR) { u.x *= WR / r0; u.y *= WR / r0; }
  const s = hyp(u.vx, u.vy); if (s > 12) { u.anim += dt * s / 20; if (!t && Math.abs(u.vx) > 6) u.left = u.vx < 0; }
}
function heroAttack(u, dt) {
  u.search -= dt;
  if (u.search <= 0) { u.search = 0.2; u.tgt = nearestEnemy(u, 70); }
  const t = u.tgt;
  if (t && !t.dead && hyp(t.x - u.x, t.y - u.y) <= u.range + t.r + 4 && u.cd <= 0) {
    u.cd = 0.8; u.atkA = 0.3; if (hyp(u.vx, u.vy) < 20) u.left = t.x < u.x;
    hit(u, t, 1, false); if (camOn(t)) addFx('hit_spark', t.x, t.y - t.h * 0.5, 44, 0.25);
    if (u.army.isPlayer) G.shake = Math.max(G.shake, 1.5);
  }
}
function updProj(dt) {
  for (let i = G.proj.length - 1; i >= 0; i--) {
    const p = G.proj[i]; p.t += dt; const k = p.t / p.dur;
    const tx = p.tgt.x, ty = p.tgt.y - p.tgt.h * 0.5;
    p.x = p.sx + (tx - p.sx) * k; p.y = p.sy + (ty - p.sy) * k - Math.sin(Math.min(1, k) * Math.PI) * 18;
    p.ang = Math.atan2(ty - p.sy, tx - p.sx);
    if (k >= 1) { G.proj.splice(i, 1); if (!p.tgt.dead && hostile(p.src.army, p.tgt.army)) hit(p.src, p.tgt, 1, true); }
  }
}

// ---------- 寶箱與符文 ----------
function runeOptions(A, n, gold) {
  const luck = (A.runeLuck || 0) + (A.isPlayer && SAVE.base.altar >= 2 ? 0.5 : 0);
  const pool = RUNES.filter(r => (A.runes[r.id] || 0) < 3);
  const out = [];
  while (out.length < n && pool.length) {
    let tot = 0; const ws = pool.map(r => { let w = RAR[r.r].w; if (r.r > 0) w *= 1 + luck * 2; if (gold) w *= [0.15, 1.2, 2][r.r]; tot += w; return w; });
    let x = rand() * tot, k = 0; while (k < ws.length - 1 && (x -= ws[k]) > 0) k++;
    out.push(pool.splice(k, 1)[0]);
  }
  return out;
}
function addRune(A, id) { A.runes[id] = (A.runes[id] || 0) + 1; A.mods = baseMods(); for (const k in A.runes) RUNE[k].ap(A.mods, A.runes[k]); }
function aiPickRune(A, opts) {
  const smart = A.prof ? A.prof.runeSmart : 1;
  if (rand() > smart) return opts[ri(0, opts.length - 1)];
  const cnt = [0, 0, 0]; for (const u of A.units) cnt[u.type]++;
  const dom = cnt.indexOf(Math.max(...cnt));
  let best = opts[0], bs = -1;
  for (const r of opts) { let s = rand() + r.r; if (r.syn && A.runes[r.syn]) s += 3; if (RUNES.some(o => o.syn === r.id && A.runes[o.id])) s += 2; if (A.runes[r.id]) s += 1.5; if (r.tag !== undefined) s += r.tag === dom ? 2 : -1.5; if (s > bs) { bs = s; best = r; } }
  return best;
}
function onChest(A, c) {
  const n = A.isPlayer && SAVE.base.altar >= 3 ? 4 : 3;
  const opts = runeOptions(A, n, c.gold);
  if (!opts.length) return;
  if (A.isPlayer) { burst(c.x, c.y, '#ffd34d', 20, 160); if (AUTO) { const r = aiPickRune(A, opts); addRune(A, r.id); txt(A.hero.x, A.hero.y - 70, r.n, '#ffd34d', 18, 1.2); } else openRunePick(opts, c.gold); }
  else { const r = aiPickRune(A, opts); addRune(A, r.id); }
}

// ================= AI 領主 =================
function campScore(c, my, P, h, C) { if (c.power > my * P.campRatio) return 0; const d = hyp(c.home.x - h.x, c.home.y - h.y), inC = hyp(c.home.x - C.ncx, c.home.y - C.ncy) < Math.max(C.nr, 200) + 150; return (c.origCount * c.lvl) / (d + 250) * (inC ? 1 : 0.25); }
function bestCampScore(a, my, P, h, C) { let b = 0; for (const c of G.camps) { const s = campScore(c, my, P, h, C); if (s > b) b = s; } return b; }
// 判斷順序：躲毒圈 → 逃離強敵 → 追殺弱敵 → 撿寶箱 → 打中立營地 → 往圈內移動
function perceived(a, b) { const n = a.prof ? a.prof.judgeNoise : 0; return b.power * (1 + (rand() * 2 - 1) * n); }
function aiThink(a) {
  const prev = a.mode, prevGoal = a.goal;
  const P = a.prof || AI_PROFILES.strong, h = a.hero, C = G.circle, my = Math.max(1, a.power);
  const dNow = hyp(h.x - C.cx, h.y - C.cy), dNext = hyp(h.x - C.ncx, h.y - C.ncy);
  const soon = C.state === 'shrink' || C.state === 'final' || (C.state === 'wait' && C.timer < 6 + 14 * P.circleSafety);
  if (dNow > C.r - 50 || (soon && dNext > C.nr * 0.8 && C.nr > 0) || (C.nr === 0 && soon && dNext > 60)) { a.goal = { x: C.ncx + rr(-30, 30), y: C.ncy + rr(-30, 30) }; a.mode = 'circle'; }
  else a.mode = '';
  let threat = null, td = 1e9, prey = null, ps = 0;
  for (const b of G.armies) {
    if (b === a || b.neutral || !b.alive || !b.hero) continue;
    const d = dist(b.hero, h); if (d > P.sight) continue;
    const bp = Math.max(1, perceived(a, b));
    const losing = G.t - a.lastCombat < 1.5 && a.units.length < a.engageCount * 0.6 && (a.dmgFrom[b.id] || 0) > 0 && bp / my >= 1.2 && d < 500;
    if ((losing || (bp / my >= P.fleeAt && d < P.sight * 0.8)) && d < td) { threat = b; td = d; }
    if (G.t > PEACE && G.t > (a.restUntil || 0) && d < P.sight * 0.75 && my / bp >= P.attackAt && !(a.noChase && a.noChase[b.id] > G.t)) { const s = (b.units.length + 5) * 1.6 * P.aggression / (d + 250); if (s > ps) { ps = s; prey = b; } }
  }
  if (threat && a.mode !== 'circle') {
    let dx = h.x - threat.hero.x, dy = h.y - threat.hero.y; const d = hyp(dx, dy) || 1; dx /= d; dy /= d;
    const cx = C.ncx - h.x, cy = C.ncy - h.y, cd = hyp(cx, cy) || 1; dx += cx / cd * 0.7; dy += cy / cd * 0.7;
    a.goal = { x: h.x + dx * 400, y: h.y + dy * 400 }; a.mode = 'flee';
  } else if (a.mode === 'circle') { /* 已設定 */ }
  else if (prey && ps >= bestCampScore(a, my, P, h, C) ) {
    if (!(prev === 'hunt' && prevGoal && prevGoal.ref === prey.hero)) a.chaseT0 = G.t;
    if (G.t - a.chaseT0 > P.chaseTime) { (a.noChase || (a.noChase = {}))[prey.id] = G.t + 10; a.goal = null; a.mode = ''; }
    else { a.goal = { ref: prey.hero }; a.mode = 'hunt'; }
  }
  else {
    let best = null, bs = 0;
    for (const c of G.chests) { const d = hyp(c.x - h.x, c.y - h.y); if (d < P.chestRange && hyp(c.x - C.ncx, c.y - C.ncy) < C.nr + 100) { const s = 3 / (d + 100); if (s > bs) { bs = s; best = { x: c.x, y: c.y }; } } }
    if (best) { a.goal = best; a.mode = 'chest'; }
    else {
      let bc = null; bs = 0;
      for (const c of G.camps) {
        const s = campScore(c, my, P, h, C);
        if (s > bs) { bs = s; bc = c; }
      }
      if (bc) { a.goal = { x: bc.home.x, y: bc.home.y, camp: bc }; a.mode = 'camp'; }
      else if (prev === 'wander' && prevGoal && !prevGoal.ref && hyp(prevGoal.x - h.x, prevGoal.y - h.y) > 60 && hyp(prevGoal.x - C.ncx, prevGoal.y - C.ncy) < C.nr + 50) { a.goal = prevGoal; a.mode = 'wander'; }
      else { const ang = rand() * 6.283, r = rand() * Math.max(80, C.nr * 0.7); a.goal = { x: C.ncx + Math.cos(ang) * r, y: C.ncy + Math.sin(ang) * r }; a.mode = 'wander'; }
    }
  }
  if (G.t - a.lastCombat < 1 && rand() < P.skillUse) { if (a.skillCd[1] <= 0 && rand() < 0.6) castSkill(a, 1); else castSkill(a, 0); }
}
function aiMove(a) {
  const h = a.hero, g = a.goal; if (!g) return [0, 0];
  let tx = g.x, ty = g.y;
  if (g.ref) { if (g.ref.dead) { a.goal = null; return [0, 0]; } tx = g.ref.x; ty = g.ref.y; }
  if (g.camp && !g.camp.alive) { a.goal = null; a.think = 0; return [0, 0]; }
  let dx = tx - h.x, dy = ty - h.y; const d = hyp(dx, dy);
  // 繞開打不過的營地
  if (d > 1) { let ax = dx / d, ay = dy / d; const my = Math.max(1, a.power), P = a.prof || AI_PROFILES.strong;
    for (const c of G.camps) { if (c === g.camp || c.power <= my * P.campRatio) continue; const cx = h.x - c.home.x, cy = h.y - c.home.y, cd = hyp(cx, cy), R = campR(c) + 170; if (cd < R && cd > 1) { const w = (R - cd) / R * 2.2; ax += cx / cd * w; ay += cy / cd * w; } }
    if (a.mode !== 'hunt') for (const b of G.armies) { if (b === a || b.neutral || !b.alive || !b.hero || b.power < my * 0.7) continue; const cx = h.x - b.hero.x, cy = h.y - b.hero.y, cd = hyp(cx, cy), R = 15 * Math.sqrt(b.units.length + 1) + 260; if (cd < R && cd > 1) { const w = (R - cd) / R * 2.5; ax += cx / cd * w; ay += cy / cd * w; } }
    const n = hyp(ax, ay) || 1; dx = ax / n * d; dy = ay / n * d; }
  const stop = g.camp ? 12 * Math.sqrt(g.camp.units.length + 1) + 55 : g.ref ? 15 : 12;
  if (d < stop) { if (a.mode === 'chest' || a.mode === 'wander') a.think = Math.min(a.think, 0.05); return [0, 0]; }
  // 正在打營地或交戰時放慢，讓部隊跟上
  const slow = (G.t - a.lastCombat < 0.6 && a.mode !== 'flee' && a.mode !== 'circle') ? 0.35 : 1;
  return [dx / d * slow, dy / d * slow];
}

// ================= 繪圖 =================
const cv = document.getElementById('cv'); const ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1; const CAM = { x: 0, y: 0, z: 1, tx: 0, ty: 0 }; let PAT = null, PATSRC = null;
function resize() {
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (w !== W || h !== H || d !== DPR) { W = w; H = h; DPR = d; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
}
function camOn(p) { const m = 80 / CAM.z; return Math.abs(p.x - CAM.x) < W / 2 / CAM.z + m && Math.abs(p.y - CAM.y) < H / 2 / CAM.z + m; }
function w2s(x, y) { return [(x - CAM.x) * CAM.z + W / 2, (y - CAM.y) * CAM.z + H / 2]; }
const compact = () => W < 640 || H < 480;
function focusArmy() {
  if (G.player.alive) return G.player;
  let b = null; for (const a of G.armies) if (!a.neutral && a.alive && (!b || a.power > b.power)) b = a; return b || G.player;
}
function groundFill(x0, y0, x1, y1) {
  if (GROUND) { if (PATSRC !== GROUND) { PAT = ctx.createPattern(GROUND, 'repeat'); PATSRC = GROUND; } ctx.fillStyle = PAT; }
  else ctx.fillStyle = '#26301f';
  ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
}
function render(dt) {
  resize();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#070605'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (!G || !document.getElementById('hud').classList.contains('on')) { drawLobbyScene(dt); return; }
  const F = focusArmy(), fh = F.hero;
  const blobR = 15 * Math.sqrt(F.units.length + 1) + 18;
  const base = clamp(Math.min(W, H) / (compact() ? 640 : 760), 0.45, 1.3);
  const zt = base * clamp(1.12 - blobR / 650, 0.68, 1);
  CAM.z += (zt - CAM.z) * Math.min(1, dt * 2);
  if (fh) { CAM.x += (fh.x - CAM.x) * Math.min(1, dt * 6); CAM.y += (fh.y - CAM.y) * Math.min(1, dt * 6); }
  const z = CAM.z, sh = G.shake, sx = sh ? (Math.random() * 2 - 1) * sh : 0, sy = sh ? (Math.random() * 2 - 1) * sh : 0;
  ctx.setTransform(DPR * z, 0, 0, DPR * z, DPR * (W / 2 + sx) - CAM.x * DPR * z, DPR * (H / 2 + sy) - CAM.y * DPR * z);
  const vx0 = CAM.x - W / 2 / z - 40, vx1 = CAM.x + W / 2 / z + 40, vy0 = CAM.y - H / 2 / z - 40, vy1 = CAM.y + H / 2 / z + 40;
  const inV = (x, y, m) => x > vx0 - m && x < vx1 + m && y > vy0 - m && y < vy1 + m;
  groundFill(vx0, vy0, vx1, vy1);
  // 地面裝飾
  for (const d of G.decals) { if (!inV(d.x, d.y, 80)) continue; if (d.k === 'dirt') { if (DECAL) ctx.drawImage(DECAL, d.x - 90 * d.s, d.y - 60 * d.s, 180 * d.s, 120 * d.s); } else drawUI(ctx, 'rock_grass', d.x, d.y, 46 * d.s, 46 * d.s); }
  // 世界邊界
  ctx.beginPath(); ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0); ctx.moveTo(WR, 0); ctx.arc(0, 0, WR, 0, 6.2832, true); ctx.fillStyle = '#0a0807'; ctx.fill('evenodd');
  ctx.beginPath(); ctx.arc(0, 0, WR, 0, 6.2832); ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 14; ctx.stroke();
  const P = G.player, PP = Math.max(1, P.power), zpx = z * DPR;
  // 中立營地標記
  ctx.font = `bold ${Math.round(12 / z)}px sans-serif`; ctx.textAlign = 'center';
  for (const c of G.camps) {
    if (!inV(c.home.x, c.home.y, 120)) continue;
    const r = 12 * Math.sqrt(c.origCount) + 30;
    ctx.beginPath(); ctx.ellipse(c.home.x, c.home.y, r, r * 0.6, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill();
    const ratio = c.power / PP, col = ratio < 0.6 ? '#9be08f' : ratio < 1.1 ? '#ffd36b' : '#ff6a6a';
    if (P.alive && dist(c.home, P.hero) < 700) {
      const y = c.home.y - r * 0.6 - 30;
      const s = `Lv${c.lvl} ${c.name} ×${c.units.length}`;
      ctx.lineWidth = 3 / z; ctx.strokeStyle = '#000'; ctx.strokeText(s, c.home.x, y); ctx.fillStyle = col; ctx.fillText(s, c.home.x, y);
      ctx.fillStyle = TYPES[c.ctype].c; ctx.beginPath(); ctx.arc(c.home.x - ctx.measureText(s).width / 2 - 8 / z, y - 4 / z, 4 / z, 0, 6.2832); ctx.fill();
    }
  }
  // 寶箱
  for (const c of G.chests) {
    if (!inV(c.x, c.y, 60)) continue;
    const b = Math.sin(c.t * 3) * 3, s = c.gold ? 54 : 42;
    const gr = ctx.createRadialGradient(c.x, c.y, 2, c.x, c.y, s); gr.addColorStop(0, c.gold ? 'rgba(255,200,80,.55)' : 'rgba(255,220,150,.35)'); gr.addColorStop(1, 'rgba(255,200,80,0)');
    ctx.fillStyle = gr; ctx.fillRect(c.x - s, c.y - s, s * 2, s * 2);
    drawUI(ctx, 'fx_loot_glow_' + (Math.floor(c.t * 8) % 4), c.x, c.y - 30, 22, 66, 0.8);
    if (!drawUI(ctx, 'icon_mall', c.x, c.y - 12 + b, s, s)) { ctx.fillStyle = '#c9952e'; ctx.fillRect(c.x - 12, c.y - 22 + b, 24, 18); }
  }
  // 單位：先畫腳底（兵種色＋陣營外框），再依 y 排序畫角色
  const vis = [];
  for (const u of G.units) if (inV(u.x, u.y, 60)) vis.push(u);
  vis.sort((a, b) => a.y - b.y);
  for (const u of vis) {
    if (u.dead) continue;
    const A = u.army;
    if (u.hero) { ctx.beginPath(); ctx.ellipse(u.x, u.y, 20, 9, 0, 0, 6.2832); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = A.color; ctx.stroke(); continue; }
    ctx.beginPath(); ctx.ellipse(u.x, u.y, 8, 4, 0, 0, 6.2832); ctx.fillStyle = TYPES[u.type].c; ctx.globalAlpha = A.neutral ? 0.45 : 0.75; ctx.fill(); ctx.globalAlpha = 1;
    if (!A.neutral) { ctx.lineWidth = A.isPlayer ? 2.2 : 1.6; ctx.strokeStyle = A.color; ctx.stroke(); }
    if (u.glow > 0) { ctx.beginPath(); ctx.ellipse(u.x, u.y, 8 + (1 - u.glow) * 14, 4 + (1 - u.glow) * 7, 0, 0, 6.2832); ctx.strokeStyle = `rgba(255,211,77,${clamp(u.glow, 0, 1)})`; ctx.lineWidth = 2; ctx.stroke(); }
  }
  for (const u of vis) {
    const A = u.army;
    let al = 1; if (u.dead) { al = clamp(1 - (G.t - A.deathT) / 1.5, 0, 1); if (al <= 0) continue; ctx.globalAlpha = al; }
    const moving = hyp(u.vx, u.vy) > 12;
    const act = u.atkA > 0 ? 'attack' : 'walk', f = u.atkA > 0 ? clamp(Math.floor((1 - u.atkA / 0.3) * 6), 0, 5) : moving ? Math.floor(u.anim) % 8 : 0;
    const ok = drawSpr(ctx, u.spr, u.x, u.y, u.h, act, f, u.left, u.flash, zpx);
    if (!ok) { ctx.beginPath(); ctx.arc(u.x, u.y - u.h * 0.4, u.hero ? 12 : 6, 0, 6.2832); ctx.fillStyle = u.hero ? A.color : TYPES[u.type].c; ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.stroke(); }
    if (u.frz > 0) { ctx.fillStyle = 'rgba(140,200,255,.45)'; ctx.beginPath(); ctx.ellipse(u.x, u.y - u.h * 0.45, 9, u.h * 0.5, 0, 0, 6.2832); ctx.fill(); }
    if (u.dead) ctx.globalAlpha = 1;
    if (u.hero && !u.dead) drawHeroTag(u, PP, z);
    else if (!u.hero && u.hp < u.maxHp && (A.isPlayer || u.tgt) && z > 0.5) { const w = 14; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(u.x - w / 2, u.y - u.h - 4, w, 2.5); ctx.fillStyle = A.isPlayer ? '#7fe07a' : A.neutral ? '#d8c27a' : '#ff6a5a'; ctx.fillRect(u.x - w / 2, u.y - u.h - 4, w * clamp(u.hp / u.maxHp, 0, 1), 2.5); }
  }
  // 箭矢
  ctx.strokeStyle = '#e8d8b0'; ctx.lineWidth = 1.6; ctx.beginPath();
  for (const p of G.proj) { if (!inV(p.x, p.y, 20)) continue; if (p.fire) continue; const c = Math.cos(p.ang) * 7, s = Math.sin(p.ang) * 7; ctx.moveTo(p.x - c, p.y - s); ctx.lineTo(p.x + c, p.y + s); }
  ctx.stroke();
  for (const p of G.proj) { if (!p.fire || !inV(p.x, p.y, 20)) continue; if (!drawUI(ctx, 'fx_projectile_fireball_' + (Math.floor(p.t * 20) % 4), p.x, p.y, 18, 18)) { ctx.fillStyle = '#ff8a2a'; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); } }
  // 特效
  for (const f of G.fx) {
    if (f.t < 0 || !f.size) continue;
    const n = f.k === 'hit_spark' || f.k === 'crit_flash' ? 3 : 4, fr = clamp(Math.floor(f.t / f.dur * n), 0, n - 1);
    const al = f.t / f.dur > 0.75 ? (1 - f.t / f.dur) * 4 : 1;
    const r = ATLAS.ui['fx_' + f.k + '_0']; const asp = r ? r[3] / r[2] : 1;
    drawUI(ctx, 'fx_' + f.k + '_' + fr, f.x, f.y, f.size, f.size * asp, clamp(al, 0, 1));
  }
  for (const p of G.parts) { ctx.globalAlpha = clamp(1 - p.t / p.life, 0, 1); ctx.fillStyle = p.c; ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  ctx.globalAlpha = 1;
  // 毒圈
  const C = G.circle;
  ctx.beginPath(); ctx.rect(vx0, vy0, vx1 - vx0, vy1 - vy0); ctx.moveTo(C.cx + Math.max(0.1, C.r), C.cy); ctx.arc(C.cx, C.cy, Math.max(0.1, C.r), 0, 6.2832, true);
  ctx.fillStyle = 'rgba(70,16,100,0.40)'; ctx.fill('evenodd');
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
  // 玩家在毒圈外：畫指向安全區的箭頭
  if (P.alive && hyp(P.hero.x - C.cx, P.hero.y - C.cy) > C.r) {
    const h = P.hero, a = Math.atan2(C.ncy - h.y, C.ncx - h.x); ctx.save(); ctx.translate(h.x + Math.cos(a) * 60, h.y + Math.sin(a) * 60); ctx.rotate(a);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-8, -10); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  drawHUD(dt);
}
function drawHeroTag(u, PP, z) {
  const A = u.army, y = u.y - 62, sc = 1 / Math.max(z, 0.6);
  const ratio = A.power / PP, col = A.isPlayer ? '#ffd34d' : ratio > 1.3 ? '#ff6a6a' : ratio > 0.77 ? '#ffd36b' : '#9be08f';
  ctx.font = `bold ${Math.round(13 * sc)}px "Noto Sans TC",sans-serif`; ctx.textAlign = 'center';
  const s = A.isPlayer ? `你 · ${fmt(A.power)}` : `${A.name} · ${fmt(A.power)}`;
  ctx.lineWidth = 3 * sc; ctx.strokeStyle = '#000'; ctx.strokeText(s, u.x, y - 8 * sc); ctx.fillStyle = col; ctx.fillText(s, u.x, y - 8 * sc);
  const w = 40; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(u.x - w / 2, y, w, 4); ctx.fillStyle = A.color; ctx.fillRect(u.x - w / 2, y, w * clamp(u.hp / u.maxHp, 0, 1), 4);
  if (A.buff > 0) { ctx.strokeStyle = 'rgba(255,220,120,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(u.x, u.y, 26, 12, 0, 0, 6.2832); ctx.stroke(); }
}
function threatCol(a) { const r = a.power / Math.max(1, G.player.power); return r > 1.3 ? '#ff5a5a' : r > 0.77 ? '#ffd36b' : '#8fe08a'; }
function hudText(s, x, y, size, col, align, w) { ctx.font = `${w || 700} ${size}px "Noto Sans TC",sans-serif`; ctx.textAlign = align || 'left'; ctx.lineWidth = Math.max(2, size / 5); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
function drawHUD(dt) {
  const P = G.player, cp = compact(), F = focusArmy();
  const sat = 8;
  // 上方中央：戰力
  const pop = P.popT > 0 ? 1 + Math.sin(P.popT / 1.2 * Math.PI) * 0.25 : 1;
  ctx.save(); ctx.translate(W / 2, sat + (cp ? 30 : 34)); ctx.scale(pop, pop);
  hudText((F === P ? '戰力 ' : F.name + ' 戰力 ') + fmt(F.power), 0, 0, cp ? 22 : 28, '#ffd34d', 'center', 900); ctx.restore();
  const cnt = [0, 0, 0]; for (const u of F.units) cnt[u.type]++;
  let y2 = sat + (cp ? 50 : 58); ctx.font = `700 ${cp ? 12 : 14}px "Noto Sans TC",sans-serif`;
  const parts = [[`兵 ${F.units.length}`, '#efe6d4'], [`步 ${cnt[0]}`, TYPES[0].c], [`弓 ${cnt[1]}`, TYPES[1].c], [`騎 ${cnt[2]}`, TYPES[2].c]];
  let tw = 0; for (const p of parts) tw += ctx.measureText(p[0]).width + 10; let x = W / 2 - tw / 2;
  for (const p of parts) { hudText(p[0], x, y2, cp ? 12 : 14, p[1], 'left'); x += ctx.measureText(p[0]).width + 10; }
  if (cp) hudText('步›弓›騎›步 克制', 12, H - 52, 11, '#b8ab92', 'left', 600);
  else hudText('步兵 › 弓兵 › 騎兵 › 步兵（箭頭方向克制）', W / 2, y2 + 18, 11, '#b8ab92', 'center', 500);
  if (G.t < PEACE) hudText(cp ? `保護期 ${Math.ceil(PEACE - G.t)} 秒（領主間不交戰）` : `保護期 ${Math.ceil(PEACE - G.t)} 秒：領主之間不會交戰，先打野壯大`, W / 2, y2 + (cp ? 17 : 36), cp ? 11 : 13, '#9be08f', 'center', 700);
  // 左上：存活、擊殺、毒圈
  const C = G.circle; let cs, cc = '#e8d8ff';
  if (C.state === 'wait') cs = `毒圈 ${Math.ceil(C.timer)} 秒後收縮`; else if (C.state === 'shrink') { cs = '毒圈收縮中！'; cc = '#ff9ad0'; } else { cs = '最終決戰'; cc = '#ff6a6a'; }
  const lx = 10, fs = cp ? 12 : 14;
  hudText(`存活 ${G.aliveN} / ${G.totalN}`, lx, sat + 16, fs + 2, '#efe6d4');
  hudText(`擊敗領主 ${P.heroKills || 0}　收編 ${P.absorbed + P.recruited}`, lx, sat + 16 + fs + 6, fs, '#d8ccb4', 'left', 500);
  hudText(cs, lx, sat + 16 + (fs + 6) * 2, fs, cc);
  // 符文列
  let rx = lx, ry = sat + 16 + (fs + 6) * 2 + 10; const rs = cp ? 24 : 30;
  for (const id in P.runes) {
    const R = RUNE[id]; if (!drawUI(ctx, R.ic, rx + rs / 2, ry + rs / 2, rs, rs)) { ctx.fillStyle = '#6b5532'; ctx.fillRect(rx, ry, rs, rs); }
    hudText(String(P.runes[id]), rx + rs - 2, ry + rs - 1, 11, '#ffd34d', 'right', 900);
    rx += rs + 3; if (rx > (cp ? 170 : 260)) { rx = lx; ry += rs + 3; }
  }
  // 右上：小地圖
  const R = cp ? 46 : 60, mx = W - R - 10, my = sat + R + 2, sc = R / WR;
  ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, 6.2832); ctx.fillStyle = 'rgba(20,24,16,.85)'; ctx.fill(); ctx.clip();
  ctx.beginPath(); ctx.rect(mx - R, my - R, R * 2, R * 2); ctx.moveTo(mx + C.cx * sc + Math.max(0.1, C.r * sc), my + C.cy * sc); ctx.arc(mx + C.cx * sc, my + C.cy * sc, Math.max(0.1, C.r * sc), 0, 6.2832, true); ctx.fillStyle = 'rgba(120,40,170,.55)'; ctx.fill('evenodd');
  if (C.state !== 'final') { ctx.beginPath(); ctx.arc(mx + C.ncx * sc, my + C.ncy * sc, Math.max(0.1, C.nr * sc), 0, 6.2832); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.fillStyle = 'rgba(200,200,200,.35)'; for (const c of G.camps) ctx.fillRect(mx + c.home.x * sc - 1, my + c.home.y * sc - 1, 2, 2);
  ctx.fillStyle = '#ffd34d'; for (const c of G.chests) ctx.fillRect(mx + c.x * sc - 1.5, my + c.y * sc - 1.5, 3, 3);
  const fh = F.hero;
  for (const a of G.armies) {
    if (a.neutral || !a.alive || a === F) continue;
    if (fh && dist(a.hero, fh) > 1500) continue;
    ctx.fillStyle = threatCol(a); ctx.beginPath(); ctx.arc(mx + a.hero.x * sc, my + a.hero.y * sc, 3, 0, 6.2832); ctx.fill();
  }
  if (fh) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx + fh.x * sc, my + fh.y * sc, 3.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(mx, my, R, 0, 6.2832); ctx.strokeStyle = '#b8924a'; ctx.lineWidth = 2; ctx.stroke();
  // 擊殺訊息
  let fy = my + R + 18;
  for (const f of G.feed) { const age = G.t - f.t; if (age > 6) continue; ctx.globalAlpha = clamp((6 - age) / 1.5, 0, 1); hudText(f.s, W - 10, fy, cp ? 11 : 12, f.me ? '#ffd34d' : '#d8ccb4', 'right', 600); fy += cp ? 15 : 17; }
  ctx.globalAlpha = 1;
  // 畫面邊緣：附近對手方向
  if (fh) for (const a of G.armies) {
    if (a.neutral || !a.alive || a === F) continue;
    const [sx, sy] = w2s(a.hero.x, a.hero.y); if (sx > 0 && sx < W && sy > 0 && sy < H) continue;
    const d = dist(a.hero, fh); if (d > 1400) continue;
    const ang = Math.atan2(sy - H / 2, sx - W / 2), m = 30;
    const tx = clamp(W / 2 + Math.cos(ang) * W, m, W - m), ty = clamp(H / 2 + Math.sin(ang) * H, m + 40, H - m - 60);
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang); ctx.fillStyle = threatCol(a); ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-6, -8); ctx.lineTo(-6, 8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    hudText(fmt(a.power), tx - Math.cos(ang) * 22, ty - Math.sin(ang) * 22 + 4, 11, threatCol(a), 'center', 800);
  }
  // 大字橫幅
  if (G.banner) { const b = G.banner, k = b.t / 2.6; ctx.globalAlpha = k < 0.1 ? k * 10 : k > 0.8 ? (1 - k) * 5 : 1; const s = k < 0.1 ? 0.8 + k * 2 : 1; ctx.save(); ctx.translate(W / 2, H * 0.27); ctx.scale(s, s); hudText(b.s, 0, 0, cp ? 24 : 32, b.c, 'center', 900); ctx.restore(); ctx.globalAlpha = 1; }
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
  if (!LOB) { LOB = { t: 0, u: [] }; const sp = ['guard', 'guard', 'archer', 'wolfrider', 'guard', 'm31', 'm8', 'archer']; for (let i = 0; i < 46; i++) LOB.u.push({ x: (Math.random() * 2400 - 200), y: Math.random(), s: sp[i % sp.length], a: Math.random() * 8 }); LOB.u.push({ x: 600, y: 0.55, s: 'knight', a: 0, hero: 1 }); }
  LOB.t += dt || 0.016;
  const z = clamp(Math.min(W, H) / 520, 0.7, 1.6);
  ctx.setTransform(DPR * z, 0, 0, DPR * z, 0, 0);
  const vw = W / z, vh = H / z;
  ctx.save(); ctx.translate(-LOB.t * 8 % 512, 0); groundFill(0, 0, vw + 512, vh); ctx.restore();
  const list = LOB.u.slice().sort((a, b) => a.y - b.y);
  for (const u of list) { u.x += (u.hero ? 22 : 26) * (dt || 0.016); u.a += (dt || 0.016) * 9; if (u.x > vw + 100) u.x = -100; const y = vh * (0.45 + u.y * 0.5); drawSpr(ctx, u.s, u.x, y, u.hero ? 70 : 40, 'walk', Math.floor(u.a) % 8, false, 0, z * DPR); }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.2, W / 2, H / 2, Math.max(W, H) * 0.75); g.addColorStop(0, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,.85)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// ================= 操作 =================
const KEYS = {}; let JOY = null; const MOUSE = { down: false, x: 0, y: 0 };
addEventListener('keydown', e => {
  KEYS[e.code] = true;
  if (!G || G.over) return;
  if (document.getElementById('sPick').classList.contains('on')) { const n = +e.key; if (n >= 1 && n <= 4) { const c = document.querySelectorAll('#pickC .card')[n - 1]; if (c) c.click(); } return; }
  if (e.code === 'KeyQ' || e.code === 'Digit1' || e.code === 'Space') { castSkill(G.player, 0); e.preventDefault(); }
  if (e.code === 'KeyE' || e.code === 'Digit2') castSkill(G.player, 1);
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
for (let i = 0; i < 2; i++) {
  const b = document.getElementById('sk' + i);
  b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (G && !G.over) castSkill(G.player, i); });
}
function updSkillBtns() {
  if (!G) return;
  for (let i = 0; i < 2; i++) {
    const b = document.getElementById('sk' + i), cd = G.player.skillCd[i], full = SKILLS[i].cd * G.player.mods.skillCd;
    b.querySelector('.cdv').style.setProperty('--p', cd > 0 ? (cd / full).toFixed(3) : 0);
    const t = cd > 0 ? String(Math.ceil(cd)) : ''; const el = b.querySelector('.cdt'); if (el.textContent !== t) el.textContent = t;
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
function setSkillIcons() { for (let i = 0; i < 2; i++) { const r = ATLAS.ui[SKILLS[i].ic], b = $('sk' + i); if (r && IMG_OK.ui) { const f = 68 / r[2]; b.style.backgroundImage = `url(${IMG.ui.src})`; b.style.backgroundSize = `${IMG.ui.naturalWidth * f}px ${IMG.ui.naturalHeight * f}px`; b.style.backgroundPosition = `${-r[0] * f}px ${-r[1] * f}px`; } } }

function lobby() {
  G = null; $('hud').classList.remove('on'); $('toast').style.display = 'none';
  const P = $('lobbyP'); P.innerHTML = '';
  const need = expNeed(SAVE.lvl), B = SAVE.base, mb = metaBonus();
  const chestN = SAVE.chests[1] + SAVE.chests[2] + SAVE.chests[3] + SAVE.chests[4];
  const troops = 10 + 3 * B.barracks + Math.round(mb.troops);
  P.appendChild(h('div', { style: 'text-align:center' }, h('h1', null, '銀月軍團'), h('div', { class: 'sub' }, '吞併戰場 · 原型 v0.1')));
  P.appendChild(h('div', { class: 'lob-top' },
    h('div', { style: 'flex:1' }, h('div', { style: 'font-weight:700' }, `領主等級 Lv ${SAVE.lvl}`), h('div', { class: 'bar', style: 'margin-top:4px' }, h('i', { style: `width:${Math.min(100, SAVE.exp / need * 100)}%` })), h('div', { class: 'hint' }, `經驗 ${SAVE.exp} / ${need}（每級全軍 +1% 攻擊與生命）`)),
    h('div', { style: 'text-align:right' }, h('div', { class: 'hint' }, '軍資'), h('div', { style: 'font-size:22px;font-weight:800;color:var(--gold)' }, fmt(SAVE.gold)))));
  const dRow = h('div', { class: 'row', style: 'justify-content:center;margin-bottom:10px' }, h('span', { class: 'hint' }, '對手強度'));
  for (const k in DIFFICULTY) dRow.appendChild(h('span', { class: 'chip' + (SAVE.diff === k ? ' on' : ''), on: { click: () => { SAVE.diff = k; writeSave(); lobby(); } } }, DIFFICULTY[k].n));
  P.appendChild(dRow);
  P.appendChild(h('button', { class: 'btn big', id: 'bStart', on: { click: startMatch } }, '出　征'));
  const info = [`開局兵力 ${troops}`]; if (B.training >= 1) info.push('含弓兵'); if (B.training >= 2) info.push('騎兵'); if (B.training >= 3) info.push('2 級兵'); if (B.altar >= 1) info.push('開局符文');
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin:6px 0 12px' }, info.join(' · ') + ' · 一場約 5～7 分鐘，10 位領主混戰'));
  const cb = h('button', { class: 'btn', id: 'bChest', style: 'position:relative', on: { click: chestScreen } }, '寶箱'); if (chestN) cb.appendChild(h('span', { class: 'badge' }, String(chestN)));
  P.appendChild(h('div', { class: 'grid3' }, cb, h('button', { class: 'btn', id: 'bGear', on: { click: gearScreen } }, '裝備'), h('button', { class: 'btn', id: 'bBase', on: { click: baseScreen } }, '基地')));
  const st = SAVE.stats;
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin-top:12px' }, `戰績：${st.matches} 場 · 第一名 ${st.wins} 次${st.best ? ' · 最佳第 ' + st.best + ' 名' : ''}`));
  P.appendChild(h('div', { class: 'hint', style: 'text-align:center;margin-top:6px' }, h('a', { href: '../' }, '回到銀月傳說'), '　·　', h('a', { href: '#', on: { click: e => { e.preventDefault(); if (confirm('確定清除這個小遊戲的存檔？（不影響銀月傳說）')) { SAVE = defSave(); writeSave(); lobby(); } } } }, '清除存檔')));
  show('sLobby');
}
function startMatch() {
  newMatch(SAVE.diff);
  const P = G.player; CAM.x = P.hero.x; CAM.y = P.hero.y; CAM.z = 0.8;
  show(null); $('hud').classList.add('on');
  const touch = matchMedia('(pointer: coarse)').matches;
  toast((touch ? '<b>手指在螢幕上拖曳</b>就能移動' : '<b>移動</b>：WASD／方向鍵，或按住滑鼠') + '<br><b>靠近怪物自動開戰</b>，打贏牠們就加入你；吞掉較弱的領主，兵全歸你<br><b>撿寶箱選符文</b>・毒圈會縮小・活到最後就是第一名', 9000, true);
  if (G.pickQueue) { G.pickQueue = 0; const opts = runeOptions(P, SAVE.base.altar >= 3 ? 4 : 3, false); if (AUTO) addRune(P, aiPickRune(P, opts).id); else openRunePick(opts, false, '符文祭壇：開局符文'); }
}
function openRunePick(opts, gold, title) {
  G.paused = true; const C = $('pickC'); C.innerHTML = '';
  $('pickT').textContent = title || (gold ? '黃金寶箱！' : '寶箱開啟');
  const P = G.player;
  opts.forEach((r, i) => {
    const lv = P.runes[r.id] || 0;
    const partner = r.syn ? RUNE[r.syn] : RUNES.find(o => o.syn === r.id);
    const hot = partner && P.runes[partner.id];
    const card = h('div', { class: 'card r' + r.r, on: { click: () => { addRune(P, r.id); show(null); G.paused = false; txt(P.hero.x, P.hero.y - 70, r.n + (lv ? ' Lv' + (lv + 1) : ''), '#ffd34d', 20, 1.4); addFx('levelup', P.hero.x, P.hero.y - 20, 110, 0.7); } } },
      h('div', { class: 'key' }, String(i + 1)), framedIcon(r.ic, ['frame_white', 'frame_blue', 'frame_purple'][r.r], 64),
      h('div', { class: 'nm c' + r.r }, r.n + (lv ? `  Lv${lv}→${lv + 1}` : '')), h('div', { class: 'rt c' + r.r }, RAR[r.r].n),
      h('div', { class: 'ds' }, r.d(lv + 1)),
      partner ? h('div', { class: 'syn' + (hot ? ' hot' : '') }, (hot ? '★ 已有「' : '可連動「') + partner.n + '」') : null);
    card.firstChild.nextSibling.style.margin = '0 auto';
    C.appendChild(card);
  });
  show('sPick');
}
function onPlayerOut() { G.endShown = false; setTimeout(() => { if (G && !G.endShown && !G.spectate) endScreen(); }, AUTO ? 50 : 1300); }
function endMatch() {
  G.over = true;
  if (G.spectate) { G.spectate = false; setTimeout(resultScreen, 800); return; }
  setTimeout(() => { if (G && !G.endShown) endScreen(); }, 900);
}
function endScreen() {
  if (!G) return; G.endShown = true;
  const P = G.player, win = P.alive && (P.place === 1 || G.aliveN <= 1); if (win) P.place = 1;
  const E = $('endP'); E.innerHTML = '';
  E.appendChild(h('h2', null, win ? '大獲全勝！' : '戰敗'));
  E.appendChild(h('div', { class: 'place pop' }, `第 ${P.place} 名`));
  E.appendChild(h('div', { class: 'hint' }, `擊敗領主 ${P.heroKills || 0} · 殲敵 ${P.kills} · 收編 ${P.absorbed + P.recruited} · 最高戰力 ${fmt(P.maxPower)}`));
  const row = h('div', { style: 'display:grid;gap:10px;margin-top:16px' }, h('button', { class: 'btn big', id: 'bResult', on: { click: resultScreen } }, '查看結算'));
  if (!G.over) row.appendChild(h('button', { class: 'btn dim', id: 'bSpectate', on: { click: () => { G.spectate = true; show(null); } } }, '觀戰到結束（3 倍速）'));
  E.appendChild(row); show('sEnd');
}
function grantRewards() {
  const P = G.player; if (G.rewards) return G.rewards;
  const place = P.place || G.aliveN;
  const hk = P.heroKills || 0, exp = Math.round(40 + (11 - place) * 18 + hk * 15 + Math.min(60, P.kills * 0.3));
  const gold = [0, 300, 210, 170, 140, 115, 95, 80, 65, 55, 45][place] + hk * 25;
  const tier = place === 1 ? 4 : place <= 3 ? 3 : place <= 6 ? 2 : 1;
  const lv0 = SAVE.lvl; SAVE.exp += exp; while (SAVE.exp >= expNeed(SAVE.lvl)) { SAVE.exp -= expNeed(SAVE.lvl); SAVE.lvl++; }
  SAVE.gold += gold; SAVE.chests[tier]++;
  const st = SAVE.stats; st.matches++; if (place === 1) st.wins++; if (!st.best || place < st.best) st.best = place; st.kills += hk;
  writeSave();
  G.rewards = { place, exp, gold, tier, lvUp: SAVE.lvl > lv0 ? SAVE.lvl : 0 }; return G.rewards;
}
function resultScreen() {
  if (!G) return lobby();
  if (!G.player.place) G.player.place = G.aliveN;
  const r = grantRewards(), P = G.player, R = $('resP'); R.innerHTML = '';
  R.appendChild(h('h2', { style: 'text-align:center' }, '戰役結算'));
  R.appendChild(h('div', { class: 'place', style: 'text-align:center;font-size:48px' }, `第 ${r.place} 名`));
  const kv = h('div', { class: 'kv' });
  const add = (k, v) => { kv.appendChild(h('span', null, k)); kv.appendChild(h('b', null, v)); };
  add('擊敗領主', String(P.heroKills || 0)); add('殲敵', String(P.kills)); add('吞併／招募士兵', String(P.absorbed + P.recruited)); add('最高戰力', fmt(P.maxPower)); const st2 = P.alive ? G.t : P.deathT; add('存活時間', `${Math.floor(st2 / 60)} 分 ${Math.floor(st2 % 60)} 秒`);
  add('經驗', '+' + r.exp); add('軍資', '+' + r.gold);
  R.appendChild(kv);
  const ct = CHEST_T[r.tier];
  R.appendChild(h('div', { class: 'row pop', style: 'justify-content:center;gap:12px;margin:8px 0' }, iconEl('icon_mall', 64), h('div', null, h('div', { style: `font-weight:800;font-size:18px;color:${ct.c}` }, '獲得 ' + ct.n), h('div', { class: 'hint' }, '回營地的「寶箱」開啟，抽領主裝備'))));
  if (r.lvUp) R.appendChild(h('div', { style: 'text-align:center;color:var(--gold);font-weight:800;margin:6px 0' }, `領主升級！Lv ${r.lvUp}`));
  R.appendChild(h('button', { class: 'btn big', id: 'bBack', style: 'margin-top:10px', on: { click: lobby } }, '返回營地'));
  show('sRes');
}
function openMenu() { if (!G || G.over) return; G.paused = true; show('sMenu'); }
$('menuBtn').addEventListener('click', openMenu);
$('mResume').addEventListener('click', () => { show(null); if (G) G.paused = false; });
$('mQuit').addEventListener('click', () => { if (!G) return; const P = G.player; if (P.alive) { P.place = G.aliveN; P.alive = false; P.deathT = G.t; } G.over = true; G.paused = false; resultScreen(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.over && !G.paused && !AUTO) openMenu(); });

// ---------- 寶箱（局外）----------
function rollRar(w) { let t = 0; for (const x of w) t += x; let r = Math.random() * t; for (let i = 0; i < w.length; i++) { if ((r -= w[i]) < 0) return i; } return 0; }
function makeGear(slot, rar) {
  const m = GRAR[rar].m * (0.85 + Math.random() * 0.3), st = {};
  if (slot === 'weapon') { st.heroAtk = +(0.04 * m).toFixed(3); st.unitAtk = +(0.015 * m).toFixed(3); }
  else if (slot === 'armor') { st.heroHp = +(0.06 * m).toFixed(3); st.unitHp = +(0.02 * m).toFixed(3); }
  else { st.troops = Math.max(1, Math.round(0.6 * m)); st.runeLuck = +(0.03 * m).toFixed(3); }
  return { id: SAVE.nid++, slot, rar, name: GSLOT[slot].names[rar], st };
}
const pct = v => (v * 100).toFixed(1).replace(/\.0$/, '') + '%';
function statLines(st) { const o = []; if (st.heroAtk) o.push('領主攻擊 +' + pct(st.heroAtk)); if (st.unitAtk) o.push('全軍攻擊 +' + pct(st.unitAtk)); if (st.heroHp) o.push('領主生命 +' + pct(st.heroHp)); if (st.unitHp) o.push('全軍生命 +' + pct(st.unitHp)); if (st.troops) o.push('開局兵力 +' + st.troops); if (st.runeLuck) o.push('稀有符文機率 +' + pct(st.runeLuck)); return o; }
const SALV = [10, 25, 60, 150, 400];
function openChest(tier) {
  if (!SAVE.chests[tier]) return null;
  SAVE.chests[tier]--;
  const rar = rollRar(CHEST_T[tier].w), slot = ['weapon', 'armor', 'acc'][Math.floor(Math.random() * 3)];
  const g = makeGear(slot, rar), bonus = [0, 20, 40, 80, 150][tier];
  SAVE.gold += bonus;
  if (SAVE.inv.length >= 40) { const eqd = Object.values(SAVE.eq); const low = SAVE.inv.filter(x => !eqd.includes(x.id)).sort((a, b) => a.rar - b.rar)[0]; if (low) { SAVE.inv.splice(SAVE.inv.indexOf(low), 1); SAVE.gold += SALV[low.rar]; } }
  SAVE.inv.push(g);
  let auto = false; if (!SAVE.eq[slot]) { SAVE.eq[slot] = g.id; auto = true; }
  writeSave(); return { g, bonus, auto };
}
function gearCard(g, size) {
  const d = h('div', { style: 'display:flex;flex-direction:column;align-items:center' }, framedIcon(GSLOT[g.slot].ic, GRAR[g.rar].f, size || 72));
  d.appendChild(h('div', { class: 'g' + g.rar, style: 'font-weight:800;margin-top:6px;font-size:17px' }, `${GRAR[g.rar].n}・${g.name}`));
  d.appendChild(h('div', { class: 'hint' }, GSLOT[g.slot].n + '　' + statLines(g.st).join('　')));
  return d;
}
function chestScreen() {
  const P = $('chestP'); P.innerHTML = '';
  P.appendChild(h('h2', null, '寶箱'));
  P.appendChild(h('div', { class: 'hint', style: 'margin:4px 0 12px' }, '名次越好，寶箱越高級。開出的裝備會給領主小幅開局加成。'));
  let any = false;
  for (let t = 4; t >= 1; t--) {
    const n = SAVE.chests[t]; if (!n) continue; any = true;
    P.appendChild(h('div', { class: 'bld' }, iconEl('icon_mall', 52), h('div', { style: 'flex:1;text-align:left' }, h('div', { style: `font-weight:800;color:${CHEST_T[t].c}` }, CHEST_T[t].n + ' ×' + n), h('div', { class: 'hint' }, ['', '多為普通、精良', '有機會開出史詩', '稀有以上機率高', '史詩、傳說機率最高'][t])),
      h('button', { class: 'btn', 'data-tier': t, on: { click: () => revealChest(t) } }, '開啟')));
  }
  if (!any) P.appendChild(h('div', { class: 'hint', style: 'margin:20px 0' }, '目前沒有寶箱，出征打出好名次吧！'));
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:12px', on: { click: lobby } }, '返回'));
  show('sChest');
}
function revealChest(t) {
  const P = $('chestP'); P.innerHTML = '';
  const box = iconEl('icon_mall', 120); box.classList.add('shk'); box.style.margin = '20px auto';
  P.appendChild(h('h2', null, CHEST_T[t].n)); P.appendChild(box);
  setTimeout(() => {
    const r = openChest(t); P.innerHTML = '';
    if (!r) return chestScreen();
    P.appendChild(h('h2', null, '開出了！'));
    const c = gearCard(r.g, 96); c.classList.add('pop'); c.style.margin = '14px 0';
    P.appendChild(c);
    P.appendChild(h('div', { class: 'hint' }, `額外軍資 +${r.bonus}` + (r.auto ? '　· 已自動裝備' : '')));
    const row = h('div', { class: 'row', style: 'justify-content:center;margin-top:14px;flex-wrap:wrap' });
    if (SAVE.chests[t]) row.appendChild(h('button', { class: 'btn', id: 'bMore', on: { click: () => revealChest(t) } }, `再開一個（剩 ${SAVE.chests[t]}）`));
    if (!r.auto) row.appendChild(h('button', { class: 'btn', on: { click: () => { SAVE.eq[r.g.slot] = r.g.id; writeSave(); toast('已裝備 ' + r.g.name, 1500); chestScreen(); } } }, '裝備它'));
    row.appendChild(h('button', { class: 'btn dim', on: { click: chestScreen } }, '返回'));
    P.appendChild(row);
  }, 750);
}
function gearScreen(sel) {
  const P = $('gearP'); P.innerHTML = '';
  P.appendChild(h('h2', null, '領主裝備'));
  const top = h('div', { class: 'grid3', style: 'margin:12px 0' });
  for (const s of ['weapon', 'armor', 'acc']) {
    const g = gearById(SAVE.eq[s]);
    top.appendChild(h('div', { class: 'slot ' + (g ? 'gb' + g.rar : ''), on: { click: () => g && gearScreen(g.id) } }, framedIcon(GSLOT[s].ic, g ? GRAR[g.rar].f : null, 52), h('small', { class: g ? 'g' + g.rar : '' }, g ? g.name : GSLOT[s].n + '（空）')));
  }
  P.appendChild(top);
  const mb = metaBonus();
  P.appendChild(h('div', { class: 'hint' }, '目前總加成（含領主等級）：' + statLines({ heroAtk: mb.heroAtk, unitAtk: mb.unitAtk, heroHp: mb.heroHp, unitHp: mb.unitHp, troops: Math.round(mb.troops), runeLuck: mb.runeLuck }).join('、') || '無'));
  if (sel) {
    const g = gearById(sel);
    if (g) {
      const eqd = SAVE.eq[g.slot] === g.id;
      const d = h('div', { class: 'bld', style: 'flex-direction:column' }, gearCard(g, 64));
      const row = h('div', { class: 'row' });
      if (!eqd) row.appendChild(h('button', { class: 'btn', on: { click: () => { SAVE.eq[g.slot] = g.id; writeSave(); gearScreen(g.id); } } }, '裝備'));
      else row.appendChild(h('span', { class: 'hint' }, '已裝備'));
      if (!eqd) row.appendChild(h('button', { class: 'btn dim', on: { click: () => { SAVE.inv.splice(SAVE.inv.indexOf(g), 1); SAVE.gold += SALV[g.rar]; writeSave(); toast(`分解獲得軍資 ${SALV[g.rar]}`, 1500); gearScreen(); } } }, `分解（+${SALV[g.rar]} 軍資）`));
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
function baseScreen() {
  const P = $('baseP'); P.innerHTML = '';
  P.appendChild(h('div', { class: 'row', style: 'justify-content:space-between' }, h('h2', null, '基地'), h('div', { style: 'color:var(--gold);font-weight:800' }, '軍資 ' + fmt(SAVE.gold))));
  for (const b of BASE_B) {
    const l = SAVE.base[b.id], max = l >= b.max, cost = b.cost(l);
    P.appendChild(h('div', { class: 'bld' }, iconEl(b.ic, 56), h('div', { style: 'flex:1' }, h('div', { style: 'font-weight:800' }, `${b.n}　Lv ${l}/${b.max}`), h('div', { class: 'hint' }, '目前：' + (l ? b.d(l) : '尚未建造')), max ? null : h('div', { class: 'hint', style: 'color:#d8ccb4' }, '下一級：' + b.d(l + 1))),
      max ? h('span', { class: 'hint' }, '已滿級') : h('button', { class: 'btn', 'data-b': b.id, disabled: SAVE.gold < cost ? '' : null, on: { click: () => { if (SAVE.gold < cost) return; SAVE.gold -= cost; SAVE.base[b.id]++; writeSave(); baseScreen(); } } }, `升級\n${cost}`)));
  }
  P.appendChild(h('button', { class: 'btn dim', style: 'margin-top:12px', on: { click: lobby } }, '返回'));
  show('sBase');
}

// ================= 主迴圈 =================
let last = performance.now(), acc = 0; const PERF = { render: 0, frame: 16, step: 0 };
function frame(now) {
  requestAnimationFrame(frame);
  const el = Math.min(0.1, (now - last) / 1000); last = now;
  if (G && !G.paused && (!G.over || G.spectate)) {
    acc += el * SPEED * (G.spectate ? 3 : 1); let n = 0; const DT = 1 / 60;
    const s0 = performance.now();
    while (acc >= DT && n < 48) { step(DT); acc -= DT; n++; }
    if (n) PERF.step = PERF.step * 0.95 + (performance.now() - s0) / n * 0.05;
    if (n >= 48) acc = 0;
  }
  const r0 = performance.now();
  try { render(el); } catch (e) { console.error(e); }
  PERF.render = PERF.render * 0.95 + (performance.now() - r0) * 0.05; PERF.frame = PERF.frame * 0.95 + el * 1000 * 0.05;
  if (G && G.player && G.player.alive) toastMoveCheck();
}
// 測試用掛勾
window.__legion = { PERF, stress: () => { const P = G.player, h = P.hero; recruit(P, 230, T_INF, 3, 'guard', h.x, h.y); let k = 0; for (const a of G.armies) { if (a === P || a.neutral || !a.alive || k > 1) continue; a.hero.x = h.x + (k ? -260 : 260); a.hero.y = h.y + 60; recruit(a, 200, k ? T_ARC : T_CAV, 3, k ? 'archer' : 'wolfrider', a.hero.x, a.hero.y); for (const u of a.units) { u.x = a.hero.x + rr(-80, 80); u.y = a.hero.y + rr(-80, 80); } k++; } for (const u of P.units) { u.x = h.x + rr(-80, 80); u.y = h.y + rr(-80, 80); } }, get G() { return G; }, get SAVE() { return SAVE; }, step: (sec) => { const n = Math.round(sec * 60); for (let i = 0; i < n && G && !(G.over && !G.spectate); i++) step(1 / 60); }, startMatch, lobby, openChest, writeSave, loadSave, castSkill, setSpeed: s => { SPEED = s; }, openRunePick: () => openRunePick(runeOptions(G.player, 3, false)), RUNES, AI_PROFILES };
loadSave(); buildDecal(); show('sLoad');
requestAnimationFrame(frame);
loadArt(() => { setSkillIcons(); lobby(); if (Q.get('start') === '1') startMatch(); });

})();
