  // ===== China builds =====
  // Ming. First rammed earth and straw; then white walls, grey brick feet and grey tile; then courts, lattice doors between red posts and roofs that lift their corners;
  // then terraces of pale stone, painted brackets, and green glazed tile on the hall and the temple alone.
  var twBjStone = 0xb5ae9e;
  // A roof for the age over w by d: straw, plain grey tile, grey tile with lifted corners and ridge ends. green: the glazed one of hall and temple. skirt 0 gable, 0.5 hip and gable, 1 hip
  function twBjRoof(p, w, d, a, o = {}) {
    const S = { ...p.state }; let R;
    if (a === 1) p.use("thatch", o.hex || 0x9a8a60), R = p.tkRoof(w, d, { eave: 0.26, verge: 0.2, lift: 0, thick: 0.17, ridgeHex: 0x8a7a54, cross: 0, ...o, style: "thatch", skirt: o.skirt ? 0.62 : 0, ends: "none", beasts: 0, rise: o.rise || d * 0.62 });
    else p.use(o.green ? "glaze" : "tile", o.green ? twBGreen : o.hex || twBTile, { dye: 0 }), R = p.tkRoof(w, d, { style: "tube", pitch: 0.165, tall: 0.24, skirt: 0, curve: a > 2 ? 0.3 : 0.15, eave: 0.24, verge: 0.16, lift: a > 2 ? 0.16 : 0.06, rise: d * 0.5, ridgeHigh: a > 2 ? 0.17 : 0.12, ridgeWide: 0.15, ends: a > 2 ? "owl" : "horn", endSize: a > 3 ? 0.27 : 0.21, ridge: o.green ? ["glaze", 0x4a6242] : ["tile", 0x716e66, { dye: 0 }], bargeHex: twBRed, under: a > 2 ? 0x5e4334 : 0x6a543f, gap: 0.3, ...o });
    Object.assign(p.state, S); return R;
  }
  function twBjWall(a, v = 0) { return a === 1 ? ["mud", [0xab8f68, 0xb59a72, 0xa58a66][v]] : a === 2 ? ["plaster", [0xcfc7b4, 0xc9bfa8, 0xd2cab8][v]] : ["brick", [twBGrey, 0x8c887f, 0x7f7c74][v]]; }
  // Paper windows behind a lattice, doors in the army's paint
  function twBjWin(a, x, y, w, h, o = {}) { return { x, y, w, h, deep: 0.08, as: "twBNet", style: a > 1 ? "grid" : "bars", gap: a > 1 ? 0.085 : 0.1, hex: a > 2 ? twBRed : 0x6b4c36, pane: ["paper", 0xb7a67e, { glow: 0.12 + 0.3 * ((x * 7.3 + y * 3.1 + 9) % 1), vary: 0 }], ...o }; }
  function twBjDoor(a, x, w, h, o = {}) { return { x, y: 0, w, h, as: "door", deep: 0.12, dye: 1, leaves: 2, frameHex: a > 2 ? twBRed : 0x5f4532, step: false, ...o }; }
  // A room w by d under its roof. Gives what the roof gives, with y: the wall head
  function twBjRoom(p, w, d, h, a, o = {}) {
    const st = o.stuff || twBjWall(a, o.v || 0), foot = a === 1 ? ["rubble", 0x9a9181] : a === 2 ? ["brick", twBGrey] : ["ashlar", 0xaaa394], fh = o.footHigh || (a === 2 ? 0.42 : 0.2);
    p.sides(w, d, (l, k) => { if (o.skip?.includes("frbl"[k])) return; const open = o.open?.(k, l) || []; p.use(...st), p.wall(l, h, { open }); p.use(...foot); const doors = open.filter((q) => q.y < fh).sort((m, n) => m.x - n.x); let x = -l / 2 - 0.02; for (const q of [...doors, { x: l / 2 + 0.02, w: 0 }]) { const e = q.x - q.w / 2 - (q.w ? 0.03 : 0); e - x > 0.04 && p.box((x + e) / 2, 0, 0.005, e - x, fh, 0.05, "lrft", e - x, 0.04), x = q.x + q.w / 2 + 0.03; } o.more?.(k, l); });
    if (a < 3 || o.posts) { p.use("oak", a === 1 ? 0x6b563e : 0x5f4532); for (const s of be) for (const t of be) p.box(s * (w / 2 - 0.03), 0, t * (d / 2 - 0.03), 0.10, h, 0.10, "lrfb"); p.sides(w, d, (l, k) => p.box(0, h - 0.10, 0.0, l, 0.10, 0.05, "fu")); }
    let R; p.at(0, h, 0, () => { p.use(...st), R = twBjRoof(p, w, d, o.roofAge || a, { gable: st, ...o.roof }); }); return { ...R, y: h };
  }
  function twBjHome(p, o) {
    const a = o.age, v = o.v, st = twBjWall(a, v), cap = a === 1 ? null : ["tile", twBTile, { dye: 0 }];
    p.at(0.15, 0, 0.62, () => p.ground(2.3, 1.55, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x97938a : 0x85704f }));
    const yard = (x, z, turn, l, h = 0.92, e = "lr") => p.at(x, 0, z, turn, () => a === 1 ? p.wattle(l, h * 0.62) : p.twBYard(l, h, { stuff: a === 2 ? ["plaster", twBWhite] : v === 0 ? st : ["plaster", twBWhite], foot: ["brick", 0x807d75, 0.24], t: 0.15, ends: e }));
    if (v === 0) {
      // The court house: hall at the back, a lower wing on the left, wall and gate to the street
      const up = a > 3 ? 0.98 : 0; p.at(0.0, 0, -0.84, () => { twBjRoom(p, 2.5, 1.12, 1.42 + up, a, { v, open: (k, l) => k === 0 ? a > 2 ? [{ x: 0.35, y: 0, w: 1.45, h: 1.24, deep: 0.10, as: "none" }, ...(up ? [{ x: 0, y: 1.76, w: 2.1, h: 0.46, deep: 0.07, as: "twBNet", hex: twBRed, gap: 0.09, pane: ["paper", 0xb7a67e, { glow: 0.3, vary: 0 }] }] : [])] : [twBjDoor(a, 0.32, 0.64, 1.22), twBjWin(a, -0.42 + 0.1, 0.55, 0.4, 0.46), twBjWin(a, 0.95, 0.55, 0.36, 0.46)] : k === 1 && up ? [twBjWin(a, 0, 1.76, 0.5, 0.44)] : [], roof: { rise: a === 1 ? 0.82 : 0.68, skirt: a > 3 ? 0.5 : 0, ends: a > 2 ? "owl" : a === 2 ? "horn" : "none" } }); if (up) p.at(0, 1.68, 0.56, () => { p.use(...twBjTile), p.tkPent(2.5, { out: 0.36, fall: 0.20, style: "tube", pitch: 0.18, tall: 0.24, rafters: false, under: 0x5e4334, gap: 0.3 }); });
        if (a > 2) p.at(0.35, 0, 0.56 - 0.09, () => p.twBLeaves(1.45, 1.24, 4, { dye: 0.92 })); });
      p.at(-0.92, 0, 0.42, () => p.at(0, 0, 0, Mt, () => twBjRoom(p, 1.5, 0.86, 1.18, a, { v, roofAge: a === 2 ? 1 : 0, open: (k, l) => k === 0 ? [twBjDoor(a, 0.1, 0.56, 1.06, { dye: a > 2 ? 0 : 0.9, hex: 0x6a4a36, leaves: 1 })] : k === 1 ? [] : k === 3 ? [twBjWin(a, 0, 0.5, 0.36, 0.4)] : [], roof: { rise: a < 3 ? 0.62 : 0.48, eave: 0.18, verge: 0.12, ends: "none", ridgeHigh: a === 2 ? undefined : 0.10 } })));
      yard(1.37, 0.52, Mt, 1.75), yard(1.10, 1.36, 0, 0.52, 0.92, "r"), yard(-0.28, 1.36, 0, 0.30, 0.92, "");
      // the gate has a roof of its own
      p.at(0.36, 0, 1.33, () => { const wood = a > 2 ? twBRed : 0x6a5038, W = 0.92; p.use(a > 2 ? "lacquer" : "oak", wood); for (const e of be) p.box(e * 0.40, 0, 0, 0.11, 1.42, 0.16, "lrfb"); p.box(0, 1.24, 0, W, 0.18, 0.12, "lrfbu"); if (a > 1) for (const e of be) p.at(e * 0.185, 0, -0.04, e * -0.5, () => { p.use("board", 0xe0d8c6, { dye: 0.92 }), p.box(-e * 0 , 0.03, 0, 0.34, 1.18, 0.035, "lrfb"); }); else p.at(0, 1.24, 0.02, () => p.tkCurtain(0.68, 0.42, { n: 2, dye: 0.95 })); p.at(0, 1.42, 0, () => twBjRoof(p, W + 0.12, 0.34, a, { rise: a === 1 ? 0.34 : 0.26, eave: 0.18, verge: 0.10, lift: 0, ends: "none", ridgeHigh: 0.09, ridgeWide: 0.11, rafters: false, thick: 0.10, tall: 0.2 })); if (a > 2) for (const e of be) p.at(e * 0.30, 1.22, 0.16, () => p.tkLantern({ kind: "paper", dye: 0.92, s: 0.24, hang: 0.03, tassel: true })); });
      p.at(0.98, 0, 0.62, () => a > 1 ? p.tkFig(1.55, { bare: true, fruit: 0xc8692c, r: 0.40, hex: 0x5d7440 }) : p.tkBamboo(0.4, 0.4, 1.7)), p.at(-0.3, 0, 0.32, () => a > 2 ? p.twBUrn(0.52, "vat") : p.twBJar(0.48, 0x5f4a38, { lid: true })), p.at(0.28, 0, 0.55, () => p.twBTrays([0x7d3f2a, 0x9c8244], { r: 0.18 })), p.hens([[0.6, 1.0], [0.1, 1.02]]);
    } else if (v === 1) {
      // The tall white house of the south: two floors, stepped gables against fire
      const w = 2.12, d = 1.5, h1 = 1.4, h2 = a > 1 ? 1.12 : 0, H = h1 + h2, rise = a === 1 ? 0.95 : 0.72, white = a === 1 ? st : ["plaster", a === 2 ? 0xcdc5b2 : twBWhite];
      p.at(-0.12, 0, -0.52, () => {
        const wood = a > 2 ? twBRed : 0x6a4a36, F = [];
        twBjRoom(p, w, d, H, a === 1 ? 1 : 2, { v, stuff: white, footHigh: a > 2 ? 0.3 : 0.4, posts: false, open: (k, l) => k === 0 ? [...(a > 2 ? [{ x: 0, y: 0, w: 1.72, h: 1.22, deep: 0.12, as: "none" }] : [twBjDoor(a, -0.3, 0.64, 1.22), twBjWin(a, 0.52, 0.52, 0.46, 0.48)]), ...(h2 ? [{ x: 0, y: h1 + 0.36, w: a > 2 ? 1.6 : 1.1, h: 0.52, deep: 0.08, as: "twBNet", hex: wood, gap: 0.09, pane: ["paper", 0xb7a67e, { glow: 0.3, vary: 0 }] }] : [])] : k === 1 ? h2 ? [twBjWin(a, -0.2, h1 + 0.36, 0.28, 0.34)] : [] : k === 2 ? [twBjWin(a, 0.4, 0.8, 0.3, 0.3)] : [], roof: a === 1 ? { rise, skirt: 1 } : { rise, eave: 0.24, verge: 0.0, lift: 0, ends: "none", descend: false, timber: false, curve: a > 2 ? 0.3 : 0.15, bargeHigh: 0.02, pendant: false, hex: twBTile } });
        if (a > 1) for (const s of be) p.at(s * (w / 2 + 0.07), 0, 0, s > 0 ? 0 : Math.PI, () => p.twBGable(d, H, rise, { stuff: white, n: a > 3 ? 3 : a > 2 ? 2 : 1, foot: ["brick", 0x807d75, 0.34], over: a > 3 ? 0.26 : 0.20, t: 0.16 }));
        if (a > 2) p.at(0, 0, d / 2 - 0.10, () => { p.at(-0.43, 0, 0, () => p.twBLeaves(0.84, 1.22, 3, { hex: wood })), p.at(0.43, 0, 0, () => p.twBLeaves(0.84, 1.22, 3, { hex: wood, dye: 0.92 })); });
        if (h2) p.at(0, h1 + 0.24, d / 2, () => { p.use("tile", twBTile, { dye: 0 }), p.tkPent(w - 0.05, { out: 0.42, fall: 0.22, pitch: 0.165, tall: 0.24, lift: 0, under: 0x5e4334, gap: 0.3 }); });
        if (h2) for (const e of be) p.at(e * 0.72, h1 + 0.02, d / 2 + 0.32, () => p.tkLantern({ kind: "paper", dye: 0.95, s: 0.30, hang: 0.05 }));
      });
      // a cloth sign of the trade on a pole, the drying frame, jars under straw hats
      p.at(1.20, 0, 0.62, () => p.tkStreamer(2.3, 0.28, { plain: true, turn: 0.2 }));
      if (a > 1) p.at(-0.15, 0, 1.18, 0.05, () => p.twBTrays([0x7d3f2a, 0x8a7a4a, 0x9c8244], { r: 0.18 })); else p.at(0.35, 0, 1.0, () => p.twBTrays([0x9c8244, 0x7d3f2a], { r: 0.2 }));
      for (const [x, z, s] of [[-1.22, 0.62, 0.48], [-0.98, 0.78, 0.42], [-1.26, 0.92, 0.40]]) p.at(x, 0, z, () => p.twBJar(s, 0x5f4a38, { lid: true })); p.hens([[0.55, 1.2], [0.8, 0.95]]), a > 3 ? p.at(1.22, 0, -0.72, Mt, () => twBjRoom(p, 1.05, 0.52, 1.0, 4, { v: 0, skip: "b", open: (k) => k === 0 ? [twBjWin(4, 0, 0.42, 0.42, 0.36)] : [], roof: { rise: 0.34, eave: 0.16, verge: 0.08, lift: 0.04, ends: "none", ridgeHigh: 0.10, ridgeWide: 0.11, rafters: false } })) : p.at(1.25, 0, -0.35, Mt, () => p.woodpile(0.62, 0.55));
    } else {
      // The garden house: a low hall, a small square study with a pointed roof, and a round gate in the garden wall
      p.at(-0.35, 0, -0.80, () => { const w = 1.95; twBjRoom(p, w, 1.1, 1.36, a, { v, stuff: a > 1 ? ["plaster", 0xd2cab8] : 0, posts: a > 1, open: (k) => k === 0 ? [twBjDoor(a, -0.42, 0.62, 1.2), twBjWin(a, 0.42, 0.5, 0.62, 0.52)] : k === 3 ? [twBjWin(a, 0, 0.55, 0.4, 0.46)] : [], roof: a === 1 ? { rise: 0.85, skirt: 1 } : { rise: 0.72, skirt: a > 2 ? 0.5 : 0.45, eave: 0.24, ends: "horn", endSize: 0.2, beasts: 0 } }); });
      p.at(1.0, 0, a > 1 ? -0.62 : -0.68, () => {
        if (a === 1) { // the granary on posts under a hat of straw
          p.use("oak", 0x6b563e); for (const s of be) for (const t of be) p.box(s * 0.26, 0, t * 0.26, 0.09, 0.5, 0.09, "lrfb"); p.use("board", 0x7a664b), p.box(0, 0.46, 0, 0.84, 0.05, 0.84, "lrfbu"), p.use("thatch", 0xa08c5c), p.at(0, 0.5, 0, () => p.turn([[0.36, 0], [0.42, 0.25], [0.40, 0.8]], p.far ? 9 : 16, { cap: false })), p.at(0, 1.3, 0, () => { p.use("thatch", 0x9a8a60), p.turn([[0.40, -0.02], [0.62, -0.08], [0.60, 0.02], [0.28, 0.42], [0.04, 0.68], [0, 0.72]], p.far ? 10 : 18, { cap: false, soft: true }); }); return;
        }
        const s = 0.92, H = a > 2 ? 2.35 : 1.72, wood = a > 2 ? twBRed : 0x6a4a36; p.use("brick", twBGrey), p.box(0, 0, 0, s, a > 2 ? 1.1 : 0.5, s, "lrfb");
        const y = a > 2 ? 1.1 : 0.5; if (a > 2) p.at(0, y, 0, () => { p.use("tile", twBTile, { dye: 0 }), p.at(0, 0.14, 0, () => p.tkSkirt(s - 0.06, s - 0.06, { out: 0.26, fall: 0.17, lift: 0.08, pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, ridgeWide: 0.09, ridgeHigh: 0.09 })); });
        p.at(0, y, 0, () => { p.sides(s - 0.06, s - 0.06, (l) => { p.use("plaster", 0xd2cab8), p.box(0, 0, -0.03, l, 0.36, 0.02, "f"), p.at(0, 0.34, -0.03, () => p.twBNet(l - 0.1, H - y - 0.42, { hex: wood, gap: 0.10, pane: ["paper", 0xb7a67e, { glow: 0.35, vary: 0 }] })); }), p.use("lacquer", wood); for (const e of be) for (const t of be) p.box(e * (s / 2 - 0.05), 0, t * (s / 2 - 0.05), 0.09, H - y, 0.09, "lrfb"); p.sides(s - 0.04, s - 0.04, (l) => { p.use("lacquer", 0xcfc8b8, { dye: 0.85 }), p.box(0, H - y - 0.13, 0, l, 0.12, 0.05, "fu"); }); });
        p.use("tile", twBTile, { dye: 0 }), p.at(0, H, 0, () => p.tkPointed(4, s / 2 - 0.02, 0.72, { eave: 0.27, lift: a > 2 ? 0.2 : 0.1, pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, ridgeWide: 0.12, ridgeHigh: 0.11, tip: a > 3 ? "none" : "ball", tipSize: 0.7 }));
        if (a > 3) p.at(0, H + 0.42, 0, () => { p.use("lacquer", wood), p.box(0, 0, 0, 0.46, 0.42, 0.46, "lrfb"), p.use(...twBjTile), p.at(0, 0.42, 0, () => p.tkPointed(4, 0.23, 0.44, { eave: 0.22, lift: 0.16, pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, ridgeWide: 0.10, ridgeHigh: 0.09, tip: "ball", tipSize: 0.65 })); });
      });
      if (a === 1) yard(0.55, 1.36, 0, 1.6), yard(1.37, 0.65, Mt, 1.4);
      else {
        // the moon gate: the wall rises round it
        p.at(0.30, 0, 1.32, () => { const W = 1.15, h = 1.42, t = 0.18, hole = [{ x: 0, y: 0.02, w: 1.06 * 0.98, h: 1.18, arch: "disc", deep: 0.01, as: "none" }], wh = ["plaster", twBWhite]; p.use(...wh), p.at(0, 0, t / 2, () => p.wall(W, h, { open: hole })), p.at(0, 0, -t / 2, Math.PI, () => p.wall(W, h, { open: hole.map((q) => ({ ...q, deep: 0.01 })) })); for (const e of be) p.quad(...(e > 0 ? [[W / 2, 0, t / 2], [W / 2, 0, -t / 2], [W / 2, h, -t / 2], [W / 2, h, t / 2]] : [[-W / 2, 0, -t / 2], [-W / 2, 0, t / 2], [-W / 2, h, t / 2], [-W / 2, h, -t / 2]])); p.use("brick", 0x6f6c65); const m = p.far ? 12 : 20; for (let i = 0; i < m; i++) { const A = i / m * di, B = (i + 1) / m * di, q = (b, z) => [Math.sin(b) * 0.52, 0.61 - Math.cos(b) * 0.59, z]; p.quad(q(B, t / 2), q(B, -t / 2), q(A, -t / 2), q(A, t / 2)); } if (!p.far) for (let i = 0; i < 20; i++) { const A = i / 20 * di, B = (i + 1) / 20 * di, q = (b, r) => [Math.sin(b) * 0.52 * r, 0.61 - Math.cos(b) * 0.59 * r, t / 2 + 0.02]; p.quad(q(A, 1), q(A, 1.13), q(B, 1.13), q(B, 1)); } p.at(0, h, 0, () => p.twBCap(W, t, { cover: cap, ends: "lr", horn: true })); });
        yard(1.14, 1.32, 0, 0.52, 0.92, "r"), yard(-0.62, 1.32, 0, 0.68, 0.92, "l"), yard(1.33, 0.60, Mt, 1.38, 0.92, "");
      }
      p.at(0.98, 0, 0.72, () => p.tkBamboo(0.45, 0.55, a > 1 ? 2.1 : 1.6, { n: p.far ? 6 : 11 })), a > 2 && p.at(-0.92, 0, 0.55, () => p.tkPine(1.35, { turn: 1.0 })), a < 3 && p.at(-0.95, 0, 0.5, () => p.twBJar(0.5, 0x5f4a38, { lid: true })), p.at(0.22, 0, 0.42, () => a > 1 ? p.rock(0.5, 0.35, 0.42, { hex: 0x9c988c }) : p.basket(0.17, 0x7a8a3c)), p.hens([[0.1, 0.9], [-0.35, 0.8]]);
    }
  }

  var twBjTile = ["tile", twBTile, { dye: 0 }], twBjBrick = ["brick", twBGrey];
  function twBjWood(a) { return a > 2 ? twBRed : 0x6a5038; }
  function twBjPost(p, x, z, h, r, a) { p.at(x, 0, z, () => { const n = p.far ? 5 : 10; a > 1 && (p.use("ashlar", 0xb0a998), p.turn([[r * 1.7, 0], [r * 1.3, 0.09]], n)); p.use(a > 2 ? "lacquer" : "oak", twBjWood(a)), p.turn([[r, 0.02], [r * 0.92, h]], n, { cap: false }); }); }
  // An open pavilion: four posts s apart, H high, beams and a pointed roof. rail: sides with a balustrade
  function twBjKiosk(p, s, H, a, o = {}) {
    const r = o.r || 0.055, wood = twBjWood(a); p.keep(() => {
      for (const e of be) for (const t of be) twBjPost(p, e * s / 2, t * s / 2, H, r, a);
      p.sides(s, s, (l, k) => { p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : wood), p.box(0, H - 0.15, 0, l + 0.1, 0.15, 0.075, "fbtu"); if (o.rail?.includes("frbl"[k])) p.use("lacquer", wood), p.box(0, 0.32, 0, l, 0.04, 0.05, "fbtu"), p.box(0, 0.08, 0, l, 0.04, 0.04, "fbtu"), p.far || Array.from({ length: 5 }, (_, i) => p.box((i - 2) * l / 5.5, 0.1, 0, 0.022, 0.24, 0.022, "lrfb")); });
    });
    p.at(0, H, 0, () => p.keep(() => { if (a === 1) p.use("thatch", 0x9a8a60), p.tkPointed(4, s / 2, o.rise || s * 0.66, { style: "thatch", thick: 0.13, eave: o.eave || 0.26, lift: 0, tip: "none", rafters: false }); else p.use(...(o.green ? ["glaze", twBGreen, { dye: 0 }] : twBjTile)), p.tkPointed(4, s / 2, o.rise || s * 0.62, { style: "tube", pitch: 0.2, tall: 0.3, eave: o.eave || 0.28, lift: a > 2 ? 0.2 : 0.08, rafters: false, under: 0x5e4334, ridgeWide: 0.11, ridgeHigh: 0.10, tip: o.tip || "ball", tipSize: o.tipSize || 0.65 }); }));
  }
  // A square base of brick with an arch through it, and a pavilion on top: the drum tower and the bell tower
  function twBjDrumTower(p, a, o = {}) {
    const w = o.w || 1.12, h = o.h || 1.05, s = o.s || 0.84;
    p.use(...(a === 1 ? ["mud", 0xa88c64] : twBjBrick)), p.sides(w, w, (l, k) => p.wall(l, h, { lean: 0.05, open: a > 1 && k % 2 === 0 ? [{ x: 0, y: 0, w: 0.42, h: 0.72, arch: "round", as: "dark", hex: 0x2c241d, deep: 0.16 }] : [] }));
    p.keep(() => { a > 1 && (p.use("ashlar", 0xaaa394), p.foot(w, w, 0.2, 0.05, 0.42)); p.use(...(a === 1 ? ["oak", 0x6b563e] : ["ashlar", 0xaba493])), p.box(0, h, 0, w + 0.06, 0.07, w + 0.06, "lrfbtu"); });
    p.at(0, h + 0.07, 0, () => { o.bell ? p.keep(() => { p.use("iron", 0x6a6a50, { ao: 0.9 }), p.at(0, 0.26, 0, () => p.turn([[0.25, 0], [0.22, 0.12], [0.19, 0.38], [0.10, 0.50], [0.03, 0.52]], p.far ? 7 : 14, { soft: true })), p.use("oak", 0x6d553a), p.beam([-s / 2, 0.86, 0], [s / 2, 0.86, 0], 0.07); }) : p.at(0, 0, 0, 0.5, () => p.twBDrum(0.27, { y: 0.44 })); twBjKiosk(p, s, 1.02, a, { rail: a > 1 ? "frbl" : "", green: o.green, rise: 0.6 }); });
  }
  function twBjGranary(p, k = 1) {
    p.scale(k, k, k, () => { p.use("oak", 0x6b563e); for (const s of be) for (const t of be) p.box(s * 0.26, 0, t * 0.26, 0.09, 0.5, 0.09, "lrfb"); p.use("board", 0x7a664b), p.box(0, 0.46, 0, 0.84, 0.05, 0.84, "lrfbu"), p.use("thatch", 0xa08c5c), p.at(0, 0.5, 0, () => p.turn([[0.36, 0], [0.42, 0.25], [0.40, 0.8]], p.far ? 9 : 16, { cap: false })), p.at(0, 1.3, 0, () => { p.use("thatch", 0x9a8a60), p.turn([[0.40, -0.02], [0.62, -0.08], [0.60, 0.02], [0.28, 0.42], [0.04, 0.68], [0, 0.72]], p.far ? 10 : 18, { cap: false, soft: true }); }); });
  }
  // The hall with two eaves: a front of red posts, leaves of lattice, a skirt of tiles, a low upper floor and the great roof. Gives the head of the wall
  function twBjGreat(p, w, d, a, o = {}) {
    const h1 = o.h1 || 1.5, h2 = o.h2 || 0.5, w2 = w - (o.in || 0.86), d2 = d - (o.in || 0.86), n = o.n || 5, st = o.stuff || ["brick", 0x8a867d], back = 0.30, green = o.green !== false;
    p.tkStack([
      { w, d, h: h1, stuff: st, open: (k, l) => k === 0 ? [{ x: 0, y: 0, w: l - 0.12, h: h1 - 0.06, deep: 0.05, as: "none" }] : k === 1 || k === 3 ? [twBjWin(a, 0, 0.5, 0.62, 0.56)] : [], more: (k, l) => {
        if (k === 0) p.at(0, 0, 0.0, () => p.twBFront(l, h1 - 0.02, n, { r: 0.085, back, bays: o.bays, fill: (b, i) => { if (Math.abs(i - (n - 1) / 2) < 0.6 || o.leaves === "all" || i % 2) p.twBLeaves(b + 0.1, h1 - 0.26, b > 0.9 ? 4 : 2, { dye: Math.abs(i - (n - 1) / 2) < 0.6 ? 0.92 : 0.9 }); else p.use(...st), p.box(0, 0, 0, b + 0.16, 0.5, 0.06, "ft"), p.at(0, 0.5, 0, () => p.twBNet(b + 0.1, h1 - 0.76, { hex: twBRed, pane: ["paper", 0xb7a67e, { glow: 0.3, vary: 0 }] })); } }));
        else p.keep(() => { p.use("ashlar", 0xaaa394), p.box(0, 0, 0.01, l, 0.22, 0.05, "ft"), p.use("lacquer", twBBeam), p.box(0, h1 - 0.16, 0.01, l, 0.15, 0.04, "fu"); });
      } },
      { w: w2, d: d2, h: h2, stuff: ["lacquer", twBRed], more: (k, l) => { const m = Math.max(2, Math.round(l / 0.75)); for (let i = 0; i < m; i++) p.at(-l / 2 + (i + 0.5) * l / m, 0.10, 0.01, () => p.twBNet(l / m - 0.10, h2 - 0.24, { hex: twBRed, gap: 0.09, pane: ["paper", 0xb7a67e, { glow: 0.35, vary: 0 }] })); p.keep(() => { p.use("lacquer", twBBeam), p.box(0, h2 - 0.12, 0.02, l + 0.04, 0.12, 0.05, "fu"); }); } }],
    { cover: green ? ["glaze", twBGreen, { dye: 0 }] : twBjTile, brackets: o.brackets ? { high: 0.24, out: 0.22, tiers: 1, gap: 0.55, hex: twBBeam, hex2: 0x7a4a34 } : null,
      skirt: { out: 0.40, fall: 0.44, lift: 0.15, style: "tube", pitch: o.pitch || 0.18, tall: 0.24, rafters: false, under: 0x5e4334, ridgeWide: 0.13, ridgeHigh: 0.12, gap: 0.3 },
      roof: (f) => twBjRoof(p, w2, d2, a, { green, pitch: o.pitch || 0.18, skirt: 0.5, eave: 0.36, rise: o.rise || 0.98, lift: 0.18, ridgeHigh: 0.19, endSize: a > 3 ? 0.32 : 0.26, beasts: a > 3 ? 3 : 0, gable: ["lacquer", 0x7a4032], ...o.roof }) });
    return h1 + 0.4 + h2;
  }
  // Two poles with the army's flags before a gate, on feet of stone
  function twBjPoles(p, L, h, l = 0.95, o = {}) { for (const [x, z] of L) p.at(x, 0, z, () => p.keep(() => { p.use("ashlar", 0xa9a292), p.box(0, 0, 0, 0.2, 0.22, 0.2, "lrfbt", 0.15, 0.15), p.twBFlag(h, l, { wood: 0x7a3a2c, hem2: 0xcdb070, ...o }); })); }
  function twBjCourtWall(p, l, a, o = {}) { a === 1 ? p.wattle(l, 0.62) : p.twBYard(l, o.h || 0.86, { stuff: o.stuff || (a === 2 ? ["plaster", twBWhite] : twBjBrick), foot: ["ashlar", 0x9f998b, 0.2], t: 0.17, ends: o.ends ?? "lr", cover: o.cover }); }
  // A gate in a court wall: two posts, a beam, a small roof
  function twBjWicket(p, a, o = {}) {
    const W = o.w || 1.0, H = o.h || 1.5, wood = twBjWood(a);
    p.keep(() => { p.use(a > 2 ? "lacquer" : "oak", wood); for (const e of be) p.box(e * W / 2, 0, 0, 0.13, H, 0.17, "lrfb"); p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : wood), p.box(0, H - 0.17, 0, W + 0.1, 0.17, 0.12, "fbu"); if (o.leaves !== false) for (const e of be) p.at(e * (W / 2 - 0.05), 0, -0.05, e * -0.9, () => { p.use("board", 0xe0d8c6, { dye: 0.92 }), p.box(-e * (W * 0.23), 0.03, 0, W * 0.45, H - 0.26, 0.035, "lrfbt"); }); });
    p.at(0, H, 0, () => twBjRoof(p, W + 0.26, 0.36, a, { green: o.green, rise: a === 1 ? 0.36 : 0.30, skirt: 0, eave: 0.20, verge: 0.10, lift: a > 2 ? 0.08 : 0, ends: a > 2 ? "horn" : "none", endSize: 0.14, ridgeHigh: 0.10, ridgeWide: 0.11, rafters: false, thick: 0.11, tall: 0.2 }));
  }
  function twBjHall(p, o) {
    const a = o.age;
    if (a === 1) {
      // The first hall: beaten earth, posts and straw; the drum already stands before it
      p.at(0, 0, 0.4, () => p.ground(4.8, 4.4, { stuff: "soil", hex: 0x8a7350 }));
      p.use("mud", 0xa0855d), p.box(-0.1, 0, -1.2, 4.7, 0.34, 2.8, "lrfbt", 4.5, 2.6), p.use("rubble", 0x9a9181), p.box(-0.1, 0, 0.32, 1.2, 0.18, 0.44, "lrft"), p.box(-0.1, 0.17, 0.26, 1.2, 0.17, 0.24, "lrft");
      p.at(-0.1, 0.34, -1.35, () => { twBjRoom(p, 3.6, 1.95, 1.55, 1, { v: 1, open: (k) => k === 0 ? [twBjDoor(1, 0, 0.98, 1.3, { hex: 0xe0d8c6 }), twBjWin(1, -1.1, 0.55, 0.6, 0.5), twBjWin(1, 1.1, 0.55, 0.6, 0.5)] : k === 1 ? [twBjWin(1, 0, 0.6, 0.5, 0.46)] : [], roof: { rise: 1.5, skirt: 1, eave: 0.42, thick: 0.20 } });
        for (const x of [-0.72, 0.72]) twBjPost(p, x, 1.42, 1.48, 0.075, 1); p.at(0, 1.50, 1.16, () => p.at(0, 0, 0, () => twBjRoof(p, 1.62, 0.7, 1, { rise: 0.62, eave: 0.12, verge: 0.12, thick: 0.13 }))); p.at(0, 1.42, 1.44, () => p.tkCurtain(1.3, 0.34, { n: 4, dye: 0.95 })); });
      p.at(2.0, 0, 0.95, () => twBjDrumTower(p, 1, { h: 0.5 })), p.at(-2.05, 0, 0.75, () => twBjGranary(p, 1.0)), p.at(-1.2, 0, 1.5, 0.3, () => p.twBTrays([0x7d3f2a, 0x9c8244, 0x7a6c46]));
      twBjPoles(p, [[-0.85, 2.35], [0.85, 2.35]], 2.9, 1.1); for (const e of be) p.at(e * 1.85, 0, 2.62, () => twBjCourtWall(p, 1.6, 1)); p.at(2.66, 0, 1.65, Mt, () => twBjCourtWall(p, 1.9, 1)); p.hens([[0.4, 1.4], [-0.3, 1.9], [0.8, 1.7]]), p.at(1.15, 0, 1.95, () => p.twBJar(0.5, 0x5f4a38, { lid: true }));
      p.height = 3.9; return;
    }
    if (a === 2) {
      p.at(0, 0, 0.9, () => p.ground(5.2, 3.6, { stuff: "soil", hex: 0x93805f }));
      p.at(0.1, 0, -1.25, () => p.twBTerrace(4.9, 2.7, 0.36, { stuff: ["brick", 0x8f8b81], floor: ["brick", 0x99948a], stairs: [{ k: 0, x: 0, w: 1.3 }] }));
      p.at(0.1, 0.36, -1.45, () => { twBjRoom(p, 3.9, 1.95, 1.62, 2, { open: (k, l) => k === 0 ? [{ x: 0, y: 0, w: 2.0, h: 1.36, deep: 0.10, as: "none" }, twBjWin(2, -1.45, 0.55, 0.62, 0.56), twBjWin(2, 1.45, 0.55, 0.62, 0.56)] : k === 1 ? [twBjWin(2, 0, 0.6, 0.55, 0.5)] : [], roof: { rise: 1.25, skirt: 0.5, eave: 0.42, ridgeHigh: 0.17, endSize: 0.3, pitch: 0.18 } });
        p.at(0, 0, 0.975 - 0.09, () => p.twBLeaves(2.0, 1.36, 6, { hex: 0x6a4a36, dye: 0.92 })); for (const x of [-1.95, -0.98, 0.98, 1.95]) twBjPost(p, x, 1.24, 1.42, 0.07, 2); p.keep(() => { p.use("oak", 0x6a5038), p.box(0, 1.34, 1.24, 4.0, 0.13, 0.10, "lrfbtu"); }); });
      p.at(-2.05, 0, 1.15, Mt, () => twBjRoom(p, 2.0, 1.0, 1.28, 2, { v: 1, open: (k) => k === 0 ? [twBjDoor(2, 0.35, 0.6, 1.14, { leaves: 1 }), twBjWin(2, -0.45, 0.5, 0.56, 0.46)] : k === 1 ? [] : [], roof: { rise: 0.6, eave: 0.22, verge: 0.14, ends: "none" } }));
      p.at(2.05, 0, 1.05, () => twBjDrumTower(p, 2));
      for (const e of be) p.at(e * 1.62 + 0.0, 0, 2.62, () => twBjCourtWall(p, 2.05, 2, { h: 0.8 })); p.at(2.68, 0, 2.1, Mt, () => twBjCourtWall(p, 1.0, 2, { h: 0.8, ends: "l" })); p.at(0, 0, 2.62, () => twBjWicket(p, 2, { w: 1.02 }));
      twBjPoles(p, [[-0.95, 2.05], [0.95, 2.05]], 3.0, 1.15); p.at(1.0, 0, 0.95, () => p.tkFig(1.4, { bare: true, fruit: 0xc8692c, r: 0.40, hex: 0x5d7440 })), p.at(-0.85, 0, 1.35, 0.2, () => p.twBTrays([0x7d3f2a, 0x9c8244])), p.hens([[0.3, 1.5], [-0.2, 1.8], [0.1, 1.2]]);
      p.height = 3.8; return;
    }
    // Stone, grey brick, red posts, green glaze: the great hall on its terrace; with the last age a second terrace, bell and drum on both sides, lions and bronze
    const T = a > 3 ? 0.62 : 0.46, zt = -1.18, dt = 3.05;
    p.use("cobble", 0xa39d90, { vary: 0 }), p.box(0, 0, 1.3, 5.5, 0.03, 2.9, "t");
    p.at(0, 0, zt, () => p.twBTerrace(5.4, dt, T, { rail: 0.30, railSides: "frl", stairs: a > 3 ? [{ k: 0, x: 0, w: 1.5 }] : [{ k: 0, x: 0, w: 1.2 }] }));
    p.at(0, T, zt - 0.18, () => { const y = twBjGreat(p, 4.3, 2.2, a, { n: 5, bays: [0.8, 0.95, 1.25, 0.95, 0.8], h1: a > 3 ? 1.56 : 1.48, h2: a > 3 ? 0.86 : 0.66, rise: a > 3 ? 1.06 : 0.94, brackets: a > 3, roof: a > 3 ? { skirt: 0.55 } : {} });
      for (const x of [-1.62, 1.62]) p.at(x, 1.12, 1.12, () => p.tkStreamer && p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -0.78, 0.09, 0.26, 0.98, 0.012, "lrfb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -0.84, 0.09, 0.26, 0.06, 0.013, "f"), p.box(0, 0.12, 0.09, 0.26, 0.05, 0.013, "f"); }));
      if (!p.far) for (const x of [-0.46, 0.46]) p.at(x, 1.24, 1.24, () => p.tkLantern({ kind: "paper", dye: 0.92, s: 0.28, hang: 0.04, tassel: true })); });
    p.at(2.05, 0, 1.55, () => twBjDrumTower(p, a, { w: 1.18, h: a > 3 ? 1.2 : 1.0, s: 0.88, green: a > 3 }));
    if (a > 3) p.at(-2.05, 0, 1.55, () => twBjDrumTower(p, a, { w: 1.18, h: 1.2, s: 0.88, green: true, bell: true })); else p.at(-2.02, 0, 1.32, Mt, () => twBjRoom(p, 1.7, 0.96, 1.22, 3, { v: 0, open: (k) => k === 0 ? [twBjDoor(3, 0.3, 0.56, 1.08, { leaves: 1 }), twBjWin(3, -0.38, 0.5, 0.46, 0.42)] : k === 1 ? [] : [], roof: { rise: 0.56, eave: 0.2, verge: 0.12, ends: "horn", endSize: 0.16 } }));
    for (const e of be) p.at(e * 1.68, 0, 2.66, () => twBjCourtWall(p, 2.0, a, { h: 0.62 })), p.at(e * 0.86, 0, a > 3 ? 2.35 : 1.7, () => p.twBLion(a > 3 ? 0.92 : 0.76, -e));
    p.at(0, 0, a > 3 ? 1.55 : 1.5, () => p.twBUrn(a > 3 ? 0.62 : 0.5)); twBjPoles(p, [[-1.15, 2.2], [1.15, 2.2]], a > 3 ? 3.5 : 3.1, 1.2); if (a === 3) p.at(1.1, 0, 0.98, () => p.tkPine(1.3, { turn: 0.6 })); for (const e of be) p.at(e * 1.12, 0, 0.72, () => p.twBUrn(0.55, "vat"));
    p.height = a > 3 ? 4.8 : 4.3;
  }
  function twBjAbbey(p, o) {
    // The temple: a small hall under green tiles, and the pagoda that all the country sees
    const a = Math.max(3, o.age), N = a > 3 ? 5 : 3, green = ["glaze", twBGreen, { dye: 0 }];
    p.use("cobble", 0xa39d90, { vary: 0 }), p.box(0, 0, 0.5, 3.7, 0.03, 2.8, "t");
    p.at(-0.72, 0, -0.85, () => { p.twBTerrace(2.25, 1.85, 0.26, { stairs: [{ k: 0, x: 0, w: 0.8 }] }); p.at(0, 0.26, -0.12, () => {
      twBjRoom(p, 1.85, 1.25, 1.36, a, { stuff: ["plaster", 0x9a4a38], open: (k) => k === 0 ? [{ x: 0, y: 0, w: 1.6, h: 1.18, deep: 0.10, as: "none" }] : k === 1 ? [{ x: 0, y: 0.5, w: 0.5, h: 0.5, arch: "disc", deep: 0.08, as: "twBNet", hex: twBRed, pane: ["paper", 0xb7a67e, { glow: 0.3, vary: 0 }] }] : [], roof: { green: true, skirt: 0.5, eave: 0.36, rise: 0.92, lift: 0.18, ends: "owl", endSize: 0.24, beasts: 0 } });
      p.at(0, 0, 0.625 - 0.08, () => p.twBLeaves(1.6, 1.18, 4, { dye: 0.92 })); p.keep(() => { p.use("lacquer", twBBeam), p.box(0, 1.20, 0.64, 1.86, 0.14, 0.06, "fbu"); }); }); });
    // the pagoda: eight sides would be truer, six are calmer
    p.at(1.02, 0, -0.98, () => { const r0 = a > 3 ? 0.62 : 0.66, L = []; for (let i = 0; i < N; i++) { const r = r0 - i * (a > 3 ? 0.062 : 0.09), h = i ? (a > 3 ? 0.60 : 0.72) - i * 0.03 : 1.15; L.push({ n: 6, r, h, stuff: ["plaster", 0xcfc6b2], posts: ["lacquer", twBRed, {}, 0.08], open: (k) => k === 0 && !i ? [{ x: 0, y: 0, w: 0.44, h: 0.92, arch: "round", deep: 0.1, as: "door", dye: 0.95, step: false }] : k % 2 === 0 ? [{ x: 0, y: i ? 0.12 : 0.4, w: Math.min(0.28, r * 0.5), h: i ? 0.30 : 0.42, arch: "round", deep: 0.05, as: "dark", hex: 0x4b3526 }] : [], more: (k, l) => { i && !p.far && p.at(0, -0.02, 0.055, () => { p.use("lacquer", twBRed), p.box(0, 0.13, 0, l + 0.05, 0.03, 0.03, "ftb"), p.box(0, 0.03, 0, l + 0.05, 0.03, 0.03, "ftb"); }); } }); }
      p.use("ashlar", 0xb5ae9e), p.turn([[r0 * 1.45, 0], [r0 * 1.42, 0.16]], 6, { exact: true, from: Math.PI / 6 }); p.at(0, 0.16, 0, () => p.tkStack(L, { cover: green, skirt: { out: 0.27, fall: 0.17, lift: 0.10, style: "rows", pitch: 0.2, rafters: false, under: 0x5e4334, ridgeWide: 0.07, ridgeHigh: 0.07 }, roof: { rise: 0.5, eave: 0.27, tip: "spire", tipSize: a > 3 ? 0.9 : 0.75, tipStuff: "gilt", tipHex: 0xa98a48 } })); });
    // the court: wall, gate, burner, an old pine
    for (const e of be) p.at(e * 1.17, 0, 1.68, () => p.twBYard(1.28, 0.8, { stuff: ["plaster", 0x9a4a38], foot: ["ashlar", 0x9f998b, 0.2], t: 0.17 })); p.at(1.73, 0, 0.78, Mt, () => p.twBYard(1.7, 0.8, { stuff: ["plaster", 0x9a4a38], foot: ["ashlar", 0x9f998b, 0.2], t: 0.17, ends: "l" })); p.at(0, 0, 1.68, () => twBjWicket(p, a, { w: 0.86, h: 1.42, green: true }));
    p.at(-0.1, 0, 0.92, () => p.twBUrn(0.66)), p.smoke(-0.1, 0.6, 0.92), p.at(-1.35, 0, 0.95, () => p.tkPine(1.7, { turn: 2.2 })), p.at(0.95, 0, 0.85, () => p.tkLantern({ kind: "stone", s: 0.75 })), a > 3 && p.at(1.35, 0, 1.2, () => p.rock(0.4, 0.3, 0.35, { hex: 0x9c988c })); twBjPoles(p, [[-0.62, 1.42], [0.62, 1.42]], 2.4, 0.85, { shape: "tail", high: 0.5 });
    p.height = a > 3 ? 4.9 : 4.2;
  }
  function twBjBarracks(p, o) {
    // A drill ground: the long hall behind, the platform with drum and flag from which the captain commands
    const a = o.age;
    p.at(0.05, 0, 0.55, () => p.ground(3.6, 2.6, { stuff: "soil", hex: 0xa08c68 }));
    p.at(-0.08, 0, -1.18, () => {
      const w = 3.35, d = 1.18, h = 1.45; if (a > 2) p.use("ashlar", 0xaaa394), p.box(0, 0, 0.1, w + 0.2, 0.12, d + 0.3, "lrft");
      p.at(0, a > 2 ? 0.12 : 0, 0, () => { twBjRoom(p, w, d, h, a, { v: 1, open: (k) => k === 0 ? a > 2 ? [{ x: 0, y: 0, w: 3.0, h: 1.26, deep: 0.10, as: "none" }] : [twBjDoor(a, 0, 0.86, 1.24), twBjWin(a, -0.95, 0.55, 0.55, 0.48), twBjWin(a, 0.95, 0.55, 0.55, 0.48)] : k === 1 ? [twBjWin(a, 0, 0.6, 0.4, 0.42)] : [], roof: { rise: a === 1 ? 0.92 : 0.8, eave: 0.32, verge: a > 1 ? 0.05 : 0.2, skirt: a > 3 ? 0.5 : 0 } });
        if (a > 2) p.at(0, 0, d / 2 - 0.10, () => { for (const [x, l, n, dy] of [[-1.02, 0.96, 3, 0], [0, 1.08, 4, 0.92], [1.02, 0.96, 3, 0]]) p.at(x, 0, 0, () => p.twBLeaves(l, 1.26, n, { dye: dy })); }), p.keep(() => { p.use("lacquer", twBBeam), p.box(0, 1.28, d / 2 + 0.01, w - 0.1, 0.15, 0.05, "fu"); });
        if (a > 1 && a < 4) for (const s of be) p.at(s * (w / 2 + 0.05), 0, 0, s > 0 ? 0 : Math.PI, () => p.twBGable(d, h, a === 1 ? 0.92 : 0.8, { stuff: twBjWall(a, 1), n: a > 2 ? 2 : 1, foot: ["brick", 0x77746c, 0.34], over: 0.18, t: 0.15 }));
      });
    });
    // the platform: earth, then brick; steps on the left; drum, flag, a sunshade in the army's colour
    p.at(1.12, 0, 0.72, () => { const h = a > 2 ? 0.95 : 0.72, w = 1.2; p.use(...(a === 1 ? ["mud", 0xa88c64] : a === 2 ? ["mud", 0xb09a74] : twBjBrick)), p.box(0, 0, 0, w + 0.1, h, w + 0.1, "lrfbt", w, w), p.use(...(a > 1 ? ["ashlar", 0xaaa394] : ["oak", 0x6b563e])), p.box(0, h, 0, w + 0.06, 0.06, w + 0.06, "lrfbtu"); p.at(-w / 2 - 0.02, 0, 0, -Mt, () => { p.use(...(a > 2 ? ["ashlar", 0xb5ae9e] : ["oak", 0x7d664b])); for (let i = 0; i < 4; i++) p.box(0, 0, (3.5 - i) * 0.13, 0.55, h * (i + 1) / 5, 0.135, "lrft"); });
      p.at(0, h + 0.06, 0, () => { p.at(-0.22, 0, -0.16, 0.6, () => p.twBDrum(0.26)), p.at(0.42, 0, -0.42, () => p.twBFlag(2.4, 1.35, { wood: 0x7a3a2c, hem2: 0xcdb070 })); if (a > 2) p.sides(w - 0.02, w - 0.02, (l, k) => k !== 3 && p.at(0, 0, -0.02, () => p.tkRail(l, 0.3, { style: "stone", hex: 0xb7b0a0, bay: 0.5, ends: true }))); }); });
    // racks, straw men to strike, a gate of poles
    p.at(-1.45, 0, 0.1, Mt, () => p.rack(1.0)), p.at(-0.55, 0, 0.35, () => p.pell()), p.at(-0.05, 0, 0.9, 0.4, () => p.pell()), p.at(-1.42, 0, 1.0, () => p.stores(3)); if (a > 1) p.at(0.25, 0, -0.25, () => p.twBUrn(0.5, "vat"));
    for (const [x, l] of [[-1.25, 1.1], [0.95, 1.5]]) p.at(x, 0, 1.72, () => a === 1 ? p.wattle(l, 0.5) : p.twBYard(l, 0.6, { stuff: a === 2 ? ["plaster", twBWhite] : twBjBrick, foot: ["ashlar", 0x9f998b, 0.16], t: 0.16 })); twBjPoles(p, [[-0.62, 1.72], [0.12, 1.72]], 2.7, 0.95); if (a > 1) p.at(-1.72, 0, 0.8, Mt, () => p.twBYard(1.8, 0.6, { stuff: a === 2 ? ["plaster", twBWhite] : twBjBrick, foot: ["ashlar", 0x9f998b, 0.16], t: 0.16, ends: "r" })); else p.at(-1.72, 0, 0.8, Mt, () => p.wattle(1.8, 0.5));
    p.height = a > 3 ? 2.9 : 2.7;
  }
  function twBjRange(p, o) {
    // The archers' ground: an open pavilion to shoot from, marks of straw before a bank of beaten earth
    const a = o.age, n = 3;
    p.at(0.3, 0, 0.2, () => p.ground(3.0, 3.2, { stuff: "soil", hex: 0xa08c68 }));
    p.at(-1.05, 0, 0.35, () => { const w = 1.15, d = 2.55, h = 1.46; if (a > 1) p.use(...(a > 2 ? ["ashlar", 0xaaa394] : twBjBrick)), p.box(0, 0, 0, w + 0.34, 0.14, d + 0.3, "lrfbt");
      p.at(0, a > 1 ? 0.14 : 0, 0, () => { for (let i = 0; i <= n; i++) for (const e of be) twBjPost(p, e * w / 2, -d / 2 + i * d / n, h, 0.065, a); p.keep(() => { p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : 0x6a5038); for (const e of be) p.box(e * w / 2, h - 0.15, 0, 0.09, 0.15, d + 0.1, "lrfbu"); for (const e of be) p.box(0, h - 0.15, e * d / 2, w, 0.15, 0.09, "fbu"); });
        p.use(...(a === 1 ? ["thatch", 0xa08c5c] : a === 2 ? ["plaster", twBWhite] : twBjBrick)), p.box(-w / 2 + 0.02, 0, 0, 0.08, a > 2 ? 1.0 : 0.9, d, "lrfbt"); p.at(-0.18, 0, 0.55, Mt, () => p.rack(1.0)), p.at(-0.22, 0, -0.65, Mt, () => p.table(0.9, 0.36, 0.5));
        p.at(0, h, 0, Mt, () => twBjRoof(p, d, w, a, { rise: a === 1 ? 0.85 : 0.74, skirt: a === 2 ? 0 : 0.5, eave: 0.30, verge: 0.2, gable: ["lacquer", twBjWood(a)] })); if (a > 2) p.at(0, h - 0.16, d / 2 + 0.04, () => p.tkCurtain(w - 0.1, 0.3, { n: 3, dye: 0.95 })); else p.at(w / 2 + 0.05, h - 0.16, 0, Mt, () => p.tkCurtain(d - 0.3, 0.28, { n: 5, dye: 0.95 })); }); });
    p.at(0.85, 0, -1.5, () => { p.use("mud", 0xab9068), p.box(0, 0, 0, 2.0, 1.15, 0.42, "lrfbt", 1.9, 0.2); if (a > 1) p.at(0, 1.15, 0, () => p.twBCap(1.9, 0.2, { ends: "lr" })); }); for (const x of [0.2, 0.85, 1.5]) p.at(x, 0, -1.08, () => p.twBButt({ hex: 0xb39a62 }));
    p.at(0.35, 0, 1.35, () => { for (const x of [0, 0.5, 1.0]) p.at(x, 0, 0, () => p.quiver()); }); p.at(0.62, 0, 0.55, () => p.tkBamboo && p.twBTrays([0x8a5c36], { r: 0.16 })), p.at(1.45, 0, 0.85, () => p.tkBamboo(0.5, 0.5, a > 2 ? 2.4 : 2.0, { n: p.far ? 6 : 12 }));
    p.at(1.74, 0, 0.3, Mt, () => a === 1 ? p.wattle(2.4, 0.5) : p.twBYard(2.4, 0.56, { stuff: a === 2 ? ["plaster", twBWhite] : twBjBrick, t: 0.16 })), twBjPoles(p, [[-0.15, 1.72], [1.72, 1.72]], 2.7, 0.95); if (a > 3) p.at(-0.15, 0, -1.35, () => p.tkLantern({ kind: "stone", s: 0.7 }));
    p.height = 2.4;
  }
  function twBjStable(p, o) {
    const a = Math.max(1, o.age), h = 1.42, w = 3.4, d = 1.25, n = 4;
    p.at(0, 0, 0.55, () => p.ground(3.6, 2.5, { stuff: "soil", hex: 0x927b57 }));
    p.at(-0.02, 0, -1.12, () => {
      twBjRoom(p, w, d, h, a, { v: 2, skip: "f", roof: { rise: a === 1 ? 0.95 : 0.78, eave: 0.42, verge: a > 1 ? 0.05 : 0.18, skirt: a > 3 ? 0.45 : 0 }, open: (k) => k === 1 ? [twBjWin(a, 0, 0.7, 0.36, 0.36)] : [] });
      for (let i = 0; i <= n; i++) twBjPost(p, -w / 2 + 0.06 + i * (w - 0.12) / n, d / 2, h, 0.06, a); p.keep(() => { p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : 0x6a5038), p.box(0, h - 0.15, d / 2, w, 0.15, 0.09, "fbu"); p.use("soil", 0x5f4c36), p.box(0, 0.01, 0, w - 0.1, 0.01, d - 0.1, "t"); });
      for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; i && p.keep(() => { p.use("board", 0x7a664b), p.box(x - w / n / 2, 0, 0, 0.05, 0.85, d - 0.15, "lrfbt"); }); i % 2 ? p.at(x, 0, 0.18, 0, () => p.horse([0x6e4a30, 0x8d7a62][i >> 1])) : p.keep(() => { p.use("board", 0x86694a), p.box(x, 0, 0.32, 0.62, 0.42, 0.34, "lrfb"), p.use("thatch", 0xb0a052), p.box(x, 0.36, 0.32, 0.54, 0.08, 0.26, "lrfbt", 0.4, 0.14); }); }
      if (a > 1 && a < 4) for (const s of be) p.at(s * (w / 2 + 0.05), 0, 0, s > 0 ? 0 : Math.PI, () => p.twBGable(d, h, 0.78, { stuff: twBjWall(a, 2), n: 1, foot: ["brick", 0x77746c, 0.34], over: 0.16, t: 0.15 })); p.at(0, h - 0.17, d / 2 + 0.05, () => p.tkCurtain(w - 0.5, 0.26, { n: 7, dye: 0.95 }));
    });
    // tying posts of carved stone, a trough, hay under a hat of straw
    for (const x of [-1.0, -0.35, 0.3]) p.at(x, 0, 0.62, () => p.keep(() => { p.use(...(a > 1 ? ["ashlar", 0xa9a292] : ["oak", 0x7d664b])), p.box(0, 0, 0, 0.13, 0.78, 0.13, "lrfb", 0.11, 0.11), p.at(0, 0.78, 0, () => p.turn([[0.06, 0], [0.10, 0.08], [0.09, 0.18], [0, 0.23]], p.far ? 5 : 8)); }));
    p.at(-0.02, 0, 0.98, 1.9, () => p.horse(0x54392a)), p.at(-1.12, 0, 1.32, () => p.trough(0.9)), p.at(1.28, 0, 0.62, () => p.hay(0.36, 0.95)), p.at(1.02, 0, 1.3, -0.5, () => p.twBBarrow(0xb0a052)), p.at(0.42, 0, 1.42, () => p.basket(0.18, 0xb0a052));
    p.at(1.73, 0, 0.72, Mt, () => a === 1 ? p.wattle(1.9, 0.5) : p.twBYard(1.9, 0.56, { stuff: a === 2 ? ["plaster", twBWhite] : twBjBrick, t: 0.16, ends: "l" })), p.at(-1.73, 0, 0.72, Mt, () => a === 1 ? p.wattle(1.9, 0.5) : p.twBYard(1.9, 0.56, { stuff: a === 2 ? ["plaster", twBWhite] : twBjBrick, t: 0.16, ends: "r" })); twBjPoles(p, [[-1.68, 1.75], [1.66, 1.75]], 2.6, 0.95);
    p.height = 2.4;
  }
  twBook("jade", { house: twBjHome, hall: twBjHall, abbey: twBjAbbey, barracks: twBjBarracks, range: twBjRange, stable: twBjStable });
