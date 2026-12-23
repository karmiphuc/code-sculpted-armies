  // ===== How France builds: houses and hall =====
  // Loire, Burgundy and Paris, 12th to 16th century. First field stone and straw; then stone with steep flat tile and timber over the street; then slate, round towers under tall cones, windows with a stone cross;
  // at last the flamboyant years: carved dormers, open stair turrets, brick in diamonds between white stone, lead along the ridges.
  twRoofOf.france = [["thatch", 0xa39269], ["slate", 0x98674d], ["slate", 0x68665f], ["slate", 0x5e605c]];
  var twCfTile = ["slate", twCf.clay, { dye: 0.03 }], twCfSlate = ["slate", twCf.slate, { dye: 0.05 }], twCfBlue = ["slate", twCf.blue, { dye: 0.06 }], twCfWhite = ["ashlar", twCf.stone], twCfRough = ["rubble", twCf.rough], twCfDress = ["ashlar", twCf.dress], twCfMud = ["plaster", 0xc6b188], twCfLime = ["plaster", twCf.lime];
  var twCfDoor = (x, w = 0.62, h = 1.26, o = {}) => ({ x, y: 0, w, h, as: "door", dye: 1, deep: 0.13, ...o }), twCfCross = (x, y, w = 0.46, h = 0.66, o = {}) => ({ x, y, w, h, as: "twCCroisee", deep: 0.10, ...o }), twCfWin = (x, y, w = 0.42, h = 0.44, o = {}) => ({ x, y, w, h, as: "window", deep: 0.09, shutters: 1, ...o });
  // The backs and blind ends: windows few and small, but no bare wall, for towns are seen from every side. at: places along the wall
  var twCfRear = (at, y, w = 0.30, h = 0.42) => at.map((x) => twCfCross(x, y, w, h, { drip: false }));
  // Stone round corners, the coped gable of a stone house with its foot stones
  function twCfCoped(p, w, d, rise, cover, o = {}) {
    // a steep roof between two stone gables that stand above it
    for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => { p.use(...(o.gable || twCfRough)), p.gable(d, rise), p.at(0, 0, -0.16, Math.PI, () => p.gable(d, rise + 0.02)); p.use(...twCfDress); for (const t of be) p.beam([t * (d / 2 + 0.05), -0.05, -0.08], [0, rise + 0.10, -0.08], 0.20, 0.09, false), p.box(t * (d / 2 + 0.02), -0.16, -0.08, 0.16, 0.16, 0.22, "lrfbtu"); p.box(0, rise + 0.06, -0.08, 0.12, 0.16, 0.14, "lrfbt", 0.05, 0.05); });
    p.use(...cover); return p.roof(w - 0.18, d, { rise, eave: 0.16, verge: 0.0, sag: 0.03, tall: 0.15, rafters: false, ends: "none", ridge: "tile", ridgeSize: 0.05, ...o.roof });
  }
  // A chimney of stone at the end of a house, not of brick, with a flat hood on four small piers
  function twCfStack(p, w, d, h, hex = twCf.rough) { p.keep(() => { p.use("rubble", hex), p.box(0, 0, 0, w, h, d, "lrfb"); p.use(...twCfDress), p.box(0, h, 0, w + 0.08, 0.07, d + 0.08, "lrfbtu"); p.use("plaster", 0x2f2a24), p.box(0, h + 0.07, 0, w * 0.6, 0.12, d * 0.7, "lrfb"); p.use(...twCfDress); for (const s of be) for (const t of be) p.box(s * w * 0.38, h + 0.07, t * d * 0.42, 0.06, 0.13, 0.06, "lrfb"); p.box(0, h + 0.19, 0, w + 0.02, 0.06, d + 0.04, "lrfbtu", w * 0.7, d * 0.85), p.smoke(0, h + 0.3, 0); }); }
  function twCfFarm(p, a) {
    if (a === 1) {
      // The long house: field stone, one low door for man and beast, straw as steep as a tent
      p.at(0.05, 0, -0.42, () => {
        p.block(2.45, 1.45, [{ h: 1.30, stuff: twCfRough, open: (k) => k === 0 ? [twCfDoor(-0.30, 0.62, 1.16, { leaves: 1 }), twCfWin(0.62, 0.42, 0.36, 0.36, { mullion: 0 })] : k === 1 ? [twCfWin(0, 0.5, 0.26, 0.30, { shutters: 0, mullion: 0 })] : k === 2 ? [-0.62, 0.55].map((x) => twCfWin(x, 0.56, 0.24, 0.28, { shutters: 0, mullion: 0 })) : [] }], false);
        for (const s of be) p.at(s * 1.225, 1.30, 0, s * Mt, () => { p.use(...twCfRough), p.gable(1.45, 1.48), p.use(...twCfDress), p.at(0, 0.5, 0.01, () => p.keep(() => { p.use("plaster", 0x37302a), p.box(0, 0, 0, 0.16, 0.26, 0.01, "f"); })); });
        p.at(0, 1.30, 0, () => { p.thatch(2.44, 1.45, { rise: 1.46, hip: false, eave: 0.13, verge: 0.12, hex: twCf.straw, sag: 0.06, seed: 2 }); }), p.at(1.0, 2.35, 0, () => twCfStack(p, 0.30, 0.36, 0.72));
      });
      p.at(-1.12, 0, 0.62, 0.05, () => { p.use("oak", twCf.old); for (const s of be) p.box(s * 0.26, 0, 0.24, 0.06, 0.72, 0.06, "lrfb"); p.at(0, 0.98, -0.28, () => { p.thatch(0.64, 0.7, { rise: 0.22, eave: 0.06, verge: 0.06, hex: twCf.straw, thick: 0.10 }); }), p.woodpile(0.5, 0.5); });
      p.at(0.85, 0, 1.0, () => p.twCVines(1.1)), p.at(0.85, 0, 1.36, () => p.twCVines(1.1)), p.at(-0.42, 0, 1.1, () => p.basket(0.17, 0x4a3550, { stuff: "cloth" })), p.hens([[-0.1, 0.92], [-0.6, 1.28]]);
      p.at(0.28, 0, 1.38, () => p.flag(2.0, 0.85, { kind: "pennon", turn: -0.4 }));
    } else if (a === 2) {
      // The wine grower: the cellar at the ground, the room above it, a stair of stone along the front under a small roof
      const low = 1.18, up = 1.30; p.at(0.05, 0, -0.40, () => {
        p.block(2.1, 1.45, [{ h: low + up, stuff: twCfRough, quoins: twCfDress, open: (k) => k === 0 ? [twCfDoor(-0.62, 0.62, 1.0, { arch: "round", leaves: 2, step: false }), twCfDoor(0.62, 0.54, 1.18, { y: low + 0.02, step: false }), twCfCross(-0.35, low + 0.42, 0.44, 0.54)] : k === 1 ? [twCfWin(0, low + 0.42, 0.40, 0.46)] : k === 2 ? [...twCfRear([-0.52, 0.48], low + 0.44), { x: 0.1, y: 0.46, w: 0.09, h: 0.36, as: "slit", deep: 0.08 }] : twCfRear([0], low + 0.44) }], false);
        p.at(0, low + up, 0, () => { twCfCoped(p, 2.1, 1.45, 1.34, twCfTile); }), p.at(-0.92, low + up + 0.85, 0, () => twCfStack(p, 0.32, 0.42, 0.85));
        // the stair
        p.at(0.62, 0, 0.72, () => { p.use(...twCfRough), p.box(0.18, 0, 0.28, 0.90, low, 0.56, "lrfb"), p.use("ashlar", 0xaaa08a, { wear: 0.25 }), p.box(0.18, low - 0.02, 0.28, 0.94, 0.05, 0.60, "lrft"); for (let i = 0; i < 6; i++) p.box(-0.36 - i * 0.145, 0, 0.30, 0.15, low * (6 - i) / 7, 0.52, "lft"); p.use("oak", twCf.oak); for (const x of [-0.22, 0.58]) p.box(x, low, 0.52, 0.07, 1.16, 0.07, "lrfb"); p.at(0.18, low + 1.44, 0.02, () => { p.use(...twCfTile), p.tkPent(1.06, { out: 0.68, fall: 0.38, curve: 0, tall: 0.15, seal: false }); }); });
      });
      p.at(-0.90, 0, 0.82, () => p.barrel()), p.at(-1.2, 0, 0.62, 0.3, () => p.barrel()), p.at(-0.85, 0, 1.30, () => p.twCVines(1.0)), p.at(1.22, 0, 1.12, () => p.basket(0.17, 0x4a3550, { stuff: "cloth" })), p.at(0.35, 0, 1.28, 0.2, () => p.bench(0.6)); p.at(1.36, 0, 0.62, () => p.flag(2.5, 0.85, { kind: "pennon", turn: -0.4 }));
    } else {
      // A squire's house: stone, windows with a cross, a round stair tower under its cone; then finer, with a carved dormer
      const four = a > 3, h1 = 1.38, h2 = four ? 1.2 : 1.12, st = four ? twCfWhite : twCfRough, cover = twCfTile;
      p.at(0.22, 0, -0.46, () => {
        p.block(2.0, 1.42, [{ h: h1, stuff: st, quoins: four ? null : twCfDress, plinth: twCfDress, plinthHigh: 0.16, open: (k) => k === 0 ? [twCfDoor(0.12, 0.60, 1.22, { arch: four ? "four" : "round" }), twCfCross(0.70, 0.52, 0.42, 0.56)] : k === 1 ? [twCfCross(0, 0.5, 0.44, 0.58)] : k === 2 ? twCfRear([0.42], 0.56) : [] }, { h: h2, stuff: st, quoins: four ? null : twCfDress, open: (k) => k === 0 ? [twCfCross(0.12, 0.34, 0.42, 0.62), twCfCross(0.70, 0.34, 0.42, 0.62)] : k === 1 ? [twCfCross(0, 0.34, 0.44, 0.62)] : k === 2 ? twCfRear([-0.45, 0.42], 0.36, 0.34, 0.52) : twCfRear([-0.28], 0.38) }], false);
        p.use(...twCfDress), p.at(0, h1 - 0.02, 0, () => p.band(2.0, 1.42, 0, 0.07, 0.035)), p.at(0, h1 + h2 - 0.07, 0, () => p.band(2.0, 1.42, 0, 0.09, 0.05));
        p.at(0, h1 + h2, 0, () => { if (four) p.twCPavilion(2.0, 1.42, 1.34, { cover, run: 0.5 }), p.at(0.36, -0.02, 0.70, () => p.twCLucarne(0.60, 0.66, 0.85, { cover })); else twCfCoped(p, 2.0, 1.42, 1.32, cover), p.at(0.36, -0.02, 0.70, () => p.twCLucarne(0.54, 0.56, 0.8, { cover, plain: true, stone: twCfWhite })); });
        p.at(0.78, h1 + h2 + 0.55, -0.18, () => twCfStack(p, 0.34, 0.44, four ? 1.25 : 1.15, four ? twCf.stone : twCf.rough));
      });
      p.at(-0.92, 0, 0.10, () => p.twCRound(0.44, h1 + h2 + 0.22, { walk: false, stone: st, cover: four ? twCfBlue : twCfSlate, rise: four ? 1.55 : 1.35, strings: [h1 - 0.02], windows: [[0.5, 1.62, 0.8], [0.2, 0.75, 0.7], [1.1, 2.2, 0.7]], flag: 0.75 }));
      p.at(0.35, 0, 0.75, () => p.ground(1.5, 0.8, { stuff: "cobble", hex: 0xa39a86 })), four ? (p.at(0.92, 0, 1.12, () => p.bed(0.8, 0.5)), p.at(-0.35, 0, 1.15, () => p.tkFig(0.72, { r: 0.18 })), 0) : (p.at(0.95, 0, 1.08, () => p.twCVines(0.9)), p.at(-0.42, 0, 1.12, () => p.barrel())), p.at(1.3, 0, 0.55, () => p.stores(1));
    }
    p.height = [2.9, 3.9, 4.6, 5.0][a - 1];
  }
  // One storey of timber: slender posts and crosses of Saint Andrew under the windows
  function twCfPan(p, w, d, h, o = {}) { return { h, jet: o.jet ?? 0.12, jetSides: o.sides || "f", stuff: o.stuff || twCfLime, frame: { bays: o.bays || Math.max(3, Math.round(w / 0.42)), rails: [h * 0.40], brace: o.brace || "cross", hex: o.hex || twCf.oak, size: 0.075 }, open: o.open }; }
  function twCfTown(p, a) {
    if (a === 1) {
      // The gable to the lane, two great curved trees for a frame, clay between
      p.at(0, 0, -0.18, -Mt, () => {
        const w = 2.0, d = 1.72; p.block(w, d, [{ h: 1.22, stuff: twCfMud, frame: { bays: 3, rails: [], brace: "foot", size: 0.10, hex: 0x705c46 }, plinth: twCfRough, plinthHigh: 0.24, open: (k) => k === 1 ? [twCfDoor(0.34, 0.60, 1.16), twCfWin(-0.42, 0.48, 0.42, 0.40, { shutters: 1, mullion: 1 })] : k === 0 ? [twCfWin(0, 0.52, 0.32, 0.32, { shutters: 0, mullion: 0 })] : k === 3 ? [twCfWin(0.1, 0.5, 0.36, 0.36, { mullion: 1 })] : [] }], false);
        p.at(w / 2, 0, 0, Mt, () => { p.at(0, 1.22, 0, () => { p.use(...twCfMud), p.gable(d, 1.55); p.use("oak", 0x705c46); const L = twCSmooth([[-d / 2 + 0.06, -1.0], [-d / 2 + 0.10, 0], [-d / 2 + 0.42, 0.85], [0.06, 1.55]], p.far ? 2 : 4); for (const s of be) for (let i = 0; i + 1 < L.length; i++) p.beam([s * L[i][0], L[i][1], 0.03], [s * L[i + 1][0], L[i + 1][1], 0.03], 0.12, 0.08, false); p.box(0, 0.62, 0.03, d * 0.62, 0.09, 0.07, "lrftu"); p.at(0, 0.16, 0.02, () => { p.use("oak", 0x705c46), p.box(0, -0.04, 0, 0.46, 0.44, 0.06, "lrftu"), p.at(0, 0, 0.03, () => p.window(0.36, 0.36, { mullion: 1, deep: 0.02, sill: false })); }); }); });
        p.at(-w / 2, 1.22, 0, -Mt, () => { p.use(...twCfMud), p.gable(d, 1.55); }), p.at(0, 1.22, 0, () => p.thatch(w, d, { rise: 1.56, hip: false, eave: 0.24, verge: 0.22, hex: 0x9c8c66, sag: 0.05, seed: 5 })), p.at(-0.45, 2.45, 0.0, () => twCfStack(p, 0.34, 0.34, 0.72));
      });
      p.at(-1.1, 0, 1.12, () => p.flag(2.1, 0.85, { kind: "pennon", turn: -0.4 })), p.at(0.95, 0, 1.05, () => p.stores(2)), p.at(-1.2, 0, 0.2, Mt, () => p.woodpile(0.8, 0.44)), p.hens([[0.1, 1.15], [0.35, 1.3]]);
    } else {
      // Gable houses shoulder to shoulder over a shop: stone below, timber above that leans over the street on carved heads
      const three = a > 2, four = a > 3, w = 1.72, d = 1.9, h = 1.40, cover = a === 2 ? twCfTile : four ? twCfBlue : twCfSlate, up = [0, 0, 1.10, 1.0, 0.98][a], hex = [0, 0, 0x6b5642, 0x5f4c3a, 0x6a4a38][a], fill = [0, 0, twCfMud, twCfLime, ["brick", 0xb98f72]][a];
      p.at(-0.20, 0, -0.44, -Mt, () => {
        const win = (y, W = 0.36, H = 0.54) => [-0.30, 0.44].map((x) => twCfWin(x, y, W, H, { shutters: 1, leaves: 1, mullion: 1, transom: 0.6 }));
        const ground = { h, stuff: a === 2 ? twCfRough : twCfWhite, plinth: twCfDress, plinthHigh: 0.18, quoins: a === 2 ? twCfDress : null, open: (k) => k === 1 ? [{ x: -0.34, y: 0.46, w: 0.66, h: 0.76, deep: 0.14, arch: a === 2 ? "round" : "four", as: "window", mullion: 0, transom: 0, glass: 0x4a4238 }, twCfDoor(0.46, 0.56, 1.24, { arch: a === 2 ? "round" : "four" })] : k === 0 ? [twCfCross(0.2, 0.5, 0.36, 0.5)] : k === 3 ? twCfRear([-0.36, 0.40], 0.54) : [] };
        const fl = [ground, twCfPan(p, w, d, up, { hex, stuff: fill, jet: 0.17, sides: "r", brace: a === 2 ? "foot" : "cross", open: (k) => k === 1 ? win(up * 0.40) : k === 0 ? [twCfWin(0.3, up * 0.40, 0.40, 0.5, { shutters: 0, mullion: 1 })] : k === 3 ? [twCfWin(0, up * 0.40, 0.36, 0.48, { leaves: 1, mullion: 1 })] : [] })]; if (three) fl.push(twCfPan(p, w, d, up * 0.92, { hex, stuff: fill, jet: 0.12, sides: "r", open: (k) => k === 1 ? win(up * 0.36, 0.36, 0.48) : k === 3 || k === 0 ? [twCfWin(k ? 0 : -0.2, up * 0.36, 0.34, 0.44, { shutters: 0, mullion: 1 })] : [] }));
        const B = p.block(d, w, fl, false); p.at(B.x, B.y, B.z, () => {
          const rise = 1.30, gw = B.d; p.at(B.w / 2, 0, 0, Mt, () => { p.use(...fill), p.gable(gw, rise), p.gableFrame(gw, rise, { hex, posts: four ? 5 : 4, collar: 0.42, size: 0.07 }); p.at(0, 0.10, 0.012, () => { p.use("oak", hex), p.box(0, -0.05, 0, 0.42, 0.48, 0.04, "lrftu"), p.at(0, 0, 0.022, () => p.window(0.32, 0.38, { mullion: 1, deep: 0.02, sill: false })); }); }), p.at(-B.w / 2, 0, 0, -Mt, () => { p.use(...fill), p.gable(gw, rise); });
          p.use(...cover), p.roof(B.w, gw, { rise, eave: 0.16, verge: 0.24, sag: 0.03, tall: 0.15, rafters: false, ridge: "tile", bargeHex: hex, barge: 0.11 }), p.at(B.w / 2 + 0.2, rise + 0.02, 0, () => p.flag(0.85, 0.75, { kind: "pennon", turn: Mt - 0.4 }));
          if (three) p.at(0.05, 0.12, gw / 2 - 0.16, () => p.dormer(0.46, 0.44, 0.6, { wall: fill, roof: { cover } })); p.at(-0.55, 0.75, -0.30, () => twCfStack(p, 0.40, 0.32, 1.15));
        });
      });
      // the board of the shop let down for goods, a sign on an iron arm, painted shutters
      p.at(-0.54, 0, 0.52, () => { p.use("board", 0xe2dccb, { dye: 0.95 }), p.box(0, 0.44, 0.17, 0.72, 0.05, 0.34, "lrfbtu"), p.use("oak", twCf.oak); for (const s of be) p.beam([s * 0.3, 0.02, 0.0], [s * 0.3, 0.44, 0.28], 0.04); p.at(0, 0.49, 0.17, () => a === 2 ? p.heap(0.56, 0.24, 0xa8743c, { size: 0.05 }) : p.rolls(0.6, 0.26, [0xd8cbb0, 0x7f4038, 0x5b6a72, 0x9c8450])); });
      p.at(0.66, 1.62 + 0.1, 0.62, () => { p.use("iron", twCf.iron), p.beam([0, 0.44, 0], [0, 0.44, 0.42], 0.03), p.at(0, 0.38, 0.24, Mt, () => p.banner(0.34, 0.46, { tail: "point" })); });
      // the neighbour, one storey lower, its eaves to the street
      p.at(1.02, 0, -0.52, () => { const hh = a === 2 ? 1.36 : 2.35, st = four ? ["brick", twCf.brick] : a === 3 ? twCfWhite : twCfRough; p.block(0.86, 1.5, [{ h: hh, stuff: st, quoins: twCfDress, open: (k) => k === 0 ? [twCfDoor(0, 0.54, 1.2, { arch: four ? "four" : "round" }), ...(a > 2 ? [twCfCross(0, 1.58, 0.42, 0.52)] : [])] : k === 1 ? [twCfCross(0, a > 2 ? 1.55 : 0.5, 0.42, 0.54), ...(a > 2 ? [twCfCross(0.0, 0.5, 0.36, 0.5)] : [])] : k === 2 ? twCfRear([0], a > 2 ? 1.58 : 0.55) : [], more: (k, len) => { four && k < 2 && p.twCDiaper(len - 0.2, hh, [{ x: 0, y: 0, w: 0.62, h: 2.2 }], { a: 0.34, b: 0.42 }); } }], false), p.at(0, hh + 0.04, 0, () => { p.use(...(a === 3 ? twCfTile : cover)), p.roof(0.86, 1.5, { rise: a === 2 ? 0.95 : 1.12, eave: 0.16, verge: 0.12, sag: 0.02, tall: 0.15, rafters: false, ridge: "tile", hip: [0, 0.4], gable: 0 }); p.at(0.43, 0, 0, Mt, () => { p.use(...st), p.gable(1.5, (a === 2 ? 0.95 : 1.12), { cut: 0.4 }); }); }); });
      p.at(1.28, 0, 0.62, () => p.barrel()), p.at(0.28, 0, 1.05, () => p.stores(2)), p.at(-1.18, 0, 1.12, () => p.crate(0.34));
    }
    p.at(0, 0, 0.9, () => p.ground(2.4, 0.9, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0xa39a86 : 0x86735a }));
    p.height = [2.9, 4.2, 5.0, 5.0][a - 1];
  }
  function twCfYard(p, a) {
    if (a === 1) {
      // A hut and its oven: two roofs of straw at right angles
      p.at(-0.25, 0, -0.35, () => { p.block(1.7, 1.42, [{ h: 1.16, stuff: twCfMud, frame: { bays: 3, rails: [], brace: "foot", size: 0.09, hex: 0x705c46 }, plinth: twCfRough, plinthHigh: 0.24, open: (k) => k === 0 ? [twCfDoor(-0.32, 0.60, 1.10), twCfWin(0.44, 0.46, 0.38, 0.36, { mullion: 0 })] : k === 2 ? [twCfWin(-0.3, 0.48, 0.32, 0.32, { mullion: 0 })] : [] }], { thatch: true, rise: 1.32, hip: true, hex: 0x988862, eave: 0.24, seed: 7 }); p.at(0.35, 2.0, -0.05, () => twCfStack(p, 0.32, 0.32, 0.62)); });
      p.at(0.98, 0, -0.30, () => { p.use(...twCfRough), p.box(0, 0, 0, 0.86, 0.62, 0.92, "lrfb"), p.use("mud", 0xb09470), p.at(0, 0.6, 0, () => p.dome(0.42, 0.42, { plain: true })), p.use("plaster", 0x2b2420), p.at(0, 0.66, 0.40, () => p.lean(-0.35, 0, () => p.box(0, 0, 0.0, 0.26, 0.2, 0.01, "f"))); p.use("oak", twCf.old); for (const s of be) p.box(s * 0.44, 0, 0.52, 0.07, 1.22, 0.07, "lrfb"); p.at(0, 1.2, 0.0, () => p.thatch(0.95, 1.05, { rise: 0.42, eave: 0.08, verge: 0.08, hex: 0x988862, thick: 0.12 })); });
      p.at(-0.9, 0, 1.02, () => p.wattle(1.0, 0.4)), p.at(-1.38, 0, 0.62, Mt, () => p.wattle(0.8, 0.4)), p.at(-0.9, 0, 0.78, () => p.twCVines(0.8, { grapes: false })), p.at(0.62, 0, 1.0, 0.3, () => p.table(0.6, 0.36, 0.45)), p.hens([[0.1, 0.9], [0.25, 1.2]]), p.at(-1.38, 0, 1.08, () => p.flag(2.0, 0.85, { kind: "pennon", turn: -0.4 }));
    } else if (a === 2) {
      // Stone with a tiled roof, a dovecote at the corner
      p.at(0.28, 0, -0.42, () => { p.block(1.95, 1.4, [{ h: 1.42, stuff: twCfRough, quoins: twCfDress, open: (k) => k === 0 ? [twCfDoor(0.38, 0.60, 1.22, { arch: "round" }), twCfCross(-0.32, 0.5, 0.44, 0.54)] : k === 1 ? [twCfWin(0, 0.5, 0.42, 0.44)] : k === 2 ? twCfRear([-0.45, 0.42], 0.56) : twCfRear([0.1], 0.56) }], false), p.at(0, 1.42, 0, () => { twCfCoped(p, 1.95, 1.4, 1.22, twCfTile), p.at(-0.2, 0.06, 0.52, () => p.dormer(0.46, 0.42, 0.6, { wall: twCfMud, roof: { cover: twCfTile } })); }), p.at(0.80, 2.2, 0, () => twCfStack(p, 0.32, 0.42, 0.85)); });
      p.at(-1.0, 0, 0.30, () => p.twCRound(0.40, 2.3, { walk: false, stone: twCfRough, cover: twCfTile, rise: 1.05, strings: [1.55], slits: [], windows: [[0.4, 1.76, 0.55], [1.2, 1.76, 0.55]] }));
      p.at(0.95, 0, 0.95, () => p.bed(0.9, 0.6)), p.at(0.95, 0, 1.32, () => p.wattle(1.0, 0.3)), p.at(-0.2, 0, 1.05, () => p.well ? p.barrel() : 0), p.at(-1.0, 3.36, 0.30, () => p.flag(0.8, 0.8, { kind: "pennon", turn: -0.4 }));
    } else if (a === 3) {
      // A burgher's stone house with a turret on its corner
      const h1 = 1.4, h2 = 1.15; p.at(-0.05, 0, -0.42, () => {
        p.block(2.15, 1.5, [{ h: h1, stuff: twCfWhite, plinth: twCfDress, plinthHigh: 0.2, open: (k) => k === 0 ? [twCfDoor(-0.55, 0.62, 1.24, { arch: "ogee" }), { x: 0.42, y: 0.42, w: 0.78, h: 0.80, deep: 0.13, as: "window", arch: "four", glass: 0x4a4238, mullion: 2 }] : k === 1 ? [twCfCross(-0.3, 0.5, 0.40, 0.54)] : k === 2 ? twCfRear([-0.5, 0.45], 0.56) : [] }, { h: h2, stuff: twCfWhite, open: (k) => k === 0 ? [twCfCross(-0.55, 0.32, 0.46, 0.62), twCfCross(0.25, 0.32, 0.46, 0.62)] : k === 1 ? [twCfCross(-0.35, 0.32, 0.42, 0.62)] : k === 2 ? twCfRear([-0.5, 0.45], 0.34, 0.34, 0.54) : twCfRear([0], 0.36) }], false), p.use(...twCfDress), p.at(0, h1 - 0.02, 0, () => p.band(2.15, 1.5, 0, 0.08, 0.04)), p.at(0, h1 + h2 - 0.08, 0, () => p.band(2.15, 1.5, 0, 0.09, 0.05));
        p.at(0, h1 + h2, 0, () => { twCfCoped(p, 2.15, 1.5, 1.32, twCfSlate, { gable: twCfWhite }), p.at(-0.55, -0.02, 0.74, () => p.twCLucarne(0.50, 0.54, 0.8, { cover: twCfSlate, plain: true })), p.at(0.22, -0.02, 0.74, () => p.twCLucarne(0.50, 0.54, 0.8, { cover: twCfSlate, plain: true })); }), p.at(-0.86, h1 + h2 + 0.75, 0, () => twCfStack(p, 0.34, 0.44, 1.05, twCf.stone)), p.at(1.02, h1 + 0.42, 0.70, () => p.twCPerch(0.27, 1.18, { cover: twCfSlate, rise: 1.0, flag: 0.7 }));
      });
      p.at(0.42, 1.30, 0.34, () => p.awning(0.95, 0.52, 0.16, { poles: 0, dye: 1 })), p.at(0.55, 0, 0.72, () => p.table(0.8, 0.34, 0.45)), p.at(0.55, 0.45, 0.72, () => p.rolls(0.7, 0.26, [0xd8cbb0, 0x7f4038, 0x5b6a72, 0x9c8450])), p.at(-1.15, 0, 0.75, () => p.barrel()), p.at(1.25, 0, 0.95, () => p.stores(2));
    } else {
      // Brick in diamonds between chains of white stone, a tall slate roof, a wall with its gate to the street
      const h1 = 1.36, h2 = 1.18; p.at(-0.15, 0, -0.62, () => {
        const open1 = (k) => k === 0 ? [twCfDoor(0.30, 0.60, 1.24, { arch: "four" }), twCfCross(-0.52, 0.46, 0.46, 0.64)] : k === 1 ? [twCfCross(0, 0.46, 0.44, 0.62)] : k === 2 ? twCfRear([0.38], 0.52, 0.34, 0.5) : [], open2 = (k) => k === 0 ? [twCfCross(-0.52, 0.30, 0.46, 0.66), twCfCross(0.30, 0.30, 0.46, 0.66)] : k === 1 ? [twCfCross(0, 0.30, 0.44, 0.62)] : k === 2 ? twCfRear([-0.42, 0.38], 0.32, 0.34, 0.54) : [], pad = (L) => L.map((q) => ({ ...q, w: q.w + 0.16, y: Math.max(0, q.y - 0.05), h: q.h + 0.14 }));
        const chain = (open) => (k, len) => { p.keep(() => { k < 2 && p.twCDiaper(len - 0.3, open === open1 ? h1 : h2, pad(open(k)), { a: 0.36, b: 0.42 }); p.use(...twCfDress); for (const q of open(k)) for (const s of be) for (let i = 0; i < (p.far ? 1 : 4); i++) { const n = p.far ? 1 : 4, H = (q.h + 0.1) / n; p.box(q.x + s * (q.w / 2 + 0.055), Math.max(0, q.y - 0.03) + i * H, 0.006, i % 2 ? 0.10 : 0.17, H - 0.006, 0.02, "lrftu"); } }); };
        p.block(1.95, 1.42, [{ h: h1, stuff: ["brick", twCf.brick], quoins: twCfDress, plinth: twCfDress, plinthHigh: 0.22, open: open1, more: chain(open1) }, { h: h2, stuff: ["brick", twCf.brick], quoins: twCfDress, open: open2, more: chain(open2) }], false), p.use(...twCfDress), p.at(0, h1 - 0.03, 0, () => p.band(1.95, 1.42, 0, 0.09, 0.04)), p.at(0, h1 + h2 - 0.08, 0, () => p.band(1.95, 1.42, 0, 0.10, 0.06));
        p.at(0, h1 + h2, 0, () => { p.twCPavilion(1.95, 1.42, 1.28, { cover: twCfBlue, run: 0.46 }), p.at(-0.12, -0.02, 0.71, () => p.twCLucarne(0.62, 0.66, 0.85, { cover: twCfBlue })); }), p.at(-0.70, h1 + h2 + 0.5, -0.1, () => p.keep(() => { p.use("brick", twCf.brick), p.box(0, 0, 0, 0.36, 1.45, 0.46, "lrfb"), p.use(...twCfDress), p.box(0, 1.45, 0, 0.44, 0.08, 0.54, "lrfbtu"), p.box(0, 0.75, 0, 0.40, 0.06, 0.50, "lrfbtu"), p.use("plaster", 0x37312a), p.box(0, 1.54, 0, 0.24, 0.01, 0.34, "t"), p.smoke(0, 1.6, 0); }));
      });
      p.at(1.02, 0, -0.15, () => p.twCStair(0.36, h1 + h2 + 0.30, { cover: twCfBlue, rise: 1.15, lit: [[0, 0.95], [1, 1.75], [0, 2.3]], flag: 0.75 }));
      const W = (x, z, l, t = 0) => p.at(x, 0, z, t, () => { p.use("brick", twCf.brick), p.box(0, 0, 0, l, 0.62, 0.13, "lrfb"), p.use(...twCfDress), p.box(0, 0, 0, l, 0.14, 0.17, "lrfbt"), p.box(0, 0.62, 0, l, 0.08, 0.20, "lrfbtu"); }); W(-0.98, 1.34, 0.86), W(1.02, 1.34, 0.78), W(-1.38, 0.72, 1.2, Mt), W(1.38, 0.80, 1.05, Mt);
      p.at(0.05, 0, 1.34, () => { p.use(...twCfDress), p.wall(1.18, 1.56, { open: [{ x: 0, y: 0, w: 0.78, h: 1.30, arch: "four", deep: 0.12, as: "none" }] }), p.at(0, 0, -0.18, Math.PI, () => p.wall(1.18, 1.56, { open: [{ x: 0, y: 0, w: 0.78, h: 1.30, arch: "four", deep: 0.06, as: "none" }] })); for (const s of be) p.box(s * 0.58, 0, -0.09, 0.02, 1.56, 0.18, "lr"), p.at(s * 0.58, 1.1, -0.06, () => p.twCPinnacle(0.92, 0.11)); p.at(0, 1.56, 0, () => { p.use(...twCfDress), p.gable(1.1, 0.42), p.at(0, 0, -0.18, Math.PI, () => p.gable(1.1, 0.42)), p.twCGable(1.1, 0.42, { pins: false }); }); for (const s of be) p.at(s * 0.40, 0, -0.16, s * 1.2, () => { p.use("board", 0xe2dccb, { dye: 0.95 }), p.box(-s * 0.18, 0.02, 0, 0.36, 1.16, 0.045, "lrfbt"); }); });
      p.at(-0.82, 0, 0.72, () => p.bed(0.7, 0.6)), p.at(0.72, 0, 0.85, () => p.tkFig(0.7, { r: 0.17 }));
    }
    p.at(0, 0, 0.85, () => p.ground(2.4, 0.9, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0xa39a86 : 0x86735a }));
    p.height = [2.9, 3.4, 4.6, 5.0][a - 1];
  }
  twBook("france", { house(p, o) { [twCfFarm, twCfTown, twCfYard][o.v % 3](p, o.age); } });

  // ----- The hall: a lord's great tower and the house that grows round it -----
  // A length of wall round the court, coped with stone or tile; and its gate
  function twCfCourt(p, x, z, l, turn, a, h = 0.74) { p.at(x, 0, z, turn, () => { p.use(...(a < 3 ? twCfRough : twCfWhite)), p.box(0, 0, 0, l, h, 0.16, "lrfb"); a < 3 ? (p.use(...(a === 1 ? ["thatch", 0x8f805a] : twCfTile)), p.box(0, h, 0, l, 0.14, 0.30, "lrfb", l, 0.03)) : (p.use(...twCfDress), p.box(0, h, 0, l, 0.07, 0.24, "lrfbtu"), a > 3 && p.at(0, h + 0.07, 0, () => { const n = Math.max(1, Math.round(l / 0.26)); for (let i = 0; i < n; i++) p.box(-l / 2 + (i + 0.5) * l / n, 0, 0, 0.055, 0.17, 0.07, "lrfb"); p.box(0, 0.17, 0, l, 0.05, 0.13, "lrfbtu"); })); }); }
  function twCfPorch(p, w, h, a) {
    // two piers and an arch, open leaves painted for the army; small round turrets beside it in the last ages
    const W = w + 0.56; p.use(...(a < 3 ? twCfRough : twCfWhite)); for (const s of [0, 1]) p.at(0, 0, s ? -0.17 : 0.17, s * Math.PI, () => p.wall(W, h + 0.42, { open: [{ x: 0, y: 0, w, h, arch: a < 3 ? "round" : a === 3 ? "point" : "four", deep: 0.17, as: "none", ring: s ? 0 : twCfDress }] })); for (const s of be) p.box(s * W / 2, 0, 0, 0.02, h + 0.42, 0.34, "lr");
    p.at(0, h + 0.42, 0, () => { if (a < 3) p.use(...(a === 1 ? ["shingle", 0x877763] : twCfTile)), p.roof(W, 0.34, { rise: 0.40, eave: 0.12, verge: 0.06, sag: 0, rafters: false, tall: 0.15, ridge: "tile", gable: 0 }), be.forEach((s) => p.at(s * W / 2, 0, 0, s * Mt, () => { p.use(...twCfRough), p.gable(0.34, 0.38); })); else { p.use(...twCfDress), p.box(0, 0, 0, W + 0.10, 0.07, 0.44, "lrfbtu"), p.use(...twCfWhite), p.at(0, 0.07, 0.15, () => p.crenels(W, { n: 3, t: 0.12, low: 0.10, high: 0.16, gap: 0.16, loops: false })); } });
    for (const s of be) p.at(s * w / 2, 0, -0.12, s * 1.2, () => { p.use("board", 0xe2dccb, { dye: 0.95 }), p.box(-s * w * 0.24, 0.03, 0, w * 0.48, h * 0.84, 0.05, "lrfbt"), p.use("iron", twIron); if (!p.far) for (const y of [0.25, h * 0.55]) p.box(-s * w * 0.24, y, 0, w * 0.46, 0.05, 0.065, "fb"); });
    if (a > 2) for (const s of be) p.at(s * (W / 2 + 0.06), 0, 0.04, () => p.twCRound(0.27, h + 0.36, { walk: false, stone: twCfWhite, cover: a > 3 ? twCfBlue : twCfSlate, rise: 0.98, strings: [h * 0.6], slits: [[0.1, 0.65]], foot: 1.2, flag: a > 3 ? 0.7 : 0 }));
    a < 3 ? p.at(0, h + 0.28, 0.19, () => 0) : p.at(0, h + 0.17, 0.19, () => p.shield(0.30));
  }
  function twCfHall(p, o) {
    const a = o.age; p.at(0, 0, 1.4, () => p.ground(4.8, 2.6, { stuff: a > 1 ? "cobble" : "soil", hex: a > 1 ? 0xa39a86 : 0x86735a }));
    if (a === 1) {
      // The great room under straw, and beside it the round tower of field stone
      p.at(0.55, 0, -0.80, () => {
        const w = 3.3, d = 2.0, h = 1.62; p.block(w, d, [{ h, stuff: twCfRough, open: (k) => k === 0 ? [twCfDoor(-0.62, 0.86, 1.34, { arch: "round", leaves: 2 }), twCfWin(0.42, 0.62, 0.34, 0.60, { shutters: 0, arch: "round", mullion: 0 }), twCfWin(1.05, 0.62, 0.34, 0.60, { shutters: 0, arch: "round", mullion: 0 })] : k === 1 ? [twCfWin(-0.4, 0.66, 0.32, 0.54, { shutters: 0, arch: "round", mullion: 0 }), twCfWin(0.4, 0.66, 0.32, 0.54, { shutters: 0, arch: "round", mullion: 0 })] : k === 2 ? [-1.0, -0.2, 0.6].map((x) => twCfWin(x, 0.72, 0.26, 0.48, { shutters: 0, arch: "round", mullion: 0 })) : [] }], false);
        for (const x of [-1.42, -0.6, 0.2]) p.at(x, 0, -d / 2, Math.PI, () => { p.use(...twCfRough), p.buttress(0.24, 0.20, 1.35); });
        for (const x of [-1.62, -0.05, 0.74, 1.40]) p.at(x, 0, d / 2, () => { p.use(...twCfRough), p.buttress(0.24, 0.20, 1.35); });
        for (const s of be) p.at(s * w / 2, h, 0, s * Mt, () => { p.use(...twCfRough), p.gable(d, 1.92), p.at(0, 0.55, 0.004, () => p.keep(() => { p.use(...twCfDress), p.box(0, -0.05, 0, 0.42, 0.62, 0.05, "lrft"), p.at(0, 0, 0.028, () => p.window(0.28, 0.46, { stone: true, deep: 0.02, arch: "round", mullion: 0, sill: false })); })); });
        p.at(0, h, 0, () => p.thatch(w, d, { rise: 1.92, hip: false, eave: 0.18, verge: 0.16, hex: twCf.straw, sag: 0.06, seed: 4, thick: 0.24 })), p.at(0.9, h + 1.35, 0, () => twCfStack(p, 0.42, 0.42, 0.95));
        p.at(-0.62, h - 0.06, d / 2 + 0.02, () => { p.use("oak", twCf.oak); for (const s of be) p.box(s * 0.62, -h + 0.06, 0.62, 0.10, 1.26, 0.10, "lrfb"); p.at(0, 0.14, 0, () => { p.use("shingle", 0x877763), p.tkPent(1.5, { out: 0.82, fall: 0.42, curve: 0, tall: 0.16, seal: false }); }); });
      });
      p.at(-1.86, 0, -0.42, () => { p.twCRound(0.92, 3.15, { walk: false, stone: twCfRough, trim: twCfDress, cover: ["shingle", 0x7d6f5c], rise: 1.75, strings: [1.62], windows: [], slits: [[1.5, 1.95], [-0.4, 0.9]], open: [{ a: 0.15, y: 0, w: 0.60, h: 1.24, arch: "round", as: "door", dye: 1, deep: 0.16 }, { a: 1.25, y: 2.16, w: 0.30, h: 0.46, arch: "round", as: "dark", deep: 0.1 }, { a: 0.05, y: 2.16, w: 0.30, h: 0.46, arch: "round", as: "dark", deep: 0.1 }], foot: 1.12, flag: 1.0 }), p.at(0, 2.75, 0, 0.66, () => p.at(0, 0, 0.95, () => p.banner(0.46, 1.2, { tail: "swallow" }))); });
      p.at(0.05, 0, 2.55, () => twCfPorch(p, 0.98, 1.36, 1)); twCfCourt(p, -1.42, 2.60, 1.40, 0, 1, 0.52), twCfCourt(p, 1.72, 2.60, 1.72, 0, 1, 0.52), twCfCourt(p, 2.62, 1.55, 1.95, Mt, 1, 0.52), twCfCourt(p, -2.62, 1.85, 1.5, Mt, 1, 0.52);
      p.at(1.85, 0, 1.55, () => p.well({ cover: "shingle", roofHex: 0x877763 })), p.at(-1.4, 0, 1.55, () => p.stores(3)), p.at(1.1, 0, 0.72, () => p.woodpile(0.8, 0.5)), p.hens([[0.5, 1.6], [0.2, 1.3], [-0.5, 1.8]]); p.at(1.0, 0, 2.30, () => p.flag(2.6, 1.0, { turn: -0.5 }));
      p.height = 5.2;
    } else if (a === 2) {
      p.at(0.62, 0, -0.86, () => {
        const w = 3.2, d = 1.95, h1 = 1.55, h2 = 1.32; p.block(w, d, [{ h: h1, stuff: twCfRough, quoins: twCfDress, open: (k) => k === 0 ? [twCfDoor(-0.45, 0.90, 1.38, { arch: "point", leaves: 2 }), twCfCross(0.48, 0.58, 0.44, 0.56), twCfCross(1.14, 0.58, 0.44, 0.56)] : k === 1 ? [twCfCross(-0.4, 0.58, 0.42, 0.56), twCfCross(0.4, 0.58, 0.42, 0.56)] : k === 2 ? twCfRear([-0.95, -0.1], 0.62, 0.30, 0.44) : [] }, { h: h2, stuff: twCfRough, quoins: twCfDress, open: (k) => k === 0 ? [-0.45, 0.48, 1.14].map((x) => ({ x, y: 0.28, w: 0.46, h: 0.86, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.13 })) : k === 1 ? [-0.4, 0.4].map((x) => ({ x, y: 0.28, w: 0.42, h: 0.82, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.13 })) : k === 2 ? [-0.95, -0.1, 0.75].map((x) => ({ x, y: 0.28, w: 0.38, h: 0.78, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.13 })) : [] }], false);
        for (const x of [-1.38, -0.52, 0.33]) p.at(x, 0, -d / 2, Math.PI, () => { p.use(...twCfDress), p.buttress(0.20, 0.20, 2.2); });
        p.use(...twCfDress), p.at(0, h1, 0, () => p.band(w, d, 0, 0.08, 0.04)), p.at(0, h1 + h2, 0, () => { twCfCoped(p, w, d, 1.78, twCfTile); for (const x of [-0.45, 0.81]) p.at(x, 0.10, d / 2 - 0.16, () => p.dormer(0.52, 0.46, 0.7, { wall: twCfMud, roof: { cover: twCfTile } })); }), p.at(1.38, h1 + h2 + 1.05, 0, () => twCfStack(p, 0.38, 0.52, 1.0));
        for (const x of [0.02, 0.80, 1.52]) p.at(x, 0, d / 2, () => { p.use(...twCfDress), p.buttress(0.20, 0.20, 2.2); });
      });
      // the old tower, higher now, with its walk of wood under a tiled cone
      p.at(-1.72, 0, -0.48, () => { p.twCRound(0.96, 3.55, { stone: twCfRough, trim: twCfDress, cover: twCfTile, rise: 2.0, up: 0.42, inner: 0.84, strings: [1.62], slits: [[0.6, 2.35], [-0.35, 0.9]], windows: [[0.12, 1.95, 0.95], [1.4, 1.95, 0.95]], open: [{ a: 0.15, y: 0, w: 0.60, h: 1.26, arch: "point", as: "door", dye: 1, deep: 0.16 }], flag: 1.05 }), p.at(0, 3.12, 0, 0.72, () => p.at(0, 0, 1.10, () => p.banner(0.5, 1.15, { tail: "swallow" }))); });
      p.at(2.28, 0, 1.18, () => p.twCRound(0.46, 2.35, { walk: false, stone: twCfRough, cover: twCfTile, rise: 1.25, strings: [1.4], windows: [[0.4, 1.62, 0.7]], slits: [[0.6, 0.7]] }));
      p.at(0.17, 0, 2.52, () => twCfPorch(p, 1.02, 1.42, 2)); twCfCourt(p, -1.42, 2.58, 1.66, 0, 2), twCfCourt(p, 1.78, 2.58, 1.62, 0, 2), twCfCourt(p, 2.60, 2.0, 1.1, Mt, 2), twCfCourt(p, -2.62, 1.72, 1.7, Mt, 2);
      p.at(-1.55, 0, 1.35, () => p.well({ cover: "slate", roofHex: twCf.clay })), p.at(1.55, 0, 1.45, 0.3, () => p.cart({ load: "sacks" })), p.at(-0.75, 0, 2.0, () => p.stores(2)), p.at(1.12, 0, 2.28, () => p.flag(2.8, 1.05, { turn: -0.5 })), p.at(-0.78, 0, 2.28, () => p.flag(2.8, 1.05, { turn: -0.5 }));
      p.height = 6.4;
    } else {
      const four = a > 3, cover = four ? twCfBlue : twCfSlate, w = 3.1, d = 1.9, h1 = 1.56, h2 = 1.42, H = h1 + h2;
      const tall = (x, y, W = 0.52, h = 1.0, n = 2) => ({ x, y, w: W, h, arch: "point", as: "twCTracery", deep: 0.14, n });
      p.at(0.42, 0, -0.98, () => {
        p.block(w, d, [{ h: h1, stuff: twCfWhite, plinth: twCfDress, plinthHigh: 0.26, open: (k) => k === 0 ? [twCfCross(-0.98, 0.56, 0.44, 0.62), twCfCross(0.98, 0.56, 0.44, 0.62)] : k === 1 ? [twCfCross(-0.42, 0.56, 0.42, 0.62), twCfCross(0.42, 0.56, 0.42, 0.62)] : k === 2 ? twCfRear([-1.0, -0.1, 0.8], 0.62, 0.34, 0.5) : [] }, { h: h2, stuff: twCfWhite, open: (k) => k === 0 ? four ? [tall(-0.98, 0.20, 0.60, 1.06, 2), tall(0.98, 0.20, 0.60, 1.06, 2)] : [tall(-0.98, 0.24, 0.48, 0.94), tall(0.98, 0.24, 0.48, 0.94)] : k === 1 ? [tall(-0.42, 0.24, 0.48, 0.94), tall(0.42, 0.24, 0.48, 0.94)] : k === 2 ? [-1.0, -0.1, 0.8].map((x) => ({ x, y: 0.24, w: 0.42, h: 0.90, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.13 })) : [] }], false);
        for (const x of [-1.42, -0.55, 0.35]) p.at(x, 0, -d / 2, Math.PI, () => { p.use(...twCfDress), p.buttress(0.20, 0.22, H - 0.5); });
        p.use(...twCfDress), p.at(0, h1 - 0.02, 0, () => p.band(w, d, 0, 0.09, 0.045)), p.at(0, H - 0.10, 0, () => p.band(w, d, 0, 0.12, 0.07));
        if (four) p.at(0, H, 0, () => p.sides(w + 0.06, d + 0.06, (l, k) => { if (k === 2) return; p.use(...twCfDress); p.box(0, 0.24, 0, l, 0.05, 0.06, "lrfbtu"); const n = p.far ? 5 : Math.round(l / 0.2); for (let i = 0; i <= n; i++) p.box(-l / 2 + l * i / n, 0, 0, 0.04, 0.25, 0.05, "lrfb"); }));
        p.at(0, H, 0, () => { p.twCPavilion(w - 0.06, d - 0.06, four ? 2.0 : 1.82, { cover, run: 0.40, eave: 0.10, high: 0.22, epi: 0.55 }); for (const x of [-0.98, 0.98]) p.at(x, -0.02, d / 2, () => p.twCLucarne(four ? 0.74 : 0.62, four ? 0.82 : 0.66, 1.05, { cover, plain: !four, rise: four ? 0.98 : 0.80, window: { w: four ? 0.46 : 0.38 } })); p.at(w / 2, -0.02, 0, Mt, () => p.twCLucarne(0.66, four ? 0.78 : 0.62, 0.9, { cover, plain: !four })); });
        for (const x of [-0.45, 1.25]) p.at(x, H + 0.95, -0.42, () => twCfStack(p, 0.36, 0.42, four ? 1.65 : 1.40, twCf.stone));
        // the stair of honour stands out in the middle
        p.at(0, 0, d / 2 + 0.24, () => p.twCStair(0.58, H + (four ? 0.62 : 0.42), { door: [0.42, 1.32], cover, rail: four, rise: four ? 1.95 : 1.85, lit: [[1, 1.72], [0, 2.05], [7, 2.45], [1, 2.95]], bands: [h1 - 0.02, H - 0.1], flag: 1.0 }));
        p.at(0, 1.42, d / 2 + 0.86, () => { p.use(...twCfDress), p.twCGable(0.62, 0.52, { pins: four, drop: 0.7, pinHigh: 1.05, pin: 0.075 }); });
      });
      // the great tower
      p.at(-1.80, 0, -0.98, () => { p.twCRound(four ? 0.98 : 0.94, four ? 3.78 : 3.7, { stone: twCfWhite, cover, rise: four ? 2.35 : 2.3, up: four ? 1.12 : 0.62, out: 0.13, strings: [1.54, 2.88], slits: [[-0.5, 1.0], [1.3, 0.9]], windows: [[0.42, 1.95, 1.0], [0.42, 2.98, 0.7], [1.6, 2.1, 0.9]], hoods: [0.45, 1.6], flag: 1.15, epi: 0.6 }), p.at(0, four ? 3.36 : 3.42, 0, 0.92, () => p.at(0, 0, 1.12, () => p.banner(0.56, 1.35, { tail: "swallow" }))); });
      // round towers at the corners of the court
      for (const [x, z, r, h] of four ? [[-2.28, 1.98, 0.54, 2.35], [2.32, 1.62, 0.54, 2.35]] : [[-2.32, 1.98, 0.50, 2.05], [2.34, 1.66, 0.50, 2.05]]) p.at(x, 0, z, () => p.twCRound(r, h, { stone: twCfWhite, cover, rise: four ? 1.55 : 1.45, walk: true, teeth: four, up: 0.36, out: 0.09, inner: 0.82, strings: [1.2], slits: [[0.2, 0.62], [1.2, 0.62], [-0.8, 0.62]], windows: [[0.55, 1.36, 0.65]], epi: 0.42, flag: four ? 0.85 : 0 }));
      p.at(0.10, 0, 2.50, () => twCfPorch(p, 1.06, 1.46, a)); twCfCourt(p, -1.42, 2.44, 1.2, 0, a), twCfCourt(p, 1.55, 2.44, 1.3, 0, a), twCfCourt(p, 2.42, 0.62, 1.1, Mt, a), twCfCourt(p, -2.44, 0.85, 1.3, Mt, a);
      // two beds of box and roses, a well
      p.at(1.45, 0, 1.45, () => { p.bed(0.95, 0.7), p.at(0, 0, 0, () => p.tkFig(0.7, { r: 0.18 })); }), p.at(-1.25, 0, 1.55, () => p.well({ cover: "slate", roofHex: twCf.slate }));
      p.height = four ? 8.4 : 7.9;
    }
  }
  twBook("france", { hall: twCfHall });
