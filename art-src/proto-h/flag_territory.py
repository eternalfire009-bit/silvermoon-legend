"""Generate flag_territory from the Silvermoon landscape workshop."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from field_workshop_h import build

if __name__ == "__main__":
    build("flag_territory")
