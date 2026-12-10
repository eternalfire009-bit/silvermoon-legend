"""Generate mushroom_cluster and its far-distance mesh."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from landscape_pass2_h import build

if __name__=="__main__":
    build("mushroom_cluster")
