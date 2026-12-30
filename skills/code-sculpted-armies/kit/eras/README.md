# Modern soldiers

Four armies on the same bones and body as the medieval men: a rifle section of nine roles, ten more who carry no rifle for a living (officer, drone flyer, tank crew, aircrew, shell handler, mortar crew, sapper, stretcher bearer, casualty, wounded man), their weapons, mortar, howitzer and tank, their reactions, falls and sounds, and the ground they fight on. It lies beside the kit and changes nothing in it: `eras/tools/bundle.mjs` joins `src/` and `eras/src/` in `out/eras-src` and sends men with a rifle (`d.rf`) to a pose solver of their own.

The owner liked the first squad and its sound in film, and asked for far more realism. This is that second build, not yet judged by the owner. What it was built from: `docs/RESEARCH-MODERN.md`. Pictures: `references/modern/` in the skill.

| File | What it is |
|---|---|
| `src/04zp2-shade.js` | The dark where things meet the ground, for near cameras |
| `src/05zz-soil.js` | The second drawing of bare earth: its half transparent edge |
| `src/04zr2-arm.js` | The arm: shoulder, elbow, forearm and wrist found together inside what a man's joints can do (`rfArm`) |
| `src/04zr3-hands.js` | Hands in four shapes (trigger, grip, cup, loose), gloves, rolled sleeves and bare arms |
| `src/04zw3-ruins.js` | Broken houses and yard walls, rubble, a burnt car, pole, ruts, footprints, snow on what looks up (`rfSnowed`), light of three lands |
| `src/04zr-rifle.js` | The gun leads: butt in the shoulder, eye on the sight, hands on their grips. Postures, magazine change, plans |
| `src/04zp-cloth.js` | Materials: the print, webbing, rough hide, tape, bare earth. `rsField` says which print an army wears |
| `src/04zs-service.js` | The dressed man: three outlines (`rsLook` 1, 2, 3 or `"mix"`), nine roles (`rsRoles`), boots, gloves, faces, tape |
| `src/04zs1-gear.js` | Helmets, headsets, vests with sewn webbing, pouches, packs, belts, knee pads |
| `src/04zs3-face.js` | The head near the camera: one skin with brow, nose, lips and lids; five heads (`rsHeads`), beards, hair |
| `src/04zs2-armies.js` | The book of armies (`rsArmies`): east, irregulars, hired men; their guns, helmets, vests and clothes |
| `src/04zu-crew.js` | Men with free hands: what they wear, what they hold (`r.held`), a rifle across the back (`r.stow`) |
| `src/04zx-stage.js` | The stage: who stands where in a scene, when, in which pose. Film and checks both call it |
| `src/05zz-reel.js` | Draws a staged scene: actors, smoke, dust, camera |
| `src/04zw0-contact.js` | The contract of a thing (`rfObject`) and the marks in its builder (`rfMark`): grips, stands, openings, moving parts. Plans name places, hands and what they carry follow them |
| `src/04zw1-heavy.js` | Mortar, howitzer, shells, map table, stretcher, and the plans by which crews work |
| `src/04zw9-rescue.js` | A wounded man is dragged behind cover: posture, grips and plans of both |
| `src/04zw2-tank.js` | The tank and its two hatches |
| `src/04zq3-guns.js` | The rifle in three builds and the machine gun |
| `src/04zq2-arms.js` | Pistol, launcher, marksman's rifle, grenade, and where hands hold them |
| `src/04zt-battle.js` | Pinned, falling back, dive, slide into cover, throws, pistol, launcher, eight falls |
| `src/04zw-field.js` | Sandbags, wall, log; craters, trodden earth, tank traps, boxes, brass; burst, dirt, trail |
| `sounds/` | Combat sounds and how they were made: `sounds/SOUNDS.md` |

## Tools, cheapest first

Run them from the copy of the kit (`node eras/tools/...`).

| Command | Time | For |
|---|---|---|
| `part.mjs OUT COLS WxH "BUILD\|YAW\|PITCH\|CM ACROSS\|CX,CY,CZ\|GUN"` | 1 s | one piece up close. Shape only: judge colour and cloth in `film.mjs` |
| `hands.mjs look OUT "rocket\|west\|rocket\|4.2" ...` | 1 s a man | **first for every pose:** arms and hands close up, upper arm blue, forearm green, hands orange, from several sides |
| `contract.mjs`, `contract.mjs spoil`, `contract.mjs twice`, `contract.mjs vary` | 1 s, then about a minute each | **first for every thing with a crew:** its contract against its real mesh; faults planted on purpose, each must be caught; two runs, the same to the last bit; the same crew of other men, from other armies, turned and moved |
| `crowd.mjs touch step=0.1` | half the time | one check over all scenes on every core; `npm test` uses it for limbs, weight, contact and body |
| `battle.mjs NAME seed=` | 10 min to 2 h | **a round fought by itself,** written as a scene. A fault does not cost the fight: it is fought again, the same up to where that man took that place, and there he takes another. `why=FOLDER` keeps what was thrown away and says why. `battle.mjs match NAME rounds=3 armies=west,rebel` plays a match, the loser of a round changes his plan; `battle.mjs stats n=12` says who wins how often |
| `craters.mjs NAME ...` | 20 s a scene | shell holes for a fought round, where nobody walks and nothing stands; the same round always gets the same |
| `make.mjs NAME place= seed= land= armies=` | 10 to 60 s | **a new scene without a hand.** Places: checkpoint, battery, casualties, assault, depot, trench, street. `make.mjs try n=2` makes 40 and says how many worked, `make.mjs acts` plays every action with every role |
| `thing.mjs OUT rfWreck [turns=] [t=] [shots=]` | 2 s | a thing by itself from several sides, with its grips drawn over it, without a browser: while you build it |
| `weight.mjs [scenes=...]` | 90 s | is every man carried by what touches the ground under him? Not asked of those who ride |
| `body.mjs [scenes=...]` | 60 s | the man himself: arms and legs through each other, hips, knees and ankles bent as nobody can (`joints.mjs`), the rifle on his back in his pack, eyes away from his work, idle hands in the air, jumps from pose to pose |
| `faults.mjs [only=...]` | 2 min | **would we notice?** Three objects made for the test are broken in close to sixty ways, and each must be refused by `ready.mjs` |
| `touch.mjs [scenes=...] [place=1]` | 20 s | **after every new object, scene or path:** each man against the real mesh of each thing and against each other man, each thing against each other thing and the craters; hands on what they work at (`HANDS`, or `touch` in a scene); the nearest free place for a thing in the way |
| `hands.mjs whole` | 40 s | every man of every scene from his first instant: no limb shrinks to nothing |
| `hands.mjs measure [roles=...]` | 40 s | wrist, roll of the forearm and elbow of every role in every plan, against what a man can do |
| `clip.mjs acts=all roles=officer step=0.4 min=3` | minutes | the same as below for every role in its own dress |
| `rifle.mjs gauge`, with `PLAN=name` for one plan | seconds | hands, sight, feet, joints, ground, 60 poses a second |
| `rifle.mjs spoil` | 1 min | faults planted on purpose: every one must be caught |
| `rifle.mjs draw NAME 7.3,13.4 turns=50/-80` | seconds | moments without a browser |
| `dry.mjs SCENE`, `walls.mjs` | 2 s | who does what where; nobody walks through cover or a comrade |
| `clip.mjs js=rsLook=2` | 1 min | what is drawn against what is drawn |
| `same.mjs` | 20 s | every bone of every medieval kind, with and without this layer: 0 may differ |
| `ready.mjs mortar,howitzer` | 25 s a scene | may it be filmed? Contracts, contact, weight, limbs and body of these scenes. `film.mjs` asks this first |
| `film.mjs TAG scenes=kit stills=2` | a minute | the real picture. It refuses a scene with a fault, and one that would show something else than the checks have seen. `anyway=1` draws a fault, with a red bar and FAULTY in the name |
| `film.mjs TAG scenes=kit,kitback,fight,react,arms,dmr,back,falls` | 10 min | the film with sound (needs ffmpeg) |
| `mix.mjs TAG` | seconds | new sound under a finished film |
| `tris.mjs` | 5 s | triangles of every role, near and far |

`judges/` makes the sheets for blind tests: roles (`shoot.mjs`, `sheets.py`, `grade.py`) and pairs (`pairs.mjs`, `pairs.py`).

## Cloth and colour of the side

- `rsField.value[army]`: 0 MultiCam, 1 digital flora, 2 arid, 3 snow, 4 plain green, 5 old woodland. The pattern is made for every pixel, in centimetres of cloth. It costs no triangle and stays sharp close up. Pictures of all: scenes `print1` to `print5`.
- In place of a colour, `rsCam(90)` means the print at 90 of 100 strength, `rsWeb(0x50543c)` plain webbing. Both work wherever `p.use` takes a colour.
- `rsLivery = "tape"`: the army's colour is tape round one arm and the helmet, a square on each shoulder and panels on chest and back. `"cloth"` brings back the shirts in the army's colour.
- The dye value of the print is the earth on it: `rsPaint` with `rsMud` dirties the cloth and does not tint it.

## Armies and crews

- `rsArmyOf = (seed) => "west" | "east" | "rebel" | "hired"` says whose man he is, `rsRoleOf` what he does. In a scene: `armies: ['west', 'east'], prints: [0, 1]` for the two sides, or `army` for one man.
- **An army** is one entry in `rsArmies`: `pot` (colours laid over `rsPot`), `carrier`, `belt`, `guns`, `tube`, and `wear(seed, role, own)` for heads, clothes and faces. What it leaves out is as in the west. Roles and movements need no change.
- **Men without uniform** (`rsHomeClothes`): ten sets of clothes, five kinds of head, dealt out by the man's number so that neighbours differ. `plain` leaves out field pockets and patches, `shoe` makes low shoes, `bare` bare hands.
- **A crewman** has `crew` in `rsRoles`: what he holds, whether a rifle lies on his back, whether his tool is the gun (sapper). His clothes over the uniform go in `rsDress`.
- **Hands** follow tables as before. New places: 7 a hand that hangs and swings, 9 from where it is now. `"held L"`, `"held both"`, `"held chest"` and `"held gone"` in a table or a plan move the thing he holds.
- **A crew comes from the contract of its thing.** In a scene: `crew: ['rfMortar', side, ahead, turn]`; `tools/stage.mjs` puts the men at their stands, for the film and for every check. Mortar and howitzer are the examples, tank and stretcher have contracts without a crew of their own; the table still stands in `rfOwed`, a list that may only get shorter. A thing in neither place is refused.
- **What is carried leads, the hands follow.** It has a way through named places (`keys` in the plan), each hand a grip on it: `[second, 10, "nose", i]`; a grip of the thing itself is `[second, 8, "wheel"]`.
- **Two men, one object:** each has his own copy; one is hidden in the moment the other appears, at the same place. Work out that place once, from where they stand beside the gun (`by` in `scenes.mjs`).
- **Heavy things** stand still on bone 0; what recoils is on bones 1 and 2 (`rfPropMoves`). A plan says `"boom"`, the film draws fire, smoke and dust and moves the barrel.
- In a scene, `be: 3.6` puts a man at his place at second 3.6, however he walked there; `ride` puts him on a stretcher or in a hatch.
- **A wounded man is pulled out** (`04zw9-rescue.js`, scene `rescue`): `{ plan: "haul", role: "bearer" }` goes backwards, `{ plan: "dragged", role: "wounded", ride: { on: 0, ahead: 112, y: 0 } }` trails after him, and his heels leave furrows. To lay him down: `hand` and `right` `letDown` with `post` `kneel` for the one, `post` `laid` and `till` (the second he is held till) in `ride` for the other. `touch.mjs` asks whether both fists are on the straps of his vest. Two pull him faster (scene `tow`): `towR` and `towL` go forward side by side, 88.6 cm apart, he is `towed` with `ride: { on: 0, with: 1, ahead: -58.5, aside: -44.3, turn: 3.14159, y: 0 }`, `on` the one with `towR`. The left one can have his rifle in the other hand (`towArmedL`, for men with a rifle) and set off 0.25 s later from 0.27 tiles further ahead, so that they do not march in step.

## Paint on steel

`p.use("paint", hex)` is for everything that rolls or is served: two tones, streaks, chips and road dirt, made for each pixel. `rsPaint(p, from, fn, knMat.paint)` with `rsDust` says where the dirt lies.

## Add something

- **An object with a crew, or anything a hand touches:** `docs/ADD-AN-OBJECT.md`, step by step, with the mortar.
- **A gun:** a builder in `04zq3-guns.js` or `04zq2-arms.js`. Keep grip, front grip, butt, sight line, muzzle and magazine where an existing gun has them, and no pose has to change. Else give it a hand table of its own, like `magFront`.
- **A role:** a line in `rsRoles`, its gear in `04zs1-gear.js`, a plan in `rfPlans`. Give it one big shape: only that is read from the game camera.
- **A look or an era:** write the outline first (head cover, shoulders, back, hem), then material, then small gear.
- **An action:** a plan, then `gauge`, then a strip of pictures, then film. Numbers alone missed what people saw at once.

## What we learned

- Place the gun first, from shoulder and eye. The hands follow. What the arm cannot reach, the shoulder gives, up to 4 cm.
- **Look at the arms close up before anything else is added.** The owner found wrong hands, wrists and elbows in all roles at once. The checks had tested a bare grey rifleman only, and what they did find had been written down here as "weak" instead of being repaired. `hands.mjs` found 72 joints bent further than a man can; 15 are left, most of them for less than a second.
- **A hand has the shape of its work.** One closed fist for all looked wrong everywhere: the forefinger lies along the guard, the left hand lies under a wooden fore-end and closes round an upright grip only where the gun has one (`cup` in the gun's table).
- **Wrist, glove and cuff are one tube** with the same shares of the bones. A wide cuff on a turning wrist is an open pipe. A rolled sleeve ends above the elbow (`rsRolledEnd`), never on it.
- **No hand goes behind the back to lift a weight.** The launcher hangs mouth down behind the shoulder, comes under the arm to the front, both hands take it there, then it rises (`rfTubeWay`). For a new movement ask first how a man would do it with twelve kilos.
- **Men and things were never tested together.** The owner saw a loader stand in the trail of the howitzer, hands beside the poles of the stretcher, a crew in the roof of its tank. `touch.mjs` found 43 such faults in five crew scenes and 71 in all: a layer 40 cm from his wheels, a man pulling a cord that did not exist, a soldier kneeling in a crate, runs through a wreck. Walkable things stand in `SOFT`, holes in `rfHatches`; everything else is solid without being told. What is held is tested against the hands that hold it. It does not see how a thing looks: a cord drawn as a sheet passed it.
- **A check must play the very men of the film.** Since then who stands where, when and in which pose is worked out once, in `src/04zx-stage.js`: film, checks and `dry.mjs` call the same lines, `src/05zz-reel.js` only draws. Before it draws, the film reads every joint back from its actors and compares it with what the checks saw. The seed went through another function here, so the tools walked other men: one stopped a stride, 116 cm, further on.
- **When no place is free, the posture is wrong.** A search over every place and turn found none for a medic with one foot before him. On both knees there was one.
- **"He floats" can mean that nothing darkens the ground.** A judge saw every kneeling man's rear foot in the air. Measured from the zero of the men its toes were 3 mm in the earth, so only the shade seemed to be missing. That zero itself lay 3.7 cm above the land that is drawn. Measure to the surface one sees, not to the zero of the model.
- **Written scenes prove the scenes, made ones prove the kit.** The first new scene crashed the program: a gesture for empty hands given to a man with a rifle, two things nobody had ever put together. A guard shot at his own patrol, a gunner into a wall. Each became a rule of the checks, not a repair of the scene.
- **Look where no check looks.** Scenes without objects were never played, and nobody knew it: in the default scene of the film tool two pairs of men ran inside each other. Every scene is played now.
- **A check with its own copy of the facts proves the copy.** The howitzer stood dead at its shot in the film, while `touch.mjs`, with its own list of shots, saw it kick and called the scene clean. A reviewer found it, and I had looked at the film. Film and checks take such lists from one place, and every new check gets a fault planted for it (`contract.mjs spoil`).
- **A correction that looks at the last frame trembles.** The hips that came down to the knee did, 40 times as much as before, and no still picture shows it. Work it out in the same frame, then measure from frame to frame.
- **Look at a thing from all sides while you build it** (`node eras/tools/thing.mjs OUT rfWreck`): the film shows one side, after minutes. The old car was all the time a closed block with a loose sheet on it.
- **Tell a leg by its joints, not by its foot.** `rfBelow({ hy, hz, hp, hl }, [flex, out, turn, knee, sole], [...])` gives a row of a pose for the whole man below the belt. A foot and a direction for the knee leave the hip to chance: he lay like a frog for weeks, and every check called him clean, because none knew what a hip can do.
- **What nearly touches is wrong too.** Every check asked whether a gun goes through the sandbags, so the guns hung a hand's breadth above them and passed. Ask of whatever should touch that it does.
- **Silence is where the faults hide.** An outside tester built an object from the guide alone and planted thirty-one faults. Eleven passed, six of them plain to see: a contract that did not name a hand was asked nothing about it, an object hovered 30 cm in the air, a rifle went through its owner's pack. A contract now speaks for every hand, and `body.mjs` asks a man about himself.
- **Bones 17 and 18 are the skirt of a coat.** The shader pushes what hangs there off the legs, and shells, grenades and slings were bent by it. Wrap the builder in `rfHi` and give `rfHigh` as the joint.
- **An event stands in the sixth column of a hand table.** One in the fourth did nothing, and a shell hung in the air for half a second.
- **Count the limbs in the real picture.** The owner saw a kneeling man without a front leg; the sketches showed both, and the first answer was "the camera angle". A plan that began with a movement found a man who had never stood: a knee without a direction shrinks thigh and shin to nothing. Six men in four scenes had lost a leg. A tool must start a man as the film does, and a new check must first fail on the broken state. `hands.mjs whole` looks at every man of every scene.
- **A check that looks ten times a second lets through what lasts a moment.** The bomb crossed two hidden discs in its tube; ten pictures a second said clean, sixty did not. Scenes with a crew are looked at in every pose.
- **Plant the fault before you trust the check.** Of the first 25 planted faults five got through; two of those were holes in the checks: a grip beside its bar, a bomb out of nowhere.
- **Two things of one name** replace each other in silence, for all files are one program. A heap of debris had taken the place of the stretcher. `bundle.mjs` now refuses it.
- The elbow's direction depends on where the hand is. One fixed direction swings it through the body. Search wrist and upper arm together: the straightest wrist can turn the arm over.
- Do not reuse a melee stance for a shooter. It shifts the feet all the time.
- Do not lift the gait's wrong foot when he walks backwards: swap the feet.
- Bind straps to the chest alone; skin everything over one joint by one rule.
- Shape folds in the mesh, about four rings each. Folds painted for cloaks look like satin on sleeves.
- The land paints mud up from height 0, and weapons are built there: `rfClean` keeps their colour.
- Army colour goes on plain cloth, never on a pattern: over camouflage it turns lavender. So it is a thing of its own that lies on the print: tape, patch, panel.
- Marks on the limbs alone are lost from the game camera. What the camera sees are shoulders, helmet and back.
- Vest and uniform need different values, or the gear drowns in the print. From afar the print calms down to one tone.
- A pattern painted on corners of the mesh blurs. One made for each pixel does not.
- All files are one program: a function named like an existing variable is silently replaced by it. Search for the name first.
- A white shell looks like a film trooper, and knight's armour with a gun looks medieval. Keep both in mind for future soldiers.
- Falls: about twenty weighted points on the bones, the strength leaving limb by limb. Then measure head, ankles and chest at rest.
- Under fire a man starts at a near hit, goes back bent and turns fast. Upright he seems to take a walk.
- A shot is loud for a moment, then only echo. See `sounds/SOUNDS.md`.

Cost near: 33,100 to 41,000 triangles for the section, 26,300 to 38,000 for the crews (`tris.mjs`), of which the new head takes about 4,000 more than the old; the middle level 13,300 to 15,300 and 8,100 to 14,400. The tank has 25,800, the howitzer 19,700, the burnt-out car 19,700. Tape, patches, prints and paint are material, not mesh.

## How it was judged

Four judges, AI agents that had not worked on it and were not told which was which, saw seven scenes of the first and the second build side by side, sides shuffled, next to photographs of real soldiers and frames of Defilade. All four chose the second build in all seven scenes for realism and for which to ship. For realism it got 5, 5, 5.5 and 5.5 of 10, the first build 3 each time. The first build was easier to tell apart by side until the shoulder squares and calmer print came in; the fourth judge then gave both fights to the second build for its side, though single men were still easier to spot in the first. The fights are no clean comparison: craters and tank traps flatter the new one. After the fourth judge the marks were made smaller and duller up close; nobody has judged that.

One more judge, an AI agent that knew nothing of the plan, saw the three new armies, the crews and five scenes beside photographs. It named every force rightly (the hired men as contractors) and ten of twelve crewmen; the mortar man, then with empty hands, it could not place. For realism it gave 4 to 5.5 of 10 to the rows of men, 5.5 to stretcher, lane and command post, 5 to the fights, 3 to the tank. Its first complaint was the stiff blue squares on the shoulders. After that they were sewn into the folds and dulled, heads came up, the mortar man got his bomb, the stretcher sags, the tank got cables, hatches and spare links. Nobody has judged that state.

Then the faces were sculpted anew and vehicles got paint of their own. A sixth judge saw six scenes of the build before and after, sides shuffled, and chose the new one in all six: faces near 4 against 2, tank 4 against 3, the rows by half a point, the howitzer by a hair. The faults of this list that could be mended at once were mended after it.

## Still weak

- Heads near: hair and beards are shells with hard edges, skin has no pores, all men share one look on the face. No face moves.
- Close up the weave of cloth is too coarse, folds look carved.
- The tank is made of plain shapes: large flat plates, wheels like drums, a thin track without sag. It is there for its crew.
- Overalls of tank crew and aircrew look stuffed: no folds under the harness, no strain at the seams.
- In a row, six men share six ways to stand; two rows side by side show it.

- Legs are tubes: knee, calf and hip hardly show.
- Crews: the hand to the ear comes 4 to 5 cm late for a moment as the men duck. The man at the breech slides a foot 7.6 cm as he stops.
- Boots, packs and cloth share one dull finish; guns lack a hard glint at the edge.
- The marksman's foot slides 6 to 8 cm for 4 frames as he sets off. In a throw, when the launcher is laid down and when a hand goes to the helmet, a wrist is bent up to 50 degrees to the thumb (limit 22) for less than a second; with the rifle at the port on the run 33 degrees. Lying, the shoulder comes 5.5 to 5.8 cm up to the stock (limit 5).
- Lying and aiming, the rifle sits 2.1 cm in the body for moments (limit 2).
- While the grenadier draws his launcher the hanging rifle sits up to 4.9 cm in his knee for a third of a second. The drone and the grenade launcher have no sound of their own. The rocket launcher of the east is thrown away after the shot like the one of the west, though it could be loaded again. The tank stands still.
- Craters are holes in the land, but nobody lies in one yet. Men do not know what lies on the field (`props`): nothing keeps them from walking through it, and in the film the gunner brushes the boxes.
- Not made: uneven ground, turning while aiming, wounded men, speed in a crowd. The squad lives in staged films; the rules of the game do not know it.
