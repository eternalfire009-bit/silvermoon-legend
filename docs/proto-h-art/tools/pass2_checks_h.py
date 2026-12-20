"""Cross-file animation and icon audits used by validate_glb_h.py."""
import hashlib
import itertools
import json
import math
from pathlib import Path

CORE = {'Idle', 'Walk', 'Run', 'Attack', 'Hit', 'Death'}
PHASES = 31


def rotation(q):
    length = math.sqrt(sum(x*x for x in q)) or 1.0
    # q and -q represent the same orientation. Use the largest component for stability.
    sign = -1 if q[max(range(4), key=lambda k: abs(q[k]))] < 0 else 1
    return [sign*x/length for x in q]


def relative(q, rest):
    x,y,z,w = rotation(q)
    a,b,c,d = rotation(rest)
    return rotation([d*x-a*w-b*z+c*y,d*y+a*z-b*w-c*x,d*z-a*y+b*x-c*w,d*w+a*x+b*y+c*z])


def samples(js, binary, anim, api):
    from bisect import bisect_right
    nodes = js.get('nodes', [])
    joints = {i for sk in js.get('skins', []) for i in sk['joints']}
    rows = {}
    channels = []
    end = 0
    for channel in anim['channels']:
        target = channel['target']
        sampler = anim['samplers'][channel['sampler']]
        ts = [a[0] for a in api.read_acc(js,binary,sampler['input'])]
        vs = api.read_acc(js,binary,sampler['output'])
        if not ts: continue
        n = target['node']
        channels.append((nodes[n].get('name',str(n)),n,target['path'],ts,vs,sampler.get('interpolation','LINEAR')))
        end = max(end,ts[-1])
    digest = []
    for name,n,path,ts,vs,mode in sorted(channels):
        seq = []
        for k in range(PHASES):
            t = end*k/(PHASES-1)
            i = max(0,bisect_right(ts,t)-1)
            j = min(i+1,len(ts)-1)
            dt = ts[j]-ts[i]
            u = min(1,max(0,(t-ts[i])/dt)) if dt else 0
            if mode == 'CUBICSPLINE':
                a, left, b, right = vs[3*i+1],vs[3*i+2],vs[3*j+1],vs[3*j]
                v = [(2*u**3-3*u*u+1)*x + (u**3-2*u*u+u)*dt*m +
                     (-2*u**3+3*u*u)*y + (u**3-u*u)*dt*p for x,m,y,p in zip(a,left,b,right)]
            elif mode == 'STEP' or i == j: v = vs[i]
            elif path == 'rotation': v = api.qslerp(vs[i],vs[j],u)
            else: v = [x+(y-x)*u for x,y in zip(vs[i],vs[j])]
            if path == 'rotation': v = relative(v,nodes[n].get('rotation',[0,0,0,1]))
            seq.append(v)
        rounded = [[0.0 if abs(x)<0.000005 else round(x,5) for x in v] for v in seq]
        digest.append([name,path,rounded])
        if path == 'rotation' and n in joints: rows[name] = seq
    return hashlib.sha256(json.dumps(digest,separators=(',',':')).encode()).hexdigest(),rows


def degree_diff(left,right):
    shared = sorted(left.keys() & right.keys())
    # Different anatomical rigs need homologous joint coverage before the angle is meaningful.
    if len(shared)<2 or len(shared)<.5*min(len(left),len(right)): return None
    return sum(math.degrees(2*math.acos(min(1,abs(sum(a*b for a,b in zip(x,y))))))
               for name in shared for x,y in zip(left[name],right[name]))/(PHASES*len(shared))


def clip_report(paths,api):
    report = {'hashes':{}, 'pairs':[], 'failures':[]}
    tracks = {}
    for path in sorted(set(map(Path,paths))):
        js,b,_ = api.load(path)
        if not js.get('animations'): continue
        ident = path.stem
        if ident in tracks: raise ValueError('Duplicate asset id in input: '+ident)
        tracks[ident] = {a['name']:samples(js,b,a,api) for a in js['animations']}
        report['hashes'][ident] = {k:h for k,(h,_) in tracks[ident].items()}
    for l,r in itertools.combinations(tracks,2):
        for name in sorted(CORE & tracks[l].keys() & tracks[r].keys()):
            h1,a = tracks[l][name]
            h2,b = tracks[r][name]
            degree = degree_diff(a,b)
            if degree is not None or h1 == h2:
                row = {'a':l,'b':r,'clip':name,'degrees':round(degree,4) if degree is not None else None,'identical':h1==h2}
                report['pairs'].append(row)
                if h1 == h2 or degree is not None and degree<4: report['failures'].append(row)
    return report


def icon_report(root):
    from PIL import Image,ImageStat
    root=Path(root)
    report={'categories':{},'failures':[]}
    for folder in sorted(p for p in root.iterdir() if p.is_dir()):
        if folder.name=='portraits': continue
        vectors={}
        for file in sorted(folder.glob('*.webp')):
            if file.stem.endswith('_256'): continue
            with Image.open(file) as source:
                rgba=source.convert('RGBA')
                if folder.name in {'res','items','skills','buffs'} and rgba.getchannel('A').getextrema()!=(255,255):
                    report['failures'].append({'category':folder.name,'asset':file.stem,'reason':'plate alpha'})
                bg=Image.new('RGBA',rgba.size,(48,48,48,255))
                bg.alpha_composite(rgba)
                gray=bg.convert('L').resize((32,32),Image.Resampling.LANCZOS)
                mean=ImageStat.Stat(gray).mean[0]
                values=[v-mean for v in gray.getdata()]
                norm=math.sqrt(sum(v*v for v in values))
                vectors[file.stem]=(values,norm)
        pairs=[]
        for a,b in itertools.combinations(vectors,2):
            x,nx=vectors[a]; y,ny=vectors[b]
            corr=sum(i*j for i,j in zip(x,y))/(nx*ny) if nx*ny else float(x==y)
            row={'a':a,'b':b,'correlation':round(corr,6)}
            pairs.append(row)
            if corr>=.85: report['failures'].append(dict(row,category=folder.name))
        report['categories'][folder.name]={'count':len(vectors),'pairs':len(pairs),'highest':max(pairs,key=lambda p:p['correlation']) if pairs else None}
    return report


def lod_skin_errors(js,binary,mesh_nodes,under,api):
    if not js.get('skins'): return []
    nodes=js['nodes']
    primary={tuple(sorted(js['skins'][nodes[i]['skin']]['joints'])) for i in mesh_nodes if 'skin' in nodes[i] and not under(i,{'LOD1'})}
    errors=[]
    for i in mesh_nodes:
        if not under(i,{'LOD1'}): continue
        n=nodes[i]; label=n.get('name',str(i))
        if 'skin' not in n or tuple(sorted(js['skins'][n['skin']]['joints'])) not in primary:
            errors.append(label+': different or missing LOD1 skeleton')
            continue
        bones=len(js['skins'][n['skin']]['joints'])
        for prim in js['meshes'][n['mesh']]['primitives']:
            at=prim['attributes']
            if not {'JOINTS_0','WEIGHTS_0'}<=at.keys():
                errors.append(label+': missing vertex skin attributes')
                continue
            weights=api.read_acc(js,binary,at['WEIGHTS_0'])
            indices=api.read_acc(js,binary,at['JOINTS_0'])
            nv=js['accessors'][at['POSITION']]['count']
            if len(weights)!=nv or len(indices)!=nv or any(sum(w)<=0 or any(a<0 or int(j)>=bones and a>0 for j,a in zip(idx,w)) for idx,w in zip(indices,weights)):
                errors.append(label+': invalid vertex weights or joints')
    return errors
