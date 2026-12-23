# Parts that several realms share

`src/04tc-shared.js` adds words to the pen of `docs/ARCHITECTURE.md`. Read that page first: lengths, two levels of detail, what must not move. Every word here begins with `tk`, so it cannot collide with the kit or with yours.

The examples below are not only text: `node tools/town/shared.mjs TAG` reads them from this page and draws each of them beside soldiers, from above and at eye level (`shots/town/TAG/`). What you see there is what you get when you copy the lines. Change an example and draw again; that is the quickest way to try options. `'{"rows":["roofs"],"far":true}'` shows the plain shapes, `"time":200` the night, `"span":21.4,"exact":true` the height of play, `"tris":true` counts triangles and milliseconds. `ROW.jpg` is from above, `ROW-1.jpg` and so on each part from the height of a man's eyes (`side`, `away`, `high`, `look` move the eye).

## Roofs

`p.tkRoof(w, d, options)` stands on the wall head like `p.roof`, ridge along x, in the stuff in hand. One word covers three forms: `skirt: 0.5` hip-and-gable (irimoya, xieshan), `skirt: 0` plain gable, `skirt: 1` full hip.

| Option | Meaning | If left out |
|---|---|---|
| `rise`, `eave`, `verge` | height of the ridge, how far eaves and gable edge stand out | d / 2, 0.34, 0.15 |
| `curve` | hollow of the slope, 0 straight | 0.38 (straw 0.12) |
| `lift`, `bow`, `sag` | corners rise, ends of the ridge rise, middle hangs | 0.16, 0, 0 |
| `style` | `tube` round tiles with end tiles; `pan` short tapering tiles of the south; `rows` slate and shingle; `thatch` | tile, glaze: tube; thatch: thatch; else rows |
| `pitch`, `tall` | distance of the tile rows, height of a course | 0.155 (pan 0.165), 0.17 |
| `ridge` `[stuff, hex, {dye}]`, `ridgeHigh`, `ridgeWide` | the built-up ridge; a dyed glaze here is the right place for army colour | the cover, darker; 0.17, 0.15 |
| `ends`, `endSize`, `beasts` | `owl` `fish` `oni` `horn` on the ridge ends; small beasts on the corner ridges | none, 0.29, 0 |
| `gable`, `timber`, `bargeHex`, `bargeDye`, `bargeHigh`, `pendant` | gable wall, its timbers, the boards along the edge, the carving at the point | lime plaster, timbers, oak, 0, 0.13, yes |
| `cross` | crossed logs on a ridge of straw | 0 |
| `under`, `rafters`, `fascia`, `hips`, `descend` | boards below, rafters, edge board, corner ridges, ridges beside the gable; `false` leaves them out | drawn |

It gives back `{ top, left, right, X, Z, at(z) }` like `p.roof`.

```js draw 3.4 hip-and-gable, tube tiles, owl tails
p.use("tile", 0x65625b, { dye: 0.08 }), p.at(0, 1.1, 0, () => p.tkRoof(2.3, 1.6, { rise: 1.05, ends: "owl", beasts: 3, lift: 0.2 }));
```

```js draw 3.4 the same on a house, bark shingles
p.use("plaster", 0xd9cfba), p.room(2.3, 1.6, 1.2), p.use("shingle", 0x6c5b49), p.at(0, 1.2, 0, () => p.tkRoof(2.3, 1.6, { rise: 0.95, ridge: ["tile", 0x4c5054], ends: "oni", endSize: 0.26 }));
```

```js draw 3.4 thatch with crossed logs
p.use("mud", 0xb09a78), p.room(2.2, 1.5, 1.0), p.use("thatch", 0x8f7c58), p.at(0, 1.0, 0, () => p.tkRoof(2.2, 1.5, { rise: 1.25, skirt: 0.62, eave: 0.3, cross: 5 }));
```

```js draw 3.0 plain gable, pan tiles of the south
p.use("plaster", 0xe0d6bf), p.room(2.2, 1.5, 1.2), p.use("tile", 0x9c6b4e, { dye: 0.06 }), p.at(0, 1.2, 0, () => p.tkRoof(2.2, 1.5, { skirt: 0, style: "pan", rise: 0.5, eave: 0.2, curve: 0, timber: false, gable: ["plaster", 0xe0d6bf], pendant: false, bargeHigh: 0.07 }));
```

```js draw 3.0 full hip, pan tiles
p.use("ashlar", 0xc6b896), p.room(2.2, 1.6, 1.2), p.use("tile", 0x9a644a, { dye: 0.06 }), p.at(0, 1.2, 0, () => p.tkRoof(2.2, 1.6, { skirt: 1, style: "pan", rise: 0.55, eave: 0.22, curve: 0, lift: 0 }));
```

## Stacked

`p.tkSkirt(w, d, { out, fall, sides, inset })` is a skirt of roof round a wall w by d: its upper edge meets the wall at y 0. `p.tkSkirtRing(n, r, ...)` does it for n sides, `p.tkPent(w, { out, fall })` is a lean-to on one wall. `p.tkPointed(n, r, rise, { tip: "ball" "spire" "lead" "none" })` is the pointed roof over n sides. All take the options of `tkRoof` for tiles, lift, ridges and eaves.

`p.tkStack(levels, options)` puts storeys one on the other and works out the skirts by itself. `levels`: `{ w, d, h, stuff, bands, open: (side, length) => [...], frame, posts: [stuff, hex, options, thickness], more: (side, length) => ... }`, or `n, r` in place of `w, d`. A storey stands behind the skirt of the one below: give it about 0.35 more height than you want to see. Options: `cover` of all roofs, `skirt` for the skirts, `roof` for the last one (or a function, or `false`), `brackets` for bracket sets under every eave.

```js draw 3.4 two storeys, white over dark boards
const win = (k, n) => k === 0 ? [-0.6, 0, 0.6].slice(0, n).map((x) => ({ x: n < 3 ? x + 0.3 : x, y: 0.62, w: 0.36, h: 0.4, as: "window", mullion: 3, paper: 0x8a8272, deep: 0.06, sill: false })) : [];
p.tkStack([{ w: 2.4, d: 1.9, h: 1.3, bands: [["board", 0x40372f, 0.55], ["plaster", 0xe2dccb, 1]], open: (k) => win(k, 3) }, { w: 1.6, d: 1.2, h: 1.3, stuff: ["plaster", 0xe2dccb], open: (k) => win(k, 2) }],
  { cover: ["tile", 0x5d5b56, { dye: 0.08 }], skirt: { out: 0.36, fall: 0.62 }, roof: { rise: 0.75, ends: "fish", endSize: 0.3, bargeHex: 0xd9d2c0 } });
```

```js draw 2.8 pagoda, eight sides, brackets
const door = (k) => k % 2 ? [] : [{ x: 0, y: 0.32, w: 0.28, h: 0.46, arch: "round", as: "dark", deep: 0.06 }];
p.tkStack([0.8, 0.68, 0.56].map((r) => ({ n: 8, r, h: 1.25, stuff: ["plaster", 0xd6c7a8], open: door, posts: ["lacquer", 0x7d3024, {}, 0.09] })), { cover: ["tile", 0x67645b, { dye: 0.08 }], skirt: { out: 0.3, fall: 0.34, lift: 0.12 }, brackets: { gap: 0.5, out: 0.16, high: 0.2, tiers: 1 }, roof: { rise: 0.6, tip: "spire" } });
```

```js draw 2.6 lean-to over a shop front
p.use("plaster", 0xd9cfba), p.box(0, 0, -0.2, 2.0, 1.9, 0.4), p.use("tile", 0x65625b, { dye: 0.08 }), p.at(0, 1.6, 0, () => p.tkPent(2.0, { out: 0.55, fall: 0.3 }));
```

```js draw 2.6 pointed roof, six sides
p.tkSides(6, 0.7, (l) => { p.use("lacquer", 0x7d3024), p.box(l / 2 - 0.04, 0, -0.06, 0.09, 1.2, 0.09, "lrfb"), p.box(0, 1.1, -0.05, l, 0.1, 0.07, "lrfbu"); }), p.use("glaze", 0x5d7a4a), p.at(0, 1.2, 0, () => p.tkPointed(6, 0.7, 0.7, { lift: 0.18 }));
```

## Walls

`p.tkWall(w, h, { open, bands })` is `p.wall` with more arches and with a wall laid in two materials. Openings are the same list. `arch`: `round flat point four ogee horse lobes`. `bands: [[stuff, hex, height, options], ...]` from the ground up, repeated to the top; a last band higher than the wall fills the rest (dark boards below, white plaster above).

`p.tkSides(n, r, (length, side) => ...)` goes round n equal sides, r from the middle to a side; `p.tkBody(n, r, h, (length, side) => [openings], { bands, posts, foot, cap, trim, deck })` builds them. `p.tkRing(n, r, y, high, out, { slope })` is a moulding round them, n 0 for a round one.

```js draw 4.4 arches: round, point, four, ogee, horse, lobes
["round", "point", "four", "ogee", "horse", "lobes"].forEach((arch, i) => p.at(i * 0.72 - 1.8, 0, 0, () => { p.use("ashlar", 0xc0b496), p.tkWall(0.72, 1.7, { open: [{ x: 0, y: 0, w: 0.5, h: 1.3, arch, as: "dark", deep: 0.2 }] }); }));
```

```js draw 3.0 stone and brick in bands
p.sides(2.4, 1.2, (w, k) => p.tkWall(w, 1.9, { bands: [["ashlar", 0xcfc3a4, 0.24], ["brick", 0xa0634a, 0.14]], open: k ? [] : [{ x: -0.55, y: 0, w: 0.62, h: 1.3, arch: "round", as: "door", dye: 1 }, { x: 0.55, y: 0.65, w: 0.44, h: 0.8, arch: "round", as: "window", stone: true }] }));
```

```js draw 2.4 body of eight sides
p.use("brick", 0xa8694c), p.tkBody(8, 0.8, 2.0, (l, k) => k % 2 ? [] : [{ x: 0, y: 0.9, w: 0.3, h: 0.62, arch: "point", as: "window", stone: true, deep: 0.1, sill: false }], { posts: ["ashlar", 0xc8bda4, 0.12], foot: [0.3, 0.08], cap: [0.16, 0.08], trim: ["ashlar", 0xc8bda4], deck: ["cobble", 0x9d9482] });
```

## Arches

`p.tkFrame(w, h, { arch, t, out, stones: [a, b], legs, key })` raises a frame round an opening of the same w, h and arch; with two stuffs its stones take turns. `p.tkBlind(w, h, n, { arch, out, t, post: "strip" "shaft", back: [stuff, hex], cross })` lays a row of blind arches on a wall; `cross: true` lets them interlace. `p.tkPanel(w, h, { size, colours, pattern: "check" "bands" "mixed" "star", frame })` is a field of small glazed tiles; a `back` of glaze is laid the same way. `as: "tkNiche"` fills an opening with a round-backed niche under a shell: `{ hollow, ribs, figure: true, stuff }`.

```js draw 2.6 frame of two stones; niche with a figure
p.use("plaster", 0xdccfb0), p.tkWall(2.4, 1.9, { open: [{ x: -0.55, y: 0, w: 0.6, h: 1.3, arch: "horse", as: "door", hex: 0x5c4431 }, { x: 0.6, y: 0.5, w: 0.44, h: 0.95, arch: "round", deep: 0.03, as: "tkNiche", figure: true }] });
p.use("ashlar", 0xcfc3a4), p.at(-0.55, 0, 0, () => p.tkFrame(0.6, 1.3, { arch: "horse", t: 0.13, stones: [["ashlar", 0xd2c6a8], ["brick", 0xa0583f]] })), p.at(0.6, 0.5, 0, () => p.tkFrame(0.44, 0.95, { t: 0.07, legs: true }));
```

```js draw 2.8 blind arches with a tiled back
p.use("mud", 0xc2a47a), p.box(0, 0, -0.2, 2.6, 1.7, 0.4), p.use("brick", 0xb78a5e), p.at(0, 0.35, 0, () => p.tkBlind(2.5, 1.1, 5, { arch: "four", back: ["glaze", 0x3e7f86], post: "shaft" }));
```

```js draw 2.8 panels of glazed tile
p.use("plaster", 0xe0d6bf), p.box(0, 0, -0.2, 2.6, 1.5, 0.4), p.at(-0.65, 0.12, 0, () => p.tkPanel(1.1, 0.6, { colours: [0x3e6f8e, 0xd8d0b8], frame: ["brick", 0xa8694c] })), p.at(0.65, 0.12, 0, () => p.tkPanel(1.1, 1.1, { pattern: "star", colours: [0x2f6a72, 0xc9a24a] }));
```

```js draw 2.8 interlaced arches in brick
p.use("brick", 0xa8694c), p.box(0, 0, -0.2, 2.6, 1.7, 0.4), p.use("brick", 0xb87a58), p.at(0, 0.45, 0, () => p.tkBlind(2.5, 1.0, 7, { cross: true, t: 0.06 }));
```

## Galleries

`p.tkRail(w, h, { style: "bars" "cross" "fret" "board" "stone" "turned", hex, dye, post })` stands along x. `p.tkBalcony(w, out, { under: "beam" "stone" "none", rail, floor, roof: { h, cover } })` hangs on a wall, its floor at y 0. `p.tkGallery(n, r, out, { under, rail })` goes round a tower, n 0 for a round one. `p.tkVeranda(w, d, h, { floor, posts, post: [stuff, hex, thickness], round, rail: { gap }, cover, roof, steps })` stands before a wall at z 0.

```js draw 3.6 rails: bars, cross, fret, turned, stone
["bars", "cross", "fret", "turned", "stone"].forEach((style, i) => p.at(i % 2 ? 0.9 : -0.9, 0, i * 0.42 - 1, () => p.tkRail(1.6, 0.5, { style })));
```

```js draw 2.6 balcony with a roof, balcony on stone
p.use("plaster", 0xe0d6bf), p.box(0, 0, -0.2, 2.5, 2.7, 0.4), p.at(-0.55, 1.15, 0, () => p.tkBalcony(1.2, 0.42, { rail: { style: "turned" }, roof: { h: 1.1, cover: ["tile", 0xa8603f] } })), p.at(0.75, 1.15, 0, () => p.tkBalcony(0.8, 0.34, { under: "stone", floor: ["ashlar", 0xbdb29c], rail: { stuff: "iron", hex: 0x3a3d40 } }));
```

```js draw 2.0 gallery round a tower
p.use("brick", 0xb78a5e), p.turn([[0.42, 0], [0.36, 2.0]], 14), p.at(0, 2.0, 0, () => { p.tkGallery(0, 0.36, 0.26, { rail: { style: "bars", hex: 0x6a5138 } }), p.use("brick", 0xb78a5e), p.turn([[0.28, 0], [0.26, 0.8]], 12), p.use("glaze", 0x3e7f86), p.at(0, 0.8, 0, () => p.dome(0.28, 0.34, { plain: true })); });
```

```js draw 2.8 veranda
p.use("plaster", 0xd9cfba), p.box(0, 0, -0.2, 2.6, 2.1, 0.4), p.tkVeranda(2.4, 0.7, 1.25, { rail: { style: "cross", gap: 0.8 }, cover: ["shingle", 0x7d6d5a] });
```

## Drums

`p.tkDrum(n, r, h, { window, every, shafts, stones, bands, trim, dome: { rise, stuff, plain } })` is the windowed foot of a dome; `top: (p) => ...` puts anything else on it. `p.tkCupola(n, r, h, { fill: "window" "lattice" "open", body, cover, bell, dome })` is the small house of light on a ridge. `p.tkLantern({ kind: "paper" "box" "iron" "brass" "stone", s, hang, dye })` hangs from the pen's place; its light burns at night.

```js draw 2.6 drum with twelve windows
p.use("brick", 0xb0705a), p.tkDrum(12, 0.95, 0.85, { stones: [["ashlar", 0xd2c6a8], ["brick", 0xa0583f]], dome: { rise: 0.75, stuff: ["tile", 0xa65a3c] } });
```

```js draw 2.4 lanterns of a roof: window, open with a bell
p.at(-0.55, 0, 0, () => p.tkCupola(8, 0.32, 0.8, { cover: ["slate", 0x656a69] })), p.at(0.55, 0, 0, () => p.tkCupola(4, 0.3, 0.85, { fill: "open", bell: true, cover: ["shingle", 0x7d6d5a] }));
```

```js draw 3.0 lanterns: paper, box, iron, brass, stone
p.use("oak", 0x5a4632), p.beam([-1.3, 1.75, 0], [0.75, 1.75, 0], 0.07), p.box(-1.3, 0, 0, 0.08, 1.75, 0.08), p.box(0.75, 0, 0, 0.08, 1.75, 0.08);
["paper", "box", "iron", "brass"].forEach((kind, i) => p.at(-1.0 + i * 0.5, 1.72, 0, () => p.tkLantern({ kind, tassel: true }))), p.at(1.2, 0, 0, () => p.tkLantern({ kind: "stone" }));
```

## East

`p.tkBrackets(w, out, high, { tiers, gap, hex, hex2, ring })` stands on a wall head and carries the eaves `out` before the wall; `ring: 8` on a body of eight sides builds each corner set once and turns it to the corner (`tkStack` does this by itself). `p.tkTiles(w, deep, rise, { style })` lays tile rows on a flat slope of your own. `p.tkBase(w, d, h, out, { size, stuff, corner, coping, floor, stair, stairAt })` is the curved foot of a castle in fitted stone; the new stuff `drystone` (stone without lime, 0x98938a) is also good for terraces and field walls.

```js draw 2.8 brackets, two tiers and three
p.use("plaster", 0xd9cfba), p.box(0, 0, -0.3, 2.5, 1.2, 0.6), p.at(-0.65, 1.2, 0, () => p.tkBrackets(1.1, 0.3, 0.4)), p.at(0.65, 1.2, 0, () => p.tkBrackets(1.1, 0.42, 0.55, { tiers: 3, hex: 0x7a4a2c, hex2: 0x5a4632 }));
```

```js draw 4.2 castle base with a stair
p.tkBase(2.6, 2.0, 1.3, 0.55, { stair: 0.8 });
```

```js draw 2.6 tiles on a slope: tube, pan
p.use("tile", 0x65625b, { dye: 0.08 }), p.at(-0.6, 0.3, 0.4, () => p.tkTiles(1.1, 0.9, 0.7)), p.use("tile", 0x9c6b4e, { dye: 0.06 }), p.at(0.6, 0.3, 0.4, () => p.tkTiles(1.1, 0.9, 0.7, { style: "pan" }));
```

## Cloth

`p.tkShields(w, { r, n, colours })` hangs round shields side by side, half of every field in the army's dye. `p.tkCurtain(w, h, { n, dye, mark, rimHex })` is the split curtain of a shop or bath. `p.tkSail([[x, y, z], ...], { sag, dye, stripes, mat, poles: [2, 3] })` spreads a sheet between three or four points. `p.tkStreamer(h, w, { turn, plain })` is the tall narrow banner of the east.

```js draw 2.8 shields on a hall
p.use("board", 0x6a543f), p.box(0, 0, -0.2, 2.6, 1.6, 0.4), p.at(0, 1.05, 0, () => p.tkShields(2.4));
```

```js draw 1.6 door curtain
p.use("plaster", 0xd9cfba), p.at(0, 0, 0, () => p.tkWall(1.5, 1.8, { open: [{ x: 0, y: 0, w: 0.8, h: 1.35, as: "dark", deep: 0.2 }] })), p.at(0, 1.38, 0.03, () => p.tkCurtain(0.8, 0.62, { mark: true }));
```

```js draw 3.4 shade sails: cloth, reed mat
p.tkSail([[-1.6, 1.5, -0.6], [-0.2, 1.5, -0.6], [-0.2, 1.3, 0.6], [-1.6, 1.3, 0.6]], { stripes: 5, poles: [0, 1, 2, 3] }), p.tkSail([[0.3, 1.5, -0.5], [1.5, 1.4, -0.5], [0.9, 1.2, 0.7]], { mat: true, poles: [0, 1, 2] });
```

```js draw 1.8 tall banners
p.at(-0.5, 0, 0, () => p.tkStreamer(2.6)), p.at(0.25, 0, 0, () => p.tkStreamer(2.3, 0.3, { plain: true }));
```

## Garden

Each stands at y 0 round its own middle. Keep them few, and off doors and the middle of a yard.

```js draw 2.2 palm
p.tkPalm(2.6);
```

```js draw 1.4 bamboo
p.tkBamboo(0.8, 0.4, 2.2);
```

```js draw 1.1 cypress
p.tkCypress(2.8, 0.32);
```

```js draw 1.0 fig in a tub
p.tkFig(1.25);
```

```js draw 1.0 orange tree
p.tkFig(1.6, { bare: true, fruit: 0xd8862c, hex: 0x55713a });
```

```js draw 1.6 small pine
p.tkPine(1.7, { turn: 0 });
```

## What they cost

Triangles near / far, measured on the examples above. The budgets of `docs/ARCHITECTURE.md` hold for the whole building, so look here before you put three of something on a house.

| Part | near / far | Part | near / far |
|---|---|---|---|
| hip-and-gable 2.3 by 1.6, tube tiles | 4800 / 580 | drum of 12 windows with a tiled dome | 4900 / 1600 |
| the same in shingles | 2700 / 450 | small lantern house on a ridge | 1300 / 400 |
| straw | 1700 / 470 | gallery round a tower | 1900 / 750 |
| pan tiles, gable or hip | 1700 / 90 | balcony, veranda | 650 / 280 |
| skirt round 8 sides | 2400 / 380 | brackets, one wall | 420 / 40 |
| two storeys with both roofs | 7400 / 1140 | castle base with stair | 860 / 210 |
| pagoda, 3 storeys of 8 sides | 11300 / 2500 | palm, bamboo, pine, fig | 900 to 2400 / 80 to 260 |

- The pagoda is over the budget of a tower (6000 / 1800) and a little over that of a keep near by. Measured ways down: six sides alone 10600 / 2100; six sides, `rafters: false` and no brackets 7200 / 1700; the same with `style: "rows"` 4400 / 1700, which fits a tower. Keep the full one for a wonder or a temple.
- Tube tiles are dear only near by: the roof of 2.3 by 1.6 is 4200 / 410 in tubes and 2550 / 410 with `style: "rows"`. Rows are right for sheds and houses of the first ages.

## Good to know

- Grey tile leans to the army's hue and turns navy under blue. Take a warm grey and `{ dye: 0.08 }` or less, as in the examples.
- A round or ringed dome needs the mended `p.dome` of `04ta-parts.js` (rows that close round). With the older one the far shape of `tkDrum` shows a square dome.
- From afar a tiled panel is one plain colour, a mean of its `colours`. Two colours far apart (blue and white) turn pale there.
- Shields, sails and tall banners are loud in the army's colour. One of them on a building is enough.
- Trees by a wall: a palm needs 0.9 of free air round its crown, bamboo 0.4.
