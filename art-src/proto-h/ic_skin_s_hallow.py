"""Rebuild this Silvermoon wearable flag, palette, portrait or FX mask."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from cosmetic_workshop_h import build
if __name__=="__main__":build("ic_skin_s_hallow")
