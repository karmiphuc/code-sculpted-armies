  // ===== How Japan builds: field, mill, trades, market, soldiers' yards and temple =====
  // The roof of a working building by its age: straw, boards under stones, tile, tile with hipped ends. w along the ridge
  function twCjRoofed(p, w, d, a, o = {}) {
    if (a === 1) return p.use("thatch", twCj.straw, { vary: 0 }), p.tkRoof(w, d, { skirt: 0, rise: d * 0.62, eave: 0.2, verge: 0.18, thick: 0.18, curve: 0.06, gable: ["board", 0x86705a], woodHex: 0x5a4735, bargeHex: 0x5a4735, pendant: false, ridge: ["thatch", 0x7d6c4b], ridgeWide: 0.3, cross: Math.max(3, Math.round(w / 0.55)), ...o.straw });
    if (a === 2) return p.twCBoards(w, d, { rise: d * 0.30, ...o.boards });
    return twCjTile(p, w, d, d * (a === 3 ? 0.40 : 0.50), a === 3 ? { skirt: 0, verge: 0.16, lift: 0, eave: 0.26, gable: twCjBoard, ...o.tile } : { skirt: 0.5, eave: 0.28, ...o.tile });
  }
  var twCjWall3 = (a) => a === 1 ? ["board", 0x7f6a51] : a === 2 ? ["plaster", 0xbfa981] : twCjLime, twCjFoot3 = (a) => a === 1 ? 0 : a === 2 ? 0.26 : 0.5, twCjBlack3 = (a) => a > 2 ? twCj.black : 0x5b4b3b;
  // The back of a working building, w long and h high, drawn on the wall: posts, boards along the foot, barred windows at the places in at
  function twCjBack(p, w, h, a, at = [0]) {
    const hex = a > 2 ? 0x57483a : twCj.wood, n = Math.max(2, Math.round(w / 0.9)); if (a > 1) p.twCSkirt(w, a > 2 ? 0.6 : 0.4, [], twCjBlack3(a), 0.03);
    p.use("oak", hex); for (let i = 0; i <= n; i++) p.box(-w / 2 + 0.04 + (w - 0.08) * i / n, 0, 0.02, 0.08, h, 0.06, "lrf"); p.box(0, h - 0.30, 0.012, w, 0.06, 0.04, "ftu");
    for (const x of at) p.at(x, 0.70, 0.02, () => { p.use("oak", hex), p.box(0, -0.04, 0, 0.56, 0.42, 0.05, "lrftu"), p.at(0, 0, 0.027, () => p.twCBars(0.46, 0.34, { deep: 0.03, sill: false })); });
  }
  // Posts under a roof, open to the front: w by d, h to the eaves
  function twCjShed(p, w, d, h, a, o = {}) {
    p.use("oak", a > 2 ? 0x57483a : twCj.wood); const n = o.bays || Math.max(1, Math.round(w / 1.1)); for (let i = 0; i <= n; i++) for (const s of o.back === false ? be : [1]) p.box(-w / 2 + 0.05 + (w - 0.1) * i / n, 0, s * (d / 2 - 0.05), 0.095, h, 0.095, "lrfb"); p.box(0, h - 0.12, d / 2 - 0.05, w, 0.12, 0.08, "lrfbu");
    if (o.back !== false) p.at(0, 0, -d / 2 + 0.03, () => { p.use(...twCjWall3(a)), p.box(0, 0, 0, w, h, 0.06, "lrfb"), p.use("oak", a > 2 ? 0x57483a : twCj.wood); for (let i = 0; i <= n; i++) p.box(-w / 2 + 0.05 + (w - 0.1) * i / n, 0, 0.02, 0.08, h, 0.07, "lrf"); }), p.at(0, 0, -d / 2, Math.PI, () => { const m = Math.max(2, Math.round(w / 0.9)); twCjBack(p, w, h, a, m === 2 ? [w / 4] : m % 2 ? [-w / m, w / m] : [-w / m / 2, w / m / 2]); });
    for (const s of o.ends || []) p.at(s * (w / 2 - 0.03), 0, 0, () => { p.use(...twCjWall3(a)), p.box(0, 0, 0, 0.06, h, d - 0.02, "lrfb"), p.at(s * 0.03, 0, 0, s * Mt, () => p.twCSkirt(d, a > 2 ? 0.6 : 0.4, [], twCjBlack3(a), 0.025)); });
    let R; p.at(0, h, 0, () => { R = twCjRoofed(p, w, d, a, o.roof); }); return R;
  }
  function twCjRice(p, w, d, ripe, wet) {
    // One field: a low bank all round, water or stubble, rice in tufts
    p.use("soil", 0x6f5f48); p.box(0, 0, 0, w, 0.02, d, "t"); if (wet) p.use("lacquer", 0x7a8064, { vary: 0 }), p.box(0, 0.05, 0, w - 0.14, 0.006, d - 0.14, "t");
    const nx = Math.round((w - 0.3) / (p.far ? 0.26 : 0.17)), nz = Math.round((d - 0.3) / 0.19), C = ripe ? [0xe0bf6c, 0xd3ae58, 0xeacb80] : [0xc6d67c, 0xb4c86c, 0xd6e290];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = -w / 2 + 0.15 + (w - 0.3) * (i + 0.5) / nx + 0.03 * (p.rnd() - 0.5), z = -d / 2 + 0.15 + (d - 0.3) * (j + 0.5) / nz + 0.03 * (p.rnd() - 0.5), h = (ripe ? 0.34 : 0.24) + 0.07 * p.rnd(), c = p.pick(C), t = p.rnd() * 3; p.at(x, 0.02, z, t, () => { p.use("thatch", c, { vary: 0 }); for (let b = 0; b < 2; b++) p.at(0, 0, 0, b * 1.57, () => p.grid(1, p.far ? 1 : 2, (u, v, g) => { const k = (p.far ? 0.13 : 0.085) * (0.35 + 0.75 * v); g.x = (u - 0.5) * 2 * k + (ripe ? 0.07 * v * v : 0), g.y = h * (ripe ? v - 0.12 * v * v : v), g.z = 0.03 * v, g.u = (u - 0.5) * k * 2, g.v = v * 0.35, g.t = 0.62 + 0.62 * v, p.state.wave = v * 0.12; })); }); }
    p.state.wave = 0;
  }
  function twCjFarmField(p, o) {
    const a = o.age, W = 3.72; p.use("soil", 0x7f6e4f, { vary: 0 }), p.box(0, 0, 0, W, 0.025, W, "lrfbt", W - 0.1, W - 0.1);
    // four fields on banks of trodden earth, the water let from one to the next
    const F = [[-0.98, -0.92, 1.66, 1.76, 1, 0], [0.92, -1.18, 1.76, 1.24, 0, 1], [0.92, 0.42, 1.76, 1.50, 1, 0], [-0.98, 1.0, 1.66, 1.50, 0, 1]];
    for (const [x, z, w, d, ripe, wet] of F) p.at(x, 0.02, z, () => { twCjRice(p, w, d, ripe, wet); p.use("turf", 0x8a8a55); p.sides(w, d, (l) => p.box(0, 0, 0, l + 0.12, 0.10, 0.17, "lrfbt", l + 0.04, 0.09)); });
    // sheaves hung over a pole to dry
    p.at(0.92, 0.02, 1.52, () => { p.use("oak", twCj.old); for (const s of be) p.beam([s * 0.72 - 0.10, 0, 0.08], [s * 0.72 + 0.05, 0.62, -0.02], 0.035), p.beam([s * 0.72 + 0.10, 0, 0.08], [s * 0.72 - 0.05, 0.62, -0.02], 0.035); p.use("lacquer", 0xa0935c), p.beam([-0.82, 0.56, 0], [0.82, 0.56, 0], 0.035, 0.035); const n = p.far ? 5 : 13; for (let i = 0; i < n; i++) for (const s of be) p.use("thatch", p.pick([0xd9b768, 0xcda957])), p.beam([-0.72 + 1.44 * i / (n - 1), 0.60, 0], [-0.72 + 1.44 * i / (n - 1), 0.16, s * 0.11], p.far ? 0.26 : 0.10, 0.06, false); });
    // the god of the field, and a scarecrow with a straw hat and an old coat of the army
    p.at(-1.62, 0.02, -1.66, 0.5, () => a > 1 ? p.twCHokora(0.95) : p.twCHokora(0.8)), p.at(-0.72, 0.04, 1.05, 0.2, () => p.keep(() => { p.use("oak", 0x7a6248), p.box(0, 0, 0, 0.04, 0.8, 0.04, "lrfb"), p.beam([-0.26, 0.6, 0], [0.26, 0.6, 0], 0.035), p.use("cloth", 0xcfc6b2, { dye: 0.9 }), p.at(0, 0.32, 0, () => p.turn([[0.13, 0], [0.09, 0.28], [0.03, 0.31]], 7, { cap: false })), p.beam([-0.25, 0.6, 0.01], [0.25, 0.6, 0.01], 0.10, 0.09), p.use("thatch", 0xc0a463), p.at(0, 0.74, 0, () => p.turn([[0.18, 0], [0, 0.13]], 9, { cap: false })); }));
    if (a > 1) p.at(1.62, 0.02, 1.62, () => p.twCTub(0.13, 0.2)); if (a > 2) p.at(-1.66, 0.02, 0.02, () => p.tkLantern({ kind: "stone", s: 0.62 })); p.at(1.72, 0, -0.32, () => p.basket(0.13, 0x8a7a40)); if (a > 1) p.at(0.0, 0.03, 1.72, () => p.tkStreamer(0.92, 0.18, { turn: 0.4, plain: true }));
    p.height = 0.95;
  }
  function twCjWheel(q, R) {
    // A water wheel that turns about z, its buckets of board between two rims
    const n = q.far ? 8 : 14; q.use("board", 0x6e5b45); for (const s of be) for (let i = 0; i < n; i++) { const a = i / n * di, b = (i + 1) / n * di, r = R - 0.16; q.quad(...(s > 0 ? [[a, r], [a, R], [b, R], [b, r]] : [[a, R], [a, r], [b, r], [b, R]]).map(([t, k]) => [Math.cos(t) * k, Math.sin(t) * k, s * 0.17])); q.quad(...(s > 0 ? [[a, R], [a, r], [b, r], [b, R]] : [[a, r], [a, R], [b, R], [b, r]]).map(([t, k]) => [Math.cos(t) * k, Math.sin(t) * k, s * 0.13])); }
    q.use("board", 0x857058); for (let i = 0; i < n; i++) { const a = i / n * di, c = Math.cos(a), s = Math.sin(a), d = Math.cos(a + 0.28), e = Math.sin(a + 0.28); const P = [[c * (R - 0.17), s * (R - 0.17), -0.14], [c * (R - 0.17), s * (R - 0.17), 0.14], [d * (R + 0.02), e * (R + 0.02), 0.14], [d * (R + 0.02), e * (R + 0.02), -0.14]]; q.quad(...P), q.quad(P[3], P[2], P[1], P[0]); }
    q.use("oak", 0x5f4d3b); for (let i = 0; i < 4; i++) for (const s of be) { const a = i * Mt / 2 + 0.2; q.beam([Math.cos(a) * -R * 0.93, Math.sin(a) * -R * 0.93, s * 0.15], [Math.cos(a) * R * 0.93, Math.sin(a) * R * 0.93, s * 0.15], 0.05, 0.05, false); } q.lean(Mt, 0, () => q.turn([[0.075, -0.62], [0.075, 0.26], [0, 0.27]], 8));
  }
  function twCjMill(p, o) {
    const a = o.age;
    // the race: water between banks of stone, running past the front
    p.use("rock", 0x8f8b80); for (const z of [0.62, 1.32]) { const n = p.far ? 3 : 9; for (let i = 0; i < n; i++) p.piece(), p.box(-1.45 + 2.9 * (i + 0.5) / n, 0, z + 0.02 * p.rnd(), 2.9 / n - 0.02, 0.12 + 0.05 * p.rnd(), 0.16, "lrfbt", 2.9 / n - 0.05, 0.11); p.state.tone = 1; } p.use("lacquer", 0x5f6b5f, { vary: 0 }), p.box(0, 0.055, 0.97, 2.92, 0.006, 0.58, "t");
    p.at(0.12, 0, -0.55, () => {
      twCjFloor(p, 1.9, 1.5, 1.42, { stuff: twCjWall3(a), rails: [1.16], hex: a > 2 ? 0x57483a : twCj.wood, open: (k) => k === 0 ? [twCjDoor(0.46, 0.66, 1.24, { ajar: 0.4 }), twCjBars(-0.28, 0.7, 0.42, 0.36)] : k === 1 ? [twCjBars(0, 0.62, 0.56, 0.4)] : k === 2 ? twCjRear([-0.32], 0.66) : [], skirt: twCjFoot3(a), skirtHex: twCjBlack3(a) });
      p.at(0, 1.42, 0, () => { const R = a === 1 ? twCjStraw(p, 1.9, 1.5, 1.16, { cross: 4 }) : a === 2 ? p.twCBoards(1.9, 1.5, { rise: 0.52 }) : a === 3 ? twCjStraw(p, 1.9, 1.5, 1.2, { cross: 5, gable: twCjLime }) : twCjTile(p, 1.9, 1.5, 0.82, { skirt: 0.5 }); if (a === 4) p.at(0.0, 0.60, 0, () => { p.use(...twCjLime), p.box(0, 0, 0, 0.62, 0.36, 0.5, "lrfb"), p.at(0, 0.36, 0, () => twCjTile(p, 0.62, 0.5, 0.24, { skirt: 0, eave: 0.12, verge: 0.10, lift: 0, ridgeHigh: 0.08, ridgeWide: 0.09, rafters: false, timber: false, ends: "none" })); }); });
      twCjNoren(p, 0.46, 1.28, 0.80, 0.68, 0.38);
    });
    // the wheel, its bearings, and a plank over the water to the door
    p.use("oak", 0x6b573f); for (const s of be) p.beam([-0.72 + s * 0.30, 0, 1.24], [-0.72 + s * 0.04, 0.92, 1.24], 0.08, 0.08, false); p.box(-0.72, 0.84, 1.24, 0.24, 0.10, 0.12, "lrfbt");
    p.child("sails", [-0.72, 0.90, 0.98], 0, (q) => twCjWheel(q, 0.86)); p.use("board", 0x8d7a5e); for (const x of [0.40, 0.62, 0.84]) p.box(x, 0.17, 0.97, 0.2, 0.05, 0.98, "lrfbt");
    if (a > 1) p.at(1.22, 0, -0.1, Mt, () => p.twCBales(a > 2 ? 4 : 3)); else p.at(1.24, 0, -0.2, () => p.basket(0.17, 0xc0a050));
    p.at(1.24, 0, 0.42, () => p.twCTub(0.15, 0.24)), p.at(-1.18, 0, -0.45, () => { for (const [x, y, z] of [[0, 0, 0], [0.06, 0, 0.34], [0.02, 0.22, 0.16]]) p.at(x, y, z, p.rnd() * 3, () => p.sack()); }), p.at(1.34, 0, 1.5, () => p.tkStreamer(2.3, 0.32, { turn: 0.45 }));
    p.height = [3.0, 2.4, 3.1, 3.0][a - 1];
  }
  function twCjCamp(p, o) {
    const a = o.age; p.at(0, 0, 0.45, () => p.ground(2.8, 1.9, { stuff: "soil", hex: 0x8a7558 }));
    p.at(-0.35, 0, -0.95, () => { twCjShed(p, 1.95, 0.92, 1.36, a, { bays: 2, ends: [-1], roof: { boards: { rise: 0.32 }, tile: { gable: twCjBoard } } }); p.at(0.2, 0, -0.1, () => p.planks(1.3, 0.34, 0.32)), p.at(-0.6, 0, 0.0, Mt, () => p.woodpile(0.6, 0.7)); });
    twCjNoren(p, -0.35, 1.22, -0.48, 1.6, 0.30, { n: 6 });
    // a great trunk propped aslant, and the frame saw that rips it into boards
    p.at(0.42, 0, 0.62, 0.12, () => { p.use("oak", 0x6f5a40); for (const s of be) p.beam([0.52, 0, s * 0.34], [0.52, 1.0, s * 0.03], 0.075); p.box(0.52, 0.78, 0, 0.08, 0.08, 0.4, "lrfbtu"); p.keep(() => p.at(-1.12, 0.10, 0, () => p.lean(0, -Mt + 0.42, () => { p.use("oak", 0x7d5f45), p.turn([[0.17, 0], [0.155, 2.15]], p.far ? 7 : 10, { cap: false }), p.use("oak", 0xc49f6e), p.at(0, 2.15, 0, () => p.turn([[0.155, 0], [0, 0.003]], 10)); }))); p.keep(() => { p.use("iron", 0x7f8486), p.quad([0.10, 0.55, 0.03], [0.62, 0.24, 0.03], [0.66, 0.40, 0.03], [0.14, 0.71, 0.03]), p.use("oak", 0x7a6248), p.beam([0.08, 0.50, 0.03], [0.17, 0.78, 0.03], 0.035), p.beam([0.60, 0.18, 0.03], [0.70, 0.46, 0.03], 0.035); }); });
    p.at(-0.78, 0, 1.12, 0.05, () => p.logs(1.15, 3, 0.125)), p.at(1.12, 0, -0.85, Mt + 0.1, () => p.logs(1.0, 2, 0.13)), p.at(0.95, 0, 1.28, () => p.planks(0.8, 0.26, 0.18));
    p.at(1.32, 0, 0.25, () => p.tkStreamer(2.2, 0.32, { turn: 0.45 })), p.at(-1.32, 0, 0.15, () => { p.use("oak", 0x7a5f45), p.drum(0, 0, 0, 0.17, 0.3, 9, 0.15), p.use("iron", 0x7f8486), p.beam([0.0, 0.34, 0.02], [0.16, 0.40, 0.02], 0.10, 0.03), p.use("oak", 0x9b8058), p.beam([0.08, 0.36, 0.02], [0.32, 0.62, 0.02], 0.03); });
    p.height = 2.4;
  }
  function twCjMine(p, o) {
    const a = o.age; p.at(0.1, 0, 0.7, () => p.ground(2.8, 1.5, { stuff: "soil", hex: 0x857866 }));
    p.at(-0.55, 0, -0.55, () => p.rock(1.75, 1.45, 1.85, { seed: 4 })), p.at(-1.12, 0, 0.0, () => p.rock(0.7, 0.8, 0.95, { seed: 8 })), p.at(0.36, 0, -0.95, () => p.rock(1.0, 0.8, 1.15, { seed: 11, hex: 0x86817a }));
    // the mouth, propped with cedar, a rope against evil over it
    p.at(-0.48, 0, 0.36, () => { p.use("oak", 0x66523f); for (const s of be) p.box(s * 0.42, 0, 0, 0.14, 1.32, 0.16, "lrfb"), p.box(s * 0.42, 0, -0.32, 0.12, 1.28, 0.12, "lrfb"); p.box(0, 1.30, 0, 1.24, 0.15, 0.18, "lrfbtu"), p.box(0, 1.28, -0.32, 1.1, 0.12, 0.14, "lrfbtu"); p.use("board", 0x76634c), p.box(0, 1.42, -0.18, 1.15, 0.05, 0.62, "lrfbtu"); p.use("plaster", 0x15110e, { ao: 0.5 }), p.box(0, 0, -0.36, 0.76, 1.3, 0.03, "f"); p.use("soil", 0x6d6253), p.box(0, 0, -0.16, 0.7, 0.02, 0.5, "t"); p.use("thatch", twCj.rope), p.rope([-0.5, 1.26, 0.12], [0.5, 1.26, 0.12], 0.09, 0.05); if (!p.far) { p.use("cloth", 0xe4ddcb); for (const x of [-0.26, 0, 0.26]) p.box(x, 0.98, 0.13, 0.06, 0.2, 0.01, "fb"); } });
    // the washing shed: board roof, a trough of water, baskets of ore
    p.at(0.92, 0, -0.12, () => { twCjShed(p, 1.05, 1.12, 1.28, a, { back: false, bays: 1, roof: { straw: { rise: 0.62 }, boards: { rise: 0.32, gable: false } } }), p.use("board", 0x7d6a51), p.box(0, 0, -0.1, 0.78, 0.36, 0.42, "lrfb"), p.use("lacquer", 0x5f6b5f, { vary: 0 }), p.box(0, 0.32, -0.1, 0.72, 0.006, 0.36, "t"); });
    twCjNoren(p, 0.92, 1.16, 0.42, 0.92, 0.26, { n: 4 });
    const ore = o.resource === "gold" ? 0xb08d3e : 0x8d897f; for (const [x, z, r] of [[0.30, 0.98, 0.17], [0.66, 1.16, 0.15], [0.02, 1.22, 0.14]]) p.at(x, 0, z, () => p.basket(r, ore, { stuff: "rock" })); p.at(1.18, 0, 1.05, () => p.heap(0.55, 0.3, 0x8d897f, { size: 0.09 })), p.at(-1.18, 0, 1.12, () => p.tkStreamer(2.2, 0.32, { turn: 0.45 }));
    p.use("oak", 0x9b8058), p.beam([-0.02, 0, 0.44], [0.10, 0.72, 0.34], 0.03), p.use("iron", 0x6f7476), p.beam([-0.04, 0.70, 0.40], [0.24, 0.70, 0.29], 0.05, 0.03);
    p.height = 2.3;
  }
  function twCjSmith(p, o) {
    const a = o.age, h = 1.42; p.at(0, 0, 0.7, () => p.ground(2.6, 1.3, { stuff: "soil", hex: 0x7f7263 }));
    p.at(-0.12, 0, -0.42, () => {
      // a closed bay on the right, the forge open to the street on the left
      p.at(0.72, 0, 0, () => twCjFloor(p, 0.98, 1.5, h, { stuff: twCjWall3(a), rails: [1.18], hex: a > 2 ? 0x57483a : twCj.wood, bays: 2, open: (k) => k === 0 ? [twCjBars(0, 0.42, 0.56, 0.56)] : k === 1 ? [twCjDoor(0.2, 0.62, 1.22, { ajar: 0.4 })] : k === 2 ? twCjRear([0], 0.66) : [], skirt: twCjFoot3(a), skirtHex: twCjBlack3(a) }));
      p.at(-0.52, 0, 0, () => { p.use(...twCjWall3(a)), p.box(0, 0, -0.72, 1.5, h, 0.06, "lrfb"), p.at(0, 0, -0.75, Math.PI, () => twCjBack(p, 1.5, h, a, [-0.37])), p.use(...twCjWall3(a)), p.box(-0.72, 0, 0, 0.06, h, 1.5, "lrfb"); p.at(-0.75, 0, 0, -Mt, () => p.twCSkirt(1.5, 0.6, [], twCjBlack3(a), 0.025)); p.use("oak", a > 2 ? 0x57483a : twCj.wood); for (const x of [-0.70, 0.0]) p.box(x, 0, 0.70, 0.09, h, 0.09, "lrfb"); p.box(0, h - 0.13, 0.70, 1.5, 0.13, 0.08, "lrfbu"); });
      const R = (() => { let r; p.at(0, h, 0, () => { r = twCjRoofed(p, 2.5, 1.5, a, { straw: { rise: 0.92 }, boards: { rise: 0.46 }, tile: { rise: a === 3 ? 0.60 : 0.76 } }); }); return r; })();
      // the smoke goes out under a small roof astride the ridge
      const y = h + (a === 1 ? 0.86 : a === 2 ? 0.42 : a === 3 ? 0.54 : 0.66); p.at(-0.55, y, 0, () => { p.use("oak", 0x4c4037); for (const s of be) for (const t of be) p.box(s * 0.30, -0.1, t * 0.16, 0.05, 0.40, 0.05, "lrfb"); p.use("plaster", 0x37302a, { ao: 0.6 }), p.box(0, -0.1, 0, 0.5, 0.36, 0.22, "lrfb"), p.use("board", 0x6b5a48); for (let i = 0; i < 3; i++) p.box(0, -0.02 + i * 0.10, 0, 0.56, 0.055, 0.30, p.far ? "fb" : "lrfbt"); p.at(0, 0.30, 0, () => a === 2 ? p.twCBoards(0.7, 0.4, { rise: 0.15, eave: 0.12, verge: 0.08, gable: false }) : twCjTile(p, 0.7, 0.4, 0.20, { skirt: 0, eave: 0.12, verge: 0.08, lift: 0, ridgeHigh: 0.07, ridgeWide: 0.09, rafters: false, timber: false, ends: "none" })); p.smoke(0, 0.55, 0); });
      // clay hearth with its bed of coals, box bellows, a low anvil in the floor
      p.at(-0.88, 0, -0.30, () => { p.use("mud", 0x8d7355), p.box(0, 0, 0, 0.5, 0.34, 0.56, "lrfbt", 0.46, 0.52), p.box(0, 0.34, -0.20, 0.44, 0.34, 0.12, "lrft"), p.use("ember", 0x6a2f18), p.box(0, 0.345, 0.06, 0.26, 0.03, 0.3, "t"), p.at(0, 0.36, 0.06, () => p.flames(0.2, 0.22)); }), p.at(-0.32, 0, -0.42, () => { p.use("board", 0x8d7857), p.box(0, 0, 0, 0.5, 0.34, 0.26, "lrfbt"), p.use("oak", 0x5f4d3b), p.box(0.32, 0.15, 0, 0.18, 0.03, 0.03, "lrfbt"); }), p.at(-0.42, 0, 0.30, () => { p.use("oak", 0x5f4a36), p.box(0, 0, 0, 0.3, 0.16, 0.24, "lrfbt"), p.use("iron", 0x55585a), p.box(0, 0.16, 0, 0.24, 0.12, 0.15, "lrfbt"); });
      twCjNoren(p, -0.50, h - 0.12, 0.76, 1.3, 0.36, { n: 5 });
    });
    p.at(-1.12, 0, 1.0, () => p.twCTub(0.20, 0.27)), p.at(0.35, 0, 1.05, () => { p.use("oak", 0x6b573f); for (const s of be) p.box(s * 0.42, 0, 0, 0.055, 0.62, 0.055, "lrfb"); for (const y of [0.30, 0.52]) { p.box(0, y, 0.0, 0.9, 0.035, 0.07, "lrfbtu"); } for (const [y, l] of [[0.36, 0.72], [0.58, 0.66]]) p.use("lacquer", 0x3c2a26), p.beam([-l / 2, y, 0.01], [l * 0.1, y + 0.02, 0.01], 0.035, 0.035), p.use("iron", 0xb9bec2), p.beam([l * 0.1, y + 0.02, 0.01], [l / 2, y + 0.05, 0.01], 0.03, 0.012); });
    p.at(1.18, 0, 1.0, () => p.basket(0.17, 0x2f2b28, { stuff: "rock" })), p.at(1.32, 0, 0.62, () => p.tkStreamer(2.3, 0.32, { turn: 0.45 })), a > 2 && p.at(-1.30, 0, 0.45, () => p.woodpile(0.4, 0.4));
    p.height = [2.5, 2.3, 2.6, 2.8][a - 1];
  }
  function twCjMarket(p, o) {
    const a = o.age, cloth = [0xd9d0ba, 0x6d4a52, 0x8f7b4c, 0x55697a, 0x9b5a44];
    p.at(0, 0, 0.6, () => p.ground(3.7, 2.5, { stuff: a > 3 ? "cobble" : "soil", hex: a > 3 ? 0x958d7e : 0x8c7a60 }));
    // the long shop: goods on a raised floor under deep eaves
    const low = 1.42, W = a > 3 ? 2.9 : 3.3, D = 1.3; p.at(a > 3 ? -0.32 : -0.10, 0, -1.02, () => {
      p.at(0, 0, 0, () => { p.use(...twCjWall3(a)), p.box(0, 0, -D / 2 + 0.03, W, low, 0.06, "lrfb"), p.at(0, 0, -D / 2, Math.PI, () => twCjBack(p, W, low, a, [-W * 0.375, W * 0.125])), p.use(...twCjWall3(a)); for (const s of be) p.box(s * (W / 2 - 0.03), 0, 0, 0.06, low, D, "lrfb"), p.at(s * W / 2, 0, 0, s * Mt, () => { p.twCSkirt(D, 0.6, [], twCjBlack3(a), 0.03), p.use("oak", a > 2 ? 0x57483a : twCj.wood); for (const x of [-0.6, 0, 0.6]) p.box(x, 0, 0.02, 0.08, low, 0.05, "lrf"); }); });
      p.use("board", 0x86725a), p.box(0, 0, 0.0, W - 0.1, 0.30, D - 0.06, "ft"), p.use("oak", a > 2 ? 0x57483a : twCj.wood); const n = 4; for (let i = 0; i <= n; i++) p.box(-W / 2 + 0.05 + (W - 0.1) * i / n, 0, D / 2 - 0.04, 0.095, low, 0.095, "lrfb"); p.box(0, low - 0.14, D / 2 - 0.04, W, 0.14, 0.09, "lrfbu");
      p.at(-W * 0.36, 0.30, 0.12, () => p.rolls(0.6, 0.5, cloth)), p.at(-W * 0.12, 0.30, 0.1, () => p.twCBales(2, { r: 0.10 })), p.at(W * 0.12, 0.30, 0.16, () => p.heap(0.6, 0.2, 0x8f9a55, { size: 0.06 })), p.at(W * 0.37, 0.30, 0.1, () => { for (const x of [-0.2, 0.02, 0.24]) p.at(x, 0, 0, () => p.twCTub(0.10, 0.17, { lid: true })); });
      if (a < 4) p.at(0, low, 0, () => { if (a === 3) twCjTile(p, W, D, 0.62, { skirt: 0, verge: 0.18, lift: 0, eave: 0.36 }), p.at(0, 0, 0, () => 0); else p.twCBoards(W, D, { rise: 0.44, eave: 0.34 }); });
      else {
        // an upper floor with barred windows, and a hipped roof
        p.at(0, low + 0.10, 0, () => { p.use(...twCjCover(4)), p.at(0, 0, D / 2 - 0.06, () => p.tkPent(W + 0.1, { out: 0.46, fall: 0.18, curve: 0.2, pitch: 0.22 })); }), p.at(0, low, -0.06, () => { twCjFloor(p, W, D - 0.12, 1.0, { stuff: twCjLime, rails: [], hex: 0x57483a, bays: 5, open: (k) => k === 0 ? [-1.0, 0, 1.0].map((x) => twCjBars(x, 0.34, 0.7, 0.44, { bar: ["oak", 0x6b4335] })) : k === 1 ? [twCjBars(0, 0.34, 0.5, 0.44, { bar: ["oak", 0x6b4335] })] : [] }), p.at(0, 1.0, 0, () => twCjTile(p, W, D - 0.12, 0.72, { eave: 0.30 })); });
      }
      twCjNoren(p, 0, low - 0.12, D / 2 + 0.03, W - 0.3, 0.36, { n: 10 });
    });
    // the drum tower that opens the market and closes it
    if (a > 2) p.at(1.48, 0, 0.36, () => { const H = a > 3 ? 2.75 : 2.35; p.use("oak", 0x57483a); for (const s of be) for (const t of be) p.beam([s * 0.36, 0, t * 0.36], [s * 0.28, H, t * 0.28], 0.09); p.sides(0.66, 0.66, (w) => { for (const y of [0.6, 1.25, 1.8]) p.box(0, y, -0.02 - y * 0.02, w, 0.06, 0.05, "lrfbtu"); }); p.at(0, H - 0.62, 0, () => { p.use("board", 0x86725a), p.box(0, -0.05, 0, 0.86, 0.05, 0.86, "lrfbtu"), p.sides(0.84, 0.84, (w, k) => { p.use(...(a > 3 ? twCjLime : ["board", 0x4d4238])), p.box(0, 0, -0.02, w, 0.24, 0.03, "lrfbt"); }), p.at(0, 0.36, 0.05, () => p.lean(Mt, 0, () => { p.use("lacquer", 0x7a3a2a), p.turn([[0.13, -0.17], [0.17, 0], [0.13, 0.17]], 10, { cap: false, soft: true }), p.use("cloth", 0xd6cbb0), p.at(0, 0.17, 0, () => p.turn([[0.135, 0], [0, 0.002]], 10)); })); }), p.at(0, H, 0, () => twCjTile(p, 0.66, 0.64, 0.40, { eave: 0.24, pitch: 0.19, ridgeHigh: 0.09, ridgeWide: 0.10, endSize: 0.14, rafters: false })); });
    // stalls before it: a board roof on four posts, a cloth on a pole
    const booth = (x, z, w, t, k) => p.at(x, 0, z, t, () => { p.use("oak", twCj.wood); for (const s of be) p.box(s * w / 2, 0, 0.32, 0.06, 1.12, 0.06, "lrfb"), p.box(s * w / 2, 0, -0.32, 0.06, 1.40, 0.06, "lrfb"); p.use("shingle", twCj.board, { dye: 0.05 }), p.at(0, 1.42, -0.38, () => p.tkPent(w + 0.24, { out: 0.98, fall: 0.32, curve: 0, tall: 0.2, seal: false })), p.use("board", 0x8a7659), p.box(0, 0.42, 0.08, w, 0.05, 0.52, "lrfbtu"), p.box(0, 0, 0.30, w, 0.42, 0.03, "fb"); p.at(0, 0.47, 0.08, () => k ? (p.heap(w * 0.42, 0.34, 0xb06a38, { size: 0.05 }), p.at(w * 0.3, 0, 0, () => p.heap(w * 0.3, 0.34, 0x7f8f4c, { size: 0.06 }))) : p.rolls(w * 0.8, 0.36, cloth)); twCjNoren(p, 0, 1.08, 0.37, w - 0.08, 0.22, { n: 4 }); });
    booth(-1.12, 0.86, 1.05, 0.0, 1); if (a < 3) booth(0.72, 0.95, 1.1, -0.12, 0); else booth(0.42, 1.12, 1.05, 0, 0);
    p.at(-0.2, 0, 1.55, () => p.twCBales(2)), p.at(-1.72, 0, 1.55, () => p.twCTub(0.16, 0.26, { lid: true })), p.at(1.45, 0, 1.5, () => p.stores(2)), p.at(1.72, 0, a > 2 ? 1.1 : -0.1, () => p.tkStreamer(2.7, 0.38, { turn: 0.45 })), p.at(-1.80, 0, 0.12, () => p.tkStreamer(2.7, 0.38, { turn: 0.45 }));
    if (a > 2) for (const x of [-1.3, -0.3, 0.7]) p.at(x, 1.36, -0.02, () => p.tkLantern({ kind: "paper", dye: 1, s: 0.24, hang: 0.05 }));
    p.height = [2.4, 2.4, 3.0, 3.7][a - 1];
  }
  // Long spears laid across two trestles
  function twCjSpears(p, w, n = 6) { p.keep(() => { p.use("oak", 0x6b573f); for (const s of be) p.box(s * w * 0.36, 0, 0, 0.06, 0.98, 0.06, "lrfb"), p.box(s * w * 0.36, 0.3, 0.06, 0.05, 0.05, 0.16, "lrfbt"), p.box(s * w * 0.36, 0.86, 0.06, 0.05, 0.05, 0.16, "lrfbt"); const m = p.far ? 3 : n; for (let i = 0; i < m; i++) { const y = 0.34 + 0.58 * i / m, l = w * (0.96 + 0.06 * p.rnd()); p.use("lacquer", i % 2 ? 0x6d3428 : 0x352e2a), p.beam([-l / 2, y, 0.09], [l / 2, y, 0.09], 0.028, 0.028), p.use("iron", 0xb9bec2), p.beam([l / 2, y, 0.09], [l / 2 + 0.2, y, 0.09], 0.03, 0.014); } }); }
  function twCjBarracks(p, o) {
    const a = o.age, h = 1.40; p.at(0.1, 0, 0.62, () => p.ground(3.7, 2.4, { stuff: "soil", hex: a > 2 ? 0x958b78 : 0x86735a }));
    const row = (w, d, o2 = {}) => { twCjFloor(p, w, d, h, { stuff: a === 1 ? ["plaster", 0xb09a74] : twCjWall3(a), rails: [1.14], hex: a > 2 ? 0x57483a : twCj.wood, bays: Math.round(w / 0.55), open: (k) => k === 0 ? o2.front || [] : k === 1 ? o2.side || [twCjBars(0, 0.6, 0.5, 0.42)] : k === 2 ? twCjRear([-1.2, 0, 1.2], 0.70) : [], skirt: a === 1 ? 0.3 : a === 2 ? 0.4 : 0.62, skirtHex: twCjBlack3(a) }); };
    const door = (x) => twCjDoor(x, 0.60, 1.22, { ajar: 0.4 }), bars = (x, w = 0.6) => twCjBars(x, 0.66, w, 0.38, { prop: a === 3 });
    p.at(0.0, 0, -1.12, () => { row(3.5, 1.2, { front: [door(-0.62), door(1.0), bars(-1.35), bars(0.18), a < 4 ? bars(1.52, 0.3) : bars(1.52, 0.3)] }), p.at(0, h, 0, () => { const R = a === 1 ? twCjStraw(p, 3.5, 1.2, 1.12, { cross: 7 }) : a === 2 ? p.twCBoards(3.5, 1.2, { rise: 0.44 }) : twCjTile(p, 3.5, 1.2, a > 3 ? 0.74 : 0.58, a > 3 ? {} : { skirt: 0, verge: 0.16, lift: 0 }); p.smoke(-0.8, R.top, 0); }); });
    if (a === 4) {
      // the gate of two storeys beside the yard
      p.at(1.42, 0, 0.88, Mt, () => {});
    }
    p.at(-1.45, 0, 0.52, () => { const H = a === 1 ? 2.2 : 2.5; if (a < 3) { p.use("oak", 0x6b573f); for (const s of be) for (const t of be) p.beam([s * 0.42, 0, t * 0.42], [s * 0.34, H, t * 0.34], 0.10); p.sides(0.80, 0.80, (w) => { p.beam([-w / 2, 0.3, 0], [w / 2, 1.0, -0.02], 0.05), p.box(0, 1.1, -0.03, w, 0.07, 0.05, "lrfbtu"); }); p.at(0, H - 0.72, 0, () => { p.use("board", 0x7f6b52), p.box(0, -0.05, 0, 1.0, 0.05, 1.0, "lrfbtu"), p.sides(0.98, 0.98, (w) => { p.use("board", a === 1 ? 0x7b674e : 0x4d4238), p.box(0, 0, -0.02, w, 0.36, 0.04, "lrfbt"); }); }); p.at(0, H, 0, () => { a === 1 ? (p.use("thatch", twCj.straw, { vary: 0 }), p.tkPointed(4, 0.40, 0.58, { eave: 0.22, curve: 0.1, thick: 0.14, lift: 0, tip: "none" })) : p.twCBoards(0.78, 0.78, { rise: 0.26, eave: 0.22, verge: 0.2, gable: false }); }), p.at(0, H - 0.44, 0.50, () => p.banner(0.5, 0.95, {})); } else twCjTurret(p, 0.98, 0.98, 0.36, 1.05, 0.74, a, { n: 1, rise: 0.46, out: 0.14 }), p.at(0, 1.28, 0.50, () => p.banner(0.42, 0.86, {})); });
    p.at(0.42, 0, 1.62, () => p.twCMaku(2.4, 0.72, { realm: o.realm, n: 2, y: 0.14 })), p.at(0.55, 0, 0.0, () => twCjSpears(p, 1.7));
    // posts wrapped in straw rope, for the wooden swords
    for (const [x, z] of [[-0.42, 0.72], [0.35, 0.86]]) p.at(x, 0, z, () => { p.use("oak", 0x7a6248), p.box(0, 0, 0, 0.10, 0.98, 0.10, "lrfbt"), p.use("thatch", 0xb49a5e), p.at(0, 0.42, 0, () => p.turn([[0.09, 0], [0.11, 0.04], [0.11, 0.40], [0.09, 0.44]], 9)); });
    p.at(1.28, 0, 0.62, () => p.keep(() => { p.use("oak", 0x6b573f); for (const s of be) p.box(s * 0.30, 0, 0, 0.055, 0.5, 0.055, "lrfb"); p.box(0, 0.46, 0, 0.72, 0.05, 0.10, "lrfbtu"); for (const s of be) p.at(s * 0.20, 0.51, 0, () => { p.use("lacquer", 0x372f2b), p.turn([[0.12, 0], [0.13, 0.06], [0.08, 0.16], [0, 0.18]], 9, { cap: false, soft: true }), p.use("lacquer", 0xe2dccb, { dye: 0.9 }), p.turn([[0.18, -0.03], [0.12, 0.04]], 9, { cap: false }); }); }));
    p.at(1.78, 0, 1.28, () => p.tkStreamer(3.0, 0.40, { turn: 0.45 })), p.at(1.78, 0, 0.42, () => p.tkStreamer(3.0, 0.40, { turn: 0.45 })), p.at(-1.78, 0, 1.45, () => p.tkStreamer(2.8, 0.38, { turn: 0.45 })), p.at(-0.95, 0, 1.55, () => p.twCTub(0.18, 0.28));
    p.height = [3.1, 2.8, 3.3, 3.4][a - 1];
  }
  function twCjRange(p, o) {
    const a = o.age, h = 1.42; p.at(0.45, 0, 0.35, () => p.ground(2.9, 3.0, { stuff: "soil", hex: 0x8f8064 }));
    // the hall of the archers, open along its whole side
    p.at(-1.28, 0, 0.10, Mt, () => {
      p.at(0, 0, 0, () => { p.use("board", 0x86725a), p.box(0, 0, 0, 3.1, 0.26, 1.06, "lrfbt"); p.at(0, 0.0, 0, () => twCjShed(p, 3.1, 1.06, h + 0.12, a, { bays: 4, ends: [-1], roof: { straw: { rise: 0.92 }, boards: { rise: 0.38 }, tile: { rise: a === 3 ? 0.50 : 0.62 } } })); });
      p.at(0, 0.26, -0.40, () => { p.use("oak", 0x6b573f), p.box(0, 0.34, 0, 2.6, 0.05, 0.05), p.box(0, 0.86, 0, 2.6, 0.05, 0.05); const n = p.far ? 6 : 14; for (let i = 0; i < n; i++) p.use("lacquer", i % 3 ? 0x4a2f28 : 0x2f2926), p.beam([-1.2 + 2.4 * i / (n - 1), 0.05, 0.07], [-1.2 + 2.4 * i / (n - 1) + 0.05, 1.05, 0.0], 0.026, 0.026); });
      twCjNoren(p, 0, h - 0.02, 0.52, 2.8, 0.26, { n: 12 });
    });
    // the bank of sand under its own small roof, with plain targets of straw and paper
    p.at(0.72, 0, -1.42, () => {
      p.use("soil", 0xb09a74), p.box(0, 0, 0.02, 2.0, 0.86, 0.62, "lrfbt", 1.86, 0.26); p.use("oak", a > 2 ? 0x57483a : twCj.wood); for (const x of [-1.05, 1.05]) for (const z of [-0.34, 0.30]) p.box(x, 0, z, 0.08, 1.30, 0.08, "lrfb"); p.use(...twCjWall3(a)), p.box(0, 0, -0.34, 2.1, 1.24, 0.05, "lrfb");
      p.at(0, 1.30, -0.02, () => a === 1 ? twCjRoofed(p, 2.1, 0.72, 1, { straw: { rise: 0.46, cross: 0, thick: 0.13, eave: 0.12 } }) : a === 2 ? p.twCBoards(2.1, 0.72, { rise: 0.24, eave: 0.18, gable: false }) : twCjTile(p, 2.1, 0.72, 0.34, { skirt: 0, lift: 0, eave: 0.18, verge: 0.12, ends: "none", ridgeHigh: 0.10 }));
      for (const x of [-0.62, 0, 0.62]) p.at(x, 0.42, 0.30, () => p.lean(Mt - 0.30, 0, () => { p.use("thatch", 0xb39a62), p.turn([[0.19, -0.03], [0.19, 0.03]], p.far ? 8 : 14), p.use("cloth", 0xcfc6b0), p.at(0, 0.033, 0, () => p.turn([[0.165, 0], [0, 0.002]], p.far ? 8 : 14)), p.use("cloth", 0x4a443c), p.at(0, 0.037, 0, () => p.turn([[0.105, 0], [0.070, 0.001]], p.far ? 8 : 14, { cap: false })); }));
    });
    // bales of straw on a stand for shooting close by
    for (const [x, z] of [[0.55, 0.25], [1.32, 0.25]]) p.at(x, 0, z, () => { p.use("oak", 0x6b573f); for (const s of be) p.beam([s * 0.22, 0, 0.12], [s * 0.10, 0.62, 0], 0.045), p.beam([s * 0.22, 0, -0.30], [s * 0.10, 0.62, -0.18], 0.045); p.at(0, 0.62, -0.38, () => p.lean(Mt, 0, () => { p.use("thatch", 0xb99e64), p.turn([[0.19, 0], [0.21, 0.06], [0.21, 0.50], [0.19, 0.56]], p.far ? 7 : 11), p.use("thatch", 0x8d7442); if (!p.far) for (const y of [0.12, 0.28, 0.44]) p.at(0, y, 0, () => p.turn([[0.21, -0.014], [0.222, 0], [0.21, 0.014]], 11, { cap: false })); })); });
    p.at(0.75, 0, 1.62, () => p.twCMaku(2.3, 0.62, { realm: o.realm, n: 2, y: 0.12 })), p.at(1.78, 0, 1.2, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 })), p.at(1.78, 0, -0.65, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 })), p.at(0.15, 0, 1.1, () => p.quiver()), p.at(-0.45, 0, 1.45, () => p.quiver());
    p.height = [2.7, 2.2, 2.4, 2.5][a - 1];
  }
  function twCjStable(p, o) {
    const a = o.age, h = 1.52, d = 1.32, L = 3.5; p.at(0, 0, 0.7, () => p.ground(3.7, 2.3, { stuff: "soil", hex: 0x8a7758 }));
    p.at(0, 0, -1.05, () => {
      p.use(...twCjWall3(a)), p.box(0, 0, -d / 2 + 0.03, L, h, 0.06, "lrfb"), p.at(0, 0, -d / 2, Math.PI, () => twCjBack(p, L, h, a, [-L * 0.375, L * 0.125])), p.use(...twCjWall3(a)); for (const s of be) p.at(s * L / 2, 0, 0, s * Mt, () => { p.use(...twCjWall3(a)), p.box(0, 0, -0.03, d, h, 0.06, "lrfb"), p.twCSkirt(d, a > 2 ? 0.62 : 0.42, [], twCjBlack3(a), 0.03), p.use("oak", a > 2 ? 0x57483a : twCj.wood); for (const x of [-0.6, 0, 0.6]) p.box(x, 0, 0.02, 0.08, h, 0.05, "lrf"); });
      p.use("plaster", 0x2c241c, { ao: 0.6 }), p.quad([-L / 2 + 0.05, 0, -d / 2 + 0.07], [L / 2 - 0.05, 0, -d / 2 + 0.07], [L / 2 - 0.05, h, -d / 2 + 0.07], [-L / 2 + 0.05, h, -d / 2 + 0.07]);
      const n = 5, w = (L - 0.1) / n; for (let i = 0; i <= n; i++) { const x = -L / 2 + 0.05 + w * i; p.use("oak", a > 2 ? 0x57483a : twCj.wood), p.box(x, 0, d / 2 - 0.05, 0.10, h, 0.10, "lrfb"), i && i < n && (p.use("board", 0x7a664e), p.box(x, 0, 0, 0.04, 0.95, d - 0.2, "lrft")); } p.use("oak", a > 2 ? 0x57483a : twCj.wood), p.box(0, h - 0.14, d / 2 - 0.05, L, 0.14, 0.09, "lrfbu");
      for (let i = 0; i < n; i++) p.at(-L / 2 + 0.05 + w * (i + 0.5), 0, 0, () => { if (i === 2) { twCjNoren(p, 0, h - 0.14, d / 2, w - 0.12, 0.42, { n: 3 }); p.at(0, 0, -0.1, () => p.hay(0.26, 0.5)); return; } p.use("oak", 0x77634b); for (const y of [0.42, 0.72]) p.box(0, y, d / 2 - 0.05, w - 0.1, 0.06, 0.05, "fbtu"); if (i !== 3) p.at(0, 0, 0.42, () => p.horse([0x6e4a30, 0x3b2c24, 0, 0, 0x8a6a4a][i])); });
      p.at(0, h, 0, () => { a < 3 ? a === 1 ? twCjStraw(p, L, d, 1.2, { cross: 7 }) : twCjStraw(p, L, d, 1.15, { cross: 7, eave: 0.22 }) : twCjTile(p, L, d, a === 3 ? 0.62 : 0.80, a === 3 ? { skirt: 0, verge: 0.18, lift: 0 } : {}); if (a > 2) p.at(0, a === 3 ? 0.55 : 0.66, 0, () => { p.use("plaster", 0x37302a, { ao: 0.6 }), p.box(0, 0, 0, 0.84, 0.26, 0.24, "lrfb"), p.use("board", 0x6b5a48), [0.03, 0.12, 0.21].forEach((y) => p.box(0, y, 0, 0.9, 0.05, 0.3, p.far ? "fb" : "lrfbt")), p.at(0, 0.26, 0, () => twCjTile(p, 0.9, 0.36, 0.18, { skirt: 0, eave: 0.12, verge: 0.08, lift: 0, ridgeHigh: 0.07, ridgeWide: 0.09, rafters: false, timber: false, ends: "none" })); }); });
    });
    // the ring of rails where young horses are broken in
    const R = (x, z, l, t) => p.at(x, 0, z, t, () => { p.use("lacquer", 0x9d9560); for (const y of [0.34, 0.62]) p.beam([-l / 2, y, 0.03], [l / 2, y, 0.03], 0.05, 0.05); p.use("oak", twCj.old); const m = Math.round(l / 0.7); for (let i = 0; i <= m; i++) p.box(-l / 2 + l * i / m, 0, 0, 0.07, 0.72, 0.07, "lrfbt"); }); R(-0.55, 1.72, 2.4, 0), R(-1.76, 0.95, 1.5, Mt), R(0.66, 1.12, 1.15, Mt);
    p.at(-0.42, 0.62, 1.74, () => { p.use("cloth", 0xe2dccd, { dye: 0.9 }), p.box(0, -0.16, 0, 0.34, 0.24, 0.12, "lrfbt", 0.30, 0.07), p.use("lacquer", 0x4a2f28), p.box(0, 0.08, 0, 0.24, 0.05, 0.12, "lrfbt"); }), p.at(-0.9, 0, 0.8, () => p.hay(0.16, 0.2)), p.at(1.32, 0, 0.35, () => p.trough(0.8)), p.at(1.42, 0, 1.3, () => p.hay(0.3, 0.5)), p.at(1.02, 0, 1.55, () => p.twCTub(0.15, 0.24)), p.at(1.80, 0, 0.75, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 })), p.at(-1.80, 0, 0.12, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 }));
    p.height = [2.9, 2.9, 2.5, 2.8][a - 1];
  }
  function twCjAbbey(p, o) {
    const a = Math.max(o.age, 2), four = o.age > 3, C = twCjCover(3), red = four ? 0x84483a : 0x5f4a39;
    p.at(0, 0, 1.0, () => p.ground(3.6, 1.8, { stuff: "cobble", hex: 0xa79e8b }));
    // the main hall on its stone step
    const W = four ? 2.1 : 2.45, D = four ? 1.72 : 1.9, x = four ? -0.72 : 0.32, z = four ? -0.62 : -0.72;
    p.at(x, 0, z, () => {
      p.use("ashlar", 0xa29b8c), p.box(0, 0, 0, W + 0.62, 0.16, D + 0.62, "lrfbt"); p.at(0, 0.16, 0, () => {
        twCjFloor(p, W, D, 1.46, { stuff: twCjLime, hex: red, size: 0.10, rails: [1.18], bays: 4, open: (k) => k === 0 ? [twCjDoor(0, 0.9, 1.26, { leaves: 2, ajar: 0.5, hex: 0x6b5139 }), twCjPaper(-W * 0.34, 0.48, 0.98, { n: 2 }), twCjPaper(W * 0.34, 0.48, 0.98, { n: 2 })] : k === 1 ? [twCjPaper(-0.4, 0.5, 0.98, { n: 2 }), twCjPaper(0.4, 0.5, 0.98, { n: 2 })] : [] });
        p.at(0, 0, 0, () => p.tkVeranda(W + 0.02, D + 0.02, 0.22, { posts: 0, cover: false }) || 0);
        p.at(0, 1.46, 0, () => { p.use("oak", red); p.sides(W, D, (l) => p.tkBrackets(l, 0.26, 0.24, { tiers: 1, gap: 0.55, hex: red, hex2: red })); p.at(0, 0.22, 0, () => { o.age < 3 ? twCjBark(p, W + 0.1, D + 0.1, 1.12, { eave: 0.46 }) : twCjTile(p, W + 0.1, D + 0.1, four ? 1.04 : 1.22, { eave: 0.46, lift: 0.16, ridgeHigh: 0.2, ridgeWide: 0.17, ends: "owl", endSize: 0.3, gable: ["board", red] }); }); });
        // the stair and the bow-shaped porch
        p.at(0, 0, D / 2, () => { p.use("oak", red); for (const s of be) p.box(s * 0.56, -0.16, 0.66, 0.10, 1.50, 0.10, "lrfb"); p.at(0, 1.44, 0.78, () => p.twCKara(1.50, 0.82, 0.30, { cover: o.age < 3 ? ["shingle", twCj.bark, { dye: 0.05 }] : C, hex: red, dye: 0.8 })); p.use("thatch", twCj.rope), p.rope([-0.52, 1.26, 0.72], [0.52, 1.26, 0.72], 0.10, 0.06); });
      });
    });
    if (four) {
      // a pagoda of three storeys, its mast with nine rings
      p.at(1.12, 0, -0.72, () => { p.use("ashlar", 0xa29b8c), p.box(0, 0, 0, 1.52, 0.22, 1.52, "lrfbt", 1.46, 1.46); p.at(0, 0.22, 0, () => { const lv = (w, h) => ({ w, d: w, h, stuff: twCjLime, open: (k) => [{ x: 0, y: 0.05, w: w * 0.36, h: h * 0.62, deep: 0.05, as: "twCSlide", step: false, hex: 0x6b5139, dye: 0 }], more: (k, l) => { p.use("oak", red); for (const q of [-0.5, -0.2, 0.2, 0.5]) p.box(q * (l - 0.06), 0, 0.012, 0.07, h, 0.04, "lrf"); p.box(0, h - 0.30, 0.02, l, 0.08, 0.05, "ftu"), p.box(0, 0, 0.02, l, 0.07, 0.05, "ftu"); } }); const S = p.tkStack([lv(1.06, 1.22), lv(0.92, 1.06), lv(0.80, 1.0)], { cover: C, brackets: false, skirt: { out: 0.44, fall: 0.24, curve: 0.34, lift: 0.15, pitch: 0.23, rafters: false, under: red }, roof: (y) => { p.at(0, 0, 0, () => { p.use(...C), p.tkPointed(4, 0.40, 0.56, { eave: 0.46, curve: 0.36, lift: 0.16, pitch: 0.23, tip: "none", under: red }); p.at(0, 0.50, 0, () => { p.use("gilt", 0x7d7350), p.box(0, 0, 0, 0.2, 0.12, 0.2, "lrfbt"), p.turn([[0.022, 0.1], [0.018, 1.15], [0, 1.25]], 6, { cap: false }); for (let i = 0; i < (p.far ? 3 : 7); i++) p.at(0, 0.28 + i * (p.far ? 0.24 : 0.10), 0, () => p.turn([[0.03, 0], [0.105 - i * 0.006, 0.012], [0.03, 0.03]], 9, { cap: false })); }); }); } }); }); });
    } else p.at(-1.38, 0, 0.42, () => {
      // the bell under its own roof
      p.use("ashlar", 0xa29b8c), p.box(0, 0, 0, 1.12, 0.20, 1.12, "lrfbt", 1.04, 1.04); p.use("oak", red); for (const s of be) for (const t of be) p.beam([s * 0.42, 0.18, t * 0.42], [s * 0.34, 1.66, t * 0.34], 0.10); p.sides(0.74, 0.74, (l) => { p.box(0, 1.56, 0, l + 0.1, 0.10, 0.08, "lrfbtu"), p.box(0, 0.62, 0.04, l, 0.07, 0.06, "lrfbtu"); }); p.use("iron", 0x6a705c), p.at(0, 0.72, 0, () => p.turn([[0.22, 0], [0.225, 0.06], [0.20, 0.10], [0.19, 0.46], [0.13, 0.60], [0.04, 0.64], [0.04, 0.80]], p.far ? 8 : 12, { cap: false }));
      p.at(0, 1.66, 0, () => o.age < 3 ? twCjBark(p, 0.84, 0.82, 0.66, { eave: 0.32 }) : twCjTile(p, 0.84, 0.82, 0.66, { eave: 0.32, lift: 0.14, pitch: 0.21, gable: ["board", red] }));
    });
    // gate of the shrine that keeps the ground, lanterns, a pine; the cloths carry the arms
    p.at(four ? -0.72 : 0.32, 0, 1.66, () => p.twCTorii(1.06, 1.42, { hex: four ? 0x94452f : 0x7a6248, stuff: four ? "lacquer" : "oak", rope: true })), p.at(four ? 0.22 : 1.28, 0, 1.45, () => p.tkLantern({ kind: "stone", s: 0.95 })), p.at(four ? -1.62 : -0.66, 0, 1.45, () => p.tkLantern({ kind: "stone", s: 0.95 })), p.at(1.58, 0, 1.0, () => p.tkPine(1.5, { turn: 0.4 }));
    for (const s of be) p.at((four ? -0.72 : 0.32) + s * 0.92, 0, 1.18, () => p.tkStreamer(2.7, 0.36, { turn: 0.45 })); four || p.at(-1.60, 0, -1.20, () => p.tkPine(1.9, { turn: 2 }));
    p.height = four ? 5.6 : 3.5;
  }
  function twCjWorkshop(p, o) {
    const a = o.age, h = 1.72; p.at(0, 0, 0.4, () => p.ground(3.7, 3.0, { stuff: "soil", hex: 0x857560 }));
    p.at(-0.35, 0, -0.95, () => { twCjShed(p, 2.8, 1.52, h, a, { bays: 3, ends: [-1], roof: { straw: { rise: 1.0 }, boards: { rise: 0.48 }, tile: { rise: a === 3 ? 0.66 : 0.82 } } }); p.at(-0.75, 0, 0.0, () => { p.table(1.0, 0.46, 0.5), p.at(0, 0.5, 0, () => p.planks(0.8, 0.2, 0.06)); }), p.at(0.45, 0, -0.4, () => p.planks(1.3, 0.4, 0.5)), p.at(1.08, 0, 0.1, 0.5, () => p.wheel(0.34)); twCjNoren(p, 0, h - 0.13, 0.80, 2.5, 0.32, { n: 9 }); });
    // three poles over a beam on its way to a siege engine
    p.at(0.82, 0, 0.92, () => { const H = 2.5; p.use("oak", 0x7d6950); for (const [x, z] of [[-0.78, 0.42], [0.72, 0.52], [0.05, -0.72]]) p.beam([x, 0, z], [x * -0.06, H, z * -0.06], 0.08); p.use("thatch", twCj.rope), p.at(0, H - 0.22, 0, () => p.turn([[0.09, 0], [0.11, 0.06], [0.09, 0.13]], 8, { cap: false })), p.beam([0, H - 0.2, 0], [0, 1.08, 0.05], 0.022, 0.022, false); p.use("oak", 0x9a7c55), p.beam([-0.85, 1.0, 0.10], [0.85, 1.08, 0.0], 0.16, 0.16); });
    // the frame of an engine on the ground, half built
    p.at(-0.92, 0, 0.92, 0.1, () => { p.use("oak", 0x8a7050); for (const s of be) p.box(0, 0.1, s * 0.34, 1.5, 0.12, 0.12, "lrfbtu"), p.beam([-0.42, 0.2, s * 0.34], [0.0, 1.02, s * 0.30], 0.09), p.beam([0.42, 0.2, s * 0.34], [0.0, 1.02, s * 0.30], 0.09); for (const x of [-0.7, 0, 0.7]) p.box(x, 0.08, 0, 0.12, 0.10, 0.80, "lrfbt"); p.use("iron", twIron), p.beam([0, 1.02, -0.42], [0, 1.02, 0.42], 0.06); });
    p.at(1.30, 0, -0.62, Mt, () => p.logs(1.4, 3, 0.12)), p.at(-1.62, 0, 1.55, () => p.stones(8, 0.11)), p.at(-0.2, 0, 1.6, () => p.crate(0.34)), p.at(1.78, 0, 1.55, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 })), p.at(-1.80, 0, 0.25, () => p.tkStreamer(2.9, 0.38, { turn: 0.45 })), a > 3 && p.at(1.66, 0, 0.22, () => p.twCTub(0.17, 0.27));
    p.height = [2.9, 2.6, 2.7, 2.9][a - 1];
  }
  twBook("japan", { farm: twCjFarmField, mill: twCjMill, camp: twCjCamp, mine: twCjMine, smith: twCjSmith, market: twCjMarket, barracks: twCjBarracks, range: twCjRange, stable: twCjStable, abbey: twCjAbbey, workshop: twCjWorkshop });
