# Batch-1 修訂：接線資料

本批依 main `826e56e` 的 ART_SPEC 第 7 節輸出；新的方向／影格規定優先於舊 CSV。規格原檔與遊戲 src 不修改。

## 圖集與座標

所有角色、怪物單格 256×256，地面基準 (128,216)，方向編號 0=南／正面、1=東／向右、2=北／背面、3=西／向左。PNG 保留 Alpha；陰影由遊戲另畫。

角色每動作一檔，列為方向、欄為動作影格。待機4、走路8、攻擊6、受擊2、死亡6。建議先驗法師走路與攻擊，再調整各動作播放速度；GIF 的120ms僅是審核用節奏。

怪物維持 CSV 原檔名，每檔2048×3328，8欄13列，共104格。動作按以下順序連續存放：

| 動作 | firstFrame | 每方向影格 |
|---|---:|---:|
| idle | 0 | 4 |
| walk | 16 | 8 |
| attack | 48 | 6 |
| hit | 72 | 2 |
| death | 80 | 6 |

以零起算：`index = firstFrame + direction * framesPerDirection + frame`，來源矩形 `x=(index%8)*256, y=floor(index/8)*256, w=256, h=256`。不得沿用舊版「六格走路＋兩格攻擊」解讀這批怪物圖。

NPC保留176×170單格、12欄1列；前4格待機、後8格走路，錨點(88,147)。裝備為96×96。建築和道具保留CSV單格尺寸。地磚每類4個256×256變體，水平排成1024×256，純俯視、全不透明。

## 預覽與驗證範圍

- `manifest.json`：正式檔案、尺寸、SHA256、怪物動作索引。
- `coverage.csv`：原P1清單逐項對照。
- `animation-manifest.json`：59個角色／怪物／NPC動作預覽的來源座標。
- `qa.json`：實際像素掃描、檔案雜湊與GIF影格檢查。透明邊界判讀使用alpha>8，忽略幾乎不可見的量化雜點。
- `proofs/`：深／淺底縮放對照；`animations/`：GIF動作；`terrain-proof/`：每個地磚變體3×3重複鋪排。
- `prompts.json`：內建imagegen的生成、修正提示集。所有原畫均使用內建imagegen；PowerShell/System.Drawing只做分格、縮放、圖集排列、預覽與檢查。

技術檢查不能代替手機實機美術驗收。角色自然動作、打擊時點、整體比例、貼圖拼接感受與最終載入表現，請以這批PR的手機試看版覆驗。此PR未接線，不會自行替換正式遊戲畫面。

已知限制：石板路部分變體仍有可察覺的接縫／重複圖案，尚未宣稱完全符合四向無縫驗收；請優先查看 terrain-proof/tile_cobble.png。角色／怪物採規格允許的四方向，未製作建議的八方向。共 238 項為檔案覆蓋數，不等同 238 項美術驗收通過。

## 重建工具

已有最終PNG時，可執行 `preview.ps1`、`animate.ps1`、`terrain-proof.ps1`、`validate.ps1` 重新產生預覽與檢查。需Windows PowerShell 7/.NET的System.Drawing與Node.js；不需額外套件。

`export.ps1` 和 `finalize.ps1` 是產圖工作端使用的打包步驟，前者需要未提交的本機原稿metadata。這些原稿位置不會洩漏到交付清單中；重新作畫可參考提示集。
