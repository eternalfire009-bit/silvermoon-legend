'use strict';
(() => {
// ================= 合成塔防：資料與設定 =================
const Q = new URLSearchParams(location.search);
const ART_BASE = Q.get('art') || '../assets/art-preview/';
const SAVE_KEY = 'proto-f-save-v1';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const rint = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmt = n => { n = Math.floor(n); if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B'; if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'; if (n >= 1e4) return (n / 1e3).toFixed(1) + 'K'; return '' + n; };

// 稀有度
const RAR = [
  { n: '普通', c: '#d8d4c8', fr: 'frame_white', w: 6, f: 1 },
  { n: '稀有', c: '#5fb0ff', fr: 'frame_blue', w: 3, f: 0.5 },
  { n: '史詩', c: '#c07cff', fr: 'frame_purple', w: 1.4, f: 0.25 },
  { n: '傳說', c: '#ffc940', fr: 'frame_gold', w: 0.6, f: 0.12 },
];
// 單位：dmg＝一階基礎傷害；cd＝攻擊間隔（秒）。所有單位射程涵蓋整條路。
const UNITS = {
  archer: { n: '弓手', role: '單體快攻', ic: 'sk25', col: '#c89a68', rar: 0, dmg: 20, cd: 0.8, kind: 'arrow', desc: '快速射擊走最前面的敵人。' },
  fire: { n: '火法師', role: '範圍爆炸', ic: 'sk17', col: '#ff8236', rar: 0, dmg: 15, cd: 1.5, kind: 'fire', splash: 48, desc: '火球命中後爆炸，波及周圍敵人（周圍 60% 傷害）。' },
  frost: { n: '冰霜術士', role: '緩速', ic: 'sk42', col: '#72dcff', rar: 0, dmg: 8, cd: 1.1, kind: 'ice', slow: 0.28, desc: '讓敵人減速，階級越高越慢。飛行怪不受影響，首領效果減半。' },
  poison: { n: '毒師', role: '持續毒傷', ic: 'sk7', col: '#9ee23e', rar: 1, dmg: 4, cd: 1.2, kind: 'poison', dot: 12, desc: '讓敵人中毒，每秒扣血、無視護甲。優先攻擊還沒中毒的敵人。' },
  mine: { n: '金礦', role: '產生魔力', ic: 'gold_hud', col: '#ffd24a', rar: 1, dmg: 0, cd: 5, mana: 5, desc: '不會攻擊。每 5 秒產生魔力，階級越高產越多。' },
  storm: { n: '雷擊法師', role: '連鎖閃電', ic: 'sk21', col: '#a08cff', rar: 2, dmg: 13, cd: 1.4, kind: 'bolt', chain: 1, desc: '閃電在敵人之間彈跳，階級越高彈越多次。' },
  drum: { n: '戰鼓手', role: '增益相鄰', ic: 'sk32', col: '#ff5d6c', rar: 2, dmg: 0, cd: 0, buff: 0.07, desc: '不會攻擊。上下左右相鄰的單位攻擊速度提升。' },
  sniper: { n: '狙擊手', role: '首領殺手', ic: 'sk37', col: '#eef0ff', rar: 3, dmg: 60, cd: 2.2, kind: 'snipe', crit: 0.25, desc: '瞄準血量最多的敵人，25% 機率 3 倍暴擊，無視護甲。' },
};
const UNIT_ORDER = ['archer', 'fire', 'frost', 'poison', 'mine', 'storm', 'drum', 'sniper'];
const START_UNITS = ['archer', 'fire', 'frost', 'poison', 'mine'];
const MAX_RANK = 7;
const rankMul = r => Math.pow(2.3, r - 1);            // 合成兩個 → 傷害 ×2.3 並空出一格（合成比囤低階划算）
const cardMul = l => Math.pow(1.25, l - 1);           // 卡片等級：每級 +25%（乘算）
const PU_COST = [100, 200, 400, 700];                 // 戰鬥中強化（每種單位最多 Lv5）
const PU_MAX = 5;
const puMul = l => 1 + 0.25 * (l - 1);
// 卡片升級需求
const CARD_NEED = [2, 4, 8, 12, 20, 30, 45, 65, 90];
const CARD_GOLD = [20, 40, 80, 150, 250, 400, 600, 900, 1300];
const CARD_MAX = 10;
function cardNeed(type, lvl) { return Math.max(1, Math.ceil(CARD_NEED[lvl - 1] * RAR[UNITS[type].rar].f)); }
function cardGold(type, lvl) { return CARD_GOLD[lvl - 1]; }

// 單位數值（含階級、卡片等級、戰鬥強化）
function uStats(type, rank, clvl, pl) {
  const U = UNITS[type], m = rankMul(rank) * cardMul(clvl) * puMul(pl);
  return {
    dmg: U.dmg * m, cd: U.cd,
    splash: U.splash ? U.splash + rank * 3 : 0,
    slow: U.slow ? Math.min(0.6, U.slow + 0.04 * (rank - 1) + 0.01 * (clvl - 1) + 0.03 * (pl - 1)) : 0,
    dot: U.dot ? U.dot * m : 0,
    mana: U.mana ? Math.round(U.mana * rank * (1 + 0.1 * (clvl - 1)) * puMul(pl)) : 0,
    chain: U.chain ? U.chain + Math.floor(rank / 2) : 0,
    buff: U.buff ? U.buff * rank * (1 + 0.06 * (clvl - 1)) * (1 + 0.15 * (pl - 1)) : 0,
    crit: U.crit || 0.05, critX: U.crit ? 3 : 2,
  };
}

// 競技場
const ARENAS = [
  { n: '古堡前庭', hp: 0.75, path: ['tile', '1'], cell: ['tile', '4'], mob: ['54', '8', '9'], fast: '23', armor: '16', fly: '22', tint: 'rgba(0,0,0,0)', gold: 80, chest: 0, unlock: 'storm' },
  { n: '幽暗森林', hp: 1.4, path: ['tile', '18'], cell: ['tile', '17'], mob: ['8', '9', '27'], fast: '23', armor: '17', fly: '25', tint: 'rgba(20,60,30,0.12)', gold: 140, chest: 1, unlock: 'drum' },
  { n: '熔岩洞窟', hp: 2.6, path: ['tile2', '12'], cell: ['tile', '20'], mob: ['49', '58', '9'], fast: '23', armor: '57', fly: '25', tint: 'rgba(120,30,0,0.12)', gold: 220, chest: 1, unlock: 'sniper' },
  { n: '冰封要塞', hp: 4.6, path: ['tile2', '10'], cell: ['tile', '22'], mob: ['17', '54', '61'], fast: '23', armor: '57', fly: '42', tint: 'rgba(80,140,220,0.10)', gold: 340, chest: 2 },
  { n: '魔王殿', hp: 7.8, path: ['tile', '6'], cell: ['tile', '21'], mob: ['41', '31', '61'], fast: '23', armor: '57', fly: '42', tint: 'rgba(90,20,110,0.14)', gold: 500, chest: 2 },
];
const CHESTS = [
  { n: '木製寶箱', cards: 12, c: '#c8955a', glow: '#ffcf8a' },
  { n: '白銀寶箱', cards: 24, c: '#cfd8e8', glow: '#e8f4ff' },
  { n: '黃金寶箱', cards: 40, c: '#ffc940', glow: '#fff0a0' },
];
const WAVES = 20;
const BOSS = {
  5: { key: '41', n: '封印騎士', mech: 'seal', desc: '每隔幾秒封印你 2 個單位' },
  10: { key: '31', n: '亡靈祭司', mech: 'heal', desc: '會治療自己和周圍的怪物' },
  15: { key: '9', n: '分裂魔', mech: 'split', desc: '死亡時分裂成 3 隻小怪，再分裂一次' },
  20: { key: '43', n: '烈焰龍王', mech: 'dragon', desc: '封印單位、召喚快速小怪，半血後狂暴' },
};
// 敵人
const MOB_SPD = 62;
function waveHp(w, a) { return 42 * Math.pow(1.2, w - 1) * ARENAS[a].hp; }
function waveCount(w) { return Math.min(24, 7 + w); }

// ================= 存檔 =================
function defSave() {
  const cards = {}; for (const k of UNIT_ORDER) cards[k] = { lvl: 1, n: 0 };
  return { v: 1, gold: 0, arena: 0, sel: 0, deck: START_UNITS.slice(), unlocked: START_UNITS.slice(), cards, wins: 0, losses: 0, best: {}, tut: 0, mute: 0, speed: 1, chests: [] };
}
let S = null;
function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.v === 1) { const d = defSave(); S = Object.assign(d, s); for (const k of UNIT_ORDER) if (!S.cards[k]) S.cards[k] = { lvl: 1, n: 0 }; return; } } catch (e) { }
  S = defSave();
}
function writeSave() { if (SIM) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }

// ================= 音效（WebAudio 簡單合成）=================
let AC = null;
function sfx(name) {
  if (S && S.mute) return; if (SIM) return;
  try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  if (AC.state === 'suspended') AC.resume();
  const P = SFXP[name]; if (!P) return; const t = AC.currentTime;
  for (const p of P) {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = p[0];
    o.frequency.setValueAtTime(p[1], t + (p[4] || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(30, p[2]), t + (p[4] || 0) + p[3]);
    g.gain.setValueAtTime(0.0001, t + (p[4] || 0)); g.gain.exponentialRampToValueAtTime(p[5] || 0.12, t + (p[4] || 0) + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + (p[4] || 0) + p[3]);
    o.connect(g); g.connect(AC.destination); o.start(t + (p[4] || 0)); o.stop(t + (p[4] || 0) + p[3] + 0.05);
  }
}
const SFXP = {
  summon: [['triangle', 300, 600, 0.12, 0, 0.12], ['sine', 600, 900, 0.1, 0.06, 0.08]],
  merge: [['square', 400, 800, 0.1, 0, 0.07], ['triangle', 600, 1200, 0.18, 0.07, 0.12], ['sine', 900, 1800, 0.25, 0.14, 0.1]],
  hit: [['square', 200, 120, 0.04, 0, 0.025]],
  crit: [['sawtooth', 500, 180, 0.09, 0, 0.06]],
  boom: [['sawtooth', 160, 50, 0.22, 0, 0.09]],
  zap: [['square', 1400, 300, 0.08, 0, 0.04]],
  kill: [['triangle', 500, 250, 0.06, 0, 0.04]],
  leak: [['sawtooth', 220, 80, 0.3, 0, 0.14]],
  power: [['triangle', 500, 1000, 0.15, 0, 0.1], ['triangle', 750, 1500, 0.15, 0.08, 0.1]],
  boss: [['sawtooth', 90, 60, 0.7, 0, 0.16], ['square', 120, 70, 0.6, 0.15, 0.1]],
  seal: [['square', 300, 100, 0.25, 0, 0.08]],
  heal: [['sine', 400, 800, 0.3, 0, 0.08]],
  win: [['triangle', 523, 523, 0.15, 0, 0.12], ['triangle', 659, 659, 0.15, 0.15, 0.12], ['triangle', 784, 784, 0.3, 0.3, 0.12], ['triangle', 1046, 1046, 0.4, 0.45, 0.12]],
  lose: [['sawtooth', 300, 150, 0.4, 0, 0.1], ['sawtooth', 200, 90, 0.6, 0.3, 0.1]],
  open: [['triangle', 300, 900, 0.3, 0, 0.12]],
  card: [['sine', 800, 1300, 0.12, 0, 0.08]],
  rare: [['triangle', 700, 1400, 0.2, 0, 0.1], ['sine', 1000, 2000, 0.3, 0.1, 0.08]],
  click: [['sine', 700, 500, 0.05, 0, 0.06]],
  deny: [['square', 180, 140, 0.12, 0, 0.06]],
};
let SIM = false; // 模擬（機器人平衡測試）時關閉特效與音效

// ================= 美術（沿用圖集；載入失敗改用圖形）=================
const ATLAS = {"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_arrow_rain_0":[914,0,128,128],"fx_arrow_rain_1":[1044,0,128,128],"fx_arrow_rain_2":[1174,0,128,128],"fx_arrow_rain_3":[1304,0,128,128],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_counter_barrier_0":[784,464,128,96],"fx_counter_barrier_1":[914,464,128,96],"fx_counter_barrier_2":[1044,464,128,96],"fx_counter_barrier_3":[1174,464,128,96],"fx_wind_shot_0":[1304,464,96,96],"fx_wind_shot_1":[1402,464,96,96],"fx_wind_shot_2":[1500,464,96,96],"fx_wind_shot_3":[1598,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_precision_0":[98,562,96,96],"fx_precision_1":[196,562,96,96],"fx_precision_2":[294,562,96,96],"fx_precision_3":[392,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_portal_spin_0":[1018,562,96,96],"fx_portal_spin_1":[1116,562,96,96],"fx_portal_spin_2":[1214,562,96,96],"fx_portal_spin_3":[1312,562,96,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"rock_snow":[1978,660,64,64],"rock_volcanic":[0,726,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_smith_smoke_0":[872,726,48,48],"fx_smith_smoke_1":[922,726,48,48],"fx_smith_smoke_2":[972,726,48,48],"fx_smith_smoke_3":[1022,726,48,48],"ground_marker":[1072,726,64,32],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32],"fx_projectile_magic_0":[1206,726,32,32],"fx_projectile_magic_1":[1240,726,32,32],"fx_projectile_magic_2":[1274,726,32,32],"fx_projectile_magic_3":[1308,726,32,32],"fx_water_splash_0":[1342,726,32,32],"fx_water_splash_1":[1376,726,32,32],"fx_water_splash_2":[1410,726,32,32],"fx_water_splash_3":[1444,726,32,32],"fx_aura_haste_0":[1478,726,64,24],"fx_aura_haste_1":[1544,726,64,24],"fx_aura_haste_2":[1610,726,64,24],"fx_aura_haste_3":[1676,726,64,24],"fx_projectile_arrow_0":[1742,726,48,16]},"town":{"tree_charred":[1408,222,96,128],"tree_desert":[1310,222,96,128],"prop_flag_red":[1832,1371,64,72],"prop_flag_blue":[1766,1371,64,72],"prop_fence_h":[1634,1371,64,72],"prop_fence_post":[1700,1371,64,72],"gate_chaos":[98,394,96,128],"gate_pride":[1800,222,96,128],"cave_chaos_temple":[0,222,300,170]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024}};
const IMG = {}, IMG_OK = {};
const ART_FILES = { ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp', town: 'pv-town.webp' };
const ART_VER = { tile2: 21, town: 21 };
function loadArt(done, onProg) {
  const names = Object.keys(ART_FILES); let pend = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; done(); };
  const fin = () => { pend--; if (onProg) onProg((names.length - pend) / names.length); if (pend === 0) finish(); };
  if (Q.get('noart')) { for (const n of names) IMG_OK[n] = false; finish(); return; }
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; fin(); };
    im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = new URL(ART_BASE + ART_FILES[n] + '?v=' + (ART_VER[n] || 24), document.baseURI).href;
  }
  setTimeout(() => { if (pend > 0) { pend = 0; finish(); } }, 15000);
}
const SM = {};
for (const k in ATLAS.mon) { const m = ATLAS.mon[k]; SM[k] = Object.assign({ img: 'm' + (m.g + 1) }, m); }
const ACT = { idle: [0, 4], walk: [16, 8], attack: [48, 6], hit: [72, 2], death: [80, 6] };
// dir：0＝正面（往下走）、1＝側面（朝右）、2＝背面（往上走）
function frameIdx(sm, act, f, dir) { const a = ACT[act], k = sm.d3 ? 0.75 : 1; return Math.round(a[0] * k) + dir * a[1] + Math.min(a[1] - 1, f); }
function drawSpr(ctx, key, act, f, dir, x, y, h, left, flash, tint, alpha) {
  const sm = SM[key], im = sm && IMG_OK[sm.img] ? IMG[sm.img] : null;
  if (alpha !== undefined) ctx.globalAlpha = alpha;
  if (im) {
    const k = h / (sm.hS * sm.s), i = frameIdx(sm, act, f, dir), sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
    ctx.save(); ctx.translate(x, y); if (left) ctx.scale(-1, 1);
    ctx.drawImage(im, sx, sy, sm.cw, sm.ch, -sm.ax * k, -sm.ay * k, sm.cw * k, sm.ch * k);
    if (flash > 0 || tint) {
      // 受擊白閃／狀態著色：用離屏畫布上色，避免染到背景
      const c = tintCanvas(im, sx, sy, sm.cw, sm.ch, flash > 0 ? '#ffffff' : tint);
      ctx.globalAlpha = (alpha === undefined ? 1 : alpha) * (flash > 0 ? Math.min(0.9, flash * 6) : 0.38);
      ctx.drawImage(c, 0, 0, sm.cw, sm.ch, -sm.ax * k, -sm.ay * k, sm.cw * k, sm.ch * k);
    }
    ctx.restore();
  } else {
    ctx.save(); ctx.translate(x, y); if (left) ctx.scale(-1, 1);
    const bob = act === 'walk' ? Math.abs(Math.sin(f * 0.8)) * 3 : 0;
    if (act === 'death') { ctx.globalAlpha *= Math.max(0, 1 - f / 6); ctx.scale(1 + f * 0.05, 1 - f * 0.1); }
    ctx.fillStyle = flash > 0 ? '#fff' : (tint || '#7a5a8a'); ctx.beginPath(); ctx.ellipse(0, -h * 0.32 - bob, h * 0.3, h * 0.3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a1020'; ctx.beginPath(); ctx.arc(h * 0.1, -h * 0.4 - bob, h * 0.05, 0, 7); ctx.arc(-h * 0.06, -h * 0.4 - bob, h * 0.05, 0, 7); ctx.fill();
    ctx.restore();
  }
  if (alpha !== undefined) ctx.globalAlpha = 1;
}
let TC = null, TG = null;
function tintCanvas(im, sx, sy, w, h, col) {
  if (!TC) { TC = document.createElement('canvas'); TG = TC.getContext('2d'); }
  if (TC.width < w || TC.height < h) { TC.width = Math.max(TC.width, w); TC.height = Math.max(TC.height, h); }
  TG.globalCompositeOperation = 'source-over'; TG.clearRect(0, 0, TC.width, TC.height); TG.drawImage(im, sx, sy, w, h, 0, 0, w, h);
  TG.globalCompositeOperation = 'source-in'; TG.fillStyle = col; TG.fillRect(0, 0, w, h); TG.globalCompositeOperation = 'source-over';
  return TC;
}
function drawFx(ctx, key, x, y, w, alpha, rot, add) {
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  const h = w * r[3] / r[2]; ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (alpha !== undefined) ctx.globalAlpha = alpha; if (add) ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], -w / 2, -h / 2, w, h); ctx.restore(); return true;
}
function drawTown(ctx, key, x, y, w, alpha) {
  const r = ATLAS.town[key]; if (!r || !IMG_OK.town) return false;
  const h = w * r[3] / r[2]; if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.drawImage(IMG.town, r[0], r[1], r[2], r[3], x - w / 2, y - h * 0.94, w, h); if (alpha !== undefined) ctx.globalAlpha = 1; return true;
}
function iconEl(key, size) {
  const r = ATLAS.ui[key]; const d = document.createElement('div'); d.className = 'ic'; d.style.width = d.style.height = size + 'px';
  if (r && IMG_OK.ui) { const f = size / Math.max(r[2], r[3]), W = IMG.ui.naturalWidth, H = IMG.ui.naturalHeight; d.style.background = `url(${IMG.ui.src}) no-repeat`; d.style.backgroundSize = `${W * f}px ${H * f}px`; d.style.backgroundPosition = `${-r[0] * f + (size - r[2] * f) / 2}px ${-r[1] * f + (size - r[3] * f) / 2}px`; }
  else d.style.background = 'radial-gradient(#e8c060,#7a5a20)', d.style.borderRadius = '50%';
  return d;
}
function iconHTML(key, size) { return iconEl(key, size).outerHTML; }
function tileSrc(set, key) { const T = ATLAS[set]; const y = T && T[key]; if (y === undefined || !IMG_OK[set]) return null; return [IMG[set], 0, y]; }
const PATS = {};
function tilePat(ctx, set, key, scale, fb) {
  const id = set + key + scale; if (PATS[id]) return PATS[id];
  const src = tileSrc(set, key); let c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  if (src) g.drawImage(src[0], src[1], src[2], 128, 128, 0, 0, 128, 128);
  else { g.fillStyle = fb || '#6a6258'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.strokeRect(1, 1, 62, 62); g.strokeRect(65, 65, 62, 62); g.strokeRect(65, 1, 62, 62); g.strokeRect(1, 65, 62, 62); }
  const p = ctx.createPattern(c, 'repeat'); if (p.setTransform) p.setTransform(new DOMMatrix().scale(scale)); PATS[id] = p; return p;
}

// ================= 桌面（木紋）=================
let WOOD = null;
function buildWood() {
  let s = 4242; const rf = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const W = 512, c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d');
  const ph = 64;
  for (let y = 0; y < W; y += ph) {
    const base = 52 + rf() * 14; g.fillStyle = `hsl(24,42%,${base * 0.42}%)`; g.fillRect(0, y, W, ph);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(${rf() < 0.5 ? '20,10,4' : '150,96,52'},${0.08 + rf() * 0.12})`; g.lineWidth = 1 + rf() * 2; g.beginPath(); const yy = y + rf() * ph; g.moveTo(0, yy); for (let x = 0; x <= W; x += 32) g.lineTo(x, yy + Math.sin(x * 0.02 + i) * 2 * rf()); g.stroke(); }
    if (rf() < 0.5) { const kx = rf() * W, ky = y + ph * 0.5; g.strokeStyle = 'rgba(25,12,5,.35)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(kx, ky, 10 + k * 6, 4 + k * 2.5, 0, 0, 7); g.stroke(); } }
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, y, W, 2); g.fillStyle = 'rgba(255,200,140,.06)'; g.fillRect(0, y + 2, W, 1);
    const jx = rf() * W; g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(jx, y, 2, ph);
  }
  WOOD = c;
}
let WPAT = null;
function woodPat(ctx) { if (!WPAT) WPAT = ctx.createPattern(WOOD, 'repeat'); return WPAT; }

// ================= 棋盤幾何（世界座標）=================
const CELL = 80, COLS = 3, ROWS = 5, GW = CELL * COLS, GH = CELL * ROWS, PD = 52, PW = 46;
const PATH = [[-PD, -100], [-PD, GH + PD], [GW + PD, GH + PD], [GW + PD, -100]];
const SEGL = []; let PATHLEN = 0;
for (let i = 0; i < 3; i++) { const l = Math.hypot(PATH[i + 1][0] - PATH[i][0], PATH[i + 1][1] - PATH[i][1]); SEGL.push(l); PATHLEN += l; }
function pathPos(s) { // 回傳 [x, y, 方向, 段]
  let i = 0; while (i < 2 && s > SEGL[i]) { s -= SEGL[i]; i++; }
  const a = PATH[i], b = PATH[i + 1], t = clamp(s / SEGL[i], 0, 1.2);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, i === 0 ? 0 : i === 1 ? 1 : 2, i];
}
const BOARD = { x0: -PD - PW / 2 - 26, y0: -128, x1: GW + PD + PW / 2 + 26, y1: GH + PD + PW / 2 + 26 };
function cellXY(i) { return [(i % COLS) * CELL + CELL / 2, Math.floor(i / COLS) * CELL + CELL / 2]; }

// ================= 棋子（單位）=================
function drawToken(ctx, type, rank, x, y, r, o) {
  o = o || {}; const U = UNITS[type];
  ctx.save(); ctx.translate(x, y); if (o.scale) ctx.scale(o.scale, o.scale);
  // 影子
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(r * 0.08, r * 0.2, r * 1.02, r * 0.95, 0, 0, 7); ctx.fill();
  // 光暈（可合成／高階）
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.5); gr.addColorStop(0, U.col); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = o.glow; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, r * 1.5, 0, 7); ctx.fill(); ctx.restore(); }
  // 木質側邊（厚度）
  ctx.fillStyle = '#3a2412'; ctx.beginPath(); ctx.arc(0, r * 0.1, r, 0, 7); ctx.fill();
  // 彩色外環
  const rg = ctx.createLinearGradient(0, -r, 0, r); rg.addColorStop(0, shade(U.col, 1.25)); rg.addColorStop(1, shade(U.col, 0.6));
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  // 內圓
  const ig = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 0.82); ig.addColorStop(0, '#4a3826'); ig.addColorStop(1, '#1c130c');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, 7); ctx.fill();
  // 圖示
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, 7); ctx.clip();
  if (!drawFx(ctx, U.ic, 0, -r * 0.08, r * (U.ic === 'gold_hud' ? 1.05 : 1.45))) { ctx.fillStyle = U.col; ctx.font = `bold ${r * 0.8}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(U.n[0], 0, -r * 0.05); }
  ctx.restore();
  // 階級點數（像骰子）
  if (rank) {
    const n = rank, sp = Math.min(r * 0.3, (r * 1.45) / Math.max(1, n));
    const yy = r * 0.62, x0 = -sp * (n - 1) / 2;
    ctx.fillStyle = 'rgba(0,0,0,.6)'; roundRect(ctx, x0 - r * 0.2, yy - r * 0.18, sp * (n - 1) + r * 0.4, r * 0.36, r * 0.18); ctx.fill();
    for (let i = 0; i < n; i++) { ctx.fillStyle = rank >= 5 ? '#ffd860' : '#fff'; ctx.beginPath(); ctx.arc(x0 + i * sp, yy, r * (n > 5 ? 0.1 : 0.12), 0, 7); ctx.fill(); }
  }
  // 高光
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(1, r * 0.06); ctx.beginPath(); ctx.arc(0, 0, r * 0.93, 3.6, 5.6); ctx.stroke();
  if (o.sealed) { // 封印：石化
    ctx.fillStyle = 'rgba(70,70,80,.72)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.strokeStyle = '#c8b8ff'; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.moveTo(r * 0.7, -r * 0.7); ctx.lineTo(-r * 0.7, r * 0.7); ctx.stroke();
  }
  if (o.dim) { ctx.fillStyle = `rgba(10,6,4,${o.dim})`; ctx.beginPath(); ctx.arc(0, 0, r * 1.02, 0, 7); ctx.fill(); }
  ctx.restore();
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; r = clamp(Math.round(r * k), 0, 255); g = clamp(Math.round(g * k), 0, 255); b = clamp(Math.round(b * k), 0, 255); return `rgb(${r},${g},${b})`; }
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
// DOM 用：把棋子畫成小畫布
function tokenCanvas(type, rank, size, dim) {
  const c = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1); c.width = c.height = size * dpr; c.style.width = c.style.height = size + 'px'; c.className = 'tok';
  const g = c.getContext('2d'); g.scale(dpr, dpr); drawToken(g, type, rank, size / 2, size / 2 - 1, size * 0.42, { dim }); return c;
}

// ================= 戰鬥模擬 =================
let B = null, UID = 1;
const MANA_START = 100;
function summonCost() { return 10 + 6 * B.summons; }
function newBattle(a) {
  B = {
    a, wave: 0, lives: 10, mana: MANA_START, summons: 0, cells: Array(COLS * ROWS).fill(null), mobs: [], shots: [], bolts: [],
    pu: {}, t: 0, queue: [], qT: 0, gapT: 3.5, state: 'play', intro: 0, kills: 0, leaks: 0, bossAlive: false, merges: 0,
    dmgBy: {}, best: 0, shake: 0, endT: 0, result: null, leakFlash: 0,
  };
  for (const k of S.deck) { B.pu[k] = 1; B.dmgBy[k] = 0; }
}
const MOBK = {
  n: { hp: 1, spd: 1, mana: 10, leak: 1, size: 52 },
  fast: { hp: 0.6, spd: 1.75, mana: 8, leak: 1, size: 48, tag: '快' },
  armor: { hp: 1.3, spd: 0.8, mana: 14, leak: 2, size: 60, armor: 0.5, tag: '甲' },
  fly: { hp: 0.8, spd: 1.3, mana: 12, leak: 1, size: 52, fly: 1, tag: '飛' },
  elite: { hp: 4.5, spd: 0.9, mana: 30, leak: 2, size: 66, tag: '精英' },
  child: { hp: 1, spd: 1.35, mana: 20, leak: 2, size: 56 },
  boss: { hp: 1, spd: 0.5, mana: 150, leak: 6, size: 92 },
};
function makeWave(w) {
  const a = B.a, A = ARENAS[a], eff = w + a * 2, n = waveCount(w), q = [];
  if (BOSS[w]) { q.push({ k: 'boss', d: 0 }); for (let i = 0; i < 4 + a; i++) q.push({ k: 'n', d: i === 0 ? 4 : 1.1 }); return q; }
  for (let i = 0; i < n; i++) {
    const r = Math.random(); let k = 'n';
    if (eff >= 3 && i % 8 === 7) k = 'elite';
    else if (eff >= 3 && r < 0.2) k = 'fast';
    else if (eff >= 4 && r < 0.36) k = 'armor';
    else if (eff >= 6 && r < 0.5) k = 'fly';
    q.push({ k, d: i === 0 ? 0 : (k === 'fast' ? 0.55 : 0.85) });
  }
  return q;
}
function spawnMob(k, s, opt) {
  const A = ARENAS[B.a], K = MOBK[k], w = Math.max(1, B.wave);
  let key = k === 'fast' ? A.fast : k === 'armor' ? A.armor : k === 'fly' ? A.fly : pick(A.mob), hp = waveHp(w, B.a) * K.hp;
  const m = { id: UID++, k, key, s: s || 0, hp, mhp: hp, spd: MOB_SPD * K.spd * rnd(0.95, 1.05), size: K.size, armor: K.armor || 0, fly: K.fly || 0, slowT: 0, slowK: 0, poison: {}, flash: 0, f: rnd(0, 8), dead: 0, mt: 0, mt2: 0, gen: 0 };
  if (k === 'elite') key = A.armor;
  if (k === 'boss') {
    const BD = BOSS[w]; key = BD.key; m.boss = BD; m.mech = BD.mech;
    const mul = { 5: 18, 10: 22, 15: 16, 20: 22 }[w] || 30; m.hp = m.mhp = waveHp(w, B.a) * mul; m.mt = 3; m.mt2 = 5;
    B.bossAlive = true;
  }
  m.key = key; if (opt) Object.assign(m, opt);
  B.mobs.push(m); return m;
}
function startWave() {
  B.wave++; B.queue = makeWave(B.wave); B.qT = 0;
  if (B.wave > 1) { const bonus = 30 + B.wave * 5; B.mana += bonus; fxToast(`第 ${B.wave} 波　魔力 +${bonus}`); }
  if (BOSS[B.wave]) { B.intro = SIM ? 0 : 2.2; sfx('boss'); B.shake = 0.6; uiBossIntro(BOSS[B.wave]); }
  uiHud();
}
function emptyCells() { const r = []; B.cells.forEach((c, i) => { if (!c) r.push(i); }); return r; }
function summon() {
  if (B.state !== 'play') return false;
  const cost = summonCost(), em = emptyCells();
  if (!em.length) { fxToast('棋盤滿了！把相同的棋子拖在一起合成'); sfx('deny'); return false; }
  if (B.mana < cost) { fxToast('魔力不足'); sfx('deny'); return false; }
  B.mana -= cost; B.summons++;
  const i = pick(em), type = pick(S.deck);
  B.cells[i] = { id: UID++, type, rank: 1, cd: rnd(0.2, 0.6), sealed: 0, drop: 1, pop: 0, atk: 0 };
  const [x, y] = cellXY(i); fxRing(x, y, UNITS[type].col, 46); fxDust(x, y + 20);
  sfx('summon'); uiHud(); return true;
}
function canMerge(i, j) { const a = B.cells[i], b = B.cells[j]; return i !== j && a && b && a.type === b.type && a.rank === b.rank && a.rank < MAX_RANK; }
function merge(i, j) {
  if (!canMerge(i, j) || B.state !== 'play') return false;
  const r = B.cells[j].rank + 1, type = pick(S.deck);
  B.cells[i] = null; B.cells[j] = { id: UID++, type, rank: r, cd: 0.3, sealed: 0, drop: 0, pop: 1, atk: 0 };
  B.merges++;
  const [x, y] = cellXY(j); fxRing(x, y, '#fff6c0', 70); fxRing(x, y, UNITS[type].col, 54); fxBurst(x, y, UNITS[type].col, 18); fxText(x, y - 40, r >= 5 ? `${r} 階！！` : `${r} 階`, '#ffe680', 22);
  if (r >= 5) B.shake = 0.25;
  sfx('merge'); uiHud(); return true;
}
function powerUp(type) {
  if (B.state !== 'play') return false;
  const l = B.pu[type]; if (l >= PU_MAX) return false; const c = PU_COST[l - 1];
  if (B.mana < c) { fxToast('魔力不足'); sfx('deny'); return false; }
  B.mana -= c; B.pu[type]++;
  B.cells.forEach((u, i) => { if (u && u.type === type) { const [x, y] = cellXY(i); fxRing(x, y, UNITS[type].col, 50); u.pop = 1; } });
  fxToast(`${UNITS[type].n} 強化到 Lv${B.pu[type]}`); sfx('power'); uiHud(); return true;
}
function statsOf(u) { return uStats(u.type, u.rank, S.cards[u.type].lvl, B.pu[u.type] || 1); }
function alive() { return B.mobs.filter(m => !m.dead && m.s > 4); }
function tFirst(list) { let b = null; for (const m of list) if (!b || m.s > b.s) b = m; return b; }
function dealDmg(m, d, crit, pierce, type) {
  if (m.dead) return;
  if (m.armor && !pierce) d *= 1 - m.armor;
  m.hp -= d; m.flash = 0.12; if (type) B.dmgBy[type] = (B.dmgBy[type] || 0) + Math.min(d, m.hp + d);
  if (!SIM) { const [x, y] = mobXY(m); if (crit) { fxText(x + rnd(-8, 8), y - m.size * 0.9, fmt(d) + '!', '#ffd23a', 20); fxFlash(x, y - m.size * 0.4); sfx('crit'); } else if (d >= m.mhp * 0.15 || Math.random() < 0.12) fxText(x + rnd(-10, 10), y - m.size * 0.8, fmt(d), '#fff', 13); }
  if (m.hp <= 0) killMob(m);
}
function mobXY(m) { const p = pathPos(m.s); return [p[0], p[1] - (m.fly ? 18 : 0), p[2]]; }
function killMob(m) {
  m.dead = 0.0001; m.hp = 0; B.kills++; const K = MOBK[m.k]; const gain = Math.round(K.mana * (1 + 0.06 * (Math.max(1, B.wave) - 1))); B.mana += gain;
  const [x, y] = mobXY(m);
  if (!SIM) { fxText(x, y - m.size - 6, '+' + gain, '#7fe0ff', 14); fxBurst(x, y - m.size * 0.4, '#d8c0ff', m.boss ? 30 : 8); sfx(m.boss ? 'boom' : 'kill'); }
  if (m.mech === 'split' || (m.k === 'child' && m.gen === 1)) {
    const n = m.mech ? 3 : 2, hp = m.mech ? m.mhp * 0.22 : m.mhp * 0.36;
    for (let i = 0; i < n; i++) spawnMob('child', Math.max(5, m.s - 14 * i), { key: '9', hp, mhp: hp, gen: (m.gen || 0) + 1, size: m.mech ? 66 : 50, spd: MOB_SPD * 1.35 });
    if (!SIM) fxText(x, y - 60, '分裂！', '#9ee23e', 22);
  }
  if (m.boss) { B.mana += 0; B.shake = 0.5; fxToast(`擊敗 ${m.boss.n}！`); }
}
function applySlow(m, k, t) { if (m.fly) { if (!SIM && Math.random() < 0.2) { const [x, y] = mobXY(m); fxText(x, y - m.size, '免疫', '#aaa', 11); } return; } if (m.boss) k *= 0.5; if (k >= m.slowK || m.slowT < 0.3) { m.slowK = Math.max(k, m.slowT > 0 ? m.slowK : 0); m.slowT = t; } }
function fire(i, u, st) {
  const U = UNITS[u.type], list = alive(); if (!list.length) return false;
  let tgt = null;
  if (u.type === 'sniper') { for (const m of list) if (!tgt || m.hp > tgt.hp) tgt = m; }
  else if (u.type === 'poison') tgt = tFirst(list.filter(m => !Object.keys(m.poison).length)) || tFirst(list);
  else if (u.type === 'frost') tgt = tFirst(list.filter(m => !m.fly && m.slowT <= 0.2)) || tFirst(list);
  else tgt = tFirst(list);
  if (!tgt) return false;
  const [x, y] = cellXY(i); u.atk = 1;
  const crit = Math.random() < st.crit, dmg = st.dmg * (crit ? st.critX : 1);
  if (U.kind === 'bolt') {
    let cur = tgt, d = dmg, hit = new Set(), pts = [[x, y]];
    for (let c = 0; c <= st.chain && cur; c++) {
      hit.add(cur); const p = mobXY(cur); pts.push([p[0], p[1] - cur.size * 0.4]); dealDmg(cur, d, crit && c === 0, false, u.type); d *= 0.8;
      let nb = null, nd = 130; for (const m of list) if (!hit.has(m) && !m.dead) { const q = mobXY(m), dd = Math.hypot(q[0] - p[0], q[1] - p[1]); if (dd < nd) { nd = dd; nb = m; } } cur = nb;
    }
    if (!SIM) { B.bolts.push({ pts, t: 0.18, col: U.col }); sfx('zap'); }
  } else if (U.kind === 'snipe') {
    const p = mobXY(tgt); dealDmg(tgt, dmg, crit, true, u.type);
    if (!SIM) { B.bolts.push({ pts: [[x, y], [p[0], p[1] - tgt.size * 0.4]], t: 0.12, col: '#ffffff', w: 2 }); sfx('hit'); }
  } else {
    B.shots.push({ x, y, m: tgt, kind: U.kind, dmg, crit, st, type: u.type, src: u.id, spd: U.kind === 'arrow' ? 720 : 520 });
  }
  return true;
}
function hitShot(sh) {
  const m = sh.m, [x, y] = mobXY(m);
  if (sh.kind === 'fire') {
    for (const o of B.mobs) { if (o.dead) continue; const q = mobXY(o); if (o === m || Math.hypot(q[0] - x, q[1] - y) < sh.st.splash) dealDmg(o, o === m ? sh.dmg : sh.dmg * 0.6, sh.crit && o === m, false, sh.type); }
    if (!SIM) { fxBoom(x, y - m.size * 0.3, sh.st.splash); sfx('boom'); }
  } else {
    if (m.dead) return;
    dealDmg(m, sh.dmg, sh.crit, false, sh.type);
    if (sh.kind === 'ice') { applySlow(m, sh.st.slow, 2.2); if (!SIM) fxSpark(x, y - m.size * 0.4, '#a8ecff'); }
    else if (sh.kind === 'poison') { m.poison[sh.type + (sh.src || 0)] = { d: sh.st.dot, t: 4 }; if (!SIM) fxSpark(x, y - m.size * 0.4, '#9ee23e'); }
    else if (!SIM) { fxSpark(x, y - m.size * 0.4, '#fff3c0'); if (Math.random() < 0.3) sfx('hit'); }
  }
}
function sealUnits(m, n) {
  const occ = []; B.cells.forEach((c, i) => { if (c && !c.sealed) occ.push(i); });
  for (let k = 0; k < n && occ.length; k++) {
    const i = occ.splice(Math.floor(Math.random() * occ.length), 1)[0]; B.cells[i].sealed = 4.5;
    if (!SIM) { const [x, y] = cellXY(i), p = mobXY(m); B.bolts.push({ pts: [[p[0], p[1] - m.size * 0.6], [x, y]], t: 0.4, col: '#b090ff', w: 4 }); fxRing(x, y, '#b090ff', 50); }
  }
  if (!SIM) { sfx('seal'); fxToast(`${m.boss.n} 封印了你的棋子！`); }
}
function step(dt) {
  if (B.state !== 'play') { B.endT += dt; return; }
  if (B.intro > 0) { B.intro -= dt; return; }
  B.t += dt;
  // 波次
  if (B.queue.length) { B.qT -= dt; while (B.queue.length && B.qT <= 0) { const q = B.queue.shift(); spawnMob(q.k); B.qT += B.queue.length ? B.queue[0].d : 0; } B.gapT = BOSS[B.wave] ? 2 : 4; }
  else if (B.wave < WAVES) {
    const bossOn = B.mobs.some(m => !m.dead && (m.boss || m.k === 'child'));
    if (!bossOn) { B.gapT -= dt; if (B.gapT <= 0) startWave(); }
  } else if (!B.mobs.some(m => !m.dead)) { endBattle(true); return; }
  // 戰鼓增益
  const spdBuf = new Array(B.cells.length).fill(1);
  B.cells.forEach((u, i) => {
    if (!u || u.type !== 'drum' || u.sealed > 0) return; const st = statsOf(u), cx = i % COLS, cy = Math.floor(i / COLS);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = cx + dx, y = cy + dy; if (x >= 0 && x < COLS && y >= 0 && y < ROWS) spdBuf[y * COLS + x] += st.buff; }
  });
  // 單位攻擊
  B.cells.forEach((u, i) => {
    if (!u) return; u.drop = Math.max(0, u.drop - dt * 4); u.pop = Math.max(0, u.pop - dt * 3); u.atk = Math.max(0, u.atk - dt * 5);
    if (u.sealed > 0) { u.sealed -= dt; return; }
    const U = UNITS[u.type]; if (u.type === 'drum') return;
    u.cd -= dt * spdBuf[i];
    if (u.cd > 0) return;
    const st = statsOf(u);
    if (u.type === 'mine') { B.mana += st.mana; B.dmgBy.mine = (B.dmgBy.mine || 0) + st.mana; u.cd = st.cd; u.pop = 0.6; if (!SIM) { const [x, y] = cellXY(i); fxText(x, y - 30, '+' + st.mana, '#ffd24a', 15); } return; }
    if (fire(i, u, st)) u.cd = st.cd; else u.cd = 0.1;
  });
  // 子彈
  for (const sh of B.shots) {
    const m = sh.m, p = mobXY(m), tx = p[0], ty = p[1] - m.size * 0.4, dx = tx - sh.x, dy = ty - sh.y, d = Math.hypot(dx, dy), mv = sh.spd * dt;
    sh.ang = Math.atan2(dy, dx);
    if (d <= mv + 6) { sh.done = 1; hitShot(sh); } else { sh.x += dx / d * mv; sh.y += dy / d * mv; }
  }
  B.shots = B.shots.filter(s => !s.done);
  // 怪物
  for (const m of B.mobs) {
    if (m.dead) { m.dead += dt; continue; }
    m.flash = Math.max(0, m.flash - dt);
    let sp = m.spd; if (m.slowT > 0) { m.slowT -= dt; sp *= 1 - m.slowK; }
    let pd = 0; for (const k in m.poison) { const p = m.poison[k]; pd += p.d; p.t -= dt; if (p.t <= 0) delete m.poison[k]; }
    if (pd > 0) { m.hp -= pd * dt; for (const k in m.poison) B.dmgBy.poison = (B.dmgBy.poison || 0) + m.poison[k].d * dt; if (m.hp <= 0) { killMob(m); continue; } }
    if (m.mech) bossMech(m, dt);
    m.s += sp * dt; m.f += dt * 10 * (sp / MOB_SPD);
    if (m.s >= PATHLEN) { leak(m); }
  }
  B.mobs = B.mobs.filter(m => !(m.dead > 0.6) && !m.gone);
  if (B.lives <= 0) endBattle(false);
}
function bossMech(m, dt) {
  m.mt -= dt; m.mt2 -= dt;
  if (m.mech === 'seal' && m.mt <= 0) { m.mt = 5; sealUnits(m, 2); }
  if (m.mech === 'heal' && m.mt <= 0) {
    m.mt = 4; const p = mobXY(m); m.hp = Math.min(m.mhp, m.hp + m.mhp * 0.06);
    for (const o of B.mobs) if (!o.dead && o !== m) { const q = mobXY(o); if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 150) o.hp = Math.min(o.mhp, o.hp + o.mhp * 0.15); }
    if (!SIM) { fxRing(p[0], p[1] - 30, '#7dff9a', 150); fxText(p[0], p[1] - m.size - 10, '治療', '#7dff9a', 18); sfx('heal'); }
  }
  if (m.mech === 'dragon') {
    if (m.mt <= 0) { m.mt = 6; sealUnits(m, 1); }
    if (m.mt2 <= 0) { m.mt2 = 7; for (let i = 0; i < 2; i++) spawnMob('fast', Math.max(5, m.s - 20 - i * 20)); if (!SIM) { const p = mobXY(m); fxText(p[0], p[1] - m.size - 10, '召喚！', '#ff9a50', 18); } }
    if (!m.rage && m.hp < m.mhp * 0.5) { m.rage = 1; m.spd *= 1.3; if (!SIM) { fxToast('烈焰龍王狂暴了！'); B.shake = 0.5; sfx('boss'); } }
  }
}
function leak(m) {
  m.gone = 1; const K = MOBK[m.k], lk = m.boss && B.wave >= WAVES ? 99 : K.leak; B.lives -= lk; B.leaks += lk; B.leakFlash = 0.5; B.shake = Math.max(B.shake, 0.3);
  if (!SIM) { sfx('leak'); fxToast(m.boss ? `${m.boss.n} 衝破防線！生命 -${Math.min(lk, 10)}` : `生命 -${lk}`); }
  uiHud();
}
function endBattle(win) {
  if (B.state !== 'play') return;
  B.state = win ? 'win' : 'lose'; B.lives = Math.max(0, B.lives);
  B.result = settle(win);
  if (!SIM) { sfx(win ? 'win' : 'lose'); uiResult(); }
}
// 結算：金幣＋寶箱（＋首通解鎖）
function settle(win) {
  const a = B.a, A = ARENAS[a], r = { win, wave: B.wave, gold: 0, chest: -1, unlock: null, first: false };
  if (win) {
    r.gold = A.gold; r.chest = A.chest; r.first = !(S.best[a] >= 21);
    if (A.unlock && !S.unlocked.includes(A.unlock)) { r.unlock = A.unlock; S.unlocked.push(A.unlock); }
    if (S.arena === a && a < ARENAS.length - 1) { S.arena = a + 1; S.sel = a + 1; r.next = true; }
    if (r.first) r.gold += A.gold; S.best[a] = 21; S.wins++;
  } else {
    const reached = Math.max(0, B.wave - 1); r.gold = Math.round(reached * 4 * (1 + a * 0.6)); if (reached >= 6) r.chest = 0; r.small = true;
    S.best[a] = Math.max(S.best[a] || 0, B.wave); S.losses++;
  }
  S.gold += r.gold;
  if (r.chest >= 0) S.chests.push({ t: r.chest, small: !!r.small });
  writeSave(); return r;
}
// 寶箱內容
function rollChest(c) {
  const C = CHESTS[c.t], total = Math.round(C.cards * (c.small ? 0.5 : 1)) + (c.t === 0 ? 0 : 0), pool = S.unlocked.slice(), got = {};
  for (let i = 0; i < total; i++) {
    let sum = 0; for (const k of pool) sum += RAR[UNITS[k].rar].w; let r = Math.random() * sum, sel = pool[0];
    for (const k of pool) { r -= RAR[UNITS[k].rar].w; if (r <= 0) { sel = k; break; } }
    got[sel] = (got[sel] || 0) + 1;
  }
  const list = Object.keys(got).map(k => ({ k, n: got[k] })).sort((a, b) => UNITS[a.k].rar - UNITS[b.k].rar);
  for (const e of list) S.cards[e.k].n += e.n;
  const gold = Math.round((20 + c.t * 40) * (c.small ? 0.5 : 1)); S.gold += gold;
  writeSave(); return { list, gold, C };
}
function canUpgrade(k) { const c = S.cards[k]; return S.unlocked.includes(k) && c.lvl < CARD_MAX && c.n >= cardNeed(k, c.lvl) && S.gold >= cardGold(k, c.lvl); }
function upgradeCard(k) { const c = S.cards[k]; if (!canUpgrade(k)) return false; c.n -= cardNeed(k, c.lvl); S.gold -= cardGold(k, c.lvl); c.lvl++; writeSave(); return true; }

// ================= 特效 =================
const FX = { t: [], p: [], r: [], b: [], s: [], f: [] };
function fxText(x, y, s, c, sz) { if (SIM) return; if (FX.t.length > 70) FX.t.shift(); FX.t.push({ x, y, s, c, sz: sz || 14, t: 0, l: 0.9 }); }
function fxBurst(x, y, c, n) { if (SIM || FX.p.length > 500) return; for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(60, 220); FX.p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, c, t: 0, l: rnd(0.35, 0.7), r: rnd(2, 4.5) }); } }
function fxRing(x, y, c, r) { if (SIM || FX.r.length > 80) return; FX.r.push({ x, y, c, r, t: 0, l: 0.45 }); }
function fxBoom(x, y, r) { if (SIM) return; FX.b.push({ x, y, r, t: 0, l: 0.4 }); }
function fxSpark(x, y, c) { if (SIM || FX.s.length > 80) return; FX.s.push({ x, y, c, t: 0, l: 0.22, a: rnd(0, 6) }); }
function fxFlash(x, y) { if (SIM) return; FX.f.push({ x, y, t: 0, l: 0.25 }); }
function fxDust(x, y) { if (SIM) return; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; FX.p.push({ x: x + Math.cos(a) * 18, y: y + Math.sin(a) * 6, vx: Math.cos(a) * 70, vy: Math.sin(a) * 20 - 10, c: '#c8b090', t: 0, l: 0.45, r: 4 }); } }
function fxUpdate(dt) {
  for (const k in FX) { for (const e of FX[k]) { e.t += dt; if (e.vx !== undefined) { e.x += e.vx * dt; e.y += e.vy * dt; e.vy += 300 * dt; } } FX[k] = FX[k].filter(e => e.t < e.l); }
  if (B) { for (const b of B.bolts) b.t -= dt; B.bolts = B.bolts.filter(b => b.t > 0); B.shake = Math.max(0, B.shake - dt); B.leakFlash = Math.max(0, B.leakFlash - dt); }
}

// ================= 畫面 =================
let CV, CTX, CW = 0, CH = 0, DPR = 1, CAM = { z: 1, x: 0, y: 0 }, LAY = { top: 70, bot: 190 };
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); CW = window.innerWidth; CH = window.innerHeight;
  CV.width = Math.round(CW * DPR); CV.height = Math.round(CH * DPR); CV.style.width = CW + 'px'; CV.style.height = CH + 'px';
  const top = document.getElementById('hud'), bot = document.getElementById('ctrl');
  LAY.top = top ? top.offsetHeight + 6 : 70; LAY.bot = bot ? bot.offsetHeight + 8 : 190;
  const bw = BOARD.x1 - BOARD.x0, bh = BOARD.y1 - BOARD.y0, aw = CW - 4, ah = CH - LAY.top - LAY.bot;
  const fw = bw + 34, fh = bh + 34;
  CAM.z = clamp(Math.min(aw / fw, ah / fh), 0.45, 1.6);
  CAM.x = CW / 2 - (BOARD.x0 + bw / 2) * CAM.z; CAM.y = LAY.top + ah / 2 - (BOARD.y0 + bh / 2) * CAM.z;
}
function toWorld(sx, sy) { return [(sx - CAM.x) / CAM.z, (sy - CAM.y) / CAM.z]; }
function render(time) {
  const g = CTX; g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.fillStyle = woodPat(g); g.fillRect(0, 0, CW, CH);
  const vg = g.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * 0.3, CW / 2, CH / 2, Math.hypot(CW, CH) * 0.6); vg.addColorStop(0, 'rgba(255,190,110,0.07)'); vg.addColorStop(1, 'rgba(10,4,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, CW, CH);
  if (!B) return;
  const sh = B.shake > 0 ? B.shake * 10 : 0;
  g.setTransform(DPR * CAM.z, 0, 0, DPR * CAM.z, DPR * (CAM.x + rnd(-sh, sh)), DPR * (CAM.y + rnd(-sh, sh)));
  drawBoard(g, time);
  // 怪物
  const ms = B.mobs.slice().sort((a, b) => mobXY(a)[1] - mobXY(b)[1]);
  for (const m of ms) drawMob(g, m, time);
  // 棋子
  B.cells.forEach((u, i) => {
    if (!u || (DRAG && DRAG.i === i && DRAG.on)) return; const [x, y] = cellXY(i);
    let glow = 0, dim = 0;
    if (DRAG && DRAG.on) { if (canMerge(DRAG.i, i)) glow = 0.55 + Math.sin(time * 10) * 0.25; else dim = 0.5; }
    else if (u.rank >= 4) glow = 0.18 + Math.sin(time * 3 + i) * 0.08;
    drawToken(g, u.type, u.rank, x, y - u.drop * 50, 30, { scale: 1 + u.pop * 0.18 + u.atk * 0.06, glow, dim, sealed: u.sealed > 0 });
  });
  // 子彈
  for (const s of B.shots) drawShot(g, s, time);
  for (const b of B.bolts) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = b.col; g.lineWidth = b.w || 3; g.globalAlpha = Math.min(1, b.t * 8); g.shadowColor = b.col; g.shadowBlur = 10; g.beginPath();
    for (let i = 0; i < b.pts.length; i++) { const p = b.pts[i]; if (i === 0) { g.moveTo(p[0], p[1]); continue; } const q = b.pts[i - 1]; if (!b.w) for (let k = 1; k < 4; k++) g.lineTo(q[0] + (p[0] - q[0]) * k / 4 + rnd(-8, 8), q[1] + (p[1] - q[1]) * k / 4 + rnd(-8, 8)); g.lineTo(p[0], p[1]); }
    g.stroke(); g.restore();
  }
  drawFxLayer(g, time);
  // 拖曳中的棋子
  if (DRAG && DRAG.on) { const u = B.cells[DRAG.i]; if (u) { const [wx, wy] = toWorld(DRAG.x, DRAG.y); drawToken(g, u.type, u.rank, wx, wy - 14, 30, { scale: 1.2, glow: 0.4 }); } }
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (B.leakFlash > 0) { const lg = g.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * 0.3, CW / 2, CH / 2, Math.hypot(CW, CH) * 0.55); lg.addColorStop(0, 'rgba(255,0,0,0)'); lg.addColorStop(1, `rgba(220,20,20,${B.leakFlash})`); g.fillStyle = lg; g.fillRect(0, 0, CW, CH); }
}
function drawBoard(g, time) {
  const A = ARENAS[B.a], bx = BOARD.x0, by = BOARD.y0, bw = BOARD.x1 - BOARD.x0, bh = BOARD.y1 - BOARD.y0;
  // 外框（木框）
  g.fillStyle = 'rgba(0,0,0,.5)'; roundRect(g, bx - 10, by - 4, bw + 28, bh + 30, 26); g.fill();
  const fg = g.createLinearGradient(0, by, 0, by + bh); fg.addColorStop(0, '#8a5a30'); fg.addColorStop(1, '#4a2c14'); g.fillStyle = fg; roundRect(g, bx - 14, by - 14, bw + 28, bh + 28, 24); g.fill();
  g.strokeStyle = '#2a170a'; g.lineWidth = 3; g.stroke(); g.strokeStyle = 'rgba(255,210,150,.25)'; g.lineWidth = 1.5; roundRect(g, bx - 9, by - 9, bw + 18, bh + 18, 20); g.stroke();
  // 底板
  g.save(); roundRect(g, bx, by, bw, bh, 14); g.clip();
  g.fillStyle = tilePat(g, A.cell[0], A.cell[1], 0.5, '#5a544c'); g.fillRect(bx, by, bw, bh);
  g.fillStyle = 'rgba(20,14,10,.42)'; g.fillRect(bx, by, bw, bh); g.fillStyle = A.tint; g.fillRect(bx, by, bw, bh);
  // 路
  g.lineJoin = 'round'; g.lineCap = 'butt';
  g.beginPath(); g.moveTo(PATH[0][0], PATH[0][1] - 40); for (let i = 1; i < 4; i++) g.lineTo(PATH[i][0], PATH[i][1]); g.lineTo(PATH[3][0], PATH[3][1] - 40);
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = PW + 12; g.stroke();
  g.strokeStyle = tilePat(g, A.path[0], A.path[1], 0.42, '#7a6448'); g.lineWidth = PW; g.stroke();
  g.strokeStyle = 'rgba(255,230,180,.10)'; g.lineWidth = 2; g.setLineDash([6, 10]); g.lineDashOffset = -time * 30; g.stroke(); g.setLineDash([]);
  // 方向箭頭
  g.fillStyle = 'rgba(255,240,200,.18)';
  for (let s = 60; s < PATHLEN - 40; s += 120) { const p = pathPos(s), a = p[2] === 0 ? Math.PI / 2 : p[2] === 1 ? 0 : -Math.PI / 2; g.save(); g.translate(p[0], p[1]); g.rotate(a); g.beginPath(); g.moveTo(8, 0); g.lineTo(-6, -7); g.lineTo(-6, 7); g.fill(); g.restore(); }
  g.restore();
  // 格子
  for (let i = 0; i < COLS * ROWS; i++) {
    const [x, y] = cellXY(i), h = CELL / 2 - 6;
    g.fillStyle = 'rgba(0,0,0,.35)'; roundRect(g, x - h, y - h, h * 2, h * 2, 10); g.fill();
    g.strokeStyle = 'rgba(255,225,170,.16)'; g.lineWidth = 1.5; roundRect(g, x - h + 2, y - h + 2, h * 2 - 4, h * 2 - 4, 8); g.stroke();
    g.fillStyle = 'rgba(255,225,170,.12)'; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.arc(x + dx * (h - 7), y + dy * (h - 7), 2, 0, 7); g.fill(); }
  }
  // 入口與終點
  const fr = Math.floor(time * 8) % 4;
  if (!drawFx(g, 'fx_portal_spin_' + fr, PATH[0][0], PATH[0][1] + 6, 70, 0.9, 0, true)) { g.fillStyle = '#7a40c0'; g.beginPath(); g.arc(PATH[0][0], PATH[0][1] + 6, 26, 0, 7); g.fill(); }
  g.save(); g.translate(PATH[3][0], PATH[3][1] + 4);
  g.fillStyle = B.leakFlash > 0 ? '#ff4040' : '#c0303a'; g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-26, -6, -14, -26, 0, -12); g.bezierCurveTo(14, -26, 26, -6, 0, 12); g.fill();
  g.strokeStyle = '#ffd0c0'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(B.lives, 0, -4); g.restore();
  g.fillStyle = 'rgba(255,240,210,.75)'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center';
  g.fillText('入口', PATH[0][0], PATH[0][1] - 32); g.fillText('終點', PATH[3][0], PATH[3][1] - 26);
  drawTown(g, 'prop_flag_red', BOARD.x0 + 4, BOARD.y1 + 2, 34); drawTown(g, 'prop_flag_blue', BOARD.x1 - 4, BOARD.y1 + 2, 34);
}
function drawMob(g, m, time) {
  const [x, y, dir] = mobXY(m), sz = m.size * (m.k === 'child' && m.gen === 2 ? 0.8 : 1);
  const a = m.dead ? Math.max(0, 1 - m.dead / 0.6) : 1;
  g.fillStyle = `rgba(0,0,0,${0.35 * a})`; g.beginPath(); g.ellipse(x, y + (m.fly ? 18 : 0) + 2, sz * 0.32, sz * 0.12, 0, 0, 7); g.fill();
  if (m.boss && !m.dead) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.35 + Math.sin(time * 5) * 0.12; g.fillStyle = m.rage ? '#ff5020' : '#a050ff'; g.beginPath(); g.ellipse(x, y + 2, sz * 0.55, sz * 0.2, 0, 0, 7); g.fill(); g.restore(); }
  const tint = m.slowT > 0 ? '#60c8ff' : Object.keys(m.poison).length ? '#80ff40' : m.rage ? '#ff4020' : null;
  const act = m.dead ? 'death' : 'walk', f = m.dead ? Math.floor(m.dead / 0.1) : Math.floor(m.f) % 8;
  drawSpr(g, m.key, act, f, dir, x, y, sz, false, m.flash, tint, a);
  if (m.dead) return;
  // 血條
  const w = m.boss ? 64 : m.k === 'elite' ? 40 : 30, hy = y - sz * 0.95 - 4;
  g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x - w / 2 - 1, hy - 1, w + 2, m.boss ? 7 : 5);
  g.fillStyle = m.boss ? '#ff4a4a' : m.k === 'elite' ? '#ffb030' : '#e04848'; g.fillRect(x - w / 2, hy, w * clamp(m.hp / m.mhp, 0, 1), m.boss ? 5 : 3);
  const tag = MOBK[m.k].tag; if (tag) { g.font = 'bold 9px sans-serif'; g.textAlign = 'center'; g.fillStyle = m.k === 'armor' ? '#c8d8ff' : m.k === 'fly' ? '#b0f0ff' : m.k === 'fast' ? '#ffe070' : '#ffb030'; g.fillText(tag, x, hy - 3); }
}
function drawShot(g, s, time) {
  const f = Math.floor(time * 12) % 4;
  if (s.kind === 'arrow') { if (!drawFx(g, 'fx_projectile_arrow_0', s.x, s.y, 26, 1, s.ang || 0)) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - Math.cos(s.ang || 0) * 12, s.y - Math.sin(s.ang || 0) * 12); g.stroke(); } return; }
  if (s.kind === 'fire') { if (!drawFx(g, 'fx_projectile_fireball_' + f, s.x, s.y, 34, 1, s.ang || 0, true)) { g.fillStyle = '#ff8030'; g.beginPath(); g.arc(s.x, s.y, 7, 0, 7); g.fill(); } return; }
  const c = s.kind === 'ice' ? '#a8ecff' : '#9ee23e';
  g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, 11); gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(s.x, s.y, 11, 0, 7); g.fill(); g.restore();
}
function drawFxLayer(g, time) {
  for (const b of FX.b) { const k = b.t / b.l; g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * (0.5 + k * 0.6)); gr.addColorStop(0, `rgba(255,240,180,${1 - k})`); gr.addColorStop(0.5, `rgba(255,120,30,${0.8 * (1 - k)})`); gr.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(b.x, b.y, b.r * (0.5 + k * 0.6), 0, 7); g.fill(); g.restore(); }
  for (const r of FX.r) { const k = r.t / r.l; g.strokeStyle = r.c; g.globalAlpha = 1 - k; g.lineWidth = 4 * (1 - k) + 1; g.beginPath(); g.arc(r.x, r.y, r.r * (0.3 + k * 0.8), 0, 7); g.stroke(); g.globalAlpha = 1; }
  for (const s of FX.s) { const k = s.t / s.l; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = s.c; g.globalAlpha = 1 - k; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const a = s.a + i * 1.256, r0 = 3 + k * 6, r1 = 8 + k * 14; g.beginPath(); g.moveTo(s.x + Math.cos(a) * r0, s.y + Math.sin(a) * r0); g.lineTo(s.x + Math.cos(a) * r1, s.y + Math.sin(a) * r1); g.stroke(); } g.restore(); }
  for (const f of FX.f) { const k = f.t / f.l; if (!drawFx(g, 'fx_crit_flash_' + Math.min(2, Math.floor(k * 3)), f.x, f.y, 70, 1 - k * 0.5, 0, true)) { g.fillStyle = `rgba(255,230,120,${1 - k})`; g.beginPath(); g.arc(f.x, f.y, 20 + k * 20, 0, 7); g.fill(); } }
  for (const p of FX.p) { g.globalAlpha = 1 - p.t / p.l; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const t of FX.t) { const k = t.t / t.l, sc = k < 0.15 ? 0.6 + k / 0.15 * 0.6 : 1.2 - Math.min(0.2, (k - 0.15)); g.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; g.font = `900 ${t.sz * sc}px "Noto Sans TC",sans-serif`; g.lineWidth = 3.5; g.strokeStyle = 'rgba(20,10,0,.85)'; g.strokeText(t.s, t.x, t.y - k * 28); g.fillStyle = t.c; g.fillText(t.s, t.x, t.y - k * 28); }
  g.globalAlpha = 1;
}

// ================= 介面 =================
const $ = id => document.getElementById(id);
function show(id) { for (const s of document.querySelectorAll('.scr')) s.classList.toggle('on', s.id === id); }
function fxToast(s) { if (SIM) return; const d = document.createElement('div'); d.className = 'toast'; d.textContent = s; const box = $('toasts'); box.appendChild(d); while (box.children.length > 3) box.firstChild.remove(); setTimeout(() => d.remove(), 2100); }
function modal(html, cls) { const m = $('mbox'); m.className = 'mbox ' + (cls || ''); m.innerHTML = html; $('modal').classList.add('on'); return m; }
function closeModal() { $('modal').classList.remove('on'); }
function statRows(k, lvl, cmp) {
  const a = uStats(k, 1, lvl, 1), b = cmp ? uStats(k, 1, lvl + 1, 1) : null, U = UNITS[k], rows = [];
  const R = (n, f, unit) => rows.push(`<tr><td>${n}</td><td>${f(a)}${unit || ''}${b ? ` <span class="up">→ ${f(b)}${unit || ''}</span>` : ''}</td></tr>`);
  if (U.dmg) R('傷害（1 階）', s => fmt(s.dmg));
  if (U.cd && k !== 'mine') R('攻擊間隔', s => s.cd.toFixed(1), ' 秒');
  if (U.splash) R('爆炸範圍', s => s.splash);
  if (U.slow) R('緩速', s => Math.round(s.slow * 100), '%');
  if (U.dot) R('每秒毒傷', s => fmt(s.dot));
  if (U.mana) R('每 5 秒魔力', s => s.mana);
  if (U.chain) R('彈跳次數', s => s.chain);
  if (U.buff) R('相鄰攻速', s => '+' + Math.round(s.buff * 100), '%');
  if (U.crit) R('暴擊', () => '25% ×3');
  rows.push(`<tr><td>合成升階</td><td>每升 1 階 ${k === 'mine' ? '產量增加' : k === 'drum' ? '增益增加' : '傷害 ×2.3'}</td></tr>`);
  return rows.join('');
}
// ---------- 大廳 ----------
function renderLobby() {
  const L = $('lobby'); const sel = S.sel, A = ARENAS[sel], locked = sel > S.arena;
  const nC = S.chests.length;
  L.innerHTML = `<div class="col">
  <div class="top"><div class="title"><b>銀月棋盤</b><span>合成塔防・原型 F</span></div>
  <div class="pill">${iconHTML('gold_hud', 22)}<span id="goldV">${fmt(S.gold)}</span></div>
  <button class="ibtn" id="btnHelp">?</button><button class="ibtn" id="btnMute">${S.mute ? '🔇' : '🔊'}</button></div>
  ${nC ? `<button class="chestbtn" id="btnChest"><span style="font-size:26px">🎁</span>開啟寶箱（${nC}）<span style="margin-left:auto;font-size:13px">${CHESTS[S.chests[0].t].n}</span></button>` : ''}
  <div class="panel"><div class="arena"><button class="nav" id="arPrev" ${sel <= 0 ? 'disabled' : ''}>‹</button>
    <div class="mid"><div class="as">第 ${sel + 1} 競技場　<span class="stars">${'★'.repeat(sel + 1)}${'☆'.repeat(ARENAS.length - sel - 1)}</span></div><div class="an">${A.n}</div></div>
    <button class="nav" id="arNext" ${sel >= ARENAS.length - 1 ? 'disabled' : ''}>›</button></div>
    <canvas id="arenaArt" width="900" height="240"></canvas>
    <div class="rw"><span>敵人血量 ×${A.hp}</span><span>20 波・4 個首領</span><span>${S.best[sel] >= 21 ? '✔ 已通關' : S.best[sel] ? '最佳：第 ' + S.best[sel] + ' 波' : '未挑戰'}</span></div>
    <div class="rw"><span>勝利：${iconHTML('gold_hud', 14)} ${A.gold}${S.best[sel] >= 21 ? '' : '（首通 ×2）'}＋${CHESTS[A.chest].n}</span>${A.unlock && !S.unlocked.includes(A.unlock) ? `<span>首通解鎖：<b>${UNITS[A.unlock].n}</b></span>` : ''}</div>
    <button class="big" id="btnPlay" ${locked ? 'disabled' : ''}>${locked ? '🔒 先通關上一個競技場' : '開　戰'}</button>
  </div>
  <div class="panel"><h3>我的牌組<small>戰鬥中只會召喚這 5 種</small></h3><div class="deck" id="deck"></div></div>
  <div class="panel"><h3>收藏<small>點卡片看詳情、升級、換進牌組</small></h3><div class="coll" id="coll"></div></div>
  <div class="panel help"><b>小提示</b>：卡片升級是永久加成，後面的競技場越來越硬，打不過就回來升級卡片。失敗時只要撐過 6 波，也能拿到一個小寶箱。</div>
  </div>`;
  const deck = $('deck'); S.deck.forEach(k => deck.appendChild(cardEl(k)));
  const coll = $('coll'); UNIT_ORDER.forEach(k => coll.appendChild(cardEl(k, true)));
  $('arPrev').onclick = () => { S.sel = Math.max(0, S.sel - 1); writeSave(); sfx('click'); renderLobby(); };
  $('arNext').onclick = () => { S.sel = Math.min(ARENAS.length - 1, S.sel + 1); writeSave(); sfx('click'); renderLobby(); };
  $('btnPlay').onclick = () => { sfx('click'); startBattle(S.sel); };
  $('btnMute').onclick = () => { S.mute = S.mute ? 0 : 1; writeSave(); renderLobby(); };
  $('btnHelp').onclick = () => showHelp();
  if (nC) $('btnChest').onclick = () => openChestFlow();
  drawArenaArt();
}
function drawArenaArt() {
  const c = $('arenaArt'), g = c.getContext('2d'), A = ARENAS[S.sel];
  g.fillStyle = tilePat(g, A.path[0], A.path[1], 1, '#5a4a38'); g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = 'rgba(10,6,4,.45)'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = A.tint; g.fillRect(0, 0, c.width, c.height);
  const keys = [A.mob[0], A.fast, A.armor, A.fly, A.mob[1]], bk = [5, 10, 15, 20];
  keys.forEach((k, i) => drawSpr(g, k, 'idle', 0, 0, 70 + i * 80, 215, 90, false, 0, null, 0.85));
  bk.forEach((w, i) => { drawSpr(g, BOSS[w].key, 'idle', 0, 0, 500 + i * 105, 225, 150, false, 0, S.sel > S.arena ? '#000' : null, 1); });
  g.fillStyle = 'rgba(255,230,190,.9)'; g.font = 'bold 22px sans-serif'; g.fillText('小怪', 14, 30); g.fillText('首領', 470, 30);
  if (S.sel > S.arena) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('🔒', c.width / 2, c.height / 2 + 14); g.textAlign = 'left'; }
}
function cardEl(k, coll) {
  const U = UNITS[k], c = S.cards[k], un = S.unlocked.includes(k), d = document.createElement('button');
  d.className = 'card' + (un ? '' : ' lock') + (un && canUpgrade(k) ? ' up' : '') + (coll && S.deck.includes(k) ? ' indeck' : '');
  d.style.setProperty('--rc', RAR[U.rar].c);
  d.appendChild(tokenCanvas(k, 0, coll ? 54 : 50, 0));
  const need = cardNeed(k, c.lvl), full = c.lvl >= CARD_MAX;
  const unlockA = ARENAS.findIndex(a => a.unlock === k);
  d.insertAdjacentHTML('beforeend', `<span class="lv">${un ? 'Lv' + c.lvl : ''}</span><div class="nm">${U.n}</div>` + (un ? `<div class="bar ${c.n >= need ? 'full' : ''}"><i style="width:${full ? 100 : Math.min(100, c.n / need * 100)}%"></i></div><div class="cnt">${full ? '滿級' : c.n + '/' + need}</div>` : `<div class="cnt">通關第 ${unlockA + 1} 場解鎖</div>`));
  d.onclick = () => { sfx('click'); showCard(k); };
  return d;
}
function showCard(k, slotPick) {
  const U = UNITS[k], c = S.cards[k], un = S.unlocked.includes(k), full = c.lvl >= CARD_MAX, need = cardNeed(k, c.lvl), gold = cardGold(k, c.lvl);
  const m = modal(`<div class="det"><div class="tk" id="dTok"></div><h2 style="font-size:22px">${U.n} <small style="font-size:13px;color:${RAR[U.rar].c};text-shadow:0 1px 0 #000">${RAR[U.rar].n}</small></h2>
    <div style="font-size:13px;font-weight:900;color:#8a4a10">${U.role}　${un ? 'Lv ' + c.lvl : '未解鎖'}</div><p>${U.desc}</p>
    <table>${statRows(k, c.lvl, un && !full)}</table>
    ${un ? `<div style="font-size:12px">卡片 ${c.n} / ${full ? '—' : need}　${full ? '已滿級' : '升級需要 ' + gold + ' 金幣'}</div>` : ''}
    <div id="slotArea"></div>
    <div class="btns"><button id="dClose">關閉</button>${un ? `<button id="dDeck" ${S.deck.includes(k) ? 'disabled' : ''}>${S.deck.includes(k) ? '已在牌組' : '放入牌組'}</button><button class="pri" id="dUp" ${canUpgrade(k) ? '' : 'disabled'}>升級</button>` : ''}</div></div>`);
  m.querySelector('#dTok').appendChild(tokenCanvas(k, 0, 96));
  $('dClose').onclick = () => { closeModal(); renderLobby(); };
  if (!un) return;
  $('dUp').onclick = () => { if (upgradeCard(k)) { sfx('power'); showCard(k); fxToast(`${U.n} 升到 Lv${S.cards[k].lvl}！`); } };
  $('dDeck').onclick = () => {
    const sa = $('slotArea'); sa.innerHTML = '<p><b>選擇要換掉的牌組位置：</b></p><div class="slots"></div>'; const sl = sa.querySelector('.slots');
    S.deck.forEach((dk, i) => { const e = cardEl(dk); e.onclick = () => { S.deck[i] = k; writeSave(); sfx('card'); closeModal(); renderLobby(); fxToast(`${U.n} 放入牌組`); }; sl.appendChild(e); });
  };
}
function showHelp() {
  modal(`<h2>怎麼玩</h2><p style="text-align:left">① 按 <b>召喚</b> 花魔力，在空格放一顆隨機棋子（來自你的 5 張牌組）。每次召喚會越來越貴。<br>
  ② 把<b>同圖案、同點數</b>的兩顆棋子拖在一起 → 合成成<b>高一階</b>的棋子，但種類<b>隨機</b>！點數越多越強（每階傷害 ×2）。<br>
  ③ 棋子會自動攻擊。怪物走到終點就扣生命，生命歸零就輸了。首領走到終點直接失敗。<br>
  ④ 下方小卡片可以花魔力<b>強化</b>該種類的全部棋子（Lv1→5）。<br>
  ⑤ 撐過 20 波就勝利，拿金幣和寶箱，寶箱的卡片能永久升級棋子。</p>
  <div class="btns"><button class="pri" id="hOk">知道了</button></div>`);
  $('hOk').onclick = closeModal;
}
// ---------- 寶箱 ----------
function openChestFlow() {
  if (!S.chests.length) { renderLobby(); return; }
  const c = S.chests[0], C = CHESTS[c.t];
  const m = modal(`<h2>${C.n}${c.small ? '（小）' : ''}</h2><p id="cTip">點寶箱打開</p><div class="chest shake" id="chest" style="--cc:linear-gradient(${C.c},${shade(C.c, 0.55)});--cg:${C.glow}"><div class="base"></div><div class="lid"></div><div class="lock"></div></div><div id="rv"></div><div class="btns" id="cBtns" style="display:none"></div>`);
  let opened = false;
  $('chest').onclick = () => {
    if (opened) return; opened = true; S.chests.shift(); const res = rollChest(c);
    $('cTip').style.visibility = 'hidden'; const ch = $('chest'); ch.classList.remove('shake'); ch.classList.add('open'); sfx('open');
    const rv = $('rv'); rv.innerHTML = `<div class="rew"><div>${iconHTML('gold_hud', 18)} +${res.gold}</div></div><div class="reveal" id="rvg"></div>`;
    const grid = $('rvg'); let i = 0;
    const next = () => {
      if (i >= res.list.length) { const b = $('cBtns'); b.style.display = 'flex'; b.innerHTML = `${S.chests.length ? '<button class="pri" id="cMore">再開一個（' + S.chests.length + '）</button>' : ''}<button ${S.chests.length ? '' : 'class="pri"'} id="cOk">收下</button>`; $('cOk').onclick = () => { closeModal(); renderLobby(); }; if (S.chests.length) $('cMore').onclick = openChestFlow; return; }
      const e = res.list[i++], U = UNITS[e.k], cc = S.cards[e.k], need = cardNeed(e.k, cc.lvl), d = document.createElement('div');
      d.className = 'rc'; d.style.setProperty('--rc', RAR[U.rar].c); d.appendChild(tokenCanvas(e.k, 0, 50));
      d.insertAdjacentHTML('beforeend', `<div class="n">×${e.n}</div><div class="nm">${U.n}</div><div class="rr">${RAR[U.rar].n}</div>${cc.lvl < CARD_MAX ? `<div class="cnt" style="font-size:10px">${cc.n}/${need}</div>` : ''}${canUpgrade(e.k) ? '<div class="ok">可升級！</div>' : ''}`);
      d.firstChild.style.margin = '0 auto'; grid.appendChild(d); sfx(U.rar >= 2 ? 'rare' : 'card'); setTimeout(next, U.rar >= 2 ? 650 : 380);
    };
    setTimeout(next, 450);
  };
}
// ---------- 戰鬥 HUD ----------
let PU_EL = {};
function buildCtrl() {
  const box = $('pus'); box.innerHTML = ''; PU_EL = {};
  for (const k of S.deck) {
    const d = document.createElement('button'); d.className = 'pu'; d.appendChild(tokenCanvas(k, 0, 34));
    d.insertAdjacentHTML('beforeend', `<b>Lv1</b><div class="c"></div>`); d.onclick = () => powerUp(k);
    box.appendChild(d); PU_EL[k] = d;
  }
  $('manaIc').innerHTML = iconHTML('diamond_hud', 26); resize();
}
let HUDK = '';
function uiHud() {
  if (SIM || !B) return;
  const cost = summonCost(), nb = [5, 10, 15, 20].find(w => w > B.wave || (w === B.wave && B.mobs.some(m => m.boss && !m.dead)));
  const bossM = B.mobs.find(m => m.boss && !m.dead);
  const key = [Math.floor(B.mana), B.wave, B.lives, cost, JSON.stringify(B.pu), !!bossM, emptyCells().length].join('|');
  if (bossM) { $('bossBar').style.visibility = 'visible'; $('bossName').textContent = `${bossM.boss.n}　${bossM.boss.desc}`; $('bossHp').style.width = (bossM.hp / bossM.mhp * 100).toFixed(1) + '%'; }
  else $('bossBar').style.visibility = 'hidden';
  if (key === HUDK) return; HUDK = key;
  $('manaV').textContent = fmt(B.mana);
  $('waveBox').innerHTML = `第 ${Math.max(1, B.wave)} / ${WAVES} 波<small>${bossM ? '⚠ 首領戰！' : nb ? (nb === B.wave + 1 || (BOSS[B.wave + 1]) ? '⚠ 下一波是首領' : `首領：第 ${nb} 波`) : '最終波'}</small>`;
  $('lifeBox').textContent = '♥ ' + Math.max(0, B.lives);
  $('sumCost').innerHTML = iconHTML('diamond_hud', 14) + cost;
  $('btnSummon').classList.toggle('no', B.mana < cost || !emptyCells().length);
  for (const k in PU_EL) { const l = B.pu[k], el = PU_EL[k], mx = l >= PU_MAX; el.querySelector('b').textContent = 'Lv' + l; el.querySelector('.c').innerHTML = mx ? 'MAX' : iconHTML('diamond_hud', 11) + PU_COST[l - 1]; el.classList.toggle('no', !mx && B.mana < PU_COST[l - 1]); el.classList.toggle('max', mx); }
}
function uiBossIntro(bd) {
  if (SIM) return; const bn = $('banner'); $('bannerT').textContent = bd.n; $('bannerD').textContent = bd.desc;
  const c = $('bannerCv'), g = c.getContext('2d'); g.clearRect(0, 0, 360, 360); g.imageSmoothingQuality = 'high'; drawSpr(g, bd.key, 'idle', 0, 0, 180, 330, 300, false, 0, null, 1);
  
}
function uiResult() {
  const r = B.result, win = r.win, tot = Object.values(B.dmgBy).reduce((a, b) => a + b, 0) || 1;
  const tot2 = S.deck.filter(k => k !== 'mine').reduce((a, k) => a + (B.dmgBy[k] || 0), 0) || 1;
  const rows = S.deck.map(k => [k, B.dmgBy[k] || 0]).sort((a, b) => (a[0] === 'mine') - (b[0] === 'mine') || b[1] - a[1]).map(([k, v]) => k === 'mine' ? `<div class="r">${tokenCanvas(k, 0, 22).outerHTML}<span style="width:56px">${UNITS[k].n}</span><div class="bb" style="background:none;height:auto;font-size:11px;color:#7a5a20">產生魔力</div><span style="width:44px;text-align:right;color:#2a70a0">+${fmt(v)}</span></div>` : `<div class="r">${tokenCanvas(k, 0, 22).outerHTML}<span style="width:56px">${UNITS[k].n}</span><div class="bb"><i style="width:${v / tot2 * 100}%;background:${UNITS[k].col}"></i></div><span style="width:44px;text-align:right">${fmt(v)}</span></div>`).join('');
  const m = modal(`<h2>${win ? '勝　利！' : '失　敗'}</h2><div class="stat"><span>${win ? '守住 20 波' : '倒在第 ' + r.wave + ' 波'}</span><span>擊殺 ${B.kills}</span><span>合成 ${B.merges} 次</span></div>
   <div class="dmg"><b>傷害統計</b>${rows}</div>
   <div class="rew"><div>${iconHTML('gold_hud', 20)} +${r.gold}${r.first ? '（首通加倍）' : ''}</div>${r.chest >= 0 ? `<div>🎁 ${CHESTS[r.chest].n}${r.small ? '（小）' : ''}</div>` : ''}</div>
   ${r.next ? `<div class="rew"><div>解鎖第 ${B.a + 2} 競技場：${ARENAS[B.a + 1].n}</div></div>` : ''}${r.unlock ? `<div class="rew"><div style="background:rgba(160,100,255,.2)">新單位解鎖：<b>${UNITS[r.unlock].n}</b></div></div>` : ''}
   ${!win && r.chest < 0 ? '<p>撐過 6 波就能拿到小寶箱。</p>' : ''}${!win && B.a > 0 ? '<p>敵人太硬？回大廳用寶箱的卡片升級棋子。</p>' : ''}
   <div class="btns"><button id="rLobby">返回大廳</button>${r.chest >= 0 ? '<button class="pri" id="rChest">開寶箱</button>' : `<button class="pri" id="rAgain">再戰一次</button>`}</div>`, win ? 'k-win' : 'k-lose');
  const order = S.deck.map(k => [k, B.dmgBy[k] || 0]).sort((a, b) => (a[0] === 'mine') - (b[0] === 'mine') || b[1] - a[1]);
  m.querySelectorAll('.dmg canvas').forEach((c, i) => { const k = order[i][0]; const g = c.getContext('2d'); const d = Math.min(2, devicePixelRatio || 1); g.setTransform(d, 0, 0, d, 0, 0); drawToken(g, k, 0, 11, 10, 9); });
  $('rLobby').onclick = () => { closeModal(); toLobby(); };
  if ($('rChest')) $('rChest').onclick = () => { closeModal(); toLobby(); openChestFlow(); };
  if ($('rAgain')) $('rAgain').onclick = () => { closeModal(); startBattle(B.a); };
}
// ---------- 教學提示 ----------
function uiHint() {
  if (!B || S.tut >= 3 || B.state !== 'play') { $('hint').style.display = 'none'; return; }
  let t = '';
  const units = B.cells.filter(Boolean).length, pair = findPair();
  if (S.tut === 0) t = units < 2 ? '👇 點「召喚」放出棋子，棋子會自動攻擊怪物' : (S.tut = 1, '');
  if (S.tut === 1) t = pair ? '✋ 把兩顆「同圖案、同點數」的棋子拖在一起合成！' : '繼續召喚，湊出一樣的兩顆棋子';
  if (S.tut === 2) t = '合成後點數 +1、種類隨機！下方小卡片可以強化同種棋子';
  const h = $('hint'); h.textContent = t; h.style.display = t ? 'block' : 'none'; h.style.bottom = (LAY.bot + 8) + 'px';
}
function findPair() { for (let i = 0; i < B.cells.length; i++) for (let j = i + 1; j < B.cells.length; j++) if (canMerge(i, j)) return [i, j]; return null; }

// ================= 主程式 =================
let DRAG = null, LAST = 0, PAUSED = false, TUT_T = 0, ERRS = [];
function startBattle(a) {
  newBattle(a); for (const k in FX) FX[k] = [];
  show('battle'); buildCtrl(); HUDK = ''; uiHud(); PAUSED = false; $('btnSpeed').textContent = '×' + S.speed;
  if (!S.tut) fxToast('撐過 20 波就勝利！');
}
function toLobby() { B = null; DRAG = null; $('tip').style.display = 'none'; show('lobby'); renderLobby(); }
function cellAt(sx, sy) { const [x, y] = toWorld(sx, sy); const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL); if (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS) return -1; const [ux, uy] = cellXY(cy * COLS + cx); return Math.hypot(x - ux, y - uy) < CELL * 0.48 ? cy * COLS + cx : -1; }
function showTip(i, sx, sy) {
  const u = B.cells[i], st = statsOf(u), U = UNITS[u.type], tip = $('tip');
  let line = U.dmg ? `傷害 ${fmt(st.dmg)}・每 ${st.cd.toFixed(1)} 秒` : u.type === 'mine' ? `每 5 秒 +${st.mana} 魔力` : `相鄰攻速 +${Math.round(st.buff * 100)}%`;
  if (st.slow) line += `<br>緩速 ${Math.round(st.slow * 100)}%`; if (st.dot) line += `<br>每秒毒傷 ${fmt(st.dot)}`; if (st.chain) line += `<br>彈跳 ${st.chain} 次`; if (U.splash) line += `<br>爆炸範圍 ${st.splash}`;
  tip.innerHTML = `<b>${U.n}・${u.rank} 階</b>　<span style="color:#d8b888">${U.role}</span><br>${line}<br><span style="color:#a89070">強化 Lv${B.pu[u.type]}・卡片 Lv${S.cards[u.type].lvl}</span>${u.rank < MAX_RANK ? '<br><span style="color:#ffe080">拖到同樣的棋子上合成</span>' : ''}`;
  tip.style.display = 'block'; tip.style.left = clamp(sx - 100, 6, CW - 226) + 'px'; tip.style.top = Math.max(6, sy - tip.offsetHeight - 40) + 'px';
  clearTimeout(showTip.t); showTip.t = setTimeout(() => tip.style.display = 'none', 2600);
}
function bindInput() {
  CV.addEventListener('pointerdown', e => {
    if (!B || B.state !== 'play' || PAUSED) return; const i = cellAt(e.clientX, e.clientY); if (i < 0 || !B.cells[i]) return;
    DRAG = { i, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, on: false, id: e.pointerId, uid: B.cells[i].id }; try { CV.setPointerCapture(e.pointerId); } catch (er) { }
  });
  CV.addEventListener('pointermove', e => { if (!DRAG || e.pointerId !== DRAG.id) return; DRAG.x = e.clientX; DRAG.y = e.clientY; if (!DRAG.on && Math.hypot(DRAG.x - DRAG.sx, DRAG.y - DRAG.sy) > 8) { DRAG.on = true; $('tip').style.display = 'none'; } });
  const up = e => {
    if (!DRAG || e.pointerId !== DRAG.id) return; const d = DRAG; DRAG = null;
    if (!B || !B.cells[d.i] || B.cells[d.i].id !== d.uid) return;
    if (!d.on) { showTip(d.i, d.sx, d.sy); return; }
    const j = cellAt(e.clientX, e.clientY - 14 * CAM.z); const j2 = j >= 0 ? j : cellAt(e.clientX, e.clientY);
    if (j2 >= 0 && j2 !== d.i) { if (canMerge(d.i, j2)) merge(d.i, j2); else { fxToast(B.cells[j2] ? '要「同圖案、同點數」才能合成' : '棋子不能移動，只能合成'); sfx('deny'); } }
  };
  CV.addEventListener('pointerup', up); CV.addEventListener('pointercancel', e => { DRAG = null; });
  $('btnSummon').onclick = () => summon();
  $('btnSpeed').onclick = () => { S.speed = S.speed === 1 ? 2 : 1; writeSave(); $('btnSpeed').textContent = '×' + S.speed; sfx('click'); };
  $('btnPause').onclick = () => {
    if (!B || B.state !== 'play') return; PAUSED = true; sfx('click');
    modal(`<h2>暫停</h2><p>第 ${B.wave} 波・生命 ${B.lives}</p><div class="btns"><button id="pQuit">放棄（算失敗）</button><button class="pri" id="pGo">繼續</button></div><div class="btns"><button id="pHelp">怎麼玩</button></div>`);
    $('pGo').onclick = () => { closeModal(); PAUSED = false; };
    $('pHelp').onclick = () => { showHelp(); $('hOk').onclick = () => { closeModal(); PAUSED = false; }; };
    $('pQuit').onclick = () => { closeModal(); PAUSED = false; endBattle(false); };
  };
  window.addEventListener('keydown', e => {
    if (!B || B.state !== 'play') return;
    if (e.code === 'Space' || e.key === 's') { e.preventDefault(); summon(); }
    const n = parseInt(e.key); if (n >= 1 && n <= 5) powerUp(S.deck[n - 1]);
  });
  window.addEventListener('resize', () => { if (CV) resize(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && B && B.state === 'play' && !PAUSED) $('btnPause').click(); });
}
function frame(ts) {
  const now = ts / 1000, rdt = Math.min(0.05, LAST ? now - LAST : 0.016); LAST = now;
  if (B && $('battle').classList.contains('on')) {
    if (!PAUSED) {
      const dt = rdt * (B.state === 'play' ? S.speed : 1); const n = dt > 0.034 ? 2 : 1; for (let i = 0; i < n; i++) step(dt / n);
      fxUpdate(rdt);
      if (S.tut < 2 && B.merges > 0) { S.tut = 2; TUT_T = 7; writeSave(); }
      if (S.tut === 2) { TUT_T -= rdt; if (TUT_T <= 0) { S.tut = 3; writeSave(); } }
    }
    uiHud(); uiHint(); render(now);
    $('banner').classList.toggle('on', B.intro > 0 && B.state === 'play');
  }
  requestAnimationFrame(frame);
}
// ================= 測試與機器人（window.PF）=================
function botAct() { // 簡單策略：能召喚就召喚；滿了就合成最低階；有餘錢就強化
  if (B.state !== 'play') return;
  const em = emptyCells().length, cost = summonCost();
  {
    let best = null; for (let i = 0; i < B.cells.length; i++) for (let j = 0; j < B.cells.length; j++) if (canMerge(i, j)) { const r = B.cells[i].rank + (B.cells[i].type === 'mine' && B.wave > 12 ? -3 : 0); if (!best || r < best[0]) best = [r, i, j]; }
    if (best) { merge(best[1], best[2]); return; }
  }
  if (em && B.mana >= cost) { summon(); return; }
  let bt = null, bv = 0; for (const k of S.deck) { if (B.pu[k] >= PU_MAX) continue; let v = 0; for (const u of B.cells) if (u && u.type === k) v += rankMul(u.rank); if (v > bv) { bv = v; bt = k; } }
  if (bt && B.mana >= PU_COST[B.pu[bt] - 1] && (!em || PU_COST[B.pu[bt] - 1] < cost * 1.5)) powerUp(bt);
}
window.PF = {
  get S() { return S; }, get B() { return B; }, set(o) { Object.assign(S, o); writeSave(); renderLobby(); },
  start(a) { startBattle(a || 0); }, summon, merge, powerUp, toLobby, step, botAct, cellXY, toScreen(x, y) { return [x * CAM.z + CAM.x, y * CAM.z + CAM.y]; },
  sim(o) { // 無畫面模擬一場：{arena, lvl, deck, speed}
    o = o || {}; const keep = JSON.stringify(S); SIM = true;
    try {
      if (o.lvl) for (const k of UNIT_ORDER) S.cards[k].lvl = o.lvl; if (o.deck) S.deck = o.deck;
      newBattle(o.arena || 0); let t = 0, act = 0; const dt = 1 / 30; const tl = [];
      while (B.state === 'play' && t < 1800) { step(dt); t += dt; act += dt; if (act > (o.think || 0.4)) { act = 0; botAct(); } if (B.wave && tl.length < B.wave) tl.push(Math.round(t)); }
      const r = { win: B.state === 'win', wave: B.wave, lives: B.lives, t: Math.round(t), kills: B.kills, merges: B.merges, summons: B.summons, maxRank: Math.max(0, ...B.cells.filter(Boolean).map(u => u.rank)), dmg: Object.fromEntries(Object.entries(B.dmgBy).map(([k, v]) => [k, Math.round(v)])), tl };
      return r;
    } finally { SIM = false; S = JSON.parse(keep); B = null; }
  },
  errs: ERRS,
};
window.addEventListener('error', e => ERRS.push(String(e.message)));
function boot() {
  loadSave();
  if (Q.get('reset')) { S = defSave(); writeSave(); }
  CV = $('cv'); CTX = CV.getContext('2d'); buildWood(); bindInput();
  loadArt(() => { $('load').style.display = 'none'; show('lobby'); renderLobby(); if (!S.tut && !S.wins && !S.losses) showHelp(); requestAnimationFrame(frame); }, p => { $('loadBar').style.width = (p * 100) + '%'; });
}
boot();

})();
