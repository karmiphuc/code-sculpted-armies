  // ===== Spain builds =====
  // Castile and the Mudejar masons. First rammed earth, field stone and straw; then tapia between courses of brick under low clay tile;
  // then whitewash, golden stone and horseshoe arches of brick; then patios, galleries and dressed stone.
  // Roofs are low, towers square, bells hang in the open. Every roof is the brown of old clay; the army shows in doors, shutters and cloth.
  var twDWin = (x, y, w, h, o = {}) => ({ x, y, w, h, as: "window", deep: 0.12, mullion: 1, stone: true, ...o }), twDDoor = (x, w, h, o = {}) => ({ x, y: 0, w, h, as: "door", deep: 0.15, arch: "round", dye: 1, ...o }), twDRing = (s = 0.1) => ["brick", twDBrick, { size: s }];
  var twDTiles = [0x9c6b4e, 0xad835f, 0x8b624f, 0xa57859], twDAzul = [0x3e6f8e, 0xd6ceb6];
  twRoofOf.spain = [["thatch", 0xa99670], ["tile", 0x9c6b4e], ["tile", 0xa0704f], ["tile", 0x94644a]], twTrimOf.spain = ["ashlar", 0xc4ae82];
  // The walls of an age: what a mason puts up for a plain building
  function twDWall(a, big) { return a === 1 ? { a, bands: [["rubble", 0xa6957a, 0.34], ["mud", 0xb1916c, 9]] } : a === 2 ? { a, bands: twDTapia } : a === 3 ? { bands: big ? twDToledo : [["rubble", twDSand, 0.36], ["plaster", twDLime, 9]] } : { bands: big ? [["ashlar", twDGold, 9]] : [["ashlar", twDGold, 0.5], ["plaster", 0xdfd8c6, 9]] }; }
  // The back of a house, which a turned house shows to the street: a few small windows, high up and barred, as Castile keeps out the sun and the neighbours
  function twDRear(l, h, a = 4) {
    const two = h > 2.2, xs = l > 3 ? [-0.36, -0.03, 0.32] : l > 1.7 ? [-0.24, 0.26] : l > 0.9 ? [0.06] : [];
    const all = xs.map((x, i) => a === 1 ? { x: x * l, y: h * 0.52, w: 0.24, h: 0.26, as: "dark", deep: 0.12 } : two ? twDWin(x * l, h - 0.84, 0.3, 0.4, i % 2 ? { as: a > 2 ? "twDReja" : "window" } : { shutters: 1 }) : twDWin(x * l, h * 0.5, 0.28, 0.32, { as: a > 2 ? "twDReja" : "window", mullion: 0 }));
    return two && l > 1.3 ? [...all, ...(l > 3 ? [-0.36, 0.32] : [0.08]).map((x) => twDWin(x * l, 0.74, 0.26, 0.3, { as: a > 2 ? "twDReja" : "window", mullion: 0 }))] : all;
  }
  // What else a long back carries: buttresses, and a place over the foot where damp has eaten the lime off the stones
  function twDRearWork(p, l, h, wall) {
    const [low, up] = wall.bands;
    p.keep(() => {
      if (l > 3) { p.use(...(wall.a === 1 ? ["rubble", 0x9f937d] : wall.a === 2 ? ["rubble", twDSand] : twDCut)); for (const x of [-0.195, 0.145]) p.at(x * l, 0, 0, () => p.buttress(0.24, 0.17, h * 0.72)); }
      if (l > 1.7 && up?.[0] === "plaster" && low[2] < 1) { const cx = l * (l > 3 ? 0.36 : l > 2.4 ? -0.3 : 0.27), wide = 0.38 + 0.2 * p.rnd(), n = 7, y = low[2] - 0.005; p.use(low[0], low[1]), p.poly([[cx + wide, y, 0.008], ...Array.from({ length: n }, (_, i) => { const u = 1 - 2 * (i + 0.5) / n; return [cx + wide * u, y + (1 - u * u) * (0.12 + 0.16 * p.rnd()) + 0.02, 0.008]; }), [cx - wide, y, 0.008]], [0, 0, 1]); }
    });
  }
  // Four such walls w by d, h high; open(side, length) as in p.block. A back or a left side with an empty list gets the windows of a back; null leaves it bare
  function twDRoom(p, w, d, h, wall, open = () => []) { p.sides(w, d, (l, k) => { const q = open(k, l), rear = k > 1 && q && !q.length; twDFace(p, l, h, { bands: wall.bands, open: rear ? twDRear(l, h, wall.a) : q || [] }), rear && twDRearWork(p, l, h, wall); }); }
  // Straw as it lies on a low hut of the plain, held by ropes and stones
  function twDStraw(p, w, d, o = {}) { p.thatch(w, d, { rise: d * 0.42, hex: 0xa49169, eave: 0.2, verge: 0.12, hip: false, ridge: 0.05, ...o }); }

  function twDHouse(p, o) {
    const a = o.age, v = o.v, tile = twDTiles[(v + a) % 4];
    if (a === 1) {
      if (v === 1) {
        // The palloza of the mountains: a round wall of field stone under a cone of rye straw
        p.at(0, 0, -0.28, () => {
          p.use("rubble", 0x9f937d), p.roundWall(1.06, 1.18, { top: 1.02, seg: 18, open: [{ a: 0.12, y: 0, w: 0.62, h: 1.12, as: "door", dye: 1, arch: "flat" }, { a: 1.2, y: 0.5, w: 0.26, h: 0.28, as: "dark" }] });
          p.at(0, 1.16, 0, () => { p.use("thatch", 0x9d8c69), p.cone(1.02, 1.32, { eave: 0.3, flare: 0.03, tall: 0.3, bell: 0.12 }), p.use("thatch", 0x877553), p.at(0, 1.24, 0, () => p.turn([[0.15, 0], [0.11, 0.09], [0.15, 0.13], [0.05, 0.26], [0, 0.27]], 9)); if (!p.far) for (const y of [0.35, 0.8]) p.use("cloth", 0x7a6848), p.at(0, y, 0, () => p.turn([[(1 - (y + 0.24) / 1.56) * 1.36 + 0.04, 0], [(1 - (y + 0.24) / 1.56) * 1.36 + 0.01, 0.035]], 18, { cap: false })); });
          p.smoke(0, 2.6, 0);
        });
        p.at(1.05, 0, 0.98, 0.5, () => p.woodpile(0.62, 0.44)), p.at(-1.02, 0, 0.98, () => p.wattle(0.66, 0.36)), p.at(-0.98, 0, 0.72, () => p.bed(0.5, 0.34)), p.hens([[0.5, 1.2], [0.2, 1.32]]), p.height = 2.5;
      } else {
        const w = v ? 2.5 : 2.1, d = 1.42, h = 1.34, wall = twDWall(1), dx = v ? 0.55 : -0.42;
        p.at(v ? 0 : -0.12, 0, -0.5, () => {
          twDRoom(p, w, d, h, wall, (k) => k === 0 ? [twDDoor(dx, 0.62, 1.16, { arch: 0, frameHex: 0x6a563f }), { x: dx - 0.9, y: 0.62, w: 0.28, h: 0.3, as: "dark", deep: 0.12 }] : k === 1 ? [{ x: 0, y: 0.7, w: 0.24, h: 0.26, as: "dark", deep: 0.12 }] : []);
          p.at(0, h, 0, () => { p.at(0, 0, 0, () => { for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(d, d * 0.42); }); }), twDStraw(p, w, d, { verge: 0.16, seed: v }); if (!p.far) p.use("rubble", 0x988b75), [-0.7, 0, 0.7].forEach((x) => p.at(x * w / 2.1, 0.12, d / 2 + 0.16, () => { p.piece(), p.box(0, -0.04, 0, 0.13, 0.1, 0.1, "lrfbt", 0.1, 0.08); })); });
          p.at(-w * 0.3, h + 0.2, -0.22, () => twDChim(p, 0.72, 0.3));
          if (v) p.keep(() => {
            // a porch of rough posts roofed with brushwood
            p.use("oak", 0x6d5a45); for (const x of [-1.05, -0.15]) p.box(x, 0, d / 2 + 0.72, 0.09, 1.14, 0.09, "lrfb"); p.beam([-1.2, 1.17, d / 2 + 0.72], [0.02, 1.17, d / 2 + 0.72], 0.08), p.use("thatch", 0x84754f), p.quad([-1.28, 1.17, d / 2 + 0.9], [0.1, 1.17, d / 2 + 0.9], [0.1, 1.34, d / 2 - 0.02], [-1.28, 1.34, d / 2 - 0.02]), p.box(-0.59, 1.09, d / 2 + 0.9, 1.38, 0.09, 0.03, "lrfu"), p.quad([-1.28, 1.1, d / 2], [0.1, 1.1, d / 2], [0.1, 1.09, d / 2 + 0.9], [-1.28, 1.09, d / 2 + 0.9]);
            p.at(-0.85, 0, d / 2 + 0.3, () => twDJar(p, 0.46)), p.at(-0.4, 0, d / 2 + 0.26, () => twDJar(p, 0.36, 0x9a6a4c));
          });
        });
        if (!v) p.at(0.62, 0, 1.0, () => { p.use("rubble", 0xa0927a), p.box(0.3, 0, -0.28, 0.9, 0.42, 0.16, "lrfbt", 0.88, 0.12), p.box(0.72, 0, 0.1, 0.15, 0.42, 0.7, "lrfbt", 0.12, 0.7); p.at(0.28, 0, 0.12, () => p.hay(0.24, 0.34)); }), p.at(-1.1, 0, 0.75, () => twDJar(p, 0.5)), p.hens([[-0.3, 0.9], [-0.05, 1.15]]);
        else p.at(1.1, 0, 0.85, 0.3, () => p.woodpile(0.55, 0.45)), p.hens([[0.6, 0.95], [0.75, 1.2]]);
        p.at(-0.1, 0, 0.72, () => p.ground(1.5, 0.9, { stuff: "soil", hex: 0x927b5c })), p.height = 2.0;
      }
      return;
    }
    const wall = twDWall(a), lime = a === 2 ? ["mud", 0xba9871] : ["plaster", twDLime], paving = { stuff: a === 2 ? "soil" : "cobble", hex: a === 2 ? 0x927b5c : 0xa39578 };
    p.at(0, 0, 0.92, () => p.ground(2.0, 1.0, paving));
    if (v === 0) {
      // A broad house, its eaves to the street, a wooden balcony over the door
      const w = 2.3, d = 1.45, h = a === 2 ? 1.42 : 1.5, up = a === 2 ? 0 : a === 3 ? 1.18 : 1.28;
      p.at(-0.1, 0, -0.52, () => {
        twDRoom(p, w, d, h + up, a === 4 ? { bands: [["ashlar", twDGold, 1.5], ["plaster", 0xdfd8c6, 9]] } : wall, (k) => k === 0 ? [twDDoor(-0.42, 0.66, 1.28, { ring: twDRing(), arch: a === 2 ? "flat" : "round" }), twDWin(0.55, 0.58, 0.42, 0.52, { as: a > 2 ? "twDReja" : "window", shutters: a === 2 ? 1 : 0 }), ...(up ? [{ x: -0.42, y: h + 0.1, w: 0.5, h: 0.88, as: "door", dye: 0.9, deep: 0.1, step: false, leaves: 2 }, twDWin(0.6, h + 0.3, 0.4, 0.5, { shutters: 1 })] : [])] : k === 1 ? [twDWin(0.1, up ? h + 0.35 : 0.68, 0.34, 0.4, { shutters: 1, leaves: 1 })] : []);
        if (up) p.at(-0.12, h + 0.08, d / 2, () => { p.tkBalcony(1.45, 0.4, { railHigh: 0.42, hex: 0x5a4632, rail: { style: a === 4 ? "turned" : "bars" }, roof: a === 4 ? 0 : 0 }), p.at(0.32, 0.42, 0.42, () => twDRug(p, 0.42, 0.52)), p.at(-0.45, 0.02, 0.24, () => twDPot(p)); });
        if (a > 2) p.at(0, h + up, 0, () => p.sides(w, d, (l, k) => k < 2 && twDEave(p, l, 0.12)));
        const R = p.at(0, h + up, 0, () => twDTile(p, w, d, { hex: tile, wall: lime, eave: 0.24 }));
        p.at(w * 0.3, h + up + 0.12, -0.3, () => twDChim(p, 0.72));
        if (a === 2) p.at(-0.42, 1.38, d / 2, () => { twDLean(p, 1.25, 0.62, 0.2, { hex: tile }); p.use("oak", 0x6b553c); for (const s of be) p.box(s * 0.52, 0 - 1.38, 0.52, 0.09, 1.22, 0.09, "lrfb"); p.box(0, -0.2, 0.52, 1.25, 0.08, 0.09, "lrfbu"); });
        // in the last age a lookout for the pigeons and the sunsets rises through the roof
        if (a === 4) p.at(-w * 0.27, h + up, -0.2, () => { const m = 0.84, q = 1.02; p.sides(m, m, (l, k) => { twDFace(p, l, q, { bands: [["brick", twDBrick, 9]], open: k < 2 ? [-0.2, 0.2].map((x) => ({ x, y: 0.52, w: 0.24, h: 0.36, arch: "round", as: "dark", deep: 0.08 })) : [] }); }), p.use("ashlar", 0xcfbc93), p.sides(m, m, (l) => p.box(0, 0.44, 0, l + 0.06, 0.05, 0.06, "ftu")), p.at(0, q, 0, () => twDTile(p, m, m, { hex: tile, hip: true, eave: 0.16, rise: 0.34 })), p.use("tile", 0xb7a68c, { dye: 0.8 }), p.at(0, q + 0.36, 0, () => p.turn([[0.05, 0], [0.09, 0.05], [0.06, 0.13], [0, 0.2]], 8)); });
      });
      p.at(0.95, 0, 0.62, () => { if (a === 4) p.tkFig(1.35, { bare: true, fruit: 0xd8862c, hex: 0x55713a }); else p.at(0, 0, 0.1, () => twDJar(p, 0.5)), p.at(0.3, 0, 0.35, () => twDJar(p, 0.38, 0x96674a)); });
      p.at(-1.08, 0, 0.62, () => p.bench(0.5)), p.hens([[-0.6, 1.25], [-0.85, 1.05]]);
      p.height = h + up + (a === 4 ? 1.5 : 0.5);
    } else if (v === 1) {
      // A narrow house like a tower: living rooms below, an open loft under a low hipped roof where the wind dries the grapes
      const w = 1.62, d = 1.62, h = a === 2 ? 1.5 : 1.55, up = a === 2 ? 1.0 : 1.15, top = a === 2 ? 0 : 0.85, H = h + up;
      p.at(-0.46, 0, -0.38, () => {
        twDRoom(p, w, d, H, a === 4 ? { bands: [["ashlar", twDGold, 1.5], ["plaster", 0xdfd8c6, 9]] } : wall, (k) => k === 0 ? [twDDoor(0.18, 0.64, 1.28, { ring: twDRing(), arch: a > 2 ? "horse" : "flat" }), twDWin(-0.42, h + 0.2, 0.36, 0.55, { arch: a > 2 ? "round" : 0, shutters: a === 2 ? 1 : 0 }), twDWin(0.36, h + 0.2, 0.36, 0.55, { arch: a > 2 ? "round" : 0, shutters: a === 2 ? 1 : 0 })] : k === 1 ? [twDWin(-0.3, 0.7, 0.32, 0.42, { as: "twDReja" }), twDWin(0.2, h + 0.2, 0.36, 0.5, { shutters: 1 })] : []);
        p.at(0, H, 0, () => {
          if (top) {
            p.use("board", 0x7a6549), p.box(0, -0.02, 0, w, 0.02, d, "t"), twDCave(p, 0.01, 0.01, 0.01);
            p.use("plaster", 0x8f8370, { ao: 0.45 }), p.sides(w - 0.44, d - 0.44, (l) => p.quad([-l / 2, 0, 0], [l / 2, 0, 0], [l / 2, top, 0], [-l / 2, top, 0]));
            p.sides(w, d, (l, k) => k < 2 ? p.at(0, 0, -0.1, () => twDArches(p, l, top, 3, { wall: a === 4 ? ["plaster", 0xdfd8c6] : ["brick", twDBrick], t: 0.18, r: 0.05, back: false, ends: "pier", post: a === 4 ? ["ashlar", 0xcfc3a4] : ["brick", 0x9c6246] })) : (p.use(...(a === 4 ? ["plaster", 0xdfd8c6] : ["brick", twDBrick])), p.wall(l, top)));
            p.sides(w, d, (l, k) => k < 2 && (p.use("oak", 0x5a4632), p.at(0, 0.02, -0.02, () => p.tkRail(l - 0.2, 0.26, { style: "bars", ends: false }))));
          }
          p.at(0, top, 0, () => twDTile(p, w, d, { hex: tile, hip: true, eave: 0.24, rise: 0.5 }));
        });
        p.at(-0.4, H + top + 0.1, -0.35, () => twDChim(p, 0.68, 0.28));
      });
      // the walled yard beside it with its own small gate
      p.at(0.82, 0, -0.1, () => {
        const hw = 0.98; p.sides(1.1, 1.12, (l, k) => { if (k === 3) return; p.at(0, 0, -0.08, () => { p.tkWall(l, hw, { bands: [["rubble", twDSand, 0.3], ["plaster", a === 2 ? 0xc6ae88 : twDLime, 9]], open: k === 0 && a > 2 ? [{ x: 0.1, y: 0.0, w: 0.5, h: 0.86, as: "door", hex: 0x6b5338, deep: 0.08, step: false }] : [] }), p.quad([l / 2, 0, -0.12], [-l / 2, 0, -0.12], [-l / 2, hw, -0.12], [l / 2, hw, -0.12]); }), p.at(0, hw, -0.06, () => twDCoping(p, l + 0.04, 0.12, { hex: tile })); });
        p.at(0.05, 0, -0.1, () => a > 2 ? p.tkFig(1.45, { hex: 0x5f7a3c }) : p.woodpile(0.5, 0.5));
      });
      p.at(-0.92, 0, 0.78, () => twDPot(p, 0.16)), p.at(0.95, 0, 0.95, -0.5, () => p.barrel()), p.at(0.55, 0, 1.12, 0.4, () => p.basket(0.15, 0xc0802f)), p.hens([[-0.2, 1.15]]);
      p.height = H + top + 0.55;
    } else {
      // Two wings round a small court, open to the street through a white gate wall
      const d = 1.18, h = a === 2 ? 1.42 : a === 3 ? 1.5 : 1.55, up = a === 4 ? 1.12 : a === 3 ? 0.95 : 0;
      p.at(0, 0, -0.82, () => {
        twDRoom(p, 2.6, d, h + up, a === 4 ? { bands: [["ashlar", twDGold, 1.42], ["plaster", 0xdfd8c6, 9]] } : wall, (k) => k === 0 ? [twDDoor(0.28, 0.6, 1.24, { arch: a > 2 ? "round" : "flat", ring: twDRing(0.08) }), ...(up ? [twDWin(0.05, h + 0.2, 0.34, 0.46, { shutters: 1 }), twDWin(0.85, h + 0.2, 0.34, 0.46, { shutters: 1 })] : [])] : k === 1 ? [twDWin(0, up ? h + 0.18 : 0.62, 0.34, 0.44, { shutters: 1 }), ...(up ? [twDWin(0.05, 0.62, 0.34, 0.44, { as: "twDReja" })] : [])] : []);
        p.at(0, h + up, 0, () => twDTile(p, 2.6, d, { hex: tile, wall: lime, rise: 0.36, hip: a === 4 })), p.at(1.0, h + up + 0.08, -0.25, () => twDChim(p, 0.6, 0.28));
      });
      p.at(-0.83, 0, 0.38, () => {
        const low = a === 4 ? 1.55 : 1.4; twDRoom(p, 0.94, 1.32, low, wall, (k) => k === 0 ? [twDWin(0, 0.6, 0.36, 0.46, { as: a > 2 ? "twDReja" : "window", shutters: a === 2 ? 1 : 0 })] : k === 1 ? [{ x: 0.1, y: 0, w: 0.5, h: 1.1, as: "door", hex: 0x6b5338, deep: 0.1, step: false }] : k === 2 ? null : []);
        p.at(0, low, 0, Mt, () => twDTile(p, 1.32, 0.94, { hex: tile, wall: lime, rise: 0.3 }));
      });
      // the gate wall, its arch with a hood of tile
      p.at(0.47, 0, 0.98, () => {
        const hw = 1.5, W = 1.66; twDFace(p, W, hw, { bands: [["rubble", twDSand, 0.32], ["plaster", a === 2 ? 0xc6ae88 : twDLime, 9]], open: [{ x: 0, y: 0, w: 0.72, h: 1.24, arch: a > 2 ? "horse" : "round", as: "none", deep: 0.16, ring: twDRing(0.09) }] });
        p.keep(() => p.at(0, 0, -0.16, Math.PI, () => p.tkWall(W, hw, { bands: [["plaster", a === 2 ? 0xbda57f : 0xcfc6b0, 9]], open: [{ x: 0, y: 0, w: 0.72, h: 1.24, arch: a > 2 ? "horse" : "round", as: "none", deep: 0.01 }] })));
        p.use("plaster", twDLime), p.quad([W / 2, 0, 0], [W / 2, 0, -0.16], [W / 2, hw, -0.16], [W / 2, hw, 0]);
        p.at(0, hw, -0.08, () => twDCoping(p, W + 0.04, 0.16, { hex: tile, rise: 0.14 }));
        p.at(1.0 - 0.21, 0, -0.62, Mt, () => { p.tkWall(1.24, 1.12, { bands: [["rubble", twDSand, 0.32], ["plaster", a === 2 ? 0xc6ae88 : twDLime, 9]] }), p.quad([0.62, 0, -0.14], [-0.62, 0, -0.14], [-0.62, 1.12, -0.14], [0.62, 1.12, -0.14]), p.at(0.055, 1.12, -0.07, () => twDCoping(p, 1.15, 0.14, { hex: tile })); });
      });
      p.at(0.35, 0, 0.35, () => { p.ground(1.35, 1.0, { stuff: a === 2 ? "soil" : "cobble", hex: 0xa8997a }); p.at(0.42, 0, -0.1, () => a > 2 ? p.tkFig(1.5, { bare: true, fruit: 0xd8862c, hex: 0x55713a }) : p.well()); a === 4 && p.at(-0.3, 0, 0.1, () => p.scale(0.62, 0.8, 0.62, () => twDFount(p))); });
      p.at(-1.0, 0, 1.26, () => twDPot(p, 0.15)), p.at(1.2, 0, 1.2, 0.4, () => p.bench(0.5)), p.hens([[0.1, 1.3]]);
      p.height = h + up + 0.45;
    }
  }

  function twDHall(p, o) {
    // The palace of the town: ranges round a court, an arcade to the market place, and one square tower of brick with its bells in the open
    const a = o.age, tile = twDTiles[a === 3 ? 3 : 0], wall = twDWall(a, true), lime = a < 3 ? ["mud", 0xba9871] : ["plaster", twDLime];
    p.at(0, 0, 1.9, () => p.ground(5.4, 1.9, { stuff: a === 1 ? "soil" : "cobble", hex: a === 1 ? 0x927b5c : 0xa39578 }));
    if (a === 1) {
      // One long hall of rammed earth under straw, an ox yard before it, a bell on two posts
      const h = 1.75, w = 4.6, d = 2.1;
      p.at(0, 0, -1.15, () => {
        twDRoom(p, w, d, h, wall, (k, l) => k === 0 ? [twDDoor(0, 0.86, 1.45, { leaves: 2, ring: twDRing(0.12) }), ...[-1.75, -1.05, 1.05, 1.75].map((x) => ({ x, y: 0.85, w: 0.3, h: 0.36, as: "dark", deep: 0.14 }))] : [{ x: 0, y: 0.85, w: 0.3, h: 0.36, as: "dark", deep: 0.14 }]);
        p.use("rubble", 0xa0927a); for (const x of [-2.1, -1.4, -0.72, 0.72, 1.4, 2.1]) p.at(x, 0, d / 2, () => p.box(0, 0, 0.09, 0.24, 1.35, 0.22, "lrft", 0.22, 0.02));
        p.at(0, h, 0, () => { for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(d, d * 0.42); }); twDStraw(p, w, d, { eave: 0.26, verge: 0.18 }); });
        for (const s of be) p.at(s * 0.72, 1.62, d / 2 + 0.03, () => p.banner(0.44, 0.95, { tail: "point" }));
        p.at(1.5, h + 0.42, 0, () => twDChim(p, 0.75, 0.4));
      });
      // two low wings hold the court
      for (const s of be) p.at(s * 2.12, 0, 0.75, () => { twDRoom(p, 1.1, 1.85, 1.25, wall, (k) => k === (s > 0 ? 3 : 1) ? [{ x: 0, y: 0, w: 0.6, h: 1.08, as: "door", hex: 0x6b5338, deep: 0.1, step: false }] : k === 0 || k === 1 ? [{ x: 0, y: 0.7, w: 0.28, h: 0.3, as: "dark" }] : []), p.at(0, 1.25, 0, Mt, () => { for (const e of be) p.at(e * 0.925, 0, 0, e * Mt, () => { p.use("mud", 0xb1916c), p.gable(1.1, 0.42); }); twDStraw(p, 1.85, 1.1, { rise: 0.42 }); }); });
      p.at(0.95, 0, 1.45, () => p.keep(() => { p.use("oak", 0x67533d); for (const s of be) p.box(s * 0.42, 0, 0, 0.13, 2.5, 0.13, "lrfb"), p.beam([s * 0.42, 0, 0.35], [s * 0.42, 1.0, 0], 0.09); p.box(0, 2.42, 0, 1.15, 0.13, 0.15, "lrfbtu"), p.at(0, 2.42, 0, () => twDBell(p, 0.2)), p.at(0, 2.52, 0, () => twDTile(p, 1.1, 0.4, { rise: 0.18, eave: 0.12 })); }));
      p.at(-0.2, 0, 0.6, () => p.well()), p.at(-1.15, 0, 2.2, 0.5, () => p.cart({ load: "sacks" })), p.at(1.95, 0, 2.15, () => p.stores(4)), p.at(-2.35, 0, 2.2, () => twDJar(p, 0.6)), p.at(-2.0, 0, 2.45, () => twDJar(p, 0.48)), p.hens([[0.3, 2.2], [0.5, 2.0], [-0.4, 1.7]]);
      p.at(-0.95, 0, 1.55, () => p.flag(3.3, 1.35, { turn: 0.2 })), p.height = 3.0; return;
    }
    const h = 1.7, up = a === 2 ? 0.95 : 1.4, H = h + up, D = 1.55, zb = -1.95;
    // the back range, two storeys
    p.at(0.35, 0, zb, () => {
      twDRoom(p, 4.6, D, H, wall, (k, l) => k === 1 ? [twDWin(0, h + 0.3, 0.42, 0.66, { arch: a > 2 ? "horse" : 0, ring: a > 2 ? twDRing(0.08) : undefined, shutters: a === 2 ? 1 : 0 })] : k === 0 && a === 2 ? [twDDoor(0, 0.7, 1.32, { ring: twDRing() }), ...[-1.3, 1.1].map((x) => twDWin(x, h + 0.25, 0.4, 0.42, { shutters: 1 }))] : []);
      a > 2 && p.at(0, H, 0, () => p.sides(4.6, D, (l, k) => k < 2 && twDEave(p, l, 0.14)));
      p.at(0, H, 0, () => twDTile(p, 4.6, D, { hex: tile, wall: lime, hip: a > 2, rise: 0.46, eave: 0.26 })), p.at(1.3, H + 0.2, -0.35, () => twDChim(p, 0.8, 0.4));
      // the gallery of the court: arches below, arches above
      if (a > 2) for (const [y, hh, n] of [[0, h - 0.05, 4], [h + 0.02, up - 0.32, 5]]) p.at(0.15, y, D / 2 + 0.46, () => { twDArches(p, 2.9, hh, n, { wall: a === 3 ? ["plaster", twDLime] : ["ashlar", twDGold], arch: a === 3 ? "horse:0.25" : "round", r: 0.06, head: "leaf", back: false, ring: a === 3 ? ["brick", twDBrick, { size: 0.08, hex2: 0xd9cfb6 }] : void 0 }), p.at(0, 0, -0.1, () => twDCave(p, 2.9, hh, 0.33, { stuff: ["plaster", 0xb5aa92] })); if (y) p.at(0, 0, 0.1, () => p.tkRail(2.8, 0.3, { style: "turned", hex: 0x5a4632, ends: false })); });
      a > 2 && p.at(0.15, H - 0.10, D / 2 - 0.02, () => twDLean(p, 3.02, 0.76, 0.22, { hex: tile })), p.at(0.15, 0, 0, () => { for (const x of [-0.98, 0.98]) p.at(x, h + 0.30, D / 2 + 0.60, () => twDHanging(p, 0.56, 0.72)); });
    });
    // the wings at both sides of the court
    const wl = 2.5, wd = 1.25, hw = a === 2 ? 1.62 : 1.72;
    p.at(2.18, 0, 0.05, () => { twDRoom(p, wd, wl, hw, wall, (k) => k === 0 ? [twDWin(0, 0.55, 0.42, 0.62, { as: "twDReja", arch: a > 2 ? "round" : 0 })] : k === 1 ? [twDWin(-0.75, 0.6, 0.38, 0.56, { as: "twDReja" }), twDWin(0.1, 0.6, 0.38, 0.56, { as: "twDReja" }), twDWin(0.85, 0.6, 0.38, 0.56, { as: "twDReja" })] : []), p.at(0, hw, 0, Mt, () => twDTile(p, wl, wd, { hex: tile, wall: lime, rise: 0.34, hip: a === 4 })); });
    p.at(-2.2, 0, 0.55, () => { twDRoom(p, 1.2, 1.5, hw, wall, (k) => k === 0 ? [twDWin(0, 0.55, 0.42, 0.62, { as: "twDReja", arch: a > 2 ? "round" : 0 })] : []), p.at(0, hw, 0, Mt, () => twDTile(p, 1.5, 1.2, { hex: tile, wall: lime, rise: 0.34, hip: a === 4 })); });
    // the front: an arcade with the great door in the middle
    p.at(0, 0, 1.3, () => {
      const W = 3.25, hh = a === 2 ? 1.55 : 1.72, st = a === 2 ? twDToledo : a === 3 ? [["ashlar", twDGold, 9]] : [["ashlar", 0xcbb78c, 9]];
      for (const s of be) p.at(s * 1.18, 0, 0.12, () => { twDArches(p, 0.98, hh, 2, { wall: a === 2 ? ["brick", twDBrick] : ["ashlar", twDGold], arch: a === 4 ? "round" : "horse:0.2", back: true, ends: "pier", r: 0.06, ring: a === 2 ? twDRing(0.08) : ["brick", twDBrick, { size: 0.08, hex2: 0xd9cfb6 }] }); });
      for (const s of be) p.at(s * 1.18, hh, 0.2, () => { twDTile(p, 1.12, 0.66, { hex: tile, rise: 0.17, eave: 0.12, verge: 0.0, wall: lime }); });
      // the portal stands a little before the arcade under its own cornice
      p.at(0, 0, 0.42, () => {
        const pw = 1.36, ph = a === 2 ? 1.95 : a === 3 ? 2.2 : 2.35, stone = a === 2 ? ["rubble", twDSand] : ["ashlar", 0xcfbc93];
        p.use(...stone), p.wall(pw, ph, { open: [{ x: 0, y: 0, w: 0.86, h: 1.46, arch: a === 4 ? "round" : "horse:0.25", as: "none", deep: 0.3, ring: ["ashlar", 0xd8caa6, { size: 0.13, ...(a === 3 ? { hex2: 0xb0785a } : {}) }] }] });
        for (const s of be) p.box(s * pw / 2, 0, -0.35, 0.002, ph, 0.7, s > 0 ? "r" : "l"); p.at(0, 0, -0.7, Math.PI, () => p.wall(pw, ph, { open: [{ x: 0, y: 0, w: 0.86, h: 1.46, arch: a === 4 ? "round" : "horse:0.25", as: "none", deep: 0.3 }] }));
        for (const s of be) p.at(s * 0.4, 0, -0.3, -s * 1.2, () => p.at(s * 0.0, 0, 0, () => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(0, 0.02, 0.02, 0.42, 1.12, 0.05, "lrfb"), p.use("iron", twIron), [0.25, 0.85].forEach((y) => p.box(0, y, 0.05, 0.4, 0.04, 0.02, "ftu")); }));
        p.use(...twDCut), p.box(0, ph, -0.35, pw + 0.18, 0.1, 0.9, "lrfbtu"), p.at(0, ph + 0.1, -0.35, () => twDTile(p, pw, 0.72, { hex: tile, hip: true, rise: 0.24, eave: 0.12 }));
        a > 2 && p.at(0, 1.78, 0.02, () => p.shield(0.36)); a === 2 && p.at(0, 1.72, 0.02, () => p.shield(0.3));
        a === 4 && p.at(0, 0, 0, () => { p.use("ashlar", 0xd3c5a0); for (const s of be) p.at(s * 0.58, 0, 0.09, () => p.column(1.7, 0.062, { head: "leaf" })); });
      });
    });
    // the court, seen from above over the arcade
    p.at(0.2, 0, 0.1, () => { p.ground(2.6, 1.7, { stuff: "cobble", hex: 0xb1a384 }); if (a > 2) twDFount(p, 0.42), p.at(0.95, 0, 0.42, () => p.tkFig(1.7, { bare: true, fruit: 0xd8862c, hex: 0x55713a })), p.at(-0.95, 0, 0.42, () => p.tkFig(1.5, { bare: true, fruit: 0xd8862c, hex: 0x55713a })); else p.at(0.1, 0, 0, () => p.well()), p.at(0.95, 0, 0.3, () => p.tkFig(1.6)); });
    // the tower: square, of brick on a stone foot, open at the head
    p.at(-2.05, 0, -1.6, () => {
      const w = 1.6, brick = ["brick", twDBrick];
      const slot = (k) => k < 2 ? [{ x: 0, y: 0.9, w: 0.12, h: 0.5, as: "slit", deep: 0.12 }] : [];
      const L = a === 2 ? [{ h: 3.1, bands: twDToledo, teeth: false, open: (k) => k === 1 ? [twDWin(0, 2.1, 0.34, 0.5, { arch: "round" })] : k === 0 ? [twDWin(0, 2.1, 0.34, 0.5, { arch: "round" })] : [] }] : [{ h: 2.2, bands: a === 3 ? twDToledo : [["ashlar", twDGold, 9]], open: slot }, { h: 1.35, blind: 5, cross: a === 4, blindHigh: 0.95, blindAt: 0.12, tiles: a === 4 ? twDAzul : null }, ];
      let y = twDBrickTower(p, w, L);
      p.at(0, y, 0, () => {
        const bh = a === 2 ? 1.05 : 1.3, W = w - 0.04, bell = (k) => a === 2 ? [{ x: 0, y: 0.22, w: 0.62, h: 0.7, arch: "round", as: "none", deep: 0.2, ring: twDRing(0.08) }] : be.map((s) => ({ x: s * 0.36, y: 0.24, w: 0.46, h: 0.8, arch: "horse:0.3", as: "none", deep: 0.2, ring: ["brick", 0xb98362, { size: 0.07 }] }));
        p.use(...(a === 2 ? ["rubble", twDSand] : brick)), p.sides(W, W, (l, k) => { p.use(...(a === 2 ? ["rubble", twDSand] : brick)), p.wall(l, bh, { open: bell(k) }); }), p.use("plaster", 0x2c241d, { ao: 0.5 }), p.box(0, 0.1, 0, W - 0.42, 0.02, W - 0.42, "t");
        p.at(0, bh - 0.06, 0, () => { for (const [x, z] of a === 2 ? [[0, W / 2 - 0.2], [W / 2 - 0.2, 0]] : [[-0.36, W / 2 - 0.2], [0.36, W / 2 - 0.2], [W / 2 - 0.2, -0.36], [W / 2 - 0.2, 0.36]]) p.at(x, -0.12, z, x > 0.5 ? Mt : 0, () => twDBell(p, 0.165)); });
        p.use(...twDCut), p.box(0, bh, 0, W + 0.16, 0.09, W + 0.16, "lrfbtu"), a > 2 && p.at(0, bh, 0, () => p.sides(W, W, (l, k) => k < 2 && p.at(0, -0.14, 0, () => twDTeeth(p, l, 0.13))));
        p.at(0, bh + 0.09, 0, () => {
          if (a < 4) { twDTile(p, W, W, { hex: tile, hip: true, rise: 0.62, eave: 0.2 }), p.at(0, 0.58, 0, () => p.flag(1.15, 1.15, { turn: 0.35 })); return; }
          // the last age: a crown of pointed teeth round a lantern of eight sides under glazed tile
          p.use("cobble", 0xa39578), p.box(0, 0, 0, W, 0.02, W, "t"); p.sides(W + 0.1, W + 0.1, (l) => { p.use(...twDCut), twDPoints(p, l, { n: 4, low: 0.08, high: 0.14, t: 0.13, tip: 0.13 }); });
          p.at(0, 0, 0, () => { p.use(...brick), p.tkBody(8, 0.48, 0.92, (l) => [{ x: 0, y: 0.26, w: 0.22, h: 0.46, arch: "round", as: "dark", deep: 0.06 }]), p.use(...twDCut), p.tkRing(8, 0.48, 0.86, 0.1, 0.07), p.at(0, 0.95, 0, () => { p.use("glaze", 0xe6e0d0, { dye: 0.9 }), p.tkPointed(8, 0.48, 0.85, { style: "rows", eave: 0.08, curve: 0, lift: 0, tip: "ball", rafters: false, tall: 0.11 }), p.at(0, 0.9, 0, () => p.flag(1.0, 1.15, { turn: 0.35 })); }); });
        });
      });
    });
    // long cloths on the piers beside the door
    for (const s of be) p.at(s * 0.60, a === 2 ? 1.86 : 2.05, 1.76, () => a === 4 ? 0 : p.banner(0.22, 1.1, { tail: "point", bar: false }));
    // what stands about: a cart of jars, stores under the arcade, pots by the door
    for (const s of be) p.at(s * 0.95, 0, 1.98, () => twDPot(p, 0.2));
    p.at(-2.15, 0, 1.85, 0.5, () => p.cart({ load: "sacks" })), p.at(2.3, 0, 1.95, () => { twDJar(p, 0.62), p.at(0.36, 0, 0.2, () => twDJar(p, 0.48, 0x96674a)), p.at(-0.12, 0, 0.42, () => twDJar(p, 0.4)); }), p.hens([[0.2, 2.6], [-0.6, 2.45], [1.4, 2.4]]);
    p.height = a === 2 ? 4.9 : a === 3 ? 5.6 : 6.3;
  }
  twBook("spain", { house: twDHouse, hall: twDHall });
