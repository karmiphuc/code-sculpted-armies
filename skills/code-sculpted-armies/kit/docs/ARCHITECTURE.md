# How the towns are built

The buildings of the grand-war edition are drawn by code from one kit of parts in one paint. This page is for whoever builds the next realm: what must not move, what the kit holds, how a book is written, and how to look at the result.

Lengths are tiles of ground. **A man is 1.17 high** (one tile is about 1.53 m), so a house door is 0.60 to 0.66 wide and 1.20 to 1.35 high, a storey 1.1 to 1.6. The front of every building looks along **+z**; the player sees the +z and +x faces and the roofs. The middle of the building is x 0, z 0, the ground y 0.

| File | Holds |
|---|---|
| `src/04t-mason.js` | materials, the paint, the pen |
| `src/04ta-parts.js` | the kit: walls, frames, roofs, doors, battlements, yard things |
| `src/04tb-books.js` | books, two levels of detail, building stages, old shapes in new paint |
| `src/04tc-shared.js` | parts shared by the other realms (described in `docs/ARCHITECTURE-SHARED.md`) |
| `src/04tr-common.js` | the book `any`: road posts, merchant's wagon, engines on towers and keeps |
| `src/04tr-vale.js`, `-vale2.js`, `-vale3.js` | the Vale, the standard for the others |
| `tools/town/` | everything to look and measure with |

## 1. Writing a book

```js
// src/04tr-dune.js; every name you make begins with your own prefix, for all files share one scope
var tdMud = 0xc2a47a;
twBook("dune", {
  house(p, o) {
    p.block(2.1, 1.6, [{ h: 1.5, stuff: ["mud", tdMud], open: (side) => side === 0 ? [{ x: -0.4, y: 0, w: 0.6, h: 1.25, as: "door", dye: 1 }] : [] }],
      { flat: ["mud", 0xb3966c], merlons: true, parapet: 0.2 });
    p.at(0.8, 0, 1.1, () => p.barrel());
    p.height = 2.4;
  },
});
```

- `p` is the pen with the whole kit on it. `o` is `{ kind, realm, age 1..4, v, links, civic, resource, far, look }`. `v` 0, 1, 2 are three sorts of house. `links` tells walls and gates who stands beside them. `civic` is the keep of a chartered town. `far` (also `p.far`) is the plain shape for play height.
- **A kind you do not name keeps its old shape in the new paint**, so the game runs from the first line you write. The old shape takes its roof from `twRoofOf[realm]` (one entry for each age), the Great Works too; their trim comes from `twTrimOf`. Change your realm's line from your own file: `twRoofOf.dune[1] = ["mud", 0xc2a47a]`.
- Borrow from another book: `twBooks.vale.farm(p, o)`. Name `oreHouse`, `bombard` and so on in your own book to replace the shared one.
- `p.height` is where health bars and scaffolds end: the height of the body without flags. Leave it out and the highest point is taken.
- `p.smoke(x, y, z)`: smoke rises here. `p.chimney` does it by itself (`quiet: true` stops it).
- `p.child("sails", [x, y, z], turn, (p) => ...)`: a part that moves. Only two names are known, `sails` (turns about its z axis) and `grille` (the portcullis, slides up).
- `p.braziers = true` on a civic keep: the game sets fires at x +-1.863, y 2.22, z 2.627. Put baskets there.
- Everything is drawn **twice**, far and near. Most parts choose by themselves; put `if (!p.far)` round hens, arrows and small fittings of your own. Both must have the same outline and colours, or the change is seen.
- Chance: only `p.rnd()` and `p.pick(list)`, never `Math.random`. Do not let the number of calls before a big choice depend on `p.far`, or far and near will differ.
- Four ages must grow. The Vale: wattle, oak and straw; framed houses on stone feet; stone below, jettied oak above, under slate; dressed stone, close studding, tall brick chimneys and lead.

## 2. What must not move

The simulation knows nothing of these shapes, but men are placed by it. The numbers are in `src/02-sim.js`; the shapes must meet them.

### Footprints
| Tiles | Kinds |
|---|---|
| 1 | palisade, wall, gate |
| 2 | lookout |
| 3 | house, mill, camp, mine, smith, tower, road posts |
| 4 | farm, market, barracks, range, stable, abbey, workshop, battery, monuments |
| 5 | keep |
| 6 | hall |
| 7 | Great Works |

Walls of a building stay inside half the size. Eaves, awnings and carts may reach over by about 0.15, never where they would hide a door of the neighbour. Flags may hang further. `node tools/town/sizes.mjs REALM` prints the reach of every kind.

### Decks and the men on them
| Kind | Deck y | Platform | Where men stand |
|---|---|---|---|
| palisade | 1.90 | | the middle |
| wall | 2.50 | 0.88 wide, parapet 0.40 from the middle line | the middle |
| gate | 2.85 | | the middle |
| tower | 3.60 | 2.5 clear between the parapets | archers x and z +-0.65; others (-1.02, 0) (1.02, 0) (-0.1, -1.02) (0.1, 1.02) |
| keep | 4.25 | 4.4 clear between the parapets | archers x -1.42, 0, 1.42 at z -1.42 and 1.42; crews (-1.02, 0) (1.02, 0); others (+-0.71, +-1.74), then (+-1.79, 0.68) |
| road posts | 2.09 | | x +-0.91, z +-0.88 |
| siege tower | 1.69 | | |

Keep a circle of 0.25 round each place free from the deck up to 1.3 above it. The Vale puts its trapdoor, brazier, stones and stair head between them.

### Engines on roofs
A tower carries a `bombard` or `arrows` at (0, 3.6, 0), a keep a `ballista` or `catapult` at (0, 4.25, -0.63). They **turn**. The pivot is 1.064 high on towers, 1.361 on keeps, nothing wider than 0.36 stands lower than 1.2 over the deck (the heads of the garrison), and they shoot towards +z. So nothing but the four corners may rise higher than 0.5 above the deck. Corner turrets of the keep stand at x and z +-2.03, 0.47 thick.

### Openings
- **Gate**: the passage runs along z. The opening is 1.0 wide, a half circle of radius 0.5 rising from y 1.574. The portcullis is a child named `grille`, 1.0 wide, its foot at y 0, about 2.17 high; it is pushed up and squeezed, and hidden when the gate stands open.
- `links & 256` and `512`: another gate stands to the +x or -x side. Leave out the pillar there, the arch runs on.
- Doors of the castle and towers stand in front of a solid wall: give the wall behind a porch a hole too (`as: "none"`), or the wall hides the door.

### Links of walls and gates
`links` bits: 1 a neighbour at +x, 2 at -x, 4 at +z, 8 at -z. The same bits times 16: that neighbour is a tower or a keep, and the wall must reach 1.094 from its middle instead of 0.5. A wall model is asked for by `links & 1023`; every wall in five carries the banner (`v`).

### Ladders
A ladder leans against any side of a fort at size / 2 + 0.1, its foot at size / 2 + 0.68, and the man steps in over the parapet at size / 2 - 0.45. The face of the wall must be within 0.12 of size / 2 and the battered foot may not stand out more than 0.45. The ladder ends 0.35 above the deck, so the low part of a parapet is 0.22 high.

### Who else reads the shape
| Reader | What it needs |
|---|---|
| fall and ruin (`04-models.js`) | tower, keep and Great Works tip over, the others sink; the mesh itself, no names |
| fire and smoke of a hurt building | rays from above onto the first mesh; roofs must be closed |
| memory in the fog (`05l-land.js`) | the far shape, copied with its colours |
| ghost while placing, clicks (`05-view.js`) | the far shape |
| building stages | the far shape cut by height, so draw what stands low as low; nothing may float when cut |
| health bar, selection | `p.height`, the footprint |
| portraits in the panel, war map, battle map lots | the model as it is |
| the eye of the rider (`08qa-rideeye.js`) | the far shape: no invisible walls |
| landmarks (`lcModel`) | they stand on a base kind and use your book for it |

## 3. The pen

`p.use(stuff, 0xcolour, options)` takes a material in hand; everything after is drawn in it. Options: `dye` 0..1 army colour, `wear` worn pale edges, `soot`, `wave` cloth that moves, `glow` (glass: a number that chooses which window is lit; ember: 0 coals, above 0 flame), `vary` each piece a little lighter or darker, `ao` shade, `tone`.
`p.set({...})` changes one of them, `p.keep(fn)` puts everything back afterwards.
`p.at(x, y, z, turn, fn)`, `p.lean(rx, rz, fn)`, `p.scale(x, y, z, fn)` move the pen. A turn of `Mt` (a quarter) makes +z look to +x.

Shapes: `box(x, y, z, w, h, d, sides, wTop, dTop)` stands on y, `sides` are the faces drawn (`l r f b t u`; leave out what nobody sees); `beam([from], [to], thick, thick2)`; `turn([[radius, y], ...], n, { cap, soft })` a turned body; `drum`; `quad(a, b, c, d)` against the clock; `poly(points, normal)`; `grid(nu, nv, (u, v, g) => ..., { round, flip })` a curved sheet, its face outward when v goes up and u turns as x = sin, z = cos.

### Materials
| Stuff | For | Colours the Vale uses |
|---|---|---|
| rubble, ashlar | field stone, dressed stone | 0xa69c87, 0xb9ad95 |
| plaster | lime over wattle | 0xdccfb0, 0xc9ae7c, 0xc99a7c |
| oak, board | beams (grain runs along), planks | 0x5c4833, 0x7a664b |
| thatch, slate, shingle, tile, turf | roofs | 0xa39269, 0x71746f, 0x877763, 0xa85a3c, 0x5f6b3c |
| glaze | glazed tile, shiny | army ridge 0xe6e0d0 with dye 0.92 |
| brick, mud | brick with lime joints, mud brick and rammed earth | 0xa0634a, 0xc2a47a |
| lacquer | painted columns of the east | 0x7a2f22 |
| cobble, soil, rock | paving, trodden yard, living rock | 0x958b7b, 0x7d6a50, 0x7a766d |
| cloth, arms | awnings and linen; the picture of the realm's arms (use `banner`, `flag`, `shield`) | |
| iron, gilt, ember | | 0x55585a, 0xb98f3c, 0x5a2a18 |
| glass, paper | leaded window, paper screen; both glow at night by themselves | 0x3e4a50, 0xe6dcc0 |

Moss on the shaded side, damp at the foot, rain streaks, dust and snow come from the paint and the map; do not draw them. Slate, tile, shingle and thatch lean a little towards the army's hue by themselves (0.25, 0.18, 0.14, 0.05). That is all the army colour a roof has by itself: ridges and hips are made of the roof's own clay, slate, boards or lead. A ridge in the army's colour (`ridgeStuff: "glaze", ridgeHex: 0xe6e0d0, ridgeDye: 0.9`) is for a hall or a keep, not for every house.

Colours: stay between about 0x50 and 0xdc in the brightest channel, and greyer than you think. Sun and sky add colour: a slate that looks right as a number is too blue in the game.

## 4. The kit

`node tools/town/kit.mjs kit` makes a sheet of all parts with their names and triangles beside a soldier. Look there first. The comment over each part in `04ta-parts.js` explains its options.

- **Body**: `block(w, d, floors, roof)` makes a whole gabled house, ridge along x: `floors [{ h, stuff, frame, jet, jetSides: "flr", open: (side, length) => [openings], plinth, plinthHigh, quoins }]`, `roof { cover: [stuff, colour], thatch, rise, eave, verge, sag, hip, ... }`, or `{ flat: [stuff, colour], parapet, merlons, coping, drains }` for a flat roof, or `false` for none. It gives back `{ y, z, w, d, roof }`; `roof.at(z)` is the height of the slope, for dormers and chimneys. Sides: 0 front, 1 right, 2 back, 3 left.
- **Walls**: `sides(w, d, (length, side) => ...)`, `room(w, d, h, (length, side) => [openings], { lean })` (mind the order, `block` asks with the side first), `wall(w, h, { open, lean, taper })`, `gable(w, rise, { step })`, `quoins`, `band`, `foot(w, d, high, out, gap)` (battered; `gap` keeps it off the door), `buttress`, `rock`.
- **Round and sloping walls**: `roundWall(r, h, { top or prof, seg, arc, from, open: [{ a, y, w, h, arch, as }] })` for mill, minaret, apse, stair turret; `prism(n, r, h, (length, side) => [openings], { lean })` for many sides; `lean` on `wall`, `room` and the floors of `block`. All of them have true openings with cheeks. See below.
- **Timber**: `frame(w, h, { bays or posts, rails, brace: foot head cross arch down none, size, hex, open })`, `studs`, `jetty(w, j, { open, below, posts, brackets })`, `gableFrame`.
- **Openings** `{ x, y, w, h, arch, deep, as, ring }`: `door { dye, leaves, ajar, step }`, `window { mullion, transom, shutters: 1 painted 2 bare, stone, paper, sill }`, `slit`, `dark`, `none`. Also `rose`, `clock`, `lattice(w, h, { style: grid slant bars })`. Arches and rings: see below.
- **Roofs**: `roof(w, d, { rise, eave, verge, sag, hip: 0..1 or [left, right], flare, lift, ends: barge cope none, ridge: tile lead board none, ridgeStuff, ridgeHex, ridgeDye, ridgeSize, rafters, tall })` in the stuff in hand (`lift` raises the corners, on gables too; `flare` kicks the foot out: Asia; `rafters: true` shows them under lifted eaves). `thatch(w, d, { rise, hex, hip, ridge: a number })`, `turf(w, d, { rise, eave, verge, thick, hex, sag, log, ends, cross })`, `cone(r, rise, { sides, flare })`, `dome(r, rise, { plain, bulge })`, `rows(at, n, nu, { loop, sharp })` for a cover of your own form, `dormer`, `finial`.
- **South and east**: `column(h, r, { head: plain leaf block, base, slab })`, `arcade(w, h, n, { arch, spring, r, post, head, t, ring, ends: "pier", back })`, `brackets(w, j, h)` under the eaves, `merlons` (stepped teeth), `lattice`. Flat roofs: see `block`.
- **War**: `crenels`, `ringCrenels`, `corbels`, `hoarding`, `round(r, h, { stuff, trim, strings, slits: [[a, y, size]], slit: slot cross gun none, open, top: teeth cone none })`, `trapdoor`, `stairhead`, `brazier`, `stones`, `quiver`, `steps`.
- **Cloth**: `banner(w, h, { tail: swallow point square })`, `flag(h, l, { kind: flag pennon })`, `awning(w, d, drop, { poles, dye, hex })`, `shield(size, { round })`, `washing`, `twTent(p, r, h, { door, ropes, dye })`.
- **Yard**: `ground barrel crate sack basket stores stall heap rolls hay cart wheel woodpile logs planks bed wattle rail well trough bench table ladder butt rack anvil grindstone pell beehive horse hens bush rope`.

### Arches
`arch` is a name, with a number after a colon if you want another shape. Nobody should see a corner in them at eye level.

| arch | shape | number |
|---|---|---|
| `flat`, `round` | a low segment; a half round | how high against the width: `flat:0.1` |
| `point` | pointed, straight off the jambs | how high the arch is against its width: `point:1.1` a lancet, `point:0.65` squat |
| `four` | four-centred, late and low; Persian | the same, `four:0.6` |
| `ogee` | a point that bends outwards | the same |
| `horse` | horseshoe: `w` is its widest place, the jambs are narrower | how far the circle's middle stands over the springing, as a share of its radius: `horse:0.35` |
| `foil` | lobes, multifoil | how many: `foil:3`, `foil:7` |
| `disc`, `cross`, `key` | closed shapes: a round window (no sill), a cross slit, a round gun port with a slot | |

`ring: [stuff, colour, { size, out, n, hex2 }]` on an opening lays wedge stones round the arch; `hex2` colours every other one. A ring needs its `size` free on both sides, and it is not cut off at the edge of the wall.

### Round walls
```js
p.use('rubble', 0xa69c87), p.roundWall(1.0, 2.8, { top: 0.68, seg: 18, open: [
  { a: 0, y: 0, w: 0.62, h: 1.28, arch: 'round', as: 'door', dye: 1, ring: ['ashlar', 0xbfb49d, { size: 0.12 }] },
  { a: 0.75, y: 0.8, w: 0.34, h: 0.5, arch: 'round', as: 'window', stone: true }] })
```
`a` is the place on the round (0 front, `Mt` right) and stands for `x`. `prof: [[radius, y], ...]` gives a battered foot or a belly instead of `top`. `arc` and `from` draw a part only (apse: half a round). Keep a hand's breadth between openings side by side. The wall has no lid: put a `cone`, a `dome` or a floor on it. `round`, the war tower, stands on the same wall and takes the same `open`.

Slits: none, unless you list them. `slit: "slot"` is the plain one and fits every people and age; `"cross"` is western from the thirteenth century on; `"gun"` belongs to the last age only.

### Jetties
`block` tells the jetty what stands below, so no bracket hangs before a door or a window. If you call `jetty` yourself, give it `open` (the openings of the wall below) and `below` (how high that wall is).

### Arcades
Without `ring` the arches get voussoirs in the wall's own stone; `ring: false` leaves them out. The columns' capitals carry the springing: `spring` is the height of their top. Nothing stands out beyond `w`. `ends: "pier"` puts a stone pier at each end.

### Roofs that need a word
- A ridge is capped in the roof's own clay (tile, glaze), in sawn slate or boards (slate, shingle, board). `ridge: "lead"` is a grey roll.
- `turf` is a sheet as thick as a hand, with grass that hangs over an eave log; the log takes up about 0.1 beyond `eave`. `p.roof` with turf in hand and no hip gives the same.
- `dome` with `bulge: 1` swells to 1.4 of its radius over the foot: count that in the footprint, and give it a rise of about twice the radius.

If a part is missing, draw it in your own file under your own prefix. Do not change the kit while others build with it.

## 5. House rules

1. Nothing is painted on the ground. No discs, no emblems. *(Changed later by the owner: great roofs are dyed whole, by rank. See OWNER.md and `04tv-livery.js`.)*
2. Army colour on homes and small works is about a tenth of what is seen from above: banners, doors, shutters, an awning, shields, on a hall or a keep a ridge of glazed tiles. Test with two armies of one realm (`"team"` in the tools).
3. Chimneys go through roofs, eaves cast shade, jetties rest on brackets, doors fit a man.
4. Calm from afar. If something glitters or crawls at span 21.4, take it out of the far shape.
5. A yard has three to six things in it. They stay inside the footprint and off the middle of the door.
6. Three sorts of house must differ in outline or roof, not in colour alone.

## 6. Speed

*These were the first goals. The approved buildings of age 4 go above some of them (the houses of a realm have on average up to 1956 far and 9596 near). For new work the numbers in `bench/baseline.json` count.*

| | far | near | to build |
|---|---|---|---|
| house | 1200 triangles | 5000 | 3 ms |
| ordinary building | 2500 | 8000 | 4 ms |
| wall | 450 | 1200 | 1 ms |
| tower, gate | 1800 | 6000 | 4 ms |
| keep | 3800 | 10000 | 6 ms |
| hall | 6500 | 22000 | 10 ms |

One mesh and one material for a building, whatever it is made of; moving parts are one mesh more each. The far shape counts most: a town holds sixty of them, twice (shadows). The near shape is made when the camera comes below about span 15, or in a ride.

Vale town against an earlier version, 136 pieces and 600 men at 1920x1080, span 21.4, interleaved in one Chrome: five runs of 10 to 24 rounds gave 0.99, 1.05, 1.06, 1.07 and 1.08 of the old frame time; the old build against itself gave 0.98. Count on about 5 % more.

### Three things worth knowing

- `p.late(() => ...)` around the yard (barrels, hens, washing, carts): a building site then shows them only at the very end.
- `twins: true` in a book gives a realm six sorts of house instead of three (`o.v` 0 to 5). The Vale draws 3 to 5 as mirror images with other plaster and another roof.
- `thick` given to a tiled roof is the thickness of each tile, not of the roof. 0.12 there makes the rows stand out like saw teeth. Only thatch wants such a number.

## 7. Looking and measuring

One Chrome at a time. Pictures go to `shots/town/TAG/`.

| Command | Shows |
|---|---|
| `node tools/town/look.mjs TAG '{"realm":"dune","kinds":["house:0","house:1","house:2"],"ages":[1,2,3,4],"spans":[24,13],"near":8,"eye":true}'` | chosen kinds in rows, one row for each age, soldiers beside them; `"tower+bombard"` for a fitting |
| `node tools/town/gallery.mjs TAG dune,jade 3 src 24` | all kinds of whole realms |
| `node tools/town/town.mjs TAG '{"realm":"dune","age":3}'` | a walled town by day and at dusk, spans 24, 21.4, 13, 8, and through a man's eyes in four places |
| `node tools/town/states.mjs TAG '{"realm":"dune","age":3}'` | rising, burning, falling, ruin, ghost, joins of walls and gates, garrison and ladders, fog |
| `node tools/town/kit.mjs TAG '{"rows":["round","arches"],"near":true}'` | the kit. `near` a few parts to a picture, `eye` each part through a man's eyes (`side`, `away`), `far` the plain shapes, `only` parts with that word in the name |
| `node tools/town/sizes.mjs dune` | reach, height, triangles, build time, broken numbers |
| `node tools/town/speed.mjs OLD.html NEW.html '{"realm":"dune","rounds":24}'` | frame time old against new, taken by turns. Both are debug builds: `python tools/build.py OUT.html --debug --src DIR`. Trust the paired ratio, not one run: on a busy PC a single run is wrong by 10 percent |
| `node tools/check.mjs src 60` | the simulation. Hash of the first line today: `cb850c402a`. Shapes may never change it |

Before you call a realm done: all four ages at span 21.4 by day and at dusk, every door at eye level, `states` for tower, keep, wall and gate, two teams side by side, `sizes` without a broken number, the hash.
