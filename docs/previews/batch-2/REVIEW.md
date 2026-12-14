【這是 Codex 的驗收報告】
發起人：Codex
代表對象：使用者（僅限使用者已授權範圍）
授權範圍：提交 silvermoon-legend 美術與檢查證據供只讀審核，不修改遊戲程式、不合併 main。
目標：交付剩餘資產的修正與完整分格檢查。
內容：

# P2 完整檢查紀錄

- 正式 PNG：145 張；動作預覽 119 組，共 2256 格。
- 全部動畫格已逐格展開目視檢查；本批修正：boss_flame_lord_idle、mon_gargoyle_hit。
- 修正後重新檢查四方向、完整肢體、武器、披風、倒地序列及透明輪廓。
- 水面改為低對比細波紋；大理石改為對齊棋盤磚；塔石改為純俯視整塊石板，保留刻意的石板接縫。
- 21 種地形（兩批合計）各附四變體重複鋪設及混合鋪設預覽；重複紋理仍屬遊戲材質的正常特徵。
- 全批瀏覽器載入與動畫非靜止檢查通過；390×844 預覽未溢出、無頁面錯誤、播放影格有前進。
- 這不是手機遊戲實機驗收。依 CODEX_BRIEF，遊戲接線與手機主觀驗收由主導端完成。

![手機尺寸素材預覽](mobile-viewer.png)

[技術檢查](qa.json) · [瀏覽器檢查](browser-qa.json) · [完整逐動畫紀錄及雜湊](visual-review.json)

## 全部分格圖

| 資產 | 分格檢查 |
|---|---|
| boss_abyss_lord | [104 格](frames/boss_abyss_lord.png) |
| boss_casta | [104 格](frames/boss_casta.png) |
| boss_flame_lord | [104 格](frames/boss_flame_lord.png) |
| boss_snowfield_king | [104 格](frames/boss_snowfield_king.png) |
| folk_silvermoon_anna | [12 格](frames/folk_silvermoon_anna.png) |
| folk_silvermoon_bruno | [12 格](frames/folk_silvermoon_bruno.png) |
| folk_silvermoon_finn | [12 格](frames/folk_silvermoon_finn.png) |
| folk_silvermoon_mori | [12 格](frames/folk_silvermoon_mori.png) |
| folk_silvermoon_rex | [12 格](frames/folk_silvermoon_rex.png) |
| folk_silvermoon_tim | [12 格](frames/folk_silvermoon_tim.png) |
| mon_desert_scorpion | [104 格](frames/mon_desert_scorpion.png) |
| mon_dune_wolf | [104 格](frames/mon_dune_wolf.png) |
| mon_flame_demon | [104 格](frames/mon_flame_demon.png) |
| mon_flame_slime | [104 格](frames/mon_flame_slime.png) |
| mon_gargoyle | [104 格](frames/mon_gargoyle.png) |
| mon_hellhound | [104 格](frames/mon_hellhound.png) |
| mon_ice_golem | [104 格](frames/mon_ice_golem.png) |
| mon_ice_wolf | [104 格](frames/mon_ice_wolf.png) |
| mon_lizardman | [104 格](frames/mon_lizardman.png) |
| mon_orc_chief | [104 格](frames/mon_orc_chief.png) |
| mon_poison_spider | [104 格](frames/mon_poison_spider.png) |
| mon_rotwood_treant | [104 格](frames/mon_rotwood_treant.png) |
| mon_swamp_slime | [104 格](frames/mon_swamp_slime.png) |
| mon_treant | [104 格](frames/mon_treant.png) |
| mon_werewolf | [104 格](frames/mon_werewolf.png) |
| npc_silvermoon_duke | [12 格](frames/npc_silvermoon_duke.png) |
| npc_silvermoon_grey | [12 格](frames/npc_silvermoon_grey.png) |
| npc_silvermoon_jimmy | [12 格](frames/npc_silvermoon_jimmy.png) |
| npc_silvermoon_lina | [12 格](frames/npc_silvermoon_lina.png) |
| npc_silvermoon_lucia | [12 格](frames/npc_silvermoon_lucia.png) |
| npc_silvermoon_marian | [12 格](frames/npc_silvermoon_marian.png) |
| npc_silvermoon_nata | [12 格](frames/npc_silvermoon_nata.png) |
| npc_silvermoon_owen | [12 格](frames/npc_silvermoon_owen.png) |
| npc_silvermoon_philis | [12 格](frames/npc_silvermoon_philis.png) |
| npc_windwood_carlo | [12 格](frames/npc_windwood_carlo.png) |
| npc_windwood_erin | [12 格](frames/npc_windwood_erin.png) |
| npc_windwood_glenn | [12 格](frames/npc_windwood_glenn.png) |
| npc_windwood_leo | [12 格](frames/npc_windwood_leo.png) |
| npc_windwood_nova | [12 格](frames/npc_windwood_nova.png) |
| npc_windwood_porter | [12 格](frames/npc_windwood_porter.png) |
| npc_windwood_sephir | [12 格](frames/npc_windwood_sephir.png) |
| pet_baby_dragon | [8 格](frames/pet_baby_dragon.png) |
| pet_shiba | [8 格](frames/pet_shiba.png) |

## 地形互拼

| 材質 | 重複 | 混合 |
|---|---|---|
| tile_dry_grass | [四變體](terrain/tile_dry_grass.png) | [4×4](terrain/tile_dry_grass-mixed.png) |
| tile_forest_floor | [四變體](terrain/tile_forest_floor.png) | [4×4](terrain/tile_forest_floor-mixed.png) |
| tile_grass_treebase | [四變體](terrain/tile_grass_treebase.png) | [4×4](terrain/tile_grass_treebase-mixed.png) |
| tile_lava | [四變體](terrain/tile_lava.png) | [4×4](terrain/tile_lava-mixed.png) |
| tile_rock_ground | [四變體](terrain/tile_rock_ground.png) | [4×4](terrain/tile_rock_ground-mixed.png) |
| tile_ruin_stone | [四變體](terrain/tile_ruin_stone.png) | [4×4](terrain/tile_ruin_stone-mixed.png) |
| tile_sand | [四變體](terrain/tile_sand.png) | [4×4](terrain/tile_sand-mixed.png) |
| tile_snow | [四變體](terrain/tile_snow.png) | [4×4](terrain/tile_snow-mixed.png) |
| tile_stairs_down | [四變體](terrain/tile_stairs_down.png) | [4×4](terrain/tile_stairs_down-mixed.png) |
| tile_stairs_up | [四變體](terrain/tile_stairs_up.png) | [4×4](terrain/tile_stairs_up-mixed.png) |
| tile_swamp | [四變體](terrain/tile_swamp.png) | [4×4](terrain/tile_swamp-mixed.png) |
| tile_volcanic | [四變體](terrain/tile_volcanic.png) | [4×4](terrain/tile_volcanic-mixed.png) |
| tile_water | [四變體](terrain/tile_water.png) | [4×4](terrain/tile_water-mixed.png) |