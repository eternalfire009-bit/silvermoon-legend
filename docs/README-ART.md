# 銀月傳說 — 美術規格包

這個資料夾是給 Codex（繪製）與驗收用的美術規格，不是遊戲本體。遊戲程式仍在 `eternalfire009-bit/silvermoon-legend`，目前所有畫面都是 Canvas 程序繪製；圖片驗收通過後才會接線。

**請先讀下面四份，再開始畫。**

| 文件 | 用途 |
|---|---|
| [ART_SPEC.md](ART_SPEC.md) | 風格、透視、光線、檔案規格、錨點、方向與影格、資料夾、分類說明 |
| [art-assets.csv](art-assets.csv) | 全部 539 項資產的 id、中文名、檔名、寬高、影格、方向、優先級、描述 |
| [CODEX_BRIEF.md](CODEX_BRIEF.md) | 給 Codex 的交付規則：分批分支、PR、接觸表、禁止改程式 |
| [reference/](reference/) | 目前遊戲內程式繪製的接觸表，就是品質與構圖基準 |

`reference/` 內的圖：

- `hero_current_all_views.png` — 三職業主角（品質棒）
- `monsters_current.png` — 怪物與首領
- `icons_equipment_current.png` — 裝備圖示
- `icons_items_current.png` — 藥水、卷軸、材料
- `icons_skills_current.png` — 技能圖示
- `buildings_current.png` — 村莊與城內建築
- `trees_current.png` — 樹木
- `caves_current.png` — 副本入口
- `props_npcs_current.png` — 噴水池、雕像、道具、NPC
- `tiles_current.png` — 地磚

## 資產數量（依 category）

| category | 數量 | 放到 |
|---|---|---|
| characters | 22 | `public/assets/characters/` |
| monsters | 51 | `public/assets/monsters/` |
| bosses | 13 | `public/assets/bosses/` |
| npcs | 38 | `public/assets/npcs/` |
| pets | 10 | `public/assets/pets/` |
| equipment | 193 | `public/assets/equipment/` |
| items | 26 | `public/assets/items/` |
| skills | 43 | `public/assets/skills/` |
| buffs | 25 | `public/assets/buffs/` |
| ui | 20 | `public/assets/ui/` |
| terrain | 26 | `public/assets/terrain/` |
| buildings | 10 | `public/assets/buildings/` |
| props | 40 | `public/assets/props/` |
| effects | 22 | `public/assets/effects/` |
| **合計** | **539** | |

優先級：P1 238 項（含全部裝備圖示）、P2 145 項、P3 156 項。詳見 CSV 的 `priority` 欄，以及 ART_SPEC 第 3 節。

## 給 Codex 的最短路徑

1. 讀 `ART_SPEC.md` + `art-assets.csv` + `reference/*.png`。
2. 依 P1 → P2 → P3 分批，開分支 `art/batch-N`，用 Pull Request 交付到 `public/assets/...`。
3. 每批附上 `docs/previews/batch-N.png` 接觸表。
4. **不要修改 `src/`，不要動其他 repo**（例如 bed-hero、miao-tea-ios-test），不要直接 push 到 main。

建議第一小批先交：3 個職業的基礎待機（或待機＋走路）＋ 5 隻開場怪物＋ 5 件裝備圖示，確認風格後再大量生產。
