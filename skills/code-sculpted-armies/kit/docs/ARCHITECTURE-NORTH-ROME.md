# Parts of the North and of Rome

`src/04tk-a.js` adds words to the pen of `docs/ARCHITECTURE.md`, made for the books of Skeld (`src/04tr-fjord.js`) and Rome (`src/04tr-rome.js`). Every word begins with `twa`. The comment over each part explains its options; the examples here are drawn by

`node tools/town/shared.mjs TAG '{"doc":"docs/ARCHITECTURE-NORTH-ROME.md","rows":["north"],"realm":"fjord","dye":"#b3342c"}'`

## North

```js draw 3.8 boat-shaped house, turf walls and roof
p.twaShip(3.2, 1.9, { kind: "turf", h: 1.15, open: (k) => k === 0 ? [{ x: -0.5, y: 0, w: 0.62, h: 1.1, as: "door", dye: 1 }] : [], roof: { cover: ["turf", 0x767b43], tan: 1.0, beast: 0.8 } });
```

```js draw 3.8 staves, shingles, leaning posts
p.twaShip(3.2, 1.8, { h: 1.25, rake: true, foot: ["rubble", 0x98917f, 0.16], open: (k) => k === 0 ? [{ x: 0.5, y: 0, w: 0.62, h: 1.18, as: "door", dye: 1 }, { x: -0.7, y: 0.6, w: 0.34, h: 0.3, as: "window", shutters: 2 }] : [], roof: { cover: ["shingle", 0x75675a], tan: 1.2, beast: 1, sweep: 0.12, comb: true } });
```

```js draw 3.4 straw
p.twaShip(2.8, 1.7, { h: 1.1, wall: ["plaster", 0xbfae88], open: (k) => k === 1 ? [{ x: 0, y: 0, w: 0.6, h: 1.05, as: "door", hex: 0x6a533c }] : [], roof: { cover: ["thatch", 0x9a8a62], tan: 1.15, cross: 0.25 } });
```

```js draw 3.0 trunks, notched
p.twaLogRoom(2.2, 1.6, 1.4, (l, k) => k === 0 ? [{ x: -0.4, y: 0, w: 0.62, h: 1.2, as: "door", dye: 1 }, { x: 0.5, y: 0.6, w: 0.36, h: 0.32, as: "window" }] : [], {}), p.at(0, 1.4, 0, () => p.twaKeel(2.2, () => 0.8, { cover: ["board", 0x7d6d59], tan: 0.8, eave: 0.24 }));
```

```js draw 2.6 staves between round posts
p.sides(2.0, 1.4, (l, k) => p.twaStaves(l, 1.6, { bows: true, open: k ? [] : [{ x: 0, y: 0, w: 0.64, h: 1.24, as: "door", arch: "round", dye: 1 }] }));
```

## Yard

```js draw 2.2 beasts
p.use("oak", 0x4a3d32), p.at(-0.4, 0.2, 0, () => p.twaBeast(1.6)), p.at(0.5, 0.2, 0, () => p.twaCurl(1.6));
```

```js draw 3.0 boat
p.twaBoat(2.6, { beast: 0.7, dye: 0.8 });
```

```js draw 2.6 booth
p.twaBooth(1.5, 1.3, 1.35, { beast: 0.6 });
```

```js draw 2.2 fish rack
p.twaFish(1.6);
```

```js draw 2.4 hay on poles
p.twaHesje(2.0);
```

```js draw 1.6 rune stone
p.twaRune(1.3);
```

```js draw 2.2 louvre on a ridge
p.use("shingle", 0x75675a), p.roof(1.8, 1.4, { rise: 0.9 }), p.twaLouver(0.95);
```

## Rome

```js draw 2.8 pediment on a portico
p.at(0, 0, -0.5, () => { p.use("plaster", 0xdccfb2), p.wall(2.2, 1.6), p.twaPortico(2.2, 0.7, 1.6, { cover: false, head: "leaf" }); }), p.at(0, 1.6, 0.2, () => p.twaPediment(2.2, 0.55, { mark: true, balls: true }));
```

```js draw 3.2 portico with a roof of tiles
p.use("plaster", 0xdccfb2), p.wall(2.6, 1.9), p.twaPortico(2.6, 0.7, 1.35, {});
```

```js draw 2.4 apse
p.at(0, 0, -0.3, () => p.twaApse(0.85, 1.7, { bands: [["ashlar", 0xcdc2a8, 0.36], ["brick", 0xa9694d, 0.14]] }));
```

```js draw 3.4 barrel vault
p.sides(2.6, 1.6, (l) => p.tkWall(l, 1.1, { bands: [["ashlar", 0xcdc2a8, 0.36], ["brick", 0xa9694d, 0.14]] })), p.at(0, 1.1, 0, () => p.twaVault(2.6, 1.6, 0.8));
```

```js draw 3.6 four wings round a court
p.twaCourt(2.8, 2.7, 0.85, 1.35, { bands: [["plaster", 0xa65f48, 0.42], ["plaster", 0xdccfb2, 9]], open: (l, k) => k ? [] : [{ x: 0, y: 0, w: 0.64, h: 1.2, as: "door", dye: 1, deep: 0.12 }] });
```

```js draw 3.0 dome of lead, dome of tiles
p.at(-0.75, 0, 0, () => p.tkDrum(8, 0.55, 0.6, { top: (q) => q.twaDome(0.6, 0.5, { lead: true, cross: 0.4 }) })), p.at(0.75, 0, 0, () => p.tkDrum(8, 0.55, 0.6, { top: (q) => q.twaDome(0.6, 0.5, { cross: 0.4 }) }));
```

```js draw 3.6 jars, olive, vines
p.at(-1.2, 0, 0, () => p.twaJars(5)), p.at(0, 0, 0, () => p.twaOlive(1.7)), p.at(1.3, 0, 0, () => p.twaVines(1.4));
```

```js draw 3.4 long shields, smoke pipe, pergola leaves, still water
p.at(-1.2, 0.5, 0, () => p.twaOval(0.8)), p.at(-0.4, 0.1, 0, () => p.twaPot(0.6)), p.at(0.4, 0.3, 0, () => p.twaCrown(0.24, 0x8aa552, 0.6)), p.at(1.2, 0, 0, () => { p.use("ashlar", 0xcdc2a8), p.box(0, 0, 0, 0.6, 0.2, 0.6, "lrfb"), p.at(0, 0.16, 0, () => p.twaWater(0.52, 0.52)); });
```
