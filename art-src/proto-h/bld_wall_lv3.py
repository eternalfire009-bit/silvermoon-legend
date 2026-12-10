"""Generate bld_wall_lv3 in metres using the shared workshop palette."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from district_pass2_h import build

if __name__ == "__main__":
    build("bld_wall_lv3")
