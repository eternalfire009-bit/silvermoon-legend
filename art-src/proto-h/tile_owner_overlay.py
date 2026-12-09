"""Paint tile_owner_overlay at its shipping resolution."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from ground_paint_h import build

if __name__ == "__main__":
    build("tile_owner_overlay")
