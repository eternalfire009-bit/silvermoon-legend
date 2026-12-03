# Batch 6：六件退修交付

【這是 Codex 的驗收報告】
發起人：Codex
代表對象：使用者（僅限使用者已授權範圍）
授權範圍：只讀審核，不修改；交付六件指定美術及檢查資料，不合併、不部署。
目標：修正巴拉卡斯 attack 尺寸，恢復五種地形的材質細節並維持拼接。
內容：

本批基於 PR #7 的 `a866adcda318263caac0bedbf2078b763a8174ee`。PR #7 尚未合併，因此新 PR 暫以 `art/batch-5-review-complete` 為 base，避免重複顯示前批 77 件。先合併 #7，再將本 PR 改為 main；本批沒有自動合併任何 PR。

## 六件清單

| ID | 改動 | 預覽 |
|---|---|---|
| boss_valakas | attack 24 格，同方向固定比例放大；其他 80 格逐像素不變 | [前後比較](valakas-attack-compare.png) |
| tile_cobble | 清楚石板、石縫與磨損邊緣 | [4×4](tile_cobble-4x4.png) · [前後](tile_cobble-compare.png) |
| tile_town_wall | 純俯視城牆頂走道、大塊石板與兩側頂石 | [4×4](tile_town_wall-4x4.png) · [前後](tile_town_wall-compare.png) |
| tile_tower_wall | 可辨認的錯縫石磚砌法 | [4×4](tile_tower_wall-4x4.png) · [前後](tile_tower_wall-compare.png) |
| tile_water | 波紋、亮暗及四個內部細節變體 | [4×4](tile_water-4x4.png) · [前後](tile_water-compare.png) |
| tile_marble_floor | 大理石紋、菱形拼花與細金屬嵌線 | [4×4](tile_marble_floor-4x4.png) · [前後](tile_marble_floor-compare.png) |

[六件接觸表](../batch-6.png) · [逐格資料與雜湊](qa.json) · [產圖提示詞](prompts.json)

## 尺寸與腳底

alpha ≥40 可見包圍框，以同方向 idle 第 0 格高度為基準。不是骨架高度，張翅會影響量測。

| 方向 | 修前最低高度比 | 修後最低高度比 | 同方向統一縮放 |
|---|---:|---:|---:|
| S | 0.8415 | 0.9329 | 1.1052 |
| E | 0.7778 | 0.9306 | 1.1957 |
| N | 0.8443 | 0.9281 | 1.1015 |
| W | 0.8102 | 0.9270 | 1.1478 |

24 格全部大於 0.9，整體範圍 0.9270–1.1095；底端採 exclusive y=216，無碰邊、無 alpha 1–39。atlas 2048×3328 不變，僅 attack index 48–71；walk、idle、hit、death 共80格的解碼像素雜湊與基底一致。

## 地形製作與檢查

用內建 imagegen 重畫材質，再裁出四個變體，輸出既有 1024×256 橫排格式。沒有整圖模糊或降對比。輸出時僅在每格最外側 6 px 以逐漸減弱的 RGB 色差補償統一邊界；保留原來的內部紋理，沒有用雜訊取代材質。每格中央 244×244（90.84%）與新生成的裁切圖逐像素一致。邊界處理見 [TileEdges.cs](TileEdges.cs)。

5 張均完全不透明，各有4張不同的解碼像素。每種地形的 16 種變體配對在水平、垂直接邊逐像素相等（edgeMismatches=0）。附完整1024×1024混合4×4，不只展示同一格重複。前後比較也使用混合變體。

**驗證界線：** 邊界像素一致不等於所有花紋在任何縮放下都完美連續；已人工檢視混合鋪排及材質辨識度，最終觀感仍交由手機試看版驗收。未修改遊戲或宣稱已完成實機接入。

## 重跑檢查

Windows PowerShell：
```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File docs/previews/batch-6-review/verify.ps1
```

檢查六件完整 SHA256、尺寸、影格唯一性、低alpha、24格大小及腳底、其他80格不變、5×16組邊界相等、變更範圍及 git diff --check。QA 中保留基底逐格雜湊。

只改六張素材與本批交付文件；src/、既有規格/CSV、其他圖保持不變。可選的惡魔/紅龍輪廓、lava/sand、技能框顏色本批未處理。
