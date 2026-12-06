// ================= 彈珠破陣（原型 D）=================
// 單檔 Canvas 2D，無建置步驟。存檔 key：proto-d-save-v1
(() => {
'use strict';
const ATLAS = {"hero":{"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536},"tile2":{"5":0,"9":128,"10":256,"11":384,"12":512,"13":640,"14":768,"19":896,"23":1024}};
const ART_BASE = '../assets/art-preview/';
const Q = new URLSearchParams(location.search);
const AUTO = Q.get('auto') === '1', DEBUG = Q.get('debug') === '1';
let SPEED = +(Q.get('speed') || 1) || 1;
const SAVE_KEY = 'proto-d-save-v2', OLD_KEY = 'proto-d-save-v1';
let seed = ((+Q.get('seed')) || (Date.now() ^ (Math.random() * 1e9))) >>> 0;
function rand() { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const rr = (a, b) => a + (b - a) * rand(), ri = (a, b) => Math.floor(rr(a, b + 1)), pick = a => a[Math.floor(rand() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, hyp = Math.hypot, PI2 = Math.PI * 2;
const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('en-US');
const mmss = t => { t = Math.max(0, Math.floor(t)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };

// ================= 場地（邏輯座標，直式）=================
// 寬螢幕（桌機）用 10 欄、較寬的場地；手機用 8 欄。進入頁面時決定一次。
const WIDE = Q.get('wide') ? Q.get('wide') === '1' : (innerWidth / Math.max(1, innerHeight) > 0.8);
const COLS = WIDE ? 10 : 8, WL = 18, FW = WL * 2 + COLS * 63, FH = 960, WR = FW - WL, TOP = 110, LINE = 830, HERO_Y = 884, BOTTOM = 938;

// ================= 美術 =================
const IMG = {}, IMG_OK = {};
const ART_FILES = { hero: 'b5-heroes.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp', tile2: 'pv-tiles.webp' };
const ART_VER = { tile2: 21 };
const artUrl = (n, f) => new URL(ART_BASE + f + '?v=' + (ART_VER[n] || 24), document.baseURI).href;
function loadArt(done) {
  const names = Object.keys(ART_FILES); let pend = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; buildArt(); done(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    const fin = () => { pend--; const el = $('loadBar'); if (el) el.style.width = ((names.length - pend) / names.length * 100) + '%'; if (pend === 0) finish(); };
    im.onload = () => { IMG_OK[n] = im.naturalWidth > 0; fin(); }; im.onerror = () => { IMG_OK[n] = false; fin(); };
    im.src = artUrl(n, ART_FILES[n]);
  }
  setTimeout(() => { if (pend > 0) { pend = 0; finish(); } }, 15000);
}
const SPR = { hero: { src: 'hero', key: 'elf' } };
for (const k in ATLAS.mon) SPR['m' + k] = { src: 'mon', key: k };
function srcOf(sp) { const sm = ATLAS[sp.src][sp.key]; if (!sm) return [null, null]; const n = sp.src === 'mon' ? 'm' + (sm.g + 1) : sp.src; return IMG_OK[n] ? [IMG[n], sm] : [null, sm]; }
const SCACHE = new Map(), AACT = { walk: [16, 8], attack: [48, 6] };
function sprCache(name, px) {
  const q = Math.max(16, Math.round(px / 8) * 8), ck = name + '|' + q; const c0 = SCACHE.get(ck); if (c0) return c0;
  const sp = SPR[name]; if (!sp) return null; const [im, sm] = srcOf(sp); if (!im) return null;
  const k = q / ((sm.hS || 170) * sm.s), fw = Math.ceil(sm.cw * k), fh = Math.ceil(sm.ch * k);
  const cv = document.createElement('canvas'); cv.width = fw * 14; cv.height = fh * 2; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; let col = 0;
  for (const act of ['walk', 'attack']) { const [st, n] = AACT[act]; for (let f = 0; f < n; f++) {
    const i = (sm.d3 ? st * 3 / 4 : st) + n + f, sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
    g.drawImage(im, sx, sy, sm.cw, sm.ch, col * fw, 0, fw, fh); g.save(); g.translate(col * fw + fw, fh); g.scale(-1, 1); g.drawImage(im, sx, sy, sm.cw, sm.ch, 0, 0, fw, fh); g.restore(); col++; } }
  const c = { cv, fw, fh, ax: sm.ax * k, ay: sm.ay * k, q }; SCACHE.set(ck, c); return c;
}
function drawSpr(ctx, name, x, y, h, act, f, left, flash, zpx, alpha) {
  const c = sprCache(name, h * zpx); if (!c) return false;
  const s = h / c.q, col = act === 1 ? 8 + f : f, sy = left ? c.fh : 0, ax = left ? c.fw - c.ax : c.ax;
  const dx = x - ax * s, dy = y - c.ay * s, dw = c.fw * s, dh = c.fh * s;
  if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh);
  if (flash > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, flash * 8); ctx.drawImage(c.cv, col * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh); ctx.globalCompositeOperation = 'source-over'; }
  ctx.globalAlpha = 1; return true;
}
function drawUI(ctx, key, x, y, w, h, a) { const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false; if (a !== undefined) ctx.globalAlpha = a; ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1; return true; }
function tileCanvas(set, key, tint, size) {
  const T = set === 'tile2' ? ATLAS.tile2 : ATLAS.tile, y = T[key], c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  if (y !== undefined && IMG_OK[set]) g.drawImage(IMG[set], 0, y, 128, 128, 0, 0, size, size); else { g.fillStyle = '#2a3a44'; g.fillRect(0, 0, size, size); g.strokeStyle = 'rgba(0,0,0,.3)'; g.strokeRect(0, 0, size, size); }
  if (tint) { g.fillStyle = tint; g.fillRect(0, 0, size, size); } return c;
}
function radial(sz, stops) { const c = document.createElement('canvas'); c.width = c.height = sz; const g = c.getContext('2d'); const gr = g.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2); for (const [o, col] of stops) gr.addColorStop(o, col); g.fillStyle = gr; g.fillRect(0, 0, sz, sz); return c; }
// 每個關卡的地板：沉沒神殿（藍磚＋水）、冰封要塞（雪地＋石板）、熔岩深淵（焦岩＋岩漿）
const STAGE_ART = [
  { floor: ['tile', '22'], edge: ['tile', '3'], tint: 'rgba(10,40,60,0.38)', glow: '#4fe0d0', name: '沉沒神殿' },
  { floor: ['tile2', '10'], edge: ['tile', '4'], tint: 'rgba(30,50,90,0.42)', glow: '#9fd8ff', name: '冰封要塞' },
  { floor: ['tile2', '12'], edge: ['tile2', '13'], tint: 'rgba(40,10,10,0.35)', glow: '#ff9a4a', name: '熔岩深淵' },
];
let FLOORS = [], GLOWS = {}, SHADOW = null;
function buildArt() {
  FLOORS = STAGE_ART.map(s => {
    const c = document.createElement('canvas'); c.width = FW; c.height = FH; const g = c.getContext('2d');
    const fl = tileCanvas(s.floor[0], s.floor[1], s.tint, 72); g.fillStyle = g.createPattern(fl, 'repeat'); g.fillRect(0, 0, FW, FH);
    const ed = tileCanvas(s.edge[0], s.edge[1], 'rgba(0,0,0,0.25)', 72); g.fillStyle = g.createPattern(ed, 'repeat'); g.fillRect(0, 0, FW, TOP + 10);
    let gr = g.createLinearGradient(0, TOP - 30, 0, TOP + 60); gr.addColorStop(0, 'rgba(0,0,0,0.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, TOP - 30, FW, 90);
    gr = g.createLinearGradient(0, LINE - 260, 0, FH); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(0, LINE - 260, FW, FH);
    gr = g.createRadialGradient(FW / 2, FH * 0.45, 120, FW / 2, FH * 0.45, 640); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = gr; g.fillRect(0, 0, FW, FH);
    return c;
  });
  const BC = { basic: '#f2efe6', fire: '#ff7a2a', ice: '#7fe6ff', bolt: '#ffe45a', pierce: '#d8e0ff', split: '#7dff8a', bomb: '#ff4a4a', poison: '#b6ff3a', vamp: '#ff3a7a', heavy: '#ffc86a', steam: '#e0f6ff', plasma: '#ffb0ff', glacier: '#b0f0ff', cluster: '#ff8a4a', plague: '#8aff5a', meteor: '#ff5a1a', orb: '#fff0a0' };
  for (const k in BC) GLOWS[k] = radial(64, [[0, '#ffffff'], [0.22, BC[k]], [0.5, BC[k] + '66'], [1, BC[k] + '00']]);
  GLOWS._col = BC;
  SHADOW = radial(64, [[0, 'rgba(0,0,0,0.55)'], [1, 'rgba(0,0,0,0)']]);
}

// ================= 音效（WebAudio 合成，免音檔）=================
let AC = null, MASTER = null; const SFXT = {};
function audioInit() { if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); MASTER = AC.createGain(); MASTER.gain.value = SAVE.mute ? 0 : 0.5; MASTER.connect(AC.destination); } catch (e) { AC = null; } }
function tone(type, f0, f1, dur, vol, delay) {
  const t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(MASTER); o.start(t); o.stop(t + dur + 0.02);
}
let NOISE = null;
function noise(dur, vol, fq, type, delay) {
  if (!NOISE) { NOISE = AC.createBuffer(1, AC.sampleRate * 0.6, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = AC.currentTime + (delay || 0), s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = NOISE; f.type = type || 'lowpass'; f.frequency.value = fq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(MASTER); s.start(t); s.stop(t + dur + 0.02);
}
function sfx(n, p) {
  if (!AC || SAVE.mute || (G && G.sim)) return; const now = performance.now(); const gap = { hit: 28, wall: 45, kill: 35, fire: 40, zap: 60, boom: 70 }[n] || 0; if (gap && now - (SFXT[n] || 0) < gap) return; SFXT[n] = now;
  try {
    switch (n) {
      case 'hit': tone('triangle', Math.min(1500, 320 + (p || 0) * 9), null, 0.06, 0.07); break;
      case 'crit': tone('square', 900, 1400, 0.08, 0.05); break;
      case 'wall': tone('sine', 190, 150, 0.04, 0.03); break;
      case 'fire': noise(0.05, 0.05, 2400, 'highpass'); tone('sine', 520, 760, 0.05, 0.03); break;
      case 'kill': tone('triangle', 660, 220, 0.11, 0.07); break;
      case 'boom': noise(0.35, 0.22, 700); tone('sine', 120, 50, 0.3, 0.15); break;
      case 'zap': tone('sawtooth', 1200, 300, 0.09, 0.04); break;
      case 'hurt': tone('sawtooth', 220, 70, 0.3, 0.12); noise(0.15, 0.1, 500); break;
      case 'lvl': [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, null, 0.18, 0.08, i * 0.07)); break;
      case 'coin': tone('square', 1320, 1760, 0.06, 0.025); break;
      case 'chest': noise(0.25, 0.1, 1600, 'bandpass'); [784, 988, 1175, 1568, 1976].forEach((f, i) => tone('triangle', f, null, 0.25, 0.07, 0.15 + i * 0.06)); break;
      case 'fusion': tone('sawtooth', 110, 880, 1.0, 0.08); [523, 659, 784, 1047, 1319].forEach((f, i) => tone('triangle', f, null, 0.5, 0.07, 0.9 + i * 0.03)); noise(0.6, 0.15, 1200, 'bandpass', 0.9); break;
      case 'boss': tone('sawtooth', 70, 45, 1.0, 0.18); tone('sawtooth', 73, 48, 1.0, 0.12); noise(0.8, 0.12, 300); break;
      case 'clear': [392, 523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, null, 0.3, 0.09, i * 0.09)); break;
      case 'lose': [392, 330, 262, 196].forEach((f, i) => tone('triangle', f, null, 0.4, 0.09, i * 0.18)); break;
      case 'shield': tone('sine', 1400, 900, 0.07, 0.04); break;
    }
  } catch (e) { }
}

// ================= 彈珠 =================
// 每種特殊彈珠在手上是獨立的一顆；Lv3 時再多一顆
const BALLS = {
  basic: { n: '普通彈珠', ic: 'sk6' },
  fire: { n: '火焰彈', ic: 'sk26', d: l => `命中燃燒 3 秒，每秒造成 ${[40, 60, 85][l - 1]}% 傷害` },
  ice: { n: '冰霜彈', ic: 'sk42', d: l => `命中減速 50%（${[2, 3, 3][l - 1]} 秒）` + (l > 1 ? `，${[0, 15, 30][l - 1]}% 機率冰凍 1 秒` : '') },
  bolt: { n: '雷電彈', ic: 'sk21', d: l => `命中時閃電連鎖 ${l + 1} 個敵人（60% 傷害）` },
  pierce: { n: '穿刺彈', ic: 'sk14', d: l => `穿透敵人不反彈（每趟最多 ${[3, 5, 8][l - 1]} 個），傷害 ×1.2` },
  split: { n: '分裂彈', ic: 'sk7', d: l => `每趟第一次命中分裂出 ${l + 1} 顆小彈珠（50% 傷害）` },
  bomb: { n: '炸彈', ic: 'sk33', d: l => `命中爆炸，範圍 ${[55, 70, 85][l - 1]}、100% 傷害（每 0.5 秒一次）` },
  poison: { n: '劇毒彈', ic: 'sk12', d: l => `命中疊加中毒（最多 ${[5, 8, 12][l - 1]} 層），每層每秒 15% 傷害` },
  vamp: { n: '吸血彈', ic: 'sk27', d: l => `每次命中回復 ${[0.5, 0.8, 1.2][l - 1]} 生命` },
  heavy: { n: '重錘彈', ic: 'sk9', d: l => `體積大、傷害 ×${[2.2, 2.6, 3][l - 1]}，命中把敵人往上擊退` },
};
const SPECIALS = ['fire', 'ice', 'bolt', 'pierce', 'split', 'bomb', 'poison', 'vamp', 'heavy'];
// 融合：同時擁有兩種指定彈珠時，升級選項會出現「融合」
const FUSIONS = [
  { id: 'steam', a: 'fire', b: 'ice', n: '蒸氣爆', ic: 'sk20', d: '每次命中噴出蒸氣：範圍 75 傷害，附帶燃燒與減速' },
  { id: 'plasma', a: 'fire', b: 'bolt', n: '雷炎鏈', ic: 'sk8', d: '閃電連鎖 5 個敵人，被連到的全部燃燒' },
  { id: 'glacier', a: 'ice', b: 'pierce', n: '冰晶長矛', ic: 'sk30', d: '無限穿透、傷害 ×1.8，40% 機率冰凍' },
  { id: 'cluster', a: 'bomb', b: 'split', n: '集束炸彈', ic: 'sk17', d: '命中爆炸並灑出 3 顆會爆炸的子彈' },
  { id: 'plague', a: 'poison', b: 'vamp', n: '瘟疫', ic: 'sk29', d: '中毒上限 20 層、傷害加倍，死亡時毒素擴散；每次命中回復 1 生命' },
  { id: 'meteor', a: 'heavy', b: 'bomb', n: '隕石', ic: 'sk15', d: '巨大彈珠，每次命中大爆炸（範圍 110、傷害 ×3）' },
  { id: 'orb', a: 'bolt', b: 'split', n: '球狀閃電', ic: 'sk31', d: '命中分裂出 3 顆閃電小球，每顆都會連鎖' },
];
const FUS_BY = {}; FUSIONS.forEach(f => FUS_BY[f.id] = f);

// ================= 敵人 =================
const ET = {
  goblin: { n: '哥布林', spr: 'm49', hp: 20, r: 21, h: 52 },
  slime: { n: '史萊姆', spr: 'm9', hp: 24, r: 22, h: 50, split: 1 },
  spider: { n: '毒蛛', spr: 'm27', hp: 14, r: 19, h: 40, fast: 1.3 },
  skel: { n: '骷髏兵', spr: 'm54', hp: 30, r: 21, h: 54 },
  imp: { n: '冰靈', spr: 'm17', hp: 28, r: 21, h: 54, fast: 1.25 },
  yeti: { n: '雪怪', spr: 'm16', hp: 80, r: 28, h: 68 },
  ghoul: { n: '食屍鬼', spr: 'm31', hp: 42, r: 22, h: 58 },
  wolf: { n: '餓狼', spr: 'm8', hp: 24, r: 21, h: 46, fast: 1.35 },
  demon: { n: '惡魔', spr: 'm61', hp: 64, r: 24, h: 64 },
  garg: { n: '石像鬼', spr: 'm22', hp: 56, r: 24, h: 62, armor: 0.3 },
  drake: { n: '火蜥龍', spr: 'm25', hp: 84, r: 27, h: 64 },
  knight: { n: '暗騎士', spr: 'm41', hp: 50, r: 27, h: 70 },
  wyvern: { n: '霜翼龍', spr: 'm23', hp: 56, r: 30, h: 70 },
  bluedrake: { n: '蒼龍', spr: 'm58', hp: 64, r: 30, h: 70 },
  serpent: { n: '深淵海蛇', spr: 'm42', hp: 1800, r: 64, h: 150, boss: 1 },
  colossus: { n: '寒冰巨像', spr: 'm57', hp: 2200, r: 62, h: 168, boss: 2 },
  dragon: { n: '炎魔龍王', spr: 'm43', hp: 4400, r: 74, h: 196, boss: 3 },
};
const ELITE_AB = { shield: '護盾', split: '分裂', spawn: '召喚' };
const STAGES = [
  { pool: ['goblin', 'goblin', 'slime', 'spider', 'skel'], elite: 'knight', eab: 'shield', boss: 'serpent', speed: 19 },
  { pool: ['imp', 'wolf', 'ghoul', 'yeti', 'skel'], elite: 'wyvern', eab: 'split', boss: 'colossus', speed: 23 },
  { pool: ['demon', 'garg', 'ghoul', 'drake', 'wolf'], elite: 'bluedrake', eab: 'spawn', boss: 'dragon', speed: 26 },
];
const WAVES = [{ rows: 3, dens: 0.6 }, { rows: 4, dens: 0.7 }, { rows: 4, dens: 0.76, elites: 1 }, { rows: 5, dens: 0.82, elites: 1 }, { rows: 2, dens: 0.5, boss: 1 }];
const CELL = (WR - WL) / COLS, ROWGAP = 62;
const colX = c => WL + CELL / 2 + c * CELL;
const hpMul = gw => 1 + 0.38 * gw + 0.034 * gw * gw;

// ================= 局內升級 =================
const GEN = [
  { id: 'more', n: '彈珠 +2', ic: 'sk6', max: 8, d: l => `多 2 顆普通彈珠（共 ${4 + l * 2} 顆普通彈珠）` },
  { id: 'dmg', n: '力量', ic: 'sk15', max: 8, d: l => `所有彈珠傷害 +15%（總計 +${l * 15}%）` },
  { id: 'rate', n: '連發', ic: 'sk10', max: 4, d: l => `發射間隔縮短 20%，彈珠更快全部射出` },
  { id: 'spd', n: '疾速', ic: 'sk18', max: 4, d: l => `球速 +12%，每秒命中更多次（總計 +${l * 12}%）` },
  { id: 'hp', n: '堅韌', ic: 'sk24', max: 5, d: l => `最大生命 +25，並立刻回復 25` },
  { id: 'crit', n: '會心', ic: 'sk40', max: 5, d: l => `暴擊率 +8%（暴擊 ×2 傷害，總計 ${l * 8}%）` },
  { id: 'regen', n: '戰地急救', ic: 'sk13', max: 3, d: l => `每清完一波回復 ${l * 8} 生命` },
];
const GEN_BY = {}; GEN.forEach(g => GEN_BY[g.id] = g);
const xpNeed = l => 6 + 5 * l;

// ================= 強化符文（跨局保留，可用金幣強化）=================
const RAR = [{ n: '普通', c: '#d8d8d8', f: 'frame_white', m: 1 }, { n: '優良', c: '#5fe08a', f: 'frame_green', m: 1.6 }, { n: '稀有', c: '#5aa8ff', f: 'frame_blue', m: 2.4 }, { n: '史詩', c: '#c07aff', f: 'frame_purple', m: 3.5 }, { n: '傳說', c: '#ffc23a', f: 'frame_gold', m: 5 }];
// 四大類，每類 3 種符文：顏色與圖示一眼可辨
const CATS = [
  { id: 'atk', n: '攻擊', c: '#ff6a5a', d: '讓彈珠打得更痛、更快' },
  { id: 'ball', n: '彈珠', c: '#4fb8ff', d: '增加彈珠數量、速度或開局特殊彈' },
  { id: 'def', n: '防禦', c: '#5fe08a', d: '增加生命、減傷、回血' },
  { id: 'spec', n: '特殊', c: '#d08aff', d: '金幣、經驗、寶箱運氣' },
];
const CAT_BY = {}; CATS.forEach(c => CAT_BY[c.id] = c);
const M2 = (m, L, a, b) => m * (1 + b * L) * a;
const RUNES = {
  dmg: { cat: 'atk', n: '力量', ic: 'sk15', v: (m, L) => Math.round(M2(m, L, 8, 0.22)), t: v => `彈珠傷害 +${v}%` },
  crit: { cat: 'atk', n: '會心', ic: 'sk23', v: (m, L) => Math.round(M2(m, L, 4, 0.15)), t: v => `暴擊率 +${v}%` },
  rate: { cat: 'atk', n: '連發', ic: 'sk10', v: (m, L) => Math.round(M2(m, L, 8, 0.15)), t: v => `發射速度 +${v}%` },
  balls: { cat: 'ball', n: '彈匣', ic: 'sk29', v: (m, L) => clamp(Math.round(M2(m, L, 0.6, 0.15)), 1, 6), t: v => `開局普通彈珠 +${v}` },
  spd: { cat: 'ball', n: '疾風', ic: 'sk18', v: (m, L) => Math.round(M2(m, L, 3, 0.15)), t: v => `彈珠速度 +${v}%` },
  start: { cat: 'ball', n: '', ic: null, v: (m, L, it) => it.r >= 3 ? 2 : 1, t: (v, it) => `開局自帶「${BALLS[it.ball].n}」${v > 1 ? ' Lv2' : ''}` },
  hp: { cat: 'def', n: '堅韌', ic: 'sk24', v: (m, L) => Math.round(M2(m, L, 14, 0.2)), t: v => `最大生命 +${v}` },
  red: { cat: 'def', n: '護體', ic: 'sk35', v: (m, L) => Math.min(40, Math.round(M2(m, L, 4, 0.1))), t: v => `受到的傷害 −${v}%` },
  regen: { cat: 'def', n: '回春', ic: 'sk13', v: (m, L) => Math.round(M2(m, L, 3, 0.15)), t: v => `每清完一波回復 ${v} 生命` },
  gold: { cat: 'spec', n: '貪婪', ic: 'sk36', v: (m, L) => Math.round(M2(m, L, 10, 0.25)), t: v => `金幣獲得 +${v}%` },
  xp: { cat: 'spec', n: '智慧', ic: 'sk40', v: (m, L) => Math.round(M2(m, L, 8, 0.2)), t: v => `經驗獲得 +${v}%（更快升級）` },
  luck: { cat: 'spec', n: '幸運', ic: 'sk31', v: (m, L) => Math.round(M2(m, L, 4, 0.15)), t: v => `寶箱品質提升機率 +${v}%` },
};
const RUNE_KEYS = Object.keys(RUNES);
const CAPS = { balls: 8, spd: 40, red: 50, rate: 80, crit: 40, luck: 60 };
const MAXLV = 10;
const runeVal = it => RUNES[it.k].v(RAR[it.r].m, it.lv, it);
const runeLine = it => RUNES[it.k].t(runeVal(it), it);
const runeName = it => it.k === 'start' ? BALLS[it.ball].n.replace(/彈$/, '') + '符文' : RUNES[it.k].n + '符文';
const runeIconKey = it => it.k === 'start' ? BALLS[it.ball].ic : RUNES[it.k].ic;
const runeCat = it => CAT_BY[RUNES[it.k].cat];
const upCost = it => Math.round(20 * (it.lv + 1) * (1 + 0.5 * it.r));
const salvage = it => Math.round(15 * (1 + it.r) * (1 + 0.5 * it.lv));
const RW = { dmg: 1.2, crit: 1.6, rate: 0.9, balls: 14, spd: 1, start: 0, hp: 0.6, red: 1.5, regen: 1.5, gold: 0.12, xp: 0.25, luck: 0.15 };
const runePower = it => runeVal(it) * RW[it.k] + (it.k === 'start' ? 12 + it.r * 6 + it.lv * 2 : 0);
// 開放的符文槽：起始 3 格，用金幣解鎖到 6 格
const SLOT_MIN = 3, SLOT_MAX = 6, SLOT_COST = { 3: 250, 4: 600, 5: 1400 };
// 從第 N 關出征：給「出征補給」＝免費的升級選擇次數（約等於正常打到該關的進度）
const PACK = [0, 5, 10];
const CHEST = [{ n: '木製寶箱', odds: [60, 30, 9, 1, 0], fl: 'sepia(.6) saturate(.7) brightness(.95)' }, { n: '白銀寶箱', odds: [10, 45, 35, 9, 1], fl: 'grayscale(1) brightness(1.35) contrast(1.05)' }, { n: '黃金寶箱', odds: [0, 15, 45, 30, 10], fl: 'saturate(1.4) brightness(1.15) drop-shadow(0 0 10px rgba(255,200,60,.9))' }];
function rollRune(tier) {
  const odds = CHEST[tier].odds; let t = 0; for (const o of odds) t += o; let x = Math.random() * t, r = 0; for (; r < 4; r++) { x -= odds[r]; if (x < 0) break; }
  const k = RUNE_KEYS[Math.floor(Math.random() * RUNE_KEYS.length)];
  const it = { id: SAVE.nid++, k, r, lv: 0 };
  if (k === 'start') it.ball = SPECIALS[Math.floor(Math.random() * SPECIALS.length)];
  return it;
}

// ================= 存檔（v2；自動沿用 v1 的金幣與紀錄，舊裝備轉成符文）=================
const defSave = () => ({ v: 2, gold: 0, runes: [], eq: [], slots: SLOT_MIN, nid: 1, unlocked: 1, next: 0, lastFail: -1, best: { stage: 0, wave: 0 }, runs: 0, wins: 0, mute: false, auto: false, migrated: false });
let SAVE = defSave();
function migrateV1(o) {
  const s = defSave(); s.gold = o.gold | 0; s.runs = o.runs | 0; s.wins = o.wins | 0; s.mute = !!o.mute; s.auto = !!o.auto; s.nid = o.nid | 0 || 1; s.best = Object.assign(s.best, o.best || {}); s.migrated = true;
  for (const it of (o.inv || [])) { const r = clamp(it.r | 0, 0, 4), lv = clamp(it.lv | 0, 0, 10); let k = null, ball;
    if (it.s === 'weapon') { k = 'start'; ball = SPECIALS.includes(it.ball) ? it.ball : 'fire'; } else if (it.s === 'armor') k = 'hp'; else k = { balls: 'balls', crit: 'crit', gold: 'gold', rate: 'rate' }[it.k] || 'dmg';
    const n = { id: it.id, k, r, lv }; if (ball) n.ball = ball; s.runes.push(n); }
  const eqIds = Object.values(o.eq || {}).filter(id => s.runes.some(x => x.id === id)); s.eq = eqIds.slice(0, SLOT_MIN);
  for (const r of s.runes) s.nid = Math.max(s.nid, r.id + 1);
  s.unlocked = o.best && o.best.won ? 3 : clamp((o.best ? o.best.stage : 0) + 1, 1, 3); s.next = s.unlocked - 1; return s;
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.v === 2) { const d = defSave(); SAVE = Object.assign(d, s); SAVE.best = Object.assign(d.best, s.best || {}); if (!Array.isArray(SAVE.runes)) SAVE.runes = []; if (!Array.isArray(SAVE.eq)) SAVE.eq = []; SAVE.slots = clamp(SAVE.slots | 0 || SLOT_MIN, SLOT_MIN, SLOT_MAX); SAVE.unlocked = clamp(SAVE.unlocked | 0 || 1, 1, 3); SAVE.next = clamp(SAVE.next | 0, 0, SAVE.unlocked - 1); SAVE.eq = SAVE.eq.filter(id => SAVE.runes.some(r => r.id === id)).slice(0, SAVE.slots); return; } }
    const old = localStorage.getItem(OLD_KEY); if (old) { const o = JSON.parse(old); if (o && o.v === 1) { SAVE = migrateV1(o); writeSave(); return; } }
  } catch (e) { }
  SAVE = defSave();
}
function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { } }
const runeById = id => SAVE.runes.find(i => i.id === id) || null;
const isEq = it => SAVE.eq.includes(it.id);
function equipStats() {
  const o = { dmg: 0, hp: 0, red: 0, balls: 0, crit: 0, gold: 0, rate: 0, spd: 0, regen: 0, xp: 0, luck: 0, balls0: [], };
  const sb = {};
  for (const id of SAVE.eq) { const it = runeById(id); if (!it) continue; if (it.k === 'start') { const lv = runeVal(it); sb[it.ball] = Math.max(sb[it.ball] || 0, lv); } else o[it.k] += runeVal(it); }
  for (const k in CAPS) o[k] = Math.min(CAPS[k], o[k]);
  o.start = sb; return o;
}

// ================= 戰鬥狀態 =================
let G = null;
const HX = FW / 2;
const liveBalls = () => G.B.some(b => !b.dead && !b.mini);
const waveHeal = () => G.gen.regen * 8 + G.eq.regen;
function newRun(stage0) {
  const eq = equipStats(); stage0 = clamp(stage0 | 0, 0, 2);
  G = { mode: 'run', t: 0, stage: 0, wave: -1, rowsLeft: 0, rowT: 0, waveT: 0, waveSpawned: 0, E: [], B: [], P: [], T: [], FB: [], FX: [], hand: [], lv: {}, fused: {}, gen: {}, eq,
    nBasic: 4 + eq.balls, hp: 100 + eq.hp, mhp: 100 + eq.hp, xp: 0, lvl: 1, need: xpNeed(1), pend: 0, aim: -Math.PI / 2, aiming: false, volley: false, fireT: 0, auto: !!SAVE.auto,
    combo: 0, comboT: 0, maxCombo: 0, kills: 0, gold: 0, chests: [], shake: 0, flash: 0, flashCol: '#fff', slow: 0, banner: null, clearT: 0, over: false, won: false, overT: 0, ended: false,
    paused: false, eid: 1, heroAnim: 0, heroCast: 0, heroHurt: 0, botAimT: 0, dmgDealt: 0, bossTimer: 0, stageReached: 1, fusions: [], shots: 0, sim: false, startStage: stage0, cleared: -1, pack: PACK[stage0], packDone: 0 };
  for (const t of SPECIALS) G.lv[t] = 0; for (const g of GEN) G.gen[g.id] = 0;
  for (let i = 0; i < G.nBasic; i++) G.hand.push('basic');
  for (const t in eq.start) { G.lv[t] = eq.start[t]; G.hand.unshift(t); }
  G.pend = G.pack; G.lvl += G.pack; G.need = xpNeed(G.lvl);
  recalc(); startStage(stage0); return G;
}
const SGOLD = [1, 1.5, 2.2];
function recalc() {
  const g = G.gen, eq = G.eq;
  G.s = { dmg: 1 + 0.15 * g.dmg + eq.dmg / 100, crit: 0.05 + 0.08 * g.crit + eq.crit / 100, interval: 0.085 / (1 + 0.2 * g.rate) / (1 + eq.rate / 100), speed: 700 * (FW / 540) * (1 + 0.12 * g.spd) * (1 + eq.spd / 100), red: eq.red / 100, goldMul: (1 + eq.gold / 100) * SGOLD[G.stage], xpMul: 1 + eq.xp / 100 };
}
function startStage(n) { G.stage = n; recalc(); G.wave = -1; G.stageReached = n + 1; banner(`第 ${n + 1} 關　${STAGE_ART[n].name}`, n === 2 ? '最終關卡：擊敗炎魔龍王' : '擊破五波敵人與關卡首領', STAGE_ART[n].glow); startWave(); }
function startWave() {
  if (G.wave >= 0 && G.wave < 4) { const wb = Math.round((8 + 5 * G.stage) * G.s.goldMul); G.gold += wb; text(FW / 2, TOP + 66, `清波獎勵 +${wb}`, '#ffd24a', 15, 1.2, true); }
  G.wave++; (G.marks || (G.marks = [])).push(Math.round(G.t)); const W = WAVES[G.wave]; G.rowsLeft = W.rows; G.rowT = 0.5; G.waveT = 0; G.waveSpawned = 0; G.eliteLeft = W.elites ? (W.elites + (G.wave === 3 && G.stage > 0 ? 1 : 0)) : 0;
  if (W.boss) { spawnBoss(); } else if (G.wave > 0) text(FW / 2, TOP + 40, `第 ${G.wave + 1} 波`, '#e8f6ff', 26, 1.2, true);
}
function gw() { return G.stage * 5 + G.wave; }
function spawnEnemy(type, x, y, o) {
  const tp = ET[type], hm = hpMul(gw()); o = o || {};
  let hp = tp.hp * hm * (o.elite ? 6 : 1) * (o.mini ? 0.35 : 1);
  if (tp.boss) hp = tp.hp;
  const e = { id: G.eid++, t: type, n: tp.n, spr: tp.spr, x, y, r: tp.r * (o.elite ? 1.15 : 1) * (o.mini ? 0.72 : 1), h: tp.h * (o.elite ? 1.2 : 1) * (o.mini ? 0.72 : 1), hp, mhp: hp, left: rand() < 0.5, anim: rand() * 4, flash: 0,
    burn: 0, bdps: 0, pois: 0, pst: 0, pdmg: 0, slow: 0, frz: 0, sh: 0, shMax: 0, shT: 0, elite: !!o.elite, ab: o.ab || null, boss: tp.boss || 0, sp: (tp.fast || 1), spawnT: 4 + rand() * 2, armor: tp.armor || 0,
    split: tp.split && !o.mini ? 1 : 0, mini: !!o.mini, dead: false, plague: 0, born: G.t, kb: 0 };
  if (o.ab === 'shield') { e.shMax = e.mhp * 0.6; e.sh = e.shMax; }
  if (tp.boss) { e.bt = 3; e.home = x; e.bt2 = 6; }
  G.E.push(e); return e;
}
function spawnRow() {
  const st = STAGES[G.stage], W = WAVES[G.wave]; const y = TOP - 46; let n = 0;
  const eliteCols = []; if (G.eliteLeft > 0 && G.rowsLeft === W.rows - 1) { for (let i = 0; i < G.eliteLeft; i++) eliteCols.push(i === 0 ? (COLS >> 1) - 1 + (rand() < 0.5 ? 0 : 1) : (rand() < 0.5 ? 1 : COLS - 2)); G.eliteLeft = 0; }
  for (let c = 0; c < COLS; c++) {
    if (eliteCols.includes(c)) { const ab = G.stage === 2 && rand() < 0.5 ? pick(['shield', 'split', 'spawn']) : st.eab; spawnEnemy(st.elite, colX(c), y, { elite: 1, ab }); n++; continue; }
    if (rand() < (W.dens + G.stage * 0.04) * 8 / COLS) { spawnEnemy(pick(st.pool), colX(c) + rr(-4, 4), y + rr(-4, 4)); n++; }
  }
  if (n === 0) spawnEnemy(pick(st.pool), colX(ri(0, 7)), y);
  G.waveSpawned += n;
}
function spawnBoss() {
  const st = STAGES[G.stage]; const b = spawnEnemy(st.boss, FW / 2, TOP - 90); G.boss = b; G.bossTimer = 0;
  banner(`首領：${b.n}`, ['會不斷召喚史萊姆', '定期張開冰之護盾', '噴吐火球並召喚部下'][b.boss - 1], '#ff8a6a'); sfx('boss'); G.shake = 10;
}
function banner(s, sub, col) { G.banner = { s, sub, col: col || '#ffe9a0', t: 0, dur: 2.6 }; }
function text(x, y, s, col, sz, dur, big) { if (G.T.length > 80 && !big) return; G.T.push({ x, y, s, col, sz, t: 0, dur: dur || 0.7, big }); }
function part(x, y, n, col, spd, life, sz) { for (let i = 0; i < n; i++) { if (G.P.length > 500) return; const a = rand() * PI2, v = spd * (0.3 + rand() * 0.9); G.P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, dur: life * (0.6 + rand() * 0.6), col, sz: sz * (0.6 + rand() * 0.8) }); } }
function fx(o) { if (G.FX.length < 120) G.FX.push(o); }

// ================= 彈珠 =================
const BR = { basic: 7, heavy: 11, meteor: 14, mini: 5 };
function launch(type, ang) {
  const s = G.s, a = ang === undefined ? G.aim : ang, r = BR[type] || 8;
  const b = { x: HX + Math.cos(a) * 26, y: HERO_Y - 30 + Math.sin(a) * 26, vx: Math.cos(a) * s.speed, vy: Math.sin(a) * s.speed, t: type, r, life: 0, lastId: 0, lastT: -1, pierce: 0, splitDone: false, cd: 0, ret: false, mini: false, gone: false, trail: [] };
  b.pierce = type === 'pierce' ? [3, 5, 8][(G.lv.pierce || 1) - 1] : type === 'glacier' ? 9999 : 0;
  G.B.push(b); G.heroCast = 0.18; G.shots++; sfx('fire');
}
function spawnMini(b, n, type, spreadBase) {
  const base = Math.atan2(b.vy, b.vx); const sp = G.s.speed * 0.95;
  for (let i = 0; i < n; i++) { const a = base + (i - (n - 1) / 2) * 0.55 + (spreadBase || 0); G.B.push({ x: b.x, y: b.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: type, r: 5, life: 0, lastId: b.lastId, lastT: G.t, pierce: 0, splitDone: true, cd: 0, ret: false, mini: true, gone: false, trail: [], ttl: 6 }); }
}
function fixVy(b) { const sp = hyp(b.vx, b.vy) || 1, m = 0.2 * sp; if (Math.abs(b.vy) < m) { b.vy = (b.vy < 0 ? -1 : 1) * m; const nx = Math.sqrt(Math.max(0, sp * sp - m * m)); b.vx = (b.vx < 0 ? -1 : 1) * nx; } }
function updBalls(dt) {
  const s = G.s;
  for (const b of G.B) {
    if (b.dead) continue;
    if (b.ret) { const dx = HX - b.x, dy = HERO_Y - 20 - b.y, d = hyp(dx, dy); if (d < 30) { b.dead = true; if (!b.gone) G.hand.push(b.t); G.combo = 0; G.comboT = 0; } else { const v = 1500 * dt; b.x += dx / d * Math.min(d, v); b.y += dy / d * Math.min(d, v); } continue; }
    b.life += dt; if (b.cd > 0) b.cd -= dt; if (b.ttl !== undefined) { b.ttl -= dt; if (b.ttl <= 0) { b.dead = true; continue; } }
    const ghost = b.life > 22; if (ghost && b.vy < 0) b.vy = Math.abs(b.vy);
    // 球速跟著升級即時變化
    const cur = hyp(b.vx, b.vy) || 1, want = s.speed * (b.mini ? 0.95 : 1); b.vx *= want / cur; b.vy *= want / cur;
    if (G.FX.length < 120 && (G.t * 60 | 0) % 2 === 0) { b.trail.push(b.x, b.y); if (b.trail.length > 12) b.trail.splice(0, 2); }
    const steps = Math.max(1, Math.ceil(want * dt / 5)), h = dt / steps;
    for (let k = 0; k < steps && !b.dead && !b.ret; k++) {
      b.x += b.vx * h; b.y += b.vy * h;
      if (b.x < WL + b.r) { b.x = WL + b.r; b.vx = Math.abs(b.vx); sfx('wall'); fixVy(b); }
      else if (b.x > WR - b.r) { b.x = WR - b.r; b.vx = -Math.abs(b.vx); sfx('wall'); fixVy(b); }
      if (b.y < TOP + b.r) { b.y = TOP + b.r; b.vy = Math.abs(b.vy); sfx('wall'); }
      if (b.y > BOTTOM) { if (b.mini) b.dead = true; else { b.ret = true; b.trail.length = 0; } break; }
      if (ghost) continue;
      // 火球可以被打掉
      for (const f of G.FB) { if (f.dead) continue; const dx = b.x - f.x, dy = b.y - f.y; if (dx * dx + dy * dy < (b.r + f.r) ** 2) { f.dead = true; part(f.x, f.y, 10, '#ff9a4a', 160, 0.4, 3); sfx('boom'); text(f.x, f.y - 10, '擊落', '#ffd27a', 16, 0.6); const d = hyp(dx, dy) || 1; const nx = dx / d, ny = dy / d, dot = b.vx * nx + b.vy * ny; if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; } } }
      for (const e of G.E) {
        if (e.dead || e.y < TOP - e.r * 0.6) continue;
        const dx = b.x - e.x, dy = b.y - e.y, rr2 = b.r + e.r; if (dx * dx + dy * dy >= rr2 * rr2) continue;
        if (b.lastId === e.id && G.t - b.lastT < 0.1) continue;
        b.lastId = e.id; b.lastT = G.t; hitEnemy(b, e);
        if (b.pierce > 0) { b.pierce--; continue; }
        const d = Math.sqrt(dx * dx + dy * dy) || 1, nx = dx / d, ny = dy / d, dot = b.vx * nx + b.vy * ny;
        if (dot < 0) { b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny; }
        const j = (rand() - 0.5) * 0.06, c = Math.cos(j), sn = Math.sin(j), vx = b.vx * c - b.vy * sn; b.vy = b.vx * sn + b.vy * c; b.vx = vx;
        b.x = e.x + nx * (rr2 + 0.5); b.y = e.y + ny * (rr2 + 0.5); fixVy(b);
        break;
      }
    }
  }
}

// ================= 傷害 =================
function ballDmg(mul) { const c = rand() < G.s.crit; return [10 * G.s.dmg * mul * (1 + Math.min(0.25, G.combo * 0.015)) * (c ? 2 : 1), c]; }
function dealDmg(e, d, crit, col, quiet) {
  if (e.dead) return; d *= 1 - e.armor;
  if (e.sh > 0) { const a = Math.min(e.sh, d); e.sh -= a; d -= a; e.shT = 0; if (e.sh <= 0) { part(e.x, e.y, 14, '#9fd8ff', 200, 0.5, 3); text(e.x, e.y - e.r - 10, '護盾破碎', '#9fd8ff', 16, 0.8); sfx('boom'); } else sfx('shield'); if (d <= 0) { e.flash = 0.06; return; } }
  e.hp -= d; e.flash = 0.09; G.dmgDealt += d;
  if (!quiet) text(e.x + rr(-8, 8), e.y - e.r * 0.6, String(Math.max(1, Math.round(d))), crit ? '#ffe36a' : (col || '#ffffff'), crit ? 22 : 16, crit ? 0.75 : 0.55);
  if (e.hp <= 0) killEnemy(e);
}
function chain(e, n, d, burn) {
  let cur = e; const hit = [e];
  for (let i = 0; i < n; i++) {
    let best = null, bd = 140 * 140; for (const o of G.E) { if (o.dead || hit.includes(o) || o.y < TOP) continue; const dd = (o.x - cur.x) ** 2 + (o.y - cur.y) ** 2; if (dd < bd) { bd = dd; best = o; } }
    if (!best) break; fx({ k: 'bolt', x1: cur.x, y1: cur.y, x2: best.x, y2: best.y, t: 0, dur: 0.18 }); hit.push(best); cur = best;
    dealDmg(best, d, false, '#fff59a'); if (burn) { best.burn = 3; best.bdps = Math.max(best.bdps, burn); }
  }
  sfx('zap');
}
function blast(x, y, R, d, col, kb) {
  fx({ k: 'ring', x, y, r: R, t: 0, dur: 0.35, col }); part(x, y, 12, col, R * 3, 0.45, 4); sfx('boom'); G.shake = Math.max(G.shake, R > 90 ? 9 : 4);
  for (const o of G.E) { if (o.dead) continue; if (hyp(o.x - x, o.y - y) < R + o.r) { dealDmg(o, d, false, '#ffb070'); if (kb && !o.boss) o.y = Math.max(TOP - 20, o.y - kb); } }
}
function hitEnemy(b, e) {
  const t = b.t, L = G.lv[t] || 1; G.combo++; G.comboT = 1.6; if (G.combo > G.maxCombo) G.maxCombo = G.combo;
  const col = GLOWS._col[t] || '#fff'; part(b.x, b.y, 3, col, 120, 0.3, 2.5);
  let mul = b.mini ? 0.5 : 1; if (t === 'pierce') mul *= 1.2; if (t === 'heavy') mul *= [2.2, 2.6, 3][L - 1]; if (t === 'glacier') mul *= 1.8; if (t === 'meteor') mul *= 3;
  const [d, crit] = ballDmg(mul); dealDmg(e, d, crit); sfx(crit ? 'crit' : 'hit', G.combo);
  if (crit) fx({ k: 'crit', x: b.x, y: b.y, t: 0, dur: 0.25 });
  switch (t) {
    case 'fire': e.burn = 3; e.bdps = Math.max(e.bdps, d * [0.4, 0.6, 0.85][L - 1]); break;
    case 'ice': e.slow = Math.max(e.slow, [2, 3, 3][L - 1]); if (rand() < [0, 0.15, 0.3][L - 1]) e.frz = 1; break;
    case 'bolt': chain(e, L + 1, d * 0.6); break;
    case 'split': if (!b.splitDone && !b.mini) { b.splitDone = true; spawnMini(b, L + 1, 'split'); } break;
    case 'bomb': if (b.cd <= 0) { b.cd = 0.5; blast(e.x, e.y, [55, 70, 85][L - 1], d, '#ff6a4a'); } break;
    case 'poison': e.pois = Math.min([5, 8, 12][L - 1], e.pois + 1); e.pst = 4; e.pdmg = Math.max(e.pdmg, d * 0.15); break;
    case 'vamp': heal([0.5, 0.8, 1.2][L - 1]); break;
    case 'heavy': if (!e.boss) e.y = Math.max(TOP - 20, e.y - 14); G.shake = Math.max(G.shake, 2); break;
    case 'steam': if (b.cd <= 0) { b.cd = 0.25; fx({ k: 'ring', x: e.x, y: e.y, r: 75, t: 0, dur: 0.4, col: '#e0f6ff' }); part(e.x, e.y, 10, '#e8f8ff', 160, 0.6, 5); for (const o of G.E) if (!o.dead && hyp(o.x - e.x, o.y - e.y) < 75 + o.r) { dealDmg(o, d * 0.8, false, '#e0f6ff', o !== e); o.burn = 3; o.bdps = Math.max(o.bdps, d * 0.5); o.slow = Math.max(o.slow, 2); } } break;
    case 'plasma': chain(e, 5, d * 0.7, d * 0.6); e.burn = 3; e.bdps = Math.max(e.bdps, d * 0.6); break;
    case 'glacier': e.slow = Math.max(e.slow, 3); if (rand() < 0.4) e.frz = 1.2; break;
    case 'cluster': if (b.cd <= 0) { b.cd = 0.5; blast(e.x, e.y, 70, d, '#ff8a4a'); if (!b.mini) spawnMini(b, 3, 'clusterm'); } break;
    case 'clusterm': blast(e.x, e.y, 45, d * 1.2, '#ffa060'); b.dead = true; break;
    case 'plague': e.pois = Math.min(20, e.pois + 1); e.pst = 4; e.pdmg = Math.max(e.pdmg, d * 0.3); e.plague = 1; heal(1); break;
    case 'meteor': if (b.cd <= 0) { b.cd = 0.35; blast(e.x, e.y, 110, d * 0.5, '#ff5a1a', 16); } break;
    case 'orb': chain(e, 3, d * 0.6); if (!b.splitDone && !b.mini) { b.splitDone = true; spawnMini(b, 3, 'orbm'); } break;
    case 'orbm': chain(e, 2, d * 0.8); break;
    case 'splitm': break;
  }
}
function heal(n) { if (G.over) return; G.hp = Math.min(G.mhp, G.hp + n); }
function killEnemy(e) {
  if (e.dead) return; e.dead = true; G.kills++;
  const gold = Math.round((e.boss ? 70 : e.elite ? 14 : 1) * G.s.goldMul * (e.mini ? 0.5 : 1)) || (rand() < 0.5 ? 1 : 0); G.gold += gold;
  G.xp += (e.boss ? 25 : e.elite ? 6 : e.mini ? 0.5 : 1) * G.s.xpMul;
  part(e.x, e.y, e.boss ? 40 : e.elite ? 18 : 8, e.boss ? '#ffd27a' : '#ffcf8a', e.boss ? 320 : 180, 0.6, e.boss ? 6 : 3.5);
  fx({ k: 'pop', x: e.x, y: e.y, r: e.r * 1.6, t: 0, dur: 0.3 });
  if (gold > 0 && G.FX.length < 100) fx({ k: 'coin', x: e.x, y: e.y, t: 0, dur: 0.7, n: gold });
  sfx('kill');
  if (e.split) for (const dx of [-14, 14]) { const m = spawnEnemy(e.t, e.x + dx, e.y, { mini: 1 }); m.split = 0; }
  if (e.ab === 'split') for (const dx of [-22, 22]) { const m = spawnEnemy(e.t, clamp(e.x + dx, WL + 20, WR - 20), e.y, {}); m.mhp = m.hp = e.mhp * 0.4; m.r = e.r * 0.85; m.h = e.h * 0.85; }
  if (e.plague && e.pois > 0) for (const o of G.E) if (!o.dead && o !== e && hyp(o.x - e.x, o.y - e.y) < 95) { o.pois = Math.min(20, o.pois + Math.ceil(e.pois / 2)); o.pst = 4; o.pdmg = Math.max(o.pdmg, e.pdmg); o.plague = 1; }
  if (e.elite) { G.chests.push(G.stage === 2 ? 1 : 0); text(e.x, e.y - 30, '獲得寶箱！', '#ffd27a', 22, 1.2, true); fx({ k: 'chest', x: e.x, y: e.y, t: 0, dur: 1.2 }); sfx('chest'); }
  if (e.boss) bossDown(e);
}
function bossDown(e) {
  G.boss = null; G.slow = 1.2; G.flash = 0.5; G.flashCol = '#fff2c0'; G.shake = 16; sfx('clear');
  for (const o of G.E) if (!o.dead && o !== e) { o.dead = true; part(o.x, o.y, 6, '#ffd27a', 160, 0.5, 3); }
  G.FB.length = 0; G.chests.push(G.stage === 2 ? 2 : 1); G.cleared = Math.max(G.cleared, G.stage);
  const bonus = Math.round([50, 100, 160][G.stage] * G.s.goldMul); G.gold += bonus;
  if (G.stage === 2) { G.won = true; G.overT = 0; banner('勝利！', '炎魔龍王倒下了', '#ffe9a0'); G.gold += Math.round(250 * G.s.goldMul); return; }
  banner(`第 ${G.stage + 1} 關 突破！`, `獲得 ${CHEST[1].n}、金幣 +${bonus}，生命回復 30%`, '#ffe9a0'); heal(G.mhp * 0.3); G.clearT = 3.6;
}
function hurt(d, x) {
  if (G.over || G.won) return; d *= 1 - G.s.red; G.hp -= d; G.shake = Math.max(G.shake, 9); G.flash = 0.35; G.flashCol = '#ff3a3a'; G.heroHurt = 0.3; sfx('hurt');
  text(x === undefined ? HX : x, LINE - 16, '-' + Math.round(d), '#ff5a5a', 24, 0.9, true);
  if (G.hp <= 0) { G.hp = 0; G.over = true; G.overT = 0; G.slow = 1.5; sfx('lose'); banner('戰敗', '', '#ff8a8a'); }
}

// ================= 敵人更新 =================
function bossAI(e, dt) {
  const enr = e.hp < e.mhp * 0.35 || G.t - e.born > 60;
  if (enr && !e.enr) { e.enr = 1; banner(`${e.n} 狂暴化`, '', '#ff5a3a'); sfx('boss'); G.shake = 10; }
  e.bt -= dt; e.bt2 -= dt;
  if (e.boss === 1 && e.bt <= 0) { e.bt = enr ? 3.6 : 5.5; for (const dx of [-90, 0, 90]) spawnEnemy('slime', clamp(e.x + dx, WL + 24, WR - 24), e.y + 70, { mini: dx !== 0 ? 1 : 0 }); text(e.x, e.y - e.r, '召喚！', '#c9a0ff', 20, 0.9, true); }
  if (e.boss === 2) {
    if (e.bt <= 0) { e.bt = enr ? 7 : 10; e.shMax = e.mhp * 0.14; e.sh = e.shMax; text(e.x, e.y - e.r - 10, '冰之護盾', '#9fd8ff', 22, 1, true); sfx('shield'); }
    if (e.bt2 <= 0) { e.bt2 = enr ? 5 : 7.5; for (const dx of [-110, 110]) spawnEnemy('imp', clamp(e.x + dx, WL + 24, WR - 24), e.y + 40); }
  }
  if (e.boss === 3) {
    if (e.bt <= 0) { e.bt = enr ? 2.6 : 3.6; const n = enr ? 5 : 3; for (let i = 0; i < n; i++) { const tx = HX + (i - (n - 1) / 2) * 90 + rr(-20, 20), ang = Math.atan2(LINE - e.y, tx - e.x); G.FB.push({ x: e.x, y: e.y + 30, vx: Math.cos(ang) * 105, vy: Math.sin(ang) * 105, r: 15, t: 0 }); } e.cast = 0.5; }
    if (e.bt2 <= 0) { e.bt2 = enr ? 7 : 9.5; for (const c of [1, 3, COLS - 4, COLS - 2]) spawnEnemy(pick(['demon', 'drake', 'garg']), colX(c), TOP - 40); text(e.x, e.y - e.r, '召喚部下！', '#ff9a6a', 20, 0.9, true); }
  }
}
function updEnemies(dt) {
  const st = STAGES[G.stage]; const base = st.speed;
  for (const e of G.E) {
    if (e.dead) continue; e.anim += dt; if (e.flash > 0) e.flash -= dt; if (e.cast > 0) e.cast -= dt;
    if (e.burn > 0) { e.burn -= dt; e.hp -= e.bdps * dt; e.bacc = (e.bacc || 0) + e.bdps * dt; if (e.bacc > 6 || (e.burn <= 0 && e.bacc > 0.5)) { text(e.x, e.y - e.r, Math.round(e.bacc) + '', '#ff9a4a', 13, 0.5); e.bacc = 0; } if (rand() < 0.15) part(e.x + rr(-10, 10), e.y, 1, '#ff8a3a', 40, 0.5, 2.5); if (e.burn <= 0) e.bdps = 0; }
    if (e.pst > 0) { e.pst -= dt; const pd = e.pois * e.pdmg * dt; e.hp -= pd; e.pacc = (e.pacc || 0) + pd; if (e.pacc > 6) { text(e.x, e.y - e.r, Math.round(e.pacc) + '', '#b6ff3a', 13, 0.5); e.pacc = 0; } if (e.pst <= 0) { e.pois = 0; e.pdmg = 0; } }
    if (e.hp <= 0 && !e.dead) { killEnemy(e); continue; }
    if (e.slow > 0) e.slow -= dt; if (e.frz > 0) e.frz -= dt;
    if (e.shMax > 0 && e.sh < e.shMax && !e.boss) { e.shT += dt; if (e.shT > 6) { e.sh = e.shMax; e.shT = 0; sfx('shield'); } }
    const sm = e.frz > 0 ? 0 : e.slow > 0 ? 0.5 : 1;
    if (e.boss) {
      bossAI(e, dt); const stopY = 250 + (G.t - e.born > 55 ? (G.t - e.born - 55) * 9 : 0);
      if (e.y < stopY) e.y += base * 1.6 * sm * dt; e.x += (e.home + Math.sin((G.t - e.born) * 0.45) * 120 - e.x) * Math.min(1, dt * 1.5);
      if (e.y + e.r * 0.6 >= LINE) { e.hitT = (e.hitT || 0) - dt; if (e.hitT <= 0) { e.hitT = 2; hurt(25, e.x); } }
      continue;
    }
    e.y += base * e.sp * sm * dt;
    if (e.ab === 'spawn') { e.spawnT -= dt; if (e.spawnT <= 0) { e.spawnT = 5; const m = spawnEnemy(pick(st.pool), clamp(e.x + rr(-30, 30), WL + 20, WR - 20), e.y + 46, { mini: 1 }); m.split = 0; text(e.x, e.y - e.r, '召喚', '#c9a0ff', 15, 0.6); } }
    if (e.y + e.r * 0.5 >= LINE) { e.dead = true; part(e.x, LINE, 14, '#ff5a5a', 200, 0.5, 4); fx({ k: 'ring', x: e.x, y: LINE, r: 50, t: 0, dur: 0.35, col: '#ff5a5a' }); hurt(e.elite ? 22 : 8 + 5 * G.stage, e.x); }
  }
  // 互相推開（保持隊形，避免疊在一起）
  const E = G.E;
  for (let i = 0; i < E.length; i++) { const a = E[i]; if (a.dead) continue; for (let j = i + 1; j < E.length; j++) { const b = E[j]; if (b.dead) continue; const dx = b.x - a.x, dy = b.y - a.y, md = (a.r + b.r) * 0.92; if (Math.abs(dx) > md || Math.abs(dy) > md) continue; const d2 = dx * dx + dy * dy; if (d2 >= md * md) continue; const d = Math.sqrt(d2) || 0.01, p = (md - d) / d * 0.5;
    if (a.boss) { b.x += dx * p * 2; b.y += dy * p * 2; } else if (b.boss) { a.x -= dx * p * 2; a.y -= dy * p * 2; } else { a.x -= dx * p; a.y -= dy * p * 0.6; b.x += dx * p; b.y += dy * p * 0.6; } } }
  for (const e of E) if (!e.dead) e.x = clamp(e.x, WL + e.r * 0.8, WR - e.r * 0.8);
  for (const f of G.FB) { if (f.dead) continue; f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.y >= LINE) { f.dead = true; part(f.x, LINE, 16, '#ff7a2a', 220, 0.5, 4); fx({ k: 'ring', x: f.x, y: LINE, r: 60, t: 0, dur: 0.35, col: '#ff7a2a' }); hurt(10, f.x); } }
}
function updWaves(dt) {
  if (G.won || G.over) return;
  if (G.clearT > 0) { G.clearT -= dt; if (G.clearT <= 0) { if (waveHeal() > 0) heal(waveHeal()); startStage(G.stage + 1); } return; }
  const W = WAVES[G.wave]; G.waveT += dt;
  if (G.rowsLeft > 0) { G.rowT -= dt; if (G.rowT <= 0) { spawnRow(); G.rowsLeft--; G.rowT = ROWGAP / STAGES[G.stage].speed; } return; }
  if (W.boss) return;
  const alive = G.E.reduce((n, e) => n + (e.dead ? 0 : 1), 0);
  if (alive <= Math.max(2, G.waveSpawned * 0.25) || G.waveT > 34 + W.rows * 4) { if (waveHeal() > 0) heal(waveHeal()); startWave(); }
}

// ================= 發射與瞄準 =================
function clampAim(a) { return clamp(a, -Math.PI + 0.12, -0.12); }
function autoAim() { let best = null; for (const e of G.E) if (!e.dead && e.y > TOP - 10 && (!best || e.y > best.y)) best = e; if (!best) return -Math.PI / 2 + rr(-0.3, 0.3); return clampAim(Math.atan2(best.y - (HERO_Y - 30), best.x - HX) + rr(-0.05, 0.05)); }
// 模擬一條彈道（不含傷害），回傳路徑點與第一個碰到的敵人
function tracePath(a, maxLen, bounces, withEnemies, out) {
  let x = HX + Math.cos(a) * 26, y = HERO_Y - 30 + Math.sin(a) * 26, vx = Math.cos(a), vy = Math.sin(a), len = 0, nb = 0; const r = 7; if (out) { out.length = 0; out.push(x, y); }
  let score = 0, hits = 0; const seen = withEnemies ? new Set() : null;
  while (len < maxLen) {
    x += vx * 6; y += vy * 6; len += 6;
    if (x < WL + r) { x = WL + r; vx = Math.abs(vx); nb++; if (out) out.push(x, y); } else if (x > WR - r) { x = WR - r; vx = -Math.abs(vx); nb++; if (out) out.push(x, y); }
    if (y < TOP + r) { y = TOP + r; vy = Math.abs(vy); nb++; if (out) out.push(x, y); if (withEnemies) score += 1.5; }
    if (y > LINE) break;
    if (withEnemies) {
      for (const e of G.E) { if (e.dead || e.y < TOP - 10) continue; const dx = x - e.x, dy = y - e.y, rr2 = r + e.r; if (dx * dx + dy * dy < rr2 * rr2) { if (!seen.has(e.id)) { seen.add(e.id); hits++; score += 1 + Math.pow(e.y / LINE, 2) * 3 + (e.boss ? 2 : 0) + (e.elite ? 1 : 0); } const d = hyp(dx, dy) || 1, nx = dx / d, ny = dy / d, dot = vx * nx + vy * ny; if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; } x = e.x + nx * (rr2 + 0.5); y = e.y + ny * (rr2 + 0.5); nb++; if (out) out.push(x, y); break; } }
    } else if (out) { let hit = false; for (const e of G.E) { if (e.dead || e.y < TOP - 10) continue; if (hyp(x - e.x, y - e.y) < r + e.r) { hit = true; break; } } if (hit) break; }
    if (nb > bounces) break;
  }
  if (out) out.push(x, y); return score;
}
function botAim() {
  let best = -Math.PI / 2, bs = -1;
  for (let i = 0; i < 30; i++) { const a = -Math.PI + 0.14 + i * (Math.PI - 0.28) / 29 + rr(-0.02, 0.02); const sc = tracePath(a, 1500, 10, true) + rand() * 0.6; if (sc > bs) { bs = sc; best = a; } }
  return best;
}
function updFire(dt) {
  if (G.over || G.won || G.clearT > 0 && G.E.length === 0) return;
  if ((G.auto || G.bot) && G.hand.length && !G.volley) { if (G.bot && !G.botSimple) { G.botAimT -= dt; if (G.botAimT <= 0) { G.aim = botAim(); G.botAimT = 0.4; } } else G.aim = autoAim(); G.volley = true; }
  if (G.volley && G.hand.length) { G.fireT -= dt; while (G.fireT <= 0 && G.hand.length) { launch(G.hand.shift()); G.fireT += G.s.interval; } }
  if (!G.hand.length) { G.volley = false; G.fireT = 0; }
}

// ================= 主更新 =================
function step(dt) {
  const g = G; if (!g || g.mode !== 'run' || g.paused) return;
  if (g.slow > 0) { g.slow -= dt; dt *= 0.3; }
  g.t += dt; g.heroAnim += dt; if (g.heroCast > 0) g.heroCast -= dt; if (g.heroHurt > 0) g.heroHurt -= dt;
  if (g.comboT > 0) { g.comboT -= dt; if (g.comboT <= 0) g.combo = 0; }
  updWaves(dt); updFire(dt); updBalls(dt); updEnemies(dt);
  for (const p of g.P) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.92; p.vy = p.vy * 0.92 + 160 * dt; if (p.t > p.dur) p.dead = true; }
  for (const t of g.T) { t.t += dt; t.y -= (t.big ? 20 : 40) * dt; if (t.t > t.dur) t.dead = true; }
  for (const f of g.FX) { f.t += dt; if (f.t > f.dur) f.dead = true; }
  if (g.banner) { g.banner.t += dt; if (g.banner.t > g.banner.dur) g.banner = null; }
  g.shake *= Math.exp(-8 * dt); g.flash = Math.max(0, g.flash - dt * 1.5);
  const cp = a => { let j = 0; for (let i = 0; i < a.length; i++) if (!a[i].dead) a[j++] = a[i]; a.length = j; };
  cp(g.E); cp(g.B); cp(g.P); cp(g.T); cp(g.FB); cp(g.FX);
  while (g.xp >= g.need && !g.over && !g.won) { g.xp -= g.need; g.lvl++; g.need = xpNeed(g.lvl); g.pend++; }
  if (g.pend > 0 && !g.over && !g.won && !g.pickOpen) openPick();
  if (g.over || g.won) { g.overT += dt; if (g.overT > (g.won ? 1.0 : 0.45) && !g.ended) showResult(); }
}

// ================= 繪製 =================
const cv = $('cv'), ctx = cv.getContext('2d');
let W = 800, H = 600, DPR = 1, S = 1, OX = 0, OY = 0, BG = null;
const FONT = '"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif', SERIF = '"Noto Serif TC","Songti TC",serif';
const PATH = [];
const BTN = { auto: { x: 64, y: 912, w: 104, h: 40 }, pause: { x: FW - 34, y: 30, w: 46, h: 40 } };
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  S = Math.min(W / FW, H / FH); OX = (W - FW * S) / 2; OY = (H - FH * S) / 2; BG = null;
}
function toField(cx, cy) { return [(cx - OX) / S, (cy - OY) / S]; }
function buildBG() { // 場地外：深藍綠底＋放大的關卡地板花紋，與銅框
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * DPR)); c.height = Math.max(1, Math.round(H * DPR)); const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, '#0c1c24'); gr.addColorStop(1, '#06100f'); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  const st = G ? G.stage : 0, fl = FLOORS[st]; if (fl) { g.globalAlpha = 0.16; const k = DPR * Math.max(1.4, S * 1.6); for (let x = 0; x < c.width; x += FW * k) for (let y = 0; y < c.height; y += FH * k) g.drawImage(fl, x, y, FW * k, FH * k); g.globalAlpha = 1; }
  const vg = g.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.3, c.width / 2, c.height / 2, Math.max(c.width, c.height) * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0.2)'); vg.addColorStop(1, 'rgba(0,0,0,0.85)'); g.fillStyle = vg; g.fillRect(0, 0, c.width, c.height);
  BG = { c, st };
}
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function outText(s, x, y, col, sz, w, al, font) { ctx.font = `${w || 800} ${sz}px ${font || FONT}`; ctx.textAlign = al || 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, sz / 5); ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }
function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!BG || BG.st !== (G ? G.stage : 0)) buildBG(); ctx.drawImage(BG.c, 0, 0);
  const g = G; if (!g || !FLOORS.length) return;
  const sh = g.shake > 0.3 ? g.shake : 0, sx = sh ? (Math.random() * 2 - 1) * sh : 0, sy = sh ? (Math.random() * 2 - 1) * sh : 0, Z = S * DPR;
  ctx.setTransform(Z, 0, 0, Z, (OX + sx * S) * DPR, (OY + sy * S) * DPR);
  ctx.save(); rrect(0, 0, FW, FH, 14); ctx.clip();
  ctx.drawImage(FLOORS[g.stage], 0, 0);
  // 側牆
  for (const [x0, x1] of [[0, WL], [WR, FW]]) { const lg = ctx.createLinearGradient(x0, 0, x1, 0); lg.addColorStop(0, '#1a1410'); lg.addColorStop(0.5, '#3a2c1a'); lg.addColorStop(1, '#1a1410'); ctx.fillStyle = lg; ctx.fillRect(x0, TOP - 4, x1 - x0, FH); }
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(WL - 2, TOP - 4, 2, LINE - TOP + 60); ctx.fillRect(WR, TOP - 4, 2, LINE - TOP + 60);
  // 防線
  let danger = 0; for (const e of g.E) if (!e.dead) danger = Math.max(danger, clamp(1 - (LINE - e.y - e.r) / 170, 0, 1));
  for (const f of g.FB) danger = Math.max(danger, clamp(1 - (LINE - f.y) / 170, 0, 1));
  const pulse = danger > 0 ? 0.5 + 0.5 * Math.sin(g.t * 10) : 0;
  ctx.fillStyle = danger > 0 ? `rgba(255,${80 - 60 * pulse},${60},${0.18 + 0.25 * danger * pulse})` : 'rgba(80,220,210,0.08)'; ctx.fillRect(WL, LINE, WR - WL, BOTTOM - LINE);
  ctx.strokeStyle = danger > 0.2 ? `rgba(255,90,70,${0.6 + 0.4 * pulse})` : STAGE_ART[g.stage].glow; ctx.lineWidth = 3; ctx.setLineDash([14, 8]); ctx.lineDashOffset = -g.t * 30; ctx.beginPath(); ctx.moveTo(WL, LINE); ctx.lineTo(WR, LINE); ctx.stroke(); ctx.setLineDash([]);
  // 瞄準線
  const showAim = !g.over && !g.won && g.hand.length > 0 && (g.aiming || (!g.auto && !g.bot && !g.volley));
  if (showAim) { tracePath(g.aim, g.aiming ? 1100 : 300, g.aiming ? 2 : 0, false, PATH); ctx.strokeStyle = g.aiming ? 'rgba(255,240,190,0.85)' : 'rgba(255,240,190,0.35)'; ctx.lineWidth = 3; ctx.setLineDash([2, 10]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PATH[0], PATH[1]); for (let i = 2; i < PATH.length; i += 2) ctx.lineTo(PATH[i], PATH[i + 1]); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt'; }
  // 敵人（從上方 HUD 後面走進場地，不會疊在 HUD 上）
  ctx.save(); ctx.beginPath(); ctx.rect(0, TOP - 4, FW, FH); ctx.clip();
  for (const e of g.E) {
    if (e.dead) continue; const top = e.y - e.r;
    ctx.globalAlpha = 0.6; ctx.drawImage(SHADOW, e.x - e.r * 1.2, e.y + e.r * 0.55, e.r * 2.4, e.r * 0.8); ctx.globalAlpha = 1;
    if (e.elite || e.boss) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45 + 0.2 * Math.sin(g.t * 4); ctx.drawImage(GLOWS[e.boss ? 'meteor' : 'heavy'], e.x - e.r * 1.6, e.y - e.r * 1.4, e.r * 3.2, e.r * 3.2); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    const fr = e.frz > 0 ? 0 : Math.floor(e.anim * (e.slow > 0 ? 5 : 10)) % 8, act = e.cast > 0 ? 1 : 0;
    if (!drawSpr(ctx, e.spr, e.x, e.y + e.r * 0.85, e.h, act, act ? Math.min(5, Math.floor((1 - e.cast / 0.5) * 6)) : fr, e.left, e.flash, Z)) { ctx.fillStyle = e.boss ? '#a03a2a' : e.elite ? '#8a6a2a' : '#5a6a7a'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, PI2); ctx.fill(); }
    if (e.frz > 0) { ctx.fillStyle = 'rgba(160,230,255,0.45)'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 0.95, 0, PI2); ctx.fill(); ctx.strokeStyle = '#e8fbff'; ctx.lineWidth = 2; ctx.stroke(); }
    else if (e.slow > 0) { ctx.strokeStyle = 'rgba(127,230,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(e.x, e.y + e.r * 0.8, e.r, e.r * 0.3, 0, 0, PI2); ctx.stroke(); }
    if (e.burn > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35 + 0.15 * Math.sin(g.t * 20 + e.id); ctx.drawImage(GLOWS.fire, e.x - e.r, e.y - e.r, e.r * 2, e.r * 2); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    if (e.pois > 0) { ctx.fillStyle = '#b6ff3a'; for (let i = 0; i < Math.min(4, e.pois); i++) { const a = g.t * 2 + i * 1.6 + e.id; ctx.beginPath(); ctx.arc(e.x + Math.cos(a) * e.r * 0.7, e.y - e.r * 0.2 + Math.sin(a * 1.3) * e.r * 0.4, 2.5, 0, PI2); ctx.fill(); } }
    if (e.sh > 0) { if (!drawUI(ctx, 'fx_magic_barrier_0', e.x, e.y, e.r * 2.7, e.r * 2.7, 0.55 + 0.15 * Math.sin(g.t * 5))) { ctx.strokeStyle = '#9fd8ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 1.25, 0, PI2); ctx.stroke(); } }
    if (!e.boss && e.y - e.r * 0.3 > TOP) { // 血條＋數字（身體進場後才顯示）
      const bw = Math.max(34, e.r * 1.9), by = e.y + e.r + 6; ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(e.x - bw / 2 - 1, by - 1, bw + 2, 7); ctx.fillStyle = e.elite ? '#ffb040' : '#e8473a'; ctx.fillRect(e.x - bw / 2, by, bw * clamp(e.hp / e.mhp, 0, 1), 5);
      if (e.sh > 0) { ctx.fillStyle = '#9fd8ff'; ctx.fillRect(e.x - bw / 2, by - 3, bw * clamp(e.sh / e.shMax, 0, 1), 2); }
      outText(fmt(Math.max(1, e.hp)), e.x, by + 18, '#ffffff', e.elite ? 14 : 12, 800);
      if (e.elite) outText(`精英・${ELITE_AB[e.ab] || ''}`, e.x, top - 8, '#ffd27a', 12, 700);
    }
  }
  ctx.restore();
  // 火球
  for (const f of g.FB) { ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(GLOWS.fire, f.x - 34, f.y - 34, 68, 68); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = `rgba(255,80,40,${0.5 + 0.4 * Math.sin(f.t * 12)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, 24, 0, PI2); ctx.stroke(); if (!drawUI(ctx, 'fx_projectile_fireball_' + (Math.floor(f.t * 10) % 4), f.x, f.y, 54, 54)) { ctx.fillStyle = '#ff7a2a'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, PI2); ctx.fill(); } }
  // 英雄
  const hx = HX, left = Math.cos(g.aim) < 0;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(hx, HERO_Y + 22, 44, 12, 0, 0, PI2); ctx.fill();
  ctx.strokeStyle = STAGE_ART[g.stage].glow; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(hx, HERO_Y + 22, 40 + Math.sin(g.t * 3) * 3, 11, 0, 0, PI2); ctx.stroke(); ctx.globalAlpha = 1;
  const cast = g.heroCast > 0; if (!drawSpr(ctx, 'hero', hx, HERO_Y + 24, 92, cast ? 1 : 0, cast ? Math.min(5, Math.floor((1 - g.heroCast / 0.18) * 6)) : Math.floor(g.heroAnim * 4) % 8, left, g.heroHurt > 0 ? g.heroHurt : 0, Z)) { ctx.fillStyle = '#4a8a7a'; ctx.beginPath(); ctx.arc(hx, HERO_Y - 10, 24, 0, PI2); ctx.fill(); }
  // 彈珠
  ctx.globalCompositeOperation = 'lighter';
  for (const b of g.B) {
    const gl = GLOWS[b.t] || GLOWS[b.t.replace(/m$/, '')] || GLOWS.basic;
    if (b.trail.length >= 4) { ctx.strokeStyle = (GLOWS._col[b.t] || GLOWS._col[b.t.replace(/m$/, '')] || '#fff') + '55'; ctx.lineWidth = b.r * 1.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(b.trail[0], b.trail[1]); for (let i = 2; i < b.trail.length; i += 2) ctx.lineTo(b.trail[i], b.trail[i + 1]); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.lineCap = 'butt'; }
    const s = b.r * (b.ret ? 2.2 : 3.4); ctx.globalAlpha = b.ret ? 0.5 : 1; ctx.drawImage(gl, b.x - s, b.y - s, s * 2, s * 2); ctx.globalAlpha = 1;
  }
  ctx.globalCompositeOperation = 'source-over';
  for (const b of g.B) { if (b.ret) continue; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.55, 0, PI2); ctx.fill(); if (FUS_BY[b.t]) { ctx.strokeStyle = '#ffe9a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 2.5, 0, PI2); ctx.stroke(); } }
  // 特效
  for (const f of g.FX) {
    const p = f.t / f.dur;
    if (f.k === 'ring') { ctx.globalAlpha = 1 - p; ctx.strokeStyle = f.col; ctx.lineWidth = 6 * (1 - p) + 1; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.3 + 0.7 * Math.sqrt(p)), 0, PI2); ctx.stroke(); ctx.globalAlpha = (1 - p) * 0.25; ctx.fillStyle = f.col; ctx.fill(); ctx.globalAlpha = 1; }
    else if (f.k === 'pop') { ctx.globalAlpha = 1 - p; ctx.strokeStyle = '#fff2c0'; ctx.lineWidth = 3 * (1 - p) + 1; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (0.4 + p), 0, PI2); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 'bolt') { ctx.globalAlpha = 1 - p; ctx.strokeStyle = '#fff59a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x1, f.y1); const n = 5; for (let i = 1; i < n; i++) { const q = i / n; ctx.lineTo(f.x1 + (f.x2 - f.x1) * q + (Math.random() - 0.5) * 18, f.y1 + (f.y2 - f.y1) * q + (Math.random() - 0.5) * 18); } ctx.lineTo(f.x2, f.y2); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (f.k === 'crit') { drawUI(ctx, 'fx_crit_flash_' + Math.min(2, Math.floor(p * 3)), f.x, f.y, 52, 52, 1 - p * 0.5); }
    else if (f.k === 'coin') { const tx = FW - 92, ty = 30, q = p * p; const x = f.x + (tx - f.x) * q, y = f.y + (ty - f.y) * q - Math.sin(p * Math.PI) * 60; if (!drawUI(ctx, 'gold_hud', x, y, 16, 16)) { ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.arc(x, y, 6, 0, PI2); ctx.fill(); } }
    else if (f.k === 'chest') { const s = 46 + Math.sin(p * Math.PI) * 18; drawUI(ctx, 'fx_loot_glow_' + (Math.floor(g.t * 12) % 4), f.x, f.y - 40 - p * 40, 40, 120, 1 - p); drawUI(ctx, 'icon_mall', f.x, f.y - p * 50, s, s, 1 - p * p); }
  }
  for (const p of g.P) { ctx.globalAlpha = 1 - p.t / p.dur; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * (1 - 0.5 * p.t / p.dur), 0, PI2); ctx.fill(); } ctx.globalAlpha = 1;
  for (const t of g.T) { const p = t.t / t.dur, sc = t.t < 0.08 ? 1 + (0.08 - t.t) * 8 : 1; ctx.globalAlpha = p > 0.7 ? (1 - p) / 0.3 : 1; outText(t.s, t.x, t.y, t.col, t.sz * sc); } ctx.globalAlpha = 1;
  ctx.restore();
  drawHUD(g);
  // 銅框
  ctx.strokeStyle = '#000'; ctx.lineWidth = 8; rrect(-2, -2, FW + 4, FH + 4, 16); ctx.stroke();
  const fg = ctx.createLinearGradient(0, 0, FW, FH); fg.addColorStop(0, '#e6c27a'); fg.addColorStop(0.5, '#8a6a32'); fg.addColorStop(1, '#e6c27a'); ctx.strokeStyle = fg; ctx.lineWidth = 3; rrect(0, 0, FW, FH, 14); ctx.stroke();
  if (g.flash > 0) { ctx.globalAlpha = Math.min(0.45, g.flash); ctx.fillStyle = g.flashCol; ctx.fillRect(0, 0, FW, FH); ctx.globalAlpha = 1; }
  if (g.fusing) drawFusion(g);
}
function drawHUD(g) {
  // 上方橫條
  const tg = ctx.createLinearGradient(0, 0, 0, TOP - 8); tg.addColorStop(0, '#08141a'); tg.addColorStop(1, '#0e1e24'); ctx.fillStyle = tg; ctx.fillRect(0, 0, FW, TOP - 8);
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(0, TOP - 10, FW, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, TOP - 8, FW, 8); ctx.fillStyle = '#7fe6c8'; ctx.fillRect(0, TOP - 8, FW * clamp(g.xp / g.need, 0, 1), 8);
  outText(`第 ${g.stage + 1} 關`, 18, 32, '#ffe9a0', 20, 800, 'left', SERIF); outText(g.wave >= 4 ? '首領戰' : `第 ${Math.max(1, g.wave + 1)} / 4 波`, 18, 58, '#cfe8e8', 14, 700, 'left');
  outText(`Lv ${g.lvl}`, 150, 32, '#7fe6c8', 18, 800, 'left'); outText(`擊殺 ${g.kills}`, 150, 58, '#cfe8e8', 14, 700, 'left');
  if (!drawUI(ctx, 'gold_hud', FW - 120, 30, 24, 24)) { ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.arc(FW - 120, 30, 10, 0, PI2); ctx.fill(); }
  outText(fmt(g.gold), FW - 104, 38, '#ffd24a', 20, 800, 'left');
  if (g.chests.length) { drawUI(ctx, 'icon_mall', FW - 120, 54, 20, 20); outText('×' + g.chests.length, FW - 104, 60, '#ffe9a0', 14, 800, 'left'); }
  { const b = BTN.pause; ctx.fillStyle = 'rgba(255,255,255,0.08)'; rrect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 8); ctx.fill(); ctx.fillStyle = '#e6c27a'; ctx.fillRect(b.x - 7, b.y - 9, 5, 18); ctx.fillRect(b.x + 2, b.y - 9, 5, 18); }
  // 首領血條（放在上方 HUD 內，不遮住場地）
  const bo = g.boss; if (bo && !bo.dead) { const w = FW - 80, y = 68, h = 18; ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(40 - 2, y - 2, w + 4, h + 4); const bg = ctx.createLinearGradient(0, y, 0, y + h); bg.addColorStop(0, '#ff8a5a'); bg.addColorStop(1, '#a0281a'); ctx.fillStyle = bg; ctx.fillRect(40, y, w * clamp(bo.hp / bo.mhp, 0, 1), h); if (bo.sh > 0) { ctx.fillStyle = 'rgba(160,220,255,0.9)'; ctx.fillRect(40, y, w * clamp(bo.sh / bo.mhp, 0, 1), 6); } outText(`${bo.n}　${fmt(Math.max(0, bo.hp))}`, FW / 2, y + 14, '#fff', 13, 800); }
  // 連擊（彈珠飛回手上就歸零，所以是「這一圈」的連擊）
  if (g.combo >= 4) { const c = g.combo, col = c >= 40 ? '#ff6ad0' : c >= 25 ? '#ff8a3a' : c >= 12 ? '#ffd24a' : '#ffffff', pop = 1 + Math.max(0, g.comboT - 1.45) * 2.5; ctx.save(); ctx.globalAlpha = 0.85; ctx.translate(FW / 2, LINE - 110); ctx.scale(pop, pop); outText(`${c} 連擊`, 0, 0, col, c >= 12 ? 30 : 24, 900, 'center', SERIF); ctx.restore(); }
  // 下方：生命、自動、手上彈珠
  const hw = 220, hy = BOTTOM + 6; ctx.fillStyle = 'rgba(0,0,0,0.7)'; rrect(HX - hw / 2 - 2, hy - 2, hw + 4, 16, 5); ctx.fill(); const hf = clamp(g.hp / g.mhp, 0, 1); ctx.fillStyle = hf < 0.3 ? '#ff4a4a' : '#4fd88a'; rrect(HX - hw / 2, hy, hw * hf, 12, 4); ctx.fill(); outText(`${Math.ceil(g.hp)} / ${Math.round(g.mhp)}`, HX, hy + 11, '#fff', 12, 800);
  { const b = BTN.auto, on = g.auto; ctx.fillStyle = on ? 'rgba(80,220,180,0.25)' : 'rgba(255,255,255,0.08)'; rrect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 10); ctx.fill(); ctx.strokeStyle = on ? '#7fe6c8' : '#6a5a40'; ctx.lineWidth = 2; ctx.stroke(); outText(on ? '自動 開' : '自動 關', b.x, b.y + 6, on ? '#bff8e8' : '#cfc0a0', 16, 800); }
  { const total = g.hand.length + g.B.filter(b => !b.mini).length; const x = FW - 64, y = 912; ctx.fillStyle = 'rgba(255,255,255,0.08)'; rrect(x - 52, y - 20, 104, 40, 10); ctx.fill(); ctx.drawImage(GLOWS.basic, x - 46, y - 12, 24, 24); outText(`${g.hand.length}/${total}`, x + 10, y + 6, '#fff', 16, 800); }
  if (g.banner && !g.fusing) { const b = g.banner, p = b.t / b.dur, a = p < 0.1 ? p / 0.1 : p > 0.8 ? (1 - p) / 0.2 : 1, y = FH * 0.42; ctx.globalAlpha = a; const gr = ctx.createLinearGradient(0, 0, FW, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.2, 'rgba(6,16,20,0.85)'); gr.addColorStop(0.8, 'rgba(6,16,20,0.85)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(0, y - 44, FW, b.sub ? 90 : 64); outText(b.s, FW / 2, y, b.col, 34, 900, 'center', SERIF); if (b.sub) outText(b.sub, FW / 2, y + 30, '#e8f0f0', 15, 600); ctx.globalAlpha = 1; }
  if (g.t < 6 && !g.bot && g.stage === 0 && g.wave <= 0) outText('按住拖曳瞄準，放開發射', FW / 2, LINE - 40, `rgba(255,240,200,${g.t > 4 ? (6 - g.t) / 2 : 1})`, 18, 800);
}
function drawFusion(g) {
  const f = g.fusing, p = clamp(f.t / f.dur, 0, 1); ctx.fillStyle = `rgba(4,8,12,${Math.min(0.75, p * 3)})`; ctx.fillRect(0, 0, FW, FH);
  const cx = FW / 2, cy = FH * 0.42, ang = p * 14, rad = 120 * Math.max(0, 1 - p / 0.6);
  ctx.globalCompositeOperation = 'lighter';
  if (p < 0.62) { for (const [t, o] of [[f.a, 0], [f.b, Math.PI]]) { const x = cx + Math.cos(ang + o) * rad, y = cy + Math.sin(ang + o) * rad * 0.6; ctx.drawImage(GLOWS[t], x - 40, y - 40, 80, 80); } }
  else { const q = (p - 0.62) / 0.38, s = 80 + Math.sin(Math.min(1, q * 2) * Math.PI) * 160 + q * 40; ctx.globalAlpha = 1; ctx.drawImage(GLOWS[f.id], cx - s, cy - s, s * 2, s * 2); ctx.globalAlpha = Math.max(0, 1 - q * 2); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, FW, FH); ctx.globalAlpha = 1; }
  ctx.globalCompositeOperation = 'source-over';
  if (p > 0.62) { const F = FUS_BY[f.id]; outText('融合！', cx, cy - 120, '#ffe9a0', 44, 900, 'center', SERIF); outText(F.n, cx, cy + 110, '#ffffff', 34, 900, 'center', SERIF); outText(F.d, cx, cy + 145, '#cfe8e8', 15, 600); outText(`${BALLS[f.a].n} ＋ ${BALLS[f.b].n}`, cx, cy + 172, '#9fb8b8', 13, 600); }
}

// ================= 介面 =================
const OV = $('ov');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function icon(key, size, filter, frame) { // 圖示畫成 dataURL（快取）
  const ck = key + '|' + size + '|' + (frame || ''); if (icon.c[ck]) return icon.c[ck];
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  let ok = false; if (frame) drawUI(g, frame, size / 2, size / 2, size, size);
  const bi = BALLS[key] || FUS_BY[key];
  if (bi) { g.drawImage(GLOWS[key], 0, 0, size, size); ok = true; if (size >= 40) { g.globalAlpha = 0.95; drawUI(g, bi.ic, size / 2, size / 2, size * 0.56, size * 0.56); g.globalAlpha = 1; } }
  else ok = drawUI(g, key, size / 2, size / 2, size * (frame ? 0.72 : 1), size * (frame ? 0.72 : 1));
  if (!ok) { g.fillStyle = '#3a4a50'; g.beginPath(); g.arc(size / 2, size / 2, size * 0.36, 0, PI2); g.fill(); }
  return (icon.c[ck] = c.toDataURL());
}
icon.c = {};
function runeIcon(it, size) {
  const ck = 'R' + it.k + (it.ball || '') + it.r + '|' + size; if (icon.c[ck]) return icon.c[ck];
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), cat = runeCat(it);
  const gr = g.createRadialGradient(size / 2, size * 0.4, 2, size / 2, size / 2, size * 0.6); gr.addColorStop(0, cat.c); gr.addColorStop(1, '#0a1214'); g.fillStyle = gr; g.globalAlpha = 0.85; rrectOn(g, size * 0.1, size * 0.1, size * 0.8, size * 0.8, size * 0.2); g.fill(); g.globalAlpha = 1;
  if (!drawUI(g, runeIconKey(it), size / 2, size / 2, size * 0.56, size * 0.56)) { g.fillStyle = '#fff'; g.beginPath(); g.arc(size / 2, size / 2, size * 0.2, 0, PI2); g.fill(); }
  drawUI(g, RAR[it.r].f, size / 2, size / 2, size, size);
  return (icon.c[ck] = c.toDataURL());
}
function rrectOn(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

function show(html, cls) { OV.className = 'ov show ' + (cls || ''); OV.innerHTML = html; OV.scrollTop = 0; }
function hide() { OV.className = 'ov'; OV.innerHTML = ''; }

// ---------- 升級選擇 ----------
function owned() { return SPECIALS.filter(t => G.lv[t] > 0); }
function pickOptions() {
  const g = G, o = [], fus = [], neu = [], up = [], gen = [];
  for (const F of FUSIONS) if (g.lv[F.a] > 0 && g.lv[F.b] > 0 && !g.fused[F.id]) fus.push({ k: 'fus', id: F.id });
  const own = owned(); if (own.length + Object.keys(g.fused).length < 5) for (const t of SPECIALS) if (g.lv[t] === 0) neu.push({ k: 'new', id: t });
  for (const t of own) if (g.lv[t] < 3) up.push({ k: 'up', id: t });
  for (const q of GEN) if (g.gen[q.id] < q.max) gen.push({ k: 'gen', id: q.id });
  const sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  sh(fus); sh(neu); sh(up); sh(gen);
  { const partner = t => FUSIONS.some(F => (F.a === t && g.lv[F.b] > 0) || (F.b === t && g.lv[F.a] > 0)); const pi = neu.findIndex(x => partner(x.id)); if (pi > 0 && rand() < 0.7) neu.unshift(neu.splice(pi, 1)[0]); }
  if (fus.length) o.push(fus.shift());
  const pool = [];
  // 前幾級多給新彈珠，讓玩家盡快湊融合
  if (neu.length && (own.length < 2 || rand() < 0.6)) pool.push(neu.shift());
  if (up.length && rand() < 0.7) pool.push(up.shift());
  const rest = sh([...neu.slice(0, 2), ...up.slice(0, 2), ...gen.slice(0, 4)]);
  for (const x of [...pool, ...rest]) { if (o.length >= 3) break; if (!o.some(y => y.k === x.k && y.id === x.id)) o.push(x); }
  if (!o.length) o.push({ k: 'heal' });
  return o;
}
function optInfo(op) {
  const g = G;
  if (op.k === 'fus') { const F = FUS_BY[op.id]; return { tag: '融合', cls: 'fus', ic: op.id, t: F.n, d: F.d + `<br><small>消耗 ${BALLS[F.a].n} ＋ ${BALLS[F.b].n}</small>` }; }
  if (op.k === 'new') return { tag: '新彈珠', cls: 'new', ic: op.id, t: BALLS[op.id].n, d: BALLS[op.id].d(1) + combosHint(op.id) };
  if (op.k === 'up') { const L = g.lv[op.id] + 1; return { tag: `升級 Lv${L}`, cls: 'up', ic: op.id, t: BALLS[op.id].n, d: BALLS[op.id].d(L) + (L === 3 ? '<br><b>Lv3：再多一顆！</b>' : '') }; }
  if (op.k === 'gen') { const q = GEN_BY[op.id], L = g.gen[op.id] + 1; return { tag: `強化 ${L}/${q.max}`, cls: 'gen', ic: q.ic, t: q.n, d: q.d(L) }; }
  return { tag: '補給', cls: 'gen', ic: 'sk13', t: '急救', d: '回復 30 生命' };
}
function combosHint(t) { const f = FUSIONS.filter(F => F.a === t || F.b === t).map(F => { const o = F.a === t ? F.b : F.a; return (G.lv[o] > 0 ? '<b>' : '') + BALLS[o].n + (G.lv[o] > 0 ? '</b>' : ''); }); return f.length ? `<br><small>可融合：${f.join('、')}</small>` : ''; }
let PICKS = null;
function openPick() {
  const g = G; g.pickOpen = true; g.aiming = false; PICKS = pickOptions();
  if (g.sim || g.bot && SPEED > 3) return; // 由 bot 處理
  sfx('lvl');
  const cards = PICKS.map((op, i) => { const f = optInfo(op); return `<button class="card ${f.cls}" data-i="${i}"><span class="tag">${f.tag}</span><img src="${icon(f.ic, 72)}" alt=""><b class="ct">${f.t}</b><span class="cd">${f.d}</span><span class="key">${i + 1}</span></button>`; }).join('');
  show(`<div class="pick"><h2>${g.packDone < g.pack ? `出征補給 <small>${g.packDone + 1} / ${g.pack}</small>` : `升級！ <small>Lv ${g.lvl - g.pend + 1}</small>`}</h2>${g.packDone < g.pack && g.packDone === 0 ? `<p class="packnote">從第 ${g.stage + 1} 關出征：先免費選 ${g.pack} 個強化</p>` : ''}<div class="cards">${cards}</div>${handLine()}</div>`, 'dim');
  OV.querySelectorAll('.card').forEach(b => b.onclick = () => choose(+b.dataset.i));
  if (g.bot) setTimeout(() => { if (G === g && g.pickOpen) choose(botPick(PICKS)); }, 700);
}
function handLine() {
  const own = [...owned().map(t => `<span><img src="${icon(t, 22)}">${BALLS[t].n} Lv${G.lv[t]}</span>`), ...Object.keys(G.fused).map(id => `<span class="f"><img src="${icon(id, 22)}">${FUS_BY[id].n}</span>`)];
  return `<div class="hl">普通彈珠 ×${G.nBasic}　${own.join('')}</div>`;
}
function botPick(ops) {
  const sc = op => op.k === 'fus' ? 100 : op.k === 'new' ? (owned().length < 3 ? 60 : 25) : op.k === 'up' ? 45 : op.k === 'gen' ? ({ dmg: 40, more: 38, rate: 30, spd: 28, crit: 26, hp: G.hp < G.mhp * 0.5 ? 50 : 18, regen: 15 }[op.id]) : 10;
  let bi = 0; ops.forEach((op, i) => { if (sc(op) + rand() * 8 > sc(ops[bi]) + rand() * 8) bi = i; }); return bi;
}
function choose(i) {
  const g = G; if (!g || !g.pickOpen || !PICKS || !PICKS[i]) return; const op = PICKS[i]; PICKS = null;
  if (op.k === 'new') { g.lv[op.id] = 1; g.hand.push(op.id); }
  else if (op.k === 'up') { g.lv[op.id]++; if (g.lv[op.id] === 3) g.hand.push(op.id); }
  else if (op.k === 'gen') { g.gen[op.id]++; if (op.id === 'more') { g.nBasic += 2; g.hand.push('basic', 'basic'); } if (op.id === 'hp') { g.mhp += 25; g.hp += 25; } recalc(); }
  else if (op.k === 'heal') heal(30);
  else if (op.k === 'fus') fuse(op.id);
  g.pend--; if (g.packDone < g.pack) g.packDone++; g.pickOpen = false; if (!g.sim) hide();
}
function fuse(id) {
  const g = G, F = FUS_BY[id]; let ca = 0, cb = 0;
  g.hand = g.hand.filter(t => { if (t === F.a) { ca++; return false; } if (t === F.b) { cb++; return false; } return true; });
  for (const b of g.B) if (!b.mini && (b.t === F.a || b.t === F.b)) { if (b.t === F.a) ca++; else cb++; b.dead = true; }
  g.lv[F.a] = -1; g.lv[F.b] = -1; g.fused[id] = 1; g.fusions.push(id);
  const n = Math.max(1, ca, cb); for (let i = 0; i < n; i++) g.hand.push(id);
  if (!g.sim) { g.fusing = { a: F.a, b: F.b, id, t: 0, dur: 2.4 }; sfx('fusion'); }
}

// ---------- 結算 ----------
let REVEAL = null;
function showResult() {
  const g = G; if (g.ended) return; g.ended = true; g.aiming = false;
  const lk = g.eq.luck / 100;
  const loot = g.chests.map(t0 => { const t = (t0 < 2 && Math.random() < lk) ? t0 + 1 : t0; return { tier: t, up: t !== t0, it: rollRune(t) }; });
  SAVE.gold += g.gold; SAVE.runs++; if (g.won) SAVE.wins++;
  const before = SAVE.unlocked; if (g.cleared >= 0) SAVE.unlocked = Math.max(SAVE.unlocked, Math.min(3, g.cleared + 2)); if (g.won) SAVE.unlocked = 3; g.newUnlock = SAVE.unlocked > before ? SAVE.unlocked - 1 : -1;
  SAVE.next = clamp(g.won ? 2 : g.stage, 0, SAVE.unlocked - 1); SAVE.lastFail = g.won ? -1 : g.stage;
  const reach = g.stage * 5 + Math.max(0, g.wave); if (reach > SAVE.best.stage * 5 + SAVE.best.wave || g.won) SAVE.best = { stage: g.stage, wave: Math.max(0, g.wave), won: g.won || SAVE.best.won };
  for (const L of loot) { SAVE.runes.push(L.it); if (SAVE.eq.length < SAVE.slots) { SAVE.eq.push(L.it.id); L.eq = true; } }
  writeSave(); g.loot = loot;
  if (g.sim) return;
  const st = [['到達', g.won ? '全破！' : `第 ${g.stage + 1} 關・${g.wave >= 4 ? '首領' : '第 ' + (g.wave + 1) + ' 波'}`], ['時間', mmss(g.t)], ['擊殺', fmt(g.kills)], ['最高連擊', fmt(g.maxCombo)], ['總傷害', fmt(g.dmgDealt)], ['等級', 'Lv ' + g.lvl]];
  show(`<div class="res ${g.won ? 'win' : 'lose'}"><h1>${g.won ? '勝利' : '戰敗'}</h1><p class="sub">${g.won ? '炎魔龍王倒下了！' : '帶著符文回營地強化，再來一次'}</p>
  <div class="stats">${st.map(s => `<div><small>${s[0]}</small><b>${s[1]}</b></div>`).join('')}</div>
  <div class="goldline"><img src="${icon('gold_hud', 28)}"> +${fmt(g.gold)} 金幣</div>
  ${g.newUnlock >= 0 ? `<div class="unlock">解鎖新關卡：第 ${g.newUnlock + 1} 關「${STAGE_ART[g.newUnlock].name}」</div>` : ''}
  <h3>${loot.length ? `符文寶箱 ×${loot.length}` : '沒有寶箱（擊敗精英和首領會掉寶箱）'}</h3>
  <div class="chests">${loot.map((L, i) => `<div class="chest t${L.tier}" data-i="${i}"><img class="box" style="filter:${CHEST[L.tier].fl}" src="${icon('icon_mall', 96)}"><small>${CHEST[L.tier].n}${L.up ? '（運氣升級！）' : ''}</small></div>`).join('')}</div>
  <div class="btns"><button class="b2" id="toCamp">前往營地</button><button class="b1" id="again">再來一局（第 ${SAVE.next + 1} 關）</button></div></div>`, 'dim');
  $('toCamp').onclick = () => { audioInit(); showCamp(); }; $('again').onclick = () => { audioInit(); startRun(); };
  REVEAL = { i: 0, loot }; revealNext(900);
  OV.querySelectorAll('.chest').forEach(el => el.onclick = () => openChest(+el.dataset.i));
  if (g.bot && AUTO) setTimeout(() => { if (G === g) startRun(); }, 2500 + loot.length * 1200);
}
function revealNext(delay) { const R = REVEAL; if (!R || R.i >= R.loot.length) return; setTimeout(() => { if (REVEAL !== R) return; openChest(R.i); }, delay); }
function chips(it) { const cat = runeCat(it), rc = RAR[it.r]; return `<span class="chips"><em class="cat" style="--cc:${cat.c}">${cat.n}</em><em class="rar" style="color:${rc.c};border-color:${rc.c}">${rc.n}</em></span>`; }
function openChest(i) {
  const R = REVEAL; if (!R) return; const el = OV.querySelector(`.chest[data-i="${i}"]`); if (!el || el.classList.contains('open') || el.classList.contains('shake')) return;
  el.classList.add('shake'); sfx('chest');
  setTimeout(() => {
    if (REVEAL !== R) return; const L = R.loot[i], it = L.it, rc = RAR[it.r], cat = runeCat(it);
    el.classList.remove('shake'); el.classList.add('open', 'r' + it.r); el.style.setProperty('--rc', rc.c); el.style.setProperty('--cc', cat.c);
    el.innerHTML = `<div class="burst"></div><img src="${runeIcon(it, 72)}"><b style="color:${rc.c}">${runeName(it)}</b>${chips(it)}<span class="ln">${runeLine(it)}</span><em>${L.eq ? '已裝入符文槽' : '放入背包'}</em>`;
    if (it.r >= 3) { sfx('clear'); } else sfx('coin');
    if (i === R.i) { R.i++; while (R.i < R.loot.length && OV.querySelector(`.chest[data-i="${R.i}"].open`)) R.i++; revealNext(450); }
  }, 650);
}

// ---------- 營地 ----------
let SEL = null; const CAMP = { tab: 'all', sort: 'rar' };
const SORTS = { rar: ['稀有度', (a, b) => b.r - a.r || b.lv - a.lv || b.id - a.id], lv: ['等級', (a, b) => b.lv - a.lv || b.r - a.r || b.id - a.id], new: ['最新', (a, b) => b.id - a.id] };
function campStats() {
  const e = equipStats(), z = (v, t) => [t, v]; const sb = Object.keys(e.start).map(t => BALLS[t].n + (e.start[t] > 1 ? ' Lv2' : ''));
  return [['開局普通彈珠', 4 + e.balls, e.balls], ['最大生命', 100 + e.hp, e.hp], ['彈珠傷害', '+' + e.dmg + '%', e.dmg], ['暴擊率', 5 + e.crit + '%', e.crit], ['受傷減免', e.red + '%', e.red], ['發射速度', '+' + e.rate + '%', e.rate], ['彈珠速度', '+' + e.spd + '%', e.spd], ['每波回血', e.regen, e.regen], ['金幣加成', '+' + e.gold + '%', e.gold], ['經驗加成', '+' + e.xp + '%', e.xp], ['寶箱運氣', '+' + e.luck + '%', e.luck], ['開局特殊彈', sb.join('、') || '—', sb.length]];
}
function upBtn(it) { if (it.lv >= MAXLV) return `<button class="b3 sm" disabled>已滿級</button>`; const c = upCost(it); return `<button class="b2 sm" data-act="up" data-id="${it.id}" ${SAVE.gold < c ? 'disabled' : ''}>強化 <img class="gi" src="${icon('gold_hud', 16)}">${fmt(c)}</button>`; }
function runeRow(it) {
  const rc = RAR[it.r], cat = runeCat(it), eq = isEq(it), sel = SEL === it.id, full = SAVE.eq.length >= SAVE.slots;
  const acts = eq ? `${upBtn(it)}<button class="b3 sm" data-act="un" data-id="${it.id}">卸下</button>` : `<button class="b1 sm" data-act="eq" data-id="${it.id}" ${full ? 'disabled' : ''}>${full ? '槽已滿' : '裝入'}</button>${upBtn(it)}`;
  return `<div class="rune r${it.r}${sel ? ' sel' : ''}" data-id="${it.id}" style="--rc:${rc.c};--cc:${cat.c}"><img src="${runeIcon(it, 64)}"><div class="ri"><div class="rn"><b style="color:${rc.c}">${runeName(it)}</b><i>+${it.lv}</i>${chips(it)}</div><span class="eff">${runeLine(it)}</span>${sel && !eq ? `<div class="more"><button class="b3 sm" data-act="sal" data-id="${it.id}">分解成金幣 +${salvage(it)}</button></div>` : ''}</div><div class="ra">${acts}</div></div>`;
}
function autoEquip() {
  const used = new Set(), pick = []; for (const it of [...SAVE.runes].sort((a, b) => runePower(b) - runePower(a))) { if (pick.length >= SAVE.slots) break; if (it.k === 'start') { if (used.has(it.ball)) continue; used.add(it.ball); } pick.push(it.id); }
  SAVE.eq = pick; writeSave();
}
function stageCard(i) {
  const lock = i >= SAVE.unlocked, cleared = i < SAVE.unlocked - 1 || (i === 2 && SAVE.wins > 0), on = SAVE.next === i;
  return `<button class="stg${lock ? ' lock' : ''}${on ? ' on' : ''}" data-stg="${i}" ${lock ? 'disabled' : ''} style="--gl:${STAGE_ART[i].glow}"><small>第 ${i + 1} 關</small><b>${STAGE_ART[i].name}</b><span>${lock ? '通關上一關解鎖' : PACK[i] ? `補給 +${PACK[i]} 次升級` : '從頭開始'}</span>${cleared ? '<em>已通關</em>' : ''}${!lock && SAVE.lastFail === i ? '<em class="fail">上次止步</em>' : ''}</button>`;
}
function showCamp() {
  const sy0 = OV.classList.contains('camp-bg') ? OV.scrollTop : 0;
  G = null; REVEAL = null; BG = null; if (SEL && !runeById(SEL)) SEL = null;
  SAVE.next = clamp(SAVE.next, 0, SAVE.unlocked - 1);
  const eqd = SAVE.eq.map(runeById).filter(Boolean), bag = SAVE.runes.filter(it => !isEq(it));
  const cnt = { all: bag.length }; for (const c of CATS) cnt[c.id] = bag.filter(it => runeCat(it).id === c.id).length;
  const list = bag.filter(it => CAMP.tab === 'all' || runeCat(it).id === CAMP.tab).sort(SORTS[CAMP.sort][1]);
  const emp = SAVE.slots - eqd.length;
  const catsOn = CATS.map(c => { const n = eqd.filter(it => runeCat(it).id === c.id).length; return n ? `<em class="cat" style="--cc:${c.c}">${c.n} ×${n}</em>` : ''; }).join('');
  const slotHtml = eqd.map(runeRow).join('') + Array.from({ length: emp }, () => `<div class="rune empty"><div class="sic">空</div><div class="ri"><b>空的符文槽</b><span class="eff">從下方背包點「裝入」，下次出征生效</span></div></div>`).join('');
  const unl = SAVE.slots < SLOT_MAX ? `<button class="b2 unl" data-act="slot" ${SAVE.gold < SLOT_COST[SAVE.slots] ? 'disabled' : ''}>解鎖第 ${SAVE.slots + 1} 格符文槽 <img class="gi" src="${icon('gold_hud', 16)}">${fmt(SLOT_COST[SAVE.slots])}</button>` : '';
  const best = SAVE.best.won ? '已全破' : SAVE.runs ? `第 ${SAVE.best.stage + 1} 關・${SAVE.best.wave >= 4 ? '首領' : '第 ' + (SAVE.best.wave + 1) + ' 波'}` : '—';
  const tabs = [{ id: 'all', n: '全部', c: '#cfe0dc' }, ...CATS].map(c => `<button class="tab${CAMP.tab === c.id ? ' on' : ''}" data-tab="${c.id}" style="--cc:${c.c}">${c.n}<small>${cnt[c.id]}</small></button>`).join('');
  const tabDesc = CAMP.tab === 'all' ? CATS.map(c => `<em class="cat" style="--cc:${c.c}">${c.n}</em> ${c.d}`).join('　') : (c => `<em class="cat" style="--cc:${c.c}">${c.n}</em> ${c.d}`)(CAT_BY[CAMP.tab]);
  show(`<div class="camp"><div class="ch"><h1>彈珠破陣</h1><div class="gold"><img src="${icon('gold_hud', 26)}">${fmt(SAVE.gold)}</div></div>
  <p class="rec">最佳紀錄：${best}　出征 ${SAVE.runs} 次・勝利 ${SAVE.wins} 次${SAVE.migrated ? '　（已沿用舊存檔：裝備轉為符文）' : ''}</p>
  ${SAVE.runs ? '' : `<div class="howto"><b>玩法</b>：按住畫面拖曳瞄準，放開就把手上的彈珠全部射出。彈珠會在牆壁和敵人之間反彈，掉到底部會飛回手上。<br>別讓敵人碰到底部的防線！升級時三選一，湊齊兩種指定彈珠可以<b>融合</b>。擊敗精英與首領掉落<b>符文</b>寶箱，符文永久保留，出征前裝進符文槽、可用金幣強化。</div>`}
  <h3>選擇關卡 <small>預設從上次止步的關卡繼續</small></h3><div class="stages">${[0, 1, 2].map(stageCard).join('')}</div>
  ${SAVE.next > 0 ? `<p class="pk">從第 ${SAVE.next + 1} 關出發：開局直接獲得 <b>${PACK[SAVE.next]} 次升級選擇</b>（約等於正常打到這一關的進度，沒有金幣與寶箱），生命全滿。</p>` : ''}
  <h3>符文槽 <small>${eqd.length} / ${SAVE.slots} 格已裝備</small><span class="catsOn">${catsOn}</span></h3>
  <div class="slots">${slotHtml}</div>
  ${emp === 0 && bag.length ? '<p class="pk">符文槽已滿：想換別的符文，請先在上面按「卸下」。</p>' : ''}<div class="slotbar">${unl}<button class="b3 sm" data-act="auto">自動配戴最強</button></div>
  <div class="cs">${campStats().map(s => `<div class="${s[2] ? '' : 'z'}"><small>${s[0]}</small><b>${s[1]}</b></div>`).join('')}</div>
  <h3>符文背包 <small>${bag.length} 個未裝備</small></h3>
  <div class="tabs">${tabs}</div><p class="td">${tabDesc}</p>
  <div class="sorts">排序：${Object.keys(SORTS).map(k => `<button class="srt${CAMP.sort === k ? ' on' : ''}" data-sort="${k}">${SORTS[k][0]}</button>`).join('')}</div>
  <div class="inv">${list.map(runeRow).join('') || `<p class="emp">${bag.length ? '這個分類沒有符文' : '背包是空的。擊敗精英與首領會掉落寶箱。'}</p>`}</div>
  <label class="mute"><input type="checkbox" id="mute" ${SAVE.mute ? '' : 'checked'}> 音效</label></div>
  <div class="gobar"><button class="b1 big" id="go">出征　第 ${SAVE.next + 1} 關</button></div>`, 'camp-bg');
  $('go').onclick = () => { audioInit(); startRun(); };
  $('mute').onchange = e => { SAVE.mute = !e.target.checked; writeSave(); if (MASTER) MASTER.gain.value = SAVE.mute ? 0 : 0.5; };
  OV.querySelectorAll('[data-stg]').forEach(b => b.onclick = () => { SAVE.next = +b.dataset.stg; writeSave(); showCamp(); });
  OV.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { CAMP.tab = b.dataset.tab; showCamp(); });
  OV.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { CAMP.sort = b.dataset.sort; showCamp(); });
  OV.querySelectorAll('.rune[data-id]').forEach(el => el.onclick = ev => { if (ev.target.closest('button')) return; SEL = SEL === +el.dataset.id ? null : +el.dataset.id; showCamp(); });
  OV.querySelectorAll('[data-act]').forEach(b => b.onclick = ev => { ev.stopPropagation(); campAct(b.dataset.act, +b.dataset.id); });
  OV.scrollTop = sy0;
}
function campAct(a, id) {
  audioInit(); const it = id ? runeById(id) : null;
  if (a === 'up' && it) { if (it.lv >= MAXLV) return; const c = upCost(it); if (SAVE.gold < c) return; SAVE.gold -= c; it.lv++; sfx('lvl'); }
  else if (a === 'eq' && it) { if (SAVE.eq.length >= SAVE.slots || isEq(it)) return; SAVE.eq.push(it.id); sfx('coin'); }
  else if (a === 'un' && it) { SAVE.eq = SAVE.eq.filter(x => x !== it.id); sfx('coin'); }
  else if (a === 'sal' && it) { if (isEq(it)) return; SAVE.gold += salvage(it); SAVE.runes = SAVE.runes.filter(r => r !== it); SEL = null; sfx('coin'); }
  else if (a === 'slot') { const c = SLOT_COST[SAVE.slots]; if (SAVE.slots >= SLOT_MAX || SAVE.gold < c) return; SAVE.gold -= c; SAVE.slots++; sfx('chest'); }
  else if (a === 'auto') { autoEquip(); sfx('coin'); }
  writeSave(); showCamp(); const el = it && OV.querySelector(`.rune[data-id="${id}"]`); if (el && a === 'up') el.classList.add('pop');
}

// ---------- 暫停 ----------
function pause(on) {
  const g = G; if (!g || g.ended || g.pickOpen) return; g.paused = on; g.aiming = false;
  if (!on) { hide(); return; }
  show(`<div class="pause"><h2>暫停</h2>${handLine()}<div class="btns col"><button class="b1" id="pRes">繼續</button><button class="b2" id="pMute">音效：${SAVE.mute ? '關' : '開'}</button><button class="b3" id="pQuit">撤退（保留已得金幣與寶箱）</button></div></div>`, 'dim');
  $('pRes').onclick = () => pause(false);
  $('pMute').onclick = () => { SAVE.mute = !SAVE.mute; writeSave(); if (MASTER) MASTER.gain.value = SAVE.mute ? 0 : 0.5; $('pMute').textContent = '音效：' + (SAVE.mute ? '關' : '開'); };
  $('pQuit').onclick = () => { g.paused = false; g.over = true; hide(); showResult(); };
}

// ---------- 開局 ----------
function startRun(opt) {
  opt = opt || {}; hide(); newRun(opt.stage !== undefined ? opt.stage : SAVE.next); G.bot = !!(opt.bot || AUTO); G.sim = !!opt.sim; G.botSimple = Q.get('smart') !== '1'; if (G.bot) G.auto = false; BG = null; return G;
}

// ---------- 輸入 ----------
function aimAt(px, py) { const oy = HERO_Y - 30; let dx = px - HX, dy = py - oy; if (dy > -8) { dx = -dx; dy = -dy; if (dy > -8) dy = -8; } G.aim = clampAim(Math.atan2(dy, dx)); }
const inBtn = (b, x, y) => Math.abs(x - b.x) < b.w / 2 + 6 && Math.abs(y - b.y) < b.h / 2 + 6;
let PTR = null;
cv.addEventListener('pointerdown', e => {
  audioInit(); const g = G; if (!g || g.ended || g.paused || g.pickOpen || g.fusing) return; const [x, y] = toField(e.clientX, e.clientY);
  if (inBtn(BTN.pause, x, y)) { pause(true); return; }
  if (inBtn(BTN.auto, x, y)) { g.auto = !g.auto; SAVE.auto = g.auto; writeSave(); return; }
  if (g.bot) return; PTR = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (_) { } g.aiming = true; aimAt(x, y); e.preventDefault();
});
cv.addEventListener('pointermove', e => { const g = G; if (!g || g.ended || g.bot) return; const [x, y] = toField(e.clientX, e.clientY); if (g.aiming && e.pointerId === PTR) aimAt(x, y); else if (e.pointerType === 'mouse' && !g.aiming && !g.auto && y < LINE) aimAt(x, y); });
const release = e => { const g = G; if (!g || !g.aiming || e.pointerId !== PTR) return; g.aiming = false; PTR = null; if (!g.auto && g.hand.length && !g.paused) g.volley = true; };
cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', e => { if (G) G.aiming = false; PTR = null; });
addEventListener('keydown', e => {
  const g = G; if (!g) return; audioInit();
  if (g.pickOpen && /^[1-3]$/.test(e.key) && PICKS) { choose(+e.key - 1); return; }
  if (g.ended) return;
  if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { pause(!g.paused); return; } if (g.paused || g.pickOpen) return;
  if (e.key === ' ') { e.preventDefault(); if (g.hand.length) g.volley = true; }
  else if (e.key === 'a' || e.key === 'A') { g.auto = !g.auto; SAVE.auto = g.auto; writeSave(); }
  else if (e.key === 'ArrowLeft') g.aim = clampAim(g.aim - 0.05); else if (e.key === 'ArrowRight') g.aim = clampAim(g.aim + 0.05);
});
addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { if (document.hidden && G && !G.ended && !G.pickOpen && !G.paused && !G.bot) pause(true); });

// ---------- 主迴圈 ----------
let last = 0, acc = 0; const DT = 1 / 60;
function frame(ts) {
  const real = Math.min(0.05, last ? (ts - last) / 1000 : 0); last = ts; const g = G;
  if (g && g.fusing) { g.fusing.t += real; if (g.fusing.t >= g.fusing.dur) g.fusing = null; }
  else if (g && !g.paused && !g.pickOpen && !g.ended) { acc += real * SPEED; let n = 0; while (acc >= DT && n < 40) { step(DT); acc -= DT; n++; if (G !== g || g.pickOpen || g.fusing) { acc = 0; break; } } }
  else if (g && g.ended) step(0); 
  if (g && g.pickOpen && g.bot && SPEED > 3 && PICKS) choose(botPick(PICKS));
  try { render(); } catch (err) { console.error(err); }
  requestAnimationFrame(frame);
}

// ---------- 測試掛勾 ----------
function simStep(sec, dt) {
  dt = dt || DT; const n = Math.round(sec / dt);
  for (let i = 0; i < n && G && !G.ended; i++) { if (G.pickOpen) { if (PICKS) choose(botPick(PICKS)); else G.pickOpen = false; } G.fusing = null; if (G.paused) break; step(dt); }
}
window.__pd = {
  get G() { return G; }, get SAVE() { return SAVE; }, step: simStep, startRun, showCamp, render, choose, get PICKS() { return PICKS; }, get WIDE() { return WIDE; },
  setStage(n) { if (!G) return; for (const e of G.E) e.dead = true; G.FB.length = 0; G.boss = null; G.clearT = 0; startStage(n); },
  giveGold(n) { SAVE.gold += n; writeSave(); }, giveRune(it, eq) { it.id = SAVE.nid++; it.lv = it.lv || 0; SAVE.runes.push(it); if (eq !== false && SAVE.eq.length < SAVE.slots) SAVE.eq.push(it.id); writeSave(); return it; },
  resetSave() { SAVE = defSave(); writeSave(); }, rollRune, runeVal, runePower, autoEquip, campAct, speed(s) { SPEED = s; }, equipStats,
  sim(maxSec, simple, stage) { // 跑一整局（無畫面），回傳結果
    startRun({ bot: true, sim: true, stage }); const g = G; g.botSimple = simple !== false; simStep(maxSec || 1200, 1 / 60);
    if (!g.ended) { g.over = true; showResult(); }
    return { won: g.won, stage: g.stage + 1, wave: g.wave + 1, t: Math.round(g.t), lvl: g.lvl, kills: g.kills, hp: Math.round(g.hp), gold: g.gold, chests: g.chests.slice(), fus: g.fusions.slice(), balls: g.hand.length + g.B.length, maxCombo: g.maxCombo, marks: (g.marks || []).join(','), cleared: g.cleared };
  },
};

// ---------- 啟動 ----------
resize(); loadSave();
loadArt(() => { const l = $('loading'); if (l) l.remove(); if (AUTO) startRun({ bot: true }); else showCamp(); requestAnimationFrame(frame); });
})();
