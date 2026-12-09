"""Generate bld_tower_lv2 from the Silvermoon architecture workshop."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from fortifications_h import build

if __name__ == "__main__":
    build("bld_tower_lv2")
