【這是 Codex 的驗收報告】

發起人：Codex
代表對象：使用者（僅限使用者已授權範圍）
授權範圍：提交 silvermoon-legend 美術資產供審核；不修改遊戲程式、不合併 main。
目標：交付清單中的美術資產及可重現的技術檢查。
內容：

# 美術預覽與交付索引

此頁可直接在手機 GitHub 開啟。點縮圖可放大；動態預覽分別提供深、淺底對照。

圖片尚需主導端放入遊戲做手機美術驗收；技術檢查通過不等同於實機驗收。

## 數量與容量

- 正式資產：145 張 PNG。
- 動作預覽：119 個 GIF。
- PNG 容量：138.0 MiB。
- 技術檢查：通過，詳見 [qa.json](qa.json)。

## 縮圖

![contact-1.png](contact-1.png)

![contact-2.png](contact-2.png)

![contact-3.png](contact-3.png)

![contact-4.png](contact-4.png)

![contact-5.png](contact-5.png)

![contact-6.png](contact-6.png)

![contact-7.png](contact-7.png)


## 視覺檢查與驗收界線

- 全部動畫格已展開目視檢查；兩批共 340 組動畫、6,354 格，修正 11 組動作／特效。詳見 [完整檢查紀錄](REVIEW.md)。
- 三種地形重畫完成，21 種材質均附四變體重複與混合鋪設圖。刻意石縫與材質重複週期仍保留。
- 390×844 瀏覽器素材預覽已檢查：全圖載入、動作有不同影格、播放會前進、無橫向溢出。這不是手機遊戲實機驗收。
- 手機可直接查看本 GitHub 頁面的 GIF、分格圖與 [手機尺寸預覽](mobile-viewer.png)。viewer.html 需透過本機 HTTP 服務開啟，GitHub 原始檔頁不會執行 HTML。
- 正式遊戲接線與最終手機美術驗收由主導端依 CODEX_BRIEF 完成。

## 檔案與動畫

| 編號 | 中文名稱 | 正式 PNG | 動作預覽 |
|---|---|---|---|
| bld_windwood_magic | 風木城·魔法商店 | [圖片](../../../public/assets/buildings/windwood/magic_shop.png) |  |
| bld_windwood_shop | 風木城·雜貨店 | [圖片](../../../public/assets/buildings/windwood/shop.png) |  |
| bld_windwood_smith | 風木城·鐵匠鋪 | [圖片](../../../public/assets/buildings/windwood/smith.png) |  |
| bld_windwood_temple | 風木城·神殿 | [圖片](../../../public/assets/buildings/windwood/temple.png) |  |
| bld_windwood_warehouse | 風木城·倉庫 | [圖片](../../../public/assets/buildings/windwood/warehouse.png) |  |
| boss_abyss_lord | 深淵魔王 | [圖片](../../../public/assets/bosses/abyss_lord.png) | [idle動畫](animations/boss_abyss_lord_idle.gif) · [walk動畫](animations/boss_abyss_lord_walk.gif) · [attack動畫](animations/boss_abyss_lord_attack.gif) · [hit動畫](animations/boss_abyss_lord_hit.gif) · [death動畫](animations/boss_abyss_lord_death.gif) |
| boss_casta | 妖魔王 卡司特 | [圖片](../../../public/assets/bosses/casta.png) | [idle動畫](animations/boss_casta_idle.gif) · [walk動畫](animations/boss_casta_walk.gif) · [attack動畫](animations/boss_casta_attack.gif) · [hit動畫](animations/boss_casta_hit.gif) · [death動畫](animations/boss_casta_death.gif) |
| boss_flame_lord | 炎魔王 | [圖片](../../../public/assets/bosses/flame_lord.png) | [idle動畫](animations/boss_flame_lord_idle.gif) · [walk動畫](animations/boss_flame_lord_walk.gif) · [attack動畫](animations/boss_flame_lord_attack.gif) · [hit動畫](animations/boss_flame_lord_hit.gif) · [death動畫](animations/boss_flame_lord_death.gif) |
| boss_snowfield_king | 雪原之王 | [圖片](../../../public/assets/bosses/snowfield_king.png) | [idle動畫](animations/boss_snowfield_king_idle.gif) · [walk動畫](animations/boss_snowfield_king_walk.gif) · [attack動畫](animations/boss_snowfield_king_attack.gif) · [hit動畫](animations/boss_snowfield_king_hit.gif) · [death動畫](animations/boss_snowfield_king_death.gif) |
| buff_bless | 神聖祝福 | [圖片](../../../public/assets/buffs/holy_bless.png) |  |
| buff_class_elf | 精靈餅乾 | [圖片](../../../public/assets/buffs/class_elf.png) |  |
| buff_class_knight | 勇敢藥水 | [圖片](../../../public/assets/buffs/class_knight.png) |  |
| buff_class_mage | 慎重藥水 | [圖片](../../../public/assets/buffs/class_mage.png) |  |
| buff_exp_15 | 經驗加成 +15% | [圖片](../../../public/assets/buffs/exp_15.png) |  |
| buff_exp_20 | 經驗加成 +20% | [圖片](../../../public/assets/buffs/exp_20.png) |  |
| buff_exp_25 | 經驗加成 +25% | [圖片](../../../public/assets/buffs/exp_25.png) |  |
| buff_haste_green | 綠色加速 | [圖片](../../../public/assets/buffs/haste_green.png) |  |
| cave_demon | 妖魔洞窟入口 | [圖片](../../../public/assets/props/caves/yaomo.png) |  |
| folk_silvermoon_anna | 村民 安娜 | [圖片](../../../public/assets/npcs/silvermoon/folk_anna.png) | [動畫](animations/folk_silvermoon_anna.gif) |
| folk_silvermoon_bruno | 農夫 布魯 | [圖片](../../../public/assets/npcs/silvermoon/folk_bruno.png) | [動畫](animations/folk_silvermoon_bruno.gif) |
| folk_silvermoon_finn | 吟遊詩人 費恩 | [圖片](../../../public/assets/npcs/silvermoon/folk_finn.png) | [動畫](animations/folk_silvermoon_finn.gif) |
| folk_silvermoon_mori | 旅人 莫里 | [圖片](../../../public/assets/npcs/silvermoon/folk_mori.png) | [動畫](animations/folk_silvermoon_mori.gif) |
| folk_silvermoon_rex | 衛兵 雷克斯 | [圖片](../../../public/assets/npcs/silvermoon/folk_rex.png) | [動畫](animations/folk_silvermoon_rex.gif) |
| folk_silvermoon_tim | 小孩 提姆 | [圖片](../../../public/assets/npcs/silvermoon/folk_tim.png) | [動畫](animations/folk_silvermoon_tim.gif) |
| item_blue_potion | 藍色藥水 | [圖片](../../../public/assets/items/potion_blue.png) |  |
| item_brave_potion | 勇敢藥水 | [圖片](../../../public/assets/items/potion_brave.png) |  |
| item_careful_potion | 慎重藥水 | [圖片](../../../public/assets/items/potion_careful.png) |  |
| item_diamond | 鑽石 | [圖片](../../../public/assets/items/diamond.png) |  |
| item_elf_cookie | 精靈餅乾 | [圖片](../../../public/assets/items/elf_cookie.png) |  |
| item_exp_scroll_15 | 經驗卷軸 +15% | [圖片](../../../public/assets/items/scroll_exp_15.png) |  |
| item_exp_scroll_20 | 經驗卷軸 +20% | [圖片](../../../public/assets/items/scroll_exp_20.png) |  |
| item_exp_scroll_25 | 經驗卷軸 +25% | [圖片](../../../public/assets/items/scroll_exp_25.png) |  |
| item_gold_coin | 金幣 | [圖片](../../../public/assets/items/gold_coin.png) |  |
| item_green_potion | 綠色加速藥水 | [圖片](../../../public/assets/items/potion_green.png) |  |
| item_mat_crystal | 魔法水晶 | [圖片](../../../public/assets/items/mat_crystal.png) |  |
| item_mat_feather | 精靈之羽 | [圖片](../../../public/assets/items/mat_feather.png) |  |
| item_mat_hide | 獸皮 | [圖片](../../../public/assets/items/mat_hide.png) |  |
| item_mat_iron | 鐵礦石 | [圖片](../../../public/assets/items/mat_iron.png) |  |
| item_mat_scale | 龍鱗 | [圖片](../../../public/assets/items/mat_scale.png) |  |
| item_recall_scroll | 回城卷軸 | [圖片](../../../public/assets/items/scroll_recall.png) |  |
| item_red_potion | 紅色藥水 | [圖片](../../../public/assets/items/potion_red.png) |  |
| item_reroll_stone | 洗鍊石 | [圖片](../../../public/assets/items/reroll_stone.png) |  |
| item_scroll_antibreak | 防爆卷軸 | [圖片](../../../public/assets/items/scroll_antibreak.png) |  |
| item_scroll_armor | 防具強化卷軸 | [圖片](../../../public/assets/items/scroll_armor.png) |  |
| item_scroll_armor_bless | 祝福的防具強化卷軸 | [圖片](../../../public/assets/items/scroll_armor_bless.png) |  |
| item_scroll_weapon | 武器強化卷軸 | [圖片](../../../public/assets/items/scroll_weapon.png) |  |
| item_scroll_weapon_bless | 祝福的武器強化卷軸 | [圖片](../../../public/assets/items/scroll_weapon_bless.png) |  |
| item_skillbook | 技能書 | [圖片](../../../public/assets/items/skillbook.png) |  |
| mon_desert_scorpion | 沙漠蠍 | [圖片](../../../public/assets/monsters/desert_scorpion.png) | [idle動畫](animations/mon_desert_scorpion_idle.gif) · [walk動畫](animations/mon_desert_scorpion_walk.gif) · [attack動畫](animations/mon_desert_scorpion_attack.gif) · [hit動畫](animations/mon_desert_scorpion_hit.gif) · [death動畫](animations/mon_desert_scorpion_death.gif) |
| mon_dune_wolf | 沙丘狼 | [圖片](../../../public/assets/monsters/dune_wolf.png) | [idle動畫](animations/mon_dune_wolf_idle.gif) · [walk動畫](animations/mon_dune_wolf_walk.gif) · [attack動畫](animations/mon_dune_wolf_attack.gif) · [hit動畫](animations/mon_dune_wolf_hit.gif) · [death動畫](animations/mon_dune_wolf_death.gif) |
| mon_flame_demon | 炎魔 | [圖片](../../../public/assets/monsters/flame_demon.png) | [idle動畫](animations/mon_flame_demon_idle.gif) · [walk動畫](animations/mon_flame_demon_walk.gif) · [attack動畫](animations/mon_flame_demon_attack.gif) · [hit動畫](animations/mon_flame_demon_hit.gif) · [death動畫](animations/mon_flame_demon_death.gif) |
| mon_flame_slime | 火焰史萊姆 | [圖片](../../../public/assets/monsters/flame_slime.png) | [idle動畫](animations/mon_flame_slime_idle.gif) · [walk動畫](animations/mon_flame_slime_walk.gif) · [attack動畫](animations/mon_flame_slime_attack.gif) · [hit動畫](animations/mon_flame_slime_hit.gif) · [death動畫](animations/mon_flame_slime_death.gif) |
| mon_gargoyle | 石像鬼 | [圖片](../../../public/assets/monsters/gargoyle.png) | [idle動畫](animations/mon_gargoyle_idle.gif) · [walk動畫](animations/mon_gargoyle_walk.gif) · [attack動畫](animations/mon_gargoyle_attack.gif) · [hit動畫](animations/mon_gargoyle_hit.gif) · [death動畫](animations/mon_gargoyle_death.gif) |
| mon_hellhound | 地獄犬 | [圖片](../../../public/assets/monsters/hellhound.png) | [idle動畫](animations/mon_hellhound_idle.gif) · [walk動畫](animations/mon_hellhound_walk.gif) · [attack動畫](animations/mon_hellhound_attack.gif) · [hit動畫](animations/mon_hellhound_hit.gif) · [death動畫](animations/mon_hellhound_death.gif) |
| mon_ice_golem | 冰晶魔像 | [圖片](../../../public/assets/monsters/ice_golem.png) | [idle動畫](animations/mon_ice_golem_idle.gif) · [walk動畫](animations/mon_ice_golem_walk.gif) · [attack動畫](animations/mon_ice_golem_attack.gif) · [hit動畫](animations/mon_ice_golem_hit.gif) · [death動畫](animations/mon_ice_golem_death.gif) |
| mon_ice_wolf | 冰狼 | [圖片](../../../public/assets/monsters/ice_wolf.png) | [idle動畫](animations/mon_ice_wolf_idle.gif) · [walk動畫](animations/mon_ice_wolf_walk.gif) · [attack動畫](animations/mon_ice_wolf_attack.gif) · [hit動畫](animations/mon_ice_wolf_hit.gif) · [death動畫](animations/mon_ice_wolf_death.gif) |
| mon_lizardman | 蜥蜴人 | [圖片](../../../public/assets/monsters/lizardman.png) | [idle動畫](animations/mon_lizardman_idle.gif) · [walk動畫](animations/mon_lizardman_walk.gif) · [attack動畫](animations/mon_lizardman_attack.gif) · [hit動畫](animations/mon_lizardman_hit.gif) · [death動畫](animations/mon_lizardman_death.gif) |
| mon_orc_chief | 獸人酋長 | [圖片](../../../public/assets/monsters/orc_chief.png) | [idle動畫](animations/mon_orc_chief_idle.gif) · [walk動畫](animations/mon_orc_chief_walk.gif) · [attack動畫](animations/mon_orc_chief_attack.gif) · [hit動畫](animations/mon_orc_chief_hit.gif) · [death動畫](animations/mon_orc_chief_death.gif) |
| mon_poison_spider | 毒蜘蛛 | [圖片](../../../public/assets/monsters/poison_spider.png) | [idle動畫](animations/mon_poison_spider_idle.gif) · [walk動畫](animations/mon_poison_spider_walk.gif) · [attack動畫](animations/mon_poison_spider_attack.gif) · [hit動畫](animations/mon_poison_spider_hit.gif) · [death動畫](animations/mon_poison_spider_death.gif) |
| mon_rotwood_treant | 腐木樹妖 | [圖片](../../../public/assets/monsters/rotwood_treant.png) | [idle動畫](animations/mon_rotwood_treant_idle.gif) · [walk動畫](animations/mon_rotwood_treant_walk.gif) · [attack動畫](animations/mon_rotwood_treant_attack.gif) · [hit動畫](animations/mon_rotwood_treant_hit.gif) · [death動畫](animations/mon_rotwood_treant_death.gif) |
| mon_swamp_slime | 沼澤史萊姆 | [圖片](../../../public/assets/monsters/swamp_slime.png) | [idle動畫](animations/mon_swamp_slime_idle.gif) · [walk動畫](animations/mon_swamp_slime_walk.gif) · [attack動畫](animations/mon_swamp_slime_attack.gif) · [hit動畫](animations/mon_swamp_slime_hit.gif) · [death動畫](animations/mon_swamp_slime_death.gif) |
| mon_treant | 樹精 | [圖片](../../../public/assets/monsters/treant.png) | [idle動畫](animations/mon_treant_idle.gif) · [walk動畫](animations/mon_treant_walk.gif) · [attack動畫](animations/mon_treant_attack.gif) · [hit動畫](animations/mon_treant_hit.gif) · [death動畫](animations/mon_treant_death.gif) |
| mon_werewolf | 狼人 | [圖片](../../../public/assets/monsters/werewolf.png) | [idle動畫](animations/mon_werewolf_idle.gif) · [walk動畫](animations/mon_werewolf_walk.gif) · [attack動畫](animations/mon_werewolf_attack.gif) · [hit動畫](animations/mon_werewolf_hit.gif) · [death動畫](animations/mon_werewolf_death.gif) |
| npc_silvermoon_duke | 倉庫管理員 杜克 | [圖片](../../../public/assets/npcs/silvermoon/duke.png) | [動畫](animations/npc_silvermoon_duke.gif) |
| npc_silvermoon_grey | 聲望官 葛雷 | [圖片](../../../public/assets/npcs/silvermoon/grey.png) | [動畫](animations/npc_silvermoon_grey.gif) |
| npc_silvermoon_jimmy | 寵物・變身商 吉米 | [圖片](../../../public/assets/npcs/silvermoon/jimmy.png) | [動畫](animations/npc_silvermoon_jimmy.gif) |
| npc_silvermoon_lina | 飾品商人 莉娜 | [圖片](../../../public/assets/npcs/silvermoon/lina.png) | [動畫](animations/npc_silvermoon_lina.gif) |
| npc_silvermoon_lucia | 傳送師 露西亞 | [圖片](../../../public/assets/npcs/silvermoon/lucia.png) | [動畫](animations/npc_silvermoon_lucia.gif) |
| npc_silvermoon_marian | 祭司 瑪麗安 | [圖片](../../../public/assets/npcs/silvermoon/marian.png) | [動畫](animations/npc_silvermoon_marian.gif) |
| npc_silvermoon_nata | 副本管理員 娜塔 | [圖片](../../../public/assets/npcs/silvermoon/nata.png) | [動畫](animations/npc_silvermoon_nata.gif) |
| npc_silvermoon_owen | 工匠 歐文 | [圖片](../../../public/assets/npcs/silvermoon/owen.png) | [動畫](animations/npc_silvermoon_owen.gif) |
| npc_silvermoon_philis | 兌換商 菲莉絲 | [圖片](../../../public/assets/npcs/silvermoon/philis.png) | [動畫](animations/npc_silvermoon_philis.gif) |
| npc_windwood_carlo | 雜貨商 卡洛 | [圖片](../../../public/assets/npcs/windwood/carlo.png) | [動畫](animations/npc_windwood_carlo.gif) |
| npc_windwood_erin | 祭司 艾琳 | [圖片](../../../public/assets/npcs/windwood/erin.png) | [動畫](animations/npc_windwood_erin.gif) |
| npc_windwood_glenn | 鐵匠 葛倫 | [圖片](../../../public/assets/npcs/windwood/glenn.png) | [動畫](animations/npc_windwood_glenn.gif) |
| npc_windwood_leo | 城主 雷歐 | [圖片](../../../public/assets/npcs/windwood/leo.png) | [動畫](animations/npc_windwood_leo.gif) |
| npc_windwood_nova | 傳送師 諾娃 | [圖片](../../../public/assets/npcs/windwood/nova.png) | [動畫](animations/npc_windwood_nova.gif) |
| npc_windwood_porter | 倉庫管理員 波特 | [圖片](../../../public/assets/npcs/windwood/porter.png) | [動畫](animations/npc_windwood_porter.gif) |
| npc_windwood_sephir | 魔法商人 賽菲爾 | [圖片](../../../public/assets/npcs/windwood/sephir.png) | [動畫](animations/npc_windwood_sephir.gif) |
| pet_baby_dragon | 幼龍 | [圖片](../../../public/assets/pets/baby_dragon.png) | [動畫](animations/pet_baby_dragon.gif) |
| pet_shiba | 柴犬 | [圖片](../../../public/assets/pets/shiba.png) | [動畫](animations/pet_shiba.gif) |
| poly_dragonkin | 變身·龍人戰士 | [圖片](../../../public/assets/characters/polymorph/poly_dragonkin.png) |  |
| poly_flame_demon | 變身·炎魔 | [圖片](../../../public/assets/characters/polymorph/poly_flame_demon.png) |  |
| poly_grey_wolf | 變身·灰狼 | [圖片](../../../public/assets/characters/polymorph/poly_grey_wolf.png) |  |
| poly_orc_chief | 變身·獸人酋長 | [圖片](../../../public/assets/characters/polymorph/poly_orc_chief.png) |  |
| poly_werewolf | 變身·狼人 | [圖片](../../../public/assets/characters/polymorph/poly_werewolf.png) |  |
| poly_wyrmling | 變身·小飛龍 | [圖片](../../../public/assets/characters/polymorph/poly_wyrmling.png) |  |
| poly_yeti | 變身·雪怪 | [圖片](../../../public/assets/characters/polymorph/poly_yeti.png) |  |
| prop_bench | 長椅 | [圖片](../../../public/assets/props/town/bench.png) |  |
| prop_fence_h | 橫向圍籬 | [圖片](../../../public/assets/props/town/fence_h.png) |  |
| prop_fence_post | 圍籬柱 | [圖片](../../../public/assets/props/town/fence_post.png) |  |
| prop_flag_blue | 藍旗 | [圖片](../../../public/assets/props/town/flag_blue.png) |  |
| prop_flag_red | 紅旗 | [圖片](../../../public/assets/props/town/flag_red.png) |  |
| prop_flowerbed | 花圃 | [圖片](../../../public/assets/props/town/flowerbed.png) |  |
| prop_rock_desert | 沙漠岩石 | [圖片](../../../public/assets/props/rocks/desert.png) |  |
| prop_rock_grass | 草原岩石 | [圖片](../../../public/assets/props/rocks/grass.png) |  |
| prop_rock_snow | 雪地岩石 | [圖片](../../../public/assets/props/rocks/snow.png) |  |
| prop_rock_volcanic | 火山岩石 | [圖片](../../../public/assets/props/rocks/volcanic.png) |  |
| prop_teleporter | 傳送陣 | [圖片](../../../public/assets/props/town/teleporter.png) |  |
| prop_tree_charred | 焦木 | [圖片](../../../public/assets/props/trees/charred.png) |  |
| prop_tree_desert | 沙漠樹 | [圖片](../../../public/assets/props/trees/desert.png) |  |
| prop_tree_forest_oak | 密林橡樹 | [圖片](../../../public/assets/props/trees/forest_oak.png) |  |
| prop_tree_snow_spruce | 雪杉 | [圖片](../../../public/assets/props/trees/snow_spruce.png) |  |
| prop_tree_spruce | 雲杉 | [圖片](../../../public/assets/props/trees/spruce.png) |  |
| prop_tree_willow | 垂柳 | [圖片](../../../public/assets/props/trees/willow.png) |  |
| skill_00_bash | 猛擊 | [圖片](../../../public/assets/skills/bash.png) |  |
| skill_01_tough_armor | 堅韌護甲 | [圖片](../../../public/assets/skills/tough_armor.png) |  |
| skill_02_berserk | 狂暴 | [圖片](../../../public/assets/skills/berserk.png) |  |
| skill_03_stun_smash | 衝擊之暈 | [圖片](../../../public/assets/skills/stun_smash.png) |  |
| skill_04_whirlwind | 旋風斬 | [圖片](../../../public/assets/skills/whirlwind.png) |  |
| skill_05_stand_fast | 堅守 | [圖片](../../../public/assets/skills/stand_fast.png) |  |
| skill_06_triple_arrow | 三連箭 | [圖片](../../../public/assets/skills/triple_arrow.png) |  |
| skill_07_wind_dash | 風之疾走 | [圖片](../../../public/assets/skills/wind_dash.png) |  |
| skill_08_fire_arrow | 火焰箭 | [圖片](../../../public/assets/skills/fire_arrow.png) |  |
| skill_09_earth_barrier | 大地屏障 | [圖片](../../../public/assets/skills/earth_barrier.png) |  |
| skill_10_frost_arrow | 冰霜之箭 | [圖片](../../../public/assets/skills/frost_arrow.png) |  |
| skill_11_arrow_rain | 箭雨 | [圖片](../../../public/assets/skills/arrow_rain.png) |  |
| skill_12_life_spring | 生命之泉 | [圖片](../../../public/assets/skills/life_spring.png) |  |
| skill_13_heal | 治癒術 | [圖片](../../../public/assets/skills/heal.png) |  |
| tile_dry_grass | 荒原乾草 | [圖片](../../../public/assets/terrain/tiles/tile_dry_grass.png) |  |
| tile_forest_floor | 森林地面 | [圖片](../../../public/assets/terrain/tiles/tile_forest_floor.png) |  |
| tile_grass_treebase | 樹下草地 | [圖片](../../../public/assets/terrain/tiles/tile_grass_treebase.png) |  |
| tile_lava | 熔岩 | [圖片](../../../public/assets/terrain/tiles/tile_lava.png) |  |
| tile_rock_ground | 岩石地 | [圖片](../../../public/assets/terrain/tiles/tile_rock_ground.png) |  |
| tile_ruin_stone | 遺跡地面 | [圖片](../../../public/assets/terrain/tiles/tile_ruin_stone.png) |  |
| tile_sand | 沙漠砂地 | [圖片](../../../public/assets/terrain/tiles/tile_sand.png) |  |
| tile_snow | 雪地 | [圖片](../../../public/assets/terrain/tiles/tile_snow.png) |  |
| tile_stairs_down | 向下階梯 | [圖片](../../../public/assets/terrain/tiles/tile_stairs_down.png) |  |
| tile_stairs_up | 向上階梯 | [圖片](../../../public/assets/terrain/tiles/tile_stairs_up.png) |  |
| tile_swamp | 沼澤地 | [圖片](../../../public/assets/terrain/tiles/tile_swamp.png) |  |
| tile_volcanic | 火山岩地 | [圖片](../../../public/assets/terrain/tiles/tile_volcanic.png) |  |
| tile_water | 水面 | [圖片](../../../public/assets/terrain/tiles/tile_water.png) |  |
| ui_counterattack | 反擊雙劍 | [圖片](../../../public/assets/ui/counterattack_swords.png) |  |
| ui_diamond_hud | HUD 鑽石 | [圖片](../../../public/assets/ui/hud_diamond.png) |  |
| ui_frame_blue | 藍色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_blue.png) |  |
| ui_frame_gold | 金色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_gold.png) |  |
| ui_frame_green | 綠色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_green.png) |  |
| ui_frame_purple | 紫色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_purple.png) |  |
| ui_frame_red | 紅色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_red.png) |  |
| ui_frame_white | 白色欄位外框 | [圖片](../../../public/assets/ui/frames/rarity_white.png) |  |
| ui_gold_hud | HUD 金幣 | [圖片](../../../public/assets/ui/hud_gold.png) |  |
| ui_hotbar_slot | 快捷欄空格 | [圖片](../../../public/assets/ui/hotbar_slot.png) |  |
| ui_icon_craft | 合成按鈕 | [圖片](../../../public/assets/ui/icon_craft.png) |  |
| ui_icon_mall | 商城按鈕 | [圖片](../../../public/assets/ui/icon_mall.png) |  |
| ui_quest_bang | 任務驚嘆號 | [圖片](../../../public/assets/ui/quest_bang.png) |  |

## 接線資訊

- [完整清單與 SHA-256](coverage.csv)、[圖集與腳底錨點](manifest.json)、[動作索引](animation-manifest.json)。
- 怪物與 BOSS 採 256×256 單格、4 方向、104 格圖集；待機 4、走路 8、攻擊 6、受擊 2、死亡 6 格。此為新版審核要求，取代舊 CSV 的單方向排版。
- 地形每種 4 個 256×256 變化；NPC、寵物、圖示其餘規格見 manifest。
- 變身外觀沿用指定怪物完整圖集；未把相同外觀宣稱為另一張獨立原畫。
- 美術圖集尚未修改遊戲程式接線。

## 重現檢查

在 PowerShell 7 執行本目錄 validate.ps1，並指定 -Priority P2。預覽可由 preview.ps1、animate.ps1 重建；後者需要 Node.js。
