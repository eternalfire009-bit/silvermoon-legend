# CODEX_BRIEF — 銀月傳說 美術替換任務

你（Codex）負責為 repo `eternalfire009-bit/silvermoon-legend` 繪製**替換用的 2D 美術資產**。主導與驗收由 Claude 端負責。

## 要做什麼

1. 先完整閱讀：
   - `docs/ART_SPEC.md`（風格、透視、光線、技術規格、錨點、方向與影格、資料夾）
   - `docs/art-assets.csv`（全部 539 項資產清單：檔名、像素、影格、方向、優先級、描述）
   - `docs/reference/*.png`（**目前遊戲內程式繪製的圖，就是品質與構圖基準**）
   - 可用 `docs/README-ART.md` 當目錄。
2. 依 CSV 的 `priority` 分批交付：**P1 → P2 → P3**。每一批一個 git 分支、一個 Pull Request：
   - `art/batch-1`（P1）、`art/batch-2`（P2）、`art/batch-3`（P3）
   - 大批可再切小，例如 `art/batch-1a` 角色與怪物、`art/batch-1b` 裝備圖示、`art/batch-1c` 村莊。分支名保持 `art/batch-N` 或 `art/batch-N` 加後綴。
3. 檔案放進 `public/assets/<filename>`（CSV 的 `filename` 已含分類資料夾）。**檔名、每格像素尺寸、影格數、方向數、錨點必須與 CSV / ART_SPEC 完全一致。**
4. 每批附一張接觸表（contact sheet）預覽：`docs/previews/batch-N.png`（該批所有資產縮排在一張圖上，並標註 id），放進同一個 Pull Request。切小批時用 `docs/previews/batch-1a.png` 這類檔名。
5. PR 描述列出：本批完成的 id、做不到或偏離規格的項目、不確定處。

請先交 **P1 的第一小批（3 個職業 base 角色＋5 隻開場怪物＋5 件裝備圖示）** 讓風格先被確認，再大量生產。

## 禁止事項

- **不得修改 `src/` 底下任何遊戲程式碼**（遊戲稍後由我們接線）。
- **不得修改或推送到其他 repo**（例如 `bed-hero`、`miao-tea-ios-test`）。只在 `silvermoon-legend` 這個 repo 工作。
- 不要改 `docs/` 內的規格檔（`ART_SPEC.md`、`art-assets.csv`、本 brief、reference）。有疑問請寫在 PR 描述。
- 不要用像素風（pixel art）、不要 Q 版／幼稚風；不要在圖上畫文字（遊戲自己疊文字）。
- 不要直接 push 到 `main`。一律走 `art/batch-N` 分支與 Pull Request。

## 驗收方式

我們會逐批檢查：尺寸／透明背景／錨點／影格順序與精靈表排版／風格是否達到 `docs/reference` 的水準，並可能退回修改。通過後再由我們把圖片接到遊戲裡；在那之前，repo 裡的 PNG 不會自動出現在遊戲畫面中。
