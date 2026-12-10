"""Rebuild the carry_stone profession prop in Blender."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from c2b_workprops import build
if __name__=="__main__":build("carry_stone")
