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
