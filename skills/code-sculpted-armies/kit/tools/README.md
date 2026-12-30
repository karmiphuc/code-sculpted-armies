# Tools

Run them inside the kit folder: `node tools/look/man.mjs ...`. The first lines of each file explain its options. Pictures go to `shots/`, other files to `out/`.

## Base

| Tool | What it does |
|---|---|
| `build.py` | joins `src/` into one page; `--debug` opens `window.lab` and `window.X(code)` |
| `lab.mjs` | starts Chrome with the page (`open`, `launch`, `build`); used by the other tools |
| `gate.mjs` | lets one Chrome run at a time |
| `core.mjs` | loads the simulation in Node, without a browser; `savePicture` writes a PNG |
| `check.mjs` | plays a match without a browser, saves, loads, checks the rules |
| `names.mjs` | finds a name that two files declare |

## Soldiers

| Tool | What it does |
|---|---|
| `look/sketch.mjs` | **start here:** draws a man in about a second, without a browser |
| `look/man.mjs` | **the real picture** of one or more soldiers, close |
| `look/looks.mjs` | every look of one kind side by side |
| `look/shots.mjs` | whole line-ups from the fixed cameras |
| `look/sheet.py` | puts line-ups together on one labelled sheet (Pillow) |
| `look/company.mjs` | whole companies, marching and standing |
| `look/engine.mjs` | siege engines from near |
| `look/stance.mjs` | soldiers side by side in chosen movements |
| `look/strip.mjs` | one movement as a strip of pictures, faults ringed |
| `look/twins.mjs` | the same moment in two versions |
| `look/zoom.mjs` | does anybody see the levels of detail change? |
| `look/wardrobe.mjs` | **no browser:** faults and triangles of every suit |
| `look/clip.mjs` | **no browser:** what is broken or cuts through, all soldiers, all movements |
| `look/pierce.mjs` | **no browser:** weapon, shield and bow against the cloth and armour as drawn; sees a shaft in a skirt, which clip.mjs does not |
| `look/crowd.mjs` | weapons through other men, in a battle of 600 |
| `look/arms.mjs` | **no browser:** how weapons are held |
| `look/edge.mjs` | **no browser:** does the edge lead, where are the hands, is one empty, does each shot leave the weapon |
| `look/muzzle.mjs` | **no browser:** the part of edge.mjs that watches shots in real fights |
| `look/anatomy.mjs` | **no browser:** does he move like a man: angles, speeds, planted feet |
| `look/body.mjs` | **no browser:** girths, bent joints, lower cloth that comes through |
| `look/holds.mjs` | the moment a blow lands or a shot is first seen, caught in real fights |
| `look/duels.mjs` | one blow as four moments, an older version above; also makes blind pairs |
| `look/clash.mjs` | two companies run at each other: the leap, the brace, the shock, as a sheet or a film |
| `look/holds.py` | lays two runs of holds.mjs into one sheet (Pillow) |
| `look/film.mjs` | a battle on contact sheets, or as a film (ffmpeg) |
| `look/reel.mjs` | soldiers in movement, two versions above each other, as a film (ffmpeg) |
| `battle/field.mjs` | small fights by the rules, used by muzzle.mjs |
| `look/inside.mjs` | finds shapes whose faces look inwards |
| `look/gauge.mjs` | the measuring code behind clip, sketch and arms |
| `look/play.mjs` | puts a soldier through a movement; used by the gauge |
| `look/pace.mjs` | speed of two source folders against each other; `poses=1` prices the poses, `prof=1` names the functions |
| `look/speed.mjs` | **no browser:** script time of a pose, two source folders against each other |
| `look/gaps.mjs` | **no browser:** poses that crash or jump in a battle; `against=OLDSRC` counts only what is worse than there |
| `look/where.mjs` | where the frame time goes |
| `look/load.mjs` | the first seconds after a battle appears |
| `look/levels.mjs` | how many men are drawn at each level |
| `look/field.mjs` | the battlefield of the speed tools |

## Towns

| Tool | What it does |
|---|---|
| `town/look.mjs` | **start here:** buildings side by side, near and far |
| `town/sizes.mjs` | size, triangles and build time of every building |
| `town/gallery.mjs` | every ordinary building of a realm |
| `town/landmarks.mjs` | landmarks and great works |
| `town/halls.mjs` | one building through the four ages, always from the same place |
| `town/town.mjs` | a whole walled town, from above and at eye level |
| `town/lay.mjs` | the plan of that town |
| `town/states.mjs` | rising, hurt, burning, falling, in the fog |
| `town/kit.mjs` | every part of the mason's kit with its name |
| `town/shared.mjs` | draws the examples of the shared architecture pages |
| `town/dyeshare.mjs` | how much of a building shows the owner's colour |
| `town/dyeshare.py` | counts the pictures of dyeshare.mjs (Pillow) |
| `town/blind.mjs` | sheets of buildings without names, for a recognition test |
| `town/speed.mjs` | speed of a town, two builds against each other |

## Studio and recognition tests

| Tool | What it does |
|---|---|
| `units/studio.mjs` | the photo studio: scene, soldiers, camera, mask; used by the benchmark |
| `troops/blind.mjs` | forty soldiers without names, for a recognition test |
| `troops/blind.py` | cuts them into a numbered sheet (Pillow) |
| `troops/score.py` | scores the guesses |
