# Using the kit elsewhere

The files in `kit/src` share one scope and load in the order of their names. They are not modules. `tools/build.py` joins them into one page; `--debug` opens `window.lab` (the app) and `window.X(code)` (code inside the kit's scope).

| Files | Content |
|---|---|
| `03-three.js` | Three.js, bundled and minified, so its classes have short names |
| `03y`, `03z`, `03zq` | woven, forged and painted surfaces, coats of arms, the shader |
| `04u-sculpt.js` | `KnPen`, the pen for people |
| `04v`, `04w`, `04wz`, `04wh` | body, clothes, armour, weapons, gear, horses |
| `04x-roster.js`, `04xr-*.js` | shared suits and the book of each culture |
| `04y`, `04yh`, `04yz`, `04yzz` | poses, riding, movement, holds |
| `04z-troops.js`, `04za-pare.js` | levels of detail, drawing |
| `04t-mason.js`, `04ta-parts.js`, `04tk-*.js` | the pen and parts for buildings |
| `04tb`, `04tc`, `04tr-*.js`, `04tv-livery.js` | the books of each culture, the owner's colour by rank |
| `02-sim.js` and the rest | the game around it. The studio needs it as a stage; do not copy it into other projects |

**A kit from before 3.5.0 can crash the frame** in the middle of a blow. Take the new `04yz-act.js` and `04z-troops.js`, or see `kit/docs/MOTION.md`, section 5. After your own changes to blows run `node tools/look/gaps.mjs src`.

**Same engine:** keep the files together and add books. This is the cheap and safe way.

**Another Three.js project:** move the pen and the parts you need as modules, in the order of the table, and give the short Three.js names their real ones again. Take the materials and the light too: without them the same shapes look like plastic. Before you go on, put one soldier next to his baseline picture. There is no exporter to GLB yet.

**Two traps outside the kit's own stage:** some points of helmets come out below zero, and the last step of the picture (`sampleColor` in `04-models.js`) hands them to three's `colorspace_fragment`, which takes a power of them. One software renderer made white dots of that; read `image` with `max(..., 0.)`, in all three places. And three.js drops a shader program with its last material, so a game that changes worlds builds every program again unless it keeps them.

**Another engine:** the method carries over, the code does not. Keep the pen's idea (rings, sheets, material, dye, bones for each point), the books, the levels of detail and this bench.
