# How soldiers move and fight

`WARDROBE.md` says how to dress a man and how he stands, `ART.md` what the holds must look like. This page says how movement, blows, falls and joints are built, and how to test them. Read it before you change a pose or add a movement.

## 1. How men move

`04yg-gait.js` works out two tables once, at the start: the walk (up to 1.8 tiles a second) and the jog that grows into a run (up to 3.4). They come from the leg itself: how far the knee bends, how the sole rolls, how high the pelvis then has to be. A foot that is down stays where it is in the world.

- **Walk or jog.** A man walks up to about 1.5 tiles a second (`knWalkTo`, `knJogFrom`). Armoured men, long poles and villagers walk on for 0.20 to 0.25 longer (`gaPlod`).
- **Give a new field of a man its place beside the old ones,** in `knRig` (`04z-troops.js`) or `knKnow` (`04yz-act.js`), set for all men in the same order, also when only a battle fills it. Fields added later, in another order for each man, make every pose dearer. `pace.mjs poses=1` shows it, `speed.mjs` does not. Vectors made for each pose are `Float32Array`, not plain arrays.
- **What is his own** lies in `d.tread`, an array of 64 (`gaHeft` to `gaStop`, `04yg-gait.js`): weight, swing of the arms, sway, springs. It is nearly full: `gaStop` takes the last two places. A new trait needs a longer array.
- **Long shoes** (`gaToe`, `knLongShoes`) and **cloth below the knee** (`gaCloth`, `knLongCloth`) change how a foot is lifted. Both are patterns on "realm kind" at the top of `04yz-act.js`. A new suit with a hem below the knee must match `knLongCloth`, or his shins come out of the back of it when he runs. Every man of Dune and Fjord matches already.
- **Do not press a shoe to the ground through the ankle.** Tried: the toe drags or the knee jerks. The shoe would have to bend at the ball.
- **Setting off** (`knSetOff`), **stopping** (`knBrake`, `gaStop`) and the swing of the arms (`knBurden`) are spread by each man's own numbers. Keep that when you change them, or a company moves in step.
- **In a crowd** many walkers get no new pose in a picture (`d.beat`). Such a man is held where he was last drawn (`d.drawnX`, `d.drawnZ`, `d.owed`), or his planted foot would run along with him.
- **Robes** (`d.robe`) lift the heel less and hang from the shin; without that the shoe comes out of the back of a running monk.
- **For blows, shots and falls:** `knSpring` for what comes late (a head, a shield), `knHips` + `knHipOver` + `knLower` to hang the pelvis so that no leg is too short, `knSwingArm`, `knHeel`, `knReach`.

## 2. How men fight

`04yx-fight.js` holds the fight as data; `04yz-act.js` plays it. The numbers are those of `WARDROBE.md`, section 4b: cm of a man of 178, `g` and `d` the weapon, `o` and `n` the shield, `h hr s hd` hips, turn of the pelvis, spine and head.

- **Guards and blows.** `knFights.sword, wall, katana, dual, great, spear, pike, halberd, glaive, staff, tool, throw, dart` each have `guards` and `blows`. A blow is a list of keys from one guard to the next, `[time, pose, { knee, low }]`. The hit is at 0.45 (`zi`) and stays there, it belongs to the simulation. `knee` says how far each knee is bent, and `knWeight` finds from it where his weight is. `step` sets the feet with `step, pass, out, beside, gather` or `plant`: give each blow its own, or forty men lift the same heel. Blows with the butt and blows of the clash are added to the same lists when the page loads, so count `attackN` with a tool, not by eye.
- **Who fights with which set** is decided by `knFights.of`, by the weapon the man was given. One kind can fall into two sets: of 40 Fjord axemen 30 carry axe and shield (`sword`), 10 a great axe (`great`), and half of the spearmen of every realm but Japan have a shield (`wall`, else `spear`). A test with one man sees one set. `only` and `not` in a blow are patterns on the weapon.
- **`knForge` turns a blow into a table.** `leads` holds a pair for each blow, in the same order: how far hips and chest run ahead of the hand. `wait` is the stand behind the first rank, `brace` how he receives a charge.
- **The breast points at the fists.** In a blow with two hands the breast turns only as far as the fists have come. Further, and the left arm is pulled across it.
- **Nobody on guard stands still** (`knRestless`). **A threatened man answers** (`knFeels`, `d.threat`), and a hit drives him back a step (`knReel`, `gaReel`).
- **Riders** strike with the back (`stir`, `hew` in `04yh-ride.js`). Keep the turn small after the hit, or the blade goes into the neck of the horse.
- **Room** (04zz-room.js, in the picture only): `knKeeps` is how far two who fight stand apart, `knLies` and `knStepOff` keep the feet of the living off the dead.
- **Shots** are tables too (`knShots`). **Hits** (`knJolt`, `knShaken`) are springs of chest, pelvis and head.
- **Falls** (`knFallSets`): knees, back, spin, dive, sack, fold, and saddle for riders. `knFallKind` chooses by the direction and force of the last blow and by his speed. A foot of six numbers is told by its hip and knee, one of five stands in the world.

### A new blow, step by step

Tried on this kit: an overhead chop for men with a great axe.

1. **Find his set and a man who has it.** Fjord axeman, man 2, is in `great` (man 7 has axe and shield).
2. **Copy the nearest blow,** here the third of `knFights.great.blows`, and add it at the end of the list. It has seven keys. Leave out the one at 0.52: with other feet it breaks the order of the blow in `anatomy.mjs`. `heavy` is the hold of this set, `wound`, `drives`, `lands` and `calm` are ready-made trunks. Keys at about -0.16 (lift), 0.08 (highest), 0.27 (on the way), 0.45 (hit), 0.68 (follow-through) and 0.87 (home).
3. **Give it feet and limits:** `step: pass(40)` lets the right foot go through, `only: /axe/` keeps it from great swords and mauls. Change `knee` with the feet: at the hit [42, 30] here, [50, 28] when they stay. The other knees: [20, 28], [20, 28], [30, 34], hit, [46, 34], [30, 26].
4. **Add its pair to `leads`,** here `[0.13, 0.045]`. Do not turn the blade by hand, `knKeen` does it.
5. **Look, then measure.** It is `attack4` now; the blows of the clash that had that number move up by one. `sketch.mjs` and `anatomy.mjs` take `src=DIR`, the others `--src DIR`:

```
node tools/look/sketch.mjs chop "fjord:axeman:attack4:*" seed=2 n=8 turns=60/0 zoom=0.4    zoom, or the raised axe is cut off
node tools/look/edge.mjs fjord axeman --all 1            edge, grip, landing
MAN=2 node tools/look/arms.mjs fjord axeman              no arm across the chest
node tools/look/anatomy.mjs fjord:axeman blows by=1 seed=2
MAN=2 node tools/look/clip.mjs fjord axeman              read the findings of attack4 yourself: --against passes over movements the old kit does not have
```

Too long a lead of the hips breaks the order of the blow in `anatomy.mjs`.

## 3. How joints bend

The outline of a standing man is approved. These pieces only work when he moves:

- **Elbow and knee show their bone.** Bending moves the outer side of the joint up to 1.2 cm (elbow) or 0.9 cm (knee) outwards. It is written twice and must stay equal: `knSkin` in 03z-clarity.js (shader) and `knClear` in 04z-troops.js (the gauges). After a change raise the two `crownvale-men` cache keys.
- **Layers on one limb** (hose, boot, puttee, sleeve, bracer) are sorted by `knTuck`: what `knLimb` draws later lies on top, unless it is clearly below, and the lower one is pressed under it. So draw in the order in which he dresses. Only corners move, no triangle is added. It works from the elbow side of t = 0.3 on arms and on the whole leg, not inside `p.at`.
- **A dome over a joint** (`knDome`, in `knArmour` and `knGreaves`) draws in the cloth under it, but no plate. Draw sleeves and hose first.
- **What lies on the shoulder** takes the share of the sleeve under it: `knPlateBone(k, share, stiff)` for plate, `knCowlBone` for capes, mantles and pelts. Do not hang a shoulder piece on the arm with one fixed share: a lifted arm comes through it.
- **`hip: 0.07`** in `knLimb` sets closer rings where wide breeches bend over the seat.

```
node tools/look/body.mjs girths rome:guard                                                 girths against a strong man of 175
node tools/look/body.mjs bend NAME vale:guard rome:archer joint=elbow angles=0/45/90/130 against=DIR   one joint bent step by step, old above new, 2 seconds
node tools/look/body.mjs pose NAME vale:guard:attack1:1 joint=shoulderR turns=20/200       a joint in a real movement, close
node tools/look/body.mjs patches top=30 [far=1] [src=DIR]                                  where a lower layer comes through an upper one, in square cm, worst first; takes minutes
```

## 4. How to test movement

Work from the cheap to the dear. Only `crowd`, `reel`, `film` and `pace` need a browser. **Run the check on the kit as it was, too:** some limits are broken there already, and "good" then means "no more than before".

| Question | Tool | Good |
|---|---|---|
| Does it look right? | `sketch.mjs NAME "vale:swordsman:attack1:*" n=16 turns=90/20`, one row for each side | your own eyes, in order, from the side and from the front |
| Joints, speeds, steps, slides, order of a blow | `anatomy.mjs all all by=1 part=0/6` to `5/6`, three minutes each | no more than the 19 of the kit as it was. It does not see riders and falls |
| Arms, fists, bows, javelins as `OWNER.md` wants them | `arms.mjs` | `No limit broken` |
| Cloth and iron through the body | `clip.mjs REALMS KINDS ACTS --against FILE` | not worse than the start |
| Weapon, shield and bow through the drawn cloth and armour | `pierce.mjs REALMS KINDS ACTS --against FILE` (half the realms at a time, 90 s) | not worse than the start |
| Weapons through other men in a battle of 600 | `crowd.mjs secs=8 against=FILE` (Chrome) | not worse than the start |
| Real weight and timing | `reel.mjs TAG REALM:KIND:ACT ... against=DIR slow=4` | a film, real speed and a quarter. `again=1` plays blows, hits and falls again and again, `crf=25` makes a smaller file. Give all walkers the same TURN, or their paths cross and one covers the other |
| A crowd | `film.mjs TAG vale fjord span=13 mp4=1` | no two neighbours in step, nobody on the dead |
| Price | `pace.mjs A=src B=OLDSRC poses=1`; then `prof=1` names the functions, too roughly to compare their price | pose code not more than 5 % dearer |
| Price without a browser | `speed.mjs OLDSRC src`, a quarter of a minute for each folder and round | a first hint only: nobody in it has a foe |
| Men come back into the picture, a foe comes close | `gaps.mjs src against=OLDSRC` | not worse than the start |
| The simulation is untouched | `node tools/check.mjs src 60` | the hash stays |

- **Always try more than one man.** Most tools take man 7 of each kind. `MAN=2` before `arms.mjs` and `clip.mjs`, `seed=2` after `anatomy.mjs` and `sketch.mjs` take another one, with other gear and another rhythm. `edge.mjs` takes three by itself. `arms.mjs` is clean for man 7 and finds a few old faults with 2 and 4.
- **A man who is thrown back** (`hit`) is the hardest test for clipping: the trunk gives way, what he holds stays where it was. `knShaken` in 04yx-fight.js moves pike, shield, bow and shaft away from him in the same measure (`q`). Whoever makes the stagger stronger must run `clip.mjs - - hit --against FILE`.
- **Acts** of play.mjs: `walk jog run carry start stop turn`, `stand1.. shift1`, `ready1.. brace guard parry alarm calm`, `attack1.. bout1.. fight shoot`, `hit hit2 hit3`, `work heal`, `fall1..fall6`; for riders `trot gallop charge turn halt rear rideshoot`.
- **Measure speed at play height and close up,** `span=21.4` and `span=13`.
- **What the numbers do not see:** whether a pose is what a man would do. A limit that holds is not a good movement.

## 5. Two known faults in this kit

`node tools/look/gaps.mjs src` shows both and ends with an error. `kit/src` is frozen, so they are named here and not repaired.

- **A pose can crash the frame.** A man is in the middle of a blow, nobody draws him for a while, and when he is seen again he strikes a house. `d.meets` still says that he touches a man, `d.his` is null: "Cannot read properties of null (reading 'fall')", 66 of 270 staged men. In your copy of `04yz-act.js` turn `if (fresh || first || b < 0.02) d.meets = 0` into `if (fresh || first || b < 0.02 || d.his === null) d.meets = 0`. Tried: 0 of 270.
- **The pike jumps in the hands** when a foe walks up to its bearer between two blows: up to 101 cm from one pose to the next. No repair has been tried in this kit. A limit on how fast `F[43]`, the slide along the shaft, may change is the place to begin.
