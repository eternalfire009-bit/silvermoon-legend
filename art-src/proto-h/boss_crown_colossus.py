"""Regenerate boss_crown_colossus with Blender in background mode."""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/"bestiary_h"))
from field_bestiary_h import model
if __name__=="__main__":model("boss_crown_colossus")
