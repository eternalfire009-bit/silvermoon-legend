'use strict';
(() => {
// ================= 設定與工具 =================
const Q = new URLSearchParams(location.search);
const FAST = Q.get('fast') === '1';              // 除錯：掛機時間 ×3、每關所需擊殺減半
const TS = FAST ? 3 : 1;
const SAVE_KEY = 'proto-c-save-v1';
const ART_BASE = '../assets/art-preview/';
const YS = 0.72;                                  // 地面座標轉螢幕的 y 壓縮（偽俯視角）
const OFFLINE_CAP = 8 * 3600;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const rint = (a, b) => Math.floor(rnd(a, b + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const lerp = (a, b, t) => a + (b - a) * t;
function fmt(n) {
  n = Math.floor(n); if (n < 10000) return String(n);
  for (const [v, s] of [[1e12, '兆'], [1e8, '億'], [1e4, '萬']]) if (n >= v) { const x = n / v; return (x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2)) + s; }
  return String(n);
}
function fmtDur(s) { s = Math.floor(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h > 0 ? `${h} 小時 ${m} 分` : m > 0 ? `${m} 分 ${s % 60} 秒` : `${s} 秒`; }

// 關卡（每 8 關循環一次區域，數值持續成長）
const AREAS = [
  { n: '荒野廢墟', mobs: ['8', '9', '27'], tint: 'rgba(60,34,12,.20)', boss: { spr: '16', name: '灰爪巨熊', h: 118, pats: ['slam', 'charge'], col: '#d8b88a', shot: 'fire', say: '吼——！' } },
  { n: '蛛網密林', mobs: ['27', '9', '49'], tint: 'rgba(20,50,24,.28)', boss: { spr: '27', name: '毒蛛女王', h: 112, pats: ['rain', 'charge', 'summon'], col: '#9ad870', shot: 'magic', say: '來當我的獵物吧' } },
  { n: '碎石峽谷', mobs: ['22', '49', '31'], tint: 'rgba(60,60,70,.22)', boss: { spr: '22', name: '石翼領主', h: 120, pats: ['slam', 'fan', 'rain'], col: '#b8c0d0', shot: 'magic', say: '擅闖者，粉碎！' } },
  { n: '熔岩荒原', mobs: ['25', '22', '41'], tint: 'rgba(90,24,8,.28)', boss: { spr: '25', name: '赤焰飛龍', h: 134, pats: ['fan', 'slam', 'rain'], col: '#ff8a4a', shot: 'fire', say: '燒成灰燼吧！' } },
  { n: '暗黑要塞', mobs: ['41', '54', '31'], tint: 'rgba(40,16,60,.28)', boss: { spr: '41', name: '暗黑騎士長', h: 124, pats: ['charge', 'slam', 'summon'], col: '#c08aff', shot: 'magic', say: '你不配站在這裡' } },
  { n: '霜凍之地', mobs: ['16', '17', '23'], tint: 'rgba(30,70,110,.26)', boss: { spr: '57', name: '冰霜巨人', h: 134, pats: ['slam', 'rain', 'fan'], col: '#9fdcff', shot: 'magic', say: '凍結吧……' } },
  { n: '冰龍巢穴', mobs: ['42', '17', '23'], tint: 'rgba(20,50,100,.30)', boss: { spr: '58', name: '霜牙冰龍', h: 138, pats: ['fan', 'rain', 'charge'], col: '#b8e8ff', shot: 'magic', say: '寒冬降臨' } },
  { n: '魔王之門', mobs: ['61', '41', '25'], tint: 'rgba(80,10,20,.30)', boss: { spr: '43', name: '烈炎龍王', h: 150, pats: ['slam', 'fan', 'charge', 'rain'], col: '#ff6a3a', shot: 'fire', say: '終焉之火——' } },
];
const MOB_H = { '8': 56, '9': 46, '16': 70, '17': 66, '23': 66, '22': 62, '25': 66, '27': 52, '31': 66, '41': 70, '42': 56, '43': 80, '49': 62, '54': 64, '57': 76, '58': 74, '61': 68 };
const areaOf = (s) => AREAS[(s - 1) % AREAS.length];

// 數值曲線（依模擬調整）
const CURVE = {
  mhp: s => 45 * Math.pow(1.8, s - 1),
  mgold: s => 5 * Math.pow(1.55, s - 1),
  mexp: s => 4 * Math.pow(1.45, s - 1),
  matk: s => 3.2 * Math.pow(1.5, s - 1),
  bhp: s => 7000 * Math.pow(1.45, s - 1) * (s === 1 ? 0.45 : 1),
  batk: s => 200 * Math.pow(1.33, s - 1) * (s === 1 ? 0.5 : 1),
  need: s => FAST ? (s === 1 ? 30 : 45) : (s === 1 ? 55 : 95),
};

// 強化項目
const UPS = [
  { id: 'atk', n: '攻擊力', ic: 'sk26', c0: 10, g: 1.15, max: 999, val: L => Math.floor(10 * (1 + 0.22 * L) * Math.pow(1.03, L)), f: v => fmt(v), d: '提高每次攻擊的傷害' },
  { id: 'hp', n: '生命值', ic: 'sk3', c0: 10, g: 1.15, max: 999, val: L => Math.floor(100 * (1 + 0.22 * L) * Math.pow(1.03, L)), f: v => fmt(v), d: '更能承受敵人與首領的攻擊' },
  { id: 'spd', n: '攻擊速度', ic: 'sk14', c0: 120, g: 1.22, max: 120, val: L => 1 + 0.03 * L, f: v => v.toFixed(2) + ' 倍', d: '攻擊得更快' },
  { id: 'crit', n: '暴擊率', ic: 'sk27', c0: 150, g: 1.2, max: 100, val: L => 0.05 + 0.006 * L, f: v => (v * 100).toFixed(1) + '%', d: '暴擊會跳出黃色大數字' },
  { id: 'cdmg', n: '暴擊傷害', ic: 'sk0', c0: 150, g: 1.2, max: 200, val: L => 1.5 + 0.05 * L, f: v => (v * 100).toFixed(0) + '%', d: '暴擊時造成的傷害倍率' },
  { id: 'ms', n: '移動速度', ic: 'sk18', c0: 100, g: 1.2, max: 50, val: L => 1 + 0.02 * L, f: v => (v * 100).toFixed(0) + '%', d: '首領戰閃躲更靈活' },
  { id: 'gold', n: '金幣加成', ic: 'sk15', c0: 200, g: 1.25, max: 200, val: L => 1 + 0.06 * L, f: v => '×' + v.toFixed(2), d: '擊殺與離線的金幣收益提高' },
];
const upCost = (u, L) => Math.floor(u.c0 * Math.pow(u.g, L));

// 裝備
const SLOTS = [
  { id: 'weapon', n: '武器', ic: 'sk26', stat: 'atk', names: ['鏽蝕短劍', '精鋼長劍', '銀月戰劍', '暗影裁決', '日蝕之刃'], base: 6 },
  { id: 'armor', n: '護甲', ic: 'sk35', stat: 'hp', names: ['破舊皮甲', '鐵鎖甲', '銀月板甲', '暗影重鎧', '不朽聖鎧'], base: 45 },
  { id: 'ring', n: '戒指', ic: 'sk15', stat: 'crit', names: ['銅環', '銀戒', '月石戒指', '夜影之戒', '王者之戒'], base: 0.01 },
  { id: 'boots', n: '戰靴', ic: 'sk18', stat: 'aspd', names: ['草繩靴', '皮革戰靴', '疾風靴', '暗影行者', '疾雷戰靴'], base: 0.02 },
];
const STATN = { atk: '攻擊', hp: '生命', crit: '暴擊率', aspd: '攻速' };
const RARS = [
  { n: '普通', c: '#d8d8d8', m: 1, fr: 'frame_white' }, { n: '優良', c: '#6fd06f', m: 1.7, fr: 'frame_green' },
  { n: '稀有', c: '#5aa9ff', m: 2.8, fr: 'frame_blue' }, { n: '史詩', c: '#c77dff', m: 4.6, fr: 'frame_purple' },
  { n: '傳說', c: '#ffc24a', m: 8, fr: 'frame_gold' },
];
function gearFmt(stat, v) { return stat === 'atk' || stat === 'hp' ? '+' + fmt(v) : '+' + (v * 100).toFixed(1) + '%'; }
function rollRar(w) { let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return i; } return 0; }
function makeGear(stage, rar, slotId) {
  const sl = slotId ? SLOTS.find(s => s.id === slotId) : pick(SLOTS);
  const k = sl.stat === 'atk' || sl.stat === 'hp' ? Math.pow(1.5, stage - 1) : 1;
  let v = sl.base * k * RARS[rar].m * rnd(0.9, 1.1);
  v = sl.stat === 'atk' || sl.stat === 'hp' ? Math.round(v) : Math.round(v * 1000) / 1000;
  return { slot: sl.id, rar, v, st: stage, name: sl.names[rar] };
}
const W_IDLE = [70, 22, 6.5, 1.3, 0.2], W_OFF = [45, 35, 15, 4.5, 0.5], W_BOSS = [0, 30, 48, 19, 3];

// ================= 存檔 =================
function defSave() {
  return { v: 1, gold: 30, lvl: 1, exp: 0, stage: 1, kills: 0, up: {}, gear: { weapon: null, armor: null, ring: null, boots: null }, allies: { elf: false, mage: false },
    chests: 0, last: 0, kps: 0, gps: 0, xps: 0, mute: false, log: [], stats: { wins: 0, losses: 0, kills: 0, best: 1 }, tab: 'up', mult: 1 };
}
let SV = defSave(), saveBroken = false;
function loadSave() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (s && s.v === 1) { const d = defSave(); SV = Object.assign(d, s); SV.gear = Object.assign(d.gear, s.gear || {}); SV.allies = Object.assign(d.allies, s.allies || {}); SV.stats = Object.assign(d.stats, s.stats || {}); if (!SV.up) SV.up = {}; if (!Array.isArray(SV.log)) SV.log = []; }
  } catch (e) { SV = defSave(); }
}
function writeSave() { try { SV.last = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(SV)); } catch (e) { } }
const upLv = (id) => SV.up[id] || 0;

// 由存檔算出角色數值
let ST = {};
function calcStats() {
  const g = (sl) => SV.gear[sl] ? SV.gear[sl].v : 0;
  const lm = 1 + 0.04 * (SV.lvl - 1);
  const o = {};
  o.atk = (UPS[0].val(upLv('atk')) + g('weapon')) * lm;
  o.hp = (UPS[1].val(upLv('hp')) + g('armor')) * lm;
  o.aspd = UPS[2].val(upLv('spd')) + g('boots');
  o.crit = Math.min(0.85, UPS[3].val(upLv('crit')) + g('ring'));
  o.cdmg = UPS[4].val(upLv('cdmg'));
  o.ms = UPS[5].val(upLv('ms'));
  o.goldM = UPS[6].val(upLv('gold'));
  o.rate = 1.15 * o.aspd;                                   // 掛機每秒攻擊次數
  o.dps = o.atk * o.rate * (1 + o.crit * (o.cdmg - 1));
  o.power = Math.round(o.dps * 3 + o.hp * 0.5);
  ST = o; return o;
}
const expNeed = (L) => Math.floor(30 * Math.pow(1.28, L - 1));

// ================= 音效（簡單 WebAudio，第一次互動後才啟動）=================
let AC = null; const lastSfx = {};
function unlockAudio() { if (AC) { if (AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
const SFXP = { hit: ['square', 200, 70, .07, .07], crit: ['sawtooth', 380, 90, .14, .11], coin: ['triangle', 900, 1400, .09, .08], boom: ['sawtooth', 140, 30, .45, .2], lvl: ['triangle', 440, 1100, .28, .14], warn: ['square', 330, 330, .14, .06], hurt: ['sawtooth', 160, 50, .18, .14], buy: ['triangle', 520, 880, .12, .1], swing: ['sine', 300, 140, .08, .05], open: ['triangle', 300, 900, .5, .16], win: ['triangle', 520, 1040, .6, .16] };
function sfx(t) {
  if (SV.mute || !AC || AC.state !== 'running') return; const now = performance.now(); if (now - (lastSfx[t] || 0) < 40) return; lastSfx[t] = now;
  const p = SFXP[t]; if (!p) return; const T = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = p[0]; o.frequency.setValueAtTime(p[1], T); o.frequency.exponentialRampToValueAtTime(Math.max(20, p[2]), T + p[3]);
  g.gain.setValueAtTime(p[4], T); g.gain.exponentialRampToValueAtTime(0.0001, T + p[3] + 0.04); o.connect(g); g.connect(AC.destination); o.start(T); o.stop(T + p[3] + 0.06);
}

// ================= 美術載入（沿用 b5-*.webp 圖集；失敗時改用簡單圖形）=================
const ATLAS = {"hero":{"knight":{"y":0,"cw":93,"ch":90,"cols":26,"ax":46.5,"ay":89.0,"s":0.5,"n":104,"hS":169},"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170},"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_arrow_rain_0":[914,0,128,128],"fx_arrow_rain_1":[1044,0,128,128],"fx_arrow_rain_2":[1174,0,128,128],"fx_arrow_rain_3":[1304,0,128,128],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_counter_barrier_0":[784,464,128,96],"fx_counter_barrier_1":[914,464,128,96],"fx_counter_barrier_2":[1044,464,128,96],"fx_counter_barrier_3":[1174,464,128,96],"fx_wind_shot_0":[1304,464,96,96],"fx_wind_shot_1":[1402,464,96,96],"fx_wind_shot_2":[1500,464,96,96],"fx_wind_shot_3":[1598,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_precision_0":[98,562,96,96],"fx_precision_1":[196,562,96,96],"fx_precision_2":[294,562,96,96],"fx_precision_3":[392,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_portal_spin_0":[1018,562,96,96],"fx_portal_spin_1":[1116,562,96,96],"fx_portal_spin_2":[1214,562,96,96],"fx_portal_spin_3":[1312,562,96,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"rock_snow":[1978,660,64,64],"rock_volcanic":[0,726,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_smith_smoke_0":[872,726,48,48],"fx_smith_smoke_1":[922,726,48,48],"fx_smith_smoke_2":[972,726,48,48],"fx_smith_smoke_3":[1022,726,48,48],"ground_marker":[1072,726,64,32],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32],"fx_projectile_magic_0":[1206,726,32,32],"fx_projectile_magic_1":[1240,726,32,32],"fx_projectile_magic_2":[1274,726,32,32],"fx_projectile_magic_3":[1308,726,32,32],"fx_water_splash_0":[1342,726,32,32],"fx_water_splash_1":[1376,726,32,32],"fx_water_splash_2":[1410,726,32,32],"fx_water_splash_3":[1444,726,32,32],"fx_aura_haste_0":[1478,726,64,24],"fx_aura_haste_1":[1544,726,64,24],"fx_aura_haste_2":[1610,726,64,24],"fx_aura_haste_3":[1676,726,64,24],"fx_projectile_arrow_0":[1742,726,48,16]},"town":{"tree_charred":[1408,222,96,128],"tree_desert":[1310,222,96,128],"prop_flag_red":[1832,1371,64,72],"prop_flag_blue":[1766,1371,64,72],"prop_fence_h":[1634,1371,64,72],"prop_fence_post":[1700,1371,64,72],"gate_chaos":[98,394,96,128],"gate_pride":[1800,222,96,128],"cave_chaos_temple":[0,222,300,170]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024}};
const IMG = {}, IMG_OK = {};
const ART_FILES = { hero: 'b5-heroes.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp', town: 'pv-town.webp' };
const ART_VER = { tile2: 21, town: 21 };
function loadArt(done, onProg) {
  const names = Object.keys(ART_FILES); let pend = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; buildGround(); done(); };
  const fin = () => { pend--; if (onProg) onProg((names.length - pend) / names.length); if (pend === 0) finish(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; fin(); };
    im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = new URL(ART_BASE + ART_FILES[n] + '?v=' + (ART_VER[n] || 24), document.baseURI).href;
  }
  setTimeout(() => { if (pend > 0) { pend = 0; finish(); } }, 15000);
}
// 精靈：dir 1 = 側面（朝右）。英雄 4 方向、怪物 3 方向（d3）
const SM = {};
for (const k in ATLAS.hero) SM[k] = Object.assign({ img: 'hero', d3: 0 }, ATLAS.hero[k]);
for (const k in ATLAS.mon) { const m = ATLAS.mon[k]; SM[k] = Object.assign({ img: 'm' + (m.g + 1) }, m); }
const ACT = { idle: [0, 4], walk: [16, 8], attack: [48, 6], hit: [72, 2], death: [80, 6] };
const ACTF = { idle: 6, walk: 12, attack: 14, hit: 10, death: 10 };
function frameIdx(sm, act, f) { const a = ACT[act], k = sm.d3 ? 0.75 : 1; return Math.round(a[0] * k) + a[1] + Math.min(a[1] - 1 - (act === 'idle' ? 0 : 0), f); }
// 繪製角色。h＝顯示尺度（約為身高 ×1.15）；left＝朝左；flash＝受擊白閃；fb＝後備顏色
function drawSpr(ctx, key, act, f, x, y, h, left, flash, alpha, fb, sq) {
  const sm = SM[key], im = sm && IMG_OK[sm.img] ? IMG[sm.img] : null;
  if (alpha !== undefined && alpha !== 1) ctx.globalAlpha = alpha;
  if (im) {
    const k = h / (sm.hS * sm.s), i = frameIdx(sm, act, f), sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
    ctx.save(); ctx.translate(x, y); if (left) ctx.scale(-1, 1); if (sq) ctx.scale(sq[0], sq[1]);
    ctx.drawImage(im, sx, sy, sm.cw, sm.ch, -sm.ax * k, -sm.ay * k, sm.cw * k, sm.ch * k);
    if (flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, flash * 5) * (alpha === undefined ? 1 : alpha); ctx.drawImage(im, sx, sy, sm.cw, sm.ch, -sm.ax * k, -sm.ay * k, sm.cw * k, sm.ch * k); ctx.globalCompositeOperation = 'source-over'; }
    ctx.restore();
  } else { // 後備：簡單圖形（身體＋頭＋武器）
    const c = fb || '#8a7a60', w = h * 0.34, bob = act === 'walk' ? Math.sin(f * 1.6) * 2 : 0, atk = act === 'attack' ? (f / 6) : 0;
    ctx.save(); ctx.translate(x, y); if (left) ctx.scale(-1, 1);
    if (act === 'death') { ctx.rotate(Math.min(1.4, f * 0.3)); ctx.translate(0, -h * 0.1); }
    ctx.fillStyle = flash > 0 ? '#fff' : c; ctx.beginPath(); ctx.ellipse(0, -h * 0.35 + bob, w, h * 0.36, 0, 0, 7); ctx.fill();
    ctx.fillStyle = flash > 0 ? '#fff' : '#d8c8a8'; ctx.beginPath(); ctx.arc(w * 0.2, -h * 0.82 + bob, h * 0.14, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.6, -h * 0.4); ctx.lineTo(w * 0.6 + h * 0.35 * Math.cos(-0.8 + atk * 2), -h * 0.4 + h * 0.35 * Math.sin(-0.8 + atk * 2)); ctx.stroke();
    ctx.restore();
  }
  if (alpha !== undefined && alpha !== 1) ctx.globalAlpha = 1;
}
function drawFx(ctx, key, x, y, w, alpha, rot, add) { // ui 圖集單格，中心對齊
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  const h = w * r[3] / r[2]; ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (alpha !== undefined) ctx.globalAlpha = alpha; if (add) ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], -w / 2, -h / 2, w, h); ctx.restore(); return true;
}
function drawFxBase(ctx, key, x, y, w, alpha, add) { // 底部中心對齊
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  const h = w * r[3] / r[2]; ctx.save(); if (alpha !== undefined) ctx.globalAlpha = alpha; if (add) ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h, w, h); ctx.restore(); return true;
}
function drawTown(ctx, key, x, y, w, alpha) {
  const r = ATLAS.town[key]; if (!r || !IMG_OK.town) return false;
  const h = w * r[3] / r[2]; if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.drawImage(IMG.town, r[0], r[1], r[2], r[3], x - w / 2, y - h * 0.94, w, h); if (alpha !== undefined) ctx.globalAlpha = 1; return true;
}
// CSS 圖示（取自 UI 圖集）
function iconEl(key, size) {
  const r = ATLAS.ui[key]; const d = document.createElement('div'); d.className = 'ic'; d.style.width = d.style.height = size + 'px';
  if (r && IMG_OK.ui) { const f = size / Math.max(r[2], r[3]), W = IMG.ui.naturalWidth, H = IMG.ui.naturalHeight; d.style.background = `url(${IMG.ui.src}) no-repeat`; d.style.backgroundSize = `${W * f}px ${H * f}px`; d.style.backgroundPosition = `${-r[0] * f}px ${-r[1] * f}px`; }
  else d.style.background = 'radial-gradient(#6b5532,#1a140e)';
  return d;
}
function iconHTML(key, size) { return iconEl(key, size).outerHTML; }
function framedHTML(key, frame, size) { return `<div class="fi" style="width:${size}px;height:${size}px">${iconEl(key, size * 0.78).outerHTML.replace('class="ic"', 'class="ic in"')}${iconEl(frame, size).outerHTML.replace('class="ic"', 'class="ic fr"')}</div>`; }

// ================= 地面：暗色戰場（無草地）=================
let GROUND = null, GPAT = null, STONE = null, SPAT = null, SHADOW = null, VIG = null, VIG_KEY = '';
function tileSrc(set, key, v) { const T = set === 'tile2' ? ATLAS.tile2 : ATLAS.tile; const y = T[key]; if (y === undefined || !IMG_OK[set]) return null; return [IMG[set], (v || 0) * 128, y]; }
function tilePattern(g, src, rot) {
  const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(src[0], src[1], src[2], 128, 128, 0, 0, 128, 128);
  const p = g.createPattern(c, 'repeat'); if (rot && p.setTransform) p.setTransform(new DOMMatrix().rotate(rot)); return p;
}
function blobMask(S, n, soft, rf) {
  const m = document.createElement('canvas'); m.width = m.height = S; const g = m.getContext('2d');
  for (let i = 0; i < n; i++) { const a = rf() * 6.283, d = rf() * S * 0.22, x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d, r = S * (0.18 + rf() * 0.18); const gr = g.createRadialGradient(x, y, r * (1 - soft), x, y, r); gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S); }
  return m;
}
function stamp(g, W, src, S, x, y, n, soft, alpha, rf) {
  const c = document.createElement('canvas'); c.width = c.height = S; const cg = c.getContext('2d');
  cg.fillStyle = tilePattern(cg, src, Math.floor(rf() * 4) * 90); cg.fillRect(0, 0, S, S);
  cg.globalCompositeOperation = 'destination-in'; cg.drawImage(blobMask(S, n, soft, rf), 0, 0);
  g.globalAlpha = alpha; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const px = x + ox - S / 2, py = y + oy - S / 2; if (px < W && py < W && px + S > 0 && py + S > 0) g.drawImage(c, px, py); } g.globalAlpha = 1;
}
function buildGround() {
  let s = 987654; const rf = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const W = 1024, cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('2d');
  const base = tileSrc('tile', '20');
  if (!base) { // 後備：深色泥地＋亂點
    g.fillStyle = '#2a231c'; g.fillRect(0, 0, W, W); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rint(20, 60)},${rint(16, 46)},${rint(12, 36)},.5)`; g.beginPath(); g.arc(rf() * W, rf() * W, 4 + rf() * 22, 0, 7); g.fill(); }
  } else {
    g.fillStyle = tilePattern(g, base, 0); g.fillRect(0, 0, W, W);
    const mix = [['tile', '15', 0.75], ['tile', '17', 0.85], ['tile2', '12', 0.6], ['tile2', '19', 0.7], ['tile2', '23', 0.55], ['tile', '18', 0.45], ['tile', '20', 1]];
    for (let i = 0; i < 26; i++) { const m = mix[i % mix.length]; const src = tileSrc(m[0], m[1], Math.floor(rf() * 4)) || base; stamp(g, W, src, 200 + Math.floor(rf() * 220), rf() * W, rf() * W, 5, 0.9, m[2], rf); }
  }
  for (let i = 0; i < 22; i++) { const x = rf() * W, y = rf() * W, r = 90 + rf() * 220, dark = rf() < 0.65; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, dark ? 'rgba(8,6,10,0.35)' : 'rgba(255,220,170,0.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  g.fillStyle = 'rgba(16,12,18,0.30)'; g.fillRect(0, 0, W, W); GROUND = cv;
  // 首領競技場石板地
  const sc = document.createElement('canvas'); sc.width = sc.height = 512; const sg = sc.getContext('2d'); const ss = tileSrc('tile', '4') || tileSrc('tile', '1');
  if (ss) { sg.fillStyle = tilePattern(sg, ss, 0); sg.fillRect(0, 0, 512, 512); } else { sg.fillStyle = '#3a3440'; sg.fillRect(0, 0, 512, 512); sg.strokeStyle = '#26212c'; for (let i = 0; i < 512; i += 64) { sg.strokeRect(i, 0, 64, 512); sg.strokeRect(0, i, 512, 64); } }
  sg.fillStyle = 'rgba(14,10,20,0.38)'; sg.fillRect(0, 0, 512, 512); STONE = sc;
}
function groundPattern(ctx) { if (!GPAT) { GPAT = ctx.createPattern(GROUND, 'repeat'); if (GPAT.setTransform) GPAT.setTransform(new DOMMatrix().scale(0.8)); } return GPAT; }
function stonePattern(ctx) { if (!SPAT) { SPAT = ctx.createPattern(STONE, 'repeat'); if (SPAT.setTransform) SPAT.setTransform(new DOMMatrix().scale(0.7)); } return SPAT; }
function buildShadow() { const c = document.createElement('canvas'); c.width = 64; c.height = 32; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 16, 2, 32, 16, 30); gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.setTransform(1, 0, 0, 0.5, 0, 8); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SHADOW = c; }
function vignette(W, H) {
  const k = W + 'x' + H; if (VIG_KEY === k && VIG) return VIG; VIG_KEY = k;
  const c = document.createElement('canvas'); c.width = Math.max(2, W >> 1); c.height = Math.max(2, H >> 1); const g = c.getContext('2d');
  const gr = g.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.3, c.width / 2, c.height / 2, Math.hypot(c.width, c.height) * 0.56); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,2,8,0.66)'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); VIG = c; return c;
}

// ================= 特效：粒子、跳字、動畫、震動 =================
let FXON = true;                 // 模擬加速（離線／測試）時關閉
const PART = [], FLOAT = [], ANIMS = [], RINGS = [], COINS = [];
const CAM = { x: 0, y: 0, z: 1, ox: 0, oy: 0, shake: 0, flash: 0, flashC: '#fff', redFlash: 0, hitstop: 0, W: 0, H: 0 };
function shake(a) { if (!FXON) return; CAM.shake = Math.max(CAM.shake, a); }
function burst(x, y, z, c, n, sp, add, life, size) {
  if (!FXON) return; if (PART.length > 420) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (0.35 + Math.random() * 0.65); PART.push({ x, y, z, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.5, vz: Math.random() * sp * 0.8, life: 0, max: (life || 0.5) * (0.6 + Math.random() * 0.6), c, s: (size || 3) * (0.6 + Math.random() * 0.8), add: !!add, g: 520 }); }
}
function dust(x, y, n, c) { if (!FXON) return; for (let i = 0; i < n; i++) { if (PART.length > 420) return; PART.push({ x: x + rnd(-8, 8), y: y + rnd(-4, 4), z: 2, vx: rnd(-30, 30), vy: rnd(-12, 12), vz: rnd(10, 40), life: 0, max: rnd(0.35, 0.7), c: c || 'rgba(120,100,80,.55)', s: rnd(4, 9), add: false, g: -20, grow: 1 }); } }
function floatText(x, y, z, txt, c, size, crit) { if (!FXON) return; if (FLOAT.length > 60) FLOAT.shift(); FLOAT.push({ x: x + rnd(-8, 8), y, z, txt, c, size: size || 16, life: 0, max: crit ? 0.95 : 0.75, vz: crit ? 60 : 44, crit: !!crit }); }
function animFx(key, n, x, y, z, w, dur, opt) { if (!FXON) return; opt = opt || {}; ANIMS.push({ key, n, x, y, z, w, life: 0, dur, add: opt.add !== false, rot: opt.rot || 0, base: !!opt.base, vz: opt.vz || 0, a: opt.a === undefined ? 1 : opt.a, flat: !!opt.flat }); }
function ring(x, y, r0, r1, c, dur, w) { if (!FXON) return; RINGS.push({ x, y, r0, r1, c, life: 0, dur: dur || 0.4, w: w || 4 }); }
function coinFx(x, y, n) { if (!FXON) return; for (let i = 0; i < n; i++) { if (COINS.length > 80) break; COINS.push({ x, y, z: 14, vx: rnd(-50, 50), vy: rnd(-18, 18), vz: rnd(110, 190), life: 0, t: 0, home: 0 }); } }
function updFx(dt, hx, hy) {
  CAM.shake = Math.max(0, CAM.shake - dt * 28); CAM.flash = Math.max(0, CAM.flash - dt * 2.4); CAM.redFlash = Math.max(0, CAM.redFlash - dt * 2.2);
  for (let i = PART.length - 1; i >= 0; i--) { const p = PART[i]; p.life += dt; if (p.life >= p.max) { PART.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vz -= p.g * dt; p.z += p.vz * dt; if (p.z < 0) { p.z = 0; p.vz *= -0.35; p.vx *= 0.7; } if (p.grow) p.s += dt * 10; }
  for (let i = FLOAT.length - 1; i >= 0; i--) { const f = FLOAT[i]; f.life += dt; if (f.life >= f.max) { FLOAT.splice(i, 1); continue; } f.z += f.vz * dt; f.vz *= 0.94; }
  for (let i = ANIMS.length - 1; i >= 0; i--) { const a = ANIMS[i]; a.life += dt; if (a.life >= a.dur) { ANIMS.splice(i, 1); continue; } a.z += a.vz * dt; }
  for (let i = RINGS.length - 1; i >= 0; i--) { const r = RINGS[i]; r.life += dt; if (r.life >= r.dur) RINGS.splice(i, 1); }
  for (let i = COINS.length - 1; i >= 0; i--) {
    const c = COINS[i]; c.life += dt;
    if (c.life < 0.45) { c.x += c.vx * dt; c.y += c.vy * dt; c.vz -= 520 * dt; c.z += c.vz * dt; if (c.z < 0) { c.z = 0; c.vz *= -0.4; c.vx *= 0.6; } }
    else { const dx = hx - c.x, dy = hy - c.y, d = Math.hypot(dx, dy) || 1, sp = 260 + (c.life - 0.45) * 700; c.x += dx / d * sp * dt; c.y += dy / d * sp * dt; c.z = lerp(c.z, 26, dt * 8); if (d < 14) { COINS.splice(i, 1); bumpGold(); } }
  }
}
function drawFxLayer(ctx) {
  // 地面環與動畫（在實體之下／之上由呼叫端決定）
  for (const r of RINGS) { const t = r.life / r.dur, rr = lerp(r.r0, r.r1, 1 - (1 - t) * (1 - t)); ctx.globalAlpha = (1 - t) * 0.9; ctx.strokeStyle = r.c; ctx.lineWidth = r.w * (1 - t * 0.6); ctx.beginPath(); ctx.ellipse(r.x, r.y * YS, rr, rr * YS, 0, 0, 6.283); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function drawFxTop(ctx) {
  for (const a of ANIMS) {
    const t = a.life / a.dur, fi = Math.min(a.n - 1, Math.floor(t * a.n)), key = a.key + '_' + fi, al = a.a * (t > 0.7 ? (1 - t) / 0.3 : 1);
    if (a.flat) { ctx.save(); ctx.translate(a.x, a.y * YS); ctx.scale(1, YS); drawFx(ctx, key, 0, 0, a.w, al, a.rot, a.add); ctx.restore(); }
    else if (a.base) drawFxBase(ctx, key, a.x, a.y * YS - a.z, a.w, al, a.add); else drawFx(ctx, key, a.x, a.y * YS - a.z, a.w, al, a.rot, a.add);
  }
  for (const p of PART) { const t = p.life / p.max; ctx.globalAlpha = (1 - t) * (p.add ? 1 : 0.8); if (p.add) ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = p.c; const s = p.s * (p.grow ? 1 : 1 - t * 0.5); ctx.beginPath(); ctx.arc(p.x, p.y * YS - p.z, Math.max(0.5, s), 0, 6.283); ctx.fill(); if (p.add) ctx.globalCompositeOperation = 'source-over'; }
  ctx.globalAlpha = 1;
  for (const c of COINS) { const sx = c.x, sy = c.y * YS - c.z; if (!drawFx(ctx, 'gold_hud', sx, sy, 14 + Math.sin(c.life * 18) * 3, 1)) { ctx.fillStyle = '#ffd75a'; ctx.beginPath(); ctx.arc(sx, sy, 4, 0, 7); ctx.fill(); } }
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const f of FLOAT) {
    const t = f.life / f.max, s = f.size * (f.crit ? (1.5 - Math.min(0.5, t * 2.5) * 0.5 * 0) * (t < 0.12 ? 0.7 + t * 4 : 1) : 1); ctx.globalAlpha = t > 0.65 ? (1 - t) / 0.35 : 1;
    ctx.font = `800 ${s}px "Noto Sans TC",sans-serif`; ctx.lineWidth = Math.max(3, s / 4); ctx.strokeStyle = 'rgba(0,0,0,.9)'; const y = f.y * YS - f.z; ctx.strokeText(f.txt, f.x, y); ctx.fillStyle = f.c; ctx.fillText(f.txt, f.x, y);
  }
  ctx.globalAlpha = 1;
}

// ================= 掛機戰鬥模擬 =================
const HOME = { x: -95, y: 42 };
const I = { hero: null, mobs: [], allies: [], projs: [], t: 0, spawnT: 0.5, skillT: 4, meas: { t: 0, gold: 0, exp: 0, kills: 0 }, banner: 0, gearToast: [] };
const needKills = () => CURVE.need(SV.stage);
const bossReady = () => SV.kills >= needKills();
function mkHero(full) {
  const h = I.hero || {}; I.hero = Object.assign(h, { x: HOME.x, y: HOME.y, hp: full ? ST.hp : (h.hp || ST.hp), act: 'idle', at: 0, cd: 0, done: false, left: false, flash: 0, dead: 0, inv: 0, dur: 0.4 });
  if (!I.hero.hp || I.hero.hp > ST.hp) I.hero.hp = ST.hp; return I.hero;
}
function refreshAllies() {
  const want = [];
  if (SV.allies.elf) want.push({ k: 'elf', ox: -42, oy: -28, rate: 0.85, dm: 0.5 });
  if (SV.allies.mage) want.push({ k: 'mage', ox: -56, oy: 32, rate: 0.5, dm: 0.8 });
  I.allies = want.map(w => { const o = I.allies.find(a => a.k === w.k); return o ? Object.assign(o, w) : Object.assign({ x: HOME.x + w.ox, y: HOME.y + w.oy, act: 'idle', at: Math.random(), cd: Math.random(), done: false, flash: 0 }, w); });
}
function spawnMob(boss) {
  const s = SV.stage, ar = areaOf(s), key = pick(ar.mobs), elite = Math.random() < 0.1;
  const hw = (CAM.W / 2) / (CAM.z || 1) || 215, x = (CAM.x || 20) + hw + rnd(30, 70);
  I.mobs.push({ key, x, y: HOME.y + rnd(-34, 40), hp: 0, max: 0, atk: CURVE.matk(s) * (elite ? 1.8 : 1) * rnd(0.9, 1.1), spd: rnd(52, 78) * (elite ? 0.85 : 1), h: (MOB_H[key] || 58) * (elite ? 1.3 : 1), left: true, act: 'walk', at: Math.random() * 3, cd: rnd(0.3, 1.2), flash: 0, elite, dead: 0, kx: 0, yoff: rnd(-30, 30), done: false, dur: 0.45, stun: 0 });
  const m = I.mobs[I.mobs.length - 1]; m.max = m.hp = CURVE.mhp(s) * (elite ? 3.5 : 1) * rnd(0.92, 1.08);
}
function rollDmg(base, mul) { const crit = Math.random() < ST.crit; return { v: Math.max(1, Math.round(base * (mul || 1) * rnd(0.92, 1.08) * (crit ? ST.cdmg : 1))), crit }; }
function hitMob(m, d, src) {
  if (m.act === 'death') return;
  m.hp -= d.v; m.flash = 0.12; m.kx = 60 + (d.crit ? 40 : 0);
  if (m.act !== 'attack' || m.at < m.dur * 0.3) { m.stun = 0.16; if (m.act !== 'hit') { m.act = 'hit'; m.at = 0; } }
  if (FXON) {
    floatText(m.x, m.y, m.h * 0.75, d.crit ? fmt(d.v) + '!' : fmt(d.v), d.crit ? '#ffd23a' : '#fff4dc', d.crit ? 24 : 15, d.crit);
    burst(m.x, m.y, m.h * 0.45, d.crit ? '#ffc24a' : '#ffe9c0', d.crit ? 8 : 4, 120, true, 0.3, 2.5);
    animFx('fx_hit_spark', 3, m.x, m.y, m.h * 0.45, d.crit ? 44 : 30, 0.22);
    if (d.crit) { animFx('fx_crit_flash', 3, m.x, m.y, m.h * 0.5, 54, 0.26); sfx('crit'); shake(2); } else sfx('hit');
  }
  if (m.hp <= 0) killMob(m);
}
function killMob(m) {
  m.act = 'death'; m.at = 0; m.dead = 0.001; m.hp = 0;
  const s = SV.stage, gold = Math.max(1, Math.round(CURVE.mgold(s) * (m.elite ? 4 : 1) * ST.goldM * rnd(0.9, 1.1))), exp = Math.round(CURVE.mexp(s) * (m.elite ? 4 : 1));
  SV.gold += gold; SV.stats.kills++; I.meas.gold += gold; I.meas.exp += exp; I.meas.kills++;
  if (SV.kills < needKills()) SV.kills++;
  addExp(exp);
  if (FXON) { coinFx(m.x, m.y, m.elite ? 7 : 3); floatText(m.x, m.y, m.h * 1.0, '+' + fmt(gold), '#ffd75a', 14); burst(m.x, m.y, m.h * 0.3, '#5a3a2a', 8, 90, false, 0.5, 3); sfx('coin'); }
  if (Math.random() < (m.elite ? 0.3 : 0.022)) giveGear(makeGear(s, rollRar(W_IDLE)), m.x, m.y);
}
function addExp(n) {
  SV.exp += n; let up = 0;
  while (SV.exp >= expNeed(SV.lvl)) { SV.exp -= expNeed(SV.lvl); SV.lvl++; up++; }
  if (up) { calcStats(); if (I.hero) I.hero.hp = ST.hp; if (FXON && I.hero) { animFx('fx_levelup', 4, I.hero.x, I.hero.y, 0, 110, 0.9, { base: true }); floatText(I.hero.x, I.hero.y, 80, '等級 ' + SV.lvl + '！', '#9fe8ff', 20, true); sfx('lvl'); } }
}
// 取得裝備：比較後自動穿上或賣掉；回傳 {eq, up(提升比例), gold}
function giveGear(g, x, y, silent) {
  const cur = SV.gear[g.slot]; let res = { g, eq: false, sold: 0, up: 0 };
  if (!cur || g.v > cur.v) { SV.gear[g.slot] = g; res.eq = true; res.up = cur ? g.v / cur.v - 1 : 1; calcStats(); if (I.hero) I.hero.hp = Math.min(ST.hp, I.hero.hp + 1); }
  else { res.sold = Math.max(1, Math.round(CURVE.mgold(g.st) * RARS[g.rar].m * 3)); SV.gold += res.sold; }
  if (!silent) {
    SV.log.unshift({ n: g.name, r: g.rar, slot: g.slot, eq: res.eq, sold: res.sold, t: Date.now() }); if (SV.log.length > 12) SV.log.pop();
    if (FXON && x !== undefined) { animFx('fx_loot_glow', 4, x, y, 0, 40, 0.9, { base: true }); floatText(x, y, 60, RARS[g.rar].n + '·' + g.name, RARS[g.rar].c, 14, true); }
    toast(`${res.eq ? '裝備了' : '出售了'}【${RARS[g.rar].n}·${g.name}】${res.eq ? '' : ' +' + fmt(res.sold) + ' 金幣'}`, RARS[g.rar].c); uiDirty.gear = 1;
  }
  return res;
}
function hurtHero(dmg, srcx, srcy) {
  const h = I.hero; if (h.dead > 0 || h.inv > 0) return; h.hp -= dmg; h.flash = 0.12;
  if (h.act !== 'attack') { h.act = 'hit'; h.at = 0; }
  if (FXON) { floatText(h.x, h.y, 70, '-' + fmt(dmg), '#ff6a5a', 15); burst(h.x, h.y, 30, '#c03030', 5, 90, false, 0.35, 2.5); sfx('hurt'); }
  if (h.hp <= 0) { h.hp = 0; h.dead = 0.001; h.act = 'death'; h.at = 0; if (FXON) { toast('你倒下了…重整旗鼓中', '#ff9a8a'); } }
}
function nearestMob(x, y, maxd) { let b = null, bd = maxd || 1e9; for (const m of I.mobs) { if (m.act === 'death') continue; const d = Math.hypot(m.x - x, (m.y - y)); if (d < bd) { bd = d; b = m; } } return b; }
function shootProj(from, tgt, kind, dmg, splash) { I.projs.push({ x: from.x, y: from.y, z: 38, tgt, kind, dmg, splash: splash || 0, life: 0, spd: kind === 'arrow' ? 420 : 300, ang: 0 }); }

function idleStep(dt) {
  I.t += dt; const h = I.hero, s = SV.stage;
  // 生怪
  I.spawnT -= dt;
  const alive = I.mobs.reduce((n, m) => n + (m.act !== 'death' ? 1 : 0), 0);
  if (I.spawnT <= 0 && alive < 7 && h.dead <= 0) { spawnMob(); I.spawnT = 1.6 * rnd(0.85, 1.15); if (Math.random() < 0.3 && alive < 5) spawnMob(); }
  // 英雄
  h.flash = Math.max(0, h.flash - dt); h.at += dt; h.cd -= dt; h.inv = Math.max(0, h.inv - dt);
  if (h.dead > 0) { h.dead += dt; if (h.dead > 2.6) { h.dead = 0; h.hp = ST.hp; h.act = 'idle'; h.x = HOME.x; h.y = HOME.y; h.inv = 1.2; for (const m of I.mobs) { m.act = 'death'; m.dead = 0.5; m.at = 99; } I.projs.length = 0; if (FXON) { animFx('fx_levelup', 4, h.x, h.y, 0, 110, 0.9, { base: true }); toast('復活！繼續戰鬥', '#9fe8ff'); } } }
  else {
    h.hp = Math.min(ST.hp, h.hp + ST.hp * 0.012 * dt);
    const tg = nearestMob(h.x, h.y, 9999);
    if (h.act === 'attack') {
      if (!h.done && h.at >= h.dur * 0.5) {
        h.done = true;
        if (h.skill) { castQuake(); } else if (h.tgtM && h.tgtM.act !== 'death') {
          const t = h.tgtM, d = rollDmg(ST.atk); hitMob(t, d); sfx('swing');
          for (const m of I.mobs) if (m !== t && m.act !== 'death' && Math.hypot(m.x - t.x, m.y - t.y) < 46) hitMob(m, rollDmg(ST.atk, 0.45));
        }
      }
      if (h.at >= h.dur) { h.act = 'idle'; h.at = 0; h.skill = false; }
    } else if (h.act === 'hit') { if (h.at > 0.18) { h.act = 'idle'; h.at = 0; } }
    else {
      I.skillT -= dt;
      if (tg) {
        const dx = tg.x - h.x, dy = tg.y - h.y, d = Math.hypot(dx, dy); h.left = dx < -6;
        if (I.skillT <= 0 && d < 150) { I.skillT = 7; h.act = 'attack'; h.at = 0; h.dur = 0.5; h.done = false; h.skill = true; h.cd = 0.3; }
        else if (d <= 52) { if (h.cd <= 0) { h.act = 'attack'; h.at = 0; h.done = false; h.skill = false; h.tgtM = tg; h.dur = Math.min(0.42, 0.9 / ST.rate); h.cd = 1 / ST.rate; } else if (h.act !== 'idle') { h.act = 'idle'; } }
        else if (h.x < HOME.x + 90) { h.act = 'walk'; h.x += dx / d * 120 * dt; h.y += dy / d * 120 * dt * 0.8; }
        else if (h.act !== 'idle') h.act = 'idle';
      } else {
        const dx = HOME.x - h.x, dy = HOME.y - h.y, d = Math.hypot(dx, dy);
        if (d > 5) { h.act = 'walk'; h.left = dx < 0; h.x += dx / d * 120 * dt; h.y += dy / d * 120 * dt; } else { h.act = 'idle'; h.left = false; }
      }
    }
  }
  // 同伴
  for (const a of I.allies) {
    a.at += dt; a.cd -= dt; a.flash = Math.max(0, a.flash - dt);
    const tx = h.x + a.ox, ty = h.y + a.oy; a.x = lerp(a.x, tx, Math.min(1, dt * 6)); a.y = lerp(a.y, ty, Math.min(1, dt * 6));
    if (a.act === 'attack') { if (!a.done && a.at > 0.22) { a.done = true; const t = a.tgt; if (t && t.act !== 'death') { if (a.k === 'elf') shootProj(a, t, 'arrow', rollDmg(ST.atk, a.dm)); else shootProj(a, t, 'fire', rollDmg(ST.atk, a.dm), 52); sfx('swing'); } } if (a.at > 0.45) { a.act = 'idle'; a.at = 0; } }
    else if (a.cd <= 0) { const t = nearestMob(a.x, a.y, 330); if (t) { a.act = 'attack'; a.at = 0; a.done = false; a.tgt = t; a.cd = (1 / a.rate) / Math.max(1, ST.aspd * 0.85); } }
  }
  // 投射物
  for (let i = I.projs.length - 1; i >= 0; i--) {
    const p = I.projs[i]; p.life += dt; let t = p.tgt; if (!t || t.act === 'death') t = p.tgt = nearestMob(p.x, p.y, 300); if (!t || p.life > 3) { I.projs.splice(i, 1); continue; }
    const dx = t.x - p.x, dy = t.y - p.y, d = Math.hypot(dx, dy); p.ang = Math.atan2(dy * YS, dx);
    if (d < 14) {
      I.projs.splice(i, 1);
      if (p.splash) { for (const m of I.mobs) if (m.act !== 'death' && Math.hypot(m.x - t.x, m.y - t.y) < p.splash) hitMob(m, m === t ? p.dmg : rollDmg(ST.atk, 0.4)); if (FXON) { animFx('fx_meteor', 4, t.x, t.y, 6, 70, 0.4, { base: true }); burst(t.x, t.y, 12, '#ff9a3a', 7, 120, true, 0.4, 3); } }
      else hitMob(t, p.dmg); continue;
    }
    p.x += dx / d * p.spd * dt; p.y += dy / d * p.spd * dt;
  }
  // 怪物
  for (let i = I.mobs.length - 1; i >= 0; i--) {
    const m = I.mobs[i]; m.flash = Math.max(0, m.flash - dt); m.at += dt;
    if (m.act === 'death') { m.dead += dt; if (m.dead > 1.1) I.mobs.splice(i, 1); continue; }
    if (m.kx > 1) { m.x += m.kx * dt * (m.left ? 1 : -1); m.kx *= Math.pow(0.002, dt); }
    m.cd -= dt;
    if (m.act === 'hit') { m.stun -= dt; if (m.stun <= 0) { m.act = 'walk'; m.at = 0; } continue; }
    const tx = h.x + 40, ty = h.y + m.yoff, dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy); m.left = m.x > h.x - 4;
    if (m.act === 'attack') {
      if (!m.done && m.at >= m.dur * 0.5) { m.done = true; if (Math.hypot(h.x - m.x, h.y - m.y) < 70) hurtHero(m.atk); }
      if (m.at >= m.dur) { m.act = 'walk'; m.at = 0; }
    } else if (Math.hypot(h.x - m.x, h.y - m.y) < 58 && h.dead <= 0) { if (m.cd <= 0) { m.act = 'attack'; m.at = 0; m.done = false; m.cd = rnd(1.3, 1.8); } else m.act = 'idle'; }
    else if (d > 4) { m.act = 'walk'; m.x += dx / d * m.spd * dt; m.y += dy / d * m.spd * dt * 0.8; }
    for (const o of I.mobs) { if (o === m || o.act === 'death') continue; const ox = m.x - o.x, oy = m.y - o.y, od = Math.hypot(ox, oy); if (od < 22 && od > 0.01) { m.x += ox / od * 30 * dt; m.y += oy / od * 30 * dt; } }
  }
  // 統計掛機收益（供離線計算）
  const M = I.meas; M.t += dt;
  if (M.t >= 6) { const g = M.gold / M.t, x = M.exp / M.t, k = M.kills / M.t; if (SV.gps <= 0) { SV.gps = g; SV.xps = x; SV.kps = k; } else { SV.gps = SV.gps * 0.6 + g * 0.4; SV.xps = SV.xps * 0.6 + x * 0.4; SV.kps = SV.kps * 0.6 + k * 0.4; } M.t = 0; M.gold = 0; M.exp = 0; M.kills = 0; }
}
function castQuake() {
  const h = I.hero, px = h.x + 62, py = h.y; sfx('boom');
  if (FXON) { animFx('fx_meteor', 4, px, py, 6, 150, 0.55, { base: true }); ring(px, py, 10, 100, '#ffb050', 0.45, 5); shake(7); burst(px, py, 10, '#ffb050', 16, 190, true, 0.55, 3.5); dust(px, py, 8); floatText(h.x, h.y, 96, '震地擊！', '#ffd9a0', 18, true); }
  for (const m of I.mobs) if (m.act !== 'death' && Math.hypot(m.x - px, m.y - py) < 96) hitMob(m, rollDmg(ST.atk, 2.2));
}

// ================= 首領戰（玩家直接操作）=================
const AX = 170, AY = 330, HR = 11;
const B = { on: false };
const INP = { mx: 0, my: 0, atk: false, dash: false, met: false, kx: 0, ky: 0, jx: 0, jy: 0 };
function startBoss() {
  if (B.on) return; const s = SV.stage, ar = areaOf(s), bc = ar.boss; calcStats();
  const hp = CURVE.bhp(s), h = bc.h;
  Object.assign(B, {
    on: true, t: 0, limit: 80, res: null, resT: 0, slow: 1, stage: s, atk: CURVE.batk(s), lastHit: 0, banner: 0, hits: 0, dmgDone: 0, dodged: 0,
    hero: { x: 0, y: 190, hp: ST.hp, max: ST.hp, act: 'idle', at: 0, dur: 0.4, cd: 0, done: false, left: false, flash: 0, inv: 1.2, combo: 0, comboT: 0, dashT: 0, dvx: 0, dvy: 0, dashHit: false, dead: 0, lunge: 0 },
    boss: { cfg: bc, key: bc.spr, x: 0, y: -120, hp, max: hp, h, r: h * 0.27, act: 'idle', at: 0, left: false, flash: 0, state: 'intro', st: 0, next: 1.6, pat: '', last: '', enr: false, weak: 0, dashT: 0, dvx: 0, dvy: 0, dashHit: false, seq: 0, dead: 0 },
    tele: [], bp: [], pp: [], mins: [], timers: [], dmgPct: 0,
    skills: { dash: { cd: 0, max: 3.2 }, meteor: { cd: 4, max: 9.5 } },
  });
  for (const a of I.allies) { a.x = B.hero.x + a.ox; a.y = B.hero.y + a.oy; a.cd = 1; a.act = 'idle'; }
  PART.length = 0; FLOAT.length = 0; ANIMS.length = 0; RINGS.length = 0; COINS.length = 0;
  document.getElementById('app').classList.add('boss'); uiBossStart(); sfx('warn');
}
function bossDmgTo(d, weakMul) {
  const b = B.boss; if (b.state === 'dead') return; const v = Math.max(1, Math.round(d.v * (b.weak > 0 ? 1.5 : 1)));
  b.hp -= v; b.flash = 0.1; B.dmgDone += v; B.lastHit = B.t;
  floatText(b.x + rnd(-14, 14), b.y, b.h * (0.85 + rnd(0, 0.15)), (b.weak > 0 ? '弱點 ' : '') + fmt(v) + (d.crit ? '!' : ''), d.crit ? '#ffd23a' : b.weak > 0 ? '#ff9a5a' : '#fff4dc', d.crit ? 26 : 17, d.crit);
  burst(b.x + rnd(-16, 16), b.y + 4, b.h * 0.5, d.crit ? '#ffc24a' : '#ffe9c0', d.crit ? 9 : 5, 140, true, 0.3, 2.6);
  animFx('fx_hit_spark', 3, b.x + rnd(-14, 14), b.y + 6, b.h * 0.45, d.crit ? 54 : 38, 0.22);
  if (d.crit) { animFx('fx_crit_flash', 3, b.x, b.y + 4, b.h * 0.55, 70, 0.26); shake(4); CAM.hitstop = 0.045; sfx('crit'); } else { shake(1.5); sfx('hit'); }
  if (!b.enr && b.hp <= b.max * 0.5 && b.hp > 0) enrage();
  if (b.hp <= 0) { b.hp = 0; bossDie(); }
}
function enrage() {
  const b = B.boss; b.enr = true; b.state = 'rec'; b.st = 0; b.dur = 1.3; B.tele.length = 0; bossAnim('attack'); CAM.flash = 0.6; CAM.flashC = '#ff3020'; shake(12); sfx('boom'); sfx('warn');
  ring(b.x, b.y, 20, 220, '#ff4030', 0.7, 6); animFx('fx_flame_weapon', 4, b.x, b.y, 10, 200, 1.2, { base: true }); uiBanner('狂暴！首領攻擊加快', '#ff6a4a');
}
function bossDie() {
  const b = B.boss; b.state = 'dead'; b.act = 'death'; b.at = 0; B.res = 'win'; B.resT = 0; B.slow = 0.3; B.tele.length = 0; B.bp.length = 0; B.timers.length = 0;
  for (const m of B.mins) { m.hp = 0; m.act = 'death'; m.at = 0; }
  CAM.flash = 0.9; CAM.flashC = '#fff6d8'; shake(16); sfx('boom'); sfx('win'); ring(b.x, b.y, 10, 170, '#ffe0a0', 0.8, 7);
  burst(b.x, b.y, b.h * 0.4, '#ffd23a', 40, 300, true, 1.0, 4); animFx('fx_judgment', 4, b.x, b.y, 0, 220, 1.2, { base: true }); uiBanner('首領擊破！', '#ffd23a');
}
function bossAnim(a) { const b = B.boss; if (b.act === 'death') return; b.act = a; b.at = 0; }
function heroHurt(dmg, kind) {
  const h = B.hero; if (h.inv > 0 || h.dead > 0 || B.res) return false;
  h.hp -= dmg; h.inv = 0.9; h.flash = 0.14; if (h.act !== 'attack') { h.act = 'hit'; h.at = 0; }
  CAM.redFlash = 0.55; shake(7); sfx('hurt'); floatText(h.x, h.y, 76, '-' + fmt(dmg), '#ff5a4a', 20, true); burst(h.x, h.y, 30, '#c03030', 8, 140, false, 0.4, 3);
  if (h.hp <= 0) { h.hp = 0; h.dead = 0.001; h.act = 'death'; h.at = 0; B.res = 'lose'; B.resT = 0; B.why = '倒下了'; B.slow = 0.4; uiBanner('你倒下了…', '#ff8a7a'); }
  return true;
}
function ptSeg(px, py, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy; let t = l2 ? ((px - x1) * dx + (py - y1) * dy) / l2 : 0; t = clamp(t, 0, 1); return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t)); }
function addTele(o) { o.t = 0; B.tele.push(o); return o; }
function startPat(name) {
  const b = B.boss, k = b.enr ? 0.78 : 1, h = B.hero, bc = b.cfg; b.pat = name; b.last = name; b.state = 'tele'; b.st = 0; b.seq++;
  const ang = Math.atan2(h.y - b.y, h.x - b.x); b.left = h.x < b.x;
  sfx('warn');
  if (name === 'slam') { const R = 84 + b.h * 0.12; b.dur = 0.95 * k; addTele({ kind: 'circle', x: b.x, y: b.y, r: R, dur: b.dur, dmg: 1.0, boom: 1 }); b.animAt = b.dur - 0.32; }
  else if (name === 'charge') { const len = Math.min(330, Math.hypot(h.x - b.x, h.y - b.y) + 130); const x2 = clamp(b.x + Math.cos(ang) * len, -AX + 20, AX - 20), y2 = clamp(b.y + Math.sin(ang) * len, -AY + 20, AY - 20); b.dur = 1.0 * k; b.cx = x2; b.cy = y2; addTele({ kind: 'line', x: b.x, y: b.y, x2, y2, w: 52, dur: b.dur, dmg: 1.2 }); b.animAt = b.dur - 0.3; }
  else if (name === 'rain') {
    const n = b.enr ? 7 : 5; b.dur = 1.0 * k + n * 0.2 * k; bossAnim('attack');
    for (let i = 0; i < n; i++) { const px = i === 0 ? h.x : clamp(h.x + rnd(-120, 120), -AX + 30, AX - 30), py = i === 0 ? h.y : clamp(h.y + rnd(-130, 130), -AY + 30, AY - 30); addTele({ kind: 'circle', x: px, y: py, r: 48, dur: 1.0 * k, delay: i * 0.2 * k, dmg: 0.85, bolt: 1 }); }
  }
  else if (name === 'fan') { b.dur = 0.9 * k; b.fa = ang; addTele({ kind: 'wedge', x: b.x, y: b.y, a: ang, half: 0.6, len: 300, dur: b.dur, dmg: 0, fan: 1 }); b.animAt = b.dur - 0.3; }
  else if (name === 'summon') { b.dur = 1.3; bossAnim('attack'); for (let i = 0; i < 2; i++) { const x = clamp(b.x + (i ? 70 : -70), -AX + 30, AX - 30), y = clamp(b.y + 40, -AY + 30, AY - 30); animFx('fx_portal_spin', 4, x, y, 0, 70, 1.0, { base: true, flat: false }); B.timers.push({ t: 0.9, fn: () => spawnMin(x, y) }); } }
  else if (name === 'nova') { b.dur = 1.0 * k; addTele({ kind: 'circle', x: b.x, y: b.y, r: 110, dur: b.dur, dmg: 0.0, nova: 1, ring: 1 }); b.animAt = b.dur - 0.3; }
}
function spawnMin(x, y) {
  if (!B.on || B.res) return; const s = B.stage, ar = areaOf(s), key = pick(ar.mobs);
  B.mins.push({ key, x, y, hp: CURVE.mhp(s) * 0.5, max: CURVE.mhp(s) * 0.5, h: (MOB_H[key] || 58) * 0.9, act: 'walk', at: 0, cd: 0.8, flash: 0, left: true, done: false, dur: 0.45 });
  burst(x, y, 20, '#c0a0ff', 12, 120, true, 0.5, 3); sfx('boom');
}
function fireProj(x, y, ang, spd, dmgMul, kind) { B.bp.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 10, dmg: B.atk * dmgMul, kind: kind || B.boss.cfg.shot, life: 0 }); }
function teleDone(t) {
  const b = B.boss, h = B.hero; B.tele.splice(B.tele.indexOf(t), 1);
  if (t.kind === 'circle') {
    const hit = Math.hypot(h.x - t.x, h.y - t.y) < t.r + 4;
    if (t.fan) {}
    if (t.nova) { for (let i = 0; i < 12; i++) fireProj(t.x, t.y, i / 12 * 6.283, 150, 0.45); B.timers.push({ t: 0.45, fn: () => { if (B.on && !B.res) for (let i = 0; i < 12; i++) fireProj(t.x, t.y, (i + 0.5) / 12 * 6.283, 150, 0.45); } }); ring(t.x, t.y, 10, 150, '#c080ff', 0.5, 5); sfx('boom'); shake(5); return; }
    if (t.bolt) { animFx('fx_lightning', 4, t.x, t.y, 0, 62, 0.35, { base: true }); animFx('fx_meteor', 4, t.x, t.y, 4, 80, 0.45, { base: true }); burst(t.x, t.y, 10, '#ffe08a', 8, 150, true, 0.4, 3); shake(3); }
    else { animFx('fx_meteor', 4, t.x, t.y, 4, t.r * 1.9, 0.55, { base: true }); ring(t.x, t.y, 10, t.r + 12, '#ffb050', 0.4, 6); dust(t.x, t.y, 10); shake(9); }
    sfx('boom'); if (hit) heroHurt(B.atk * t.dmg); else B.dodged++;
  } else if (t.kind === 'line') {
    b.state = 'act'; b.st = 0; b.dashT = 0.36; const dx = t.x2 - t.x, dy = t.y2 - t.y, l = Math.hypot(dx, dy) || 1; b.dvx = dx / l * (l / 0.36); b.dvy = dy / l * (l / 0.36); b.dashHit = false; b.dmgMul = t.dmg; b.left = dx < 0; bossAnim('walk'); sfx('swing');
  } else if (t.kind === 'wedge') {
    const n = b.enr ? 7 : 5; for (let i = 0; i < n; i++) fireProj(b.x, b.y, t.a + (i / (n - 1) - 0.5) * t.half * 2, 200, 0.55); sfx('boom'); shake(4);
    burst(b.x, b.y, b.h * 0.5, b.cfg.col, 10, 140, true, 0.4, 3);
  }
}
function bossStep(dtr) {
  const dt = dtr * B.slow, b = B.boss, h = B.hero; B.t += dt; if (B.resT || B.res) B.resT += dtr;
  if (CAM.hitstop > 0) { CAM.hitstop -= dtr; return; }
  // ---- 計時器 ----
  for (let i = B.timers.length - 1; i >= 0; i--) { const t = B.timers[i]; t.t -= dt; if (t.t <= 0) { B.timers.splice(i, 1); t.fn(); } }
  // ---- 玩家 ----
  h.flash = Math.max(0, h.flash - dt); h.at += dt; h.cd -= dt; h.inv = Math.max(0, h.inv - dt); h.comboT -= dt; if (h.comboT <= 0) h.combo = 0;
  for (const k in B.skills) B.skills[k].cd = Math.max(0, B.skills[k].cd - dt);
  if (h.dead > 0) { h.dead += dt; }
  else if (!B.res || B.res === 'win') {
    let mx = INP.mx + INP.kx, my = INP.my + INP.ky; const ml = Math.hypot(mx, my); if (ml > 1) { mx /= ml; my /= ml; }
    const spd = 128 * ST.ms; let busy = false;
    if (h.dashT > 0) { h.dashT -= dt; h.x += h.dvx * dt; h.y += h.dvy * dt; busy = true; if (FXON && Math.random() < 0.9) burst(h.x, h.y, 14, 'rgba(180,220,255,.7)', 1, 20, true, 0.3, 6);
      if (!h.dashHit && Math.hypot(h.x - b.x, h.y - b.y) < b.r + 20 && b.state !== 'dead') { h.dashHit = true; bossDmgTo(rollDmg(ST.atk, 1.6)); }
      for (const m of B.mins) if (m.hp > 0 && Math.hypot(h.x - m.x, h.y - m.y) < 34 && !m.dh) { m.dh = true; minHit(m, rollDmg(ST.atk, 1.6)); }
      if (h.dashT <= 0) { for (const m of B.mins) m.dh = false; } }
    if (!busy && h.act === 'hit') { if (h.at > 0.22) { h.act = 'idle'; h.at = 0; } }
    if (!busy && h.act === 'attack') {
      const lunge = h.at < h.dur * 0.55 ? 70 : 0; if (h.tdx !== undefined) { h.x += h.tdx * lunge * dt; h.y += h.tdy * lunge * dt; }
      h.x += mx * spd * 0.35 * dt; h.y += my * spd * 0.35 * dt;
      if (!h.done && h.at >= h.dur * 0.5) { h.done = true; heroSwing(); }
      if (h.at >= h.dur) { h.act = 'idle'; h.at = 0; }
    } else if (!busy && h.act !== 'hit') {
      if (ml > 0.08) { h.x += mx * spd * dt; h.y += my * spd * dt; h.act = 'walk'; if (Math.abs(mx) > 0.1) h.left = mx < 0; } else if (h.act === 'walk') { h.act = 'idle'; }
      // 攻擊
      if (INP.atk && h.cd <= 0 && b.state !== 'dead') {
        let tg = null, td = 150; const bd = Math.hypot(b.x - h.x, b.y - h.y) - b.r; if (bd < td && b.state !== 'dead') { tg = b; td = bd; } for (const m of B.mins) { if (m.hp <= 0) continue; const d = Math.hypot(m.x - h.x, m.y - h.y) - 14; if (d < td) { td = d; tg = m; } }
        h.act = 'attack'; h.at = 0; h.done = false; h.dur = clamp(0.5 / Math.pow(ST.aspd, 0.6), 0.2, 0.42); h.cd = h.dur * 1.02; h.combo = (h.comboT > 0 ? h.combo : 0) + 1; if (h.combo > 3) h.combo = 1; h.comboT = 0.9;
        if (tg) { const dx = tg.x - h.x, dy = tg.y - h.y, d = Math.hypot(dx, dy) || 1; h.tdx = dx / d; h.tdy = dy / d; h.left = dx < 0; } else { h.tdx = h.left ? -1 : 1; h.tdy = 0; }
        sfx('swing');
      }
    }
    if (INP.dash) { INP.dash = false; doDash(mx, my, ml); }
    if (INP.met) { INP.met = false; doMeteor(); }
    h.x = clamp(h.x, -AX + 14, AX - 14); h.y = clamp(h.y, -AY + 16, AY - 12);
  }
  // 玩家同伴
  for (const a of I.allies) {
    a.at += dt; a.cd -= dt; const tx = h.x + a.ox, ty = h.y + a.oy; a.x = lerp(a.x, tx, Math.min(1, dt * 5)); a.y = lerp(a.y, ty, Math.min(1, dt * 5));
    if (a.act === 'attack') { if (!a.done && a.at > 0.22) { a.done = true; if (b.state !== 'dead') { B.pp.push({ x: a.x, y: a.y, z: 38, kind: a.k === 'elf' ? 'arrow' : 'fire', dmg: rollDmg(ST.atk, a.k === 'elf' ? 0.35 : 0.6), life: 0, spd: a.k === 'elf' ? 420 : 300, ang: 0 }); sfx('swing'); } } if (a.at > 0.45) { a.act = 'idle'; a.at = 0; } }
    else if (a.cd <= 0 && b.state !== 'dead' && !B.res) { a.act = 'attack'; a.at = 0; a.done = false; a.cd = (1 / a.rate) / Math.max(1, ST.aspd * 0.85) + 0.3; }
  }
  for (let i = B.pp.length - 1; i >= 0; i--) { const p = B.pp[i]; p.life += dt; const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy); p.ang = Math.atan2(dy * YS, dx); if (d < b.r + 6 || p.life > 3) { B.pp.splice(i, 1); if (d < b.r + 10 && b.state !== 'dead') { bossDmgTo(p.dmg); if (p.kind === 'fire') animFx('fx_meteor', 4, b.x, b.y, 6, 60, 0.35, { base: true }); } continue; } p.x += dx / d * p.spd * dt; p.y += dy / d * p.spd * dt; }
  // ---- 首領 ----
  b.flash = Math.max(0, b.flash - dt); b.at += dt; b.weak = Math.max(0, b.weak - dt);
  if (b.state === 'dead') { b.dead += dt; }
  else if (!B.res || B.res === 'win') {
    if (B.res !== 'win') {
      b.left = h.x < b.x - 4 && b.state !== 'act';
      if (b.state === 'intro') { b.st += dt; if (b.st > 1.5) { b.state = 'idle'; b.st = 0; } }
      else if (b.state === 'idle') {
        b.st += dt; const dx = h.x - b.x, dy = h.y - b.y, d = Math.hypot(dx, dy); if (d > 70) { b.x += dx / d * (36 + B.stage) * (b.enr ? 1.5 : 1) * dt; b.y += dy / d * (36 + B.stage) * (b.enr ? 1.5 : 1) * dt; if (b.act !== 'walk' && b.act !== 'attack') bossAnim('walk'); } else if (b.act === 'walk') bossAnim('idle');
        if (b.st >= b.next) {
          let pool = b.cfg.pats.slice(); if (b.enr && pool.indexOf('nova') < 0) pool.push('nova'); if (B.mins.filter(m => m.hp > 0).length >= 2) pool = pool.filter(p => p !== 'summon');
          const alt = pool.filter(p => p !== b.last); startPat(pick(alt.length ? alt : pool));
        }
      } else if (b.state === 'tele') {
        b.st += dt; if (b.animAt !== undefined && b.st >= b.animAt) { bossAnim('attack'); b.animAt = undefined; }
        if (b.act !== 'attack' && b.act !== 'idle' && b.pat !== 'rain') bossAnim('idle');
        if (!B.tele.length && b.pat !== 'summon' && b.st > 0.2) { b.state = 'rec'; b.st = 0; b.dur = b.pat === 'charge' ? 0 : 0.7; }
        if (b.pat === 'summon' && b.st >= b.dur) { b.state = 'rec'; b.st = 0; b.dur = 0.5; }
      } else if (b.state === 'act') {
        b.st += dt; b.dashT -= dt; b.x += b.dvx * dt; b.y += b.dvy * dt; b.x = clamp(b.x, -AX + 10, AX - 10); b.y = clamp(b.y, -AY + 10, AY - 10);
        if (FXON && Math.random() < 0.7) dust(b.x, b.y, 1);
        if (!b.dashHit && Math.hypot(h.x - b.x, h.y - b.y) < b.r + 14) { if (heroHurt(B.atk * (b.dmgMul || 1.2))) b.dashHit = true; }
        if (b.dashT <= 0) { b.state = 'rec'; b.st = 0; b.dur = 1.15; b.weak = 1.15; bossAnim('idle'); shake(6); ring(b.x, b.y, 10, 80, '#ffd080', 0.4, 4); floatText(b.x, b.y, b.h + 10, '破綻！', '#ffd23a', 20, true); dust(b.x, b.y, 8); }
      } else if (b.state === 'rec') {
        b.st += dt; if (b.act === 'attack' && b.at > 0.5) bossAnim('idle'); if (b.st >= (b.dur || 0.7)) { b.state = 'idle'; b.st = 0; b.next = rnd(0.9, 1.5) / (b.enr ? 1.3 : 1); if (b.act !== 'idle') bossAnim('idle'); }
      }
      if (b.act === 'attack' && b.at > 0.5 && b.state !== 'tele') bossAnim('idle');
    }
  }
  // 預警
  for (let i = B.tele.length - 1; i >= 0; i--) { const t = B.tele[i]; if (t.delay > 0) { t.delay -= dt; continue; } t.t += dt; if (t.kind === 'line' || t.kind === 'wedge') { if (t.kind === 'line') { t.x = b.x; t.y = b.y; } } if (t.t >= t.dur) teleDone(t); }
  // 首領彈幕
  for (let i = B.bp.length - 1; i >= 0; i--) {
    const p = B.bp[i]; p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.life > 6 || p.x < -AX - 40 || p.x > AX + 40 || p.y < -AY - 40 || p.y > AY + 40) { B.bp.splice(i, 1); continue; }
    if (!B.res && Math.hypot(p.x - h.x, p.y - h.y) < p.r + HR - 2) { if (heroHurt(p.dmg)) { B.bp.splice(i, 1); animFx('fx_hit_spark', 3, h.x, h.y, 30, 50, 0.25); } }
  }
  // 小怪
  for (let i = B.mins.length - 1; i >= 0; i--) {
    const m = B.mins[i]; m.at += dt; m.flash = Math.max(0, m.flash - dt);
    if (m.hp <= 0) { m.dt = (m.dt || 0) + dt; if (m.dt > 1.0) B.mins.splice(i, 1); continue; }
    m.cd -= dt; const dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy); m.left = dx < 0;
    if (m.act === 'hit') { if (m.at > 0.18) { m.act = 'walk'; m.at = 0; } continue; }
    if (m.act === 'attack') { if (!m.done && m.at >= m.dur * 0.5) { m.done = true; if (d < 46) heroHurt(B.atk * 0.32); } if (m.at >= m.dur) { m.act = 'walk'; m.at = 0; } }
    else if (d < 36 && !B.res) { if (m.cd <= 0) { m.act = 'attack'; m.at = 0; m.done = false; m.cd = 1.3; } else m.act = 'idle'; }
    else if (d > 4 && !B.res) { m.act = 'walk'; m.x += dx / d * 66 * dt; m.y += dy / d * 66 * dt; }
    else m.act = 'idle';
  }
  // 結束判定
  if (!B.res && B.t > B.limit) { B.res = 'lose'; B.why = '時間到'; B.resT = 0; B.slow = 0.5; uiBanner('時間到！', '#ff8a7a'); }
  if (B.res === 'win') { B.slow = Math.min(1, 0.3 + B.resT * 0.5); if (B.resT > 2.2) finishBoss(true); }
  else if (B.res === 'lose' && B.resT > 1.6) finishBoss(false);
}
function minHit(m, d) { if (m.hp <= 0) return; m.hp -= d.v; m.flash = 0.1; m.act = 'hit'; m.at = 0; floatText(m.x, m.y, m.h * 0.8, fmt(d.v), '#fff4dc', 14); burst(m.x, m.y, 20, '#ffe9c0', 4, 100, true, 0.3, 2.5); animFx('fx_hit_spark', 3, m.x, m.y, 20, 32, 0.2); sfx('hit'); if (m.hp <= 0) { m.hp = 0; m.act = 'death'; m.at = 0; burst(m.x, m.y, 20, '#8a5ac0', 10, 110, false, 0.5, 3); } }
function heroSwing() {
  const h = B.hero, b = B.boss, c = h.combo; let hit = false; const mul = c === 3 ? 1.6 : 1; const fx = h.left ? -1 : 1;
  animFx('fx_wind_shot', 4, h.x + fx * 30, h.y, 34, 70, 0.22, { rot: h.left ? Math.PI : 0 });
  if (b.state !== 'dead') { const d = Math.hypot(b.x - h.x, b.y - h.y) - b.r; if (d < 66) { bossDmgTo(rollDmg(ST.atk, mul)); hit = true; } }
  for (const m of B.mins) if (m.hp > 0 && Math.hypot(m.x - h.x, m.y - h.y) < 62) { minHit(m, rollDmg(ST.atk, mul)); hit = true; }
  if (c === 3 && hit) { ring(h.x + fx * 36, h.y, 6, 52, '#ffe9c0', 0.25, 3); shake(3); }
}
function doDash(mx, my, ml) {
  const h = B.hero, s = B.skills.dash; if (s.cd > 0 || h.dead > 0 || B.res) return; s.cd = s.max;
  let dx = mx, dy = my; if (ml < 0.1) { dx = h.left ? -1 : 1; dy = 0; } const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
  h.dashT = 0.22; h.dvx = dx * 560; h.dvy = dy * 560; h.inv = Math.max(h.inv, 0.36); h.dashHit = false; h.act = 'walk'; h.left = dx < 0 ? true : dx > 0 ? false : h.left; sfx('swing'); burst(h.x, h.y, 16, '#bfe0ff', 10, 120, true, 0.35, 5); CAM.flash = 0.0;
}
function doMeteor() {
  const h = B.hero, s = B.skills.meteor, b = B.boss; if (s.cd > 0 || h.dead > 0 || B.res || b.state === 'dead') return; s.cd = s.max; const tx = b.x, ty = b.y; sfx('warn');
  ring(tx, ty, 90, 40, '#ff8a3a', 0.75, 4); B.timers.push({ t: 0.75, fn: () => {
    if (!B.on || b.state === 'dead') return; animFx('fx_meteor', 4, tx, ty, 6, 230, 0.7, { base: true }); ring(tx, ty, 10, 130, '#ffb050', 0.5, 7); burst(tx, ty, 20, '#ffa040', 26, 260, true, 0.7, 4); dust(tx, ty, 10); shake(12); sfx('boom');
    if (Math.hypot(b.x - tx, b.y - ty) < 110 + b.r) bossDmgTo(rollDmg(ST.atk, 5.5));
    for (const m of B.mins) if (m.hp > 0 && Math.hypot(m.x - tx, m.y - ty) < 120) minHit(m, rollDmg(ST.atk, 5.5));
  } });
  animFx('fx_meteor', 1, tx, ty, 190, 80, 0.75, { add: true, a: 0.8, vz: -250 });
}

// ================= 繪製 =================
let cv, ctx, DPR = 1, CW = 300, CH = 300, FDT = 0.016;
const PROPS = [];
function buildProps() {
  let s = 4242; const rf = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 9; i++) PROPS.push({ k: 'tree_charred', x: -300 + i * 80 + rf() * 40, y: -120 - rf() * 40, w: 62 + rf() * 20 });
  for (let i = 0; i < 6; i++) PROPS.push({ k: pick(['rock_volcanic', 'rock_desert', 'rock_snow']), x: -280 + rf() * 580, y: -90 + rf() * 20 + (i % 2) * 200, w: 28 + rf() * 22, rock: 1 });
  for (let i = 0; i < 6; i++) PROPS.push({ k: 'rock_volcanic', x: -270 + rf() * 580, y: 150 + rf() * 40, w: 26 + rf() * 20, rock: 1 });
  PROPS.push({ k: 'prop_flag_red', x: -230, y: -30, w: 56 }, { k: 'prop_flag_blue', x: 260, y: 160, w: 56 }, { k: 'tree_charred', x: -240, y: 150, w: 70 }, { k: 'tree_charred', x: 280, y: -60, w: 74 });
}
function resizeCanvas() {
  const w = cv.parentElement.clientWidth, h = cv.parentElement.clientHeight; if (!w || !h) return;
  DPR = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2000000 / (w * h))); CW = w; CH = h;
  cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); CAM.W = w; CAM.H = h;
}
function setCamera() {
  const bossMode = B.on; let z, cx, cy, sy0;
  if (bossMode) {
    const top = CH > CW ? 84 : 74, bot = CH > CW ? 208 : 24, availH = CH - top - bot, availW = CW - 12;
    z = Math.min(availW / 380, availH / 500, 1.8); cx = 0; cy = 0; sy0 = top + availH / 2;
    CAM.x = 0; CAM.y = 0; CAM.cyS = sy0;
  } else {
    z = clamp(Math.min(CW / 360, (CH - 30) / 230), 0.7, 1.7); CAM.x = 20; CAM.y = 40 * YS; CAM.cyS = CH * 0.62;
  }
  CAM.z = z;
}
function camTransform() {
  const sh = CAM.shake, sx = sh ? rnd(-sh, sh) : 0, sy = sh ? rnd(-sh, sh) : 0;
  ctx.setTransform(DPR * CAM.z, 0, 0, DPR * CAM.z, DPR * (CW / 2 - CAM.x * CAM.z + sx), DPR * (CAM.cyS - CAM.y * CAM.z + sy));
}
function visRect() { const hw = CW / 2 / CAM.z + 40, hh = Math.max(CAM.cyS, CH - CAM.cyS) / CAM.z + 40; return [CAM.x - hw, CAM.y - hh, hw * 2, hh * 2]; }
function frameOf(act, at, dur) {
  switch (act) {
    case 'idle': return Math.floor(at * 6) % 4; case 'walk': return Math.floor(at * 12) % 8;
    case 'attack': return Math.min(5, Math.floor(clamp(at / (dur || 0.4), 0, 0.999) * 6)); case 'hit': return Math.min(1, Math.floor(at / 0.09)); case 'death': return Math.min(5, Math.floor(clamp(at / 0.6, 0, 0.999) * 6));
  } return 0;
}
function hpBar(x, y, w, ratio, chip, col, border) {
  ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(x - w / 2 - 1.5, y - 1.5, w + 3, 7);
  ctx.fillStyle = '#e8e0d0'; ctx.fillRect(x - w / 2, y, w * clamp(chip, 0, 1), 4);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(ratio, 0, 1), 4);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x - w / 2, y, w * clamp(ratio, 0, 1), 1.5);
  if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1.2; ctx.strokeRect(x - w / 2 - 1.5, y - 1.5, w + 3, 7); }
}
function shadow(x, y, w) { if (!SHADOW) return; ctx.globalAlpha = 0.9; ctx.drawImage(SHADOW, x - w / 2, y * YS - w * 0.14, w, w * 0.5); ctx.globalAlpha = 1; }
function chipUpd(e, ratio) { if (e.chip === undefined) e.chip = ratio; e.chip = ratio > e.chip ? ratio : Math.max(ratio, e.chip - FDT * 0.7); return e.chip; }

function drawGroundAll() {
  const vr = visRect(); ctx.fillStyle = groundPattern(ctx); ctx.fillRect(vr[0], vr[1], vr[2], vr[3]);
}
function drawIdleScene() {
  drawGroundAll(); const vr = visRect(); const s = SV.stage, ar = areaOf(s);
  ctx.fillStyle = ar.tint; ctx.fillRect(vr[0], vr[1], vr[2], vr[3]);
  const L = [];
  for (const p of PROPS) L.push({ y: p.y, f: () => { if (p.rock) drawFxBase(ctx, p.k, p.x, p.y * YS, p.w); else drawTown(ctx, p.k, p.x, p.y * YS, p.w); } });
  const h = I.hero;
  L.push({ y: h.y, f: () => drawHero(h, false) });
  for (const a of I.allies) L.push({ y: a.y, f: () => drawAlly(a) });
  for (const m of I.mobs) L.push({ y: m.y, f: () => drawMob(m) });
  L.sort((a, b) => a.y - b.y); drawFxLayer(ctx); for (const o of L) o.f();
  for (const p of I.projs) drawProj(p, 38);
  drawFxTop(ctx);
}
function drawProj(p, z) {
  const sx = p.x, sy = p.y * YS - (p.z || z), fi = Math.floor(p.life * 14) % 4;
  if (p.kind === 'arrow') { if (!drawFx(ctx, 'fx_projectile_arrow_0', sx, sy, 34, 1, p.ang)) { ctx.strokeStyle = '#e0d0a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - Math.cos(p.ang) * 14, sy - Math.sin(p.ang) * 14); ctx.stroke(); } }
  else if (p.kind === 'fire') { if (!drawFx(ctx, 'fx_projectile_fireball_' + fi, sx, sy, 40, 1, p.ang, true)) { ctx.fillStyle = '#ff9a3a'; ctx.beginPath(); ctx.arc(sx, sy, 7, 0, 7); ctx.fill(); } }
  else { if (!drawFx(ctx, 'fx_projectile_magic_' + fi, sx, sy, 34, 1, p.ang, true)) { ctx.fillStyle = '#b080ff'; ctx.beginPath(); ctx.arc(sx, sy, 6, 0, 7); ctx.fill(); } }
}
function drawHero(h, boss) {
  const f = frameOf(h.act, h.at, h.dur), blink = h.inv > 0 && boss && Math.floor(h.inv * 14) % 2 === 0;
  shadow(h.x, h.y, 54);
  if (boss && h.dashT > 0) { ctx.globalAlpha = 0.35; drawSpr(ctx, 'knight', 'walk', 3, h.x - h.dvx * 0.03, h.y * YS, 82, h.left, 0, 0.35, '#8a9ab0'); }
  const sq = h.act === 'attack' ? [1 + 0.06 * Math.sin(clamp(h.at / (h.dur || 0.4), 0, 1) * 3.14), 1 - 0.04 * Math.sin(clamp(h.at / (h.dur || 0.4), 0, 1) * 3.14)] : null;
  const alpha = h.act === 'death' ? 1 : blink ? 0.45 : 1;
  if (h.act === 'death' && h.dead > 2.2 && !boss) ctx.globalAlpha = 0.6;
  drawSpr(ctx, 'knight', h.act, f, h.x, h.y * YS, 90, h.left, h.flash, alpha, '#8a9ab0', sq); ctx.globalAlpha = 1;
  if (h.act !== 'death') { const r = h.hp / ST.hp, c = chipUpd(h, r); hpBar(h.x, h.y * YS - 84, 44, r, c, r > 0.35 ? '#5fd05a' : '#e0a030', '#1a1a1a'); }
}
function drawAlly(a) {
  const f = frameOf(a.act, a.at, 0.45); shadow(a.x, a.y, 44);
  drawSpr(ctx, a.k, a.act === 'attack' ? 'attack' : 'idle', f, a.x, a.y * YS, 70, false, 0, 1, a.k === 'elf' ? '#5fbf5a' : '#c070ff');
}
function drawMob(m) {
  const dead = m.act === 'death'; const f = frameOf(m.act, m.at, m.dur);
  if (!dead) shadow(m.x, m.y, m.h * 0.9); let al = 1; if (dead) al = m.dead > 0.7 ? clamp(1 - (m.dead - 0.7) / 0.4, 0, 1) : 1;
  if (m.elite && !dead) { ctx.globalAlpha = 0.5 + 0.2 * Math.sin(I.t * 5 + m.at); drawFx(ctx, 'fx_aura_haste_' + (Math.floor(I.t * 8) % 4), m.x, m.y * YS - 4, m.h * 1.1, 0.8, 0, true); ctx.globalAlpha = 1; }
  drawSpr(ctx, m.key, m.act === 'idle' ? 'idle' : m.act, f, m.x, m.y * YS, m.h, m.left, m.flash, al, m.elite ? '#d08a30' : '#a05a5a');
  if (!dead) { const r = m.hp / m.max, c = chipUpd(m, r), w = m.elite ? 42 : 32; hpBar(m.x, m.y * YS - m.h * 0.82, w, r, c, m.elite ? '#ffb030' : '#e04a3a', m.elite ? '#ffd060' : null); }
}
// ---- 首領戰場 ----
function drawArena() {
  const vr = visRect(); drawGroundAll();
  const ar = areaOf(B.stage); ctx.fillStyle = ar.tint; ctx.fillRect(vr[0], vr[1], vr[2], vr[3]);
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(vr[0], vr[1], vr[2], vr[3]);
  const x0 = -AX, x1 = AX, y0 = -AY * YS, y1 = AY * YS;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip(); ctx.fillStyle = stonePattern(ctx); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 260); g.addColorStop(0, 'rgba(255,200,120,.10)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = 'rgba(230,194,122,.14)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 120, 120 * YS, 0, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 60, 60 * YS, 0, 0, 6.283); ctx.stroke();
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = '#120d0a'; ctx.strokeRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(230,194,122,.55)'; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; // 競技場外變暗
  ctx.fillRect(vr[0], vr[1], vr[2], y0 - vr[1] - 3); ctx.fillRect(vr[0], y1 + 3, vr[2], vr[1] + vr[3] - y1); ctx.fillRect(vr[0], y0 - 3, x0 - vr[0] - 3, y1 - y0 + 6); ctx.fillRect(x1 + 3, y0 - 3, vr[0] + vr[2] - x1 - 3, y1 - y0 + 6);
  // 邊界擺設
  drawTown(ctx, 'gate_chaos', 0, y0 - 4, 130); drawTown(ctx, 'prop_flag_red', x0 - 6, y0 + 20, 54); drawTown(ctx, 'prop_flag_blue', x1 + 6, y0 + 20, 54);
  for (let y = y0 + 70; y < y1; y += 74) { drawTown(ctx, 'prop_fence_post', x0 - 10, y, 34); drawTown(ctx, 'prop_fence_post', x1 + 10, y, 34); }
  drawTown(ctx, 'tree_charred', x0 - 36, y1 + 6, 72); drawTown(ctx, 'tree_charred', x1 + 36, y1 + 10, 78);
}
function drawTele(t) {
  if (t.delay > 0) { ctx.fillStyle = 'rgba(255,60,40,.08)'; if (t.kind === 'circle') { ctx.beginPath(); ctx.ellipse(t.x, t.y * YS, t.r, t.r * YS, 0, 0, 6.283); ctx.fill(); } return; }
  const p = clamp(t.t / t.dur, 0, 1), pulse = 0.5 + 0.5 * Math.sin(t.t * 22);
  ctx.fillStyle = `rgba(255,50,40,${0.16 + 0.1 * pulse})`; ctx.strokeStyle = `rgba(255,120,80,${0.65 + 0.3 * pulse})`; ctx.lineWidth = 2.5;
  if (t.kind === 'circle') {
    ctx.beginPath(); ctx.ellipse(t.x, t.y * YS, t.r, t.r * YS, 0, 0, 6.283); ctx.fill(); ctx.stroke();
    ctx.fillStyle = `rgba(255,70,40,${0.28 + 0.2 * p})`; ctx.beginPath(); ctx.ellipse(t.x, t.y * YS, t.r * p, t.r * p * YS, 0, 0, 6.283); ctx.fill();
  } else if (t.kind === 'line') {
    const dx = t.x2 - t.x, dy = t.y2 - t.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l * t.w / 2, ny = dx / l * t.w / 2;
    const P = (px, py) => [px, py * YS];
    const quad = (k) => { const ex = t.x + dx * k, ey = t.y + dy * k; ctx.beginPath(); ctx.moveTo(t.x + nx, (t.y + ny) * YS); ctx.lineTo(ex + nx, (ey + ny) * YS); ctx.lineTo(ex - nx, (ey - ny) * YS); ctx.lineTo(t.x - nx, (t.y - ny) * YS); ctx.closePath(); };
    quad(1); ctx.fill(); ctx.stroke(); ctx.fillStyle = `rgba(255,70,40,${0.3 + 0.2 * p})`; quad(p); ctx.fill();
  } else if (t.kind === 'wedge') {
    const W = (k) => { ctx.beginPath(); ctx.moveTo(t.x, t.y * YS); for (let i = 0; i <= 12; i++) { const a = t.a - t.half + (i / 12) * t.half * 2; ctx.lineTo(t.x + Math.cos(a) * t.len * k, (t.y + Math.sin(a) * t.len * k) * YS); } ctx.closePath(); };
    W(1); ctx.fill(); ctx.stroke(); ctx.fillStyle = `rgba(255,70,40,${0.28 + 0.2 * p})`; W(p); ctx.fill();
  }
}
function drawBossScene() {
  drawArena(); const b = B.boss, h = B.hero;
  for (const t of B.tele) drawTele(t);
  if (B.skills.meteor.cd > B.skills.meteor.max - 0.8) { /* 隕石預警環由 ring 呈現 */ }
  drawFxLayer(ctx);
  const L = [];
  L.push({ y: h.y, f: () => drawHero(h, true) });
  for (const a of I.allies) L.push({ y: a.y, f: () => drawAlly(a) });
  L.push({ y: b.y, f: () => drawBossEnt(b) });
  for (const m of B.mins) L.push({ y: m.y, f: () => drawMin(m) });
  L.sort((p, q) => p.y - q.y); for (const o of L) o.f();
  for (const p of B.pp) drawProj(p, 38);
  for (const p of B.bp) { const a = Math.atan2(p.vy * YS, p.vx), fi = Math.floor(p.life * 14) % 4; const sx = p.x, sy = p.y * YS - 18; const ok = p.kind === 'fire' ? drawFx(ctx, 'fx_projectile_fireball_' + fi, sx, sy, 44, 1, a, true) : drawFx(ctx, 'fx_projectile_magic_' + fi, sx, sy, 40, 1, a, true); if (!ok) { ctx.fillStyle = '#ff7a3a'; ctx.beginPath(); ctx.arc(sx, sy, 8, 0, 7); ctx.fill(); } ctx.globalAlpha = 0.4; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(p.x, p.y * YS, 8, 4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  drawFxTop(ctx);
}
function drawBossEnt(b) {
  const dead = b.state === 'dead'; shadow(b.x, b.y, b.h * 1.1);
  if (b.enr && !dead) { ctx.globalAlpha = 0.5 + 0.2 * Math.sin(B.t * 8); drawFx(ctx, 'fx_aura_haste_' + (Math.floor(B.t * 10) % 4), b.x, b.y * YS - 6, b.h * 1.6, 0.9, 0, true); ctx.globalAlpha = 1; }
  if (b.weak > 0) { ctx.globalAlpha = 0.6; drawFx(ctx, 'fx_precision_' + (Math.floor(B.t * 8) % 4), b.x, b.y * YS - b.h * 0.5, 70, 0.8, 0, true); ctx.globalAlpha = 1; }
  let al = 1; if (dead) al = b.dead > 1.4 ? clamp(1 - (b.dead - 1.4) / 0.8, 0, 1) : 1;
  const f = b.act === 'death' ? Math.min(5, Math.floor(clamp(b.at / 1.1, 0, 0.999) * 6)) : frameOf(b.act, b.at, 0.5);
  const sq = b.state === 'tele' && !dead ? [1 + 0.03 * Math.sin(B.t * 20), 1] : null;
  drawSpr(ctx, b.key, b.act, f, b.x, b.y * YS, b.h, b.left, b.flash, al, '#a05050', sq);
  if (!dead) { const r = b.hp / b.max, c = chipUpd(b, r); hpBar(b.x, b.y * YS - b.h * 0.9, 70, r, c, b.enr ? '#ff4a30' : '#e04a3a', '#ffd060'); }
}
function drawMin(m) {
  const dead = m.hp <= 0; const f = frameOf(m.act, m.at, m.dur); if (!dead) shadow(m.x, m.y, m.h * 0.9);
  drawSpr(ctx, m.key, m.act, f, m.x, m.y * YS, m.h, m.left, m.flash, dead ? clamp(1 - (m.dt || 0) / 1, 0, 1) : 1, '#8a5ac0');
  if (!dead) { const r = m.hp / m.max, c = chipUpd(m, r); hpBar(m.x, m.y * YS - m.h * 0.82, 30, r, c, '#c070e0'); }
}
function render() {
  if (!ctx) return; setCamera();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0d0b0a'; ctx.fillRect(0, 0, cv.width, cv.height);
  camTransform(); ctx.imageSmoothingQuality = 'high';
  if (B.on) drawBossScene(); else drawIdleScene();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.drawImage(vignette(CW, CH), 0, 0, CW, CH);
  if (CAM.flash > 0) { ctx.globalAlpha = Math.min(1, CAM.flash); ctx.fillStyle = CAM.flashC; ctx.fillRect(0, 0, CW, CH); ctx.globalAlpha = 1; }
  if (CAM.redFlash > 0) { const g = ctx.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * 0.25, CW / 2, CH / 2, Math.max(CW, CH) * 0.7); g.addColorStop(0, 'rgba(200,0,0,0)'); g.addColorStop(1, `rgba(220,20,10,${CAM.redFlash * 0.7})`); ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH); }
}

// ================= 介面（DOM）=================
const $ = (id) => document.getElementById(id);
const uiDirty = { panel: 1, gear: 0 };
let dispGold = 0, bumpT = 0, tabNow = 'up', REFS = {};
const REC = { power: s => 350 * Math.pow(1.58, s - 1) };   // 建議戰力（依模擬調整）
function bumpGold() { const now = performance.now(); if (now - bumpT < 90) return; bumpT = now; const e = $('goldBox'); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
function toast(txt, col) {
  const t = $('toasts'); if (!t) return; const d = document.createElement('div'); d.className = 'toast'; d.textContent = txt; if (col) d.style.borderColor = col; t.appendChild(d); while (t.children.length > 3) t.removeChild(t.firstChild); setTimeout(() => d.remove(), 2600);
}
function uiBanner(txt, col) { const b = $('banner'); b.textContent = txt; b.style.color = col || '#ffe3a8'; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
function powerNow() { return ST.power; }
function costFor(u, n) { const L = upLv(u.id); let c = 0; for (let i = 0; i < n; i++) c += upCost(u, L + i); return c; }
function buyCount(u) {
  const L = upLv(u.id), room = u.max - L; if (room <= 0) return 0;
  if (SV.mult === 0) { let n = 0, c = 0; while (n < room) { const k = upCost(u, L + n); if (c + k > SV.gold) break; c += k; n++; } return Math.max(n, 1); }
  return Math.min(SV.mult, room);
}
function buyUp(id) {
  const u = UPS.find(x => x.id === id), L = upLv(id); if (L >= u.max) return false;
  const n = buyCount(u), c = costFor(u, n); if (SV.gold < c) { if (!buyUp.nowarn) { const r = REFS[id]; if (r) { r.btn.classList.remove('shk'); void r.btn.offsetWidth; r.btn.classList.add('shk'); } } return false; }
  const oldV = u.val(L); SV.gold -= c; SV.up[id] = L + n; const ratio = I.hero ? I.hero.hp / ST.hp : 1; calcStats(); if (I.hero) I.hero.hp = Math.min(ST.hp, Math.max(I.hero.hp, ratio * ST.hp));
  sfx('buy'); dispGold = Math.min(dispGold, SV.gold + c * 0.5);
  if (!B.on && I.hero && FXON) { animFx('fx_levelup', 4, I.hero.x, I.hero.y, 0, 90, 0.7, { base: true }); floatText(I.hero.x, I.hero.y, 96, `${u.n} +${n}`, '#9fe8ff', 16, true); }
  const r = REFS[id]; if (r) { r.row.classList.remove('pop'); void r.row.offsetWidth; r.row.classList.add('pop'); }
  refreshRow(id); uiDirty.stats = 1; return true;
}
function refreshRow(id) {
  const r = REFS[id]; if (!r) return; const u = UPS.find(x => x.id === id), L = upLv(id), maxed = L >= u.max;
  r.lv.textContent = 'Lv.' + L; r.cur.textContent = u.f(u.val(L)); r.nxt.textContent = maxed ? 'MAX' : u.f(u.val(L + buyCount(u)));
  r.cnt.textContent = maxed ? '' : '+' + buyCount(u); r.cost.textContent = maxed ? '已滿級' : fmt(costFor(u, buyCount(u)));
  r.btn.classList.toggle('off', maxed || SV.gold < costFor(u, buyCount(u)));
}
function statsHTML() {
  const S = ST; return `<div class="stats"><div><i>戰力</i><b>${fmt(S.power)}</b></div><div><i>攻擊</i><b>${fmt(S.atk)}</b></div><div><i>生命</i><b>${fmt(S.hp)}</b></div><div><i>每秒傷害</i><b>${fmt(S.dps)}</b></div><div><i>攻速</i><b>${S.aspd.toFixed(2)}</b></div><div><i>暴擊</i><b>${(S.crit * 100).toFixed(0)}% / ${(S.cdmg * 100).toFixed(0)}%</b></div></div>`;
}
function renderPanel() {
  const pb = $('pbody'); REFS = {}; uiDirty.panel = 0; document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tabNow));
  if (tabNow === 'up') {
    let h = statsHTML() + `<div class="mult"><span>購買數量</span>${[1, 10, 0].map(m => `<button data-m="${m}" class="${SV.mult === m ? 'on' : ''}">${m === 0 ? 'MAX' : '×' + m}</button>`).join('')}</div>`;
    for (const u of UPS) h += `<div class="urow" data-id="${u.id}">${framedHTML(u.ic, 'frame_gold', 46)}<div class="mid"><div class="nm">${u.n} <span class="lv"></span></div><div class="vl"><span class="cur"></span> <em>→</em> <b class="nxt"></b></div><div class="ds">${u.d}</div></div><button class="buy"><span class="cnt"></span><span class="cs">${iconHTML('gold_hud', 16)}<span class="cost"></span></span></button></div>`;
    pb.innerHTML = h;
    for (const u of UPS) { const row = pb.querySelector(`.urow[data-id="${u.id}"]`); REFS[u.id] = { row, lv: row.querySelector('.lv'), cur: row.querySelector('.cur'), nxt: row.querySelector('.nxt'), cnt: row.querySelector('.cnt'), cost: row.querySelector('.cost'), btn: row.querySelector('.buy') }; refreshRow(u.id); }
  } else if (tabNow === 'gear') {
    let h = statsHTML() + '<div class="gslots">';
    for (const sl of SLOTS) { const g = SV.gear[sl.id]; h += `<div class="gslot" style="border-color:${g ? RARS[g.rar].c : '#3a2e20'}">${framedHTML(sl.ic, g ? RARS[g.rar].fr : 'frame_white', 52)}<div class="gt"><div class="gs">${sl.n}</div><div class="gn" style="color:${g ? RARS[g.rar].c : '#6d6150'}">${g ? RARS[g.rar].n + '·' + g.name : '空'}</div><div class="gv">${g ? STATN[sl.stat] + ' ' + gearFmt(sl.stat, g.v) : '擊殺怪物與開寶箱會掉落'}</div></div></div>`; }
    h += '</div><div class="sec">最近掉落</div><div class="glog">';
    if (!SV.log.length) h += '<div class="dim">還沒有掉落。繼續掛機，或挑戰首領吧！</div>'; for (const l of SV.log) h += `<div style="color:${RARS[l.r].c}">${RARS[l.r].n}·${l.n} <span class="dim">${l.eq ? '→ 已裝備' : l.sold ? '→ 賣出 +' + fmt(l.sold) : ''}</span></div>`;
    pb.innerHTML = h + '</div>';
  } else {
    const AL = [{ id: 'elf', n: '妖精弓手', ic: 'sk6', cost: 600, d: '自動射箭支援，首領戰也會幫你輸出（攻擊的 35%）' }, { id: 'mage', n: '星火法師', ic: 'sk17', cost: 6000, d: '自動投擲火球，範圍爆炸（攻擊的 60%）' }];
    let h = '<div class="sec">同伴會跟在主角身邊自動戰鬥</div>';
    for (const a of AL) { const has = SV.allies[a.id]; h += `<div class="urow" data-ally="${a.id}">${framedHTML(a.ic, has ? 'frame_gold' : 'frame_white', 46)}<div class="mid"><div class="nm">${a.n} ${has ? '<span class="lv">已加入</span>' : ''}</div><div class="ds">${a.d}</div></div>${has ? '<div class="own">✔</div>' : `<button class="buy" data-unlock="${a.id}" data-cost="${a.cost}"><span class="cnt">招募</span><span class="cs">${iconHTML('gold_hud', 16)}<span class="cost">${fmt(a.cost)}</span></span></button>`}</div>`; }
    pb.innerHTML = h;
  }
}
function uiInit() {
  const pb = $('pbody');
  $('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tabNow = SV.tab = b.dataset.t; renderPanel(); });
  // 購買：按下立即購買，按住連續購買
  let hold = null;
  const stop = () => { if (hold) { clearTimeout(hold.t1); clearInterval(hold.t2); hold = null; } };
  pb.addEventListener('pointerdown', e => {
    unlockAudio(); const m = e.target.closest('.mult button'); if (m) { SV.mult = +m.dataset.m; renderPanel(); return; }
    const un = e.target.closest('[data-unlock]'); if (un) { const c = +un.dataset.cost; if (SV.gold >= c) { SV.gold -= c; SV.allies[un.dataset.unlock] = true; refreshAllies(); sfx('lvl'); toast('同伴加入了！', '#9fe8ff'); renderPanel(); writeSave(); } else { un.classList.remove('shk'); void un.offsetWidth; un.classList.add('shk'); } return; }
    const b = e.target.closest('.urow .buy[data-unlock]') ? null : e.target.closest('.urow .buy'); if (!b) return; const id = b.closest('.urow').dataset.id; buyUp.nowarn = false; const ok = buyUp(id);
    if (ok) { stop(); hold = { t1: setTimeout(() => { buyUp.nowarn = true; hold.t2 = setInterval(() => { if (!buyUp(id)) stop(); }, 85); }, 380) }; }
  });
  window.addEventListener('pointerup', stop); window.addEventListener('pointercancel', stop); pb.addEventListener('pointerleave', stop);
  $('btnBoss').addEventListener('click', () => { unlockAudio(); if (bossReady() && !B.on) startBoss(); });
  $('btnChest').addEventListener('click', () => { unlockAudio(); if (SV.chests > 0) { SV.chests--; openChestFlow('idle', SV.stage); } });
  $('btnMute').addEventListener('click', () => { unlockAudio(); SV.mute = !SV.mute; $('btnMute').textContent = SV.mute ? '🔇' : '🔊'; });
  $('btnFlee').addEventListener('click', () => { if (B.on && !B.res) { B.res = 'lose'; B.why = '撤退'; B.resT = 0; B.hero.dead = 0; B.slow = 1; } });
  $('btnMute').textContent = SV.mute ? '🔇' : '🔊'; tabNow = SV.tab || 'up';
}
function uiIcons() { $('skAtk').innerHTML = iconHTML('sk26', 52); $('skDash').innerHTML = iconHTML('sk18', 40); $('skMet').innerHTML = iconHTML('sk33', 40); $('goldIc').innerHTML = ''; $('goldIc').appendChild(iconEl('gold_hud', 24)); $('chestIcon').appendChild(iconEl('icon_mall', 34)); }
function uiTick(dt) {
  // 頂部
  dispGold += (SV.gold - dispGold) * Math.min(1, dt * 9); if (Math.abs(SV.gold - dispGold) < 1) dispGold = SV.gold; $('goldN').textContent = fmt(dispGold);
  $('lvTxt').textContent = 'Lv.' + SV.lvl; $('xpFill').style.width = (SV.exp / expNeed(SV.lvl) * 100).toFixed(1) + '%';
  const ar = areaOf(SV.stage); $('stg').textContent = '第 ' + SV.stage + ' 關'; $('stgArea').textContent = ar.n;
  const need = needKills(), rdy = bossReady(); $('progFill').style.width = Math.min(100, SV.kills / need * 100).toFixed(1) + '%'; $('prog').classList.toggle('full', rdy);
  $('progTxt').textContent = rdy ? '首領出現了！' : `擊殺 ${SV.kills} / ${need}`;
  $('subStat').textContent = `戰力 ${fmt(ST.power)}　每秒傷害 ${fmt(ST.dps)}` + (FAST ? '　【測試加速 ×3】' : '');
  const bb = $('btnBoss'); const showB = rdy && !B.on; bb.classList.toggle('hide', !showB);
  if (showB) { const rec = REC.power(SV.stage), low = ST.power < rec * 0.8; $('bossSub').textContent = `${ar.boss.name}　建議戰力 ${fmt(rec)}`; $('bossSub').style.color = low ? '#ff9a8a' : '#cfe8c0'; }
  $('btnChest').classList.toggle('hide', !(SV.chests > 0) || B.on); $('chestN').textContent = SV.chests;
  // 強化列可買狀態
  uiTick.t = (uiTick.t || 0) + dt; if (uiTick.t > 0.2 && tabNow === 'up' && !uiDirty.panel) { uiTick.t = 0; for (const u of UPS) refreshRow(u.id); }
  if (uiDirty.panel || (uiDirty.gear && tabNow === 'gear')) { uiDirty.gear = 0; renderPanel(); }
  if (uiDirty.stats) { uiDirty.stats = 0; const s = document.querySelector('#pbody .stats'); if (s) s.outerHTML = statsHTML(); }
  if (tabNow === 'ally') { document.querySelectorAll('#pbody .buy[data-unlock]').forEach(b => b.classList.toggle('off', SV.gold < +b.dataset.cost)); }
  if (B.on) {
    const b = B.boss, h = B.hero; $('bName').textContent = b.cfg.name + (b.enr ? '　【狂暴】' : ''); $('bFill').style.width = (b.hp / b.max * 100).toFixed(1) + '%'; $('bChip').style.width = ((b.chip === undefined ? 1 : b.chip) * 100).toFixed(1) + '%';
    $('hFill').style.width = (h.hp / h.max * 100).toFixed(1) + '%'; $('hTxt').textContent = `${fmt(h.hp)} / ${fmt(h.max)}`; const tl = Math.max(0, B.limit - B.t); $('bTime').textContent = Math.ceil(tl) + '秒';
    $('bTime').classList.toggle('low', tl < 15);
    for (const [k, id] of [['dash', 'cdDash'], ['meteor', 'cdMet']]) { const s = B.skills[k]; const el = $(id); el.style.height = (s.cd / s.max * 100).toFixed(1) + '%'; el.parentElement.classList.toggle('rdy', s.cd <= 0); }
    $('bAtk').classList.toggle('held', INP.atk);
  }
}
// ---- 首領戰介面 ----
function uiBossStart() {
  $('joyHint').textContent = matchMedia('(pointer:fine)').matches ? 'WASD／方向鍵移動　空白鍵攻擊　K 衝鋒　L 隕石' : '按住畫面左側拖曳移動'; $('joyHint').classList.remove('gone');
  $('bossHud').classList.remove('hide'); $('btnFlee').classList.remove('hide'); $('ctrl').classList.remove('hide'); $('hudTop').classList.add('hide'); $('subStat').classList.add('hide'); $('btnBoss').classList.add('hide'); $('btnChest').classList.add('hide');
  uiBanner(areaOf(B.stage).boss.name + ' 出現！', areaOf(B.stage).boss.col); setTimeout(() => { if (B.on && !B.res) toast(areaOf(B.stage).boss.say, '#ffb0a0'); }, 600);
  if (SV.stats.wins === 0 && SV.stats.losses === 0) { setTimeout(() => { if (B.on && !B.res) toast('紅色範圍＝即將攻擊，快閃開！', '#ff9a8a'); }, 2200); setTimeout(() => { if (B.on && !B.res) toast('按住「攻擊」連打；「衝鋒」閃躲時無敵', '#ffe3a8'); }, 4600); }
  setTimeout(resizeCanvas, 30);
}
function uiBossEnd() {
  $('bossHud').classList.add('hide'); $('btnFlee').classList.add('hide'); $('ctrl').classList.add('hide'); $('hudTop').classList.remove('hide'); $('subStat').classList.remove('hide'); document.getElementById('app').classList.remove('boss'); INP.atk = false; INP.mx = INP.my = 0; $('joy').classList.remove('on');
  setTimeout(resizeCanvas, 30);
}
function finishBoss(win) {
  const stage = B.stage, left = B.boss.hp / B.boss.max, why = B.why || '', t = B.t, dmg = B.dmgDone, dodged = B.dodged;
  B.on = false; uiBossEnd(); calcStats(); mkHero(true); I.mobs.length = 0; I.projs.length = 0; I.spawnT = 1; PART.length = 0; FLOAT.length = 0; ANIMS.length = 0; RINGS.length = 0; COINS.length = 0;
  I.hero.inv = 2; refreshAllies();
  if (win) { SV.stage = stage + 1; SV.kills = 0; SV.stats.wins++; SV.stats.best = Math.max(SV.stats.best, SV.stage); writeSave(); showWin(stage, t, dodged); }
  else { SV.stats.losses++; writeSave(); showLose(stage, left, why); }
}
// ---- 彈窗 ----
function showModal(html, cls) { const m = $('modal'); m.className = 'on ' + (cls || ''); m.innerHTML = `<div class="mbox">${html}</div>`; return m; }
function hideModal() { const m = $('modal'); m.className = ''; m.innerHTML = ''; }
function showLose(stage, left, why) {
  const bn = areaOf(stage).boss.name, rec = REC.power(stage), low = ST.power < rec * 0.85;
  const tip = why === '撤退' ? '撤退不會有任何損失。' : low ? `你的戰力 ${fmt(ST.power)} 低於建議的 ${fmt(rec)}，先回去掛機、升級攻擊與生命再來。` : '看準紅色預警範圍，用「衝鋒」閃躲（無敵），首領衝撞後的「破綻」時間傷害更高。';
  const m = showModal(`<h2 style="color:#ff9a8a">挑戰失敗</h2><div class="sub">${why || ''}　${bn} 還剩 <b>${Math.ceil(left * 100)}%</b> 生命</div><div class="bar big"><i style="width:${(left * 100).toFixed(0)}%;background:linear-gradient(90deg,#8a2a22,#e04a3a)"></i></div><p class="tip">${tip}</p><p class="dim">掛機仍會繼續，隨時可以重新挑戰。</p><div class="mbtn"><button class="btn" id="mIdle">繼續掛機</button><button class="btn big" id="mRetry">再挑戰</button></div>`, 'k-lose');
  $('mIdle').onclick = hideModal; $('mRetry').onclick = () => { hideModal(); startBoss(); };
}
function showWin(stage, t, dodged) {
  showModal(`<h2 style="color:#ffd23a">首領擊破！</h2><div class="sub">${areaOf(stage).boss.name} 倒下了　用時 ${Math.round(t)} 秒</div><p class="tip">第 ${stage} 關通關，前往第 ${stage + 1} 關</p><div class="mbtn"><button class="btn big" id="mOpen">開啟獎勵寶箱</button></div>`, 'k-win');
  $('mOpen').onclick = () => { sfx('open'); openChestFlow('boss', stage); };
}
function genRewards(kind, s) {
  const out = []; const gm = ST.goldM;
  if (kind === 'boss') {
    const gold = Math.round(CURVE.mgold(s) * 45 * gm), exp = Math.round(CURVE.mexp(s) * 30);
    out.push({ t: 'gold', n: gold }, { t: 'exp', n: exp });
    const ng = Math.random() < 0.4 ? 3 : 2; for (let i = 0; i < ng; i++) out.push({ t: 'gear', g: makeGear(s, rollRar(W_BOSS)) });
  } else {
    const gold = Math.round(Math.max(CURVE.mgold(s) * 12, SV.gps * 600) * gm); out.push({ t: 'gold', n: gold }); out.push({ t: 'gear', g: makeGear(s, rollRar(W_OFF)) }); out.push({ t: 'gear', g: makeGear(s, rollRar(W_OFF)) });
  }
  for (const r of out) { if (r.t === 'gold') SV.gold += r.n; else if (r.t === 'exp') addExp(r.n); else { r.res = giveGear(r.g, undefined, undefined, true); SV.log.unshift({ n: r.g.name, r: r.g.rar, slot: r.g.slot, eq: r.res.eq, sold: r.res.sold, t: Date.now() }); } }
  if (SV.log.length > 12) SV.log.length = 12; uiDirty.gear = 1; writeSave(); return out;
}
function cardHTML(r, i) {
  let inner, col = '#e6c27a', fr = 'frame_gold', tag = '';
  if (r.t === 'gold') inner = `<div class="cic">${iconHTML('gold_hud', 54)}</div><div class="cn" style="color:#ffd75a">金幣</div><div class="cv">+${fmt(r.n)}</div>`;
  else if (r.t === 'exp') inner = `<div class="cic">${iconHTML('fx_levelup_2', 54)}</div><div class="cn" style="color:#9fe8ff">經驗</div><div class="cv">+${fmt(r.n)}</div>`;
  else { const g = r.g, R = RARS[g.rar], sl = SLOTS.find(x => x.id === g.slot); col = R.c; fr = R.fr; inner = `<div class="cic">${framedHTML(sl.ic, R.fr, 60)}</div><div class="cn" style="color:${R.c}">${R.n}·${g.name}</div><div class="cv">${STATN[sl.stat]} ${gearFmt(sl.stat, g.v)}</div>`; tag = r.res.eq ? `<div class="ctag up">${r.res.up >= 1 ? '新！' : '↑ +' + Math.round(r.res.up * 100) + '%'} 已裝備</div>` : `<div class="ctag sell">已出售 +${fmt(r.res.sold)}</div>`; }
  return `<div class="cardx ${r.t === 'gear' && r.g.rar >= 3 ? 'big' : ''}" style="--c:${col}" data-i="${i}"><div class="flip"><div class="face back"><span>？</span></div><div class="face front">${inner}${tag}</div></div></div>`;
}
function openChestFlow(kind, s) {
  const rewards = genRewards(kind, s), best = Math.max(0, ...rewards.filter(r => r.t === 'gear').map(r => r.g.rar));
  const title = kind === 'boss' ? '首領獎勵寶箱' : '離線寶箱';
  const m = showModal(`<h2>${title}</h2><div class="chestStage"><div class="chest" id="chestBox">${iconHTML('icon_mall', 150)}<div class="glow"></div></div><div class="hint" id="chestHint">點擊寶箱開啟</div><div class="cardsx hide" id="cardsx">${rewards.map(cardHTML).join('')}</div></div><div class="mbtn"><button class="btn big" id="chestOk" disabled>領取</button></div>`, 'k-chest');
  let opened = false;
  const open = () => {
    if (opened) return; opened = true; unlockAudio(); $('chestBox').classList.add('shaking'); $('chestHint').textContent = '';
    setTimeout(() => { sfx('open'); $('chestBox').classList.remove('shaking'); $('chestBox').classList.add('burst'); const f = document.createElement('div'); f.className = 'bflash'; m.querySelector('.mbox').appendChild(f); setTimeout(() => f.remove(), 700);
      setTimeout(() => { $('chestBox').classList.add('hide'); $('cardsx').classList.remove('hide'); const cs = m.querySelectorAll('.cardx'); cs.forEach((c, i) => setTimeout(() => { c.classList.add('on'); sfx(i === cs.length - 1 && best >= 3 ? 'win' : 'coin'); if (rewards[i].t === 'gear' && rewards[i].g.rar >= 3) { c.classList.add('shine'); } if (i === cs.length - 1) $('chestOk').disabled = false; }, 350 + i * 450)); }, 380); }, 800);
  };
  $('chestBox').onclick = open; $('chestBox').onpointerdown = unlockAudio;
  $('chestOk').onclick = () => { hideModal(); writeSave(); renderPanel(); };
}
function showOffline(o) {
  const m = showModal(`<h2>離線收益</h2><div class="sub">你離開了 <b>${fmtDur(o.raw)}</b>${o.capped ? `（收益上限 ${OFFLINE_CAP / 3600} 小時）` : ''}</div>
  <div class="orows"><div class="orow">${iconHTML('gold_hud', 30)}<span>金幣</span><b id="oG">0</b></div><div class="orow">${iconHTML('fx_levelup_2', 30)}<span>經驗</span><b id="oX">0</b></div><div class="orow">${iconHTML('sk26', 30)}<span>擊殺</span><b id="oK">0</b></div><div class="orow">${iconHTML('sk35', 30)}<span>撿到裝備</span><b>${o.gearN} 件${o.eqN ? `<br><small>換上了 ${o.eqN} 件更好的</small>` : ''}</b></div>${o.chests ? `<div class="orow">${iconHTML('icon_mall', 30)}<span>離線寶箱</span><b>×${o.chests}</b></div>` : ''}</div>
  <p class="dim">離線效率 100%${o.ready ? '　首領已經在等你了！' : ''}</p><div class="mbtn"><button class="btn big" id="oOk">領取</button></div>`, 'k-off');
  const t0 = performance.now(), dur = 1300; (function step() { const k = clamp((performance.now() - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3); const g = $('oG'); if (!g) return; g.textContent = '+' + fmt(o.gold * e); $('oX').textContent = '+' + fmt(o.exp * e); $('oK').textContent = fmt(o.kills * e); if (k < 1) requestAnimationFrame(step); })();
  $('oOk').onclick = () => { hideModal(); sfx('coin'); coinBurstUI(); };
}
function coinBurstUI() { bumpGold(); }

// ================= 主迴圈、輸入、離線收益 =================
function applyOffline(fromHidden) {
  const now = Date.now(); if (!SV.last) return null; const raw = (now - SV.last) / 1000; if (raw < 60 || SV.gps <= 0) { return null; }
  const sec = Math.min(raw, OFFLINE_CAP), capped = raw > OFFLINE_CAP;
  const gold = Math.floor(SV.gps * sec), exp = Math.floor(SV.xps * sec), kills = Math.floor(SV.kps * sec);
  SV.gold += gold; addExp(exp); SV.stats.kills += kills; const need = needKills(); const wasReady = bossReady(); SV.kills = Math.min(need, SV.kills + kills);
  const gearN = Math.min(20, Math.floor(kills * 0.012 + Math.random())); let eqN = 0; const before = JSON.stringify(SV.gear);
  for (let i = 0; i < gearN; i++) { const r = giveGear(makeGear(SV.stage, rollRar(W_IDLE)), undefined, undefined, true); if (r.eq) eqN++; }
  const chests = Math.min(4, Math.floor(sec / 7200)); SV.chests += chests; calcStats(); writeSave();
  return { raw, sec, capped, gold, exp, kills, gearN, eqN, chests, ready: bossReady() };
}
// ---- 輸入 ----
const KEYS = {};
function kbUpdate() { INP.kx = (KEYS.d || KEYS.arrowright ? 1 : 0) - (KEYS.a || KEYS.arrowleft ? 1 : 0); INP.ky = (KEYS.s || KEYS.arrowdown ? 1 : 0) - (KEYS.w || KEYS.arrowup ? 1 : 0); INP.atk = INP.atk || false; }
function initInput() {
  window.addEventListener('keydown', e => {
    unlockAudio(); const k = e.key.toLowerCase(); if (!B.on) return;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    $('joyHint').classList.add('gone'); if (k === ' ' || k === 'j') { INP.atk = true; KEYS.atk = true; } else if (['k', 'shift', 'z'].includes(k)) { if (!e.repeat) INP.dash = true; } else if (['l', 'e', 'x'].includes(k)) { if (!e.repeat) INP.met = true; } else { KEYS[k] = true; kbUpdate(); }
  });
  window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (k === ' ' || k === 'j') { KEYS.atk = false; INP.atk = btnAtk; } else { KEYS[k] = false; kbUpdate(); } });
  window.addEventListener('blur', () => { for (const k in KEYS) KEYS[k] = false; kbUpdate(); INP.atk = false; btnAtk = false; });
  // 按鈕
  const hold = (id, on, off) => { const el = $(id); el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); unlockAudio(); on(); try { el.setPointerCapture(e.pointerId); } catch (x) { } }); const up = (e) => { e.stopPropagation(); off(); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', () => off()); };
  hold('bAtk', () => { btnAtk = true; INP.atk = true; }, () => { btnAtk = false; INP.atk = !!KEYS.atk; });
  hold('bDash', () => { INP.dash = true; }, () => { }); hold('bMet', () => { INP.met = true; }, () => { });
  // 虛擬搖桿（觸控／滑鼠；螢幕左側任何位置按下）
  const sc = $('scene'), joy = $('joy'), knob = $('knob'); let jid = null, ox = 0, oy = 0;
  sc.addEventListener('pointerdown', e => {
    if (!B.on || jid !== null) return; if (e.target.closest('button, .bossHud, #bossHud')) return; const r = sc.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; if (x > r.width * 0.64 && r.width < 700) return;
    unlockAudio(); $('joyHint').classList.add('gone'); jid = e.pointerId; ox = clamp(x, 70, r.width - 70); oy = clamp(y, 70, r.height - 70); joy.style.left = ox + 'px'; joy.style.top = oy + 'px'; joy.classList.add('on'); knob.style.transform = 'translate(-50%,-50%)'; INP.mx = INP.my = 0; try { sc.setPointerCapture(e.pointerId); } catch (x2) { }
  });
  sc.addEventListener('pointermove', e => { if (e.pointerId !== jid) return; const r = sc.getBoundingClientRect(); let dx = e.clientX - r.left - ox, dy = e.clientY - r.top - oy; const l = Math.hypot(dx, dy), M = 54; if (l > M) { dx = dx / l * M; dy = dy / l * M; } knob.style.transform = `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`; const m = Math.min(1, l / M); INP.mx = l > 8 ? dx / (l > M ? M : l) * m : 0; INP.my = l > 8 ? dy / (l > M ? M : l) * m : 0; if (l > 8) { INP.mx = dx / M; INP.my = dy / M; } else { INP.mx = INP.my = 0; } });
  const end = (e) => { if (e.pointerId !== jid) return; jid = null; INP.mx = INP.my = 0; joy.classList.remove('on'); };
  sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
}
let btnAtk = false;
// ---- 主迴圈 ----
let lastT = 0, saveT = 0, started = false, fpsN = 0, fpsT = 0, FPS = 60;
function frame(now) {
  requestAnimationFrame(frame); if (!started) return;
  const dtr = Math.min(0.05, (now - lastT) / 1000); lastT = now; FDT = dtr;
  if (B.on) {
    bossStep(dtr);
    const sl = dtr * B.slow; updFx(sl, 0, 0);
  } else {
    let dt = dtr * TS; while (dt > 0) { const d = Math.min(dt, 0.04); idleStep(d); dt -= d; }
    updFx(dtr, I.hero.x, I.hero.y);
  }
  if (B.on && window.PC && PC.auto && !B.res) botInput(PC.skill === undefined ? 0.7 : PC.skill);
  uiTick(dtr); render();
  saveT += dtr; if (saveT > 5) { saveT = 0; writeSave(); }
  fpsN++; fpsT += dtr; if (fpsT >= 1) { FPS = fpsN / fpsT; fpsN = 0; fpsT = 0; }
}
function boot() {
  loadSave(); if (Q.get('reset') === '1') { SV = defSave(); }
  calcStats(); cv = $('cv'); ctx = cv.getContext('2d'); initInput(); uiInit();
  if (window.ResizeObserver) new ResizeObserver(resizeCanvas).observe(cv.parentElement); window.addEventListener('resize', resizeCanvas); resizeCanvas();
  loadArt(() => {
    buildShadow(); buildProps(); uiIcons(); calcStats(); mkHero(true); I.hero.hp = ST.hp; refreshAllies(); renderPanel(); dispGold = SV.gold;
    $('loading').classList.add('hide'); const off = applyOffline(); if (off) { dispGold = SV.gold - off.gold; showOffline(off); }
    started = true; lastT = performance.now(); writeSave(); if (!SV.last) SV.last = Date.now();
    if (Q.get('autoboss') === '1') { SV.kills = needKills(); }
  }, p => { $('loadBar').style.width = (p * 100).toFixed(0) + '%'; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (started) writeSave(); }
    else if (started) { if (B.on) { SV.last = Date.now(); return; } const off = applyOffline(); if (off) { dispGold = SV.gold - off.gold; showOffline(off); } }
  });
  window.addEventListener('pagehide', () => { if (started) writeSave(); });
  requestAnimationFrame(frame);
}
function botInput(skill) {
  const b = B.boss, h = B.hero; INP.atk = false; INP.mx = INP.my = 0;
  {
        // 閃躲：若在預警範圍內，往外走
        let flee = null; for (const t of B.tele) { if (t.delay > 0 || t.t / t.dur < 0.35 || Math.random() > skill + 0.25) continue; if (t.kind === 'circle') { const d = Math.hypot(h.x - t.x, h.y - t.y); if (d < t.r + 24) flee = { x: h.x - t.x, y: h.y - t.y, d }; } else if (t.kind === 'line') { const d = ptSeg(h.x, h.y, t.x, t.y, t.x2, t.y2); if (d < t.w / 2 + 28) { const dx = t.x2 - t.x, dy = t.y2 - t.y; const l = Math.hypot(dx, dy) || 1; flee = { x: -dy / l * (Math.random() < 0.5 ? 1 : -1), y: dx / l }; } } else if (t.kind === 'wedge') { const a = Math.atan2(h.y - t.y, h.x - t.x); if (Math.abs(a - t.a) < t.half + 0.2) flee = { x: -Math.sin(t.a), y: Math.cos(t.a) }; } }
        for (const p of B.bp) { if (Math.random() < skill * 0.6 && Math.hypot(p.x - h.x, p.y - h.y) < 70) flee = flee || { x: -p.vy, y: p.vx }; }
        const dx = b.x - h.x, dy = b.y - h.y, d = Math.hypot(dx, dy);
        if (flee) { const l = Math.hypot(flee.x, flee.y) || 1; INP.mx = flee.x / l; INP.my = flee.y / l; if (B.skills.dash.cd <= 0 && skill > 0.5 && Math.random() < 0.2) INP.dash = true; }
        else if (d > b.r + 52) { INP.mx = dx / d; INP.my = dy / d; } else INP.atk = true;
        if (!flee && B.skills.meteor.cd <= 0) INP.met = true; if (!flee && d <= b.r + 60) INP.atk = true;
        for (const m of B.mins) if (m.hp > 0 && Math.hypot(m.x - h.x, m.y - h.y) < 60) INP.atk = true;
      }
}
// ---- 除錯／測試介面 ----
window.PC = {
  get SV() { return SV; }, get B() { return B; }, get I() { return I; }, get ST() { return ST; }, INP, CURVE, REC, FAST, get FPS() { return FPS; },
  pat(n) { if (B.on && B.boss.state !== 'dead') { B.boss.state = 'idle'; B.tele.length = 0; startPat(n); } }, calc: calcStats, startBoss, bossReady, applyOffline, showOffline, openChestFlow, renderPanel, writeSave, loadSave, buyUp, upLv, fmt,
  ff(sec) { FXON = false; const n = Math.round(sec / 0.05); for (let i = 0; i < n; i++) idleStep(0.05); FXON = true; },
  setUp(o) { for (const k in o) SV.up[k] = o[k]; calcStats(); mkHero(true); uiDirty.panel = 1; },
  ready() { SV.kills = needKills(); },
  setStage(n) { SV.stage = n; SV.kills = 0; I.mobs.length = 0; uiDirty.panel = 1; },
  // 機器人：貪婪購買，跳過首領（視為通過），回傳每關資料
  bot(maxStages, maxSec, fight, skill) {
    FXON = false; const W = { atk: 1, hp: 0.8, spd: 1.6, crit: 1, cdmg: 1, gold: 1.2, ms: 0.25 }; const out = []; let t = 0, deaths = 0, lastReady = 0;
    const save = JSON.stringify(SV); SV = defSave(); SV.gold = 30; calcStats(); mkHero(true); I.mobs.length = 0; I.projs.length = 0; I.allies = []; I.t = 0;
    while (t < maxSec && SV.stage <= maxStages) {
      for (let i = 0; i < 20; i++) idleStep(0.05); t += 1;
      for (let k = 0; k < 40; k++) { let best = null, bv = 1e18; for (const u of UPS) { const L = upLv(u.id); if (L >= u.max) continue; const c = upCost(u, L) / W[u.id]; if (c < bv && upCost(u, L) <= SV.gold) { bv = c; best = u; } } if (!best) break; SV.gold -= upCost(best, upLv(best.id)); SV.up[best.id] = upLv(best.id) + 1; calcStats(); }
      if (!SV.allies.elf && SV.gold > 800) { SV.gold -= 600; SV.allies.elf = true; refreshAllies(); } if (!SV.allies.mage && SV.gold > 7000) { SV.gold -= 6000; SV.allies.mage = true; refreshAllies(); }
      if (I.hero.dead > 0 && I.hero.dead < 0.06) deaths++;
      if (bossReady() && fight) { if (t < (PC._cool || 0)) continue; FXON = false; const fr = PC.fightBot({ skill }); FXON = false; out.push({ stage: SV.stage - (fr.res === 'win' ? 1 : 0), t, power: Math.round(ST.power), atk: Math.round(ST.atk), hp: Math.round(ST.hp), dps: Math.round(ST.dps), res: fr.res, ft: +fr.t.toFixed(1), heroHp: +fr.heroHp.toFixed(2), bossHp: +fr.bossHp.toFixed(2) }); if (fr.res !== 'win') PC._cool = t + 25; I.mobs.length = 0; continue; }
      if (bossReady() && !fight) { out.push({ stage: SV.stage, t, dt: t - lastReady, power: Math.round(ST.power), atk: Math.round(ST.atk), hp: Math.round(ST.hp), dps: Math.round(ST.dps), lvl: SV.lvl, gold: Math.round(SV.gold), deaths }); lastReady = t; SV.stage++; SV.kills = 0; I.mobs.length = 0; I.projs.length = 0; }
    }
    const res = { out, ups: Object.assign({}, SV.up) }; SV = JSON.parse(save); calcStats(); mkHero(true); FXON = true; return res;
  },
  // 首領戰機器人：簡單閃避＋輸出，驗證數值平衡
  fightBot(opts) {
    opts = opts || {}; const skill = opts.skill === undefined ? 0.7 : opts.skill; startBoss(); FXON = false; let n = 0; const b = B.boss, h = B.hero; let dashCd = 0;
    while (B.on && n < 20000) {
      n++; INP.atk = false; INP.mx = INP.my = 0;
      if (!B.res) botInput(skill);
      bossStep(1 / 30); CAM.hitstop = 0;
    }
    const r = { res: B.res, t: B.t, heroHp: h.hp / h.max, bossHp: b.hp / b.max, enr: b.enr }; INP.atk = false; INP.mx = INP.my = 0; if (B.on) { B.boss.hp = 1; B.res = B.res || 'lose'; } hideModal(); B.on = false; uiBossEnd(); FXON = true; calcStats(); mkHero(true); return r;
  },
};
boot();

})();
