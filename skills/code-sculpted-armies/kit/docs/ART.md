# Art direction: a living medieval army

Coloured discs on the ground broke the immersion and were dropped. This page replaces every earlier look rule.

**First read `docs/OWNER.md`: the owner's decisions. They beat every rule on this page.** Bows lie flat and crossbows point down until they shoot, javelins are held underhand, champions carry no flags.

## The feeling
You look down on real companies of men. Steel catches the sky, cloaks and banners move, horses are heavy, mud and dust stick to them. The world explains itself; the interface stays out of it.

## Rules
1. **Nothing is painted on the world.** No discs, diamonds, arrows, squares, studs, coloured pads or sticker outlines. Under a soldier there is only his shadow, contact darkness, dust, trampled grass or mud.
2. **Selection** is the one exception, as quiet as in AoE2: a thin, soft, unfilled line round the feet, lying on the ground (bodies cover it), only while selected or pointed at, lighter in large groups. A faint warm light on the man himself may help. Behind a roof, a selected man shows as a calm silhouette, not a flat neon shape.
3. **Human proportions.** About 6.5 to 7 heads tall, natural shoulders, long legs, hands and weapons a touch large so they read. Slimmer men also overlap less in a fight. Horses have a real horse's mass, neck and legs, and a rider sits in the saddle.
4. **Real materials.** Plate, mail, brass, leather, wool, linen, wood, fur, lacquer, horsehair each react to light in their own way. Colours come from nature and dye pots: worn, slightly uneven, darker in folds and at the hem. No pure white, no neon, no plastic, no big flat areas. Fine detail melts into calm tone with distance; it never turns into noise.
5. **Army colour where a real army wears it:** surcoat or tunic, shield face, caparison, plume or crest, sash, lacing, pennon. About a quarter to a third of the man, in dyed-cloth tones that still clearly say blue, red, green. The rest is steel, leather and linen.
6. **You know the class by the man:** weapon and how he carries it, shield, headgear, armour weight, stance, mount, and how his company stands. A blind viewer must name the role of almost every soldier at play zoom.
7. **Realms are cultures, not colours.** Historical kit of the 13th to 16th century for each realm, with the heraldry of the first version (shown in the repository's JOURNEY.md). That version was an armour study: its armour is the heart of the project, so keep and honour its details (lamellar, sashimono, kuwagata, winged helms, checkered tabards, furs).
8. **No clones.** Height, build, skin, beard, cloth tone, helmet, wear and timing differ from man to man (from the unit id, never from `variant` rules or simulation state).
9. **Weight in motion.** Heel to toe walk, a gallop with gather and stretch, weapons with wind-up and follow-through, shields that rise, men who shift, look and breathe while they wait, bodies that fall properly.
10. **Companies, not dots.** Standard-bearers, captains, drummers or officers, pennons on lances, spears that sway like a forest: these show who a company is and where it goes. Purely visual, no rule changes.

## Hands, edges, muzzles
The owner saw that edges were not aligned, that poles were held too near the middle, that hands hung empty and that gunners shot from the belly. No tool had found any of it. Each remark became a number with a limit: `node tools/look/edge.mjs` measures all four for every soldier and ends with an error when a limit is broken. Do the same with the next remark.
- **The irons were right, the poses were wrong.** Every edge looks to +z of its bone. Nobody writes the turn of a blade by hand: `knKeen` (`04yx-fight.js`) takes the way of the iron through the air and turns the edge into it, `knStraight` keeps a thrust on one line, `knFaced` turns the edge of a guard to the enemy. A new blow needs only places and directions, and `keen` in its trade: how far from the grip the middle of the iron is.
- **Grip.** Rear hand near the butt (pike and two-handed spear 14 to 15 % of the length, halberd 20 to 24, glaive 17 to 19), front hand 58 to 70 cm before it. When a foe comes too close the shaft slides back through the front fist, then the man lunges less far; the arms give last. A thrust ends at the front of the man it is meant for (`knPoint`, `04zz-room.js`): the shaft is shortened for the whole blow, not at the last moment, or the point would stand still.
- **At rest as in the fight.** The first repair of the holds measured only guard, blows and march. At rest halberd, bill and glaive were still held round the middle, fists 35 cm apart, arms folded before the chest. Now the rear hand lies at 19 to 24 hundredths and the front hand 55 to 60 cm before it. `edge.mjs` fails above 30 or under 50 cm. Pike and spear stand with the butt on the ground and are held higher; that is meant.
- **A rider's slung shield is small and sits on his left upper arm.** A big one on the back stands in the horse whatever one does; `gvOnArm` straps it on. A shield or bow in the hand goes to his left until it is clear of the horse's neck (`gvNeck`).
- **Halberds, bills and glaives at rest: one hold for the front, one for the back** (`M.pole` and `M.pole.back` in 04yzz-stance.js, `knWay` in 04yz-act.js). In front the shaft slants over his left shoulder, neither forward nor back, a good hand's breadth before the breast: the face is free and the blade shows its broad side beside it. The same shaft runs behind the helmet for a viewer behind him. So whoever turns his back, or his left side, to the player leans the shaft forward, clear of the head, both hands in sight; when he turns, one hold passes into the other in about a second. No single hold did it: the blind judges said so of every try. Leaning back, it is long from the front and a hatchet from behind left; leaning forward, the other way round; upright on the right, the left forearm crosses the chest (`arms.mjs`). `sketch.mjs ... turns=0/330/145/215/270 js=knEye.still=1` draws the back hold (0 the front, 0.5 halfway). Look at a new pose from five sides, and check halfway too. The roll `rl` counts as well: edge-on, a halberd reads as a spear.
- **A weapon gives way** (`04zy-berth.js`). No table of poses can know who stands beside a man, so the weapon looks for itself, after the pose and before the arms are laid on it: hands, elbows and shoulders follow. `gvTurn` turns it aside or up from comrades, horses and other foes. `gvPick` takes the blow that has room. `gvOwn` keeps it out of his own skirts and legs, whose girth is read from the mesh. `gvSlips` lets a falling man's shield, bow and weapon slide off his limbs (about 5 cm thicker than the bare limb: trousers and greaves). `gvCuff` stands a sword up in the fist until its cross-guard is clear of the wrist; a hilt that leans back sinks into the cuff. `gvOnBack` hangs a shield on the cloak. The rules of the game never hear of it. Every push goes over bit by bit: without that the hands leapt 24 cm in one picture.
- **Fields of a man are born together** (`gvKnow`). Added one by one, in another order on every man, they made each pose a third dearer. Created in one place they cost nothing that can be measured.
- **What makes a thrust strong is the body, not the way of the point.** Two critics saw a man holding a rail while the point flew its full metre and every limit held. Wind-up: weight on the bent rear leg, side-on, the rear hand far behind the hip. Hit: the rear leg long, the front knee deep over its foot, the trunk along the line from the rear foot to the iron, hips and breast turned in to the enemy, the rear elbow by the ribs, the front arm long, the head low. `edge.mjs` reads it under STANCE, with a foe at a real distance: both upper arms at most 60 degrees out from the trunk, the trunk leaning at least 10.
- **A cut ends on something.** `knMeets` (`04yz-act.js`) looks at the man who is struck: the rim of his shield, or without a shield neck and shoulder. The shaft rises and slides through the fists until the iron lies on that place, and it stays there while the weight sinks after it (`knRests`). Nearer means steeper, and the body gives way, not the arms. Polearms, axes and maces do this; swords still go through.
- **A polearm makes room with the feet.** With a foe at 1.5 m and a shaft of more than 2 m, folded arms had to pay for it. Now one foot goes back during the wind-up (`knGives`, up to 60 cm), and arms and lunge keep their whole length (`knReaches`). The shield is beaten down with the iron, and the struck man gives in the knees.
- **Too near for the point.** `near` of a trade says which blow takes the place of a thrust: under 165 cm a pikeman strikes with the butt, under 246 cm he beats the pike down over the other's shoulder.
- **On the screen height and depth look the same,** because the camera looks down by 44 degrees. An iron 40 cm too high looks as if it lay on the rim. Look first, then measure. `node tools/look/duels.mjs view TAG realm:kind:foe:kind:blow:cm` shows one blow as four moments, an older version above.
- **No empty hand.** Both hands are on every shaft, at rest and on the march. A man with one short weapon has a place for the other hand (`knFreeHand`). A fist held up in the air beside the weapon counts as empty: the first version of the check let it pass. When the left hand has to go to the other side of the right one it lets go and passes outside (`knChangeHands`).
- **A shot begins where the weapon ends** (`05n-shots.js`). `mzAim` tells the shooter how high his mark lies before he is posed, `mzMuzzle` reads the end of the weapon from the bones, `mzWay` lays the drawn way down once, first along the weapon. The rules keep their own path and time. A new weapon that shoots needs one line in `mzMuzzle` and one in `mzHolds`.
- **Walk and run** (`04yg-gait.js`, explained in `docs/MOTION.md`) come from the joint curves of real people, with the feet locked to the ground. **Blows** (`04yx-fight.js`) are tables, driven from the hips. There are six ways to fall.
- **A plain array in a hot helper is dear.** One `knCross([0, 0, 0], ...)` made every pose 27 % slower. Vectors are `Float32Array`, always.

Still weak: a pikeman's blow with the butt at arm's length does not read as a blow; swords and some spearheads go into shields; men struck by swords, axes and spears hardly react; a resting blade can run into the neighbour; a monk's staff goes into his coat as he begins to fall, a round shield still cuts up to 8 cm into the leg at the start of one of the six falls, the shaft of one halberdier in three passes close to his helmet from behind, an arbalest's stock and a samurai's second blow touch a limb by 5 cm; coats are pulled long where both hands lie on a pathfinder's axe; the conquistador on horseback has his forearm across his body; arrows fly flatter than before, because on a steeper arc the string would pass through the archer's brow; `tools/look/anatomy.mjs` finds 19 broken limits, a knee that turns too fast at the start of a run and a foot that slides by up to 2.5 cm.

## The clash
`04yza-clash.js` draws the last steps before two lines meet; its poses stand with the blows in `04yx-fight.js`. **The rules of this kit do not call it.** They would have to give a man four times: `rushAt` he runs at them, `clashAt` his first blow has landed, `braceAt` he sets himself, `shockAt` such a blow struck him. Without them nothing changes. `node tools/look/clash.mjs stills TAG` gives the four times by hand and stages two companies; its `given` shows how.
- **How they come in:** some leap, some ram with the shoulder behind the shield, some come in low, some step through with the chop, and the points come on as a hedge. The run already holds the weapon drawn back, so nothing has to change when the blow begins.
- **The body before the blade.** Shield and shoulder strike when the rules strike, the blade falls after them. Who is struck steps back in one of three ways, so a rank never rocks in step.
- **Nobody slides.** On the run a man is shown up to half a tile behind his place in the rules (`cxBehind`). The last stride spends that, with its feet on fixed places of the ground (`cxStride`).
- **A company makes one sound,** and the field has a budget of dust: 60 puffs a second, the shock first, then landings, then footfalls.

Still weak: long shafts are not planted in the ground against a charge, riders do not take part, and nobody has looked at a leap on a slope.

## How we judge
Always in the real renderer with the shared studio, same camera and light:
`node tools/look/shots.mjs TAG vale,japan line,fight,march` then `python tools/look/sheet.py OUT.jpg vale "Title=TAG" ...`
The pictures to compare with are in `../baseline/`.
Look at span 21.4 (play), 13 (watching a fight) and 8 (admiring). It must be beautiful at 13 and 8, and clear at 21.4.

## Limits
Everything is built by code: no outside models, pictures or fonts, no network. 600 soldiers at play zoom may cost at most about 15 percent more frame time than the frozen kit. Simulation results must not change (same hashes in `tools/check.mjs`).

## Immersion checklist
| Where | How it is now |
| --- | --- |
| charge, brace, flank, rally | nothing drawn. Dust, thrown clods, planted feet, men flinching (`qtFlinch`), a horn when five or more horse set off, a standard thrust up |
| companies | cloth standards on a pole of 2.25 tiles beside a man chosen by his number (`qtBearer`), not one with a spear or a bow while there is another; they fly with good spirit, hang when it fails. When the man dies the standard falls any way it likes and the cloth crumples in the mud, three at most in one place. Two marshals' banners step apart |
| orders | a small soft mark and thin trail on the ground, under bodies, gone after about two seconds; the trail stops before the formation. Shift held for a third of a second: routes, goals, reach and names. A tap shows nothing |
| planned formation | up to 16 men: small soft ticks. More: one thin front line, bent at the wings, with one mark for the facing |
| selection | thin soft ring on the ground, a breath of a line for a whole army, and a low warm light along the head and shoulders of the man himself, stronger from far out (`03zq-shade.js`) |
| behind roofs and trees | one flat shape in the dye of his army with a thin edge, never his inside: picked men clearest, then enemies, our own least. Trees give way down to the lowest bough and keep the trunk |
| ranges | one thin line for the kind that shoots furthest, only while aiming or placing, or with Shift; none for a large mixed army |
| health bars | picked, pointed at, being healed, or our own men below about a third. A setting shows them over everyone |
| news | one feed on the right. A battle is one row, kept up to date where it stands; red only when the Hall, a town, a marshal or a building is about to be lost; no row for a fight the player looks at |
| the ground | prints, ruts, torn turf, clods, spent arrows, and here and there a broken shield, never a whole one lying flat (`05r-wear.js`). Only where the player can see, gone after minutes |
| symbols on men | only from far out (span about 46 and up) |
| names | only what is pointed at, picked or fought over, and all with Shift; they push each other apart and keep clear of the top bar (`qtTag`) |
| healing | incense drifts from the healer, warm motes rise, the bar climbs |
| arrows in the air | wood and feather, hardly larger than those that stand in the ground, no light trail |
| birds | one small flock from the trees when a fight begins, up and away in four seconds |
| a refused wall | its outline only |
| clean view | F8 hides everything but the world |

Marks on the world belong in `05q-quiet.js` (`qtRim`, `qtArc`, `qtStroke`, `qtTick`, `qtBox`): one mesh, drawn on the ground under bodies. Do not draw on the 2D canvas over the field.
