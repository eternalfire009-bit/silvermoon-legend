"""Rebuild bld_mtown_barracks using Blender."""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/'v11'))
from towns import static
if __name__=='__main__':
    static('bld_mtown_barracks')
