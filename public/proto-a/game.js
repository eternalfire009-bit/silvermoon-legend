// ================= 亡者軍團（原型 A）=================
// 單檔 Canvas 2D。存檔 key：proto-a-save-v1（與銀月傳說主遊戲、銀月軍團分開）
(() => {
'use strict';
const ATLAS = {"hero":{"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"rock_volcanic":[0,726,64,64],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024},"town":{"tree_charred":[1408,222,96,128],"prop_flag_red":[1832,1371,64,72],"prop_fence_post":[1700,1371,64,72],"gate_chaos":[98,394,96,128]}};
const ART_BASE = '../assets/art-preview/';
const Q = new URLSearchParams(location.search);
const DEBUG = Q.get('debug') === '1', AUTO = Q.get('auto') === '1';
let SPEED = +(Q.get('speed') || 1) || 1;
const SAVE_KEY = 'proto-a-save-v1';
let seed = ((+Q.get('seed')) || (Date.now() ^ (Math.random() * 1e9))) >>> 0;
function rand() { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rr = (a, b) => a + (b - a) * rand();
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot, PI2 = Math.PI * 2;
const $ = id => document.getElementById(id);
const mmss = t => { t = Math.max(0, Math.floor(t)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
const hash2 = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };

// ================= 美術載入（失敗時改用簡單圖形）=================
const IMG = {}, IMG_OK = {};
const ART_FILES = { hero: 'b5-heroes.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp' };
const ART_VER = { tile2: 21, town: 21 };
const artUrl = (n, f) => new URL(ART_BASE + f + '?v=' + (ART_VER[n] || 24), document.baseURI).href;
function loadArt(done) {
  const names = Object.keys(ART_FILES); let pend = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; buildGround(); buildFx(); done(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    const fin = () => { pend--; const el = $('loadBar'); if (el) el.style.width = ((names.length - pend) / names.length * 100) + '%'; if (pend === 0) finish(); };
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; fin(); }; im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = artUrl(n, ART_FILES[n]);
  }
  const t = new Image(); IMG.town = t; t.onload = () => { IMG_OK.town = true; }; t.onerror = () => { IMG_OK.town = false; }; t.src = artUrl('town', 'pv-town.webp'); // 場景道具：背景載入，缺了也能玩
  setTimeout(() => { if (pend > 0) { pend = 0; finish(); } }, 15000);
}
const SPR = { hero: { src: 'hero', key: 'mage' } };
for (const k in ATLAS.mon) SPR['m' + k] = { src: 'mon', key: k };
function srcOf(sp) { const sm = ATLAS[sp.src][sp.key]; if (!sm) return [null, null]; const n = sp.src === 'mon' ? 'm' + (sm.g + 1) : sp.src; return IMG_OK[n] ? [IMG[n], sm] : [null, sm]; }
// 每種角色依顯示大小預先縮成小畫布（走路 8 格＋攻擊 6 格，右向與鏡像）；亡者版本另外上紫色幽魂色調
const SCACHE = new Map(), AACT = { walk: [16, 8], attack: [48, 6] };
function sprCache(name, px, ghost) {
  const q = Math.max(16, Math.round(px / 8) * 8), ck = name + '|' + q + (ghost ? 'g' : '');
  const c0 = SCACHE.get(ck); if (c0) return c0;
  const sp = SPR[name]; if (!sp) return null; const [im, sm] = srcOf(sp); if (!im) return null;
  const k = q / ((sm.hS || 170) * sm.s), fw = Math.ceil(sm.cw * k), fh = Math.ceil(sm.ch * k);
  const cv = document.createElement('canvas'); cv.width = fw * 14; cv.height = fh * 2;
  const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; let col = 0;
  for (const act of ['walk', 'attack']) {
    const [st, n] = AACT[act];
    for (let f = 0; f < n; f++) {
      const i = (sm.d3 ? st * 3 / 4 : st) + n + f, sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
      g.drawImage(im, sx, sy, sm.cw, sm.ch, col * fw, 0, fw, fh);
      g.save(); g.translate(col * fw + fw, fh); g.scale(-1, 1); g.drawImage(im, sx, sy, sm.cw, sm.ch, 0, 0, fw, fh); g.restore(); col++;
    }
  }
  if (ghost) { // 幽魂：先提亮，再上紫色並帶一點青光，像被亡靈之火包住（保留原本的細節輪廓）
    const t = document.createElement('canvas'); t.width = cv.width; t.height = cv.height; t.getContext('2d').drawImage(cv, 0, 0);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.35; g.drawImage(t, 0, 0); g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(140,85,255,0.55)'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = 'rgba(110,255,235,0.14)'; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over';
  }
  const c = { cv, fw, fh, ax: sm.ax * k, ay: sm.ay * k, q }; SCACHE.set(ck, c); return c;
}
// 畫角色：左下錨點在腳底。rise>0..1 時從地面往上浮現（用裁切），flash 為受擊白閃
function drawSpr(ctx, name, x, y, h, act, f, left, flash, zpx, ghost, alpha, rise) {
  const c = sprCache(name, h * zpx, ghost); if (!c) return false;
  const s = h / c.q, col = act === 1 ? 8 + f : f, sy = left ? c.fh : 0, ax = left ? c.fw - c.ax : c.ax;
  let dy = y - c.ay * s; const dx = x - ax * s, dw = c.fw * s, dh = c.fh * s;
  if (rise !== undefined && rise < 1) { ctx.save(); ctx.beginPath(); ctx.rect(x - h, y - h * 2.2, h * 2, h * 2.2); ctx.clip(); dy += (1 - rise) * h * 0.95; }
  if (alpha !== undefined && alpha < 1) ctx.globalAlpha = alpha;
  ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh);
  if (flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, flash * 7) * (alpha === undefined ? 1 : alpha); ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh); ctx.globalCompositeOperation = 'source-over'; }
  ctx.globalAlpha = 1; if (rise !== undefined && rise < 1) ctx.restore();
  return true;
}
function drawUI(ctx, key, x, y, w, h) { const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false; ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h / 2, w, h); return true; }
function drawTown(ctx, key, x, y, w) { const r = ATLAS.town[key]; if (!r || !IMG_OK.town) return false; const h = w * r[3] / r[2]; ctx.drawImage(IMG.town, r[0], r[1], r[2], r[3], x - w / 2, y - h * 0.94, w, h); return true; }

// ================= 地面：暗色戰場（泥土、碎石、苔蘚；沒有草地）=================
let GROUND = null, PLAZAS = [], SHADOW = null, GLOW = null, ORB = null, GHOSTGLOW = null, GPAT = null;
function tileSrc(set, key, v) { const T = set === 'tile2' ? ATLAS.tile2 : ATLAS.tile; const y = T[key]; if (y === undefined || !IMG_OK[set]) return null; return [IMG[set], (v || 0) * 128, y]; }
function tilePattern(g, src, rot) {
  const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(src[0], src[1], src[2], 128, 128, 0, 0, 128, 128);
  const p = g.createPattern(c, 'repeat'); if (rot && p.setTransform) p.setTransform(new DOMMatrix().rotate(rot)); return p;
}
function blobMask(S, n, soft, rnd) {
  const m = document.createElement('canvas'); m.width = m.height = S; const g = m.getContext('2d');
  for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = rnd() * S * 0.22, x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d, r = S * (0.18 + rnd() * 0.18);
    const gr = g.createRadialGradient(x, y, r * (1 - soft), x, y, r); gr.addColorStop(0, 'rgba(0,0,0,0.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S); }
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
  let s = 987654; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const W = 1024, cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('2d');
  const base = tileSrc('tile', '20');
  if (!base) { g.fillStyle = '#231c22'; g.fillRect(0, 0, W, W); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${10 + rnd() * 30},${8 + rnd() * 20},${14 + rnd() * 26},0.5)`; g.beginPath(); g.arc(rnd() * W, rnd() * W, 10 + rnd() * 40, 0, 7); g.fill(); } GROUND = cv; return; }
  g.fillStyle = tilePattern(g, base, 0); g.fillRect(0, 0, W, W);
  const mix = [['tile', '15', 0.75], ['tile', '17', 0.85], ['tile2', '12', 0.6], ['tile2', '19', 0.7], ['tile2', '23', 0.55], ['tile', '18', 0.45], ['tile', '20', 1]];
  for (let i = 0; i < 26; i++) { const m = mix[i % mix.length]; const src = tileSrc(m[0], m[1], Math.floor(rnd() * 4)) || base; stamp(g, W, src, 200 + Math.floor(rnd() * 220), rnd() * W, rnd() * W, 5, 0.9, m[2], rnd); }
  for (let i = 0; i < 22; i++) { const x = rnd() * W, y = rnd() * W, r = 90 + rnd() * 220, dark = rnd() < 0.65;
    for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, dark ? 'rgba(8,6,12,0.38)' : 'rgba(170,140,255,0.06)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  g.fillStyle = 'rgba(18,12,24,0.46)'; g.fillRect(0, 0, W, W); // 壓暗並偏紫，墓地的冷色調
  GROUND = cv; PLAZAS = [];
  for (const [set, key] of [['tile', '1'], ['tile', '4'], ['tile', '21'], ['tile', '22'], ['tile', '6']]) {
    const S = 380, c = document.createElement('canvas'); c.width = c.height = S; const cg = c.getContext('2d'); const src = tileSrc(set, key, PLAZAS.length % 4); if (!src) continue;
    cg.fillStyle = tilePattern(cg, src, (PLAZAS.length % 4) * 90); cg.fillRect(0, 0, S, S);
    cg.globalCompositeOperation = 'destination-out';
    for (let k = 0; k < 8; k++) { const x = rnd() * S, y = rnd() * S, r = 14 + rnd() * 36; const gr = cg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,0.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); cg.fillStyle = gr; cg.fillRect(x - r, y - r, 2 * r, 2 * r); }
    cg.globalCompositeOperation = 'destination-in'; cg.drawImage(blobMask(S, 6, 0.55, rnd), 0, 0);
    cg.globalCompositeOperation = 'source-atop'; cg.fillStyle = 'rgba(16,12,24,0.5)'; cg.fillRect(0, 0, S, S); PLAZAS.push(c);
  }
}
function radial(sz, stops) { const c = document.createElement('canvas'); c.width = c.height = sz; const g = c.getContext('2d'); const gr = g.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2); for (const [o, col] of stops) gr.addColorStop(o, col); g.fillStyle = gr; g.fillRect(0, 0, sz, sz); return c; }
function buildFx() {
  SHADOW = document.createElement('canvas'); SHADOW.width = 64; SHADOW.height = 32; const g = SHADOW.getContext('2d');
  g.translate(32, 16); g.scale(1, 0.5); const gr = g.createRadialGradient(0, 0, 2, 0, 0, 30); gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-32, -32, 64, 64);
  ORB = radial(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(210,170,255,0.95)'], [0.6, 'rgba(140,80,255,0.35)'], [1, 'rgba(100,40,220,0)']]);
  GLOW = radial(64, [[0, 'rgba(255,255,255,0.9)'], [0.35, 'rgba(255,190,120,0.45)'], [1, 'rgba(255,120,60,0)']]);
  GHOSTGLOW = radial(64, [[0, 'rgba(190,140,255,0.55)'], [0.5, 'rgba(120,70,235,0.25)'], [1, 'rgba(80,40,200,0)']]);
}

// ================= 資料 =================
// 敵人：hp、dmg 為基礎值，隨時間乘上 hpMul / dmgMul
const ET = {
  goblin: { n: '哥布林', spr: 'm49', h: 46, hp: 14, spd: 112, dmg: 5, xp: 1, rad: 14 },
  wolf: { n: '餓狼', spr: 'm8', h: 40, hp: 10, spd: 178, dmg: 4, xp: 1, rad: 13 },
  skel: { n: '骷髏兵', spr: 'm54', h: 50, hp: 22, spd: 104, dmg: 6, xp: 1, rad: 14 },
  spider: { n: '毒蛛', spr: 'm27', h: 38, hp: 12, spd: 192, dmg: 4, xp: 1, rad: 13 },
  slime: { n: '史萊姆', spr: 'm9', h: 46, hp: 48, spd: 70, dmg: 7, xp: 2, rad: 16 },
  ghoul: { n: '食屍鬼', spr: 'm31', h: 54, hp: 32, spd: 100, dmg: 8, xp: 2, rad: 15 },
  imp: { n: '冰靈', spr: 'm17', h: 54, hp: 40, spd: 158, dmg: 8, xp: 2, rad: 15 },
  knight: { n: '暗騎士', spr: 'm41', h: 64, hp: 95, spd: 92, dmg: 12, xp: 4, rad: 18 },
  garg: { n: '石像鬼', spr: 'm22', h: 60, hp: 75, spd: 128, dmg: 11, xp: 3, rad: 17 },
  yeti: { n: '雪怪', spr: 'm16', h: 68, hp: 170, spd: 80, dmg: 15, xp: 5, rad: 20 },
  demon: { n: '惡魔', spr: 'm61', h: 64, hp: 135, spd: 118, dmg: 14, xp: 5, rad: 18 },
  colossus: { n: '寒冰巨像', spr: 'm57', h: 175, hp: 5200, spd: 64, dmg: 26, xp: 60, rad: 46, boss: 1 },
  dragon: { n: '炎魔龍王', spr: 'm43', h: 215, hp: 22000, spd: 88, dmg: 30, xp: 200, rad: 54, boss: 2 },
};
const SPAWN = [['goblin', 0, 210, 10], ['wolf', 10, 270, 5], ['skel', 45, 330, 6], ['spider', 70, 300, 4], ['slime', 100, 320, 3], ['ghoul', 120, 420, 6], ['imp', 150, 420, 4], ['knight', 170, 420, 3], ['garg', 230, 420, 4], ['yeti', 270, 420, 3], ['demon', 300, 420, 4]];
const SURGES = [40, 100, 160, 220, 280, 340];
const FINAL_T = 390, WIN_BONUS = 60;
const hpMul = t => 1 + t / 100 + 2 * (t / 260) * (t / 260), dmgMul = t => 1.05 + t / 150 + (t / 290) * (t / 290);
const xpNeed = l => Math.round(12 + 12 * l + 1.4 * l * l);

// 局內升級（只在這一局有效）
const UPG = [
  { id: 'atk', n: '魂火增幅', ic: 'sk15', max: 8, d: l => `魂彈傷害 +22%（總計 +${l * 22}%）` },
  { id: 'aspd', n: '疾速咒術', ic: 'sk10', max: 6, d: l => `攻擊速度 +16%（總計 +${l * 16}%）` },
  { id: 'hp', n: '堅韌血脈', ic: 'sk24', max: 6, d: l => `最大生命 +25 並回復 25 點` },
  { id: 'move', n: '鬼步', ic: 'sk7', max: 5, d: l => `移動速度 +10%（總計 +${l * 10}%）` },
  { id: 'multi', n: '多重魂彈', ic: 'sk6', max: 3, d: l => `每次攻擊多射出 1 枚魂彈（共 ${l + 1} 枚）` },
  { id: 'dbl', n: '雙重施法', ic: 'sk21', max: 4, d: l => `${l * 20}% 機率立刻再攻擊一次` },
  { id: 'regen', n: '屍氣回復', ic: 'sk13', max: 5, d: l => `每秒回復 ${(l * 1.2).toFixed(1)} 點生命` },
  { id: 'raise', n: '召喚親和', ic: 'sk29', max: 6, d: l => `擊殺後復活為亡者的機率 +7%（總計 ${22 + l * 7}%）` },
  { id: 'cap', n: '亡者軍勢', ic: 'sk28', max: 6, d: l => `亡者數量上限 +18（共 ${30 + l * 18}）` },
  { id: 'ubuff', n: '亡者強化', ic: 'sk0', max: 6, d: l => `亡者攻擊與生命 +25%（總計 +${l * 25}%）` },
  { id: 'explode', n: '亡爆', ic: 'sk17', max: 4, d: l => `亡者死亡時爆炸，傷害周圍敵人（Lv ${l}）` },
  { id: 'uspd', n: '亡者疾行', ic: 'sk8', max: 4, d: l => `亡者移動 +18%、攻擊速度 +18%` },
  { id: 'pierce', n: '穿魂箭', ic: 'sk19', max: 3, d: l => `魂彈可穿透 ${l} 名敵人` },
  { id: 'splash', n: '爆裂魂彈', ic: 'sk33', max: 3, d: l => `魂彈命中時爆炸（範圍 ${45 + 18 * l}）` },
  { id: 'nova', n: '新星強化', ic: 'sk20', max: 4, d: l => `亡魂新星冷卻 -15%、範圍 +15%` },
  { id: 'bind', n: '魂縛', ic: 'sk27', max: 3, d: l => `每 10 隻亡者，你的攻擊 +6%（總計每 10 隻 +${l * 6}%）` },
  { id: 'steal', n: '噬魂', ic: 'sk40', max: 4, d: l => `每次擊殺回復 ${(l * 0.6).toFixed(1)} 點生命` },
];
const UPG_BY = {}; UPG.forEach(u => UPG_BY[u.id] = u);
// 永久升級（魂晶購買）
const META = [
  { id: 'hp', n: '體魄', ic: 'sk24', max: 5, cost: [40, 70, 110, 160, 230], d: l => `最大生命 +${l * 12}` },
  { id: 'atk', n: '咒力', ic: 'sk15', max: 5, cost: [40, 70, 110, 160, 230], d: l => `魂彈傷害 +${l * 8}%` },
  { id: 'raise', n: '亡者之契', ic: 'sk28', max: 5, cost: [50, 90, 140, 200, 280], d: l => `復活機率 +${l * 3}%，開局多帶 ${l} 隻亡者` },
  { id: 'rev', n: '不屈之魂', ic: 'sk13', max: 2, cost: [150, 350], d: l => l ? `死亡時復活一次（${l === 1 ? 40 : 70}% 生命）` : '死亡時復活一次' },
];

// ================= 存檔 =================
const defSave = () => ({ v: 1, gems: 0, up: { hp: 0, atk: 0, raise: 0, rev: 0 }, best: { time: 0, kills: 0, undead: 0, lv: 0 }, runs: 0, wins: 0 });
let SAVE = defSave();
function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && s.v === 1) { const d = defSave(); SAVE = Object.assign(d, s); SAVE.up = Object.assign(d.up, s.up || {}); SAVE.best = Object.assign(d.best, s.best || {}); } } catch (e) { SAVE = defSave(); }
}
function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { } }

// ================= 狀態 =================
let G = null, W = 800, H = 600, DPR = 1, Z = 1, COMPACT = false;
let SPAWN_R = 800;
const gE = { head: new Int32Array(4096), nxt: new Int32Array(1024) }, gU = { head: new Int32Array(4096), nxt: new Int32Array(1024) };
const GC = 96, GM = 63;
function gbuild(gr, list) {
  const n = list.length; if (gr.nxt.length < n) gr.nxt = new Int32Array(n * 2); gr.head.fill(-1);
  for (let i = 0; i < n; i++) { const e = list[i]; const k = ((Math.floor(e.x / GC) & GM) << 6) | (Math.floor(e.y / GC) & GM); gr.nxt[i] = gr.head[k]; gr.head[k] = i; }
}
function gnearest(gr, list, x, y, r) {
  let best = null, bd = r * r; const x0 = Math.floor((x - r) / GC), x1 = Math.floor((x + r) / GC), y0 = Math.floor((y - r) / GC), y1 = Math.floor((y + r) / GC);
  for (let cx = x0; cx <= x1; cx++) for (let cy = y0; cy <= y1; cy++) for (let i = gr.head[((cx & GM) << 6) | (cy & GM)]; i >= 0; i = gr.nxt[i]) {
    const e = list[i]; if (e.dead) continue; const dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function gforeach(gr, list, x, y, r, fn) {
  const x0 = Math.floor((x - r) / GC), x1 = Math.floor((x + r) / GC), y0 = Math.floor((y - r) / GC), y1 = Math.floor((y + r) / GC);
  for (let cx = x0; cx <= x1; cx++) for (let cy = y0; cy <= y1; cy++) for (let i = gr.head[((cx & GM) << 6) | (cy & GM)]; i >= 0; i = gr.nxt[i]) { const e = list[i]; if (!e.dead) fn(e); }
}
const KN = []; // 最近 k 個目標（重複使用，避免產生垃圾）
function nearestK(list, gr, x, y, r, k) {
  KN.length = 0; const KD = nearestK.KD || (nearestK.KD = []); const x0 = Math.floor((x - r) / GC), x1 = Math.floor((x + r) / GC), y0 = Math.floor((y - r) / GC), y1 = Math.floor((y + r) / GC), r2 = r * r;
  for (let cx = x0; cx <= x1; cx++) for (let cy = y0; cy <= y1; cy++) for (let i = gr.head[((cx & GM) << 6) | (cy & GM)]; i >= 0; i = gr.nxt[i]) {
    const e = list[i]; if (e.dead) continue; const dx = e.x - x, dy = e.y - y, d = dx * dx + dy * dy; if (d > r2) continue;
    let p = KN.length; if (p >= k && d >= KD[p - 1]) continue; if (p < k) { KN.push(e); KD[p] = d; } else p = k - 1;
    while (p > 0 && KD[p - 1] > d) { KN[p] = KN[p - 1]; KD[p] = KD[p - 1]; p--; } KN[p] = e; KD[p] = d;
  }
  return KN;
}

function newRun() {
  const m = SAVE.up;
  G = { mode: 'run', t: 0, frame: 0, E: [], U: [], corpses: [], bolts: [], eb: [], fx: [], texts: [], souls: [], tele: [], bosses: [],
    hero: { x: 0, y: 0, hp: 120, mhp: 120, left: false, anim: 0, castT: 0, inv: 0, flash: 0, mv: 0, rad: 16, h: 82, atkT: 0.3, dblT: 0 },
    god: Q.get('god') === '1', lv: 1, xp: 0, need: xpNeed(1), pend: 0, up: {}, kills: 0, maxU: 0, eid: 0, shake: 0, flash: 0, flashCol: '#c9a0ff', novaCd: 0, boost: 0, spawnT: 1.5,
    evDone: {}, log: [], surgeDone: {}, banner: null, paused: false, over: false, won: false, revived: false, overT: 0, cam: { x: 0, y: 0 }, timeScale: 1, bossKills: 0, cap0: 0, nTxt: 0 };
  for (const u of UPG) G.up[u.id] = 0;
  recalc(); G.hero.mhp = G.s.mhp; G.hero.hp = G.s.mhp;
  for (let i = 0; i < m.raise + 2; i++) { const a = i * 2.4; raiseRaw('skel', Math.cos(a) * 60, Math.sin(a) * 60, 1, 1, 0.3 + i * 0.12); }
  return G;
}
function recalc() {
  const u = G.up, m = SAVE.up, old = G.s ? G.s.ubuff : 1;
  const s = G.s = { atk: 10 * (1 + 0.22 * u.atk) * (1 + 0.08 * m.atk), interval: 0.52 / (1 + 0.16 * u.aspd), move: 235 * (1 + 0.1 * u.move), multi: u.multi, dbl: 0.2 * u.dbl, regen: 1.2 * u.regen,
    raise: 0.22 + 0.07 * u.raise + 0.03 * m.raise, cap: 30 + 18 * u.cap, ubuff: 1 + 0.25 * u.ubuff, expl: u.explode, pierce: u.pierce, splash: u.splash ? 45 + 18 * u.splash : 0, uspd: 1 + 0.18 * u.uspd,
    novaCd: 14 * Math.pow(0.85, u.nova), novaR: 300 * (1 + 0.15 * u.nova), bind: u.bind, steal: 0.6 * u.steal, mhp: 120 + 12 * m.hp + 25 * u.hp, range: 440 };
  if (G.U) for (const x of G.U) { const nm = x.bhp * s.ubuff; x.hp += nm - x.mhp; x.mhp = nm; }
  if (G.hero && G.hero.mhp !== s.mhp) { G.hero.hp += s.mhp - G.hero.mhp; G.hero.mhp = s.mhp; }
}
const atkNow = () => G.s.atk * (1 + 0.06 * G.s.bind * Math.floor(G.U.length / 10));

// ================= 特效／文字 =================
function fx(o) { if (G.fx.length < 420) G.fx.push(o); }
function puff(x, y, n, col, spd, life, sz) { for (let i = 0; i < n; i++) { const a = rand() * PI2, v = spd * (0.4 + rand() * 0.8); fx({ k: 'puff', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - spd * 0.3, t: 0, dur: life * (0.6 + rand() * 0.6), col, sz: sz * (0.6 + rand() * 0.8) }); } }
function text(x, y, s, col, sz, dur) { const g = G; if (g.texts.length > 70) g.texts.shift(); g.texts.push({ x: x + (rand() - 0.5) * 16, y, s, col, sz, t: 0, dur: dur || 0.7 }); }
function shake(a) { G.shake = Math.min(18, Math.max(G.shake, a)); }
function banner(s, sub, col) { G.banner = { s, sub, t: 0, dur: 3.2, col: col || '#e6c27a' }; }

// ================= 單位 =================
function spawnEnemy(type, x, y, elite) {
  const tp = ET[type], t = G.t, hm = hpMul(t), dm = dmgMul(t); const k = elite ? 1.45 : 1;
  const bossHp = tp.boss ? (tp.boss === 1 ? 1 : 1) : 1;
  const hp = tp.hp * (tp.boss ? 1 + t / 400 : hm) * (elite ? 14 : 1) * bossHp, dmg = tp.dmg * dm * (elite ? 1.5 : 1);
  const e = { id: G.eid++, type, spr: tp.spr, x, y, h: tp.h * k, rad: tp.rad * k, hp, mhp: hp, spd: tp.spd * (elite ? 0.9 : 1) * (0.92 + rand() * 0.16), dmg, hpm: tp.boss ? 1 + t / 400 : hm, dmg0: tp.dmg, xp: tp.xp * (elite ? 8 : 1),
    kx: 0, ky: 0, flash: 0, hurt: 0, atkT: rand() * 0.8, aa: 0, anim: rand() * 5, left: false, stun: 0, tu: null, elite: !!elite, boss: tp.boss || 0, name: tp.n, bt: 3, born: t, dead: false, kind: 0 };
  if (tp.boss) { e.cd = 1.1; G.bosses.push(e); e.bt = 2.5; } else e.cd = 0.95;
  e.cd = e.cd || 0.95; G.E.push(e); return e;
}
function pickType() {
  const t = G.t; let tot = 0; const W_ = pickType.W || (pickType.W = []);
  for (let i = 0; i < SPAWN.length; i++) { const [, a, b, w] = SPAWN[i]; let m = t < a ? 0 : t > b ? 0 : t > b - 70 ? (b - t) / 70 : 1; if (t < a + 25 && t >= a) m *= 0.4 + 0.6 * (t - a) / 25; W_[i] = w * m; tot += W_[i]; }
  let r = rand() * tot; for (let i = 0; i < SPAWN.length; i++) { r -= W_[i]; if (r <= 0) return SPAWN[i][0]; } return 'goblin';
}
function spawnAt(type, ang, rad, elite) { const H_ = G.hero; return spawnEnemy(type, H_.x + Math.cos(ang) * rad, H_.y + Math.sin(ang) * rad * 0.9, elite); }
function director(dt) {
  const g = G, t = g.t; g.spawnT -= dt;
  for (const st of SURGES) if (t >= st && !g.surgeDone[st]) { g.surgeDone[st] = 1; if (t < FINAL_T - 20) { const n = Math.min(70, 28 + Math.floor(t / 5)), ty = pickType(), ty2 = pickType(); for (let i = 0; i < n; i++) spawnAt(i % 3 ? ty : ty2, i / n * PI2 + rand() * 0.05, SPAWN_R + rand() * 60); banner('屍潮來襲！', '敵人從四面八方湧來', '#ff8a6a'); } }
  const ev = (key, at, fn) => { if (t >= at && !g.evDone[key]) { g.evDone[key] = 1; g.log.push([key, Math.round(t)]); fn(); } };
  ev('e1', 90, () => { spawnAt('knight', rand() * PI2, SPAWN_R, true); banner('精英出現', '暗騎士 — 擊敗後必定化為亡者', '#ffd27a'); });
  ev('b1', 180, () => { spawnAt('colossus', rand() * PI2, SPAWN_R); banner('首領降臨', '寒冰巨像 — 擊敗後它將為你而戰', '#9fd8ff'); });
  ev('e2', 270, () => { const a = rand() * PI2; spawnAt('yeti', a, SPAWN_R, true); spawnAt('demon', a + 2.5, SPAWN_R, true); banner('雙精英', '雪怪與惡魔從兩側逼近', '#ffd27a'); });
  ev('b2', FINAL_T, () => { spawnAt('dragon', rand() * PI2, SPAWN_R); banner('最終首領', '炎魔龍王降臨 — 擊敗牠即可獲勝', '#ff6a3a'); shake(10); });
  if (g.spawnT > 0) return; g.spawnT = 0.3;
  const dragon = g.bosses.some(b => b.boss === 2 && !b.dead);
  let target = t < FINAL_T - 10 ? Math.min(420, 28 + t * 1.6) : dragon ? 60 : 30; if (g.won) target = 0;
  const def = target - g.E.length; if (def <= 0) return;
  let n = Math.min(def, 3 + Math.floor(t / 40)); if (n < 1) return;
  const ty = pickType(), base = rand() * PI2, wide = rand() < 0.35 ? 3.5 : 0.7;
  for (let i = 0; i < n; i++) spawnAt(i % 4 === 3 ? pickType() : ty, base + (rand() - 0.5) * wide, SPAWN_R + rand() * 90);
}
function relocate(e) { const H_ = G.hero, a = rand() * PI2; e.x = H_.x + Math.cos(a) * SPAWN_R, e.y = H_.y + Math.sin(a) * SPAWN_R * 0.9; e.tu = null; }

// 亡者
const RISE = 0.85;
function raiseRaw(type, x, y, hpm, elk, rise) {
  const tp = ET[type]; const s = G.s;
  const bhp = tp.hp * hpm * 1.8 * elk * (tp.boss ? 0.8 : 1), atk0 = Math.max(5, tp.dmg * 1.5 * (1 + 0.55 * (hpm - 1))) * (elk > 1 ? 2 : 1) * (tp.boss ? 1.4 : 1);
  const u = { type, spr: tp.spr, x, y, h: tp.h * (elk > 1 ? 1.35 : 1) * (tp.boss ? 1 : 1), rad: tp.rad * (elk > 1 ? 1.4 : 1), bhp, hp: bhp * s.ubuff, mhp: bhp * s.ubuff, atk0, spd: clamp(tp.spd * 1.15, 150, 235), sight: 360,
    rise: RISE + (rise || 0), anim: rand() * 5, flash: 0, hurt: 0, atkT: 0, aa: 0, left: false, tg: null, kx: 0, ky: 0, dead: false, kind: 1, boss: tp.boss || 0, big: elk > 1 || tp.boss };
  G.U.push(u); if (G.U.length > G.maxU) G.maxU = G.U.length;
  fx({ k: 'ring', x, y, t: 0, dur: 0.7, r: 46, col: '#b78aff' }); fx({ k: 'beam', x, y, t: 0, dur: RISE + 0.2, h: 120 });
  puff(x, y, 5, '#c9a0ff', 90, 0.8, 4);
  return u;
}
function raiseUndead(e) { const elk = (e.elite || e.boss) ? 3 : 1; const u = raiseRaw(e.type, e.x, e.y, e.hpm, elk); if (e.elite) u.atk0 *= 1.0; u.left = e.left; return u; }
function hurtHero(d) {
  const h = G.hero; if (h.inv > 0 || G.over || G.god) return; h.hp -= d; h.inv = 0.35; h.flash = 0.2; shake(7);
  text(h.x, h.y - 90, '-' + Math.round(d), '#ff6a6a', 22, 0.8); puff(h.x, h.y - 40, 6, '#ff5a5a', 120, 0.4, 3);
  if (h.hp <= 0) heroDie();
}
function heroDie() {
  const g = G, h = g.hero, rv = SAVE.up.rev;
  if (rv > 0 && !g.revived) { g.revived = true; h.hp = h.mhp * (rv === 1 ? 0.4 : 0.7); h.inv = 2.5; banner('不屈之魂', '亡靈將你喚回人間', '#c9a0ff'); castNova(true); return; }
  g.over = true; g.overT = 0; g.timeScale = 0.25; shake(16); g.flash = 0.4; g.flashCol = '#ff4a4a';
  puff(h.x, h.y - 40, 24, '#ff6a6a', 220, 0.9, 5);
}
function hurtUndead(u, d) { if (u.dead || u.rise > 0) return; u.hp -= d; u.flash = 0.1; u.hurt = 2.2; if (u.hp <= 0) killUndead(u); }
function killUndead(u) {
  if (u.dead) return; u.dead = true; const s = G.s;
  G.corpses.push({ x: u.x, y: u.y, spr: u.spr, h: u.h, left: u.left, t: 0, dur: 0.5, ghost: true });
  puff(u.x, u.y - u.h * 0.4, 5, '#b78aff', 110, 0.6, 4);
  if (s.expl > 0) { const r = 78 + 14 * s.expl, d = u.atk0 * s.ubuff * (1.5 + s.expl);
    fx({ k: 'ring', x: u.x, y: u.y, t: 0, dur: 0.4, r, col: '#ff9a5a', fill: 1 }); puff(u.x, u.y - 20, 6, '#ffb070', 160, 0.45, 5);
    gforeach(gE, G.E, u.x, u.y, r + 30, e => { if (hyp(e.x - u.x, e.y - u.y) < r + e.rad) dmgE(e, d, 0, e.x - u.x, e.y - u.y, 1, true); }); }
}
function dmgE(e, d, crit, kx, ky, kn, fromU) {
  if (e.dead) return; e.hp -= d; e.flash = 0.11; e.hurt = 2.2;
  if (kn && !e.boss) { const l = hyp(kx, ky) || 1, f = kn * (e.elite ? 0.3 : 1); e.kx += kx / l * f; e.ky += ky / l * f; }
  if (!fromU || rand() < 0.2) text(e.x, e.y - e.h * 0.8, String(Math.max(1, Math.round(d))), crit ? '#ffe36a' : fromU ? '#d6b8ff' : '#ffffff', crit ? 24 : fromU ? 14 : 18, crit ? 0.8 : 0.6);
  if (e.hp <= 0) killE(e, fromU);
}
function killE(e, byU) {
  if (e.dead) return; e.dead = true; const g = G, s = g.s, h = g.hero; g.kills++;
  soul(e.x, e.y - e.h * 0.4, e.xp);
  let p = s.raise + (g.boost > 0 ? 0.4 : 0); if (e.elite || e.boss === 1) p = 1; if (e.boss === 2) p = 0; let raised = false;
  if (rand() < p) { if (g.U.length < s.cap) { raiseUndead(e); raised = true; } else if (rand() < 0.06) text(e.x, e.y - e.h, '上限', '#9a8aff', 14, 0.6); }
  g.corpses.push({ x: e.x, y: e.y, spr: e.spr, h: e.h, left: e.left, t: 0, dur: raised ? 0.3 : 0.5, raised, big: e.boss || e.elite });
  puff(e.x, e.y - e.h * 0.4, e.boss ? 26 : e.elite ? 12 : 4, raised ? '#c9a0ff' : '#c06a50', e.boss ? 280 : 120, e.boss ? 1 : 0.5, e.boss ? 7 : 3.5);
  if (s.steal) h.hp = Math.min(h.mhp, h.hp + s.steal);
  if (e.boss || e.elite) { shake(e.boss ? 16 : 8); g.flash = e.boss ? 0.35 : 0; g.flashCol = '#fff2d0'; fx({ k: 'ring', x: e.x, y: e.y, t: 0, dur: 0.8, r: e.boss ? 360 : 160, col: '#ffd27a', fill: 0 }); g.bossKills++; g.log.push([e.name + ' 擊敗', Math.round(g.t)]); g.bosses = g.bosses.filter(b => b !== e); }
  if (e.boss === 2) { g.won = true; g.overT = 0; g.timeScale = 0.4; for (const o of g.E) if (!o.dead && o !== e) { o.dead = true; g.kills++; soul(o.x, o.y - o.h * 0.4, o.xp); g.corpses.push({ x: o.x, y: o.y, spr: o.spr, h: o.h, left: o.left, t: 0, dur: 0.6 }); puff(o.x, o.y - 20, 3, '#ffd27a', 140, 0.6, 4); } banner('勝利！', '炎魔龍王倒下了', '#ffe9a0'); }
}
function soul(x, y, xp) { const g = G; if (g.souls.length > 140) { g.xp += xp; return; } const a = rand() * PI2; g.souls.push({ x, y, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90 - 80, xp, t: 0 }); }

// ================= 技能：亡魂新星 =================
function castNova(free) {
  const g = G, s = g.s, h = g.hero; if (!free && (g.novaCd > 0 || g.over || g.paused)) return false;
  if (!free) g.novaCd = s.novaCd; g.boost = 3.5; const R = s.novaR, d = atkNow() * 7;
  fx({ k: 'ring', x: h.x, y: h.y, t: 0, dur: 0.55, r: R, col: '#c9a0ff', fill: 1 }); fx({ k: 'ring', x: h.x, y: h.y, t: 0.08, dur: 0.6, r: R * 0.75, col: '#ffffff', fill: 0 });
  shake(12); g.flash = 0.22; g.flashCol = '#b78aff'; puff(h.x, h.y - 30, 24, '#c9a0ff', 300, 0.7, 5);
  gforeach(gE, g.E, h.x, h.y, R + 60, e => { const dd = hyp(e.x - h.x, e.y - h.y); if (dd < R + e.rad) { dmgE(e, d * (e.boss ? 0.5 : 1), 1, e.x - h.x, e.y - h.y, 520, false); e.stun = Math.max(e.stun, e.boss ? 0 : 0.5); } });
  for (const u of g.U) if (!u.dead && hyp(u.x - h.x, u.y - h.y) < R * 1.3) { u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.4); fx({ k: 'puff', x: u.x, y: u.y - u.h * 0.5, vx: 0, vy: -40, t: 0, dur: 0.5, col: '#80ffd0', sz: 4 }); }
  return true;
}

// ================= 英雄攻擊 =================
function fireVolley() {
  const g = G, s = g.s, h = g.hero, k = 1 + s.multi; const tg = nearestK(g.E, gE, h.x, h.y, s.range, k); if (!tg.length) return false;
  const dmg = atkNow(), n = tg.length;
  for (let j = 0; j < k; j++) {
    const t = tg[j % n]; let ang = Math.atan2((t.y - t.h * 0.4) - (h.y - 40), t.x - h.x);
    if (j >= n) { const q = j - n; ang += (q % 2 ? 1 : -1) * 0.16 * (1 + (q >> 1)); }
    const crit = rand() < 0.12;
    g.bolts.push({ x: h.x + Math.cos(ang) * 24, y: h.y - 40 + Math.sin(ang) * 24, vx: Math.cos(ang) * 820, vy: Math.sin(ang) * 820, life: 0.75, dmg: dmg * (crit ? 2 : 1), crit, pierce: s.pierce, hit: [], dead: false });
  }
  h.castT = 0.26; if (tg[0].x < h.x - 4) h.left = true; else if (tg[0].x > h.x + 4) h.left = false; return true;
}
function boltHit(b, e) {
  const s = G.s; dmgE(e, b.dmg, b.crit, b.vx, b.vy, b.crit ? 190 : 120, false);
  fx({ k: 'spark', x: b.x, y: b.y, t: 0, dur: 0.2, sz: b.crit ? 46 : 34 });
  if (s.splash) { const r = s.splash, d = b.dmg * 0.5; fx({ k: 'ring', x: b.x, y: b.y + 30, t: 0, dur: 0.25, r, col: '#e0b0ff', fill: 1 });
    gforeach(gE, G.E, b.x, b.y + 30, r + 40, o => { if (o !== e && hyp(o.x - b.x, (o.y - o.h * 0.4) - b.y) < r + o.rad) dmgE(o, d, 0, o.x - b.x, o.y - b.y, 60, false); }); }
}

// ================= 模擬 =================
function separate(e, gr, list, k) {
  let px = 0, py = 0, c = 0; const cx = Math.floor(e.x / GC), cy = Math.floor(e.y / GC);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let i = gr.head[(((cx + a) & GM) << 6) | ((cy + b) & GM)]; i >= 0 && c < 10; i = gr.nxt[i]) {
    const o = list[i]; if (o === e || o.dead) continue; const dx = e.x - o.x, dy = e.y - o.y, md = (e.rad + o.rad) * 0.9, d2 = dx * dx + dy * dy;
    if (d2 < md * md) { if (d2 > 0.01) { const d = Math.sqrt(d2), f = (md - d) / md; px += dx / d * f; py += dy / d * f; } else { px += rand() - 0.5; py += rand() - 0.5; } c++; }
  }
  if (c) { e.x += clamp(px, -1.5, 1.5) * k; e.y += clamp(py, -1.5, 1.5) * k; }
}
function bossAI(e, dt) {
  const g = G, h = g.hero; e.bt -= dt; const enr = g.t - e.born > 100 || e.hp < e.mhp * 0.3;
  if (enr && !e.enr) { e.enr = 1; e.spd *= 1.25; e.dmg *= 1.25; banner(e.name + ' 狂暴化', '', '#ff5a3a'); shake(10); }
  if (e.bt > 0) return;
  if (e.boss === 1) { e.bt = enr ? 3.2 : 4.4; g.tele.push({ x: h.x, y: h.y, r: 130, t: 0, dur: 0.95, dmg: e.dmg * 1.1, col: '#8fd0ff' }); e.aa = 0.4; }
  else { e.cyc = (e.cyc || 0) + 1; e.bt = enr ? 1.7 : 2.4; e.aa = 0.4;
    if (e.cyc % 3 === 0) g.tele.push({ x: h.x, y: h.y, r: 140, t: 0, dur: 0.9, dmg: e.dmg * 1.2, col: '#ff7a3a' });
    else { const n = enr ? 5 : 3, ang = Math.atan2(h.y - (e.y - 80), h.x - e.x); for (let i = 0; i < n; i++) { const a = ang + (i - (n - 1) / 2) * 0.22; g.eb.push({ x: e.x, y: e.y - 90, vx: Math.cos(a) * 340, vy: Math.sin(a) * 340, life: 2.4, dmg: e.dmg * 0.7, r: 18, t: 0 }); } } }
}
function updEnemies(dt) {
  const g = G, h = g.hero, E = g.E;
  for (let i = 0; i < E.length; i++) {
    const e = E[i]; if (e.dead) continue;
    e.anim += dt; if (e.flash > 0) e.flash -= dt; if (e.hurt > 0) e.hurt -= dt; if (e.atkT > 0) e.atkT -= dt; if (e.aa > 0) e.aa -= dt;
    if (e.kx !== 0 || e.ky !== 0) { e.x += e.kx * dt; e.y += e.ky * dt; const f = Math.exp(-9 * dt); e.kx *= f; e.ky *= f; if (Math.abs(e.kx) + Math.abs(e.ky) < 8) e.kx = e.ky = 0; }
    if (e.stun > 0) { e.stun -= dt; continue; }
    const hd = hyp(h.x - e.x, h.y - e.y);
    if (hd > SPAWN_R * 1.6 && !e.boss) { relocate(e); continue; }
    if (e.boss) bossAI(e, dt);
    let tx = h.x, ty = h.y, td = hd, reach = e.rad + h.rad + 4, tu = null;
    if (((i + g.frame) & 7) === 0) e.tu = gnearest(gU, g.U, e.x, e.y, e.rad + 70);
    tu = e.tu; if (tu && (tu.dead || tu.rise > 0)) tu = e.tu = null;
    if (tu) { tx = tu.x; ty = tu.y; td = hyp(tx - e.x, ty - e.y); reach = e.rad + tu.rad + 4; }
    const dx = tx - e.x, dy = ty - e.y;
    if (td > reach) { const inv = 1 / (td || 1); e.x += dx * inv * e.spd * dt; e.y += dy * inv * e.spd * dt; if (Math.abs(dx) > 3) e.left = dx < 0; }
    else if (e.atkT <= 0) { e.atkT = e.cd; e.aa = 0.32; if (Math.abs(dx) > 3) e.left = dx < 0; if (tu) hurtUndead(tu, e.dmg * 0.8); else hurtHero(e.dmg); }
    if (((i + g.frame) & 1) === 0) separate(e, gE, E, e.boss ? 0 : 110 * dt * 2);
  }
}
function updUndead(dt) {
  const g = G, h = g.hero, s = g.s, U = g.U;
  for (let i = 0; i < U.length; i++) {
    const u = U[i]; if (u.dead) continue;
    u.anim += dt; if (u.flash > 0) u.flash -= dt; if (u.hurt > 0) u.hurt -= dt; if (u.atkT > 0) u.atkT -= dt; if (u.aa > 0) u.aa -= dt;
    if (u.rise > 0) { u.rise -= dt; continue; }
    if (u.kx !== 0 || u.ky !== 0) { u.x += u.kx * dt; u.y += u.ky * dt; const f = Math.exp(-9 * dt); u.kx *= f; u.ky *= f; }
    const hd = hyp(h.x - u.x, h.y - u.y);
    if (hd > 950) { const a = rand() * PI2; u.x = h.x + Math.cos(a) * 140; u.y = h.y + Math.sin(a) * 140; u.rise = RISE * 0.7; u.tg = null; fx({ k: 'beam', x: u.x, y: u.y, t: 0, dur: 0.8, h: 110 }); continue; }
    let t = u.tg; if (t && (t.dead || hyp(t.x - u.x, t.y - u.y) > 520 || hyp(t.x - h.x, t.y - h.y) > 560)) t = u.tg = null;
    if (!t && hd < 460 && ((i + g.frame) & 7) === 0) { t = gnearest(gE, g.E, u.x, u.y, u.sight); if (t && hyp(t.x - h.x, t.y - h.y) > 470) t = null; u.tg = t; }
    const sp = u.spd * s.uspd;
    if (t) {
      const dx = t.x - u.x, dy = t.y - u.y, d = hyp(dx, dy), reach = u.rad + t.rad + 6;
      if (d > reach) { u.x += dx / d * sp * dt; u.y += dy / d * sp * dt; } else if (u.atkT <= 0) {
        u.atkT = 0.85 / s.uspd; u.aa = 0.28; const dmg = u.atk0 * s.ubuff; fx({ k: 'spark', x: t.x, y: t.y - t.h * 0.4, t: 0, dur: 0.18, sz: 26 });
        dmgE(t, dmg, 0, dx, dy, 70, true);
      }
      if (Math.abs(dx) > 3) u.left = dx < 0;
    } else {
      if (u.hp < u.mhp && !t) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.04 * dt);
      const ang = i * 2.399 + 0.5, rad = 52 + Math.sqrt(i) * 24, px = h.x + Math.cos(ang) * rad, py = h.y + Math.sin(ang) * rad * 0.8, dx = px - u.x, dy = py - u.y, d = hyp(dx, dy);
      if (d > 14) { const m = sp * (1 + Math.min(1.1, d / 260)); u.x += dx / d * Math.min(d / dt, m) * dt; u.y += dy / d * Math.min(d / dt, m) * dt; if (Math.abs(dx) > 3) u.left = dx < 0; }
    }
    if (((i + g.frame) & 1) === 1) separate(u, gU, U, 90 * dt * 2);
  }
}
function updBolts(dt) {
  const g = G;
  for (const b of g.bolts) {
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; if (b.life <= 0) { b.dead = true; continue; }
    let hit = null;
    const chk = e => { if (hit || e.dead || b.hit.indexOf(e) >= 0) return; if (hyp(e.x - b.x, (e.y - e.h * 0.4) - b.y) < e.rad + 12) hit = e; };
    gforeach(gE, g.E, b.x, b.y + 28, 62, chk);
    if (!hit) for (const bo of g.bosses) chk(bo);
    if (hit) { boltHit(b, hit); if (b.pierce > 0) { b.pierce--; b.hit.push(hit); } else b.dead = true; }
  }
  for (const p of g.eb) {
    p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) { p.dead = true; continue; }
    const h = g.hero; if (hyp(h.x - p.x, (h.y - 45) - p.y) < p.r + 16) { hurtHero(p.dmg); p.dead = true; fx({ k: 'ring', x: p.x, y: p.y + 40, t: 0, dur: 0.3, r: 50, col: '#ff8a4a', fill: 1 }); continue; }
    const u = gnearest(gU, g.U, p.x, p.y + 40, 40); if (u && u.rise <= 0 && hyp(u.x - p.x, (u.y - u.h * 0.4) - p.y) < p.r + u.rad) { hurtUndead(u, p.dmg); p.dead = true; fx({ k: 'ring', x: p.x, y: p.y + 40, t: 0, dur: 0.3, r: 50, col: '#ff8a4a', fill: 1 }); }
  }
  for (const tl of g.tele) {
    tl.t += dt; if (tl.t < tl.dur) continue; tl.dead = true; const h = g.hero;
    fx({ k: 'ring', x: tl.x, y: tl.y, t: 0, dur: 0.5, r: tl.r * 1.2, col: tl.col, fill: 1 }); puff(tl.x, tl.y - 10, 14, tl.col, 240, 0.6, 5); shake(9);
    if (hyp(h.x - tl.x, h.y - tl.y) < tl.r + h.rad) hurtHero(tl.dmg);
    for (const u of g.U) if (!u.dead && hyp(u.x - tl.x, u.y - tl.y) < tl.r) hurtUndead(u, tl.dmg * 1.5);
  }
}
function updMisc(dt) {
  const g = G, h = g.hero;
  for (const s of g.souls) {
    s.t += dt; const tx = h.x, ty = h.y - 40, dx = tx - s.x, dy = ty - s.y, d = hyp(dx, dy) || 1;
    if (s.t < 0.25) { s.x += s.vx * dt; s.y += s.vy * dt; s.vx *= 0.9; s.vy *= 0.9; } else { const sp = 380 + s.t * 900; s.x += dx / d * sp * dt; s.y += dy / d * sp * dt; }
    if (d < 26) { s.dead = true; g.xp += s.xp; }
  }
  for (const c of g.corpses) { c.t += dt; if (c.t >= c.dur) c.dead = true; }
  for (const f of g.fx) { f.t += dt; if (f.k === 'puff') { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= 0.92; f.vy = f.vy * 0.92 + 120 * dt; } if (f.t >= f.dur) f.dead = true; }
  for (const t of g.texts) { t.t += dt; t.y -= 38 * dt; if (t.t >= t.dur) t.dead = true; }
  if (g.banner) { g.banner.t += dt; if (g.banner.t > g.banner.dur) g.banner = null; }
  g.shake *= Math.exp(-7 * dt); g.flash = Math.max(0, g.flash - dt * 1.6);
}
function compact(a) { let j = 0; for (let i = 0; i < a.length; i++) if (!a[i].dead) a[j++] = a[i]; a.length = j; }

let INPUT = { x: 0, y: 0 };
function heroMove(dt) {
  const g = G, h = g.hero, s = g.s; let ix = INPUT.x, iy = INPUT.y;
  if (AUTO || g.bot) { const v = botMove(); ix = v[0]; iy = v[1]; }
  const l = hyp(ix, iy); if (l > 1) { ix /= l; iy /= l; }
  const sp = s.move; h.mv = l > 0.05 ? 1 : 0;
  h.x += ix * sp * dt; h.y += iy * sp * dt * 0.92; if (Math.abs(ix) > 0.15) h.left = ix < 0;
  h.anim += dt * (h.mv ? 1.35 : 0.35); if (h.inv > 0) h.inv -= dt; if (h.flash > 0) h.flash -= dt; if (h.castT > 0) h.castT -= dt;
  if (s.regen) h.hp = Math.min(h.mhp, h.hp + s.regen * dt);
}
function step(dt) {
  const g = G; if (!g || g.mode !== 'run' || g.paused) return;
  dt *= g.timeScale; g.t += dt; g.frame++; g.novaCd = Math.max(0, g.novaCd - dt); g.boost = Math.max(0, g.boost - dt);
  const h = g.hero;
  director(dt); compact(g.E); compact(g.U); gbuild(gE, g.E); gbuild(gU, g.U);
  if (!g.over) {
    heroMove(dt);
    h.atkT -= dt; if (h.atkT <= 0 && fireVolley()) { h.atkT = g.s.interval; if (rand() < g.s.dbl) h.dblT = 0.13; } else if (h.atkT <= 0) h.atkT = 0.1;
    if (h.dblT > 0) { h.dblT -= dt; if (h.dblT <= 0) fireVolley(); }
    if (g.bot && g.novaCd <= 0 && botNova()) castNova();
  }
  const cs = Math.min(1, dt * 9 / g.timeScale); g.cam.x += (h.x - g.cam.x) * cs; g.cam.y += (h.y - 30 - g.cam.y) * cs;
  updEnemies(dt); updUndead(dt); updBolts(dt); updMisc(dt);
  compact(g.bolts); compact(g.eb); compact(g.tele); compact(g.souls); compact(g.corpses); compact(g.fx); compact(g.texts);
  if (g.U.length > g.maxU) g.maxU = g.U.length;
  while (g.xp >= g.need && !g.over) { g.xp -= g.need; g.lv++; g.need = xpNeed(g.lv); g.pend++; fx({ k: 'ring', x: h.x, y: h.y, t: 0, dur: 0.6, r: 90, col: '#ffe9a0', fill: 0 }); text(h.x, h.y - 110, '升級！', '#ffe9a0', 26, 1); }
  if (g.pend > 0 && !g.over && !g.won) openPick();
  if (g.over || g.won) { g.overT += dt / g.timeScale; if (g.overT > (g.won ? 2.6 : 1.5) && !g.ended) showEnd(); }
}

// ================= 自動遊玩（測試與示範）=================
let BOT_W = 0;
function botMove() {
  const g = G, h = g.hero; let fx_ = 0, fy_ = 0, cnt = 0;
  for (const e of g.E) { const dx = h.x - e.x, dy = h.y - e.y, d2 = dx * dx + dy * dy; if (d2 > 330 * 330) continue; const d = Math.sqrt(d2) || 1, w = 1 / (d2 / 9000 + 0.35) * (e.boss ? 2 : 1); fx_ += dx / d * w; fy_ += dy / d * w; cnt++; }
  for (const p of g.eb) { const dx = h.x - p.x, dy = h.y - 45 - p.y, d = hyp(dx, dy) || 1; if (d < 200) { fx_ += dx / d * 2; fy_ += dy / d * 2; } }
  for (const tl of g.tele) { const dx = h.x - tl.x, dy = h.y - tl.y, d = hyp(dx, dy) || 1; if (d < tl.r + 60) { fx_ += dx / d * 3; fy_ += dy / d * 3; } }
  BOT_W += 0.01; let wx = Math.cos(BOT_W * 3), wy = Math.sin(BOT_W * 2.3);
  let cx = 0, cy = 0; if (g.U.length) { for (const u of g.U) { cx += u.x; cy += u.y; } cx = cx / g.U.length - h.x; cy = cy / g.U.length - h.y; const l = hyp(cx, cy); if (l > 160) { wx = cx / l; wy = cy / l; } }
  const m = hyp(fx_, fy_); let vx, vy;
  if (m > 0.35) { vx = fx_ / m - fy_ / m * 0.4; vy = fy_ / m + fx_ / m * 0.4; } else { vx = wx * 0.5; vy = wy * 0.5; }
  return [vx, vy];
}
function botNova() { const g = G, h = g.hero; let n = 0; for (const e of g.E) if (hyp(e.x - h.x, e.y - h.y) < g.s.novaR * 0.8) { if (++n >= 12) return true; } return n >= 4 && h.hp < h.mhp * 0.45; }
const BOT_PRI = { raise: 5, cap: 4.5, multi: 4.5, ubuff: 4, atk: 3.5, hp: 3, aspd: 3, explode: 3, splash: 3, pierce: 2.5, nova: 2.5, bind: 3, dbl: 2.5, regen: 2, move: 1.5, uspd: 2, steal: 1.5 };

// ================= 繪製 =================
const cv = $('cv'), ctx = cv.getContext('2d');
let VIG = null, BEAM = null, LOW = false, JOY = null, SKBTN = { x: 0, y: 0, r: 42 };
const PROPS = new Map(), DL = [];
const FONT = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  COMPACT = Math.min(W, H) < 560 || ('ontouchstart' in window && Math.min(W, H) < 800); Z = Math.min(W, H) / (COMPACT ? 560 : 840); SPAWN_R = hyp(W, H) / 2 / Z + 70;
  SKBTN.r = COMPACT ? 46 : 40; SKBTN.x = W - SKBTN.r - 26; SKBTN.y = H - SKBTN.r - (W < H ? 70 : 34);
  if (!VIG) { VIG = document.createElement('canvas'); VIG.width = VIG.height = 128; const g = VIG.getContext('2d'); const gr = g.createRadialGradient(64, 64, 30, 64, 64, 92); gr.addColorStop(0, 'rgba(6,3,12,0)'); gr.addColorStop(1, 'rgba(6,3,12,0.78)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    BEAM = document.createElement('canvas'); BEAM.width = 32; BEAM.height = 128; const b = BEAM.getContext('2d'); const lg = b.createLinearGradient(0, 128, 0, 0); lg.addColorStop(0, 'rgba(210,170,255,0.9)'); lg.addColorStop(1, 'rgba(140,90,255,0)'); b.fillStyle = lg; b.fillRect(8, 0, 16, 128); const hg = b.createLinearGradient(0, 0, 32, 0); hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(0.5, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(0,0,0,1)'); b.globalCompositeOperation = 'destination-out'; b.fillStyle = hg; b.fillRect(0, 0, 32, 128); }
}
function getProps(cx, cy) {
  const key = cx + ',' + cy; let p = PROPS.get(key); if (p !== undefined) return p;
  const h = hash2(cx, cy); p = null;
  if (h % 100 < 52) { const ty = (h >> 8) % 9, CH = 640; p = { kind: 4, ty, x: cx * CH + 60 + ((h >> 4) & 1023) / 1023 * (CH - 120), y: cy * CH + 60 + ((h >> 14) & 1023) / 1023 * (CH - 120), pl: (h >> 20) % 5, flip: (h >> 3) & 1 }; }
  PROPS.set(key, p); return p;
}
function hpBar(x, y, w, f, col, hh) { ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, hh + 2); ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(f, 0, 1), hh); }
function shapeFallback(x, y, h, col, left) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - h * 0.4, h * 0.28, h * 0.4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x + (left ? -6 : 3), y - h * 0.55, 3, 3); }
const ETCOL = { goblin: '#6a8a3a', wolf: '#8a6a4a', skel: '#c8c0b0', spider: '#5a3a3a', slime: '#8a4ab0', ghoul: '#6a7a6a', imp: '#6aa0d0', knight: '#4a4a6a', garg: '#7a7a8a', yeti: '#d0d8e0', demon: '#a03a4a', colossus: '#8fd0ff', dragon: '#d0502a' };
function render() {
  const g = G; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0b0810'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (!g || !GROUND) return;
  const sh = g.shake, sx = sh > 0.2 ? (Math.random() * 2 - 1) * sh : 0, sy = sh > 0.2 ? (Math.random() * 2 - 1) * sh : 0;
  const cx = g.cam.x - (g.offX || 0) / Z, cy = g.cam.y, S = Z * DPR; ctx.setTransform(S, 0, 0, S, (W / 2 - cx * Z + sx) * DPR, (H / 2 - cy * Z + sy) * DPR);
  const vx0 = cx - W / 2 / Z - 40, vy0 = cy - H / 2 / Z - 40, vx1 = cx + W / 2 / Z + 40, vy1 = cy + H / 2 / Z + 100, zpx = S;
  if (!GPAT) GPAT = ctx.createPattern(GROUND, 'repeat'); ctx.fillStyle = GPAT; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  // 區塊式場景：遺跡石板在地面層，樹、斷柱等進入深度排序
  const CH = 640; DL.length = 0;
  for (let ix = Math.floor((vx0 - 220) / CH); ix <= Math.floor((vx1 + 220) / CH); ix++) for (let iy = Math.floor((vy0 - 220) / CH); iy <= Math.floor((vy1 + 260) / CH); iy++) {
    const p = getProps(ix, iy); if (!p) continue;
    if (p.ty <= 2) { const pc = PLAZAS[p.pl % (PLAZAS.length || 1)]; if (pc) { ctx.globalAlpha = 0.9; ctx.drawImage(pc, p.x - 190, p.y - 190); ctx.globalAlpha = 1; } else { ctx.fillStyle = 'rgba(30,24,40,0.5)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, 150, 110, 0, 0, 7); ctx.fill(); } }
    else DL.push(p);
  }
  const nVis = g.E.length + g.U.length, many = LOW && nVis > 260;
  // 地面特效層：魔法陣、預警圈、光環、影子
  for (const tl of g.tele) { const p = tl.t / tl.dur; ctx.fillStyle = `rgba(255,60,40,${0.12 + 0.2 * p})`; ctx.strokeStyle = tl.col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tl.x, tl.y, tl.r, 0, PI2); ctx.fill(); ctx.stroke(); ctx.fillStyle = `rgba(255,90,60,${0.3 * p})`; ctx.beginPath(); ctx.arc(tl.x, tl.y, tl.r * p, 0, PI2); ctx.fill(); }
  const hero = g.hero;
  ctx.globalCompositeOperation = 'lighter';
  if (GHOSTGLOW) { ctx.globalAlpha = 0.9; ctx.drawImage(GHOSTGLOW, hero.x - 90, hero.y - 50, 180, 100); ctx.globalAlpha = 0.55; for (const u of g.U) { if (u.x < vx0 || u.x > vx1 || u.y < vy0 || u.y > vy1) continue; const w = u.rad * (u.big ? 5.5 : 4.4); ctx.drawImage(GHOSTGLOW, u.x - w / 2, u.y - w * 0.28, w, w * 0.56); } ctx.globalAlpha = 1; }
  ctx.globalCompositeOperation = 'source-over';
  if (!many && SHADOW) { for (const e of g.E) { if (e.x < vx0 || e.x > vx1 || e.y < vy0 || e.y > vy1) continue; const w = e.rad * 3.2; ctx.drawImage(SHADOW, e.x - w / 2, e.y - w * 0.25, w, w / 2); } ctx.drawImage(SHADOW, hero.x - 28, hero.y - 14, 56, 28); }
  for (const f of g.fx) if (f.k === 'ring') { const p = f.t / f.dur, r = f.r * (0.15 + 0.85 * (1 - (1 - p) * (1 - p))); ctx.globalAlpha = (1 - p) * 0.9; ctx.strokeStyle = f.col; ctx.lineWidth = 5 * (1 - p) + 1.5; ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, PI2); ctx.stroke(); if (f.fill) { ctx.globalAlpha = (1 - p) * 0.22; ctx.fillStyle = f.col; ctx.fill(); } ctx.globalAlpha = 1; }
  for (const f of g.fx) if (f.k === 'beam') { const p = f.t / f.dur, a = Math.sin(Math.min(1, p) * Math.PI); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * 0.8; ctx.drawImage(BEAM, f.x - 20, f.y - f.h * (0.4 + 0.6 * p), 40, f.h); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  // 深度排序層
  const inV = (o, m) => o.x > vx0 - m && o.x < vx1 + m && o.y > vy0 - m && o.y < vy1 + m;
  for (const e of g.E) if (inV(e, 60)) DL.push(e);
  for (const u of g.U) if (inV(u, 60)) DL.push(u);
  for (const c of g.corpses) if (inV(c, 60)) { c.kind = 2; DL.push(c); }
  hero.kind = 3; DL.push(hero);
  DL.sort((a, b) => a.y - b.y);
  for (let i = 0; i < DL.length; i++) {
    const o = DL[i];
    switch (o.kind) {
      case 0: { // 敵人
        const act = o.aa > 0 ? 1 : 0, f = act ? Math.min(5, Math.floor((1 - o.aa / 0.32) * 6)) : Math.floor(o.anim * 11) % 8;
        if (o.elite || o.boss) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5 + 0.2 * Math.sin(o.anim * 4); const w = o.rad * 4.2; ctx.drawImage(GLOW, o.x - w / 2, o.y - w * 0.28, w, w * 0.56); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
        if (!drawSpr(ctx, o.spr, o.x, o.y, o.h, act, f, o.left, o.flash, zpx, false)) shapeFallback(o.x, o.y, o.h, ETCOL[o.type] || '#a55', o.left);
        if (o.boss === 0 && (o.hurt > 0 || o.elite)) { hpBar(o.x, o.y - o.h - 8, Math.max(26, o.rad * 1.8), o.hp / o.mhp, o.elite ? '#ffb040' : '#d8453a', o.elite ? 5 : 3); }
        if (o.elite) { ctx.font = `bold 15px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#000'; ctx.fillText(o.name, o.x + 1, o.y - o.h - 13); ctx.fillStyle = '#ffd27a'; ctx.fillText(o.name, o.x, o.y - o.h - 14); }
        break; }
      case 1: { // 亡者
        const act = o.aa > 0 ? 1 : 0, f = act ? Math.min(5, Math.floor((1 - o.aa / 0.28) * 6)) : Math.floor(o.anim * 11) % 8;
        if (o.rise > 0) { const p = clamp(1 - o.rise / RISE, 0, 1); if (!drawSpr(ctx, o.spr, o.x, o.y, o.h, 0, 0, o.left, 0, zpx, true, 0.35 + 0.6 * p, p)) { ctx.globalAlpha = p; shapeFallback(o.x, o.y, o.h, '#9a6aff', o.left); ctx.globalAlpha = 1; } }
        else { if (!drawSpr(ctx, o.spr, o.x, o.y - 2 - Math.sin(o.anim * 5) * 1.5, o.h, act, f, o.left, o.flash, zpx, true, 0.93)) shapeFallback(o.x, o.y, o.h, '#9a6aff', o.left);
          if (o.hurt > 0 || o.big) hpBar(o.x, o.y - o.h - 6, Math.max(22, o.rad * 1.6), o.hp / o.mhp, '#9a6aff', o.big ? 4 : 3); }
        break; }
      case 2: { // 屍體：受擊倒下淡出；被復活的屍體閃白後讓位給亡者
        const p = o.t / o.dur; ctx.save(); ctx.translate(o.x, o.y);
        if (o.ghost) { ctx.translate(0, -p * 26); drawSpr(ctx, o.spr, 0, 0, o.h, 0, 0, o.left, 0, zpx, true, (1 - p) * 0.8); }
        else { ctx.scale(1 + p * 0.25, 1 - p * 0.6); drawSpr(ctx, o.spr, 0, 0, o.h, 0, 0, o.left, p < 0.35 ? (1 - p / 0.35) * 0.14 : 0, zpx, false, (1 - p * p) * (o.raised ? 0.8 : 1)); }
        ctx.restore(); break; }
      case 3: { // 英雄
        const h = o; const act = h.castT > 0 ? 1 : 0, f = act ? Math.min(5, Math.floor((1 - h.castT / 0.26) * 6)) : Math.floor(h.anim * 10) % 8;
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.6 + 0.15 * Math.sin(g.t * 5); ctx.drawImage(ORB, h.x - 46, h.y - 26, 92, 52); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        const bl = h.inv > 0 && Math.floor(h.inv * 20) % 2 === 0 && !g.over;
        if (!drawSpr(ctx, 'hero', h.x, h.y, h.h, act, f, h.left, h.flash, zpx, false, bl ? 0.45 : 1)) shapeFallback(h.x, h.y, h.h, '#7a4ac0', h.left);
        if (!g.over && g.mode === 'run') hpBar(h.x, h.y - h.h - 10, 54, h.hp / h.mhp, h.hp / h.mhp < 0.3 ? '#ff4a4a' : '#5fe08a', 5);
        break; }
      case 4: { const p = o; let ok = false;
        if (p.ty <= 4) ok = drawTown(ctx, 'tree_charred', p.x, p.y, 92); else if (p.ty === 5) ok = drawTown(ctx, 'prop_fence_post', p.x, p.y, 56); else if (p.ty === 6) ok = drawUI(ctx, 'rock_volcanic', p.x, p.y - 14, 60, 60); else if (p.ty === 7) ok = drawTown(ctx, 'prop_flag_red', p.x, p.y, 44); else ok = drawUI(ctx, 'rock_volcanic', p.x, p.y - 10, 42, 42);
        if (!ok) { ctx.fillStyle = 'rgba(14,10,18,0.9)'; ctx.beginPath(); ctx.ellipse(p.x, p.y - 8, 14, 10, 0, 0, 7); ctx.fill(); }
        break; }
    }
  }
  // 彈幕與粒子（加亮）
  ctx.globalCompositeOperation = 'lighter';
  for (const b of g.bolts) { const sz = b.crit ? 46 : 36; for (let k = 3; k >= 1; k--) { ctx.globalAlpha = 0.18 * (4 - k); const w = sz * (1 - k * 0.12); ctx.drawImage(ORB, b.x - b.vx * 0.012 * k - w / 2, b.y - b.vy * 0.012 * k - w / 2, w, w); } ctx.globalAlpha = 1; ctx.drawImage(ORB, b.x - sz / 2, b.y - sz / 2, sz, sz); }
  for (const p of g.eb) { ctx.drawImage(GLOW, p.x - 30, p.y - 30, 60, 60); ctx.globalAlpha = 0.8; ctx.drawImage(GLOW, p.x - 16, p.y - 16, 32, 32); ctx.globalAlpha = 1; }
  for (const s of g.souls) { ctx.globalAlpha = 0.9; ctx.drawImage(ORB, s.x - 9, s.y - 9, 18, 18); } ctx.globalAlpha = 1;
  for (const f of g.fx) {
    if (f.k === 'puff') { const p = f.t / f.dur; ctx.globalAlpha = (1 - p) * 0.9; ctx.fillStyle = f.col; const z = f.sz * (1 - p * 0.5); ctx.beginPath(); ctx.arc(f.x, f.y, z, 0, PI2); ctx.fill(); }
    else if (f.k === 'spark') { const p = f.t / f.dur; ctx.globalAlpha = 1 - p * 0.6; const idx = Math.min(2, Math.floor(p * 3)); if (!drawUI(ctx, 'fx_hit_spark_' + idx, f.x, f.y, f.sz, f.sz)) { ctx.fillStyle = '#e8d0ff'; ctx.beginPath(); ctx.arc(f.x, f.y, f.sz * 0.3 * (1 - p), 0, PI2); ctx.fill(); } }
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // 傷害數字
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const t of g.texts) { const p = t.t / t.dur, a = p > 0.65 ? 1 - (p - 0.65) / 0.35 : 1, sc = t.t < 0.1 ? 1 + (0.1 - t.t) * 6 : 1; ctx.globalAlpha = a; ctx.font = `800 ${t.sz * sc}px ${FONT}`; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(t.s, t.x, t.y); ctx.fillStyle = t.col; ctx.fillText(t.s, t.x, t.y); }
  ctx.globalAlpha = 1;
  drawScreen(g);
}
function drawScreen(g) {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.drawImage(VIG, 0, 0, W, H);
  if (g.hero.hp < g.hero.mhp * 0.3 && !g.over && g.mode === 'run') { ctx.globalAlpha = 0.18 + 0.12 * Math.sin(g.t * 8); ctx.fillStyle = '#ff2020'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (g.flash > 0) { ctx.globalAlpha = Math.min(0.6, g.flash); ctx.fillStyle = g.flashCol; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (g.mode !== 'run') return;
  const m = COMPACT ? 10 : 14, bw = W < H ? W * 0.38 : Math.min(250, W * 0.44);
  // 經驗條
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, 9); const xg = ctx.createLinearGradient(0, 0, W, 0); xg.addColorStop(0, '#5a2ab0'); xg.addColorStop(1, '#c9a0ff'); ctx.fillStyle = xg; ctx.fillRect(0, 0, W * clamp(g.xp / g.need, 0, 1), 9);
  // 生命
  const hy = 20; ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(m - 2, hy - 2, bw + 4, 22); const hf = clamp(g.hero.hp / g.hero.mhp, 0, 1); const hg = ctx.createLinearGradient(0, hy, 0, hy + 18); hg.addColorStop(0, hf < 0.3 ? '#ff6a6a' : '#6fe898'); hg.addColorStop(1, hf < 0.3 ? '#a02020' : '#2a9a55'); ctx.fillStyle = hg; ctx.fillRect(m, hy, bw * hf, 18);
  ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,0.8)'; ctx.lineWidth = 3; const ht = `生命 ${Math.max(0, Math.ceil(g.hero.hp))} / ${Math.round(g.hero.mhp)}`; ctx.strokeText(ht, m + 6, hy + 14); ctx.fillText(ht, m + 6, hy + 14);
  drawUI(ctx, 'sk28', m + 12, hy + 44, 26, 26); ctx.font = `800 17px ${FONT}`; ctx.fillStyle = '#d6b8ff'; const ut = `${g.U.length} / ${g.s.cap}`; ctx.strokeText(ut, m + 32, hy + 50); ctx.fillText(ut, m + 32, hy + 50);
  ctx.font = `700 14px ${FONT}`; ctx.fillStyle = '#e6c27a'; const lt = `Lv ${g.lv}　擊殺 ${g.kills}`; ctx.strokeText(lt, m + 4, hy + 74); ctx.fillText(lt, m + 4, hy + 74);
  // 時間
  ctx.textAlign = 'center'; ctx.font = `800 ${COMPACT ? 24 : 30}px ${FONT}`; ctx.lineWidth = 4; const tt = mmss(g.t); ctx.strokeText(tt, W / 2, COMPACT ? 40 : 46); ctx.fillStyle = g.t >= FINAL_T ? '#ff8a6a' : '#f4e6c0'; ctx.fillText(tt, W / 2, COMPACT ? 40 : 46);
  if (g.t < FINAL_T) { ctx.font = `600 11px ${FONT}`; ctx.fillStyle = 'rgba(230,220,200,0.6)'; const nx = g.t < 90 ? 90 : g.t < 180 ? 180 : g.t < 270 ? 270 : FINAL_T, nm = nx === 90 ? '精英' : nx === 180 ? '首領' : nx === 270 ? '雙精英' : '最終首領'; ctx.fillText(`下一個：${nm} ${mmss(nx - g.t)}`, W / 2, COMPACT ? 56 : 64); }
  // 首領血條
  const bo = g.bosses[0]; if (bo && !bo.dead) { const w = Math.min(520, W - 40), y = COMPACT ? 72 : 78; ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(W / 2 - w / 2 - 2, y - 2, w + 4, 16); const bg = ctx.createLinearGradient(0, y, 0, y + 12); bg.addColorStop(0, '#ff7a5a'); bg.addColorStop(1, '#a02a1a'); ctx.fillStyle = bg; ctx.fillRect(W / 2 - w / 2, y, w * clamp(bo.hp / bo.mhp, 0, 1), 12); ctx.font = `800 14px ${FONT}`; ctx.fillStyle = '#ffe9c0'; ctx.strokeText(bo.name, W / 2, y + 30); ctx.fillText(bo.name, W / 2, y + 30); }
  // 技能鈕
  { const b = SKBTN, rdy = g.novaCd <= 0; ctx.save(); ctx.translate(b.x, b.y); if (rdy) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45 + 0.25 * Math.sin(g.t * 6); ctx.drawImage(GHOSTGLOW, -b.r * 1.7, -b.r * 1.7, b.r * 3.4, b.r * 3.4); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    ctx.fillStyle = 'rgba(10,6,18,0.8)'; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, PI2); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, b.r - 2, 0, PI2); ctx.clip(); drawUI(ctx, 'sk20', 0, 0, b.r * 2.1, b.r * 2.1); ctx.restore();
    if (!rdy) { const f = g.novaCd / g.s.novaCd; ctx.fillStyle = 'rgba(0,0,0,0.62)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, b.r - 2, -Math.PI / 2, -Math.PI / 2 + PI2 * f); ctx.closePath(); ctx.fill(); ctx.font = `800 ${b.r * 0.6}px ${FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.strokeText(Math.ceil(g.novaCd), 0, b.r * 0.2); ctx.fillText(Math.ceil(g.novaCd), 0, b.r * 0.2); }
    ctx.strokeStyle = rdy ? '#d6b8ff' : '#6a5a8a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, PI2); ctx.stroke();
    ctx.font = `700 12px ${FONT}`; ctx.fillStyle = '#d6c8f0'; ctx.textAlign = 'center'; ctx.strokeText('亡魂新星', 0, b.r + 16); ctx.fillText('亡魂新星', 0, b.r + 16); if (!COMPACT) { ctx.fillStyle = '#9a8ab8'; ctx.fillText('空白鍵', 0, -b.r - 6); } ctx.restore(); }
  // 搖桿
  if (JOY) { ctx.globalAlpha = 0.4; ctx.strokeStyle = '#d6c8f0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(JOY.ox, JOY.oy, 56, 0, PI2); ctx.stroke(); ctx.fillStyle = '#b78aff'; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(JOY.ox + clamp(JOY.dx, -56, 56), JOY.oy + clamp(JOY.dy, -56, 56), 24, 0, PI2); ctx.fill(); ctx.globalAlpha = 1; }
  // 橫幅
  const bn = g.banner; if (bn) { const p = bn.t / bn.dur, a = p < 0.12 ? p / 0.12 : p > 0.8 ? (1 - p) / 0.2 : 1, y = H * (COMPACT ? 0.3 : 0.28); ctx.globalAlpha = a; const bw2 = Math.min(W - 20, 560); const gr = ctx.createLinearGradient(W / 2 - bw2 / 2, 0, W / 2 + bw2 / 2, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.2, 'rgba(10,4,18,0.75)'); gr.addColorStop(0.8, 'rgba(10,4,18,0.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(W / 2 - bw2 / 2, y - 34, bw2, bn.sub ? 82 : 56);
    ctx.textAlign = 'center'; ctx.font = `800 ${COMPACT ? 28 : 34}px "Noto Serif TC",${FONT}`; ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText(bn.s, W / 2, y); ctx.fillStyle = bn.col; ctx.fillText(bn.s, W / 2, y); if (bn.sub) { ctx.font = `600 15px ${FONT}`; ctx.lineWidth = 3; ctx.strokeText(bn.sub, W / 2, y + 28); ctx.fillStyle = '#e8dcc8'; ctx.fillText(bn.sub, W / 2, y + 28); } ctx.globalAlpha = 1; }
  if (g.t < 9 && !COMPACT && !AUTO) { ctx.textAlign = 'center'; ctx.font = `700 15px ${FONT}`; ctx.fillStyle = 'rgba(240,230,210,' + (g.t > 7 ? (9 - g.t) / 2 : 1) * 0.9 + ')'; ctx.strokeText('WASD／方向鍵移動　自動攻擊　擊殺的敵人會化為亡者為你而戰', W / 2, H - 30); ctx.fillText('WASD／方向鍵移動　自動攻擊　擊殺的敵人會化為亡者為你而戰', W / 2, H - 30); }
  else if (g.t < 9 && COMPACT && !AUTO) { ctx.textAlign = 'center'; ctx.font = `700 14px ${FONT}`; ctx.fillStyle = 'rgba(240,230,210,' + (g.t > 7 ? (9 - g.t) / 2 : 1) * 0.9 + ')'; ctx.strokeText('拖曳螢幕移動　自動攻擊', W / 2, H - 120); ctx.fillText('拖曳螢幕移動　自動攻擊', W / 2, H - 120); }
  if (DEBUG) { ctx.textAlign = 'left'; ctx.font = '12px monospace'; ctx.fillStyle = '#9f9'; ctx.fillText(`E${g.E.length} U${g.U.length} fx${g.fx.length} ${PERF.ms.toFixed(1)}ms`, 10, H - 10); }
}
const PERF = { ms: 16, slow: 0 };

// ================= 介面與輸入 =================
function iconCanvas(key, size) {
  const c = document.createElement('canvas'); c.width = c.height = size * 2; c.style.width = c.style.height = size + 'px'; c.className = 'ic'; const g = c.getContext('2d');
  const r = ATLAS.ui[key]; if (r && IMG_OK.ui) g.drawImage(IMG.ui, r[0], r[1], r[2], r[3], 0, 0, size * 2, size * 2); else { g.fillStyle = '#4a2a80'; g.beginPath(); g.arc(size, size, size * 0.8, 0, 7); g.fill(); }
  return c;
}
function show(id) { $('pauseBtn').style.display = (G && G.mode === 'run' && !id) ? '' : 'none'; for (const s of ['title', 'pick', 'end', 'pauseS']) $(s).classList.toggle('on', s === id); }
function renderMeta(box, onBuy) {
  box.innerHTML = '';
  for (const m of META) {
    const lv = SAVE.up[m.id], row = document.createElement('div'); row.className = 'mrow';
    row.appendChild(iconCanvas(m.ic, 44));
    const mid = document.createElement('div'); mid.className = 'mmid';
    let pips = ''; for (let i = 0; i < m.max; i++) pips += `<i class="${i < lv ? 'on' : ''}"></i>`;
    const nx = lv < m.max ? m.d(lv + 1) : '', desc = lv === 0 ? nx : lv >= m.max ? m.d(lv) : `${m.d(lv)} → ${nx}`;
    mid.innerHTML = `<b>${m.n}</b> <span class="pips">${pips}</span><div class="mdesc">${desc}</div>`;
    row.appendChild(mid);
    const b = document.createElement('button'); b.className = 'btn buy';
    if (lv >= m.max) { b.textContent = '已滿級'; b.disabled = true; } else { const c = m.cost[lv]; b.innerHTML = `◆ ${c}`; b.disabled = SAVE.gems < c; b.onclick = () => { if (SAVE.gems >= c) { SAVE.gems -= c; SAVE.up[m.id]++; writeSave(); onBuy(); } }; }
    row.appendChild(b); box.appendChild(row);
  }
}
function showTitle() {
  newDemo(); G.mode = 'lobby';
  const b = SAVE.best; $('bestRow').textContent = SAVE.runs ? `最佳：${mmss(b.time)} ・ 擊殺 ${b.kills.toLocaleString('en-US')} ・ 最多亡者 ${b.undead} ・ 已勝利 ${SAVE.wins} 次` : '尚無紀錄 — 第一次出征，先試試看吧';
  $('gems').textContent = '◆ ' + SAVE.gems; renderMeta($('metaList'), () => showTitle()); show('title');
}
function newDemo() {
  const g = newRun(); g.mode = 'lobby'; g.hero.x = 0; g.hero.y = 0; g.demo = 1;
  for (let i = 0; i < 14; i++) { const t = ['skel', 'goblin', 'wolf', 'ghoul', 'knight', 'imp'][i % 6]; const u = raiseRaw(t, 0, 0, 1, 1, -RISE + 0.01); u.rise = 0; u.ang = i / 14 * PI2; u.orb = 120 + (i % 3) * 38; }
  g.cam.x = 0; g.cam.y = -20; return g;
}
function demoStep(dt) {
  const g = G; g.t += dt; const h = g.hero; h.anim += dt * 0.35; g.offX = W > H * 1.15 ? W * 0.2 : 0;
  for (const u of g.U) { u.anim += dt; u.ang += dt * 0.28 * (150 / u.orb); const tx = Math.cos(u.ang) * u.orb, ty = Math.sin(u.ang) * u.orb * 0.7; u.left = -Math.sin(u.ang) < 0; u.x = tx; u.y = ty; }
  if (!g.fx.length || rand() < 0.04) fx({ k: 'puff', x: (rand() - 0.5) * 300, y: 60 + rand() * 80, vx: 0, vy: -50, t: 0, dur: 1.4, col: '#b78aff', sz: 2.5 });
  for (const f of g.fx) { f.t += dt; f.y += f.vy * dt; if (f.t >= f.dur) f.dead = true; } compact(g.fx);
}
function startRun() { newRun(); G.bot = AUTO; show(null); }
function openPick() {
  const g = G; if (g.pending) return; g.paused = true; g.pending = true;
  const pool = UPG.filter(u => g.up[u.id] < u.max); const opts = [];
  while (opts.length < 3 && pool.length) { const i = Math.floor(rand() * pool.length); opts.push(pool.splice(i, 1)[0]); }
  g.opts = opts;
  if (g.bot) { botPick(); return; }
  const box = $('pickCards'); box.innerHTML = ''; $('pickLv').textContent = `升級！ 等級 ${g.lv}`;
  opts.forEach((o, i) => {
    const c = document.createElement('div'); c.className = 'card'; const lv = g.up[o.id];
    c.appendChild(iconCanvas(o.ic, 58)); const t = document.createElement('div'); t.className = 'ct'; t.innerHTML = `<div class="cn">${o.n}</div><div class="cl">${lv ? `Lv ${lv} → ${lv + 1}` : '新技能'}</div><div class="cd">${o.d(lv + 1)}</div><div class="ck">[${i + 1}]</div>`; c.appendChild(t);
    c.onclick = () => choosePick(i); box.appendChild(c);
  });
  show('pick');
}
function botPick() { const opts = G.opts; let best = opts[0], bp = -1; for (const o of opts) { const p = (BOT_PRI[o.id] || 1) + rand(); if (p > bp) { bp = p; best = o; } } choosePick(opts.indexOf(best)); }
function choosePick(i) {
  const g = G, o = g.opts && g.opts[i]; if (!o || !g.pending) return; g.up[o.id]++; recalc(); if (o.id === 'hp') g.hero.hp = Math.min(g.hero.mhp, g.hero.hp + 25);
  g.pend--; g.pending = false; g.paused = false; g.opts = null; fx({ k: 'ring', x: g.hero.x, y: g.hero.y, t: 0, dur: 0.5, r: 120, col: '#ffe9a0', fill: 1 }); show(null);
  if (g.pend > 0) openPick();
}
function showEnd() {
  const g = G; if (g.ended) return; g.ended = true; g.paused = true;
  const secs = Math.floor(g.t), gems = Math.floor(secs / 10) + Math.floor(g.kills / 20) + g.bossKills * 25 + (g.won ? WIN_BONUS : 0);
  const b = SAVE.best, rec = { time: secs > b.time, kills: g.kills > b.kills, undead: g.maxU > b.undead };
  SAVE.gems += gems; SAVE.runs++; if (g.won) SAVE.wins++; b.time = Math.max(b.time, secs); b.kills = Math.max(b.kills, g.kills); b.undead = Math.max(b.undead, g.maxU); b.lv = Math.max(b.lv, g.lv); writeSave();
  g.summary = { secs, kills: g.kills, maxU: g.maxU, lv: g.lv, gems, won: g.won };
  $('endTitle').textContent = g.won ? '勝利！' : '你倒下了'; $('endTitle').className = 'serif ' + (g.won ? 'win' : 'lose'); $('endSub').textContent = g.won ? '炎魔龍王伏誅，亡者軍團凱旋' : (g.t >= FINAL_T ? '就差一步…炎魔龍王仍在咆哮' : '亡者仍在你的身後等待下一次召喚');
  const tag = k => rec[k] && SAVE.runs > 1 ? ' <em>新紀錄</em>' : '';
  $('endStats').innerHTML = `<div><span>存活時間</span><b>${mmss(secs)}${tag('time')}</b></div><div><span>擊殺數</span><b>${g.kills.toLocaleString('en-US')}${tag('kills')}</b></div><div><span>最多亡者</span><b>${g.maxU}${tag('undead')}</b></div><div><span>等級</span><b>Lv ${g.lv}</b></div>`;
  $('endGems').innerHTML = `獲得魂晶 <b>◆ ${gems}</b>（存活 ${Math.floor(secs / 10)} ＋ 擊殺 ${Math.floor(g.kills / 20)}${g.bossKills ? ` ＋ 首領 ${g.bossKills * 25}` : ''}${g.won ? ` ＋ 勝利 ${WIN_BONUS}` : ''}）　持有 ◆ ${SAVE.gems}`;
  const refresh = () => { $('endGems').innerHTML = `持有 <b>◆ ${SAVE.gems}</b>　— 買下永久升級，下一局更強`; renderMeta($('endMeta'), refresh); };
  renderMeta($('endMeta'), refresh);
  show('end');
}
function pauseToggle(on) { const g = G; if (!g || g.mode !== 'run' || g.over || g.won || g.pending) return; g.paused = on === undefined ? !g.paused : on; show(g.paused ? 'pauseS' : null); }

// 輸入
const KEYS = {};
addEventListener('keydown', e => {
  if (e.repeat && (e.code === 'Space')) return;
  KEYS[e.code] = 1;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  const g = G; if (!g) return;
  if (g.pending && g.opts) { const n = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 }[e.code]; if (n !== undefined) choosePick(n); return; }
  if (g.mode === 'run') { if (e.code === 'Space' || e.code === 'KeyQ' || e.code === 'KeyE') castNova(); if (e.code === 'Escape' || e.code === 'KeyP') pauseToggle(); }
  else if (g.mode === 'lobby' && $('title').classList.contains('on') && (e.code === 'Enter' || e.code === 'Space')) startRun();
});
addEventListener('keyup', e => { KEYS[e.code] = 0; });
addEventListener('blur', () => { for (const k in KEYS) KEYS[k] = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseToggle(true); });
function readKeys() {
  const x = (KEYS.KeyD || KEYS.ArrowRight ? 1 : 0) - (KEYS.KeyA || KEYS.ArrowLeft ? 1 : 0), y = (KEYS.KeyS || KEYS.ArrowDown ? 1 : 0) - (KEYS.KeyW || KEYS.ArrowUp ? 1 : 0);
  if (JOY) { const l = hyp(JOY.dx, JOY.dy); if (l > 8) return { x: JOY.dx / Math.max(l, 56) * (l > 56 ? 1 : l / 56), y: JOY.dy / Math.max(l, 56) * (l > 56 ? 1 : l / 56) }; }
  return { x, y };
}
cv.addEventListener('pointerdown', e => {
  const g = G; if (!g || g.mode !== 'run' || g.paused || g.over) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
  if (hyp(e.clientX - SKBTN.x, e.clientY - SKBTN.y) < SKBTN.r + 14) { castNova(); return; }
  if (!JOY) JOY = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 };
});
cv.addEventListener('pointermove', e => { if (JOY && JOY.id === e.pointerId) { JOY.dx = e.clientX - JOY.ox; JOY.dy = e.clientY - JOY.oy; const l = hyp(JOY.dx, JOY.dy); if (l > 90) { JOY.ox += JOY.dx / l * (l - 90); JOY.oy += JOY.dy / l * (l - 90); JOY.dx = e.clientX - JOY.ox; JOY.dy = e.clientY - JOY.oy; } } });
const endJoy = e => { if (JOY && JOY.id === e.pointerId) JOY = null; };
cv.addEventListener('pointerup', endJoy); cv.addEventListener('pointercancel', endJoy);
cv.addEventListener('contextmenu', e => e.preventDefault());

// 主迴圈
let last = 0, acc = 0, slowT = 0;
function loop(ts) {
  requestAnimationFrame(loop);
  const raw = Math.min(0.1, (ts - last) / 1000 || 0.016); last = ts; const g = G;
  PERF.ms += (raw * 1000 - PERF.ms) * 0.05; if (PERF.ms > 26) slowT += raw; else slowT = Math.max(0, slowT - raw * 0.5); LOW = slowT > 2;
  if (g && g.mode === 'run' && !g.paused) { INPUT = readKeys(); acc += raw * SPEED; let n = 0; const mx = 6 + Math.ceil(SPEED) * 2; while (acc >= 1 / 60 && n < mx) { step(1 / 60); acc -= 1 / 60; n++; } if (n >= mx) acc = 0; }
  else if (g && g.mode === 'lobby') demoStep(raw);
  render();
}
function init() {
  resize(); addEventListener('resize', resize); loadSave();
  $('goBtn').onclick = startRun; $('againBtn').onclick = startRun; $('homeBtn').onclick = showTitle; $('resumeBtn').onclick = () => pauseToggle(false); $('quitBtn').onclick = () => { if (G) { G.over = true; G.ended = false; G.overT = 99; G.timeScale = 1; G.paused = false; } show(null); showEnd(); };
  $('pauseBtn').onclick = () => pauseToggle();
  loadArt(() => { $('load').style.display = 'none'; if (Q.get('start') === '1' || AUTO) startRun(); else showTitle(); });
  requestAnimationFrame(loop);
}
// 測試／除錯入口
window.__pa = { render, get G() { return G; }, get SAVE() { return SAVE; }, step: sec => { const n = Math.round(sec * 60); for (let i = 0; i < n; i++) { if (G.paused || G.pending) { if (G.bot && G.pending) botPick(); else break; } step(1 / 60); if (G.ended) break; } }, startRun, showTitle, openPick, choosePick, castNova, writeSave, loadSave, recalc, raiseRaw, spawnEnemy, ET, UPG, META, setSpeed: v => { SPEED = v; }, resize, showEnd,
  setT: t => { G.t = t; }, addXp: n => { G.xp += n; }, cam: (x, y) => { G.cam.x = x; G.cam.y = y; }, stress: (ne, nu) => { for (let i = 0; i < ne; i++) { const a = rand() * PI2, r = 80 + rand() * 520; spawnEnemy(['goblin', 'wolf', 'skel', 'ghoul', 'knight', 'imp'][i % 6], G.hero.x + Math.cos(a) * r, G.hero.y + Math.sin(a) * r * 0.8); } for (let i = 0; i < nu; i++) { const a = rand() * PI2, r = 40 + rand() * 300; raiseRaw(['skel', 'goblin', 'wolf', 'ghoul', 'knight', 'imp'][i % 6], G.hero.x + Math.cos(a) * r, G.hero.y + Math.sin(a) * r * 0.8, 1, 1, -RISE); } } };
init();
})();
