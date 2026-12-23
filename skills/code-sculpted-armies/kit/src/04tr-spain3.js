  // Spain, the church and the works of war: abbey, lookout, tower, keep
  function twDAbbey(p, o) {
    // A white church with a round choir and a bell gable for its front; in the last age a cloister beside it. No spire, no rose: a small round window and a deep door
    const a = o.age, rich = a === 4, tile = twDTiles[(a + 1) % 4], h = a < 3 ? 1.7 : 2.0, w = 1.75, d = 2.7, wall = a < 3 ? twDWall(a) : { bands: rich ? [["ashlar", twDGold, 9]] : [["rubble", twDSand, 0.45], ["plaster", twDLime, 9]] }, st = a === 1 ? ["mud", 0xb1916c] : a === 2 ? ["rubble", twDSand] : rich ? ["ashlar", 0xcbb78c] : ["plaster", twDLime];
    p.at(0, 0, 1.55, () => p.ground(3.2, 0.95, { stuff: a < 3 ? "soil" : "cobble", hex: a < 3 ? 0x96805f : 0xa89b7d }));
    p.at(-0.72, 0, 0, () => {
      p.at(0, 0, -0.05, () => {
        for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => twDFace(p, d, h, { bands: wall.bands, open: [-0.85, 0, 0.85].map((x) => ({ x, y: h * 0.45, w: 0.24, h: 0.6, arch: "round", as: "window", stone: true, deep: 0.14, mullion: 0, ring: a > 1 ? twDRing(0.07) : void 0 })) }));
        p.at(0, h, 0, Mt, () => a === 1 ? twDStraw(p, d, w, { rise: 0.72, verge: 0.05 }) : twDTile(p, d, w, { hex: tile, rise: 0.52, verge: 0.04, eave: 0.24 }));
        a > 2 && p.at(0, h, 0, () => be.forEach((s) => p.at(s * w / 2, 0, 0, s * Mt, () => twDEave(p, d, 0.13))));
        p.use(...(a === 1 ? ["rubble", 0xa6957a] : twDCut)); for (const s of be) for (const z of [-0.42, 0.42]) p.at(s * w / 2, 0, z, s * Mt, () => p.buttress(0.2, 0.2, h * 0.82));
      });
      // the choir: half a round of brick with blind arches under a half cone
      p.at(0, 0, -d / 2 - 0.05, () => {
        const r = 0.72, hh = h - 0.22; p.use(...(a < 3 ? st : ["brick", twDBrick])), p.roundWall(r, hh, { arc: Math.PI, from: Mt, seg: 10, open: [{ a: Math.PI, y: 0.7, w: 0.2, h: 0.5, arch: "round", as: "slit", deep: 0.1 }, { a: Math.PI * 0.72, y: 0.7, w: 0.2, h: 0.5, arch: "round", as: "slit", deep: 0.1 }] });
        a > 2 && p.keep(() => { p.use("brick", 0xb98362); for (let i = 0; i <= 6; i++) p.at(0, 0, 0, Mt + Math.PI * (i + 0.0) / 6, () => p.box(0, 0.3, r + 0.01, 0.06, hh - 0.45, 0.05, "lrf")); });
        p.at(0, hh, 0, () => { p.use("tile", tile, { dye: 0.05 }), p.scale(1, 1, 1, () => p.cone(r, 0.5, { eave: 0.14, flare: 0, tall: 0.16 })); });
      });
      // the front: thick wall, deep door, bells above
      p.at(0, 0, d / 2 + 0.03, () => {
        const W = w + 0.24, H = h + 0.62, door = { x: 0, y: 0, w: 0.82, h: 1.46, arch: a > 2 ? "round" : "round", as: "door", dye: 1, leaves: 2, deep: 0.26, ring: ["ashlar", 0xd3c29a, { size: 0.13, ...(a === 3 ? { hex2: 0xb0785a } : {}) }] };
        p.use(...st), p.wall(W, H, { open: [door, { x: 0, y: h * 0.99, w: 0.34, h: 0.34, arch: "disc", as: "twDOculus", deep: 0.14, ring: ["ashlar", 0xd3c29a, { size: 0.07 }] }] });
        p.at(0, 0, -0.3, Math.PI, () => p.wall(W, H)); for (const s of be) p.quad(...(s > 0 ? [[W / 2, 0, 0], [W / 2, 0, -0.3], [W / 2, H, -0.3], [W / 2, H, 0]] : [[-W / 2, 0, -0.3], [-W / 2, 0, 0], [-W / 2, H, 0], [-W / 2, H, -0.3]]));
        if (rich) { p.use("ashlar", 0xd8caa4); for (const s of be) p.at(s * 0.62, 0, 0.1, () => p.column(1.62, 0.07, { head: "leaf" })); p.box(0, 1.62, 0.07, 1.5, 0.13, 0.2, "lrftu"), p.at(0, 1.76, 0.01, () => p.tkPanel(1.3, 0.13, { colours: twDAzul, size: 0.065 })); }
        p.at(0, H, -0.15, () => { p.use(...twDCut), p.box(0, -0.02, 0, W + 0.14, 0.09, 0.44, "lrfbtu"); p.at(0, 0.07, 0, () => { p.use(...st), twDEspa(p, W * 0.82, a < 3 ? 0.72 : 0.86, { n: a === 1 ? 1 : 2, t: 0.26, top: a < 3 ? 1 : 2, trim: twDCut }); }); });
        for (const s of be) p.at(s * (rich ? 0.84 : 0.78), 1.6, 0.03, () => p.banner(rich ? 0.22 : 0.28, 0.95, { tail: "point", wind: 0.3 }));
      });
    });
    // beside it: a cloister round a garden, or before that a walled graveyard with a cypress
    p.at(1.12, 0, -0.35, () => {
      if (a < 3) { for (const [x, z, t, l] of [[0.72, 0, Mt, 2.3], [0, -1.15, 0, 1.44]]) p.at(x, 0, z, t, () => { p.use("drystone", 0xa99a7c), p.box(0, 0, 0, l, 0.62, 0.16, "lrfbt", l, 0.12); }); p.at(0.25, 0, -0.55, () => p.tkCypress(2.4, 0.26)); p.use("ashlar", 0xb5a684); for (const [x, z] of [[0.2, 0.35], [-0.2, 0.0], [0.35, 0.8]]) p.box(x, 0, z, 0.24, 0.34, 0.07, "lrfbt", 0.2); return; }
      const W = 1.52, D2 = 2.35, hh = 1.3; p.ground(1.4, 2.0, { stuff: "turf", hex: 0x7d8a52 });
      p.at(W / 2, 0, 0, Mt, () => { twDArches(p, D2, hh, 5, { wall: rich ? ["ashlar", twDGold] : ["plaster", twDLime], arch: rich ? "round" : "horse:0.25", r: 0.05, head: "leaf", ends: "pier", ring: rich ? void 0 : ["brick", twDBrick, { size: 0.07 }] }); });
      p.at(0, 0, D2 / 2, () => twDArches(p, W, hh, 3, { wall: rich ? ["ashlar", twDGold] : ["plaster", twDLime], arch: rich ? "round" : "horse:0.25", r: 0.05, head: "leaf", ends: "pier", ring: rich ? void 0 : ["brick", twDBrick, { size: 0.07 }] }));
      p.at(0, 0, -D2 / 2 + 0.2, () => twDRoom(p, W + 0.2, 0.62, 1.5, wall, (k) => k === 1 ? [twDWin(0, 0.6, 0.26, 0.46, { arch: "round" })] : k === 0 ? [twDDoor(0, 0.56, 1.15)] : [])), p.at(0, 1.5, -D2 / 2 + 0.2, () => twDTile(p, W + 0.2, 0.62, { hex: tile, rise: 0.24 }));
      // the walk's low roof leans to the garden
      p.at(W / 2 - 0.15, hh, 0.12, Mt, () => twDTile(p, D2 - 0.3, 0.42, { hex: tile, rise: 0.15, eave: 0.12, verge: 0.02 })), p.at(-0.12, hh, D2 / 2 - 0.12, () => twDTile(p, W - 0.42, 0.42, { hex: tile, rise: 0.15, eave: 0.12, verge: 0.02 }));
      p.at(-0.08, 0, 0.1, () => { p.scale(0.72, 0.85, 0.72, () => twDFount(p)); }), p.at(-0.42, 0, -0.42, () => p.tkCypress(2.3, 0.22)), p.at(0.25, 0, 0.62, () => p.tkFig(0.95, { bare: true, fruit: 0xd8862c, hex: 0x55713a }));
    });
    p.at(0.75, 0, 1.55, 0.2, () => p.bench(0.7)), p.at(1.55, 0, 1.35, () => twDPot(p, 0.18)), p.height = h + 2.0;
  }
  function twDLookout(p, o) {
    // The atalaya: a round watch tower of rubble on the bare hill, a wooden cage for its first age
    const a = o.age, D = 3.3;
    if (a === 1) {
      p.use("rubble", 0xa6957a), p.roundWall(0.82, 0.95, { top: 0.74, seg: 14 }), p.use("soil", 0x8a7354), p.at(0, 0.95, 0, () => p.turn([[0.75, 0], [0, 0.03]], 12));
      p.use("oak", 0x6d5a45); for (const s of be) for (const t of be) p.beam([s * 0.5, 0.2, t * 0.5], [s * 0.42, D + 1.0, t * 0.42], 0.12); p.sides(1.0, 1.0, (w) => { p.beam([-w / 2, 1.0, 0], [w / 2, 2.0, -0.04], 0.06), p.beam([w / 2, 1.0, -0.03], [-w / 2, 2.0, -0.07], 0.06), p.beam([-w / 2, 2.05, -0.03], [w / 2, 3.1, -0.07], 0.06); });
      p.at(0, D, 0, () => { p.use("board", 0x84735c), p.box(0, -0.08, 0, 1.36, 0.08, 1.36, "lrfbtu"); p.sides(1.36, 1.36, (w, k) => { p.use("thatch", 0x8c7650); p.box(0, 0, -0.03, w, 0.42, 0.05, "fbt"), p.use("oak", 0x6d5a45), p.box(0, 0.4, -0.03, w + 0.05, 0.06, 0.08, "lrfbtu"), k < 2 && p.at(0, 0.36, 0.03, () => p.banner(0.42, 0.7, { tail: "swallow" })); }); p.at(0, 0.98, 0, () => { p.use("thatch", 0xa09070), p.cone(0.72, 0.72, { eave: 0.14, tall: 0.24, flare: 0.03 }), p.at(0, 0.66, 0, () => p.flag(0.8, 0.7, { kind: "pennon" })); }); });
      p.at(0.1, 0, 0.92, () => p.lean(-0.13, 0, () => p.ladder(D + 0.1, 0.32))), p.at(-0.7, 0, 0.72, () => p.woodpile(0.4, 0.3)); p.height = 5; return;
    }
    const st = a === 2 ? ["rubble", twDSand] : a === 3 ? ["rubble", 0xbfa97e] : ["ashlar", twDGold], r = 0.66;
    p.use(...st), p.roundWall(r + 0.16, D, { prof: [[r + 0.18, 0], [r + 0.06, 0.5], [r, 0.8], [r - 0.04, D]], seg: 18, open: [{ a: 0.2, y: 0.95, w: 0.5, h: 1.05, arch: "round", as: "door", dye: 1, step: false, deep: 0.1, ring: twDRing(0.08) }, { a: 1.3, y: 1.9, w: 0.07, h: 0.36, as: "slit" }, { a: -0.6, y: 2.4, w: 0.07, h: 0.36, as: "slit" }] });
    if (a > 2) for (const y of [0.86, 2.3]) p.use("brick", twDBrick), p.at(0, y, 0, () => p.turn([[r - 0.01, 0], [r + 0.03, 0.02], [r + 0.03, 0.09], [r - 0.01, 0.11]], 18, { cap: false }));
    p.at(0, D, 0, () => {
      p.use(...twDCut), p.at(0, -0.24, 0, () => p.turn([[r - 0.05, 0], [r + 0.1, 0.16], [r + 0.12, 0.24]], 18)); if (!p.far) for (let i = 0; i < 14; i++) p.at(0, -0.3, 0, i / 14 * di, () => p.box(0, 0, r + 0.02, 0.09, 0.2, 0.18, "lrfu"));
      p.use(...st), p.turn([[r + 0.12, 0], [r + 0.12, 0.2], [r, 0.2], [r, 0]], 18, { cap: false }); for (let i = 0; i < 8; i++) p.at(0, 0.2, 0, (i + 0.5) / 8 * di, () => { p.box(0, 0, r + 0.06, 0.32, 0.2, 0.13, "lrfb"), p.box(0, 0.2, r + 0.06, 0.35, 0.15, 0.15, "lrfb", 0.04, 0.012); });
      p.at(-0.25, 0, 0.2, () => p.brazier()), p.at(0.1, 0.0, -0.25, () => p.flag(2.1, 0.95, { turn: 0.3 })), p.at(0.25, 0, 0.25, () => p.scale(0.8, 1, 0.8, () => p.trapdoor(0.36)));
    });
    // steep stair of stone to the high door
    p.at(0.2 * 0.8, 0, 0, 0.2, () => { p.use(...st); for (let i = 0; i < 5; i++) p.box(0.42 - i * 0.17 + 0.0, 0, 0.88, 0.17, 0.19 * (5 - i) === 0 ? 0.1 : 0.19 * (i + 1), 0.26, "lrfbt"); });
    p.at(0.62, 0, 0.6, () => p.barrel()), p.height = 4.2;
  }
  // The deck of a tower and what lies on it
  function twDDeck(p, w, d, wood) { p.keep(() => { wood ? p.use("board", 0x84735c, { wear: 0.15 }) : p.use("cobble", 0xb09f7e, { wear: 0.2 }), p.box(0, -0.06, 0, w, 0.06, d, "t"); }); }
  function twDTower(p, o) {
    // A square tower of the wall: tapia, then stone laced with brick, then dressed stone. Pointed teeth, and a box on corbels over the door from which to drop things
    const a = o.age, D = 3.6, W = 2.4, st = a === 1 ? [["rubble", 0xa6957a, 0.5], ["mud", 0xb1916c, 9]] : a === 2 ? twDTapia : a === 3 ? twDToledo : [["ashlar", twDGold, 9]], up = a === 1 ? 2.2 : D - 0.34, solid = a < 3 ? ["mud", 0xba9871] : a === 3 ? ["rubble", twDSand] : ["ashlar", twDGold];
    p.use(...(a < 3 ? ["rubble", 0xa6957a] : a === 3 ? ["rubble", twDSand] : ["ashlar", 0xb9a47a])), p.foot(W, W, 0.5, 0.15, 1.1);
    p.sides(W, W, (w, k) => twDFace(p, w, up, { bands: st, open: k === 0 ? (a === 1 ? [{ x: 0, y: 0, w: 0.72, h: 1.3, as: "none", deep: 0.1 }] : [{ x: 0, y: 0, w: 0.72, h: 1.3, as: "none", deep: 0.1 }, ...(a > 1 ? [{ x: 0, y: 1.98, w: 0.36, h: 0.56, arch: a > 2 ? "horse" : "round", as: "window", stone: true, deep: 0.14, mullion: 1, ring: twDRing(0.08) }] : [])]) : k === 1 && a > 2 ? [{ x: 0, y: 1.98, w: 0.36, h: 0.56, arch: "horse", as: "window", stone: true, deep: 0.14, mullion: 1, ring: twDRing(0.08) }] : [{ x: -0.5, y: 1.2, w: 0.09, h: 0.5, as: "slit", deep: 0.1 }, ...(a > 1 ? [{ x: 0.5, y: 2.15, w: 0.09, h: 0.5, as: "slit", deep: 0.1 }] : [])] }));
    a > 2 && (p.use(...(a === 3 ? ["brick", twDBrick] : twDCut)), p.quoins(W, W, up, { size: 0.24, high: a === 3 ? 0.3 : 0.24 }));
    // the door in its frame
    p.at(0, 0, W / 2 + 0.15, () => { p.use(...(a < 3 ? ["rubble", twDSand] : twDCut)), p.wall(1.1, 1.62, { open: [twDDoor(0, 0.72, 1.3, { arch: a > 2 ? "horse:0.25" : "round", ring: ["brick", twDBrick, { size: 0.1, ...(a > 2 ? { hex2: 0xd9cfb6 } : {}) }] })] }); for (const s of be) p.box(s * 0.545, 0, -0.1, 0.012, 1.62, 0.2, "lr"); p.box(0, 1.6, -0.08, 1.2, 0.09, 0.28, "lrftu"); });
    if (a === 1) {
      // the head is a gallery of rough boards
      p.at(0, up, 0, () => { p.use("oak", 0x67533d); for (const s of be) for (const t of be) p.beam([s * 1.02, -0.1, t * 1.02], [s * 1.18, D - up + 0.1, t * 1.18], 0.17); p.sides(2.36, 2.36, (w) => { p.beam([-w / 2, 0.05, -0.1], [w / 2, D - up - 0.2, 0], 0.09), p.beam([w / 2, 0.05, -0.14], [-w / 2, D - up - 0.2, -0.04], 0.09), p.box(0, 0, -0.14, w, 0.14, 0.14, "fbtu"); }); for (let i = 0; i < 5; i++) p.box(-1.2 + i * 0.6, D - up - 0.24, 0, 0.12, 0.18, 2.95, "lrfb"); });
      p.at(0, D, 0, () => { twDDeck(p, 2.86, 2.86, true), p.sides(2.9, 2.9, (w, k) => { const n = p.far ? 4 : 11; for (let i = 0; i < n; i++) p.use("board", p.pick([0x86745a, 0x7a664e, 0x927e62])), p.box(-w / 2 + (i + 0.5) * w / n, -0.28, -0.05, w / n - 0.012, 0.64 + 0.09 * p.rnd(), 0.05, "lrfb"); p.use("oak", 0x67533d), p.box(0, 0.28, -0.1, w, 0.08, 0.06, "fbt"), p.box(0, -0.26, 0, w, 0.11, 0.09, "lrftu"); k < 2 && p.at(0, 0.28, 0.03, () => p.banner(0.62, 1.0, { tail: "swallow", wind: 0.4 })); }); });
    } else {
      p.at(0, D - 0.34, 0, () => { p.sides(W, W, (w) => { a === 4 ? (p.use(...twDCut), p.at(0, 0.28, 0, () => p.corbels(w + 0.1, 0.24, 0.42))) : (p.at(0, 0.02, 0, () => twDTeeth(p, w + 0.02, 0.16)), p.use("brick", twDBrick), p.at(0, 0.28, 0, () => p.corbels(w + 0.1, 0.24, 0.16, { arches: false, gap: 0.26 }))); }), p.use(...solid), p.box(0, 0, 0, W - 0.02, 0.33, W - 0.02, "lrfb"), p.use(...twDCut), p.box(0, 0.26, 0, 2.9, 0.09, 2.9, "lrfbu"); });
      p.at(0, D, 0, () => { twDDeck(p, 2.88, 2.88), p.sides(2.9, 2.9, (w) => { p.use(...solid), twDPoints(p, w, { n: 5, t: 0.2, low: 0.2, high: 0.21, tip: 0.2, cap: a < 4 ? ["brick", twDBrick] : ["ashlar", 0xd3c29a] }); }); });
      // the box over the door
      p.at(0, D - 0.92, W / 2, () => { p.use(...(a < 4 ? ["brick", twDBrick] : ["ashlar", 0xcbb78c])), p.at(0, 0.0, 0, () => p.corbels(0.86, 0.36, 0.34, { n: 2, arches: false })), p.box(0, 0, 0.18, 0.88, 0.94, 0.36, "lrf"), p.keep(() => { p.use("plaster", 0x14110e, { ao: 0.6 }), p.box(0, 0.3, 0.362, 0.05, 0.36, 0.005, "f"); }); });
      if (a === 4) for (const s of be) p.at(s * 1.30, D - 0.28, -1.30, () => { p.use(...solid), twDSentry(p, 0.27, 1.05, { drop: 0.7, slits: [Math.atan2(s, -1)], dome: true, cover: ["ashlar", 0xcfbc93], rise: 1.1 }); });
      a === 4 && p.at(1.30, D + 1.25, -1.30, () => p.flag(0.95, 0.9, { turn: 0.3 }));
      p.at(W / 2, D - 0.42, 0, Mt, () => p.at(0, 0, 0.05, () => p.banner(0.56, 1.1, { tail: "swallow" }))); for (const s of be) p.at(s * 0.82, D - 0.5, W / 2 + 0.05, () => p.banner(0.34, 1.05, { tail: "point" }));
    }
    p.at(0, D, 0, () => { p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(1.08, 0, 1.08, () => p.quiver()), p.at(-1.08, 0, 1.08, () => p.stones(6, 0.075, 0xb3a27d)), a < 4 && p.at(-1.16, 0, -1.16, () => p.flag(1.7, 0.95, { turn: 0.3 })), a < 4 && p.at(1.12, 0, -1.12, () => p.brazier()); });
    p.height = 5.2;
  }
  function twDKeep(p, o) {
    // A castle of brick like those of Coca and Medina: thick wall on a battered foot, eight-sided corner towers, sentry houses between them, brick relief under the walk
    const a = Math.max(3, o.age), D = 4.25, W = 4.24, H = D - 0.45, br = a === 3 ? ["rubble", 0xc0a87e] : ["brick", 0xb07c5c], stone = ["ashlar", twDGold];
    p.use(...stone), p.foot(W, W, 0.62, 0.2, 1.66);
    const two = (x, y, s = 1) => ({ x, y, w: 0.44 * s, h: 0.82 * s, arch: "horse:0.25", as: "window", stone: true, deep: 0.16, mullion: 1, transom: 0.5, ring: ["brick", 0xc79a78, { size: 0.08 }] }), slit = (x, y) => ({ x, y, w: 0.10, h: 0.56, as: "slit", deep: 0.12 });
    p.sides(W, W, (w, k) => {
      p.use(...stone), p.wall(w, 1.55, { open: k === 0 ? [{ x: 0, y: 0, w: 1.1, h: 1.55, as: "none", deep: 0.2 }] : [] });
      p.at(0, 1.55, 0, () => { p.use(...br), p.wall(w, H - 1.55, { open: k === 0 ? [two(-1.02, 0.75), two(0, 0.95, 1.1), two(1.02, 0.75), { x: 0, y: 0, w: 1.1, h: 0.16, as: "none", deep: 0.2 }] : [two(-0.8, 0.75), two(0.8, 0.75)] }); });
      p.use(...twDCut), p.at(0, 1.5, 0, () => { for (const s of k ? [0] : be) k ? p.box(0, 0, 0.02, w - 0.6, 0.1, 0.08, "ftu") : p.box(s * 1.18, 0, 0.02, 0.82, 0.1, 0.08, "lrftu"); });
      k && p.at(0, 0, 0.0, () => { p.use(...stone); p.box(0, 0, 0.1, 0.5, 1.5, 0.2, "lrft", 0.44, 0.1); });
      // relief: a net of interlaced arches under the walk
      if (k < 2 || !p.far) p.at(0, H - 0.62, 0, () => { p.use("brick", 0xc29070), p.tkBlind(w - 0.95, 0.5, a === 4 ? 13 : 9, { cross: a === 4, t: 0.045, out: 0.035 }); });
    });
    p.at(0, 0, W / 2 + 0.17, () => {
      p.use("ashlar", 0xcfbc93), p.wall(1.66, 2.05, { open: [twDDoor(0, 1.02, 1.62, { arch: "horse:0.2", deep: 0.3, leaves: 2, step: false, ring: ["ashlar", 0xd8caa6, { size: 0.15, hex2: a === 3 ? 0xb0785a : 0xc4ae82 }] })] });
      for (const s of be) p.quad(...(s > 0 ? [[0.83, 0, 0], [0.83, 0, -0.3], [0.83, 2.05, -0.3], [0.83, 2.05, 0]] : [[-0.83, 0, -0.3], [-0.83, 0, 0], [-0.83, 2.05, 0], [-0.83, 2.05, -0.3]]));
      p.box(0, 2.03, -0.12, 1.8, 0.1, 0.36, "lrftu"), p.at(0, 2.13, -0.0, () => twDPoints(p, 1.7, { n: 5, t: 0.12, low: 0.03, high: 0.08, tip: 0.13, gap: 0.12 }));
      p.use("ashlar", 0xb8a57c, { wear: 0.3 }); for (let i = 0; i < 2; i++) p.box(0, 0, 0.06 + 0.06 * (1 - i), 1.36 - i * 0.2, 0.07 * (i + 1), 0.20 + 0.10 * (1 - i), "lrft");
    });
    p.at(0, H, 0, () => { p.sides(W, W, (w) => { p.use("brick", 0x9a6349), p.at(0, 0.36, 0, () => p.corbels(w - 0.5, 0.26, 0.40, { gap: 0.3 })); }), p.use(...br), p.box(0, 0, 0, W - 0.02, 0.4, W - 0.02, "lrfb"), p.use(...twDCut), p.box(0, 0.34, 0, W + 0.56, 0.11, W + 0.56, "lrfbu"); });
    p.at(0, D, 0, () => { twDDeck(p, W + 0.5, W + 0.5), p.sides(W + 0.56, W + 0.56, (w) => { p.use(...br), twDPoints(p, w - 0.9, { n: 7, t: 0.2, low: 0.21, high: 0.2, tip: 0.19, gap: 0.2, cap: ["ashlar", 0xd3c29a] }); }); });
    // corner towers of eight sides; those at the back stand higher, and in the last age carry clustered sentry houses
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const h = D + (o.civic ? 0.1 : t < 0 ? a === 4 ? 1.15 : 0.9 : 0.45), r = 0.44, aim = Math.atan2(s, t);
      p.use(...stone), p.tkBody(8, r, 1.5, () => [], { foot: [0.34, 0.1] }), p.at(0, 1.5, 0, () => { p.use(...br), p.tkBody(8, r - 0.02, h - 1.5, (l, k) => { const g = k * Math.PI / 4, on = Math.cos(g - aim) > 0.9; return on ? [{ x: 0, y: 0.5, w: 0.07, h: 0.42, as: "slit" }, ...(h > 4.4 ? [{ x: 0, y: 1.9, w: 0.07, h: 0.42, as: "slit" }] : [])] : []; }, {}), p.use("brick", 0xc29070), p.tkRing(8, r - 0.02, 0, 0.08, 0.05), p.tkRing(8, r - 0.02, 1.15, 0.07, 0.04); });
      if (t < 0 && !o.civic) p.keep(() => { p.use("plaster", twDark, { ao: 0.5 }), p.at(0, D, 0, Math.atan2(-s, -t), () => p.box(0, 0, r - 0.02, 0.3, 0.74, 0.02, "f")); });
      p.at(0, h - 0.2, 0, () => { p.use(...twDCut), p.tkRing(8, r - 0.02, 0, 0.2, 0.09, { slope: -0.8 }), p.use("cobble", 0xb09f7e), p.at(0, 0.19, 0, () => p.turn([[r + 0.04, 0], [0, 0.001]], 8)), p.use(...br); p.tkSides(8, r + 0.06, (l) => { p.at(0, 0.2, 0, () => { p.box(0, 0, -0.05, l + 0.02, 0.1, 0.1, "fbt"), p.box(0, 0.1, -0.05, l * 0.62, 0.14, 0.1, "lrfb"), p.keep(() => { p.use("ashlar", 0xd3c29a), p.box(0, 0.24, -0.05, l * 0.7, 0.14, 0.12, "lrfb", 0.03, 0.01); }); }); }); });
      // the last age roofs the two high towers with glazed tile in the army's colour
      if (t < 0 && a === 4 && !o.civic) p.at(0, h + 0.05, 0, () => { p.use("oak", 0x6a543c); for (let i = 0; i < 8; i += 2) p.at(0, 0, 0, (i + 0.5) * di / 8, () => p.box(0, 0, r - 0.1, 0.07, 0.52, 0.07, "lrfb")); p.at(0, 0.5, 0, () => { p.use("tile", 0xb7a68c, { dye: 0.72 }), p.tkPointed(8, r - 0.02, 0.86, { eave: 0.13, lift: 0, curve: 0.2, style: "rows", tall: 0.13, tip: "none", rafters: false }); }), p.at(0, 0.95, 0, () => p.flag(1.35, 1.15, { turn: 0.3 + s * 0.12 })); });
      else if (t < 0) p.at(0, h, 0, () => p.flag(1.5, 1.15, { turn: 0.3 + s * 0.12 }));
    });
    // sentry houses in the middle of the side walls hang below the walk, so nothing stands in the way of the engines
    p.sides(W, W, (w, k) => { if (k === 0) for (const s of be) p.at(s * 0.52, 3.55, 0.09, () => p.banner(0.32, 1.1, { tail: "point", wind: 0.3 })); if (k % 2) p.at(0, 3.55, 0.12, () => p.banner(0.66, 1.6, { tail: "swallow" })); });
    if (o.civic) { p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); }); p.braziers = true; }
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085, 0xb3a27d)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()), p.at(-1.95, 0, 0.98, () => p.crate(0.3)), p.at(1.96, 0, 1.0, () => p.barrel({ r: 0.13 }));
      // a square bed of oak for an engine to turn on, a gutter to the spouts, hides and rope
      p.keep(() => { p.at(0, 0, -0.63, () => { p.use("oak", 0x66563f); for (const s of be) p.box(s * 0.6, 0, 0, 0.17, 0.045, 1.52, "lrfbt"); p.use("board", 0x82725a, { wear: 0.25 }); const n = p.far ? 4 : 8; for (let i = 0; i < n; i++) p.box((p.rnd() - 0.5) * 0.07, 0.04, (i + 0.5 - n / 2) * 1.36 / n, 1.5, 0.024, 1.36 / n - 0.014, "lrfbt"); }); p.use("ashlar", 0x9f9070); for (const s of be) p.box(0, 0.004, s * 2.06, 4.0, 0.012, 0.1, "t"); });
      p.at(0.62, 0, 0.92, 0.3, () => p.planks(0.62, 0.3, 0.14)), p.at(-0.6, 0, 0.88, 0, () => p.keep(() => { p.use("cloth", 0xa8946c), p.turn([[0.1, 0], [0.16, 0.03], [0.16, 0.08], [0.1, 0.1]], 10, { cap: false }); })); });
    p.height = 6.3;
  }
  twBook("spain", { abbey: twDAbbey, lookout: twDLookout, tower: twDTower, keep: twDKeep });
