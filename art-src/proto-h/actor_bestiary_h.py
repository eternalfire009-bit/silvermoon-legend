"""Per-creature build dispatcher for the Silvermoon bestiary."""
from actor_beasts_h import scorpion,wolf
from actor_giants_h import giant
from actor_raiders_h import raider
from character_mesh_h import export
from rig_humanoid_h import SOCKETS

def build(role):
    if role=='mob_wolf':data=wolf()
    elif role=='mob_scorpion':data=scorpion()
    elif role in ('mob_skeleton','mob_mercenary'):data=raider(role)
    else:data=giant(role)
    m,bones,clips,tint=data
    sockets=SOCKETS if (role.startswith('boss') or role in ('mob_skeleton','mob_mercenary')) else {}
    export(role,'bosses' if role.startswith('boss') else 'mobs',14000 if role.startswith('boss') else 4500,
           m,bones,clips,tint,sockets)
