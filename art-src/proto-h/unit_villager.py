"""Build the unit_villager skinned actor in metres using Blender headlessly."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from actor_company_h import build
if __name__=='__main__':build('unit_villager')
