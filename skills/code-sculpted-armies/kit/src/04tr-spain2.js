  // Spain, the trades and the yards: field, mill, camp, mine, smith, market, barracks, range, stable, workshop
  // A shed of piers with a low roof, open to the front: w along x, d deep, h to the eaves. back, left, right: walls. Returns nothing; its middle is the pen's place
  function twDShed(p, w, d, h, a, o = {}) {
    const n = o.bays || 2, wall = twDWall(a), tile = o.hex || twDTiles[a % 4];
    p.at(0, 0, -d / 2, Math.PI, () => { twDFace(p, w, h, { bands: wall.bands, open: twDRear(w, h, a) }), twDRearWork(p, w, h, { a, bands: wall.bands }); }), p.at(0, 0, -d / 2 + 0.03, () => { p.use(...(a > 2 ? ["plaster", 0xcfc5ad] : ["mud", 0xa98b68])), p.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, h, 0], [-w / 2, h, 0]); });
    for (const s of be) if (o[s > 0 ? "right" : "left"] !== false) p.at(s * w / 2, 0, 0, s * Mt, () => twDFace(p, d, h, { bands: wall.bands, open: o.side ? o.side(s) : s < 0 ? twDRear(d, h, a) : [] })), p.at(s * (w / 2 - 0.05), 0, 0, -s * Mt, () => { p.use(...(a > 2 ? ["plaster", 0xcfc5ad] : ["mud", 0xa98b68])), p.quad([-d / 2, 0, 0], [d / 2, 0, 0], [d / 2, h, 0], [-d / 2, h, 0]); });
    if (a === 1) { p.use("oak", 0x6d5a45); for (let i = 0; i <= n; i++) p.box(-w / 2 + 0.07 + (w - 0.14) * i / n, 0, d / 2 - 0.06, 0.13, h - 0.06, 0.13, "lrfb"); p.box(0, h - 0.13, d / 2 - 0.06, w + 0.1, 0.13, 0.14, "lrfbu"); }
    else if (o.arches && a > 2) p.at(0, 0, d / 2 - 0.1, () => twDArches(p, w, h, n, { wall: a === 4 ? ["ashlar", twDGold] : ["plaster", twDLime], ends: "pier", r: 0.09, arch: o.arch || "round", ring: twDRing(0.1), post: ["ashlar", 0xc4b28a], ...o.arches }));
    else { for (let i = 0; i <= n; i++) p.at(-w / 2 + 0.12 + (w - 0.24) * i / n, 0, d / 2 - 0.12, () => { p.use(...(a === 2 ? ["rubble", twDSand] : ["brick", twDBrick])), p.box(0, 0, 0, 0.24, h - 0.2, 0.24, "lrfb"), p.use(...twDCut), p.box(0, h - 0.24, 0, 0.3, 0.07, 0.3, "lrfbtu"); }); p.use("oak", 0x5f4c38), p.box(0, h - 0.17, d / 2 - 0.12, w + 0.06, 0.17, 0.16, "lrfbu"); }
    p.at(0, h, 0, () => a === 1 ? (be.forEach((s) => p.at(s * w / 2, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(d, d * 0.4); })), twDStraw(p, w, d, { rise: d * 0.4 })) : twDTile(p, w, d, { hex: tile, wall: a === 2 ? ["mud", 0xba9871] : ["plaster", twDLime], ...o.roof }));
  }
  function twDFarm(p, o) {
    // Wheat between low walls of field stone, an olive tree and a water wheel's basin at the corner: dry land, watered by hand
    const a = o.age, W = 3.72, rows = 7;
    p.use("soil", 0x8a6c4c, { vary: 0 }), p.box(0, 0, 0, W, 0.03, W, "lrfbt", W - 0.1, W - 0.1);
    const zz = (i) => -W / 2 + 0.44 + i * (W - 0.86) / (rows - 1);
    for (let i = 0; i < rows; i++) {
      const z = zz(i), short = i < 2, len = short ? 1.9 : 3.2, cx = short ? 0.62 : 0;
      p.use("soil", 0x957552), p.box(cx, 0, z, len, 0.075, 0.42, "ftb", len - 0.1, 0.2);
      const n = Math.round(len / (p.far ? 0.2 : 0.08)), W1 = p.far ? 0.14 : 0.062; p.use("thatch", 0xa3823f, { vary: 0 }), p.box(cx, 0.05, z, len, 0.20, 0.13, "lrfb");
      for (let k = 0; k < n; k++) for (const s of p.far ? [0] : [-1, 1]) { const x = cx - len / 2 + (k + 0.5) / n * len, h = 0.33 + 0.1 * p.rnd(), q = z + s * 0.065 + 0.03 * (p.rnd() - 0.5), c = p.pick([0xe9c46e, 0xdcb45c, 0xf0d083]), lean = (p.rnd() - 0.4) * 0.09, t = p.rnd() * 3; p.at(x, 0.05, q, t, () => { for (let b = 0; b < (p.far ? 3 : 2); b++) p.at(0, 0, 0, b * (p.far ? 1.05 : 1.57), () => { p.use("thatch", c, { vary: 0 }), p.grid(1, p.far ? 1 : 2, (u, v, g) => { const w = W1 * (v < 0.4 ? 0.55 : v < 0.9 && !p.far ? 0.9 : p.far ? 1.35 : 1.25); g.x = (u - 0.5) * 2 * w + lean * v * v, g.y = h * v, g.z = lean * v * 0.6, g.u = (u - 0.5) * w * 2.2, g.v = v * 0.4, g.t = 0.6 + 0.8 * v, p.state.wave = v * 0.10; }); }); }); }
      p.state.wave = 0;
    }
    // dry stone walls, open to the front
    const E = W / 2 - 0.07, dry = (l) => { p.use("drystone", a > 2 ? 0xb3a27d : 0xa39374), p.box(0, 0, 0, l, 0.3, 0.17, "lrfbt", l, 0.13); };
    p.at(0, 0, -E, () => dry(W - 0.1)), p.at(-E, 0, 0, Mt, () => dry(W - 0.1)), p.at(E, 0, -0.65, Mt, () => dry(W * 0.6)), p.at(-0.95, 0, E, () => dry(1.7));
    p.at(-1.12, 0, -1.12, () => p.ground(1.3, 1.2, { stuff: "soil", hex: 0x927b5c, y: 0.034 })), p.at(-1.42, 0, -1.38, () => twDOlive(p, 1.35));
    // the basin, and the beam with its bucket (a shadoof), later a well with a wheel
    p.at(-0.72, 0, -1.2, () => { if (a < 3) { p.keep(() => { p.use("oak", 0x6d5a45), p.box(0, 0, 0, 0.09, 0.95, 0.09, "lrfb"), p.beam([-0.45, 0.72, 0.1], [0.5, 1.22, 0.1], 0.05), p.use("rubble", 0x948a78), p.box(-0.45, 0.6, 0.1, 0.16, 0.16, 0.14, "lrfbtu"), p.beam([0.5, 1.22, 0.1], [0.5, 0.4, 0.1], 0.014, 0.014, false); }), p.at(0.5, 0, 0.1, () => p.scale(0.7, 0.5, 0.7, () => p.well())); } else p.at(0.1, 0, 0, () => { p.use("rubble", 0xb3a27d), p.tkBody(8, 0.36, 0.34, () => []), p.use("glaze", 0x3f5450), p.at(0, 0.342, 0, () => p.turn([[0.32, 0], [0, 0.001]], 8)), p.keep(() => { p.use("oak", 0x6d5a45); p.at(0, 0.5, 0, () => p.wheel(0.34)); for (const s of be) p.box(s * 0.3, 0.2, 0, 0.08, 0.42, 0.1, "lrfbt"); }); }); });
    p.at(1.1, 0, 1.3, -0.9, () => a > 1 ? p.cart({ load: "sacks" }) : p.basket(0.2, 0xb98a4a));
    for (const [x, z] of [[1.42, 0.62], [1.2, 0.72]]) p.at(x, 0.05, z, () => p.keep(() => { p.use("thatch", 0xc9a85c), p.turn([[0.11, 0], [0.07, 0.22], [0.13, 0.4], [0.05, 0.46]], 8); }));
    p.at(-1.0, 0, 1.45, 0.2, () => p.keep(() => { p.use("oak", 0x7a6248), p.box(0, 0, 0, 0.045, 0.85, 0.045, "lrfb"), p.use("cloth", 0xcfc6b2, { dye: 0.9 }), p.at(0, 0.32, 0, () => p.turn([[0.13, 0], [0.09, 0.27], [0.03, 0.3]], 7, { cap: false })), p.beam([-0.24, 0.58, 0.01], [0.24, 0.58, 0.01], 0.09, 0.08), p.use("thatch", 0xc0a463), p.at(0, 0.66, 0, () => p.turn([[0.05, 0], [0.075, 0.07], [0.17, 0.08], [0.05, 0.14], [0, 0.17]], 8)); }));
    p.height = 1.0;
  }
  function twDMillSails(q, R, cloth) {
    q.use("oak", 0x5b4936), q.lean(Mt, 0, () => q.turn([[0.12, -0.16], [0.13, 0.05], [0.05, 0.12], [0, 0.13]], 9));
    for (let i = 0; i < 4; i++) q.lean(0, i * Mt + 0.35, () => {
      q.use("oak", 0x6a553e), q.beam([0, 0.02, 0], [0, R, 0], 0.07, 0.055); const w = 0.25, y0 = R * 0.24;
      // the ladder of La Mancha: rungs to both sides of the arm
      if (!q.far) for (let j = 0; j < 9; j++) q.beam([-w, y0 + (R - y0 - 0.03) * j / 8, 0.02], [w, y0 + (R - y0 - 0.03) * j / 8, 0.02], 0.02, 0.02); for (const s of be) q.beam([s * w, y0, 0.02], [s * w, R - 0.02, 0.02], 0.025);
      q.use("cloth", 0xdfd6c0, { dye: i % 2 ? 0 : 0.95, vary: 0 }), q.grid(q.far ? 1 : 2, 3, (u, v, g) => { g.x = (u - 0.5) * 2 * w, g.y = y0 + 0.02 + v * (R - y0 - 0.06) * cloth, g.z = 0.045 + 0.03 * Math.sin(v * Math.PI), g.u = u * w * 2, g.v = v * R; });
    });
  }
  function twDMill(p, o) {
    // A white drum under a dark cap, ladder sails and a long tail pole: the giants of La Mancha. Before them a round mill of field stone
    const a = o.age, H = [2.05, 2.4, 2.85, 3.0][a - 1], r = a < 3 ? 0.98 : 0.94, lime = a === 1 ? ["rubble", 0xa6977c] : ["plaster", a === 2 ? 0xcdb48e : 0xe0d9c8, { run: 1 }], up = a > 2;
    p.at(0, 0, -0.12, () => {
      p.use(...lime), p.roundWall(r, H, { top: r * 0.93, seg: 20, open: [{ a: 0.35, y: 0, w: 0.64, h: 1.26, arch: "round", as: "door", dye: 1, ring: twDRing(0.1) }, ...(up ? [0.95, -0.35, 1.9] : [1.5]).map((t) => ({ a: t, y: H - 0.55, w: 0.2, h: 0.24, as: "dark", deep: 0.12 })), ...(up ? [{ a: 1.25, y: 1.1, w: 0.3, h: 0.36, as: "window", deep: 0.12, shutters: 0 }] : [])] });
      if (a > 1) p.use(a === 4 ? "ashlar" : "rubble", a === 4 ? twDGold : twDSand), p.roundWall(r + 0.05, 0.4, { top: r + 0.03, seg: 20, open: [{ a: 0.35, y: 0, w: 0.86, h: 0.41, as: "none", deep: 0.04 }] });
      a === 4 && p.at(0, 0.42, 0, () => { p.use("lacquer", 0x4f7690), p.turn([[r + 0.012, 0], [r + 0.008, 0.12]], 20, { cap: false }); });
      p.at(0, H, 0, () => {
        p.use("oak", 0x5b4936), p.turn([[r * 0.93, -0.02], [r + 0.05, 0.02], [r + 0.05, 0.09]], 20, { cap: false });
        p.use(a === 1 ? "thatch" : "shingle", a === 1 ? 0x9d8c69 : 0x6a5d50), p.at(0, 0.08, 0, () => p.cone(r * 0.98, a === 1 ? 0.95 : 1.1, { eave: 0.12, flare: 0.04, tall: a === 1 ? 0.26 : 0.16 })), p.at(0, a === 1 ? 1.0 : 1.14, 0, () => { p.use("lacquer", 0x7a6a58), p.turn([[0.07, 0], [0.09, 0.08], [0, 0.16]], 7), p.flag(0.75, 0.75, { kind: "pennon" }); });
        // the shaft leaves the cap under a little gable; the tail pole runs down behind
        p.at(0, 0.34, r * 0.62, () => { p.use("board", 0x5f5042), p.box(0, -0.24, 0, 0.5, 0.52, 0.42, "lrf"), p.use("shingle", 0x6a5d50); for (const s of be) p.quad(...(s > 0 ? [[0.33, 0.2, 0.28], [0.33, 0.2, -0.4], [0, 0.46, -0.4], [0, 0.46, 0.28]] : [[-0.33, 0.2, -0.4], [-0.33, 0.2, 0.28], [0, 0.46, 0.28], [0, 0.46, -0.4]])); p.use("board", 0x5f5042), p.poly([[-0.25, 0.28, 0.21], [0.25, 0.28, 0.21], [0, 0.44, 0.21]], [0, 0, 1]), p.use("oak", 0x54432f), p.beam([0, 0.02, 0], [0, 0.02, 0.44], 0.13); });
        p.use("oak", 0x6a553e); for (const s of be) p.beam([s * 0.3, 0.12, -r * 0.8], [0.0, -H + 0.25, -r - 0.42], 0.07, 0.07);
      });
      p.child("sails", [0, H + 0.36, r * 0.62 + 0.5], 0, (q) => twDMillSails(q, a < 3 ? 1.38 : 1.55, a === 1 ? 0.6 : 0.95));
    });
    p.at(0.35, 0, 1.12, () => p.ground(1.4, 0.6, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0xa39578 : 0x927b5c })), p.at(1.15, 0, 0.98, () => { for (const [x, y, z] of [[0, 0, 0], [0.3, 0, 0.05], [0.14, 0.24, 0.02]]) p.at(x, y, z, p.rnd() * 3, () => p.sack()); }), p.at(-1.1, 0, 0.95, () => p.keep(() => { p.use("ashlar", 0xa89a7c), p.at(0, 0.32, 0, () => p.lean(Mt - 0.25, 0, () => p.turn([[0.32, -0.07], [0.32, 0.07], [0.07, 0.07], [0.07, 0]], 14))); }));
    p.at(-0.5, 0, 1.25, () => twDJar(p, 0.42)), p.hens([[0.1, 1.32], [0.62, 1.36]]);
    p.height = H + 1.4;
  }
  function twDCamp(p, o) {
    // Timber for ships and roofs: trunks, a pit saw, a tiled shed on piers
    const a = o.age;
    p.at(0.1, 0, 0.35, () => p.ground(2.5, 2.1, { stuff: "soil", hex: 0x96805f }));
    p.at(-0.1, 0, -0.68, () => { twDShed(p, 2.3, 1.15, 1.42, a, { bays: a > 2 ? 3 : 2, left: a > 2 }); p.at(-0.4, 0, -0.05, () => p.planks(1.1, 0.6, 0.62)), p.at(0.65, 0, 0, () => p.planks(0.75, 0.5, 0.36)); p.at(0.0, 1.28, 0.62, () => p.banner(0.46, 0.6, { tail: "swallow" })); if (a > 2) p.at(-0.75, 1.5, 0.05, () => twDChim(p, 0.7, 0.28)); });
    p.at(-0.84, 0, 0.78, () => p.logs(1.15, 4, 0.12)), p.at(1.16, 0, 0.3, Mt, () => p.logs(1.35, 3, 0.12));
    p.at(0.36, 0, 1.12, -0.12, () => p.keep(() => { p.use("oak", 0x6f5a43); for (const s of be) p.beam([s * 0.42, 0, -0.2], [s * 0.42, 0.5, 0.06], 0.06), p.beam([s * 0.42, 0, 0.2], [s * 0.42, 0.5, -0.06], 0.06); p.use("oak", 0x7d6a55), p.at(0, 0.53, 0, () => p.lean(0, Mt, () => p.turn([[0, -0.62], [0.105, -0.62], [0.115, 0.62], [0, 0.62]], 9))), p.use("iron", 0x8d9296), p.box(0.12, 0.4, 0, 0.012, 0.12, 0.95, "lrftu"); }));
    a > 1 && p.at(1.16, 0, -0.95, () => twDOlive(p, 1.5, { hex: 0x6b7a4e })), p.at(-1.2, 0, 0.1, () => twDJar(p, 0.42)), p.height = 2.1;
  }
  function twDMine(p, o) {
    // A mouth of brick in the red rock, a whim turned by a mule's bar, a tiled hood over the shaft
    const a = o.age;
    p.at(0.1, 0, 0.75, () => p.ground(2.4, 1.3, { stuff: "soil", hex: 0x8f7456 }));
    p.at(0.25, 0, -0.72, () => p.rock(2.5, 1.5, 1.85, { seed: 4, hex: 0x96806a })), p.at(-0.78, 0, -0.66, () => p.rock(1.5, 1.45, 1.6, { seed: 7, hex: 0x8c7660 })), p.at(1.08, 0, -0.3, () => p.rock(0.85, 1.1, 0.85, { seed: 9, hex: 0x9c8468 }));
    p.at(-0.42, 0, 0.40, () => {
      const st = a === 1 ? ["rubble", 0xa6957a] : a === 2 ? ["rubble", twDSand] : ["brick", twDBrick], W = 1.4, hh = a < 3 ? 1.6 : 1.8;
      p.use(...st), p.wall(W, hh, { open: [{ x: 0, y: 0, w: 0.76, h: 1.36, arch: a > 2 ? "horse:0.2" : "round", as: "none", deep: 0.4, ring: ["brick", 0xb07a5a, { size: 0.12 }] }] }); for (const s of be) p.quad([s * W / 2, 0, 0], [s * W / 2, 0, -0.7], [s * W / 2, hh, -0.7], [s * W / 2, hh, 0]);
      p.use("plaster", 0x0b0a09, { ao: 0.4 }), p.box(0, 0, -0.42, 0.95, 1.45, 0.03, "f"); a === 1 ? (p.use("thatch", 0x9d8c69), p.quad([-W / 2 - 0.1, hh, 0.12], [W / 2 + 0.1, hh, 0.12], [W / 2 + 0.1, hh + 0.2, -0.7], [-W / 2 - 0.1, hh + 0.2, -0.7])) : p.at(0, hh + 0.22, -0.62, () => twDLean(p, W, 0.76, 0.22));
      p.at(0, 1.44, 0.04, () => p.shield(0.32)), p.use("oak", 0x7d6a55); for (const s of be) p.box(s * 0.16, 0.03, 0.38, 0.045, 0.045, 1.4, "lrfbt"); if (!p.far) for (let i = 0; i < 6; i++) p.box(0, 0.012, -0.25 + i * 0.24, 0.52, 0.03, 0.08, "lrfbt");
    });
    p.at(-0.42, 0.07, 1.0, () => p.keep(() => { p.use("board", 0x7a664e), p.box(0, 0.12, 0, 0.4, 0.3, 0.56, "lrfb", 0.5, 0.66), p.use("iron", twIron), p.box(0, 0.40, 0, 0.51, 0.03, 0.67, "lrfb"); for (const s of be) for (const t of be) p.at(s * 0.2, 0.08, t * 0.18, Mt, () => p.lean(Mt, 0, () => p.turn([[0.08, -0.02], [0.08, 0.02], [0, 0.02]], 9))); p.at(0, 0.27, 0, () => { p.scale(0.72, 1, 0.95, () => p.stones(9, 0.10, 0x8a7a68)), p.at(0.05, 0.13, 0.08, () => p.scale(0.6, 0.8, 0.6, () => p.stones(4, 0.10, 0xb08a48))); }); }));
    p.at(0.74, 0, 0.66, () => {
      p.use("rubble", twDSand), p.tkBody(6, 0.34, 0.36, () => []), p.use("plaster", 0x0b0a09), p.at(0, 0.365, 0, () => p.turn([[0.3, 0], [0, 0.001]], 8));
      const hh = 1.5; for (const s of be) a < 3 ? (p.use("oak", 0x66523c), p.box(s * 0.44, 0, 0, 0.12, hh, 0.12, "lrfb")) : (p.use("brick", twDBrick), p.box(s * 0.46, 0, 0, 0.22, hh, 0.22, "lrfb"));
      p.use("oak", 0x6a553e), p.at(0, 1.0, 0, () => p.lean(0, Mt, () => p.turn([[0.09, -0.42], [0.09, 0.42]], 9))), p.use("thatch", 0xa58f66), p.at(0, 1.0, 0, () => p.lean(0, Mt, () => p.turn([[0.12, -0.14], [0.12, 0.14]], 9))), p.rope([0, 0.9, 0.1], [0, 0.45, 0.02], 0), p.at(0, 0.38, 0.02, () => p.basket(0.13, 0x8a7a68));
      p.at(0, hh, 0, () => a === 1 ? (p.use("thatch", 0x9d8c69), p.cone(0.62, 0.5, { eave: 0.1, tall: 0.2 })) : twDTile(p, 1.1, 0.7, { hip: true, rise: 0.32, eave: 0.16 })), p.at(0.3, hh + 0.2, 0, () => p.flag(0.8, 0.62, { kind: "pennon" }));
    });
    p.at(1.18, 0, 1.2, () => p.stones(9, 0.12, 0x94806a)), p.at(-1.18, 0, 1.12, () => twDJar(p, 0.4)), p.height = 2.4;
  }
  function twDSmith(p, o) {
    // The forge under a brick arch, open to the street, and behind it the round flue of the swordsmiths of Toledo
    const a = o.age, h = 1.5, st = a < 4 ? twDWall(a) : { bands: [["ashlar", twDGold, 0.5], ["brick", twDBrick, 9]] };
    p.at(0.0, 0, 0.75, () => p.ground(2.3, 1.2, { stuff: a < 3 ? "soil" : "cobble", hex: a < 3 ? 0x8a7354 : 0x9a8d73 }));
    p.at(0.32, 0, -0.52, () => {
      twDRoom(p, 1.85, 1.6, h, st, (k) => k === 0 ? [twDDoor(0.42, 0.62, 1.26, { ring: twDRing(0.09) }), twDWin(-0.42, 0.6, 0.4, 0.46, { shutters: 1 })] : k === 1 ? [twDWin(0.32, 0.6, 0.4, 0.46, { as: a > 2 ? "twDReja" : "window", shutters: a < 3 ? 1 : 0 })] : k === 3 ? null : []);
      p.at(0, h, 0, () => a === 1 ? (be.forEach((s) => p.at(s * 0.925, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(1.6, 0.62); })), twDStraw(p, 1.85, 1.6, { rise: 0.62 })) : twDTile(p, 1.85, 1.6, { hex: twDTiles[(a + 1) % 4], hip: a === 4 }));
    });
    // the hearth in its brick hood: a square mouth, a shaft that turns from square to round
    p.at(-0.98, 0, -0.12, () => {
      const br = ["brick", a === 1 ? 0x9b6a50 : twDBrick]; p.use(...br), p.sides(0.86, 0.94, (l, k) => p.wall(l, 1.25, { open: k === 0 ? [{ x: 0, y: 0.46, w: 0.54, h: 0.58, arch: "round", as: "none", deep: 0.4, ring: ["brick", 0xb98362, { size: 0.09 }] }] : [] }));
      p.keep(() => { p.use("plaster", 0x120e0b, { soot: 1, ao: 0.5 }), p.box(0, 0.44, 0.05, 0.6, 0.62, 0.03, "f"), p.use("brick", 0x80523f, { soot: 0.5 }), p.box(0, 0.44, 0.27, 0.56, 0.03, 0.4, "t"), p.use("ember", 0x5a2a18, { glow: 0.3 }), p.at(0, 0.47, 0.24, () => p.turn([[0.2, 0], [0.12, 0.07], [0, 0.1]], 8)), p.at(0, 0.5, 0.2, () => p.flames(0.32, 0.26)); });
      p.use(...br), p.at(0, 1.25, 0, () => { p.box(0, 0, 0, 0.9, 0.06, 0.98, "lrfbtu"), p.box(0, 0.06, 0, 0.8, 0.42, 0.86, "lrfb", 0.46, 0.46), p.set({ soot: 0.25 }), p.at(0, 0.46, 0, () => p.turn([[0.23, 0], [0.19, 1.25], [0.24, 1.29], [0.24, 1.36], [0.17, 1.36], [0.15, 1.1]], p.far ? 8 : 12, { cap: false })); }), p.smoke(0, 3.1, 0);
    });
    if (a > 1) p.at(-0.98, 1.34, 0.36, () => twDLean(p, 0.95, 0.42, 0.14));
    p.at(-0.3, 0, 0.82, () => p.anvil()), p.at(0.28, 0, 1.12, 0.3, () => p.trough(0.55)), p.at(1.14, 0, 0.68, () => p.rack(0.6)), p.at(-1.16, 0, 0.98, () => p.barrel()), p.at(0.78, 0, 1.16, 0.6, () => p.grindstone());
    p.at(0.32, h - 0.02, 0.3, () => p.awning(0.98, 0.42, 0.16, { poles: false })), p.at(1.28, 1.08, -0.16, Mt, () => p.shield(0.38)), p.height = 2.9;
  }
  function twDMarket(p, o) {
    // The lonja: a hall on arches, open on every side, and cloths stretched before it
    const a = o.age, h = a < 3 ? 1.6 : 1.72, w = 2.7, d = 1.9;
    p.at(0, 0, 0.2, () => p.ground(3.9, 3.5, { stuff: a < 3 ? "soil" : "cobble", hex: a < 3 ? 0x96805f : 0xa89b7d }));
    p.at(-0.25, 0, -0.62, () => {
      if (a < 3) { for (const s of be) for (const x of [-1, 0, 1]) p.at(x * (w / 2 - 0.13), 0, s * (d / 2 - 0.13), () => { p.use(...(a === 1 ? ["oak", 0x6d5a45] : ["rubble", twDSand])), a === 1 ? p.box(0, 0, 0, 0.14, h, 0.14, "lrfb") : p.box(0, 0, 0, 0.27, h - 0.15, 0.27, "lrfb"), a === 2 && (p.use(...twDCut), p.box(0, h - 0.2, 0, 0.32, 0.06, 0.32, "lrfbtu")); }); p.use("oak", 0x5f4c38), p.sides(w, d, (l) => p.box(0, h - 0.14, -0.1, l, 0.14, 0.14, "fbu")); }
      else p.sides(w, d, (l, k) => p.at(0, 0, -0.1, () => twDArches(p, k % 2 ? l - 0.4 : l, h, k % 2 ? 2 : 4, { wall: a === 4 ? ["ashlar", twDGold] : ["plaster", twDLime], ends: "pier", r: 0.075, arch: a === 4 ? "round" : "horse:0.25", head: "leaf", ring: a === 4 ? void 0 : ["brick", twDBrick, { size: 0.09, hex2: 0xd9cfb6 }] })));
      p.use("board", 0x6b563f, { ao: 0.6 }), p.quad([-w / 2, h - 0.02, -d / 2], [w / 2, h - 0.02, -d / 2], [w / 2, h - 0.02, d / 2], [-w / 2, h - 0.02, d / 2]);
      if (a > 2) p.at(0, h, 0, () => p.sides(w, d, (l, k) => k < 2 && twDEave(p, l, 0.14)));
      p.at(0, h, 0, () => { a === 1 ? twDStraw(p, w, d, { hip: true, rise: 0.8 }) : twDTile(p, w, d, { hex: twDTiles[(a + 2) % 4], hip: true, rise: 0.56, eave: 0.28 }); });
      // over the ridge the bell that opens the market
      a > 1 && p.at(0, h + (a > 1 ? 0.5 : 0.7), 0, () => { p.use(...(a === 2 ? ["rubble", twDSand] : ["brick", twDBrick])), twDEspa(p, 0.62, 0.6, { n: 1, t: 0.2, top: 0, cross: false }), p.at(0, 0.68, 0, () => { twDTile(p, 0.68, 0.24, { rise: 0.1, eave: 0.06, verge: 0.03 }), p.at(0, 0.08, 0, () => p.flag(0.85, 0.9, { turn: 0.4 })); }); });
      p.at(-0.55, 0, 0.1, () => p.stall(1.1, { from: 3 })), p.at(0.7, 0, 0.05, () => { p.stores(4); });
    });
    // two cloths on poles, one dyed, one bleached
    p.at(-1.0, 0, 1.18, () => { p.stall(1.25, { from: 0 }), p.tkSail([[-0.75, 1.55, -0.55], [0.75, 1.55, -0.55], [0.72, 1.28, 0.45], [-0.72, 1.28, 0.45]], { dye: 1, poles: [0, 1, 2, 3], sag: 0.1 }); });
    p.at(0.85, 0, 1.28, () => { p.stall(1.15, { from: 2 }), p.tkSail([[-0.65, 1.5, -0.5], [0.7, 1.5, -0.5], [0.66, 1.26, 0.42], [-0.62, 1.26, 0.42]], { dye: 0, poles: [0, 1, 2, 3], sag: 0.1 }); });
    p.at(1.62, 0, -0.35, () => { twDJar(p, 0.62), p.at(0.05, 0, 0.42, () => twDJar(p, 0.5, 0x96674a)), p.at(-0.3, 0, 0.3, () => twDJar(p, 0.42)); }), p.at(1.55, 0, 0.55, 0.4, () => p.crate(0.36)), p.at(-1.72, 0, 0.1, () => p.basket(0.17, 0xc0802f)), a > 2 && p.at(1.5, 0, -1.35, () => p.tkFig(1.7, { bare: true, fruit: 0xd8862c, hex: 0x55713a })), p.hens([[0.0, 1.7], [0.2, 0.7]]);
    p.height = h + 0.9;
  }
  function twDBarracks(p, o) {
    // Quarters of the foot: a yard behind a gate wall, a long house at the back, sentry houses at the corners once stone is cut
    const a = o.age, h = a < 3 ? 1.5 : 1.45, up = a > 2 ? 1.1 : 0, st = twDWall(a, true), tile = twDTiles[a % 4], lime = a < 3 ? ["mud", 0xba9871] : ["plaster", twDLime], hw = a === 1 ? 1.35 : 1.6;
    p.at(0, 0, 0.6, () => p.ground(3.2, 2.3, { stuff: "soil", hex: 0xa08a66 }));
    p.at(0, 0, -1.08, () => {
      twDRoom(p, 3.6, 1.4, h + up, st, (k) => k === 0 ? [twDDoor(0.35, 0.66, 1.28, { arch: a > 2 ? "horse" : "flat", ring: twDRing() }), ...(up ? [-1.3, -0.5, 0.35, 1.2].map((x) => twDWin(x, h + 0.22, 0.34, 0.5, { shutters: 1 })) : [twDWin(-0.8, 0.6, 0.36, 0.4, { shutters: 1 }), twDWin(1.25, 0.6, 0.36, 0.4, { shutters: 1 })])] : k === 1 ? [twDWin(0, up ? h + 0.22 : 0.65, 0.34, 0.46, { shutters: 1 })] : []);
      a > 2 && p.at(0, h + up, 0, () => p.sides(3.6, 1.4, (l, k) => k < 2 && twDEave(p, l, 0.12)));
      p.at(0, h + up, 0, () => a === 1 ? (be.forEach((s) => p.at(s * 1.8, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(1.4, 0.58); })), twDStraw(p, 3.6, 1.4, { rise: 0.58 })) : twDTile(p, 3.6, 1.4, { hex: tile, wall: lime, hip: a === 4 })), a > 1 && p.at(-1.1, h + up + 0.1, -0.2, () => twDChim(p, 0.7));
    });
    // the wall of the yard with its gate
    const face = (l, open = []) => { twDFace(p, l, hw, { bands: a === 1 ? [["rubble", 0xa6957a, 0.5], ["mud", 0xb1916c, 9]] : st.bands, open }); };
    const back = (l, open = []) => p.at(0, 0, -0.24, Math.PI, () => { p.use(...(a < 3 ? ["mud", 0xb1916c] : ["plaster", 0xcabd9f])), p.tkWall(l, hw, { open }); });
    p.at(0, 0, 1.72, () => {
      const door = { x: 0.35, y: 0, w: 0.98, h: 1.42, arch: "round", as: "none", deep: 0.24 }; face(3.5, [{ ...door, arch: a > 2 ? "horse" : "round", ring: ["ashlar", 0xd3c29a, { size: 0.12, ...(a === 3 ? { hex2: twDBrick, stuff2: "brick" } : {}) }] }]), back(3.5, [{ ...door, x: -0.35, arch: a > 2 ? "horse" : "round", deep: 0.01 }]);
      for (const s of be) p.at(0.35 + s * 0.45, 0, -0.2, -s * 1.25, () => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(0, 0.02, 0, 0.44, 1.05, 0.05, "lrfbt"), p.use("iron", twIron), [0.25, 0.8].forEach((y) => p.box(0, y, 0.03, 0.42, 0.04, 0.012, "ftu")); });
      p.at(0, hw, 0, () => a < 2 ? (p.use("thatch", 0x9d8c69), p.box(0, 0, -0.12, 3.56, 0.12, 0.36, "lrfbtu", 3.56, 0.05)) : a === 2 ? p.at(0, 0, -0.12, () => twDCoping(p, 3.52, 0.24, { hex: tile })) : (p.use(...twDCut), p.box(0, 0, -0.12, 3.5, 0.02, 0.24, "t"), twDPoints(p, 3.5, { n: 8, low: 0.08, high: 0.16, t: 0.17 })));
      a > 1 && p.at(0.35, hw + (a > 2 ? 0.02 : -0.2), 0.03, () => p.shield(0.4));
      p.at(-0.95, hw - 0.16, 0.03, () => p.banner(0.5, 0.95, { tail: "swallow" }));
    });
    for (const s of be) p.at(s * 1.75, 0, 0.68, s * Mt, () => { face(2.1), back(2.1); p.at(0, hw, -0.12, () => a < 2 ? (p.use("thatch", 0x9d8c69), p.box(0, 0, 0, 2.1, 0.12, 0.36, "lrfbtu", 2.1, 0.05)) : twDCoping(p, 2.1, 0.24, { hex: tile })); });
    if (a > 2) for (const s of be) p.at(s * 1.72, hw - 0.62, 1.70, () => { p.use(...(a === 3 ? ["brick", twDBrick] : ["ashlar", twDGold])), twDSentry(p, 0.25, 1.15, { slits: [s * 0.5, s * 1.2], points: false, dome: a === 4, cover: a === 4 ? ["ashlar", 0xcfbc93] : void 0, rise: a === 4 ? 1.1 : 1.6 }); });
    p.at(1.15, 0, 0.6, () => p.pell()), p.at(-1.2, 0, 0.3, 0.1, () => p.rack(0.9)), p.at(-0.55, 0, 0.75, -0.4, () => p.pell()), p.at(1.35, 0, 1.2, () => p.barrel()), p.at(-1.35, 0, 1.25, () => p.stores(2));
    p.at(-1.5, h + up + 0.2, -1.08, () => p.flag(1.25, 1.1, { turn: 0.3 })), p.height = h + up + 0.6;
  }
  function twDRange(p, o) {
    // A shooting lane between white walls: a loggia for the marksmen at one end, straw bosses against a bank at the other
    const a = o.age, tile = twDTiles[(a + 1) % 4], hw = 1.05, wall = a === 1 ? [["rubble", 0xa6957a, 0.4], ["mud", 0xb1916c, 9]] : [["rubble", twDSand, 0.36], ["plaster", a === 2 ? 0xc6ae88 : twDLime, 9]];
    p.at(0.4, 0, 0.1, () => p.ground(2.9, 3.3, { stuff: "soil", hex: 0x9f8c62 }));
    p.at(-1.12, 0, 0.0, Mt, () => { twDShed(p, 3.3, 1.25, a < 3 ? 1.5 : 1.62, a, { bays: a > 2 ? 4 : 3, hex: tile, arches: {}, arch: a === 4 ? "round" : "horse:0.25", roof: { hip: a === 4 } }); p.at(-1.0, 0, -0.35, () => p.rack(0.8)), p.at(0.2, 0, -0.4, () => p.bench(0.9)), p.at(1.1, 0, -0.25, () => p.quiver()); });
    // the garden wall behind the butts and along the back
    p.at(1.76, 0, 0, -Mt, () => { p.at(0, 0, 0, () => { p.tkWall(3.4, hw, { bands: wall }); }), p.at(0, 0, -0.16, Math.PI, () => p.tkWall(3.4, hw, { bands: wall })), p.at(0, hw, -0.08, () => a === 1 ? (p.use("thatch", 0x9d8c69), p.box(0, 0, 0, 3.44, 0.1, 0.28, "lrfbtu", 3.44, 0.04)) : p.lean(0, 0, () => twDCoping(p, 3.42, 0.16, { hex: tile }))); });
    p.at(0.62, 0, -1.74, () => { p.tkWall(2.3, hw, { bands: wall }), p.at(0, 0, -0.14, Math.PI, () => p.tkWall(2.3, hw, { bands: wall })), p.at(0, hw, -0.07, () => a === 1 ? (p.use("thatch", 0x9d8c69), p.box(0, 0, 0, 2.3, 0.1, 0.26, "lrfbtu", 2.3, 0.04)) : twDCoping(p, 2.3, 0.14, { hex: tile })); });
    // butts of bound esparto, not painted: a dark ring rubbed with soot, a pale cloth no wider than a hand
    for (const [x, z, k] of [[1.35, -0.95, 1], [1.4, 0.05, 1], [1.28, 1.1, 0.85]]) p.at(x, 0, z, -Mt, () => p.scale(k, k, k, () => p.keep(() => { p.use("oak", twOak); for (const s of be) p.beam([s * 0.32, 0, 0.06], [s * 0.18, 1.1, -0.12], 0.05); p.beam([0, 0, -0.35], [0, 1.0, -0.1], 0.05), p.at(0, 0.68, 0, () => p.lean(Mt - 0.12, 0, () => { p.use("thatch", 0xa8925f), p.turn([[0.36, -0.08], [0.39, 0], [0.36, 0.08]], 14), p.use("thatch", 0x7a6748), p.at(0, 0.082, 0, () => p.turn([[0.2, 0], [0, 0.003]], 12)), p.use("cloth", 0xd9cdb0, { dye: 0.9 }), p.at(0, 0.086, 0, () => p.turn([[0.075, 0], [0, 0.003]], 8)); })); })));
    a > 1 && p.at(1.2, 0, -1.4, () => p.tkCypress(2.2, 0.24)), a > 2 && p.at(0.45, 0, -1.42, () => p.tkCypress(2.5, 0.25));
    p.at(-0.2, 0, 1.55, 0.2, () => p.stores(2)), p.at(0.35, 0, 1.5, () => p.quiver()), p.at(-1.12, a < 3 ? 1.36 : 1.5, 1.68, () => p.banner(0.56, 0.95, { tail: "swallow" })), p.at(-1.12, a < 3 ? 1.9 : 2.0, -1.5, () => p.flag(1.0, 1.05, { turn: 0.4 })), p.height = 2.3;
  }
  function twDStable(p, o) {
    // Horses of Andalusia: a low house of many arches round a paved yard, a fountain trough, hay under the eaves
    const a = o.age, tile = twDTiles[(a + 3) % 4], h = a < 3 ? 1.55 : 1.7;
    p.at(0.1, 0, 0.55, () => p.ground(3.4, 2.5, { stuff: a < 3 ? "soil" : "cobble", hex: a < 3 ? 0x96805f : 0xa89b7d }));
    p.at(0, 0, -1.05, () => {
      twDShed(p, 3.6, 1.5, h, a, { bays: 4, hex: tile, arches: { head: "plain" }, arch: a === 4 ? "round" : "horse:0.2", roof: { hip: a === 4 } });
      p.use("board", 0x7a6549); for (let i = 1; i < 4; i++) p.box(-1.8 + i * 0.9, 0, 0.1, 0.05, 0.8, 1.1, "lrft");
      [0x6e4a30, 0x8a8078, 0x3c2c22].forEach((c, i) => p.at([-1.35, 0.45, 1.35][i], 0, 0.42, () => p.horse(c))); p.use("board", 0xdfd6c4, { dye: 0.9 }); for (let i = 0; i < 4; i++) i !== 1 && p.box(-1.35 + i * 0.9, 0.05, 0.5, 0.62, 0.62, 0.045, "lrfbt"); p.at(-0.45, 0, 0.2, () => p.hay(0.36, 0.55));
      if (a > 2) p.at(1.15, h, 0.42, () => { const y = 0.16; p.use("plaster", twDLime), p.at(0, y, 0.0, () => { p.wall(0.7, 0.62, { open: [{ x: 0, y: 0.04, w: 0.42, h: 0.5, arch: "round", as: "dark", deep: 0.1 }] }); for (const s of be) p.quad([s * 0.35, 0, 0], [s * 0.35, 0, -0.9], [s * 0.35, 0.62, -0.9], [s * 0.35, 0.62, 0]); p.at(0, 0.62, -0.42, Mt, () => twDTile(p, 0.9, 0.7, { hex: tile, rise: 0.2, eave: 0.1, verge: 0.08 })), p.use("thatch", 0xb99d5c), p.box(0, 0.05, 0.0, 0.34, 0.16, 0.14, "lrfbt", 0.2, 0.08); }); });
    });
    // the riding house at the side, one room for harness
    p.at(1.35, 0, 0.62, () => { twDRoom(p, 1.05, 1.5, 1.4, twDWall(a), (k) => k === 0 ? [twDDoor(0, 0.6, 1.22, { ring: twDRing(0.08) })] : k === 1 ? [twDWin(0, 0.6, 0.36, 0.42, { shutters: 1 })] : []), p.at(0, 1.4, 0, Mt, () => a === 1 ? (be.forEach((s) => p.at(s * 0.75, 0, 0, s * Mt, () => { p.use("mud", 0xb1916c), p.gable(1.05, 0.42); })), twDStraw(p, 1.5, 1.05, { rise: 0.42 })) : twDTile(p, 1.5, 1.05, { hex: tile })); });
    p.at(-0.35, 0, 0.6, () => a > 2 ? p.keep(() => { p.use("ashlar", 0xb8ab8a), p.at(0, 0, 0.0, () => p.trough(1.3)), p.box(0, 0, -0.26, 0.5, 0.85, 0.2, "lrfbt", 0.42, 0.18), p.use("iron", twIron), p.beam([0, 0.6, -0.18], [0, 0.56, 0], 0.03); }) : p.trough(1.0));
    p.at(-1.62, 0, 0.7, Mt, () => p.rail(1.9, 0.62)), p.at(-0.7, 0, 1.72, () => p.rail(1.8, 0.62)), p.at(-1.25, 0, 1.2, 0.8, () => p.cart({ load: "hay" })), p.at(0.55, 0, 1.45, () => twDJar(p, 0.46)), p.at(1.35, 1.16, 1.46, () => p.shield(0.36)), p.at(-1.7, h - 0.05, -0.25, () => p.flag(1.4, 1.05, { turn: 0.3 })), p.hens([[0.1, 1.2], [0.3, 1.0]]);
    p.height = h + 0.7;
  }
  function twDWorkshop(p, o) {
    // Engine builders: a high open hall on brick piers with a crane before it
    const a = o.age, tile = twDTiles[a % 4], h = 2.0;
    p.at(0, 0, 0.5, () => p.ground(3.4, 2.6, { stuff: "soil", hex: 0x96805f }));
    p.at(-0.35, 0, -0.95, () => {
      twDShed(p, 2.8, 1.65, h, a, { bays: 2, hex: tile, roof: { rise: 0.52, hip: a === 4 } });
      p.at(-0.7, 0, 0.05, () => { p.at(0, 0.36, 0, () => p.wheel(0.36)), p.at(0.16, 0.36, 0.06, () => p.wheel(0.36)); }), p.at(0.6, 0, -0.2, () => p.planks(1.1, 0.6, 0.55)), p.at(0.7, 0, 0.45, 0.2, () => p.table(0.9, 0.42));
      if (a > 2) p.at(0.95, h + 0.12, -0.35, () => twDChim(p, 0.8));
    });
    p.at(1.3, 0, -0.85, () => { twDRoom(p, 1.0, 1.4, 1.45, twDWall(a), (k) => k === 0 ? [twDDoor(0, 0.6, 1.24, { ring: twDRing(0.08) })] : k === 1 ? [twDWin(0, 0.62, 0.36, 0.44, { as: "twDReja" })] : []), p.at(0, 1.45, 0, () => a === 1 ? twDStraw(p, 1.0, 1.4, { hip: true, rise: 0.5 }) : twDTile(p, 1.0, 1.4, { hex: tile, hip: true, rise: 0.36 })); });
    // the crane and the frame of a stone thrower on the ground
    p.at(1.1, 0, 0.7, () => p.keep(() => { p.use("oak", 0x6a553e), p.box(0, 0, 0, 0.7, 0.12, 0.12, "lrfbt"), p.box(0, 0, 0, 0.12, 0.12, 0.7, "lrfbt"), p.box(0, 0, 0, 0.14, 2.35, 0.14, "lrfb"); for (const s of be) p.beam([s * 0.3, 0.1, 0], [0, 0.8, 0], 0.07); p.beam([0.12, 2.3, 0], [-1.05, 2.5, 0.1], 0.11), p.beam([0, 1.65, 0], [-0.6, 2.4, 0.05], 0.08), p.rope([-1.0, 2.46, 0.1], [-1.0, 0.98, 0.1], 0), p.rope([-1.0, 2.5, 0.1], [0.15, 0.75, 0.05], 0.02), p.at(0, 0.75, 0.12, () => p.lean(Mt, 0, () => p.turn([[0.13, -0.12], [0.13, 0.12]], 8))); p.use("ashlar", twDGold), p.box(-1.0, 0.62, 0.1, 0.42, 0.34, 0.34, "lrfbtu"); }));
    p.at(-0.65, 0, 0.85, 0.25, () => p.keep(() => { p.use("oak", 0x7a644a); for (const s of be) p.box(0, 0.16, s * 0.36, 1.7, 0.14, 0.13, "lrfbtu"), p.beam([-0.5, 0.28, s * 0.36], [0.1, 1.25, s * 0.2], 0.11), p.beam([0.6, 0.28, s * 0.36], [0.1, 1.25, s * 0.2], 0.11); for (const x of [-0.7, 0.1, 0.75]) p.box(x, 0.17, 0, 0.12, 0.12, 0.8, "lrfbtu"); p.beam([0.1, 1.22, -0.3], [0.1, 1.22, 0.3], 0.1), p.beam([0.75, 0.85, 0], [-1.0, 1.72, 0], 0.09), p.use("iron", twIron), p.box(0.72, 0.42, 0, 0.36, 0.42, 0.34, "lrfbtu"); for (const x of [-0.7, 0.7]) for (const s of be) p.at(x, 0.2, s * 0.47, Mt, () => p.wheel(0.2)); }));
    p.at(-1.5, 0, 0.35, Mt, () => p.logs(1.2, 3, 0.11)), p.at(0.2, 0, 1.55, () => p.stones(9, 0.12, 0xb3a27d)), p.at(-1.55, 0, 1.45, () => p.barrel()), p.at(-1.25, 0, 1.55, () => p.barrel({ r: 0.13 })), p.at(-0.35, h - 0.06, -0.10, () => p.banner(0.6, 0.85, { tail: "swallow" })), p.at(-1.6, h + 0.2, -0.95, () => p.flag(1.15, 1.0, { turn: 0.4 }));
    p.height = 2.8;
  }
  twBook("spain", { farm: twDFarm, mill: twDMill, camp: twDCamp, mine: twDMine, smith: twDSmith, market: twDMarket, barracks: twDBarracks, range: twDRange, stable: twDStable, workshop: twDWorkshop });
