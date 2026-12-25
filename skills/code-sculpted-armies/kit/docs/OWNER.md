# What the owner has decided

Read this before you build, judge or repair anything. A rule here beats a critic's taste, a lead's brief and history books. Only the owner changes this list.

## How soldiers stand and fight

| Rule | What it means |
| --- | --- |
| Bows lie flat until they shoot | Idle and marching: the bow is level, held by the grip in a hanging arm. Turn it so that the D of bow and string lies open to the sky, then the camera above sees a bow and not a stick. Upright only from nocking to loosing. Never list a flat idle bow as a fault |
| Crossbows point down | Nose to the ground when idle and marching, the cross of the bow still visible. Level only to aim |
| Javelins are held underhand | Arm down, hand at the middle of the shaft, shaft about level at the hip. Never upright beside the head: that is the spearman |
| Throwing has true anatomy | Before the throw: elbow at shoulder height, forearm at a right angle to the upper arm, hand by the ear, shaft level |
| Horse archers | At rest the bow lies flat across the thighs or the withers. It does not stick out to the left |
| No crossed arms on two-handed weapons | Both hands hold the shaft in front of the body, each arm on its own side, elbows bent and clear of the chest, hands well apart. This goes for pikes, halberds, great swords, axes, crossbows and guns, at rest, on the march, ready and in every blow |
| Movement and anatomy | A man moves like a real man of flesh and weight: legs that straighten, hips that push off, a trunk that turns and balances, arms in arcs, blows that start in the hips, falls that give way joint by joint. Walk, run, blows and falls in this kit follow it since version 2; `kit/docs/ART.md` lists what is still weak |
| The edge leads the cut | The sharp side goes first through the air, above all with the halberd. In a guard it looks at the enemy |
| Poles are held near the butt | Not near the middle: the rear hand close to the butt end, the front hand well before it |
| No empty hand beside a weapon | The other hand is on the weapon too, or it has a place: belt, buckle, strap, sheath, breast |
| Shots leave the weapon | From the muzzle, the groove, the bow or the hand. Never from the belly |
| The look is approved | Costumes, colours, materials, light, sizes of heads, shoulders and bodies stay as they are, unless the owner asks for a new design |
| The samurai | He wears two swords, katana and wakizashi, where they can be seen. His naginata reaches a little further than a spear. He braces and is strong against cavalry. An elite samurai has a thicker breastplate, larger shoulder guards (sode) and more gold |
| No big shield on a rider's back | It hangs in the horse. A rider who needs both hands wears a small round shield strapped to his left upper arm. A big one in the hand is held aside of the horse's neck |
| Champions without flags | No back flag, no pennon, and a champion is never chosen as standard bearer |
| Dense ranks | Close files and ranks, a thick formation |

## How soldiers look

- Nothing that breaks the immersion: no coloured discs on the ground.
- The barded knight is the measure. He is not to be redesigned. Rich shoulder armour stays.
- Never trade recognition for realism: no small heads, no thin bodies, nothing that looks low-poly or stylised.
- Realistic proportions, armour and materials, while big battles stay fast.

## How towns look

- One glance from the high camera must tell whose town it is. The great houses (hall, abbey, keep) wear the owner's colour on the roof itself, military and trade houses along eaves and ridge, homes on the ridge. The colour is in the stuff (coloured slate, glazed tile, limewash), never a sign painted on top. No realm's roof may wear another owner's colour. The work is in `src/04tv-livery.js`.
- Loading time and speed come first: a touch that does not fit the limits is dropped.

## How we work

- One browser at a time for all teams (`tools/gate.mjs` sees to it), one heavy process for each worker, nothing left open.
- Show the owner a finished sample beside the old state before making the full set.
