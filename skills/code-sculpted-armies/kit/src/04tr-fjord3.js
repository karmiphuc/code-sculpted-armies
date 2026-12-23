  // ===== Skeld at war: tower, keep, walls =====
  // Heights of the decks, the places of the men and the links of the walls are those of the first book (docs/ARCHITECTURE.md, 2).
  function twaDeck(p, w, d, wood) { p.keep(() => { wood ? p.use("board", 0x8b785e, { wear: 0.12 }) : p.use("cobble", 0x9d9482, { vary: 0, wear: 0.15 }); const n = p.far ? 1 : 4; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.box(-w / 2 + (i + 0.5) * w / n, -0.05, -d / 2 + (j + 0.5) * d / n, w / n, 0.05, d / n, "t"); }); }
  // The deck of the keep: beams flush with the floor, between them fields of boards laid this way and that
  function twaNDeck(p, w) {
    p.keep(() => {
      p.use("oak", 0x6d5a45), p.box(0, -0.06, 0, w, 0.05, w, "t"); const X = w / 2 - 0.3, n = 3, q = 2 * X / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.at(-X + (i + 0.5) * q, 0, -X + (j + 0.5) * q, (i + j) % 2 * Mt, () => { const m = p.far ? 1 : 5, e = q - 0.13; for (let k = 0; k < m; k++) p.use("board", p.pick([0x95826a, 0x8a775d, 0xa08d74]), { wear: 0.15 }), p.box(-e / 2 + (k + 0.5) * e / m, -0.03, 0, e / m - 0.015, 0.035, e, "t"); });
      p.use("board", 0x8b785e, { wear: 0.12 }); for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * Mt, () => p.box(0, -0.03, w / 2 - 0.11, w - 0.3, 0.035, 0.21, "t"));
    });
  }
  // A breastwork of split logs w wide with loops between: low where men shoot, higher between. y 0 is the deck. The face lies at z 0
  function twaNBreast(p, w, hex, o = {}) {
    const n = o.n || Math.max(3, Math.round(w / 0.36)) | 1, b = w / n; p.keep(() => {
      for (let i = 0; i < n; i++) { const h = i % 2 ? 0.22 : 0.42; p.use("board", twMix(hex, 0x2a2018, p.rnd() * 0.18), i % 2 ? undefined : { lv: 6 }), p.box(-w / 2 + (i + 0.5) * b, -(o.down ?? 0.36), -0.05, b - 0.012, (o.down ?? 0.36) + h, 0.09, "lrfb"), p.use("oak", twaTar), p.box(-w / 2 + (i + 0.5) * b, h, -0.05, b + 0.01, 0.05, 0.13, "lrfbt"); }
      p.use("oak", twaTar), p.box(0, -(o.down ?? 0.36) - 0.02, 0.01, w + 0.04, 0.12, 0.13, "lrftu"); if (o.rail !== false) p.box(0, 0.03, 0.01, w, 0.07, 0.04, "ft");
    });
  }
  // The corner post of a fighting deck; a beast looks out from its head
  function twaNPost(p, x, z, y0, y1, turn, beast = 0.72) { p.use("oak", twaTar), p.at(x, y0, z, () => { p.box(0, 0, 0, 0.17, y1 - y0, 0.17, "lrfb"), p.at(0, y1 - y0, 0, turn - Mt, () => p.twaBeast(beast)); }); }
  function twaNTower(p, o) {
    const a = o.age, D = 3.6, hex = twaNLog[a - 1], plank = twaNPlank[a - 1], W = [2.2, 2.2, 2.3, 2.36][a - 1], st = a === 4 ? ["rubble", 0x9f9887] : twaNFoot, base = [0.24, 0.75, 1.75, 2.45][a - 1], up = 2.72;
    // the stone feet grow into a stone house, the trunks above grow fewer
    if (a === 1) { p.use(...st); for (const s of be) for (const t of be) p.box(s * 0.98, 0, t * 0.98, 0.5, base, 0.5, "lrfbt", 0.38, 0.38); }
    else p.use(...st), p.sides(W + 0.14, W + 0.14, (w, k) => p.wall(w, base, { step: 0.6, open: a > 2 ? k === 0 ? [twaND(0, 0.68, 1.24, { arch: "round", deep: 0.16 })] : a === 4 ? [{ x: 0, y: 1.35, w: 0.09, h: 0.5, as: "slit", deep: 0.12 }] : [] : [] })), p.use(...st), p.foot(W + 0.14, W + 0.14, 0.4, 0.14, a > 2 ? 1.0 : 0.001);
    if (a === 4) p.use("ashlar", 0xaaa392), p.quoins(W + 0.14, W + 0.14, base, { size: 0.2, high: 0.24 }), p.box(0, base - 0.02, 0, W + 0.24, 0.08, W + 0.24, "lrfbt");
    else if (a > 1) p.use("oak", twaTar), p.box(0, base, 0, W + 0.1, 0.1, W + 0.1, "lrfbt");
    p.at(0, base, 0, () => {
      if (a === 1) {
        twaNRoom(p, W, W, 1.55, { hex, roof: false, open: (l, k) => k === 0 ? [twaND(0, 0.66, 1.2, { step: false })] : [] });
        // above the crib only posts and braces up to the deck
        p.at(0, 1.55, 0, () => { const h = D - base - 1.55 - 0.1; p.use("oak", 0x6d5a45), p.box(0, 0, 0, W + 0.12, 0.12, W + 0.12, "lrfbtu"); for (const s of be) for (const t of be) p.box(s * (W / 2 - 0.1), 0, t * (W / 2 - 0.1), 0.18, h, 0.18, "lrfb"); p.sides(W - 0.15, W - 0.15, (w) => { p.box(0, 0, 0, 0.13, h, 0.13, "lrfb"); for (const s of be) p.beam([s * w / 2, 0.1, 0.04], [s * 0.05, h - 0.05, 0.04], 0.09); }); });
      } else twaNRoom(p, W, W, up - base, { hex, roof: false, open: (l, k) => a === 2 && k === 0 ? [twaND(0, 0.66, 1.2, { step: false })] : a === 2 ? [{ x: 0, y: 0.95, w: 0.2, h: 0.34, as: "window", deep: 0.1, sill: false }] : up - base > 0.8 ? [twaNW(0, 0.28, 0.26, 0.36, { arch: 0 })] : [] });
    });
    if (a > 1) p.at(0, up, 0, () => {
      // the fighting box stands out all round on the ends of the floor beams
      p.use("oak", twaTar); for (let i = 0; i < 4; i++) p.box(-0.9 + i * 0.6, -0.04, 0, 0.14, 0.16, 2.98, "lrfbu"), p.box(0, -0.18, -0.9 + i * 0.6, 2.98, 0.14, 0.14, "lrfbu");
      p.use("board", 0x3f3328, { ao: 0.6 }), p.box(0, 0.10, 0, 2.8, 0.02, 2.8, "u"); p.sides(2.84, 2.84, (w, k) => { p.at(0, 0.12, 0, () => p.twaStaves(w, D - up - 0.40, { wall: ["board", plank], bays: 3, open: [] })); p.use("oak", twaTar); for (const s of be) p.beam([s * 0.98, -0.5, -0.27], [s * 0.98, 0.08, 0.02], 0.09); });
    });
    p.use("oak", twaTar); if (a === 1) for (let i = 0; i < 4; i++) p.box(-0.9 + i * 0.6, D - 0.26, 0, 0.13, 0.18, 2.92, "lrfb");
    p.at(0, D, 0, () => {
      twaDeck(p, 2.84, 2.84, true), p.sides(2.88, 2.88, (w, k) => { p.at(0, 0, 0, () => twaNBreast(p, w - 0.16, plank, { n: 7 })); if (k < 2) for (const x of a > 2 ? [-0.82, 0.82] : [-0.8, 0, 0.8]) p.at(x, -0.02, 0.05, () => p.shield(0.40, { round: true })); });
      for (const [s, t] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) twaNPost(p, s * 1.37, t * 1.37, -0.5, 0.62, Math.atan2(s, t), a === 1 ? 0.62 : 0.8);
      p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(1.08, 0, 1.08, () => p.quiver()), p.at(-1.08, 0, 1.08, () => p.stones(6, 0.075)), p.at(1.1, 0, -1.1, () => p.brazier()), p.at(-1.15, 0, -1.15, () => p.flag(1.75, 1.0, { turn: -0.5 }));
    });
    if (a > 2) [-0.86, 0.86].forEach((x) => p.at(x, up - 0.35, 1.47, () => p.banner(0.36, 1.2, { tail: "point" }))), p.at(1.47, up - 0.35, 0, Mt, () => p.banner(0.6, 1.25, { tail: "swallow" }));
    if (a < 3) p.at(1.3, 0, 0.5, Mt, () => p.lean(-0.06, 0, () => p.ladder(D - 0.6, 0.34))), p.at(-1.25, 0, 0.9, 0.2, () => p.woodpile(0.5, 0.4));
    p.height = 5.3;
  }
  function twaNKeep(p, o) {
    const a = Math.max(3, o.age), D = 4.25, W = 4.24, st = a === 3 ? twaNFoot : ["rubble", 0xa29b8a], hb = a === 3 ? 2.25 : 2.55, hex = twaNLog[a - 1], plank = twaNPlank[a - 1], front = W / 2;
    // the foot: a great house of stones, walls that lean
    const win = (x, y, w = 0.26, h = 0.46) => ({ x, y, w, h, arch: "round", as: "window", stone: true, deep: 0.16, mullion: 0 });
    p.use(...st), p.foot(W, W, 0.8, 0.24, 1.8), p.sides(W, W, (w, k) => { p.use(...st), p.wall(w, hb, { step: 0.6, open: k === 0 ? [{ x: 0, y: 0, w: 1.12, h: 1.75, as: "none", deep: 0.2 }, win(-1.25, 1.35), win(1.25, 1.35)] : [win(-0.85, 1.35), win(0.85, 1.35)] }); });
    if (a === 4) p.use("ashlar", 0xaaa392), p.box(0, hb - 0.02, 0, W + 0.12, 0.1, W + 0.12, "lrfbt"), p.sides(W, W, (w) => { p.box(0, 1.12, 0.02, w - 0.9, 0.09, 0.07, "ftu"); });
    // the gate house: two leaves under a carved gable
    p.at(0, 0, front + 0.02, -Mt, () => { const q = twaNRoom(p, 0.72, 1.6, 1.78, { kind: a === 4 ? "stone" : "stave", hex: a === 4 ? 0xa29b8a : plank, bays: 1, gable: ["board", plank], open: (l, k) => k === 1 ? [twaND(0, 1.0, 1.55, { leaves: 2, step: false, deep: 0.2, arch: a === 4 ? "round" : 0 })] : [], roof: { cover: twaNTar, tan: 1.15, beast: 1.2, eave: 0.12, verge: 0.12, skip: -1, comb: true, gilt: a === 4 } }); p.at(0.36, 0, 0, Mt, () => p.twaPortal(1.0, 1.55, { board: 0.19, curls: a === 3 })); });
    p.at(0, 0, front + 0.48, () => { p.use("ashlar", 0xa79d89, { wear: 0.3 }), p.box(0, 0, 0.0, 1.3, 0.07, 0.28, "lrft"); });
    // the house of trunks on it, and the fighting storey of tarred boards that stands out on beams
    const H = 3.32; p.at(0, hb, 0, () => { p.use("oak", twaTar), p.box(0, -0.02, 0, W - 0.02, 0.14, W - 0.02, "lrfbt"), p.at(0, 0.1, 0, () => twaNRoom(p, W - 0.16, W - 0.16, H - hb - 0.1, { hex, roof: false, over: 0, open: () => [] })); });
    p.at(0, H, 0, () => {
      p.use("oak", twaTar); const n = p.far ? 4 : 7; p.sides(W, W, (w) => { for (let i = 0; i < n; i++) { const x = -1.42 + 2.84 * i / (n - 1); p.box(x, -0.12, 0.12, 0.13, 0.15, 0.5, "lrfu"), i % 2 || p.beam([x, -0.62, -0.03], [x, -0.1, 0.26], 0.09); } });
      p.use("board", 0x3f3328, { ao: 0.6 }), p.box(0, 0.02, 0, W + 0.46, 0.02, W + 0.46, "u"); p.sides(W + 0.5, W + 0.5, (w, k) => { p.at(0, 0.04, 0, () => p.twaStaves(w - 0.7, D - H - 0.42, { wall: ["board", plank], bays: 5, bows: a === 4, open: [] })); });
    });
    p.at(0, D, 0, () => { twaNDeck(p, W + 0.46), p.sides(W + 0.54, W + 0.54, (w, k) => { twaNBreast(p, w - 0.9, plank, { n: 9 }); if (k < 2) for (const x of [-1.3, -0.78, -0.26, 0.26, 0.78, 1.3]) p.at(x, -0.06, 0.05, () => p.shield(0.38, { round: true })); }); });
    // corner towers of staves; those behind carry steep caps in the last age
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const q = 0.94, roofed = t < 0 && !o.civic, h = roofed ? D + (a === 4 ? 1.35 : 1.15) : D + 0.42, y1 = a === 4 ? 2.75 : 2.4; p.use(...st), p.box(0, 0, 0, q + 0.22, y1, q + 0.22, "lrfb", q + 0.06, q + 0.06), p.use("oak", twaTar), p.box(0, y1 - 0.02, 0, q + 0.12, 0.12, q + 0.12, "lrfbt");
      p.at(0, y1 + 0.1, 0, () => p.sides(q, q, (l) => p.twaStaves(l, h - y1 - 0.1, { wall: ["board", plank], bays: 1, open: roofed ? [{ x: 0, y: h - y1 - 0.72, w: 0.24, h: 0.42, arch: "round", as: "window", deep: 0.06, sill: false }] : [{ x: 0, y: 0.7, w: 0.12, h: 0.42, as: "slit", deep: 0.05 }] })));
      if (roofed) p.at(0, h, 0, () => { p.use(...twaNTar); const r = a === 4 ? 1.6 : 1.25; p.roof(q, q, { rise: r, eave: 0.16, verge: 0.16, hip: 1, sag: 0, flare: 0.10, tall: 0.14, rafters: false, ridge: "board" }), p.at(0, r - 0.06, 0, () => s < 0 ? p.flag(1.05, 1.1, { turn: -0.5 }) : a === 4 ? p.twaVane(0.7, 0.5) : p.flag(0.95, 1.0, { turn: -0.5 })); });
      else { p.at(0, h, 0, () => { p.use("board", 0x7d6b54), p.box(0, -0.12, 0, q - 0.05, 0.05, q - 0.05, "t"), p.use("oak", twaTar), p.sides(q + 0.06, q + 0.06, (l) => p.box(0, -0.06, -0.05, l, 0.12, 0.1, "lrfbt")); if (!o.civic || t > 0) p.at(s * 0.3, 0, t * 0.3, Math.atan2(s, t) - Mt, () => p.twaBeast(0.95)); }); if (t < 0) p.at(0, h, 0, () => p.flag(1.5, 1.1, { turn: -0.5 })); }
    });
    p.sides(W, W, (w, k) => { if (k === 1 || k === 3) p.at(0, 3.2, 0.44, () => p.banner(0.7, 1.7, { tail: "swallow" })); if (k === 0) for (const s of be) p.at(s * 1.18, 3.2, 0.44, () => p.banner(0.44, 1.2, { tail: "point" })); });
    if (o.civic) p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); }), p.braziers = true;
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()), p.at(0.74, 0, 0.72, 0.3, () => p.crate(0.26)), p.at(-0.76, 0, 0.74, () => p.basket(0.14, 0x8a7550)); });
    p.height = o.civic ? 6.4 : 7.4;
  }
  function twaNWall(p, o) {
    // field stones below, whole trunks above them, a breastwork of boards. In the last age stone up to the walk.
    const a = o.age, D = 2.5, L = o.links, T = 0.878, hs = a === 2 ? 1.1 : a === 3 ? 1.6 : D, st = a < 4 ? [...twaNFoot, { run: 1 }] : ["rubble", 0x9f9887, { run: 1 }], log = twaNLog[a - 1], plank = twaNPlank[a - 1];
    p.use(...st), p.box(0, 0, 0, T, D - 0.05, T, ""), p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x8b785e, { run: 1, wear: 0.15 }), p.box(0, -0.05, 0, 1, 0.05, 1, "t"); }));
    const face = (w) => { p.use(...st), p.wall(w, hs, { step: 0.5 }); if (hs < D) p.at(0, hs, 0, () => p.twaLogs(p.far ? w : w, D - hs - 0.12, { hex: log, over: 0 })), p.use("oak", twaTar), p.box(0, D - 0.13, -0.02, w, 0.10, 0.12, "ftu"), p.box(0, hs - 0.02, -0.03, w, 0.05, 0.1, "ft"); };
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4;
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          const R = far ? 1.1 : 0.5; if (!far) p.use(...st), p.quad([-T / 2, 0, 0.5], [T / 2, 0, 0.5], [T / 2, 0.02, 0.5], [-T / 2, 0.02, 0.5]);
          for (const s of be) { if (far) p.at(s * T / 2, 0, (R + T / 2) / 2, s * Mt, () => face(R - T / 2)), p.at(s * 0.44, D, (R + 0.5) / 2, s * Mt, () => twaNBreast(p, R - 0.5, plank, { n: 1, down: 0.1 })); }
          if (far) p.keep(() => { p.use("board", 0x8b785e, { run: 1, wear: 0.15 }), p.box(0, D - 0.05, (R + 0.5) / 2, 0.9, 0.05, R - 0.5, "t"); });
          for (const s of be) { const side = k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8); if (!(L & side)) continue; p.use(...st), p.box(s * (T / 2 + 0.03), 0, T / 2 + 0.03, 0.06, hs, 0.06, "lrf"); if (hs < D) p.use("oak", twaTar), p.box(s * (T / 2 + 0.03), hs, T / 2 + 0.03, 0.10, D - hs, 0.10, "lrf"); }
          return;
        }
        p.at(0, 0, T / 2, () => { face(1), p.use(...st), p.box(0, 0, 0.0, 1, 0.42, 0.2, "f", 1, 0.02); if (hs < D) p.use("oak", twaTar), p.box(0, hs, 0.0, 0.13, D - hs, 0.13, "lrf"); if (a === 4) p.use("oak", twaTar), p.box(0, D - 0.16, 0.02, 1, 0.12, 0.12, "ftu"), p.far || [-0.33, 0, 0.33].forEach((x) => p.box(x, D - 0.32, 0.03, 0.1, 0.17, 0.12, "lrfu")); });
        p.at(0, D, T / 2 + 0.07, () => { twaNBreast(p, 1, plank, { n: 3, down: a === 4 ? 0.06 : 0.12 }); });
        if (o.v && (k === 0 || k === 1 || !(L & 3))) p.at(0, D - 0.05, T / 2 + 0.13, () => { for (const x of [-0.27, 0.27]) p.at(x, -0.16, 0, () => p.shield(0.40, { round: true })); });
      });
    }
  }
  function twaNPalisade(p, o) {
    // split trunks set close in a bank of turf, not two of one height
    const D = 1.9, L = o.links; p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x8b785e, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); })); p.use("oak", twOak); for (const s of be) for (const t of be) p.box(s * 0.34, 0, t * 0.34, 0.12, D - 0.05, 0.12, "lrfb");
    const stake = (x, z, h, w, turn) => p.at(x, 0, z, turn, () => { p.piece(), p.use("oak", p.pick([0x86725a, 0x79664f, 0x927f66, 0x6f5e4a])), p.box(0, 0, 0, w, h, 0.12, "lrfb", w, 0.12), p.use("board", 0xb39a72, { vary: 0 }); const y = h + 0.19 + 0.05 * p.rnd(), e = w * 0.2 * (p.rnd() - 0.5); p.poly([[-w / 2, h, 0.06], [w / 2, h, 0.06], [e, y, 0]], [0, 0.2, 1]), p.poly([[-w / 2, h, -0.06], [w / 2, h, -0.06], [e, y, 0]], [0, 0.2, -1]), p.poly([[-w / 2, h, 0.06], [-w / 2, h, -0.06], [e, y, 0]], [-1, 0.3, 0]), p.poly([[w / 2, h, 0.06], [w / 2, h, -0.06], [e, y, 0]], [1, 0.3, 0]); });
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k]; p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x8b785e), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) for (let i = 0; i < 3; i++) stake(s * 0.44, 0.6 + i * 0.2, D + 0.2 + 0.12 * p.rnd(), 0.19, s * Mt); }); return; }
        const n = 6; for (let i = 0; i < n; i++) stake(-0.5 + (i + 0.5) / n, 0.44 + 0.02 * p.rnd(), D + 0.2 + 0.20 * p.rnd(), 1 / n - 0.008, 0);
        p.use("oak", twaTar), p.box(0, 1.46, 0.52, 1, 0.09, 0.06, "fbtu"), p.box(0, 1.5, 0.34, 1, 0.09, 0.07, "fbtu");
        // the bank against the foot, grown over
        p.use("turf", 0x7b7f45), p.box(0, 0, 0.52, 1, 0.42, 0.26, "ft", 1, 0.02), p.far || (p.use("turf", 0x8f8a4d), [-0.3, 0.1, 0.4].forEach((x) => p.box(x, 0.0, 0.60, 0.2, 0.16, 0.12, "lrft", 0.08, 0.01)));
        if (o.v && k < 2) for (const x of [-0.25, 0.25]) p.at(x, 1.62, 0.58, () => p.shield(0.40, { round: true }));
      });
    }
  }
  function twaNGate(p, o) {
    // The way goes along z, one tile wide. 256 and 512: another gate stands at +x or -x and the two share one arch. As in the first book, in trunks and boards.
    const a = o.age, L = o.links, D = 2.85, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, stone = a > 2, st = a === 4 ? ["rubble", 0x9f9887] : twaNFoot, plank = twaNPlank[a - 1], hs = [0.5, 1.0, 1.6, 2.1][a - 1];
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74;
    for (const s of be) if (!join(s)) {
      p.use(...st), p.box(s * 0.63, 0, mid, 0.26, hs, deep + 0.05, "lrfbt", 0.24, deep), p.at(s * 0.74, hs, mid, s * Mt, () => p.twaLogs(deep, D - hs - 0.1, { hex: twaNLog[a - 1], over: 0 })), p.at(s * 0.505, hs, mid, -s * Mt, () => { p.use("board", plank, { tone: 0.8 }), p.wall(deep, D - hs - 0.05); });
      for (const t of be) { const z = t > 0 ? front : -back, open = !(L & (t > 0 ? 4 : 8)); p.at(s * 0.63, 0, z - t * 0.02, t > 0 ? 0 : Math.PI, () => { p.use("oak", twaTar), p.box(0, 0, 0, 0.27, D, 0.2, "lrf"); }); if (open) p.use("oak", twaTar), p.box(s * 0.66, D - 0.05, z + t * 0.02, 0.2, 0.72, 0.2, "lrfb"), p.at(s * 0.66, D + 0.65, z + t * 0.02, Math.atan2(s, t) - Mt, () => p.twaBeast(0.85)); }
    }
    const n = p.far ? 5 : 9, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; const q = Mt * f; return r ? [-0.5 + (1 - Math.cos(q)), 1.575 + 0.5 * Math.sin(q)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1), cx = (w1 - w0) / 2, w = w0 + w1, open = !(L & (s > 0 ? 4 : 8));
      p.use("board", plank); for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.poly([[A[0], A[1], 0], [B[0], B[1], 0], [B[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [B[0], B[1], -deep / 2 - 0.02], [B[0], B[1], 0], [A[0], A[1], 0]); }
      p.use("oak", 0x8d6f49, { vary: 0.06 }); if (!p.far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1), k = 1.26, f = (q) => l && r ? [q[0], q[1] + 0.14] : [q[0] * (join(q[0] > 0 ? 1 : -1) ? 1 : k), 1.575 + (q[1] - 1.575) * k]; p.quad([A[0], A[1], 0.03], [B[0], B[1], 0.03], [...f(B), 0.03], [...f(A), 0.03]); }
      p.use("oak", twaTar), p.box(cx, D - 0.42, 0.03, w, 0.10, 0.12, "lrftu"), p.box(cx, D - 0.12, 0.05, w, 0.12, 0.16, "lrftu");
      if (open) { p.at(cx, D, 0.10, () => twaNBreast(p, w - 0.1, plank, { n: 5, down: 0.08 })), !l && !r && [-0.36, 0, 0.36].forEach((x) => p.at(x, D - 0.02, 0.16, () => p.shield(0.36, { round: true }))); }
    });
    p.at((X(1) - X(-1)) / 2, D, mid, () => p.keep(() => { p.use("board", 0x8b785e, { wear: 0.15 }), p.box(0, -0.05, 0, X(1) + X(-1), 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.76, D, mid, s * Mt, () => { twaNBreast(p, deep - 0.3, plank, { n: 3, down: 0.08 }), p.at(0, -0.22, 0.04, () => p.banner(0.5, 1.2, { tail: "swallow" })); });
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.6, 0.012], [-0.3, 1.6, 0.012], [0, 0, 1.6, 0.6]), p.use("iron", twIron); for (const y of [0.3, 1.2]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...st), p.box(0, 0, 0.9, 0.878, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.44, 0, 0.92, s * Mt, () => twaNBreast(p, 0.36, plank, { n: 1, down: 0.08 })); }); else p.use("board", plank), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), B = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= B[0]) return Math.min(A[1], B[1]) + 0.05; } return 2.0; };
      q.use("oak", 0x6a553e); for (let i = 0; i < 6; i++) { const x = -0.42 + i * 0.168; q.box(x, 0.0, 0, 0.10, y(x), 0.07, "lrfb"); } q.use("iron", 0x45423e); for (let j = 0; j < 4; j++) q.box(0, 0.24 + j * 0.44, 0, 0.99, 0.06, 0.09, "fbtu");
    });
    p.height = 3.8;
  }
  function twaNLookout(p, o) {
    // a crib of trunks, a mast of four legs, a box under a gable with beasts: a beacon stands ready on it
    const a = o.age, D = 3.3, cover = [twaNDeal, twaNTurf, twaNTar, twaNTar][a - 1], hex = twaNLog[a - 1], plank = twaNPlank[a - 1];
    if (a < 3) p.at(0, 0, 0, () => twaNRoom(p, 1.36, 1.36, 0.95, { hex, roof: false, over: 0.1 })), p.use("board", 0x7d6b54), p.box(0, 0.9, 0, 1.3, 0.05, 1.3, "t"); else p.use(...(a === 3 ? twaNFoot : ["rubble", 0x9f9887])), p.box(0, 0, 0, 1.62, 1.25, 1.62, "lrfbt", 1.4, 1.4);
    const y0 = a < 3 ? 0.9 : 1.2; p.use("oak", 0x7a664e); for (const s of be) for (const t of be) p.beam([s * 0.58, y0, t * 0.58], [s * 0.52, D + 1.05, t * 0.52], 0.14);
    p.sides(1.16, 1.16, (w) => { const h = D - 0.25 - y0; p.beam([-w / 2, y0 + 0.05, 0.02], [w / 2 - 0.04, y0 + h, -0.03], 0.07), p.beam([w / 2, y0 + 0.05, -0.02], [-w / 2 + 0.04, y0 + h, -0.07], 0.07); });
    p.at(0, D, 0, () => {
      p.use("oak", twaTar); for (const x of [-0.6, 0, 0.6]) p.box(x, -0.2, 0, 0.09, 0.14, 1.76, "lrfb"); twaDeck(p, 1.7, 1.7, true);
      p.sides(1.72, 1.72, (w, k) => { twaNBreast(p, w, plank, { n: 5, down: 0.14, rail: false }); k < 2 && [-0.42, 0.42].forEach((x) => p.at(x, 0.12, 0.03, () => p.shield(0.38, { round: true }))); });
      p.at(0, 1.05, 0, () => { p.use("oak", twaTar), p.sides(1.04, 1.04, (w) => p.box(0, -0.06, 0, w + 0.06, 0.1, 0.1, "fbtu")), p.at(0, 0, 0, -Mt, () => { for (const s of be) p.at(s * 0.56, 0.04, 0, s * Mt, () => { p.use("board", plank), p.gable(1.1, 0.62); }); const R = p.twaKeel(1.12, () => 0.55, { cover, tan: 1.15, eave: 0.24, verge: 0.24, beast: a > 1 ? 0.8 : 0, cross: 0.2, barge: 0.12, tall: 0.14, comb: a > 2 }); p.at(-0.2, R.top - 0.04, 0, Mt, () => p.flag(0.85, 0.72, { kind: "pennon" })); }); });
      p.at(0.4, 0, -0.45, () => p.brazier());
    });
    p.at(0, 0, 0.95, () => p.lean(-0.09, 0, () => p.ladder(3.5, 0.32))), p.at(-0.88, 0, 0.35, () => p.barrel());
    p.height = 5.3;
  }
  twBook("fjord", { tower: twaNTower, keep: twaNKeep, wall: twaNWall, palisade: twaNPalisade, gate: twaNGate, lookout: twaNLookout });
