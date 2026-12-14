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

- 正式資產：156 張 PNG。
- 動作預覽：221 個 GIF。
- PNG 容量：182.7 MiB。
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
| boss_antaras | 地龍 安塔瑞斯 | [圖片](../../../public/assets/bosses/antaras.png) | [idle動畫](animations/boss_antaras_idle.gif) · [walk動畫](animations/boss_antaras_walk.gif) · [attack動畫](animations/boss_antaras_attack.gif) · [hit動畫](animations/boss_antaras_hit.gif) · [death動畫](animations/boss_antaras_death.gif) |
| boss_baphomet | 惡魔 巴風特 | [圖片](../../../public/assets/bosses/baphomet.png) | [idle動畫](animations/boss_baphomet_idle.gif) · [walk動畫](animations/boss_baphomet_walk.gif) · [attack動畫](animations/boss_baphomet_attack.gif) · [hit動畫](animations/boss_baphomet_hit.gif) · [death動畫](animations/boss_baphomet_death.gif) |
| boss_chaos_god | 混沌之神 | [圖片](../../../public/assets/bosses/chaos_god.png) | [idle動畫](animations/boss_chaos_god_idle.gif) · [walk動畫](animations/boss_chaos_god_walk.gif) · [attack動畫](animations/boss_chaos_god_attack.gif) · [hit動畫](animations/boss_chaos_god_hit.gif) · [death動畫](animations/boss_chaos_god_death.gif) |
| boss_fafurion | 水龍 法利昂 | [圖片](../../../public/assets/bosses/fafurion.png) | [idle動畫](animations/boss_fafurion_idle.gif) · [walk動畫](animations/boss_fafurion_walk.gif) · [attack動畫](animations/boss_fafurion_attack.gif) · [hit動畫](animations/boss_fafurion_hit.gif) · [death動畫](animations/boss_fafurion_death.gif) |
| boss_flame_dragon_king | 炎之龍王 | [圖片](../../../public/assets/bosses/flame_dragon_king.png) | [idle動畫](animations/boss_flame_dragon_king_idle.gif) · [walk動畫](animations/boss_flame_dragon_king_walk.gif) · [attack動畫](animations/boss_flame_dragon_king_attack.gif) · [hit動畫](animations/boss_flame_dragon_king_hit.gif) · [death動畫](animations/boss_flame_dragon_king_death.gif) |
| boss_graken | 死亡騎士 格蘭肯 | [圖片](../../../public/assets/bosses/graken.png) | [idle動畫](animations/boss_graken_idle.gif) · [walk動畫](animations/boss_graken_walk.gif) · [attack動畫](animations/boss_graken_attack.gif) · [hit動畫](animations/boss_graken_hit.gif) · [death動畫](animations/boss_graken_death.gif) |
| boss_ice_dragon_queen | 冰龍女王 | [圖片](../../../public/assets/bosses/ice_dragon_queen.png) | [idle動畫](animations/boss_ice_dragon_queen_idle.gif) · [walk動畫](animations/boss_ice_dragon_queen_walk.gif) · [attack動畫](animations/boss_ice_dragon_queen_attack.gif) · [hit動畫](animations/boss_ice_dragon_queen_hit.gif) · [death動畫](animations/boss_ice_dragon_queen_death.gif) |
| boss_pride_king | 傲慢之王 | [圖片](../../../public/assets/bosses/pride_king.png) | [idle動畫](animations/boss_pride_king_idle.gif) · [walk動畫](animations/boss_pride_king_walk.gif) · [attack動畫](animations/boss_pride_king_attack.gif) · [hit動畫](animations/boss_pride_king_hit.gif) · [death動畫](animations/boss_pride_king_death.gif) |
| boss_valakas | 火龍 巴拉卡斯 | [圖片](../../../public/assets/bosses/valakas.png) | [idle動畫](animations/boss_valakas_idle.gif) · [walk動畫](animations/boss_valakas_walk.gif) · [attack動畫](animations/boss_valakas_attack.gif) · [hit動畫](animations/boss_valakas_hit.gif) · [death動畫](animations/boss_valakas_death.gif) |
| buff_battle_will | 戰鬥意志 | [圖片](../../../public/assets/buffs/battle_will.png) |  |
| buff_berserk | 狂暴 | [圖片](../../../public/assets/buffs/berserk.png) |  |
| buff_counter | 反擊屏障 | [圖片](../../../public/assets/buffs/counter_barrier.png) |  |
| buff_daylight | 日光術 | [圖片](../../../public/assets/buffs/daylight.png) |  |
| buff_flame_weapon | 火焰武器 | [圖片](../../../public/assets/buffs/flame_weapon.png) |  |
| buff_hawk_eye | 鷹眼 | [圖片](../../../public/assets/buffs/hawk_eye.png) |  |
| buff_heavy_guard | 增幅防禦／聖結界 | [圖片](../../../public/assets/buffs/heavy_guard.png) |  |
| buff_magic_barrier | 魔法屏障 | [圖片](../../../public/assets/buffs/magic_barrier.png) |  |
| buff_mana_amp | 魔力增幅 | [圖片](../../../public/assets/buffs/mana_amp.png) |  |
| buff_polymorph | 變身 | [圖片](../../../public/assets/buffs/polymorph.png) |  |
| buff_precision | 精準目標 | [圖片](../../../public/assets/buffs/precision.png) |  |
| buff_shield | 保護罩 | [圖片](../../../public/assets/buffs/shield.png) |  |
| buff_slot_frame | 增益圖示外框 | [圖片](../../../public/assets/buffs/slot_frame.png) |  |
| buff_stand_fast | 堅守 | [圖片](../../../public/assets/buffs/stand_fast.png) |  |
| buff_tough_armor | 堅韌護甲／大地屏障 | [圖片](../../../public/assets/buffs/armor.png) |  |
| buff_wind_dash | 風之疾走 | [圖片](../../../public/assets/buffs/wind_dash.png) |  |
| buff_wind_shot | 風之神射 | [圖片](../../../public/assets/buffs/wind_shot.png) |  |
| cave_chaos | 混沌神殿入口 | [圖片](../../../public/assets/props/caves/chaos_temple.png) |  |
| cave_dragon_prison | 龍之地監入口 | [圖片](../../../public/assets/props/caves/dragon_prison.png) |  |
| cave_fire_dragon | 火龍窟入口 | [圖片](../../../public/assets/props/caves/fire_dragon.png) |  |
| cave_ice_queen | 冰之女王城入口 | [圖片](../../../public/assets/props/caves/ice_queen.png) |  |
| cave_ivory | 象牙塔入口 | [圖片](../../../public/assets/props/caves/ivory_tower.png) |  |
| cave_pride | 傲慢之塔入口 | [圖片](../../../public/assets/props/caves/pride_tower.png) |  |
| doll_dragon_knight_doll | 龍騎士娃娃 | [圖片](../../../public/assets/pets/dolls/dragon_knight_doll.png) |  |
| doll_lich_doll | 巫妖娃娃 | [圖片](../../../public/assets/pets/dolls/lich_doll.png) |  |
| doll_stone_golem_doll | 石頭高崙 | [圖片](../../../public/assets/pets/dolls/stone_golem_doll.png) |  |
| doll_werewolf_doll | 狼人娃娃 | [圖片](../../../public/assets/pets/dolls/werewolf_doll.png) |  |
| doll_yeti_doll | 雪怪娃娃 | [圖片](../../../public/assets/pets/dolls/yeti_doll.png) |  |
| folk_windwood_amy | 少女 艾米 | [圖片](../../../public/assets/npcs/windwood/folk_amy.png) | [動畫](animations/folk_windwood_amy.gif) |
| folk_windwood_brown | 衛兵 布朗 | [圖片](../../../public/assets/npcs/windwood/folk_brown.png) | [動畫](animations/folk_windwood_brown.gif) |
| folk_windwood_carter | 商人 卡特 | [圖片](../../../public/assets/npcs/windwood/folk_carter.png) | [動畫](animations/folk_windwood_carter.gif) |
| folk_windwood_hawk | 礦工 霍克 | [圖片](../../../public/assets/npcs/windwood/folk_hawk.png) | [動畫](animations/folk_windwood_hawk.gif) |
| folk_windwood_orphe | 吟遊詩人 奧菲 | [圖片](../../../public/assets/npcs/windwood/folk_orphe.png) | [動畫](animations/folk_windwood_orphe.gif) |
| folk_windwood_shion | 旅人 席恩 | [圖片](../../../public/assets/npcs/windwood/folk_shion.png) | [動畫](animations/folk_windwood_shion.gif) |
| fx_arrow_rain | 箭雨／龍捲風 | [圖片](../../../public/assets/effects/arrow_rain.png) | [動畫](animations/fx_arrow_rain.gif) |
| fx_aura_haste | 加速腳光 | [圖片](../../../public/assets/effects/aura_haste.png) | [動畫](animations/fx_aura_haste.gif) |
| fx_counter_barrier | 反擊屏障特效 | [圖片](../../../public/assets/effects/counter_barrier.png) | [動畫](animations/fx_counter_barrier.gif) |
| fx_crit_flash | 暴擊閃光 | [圖片](../../../public/assets/effects/crit_flash.png) | [動畫](animations/fx_crit_flash.gif) |
| fx_flame_weapon | 火焰武器特效 | [圖片](../../../public/assets/effects/flame_weapon.png) | [動畫](animations/fx_flame_weapon.gif) |
| fx_heal | 治療光 | [圖片](../../../public/assets/effects/heal.png) | [動畫](animations/fx_heal.gif) |
| fx_hit_spark | 受擊火花 | [圖片](../../../public/assets/effects/hit_spark.png) | [動畫](animations/fx_hit_spark.gif) |
| fx_holy_ward | 聖光結界 | [圖片](../../../public/assets/effects/holy_ward.png) | [動畫](animations/fx_holy_ward.gif) |
| fx_judgment | 審判之劍特效 | [圖片](../../../public/assets/effects/judgment.png) | [動畫](animations/fx_judgment.gif) |
| fx_levelup | 升級光環 | [圖片](../../../public/assets/effects/levelup.png) | [動畫](animations/fx_levelup.gif) |
| fx_lightning | 落雷 | [圖片](../../../public/assets/effects/lightning.png) | [動畫](animations/fx_lightning.gif) |
| fx_loot_glow | 掉落光柱 | [圖片](../../../public/assets/effects/loot_glow.png) | [動畫](animations/fx_loot_glow.gif) |
| fx_magic_barrier | 魔法屏障特效 | [圖片](../../../public/assets/effects/magic_barrier.png) | [動畫](animations/fx_magic_barrier.gif) |
| fx_meteor | 隕石撞擊 | [圖片](../../../public/assets/effects/meteor.png) | [動畫](animations/fx_meteor.gif) |
| fx_portal_spin | 傳送粒子 | [圖片](../../../public/assets/effects/portal_spin.png) | [動畫](animations/fx_portal_spin.gif) |
| fx_precision | 精準標記 | [圖片](../../../public/assets/effects/precision_mark.png) | [動畫](animations/fx_precision.gif) |
| fx_projectile_arrow | 箭矢飛彈 | [圖片](../../../public/assets/effects/proj_arrow.png) |  |
| fx_projectile_fireball | 火球 | [圖片](../../../public/assets/effects/proj_fireball.png) | [動畫](animations/fx_projectile_fireball.gif) |
| fx_projectile_magic | 魔法飛彈 | [圖片](../../../public/assets/effects/proj_magic.png) | [動畫](animations/fx_projectile_magic.gif) |
| fx_smith_smoke | 鐵匠煙 | [圖片](../../../public/assets/effects/smith_smoke.png) | [動畫](animations/fx_smith_smoke.gif) |
| fx_water_splash | 噴泉水花 | [圖片](../../../public/assets/effects/fountain_splash.png) | [動畫](animations/fx_water_splash.gif) |
| fx_wind_shot | 風之神射特效 | [圖片](../../../public/assets/effects/wind_shot.png) | [動畫](animations/fx_wind_shot.gif) |
| gate_chaos | 混沌神殿傳送門 | [圖片](../../../public/assets/props/gates/gate_chaos.png) |  |
| gate_dragon_prison | 龍之地監傳送門 | [圖片](../../../public/assets/props/gates/gate_dragon_prison.png) |  |
| gate_fire_dragon | 火龍窟傳送門 | [圖片](../../../public/assets/props/gates/gate_fire_dragon.png) |  |
| gate_ice_queen | 冰之女王城傳送門 | [圖片](../../../public/assets/props/gates/gate_ice_queen.png) |  |
| gate_ivory | 象牙塔傳送門 | [圖片](../../../public/assets/props/gates/gate_ivory.png) |  |
| gate_pride | 傲慢之塔傳送門 | [圖片](../../../public/assets/props/gates/gate_pride.png) |  |
| gate_yaomo | 妖魔洞窟傳送門 | [圖片](../../../public/assets/props/gates/gate_yaomo.png) |  |
| item_bag_expand | 背包擴充 | [圖片](../../../public/assets/items/bag_expand.png) |  |
| item_ware_expand | 倉庫擴充 | [圖片](../../../public/assets/items/ware_expand.png) |  |
| mon_abyss_fiend | 深淵魔物 | [圖片](../../../public/assets/monsters/abyss_fiend.png) | [idle動畫](animations/mon_abyss_fiend_idle.gif) · [walk動畫](animations/mon_abyss_fiend_walk.gif) · [attack動畫](animations/mon_abyss_fiend_attack.gif) · [hit動畫](animations/mon_abyss_fiend_hit.gif) · [death動畫](animations/mon_abyss_fiend_death.gif) |
| mon_cave_spider | 洞窟蜘蛛 | [圖片](../../../public/assets/monsters/cave_spider.png) | [idle動畫](animations/mon_cave_spider_idle.gif) · [walk動畫](animations/mon_cave_spider_walk.gif) · [attack動畫](animations/mon_cave_spider_attack.gif) · [hit動畫](animations/mon_cave_spider_hit.gif) · [death動畫](animations/mon_cave_spider_death.gif) |
| mon_chaos_drake | 混沌飛龍 | [圖片](../../../public/assets/monsters/chaos_drake.png) | [idle動畫](animations/mon_chaos_drake_idle.gif) · [walk動畫](animations/mon_chaos_drake_walk.gif) · [attack動畫](animations/mon_chaos_drake_attack.gif) · [hit動畫](animations/mon_chaos_drake_hit.gif) · [death動畫](animations/mon_chaos_drake_death.gif) |
| mon_chaos_knight | 混沌騎士 | [圖片](../../../public/assets/monsters/chaos_knight.png) | [idle動畫](animations/mon_chaos_knight_idle.gif) · [walk動畫](animations/mon_chaos_knight_walk.gif) · [attack動畫](animations/mon_chaos_knight_attack.gif) · [hit動畫](animations/mon_chaos_knight_hit.gif) · [death動畫](animations/mon_chaos_knight_death.gif) |
| mon_dark_elf_mage | 黑暗精靈法師 | [圖片](../../../public/assets/monsters/dark_elf_mage.png) | [idle動畫](animations/mon_dark_elf_mage_idle.gif) · [walk動畫](animations/mon_dark_elf_mage_walk.gif) · [attack動畫](animations/mon_dark_elf_mage_attack.gif) · [hit動畫](animations/mon_dark_elf_mage_hit.gif) · [death動畫](animations/mon_dark_elf_mage_death.gif) |
| mon_demon_warrior | 妖魔戰士 | [圖片](../../../public/assets/monsters/demon_warrior.png) | [idle動畫](animations/mon_demon_warrior_idle.gif) · [walk動畫](animations/mon_demon_warrior_walk.gif) · [attack動畫](animations/mon_demon_warrior_attack.gif) · [hit動畫](animations/mon_demon_warrior_hit.gif) · [death動畫](animations/mon_demon_warrior_death.gif) |
| mon_demon_wizard | 妖魔巫師 | [圖片](../../../public/assets/monsters/demon_wizard.png) | [idle動畫](animations/mon_demon_wizard_idle.gif) · [walk動畫](animations/mon_demon_wizard_walk.gif) · [attack動畫](animations/mon_demon_wizard_attack.gif) · [hit動畫](animations/mon_demon_wizard_hit.gif) · [death動畫](animations/mon_demon_wizard_death.gif) |
| mon_dragonkin | 龍人戰士 | [圖片](../../../public/assets/monsters/dragonkin.png) | [idle動畫](animations/mon_dragonkin_idle.gif) · [walk動畫](animations/mon_dragonkin_walk.gif) · [attack動畫](animations/mon_dragonkin_attack.gif) · [hit動畫](animations/mon_dragonkin_hit.gif) · [death動畫](animations/mon_dragonkin_death.gif) |
| mon_flame_lizard | 火焰蜥蜴 | [圖片](../../../public/assets/monsters/flame_lizard.png) | [idle動畫](animations/mon_flame_lizard_idle.gif) · [walk動畫](animations/mon_flame_lizard_walk.gif) · [attack動畫](animations/mon_flame_lizard_attack.gif) · [hit動畫](animations/mon_flame_lizard_hit.gif) · [death動畫](animations/mon_flame_lizard_death.gif) |
| mon_flamescale_dragonkin | 炎鱗龍人 | [圖片](../../../public/assets/monsters/flamescale_dragonkin.png) | [idle動畫](animations/mon_flamescale_dragonkin_idle.gif) · [walk動畫](animations/mon_flamescale_dragonkin_walk.gif) · [attack動畫](animations/mon_flamescale_dragonkin_attack.gif) · [hit動畫](animations/mon_flamescale_dragonkin_hit.gif) · [death動畫](animations/mon_flamescale_dragonkin_death.gif) |
| mon_frost_knight | 冰霜騎士 | [圖片](../../../public/assets/monsters/frost_knight.png) | [idle動畫](animations/mon_frost_knight_idle.gif) · [walk動畫](animations/mon_frost_knight_walk.gif) · [attack動畫](animations/mon_frost_knight_attack.gif) · [hit動畫](animations/mon_frost_knight_hit.gif) · [death動畫](animations/mon_frost_knight_death.gif) |
| mon_frost_wolf_king | 霜狼王 | [圖片](../../../public/assets/monsters/frost_wolf_king.png) | [idle動畫](animations/mon_frost_wolf_king_idle.gif) · [walk動畫](animations/mon_frost_wolf_king_walk.gif) · [attack動畫](animations/mon_frost_wolf_king_attack.gif) · [hit動畫](animations/mon_frost_wolf_king_hit.gif) · [death動畫](animations/mon_frost_wolf_king_death.gif) |
| mon_ghoul | 食屍鬼 | [圖片](../../../public/assets/monsters/ghoul.png) | [idle動畫](animations/mon_ghoul_idle.gif) · [walk動畫](animations/mon_ghoul_walk.gif) · [attack動畫](animations/mon_ghoul_attack.gif) · [hit動畫](animations/mon_ghoul_hit.gif) · [death動畫](animations/mon_ghoul_death.gif) |
| mon_grudge_spirit | 怨靈 | [圖片](../../../public/assets/monsters/grudge_spirit.png) | [idle動畫](animations/mon_grudge_spirit_idle.gif) · [walk動畫](animations/mon_grudge_spirit_walk.gif) · [attack動畫](animations/mon_grudge_spirit_attack.gif) · [hit動畫](animations/mon_grudge_spirit_hit.gif) · [death動畫](animations/mon_grudge_spirit_death.gif) |
| mon_hellfire_hound | 地獄火犬 | [圖片](../../../public/assets/monsters/hellfire_hound.png) | [idle動畫](animations/mon_hellfire_hound_idle.gif) · [walk動畫](animations/mon_hellfire_hound_walk.gif) · [attack動畫](animations/mon_hellfire_hound_attack.gif) · [hit動畫](animations/mon_hellfire_hound_hit.gif) · [death動畫](animations/mon_hellfire_hound_death.gif) |
| mon_ice_colossus | 冰晶巨像 | [圖片](../../../public/assets/monsters/ice_colossus.png) | [idle動畫](animations/mon_ice_colossus_idle.gif) · [walk動畫](animations/mon_ice_colossus_walk.gif) · [attack動畫](animations/mon_ice_colossus_attack.gif) · [hit動畫](animations/mon_ice_colossus_hit.gif) · [death動畫](animations/mon_ice_colossus_death.gif) |
| mon_iron_gargoyle | 鋼鐵石像鬼 | [圖片](../../../public/assets/monsters/iron_gargoyle.png) | [idle動畫](animations/mon_iron_gargoyle_idle.gif) · [walk動畫](animations/mon_iron_gargoyle_walk.gif) · [attack動畫](animations/mon_iron_gargoyle_attack.gif) · [hit動畫](animations/mon_iron_gargoyle_hit.gif) · [death動畫](animations/mon_iron_gargoyle_death.gif) |
| mon_lava_golem | 熔岩魔像 | [圖片](../../../public/assets/monsters/lava_golem.png) | [idle動畫](animations/mon_lava_golem_idle.gif) · [walk動畫](animations/mon_lava_golem_walk.gif) · [attack動畫](animations/mon_lava_golem_attack.gif) · [hit動畫](animations/mon_lava_golem_hit.gif) · [death動畫](animations/mon_lava_golem_death.gif) |
| mon_living_armor | 活鎧甲 | [圖片](../../../public/assets/monsters/living_armor.png) | [idle動畫](animations/mon_living_armor_idle.gif) · [walk動畫](animations/mon_living_armor_walk.gif) · [attack動畫](animations/mon_living_armor_attack.gif) · [hit動畫](animations/mon_living_armor_hit.gif) · [death動畫](animations/mon_living_armor_death.gif) |
| mon_magic_gargoyle | 魔法石像鬼 | [圖片](../../../public/assets/monsters/magic_gargoyle.png) | [idle動畫](animations/mon_magic_gargoyle_idle.gif) · [walk動畫](animations/mon_magic_gargoyle_walk.gif) · [attack動畫](animations/mon_magic_gargoyle_attack.gif) · [hit動畫](animations/mon_magic_gargoyle_hit.gif) · [death動畫](animations/mon_magic_gargoyle_death.gif) |
| mon_magma_colossus | 熔岩巨像 | [圖片](../../../public/assets/monsters/magma_colossus.png) | [idle動畫](animations/mon_magma_colossus_idle.gif) · [walk動畫](animations/mon_magma_colossus_walk.gif) · [attack動畫](animations/mon_magma_colossus_attack.gif) · [hit動畫](animations/mon_magma_colossus_hit.gif) · [death動畫](animations/mon_magma_colossus_death.gif) |
| mon_obsidian_knight | 黑曜騎士 | [圖片](../../../public/assets/monsters/obsidian_knight.png) | [idle動畫](animations/mon_obsidian_knight_idle.gif) · [walk動畫](animations/mon_obsidian_knight_walk.gif) · [attack動畫](animations/mon_obsidian_knight_attack.gif) · [hit動畫](animations/mon_obsidian_knight_hit.gif) · [death動畫](animations/mon_obsidian_knight_death.gif) |
| mon_pride_mage | 傲慢法師 | [圖片](../../../public/assets/monsters/pride_mage.png) | [idle動畫](animations/mon_pride_mage_idle.gif) · [walk動畫](animations/mon_pride_mage_walk.gif) · [attack動畫](animations/mon_pride_mage_attack.gif) · [hit動畫](animations/mon_pride_mage_hit.gif) · [death動畫](animations/mon_pride_mage_death.gif) |
| mon_redwing_drake | 赤翼飛龍 | [圖片](../../../public/assets/monsters/redwing_drake.png) | [idle動畫](animations/mon_redwing_drake_idle.gif) · [walk動畫](animations/mon_redwing_drake_walk.gif) · [attack動畫](animations/mon_redwing_drake_attack.gif) · [hit動畫](animations/mon_redwing_drake_hit.gif) · [death動畫](animations/mon_redwing_drake_death.gif) |
| mon_void_golem | 虛空魔像 | [圖片](../../../public/assets/monsters/void_golem.png) | [idle動畫](animations/mon_void_golem_idle.gif) · [walk動畫](animations/mon_void_golem_walk.gif) · [attack動畫](animations/mon_void_golem_attack.gif) · [hit動畫](animations/mon_void_golem_hit.gif) · [death動畫](animations/mon_void_golem_death.gif) |
| mon_wraith | 幽靈 | [圖片](../../../public/assets/monsters/wraith.png) | [idle動畫](animations/mon_wraith_idle.gif) · [walk動畫](animations/mon_wraith_walk.gif) · [attack動畫](animations/mon_wraith_attack.gif) · [hit動畫](animations/mon_wraith_hit.gif) · [death動畫](animations/mon_wraith_death.gif) |
| mon_wyrmling | 小飛龍 | [圖片](../../../public/assets/monsters/wyrmling.png) | [idle動畫](animations/mon_wyrmling_idle.gif) · [walk動畫](animations/mon_wyrmling_walk.gif) · [attack動畫](animations/mon_wyrmling_attack.gif) · [hit動畫](animations/mon_wyrmling_hit.gif) · [death動畫](animations/mon_wyrmling_death.gif) |
| mon_yuki_onna | 雪女 | [圖片](../../../public/assets/monsters/yuki_onna.png) | [idle動畫](animations/mon_yuki_onna_idle.gif) · [walk動畫](animations/mon_yuki_onna_walk.gif) · [attack動畫](animations/mon_yuki_onna_attack.gif) · [hit動畫](animations/mon_yuki_onna_hit.gif) · [death動畫](animations/mon_yuki_onna_death.gif) |
| npc_windwood_bobo | 寵物・變身商 波波 | [圖片](../../../public/assets/npcs/windwood/bobo.png) | [動畫](animations/npc_windwood_bobo.gif) |
| npc_windwood_haro | 工匠 哈洛 | [圖片](../../../public/assets/npcs/windwood/haro.png) | [動畫](animations/npc_windwood_haro.gif) |
| npc_windwood_lena | 兌換商 蕾娜 | [圖片](../../../public/assets/npcs/windwood/lena.png) | [動畫](animations/npc_windwood_lena.gif) |
| npc_windwood_mia | 飾品商人 米雅 | [圖片](../../../public/assets/npcs/windwood/mia.png) | [動畫](animations/npc_windwood_mia.gif) |
| npc_windwood_oscar | 副本管理員 奥斯卡 | [圖片](../../../public/assets/npcs/windwood/oscar.png) | [動畫](animations/npc_windwood_oscar.gif) |
| npc_windwood_will | 聲望官 威爾 | [圖片](../../../public/assets/npcs/windwood/will.png) | [動畫](animations/npc_windwood_will.gif) |
| pet_black_panther | 黑豹 | [圖片](../../../public/assets/pets/black_panther.png) | [動畫](animations/pet_black_panther.gif) |
| pet_fire_fox | 火狐 | [圖片](../../../public/assets/pets/fire_fox.png) | [動畫](animations/pet_fire_fox.gif) |
| pet_snow_bear | 雪原熊 | [圖片](../../../public/assets/pets/snow_bear.png) | [動畫](animations/pet_snow_bear.gif) |
| prop_sign | 木牌 | [圖片](../../../public/assets/props/town/sign.png) |  |
| skill_14_light_arrow | 光箭 | [圖片](../../../public/assets/skills/light_arrow.png) |  |
| skill_15_daylight | 日光術 | [圖片](../../../public/assets/skills/daylight.png) |  |
| skill_16_shield | 保護罩 | [圖片](../../../public/assets/skills/shield.png) |  |
| skill_17_fireball | 火球術 | [圖片](../../../public/assets/skills/fireball.png) |  |
| skill_18_haste | 加速術 | [圖片](../../../public/assets/skills/haste.png) |  |
| skill_19_ice_spike | 冰錐術 | [圖片](../../../public/assets/skills/ice_spike.png) |  |
| skill_20_teleport | 瞬間移動 | [圖片](../../../public/assets/skills/teleport.png) |  |
| skill_21_lightning | 落雷 | [圖片](../../../public/assets/skills/lightning.png) |  |
| skill_22_summon_wolf | 召喚術 | [圖片](../../../public/assets/skills/summon_wolf.png) |  |
| skill_23_counter_barrier | 反擊屏障 | [圖片](../../../public/assets/skills/counter_barrier.png) |  |
| skill_24_heavy_guard | 增幅防禦 | [圖片](../../../public/assets/skills/heavy_guard.png) |  |
| skill_25_wind_shot | 風之神射 | [圖片](../../../public/assets/skills/wind_shot.png) |  |
| skill_26_flame_weapon | 火焰武器 | [圖片](../../../public/assets/skills/flame_weapon.png) |  |
| skill_27_precision | 精準目標 | [圖片](../../../public/assets/skills/precision.png) |  |
| skill_28_summon_spirit | 召喚屬性精靈 | [圖片](../../../public/assets/skills/summon_spirit.png) |  |
| skill_29_magic_barrier | 魔法屏障 | [圖片](../../../public/assets/skills/magic_barrier.png) |  |
| skill_30_ice_lance | 冰矛 | [圖片](../../../public/assets/skills/ice_lance.png) |  |
| skill_31_tornado | 龍捲風 | [圖片](../../../public/assets/skills/tornado.png) |  |
| skill_32_holy_ward | 聖結界 | [圖片](../../../public/assets/skills/holy_ward.png) |  |
| skill_33_meteor | 隕石 | [圖片](../../../public/assets/skills/meteor.png) |  |
| skill_34_battle_will | 戰鬥意志 | [圖片](../../../public/assets/skills/battle_will.png) |  |
| skill_35_heavy_mastery | 重甲精通 | [圖片](../../../public/assets/skills/heavy_mastery.png) |  |
| skill_36_hawk_eye | 鷹眼 | [圖片](../../../public/assets/skills/hawk_eye.png) |  |
| skill_37_bow_mastery | 弓術精通 | [圖片](../../../public/assets/skills/bow_mastery.png) |  |
| skill_38_mana_amp | 魔力增幅 | [圖片](../../../public/assets/skills/mana_amp.png) |  |
| skill_39_mana_mastery | 魔力精通 | [圖片](../../../public/assets/skills/mana_mastery.png) |  |
| skill_40_judgment_sword | 審判之劍 | [圖片](../../../public/assets/skills/judgment_sword.png) |  |
| skill_41_storm_arrows | 暴風三連矢 | [圖片](../../../public/assets/skills/storm_arrows.png) |  |
| skill_42_blizzard | 冰雪暴 | [圖片](../../../public/assets/skills/blizzard.png) |  |
| tile_building_footprint | 建築佔格 | [圖片](../../../public/assets/terrain/tiles/tile_building_footprint.png) |  |
| tile_cave_floor | 洞窟地板 | [圖片](../../../public/assets/terrain/tiles/tile_cave_floor.png) |  |
| tile_cave_wall | 洞窟牆壁 | [圖片](../../../public/assets/terrain/tiles/tile_cave_wall.png) |  |
| tile_dragon_floor | 龍窟地板 | [圖片](../../../public/assets/terrain/tiles/tile_dragon_floor.png) |  |
| tile_ford | 淺灘 | [圖片](../../../public/assets/terrain/tiles/tile_ford.png) |  |
| tile_marble_floor | 大理石地板 | [圖片](../../../public/assets/terrain/tiles/tile_marble_floor.png) |  |
| tile_ruin_block | 遺跡阻隔 | [圖片](../../../public/assets/terrain/tiles/tile_ruin_block.png) |  |
| tile_tower_wall | 塔壁 | [圖片](../../../public/assets/terrain/tiles/tile_tower_wall.png) |  |
| ui_auto_hunt | 掛機中圖示 | [圖片](../../../public/assets/ui/auto_hunt.png) |  |
| ui_ground_marker | 移動目標點 | [圖片](../../../public/assets/ui/ground_marker.png) |  |
| ui_hotbar_slot_active | 快捷欄選中 | [圖片](../../../public/assets/ui/hotbar_slot_active.png) |  |
| ui_panel_corner | 面板飾角 | [圖片](../../../public/assets/ui/panel_corner.png) |  |
| ui_pvp_title_bg | 擊殺聲望稱號底 | [圖片](../../../public/assets/ui/pvp_title_bg.png) |  |
| ui_quest_query | 任務問號 | [圖片](../../../public/assets/ui/quest_query.png) |  |
| ui_target_ring | 選取圈 | [圖片](../../../public/assets/ui/target_ring.png) |  |

## 接線資訊

- [完整清單與 SHA-256](coverage.csv)、[圖集與腳底錨點](manifest.json)、[動作索引](animation-manifest.json)。
- 怪物與 BOSS 採 256×256 單格、4 方向、104 格圖集；待機 4、走路 8、攻擊 6、受擊 2、死亡 6 格。此為新版審核要求，取代舊 CSV 的單方向排版。
- 地形每種 4 個 256×256 變化；NPC、寵物、圖示其餘規格見 manifest。
- 變身外觀沿用指定怪物完整圖集；未把相同外觀宣稱為另一張獨立原畫。
- 美術圖集尚未修改遊戲程式接線。

## 重現檢查

在 PowerShell 7 執行本目錄 validate.ps1，並指定 -Priority P3。預覽可由 preview.ps1、animate.ps1 重建；後者需要 Node.js。
