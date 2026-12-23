  // ===== How Japan builds: houses and hall =====
  // Sengoku, 15th and 16th century. Farm: straw and earth walls. Town: long boards held down by stones, then tile and lime. Castle: a dry stone foot, black boards or white lime, a tower that begins as a look-out box on a roof.
  // Told by its shapes: straw with crossed logs, hip-and-gable roofs, the leaning stone foot, storeys that shrink, paper doors behind a veranda, tall narrow banners.
  twRoofOf.japan = [["thatch", 0x9c8860], ["shingle", 0x7b6651], ["tile", 0x6c665a], ["tile", 0x5e594f]];
  var twCjLime = ["plaster", twCj.lime], twCjEarth = ["plaster", twCj.earth], twCjBoard = ["board", 0x8a745a];
  // One storey, w by d and h high: posts and beams, no slanting brace anywhere, boards along the foot (skirt)
  function twCjFloor(p, w, d, h, o = {}) {
    const open = o.open || (() => []), size = o.size || 0.07;
    p.block(w, d, [{ h, stuff: o.stuff || twCjEarth, open, frame: o.frame === false ? null : { rails: o.rails || [h * 0.56], brace: "none", size, hex: o.hex || twCj.wood, bays: o.bays || Math.max(2, Math.round(w / 0.62)) }, frameSide: (k) => k % 2 ? { bays: Math.max(2, Math.round(d / 0.62)) } : {}, more: (k, len) => { o.skirt && p.twCSkirt(len, o.skirt, open(k, len), o.skirtHex); o.more?.(k, len); } }], false);
  }
  function twCjStraw(p, w, d, rise, o = {}) { p.use("thatch", o.hex || twCj.straw, { vary: 0 }); return p.tkRoof(w, d, { skirt: 0.55, rise, eave: 0.24, thick: 0.19, curve: 0.10, woodHex: 0x6a5640, gable: ["thatch", 0x7f6d4c], timber: false, ridge: ["thatch", 0x7d6c4b, { vary: 0 }], ridgeWide: 0.30, ridgeHigh: 0.12, bargeHex: 0x6a5640, ...o }); }
  function twCjBark(p, w, d, rise, o = {}) { p.use("shingle", o.hex || twCj.bark, { dye: 0.05 }); return p.tkRoof(w, d, { skirt: 0.5, rise, eave: 0.32, curve: 0.42, lift: 0.10, tall: 0.12, ridge: ["tile", twCj.dark, { dye: 0.05 }], ridgeHigh: 0.12, ridgeWide: 0.13, ends: p.far ? "none" : "oni", endSize: 0.18, gable: twCjBoard, woodHex: twCj.wood, ...o }); }
  function twCjTile(p, w, d, rise, o = {}) { p.use("tile", o.hex || twCj.tile, { dye: 0.06 }); return p.tkRoof(w, d, { skirt: 0.5, rise, eave: 0.30, curve: 0.36, lift: 0.11, pitch: 0.24, tall: 0.22, ridgeHigh: 0.14, ridgeWide: 0.13, ends: p.far ? "none" : "oni", endSize: 0.2, gable: twCjLime, woodHex: twCj.wood, ...o }); }
  var twCjDoor = (x, w = 0.64, h = 1.24, o = {}) => ({ x, y: 0, w, h, deep: 0.09, as: "twCSlide", ...o }), twCjPaper = (x, w, h = 0.98, o = {}) => ({ x, y: 0.26, w, h, deep: 0.09, as: "twCShoji", ...o }), twCjBars = (x, y, w, h, o = {}) => ({ x, y, w, h, deep: 0.07, as: "twCBars", ...o });
  // The back of a house: barred windows set high and small, at places along the wall
  var twCjRear = (at, y = 0.66, w = 0.46, h = 0.34, o = {}) => at.map((x) => twCjBars(x, y, w, h, o));
  // Cloth before a door, in the colour of the army
  function twCjNoren(p, x, y, z, w, h = 0.42, o = {}) { p.at(x, y, z, () => p.tkCurtain(w, h, { n: Math.max(2, Math.round(w / 0.24)), dye: 0.92, ...o })); }

  function twCjFarm(p, a) {
    if (a === 1) {
      p.at(0.05, 0, -0.32, () => { twCjFloor(p, 2.1, 1.42, 1.42, { rails: [0.62], open: (k) => k === 0 ? [twCjDoor(0.42, 0.66, 1.2, { ajar: 0.45 }), twCjBars(-0.45, 0.5, 0.62, 0.42)] : k === 1 ? [twCjBars(0, 0.55, 0.5, 0.36)] : k === 2 ? twCjRear([-0.35]) : [] }), p.at(0, 1.42, 0, () => { const R = twCjStraw(p, 2.1, 1.42, 1.12, { cross: 4 }); p.smoke(0.55, R.top, 0); }); });
      p.at(-1.02, 0, 0.82, 0.12, () => p.twCDyed(0.72, 1.18)), p.at(1.2, 0, 0.66, () => p.woodpile(0.5, 0.36)), p.at(0.95, 0, 1.12, () => p.twCTub(0.16, 0.24)), p.hens([[0.1, 0.95], [-0.25, 1.2]]);
    } else if (a === 2) {
      p.at(-0.05, 0, -0.42, () => { twCjFloor(p, 2.25, 1.36, 1.62, { rails: [1.36], stuff: ["plaster", 0xc0aa82], open: (k) => k === 0 ? [twCjDoor(0.72, 0.62, 1.26, { ajar: 0.35 }), twCjPaper(-0.42, 1.24, 1.0, { open: 1 })] : k === 1 ? [twCjBars(0, 0.6, 0.6, 0.42)] : k === 2 ? twCjRear([-0.56, 0.56]) : [], skirt: 0.24, skirtHex: 0x5b4b3b }), p.at(0, 1.62, 0, () => { const R = twCjStraw(p, 2.25, 1.36, 1.22, { cross: 5, eave: 0.2 }); p.smoke(-0.4, R.top, 0); });
        p.at(-0.42, 0, 0.68, () => p.tkVeranda(1.34, 0.40, 1.02, { posts: 2, post: ["oak", twCj.wood, 0.065], cover: false, steps: true, brace: false })), p.at(0, 1.40, 0.69, () => { p.use("shingle", twCj.board, { dye: 0.05 }), p.tkPent(2.3, { out: 0.62, fall: 0.18, curve: 0, tall: 0.2, seal: false }); }), p.use("oak", twCj.wood), p.box(1.04, 0, 1.12, 0.07, 1.2, 0.07, "lrfb"); });
      p.at(1.22, 0, 1.0, () => p.twCTub(0.17, 0.26)), p.at(-1.24, 0, 1.12, () => p.tkStreamer(2.1, 0.30, { turn: 0.5 })), p.at(1.28, 0, -0.5, Mt, () => p.woodpile(0.8, 0.5)), p.hens([[0.5, 1.2], [0.2, 1.32]]);
    } else if (a === 3) {
      // Straw between two tiled wings, white gables that stand above both: a rich farmer of the old provinces
      p.at(-0.22, 0, -0.42, () => {
        twCjFloor(p, 1.9, 1.4, 1.62, { stuff: twCjLime, rails: [1.32], skirt: 0.26, open: (k) => k === 0 ? [twCjPaper(-0.36, 1.0, 1.0, { open: 0 }), twCjDoor(0.56, 0.62, 1.26, { ajar: 0.4 })] : k === 2 ? twCjRear([-0.32, 0.32], 0.68, 0.40) : k === 3 ? twCjRear([0], 0.68, 0.40) : [] });
        p.at(0, 1.62, 0, () => { p.use("thatch", twCj.straw, { vary: 0 }); const R = p.tkRoof(1.86, 1.4, { skirt: 0, rise: 1.18, eave: 0.12, verge: 0.02, thick: 0.18, gable: twCjLime, timber: false, bargeHex: twCj.lime, bargeStuff: "plaster", bargeHigh: 0.2, pendant: false, ridge: ["thatch", 0x7d6c4b], ridgeWide: 0.3 }); for (const s of be) p.at(s * 0.97, 0, 0, Mt, () => { for (const t of be) p.at(t * 0.39, 0.72, 0, () => p.lean(0, t * -1.035, () => p.twCCap(1.5, 0.26, 0.09))); }); });
        p.at(0, 1.40, 0.70, () => { p.use("tile", twCj.tile, { dye: 0.06 }), p.tkPent(2.0, { out: 0.56, fall: 0.22, curve: 0.2, pitch: 0.18 }); }), p.at(-0.36, 0, 0.70, () => p.tkVeranda(1.06, 0.38, 0.94, { posts: 2, post: ["oak", twCj.wood, 0.06], cover: false, brace: false }));
      });
      p.at(1.02, 0, -0.42, () => { twCjFloor(p, 0.62, 1.3, 1.36, { stuff: twCjLime, skirt: 0.5, open: (k) => k === 0 ? [twCjBars(0, 0.62, 0.36, 0.42)] : k === 1 ? [twCjBars(0, 0.7, 0.5, 0.36)] : [], bays: 1 }), p.at(0, 1.36, 0, Mt, () => twCjTile(p, 1.3, 0.62, 0.32, { skirt: 0, eave: 0.16, verge: 0.12, lift: 0, ends: "none" })), p.at(0.02, 1.62, -0.05, () => { p.use(...twCjBoard), p.box(0, 0, 0, 0.32, 0.2, 0.44, "lrfb"), p.at(0, 0.2, 0, Mt, () => twCjTile(p, 0.44, 0.32, 0.15, { skirt: 0, eave: 0.09, verge: 0.06, lift: 0, ridgeHigh: 0.07, ridgeWide: 0.09, ends: "none", rafters: false, timber: false })), p.smoke(0, 0.45, 0); }); });
      p.at(1.15, 0, 0.72, () => p.twCBales(3)), p.at(-1.22, 0, 1.0, () => p.tkFig(0.95, { bare: true, r: 0.27, fruit: 0xb8642c })), p.at(1.36, 0, 1.22, () => p.tkStreamer(2.2, 0.30, { turn: 0.5 })), p.at(0.55, 0, 1.15, () => p.twCStones([[-0.3, 0.1], [-0.05, 0.02], [0.02, 0.28]]));
    } else {
      p.at(-0.05, 0, -0.38, () => {
        twCjFloor(p, 2.15, 1.42, 1.66, { stuff: twCjLime, rails: [1.36], skirt: 0.40, open: (k) => k === 0 ? [twCjPaper(-0.42, 1.12, 1.02, { open: 2, n: 3 }), twCjDoor(0.66, 0.64, 1.28, { leaves: 2, ajar: 0.3 })] : k === 1 ? [twCjPaper(0, 0.84, 0.92)] : k === 2 ? twCjRear([-0.54, 0.54], 0.70) : twCjRear([0], 0.70, 0.40) });
        p.at(0, 1.74, 0, () => { p.use("tile", twCj.tile, { dye: 0.06 }), p.tkSkirt(1.98, 1.24, { out: 0.42, fall: 0.27, inset: 0.09, curve: 0.3, lift: 0.07, pitch: 0.2 }); }), p.at(0, 1.70, 0, () => { p.use(...twCjLime), p.box(0, 0, 0, 1.96, 0.26, 1.22, "lrfb"); }), p.at(0, 1.96, 0, () => { const R = twCjStraw(p, 1.94, 1.2, 1.16, { eave: 0.17, cross: 5, gable: twCjLime, timber: true }); p.smoke(0.4, R.top, 0); });
        p.at(-0.42, 0, 0.71, () => p.tkVeranda(1.3, 0.38, 1.05, { posts: 2, post: ["oak", twCj.wood, 0.065], cover: false, brace: false }));
      });
      p.at(-1.12, 0, 1.12, () => p.tkPine(0.95, { turn: 0.4 })), p.at(1.36, 0, 0.78, () => p.tkStreamer(2.4, 0.32, { turn: 0.5 })), p.at(1.2, 0, 1.22, () => p.tkLantern({ kind: "stone", s: 0.72 })), p.at(0.62, 0, 0.85, () => p.twCStones([[0, -0.02], [0.05, 0.22], [-0.04, 0.46]])), p.at(1.32, 0, 0.15, Mt, () => p.twCBales(3));
      twCjNoren(p, 0.61, 1.30, 0.36, 0.72, 0.34);
    }
    if (a < 4) twCjNoren(p, [0.47, 0.67, 0.34][a - 1], [1.22, 1.29, 1.27][a - 1], [0.41, 0.29, 0.31][a - 1], 0.66, a === 1 ? 0.40 : 0.36);
    p.at(0, 0, 0.75, () => p.ground(2.4, 1.0, { stuff: "soil", hex: 0x86735a }));
    p.height = [2.9, 3.15, 3.15, 3.5][a - 1];
  }
  function twCjTown(p, a) {
    if (a === 1) {
      // Hands folded in prayer: a steep gable to the lane, paper windows for the loft
      p.at(0, 0, -0.18, Mt, () => {
        p.block(1.95, 1.72, [{ h: 1.2, stuff: ["board", 0x7f6a51], open: (k) => k === 1 ? twCjRear([-0.2], 0.70, 0.40, 0.32) : [], frame: { bays: 4, rails: [0.62], brace: "none", size: 0.075, hex: 0x5a4735 } }], false);
        p.at(0, 1.2, 0, () => { p.use("thatch", twCj.straw, { vary: 0 }); const R = p.tkRoof(1.95, 1.72, { skirt: 0, rise: 1.72, eave: 0.20, verge: 0.24, thick: 0.20, curve: 0.05, gable: ["board", 0x86705a], woodHex: 0x5a4735, bargeHex: 0x5a4735, pendant: false, ridge: ["thatch", 0x7d6c4b], ridgeWide: 0.30, cross: 5 }); p.smoke(-0.5, R.top, 0); });
      });
      p.at(0, 0, 0.80, () => { for (const [x, y, w, h] of [[-0.16, 1.28, 0.36, 0.34], [0.26, 1.28, 0.36, 0.34], [0.05, 2.0, 0.42, 0.30]]) p.at(x, y, 0.015, () => { p.use("oak", 0x5a4735), p.box(0, -0.03, 0, w + 0.07, h + 0.06, 0.05, "lrftu"), p.at(0, 0, 0.026, () => p.twCShoji(w, h, { deep: 0.02, low: 0.02 })); }); p.at(0.34, 0, 0.0, () => p.keep(() => { p.use("oak", 0x5a4735); for (const s of be) p.box(s * 0.36, 0, 0.02, 0.08, 1.24, 0.09, "lrf"); p.box(0, 1.2, 0.02, 0.86, 0.09, 0.10, "lrftu"), p.at(0, 0, 0.012, () => p.twCSlide(0.64, 1.2, { ajar: 0.4, deep: 0.04 })); })); p.at(-0.44, 0.45, 0.012, () => { p.use("oak", 0x5a4735), p.box(0, -0.03, 0, 0.55, 0.48, 0.04, "lrftu"), p.at(0, 0, 0.022, () => p.twCBars(0.48, 0.42, { deep: 0.03 })); }); });
      twCjNoren(p, 0.34, 1.20, 0.89, 0.66, 0.40), p.at(-1.08, 0, 1.02, () => p.twCTub(0.17, 0.25)), p.at(-1.25, 0, 0.1, Mt, () => p.woodpile(0.9, 0.44)), p.at(1.22, 0, 1.02, () => p.tkStreamer(2.0, 0.28, { turn: 0.5 }));
    } else {
      // The merchant's house: its long side to the street, lattice and cloth below, a low loft above
      const up = [0, 0, 0.62, 0.70, 0.98][a], w = a === 4 ? 2.2 : 2.36, d = 1.75, low = 1.42, lime = a > 2 ? twCjLime : ["plaster", 0xc0aa82], hex = a === 4 ? 0x5a4032 : twCj.wood;
      p.at(0, 0, -0.42, () => {
        twCjFloor(p, w, d, low, { stuff: lime, hex, rails: [1.24], bays: 4, open: (k) => k === 0 ? [twCjBars(-w * 0.26, 0.34, w * 0.40, 0.90, { gap: 0.062, thick: 0.03, bar: ["oak", a === 4 ? 0x6b4335 : 0x5d4a38] }), twCjDoor(w * 0.24, 0.96, 1.24, { leaves: 2, ajar: 0.75 })] : k === 1 ? [twCjBars(-0.3, 0.6, 0.5, 0.44)] : k === 2 ? twCjRear([-0.58, 0.58], 0.64, 0.42) : [], skirt: a > 2 ? 0.34 : 0.26, skirtHex: a > 2 ? twCj.black : 0x5b4b3b });
        p.at(0, low, 0, () => {
          const slot = (x, W) => a === 2 ? twCjBars(x, 0.14, W, 0.30) : a === 3 ? twCjBars(x, 0.18, W, 0.32, { bar: ["plaster", 0xcac3b2], gap: 0.12, thick: 0.065, sill: false }) : twCjPaper(x, W, 0.74, { y: 0.10, low: 0.04 });
          twCjFloor(p, w, d - 0.10, up, { stuff: lime, hex, rails: [], frame: a === 3 ? false : undefined, bays: 4, open: (k) => k === 0 ? a === 4 ? [slot(0, 1.5)] : [slot(-0.55, 0.62), slot(0.55, 0.62)] : k === 1 ? [slot(0, 0.5)] : k === 2 && a === 4 ? twCjRear([0], 0.28, 0.9, 0.32) : [] });
          if (a === 4) p.at(0, 0.02, (d - 0.10) / 2, () => p.keep(() => { p.at(0, 0, 0.20, () => p.tkRail(1.9, 0.30, { style: "bars", hex: 0x6b4335, bay: 0.95 })); }));
          p.at(0, up, 0, () => a === 2 ? p.twCBoards(w, d - 0.10, { rise: 0.52 }) : a === 3 ? twCjTile(p, w, d - 0.10, 0.62, { skirt: 0, verge: 0.13, lift: 0, eave: 0.28 }) : twCjTile(p, w, d - 0.10, 0.86, { skirt: 0.5, eave: 0.34, lift: 0.13 }));
          // the fire walls at both ends, with a small roof of their own
          if (a === 3) for (const s of be) p.at(s * (w / 2 - 0.02), -0.10, d / 2 + 0.02, () => { p.use(...twCjLime), p.box(0, 0, 0.12, 0.13, up + 0.14, 0.42, "lrfb"), p.at(0, up + 0.14, 0.10, Mt, () => p.twCCap(0.50, 0.26, 0.10, { ends: true })); });
        });
        // the lower eave along the street
        p.at(0, low + 0.10, d / 2 - (a === 2 ? 0.05 : 0.05), () => { a === 2 ? p.use("shingle", twCj.board, { dye: 0.05 }) : p.use("tile", twCj.tile, { dye: 0.06 }), a === 4 ? p.tkPent(w + 0.06, { out: 0.52, fall: 0.20, curve: 0.2, pitch: 0.2 }) : p.tkPent(w + 0.04, { out: 0.50, fall: 0.17, curve: a === 2 ? 0 : 0.2, tall: 0.2, pitch: 0.2, seal: a !== 2 }); });
        p.smoke(-w * 0.3, low + up + (a === 4 ? 0.95 : 0.6), -0.2);
      });
      p.at(w * 0.24, 0, 0.46, () => twCjNoren(p, 0, 1.30, 0, 1.02, 0.44, { n: 4 })), a === 2 && p.at(-w * 0.26, 1.33, 0.90, () => p.tkCurtain(1.06, 0.34, { n: 4, dye: 0.92 })), a > 2 && p.at(-w * 0.26, 1.33, 0.93, () => p.tkCurtain(0.98, 0.40, { n: 4, dye: 0.92 }));
      a === 2 ? (p.at(-0.55, 0, 0.72, () => p.bench(0.7)), p.at(-0.55, 0.33, 0.72, () => p.heap(0.56, 0.18, 0x9a7a4a, { size: 0.045 })), p.at(1.22, 0, 1.02, () => p.twCTub(0.18, 0.28)), p.at(-1.25, 0, 1.0, () => p.twCBales(2)))
        : (p.at(-1.02, 0, 0.72, () => p.twCTub(0.15, 0.30, { lid: true })), p.at(-0.68, 0, 0.74, () => p.twCTub(0.15, 0.30, { lid: true })), p.at(1.16, 0, 0.86, () => p.twCBales(3)), p.at(-0.18, 1.36, 0.80, () => p.tkLantern({ kind: "paper", dye: 1, s: 0.26, hang: 0.05 })));
      if (a === 4) p.at(1.14, 1.33, 0.80, () => p.tkLantern({ kind: "paper", dye: 1, s: 0.26, hang: 0.05 })), p.at(-1.22, 0, 1.15, () => p.tkFig(0.7, { r: 0.18 }));
    }
    p.at(0, 0, 0.8, () => p.ground(2.7, 0.9, { stuff: "soil", hex: a > 2 ? 0x8b8070 : 0x86735a }));
    p.height = [3.2, 2.7, 2.9, 3.5][a - 1];
  }
  function twCjYard(p, a) {
    if (a === 1) {
      // A hut of boards under stones, and its lean-to
      p.at(0.18, 0, -0.25, () => { twCjFloor(p, 1.75, 1.36, 1.34, { stuff: ["board", 0x8c775d], rails: [0.7], open: (k) => k === 0 ? [twCjDoor(0.36, 0.64, 1.2, { ajar: 0.4 }), twCjBars(-0.42, 0.52, 0.5, 0.4)] : k === 1 ? [twCjBars(0, 0.6, 0.44, 0.36)] : k === 2 ? twCjRear([-0.3], 0.76, 0.40, 0.32) : [] }), p.at(0, 1.34, 0, () => { const R = p.twCBoards(1.75, 1.36, { rise: 0.50 }); p.smoke(0.3, R.top, -0.1); }); });
      p.at(-1.04, 0, -0.22, -Mt, () => { p.use("oak", twCj.wood); for (const s of be) p.box(s * 0.52, 0, 0.30, 0.07, 0.92, 0.07, "lrfb"); p.at(0, 1.22, -0.36, () => { p.use("shingle", twCj.board, { dye: 0.05 }), p.tkPent(1.2, { out: 0.78, fall: 0.28, curve: 0, tall: 0.2, seal: false }); }), p.at(0, 0, 0.0, () => p.woodpile(0.95, 0.62, 0.32)); });
      p.at(-0.62, 0, 1.08, 0.08, () => p.twCDyed(1.0, 1.25)), p.at(1.2, 0, 0.92, () => p.basket(0.15, 0x9a7a4a)), p.at(0.92, 0, 1.12, () => p.twCTub(0.15, 0.22)), twCjNoren(p, 0.54, 1.22, 0.47, 0.64, 0.38);
    } else if (a === 2) {
      // Thin shingles, the gable to the lane, a wing under boards
      p.at(-0.28, 0, -0.2, Mt, () => {
        twCjFloor(p, 1.9, 1.52, 1.42, { stuff: ["plaster", 0xc0aa82], rails: [1.22], open: (k) => k === 3 ? [twCjDoor(-0.34, 0.60, 1.24, { ajar: 0.4 }), twCjPaper(0.34, 0.6, 0.94)] : k === 1 ? twCjRear([-0.38, 0.38], 0.66, 0.38) : k === 2 ? twCjRear([0], 0.66, 0.44) : [], skirt: 0.26, skirtHex: 0x5b4b3b });
        p.at(0, 1.42, 0, () => { p.use("shingle", 0x86725c, { dye: 0.05 }); const R = p.tkRoof(1.9, 1.52, { skirt: 0, rise: 0.92, eave: 0.26, verge: 0.28, curve: 0.24, lift: 0, tall: 0.12, gable: twCjEarth, ridge: ["oak", 0x6d5b46], ridgeHigh: 0.09, ridgeWide: 0.2, ends: "none", bargeHex: 0x5b4836 }); p.smoke(-0.4, R.top, 0); });
      });
      p.at(-0.28, 1.36, 0.76, () => { p.use("shingle", twCj.board, { dye: 0.05 }), p.tkPent(1.56, { out: 0.42, fall: 0.13, curve: 0, tall: 0.16, seal: false }); });
      p.at(0.96, 0, -0.42, () => { twCjFloor(p, 0.86, 1.2, 1.20, { stuff: twCjBoard, rails: [0.62], bays: 2, open: (k) => k === 0 ? [twCjBars(0, 0.55, 0.42, 0.4)] : k === 1 ? [twCjBars(0, 0.55, 0.5, 0.36)] : [] }), p.at(0, 1.20, 0, () => p.twCBoards(0.86, 1.2, { rise: 0.36, eave: 0.2, verge: 0.14 })); });
      twCjNoren(p, -0.62, 1.27, 0.83, 0.62, 0.38), p.at(0.92, 0, 0.85, () => p.twCDyed(0.72, 1.25)), p.at(1.05, 0, 0.4, () => p.twCDrying(0.5, { fruit: true, h: 0.8 })), p.at(-1.25, 0, 1.12, () => p.twCTub(0.17, 0.27)), p.at(0.2, 0, 1.18, () => p.twCStones([[-0.5, 0.0], [-0.42, 0.22]]));
    } else if (a === 3) {
      // A store with thick white walls and the house of its keeper
      p.at(-0.62, 0, -0.42, Mt, () => {
        p.use("drystone", twCj.stone), p.box(0, 0, 0, 1.66, 0.22, 1.32, "lrfbt", 1.58, 1.24);
        p.at(0, 0.2, 0, () => { p.block(1.5, 1.16, [{ h: 1.95, lean: 0.025, stuff: twCjLime, open: (k) => k === 3 ? [{ x: 0, y: 0.02, w: 0.52, h: 1.18, deep: 0.16, as: "twCSlide", hex: 0x5f4c3a }, twCjBars(0, 1.46, 0.36, 0.30, { bar: ["plaster", 0xcac3b2], gap: 0.12, thick: 0.05, deep: 0.12 })] : k === 0 || k === 1 ? [twCjBars(k ? 0 : 0.1, 1.36, 0.36, 0.30, { bar: ["plaster", 0xcac3b2], gap: 0.12, thick: 0.05, deep: 0.12 })] : [], more: (k, len) => { p.twCSkirt(len, 0.62, k === 3 ? [{ x: 0, y: 0, w: 0.62, h: 1.2 }] : [], twCj.black, 0.03); if (k === 3) p.use(...twCjLime), p.box(0, 1.24, 0.07, 0.78, 0.06, 0.16, "lrftu"); } }], false);
          p.at(0, 1.95, 0, () => { p.use(...twCjLime), p.box(0, -0.02, 0, 1.54, 0.10, 1.22, "lrfbu"), p.at(0, 0.05, 0, () => twCjTile(p, 1.45, 1.11, 0.52, { skirt: 0, eave: 0.24, verge: 0.18, lift: 0, timber: false, ridgeHigh: 0.17, ridgeWide: 0.16 })); }); });
      });
      p.at(0.78, 0, -0.45, () => { twCjFloor(p, 1.22, 1.3, 1.36, { stuff: ["plaster", 0xc9b792], rails: [1.2], bays: 2, open: (k) => k === 0 ? [twCjDoor(-0.26, 0.56, 1.22, { ajar: 0.4 }), twCjBars(0.32, 0.5, 0.42, 0.6)] : k === 1 ? [twCjPaper(0, 0.8, 0.86)] : k === 2 ? twCjRear([0], 0.62) : [], skirt: 0.26 }), p.at(0, 1.36, 0, () => { const R = p.twCBoards(1.22, 1.3, { rise: 0.42, verge: 0.12 }); p.smoke(0.2, R.top, 0); }); });
      twCjNoren(p, 0.52, 1.24, 0.24, 0.6, 0.36), p.at(-1.12, 0, 0.98, () => p.twCBales(3)), p.at(-0.12, 0, 1.0, () => p.crate(0.3)), p.at(1.2, 0, 0.75, () => p.twCTub(0.17, 0.27)), p.at(0.92, 0, 1.12, () => p.twCDyed(0.72, 1.3)), p.at(0.2, 0, 1.2, () => p.twCDrying(0.4, { fruit: true, h: 0.7 }));
    } else {
      // A warrior's house: bark roof, a bow-shaped gable over the way in, a white wall with a small gate, a pine
      p.at(-0.08, 0, -0.62, () => {
        twCjFloor(p, 2.2, 1.32, 1.46, { stuff: twCjLime, rails: [1.26], open: (k) => k === 0 ? [twCjPaper(-0.56, 0.86, 1.0, { open: 0 }), twCjDoor(0.52, 0.66, 1.24, { leaves: 2, ajar: 0.4 })] : k === 1 ? [twCjPaper(0, 0.86, 0.96)] : k === 2 ? twCjRear([-0.56, 0.56], 0.64) : twCjRear([0], 0.64, 0.40), skirt: 0.26, skirtHex: 0x4c4137 });
        p.at(0, 1.46, 0, () => twCjBark(p, 2.2, 1.32, 0.86, { eave: 0.32 })), p.at(-0.56, 0, 0.66, () => p.tkVeranda(1.0, 0.32, 1.0, { posts: 2, post: ["oak", twCj.wood, 0.06], cover: false, brace: false }));
        p.at(0.52, 0, 0.66, () => { p.use("oak", twCj.wood); for (const s of be) p.box(s * 0.42, 0, 0.42, 0.08, 1.30, 0.08, "lrfb"); p.at(0, 1.38, 0.52, () => p.twCKara(1.12, 0.62, 0.24, { cover: ["shingle", twCj.bark, { dye: 0.05 }], hex: 0x4c4137 })); });
      });
      const W = (x, z, l, turn = 0) => p.at(x, 0, z, turn, () => p.twCDobei(l, 0.66, { foot: 0.12, wide: 0.28, rise: 0.09, holes: false, skirt: 0.18, t: 0.1 }));
      W(-0.86, 1.32, 1.14), W(1.20, 1.32, 0.42), W(-1.38, 0.55, 1.45, Mt), W(1.38, 0.55, 1.45, Mt);
      p.at(0.36, 0, 1.32, () => { p.use("oak", twCj.wood); for (const s of be) p.box(s * 0.44, 0, 0, 0.09, 1.30, 0.11, "lrfb"); p.box(0, 1.22, 0, 1.1, 0.10, 0.10, "lrftu"), p.at(0, 1.32, 0, () => p.twCCap(1.24, 0.50, 0.17, { ends: true })); twCjNoren(p, 0, 1.21, 0.07, 0.76, 0.26); });
      p.at(-0.95, 0, 0.72, () => p.tkPine(1.0, { turn: 0.5 })), p.at(1.22, 0, 1.12, () => p.tkStreamer(2.3, 0.30, { turn: 0.5 })), p.at(-0.36, 0, 0.98, () => p.tkLantern({ kind: "stone", s: 0.66 })), p.at(0.4, 0, 0.5, () => p.twCStones([[0.0, 0.05], [0.05, 0.28], [-0.05, 0.5]]));
    }
    p.at(0, 0, 0.8, () => p.ground(2.6, 1.0, { stuff: "soil", hex: a > 2 ? 0x948a78 : 0x86735a }));
    p.height = [2.3, 2.7, 3.0, 2.7][a - 1];
  }
  twBook("japan", { house(p, o) { [twCjFarm, twCjTown, twCjYard][o.v % 3](p, o.age); } });

  // ----- The hall: from the straw house of a headman to a castle with a tower -----
  var twCjCastle = (a) => a > 3 ? { skirt: 0.5, skirtHex: 0x4a433b, bar: ["plaster", 0xcfc8b7], wall: ["plaster", 0xdad5c8] } : { skirt: 0.62, skirtHex: twCj.black, bar: ["oak", 0x3f3831], wall: twCjLime };
  // One storey of a castle for p.tkStack: white above, dark boards below, barred windows with shutters propped open, loopholes between them. n: windows on the long side
  function twCjStorey(p, w, d, h, a, o = {}) {
    const C = twCjCastle(a), n = o.n ?? 2, y = o.y ?? h * 0.46, ww = o.win || 0.34, wh = o.high || 0.30, low = o.skirt ?? h * C.skirt,
      // the boards end under the windows or over them, never half way up
      skirt = low <= y - 0.03 || low >= y + wh + 0.04 ? low : a < 4 && low > y + wh * 0.4 ? Math.min(h, y + wh + 0.05) : y - 0.04;
    const open = (k, len) => { if (o.open && o.open[k]) return o.open[k]; const m = k % 2 ? Math.max(1, n - 1) : n; return Array.from({ length: m }, (_, i) => twCjBars((i - (m - 1) / 2) * len / (m + (m > 1 ? 0 : 0.4)), y, ww, wh, { bar: C.bar, gap: 0.095, thick: 0.045, deep: 0.08, prop: a < 4, sill: false })); };
    return { w, d, h, stuff: C.wall, open, more: (k, len) => {
      const L = open(k, len); skirt > 0.05 && p.twCSkirt(len, skirt, L, C.skirtHex, 0.03);
      if (o.holes !== false) { const xs = L.map((q) => q.x).sort((u, v) => u - v), at = []; for (let i = 0; i + 1 < xs.length; i++) at.push((xs[i] + xs[i + 1]) / 2); xs.length && at.push(-len / 2 + 0.16, len / 2 - 0.16); p.twCHoles(at.filter((x) => L.every((q) => Math.abs(q.x - x) > q.w / 2 + 0.08)).map((x, i) => [x, y + 0.04, (i + k) % 3]), 0.85); }
      if (a > 3 && !p.far) p.use("plaster", 0xe0dbce), p.box(0, h - 0.10, 0.015, len + 0.03, 0.035, 0.04, "ftu"); // a rib of lime under the eaves
    } };
  }
  var twCjCover = (a) => ["tile", a > 3 ? 0x67635b : twCj.tile, { dye: 0.05 }], twCjEave = (a, o) => ({ out: a > 3 ? 0.25 : 0.29, fall: a > 3 ? 0.17 : 0.21, curve: 0.36, lift: 0.10, pitch: 0.25, tall: 0.24, under: a > 3 ? 0xc9c3b4 : 0x6a543f, rafters: a < 4, ...o });
  // A turret of two storeys on its own stone foot
  function twCjTurret(p, w, d, foot, h1, h2, a, o = {}) {
    foot > 0.02 && p.tkBase(w + 0.14, d + 0.14, foot, o.out ?? 0.25, { size: 0.8, bend: 1.35, proud: 0.018 });
    p.at(0, foot, 0, () => p.tkStack([twCjStorey(p, w, d, h1, a, { n: o.n ?? 2, win: 0.26, high: 0.26, ...o.low }), twCjStorey(p, w - 0.26, d - 0.26, h2, a, { n: 1, y: h2 * 0.42, win: 0.34, high: 0.26, skirt: a > 3 ? 0 : h2 * 0.5, ...o.high })], { cover: twCjCover(a), skirt: twCjEave(a, { out: 0.23, fall: 0.17 }), roof: { rise: o.rise || 0.55, eave: 0.25, lift: 0.10, pitch: 0.25, tall: 0.24, under: a > 3 ? 0xc9c3b4 : 0x6a543f, rafters: a < 4, ridgeHigh: 0.13, ridgeWide: 0.13, gable: twCjLime, ends: a > 3 ? "fish" : p.far ? "none" : "oni", endSize: a > 3 ? 0.26 : 0.18, ends2: 0 } }));
  }
  // A gate with a roof on two great posts, its leaves open; w wide between the posts, h high
  function twCjWayIn(p, w, h, a) {
    p.keep(() => {
      const hex = a > 3 ? 0x4d3f33 : twCj.wood; p.use("oak", hex); for (const s of be) p.box(s * (w / 2 + 0.08), 0, 0, 0.17, h, 0.20, "lrfb"), p.box(s * (w / 2 + 0.05), 0, -0.42, 0.11, h * 0.86, 0.11, "lrfb"), p.beam([s * (w / 2 + 0.05), h * 0.6, 0], [s * (w / 2 + 0.05), h * 0.6, -0.42], 0.07, 0.09, false);
      p.box(0, h - 0.17, 0, w + 0.66, 0.17, 0.18, "lrfbtu"), p.box(0, h - 0.36, 0, w + 0.1, 0.10, 0.10, "lrfbtu"); for (const s of be) p.at(s * w / 2, 0, -0.02, s * 1.25, () => { p.use("board", 0xe2dccb, { dye: a > 1 ? 0.85 : 0, wear: 0.1 }), p.box(-s * w * 0.24, 0.04, 0, w * 0.48, h - 0.42, 0.05, "lrfbt"); p.use("iron", twIron); if (!p.far) for (const y of [0.3, h * 0.6]) p.box(-s * w * 0.24, y, 0, w * 0.48, 0.05, 0.065, "fb"); });
      p.at(0, h, -0.12, () => { if (a === 1) twCjStraw(p, w + 0.5, 0.62, 0.42, { skirt: 0, eave: 0.18, verge: 0.12, thick: 0.13, ridgeWide: 0.2, ridgeHigh: 0.08, pendant: false }); else if (a === 2) p.twCBoards(w + 0.5, 0.62, { rise: 0.24, eave: 0.18, verge: 0.12, gable: false }); else twCjTile(p, w + 0.5, 0.62, 0.32, { skirt: 0, eave: 0.2, verge: 0.12, lift: 0, timber: false }); });
    });
  }
  function twCjHall(p, o) {
    const a = o.age;
    p.at(0, 0, 1.6, () => p.ground(4.6, 2.4, { stuff: "soil", hex: a > 2 ? 0x958b78 : 0x86735a }));
    if (a === 1) {
      p.at(-0.10, 0, -0.75, () => {
        twCjFloor(p, 3.5, 2.05, 1.68, { rails: [1.38], bays: 7, stuff: ["plaster", 0xb09a74], open: (k) => k === 0 ? [twCjDoor(0.30, 0.95, 1.30, { leaves: 2, ajar: 0.55 }), twCjPaper(-0.92, 1.24, 1.04, { open: 2, n: 3 }), twCjBars(1.26, 0.55, 0.6, 0.5)] : k === 1 ? [twCjBars(-0.4, 0.6, 0.56, 0.46), twCjBars(0.42, 0.6, 0.56, 0.46)] : k === 2 ? twCjRear([-1.0, 0, 1.0], 0.70, 0.46) : twCjRear([0], 0.70), skirt: 0.24, skirtHex: 0x5b4b3b });
        p.at(0, 1.68, 0, () => { const R = twCjStraw(p, 3.5, 2.05, 1.72, { cross: 7, eave: 0.28, thick: 0.24, ridgeWide: 0.4 }); p.smoke(0.6, R.top, 0); });
        p.at(-0.92, 0, 1.03, () => p.tkVeranda(1.36, 0.44, 1.1, { posts: 2, post: ["oak", twCj.wood, 0.075], cover: false, brace: false }));
        p.at(0.30, 1.38, 1.06, () => { twCjNoren(p, 0, 0, 0, 1.0, 0.5, { n: 4 }); });
      });
      // the barn, its gable to the yard
      p.at(2.12, 0, -0.72, Mt, () => { twCjFloor(p, 1.7, 1.12, 1.32, { stuff: ["board", 0x7f6a51], rails: [0.7], bays: 3, open: (k) => k === 1 ? [] : k === 0 ? [twCjBars(0.4, 0.62, 0.4, 0.34)] : [] }), p.at(0, 1.32, 0, () => { p.use("thatch", 0xa39069, { vary: 0 }), p.tkRoof(1.7, 1.12, { skirt: 0, rise: 1.0, eave: 0.16, verge: 0.16, thick: 0.18, curve: 0.05, gable: ["board", 0x86705a], woodHex: 0x5a4735, bargeHex: 0x5a4735, pendant: false, ridge: ["thatch", 0x7d6c4b], ridgeWide: 0.28, cross: 4 }); }); });
      p.at(2.12, 0, 0.42, () => p.twCBales(4));
      // the watch stands on four trunks beside the gate, with the drum that calls the village
      p.at(-2.18, 0, 1.42, () => {
        p.use("oak", 0x6b573f); for (const s of be) for (const t of be) p.beam([s * 0.52, 0, t * 0.52], [s * 0.42, 3.55, t * 0.42], 0.12); p.sides(1.0, 1.0, (w) => { p.beam([-w / 2, 0.3, 0], [w / 2 - 0.05, 1.3, -0.03], 0.06), p.beam([w / 2, 0.3, -0.04], [-w / 2 + 0.05, 1.3, -0.07], 0.06), p.beam([-w / 2, 1.42, -0.03], [w / 2, 1.42, -0.03], 0.07); });
        p.use("board", 0x857055), p.box(0, 2.42, 0, 1.24, 0.06, 1.24, "lrfbtu"), p.sides(1.2, 1.2, (w) => { const n = p.far ? 3 : 7; for (let i = 0; i < n; i++) p.use("board", p.pick([0x7b674e, 0x86725a])), p.box(-w / 2 + (i + 0.5) * w / n, 2.46, 0, w / n - 0.01, 0.44, 0.04, "lrfbt"); });
        p.at(0, 3.0, 0.1, () => p.lean(Mt, 0, () => { p.use("lacquer", 0x6b3a2a), p.turn([[0.15, -0.2], [0.20, 0], [0.15, 0.2]], 10, { cap: false, soft: true }), p.use("cloth", 0xd6cbb0), p.at(0, 0.2, 0, () => p.turn([[0.155, 0], [0, 0.002]], 10)); }));
        p.at(0, 3.5, 0, () => { p.use("thatch", twCj.straw, { vary: 0 }), p.tkPointed(4, 0.5, 0.82, { eave: 0.26, curve: 0.1, thick: 0.17, lift: 0, tip: "none" }); }), p.at(0.56, 0, 0, Mt, () => p.lean(-0.03, 0, () => p.ladder(2.6, 0.3))), p.at(0, 2.80, 0.63, () => p.banner(0.6, 0.95, {}));
      });
      p.at(0.2, 0, 2.42, () => twCjWayIn(p, 1.15, 1.62, 1)), p.at(-1.18, 0, 2.42, () => p.twCFence(1.05, 0.62)), p.at(1.85, 0, 2.42, () => p.twCFence(1.7, 0.62)), p.at(2.68, 0, 1.55, Mt, () => p.twCFence(1.7, 0.62));
      p.at(1.28, 0, 2.18, () => p.tkStreamer(3.0, 0.40, { turn: 0.45 })), p.at(-0.9, 0, 2.18, () => p.tkStreamer(3.0, 0.40, { turn: 0.45 })), p.at(1.35, 0, 1.15, () => p.twCTub(0.2, 0.3)), p.at(1.75, 0, 1.35, () => p.twCTub(0.17, 0.26)), p.hens([[0.9, 1.5], [0.6, 1.2], [-0.8, 1.4]]);
      p.height = 4.6;
    } else if (a === 2) {
      p.at(-0.12, 0, -0.72, () => {
        p.tkBase(4.3, 3.0, 0.36, 0.12, { size: 0.8, stairAt: 0.35, stair: 1.2, run: 0.2 });
        p.at(0, 0.36, -0.08, () => {
          twCjFloor(p, 3.5, 2.15, 1.62, { rails: [1.34], bays: 7, stuff: ["plaster", 0xc9b48e], open: (k) => k === 0 ? [twCjDoor(0.47, 0.98, 1.30, { leaves: 2, ajar: 0.6 }), twCjPaper(-0.85, 1.4, 1.06, { open: 1, n: 4 }), twCjPaper(1.38, 0.52, 1.06, { n: 2 })] : k === 1 ? [twCjPaper(0, 1.3, 1.0, { n: 4 })] : k === 2 ? twCjRear([-1.0, 0, 1.0], 0.70, 0.46) : twCjRear([0], 0.70), skirt: 0.26, skirtHex: 0x4c4035 });
          p.at(0, 1.62, 0, () => { twCjBark(p, 3.5, 2.15, 1.30, { eave: 0.42, ridgeHigh: 0.16, ridgeWide: 0.17, endSize: 0.26 }); });
          p.at(-0.85, 0, 1.08, () => p.tkVeranda(1.5, 0.36, 1.1, { floor: 0.24, posts: 2, post: ["oak", twCj.wood, 0.075], cover: false, brace: false, steps: false, rail: { gap: 0 } }));
          // the bow over the way in
          p.at(0.47, 0, 1.08, () => { p.use("oak", 0x57462f); for (const s of be) p.box(s * 0.62, 0, 0.40, 0.11, 1.42, 0.11, "lrfb"); p.at(0, 1.52, 0.56, () => p.twCKara(1.62, 0.95, 0.34, { cover: ["shingle", twCj.bark, { dye: 0.05 }], hex: 0x4c4035 })), twCjNoren(p, 0, 1.38, 0.42, 1.12, 0.40, { n: 4 }); });
          // the look-out box astride the ridge, from which the towers of the next age will grow
          p.at(-0.2, 2.42, 0, () => { p.tkStack([twCjStorey(p, 1.36, 1.08, 1.28, 3, { n: 2, y: 0.78, win: 0.3, high: 0.28, skirt: 0.7, holes: false })], { cover: ["shingle", twCj.bark, { dye: 0.05 }], roof: { rise: 0.56, eave: 0.28, curve: 0.4, lift: 0.08, tall: 0.12, ridge: ["tile", twCj.dark, { dye: 0.05 }], ridgeHigh: 0.10, ridgeWide: 0.11, gable: twCjBoard, ends: "none" } }), p.at(0.4, 1.7, 0.0, () => p.flag(1.05, 0.95, { turn: -0.4 })); });
        });
      });
      // the tower of boards beside the gate
      p.at(-2.18, 0, 1.36, () => { p.tkBase(1.24, 1.24, 0.42, 0.14, { size: 0.7 }), p.at(0, 0.42, 0, () => { p.tkStack([{ ...twCjStorey(p, 1.12, 1.12, 1.30, 3, { n: 1, y: 0.72, win: 0.34, skirt: 1.30, holes: false }), }, twCjStorey(p, 0.96, 0.96, 1.0, 3, { n: 1, y: 0.44, win: 0.46, high: 0.30, skirt: 0.4, holes: false })], { cover: ["shingle", twCj.board, { dye: 0.05 }], skirt: { out: 0.24, curve: 0.2, lift: 0.04, tall: 0.14 }, roof: { rise: 0.52, eave: 0.26, curve: 0.3, lift: 0.06, tall: 0.13, ridge: ["oak", 0x6d5b46], ridgeHigh: 0.09, ridgeWide: 0.16, gable: twCjBoard, ends: "none" } }); }), p.at(0, 2.15, 0.60, () => p.banner(0.46, 0.95, {})); });
      p.at(0.2, 0, 2.42, () => twCjWayIn(p, 1.2, 1.66, 2)); const F = (x, z, l, t = 0) => p.at(x, 0, z, t, () => p.twCDobei(l, 0.78, { stuff: ["board", 0x82704f], holes: false, wide: 0.26, rise: 0.08, t: 0.08, cap: { cover: ["shingle", twCj.board, { dye: 0.05 }] } })); F(-1.06, 2.42, 0.95), F(1.86, 2.42, 1.7), F(2.68, 1.62, 1.55, Mt);
      p.at(1.30, 0, 2.18, () => p.tkStreamer(3.2, 0.42, { turn: 0.45 })), p.at(-0.92, 0, 2.18, () => p.tkStreamer(3.2, 0.42, { turn: 0.45 })), p.at(2.1, 0, 1.75, () => p.twCBales(3)), p.at(1.6, 0, 1.45, () => p.tkPine(1.3, { turn: 0.6 })), p.at(-1.25, 0, 1.6, () => p.twCTub(0.18, 0.3, { lid: true }));
      p.height = 6.4;
    } else {
      const four = a > 3, C = twCjCover(a), bh = four ? 1.0 : 0.8;
      p.at(0.42, 0, -0.92, () => {
        p.tkBase(four ? 3.62 : 3.56, four ? 2.86 : 2.80, bh, four ? 0.46 : 0.38, { size: 1.05, bend: 1.4, proud: 0.018, stair: 1.1, run: four ? 0.15 : 0.16 });
        p.at(0, bh, 0, () => {
          const door = [twCjDoor(0, 0.92, 1.26, { leaves: 2, dye: 1, barHex: twIron, ajar: 0.35 }), twCjBars(-1.08, 0.60, 0.38, 0.34, { bar: twCjCastle(a).bar, gap: 0.095, thick: 0.045, prop: !four, sill: false }), twCjBars(1.08, 0.60, 0.38, 0.34, { bar: twCjCastle(a).bar, gap: 0.095, thick: 0.045, prop: !four, sill: false })];
          if (!four) {
            // A great roof that carries a small tower: the first keeps were built so
            p.tkStack([twCjStorey(p, 3.16, 2.36, 1.42, 3, { n: 3, y: 0.62, open: [door], skirt: 0.86 }), twCjStorey(p, 2.84, 2.04, 0.92, 3, { n: 3, y: 0.40, skirt: 0.46 })], { cover: C, skirt: twCjEave(3), roof: { rise: 1.24, eave: 0.34, lift: 0.13, pitch: 0.25, tall: 0.22, ridgeHigh: 0.15, ridgeWide: 0.15, gable: twCjLime, ends: p.far ? "none" : "oni", endSize: 0.24 } });
            p.at(-0.05, 2.86, 0, () => {
              p.tkStack([twCjStorey(p, 1.62, 1.30, 1.06, 3, { n: 2, y: 0.60, skirt: 0.62, holes: false }), { ...twCjStorey(p, 1.42, 1.10, 0.92, 3, { n: 1, skirt: 0.0, holes: false, open: [0, 1, 2, 3].map((k) => [twCjPaper(0, k % 2 ? 0.7 : 0.96, 0.60, { y: 0.16, low: 0.05, open: 1, n: k % 2 ? 2 : 3 })]) }), frame: null }], { cover: C, skirt: twCjEave(3, { out: 0.30 }), roof: { rise: 0.66, eave: 0.31, lift: 0.14, pitch: 0.25, tall: 0.22, ridgeHigh: 0.14, ridgeWide: 0.14, gable: twCjLime, ends: "fish", endSize: 0.34 } });
              // the walk round the top room
              p.at(0, 1.20, 0, () => p.sides(1.72, 1.40, (l) => { p.at(0, 0, 0, () => p.tkRail(l, 0.26, { style: "bars", hex: 0x4f3d2f, bay: 0.86 })); }));
            });
            p.at(0, 1.62, 1.44, () => p.twCPeak(1.35, 0.60, 0.7, { cover: C })), p.at(1.70, 2.36, 0.0, Mt, () => p.keep(() => { }));
          } else {
            const top = { ...twCjStorey(p, 1.50, 1.12, 0.98, 4, { n: 1, skirt: 0, holes: false, open: [0, 1, 2, 3].map((k) => [twCjPaper(0, k % 2 ? 0.66 : 1.0, 0.56, { y: 0.24, low: 0.04, n: k % 2 ? 2 : 3, open: 1, hex: 0x4a3a2e })]) }) };
            p.tkStack([twCjStorey(p, 3.20, 2.44, 1.40, 4, { n: 3, y: 0.62, open: [door], skirt: 0.52 }), twCjStorey(p, 2.72, 1.98, 1.12, 4, { n: 3, y: 0.52, skirt: 0 }), twCjStorey(p, 2.12, 1.52, 1.06, 4, { n: 2, y: 0.52, skirt: 0 }), top], { cover: C, skirt: twCjEave(4, { lift: 0.12 }), roof: { rise: 0.74, eave: 0.32, lift: 0.15, pitch: 0.25, tall: 0.22, ridgeHigh: 0.16, ridgeWide: 0.15, gable: twCjLime, under: 0xc9c3b4, rafters: false, ends: "fish", endSize: 0.42 } });
            // show gables: a pair below, a bow above them, a great one to the side
            for (const s of be) p.at(s * 0.80, 1.50, 1.42, () => p.twCPeak(1.05, 0.50, 0.7, { cover: C })); p.at(0, 2.62, 1.12, () => p.twCKara(1.30, 0.5, 0.26, { cover: C, hex: 0x4a3f35 }));
            p.at(1.72, 1.50, 0, Mt, () => p.twCPeak(1.36, 0.66, 0.7, { cover: C })), p.at(1.30, 2.62, 0, Mt, () => p.twCPeak(0.86, 0.42, 0.6, { cover: C }));
            p.at(0, 3.78, 0, () => p.sides(1.70, 1.32, (l) => p.tkRail(l, 0.24, { style: "bars", hex: 0x4a3a2e, bay: 0.87 })));
          }
          // the porch before the iron leaves
          p.at(0, 0, four ? 1.24 : 1.20, () => { p.use("oak", 0x4d3f33); for (const s of be) p.box(s * 0.60, 0, 0.20, 0.11, 1.30, 0.11, "lrfb"); p.at(0, 1.34, 0.34, () => p.twCKara(1.56, 0.46, 0.30, { cover: C, hex: 0x4a3f35, dye: 0.8 })); });
        });
      });
      // side turrets and the gallery between them
      p.at(-2.02, 0, 1.28, () => { twCjTurret(p, 1.22, 1.16, four ? 0.72 : 0.56, 1.18, 0.92, a), p.at(0, (four ? 0.72 : 0.56) + 1.06, 0.60, () => p.banner(0.46, 0.95, {})); });
      if (four) { p.at(-2.02, 0, -1.72, () => twCjTurret(p, 1.22, 1.22, 1.12, 1.24, 0.98, 4, { out: 0.3 })); p.at(-2.02, 0, -0.22, () => { p.tkBase(1.0, 1.9, 0.72, 0.24, { size: 0.8, bend: 1.35, proud: 0.018 }), p.at(0, 0.72, 0, Mt, () => p.tkStack([twCjStorey(p, 1.9, 0.92, 1.14, 4, { n: 3, win: 0.26, high: 0.26 })], { cover: C, roof: { skirt: 0, rise: 0.42, eave: 0.24, verge: 0.05, lift: 0, pitch: 0.25, under: 0xc9c3b4, rafters: false, ridgeHigh: 0.12, ridgeWide: 0.12, timber: false } })); }); }
      else p.at(-2.05, 0, -0.45, () => { p.tkBase(1.0, 1.9, 0.42, 0.18, { size: 0.8, bend: 1.35, proud: 0.018 }), p.at(0, 0.42, 0, Mt, () => p.tkStack([twCjStorey(p, 1.9, 0.92, 1.14, 3, { n: 3, win: 0.26, high: 0.26 })], { cover: ["shingle", twCj.board, { dye: 0.05 }], roof: { skirt: 0, rise: 0.36, eave: 0.24, verge: 0.12, lift: 0, curve: 0.1, tall: 0.16, ridge: ["oak", 0x6d5b46], ridgeHigh: 0.08, ridgeWide: 0.16, timber: false, gable: twCjBoard } })); });
      // the outer wall and its gate
      const W = (x, z, l, t = 0) => p.at(x, 0, z, t, () => p.twCDobei(l, 0.92, { foot: 0.22, skirt: four ? 0 : 0.30, wide: 0.34 })); W(-0.80, 2.42, 0.92), W(2.02, 2.42, 1.42), W(2.68, 1.50, 1.80, Mt);
      p.at(0.42, 0, 2.42, () => twCjWayIn(p, 1.24, 1.74, a)), p.at(1.55, 0, 2.12, () => p.tkStreamer(3.4, 0.44, { turn: 0.45 })), p.at(-0.72, 0, 2.12, () => p.tkStreamer(3.4, 0.44, { turn: 0.45 })), p.at(2.2, 0, 2.02, () => p.tkStreamer(3.0, 0.40, { turn: 0.45 }));
      p.at(1.92, 0, 1.36, () => p.tkPine(1.25, { turn: 0.6 })), p.at(1.48, 0, 1.62, () => p.tkLantern({ kind: "stone", s: 0.86 })), p.at(-1.0, 0, 1.15, () => p.twCBales(3));
      p.height = four ? 7.4 : 6.9;
    }
  }
  twBook("japan", { hall: twCjHall });
