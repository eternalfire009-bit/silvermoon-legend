# proto-h character style directions — concept lineup notes
Date: 2026-12-10 (Asia/Taipei). Concept only: no game code or repo was touched.

## Sheets
| Option | File | What it is |
|---|---|---|
| A | option_A_semi_realistic.png | Semi-realistic, refined painted fantasy like Lineage. Realistic ~7.5-heads proportions, elegant faces, detailed metal/cloth. |
| B | option_B_stylized_handpainted.png | Stylized hand-painted, slightly chunkier (stockier shield soldier/engineer, bigger boots). NOTE: the generator would not go fully "Warcraft-chunky"; B is only moderately more stylized than A. |
| C | option_C_clean_chibi.png | Clean slightly-chibi mobile-game look, ~4–4.5 heads, big heads, smooth simple shapes, soft cel shading. |
| all | compare_ABC.png | The three sheets stacked with titles. |
Earlier attempts are kept in raw/ (A1, B1–B5, C1–C2).

## Per-character silhouette rules (same for all three options)
Goal: each of the 9 must be identifiable by outline alone at game scale (~52 px/m), not only by its weapon. The hero must NOT read as "another knight".

| # | Character | Head / helmet | Body type | Armor / clothing | Cape | Colour accent | Signature prop |
|---|---|---|---|---|---|---|---|
| 1 | 主角 Hero | Bare head, long flowing silver-white hair, thin silver crescent-moon circlet. NO helmet, no plume | Athletic, tall, elegant, narrower than knight | Light ornate silver plate + white/blue surcoat, gold filigree, crescent-moon chest emblem | YES — long flowing royal-blue cape, billowing (only capped character) | Royal blue + gold + silver | Slim elegant longsword |
| 2 | 騎士 Knight | Closed great helm with tall RED plume | Broadest, heaviest, huge pauldrons | Full heavy dark gunmetal plate, red tabard | No | Red (plume, tabard), dark steel | Broadsword (held down) |
| 3 | 盾兵 Shield soldier | Kettle helm with wide round brim | Short, squat, stocky, barrel-shaped | Chainmail + leather | No | Green | Tall RECTANGULAR tower shield, ground to chest, covering half the body |
| 4 | 槍兵 Spearman | Open-faced nasal helm | Tallest and slimmest fighter, long legs | Light leather jerkin, ochre/yellow tabard | No | Ochre yellow | Very long vertical spear rising far above the head; no shield |
| 5 | 工兵 Engineer | Leather cap (goggles pushed up optional) | Medium, slightly stocky | Brown leather work apron with pockets, tool belt with tools | No | Brown leather | Big wooden mallet/hammer |
| 6 | 法師 Mage | Deep / tall pointed hood | Tall, thin | Floor-length robe, wide sleeves, bell-shaped bottom | Robe only | Purple | Tall staff with glowing crystal |
| 7 | 民兵 Militia | No helmet, cloth headband | Average commoner | Quilted diamond-stitched padded gambeson, rolled collar | No | Tan / khaki | Wooden round shield + short axe |
| 8 | 村民男 Villager male | Wide straw hat | Humble, average | Loose linen tunic, trousers | No | Beige linen, straw | Pitchfork + sack over shoulder |
| 9 | 村民女 Villager female | Headscarf | Humble | Long simple dress + apron | No | Muted dress colour + cream apron | Wicker basket of vegetables on hip |

### Silhouette checklist (use when reviewing Codex output)
- Top-of-head outline differs for all 9: flowing hair+circlet / plume great helm / brimmed kettle / nasal helm / leather cap / pointed hood / headband / straw hat / headscarf.
- Width order: knight widest (pauldrons) > shield soldier (squat + tower shield) > hero (widened only by cape) > others.
- Height order: spearman (with spear) tallest > mage (hood + staff) > hero ≈ knight > militia ≈ engineer > shield soldier shortest fighter > villagers.
- Only the hero has a cape. Only the mage has a robe. Only the shield soldier has a tower shield.
- Colour accents stay distinct at small size: blue-gold (hero), red (knight), green (shield), ochre (spear), brown (engineer), purple (mage), tan (militia), linen/earth (villagers).
- Smooth, rounded, detailed forms (no blocky boxes); low-to-mid poly friendly: big readable shapes, painted detail in texture.

## Known flaws in the generated sheets
- B: not strongly Warcraft-chunky (see above). Mage's staff crystal came out blue instead of purple.
- C: hero reads somewhat feminine; knight's sword leans across toward the shield soldier; militia round shield is small.
- A: tower shield of shield soldier has a pointed bottom edge (should be rectangular); engineer cap is a cloth wrap rather than a leather cap.
- All: backgrounds have slight shading/vignette; labels are correct.

---

# UPDATE 2026-12-10 11:35 (Asia/Taipei): 灰狼 chose option C → refined C2 direction
灰狼: use the third option (C), a bit cuter; faces must not look dumb/idiotic; A and B are feared too hard for Codex to model and would animate badly; target a mix between realistic and Q-version (chibi). Gameplay over art fidelity; not realistic.

## Refined sheets
| Variant | File | Source attempt | Notes |
|---|---|---|---|
| C2a | option_C2a.png | raw/C2b_v2.jpg | Mild refinement: hero is now a young male, knight/shield soldier separated, but proportions are about the same as old C (≈1:4 head-to-height), not visibly cuter. |
| C2b | option_C2b.png | raw/C2b_v3.jpg | Cuter: bigger heads (≈1:3.5), rounder shapes, chunkier limbs; hero male; militia shield bigger. **Recommended.** |
Other attempts: raw/C2a_v1, C2b_v1 (reference to old C → almost unchanged copies, hero still feminine), raw/C2a_v2, C2a_v3 (less cute).

## Style direction for Codex (C2 = "cute-stylized, between realistic and chibi")
- **Proportions:** head-to-total-height about **1:3.5** (range 1:3 to 1:3.5). Old C was ≈1:4. Big but not giant heads; short chunky bodies; chunky arms, legs and big boots; rounded simple volumes. Not realistic, not full chibi.
- **Shapes:** clean, simple, readable, low-poly friendly. No thin fiddly parts (thin straps, dangling chains, tiny trims) — merge or omit. Silhouette carries the identity; texture carries the detail.
- **Rendering:** soft cel shading, clean edges, saturated friendly colours, like a polished casual mobile game.
- **Faces (important):** confident, lively, friendly. Clear bright eyes with visible highlights and some determination, defined eyebrows, slight confident smile. NOT dumb, silly, vacant, blank or cross-eyed. Hero = heroic and determined.

## Per-character silhouette rules (C2)
| # | Character | Head / helmet outline | Body type | Armor / clothing | Cape | Colour accent | Signature prop / notes |
|---|---|---|---|---|---|---|---|
| 1 | 主角 Hero | Bare head, **short spiky tousled silver-white hair** (not long flowing), silver crescent-moon circlet. NO helmet, no plume | Young MALE, heroic, athletic-chunky | Light silver armor, blue-white surcoat, gold trim, crescent emblem, blue scarf/collar | YES — long flowing royal-blue cape (only caped character) | Royal blue + gold + silver | Slim longsword. Must not read as "another knight". |
| 2 | 騎士 Knight | BIG closed great helm with tall RED plume | Broadest, heaviest, very big rounded pauldrons | Full heavy dark gunmetal plate, red tabard | No | Red, dark steel | Longsword/greatsword held vertically point-down in front of own body. NO shield. |
| 3 | 盾兵 Shield soldier | Kettle helm with wide round brim | Short, squat, stocky, barrel-shaped (shortest fighter) | Chainmail | No | Steel + brown (green trim optional) | BIG rectangular tower shield, ground to chest |
| 4 | 槍兵 Spearman | Open-faced helm (brown/bronze rounded helm with nasal) | Tall, slim | Leather jerkin, ochre tabard | No | Ochre yellow | Very long spear held vertically high above head; no shield |
| 5 | 工兵 Engineer | Leather cap with goggles on forehead | Medium, sturdy | Brown leather work apron, tool belt | No | Brown leather | Chunky wooden mallet |
| 6 | 法師 Mage | Tall pointed hood | Tall, slim | Floor-length purple robe, wide sleeves | Robe only | Purple | Staff with glowing purple crystal |
| 7 | 民兵 Militia | No helmet, red/cloth headband | Average commoner | Quilted diamond-stitched padded gambeson | No | Tan / khaki | BIG round wooden shield (≈ torso size) + short axe |
| 8 | 村民男 Villager male | Wide straw hat | Humble | Linen tunic, trousers | No | Beige linen, straw | Pitchfork + sack on shoulder |
| 9 | 村民女 Villager female | Headscarf | Humble | Long dress + apron | No | Green/blue dress + cream apron | Wicker basket of vegetables |

### Silhouette checklist
- All 9 top-of-head outlines differ: spiky hair+circlet / plume great helm / brimmed kettle / open nasal helm / leather cap+goggles / pointed hood / headband / straw hat / headscarf.
- Only the hero has a cape. Only the mage wears a robe. Only the shield soldier has a tower shield. Knight has no shield.
- Knight = tall broad heavy + plume; shield soldier = short squat + tower shield: clearly different height and width.
- Faces readable and confident at game scale.

## Flaws in C2 sheets
- C2a: not visibly cuter than old C; shield soldier's tower shield has a slightly pointed bottom.
- C2b: shield soldier has a beard (not specified); hero's sword is held diagonally across the legs (fine, but Codex can put it at the side); spearman's helm is brown leather-look rather than steel; knight and hero stand close together.


---

# FINAL DECISIONS (owner approved C2b, 2026-12-10 ~12:20 Asia/Taipei) — these override the table/flaws above
- Direction = C2b: head:body ≈ 1:3.5, rounded chunky low-poly-friendly shapes, lively confident faces (not silly), semi-chibi between realistic and Q.
- Fix vs C2b sheet: shield soldier — REMOVE the beard; hero — sword held at his side (point-down along the leg), not across the body; spearman — open helm in steel grey (not brown); knight and hero should not overlap on contact sheets.
- Hero identity (spiky silver-white hair, crescent circlet, no helmet, blue cape) is shared by hero_knight / hero_mage / hero_archer; only heroes have a cape.
- Engineer and militia, unit_knight, villager female are NEW unit ids; unit_bow, unit_healer, mob_mercenary are not on the concept sheet and are derived in the same style.
