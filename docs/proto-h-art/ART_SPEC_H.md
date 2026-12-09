# ART_SPEC_H — 銀月大陸（proto-h）美術規格

> 本文件是給 Codex 的**美術製作規格**，對象是 repo `eternalfire009-bit/silvermoon-legend` 裡的 3D 遊戲「原型 H：銀月大陸」。
> 規格版本 v1（2026-12-10）。機器可讀清單：[art-assets-h.csv](art-assets-h.csv)；尺寸對照：[scale_reference_h.json](scale_reference_h.json)；驗收腳本：[tools/validate_glb_h.py](tools/validate_glb_h.py)。
> 短版任務單：[CODEX_BRIEF_H.md](CODEX_BRIEF_H.md)。這份文件的 §9 是**第一批試做（Pilot batch 1）**，請只做它。

---

## 0. 目標與範圍

- 遊戲現況：**除了玩家機器人 `robot.glb`（464 KB）以外，畫面上所有東西都是程式用方塊、圓柱、球拼出來的**（建築、士兵、怪物、樹、石頭、旗子……）。
- 這次請 Codex 重做成**真正的低多邊形（low-poly）3D 模型**（glTF 2.0 `.glb`）和配套 2D 圖示／介面圖。
- 這是第一次試做：先交 **Pilot batch 1**（§9，共 30 項）給我看效果。我會把它接進一個**可選的預覽模式 `?art=new`**（預設仍是舊畫面），確認風格和效能 OK 才開始量產。
- 全部資產共 **367 項**（3D 模型 94 個 GLB、2D 圖 272 張），見 §7。**不要一次做完，只做 §9 的清單。**

**Codex 要做的：** 3D 模型（Blender Python 腳本產生 → 匯出 GLB）、動畫、色盤貼圖、2D 圖示／橫幅／地形磚、預覽圖。
**Codex 不要做的：** 不改遊戲程式（`src/`、`public/proto-h/index.html`、`public/proto-h/game.js`、`robot.glb`）、不改舊文件（`docs/ART_SPEC.md`、`docs/CODEX_BRIEF.md`）、不改其他 repo（`bed-hero`、`miao-tea-ios-test`）、不 merge、不 push 到 `main`。

---

## 1. 遊戲與鏡頭實況（從程式碼量到的數字）

遊戲：3D 個人戰爭／佔領領地／塔防圍城。玩家是一個英雄（騎士／法師／弓箭手），帶士兵，蓋基地、佔領 26×26 格的地圖、夜晚守城、打小王和皇冠王。原始碼 `/workspace/proto-h-dev/src10`（Three.js，組裝後的 `src10out/main.js`）。

### 1.1 鏡頭

| 項目 | 數值 |
|---|---|
| 鏡頭 | `PerspectiveCamera` 垂直 FOV **45°**，near 0.5 / far 200 |
| 位置 | 看著玩家（目標點高 0.8 m），鏡頭在目標**後方 10·z、上方 13·z** m（預設縮放 z=1.3，可 0.7–2.0；直向手機再 ×1.35） |
| 預設俯角 | 約 **51°**（從水平往下看） |
| 預設距離 | 約 **20.7 m** |
| 螢幕比例 | 螢幕高 900 px 時，目標平面約 **每公尺 52 px**；縮放 0.7 時約 97 px/m，縮放 2.0 時約 34 px/m；直向手機預設約 38 px/m |
| 結論 | **任何小於 0.1 m 的細節都看不到**。輪廓（silhouette）和大色塊比貼圖細節重要。英雄 1.9 m 在螢幕上只有約 60–100 px 高。 |
| 霧 | `Fog(SKY, 34, 80)`：34 m 後開始淡出、80 m 全霧 |

參考截圖（現行畫面，積木版）：[reference/ref_base_lv8.jpg](reference/ref_base_lv8.jpg)、[reference/ref_siege.jpg](reference/ref_siege.jpg)、[reference/ref_town_mid.jpg](reference/ref_town_mid.jpg)、[reference/ref_town_construction.jpg](reference/ref_town_construction.jpg)、[reference/ref_barracks_panel.jpg](reference/ref_barracks_panel.jpg)（UI）、[reference/ref_lord_appears.jpg](reference/ref_lord_appears.jpg)（小王出現）。

### 1.2 光線與材質（程式端，決定了模型要怎麼做）

- 光：`HemisphereLight(0xfff2dc, 0x8a6a44, 強度 1.5)` ＋ `DirectionalLight(0xffe2b8, 強度 2.2)` 位置 (18, 40, 12)；夜晚強度降到約 0.65 / 0.45，天空變 `#1c2440`。
- **沒有即時陰影貼圖**，只有腳底的柔邊圓形假陰影。所以**模型本身要有明暗層次**（用色盤的深淺色塊，不是烘焙光影）。
- 材質：Three.js `MeshLambertMaterial`（只吃 baseColor 貼圖＋emissive，**不吃 PBR**，沒有 normal/roughness/metallic）。
- 色彩空間：輸出 sRGB。貼圖請用 sRGB。
- 效能考量：地圖上樹最多 1100 棵、岩石 4200 顆、牆 1000 片、士兵 80 隻、每種怪 70 隻，都是 **Instanced**。所以：**每個模型單一網格、最多 3 個材質、不要 morph target、不要多餘節點**。

### 1.3 世界尺度

- **1 單位 = 1 公尺**。+Y 向上，**模型正面朝 +Z**（遊戲裡建築門在 +Z 面、角色臉朝 +Z）。
- 世界：26×26 格，每格 `TS=28` m（共 728×728 m）；7 圈地形（新手平原 → 巨像王座）。
- 英雄 1.9 m 高；士兵約 1.8 m；一般怪 0.9–2.5 m；小王 3.6 m；皇冠王 4.95 m；建築腳印約 3–9 m。完整表格見 §4。

---

## 2. 風格指南

- **低多邊形（low-poly）手作風、略帶卡通但不要 Q 版**：大色塊、乾淨的剪影、稜角分明的平面著色（flat shading），像精緻的桌遊／塔防手遊。不是像素風，也不是寫實。
- **讀得出來**比細緻重要：在 ~50 px/m 下，一眼要分辨「這是兵營還是食堂」「這是盾兵還是弓兵」。每種建築／兵種／怪要有**專屬剪影**（屋頂形狀、煙囪、旗幟、武器長度、體型比例）。
- **色盤統一**：全部 3D 模型共用一張色盤貼圖（§3.2），偏暖、飽和度中等、有明確的亮／中／暗三階。2D 圖示也用同一組色相，才不會風格跳。
- **不要烘焙光影、不要 AO 貼圖、不要把陰影畫在模型上。**
- **圖上不要有文字**（中英文、數字都不要），遊戲自己疊字。
- 命名上對應遊戲內中文名稱，不要自創設定。
- 銀月傳說（2D 舊作）審核時發現的問題，這次一併避免：
  1. **花紋被洗掉**：地形磚平滑到沒有紋理 → 這次地磚一定要有可辨的花紋（草簇、沙紋、碎石、龜裂）。
  2. **尺寸跳動**：同一角色在不同動作裡忽大忽小 → 這次每個動畫剪輯的包圍盒要一致（§3.5）。
  3. **腳底浮動／陷入地面** → 所有角色與建築底部必須剛好落在 y=0。
  4. **光暈／半透明方框殘影**（2D 圖）→ 去背要乾淨，alpha 邊緣不留霧邊。

---

## 3. 3D 技術標準

### 3.1 格式、座標、單位

| 項目 | 規定 |
|---|---|
| 格式 | **glTF 2.0 二進位 `.glb`**（單一檔案，貼圖內嵌）。預設**不要**用 Draco／Meshopt 壓縮（遊戲端還沒裝解碼器）；若真的需要，另外提供 `<id>.draco.glb`，並保留未壓縮版 |
| 單位 | **1 單位 = 1 公尺** |
| 座標 | **+Y 向上，正面朝 +Z**。Blender 內請讓模型正面朝 **−Y**（Front 視圖看到的正面），匯出時勾選「+Y Up」，匯出後即為朝 +Z |
| 原點 | **底部中心**：XZ 在腳印中心、Y=0 在地面。角色的原點在兩腳中間的地面。建築原點在腳印中心的地面（不是門口） |
| 縮放 | 匯出時 scale 必須是 1、rotation 是 0（先套用變換 Apply All Transforms） |
| 三角面 | 全部三角化；**不要 quad／n-gon 匯出**；法線朝外 |
| 著色 | flat shading（硬邊法線）為主；可對圓形部位用平滑，但整體要有稜角 |
| 修改器 | 全部套用（Apply）後再匯出；不得殘留 Mirror／Subdivision 等 |

### 3.2 共用色盤貼圖 `palette_h.png`

- **一張 256×256 PNG，所有 GLB 共用**（每個 GLB 內嵌同一張）。16×16 格，每格 16 px。**模型的面 UV 全部縮到某一格的中央（離格邊 ≥4 px）**，這樣不會有 mipmap 滲色。
- 版面（列 = row，從上到下；每列 16 色從淺到深，或由色相漸變）：

| Row | 用途 |
|---|---|
| 0 | 灰階（白 → 黑） |
| 1 | 木頭／土褐 |
| 2 | 石頭（暖灰） |
| 3 | 草／樹葉綠 |
| 4 | 沙／黃／金 |
| 5 | 紅／橘／火 |
| 6 | 藍／青／水晶 |
| 7 | 紫／魔法 |
| 8 | 金屬（鐵、鋼、銅、金、銀） |
| 9 | 皮膚與布料（中性） |
| 10 | **屋頂色**（「城市外觀」會整列換掉，所以所有建築的屋頂都**只能**用這一列） |
| 11 | **發光色**（只給 `Glow` 材質） |
| 12 | **Tint 專用**（近中性、偏亮的灰，亮度 0.65–0.85，給 `Tint` 材質；遊戲會乘上顏色，亮度不能是純白，不然乘 1.6 會爆） |
| 13–15 | 保留（可放類別專屬色，請在 `palette_h.json` 註明） |

- 同時交 `palette_h.json`：每一格的 hex、名稱、用途。
- 色盤由 Pilot batch 1 一起交，之後**不得更動已用的格子**（只能用保留列新增）。
- 如果某個模型確實需要手繪細節（裂紋、磚縫、符文），可另外提議一張**共用的 512×512 `atlas_detail_h.png`**；請在 PR 描述說明，我同意後再用。預設不用。

### 3.3 材質規則（每個 GLB 最多 3 個材質，名稱固定）

| 材質名 | 用途 | 遊戲怎麼處理 |
|---|---|---|
| `Atlas` | 固定顏色的本體（吃色盤） | 原樣顯示（Lambert） |
| `Tint` | **會被遊戲換色的部位**（士兵的披風／盾面、怪的精英染色、旗幟、AI 陣營色、掉落物稀有度色） | 遊戲把材質／instanceColor 乘上顏色 |
| `Glow` | 發光部位（水晶、眼睛、礦車的礦、傳送門、爐火） | 當 emissive／不受光顯示 |
| `Leaf` | **只有樹的葉子**用（遊戲對它做玩家附近的溶解透視） | 特殊 shader |

- 只用 baseColor 貼圖（及 Glow 的 emissive 色）。**不要** normal／roughness／metallic／AO／vertex alpha。
- 不要半透明材質（除了 `Glow` 的光圈，且要標註）。
- 目前遊戲裡舊的機器人用名為 `Main` 的材質上色，新的角色改用 `Tint`，程式端我會改。

### 3.4 三角形預算（硬上限，驗收會自動檢查）

| 類別 | 上限（三角面） | 骨頭 | 備註 |
|---|---:|---:|---|
| 英雄（騎士／法師／弓箭手） | **3000** | ≤20 | 不含武器 |
| 士兵（盾／弓／槍／法師兵／治療兵）、村民 | **1500**（村民 1200） | ≤20 | 含晉升節點 |
| 一般怪（史萊姆 500、其餘 1500） | **500–1500** | ≤16 | 含 Elite_Add 節點 |
| 小王 | **4000** | ≤24 | 含 Band2_Add／Band3_Add |
| 皇冠王（巨像王） | **5000** | ≤24 | 全圖只有一隻，例外可到 5000 |
| 節慶王 | 4000 | ≤24 | |
| 建築（最高階，含所有 Add 節點） | **3000**（主基地 5000） | — | Ruin 節點另算，≤500 |
| 防禦塔／圍欄 | 800／250 | — | 最多 1000 個 Instanced |
| 工地 | 600 | — | |
| 道具：樹／岩石／尖岩／石柱 | 300／150／120／200 | — | 大量 Instanced |
| 道具：資源點／寶箱／祭壇 | 250／400／800 | — | |
| 武器／披風／頭盔 | 300／300／400 | — | |
| 掉落物／投射物 | 60–120 | — | |

### 3.5 骨架與動畫（士兵、怪物、英雄、王）

**共用人形骨架**（英雄×3、士兵×5、村民、傭兵、骷髏兵共用同一組骨頭與骨名，動畫只做一次再套用）：

`Root, Hips, Spine, Chest, Neck, Head, UpperArm.L, LowerArm.L, Hand.L, UpperArm.R, LowerArm.R, Hand.R, UpperLeg.L, LowerLeg.L, Foot.L, UpperLeg.R, LowerLeg.R, Foot.R`（18 根）

- 另外放 4 個**空節點當掛點**：`Socket_Weapon_R`（掛在 Hand.R）、`Socket_Offhand_L`（Hand.L）、`Socket_Back`（Chest）、`Socket_Head`（Head）。
- 非人形怪（史萊姆、蠍、狼、岩石魔）各自做簡單骨架，≤16 根，骨名用英文＋.L／.R。
- 蒙皮：每頂點最多 4 個影響；**不要** Shape Key／Morph Target；不要 IK／約束殘留（匯出前烘焙成純骨骼動畫）。

**動畫剪輯名稱固定（區分大小寫）、30 fps、不含位移（in-place，不要 root motion）：**

| 剪輯 | 長度 | 循環 | 說明 |
|---|---|---|---|
| `Idle` | 1.5–2.5 s | 循環 | 呼吸、微晃 |
| `Walk` | 0.8–1.0 s | 循環 | 以 2 m/s 的步幅設計（遊戲會調 timeScale） |
| `Run` | 0.5–0.7 s | 循環 | 以 4.5 m/s 的步幅設計（怪追擊用；沒有跑步的怪用 Walk 加快即可，但仍要提供一個 `Run` 剪輯） |
| `Attack` | 0.5–0.7 s | 單次 | **命中點在剪輯 50% 處**（我用它對齊傷害判定）。法師／弓兵是施法／放箭 |
| `Cast` | 0.8–1.0 s | 單次 | 只有英雄（法師、弓箭手）和法師兵、治療兵需要 |
| `Slam` | 1.0–1.4 s | 單次 | 只有小王、皇冠王（範圍重擊，命中點 60%） |
| `Hit` | 0.25–0.35 s | 單次 | 受擊後仰 |
| `Death` | 0.8–1.2 s | 單次、停在最後一格 | 倒地後**不要再有動作** |
| `Jump` | 0.8 s | 單次 | 只有英雄 |
| `Build` | 0.8 s | 循環 | 只有村民（敲擊） |
| `Open` | 1.0 s | 單次 | 只有寶箱 |

- **同一個模型的所有剪輯，包圍盒大小（以 Idle 為基準）差異不得超過 ±10%，且腳底永遠在 y=0。**（銀月傳說的教訓：動作間忽大忽小、腳底飄。）
- 沒有骨架的建築／道具不需要動畫；傳送門的 `Ring`／`Disc` 是獨立節點，我用程式旋轉。

### 3.6 建築：外觀等級、殘骸、施工

遊戲內建築等級 Lv1–5（主基地 Lv1–8）。為了模型數量可控，**每棟建築只做 3 個外觀等級（Tier）**，用**同一個 GLB 裡的節點開關**表示：

| 節點名 | 何時顯示 | 內容 |
|---|---|---|
| `Base` | 永遠 | 主體（牆、屋頂、門、基本裝飾） |
| `T1_Only`（可選） | 只在 Tier1 | 之後會被高階取代的部件（例如木屋頂） |
| `T2_Add` | Tier ≥2 | 加建：側塔／石基座／更多裝飾 |
| `T2_Only`（可選） | 只在 Tier2 | 同上 |
| `T3_Add` | Tier3 | 金屬裝飾、金頂、旗幟、發光 |
| `Ruin` | 被摧毀時（取代以上全部） | 石堆殘骸，≤500 tris，大致同腳印，高度 ≤0.8 m |
| `FlagCloth`（主基地、AI 基地） | 永遠 | 旗面，用 `Tint` 材質（遊戲換旗幟顏色／貼圖） |

- **Lv → Tier 對應**：主基地 T1=Lv1–2、T2=Lv3–5、T3=Lv6–8；其他建築 T1=Lv1–2、T2=Lv3–4、T3=Lv5。
- 每個 Tier 的**腳印不要變**（只在高度與裝飾上成長；主基地例外，可略放大到最多約 9×9 m）；門永遠在 +Z。
- **可選 `Damaged` 節點**（P2）：血量低於 50% 時顯示的裂痕／缺角，≤300 tris。
- 屋頂請**只用色盤第 10 列**（城市外觀用）。
- 防禦塔、圍欄因為是 Instanced 且有 5 個顏色等級，**一個等級一個 GLB**（`bld_tower_lv1..5`、`bld_wall_lv1..5`），單一網格單一材質。
- 工地（`bld_con_s/m/l`）：`Stage1`（地基＋短柱）、`Stage2`（半成品＋鷹架）兩個節點。

### 3.7 命名規則

- 檔名／ID：小寫英文、數字、底線。例：`bld_barracks.glb`、`mob_slime.glb`、`unit_shield.glb`。ID 與 `art-assets-h.csv` 完全一致。
- 節點名、剪輯名、材質名：照本文件，區分大小寫。
- 一個 GLB 的根節點叫 `<id>`（例 `bld_barracks`），底下才是各節點。

### 3.8 檔案大小（網頁載入）

| 類別 | 單檔上限 |
|---|---|
| 建築 | 120 KB（防禦塔／圍欄 30 KB） |
| 士兵／怪物 | 80 KB（含動畫） |
| 英雄 | 120 KB |
| 王 | 200 KB |
| 道具 | 40 KB |
| 全部 3D 合計目標 | ≤6 MB；整個 `art/` 資料夾 ≤15 MB |

動畫關鍵影格請做簡化（移除多餘的關鍵影格），不要每格都烘焙。

### 3.9 每個 3D 模型要交的東西

1. `public/proto-h/art/models/<類別>/<id>.glb`
2. 產生它的 **Blender Python 腳本**：`art-src/proto-h/<id>.py`（可以重複執行產生同一個 GLB；共用函式放 `art-src/proto-h/h_common.py`）。**不要把 `.blend` 當唯一來源。** 指令：`blender -b -P art-src/proto-h/<id>.py`。如果環境沒有 Blender，可改用任何可重複執行的腳本產生器（Python／Node），但仍須交腳本。
3. **預覽圖**：`public/proto-h/art/_previews/<id>_turn.png`（0°／90°／180°／270° 四個視角＋「遊戲鏡頭視角」一張，俯角 51°、FOV 45°、**每公尺 52 px**，同一張圖內並排一個 1.9 m 的人形剪影做比例尺）。
4. 對應的 **2D 頭像**（`icons/portraits/ptr_*.webp`）：直接用 Blender 從 GLB 渲染（透明背景、俯角約 35°、三點光、256×256），**不要重畫**。
5. 腳本裡要留 `BUDGET` 與自我檢查（印出三角面數、包圍盒、骨頭數）。
6. 可用的輔助工具（都在 `docs/proto-h-art/tools/`，不強制）：`h_common.py`（Blender 共用函式起手式：色盤 UV、積木、匯出、遊戲鏡頭預覽；**未在 Blender 實測，可自由改寫**）、`contact_sheet_h.py`（拼接觸表）、`validate_glb_h.py`（驗收，見 3.10）。

### 3.10 驗收自查腳本

`python3 docs/proto-h-art/tools/validate_glb_h.py <檔.glb> --cat building|unit|mob|boss|hero|prop|tower|wall|con` 會檢查：三角面預算、材質數與名稱、原點與底部是否在 y=0、包圍盒尺寸（對照 `scale_reference_h.json`）、骨頭數、剪輯名稱、必要節點、貼圖尺寸、檔案大小。**PR 前請全部跑過並把結果貼進 PR 描述。**（沒有 Blender 的人也能跑，純 Python。）

---

## 4. 實測尺寸（現行積木）— 新模型要能直接換上去

> 碰撞與判定都是用**圓形半徑 r**；新模型的視覺大小要和下表接近，這樣我換上去不用重調碰撞。完整數字與驗收接受的範圍見 [scale_reference_h.json](scale_reference_h.json)。
> **下表是「最終螢幕尺寸」，已含程式裡的 scale 係數**（例如沙蠍 scale 0.85、黑曜岩魔 scale 1.1、精英 ×1.6）。新模型請**直接照最終尺寸做**，我會把程式端的 scale 改成 1。

### 4.1 角色、士兵、怪物

| 對象 | 實測 | 備註 |
|---|---|---|
| 英雄（3 職業共用機器人） | 高 **1.9 m**（`robot.glb` 縮放到 1.9 m），碰撞 r≈0.45 | 現行武器：劍 刀身 0.09×1.25×0.03（×1.25）；法杖 1.7 m；弓 弧半徑 0.55 |
| 士兵（5 種＋村民＋巡邏兵共用 `soldierGeo`） | 高約 **1.81 m**，肩寬 0.55，碰撞 r=0.4 | 腿 0.16×0.7×0.2；軀幹 0.55×0.65×0.32；頭 r≈0.2；劍 0.06×0.9；盾 0.08×0.5×0.4 |
| 綠史萊姆 | r0.5，h0.9，scale1 | 橢球 0.55×0.45×0.55 |
| 沙蠍 | r0.5，h1.0，**scale0.85** | 身長約 1.5 m |
| 骷髏兵 | r0.6，h1.8 | 持短劍＋圓盾 |
| 沙狼 | r0.6，h1.1 | 身長約 1.85 m |
| 岩石魔 | r0.95，h2.3 | 寬約 2.1 m |
| 黑曜岩魔 | r1.0，h2.5，**scale1.1** | 目前和岩石魔同模型 |
| 傭兵（含 AI 的士兵） | r0.45，h1.7 | 與士兵同型 |
| 精英（小首領／守護者） | 同模型 **scale ×1.6**，碰撞 r ×1.45 | 加 Elite_Add＋Tint |
| 小王（區域領主） | 高約 **3.6 m**（機器人×1.9），h=3.8，r=1.1 | 24 區各一隻 |
| 皇冠王（巨像王） | 高約 **4.95 m**（機器人×2.6），h=5，r=1.5 | 全圖 1 隻，站在圓心祭壇 |

### 4.2 建築（碰撞 r 與現行積木尺寸，寬×高×深 m，正面朝 +Z）

| 建築 | r | 現行積木 |
|---|---:|---|
| 主基地 | 3.2 | (5.5+0.4·Lv)² 腳印 × (3+0.5·Lv) 高，屋頂錐高為牆高 ×0.75；Lv2 起側塔 r1.0–1.2×高3 於 (2.6, 2.6)；旗桿高 7+Lv |
| 兵營 | 3.0 | 6×2.4×4；門前 3 根槍 |
| 食堂 | 2.6 | 5×2.4×4；煙囪 0.6×1.6×0.6 |
| 商店 | 2.4 | 4×2.2×3.4；遮陽棚 3.6×0.1×1.4 |
| 武器店 | 2.6 | 4.6×2.4×3.8；鐵砧 0.9×0.7×0.5 |
| 鐵匠鋪 | 2.6 | 4.4×2.4×3.8；煙囪 r0.5×2.4；爐火球 r0.45 |
| 伐木廠 | 2.4 | 3.6×2×3；原木堆 |
| 採石場 | 2.4 | 3.6×2×3；石塊 |
| 鐵礦廠 | 2.4 | 3.6×2.2×3；礦車 1.2×0.6×0.8 |
| 魔晶提煉所 | 2.4 | 3.6×2.2×3；懸浮水晶高 4.6 |
| 地下城入口 | 3.0 | 兩柱 1×3.6×1（x=±1.8）＋橫樑 4.8×0.8×1.2（y=4）＋門面 2.6×3.2 |
| 後勤 | 2.4 | 4×2.2×3.4；3 個木箱 0.8³ |
| 傳送門 | 1.6 | 兩柱 r0.3–0.35×3.2（x=±1.2）；環 r1.05 於 y1.7；圓盤 r0.95 |
| 魔法店（魔法殿） | 2.6 | 圓柱塔 r1.8–2.2×5＋錐頂 r2.4×2.6＋球 r0.4；總高約 8.4 |
| 防禦塔 | 1.2 | 圓柱 r1×3.6＋平台 2.6×0.4×2.6（y3.8）＋4 垛口；總高 4.5 |
| 圍欄 | 0.55 | 一片 4×1.8×0.45＋兩端柱 0.3×2.1×0.6；一片 4 個碰撞圓（間距 1 m） |
| AI 基地 | — | 6×3.2×6 屋＋兩塔（x=±6，z=5）＋8 m 旗桿 |

### 4.3 地圖道具

> 樹、岩石、尖岩柱、石柱：目前程式用隨機縮放（甚至非等比拉長）。請做成**「一般大小」的正常外型**（見 `scale_reference_h.json`），隨機縮放範圍我在程式端重新調整。

| 對象 | 實測 |
|---|---|
| 樹 | 樹幹 r0.18–0.25 × 1.6；葉錐 r1.2×2.6（頂 3.9 m）；隨機縮放 0.8–1.5；碰撞 r=0.5×縮放 |
| 岩石 | 十二面體 r=1，縮放 0.5–2.6（Y 再 ×0.6–1.1）；s>1 才有碰撞（r=0.85s） |
| 尖岩柱 | 六角錐 r=1，高 (2.5–5)×(1.1–2.5)；碰撞 r=0.9s |
| 石柱 | 圓柱 r0.8–0.9，高 1–4.5；碰撞 r=1 |
| 王座祭壇 | 圓台 r7→7.5，厚 0.3；外圈 10 根石柱（r=14 圓周） |
| 領地旗 | 桿 r0.07×4.5；旗面 1.3×0.8，高 3.9；佔領中旗桿從地下升起 |
| 巢穴石圈 | 5 顆小石（×0.36）在 r2.6 圓周 |
| 資源點 | 木／石／鐵／魔晶，約 1.2–1.8 m，碰撞 r=0.9 |
| 一格（tile） | 28×28 m；領地覆蓋層 26.5×26.5（alpha 0.16）；格線 alpha 0.35 |
| 箭矢 | 0.04×0.04×0.75（沿 +Z）；魔彈 球 r0.2 |

### 4.4 地形

地面是一整片起伏平面，貼圖 `repeat 110×110`（一張貼圖覆蓋約 6.8 m），再乘頂點色分 7 圈。新地形請見 §5.4：每圈 4 張可無縫拼接的 512×512 磚，我在遊戲端做圈與圈之間的混合。

---

## 5. 2D 標準

### 5.1 通則

- 格式：**透明背景 WebP**（品質 85–90）；地形與橫幅可為非透明。UI 切圖可用 PNG。
- 色彩：sRGB。**邊緣不可有霧邊或光暈**（alpha < 10% 的雜點清掉）。
- **不要寫文字、數字、+15%。**
- 風格：與 3D 色盤同色相，低多邊形的「乾淨色塊＋少量高光」；圖示有粗細一致的深褐輪廓（約 `rgba(22,14,10,0.9)`），主光從左上。
- 檔名＝ `art-assets-h.csv` 的 ID。

### 5.2 尺寸

| 類型 | 尺寸 | 備註 |
|---|---|---|
| 圖示（裝備／道具／技能／資源／增益） | **128×128**，主體置中，四邊留 ≥8 px | UI 內縮到 24–48 px，**必須在 32 px 下仍辨識** |
| 資源小圖（HUD 資源列） | 同圖，縮到 32×32 要清楚 | |
| 稀有度外框 | 128×128，中空 | 7 級：白綠藍紅紫金白金（顏色見 CSV） |
| 頭像（建築／兵種／怪／王／英雄） | **256×256**，由 3D 渲染 | 透明背景 |
| 地塊類型圖示 | 64×64 | 地圖用 |
| 商城橫幅／節慶橫幅 | **960×320** WebP，≤90 KB | 中央留空給文字；不畫字 |
| 鑽石禮包 | 256×256 | 越貴越大堆 |
| VIP 徽章 | 128×128 | 0 級灰、10 級紫金 |
| 旗幟布面 | 256×160 | 貼在 1.1×0.7 m 旗面，U 向順著旗桿，要能抗鋸齒 |
| UI 九宮格 | 見 CSV | 邊角 ≥24 px 不拉伸 |
| 特效貼圖 | 見 CSV | 白色為主，程式上色 |

### 5.3 重用「銀月傳說」圖示

見 §8。

### 5.4 地形磚

- 7 圈 × 4 變體，**512×512**，**四向無縫拼接**，純俯視，**低對比但看得出花紋**。
- 平均色（目標 ±8%）：新手平原 `#8ec266`、蠍沙丘 `#b3bd70`、骷髏荒原 `#9e9480`、狼嚎峽谷 `#c78f6b`、巨石遺跡 `#dbb880`、黑曜深淵 `#807585`、巨像王座 `#6b577a`。
- 4 個變體要能隨機混用而不明顯重複；**不要把陰影、石頭、草的方向畫死**（朝同一方向、同一光源的陰影看起來會很假）。
- 驗收：我會把同一張 2×2 拼起來看接縫，再把 4 變體隨機鋪滿看重複感。

---

## 6. 資料夾與 Git 規則

### 6.1 資料夾（本規格文件放 `docs/proto-h-art/`）

```
docs/proto-h-art/                 ← 本規格（Codex 只讀，不改）
  ART_SPEC_H.md  CODEX_BRIEF_H.md  PASTE_TO_CODEX.txt
  art-assets-h.csv  scale_reference_h.json  reference/  tools/
  previews/batch-N.png            ← Codex 每批新增（接觸表）

public/proto-h/art/               ← Codex 的交付位置（會被部署到網站）
  palette/    palette_h.png  palette_h.json  skin_*.png
  models/
    buildings/  bld_*.glb
    units/      unit_*.glb
    heroes/     hero_*.glb  wpn_*.glb  cloak_*.glb  helm_*.glb
    mobs/       mob_*.glb
    bosses/     boss_*.glb
    props/      tree_* rock_* … node_* chest_* drop_* proj_*.glb
  icons/        items/ skills/ res/ buffs/ tiles/ portraits/
  ui/           mall/ vip/ pass/ fest/ siege/ rank/ frames/ cosmetics/ kit/
  terrain/      tile_r{1-7}_{1-4}.webp  tile_owner_overlay.webp
  fx/           fx_*.webp
  _previews/    <id>_turn.png          ← 3D 預覽圖
  MANIFEST.json                        ← 每個檔案的 id、大小、sha256、三角面數、剪輯清單

art-src/proto-h/                  ← Blender 腳本（不部署）
  h_common.py  rig_humanoid_h.py  <id>.py …
```

- **不要放進 `public/assets/`**（那是舊 2D 遊戲銀月傳說用的）。

### 6.2 分支與 PR

- 分支：`art-h/batch-N`（N = 批次號；Pilot = `art-h/batch-1`）。每批一個 PR，**不要 merge**，由我審核。
- **只能新增／修改**：`public/proto-h/art/**`、`art-src/proto-h/**`、`docs/proto-h-art/previews/**`。
- **絕對不可修改**：`src/**`、`public/proto-h/index.html`、`public/proto-h/game.js`、`public/proto-h/robot.glb`、`docs/ART_SPEC.md`、`docs/CODEX_BRIEF.md`、`docs/proto-h-art/` 下的規格與工具檔、`public/assets/**`。
- 不要動其他 repo（`bed-hero`、`miao-tea-ios-test`）。不要直接 push `main`。
- PR 描述請列：完成的 ID、沒做到或偏離規格處、每個 GLB 的三角面／檔案大小／骨頭數（貼 validator 輸出）、不確定的問題。

---

## 7. 資產清單

**367 項**（P1＝首版必要、P2＝完整版、P3＝潤飾）。「批次」欄：B1＝Pilot（§9）、B2＝P1 的其餘 3D（建築、士兵、怪、王、地圖道具）與頭像、B3＝P2 的 3D 與外圈地形、B4＝英雄、B5＝武器與圖示、B6＝商城／節慶／外觀、B7＝介面套件／FX／其他。

遊戲內名稱與數量取自程式碼（`src10out/main.js`）：建築 16 種（含防禦塔、圍欄）、士兵 5 種、英雄 3 職業、怪物 7 種、小王 24 隻（每區域 1）、皇冠王 1、技能 36、裝備與道具 47、資源 13、地塊類型 8、地形 7 圈。

**夜襲怪、圍城怪、AI 士兵、精英、守護者、節慶王：目前全部是上面 7 種怪的換色／放大版**，所以不另列專屬模型；它們用 `Elite_Add` 與 `Tint`。（節慶王 P3 可選專屬模型。）AI 玩家 4 個（狂風 `#e05050`、月影 `#9a6aff`、鐵血 `#e0a030`、白狐 `#30c0b0`）的英雄是同一隻英雄換色，基地見 `bld_ai_base`。

### 7.1 數量總表

| 類別 | 數量 | P1 | P2 | P3 |
|---|---:|---:|---:|---:|
| 3D 建築 | 28 | 19 | 9 | 0 |
| 3D 英雄 | 3 | 3 | 0 | 0 |
| 3D 英雄裝備 | 22 | 0 | 16 | 6 |
| 3D 士兵 | 6 | 5 | 1 | 0 |
| 3D 怪物 | 7 | 7 | 0 | 0 |
| 3D 王 | 6 | 2 | 0 | 4 |
| 3D 地圖道具 | 22 | 9 | 13 | 0 |
| 2D 頭像 | 42 | 32 | 6 | 4 |
| 2D 圖示・裝備 | 43 | 42 | 1 | 0 |
| 2D 圖示・道具 | 4 | 4 | 0 | 0 |
| 2D 圖示・技能 | 36 | 36 | 0 | 0 |
| 2D 圖示・資源 | 13 | 13 | 0 | 0 |
| 2D 圖示・稀有度框 | 7 | 7 | 0 | 0 |
| 2D 圖示・增益 | 6 | 0 | 6 | 0 |
| 2D 圖示・地塊類型 | 9 | 0 | 9 | 0 |
| 2D 商城UI | 44 | 0 | 40 | 4 |
| 2D 外觀 | 23 | 0 | 9 | 14 |
| 2D 介面套件 | 7 | 0 | 0 | 7 |
| 2D 地形 | 29 | 8 | 20 | 1 |
| 2D 特效貼圖 | 8 | 0 | 0 | 8 |
| 共用資源 | 2 | 2 | 0 | 0 |
| **合計** | **367** | **189** | **130** | **48** |


### 7.2 完整清單


### 3D 建築（28）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `bld_main` | 主基地 | main | 3D | P1 | B1 | ≤5000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | 碰撞半徑 r=3.2；目前積木 (5.5+0.4·Lv)² × (3+0.5·Lv)，Lv1≈5.9×5.9×3.5 → Lv8≈8.7×8.7×7；Lv2 起側邊有圓塔，Lv3 起金屋頂，旗桿高 7+Lv；3 個外觀等級 T1=Lv1–2、T2=Lv3–5、T3=Lv6–8；含 FlagCloth 節點 |
| `bld_barracks` | 兵營 | barracks | 3D | P1 | B1 | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=3.0；目前 6×2.4×4 木屋＋紅屋頂＋門前 3 根長槍；Lv1–5 → T1/T2/T3 = Lv1–2 / 3–4 / 5 |
| `bld_magic` | 魔法店（玩家稱「魔法殿」） | magic | 3D | P1 | B1 | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.6；目前圓柱塔 r1.8–2.2×高5＋紫色錐頂＋頂端發光球，總高約 8.4 m；Lv1–5。⚠ 全圖只能蓋 1 座 |
| `bld_ironmine` | 鐵礦廠 | ironmine | 3D | P1 | B1 | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 3.6×2.2×3 深色屋＋橘色礦車；每分鐘產鐵礦；Lv1–5 |
| `bld_lumber` | 伐木廠 | lumber | 3D | P1 | B2 | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 3.6×2×3 木屋＋門前原木堆；Lv1–5 |
| `bld_quarry` | 採石場 | quarry | 3D | P1 | B2 | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 3.6×2×3 石屋＋門前石塊；Lv1–5 |
| `bld_shop` | 商店 | shop | 3D | P1 | B2 | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 4×2.2×3.4 綠屋頂＋斜遮陽棚；Lv1–5 |
| `bld_smith` | 武器店 | smith | 3D | P1 | B2 | ≤2800 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.6；目前 4.6×2.4×3.8 灰石屋＋門前鐵砧；Lv1–5 |
| `bld_forge` | 鐵匠鋪 | forge | 3D | P1 | B2 | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.6；目前 4.4×2.4×3.8 深灰石屋＋煙囪＋爐火球＋鐵砧；全圖限 1 座；Lv1–5 |
| `bld_crystalw` | 魔晶提煉所 | crystalw | 3D | P2 | B3 | ≤2800 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 3.6×2.2×3 藍屋頂＋屋頂上方懸浮魔晶（高4.6）；需主基地 Lv2 |
| `bld_canteen` | 食堂 | canteen | 3D | P2 | B3 | ≤2800 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.6；目前 5×2.4×4 橘屋頂＋煙囪；回血與經驗加成 |
| `bld_logi` | 後勤 | logi | 3D | P2 | B3 | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=2.4；目前 4×2.2×3.4 橄欖綠屋頂＋門前 3 個木箱；全圖限 1 座 |
| `bld_dungeon` | 地下城入口 | dungeon | 3D | P2 | B3 | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=3.0；目前兩根方柱（±1.8，高3.6）＋橫樑 4.8 寬於 y=4＋紫色發光門面；全圖限 1 座 |
| `bld_gate` | 傳送門 | gate | 3D | P2 | B3 | ≤2000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | 新畫 | r=1.6；目前兩根圓柱（±1.2，高3.2）＋青色圓環 r1.05 於 y1.7＋發光圓盤（旋轉）；環與圓盤請做成獨立節點 Ring / Disc 以便旋轉 |
| `bld_tower_lv1` | 防禦塔 Lv1 | tower | 3D | P1 | B2 | ≤800 tris；單一網格、單一材質（Instanced） | 新畫 | 目前 圓柱 r1.0×高3.6＋平台 2.6×0.4×2.6 於 y3.8＋四角垛口 0.4×0.5×0.4（總高4.5 m），碰撞 r=1.2。Lv1 木製（#a07040）。一座塔一個 GLB，不含 Ruin（遊戲用縮放壓扁表示殘骸） |
| `bld_tower_lv2` | 防禦塔 Lv2 | tower | 3D | P1 | B2 | ≤800 tris；單一網格、單一材質（Instanced） | 新畫 | 石製（#b0aca0）；同一輪廓，細節逐級加料 |
| `bld_tower_lv3` | 防禦塔 Lv3 | tower | 3D | P1 | B2 | ≤800 tris；單一網格、單一材質（Instanced） | 新畫 | 鐵製（#6a7080）；同一輪廓，細節逐級加料 |
| `bld_tower_lv4` | 防禦塔 Lv4 | tower | 3D | P1 | B2 | ≤800 tris；單一網格、單一材質（Instanced） | 新畫 | 鋼藍（#5a6a9a）；同一輪廓，細節逐級加料 |
| `bld_tower_lv5` | 防禦塔 Lv5 | tower | 3D | P1 | B2 | ≤800 tris；單一網格、單一材質（Instanced） | 新畫 | 紫晶（#7a5aa0）；同一輪廓，細節逐級加料 |
| `bld_wall_lv1` | 圍欄 Lv1 | wall | 3D | P1 | B2 | ≤250 tris；單一網格、單一材質（Instanced 最多 1000 片） | 新畫 | 一片 4 m 長×1.8 m 高×0.45 m 厚，兩端柱 0.3×2.1×0.6（x=±1.9），可首尾相接，碰撞圓 r=0.55 × 4 顆；木柵（#9a6a3a） |
| `bld_wall_lv2` | 圍欄 Lv2 | wall | 3D | P1 | B2 | ≤250 tris；單一網格、單一材質（Instanced 最多 1000 片） | 新畫 | 石牆（#a0a09a） |
| `bld_wall_lv3` | 圍欄 Lv3 | wall | 3D | P1 | B2 | ≤250 tris；單一網格、單一材質（Instanced 最多 1000 片） | 新畫 | 鐵牆（#5e6470） |
| `bld_wall_lv4` | 圍欄 Lv4 | wall | 3D | P1 | B2 | ≤250 tris；單一網格、單一材質（Instanced 最多 1000 片） | 新畫 | 鋼藍（#4a5a7a） |
| `bld_wall_lv5` | 圍欄 Lv5 | wall | 3D | P1 | B2 | ≤250 tris；單一網格、單一材質（Instanced 最多 1000 片） | 新畫 | 深紫鋼（#3a3a5a） |
| `bld_con_s` | 工地（小型（防禦塔 r1.3、傳送門）） | conMesh / scaffold | 3D | P2 | B3 | ≤600 tris；含 Stage1（地基＋4 短柱）與 Stage2（半成品＋鷹架）節點 | 新畫 | 對應碰撞半徑 r=1.3 / 1.6；目前積木：圓盤地基 r×1.05、四角木柱 0.14、半透明方塊 1.3 高、橫桿 2 層 |
| `bld_con_m` | 工地（中型（多數建築）） | conMesh / scaffold | 3D | P2 | B3 | ≤600 tris；含 Stage1（地基＋4 短柱）與 Stage2（半成品＋鷹架）節點 | 新畫 | 對應碰撞半徑 r=2.4 / 2.6；目前積木：圓盤地基 r×1.05、四角木柱 0.14、半透明方塊 1.3 高、橫桿 2 層 |
| `bld_con_l` | 工地（大型（兵營、地下城、主基地）） | conMesh / scaffold | 3D | P2 | B3 | ≤600 tris；含 Stage1（地基＋4 短柱）與 Stage2（半成品＋鷹架）節點 | 新畫 | 對應碰撞半徑 r=3.0 / 3.2；目前積木：圓盤地基 r×1.05、四角木柱 0.14、半透明方塊 1.3 高、橫桿 2 層 |
| `bld_ai_base` | AI 基地（4 個 AI 共用，換色） | refreshAIBases | 3D | P2 | B3 | ≤3500 tris；Tint 材質放旗幟與屋頂 | 新畫 | 目前：6×3.2×6 屋＋兩座防禦塔（x=±6、z=5）＋8 m 旗桿；被滅後只剩 r3 暗色圓盤（做成 Ruin 節點）。4 個 AI：狂風 #e05050、月影 #9a6aff、鐵血 #e0a030、白狐 #30c0b0 |


### 3D 英雄（3）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `hero_knight` | 騎士 | knight | 3D | P1 | B4 | ≤3000 tris；≤20 骨；人形共用骨架；動畫 Idle/Walk/Run/Attack/Cast/Hit/Death/Jump | 新畫 | 近戰，血厚；目前用同一隻機器人＋藍色身體＋程式拼的劍。 全高 1.9 m（現行 robot.glb 縮放到 1.9 m）。取代 robot.glb；武器另外做、掛 Socket_Weapon_R |
| `hero_mage` | 法師 | mage | 3D | P1 | B4 | ≤3000 tris；≤20 骨；人形共用骨架；動畫 Idle/Walk/Run/Attack/Cast/Hit/Death/Jump | 新畫 | 遠程，射程 7；拿法杖。 全高 1.9 m（現行 robot.glb 縮放到 1.9 m）。取代 robot.glb；武器另外做、掛 Socket_Weapon_R |
| `hero_archer` | 弓箭手 | archer | 3D | P1 | B4 | ≤3000 tris；≤20 骨；人形共用骨架；動畫 Idle/Walk/Run/Attack/Cast/Hit/Death/Jump | 新畫 | 遠程，射程 8；拿弓。 全高 1.9 m（現行 robot.glb 縮放到 1.9 m）。取代 robot.glb；武器另外做、掛 Socket_Weapon_R |


### 3D 英雄裝備（22）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `wpn_dagger` | 武器・短劍 | dagger | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 劍：刀身目前 0.09×1.25×0.03（×1.25 縮放） |
| `wpn_long` | 武器・長劍 | long | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 劍：刀身目前 0.09×1.25×0.03（×1.25 縮放） |
| `wpn_broad` | 武器・闊劍 | broad | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 劍：刀身目前 0.09×1.25×0.03（×1.25 縮放） |
| `wpn_katana` | 武器・武士刀 | katana | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 劍：刀身目前 0.09×1.25×0.03（×1.25 縮放） |
| `wpn_moon` | 武器・銀月之劍 | moon | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 劍：刀身目前 0.09×1.25×0.03（×1.25 縮放）；傳說級（rare），可加發光 Glow 節點 |
| `wpn_wstaff` | 武器・木杖 | wstaff | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 法杖：杖身 1.7 m，頂端環＋寶石 |
| `wpn_ostaff` | 武器・橡木杖 | ostaff | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 法杖：杖身 1.7 m，頂端環＋寶石 |
| `wpn_cstaff` | 武器・水晶杖 | cstaff | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 法杖：杖身 1.7 m，頂端環＋寶石 |
| `wpn_astaff` | 武器・魔導杖 | astaff | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 法杖：杖身 1.7 m，頂端環＋寶石 |
| `wpn_mstaff` | 武器・銀月法杖 | mstaff | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 法杖：杖身 1.7 m，頂端環＋寶石；傳說級（rare），可加發光 Glow 節點 |
| `wpn_sbow` | 武器・短弓 | sbow | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 弓：弧長半徑 0.55；弦獨立節點 |
| `wpn_lbow` | 武器・長弓 | lbow | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 弓：弧長半徑 0.55；弦獨立節點 |
| `wpn_cbow` | 武器・複合弓 | cbow | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 弓：弧長半徑 0.55；弦獨立節點 |
| `wpn_ebow` | 武器・精靈弓 | ebow | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 弓：弧長半徑 0.55；弦獨立節點 |
| `wpn_mbow` | 武器・銀月之弓 | mbow | 3D | P2 | B5 | ≤300 tris；原點在握把、刀身/杖身沿 +Y | 新畫 | 弓：弧長半徑 0.55；弦獨立節點；傳說級（rare），可加發光 Glow 節點 |
| `wpn_shield` | 騎士盾（圓盾） | shieldMesh | 3D | P2 | B5 | ≤300 tris | 新畫 | 目前 圓盤 r0.42×厚0.08，木色 #8a5a2a；掛 Socket_Offhand_L |
| `cloak_tcloak` | 披風・旅行斗篷 | tcloak | 3D | P3 | B6 | ≤300 tris；Tint 材質 | 新畫 | 目前 一片 0.62×0.95 平面掛在背後；改成有厚度的披風，掛 Socket_Back |
| `cloak_ecloak` | 披風・精靈斗篷 | ecloak | 3D | P3 | B6 | ≤300 tris；Tint 材質 | 新畫 | 目前 一片 0.62×0.95 平面掛在背後；改成有厚度的披風，掛 Socket_Back |
| `cloak_mcloak` | 披風・銀月披風 | mcloak | 3D | P3 | B6 | ≤300 tris；Tint 材質 | 新畫 | 目前 一片 0.62×0.95 平面掛在背後；改成有厚度的披風，掛 Socket_Back |
| `helm_cap` | 頭盔・皮帽 | cap | 3D | P3 | B6 | ≤400 tris；掛 Socket_Head | 新畫 | 目前遊戲內頭盔沒有 3D 外觀（只有圖示），此項為新增 |
| `helm_ironhelm` | 頭盔・鐵盔 | ironhelm | 3D | P3 | B6 | ≤400 tris；掛 Socket_Head | 新畫 | 目前遊戲內頭盔沒有 3D 外觀（只有圖示），此項為新增 |
| `helm_khelm` | 頭盔・騎士頭盔 | khelm | 3D | P3 | B6 | ≤400 tris；掛 Socket_Head | 新畫 | 目前遊戲內頭盔沒有 3D 外觀（只有圖示），此項為新增 |


### 3D 士兵（6）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `unit_shield` | 盾兵 | UNIT.shield | 3D | P1 | B1 | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | 血厚減傷、擋在前面；射程 1.7；舉盾＋短劍。 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL） |
| `unit_bow` | 弓兵 | UNIT.bow | 3D | P1 | B2 | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | 遠程射程 9；可進駐防禦塔；拿短弓。 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL） |
| `unit_spear` | 槍兵 | UNIT.spear | 3D | P1 | B2 | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | 射程 2.2；對大型怪 ×1.8；長槍。（巡邏兵＝槍兵／弓兵換金色 Tint，不另做） 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL） |
| `unit_mage` | 法師兵 | UNIT.mage | 3D | P1 | B2 | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | 範圍魔法 r2.5，射程 8；法杖。 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL） |
| `unit_healer` | 治療兵 | UNIT.healer | 3D | P1 | B2 | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | 治療你與附近士兵，射程 8；白袍＋法杖／手持聖物。 高約 1.8 m（現行 soldierGeo：頭頂 y≈1.81、肩寬 0.55），碰撞 r=0.4。程式用 Tint 材質上色（目前 UCOL） |
| `unit_villager` | 村民 | mkVill | 3D | P2 | B3 | ≤1200 tris；≤20 骨；動畫 Idle/Walk/Build（敲擊）/Carry/Hit/Death | 新畫 | 目前與士兵共用同一個積木人（暖黃 Tint）；施工時走到工地。新增 Build 動畫（錘子敲打） |


### 3D 怪物（7）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `mob_slime` | 綠史萊姆 | MOBS[0] | 3D | P1 | B1 | ≤500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv2，新手平原。r0.5 h0.9 scale1；身體橢球約 1.1×0.9×1.1 m（目前 3 顆球＋白眼）。史萊姆沒有腿，Walk 用擠壓位移。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_scorpion` | 沙蠍 | MOBS[1] | 3D | P1 | B2 | ≤1200 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv4，蠍沙丘。r0.5 h1.0 scale0.85；身長約 1.5 m（含鉗）、尾針高到 1.4 m。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_skeleton` | 骷髏兵 | MOBS[2] | 3D | P1 | B2 | ≤1500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv8，骷髏荒原。r0.6 h1.8；持短劍與圓盾；與人形共用骨架即可。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_wolf` | 沙狼 | MOBS[3] | 3D | P1 | B2 | ≤1500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv11，狼嚎峽谷。r0.6 h1.1；身長約 1.85 m（鼻到尾），四足。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_golem` | 岩石魔 | MOBS[4] | 3D | P1 | B2 | ≤1500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv15，巨石遺跡。r0.95 h2.3；寬約 2.1 m；岩塊拼成、胸口橘色發光。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_obsidian` | 黑曜岩魔 | MOBS[5] | 3D | P1 | B2 | ≤1500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv20，黑曜深淵。r1.0 h2.5（scale1.1）；目前與岩石魔共用模型，這次請做成有明顯差異的黑曜石版本（黑色／紫色晶尖）。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |
| `mob_mercenary` | 傭兵 | MOBS[6] | 3D | P1 | B2 | ≤1500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | 新畫 | Lv5，也是 4 個 AI 的士兵（AI 以 Tint 上色）。r0.45 h1.7；白衣＋頭盔＋長劍＋小盾；與人形共用骨架。精英（小首領／守護者）= 同模型 ×1.6＋Elite_Add＋Tint，不另做 |


### 3D 王（6）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `boss_mini_lord` | 小王（區域領主，24 區共用） | spawnCoreBoss | 3D | P1 | B1 | ≤4000 tris；≤24 骨；含 Band2_Add / Band3_Add 節點；動畫 Idle/Walk/Run/Attack/Slam/Hit/Death | 新畫 | 外域 Lv≈RING_LV+5、中域、內域各一種外觀等級（Band1/2/3）。目前＝機器人×1.9（高 3.6 m）＋紫色 Tint，r=1.1，h=3.8。有「Slam」範圍重擊。「XX 領主」每區一隻、要擊殺指定數量的怪才會出現 |
| `boss_crown_colossus` | 皇冠王（巨像王） | spawnBoss / BOSS | 3D | P1 | B2 | ≤5000 tris；≤24 骨；動畫 Idle/Walk/Run/Attack/Slam/Hit/Death | 新畫 | 地圖正中央「巨像王座」，Lv26、HP4200、r=1.5、h=5。目前＝機器人×2.6（高 4.95 m）＋紅色 Tint。全圖只有 1 隻，主視覺最重要的一隻；周圍有 10 根石柱＋r7 祭壇（見道具） |
| `boss_fest_winter` | 雪原巨熊（冬日祭） | FESTS.winter | 3D | P3 | B6 | ≤4000 tris；動畫同小王 | 新畫 | 目前是一般怪（依玩家等級挑 Lv2–5 怪）×3 HP＋冰藍 Tint；此項為專屬模型，P3 可先用 Tint 版 |
| `boss_fest_spring` | 年獸（春節祭） | FESTS.spring | 3D | P3 | B6 | ≤4000 tris；動畫同小王 | 新畫 | 目前是一般怪（依玩家等級挑 Lv2–5 怪）×3 HP＋紅金 Tint；此項為專屬模型，P3 可先用 Tint 版 |
| `boss_fest_hallow` | 南瓜魔王（萬聖夜） | FESTS.hallow | 3D | P3 | B6 | ≤4000 tris；動畫同小王 | 新畫 | 目前是一般怪（依玩家等級挑 Lv2–5 怪）×3 HP＋橘紫 Tint；此項為專屬模型，P3 可先用 Tint 版 |
| `boss_fest_moon` | 銀月守衛（銀月祭） | FESTS.moon | 3D | P3 | B6 | ≤4000 tris；動畫同小王 | 新畫 | 目前是一般怪（依玩家等級挑 Lv2–5 怪）×3 HP＋銀白 Tint；此項為專屬模型，P3 可先用 Tint 版 |


### 3D 地圖道具（22）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `tree_pine` | 樹（針葉） | tree_pine | 3D | P1 | B2 | ≤300 tris | 新畫 | 目前 樹幹圓柱 r0.18–0.25×1.6＋圓錐葉 r1.2×2.6（總高 3.9 m），每棵隨機縮放 0.8–1.5。葉子必須是獨立材質 Leaf（遊戲在玩家附近做溶解透視）；葉色用 Tint（新手平原綠、蠍沙丘沙黃、骷髏荒原枯黃）。新手平原／蠍沙丘 2 棵/格、骷髏荒原 1 棵/格；最多 1100 棵 Instanced |
| `tree_dead` | 枯樹 | tree_dead | 3D | P2 | B3 | ≤300 tris | 新畫 | 骷髏荒原用，目前＝同一棵樹縮短 80% 並染成枯褐；請做真的枯枝形狀 |
| `rock_a` | 岩石 A | rock_a | 3D | P1 | B2 | ≤150 tris | 新畫 | 目前＝十二面體 r=1，隨機縮放 0.5–2.6（大的有碰撞）。3 種變體 A/B/C，最多 4200 顆 Instanced |
| `rock_b` | 岩石 B | rock_b | 3D | P1 | B2 | ≤150 tris | 新畫 |  |
| `rock_c` | 岩石 C | rock_c | 3D | P1 | B2 | ≤150 tris | 新畫 |  |
| `spire_a` | 尖岩柱 A | spire_a | 3D | P2 | B3 | ≤120 tris | 新畫 | 目前＝六角錐 r=1，高 2.5–5×縮放 1.1–2.5；狼嚎峽谷紅褐 #b06c47、黑曜深淵暗紫 #523d6b。Tint 上色 |
| `spire_b` | 尖岩柱 B | spire_b | 3D | P2 | B3 | ≤120 tris | 新畫 |  |
| `column_a` | 石柱（完整） | column_a | 3D | P2 | B3 | ≤200 tris | 新畫 | 目前 圓柱 r0.8–0.9、高 1–4.5；巨石遺跡／黑曜深淵與王座外圈 10 根（r=14 圓周）。碰撞 r=1 |
| `column_b` | 石柱（斷裂） | column_b | 3D | P2 | B3 | ≤200 tris | 新畫 |  |
| `throne_altar` | 王座祭壇 | throne_altar | 3D | P2 | B3 | ≤800 tris | 新畫 | 中央圓台 r7（目前 r7→7.5 厚 0.3，紫灰 #6a5a7a）；皇冠王站在這上面。可加符文、台階 |
| `lair_stones` | 巢穴標記石圈 | lair_stones | 3D | P2 | B3 | ≤200 tris | 新畫 | 每格一個：5 顆小石 r2.6 圓周（目前 十二面體 ×0.36）；佔領後中央插領地旗 |
| `flag_territory` | 領地旗 | flag_territory | 3D | P1 | B2 | ≤150 tris；含 Cloth 節點（Tint） | 新畫 | 目前 旗桿 r0.07×4.5 m＋旗面 1.3×0.8（x 偏移 0.65、高 3.9）；顏色=擁有者（玩家藍 #4a8aff、AI 四色）；佔領進行中旗子會從地下升起（桿 y 位移 −4.5×0.7） |
| `node_wood` | 資源點・木材 | node_wood | 3D | P1 | B2 | ≤250 tris | 新畫 | 目前 樹墩＋2 根橫放原木＋小樹苗，約 1.2 m；碰撞 r=0.9；被採集會縮小（scale 0.7–1.0） |
| `node_stone` | 資源點・石材 | node_stone | 3D | P1 | B2 | ≤250 tris | 新畫 | 目前 兩塊十二面體（0.9 / 0.5） |
| `node_iron` | 資源點・鐵礦 | node_iron | 3D | P1 | B2 | ≤250 tris | 新畫 | 目前 深灰岩＋橘色 #e07a3a 礦塊（發光處放 Glow 材質） |
| `node_crystal` | 資源點・魔晶 | node_crystal | 3D | P1 | B2 | ≤250 tris | 新畫 | 目前 三根八面體水晶（#6ad8ff）高約 1.8 m；Glow 材質 |
| `chest_dungeon` | 地下城寶箱 | chest_dungeon | 3D | P2 | B3 | ≤400 tris | 新畫 | 地下城 3 波打完出現；含 Open 動畫（蓋子翻開 1 秒，clip 名 Open） |
| `drop_coin` | 掉落・金幣 | drop_coin | 3D | P2 | B3 | ≤80 tris | 新畫 | 目前 圓盤；旋轉 0.5 rad/s；Glow 邊緣；最多 COIN_CAP 個 Instanced |
| `drop_gear` | 掉落・裝備 | drop_gear | 3D | P2 | B3 | ≤120 tris | 新畫 | 所有裝備共用一個「掉落袋／寶箱粒」模型，程式用稀有度顏色（白綠藍紅紫金白金）上 Tint |
| `drop_potion` | 掉落・藥水 | drop_potion | 3D | P2 | B3 | ≤100 tris | 新畫 | 藥水瓶，Tint 上色（紅/橙/藍/捲軸） |
| `proj_arrow` | 箭矢（弓兵、防禦塔、弓箭手） | proj_arrow | 3D | P2 | B3 | ≤60 tris | 新畫 | 目前 0.04×0.04×0.75 m 米色；沿 +Z 飛行；防禦塔箭 ×1.2 |
| `proj_orb` | 魔彈（法師、法師兵） | proj_orb | 3D | P2 | B3 | ≤120 tris | 新畫 | 目前 球 r0.2 紫色 #b08aff 加法混合；請做成可 Additive 的發光球＋小尾巴 |


### 2D 頭像（42）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ptr_bld_main_t1` | 主基地 T1（Lv1–2） | 城鎮管理／建造選單 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_main_t2` | 主基地 T2（Lv3–5） | 城鎮管理／建造選單 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_main_t3` | 主基地 T3（Lv6–8） | 城鎮管理／建造選單 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_barracks` | 兵營 | BLD.barracks | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_magic` | 魔法店 | BLD.magic | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_ironmine` | 鐵礦廠 | BLD.ironmine | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_lumber` | 伐木廠 | BLD.lumber | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_quarry` | 採石場 | BLD.quarry | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_shop` | 商店 | BLD.shop | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_smith` | 武器店 | BLD.smith | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_forge` | 鐵匠鋪 | BLD.forge | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_crystalw` | 魔晶提煉所 | BLD.crystalw | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_canteen` | 食堂 | BLD.canteen | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_logi` | 後勤 | BLD.logi | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_dungeon` | 地下城入口 | BLD.dungeon | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_gate` | 傳送門 | BLD.gate | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_tower` | 防禦塔 | BLD.tower | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_bld_wall` | 圍欄 | BLD.wall | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_unit_shield` | 盾兵 | 兵營面板左側清單 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_unit_bow` | 弓兵 | 兵營面板左側清單 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_unit_spear` | 槍兵 | 兵營面板左側清單 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_unit_mage` | 法師兵 | 兵營面板左側清單 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_unit_healer` | 治療兵 | 兵營面板左側清單 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_unit_villager` | 村民 | 兵營面板左側清單 | 2D | P2 | B3 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | 新畫 |  |
| `ptr_mob_slime` | 綠史萊姆 | 地圖提示／圖鑑／地下城 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_scorpion` | 沙蠍 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_skeleton` | 骷髏兵 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_wolf` | 沙狼 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_golem` | 岩石魔 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_obsidian` | 黑曜岩魔 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_mob_mercenary` | 傭兵 | 地圖提示／圖鑑／地下城 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_mini_1` | 小王・外域 | 討伐進度／傷害排行／全服公告 | 2D | P1 | B1 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_mini_2` | 小王・中域 | 討伐進度／傷害排行／全服公告 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_mini_3` | 小王・內域 | 討伐進度／傷害排行／全服公告 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_crown` | 皇冠王（巨像王） | 討伐進度／傷害排行／全服公告 | 2D | P1 | B2 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_fest_winter` | 雪原巨熊 | 祭典活動 | 2D | P3 | B6 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_fest_spring` | 年獸 | 祭典活動 | 2D | P3 | B6 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_fest_hallow` | 南瓜魔王 | 祭典活動 | 2D | P3 | B6 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_boss_fest_moon` | 銀月守衛 | 祭典活動 | 2D | P3 | B6 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_hero_knight` | 騎士 | 職業選擇卡／HUD 頭像 | 2D | P1 | B4 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_hero_mage` | 法師 | 職業選擇卡／HUD 頭像 | 2D | P1 | B4 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |
| `ptr_hero_archer` | 弓箭手 | 職業選擇卡／HUD 頭像 | 2D | P1 | B4 | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | 新畫 |  |


### 2D 圖示・裝備（43）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_eq_dagger` | 短劍 | ITEMS.dagger（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_000_short_sword（短劍） |  |
| `ic_eq_long` | 長劍 | ITEMS.long（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_002_long_sword（長劍） |  |
| `ic_eq_broad` | 闊劍 | ITEMS.broad（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似，需修改：eq_004_twohand_sword（雙手劍） |  |
| `ic_eq_katana` | 武士刀 | ITEMS.katana（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_003_katana（武士刀） |  |
| `ic_eq_moon` | 銀月之劍 | ITEMS.moon（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 僅供參考：eq_006_silver_longsword（銀長劍） |  |
| `ic_eq_wstaff` | 木杖 | ITEMS.wstaff（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_020_wood_staff（木杖） |  |
| `ic_eq_ostaff` | 橡木杖 | ITEMS.ostaff（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_021_oak_wand（橡木魔杖） |  |
| `ic_eq_cstaff` | 水晶杖 | ITEMS.cstaff（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_022_crystal_staff（水晶杖） |  |
| `ic_eq_astaff` | 魔導杖 | ITEMS.astaff（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_023_mana_wand（瑪那魔杖） |  |
| `ic_eq_mstaff` | 銀月法杖 | ITEMS.mstaff（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 僅供參考：eq_025_mithril_staff（秘銀法杖） |  |
| `ic_eq_sbow` | 短弓 | ITEMS.sbow（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_011_short_bow（短弓） |  |
| `ic_eq_lbow` | 長弓 | ITEMS.lbow（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_012_long_bow（長弓） |  |
| `ic_eq_cbow` | 複合弓 | ITEMS.cbow（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_130_composite_bow（複合弓） |  |
| `ic_eq_ebow` | 精靈弓 | ITEMS.ebow（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_015_elf_longbow（精靈長弓） |  |
| `ic_eq_mbow` | 銀月之弓 | ITEMS.mbow（weapon） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 僅供參考：eq_016_mithril_bow（秘銀弓） |  |
| `ic_eq_cap` | 皮帽 | ITEMS.cap（helm） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_028_leather_cap（皮帽） |  |
| `ic_eq_ironhelm` | 鐵盔 | ITEMS.ironhelm（helm） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_029_iron_helm（鐵頭盔） |  |
| `ic_eq_khelm` | 騎士頭盔 | ITEMS.khelm（helm） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_032_knight_visor（騎士面甲） |  |
| `ic_eq_cloth` | 布衣 | ITEMS.cloth（armor） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_leather` | 皮甲 | ITEMS.leather（armor） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_038_leather_armor（皮甲） |  |
| `ic_eq_chain` | 鎖子甲 | ITEMS.chain（armor） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_040_chain_mail（鏈甲） |  |
| `ic_eq_plate` | 板甲 | ITEMS.plate（armor） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_043_steel_plate（鋼板甲） |  |
| `ic_eq_cpants` | 布褲 | ITEMS.cpants（pants） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_lpants` | 皮褲 | ITEMS.lpants（pants） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_ilegs` | 鐵護腿 | ITEMS.ilegs（pants） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_shoes` | 布鞋 | ITEMS.shoes（boots） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_150_cloth_shoes（布鞋） |  |
| `ic_eq_lboots` | 皮靴 | ITEMS.lboots（boots） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_062_leather_boots（皮靴） |  |
| `ic_eq_iboots` | 鐵靴 | ITEMS.iboots（boots） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_063_iron_boots（鐵靴） |  |
| `ic_eq_lgloves` | 皮手套 | ITEMS.lgloves（gloves） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_056_leather_gloves（皮手套） |  |
| `ic_eq_igloves` | 鐵手套 | ITEMS.igloves（gloves） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_057_iron_gloves（鐵手套） |  |
| `ic_eq_pgloves` | 力量手套 | ITEMS.pgloves（gloves） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_060_power_gloves（力量手套） |  |
| `ic_eq_bring` | 銅戒指 | ITEMS.bring（ring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_084_copper_ring（銅戒指） |  |
| `ic_eq_sring` | 銀戒指 | ITEMS.sring（ring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_085_silver_ring（銀戒指） |  |
| `ic_eq_rring` | 紅寶石戒指 | ITEMS.rring（ring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_pear` | 珍珠耳環 | ITEMS.pear（earring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_sear` | 藍寶耳環 | ITEMS.sear（earring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_mear` | 魔力耳環 | ITEMS.mear（earring） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_103_mana_earring（瑪那耳環） |  |
| `ic_eq_bneck` | 骨項鍊 | ITEMS.bneck（necklace） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_eq_lneck` | 生命項鍊 | ITEMS.lneck（necklace） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_097_life_necklace（生命項鍊） |  |
| `ic_eq_dneck` | 龍牙項鍊 | ITEMS.dneck（necklace） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_184_dragon_tooth_necklace（龍牙項鍊） |  |
| `ic_eq_tcloak` | 旅行斗篷 | ITEMS.tcloak（cloak） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：eq_140_traveler_cloak（旅人斗篷） |  |
| `ic_eq_ecloak` | 精靈斗篷 | ITEMS.ecloak（cloak） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：eq_050_elf_cloak（精靈斗篷） |  |
| `ic_eq_mcloak` | 銀月披風 | ITEMS.mcloak（cloak） | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |


### 2D 圖示・道具（4）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_it_red` | 紅色藥水 | ITEMS.red | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：item_red_potion（紅色藥水） |  |
| `ic_it_orange` | 橙色藥水 | ITEMS.orange | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_it_blue` | 藍色藥水 | ITEMS.blue | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 完全相同：item_blue_potion（藍色藥水） |  |
| `ic_it_home` | 回家捲軸 | ITEMS.home | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 近似：item_recall_scroll（回城卷軸） |  |


### 2D 圖示・技能（36）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_sk_k_bash` | 重擊 | SK.k_bash（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_00_bash（猛擊） |  |
| `ic_sk_k_whirl` | 旋風斬 | SK.k_whirl（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_04_whirlwind（旋風斬） |  |
| `ic_sk_k_power` | 攻擊強化 | SK.k_power（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_k_charge` | 衝鋒斬 | SK.k_charge（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_k_quake` | 震地擊 | SK.k_quake（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_03_stun_smash（衝擊之暈） |  |
| `ic_sk_k_iron` | 鋼鐵意志 | SK.k_iron（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_01_tough_armor（堅韌護甲） |  |
| `ic_sk_k_sever` | 斷筋斬 | SK.k_sever（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_k_storm` | 劍刃風暴 | SK.k_storm（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_k_rage` | 狂暴 | SK.k_rage（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_02_berserk（狂暴） |  |
| `ic_sk_k_judge` | 審判之劍 | SK.k_judge（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_40_judgment_sword（審判之劍） |  |
| `ic_sk_k_rift` | 大地崩裂 | SK.k_rift（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_k_undying` | 不屈 | SK.k_undying（騎士） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_heal` | 治癒術 | SK.m_heal（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_13_heal（治癒術） |  |
| `ic_sk_m_fire` | 火球術 | SK.m_fire（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_17_fireball（火球術） |  |
| `ic_sk_m_bolt` | 雷電 | SK.m_bolt（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_21_lightning（落雷） |  |
| `ic_sk_m_burst` | 爆裂術 | SK.m_burst（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_ice` | 冰錐術 | SK.m_ice（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_19_ice_spike（冰錐術） |  |
| `ic_sk_m_amp` | 魔力增幅 | SK.m_amp（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_38_mana_amp（魔力增幅） |  |
| `ic_sk_m_meteor` | 隕石術 | SK.m_meteor（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_33_meteor（隕石） |  |
| `ic_sk_m_ray` | 雷霆一擊 | SK.m_ray（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_bigheal` | 大治癒術 | SK.m_bigheal（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_hell` | 地獄火 | SK.m_hell（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_death` | 死亡射線 | SK.m_death（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_m_shield` | 魔法屏障 | SK.m_shield（法師） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_29_magic_barrier（魔法屏障） |  |
| `ic_sk_a_power` | 強力射擊 | SK.a_power（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_multi` | 多重箭 | SK.a_multi（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_06_triple_arrow（三連箭） |  |
| `ic_sk_a_eye` | 鷹眼 | SK.a_eye（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_36_hawk_eye（鷹眼） |  |
| `ic_sk_a_pierce` | 穿透箭 | SK.a_pierce（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_rain` | 箭雨 | SK.a_rain（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 完全相同：skill_11_arrow_rain（箭雨） |  |
| `ic_sk_a_wind` | 疾風 | SK.a_wind（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 近似：skill_07_wind_dash（風之疾走） |  |
| `ic_sk_a_snipe` | 狙擊 | SK.a_snipe（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_bomb` | 爆炸箭 | SK.a_bomb（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_evade` | 迴避本能 | SK.a_evade（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_fatal` | 致命一擊 | SK.a_fatal（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_meteor` | 流星箭雨 | SK.a_meteor（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |
| `ic_sk_a_bless` | 精靈祝福 | SK.a_bless（弓箭手） | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；技能石圓角方框風格 | 新畫 |  |


### 2D 圖示・資源（13）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_res_wood` | 木材 | MAT_N/SPM.wood | 2D | P1 | B1 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_stone` | 石材 | MAT_N/SPM.stone | 2D | P1 | B1 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_iron` | 鐵礦 | MAT_N/SPM.iron | 2D | P1 | B1 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫（Pilot：用來驗證新風格，即使有舊圖也請重畫；舊圖僅供參考：item_mat_iron） |  |
| `ic_res_crystal` | 魔晶 | MAT_N/SPM.crystal | 2D | P1 | B1 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫（Pilot：用來驗證新風格，即使有舊圖也請重畫；舊圖僅供參考：item_mat_crystal） |  |
| `ic_res_gold` | 金幣 | MAT_N/SPM.gold | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 完全相同：item_gold_coin（金幣） |  |
| `ic_res_dia` | 鑽石 | MAT_N/SPM.dia | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 完全相同：item_diamond（鑽石） |  |
| `ic_res_ember` | 紅焰石 | MAT_N/SPM.ember | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_soul` | 紫魂晶 | MAT_N/SPM.soul | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_scale` | 金龍鱗 | MAT_N/SPM.scale | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 近似：item_mat_scale（龍鱗） |  |
| `ic_res_heart` | 白金之心 | MAT_N/SPM.heart | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_badge` | 軍功徽章 | MAT_N/SPM.badge | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_tome` | 遺跡兵書 | MAT_N/SPM.tome | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |
| `ic_res_token` | 祭典代幣（4 個祭典 Tint 共用） | MAT_N/SPM.token | 2D | P1 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | 新畫 |  |


### 2D 圖示・稀有度框（7）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ui_frame_q0` | 稀有度框・白 | RAR[0] #e8e4dc | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #e8e4dc：ui_frame_white（白色欄位外框） |  |
| `ui_frame_q1` | 稀有度框・綠 | RAR[1] #5ad85a | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #5ad85a：ui_frame_green（綠色欄位外框） |  |
| `ui_frame_q2` | 稀有度框・藍 | RAR[2] #4a9aff | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #4a9aff：ui_frame_blue（藍色欄位外框） |  |
| `ui_frame_q3` | 稀有度框・紅 | RAR[3] #ff5a4a | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #ff5a4a：ui_frame_red（紅色欄位外框） |  |
| `ui_frame_q4` | 稀有度框・紫 | RAR[4] #c070ff | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #c070ff：ui_frame_purple（紫色欄位外框） |  |
| `ui_frame_q5` | 稀有度框・金 | RAR[5] #ffc23a | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 顏色需對齊 #ffc23a：ui_frame_gold（金色欄位外框） |  |
| `ui_frame_q6` | 稀有度框・白金 | RAR[6] #eaf8ff | 2D | P1 | B5 | 128×128 WebP（透明，中空） | 新畫（白金，需有流光感） |  |


### 2D 圖示・增益（6）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_buff_dmg` | 傷害 | BUFFS.dmg | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 可參考：buff_berserk（狂暴） |  |
| `ic_buff_def` | 受到傷害減少 | BUFFS.def | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 可參考：buff_shield（保護罩） |  |
| `ic_buff_aspd` | 攻速與移速 | BUFFS.aspd | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 可參考：buff_haste_green（綠色加速） |  |
| `ic_buff_eye` | 命中與暴擊 | BUFFS.eye | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 可參考：buff_hawk_eye（鷹眼） |  |
| `ic_buff_evade` | 閃避 | BUFFS.evade | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |
| `ic_buff_hp` | 最大生命 | BUFFS.hp | 2D | P2 | B5 | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字 | 新畫 |  |


### 2D 圖示・地塊類型（9）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ic_tile_wood` | 林地 | KIND_N.wood（地圖上目前用單字「林」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_stone` | 採石場 | KIND_N.stone（地圖上目前用單字「石」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_iron` | 鐵礦場 | KIND_N.iron（地圖上目前用單字「鐵」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_crystal` | 魔晶礦 | KIND_N.crystal（地圖上目前用單字「晶」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_gold` | 金礦 | KIND_N.gold（地圖上目前用單字「金」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_diamond` | 鑽石礦 | KIND_N.diamond（地圖上目前用單字「鑽」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_ruin` | 特殊遺跡 | KIND_N.ruin（地圖上目前用單字「遺」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_tile_throne` | 王座 | KIND_N.throne（地圖上目前用單字「王」） | 2D | P2 | B5 | 64×64 WebP（透明）；小地圖／大地圖用，必須在 24 px 下可辨 | 新畫 |  |
| `ic_map_crown` | 皇冠標記（地圖上的小王／皇冠王） | crownMark | 2D | P2 | B5 | 64×64 WebP（透明） | 新畫 |  |


### 2D 商城UI（44）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ui_mall_dia` | 商城分頁橫幅・鑽石 | MALL_TABS.dia | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_vip` | 商城分頁橫幅・VIP | MALL_TABS.vip | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_pass` | 商城分頁橫幅・戰令 | MALL_TABS.pass | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_earn` | 商城分頁橫幅・收益 | MALL_TABS.earn | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_rank` | 商城分頁橫幅・排行 | MALL_TABS.rank | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_fest` | 商城分頁橫幅・活動 | MALL_TABS.fest | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_mall_cos` | 商城分頁橫幅・外觀 | MALL_TABS.cos | 2D | P2 | B6 | 960×320 WebP（≤90 KB）；中央留空給文字；不畫字 | 新畫 |  |
| `ui_sku_d60` | 鑽石禮包 60 | SKU.d60 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$30） | 新畫 |  |
| `ui_sku_d300` | 鑽石禮包 300 | SKU.d300 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$150） | 新畫 |  |
| `ui_sku_d680` | 鑽石禮包 680 | SKU.d680 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$330） | 新畫 |  |
| `ui_sku_d1280` | 鑽石禮包 1280 | SKU.d1280 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$590） | 新畫 |  |
| `ui_sku_d3280` | 鑽石禮包 3280 | SKU.d3280 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$1490） | 新畫 |  |
| `ui_sku_d6480` | 鑽石禮包 6480 | SKU.d6480 | 2D | P2 | B6 | 256×256 WebP（透明）；越貴越大堆、越華麗（NT$2990） | 新畫 |  |
| `ui_sku_pass` | 銀月戰令商品圖 | SKU.pass | 2D | P2 | B6 | 512×256 WebP | 新畫 |  |
| `ui_vip_0` | VIP 0 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_1` | VIP 1 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_2` | VIP 2 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_3` | VIP 3 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_4` | VIP 4 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_5` | VIP 5 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_6` | VIP 6 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_7` | VIP 7 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_8` | VIP 8 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_9` | VIP 9 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_10` | VIP 10 徽章 | VIP_XP / VIP_PERK | 2D | P2 | B6 | 128×128 WebP（透明）；0 為灰色未解鎖，10 為紫金最華麗；不畫數字（程式疊） | 新畫 |  |
| `ui_vip_namebar` | 名牌 VIP 框 | VIP Lv1 perk | 2D | P3 | B6 | 9-slice 192×64 WebP | 新畫 |  |
| `ui_pass_emblem` | 戰令徽章 | PASS_LV=30 | 2D | P2 | B6 | 256×256 WebP（透明） | 新畫 |  |
| `ui_pass_node_free` | 戰令節點・免費軌 | PASS_LV=30 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_pass_node_paid` | 戰令節點・付費軌 | PASS_LV=30 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_pass_node_locked` | 戰令節點・未解鎖 | PASS_LV=30 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_pass_node_claimed` | 戰令節點・已領 | PASS_LV=30 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_fest_winter` | 節慶橫幅・冬日祭 | FESTS.winter | 2D | P2 | B6 | 960×320 WebP（≤90 KB） | 新畫 |  |
| `ui_fest_spring` | 節慶橫幅・春節祭 | FESTS.spring | 2D | P2 | B6 | 960×320 WebP（≤90 KB） | 新畫 |  |
| `ui_fest_hallow` | 節慶橫幅・萬聖夜 | FESTS.hallow | 2D | P2 | B6 | 960×320 WebP（≤90 KB） | 新畫 |  |
| `ui_fest_moon` | 節慶橫幅・銀月祭 | FESTS.moon | 2D | P2 | B6 | 960×320 WebP（≤90 KB） | 新畫 |  |
| `ui_siege_banner` | 圍城戰橫幅（20 波） | SIEGE_MAX=20 | 2D | P2 | B6 | 960×160 WebP | 新畫 |  |
| `ui_siege_wavebar` | 圍城波數條框 | 圍城進度 | 2D | P2 | B6 | 9-slice 256×64 WebP | 新畫 |  |
| `ui_rank_medal_1` | 排行獎牌・第 1 名 | 王傷害排行／圍城排行 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_rank_medal_2` | 排行獎牌・第 2 名 | 王傷害排行／圍城排行 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_rank_medal_3` | 排行獎牌・第 3 名 | 王傷害排行／圍城排行 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_rank_medal_4` | 排行獎牌・4–10 名 | 王傷害排行／圍城排行 | 2D | P2 | B6 | 128×128 WebP（透明） | 新畫 |  |
| `ui_title_crown` | 稱號底圖・皇冠霸主 | S.v9.title | 2D | P3 | B6 | 512×96 WebP（透明，無字） | 新畫 |  |
| `ui_title_slayer` | 稱號底圖・屠王者 | S.v9.title | 2D | P3 | B6 | 512×96 WebP（透明，無字） | 新畫 |  |
| `ui_title_shield` | 稱號底圖・城牆之盾 | S.v9.title | 2D | P3 | B6 | 512×96 WebP（透明，無字） | 新畫 |  |


### 2D 外觀（23）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `flag_def` | 旗幟布面・預設藍 | COS.def | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_pass` | 旗幟布面・戰令白銀 | COS.b_pass | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_flame` | 旗幟布面・戰令烈焰 | COS.b_flame | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_vip10` | 旗幟布面・VIP 紫金 | COS.vip10 | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_shield` | 旗幟布面・城牆之盾 | COS.b_shield | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_winter` | 旗幟布面・冬日雪花 | COS.b_winter | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_spring` | 旗幟布面・春節金紅 | COS.b_spring | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_hallow` | 旗幟布面・萬聖南瓜 | COS.b_hallow | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `flag_b_moon` | 旗幟布面・銀月 | COS.b_moon | 2D | P2 | B6 | 256×160 WebP（貼在旗面 1.1×0.7 m 的 UV 上）；底色＋圖樣，不畫字 | 新畫 |  |
| `skin_sdef` | 城市外觀色盤・預設 | COS.sdef | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_sdef` | 城市外觀預覽・預設 | COS.sdef | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_green` | 城市外觀色盤・冬青屋頂 | COS.s_green | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_green` | 城市外觀預覽・冬青屋頂 | COS.s_green | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_gold` | 城市外觀色盤・王者金頂 | COS.s_gold | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_gold` | 城市外觀預覽・王者金頂 | COS.s_gold | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_winter` | 城市外觀色盤・雪頂 | COS.s_winter | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_winter` | 城市外觀預覽・雪頂 | COS.s_winter | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_spring` | 城市外觀色盤・朱紅瓦 | COS.s_spring | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_spring` | 城市外觀預覽・朱紅瓦 | COS.s_spring | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_hallow` | 城市外觀色盤・南瓜屋 | COS.s_hallow | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_hallow` | 城市外觀預覽・南瓜屋 | COS.s_hallow | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |
| `skin_s_moon` | 城市外觀色盤・銀月瓦 | COS.s_moon | 2D | P3 | B6 | 與 palette_h.png 同尺寸、同版面，只改「屋頂列」（Row 10）；遊戲換這張貼圖即換全城屋頂 | 新畫 |  |
| `ic_skin_s_moon` | 城市外觀預覽・銀月瓦 | COS.s_moon | 2D | P3 | B6 | 256×256 WebP（透明）；主基地 T2 套用該色盤的渲染 | 新畫 |  |


### 2D 介面套件（7）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `ui_kit_panel` | 面板外框（深色木＋金屬） | index.html CSS | 2D | P3 | B7 | 9-slice 192×192 | 新畫 |  |
| `ui_kit_btn` | 按鈕（正常／按下／停用 三態） | index.html CSS | 2D | P3 | B7 | 9-slice 128×64 ×3 | 新畫 |  |
| `ui_kit_tab` | 分頁籤（選中／未選） | index.html CSS | 2D | P3 | B7 | 9-slice 128×48 ×2 | 新畫 |  |
| `ui_kit_bar` | 血／魔／經驗條外框 | index.html CSS | 2D | P3 | B7 | 9-slice 256×32 | 新畫 |  |
| `ui_kit_notice` | 通知列底圖（warn／big／normal） | index.html CSS | 2D | P3 | B7 | 9-slice 512×64 ×3 | 新畫 |  |
| `ui_kit_loading` | 載入畫面主視覺 | index.html CSS | 2D | P3 | B7 | 1920×1080 WebP（≤300 KB，無字） | 新畫 |  |
| `ui_kit_class_card` | 職業選擇卡底圖 | index.html CSS | 2D | P3 | B7 | 256×384 WebP | 新畫 |  |


### 2D 地形（29）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `tile_r7_1` | 新手平原 地磚 變體 1 | RING_NAME[7] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | 僅供參考：tile_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r7_2` | 新手平原 地磚 變體 2 | RING_NAME[7] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | 僅供參考：tile_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r7_3` | 新手平原 地磚 變體 3 | RING_NAME[7] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | 僅供參考：tile_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r7_4` | 新手平原 地磚 變體 4 | RING_NAME[7] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | 僅供參考：tile_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r6_1` | 蠍沙丘 地磚 變體 1 | RING_NAME[6] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | 僅供參考：tile_sand（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r6_2` | 蠍沙丘 地磚 變體 2 | RING_NAME[6] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | 僅供參考：tile_sand（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r6_3` | 蠍沙丘 地磚 變體 3 | RING_NAME[6] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | 僅供參考：tile_sand（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r6_4` | 蠍沙丘 地磚 變體 4 | RING_NAME[6] | 2D | P1 | B1 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | 僅供參考：tile_sand（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r5_1` | 骷髏荒原 地磚 變體 1 | RING_NAME[5] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #9e9480（±8%） | 僅供參考：tile_dry_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r5_2` | 骷髏荒原 地磚 變體 2 | RING_NAME[5] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #9e9480（±8%） | 僅供參考：tile_dry_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r5_3` | 骷髏荒原 地磚 變體 3 | RING_NAME[5] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #9e9480（±8%） | 僅供參考：tile_dry_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r5_4` | 骷髏荒原 地磚 變體 4 | RING_NAME[5] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #9e9480（±8%） | 僅供參考：tile_dry_grass（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r4_1` | 狼嚎峽谷 地磚 變體 1 | RING_NAME[4] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #c78f6b（±8%） | 僅供參考：tile_rock_ground（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r4_2` | 狼嚎峽谷 地磚 變體 2 | RING_NAME[4] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #c78f6b（±8%） | 僅供參考：tile_rock_ground（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r4_3` | 狼嚎峽谷 地磚 變體 3 | RING_NAME[4] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #c78f6b（±8%） | 僅供參考：tile_rock_ground（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r4_4` | 狼嚎峽谷 地磚 變體 4 | RING_NAME[4] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #c78f6b（±8%） | 僅供參考：tile_rock_ground（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r3_1` | 巨石遺跡 地磚 變體 1 | RING_NAME[3] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #dbb880（±8%） | 僅供參考：tile_ruin_stone（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r3_2` | 巨石遺跡 地磚 變體 2 | RING_NAME[3] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #dbb880（±8%） | 僅供參考：tile_ruin_stone（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r3_3` | 巨石遺跡 地磚 變體 3 | RING_NAME[3] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #dbb880（±8%） | 僅供參考：tile_ruin_stone（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r3_4` | 巨石遺跡 地磚 變體 4 | RING_NAME[3] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #dbb880（±8%） | 僅供參考：tile_ruin_stone（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r2_1` | 黑曜深淵 地磚 變體 1 | RING_NAME[2] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #807585（±8%） | 僅供參考：tile_volcanic（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r2_2` | 黑曜深淵 地磚 變體 2 | RING_NAME[2] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #807585（±8%） | 僅供參考：tile_volcanic（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r2_3` | 黑曜深淵 地磚 變體 3 | RING_NAME[2] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #807585（±8%） | 僅供參考：tile_volcanic（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r2_4` | 黑曜深淵 地磚 變體 4 | RING_NAME[2] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #807585（±8%） | 僅供參考：tile_volcanic（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r1_1` | 巨像王座 地磚 變體 1 | RING_NAME[1] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #6b577a（±8%） | 僅供參考：tile_marble_floor（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r1_2` | 巨像王座 地磚 變體 2 | RING_NAME[1] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #6b577a（±8%） | 僅供參考：tile_marble_floor（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r1_3` | 巨像王座 地磚 變體 3 | RING_NAME[1] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #6b577a（±8%） | 僅供參考：tile_marble_floor（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_r1_4` | 巨像王座 地磚 變體 4 | RING_NAME[1] | 2D | P2 | B3 | 512×512 WebP，四向無縫，≤90 KB；平均色約 #6b577a（±8%） | 僅供參考：tile_marble_floor（舊版為 64×64 2D 圖，且審核時曾被洗掉花紋） | 純俯視、低對比花紋；不要寫死陰影；邊緣不可有接縫（驗收會 2×2 拼接檢查） |
| `tile_owner_overlay` | 領地覆蓋層（邊框＋斜紋，Tint） | ovMesh（28×28 m，alpha 0.16） | 2D | P3 | B7 | 256×256 WebP（透明）；柔邊框＋極淡斜線；遊戲用擁有者顏色上 Tint | 新畫 |  |


### 2D 特效貼圖（8）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `fx_soft` | 柔邊圓點粒子 | particle / FX | 2D | P3 | B7 | 64×64 WebP（透明，白色為主以便程式上色）；粒子用，加法混合 | 可參考：銀月傳說 fx_* |  |
| `fx_ring` | 衝擊波環 | particle / FX | 2D | P3 | B7 | 128×128 WebP（透明，白色為主以便程式上色）；ringFx | 可參考：銀月傳說 fx_* |  |
| `fx_slash` | 斬擊弧光 | particle / FX | 2D | P3 | B7 | 256×128 WebP（透明，白色為主以便程式上色）；slash 技能 | 可參考：銀月傳說 fx_* |  |
| `fx_scorch` | 焦痕貼花 | particle / FX | 2D | P3 | B7 | 128×128 WebP（透明，白色為主以便程式上色）；boom／meteor／quake | 可參考：銀月傳說 fx_* |  |
| `fx_spark` | 受擊火花 | particle / FX | 2D | P3 | B7 | 64×64 WebP（透明，白色為主以便程式上色）；hit | 可參考：銀月傳說 fx_* |  |
| `fx_pillar` | 光柱（漸層） | particle / FX | 2D | P3 | B7 | 64×256 WebP（透明，白色為主以便程式上色）；pillarFx、掉落光柱 | 可參考：銀月傳說 fx_* |  |
| `fx_shadow` | 腳底陰影 blob | particle / FX | 2D | P3 | B7 | 128×128 WebP（透明，白色為主以便程式上色）；blobTex | 可參考：銀月傳說 fx_* |  |
| `fx_lvup` | 升級光環 | particle / FX | 2D | P3 | B7 | 256×256 WebP（透明，白色為主以便程式上色）；levelup | 可參考：銀月傳說 fx_* |  |


### 共用資源（2）

| ID | 名稱 | 遊戲內對應 | 型別 | 優先 | 批次 | 預算／尺寸 | 銀月傳說可重用 | 備註 |
|---|---|---|---|---|---|---|---|---|
| `palette_h` | 共用色盤貼圖（全部 GLB 共用） | — | 2D | P1 | B1 | 256×256 PNG；16×16 格 × 每格 16 px；＋ palette_h.json 說明每格用途 | 新畫 | 版面見 ART_SPEC_H.md §3.2。第 10 列是屋頂列（城市外觀會換這列） |
| `rig_humanoid_h` | 人形共用骨架與動畫（Blender 檔） | — | 3D | P1 | B1 | — | 新畫 | 英雄×3、士兵×5、村民、傭兵、骷髏共用同一組骨架與骨名；動畫只做一次再套用。以 art-src/proto-h/rig_humanoid_h.blend（或 .py）交付 |



---

## 8. 銀月傳說（2D 舊作）可重用資產

銀月傳說的 2D 資產規格在同 repo 的 `docs/ART_SPEC.md`／`docs/art-assets.csv`（539 項）。**這次可以重用的是「不放在 3D 世界裡的圖」：** 裝備／道具／技能圖示、增益圖示、稀有度外框、貨幣圖示、UI 外框。**角色／怪物 sprite 不能重用**（2D 紙片放進 3D 會很假），**地形磚也不重用**（舊版地磚在審核時被洗掉花紋、僅供參考）。

⚠ 重要：目前 repo 的 `main` 上**沒有**這些已交付的舊圖（`public/assets/` 只有 `art-preview/`），它們在舊的 Codex 分支／PR（`art/batch-1` … `art/batch-5`，PR #2–#7）裡。請用 `git branch -r` 與 `git log` 找到對應檔案。

**重用規則（見清單「銀月傳說可重用」欄）：**

| 標記 | 做法 |
|---|---|
| 完全相同 | 從舊分支**原樣複製**（保持 96×96 PNG，不要放大），改名成本專案 ID，存到 `public/proto-h/art/icons/…`，副檔名 `.png`；在 `MANIFEST.json` 記 `reused_from: <舊檔路徑>` |
| 近似 | 同上（名稱略有不同但畫的東西合理，例如「橡木杖 ↔ 橡木魔杖」） |
| 近似，需修改／僅供參考 | **重畫**（可參考構圖），做成 128×128 新風格 |
| 新畫 | 新畫 |

- 舊圖找不到、或那件在舊審核被退回，就改成新畫並在 PR 註明。
- 重用的舊圖和新風格會有落差，**先不要為了風格重畫已通過的舊圖**，風格統一我之後再處理。

---

## 9. 批次計畫與 Pilot batch 1

### 9.1 批次

| 批次 | 內容 |
|---|---|
| **B1 Pilot** | 見 9.2，30 項 |
| B2 | P1 的其餘建築、士兵、怪物、皇冠王、地圖道具、對應頭像 |
| B3 | P2 的建築、村民、道具、外圈地形 |
| B4 | 英雄 3 職業（取代 `robot.glb`） |
| B5 | 武器、裝備／技能／增益圖示 |
| B6 | 商城、VIP、戰令、節慶、排行、旗幟、城市外觀 |
| B7 | 介面套件、FX 貼圖、其他 |

### 9.2 Pilot batch 1（**請只做這一批**）

目的：用最少的檔案驗證**風格、色盤、三角面預算、動畫、檔案大小、在遊戲鏡頭下的可讀性**。一個建築系列（含 3 個等級＋殘骸）、一個士兵、一個普通怪、一個小王、對應頭像、一組地形。

| ID | 名稱 | 型別 | 預算／尺寸 | 輸出路徑 |
|---|---|---|---|---|
| `bld_main` | 主基地 | 3D | ≤5000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | `public/proto-h/art/models/buildings/bld_main.glb` |
| `bld_barracks` | 兵營 | 3D | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | `public/proto-h/art/models/buildings/bld_barracks.glb` |
| `bld_magic` | 魔法店（玩家稱「魔法殿」） | 3D | ≤3000 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | `public/proto-h/art/models/buildings/bld_magic.glb` |
| `bld_ironmine` | 鐵礦廠 | 3D | ≤2500 tris（最高階）；1 GLB 含 Base/T2_Add/T3_Add/Ruin 節點 | `public/proto-h/art/models/buildings/bld_ironmine.glb` |
| `unit_shield` | 盾兵 | 3D | ≤1500 tris；≤20 骨；含 Promoted_Add 節點（晉升外觀）；動畫 Idle/Walk/Run/Attack/Hit/Death | `public/proto-h/art/models/units/unit_shield.glb` |
| `mob_slime` | 綠史萊姆 | 3D | ≤500 tris；≤16 骨；含 Elite_Add 節點；動畫 Idle/Walk/Run/Attack/Hit/Death | `public/proto-h/art/models/mobs/mob_slime.glb` |
| `boss_mini_lord` | 小王（區域領主，24 區共用） | 3D | ≤4000 tris；≤24 骨；含 Band2_Add / Band3_Add 節點；動畫 Idle/Walk/Run/Attack/Slam/Hit/Death | `public/proto-h/art/models/bosses/boss_mini_lord.glb` |
| `ptr_bld_main_t1` | 主基地 T1（Lv1–2） | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_main_t1.webp` |
| `ptr_bld_main_t2` | 主基地 T2（Lv3–5） | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_main_t2.webp` |
| `ptr_bld_main_t3` | 主基地 T3（Lv6–8） | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_main_t3.webp` |
| `ptr_bld_barracks` | 兵營 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_barracks.webp` |
| `ptr_bld_magic` | 魔法店 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_magic.webp` |
| `ptr_bld_ironmine` | 鐵礦廠 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_bld_ironmine.webp` |
| `ptr_unit_shield` | 盾兵 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫；另需「晉升後」版本 _p | `public/proto-h/art/icons/portraits/ptr_unit_shield.webp` |
| `ptr_mob_slime` | 綠史萊姆 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_mob_slime.webp` |
| `ptr_boss_mini_1` | 小王・外域 | 2D | 256×256 WebP（透明）；由對應 GLB 用 Blender 渲染，不重畫 | `public/proto-h/art/icons/portraits/ptr_boss_mini_1.webp` |
| `ic_res_wood` | 木材 | 2D | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | `public/proto-h/art/icons/res/ic_res_wood.webp` |
| `ic_res_stone` | 石材 | 2D | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | `public/proto-h/art/icons/res/ic_res_stone.webp` |
| `ic_res_iron` | 鐵礦 | 2D | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | `public/proto-h/art/icons/res/ic_res_iron.webp` |
| `ic_res_crystal` | 魔晶 | 2D | 128×128 WebP（透明）；與 3D 同一套色盤；不畫文字；另需 32×32 小尺寸可辨識（HUD 資源列） | `public/proto-h/art/icons/res/ic_res_crystal.webp` |
| `tile_r7_1` | 新手平原 地磚 變體 1 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | `public/proto-h/art/terrain/tile_r7_1.webp` |
| `tile_r7_2` | 新手平原 地磚 變體 2 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | `public/proto-h/art/terrain/tile_r7_2.webp` |
| `tile_r7_3` | 新手平原 地磚 變體 3 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | `public/proto-h/art/terrain/tile_r7_3.webp` |
| `tile_r7_4` | 新手平原 地磚 變體 4 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #8ec266（±8%） | `public/proto-h/art/terrain/tile_r7_4.webp` |
| `tile_r6_1` | 蠍沙丘 地磚 變體 1 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | `public/proto-h/art/terrain/tile_r6_1.webp` |
| `tile_r6_2` | 蠍沙丘 地磚 變體 2 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | `public/proto-h/art/terrain/tile_r6_2.webp` |
| `tile_r6_3` | 蠍沙丘 地磚 變體 3 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | `public/proto-h/art/terrain/tile_r6_3.webp` |
| `tile_r6_4` | 蠍沙丘 地磚 變體 4 | 2D | 512×512 WebP，四向無縫，≤90 KB；平均色約 #b3bd70（±8%） | `public/proto-h/art/terrain/tile_r6_4.webp` |
| `palette_h` | 共用色盤貼圖（全部 GLB 共用） | 2D | 256×256 PNG；16×16 格 × 每格 16 px；＋ palette_h.json 說明每格用途 | `public/proto-h/art/palette/palette_h.png` |
| `rig_humanoid_h` | 人形共用骨架與動畫（Blender 檔） | 3D | — | `public/proto-h/art/art-src/proto-h/rig_humanoid_h.py` |


**Pilot 的具體要求：**

1. **主基地 `bld_main`**：節點 `Base`、`T2_Add`、`T3_Add`、`Ruin`、`FlagCloth`（可含 `T1_Only`／`T2_Only`）；Tier 對應 Lv1–2／3–5／6–8。屋頂只用色盤第 10 列。≤5000 tris。
2. **兵營、魔法店、鐵礦廠**：節點同上；兵營是木造軍營風、魔法店是高塔＋發光球（別忘了這棟全圖只能蓋 1 座，要有「招牌」感）、鐵礦廠有礦車與發光礦（`Glow`）。各 ≤3000／3000／2500 tris。
3. **盾兵 `unit_shield`**：共用人形骨架（18 骨）、動畫 `Idle／Walk／Run／Attack／Hit／Death`、`Tint` 材質在披風與盾面、`Promoted_Add` 節點（晉升後加金色肩甲或羽飾）。高 1.8 m、≤1500 tris。
4. **綠史萊姆 `mob_slime`**：簡單骨架（≤16 骨）、6 個動畫、`Elite_Add`（例如頭上的小皇冠／尖刺）、`Tint`＝身體（遊戲用來染精英色）。≤500 tris。
5. **小王 `boss_mini_lord`**：人形（可用共用骨架加肩甲、武器等大型部件）、高 3.6 m、動畫含 `Slam`、節點 `Band2_Add／Band3_Add`（外域→內域越來越華麗）、`Tint`＝披風／旗幟。≤4000 tris。
6. **頭像**：上面 9 個 `ptr_*`，從 GLB 渲染（256×256 WebP，透明）。
7. **4 個資源圖示**（木材／石材／鐵礦／魔晶，128×128）：用來驗證 2D 圖示風格。
8. **地形**：新手平原與蠍沙丘各 4 張 512×512 無縫磚。
9. **`palette_h.png`＋`palette_h.json`**、`rig_humanoid_h.py`（共用骨架與動畫腳本）。
10. **預覽**：每個 GLB 一張 `_previews/<id>_turn.png`（含「遊戲鏡頭視角」＋ 1.9 m 人形比例尺）；整批一張接觸表 `docs/proto-h-art/previews/batch-1.png`（標註 ID、三角面、檔案大小）。
11. `MANIFEST.json`、每個 GLB 的 validator 輸出貼在 PR 描述。

**Pilot 不通過的常見原因（請自查）：**

- 超過三角面或檔案大小預算；材質超過 3 個或名稱不對；UV 沒落在色盤格中央。
- 角色動畫之間尺寸跳動、腳底不在 y=0、Death 後還在動。
- 建築的門不是朝 +Z、原點不在腳印中心、Tier 之間腳印變了。
- 在 52 px/m 的遊戲鏡頭下看不出是什麼（細節太小、剪影太像別的建築）。
- 地形磚花紋太淡、接縫看得出來、4 個變體一模一樣。
- 圖上有文字。

---

## 10. 驗收流程（我怎麼審）

1. 跑 `validate_glb_h.py` 與檔案大小檢查。
2. 看接觸表、`_turn.png`、遊戲鏡頭視角圖。
3. 把 GLB 接進遊戲的**可選預覽模式 `?art=new`**（預設仍是舊積木，不影響現在玩的版本），在真實遊戲裡看：可讀性、比例、和碰撞是否對得上、效能（FPS）。
4. 給你**一份退回清單或通過**；通過後才開 B2。**在那之前，repo 裡的新檔案不會自動出現在遊戲畫面。**

---

## 11. 附：目前程式裡不確定／需要你知道的地方

1. **「小王／皇冠王／守護者」在程式裡的對應**：測試面板「叫出小王」＝區域領主（`spawnCoreBoss`，機器人×1.9 紫色）；「叫出皇冠王」＝巨像王（`spawnBoss`，機器人×2.6 紅色）；「守護者」＝每格巢穴旁的精英怪（同模型 ×1.6）。
2. **「魔法店」＝玩家說的「魔法殿」**（`BLD.magic`）。
3. **動畫剪輯名稱**：舊的 `robot.glb` 剪輯叫 `Idle／Walking／Running／Punch／Death／Jump`；新規格改為 `Idle／Walk／Run／Attack／Hit／Death／Jump`，程式端我會對應。
4. **怪物與士兵目前都沒有動畫**（Instanced 的靜態網格，程式只做上下晃動）。新模型有骨架動畫後，我會決定怎麼在畫面上同時放 80 個士兵＋每種 70 隻怪（可能用蒙皮複製加遠距簡化，或烘焙成頂點動畫貼圖），所以**預算與骨頭數是硬限制**。
5. 建築等級上限：一般建築 Lv5（`BMAX=5`）、主基地 Lv8（`MAIN_MAX=8`）；Tier 分法（3 個外觀等級）是為了控制模型數量，由 Codex 照規格做。
