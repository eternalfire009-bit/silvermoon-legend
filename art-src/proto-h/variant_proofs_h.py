"""Review the changing construction stages and the keyed chest lid, at a fixed scale."""
import sys
from pathlib import Path
import numpy as np
from proof_h import GLB, bounds, paint, project, strip

def capture(path,outdir):
    asset=GLB(path)
    if 'Open' in asset.clips:
        poses=[asset.pose('Open',t) for t in (0,.25,.55,1)]
        suffix='_opening.png'
    else:
        parts=asset.parts[:]
        poses=[]
        for stage in ('Stage1','Stage2'):
            asset.parts=[item for item in parts if stage in item[1]]
            poses.append(asset.pose())
        suffix='_construction.png'
    frame=bounds(np.concatenate([project(pose[0],28,31)[0].reshape(-1,2) for pose in poses]))
    outdir.mkdir(exist_ok=True,parents=True)
    strip([paint(m,28,31,190,frame=frame) for m in poses]).save(outdir/(path.stem+suffix))

if __name__=='__main__':
    capture(Path(sys.argv[1]),Path(sys.argv[2]))
