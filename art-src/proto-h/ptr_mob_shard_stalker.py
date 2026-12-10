"""Render ptr_mob_shard_stalker from its GLB with the bestiary studio."""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/"bestiary_h"))
from fauna_portraits_h import build
if __name__=="__main__":build("ptr_mob_shard_stalker")
