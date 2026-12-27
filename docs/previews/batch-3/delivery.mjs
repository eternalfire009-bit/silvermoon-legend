import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const records=JSON.parse(fs.readFileSync(path.join(here,'manifest.json'),'utf8').replace(/^\uFEFF/,''));
const animations=JSON.parse(fs.readFileSync(path.join(here,'animation-manifest.json'),'utf8').replace(/^\uFEFF/,''));
const qaPath=path.join(here,'qa.json');
const qa=fs.existsSync(qaPath)?JSON.parse(fs.readFileSync(qaPath,'utf8').replace(/^\uFEFF/,'')):null;
const pages=fs.readdirSync(here).filter(x=>/^contact-\d+\.png$/.test(x)).sort((a,b)=>Number(a.match(/\d+/)[0])-Number(b.match(/\d+/)[0]));
const actionNames={idle:'待機',walk:'走路',attack:'攻擊',hit:'受擊',death:'死亡'};
const lines=['【這是 Codex 的驗收報告】','',
'發起人：Codex','代表對象：使用者（僅限使用者已授權範圍）',
'授權範圍：提交 silvermoon-legend 美術資產供審核；不修改遊戲程式、不合併 main。',
'目標：交付清單中的美術資產及可重現的技術檢查。','內容：','',
'# 美術預覽與交付索引','',
'此頁可直接在手機 GitHub 開啟。點縮圖可放大；動態預覽分別提供深、淺底對照。','',
'圖片尚需主導端放入遊戲做手機美術驗收；技術檢查通過不等同於實機驗收。','',
'## 數量與容量','',
'- 正式資產：'+records.length+' 張 PNG。',
'- 動作預覽：'+animations.length+' 個 GIF。',
'- PNG 容量：'+(records.reduce((s,e)=>s+fs.statSync(path.resolve(here,'../../../public/assets',e.file)).size,0)/1048576).toFixed(1)+' MiB。',
'- 技術檢查：'+(qa&&qa.errors.length===0?'通過，詳見 [qa.json](qa.json)。':'尚未完成；不得據此宣稱整批已通過。'),'',
'## 縮圖',''];
for(const p of pages)lines.push('!['+p+']('+p+')','');
lines.push("\n## 視覺檢查與驗收界線\n\n- 全部動畫格已展開目視檢查；兩批共 340 組動畫、6,354 格，修正 11 組動作／特效。詳見 [完整檢查紀錄](REVIEW.md)。\n- 三種地形重畫完成，21 種材質均附四變體重複與混合鋪設圖。刻意石縫與材質重複週期仍保留。\n- 390×844 瀏覽器素材預覽已檢查：全圖載入、動作有不同影格、播放會前進、無橫向溢出。這不是手機遊戲實機驗收。\n- 手機可直接查看本 GitHub 頁面的 GIF、分格圖與 [手機尺寸預覽](mobile-viewer.png)。viewer.html 需透過本機 HTTP 服務開啟，GitHub 原始檔頁不會執行 HTML。\n- 正式遊戲接線與最終手機美術驗收由主導端依 CODEX_BRIEF 完成。\n");
lines.push('## 檔案與動畫','',
'| 編號 | 中文名稱 | 正式 PNG | 動作預覽 |','|---|---|---|---|');
for(const e of records){
 const an=animations.filter(a=>a.id===e.id||a.id.startsWith(e.id+'_'));
 lines.push('| '+e.id+' | '+e.name+' | [圖片](../../../public/assets/'+e.file+') | '+an.map(a=>'['+a.id.slice(e.id.length).replace(/^_/,'')+'動畫](animations/'+a.id+'.gif)').join(' · ')+' |');
}
lines.push('','## 接線資訊','',
'- [完整清單與 SHA-256](coverage.csv)、[圖集與腳底錨點](manifest.json)、[動作索引](animation-manifest.json)。',
'- 怪物與 BOSS 採 256×256 單格、4 方向、104 格圖集；待機 4、走路 8、攻擊 6、受擊 2、死亡 6 格。此為新版審核要求，取代舊 CSV 的單方向排版。',
'- 地形每種 4 個 256×256 變化；NPC、寵物、圖示其餘規格見 manifest。',
'- 變身外觀沿用指定怪物完整圖集；未把相同外觀宣稱為另一張獨立原畫。',
'- 美術圖集尚未修改遊戲程式接線。','',
'## 重現檢查','',
'在 PowerShell 7 執行本目錄 validate.ps1，並指定 -Priority '+records[0]?.priority+'。預覽可由 preview.ps1、animate.ps1 重建；後者需要 Node.js。',
'');
fs.writeFileSync(path.join(here,'README.md'),lines.join('\n'));
console.log('Delivery index: '+records.length+' assets');

