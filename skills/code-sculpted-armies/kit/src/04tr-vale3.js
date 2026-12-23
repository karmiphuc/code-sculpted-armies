  // ===== The Vale builds: field, mill, trades, market, soldiers' yards and abbey =====
  var tvOak = [0x76634c, 0x6b553c, 0x5c4833, 0x4f3f2e];
  function tvFarm(p, o) {
    // A strip field: ridge and furrow, ripe wheat, sheaves already cut, a corner of cabbages. Nothing higher than a man's hip.
    const a = o.age, W = 3.72, D = 3.72, rows = 7;
    p.use("soil", 0x6f5a42, { vary: 0 }), p.box(0, 0, 0, W, 0.03, D, "lrfbt", W - 0.1, D - 0.1);
    const span = W - 0.5, x0 = -span / 2, zz = (i) => -D / 2 + 0.42 + i * (D - 0.84) / (rows - 1);
    for (let i = 0; i < rows; i++) {
      const z = zz(i), green = i >= rows - 2, len = green ? span * 0.42 : i === 3 ? span * 0.72 : span, cx = green ? x0 + len / 2 : i === 3 ? x0 + len / 2 : 0;
      p.use("soil", 0x7d6750), p.box(0, 0.0, z, W - 0.2, 0.075, 0.44, "ftb", W - 0.3, 0.2);
      if (!green) {
        // tufts of stalks, narrow at the foot, heavy at the ear; their dark inside keeps the rows apart
        const n = Math.round(len / (p.far ? 0.2 : 0.075)), W1 = p.far ? 0.14 : 0.062;
        p.use("thatch", 0x9a7a3c, { vary: 0 }), p.box(cx, 0.05, z, len, 0.22, 0.13, "lrfb");
        for (let k = 0; k < n; k++) for (const s of p.far ? [0] : [-1, 1]) {
          const x = cx - len / 2 + (k + 0.5) / n * len, h = 0.36 + 0.10 * p.rnd(), q = z + s * 0.065 + 0.03 * (p.rnd() - 0.5), c = p.pick([0xf2cd74, 0xe6bd62, 0xfad98a]), lean = (p.rnd() - 0.4) * 0.09, t = p.rnd() * 3;
          p.at(x, 0.05, q, t, () => { for (let b = 0; b < (p.far ? 3 : 2); b++) p.at(0, 0, 0, b * (p.far ? 1.05 : 1.57), () => { p.use("thatch", c, { vary: 0 }), p.grid(1, p.far ? 1 : 2, (u, v, g) => { const w = W1 * (v < 0.4 ? 0.55 : v < 0.9 && !p.far ? 0.9 : p.far ? 1.35 : 1.25); g.x = (u - 0.5) * 2 * w + lean * v * v, g.y = h * v, g.z = lean * v * 0.6, g.u = (u - 0.5) * w * 2.2, g.v = v * 0.4, g.t = 0.6 + 0.8 * v, p.state.wave = v * 0.10; }); }); });
        }
        p.state.wave = 0;
      } else for (let k = 0; k < (p.far ? 5 : 8); k++) p.at(x0 + (k + 0.5) * len / (p.far ? 5 : 8), 0.05, z, () => p.bush(0.115 + 0.02 * p.rnd(), p.pick([0x7f9a4e, 0x6d8a45, 0x8aa35e])));
    }
    // sheaves standing together
    for (const [x, z] of [[1.05, zz(3)], [1.45, zz(3) + 0.03], [1.25, zz(3) - 0.28]]) p.at(x, 0.05, z, () => p.keep(() => { p.use("thatch", 0xc9a85c), p.turn([[0.11, 0], [0.07, 0.22], [0.13, 0.42], [0.05, 0.48]], 8), p.use("cloth", 0x8c7142), p.at(0, 0.2, 0, () => p.turn([[0.082, 0], [0.082, 0.04]], 8, { cap: false })); }));
    // the fence: wattle, then rails, then a dry wall of field stones; the side toward the door of the farm stays open
    const E = D / 2 - 0.06, fence = (w) => a === 1 ? p.wattle(w, 0.3) : a < 4 ? p.rail(w, 0.42) : (p.use("rubble", tvRubble), p.box(0, 0, 0, w, 0.27, 0.17, "lrfbt", w, 0.12));
    p.at(0, 0, -E, () => fence(W - 0.1)), p.at(-E, 0, 0, Mt, () => fence(D - 0.1)), p.at(E, 0, -0.75, Mt, () => fence(D * 0.55)), p.at(-0.95, 0, E, () => fence(1.7));
    p.at(0.6, 0, zz(5.5), 0.1, () => { a > 1 ? p.at(0.62, 0, -0.05, -1.75, () => p.cart({ load: "hay" })) : p.at(0.5, 0, 0, () => p.hay(0.3, 0.42)); });
    // the scarecrow wears an old coat of the army
    p.at(-0.9, 0, zz(2.5), 0.2, () => p.keep(() => { p.use("oak", 0x7a6248), p.box(0, 0, 0, 0.045, 0.85, 0.045, "lrfb"), p.beam([-0.26, 0.6, 0], [0.26, 0.6, 0], 0.04), p.use("cloth", 0xcfc6b2, { dye: 0.85 }), p.at(0, 0.34, 0, () => p.turn([[0.13, 0], [0.09, 0.27], [0.03, 0.3]], 7, { cap: false })), p.beam([-0.24, 0.6, 0.01], [0.24, 0.6, 0.01], 0.09, 0.08), p.use("thatch", 0xc0a463), p.at(0, 0.68, 0, () => p.turn([[0.05, 0], [0.075, 0.07], [0.12, 0.09], [0.05, 0.16], [0, 0.2]], 8)); }));
    if (a > 2) p.at(1.62, 0, -1.55, () => p.beehive()), p.at(1.2, 0, -1.6, () => p.beehive());
    p.height = 0.95;
  }
  // Four arms with lattice and cloth, turning about z
  function tvSails(q, R, cloth) {
    q.use("oak", 0x6a553e), q.lean(Mt, 0, () => q.turn([[0.13, -0.16], [0.14, 0.05], [0.06, 0.12], [0, 0.13]], 9));
    for (let i = 0; i < 4; i++) q.lean(0, i * Mt, () => {
      q.use("oak", 0x7d664b), q.beam([0, 0.02, 0], [0, R, 0], 0.075, 0.06);
      q.lean(0, 0, () => {
        const w = 0.33, y0 = R * 0.24;
        q.use("oak", 0x8a7354); if (!q.far) { for (let j = 0; j < 8; j++) q.beam([-0.05, y0 + (R - y0 - 0.03) * j / 7, 0.02], [w, y0 + (R - y0 - 0.03) * j / 7, 0.055], 0.02, 0.02); } q.beam([w, y0, 0.05], [w, R - 0.02, 0.05], 0.025), q.beam([w * 0.5, y0, 0.035], [w * 0.5, R - 0.02, 0.035], 0.018);
        q.use("cloth", 0xe1d9c4, { dye: i % 2 ? 0 : 0.95, vary: 0 }), q.grid(1, 3, (u, v, g) => { g.x = 0.02 + u * (w - 0.02), g.y = y0 + 0.02 + v * (R - y0 - 0.06) * (cloth || 0.9), g.z = 0.065 + 0.035 * u - 0.03 * Math.sin(v * Math.PI) * u, g.u = u * w, g.v = v * R; });
      });
    });
  }
  function tvMill(p, o) {
    const a = o.age, oak = tvOak[a - 1];
    if (a < 3) {
      // A post mill: the whole house turns on one oak post
      p.use("rubble", tvRubble); for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * Mt, () => p.box(0, 0, 0.98, 0.4, 0.34, 0.42, "lrfbt", 0.32, 0.34));
      p.use("oak", 0x6a553e), p.box(0, 0.32, 0, 0.17, 0.17, 2.1, "lrfbtu"), p.box(0, 0.46, 0, 2.1, 0.17, 0.17, "lrfbtu"), p.drum(0, 0.6, 0, 0.17, 1.05, 10); for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * Mt, () => p.beam([0, 0.5, 0.92], [0, 1.45, 0.1], 0.13));
      const w = 1.32, d = 1.62, y = 1.34, h = 1.5;
      p.at(0, y, 0, () => {
        p.use("oak", oak); for (const x of [-0.5, 0, 0.5]) p.box(x, -0.12, 0, 0.12, 0.13, d + 0.05, "lrfbu");
        p.at(0, 0, 0, -Mt, () => p.block(d, w, [{ h, stuff: ["board", a === 1 ? 0x8b775d : 0x94846a], frame: { bays: 2, rails: [h * 0.52], brace: "foot", size: 0.09, hex: oak }, open: (k) => k === 0 ? [tvWin(0.36, 0.72, 0.3, 0.32, { shutters: 1, leaves: 1 })] : k === 2 ? [tvWin(0, 0.72, 0.3, 0.32)] : k === 1 ? [tvWin(-0.38, 0.35, 0.26, 0.3), tvWin(0.38, 0.35, 0.26, 0.3)] : [] }], tvCover(a, { rise: 0.98, eave: 0.16, verge: 0.12, thick: 0.13, gable: ["board", 0x8b775d], gableFrame: { posts: 2, size: 0.08 } })));
        p.at(0, h + 0.14, d / 2 + 0.08, () => p.shield(0.36));
      });
      // the stair at the side and the beam that turns the mill
      p.at(0.66, 0, -0.3, Mt, () => { p.use("oak", oak), p.box(-0.02, 1.26, 0.22, 0.8, 0.06, 0.44, "lrfbtu"); p.at(0, 0, 0.44, () => { for (const s of be) p.beam([s * 0.27, 0, 0.36], [s * 0.27, 1.3, -0.02], 0.05, 0.11), p.beam([s * 0.36, 1.3, 0], [s * 0.36, 1.85, 0], 0.045); p.use("board", 0x907c61); for (let i = 1; i < 8; i++) p.box(0, i * 0.165 - 0.03, 0.36 - i * 0.05, 0.52, 0.03, 0.13, "lrfbt"); }); });
      p.use("oak", 0x7a6248), p.beam([0, 1.35, -0.8], [0, 0.55, -1.45], 0.1);
      p.at(0.05, 2.62, 1.0, () => { p.use("oak", 0x5f4b37), p.beam([0, 0, -0.35], [0, 0, 0.0], 0.13); }), p.child("sails", [0.05, 2.62, 1.0], 0, (q) => tvSails(q, 1.46, a === 1 ? 0.62 : 0.92));
      p.height = 4.6;
    } else {
      // A tower mill of stone with a turning cap. Its door and lights are cut into the round wall; the plinth stops at the door.
      const st = a === 3 ? ["rubble", tvRubble] : ["plaster", 0xd3cbb8], H = 3.0, ring = ["ashlar", tvDressed, { size: 0.10, out: 0.03 }], light = (t, y) => ({ a: t, y, w: 0.27, h: 0.42, arch: "round", as: "window", stone: true, deep: 0.10, mullion: 1, ring: p.far ? void 0 : ["ashlar", tvDressed, { size: 0.075, out: 0.02 }] });
      p.use(...st), p.roundWall(1.02, H, { prof: [[1.02, 0], [0.94, 0.6], [0.86, 1.4], [0.78, 2.2], [0.70, H]], seg: 18, open: [{ a: 0, y: 0, w: 0.64, h: 1.28, arch: "round", as: "door", dye: 1, deep: 0.13, ring }, light(Mt - 0.15, 0.80), light(Mt - 0.5, 2.05), light(-0.95, 0.80), light(-0.42, 2.05)] });
      p.use("ashlar", 0xa99f8a), p.turn([[1.09, 0], [1.05, 0.2], [0.99, 0.24]], 18, { cap: false, from: 0.45, arc: di - 0.9 });
      p.at(0, 1.46, 0.80, () => p.shield(0.26));
      if (a === 4) {
        // the gallery from which the sails are set; they pass just before its rail
        p.at(0, 1.62, 0, () => p.keep(() => { p.use("oak", oak); for (let i = 0; i < 8; i++) p.at(0, 0, 0, (i + 0.5) / 8 * di, () => { p.beam([0, -0.34, 0.85], [0, -0.02, 1.08], 0.055), p.box(0, 0, 1.09, 0.05, 0.34, 0.05, "lrfb"), p.far || p.at(0, 0, 0, di / 16, () => p.box(0, 0, 1.09, 0.035, 0.32, 0.035, "lrfb")); }); p.use("board", 0x8b775d), p.turn([[0.8, 0], [1.14, 0], [1.14, 0.05], [0.8, 0.05]], 20, { cap: false }), p.use("oak", oak), p.at(0, 0.31, 0, () => p.turn([[1.06, 0], [1.12, 0], [1.12, 0.045], [1.06, 0.045]], 20, { cap: false })); }));
      }
      p.use("ashlar", 0xaaa08b), p.at(0, H - 0.08, 0, () => p.turn([[0.70, 0], [0.78, 0.05], [0.78, 0.13]], 18));
      p.at(0, H + 0.03, 0, () => { p.use(...tvCovers[a === 3 ? "wood" : "silver"].cover), p.scale(1, 1, 1.1, () => p.cone(0.74, 1.05, { tall: 0.15, bell: 0.34, eave: 0.12, flare: 0.05 })), p.at(0, 1.02, 0, () => p.finial(0)), p.at(0, 0.0, 0.82, () => { p.use("board", 0xd9d0bc, { dye: 0.85 }), p.box(0, 0.02, 0, 0.62, 0.62, 0.14, "lrft", 0.42), p.use("oak", 0x5f4b37), p.beam([0, 0.18, -0.2], [0, 0.18, 0.36], 0.15); }); });
      p.child("sails", [0, H + 0.22, 1.20], 0, (q) => tvSails(q, 1.6, 0.9));
      p.height = 4.75;
    }
    p.late(() => {
      p.at(0.1, 0, 1.15, () => p.ground(1.5, 0.6, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x958b7b : 0x7d6a50 })), p.at(1.15, 0, 1.05, () => p.stores(3)), p.at(-1.08, 0, 1.12, 0.2, () => { for (const [x, y, z] of [[0, 0, 0], [0.3, 0, 0.05], [0.14, 0.24, 0.02]]) p.at(x, y, z, p.rnd() * 3, () => p.sack()); }), p.hens([[-0.4, 1.3], [0.62, 1.35]]);
    });
  }
  // Posts and a roof, open to the front: w by d, h to the eaves. back and side walls of boards or stone
  function tvShed(p, w, d, h, a, o = {}) {
    const oak = tvOak[a - 1], S = a < 3 ? ["board", a === 1 ? 0x85725a : 0x8d7c64] : a === 3 ? ["rubble", tvRubble] : ["ashlar", tvStone], n = o.bays || 2;
    p.at(0, 0, -d / 2, Math.PI, () => { p.use(...S), p.wall(w, h, { open: o.back || [] }), a < 3 && p.frame(w, h, { bays: n + 1, rails: [h * 0.5], brace: "foot", hex: oak }); }), p.at(0, 0, -d / 2 + 0.02, () => { p.use(...S), p.set({ tone: 0.7 }), p.wall(w, h), p.set({ tone: 1 }); });
    for (const s of be) if (o.sides?.[s < 0 ? 0 : 1] !== false) p.at(s * w / 2, 0, 0, s * Mt, () => { p.use(...S), p.wall(d, h, { open: o.side || [] }), a < 3 && p.frame(d, h, { bays: 2, rails: [h * 0.5], brace: "foot", hex: oak }); }), p.at(s * (w / 2 - 0.02), 0, 0, -s * Mt, () => { p.use(...S), p.set({ tone: 0.7 }), p.wall(d, h), p.set({ tone: 1 }); });
    p.use("oak", oak); for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.06 + (w - 0.12) * i / n; p.box(x, 0, d / 2 - 0.06, 0.13, h, 0.13, "lrfb"), i < n && !p.far && p.beam([x + 0.04, h * 0.72, d / 2 - 0.05], [x + 0.36, h - 0.05, d / 2 - 0.05], 0.07), i && !p.far && p.beam([x - 0.04, h * 0.72, d / 2 - 0.05], [x - 0.36, h - 0.05, d / 2 - 0.05], 0.07); }
    p.box(0, h - 0.13, d / 2 - 0.05, w + 0.1, 0.14, 0.14, "lrfbu"); for (const s of be) if (o.sides?.[s < 0 ? 0 : 1] === false) p.box(s * (w / 2 - 0.05), h - 0.13, 0, 0.13, 0.13, d, "lrfbu");
    let R; p.at(0, h, 0, () => { const c = tvCover(a, { rise: d * 0.6, ...o.roof }), hip = Array.isArray(c.hip) ? c.hip : [c.hip || 0, c.hip || 0]; for (const k of [0, 1]) if (hip[k] < 1 && (c.thatch ? c.hip === false : 1)) p.at((k ? 1 : -1) * w / 2, 0, 0, (k ? 1 : -1) * Mt, () => { p.use("board", 0x85725a), p.gable(d, c.rise, { cut: hip[k] }), hip[k] || p.gableFrame(d, c.rise, { hex: oak, posts: 2 }); }); p.at(0, 0.03, 0, () => R = tvRoof(p, w, d, a, { rise: d * 0.6, ...o.roof })); });
    return { roof: R, y: h + 0.03 };
  }
  function tvCamp(p, o) {
    // Lumber: a shed to dry the boards, a saw pit, piles of trunks
    const a = o.age;
    p.at(0.15, 0, 0.3, () => p.ground(2.5, 2.2, { stuff: "soil", hex: 0x8a7354 }));
    p.at(-0.15, 0, -0.62, () => {
      const s = tvShed(p, 2.15, 1.15, 1.42, a, { sides: [true, a > 2], roof: { as: "silver", rise: 0.72, eave: 0.24 } });
      p.at(-0.42, 0, -0.05, () => p.planks(1.05, 0.62, 0.62)), p.at(0.62, 0, -0.1, () => p.planks(0.8, 0.5, 0.35));
      a > 2 && p.at(0.7, s.y + 0.25, -0.1, () => tvStack(p, 0.95, { w: 0.3, d: 0.34, pots: 1, stuff: a === 3 ? ["rubble", 0x9b917e] : 0 }));
      a > 1 && p.at(1.09, 1.1, 0, Mt, () => p.shield(0.42)); p.at(0, 1.14, 0.60, () => p.banner(0.4, 0.62, { tail: "swallow" }));
    });
    p.late(() => {
      p.at(-0.82, 0, 0.72, () => p.logs(1.15, 4, 0.125)), p.at(1.12, 0, 0.15, Mt, () => p.logs(1.3, 3, 0.12));
      // a trunk on trestles with the long saw in it
      p.at(0.45, 0, 1.12, -0.12, () => p.keep(() => { p.use("oak", 0x6f5a43); for (const s of be) p.beam([s * 0.42, 0, -0.2], [s * 0.42, 0.5, 0.06], 0.06), p.beam([s * 0.42, 0, 0.2], [s * 0.42, 0.5, -0.06], 0.06); p.use("oak", 0x7d6a55), p.at(0, 0.53, 0, () => p.lean(0, Mt, () => p.turn([[0, -0.62], [0.105, -0.62], [0.115, 0.62], [0, 0.62]], 9))), p.use("iron", 0x8d9296), p.box(0.12, 0.4, 0, 0.012, 0.12, 0.95, "lrftu"), p.use("oak", twOak); for (const s of be) p.box(0.12, 0.38, s * 0.48, 0.04, 0.18, 0.04); }));
      p.at(-0.05, 0, 0.95, () => p.keep(() => { p.use("oak", 0x8a7354), p.drum(0, 0, 0, 0.17, 0.26, 9), p.use("oak", 0x8d7352), p.beam([0.02, 0.27, 0], [0.32, 0.55, 0.05], 0.03), p.use("iron", 0x8d9296), p.box(0.02, 0.22, 0, 0.14, 0.1, 0.03); }));
    });
    if (a === 4) p.at(-1.2, 0, -0.1, () => { p.use("ashlar", tvStone), p.box(0, 0, 0, 0.16, 0.5, 1.9, "lrfbt"); });
    p.height = [2.4, 2.4, 2.9, 2.9][a - 1];
  }
  function tvMine(p, o) {
    // An adit in the hill: oak props, a track, the windlass over the shaft
    const a = o.age, oak = tvOak[a - 1];
    p.at(0.1, 0, 0.75, () => p.ground(2.4, 1.3, { stuff: "soil", hex: 0x77705f }));
    // the hill: great blocks as they lie about in the land, the largest behind the mouth
    for (const [x, z, w, d, h, s, c] of [[0.10, -0.78, 1.75, 1.15, 2.00, 2, 0], [-0.80, -0.70, 1.25, 1.25, 1.72, 5, 1], [0.95, -0.72, 1.05, 1.15, 1.45, 8, 2], [0.42, -0.20, 1.0, 0.8, 1.10, 3, 1], [1.22, -0.12, 0.62, 0.75, 0.70, 6, 0], [-1.22, 0.02, 0.60, 0.80, 0.85, 9, 2], [-1.26, 0.58, 0.42, 0.45, 0.32, 4, 0], [-0.35, -1.12, 1.3, 0.6, 1.25, 7, 2]]) p.at(x, 0, z, s, () => p.tvBoulder(w, h, d, { seed: s, hex: [0x7d7a73, 0x716f6a, 0x88847b][c] }));
    // the mouth
    p.at(-0.42, 0, 0.42, () => {
      if (a < 3) { p.use("oak", 0x66523c); for (const s of be) p.box(s * 0.44, 0, 0, 0.17, 1.38, 0.17, "lrfb"), p.box(s * 0.44, 0, -0.42, 0.16, 1.38, 0.16, "lrfb"); p.box(0, 1.36, 0, 1.22, 0.18, 0.2, "lrfbtu"), p.use("board", 0x7a664e), p.box(0, 1.5, -0.3, 1.25, 0.07, 0.95, "lrfbtu"), p.use("oak", 0x66523c); for (const s of be) p.beam([s * 0.38, 1.02, 0], [s * 0.12, 1.36, 0], 0.08); }
      else { p.use("ashlar", tvStone), p.wall(1.36, 1.75, { open: [{ x: 0, y: 0, w: 0.74, h: 1.34, arch: "round", as: "none", deep: 0.35 }] }); for (const s of be) p.quad([s * 0.68, 0, 0], [s * 0.68, 0, -0.6], [s * 0.68, 1.75, -0.6], [s * 0.68, 1.75, 0]); p.box(0, 1.72, -0.25, 1.48, 0.12, 0.7, "lrftu"); }
      p.use("plaster", 0x0b0a09, { ao: 0.4 }), p.box(0, 0, a < 3 ? -0.16 : -0.30, 0.9, 1.4, 0.05, "f"), p.at(0, a < 3 ? 1.12 : 1.44, a < 3 ? 0.12 : 0.04, () => p.shield(0.34));
      p.use("oak", 0x66523c); if (!p.far) for (let i = 0; i < 6; i++) p.box(0, 0.015, -0.25 + i * 0.24, 0.52, 0.035, 0.08, "lrfbt"); p.use("oak", 0x7d6a55); for (const s of be) p.box(s * 0.16, 0.05, 0.38, 0.045, 0.045, 1.4, "lrfbt");
    });
    p.late(() => {
      // the truck, full
      p.at(-0.42, 0.09, 1.0, () => p.keep(() => { p.use("board", 0x7a664e), p.box(0, 0.12, 0, 0.4, 0.3, 0.56, "lrfb", 0.5, 0.66), p.use("iron", twIron), p.box(0, 0.40, 0, 0.51, 0.03, 0.67, "lrfb"); for (const s of be) for (const t of be) p.at(s * 0.18, 0.07, t * 0.18, Mt, () => p.lean(Mt, 0, () => p.turn([[0.08, -0.02], [0.08, 0.02], [0, 0.02]], 9))); p.use("rock", 0x6b645c); p.at(0, 0.27, 0, () => { p.scale(0.72, 1, 0.95, () => p.stones(9, 0.10, 0x77716a)), p.at(0.05, 0.13, 0.08, () => p.scale(0.6, 0.8, 0.6, () => p.stones(4, 0.10, 0xa0703a))); }); }));
    });
    // the shaft with its windlass under a small roof
    p.at(0.72, 0, 0.62, () => {
      p.use("oak", oak), p.sides(0.72, 0.72, (w) => p.box(0, 0, -0.05, w, 0.34, 0.1, "lrfbt")), p.use("plaster", 0x0b0a09), p.box(0, 0.2, 0, 0.56, 0.01, 0.56, "t");
      p.use("oak", 0x66523c); const h = a > 2 ? 2.1 : 1.5; for (const s of be) p.box(s * 0.36, 0, 0, 0.11, h, 0.11, "lrfb"); for (const s of be) p.beam([s * 0.36, h - 0.45, 0.02], [s * 0.36, h, 0.32], 0.06), p.beam([s * 0.36, h - 0.45, 0.02], [s * 0.36, h, -0.28], 0.06);
      p.at(0, 0.95, 0, () => p.lean(0, Mt, () => p.turn([[0.10, -0.36], [0.10, 0.36]], 9))), p.use("thatch", 0xa58f66), p.at(0, 0.95, 0, () => p.lean(0, Mt, () => p.turn([[0.12, -0.12], [0.12, 0.12]], 9))), p.rope([0, 0.86, 0.1], [0, 0.3, 0.05], 0), p.at(0, 0.34, 0.05, () => p.basket(0.12, 0x6f6a62));
      p.at(0, h, 0, () => { for (const s of be) p.at(s * 0.38, 0, 0, s * Mt, () => { p.use("board", 0x85725a), p.gable(0.72, 0.42); }); tvRoof(p, 0.78, 0.72, Math.max(2, a), { as: "silver", rise: 0.42, eave: 0.14, verge: 0.12, rafters: false, sag: 0 }), p.at(0.3, 0.45, 0, () => p.flag(0.6, 0.62, { kind: "pennon" })); });
    });
    p.late(() => {
      p.at(1.15, 0, 1.18, () => p.stones(9, 0.12, 0x7b756c)), p.at(-1.12, 0, 1.12, 0.6, () => p.keep(() => { p.use("oak", 0x8d7352), p.beam([0, 0, 0], [0.12, 0.62, -0.2], 0.035), p.use("iron", 0x777b7e), p.beam([-0.1, 0.56, -0.18], [0.32, 0.6, -0.2], 0.04); }));
    });
    p.height = a > 2 ? 3.1 : 2.5;
  }
  // A bed of coals: glowing lumps among black ones
  function tvCoals(p, w, d) {
    p.keep(() => {
      p.use("soil", 0x3a2018, { soot: 0.6 }), p.box(0, 0, 0, w, 0.05, d, "lrfbt", w * 0.9, d * 0.8);
      for (let i = 0; i < (p.far ? 7 : 34); i++) { const x = (p.rnd() - 0.5) * w * 0.86, z = (p.rnd() - 0.5) * d * 0.8, s = (p.far ? 0.10 : 0.05) * (0.7 + 0.7 * p.rnd()), y = 0.035 + 0.06 * (1 - (2 * x / w) ** 2) * p.rnd(), hot = p.rnd() < 0.62; hot ? p.use("ember", 0x5a2a18, { glow: 0.55 + 0.4 * p.rnd() }) : p.use("soil", 0x241f1c), p.at(x, y, z, p.rnd() * 3, () => p.box(0, 0, 0, s, s * 0.7, s, "lrfbt", s * 0.7, s * 0.6)); }
    });
  }
  function tvSmith(p, o) {
    // The great forge stands before the house, as the owner drew it: hearth, hood and a stack that is seen from every street
    const a = o.age, stone = a < 3 ? ["rubble", tvRubble] : a === 3 ? ["rubble", 0xaca18b] : ["ashlar", tvStone];
    p.at(0.25, 0, 0.9, () => p.ground(2.5, 1.2, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x8d8373 : 0x5f5548 }));
    let top = 0;
    p.at(0.1, 0, -0.62, () => {
      const f = [tvLow(a, 1.45, { frame: a < 3 ? { bays: 4, rails: [0.72], brace: "foot", hex: tvOak[a - 1] } : null, open: (k) => k === 0 ? [tvDoor(0.72, 0.6, 1.22, { dye: 1, arch: a > 2 ? "round" : 0 }), tvWin(0.08, 0.55, 0.42, 0.48, { stone: a > 2, shutters: 1, leaves: 1 })] : k === 1 ? [tvWin(0.05, 0.55, 0.46, 0.5, { stone: a > 2, shutters: 2 })] : [] })];
      if (a === 4) f.push(tvHigh(a, 0.95, { frame: { bays: 9, size: 0.07, rails: [], brace: "none", hex: tvOak[3] }, open: (k) => k === 0 ? [tvWin(0.55, 0.28, 0.44, 0.44), tvWin(-0.1, 0.28, 0.44, 0.44)] : [tvWin(0, 0.28, 0.4, 0.44)] }));
      const b = p.block(2.35, 1.3, f, tvCover(a, { as: a === 3 ? "stone" : "grey", rise: [1.0, 0.95, 0.95, 0.95][a - 1], eave: 0.2 })); top = b.y + b.roof.top;
      p.at(0.72, 1.36, b.z + b.d / 2 + (a === 4 ? -0.12 : 0.02), () => p.awning(1.0, 0.72, 0.24, { poles: -1.32, dye: 1 }));
    });
    // hearth and stack
    p.at(-0.78, 0, 0.42, () => {
      p.use(...stone); const w = 1.02, d = 0.86, hole = { x: 0, y: 0.42, w: 0.62, h: 0.56, arch: "round", as: "none", deep: 0.42 };
      p.sides(w, d, (l, k) => p.wall(l, 1.28, { open: k ? [] : [hole] }));
      p.use("brick", 0x6a4030, { soot: 0.75 }), p.box(0, 0.42, d / 2 - 0.39, 0.62, 0.56, 0.03, "f"), p.at(0, 0.42, d / 2 - 0.21, () => tvCoals(p, 0.58, 0.34)), p.at(0, 0.50, d / 2 - 0.24, () => p.flames(0.26, 0.20)), p.use(...stone), p.box(0, 0.34, d / 2 + 0.06, 0.86, 0.08, 0.14, "lrftu");
      p.at(0, 1.28, 0, () => { p.use(...stone), p.set({ soot: 0.15 }), p.box(0, 0, 0, w + 0.1, 0.08, d + 0.1, "lrftu"), p.box(0, 0.08, 0, w, 0.55, d, "lrfb", 0.56, 0.52), p.set({ soot: 0 }), p.at(0, 0.62, -0.02, () => p.chimney(0.54, 0.5, top - 1.28 + 0.05, { stuff: a === 4 ? ["brick", tvBrick] : stone, pots: a > 2 ? 1 : 0 })); });
    });
    p.late(() => {
      p.at(0.22, 0, 0.92, 0.3, () => p.anvil()), p.at(-0.12, 0, 1.18, () => p.barrel({ r: 0.19, h: 0.36 })), p.at(1.12, 0, 1.02, -0.3, () => p.grindstone()), p.at(-1.30, 0, 1.04, () => { p.basket(0.17, 0x2c2825), p.at(-0.06, 0, 0.30, () => p.basket(0.14, 0x2c2825)); }), p.at(1.28, 0, 0.35, Mt, () => p.rack(0.7));
    });
    p.height = top + 0.7;
  }
  function tvMarket(p, o) {
    // The butter hall: an upper room on posts, stalls under and around it
    const a = o.age, oak = tvOak[a - 1], goods = [0xa6402a, 0xc09a3c, 0x74863a, 0x7a3f5a, 0xb9772e, 0xd6c9a6];
    p.at(0, 0, 0.1, () => p.ground(3.7, 3.6, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x958b7b : 0x7d6a50 }));
    p.at(-0.42, 0, -0.5, () => {
      const w = 2.3, d = 1.75, h = 1.42;
      if (a === 1) tvShed(p, w, d, 1.5, 1, { bays: 3, sides: [true, false], roof: { rise: 1.35, hip: true } }), p.at(0, 2.9, 0, () => p.flag(1.0, 0.8, { turn: -0.5 }));
      else {
        if (a === 4) p.sides(w, d, (l, k) => { const n = k % 2 ? 2 : 3; p.use("ashlar", tvStone), p.wall(l, h, { open: Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * l / n, y: 0, w: l / n - 0.26, h: 1.22, arch: "round", as: "dark", deep: 0.24 })) }), p.use("ashlar", tvDressed), p.box(0, h - 0.06, 0.02, l + 0.06, 0.08, 0.08, "ftu"); });
        else { p.use("oak", oak); for (let i = 0; i < 4; i++) for (const t of [-1, 0, 1]) { const x = -w / 2 + 0.08 + i * (w - 0.16) / 3, z = t * (d / 2 - 0.08); p.use("rubble", tvRubble), p.box(x, 0, z, 0.24, 0.12, 0.24, "lrfbt"), p.use("oak", oak), p.box(x, 0.1, z, 0.15, h - 0.1, 0.15, "lrfb"); if (!p.far && t) for (const s of be) (i || s > 0) && (i < 3 || s < 0) && p.beam([x, h * 0.66, z], [x + s * 0.3, h - 0.02, z], 0.07); } p.box(0, h - 0.12, 0, w + 0.04, 0.12, d + 0.04, "lrfbu"), p.use("plaster", twDark), p.box(0, h - 0.13, 0, w, 0.01, d, "u"); p.at(0, 0, -0.45, () => p.stores(4)), p.at(-0.7, 0, 0.1, () => p.stores(3)); }
        p.at(0, h, 0, () => {
          const up = a === 2 ? 0.78 : 1.02, b = p.block(w, d, [{ h: up, jet: 0.14, jetSides: "frbl", stuff: ["plaster", tvLime], frame: a === 4 ? { bays: 11, size: 0.07, rails: [up * 0.5], brace: "none", hex: oak } : { bays: 5, size: 0.09, rails: [], brace: "arch", hex: oak }, open: (k, l) => k === 0 ? [-0.75, 0, 0.75].map((x) => tvWin(x, 0.26, 0.44, a === 2 ? 0.4 : 0.52)) : [tvWin(-0.42, 0.26, 0.42, a === 2 ? 0.4 : 0.52), tvWin(0.42, 0.26, 0.42, a === 2 ? 0.4 : 0.52)] }], tvCover(a, { as: a === 3 ? "old" : "red", rise: 1.05, hip: a === 2 ? 0.45 : [0.45, 0.45] }));
          p.at(0, b.y + b.roof.top - 0.22, 0, () => { if (a === 2) return p.at(0, 0.2, 0, () => p.flag(0.9, 0.8, { turn: -0.5 })); p.use("board", 0xd9d0bc), p.sides(0.62, 0.62, (l) => p.wall(l, 0.66, { open: [{ x: 0, y: 0.26, w: 0.34, h: 0.34, as: "dark", deep: 0.05 }] })), p.at(0, 0.66, 0, () => { tvRoof(p, 0.62, 0.62, a, { as: a === 3 ? "old" : "red", rise: a === 4 ? 0.95 : 0.7, hip: 1, eave: 0.13, verge: 0.13, sag: 0, rafters: false, ridgeSize: 0.05 }), p.finial(a === 4 ? 0.95 : 0.7, { vane: true }); }); });
          
        });
      }
    });
    p.late(() => {
      // stalls: cloth in the army's stripes before, a merchant's red and ochre at the side
      p.at(-0.55, 0, 1.42, () => { p.at(0, 0, 0, () => p.stall(1.7, { goods })), p.at(0, 1.5, -0.42, () => p.awning(1.95, 0.86, 0.3, { poles: -1.48, dye: 1 })), p.use("oak", twOak); for (const s of be) p.box(s * 0.92, 0, -0.42, 0.05, 1.5, 0.05, "lrfb"); });
      p.at(1.42, 0, -0.35, Mt, () => { p.at(0, 0, 0, () => p.stall(1.7, { goods, from: 3 })), p.at(0, 1.5, -0.42, () => p.awning(1.95, 0.86, 0.3, { poles: -1.48, dye: 0, hex: 0x8c8068 })), p.use("oak", twOak); for (const s of be) p.box(s * 0.92, 0, -0.42, 0.05, 1.5, 0.05, "lrfb"); });
      p.at(1.2, 0, 1.35, () => p.stores(4)), p.at(0.72, 0, 1.68, () => p.basket(0.15, 0x7a8a3c)), p.at(-1.72, 0, 0.6, Mt, () => p.woodpile(0.5, 0.4)), p.hens([[0.55, 1.2], [0.95, 0.9]]);
    });
    p.height = [3.4, 3.7, 4.5, 4.8][a - 1];
  }
  function tvBarracks(p, o) {
    const a = o.age, oak = tvOak[a - 1], up = a > 2 ? 1.1 : 0, h = a > 2 ? 1.5 : 1.55, w = 3.1, d = 1.55;
    p.at(0, 0, 1.05, () => p.ground(3.6, 1.7, { stuff: "soil", hex: 0x857256 }));
    p.at(0, 0, -0.85, () => {
      const f = [tvLow(a, h, { frame: a < 3 ? { bays: 6, rails: [h * 0.5], brace: a === 1 ? "foot" : "cross", hex: oak } : null, stuff: a === 1 ? ["board", 0x85725a] : a === 2 ? ["plaster", 0xd1c09a] : a === 3 ? ["rubble", tvRubble] : ["ashlar", tvStone], open: (k) => k === 0 ? [-1.12, 1.12].map((x) => tvWin(x, 0.6, 0.4, 0.5, { stone: a > 2, shutters: a < 3 ? 2 : 0, arch: a === 4 ? "point" : 0, mullion: 1 })) : k === 1 ? [tvWin(0, 0.6, 0.4, 0.5, { stone: a > 2, mullion: 1 })] : [] })];
      up && f.push(a === 4 ? { h: up, stuff: ["ashlar", tvStone], open: (k) => k === 0 ? [-1.08, 1.08].map((x) => tvWin(x, 0.26, 0.42, 0.56, { stone: true, arch: "point", mullion: 1 })) : k === 2 ? [] : [tvWin(0, 0.26, 0.42, 0.56, { stone: true, arch: "point", mullion: 1 })] } : tvHigh(3, up, { frame: { bays: 6, size: 0.1, rails: [], brace: "arch", hex: oak }, open: (k) => k === 0 ? [-1.08, 1.08].map((x) => tvWin(x, 0.3, 0.46, 0.5)) : [tvWin(0, 0.3, 0.46, 0.5)] }));
      const b = p.block(w, d, f, tvCover(a, { as: "brown", rise: a === 1 ? 1.3 : 1.12, ends: a === 4 ? "cope" : "barge", gable: a === 4 ? ["ashlar", tvStone] : 0, gableFrame: a === 4 ? false : {}, verge: a === 4 ? 0.12 : 0.18 }));
      if (a === 4) p.use("ashlar", tvDressed), p.band(w, d, 1.44, 0.09, 0.05, "lrft");
      // shields along the wall, as in a hall of old: below the eaves in the low halls, between the windows in the high ones
      for (const x of a > 2 ? [-0.62, 0.62] : [-0.68, 0.68]) p.at(x, a > 2 ? h + 0.60 : 1.24, b.z + b.d / 2 + 0.05, () => p.shield(a > 2 ? 0.38 : 0.32));
      a < 4 && p.at(-1.05, b.y + 0.2, -0.3, () => p.chimney(0.4, 0.4, a === 1 ? 1.35 : 1.45, { stuff: ["rubble", 0x988d7a], pots: a === 3 ? 1 : 0 }));
      if (a < 4) for (const s of be) p.at(s * (b.w / 2 + 0.02), b.y + b.roof.top - 0.06, 0, () => p.flag(1.1, 0.85, { turn: -0.5 }));
      if (a === 4) for (const s of be) p.at(s * 1.50, 0, -0.62, () => { p.round(0.42, 3.75, { stuff: ["ashlar", tvStone], trim: ["ashlar", tvDressed], strings: [1.44], slits: [[s * 0.6, 1.0], [s * 0.3, 2.4], [0.9, 3.1]], top: "cone", rise: 1.3, cover: tvCovers.brown.cover }), p.at(0, 5.0, 0, () => p.flag(0.7, 0.85, { turn: -0.5 })); });
    });
    // the porch
    p.at(0, 0, 0.2, -Mt, () => { const q = a > 2 ? 1.62 : 1.5; p.block(0.78, 1.15, [tvLow(a, q, { frame: a < 3 ? { bays: 1, rails: [], brace: "none", hex: oak } : null, stuff: a === 1 ? ["board", 0x85725a] : a === 2 ? ["plaster", 0xd1c09a] : a === 3 ? ["rubble", tvRubble] : ["ashlar", tvStone], open: (k) => k === 1 ? [tvDoor(0, 0.78, 1.36, { leaves: 2, dye: 1, arch: a === 4 ? "point" : a === 3 ? "round" : 0, step: false })] : [] })], tvCover(a, { as: "brown", rise: 0.78, eave: 0.16, verge: 0.14, thick: 0.12, sag: 0, ends: a === 4 ? "cope" : "barge", gable: a > 2 ? ["ashlar", tvStone] : 0, gableFrame: a > 2 ? false : { posts: 2 }, gableMore: (k) => k && p.at(0, 0.16, 0.04, () => p.shield(0.4)) })); });
    a > 2 && p.at(0, 0, 0.62, () => { p.use("ashlar", 0xa79d89, { wear: 0.25 }), p.at(0, 0, 0.42, () => p.steps(1.2, 2, 0.06, 0.2, { inset: 0.14 })); });
    p.late(() => {
      p.at(-1.3, 0, 0.42, () => p.rack(0.85)), p.at(1.32, 0, 0.42, () => p.rack(0.85)), p.at(-1.25, 0, 1.45, 0.4, () => p.pell()), p.at(-0.55, 0, 1.68, 0.1, () => p.pell()), p.at(1.45, 0, 1.5, () => p.stores(3)), p.at(0.75, 0, 1.6, 0.2, () => p.bench(0.7));
    });
    if (a > 1) for (const s of be) p.at(s * 1.86, 0, 1.0, Mt, () => { if (a === 4) p.use("ashlar", tvStone), p.box(0, 0, 0, 1.5, 0.45, 0.16, "lrfb"), p.use("ashlar", tvDressed), p.box(0, 0.44, 0, 1.56, 0.08, 0.22, "lrfbtu"); else p.rail(1.5, 0.6); });
    p.height = [3.7, 3.7, 4.6, 5.8][a - 1];
  }
  function tvRange(p, o) {
    const a = o.age;
    p.at(0.75, 0, 0.1, () => p.ground(2.3, 3.4, { stuff: "soil", hex: 0x8a7a55 }));
    // the shed, its long side to the lane of the butts
    p.at(-1.05, 0, -0.1, -Mt + Math.PI, () => {
      const s = tvShed(p, 2.9, 1.35, 1.5, a, { bays: 3, roof: { as: a === 3 ? "silver" : "stone", rise: 0.85, hip: a === 4 ? [0.5, 0.5] : a === 1 ? false : 0 } });
      p.at(-0.9, 0, -0.35, () => p.rack(0.9)), p.at(0.3, 0, -0.38, () => p.bench(0.8)), p.at(1.0, 0, -0.3, () => p.quiver()), p.at(1.15, 0, 0.05, () => p.quiver());
      a > 2 && p.at(0, s.y + 0.62, 0, () => { p.use("board", 0xd9d0bc), p.sides(0.6, 0.6, (l) => p.wall(l, 0.6, { open: [{ x: 0, y: 0.26, w: 0.3, h: 0.26, as: "dark", deep: 0.05 }] })), p.at(0, 0.6, 0, () => { tvRoof(p, 0.6, 0.6, a, { as: a === 3 ? "silver" : "stone", rise: a === 4 ? 0.85 : 0.6, hip: 1, eave: 0.12, verge: 0.12, sag: 0, rafters: false, ridgeSize: 0.05 }), p.at(0, a === 4 ? 0.85 : 0.6, 0, () => p.flag(0.7, 0.75, { turn: 0.9 })); }); });
      a < 3 && p.at(-1.3, s.y + 0.85, 0, () => p.flag(1.0, 0.85, { turn: 0.9 }));
    });
    p.at(-1.05, 1.38, 1.4, () => p.shield(0.4)), p.at(-1.05, 0, 1.55, 0.2, () => p.stores(3));
    p.late(() => {
      // three butts of straw at three distances, with a bank behind them
      p.at(0.95, 0, -1.55, () => { p.use("turf", 0x74804a), p.box(0, 0, 0, 1.75, 0.6, 0.5, "lrfbt", 1.4, 0.16); });
      for (const [x, z] of [[0.35, -0.95], [1.05, -1.05], [1.55, -0.35]]) p.at(x, 0, z, () => p.butt());
    });
    p.at(1.88, 0, 0.1, Mt, () => a === 4 ? (p.use("ashlar", tvStone), p.box(0, 0, 0, 3.3, 0.42, 0.14, "lrfb"), p.use("ashlar", tvDressed), p.box(0, 0.41, 0, 3.36, 0.07, 0.2, "lrfbtu")) : a === 1 ? p.wattle(3.3, 0.5) : p.rail(3.3, 0.6));
    p.late(() => {
      p.at(0.55, 0, 1.25, () => p.quiver()), p.at(1.15, 0, 1.35, () => p.quiver()), p.at(1.62, 0, 1.55, 0.2, () => p.bench(0.6)), p.at(1.88, 0, 1.78, () => p.flag(1.5, 0.7, { kind: "pennon" }));
    });
    p.height = [3.0, 3.0, 4.1, 4.4][a - 1];
  }
  function tvStable(p, o) {
    const a = o.age, oak = tvOak[a - 1], h = 1.5, w = 3.3, d = 1.45, S = a === 1 ? ["board", 0x85725a] : a === 2 ? ["plaster", 0xcdbb94] : a === 3 ? ["rubble", tvRubble] : ["ashlar", tvStone];
    p.at(0, 0, 0.95, () => p.ground(3.6, 1.9, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x8d8373 : 0x7d6a50 }));
    p.at(0, 0, -0.8, () => {
      const X = [-1.15, -0.38, 0.38, 1.15], st = X.map((x) => ({ x, y: 0, w: 0.58, h: 1.28, arch: a > 2 ? "round" : 0, as: "dark", deep: 0.16 }));
      const b = p.block(w, d, [{ h, stuff: S, frame: a < 3 ? { bays: 4, rails: [], brace: a === 1 ? "none" : "head", hex: oak } : 0, plinth: a > 2 ? ["ashlar", 0xa99f8a] : ["rubble", tvRubble], open: (k) => k === 0 ? st : k === 1 ? [tvWin(0, 0.7, 0.4, 0.42, { stone: a > 2, mullion: 1 })] : [] }], tvCover(a, { as: a === 3 ? "stone" : "old", rise: 1.25, hip: a === 4 ? [0.35, 0.35] : a === 1 ? false : 0, gableMore: (k) => p.at(0, 0.12, 0.03, () => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.box(0, 0, 0, 0.44, 0.52, 0.04, "lrft"); }) }));
      // half doors and who looks over them
      X.forEach((x, i) => p.at(x, 0, d / 2, () => { p.use("board", i % 2 ? 0x8a7354 : 0xe2dccb, { dye: i % 2 ? 0 : 0.9 }), p.box(0, 0.05, -0.02, 0.54, 0.6, 0.05, "lrfbt"), p.use("oak", oak), p.box(0, 0.64, -0.02, 0.58, 0.05, 0.08, "lrfbt"); i !== 1 && p.at(0, 0, -0.1, () => p.horse([0x6e4a30, 0, 0xb9b0a2, 0x3b2c22][i])); }));
      if (a > 1) for (const x of a === 4 ? [-0.85, 0.85] : [0]) p.at(x, b.y + b.roof.at(b.d / 2 - 0.05), b.d / 2 - 0.05, () => p.dormer(0.6, 0.6, 0.85, { wall: ["board", 0x8b775d], window: { as: "dark" }, roof: tvCovers[a === 2 ? "wood" : a === 3 ? "stone" : "old"] })), p.at(x, b.y + b.roof.at(b.d / 2 - 0.05) + 0.08, b.d / 2 - 0.02, () => p.keep(() => { p.use("thatch", 0xb99d5c), p.box(0, 0, 0, 0.34, 0.22, 0.12, "lrft", 0.28, 0.04); }));
      if (a > 2) p.at(0, b.y + b.roof.top - 0.18, 0, () => { p.use("board", 0xd9d0bc), p.sides(0.5, 0.5, (l) => p.wall(l, 0.5, { open: [{ x: 0, y: 0.2, w: 0.28, h: 0.24, as: "dark", deep: 0.04 }] })), p.at(0, 0.5, 0, () => { tvRoof(p, 0.5, 0.5, a, { as: a === 3 ? "stone" : "old", rise: 0.62, hip: 1, eave: 0.1, verge: 0.1, sag: 0, rafters: false, ridgeSize: 0.045 }), p.finial(0.62, { vane: true }); }); });
      else p.at(-w / 2 - 0.02, b.y + b.roof.top - 0.05, 0, () => p.flag(0.95, 0.8, { turn: -0.5 }));
      p.at(0, h - 0.30, d / 2 + 0.05, () => p.shield(0.32));
    });
    p.late(() => {
      p.at(-1.25, 0, 0.75, () => p.trough(0.95)), p.at(1.42, 0, 0.95, () => p.hay(0.42, 0.62)), p.at(0.95, 0, 1.4, -1.45, () => p.cart({ load: "hay" })), p.at(-0.2, 0, 0.75, () => p.barrel());
    });
    const E = (w0) => a === 4 ? (p.use("ashlar", tvStone), p.box(0, 0, 0, w0, 0.42, 0.14, "lrfb"), p.use("ashlar", tvDressed), p.box(0, 0.41, 0, w0 + 0.05, 0.07, 0.2, "lrfbtu")) : p.rail(w0, 0.62);
    p.at(-1.86, 0, 0.95, Mt, () => E(1.7)), p.at(-1.15, 0, 1.84, () => E(1.35)), p.at(1.86, 0, 0.95, Mt, () => E(1.7));
    p.height = [3.4, 3.4, 4.0, 4.0][a - 1];
  }
  function tvAbbey(p, o) {
    // A chapel of oak and straw, then a parish church, at last a small minster with a spire
    const a = o.age, oak = tvOak[a - 1], S = a === 1 ? ["plaster", 0xc9b78f] : a < 4 ? ["rubble", a === 2 ? tvRubble : 0xaca18b] : ["ashlar", 0xc3b8a2], T = ["ashlar", tvDressed], arch = a === 4 ? "point" : "round";
    const cover = (q = {}) => tvCover(a, { as: "grey", ...(a > 1 ? { ridge: a > 2 ? "lead" : "board", ridgeHex: 0x8f918c, ridgeSize: 0.05 } : {}), ...q }), light = (x, y, w, h) => tvWin(x, y, w, h, { stone: a > 1, arch: a > 1 ? arch : 0, mullion: w > 0.36 ? 1 : 0, glass: a > 2 ? 0x4a5a86 : 0x3e4a50 });
    // nave: its ridge runs away from the street
    const nw = [1.75, 1.75, 1.7, 1.55][a - 1], nl = [2.5, 2.6, 2.9, 2.9][a - 1], nh = [1.45, 1.65, 1.95, 2.45][a - 1], nz = [-0.25, -0.35, -0.42, -0.42][a - 1], rise = [1.35, 1.25, 1.35, 1.35][a - 1];
    const bays = [-0.95, -0.32, 0.32, 0.95];
    p.at(0.0, 0, nz, -Mt, () => {
      const b = p.block(nl, nw, [{ h: nh, stuff: S, frame: a === 1 ? { bays: 4, rails: [], brace: "foot", hex: oak } : 0, quoins: a > 1 && a < 4 ? T : 0, plinth: a > 1 ? ["ashlar", 0xa99f8a] : ["rubble", tvRubble], open: (k) => k === 0 || k === 2 ? (a === 1 ? [-0.6, 0.5] : bays).map((x) => light(x * (nl / 2.8), a === 4 ? 1.22 : 0.62, a === 4 ? 0.36 : 0.26, a === 1 ? 0.5 : a === 4 ? 0.92 : 0.82)) : k === 3 ? [light(0, 0.8, 0.5, Math.min(1.2, nh - 1.0))] : a === 1 ? [tvDoor(0, 0.72, 1.22, { dye: 1, leaves: 2 })] : [] }], cover({ rise, verge: a === 4 ? 0.08 : 0.16, ends: a > 2 ? "cope" : "barge", gable: S, gableFrame: a === 1 ? {} : false }));
      if (a === 4) {
        // side aisles under their own low roofs, with buttresses between the lights
        for (const s of be) p.at(0, 0, s * (nw / 2 + 0.24), s > 0 ? 0 : Math.PI, () => {
          p.use(...S), p.wall(nl - 0.3, 1.02, { open: bays.map((x) => light(x * 0.95, 0.34, 0.26, 0.5)) }); for (const e of be) p.poly([[e * (nl / 2 - 0.15), 0, 0], [e * (nl / 2 - 0.15), 0, -0.26], [e * (nl / 2 - 0.15), 1.34, -0.26], [e * (nl / 2 - 0.15), 1.02, 0]], [e, 0, 0]);
          p.use("lead", 0x9b9d98); { const L = nl - 0.2, n = p.far ? 1 : 9; for (let i = 0; i < n; i++) { const x = -L / 2 + L * i / n, e = x + L / n; p.piece(), p.quad([x, 0.97, 0.09], [e, 0.97, 0.09], [e, 1.39, -0.29], [x, 1.39, -0.29]), p.state.tone = 1, p.far || p.beam([e, 0.985, 0.09], [e, 1.405, -0.29], 0.028, 0.028); } p.box(0, 0.93, 0.09, L, 0.045, 0.02, "f"); }
          p.use(...S); for (const x of [-1.27, -0.63, 0, 0.63, 1.27]) p.at(x, 0, 0, () => { p.buttress(0.14, 0.26, 1.25); p.use(...T), p.box(0, 1.25, 0.06, 0.12, 0.2, 0.12, "lrfb"), p.box(0, 1.45, 0.06, 0.14, 0.26, 0.14, "lrfb", 0.01, 0.01), p.beam([0, 1.34, 0.04], [0, 2.05, -0.26], 0.07, 0.1), p.use(...S); });
        });
      } else if (a > 1) { p.use(...S); for (const s of be) for (const x of [-1.27, -0.63, 0, 0.63, 1.27]) p.at(x * nl / 2.8, 0, s * nw / 2, s > 0 ? 0 : Math.PI, () => p.buttress(0.17, 0.2, nh * 0.86)); }
      if (a === 1) p.at(nl / 2 - 0.42, b.y + b.roof.top - 0.2, 0, () => { p.use("oak", oak); for (const s of be) p.box(0, 0, s * 0.2, 0.09, 0.85, 0.09, "lrfb"); p.use("gilt", 0x8a6a34), p.at(0, 0.42, 0, () => p.turn([[0.12, 0], [0.09, 0.12], [0.06, 0.2], [0, 0.24]], 9)), p.at(0, 0.82, 0, -Mt, () => { p.use("shingle", 0x877763), p.roof(0.5, 0.42, { rise: 0.34, eave: 0.1, verge: 0.08, sag: 0, ridge: "board", rafters: false }); }), p.at(0, 1.18, 0, () => tvCross(p, 0.3)); });
      if (a > 2) p.at(-nl / 2 + 0.05, nh + rise + 0.18, 0, () => tvCross(p, 0.3));
    });
    if (a > 1) {
      // the west tower with the rose over the door
      const tw = [0, 1.32, 1.42, 1.5][a - 1], th = [0, 3.0, 3.55, 3.85][a - 1], z = 1.02;
      p.at(0, 0, z, () => {
        p.sides(tw, tw, (w, k) => {
          p.use(...S), p.wall(w, th, { open: k === 0 ? [tvDoor(0, 0.74, 1.38, { arch, dye: 1, leaves: 2, deep: 0.18, step: false }), { ...light(0, th - 0.88, 0.42, 0.64), as: a > 2 ? "tvLouvre" : "dark" }] : [...(k === 2 ? [] : [light(0, 1.0, 0.24, 0.62)]), { ...light(0, th - 0.88, 0.42, 0.64), as: a > 2 ? "tvLouvre" : "dark" }] });
          if (!k) p.at(0, a === 2 ? 1.78 : a === 3 ? 2.1 : 2.2, 0.0, () => p.rose(a === 2 ? 0.26 : 0.36, { n: a === 2 ? 6 : 8 }));
        });
        p.use(...T), p.quoins(tw, tw, th, { size: 0.17, high: 0.2 }), p.band(tw, tw, 1.52, 0.08, 0.05), p.band(tw, tw, th - 1.02, 0.08, 0.05);
        a > 2 && [0, 1, 2, 3].forEach((k) => p.at(0, 0, 0, k * Mt, () => { p.use(...S); for (const s of be) p.at(s * (tw / 2 - 0.1), 0, tw / 2, () => p.buttress(0.18, 0.2, th * 0.62)); }));
        p.at(0, th, 0, () => {
          if (a === 2) tvRoof(p, tw, tw, 2, { rise: 1.15, hip: 1, eave: 0.18, verge: 0.18, sag: 0, rafters: false }), p.at(0, 1.2, 0, () => tvCross(p, 0.34));
          else {
            p.use(...T), p.sides(tw + 0.08, tw + 0.08, (w) => p.crenels(w, { n: 4, t: 0.12, low: 0.14, high: 0.15, gap: 0.16, loops: false }));
            for (const s of be) for (const t of be) p.at(s * tw * 0.49, 0, t * tw * 0.49, () => { p.use(...T), p.box(0, -0.1, 0, 0.17, 0.52, 0.17, "lrfb"), p.box(0, 0.42, 0, 0.2, 0.42, 0.2, "lrfb", 0.012, 0.012); });
            // an eight-sided spire of lead
            p.at(0, 0.05, 0, () => { p.tvSpire(8, tw * 0.42, a === 3 ? 1.55 : 2.15), p.at(0, a === 3 ? 1.5 : 2.1, 0, () => tvCross(p, 0.4)); });
          }
        });
        if (a > 2) p.at(0, 1.62, tw / 2 + 0.05, () => p.shield(0.24)); else for (const s of be) p.at(s * 0.52, 1.5, tw / 2 + 0.06, () => p.banner(0.24, 0.78, { tail: "point" }));
        a > 2 && p.at(0, 0, tw / 2 + 0.42, () => { p.use("ashlar", 0xa79d89, { wear: 0.25 }), p.steps(1.15, 2, 0.06, 0.2, { inset: 0.14 }); });
      });
    }
    // the churchyard
    p.at(0, 0, 1.62, () => p.ground(1.5, 0.8, { stuff: a > 1 ? "cobble" : "soil", hex: a > 1 ? 0x958b7b : 0x7d6a50 }));
    for (const [x, z, t] of [[1.45, 1.2, 0.1], [1.62, 0.7, -0.15], [1.25, 0.72, 0.05]]) p.at(x, 0, z, t, () => p.keep(() => { p.use("ashlar", 0x9a917f), p.lean(0, (p.rnd() - 0.5) * 0.12, () => { p.box(0, 0, 0, 0.2, 0.3, 0.06, "lrfbt"), p.box(0, 0.3, 0, 0.2, 0.07, 0.06, "lrfbt", 0.08); }); }));
    p.late(() => {
      p.at(-1.5, 0, 0.95, () => p.bush(0.34, 0x4c6236)), p.at(-1.42, 0, 1.5, () => p.bed(0.7, 0.5)), p.at(1.5, 0, 1.68, () => p.bush(0.24, 0x55703c));
    });
    for (const s of be) p.at(s * 1.86, 0, 0, Mt, () => { if (a < 3) p.wattle(3.5, 0.34); else p.use("rubble", tvRubble), p.box(0, 0, 0, 3.6, 0.34, 0.15, "lrfb"), p.use(...T), p.box(0, 0.33, 0, 3.64, 0.06, 0.2, "lrfbtu"); });
    p.height = [4.0, 4.9, 5.7, 6.5][a - 1];
  }
  function tvCross(p, h) { p.keep(() => { p.use("gilt", 0xcfa046), p.box(0, 0, 0, 0.035, h, 0.035, "lrfbt"), p.box(0, h * 0.58, 0, h * 0.62, 0.035, 0.035, "lrfbtu"); }); }
  function tvWorkshop(p, o) {
    // Where the great engines are made: a high open hall, a crane, half a trebuchet on trestles
    const a = o.age, oak = tvOak[a - 1], h = a > 2 ? 1.95 : 1.8;
    p.at(0, 0, 0.8, () => p.ground(3.6, 2.2, { stuff: "soil", hex: 0x8a7354 }));
    p.at(-0.25, 0, -0.85, () => {
      const s = tvShed(p, 3.0, 1.6, h, a, { bays: 2, roof: { as: a === 3 ? "silver" : "brown", rise: 1.15 }, side: [tvWin(0, 0.8, 0.5, 0.5, { stone: a > 2 })] });
      p.at(-0.85, 0, -0.1, () => p.table(1.0, 0.5)), p.at(-0.5, 0, -0.5, () => p.rack(0.9)), p.at(0.8, 0, -0.35, () => p.planks(1.0, 0.6, 0.75));
      a > 1 && p.at(-1.05, s.y + 0.22, -0.35, () => p.chimney(0.4, 0.4, 1.35, { stuff: a === 4 ? ["brick", tvBrick] : ["rubble", 0x988d7a], pots: a > 2 ? 1 : 0 }));
      a > 2 && p.at(0.45, s.y + s.roof.at(0.62), 0.62, () => p.dormer(0.62, 0.6, 0.8, { roof: tvCovers[a === 3 ? "silver" : "brown"] }));
      p.at(0, h - 0.34, 0.80, () => p.shield(0.4)); for (const s1 of be) p.at(s1 * 1.42, h - 0.28, 0.80, () => p.banner(0.34, 0.9, { tail: "swallow" }));
      p.at(-1.5, s.y + 1.1, 0, () => p.flag(0.9, 0.85, { turn: -0.5 }));
    });
    p.late(() => {
      // the crane
      p.at(1.35, 0, 0.35, () => p.keep(() => {
        p.use("oak", oak), p.box(0, 0, 0, 0.9, 0.12, 0.16, "lrfbt"), p.box(0, 0, 0, 0.16, 0.12, 0.9, "lrfbt"), p.box(0, 0.1, 0, 0.17, 2.75, 0.17, "lrfb"); for (const s of be) p.beam([s * 0.38, 0.1, 0], [0, 0.9, 0], 0.08), p.beam([0, 0.1, s * 0.38], [0, 0.9, 0], 0.08);
        p.beam([0.12, 2.6, -0.2], [-0.62, 3.0, 1.12], 0.13), p.beam([0, 1.85, 0], [-0.32, 2.82, 0.6], 0.09), p.rope([-0.62, 2.98, 1.12], [-0.62, 1.15, 1.12], 0), p.rope([0.1, 2.62, -0.18], [0.1, 0.75, -0.1], 0.02);
        p.at(-0.62, 0.72, 1.12, 0.3, () => p.crate(0.42)), p.use("oak", 0x7d664b), p.at(0.1, 0.72, 0, () => p.lean(0, Mt, () => p.turn([[0.1, -0.24], [0.1, 0.24]], 8)));
      }));
      // the frame of an engine
      p.at(-0.62, 0, 0.95, 0.12, () => p.keep(() => {
        p.use("oak", 0x8a7354); for (const s of be) { p.box(s * 0.38, 0.14, 0, 0.11, 0.12, 1.4, "lrfbt"), p.beam([s * 0.36, 0.25, 0.5], [s * 0.30, 1.25, 0], 0.09), p.beam([s * 0.36, 0.25, -0.5], [s * 0.30, 1.25, 0], 0.09); } for (const z of [-0.5, 0.5]) p.box(0, 0.15, z, 0.72, 0.1, 0.11, "lrfbt"); p.beam([-0.42, 1.24, 0], [0.42, 1.24, 0], 0.08);
        p.beam([0, 0.42, 0.72], [0, 1.95, -0.72], 0.1), p.use("iron", twIron), p.box(0, 0.26, 0.66, 0.32, 0.32, 0.3, "lrfbtu");
      }));
      p.at(-1.55, 0, 0.75, 0.5, () => p.lean(-0.24, 0, () => { p.at(0, 0.42, 0, Mt, () => p.wheel(0.42)); })), p.at(-1.2, 0, 1.62, 0.1, () => p.logs(1.05, 3, 0.11)), p.at(0.5, 0, 1.55, () => p.stones(8, 0.12)), p.at(1.5, 0, 1.6, () => p.stores(3));
    });
    p.height = [3.6, 3.7, 4.0, 4.0][a - 1];
  }
  twBook("vale", { farm: tvFarm, mill: tvMill, camp: tvCamp, mine: tvMine, smith: tvSmith, market: tvMarket, barracks: tvBarracks, range: tvRange, stable: tvStable, abbey: tvAbbey, workshop: tvWorkshop });
