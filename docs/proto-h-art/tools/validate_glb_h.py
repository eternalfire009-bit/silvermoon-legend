#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""validate_glb_h.py — 銀月大陸 proto-h GLB 驗收自查（純 Python，不需要 Blender / numpy）
用法：python3 validate_glb_h.py <file.glb> [--cat building|tower|wall|con|unit|mob|boss|hero|prop|weapon] [--id <asset id>] [--json]
檢查：三角面範圍（下限＋上限，來自 tri_budget_h.json）、LOD1、材質數與名稱、原點／底部、包圍盒、骨頭數、動畫剪輯與**動畫幅度**（FK 求值）、死亡倒地、剪輯包圍盒、必要節點、貼圖、檔案大小、禁用項目（morph、Draco）。
v2（2026-12-10）：預算提高、新增 min 三角面、動畫幅度下限、Death 必須倒地、Death／Attack 免包圍盒規則。
退出碼：0 全部通過（可有警告）、1 有失敗。"""
import sys, os, json, struct, math, argparse

from pathlib import Path
import pass2_checks_h as pass2

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(os.path.dirname(HERE), 'scale_reference_h.json')
MATS_OK = {'Atlas', 'Tint', 'Glow', 'Leaf'}
HUMANOID = ['Root','Hips','Spine','Chest','Neck','Head','UpperArm.L','LowerArm.L','Hand.L','UpperArm.R','LowerArm.R','Hand.R','UpperLeg.L','LowerLeg.L','Foot.L','UpperLeg.R','LowerLeg.R','Foot.R']
SOCKETS = ['Socket_Weapon_R','Socket_Offhand_L','Socket_Back','Socket_Head']
# cat: (tri budget, size KB, max bones, required nodes, required clips)  —— v2；個別 id 的 [min,max] 以 tri_budget_h.json 為準
CAT = {
 'building': (3500, 200, 0, ['Base','Ruin','T2_Add','T3_Add'], []),
 'tower':    (800, 40, 0, [], []),
 'wall':     (250, 30, 0, [], []),
 'con':      (600, 60, 0, ['Stage1','Stage2'], []),
 'unit':     (4000, 200, 28, ['Promoted_Add'], ['Idle','Walk','Run','Attack','Hit','Death']),
 'mob':      (4500, 200, 24, ['Elite_Add'], ['Idle','Walk','Run','Attack','Hit','Death']),
 'boss':     (14000, 400, 32, [], ['Idle','Walk','Run','Attack','Slam','Hit','Death']),
 'hero':     (7000, 300, 28, SOCKETS, ['Idle','Walk','Run','Attack','Hit','Death','Jump']),
 'prop':     (700, 100, 0, [], []),
 'weapon':   (900, 100, 0, [], []),
}
ID_OVERRIDE = {  # per-id extras（三角面範圍在 tri_budget_h.json）
 'unit_villager': dict(clips=['Idle','Walk','Build','Hit','Death'], nodes=[]),
 'boss_mini_lord': dict(nodes=['Band2_Add','Band3_Add']), 'chest_dungeon': dict(clips=['Open']),
 'bld_gate': dict(nodes=['Base','Ruin','T2_Add','T3_Add','Ring','Disc']), 'unit_mage': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death']), 'unit_healer': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death']),
 'hero_knight': dict(clips=['Idle','Walk','Run','Attack','Hit','Death','Jump']), 'hero_mage': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death','Jump']), 'hero_archer': dict(clips=['Idle','Walk','Run','Attack','Cast','Hit','Death','Jump']),
 'mob_skeleton': dict(), 'mob_mercenary': dict(),
}
COMBAT = ['Idle','Walk','Run','Attack','Hit','Death']
WORK = ['Carry','Chop','Mine','Farm','Build']
ID_OVERRIDE['hero_knight']['clips'] = COMBAT + ['Cast','Jump']
for villager in ('unit_villager','unit_villager_f'):
    ID_OVERRIDE[villager] = dict(clips=COMBAT+WORK, nodes=['HeldDefault','Promoted_Add'])
ID_OVERRIDE['unit_engineer'] = dict(clips=COMBAT+['Build','Repair'])
for caster in ('mob_sporeling','mob_ghoul_shaman'):
    ID_OVERRIDE[caster] = dict(clips=COMBAT+['Cast'])
ID_OVERRIDE['mob_bomber'] = dict(clips=COMBAT+['Fuse','Explode'])
ID_OVERRIDE['bld_farm'] = dict(nodes=CAT['building'][3]+['Crop'])
LOD_NEEDED = ('unit','mob','boss','hero')  # 這些類別（以及 tree_*）必須含 LOD1 節點
try: TRIB = json.load(open(os.path.join(os.path.dirname(HERE), 'tri_budget_h.json'), encoding='utf8'))
except Exception: TRIB = {'tris': {}, 'bones_max': {}}
ALL_CLIPS = {'Idle','Walk','Run','Attack','Cast','Slam','Hit','Death','Jump','Build','Open','Carry','Chop','Mine','Farm','Repair','Fuse','Explode'}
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


# ======================= v2：動畫幅度／死亡倒地／包圍盒（FK 求值，純 Python）=======================
def read_acc(js, bin_, idx):
    a = js['accessors'][idx]; bv = js['bufferViews'][a['bufferView']]
    fmt, sz = COMP[a['componentType']]; nc = NCOMP[a['type']]; n = a['count']
    base = bv.get('byteOffset', 0) + a.get('byteOffset', 0); stride = bv.get('byteStride') or sz*nc
    out = []
    for i in range(n):
        o = base + i*stride
        v = list(struct.unpack_from('<'+fmt*nc, bin_, o))
        if a.get('normalized'):
            div = {5120:127.0,5121:255.0,5122:32767.0,5123:65535.0}.get(a['componentType'], 1.0); v = [max(x/div,-1.0) for x in v]
        out.append(v)
    return out
def qnorm(q):
    l = math.sqrt(sum(x*x for x in q)) or 1.0; return [x/l for x in q]
def qdot(a, b): return sum(x*y for x, y in zip(a, b))
def qslerp(a, b, t):
    d = qdot(a, b)
    if d < 0: b = [-x for x in b]; d = -d
    if d > 0.9995: return qnorm([x+(y-x)*t for x, y in zip(a, b)])
    th = math.acos(min(1.0, d)); s = math.sin(th); w1 = math.sin((1-t)*th)/s; w2 = math.sin(t*th)/s
    return [x*w1+y*w2 for x, y in zip(a, b)]
def qang(a, b):  # 兩旋轉之間的角度（度）
    return math.degrees(2*math.acos(min(1.0, abs(qdot(a, b)))))
class Clip:
    def __init__(self, js, bin_, anim):
        self.name = anim.get('name'); self.ch = {}  # (node,path) -> (times, values, interp)
        self.dur = 0.0
        for c in anim['channels']:
            s = anim['samplers'][c['sampler']]; t = [x[0] for x in read_acc(js, bin_, s['input'])]; v = read_acc(js, bin_, s['output'])
            ip = s.get('interpolation', 'LINEAR')
            if ip == 'CUBICSPLINE': v = v[1::3]
            self.ch[(c['target']['node'], c['target']['path'])] = (t, v, ip)
            if t: self.dur = max(self.dur, t[-1])
    def val(self, key, t, rest):
        if key not in self.ch: return rest
        ts, vs, ip = self.ch[key]
        if t <= ts[0]: return vs[0]
        if t >= ts[-1]: return vs[-1]
        lo, hi = 0, len(ts)-1
        while hi-lo > 1:
            mid = (lo+hi)//2
            if ts[mid] <= t: lo = mid
            else: hi = mid
        if ip == 'STEP': return vs[lo]
        f = (t-ts[lo])/((ts[hi]-ts[lo]) or 1.0)
        if key[1] == 'rotation': return qslerp(vs[lo], vs[hi], f)
        return [x+(y-x)*f for x, y in zip(vs[lo], vs[hi])]
def local_mat(n, clip, i, t):
    if clip is None or all((i, p) not in clip.ch for p in ('translation','rotation','scale')): return node_mat(n)
    tr = clip.val((i,'translation'), t, n.get('translation',[0,0,0])); q = clip.val((i,'rotation'), t, n.get('rotation',[0,0,0,1])); sc = clip.val((i,'scale'), t, n.get('scale',[1,1,1]))
    return node_mat({'translation': tr, 'rotation': q, 'scale': sc})
def world_all(nodes, parent, clip, t):
    cache = {}
    def w(i):
        if i in cache: return cache[i]
        m = local_mat(nodes[i], clip, i, t); p = parent.get(i)
        if p is not None: m = matmul(w(p), m)
        cache[i] = m; return m
    for i in range(len(nodes)): w(i)
    return cache
def rot_range(clip, node_ids, kind='rotation'):
    """這些節點中，單一節點在整個剪輯內的最大旋轉幅度（度，峰對峰＝任兩格之間的最大角度）。kind=translation/scale 回傳最大位移（m）／縮放變化。"""
    best = 0.0
    for i in node_ids:
        key = (i, kind)
        if key not in clip.ch: continue
        ts, vs, ip = clip.ch[key]; n = max(2, int(clip.dur*30)+1); smp = [clip.val(key, clip.dur*k/(n-1), vs[0]) for k in range(n)]
        if kind == 'rotation':
            for a_ in range(0, n):
                for b_ in range(a_+1, n): best = max(best, qang(smp[a_], smp[b_]))
        else:
            for c_ in range(3): best = max(best, max(s[c_] for s in smp) - min(s[c_] for s in smp))
    return best
def phase_corr(clip, nodes, parent, ia, ib, axis=14):
    """兩個關節（例如 Foot.L / Foot.R）世界座標 Z（前後）隨時間的相關係數；< 0 表示反相。"""
    if ia < 0 or ib < 0: return None
    n = max(8, int(clip.dur*30)+1); xs = []; ys = []
    for k in range(n):
        W = world_all(nodes, parent, clip, clip.dur*k/(n-1)); xs.append(W[ia][axis]); ys.append(W[ib][axis])
    mx_, my_ = sum(xs)/n, sum(ys)/n
    sx = math.sqrt(sum((v-mx_)**2 for v in xs)); sy = math.sqrt(sum((v-my_)**2 for v in ys))
    if sx < 1e-6 or sy < 1e-6: return None
    return sum((p-mx_)*(q-my_) for p, q in zip(xs, ys))/(sx*sy)
def qlog(a, b):  # b 相對 a 的旋轉向量（用於判斷方向）
    ai = [-a[0],-a[1],-a[2],a[3]]; x1,y1,z1,w1 = ai; x2,y2,z2,w2 = b
    r = [w1*x2+x1*w2+y1*z2-z1*y2, w1*y2-x1*z2+y1*w2+z1*x2, w1*z2+x1*y2-y1*x2+z1*w2, w1*w2-x1*x2-y1*y2-z1*z2]
    if r[3] < 0: r = [-v for v in r]
    return r[:3]
def skinned_samples(js, bin_, nodes, skip_names, parent, maxv=500):
    """回傳 [(skin_index, [(pos, joints, weights), ...])]：從每個蒙皮網格抽樣 ≤maxv 個頂點（排除 LOD1/Ruin/Damaged 子樹）。"""
    out = []; acc_ = js['accessors']
    def skipped(i):
        while i is not None:
            if nodes[i].get('name') in skip_names: return True
            i = parent.get(i)
        return False
    for i, n in enumerate(nodes):
        if 'mesh' not in n or 'skin' not in n or skipped(i): continue
        verts = []
        for pr in js['meshes'][n['mesh']]['primitives']:
            at = pr['attributes']
            if 'JOINTS_0' not in at or 'WEIGHTS_0' not in at: continue
            P = read_acc(js, bin_, at['POSITION']); J = read_acc(js, bin_, at['JOINTS_0']); W = read_acc(js, bin_, at['WEIGHTS_0'])
            step = max(1, len(P)//maxv)
            for k in range(0, len(P), step): verts.append((P[k], [int(x) for x in J[k]], W[k]))
        out.append((n['skin'], verts))
    return out
def skinned_bbox(js, bin_, nodes, parent, skins, samples, clip, t):
    W = world_all(nodes, parent, clip, t); mn_ = [1e9]*3; mx_ = [-1e9]*3
    for si, verts in samples:
        sk = skins[si]; joints = sk['joints']
        ibm = read_acc(js, bin_, sk['inverseBindMatrices']) if 'inverseBindMatrices' in sk else [[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]]*len(joints)
        jm = [matmul(W[j], ibm[k]) for k, j in enumerate(joints)]
        for p, jj, ww in verts:
            acc3 = [0.0, 0.0, 0.0]; tw = 0.0
            for j, w in zip(jj, ww):
                if w <= 0: continue
                q = xform(jm[j], p); acc3[0] += q[0]*w; acc3[1] += q[1]*w; acc3[2] += q[2]*w; tw += w
            if tw <= 0: continue
            for k in range(3):
                v = acc3[k]/tw; mn_[k] = min(mn_[k], v); mx_[k] = max(mx_[k], v)
    return mn_, mx_
AMP_EXEMPT = {'Attack','Cast','Slam','Jump','Death','Open','Build','Explode'}  # 這些剪輯不受包圍盒 ±12% 規則限制（Death／Attack 為規格明訂；其餘為動作本質）
def anim_checks(js, bin_, nodes, parent, anims, aid, cat, ok, warn, fail, res):
    name2id = {}
    for i, n in enumerate(nodes):
        if 'name' in n: name2id.setdefault(n['name'], i)
    clips = {x['name']: Clip(js, bin_, x) for x in anims}
    def ids(names): return [name2id[n] for n in names if n in name2id]
    humanoid = cat in ('unit','hero') or aid in ('mob_skeleton','mob_mercenary') or (cat == 'boss')
    LEG = ids(['UpperLeg.L','UpperLeg.R']); ARM = ids(['UpperArm.L','UpperArm.R']); TORSO = ids(['Hips','Spine','Chest']); HEAD = ids(['Head','Neck'])
    anyj = sorted({j for s in js.get('skins', []) for j in s['joints']})
    legish = [j for j in anyj if any(k in (nodes[j].get('name') or '').lower() for k in ('leg','foot','claw','pincer'))]
    def amp(c, kind='rotation'): return rot_range(clips[c], anyj, kind) if c in clips else 0.0
    def need(c, label, val, lo, severity=fail, unit='°'):
        (ok if val >= lo else severity)(f"動畫幅度 {c}／{label}：{val:.0f}{unit}（下限 {lo}{unit}）")
    # ---- 步行／跑步
    if 'Walk' in clips:
        if humanoid and LEG:
            need('Walk','大腿擺動（峰對峰，約 ±30°）', rot_range(clips['Walk'], LEG), 56)
            need('Walk','手臂反向擺動', rot_range(clips['Walk'], ARM), 36)
            ll = ids(['LowerLeg.L','LowerLeg.R']); need('Walk','膝蓋彎曲', rot_range(clips['Walk'], ll), 18, warn)
            cr = phase_corr(clips['Walk'], nodes, parent, name2id.get('Foot.L', -1), name2id.get('Foot.R', -1))
            if cr is not None: (ok if cr < -0.3 else warn)(f"Walk 左右腳前後位置反相（相關係數 {cr:+.2f}，應 < -0.3）")
            ca = phase_corr(clips['Walk'], nodes, parent, name2id.get('Hand.L', -1), name2id.get('Foot.L', -1))
            if ca is not None: (ok if ca < -0.3 else warn)(f"Walk 同側手與腳反相（手臂反向擺動；相關係數 {ca:+.2f}，應 < -0.3）")
        elif legish: need('Walk','腿／爪擺動', rot_range(clips['Walk'], legish), 40)
        else:
            m = max(amp('Walk'), amp('Walk','translation')*100, amp('Walk','scale')*100); need('Walk','整體身體位移／旋轉／擠壓（無腿怪）', m, 18)
    if 'Run' in clips:
        if humanoid and LEG:
            need('Run','大腿擺動', rot_range(clips['Run'], LEG), 70); need('Run','手臂擺動', rot_range(clips['Run'], ARM), 50)
            if 'Walk' in clips:
                (ok if rot_range(clips['Run'], LEG) >= 1.15*rot_range(clips['Walk'], LEG) else fail)("Run 腿部幅度比 Walk 大 ≥15%（Run 必須是獨立剪輯，不是 Walk 加速）")
        elif legish and 'Walk' in clips: (ok if rot_range(clips['Run'], legish) >= 1.1*rot_range(clips['Walk'], legish) else fail)("Run 腿部幅度比 Walk 大 ≥10%")
        if 'Walk' in clips: (ok if clips['Run'].dur <= clips['Walk'].dur*0.85 else fail)(f"Run 長度 {clips['Run'].dur:.2f}s ≤ Walk {clips['Walk'].dur:.2f}s × 0.85")
    # ---- 待機
    if 'Idle' in clips:
        m = max(amp('Idle'), amp('Idle','translation')*100, amp('Idle','scale')*100); need('Idle','呼吸／微晃', m, 2, warn)
    # ---- 攻擊（全身）
    if 'Attack' in clips:
        if humanoid:
            need('Attack','攻擊手臂揮動', rot_range(clips['Attack'], ids(['UpperArm.R','UpperArm.L','LowerArm.R'])), 75)
            need('Attack','軀幹／髖部參與（全身攻擊）', max(rot_range(clips['Attack'], TORSO), rot_range(clips['Attack'], TORSO, 'translation')*100), 12)
            need('Attack','頭部跟隨', rot_range(clips['Attack'], HEAD), 5, warn)
        else: need('Attack','整體動作', max(amp('Attack'), amp('Attack','translation')*100, amp('Attack','scale')*100), 30)
    if 'Cast' in clips and humanoid: need('Cast','施法手臂', rot_range(clips['Cast'], ARM), 60)
    if 'Slam' in clips:
        need('Slam','重擊手臂（舉起再砸下）', rot_range(clips['Slam'], ARM), 90 if humanoid else 60); need('Slam','軀幹前傾', rot_range(clips['Slam'], TORSO), 15, warn)
    if 'Hit' in clips: need('Hit','受擊後仰', max(rot_range(clips['Hit'], TORSO+HEAD), amp('Hit','scale')*100, amp('Hit','translation')*100), 10)
    if 'Jump' in clips and humanoid and LEG: need('Jump','跳躍腿部', rot_range(clips['Jump'], LEG), 40, warn)
    # ---- 死亡：倒地、停止
    if 'Death' in clips:
        c = clips['Death']; W0 = world_all(nodes, parent, clips.get('Idle'), 0.0); W1 = world_all(nodes, parent, c, c.dur)
        jy0 = {j: W0[j][13] for j in anyj}; jy1 = {j: W1[j][13] for j in anyj}
        top0 = max(jy0.values()) if jy0 else 0; top1 = max(jy1.values()) if jy1 else 0
        if humanoid and HEAD:
            h0 = W0[name2id['Head']][13] if 'Head' in name2id else top0; h1 = W1[name2id['Head']][13] if 'Head' in name2id else top1
            (ok if h1 <= 0.4*h0 else fail)(f"Death 結束時頭部高度 {h1:.2f} m ≤ 40% × 待機 {h0:.2f} m（必須倒地／癱倒，不是原地站著）")
        else:
            (ok if top1 <= 0.5*top0 or amp('Death','scale') >= 0.3 else fail)(f"Death 結束姿勢最高骨 {top1:.2f} m ≤ 50% × 待機 {top0:.2f} m，或縮放壓扁 ≥30%（怪物倒下／塌陷／融化）")
        # 末段靜止
        late = c.dur*0.8; Wa = world_all(nodes, parent, c, late); mv = max((abs(W1[j][13]-Wa[j][13]) + abs(W1[j][12]-Wa[j][12]) + abs(W1[j][14]-Wa[j][14]) for j in anyj), default=0)
        (ok if mv < 0.05 else fail)(f"Death 最後 20% 時間骨頭位移 {mv:.3f} m < 0.05（停在最後一格，不再動作）")
    # ---- 史萊姆專屬：擠壓拉伸
    if aid == 'mob_slime':
        for cn in ('Idle','Walk','Attack','Hit'):
            if cn in clips: need(cn,'擠壓拉伸（縮放變化量）', amp(cn,'scale')*100, 15, fail, '%')
    # ---- 包圍盒（皮膚網格抽樣）
    if js.get('skins') and 'Idle' in clips:
        skip = {'LOD1','Ruin','Damaged'}; smp = skinned_samples(js, bin_, nodes, skip, parent)
        if smp:
            def bb(cn, t):
                a_, b_ = skinned_bbox(js, bin_, nodes, parent, js['skins'], smp, clips[cn], t); return a_, b_
            a0, b0 = bb('Idle', 0.0); h0 = b0[1]-a0[1]; hz0 = max(b0[0]-a0[0], b0[2]-a0[2])
            res.append(('INFO', f"Idle 蒙皮包圍盒 高 {h0:.2f} m、水平最大 {hz0:.2f} m、底 y={a0[1]:.2f}"))
            (ok if -0.05 <= a0[1] <= 0.06 else fail)(f"Idle 腳底 y={a0[1]:.3f}（應在 0 ± 0.05）")
            for cn, c in clips.items():
                if cn == 'Idle': continue
                lows = []; hs = []; hzs = []
                for k in range(9):
                    a1, b1 = bb(cn, c.dur*k/8); lows.append(a1[1]); hs.append(b1[1]-a1[1]); hzs.append(max(b1[0]-a1[0], b1[2]-a1[2]))
                if cn in AMP_EXEMPT: res.append(('INFO', f"{cn}：免包圍盒 ±12% 檢查（規格明訂 Death／Attack 免；Cast／Slam／Jump／Build／Open 為動作本質）；最低點 {min(lows):.2f} m")); 
                else:
                    (ok if max(abs(h/h0-1) for h in hs) <= 0.12 else fail)(f"{cn} 高度變化 ≤±12%（最大 {max(abs(h/h0-1) for h in hs)*100:.0f}%）")
                    (ok if max(hzs) <= hz0*1.5+0.4 else fail)(f"{cn} 水平範圍 {max(hzs):.2f} m ≤ Idle {hz0:.2f}×1.5+0.4（步幅可以大，但不能整個人膨脹）")
                (ok if min(lows) >= -0.08 else fail)(f"{cn} 全程不陷入地面（最低 y={min(lows):.3f}，下限 -0.08）")

def main():
    if len(sys.argv)>1 and sys.argv[1] in ('--clip-set','--icons'):
        mode=sys.argv[1]
        p=argparse.ArgumentParser(description='Pass 2 cross-asset audit')
        p.add_argument('inputs', nargs='+' if mode=='--clip-set' else 1)
        p.add_argument('--out', type=Path)
        options=p.parse_args(sys.argv[2:])
        paths=[]
        if mode=='--clip-set':
            for item in map(Path,options.inputs):
                paths.extend(sorted(item.rglob('*.glb')) if item.is_dir() else [item])
            if not paths: p.error('no GLBs matched')
            report=pass2.clip_report(paths,sys.modules[__name__])
            if not report['hashes']: p.error('no animated GLBs')
        else:
            report=pass2.icon_report(options.inputs[0])
            if not any(c['count'] for c in report['categories'].values()): p.error('no icon categories found')
        encoded=json.dumps(report,ensure_ascii=False,indent=2)
        if options.out: options.out.write_text(encoded+'\n',encoding='utf8')
        else: print(encoded)
        print(f"{len(report['failures'])} FAIL / 0 WARN",file=sys.stderr)
        sys.exit(int(bool(report['failures'])))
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
    tris_min = 0
    if aid in TRIB['tris']: tris_min, tris_max = TRIB['tris'][aid]
    else: tris_max = ov.get('tris', tris_max)
    bones_max = TRIB.get('bones_max', {}).get(cat, bones_max)
    req_nodes = ov.get('nodes', req_nodes); req_clips = ov.get('clips', req_clips)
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
    tris_all = 0; tris_ruin = 0; tris_dmg = 0; tris_lod = 0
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
            elif under(i, {'LOD1'}): tris_lod += t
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
    (ok if tris_min <= tris_all <= tris_max else fail)(f"三角面 {tris_all}（範圍 {tris_min}–{tris_max}，不含 Ruin/Damaged/LOD1）" + ("" if tris_all >= tris_min else "：太簡陋，低於下限"))
    need_lod = cat in LOD_NEEDED or aid.startswith(('tree_','node_forest_','node_goldmine_','node_farmland_','node_quarry_'))
    if tris_lod: (ok if tris_lod <= 0.30*tris_all else fail)(f"LOD1 三角面 {tris_lod} ≤ 30% 主體（{int(0.30*tris_all)}）")
    elif need_lod: warn("沒有 LOD1 節點（角色／怪／王／樹需要，遠距離切換用；≤30% 三角面）")
    if js.get('skins') and tris_lod:
        problems=pass2.lod_skin_errors(js,bin_,mesh_nodes,under,sys.modules[__name__])
        if problems:
            for issue in problems: fail(issue)
        else: ok('LOD1 vertices weighted to the same skeleton as LOD0')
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
        if cat == 'weapon' or aid.startswith(('proj_','tool_')): res.append(('INFO', '武器／披風／頭盔／投射物：原點在握把或掛點，略過底部與腳印中心檢查'))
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
    elif aid in ('cloak_tcloak','cloak_ecloak','cloak_mcloak'):
        nb=max((len(s['joints']) for s in skins),default=0)
        (ok if nb>=3 else fail)(f'Cloak attachment and at least two secondary joints: {nb} joints')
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
    if anims and (cat in ('unit','mob','boss','hero') or aid.startswith('chest')):
        anim_checks(js, bin_, nodes, parent, anims, aid, cat, ok, warn, fail, res)
    clip_hashes={x['name']:pass2.samples(js,bin_,x,sys.modules[__name__])[0] for x in anims}
    for name,digest in clip_hashes.items(): res.append(('INFO',f'{name} SHA-256 {digest}'))
    out = {'bones':max((len(s['joints']) for s in skins),default=0),'lod_tris':tris_lod,'bytes':fsize,'clip_hashes':clip_hashes,'file': a.glb, 'id': aid, 'cat': cat, 'tris': tris_all, 'size_kb': round(fsize/1024,1), 'clips': an, 'results': res}
    if a.json: print(json.dumps(out, ensure_ascii=False, indent=1))
    else:
        print(f"== {os.path.basename(a.glb)}  (id={aid}, cat={cat})")
        for lv, m in res: print(f"[{lv}] {m}")
    sys.exit(1 if any(l == 'FAIL' for l, _ in res) else 0)
if __name__ == '__main__': main()
