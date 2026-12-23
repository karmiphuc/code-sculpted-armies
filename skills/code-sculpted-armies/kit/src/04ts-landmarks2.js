  // ===== Landmarks of the Vale and of France =====
  var twDOak = 0x5c4833, twDSlate = 0x71746f, twDGlassy = (x, y, w, h, o = {}) => ({ x, y, w, h, as: "window", deep: 0.1, ...o });
  // A slate or shingle roof as the north builds it
  function twDSlope(p, w, d, o = {}) { p.use(...(o.cover || ["slate", twDSlate])); return p.roof(w, d, { eave: 0.16, verge: 0.12, rise: d * 0.62, ridge: "tile", ...o }); }
  // A yew for bows: old, dark, wide and split
  function twDYew(p, h = 2.1, r = 0.75) { twDTree(p, h, r, 0x4a5a38, { bark: 0x7a5a48, flat: 0.95, needles: true, leaf: 0.13 }), p.keep(() => { p.use("oak", 0x7a5a48); for (const [a, k] of [[0.3, 1], [2.4, 0.8], [4.4, 0.9]]) p.beam([Math.sin(a) * 0.18 * k, 0, Math.cos(a) * 0.18 * k], [Math.sin(a) * 0.05, h * 0.44, Math.cos(a) * 0.05], 0.12 * k); }); }

  twDMarks("vale", [
    // The Sunlit Orchard: apple trees inside an old wall, a dovecote, a thatched cider house with its press
    (p) => {
      const stone = ["rubble", 0xa69c87], cap = (l) => { p.use("rubble", 0x958b77), p.box(0, 0, 0, l + 0.05, 0.12, 0.24, "lrfbt", l + 0.05, 0.08); };
      twDYard(p, 3.9, 3.9, 0.62, stone, { gap: 0.95, at: 0.15, cap });
      for (const s of be) p.at(0.15 + s * 0.56, 0, 1.87, () => { p.use(...stone), p.box(0, 0, 0, 0.24, 1.0, 0.26, "lrfb"), p.use("ashlar", twDSlate), p.at(0, 1.0, 0, () => p.turn([[0.17, 0], [0.17, 0.05], [0.09, 0.09], [0.1, 0.18], [0, 0.27]], 9)); });
      p.at(0.15 - 0.4, 0, 1.82, 0.9, () => { p.use("board", 0xd8cfba, { dye: 0.95 }); for (let i = 0; i < 4; i++) p.box(0.08 + i * 0.105, 0.06, 0, 0.09, 0.62 + 0.03 * i, 0.03, "lrfb"); p.box(0.23, 0.18, 0.025, 0.42, 0.06, 0.03), p.box(0.23, 0.5, 0.025, 0.42, 0.06, 0.03); });
      // the cider house
      p.at(-0.92, 0, -1.12, () => { p.block(1.75, 1.15, [{ h: 1.2, stuff: stone, plinth: false, open: (k) => k === 0 ? [{ x: 0.42, y: 0, w: 0.62, h: 1.08, as: "door", dye: 1, deep: 0.12, leaves: 1 }, twDGlassy(-0.42, 0.45, 0.42, 0.42, { shutters: 1, mullion: 1 })] : k === 1 ? [twDGlassy(0, 0.5, 0.34, 0.36)] : [] }], { thatch: true, rise: 0.95, hex: 0xa39269, hip: 0.6 }), p.at(-0.62, 0, 0, () => p.chimney(0.36, 0.42, 2.45, { pots: 1 })); });
      p.at(-0.1, 0, -0.1, 0.3, () => { p.use("oak", twDOak); for (const s of be) p.box(s * 0.28, 0, 0, 0.11, 1.0, 0.14, "lrfb"); p.box(0, 0.92, 0, 0.76, 0.15, 0.17), p.box(0, 0.14, 0, 0.7, 0.14, 0.52), p.use("board", 0x8d7250), p.at(0, 0.28, 0, () => p.turn([[0.21, 0], [0.21, 0.3]], 10)), p.use("oak", 0x3f3226), p.drum(0, 0.58, 0, 0.045, 0.52, 7), p.box(0, 1.1, 0, 0.7, 0.05, 0.05); });
      p.at(0.35, 0, -0.42, () => p.barrel()), p.at(0.66, 0, -0.3, 0.4, () => p.barrel({ r: 0.17, h: 0.48 })), p.at(-0.62, 0, 0.02, () => p.basket(0.19, 0xb0523a));
      // the dovecote
      p.at(1.28, 0, -1.22, () => { p.use(...stone), p.roundWall(0.56, 1.85, { top: 0.5, seg: 16, open: [{ a: 0.4, y: 0, w: 0.36, h: 0.78, arch: "round", as: "door", hex: 0x6b5a45, deep: 0.08, step: false }] }), p.use("ashlar", 0xbfb49d), p.at(0, 1.32, 0, () => p.turn([[0.51, 0], [0.6, 0.02], [0.6, 0.07], [0.5, 0.08]], 16, { cap: false })), p.use("plaster", 0x201b17, { ao: 0.6 }); for (let i = 0; i < 7; i++) p.at(0, 1.5, 0, 0.4 + (i - 3) * 0.34, () => p.box(0, 0, 0.51, 0.07, 0.11, 0.02, "f")); p.at(0, 1.85, 0, () => { p.use("shingle", 0x83725e), p.cone(0.52, 0.72, { eave: 0.13, flare: 0.06, tall: 0.13 }), p.at(0, 0.6, 0, () => p.tkCupola(6, 0.12, 0.24, { fill: "open", cover: ["shingle", 0x83725e], rise: 0.2 })); }); });
      for (const [x, z, h, r, c] of [[-1.35, 0.35, 1.55, 0.52, 0x6a7f42], [-1.3, 1.35, 1.45, 0.5, 0x627940], [1.3, 0.05, 1.5, 0.52, 0x6e8246], [1.25, 1.2, 1.6, 0.55, 0x657a3e], [-0.35, 1.2, 1.35, 0.44, 0x708548]]) p.at(x, 0, z, p.rnd() * 6, () => twDTree(p, h, r, c, { fruit: 0xb8462e }));
      p.at(0.72, 0, 0.55, () => p.beehive()), p.at(0.62, 0, 0.98, 0.3, () => p.beehive()), p.at(0.55, 0, 1.5, 2.6, () => p.hens([[0, 0], [0.3, 0.12]])), p.height = 3.1;
    },
    // The Beacon Tower: eight sides of stone, a lookout of oak round its head, and the iron basket that burns all night
    (p) => {
      const st = ["rubble", 0xaca18b], cut = ["ashlar", 0xbfb49d];
      p.at(0, 0, 0.9, () => p.ground(2.4, 1.6, { stuff: "cobble" }));
      p.use(...st), p.tkBody(8, 1.12, 0.62, () => [], { cap: [0.1, 0.06], trim: cut, deck: ["cobble", 0x948b7b] });
      p.prism(8, 0.88, 4.0, (l, k) => k === 0 ? [{ x: 0, y: 0.62, w: 0.5, h: 1.12, arch: "point", as: "door", dye: 1, deep: 0.14, ring: [...cut, { size: 0.09 }] }, { x: 0, y: 2.55, w: 0.3, h: 0.6, arch: "point", as: "window", stone: true, deep: 0.12 }] : k === 2 ? [{ x: 0, y: 1.6, w: 0.09, h: 0.42, as: "slit" }, { x: 0, y: 3.0, w: 0.09, h: 0.42, as: "slit" }] : k === 1 || k === 7 ? [{ x: 0, y: 2.2, w: 0.09, h: 0.42, as: "slit" }] : [], { lean: 0.14 });
      p.use(...cut), p.tkRing(8, 0.82, 2.2, 0.08, 0.05), p.tkRing(8, 0.75, 3.9, 0.12, 0.08);
      for (const k of [1, 3, 5, 7]) p.at(0, 0, 0, k * Math.PI / 4, () => p.at(0, 0.0, 0.92, () => p.buttress(0.24, 0.3, 1.9)));
      // steps up the plinth
      p.use(...cut); for (let i = 0; i < 4; i++) p.box(0, 0, 1.12 + 0.12 * (4 - i), 0.72, 0.155 * (i + 1), 0.13, "lrft");
      p.at(0, 4.0, 0, () => {
        p.use("oak", twDOak); for (let k = 0; k < 8; k++) p.at(0, 0, 0, (k + 0.5) * Math.PI / 4, () => p.beam([0, -0.62, 0.72], [0, -0.02, 1.12], 0.08));
        p.at(0, 0.02, 0, () => { p.tkGallery(8, 0.72, 0.42, { under: "none", rail: { style: "board", hex: 0x7d6a52 }, railHigh: 0.46 }); p.use("board", 0x7d6a52), p.tkBody(8, 0.7, 0.05, () => [], { deck: ["board", 0x86745a] }); });
        // posts, a ring of iron and the fire
        p.use("rubble", 0x8f8676), p.at(0, 0.04, 0, () => p.turn([[0.48, 0], [0.42, 0.42], [0.5, 0.48], [0.5, 0.56], [0.2, 0.56]], 12)); p.use("iron", twIron); for (let i = 0; i < 8; i++) p.at(0, 0.56, 0, i * di / 8, () => p.beam([0, 0, 0.36], [0, 0.72, 0.56], 0.045)); for (const [y, r] of [[0.7, 0.42], [0.98, 0.5], [1.24, 0.555]]) p.at(0, y, 0, () => p.turn([[r - 0.02, 0], [r + 0.02, 0], [r + 0.02, 0.05], [r - 0.02, 0.05]], 14, { cap: false }));
        p.use("ember", 0x5a2a18, { glow: 0.0 }), p.at(0, 0.6, 0, () => p.turn([[0.38, 0], [0.46, 0.4], [0.3, 0.52], [0, 0.56]], 10)), p.use("oak", 0x2e241c); for (let i = 0; i < 7; i++) { const a = i * 0.9; p.beam([Math.sin(a) * 0.4, 0.9, Math.cos(a) * 0.4], [-Math.sin(a) * 0.1, 1.42, -Math.cos(a) * 0.1], 0.08); }
        p.at(0, 1.05, 0.1, () => p.flames(0.85, 0.95)), p.at(0.05, 1.05, 0, Mt, () => p.flames(0.8, 0.85)), p.smoke(0, 2.2, 0);
      });
      for (const k of [0, 2, 7]) p.at(0, 0, 0, k * Math.PI / 4 + (k === 0 ? 0 : 0), () => k && p.at(0, 3.3, 0.8, () => p.banner(0.42, 1.2, { tail: "swallow" })));
      p.at(1.45, 0, 0.75, -0.3, () => p.woodpile(0.9, 0.55)), p.at(-1.5, 0, 0.7, 0.4, () => p.logs(0.8, 3, 0.1)), p.at(-1.35, 0, 1.35, () => p.barrel()), p.at(1.5, 0, 1.45, 0.5, () => p.cart({ load: "stone" })), p.height = 6.4;
    },
    // The Royal Yew Forest: a grove of old yews and the bowyers' lodge among them, staves drying under its eaves
    (p) => {
      p.at(0, 0, 1.0, () => p.ground(2.2, 1.4, { stuff: "soil", hex: 0x7d6a50 }));
      p.at(0.2, 0, -0.55, () => {
        p.block(2.0, 1.3, [{ h: 1.3, stuff: ["plaster", 0xd2c5a6], frame: { bays: 5, brace: "foot", hex: twDOak }, plinth: ["rubble", 0xa69c87], open: (k) => k === 0 ? [{ x: -0.2, y: 0, w: 0.64, h: 1.14, as: "door", dye: 1, deep: 0.1 }, twDGlassy(0.62, 0.5, 0.48, 0.42, { mullion: 2 }), twDGlassy(-0.78, 0.5, 0.3, 0.42)] : k === 1 ? [twDGlassy(0, 0.5, 0.42, 0.42, { mullion: 1 })] : [] }], { cover: ["shingle", 0x83725e], rise: 1.25, eave: 0.34, verge: 0.24, sag: 0.05 });
        // a stag's antlers and the arms on the gable, a loft hatch
        p.at(1.0, 1.75, 0, Mt, () => { p.use("board", 0x4d3c2c), p.box(0, 0, 0.02, 0.22, 0.28, 0.03, "lrfbt"), p.use("plaster", 0xcfc3a6); for (const s of be) p.beam([0, 0.2, 0.05], [s * 0.2, 0.42, 0.14], 0.03), p.beam([s * 0.2, 0.42, 0.14], [s * 0.16, 0.62, 0.12], 0.024), p.beam([s * 0.13, 0.34, 0.1], [s * 0.05, 0.5, 0.16], 0.02); });
        p.at(-0.55, 0, 0, () => p.chimney(0.36, 0.4, 2.85, { pots: 1 }));
        // staves
        p.use("oak", twDOak), p.box(0.62, 1.08, 0.86, 0.95, 0.05, 0.05), p.use("board", 0xc09a68); for (let i = 0; i < (p.far ? 4 : 10); i++) p.beam([0.2 + i * (p.far ? 0.26 : 0.09), 0.0, 1.02], [0.2 + i * (p.far ? 0.26 : 0.09), 1.42, 0.86], p.far ? 0.06 : 0.035);
      });
      for (const [x, z, h, r] of [[-1.35, -1.25, 2.7, 0.78], [-1.45, 0.45, 2.2, 0.66], [1.55, -1.45, 2.3, 0.6], [1.5, 0.75, 1.9, 0.52], [0.15, -1.75, 2.4, 0.55]]) p.at(x, 0, z, p.rnd() * 6, () => twDYew(p, h, r));
      p.at(-0.45, 0, 1.35, 0.15, () => { p.use("oak", twDOak); for (const s of be) for (const t of be) p.beam([s * 0.42, 0, t * 0.16], [s * 0.36, 0.5, t * 0.1], 0.06); p.use("board", 0x8a7050), p.box(0, 0.5, 0, 1.0, 0.06, 0.34), p.use("board", 0xc6a06c), p.beam([-0.62, 0.6, 0.02], [0.6, 0.6, 0.06], 0.045), p.beam([-0.5, 0.59, 0.1], [0.62, 0.59, 0.12], 0.04); });
      p.at(0.65, 0, 1.55, 0.2, () => { p.use("board", 0xc09a68); for (let i = 0; i < 6; i++) p.box((p.rnd() - 0.5) * 0.1, 0.05 * Math.floor(i / 3), (i % 3 - 1) * 0.08, 1.2, 0.045, 0.06); p.use("oak", twDOak); });
      p.at(-1.25, 0, 1.5, 0.5, () => { p.use("oak", twDOak), p.box(0, 0, 0, 0.36, 0.36, 0.36, "lrfbt"), p.use("oak", 0x7a5a48), p.at(0.4, 0, -0.1, () => p.turn([[0.16, 0], [0.15, 0.3]], 9)); }), p.at(1.0, 0, 1.25, 0.2, () => p.flag(2.5, 0.8, { turn: 0.4 })), p.height = 3.6;
    },
    // The Couriers' Lodge: an inn for the king's riders, a gate wide enough for horse and man through its middle, a bell over it, stables at the side
    (p) => {
      const lime = ["plaster", 0xdccfb0], stone = ["rubble", 0xa69c87], oak = twDOak;
      p.at(0.2, 0, 0.9, () => p.ground(3.2, 1.9, { stuff: "cobble" }));
      p.at(0, 0, -0.95, () => {
        const b = p.block(3.6, 1.35, [{ h: 1.4, stuff: stone, plinth: false, open: (k, l) => k === 0 ? [{ x: 0, y: 0, w: 1.0, h: 1.3, arch: "four", as: "none", deep: 0.24, ring: ["ashlar", 0xbfb49d, { size: 0.12 }] }, twDGlassy(-1.15, 0.5, 0.5, 0.46, { mullion: 2, stone: true }), { x: 1.15, y: 0, w: 0.56, h: 1.12, as: "door", dye: 1, deep: 0.1 }] : [] }, { h: 1.25, stuff: lime, jet: 0.14, jetSides: "f", frame: { bays: 9, brace: "foot", hex: oak }, open: (k) => k === 0 ? [-1.35, -0.7, 0, 0.7, 1.35].map((x) => twDGlassy(x, 0.45, 0.4, 0.5, { mullion: 1 })) : k === 1 ? [twDGlassy(0, 0.45, 0.44, 0.5, { mullion: 1 })] : [] }], { cover: ["tile", 0xa0593f], rise: 0.92, eave: 0.2, verge: 0.16 });
        p.at(0, 0, 0.67, () => twDCave(p, 1.0, 1.3, 1.2, { ao: 0.45 }));
        p.at(-1.55, 0, 0, () => p.chimney(0.4, 0.5, 4.1, { pots: 2 })), p.at(1.1, 0, -0.25, () => p.chimney(0.36, 0.42, 4.0, { pots: 1 }));
        // the gable over the gate and the bell turret
        p.at(0, b.y + 0.72, 0.0, () => p.tkCupola(4, 0.26, 0.62, { fill: "open", bell: true, cover: ["shingle", 0x83725e], rise: 0.62 })), p.at(0, 2.05, 0.83, () => p.shield(0.5));
      });
      // the stable wing
      p.at(1.42, 0, 0.72, () => { p.block(1.0, 1.9, [{ h: 1.2, stuff: ["board", 0x86745a], plinth: ["rubble", 0x9a907c], frame: { bays: 4, brace: "head", hex: oak }, open: (k) => k === 3 ? [{ x: -0.45, y: 0, w: 0.56, h: 1.05, as: "dark", deep: 0.1 }, { x: 0.45, y: 0, w: 0.56, h: 1.05, as: "dark", deep: 0.1 }] : k === 0 ? [twDGlassy(0, 0.5, 0.36, 0.36)] : k === 1 ? [twDGlassy(-0.45, 0.6, 0.3, 0.3), twDGlassy(0.45, 0.6, 0.3, 0.3)] : [] }], false); p.at(0, 1.2, 0, Mt, () => twDSlope(p, 1.9, 1.0, { cover: ["tile", 0xa0593f], rise: 0.62 })); for (const z of be) p.at(-0.52, 0, z * 0.45, -Mt, () => p.at(0, 0, 0.0, () => { p.use("board", 0xd8cfba, { dye: 0.95 }), p.box(0, 0, 0.02, 0.56, 0.52, 0.04, "lrft"); p.at(0, 0.0, 0, () => p.horse(z > 0 ? 0x6e4a30 : 0x8c7a66)); })); });
      p.at(-1.1, 0, 0.4, 0.1, () => p.trough(0.9)), p.at(-1.62, 0, 0.95, () => { p.use("oak", oak), p.box(0, 0, 0, 0.09, 0.85, 0.09), p.box(0.7, 0, 0, 0.09, 0.85, 0.09), p.box(0.35, 0.72, 0, 0.85, 0.07, 0.07); }), p.at(-0.9, 0, 1.45, 0.4, () => p.hay(0.32, 0.4)), p.at(0.35, 0, 1.55, () => { p.use("ashlar", 0xb1a691), p.box(0, 0, 0, 0.5, 0.2, 0.3, "lrfbt"), p.box(0.1, 0.2, 0, 0.3, 0.18, 0.3, "lrfbt"); }), p.at(-1.75, 0, 1.75, () => p.flag(2.8, 0.9, { turn: 0.4 })), p.height = 4.6;
    },
    // The Crown Marches: a ring of stone on a green mound, a square tower inside it, a stair up to the gate
    (p) => {
      const st = ["rubble", 0xaca18b], cut = ["ashlar", 0xbfb49d];
      p.use("turf", 0x6f7f49), p.turn([[1.98, 0], [1.86, 0.3], [1.6, 0.85], [1.46, 1.05], [0, 1.06]], p.far ? 18 : 30, { soft: true });
      p.at(0, 1.02, -0.1, () => {
        const R = 1.34, H = 1.3; p.use(...st), p.roundWall(R, H, { prof: [[R + 0.05, 0], [R, 0.25], [R - 0.03, H]], seg: 26, open: [{ a: 0, y: 0, w: 0.72, h: 1.06, arch: "round", as: "none", deep: 0.24, ring: [...cut, { size: 0.11 }] }, ...[0.9, 1.7, -0.9].map((a) => ({ a, y: 0.6, w: 0.08, h: 0.4, as: "slit" }))] });
        p.use(...st), p.at(0, 0, 0, () => p.turn([[R - 0.26, H], [R - 0.26, 0]], 26, { cap: false })), p.use("cobble", 0x9d9482), p.at(0, H, 0, () => p.turn([[R - 0.03, 0], [R - 0.26, 0.001]], 26, { cap: false })), p.use(...st), p.at(0, H, 0, () => p.ringCrenels(R - 0.0, { t: 0.14 })), p.use(...cut), p.at(0, H - 0.07, 0, () => p.turn([[R - 0.03, 0], [R + 0.05, 0.02], [R + 0.05, 0.08], [R - 0.03, 0.09]], 26, { cap: false }));
        p.use("soil", 0x8a7a60), p.at(0, 0.02, 0, () => p.turn([[R - 0.2, 0], [0, 0.001]], 16));
        // the great tower
        p.at(-0.12, 0, -0.32, () => { const T = 1.12, h = 2.7; p.sides(T, T, (l, k) => { p.use(...st), p.wall(l, h, { open: k === 0 ? [{ x: 0, y: 1.75, w: 0.4, h: 0.55, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...cut, { size: 0.08 }] }] : k === 1 ? [{ x: 0, y: 1.75, w: 0.4, h: 0.55, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...cut, { size: 0.08 }] }] : [] }); }), p.use(...cut), p.quoins(T, T, h), p.band(T, T, 1.45, 0.06, 0.04), p.band(T, T, h, 0.1, 0.1); p.at(0, h + 0.1, 0, () => { p.sides(T + 0.16, T + 0.16, (l) => { p.use(...st), p.crenels(l, { t: 0.13, low: 0.18, high: 0.22 }); }), p.use("cobble", 0x9d9482), p.box(0, 0, 0, T, 0.03, T, "t"), p.at(0, 0, -0.05, () => p.brazier()), p.at(0.36, 0, -0.36, () => p.flag(2.0, 1.1, { turn: 0.3 })); }); });
        p.at(0.72, 0, -0.35, () => { p.use("board", 0x7a664b), p.box(0, 0, 0, 0.62, 0.7, 1.0, "lrfb"), p.at(0, 0.7, 0, Mt, () => twDSlope(p, 1.0, 0.62, { rise: 0.42, eave: 0.08, verge: 0.06, cover: ["shingle", 0x83725e] })); });
        for (const s of be) p.at(0, 0, 0, s * 0.42, () => p.at(0, 1.12, R + 0.02, () => p.banner(0.34, 0.9, { tail: "swallow" })));
      });
      // the stair
      p.use(...cut); for (let i = 0; i < 7; i++) p.box(0, 0, 1.98 - i * 0.1, 0.8, 0.148 * (i + 1), 0.11, "lrft"); for (const s of be) p.use("rubble", 0x9a907c), p.beam([s * 0.46, 0.12, 2.0], [s * 0.46, 1.16, 1.28], 0.12, 0.26, false);
      p.at(1.35, 0.1, 1.45, () => p.bush(0.26)), p.at(-1.5, 0.1, 1.2, () => p.bush(0.22, 0x66793f)), p.height = 5.6;
    },
    // The Hall of the Sun: a high hall of oak on stone, its gable a great round window, a lantern with a golden sun on the ridge
    (p) => {
      const cut = ["ashlar", 0xc4b9a0], st = ["ashlar", 0xb3a890], lime = ["plaster", 0xdccfb0], W = 2.3, D = 3.1, h = 1.75;
      p.at(0, 0, 1.75, () => p.ground(2.6, 0.5, { stuff: "cobble" }));
      p.at(0, 0, -0.22, () => {
        p.sides(W, D, (l, k) => { p.use(...st), p.wall(l, h, { open: k % 2 ? twDPlaces(4, l).map((x) => ({ x, y: 0.55, w: 0.44, h: 0.92, arch: "four", as: "window", stone: true, mullion: 1, deep: 0.14, ring: [...cut, { size: 0.07 }] })) : k === 0 ? [{ x: 0, y: 0, w: 0.84, h: 1.4, arch: "four", as: "door", dye: 1, leaves: 2, deep: 0.2, ring: [...cut, { size: 0.12 }] }] : [] }); });
        p.use(...cut), p.foot(W, D, 0.28, 0.08, 0.95), p.band(W, D, h - 0.12, 0.08, 0.04);
        for (const s of be) for (const z of [-1.5, -0.78, 0, 0.78, 1.5]) p.at(s * W / 2, 0, z * 0.97, s * Mt, () => { p.use(...st), p.buttress(0.2, 0.24, h * 0.94); });
        p.at(0, h + 0.08, 0, Mt, () => { const r = twDSlope(p, D, W, { rise: 1.95, eave: 0.24, verge: 0.2, ridgeStuff: "glaze", ridgeHex: 0xe6e0d0, ridgeDye: 0.92, gable: lime }); });
        // the front: timbers, the round window, the rays of oak about it
        p.at(0, h + 0.08, D / 2 + 0.01, () => { p.use(...lime), p.gable(W, 1.95), p.gableFrame(W, 1.95, { size: 0.09, hex: twDOak }), p.at(0, 0.78, 0.05, () => { p.use("plaster", 0xdccfb0), p.turn; p.rose(0.42, {}); p.use("gilt", 0xb98f3c); for (let i = 0; i < 12; i++) p.at(0, 0, 0.02, () => p.lean(0, i * di / 12, () => p.box(0, 0.47, 0, 0.05, 0.16, 0.03, "lrft", 0.01, 0.02))); }); });
        p.at(0, h + 2.0, -0.1, () => { p.tkCupola(6, 0.27, 0.62, { fill: "window", cover: ["slate", twDSlate], rise: 0.85 }), p.use("gilt", 0xcfa046), p.at(0, 1.62, 0, () => { p.box(0, -0.2, 0, 0.04, 0.4, 0.04, "lrfb"), p.at(0, 0.3, 0, 0.4, () => p.lean(Mt, 0, () => { p.at(0, -0.02, 0, () => p.turn([[0.13, 0], [0.13, 0.04]], 12)); })); for (let i = 0; i < 8; i++) p.at(0, 0.3, 0, 0.4, () => p.lean(0, i * di / 8, () => p.box(0, 0.13, 0, 0.05, 0.13, 0.03, "lrfb", 0.005, 0.02))); }); });
        for (const s of be) p.at(s * 0.86, 1.62, D / 2 + 0.03, () => p.banner(0.36, 1.05, { tail: "swallow" }));
      });
      // the porch and its two men of stone
      p.use(...cut), p.box(0, 0, 1.52, 1.3, 0.09, 0.42, "lrft"); for (const s of be) p.at(s * 1.35, 0, 1.6, () => { p.use(...cut), p.box(0, 0, 0, 0.3, 0.34, 0.3, "lrfbt"), p.at(0, 0.34, 0, () => p.brazier()); });
      p.height = 5.6;
    },
  ]);

  // ----- France -----
  // A steep roof of slate with lead along its edges; hips all round, spikes of lead on the ends of the ridge
  function twDPavilion(p, w, d, rise, o = {}) { p.use("slate", o.hex || 0x6b6f73, { dye: 0.12 }); const r = p.roof(w, d, { rise, eave: 0.16, hip: 1, flare: 0.1, ridge: "lead", tall: 0.12, rafters: false, ...o }); if (o.spikes !== false) for (const s of w > d + 0.2 ? be : [0]) p.at(s * (w - d) / 2, rise, 0, () => { p.use("iron", 0x767c82), p.turn([[0.06, -0.06], [0.04, 0.08], [0.075, 0.14], [0.03, 0.2], [0.012, 0.42], [0, 0.55]], 7); }); return r; }
  // Walls of brick with chains of pale stone at the corners
  var twDCreme = ["ashlar", 0xd2c8b0], twDPale = ["ashlar", 0xc4baa2];
  // A dormer of stone with a pointed gable. w wide, its face at z 0, its sill at y 0
  function twDLucarne(p, w = 0.44, h = 0.56) { p.keep(() => { p.use(...twDCreme), p.wall(w + 0.16, h + 0.1, { open: [{ x: 0, y: 0.08, w: w - 0.1, h: h - 0.12, as: "window", stone: true, mullion: 1, deep: 0.06 }] }); for (const s of be) p.box(s * (w / 2 + 0.08), 0, -0.3, 0.001, h + 0.1, 0.6, s > 0 ? "r" : "l"); p.at(0, h + 0.1, 0.01, () => p.gable(w + 0.2, 0.42)), p.use("slate", 0x6b6f73, { dye: 0.12 }); for (const s of be) p.quad(...(s > 0 ? [[w / 2 + 0.13, h + 0.06, 0.02], [w / 2 + 0.13, h + 0.06, -0.75], [0, h + 0.54, -0.75], [0, h + 0.54, 0.02]] : [[-w / 2 - 0.13, h + 0.06, -0.75], [-w / 2 - 0.13, h + 0.06, 0.02], [0, h + 0.54, 0.02], [0, h + 0.54, -0.75]])); p.use(...twDCreme), p.at(0, h + 0.5, 0, () => p.turn([[0.05, 0], [0.03, 0.08], [0.05, 0.13], [0, 0.26]], 6)); }); }
  // A round stair tower under a cone
  function twDPepper(p, r, h, rise, o = {}) { p.use(...(o.wall || twDPale)), p.roundWall(r, h, { seg: 14, open: o.open || [] }), p.use(...twDCreme), p.at(0, h - 0.14, 0, () => p.turn([[r, 0], [r + 0.08, 0.1], [r + 0.08, 0.16]], 14)), p.at(0, h, 0, () => { p.use("slate", 0x6b6f73, { dye: 0.12 }), p.cone(r + 0.03, rise, { eave: 0.08, flare: 0.08, tall: 0.12 }), p.use("iron", 0x767c82), p.at(0, rise - 0.05, 0, () => p.turn([[0.045, 0], [0.02, 0.12], [0.045, 0.17], [0, 0.42]], 6)); }); }

  twDMarks("france", [
    // The Marshal's Paddock: stables in a horseshoe round a sanded ring, a pigeon tower at the crown of the bend
    (p) => {
      const R = 1.5, t = 0.36, h = 1.18, S = [2, 3, 4, 5, 6], k8 = Math.tan(Math.PI / 8);
      p.keep(() => { p.use("soil", 0xb7a47e, { vary: 0 }), p.turn([[1.3, 0], [0, 0.02]], 16); });
      p.tkSides(8, R + t, (l, k) => { if (!S.includes(k)) return; p.use(...(["rubble", 0xb3aa94])), p.wall(l, h, { open: k === 2 ? [twDGlassy(0, 0.6, 0.34, 0.32, { stone: true })] : [] }); });
      p.tkSides(8, R - t, (l, k) => { if (!S.includes(k)) return; p.at(0, 0, 0, Math.PI, () => { p.use(...twDPale), p.wall(l, h, { open: [{ x: 0, y: 0, w: 0.5, h: 1.0, arch: "flat", as: "dark", deep: 0.1, ring: [...twDCreme, { size: 0.07 }] }] }), p.use("board", 0xe0d8c8, { dye: 0.95 }), p.box(0, 0, 0.0, 0.5, 0.5, 0.05, "lrft"); (k === 3 || k === 6 || k === 4) && p.at(0, 0, -0.02, () => p.horse([0x6e4a30, 0x9a8a78, 0x4a3a30][k % 3])); }); });
      // ends of the shoe
      for (const s of be) p.at(s * R, 0, R * k8 + 0.0, () => { p.use(...twDPale), p.wall(2 * t, h), p.at(0, h, 0, () => p.gable(2 * t, 0.5)), p.at(0, 0.95, 0.02, () => p.shield(0.42)); });
      // the roof goes round with it
      p.keep(() => { p.use("slate", 0x6b6f73, { dye: 0.12 }); const e = 0.13, y0 = h - 0.05, y1 = h + 0.52; p.tkSides(8, 0, (l, k) => { if (!S.includes(k)) return; const q = (r) => r * k8, end = (s) => k === 2 && s < 0 || k === 6 && s > 0 ? 0.06 : 0, a = R + t + e, b = R - t - e; twDPlane(p, [-q(a), y0, a], [q(a), y0, a], [q(R), y1, R], [-q(R), y1, R]), twDPlane(p, [q(b), y0, b], [-q(b), y0, b], [-q(R), y1, R], [q(R), y1, R]); p.keep(() => { p.use("iron", 0x767c82), p.beam([-q(R), y1, R], [q(R), y1, R], 0.07), p.use("oak", 0x5a4a38), p.beam([-q(a), y0 - 0.02, a], [q(a), y0 - 0.02, a], 0.05), p.beam([-q(b), y0 - 0.02, b], [q(b), y0 - 0.02, b], 0.05); }); }); });
      p.at(0, 0, -1.42, () => { twDPepper(p, 0.5, 2.35, 1.25, { open: [{ a: 0, y: 0, w: 0.42, h: 1.0, arch: "round", as: "door", dye: 1, deep: 0.08 }] }), p.use("plaster", 0x1c1916, { ao: 0.6 }); for (let i = 0; i < 5; i++) for (const y of [1.55, 1.8]) p.at(0, y, 0, (i - 2) * 0.42, () => p.box(0, 0, 0.5, 0.07, 0.1, 0.02, "f")); p.at(0, 3.5, 0, () => p.flag(1.0, 0.7, { turn: 0.3 })); });
      // the ring: rails, a post for the long rein, a rack
      p.at(-0.75, 0, 1.5, 0.35, () => p.rail(1.1, 0.5)), p.at(0.85, 0, 1.48, -0.35, () => p.rail(0.9, 0.5)), p.use("oak", 0x5a4a38), p.box(0, 0, 0.1, 0.1, 1.1, 0.1, "lrfbt"), p.at(0.5, 0, 0.75, 0.6, () => p.trough(0.7)), p.at(-0.6, 0, 0.55, () => p.hay(0.26, 0.3)), p.height = 3.9;
    },
    // The Royal Hunt: a lodge of brick and stone under a roof as high as its walls, kennels before it, a stone stag at the gate
    (p) => {
      const brick = ["brick", 0xa8694f], lights = (n, l, y, H, W = 0.4) => twDPlaces(n, l).map((x) => ({ x, y, w: W, h: H, as: "window", stone: true, mullion: 1, transom: true, deep: 0.1, ring: [...twDCreme, { size: 0.07 }] }));
      p.at(0, 0, 1.2, () => p.ground(2.6, 1.3, { stuff: "soil", hex: 0xa8987a }));
      const body = (w, d, h, open) => { p.sides(w, d, (l, k) => { p.use(...brick), p.wall(l, h, { open: open(k, l) }); }), p.use(...twDCreme), p.quoins(w, d, h, { size: 0.2 }), p.foot(w, d, 0.26, 0.05, 0.9), p.band(w, d, h - 0.14, 0.1, 0.04); };
      p.at(0, 0, -0.7, () => { body(1.55, 1.6, 2.35, (k, l) => k === 0 ? [{ x: 0, y: 0, w: 0.74, h: 1.3, arch: "round", as: "door", dye: 1, leaves: 2, deep: 0.16, ring: [...twDCreme, { size: 0.13 }] }, ...lights(2, 1.2, 1.55, 0.62, 0.36)] : k === 1 ? lights(2, l, 1.55, 0.62) : []), p.at(0, 2.36, 0, () => twDPavilion(p, 1.55, 1.6, 2.0, { hip: 1 })), p.at(0, 2.5, 0.82, () => twDLucarne(p, 0.46, 0.6)); p.use(...twDCreme), p.band(1.55, 1.6, 1.42, 0.07, 0.04); for (const s of be) p.at(s * 0.62, 2.3, -0.35, () => p.chimney(0.3, 0.44, 2.1, { stuff: brick, pots: 0 }));
        // antlers over the door
        p.at(0, 1.62, 0.82, () => { p.use("plaster", 0xd8cdb2); for (const s of be) p.beam([0, 0, 0.02], [s * 0.2, 0.22, 0.12], 0.032), p.beam([s * 0.2, 0.22, 0.12], [s * 0.15, 0.46, 0.1], 0.026), p.beam([s * 0.13, 0.14, 0.08], [s * 0.04, 0.32, 0.14], 0.02); p.use("board", 0x4d3c2c), p.box(0, -0.14, 0, 0.18, 0.22, 0.05, "lrfbt"); }); });
      for (const s of be) p.at(s * 1.32, 0, -0.75, () => { body(1.1, 1.25, 1.35, (k, l) => k === 0 ? lights(2, l, 0.42, 0.62, 0.32) : k === (s > 0 ? 1 : 3) ? lights(2, l, 0.42, 0.62, 0.36) : []), p.at(0, 1.36, 0, () => twDPavilion(p, 1.1, 1.25, 1.0)); });
      // kennels: three small doors under one lean roof, a fence of pales
      p.at(-1.3, 0, 0.75, Mt, () => { p.use("rubble", 0xb3aa94), p.box(0, 0, -0.18, 1.35, 0.62, 0.4, "lrb"), p.at(0, 0, 0.02, () => p.wall(1.35, 0.62, { open: [-0.42, 0, 0.42].map((x) => ({ x, y: 0, w: 0.24, h: 0.42, arch: "round", as: "dark", deep: 0.08 })) })), p.use("slate", 0x6b6f73, { dye: 0.12 }), twDPlane(p, [-0.74, 0.58, 0.16], [0.74, 0.58, 0.16], [0.74, 0.92, -0.44], [-0.74, 0.92, -0.44]); });
      p.at(-0.62, 0, 1.45, () => { p.use("oak", 0x7d6a52); for (let i = 0; i < (p.far ? 5 : 9); i++) p.box(-0.42 + i * (p.far ? 0.21 : 0.105), 0, 0, 0.055, 0.5, 0.03, "lrfbt"); p.box(0, 0.34, 0.02, 0.95, 0.05, 0.03); });
      // the stag on its pillar
      p.at(1.25, 0, 1.05, -0.5, () => { p.use(...twDCreme), p.box(0, 0, 0, 0.62, 0.6, 0.4, "lrfb"), p.box(0, 0.6, 0, 0.72, 0.08, 0.5, "lrfbtu"), p.at(0, 0.68, 0, Mt, () => twDBeast(p, 0xb9b09a, 0.62, { stag: true, stuff: "ashlar" })); });
      p.height = 5.2;
    },
    // The Field of Lilies: a tall chapel of glass between buttresses, a needle spire, a garden of white flowers in four beds
    (p) => {
      const W = 1.3, D = 2.5, h = 2.5;
      p.at(-0.75, 0, -0.35, () => {
        const tall = (n, l) => twDPlaces(n, l).map((x) => ({ x, y: 0.62, w: 0.42, h: 1.72, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...twDCreme, { size: 0.05 }] }));
        for (const s of be) p.at(s * W / 2, 0, 0, s * Mt, () => { p.use(...twDPale), p.wall(D, h, { open: tall(4, D) }); });
        // the round end of five sides
        p.at(0, 0, -D / 2, () => { const r = W / 2; for (const [i, a] of [[0, Math.PI - 0.0], [1, Math.PI - 1.05], [2, Math.PI + 1.05]]) p.at(0, 0, 0, a, () => p.at(0, 0, r * 0.88, () => { p.use(...twDPale), p.wall(r * 1.04, h, { open: [{ x: 0, y: 0.62, w: 0.36, h: 1.72, arch: "point", as: "window", stone: true, deep: 0.1 }] }); })); });
        p.at(0, 0, D / 2, () => { p.use(...twDPale), p.wall(W, h, { open: [{ x: 0, y: 0, w: 0.66, h: 1.3, arch: "point", as: "door", dye: 1, leaves: 2, deep: 0.24, ring: [...twDCreme, { size: 0.12 }] }] }), p.at(0, 1.92, 0.05, () => p.rose(0.38, {})), p.use(...twDCreme), p.at(0, h, 0, () => { p.gable(W, 1.5), p.at(0, 0.5, 0.02, () => p.tkFrame(0.3, 0.5, { arch: "point", t: 0.05, out: 0.02 })); }); for (const s of be) p.at(s * 0.58, 0, 0.02, () => { p.use(...twDPale), p.box(0, 0, 0, 0.24, h + 0.2, 0.24, "lrfb"), p.use(...twDCreme), p.at(0, h + 0.2, 0, () => { p.box(0, 0, 0, 0.3, 0.07, 0.3, "lrfbtu"), p.at(0, 0.07, 0, () => p.turn([[0.13, 0], [0.12, 0.2], [0, 0.85]], 4)); }); }); });
        for (const s of be) for (const z of [-1.25, -0.625, 0, 0.625]) p.at(s * W / 2, 0, z, s * Mt, () => { p.use(...twDPale), p.buttress(0.16, 0.28, 2.3), p.use(...twDCreme), p.at(0, 2.3, 0.12, () => { p.box(0, -0.2, 0, 0.15, 0.4, 0.15, "lrfb"), p.at(0, 0.2, 0, () => p.turn([[0.09, 0], [0, 0.5]], 4)); }); });
        p.use(...twDCreme), p.band(W, D, h - 0.14, 0.09, 0.03), p.at(0, h, 0, Mt, () => { p.use("slate", 0x6b6f73, { dye: 0.12 }), p.roof(D, W, { rise: 1.45, eave: 0.12, verge: 0.0, ridge: "lead", tall: 0.12, rafters: false, hip: [1, 0], ends: "none" }); });
        p.at(0, h + 1.35, -0.2, () => { p.use("iron", 0x767c82), p.tkBody(8, 0.17, 0.4, () => []), p.at(0, 0.4, 0, () => { p.turn([[0.24, 0], [0.16, 0.12], [0.1, 0.7], [0.03, 1.7], [0, 1.8]], 8); p.use("gilt", 0xcfa046), p.at(0, 1.78, 0, () => { p.turn([[0, 0], [0.05, 0.05], [0, 0.1]], 7), p.box(0, 0.08, 0, 0.025, 0.3, 0.025, "lrfb"), p.box(0, 0.24, 0, 0.16, 0.025, 0.025); }); }); });
      });
      // the garden
      p.at(0.95, 0, -0.1, () => {
        p.keep(() => { p.use("soil", 0xc0b08c, { vary: 0 }), p.box(0, 0, 0, 1.75, 0.02, 3.2, "t"); });
        for (const x of be) for (const z of be) p.at(x * 0.42, 0, z * 0.8 - 0.05, () => { p.use("turf", 0x55683a), p.box(0, 0, 0, 0.62, 0.17, 1.15, "lrfbt"), p.use("turf", 0x7d8a52), p.box(0, 0.12, 0, 0.5, 0.06, 1.03, "t"); const n = p.far ? 6 : 26; for (let i = 0; i < n; i++) { const a = (p.rnd() - 0.5) * 0.44, b = (p.rnd() - 0.5) * 0.95, y = 0.16; if (p.far) { p.use("cloth", 0xdcd8cc, { vary: 0 }), p.box(a, y, b, 0.13, 0.1, 0.15, "lrft", 0.05, 0.05); continue; } p.use("turf", 0x5f7a3e), p.beam([a, y, b], [a, y + 0.16, b], 0.014), p.use("cloth", i % 7 ? 0xe6e2d6 : 0xd8b04a, { vary: 0 }), p.at(a, y + 0.14, b, () => p.turn([[0.008, 0], [0.02, 0.03], [0.045, 0.07]], 5, { cap: false })); } });
        p.at(0, 0, -0.05, () => { p.use(...twDCreme), p.tkBody(8, 0.26, 0.2, () => []), p.use("glaze", 0x3f5450), p.at(0, 0.205, 0, () => p.turn([[0.24, 0], [0, 0.0005]], 8)), p.use(...twDCreme), p.turn([[0.07, 0.1], [0.05, 0.4], [0.16, 0.5], [0.16, 0.54], [0.03, 0.54], [0.04, 0.7], [0, 0.76]], 9); });
        p.at(0.92, 0, 0.0, Mt, () => { p.use(...twDPale), p.box(0, 0, 0, 3.3, 0.5, 0.13, "lrfb"), p.use(...twDCreme), p.box(0, 0.5, 0, 3.36, 0.06, 0.2, "lrfbtu"); }), p.at(0, 0, -1.62, () => { p.use(...twDPale), p.box(0, 0, 0, 1.75, 0.5, 0.13, "lrfb"), p.use(...twDCreme), p.box(0, 0.5, 0, 1.8, 0.06, 0.2, "lrfbtu"); });
        for (const s of be) p.at(s * 0.55 + 0.1, 0, 1.6, () => { const l = 0.62; p.use(...twDPale), p.box(0, 0, 0, l, 0.5, 0.13, "lrfb"), p.use(...twDCreme), p.box(0, 0.5, 0, l + 0.06, 0.06, 0.2, "lrfbtu"), p.at(-s * 0.31, 0, 0, () => { p.box(0, 0, 0, 0.2, 0.72, 0.2, "lrfbt"), p.at(0, 0.72, 0, () => p.turn([[0.09, 0], [0.05, 0.05], [0.09, 0.14], [0, 0.24]], 8)); }); });
      });
      p.at(-0.05, 0, 1.35, () => p.flag(2.7, 0.9, { turn: 0.3 })), be.forEach((s) => p.at(-0.75 + s * 0.58, 2.05, 1.05, () => p.banner(0.2, 0.95, { tail: "swallow" }))), p.height = 5.8;
    },
    // The Siege College: a stone hall over three wide workshops, a stair tower, a trebuchet set up before it
    (p) => {
      const h1 = 1.45, h2 = 1.2, W = 3.4, D = 1.6;
      p.at(0, 0, 0.95, () => p.ground(3.6, 1.8, { stuff: "cobble", hex: 0xa39b8a }));
      p.at(0, 0, -0.98, () => {
        p.sides(W, D, (l, k) => { p.use(...twDPale), p.wall(l, h1, { open: k === 0 ? [-1.08, 0, 1.08].map((x) => ({ x, y: 0, w: 0.82, h: 1.24, arch: "four", as: "none", deep: 0.22, ring: [...twDCreme, { size: 0.12 }] })) : k === 1 ? [twDGlassy(0, 0.5, 0.44, 0.6, { stone: true, mullion: 1 })] : [] }), p.at(0, h1, 0, () => { p.use(...twDPale), p.wall(l, h2, { open: k === 0 ? twDPlaces(5, l).map((x) => ({ x, y: 0.3, w: 0.36, h: 0.72, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...twDCreme, { size: 0.05 }] })) : k === 1 ? twDPlaces(2, l).map((x) => ({ x, y: 0.3, w: 0.36, h: 0.72, arch: "point", as: "window", stone: true, mullion: 1, deep: 0.12 })) : [] }); }); });
        p.at(0, 0, D / 2 - 0.2, () => twDCave(p, W - 0.3, 1.3, 0.8, { ao: 0.5 })), p.use(...twDCreme), p.band(W, D, h1, 0.08, 0.05), p.band(W, D, h1 + h2 - 0.14, 0.1, 0.04), p.quoins(W, D, h1 + h2); for (const x of [-1.66, -0.54, 0.54, 1.66]) p.at(x, 0, D / 2, () => { p.use(...twDPale), p.buttress(0.2, 0.22, 2.1); });
        p.at(0, h1 + h2 + 0.01, 0, () => { p.use("slate", 0x6b6f73, { dye: 0.12 }); p.roof(W, D, { rise: 1.55, eave: 0.12, hip: 1, ridge: "lead", tall: 0.12, rafters: false, flare: 0.06 }); for (const x of [-0.75, 0.75]) p.at(x, 0.05, D / 2 + 0.02, () => twDLucarne(p, 0.44, 0.5)); });
        // things inside the arches: a wheel, beams, a hammer frame
        p.at(-1.08, 0, 0.35, 0.5, () => p.at(0, 0.36, 0, () => p.wheel(0.36))), p.at(0, 0, 0.35, () => p.logs(0.7, 2, 0.1)), p.at(1.08, 0, 0.4, () => p.anvil());
      });
      p.at(1.62, 0, -0.1, () => twDPepper(p, 0.42, 3.3, 1.35, { open: [{ a: 0.2, y: 0, w: 0.4, h: 1.05, arch: "point", as: "door", dye: 1, deep: 0.08 }, { a: 0.6, y: 1.4, w: 0.08, h: 0.36, as: "slit" }, { a: 0.6, y: 2.4, w: 0.08, h: 0.36, as: "slit" }] }));
      // the engine
      p.at(-0.5, 0, 1.08, -Mt - 0.15, () => { p.use("oak", 0x6f5b43); for (const s of be) { p.box(s * 0.36, 0, 0, 0.11, 0.12, 1.45), p.beam([s * 0.36, 0.1, -0.55], [s * 0.3, 1.25, 0], 0.09), p.beam([s * 0.36, 0.1, 0.55], [s * 0.3, 1.25, 0], 0.09), p.beam([s * 0.36, 0.55, -0.32], [s * 0.36, 0.55, 0.32], 0.06); } for (const z of [-0.62, 0, 0.62]) p.box(0, 0.01, z, 0.86, 0.1, 0.1); p.use("iron", twIron), p.box(0, 1.22, 0, 0.78, 0.07, 0.07), p.use("board", 0x86704f), p.beam([0, 1.0, 0.42], [0, 2.35, -1.05], 0.1), p.use("board", 0x6b553c), p.box(0, 0.48, 0.52, 0.42, 0.42, 0.4), p.use("iron", twIron); for (const y of [0.52, 0.82]) p.box(0, y, 0.52, 0.45, 0.04, 0.43, "lrfb"); p.rope([0, 2.35, -1.05], [0, 0.2, -0.45], 0.02); });
      p.at(1.05, 0, 1.55, () => twDBalls(p, 3, 0.1, 0xa9a08c)), p.at(1.62, 0, 1.0, 0.3, () => p.table(0.8, 0.45)), p.at(-1.75, 0, 1.75, () => p.flag(2.6, 0.9, { turn: 0.4 })), be.forEach((s) => p.at(s * 0.54, 2.45, -0.02, () => p.banner(0.3, 1.0, { tail: "swallow" }))), p.height = 5;
    },
    // The Royal Stud: a gate pavilion with a high roof between two long wings of half timber, mares' meadow behind white rails
    (p) => {
      p.keep(() => { p.use("turf", 0x84935a, { vary: 0 }), p.box(0, 0, 0.85, 3.7, 0.02, 2.0, "t"); });
      const wing = (s) => p.at(s * 1.18, 0, -1.12, () => { p.block(1.5, 1.2, [{ h: 1.3, stuff: ["brick", 0xa8694f], frame: { bays: 5, brace: "down", hex: 0x5c4a38 }, plinth: ["ashlar", 0xb3aa94], open: (k) => k === 0 ? [{ x: s * -0.36, y: 0, w: 0.5, h: 1.08, as: "dark", deep: 0.08 }, { x: s * 0.36, y: 0, w: 0.5, h: 1.08, as: "dark", deep: 0.08 }] : k === (s > 0 ? 1 : 3) ? [twDGlassy(0, 0.55, 0.36, 0.42, { mullion: 1 })] : [] }], { cover: ["tile", 0x9c5e42], rise: 1.05, eave: 0.26, verge: 0.12, hip: s > 0 ? [0, 0.5] : [0.5, 0] }); for (const x of be) p.at(x * 0.36, 0, 0.6, () => { p.use("board", 0xe2dacb, { dye: 0.95 }), p.box(0, 0, 0.02, 0.5, 0.5, 0.04, "lrft"), (x === s || s > 0) && p.horse(x > 0 ? 0x7a5638 : 0xb0a390); }); p.at(s * 0.1, 1.95, 0.42, () => 0); });
      for (const s of be) wing(s);
      p.at(0, 0, -1.05, () => { const w = 1.15, d = 1.5, h = 2.2; p.sides(w, d, (l, k) => { p.use(...twDPale), p.wall(l, h, { open: k === 0 ? [{ x: 0, y: 0, w: 0.74, h: 1.35, arch: "round", as: "none", deep: 0.24, ring: [...twDCreme, { size: 0.12 }] }, { x: 0, y: 1.62, w: 0.36, h: 0.42, as: "window", stone: true, mullion: 1, deep: 0.08 }] : [] }); }), p.at(0, 0, d / 2 - 0.2, () => twDCave(p, 0.74, 1.35, 1.1, { ao: 0.4 })), p.use(...twDCreme), p.quoins(w, d, h, { size: 0.2 }), p.band(w, d, 1.5, 0.07, 0.04), p.band(w, d, h - 0.14, 0.1, 0.04), p.at(0, h + 0.01, 0, () => { twDPavilion(p, w, d, 1.65, { spikes: false }), p.at(0, 1.5, 0, () => p.tkCupola(6, 0.18, 0.42, { fill: "open", bell: true, cover: ["slate", 0x6b6f73], rise: 0.45 })); }), be.forEach((s) => p.at(s * 0.44, 2.15, d / 2 + 0.03, () => p.banner(0.24, 0.8, { tail: "swallow" }))); });
      // rails of the meadow, two mares, a foal, hay
      const rail = (l) => { p.use("board", 0xcfc6b4); const n = Math.max(1, Math.round(l / 0.6)); for (let i = 0; i <= n; i++) p.box(-l / 2 + i * l / n, 0, 0, 0.06, 0.52, 0.06, "lrfbt"); for (const y of [0.2, 0.4]) p.box(0, y, 0, l, 0.05, 0.03); };
      p.at(-1.15, 0, 1.85, () => rail(1.4)), p.at(1.15, 0, 1.85, () => rail(1.4)), be.forEach((s) => p.at(s * 1.86, 0, 0.9, Mt, () => rail(1.9)));
      p.at(-1.0, 0, 0.75, 0.5, () => twDBeast(p, 0x7a5638, 0.92)), p.at(0.95, 0, 1.05, -2.2, () => twDBeast(p, 0x9b8c78, 0.92)), p.at(0.5, 0, 0.55, -2.6, () => twDBeast(p, 0x8a6444, 0.58)), p.at(1.45, 0, 0.25, () => p.hay(0.24, 0.3)), p.at(-1.55, 0, 0.1, () => p.trough(0.5)), p.height = 4.8;
    },
    // The Grand Tourney: the lists, a long barrier in the sand, the king's stand under three tents of cloth, pavilions for the champions
    (p) => {
      p.keep(() => { p.use("soil", 0xc3b08a, { vary: 0 }), p.box(0, 0, 0.62, 3.75, 0.02, 2.35, "t"); });
      // the stand: steps of benches, posts, three pointed canopies
      p.at(0, 0, -1.25, () => { p.use("board", 0x86745a); for (let i = 0; i < 4; i++) p.box(0, 0, 0.48 - i * 0.3, 2.9, 0.42 + i * 0.24, 0.3, "lrft"); p.use("board", 0x7a664b), p.box(0, 0, -0.62, 2.9, 1.55, 0.08, "lrfb"); p.use("oak", 0x5c4a38); for (const x of [-1.43, -0.48, 0.48, 1.43]) for (const z of [0.6, -0.56]) p.box(x, 0, z, 0.09, 2.15, 0.09, "lrfb"); p.box(0, 2.1, 0.6, 3.0, 0.09, 0.09), p.box(0, 2.1, -0.56, 3.0, 0.09, 0.09);
        p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 1 }), p.box(0, 0.03, 0.645, 2.9, 0.4, 0.02, "f"); });
        [-0.96, 0, 0.96].forEach((x, i) => p.at(x, 2.15, 0.02, () => { const r = 0.48, H = i === 1 ? 1.3 : 0.95; p.keep(() => { p.use("cloth", 0xe2dccd, { dye: i === 1 ? 1 : 0.0 }); for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * Mt, () => { const z = k % 2 ? r : 0.62, w = k % 2 ? 0.62 : r; p.grid(p.far ? 2 : 4, p.far ? 3 : 7, (u, v, g) => { const f = (1 - v) ** 1.7; g.x = (u - 0.5) * 2 * w * f, g.y = v * H, g.z = z * f; }), p.quad([-w, -0.2, z], [w, -0.2, z], [w, 0, z], [-w, 0, z]); }); p.use("gilt", 0xcfa046), p.at(0, H - 0.02, 0, () => p.turn([[0.03, 0], [0.055, 0.06], [0, 0.13]], 7)); }), i === 1 && p.at(0, H, 0, () => p.flag(0.8, 0.7, { kind: "pennon", turn: 0.4 })); }));
        p.use("oak", 0x4d3c2c); p.at(0, 0.9, -0.25, () => { p.box(0, 0, 0, 0.42, 0.3, 0.34, "lrft"), p.box(0, 0.3, -0.14, 0.42, 0.55, 0.06, "lrfbt"); }); });
      // the barrier
      p.at(0, 0, 0.75, () => { p.use("cloth", 0xe2dccd, { dye: 1 }), p.box(-0.72, 0.1, 0, 1.4, 0.48, 0.045, "lrfb"), p.use("cloth", 0xe2dccd, { dye: 0 }), p.box(0.72, 0.1, 0, 1.4, 0.48, 0.045, "lrfb"), p.use("oak", 0x6b563e), p.box(0, 0.58, 0, 2.95, 0.06, 0.09, "lrfbtu"); for (const x of [-1.45, -0.72, 0, 0.72, 1.45]) p.box(x, 0, 0, 0.08, 0.64, 0.1, "lrfbt"); });
      // tents and shields
      for (const s of be) p.at(s * 1.48, 0, 1.5, () => twTent(p, 0.42, 1.5, { dye: s > 0 ? 1 : 0.0, door: true }));
      p.at(-0.55, 0, 1.75, () => { p.use("oak", 0x6b563e), p.box(0, 0.5, 0, 1.0, 0.05, 0.05), p.box(-0.48, 0, 0, 0.05, 0.72, 0.05), p.box(0.48, 0, 0, 0.05, 0.72, 0.05); for (const x of [-0.28, 0, 0.28]) p.at(x, 0.4, 0.04, () => p.shield(0.3)); });
      p.at(0.55, 0, 1.65, 0.2, () => { p.use("oak", 0x6b563e), p.box(0, 0.62, 0, 0.7, 0.05, 0.05); for (const s of be) p.box(s * 0.33, 0, 0, 0.05, 0.7, 0.05); p.use("board", 0xd2c6b0, { dye: 0.6 }); for (let i = 0; i < 4; i++) p.beam([-0.24 + i * 0.16, 0, 0.16], [-0.22 + i * 0.15, 1.75, -0.08], 0.035); });
      for (const [x, z] of [[-1.85, -0.35], [1.85, -0.35]]) p.at(x, 0, z, () => p.flag(2.6, 0.8, { turn: 0.4 })); p.height = 4.3;
    },
  ]);
  // A horse, an ox, a camel or a stag that stands in a yard, its head along +z; k its size, o.horns, o.camel, o.stag, o.pack, o.stuff: ["cloth"] or stone for a statue
  function twDBeast(p, hex, k = 1, o = {}) {
    p.keep(() => p.scale(k, k, k, () => {
      const m = o.camel ? 1.22 : 1, stuff = o.stuff || "cloth", F = o.camel ? 0.75 : 1, skin = (c) => p.use(stuff, c, { vary: 0 });
      skin(hex), p.loft([[0.80 * m, -0.66, 0.08, 0.10], [0.84 * m, -0.56, 0.17, 0.20], [0.83 * m, -0.38, 0.215, 0.235], [0.80 * m, -0.05, 0.215, 0.235], [0.82 * m, 0.26, 0.20, 0.24], ...(o.camel ? [[0.80 * m, 0.42, 0.13, 0.19], [0.80 * m, 0.60, 0.085, 0.13], [0.94 * m, 0.80, 0.07, 0.13], [1.14 * m, 0.90, 0.065, 0.13], [1.25 * m, 0.98, 0.075, 0.085], [1.21 * m, 1.12, 0.055, 0.065], [1.16 * m, 1.2, 0.045, 0.05]] : [[0.88, 0.42, 0.155, 0.25], [1.0, 0.56, 0.118, 0.25], [1.13, 0.70, 0.095, 0.21], [1.23, 0.82, 0.088, 0.145], [1.18, 0.95, 0.07, 0.10], [1.08, 1.06, 0.055, 0.07], [1.03, 1.11, 0.05, 0.055]])], p.far ? 6 : 10);
      if (o.camel) p.at(0, 1.12, -0.14, () => p.turn([[0.2, 0], [0.16, 0.16], [0.06, 0.3], [0, 0.32]], 8, { soft: true }));
      for (const x of be) for (const z of [-0.52, 0.32]) p.beam([x * 0.12, 0.82 * m, z], [x * 0.115, 0.40, z + (z < 0 ? -0.05 : 0.02)], 0.135), p.beam([x * 0.115, 0.42, z + (z < 0 ? -0.05 : 0.02)], [x * 0.115, 0.04, z], 0.075), p.box(x * 0.115, 0, z + 0.015, 0.085, 0.07, 0.1, "lrfb");
      const dark = o.stuff || o.camel || o.horns ? hex : twMix(hex, 0x1c1410, 0.75); skin(dark), p.beam([0, 0.98 * m, -0.64], [0, 0.42 * m, -0.78], o.stag ? 0.05 : 0.08);
      if (!o.horns && !o.camel && !o.stag) for (let i = 0; i < (p.far ? 1 : 4); i++) { const t = i / 4, u = p.far ? 1 : t + 0.28; p.beam([0, 1.02 + 0.36 * t, 0.36 + 0.36 * t], [0, 1.02 + 0.36 * u, 0.36 + 0.36 * u], 0.035, 0.12); }
      skin(hex); for (const s of be) p.beam([s * 0.045, o.camel ? 1.58 : 1.32, o.camel ? 0.93 : 0.80], [s * 0.065, o.camel ? 1.68 : 1.45, o.camel ? 0.9 : 0.78], 0.045);
      if (o.horns) { p.use("plaster", 0xd8ceb6); for (const s of be) p.beam([s * 0.06, 1.38, 0.8], [s * 0.26, 1.46, 0.84], 0.045), p.beam([s * 0.26, 1.46, 0.84], [s * 0.3, 1.62, 0.88], 0.03); }
      if (o.stag) for (const s of be) { p.beam([s * 0.04, 1.36, 0.78], [s * 0.2, 1.62, 0.66], 0.04), p.beam([s * 0.2, 1.62, 0.66], [s * 0.3, 1.9, 0.72], 0.034), p.beam([s * 0.12, 1.49, 0.72], [s * 0.14, 1.66, 0.9], 0.028), p.beam([s * 0.22, 1.68, 0.67], [s * 0.18, 1.9, 0.84], 0.028); }
      if (o.pack) p.use("cloth", 0xe0d6c0, { dye: 0.9 }), p.box(0, 0.86 * m, -0.12, 0.52, 0.2 * m, 0.62, "lrfbt", 0.3, 0.5), p.use("cloth", 0xb79c70), p.box(0.27, 0.62 * m, -0.12, 0.16, 0.34, 0.42), p.box(-0.27, 0.62 * m, -0.12, 0.16, 0.34, 0.42);
    }));
  }
