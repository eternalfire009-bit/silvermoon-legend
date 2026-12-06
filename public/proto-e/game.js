'use strict';
(() => {
// ===== 核心工具：亂數、美術載入、精靈快取、音效 =====
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
function mulberry(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let RNG = Math.random; // 遊戲內特效用；關卡生成用種子亂數
const rnd = (a, b) => a + (b - a) * RNG();

const ATLAS = {"hero":{"knight":{"y":0,"cw":93,"ch":90,"cols":26,"ax":46.5,"ay":89.0,"s":0.5,"n":104,"hS":169},"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170},"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"npc":{"guard":{"y":0,"cw":75,"ch":96,"cols":24,"ax":37.5,"ay":94.5,"s":0.5,"n":60,"d3":1,"nd":1,"hS":173},"healer":{"y":290,"cw":53,"ch":88,"cols":24,"ax":26.5,"ay":87.5,"s":0.5,"n":60,"d3":1,"nd":1,"hS":168},"pet_black_panther":{"y":700,"cw":85,"ch":66,"cols":24,"ax":42.4,"ay":65.2,"s":0.4,"n":36,"d3":1,"hS":142}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"icon_mall":[490,464,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"gold_hud":[1172,726,32,32],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk14":[784,268,96,96],"sk17":[1078,268,96,96],"sk25":[1862,268,96,96],"sk35":[882,366,96,96],"sk26":[0,366,96,96],"fx_projectile_arrow_0":[1742,726,48,16],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96]}};
const ART_BASE = '../assets/art-preview/';
const ART_FILES = { hero: 'b5-heroes.webp', npc: 'b5-npc.webp', ui: 'b5-ui.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp' };
const IMG = {}, IMG_OK = {};
function loadArt(done) {
  const names = Object.keys(ART_FILES); let pending = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; done(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    const fin = (ok) => { IMG_OK[n] = ok && im.naturalWidth > 0; pending--; const el = $('loadBar'); if (el) el.style.width = ((names.length - pending) / names.length * 100) + '%'; if (pending === 0) finish(); };
    im.onload = () => fin(true); im.onerror = () => fin(false);
    im.src = new URL(ART_BASE + ART_FILES[n] + '?v=e1', document.baseURI).href;
  }
  setTimeout(finish, 12000);
}
const SPR = { knight: { a: 'hero', k: 'knight', img: 'hero' }, elf: { a: 'hero', k: 'elf', img: 'hero' }, mage: { a: 'hero', k: 'mage', img: 'hero' }, guard: { a: 'npc', k: 'guard', img: 'npc' } };
for (const k in ATLAS.mon) SPR['m' + k] = { a: 'mon', k, img: 'm' + (ATLAS.mon[k].g + 1) };

// 依顯示高度預先縮圖：待機4、走路8、攻擊6；方向 0=正面 2=背面
const SCACHE = new Map();
const ACT = { idle: [0, 4], walk: [16, 8], attack: [48, 6] };
function qStep(q) { if (q < 40) return Math.max(8, Math.round(q / 3) * 3); return Math.round(Math.pow(1.1, Math.round(Math.log(q) / Math.log(1.1)))); }
function sprSet(name, q, dir, tint) {
  q = qStep(q);
  const ck = name + '|' + q + '|' + dir + '|' + (tint || ''); const c0 = SCACHE.get(ck); if (c0 !== undefined) return c0;
  const sp = SPR[name]; const sm = sp && ATLAS[sp.a][sp.k]; const im = sp && IMG_OK[sp.img] ? IMG[sp.img] : null;
  if (!sm || !im) { SCACHE.set(ck, null); return null; }
  const k = q / ((sm.hS || 170) * sm.s);
  const fw = Math.ceil(sm.cw * k), fh = Math.ceil(sm.ch * k);
  const out = { q, fw, fh, ax: sm.ax * k, ay: sm.ay * k, acts: {} };
  for (const act in ACT) {
    const [st, n] = ACT[act];
    const cv = document.createElement('canvas'); cv.width = fw * n; cv.height = fh;
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
    for (let f = 0; f < n; f++) {
      const i = (sm.d3 ? Math.round(st * 3 / 4) : st) + dir * n + f;
      const sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
      g.drawImage(im, sx, sy, sm.cw, sm.ch, f * fw, 0, fw, fh);
    }
    if (tint) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = tint; g.fillRect(0, 0, cv.width, cv.height); }
    out.acts[act] = { cv, n };
  }
  SCACHE.set(ck, out); return out;
}
// 在 (x,y)=腳底 畫出高度 h 的角色；回傳 false 代表沒圖要用形狀代替
function drawSpr(ctx, name, act, f, x, y, h, dir, flip, tint) {
  const set = sprSet(name, h * DPR, dir, tint); if (!set) return false;
  const a = set.acts[act] || set.acts.idle; const fi = ((Math.floor(f) % a.n) + a.n) % a.n;
  const s = h / set.q * DPR / DPR; const sc = (h * DPR) / set.q / DPR;
  const w = set.fw * sc, hh = set.fh * sc;
  if (flip) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(a.cv, fi * set.fw, 0, set.fw, set.fh, -set.ax * sc, y - set.ay * sc, w, hh); ctx.restore(); }
  else ctx.drawImage(a.cv, fi * set.fw, 0, set.fw, set.fh, x - set.ax * sc, y - set.ay * sc, w, hh);
  return true;
}
function drawUI(ctx, key, x, y, w, h) {
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x, y, w, h); return true;
}
function iconEl(key, size, cls) {
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2; c.style.width = size + 'px'; c.style.height = size + 'px'; if (cls) c.className = cls;
  const g = c.getContext('2d'); if (!drawUI(g, key, 0, 0, size * 2, size * 2)) { g.fillStyle = '#ffd54a'; g.beginPath(); g.arc(size, size, size * 0.8, 0, 7); g.fill(); }
  return c;
}
function portraitEl(name, size) {
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2; c.style.width = size + 'px'; c.style.height = size + 'px';
  const g = c.getContext('2d'); const set = sprSet(name, size * 1.9, 0);
  if (set) { const a = set.acts.idle; g.drawImage(a.cv, 0, 0, set.fw, set.fh, size - set.ax, size * 1.96 - set.ay, set.fw, set.fh); }
  else { g.fillStyle = '#3b82f6'; g.beginPath(); g.arc(size, size, size * 0.7, 0, 7); g.fill(); }
  return c;
}

// ===== 音效（WebAudio 合成）=====
let AC = null, MUTE = false; const SFXT = {};
function audioOn() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } }
function tone(f, d, type, vol, f2, delay) {
  if (!AC || MUTE) return; const t0 = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine';
  o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + d);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
}
function noise(d, vol, lp) {
  if (!AC || MUTE) return; const n = Math.floor(AC.sampleRate * d); const b = AC.createBuffer(1, n, AC.sampleRate); const ch = b.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = AC.createBufferSource(); s.buffer = b; const g = AC.createGain(); g.gain.value = vol; const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp || 1200;
  s.connect(f); f.connect(g); g.connect(AC.destination); s.start();
}
function sfx(k) {
  if (!AC || MUTE || SIMMODE) return; const now = performance.now(); const gap = { shoot: 70, pop: 35, hit: 50, coin: 60, kill: 40 }[k] || 0;
  if (gap && SFXT[k] && now - SFXT[k] < gap) return; SFXT[k] = now;
  switch (k) {
    case 'shoot': tone(1300, 0.035, 'square', 0.012, 700); break;
    case 'pop': tone(500 + Math.random() * 300, 0.06, 'triangle', 0.05, 160); break;
    case 'kill': tone(320, 0.07, 'square', 0.03, 90); break;
    case 'hit': tone(200, 0.05, 'sawtooth', 0.025, 120); break;
    case 'good': [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.12, 'triangle', 0.07, 0, i * 0.05)); break;
    case 'bad': tone(330, 0.25, 'sawtooth', 0.06, 110); break;
    case 'special': [392, 523, 659, 784, 988].forEach((f, i) => tone(f, 0.14, 'square', 0.04, 0, i * 0.04)); break;
    case 'gateup': tone(900, 0.05, 'sine', 0.05, 1400); break;
    case 'coin': tone(1500, 0.06, 'square', 0.03, 0); tone(2000, 0.08, 'square', 0.025, 0, 0.05); break;
    case 'break': noise(0.18, 0.12, 900); tone(160, 0.12, 'square', 0.04, 60); break;
    case 'stomp': noise(0.35, 0.25, 400); tone(80, 0.35, 'sine', 0.2, 35); break;
    case 'warn': tone(600, 0.1, 'square', 0.04, 0); tone(600, 0.1, 'square', 0.04, 0, 0.15); break;
    case 'win': [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.22, 'triangle', 0.08, 0, i * 0.09)); break;
    case 'lose': [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, 'sawtooth', 0.05, 0, i * 0.14)); break;
    case 'chest': noise(0.3, 0.15, 2500); [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.3, 'triangle', 0.07, 0, 0.1 + i * 0.07)); break;
    case 'click': tone(700, 0.04, 'triangle', 0.05, 0); break;
    case 'meteor': noise(0.5, 0.2, 700); tone(120, 0.4, 'sawtooth', 0.08, 40); break;
  }
}

// ===== 資料：關卡、升級、裝備、英雄（v2：純選擇 + 數字對撞）=====
const RW = 300;          // 道路半寬（世界單位）
const SPEED = 430;       // 前進速度
const Z0 = 600;          // 部隊離鏡頭的距離
const FAR = 4800;        // 可視距離
const CAP = 120;         // 畫面上最多畫幾個士兵（超過只顯示數字）
const SP = 14;           // 隊形間距
const LANE_LEN = 1100;   // 分岔通道長度

const RAR = [
  { n: '普通', c: '#94a3b8', f: 'frame_white' }, { n: '優秀', c: '#4ade80', f: 'frame_green' }, { n: '精良', c: '#60a5fa', f: 'frame_blue' },
  { n: '史詩', c: '#c084fc', f: 'frame_purple' }, { n: '傳說', c: '#fbbf24', f: 'frame_gold' },
];
const SLOTS = {
  weapon: { n: '戰刃', ic: 'sk2', stat: (v) => `對撞戰力 +${v}%` },
  drum: { n: '戰鼓', ic: 'sk14', stat: (v) => `加法門 +${v}%` },
  banner: { n: '軍旗', ic: 'sk26', stat: (v) => `起始兵力 +${v}` },
  armor: { n: '盔甲', ic: 'sk1', stat: (v) => `陣亡時 ${v}% 機率存活` },
};
const SLOT_KEYS = ['weapon', 'drum', 'banner', 'armor'];
const ITEM_NAMES = { weapon: ['鐵劍', '精鋼劍', '寒光劍', '烈焰劍', '龍牙聖劍'], drum: ['皮鼓', '銅鼓', '戰神鼓', '雷鳴鼓', '天命戰鼓'], banner: ['布旗', '狼旗', '獅王旗', '鳳凰旗', '王者大纛'], armor: ['皮甲', '鎖子甲', '鋼板甲', '秘銀甲', '龍鱗甲'] };
function itemVal(it) {
  const r = it.r, l = it.l || 1;
  switch (it.s) {
    case 'weapon': return Math.round([6, 10, 15, 21, 28][r] * (1 + 0.06 * l));
    case 'drum': return Math.round([8, 14, 22, 32, 45][r] * (1 + 0.06 * l));
    case 'banner': return [2, 4, 7, 11, 16][r] + Math.floor(l / 2);
    case 'armor': return Math.min(35, Math.round([3, 5, 8, 12, 16][r] + l * 0.5));
  }
  return 0;
}
function itemName(it) { return RAR[it.r].n + '・' + ITEM_NAMES[it.s][it.r]; }
function rollItem(rng, L, w) {
  let t = w.reduce((a, b) => a + b, 0), x = rng() * t, r = 0;
  for (; r < w.length; r++) { x -= w[r]; if (x < 0) break; }
  r = Math.min(4, r);
  const s = SLOT_KEYS[Math.floor(rng() * 4)];
  return { s, r, l: L };
}
const CHEST_W = { road: [55, 33, 10, 2, 0], win: [45, 36, 15, 3, 1], boss: [15, 35, 32, 15, 3] };

const UPS = [
  { id: 'troops', n: '起始兵力', ic: 'sk26', d: (l) => `開局 ${10 + l} 名士兵`, nx: '每級 +1 名', base: 40 },
  { id: 'gate', n: '門加成', ic: 'sk35', d: (l) => `加法門的數字 +${l * 6}%`, nx: '每級 +6%', base: 50 },
  { id: 'power', n: '對撞戰力', ic: 'sk17', d: (l) => `對撞與攻城戰力 +${l * 4}%`, nx: '每級 +4%', base: 55 },
  { id: 'armor', n: '守護', ic: 'sk1', d: (l) => `陣亡時 ${l * 1.5}% 機率存活`, nx: '每級 +1.5%', base: 55 },
  { id: 'gold', n: '金幣收入', ic: 'gold_hud', d: (l) => `通關金幣 +${l * 8}%`, nx: '每級 +8%', base: 45 },
];
const UP_MAX = 15;
function upCost(u, l) { return Math.round(u.base * Math.pow(1.34, l) / 5) * 5; }

const HEROES = {
  guard: { n: '衛兵隊長', spr: 'guard', d: '帶隊的普通隊長，沒有特殊能力。' },
  knight: { n: '騎士隊長', spr: 'knight', d: '被動：對撞與攻城戰力 +12%。', from: 3 },
  elf: { n: '精靈射手', spr: 'elf', d: '被動：加法門的數字 +15%。', from: 5 },
  mage: { n: '大法師', spr: 'mage', d: '被動：對魔王與城堡的傷害 +25%。', from: 8 },
};
// b = 換兵種時人數倍率；s = 對撞時每人算幾個；bs = 打魔王/城堡時每人傷害
const UNITS = {
  soldier: { n: '步兵', spr: 'guard', h: 58, b: 1, s: 1, bs: 1, d: '' },
  archer: { n: '弓兵', spr: 'elf', h: 58, b: 1.5, s: 0.8, bs: 1.2, d: '人數×1.5・對撞×0.8・攻魔王城堡×1.2' },
  knight: { n: '騎士', spr: 'knight', h: 62, b: 0.7, s: 2, bs: 1, d: '人數×0.7・對撞×2・攻魔王城堡×1' },
};

const LEVELS = [
  { n: '晴空海岸', end: 'castle', foe: 'm49' },
  { n: '貝殼沙灘', end: 'castle', foe: 'm49' },
  { n: '石像鬼橋', end: 'boss', boss: 'm22', bn: '石像鬼王', foe: 'm49' },
  { n: '珊瑚堤道', end: 'castle', foe: 'm54' },
  { n: '冰霜海峽', end: 'boss', boss: 'm57', bn: '冰霜巨人', foe: 'm54' },
  { n: '燈塔要塞', end: 'castle', foe: 'm54' },
  { n: '風暴長堤', end: 'castle', foe: 'm41' },
  { n: '赤焰峽灣', end: 'boss', boss: 'm25', bn: '赤焰魔王', foe: 'm41' },
  { n: '黑岩城門', end: 'castle', foe: 'm61' },
  { n: '熔岩龍巢', end: 'boss', boss: 'm43', bn: '熔岩魔龍', foe: 'm61' },
];
// 難度旋鈕：途中敵軍佔「好路線兵力」的比例；終點需求 = CT × 好路線兵力（>1 代表不升級就打不過）
const RR = [[0.08, 0.16], [0.11, 0.21], [0.15, 0.27], [0.2, 0.33], [0.22, 0.36], [0.24, 0.38], [0.25, 0.4], [0.26, 0.41], [0.27, 0.42], [0.28, 0.44]];
const CT = [0.22, 0.3, 0.45, 1.21, 1.79, 2.65, 3.88, 2.76, 10.59, 6.95];

// 套用一道門：回傳 {n,u}（gb = 加法門加成）
function gateRes(g, n, u, gb) {
  gb = gb || 0;
  switch (g.op) {
    case '+': return { n: n + Math.ceil(g.v * (1 + gb)), u };
    case '-': return { n: Math.max(0, n - g.v), u };
    case 'x': return { n: n * g.v, u };
    case '/': return { n: Math.ceil(n / g.v), u };
    case 'unit': return { n: Math.max(1, Math.round(n * UNITS[g.u].b / UNITS[u].b)), u: g.u };
  }
  return { n, u };
}
function worthOf(n, u) { const U = UNITS[u]; return n * (0.5 * U.s + 0.5 * U.bs); }

// 依關卡產生道路事件。結構固定（同一關每次差不多），variant 決定左右位置
function genLevel(L, variant) {
  const rng = mulberry(9173 + L * 7919); const R = (a, b) => a + (b - a) * rng();
  const vr = mulberry(((variant | 0) * 2654435761 + L * 101) >>> 0); const flip = () => vr() < 0.5;
  const nEv = 15 + L; const [rlo, rhi] = RR[L - 1];
  let n = 10, u = 'soldier'; let p = 1500; const ev = []; const tr = [];
  const U = () => UNITS[u];
  const pick = (a, b) => (worthOf(a.n, a.u) >= worthOf(b.n, b.u) ? 0 : 1);
  const squad = (px, E, extra) => ev.push(Object.assign({ t: 'squad', p: px, x: 0, n: E, spr: LEVELS[L - 1].foe }, extra || {}));
  const tgt = (i) => (14 + 9 * i) * (1 + 0.12 * L);   // 好路線兵力的「理想曲線」：太多就多給損失，太少就多給獎勵
  const gateKind = (i) => {
    if (i === 0) return 'pm';
    const k = rng(); const q = n / tgt(i);
    if (q > 1.5) return k < 0.4 ? 'dn' : k < 0.7 ? 'nn' : 'pm';
    if (q < 0.7) return k < 0.6 ? 'px' : k < 0.85 ? 'pm' : 'unit';
    if (L <= 2) return k < 0.4 ? 'pm' : k < 0.8 ? 'px' : 'unit';
    return k < 0.14 ? 'pm' : k < 0.5 ? 'px' : k < 0.64 ? 'dn' : k < 0.74 ? 'nn' : 'unit';
  };
  for (let i = 0; i < nEv; i++) {
    if (i % 2 === 0) {
      const kind = gateKind(i); let a, b;
      const vP = () => Math.round(n * R(0.6, 1.7)) + 3;
      if (kind === 'pm') { a = { op: '+', v: Math.round(n * R(0.3, 0.65)) + 4 }; b = { op: '-', v: Math.round(n * R(0.2, 0.5)) + 3 }; }
      else if (kind === 'px') { a = { op: '+', v: vP() }; b = { op: 'x', v: 2 }; }
      else if (kind === 'dn') { a = { op: '/', v: 2 }; b = { op: '-', v: Math.round(n * R(0.25, 0.7)) + 3 }; }
      else if (kind === 'nn') { a = { op: '-', v: Math.round(n * R(0.2, 0.5)) + 3 }; b = { op: '-', v: Math.round(n * R(0.25, 0.6)) + 3 }; }
      else { a = { op: 'unit', u: rng() < 0.5 ? 'knight' : 'archer' }; b = { op: '+', v: Math.round(n * R(0.3, 0.8)) + 4 }; if (u !== 'soldier' && a.u === u) a.u = u === 'knight' ? 'archer' : 'knight'; }
      const ra = gateRes(a, n, u), rb = gateRes(b, n, u); const best = pick(ra, rb);
      // 附贈品放在「比較差」的那道門上，要金幣還是要兵力由玩家選
      if (i > 0 && rng() < 0.45) { const worse = best === 0 ? b : a; worse.bonus = rng() < 0.4 ? { k: 'chest' } : { k: 'coin', v: 8 + 3 * L }; }
      const sw = flip(); const gL = sw ? b : a, gR = sw ? a : b;
      ev.push({ t: 'gates', p, L: gL, R: gR });
      const r = best === 0 ? ra : rb; n = Math.min(9999, Math.max(r.n, 3)); u = r.u;
    } else {
      const k = rng();
      if (k < 0.5 || i === 1) {
        const qq = n / tgt(i); const r = R(rlo, rhi) * (qq > 1.5 ? 1.25 : qq < 0.7 ? 0.8 : 1); const E = Math.max(5, Math.round(n * U().s * r));
        squad(p, E); n = Math.max(3, n - E / U().s);
      } else if (k < 0.78 && L >= 2) {
        // 分岔：高價值的路後面接敵軍，安全的路價值低（可能附寶物）
        const risky = rng() < 0.6 ? { op: 'x', v: 3 } : { op: '+', v: Math.round(n * R(1.2, 2.0)) + 5 };
        const rr0 = gateRes(risky, n, u); const E = Math.max(4, Math.round(rr0.n * U().s * R(0.35, 0.8)));
        const resA = { n: Math.max(0, rr0.n - E / U().s), u };
        const safe = rng() < 0.5 ? { op: '+', v: Math.round(n * R(0.5, 1.1)) + 4 } : { op: 'x', v: 2 };
        const resB = gateRes(safe, n, u);
        risky.note = '後有敵軍 ' + E; if (rng() < 0.6) safe.bonus = rng() < 0.4 ? { k: 'chest' } : { k: 'coin', v: 10 + 3 * L };
        const sw = flip(); const side = sw ? 1 : -1; // 風險路所在的一側
        ev.push({ t: 'fork', p, L: sw ? safe : risky, R: sw ? risky : safe, len: LANE_LEN });
        squad(p + 760, E, { x: side * 150, lane: side });
        const r = pick(resA, resB) === 0 ? resA : resB; n = Math.min(9999, Math.max(r.n, 3));
        p += 700;
      } else {
        if (rng() < 0.5) { const w = R(160, 230) + L * 6; const x0 = flip() ? -RW : RW - w; ev.push({ t: 'spikes', p, x0, x1: x0 + w }); }
        else ev.push({ t: 'saw', p, amp: RW - 70, w: 110, spd: R(1.6, 2.4) + L * 0.08, ph: R(0, 6.28) });
      }
    }
    tr.push(Math.round(n)); p += R(1150, 1350);
  }
  const lv = LEVELS[L - 1]; const len = p + 100;
  if (lv.end === 'castle') { const E = Math.max(4, Math.round(n * U().s * R(rlo, rhi) * 0.8)); squad(len - 320, E, { guard: true }); n = Math.max(3, n - E / U().s); }
  const Nreq = CT[L - 1] * n; const d = Math.max(3, Nreq / 5); const q = U().bs;
  const hp = Math.round(q * Nreq * Nreq / (2 * d));
  const end = lv.end === 'boss'
    ? { t: 'boss', p: len + 900, hp, spr: lv.boss, name: lv.bn, drain: d }
    : { t: 'castle', p: len + 330, hp, drain: d };
  return { L, ev, len, end, Eend: n, name: lv.n, variant, tr };
}

// ===== 模擬 v2：部隊、門、對撞、障礙、魔王/城堡 =====
let G = null, SAVE = null, ST = null, BOT = false, BOTSKILL = 1, BOTMODE = 'good', SIMMODE = false, PAUSED = false;

function calcStats() {
  const u = SAVE.up, g = SAVE.gear; const iv = (s) => (g[s] ? itemVal(g[s]) : 0); const h = SAVE.hero;
  return {
    startN: 10 + u.troops + iv('banner'),
    gateB: 0.06 * u.gate + iv('drum') / 100 + (h === 'elf' ? 0.15 : 0),
    pm: (1 + 0.04 * u.power) * (1 + iv('weapon') / 100) * (h === 'knight' ? 1.12 : 1),
    bossM: h === 'mage' ? 1.25 : 1,
    armor: Math.min(0.5, 0.015 * u.armor + iv('armor') / 100),
    goldM: 1 + 0.08 * u.gold, hero: h,
  };
}
function slotPos(i) { const r = SP * Math.sqrt(i + 0.6), a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a) * 0.85]; }
function crowdR() { return SP * Math.sqrt(Math.min(G.N, CAP) + 0.6); }
function unitDef() { return UNITS[G.unit]; }
function clashQ() { return unitDef().s * ST.pm; }       // 對撞：每個士兵算幾個
function bossQ() { return unitDef().bs * ST.pm * ST.bossM; }

function startLevel(L, variant) {
  ST = calcStats();
  if (variant == null) variant = Math.floor(Math.random() * 1e9);
  const lv = genLevel(L, variant);
  G = {
    L, lv, S: 0, cx: 0, tx: 0, N: ST.startN, sol: [], unit: 'soldier', parts: [], texts: [], rings: [], runners: [],
    gold: 0, chests: 0, phase: 'run', t: 0, shake: 0, swell: 0, bump: 0, melee: null, endT: 0, flash: 0, flashC: '#fff', lock: null,
    startN: ST.startN, maxN: ST.startN, loss: {}, lacc: 0, kills: 0, gatesTaken: 0, fightT: 0, fighting: false, variant,
  };
  G.ev = lv.ev.map((e) => {
    const o = JSON.parse(JSON.stringify(e)); o.alive = true; o.hitT = 0;
    if (o.t === 'squad') { o.n0 = o.n; o.macc = 0; o.fx = 0; syncSquad(o, true); }
    return o;
  });
  const e = lv.end;
  if (e.t === 'boss') G.boss = { p: e.p, x: 0, hp: e.hp, max: e.hp, spr: e.spr, name: e.name, drain: e.drain, hitT: 0, anim: 0, dead: false, melee: false, dacc: 0, dmgAcc: 0 };
  else G.castle = { p: e.p, hp: e.hp, max: e.hp, drain: e.drain, hitT: 0, dead: false, dacc: 0, towerT: 0.5 };
  syncSol(false);
  for (const s of G.sol) { s.x = s.tx; s.z = s.tz; s.sc = 1; }
}

// ---- 我方士兵（畫面上最多 CAP 個）----
function syncSol(pop) {
  const want = Math.min(G.N, CAP);
  while (G.sol.length > want) G.sol.pop();
  while (G.sol.length < want) G.sol.push({ x: 0, z: 0, tx: 0, tz: 0, ph: Math.random() * 8, sc: pop ? 0 : 1 });
  for (let i = 0; i < G.sol.length; i++) { const [x, z] = slotPos(i); G.sol[i].tx = x; G.sol[i].tz = z; }
}
function addTroops(n, burst) {
  n = Math.floor(n); if (n <= 0) return; n = Math.min(n, 9999 - G.N); G.N += n; G.maxN = Math.max(G.maxN, G.N);
  const before = G.sol.length; syncSol(true);
  if (burst) for (let i = before; i < G.sol.length; i++) { G.sol[i].x = (Math.random() - 0.5) * 20; G.sol[i].z = (Math.random() - 0.5) * 20; }
}
let LOSSK = 'trap';
const FRONT = (a, b) => b.z - a.z;
// 扣掉 k 名士兵（真實人數）；pick 決定畫面上哪些人倒下
function loseTroops(k, pick, col) {
  k = Math.min(G.N, Math.max(0, Math.floor(k))); if (k <= 0) return 0;
  const nd = G.N > CAP ? Math.max(1, Math.round(k * G.sol.length / G.N)) : k;
  const arr = G.sol.slice().sort(pick || (() => Math.random() - 0.5)).slice(0, nd);
  if (!SIMMODE) for (const s of arr) popAt(G.cx + s.x, G.S + s.z, 22, col || '#5bb6ff', 5);
  const set = new Set(arr); G.sol = G.sol.filter((s) => !set.has(s));
  G.N -= k; G.loss[LOSSK] = (G.loss[LOSSK] || 0) + k; syncSol(false); G.bump = 0.4; sfx('pop');
  return k;
}
// 陷阱：畫面上碰到的士兵死掉（換算真實人數）
function killDisplayed(list, col) {
  if (!list.length || G.N <= 0) return 0;
  let real = G.N > CAP ? Math.round(list.length * G.N / G.sol.length) : list.length;
  real = Math.min(real, G.N); if (real <= 0) return 0;
  const nd = G.N > CAP ? Math.min(list.length, Math.max(1, Math.round(real * G.sol.length / G.N))) : Math.min(list.length, real);
  const arr = list.slice(0, nd);
  if (!SIMMODE) for (const s of arr) popAt(G.cx + s.x, G.S + s.z, 22, col || '#5bb6ff', 6);
  const set = new Set(arr); G.sol = G.sol.filter((s) => !set.has(s));
  G.N -= real; if (G.N < 0) G.N = 0; G.loss[LOSSK] = (G.loss[LOSSK] || 0) + real;
  syncSol(false); G.bump = 0.5; sfx('pop');
  return real;
}

// ---- 敵方小隊 ----
function syncSquad(e, init) {
  const want = Math.min(e.n, 70);
  if (init) { e.units = []; for (let i = 0; i < want; i++) { const r = 15 * Math.sqrt(i + 0.6), a = i * 2.39996; e.units.push({ x: r * Math.cos(a), z: r * Math.sin(a) * 0.85, ph: Math.random() * 8 }); } }
  else while (e.units.length > want) { const u = e.units.splice(Math.floor(Math.random() * e.units.length), 1)[0]; if (!SIMMODE) popAt(e.x + u.x, e.p - u.z, 26, '#ff5a4f', 6); }
  e.r = 15 * Math.sqrt(Math.min(e.n0, 70) + 0.6);
}
function squadLose(e, k) {
  if (k <= 0 || e.n <= 0) return; e.n = Math.max(0, e.n - k); G.kills += k; syncSquad(e, false); sfx('kill');
  if (e.n <= 0) { e.alive = false; if (!SIMMODE) { fxRing(e.x, e.p, 0, '#ffb347'); fxText(e.x, e.p, 110, '擊潰！', '#fff3b0', 30, true); } G.shake = Math.max(G.shake, 5); }
}

// ---- 每格更新 ----
function update(dt) {
  if (!G) return;
  G.t += dt;
  if (BOT && (G.phase === 'run' || G.phase === 'boss' || G.phase === 'siege')) botControl(dt);
  const lim = RW - 16;
  if (G.lock) { const sd = G.lock.side; G.tx = sd < 0 ? clamp(G.tx, -lim, -70) : clamp(G.tx, 70, lim); } else G.tx = clamp(G.tx, -lim, lim);
  G.cx += (G.tx - G.cx) * Math.min(1, dt * 12);
  G.swell = Math.max(0, G.swell - dt * 2.2); G.bump = Math.max(0, G.bump - dt * 3); G.shake = Math.max(0, G.shake - dt * 30); G.flash = Math.max(0, G.flash - dt * 2.5);
  const alive = G.phase === 'run' || G.phase === 'boss' || G.phase === 'siege';
  if (alive) {
    let v = 0;
    if (G.phase === 'run') {
      v = G.melee ? 0 : SPEED;
      if (G.S >= G.lv.len) { G.S = G.lv.len; v = 0; G.preEnd = G.N; G.phase = G.boss ? 'boss' : 'siege'; if (G.boss) { sfx('warn'); fxBanner(G.boss.name + ' 衝過來了！', '#ff6b6b'); } else fxBanner('攻城！', '#ffd54a'); }
    } else if (G.phase === 'siege') { v = G.castle.p - 170 - G.S > 0 ? SPEED : 0; }
    G.S += v * dt;
    G.fighting = false;
    updateSoldiers(dt);
    updateEvents(dt);
    if (G.phase === 'boss') updateBoss(dt);
    if (G.castle) updateCastle(dt);
    if (G.N <= 0 && G.phase !== 'lose' && G.phase !== 'win') { G.N = 0; G.phase = 'lose'; G.endT = 1.4; sfx('lose'); G.shake = 10; }
  } else {
    updateSoldiers(dt);
    G.endT -= dt;
    if (G.phase === 'win' && !SIMMODE && Math.random() < 0.5) confetti();
    if (G.endT <= 0 && !G.done) { G.done = true; finishLevel(G.phase === 'win'); }
  }
  updateFx(dt);
}

function updateSoldiers(dt) {
  const k = Math.min(1, dt * 7); const sw = 1 + G.swell * 0.35;
  let lo = -RW + 12 - G.cx, hi = RW - 12 - G.cx;
  if (G.lock) { if (G.lock.side < 0) hi = -8 - G.cx; else lo = 8 - G.cx; }
  for (const s of G.sol) {
    s.x += (s.tx * sw - s.x) * k; s.z += (s.tz * sw - s.z) * k;
    if (s.x < lo) s.x = lo; if (s.x > hi) s.x = hi;
    s.ph += dt * 12; if (s.sc < 1) s.sc = Math.min(1, s.sc + dt * 5);
  }
}

function applyGate(e, g) {
  e.alive = false; e.taken = g; G.gatesTaken++;
  const before = G.N; let txt = '', good = true;
  LOSSK = 'gate';
  if (g.op === '+') { const n = Math.ceil(g.v * (1 + ST.gateB)); addTroops(n, true); txt = '+' + n; }
  else if (g.op === '-') { const n = Math.min(G.N, g.v); loseTroops(n, null, '#ff7a7a'); txt = '-' + n; good = false; }
  else if (g.op === 'x') { addTroops(G.N * (g.v - 1), true); txt = '×' + g.v; }
  else if (g.op === '/') { loseTroops(G.N - Math.ceil(G.N / g.v), null, '#ff7a7a'); txt = '÷' + g.v; good = false; }
  else if (g.op === 'unit') {
    const r = gateRes(g, G.N, G.unit); const d = r.n - G.N; G.unit = g.u;
    if (d > 0) addTroops(d, true); else if (d < 0) loseTroops(-d, null, '#ffd37a');
    G.N = Math.max(1, G.N); G.maxN = Math.max(G.maxN, G.N); syncSol(false);
    txt = '全軍變成' + UNITS[g.u].n + '！'; for (const s of G.sol) s.sc = 0.3;
  }
  if (g.bonus) {
    if (g.bonus.k === 'coin') { G.gold += g.bonus.v; sfx('coin'); if (!SIMMODE) { coinBurst(G.cx, G.S, g.bonus.v); fxText(G.cx, G.S, 70, '+' + g.bonus.v + ' 金', '#ffd54a', 26); } }
    else { G.chests++; sfx('chest'); if (!SIMMODE) fxText(G.cx, G.S, 70, '得到裝備寶箱！', '#c084fc', 26); }
  }
  if (e.t === 'fork') G.lock = { side: G.cx < 0 ? -1 : 1, until: e.p + e.len };
  if (g.op === 'unit') { sfx('special'); G.flash = 0.6; G.flashC = '#c4b5fd'; }
  else if (good) { sfx('good'); G.swell = 1; G.flash = 0.35; G.flashC = '#9be7ff'; }
  else { sfx('bad'); G.shake = 8; G.flash = 0.4; G.flashC = '#ff8a8a'; }
  if (!SIMMODE) { fxText(G.cx, G.S, 120, txt, good ? '#ffffff' : '#ffb4b4', g.op === 'unit' ? 30 : 46, true); fxRing(G.cx, G.S, 0, good ? '#7dd3fc' : '#f87171'); }
}

function updateEvents(dt) {
  const S = G.S; const cr = crowdR(); let melee = null;
  if (G.lock && S > G.lock.until) G.lock = null;
  for (const e of G.ev) {
    if (!e.alive) continue;
    if (e.t === 'gates' || e.t === 'fork') {
      if (S >= e.p) applyGate(e, G.cx < 0 ? e.L : e.R);
    } else if (e.t === 'spikes' || e.t === 'saw') {
      LOSSK = 'trap';
      if (e.p < S - cr - 60) { e.alive = false; continue; }
      if (e.p > S + cr + 40) continue;
      let x0 = e.x0, x1 = e.x1;
      if (e.t === 'saw') { const c = e.amp * Math.sin(G.t * e.spd + e.ph); x0 = c - e.w / 2; x1 = c + e.w / 2; }
      const dead = [];
      for (const s of G.sol) { const wz = S + s.z, wx = G.cx + s.x; if (wz > e.p - 22 && wz < e.p + 22 && wx > x0 && wx < x1) dead.push(s); }
      if (dead.length) { killDisplayed(dead, '#5bb6ff'); G.shake = Math.max(G.shake, 3); sfx('hit'); }
    } else if (e.t === 'squad') {
      const dz = e.p - S;
      if (!e.guard && dz < 1250 && !(e.lane && !G.lock)) { e.p -= 150 * dt; if (!e.lane) e.x += (G.cx - e.x) * Math.min(1, dt * 3); }
      const inLane = e.lane ? (G.lock && G.lock.side === e.lane) : true;
      if (inLane && e.p - S < cr * 0.85 + e.r * 0.85 + 10) melee = e;
      if (e.p < S - 400) e.alive = false;
    }
  }
  if (melee && G.melee !== melee && !SIMMODE) { sfx('warn'); fxText(G.cx, G.S, 150, 'VS', '#ffffff', 40, true); }
  G.melee = melee;
  if (melee) doMelee(melee, dt);
}
// 對撞：一個換一個。我方每人算 clashQ 個；陣亡有機率因守護存活
function doMelee(e, dt) {
  LOSSK = 'squad'; G.fighting = true;
  const q = clashQ();
  const rate = Math.max(10, Math.min(G.N, e.n / q) * 0.9);
  e.macc += rate * dt; let k = Math.floor(e.macc); if (k <= 0) return; e.macc -= k;
  k = Math.min(k, G.N, Math.ceil(e.n / q));
  e.fx += k * q; const ek = Math.min(e.n, Math.floor(e.fx)); e.fx -= ek;
  G.lacc += k * (1 - ST.armor); const ours = Math.floor(G.lacc); G.lacc -= ours;
  squadLose(e, ek);
  if (ours) loseTroops(ours, FRONT, '#5bb6ff');
  G.shake = Math.max(G.shake, 3); sfx('hit');
  if (!SIMMODE) {
    for (let i = 0; i < 2; i++) G.parts.push({ wx: G.cx + (Math.random() - 0.5) * 140, wz: G.S + crowdR() * 0.8 + Math.random() * 30, wy: 20 + Math.random() * 50, vx: 0, vy: 0, t: 0.25, T: 0.25, c: i ? '#ffffff' : '#ffe27a', s: 10, spark: 1 });
    if (Math.random() < 0.5) popAt(G.cx + (Math.random() - 0.5) * 120, G.S + crowdR() * 0.8, 20, Math.random() < 0.5 ? '#ff6b6b' : '#5bb6ff', 3);
    if (Math.random() < 0.25) popAt(G.cx + (Math.random() - 0.5) * 140, G.S + crowdR() * 0.8, 5, '#e7dcc4', 3);
  }
}

// ---- 終點：魔王衝進來、兵力對魔王血量 ----
function fightRound(ent, dt) {
  // 每個士兵每秒對目標造成 bossQ 傷害；目標每秒殺死 drain 名士兵
  LOSSK = 'end'; G.fighting = true; G.fightT += dt;
  const dmg = G.N * bossQ() * dt;
  hurtEnd(ent, dmg);
  if (ent.dead) return;
  ent.dacc += ent.drain * dt * (1 - ST.armor); const k = Math.floor(ent.dacc);
  if (k > 0) { ent.dacc -= k; loseTroops(k, FRONT, '#5bb6ff'); }
  G.shake = Math.max(G.shake, 4);
  if (!SIMMODE && Math.random() < 0.6) G.parts.push({ wx: G.cx + (Math.random() - 0.5) * 120, wz: G.S + crowdR() * 0.8 + Math.random() * 60, wy: 20 + Math.random() * 60, vx: 0, vy: 0, t: 0.25, T: 0.25, c: '#fff3b0', s: 11, spark: 1 });
  if (G.fightT % 0.12 < dt) sfx('hit');
}
function hurtEnd(ent, d) {
  if (ent.dead) return; ent.hp -= d; ent.hitT = 0.08; ent.dmgAcc = (ent.dmgAcc || 0) + d;
  const isB = ent === G.boss;
  if (!SIMMODE && ent.dmgAcc > ent.max * 0.07) { fxText((isB ? ent.x : 0) + (Math.random() - 0.5) * 80, ent.p, 200 + Math.random() * 60, Math.round(ent.dmgAcc), '#fff3b0', 20); ent.dmgAcc = 0; }
  if (ent.hp <= 0) {
    ent.hp = 0; ent.dead = true; G.phase = 'win'; G.endT = 2.2; sfx('win'); G.shake = 16; G.flash = 0.8; G.flashC = '#fff';
    if (!SIMMODE) { for (let i = 0; i < 10; i++) popAt((isB ? ent.x : 0) + (Math.random() - 0.5) * 220, ent.p, 40 + Math.random() * 180, ['#ffd54a', '#ff7a45', '#fff'][i % 3], 14); fxBanner(isB ? '勝利！' : '攻下城堡！', '#ffd54a'); }
  }
}
function updateBoss(dt) {
  const b = G.boss; if (b.dead) return;
  b.anim += dt; b.hitT = Math.max(0, b.hitT - dt);
  const near = G.S + crowdR() * 0.85 + 110;
  b.melee = b.p <= near + 2;
  if (!b.melee) { b.p = Math.max(near, b.p - 380 * dt); b.x += (G.cx - b.x) * Math.min(1, dt * 2); }
  else fightRound(b, dt);
}
function updateCastle(dt) {
  const c = G.castle; if (c.dead) return; c.hitT = Math.max(0, c.hitT - dt);
  if (G.phase !== 'siege') return;
  if (G.melee) return;
  if (G.S >= c.p - 170) {
    c.fight = true; fightRound(c, dt);
    c.towerT -= dt;
    if (c.towerT <= 0) { c.towerT = 0.35; if (!SIMMODE) for (let i = 0; i < 2; i++) G.runners.push({ arrow: 1, x0: (i ? 1 : -1) * 230, z0: c.p, x1: G.cx + (Math.random() - 0.5) * 100, z1: G.S, t: 0, T: 0.45 }); }
    if (!SIMMODE && Math.random() < 0.3) { const fr = G.sol.slice().sort(FRONT)[0]; if (fr) G.runners.push({ x0: G.cx + fr.x, z0: G.S + fr.z, x1: (Math.random() - 0.5) * 90, z1: c.p, t: 0, T: 0.3, u: G.unit }); }
  }
}

// ---- 特效 ----
function popAt(wx, wz, wy, c, n) { if (SIMMODE) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, sp = 60 + Math.random() * 160; G.parts.push({ wx, wz, wy, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp * 0.6, vy: 120 + Math.random() * 220, t: 0.5 + Math.random() * 0.3, T: 0.8, c, s: 4 + Math.random() * 4 }); } }
function coinBurst(wx, wz, n) { if (SIMMODE) return; for (let i = 0; i < Math.min(12, n); i++) G.parts.push({ wx, wz, wy: 30, vx: (Math.random() - 0.5) * 220, vz: (Math.random() - 0.5) * 60, vy: 260 + Math.random() * 200, t: 0.8, T: 0.8, c: '#ffd54a', s: 7, coin: 1 }); }
function fxText(wx, wz, wy, s, c, size, big) { if (SIMMODE) return; G.texts.push({ wx, wz, wy, s: String(s), c, size: size || 22, t: big ? 1.3 : 0.9, T: big ? 1.3 : 0.9, big }); }
function fxRing(wx, wz, wy, c) { if (SIMMODE) return; G.rings.push({ wx, wz, t: 0.5, T: 0.5, c }); }
function fxBanner(s, c) { if (SIMMODE) return; G.banner = { s, c, t: 1.8 }; }
function confetti() { G.parts.push({ sx: Math.random() * W, sy: -10, vx: (Math.random() - 0.5) * 80, vy: 120 + Math.random() * 160, t: 2.2, T: 2.2, c: ['#ffd54a', '#60a5fa', '#f472b6', '#4ade80', '#fff'][Math.floor(Math.random() * 5)], s: 6, screen: 1 }); }
function updateFx(dt) {
  if (SIMMODE) { G.parts.length = 0; G.texts.length = 0; G.rings.length = 0; G.runners.length = 0; return; }
  for (const p of G.parts) {
    p.t -= dt;
    if (p.screen) { p.sx += p.vx * dt; p.sy += p.vy * dt; continue; }
    if (p.spark) continue;
    p.wx += (p.vx || 0) * dt; p.wz += (p.vz || 0) * dt; p.wy += p.vy * dt; p.vy -= 900 * dt; if (p.wy < 0) { p.wy = 0; p.vy *= -0.3; p.vx *= 0.6; p.vz = (p.vz || 0) * 0.6; }
  }
  G.parts = G.parts.filter((p) => p.t > 0); if (G.parts.length > 900) G.parts.splice(0, G.parts.length - 900);
  for (const t of G.texts) { t.t -= dt; t.wy += dt * 60; }
  G.texts = G.texts.filter((t) => t.t > 0);
  for (const r of G.rings) r.t -= dt; G.rings = G.rings.filter((r) => r.t > 0);
  for (const r of G.runners) r.t += dt; G.runners = G.runners.filter((r) => r.t < r.T);
  if (G.banner) { G.banner.t -= dt; if (G.banner.t <= 0) G.banner = null; }
}

// ===== 繪圖：偽 3D 道路投影 =====
let W = 0, H = 0, DPR = 1, cv = null, ctx = null, CAMX = 0; const PJ = {};
let RT = null; const RT_LEN = 480;
function resize() {
  W = window.innerWidth; H = window.innerHeight; DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + 'px'; cv.style.height = H + 'px';
  PJ.hy = H * 0.26; PJ.gy = H * 0.8; PJ.roadPx = Math.min(W * 0.97, H * 0.68);
  PJ.s0 = PJ.roadPx / (2 * RW); PJ.K = PJ.s0 * Z0; PJ.Hc = (PJ.gy - PJ.hy) / PJ.s0;
  SCACHE.clear();
}
function buildRoadTex() {
  RT = document.createElement('canvas'); RT.width = 256; RT.height = 512; const g = RT.getContext('2d');
  g.fillStyle = '#f7ead0'; g.fillRect(0, 0, 256, 512);
  // 石板
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) {
    const off = (r % 2) * 21; const x = 14 + c * 42 + off - 21, y = r * 64;
    g.fillStyle = ['#f3e2c2', '#f9efd9', '#efdcb8', '#f6e6c8'][(r * 3 + c) % 4]; g.fillRect(x + 1, y + 1, 40, 62);
  }
  g.fillStyle = 'rgba(176,140,90,0.35)'; for (let r = 0; r < 8; r++) g.fillRect(0, r * 64, 256, 2);
  // 中線
  g.fillStyle = 'rgba(255,255,255,0.95)'; for (let r = 0; r < 4; r++) g.fillRect(125, r * 128 + 10, 6, 70);
  // 路緣 紅白
  for (let r = 0; r < 8; r++) { g.fillStyle = r % 2 ? '#ffffff' : '#ff5a5f'; g.fillRect(0, r * 64, 12, 64); g.fillRect(244, r * 64, 12, 64); }
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(12, 0, 3, 512); g.fillRect(241, 0, 3, 512);
}
function P(wx, wz, wy) { const z = wz - G.S + Z0; if (z < 30) return null; const s = PJ.K / z; return { x: W / 2 + (wx - CAMX) * s, y: PJ.hy + PJ.Hc * s - (wy || 0) * s, s, z }; }

const CLOUDS = []; for (let i = 0; i < 7; i++) CLOUDS.push({ x: Math.random(), y: 0.15 + Math.random() * 0.6, s: 0.6 + Math.random() * 0.8, v: 0.004 + Math.random() * 0.006 });
function drawSky(t) {
  const g = ctx.createLinearGradient(0, 0, 0, PJ.hy); g.addColorStop(0, '#4fb3ff'); g.addColorStop(1, '#c9f0ff');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, PJ.hy + 2);
  // 太陽
  const sx = W * 0.8 - CAMX * 0.05, sy = PJ.hy * 0.35; const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 70); sg.addColorStop(0, 'rgba(255,255,230,1)'); sg.addColorStop(0.25, 'rgba(255,245,180,0.9)'); sg.addColorStop(1, 'rgba(255,245,180,0)');
  ctx.fillStyle = sg; ctx.fillRect(sx - 70, sy - 70, 140, 140);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (const c of CLOUDS) {
    const x = ((c.x + t * c.v) % 1.3 - 0.15) * W, y = c.y * PJ.hy, s = c.s * Math.min(1.4, W / 600 + 0.4);
    ctx.beginPath(); ctx.ellipse(x, y, 46 * s, 14 * s, 0, 0, 7); ctx.ellipse(x - 24 * s, y + 2, 26 * s, 11 * s, 0, 0, 7); ctx.ellipse(x + 20 * s, y - 6 * s, 28 * s, 15 * s, 0, 0, 7); ctx.fill();
  }
  // 遠方小島
  ctx.fillStyle = '#7cc9a0';
  const isl = [[-0.38, 0.06, 0.16], [0.3, 0.05, 0.12], [0.55, 0.035, 0.08], [-0.7, 0.03, 0.1]];
  for (const [ox, h, w] of isl) { const x = W / 2 + ox * W - CAMX * 0.04; ctx.beginPath(); ctx.ellipse(x, PJ.hy + 1, w * W * 0.5, h * PJ.hy * 2.4, 0, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = '#5fb38a'; for (const [ox, h, w] of isl) { const x = W / 2 + ox * W - CAMX * 0.04 + w * W * 0.12; ctx.beginPath(); ctx.ellipse(x, PJ.hy + 1, w * W * 0.25, h * PJ.hy * 1.6, 0, Math.PI, 0); ctx.fill(); }
}
function drawGround() {
  const hy = PJ.hy;
  const wg = ctx.createLinearGradient(0, hy, 0, H); wg.addColorStop(0, '#9be3ff'); wg.addColorStop(0.25, '#3ec1f2'); wg.addColorStop(1, '#1f9be0');
  ctx.fillStyle = wg; ctx.fillRect(0, hy, W, H - hy);
  const step = 2;
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (let y = Math.floor(hy) + 1; y < H; y += step) {
    const z = PJ.K * PJ.Hc / (y - hy); const tr = G.S + z - Z0;
    if (Math.floor(tr / 150) % 2 === 0) ctx.fillRect(0, y, W, step);
  }
  for (let y = Math.floor(hy) + 1; y < H; y += step) {
    const z = PJ.K * PJ.Hc / (y - hy); const s = PJ.K / z; const tr = G.S + z - Z0;
    const xl = W / 2 + (-RW - CAMX) * s, xr = W / 2 + (RW - CAMX) * s;
    let v = ((tr % RT_LEN) + RT_LEN) % RT_LEN / RT_LEN * 512;
    ctx.drawImage(RT, 0, Math.floor(v), 256, 1, xl, y, xr - xl, step + 0.6);
  }
  // 遠處霧
  const fg = ctx.createLinearGradient(0, hy, 0, hy + 40); fg.addColorStop(0, 'rgba(220,245,255,0.9)'); fg.addColorStop(1, 'rgba(220,245,255,0)');
  ctx.fillStyle = fg; ctx.fillRect(0, hy, W, 40);
}

function shadow(x, y, w, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.32, 0, 0, 7); ctx.fill(); }
function fallbackGuy(x, y, h, col, back) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - h * 0.38, h * 0.2, h * 0.36, 0, 0, 7); ctx.fill();
  ctx.fillStyle = back ? '#3b2a1a' : '#ffd9b3'; ctx.beginPath(); ctx.arc(x, y - h * 0.82, h * 0.15, 0, 7); ctx.fill();
}
function pill(x, y, txt, bg, size, scale) {
  ctx.save(); ctx.translate(x, y); if (scale) ctx.scale(scale, scale);
  ctx.font = `900 ${size}px "Noto Sans TC", system-ui, sans-serif`; const w = ctx.measureText(txt).width + size * 0.9, h = size * 1.35;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(-w / 2 + 2, -h / 2 + 3, w, h, h / 2); ctx.fill();
  ctx.fillStyle = bg; rr(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 1);
  ctx.restore();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function outlineText(txt, x, y, size, fill, stroke, lw) {
  ctx.font = `900 ${size}px "Noto Sans TC", system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = lw || Math.max(2, size * 0.16); ctx.strokeStyle = stroke || 'rgba(0,0,0,0.55)'; ctx.strokeText(txt, x, y); ctx.fillStyle = fill; ctx.fillText(txt, x, y);
}

function groundQuad(x0, x1, z0, z1, col) { const a = P(x0, z0), b = P(x1, z0), c = P(x1, z1), d = P(x0, z1); if (!a || !b || !c || !d) return null; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath(); ctx.fill(); return a; }
function drawSpikes(e) {
  groundQuad(e.x0, e.x1, e.p - 24, e.p + 24, '#7c2d12');
  const a = P(e.x0, e.p - 8); if (!a) return; const s = a.s; const n = Math.max(3, Math.round((e.x1 - e.x0) / 26));
  for (let row = 1; row >= 0; row--) {
    const z = e.p + (row ? 12 : -12);
    for (let i = 0; i < n; i++) {
      const wx = e.x0 + (i + 0.5 + row * 0.5) * (e.x1 - e.x0) / (n + 0.5); const b = P(wx, z); if (!b) continue;
      ctx.fillStyle = row ? '#94a3b8' : '#e2e8f0'; ctx.beginPath(); ctx.moveTo(b.x - 11 * b.s, b.y); ctx.lineTo(b.x, b.y - 40 * b.s); ctx.lineTo(b.x + 11 * b.s, b.y); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y - 40 * b.s); ctx.lineTo(b.x + 11 * b.s, b.y); ctx.fill();
    }
  }
  // 警示條
  groundQuad(e.x0, e.x1, e.p - 34, e.p - 26, '#facc15');
}
function drawSaw(e) {
  groundQuad(-RW, RW, e.p - 6, e.p + 6, '#475569');
  const c = e.amp * Math.sin(G.t * e.spd + e.ph); const a = P(c, e.p, 58); if (!a) return; const r = 56 * a.s;
  const gnd = P(c, e.p, 0); shadow(gnd.x, gnd.y, r * 0.9, 'rgba(0,0,0,0.25)');
  ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(G.t * 14);
  ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283; const rr2 = i % 2 ? r : r * 0.8; ctx.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, 7); ctx.fill();
  ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, 7); ctx.fill();
  ctx.restore();
}
function hpBar(x, y, w, f, col) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, Math.max(3, w * 0.09) + 2); ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(f, 0, 1), Math.max(3, w * 0.09)); }
function drawFoe(e, u) {
  const a = P(e.x + u.x, e.p - u.z, 0); if (!a) return; const h = 52 * a.s;
  shadow(a.x, a.y, h * 0.32, 'rgba(229,72,77,0.55)');
  const moving = !e.guard && e.p - G.S < 1250 && !(e.lane && !G.lock); const fighting = G.melee === e;
  if (!drawSpr(ctx, e.spr, fighting ? 'attack' : moving ? 'walk' : 'idle', (G.t + u.ph) * (fighting ? 12 : 9), a.x, a.y, h, 0, false, 'rgba(255,60,50,0.22)')) fallbackGuy(a.x, a.y, h, '#e5484d', 0);
  if (e.hitT > 0 && Math.random() < 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(a.x, a.y - h * 0.5, h * 0.25, 0, 7); ctx.fill(); }
}
function drawSol(s) {
  const a = P(G.cx + s.x, G.S + s.z, 0); if (!a) return; const u = unitDef();
  const h = u.h * a.s * (0.4 + 0.6 * s.sc) * (1 + G.bump * 0.06);
  shadow(a.x, a.y, h * 0.34, 'rgba(37,99,235,0.55)');
  const fighting = G.fighting;
  if (!drawSpr(ctx, u.spr, fighting ? 'attack' : (G.phase === 'run' ? 'walk' : 'idle'), s.ph * (fighting ? 1 : 0.75), a.x, a.y, h, 2, false, 'rgba(40,130,255,0.38)')) fallbackGuy(a.x, a.y, h, '#3b82f6', 1);
  if (G.weapon) { ctx.fillStyle = G.weapon.k === 'fire' ? 'rgba(255,140,40,0.5)' : 'rgba(192,132,252,0.5)'; ctx.beginPath(); ctx.arc(a.x, a.y - h * 0.62, h * 0.12, 0, 7); ctx.fill(); }
}
function drawHero() {
  const a = P(G.cx, G.S + crowdR() * 0.85 + 26, 0); if (!a) return; const hd = HEROES[ST.hero]; const h = 88 * a.s;
  const gl = ctx.createRadialGradient(a.x, a.y, 2, a.x, a.y, h * 0.6); gl.addColorStop(0, 'rgba(255,215,90,0.7)'); gl.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(a.x, a.y, h * 0.6, h * 0.22, 0, 0, 7); ctx.fill();
  const act = G.fighting ? 'attack' : (G.phase === 'run' || (G.phase === 'siege' && !G.castle.fight)) ? 'walk' : 'idle';
  if (!drawSpr(ctx, hd.spr, act, G.t * 10, a.x, a.y, h, 2)) fallbackGuy(a.x, a.y, h, '#fbbf24', 1);
}
function drawParts() {
  for (const p of G.parts) {
    const al = Math.min(1, p.t / (p.T * 0.4)); ctx.globalAlpha = al; ctx.fillStyle = p.c;
    if (p.screen) { ctx.save(); ctx.translate(p.sx, p.sy); ctx.rotate(p.t * 8); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); continue; }
    const a = P(p.wx, p.wz, p.wy); if (!a) continue; const s = Math.max(1.5, p.s * a.s * 1.6);
    if (p.spark) { ctx.beginPath(); ctx.arc(a.x, a.y, s * 1.2 * (p.t / p.T + 0.3), 0, 7); ctx.fill(); }
    else if (p.coin) { ctx.beginPath(); ctx.ellipse(a.x, a.y, s, s * Math.abs(Math.sin(p.t * 12)) + 0.5, 0, 0, 7); ctx.fill(); }
    else ctx.fillRect(a.x - s / 2, a.y - s / 2, s, s);
  }
  ctx.globalAlpha = 1;
}
function drawRings() { for (const r of G.rings) { const a = P(r.wx, r.wz, 0); if (!a) continue; const k = 1 - r.t / r.T; ctx.strokeStyle = r.c; ctx.globalAlpha = 1 - k; ctx.lineWidth = 6 * (1 - k) + 1; ctx.beginPath(); ctx.ellipse(a.x, a.y, (40 + k * 180) * a.s, (40 + k * 180) * a.s * 0.35, 0, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; }
function drawTexts() {
  for (const t of G.texts) {
    const a = P(t.wx, t.wz, t.wy); if (!a) continue; const k = 1 - t.t / t.T;
    const sc = t.big ? (k < 0.15 ? 0.5 + k / 0.15 * 0.8 : 1.3 - Math.min(0.3, (k - 0.15))) : 1;
    ctx.globalAlpha = Math.min(1, t.t / (t.T * 0.35));
    outlineText(t.s, a.x, a.y, t.size * sc * (t.big ? 1 : Math.max(0.6, a.s * 1.3)), t.c, 'rgba(0,0,0,0.6)');
  }
  ctx.globalAlpha = 1;
}
function drawBoss() {
  const b = G.boss; const a = P(b.x, b.p, 0); if (!a) return; const h = 300 * a.s;
  shadow(a.x, a.y, h * 0.35, 'rgba(0,0,0,0.3)');
  const act = b.dead ? 'idle' : b.melee ? 'attack' : 'walk';
  ctx.save(); if (b.dead) ctx.globalAlpha = Math.max(0, G.endT / 2.2);
  if (!drawSpr(ctx, b.spr, act, b.anim * 8, a.x, a.y, h, 0)) { ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.ellipse(a.x, a.y - h * 0.45, h * 0.3, h * 0.45, 0, 0, 7); ctx.fill(); }
  if (b.hitT > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.25; drawSpr(ctx, b.spr, act, b.anim * 8, a.x, a.y, h, 0); }
  ctx.restore();
}
function drawCastle() {
  const c = G.castle; const a = P(0, c.p, 0); if (!a) return; const s = a.s;
  const L = W / 2 + (-RW * 0.95 - CAMX) * s, R = W / 2 + (RW * 0.95 - CAMX) * s, wh = 150 * s, th = 240 * s, tw = 90 * s;
  ctx.save(); if (c.dead) { ctx.globalAlpha = Math.max(0, G.endT / 2.2); ctx.translate(0, (1 - G.endT / 2.2) * 60 * s); }
  const stone = c.hitT > 0 ? '#efe2cc' : '#d6c4a6';
  ctx.fillStyle = stone; ctx.fillRect(L, a.y - wh, R - L, wh);
  ctx.fillStyle = 'rgba(120,100,70,0.25)'; for (let y = 1; y < 6; y++) ctx.fillRect(L, a.y - wh * y / 6, R - L, 2 * s);
  for (let x = L; x < R; x += 26 * s) ctx.fillRect(x, a.y - wh - 16 * s, 16 * s, 16 * s);
  ctx.fillStyle = stone; for (let x = L; x < R; x += 26 * s) ctx.fillRect(x, a.y - wh - 16 * s, 14 * s, 16 * s);
  // 城門
  const gw = 110 * s, gh = 100 * s; ctx.fillStyle = '#5b3a1a'; ctx.beginPath(); ctx.moveTo(W / 2 - CAMX * s - gw / 2, a.y); ctx.lineTo(W / 2 - CAMX * s - gw / 2, a.y - gh + gw / 2); ctx.arc(W / 2 - CAMX * s, a.y - gh + gw / 2, gw / 2, Math.PI, 0); ctx.lineTo(W / 2 - CAMX * s + gw / 2, a.y); ctx.fill();
  ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 3 * s; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(W / 2 - CAMX * s + i * gw / 5, a.y); ctx.lineTo(W / 2 - CAMX * s + i * gw / 5, a.y - gh + 10 * s); ctx.stroke(); }
  // 塔
  for (const tx of [L + tw * 0.2, R - tw * 1.2]) {
    ctx.fillStyle = '#cdb795'; ctx.fillRect(tx, a.y - th, tw, th);
    ctx.fillStyle = 'rgba(120,100,70,0.25)'; for (let y = 1; y < 8; y++) ctx.fillRect(tx, a.y - th * y / 8, tw, 2 * s);
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(tx - 10 * s, a.y - th); ctx.lineTo(tx + tw / 2, a.y - th - 80 * s); ctx.lineTo(tx + tw + 10 * s, a.y - th); ctx.fill();
    ctx.fillStyle = '#3b2a1a'; ctx.fillRect(tx + tw * 0.38, a.y - th * 0.7, tw * 0.24, 30 * s);
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(tx + tw / 2, a.y - th - 80 * s); ctx.lineTo(tx + tw / 2, a.y - th - 120 * s); ctx.stroke();
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(tx + tw / 2, a.y - th - 120 * s); ctx.lineTo(tx + tw / 2 + 36 * s * (1 + 0.1 * Math.sin(G.t * 6)), a.y - th - 108 * s); ctx.lineTo(tx + tw / 2, a.y - th - 96 * s); ctx.fill();
  }
  ctx.restore();
  if (!c.dead) { const bw = Math.min(260, (R - L) * 0.6); hpBar(W / 2 - CAMX * s, a.y - th - 40 * s - 18, bw, c.hp / c.max, '#f87171'); outlineText('城門 ' + Math.ceil(c.hp), W / 2 - CAMX * s, a.y - th - 40 * s - 34, Math.max(12, 30 * s), '#fff'); }
}
function render() {
  if (!G) return;
  CAMX += (G.cx * 0.3 - CAMX) * 0.12;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.save();
  if (G.shake > 0) ctx.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
  drawSky(G.t); drawGround();
  for (const e of G.ev) if (e.t === 'fork') drawDivider(e);
  const D = [];
  const pole0 = Math.floor((G.S - Z0) / 520) * 520;
  for (let p = pole0; p < G.S + FAR; p += 520) { D.push({ z: p - G.S + Z0, k: 'pole', p, side: -1 }); D.push({ z: p - G.S + Z0, k: 'pole', p, side: 1 }); }
  for (const e of G.ev) {
    const z = e.p - G.S + Z0; if (z < 40 || z > FAR) continue;
    if (!e.alive && e.t !== 'gates' && e.t !== 'fork') continue;
    if (e.t === 'squad') { for (const u of e.units) D.push({ z: z + u.z * -1, k: 'foe', e, u }); D.push({ z: z - e.r - 1, k: 'squadTag', e }); }
    else D.push({ z, k: e.t, e });
  }
  if (G.boss) { const z = G.boss.p - G.S + Z0; if (z > 40 && z < FAR + 800) D.push({ z, k: 'boss' }); }
  if (G.castle) { const z = G.castle.p - G.S + Z0; if (z > 40 && z < FAR + 800) D.push({ z, k: 'castle' }); }
  for (const s of G.sol) D.push({ z: Z0 + s.z, k: 'sol', s });
  if (G.N > 0 || G.phase === 'win') D.push({ z: Z0 + crowdR() * 0.85 + 26, k: 'hero' });
  for (const r of G.runners) { const t = r.t / r.T; D.push({ z: lerp(r.z0, r.z1, t) - G.S + Z0, k: 'runner', r, t }); }
  D.sort((a, b) => b.z - a.z);
  for (const d of D) drawItem(d);
  drawParts(); drawRings(); drawTexts();
  ctx.restore();
  drawHUD();
  if (G.flash > 0) { ctx.fillStyle = G.flashC; ctx.globalAlpha = Math.min(0.45, G.flash * 0.5); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}
function drawDivider(e) {
  if (e.p + e.len < G.S - 100) return;
  const z0 = Math.max(e.p, G.S - 150), z1 = e.p + e.len; const a = P(0, z0, 0), b = P(0, z1, 0), a2 = P(0, z0, 46), b2 = P(0, z1, 46);
  if (!b || !b2) return; const A = a || P(0, G.S - 120, 0), A2 = a2 || P(0, G.S - 120, 46); if (!A || !A2) return;
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(A.x - 5 * A.s, A.y); ctx.lineTo(A.x + 5 * A.s, A.y); ctx.lineTo(b.x + 5 * b.s, b.y); ctx.lineTo(b.x - 5 * b.s, b.y); ctx.fill();
  ctx.fillStyle = '#ff5a5f'; ctx.beginPath(); ctx.moveTo(A.x - 5 * A.s, A2.y); ctx.lineTo(A.x + 5 * A.s, A2.y); ctx.lineTo(b2.x + 5 * b2.s, b2.y); ctx.lineTo(b2.x - 5 * b2.s, b2.y); ctx.lineTo(b.x - 5 * b.s, b.y); ctx.lineTo(A.x - 5 * A.s, A.y); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.moveTo(A.x - 5 * A.s, A2.y); ctx.lineTo(A.x + 5 * A.s, A2.y); ctx.lineTo(b2.x + 5 * b2.s, b2.y); ctx.lineTo(b2.x - 5 * b2.s, b2.y); ctx.fill();
}

function drawItem(d) {
  switch (d.k) {
    case 'pole': { const a = P(d.side * (RW + 34), d.p, 0); if (!a) return; const h = 120 * a.s;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(a.x - 2.2 * a.s, a.y - h, 4.4 * a.s, h);
      ctx.fillStyle = (Math.floor(d.p / 520) % 2) ? '#ff5a5f' : '#3b82f6'; ctx.beginPath(); ctx.moveTo(a.x, a.y - h); ctx.lineTo(a.x - d.side * 34 * a.s, a.y - h + 11 * a.s); ctx.lineTo(a.x, a.y - h + 22 * a.s); ctx.fill(); return; }
    case 'gates': case 'fork': return drawGates(d.e);
    case 'spikes': return drawSpikes(d.e);
    case 'saw': return drawSaw(d.e);
    case 'foe': return drawFoe(d.e, d.u);
    case 'squadTag': { const e = d.e; if (!e.alive || G.melee === e) return; const a = P(e.x, e.p, 125); if (!a) return;
      const sz = Math.max(17, 46 * a.s); const strong = G.N * clashQ() > e.n;
      pill(a.x, a.y, String(e.n), strong ? '#d6353b' : '#9f1239', sz, G.melee === e ? 1.25 : 1); return; }
    case 'boss': return drawBoss();
    case 'castle': return drawCastle();
    case 'sol': return drawSol(d.s);
    case 'hero': return drawHero();
    case 'runner': { const r = d.r; const a = P(lerp(r.x0, r.x1, d.t), lerp(r.z0, r.z1, d.t), r.arrow ? 120 * (1 - d.t) + 30 : Math.sin(d.t * 3.14) * 40); if (!a) return;
      if (r.arrow) { ctx.strokeStyle = '#5b3a1a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(a.x, a.y - 22 * a.s); ctx.stroke(); return; }
      const u = UNITS[r.u || 'soldier']; if (!drawSpr(ctx, u.spr, 'walk', d.t * 8, a.x, a.y, u.h * a.s, 2, false, 'rgba(40,130,255,0.38)')) fallbackGuy(a.x, a.y, u.h * a.s, '#3b82f6', 1); return; }
  }
}
function gateText(g) { return g.op === '+' ? '+' + g.v : g.op === 'x' ? '×' + g.v : g.op === '-' ? '−' + g.v : g.op === '/' ? '÷' + g.v : UNITS[g.u].n; }
function gateStyle(g) {
  const txt = gateText(g);
  if (g.op === '+' || g.op === 'x') return { c1: 'rgba(56,189,248,0.55)', c2: 'rgba(14,116,224,0.78)', edge: '#bae6fd', txt, hex: '#1d6fdc' };
  if (g.op === '-' || g.op === '/') return { c1: 'rgba(252,129,129,0.55)', c2: 'rgba(220,38,38,0.78)', edge: '#fecaca', txt, hex: '#d63031' };
  return { c1: 'rgba(250,204,21,0.55)', c2: 'rgba(202,138,4,0.85)', edge: '#fef08a', txt, ic: g.u === 'archer' ? 'sk7' : 'sk25', hex: '#b7791f', sub: UNITS[g.u].d };
}
function drawGates(e) {
  const a = P(0, e.p, 0); if (!a) return; const s = a.s;
  const hgt = 190 * s; const mini = W < 500 ? 18 : 16;
  const sides = [[e.L, -RW + 4, -6], [e.R, 6, RW - 4]];
  for (const [g, x0, x1] of sides) {
    const taken = !e.alive && e.taken === g; if (!e.alive && !taken) continue;
    const st = gateStyle(g);
    const l = W / 2 + (x0 - CAMX) * s, r = W / 2 + (x1 - CAMX) * s;
    const top = a.y - hgt;
    const gr = ctx.createLinearGradient(0, top, 0, a.y); gr.addColorStop(0, st.c2); gr.addColorStop(1, st.c1);
    ctx.globalAlpha = taken ? Math.max(0, 0.6 - (G.S - e.p) / 160) : 1; if (ctx.globalAlpha <= 0) { ctx.globalAlpha = 1; continue; }
    ctx.fillStyle = gr; ctx.fillRect(l, top, r - l, a.y - top);
    ctx.strokeStyle = st.edge; ctx.lineWidth = Math.max(1.5, 5 * s); ctx.strokeRect(l, top, r - l, a.y - top);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(l, top + (a.y - top) * 0.12, r - l, 8 * s);
    const cx = (l + r) / 2, cy = top + (a.y - top) * 0.45;
    if (st.ic) { const isz = Math.max(20, 62 * s); drawUI(ctx, st.ic, cx - isz / 2, cy - isz * 0.85, isz, isz); outlineText(st.txt, cx, cy + isz * 0.35, Math.max(mini, 40 * s), '#fff'); }
    else outlineText(st.txt, cx, cy, Math.min(120, Math.max(mini + 3, 84 * s)), '#fff');
    if (g.note && e.alive) { const fs = Math.max(11, 26 * s); outlineText(g.note, cx, a.y - 22 * s - fs * 0.5, fs, '#ffe4e4', 'rgba(120,0,0,0.8)', Math.max(2, fs * 0.2)); }
    if (st.sub && e.alive && s > 0.25) outlineText(st.sub, cx, a.y - 22 * s, Math.max(10, 18 * s), '#fffbe6', 'rgba(90,50,0,0.8)', 3);
    if (g.bonus && e.alive) {
      const bx = cx, by = top - 8 * s - Math.max(14, 28 * s); const isz = Math.max(24, 70 * s);
      if (g.bonus.k === 'chest') { drawUI(ctx, 'icon_mall', bx - isz / 2, by - isz * 0.5, isz, isz); outlineText('寶箱', bx, by + isz * 0.6, Math.max(11, 22 * s), '#f3e8ff', 'rgba(80,20,120,0.8)', 3); }
      else { drawUI(ctx, 'gold_hud', bx - isz * 0.35, by - isz * 0.45, isz * 0.7, isz * 0.7); outlineText('+' + g.bonus.v, bx, by + isz * 0.5, Math.max(11, 24 * s), '#ffe27a', 'rgba(90,60,0,0.8)', 3); }
    }
    ctx.globalAlpha = 1;
  }
  if (e.alive) for (const px of [-RW, 0, RW]) { const x = W / 2 + (px - CAMX) * s; ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 7 * s, a.y - hgt - 10 * s, 14 * s, hgt + 10 * s); ctx.fillStyle = '#fbbf24'; ctx.fillRect(x - 9 * s, a.y - hgt - 16 * s, 18 * s, 10 * s); }
}
function drawHUD() {
  const top = 12 + (window.__safeTop || 0);
  // 部隊人數
  if (G.N > 0) {
    const a = P(G.cx, G.S + crowdR() * 0.2, 96 + crowdR() * 0.35);
    if (a) {
      pill(a.x, a.y - 20, String(G.N), '#2563eb', 32, 1 + G.swell * 0.5 + G.bump * 0.15);
      const pw = G.N * (G.phase === 'run' ? clashQ() : bossQ());
      if (Math.abs(pw - G.N) / G.N > 0.03) pill(a.x, a.y + 12, '戰力 ' + Math.round(pw), '#b45309', 14);
    }
  }
  const bw = Math.min(W - 150, 420), bx = (W - bw) / 2, by = top + 26;
  ctx.fillStyle = 'rgba(15,40,80,0.35)'; rr(bx - 4, by - 4, bw + 8, 16, 8); ctx.fill();
  ctx.fillStyle = '#ffffff'; rr(bx, by, bw, 8, 4); ctx.fill();
  const f = clamp(G.S / G.lv.len, 0, 1); ctx.fillStyle = '#22c55e'; rr(bx, by, Math.max(8, bw * f), 8, 4); ctx.fill();
  outlineText('第 ' + G.L + ' 關・' + G.lv.name, W / 2, top + 8, 16, '#fff', 'rgba(0,40,90,0.6)', 4);
  ctx.fillStyle = G.boss ? '#e5484d' : '#d6c4a6'; ctx.beginPath(); ctx.arc(bx + bw + 2, by + 4, 9, 0, 7); ctx.fill(); outlineText(G.boss ? '王' : '城', bx + bw + 2, by + 4, 11, '#fff', 'rgba(0,0,0,0.5)', 3);
  ctx.save(); const gx = 14, gy = top + 4; ctx.fillStyle = 'rgba(15,40,80,0.4)'; rr(gx, gy, 88, 28, 14); ctx.fill();
  if (!drawUI(ctx, 'gold_hud', gx + 3, gy + 2, 24, 24)) { ctx.fillStyle = '#ffd54a'; ctx.beginPath(); ctx.arc(gx + 15, gy + 14, 9, 0, 7); ctx.fill(); }
  ctx.font = '900 15px "Noto Sans TC", system-ui, sans-serif'; ctx.fillStyle = '#ffe27a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(String(G.gold), gx + 32, gy + 15); ctx.restore();
  // 「接下來」面板：下一組門與下一支敵軍，提早讓玩家規劃
  let y = by + 40;
  if (G.phase === 'run') {
    let ng = null, ns = null;
    for (const e of G.ev) {
      if (!e.alive) continue; const dz = e.p - G.S;
      if ((e.t === 'gates' || e.t === 'fork') && dz > 0 && (!ng || e.p < ng.p)) ng = e;
      if (e.t === 'squad' && dz > -60 && (!e.lane || (G.lock && G.lock.side === e.lane)) && (!ns || e.p < ns.p)) ns = e;
    }
    if (ng && ng.p - G.S < 3600) {
      const lx = W * 0.2, rx = W * 0.8;
      for (const [g, x] of [[ng.L, lx], [ng.R, rx]]) { const st = gateStyle(g); pill(x, y, st.txt, st.hex, 22); if (g.note) outlineText(g.note, x, y + 25, 12, '#fff', 'rgba(120,0,0,0.9)', 3); else if (g.bonus) outlineText(g.bonus.k === 'chest' ? '+寶箱' : '+' + g.bonus.v + '金', x, y + 25, 12, '#ffe27a', 'rgba(90,60,0,0.9)', 3); }
    }
    if (ns && ns.p - G.S < 4200) {
      const q = clashQ(); const win = G.N * q > ns.n; pill(W / 2, y, '敵軍 ' + ns.n, win ? '#c2410c' : '#7f1d1d', 22);
      outlineText(win ? '我方較強' : '我方不夠！', W / 2, y + 25, 12, win ? '#bbf7d0' : '#fecaca', 'rgba(0,0,0,0.75)', 3);
    }
    y += 52;
  }
  if (G.melee && G.melee.alive) {
    const e = G.melee, vy = H * 0.36, big = Math.min(34, W * 0.075), dx = Math.min(130, W * 0.28);
    pill(W / 2 - dx, vy, '我方 ' + G.N, '#2563eb', big, 1 + G.bump * 0.3); pill(W / 2 + dx, vy, '敵軍 ' + e.n, '#d6353b', big, 1);
    outlineText('VS', W / 2, vy, big * 0.95, '#fff7c2', 'rgba(120,60,0,0.9)', 6);
  }
  let chips = [];
  if (G.unit !== 'soldier') chips.push([UNITS[G.unit].n, '#ca8a04']);
  if (G.chests) chips.push(['寶箱 ×' + G.chests, '#9333ea']);
  if (G.lock) chips.push(['分岔通道：無法換邊', '#475569']);
  for (const [t, c] of chips) { pill(W / 2, y, t, c, 13); y += 24; }
  if (G.boss && (G.phase === 'boss' || G.phase === 'win') && !G.boss.dead) {
    const b = G.boss, w = Math.min(W - 40, 460), x = (W - w) / 2, yy = by + 34;
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; rr(x - 3, yy - 3, w + 6, 20, 6); ctx.fill(); ctx.fillStyle = '#ef4444'; rr(x, yy, w * b.hp / b.max, 14, 5); ctx.fill();
    outlineText(b.name + '  ' + Math.ceil(b.hp), W / 2, yy + 7, 13, '#fff', 'rgba(0,0,0,0.7)', 3);
  }
  if (G.banner) { const k = G.banner.t; ctx.globalAlpha = Math.min(1, k * 2); outlineText(G.banner.s, W / 2, H * 0.4, Math.min(64, W * 0.13) * (k > 1.6 ? 1 + (k - 1.6) * 2 : 1), G.banner.c, 'rgba(0,0,0,0.6)', 8); ctx.globalAlpha = 1; }
  if (G.tutT > 0) {
    ctx.globalAlpha = Math.min(1, G.tutT); const yy = H * 0.9; const hx = W / 2 + Math.sin(G.t * 3) * 70;
    outlineText('← 左右拖曳，選對的門 →', W / 2, yy - 52, 20, '#fff', 'rgba(0,40,90,0.7)', 5);
    outlineText('兵力要比敵軍多才能贏', W / 2, yy - 26, 15, '#ffe27a', 'rgba(0,40,90,0.7)', 4);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(hx, yy, 14, 0, 7); ctx.fill(); ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1;
  }
}

// ===== 存檔、畫面、操作、機器人 =====
const SAVE_KEY = 'proto-e-save-v2';
function freshSave() { return { v: 2, gold: 0, unlocked: 1, sel: 1, stars: Array(10).fill(0), up: { troops: 0, gate: 0, power: 0, armor: 0, gold: 0 }, gear: { weapon: null, drum: null, banner: null, armor: null }, heroes: { guard: true }, hero: 'guard', tut: false, mute: false, plays: 0, wins: 0 }; }
function loadSave() {
  let s = null; try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
  const f = freshSave(); if (!s || s.v !== 2) return f;
  const o = Object.assign(f, s); o.up = Object.assign(freshSave().up, s.up || {}); o.gear = Object.assign(freshSave().gear, s.gear || {}); o.heroes = Object.assign({ guard: true }, s.heroes || {});
  if (!Array.isArray(o.stars) || o.stars.length !== 10) o.stars = Array(10).fill(0);
  o.unlocked = clamp(o.unlocked | 0, 1, 11); o.sel = clamp(o.sel | 0, 1, Math.min(10, o.unlocked)); if (!o.heroes[o.hero]) o.hero = 'guard';
  return o;
}
function saveNow() { if (SIMMODE) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* 無痕模式 */ } }

function show(id) { for (const el of document.querySelectorAll('.screen')) el.classList.toggle('on', el.id === id); $('hud').classList.toggle('on', id === null); }
function goldTxt() { return SAVE.gold.toLocaleString(); }

const CASTLE_SVG = '<svg viewBox="0 0 40 40" width="34" height="34"><rect x="6" y="16" width="28" height="20" fill="#d6c4a6"/><rect x="3" y="8" width="9" height="28" fill="#cdb795"/><rect x="28" y="8" width="9" height="28" fill="#cdb795"/><path d="M2 9 L7.5 0 L13 9Z M27 9 L32.5 0 L38 9Z" fill="#e5484d"/><path d="M16 36 V28 a4 4 0 0 1 8 0 V36Z" fill="#5b3a1a"/></svg>';
const LOCK_SVG = '<svg viewBox="0 0 20 20" width="18" height="18"><rect x="4" y="9" width="12" height="9" rx="2" fill="#94a3b8"/><path d="M6.5 9 V6.5 a3.5 3.5 0 0 1 7 0 V9" stroke="#94a3b8" stroke-width="2.2" fill="none"/></svg>';
// ---- 地圖（選關）----
function showMap() {
  G = null; PAUSED = false; show('map'); $('pauseBtn').style.display = 'none';
  $('mapGold').textContent = goldTxt();
  const box = $('path'); box.innerHTML = '';
  const nodes = [];
  for (let i = 1; i <= 10; i++) {
    const lv = LEVELS[i - 1]; const lock = i > SAVE.unlocked; const n = document.createElement('div');
    n.className = 'node' + (lock ? ' lock' : '') + (i === SAVE.sel ? ' sel' : '') + (lv.end === 'boss' ? ' boss' : '') + (SAVE.stars[i - 1] ? ' done' : '');
    const xs = [50, 72, 78, 58, 32, 22, 38, 64, 76, 52]; n.style.left = xs[i - 1] + '%'; n.style.bottom = ((i - 1) * 86 + 40) + 'px';
    const ic = document.createElement('div'); ic.className = 'nic';
    if (lv.end === 'boss') ic.appendChild(portraitEl(lv.boss, 30)); else ic.innerHTML = CASTLE_SVG;
    n.appendChild(ic);
    const num = document.createElement('div'); num.className = 'num'; if (lock) num.innerHTML = LOCK_SVG; else num.textContent = i; n.appendChild(num);
    const st = document.createElement('div'); st.className = 'stars'; st.textContent = lock ? '' : '★'.repeat(SAVE.stars[i - 1]) + '☆'.repeat(3 - SAVE.stars[i - 1]); n.appendChild(st);
    const nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = lv.n; n.appendChild(nm);
    if (!lock) n.onclick = () => { SAVE.sel = i; saveNow(); sfx('click'); showMap(); };
    box.appendChild(n); nodes.push([xs[i - 1], (i - 1) * 86 + 40]);
  }
  // 路線
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'route'); svg.setAttribute('viewBox', `0 0 100 ${10 * 86 + 60}`); svg.setAttribute('preserveAspectRatio', 'none');
  const Ht = 10 * 86 + 60; let d = '';
  nodes.forEach(([x, b], i) => { const y = Ht - b - 20; d += (i ? ' L ' : 'M ') + x + ' ' + y; });
  const pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', d); svg.appendChild(pth); box.prepend(svg);
  box.style.height = Ht + 'px';
  const sc = $('pathScroll'); setTimeout(() => { sc.scrollTop = Ht - ((SAVE.sel - 1) * 86 + 40) - sc.clientHeight * 0.6; }, 0);
  const lv = LEVELS[SAVE.sel - 1];
  $('goBtn').innerHTML = `出征！<small>第 ${SAVE.sel} 關・${lv.n}${lv.end === 'boss' ? '・魔王 ' + lv.bn : '・攻城'}</small>`;
  const st = calcStats(); $('mapStats').textContent = `開局 ${st.startN} 兵・戰力 ×${st.pm.toFixed(2)}・加法門 +${Math.round(st.gateB * 100)}%・存活 ${Math.round(st.armor * 100)}%・${HEROES[SAVE.hero].n}`;
  const can = UPS.some((u) => SAVE.up[u.id] < UP_MAX && SAVE.gold >= upCost(u, SAVE.up[u.id])); $('btnUp').classList.toggle('dot', can);
}

// ---- 升級 ----
function showUpgrades() {
  sfx('click'); const p = $('sheetBody'); $('sheetTitle').textContent = '升級（金幣）'; p.innerHTML = '';
  const g = document.createElement('div'); g.className = 'goldline'; g.innerHTML = `擁有金幣 <b>${goldTxt()}</b>`; p.appendChild(g);
  for (const u of UPS) {
    const l = SAVE.up[u.id], c = upCost(u, l), max = l >= UP_MAX;
    const row = document.createElement('div'); row.className = 'uprow';
    row.appendChild(iconEl(u.ic, 44));
    const t = document.createElement('div'); t.className = 'uptxt'; t.innerHTML = `<b>${u.n}</b> <span class="lv">Lv.${l}</span><div>${u.d(l)}</div><small>${u.nx}</small>`; row.appendChild(t);
    const b = document.createElement('button'); b.className = 'buy'; b.innerHTML = max ? '滿級' : `<span class="coin"></span>${c}`;
    b.disabled = max || SAVE.gold < c;
    b.onclick = () => { if (SAVE.gold < c || max) return; SAVE.gold -= c; SAVE.up[u.id]++; saveNow(); sfx('coin'); showUpgrades(); row.classList.add('flash'); };
    row.appendChild(b); p.appendChild(row);
  }
  $('sheet').classList.add('on');
}
// ---- 裝備 ----
function itemCard(it, big) {
  const d = document.createElement('div'); d.className = 'item' + (big ? ' big' : ''); d.style.setProperty('--rc', RAR[it.r].c);
  const ic = document.createElement('div'); ic.className = 'iic'; ic.appendChild(iconEl(SLOTS[it.s].ic, big ? 76 : 46)); const fr = iconEl(RAR[it.r].f, big ? 76 : 46, 'frame'); ic.appendChild(fr); d.appendChild(ic);
  const t = document.createElement('div'); t.className = 'itxt'; t.innerHTML = `<b style="color:${RAR[it.r].c}">${itemName(it)}</b><div>${SLOTS[it.s].n}・${SLOTS[it.s].stat(itemVal(it))}</div><small>物品等級 ${it.l}</small>`; d.appendChild(t);
  return d;
}
function showGear() {
  sfx('click'); const p = $('sheetBody'); $('sheetTitle').textContent = '裝備'; p.innerHTML = '';
  const tip = document.createElement('div'); tip.className = 'tip'; tip.textContent = '通關魔王、城堡，或在門上選到「寶箱」可獲得裝備。更好的會自動穿上，較差的自動換成金幣。'; p.appendChild(tip);
  for (const s of SLOT_KEYS) {
    const it = SAVE.gear[s];
    if (it) p.appendChild(itemCard(it));
    else { const d = document.createElement('div'); d.className = 'item empty'; const ic = document.createElement('div'); ic.className = 'iic'; ic.appendChild(iconEl(SLOTS[s].ic, 46)); d.appendChild(ic); const t = document.createElement('div'); t.className = 'itxt'; t.innerHTML = `<b>${SLOTS[s].n}</b><div>尚未取得</div>`; d.appendChild(t); p.appendChild(d); }
  }
  $('sheet').classList.add('on');
}
function showHeroes() {
  sfx('click'); const p = $('sheetBody'); $('sheetTitle').textContent = '隊長'; p.innerHTML = '';
  for (const k in HEROES) {
    const h = HEROES[k], own = SAVE.heroes[k]; const d = document.createElement('div'); d.className = 'hero' + (SAVE.hero === k ? ' sel' : '') + (own ? '' : ' lock');
    d.appendChild(portraitEl(h.spr, 52));
    const t = document.createElement('div'); t.className = 'itxt'; t.innerHTML = `<b>${h.n}</b><div>${h.d}</div><small>${own ? (SAVE.hero === k ? '出戰中' : '點擊出戰') : '首次通關第 ' + h.from + ' 關魔王寶箱獲得'}</small>`; d.appendChild(t);
    if (own) d.onclick = () => { SAVE.hero = k; saveNow(); sfx('click'); showHeroes(); };
    p.appendChild(d);
  }
  $('sheet').classList.add('on');
}
function closeSheet() { $('sheet').classList.remove('on'); if (!G) showMap(); }

// ---- 開始 / 結算 ----
function beginLevel(L) {
  audioOn(); startLevel(L); show(null); $('pauseBtn').style.display = 'block'; PAUSED = false;
  SAVE.plays++; if (L === 1 && !SAVE.tut) G.tutT = 5;
  fxBanner('第 ' + L + ' 關', '#ffffff');
}
function betterThan(a, b) { return !b || itemVal(a) > itemVal(b); }
function finishLevel(win) {
  const L = G.L; const res = { win, L, N: G.N, maxN: G.maxN, kills: G.kills, gold: G.gold, road: G.gold, chests: G.chests, items: [], stars: 0, first: false, hero: null };
  if (win) {
    SAVE.wins++;
    res.bonus = Math.round((12 + 5 * L + Math.floor(Math.min(G.N, 300) * 0.05)) * ST.goldM); res.gold += res.bonus;
    res.stars = G.N >= G.lv.Eend * 0.35 ? 3 : G.N >= G.lv.Eend * 0.12 ? 2 : 1;
    res.first = SAVE.unlocked === L; if (res.first) { SAVE.unlocked = Math.min(11, L + 1); SAVE.sel = Math.min(10, L + 1); }
    SAVE.stars[L - 1] = Math.max(SAVE.stars[L - 1], res.stars);
    const boss = LEVELS[L - 1].end === 'boss';
    const it = rollItem(Math.random, L, boss ? CHEST_W.boss : CHEST_W.win); if (boss && res.first) it.r = Math.max(2, it.r);
    res.items.push(Object.assign(it, { src: boss ? '魔王寶箱' : '城堡寶箱' }));
    for (const k in HEROES) if (HEROES[k].from === L && !SAVE.heroes[k]) { SAVE.heroes[k] = true; res.hero = k; }
  } else res.gold += 4 * L;
  for (let i = 0; i < G.chests; i++) res.items.push(Object.assign(rollItem(Math.random, L, CHEST_W.road), { src: '路上寶箱' }));
  for (const it of res.items) {
    const cur = SAVE.gear[it.s];
    if (betterThan(it, cur)) { it.equip = true; it.old = cur; SAVE.gear[it.s] = { s: it.s, r: it.r, l: it.l }; }
    else { it.sell = Math.round(12 * (it.r + 1) * (1 + it.l * 0.25)); res.gold += it.sell; }
  }
  SAVE.gold += res.gold; saveNow();
  G.res = res;
  if (!SIMMODE) showResult(res);
  return res;
}
function showResult(res) {
  show('result'); $('pauseBtn').style.display = 'none';
  const c = $('resCard'); c.className = 'card ' + (res.win ? 'win' : 'lose');
  let h = `<div class="rtitle">${res.win ? '勝利！' : '全軍覆沒'}</div>`;
  if (res.win) h += `<div class="rstars">${'<i class="on">★</i>'.repeat(res.stars)}${'<i>★</i>'.repeat(3 - res.stars)}</div>`;
  h += `<div class="rstats"><div><b>${res.N}</b>剩餘兵力</div><div><b>${res.maxN}</b>最高兵力</div><div><b>${res.kills}</b>擊殺</div></div>`;
  h += `<div class="rgold"><span class="coin"></span> +${res.gold} 金幣 <small>（路上 ${res.road}${res.win ? '・通關 ' + res.bonus : '・慰問 ' + 4 * res.L}${res.items.some((i) => i.sell) ? '・裝備換金' : ''}）</small></div>`;
  if (!res.win) h += `<div class="tip">提示：這關是靠選擇決定的。看清楚每組門的數字和前方敵軍人數，再回地圖用金幣升級「起始兵力」「對撞戰力」。</div>`;
  h += `<div id="chestZone"></div><div class="rbtns" id="resBtns"></div>`;
  c.innerHTML = h;
  const btns = $('resBtns');
  const mk = (t, cls, fn) => { const b = document.createElement('button'); b.className = cls; b.textContent = t; b.onclick = () => { sfx('click'); fn(); }; btns.appendChild(b); return b; };
  const after = () => {
    btns.innerHTML = '';
    if (res.win && res.L < 10) mk('下一關 ▶', 'primary', () => beginLevel(res.L + 1));
    mk(res.win ? '再玩一次' : '再試一次', res.win ? '' : 'primary', () => beginLevel(res.L));
    mk('地圖', '', () => showMap());
  };
  if (res.items.length || res.hero) chestSequence(res, after); else after();
}
function chestSequence(res, done) {
  const z = $('chestZone'); const list = res.items.slice(); let i = 0;
  const step = () => {
    if (i >= list.length) { if (res.hero) heroReveal(res.hero, done); else done(); return; }
    const it = list[i++];
    z.innerHTML = ''; const box = document.createElement('div'); box.className = 'chestBox';
    const lab = document.createElement('div'); lab.className = 'clab'; lab.textContent = it.src + (list.length > 1 ? `（${i}/${list.length}）` : ''); box.appendChild(lab);
    const ch = iconEl('icon_mall', 96, 'chest'); box.appendChild(ch);
    const b = document.createElement('button'); b.className = 'primary'; b.textContent = '點擊開啟'; box.appendChild(b); z.appendChild(box);
    $('resBtns').innerHTML = '';
    const open = () => {
      b.remove(); ch.classList.add('shake'); sfx('click');
      setTimeout(() => {
        sfx(it.r >= 3 ? 'win' : 'chest'); box.innerHTML = ''; box.style.setProperty('--rc', RAR[it.r].c);
        const rays = document.createElement('div'); rays.className = 'rays'; box.appendChild(rays);
        const card = itemCard(it, true); card.classList.add('reveal'); box.appendChild(card);
        const note = document.createElement('div'); note.className = 'cnote';
        note.innerHTML = it.equip ? (it.old ? `已裝備！取代 ${itemName(it.old)}` : '已裝備！') : `比目前的差，換成 <span class="coin"></span>${it.sell} 金幣`;
        box.appendChild(note);
        const nb = document.createElement('button'); nb.className = 'primary'; nb.textContent = i < list.length || res.hero ? '下一個' : '好！'; nb.onclick = () => { sfx('click'); step(); };
        $('resBtns').innerHTML = ''; $('resBtns').appendChild(nb);
      }, 800);
    };
    b.onclick = open;
  };
  step();
}
function heroReveal(k, done) {
  const z = $('chestZone'); z.innerHTML = ''; const box = document.createElement('div'); box.className = 'chestBox'; box.style.setProperty('--rc', '#fbbf24');
  const rays = document.createElement('div'); rays.className = 'rays'; box.appendChild(rays);
  const d = document.createElement('div'); d.className = 'hero sel reveal'; d.appendChild(portraitEl(HEROES[k].spr, 60));
  const t = document.createElement('div'); t.className = 'itxt'; t.innerHTML = `<b style="color:#fbbf24">新隊長：${HEROES[k].n}</b><div>${HEROES[k].d}</div><small>到「隊長」選擇出戰</small>`; d.appendChild(t); box.appendChild(d); z.appendChild(box);
  sfx('win'); $('resBtns').innerHTML = ''; done();
}

// ---- 暫停 ----
function pauseGame(on) {
  if (!G || G.phase === 'win' || G.phase === 'lose') return;
  PAUSED = on; $('pause').classList.toggle('on', on); $('muteBtn').textContent = '音效：' + (MUTE ? '關' : '開');
}

// ---- 操作 ----
const KEYS = {};
let DRAG = null;
function setupInput() {
  cv.addEventListener('pointerdown', (e) => { audioOn(); if (!G) return; DRAG = { x: e.clientX, tx: G.tx, id: e.pointerId }; try { cv.setPointerCapture(e.pointerId); } catch (er) { /* 無 */ } if (G.tutT > 0) { G.tutT = Math.min(G.tutT, 0.6); SAVE.tut = true; saveNow(); } });
  cv.addEventListener('pointermove', (e) => { if (!DRAG || !G || PAUSED) return; G.tx = DRAG.tx + (e.clientX - DRAG.x) / PJ.s0 * 1.25; });
  const end = () => { DRAG = null; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase(); KEYS[k] = true; audioOn();
    if ((k === 'escape' || k === 'p') && G) pauseGame(!PAUSED);
    if (['arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (G && G.tutT > 0 && (k === 'a' || k === 'd' || k === 'arrowleft' || k === 'arrowright')) { G.tutT = Math.min(G.tutT, 0.6); SAVE.tut = true; saveNow(); }
  });
  window.addEventListener('keyup', (e) => { KEYS[e.key.toLowerCase()] = false; });
  window.addEventListener('blur', () => { for (const k in KEYS) KEYS[k] = false; if (G && G.phase !== 'win' && G.phase !== 'lose' && !BOT) pauseGame(true); });
}
function keyInput(dt) {
  if (!G || BOT) return;
  const l = KEYS.a || KEYS.arrowleft, r = KEYS.d || KEYS.arrowright;
  if (l) G.tx -= 760 * dt; if (r) G.tx += 760 * dt;
  if (l || r) G.tx = clamp(G.tx, -RW + 16, RW - 16);
}

// ---- 機器人（平衡測試用）----
function botChoose(e) {
  if (BOTMODE === 'rand') return Math.random() < 0.5 ? -1 : 1;
  const val = (side) => {
    const g = side < 0 ? e.L : e.R; let r = gateRes(g, G.N, G.unit, ST.gateB);
    if (e.t === 'fork') { const sq = G.ev.find((q) => q.t === 'squad' && q.lane === side && q.p > e.p && q.p < e.p + e.len + 50); if (sq) r = { n: Math.max(0, r.n - sq.n / (UNITS[r.u].s * ST.pm)), u: r.u }; }
    let w = worthOf(r.n, r.u); if (g.bonus) w *= 1.04; return w;
  };
  const a = val(-1), b = val(1); let pick = a >= b ? -1 : 1;
  // 技術不好的玩家只會在「差不多的選擇」上出錯
  const ratio = Math.max(a, b) / Math.max(1, Math.min(a, b));
  if (BOTSKILL < 1 && ratio < 2.2 && Math.random() > BOTSKILL) pick = -pick;
  return pick;
}
function botControl(dt) {
  G.botT = (G.botT || 0) - dt; if (G.botT > 0) return; G.botT = 0.05;
  if (G.phase !== 'run') { G.tx = G.lock ? G.lock.side * 150 : 0; return; }
  const cr = Math.min(crowdR(), RW * 0.8), S = G.S;
  let gate = null; for (const e of G.ev) if (e.alive && (e.t === 'gates' || e.t === 'fork') && e.p > S) { if (!gate || e.p < gate.p) gate = e; }
  let side = 0;
  if (gate && gate.p - S < 1500) { if (gate.botPick === undefined) gate.botPick = botChoose(gate); side = gate.botPick; }
  if (G.lock) { G.tx = G.lock.side * 150; return; }
  let best = G.cx, bc = 1e9;
  for (let x = -RW + 20; x <= RW - 20; x += 15) {
    let c = Math.abs(x - G.cx) * 0.02;
    if (side) { if (x * side <= 8) c += 600; else c += Math.max(0, cr * 0.5 - Math.abs(x)) * 0.5; }
    for (const e of G.ev) {
      if (!e.alive) continue; const d = e.p - S; if (d < -cr || d > 800) continue;
      const w = 1 + (800 - d) / 200;
      if (e.t === 'spikes') { const lo = Math.max(x - cr, -RW), hi = Math.min(x + cr, RW); const ov = Math.max(0, Math.min(hi, e.x1) - Math.max(lo, e.x0)); c += ov * w * 2.5; }
      else if (e.t === 'saw') { const ta = Math.max(0, d) / SPEED; const sc = e.amp * Math.sin((G.t + ta) * e.spd + e.ph); const ov = Math.max(0, Math.min(x + cr, sc + e.w / 2 + 30) - Math.max(x - cr, sc - e.w / 2 - 30)); c += ov * w * 2.2; }
    }
    if (c < bc) { bc = c; best = x; }
  }
  G.tx = best;
}

// ===== 主迴圈與啟動 =====
let LAST = 0, ERRS = [];
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (ts - (LAST || ts)) / 1000)); LAST = ts;
  if (!G) return;
  if (!PAUSED) {
    keyInput(dt);
    if (G.tutT > 0) G.tutT -= dt * (G.t > 6 ? 1 : 0.5);
    const steps = BOT && window.__fast ? window.__fast : 1;
    for (let i = 0; i < steps && G; i++) update(dt);
  }
  if (G) render();
}
function boot() {
  cv = $('cv'); ctx = cv.getContext('2d');
  SAVE = loadSave(); MUTE = !!SAVE.mute;
  resize(); window.addEventListener('resize', resize);
  buildRoadTex(); setupInput();
  $('goBtn').onclick = () => { sfx('click'); beginLevel(SAVE.sel); };
  $('btnUp').onclick = showUpgrades; $('btnGear').onclick = showGear; $('btnHero').onclick = showHeroes;
  $('sheetClose').onclick = closeSheet; $('sheet').onclick = (e) => { if (e.target.id === 'sheet') closeSheet(); };
  $('pauseBtn').onclick = () => pauseGame(true);
  $('resumeBtn').onclick = () => pauseGame(false);
  $('restartBtn').onclick = () => { const L = G.L; pauseGame(false); beginLevel(L); };
  $('quitBtn').onclick = () => { pauseGame(false); PAUSED = false; $('pause').classList.remove('on'); showMap(); };
  $('muteBtn').onclick = () => { MUTE = !MUTE; SAVE.mute = MUTE; saveNow(); $('muteBtn').textContent = '音效：' + (MUTE ? '關' : '開'); };
  loadArt(() => { $('loading').classList.remove('on'); showMap(); });
  requestAnimationFrame(frame);
}
// 測試用介面
window.__proto = {
  start: (L) => beginLevel(L),
  bot: (on, skill, mode) => { BOT = !!on; BOTSKILL = skill == null ? 1 : skill; BOTMODE = mode || 'good'; },
  fast: (n) => { window.__fast = n; },
  state: () => G && { L: G.L, phase: G.phase, N: G.N, S: Math.round(G.S), len: G.lv.len, gold: G.gold, chests: G.chests, unit: G.unit, boss: G.boss && Math.round(G.boss.hp), castle: G.castle && Math.round(G.castle.hp), lock: G.lock && G.lock.side, t: +G.t.toFixed(1) },
  save: () => JSON.parse(JSON.stringify(SAVE)),
  setSave: (o) => { SAVE = Object.assign(freshSave(), o); saveNow(); if (!G) showMap(); },
  reset: () => { SAVE = freshSave(); saveNow(); showMap(); },
  map: () => showMap(),
  level: (L, v) => genLevel(L, v),
  // 不畫圖快速模擬一關（套用獎勵到存檔）
  sim: (L, skill, mode, variant) => {
    const pB = BOT, pS = BOTSKILL, pM = BOTMODE; SIMMODE = true; BOT = true; BOTSKILL = skill == null ? 1 : skill; BOTMODE = mode || 'good';
    try { startLevel(L, variant); let n = 0; while (!G.done && n < 60 * 600) { update(1 / 60); n++; } const r = G.res || { win: false, timeout: true }; r.t = +G.t.toFixed(1); r.bossHp = G.boss ? Math.round(G.boss.hp) : null; r.castleHp = G.castle ? Math.round(G.castle.hp) : null; r.Eend = Math.round(G.lv.Eend); r.maxN = G.maxN; r.pre = G.preEnd; r.hp0 = Math.round(G.lv.end.hp); r.drain = Math.round(G.lv.end.drain); r.loss = G.loss; r.S = Math.round(G.S / G.lv.len * 100); return r; }
    finally { SIMMODE = false; BOT = pB; BOTSKILL = pS; BOTMODE = pM; G = null; }
  },
  buy: () => { let any = true; while (any) { any = false; const order = UPS.slice().sort((a, b) => upCost(a, SAVE.up[a.id]) - upCost(b, SAVE.up[b.id])); for (const u of order) { const c = upCost(u, SAVE.up[u.id]); if (SAVE.up[u.id] < UP_MAX && SAVE.gold >= c) { SAVE.gold -= c; SAVE.up[u.id]++; any = true; break; } } } return SAVE.up; },
  setCT: (a) => { a.forEach((v, i) => { CT[i] = v; }); return CT.slice(); },
  G: () => G,
};
window.addEventListener('error', (e) => { ERRS.push(String(e.message)); });
boot();

})();
