"""Rebuild hero_berserker using Blender."""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/'v11'))
from characters import actor
if __name__=='__main__':
    actor('hero_berserker')
