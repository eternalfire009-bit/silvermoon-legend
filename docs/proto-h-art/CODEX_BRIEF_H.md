# CODEX_BRIEF_H — 銀月大陸（proto-h）美術・短版任務單（v2：全量製作）

本檔是 [CODEX_FULL_BRIEF.txt](CODEX_FULL_BRIEF.txt) 的摘要；貼給 Codex 的是 CODEX_FULL_BRIEF.txt。

- 規格：[ART_SPEC_H.md](ART_SPEC_H.md)（v2，2026-12-10）；清單：[art-assets-h.csv](art-assets-h.csv)（482 項：123 個 GLB、358 張 2D、1 個骨架腳本）。
- 順序：B1 修正（PR #9）→ B2 角色 → B3 怪物／王／建築 → B4 樹石道具地形 → B5 2D 圖示／背包／商店背景／地圖 → B6 HUD／商城／外觀／FX。每批一個 PR（`art-h/batch-N`），不 merge。
- 批次數量：B1 31 項（GLB 7／2D 23）；B3 60 項（GLB 35／2D 25）；B2 43 項（GLB 30／2D 13）；B4 72 項（GLB 51／2D 21）；B5 173 項（GLB 0／2D 173）；B6 103 項（GLB 0／2D 103）。
- 品質門檻提高：三角面有下限、動畫幅度下限（Walk 腿 ≥56°…）、Death 倒地、等級可讀性、頭像主體 80–90%、圖示不透明底板（見規格 §2、§3.4、§3.5.1、§3.6、§5.5）。
- 不得修改：`src/**`、`src/game/SilverMoon.tsx`、`public/legion/**`、`public/proto-h/index.html`、`public/proto-h/game.js`、`robot.glb`、`public/assets/**`、舊文件、docs/proto-h-art/ 內的規格與工具。
