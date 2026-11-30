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
lines.push("\n## 視覺審核範圍與尚待確認\n\n- 已檢查全批靜態縮圖的深／淺底可讀性、全部新怪物走路首格，並抽查多方向與各動作。所有動作 GIF 均已產生並核對影格數；未逐幀人工驗收全部動畫。\n- 地形另附 terrain/ 中每個變體的 2×2 重複拼接圖。雪地與大理石已重畫；部分材質仍能辨認重複週期或細微接線（例如大理石、水面、塔牆），尚不宣稱達到像素級無縫。不同變體互拼也需實機覆驗。\n- 動作之間的輪廓／大小銜接、死亡落地感、75–90 px 實際遊戲尺寸下的動態觀感，仍需手機實機驗收。對齊腳底並不代表每個像素的姿態連續性均已驗收。\n- 完整 ID 清單見下表與 coverage.csv。這是 301 項的圖檔交付，不是 301 項皆已通過主導端驗收。\n");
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

