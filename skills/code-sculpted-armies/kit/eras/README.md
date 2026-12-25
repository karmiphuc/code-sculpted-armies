# Modern soldiers

A rifle squad on the same bones, body and cloth as the medieval men: six roles, three looks, their weapons, reactions, falls and sounds. It lies beside the kit and changes nothing in it: `eras/tools/bundle.mjs` joins `src/` and `eras/src/` in `out/eras-src` and sends men with a rifle (`d.rf`) to a pose solver of their own.

The owner liked the squad and its sound in film. It is a good start, not yet the bar: critics who did not know which was which put an earlier version slightly below the medieval men. Pictures: `references/modern/` in the skill.

| File | What it is |
|---|---|
| `src/04zr-rifle.js` | The gun leads: butt in the shoulder, eye on the sight, hands on their grips. Postures, magazine change, plans |
| `src/04zs-service.js` | The dressed man: three outlines (`rsLook` 1, 2, 3 or `"mix"`), six roles (`rsRoles`) |
| `src/04zs1-gear.js` | Helmets, headsets, vests with sewn webbing, pouches, packs, belts, knee pads |
| `src/04zq3-guns.js` | The rifle in three builds and the machine gun |
| `src/04zq2-arms.js` | Pistol, launcher, marksman's rifle, grenade, and where hands hold them |
| `src/04zt-battle.js` | Pinned, falling back, dive, slide into cover, throws, pistol, launcher, eight falls |
| `src/04zw-field.js` | Sandbags, wall, log; burst, dirt, trail |
| `sounds/` | Combat sounds and how they were made: `sounds/SOUNDS.md` |

## Tools, cheapest first

Run them from the copy of the kit (`node eras/tools/...`).

| Command | Time | For |
|---|---|---|
| `part.mjs OUT COLS WxH "BUILD\|YAW\|PITCH\|CM ACROSS\|CX,CY,CZ\|GUN"` | 1 s | one piece up close. Shape only: judge colour and cloth in `film.mjs` |
| `rifle.mjs gauge`, with `PLAN=name` for one plan | seconds | hands, sight, feet, joints, ground, 60 poses a second |
| `rifle.mjs spoil` | 1 min | faults planted on purpose: every one must be caught |
| `rifle.mjs draw NAME 7.3,13.4 turns=50/-80` | seconds | moments without a browser |
| `dry.mjs SCENE`, `walls.mjs` | 2 s | who does what where; nobody walks through cover or a comrade |
| `clip.mjs js=rsLook=2` | 1 min | what is drawn against what is drawn |
| `same.mjs` | 20 s | every bone of every medieval kind, with and without this layer: 0 may differ |
| `film.mjs TAG scenes=kit stills=2` | 20 s | the real picture |
| `film.mjs TAG scenes=kit,kitback,fight,react,arms,dmr,back,falls` | 10 min | the film with sound (needs ffmpeg) |
| `mix.mjs TAG` | seconds | new sound under a finished film |

`judges/` makes the sheets for blind tests: roles (`shoot.mjs`, `sheets.py`, `grade.py`) and pairs (`pairs.mjs`, `pairs.py`).

## Add something

- **A gun:** a builder in `04zq3-guns.js` or `04zq2-arms.js`. Keep grip, front grip, butt, sight line, muzzle and magazine where an existing gun has them, and no pose has to change. Else give it a hand table of its own, like `magFront`.
- **A role:** a line in `rsRoles`, its gear in `04zs1-gear.js`, a plan in `rfPlans`. Give it one big shape: only that is read from the game camera.
- **A look or an era:** write the outline first (head cover, shoulders, back, hem), then material, then small gear.
- **An action:** a plan, then `gauge`, then a strip of pictures, then film. Numbers alone missed what people saw at once.

## What we learned

- Place the gun first, from shoulder and eye. The hands follow. What the arm cannot reach, the shoulder gives, up to 4 cm.
- The elbow's direction depends on where the hand is. One fixed direction swings it through the body. Search wrist and upper arm together: the straightest wrist can turn the arm over.
- Do not reuse a melee stance for a shooter. It shifts the feet all the time.
- Do not lift the gait's wrong foot when he walks backwards: swap the feet.
- Bind straps to the chest alone; skin everything over one joint by one rule.
- Shape folds in the mesh, about four rings each. Folds painted for cloaks look like satin on sleeves.
- The land paints mud up from height 0, and weapons are built there: `rfClean` keeps their colour.
- Army colour goes on plain cloth, never on a pattern: over camouflage it turns lavender.
- A white shell looks like a film trooper, and knight's armour with a gun looks medieval. Keep both in mind for future soldiers.
- Falls: about twenty weighted points on the bones, the strength leaving limb by limb. Then measure head, ankles and chest at rest.
- Under fire a man starts at a near hit, goes back bent and turns fast. Upright he seems to take a walk.
- A shot is loud for a moment, then only echo. See `sounds/SOUNDS.md`.

Cost: 24,700 to 29,800 triangles near, 6,900 to 8,100 far (a French knight: 28,100 and 8,400).

## Still weak

- Upper arms look inflated with few folds. Gloves and boots are far plainer than the guns.
- The marksman's foot slides 6 to 8 cm for 4 frames as he sets off. The right wrist bends 57 degrees (limit 55) when the launcher comes up. Lying, the shoulder comes 5.5 to 5.8 cm up to the stock (limit 5).
- The slung rifle hangs stiffly while the pistol is drawn. Dropping behind cover lacks weight.
- Lying and aiming, the rifle sits 2.1 cm in the body for moments (limit 2).
- Riflemen of one look are hard to tell apart from the game camera.
- Not made: uneven ground, turning while aiming, wounded men, speed in a crowd. The squad lives in staged films; the rules of the game do not know it.
