# Silvermoon · proto-h V11

Each ID has a launcher in the parent directory. Run from the repository root. Rebuild the source GLB before its portrait. Outputs are located relative to the launcher, so a second checkout can be used for reproducibility comparisons.

```sh
blender -b --python-exit-code 1 -P art-src/proto-h/unit_xbow.py
python art-src/proto-h/ptr_unit_xbow.py
python art-src/proto-h/ic_ui_promote.py
python docs/proto-h-art/tools/validate_glb_h.py public/proto-h/art/models/units/unit_xbow.glb --cat unit --json
python art-src/proto-h/v11/c2b_proof.py public/proto-h/art/models/units/unit_xbow.glb public/proto-h/art/_previews
```

Tested with Blender 5.2.1. Python image generation requires Pillow with WebP support and NumPy. Put Blender on PATH or set BLENDER_EXE for portrait rendering. The GLB builders use the existing palette on main. The 2D scripts use the painted source illustrations, the shared plate and procedural layers. No external image service is required to rebuild. The inventory files list exact paths by release.

The mounted rigs use a single spine for the horse body and tail, a combined head and neck, and four pairs of leg bones. Rider and horse share the root. Socket nodes are separate. Mesh coordinates are in metres, +Y up, +Z forward. Key times are expressed in 30 Hz frames. The game-camera proofs are offline projections. The batch PNGs and validation JSON files are review snapshots.
