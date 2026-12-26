# How soldiers move and fight

`WARDROBE.md` says how to dress a man and how he stands, `ART.md` what the holds must look like. This page says how movement, blows, falls and joints are built, and how to test them. Read it before you change a pose or add a movement. The way of working around it is in the skill's `references/process.md`.

## 1. How men move

`04yg-gait.js` works out two tables once, at the start: the walk (up to 1.8 tiles a second) and the jog that grows into a run (up to 3.4). They come from the leg itself: how far the knee bends, how the sole rolls, how high the pelvis then has to be. A foot that is down stays where it is in the world.

- **Walk or jog.** A man walks up to about 1.5 tiles a second (`knWalkTo`, `knJogFrom`). Armoured men, long poles and villagers walk on for 0.20 to 0.25 longer (`gaPlod`), with a longer stride and softer knees. That makes a company look heavy.
- **Every field of a man (`d`) stands in the list in `knRig`** (04z-troops.js), also those that only a battle fills. Fields added later, in another order for every man, gave 39 kinds of men; the engine then has to look up each field anew, and a pose cost 23 % more in a battle while `speed.mjs` showed nothing. `node tools/look/pace.mjs A=src B=... poses=1` measures it.
- **What is his own** lies in `d.tread`, 64 numbers with names (`gaHeft` to `gaStop`): weight, swing of the arms, sway, springs. A new trait is one more number there, set in `knKnow` (04yz-act.js).
- **Long shoes** (`gaToe`, list `knLongShoes`) and **cloth below the knee** (`gaCloth`, list `knLongCloth`) change how a foot is lifted. A new suit with a hem below the knee belongs in that list, or his shins come out of the back of it when he runs. The heel also kicks such a coat up behind him (knSolve).
- **Do not press a shoe to the ground through the ankle.** Desert and jade shoes float up to 1.4 (walking) and 2 (carrying) when the man rolls over the ball of his foot, because their toes turn up; long plates sink up to 2.5. Lowering or raising the ankle by that much was tried and taken out: in the air it drags the toe over the ground, and if it ends before the foot leaves, the knee jerks (1084 against 480 allowed in `anatomy.mjs`). The shoe would have to bend at the ball.
- **Arms swing against the legs** (`knBurden`): the hand with the weapon 10 to 20 degrees at a walk and 37 at a jog, the shield 8 to 13 and a little late, the breast 8 to 13 to each side. A free arm swings most.
- **Setting off** (`knSetOff`, the first step in `knTread`): which foot goes first is his own choice, the company spreads over the stride by `d.sway`, and he leans into it by up to 13 degrees while the pelvis lags. Before, 70 of 100 men were on the same foot half a second after an order; now 21, and 20 is chance.
- **Stopping** (`knBrake`, `gaStop`): the foot that comes next is set down up to 18 cm ahead of him, the pelvis sinks 7 cm and the back comes upright again. Below 8 cm there is no such step.
- **In a crowd** half of the walkers get no new pose in a picture (`d.beat`). Such a man is held where he was last drawn (`d.drawnX`, `d.drawnZ`, `d.owed` in `to`, 04-models.js), or his planted foot would run along with him: mean 4.1 cm a picture before, 0.4 now.
- **Robes** (`d.robe`) lift the heel less and hang from the shin; without that the shoe comes out of the back of a running monk.
- **For blows, shots and falls:** `knSpring` for what comes late (a head, a shield), `knHips` + `knHipOver` + `knLower` to hang the pelvis so that no leg is too short, `knSwingArm`, `knHeel`, `knReach`.

```
node tools/look/anatomy.mjs [REALM:KIND,...|all] [ACTS|moves|blows|all] [part=0/6] [curve=1] [by=1]   joints, steps, slides and jumps against real people. walk@1.5 sets a speed. All soldiers take minutes: share them among processes with part=0/6 to 5/6. Error when a limit is broken
node tools/look/reel.mjs TAG REALM:KIND:ACT[:DEGREES] ... against=DIR slow=4              a film and a sheet, old above new
node tools/look/film.mjs TAG vale france act=march mp4=1                                  a company on the march, from the camera of the game
node tools/look/speed.mjs OLDSRC src rounds=5                                             script time of the pose code
node tools/look/gaps.mjs [SRC]                                                           men who come back into the picture in the middle of a blow: no pose throws. Run it after any change that remembers something from picture to picture (`d.meets`, `d.his`). Also: a foe walks up to a pikeman, and his fist may not leap more than 75 cm along the shaft
```

## 2. How men fight

`04yx-fight.js` holds the fight as data; `04yz-act.js` plays it. The numbers are those of `WARDROBE.md`, section 4b: cm of a man of 178, `g` and `d` the weapon, `o` and `n` the shield, `h hr s hd` hips, turn of the pelvis, spine and head.

- **Guards and blows.** `knFights.sword, wall, katana, dual, great, spear, pike, halberd, glaive, staff, tool, throw, dart` each have two to four `guards` and two to five `blows`. `wall` is spear and shield, `spear` the spear in both hands: half of the spearmen of every realm but Japan have the shield, so a test with one man sees only half of them (see section 4). A blow is a list of keys from one guard to the next, `[time, pose, {knee, low}]`; the hit is at 0.45 (`zi`) and stays there, it belongs to the simulation. `knee` says how far each knee is bent, and `knWeight` finds from it where his weight is. `step` sets the feet, `knTread` carries them there. Every blow has feet of its own (`step, pass, out, beside, gather, plant`), or forty men lift the same heel.
- **`knForge` turns a blow into a table** the first time it is struck. `leads` says for each blow how far hips and chest run ahead of the hand. The last key before the guard is moved so that the weapon comes home evenly. `not` keeps a guard or blow away from a weapon it does not suit. `wait` is the stand behind the first rank, `brace` how he receives a charge.
- **The breast points at the fists.** In a blow with two hands the hips turn on 11 to 20 degrees, the breast only as far as the fists have come. Turning the breast further, as fencers' books say, pulls the left arm 30 cm across it: tried and measured.
- **Nobody on guard stands still** (`knRestless`): his weight goes from foot to foot every 1.2 to 2 seconds, every third time he takes half a step, and between he feints, looks over the rim, looks aside or takes a new hold. With both hands on the weapon all of it is smaller. A standard is held still.
- **A threatened man answers** (`knFeels`, `d.threat`): the shield goes up to meet the blow, a man without one ducks or steps aside, and the hit drives him back a step (`knReel`, `gaReel`).
- **Riders** strike with the back; the horse sets its feet anew, dips its neck and surges with the blow (`stir`, `hew` in 04yh-ride.js). The wind-up turns the rider, the follow-through does not, or the blade goes into the neck of the horse.
- **Room** (04zz-room.js, in the picture only): `knKeeps` is how far two who fight stand apart, `knLies` and `knStepOff` keep the feet of the living off the dead.
- **Shots** are tables too (`knShots`): draw, loose, reach, nock; the crossbow with foot in the stirrup and a bent back; the hand gun with kick, ramrod and match.
- **Hits** (`knJolt`, `knShaken`) are springs: chest first, pelvis after it, the head last. The push lasts 0.05 s, from where the blow came.
- **Falls** (`knFallSets`): knees, back, spin, dive, sack, fold, and saddle for riders. `knFallKind` chooses by the direction and force of the last blow and by his speed. A foot of six numbers is told by its hip and knee, one of five stands in the world.
- **Every field a man gets in a fight is set once in `knKnow`, for all men in the same order.** The engine keeps four fast paths; a fifth shape of man made everybody a fifth slower. For the same reason vectors that go into `knGo` are always `Float32Array`.

How to work on it: change a key, look at it with `play.mjs` acts `attack1`, `bout2`, `fight` (three blows with the pauses of the game), `ready1`, `hit`, `fall1` to `fall6`, then

```
node tools/look/arms.mjs                              crossed arms, fists, elbows; also seen from the camera in front
node tools/look/anatomy.mjs all blows by=1            limits of the joints, and the order of a blow: hips, chest, hand, point
node tools/look/clip.mjs - - attack3                  cloth and iron through the body, one movement only
node tools/look/reel.mjs TAG vale:swordsman:fight:50 against=DIR      old above new
```

The order of a blow is measured from where hip joint, shoulder, wrist and point are fastest. None comes after the next one in any blow. But it is not a clean 30 to 60 ms everywhere: in 15 of the 26 blows the hips are 58 to 133 ms before the chest, in the other 11 the two are fastest together (0 to 8 ms), and hand and point often are too. Straight thrusts need 17 to 33 ms for all of it, because hips, shoulder and hand go the same way. A longer lead of the hips turns the breast away under the left arm, and `arms.mjs` breaks.

## 3. How joints bend

The outline of a standing man is approved. These pieces only work when he moves:

- **Elbow and knee show their bone.** Bending moves the outer side of the joint up to 1.2 cm (elbow) or 0.9 cm (knee) outwards. It is written twice and must stay equal: `knSkin` in 03z-clarity.js (shader) and `knClear` in 04z-troops.js (the gauges). After a change raise the two `crownvale-men` cache keys.
- **Layers on one limb** (hose, boot, puttee, sleeve, bracer) are sorted by `knTuck`: what `knLimb` draws later lies on top, unless it is clearly below, and the lower one is pressed under it. So draw in the order in which he dresses. Only corners move, no triangle is added. It works from the elbow side of t = 0.3 on arms and on the whole leg, not inside `p.at`.
- **A dome over a joint** (`knDome`, in `knArmour` and `knGreaves`) draws in the cloth under it, but no plate. Draw sleeves and hose first.
- **What lies on the shoulder** takes the share of the sleeve under it: `knPlateBone(k, share, stiff)` for plate, `knCowlBone` for capes, mantles and pelts. Do not hang a shoulder piece on the arm with one fixed share: a lifted arm comes through it.
- **`hip: 0.07`** in `knLimb` sets closer rings where wide breeches bend over the seat, in the close cut only.
- Spreading the turn of the hand over the forearm by weights was tried: the forearm then bows like a banana when the wrist bends.

```
node tools/look/body.mjs girths rome:guard                                                 girths against a strong man of 175
node tools/look/body.mjs bend NAME vale:guard rome:archer joint=elbow angles=0/45/90/130 against=DIR   one joint bent step by step, old above new, 2 seconds
node tools/look/body.mjs pose NAME vale:guard:attack1:1 joint=shoulderR turns=20/200       a joint in a real movement, close
node tools/look/body.mjs patches top=30 [far=1] [src=DIR]                                  where a lower layer comes through an upper one, in square cm, worst first; takes minutes
```

## 4. How to test movement

Work from the cheap to the dear. The first four need no browser.

| Question | Tool | Good |
|---|---|---|
| Does it look right? | `sketch.mjs NAME "vale:swordsman:attack1:*" n=16 turns=90/20`, one row for each side | your own eyes, in order, from the side and from the front |
| Joints, speeds, steps, slides, order of a blow | `anatomy.mjs all all by=1` | nothing beyond the 19 small limits named in `ART.md`, "Still weak" |
| Arms, fists, bows, javelins as `OWNER.md` wants them | `arms.mjs` | `No limit broken` |
| Cloth and iron through the body | `clip.mjs REALMS KINDS ACTS --against FILE` | not worse than the start |
| Weapon, shield and bow through the drawn cloth and armour | `pierce.mjs REALMS KINDS ACTS --against FILE` (half the realms at a time, 90 s) | not worse than the start |
| Weapons through other men in a battle of 600 | `crowd.mjs secs=8 against=FILE` (Chrome) | not worse than the start |
| Real weight and timing | `reel.mjs TAG REALM:KIND:ACT ... against=DIR slow=4` | a film, real speed and a quarter. `again=1` plays blows, hits and falls again and again, `crf=25` makes a smaller file. Give all walkers the same TURN, or their paths cross and one covers the other |
| A crowd | `film.mjs TAG vale fjord span=13 mp4=1` | no two neighbours in step, nobody on the dead |
| Price | `speed.mjs OLDSRC src`, `pace.mjs A=src B=OLDSRC poses=1` | pose code not more than 5 % dearer |
| The simulation is untouched | `node tools/check.mjs src 60` | the hash stays |

- **Always try more than one man.** All tools take man 7 of each kind. `MAN=2 node tools/look/arms.mjs`, `MAN=2 node tools/look/clip.mjs ...` and `anatomy.mjs ... seed=2` take another one, with other gear, another first foot and another rhythm. Man 2 showed a spearman with a shield whom no test had seen, and knees that jumped at a stop.
- With man 7 `arms.mjs` finds no broken limit. With 2 and 4 it finds a few.
- **A man who is thrown back** (`hit`) is the hardest test for clipping: the trunk gives way, what he holds stays where it was. `knShaken` in 04yx-fight.js moves pike, shield, bow and shaft away from him in the same measure (`q`). Whoever makes the stagger stronger must run `clip.mjs - - hit --against FILE`.
- `speed.mjs` with 5 rounds is wrong by up to 7 % on a busy PC. Take `rounds=15`, and believe `pace.mjs poses=1` more than either.
- **Acts** of play.mjs: `walk jog run carry start stop turn`, `stand1.. shift1`, `ready1.. brace guard parry alarm calm`, `attack1.. bout1.. fight shoot`, `hit hit2 hit3`, `work heal`, `fall1..fall6`; for riders `trot gallop charge turn halt rear rideshoot`.
- **What the numbers do not see:** whether a pose is what a man would do. A limit that holds is not a good movement.

## 5. Two known faults in this kit

`node tools/look/gaps.mjs src` ends with an error on this kit. Both faults are repaired in the game it comes from, but not here, because `kit/src` is frozen.

- **A pose can throw.** A man is halfway through a blow, nobody draws him for a while, and when he is seen again his foe is gone or he strikes a house. Then `d.meets` is still 1 and `d.his` is null: 66 of 270 staged men throw "Cannot read properties of null (reading 'fall')". Before you use the kit in a game, change one line of your copy of `04yz-act.js`: `if (fresh || first || b < 0.02) d.meets = 0` becomes `if (fresh || first || b < 0.02 || d.his === null) d.meets = 0`. Tried: 0 of 270 throw.
- **Hands leap along a pike** when a foe walks up to its bearer: up to 101 cm from one picture to the next. Let the hands run along the shaft at a limited speed.
