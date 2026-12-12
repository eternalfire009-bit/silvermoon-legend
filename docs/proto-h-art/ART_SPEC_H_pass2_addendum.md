# Proto-h art acceptance, Pass 2

The owner-approved C2b lineup in `concept/option_C2b.png` applies to player heroes, human units, villagers and the human mercenary. Use the final corrections in `concept/STYLE_NOTES.md`. Compare the hero's short silver hair and low sword, the shield soldier's clean-shaven face and rectangular tower shield, and the spearman's steel helm at the game camera.

## Inventory and dimensions

The CSV adds 60 rows for the new models, worker equipment, portraits and resource icons. The model budget table contains render geometry only. A separate CSV row identifies each of the five new 256 px resource-icon variants. Twenty-nine existing B4 props now have height references in metres. The supplied baseline report tests those references against the B4 production meshes and preserves any failures.

The v2 shield soldier minimum of 1.60 m conflicts with the new 1.55 m body. The bounds now allow 1.48 m for that unit. The C2b spear and mage staff extend beyond the previous 2 m full-model bounds. The equipment-inclusive limits are 2.95 m and 2.25 m respectively. Body-size and collider requirements still apply to the actual characters.

## Validation commands

Run from a checkout with Python 3. Icons also use Pillow.

```sh
python docs/proto-h-art/tools/validate_glb_h.py path/to/model.glb --json
python docs/proto-h-art/tools/validate_glb_h.py --clip-set path/to/first/model-dir path/to/another/model.glb --out clip-identity.json
python docs/proto-h-art/tools/validate_glb_h.py --icons public/proto-h/art/icons --out icon-identity.json
python docs/proto-h-art/tools/duplicate_icons_h.py .
```

The one-model report includes bones, LOD0 and LOD1 triangle counts, bytes and SHA-256 per clip. The LOD limit is 30%; every low-resolution mesh on a rig must reference the same joint nodes as a high-resolution skin and contain weighted vertex attributes. The three wearable cloaks require at least three joints to support the attachment and two moving cloth segments. Tool origins sit at the grip. Farming, carrying, chopping, mining, repair, fuse and explosion clips are recognized. Explode intentionally collapses below the usual height envelope. Its ground check stays active.

The clip-set command tests every supplied pair. SHA-256 covers named targets, channels and 31 normalized phase samples. Quaternion signs are canonical. The near-copy metric averages local rest-relative quaternion angle across homologous joints and phases. A difference below 4° or an exact core-clip hash match fails. At least two homologous rotating joints and half of the smaller rig's animated joints are required to interpret an angular comparison. Rigs with disjoint anatomies still undergo the hash and per-rig motion checks. Compare the union of rig batches when reviewing them together.

Icon categories correspond to the shipping directories. The audit composites transparency onto neutral gray, downsamples to 32 px and measures Pearson correlation of luma. Every pair at or above 0.85 fails. The audit also reports nonopaque plates in plated categories. A release-size variant is compared only once via its base ID. Preserve the approved art if inherited findings fall outside the repaint list and report the exact pairs or alpha issues.

## Integration order

The earlier production batches are independently reviewable. A plain checkout of main may therefore contain a different set of icons and meshes than a checkout with those earlier PRs applied. The duplicate audit only targets unlisted PNG files with an existing WebP twin in the three specified locations. After integrating an older art branch, run it again. Use `--remove` to delete just the listed files. Never delete a CSV-listed source or an only copy. The individual Pass 2 reports identify their exact inputs and record inherited findings separately from changed assets.
