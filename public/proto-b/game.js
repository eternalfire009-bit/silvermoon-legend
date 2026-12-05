'use strict';
(() => {
// ================= 今日地城（原型 B）=================
// 單檔 Canvas 2D，無建置步驟。存檔 key：proto-b-save-v1（與其他遊戲分開）
// 每天以日期當種子：地圖、怪物、掉落、寶箱選項全世界相同。
const ATLAS = {"hero":{"knight":{"y":0,"cw":93,"ch":90,"cols":26,"ax":46.5,"ay":89.0,"s":0.5,"n":104,"hS":169},"elf":{"y":362,"cw":88,"ch":92,"cols":26,"ax":44.0,"ay":90.5,"s":0.5,"n":104,"hS":170},"mage":{"y":732,"cw":92,"ch":92,"cols":26,"ax":46.0,"ay":90.5,"s":0.5,"n":104,"hS":164}},"mon":{"8":{"y":0,"cw":72,"ch":64,"cols":26,"ax":36.0,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":155},"9":{"y":194,"cw":76,"ch":64,"cols":26,"ax":38.2,"ay":63.0,"s":0.36,"n":78,"g":0,"d3":1,"hS":169},"16":{"y":388,"cw":69,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":164},"17":{"y":582,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":0,"d3":1,"hS":150},"23":{"y":776,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.0,"s":0.4,"n":78,"g":0,"d3":1,"hS":155},"22":{"y":0,"cw":75,"ch":64,"cols":26,"ax":37.4,"ay":63.0,"s":0.36,"n":78,"g":1,"d3":1,"hS":167},"25":{"y":194,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":1,"d3":1,"hS":163},"27":{"y":409,"cw":87,"ch":63,"cols":26,"ax":43.6,"ay":61.9,"s":0.36,"n":78,"g":1,"d3":1,"hS":161},"31":{"y":600,"cw":71,"ch":64,"cols":26,"ax":35.3,"ay":63.4,"s":0.36,"n":78,"g":1,"d3":1,"hS":164},"41":{"y":0,"cw":83,"ch":71,"cols":26,"ax":41.6,"ay":70.4,"s":0.4,"n":78,"g":2,"d3":1,"hS":169},"42":{"y":215,"cw":80,"ch":71,"cols":26,"ax":40.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":171},"43":{"y":430,"cw":96,"ch":71,"cols":26,"ax":48.0,"ay":70.0,"s":0.4,"n":78,"g":2,"d3":1,"hS":164},"49":{"y":0,"cw":74,"ch":64,"cols":26,"ax":37.1,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"54":{"y":194,"cw":76,"ch":64,"cols":26,"ax":37.8,"ay":63.0,"s":0.36,"n":78,"g":3,"d3":1,"hS":168},"57":{"y":388,"cw":70,"ch":64,"cols":26,"ax":34.9,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":158},"58":{"y":582,"cw":84,"ch":71,"cols":26,"ax":42.0,"ay":70.4,"s":0.4,"n":78,"g":3,"d3":1,"hS":150},"61":{"y":797,"cw":68,"ch":64,"cols":26,"ax":34.2,"ay":63.4,"s":0.36,"n":78,"g":3,"d3":1,"hS":168}},"ui":{"fx_meteor_0":[0,0,144,144],"fx_meteor_1":[146,0,144,144],"fx_meteor_2":[292,0,144,144],"fx_meteor_3":[438,0,144,144],"fx_lightning_0":[584,0,48,144],"fx_lightning_1":[634,0,48,144],"fx_lightning_2":[684,0,48,144],"fx_lightning_3":[734,0,48,144],"fx_arrow_rain_0":[914,0,128,128],"fx_arrow_rain_1":[1044,0,128,128],"fx_arrow_rain_2":[1174,0,128,128],"fx_arrow_rain_3":[1304,0,128,128],"fx_magic_barrier_0":[1434,0,128,128],"fx_magic_barrier_1":[1564,0,128,128],"fx_magic_barrier_2":[1694,0,128,128],"fx_magic_barrier_3":[1824,0,128,128],"fx_holy_ward_0":[0,146,96,120],"fx_holy_ward_1":[98,146,96,120],"fx_holy_ward_2":[196,146,96,120],"fx_holy_ward_3":[294,146,96,120],"fx_judgment_0":[392,146,120,120],"fx_judgment_1":[514,146,120,120],"fx_judgment_2":[636,146,120,120],"fx_judgment_3":[758,146,120,120],"fx_levelup_0":[880,146,120,120],"fx_levelup_1":[1002,146,120,120],"fx_levelup_2":[1124,146,120,120],"fx_levelup_3":[1246,146,120,120],"sk0":[1368,146,96,96],"sk1":[1466,146,96,96],"sk2":[1564,146,96,96],"sk3":[1662,146,96,96],"sk4":[1760,146,96,96],"sk5":[1858,146,96,96],"sk6":[0,268,96,96],"sk7":[98,268,96,96],"sk8":[196,268,96,96],"sk9":[294,268,96,96],"sk10":[392,268,96,96],"sk11":[490,268,96,96],"sk12":[588,268,96,96],"sk13":[686,268,96,96],"sk14":[784,268,96,96],"sk15":[882,268,96,96],"sk16":[980,268,96,96],"sk17":[1078,268,96,96],"sk18":[1176,268,96,96],"sk19":[1274,268,96,96],"sk20":[1372,268,96,96],"sk21":[1470,268,96,96],"sk22":[1568,268,96,96],"sk23":[1666,268,96,96],"sk24":[1764,268,96,96],"sk25":[1862,268,96,96],"sk26":[0,366,96,96],"sk27":[98,366,96,96],"sk28":[196,366,96,96],"sk29":[294,366,96,96],"sk30":[392,366,96,96],"sk31":[490,366,96,96],"sk32":[588,366,96,96],"sk33":[686,366,96,96],"sk34":[784,366,96,96],"sk35":[882,366,96,96],"sk36":[980,366,96,96],"sk37":[1078,366,96,96],"sk38":[1176,366,96,96],"sk39":[1274,366,96,96],"sk40":[1372,366,96,96],"sk41":[1470,366,96,96],"sk42":[1568,366,96,96],"frame_white":[1666,366,96,96],"frame_green":[1764,366,96,96],"frame_blue":[1862,366,96,96],"frame_red":[0,464,96,96],"frame_purple":[98,464,96,96],"frame_gold":[196,464,96,96],"icon_mall":[490,464,96,96],"icon_craft":[588,464,96,96],"tele":[686,464,96,96],"fx_counter_barrier_0":[784,464,128,96],"fx_counter_barrier_1":[914,464,128,96],"fx_counter_barrier_2":[1044,464,128,96],"fx_counter_barrier_3":[1174,464,128,96],"fx_wind_shot_0":[1304,464,96,96],"fx_wind_shot_1":[1402,464,96,96],"fx_wind_shot_2":[1500,464,96,96],"fx_wind_shot_3":[1598,464,96,96],"fx_flame_weapon_0":[1696,464,96,96],"fx_flame_weapon_1":[1794,464,96,96],"fx_flame_weapon_2":[1892,464,96,96],"fx_flame_weapon_3":[0,562,96,96],"fx_precision_0":[98,562,96,96],"fx_precision_1":[196,562,96,96],"fx_precision_2":[294,562,96,96],"fx_precision_3":[392,562,96,96],"fx_heal_0":[490,562,96,96],"fx_heal_1":[588,562,96,96],"fx_heal_2":[686,562,96,96],"fx_heal_3":[784,562,96,96],"fx_loot_glow_0":[882,562,32,96],"fx_loot_glow_1":[916,562,32,96],"fx_loot_glow_2":[950,562,32,96],"fx_loot_glow_3":[984,562,32,96],"fx_portal_spin_0":[1018,562,96,96],"fx_portal_spin_1":[1116,562,96,96],"fx_portal_spin_2":[1214,562,96,96],"fx_portal_spin_3":[1312,562,96,96],"sign":[1780,562,64,72],"target_ring":[1584,660,128,64],"rock_grass":[1846,660,64,64],"rock_desert":[1912,660,64,64],"rock_snow":[1978,660,64,64],"rock_volcanic":[0,726,64,64],"fx_crit_flash_0":[66,726,64,64],"fx_crit_flash_1":[132,726,64,64],"fx_crit_flash_2":[198,726,64,64],"fx_projectile_fireball_0":[522,726,48,48],"fx_projectile_fireball_1":[572,726,48,48],"fx_projectile_fireball_2":[622,726,48,48],"fx_projectile_fireball_3":[672,726,48,48],"fx_hit_spark_0":[722,726,48,48],"fx_hit_spark_1":[772,726,48,48],"fx_hit_spark_2":[822,726,48,48],"fx_smith_smoke_0":[872,726,48,48],"fx_smith_smoke_1":[922,726,48,48],"fx_smith_smoke_2":[972,726,48,48],"fx_smith_smoke_3":[1022,726,48,48],"ground_marker":[1072,726,64,32],"diamond_hud":[1138,726,32,32],"gold_hud":[1172,726,32,32],"fx_projectile_magic_0":[1206,726,32,32],"fx_projectile_magic_1":[1240,726,32,32],"fx_projectile_magic_2":[1274,726,32,32],"fx_projectile_magic_3":[1308,726,32,32],"fx_water_splash_0":[1342,726,32,32],"fx_water_splash_1":[1376,726,32,32],"fx_water_splash_2":[1410,726,32,32],"fx_water_splash_3":[1444,726,32,32],"fx_aura_haste_0":[1478,726,64,24],"fx_aura_haste_1":[1544,726,64,24],"fx_aura_haste_2":[1610,726,64,24],"fx_aura_haste_3":[1676,726,64,24],"fx_projectile_arrow_0":[1742,726,48,16]},"tile":{"1":0,"2":128,"3":256,"4":384,"6":512,"15":640,"17":768,"18":896,"20":1024,"21":1152,"22":1280,"24":1408,"25":1536}};
const ART_BASE = '../assets/art-preview/';
const SAVE_KEY = 'proto-b-save-v1';
const TS = 64, MW = 34, MH = 26, MAXF = 12;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot;

// ---------- 種子亂數 ----------
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return h >>> 0; }
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rngFor() { return mulberry(hashStr(Array.prototype.join.call(arguments, '|'))); }
const rint = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const rpick = (R, arr) => arr[Math.floor(R() * arr.length)];

// ---------- 日期 ----------
const pad2 = (n) => String(n).padStart(2, '0');
function localDateStr(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function validDate(s) { if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return false; const [y, m, d] = s.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d; }
function dayNo(ds) { const [y, m, d] = ds.split('-').map(Number); return Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 864e5) + 1; }
function addDays(ds, n) { const [y, m, d] = ds.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return t.getUTCFullYear() + '-' + pad2(t.getUTCMonth() + 1) + '-' + pad2(t.getUTCDate()); }
const QS = new URLSearchParams(location.search);
const REAL_TODAY = localDateStr();
const DATE = validDate(QS.get('date')) ? QS.get('date') : REAL_TODAY;
const DEBUG_DATE = DATE !== REAL_TODAY;
const FMT = (t) => Math.floor(t / 60) + ':' + pad2(Math.floor(t % 60));

// ================= 美術載入（失敗時改用簡單圖形）=================
const IMG = {}, IMG_OK = {};
const ART_FILES = { hero: 'b5-heroes.webp', ui: 'b5-ui.webp', tile: 'b5-tiles.webp', m1: 'b5-m1.webp', m2: 'b5-m2.webp', m3: 'b5-m3.webp', m4: 'b5-m4.webp' };
function artUrl(f) { return new URL(ART_BASE + f + '?v=24', document.baseURI).href; }
function loadArt(done) {
  const names = Object.keys(ART_FILES); let pending = names.length, fired = false;
  const finish = () => { if (fired) return; fired = true; buildTiles(); done(); };
  for (const n of names) {
    const im = new Image(); IMG[n] = im;
    const fin = (ok) => { IMG_OK[n] = ok && im.naturalWidth > 0; pending--; const el = $('loadBar'); if (el) el.style.width = ((names.length - pending) / names.length * 100) + '%'; if (pending === 0) finish(); };
    im.onload = () => fin(true); im.onerror = () => fin(false);
    im.src = artUrl(ART_FILES[n]);
  }
  setTimeout(finish, 12000); // 網路太慢時不卡住
}
const SPR = { knight: { a: 'hero', k: 'knight', img: 'hero' }, elf: { a: 'hero', k: 'elf', img: 'hero' }, mage: { a: 'hero', k: 'mage', img: 'hero' } };
for (const k in ATLAS.mon) SPR['m' + k] = { a: 'mon', k, img: 'm' + (ATLAS.mon[k].g + 1) };

// 每種角色依顯示大小預先縮圖成小畫布：待機4、走路8、攻擊6、死亡8 格（右向與鏡像），之後每次只要一次 drawImage
const SCACHE = new Map();
const ACT = { idle: [0, 4], walk: [16, 8], attack: [48, 6], death: [72, 8] };
function sprSet(name, q) {
  q = Math.max(24, Math.round(q / 6) * 6);
  const ck = name + '|' + q; const c0 = SCACHE.get(ck); if (c0 !== undefined) return c0;
  const sp = SPR[name]; const sm = sp && ATLAS[sp.a][sp.k]; const im = sp && IMG_OK[sp.img] ? IMG[sp.img] : null;
  if (!sm || !im) { SCACHE.set(ck, null); return null; }
  const k = q / ((sm.hS || 170) * sm.s);
  const fw = Math.ceil(sm.cw * k), fh = Math.ceil(sm.ch * k);
  const out = { q, fw, fh, ax: sm.ax * k, ay: sm.ay * k, acts: {} };
  for (const act in ACT) {
    const [st, n] = ACT[act];
    const cv = document.createElement('canvas'); cv.width = fw * n; cv.height = fh * 2;
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
    for (let f = 0; f < n; f++) {
      const i = (sm.d3 ? Math.round(st * 3 / 4) : st) + 1 * n + f; // 方向 1 = 面向右
      const sx = (i % sm.cols) * sm.cw, sy = sm.y + Math.floor(i / sm.cols) * sm.ch;
      g.drawImage(im, sx, sy, sm.cw, sm.ch, f * fw, 0, fw, fh);
      g.save(); g.translate(f * fw + fw, fh); g.scale(-1, 1); g.drawImage(im, sx, sy, sm.cw, sm.ch, 0, 0, fw, fh); g.restore();
    }
    out.acts[act] = cv;
  }
  SCACHE.set(ck, out); return out;
}
// 以腳底為錨點；h 為世界座標中的角色高度；zpx = 世界→裝置像素比例
function drawSpr(ctx, name, act, f, x, y, h, left, zpx, flash) {
  const c = sprSet(name, h * zpx); if (!c) return false;
  const n = ACT[act][1]; f = clamp(Math.floor(f), 0, n - 1);
  const s = h / c.q, ax = left ? c.fw - c.ax : c.ax, dx = x - ax * s, dy = y - c.ay * s, dw = c.fw * s, dh = c.fh * s;
  const cv = c.acts[act], sy = left ? c.fh : 0;
  ctx.drawImage(cv, f * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh);
  if (flash > 0) { const pa = ctx.globalAlpha; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = pa * Math.min(1, flash * 7); ctx.drawImage(cv, f * c.fw, sy, c.fw, c.fh, dx, dy, dw, dh); ctx.globalAlpha = pa; ctx.globalCompositeOperation = 'source-over'; }
  return true;
}
function uiRect(key) { return ATLAS.ui[key]; }
// 圖集 UI 圖（特效、圖示），以中心為錨點，w 為世界寬度
function drawUI(ctx, key, x, y, w, add, al) {
  const r = ATLAS.ui[key]; if (!r || !IMG_OK.ui) return false;
  const h = w * r[3] / r[2];
  if (al !== undefined) ctx.globalAlpha = al;
  if (add) ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(IMG.ui, r[0], r[1], r[2], r[3], x - w / 2, y - h / 2, w, h);
  if (add) ctx.globalCompositeOperation = 'source-over';
  if (al !== undefined) ctx.globalAlpha = 1;
  return true;
}
function iconEl(key, size) {
  const r = ATLAS.ui[key]; const d = document.createElement('div'); d.className = 'ic';
  d.style.width = d.style.height = size + 'px';
  if (r && IMG_OK.ui) {
    const f = size / Math.max(r[2], r[3]), W = IMG.ui.naturalWidth, H = IMG.ui.naturalHeight;
    d.style.background = `url(${IMG.ui.src}) no-repeat`; d.style.backgroundSize = `${W * f}px ${H * f}px`; d.style.backgroundPosition = `${-r[0] * f}px ${-r[1] * f}px`;
  } else { d.style.background = 'radial-gradient(#6b5532,#1a140e)'; }
  return d;
}
function portrait(name, size) { // 角色頭像（取待機第一格）
  const cv = document.createElement('canvas'); cv.width = cv.height = size * 2; cv.style.width = cv.style.height = size + 'px';
  const g = cv.getContext('2d'); const c = sprSet(name, size * 2 * 0.92);
  if (c) g.drawImage(c.acts.idle, 0, 0, c.fw, c.fh, size - c.ax, size * 1.95 - c.ay, c.fw, c.fh);
  else { g.fillStyle = '#6b5532'; g.beginPath(); g.arc(size, size, size * 0.6, 0, 7); g.fill(); }
  return cv;
}

// ---------- 地磚（石板地、石牆）----------
// 主題依樓層：1~4 灰石 / 5~8 紫石 / 9~12 暗岩
const THEMES = [
  { floor: '1', wall: '4', tint: 'rgba(10,8,18,0.30)', wtint: 'rgba(8,6,14,0.45)', fc: '#2c2830', wc: '#17141c', name: '地下墓窖' },
  { floor: '6', wall: '22', tint: 'rgba(14,6,26,0.22)', wtint: 'rgba(10,6,22,0.45)', fc: '#2a2236', wc: '#161222', name: '幽紫迴廊' },
  { floor: '20', wall: '4', tint: 'rgba(20,6,6,0.10)', wtint: 'rgba(20,4,8,0.55)', fc: '#2a1c18', wc: '#170f10', name: '熔岩深淵' },
];
const TILEC = {}; // key -> 4 variants canvas (64x64 each, in a row)
function buildTiles() {
  const ys = ATLAS.tile;
  for (const th of THEMES) for (const key of [th.floor, th.wall]) {
    if (TILEC[key] || ys[key] === undefined || !IMG_OK.tile) continue;
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
    for (let v = 0; v < 4; v++) g.drawImage(IMG.tile, v * 128, ys[key], 128, 128, v * 64, 0, 64, 64);
    TILEC[key] = cv;
  }
}
function themeOf(f) { return THEMES[f <= 4 ? 0 : f <= 8 ? 1 : 2]; }


// ================= 資料：英雄、怪物、升級、每日規則 =================
const HEROES = {
  knight: { id: 'knight', n: '騎士', emoji: '⚔️', spr: 'knight', h: 88, hp: 175, dmg: 15, cd: 0.52, range: 96, ranged: false, spd: 250, skill: 'charge', sn: '衝鋒震擊', sd: '向前衝鋒（無敵）撞暈路上敵人，終點震波再暈一圈', scd: 7, ic: 'sk0', d: '近戰揮砍，範圍內全部命中。血厚好上手。' },
  elf: { id: 'elf', n: '遊俠', emoji: '🏹', spr: 'elf', h: 86, hp: 105, dmg: 10, cd: 0.4, range: 350, ranged: true, spd: 262, skill: 'rain', sn: '箭雨', sd: '在最密集的敵群上落下箭雨 2 秒，並減速', scd: 8, ic: 'sk6', d: '遠程連射，邊跑邊打。血少但安全。' },
  mage: { id: 'mage', n: '法師', emoji: '🔮', spr: 'mage', h: 88, hp: 95, dmg: 13, cd: 0.62, range: 330, ranged: true, spd: 252, skill: 'meteor', sn: '流星', sd: '呼叫 4 顆流星砸向附近敵人，爆炸範圍傷害', scd: 8, ic: 'sk33', d: '魔彈帶小範圍爆炸，清群最強。' },
};
// 怪物（近戰 / 遠程）。h = 畫面高度、r = 碰撞半徑
const MON = {
  wolf: { n: '餓狼', sp: 'm8', h: 56, hp: 34, dmg: 7, spd: 168, rng: 36, cd: 1.1, r: 15, col: '#8a5a32' },
  slime: { n: '紫黏菌', sp: 'm9', h: 48, hp: 46, dmg: 6, spd: 88, rng: 32, cd: 1.3, r: 17, col: '#9060c8' },
  goblin: { n: '哥布林', sp: 'm49', h: 58, hp: 40, dmg: 8, spd: 128, rng: 36, cd: 1.15, r: 15, col: '#6a8a3a' },
  spider: { n: '洞穴蜘蛛', sp: 'm27', h: 52, hp: 30, dmg: 7, spd: 195, rng: 32, cd: 0.9, r: 14, col: '#7a4a28' },
  skel: { n: '骸骨兵', sp: 'm54', h: 66, hp: 62, dmg: 10, spd: 122, rng: 40, cd: 1.3, r: 16, col: '#d8d0c0' },
  gargoyle: { n: '石像鬼', sp: 'm22', h: 66, hp: 80, dmg: 11, spd: 138, rng: 40, cd: 1.2, r: 17, col: '#8a8f99' },
  bear: { n: '白熊', sp: 'm16', h: 70, hp: 140, dmg: 14, spd: 102, rng: 44, cd: 1.6, r: 22, col: '#dfe6ee' },
  wraith: { n: '暗影術士', sp: 'm41', h: 68, hp: 52, dmg: 12, spd: 108, rng: 340, cd: 2.0, r: 15, col: '#8a5ad0', ranged: true, keep: 240, proj: 'dark' },
  lion: { n: '霜獅', sp: 'm23', h: 62, hp: 96, dmg: 13, spd: 182, rng: 40, cd: 1.1, r: 18, col: '#b8d8f0' },
  golem: { n: '冰巨靈', sp: 'm17', h: 78, hp: 200, dmg: 18, spd: 86, rng: 48, cd: 1.8, r: 24, col: '#8fd0ff' },
  serpent: { n: '水蛇', sp: 'm42', h: 52, hp: 72, dmg: 13, spd: 116, rng: 330, cd: 1.8, r: 16, col: '#4fb0d8', ranged: true, keep: 220, proj: 'water' },
  demon: { n: '暗黑惡魔', sp: 'm61', h: 74, hp: 150, dmg: 19, spd: 132, rng: 44, cd: 1.3, r: 18, col: '#7a3a9a' },
  drake: { n: '藍龍幼體', sp: 'm58', h: 64, hp: 105, dmg: 15, spd: 112, rng: 350, cd: 1.8, r: 18, col: '#5a9aff', ranged: true, keep: 250, proj: 'ice' },
  ghost: { n: '幽魂', sp: 'm31', h: 68, hp: 84, dmg: 16, spd: 148, rng: 38, cd: 1.2, r: 16, col: '#b8c8e8' },
};
const TIERS = [['wolf', 'slime', 'goblin', 'spider'], ['goblin', 'skel', 'gargoyle', 'bear', 'wraith'], ['gargoyle', 'bear', 'wraith', 'lion', 'golem', 'serpent'], ['golem', 'lion', 'demon', 'serpent', 'drake', 'ghost']];
const BOSS = {
  iceGiant: { n: '冰霜巨人', sp: 'm57', h: 150, hp: 700, dmg: 19, spd: 92, rng: 70, cd: 1.5, r: 36, col: '#8fd0ff', boss: 1 },
  demonLord: { n: '深淵領主', sp: 'm61', h: 150, hp: 650, dmg: 20, spd: 112, rng: 70, cd: 1.3, r: 34, col: '#9a4ad0', boss: 1 },
  redDragon: { n: '赤焰龍', sp: 'm25', h: 150, hp: 1300, dmg: 25, spd: 100, rng: 80, cd: 1.4, r: 38, col: '#ff6a3a', boss: 1 },
  blueDragon: { n: '寒霜飛龍', sp: 'm58', h: 140, hp: 1250, dmg: 24, spd: 108, rng: 80, cd: 1.4, r: 36, col: '#5a9aff', boss: 1 },
  fireDragon: { n: '熔岩魔龍', sp: 'm43', h: 170, hp: 2200, dmg: 30, spd: 104, rng: 90, cd: 1.3, r: 42, col: '#ff4a1a', boss: 1 },
  wraithKing: { n: '亡靈王', sp: 'm41', h: 150, hp: 2000, dmg: 29, spd: 118, rng: 80, cd: 1.3, r: 34, col: '#a070ff', boss: 1 },
};
const BOSS_POOL = { 4: ['iceGiant', 'demonLord'], 8: ['redDragon', 'blueDragon'], 12: ['fireDragon', 'wraithKing'] };
const BOSS_PRE = ['焚骨', '碎月', '寂夜', '血誓', '無光', '灰燼', '裂顱', '黑潮'];
const BOSS_SUF = ['格魯', '瑪拉克', '伊薩', '托爾', '奧瑞', '卡諾'];

// 每日規則（由日期種子決定）
const MODS = [
  { id: 'swift', n: '迅捷之日', d: '怪物移動速度 +18%', mSpd: 1.18 },
  { id: 'thick', n: '厚皮之日', d: '怪物生命 +25%，藥水掉落 +50%', mHp: 1.25, potion: 1.5 },
  { id: 'rage', n: '狂暴之日', d: '怪物傷害 +25%，你的傷害 +20%', mDmg: 1.25, pDmg: 1.2 },
  { id: 'loot', n: '豐收之日', d: '每層多 1 個寶箱，怪物數量 +20%', chests: 1, count: 1.2 },
  { id: 'dark', n: '昏暗之日', d: '視野縮小，怪物生命 -10%', light: 0.7, mHp: 0.9 },
  { id: 'frail', n: '脆弱之日', d: '藥水回復減半，每層多 1 個藥水', heal: 0.5, potions: 1 },
];
function modOf(date) { const R = rngFor(date, 'mod'); const m = Object.assign({ mSpd: 1, mHp: 1, mDmg: 1, pDmg: 1, potion: 1, chests: 0, count: 1, light: 1, heal: 1, potions: 0 }, MODS[Math.floor(R() * MODS.length)]); return m; }
function bossOf(date, f) { const R = rngFor(date, 'boss', f); const id = rpick(R, BOSS_POOL[f]); return { id, name: rpick(R, BOSS_PRE) + '·' + rpick(R, BOSS_SUF) }; }

// ---------- 升級（寶箱 / 首領掉落；選項由種子決定，全世界相同）----------
const UPS = [
  { id: 'power', n: '利刃', ic: 'sk2', em: '🗡️', w: 10, d: (c) => `攻擊力 +22%（目前 +${22 * c}%）` },
  { id: 'speed', n: '疾風', ic: 'sk18', em: '💨', w: 10, d: () => '移動與攻擊速度 +12%' },
  { id: 'armor', n: '厚甲', ic: 'sk1', em: '🛡️', w: 10, d: () => '最大生命 +25，受到傷害 -8%，並回復 25 生命' },
  { id: 'crit', n: '暴擊', ic: 'sk14', em: '🎯', w: 8, d: () => '暴擊率 +12%，暴擊傷害 +20%' },
  { id: 'regen', n: '再生', ic: 'sk13', em: '💚', w: 7, d: () => '每秒回復 1.5 生命' },
  { id: 'vamp', n: '吸血', ic: 'sk27', em: '🩸', w: 7, d: () => '造成傷害的 5% 轉為生命' },
  { id: 'multi', n: '連擊', ic: 'sk5', em: '✨', w: 6, d: (c, h) => (h && !h.ranged) ? '揮砍範圍變寬，並有 30% 機率再揮一次' : '多射出 1 支箭矢／魔彈' },
  { id: 'thorn', n: '荊棘', ic: 'sk12', em: '🌵', w: 6, d: () => '被近戰命中時反彈 60% 傷害' },
  { id: 'luck', n: '幸運', ic: 'sk28', em: '🍀', w: 6, d: () => '藥水回復 +50%，掉落率 +50%，拾取範圍變大' },
  { id: 'cool', n: '急速', ic: 'sk20', em: '⏳', w: 6, d: () => '技能與閃避冷卻 -18%' },
  { id: 'burn', n: '烈焰', ic: 'sk8', em: '🔥', w: 7, d: () => '命中使敵人燃燒 3 秒（每秒 35% 攻擊力）', syn: 'boom', synt: '＋爆裂＝連鎖烈焰：爆炸會點燃所有敵人' },
  { id: 'boom', n: '爆裂', ic: 'sk33', em: '💥', w: 6, d: () => '擊殺的敵人會爆炸，範圍傷害', syn: 'burn', synt: '＋烈焰＝連鎖烈焰：爆炸會點燃所有敵人' },
  { id: 'chain', n: '雷鏈', ic: 'sk21', em: '⚡', w: 6, d: (c) => `命中時閃電跳向最多 ${1 + c} 個附近敵人` , syn: 'frost', synt: '＋冰霜＝導電：被冰凍的敵人受雷擊 ×2' },
  { id: 'frost', n: '冰霜', ic: 'sk19', em: '❄️', w: 6, d: () => '命中減速 35%，疊越多越容易凍結 1 秒', syn: 'chain', synt: '＋雷鏈＝導電：被冰凍的敵人受雷擊 ×2' },
  { id: 'frenzy', n: '嗜血', ic: 'sk4', em: '😈', w: 5, d: () => '擊殺後 3 秒內攻擊速度 +25%（可疊加）' },
  { id: 'ghost', n: '殘影', ic: 'sk31', em: '👻', w: 5, d: () => '閃避時留下震波，擊退並傷害周圍敵人' },
];
const UPID = {}; UPS.forEach(u => UPID[u.id] = u);
const UPW = UPS.reduce((a, u) => a + u.w, 0);
// 第 n 個選項組固定（不管你走哪條路，第 n 個寶箱看到的都一樣）
function offerFor(date, n) {
  const R = rngFor(date, 'offer', n), out = [];
  while (out.length < 3) { let x = R() * UPW, pick = UPS[0]; for (const u of UPS) { x -= u.w; if (x <= 0) { pick = u; break; } } if (!out.includes(pick)) out.push(pick); }
  return out;
}

// ================= 地城生成（日期 + 樓層 → 固定結果）=================
function genFloor(date, f) {
  const mod = modOf(date), boss = (f % 4 === 0);
  for (let attempt = 0; attempt < 40; attempt++) {
    const R = rngFor(date, 'floor', f, attempt);
    const t = new Uint8Array(MW * MH).fill(1), rooms = [];
    const overlap = (a, b) => a.x < b.x + b.w + 2 && a.x + a.w + 2 > b.x && a.y < b.y + b.h + 2 && a.y + a.h + 2 > b.y;
    const tryPlace = (w, h, minX) => {
      for (let i = 0; i < 120; i++) { const r = { x: rint(R, Math.max(1, minX || 1), MW - w - 2), y: rint(R, 1, MH - h - 2), w, h }; if (!rooms.some(o => overlap(r, o))) { rooms.push(r); return r; } }
      return null;
    };
    let arena = null;
    if (boss) { arena = tryPlace(13, 10, MW - 18); if (!arena) continue; }
    const want = rint(R, 6, 8);
    for (let i = rooms.length; i < want; i++) tryPlace(rint(R, 6, 10), rint(R, 5, 8));
    if (rooms.length < 5) continue;
    rooms.sort((a, b) => (a.x + a.w / 2) - (b.x + b.w / 2));
    if (boss) { const ai = rooms.indexOf(arena); rooms.push(rooms.splice(ai, 1)[0]); } // 首領間放最後
    rooms.forEach((r, i) => { r.i = i; r.cx = Math.floor(r.x + r.w / 2); r.cy = Math.floor(r.y + r.h / 2); for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) t[y * MW + x] = 0; });
    const carve = (x, y) => { for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const xx = x + dx, yy = y + dy; if (xx > 0 && yy > 0 && xx < MW - 1 && yy < MH - 1) t[yy * MW + xx] = 0; } };
    const link = (a, b) => {
      let x = a.cx, y = a.cy; const hfirst = R() < 0.5;
      const hz = () => { while (x !== b.cx) { carve(x, y); x += Math.sign(b.cx - x); } };
      const vt = () => { while (y !== b.cy) { carve(x, y); y += Math.sign(b.cy - y); } };
      if (hfirst) { hz(); vt(); } else { vt(); hz(); } carve(x, y);
    };
    for (let i = 0; i < rooms.length - 1; i++) link(rooms[i], rooms[i + 1]);
    for (let i = 0; i < rooms.length - 2; i++) if (R() < 0.3) link(rooms[i], rooms[i + 2]);
    const start = rooms[0], end = rooms[rooms.length - 1];
    const mons = [], chests = [], pickups = [], decor = [], torches = [];
    const tier = f <= 3 ? 0 : f <= 6 ? 1 : f <= 9 ? 2 : 3;
    const pool = (R2) => { const tt = (tier < 3 && f >= 3 && R2() < 0.25) ? tier + 1 : tier; return rpick(R2, TIERS[tt]); };
    const inRoom = (r, pad) => ({ x: (r.x + pad + R() * (r.w - 2 * pad)) * TS, y: (r.y + pad + R() * (r.h - 2 * pad)) * TS });
    let mid = 0;
    for (const r of rooms) {
      if (r === start) continue;
      if (boss && r === end) {
        const b = bossOf(date, f), bp = { x: (r.x + r.w * 0.68) * TS, y: (r.y + r.h / 2) * TS };
        mons.push({ id: mid++, type: b.id, boss: true, name: b.name, x: bp.x, y: bp.y, room: r.i, elite: false, drop: 0 });
        for (let k = 0; k < 4; k++) { const p = inRoom(r, 1.5); mons.push({ id: mid++, type: pool(R), x: p.x, y: p.y, room: r.i, elite: false, drop: R() < 0.2 ? 1 : 0 }); }
        continue;
      }
      let n = 2 + (f >= 3 ? 1 : 0) + (f >= 6 ? 1 : 0) + (f >= 9 ? 1 : 0) + rint(R, 0, 1);
      if (boss) n = Math.max(1, n - 1);
      n = Math.round(n * mod.count);
      for (let k = 0; k < n; k++) {
        const p = inRoom(r, 1.2), el = f >= 2 && R() < 0.1 + f * 0.008;
        mons.push({ id: mid++, type: pool(R), x: p.x, y: p.y, room: r.i, elite: el, drop: (R() < 0.1 * mod.potion || (el && R() < 0.5)) ? 1 : 0 });
      }
    }
    // 寶箱：非起點、非終點的房間（首領層由首領掉落）
    const mids = rooms.filter(r => r !== start && r !== end);
    const nch = boss ? 0 : 1 + mod.chests;
    const order = mids.map((r, i) => [R(), r]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    for (let i = 0; i < nch && i < order.length; i++) { const r = order[i]; chests.push({ x: (r.cx + 0.5) * TS, y: (r.cy + 0.5) * TS, open: false, room: r.i }); }
    if (boss) { const p = { x: (end.x + 1.6) * TS, y: (end.y + end.h / 2) * TS }; pickups.push({ type: 'potion', x: p.x, y: p.y - 40 }); pickups.push({ type: 'potion', x: p.x, y: p.y + 40 }); }
    // 保證藥水
    for (let i = 0; i < 2 + mod.potions; i++) { const r = rpick(R, mids.length ? mids : rooms), p = inRoom(r, 1); pickups.push({ type: 'potion', x: p.x, y: p.y }); }
    // 裝飾：火把、碎石
    for (const r of rooms) {
      const tx = r.x + 1 + Math.floor(R() * (r.w - 2)); torches.push({ x: (tx + 0.5) * TS, y: (r.y) * TS + 4, ph: R() * 6 });
      if (r.w > 7 && R() < 0.7) torches.push({ x: (r.x + 1 + Math.floor(R() * (r.w - 2)) + 0.5) * TS, y: r.y * TS + 4, ph: R() * 6 });
      for (let k = 0; k < 3; k++) { const p = inRoom(r, 0.6); decor.push({ x: p.x, y: p.y, k: rint(R, 0, 3), s: 22 + R() * 14 }); }
    }
    return { f, t, rooms, start: { x: (start.cx + 0.5) * TS, y: (start.cy + 0.5) * TS }, stairs: { x: (end.cx + 0.5) * TS, y: (end.cy + 0.5) * TS, room: end.i }, mons, chests, pickups, decor, torches, boss, theme: themeOf(f), attempt };
  }
  throw new Error('floor gen failed');
}
// 檢查用：整座地城（12 層）的指紋
function dungeonHash(date) {
  let h = 0; const parts = [];
  for (let f = 1; f <= MAXF; f++) { const F = genFloor(date, f); parts.push(Array.from(F.t).join(''), F.mons.map(m => m.type + (m.elite ? 'E' : '') + m.drop + ':' + Math.round(m.x) + ',' + Math.round(m.y)).join(';'), F.chests.map(c => Math.round(c.x) + ',' + Math.round(c.y)).join(';')); }
  for (let i = 0; i < 12; i++) parts.push(offerFor(date, i).map(u => u.id).join(','));
  return hashStr(parts.join('#')).toString(16);
}

// 模擬幽靈成績（非真人，只是由日期種子生成的比較對象）
const GHOST_NAMES = ['小夜', '阿肥', '夜貓', 'Kuro', '月影', 'Mika', '鐵頭', '雪球', '老王', 'Zed', '星塵', '咖啡', '阿龍', '森森', 'Neko', '大白', '雨傘', 'Rex', '糖糖', '海鷗'];
function ghostScore(g) { return g.floor * 10000 + (g.win ? 5000 : 0) + g.kills; }
function ghostsFor(date) {
  const R = rngFor(date, 'ghost'), out = [];
  for (let i = 0; i < 100; i++) {
    const g = (R() + R() + R()) / 3; let fl = Math.round(1 + g * 11 + (R() - 0.5) * 3.2); fl = clamp(fl, 1, MAXF);
    const win = fl >= MAXF && R() < 0.55;
    out.push({ name: GHOST_NAMES[i % GHOST_NAMES.length] + (i >= GHOST_NAMES.length ? Math.floor(i / GHOST_NAMES.length + 1) : ''), floor: fl, time: Math.round(fl * (38 + R() * 28)), kills: Math.round(fl * (7 + R() * 5)), win });
  }
  return out.sort((a, b) => ghostScore(b) - ghostScore(a));
}


// ================= 狀態與工具 =================
let G = null, H = null, S = null, SAVE = null, PAUSED = false;
const VIEW = { cw: 800, ch: 600, ww: 800, wh: 600, z: 1, dpr: 1, zpx: 1 };
const IN = { keys: {}, jx: 0, jy: 0, skillP: false, dashP: false };
const DBG = { speed: Math.max(0.1, Math.min(16, Number(QS.get('speed')) || 1)), bot: QS.get('bot') === '1' || QS.get('bot') === 'auto' };

function solidAt(F, px, py) { const tx = Math.floor(px / TS), ty = Math.floor(py / TS); if (tx < 0 || ty < 0 || tx >= MW || ty >= MH) return true; return F.t[ty * MW + tx] === 1; }
function blockedAt(F, x, y, r) { const rv = r * 0.6; return solidAt(F, x - r, y - rv) || solidAt(F, x + r, y - rv) || solidAt(F, x - r, y + rv) || solidAt(F, x + r, y + rv); }
function moveBody(F, e, dx, dy, r) {
  const nx = e.x + dx; if (!blockedAt(F, nx, e.y, r)) e.x = nx;
  const ny = e.y + dy; if (!blockedAt(F, e.x, ny, r)) e.y = ny;
}
function los(F, x0, y0, x1, y1) { const d = hyp(x1 - x0, y1 - y0), n = Math.ceil(d / 22); for (let i = 1; i < n; i++) { const t = i / n; if (solidAt(F, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)) return false; } return true; }
const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function bfs(F, x, y) {
  const d = new Int16Array(MW * MH).fill(-1), q = new Int32Array(MW * MH); let h = 0, tl = 0;
  const sx = clamp(Math.floor(x / TS), 0, MW - 1), sy = clamp(Math.floor(y / TS), 0, MH - 1); d[sy * MW + sx] = 0; q[tl++] = sy * MW + sx;
  while (h < tl) {
    const c = q[h++], cx = c % MW, cy = (c / MW) | 0;
    for (const [dx, dy] of NB) {
      const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= MW || ny >= MH) continue; const ni = ny * MW + nx;
      if (F.t[ni] === 1 || d[ni] >= 0) continue;
      if (dx && dy && (F.t[cy * MW + nx] === 1 || F.t[ny * MW + cx] === 1)) continue;
      d[ni] = d[c] + 1; q[tl++] = ni;
    }
  }
  return d;
}
function flowDir(F, d, x, y) { // 從距離場找往目標的下一步
  const cx = clamp(Math.floor(x / TS), 0, MW - 1), cy = clamp(Math.floor(y / TS), 0, MH - 1); let best = d[cy * MW + cx], bx = 0, by = 0;
  if (best < 0) return null;
  for (const [dx, dy] of NB) {
    const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= MW || ny >= MH) continue; const v = d[ny * MW + nx];
    if (v < 0 || v >= best) continue;
    if (dx && dy && (F.t[cy * MW + nx] === 1 || F.t[ny * MW + cx] === 1)) continue;
    best = v; bx = dx; by = dy;
  }
  if (!bx && !by) return null;
  const tx = (cx + bx + 0.5) * TS, ty = (cy + by + 0.5) * TS, l = hyp(tx - x, ty - y) || 1;
  return [(tx - x) / l, (ty - y) / l];
}

// ---------- 音效（簡單 WebAudio；第一次操作後才啟動）----------
let AC = null;
function sfx(k, vol) {
  if (!SAVE || SAVE.mute) return;
  try {
    if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); }
    if (AC.state === 'suspended') AC.resume();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    const P = { hit: ['square', 220, 90, 0.07, 0.06], crit: ['sawtooth', 520, 180, 0.12, 0.08], kill: ['triangle', 160, 40, 0.18, 0.1], hurt: ['sawtooth', 140, 50, 0.2, 0.12], pick: ['sine', 520, 980, 0.16, 0.08], chest: ['triangle', 330, 880, 0.3, 0.1], skill: ['sawtooth', 90, 420, 0.3, 0.1], dash: ['sine', 700, 200, 0.12, 0.05], boom: ['sawtooth', 120, 30, 0.35, 0.14], stairs: ['sine', 440, 220, 0.4, 0.08], shoot: ['triangle', 600, 300, 0.09, 0.05], lose: ['sawtooth', 200, 40, 0.9, 0.12], win: ['sine', 440, 1320, 0.8, 0.1] }[k];
    if (!P) return;
    o.type = P[0]; o.frequency.setValueAtTime(P[1], t); o.frequency.exponentialRampToValueAtTime(Math.max(20, P[2]), t + P[3]);
    g.gain.setValueAtTime((vol || 1) * P[4], t); g.gain.exponentialRampToValueAtTime(0.0001, t + P[3]);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + P[3] + 0.02);
  } catch (e) { /* 音效失敗不影響遊戲 */ }
}

// ---------- 特效 ----------
function fxText(x, y, s, col, size, crit) { G.fx.push({ k: 'text', x: x + (Math.random() - 0.5) * 16, y, s, col, size: size || 16, crit, t: 0, life: crit ? 0.95 : 0.7 }); }
function fxAnim(key, n, x, y, w, dur, add) { G.fx.push({ k: 'anim', key, n, x, y, w, t: 0, life: dur, add }); }
function fxRing(x, y, r, col, life, w) { G.fx.push({ k: 'ring', x, y, r, col, t: 0, life: life || 0.35, w: w || 5 }); }
function fxPart(x, y, col, n, sp, up) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (0.35 + Math.random() * 0.65); G.fx.push({ k: 'part', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (up || 0), z: 0, col, t: 0, life: 0.35 + Math.random() * 0.4, s: 2 + Math.random() * 3 }); } }
function fxLine(x0, y0, x1, y1, col) { G.fx.push({ k: 'line', x0, y0, x1, y1, col, t: 0, life: 0.18 }); }
function shake(a) { G.shake = Math.min(14, Math.max(G.shake, a)); }
function hitstop(t) { G.hitstop = Math.max(G.hitstop, t); }

// ================= 開始一局 / 換層 =================
function recompute() {
  const u = G.ups, c = (id) => u[id] || 0, HD = G.HD;
  const oldMax = S ? S.maxhp : 0;
  S = {
    dmg: HD.dmg * (1 + 0.22 * c('power')) * G.mod.pDmg,
    aspd: 1 + 0.12 * c('speed'),
    mspd: HD.spd * Math.min(1.7, 1 + 0.12 * c('speed')),
    maxhp: HD.hp + 25 * c('armor'),
    dr: Math.min(0.6, 0.08 * c('armor')),
    crit: Math.min(0.85, 0.05 + 0.12 * c('crit')), critDmg: 1.8 + 0.2 * c('crit'),
    regen: 1.5 * c('regen'), vamp: 0.05 * c('vamp'),
    multi: c('multi'), thorn: c('thorn') ? 0.6 * Math.min(3, c('thorn')) : 0, luck: c('luck'),
    cool: Math.pow(0.82, c('cool')),
    burn: c('burn'), boom: c('boom'), chain: c('chain'), frost: c('frost'), frenzy: c('frenzy'), ghost: c('ghost'),
  };
  if (H && S.maxhp > oldMax) H.hp += S.maxhp - oldMax;
}
function startRun(mode, heroId) {
  const HD = HEROES[heroId];
  G = { mode, hero: heroId, HD, mod: modOf(DATE), date: DATE, floor: 0, t: 0, rt: 0, kills: 0, ups: {}, upOrder: [], offerN: 0, grid: [], state: 'play', hitstop: 0, shake: 0, slow: 0,
    fx: [], later: [], projs: [], zones: [], mons: [], chests: [], pickups: [], cam: { x: 0, y: 0 }, tr: null, stairT: 0, banner: null, hurtFlash: 0, over: false, win: false, deathTimer: 0, officialId: 0, minHpPct: 1 };
  H = { x: 0, y: 0, r: 15, hp: HD.hp, vx: 0, vy: 0, face: 1, act: 'idle', animT: 0, atkT: -1, atkCd: 0.2, atkDone: false, aim: 0, skillCd: 0, dashCd: 0, dashT: 0, dvx: 0, dvy: 0, charge: 0, chargeHit: null, inv: 0, flash: 0, dead: false, deadT: 0, frenzy: [], regenAcc: 0, moving: false };
  S = null; recompute(); H.hp = S.maxhp;
  IN.skillP = IN.dashP = false;
  enterFloor(1);
  setHud(true);
  if (mode === 'official') officialStart();
}
function spawnMon(d, f) {
  const def = d.boss ? BOSS[d.type] : MON[d.type], md = G.mod;
  const sc = d.boss ? 1 : 1 + 0.27 * (f - 1), ds = d.boss ? 1 : 1 + 0.17 * (f - 1), el = d.elite;
  const hp = def.hp * sc * md.mHp * (el ? 1.8 : 1);
  return { id: d.id, type: d.type, def, name: d.name || def.n, boss: !!d.boss, elite: el, x: d.x, y: d.y, hp, maxhp: hp, dmg: def.dmg * ds * md.mDmg * (el ? 1.25 : 1), spd: def.spd * md.mSpd * (el ? 1.08 : 1) * (d.boss ? 1 : 1),
    r: def.r * (el ? 1.2 : 1), h: def.h * (el ? 1.22 : 1), awake: false, wake: 0, room: d.room, drop: d.drop, dead: false, deathT: 0, face: Math.random() < 0.5 ? -1 : 1, act: 'idle', animT: Math.random() * 3,
    atkT: -1, atkCd: 0.3 + Math.random() * 0.7, atkDone: false, stun: 0, slowT: 0, slowF: 1, burn: null, flash: 0, kx: 0, ky: 0, bar: 0, bt: 2.4, bState: 'chase', bPhase: 0, bSum: 8, frozenT: 0 };
}
function enterFloor(f) {
  G.floor = f; const F = genFloor(DATE, f); G.F = F;
  G.mons = F.mons.map(d => spawnMon(d, f));
  G.chests = F.chests.map(c => Object.assign({ openT: -1 }, c));
  G.pickups = F.pickups.map(p => Object.assign({ t: 0 }, p));
  G.projs = []; G.zones = []; G.fx = []; G.stairT = 0; G.fT = 0;
  G.stairsOpen = !F.boss && f < MAXF; G.bossAlive = F.boss;
  H.x = F.start.x; H.y = F.start.y; H.vx = H.vy = 0; H.dashT = 0; H.charge = 0; H.atkT = -1; H.inv = 0.5;
  G.distS = bfs(F, F.stairs.x, F.stairs.y); G.distH = bfs(F, H.x, H.y); G.distHT = -1;
  G.seen = new Uint8Array(MW * MH);
  G.cam.x = H.x - VIEW.ww / 2; G.cam.y = H.y - VIEW.wh / 2; clampCam(true);
  G.banner = { t: 0, life: 2.4, a: '第 ' + f + ' 層', b: F.theme.name + (F.boss ? ' · 首領層' : '') };
  buildMapCache();
  for (const m of G.mons) sprSet(m.def.sp, m.h * VIEW.zpx);
  sprSet(G.HD.spr, G.HD.h * VIEW.zpx);
  if (G.mode === 'official') officialSnap();
}

// ================= 玩家 =================
function inputVec() {
  const k = IN.keys; let x = 0, y = 0;
  if (k.a || k.arrowleft) x -= 1; if (k.d || k.arrowright) x += 1; if (k.w || k.arrowup) y -= 1; if (k.s || k.arrowdown) y += 1;
  x += IN.jx; y += IN.jy; const l = hyp(x, y); if (l > 1) { x /= l; y /= l; } return [x, y];
}
function aspdNow() { const t = G.t; H.frenzy = H.frenzy.filter(e => e > t); return S.aspd * (1 + 0.25 * Math.min(6, H.frenzy.length)); }
function nearestMon(x, y, maxd, needLos, filt) {
  let best = null, bd = maxd;
  for (const m of G.mons) { if (m.dead || (filt && !filt(m))) continue; const d = hyp(m.x - x, m.y - y) - m.r; if (d < bd && (!needLos || los(G.F, x, y, m.x, m.y))) { bd = d; best = m; } }
  return best;
}
function updateHero(dt) {
  const F = G.F;
  if (H.dead) { H.deadT += dt; H.animT += dt; return; }
  const sp = IN.skillP, dp = IN.dashP; IN.skillP = IN.dashP = false;
  H.atkCd -= dt; H.skillCd -= dt; H.dashCd -= dt; H.inv -= dt; H.flash -= dt; H.animT += dt;
  if (S.regen > 0) { H.hp = Math.min(S.maxhp, H.hp + S.regen * dt); }
  let [ix, iy] = inputVec();
  H.moving = (ix * ix + iy * iy) > 0.04;
  // 閃避
  if (dp && H.dashCd <= 0 && H.dashT <= 0 && H.charge <= 0) {
    let dx = ix, dy = iy; if (!H.moving) { dx = H.face; dy = 0; } const l = hyp(dx, dy) || 1; dx /= l; dy /= l;
    H.dashT = 0.18; H.dvx = dx * 720; H.dvy = dy * 720; H.inv = Math.max(H.inv, 0.3); H.dashCd = 1.3 * S.cool;
    if (dx) H.face = dx > 0 ? 1 : -1;
    fxPart(H.x, H.y - 10, '#cfd6ff', 8, 120); G.fx.push({ k: 'ghost', x: H.x, y: H.y, face: H.face, t: 0, life: 0.3, n: 0 }); sfx('dash');
    if (S.ghost) dashWave();
  }
  if (sp && H.skillCd <= 0 && H.charge <= 0) castSkill();
  // 移動
  if (H.charge > 0) {
    H.charge -= dt; moveBody(F, H, H.dvx * dt, H.dvy * dt, H.r);
    if (Math.random() < 0.7) G.fx.push({ k: 'ghost', x: H.x, y: H.y, face: H.face, t: 0, life: 0.25, n: 0 });
    for (const m of G.mons) { if (m.dead || H.chargeHit.has(m.id)) continue; if (hyp(m.x - H.x, m.y - H.y) < m.r + 34) { H.chargeHit.add(m.id); hurtMon(m, S.dmg * 2.4, { stun: 1.4, kbFrom: H, kb: 260, skill: 1 }); } }
    if (H.charge <= 0) { shockwave(H.x, H.y, 135, S.dmg * 1.6, 1.0); }
  } else if (H.dashT > 0) {
    H.dashT -= dt; moveBody(F, H, H.dvx * dt, H.dvy * dt, H.r);
    if (S.ghost && H.dashT <= 0) dashWave();
  } else {
    const sp2 = S.mspd; H.vx = ix * sp2; H.vy = iy * sp2; moveBody(F, H, H.vx * dt, H.vy * dt, H.r);
    if (Math.abs(ix) > 0.15) H.face = ix > 0 ? 1 : -1;
  }
  // 自動攻擊
  if (H.atkT >= 0) {
    H.atkT += dt; const dur = H.atkDur;
    if (!H.atkDone && H.atkT >= dur * 0.42) { H.atkDone = true; heroStrike(); }
    if (H.atkT >= dur) H.atkT = -1;
  } else if (H.atkCd <= 0 && H.charge <= 0) {
    const HD = G.HD, tgt = nearestMon(H.x, H.y, HD.range, HD.ranged, null);
    if (tgt) {
      H.aim = Math.atan2(tgt.y - H.y, tgt.x - H.x); H.face = Math.cos(H.aim) >= 0 ? 1 : -1;
      const a = aspdNow(), cd = HD.cd / a; H.atkDur = clamp(cd * 0.9, 0.2, 0.44); H.atkT = 0; H.atkDone = false; H.atkCd = cd; H.tgt = tgt;
    }
  }
  H.act = H.atkT >= 0 ? 'attack' : (H.moving || H.dashT > 0 || H.charge > 0) ? 'walk' : 'idle';
  // 樓梯
  const st = G.F.stairs;
  if (G.stairsOpen && hyp(H.x - st.x, H.y - st.y) < 50) { G.stairT += dt; if (G.stairT >= 0.4) { descend(); } } else G.stairT = Math.max(0, G.stairT - dt * 2);
  // 寶箱 / 藥水
  for (const c of G.chests) { if (!c.open && hyp(H.x - c.x, H.y - c.y) < 44) { c.open = true; c.openT = 0; sfx('chest'); fxRing(c.x, c.y, 60, '#ffd36b', 0.5); fxPart(c.x, c.y - 10, '#ffd36b', 22, 220, 80); } }
  for (const p of G.pickups) {
    if (p.got) continue; const d = hyp(H.x - p.x, H.y - p.y), mag = 70 + 50 * S.luck;
    if (d < mag) { const l = d || 1; p.x += (H.x - p.x) / l * 420 * dt; p.y += (H.y - p.y) / l * 420 * dt; }
    if (d < 26) { p.got = true; const heal = S.maxhp * 0.3 * (1 + 0.5 * S.luck) * G.mod.heal; healHero(heal); sfx('pick'); fxAnim('fx_heal', 4, H.x, H.y - 30, 90, 0.5, true); }
  }
  G.pickups = G.pickups.filter(p => !p.got);
  // 小地圖視野
  const tx = Math.floor(H.x / TS), ty = Math.floor(H.y / TS);
  for (let dy = -6; dy <= 6; dy++) for (let dx = -8; dx <= 8; dx++) { const x = tx + dx, y = ty + dy; if (x >= 0 && y >= 0 && x < MW && y < MH && dx * dx / 64 + dy * dy / 36 <= 1) G.seen[y * MW + x] = 1; }
  if (tx !== G.distHT) { G.distH = bfs(F, H.x, H.y); G.distHT = tx; G.distHTy = ty; } else if (ty !== G.distHTy) { G.distH = bfs(F, H.x, H.y); G.distHTy = ty; }
}
function healHero(a) { const h = Math.min(S.maxhp - H.hp, a); H.hp += h; if (h > 0.5) fxText(H.x, H.y - 80, '+' + Math.round(h), '#6fe08a', 16); }
function dashWave() { shockwave(H.x, H.y, 110, S.dmg * 1.2, 0.5, 300); }
function shockwave(x, y, r, dmg, stun, kb) {
  fxRing(x, y, r, '#ffe0a0', 0.4, 8); fxRing(x, y, r * 0.6, '#fff', 0.3, 4); fxPart(x, y, '#e8d8b0', 12, 200); shake(8); sfx('boom');
  for (const m of G.mons) { if (m.dead) continue; if (hyp(m.x - x, m.y - y) < r + m.r) hurtMon(m, dmg, { stun, kbFrom: { x, y }, kb: kb || 200, skill: 1 }); }
}
function castSkill() {
  const HD = G.HD; H.skillCd = HD.scd * S.cool; sfx('skill'); shake(5);
  if (HD.skill === 'charge') {
    const t = nearestMon(H.x, H.y, 420, false); let dx = H.face, dy = 0;
    if (t) { dx = t.x - H.x; dy = t.y - H.y; } else { const [ix, iy] = inputVec(); if (ix || iy) { dx = ix; dy = iy; } }
    const l = hyp(dx, dy) || 1; dx /= l; dy /= l; H.face = dx >= 0 ? 1 : -1;
    H.charge = 0.28; H.dvx = dx * 1050; H.dvy = dy * 1050; H.chargeHit = new Set(); H.inv = Math.max(H.inv, 0.4);
    fxRing(H.x, H.y, 50, '#ffcf8a', 0.3);
  } else if (HD.skill === 'rain') {
    let best = null, bn = -1;
    for (const m of G.mons) { if (m.dead || hyp(m.x - H.x, m.y - H.y) > 480) continue; let n = 0; for (const o of G.mons) if (!o.dead && hyp(o.x - m.x, o.y - m.y) < 140) n++; if (n > bn) { bn = n; best = m; } }
    const x = best ? best.x : H.x + H.face * 220, y = best ? best.y : H.y;
    G.zones.push({ kind: 'rain', x, y, r: 150, t: 0, dur: 2.2, next: 0.05, dmg: S.dmg * 1.0 });
    fxRing(x, y, 150, '#ffe38a', 0.4);
  } else if (HD.skill === 'meteor') {
    const arr = G.mons.filter(m => !m.dead && hyp(m.x - H.x, m.y - H.y) < 520).sort((a, b) => hyp(a.x - H.x, a.y - H.y) - hyp(b.x - H.x, b.y - H.y)).slice(0, 4);
    for (let i = 0; i < 4; i++) { const m = arr[i % Math.max(1, arr.length)]; const x = m ? m.x + (i >= arr.length ? (Math.random() - 0.5) * 120 : 0) : H.x + H.face * (140 + i * 60) + (Math.random() - 0.5) * 80, y = m ? m.y : H.y + (Math.random() - 0.5) * 120; G.zones.push({ kind: 'meteor', x, y, r: 105, t: -i * 0.16, delay: 0.75, dmg: S.dmg * 3.6, hit: false }); }
  }
}
function heroStrike() {
  const HD = G.HD;
  if (!HD.ranged) {
    const arc = 1.25 + (S.multi ? 0.35 : 0), rng = HD.range;
    swing(arc, rng, H.aim);
    if (S.multi && Math.random() < 0.3) G.later.push({ t: 0.12, fn: () => { if (!H.dead) swing(arc, rng, H.aim); } });
    sfx('hit', 0.7);
  } else {
    const n = 1 + S.multi, sp = HD.spr === 'mage' ? 560 : 780; let a0 = H.aim;
    if (H.tgt && !H.tgt.dead) a0 = Math.atan2(H.tgt.y - H.y, H.tgt.x - H.x);
    for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17; G.projs.push({ team: 0, x: H.x + Math.cos(a) * 22, y: H.y + Math.sin(a) * 10, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 9, dmg: S.dmg, life: HD.range / sp + 0.15, kind: HD.spr === 'mage' ? 'bolt' : 'arrow', a }); }
    sfx('shoot', 0.6);
  }
}
function swing(arc, rng, aim) {
  let any = false, first = true;
  fxSwing(H.x, H.y - 22, aim, rng, arc);
  for (const m of G.mons) {
    if (m.dead) continue; const dx = m.x - H.x, dy = m.y - H.y, d = hyp(dx, dy); if (d > rng + m.r) continue;
    let da = Math.atan2(dy, dx) - aim; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283;
    if (Math.abs(da) > arc / 2 && d > m.r + 28) continue;
    heroHit(m, S.dmg, { kbFrom: H, kb: 130 }); any = true; first = false;
  }
  if (any) { hitstop(0.035); shake(3); }
}
function fxSwing(x, y, aim, r, arc) { G.fx.push({ k: 'swing', x, y, aim, r, arc, t: 0, life: 0.2 }); }
// 玩家命中（含暴擊與各種附加效果）
function heroHit(m, base, o) {
  const crit = Math.random() < S.crit; let amt = base * (crit ? S.critDmg : 1);
  o = o || {}; o.crit = crit;
  if (S.frost && m.frozenT > 0 && o.elem === 'lightning') { amt *= 2; fxText(m.x, m.y - m.h - 14, '導電!', '#8fe0ff', 14); }
  hurtMon(m, amt, o);
  if (S.vamp > 0) { const h = amt * S.vamp; H.hp = Math.min(S.maxhp, H.hp + h); }
  if (o.proc === false) return;
  if (S.burn && !m.dead) m.burn = { t: 3, dps: Math.max(m.burn ? m.burn.dps : 0, S.dmg * 0.35), tick: 0 };
  if (S.frost && !m.dead) { m.slowT = 2.2; m.slowF = 0.65; m.fstack = (m.fstack || 0) + 1; if (m.fstack >= 5 - Math.min(2, S.frost) && !m.boss) { m.frozenT = 1.0; m.stun = Math.max(m.stun, 1.0); m.fstack = 0; fxRing(m.x, m.y, 40, '#bfe9ff', 0.35); } }
  if (S.chain) {
    let src = m, left = 1 + S.chain; const used = new Set([m.id]);
    while (left-- > 0) { let best = null, bd = 190; for (const t of G.mons) { if (t.dead || used.has(t.id)) continue; const d = hyp(t.x - src.x, t.y - src.y); if (d < bd) { bd = d; best = t; } } if (!best) break; used.add(best.id); fxLine(src.x, src.y - src.h * 0.5, best.x, best.y - best.h * 0.5, '#9fd8ff'); heroHit(best, amt * 0.5, { proc: false, elem: 'lightning', noKb: 1 }); src = best; }
  }
}
// 對怪物造成傷害
function hurtMon(m, amt, o) {
  if (m.dead) return; o = o || {};
  m.hp -= amt; m.flash = 0.12; m.bar = 3; if (!m.awake) wakeMon(m);
  const big = amt >= S.dmg * 2.2;
  fxText(m.x, m.y - m.h - 6, String(Math.round(amt)), o.crit ? '#ffd23a' : o.elem === 'fire' ? '#ff9a4a' : o.elem === 'lightning' ? '#9fd8ff' : o.skill ? '#ffb86b' : '#fff', o.crit ? 26 : big ? 22 : 16, o.crit);
  if (o.crit) { fxAnim('fx_crit_flash', 3, m.x, m.y - m.h * 0.5, 80, 0.2, true); sfx('crit'); } else if (!o.noSnd) sfx('hit', 0.5);
  fxAnim('fx_hit_spark', 3, m.x + (Math.random() - 0.5) * 12, m.y - m.h * 0.5 + (Math.random() - 0.5) * 10, 46, 0.18, true);
  fxPart(m.x, m.y - m.h * 0.5, m.def.col, o.crit ? 8 : 4, 150);
  if (o.stun) m.stun = Math.max(m.stun, o.stun);
  if (o.kb && o.kbFrom && !m.boss && !o.noKb) { const dx = m.x - o.kbFrom.x, dy = m.y - o.kbFrom.y, l = hyp(dx, dy) || 1; m.kx += dx / l * o.kb * 3.5; m.ky += dy / l * o.kb * 3.5; }
  if (m.hp <= 0) killMon(m, o);
}
function wakeMon(m) {
  m.awake = true; m.wake = 0;
  for (const o of G.mons) if (!o.dead && !o.awake && o.room === m.room && !m.boss) { o.awake = true; o.atkCd = Math.max(o.atkCd, 0.3 + Math.random() * 0.5); }
}
function killMon(m, o) {
  m.dead = true; m.deathT = 0; m.hp = 0; m.animT = 0; G.kills++;
  fxPart(m.x, m.y - m.h * 0.4, m.def.col, 14, 220, 50); fxRing(m.x, m.y, m.r * 2, '#ffffff22', 0.3, 3); sfx('kill', 0.7);
  if (m.drop) G.pickups.push({ type: 'potion', x: m.x, y: m.y, t: 0 });
  if (S.frenzy) for (let i = 0; i < S.frenzy; i++) H.frenzy.push(G.t + 3);
  if (S.boom && !(o && o.boomDepth > 2)) {
    const depth = ((o && o.boomDepth) || 0) + 1, r = 95 + 12 * S.boom, dm = S.dmg * (0.9 + 0.35 * S.boom);
    fxAnim('fx_meteor', 4, m.x, m.y - 20, r * 2.1, 0.45, true); fxRing(m.x, m.y, r, '#ff9a4a', 0.3, 6); shake(5);
    for (const t of G.mons) { if (t.dead || t === m) continue; if (hyp(t.x - m.x, t.y - m.y) < r + t.r) { if (S.burn) t.burn = { t: 3, dps: Math.max(t.burn ? t.burn.dps : 0, S.dmg * 0.35), tick: 0 }; hurtMon(t, dm, { elem: 'fire', boomDepth: depth, kbFrom: m, kb: 90, noSnd: 1 }); } }
  }
  if (m.boss) {
    G.bossAlive = false; G.stairsOpen = true; hitstop(0.25); G.slow = 0.9; shake(14); sfx('boom');
    fxRing(m.x, m.y, 200, '#ffd36b', 0.8, 10); fxPart(m.x, m.y - 40, '#ffd36b', 40, 340, 80);
    for (const o2 of G.mons) if (!o2.dead && !o2.boss) { o2.hp = 0; o2.dead = true; o2.deathT = 0; o2.animT = 0; G.kills++; fxPart(o2.x, o2.y - 30, o2.def.col, 8, 160); }
    if (G.floor < MAXF) G.chests.push({ x: m.x, y: m.y + 20, open: false, openT: -1, room: m.room });
    else { G.win = true; G.winT = 2.4; G.stairsOpen = false; }
    G.banner = { t: 0, life: 2.4, a: '首領擊倒！', b: m.name };
  }
}
function hurtHero(amt, src, melee) {
  if (H.dead || H.inv > 0 || G.state !== 'play') return false;
  amt *= (1 - S.dr); H.hp -= amt; H.inv = 0.45; H.flash = 0.2; G.hurtFlash = 1; shake(7); hitstop(0.05); sfx('hurt');
  fxText(H.x, H.y - G.HD.h - 8, String(Math.round(amt)), '#ff5a4a', 20);
  fxPart(H.x, H.y - 40, '#c0392b', 10, 180);
  if (S.thorn && melee && src && !src.dead) hurtMon(src, amt * S.thorn + S.dmg * 0.3, { skill: 1, kbFrom: H, kb: 120 });
  G.minHpPct = Math.min(G.minHpPct, H.hp / S.maxhp);
  if (H.hp <= 0) { H.hp = 0; H.dead = true; H.deadT = 0; H.animT = 0; G.deathTimer = 0; G.grid[G.floor - 1] = 'x'; sfx('lose'); G.slow = 0.6; }
  return true;
}


// ================= 怪物 AI =================
function meleeHit(m) {
  const d = hyp(H.x - m.x, H.y - m.y);
  fxSwing(m.x, m.y - m.h * 0.4, Math.atan2(H.y - m.y, H.x - m.x), m.def.rng + 20, 1.6);
  if (d < m.def.rng + H.r + 24) hurtHero(m.dmg, m, true);
}
function monShoot(m, ang, spd, kind, dmg) {
  G.projs.push({ team: 1, x: m.x, y: m.y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 10, dmg: dmg || m.dmg, life: 2.2, kind: kind || m.def.proj || 'dark', a: ang });
}
function updateMons(dt) {
  const F = G.F, ms = G.mons;
  for (const m of ms) {
    if (m.dead) { m.deathT += dt; m.animT += dt; continue; }
    m.flash -= dt; m.bar -= dt; m.animT += dt;
    if (m.slowT > 0) { m.slowT -= dt; if (m.slowT <= 0) m.slowF = 1; }
    if (m.frozenT > 0) m.frozenT -= dt;
    if (m.burn) { m.burn.t -= dt; m.burn.tick -= dt; if (m.burn.tick <= 0) { m.burn.tick = 0.5; hurtMon(m, m.burn.dps * 0.5, { elem: 'fire', noSnd: 1 }); if (m.dead) continue; } if (m.burn.t <= 0) m.burn = null; }
    if (m.kx || m.ky) { moveBody(F, m, m.kx * dt, m.ky * dt, m.r); const k = Math.pow(0.0001, dt); m.kx *= k; m.ky *= k; if (Math.abs(m.kx) + Math.abs(m.ky) < 8) m.kx = m.ky = 0; }
    const dx = H.x - m.x, dy = H.y - m.y, d = hyp(dx, dy) || 1, def = m.def;
    if (!m.awake) {
      m.act = 'idle';
      if (!H.dead && d < (m.boss ? 600 : 340) && los(F, m.x, m.y, H.x, H.y)) wakeMon(m);
      continue;
    }
    if (m.stun > 0) { m.stun -= dt; m.act = 'idle'; continue; }
    if (H.dead) { m.act = 'idle'; continue; }
    if (m.boss) { bossAI(m, dt, dx, dy, d); continue; }
    const sf = m.slowF;
    if (m.atkT >= 0) {
      m.atkT += dt; const dur = def.ranged ? 0.75 : 0.62;
      if (!def.ranged && m.atkT < dur * 0.5) moveBody(F, m, dx / d * 70 * dt, dy / d * 70 * dt, m.r); // 揮擊前的小前衝
      if (!m.atkDone && m.atkT >= dur * (def.ranged ? 0.6 : 0.5)) { m.atkDone = true; if (def.ranged) { monShoot(m, Math.atan2(H.y - m.y, H.x - m.x), 285, def.proj); } else meleeHit(m); }
      if (m.atkT >= dur) { m.atkT = -1; m.atkCd = def.cd * (0.85 + Math.random() * 0.3); }
      m.act = 'attack'; continue;
    }
    m.atkCd -= dt;
    const sees = los(F, m.x, m.y, H.x, H.y);
    let mx = 0, my = 0, moving = false;
    if (def.ranged) {
      if (d < def.rng && sees && m.atkCd <= 0) { m.atkT = 0; m.atkDone = false; m.face = dx >= 0 ? 1 : -1; m.act = 'attack'; continue; }
      if (d < def.keep * 0.7 && sees) { mx = -dx / d; my = -dy / d; moving = true; }
      else if (d > def.keep || !sees) { if (sees) { mx = dx / d; my = dy / d; } else { const f = flowDir(F, G.distH, m.x, m.y); if (f) { mx = f[0]; my = f[1]; } } moving = true; }
      else { mx = -dy / d * 0.5; my = dx / d * 0.5; moving = true; } // 繞圈
    } else {
      if (d < def.rng + H.r + 6 && m.atkCd <= 0) { m.atkT = 0; m.atkDone = false; m.face = dx >= 0 ? 1 : -1; m.act = 'attack'; continue; }
      if (d > def.rng * 0.7 + H.r) { if (sees || d < 90) { mx = dx / d; my = dy / d; } else { const f = flowDir(F, G.distH, m.x, m.y); if (f) { mx = f[0]; my = f[1]; } } moving = true; }
    }
    // 彼此推開，避免疊在一起
    for (const o of ms) { if (o === m || o.dead) continue; const ox = m.x - o.x, oy = m.y - o.y, od = hyp(ox, oy), mr = m.r + o.r; if (od < mr && od > 0.01) { const p = (mr - od) / mr * 1.4; mx += ox / od * p; my += oy / od * p; moving = true; } }
    if (moving) { const l = hyp(mx, my) || 1, k = Math.min(1, l); moveBody(F, m, mx / l * k * m.spd * sf * dt, my / l * k * m.spd * sf * dt, m.r); if (Math.abs(mx) > 0.2 && !(m.atkT >= 0)) m.face = mx > 0 ? 1 : -1; }
    m.act = moving ? 'walk' : 'idle';
  }
  G.mons = ms.filter(m => !(m.dead && m.deathT > 4.5));
}
function bossAI(m, dt, dx, dy, d) {
  const F = G.F, def = m.def, enr = m.hp < m.maxhp * 0.5;
  if (enr && !m.bPhase) { m.bPhase = 1; shake(10); fxRing(m.x, m.y, 220, '#ff4a3a', 0.6, 10); G.banner = { t: 0, life: 1.6, a: '狂暴！', b: m.name + ' 憤怒了' }; sfx('boom'); }
  const sf = m.slowF * (enr ? 1.2 : 1);
  m.face = dx >= 0 ? 1 : -1;
  if (m.bState === 'chase') {
    m.bt -= dt; m.bSum -= dt;
    if (m.atkT >= 0) {
      m.atkT += dt; if (!m.atkDone && m.atkT >= 0.5) { m.atkDone = true; meleeHit(m); } if (m.atkT >= 0.8) { m.atkT = -1; m.atkCd = def.cd * (enr ? 0.7 : 1); } m.act = 'attack';
    } else {
      m.atkCd -= dt;
      if (d < def.rng + H.r + 8 && m.atkCd <= 0) { m.atkT = 0; m.atkDone = false; m.act = 'attack'; }
      else { if (d > def.rng * 0.6) { const sees = los(F, m.x, m.y, H.x, H.y); let mx = dx / d, my = dy / d; if (!sees) { const f = flowDir(F, G.distH, m.x, m.y); if (f) { mx = f[0]; my = f[1]; } } moveBody(F, m, mx * m.spd * sf * dt, my * m.spd * sf * dt, m.r); m.act = 'walk'; } else m.act = 'idle'; }
    }
    if (m.bt <= 0 && m.atkT < 0) {
      const minions = G.mons.filter(o => !o.dead && !o.boss).length, r = Math.random();
      if (m.bSum <= 0 && minions < 5) { m.bState = 'summon'; m.bt = 1.0; m.bSum = enr ? 14 : 18; }
      else if (r < 0.5) { m.bState = 'slam'; m.bt = 0.95; G.zones.push({ kind: 'slam', x: H.x, y: H.y, r: 125, t: 0, delay: 0.95, dmg: m.dmg * 1.3 }); if (enr) G.zones.push({ kind: 'slam', x: H.x + (Math.random() - 0.5) * 300, y: H.y + (Math.random() - 0.5) * 200, r: 110, t: -0.2, delay: 0.95, dmg: m.dmg * 1.3 }); }
      else { m.bState = 'fan'; m.bt = 0.8; }
      m.bFired = false; m.act = 'attack'; m.atkT = 0; m.atkDone = true;
    }
    return;
  }
  // 蓄力中（slam / fan / summon）
  m.bt -= dt; m.atkT += dt; m.act = 'attack';
  if (m.atkT > 0.6) m.atkT = 0.6;
  if (m.bState === 'fan' && !m.bFired && m.bt < 0.35) {
    m.bFired = true; const n = enr ? 11 : 7, a0 = Math.atan2(H.y - m.y, H.x - m.x), spread = enr ? 6.283 : 1.25;
    for (let i = 0; i < n; i++) monShoot(m, enr ? a0 + i * 6.283 / n : a0 + (i - (n - 1) / 2) * (spread / (n - 1)), 250, def.col === '#8fd0ff' ? 'ice' : 'fire', m.dmg * 0.55);
    shake(5);
  }
  if (m.bState === 'summon' && !m.bFired && m.bt < 0.4) {
    m.bFired = true; const tier = G.floor <= 4 ? 0 : G.floor <= 8 ? 1 : 2; fxRing(m.x, m.y, 150, '#b06aff', 0.5, 8); sfx('skill');
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + Math.random(), p = { x: m.x + Math.cos(a) * 110, y: m.y + Math.sin(a) * 80 }; if (blockedAt(F, p.x, p.y, 16)) continue; const mm = spawnMon({ id: 5000 + G.kills * 7 + i + Math.floor(G.t * 10), type: TIERS[tier + 1][i % TIERS[tier + 1].length], x: p.x, y: p.y, room: m.room, elite: false, drop: 0 }, G.floor); mm.awake = true; G.mons.push(mm); fxPart(p.x, p.y - 20, '#b06aff', 10, 160); }
  }
  if (m.bt <= 0) { m.bState = 'chase'; m.bt = enr ? 1.5 : 2.3; m.atkT = -1; m.atkCd = 0.4; }
}

// ================= 投射物與地面技能 =================
function updateProjs(dt) {
  const F = G.F;
  for (const p of G.projs) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.life <= 0) { p.dead = true; continue; }
    if (solidAt(F, p.x, p.y - 4)) { p.dead = true; fxAnim('fx_hit_spark', 3, p.x, p.y - 26, 36, 0.15, true); continue; }
    if (p.team === 0) {
      for (const m of G.mons) {
        if (m.dead || p.dead) continue;
        if (hyp(p.x - m.x, p.y - m.y) < p.r + m.r) {
          p.dead = true; heroHit(m, p.dmg, { kbFrom: { x: p.x - p.vx, y: p.y - p.vy }, kb: 90 });
          if (p.kind === 'bolt') { fxAnim('fx_meteor', 4, p.x, p.y - 20, 100, 0.3, true); for (const o of G.mons) { if (o.dead || o === m) continue; if (hyp(o.x - p.x, o.y - p.y) < 70 + o.r) heroHit(o, p.dmg * 0.6, { proc: false, noSnd: 1 }); } }
          break;
        }
      }
    } else if (!H.dead && hyp(p.x - H.x, p.y - H.y) < p.r + 14) {
      if (hurtHero(p.dmg, null, false)) p.dead = true;
    }
  }
  G.projs = G.projs.filter(p => !p.dead);
}
function updateZones(dt) {
  for (const z of G.zones) {
    z.t += dt;
    if (z.kind === 'slam') {
      if (z.t >= z.delay) { z.dead = true; fxRing(z.x, z.y, z.r, '#ff6a3a', 0.4, 8); fxAnim('fx_meteor', 4, z.x, z.y - 10, z.r * 2.2, 0.45, true); shake(8); sfx('boom'); if (!H.dead && hyp(H.x - z.x, H.y - z.y) < z.r) hurtHero(z.dmg, null, false); }
    } else if (z.kind === 'rain') {
      z.next -= dt;
      if (z.next <= 0) { z.next = 0.25; for (const m of G.mons) { if (m.dead) continue; if (hyp(m.x - z.x, m.y - z.y) < z.r + m.r) { m.slowT = 0.6; m.slowF = 0.5; hurtMon(m, z.dmg, { skill: 1, noSnd: 1 }); } } }
      if (z.t >= z.dur) z.dead = true;
    } else if (z.kind === 'meteor') {
      if (z.t >= z.delay && !z.hit) {
        z.hit = true; z.dead = true; fxRing(z.x, z.y, z.r, '#ffb050', 0.4, 8); fxAnim('fx_meteor', 4, z.x, z.y - 10, z.r * 2.4, 0.5, true); shake(7); sfx('boom');
        for (const m of G.mons) { if (m.dead) continue; if (hyp(m.x - z.x, m.y - z.y) < z.r + m.r) hurtMon(m, z.dmg, { skill: 1, stun: 0.5, kbFrom: z, kb: 160, elem: 'fire' }); }
      }
    }
  }
  G.zones = G.zones.filter(z => !z.dead);
}
function updateFx(dt) {
  for (const e of G.fx) {
    e.t += dt;
    if (e.k === 'part') { e.x += e.vx * dt; e.y += e.vy * dt; e.vy += 520 * dt; e.vx *= 0.96; }
    else if (e.k === 'text') e.y -= (e.crit ? 50 : 42) * dt;
  }
  G.fx = G.fx.filter(e => e.t < e.life);
  if (G.fx.length > 260) G.fx.splice(0, G.fx.length - 260);
  if (G.banner) { G.banner.t += dt; if (G.banner.t > G.banner.life) G.banner = null; }
  for (const c of G.chests) if (c.open && c.openT >= 0 && !c.done) { c.openT += dt; if (c.openT > 0.55 && G.state === 'play') { c.done = true; openPick(); } }
}
function clampCam(snap) {
  const mw = MW * TS, mh = MH * TS;
  let tx = H.x - VIEW.ww / 2, ty = H.y - 20 - VIEW.wh / 2;
  tx = VIEW.ww >= mw ? (mw - VIEW.ww) / 2 : clamp(tx, 0, mw - VIEW.ww); ty = VIEW.wh >= mh ? (mh - VIEW.wh) / 2 : clamp(ty, 0, mh - VIEW.wh);
  if (snap) { G.cam.x = tx; G.cam.y = ty; } else { const k = 1 - Math.pow(0.0004, 1 / 60); G.cam.x += (tx - G.cam.x) * k; G.cam.y += (ty - G.cam.y) * k; }
}

// ================= 主更新 =================
function update(dt) {
  if (!G || G.state === 'over') return;
  G.rt += dt;
  if (G.state === 'pick') return;
  if (G.hitstop > 0) { G.hitstop -= dt; for (const e of G.fx) e.t += dt * 0.25; return; }
  if (G.slow > 0) { G.slow -= dt; dt *= 0.4; }
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 30);
  if (G.hurtFlash > 0) G.hurtFlash = Math.max(0, G.hurtFlash - dt * 3.5);
  for (const l of G.later) { l.t -= dt; if (l.t <= 0) { l.fn(); l.done = true; } } G.later = G.later.filter(l => !l.done);
  if (G.state === 'trans') {
    const tr = G.tr; tr.t += dt;
    if (!tr.swapped && tr.t >= 0.35) { tr.swapped = true; healHero(S.maxhp * 0.15 * G.mod.heal); enterFloor(G.floor + 1); G.state = 'trans'; }
    if (tr.t >= 0.8) { G.state = 'play'; G.tr = null; }
    updateFx(dt); clampCam(); return;
  }
  G.t += dt; G.fT += dt;
  updateHero(dt); updateMons(dt); updateProjs(dt); updateZones(dt); updateFx(dt); clampCam();
  if (H.dead) { G.deathTimer += dt; if (G.deathTimer > 1.9) finishRun(false); }
  if (G.win) { G.winT -= dt; if (G.winT <= 0) { G.grid[G.floor - 1] = H.hp / S.maxhp >= 0.7 ? 'g' : H.hp / S.maxhp >= 0.4 ? 'y' : 'o'; finishRun(true); } }
}
function descend() {
  if (G.state !== 'play') return;
  const pct = H.hp / S.maxhp; G.grid[G.floor - 1] = pct >= 0.7 ? 'g' : pct >= 0.4 ? 'y' : 'o';
  G.state = 'trans'; G.tr = { t: 0, swapped: false }; sfx('stairs');
}
// ---------- 升級選擇 ----------
function openPick() {
  if (G.state !== 'play') return;
  G.state = 'pick'; G.offer = offerFor(DATE, G.offerN); showPickUI();
}
function choosePick(i) {
  if (!G || G.state !== 'pick') return; const u = G.offer[i]; if (!u) return;
  G.ups[u.id] = (G.ups[u.id] || 0) + 1; G.upOrder.push(u.id); G.offerN++;
  const hp0 = S.maxhp; recompute();
  if (u.id === 'armor') healHero(25);
  G.state = 'play'; hidePickUI(); sfx('pick'); fxAnim('fx_levelup', 4, H.x, H.y - 30, 130, 0.7, true); fxText(H.x, H.y - 100, u.n + ' +1', '#ffd36b', 22); fxPart(H.x, H.y - 30, '#ffd36b', 16, 200, 60);
  renderUpIcons(); if (G.mode === 'official') officialSnap();
}
// ---------- 結束 ----------
function finishRun(win) {
  if (G.state === 'over') return; G.state = 'over';
  const grid = []; for (let i = 0; i < MAXF; i++) grid.push(G.grid[i] || '-');
  const res = { date: DATE, floor: G.floor, time: Math.round(G.t), kills: G.kills, hero: G.hero, grid, ups: G.upOrder.slice(), win: !!win, mode: G.mode, mod: G.mod.n, status: 'done' };
  setHud(false); sfx(win ? 'win' : 'lose');
  recordResult(res); showResult(res, true);
}


// ================= 畫面 =================
let LIGHT = null, GLOW = null, SHADOW = null, MAPC = null, MAPK = 1;
function buildMisc() {
  const l = document.createElement('canvas'); l.width = l.height = 256; let g = l.getContext('2d');
  let gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, 'rgba(4,3,10,0)'); gr.addColorStop(0.5, 'rgba(4,3,10,0.3)'); gr.addColorStop(1, 'rgba(4,3,10,0.84)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); LIGHT = l;
  const o = document.createElement('canvas'); o.width = o.height = 128; g = o.getContext('2d');
  gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,170,80,0.55)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); GLOW = o;
  const s = document.createElement('canvas'); s.width = 64; s.height = 32; g = s.getContext('2d'); g.setTransform(1, 0, 0, 0.5, 0, 8);
  gr = g.createRadialGradient(32, 16, 2, 32, 16, 30); gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); SHADOW = s;
}
function resize() {
  const cv = $('cv'), cw = window.innerWidth, ch = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
  const z = clamp(Math.min(cw / 900, ch / 560), 0.78, 1.35);
  VIEW.cw = cw; VIEW.ch = ch; VIEW.dpr = dpr; VIEW.z = z; VIEW.zpx = z * dpr; VIEW.ww = cw / z; VIEW.wh = ch / z;
  SCACHE.clear(); if (G && G.F) { buildMapCache(); for (const m of G.mons) sprSet(m.def.sp, m.h * VIEW.zpx); sprSet(G.HD.spr, G.HD.h * VIEW.zpx); }
}
function hash2(x, y) { return ((Math.imul(x + 17, 73856093) ^ Math.imul(y + 31, 19349663)) >>> 0) % 1000 / 1000; }
// 把整層地圖預先畫到一張圖上（地板、牆、陰影、樓梯），遊戲中只要截取一塊
function buildMapCache() {
  const F = G.F, th = F.theme, k = clamp(VIEW.zpx, 1, 1.5); MAPK = k;
  const cv = document.createElement('canvas'); cv.width = Math.ceil(MW * TS * k); cv.height = Math.ceil(MH * TS * k); const g = cv.getContext('2d');
  g.scale(k, k); g.imageSmoothingQuality = 'high';
  g.fillStyle = '#050309'; g.fillRect(0, 0, MW * TS, MH * TS);
  const fT = TILEC[th.floor], wT = TILEC[th.wall];
  const wallNear = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < MW && ny < MH && F.t[ny * MW + nx] === 0) return true; } return false; };
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const px = x * TS, py = y * TS, h = hash2(x, y);
    if (F.t[y * MW + x] === 0) {
      if (fT) g.drawImage(fT, Math.floor(h * 4) * 64, 0, 64, 64, px, py, TS + 0.6, TS + 0.6); else { g.fillStyle = th.fc; g.fillRect(px, py, TS + 0.6, TS + 0.6); g.strokeStyle = 'rgba(0,0,0,.35)'; g.strokeRect(px + 1, py + 1, TS - 2, TS - 2); }
      g.fillStyle = th.tint; g.fillRect(px, py, TS + 0.6, TS + 0.6);
      g.fillStyle = 'rgba(0,0,0,' + (hash2(x + 9, y + 5) * 0.12).toFixed(3) + ')'; g.fillRect(px, py, TS + 0.6, TS + 0.6);
    } else if (!wallNear(x, y)) {
      if (wT) { g.drawImage(wT, Math.floor(h * 4) * 64, 0, 64, 64, px, py, TS + 0.6, TS + 0.6); } else { g.fillStyle = th.wc; g.fillRect(px, py, TS + 0.6, TS + 0.6); }
      g.fillStyle = 'rgba(4,3,8,0.82)'; g.fillRect(px, py, TS + 0.6, TS + 0.6);
    } else {
      if (wT) g.drawImage(wT, Math.floor(h * 4) * 64, 0, 64, 64, px, py, TS + 0.6, TS + 0.6); else { g.fillStyle = th.wc; g.fillRect(px, py, TS + 0.6, TS + 0.6); }
      g.fillStyle = th.wtint; g.fillRect(px, py, TS + 0.6, TS + 0.6);
      if (y + 1 < MH && F.t[(y + 1) * MW + x] === 0) { g.fillStyle = 'rgba(255,230,190,0.16)'; g.fillRect(px, py + TS - 4, TS, 3); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(px, py + TS - 1, TS, 1.5); }
    }
  }
  // 牆下方的陰影（讓牆有立體感）
  for (let y = 1; y < MH; y++) for (let x = 0; x < MW; x++) {
    if (F.t[y * MW + x] === 0) { if (F.t[(y - 1) * MW + x] === 1) { const gr = g.createLinearGradient(0, y * TS, 0, y * TS + 26); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x * TS, y * TS, TS, 26); }
      if (x > 0 && F.t[y * MW + x - 1] === 1) { const gr = g.createLinearGradient(x * TS, 0, x * TS + 14, 0); gr.addColorStop(0, 'rgba(0,0,0,0.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x * TS, y * TS, 14, TS); }
      if (x < MW - 1 && F.t[y * MW + x + 1] === 1) { const gr = g.createLinearGradient((x + 1) * TS, 0, (x + 1) * TS - 14, 0); gr.addColorStop(0, 'rgba(0,0,0,0.4)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect((x + 1) * TS - 14, y * TS, 14, TS); } }
  }
  // 碎石
  const rocks = ['rock_snow', 'rock_desert', 'rock_volcanic', 'rock_grass'];
  for (const d of F.decor) { if (d.k === 3) continue; const r = ATLAS.ui[rocks[d.k]]; if (!r || !IMG_OK.ui) continue; const w = d.s, h = w * r[3] / r[2]; g.globalAlpha = 0.85; g.drawImage(IMG.ui, r[0], r[1], r[2], r[3], d.x - w / 2, d.y - h / 2, w, h); g.globalAlpha = 1; }
  // 首領房的紅光、樓梯
  if (F.boss) { const r = F.rooms[F.rooms.length - 1], gr = g.createRadialGradient((r.x + r.w / 2) * TS, (r.y + r.h / 2) * TS, 10, (r.x + r.w / 2) * TS, (r.y + r.h / 2) * TS, r.w * TS * 0.55); gr.addColorStop(0, 'rgba(160,30,20,0.35)'); gr.addColorStop(1, 'rgba(160,30,20,0)'); g.fillStyle = gr; g.fillRect(r.x * TS, r.y * TS, r.w * TS, r.h * TS); }
  const st = F.stairs; g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(st.x, st.y, 66, 52, 0, 0, 7); g.fill();
  const sy = ATLAS.tile['24'];
  if (IMG_OK.tile && sy !== undefined) {
    const tc = document.createElement('canvas'); tc.width = tc.height = 128; const tg = tc.getContext('2d'); tg.drawImage(IMG.tile, 0, sy, 128, 128, 0, 0, 128, 128);
    tg.globalCompositeOperation = 'destination-in'; const rg = tg.createRadialGradient(64, 64, 30, 64, 64, 64); rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); tg.fillStyle = rg; tg.fillRect(0, 0, 128, 128);
    g.drawImage(tc, st.x - 60, st.y - 60, 120, 120);
  } else { g.fillStyle = '#5a4a3a'; g.beginPath(); g.ellipse(st.x, st.y, 46, 36, 0, 0, 7); g.fill(); }
  MAPC = cv;
}

function drawShadow(ctx, x, y, w) { ctx.drawImage(SHADOW, x - w / 2, y - w * 0.22, w, w * 0.5); }
function hpBar(ctx, x, y, w, pct, col, back) {
  ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(x - w / 2 - 1.5, y - 1.5, w + 3, 8);
  ctx.fillStyle = back || '#3a1010'; ctx.fillRect(x - w / 2, y, w, 5);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(pct, 0, 1), 5);
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(x - w / 2, y, w * clamp(pct, 0, 1), 1.6);
}
function fallbackBody(ctx, x, y, h, col, face, act, f, name) { // 沒載到美術時用簡單圖形
  const w = h * 0.5, bob = act === 'walk' ? Math.sin(f * 1.6) * 3 : 0, sq = act === 'attack' ? 1.1 : 1;
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - h * 0.4 + bob, w * 0.55 * sq, h * 0.42, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#000'; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.ellipse(x, y - h * 0.4 + bob + 4, w * 0.55 * sq, h * 0.42, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - h * 0.4 + bob, w * 0.5 * sq, h * 0.38, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(x + face * w * 0.18 - 3, y - h * 0.55 + bob, 6, 6); ctx.fillRect(x + face * w * 0.38 - 2, y - h * 0.55 + bob, 4, 6);
  if (act === 'attack') { ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + face * w * 0.5, y - h * 0.5); ctx.lineTo(x + face * (w + 22), y - h * 0.35); ctx.stroke(); }
}
function actFrame(act, e, dur) {
  if (act === 'attack') return clamp(Math.floor(e.atkT / dur * 6), 0, 5);
  if (act === 'walk') return Math.floor(e.animT * 13) % 8;
  if (act === 'death') return clamp(Math.floor(e.deathT / 0.8 * 8), 0, 7);
  return Math.floor(e.animT * 5) % 4;
}
function drawMon(ctx, m) {
  const z = VIEW.zpx, def = m.def; let al = 1;
  if (m.dead) { if (m.deathT > 3.2) al = clamp(1 - (m.deathT - 3.2) / 1.2, 0, 1); }
  if (al <= 0) return; ctx.globalAlpha = al;
  if (!m.dead) drawShadow(ctx, m.x, m.y, m.r * 3.4);
  if (m.elite && !m.dead) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,60,40,0.22)'; ctx.beginPath(); ctx.ellipse(m.x, m.y, m.r * 1.9, m.r * 0.95, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  const dur = m.boss ? 0.8 : def.ranged ? 0.75 : 0.62;
  let act = m.dead ? 'death' : m.act === 'attack' && m.atkT >= 0 ? 'attack' : m.act === 'walk' ? 'walk' : 'idle';
  let left = m.face < 0, y = m.y;
  if (act === 'attack' && !m.dead && !def.ranged && !m.boss && m.atkT < dur * 0.5) { /* 前衝由位置處理 */ }
  const f = actFrame(act, m, dur);
  const ok = drawSpr(ctx, def.sp, act, f, m.x, y, m.h, left, z, m.flash);
  if (!ok) fallbackBody(ctx, m.x, y, m.h, def.col, left ? -1 : 1, act, m.animT * 10, def.n);
  ctx.globalAlpha = 1;
  if (m.dead) return;
  if (m.frozenT > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(120,200,255,0.35)'; ctx.beginPath(); ctx.ellipse(m.x, m.y - m.h * 0.45, m.r * 1.1, m.h * 0.5, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  else if (m.slowT > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(90,160,255,0.16)'; ctx.beginPath(); ctx.ellipse(m.x, m.y - m.h * 0.45, m.r * 1.0, m.h * 0.45, 0, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  if (m.burn) drawUI(ctx, 'fx_flame_weapon_' + (Math.floor(G.rt * 12) % 4), m.x, m.y - m.h * 0.5, 44, true);
  if (m.stun > 0 && m.frozenT <= 0) { ctx.fillStyle = '#ffe36b'; for (let i = 0; i < 3; i++) { const a = G.rt * 6 + i * 2.1; ctx.beginPath(); ctx.arc(m.x + Math.cos(a) * 14, m.y - m.h - 6 + Math.sin(a) * 4, 3, 0, 7); ctx.fill(); } }
  if (m.act === 'attack' && m.atkT >= 0 && m.atkT < 0.25 && !m.boss) { ctx.fillStyle = '#ff4a3a'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', m.x, m.y - m.h - 14); }
  if (!m.boss && (m.bar > 0 || m.hp < m.maxhp)) { const w = clamp(m.r * 2.4, 36, 64); hpBar(ctx, m.x, m.y - m.h - 10, w, m.hp / m.maxhp, m.elite ? '#ff8a3a' : '#e2503e'); }
  if (m.elite) { ctx.fillStyle = '#ffb08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('精英', m.x, m.y - m.h - 15); }
}
function drawHero(ctx) {
  const z = VIEW.zpx, HD = G.HD; let act = H.dead ? 'death' : H.act, left = H.face < 0;
  drawShadow(ctx, H.x, H.y, 56);
  const blink = H.inv > 0 && !H.dead && H.hurtBlink !== false && H.dashT <= 0 && H.charge <= 0 && Math.floor(G.rt * 20) % 2 === 0;
  if (blink) ctx.globalAlpha = 0.55;
  const e = { atkT: H.atkT, animT: H.animT, deathT: H.deadT };
  const f = act === 'attack' ? clamp(Math.floor(H.atkT / H.atkDur * 6), 0, 5) : actFrame(act, e, 1);
  if (act === 'walk' && !H.moving) { /* 衝刺中沿用走路格 */ }
  if (!drawSpr(ctx, HD.spr, act, f, H.x, H.y, HD.h, left, z, H.flash)) fallbackBody(ctx, H.x, H.y, HD.h, '#c8a050', left ? -1 : 1, act, H.animT * 10, HD.n);
  ctx.globalAlpha = 1;
  if (!H.dead) {
    hpBar(ctx, H.x, H.y - HD.h - 12, 58, H.hp / S.maxhp, '#4fd16a', '#16301c');
    if (H.frenzy.length) { ctx.fillStyle = '#ff6a6a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('嗜血×' + H.frenzy.length, H.x, H.y - HD.h - 18); }
  }
}
function drawChest(ctx, c) {
  const t = G.rt;
  drawShadow(ctx, c.x, c.y + 10, 70);
  if (!c.open) {
    drawUI(ctx, 'fx_loot_glow_' + (Math.floor(t * 8) % 4), c.x, c.y - 56, 40, true, 0.9);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 4); ctx.drawImage(GLOW, c.x - 70, c.y - 70, 140, 140); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (!drawUI(ctx, 'icon_mall', c.x, c.y - 22 + Math.sin(t * 3) * 2, 62)) { ctx.fillStyle = '#a06a2a'; ctx.fillRect(c.x - 24, c.y - 34, 48, 30); ctx.fillStyle = '#ffd36b'; ctx.fillRect(c.x - 24, c.y - 22, 48, 5); }
  } else if (!c.done) {
    const k = clamp(c.openT / 0.55, 0, 1); ctx.globalAlpha = 1 - k * 0.6; drawUI(ctx, 'icon_mall', c.x, c.y - 22 - k * 20, 62 + k * 30); ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k; ctx.drawImage(GLOW, c.x - 100, c.y - 100, 200, 200); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
}
function drawPotion(ctx, p) {
  const t = G.rt, bob = Math.sin(t * 4 + p.x) * 3;
  drawShadow(ctx, p.x, p.y, 30);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5; ctx.drawImage(GLOW, p.x - 30, p.y - 36 + bob, 60, 60); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#d83a4a'; ctx.beginPath(); ctx.arc(p.x, p.y - 14 + bob, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8d8c0'; ctx.fillRect(p.x - 3, p.y - 28 + bob, 6, 8);
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(p.x - 4, p.y - 30 + bob, 8, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(p.x - 3, p.y - 17 + bob, 2.5, 0, 7); ctx.fill();
}
function drawZones(ctx) {
  for (const z of G.zones) {
    if (z.t < 0) continue;
    if (z.kind === 'slam' || z.kind === 'meteor') {
      const k = clamp(z.t / z.delay, 0, 1), col = z.kind === 'slam' ? '255,70,40' : '255,170,60';
      ctx.fillStyle = `rgba(${col},${0.10 + 0.2 * k})`; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.62, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = `rgba(${col},${0.5 + 0.4 * k})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.62, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = `rgba(${col},${0.25 + 0.3 * k})`; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r * k, z.r * 0.62 * k, 0, 0, 7); ctx.fill();
      if (z.kind === 'meteor') drawUI(ctx, 'fx_meteor_0', z.x + (1 - k) * 160, z.y - (1 - k) * 520, 110, true);
    } else if (z.kind === 'rain') {
      ctx.strokeStyle = 'rgba(255,225,130,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * 0.62, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = 'rgba(255,225,130,0.08)'; ctx.fill();
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.7, rr = (i % 3) * 0.33 * z.r + 20; drawUI(ctx, 'fx_arrow_rain_' + ((Math.floor(G.rt * 14) + i) % 4), z.x + Math.cos(a) * rr, z.y + Math.sin(a) * rr * 0.6 - 40, 120, true, 0.85); }
    }
  }
}
function drawFx(ctx) {
  for (const e of G.fx) {
    const k = e.t / e.life;
    if (e.k === 'anim') drawUI(ctx, e.key + '_' + clamp(Math.floor(k * e.n), 0, e.n - 1), e.x, e.y, e.w, e.add, 1 - k * k * 0.5);
    else if (e.k === 'ring') { ctx.strokeStyle = e.col; ctx.globalAlpha = 1 - k; ctx.lineWidth = e.w * (1 - k * 0.6); ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r * (0.25 + 0.75 * k), e.r * (0.25 + 0.75 * k) * 0.62, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
    else if (e.k === 'part') { ctx.globalAlpha = 1 - k; ctx.fillStyle = e.col; ctx.fillRect(e.x - e.s / 2, e.y - e.s / 2, e.s, e.s); ctx.globalAlpha = 1; }
    else if (e.k === 'swing') {
      const a0 = e.aim - e.arc / 2, a1 = e.aim + e.arc / 2, p = clamp(k * 1.6, 0, 1);
      ctx.save(); ctx.translate(e.x, e.y); ctx.scale(1, 0.7); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (1 - k) * 0.9;
      ctx.strokeStyle = '#fff4d0'; ctx.lineWidth = 12 * (1 - k * 0.7); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, e.r * 0.82, a0, a0 + (a1 - a0) * p); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,190,90,0.6)'; ctx.lineWidth = 22 * (1 - k * 0.7); ctx.beginPath(); ctx.arc(0, 0, e.r * 0.75, a0, a0 + (a1 - a0) * p); ctx.stroke();
      ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    } else if (e.k === 'line') {
      ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = e.col; ctx.globalAlpha = 1 - k; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(e.x0, e.y0); const mx = (e.x0 + e.x1) / 2 + (Math.random() - 0.5) * 24, my = (e.y0 + e.y1) / 2 + (Math.random() - 0.5) * 24; ctx.lineTo(mx, my); ctx.lineTo(e.x1, e.y1); ctx.stroke();
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    } else if (e.k === 'ghost') {
      ctx.globalAlpha = (1 - k) * 0.4; drawSpr(ctx, G.HD.spr, 'walk', 3, e.x, e.y, G.HD.h, e.face < 0, VIEW.zpx, 0); ctx.globalAlpha = 1;
    }
  }
  for (const p of G.projs) {
    const y = p.y - 26;
    if (p.team === 0 && p.kind === 'arrow') { ctx.save(); ctx.translate(p.x, y); ctx.rotate(p.a); ctx.fillStyle = '#ffe9a8'; ctx.fillRect(-18, -1.5, 30, 3); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(8, -4); ctx.lineTo(8, 4); ctx.fill(); ctx.restore(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5; ctx.drawImage(GLOW, p.x - 20, y - 20, 40, 40); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    else { const key = p.kind === 'bolt' ? 'fx_projectile_magic_' + (Math.floor(G.rt * 16) % 4) : p.kind === 'ice' || p.kind === 'water' ? 'fx_projectile_magic_' + (Math.floor(G.rt * 16) % 4) : 'fx_projectile_fireball_' + (Math.floor(G.rt * 16) % 4);
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55; ctx.drawImage(GLOW, p.x - 26, y - 26, 52, 52); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      if (!drawUI(ctx, key, p.x, y, 44, true)) { ctx.fillStyle = p.team ? '#b06aff' : '#7ac8ff'; ctx.beginPath(); ctx.arc(p.x, y, 8, 0, 7); ctx.fill(); }
      if (p.team === 1) { ctx.strokeStyle = 'rgba(255,60,60,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, y, 12, 0, 7); ctx.stroke(); } }
  }
}
function drawTexts(ctx) {
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const e of G.fx) {
    if (e.k !== 'text') continue; const k = e.t / e.life, pop = e.crit ? (1 + Math.max(0, 0.5 - k * 3)) : 1;
    ctx.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3; ctx.font = `900 ${Math.round(e.size * pop)}px "Noto Sans TC",system-ui,sans-serif`;
    ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 4; ctx.strokeText(e.s, e.x, e.y); ctx.fillStyle = e.col; ctx.fillText(e.s, e.x, e.y);
  }
  ctx.globalAlpha = 1;
}
function render() {
  const cv = $('cv'), ctx = cv.getContext('2d'), z = VIEW.zpx;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#06040a'; ctx.fillRect(0, 0, cv.width, cv.height);
  if (!G || !G.F || !MAPC) return;
  const F = G.F;
  let sx = 0, sy = 0; if (G.shake > 0) { sx = (Math.random() - 0.5) * G.shake; sy = (Math.random() - 0.5) * G.shake; }
  const camX = Math.round((G.cam.x + sx) * z) / z, camY = Math.round((G.cam.y + sy) * z) / z;
  ctx.setTransform(z, 0, 0, z, -camX * z, -camY * z);
  ctx.imageSmoothingQuality = 'high';
  // 地圖
  const vx0 = Math.max(0, camX), vy0 = Math.max(0, camY), vw = Math.min(VIEW.ww + 2, MW * TS - vx0), vh = Math.min(VIEW.wh + 2, MH * TS - vy0);
  ctx.drawImage(MAPC, vx0 * MAPK, vy0 * MAPK, vw * MAPK, vh * MAPK, vx0, vy0, vw, vh);
  const t = G.rt, x0 = camX - 80, x1 = camX + VIEW.ww + 80, y0 = camY - 120, y1 = camY + VIEW.wh + 120;
  // 樓梯傳送光
  const st = F.stairs;
  if (G.stairsOpen) { drawUI(ctx, 'fx_portal_spin_' + (Math.floor(t * 10) % 4), st.x, st.y - 8, 118, true, 0.9); if (G.stairT > 0) { ctx.strokeStyle = '#9fffb0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(st.x, st.y - 8, 56, -1.57, -1.57 + 6.283 * clamp(G.stairT / 0.4, 0, 1)); ctx.stroke(); } }
  else { ctx.strokeStyle = 'rgba(255,70,60,' + (0.45 + 0.2 * Math.sin(t * 3)) + ')'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(st.x, st.y, 54, 36, 0, 0, 7); ctx.stroke(); if (F.boss) { ctx.fillStyle = 'rgba(255,120,100,0.9)'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('封印 · 擊倒首領', st.x, st.y + 4); } }
  drawZones(ctx);
  // 火把（牆上）
  for (const tc of F.torches) { if (tc.x < x0 || tc.x > x1 || tc.y < y0 || tc.y > y1) continue; drawUI(ctx, 'fx_flame_weapon_' + (Math.floor(t * 9 + tc.ph) % 4), tc.x, tc.y + 20, 30, true, 0.95); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(tc.x - 3, tc.y + 18, 6, 14); }
  // 排序後的角色
  for (const m of G.mons) if (m.dead && m.x > x0 && m.x < x1 && m.y > y0 && m.y < y1) drawMon(ctx, m);
  const list = [];
  for (const m of G.mons) if (!m.dead && m.x > x0 && m.x < x1 && m.y > y0 && m.y < y1) list.push([m.y, 0, m]);
  for (const c of G.chests) list.push([c.y, 1, c]);
  for (const p of G.pickups) list.push([p.y, 2, p]);
  list.push([H.y, 3, H]); list.sort((a, b) => a[0] - b[0]);
  for (const [, k, o] of list) { if (k === 0) drawMon(ctx, o); else if (k === 1) drawChest(ctx, o); else if (k === 2) drawPotion(ctx, o); else drawHero(ctx); }
  drawFx(ctx);
  // 黑暗與光
  const lr = 560 * G.mod.light, hsx = H.x, hsy = H.y - 30;
  ctx.drawImage(LIGHT, hsx - lr, hsy - lr, lr * 2, lr * 2);
  ctx.fillStyle = 'rgba(4,3,10,0.84)';
  ctx.fillRect(x0 - 300, y0 - 300, VIEW.ww + 760, hsy - lr - (y0 - 300)); ctx.fillRect(x0 - 300, hsy + lr, VIEW.ww + 760, y1 + 300 - (hsy + lr));
  ctx.fillRect(x0 - 300, hsy - lr, hsx - lr - (x0 - 300), lr * 2); ctx.fillRect(hsx + lr, hsy - lr, x1 + 300 - (hsx + lr), lr * 2);
  ctx.globalCompositeOperation = 'lighter';
  for (const tc of F.torches) { if (tc.x < x0 || tc.x > x1 || tc.y < y0 || tc.y > y1) continue; ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 7 + tc.ph * 3); ctx.drawImage(GLOW, tc.x - 150, tc.y - 120, 300, 300); }
  ctx.globalAlpha = 0.28; ctx.drawImage(GLOW, H.x - 130, H.y - 160, 260, 260); ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  drawTexts(ctx);
  // 畫面空間
  ctx.setTransform(VIEW.dpr, 0, 0, VIEW.dpr, 0, 0);
  const toS = (x, y) => [(x - camX) * VIEW.z, (y - camY) * VIEW.z];
  const mk = (x, y, col, sym) => { const [px, py] = toS(x, y), m = 26; if (px > m && px < VIEW.cw - m && py > m + 50 && py < VIEW.ch - m) return; const cx = VIEW.cw / 2, cy = VIEW.ch / 2, dx = px - cx, dy = py - cy, k = Math.min((cx - m) / Math.abs(dx || 1), (cy - m - 40) / Math.abs(dy || 1)); const ex = cx + dx * k, ey = cy + dy * k + 10; ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.atan2(dy, dx)); ctx.globalAlpha = 0.9; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-8, -9); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = col; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(sym, ex - Math.cos(Math.atan2(dy, dx)) * 24, ey - Math.sin(Math.atan2(dy, dx)) * 24 + 4); };
  if (!H.dead) { mk(st.x, st.y, G.stairsOpen ? '#7dffa0' : '#ff7a6a', G.stairsOpen ? '樓梯' : '封印'); for (const c of G.chests) if (!c.open) mk(c.x, c.y, '#ffd36b', '寶箱'); }
  // 受傷紅暈
  if (G.hurtFlash > 0) { const g2 = ctx.createRadialGradient(VIEW.cw / 2, VIEW.ch / 2, Math.min(VIEW.cw, VIEW.ch) * 0.3, VIEW.cw / 2, VIEW.ch / 2, Math.hypot(VIEW.cw, VIEW.ch) * 0.55); g2.addColorStop(0, 'rgba(200,20,20,0)'); g2.addColorStop(1, 'rgba(200,20,20,' + (0.55 * G.hurtFlash) + ')'); ctx.fillStyle = g2; ctx.fillRect(0, 0, VIEW.cw, VIEW.ch); }
  if (H.dead) { ctx.fillStyle = 'rgba(40,0,0,' + clamp(H.deadT / 1.6, 0, 0.6) + ')'; ctx.fillRect(0, 0, VIEW.cw, VIEW.ch); }
  if (G.state === 'trans' && G.tr) { const a = G.tr.t < 0.35 ? G.tr.t / 0.35 : 1 - (G.tr.t - 0.35) / 0.45; ctx.fillStyle = 'rgba(0,0,0,' + clamp(a, 0, 1) + ')'; ctx.fillRect(0, 0, VIEW.cw, VIEW.ch); }
}
// 小地圖
let miniT = 0;
function drawMini() {
  const c = $('mini'); if (!c || !G || !G.F) return; const g = c.getContext('2d'), F = G.F, s = 4;
  g.clearRect(0, 0, c.width, c.height); g.fillStyle = 'rgba(8,6,12,0.7)'; g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (G.seen[y * MW + x] && F.t[y * MW + x] === 0) { g.fillStyle = '#4a4455'; g.fillRect(x * s, y * s, s, s); }
  const st = F.stairs, sx = Math.floor(st.x / TS), sy = Math.floor(st.y / TS);
  if (G.seen[sy * MW + sx] || G.fT > 5) { g.fillStyle = G.stairsOpen ? '#7dffa0' : '#ff6a5a'; g.fillRect(sx * s - 2, sy * s - 2, 8, 8); }
  for (const ch of G.chests) if (!ch.open) { g.fillStyle = '#ffd36b'; g.fillRect(Math.floor(ch.x / TS) * s, Math.floor(ch.y / TS) * s, 5, 5); }
  for (const m of G.mons) if (!m.dead && G.seen[Math.floor(m.y / TS) * MW + Math.floor(m.x / TS)]) { g.fillStyle = m.boss ? '#ff3a3a' : '#d05a4a'; const r = m.boss ? 5 : 3; g.fillRect(m.x / TS * s - r / 2, m.y / TS * s - r / 2, r, r); }
  g.fillStyle = '#fff'; g.fillRect(H.x / TS * s - 2, H.y / TS * s - 2, 5, 5);
}


// ================= 存檔 =================
function defaultSave() { return { v: 1, days: {}, dbg: {}, history: [], hero: 'knight', mute: false, seenHow: false }; }
function loadSave() {
  try { const j = JSON.parse(localStorage.getItem(SAVE_KEY)); if (j && j.v === 1) return Object.assign(defaultSave(), j); } catch (e) { /* 存檔壞了就重來 */ }
  return defaultSave();
}
function saveNow() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* 無痕模式等情況：不存也能玩 */ } }
function box() { return DEBUG_DATE ? SAVE.dbg : SAVE.days; }
function dayRec(d) { const b = box(); if (!b[d]) b[d] = { official: null, practice: 0 }; return b[d]; }
// 上次正式挑戰中途離開（關頁面）→ 視為在該層死亡，照樣計入
function finalizeRunning() {
  let note = null;
  for (const [cont, isDbg] of [[SAVE.days, false], [SAVE.dbg, true]]) for (const d in cont) {
    const o = cont[d].official; if (!o || o.status !== 'running') continue;
    const grid = []; for (let i = 0; i < MAXF; i++) grid.push(o.grid && o.grid[i] ? o.grid[i] : '-'); grid[o.floor - 1] = 'x';
    const res = { date: d, floor: o.floor, time: Math.round(o.time || 0), kills: o.kills || 0, hero: o.hero, grid, ups: o.ups || [], win: false, mode: 'official', status: 'abandoned', mod: o.mod };
    cont[d].official = res; if (!isDbg) SAVE.history.push(res); note = `上次的正式挑戰中途離開，已計為第 ${res.floor} 層（${d}）`;
  }
  if (note) saveNow(); return note;
}
function officialStart() { const r = dayRec(DATE); r.official = { status: 'running', hero: G.hero, floor: 1, time: 0, kills: 0, grid: [], ups: [], mod: G.mod.n }; saveNow(); }
function officialSnap() { const r = dayRec(DATE), o = r.official; if (!o || o.status !== 'running') return; o.floor = G.floor; o.time = Math.round(G.t); o.kills = G.kills; o.grid = G.grid.slice(); o.ups = G.upOrder.slice(); saveNow(); }
function recordResult(res) {
  const r = dayRec(DATE);
  if (res.mode === 'official') { r.official = res; if (!DEBUG_DATE) { SAVE.history.push(res); if (SAVE.history.length > 300) SAVE.history.shift(); } } else r.practice = (r.practice || 0) + 1;
  saveNow();
}
function streakInfo() {
  const ds = Object.keys(SAVE.days).filter(d => { const o = SAVE.days[d].official; return o && o.status !== 'running'; }).sort();
  const set = new Set(ds); let cur = 0, d = REAL_TODAY; if (!set.has(d)) d = addDays(d, -1); while (set.has(d)) { cur++; d = addDays(d, -1); }
  let best = 0, run = 0, prev = null; for (const x of ds) { run = (prev && addDays(prev, 1) === x) ? run + 1 : 1; best = Math.max(best, run); prev = x; }
  let bestFloor = 0; for (const h of SAVE.history) bestFloor = Math.max(bestFloor, h.floor); return { cur, best, total: ds.length, bestFloor };
}

// ================= 小工具 =================
let toastT = 0;
function toast(s) { const t = $('toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
function show(id) { for (const s of ['sLoad', 'sHome', 'sPick', 'sResult', 'sPause', 'sHow', 'sHist']) $(s).classList.toggle('on', s === id); }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function gridEl(grid) { const g = el('div', 'grid'); for (let i = 0; i < MAXF; i++) g.appendChild(el('i', grid[i] && grid[i] !== '-' ? grid[i] : 'n')); return g; }
const GRID_EMOJI = { g: '🟩', y: '🟨', o: '🟧', x: '🟥', '-': '⬛' };
function shareText(res) {
  const lines = [`今日地城 #${dayNo(res.date)} · ${res.date}${res.mode === 'practice' ? '（練習・不計分）' : ''}${DEBUG_DATE && res.mode === 'official' ? '（測試日期）' : ''}`];
  const hd = HEROES[res.hero];
  lines.push(`${hd.emoji} ${hd.n} · ${res.win ? '👑 通關 12 層' : '第 ' + res.floor + ' 層'} · ⏱ ${FMT(res.time)} · ☠ ${res.kills}`);
  for (let r = 0; r < 2; r++) lines.push(res.grid.slice(r * 6, r * 6 + 6).map(c => GRID_EMOJI[c] || '⬛').join(''));
  if (res.ups && res.ups.length) lines.push(res.ups.map(id => UPID[id] ? UPID[id].em : '').join(''));
  lines.push(location.origin + location.pathname);
  return lines.join('\n');
}
function copyFallback(txt) { const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); return ok; }
function copyText(txt) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).then(() => true).catch(() => copyFallback(txt));
  return Promise.resolve(copyFallback(txt));
}

// ================= 首頁 =================
let selHero = 'knight';
function showHome() {
  G = null; setHud(false); const P = $('homeP'); P.innerHTML = ''; show('sHome');
  const mod = modOf(DATE), rec = dayRec(DATE), off = rec.official, st = streakInfo();
  P.appendChild(el('div', '', `<h1>今日地城</h1><div class="sub">DAILY DUNGEON · 今天全世界打同一座</div>`));
  P.appendChild(el('div', 'box', `<b>${DATE}</b> · 第 <b>${dayNo(DATE)}</b> 號地城${DEBUG_DATE ? ' <span class="stamp pr" style="font-size:11px">測試日期</span>' : ''}<br>今日規則：<b style="color:#ffd36b">${mod.n}</b> — ${mod.d}<br>首領：${[4, 8, 12].map(f => `第${f}層 ${bossOf(DATE, f).name}（${BOSS[bossOf(DATE, f).id].n}）`).join(' ／ ')}<br>今日第一個寶箱：${offerFor(DATE, 0).map(u => u.n).join(' / ')}`));
  P.appendChild(el('div', 'box', `🔥 連續挑戰 <b>${st.cur}</b> 天（最長 ${st.best} 天） · 歷史最深 <b>${st.bestFloor || '—'}</b> 層 · 共挑戰 ${st.total} 天`));
  const hs = el('div', 'heroes');
  for (const id in HEROES) {
    const h = HEROES[id], c = el('div', 'hc' + (id === selHero ? ' sel' : ''));
    c.appendChild(portrait(h.spr, 70)); c.appendChild(el('div', 'nm', h.n)); c.appendChild(el('div', 'ds', h.d)); c.appendChild(el('div', 'sk', '技能：' + h.sn));
    c.onclick = () => { selHero = id; SAVE.hero = id; saveNow(); showHome(); };
    hs.appendChild(c);
  }
  P.appendChild(hs);
  P.appendChild(el('div', 'box', `<b>${HEROES[selHero].sn}</b>：${HEROES[selHero].sd}（冷卻 ${HEROES[selHero].scd} 秒）`));
  const b1 = el('button', 'btn big');
  if (off && off.status !== 'running') { b1.textContent = `今日正式挑戰已用掉（第 ${off.floor} 層）— 看成績卡`; b1.style.fontSize = '16px'; b1.onclick = () => showResult(off, false); }
  else { b1.textContent = '⚔ 正式挑戰（每日 1 次）'; b1.onclick = () => { if (confirm('正式挑戰一天只有一次，開始後就算用掉了（中途離開也會計入）。\n要開始嗎？')) beginRun('official'); }; }
  P.appendChild(b1);
  const b2 = el('button', 'btn big prac', `練習（不限次數・不計分）${rec.practice ? ' · 今天練習 ' + rec.practice + ' 次' : ''}`); b2.style.fontSize = '17px'; b2.onclick = () => beginRun('practice'); P.appendChild(b2);
  const r2 = el('div', 'row');
  const b3 = el('button', 'btn dim', '玩法說明'); b3.style.flex = 1; b3.onclick = showHow;
  const b4 = el('button', 'btn dim', '歷史紀錄'); b4.style.flex = 1; b4.onclick = showHist;
  r2.appendChild(b3); r2.appendChild(b4); P.appendChild(r2);
  if (DEBUG_DATE) { const b5 = el('button', 'btn dim', '（測試）清除這個日期的正式紀錄'); b5.onclick = () => { delete SAVE.dbg[DATE]; saveNow(); showHome(); }; P.appendChild(b5); }
  if (pendingNote) { toast(pendingNote); pendingNote = null; }
}
let pendingNote = null;
function showHow() {
  const P = $('howP'); P.innerHTML = '<h2>玩法說明</h2>';
  P.appendChild(el('div', 'box', `<b>目標</b>：一路往下打，看你能走到第幾層（最深 12 層）。死亡就結束。<br><b>今日地城</b>：地圖、怪物、掉落、寶箱選項由日期決定，今天所有人都一樣——輸了只能怪自己。<br><b>操作</b>：電腦 WASD／方向鍵移動，<b>自動攻擊</b>最近的敵人；E 放技能、Space 閃避（短暫無敵）。手機：按住畫面拖曳出搖桿，右下角兩個按鈕。<br><b>寶箱</b>：碰到就開，從 3 個強化選 1 個。強化之間有組合，例如 烈焰＋爆裂、冰霜＋雷鏈。<br><b>樓梯</b>：站上去 0.4 秒下樓。第 4、8、12 層是首領層，擊倒才能下樓；第 12 層的首領倒下就通關。<br><b>藥水</b>：紅色小瓶，走過去回血。<br><b>正式挑戰</b>一天只有 1 次，成績進入歷史與連續天數；<b>練習</b>不限次數，完全不計分。<br><b>分享</b>：結束後按「複製成績」，貼到群組跟朋友比。`));
  const b = el('button', 'btn big', '知道了'); b.onclick = () => { SAVE.seenHow = true; saveNow(); showHome(); }; P.appendChild(b); show('sHow');
}
function showHist() {
  const P = $('histP'); P.innerHTML = '<h2>歷史紀錄</h2>'; const st = streakInfo();
  P.appendChild(el('div', 'box', `目前連續 <b>${st.cur}</b> 天 · 最長 <b>${st.best}</b> 天 · 歷史最深 <b>${st.bestFloor || '—'}</b> 層（只算正式挑戰）`));
  const h = SAVE.history.slice().reverse().slice(0, 40);
  if (!h.length) P.appendChild(el('div', 'box', '還沒有正式挑戰的紀錄。'));
  else { const t = el('table', 'lb'); t.innerHTML = '<tr><td>日期</td><td>英雄</td><td>層數</td><td>時間</td><td>擊殺</td></tr>' + h.map(x => `<tr><td>${x.date}${x.status === 'abandoned' ? ' <span class="chip">中途離開</span>' : ''}</td><td>${HEROES[x.hero] ? HEROES[x.hero].n : ''}</td><td><b>${x.win ? '通關' : x.floor}</b></td><td>${FMT(x.time)}</td><td>${x.kills}</td></tr>`).join(''); P.appendChild(t); }
  const b = el('button', 'btn big', '返回'); b.onclick = showHome; P.appendChild(b); show('sHist');
}

// ================= 成績卡 =================
function showResult(res, fresh) {
  const P = $('resP'); P.innerHTML = ''; show('sResult');
  const isP = res.mode === 'practice', hd = HEROES[res.hero];
  P.appendChild(el('div', '', `<div class="sub">今日地城 #${dayNo(res.date)} · ${res.date}</div>` + (isP ? `<div style="margin:6px 0"><span class="stamp pr">練習 · 不計分</span></div>` : `<div style="margin:6px 0"><span class="stamp off">正式挑戰${res.status === 'abandoned' ? ' · 中途離開' : ''}${DEBUG_DATE ? ' · 測試日期' : ''}</span></div>`) + `<div class="big-n">${res.win ? '👑 通關！' : '第 ' + res.floor + ' 層'}</div><div class="sub">${hd.n} · 規則：${res.mod || modOf(res.date).n}</div>`));
  P.appendChild(el('div', 'stats', `<div><b>${FMT(res.time)}</b><span>時間</span></div><div><b>${res.kills}</b><span>擊殺</span></div><div><b>${res.ups.length}</b><span>強化</span></div>`));
  P.appendChild(gridEl(res.grid));
  P.appendChild(el('div', 'sub', '綠＝剩血多 · 黃＝普通 · 橘＝殘血 · 紅＝倒在這層 · 黑＝沒到'));
  const ur = el('div', 'up-row'); const cnt = {}; res.ups.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  for (const id in cnt) { const w = el('div', 'u', ''); w.style.position = 'relative'; w.appendChild(iconEl(UPID[id].ic, 34)); if (cnt[id] > 1) { const b = el('b', '', '×' + cnt[id]); b.style.cssText = 'position:absolute;right:-2px;bottom:-3px;font-size:11px;background:#000c;border-radius:6px;padding:0 3px;color:#ffd36b'; w.appendChild(b); } w.title = UPID[id].n; ur.appendChild(w); }
  if (res.ups.length) P.appendChild(ur);
  // 模擬排行
  const gh = ghostsFor(res.date), better = gh.filter(g => ghostScore(g) > ghostScore(res)).length, rank = better + 1;
  const me = { name: '你', floor: res.floor, kills: res.kills, me: 1, win: res.win };
  const all = gh.slice(0, better).concat([me], gh.slice(better));
  const rowH = (i) => { const g = all[i]; return `<tr class="${g.me ? 'me' : ''}"><td>#${i + 1}</td><td>${g.name}${g.me ? '' : '<span class="chip">模擬</span>'}</td><td>${g.win ? '通關' : '第 ' + g.floor + ' 層'} · 擊殺 ${g.kills}</td></tr>`; };
  const near = []; for (let i = Math.max(0, rank - 2); i <= Math.min(all.length - 1, rank); i++) near.push(i);
  const lb = el('div', '', `<div class="sub">今日排行 <span class="chip">模擬資料 · 非真人</span></div><table class="lb" id="lbT">${near.map(rowH).join('')}</table><div class="sub">101 人（100 位模擬玩家＋你）中排第 <b style="color:#ffe3a8">${rank}</b> 名 · 超過 ${Math.round((1 - better / 100) * 100)}% 的模擬玩家 · <a href="#" id="lbMore" style="color:#9fd8ff">看前三名</a></div>`);
  P.appendChild(lb);
  lb.querySelector('#lbMore').onclick = (e) => { e.preventDefault(); const idx = [0, 1, 2]; for (const i of near) if (!idx.includes(i)) idx.push(i); idx.sort((x, y) => x - y); let h = '', prev = -1; for (const i of idx) { if (prev >= 0 && i - prev > 1) h += '<tr><td colspan="3" style="text-align:center;color:#6d6150">⋯</td></tr>'; prev = i; h += rowH(i); } lb.querySelector('#lbT').innerHTML = h; e.target.remove(); };
  const cp = el('button', 'btn big', isP ? '複製練習成績' : '📋 複製成績'); cp.onclick = () => { const t = shareText(res); copyText(t).then(ok => { if (ok) toast('已複製，貼到群組吧！'); else { toast('無法自動複製，請手動複製下方文字'); let ta = P.querySelector('textarea'); if (!ta) { ta = el('textarea', 'cp'); P.insertBefore(ta, cp.nextSibling); } ta.value = t; ta.style.userSelect = 'text'; ta.focus(); ta.select(); } }); };
  P.appendChild(cp);
  const r = el('div', 'row'); const a = el('button', 'btn prac', '再練習一次'); a.style.flex = 1; a.onclick = () => { selHero = res.hero; beginRun('practice'); };
  const b = el('button', 'btn dim', '回首頁'); b.style.flex = 1; b.onclick = showHome; r.appendChild(a); r.appendChild(b); P.appendChild(r);
}

// ================= 遊戲中的 UI =================
function beginRun(mode) {
  show(null); PAUSED = false;
  startRun(mode, selHero); renderUpIcons(); initButtons(); showStamp();
  if (!SAVE.seenHow) { SAVE.seenHow = true; saveNow(); toast('WASD／拖曳移動 · 自動攻擊 · E 技能 · Space 閃避'); }
}
function showStamp() {
  const r = $('ribbon'); if (G.mode === 'practice') { r.className = 'pr'; r.textContent = '練習模式 · 不計分'; } else if (DEBUG_DATE) { r.className = 'dbg'; r.textContent = '測試日期 ' + DATE; } else { r.className = 'off'; r.textContent = '正式挑戰 · ' + DATE; }
}
function setHud(on) { $('hud').classList.toggle('on', on); if (!on) { $('joy').style.display = 'none'; IN.jx = IN.jy = 0; } }
let lastHud = {};
function initButtons() {
  const b = $('bSkill'); b.querySelector('.nm2').textContent = G.HD.sn; b.querySelectorAll('.ic').forEach(e => e.remove()); const ic = iconEl(G.HD.ic, 44); b.insertBefore(ic, b.firstChild); lastHud = {};
}
function renderUpIcons() {
  const c = $('upIcons'); c.innerHTML = ''; const cnt = {}; G.upOrder.forEach(id => cnt[id] = (cnt[id] || 0) + 1);
  for (const id in cnt) { const w = el('div', 'u'); w.appendChild(iconEl(UPID[id].ic, 26)); if (cnt[id] > 1) w.appendChild(el('b', '', cnt[id])); c.appendChild(w); }
}
function updHud() {
  if (!G || !H) return;
  const hp = Math.ceil(H.hp), k = hp + '/' + S.maxhp; if (lastHud.hp !== k) { lastHud.hp = k; $('hpTxt').textContent = k; const i = $('hpBar').firstChild; i.style.width = (H.hp / S.maxhp * 100) + '%'; i.className = H.hp / S.maxhp < 0.3 ? 'low' : ''; }
  const inf = `第 <span>${G.floor}</span>/${MAXF} 層 · ${FMT(G.t)} · ☠${G.kills}`; if (lastHud.inf !== inf) { lastHud.inf = inf; $('info').innerHTML = inf; }
  const sb = $('bSkill'), cd = Math.max(0, H.skillCd), tot = G.HD.scd * S.cool; const k2 = cd > 0 ? Math.ceil(cd) : 0;
  sb.querySelector('.cd').style.height = (cd > 0 ? cd / tot * 100 : 0) + '%'; if (lastHud.s !== k2) { lastHud.s = k2; sb.querySelector('.cdt').textContent = k2 || ''; sb.classList.toggle('rdy', !k2); }
  const db = $('bDash'), dc = Math.max(0, H.dashCd), dt2 = 1.3 * S.cool, k3 = dc > 0 ? Math.ceil(dc * 10) : 0;
  db.querySelector('.cd').style.height = (dc > 0 ? dc / dt2 * 100 : 0) + '%'; if (lastHud.d !== k3) { lastHud.d = k3; db.querySelector('.cdt').textContent = ''; db.classList.toggle('rdy', !k3); }
  const boss = G.mons.find(m => m.boss && !m.dead && m.awake), bb = $('bossBar');
  if (boss) { bb.style.display = 'block'; $('bossName').textContent = boss.name + '（' + boss.def.n + '）'; bb.querySelector('i').style.width = (boss.hp / boss.maxhp * 100) + '%'; } else bb.style.display = 'none';
  const bn = $('banner'); if (G.banner) { const b = G.banner, a = Math.min(1, b.t * 4, (b.life - b.t) * 3); bn.style.opacity = Math.max(0, a); bn.firstChild.textContent = b.a; bn.lastChild.textContent = b.b; bn.style.transform = `scale(${1 + (1 - Math.min(1, b.t * 3)) * 0.2})`; } else bn.style.opacity = 0;
}
function showPickUI() {
  const C = $('pickCards'); C.innerHTML = ''; $('pickSub').textContent = `第 ${G.offerN + 1} 個寶箱 · 今天全世界看到的選項都一樣`;
  G.offer.forEach((u, i) => {
    const own = G.ups[u.id] || 0, c = el('div', 'card'); c.appendChild(el('div', 'key', '按 ' + (i + 1))); const ic = iconEl(u.ic, 56); ic.style.margin = '0 auto'; c.appendChild(ic);
    c.appendChild(el('div', 'nm', u.n)); c.appendChild(el('div', 'ds', u.d(own + 1, G.HD))); c.appendChild(el('div', 'own', own ? `已有 ×${own} → ×${own + 1}` : '新強化'));
    if (u.syn) { const hot = (G.ups[u.syn] || 0) > 0; c.appendChild(el('div', 'syn' + (hot ? ' hot' : ''), (hot ? '★ 組合成立！' : '') + u.synt)); }
    c.onclick = () => choosePick(i); C.appendChild(c);
  });
  show('sPick');
}
function hidePickUI() { show(null); }
function pauseGame(on) {
  if (!G || G.state === 'over' || G.state === 'pick') return;
  PAUSED = on; if (on) { $('pauseSub').textContent = G.mode === 'official' ? '正式挑戰：放棄會以目前層數計入成績' : '練習模式：放棄不會留下任何紀錄'; $('bMute').textContent = SAVE.mute ? '音效：關（點一下開啟）' : '音效：開（點一下關閉）'; show('sPause'); } else show(null);
}

// ================= 輸入 =================
const KEYMAP = { ' ': 'dash', shift: 'dash', l: 'dash', e: 'skill', q: 'skill', j: 'skill', k: 'skill' };
window.addEventListener('keydown', (ev) => {
  const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  if (k === 'escape' || k === 'p') { if (G && G.state !== 'over') pauseGame(!PAUSED); return; }
  if (G && G.state === 'pick' && ['1', '2', '3'].includes(k)) { choosePick(Number(k) - 1); return; }
  IN.keys[k] = true; const a = KEYMAP[k]; if (a === 'skill' && !ev.repeat) IN.skillP = true; if (a === 'dash' && !ev.repeat) IN.dashP = true;
  sfxUnlock();
});
window.addEventListener('keyup', (ev) => { IN.keys[ev.key.toLowerCase()] = false; });
window.addEventListener('blur', () => { IN.keys = {}; IN.jx = IN.jy = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.state === 'play' && !PAUSED) pauseGame(true); });
function sfxUnlock() { if (!AC && SAVE && !SAVE.mute) { try { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } catch (e) { /* 沒有音效也可以 */ } } if (AC && AC.state === 'suspended') AC.resume(); }
// 搖桿：觸控、滑鼠按住拖曳都可以
let joyId = null, joyO = null;
function setupJoy() {
  const cv = $('cv'), joy = $('joy'), knob = joy.firstElementChild, R = 54;
  cv.addEventListener('pointerdown', (e) => {
    sfxUnlock(); if (!G || G.state === 'over' || PAUSED || joyId !== null) return;
    joyId = e.pointerId; joyO = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId);
    joy.style.display = 'block'; joy.style.left = joyO.x + 'px'; joy.style.top = joyO.y + 'px'; knob.style.transform = 'translate(0,0)'; e.preventDefault();
  });
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyId) return; let dx = e.clientX - joyO.x, dy = e.clientY - joyO.y; const l = hyp(dx, dy);
    if (l > R) { dx = dx / l * R; dy = dy / l * R; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; const m = hyp(dx, dy) / R; IN.jx = m < 0.12 ? 0 : dx / R; IN.jy = m < 0.12 ? 0 : dy / R;
  });
  const up = (e) => { if (e.pointerId !== joyId) return; joyId = null; IN.jx = IN.jy = 0; joy.style.display = 'none'; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  const btn = (id, fn) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); sfxUnlock(); fn(); }); };
  btn('bSkill', () => { IN.skillP = true; }); btn('bDash', () => { IN.dashP = true; });
  $('bPause').addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); pauseGame(true); });
  $('bResume').onclick = () => pauseGame(false);
  $('bMute').onclick = () => { SAVE.mute = !SAVE.mute; saveNow(); $('bMute').textContent = SAVE.mute ? '音效：關（點一下開啟）' : '音效：開（點一下關閉）'; };
  $('bQuit').onclick = () => {
    if (!G) return;
    if (G.mode === 'official') { if (!confirm('放棄正式挑戰？將以目前層數計入成績。')) return; G.grid[G.floor - 1] = 'x'; PAUSED = false; finishRun(false); }
    else { PAUSED = false; G = null; showHome(); }
  };
  document.addEventListener('contextmenu', e => e.preventDefault());
}

// ================= 自動遊玩（測試用：?bot=1）=================
let BOT = { goal: null, field: null, gk: '', skill: Number(QS.get('bskill')) || 0.75 };
function botTick() {
  if (!G || G.state !== 'play' || H.dead) { IN.jx = IN.jy = 0; return; }
  const F = G.F, near = [];
  for (const m of G.mons) if (!m.dead && m.awake) { const d = hyp(m.x - H.x, m.y - H.y); if (d < 420) near.push([d, m]); } near.sort((a, b) => a[0] - b[0]);
  let gx, gy, mode = 'go';
  const boss = G.mons.find(m => m.boss && !m.dead);
  const chest = G.chests.find(c => !c.open);
  if (boss) { gx = boss.x; gy = boss.y; } else if (chest && G.fT < 90) { gx = chest.x; gy = chest.y; } else { gx = F.stairs.x; gy = F.stairs.y; }
  const pot = G.pickups.find(p => hyp(p.x - H.x, p.y - H.y) < 380); if (pot && H.hp < S.maxhp * 0.7) { gx = pot.x; gy = pot.y; }
  let vx = 0, vy = 0;
  const HD = G.HD, tn = near[0];
  // 躲地面攻擊
  let danger = null; for (const z of G.zones) if (z.kind === 'slam' && z.t > 0 && hyp(H.x - z.x, H.y - z.y) < z.r + 40) danger = z;
  if (danger && Math.random() < BOT.skill + 0.2) { const dx = H.x - danger.x, dy = H.y - danger.y, l = hyp(dx, dy) || 1; vx = dx / l; vy = dy / l; mode = 'dodge'; }
  else if (tn) {
    const [d, m] = tn;
    if (HD.ranged) { if (d < 210 && H.hp > 0) { vx = -(m.x - H.x) / d; vy = -(m.y - H.y) / d; mode = 'kite'; } else if (d > 300) { vx = (m.x - H.x) / d; vy = (m.y - H.y) / d; } else { vx = -(m.y - H.y) / d * 0.5; vy = (m.x - H.x) / d * 0.5; } }
    else { if (H.hp < S.maxhp * 0.3 && !boss) { vx = -(m.x - H.x) / d; vy = -(m.y - H.y) / d; mode = 'flee'; } else if (d > HD.range * 0.7) { vx = (m.x - H.x) / d; vy = (m.y - H.y) / d; } else { vx = -(m.y - H.y) / d * 0.3; vy = (m.x - H.x) / d * 0.3; } }
  }
  if (mode === 'go' && !tn) {
    const gk = Math.floor(gx) + ',' + Math.floor(gy); if (BOT.gk !== gk) { BOT.gk = gk; BOT.field = bfs(F, gx, gy); }
    const f = flowDir(F, BOT.field, H.x, H.y); if (f) { vx = f[0]; vy = f[1]; if (hyp(gx - H.x, gy - H.y) < 90) { vx = (gx - H.x) / hyp(gx - H.x, gy - H.y); vy = (gy - H.y) / hyp(gx - H.x, gy - H.y); } }
  } else if (mode === 'go' && tn) { // 有敵人但邊走邊打：不看到就往目標走一點
    const gk = Math.floor(gx) + ',' + Math.floor(gy); if (BOT.gk !== gk) { BOT.gk = gk; BOT.field = bfs(F, gx, gy); }
    const f = flowDir(F, BOT.field, H.x, H.y); if (f && (HD.ranged ? tn[0] > 300 : false)) { vx = f[0]; vy = f[1]; }
  }
  // 牆邊卡住時沿著路徑走
  IN.jx = vx; IN.jy = vy;
  if (near.length && H.skillCd <= 0 && (near.length >= 2 || boss) && Math.random() < 0.2) IN.skillP = true;
  // 閃避敵人的揮擊（看到頭上的驚嘆號就閃）
  for (const m of G.mons) if (!m.dead && m.atkT >= 0 && m.atkT < 0.25 && hyp(m.x - H.x, m.y - H.y) < m.def.rng + 50 && H.dashCd <= 0 && Math.random() < BOT.skill * 0.12) { IN.dashP = true; break; }
  // 閃避敵方彈幕
  for (const p of G.projs) if (p.team === 1 && hyp(p.x - H.x, p.y - H.y) < 120 && H.dashCd <= 0 && Math.random() < BOT.skill * 0.3) { IN.dashP = true; break; }
}
function botPick() { const i = Math.floor(Math.random() * 3); choosePick(i); }


// ================= 主迴圈 =================
let lastT = 0, acc = 0, fpsN = 0, fpsT = 0, FPS = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (ts - lastT) / 1000 || 0.016); lastT = ts;
  fpsN++; fpsT += dt; if (fpsT >= 1) { FPS = fpsN / fpsT; fpsN = 0; fpsT = 0; }
  if (G && !PAUSED) {
    acc += dt * DBG.speed; let n = 0;
    while (acc >= 1 / 60 && n < 24) {
      if (DBG.bot) { if (G.state === 'pick') botPick(); else botTick(); }
      update(1 / 60); acc -= 1 / 60; n++; if (!G || G.state === 'over') break;
    }
    if (acc > 0.2) acc = 0;
  }
  if (G && G.F) { render(); updHud(); miniT += dt; if (miniT > 0.12) { miniT = 0; drawMini(); } }
  else { const cv = $('cv'), g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#06040a'; g.fillRect(0, 0, cv.width, cv.height); }
}
// ================= 開機 =================
function boot() {
  SAVE = loadSave(); selHero = HEROES[SAVE.hero] ? SAVE.hero : 'knight';
  buildMisc(); resize(); setupJoy();
  window.addEventListener('resize', resize);
  pendingNote = finalizeRunning();
  show('sLoad');
  loadArt(() => {
    resize();
    if (!SAVE.seenHow && !QS.get('nohow')) showHow(); else showHome();
    if (QS.get('autostart')) { selHero = QS.get('hero') && HEROES[QS.get('hero')] ? QS.get('hero') : selHero; beginRun(QS.get('autostart') === 'official' ? 'official' : 'practice'); }
  });
  requestAnimationFrame(frame);
}
// 除錯 / 測試入口
window.__proto = {
  get G() { return G; }, get H() { return H; }, get S() { return S; }, get SAVE() { return SAVE; }, get FPS() { return FPS; },
  DATE, DEBUG_DATE, dungeonHash, genFloor, offerFor, modOf, ghostsFor, shareText, streakInfo, HEROES, MON, BOSS, IMG_OK,
  start: (mode, hero) => { selHero = hero || selHero; beginRun(mode || 'practice'); },
  step: (sec) => { const n = Math.round(sec * 60); for (let i = 0; i < n && G && G.state !== 'over'; i++) { if (DBG.bot) { if (G.state === 'pick') botPick(); else botTick(); } update(1 / 60); } },
  goFloor: (f) => { while (G && G.floor < f) { enterFloor(G.floor + 1); } },
  setBot: (v) => { DBG.bot = !!v; }, setSpeed: (v) => { DBG.speed = v; },
  mapPng: () => MAPC.toDataURL("image/jpeg", 0.7), showHome, showResult, render, resize, pick: choosePick, recompute, hurtHero, openPick, finishRun, enterFloor, spawnMon,
};
boot();

})();
