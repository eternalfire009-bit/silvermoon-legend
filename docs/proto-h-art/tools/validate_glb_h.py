#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""validate_glb_h.py — 銀月大陸 proto-h GLB 驗收自查（純 Python，不需要 Blender / numpy）
用法：python3 validate_glb_h.py <file.glb> [--cat building|tower|wall|con|unit|mob|boss|hero|prop|weapon] [--id <asset id>] [--json]
檢查：三角面預算、材質數與名稱、原點／底部、包圍盒、骨頭數、動畫剪輯、必要節點、貼圖、檔案大小、禁用項目（morph、Draco）。
退出碼：0 全部通過（可有警告）、1 有失敗。"""
import sys, os, json, struct, math, argparse

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(os.path.dirname(HERE), 'scale_reference_h.json')
MATS_OK = {'Atlas', 'Tint', 'Glow', 'Leaf'}
HUMANOID = ['Root','Hips','Spine','Chest','Neck','Head','UpperArm.L','LowerArm.L','Hand.L','UpperArm.R','LowerArm.R','Hand.R','UpperLeg.L','LowerLeg.L','Foot.L','UpperLeg.R','LowerLeg.R','Foot.R']
SOCKETS = ['Socket_Weapon_R','Socket_Offhand_L','Socket_Back','Socket_Head']
# cat: (tri budget, size KB, max bones, required nodes, required clips)
CAT = {
 'building': (3000, 120, 0, ['Base','Ruin','T2_Add','T3_Add'], []),
 'tower':    (800, 30, 0, [], []),
 'wall':     (250, 30, 0, [], []),
 'con':      (600, 60, 0, ['Stage1','Stage2'], []),
 'unit':     (1500, 80, 20, ['Promoted_Add'], ['Idle','Walk','Run','Attack','Hit','Death']),
 'mob':      (1500, 80, 16, ['Elite_Add'], ['Idle','Walk','Run','Attack','Hit','Death']),
 'boss':     (4000, 200, 24, [], ['Idle','Walk','Run','Attack','Slam','Hit','Death']),
 'hero':     (3000, 120, 20, SOCKETS, ['Idle','Walk','Run','Attack','Hit','Death','Jump']),
 'prop':     (300, 40, 0, [], []),
 'weapon':   (400, 40, 0, [], []),
}
ID_OVERRIDE = {  # per-id budgets / extras
 'bld_main': dict(tris=5000), 'bld_ai_base': dict(tris=3500), 'mob_slime': dict(tris=500), 'unit_villager': dict(tris=1200, clips=['Idle','Walk','Build','Hit','Death'], nodes=[]),
 'boss_crown_colossus': dict(tris=5000), 'boss_mini_lord': dict(nodes=['Band2_Add','Band3_Add']), 'chest_dungeon': dict(tris=400, clips=['Open']),
 'bld_gate': dict(nodes=['Base','Ruin','T2_Add','T3_Add','Ring','Disc'], tris=2000), 'unit_mage': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death']), 'unit_healer': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death']),
 'hero_knight': dict(clips=['Idle','Walk','Run','Attack','Hit','Death','Jump']), 'hero_mage': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death','Jump']), 'hero_archer': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death','Jump']),
 'mob_skeleton': dict(), 'mob_mercenary': dict(), 'bld_tower_lv1': dict(), 'drop_coin': dict(tris=80), 'proj_arrow': dict(tris=60), 'throne_altar': dict(tris=800), 'node_wood': dict(tris=250),
}
ALL_CLIPS = {'Idle','Walk','Run','Attack','Cast','Slam','Hit','Death','Jump','Build','Open'}
COMP = {5120:('b',1),5121:('B',1),5122:('h',2),5123:('H',2),5125:('I',4),5126:('f',4)}
NCOMP = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}

def load(path):
    d = open(path,'rb').read()
    if d[:4] != b'glTF': raise SystemExit('不是 GLB 檔')
    off = 12; js = None; bin_ = b''
    while off < len(d):
        ln, ty = struct.unpack('<II', d[off:off+8]); chunk = d[off+8:off+8+ln]
        if ty == 0x4E4F534A: js = json.loads(chunk.decode('utf8'))
        elif ty == 0x004E4942: bin_ = chunk
        off += 8 + ln
    return js, bin_, len(d)

def matmul(a, b):  # column-major 4x4
    return [sum(a[k*4+r]*b[c*4+k] for k in range(4)) for c in range(4) for r in range(4)]
def node_mat(n):
    if 'matrix' in n: return list(n['matrix'])
    t = n.get('translation',[0,0,0]); q = n.get('rotation',[0,0,0,1]); s = n.get('scale',[1,1,1])
    x,y,z,w = q
    r = [1-2*(y*y+z*z), 2*(x*y+z*w), 2*(x*z-y*w), 0,  2*(x*y-z*w), 1-2*(x*x+z*z), 2*(y*z+x*w), 0,  2*(x*z+y*w), 2*(y*z-x*w), 1-2*(x*x+y*y), 0, 0,0,0,1]
    for i in range(3):
        for j in range(3): r[i*4+j] *= s[i]
    r[12],r[13],r[14] = t
    return r
def xform(m, p): return [m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12], m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]

def png_size(b):
    if b[:8] == b'\x89PNG\r\n\x1a\n': return struct.unpack('>II', b[16:24])
    return None

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('glb'); ap.add_argument('--cat', default=None); ap.add_argument('--id', default=None); ap.add_argument('--json', action='store_true')
    a = ap.parse_args()
    js, bin_, fsize = load(a.glb)
    aid = a.id or os.path.splitext(os.path.basename(a.glb))[0].replace('.draco','')
    cat = a.cat
    if not cat:
        p = aid.split('_')[0]; cat = {'bld':'building','unit':'unit','mob':'mob','boss':'boss','hero':'hero','wpn':'weapon','cloak':'weapon','helm':'weapon'}.get(p, 'prop')
        if aid.startswith('bld_tower'): cat='tower'
        if aid.startswith('bld_wall'): cat='wall'
        if aid.startswith('bld_con'): cat='con'
    tris_max, size_kb, bones_max, req_nodes, req_clips = CAT[cat]
    ov = ID_OVERRIDE.get(aid, {})
    tris_max = ov.get('tris', tris_max); req_nodes = ov.get('nodes', req_nodes); req_clips = ov.get('clips', req_clips)
    res = []  # (level, msg)
    def ok(m): res.append(('PASS', m))
    def warn(m): res.append(('WARN', m))
    def fail(m): res.append(('FAIL', m))
    nodes = js.get('nodes', []); names = {n.get('name') for n in nodes}
    # ---- scene walk
    parent = {}
    for i, n in enumerate(nodes):
        for c in n.get('children', []): parent[c] = i
    def world(i):
        m = node_mat(nodes[i]); p = parent.get(i)
        while p is not None: m = matmul(node_mat(nodes[p]), m); p = parent.get(p)
        return m
    def under(i, nm):
        while i is not None:
            if nodes[i].get('name') in nm: return True
            i = parent.get(i)
        return False
    acc = js.get('accessors', [])
    tris_all = 0; tris_ruin = 0; tris_dmg = 0
    mn = [1e9]*3; mx = [-1e9]*3; nprim = 0; morph = False
    mesh_nodes = [i for i, n in enumerate(nodes) if 'mesh' in n]
    for i in mesh_nodes:
        mesh = js['meshes'][nodes[i]['mesh']]; m = world(i)
        for pr in mesh['primitives']:
            nprim += 1
            if pr.get('targets'): morph = True
            if pr.get('mode', 4) != 4: warn(f"節點 {nodes[i].get('name')} 的圖元 mode={pr.get('mode')}，應為三角形")
            cnt = acc[pr['indices']]['count'] if 'indices' in pr else acc[pr['attributes']['POSITION']]['count']
            t = cnt // 3
            if under(i, {'Ruin'}): tris_ruin += t
            elif under(i, {'Damaged'}): tris_dmg += t
            else:
                tris_all += t
                pa = acc[pr['attributes']['POSITION']]
                if 'min' in pa and 'max' in pa:
                    for cx in (pa['min'][0], pa['max'][0]):
                        for cy in (pa['min'][1], pa['max'][1]):
                            for cz in (pa['min'][2], pa['max'][2]):
                                w = xform(m, [cx,cy,cz])
                                for k in range(3): mn[k] = min(mn[k], w[k]); mx[k] = max(mx[k], w[k])
    # ---- tris
    (ok if tris_all <= tris_max else fail)(f"三角面 {tris_all}（上限 {tris_max}，不含 Ruin/Damaged）")
    if tris_ruin: (ok if tris_ruin <= 500 else fail)(f"Ruin 三角面 {tris_ruin}（上限 500）")
    if tris_dmg: (ok if tris_dmg <= 300 else fail)(f"Damaged 三角面 {tris_dmg}（上限 300）")
    # ---- size
    lim = size_kb * 1024
    (ok if fsize <= lim else fail)(f"檔案大小 {fsize/1024:.1f} KB（上限 {size_kb} KB）")
    # ---- materials
    mats = js.get('materials', []); mnames = [m.get('name') for m in mats]
    (ok if 0 < len(mats) <= 3 else fail)(f"材質 {len(mats)} 個（1–3）：{mnames}")
    bad = [n for n in mnames if n not in MATS_OK]
    (ok if not bad else fail)("材質名稱皆為 Atlas/Tint/Glow/Leaf" if not bad else f"材質名稱不合規：{bad}")
    # ---- extensions / morph
    used = set(js.get('extensionsUsed', []))
    if used & {'KHR_draco_mesh_compression','EXT_meshopt_compression'}: warn(f"使用壓縮擴充 {sorted(used & {'KHR_draco_mesh_compression','EXT_meshopt_compression'})}：請另附未壓縮版")
    (ok if not morph else fail)("沒有 morph target" if not morph else "有 morph target（禁止）")
    # ---- images
    imgs = js.get('images', []); bvs = js.get('bufferViews', [])
    for im in imgs:
        if 'bufferView' in im:
            bv = bvs[im['bufferView']]; sz = png_size(bin_[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])
            if sz: (ok if max(sz) <= 512 else fail)(f"貼圖 {sz[0]}×{sz[1]}（色盤應為 256×256，最大 512）")
            else: warn('內嵌貼圖不是 PNG，無法檢查尺寸')
        else: warn('貼圖不是內嵌（外部 URI），請內嵌')
    if not imgs: warn('沒有貼圖（只用頂點色？）— 規格要求吃共用色盤')
    # ---- bbox / origin
    if mn[0] < 1e8:
        ext = [mx[k]-mn[k] for k in range(3)]; cx = (mx[0]+mn[0])/2; cz = (mx[2]+mn[2])/2
        res.append(('INFO', f"包圍盒 寬 {ext[0]:.2f} × 高 {ext[1]:.2f} × 深 {ext[2]:.2f} m；底 y={mn[1]:.3f}；中心 x={cx:.2f} z={cz:.2f}"))
        if cat == 'weapon' or aid.startswith('proj_'): res.append(('INFO', '武器／披風／頭盔／投射物：原點在握把或掛點，略過底部與腳印中心檢查'))
        else:
            (ok if -0.03 <= mn[1] <= 0.06 else fail)(f"底部在 y=0（目前 {mn[1]:.3f}）")
            tolx = max(0.3, ext[0]*0.2); tolz = max(0.3, ext[2]*0.2)
            (ok if abs(cx) <= tolx and abs(cz) <= tolz else warn)(f"XZ 原點接近腳印中心（偏移 x={cx:.2f}, z={cz:.2f}）")
        try: ref = json.load(open(REF, encoding='utf8')).get('expected', {}).get(aid)
        except Exception: ref = None
        if ref:
            lo, hi = ref['height']; (ok if lo <= ext[1] <= hi else fail)(f"高度 {ext[1]:.2f} m 在參考範圍 {lo}–{hi} m")
            if 'footprint_max' in ref:
                fw, fd = ref['footprint_max']; (ok if max(ext[0],ext[2]) <= max(fw,fd) else fail)(f"腳印 {ext[0]:.1f}×{ext[2]:.1f} 不超過參考 {fw}×{fd}")
        else: warn(f"scale_reference_h.json 沒有 {aid} 的參考尺寸（略過尺寸比對）")
    # ---- required nodes
    miss = [n for n in req_nodes if n not in names]
    (ok if not miss else fail)("必要節點齊全" if not miss else f"缺少節點：{miss}")
    # ---- skins / bones
    skins = js.get('skins', [])
    if bones_max:
        nb = max((len(s['joints']) for s in skins), default=0)
        (ok if 0 < nb <= bones_max else fail)(f"骨頭 {nb} 根（上限 {bones_max}）")
        if cat in ('unit','hero') or aid in ('mob_skeleton','mob_mercenary'):
            jn = [nodes[j].get('name') for s in skins for j in s['joints']]
            miss = [b for b in HUMANOID if b not in jn]
            (ok if not miss else fail)("人形共用骨名齊全" if not miss else f"缺少共用骨：{miss}")
    elif skins: warn('這個類別通常不需要骨架')
    # ---- animations
    anims = js.get('animations', []); an = [x.get('name') for x in anims]
    if req_clips:
        miss = [c for c in req_clips if c not in an]; (ok if not miss else fail)("必要剪輯齊全" if not miss else f"缺少剪輯：{miss}")
        extra = [c for c in an if c not in ALL_CLIPS]; (ok if not extra else fail)("剪輯名稱皆在規格內" if not extra else f"不在規格內的剪輯名：{extra}")
        dur = {}
        for x in anims:
            d = 0
            for s in x['samplers']:
                a2 = acc[s['input']]; d = max(d, a2.get('max', [0])[0])
            dur[x['name']] = d
        rng = {'Idle':(1.0,3.0),'Walk':(0.6,1.2),'Run':(0.4,0.8),'Attack':(0.4,0.8),'Cast':(0.6,1.2),'Slam':(0.8,1.6),'Hit':(0.15,0.45),'Death':(0.6,1.4),'Jump':(0.5,1.1),'Build':(0.5,1.2),'Open':(0.6,1.4)}
        for k, d in dur.items():
            if k in rng:
                lo, hi = rng[k]; (ok if lo <= d <= hi else warn)(f"剪輯 {k} 長度 {d:.2f}s（建議 {lo}–{hi}s）")
    elif anims: warn(f"這個類別通常沒有動畫（找到 {an}）")
    out = {'file': a.glb, 'id': aid, 'cat': cat, 'tris': tris_all, 'size_kb': round(fsize/1024,1), 'clips': an, 'results': res}
    if a.json: print(json.dumps(out, ensure_ascii=False, indent=1))
    else:
        print(f"== {os.path.basename(a.glb)}  (id={aid}, cat={cat})")
        for lv, m in res: print(f"[{lv}] {m}")
    sys.exit(1 if any(l == 'FAIL' for l, _ in res) else 0)
if __name__ == '__main__': main()
