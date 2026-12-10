"""Build helm_ironhelm for the C2b hero sockets."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from field_armory_h import build

if __name__=="__main__":
    build("helm_ironhelm")
