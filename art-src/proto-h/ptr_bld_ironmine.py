"""Render ptr_bld_ironmine from its exported GLB."""
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from district_portraits_h import render

if __name__=="__main__":
    render(["ptr_bld_ironmine"])
