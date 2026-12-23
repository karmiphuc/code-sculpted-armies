  // ===== The Saffron Sands build =====
  // Arab and Persian. First black tents, huts of palm and beehives of mud; then courts of mud brick under flat roofs; then lattice bays, wind towers and pointed arches;
  // then pale stone, tiled porches and the turquoise dome, which only the hall and the mosque may carry.
  var twBdCloth = { dye: 0.95 };
  // Walls by age: the main skin, the foot and the trim
  function twBdSkin(a, v = 0) { return [["mud", [0xb39366, 0xa98a62, 0xbb9c72][v]], ["mud", [0xb99a70, 0xc6ab80, 0xab8a60][v]], ["mud", [0xc6ac84, 0xb8956a, 0xd0ba94][v]], ["plaster", [0xd0c09e, 0xc4a578, 0xdcd3be][v]]][a - 1]; }
  function twBdFoot(a) { return a < 3 ? ["rubble", 0xa08c6c] : a === 3 ? ["rubble", 0xb3a182] : ["ashlar", 0xc0b08e]; }
  var twBdTrim = ["ashlar", 0xd0c19e];
  // A window with its screen; a door in the army's paint
  function twBdWin(a, x, y, w, h, o = {}) { return { x, y, w, h, arch: a > 2 ? "four" : 0, deep: 0.11, as: "twBNet", style: a > 3 ? "slant" : a > 2 ? "grid" : "bars", hex: a > 2 ? twBCedar : twBPalm, gap: a > 2 ? 0.07 : 0.09, pane: ["paper", 0x4b3c2c, { glow: 0.12 + 0.3 * ((x * 7.3 + y * 3.1 + 9) % 1), ao: 0.75, vary: 0 }], ...o }; }
  function twBdDoor(a, x, w, h, o = {}) { return { x, y: 0, w, h, as: "door", deep: 0.14, dye: 1, arch: a > 2 ? "four" : a > 1 ? "flat" : 0, frameHex: twBCedar, step: false, ...o }; }
  // A body w by d with a flat roof: floors as in block, the top in soft mud, stepped teeth or stone by age. Gives back the height of the roof
  function twBdHouse(p, w, d, h, a, o = {}) {
    const st = o.stuff || twBdSkin(a, o.v || 0), foot = twBdFoot(a);
    p.use(...st), p.room(w, d, h, (l, k) => o.open?.(k, l) || [], { lean: o.lean ?? (a < 3 ? 0.03 : 0) });
    if (o.foot !== false) p.keep(() => { p.use(...foot), p.sides(w, d, (l, k) => { if (o.skip?.includes("frbl"[k])) return; const doors = (o.open?.(k, l) || []).filter((q) => q.y < 0.1).sort((m, n) => m.x - n.x); let x = -l / 2 - 0.03; for (const q of [...doors, { x: l / 2 + 0.03, w: 0 }]) { const e = q.x - q.w / 2 - (q.w ? 0.02 : 0); e - x > 0.04 && p.box((x + e) / 2, 0, 0.005, e - x, o.footHigh || (a > 2 ? 0.30 : 0.16), 0.07, "lrft", e - x, 0.03), x = q.x + q.w / 2 + 0.02; } }); });
    const q = (o.lean ?? (a < 3 ? 0.03 : 0)) * 2, W = w - q, D = d - q;
    p.at(0, h, 0, () => {
      if (o.beams) p.sides(W, D, (l, k) => o.beams.includes("frbl"[k]) && p.at(0, -0.10, 0, () => p.twBBeams(l - 0.2, { gap: o.gap || 0.3 })));
      p.use(...st), p.twBTop(W, D, o.up ?? 0.24, { top: o.top || (a < 4 ? "soft" : "flat"), coping: a > 3 ? twBdTrim : undefined, horns: o.horns, seed: o.seed, sides: o.sides, spouts: o.spouts, gap: o.way, n: o.n, floor: ["mud", twMix(st[1], 0x9d8767, 0.35)] });
      o.on?.(W, D);
    });
    return h;
  }
  // Things people keep on a flat roof: a rug, a low bed, jars, dates drying on a mat
  function twBdRoofLife(p, w, d, kind) {
    p.keep(() => {
      if (kind === 0) p.use("oak", twBPalm), p.at(w * 0.18, 0, -d * 0.05, 0.2, () => { for (const s of be) for (const t of be) p.box(s * 0.30, 0, t * 0.17, 0.04, 0.2, 0.04, "lrfb"); p.use("thatch", 0xb39a66), p.box(0, 0.18, 0, 0.68, 0.04, 0.40, "lrfbt"), p.use("cloth", 0xd6ccb4, { dye: 0.5 }), p.box(-0.02, 0.22, 0, 0.52, 0.035, 0.34, "lrfbt"); });
      else if (kind === 1) p.at(w * 0.12, 0.0, 0, 0.1, () => { p.use("thatch", 0xb59c66), p.box(0, 0, 0, 0.62, 0.015, 0.46, "lrfbt"), p.use("soil", 0x7a4326), p.box(-0.05, 0.015, 0.02, 0.4, 0.035, 0.3, "lrfbt", 0.3, 0.2); });
      else p.at(-w * 0.2, 0, -d * 0.12, () => { p.twBJar(0.36), p.at(0.24, 0, 0.1, () => p.twBJar(0.3, 0xb48a5c)); });
    });
  }
  function twBdHut(p, o) {
    // The first age: three ways to live
    const v = o.v;
    if (v === 0) {
      // a hut of palm: ribs of the leaf bound in panels, a thick roof of fronds, a court behind a fence of the same
      const w = 2.15, d = 1.35, h = 1.32;
      p.at(-0.15, 0, -0.62, () => {
        const reed = (l, H, open) => { p.use("thatch", 0xa88f5e, { vary: 0.05 }), p.wall(l, H, { open }), p.use("oak", twBPalm); for (const y of [0.32, 0.86]) if (y < H) p.box(0, y, 0.015, l, 0.045, 0.04, "lrftu"); if (!p.far) for (let i = 1; i < l / 0.34; i++) p.box(-l / 2 + i * 0.34, 0, 0.005, 0.035, H, 0.03, "lrf"); };
        const door = { x: -0.3, y: 0, w: 0.62, h: 1.16, deep: 0.08, as: "none" };
        p.sides(w, d, (l, k) => reed(l, h, k === 0 ? [door] : [])), p.use("plaster", 0x2c2218, { ao: 0.7 }), p.box(-0.3, 0, d / 2 - 0.12, 0.66, 1.18, 0.02, "f");
        p.use("oak", twBPalm); for (const a of be) for (const b of be) p.box(a * w / 2, 0, b * d / 2, 0.09, h, 0.09, "lrfb");
        p.at(-0.3, 1.16, d / 2 + 0.03, () => p.tkCurtain(0.6, 0.95, { n: 1, dye: 0.95 }));
        p.at(0, h, 0, () => p.thatch(w, d, { rise: 0.62, eave: 0.26, verge: 0.2, hex: 0xa38d5e, hip: true, thick: 0.14, ridge: 0.14, seed: 3, sag: 0.03 }));
      });
      p.at(0.95, 0, 0.82, () => { p.use("thatch", 0xa88f5e); for (const [x, z, l, t] of [[-0.05, 0.52, 0.85, 0], [0.4, 0.02, 1.0, Mt]]) p.at(x, 0, z, t, () => { p.keep(() => { p.box(0, 0, 0, l, 0.62, 0.05, "lrfbt"), p.use("oak", twBPalm), p.box(0, 0.42, 0, l, 0.05, 0.09, "lrfbt"); }); }); });
      p.at(0.82, 0, 0.75, () => p.twBOven(0.8)), p.at(-1.12, 0, 0.42, () => p.twBJar(0.52)), p.at(-0.86, 0, 0.55, () => p.twBJar(0.4, 0xb48a5c)), p.hens([[0.0, 0.8], [0.25, 1.1], [-0.4, 1.2]]);
      p.at(-0.95, 0, -0.2, () => 0);
    } else if (v === 1) {
      // three beehives of mud on low square rooms, joined, round a yard
      const st = ["mud", 0xb3946a];
      const cell = (x, z, s, h, H, door) => p.at(x, 0, z, () => { p.use(...st), p.room(s, s, h, (l, k) => door === k ? [{ x: 0, y: 0, w: 0.60, h: 1.18, deep: 0.13, as: "door", dye: 1, arch: "flat", step: false, frameHex: twBPalm }] : [], { lean: 0.05 }), p.at(0, h - 0.02, 0, () => { p.use(...st), p.box(0, 0, 0, s - 0.1, 0.02, s - 0.1, "t"), p.twBHive((s - 0.12) / 2, H, { pegs: true }); }); });
      cell(-0.58, -0.55, 1.42, 1.32, 1.5, 0), cell(0.72, -0.72, 1.18, 0.95, 1.25, 9), cell(0.88, 0.45, 0.92, 0.75, 1.0, 9);
      p.use(...st), p.at(-1.18, 0, 0.62, Mt, () => { p.use(...st), p.box(0, 0, 0, 1.0, 0.5, 0.14, "lrfbt", 0.98, 0.10); });
      p.at(0.1, 0, 0.62, () => p.twBOven(0.75)), p.at(-0.95, 0, 0.45, () => p.twBJar(0.5)), p.at(0.42, 0, 1.2, () => p.basket(0.17, 0xa9713c)), p.hens([[-0.35, 0.95], [-0.1, 1.15]]);
      p.at(-0.62, 0, 1.15, () => p.twBTrays([0x7a4326, 0x9c8244], { r: 0.2 }));
    } else {
      // the tent of a herder, its woven band in the army's colour
      p.at(-0.05, 0, -0.35, () => p.twBTent(2.6, 1.75, 1.42, { dye: 1, peaks: 3 }));
      p.at(-0.3, 0, -0.35, () => { p.use("cloth", 0x7a3a2c, { vary: 0 }), p.box(0, 0.0, 0.1, 1.1, 0.025, 0.7, "lrfbt"), p.use("cloth", 0xcbb68c), p.box(0, 0.026, 0.1, 0.8, 0.004, 0.42, "t"), p.at(-0.6, 0, -0.35, () => p.sack()), p.at(-0.25, 0, -0.4, () => p.sack({ hex: 0x9a7a58 })), p.at(0.75, 0, -0.3, () => p.crate(0.36)); });
      p.at(0.8, 0, 0.98, 0.9, () => p.twBCamel(0xa98760, { down: true, dye: 1 })), p.at(-0.72, 0, 0.95, () => { p.use("rubble", 0x8f8470); for (let i = 0; i < 7; i++) { const t = i / 7 * di; p.box(Math.sin(t) * 0.2, 0, Math.cos(t) * 0.2, 0.12, 0.09, 0.12, "lrfbt", 0.08, 0.08); } p.at(0, 0.02, 0, () => p.flames(0.2, 0.2)), p.smoke(0, 0.35, 0); }), p.at(-1.18, 0, 0.72, () => p.twBJar(0.42));
    }
  }
  function twBdHome(p, o) {
    const a = o.age, v = o.v, st = twBdSkin(a, v);
    p.at(0.1, 0, 0.7, () => p.ground(2.4, 1.5, { stuff: a > 3 ? "cobble" : "soil", hex: a > 3 ? 0xb5a585 : 0x9d8260 }));
    if (a === 1) return twBdHut(p, o);
    if (v === 0) {
      // The house round a court: rooms at the back and on the left, a wall with a gate before it, a stair to the roof
      const hb = 1.45, up = a > 2 ? 1.18 : 0, big = a === 4 ? 0.06 : 0;
      p.at(0, 0, -0.86, () => twBdHouse(p, 2.72, 1.12, hb, a, { v, up: 0.2, beams: a < 4 ? "f" : "", sides: up ? "frb" : 0, open: (k, l) => k === 0 ? [twBdDoor(a, -0.14, 0.60, 1.22), twBdWin(a, 0.62, 0.62, 0.34, 0.44)] : k === 1 ? [twBdWin(a, 0, 0.72, 0.30, 0.42)] : k === 2 ? [twBdWin(a, -0.6, 0.85, 0.26, 0.3), twBdWin(a, 0.6, 0.85, 0.26, 0.3)] : [],
        on: (W, D) => { p.at(0.75, 0, 0.12, () => twBdRoofLife(p, 1, 0.9, 0)); p.at(W / 2 - 0.05, 0.2, 0, Mt, () => p.at(0, 0.02, 0.06, () => p.twBRug(0.62, 0.72, { t: 0.13 }))); } }));
      p.at(-0.86, 0, 0.42, () => twBdHouse(p, 1.0, 1.62, 1.36, a, { v, up: 0.2, seed: 4, beams: "r", sides: "frl", open: (k, l) => k === 1 ? [twBdDoor(a, 0.15, 0.58, 1.16, { dye: 0, hex: 0x6f5438 })] : k === 0 ? [twBdWin(a, 0, 0.66, 0.36, 0.42, { shutters: a > 2 })] : [], on: () => twBdRoofLife(p, 0.8, 1.2, 1) }));
      if (up) p.at(-0.72, hb, -0.9, () => {
        twBdHouse(p, 1.28 + big, 1.02, up, a, { v, up: 0.18, seed: 2, foot: false, horns: a === 3 ? 0.26 : 0, top: a === 4 ? "step" : "soft", beams: a === 3 ? "fr" : "", open: (k) => k === 0 ? [twBdWin(a, 0, 0.36, 0.5, 0.55, { arch: "four" })] : k === 1 ? [twBdDoor(a, 0.12, 0.46, 0.92, { dye: 0.92 })] : [] });
        if (a === 4) p.at(0.0, 0.22, 0.51, () => p.twBBay(0.86, 0.82, 0.26, { dye: 0.9 }));
      });
      // the stair climbs along the front of the back rooms
      p.at(0.02, 0, -0.30, () => p.twBStair(9, 0.16, 0.145, 0.30, { stuff: st }));
      // the court wall and its gate
      const y = a > 2 ? 0.92 : 0.78; p.use(...st);
      p.at(1.34, 0, 0.55, Mt, () => { p.use(...st), p.box(0, 0, 0, 1.7, y, 0.13, "lrfb"), p.at(0, y, 0.065, () => { p.use(...st), p.twBTop(1.7, 0.13, 0.07, { floor: false, sides: "f", spouts: "", t: 0.13 }); }); });
      p.at(1.12, 0, 1.38, () => { p.use(...st), p.box(0, 0, 0, 0.56, y, 0.13, "lrfb"), p.box(0, y, 0, 0.56, 0.05, 0.11, "lrfbt", 0.5, 0.06); });
      p.at(0.36, 0, 1.36, () => {
        const hole = { x: 0, y: 0, w: 0.66, h: 1.24, arch: a > 2 ? "four" : "flat", deep: 0.18, as: "none" }; p.use(...st), p.wall(1.0, 1.52, { open: [hole] }), p.at(0, 0, -0.18, Math.PI, () => p.wall(1.0, 1.52, { open: [{ ...hole, deep: 0.01 }] })), p.quad([-0.5, 0, -0.18], [-0.5, 0, 0], [-0.5, 1.52, 0], [-0.5, 1.52, -0.18]), p.quad([0.5, 0, 0], [0.5, 0, -0.18], [0.5, 1.52, -0.18], [0.5, 1.52, 0]);
        for (const e of be) p.at(e * 0.33, 0, -0.16, e * 1.05, () => p.keep(() => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(-e * 0.155, 0.02, 0, 0.31, 1.0, 0.035, "lrfbt"), p.far || (p.use("iron", twIron), p.box(-e * 0.155, 0.25, 0, 0.28, 0.035, 0.045, "fb"), p.box(-e * 0.155, 0.8, 0, 0.28, 0.035, 0.045, "fb")); }));
        p.use(...st); a > 3 ? (p.use(...twBdTrim), p.box(0, 1.5, -0.09, 1.10, 0.08, 0.28, "lrfbtu"), p.use(...st), p.at(0, 1.58, 0.0, () => p.twBStep(1.0, { t: 0.14, low: 0.02, high: 0.16, n: 4 }))) : (p.box(0, 1.52, -0.09, 1.0, 0.08, 0.18, "lrfbt", 0.9, 0.12), p.use("oak", twBPalm), p.box(0, 1.28, 0.02, 0.9, 0.07, 0.08, "lrftu")); });
      p.at(0.92, 0, 0.72, () => a > 2 ? p.tkPalm(2.3 + (a > 3 ? 0.25 : 0), { s: 0.78 }) : p.tkFig(1.35, { bare: true, r: 0.34, hex: 0x74804a }));
      p.at(0.2, 0, 0.42, () => p.twBJar(0.46)), p.at(0.42, 0, 0.3, () => p.twBJar(0.36, 0xb48a5c)), a === 4 && p.at(0.5, 0, 0.85, () => p.twBPool(8, 0.24, { h: 0.10 })), p.hens([[0.15, 0.95], [0.7, 1.05]]);
    } else if (v === 1) {
      // The tall house: narrow and closed below, a lattice bay above the door, a room and an awning of mats on the roof
      const w = 1.92, d = 1.62, h1 = 1.42, h2 = a > 2 ? 1.14 : 0.98;
      p.at(-0.28, 0, -0.52, () => {
        twBdHouse(p, w, d, h1, a, { v, up: 0, sides: "x", beams: a < 3 ? "f" : "", open: (k, l) => k === 0 ? [twBdDoor(a, -0.4, 0.64, 1.26), twBdWin(a, 0.45, 0.68, 0.30, 0.42)] : k === 1 ? [twBdWin(a, -0.3, 0.78, 0.26, 0.36), twBdWin(a, 0.35, 0.78, 0.26, 0.36)] : k === 3 ? [twBdWin(a, 0, 0.78, 0.26, 0.36)] : [] });
        if (a > 2) p.at(0, h1 - 0.02, 0, () => { p.use(...(a > 3 ? ["glaze", 0x4a8a86, { dye: 0 }] : twBdTrim)), p.band(w, d, 0, 0.07, 0.015); });
        p.at(0, h1, 0, () => twBdHouse(p, w - 0.06, d - 0.06, h2, a, { v, up: 0.24, seed: 6, horns: a < 4 ? 0.34 : 0, top: a === 4 ? "step" : "soft", foot: false, beams: a < 4 ? "fr" : "", open: (k, l) => k === 0 ? a > 2 ? [twBdWin(a, 0.52, 0.42, 0.28, 0.5)] : [twBdWin(a, -0.4, 0.40, 0.34, 0.44, { shutters: true }), twBdWin(a, 0.45, 0.40, 0.34, 0.44)] : k === 1 ? [twBdWin(a, -0.36, 0.42, 0.28, 0.48), twBdWin(a, 0.36, 0.42, 0.28, 0.48)] : [],
          on: (W, D) => {
            p.at(-W / 2 + 0.48, 0, -D / 2 + 0.40, () => { p.use(...st), p.room(0.72, 0.62, 0.74, (l, k) => k === 1 ? [{ x: 0, y: 0, w: 0.40, h: 0.68, as: "dark", hex: 0x56432f, deep: 0.1 }] : []), p.use("mud", 0xa88e68), p.at(0, 0.74, 0, () => p.twBVault(0.76, 0.66, 0.16)); });
            p.tkSail([[0.02, 0.84, -0.62], [0.78, 0.80, -0.62], [0.80, 0.70, 0.22], [0.0, 0.72, 0.24]], { mat: a < 4, dye: 0.9, sag: 0.07, ropes: false }), p.use("oak", twBPalm); for (const [x, z] of [[0.02, 0.24], [0.80, 0.22], [0.78, -0.62]]) p.box(x, 0, z, 0.045, 0.80, 0.045, "lrfb");
            p.at(0.4, 0, -0.2, () => twBdRoofLife(p, 0.4, 0.4, 1)), p.at(0.30, 0.24, D / 2, () => p.twBRug(0.46, 0.62));
          } }));
        if (a > 2) p.at(-0.40, h1 + 0.10, d / 2 - 0.03, () => p.twBBay(0.86, 0.98, 0.30, { dye: 0.9 }));
      });
      p.at(1.05, 0, -0.55, () => { const h = 1.05; twBdHouse(p, 0.76, 1.5, h, Math.min(a, 3), { v, up: 0.12, seed: 8, beams: "r", sides: "frb", open: (k) => k === 0 ? [{ x: 0, y: 0, w: 0.46, h: 0.86, as: "dark", deep: 0.12, hex: 0x56432f }] : [] }); p.at(0, h + 0.02, 0.1, () => p.woodpile(0.46, 0.2)); });
      p.at(0.75, 0, 0.92, () => p.twBOven(0.85)), p.at(-1.02, 0, 0.58, () => p.twBJar(0.55)), p.at(-0.02, 0, 0.50, () => { p.use(...st), p.box(0.18, 0, 0, 0.72, 0.26, 0.28, "lrfbt"); }), p.hens([[-0.4, 1.05], [0.15, 1.2]]), p.at(1.2, 0, 0.5, () => p.basket(0.16, 0x9c8244));
    } else {
      // The long house: vaults and domes of mud brick on the roof, from the third age a wind tower that catches the breeze
      const h = 1.42;
      p.at(0, 0, -0.62, () => {
        twBdHouse(p, 2.72, 1.5, h, a, { v, up: a > 2 ? 0.20 : 0.07, top: a === 4 ? "flat" : "soft", seed: 5, open: (k, l) => k === 0 ? [twBdDoor(a, 0.42, 0.62, 1.24), twBdWin(a, -0.32, 0.64, 0.32, 0.42, { shutters: a > 2 }), twBdWin(a, 1.02, 0.64, 0.32, 0.42)] : k === 1 ? [twBdWin(a, 0, 0.7, 0.3, 0.42)] : [],
          on: (W, D) => {
            const mud = ["mud", twMix(st[1], 0xa68b63, 0.4)];
            if (a === 2) for (const [x, r, y] of [[-0.9, 0.42, 0.62], [0.0, 0.42, 0.6], [0.9, 0.42, 0.64]]) p.at(x, -0.01, -0.08, () => { p.use(...mud), p.twBHive(r, y, { vent: x === 0 }); });
            else {
              for (const x of [0.02, 0.92]) p.at(x, -0.02, -0.02, Mt, () => { p.use(...mud), p.twBVault(D - 0.36, 0.78, 0.42, { rim: a > 3 ? twBdTrim : 0 }); });
              p.at(-0.92, 0, -0.18, () => p.twBWind(0.72, 0.72, a > 3 ? 2.25 : 1.9, { stuff: st, trim: a > 3 ? twBdTrim : st, tile: a > 3 ? 0x3f8a88 : 0, crest: a > 3, head: a > 3 ? 1.25 : 1.1 }));
            }
            a < 3 && p.at(-0.42, 0.08, D / 2, () => p.twBRug(0.52, 0.42));
          } });
      });
      // a shade of mats before the door
      p.tkSail([[-0.1, 1.38, 0.12], [0.98, 1.38, 0.12], [1.02, 1.22, 0.98], [-0.14, 1.22, 0.98]], { mat: a < 3, dye: 0.92, stripes: a > 2 ? 3 : 0, sag: 0.10, poles: [2, 3], ropes: false });
      p.at(-0.95, 0, 0.92, () => p.tkFig(1.2, { bare: true, r: 0.32, hex: 0x6f7d48, fruit: 0xa24a2c })), p.at(1.22, 0, 0.42, () => p.twBJar(0.52)), p.at(-0.45, 0, 1.18, () => p.twBTrays([0x7a4326, 0x9c8244], { r: 0.19 })), p.at(1.15, 0, 1.12, 0.4, () => p.bench(0.6)), p.hens([[0.25, 1.25], [0.5, 1.1]]);
    }
  }
  // ----- What the other builders of the Sands use -----
  var twBdTiles = [0x2f7f80, 0x2b5f7e, 0xcfc3a0], twBdFlag = { turn: -0.5 };
  // A wall round a yard, l long along x and h high, its top by age: soft mud, stepped teeth, stone
  function twBdFence(p, l, h, a, o = {}) {
    p.keep(() => {
      const st = o.stuff || twBdSkin(a), t = 0.17; p.use(...st), p.box(0, 0, 0, l, h, t, "lrfb", l, t - (a < 3 ? 0.04 : 0));
      if (a < 3) p.box(0, h, 0, l, 0.05, t - 0.03, "lrfbt", l, 0.05);
      else p.keep(() => { p.use(...twBdTrim), p.box(0, h - 0.02, 0, l + 0.02, 0.05, t + 0.06, "lrfbtu"); }), o.teeth !== false && p.at(0, h + 0.02, t / 2 - 0.02, () => p.twBStep(l, { t: t - 0.04, low: 0.01, high: 0.17, n: Math.max(2, Math.round(l / 0.32)) })), a === 3 && p.keep(() => { p.use(...twBdFoot(3)), p.box(0, 0, 0, l + 0.01, 0.2, t + 0.05, "lrfb", l, t); });
    });
  }
  // A round corner tower, r wide and h high. top: soft, teeth, dome
  function twBdBastion(p, r, h, a, o = {}) {
    p.keep(() => {
      const st = o.stuff || twBdSkin(a), n = p.far ? 10 : 18, top = o.top || (a === 2 ? "soft" : "teeth");
      p.use(...st), p.turn([[r * 1.20, 0], [r * 1.06, h * 0.3], [r, h]], n, { cap: false });
      if (a > 2) p.keep(() => { p.use(...twBdFoot(a)), p.turn([[r * 1.24, 0], [r * 1.16, 0.34], [r * 1.10, 0.36]], n, { cap: false }), p.use(...twBdTrim), p.at(0, h - 0.10, 0, () => p.turn([[r, 0], [r + 0.07, 0.07], [r + 0.07, 0.13]], n)); });
      if (top === "soft") p.at(0, h, 0, () => { p.turn([[r, 0], [r * 1.02, 0.24], [r * 0.92, 0.29], [r * 0.72, 0.26], [r * 0.70, 0.02]], n, { cap: false, soft: true }), p.use("mud", 0xc9b28a), p.turn([[r * 0.8, 0.15], [0, 0.151]], n); });
      else if (top === "teeth") p.use("mud", 0xc9b28a), p.at(0, h + 0.10, 0, () => p.turn([[r, 0], [0, 0.001]], n)), p.use(...st), p.at(0, h + 0.03, 0, () => p.ringCrenels(r + 0.04, { n: Math.max(5, Math.round(r * 15)), low: 0.14, high: 0.18, t: 0.12 }));
      else p.at(0, h + 0.02, 0, () => { p.use(...st), p.turn([[r * 0.94, 0], [r * 0.94, 0.22]], n, { cap: false }), p.keep(() => { p.use("plaster", 0x3a2d20, { ao: 0.6 }); for (let i = 0; i < 6; i++) p.at(0, 0, 0, i / 6 * di + 0.4, () => p.box(0, 0.04, r * 0.94, r * 0.34, 0.15, 0.02, "f")); }), p.at(0, 0.22, 0, () => { p.use("plaster", o.domeHex || 0xc7b68f), p.twBDome(r * 0.98, r * 1.35, { ribs: 12, tip: 0.62 }); }); });
    });
  }
  // An open hall of n bays, w by d and h high under a flat roof: arches on slender columns, in the early ages posts of palm wood. inside(): what stands in it
  function twBdLoggia(p, w, d, h, n, a, o = {}) {
    const st = o.stuff || twBdSkin(a);
    p.keep(() => {
      p.use(...st), p.sides(w, d, (l, k) => { if (k && !o.skip?.includes("frbl"[k])) p.wall(l, h, { open: o.open?.(k, l) || [] }); });
      p.set({ tone: 0.86 }), p.at(0, 0, -d / 2 + 0.10, () => p.wall(w - 0.1, h - 0.02, { open: o.back || [] })), p.set({ tone: 0.8 }), p.quad([-w / 2 + 0.09, 0, d / 2 - 0.08], [-w / 2 + 0.09, 0, -d / 2 + 0.1], [-w / 2 + 0.09, h, -d / 2 + 0.1], [-w / 2 + 0.09, h, d / 2 - 0.08]), p.quad([w / 2 - 0.09, 0, -d / 2 + 0.1], [w / 2 - 0.09, 0, d / 2 - 0.08], [w / 2 - 0.09, h, d / 2 - 0.08], [w / 2 - 0.09, h, -d / 2 + 0.1]), p.set({ tone: 1 });
      o.inside?.();
      p.at(0, 0, d / 2 - 0.10, () => {
        if (a < 3) { p.use("oak", twBPalm); for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.07 + (w - 0.14) * i / n; p.box(x, 0, 0, 0.12, h - 0.12, 0.12, "lrfb"); if (!p.far) for (const e of be) if (i + e >= 0 && i + e <= n) p.beam([x + e * 0.05, h - 0.42, 0], [x + e * 0.26, h - 0.12, 0], 0.06, 0.07, false); } p.box(0, h - 0.13, 0, w, 0.13, 0.17, "lrfbu"); }
        else p.use(...st), p.arcade(w, h, n, { arch: o.arch || "point", t: 0.19, r: 0.055, spring: h * (o.spring || 0.54), post: twBdTrim, ring: p.far || a < 4 ? false : ["ashlar", 0xcdbd98, { size: 0.07 }], ends: "pier" });
      });
      p.at(0, h, 0, () => { p.use(...st), p.twBTop(w, d, o.up ?? 0.22, { top: o.top || (a < 3 ? "soft" : "step"), seed: o.seed, sides: o.sides, spouts: a < 3 ? "f" : "", floor: ["mud", twMix(st[1], 0x9d8767, 0.35)], horns: o.horns }), a < 3 && p.at(0, -0.06, d / 2, () => p.twBBeams(w - 0.2, { gap: 0.32 })), o.on?.(); });
    });
  }
  // A narrow flag on a pole that stands on the ground
  function twBdPole(p, h, l = 1.1, o = {}) { p.keep(() => { p.use("rubble", 0xa3916f), p.box(0, 0, 0, 0.24, 0.1, 0.24, "lrfbt", 0.16, 0.16), p.twBFlag(h, l, { shape: "tail", ...o }); }); }
  // Two cypresses, palms or beds: a green corner in a court
  function twBdBed(p, w, d, kids) { p.keep(() => { p.use(...twBdTrim), p.box(0, 0, 0, w, 0.12, d, "lrfb"), p.use("soil", 0x7a6245), p.box(0, 0.05, 0, w - 0.1, 0.055, d - 0.1, "t"); kids?.(); }); }

  // ----- The hall -----
  function twBdHall(p, o) {
    const a = o.age, st = twBdSkin(a);
    if (a === 1) return twBdReedHall(p, o);
    p.at(0, 0, 1.0, () => { p.keep(() => { p.use(a > 2 ? "cobble" : "soil", a > 2 ? 0xb9a985 : 0xa08663, { vary: 0 }), p.box(0, 0, 0, a > 2 ? 5.5 : 5.0, 0.035, 3.5, "lrfbt"); }); });
    const D = 1.75, Z = -1.72, h1 = [0, 0, 1.68, 1.60, 1.70][a], h2 = [0, 0, 0, 1.22, 1.35][a], H = h1 + h2, Hp = [0, 0, 2.75, 3.45, 4.05][a], dome = [0, 0, 0.80, 0.98, 1.08][a];
    // the two wings; the middle of the front is hidden by the porch
    const X = [-2.22, -1.48, 1.48, 2.22];
    p.at(0, 0, Z, () => {
      twBdHouse(p, 5.4, D, h1, a, { up: h2 ? 0 : 0.26, sides: h2 ? "x" : "frbl", top: "soft", beams: a === 2 ? "fr" : "", footHigh: 0.32, open: (k, l) => k === 0 ? X.map((x) => twBdWin(a, x, a > 2 ? 0.42 : 0.68, a > 2 ? 0.52 : 0.40, a > 2 ? 0.94 : 0.52, { shutters: a < 3 })) : k === 1 ? [twBdDoor(a, 0.35, 0.66, 1.26), twBdWin(a, -0.42, 0.7, 0.36, 0.5)] : k === 3 ? [twBdWin(a, 0, 0.7, 0.36, 0.5)] : [twBdWin(a, -1.6, 0.8, 0.36, 0.5), twBdWin(a, 0, 0.8, 0.36, 0.5), twBdWin(a, 1.6, 0.8, 0.36, 0.5)] });
      if (h2) p.at(0, h1, 0, () => {
        p.use(...twBdTrim), p.band(5.4, D, -0.04, 0.09, 0.05);
        twBdHouse(p, 5.34, D - 0.06, h2, a, { foot: false, up: 0.26, top: "step", n: 18, spouts: "", open: (k, l) => k === 0 ? X.map((x) => twBdWin(a, x, 0.24, 0.52, 0.74)) : k === 2 ? [] : [twBdWin(a, -0.4, 0.26, 0.46, 0.68), twBdWin(a, 0.4, 0.26, 0.46, 0.68)] });
        if (a === 4) for (const x of X) p.at(x, h2 - 0.27, (D - 0.06) / 2, () => p.tkPanel(0.62, 0.15, { colours: twBdTiles, size: 0.075, pattern: "star" }));
      });
      // rugs of the house hang from the wall head
      for (const x of a > 2 ? [-1.85, 1.85] : [-1.85, 1.85]) p.at(x, H + (a > 2 ? 0.12 : 0.24), D / 2 + 0.01, () => p.twBRug(0.62, a > 2 ? 0.92 : 0.72, { n: 3 }));
      p.at(2.72, H + (a > 2 ? 0.12 : 0.24), -0.1, Mt, () => p.twBRug(0.74, a > 2 ? 1.15 : 0.8, { n: 3 }));
    });
    // the middle room, its drum and the dome
    p.at(0, 0, -1.55, () => {
      const w = 2.2, hc = a === 2 ? 2.35 : H + 0.35; p.use(...st), p.at(0, H - 0.1, 0, () => p.room(w, 2.05, hc - H + 0.1, () => [])), p.at(0, hc, 0, () => {
        if (a === 2) p.use(...st), p.twBTop(w, 2.05, 0.16, { spouts: "", seed: 2 }), p.turn([[dome + 0.06, 0], [dome + 0.02, 0.22]], p.far ? 10 : 18, { cap: false }), p.at(0, 0.2, 0, () => { p.use("plaster", 0xc4b18a), p.twBDome(dome, 0.95, { ribs: 0, tip: 0.7 }); });
        else {
          p.use(...st), p.twBTop(w, 2.05, 0.2, { top: "step", spouts: "", n: 8 });
          const dh = a === 3 ? 0.46 : 0.72, n = p.far ? 12 : 12, net = { as: "twBNet", w: 0.26, h: dh * 0.62, arch: "four", style: "slant", deep: 0.06, stone: undefined };
          p.use(...(a === 4 ? ["glaze", 0x2f7f80, { vary: 0 }] : st)), p.tkDrum(n, dome, dh, { every: 2, window: net, shafts: false, trim: twBdTrim, top: () => 0 });
          if (a === 4) p.at(0, dh - 0.20, 0, () => { p.use("glaze", 0xc9bd9a, { vary: 0 }), p.turn([[dome * 1.045, 0], [dome * 1.045, 0.09]], p.far ? 12 : 24, { cap: false }); });
          p.use("glaze", twBTurq, { vary: 0.03 }), p.at(0, dh + 0.02, 0, () => p.twBDome(dome * 1.02, a === 3 ? 1.22 : 1.55, { ribs: a === 3 ? 18 : 24, swell: a === 3 ? 0.05 : 0.12, tip: a === 3 ? 0.95 : 1.15, moon: true }));
        }
      });
    });
    // the great porch
    const pw = [0, 0, 1.85, 2.15, 2.35][a], ow = [0, 0, 1.12, 1.34, 1.46][a], oh = Hp - [0, 0, 0.5, 0.66, 0.72][a];
    p.at(0, 0, Z + D / 2 - 0.05, () => {
      p.use(...st), p.twBPorch(pw, Hp, 0.78, ow, oh, { tile: a > 2 ? a === 3 ? [0x2f7f80, 0x2b5f7e] : twBdTiles : 0, trim: twBdTrim, stalk: a > 2, crest: true, back: [twBdDoor(a, 0, a === 2 ? 0.8 : 0.92, a === 2 ? 1.5 : 1.62, { leaves: 2 }), ...(a > 2 ? [twBdWin(a, 0, 1.95, 0.6, a === 3 ? 0.5 : 0.8)] : [])] });
      if (a === 4) for (const e of be) p.at(e * (pw / 2 + 0.02), 0, 0.72, () => { p.use(...st), p.turn([[0.15, 0], [0.13, Hp + 0.1]], p.far ? 7 : 12, { cap: false }); for (const y of [1.2, 2.4, 3.6]) p.use("glaze", 0x2b6f86), p.at(0, y, 0, () => p.turn([[0.148, 0], [0.147, 0.16]], p.far ? 7 : 12, { cap: false })); p.use(...twBdTrim), p.at(0, Hp + 0.08, 0, () => p.turn([[0.13, 0], [0.22, 0.10], [0.22, 0.15]], p.far ? 7 : 12)); p.at(0, Hp + 0.23, 0, () => { for (let i = 0; i < 6; i++) { const q = i / 6 * di; p.beam([Math.sin(q) * 0.15, 0, Math.cos(q) * 0.15], [Math.sin(q) * 0.15, 0.34, Math.cos(q) * 0.15], 0.04, 0.04, false); } p.at(0, 0.32, 0, () => { p.use("glaze", twBTurq), p.twBDome(0.20, 0.30, { ribs: 0, tip: 0.5 }); }); }); });
      else for (const e of be) p.at(e * (pw / 2 - 0.12), Hp + 0.05, 0.3, () => p.twBFlag(1.15, 0.95));
    });
    // wind towers
    const wind = (x, z, h, w) => p.at(x, H, z, () => p.twBWind(w, w, h, { stuff: st, trim: a > 2 ? twBdTrim : st, tile: a > 3 ? 0x2f7f80 : 0, crest: a > 2, n: 3, head: Math.min(1.45, h * 0.62) }));
    wind(-2.15, -2.05, [0, 0, 1.85, 1.85, 2.15][a], 0.74); if (a === 4) wind(2.15, -2.05, 2.15, 0.74); if (a > 2) p.at(-2.15, H + (a === 3 ? 1.85 : 2.15) + 0.05, -2.05, () => p.twBFlag(1.0, 0.9)); else p.at(2.4, H, -2.3, () => p.twBFlag(1.5, 1.0));
    // the court before it: an open walk on the left, a low wall on the right, water and trees
    p.at(-2.22, 0, 0.62, Mt, () => twBdLoggia(p, 2.9, 1.0, a === 2 ? 1.36 : 1.44, 3, a, { up: 0.18, seed: 3, inside: () => { p.at(-0.7, 0, -0.1, () => p.twBJar(0.5)), p.at(0.1, 0, -0.15, () => p.crate(0.36)), p.at(0.9, 0, -0.1, () => p.sack()); }, on: () => { p.at(-0.4, 0, 0, () => twBdRoofLife(p, 1.4, 0.8, 1)), p.at(0.75, 0, 0, () => twBdRoofLife(p, 1.0, 0.8, 2)); } }));
    p.at(2.68, 0, 0.45, Mt, () => twBdFence(p, 2.5, 0.52, a, { teeth: a > 2 }));
    if (a > 2) p.at(0, 0, 1.55, () => p.twBPool(8, a === 4 ? 0.62 : 0.5, { jet: a === 4 }));
    else p.at(0.1, 0, 1.6, () => p.twBWell({ stuff: st }));
    for (const [x, z, h] of [[1.72, 0.42, 2.35], [1.95, 1.75, 2.0]]) p.at(x, 0, z, () => a > 2 ? twBdBed(p, 0.72, 0.72, () => h > 2.2 || a < 4 ? p.tkPalm(h, { s: 0.82 }) : p.tkCypress(2.2, 0.27)) : p.tkPalm(h - 0.2, { s: 0.75 }));
    a > 3 && p.at(-1.35, 0, 1.95, () => twBdBed(p, 0.6, 0.6, () => p.tkCypress(2.2, 0.27)));
    for (const e of be) p.at(e * 0.95, 0, 2.55, () => twBdPole(p, a > 2 ? 3.0 : 2.6, 1.25)); a > 2 && p.at(-0.55, 0, 2.25, 0.5, () => p.bench(0.6)); p.at(1.15, 0, 2.2, () => p.twBJar(0.44));
    p.height = [0, 0, 4.3, 5.6, 6.6][a];
  }
  function twBdReedHall(p, o) {
    // The first hall is a house of reeds: great arches of bundled cane, mats over them, a front of tapering columns
    const L = 4.1, R = 1.42, T = 2.6, reed = 0xb99a5c, dark = 0x927449;
    p.at(0, 0, 1.6, () => p.ground(4.8, 2.3, { stuff: "soil", hex: 0x9d8260 }));
    p.at(-0.95, 0, -0.55, () => {
      p.use("mud", 0xab8d64), p.box(0, 0, 0, R * 2 + 0.5, 0.12, L + 0.4, "lrfbt", R * 2 + 0.3, L + 0.2);
      p.at(0, 0.1, 0, Mt, () => { p.use("thatch", 0xb0905a, { vary: 0.03 }), p.twBVault(L, R * 2, T); });
      const n = p.far ? 7 : 12, arc = (v) => { const q = v * Math.PI; return [Math.cos(q) * (R + 0.03), 0.1 + Math.pow(Math.max(0, Math.sin(q)), 0.86) * (T + 0.03)]; };
      for (let i = 0; i < 7; i++) { p.use("thatch", i % 2 ? reed : 0xa8925a, { vary: 0.05, lv: i % 2 ? 0 : 2 }); const z = -L / 2 + 0.10 + i * (L - 0.2) / 6; for (let j = 0; j < n; j++) { const A = arc(j / n), B = arc((j + 1) / n), k = 0.19 - 0.07 * Math.sin((j + 0.5) / n * Math.PI); p.beam([A[0], A[1], z], [B[0], B[1], z], 0.17, k, false); } }
      p.at(0, 0.1, L / 2 + 0.03, () => {
        // the front
        const F = p.far ? 7 : 12; p.use("thatch", 0xbba56a), p.poly(Array.from({ length: F + 1 }, (_, i) => { const [x, y] = arc(i / F); return [x * 0.97, (y - 0.1) * 0.98, 0]; }), [0, 0, 1]);
        for (const e of be) p.at(e * 0.76, 0.42, 0.01, () => p.twBNet(0.46, 1.25, { style: "slant", hex: 0x8f7942, gap: 0.12, t: 0.03, pane: ["paper", 0x55432c, { glow: 0.33, vary: 0 }] })); p.at(0, 1.72, 0.01, () => p.twBNet(0.62, 0.42, { style: "slant", hex: 0x8f7942, gap: 0.12, t: 0.03, pane: ["paper", 0x55432c, { glow: 0.33, vary: 0 }] }));
        p.use("plaster", 0x33281c, { ao: 0.7 }), p.box(0, 0, 0, 0.72, 1.36, 0.03, "f"), p.at(0, 1.38, 0.05, () => p.tkCurtain(0.74, 1.05, { n: 2, dye: 0.95 }));
        for (const x of [-1.22, -0.46, 0.46, 1.22]) p.at(x, -0.1, 0.12, () => { const h = Math.abs(x) > 1 ? 2.95 : 3.35; p.use("thatch", reed), p.turn([[0.19, 0], [0.17, h * 0.4], [0.09, h * 0.92], [0.12, h]], p.far ? 6 : 11); if (!p.far) p.use("cloth", dark), [0.4, 0.95, 1.5, 2.05, 2.6].forEach((y) => p.at(0, y, 0, () => p.turn([[0.185 - y * 0.030, 0], [0.185 - y * 0.030, 0.05]], 11, { cap: false }))); });
      });
      p.smoke(0, T + 0.2, -0.8);
    });
    // beside it the chief's black tent, his camel and his fire
    p.at(1.78, 0, -1.55, () => p.twBTent(1.9, 1.7, 1.42, { dye: 1, peaks: 2 })), p.at(1.7, 0, -1.6, () => { p.use("cloth", 0x7a3a2c, { vary: 0 }), p.box(0, 0, 0.1, 1.0, 0.025, 0.7, "lrfbt"), p.at(0.4, 0, -0.35, () => p.sack()); });
    p.at(2.05, 0, 0.62, 0.35, () => p.twBCamel(0xa98760, { down: true, dye: 1, load: [0x8a5a3a, 0xb39a66] })), p.at(0.95, 0, 1.75, () => { p.use("rubble", 0x8f8470); for (let i = 0; i < 9; i++) { const t = i / 9 * di; p.box(Math.sin(t) * 0.27, 0, Math.cos(t) * 0.27, 0.15, 0.11, 0.15, "lrfbt", 0.1, 0.1); } p.at(0, 0.02, 0, () => p.flames(0.3, 0.3)), p.smoke(0, 0.4, 0); });
    p.at(2.4, 0, 2.1, () => p.tkPalm(2.5, { s: 0.85 })), p.at(-2.65, 0, 1.75, () => p.twBJar(0.55)), p.at(-2.35, 0, 1.95, () => p.twBJar(0.45, 0xb48a5c)), p.at(1.75, 0, 2.2, 0.3, () => p.crate(0.4)), p.at(-0.1, 0, 2.35, () => p.twBTrays([0x7a4326, 0x9c8244, 0x7a4326], { r: 0.2 }));
    for (const e of be) p.at(-0.95 + e * 1.5, 0, 2.05, () => twBdPole(p, 3.0, 1.25)); p.hens([[0.2, 1.5], [0.4, 2.0], [-0.8, 2.3]]);
    p.height = 3.6;
  }

  // ----- Soldiers' yards -----
  function twBdBarracks(p, o) {
    const a = o.age, st = twBdSkin(a);
    p.at(0, 0, 0, () => { p.keep(() => { p.use("soil", 0xa58b66, { vary: 0 }), p.box(0, 0, 0.1, 3.5, 0.03, 3.3, "t"); }); });
    const arms = () => { p.at(0.55, 0, -0.1, 0.15, () => p.rack(0.95)), p.at(1.15, 0, 0.75, () => p.pell()), p.at(0.45, 0, 1.0, () => p.pell()); };
    if (a === 1) {
      // a camp behind a bank of mud
      p.at(-0.2, 0, -0.95, () => p.twBTent(3.0, 1.45, 1.45, { dye: 1, peaks: 4 })), p.at(-0.2, 0, -0.95, () => { p.use("cloth", 0x7a3a2c, { vary: 0 }), p.box(-0.6, 0, 0.1, 1.0, 0.025, 0.6, "lrfbt"), p.at(0.7, 0, -0.1, () => p.crate(0.4)), p.at(1.1, 0, -0.05, () => p.sack()); });
      p.at(-1.72, 0, 0.2, Mt, () => twBdFence(p, 3.0, 0.62, 1)), p.at(-0.98, 0, 1.68, () => twBdFence(p, 1.62, 0.62, 1)), p.at(1.32, 0, 1.68, () => twBdFence(p, 0.9, 0.62, 1)), p.at(1.72, 0, 0.75, Mt, () => twBdFence(p, 1.9, 0.62, 1));
      arms(), p.at(-0.98, 0.42, 1.78, () => { for (const x of [-0.5, 0, 0.5]) p.at(x, 0, 0, () => p.shield(0.36, { round: true })); }), p.at(-1.05, 0, 0.6, () => { p.use("rubble", 0x8f8470); for (let i = 0; i < 7; i++) { const t = i / 7 * di; p.box(Math.sin(t) * 0.22, 0, Math.cos(t) * 0.22, 0.13, 0.1, 0.13, "lrfbt", 0.08, 0.08); } p.at(0, 0.02, 0, () => p.flames(0.24, 0.25)), p.smoke(0, 0.35, 0); });
      for (const x of [0.0, 0.72]) p.at(x, 0, 1.72, () => twBdPole(p, 2.6, 1.1)); p.height = 2.2; return;
    }
    // The ribat: rooms round a yard, round towers at the corners, one gate
    const h = 1.46, hw = a === 2 ? 1.05 : 1.12;
    p.at(0, 0, -1.12, () => twBdLoggia(p, 3.3, 1.25, h, 4, a, { up: 0.24, seed: 1, horns: a === 2 ? 0.2 : 0, inside: () => { p.at(-1.1, 0, -0.1, () => p.rack(0.7)), p.at(0.4, 0, -0.1, () => p.bench(0.7)); }, on: () => { p.at(0.9, 0, 0, () => twBdRoofLife(p, 1.0, 0.8, 0)), p.at(-0.6, 0, 0, () => twBdRoofLife(p, 1.0, 0.8, 1)); } }));
    p.at(-1.38, 0, 0.42, () => twBdHouse(p, 0.72, 1.85, h - 0.12, a, { up: 0.2, seed: 5, top: a > 2 ? "step" : "soft", open: (k) => k === 1 ? [twBdDoor(a, 0, 0.6, 1.16, { dye: 0, hex: 0x6f5438 })] : k === 3 ? [{ x: -0.5, y: 0.7, w: 0.09, h: 0.4, as: "slit" }, { x: 0.5, y: 0.7, w: 0.09, h: 0.4, as: "slit" }] : [] }));
    p.at(1.66, 0, 0.45, Mt, () => twBdFence(p, 1.95, hw, a));
    for (const [x, w] of [[-1.18, 1.0], [1.18, 1.0]]) p.at(x, 0, 1.64, () => { twBdFence(p, w, hw, a); });
    // the gate house
    p.at(0, 0, 1.42, () => {
      const W = 1.42, H = a === 2 ? 1.95 : 2.15, hole = { x: 0, y: 0, w: 0.82, h: 1.45, arch: a > 2 ? "point" : "flat", deep: 0.5, as: "none" };
      p.use(...st), p.at(0, 0, 0.32, () => p.wall(W, H, { open: [hole] })), p.at(0, 0, -0.18, Math.PI, () => p.wall(W, H, { open: [{ ...hole, deep: 0.01 }] })); for (const e of be) p.at(e * W / 2, 0, 0.07, e * Mt, () => p.wall(0.5, H));
      p.at(0, H, 0.07, () => { p.use(...st), p.twBTop(W, 0.5, 0.24, { top: a > 2 ? "step" : "soft", spouts: "", horns: a === 2 ? 0.22 : 0, n: 5 }); });
      if (a > 2) p.at(0, 0, 0.325, () => { p.use(...twBdTrim), p.tkFrame(0.82, 1.45, { arch: "point", t: 0.09, out: 0.04 }), p.box(0, H - 0.07, 0.0, W + 0.06, 0.07, 0.10, "lrftu"); a > 3 && p.at(0, 1.62, 0, () => p.tkPanel(1.05, 0.24, { colours: twBdTiles, size: 0.08, pattern: "star", frame: twBdTrim })); });
      for (const e of be) p.at(e * 0.40, 0, 0.16, e * 1.15, () => p.keep(() => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(-e * 0.19, 0.03, 0, 0.38, 1.2, 0.04, "lrfbt"), p.use("iron", twIron), p.box(-e * 0.19, 0.28, 0, 0.35, 0.04, 0.05, "fb"), p.box(-e * 0.19, 0.95, 0, 0.35, 0.04, 0.05, "fb"); }));
      for (const e of be) p.at(e * 0.56, H + 0.1, 0.1, () => p.twBFlag(1.35, 1.0));
    });
    const top = a === 4 ? "dome" : a === 3 ? "teeth" : "soft"; for (const [x, z, k] of [[-1.56, -1.56, 0.55], [1.56, -1.56, 0.55], [-1.56, 1.52, 0.15], [1.56, 1.52, 0.05]]) p.at(x, 0, z, () => twBdBastion(p, 0.36, h + (k > 0.3 ? 0.55 : 0.28), a, { top }));
    arms(), p.at(-0.3, 0, 0.3, () => a > 2 ? p.twBPool(8, 0.26, { h: 0.12 }) : p.twBJar(0.5)); p.at(1.66, hw + (a > 2 ? 0.2 : 0.04), 0.45, Mt, () => p.at(0, 0, 0.10, () => p.twBRug(0.62, a > 2 ? 0.9 : 0.72, { t: 0.2 })));
    p.height = a === 4 ? 3.0 : 2.7;
  }
  function twBdRange(p, o) {
    const a = o.age, st = twBdSkin(a);
    p.keep(() => { p.use("soil", 0xab916b, { vary: 0 }), p.box(0, 0, 0.1, 3.5, 0.03, 3.4, "t"); });
    // the shooting hall along the left, open to the yard
    if (a === 1) p.at(-1.05, 0, 0.35, Mt, () => { p.tkSail([[-1.25, 1.72, -0.62], [1.25, 1.72, -0.62], [1.25, 1.38, 0.55], [-1.25, 1.38, 0.55]], { mat: true, sag: 0.10, poles: [0, 1, 2, 3], ropes: false }), p.at(0, 0, -0.66, () => twBdFence(p, 2.6, 0.95, 1)), p.at(-0.6, 0, -0.25, () => p.table(0.9, 0.42, 0.5)), p.at(0.6, 0, -0.3, () => p.crate(0.36)); });
    else p.at(-1.12, 0, 0.32, Mt, () => twBdLoggia(p, 2.55, 1.22, 1.5, 3, a, { arch: a > 3 ? "four" : "horse", up: 0.22, seed: 2, horns: a === 2 ? 0.24 : 0, inside: () => { p.at(-0.7, 0, -0.2, () => p.table(0.9, 0.4, 0.5)), p.at(0.6, 0, -0.3, () => p.crate(0.4)); }, on: () => { p.tkSail([[-0.95, 0.95, -0.45], [0.95, 0.95, -0.45], [0.95, 0.80, 0.42], [-0.95, 0.80, 0.42]], { mat: a < 3, dye: 0.92, stripes: a > 2 ? 5 : 0, sag: 0.10, ropes: false }), p.use("oak", twBPalm); for (const x of be) for (const z of [-0.45, 0.42]) p.box(x * 0.95, 0, z, 0.05, z < 0 ? 0.99 : 0.84, 0.05, "lrfb"); p.at(0.3, 0, 0, () => twBdRoofLife(p, 0.8, 0.6, 1)); } }));
    p.at(0.62, 0, 1.18, () => { for (const x of [-0.62, 0, 0.62]) p.at(x, 0, 0, () => p.quiver()); }), p.at(0.55, 0, 1.45, () => p.keep(() => { p.use("oak", twBPalm); for (const e of be) p.box(e * 0.3, 0, 0, 0.05, 0.95, 0.05, "lrfb"); p.box(0, 0.86, 0, 0.7, 0.05, 0.06, "lrfbtu"); if (!p.far) for (let i = 0; i < 4; i++) { const x = -0.21 + i * 0.14; p.use("oak", 0x8a5c36), p.beam([x, 0.25, 0.05], [x + 0.05, 0.55, 0.09], 0.02, 0.02, false), p.beam([x + 0.05, 0.55, 0.09], [x, 0.88, 0.05], 0.02, 0.02, false); } }));
    // three butts before a bank of mud, and the mast with the gourd that horse archers shoot at
    p.at(0.55, 0, -1.55, () => { p.use("mud", 0xab8e66), p.box(0, 0, 0, 2.2, 1.12, 0.36, "lrfbt", 2.05, 0.14); }); for (const x of [-0.18, 0.52, 1.22]) p.at(x, 0, -1.1, () => p.twBButt());
    p.at(1.42, 0, 0.0, () => p.keep(() => { p.use("rubble", 0xa3916f), p.box(0, 0, 0, 0.4, 0.16, 0.4, "lrfbt", 0.28, 0.28), p.use("oak", 0x7d6240), p.turn([[0.055, 0], [0.03, 3.2]], 7), p.use("lacquer", 0xb08a4a), p.at(0, 3.2, 0, () => p.turn([[0.03, 0], [0.13, 0.08], [0.12, 0.18], [0.05, 0.26], [0.06, 0.33], [0, 0.37]], p.far ? 6 : 10, { cap: false, soft: true })), p.at(0, 2.05, 0, () => p.twBFlag(1.1, 1.0)); }));
    p.at(1.72, 0, 0.35, Mt, () => twBdFence(p, 2.7, 0.5, a, { teeth: false }));
    if (a > 2) p.at(-1.35, 0, -1.30, () => { twBdBastion(p, 0.42, a > 3 ? 2.35 : 2.1, a, { top: a > 3 ? "dome" : "teeth" }), a < 4 && p.at(0, 2.1, 0, () => p.twBFlag(1.3, 1.0)); }); else p.at(-1.35, 0, -1.35, () => p.tkPalm(2.5, { s: 0.85 }));
    p.height = 2.9;
  }
  function twBdStable(p, o) {
    const a = o.age, st = twBdSkin(a);
    p.keep(() => { p.use("soil", 0x9d8260, { vary: 0 }), p.box(0, 0, 0.15, 3.5, 0.03, 3.2, "t"); });
    const stand = (x, hex) => p.at(x, 0, -0.95, () => p.horse(hex)), mang = (x) => p.at(x, 0, -0.28, () => { p.use("mud", twBClay), p.box(0, 0, 0, 0.62, 0.46, 0.24, "lrfb"), p.use("thatch", 0xb0a05c), p.box(0, 0.4, 0, 0.54, 0.08, 0.18, "t"); });
    // stalls behind arches, a small dome of mud over each; the first ones are a shade of mats
    if (a > 1) {
      const h = 1.62, n = 4; p.at(0, 0, -0.98, () => twBdLoggia(p, 3.4, 1.35, h, n, a, { arch: "point", spring: 0.5, up: 0.16, seed: 4, top: a > 2 ? a > 3 ? "step" : "flat" : "soft", on: () => { for (let i = 0; i < n; i++) p.at(-1.26 + i * 0.84, 0, -0.02, () => { if (a > 3 && i === 0) return p.twBWind(0.66, 0.66, 1.75, { stuff: st, trim: twBdTrim, tile: 0x3f8a88, crest: true, head: 1.0 }); p.use("mud", twMix(st[1], 0xa88e68, a > 3 ? 0.25 : 0.5)), a > 2 ? p.twBDome(0.37, 0.36, { ribs: 0, tip: false }) : p.twBHive(0.37, 0.5, { vent: false }); }); } }));
      stand(-1.26, 0x6e4a30), stand(-0.42, 0x8a8074), stand(1.26, 0x3f3029); for (const x of [-1.26, -0.42, 0.42, 1.26]) mang(x);
      p.at(0.42, 0, -1.0, () => p.hay(0.36, 0.7));
      for (const x of [-0.85, 0.85]) p.at(x, h + 0.14, -0.28, () => p.twBRug(0.46, 0.55, { t: 0.13 }));
    } else {
      p.tkSail([[-1.75, 1.85, -1.65], [1.75, 1.85, -1.65], [1.75, 1.55, -0.2], [-1.75, 1.55, -0.2]], { mat: true, sag: 0.12, poles: [0, 1, 2, 3], ropes: false }), p.use("oak", twBPalm), p.box(0, 0, -0.22, 0.07, 1.5, 0.07, "lrfb"), p.box(0, 0, -1.62, 0.07, 1.78, 0.07, "lrfb"), p.at(0, 0, -1.7, () => twBdFence(p, 3.3, 0.7, 1)); stand(-1.1, 0x6e4a30), stand(0.0, 0x8a8074), p.at(1.05, 0, -0.9, () => p.hay(0.4, 0.7));
    }
    // the yard: water, a camel, saddles on a rail
    p.at(0.95, 0, 0.62, -0.5, () => p.twBCamel(0xa98760, { dye: 1 })), p.at(-0.55, 0, 0.55, () => { p.use(...(a > 2 ? twBdTrim : ["mud", twBClay])), p.box(0, 0, 0, 1.15, 0.30, 0.38, "lrfb"), p.box(0, 0.30, 0.17, 1.15, 0.03, 0.05, "lrfbt"), p.box(0, 0.30, -0.17, 1.15, 0.03, 0.05, "lrfbt"), p.use("lacquer", 0x2c5552, { vary: 0 }), p.box(0, 0.25, 0, 1.08, 0.01, 0.3, "t"); });
    p.at(-1.45, 0, 0.75, Mt, () => p.keep(() => { p.use("oak", twBPalm); for (const e of be) p.box(e * 0.42, 0, 0, 0.07, 0.62, 0.07, "lrfb"); p.box(0, 0.58, 0, 1.0, 0.07, 0.08, "lrfbtu"), p.use("cloth", 0xe0d8c6, { dye: 0.92, vary: 0 }), p.box(-0.2, 0.36, 0, 0.36, 0.3, 0.13, "lrfbt", 0.36, 0.09), p.use("cloth", 0x6e4a30), p.box(-0.2, 0.62, 0, 0.26, 0.09, 0.14, "lrfbt", 0.2, 0.1), p.use("cloth", 0xe0d8c6, { dye: 0.4 }), p.box(0.25, 0.38, 0, 0.3, 0.28, 0.12, "lrfbt", 0.3, 0.09); }));
    p.at(-1.08, 0, 1.66, () => twBdFence(p, 1.3, 0.55, a, { teeth: false })), p.at(1.72, 0, 0.7, Mt, () => twBdFence(p, 1.9, 0.55, a, { teeth: false })), p.at(1.25, 0, 1.66, () => twBdFence(p, 1.0, 0.55, a, { teeth: false })), p.at(-0.38, 0, 1.68, () => twBdPole(p, 2.6, 1.05)); a > 2 && p.at(0.72, 0, 1.68, () => twBdPole(p, 2.6, 1.05));
    p.at(0.15, 0, 1.3, () => p.basket(0.17, 0x9c8244)), p.at(-1.35, 0, 0.05, () => p.woodpile(0.5, 0.35));
    p.height = a > 3 ? 3.4 : 2.5;
  }

  // ----- The mosque and its school -----
  function twBdAbbey(p, o) {
    const a = Math.max(3, o.age), st = twBdSkin(a), T = a === 4, h = T ? 1.75 : 1.6;
    p.keep(() => { p.use("cobble", 0xb9a985, { vary: 0 }), p.box(0, 0, 0, 3.74, 0.05, 3.74, "lrfbt"); });
    p.at(0, 0, -1.08, () => twBdHouse(p, 3.5, 1.42, h, a, { top: "step", up: 0.24, n: 12, spouts: "", open: (k, l) => k === 0 ? [twBdWin(a, -1.28, 0.42, 0.5, 0.9), twBdWin(a, 1.28, 0.42, 0.5, 0.9)] : k === 2 ? [] : [twBdWin(a, 0, 0.5, 0.46, 0.8)], on: () => {
      // the drum and the dome
      const r = T ? 0.74 : 0.68, dh = T ? 0.52 : 0.34; p.use(...st), p.at(0, -0.02, -0.02, () => { p.box(0, 0, 0, r * 2.15, T ? 0.42 : 0.3, r * 1.95, "lrfbt"); p.at(0, T ? 0.42 : 0.3, 0, () => { p.use(...(T ? ["glaze", 0x2f7f80, { vary: 0 }] : st)), p.tkDrum(p.far ? 8 : 8, r * 0.98, dh, { window: { as: "twBNet", w: 0.24, h: dh * 0.62, arch: "four", style: "slant", deep: 0.05 }, every: 2, shafts: false, trim: twBdTrim, top: () => 0 }), p.use("glaze", twBTurq, { vary: 0.03 }), p.at(0, dh + 0.02, 0, () => p.twBDome(r, T ? 1.12 : 0.92, { ribs: T ? 20 : 16, swell: T ? 0.12 : 0.05, tip: 0.95, moon: true })); }); });
    } }));
    const Hp = T ? 2.95 : 2.4, pw = T ? 1.62 : 1.5;
    p.at(0, 0, -0.42, () => { p.use(...st), p.twBPorch(pw, Hp, 0.5, T ? 1.02 : 0.94, Hp - 0.5, { tile: T ? twBdTiles : [0x2f7f80, 0x2b5f7e], trim: twBdTrim, stalk: true, back: [twBdDoor(a, 0, 0.72, 1.36, { leaves: 2, dye: 0.9 })], crest: !T }); });
    // minarets: one of plain brick, or a pair with bands of tile
    const mina = (x, z, H, r) => p.at(x, 0, z, () => p.twBMinaret(H, r, { stuff: T ? ["plaster", 0xcdb88f] : ["mud", 0xcfb68c], trim: twBdTrim, foot: T ? Hp * 0.4 : 1.1, bands: T ? [[1.75, 0.16, 0x2b6f86], [2.35, 0.24, 0x2f7f80], [3.1, 0.16, 0x2b6f86], [3.6, 0.16, 0x2f7f80]] : [[1.7, 0.09], [2.35, 0.09], [3.0, 0.16, 0x2f7f80]], stage: T ? 0.85 : 0.95 }));
    if (T) mina(-0.98, -0.12, 4.05, 0.19), mina(0.98, -0.12, 4.05, 0.19); else mina(-1.48, 0.12, 3.55, 0.28);
    // the court: a walk of arches on the left, water in the middle, a plane tree
    p.at(-1.42, 0, 1.05, Mt, () => twBdLoggia(p, 1.55, 0.8, 1.28, 2, a, { up: 0.14, top: "flat", inside: () => p.at(0, 0, -0.1, () => p.bench(0.8)) }));
    p.at(0.25, 0, 0.98, () => p.twBPool(8, 0.42, { jet: T })), p.at(1.35, 0, 0.85, () => twBdBed(p, 0.62, 0.62, () => p.tkCypress(2.4, 0.28))), p.at(1.35, 0, 1.55, () => p.tkFig(1.05));
    p.at(1.80, 0, 0.95, Mt, () => twBdFence(p, 1.7, 0.5, a, { teeth: false })), p.at(-0.55, 0, 1.72, () => p.tkFig(0.95)); for (const x of [-0.1, 0.72]) p.at(x, 0, 1.78, () => twBdPole(p, 2.3, 0.95));
    p.height = T ? 5.5 : 4.6;
  }
  twBook("dune", { house: twBdHome, hall: twBdHall, barracks: twBdBarracks, range: twBdRange, stable: twBdStable, abbey: twBdAbbey });
