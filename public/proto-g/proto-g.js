'use strict';
(() => {
// ================= 吞噬深淵：資料與設定 =================
const Q = new URLSearchParams(location.search);
const ART_BASE = Q.get('art') || '../assets/art-preview/';
const SAVE_KEY = 'proto-g-save-v1';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const rint = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmt = n => { n = Math.floor(n); if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'; if (n >= 1e4) return (n / 1e3).toFixed(1) + 'K'; return '' + n; };
let SIM = false;

// 物件圖：[圖集, x, y, w, h]；pt＝pr3-town，pv＝pv-town
const PROPS = {
  church: ['pt', 6, 16, 172, 200], shop: ['pt', 192, 12, 140, 112], tavern: ['pt', 346, 10, 140, 114], magic: ['pt', 520, 8, 100, 116], barn: ['pt', 660, 8, 128, 116],
  oak: ['pt', 808, 12, 84, 110], apple: ['pt', 906, 26, 84, 96],
  dagger: ['pt', 298, 608, 84, 86], knife: ['pt', 394, 608, 86, 86], sword: ['pt', 494, 608, 82, 86], bow: ['pt', 592, 608, 82, 86], staff: ['pt', 890, 608, 72, 86], wand: ['pt', 6, 730, 84, 84],
  cap: ['pt', 202, 738, 84, 68], helm: ['pt', 308, 730, 68, 84], hat: ['pt', 398, 734, 84, 76], vest: ['pt', 508, 730, 62, 84], mail: ['pt', 794, 730, 76, 84], gloves: ['pt', 104, 832, 84, 76], gaunt: ['pt', 202, 830, 84, 80],
  barrel: ['pt', 302, 828, 48, 64], crate: ['pt', 366, 828, 52, 64], lamp: ['pt', 444, 828, 28, 64], stall: ['pt', 498, 832, 52, 60],
  cathedral: ['pv', 22, 8, 172, 208], cave_g: ['pv', 240, 6, 256, 146], temple: ['pv', 596, 6, 150, 146], cave_b: ['pv', 844, 18, 256, 134], spire: ['pv', 1212, 6, 126, 146], cave_l: ['pv', 1450, 6, 252, 146], cave_i: ['pv', 1762, 6, 232, 146], gate: ['pv', 48, 228, 204, 146],
  h1: ['pv', 316, 230, 122, 116], h2: ['pv', 466, 230, 132, 116], h3: ['pv', 624, 230, 124, 116], h4: ['pv', 786, 230, 108, 116],
  tree: ['pv', 924, 256, 84, 88], pine: ['pv', 1028, 228, 72, 116], spine: ['pv', 1124, 228, 76, 116], willow: ['pv', 1218, 262, 84, 82], palm: ['pv', 1316, 228, 84, 116], dead: ['pv', 1414, 238, 84, 106],
  portal: ['pv', 1610, 230, 84, 114], portal2: ['pv', 1806, 234, 84, 110],
  pot_r: ['pv', 1190, 1256, 60, 84], pot_b: ['pv', 1288, 1256, 58, 84], pot_g: ['pv', 1380, 1256, 72, 84], scroll: ['pv', 1472, 1260, 84, 76],
  book: ['pv', 8, 1376, 80, 86], pot_o: ['pv', 110, 1376, 72, 86], leaf: ['pv', 202, 1376, 84, 86], pot_p: ['pv', 316, 1376, 52, 86], pack: ['pv', 790, 1376, 82, 86], chest: ['pv', 888, 1384, 84, 70],
  cry_p: ['pv', 996, 1376, 64, 86], log: ['pv', 1084, 1384, 84, 70], ore: ['pv', 1182, 1380, 84, 78], cry_b: ['pv', 1288, 1376, 70, 86], feather: ['pv', 1382, 1376, 76, 86], ore_s: ['pv', 1480, 1376, 76, 86],
  bench: ['pv', 1570, 1400, 60, 42], fence: ['pv', 1636, 1410, 60, 32], lamp2: ['pv', 1722, 1376, 22, 66], sign: ['pv', 1784, 1376, 28, 66], flag: ['pv', 1844, 1376, 40, 66], grave: ['pv', 1900, 1398, 60, 44],
};
// 物件種類：s＝佔地半徑（決定能不能吞）、w＝圖寬倍率、c＝後備顏色
const OBJ = {
  // 第 0 階：小東西
  pot_r: { s: 6, c: '#d03030' }, pot_b: { s: 6, c: '#3060d0' }, pot_g: { s: 6, c: '#30a040' }, pot_o: { s: 6, c: '#e08020' }, pot_p: { s: 6, c: '#9040c0' },
  scroll: { s: 7, c: '#e8d8a0' }, book: { s: 7, c: '#6a3a8a' }, leaf: { s: 6, c: '#c8a030' }, feather: { s: 6, c: '#d8e0f0' }, cry_b: { s: 8, c: '#60b0ff' }, cry_p: { s: 8, c: '#b060ff' },
  ore: { s: 8, c: '#8a7a6a' }, ore_s: { s: 8, c: '#b0b8c0' }, dagger: { s: 7, c: '#c0c0c8' }, sword: { s: 8, c: '#c0c0c8' }, bow: { s: 8, c: '#8a5a30' }, staff: { s: 8, c: '#8a6a40' }, wand: { s: 7, c: '#8a6a40' },
  cap: { s: 7, c: '#8a5a30' }, helm: { s: 8, c: '#9aa0a8' }, hat: { s: 8, c: '#3a4a9a' }, vest: { s: 8, c: '#8a5a30' }, mail: { s: 9, c: '#9aa0a8' }, gloves: { s: 7, c: '#8a5a30' }, gaunt: { s: 8, c: '#9aa0a8' },
  rock: { s: 9, c: '#7a7068', fx: 1 },
  // 第 1 階：木桶、籬笆、路燈
  barrel: { s: 13, c: '#8a5a30' }, crate: { s: 13, c: '#a87a40' }, lamp: { s: 12, c: '#3a3a3a', w: 1.6, light: 1 }, lamp2: { s: 12, c: '#3a3a3a', w: 1.6, light: 1 }, sign: { s: 12, c: '#7a5a30', w: 1.6 },
  flag: { s: 13, c: '#c03030', w: 1.8 }, fence: { s: 16, c: '#7a5a30', w: 2.6 }, bench: { s: 16, c: '#7a5a30', w: 2.4 }, pack: { s: 14, c: '#8a5a30' }, grave: { s: 15, c: '#888', w: 2.2 }, log: { s: 18, c: '#7a5030', w: 2.4 },
  chest: { s: 14, c: '#c09040', power: 1 },
  // 第 2 階：攤車、樹、房子
  stall: { s: 26, c: '#b07040', w: 2.6 }, oak: { s: 30, c: '#3a7a30', w: 2.4 }, apple: { s: 30, c: '#4a8a30', w: 2.4 }, tree: { s: 30, c: '#2a6a30', w: 2.4 }, pine: { s: 28, c: '#2a5a30', w: 2.2 },
  spine: { s: 28, c: '#c0d8e0', w: 2.2 }, willow: { s: 30, c: '#6a8a40', w: 2.4 }, palm: { s: 30, c: '#5a8a30', w: 2.4 }, dead: { s: 28, c: '#5a4a3a', w: 2.4 }, portal: { s: 36, c: '#8a60ff', w: 2.2 }, portal2: { s: 36, c: '#ff6080', w: 2.2 },
  h1: { s: 52, c: '#8a6a50', w: 2.3 }, h2: { s: 54, c: '#8a5a40', w: 2.3 }, h3: { s: 52, c: '#6a5a8a', w: 2.3 }, h4: { s: 50, c: '#5a6a8a', w: 2.2 },
  shop: { s: 58, c: '#6a8a40', w: 2.3 }, tavern: { s: 60, c: '#7a5a40', w: 2.3 }, magic: { s: 56, c: '#7a4aa0', w: 2.1 }, barn: { s: 64, c: '#8a5a30', w: 2.3 },
  // 第 3 階：高塔、神殿、洞窟
  spire: { s: 88, c: '#4a3a5a', w: 2.0 }, temple: { s: 96, c: '#c8c0b0', w: 2.2 }, church: { s: 104, c: '#c8b890', w: 2.0 }, cathedral: { s: 112, c: '#8a8aa0', w: 2.0 }, gate: { s: 108, c: '#5a3a7a', w: 2.3 },
  cave_g: { s: 120, c: '#4a5a3a', w: 2.4 }, cave_b: { s: 120, c: '#7a5a3a', w: 2.4 }, cave_l: { s: 122, c: '#8a3a20', w: 2.4 }, cave_i: { s: 120, c: '#a0c8e0', w: 2.4 },
};
const TIER_NAME = ['小物件', '木桶、籬笆、小怪', '樹木、房屋、中型怪', '高塔、神殿、巨獸'];
const TIER_MAX = [9, 20, 66, 125];
const LOOT = ['pot_r', 'pot_b', 'pot_g', 'pot_o', 'pot_p', 'scroll', 'book', 'leaf', 'feather', 'cry_b', 'cry_p', 'ore', 'ore_s', 'dagger', 'sword', 'bow', 'staff', 'wand', 'cap', 'helm', 'hat', 'vest', 'mail', 'gloves', 'gaunt', 'rock'];
// 怪物：s＝佔地半徑、spd＝速度、hostile＝比你大時會攻擊
const MOB = {
  slime: { key: '9', n: '史萊姆', s: 14, spd: 55 }, spider: { key: '27', n: '洞穴蜘蛛', s: 16, spd: 85 }, skel: { key: '54', n: '骷髏兵', s: 16, spd: 60, hostile: 1 },
  bear: { key: '8', n: '棕熊', s: 36, spd: 95, hostile: 1 }, yeti: { key: '16', n: '雪猿', s: 40, spd: 85, hostile: 1 }, griffin: { key: '23', n: '獅鷲', s: 38, spd: 120 }, garg: { key: '22', n: '石像鬼', s: 40, spd: 90, hostile: 1 },
  golem: { key: '17', n: '冰晶魔像', s: 90, spd: 55, hostile: 1 }, giant: { key: '57', n: '冰巨人', s: 98, spd: 55, hostile: 1 }, demon: { key: '49', n: '地獄魔將', s: 92, spd: 70, hostile: 1 }, knight: { key: '41', n: '暗黑騎士', s: 86, spd: 75, hostile: 1 }, fire: { key: '25', n: '炎魔', s: 94, spd: 65, hostile: 1 },
};
const MOB_TIER = { slime: 1, spider: 1, skel: 1, bear: 2, yeti: 2, griffin: 2, garg: 2, golem: 3, giant: 3, demon: 3, knight: 3, fire: 3 };
// 關卡
const LEVELS = [
  { n: '寧靜小鎮', ground: ['tile2', '11'], road: ['tile', '1'], tint: 'rgba(255,190,120,0.05)', trees: ['oak', 'apple', 'tree'], houses: ['h1', 'h2', 'shop', 'tavern'], big: ['church'], rock: 'rock_grass', small: ['slime'], mid: ['bear'], large: [], boss: { key: '8', n: '巨熊王', s: 115 }, W: 2400 },
  { n: '豐收農莊', ground: ['tile2', '14'], road: ['tile2', '19'], tint: 'rgba(255,200,80,0.06)', trees: ['apple', 'oak', 'willow'], houses: ['barn', 'h2', 'h1', 'stall'], big: ['church'], rock: 'rock_grass', small: ['slime', 'spider'], mid: ['bear', 'griffin'], large: [], boss: { key: '27', n: '巨蛛女王', s: 140 }, W: 2500, fences: 1 },
  { n: '古代遺跡', ground: ['tile', '17'], road: ['tile', '4'], tint: 'rgba(200,170,120,0.06)', trees: ['dead', 'tree', 'willow'], houses: ['h3', 'magic', 'h4'], big: ['temple', 'spire'], rock: 'rock_grass', small: ['skel', 'spider'], mid: ['garg', 'griffin'], large: ['golem'], boss: { key: '17', n: '遠古魔像', s: 160 }, W: 2600 },
  { n: '沙漠綠洲', ground: ['tile2', '9'], road: ['tile', '15'], tint: 'rgba(255,170,60,0.07)', trees: ['palm', 'dead'], houses: ['h4', 'stall', 'h1'], big: ['cave_b', 'temple'], rock: 'rock_desert', small: ['spider', 'skel'], mid: ['griffin', 'garg'], large: ['fire'], boss: { key: '25', n: '炎魔', s: 195 }, W: 2700 },
  { n: '冰封要塞', ground: ['tile2', '10'], road: ['tile', '22'], tint: 'rgba(120,170,255,0.06)', trees: ['spine', 'pine'], houses: ['h3', 'h4', 'h2'], big: ['cave_i', 'spire'], rock: 'rock_snow', small: ['skel', 'slime'], mid: ['yeti', 'griffin'], large: ['golem', 'giant'], boss: { key: '57', n: '冰巨人', s: 225 }, W: 2800 },
  { n: '幽暗森林', ground: ['tile2', '5'], road: ['tile', '18'], tint: 'rgba(60,120,80,0.08)', trees: ['pine', 'tree', 'willow', 'oak'], houses: ['magic', 'h3'], big: ['cave_g', 'temple'], rock: 'rock_grass', small: ['spider', 'slime'], mid: ['bear', 'garg'], large: ['knight', 'golem'], boss: { key: '41', n: '暗黑騎士', s: 245 }, W: 2900 },
  { n: '熔岩城', ground: ['tile2', '12'], road: ['tile', '20'], tint: 'rgba(255,90,30,0.08)', trees: ['dead'], houses: ['h4', 'tavern', 'h1'], big: ['cave_l', 'spire'], rock: 'rock_volcanic', small: ['skel', 'spider'], mid: ['garg', 'griffin'], large: ['fire', 'demon'], boss: { key: '43', n: '紅龍', s: 265 }, W: 3000 },
  { n: '魔王城', ground: ['tile', '6'], road: ['tile', '21'], tint: 'rgba(140,60,200,0.08)', trees: ['dead', 'pine'], houses: ['magic', 'h3', 'h4'], big: ['cathedral', 'gate', 'spire'], rock: 'rock_volcanic', small: ['skel', 'slime'], mid: ['garg', 'yeti'], large: ['demon', 'knight', 'giant'], boss: { key: '61', n: '深淵魔王', s: 290 }, W: 3100 },
];
// 永久升級（金幣）
const UPG = [
  { k: 'size', n: '起始大小', d: l => `開局尺寸 ${startR(l)}`, ic: '⭕' },
  { k: 'grow', n: '成長效率', d: l => `吞東西長大 +${l * 8}%`, ic: '📈' },
  { k: 'speed', n: '移動速度', d: l => `移動速度 +${l * 6}%（追怪、搶時間）`, ic: '💨' },
  { k: 'time', n: '回合時間', d: l => `每關時間 ${roundTime(l)} 秒`, ic: '⏳' },
  { k: 'magnet', n: '磁吸範圍', d: l => l ? `自動吸過來的範圍：洞口外 ${l * 12}%` : '尚未擁有：小東西不會自己靠過來', ic: '🧲' },
];
const UPG_MAX = 10;
const UPG_COST = [40, 70, 110, 160, 220, 300, 400, 520, 660, 820];
const startR = l => 20 + l * 2.5;
const roundTime = l => 120 + l * 8;
const growMul = l => 1 + l * 0.08;
const speedMul = l => 1 + l * 0.06;
const SKINS = [
  { k: 'abyss', n: '深淵藍', rim: '#5ab8ff', glow: '70,140,255', cost: 0 },
  { k: 'jade', n: '翡翠綠', rim: '#5affb0', glow: '40,220,140', cost: 300 },
  { k: 'lava', n: '熔岩紅', rim: '#ff7a3a', glow: '255,90,30', cost: 500 },
  { k: 'star', n: '星辰紫', rim: '#c48aff', glow: '160,90,255', cost: 800 },
  { k: 'gold', n: '黃金深淵', rim: '#ffd84a', glow: '255,200,60', cost: 1500 },
];
const ABIL = [
  { k: 'none', n: '無', d: '不帶技能', cost: 0 },
  { k: 'dash', n: '衝刺', d: '0.8 秒內速度 ×2.5，冷卻 7 秒。追逃跑的怪、躲攻擊', cost: 400 },
  { k: 'vortex', n: '漩渦', d: '3 秒內把周圍能吞的東西全吸過來，冷卻 18 秒', cost: 800 },
];
const POWERS = {
  magnet: { n: '磁吸', d: '周圍能吞的東西自動飛過來', t: 10, c: '#7ad8ff', ic: '🧲' },
  burst: { n: '爆發成長', d: '尺寸立刻變大', t: 0, c: '#ff9a40', ic: '💥' },
  time: { n: '時間 +10 秒', d: '多 10 秒', t: 0, c: '#9aff7a', ic: '⏳' },
  double: { n: '雙倍分數', d: '分數 ×2', t: 12, c: '#ffd84a', ic: '✨' },
};

// ================= 存檔 =================
function defSave() { return { v: 1, coins: 0, max: 0, sel: 0, upg: { size: 0, grow: 0, speed: 0, time: 0, magnet: 0 }, skins: ['abyss'], skin: 'abyss', abils: ['none'], abil: 'none', best: {}, stars: {}, mute: 0, plays: 0 }; }
let S = null;
function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.v === 1) { const d = defSave(); S = Object.assign(d, s); S.upg = Object.assign(defSave().upg, s.upg); return; } } catch (e) { }
  S = defSave();
}
function writeSave() { if (SIM) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }

// ================= 音效 =================
let AC = null;
function sfx(name, pitch) {
  if (SIM || (S && S.mute)) return;
  try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  if (AC.state === 'suspended') AC.resume();
  const P = SFXP[name]; if (!P) return; const t = AC.currentTime, k = pitch || 1;
  for (const p of P) {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = p[0]; const t0 = t + (p[4] || 0);
    o.frequency.setValueAtTime(p[1] * k, t0); o.frequency.exponentialRampToValueAtTime(Math.max(30, p[2] * k), t0 + p[3]);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(p[5] || 0.12, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + p[3]);
    o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + p[3] + 0.05);
  }
}
const SFXP = {
  gulp: [['sine', 520, 160, 0.12, 0, 0.1]],
  big: [['sine', 260, 60, 0.35, 0, 0.18], ['triangle', 140, 40, 0.4, 0.05, 0.12]],
  combo: [['triangle', 700, 1100, 0.08, 0, 0.06]],
  grow: [['triangle', 400, 800, 0.2, 0, 0.1], ['triangle', 600, 1200, 0.25, 0.1, 0.1], ['sine', 900, 1800, 0.3, 0.2, 0.08]],
  hit: [['sawtooth', 220, 70, 0.3, 0, 0.14], ['square', 120, 50, 0.25, 0.05, 0.08]],
  bump: [['square', 160, 90, 0.08, 0, 0.05]],
  power: [['triangle', 500, 1000, 0.15, 0, 0.1], ['triangle', 750, 1500, 0.2, 0.1, 0.1], ['sine', 1000, 2000, 0.3, 0.2, 0.08]],
  boss: [['sawtooth', 90, 50, 0.9, 0, 0.18], ['square', 110, 60, 0.7, 0.2, 0.1]],
  free: [['sawtooth', 200, 400, 0.25, 0, 0.12]],
  win: [['triangle', 523, 523, 0.15, 0, 0.12], ['triangle', 659, 659, 0.15, 0.15, 0.12], ['triangle', 784, 784, 0.3, 0.3, 0.12], ['triangle', 1046, 1046, 0.5, 0.45, 0.12]],
  lose: [['sawtooth', 300, 150, 0.4, 0, 0.1], ['sawtooth', 200, 90, 0.6, 0.3, 0.1]],
  tick: [['square', 900, 900, 0.04, 0, 0.04]],
  click: [['sine', 700, 500, 0.05, 0, 0.06]],
  buy: [['triangle', 600, 1200, 0.15, 0, 0.1]],
  deny: [['square', 180, 140, 0.12, 0, 0.06]],
  dash: [['sawtooth', 300, 900, 0.2, 0, 0.06]],
};

// ================= 美術（沿用圖集；載入失敗改用圖形）=================
const ATLAS = {"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_arrow_rain_0":[914,0,128,128],"fx_arrow_rain_1":[1044,0,128,128],"fx_arrow_rain_2":[1174,0,128,128],"fx_arrow_rain_3":[1304,0,128,128],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_counter_barrier_0":[784,464,128,96],"fx_counter_barrier_1":[914,464,128,96],"fx_counter_barrier_2":[1044,464,128,96],"fx_counter_barrier_3":[1174,464,128,96],"fx_wind_shot_0":[1304,464,96,96],"fx_wind_shot_1":[1402,464,96,96],"fx_wind_shot_2":[1500,464,96,96],"fx_wind_shot_3":[1598,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_precision_0":[98,562,96,96],"fx_precision_1":[196,562,96,96],"fx_precision_2":[294,562,96,96],"fx_precision_3":[392,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_portal_spin_0":[1018,562,96,96],"fx_portal_spin_1":[1116,562,96,96],"fx_portal_spin_2":[1214,562,96,96],"fx_portal_spin_3":[1312,562,96,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"rock_snow":[1978,660,64,64],"rock_volcanic":[0,726,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_smith_smoke_0":[872,726,48,48],"fx_smith_smoke_1":[922,726,48,48],"fx_smith_smoke_2":[972,726,48,48],"fx_smith_smoke_3":[1022,726,48,48],"ground_marker":[1072,726,64,32],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32],"fx_projectile_magic_0":[1206,726,32,32],"fx_projectile_magic_1":[1240,726,32,32],"fx_projectile_magic_2":[1274,726,32,32],"fx_projectile_magic_3":[1308,726,32,32],"fx_water_splash_0":[1342,726,32,32],"fx_water_splash_1":[1376,726,32,32],"fx_water_splash_2":[1410,726,32,32],"fx_water_splash_3":[1444,726,32,32],"fx_aura_haste_0":[1478,726,64,24],"fx_aura_haste_1":[1544,726,64,24],"fx_aura_haste_2":[1610,726,64,24],"fx_aura_haste_3":[1676,726,64,24],"fx_projectile_arrow_0":[1742,726,48,16]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024},"town":{"tree_charred":[1408,222,96,128],"tree_desert":[1310,222,96,128],"prop_flag_red":[1832,1371,64,72],"prop_flag_blue":[1766,1371,64,72],"prop_fence_h":[1634,1371,64,72],"prop_fence_post":[1700,1371,64,72],"gate_chaos":[98,394,96,128],"gate_pride":[1800,222,96,128],"cave_chaos_temple":[0,222,300,170]}};
const IMG = {}, IMG_OK = {};
const ART_FILES = { ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp', pv: 'pv-town.webp', pt: 'pr3-town.webp' };
const ART_VER = { tile2: 21, pv: 21, pt: 21 };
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


// 物件（底部中心對齊）。rot＝傾倒角度；sc＝縮放；dark＝變暗（掉進洞裡）
function drawProp(ctx, key, x, y, w, rot, dark, gold) {
  const P = PROPS[key], im = P && IMG_OK[P[0]] ? IMG[P[0]] : null;
  const h = P ? w * P[4] / P[3] : w;
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot);
  if (im) ctx.drawImage(im, P[1], P[2], P[3], P[4], -w / 2, -h, w, h);
  else { // 後備圖形
    const o = OBJ[key] || { c: '#888' }; ctx.fillStyle = o.c;
    if (o.s >= 40) { ctx.fillRect(-w * 0.4, -h * 0.55, w * 0.8, h * 0.55); ctx.fillStyle = shade(o.c, 0.6); ctx.beginPath(); ctx.moveTo(-w * 0.48, -h * 0.55); ctx.lineTo(0, -h); ctx.lineTo(w * 0.48, -h * 0.55); ctx.fill(); }
    else if (o.s >= 26) { ctx.fillStyle = '#5a3a20'; ctx.fillRect(-w * 0.06, -h * 0.4, w * 0.12, h * 0.4); ctx.fillStyle = o.c; ctx.beginPath(); ctx.arc(0, -h * 0.62, w * 0.36, 0, 7); ctx.fill(); }
    else { ctx.beginPath(); ctx.ellipse(0, -h * 0.4, w * 0.36, h * 0.4, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = Math.max(1, w * 0.05); ctx.stroke(); }
  }
  if (gold) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35 + Math.sin(performance.now() / 150) * 0.15; ctx.fillStyle = '#ffc830'; ctx.beginPath(); ctx.ellipse(0, -h * 0.45, w * 0.55, h * 0.6, 0, 0, 7); ctx.fill(); }
  ctx.restore(); return h;
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return `rgb(${clamp(Math.round(r * k), 0, 255)},${clamp(Math.round(g * k), 0, 255)},${clamp(Math.round(b * k), 0, 255)})`; }
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function propCanvas(key, size) { const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.width = c.height = size * d; c.style.width = c.style.height = size + 'px'; const g = c.getContext('2d'); g.scale(d, d); const P = PROPS[key]; const w = P ? Math.min(size * 0.9, size * 0.9 * P[3] / P[4]) : size * 0.8; drawProp(g, key, size / 2, size * 0.95, w); return c; }
function mobCanvas(key, size, black) { const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.width = c.height = size * d; c.style.width = c.style.height = size + 'px'; const g = c.getContext('2d'); g.scale(d, d); drawSpr(g, key, 'idle', 0, 0, size / 2, size * 0.96, size * 0.95, false, 0, black ? '#000' : null); if (black) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#0a0612'; g.fillRect(0, 0, size, size); } return c; }

// ================= 回合模擬 =================
let G = null;
const FIT = 0.92, GROW = 0.12;
// 吞比自己小很多的東西，成長效益遞減（逼你去吃同級的東西）
const eff = (s, r) => clamp(s / (0.25 * r), 0.12, 1);
function hr() { return G.hole.r; }
function newRound(li) {
  const L = LEVELS[li], W = L.W, r0 = startR(S.upg.size);
  G = {
    li, L, W, t: 0, tl: roundTime(S.upg.time), score: 0, objs: [], mobs: [], falls: [], roads: [], lights: [],
    hole: { x: W / 2, y: W / 2, vx: 0, vy: 0, kx: 0, ky: 0, A: r0 * r0, r: r0, r0, pulse: 0, hurt: 0, bump: 0 },
    combo: 0, lastEat: -9, maxCombo: 0, powers: {}, boss: null, state: 'play', endT: 0, eaten: 0, lv: sizeLv(r0), tier: tierOf(r0),
    abilCd: 0, abilT: 0, shake: 0, inX: 0, inY: 0, respT: 0, result: null, bossSeen: false, warn20: false,
  };
  genMap(); return G;
}
function sizeLv(r) { return Math.max(1, Math.floor(Math.log(r / 18) / Math.log(1.2)) + 1); }
function lvR(lv) { return 18 * Math.pow(1.2, lv - 1); }
function tierOf(r) { let t = 0; for (let i = 0; i < 4; i++) if (r * FIT >= TIER_MAX[i] * 0.999) t = i + 1; return t; }
// ---------- 地圖產生 ----------
function genMap() {
  const L = G.L, W = G.W, sp = 560, rw = 84, occ = [];
  const free = (x, y, s) => { if (x < s + 30 || y < s + 30 || x > W - s - 30 || y > W - s - 30) return false; if (Math.hypot(x - W / 2, y - W / 2) < 170 + s) return false; for (const o of occ) if (Math.hypot(o[0] - x, o[1] - y) < o[2] + s + 6) return false; return true; };
  const onRoad = (x, y, s) => G.roads.some(r => x + s > r[0] && x - s < r[0] + r[2] && y + s > r[1] && y - s < r[1] + r[3]);
  const add = (k, x, y, o) => { const s = OBJ[k].s * (o && o.sc || 1); const ob = { k, x, y, s, gold: false, vx: 0, vy: 0, fall: 0 }; if (o) Object.assign(ob, o); ob.s = s; G.objs.push(ob); if (s >= 11) occ.push([x, y, s * 0.85]); if (OBJ[k].light) G.lights.push(ob); return ob; };
  const tryAdd = (k, x, y, n, o) => { for (let i = 0; i < (n || 1); i++) { const s = OBJ[k].s * (o && o.sc || 1); const xx = i ? x + rnd(-40, 40) : x, yy = i ? y + rnd(-40, 40) : y; if (free(xx, yy, s) && (OBJ[k].light || !onRoad(xx, yy, s * 0.6))) return add(k, xx, yy, o); } return null; };
  for (let p = sp / 2; p < W; p += sp) { G.roads.push([p - rw / 2, 0, rw, W]); G.roads.push([0, p - rw / 2, W, rw]); }
  // 路燈
  for (let p = sp / 2; p < W; p += sp) for (let q = 80; q < W; q += 190) { tryAdd(pick(['lamp', 'lamp2']), p + (q % 380 < 190 ? -1 : 1) * (rw / 2 + 14), q); tryAdd(pick(['lamp', 'lamp2']), q, p + (q % 380 < 190 ? -1 : 1) * (rw / 2 + 14)); }
  // 街區
  const blocks = []; for (let bx = -sp / 2; bx < W; bx += sp) for (let by = -sp / 2; by < W; by += sp) blocks.push([bx + rw / 2, by + rw / 2, sp - rw]);
  blocks.sort(() => Math.random() - 0.5);
  let bigN = Math.min(2 + Math.floor(G.li / 2), L.big.length * 2);
  for (const [bx, by, bs] of blocks) {
    const cx = bx + bs / 2, cy = by + bs / 2; if (cx < 0 || cy < 0 || cx > W || cy > W) continue;
    const r = Math.random(); let type = r < 0.38 ? 'houses' : r < 0.6 ? 'park' : r < 0.78 ? 'plaza' : 'field';
    if (bigN > 0 && Math.hypot(cx - W / 2, cy - W / 2) > 500 && Math.random() < 0.5) type = 'big';
    if (type === 'big') { if (tryAdd(pick(L.big), cx, cy + 40)) bigN--; for (let i = 0; i < 6; i++) tryAdd(pick(L.trees), bx + rnd(30, bs - 30), by + rnd(30, bs - 30)); for (let i = 0; i < 10; i++) tryAdd(pick(['barrel', 'crate', 'flag', 'sign']), bx + rnd(20, bs - 20), by + rnd(20, bs - 20)); }
    if (type === 'houses') { for (const [ux, uy] of [[0.25, 0.27], [0.75, 0.27], [0.25, 0.75], [0.75, 0.75]]) { if (Math.random() < 0.85) tryAdd(pick(L.houses), bx + bs * ux + rnd(-15, 15), by + bs * uy + rnd(-10, 10), 3); } for (let i = 0; i < 14; i++) tryAdd(pick(['barrel', 'crate', 'barrel', 'pack', 'bench', 'sign']), bx + rnd(20, bs - 20), by + rnd(20, bs - 20)); for (let i = 0; i < 3; i++) tryAdd(pick(L.trees), bx + rnd(30, bs - 30), by + rnd(30, bs - 30)); }
    if (type === 'park') { for (let i = 0; i < 12; i++) tryAdd(pick(L.trees), bx + rnd(30, bs - 30), by + rnd(30, bs - 30)); for (let i = 0; i < 6; i++) tryAdd(pick(['bench', 'log', 'grave', 'flag']), bx + rnd(20, bs - 20), by + rnd(20, bs - 20)); if (Math.random() < 0.3) tryAdd(pick(['portal', 'portal2']), cx, cy); }
    if (type === 'plaza') { for (let i = 0; i < 7; i++) tryAdd('stall', bx + rnd(40, bs - 40), by + rnd(40, bs - 40)); for (let i = 0; i < 22; i++) tryAdd(pick(['barrel', 'crate', 'flag', 'pack', 'sign']), bx + rnd(20, bs - 20), by + rnd(20, bs - 20)); }
    if (type === 'field') { for (let y = by + 40; y < by + bs - 20; y += 90) for (let x = bx + 40; x < bx + bs - 30; x += 60) if (Math.random() < 0.6) tryAdd('fence', x, y); for (let i = 0; i < 4; i++) tryAdd(pick(L.trees), bx + rnd(30, bs - 30), by + rnd(30, bs - 30)); for (let i = 0; i < 6; i++) tryAdd(pick(['log', 'crate', 'barrel']), bx + rnd(20, bs - 20), by + rnd(20, bs - 20)); }
  }
  // 小東西（滿地都是）
  const n0 = Math.round(W * W / 7000 * (1 - G.li * 0.07));
  for (let i = 0; i < n0; i++) { const k = pick(LOOT), x = rnd(30, W - 30), y = rnd(30, W - 30); if (Math.hypot(x - W / 2, y - W / 2) < 60) continue; add(k, x, y, { sc: rnd(0.85, 1.2) }); }
  // 金色物件與寶箱
  for (const o of G.objs) if (o.s <= 20 && !OBJ[o.k].light && Math.random() < 0.004) o.gold = true;
  for (let i = 0; i < 4; i++) for (let k = 0; k < 30; k++) { const x = rnd(100, W - 100), y = rnd(100, W - 100); if (Math.hypot(x - W / 2, y - W / 2) > 350 && free(x, y, 14)) { add('chest', x, y); break; } }
  // 起點周圍的入門小東西
  for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), d = rnd(50, 200); add(pick(LOOT), W / 2 + Math.cos(a) * d, W / 2 + Math.sin(a) * d, { sc: rnd(0.8, 1.1) }); }
  // 怪物
  const nm = (arr, n) => { if (!arr.length) return; for (let i = 0; i < n; i++) spawnMob(pick(arr)); };
  nm(L.small, 30); nm(L.mid, 8 + G.li * 2); nm(L.large, 2 + G.li);
  G.n0 = G.objs.filter(o => o.s < 11).length;
}
function spawnMob(k, x, y, o) {
  const M = MOB[k], W = G.W; let tries = 0;
  if (x === undefined) do { x = rnd(80, W - 80); y = rnd(80, W - 80); tries++; } while (tries < 30 && Math.hypot(x - G.hole.x, y - G.hole.y) < 500);
  const m = { k, key: M.key, x, y, s: M.s * rnd(0.92, 1.08), spd: M.spd, hostile: !!M.hostile, dir: 0, left: false, f: rnd(0, 8), vx: 0, vy: 0, cd: 0, atk: 0, wt: 0, wx: x, wy: y, flash: 0, fall: 0 };
  if (o) Object.assign(m, o); G.mobs.push(m); return m;
}
// ---------- 每一步 ----------
function step(dt) {
  if (G.state !== 'play') { G.endT += dt; updFalls(dt); return; }
  G.t += dt; G.tl -= dt;
  const h = G.hole;
  G.popT = (G.popT || 0) + dt;
  if (!SIM && G.popT > 0.45) { G.popT = 0; if (G.popAcc > 0) { fxText(h.x + rnd(-h.r * 0.4, h.r * 0.4), h.y - h.r * 0.5, '+' + G.popAcc, '#bfe6ff', 16); G.popAcc = 0; } }
  // 能力與道具計時
  for (const k in G.powers) { G.powers[k] -= dt; if (G.powers[k] <= 0) delete G.powers[k]; }
  G.abilCd = Math.max(0, G.abilCd - dt); G.abilT = Math.max(0, G.abilT - dt);
  // 移動
  const dash = G.abilT > 0 && S.abil === 'dash';
  const spd = 175 * speedMul(S.upg.speed) * Math.pow(h.r / 20, 0.42) * (dash ? 2.5 : 1);
  let ix = G.inX, iy = G.inY; const il = Math.hypot(ix, iy); if (il > 1) { ix /= il; iy /= il; }
  const k = Math.min(1, dt * 9); h.vx += (ix * spd - h.vx) * k; h.vy += (iy * spd - h.vy) * k;
  h.kx *= Math.pow(0.04, dt); h.ky *= Math.pow(0.04, dt);
  h.x += (h.vx + h.kx) * dt; h.y += (h.vy + h.ky) * dt;
  h.x = clamp(h.x, h.r * 0.5, G.W - h.r * 0.5); h.y = clamp(h.y, h.r * 0.5, G.W - h.r * 0.5);
  h.pulse = Math.max(0, h.pulse - dt * 2.5); h.hurt = Math.max(0, h.hurt - dt * 2); h.bump = Math.max(0, h.bump - dt);
  // 吸力
  const r = h.r;
  let magR = 0, magV = 0, magMax = 0;
  if (S.upg.magnet) { magR = r * (1 + 0.12 * S.upg.magnet); magV = 70 + r * 0.6; magMax = r * 0.6; }
  if (G.powers.magnet) { magR = Math.max(magR, r * 3.5 + 80); magV = Math.max(magV, 240 + r); magMax = r * FIT; }
  if (G.abilT > 0 && S.abil === 'vortex') { magR = Math.max(magR, r * 4.5 + 120); magV = Math.max(magV, 380 + r * 1.5); magMax = r * FIT; }
  const reach = Math.max(magR, r) + 140;
  for (const o of G.objs) {
    if (o.fall) continue;
    const dx = o.x - h.x, dy = o.y - h.y; if (dx > reach || dx < -reach || dy > reach || dy < -reach) continue;
    const d = Math.hypot(dx, dy);
    if (o.s <= r * FIT) {
      if (d < r - o.s * 0.35) { startFall(o); continue; }
      if (magR && o.s <= magMax && d < magR + o.s) { const v = magV * dt * (1 - d / (magR + o.s + 1) * 0.5); o.x -= dx / d * Math.min(v, d); o.y -= dy / d * Math.min(v, d); }
    } else {
      const md = o.s * 0.72 + r * 0.28;
      if (d < md && d > 0.01) { const push = md - d; h.x += -dx / d * push; h.y += -dy / d * push; if (h.bump <= 0 && Math.hypot(h.vx, h.vy) > 60) { h.bump = 0.6; sfx('bump'); if (!G.tipBig) { G.tipBig = 1; fxToast('太大了，吞不下！先吃小東西長大'); } } }
    }
  }
  G.objs = G.objs.filter(o => !o.fall);
  updMobs(dt); updBoss(dt); updFalls(dt);
  // 連吞歸零
  if (G.t - G.lastEat > 1.5 && G.combo) G.combo = 0;
  // 補充小東西（避免餓死）
  G.respT -= dt; if (G.respT <= 0) { G.respT = 1.2; const n = G.objs.filter(o => o.s < 11).length; if (n < G.n0 * 0.45) for (let i = 0; i < 10; i++) { const x = rnd(40, G.W - 40), y = rnd(40, G.W - 40); if (Math.hypot(x - h.x, y - h.y) > 600) G.objs.push({ k: pick(LOOT), x, y, s: 7 * rnd(0.9, 1.2), gold: Math.random() < 0.004, vx: 0, vy: 0, fall: 0 }); }
    if (G.mobs.filter(m => MOB_TIER[m.k] === 1).length < 18 && G.L.small.length) spawnMob(pick(G.L.small)); }
  // 首領出現
  const req = G.L.boss.s;
  if (!G.boss && (G.tl <= 50 || r >= req * 0.95)) spawnBoss();
  if (!G.warn20 && G.tl <= 20) { G.warn20 = true; if (!SIM) { fxToast('剩 20 秒！'); } }
  if (G.tl <= 0) { G.tl = 0; endRound(false); }
}
function startFall(o, isMob) {
  o.fall = 1; const h = G.hole;
  G.falls.push({ o, mob: !!isMob, t: 0, dur: clamp(0.32 + o.s / h.r * 0.35, 0.3, 0.75), side: Math.sign(o.x - h.x) || 1, x: o.x, y: o.y });
}
function updFalls(dt) {
  const h = G.hole;
  for (const f of G.falls) {
    f.t += dt; const k = Math.min(1, f.t / f.dur);
    f.x += (h.x - f.x) * Math.min(1, dt * (4 + k * 10)); f.y += (h.y - f.y) * Math.min(1, dt * (4 + k * 10));
    if (k >= 1 && !f.done) { f.done = 1; if (f.boss) bossEaten(); else eat(f.o, f.mob); }
  }
  G.falls = G.falls.filter(f => !f.done);
}
function eat(o, isMob) {
  const h = G.hole, oldLv = sizeLv(h.r), oldTier = tierOf(h.r);
  h.A += o.s * o.s * GROW * eff(o.s, h.r) * growMul(S.upg.grow) * (o.gold ? 2 : 1); h.r = Math.sqrt(h.A);
  const worth = eff(o.s, h.r) >= 0.3 || o.gold; G.eaten++; // 太小的碎屑不算連吞，也不跳數字
  if (worth) { G.combo = G.t - G.lastEat < 1.5 ? G.combo + 1 : 1; G.lastEat = G.t; G.maxCombo = Math.max(G.maxCombo, G.combo); }
  const cm = 1 + Math.min(G.combo, 40) * 0.05, pts = Math.max(1, Math.round(o.s * o.s / 6 * cm * (G.powers.double ? 2 : 1) * (o.gold ? 3 : 1)));
  G.score += pts;
  const big = o.s > h.r * 0.45;
  if (!SIM) {
    if (big || o.gold) fxText(h.x + rnd(-h.r * 0.3, h.r * 0.3), h.y - h.r * 0.6, '+' + pts, o.gold ? '#ffd84a' : '#ffffff', 22);
    else G.popAcc = (G.popAcc || 0) + pts; // 小東西合併成一個數字，避免數字堆疊
    fxBurst(h.x, h.y, big ? 14 : 4, h.r);
    if (big) { G.shake = Math.max(G.shake, Math.min(0.5, o.s / h.r * 0.5)); sfx('big', 1.2 - Math.min(0.6, o.s / 150)); h.pulse = 1; } else sfx('gulp', 0.8 + Math.min(G.combo, 20) * 0.04 + rnd(0, 0.1));
    if (G.combo >= 5 && G.combo % 5 === 0) sfx('combo', 1 + G.combo * 0.02);
  }
  if (o.k === 'chest' || o.gold) givePower();
  const lv = sizeLv(h.r), tier = tierOf(h.r);
  if (lv > oldLv) { h.pulse = 1; if (!SIM) { fxText(h.x, h.y - h.r - 20, `尺寸 Lv ${lv}！`, '#7ad8ff', 26); sfx('grow'); } }
  if (tier > oldTier && tier >= 2 && !SIM) fxBanner(`現在吞得下：${TIER_NAME[tier - 1]}！`, tier >= 4 ? '#ffd84a' : '#7ad8ff');
}
function givePower() {
  const k = pick(['magnet', 'magnet', 'burst', 'time', 'double']), P = POWERS[k], h = G.hole;
  if (k === 'burst') { h.A *= 1.35; h.r = Math.sqrt(h.A); h.pulse = 1; }
  else if (k === 'time') G.tl += 10;
  else G.powers[k] = P.t;
  if (!SIM) { fxBanner(`${P.ic} ${P.n}！`, P.c); sfx('power'); }
  G.lastPower = k;
}
function hurtHole(by, shrink, force) {
  const h = G.hole, dx = h.x - by.x, dy = h.y - by.y, d = Math.hypot(dx, dy) || 1;
  h.kx += dx / d * force; h.ky += dy / d * force;
  h.A = Math.max(h.r0 * h.r0, h.A * (1 - shrink)); h.r = Math.sqrt(h.A); h.hurt = 1; G.shake = Math.max(G.shake, 0.35); G.combo = 0;
  if (!SIM) { if (shrink > 0) fxText(h.x, h.y - h.r - 10, '被打縮小了！', '#ff6a6a', 20); sfx('hit'); }
}
function updMobs(dt) {
  const h = G.hole, r = h.r;
  for (const m of G.mobs) {
    if (m.fall) continue;
    m.cd = Math.max(0, m.cd - dt); m.atk = Math.max(0, m.atk - dt); m.flash = Math.max(0, m.flash - dt);
    const dx = m.x - h.x, dy = m.y - h.y, d = Math.hypot(dx, dy) || 1, fits = m.s <= r * FIT;
    let tx = 0, ty = 0, sp = m.spd;
    if (fits && d < r * 3 + 220) { tx = dx / d; ty = dy / d; sp *= 1.1; m.scared = 1; }
    else if (!fits && m.hostile && (MOB_TIER[m.k] < 3 || r > m.s * 0.35) && d < m.s * 3 + 260 + r && m.atk <= 0) { tx = -dx / d; ty = -dy / d; m.scared = 0; m.angry = 1; }
    else { m.scared = 0; m.angry = 0; m.wt -= dt; if (m.wt <= 0 || Math.hypot(m.wx - m.x, m.wy - m.y) < 20) { m.wt = rnd(2, 5); m.wx = clamp(m.x + rnd(-300, 300), 60, G.W - 60); m.wy = clamp(m.y + rnd(-300, 300), 60, G.W - 60); } const wd = Math.hypot(m.wx - m.x, m.wy - m.y) || 1; tx = (m.wx - m.x) / wd; ty = (m.wy - m.y) / wd; sp *= 0.45; }
    if (m.atk > 0) sp = 0;
    m.vx += (tx * sp - m.vx) * Math.min(1, dt * 6); m.vy += (ty * sp - m.vy) * Math.min(1, dt * 6);
    m.x = clamp(m.x + m.vx * dt, 40, G.W - 40); m.y = clamp(m.y + m.vy * dt, 40, G.W - 40);
    const mv = Math.hypot(m.vx, m.vy); m.f += dt * (mv > 8 ? mv / 9 : 4); m.moving = mv > 8;
    if (Math.abs(m.vx) > Math.abs(m.vy)) { m.dir = 1; m.left = m.vx < 0; } else if (mv > 8) { m.dir = m.vy > 0 ? 0 : 2; }
    if (fits) { if (d < r - m.s * 0.3) startFall(m, true); }
    else {
      const md = m.s * 0.6 + r * 0.35;
      if (d < md) { h.x += -dx / d * (md - d); h.y += -dy / d * (md - d); }
      if (m.hostile && d < m.s * 0.8 + r * 0.6 && m.cd <= 0) { m.cd = 2.2; m.atk = 0.6; hurtHole(m, 0.1, 520); }
    }
  }
  G.mobs = G.mobs.filter(m => !m.fall);
}
// ---------- 首領 ----------
function spawnBoss() {
  const B = G.L.boss, h = G.hole; let x, y, t = 0;
  do { x = rnd(200, G.W - 200); y = rnd(200, G.W - 200); t++; } while (t < 40 && Math.hypot(x - h.x, y - h.y) < 800);
  G.boss = { key: B.key, n: B.n, s: B.s, x, y, hp: 100, phase: 0, spd: 70, vx: 0, vy: 0, dir: 0, left: false, f: 0, cd: 2, atk: 0, gulp: 0, shake: 0, free: 0, fall: 0 };
  if (!SIM) { fxBanner(`⚠ 首領 ${B.n} 出現！`, '#ff6a50', `尺寸到 ${B.s} 才吞得下`); sfx('boss'); G.shake = 0.5; }
}
function updBoss(dt) {
  const b = G.boss; if (!b || b.fall) return;
  const h = G.hole, r = h.r, dx = b.x - h.x, dy = b.y - h.y, d = Math.hypot(dx, dy) || 1, can = r >= b.s;
  b.cd = Math.max(0, b.cd - dt); b.atk = Math.max(0, b.atk - dt); b.free = Math.max(0, b.free - dt); b.shake = Math.max(0, b.shake - dt);
  let tx = 0, ty = 0, sp = b.spd;
  b.gulp = 0;
  if (can && d < r * 0.78 && b.free <= 0) { // 吞噬中：掙扎
    b.gulp = 1; b.hp -= dt * 20 * Math.min(1.5, r / b.s); b.shake = 0.1;
    b.x += -dx * Math.min(1, dt * 1.2); b.y += -dy * Math.min(1, dt * 1.2);
    tx = dx / d; ty = dy / d; sp = b.spd * 0.35;
    const th = b.phase === 0 ? 66 : b.phase === 1 ? 33 : -1;
    if (b.hp <= th) { // 掙脫
      b.phase++; b.hp = th; b.free = 1.3; b.spd *= 1.15; b.vx = dx / d * 650; b.vy = dy / d * 650; hurtHole(b, 0, 380);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; spawnMob(pick(G.L.small.length ? G.L.small : ['slime']), b.x + Math.cos(a) * b.s, b.y + Math.sin(a) * b.s); }
      if (!SIM) { fxBanner(`${b.n} 掙脫了！再吞一次！`, '#ff9a50'); sfx('free'); G.shake = 0.6; }
    }
    if (b.hp <= 0) { b.fall = 1; G.falls.push({ o: b, boss: true, t: 0, dur: 1.4, side: Math.sign(dx) || 1, x: b.x, y: b.y }); if (!SIM) { sfx('big', 0.6); G.shake = 1; } return; }
  } else if (can) { tx = dx / d; ty = dy / d; sp = b.spd * (b.free > 0 ? 1.4 : 1.05); }
  else if (d < 1100) { tx = -dx / d; ty = -dy / d; sp = b.spd * 0.85; }
  if (b.atk > 0) sp = 0;
  if (b.free > 0) { b.vx *= Math.pow(0.1, dt); b.vy *= Math.pow(0.1, dt); } else { b.vx += (tx * sp - b.vx) * Math.min(1, dt * 4); b.vy += (ty * sp - b.vy) * Math.min(1, dt * 4); }
  b.x = clamp(b.x + b.vx * dt, b.s * 0.6, G.W - b.s * 0.6); b.y = clamp(b.y + b.vy * dt, b.s * 0.6, G.W - b.s * 0.6);
  const mv = Math.hypot(b.vx, b.vy); b.f += dt * (mv > 8 ? mv / 12 : 4);
  if (Math.abs(b.vx) > Math.abs(b.vy)) { b.dir = 1; b.left = b.vx < 0; } else if (mv > 8) b.dir = b.vy > 0 ? 0 : 2;
  if (!can) {
    const md = b.s * 0.6 + r * 0.35; if (d < md) { h.x += -dx / d * (md - d); h.y += -dy / d * (md - d); }
    if (d < b.s * 0.9 + r * 0.6 && b.cd <= 0) { b.cd = 2.6; b.atk = 0.7; hurtHole(b, 0.12, 700); if (!SIM) fxText(h.x, h.y - h.r - 34, `需要尺寸 ${b.s}！`, '#ffb080', 18); }
  }
  // 剛好夠大時的提示
  if (can && !G.bossCan) { G.bossCan = 1; if (!SIM) fxBanner(`夠大了！衝過去吞掉 ${b.n}！`, '#7aff9a'); }
}
function bossEaten() {
  const b = G.boss; G.score += 3000 + G.li * 1500; G.bossDone = true;
  if (!SIM) { fxText(G.hole.x, G.hole.y - G.hole.r, `+${3000 + G.li * 1500}`, '#ffd84a', 34); fxBurst(G.hole.x, G.hole.y, 40, G.hole.r); }
  endRound(true);
}
function useAbility() {
  if (!G || G.state !== 'play' || S.abil === 'none' || G.abilCd > 0) return false;
  if (S.abil === 'dash') { G.abilT = 0.8; G.abilCd = 7; if (!SIM) sfx('dash'); }
  if (S.abil === 'vortex') { G.abilT = 3; G.abilCd = 18; if (!SIM) { sfx('power'); fxBanner('🌀 漩渦！', '#9ad8ff'); } }
  return true;
}
function endRound(win) {
  if (G.state !== 'play') return;
  G.state = win ? 'win' : 'lose'; G.result = settle(win);
  if (!SIM) { sfx(win ? 'win' : 'lose'); setTimeout(uiResult, win ? 1200 : 600); }
}
function settle(win) {
  const li = G.li, r = { win, score: G.score, coins: Math.floor(G.score / 800), first: false, stars: 0, newBest: false };
  if (win) {
    r.stars = G.tl > 40 ? 3 : G.tl > 15 ? 2 : 1; r.first = !(S.stars[li] > 0);
    r.coins += 30 + 20 * li + (r.first ? 60 + 40 * li : 0);
    S.stars[li] = Math.max(S.stars[li] || 0, r.stars); if (S.max === li && li < LEVELS.length - 1) { S.max = li + 1; r.unlocked = li + 1; }
  }
  if (G.score > (S.best[li] || 0)) { S.best[li] = G.score; r.newBest = true; }
  S.coins += r.coins; S.plays++; writeSave(); return r;
}

// ================= 特效 =================
const FX = { t: [], p: [] };
function fxText(x, y, s, c, sz) { if (SIM) return; if (FX.t.length > 40) FX.t.shift(); FX.t.push({ x, y, s, c, sz: sz || 14, t: 0, l: 0.9 }); }
function fxBurst(x, y, n, r) { if (SIM || FX.p.length > 400) return; const sk = skinOf(); for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), d = r * rnd(1.0, 1.4); FX.p.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, cx: x, cy: y, t: 0, l: rnd(0.3, 0.6), r: rnd(1.5, 3.5) * Math.max(1, r / 40), c: Math.random() < 0.5 ? sk.rim : '#c8a878' }); } }
function fxUpdate(dt) {
  for (const t of FX.t) t.t += dt; FX.t = FX.t.filter(t => t.t < t.l);
  for (const p of FX.p) { p.t += dt; const k = Math.min(1, dt * 6); p.x += (p.cx - p.x) * k; p.y += (p.cy - p.y) * k; } FX.p = FX.p.filter(p => p.t < p.l);
  if (G) G.shake = Math.max(0, G.shake - dt * 1.5);
}
function skinOf() { return SKINS.find(s => s.k === S.skin) || SKINS[0]; }
// ================= 畫面 =================
let CV, CTX, CW = 0, CH = 0, DPR = 1, CAM = { x: 0, y: 0, z: 1 }, JOY = null;
function resize() { DPR = Math.min(2, window.devicePixelRatio || 1); CW = window.innerWidth; CH = window.innerHeight; CV.width = Math.round(CW * DPR); CV.height = Math.round(CH * DPR); CV.style.width = CW + 'px'; CV.style.height = CH + 'px'; }
function camTarget() { const h = G.hole, md = Math.min(Math.min(CW, CH), 640), k = clamp((h.r - h.r0) / 230, 0, 1); return (md * (0.13 + 0.06 * k)) / h.r; }
function updCam(dt, snap) { const h = G.hole, z = camTarget(); if (snap) { CAM.z = z; CAM.x = h.x; CAM.y = h.y; clampCam(); return; } CAM.z += (z - CAM.z) * Math.min(1, dt * 2.5); CAM.x += (h.x + h.vx * 0.15 - CAM.x) * Math.min(1, dt * 6); CAM.y += (h.y + h.vy * 0.15 - CAM.y) * Math.min(1, dt * 6); clampCam(); }
function clampCam() { const hw = CW / 2 / CAM.z, hh = CH / 2 / CAM.z, W = G.W; const mx = hw * 0.2, my = hh * 0.2; CAM.x = clamp(CAM.x, hw - mx, W - hw + mx); CAM.y = clamp(CAM.y, hh - my, W - hh + my); }
function w2s(x, y) { return [(x - CAM.x) * CAM.z + CW / 2, (y - CAM.y) * CAM.z + CH / 2]; }
function render(time) {
  const g = CTX; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = '#05060f'; g.fillRect(0, 0, CW, CH);
  if (!G) return;
  const L = G.L, h = G.hole, sk = skinOf(), sh = G.shake * 14;
  const z = CAM.z, ox = CW / 2 - CAM.x * z + rnd(-sh, sh), oy = CH / 2 - CAM.y * z + rnd(-sh, sh);
  g.setTransform(DPR * z, 0, 0, DPR * z, DPR * ox, DPR * oy);
  const vx0 = CAM.x - CW / 2 / z - 200, vx1 = CAM.x + CW / 2 / z + 200, vy0 = CAM.y - CH / 2 / z - 260, vy1 = CAM.y + CH / 2 / z + 200;
  // 地面
  g.fillStyle = tilePat(g, L.ground[0], L.ground[1], 1, '#6a7a40'); g.fillRect(0, 0, G.W, G.W);
  g.fillStyle = L.tint; g.fillRect(0, 0, G.W, G.W);
  const rp = tilePat(g, L.road[0], L.road[1], 0.8, '#8a7a60');
  for (const r of G.roads) { if (r[0] > vx1 || r[0] + r[2] < vx0 || r[1] > vy1 || r[1] + r[3] < vy0) continue; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(r[0] - 4, r[1] - 4, r[2] + 8, r[3] + 8); g.fillStyle = rp; g.fillRect(r[0], r[1], r[2], r[3]); }
  // 地圖邊界
  g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 24; g.strokeRect(-12, -12, G.W + 24, G.W + 24); g.strokeStyle = sk.rim; g.globalAlpha = 0.35; g.lineWidth = 4; g.strokeRect(0, 0, G.W, G.W); g.globalAlpha = 1;
  // 影子
  g.fillStyle = 'rgba(0,0,0,.28)';
  for (const o of G.objs) { if (o.x < vx0 || o.x > vx1 || o.y < vy0 || o.y > vy1) continue; g.beginPath(); g.ellipse(o.x, o.y + o.s * 0.35, o.s * 0.85, o.s * 0.38, 0, 0, 7); g.fill(); }
  // 洞
  drawHole(g, time, sk);
  // 物件、怪物、首領（依 y 排序）
  const list = [];
  for (const o of G.objs) if (o.x > vx0 && o.x < vx1 && o.y > vy0 && o.y < vy1 + o.s * 2) list.push(o);
  for (const m of G.mobs) if (m.x > vx0 && m.x < vx1 && m.y > vy0 && m.y < vy1) list.push(m);
  if (G.boss && !G.boss.fall && !G.boss.gulp) list.push(G.boss);
  list.sort((a, b) => a.y - b.y);
  for (const o of list) { if (o.key) { if (o === G.boss) drawBoss(g, o, time); else drawMob(g, o, time); } else drawObj(g, o, time); }
  // 夜色與燈光
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(190,195,232)'; g.fillRect(0, 0, CW, CH); g.globalCompositeOperation = 'source-over';
  g.setTransform(DPR * z, 0, 0, DPR * z, DPR * ox, DPR * oy);
  g.globalCompositeOperation = 'lighter';
  for (const l of G.lights) { if (l.fall || l.x < vx0 || l.x > vx1 || l.y < vy0 || l.y > vy1) continue; const ly = l.y - l.s * 2.2, gr = g.createRadialGradient(l.x, ly, 2, l.x, ly, 90); gr.addColorStop(0, 'rgba(255,190,100,.38)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(l.x, ly, 90, 0, 7); g.fill(); }
  const hg = g.createRadialGradient(h.x, h.y, h.r * 0.8, h.x, h.y, h.r * 2.6); hg.addColorStop(0, `rgba(${sk.glow},${0.32 + h.pulse * 0.3})`); hg.addColorStop(1, `rgba(${sk.glow},0)`); g.fillStyle = hg; g.beginPath(); g.arc(h.x, h.y, h.r * 2.6, 0, 7); g.fill();
  if (G.powers.magnet || (G.abilT > 0 && S.abil === 'vortex')) { g.strokeStyle = 'rgba(120,210,255,.25)'; g.lineWidth = 3 / z; for (let i = 0; i < 3; i++) { const rr = h.r * (1.5 + ((time * 0.8 + i / 3) % 1) * 2.5); g.beginPath(); g.arc(h.x, h.y, rr, 0, 7); g.stroke(); } }
  g.globalCompositeOperation = 'source-over';
  // 文字特效
  for (const p of FX.p) { g.globalAlpha = 1 - p.t / p.l; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const t of FX.t) { const k = t.t / t.l, sz = t.sz / z * (k < 0.15 ? 0.6 + k / 0.15 * 0.5 : 1.1); g.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; g.font = `900 ${sz}px "Noto Sans TC",sans-serif`; g.lineWidth = 4 / z; g.strokeStyle = 'rgba(0,0,20,.8)'; g.strokeText(t.s, t.x, t.y - k * 40 / z); g.fillStyle = t.c; g.fillText(t.s, t.x, t.y - k * 40 / z); }
  g.globalAlpha = 1;
  // 螢幕空間：首領方向、搖桿、受傷紅框
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (G.boss && !G.boss.fall) drawBossArrow(g, time);
  if (h.hurt > 0) { const lg = g.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * 0.3, CW / 2, CH / 2, Math.hypot(CW, CH) * 0.6); lg.addColorStop(0, 'rgba(255,0,0,0)'); lg.addColorStop(1, `rgba(230,30,30,${h.hurt * 0.5})`); g.fillStyle = lg; g.fillRect(0, 0, CW, CH); }
  if (G.tl < 10 && G.state === 'play') { g.strokeStyle = `rgba(255,60,60,${0.25 + Math.sin(time * 8) * 0.2})`; g.lineWidth = 8; g.strokeRect(4, 4, CW - 8, CH - 8); }
  if (JOY && JOY.on) { g.globalAlpha = 0.5; g.strokeStyle = '#cfe8ff'; g.lineWidth = 3; g.beginPath(); g.arc(JOY.x0, JOY.y0, 46, 0, 7); g.stroke(); g.fillStyle = 'rgba(160,210,255,.6)'; g.beginPath(); g.arc(JOY.x0 + JOY.dx * 46, JOY.y0 + JOY.dy * 46, 20, 0, 7); g.fill(); g.globalAlpha = 1; }
}
function drawObj(g, o, time) {
  const O = OBJ[o.k], w = o.s * (O.w || 2.4), by = o.y + o.s * 0.45;
  if (O.fx) { if (!drawFx(g, G.L.rock, o.x, o.y - o.s * 0.2, w)) { g.fillStyle = O.c; g.beginPath(); g.ellipse(o.x, o.y, o.s, o.s * 0.7, 0, 0, 7); g.fill(); } }
  else drawProp(g, o.k, o.x, by, w, 0, 0, o.gold);
  if (o.gold && Math.random() < 0.04 && !SIM) FX.p.push({ x: o.x + rnd(-o.s, o.s), y: o.y - o.s * rnd(0, 2), cx: o.x, cy: o.y - o.s * 3, t: 0, l: 0.6, r: 1.6, c: '#ffe680' });
}
function drawMob(g, m, time) {
  const r = G.hole.r, fits = m.s <= r * FIT, hs = m.s * 2.6;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(m.x, m.y + m.s * 0.35, m.s * 0.8, m.s * 0.32, 0, 0, 7); g.fill();
  g.lineWidth = Math.max(1.5, m.s * 0.07); g.strokeStyle = fits ? 'rgba(120,255,150,.75)' : m.hostile ? 'rgba(255,80,60,.8)' : 'rgba(255,220,120,.5)';
  g.beginPath(); g.ellipse(m.x, m.y + m.s * 0.35, m.s * 0.75, m.s * 0.3, 0, 0, 7); g.stroke();
  const act = m.atk > 0 ? 'attack' : m.moving ? 'walk' : 'idle', f = act === 'attack' ? Math.floor((0.6 - m.atk) / 0.1) : Math.floor(m.f) % (act === 'walk' ? 8 : 4);
  drawSpr(g, m.key, act, f, m.dir, m.x, m.y + m.s * 0.4, hs, m.left, m.flash, null);
  if (m.scared && fits) { g.fillStyle = '#fff'; g.font = `900 ${m.s * 0.9}px sans-serif`; g.textAlign = 'center'; g.fillText('!', m.x, m.y - hs * 0.75); }
}
function drawBoss(g, b, time) {
  const r = G.hole.r, can = r >= b.s, hs = b.s * 2.4, jx = b.shake > 0 ? rnd(-b.s * 0.06, b.s * 0.06) : 0;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(b.x, b.y + b.s * 0.35, b.s * 0.85, b.s * 0.34, 0, 0, 7); g.fill();
  g.lineWidth = b.s * 0.06; g.strokeStyle = can ? `rgba(120,255,150,${0.6 + Math.sin(time * 8) * 0.3})` : 'rgba(255,60,40,.85)'; g.beginPath(); g.ellipse(b.x, b.y + b.s * 0.35, b.s * 0.8, b.s * 0.32, 0, 0, 7); g.stroke();
  const act = b.atk > 0 ? 'attack' : Math.hypot(b.vx, b.vy) > 8 ? 'walk' : 'idle', f = act === 'attack' ? Math.floor((0.7 - b.atk) / 0.12) : Math.floor(b.f) % (act === 'walk' ? 8 : 4);
  g.save(); if (b.gulp) { g.translate(b.x, b.y + b.s * 0.4); g.rotate(Math.sin(time * 30) * 0.12); g.translate(-b.x, -b.y - b.s * 0.4); }
  drawSpr(g, b.key, act, f, b.dir, b.x + jx, b.y + b.s * 0.4, hs, b.left, b.gulp ? 0.05 : 0, b.free > 0 ? '#ff5020' : null); g.restore();
  g.textAlign = 'center'; g.font = `900 ${Math.max(14 / CAM.z, b.s * 0.22)}px "Noto Sans TC",sans-serif`; g.lineWidth = 4 / CAM.z; g.strokeStyle = '#000';
  const ty = b.y - hs * 0.85; g.strokeText(b.n, b.x, ty); g.fillStyle = '#ffd0b0'; g.fillText(b.n, b.x, ty);
}
function drawBossArrow(g, time) {
  const b = G.boss, [sx, sy] = w2s(b.x, b.y), m = 40; if (sx > m && sx < CW - m && sy > 90 && sy < CH - 90) return;
  const cx = CW / 2, cy = CH / 2, a = Math.atan2(sy - cy, sx - cx), ex = clamp(sx, m, CW - m), ey = clamp(sy, 100, CH - 110);
  g.save(); g.translate(ex, ey); g.rotate(a); g.fillStyle = G.hole.r >= b.s ? '#7aff9a' : '#ff6a50'; g.globalAlpha = 0.75 + Math.sin(time * 6) * 0.25;
  g.beginPath(); g.moveTo(22, 0); g.lineTo(-8, -14); g.lineTo(-2, 0); g.lineTo(-8, 14); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.font = '900 12px "Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.fillText('首領', ex - Math.cos(a) * 26, ey - Math.sin(a) * 26 + 4);
}
function drawHole(g, time, sk) {
  const h = G.hole, r = h.r * (1 + h.pulse * 0.07);
  // 地面裂縫外緣
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(h.x, h.y, r * 1.08, 0, 7); g.fill();
  // 內部
  const ig = g.createRadialGradient(h.x, h.y - r * 0.2, r * 0.1, h.x, h.y, r); ig.addColorStop(0, '#000'); ig.addColorStop(0.75, '#04081a'); ig.addColorStop(1, `rgb(${sk.glow.split(',').map(v => Math.round(v * 0.22)).join(',')})`);
  g.fillStyle = ig; g.beginPath(); g.arc(h.x, h.y, r, 0, 7); g.fill();
  // 漩渦
  g.save(); g.beginPath(); g.arc(h.x, h.y, r, 0, 7); g.clip();
  g.strokeStyle = `rgba(${sk.glow},0.22)`; g.lineWidth = Math.max(1, r * 0.04);
  for (let i = 0; i < 5; i++) { const a = time * (1.2 + i * 0.2) + i * 1.3, rr = r * (0.25 + i * 0.14); g.beginPath(); g.arc(h.x, h.y, rr, a, a + 1.6); g.stroke(); }
  // 掉落中的東西（沉進洞裡）
  g.restore(); g.save(); g.beginPath(); g.arc(h.x, h.y, r, 0, 7); g.rect(h.x - r, h.y - r * 6, r * 2, r * 6); g.clip();
  for (const f of G.falls) {
    const o = f.o, k = Math.min(1, f.t / f.dur), sc = 1 - k * 0.55, sink = k * k * (o.s * 1.8 + r * 0.5), rot = f.side * k * 1.1;
    g.save(); g.translate(f.x, f.y + o.s * 0.45 + sink); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = 1 - k * 0.4;
    if (o.key) drawSpr(g, o.key, 'hit', 0, o.dir || 0, 0, 0, o.s * (f.boss ? 2.4 : 2.6), o.left, 0, null);
    else if (OBJ[o.k].fx) drawFx(g, G.L.rock, 0, -o.s * 0.5, o.s * 2.4);
    else drawProp(g, o.k, 0, 0, o.s * (OBJ[o.k].w || 2.4), 0, 0, o.gold);
    g.restore();
  }
  const bb = G.boss; if (bb && bb.gulp && !bb.fall) { const sink = (1 - bb.hp / 100) * bb.s * 0.9 + bb.s * 0.15; g.save(); g.translate(bb.x + rnd(-3, 3) * bb.s / 60, bb.y + bb.s * 0.4 + sink); g.rotate(Math.sin(time * 26) * 0.14); drawSpr(g, bb.key, 'hit', Math.floor(time * 8) % 2, bb.dir, 0, 0, bb.s * 2.4, bb.left, 0.03, null); g.restore(); }
  g.restore();
  // 深度陰影
  const dg = g.createRadialGradient(h.x, h.y, 0, h.x, h.y, r); dg.addColorStop(0, 'rgba(0,0,0,.85)'); dg.addColorStop(0.6, 'rgba(0,0,10,.35)'); dg.addColorStop(1, 'rgba(0,0,10,0)');
  g.fillStyle = dg; g.beginPath(); g.arc(h.x, h.y, r, 0, 7); g.fill();
  // 光圈
  g.save(); g.shadowColor = sk.rim; g.shadowBlur = 18; g.strokeStyle = h.hurt > 0 ? '#ff5a5a' : sk.rim; g.lineWidth = Math.max(2.5 / CAM.z, r * 0.07); g.beginPath(); g.arc(h.x, h.y, r, 0, 7); g.stroke(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = Math.max(1 / CAM.z, r * 0.02); g.beginPath(); g.arc(h.x, h.y, r * 0.96, 3.5, 5.9); g.stroke();
  // 尺寸進度環
  const lv = sizeLv(h.r), a = lvR(lv), b = lvR(lv + 1), p = clamp((h.r - a) / (b - a), 0, 1);
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 5 / CAM.z; g.beginPath(); g.arc(h.x, h.y, r + 9 / CAM.z, 0, 7); g.stroke();
  g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(h.x, h.y, r + 9 / CAM.z, -Math.PI / 2, -Math.PI / 2 + p * 6.283); g.stroke();
}

// ================= 介面 =================
const $ = id => document.getElementById(id);
function show(id) { for (const s of document.querySelectorAll('.scr')) s.classList.toggle('on', s.id === id); }
function fxToast(s) { if (SIM) return; const d = document.createElement('div'); d.className = 'toast'; d.textContent = s; const b = $('toasts'); b.appendChild(d); while (b.children.length > 3) b.firstChild.remove(); setTimeout(() => d.remove(), 2300); }
function fxBanner(s, c, sub) { if (SIM) return; const b = $('banner'); b.innerHTML = ''; const d = document.createElement('div'); d.className = 'bn'; d.style.color = c || '#fff'; d.innerHTML = s + (sub ? `<small>${sub}</small>` : ''); b.appendChild(d); clearTimeout(fxBanner.t); fxBanner.t = setTimeout(() => d.remove(), 2500); }
function modal(html, cls) { const m = $('mbox'); m.className = 'mbox ' + (cls || ''); m.innerHTML = html; $('modal').classList.add('on'); return m; }
function closeModal() { $('modal').classList.remove('on'); }
const coinIc = s => `<span style="font-size:${s || 14}px">🪙</span>`;
// ---------- 大廳 ----------
function renderLobby() {
  const L = $('lobby'), cont = S.max, sel = Math.min(S.sel, S.max);
  L.innerHTML = `<div class="col">
  <div class="top"><div class="title"><b>吞噬深淵</b><span>原型 G・越吞越大</span></div><div class="pill">${coinIc(16)} <span id="coinV">${fmt(S.coins)}</span></div><button class="ibtn" id="btnHelp">?</button><button class="ibtn" id="btnMute">${S.mute ? '🔇' : '🔊'}</button></div>
  <button class="big" id="btnGo">開始：第 ${sel + 1} 關　${LEVELS[sel].n}<small>首領 ${LEVELS[sel].boss.n}・需要尺寸 ${LEVELS[sel].boss.s}・時間 ${roundTime(S.upg.time)} 秒</small></button>
  <div class="panel"><h3>關卡<small>已開放到第 ${cont + 1} 關，點選要玩的關卡</small></h3><div class="lvls" id="lvls"></div></div>
  <div class="panel"><h3>永久升級<small>用金幣買，每關都有效</small></h3><div id="ups"></div></div>
  <div class="panel"><h3>深淵外觀<small>只改顏色，不影響強度</small></h3><div class="skins" id="skins"></div></div>
  <div class="panel"><h3>技能<small>帶一個進場，按按鈕或空白鍵使用</small></h3><div id="abils"></div></div>
  <div class="panel help"><b>小提示</b>：打不過首領通常是「長得不夠快」或「時間不夠」，先升級成長效率、回合時間或起始大小。失敗也會依分數拿到金幣。</div>
  </div>`;
  const lv = $('lvls');
  LEVELS.forEach((Lv, i) => {
    const lock = i > S.max, d = document.createElement('button'); d.className = 'lv' + (i === sel ? ' sel' : '') + (lock ? ' lock' : '');
    d.appendChild(mobCanvas(Lv.boss.key, 54, lock));
    d.insertAdjacentHTML('beforeend', `<div class="t"><b>${i + 1}. ${Lv.n}</b><i>${lock ? '🔒 未開放' : '首領：' + Lv.boss.n}</i><span class="st">${'★'.repeat(S.stars[i] || 0)}<span style="color:#3a4268">${'★'.repeat(3 - (S.stars[i] || 0))}</span></span>${S.best[i] ? `<i>最高 ${fmt(S.best[i])} 分</i>` : ''}</div>`);
    d.onclick = () => { if (lock) { sfx('deny'); fxToastL('先通關第 ' + i + ' 關'); return; } S.sel = i; writeSave(); sfx('click'); renderLobby(); };
    lv.appendChild(d);
  });
  const ups = $('ups');
  for (const U of UPG) {
    const l = S.upg[U.k], mx = l >= UPG_MAX, cost = UPG_COST[l], d = document.createElement('div'); d.className = 'up';
    d.innerHTML = `<div class="e">${U.ic}</div><div class="t"><b>${U.n}　Lv ${l}</b>${U.d(l)}${mx ? '' : `<br><span style="color:#9aff7a">下一級：${U.d(l + 1)}</span>`}<div class="pips">${Array.from({ length: UPG_MAX }, (_, i) => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</div></div>`;
    const b = document.createElement('button'); b.className = 'buy'; b.innerHTML = mx ? '滿級' : coinIc() + cost; b.disabled = mx || S.coins < cost;
    b.onclick = () => { if (S.coins < cost || mx) return; S.coins -= cost; S.upg[U.k]++; writeSave(); sfx('buy'); renderLobby(); };
    d.appendChild(b); ups.appendChild(d);
  }
  const sk = $('skins');
  for (const K of SKINS) {
    const own = S.skins.includes(K.k), d = document.createElement('button'); d.className = 'sk' + (S.skin === K.k ? ' sel' : '');
    d.innerHTML = `<div class="ring" style="box-shadow:0 0 0 3px ${K.rim},0 0 14px rgb(${K.glow})"></div>${K.n}<br>${own ? (S.skin === K.k ? '使用中' : '點選使用') : coinIc(11) + K.cost}`;
    d.onclick = () => { if (own) { S.skin = K.k; } else if (S.coins >= K.cost) { S.coins -= K.cost; S.skins.push(K.k); S.skin = K.k; sfx('buy'); } else { sfx('deny'); return; } writeSave(); renderLobby(); };
    sk.appendChild(d);
  }
  const ab = $('abils');
  for (const A of ABIL) {
    const own = S.abils.includes(A.k), d = document.createElement('div'); d.className = 'up';
    d.innerHTML = `<div class="e">${A.k === 'dash' ? '💨' : A.k === 'vortex' ? '🌀' : '⭕'}</div><div class="t"><b>${A.n}</b>${A.d}</div>`;
    const b = document.createElement('button'); b.className = 'buy' + (own ? (S.abil === A.k ? ' on' : ' eq') : '');
    b.innerHTML = own ? (S.abil === A.k ? '已裝備' : '裝備') : coinIc() + A.cost; b.disabled = !own && S.coins < A.cost;
    b.onclick = () => { if (own) S.abil = A.k; else if (S.coins >= A.cost) { S.coins -= A.cost; S.abils.push(A.k); S.abil = A.k; sfx('buy'); } else return; writeSave(); renderLobby(); };
    d.appendChild(b); ab.appendChild(d);
  }
  $('btnGo').onclick = () => { sfx('click'); startRound(sel); };
  $('btnMute').onclick = () => { S.mute = S.mute ? 0 : 1; writeSave(); renderLobby(); };
  $('btnHelp').onclick = showHelp;
}
function fxToastL(s) { const b = document.createElement('div'); b.className = 'toast'; b.textContent = s; b.style.cssText = 'position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:30'; document.body.appendChild(b); setTimeout(() => b.remove(), 2200); }
function showHelp() {
  modal(`<h2>怎麼玩</h2><p style="text-align:left">🕳️ 你是一個<b>深淵黑洞</b>。手指<b>按住任意處拖曳</b>移動（電腦：WASD／方向鍵，或滑鼠拖曳）。<br>
  ⬇️ 比洞口小的東西碰到就會<b>掉進去</b>，吞越多長越大，就能吞更大的東西：小物件 → 木桶籬笆 → 樹和房子 → 高塔神殿。<br>
  ⚠️ 腳下<b style="color:#ff7a6a">紅圈</b>的怪物比你大又兇，會把你打小；<b style="color:#7aff9a">綠圈</b>代表吞得下。<br>
  👑 時間內長到夠大，把<b>首領</b>吞掉就過關。首領會掙扎兩次，要追著吞三次。<br>
  ✨ 金光物件和寶箱會給<b>暫時能力</b>：磁吸、爆發成長、時間 +10 秒、雙倍分數。</p>
  <div class="btns"><button class="pri" id="hOk">知道了</button></div>`);
  $('hOk').onclick = closeModal;
}
// ---------- HUD ----------
let HUDK = '';
function uiHud() {
  if (SIM || !G) return;
  const h = G.hole, req = G.L.boss.s, b = G.boss, sec = Math.ceil(G.tl);
  const key = [sec, G.score, Math.floor(h.r), !!b, b && Math.ceil(b.hp), Object.keys(G.powers).map(k => k + Math.ceil(G.powers[k])).join(), G.combo, Math.ceil(G.abilCd)].join('|');
  if (key === HUDK) return; HUDK = key;
  const t = $('timer'); t.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; t.classList.toggle('low', sec <= 20);
  $('score').textContent = fmt(G.score) + ' 分';
  const ok = h.r >= req, p = Math.min(1, h.r / req);
  $('goal').innerHTML = `尺寸 <b style="font-size:15px;color:#9ad8ff">${Math.floor(h.r)}</b>・Lv ${sizeLv(h.r)}　　目標：吞下 ${G.L.boss.n}（尺寸 ${req}）${ok ? ' <b style="color:#9aff7a">✔ 夠大了</b>' : ''}<div class="gb"><i class="${ok ? 'ok' : ''}" style="width:${p * 100}%"></i></div>`;
  const bb = $('bossBar'); if (b && !b.fall) { bb.style.display = 'block'; $('bossName').textContent = `${b.n}　${ok ? (b.gulp ? '吞噬中…別讓牠跑了！' : '追上去吞掉牠！') : '太小了，先繼續長大'}`; $('bossHp').style.width = Math.max(0, b.hp) + '%'; } else bb.style.display = 'none';
  $('pows').innerHTML = Object.keys(G.powers).map(k => `<span class="pw" style="border-color:${POWERS[k].c};color:${POWERS[k].c}">${POWERS[k].ic} ${POWERS[k].n} ${Math.ceil(G.powers[k])}</span>`).join('');
  const c = $('combo'); if (G.combo >= 3) { c.style.display = 'block'; c.innerHTML = `連吞 ×${G.combo}<small>分數 ×${(1 + Math.min(G.combo, 40) * 0.05).toFixed(2)}</small>`; c.style.transform = `scale(${1 + Math.min(G.combo, 30) * 0.01})`; } else c.style.display = 'none';
  const ab = $('btnAbil'); if (S.abil !== 'none') { ab.style.display = 'block'; ab.classList.toggle('cd', G.abilCd > 0); $('abilTxt').textContent = G.abilCd > 0 ? Math.ceil(G.abilCd) + ' 秒' : ABIL.find(a => a.k === S.abil).n; ab.querySelector('span').textContent = S.abil === 'dash' ? '💨' : '🌀'; } else ab.style.display = 'none';
}
function uiResult() {
  const r = G.result, win = r.win, h = G.hole, req = G.L.boss.s;
  const m = modal(`<h2>${win ? '過關！' : '時間到'}</h2>${win ? `<div class="stars">${'★'.repeat(r.stars)}<i>${'★'.repeat(3 - r.stars)}</i></div>` : `<p>${h.r >= req ? `已經夠大了，差一點就吞掉 ${G.L.boss.n}！` : `最後尺寸 ${Math.floor(h.r)}，還差 ${Math.ceil(req - h.r)} 才吞得下 ${G.L.boss.n}`}</p>`}
  <div class="rows"><div><span>分數</span><b>${fmt(r.score)}${r.newBest ? '　🏆 新紀錄' : ''}</b></div><div><span>吞掉</span><b>${G.eaten} 個</b></div><div><span>最高連吞</span><b>×${G.maxCombo}</b></div><div><span>最終尺寸</span><b>${Math.floor(h.r)}</b></div>
  <div><span>獲得金幣</span><b>${coinIc()} +${r.coins}${r.first ? '（含首次通關獎勵）' : ''}</b></div></div>
  ${r.unlocked ? `<p style="color:#9aff7a;font-weight:900">開放第 ${r.unlocked + 1} 關：${LEVELS[r.unlocked].n}</p>` : ''}
  ${!win ? '<p>建議：回大廳升級「成長效率」「回合時間」「起始大小」。</p>' : ''}
  <div class="btns"><button id="rLobby">大廳／升級</button>${win && G.li < LEVELS.length - 1 ? '<button class="pri" id="rNext">下一關</button>' : '<button class="pri" id="rAgain">再玩一次</button>'}</div>`, win ? 'k-win' : 'k-lose');
  $('rLobby').onclick = () => { closeModal(); toLobby(); };
  if ($('rNext')) $('rNext').onclick = () => { closeModal(); S.sel = G.li + 1; writeSave(); startRound(G.li + 1); };
  if ($('rAgain')) $('rAgain').onclick = () => { closeModal(); startRound(G.li); };
}

// ================= 主程式 =================
let LAST = 0, PAUSED = false, KEYS = {}, ERRS = [], MOVED = false;
function startRound(li) {
  newRound(li); FX.t = []; FX.p = []; show('game'); resize(); updCam(0, true); HUDK = ''; PAUSED = false; MOVED = false;
  const jh = $('joyHint'); jh.style.display = 'block'; jh.innerHTML = matchMedia('(pointer:fine)').matches ? '用 WASD／方向鍵或滑鼠拖曳移動' : '👆 按住螢幕任意處拖曳來移動';
  fxBanner(`第 ${li + 1} 關　${G.L.n}`, '#cfe6ff', `在時間內長大，吞下首領 ${G.L.boss.n}`);
  uiHud();
}
function toLobby() { G = null; show('lobby'); renderLobby(); }
function bindInput() {
  CV.addEventListener('pointerdown', e => { if (!G || PAUSED) return; JOY = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, on: true }; try { CV.setPointerCapture(e.pointerId); } catch (er) { } });
  CV.addEventListener('pointermove', e => { if (!JOY || e.pointerId !== JOY.id) return; let dx = e.clientX - JOY.x0, dy = e.clientY - JOY.y0; const d = Math.hypot(dx, dy), R = 46; if (d > R) { JOY.x0 += dx / d * (d - R); JOY.y0 += dy / d * (d - R); dx = dx / d * R; dy = dy / d * R; } JOY.dx = dx / R; JOY.dy = dy / R; });
  const end = e => { if (JOY && e.pointerId === JOY.id) JOY = null; };
  CV.addEventListener('pointerup', end); CV.addEventListener('pointercancel', end);
  window.addEventListener('keydown', e => { KEYS[e.code] = 1; if (e.code === 'Space' && G) { e.preventDefault(); useAbility(); } if (e.code === 'Escape' && G) $('btnPause').click(); });
  window.addEventListener('keyup', e => { KEYS[e.code] = 0; });
  window.addEventListener('blur', () => { KEYS = {}; JOY = null; });
  $('btnAbil').onclick = () => useAbility();
  $('btnPause').onclick = () => {
    if (!G || G.state !== 'play') return; PAUSED = true; KEYS = {}; JOY = null; sfx('click');
    modal(`<h2>暫停</h2><p>第 ${G.li + 1} 關・剩 ${Math.ceil(G.tl)} 秒</p><div class="btns"><button id="pQuit">放棄</button><button class="pri" id="pGo">繼續</button></div><div class="btns"><button id="pHelp">怎麼玩</button></div>`);
    $('pGo').onclick = () => { closeModal(); PAUSED = false; };
    $('pHelp').onclick = () => { showHelp(); $('hOk').onclick = () => { closeModal(); PAUSED = false; }; };
    $('pQuit').onclick = () => { closeModal(); PAUSED = false; toLobby(); };
  };
  window.addEventListener('resize', () => { if (CV) resize(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.state === 'play' && !PAUSED) $('btnPause').click(); });
}
function readInput() {
  let x = 0, y = 0;
  if (KEYS.KeyA || KEYS.ArrowLeft) x -= 1; if (KEYS.KeyD || KEYS.ArrowRight) x += 1; if (KEYS.KeyW || KEYS.ArrowUp) y -= 1; if (KEYS.KeyS || KEYS.ArrowDown) y += 1;
  if (JOY) { x += JOY.dx; y += JOY.dy; }
  G.inX = x; G.inY = y; if ((x || y) && !MOVED) { MOVED = true; $('joyHint').style.display = 'none'; }
}
function frame(ts) {
  const now = ts / 1000, dt = Math.min(0.05, LAST ? now - LAST : 0.016); LAST = now;
  if (G && $('game').classList.contains('on')) {
    if (!PAUSED) { if (!BOT_ON) readInput(); else botAct(); step(dt); fxUpdate(dt); updCam(dt); }
    uiHud(); render(now);
  }
  requestAnimationFrame(frame);
}
// ================= 機器人與測試（window.PF）=================
let BOT_ON = false, BOT_T = 0, BOT_TG = null;
function botAct() { // 往「價值/距離」最高的可吞目標走，避開比自己大的兇怪；夠大就去追首領
  const h = G.hole, r = h.r; BOT_T -= 1 / 30;
  // 卡住偵測：2 秒沒吞到東西就亂走一下
  if (G.eaten !== botAct.e) { botAct.e = G.eaten; botAct.lt = G.t; }
  if (G.t - (botAct.lt || 0) > 2 && !botAct.wan) { botAct.wan = G.t + 1; const a = rnd(0, 6.28); botAct.wx = Math.cos(a); botAct.wy = Math.sin(a); if (BOT_TG) BOT_TG.skip = G.t + 4; }
  if (botAct.wan) { if (G.t < botAct.wan) { G.inX = botAct.wx; G.inY = botAct.wy; return; } botAct.wan = 0; botAct.lt = G.t; }
  if (BOT_T <= 0) {
    BOT_T = 0.3; let best = null, bv = 0;
    for (const o of G.objs) { if (o.s > r * FIT || o.skip > G.t) continue; const d = Math.hypot(o.x - h.x, o.y - h.y); if (d > r * 14 + 400) continue; const v = (o.s * o.s * eff(o.s, r) * (o.gold || o.k === "chest" ? 4 : 1)) / (d + 40 + r); if (v > bv) { bv = v; best = o; } }
    for (const m of G.mobs) { if (m.s > r * FIT || m.skip > G.t) continue; const d = Math.hypot(m.x - h.x, m.y - h.y); const v = m.s * m.s * 0.8 / (d + 40 + r); if (v > bv) { bv = v; best = m; } }
    if (G.boss && r >= G.boss.s) best = G.boss;
    BOT_TG = best;
  }
  let x = 0, y = 0;
  if (BOT_TG) { const dx = BOT_TG.x - h.x, dy = BOT_TG.y - h.y, d = Math.hypot(dx, dy) || 1; x = dx / d; y = dy / d; }
  const threats = G.mobs.filter(m => m.hostile && m.s > r * FIT); if (G.boss && r < G.boss.s) threats.push(G.boss);
  for (const m of threats) { const dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, R = m.s + r + 160; if (d < R) { const w = (R - d) / R * 2.5; x += dx / d * w; y += dy / d * w; } }
  G.inX = x; G.inY = y;
  if (S.abil !== 'none' && G.abilCd <= 0 && (S.abil === 'vortex' || (G.boss && r >= G.boss.s))) useAbility();
}
window.PF = {
  get S() { return S; }, get G() { return G; }, start: startRound, toLobby, step, botAct, set(o) { Object.assign(S, o); writeSave(); renderLobby(); },
  bot(on) { BOT_ON = !!on; },
  sim(o) { // 無畫面模擬一回合：{level, upg:{...}, abil}
    o = o || {}; const keep = JSON.stringify(S); SIM = true;
    try {
      if (o.upg) Object.assign(S.upg, o.upg); if (o.abil) S.abil = o.abil;
      newRound(o.level || 0); botAct.e = 0; botAct.lt = 0; botAct.wan = 0; const dt = 1 / 30; let t = 0, bossT = null, reqT = null;
      while (G.state === 'play' && t < 400) { botAct(); step(dt); t += dt; if (G.boss && bossT === null) bossT = Math.round(t); if (reqT === null && G.hole.r >= G.L.boss.s) reqT = Math.round(t); }
      return { win: G.state === 'win', t: Math.round(t), r: Math.round(G.hole.r), req: G.L.boss.s, score: G.score, coins: G.result.coins, eaten: G.eaten, bossT, reqT, bossHp: G.boss ? Math.round(G.boss.hp) : null, combo: G.maxCombo };
    } finally { SIM = false; S = JSON.parse(keep); G = null; }
  },
  errs: ERRS,
};
window.addEventListener('error', e => ERRS.push(String(e.message)));
function boot() {
  loadSave(); if (Q.get('reset')) { S = defSave(); writeSave(); }
  CV = $('cv'); CTX = CV.getContext('2d'); bindInput(); resize();
  loadArt(() => { $('load').style.display = 'none'; show('lobby'); renderLobby(); if (!S.plays) showHelp(); requestAnimationFrame(frame); }, p => { $('loadBar').style.width = (p * 100) + '%'; });
}
boot();

})();
