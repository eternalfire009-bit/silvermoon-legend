"""Report unlisted PNG twins left by pre-Pass-2 art branches. --remove applies the audited list."""
import argparse
import csv
from pathlib import Path

def candidates(art,manifest):
    with manifest.open(encoding='utf-8-sig', newline='') as source:
        listed={row['path'] for row in csv.DictReader(source)}
    directories=[art/'icons/items',art/'icons/skills',art/'icons/res']
    for folder in directories:
        for path in sorted(folder.glob('*.png')):
            if folder.name=='res' and path.stem not in {'ic_res_dia','ic_res_gold','ic_res_scale'}: continue
            if path.is_symlink() or not path.with_suffix('.webp').is_file(): continue
            if path.relative_to(art).as_posix() not in listed: yield path

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root',type=Path,help='repository checkout')
    parser.add_argument('--remove',action='store_true')
    args=parser.parse_args()
    art=args.root/'public/proto-h/art'
    files=list(candidates(art,args.root/'docs/proto-h-art/art-assets-h.csv'))
    for path in files:
        print(path.relative_to(args.root).as_posix())
        if args.remove:path.unlink()
    print(f'{len(files)} unlisted PNG twins')
