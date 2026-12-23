  // ===== Skeld builds: field, mill, trades, market and shipyard =====
  function twaNFarm(p, o) {
    // Strips of barley and rye that run away from the lane, a mown meadow with its hay on poles, a wall of field stones
    const a = o.age, W = 3.72; p.use("soil", 0x72603f, { vary: 0 }), p.box(-0.55, 0, 0, W - 1.1, 0.03, W, "lrfbt", W - 1.2, W - 0.1), p.use("turf", 0x86904c, { vary: 0 }), p.box(1.3, 0, 0, 1.1, 0.035, W, "lrfbt", 1.0, W - 0.1);
    const barley = [0xf4e2a2, 0xe8d08c, 0xfbecb6], rye = [0xdccb7c, 0xcfc277, 0xe6d58c];
    for (let i = 0; i < 6; i++) { const x = -1.52 + i * 0.42, leek = i === 5, cut = i === 2, l = cut ? 1.9 : leek ? 2.4 : 3.1; p.use("soil", 0x7d6750), p.box(x, 0, 0, 0.30, 0.075, 3.35, "lrfbt", 0.16, 3.25); p.at(x, 0.05, cut ? -0.62 : leek ? -0.36 : 0, Mt, () => leek ? p.twaCorn(l, 0.24, [0x7f9a62, 0x6f8c5a, 0x93a873], { loose: 1.9, wide: 0.9 }) : p.twaCorn(l, i < 3 ? 0.36 : 0.42, i < 3 ? barley : rye, { loose: 1.05 })); }
    for (const z of [0.62, 0.98, 1.32]) p.at(-0.68, 0.06, z, p.rnd(), () => p.keep(() => { p.use("thatch", 0xcdb878), p.turn([[0.11, 0], [0.06, 0.2], [0.13, 0.42], [0.05, 0.48]], p.far ? 5 : 8); }));
    for (const z of a === 1 ? [-0.7, 0.55] : [-1.1, -0.1, 0.9]) p.at(1.28, 0.02, z, Mt + 0.25, () => p.twaHesje(0.95, { h: 0.78 }));
    const E = W / 2 - 0.1, wall = (w) => a === 1 ? p.wattle(w, 0.32) : p.twaDry(w, 0.26 + 0.03 * a, 0.22); p.at(0, 0, -E, () => wall(W - 0.1)), p.at(-E, 0, 0, Mt, () => wall(W - 0.1)), p.at(E, 0, -0.5, Mt, () => wall(W * 0.66)), p.at(-0.75, 0, E, () => wall(2.0));
    // a cairn with a carved head keeps the crows away and the luck in
    p.at(1.5, 0, 1.5, () => { p.use(...twaNFoot), p.box(0, 0, 0, 0.42, 0.24, 0.42, "lrfbt", 0.26, 0.26), p.use("oak", 0x6d563d), p.beam([0, 0.2, 0], [0, 0.72, 0], 0.075), p.at(0, 0.68, 0, 2.4, () => p.twaBeast(0.62)), p.at(0, 0.62, 0.02, () => p.banner(0.26, 0.42, { tail: "point", wind: 0.7 })); });
    p.height = 0.95;
  }
  // Four arms of split boards with red tips
  function twaNSails(q, R) {
    q.use("oak", 0x5f4c38), q.lean(Mt, 0, () => q.turn([[0.12, -0.16], [0.13, 0.05], [0.05, 0.13], [0, 0.14]], 8));
    for (let i = 0; i < 4; i++) q.lean(0, i * Mt, () => { q.use("oak", 0x7d664b), q.beam([0, 0.02, 0], [0, R, 0], 0.075, 0.06); const n = q.far ? 2 : 6, y0 = R * 0.26, h = (R - y0) / n; for (let j = 0; j < n; j++) { const tip = q.far ? j === n - 1 : j >= n - 2; q.use("board", tip ? 0xe2dccb : j % 2 ? 0xb3a58c : 0xa39478, { dye: tip ? 0.9 : 0, vary: 0.1 }), q.at(0, 0, 0, () => { for (const e of be) q.poly([[-0.09, y0 + j * h + 0.01, 0.02], [0.24, y0 + j * h + 0.01, 0.075], [0.24, y0 + (j + 1) * h - 0.012, 0.075], [-0.09, y0 + (j + 1) * h - 0.012, 0.02]], [-0.15 * e, 0, e]); }); } q.use("oak", 0x6a553e), q.beam([0.17, y0, 0.05], [0.17, R - 0.02, 0.05], 0.03); });
  }
  function twaNMill(p, o) {
    // a small body of boards that turns on a cairn of field stones
    const a = o.age, h0 = [0.95, 1.1, 1.3, 1.45][a - 1], cover = [twaNDeal, twaNPine, twaNTar, twaNSlab][a - 1];
    if (a < 3) p.use(...twaNFoot), p.turn([[1.12, 0], [1.02, 0.3], [0.90, h0 * 0.72], [0.78, h0], [0.3, h0 + 0.03]], p.far ? 9 : 13); else { p.use("rubble", 0x9f9887), p.turn([[1.08, 0], [1.02, 0.3], [0.92, h0 - 0.12]], p.far ? 10 : 16, { cap: false }), p.use("ashlar", 0xaaa392), p.at(0, h0 - 0.12, 0, () => p.turn([[0.92, 0], [0.99, 0.04], [0.99, 0.12], [0.3, 0.13]], p.far ? 10 : 16)); p.at(0, 0, 0.93, () => p.keep(() => { p.use("ashlar", 0xaaa392), p.wall(0.86, 1.18, { open: [twaND(0, 0.6, 1.0, { arch: "round", deep: 0.12, step: false })] }); for (const s of be) p.quad([s * 0.43, 0, 0], [s * 0.43, 0, -0.3], [s * 0.43, 1.18, -0.3], [s * 0.43, 1.18, 0]); })); }
    p.use("oak", twaTar), p.box(0, h0 - 0.05, 0, 0.3, 0.3, 0.3, "lrfb"); for (const t of be) p.box(0, h0 + 0.10, t * 0.36, 1.2, 0.13, 0.13, "lrfbu"), p.box(t * 0.36, h0 + 0.02, 0, 0.13, 0.12, 1.25, "lrfbu");
    const w = 1.5, d = 1.2, h = 1.5, y = h0 + 0.2; let R; p.at(0, y, -0.02, -Mt, () => {
      p.use("board", 0x3a2f25, { ao: 0.7 }), p.box(0, 0, 0, w, 0.02, d, "u"); R = twaNRoom(p, w, d, h, { kind: "stave", hex: twaNPlank[a - 1], bays: 2, open: (l, k) => k === 1 ? [twaNW(-0.3, 0.2, 0.24, 0.26, { shutters: 0 })] : k === 2 ? [twaNW(0, 0.75, 0.28, 0.3, { shutters: 1 })] : k === 3 ? [] : [], roof: { cover, tan: 1.15, eave: 0.18, verge: 0.18, beast: a > 1 ? 0.8 : 0, cross: 0.2, comb: a > 2 } });
      p.at(-w / 2, 0, 0, -Mt, () => { p.use("oak", twaTar), p.beam([0, 0.1, 0.1], [0, -h0 * 0.62, 1.0], 0.1); });
    });
    // the ladder to the door behind, seen at the side
    p.at(0.62, 0, 0.05, Mt, () => p.lean(-0.16, 0, () => p.at(0, 0, 0.5, () => p.ladder(y + 0.25, 0.32))));
    const s = [0.03, y + h * 0.78, w / 2 + 0.24]; p.use("oak", twaTar), p.beam([s[0], s[1], w / 2 - 0.2], [s[0], s[1], s[2] - 0.05], 0.13), p.child("sails", s, 0, (q) => twaNSails(q, 1.58));
    p.at(-0.95, 0, 1.12, 0.2, () => { for (const [x, y0, z] of [[0, 0, 0], [0.3, 0, 0.05], [0.14, 0.24, 0.02]]) p.at(x, y0, z, p.rnd() * 3, () => p.sack()); }), p.at(1.15, 0, 1.0, () => p.stores(3)), p.at(0, 0, 1.22, () => p.ground(1.1, 0.5, { hex: 0x76664d })), p.hens([[-0.4, 1.35], [0.62, 1.35]]);
    p.height = y + R.ridge() + 0.3;
  }
  // Four posts or more and a roof along x; the back may be boarded
  function twaNShed(p, w, d, h, o = {}) {
    const n = o.bays || 2; let R; p.use("oak", twaTar); for (let i = 0; i <= n; i++) for (const t of be) p.box(-w / 2 + 0.07 + (w - 0.14) * i / n, 0, t * (d / 2 - 0.07), 0.13, h, 0.13, "lrfb"); for (const t of be) p.box(0, h - 0.12, t * (d / 2 - 0.07), w + 0.12, 0.13, 0.13, "lrfbu"); for (const t of be) p.box(t * (w / 2 - 0.07), h - 0.12, 0, 0.12, 0.12, d, "fblru");
    if (!p.far) for (let i = 0; i < n; i++) { const x0 = -w / 2 + 0.1 + (w - 0.14) * i / n, x1 = -w / 2 + 0.04 + (w - 0.14) * (i + 1) / n; p.beam([x0, h * 0.7, d / 2 - 0.07], [x0 + 0.3, h - 0.06, d / 2 - 0.07], 0.07), p.beam([x1, h * 0.7, d / 2 - 0.07], [x1 - 0.3, h - 0.06, d / 2 - 0.07], 0.07); }
    if (o.back) p.use(...o.back), p.box(0, 0, -d / 2 + 0.05, w, h - 0.05, 0.08, "lrfb"); if (o.end) p.use(...(o.back || ["board", 0x85735a])), p.box(o.end * (w / 2 - 0.05), 0, 0, 0.08, h - 0.05, d, "lrfb");
    for (const s of be) p.at(s * w / 2, h, 0, s * Mt, () => { p.use("board", 0x85735a), p.gable(d, d / 2 * (o.roof?.tan ?? 1)), p.use("board", 0x4a3d31, { ao: 0.7 }), p.at(0, 0, -0.05, Math.PI, () => p.gable(d, d / 2 * (o.roof?.tan ?? 1))); });
    p.at(0, h, 0, () => R = p.twaKeel(w, () => d / 2, { cover: twaNTurf, tan: 1, eave: 0.22, cross: 0.22, ...o.roof })); return { ...R, ridge: h + R.top };
  }
  function twaNCamp(p, o) {
    // the wood yard: a roof of turf over the split boards, a sledge for the trunks
    const a = o.age, cover = [twaNTurf, twaNDeal, twaNTurf, twaNPine][a - 1]; let R; p.at(0.2, 0, 0.45, () => p.ground(2.5, 2.0, { stuff: "soil", hex: 0x8a7354 }));
    p.at(-0.12, 0, -0.62, () => { R = twaNShed(p, 2.3, 1.2, 1.4, { bays: 2, back: a > 2 ? [...twaNFoot] : ["board", twaNPlank[a - 1]], end: -1, roof: { cover, tan: 1.0, beast: a > 2 ? 0.85 : 0 } }); p.at(-0.5, 0, 0, () => p.planks(1.0, 0.7, 0.72)), p.at(0.62, 0, -0.05, () => p.planks(0.85, 0.55, 0.42)); });
    if (a > 1) p.at(0.4, 1.16, 0.02, () => p.shield(0.32, { round: true })), p.at(-0.62, 1.16, 0.02, () => p.shield(0.32, { round: true }));
    // the sledge, loaded
    p.at(-0.55, 0, 0.92, 0.1, () => p.keep(() => { p.use("oak", 0x7b654a); for (const t of be) p.beam([-0.72, 0.05, t * 0.22], [0.5, 0.05, t * 0.22], 0.06, 0.07), p.beam([0.5, 0.05, t * 0.22], [0.78, 0.3, t * 0.2], 0.055, 0.06); for (const x of [-0.5, 0.1]) p.box(x, 0.08, 0, 0.08, 0.1, 0.6, "lrfbt"); p.at(-0.15, 0.17, 0, () => p.logs(1.25, 2, 0.12)); }));
    p.at(1.12, 0, 0.2, Mt, () => p.logs(1.4, 3, 0.12));
    // a trunk being split with wedges, and the block with the axe
    p.at(0.62, 0, 1.22, -0.15, () => p.keep(() => { p.use("oak", 0x7d6a55), p.at(0, 0.12, 0, () => p.lean(0, Mt, () => p.turn([[0, -0.55], [0.11, -0.55], [0.12, 0.55], [0, 0.55]], 8))), p.use("board", 0xb0905f), p.box(0.05, 0.215, 0, 0.7, 0.03, 0.05, "lrfbt"), p.use("iron", 0x8d9296); for (const x of [-0.15, 0.2]) p.box(x, 0.2, 0, 0.04, 0.12, 0.05, "lrfbt", 0.05, 0.03); }));
    p.at(1.2, 0, 1.2, () => p.keep(() => { p.use("oak", 0x8a7354), p.drum(0, 0, 0, 0.16, 0.26, 8), p.use("oak", 0x8d7352), p.beam([0.02, 0.27, 0], [0.32, 0.55, 0.05], 0.03), p.use("iron", 0x8d9296), p.box(0.02, 0.22, 0, 0.14, 0.1, 0.03); }));
    p.at(-1.32, 0, 1.3, () => p.flag(1.5, 0.65, { kind: "pennon" })); p.height = R.ridge + 0.25;
  }
  function twaNMine(p, o) {
    // a gallery into the hill behind a frame of trunks, turf over it; ore goes out on a barrow way
    const a = o.age; let top = 0; p.at(0.1, 0, 0.75, () => p.ground(2.4, 1.3, { stuff: "soil", hex: 0x77705f }));
    p.at(-0.35, 0, -0.72, () => p.rock(2.4, 1.5, 1.7, { seed: 4 })), p.at(0.85, 0, -0.62, () => p.rock(1.3, 1.5, 1.25, { seed: 7, hex: 0x7a766d })), p.at(-1.15, 0, 0.05, () => p.rock(0.7, 0.9, 0.7, { seed: 3 }));
    // the mouth: a log porch under turf
    p.at(-0.45, 0, 0.2, -Mt, () => { const w = 0.85, d = 1.1, h = 1.34; if (a < 3) p.sides(w, d, (l, k) => k % 2 === 0 ? p.twaLogs(l, h, { hex: twaNLog[a - 1] }) : 0); else p.use("rubble", 0x9f9887), p.sides(w, d, (l, k) => { k % 2 === 0 && p.wall(l, h); }); p.at(w / 2, 0, 0, Mt, () => { p.use("oak", twaTar); for (const s of be) p.box(s * 0.45, 0, 0, 0.2, h, 0.2, "lrfb"); p.box(0, h - 0.06, 0, d + 0.16, 0.18, 0.2, "lrfbtu"), p.use("board", twaNPlank[a - 1]), p.at(0, h + 0.1, 0.02, () => p.gable(d, 0.5)), p.use("plaster", 0x17130f, { ao: 0.4 }), p.box(0, 0, -0.45, 0.74, h - 0.05, 0.04, "f"); }); p.at(0, h + 0.05, 0, () => { const R = p.twaKeel(w + 0.1, () => d / 2, { cover: a === 2 ? twaNDeal : a === 4 ? twaNSlab : twaNTurf, tan: 0.9, eave: 0.18, verge: 0.18, skip: -1, beast: a > 1 ? 0.8 : 0, cross: 0.18 }); top = h + R.top; }); p.at(w / 2 + 0.12, h + 0.24, 0, Mt, () => p.shield(0.30, { round: true })); });
    p.at(-0.45, 0, 0.72, () => { p.use("oak", 0x7d6a55); for (const s of be) p.box(s * 0.16, 0.02, 0.18, 0.05, 0.045, 1.35, "lrfbt"); if (!p.far) for (let i = 0; i < 6; i++) p.use("oak", 0x66523c), p.box(0, 0.0, -0.4 + i * 0.22, 0.48, 0.03, 0.07, "lrfbt"); });
    p.at(-0.45, 0.07, 1.08, () => p.keep(() => { p.use("board", 0x7a664e), p.box(0, 0.12, 0, 0.38, 0.28, 0.52, "lrfb", 0.46, 0.6), p.use("iron", twIron), p.box(0, 0.38, 0, 0.47, 0.03, 0.61, "lrfb"); for (const s of be) for (const t of be) p.at(s * 0.17, 0.07, t * 0.17, Mt, () => p.lean(Mt, 0, () => p.turn([[0.08, -0.02], [0.08, 0.02], [0, 0.02]], 7))); p.at(0, 0.25, 0, () => { p.scale(0.7, 1, 0.9, () => p.stones(8, 0.10, 0x77716a)); }); }));
    // the winding house over the shaft
    p.at(0.78, 0, 0.55, () => { p.at(0, 0, 0, () => p.twaLogRoom(0.72, 0.72, 0.42, () => [], { n: 2, hex: twaNLog[a - 1], over: 0.08 })), p.use("plaster", 0x17130f), p.box(0, 0.25, 0, 0.6, 0.01, 0.6, "t"), p.use("oak", twaTar); const h = 1.35; for (const s of be) p.box(s * 0.38, 0, 0, 0.11, h, 0.11, "lrfb"), p.beam([s * 0.38, h - 0.3, 0.02], [s * 0.38, h, 0.26], 0.06), p.beam([s * 0.38, h - 0.3, 0.02], [s * 0.38, h, -0.26], 0.06); p.at(0, 0.85, 0, () => p.lean(0, Mt, () => p.turn([[0.10, -0.36], [0.10, 0.36]], 8))), p.rope([0, 0.78, 0.1], [0, 0.42, 0.05], 0), p.at(0, h, 0, () => p.twaKeel(0.85, () => 0.34, { cover: a < 3 ? twaNDeal : twaNTar, tan: 1.05, eave: 0.12, verge: 0.12, cross: 0.12, barge: 0.08, tall: 0.13 })); });
    p.at(1.2, 0, 1.18, () => p.stones(9, 0.12, 0x7b756c)), p.at(1.32, 0, 0.0, () => p.flag(1.9, 0.62, { kind: "pennon" })); p.height = Math.max(top, 2.1) + 0.15;
  }
  function twaNSmith(p, o) {
    // a low house of stones half under turf; the work is done under a roof of planks before it
    const a = o.age, st = a < 3 ? twaNFoot : ["rubble", 0x9f9887]; let R; p.at(0.2, 0, 0.8, () => p.ground(2.6, 1.35, { stuff: "soil", hex: 0x5f5548 }));
    p.at(-0.1, 0, -0.68, () => { p.use(...st); if (a < 3) p.box(0, 0, 0, 2.5, 1.32, 1.35, "lrfb", 2.4, 1.28); R = twaNRoom(p, 2.4, 1.28, a < 4 ? 1.34 : 1.42, { kind: "stone", hex: st[1], gable: ["board", twaNPlank[a - 1]], open: (l, k) => k === 0 ? [twaND(-0.62, 0.6, 1.16, { step: false })] : k === 1 && a > 2 ? [twaNW(0, 0.55, 0.34, 0.36)] : [], roof: { cover: [twaNTurf, twaNTurf, twaNTar, twaNSlab][a - 1], tan: 1.0, beast: a > 2 ? 0.9 : 0, cross: 0.24 } }); });
    // hearth and stack of field stones, wide below, narrow above, with a stone on stilts for a hat
    p.at(1.0, 0, -0.02, () => { const H = R.ridge() + 0.5; p.use(...st), p.sides(0.94, 0.78, (l, k) => p.wall(l, 1.1, { open: k ? [] : [{ x: 0, y: 0.36, w: 0.58, h: 0.5, arch: "round", as: "none", deep: 0.4 }] })), p.set({ soot: 0.2 }), p.box(0, 1.1, 0, 0.98, 0.5, 0.82, "lrfb", 0.52, 0.5), p.box(0, 1.6, 0, 0.52, H - 1.6, 0.5, "lrfb", 0.46, 0.44), p.set({ soot: 0 }), p.use("rock", 0x7f7b72); for (const s of be) for (const t of be) p.box(s * 0.16, H, t * 0.15, 0.09, 0.14, 0.09, "lrfb"); p.box(0, H + 0.13, 0, 0.6, 0.07, 0.56, "lrfbtu"), p.smoke(0, H + 0.2, 0), p.use("ember", 0x5a2a18), p.box(0, 0.36, 0.2, 0.54, 0.08, 0.34, "lrfbt", 0.46, 0.26), p.at(0, 0.42, 0.18, () => p.flames(0.3, 0.24)), p.use("plaster", 0x3a2a20, { soot: 0.6 }), p.box(0, 0.36, 0.0, 0.58, 0.5, 0.03, "f"); });
    p.at(-0.45, 0, 0.42, () => { p.use(...(a < 3 ? twaNDeal : twaNPine)), p.at(0, 1.62, -0.42, () => p.tkPent(1.75, { out: 1.05, fall: 0.44, style: "rows" })), p.use("oak", twaTar); for (const s of be) p.box(s * 0.78, 0, 0.5, 0.12, 1.24, 0.12, "lrfb"); p.box(0, 1.14, 0.5, 1.75, 0.11, 0.11, "lrfbtu"); for (const s of be) p.at(s * 0.4, 0.98, 0.56, () => p.shield(0.3, { round: true })); });
    p.at(-0.35, 0, 0.62, 0.3, () => p.anvil()), p.at(-1.0, 0, 0.62, () => p.barrel({ r: 0.19, h: 0.36 })), p.at(0.35, 0, 1.22, -0.3, () => p.grindstone()), p.at(1.28, 0, 1.12, () => p.rack(0.6)), p.at(-1.3, 0, 1.18, () => p.keep(() => { p.use("soil", 0x2c2a27), p.turn([[0.22, 0], [0.17, 0.12], [0, 0.22]], 7); })); p.height = R.ridge() + 0.7;
  }
  function twaNMarket(p, o) {
    // the strand: booths of sail cloth with carved boards, a boat full of wares, the weighing house
    const a = o.age, goods = 0; p.at(0.1, 0, 0.2, () => p.ground(3.6, 3.4, { hex: 0x82745a }));
    p.at(-0.72, 0, -0.98, () => {
      if (a === 1) twaNShed(p, 2.1, 1.35, 1.42, { bays: 2, back: ["board", twaNPlank[0]], roof: { cover: twaNTurf, tan: 1.0, cross: 0.24 } }), p.at(0, 0, -0.1, () => p.stores(4)), p.height = 2.6;
      else {
        // an open hall below, a loft for the furs above
        const w = 2.2, d = 1.5, h = 1.4, f = a > 2 ? 0.16 : 0.08; p.use(...twaNFoot); for (let i = 0; i < 4; i++) for (const t of be) p.box(-w / 2 + 0.12 + i * (w - 0.24) / 3, 0, t * (d / 2 - 0.12), 0.28, f, 0.28, "lrfbt", 0.22, 0.22);
        p.use("oak", twaTar); for (let i = 0; i < 4; i++) for (const t of be) { const x = -w / 2 + 0.12 + i * (w - 0.24) / 3, z = t * (d / 2 - 0.12); p.at(x, f, z, () => p.turn([[0.085, 0], [0.075, 0.9], [0.11, h - f - 0.12], [0.11, h - f]], p.far ? 5 : 8, { cap: false })); } p.box(0, h - 0.1, 0, w + 0.06, 0.12, d + 0.06, "lrfb"), p.use("board", 0x4d3f31, { ao: 0.6 }), p.box(0, h - 0.1, 0, w, 0.02, d, "u"); p.at(-0.4, 0, -0.25, () => p.stores(4)), p.at(0.65, 0, -0.3, () => p.stores(3));
        let R; p.at(0, h, 0, () => { const j = 0.16; R = twaNRoom(p, w + j * 2, d + j * 2, 0.86, { kind: "stave", hex: twaNPlank[a - 1], bays: 4, bows: a > 2, open: (l, k) => k > 1 ? [] : Array.from({ length: k ? 3 : 5 }, (_, i) => ({ x: (i - (k ? 1 : 2)) * 0.44, y: 0.34, w: 0.27, h: 0.32, arch: "round", as: "none", deep: 0.07 })), roof: { cover: [0, twaNPine, twaNGrey, twaNTar][a - 1], tan: 1.0, beast: 0.85 + 0.08 * a, comb: a > 2 } }); p.use("board", 0x4d3f31), p.box(0, 0.05, 0, w, 0.8, d, "fr"); });
        const y = h + R.ridge(); if (a > 2) p.at(0, y - 0.55, 0, () => { const t = p.twaSteps(a === 3 ? [[0.72, 0.72]] : [[0.86, 0.7], [0.5, 0.42]], { cover: a === 3 ? twaNGrey : twaNTar, wall: ["board", twaNPlank[a - 1]], spire: 0.9 }); p.at(0, t - 0.05, 0, () => p.twaVane(0.55, 0.42)); p.height = y - 0.55 + t + 0.3; }); else p.height = y + 0.3;
      }
    });
    // booths: the army's stripes, undyed wool with ochre, and a third in the last ages
    p.at(-0.95, 0, 0.98, 0.06, () => p.twaBooth(1.35, 1.15, 1.32, { beast: 0.6 })), p.at(1.22, 0, -0.62, Mt + 0.05, () => p.twaBooth(1.4, 1.15, 1.32, { dye: 0, hex: 0xb08a4a, pale: 0xcfc4a6, beast: 0.6 }));
    if (a > 1) p.at(0.45, 0, -0.02, 0, () => p.stall(1.0, { goods: [0x8b6a4a, 0xb9a98a, 0x6d5a48, 0xa8894f] }));
    p.at(0.95, 0.03, 1.42, -0.12, () => { p.twaBoat(1.95, { b: 0.33, d: 0.24, high: 0.3, dye: 0.8, beast: 0.55 }), p.at(-0.25, 0.1, 0, () => p.sack()), p.at(0.12, 0.1, 0.05, () => p.barrel()), p.at(0.42, 0.1, 0, () => p.sack()); });
    p.at(-0.05, 0, 0.62, () => p.stores(4)), p.at(-1.72, 0, 0.1, Mt, () => p.twaFish(0.85, { h: 0.95 })), p.at(-0.15, 0, 1.62, () => p.basket(0.15, 0x8b8f93)), p.hens([[0.2, 0.95], [0.1, 1.2]]);
  }
  function twaNWorkshop(p, o) {
    // the shipwrights build engines too: a great boathouse open to the yard, sheer legs, a ram with a wolf's head
    const a = o.age, st = a > 2; let R; p.at(0.1, 0, 0.85, () => p.ground(3.6, 2.1, { stuff: "soil", hex: 0x8a7354 }));
    p.at(-0.62, 0, -0.72, -Mt, () => {
      const w = 2.3, d = 2.1, h = 1.3; p.sides(w, d, (l, k) => { if (k === 1) return; st ? (p.use("rubble", 0x9f9887), p.wall(l, h)) : p.twaLogs(l, h, { hex: twaNLog[a - 1], odd: k % 2 }); p.at(0, 0, -0.14, Math.PI, () => { p.use("board", 0x5b4a39, { ao: 0.6 }), p.wall(l - 0.1, h); }); });
      const t = 1.15, cover = [twaNTurf, twaNDeal, twaNTar, twaNSlab][a - 1]; for (const s of be) p.at(s * w / 2, h, 0, s * Mt, () => { p.use("board", twaNPlank[a - 1]), s < 0 ? p.gable(d, d / 2 * t) : p.at(0, d / 2 * t * 0.5, 0, () => p.gable(d * 0.5, d / 4 * t)), p.use("oak", twaTar), p.box(0, s < 0 ? -0.07 : d / 2 * t * 0.5 - 0.07, 0.03, s < 0 ? d : d * 0.55, 0.12, 0.1, "lrftu"); });
      p.use("oak", twaTar); for (const e of be) p.beam([w / 2 - 0.05, 0, e * (d / 2 - 0.08)], [w / 2 - 0.05, h, e * (d / 2 - 0.08)], 0.17), p.beam([w / 2 - 0.05, h - 0.5, e * (d / 2 - 0.1)], [w / 2 - 0.05, h + 0.42, e * (d / 2 - 0.55)], 0.1);
      p.at(0, h, 0, () => R = p.twaKeel(w, () => d / 2, { cover, tan: t, beast: a > 1 ? 1.15 : 0, cross: 0.3, comb: a > 2, eave: 0.24, verge: 0.24, barge: 0.2 })); R.y = h + R.top;
      p.use("plaster", 0x3b3026, { ao: 0.5 }), p.box(-w / 2 + 0.2, 0.02, 0, 0.03, h, d - 0.2, "r");
      p.at(0.25, 0.12, 0, () => p.twaBoat(1.7, { b: 0.42, d: 0.3, high: 0.3 })); a > 1 && p.at(0, 0, 0, () => p.twaLouver(h + R.top, { w: 0.55, d: 0.34, h: 0.24, cover: a > 2 ? twaNTar : ["board", 0x7d6c58] }));
    });
    for (const s of be) p.at(-0.62 + s * 0.86, 1.22, 0.55, () => p.banner(0.34, 0.86, { tail: "point" }));
    // the ram under its roof of hides
    p.at(1.12, 0, 0.55, -Mt + 0.12, () => p.keep(() => { p.use("oak", 0x6d5740); for (const t of be) p.box(0, 0.2, t * 0.34, 1.35, 0.11, 0.11, "lrfbtu"); for (const x of [-0.5, 0.5]) { for (const t of be) p.beam([x, 0.28, t * 0.34], [x, 1.02, 0], 0.08), p.at(x, 0.22, t * 0.46, 0, () => p.at(0, 0, 0, Mt, () => p.wheel(0.22))); } p.beam([-0.7, 1.02, 0], [0.7, 1.02, 0], 0.08), p.use("oak", 0x7d664b), p.at(0, 0.58, 0, () => p.lean(0, -Mt, () => p.turn([[0, -0.95], [0.12, -0.95], [0.115, 0.8], [0, 0.8]], 8))), p.use("iron", 0x5d5f60), p.at(0.86, 0.46, 0, () => p.twaBeast(0.8, { t: 0.2 })); if (a > 1) { p.use("cloth", 0x9a8465); for (const t of be) p.poly([[-0.62, 1.06, t * 0.02], [0.3, 1.06, t * 0.02], [0.3, 0.6, t * 0.33], [-0.62, 0.6, t * 0.33]], [0, 0.6, t]); } }));
    // sheer legs with a stone in the sling
    p.at(0.15, 0, 1.3, () => p.keep(() => { p.use("oak", 0x7b654a); for (const s of be) p.beam([s * 0.5, 0, 0.1], [0, 2.05, 0], 0.085); p.beam([0, 0, -0.7], [0, 2.05, 0], 0.085), p.rope([0, 1.98, 0.02], [0, 0.72, 0.02], 0), p.use("rock", 0x86827a), p.box(0, 0.42, 0.02, 0.34, 0.28, 0.28, "lrfbtu", 0.28, 0.22); }));
    p.at(-1.35, 0, 1.32, 0.08, () => p.logs(1.05, 3, 0.11)), p.at(-1.3, 0, 0.85, () => p.planks(0.9, 0.35, 0.3)), p.at(1.55, 0, 1.62, () => p.stones(8, 0.12)), p.at(0.85, 0, -1.25, () => p.twaDry(1.6, st ? 0.5 : 0.3)); p.height = R.y + 0.35;
  }
  twBook("fjord", { farm: twaNFarm, mill: twaNMill, camp: twaNCamp, mine: twaNMine, smith: twaNSmith, market: twaNMarket, workshop: twaNWorkshop });
