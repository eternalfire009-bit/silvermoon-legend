"""Rebuild this GLB with Blender in background mode."""
import sys
from pathlib import Path
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from c2b_worker import build
if __name__=='__main__':build('unit_villager_f')
