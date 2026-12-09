"""Rebuild the boss_crown_colossus from its jointed, palette-mapped sculpt."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from actor_bestiary_h import build
if __name__=='__main__':build('boss_crown_colossus')
