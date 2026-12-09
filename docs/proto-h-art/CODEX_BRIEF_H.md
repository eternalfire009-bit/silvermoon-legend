# CODEX_BRIEF_H — 銀月大陸（proto-h）3D 美術重做・短版任務單

你（Codex）負責為 repo `eternalfire009-bit/silvermoon-legend` 的 3D 遊戲「原型 H：銀月大陸」製作**替換用美術**。主導與驗收由 Claude 端負責。目前遊戲裡除了玩家機器人，其餘全是程式用方塊／圓柱拼的積木；這次要換成真正的低多邊形 3D 模型（glTF `.glb`）和配套 2D 圖。**先做 Pilot batch 1 讓我們看效果，不要做別的。**

## 先讀

1. `docs/proto-h-art/ART_SPEC_H.md`（完整規格；§3 3D 標準、§4 實測尺寸、§5 2D 標準、§6 資料夾與 Git、§9 Pilot）
2. `docs/proto-h-art/art-assets-h.csv`（全部 367 項；Pilot 是 `batch` 欄為 `B1` 的 30 項）
3. `docs/proto-h-art/scale_reference_h.json`（現行積木的實測尺寸）
4. `docs/proto-h-art/reference/*.jpg`（現行畫面）
5. 對照格式：舊 2D 遊戲的 `docs/ART_SPEC.md`、`docs/CODEX_BRIEF.md`

## 要做什麼（Pilot batch 1）

- 3D（7 個 GLB）：`bld_main`（3 個外觀等級＋殘骸）、`bld_barracks`、`bld_magic`、`bld_ironmine`、`unit_shield`（含動畫）、`mob_slime`（含動畫）、`boss_mini_lord`（含動畫）
- 共用：`palette_h.png`＋`palette_h.json`（256×256 色盤）、`rig_humanoid_h.py`（共用人形骨架）
- 2D：9 張頭像（從 GLB 渲染）、4 個資源圖示（木材／石材／鐵礦／魔晶）、2 圈地形各 4 張 512×512 無縫磚（新手平原、蠍沙丘）
- 預覽：每個 GLB 一張 `_previews/<id>_turn.png`（含遊戲鏡頭視角）＋整批接觸表 `docs/proto-h-art/previews/batch-1.png`

## 核心規則（細節看 ART_SPEC_H.md）

- glTF 2.0 `.glb`；**1 單位 = 1 公尺；+Y 向上；正面朝 +Z；原點在底部中心**；全部 Apply Transforms
- 低多邊形、平面著色；**共用一張 256×256 色盤貼圖**，UV 縮到色盤格中央；**不烘焙光影**；材質只能叫 `Atlas／Tint／Glow／Leaf`，每個 GLB 最多 3 個
- 三角面上限：建築 ≤3000（主基地 ≤5000）、士兵 ≤1500、史萊姆 ≤500、小王 ≤4000
- 建築用節點表示外觀等級：`Base／T2_Add／T3_Add／Ruin／FlagCloth`；屋頂只用色盤第 10 列
- 動畫剪輯名固定：`Idle／Walk／Run／Attack／Hit／Death`（小王另有 `Slam`），30 fps，in-place；各剪輯包圍盒一致、腳底在 y=0
- 尺寸要貼近 §4 的實測值（鏡頭約每公尺 52 px，小於 0.1 m 的細節看不到）
- 每個模型交：`.glb`＋Blender Python 生成腳本（`art-src/proto-h/<id>.py`）＋預覽圖；PR 前跑 `python3 docs/proto-h-art/tools/validate_glb_h.py <glb> --cat …` 並把結果貼進 PR
- 圖上不要文字；2D 不要像素風、不要 Q 版；透明 WebP

## 資料夾與 Git

- 分支 `art-h/batch-1`，開 **Pull Request**，**不要 merge**，不要 push `main`
- 只能新增：`public/proto-h/art/**`、`art-src/proto-h/**`、`docs/proto-h-art/previews/**`
- **不得修改**：`src/**`、`public/proto-h/index.html`、`public/proto-h/game.js`、`public/proto-h/robot.glb`、`public/assets/**`、`docs/ART_SPEC.md`、`docs/CODEX_BRIEF.md`、`docs/proto-h-art/` 內的規格與工具
- 不要動其他 repo（`bed-hero`、`miao-tea-ios-test`）

## PR 描述請寫

完成的 ID；沒做到或偏離規格處；每個 GLB 的三角面／檔案大小／骨頭數（validator 輸出）；有疑問的地方。

## 驗收

我們會跑 validator、看接觸表與遊戲鏡頭視角，再接進遊戲的可選預覽模式 `?art=new` 實際看（預設仍是舊畫面）。通過後才開下一批；在那之前，repo 裡的新檔案不會出現在遊戲畫面。可能會退回修改。
