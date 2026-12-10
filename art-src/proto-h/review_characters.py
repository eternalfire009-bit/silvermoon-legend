"""Generate proof from the committed geometry. Call with model path(s), destination, and concept sheet.
Dependencies: numpy and Pillow; c2b_proof.py in this folder supplies the glTF skin sampler.
"""
from pathlib import Path
import argparse,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageOps
from c2b_proof import GLB,paint,scale_mesh,project,bounds
def label(draw,xy,title,size=15,fill='#edf2eb'):
    try:font=ImageFont.truetype('DejaVuSans.ttf',size)
    except OSError:font=ImageFont.load_default()
    draw.text(xy,title,font=font,fill=fill)
def tile(mesh,angle=10,pitch=51,size=(160,143),reference=False):
    if reference:
        shape=scale_mesh(mesh[0][...,0].max()+.53)
        mesh=tuple(np.concatenate((a,b)) for a,b in zip(mesh,shape))
    im=paint(mesh,angle,pitch,game=True)
    canvas=Image.new('RGBA',size)
    canvas.alpha_composite(im,((size[0]-im.width)//2,(size[1]-im.height)//2))
    return canvas
def line(paths,dest,concept=None,early=False):
    board=Image.new('RGB',(max(360,len(paths)*110+30),215),'#253a47')
    for i,path in enumerate(paths):
        g=GLB(path);p=g.pose(promoted=False,tier=1);im=tile(p,8,13,(108,155),False)
        board.paste(im,(14+i*110,32),im);label(ImageDraw.Draw(board),(12+i*110,181),path.stem.replace('unit_','').replace('hero_','hero '),11)
    label(ImageDraw.Draw(board),(12,10),'C2b  /  frontal costume and proportion study',17)
    if concept:
        ref=Image.open(concept).convert('RGB');ref=ImageOps.contain(ref,(board.width,min(550,board.width//2)),Image.Resampling.LANCZOS)
        pair=Image.new('RGB',(board.width,ref.height+board.height),'#d0ccc6');pair.paste(ref,((pair.width-ref.width)//2,0));pair.paste(board,(0,ref.height));pair.save(dest)
    else:board.save(dest)
def early(paths,folder):
    folder.mkdir(parents=True,exist_ok=True)
    board=Image.new('RGB',(668,390),'#233540');pen=ImageDraw.Draw(board);label(pen,(20,14),'C2b  /  Hero and shield infantry',24)
    for i,p in enumerate(paths):
        g=GLB(p);mesh=g.pose(promoted=False,tier=1);iv=paint(mesh,12,12,size=290)
        board.paste(iv,(i*323+19,40),iv);label(pen,(i*323+44,338),p.stem.replace('_','  '),19)
        stamp=tile(mesh,12,51,(93,110));board.paste(stamp,(252+i*313,245),stamp)
    board.save(folder/'early-hero-shield.png')

def socket_world(g,node_name,clip,t):
    from c2b_proof import matrix
    ch,dur=g.clips[clip];at=t*dur
    lineage=[];i=next(i for i,n in enumerate(g.nodes) if n.get('name')==node_name)
    while True:
        lineage.append(i)
        if i not in g.parents:break
        i=g.parents[i]
    world=np.eye(4)
    for i in reversed(lineage):
        node=dict(g.nodes[i])
        for k,(ts,values,mode) in ch.get(i,{}).items():
            ix=max(0,min(len(ts)-1,np.searchsorted(ts,at,side='right')-1));jx=min(ix+1,len(ts)-1)
            u=0 if ix==jx or mode=='STEP' else (at-ts[ix])/(ts[jx]-ts[ix]);a,b=values[ix],values[jx]
            if k=='rotation':
                if a@b<0:b=-b
                dp=np.clip(a@b,-1,1);rad=np.arccos(dp)
                v=(1-u)*a+u*b if rad<.0005 else (np.sin((1-u)*rad)*a+np.sin(u*rad)*b)/np.sin(rad)
                node[k]=v/(np.linalg.norm(v)+1e-14)
            else:node[k]=a*(1-u)+b*u
        world=world@matrix(node)
    return world
def illustrated_pose(g,path,cn,t,promoted=False,carry='carry_wood'):
    tools={'Chop':'tool_axe','Mine':'tool_pick','Farm':'tool_hoe','Carry':carry,'Build':None}
    if not path.stem.startswith('unit_villager') or cn not in tools:return g.pose(cn,t,promoted=promoted,tier=1)
    kept=g.parts
    try:
        g.parts=[part for part in kept if 'HeldDefault' not in part[1]];body=g.pose(cn,t,promoted=promoted,tier=1)
    finally:g.parts=kept
    if cn=='Build':
        # Hammering loop remains legible while the host game supplies its standard construction hammer.
        return body
    add=tools[cn]
    if not hasattr(g,'_tools'):g._tools={}
    if add not in g._tools:
        g._tools[add]=GLB(path.parents[1]/'props'/(add+'.glb')).pose()
    tool=g._tools[add];m=socket_world(g,'Socket_Weapon_R',cn,t)
    if cn=='Carry':
        left=socket_world(g,'Socket_Offhand_L',cn,t)
        offset=(m[:3,3]+left[:3,3])*.5
        m=np.eye(4);m[:3,3]=offset+[0,-.065,.055]
    v=tool[0]@m[:3,:3].T+m[:3,3]
    return tuple(np.concatenate([a,b]) for a,b in zip(body,(v,tool[1],tool[2])))

def render(path,folder):
    g=GLB(path);aid=path.stem
    art=path.parents[2];prev=art/'_previews';prev.mkdir(parents=True,exist_ok=True)
    folder.mkdir(parents=True,exist_ok=True);ad=folder/'anim';ad.mkdir(exist_ok=True)
    base=g.pose(promoted=False,tier=1)
    game=tile(base,0,51,(174,157),True);bg=Image.new('RGB',game.size,'#a8b6ad');bg.paste(game,(0,0),game);bg.save(prev/(aid+'_game.png'))
    turn=Image.new('RGB',(832,211),'#334752')
    for i,a in enumerate([16,96,179,275]):
        im=paint(base,a,16,size=200);turn.paste(im,(i*208,4),im)
    turn.save(prev/(aid+'_turn.png'))
    for cn in g.clips:
        st=Image.new('RGB',(8*123+84,138),'#293c47');pen=ImageDraw.Draw(st)
        for i,t in enumerate(np.linspace(0,1,8)):
            pose=illustrated_pose(g,path,cn,float(t))
            im=tile(pose,11,51,(120,102));st.paste(im,(i*123,18),im)
        scale=tile(scale_mesh(0),11,51,(78,103));st.paste(scale,(8*123,19),scale)
        label(pen,(8,2),aid+' / '+cn,12)
        label(pen,(8*123+5,116),'1.9 m',11)
        st.save(ad/(aid+'_'+cn+'.png'))
    panel=Image.new('RGB',(4*145+84,152),'#293c47');pen=ImageDraw.Draw(panel)
    for i,(cn,t) in enumerate([('Idle',0),('Walk',.27),('Attack',.5),('Death',1)]):
        im=tile(g.pose(cn,t,promoted=False,tier=1),11,51,(143,113));panel.paste(im,(i*145,19),im)
        label(pen,(i*145+10,132),cn,12)
    sc=tile(scale_mesh(0),11,51,(80,113));panel.paste(sc,(4*145,19),sc);label(pen,(4*145+9,132),'1.9 m',12)
    label(pen,(10,4),aid,13);panel.save(folder/(aid+'_actions.png'))
def silhouettes(paths,dest):
    board=Image.new('RGB',((len(paths)+1)*104,146),'#d5d6cb');pen=ImageDraw.Draw(board)
    for i,path in enumerate(paths+[None]):
        mesh=GLB(path).pose(promoted=False,tier=1) if path else scale_mesh(0)
        im=tile(mesh,6,51,(100,105));mask=im.getchannel('A');board.paste('#20303b',(i*104,20,i*104+100,125),mask)
        label(pen,(i*104+3,127),path.stem if path else '1.9 m',10,'#23343c')
    label(pen,(7,3),'Silhouettes at game camera / 52 px per metre',13,'#23343c');board.save(dest)
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('mode',choices=['early','render','compare','silhouette']);ap.add_argument('folder',type=Path)
    ap.add_argument('inputs',type=Path,nargs='+');ap.add_argument('--concept',type=Path);a=ap.parse_args()
    if a.mode=='early':early(a.inputs,a.folder)
    elif a.mode=='render':
        for p in a.inputs:render(p,a.folder)
    elif a.mode=='compare':line(a.inputs,a.folder,a.concept)
    else:silhouettes(a.inputs,a.folder)
