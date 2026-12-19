"""Render ui_hud_portrait_frame at its specified game dimensions."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from festival_studio_h import build

if __name__ == "__main__":
    build("ui_hud_portrait_frame")
