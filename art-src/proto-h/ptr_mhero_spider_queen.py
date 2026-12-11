"""Rebuild ptr_mhero_spider_queen using Python, Pillow and NumPy."""
from pathlib import Path
import sys
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent/'v11'))
from pictures import paint
if __name__=='__main__':
    paint('ptr_mhero_spider_queen')
