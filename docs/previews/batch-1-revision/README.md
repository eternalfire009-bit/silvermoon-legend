# 銀月傳說 P1：Batch-1 修訂送審

依 main 826e56e 的新版審核要求製作，共 **238 個 P1 PNG 資產**。本頁可在手機 GitHub 開啟；點圖片可放大。

本批為美術送審，尚未接進遊戲，也尚未通過手機實機驗收。

**已知待修／覆驗：石板路部分變體仍有可察覺的接縫與重複感，尚未宣稱完全符合四向無縫標準。** 檔案 QA 通過不代表這項視覺要求已通過。

## 優先覆驗：三職業與灰狼

GIF 左側為接近遊戲尺寸的縮圖，右側放大並使用淺底，依序播放南、東、北、西。每格120ms僅供審核，遊戲播放速度由接線時決定。

| 法師走路 | 法師攻擊 |
|---|---|
| ![法師走路](animations/char_mage_walk.gif) | ![法師攻擊](animations/char_mage_attack.gif) |

| 騎士走路 | 妖精走路 |
|---|---|
| ![騎士走路](animations/char_knight_walk.gif) | ![妖精走路](animations/char_elf_walk.gif) |

| 灰狼走路 | 灰狼攻擊 |
|---|---|
| ![灰狼走路](animations/mon_grey_wolf_walk.gif) | ![灰狼攻擊](animations/mon_grey_wolf_attack.gif) |

[全部59份動作預覽](ANIMATIONS.md) · [法師走路逐格](storyboards/char_mage_walk.png) · [法師攻擊逐格](storyboards/char_mage_attack.png)

## 全批總覽

![全部P1接觸表](../batch-1-revision.png)

## 分類放大檢查

每格深／淺底對照。裝備圖本身96×96；角色縮圖約75–90px高。

### buildings-1.png

![buildings-1.png](proofs/buildings-1.png)

### characters-1.png

![characters-1.png](proofs/characters-1.png)

### equipment-1.png

![equipment-1.png](proofs/equipment-1.png)

### equipment-2.png

![equipment-2.png](proofs/equipment-2.png)

### equipment-3.png

![equipment-3.png](proofs/equipment-3.png)

### equipment-4.png

![equipment-4.png](proofs/equipment-4.png)

### equipment-5.png

![equipment-5.png](proofs/equipment-5.png)

### equipment-6.png

![equipment-6.png](proofs/equipment-6.png)

### equipment-7.png

![equipment-7.png](proofs/equipment-7.png)

### equipment-8.png

![equipment-8.png](proofs/equipment-8.png)

### equipment-9.png

![equipment-9.png](proofs/equipment-9.png)

### monsters-1.png

![monsters-1.png](proofs/monsters-1.png)

### npcs-1.png

![npcs-1.png](proofs/npcs-1.png)

### props-1.png

![props-1.png](proofs/props-1.png)

### terrain-1.png

![terrain-1.png](proofs/terrain-1.png)

## 地磚連續鋪排

- [tile_cobble：4變體，各自3×3重複](terrain-proof/tile_cobble.png)
- [tile_dirt_path：4變體，各自3×3重複](terrain-proof/tile_dirt_path.png)
- [tile_grass：4變體，各自3×3重複](terrain-proof/tile_grass.png)
- [tile_plaza：4變體，各自3×3重複](terrain-proof/tile_plaza.png)
- [tile_town_wall：4變體，各自3×3重複](terrain-proof/tile_town_wall.png)

## 交付範圍與檢查

| 類別 | 檔案數 |
|---|---:|
| 三職業×五動作 | 15 |
| 怪物（每種含五動作四方向） | 8 |
| NPC | 4 |
| 裝備圖示 | 193 |
| 地磚（每種四變體） | 5 |
| 建築 | 5 |
| 道具 | 8 |

本機技術檢查：238/238項通過；59份GIF可讀取為多影格。詳見[QA結果](qa.json)。這些檢查涵蓋尺寸、透明像素、安全邊界、地面錨點與SHA256，不代表手機實機美術驗收。

- [238項檔案與中文名稱](coverage.csv)
- [接線尺寸、方向、怪物動作索引](INTEGRATION.md)
- [正式資產清單與雜湊](manifest.json)
- [內建imagegen提示集](prompts.json)

本批未修改 src、原美術規格、reference，也未合併到 main。
