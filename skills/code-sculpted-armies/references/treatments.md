# Treatments: the moves of the climb

In the kit: layers and lacing in `04xr-japan.js`, livery by rank in `04tv-livery.js`, roof forms in `04tk-*.js` and `04tr-*.js`.

Each one comes from a real before and after that the owner approved: `approved/soldiers-before-and-after.webp` and `approved/towns-before-and-after.webp`. Look at both. In the soldiers' sheet A was already liked and C is the bar; in the towns' sheet the right column is the bar. Use one at a time: name the weakest thing in the picture, pick the treatment, change it, take the same picture again, keep it only if it is better at play distance **and** close up.

## People

| What looks weak | Treatment | Check |
|---|---|---|
| Soldiers of one culture look like men in one coloured suit | **Break the suit into layers.** Rows of lamellar or lames, a different apron below, wide shoulder guards, a contrasting sash, darker shins. The dye sits in the lacing and cloth, not on everything | Owner colour 25 to 33 percent of the man, at least four materials visible |
| Ranks and roles look alike | **Change the head and the outline first.** Horned crest, crescent crest, plain bowl, broad hat. Then what stands above the head: back flag, standard | `kit/tools/troops/blind.mjs`: a fresh critic names the class |
| The body looks thin or soft beside its armour | **Sturdier silhouette.** Broad square shoulder guards, flared skirt plates, wide stance, firm boots. Keep the head size | About 6.5 to 7 heads tall; shoulders clearly wider than hips |
| Armour is one dark lump | **Rhythm of light and dark.** Pale edge on each row, brass at the rim, a dark breastplate with one light emblem | `bench/check.mjs`: near-black pixels stay under about 1 percent |
| A left arm lies across the chest | **Move the shaft, not the elbow.** Bring it in front of the body, or give the free hand a place (belt, strap, sheath) | Look at `bench/shoot.mjs --only ready`: each arm on its own side, fists 30 cm or more apart |
| A blade strikes with its flat | **Work the edge out, never set it by hand.** Turn it into the way the iron takes through the air (`knKeen`, `04yx-fight.js`) | `kit/tools/look/edge.mjs`: at most 12 degrees off at the hit |
| Polearms look like carried sticks | **Rear hand near the butt,** front hand 58 to 70 cm before it, the man side-on, right elbow raised. At rest too, not only in the fight | The same tool, GRIP |
| Weapons cut through neighbours, horses, robes | **Let the weapon give way, do not repair pose after pose.** After the pose and before the arms are solved, turn it by the least angle that is free; the arms follow. Ease every push | `kit/src/04zy-berth.js`; `pierce.mjs --against`, `crowd.mjs` |
| A thrust looks like holding a rail | **Work on the body, not on the way of the point.** Long rear leg, deep front knee, breast turned in, rear elbow by the ribs, front arm long | `edge.mjs`, STANCE, and a blind critic: every number held while the pose was weak |
| Folded arms with a long shaft | **Make room with the feet.** One foot goes back in the wind-up, the arms keep their length | `duels.mjs` at 110 to 185 cm |
| Shots come out of the belly | **Draw the shot from the end of the weapon,** leave the rules as they are (`05n-shots.js`) | The same tool, MUZZLES: at most 6 cm |
| A big object clips wherever it hangs | Change the object or its place, not the angle: a smaller shield on the upper arm beat every way to hang a big one on a rider's back | `pierce.mjs` alive and in falls, both |
| A pole at rest covers the face or vanishes behind the head | **Two holds, blended by the side he shows** (`M.pole` and `M.pole.back`, `knWay`). With a fixed camera no single hold won from every side | Blind pairs from five sides, also halfway between the holds, then `arms.mjs`: no arm across the chest |
| The owner sees a fault that no tool finds | **Make it a number with a limit** before you repair it, then keep the check. Then look for the same fault in every state (rest, guard, march, blows, falls), every kind that shares the pose and every side | It fails on the old state and passes on the new one. A tool that prints a number without a limit finds nothing: the bad grip at rest was printed and passed |
| A gauge calls your change worse | **Run it on the old state first,** with the same version of the tool. When two gauges disagree (`clip.mjs` measures the bare limb, `pierce.mjs` the drawn armour), a picture decides | The fault is older, or it is yours and named in the report |
| A pose repaired for one trade spoils another | **Look who copies the set.** New fields come along with a copied table (`use()` in `04yzz-stance.js` clears `back` for that reason) | Every kind that shares it, each hold by itself and halfway between |
| A bow or crossbow is held as if he were always shooting | **A rest pose of its own.** Bow low and flat beside the leg, crossbow nose down | `--only men`: bow flat, crossbow nose down |
| A company is a crowd of dots | **One tall standard per company,** cloth with a torn or cut edge that moves, one simple emblem in two tones | Seen at once at play distance; never on every man |

## Buildings

| What looks weak | Treatment | Check |
|---|---|---|
| From high up nobody can tell whose town it is | **Dye the roof itself, by rank.** Great houses (hall, temple, keep turrets): the whole roof in the owner's colour. Military and trade: ridge, eaves and hips. Homes and sheds: natural roof, a touch at the ridge at most | Shrink the picture to a quarter: the owner is clear and the great house stands out; `kit/tools/town/dyeshare.mjs` counts it |
| The dyed roof looks like plastic | **Colour the stuff, not the picture.** Glazed tile, painted slate, limewash. Tone changes from tile to tile, dark gaps and shaded eaves stay | Rows of tiles still visible at 12 m span |
| All buildings shout equally | **Leave the poor ones alone.** Straw, bare tile and planks are the rest for the eye | At most a third of the roofs fully dyed |
| Cultures differ only in colour | **Change the roof form.** Curved tiers with lifted corners, steep cones and slate, low pan tiles round a court, domes and colonnades | Tell the culture from a black outline |
| A building is one box | **Main mass, second mass, small mass.** Turret, porch, wing, chimney; the entrance reads from the camera | Three sizes in the outline |
| It stands on a lawn like a toy | **Give it a yard.** Paving, stores, logs, a cart, planting, worn earth, a long shadow | Something at the foot of every visible wall |

## Do not lose on the way

Polish can take things away. Before each round write down what the owner praised, and compare against that picture too, not only against the last one. A round that adds detail but weakens the outline, the owner's colour or a liked pose is a step down.

## Found while testing this skill

- **A flat blade or badge of metal turns nearly black from the front**, because it mirrors the ground. Give large flat faces a dull material: see the iron maul in `04wz-gear.js`.
- **An axe seen edge-on reads as a spear.** Turn the blade about 45 degrees to the shaft, so its outline shows from the front.
- **A coat in two colours** (two `knCoat` calls with `arc`) parts one class from its neighbours at any distance. Watch the share of army colour from every side.
- **A new suit needs its own `knGloves.NAME` entry**, as in `04xr-france.js`.
- **Plants on a house are dear.** A vine over a pergola took a house from 6817 to 9324 near triangles. Fewer, larger leaves; never in front of the door.

`example/` shows that trial: a halberdier redesigned by an agent that knew only this skill, old on the left, new on the right. It is an example of the work, **not** approved by the owner and not part of the bar.

A critic who did not know which side was new chose the new halberdier in both pairs, at rest and ready. The marks were strict: 3 of 5 for the new, 2 of 5 for the old. Named as still weak: pikes thin as a hair, stiff poses all alike, metal that looks like plastic, axe blades that melt into the helmet when they stand in front of it. So there is room above the bar.
