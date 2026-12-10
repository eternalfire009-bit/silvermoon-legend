"""Generate the seamless ground material tile_r4_3."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from ring_features_h import build

if __name__=="__main__":
    build("tile_r4_3")
