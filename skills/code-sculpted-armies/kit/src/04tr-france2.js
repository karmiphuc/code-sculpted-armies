  // ===== How France builds: castle, walls and works of war =====
  // Round towers, a breast wall carried on corbels and small arches, tall cones where nobody has to stand. Heights that the rules know: tower deck 3.6, keep deck 4.25, wall 2.5, palisade 1.9, gate 2.85.
  function twCfStone(a) { return a < 3 ? twCfRough : a === 3 ? ["ashlar", 0xc1b59a] : twCfWhite; }
  // A breast wall w long, its outer face at z 0: low wall, two or more teeth with coped heads, an arrow slit
  function twCfBreast(p, w, st, o = {}) { p.use(...st), p.crenels(w, { t: 0.13, low: 0.21, high: 0.21, gap: 0.20, n: o.n, loops: o.loops }); }
  function twCfTower(p, o) {
    const a = o.age, D = 3.6, st = twCfStone(a), hex = 0x6b573f;
    const planks = (len, h, y = 0, z = 0) => { const n = p.far ? 1 : Math.max(2, Math.round(len / 0.2)); for (let i = 0; i < n; i++) p.use("board", p.pick([0x7f6c53, 0x8a775d, 0x74624b])), p.box(-len / 2 + (i + 0.5) * len / n, y - (p.far ? 0 : 0.04 * p.rnd()), z, len / n - (p.far ? 0 : 0.012), h, 0.05, "lrfb"); };
    const door = { a: 0, y: 0, w: 0.72, h: 1.32, arch: a < 3 ? "round" : "point", as: "door", dye: 1, deep: 0.16 };
    if (a < 3) {
      // A drum of field stone; its head is a gallery of boards that hangs out on beams, as at Carcassonne
      const low = a === 1 ? 1.55 : 3.0, r = 1.22;
      p.use(...st), p.roundWall(r, low, { prof: [[r * 1.17, 0], [r * 1.04, 0.42], [r, 0.55], [r, low]], seg: p.far ? 12 : 16, step: 1.8, open: [door, ...(a === 2 ? [{ a: 0.75, y: 1.75, w: 0.07, h: 0.44, as: "slit" }, { a: 1.7, y: 1.1, w: 0.07, h: 0.44, as: "slit" }, { a: 0, y: 1.98, w: 0.30, h: 0.50, arch: "round", as: "window", stone: true, mullion: 0, deep: 0.12 }] : [])] });
      p.use(...twCfDress), p.at(0, low - 0.08, 0, () => p.turn([[r, 0], [r + 0.05, 0.02], [r + 0.05, 0.09], [r - 0.12, 0.09]], p.far ? 12 : 16, { cap: false }));
      if (a === 1) p.at(0, low, 0, () => { p.tkSides(8, 1.10, (len, k) => { planks(len, D - low - 0.1, 0, -0.03); p.use("oak", hex), p.box(len / 2, 0, 0, 0.13, D - low - 0.05, 0.13, "lrfb"), p.box(0, 0, 0.02, len, 0.12, 0.09, "lrftu"), p.box(0, 1.02, 0.02, len, 0.09, 0.07, "lrftu"); if (!p.far) p.beam([-len / 2 + 0.05, 0.12, 0.02], [len / 2 - 0.05, 1.02, 0.02], 0.07), p.beam([len / 2 - 0.05, 0.12, 0.02], [-len / 2 + 0.05, 1.02, 0.02], 0.07); }); });
      p.at(0, D, 0, () => {
        p.tkSides(8, 1.40, (len, k) => { p.use("oak", hex); for (const x of [-len * 0.28, len * 0.28]) p.beam([x, -0.62, -0.18 - (a === 1 ? 0.12 : 0)], [x, -0.14, 0.0], 0.08), p.box(x, -0.17, -0.12, 0.09, 0.11, 0.40, "lrfu"); planks(len, a === 2 ? 0.92 : 0.60, a === 2 ? -0.48 : -0.15, -0.02); p.use("oak", hex), p.box(len / 2, -0.50, 0, 0.09, 0.96, 0.09, "lrfbt"), p.box(0, 0.36, -0.02, len, 0.08, 0.11, "lrfbtu"), p.box(0, -0.10, 0.01, len, 0.08, 0.05, "fbtu"); if (!p.far) p.use("plaster", 0x1f1a16), p.box(0, 0.12, 0.007, 0.055, 0.2, 0.004, "f"); });
        p.use("board", 0x8d7c64, { wear: 0.12 }), twCDisc(p, 1.46, 8, 0), p.use("board", 0x5f4f3c), p.at(0, -0.06, 0, () => p.keep(() => { for (let i = 0; i < 8; i++) p.poly([[0, 0, 0], ...[i + 0.5, i - 0.5].map((j) => [Math.sin(j / 8 * di) * 1.5, 0, Math.cos(j / 8 * di) * 1.5])], [0, -1, 0]); }));
        // a small cone over the head of the ladder
        p.at(-1.20, 0, -1.20, () => { p.use("oak", hex); for (const s of be) for (const t of be) p.box(s * 0.17, 0, t * 0.17, 0.06, 1.36, 0.06, "lrfb"); p.use(...(a === 1 ? ["thatch", 0x9c8c66, { vary: 0 }] : twCfTile)), p.at(0, 1.32, 0, () => { p.cone(0.30, 0.78, { eave: 0.10, tall: 0.14 }), p.at(0, 0.74, 0, () => p.flag(0.95, 0.95, { turn: -0.5 })); }); });
      });
      for (const [k, s] of [[0.62, 1], [-0.62, 1]]) p.at(0, D - 0.12, 0, k, () => p.at(0, 0, 1.50, () => p.banner(0.42, 1.25, { tail: "point" })));
      p.height = 5.7;
    } else {
      const four = a > 3, r = 1.27;
      p.twCRound(r, D, { stone: st, deck: true, out: 0.15, wall: 0.20, tooth: 0.20, foot: 1.14, strings: [1.72, 2.72], slits: [[0.62, 0.95], [1.5, 1.1], [-0.62, 0.95], [1.05, 2.1]], windows: [[0, 2.02, 1.15]], open: [door] });
      // the way in has a carved gable
      p.at(0, 0, r * 1.05, () => { p.use(...twCfDress); for (const s of be) p.box(s * 0.44, 0, 0.02, 0.12, 1.02, 0.24, "lrft"); p.at(0, 1.02, 0.05, () => p.twCGable(0.84, four ? 0.72 : 0.58, { pins: four, drop: 0.35, pinHigh: 0.72, pin: 0.08 })); });
      // the stair climbs in a turret of its own and looks over the walk
      p.at(-1.16, 0, -1.16, () => p.twCStair(0.31, D + (four ? 1.12 : 0.92), { n: 6, stone: st, cover: four ? twCfBlue : twCfSlate, rise: four ? 1.35 : 1.0, lit: [[0, 1.4], [1, 2.5], [0, D + 0.32]], bands: [1.75, D + 0.05], flag: 0.95 }));
      if (four) p.at(1.16, 0, -1.16, () => p.at(0, D - 0.4, 0, () => p.twCPerch(0.29, 1.12, { cover: twCfBlue, rise: 1.15, windows: [[0.2, 0.68], [1.2, 0.68]] })));
      p.at(0, D - 0.44, 0, 0.98, () => p.at(0, 0, r + 0.09, () => p.banner(0.54, 1.40, { tail: "swallow" }))), p.at(0, D - 0.44, 0, -0.62, () => p.at(0, 0, r + 0.09, () => p.banner(0.42, 1.15, { tail: "point" })));
      p.height = four ? 6.5 : 6.1;
    }
    p.at(0, D, 0, () => { p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(0.42, 0, 1.10, () => p.quiver()), p.at(-0.46, 0, 1.08, () => p.stones(5, 0.075)), a < 4 && p.at(0.86, 0, -0.92, () => p.brazier()); });
  }
  function twCfKeep(p, o) {
    // The castle itself: a square of white stone between four round towers under cones
    const a = Math.max(3, o.age), four = a > 3, D = 4.25, st = twCfStone(a), W = 4.04, H = D - 0.02, cover = four ? twCfBlue : twCfSlate;
    p.use(...st), p.foot(W, W, 0.62, 0.22, 1.5);
    const big = (x, y, s = 1) => ({ x, y, w: 0.50 * s, h: 0.94 * s, arch: "point", as: four ? "twCTracery" : "window", stone: true, mullion: 1, transom: 0.55, deep: 0.15 }), slit = (x, y) => ({ x, y, w: 0.09, h: 0.5, as: "slit", deep: 0.12 });
    p.sides(W, W, (w, k) => {
      p.use(...st), p.wall(w, H, { open: k === 0 ? [{ x: 0, y: 0, w: 1.12, h: 1.78, as: "none", deep: 0.2 }, big(-0.98, 2.28), big(0, 2.42, 1.15), big(0.98, 2.28), slit(-1.08, 1.0), slit(1.08, 1.0)] : [big(-0.72, 2.28), big(0.72, 2.28), slit(-0.72, 1.0), slit(0.72, 1.0)] });
      p.use(...twCfDress); p.box(0, 2.06, 0.02, w - 0.5, 0.10, 0.08, "ftu"); if (k) p.buttress(0.34, 0.24, 3.3);
      p.at(0, H - 0.04, 0, () => p.corbels(w - 0.62, 0.22, 0.40, { gap: 0.30 })); p.use(...st), p.at(0, D - 0.06, 0.22, () => { p.box(0, 0, -0.10, w - 0.4, 0.07, 0.20, "f"); p.at(0, 0.06, 0, () => p.crenels(w - 0.62, { n: 6, t: 0.15, low: 0.21, high: 0.23, gap: 0.24 })); });
    });
    p.use("cobble", 0xa59c88), p.box(0, D - 0.05, 0, W + 0.40, 0.05, W + 0.40, "t");
    // the portal: a deep pointed arch under a tall carved gable
    p.at(0, 0, W / 2 + 0.17, () => {
      p.use(...twCfDress), p.wall(1.62, 1.92, { open: [{ x: 0, y: 0, w: 1.04, h: 1.66, arch: "point", as: "door", leaves: 2, dye: 1, step: false, deep: 0.28 }] }); for (const s of be) p.quad([s * 0.81, 0, 0], [s * 0.81, 0, -0.3], [s * 0.81, 1.92, -0.3], [s * 0.81, 1.92, 0]); p.box(0, 1.92, -0.12, 1.72, 0.07, 0.32, "lrftu");
      p.at(0, 1.22, 0.05, () => p.twCGable(1.24, 1.05, { pins: true, drop: 1.18, pinHigh: 2.0, pin: 0.12, t: 0.06 })); p.use("ashlar", 0xb0a68f, { wear: 0.3 }); for (let i = 0; i < 2; i++) p.box(0, 0, 0.05 + 0.06 * (1 - i), 1.36 - i * 0.2, 0.06 * (i + 1), 0.20 + 0.10 * (1 - i), "lrft");
    });
    // Each corner tower carries its own ring of corbels and teeth, and a narrower drum under a tall cone; one at the back is the master tower and looks over the rest. The rings stay clear of the men at the corners of the deck
    for (const s of be) for (const t of be) p.at(s * 2.05, 0, t * 2.05, () => {
      const back = t < 0, main = back && s < 0, aim = Math.atan2(s, t), slits = [[aim, 1.0], [aim - 0.55, 2.6], [aim + 0.55, 2.6]];
      if (o.civic) return p.twCRound(0.45, D + 0.02, { walk: false, stone: st, cover, foot: 1.12, rise: 0.80, strings: [2.06, D - 0.12], slits, epi: 0.45 });
      const h = D + (main ? (four ? 1.62 : 1.36) : back ? 0.86 : 0.06), light = Math.atan2(-s, -t);
      p.twCRound(0.45, h, { stone: st, cover, foot: 1.12, seg: p.far ? 10 : 16, up: back ? 0.52 : 0.56, wall: 0.30, tooth: 0.15, teeth: !p.far || back, inner: 0.84, rise: main ? (four ? 2.05 : 1.75) : back ? (four ? 1.75 : 1.5) : (four ? 1.6 : 1.38), strings: back ? [2.06, D - 0.12] : [2.06], slits, windows: main ? [[light, D + 0.55, 0.62], [0.2, D + 0.62, 0.62]] : [], epi: 0.45, flag: main ? 1.15 : 0 });
    });
    p.sides(W, W, (w, k) => { if (k === 1 || k === 3) for (const s of be) p.at(s * 1.24, 3.66, 0.10, () => p.banner(0.46, 1.5, { tail: "swallow" })); if (k === 0) for (const s of be) p.at(s * 1.42, 3.66, 0.10, () => p.banner(0.34, 1.35, { tail: "point" })); });
    if (o.civic) {
      p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.80, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); });
      p.braziers = true;
    }
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()); });
    p.height = o.civic ? 5.5 : four ? 8.9 : 8.3;
  }
  // Walls: the face stands back a little and the breast wall comes out over corbels and small arches, so every wall has a line of shade under its head. links as in the Vale
  function twCfWall(p, o) {
    const a = o.age, D = 2.5, L = o.links, four = a > 3, st0 = twCfStone(a), st = [st0[0], st0[1], { run: 1 }], cap = [...twCfDress.slice(0, 2), { run: 1 }], H = 0.41, O = 0.53, floor = ["cobble", 0xa59c88, { run: 1, wear: 0.2 }];
    p.keep(() => { p.use(...floor), p.box(0, D - 0.05, 0, 1, 0.05, 1, "t"); });
    const head = (x0, x1, teeth) => {
      // from under the corbels to the teeth, along x from x0 to x1, the face of the wall at z 0
      const w = x1 - x0, m = (x0 + x1) / 2, out = O - H; p.use(...cap); for (const x of [-1 / 3, 0, 1 / 3]) if (x > x0 && x < x1) p.far ? p.box(x, D - 0.36, out / 2, 0.10, 0.28, out, "lrf", 0.10, out) : (p.box(x, D - 0.38, out * 0.2, 0.09, 0.12, out * 0.4, "lrfu"), p.box(x, D - 0.27, out * 0.36, 0.09, 0.12, out * 0.72, "lrfu"), p.box(x, D - 0.16, out / 2, 0.10, 0.12, out, "lrfu"));
      p.use(...st); if (p.far) p.box(m, D - 0.10, out - 0.03, w, 0.32, 0.06, "f"), p.box(m, D - 0.10, out / 2, w, 0.01, out, "u"); else { for (let c = -0.5; c < 0.45; c += 1 / 3) { const A = c + 0.05, B = c + 1 / 3 - 0.05, r = (B - A) / 2, mid = (A + B) / 2; for (let k = 0; k < 4; k++) { const q = Math.PI * k / 4, t = Math.PI * (k + 1) / 4, X = (v) => Math.max(x0, Math.min(x1, v)), P = (v) => [X(mid - r * Math.cos(v)), D - 0.14 + Math.sin(v) * r * 0.75]; const u = P(q), v = P(t); if (v[0] - u[0] < 1e-4) continue; p.poly([[...u, out], [...v, out], [v[0], D + 0.02, out], [u[0], D + 0.02, out]], [0, 0, 1]), p.quad([v[0], v[1], out], [u[0], u[1], out], [u[0], u[1], 0], [v[0], v[1], 0]); } } p.box(m, D + 0.02, out - 0.03, w, 0.20, 0.06, "f"); }
      p.box(m, D, out - 0.09, w, 0.21, 0.06, "bt"), p.box(m, D + 0.205, out - 0.065, w, 0.005, 0.13, "t");
      for (const x of teeth) { p.use(...st), p.box(x, D + 0.2, out - 0.065, 0.29, 0.20, 0.13, "lrfb"), p.use(...cap), p.box(x, D + 0.39, out - 0.065, 0.32, 0.055, 0.17, p.far ? "lrft" : "lrfbtu", 0.27, 0.05); if (!p.far && x > 0) p.keep(() => { p.use("plaster", 0x231f1a, { ao: 0.6 }), p.box(x, D + 0.12, out - 0.065, 0.032, 0.22, 0.142, "fb"); }); }
    };
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4, sideOf = (s) => k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8);
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          if (far) { for (const s of be) p.at(s * H, 0, 0.8, s * Mt, () => { p.use(...st), p.box(0, 0, -0.05, 0.6, D, 0.1, "f"), p.at(0, 0, 0, () => head(-0.3, 0.3, [0])); }); p.keep(() => { p.use(...floor), p.box(0, D - 0.05, 0.8, 0.9, 0.05, 0.6, "t"); }); }
          for (const s of be) if (L & sideOf(s)) p.use(...st), p.box(s * (H + 0.045), 0, H + 0.045, 0.09, D, 0.09, "lrf"), p.box(s * (O - 0.03), D - 0.1, O - 0.03, 0.12, 0.31, 0.12, "lrfbt");
          return;
        }
        const l = !(L & sideOf(-1)), r = !(L & sideOf(1)), x0 = l ? -H : -0.5, x1 = r ? H : 0.5;
        p.at(0, 0, H, () => {
          p.use(...st), p.box((x0 + x1) / 2, 0, -0.05, x1 - x0, D, 0.1, "f"); p.poly([[l ? x0 - 0.13 : x0, 0, 0.13], [r ? x1 + 0.13 : x1, 0, 0.13], [x1, 0.55, 0.005], [x0, 0.55, 0.005]], [0, 0.2, 1]);
          if (four) p.use(...cap), p.box((x0 + x1) / 2, 1.42, 0.0, x1 - x0, 0.08, 0.06, "ftu"); if (o.v !== 0 || k % 2) { } else p.keep(() => { p.use("plaster", 0x231f1a, { ao: 0.6 }), p.box(0, 1.0, 0.004, 0.05, 0.36, 0.004, "f"); });
          head(l ? -O : -0.5, r ? O : 0.5, l && !r ? [-0.34, 0.25] : r && !l ? [-0.25, 0.34] : [-0.25, 0.25]);
        });
        if (o.v && (k === 0 || k === 1 || !(L & 3))) p.at(0, D - 0.13, O + 0.02, () => p.banner(0.42, 1.10, { tail: "swallow", wind: 0.4 }));
      });
    }
  }
  function twCfPalisade(p, o) {
    // Split trunks between posts on a low bank of stones, bound by two rails; woven hazel shuts the gaps of the walk
    const D = 1.9, L = o.links, row = (n, f) => { for (let i = 0; i < n; i++) f(i); }, stake = (x, z, h, r) => { p.piece(), p.use("oak", p.pick([0x7d6a52, 0x8a765c, 0x725f49]), { vary: 0.12 }), p.at(x, 0, z, 0, () => p.box(0, 0, 0, r * 2, h, r * 1.3, "lrfb")), p.at(x, h, z, () => p.box(0, 0, 0, r * 2, 0.17, r * 1.3, "lrfb", 0.02, r)); p.state.tone = 1; };
    p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x84735c, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); }));
    p.use("oak", 0x6b573f); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.1, D - 0.05, 0.1, "lrfb");
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k];
      p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x84735c), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) row(3, (i) => p.at(0, 0, 0, () => stake(s * 0.43, 0.6 + i * 0.2, D + 0.22, 0.085))); }); return; }
        const n = p.far ? 5 : 6; row(n, (i) => stake(-0.5 + (i + 0.5) / n, 0.45, D + 0.17 + (i % 3 === 1 ? 0.12 : 0.05) * (0.6 + 0.4 * p.rnd()), 0.5 / n - 0.004));
        p.use("oak", 0x5f4c38); for (const y of [0.75, 1.62]) p.box(0, y, 0.52, 1, 0.10, 0.055, "fbtu"), p.box(0, y, 0.37, 1, 0.09, 0.06, "btu"); p.box(0.5, 0, 0.50, 0.13, D + 0.42, 0.14, "lrfb"), p.box(0.5, D + 0.42, 0.50, 0.17, 0.09, 0.18, "lrfbt", 0.03, 0.03);
        if (!p.far) { p.use("iron", twCf.iron); for (const x of [-0.25, 0.08, 0.3]) for (const y of [0.79, 1.66]) p.box(x, y, 0.545, 0.03, 0.03, 0.02, "lrftu"); }
        p.use("drystone", 0xa79c86), p.box(0, 0, 0.5, 1, 0.36, 0.20, "ft", 1, 0.12);
        if (o.v && k < 2) p.at(-0.1, 1.36, 0.56, () => p.shield(0.52));
      });
    }
  }
  function twCfGate(p, o) {
    // The gate house: two slender round towers under tall cones, and between them a pointed gable over the way. The way itself is the same in every realm
    const a = o.age, L = o.links, D = 2.85, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, st = a < 2 ? twCfRough : twCfStone(a), cover = a < 2 ? ["shingle", 0x877763] : a === 2 ? twCfTile : a === 3 ? twCfSlate : twCfBlue, far = p.far;
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74, cx = (X(1) - X(-1)) / 2, wide = X(1) + X(-1);
    for (const s of be) if (!join(s)) {
      p.use(...st), p.box(s * 0.62, 0, mid, 0.24, D - 0.05, deep, "lrfb"), p.box(s * 0.63, 0, mid, 0.27, 0.45, deep + 0.06, s > 0 ? "rfb" : "lfb", 0.24, deep);
      for (const t of be) if (!(L & (t > 0 ? 4 : 8))) p.at(s * 0.71, 0, t > 0 ? front - 0.04 : -back + 0.04, () => {
        const free = !(L & (s > 0 ? 16 : 32)), r = 0.215; p.use(...st), p.turn([[r * 1.2, 0], [r * 1.04, 0.4], [r, 0.5], [r, D - 0.2]], far ? 9 : 13, { cap: false }); p.use("plaster", 0x231f1a, { ao: 0.6 }), p.at(0, 1.2, 0, t > 0 ? s * 0.35 : Math.PI - s * 0.35, () => p.box(0, 0, r - 0.005, 0.045, 0.34, 0.03, "f"));
        p.use(...twCfDress), p.at(0, 2.02, 0, () => p.turn([[r, 0], [r + 0.03, 0.02], [r + 0.03, 0.06], [r, 0.08]], far ? 9 : 13, { cap: false })), p.at(0, D - 0.24, 0, () => p.turn([[r, 0], [r + 0.05, 0.14], [r + 0.05, 0.24]], far ? 9 : 13));
        if (!free) return; const h = t > 0 ? 0.62 : 0.42; p.use(...st), p.at(0, D - 0.02, 0, () => p.turn([[r + 0.03, 0], [r + 0.03, h]], far ? 9 : 13, { cap: false })); p.use("plaster", 0x37302a), p.at(0, D + 0.24, 0, t > 0 ? s * 0.3 : Math.PI, () => p.box(0, 0, r + 0.025, 0.10, 0.2, 0.012, "f"));
        p.use(...cover), p.at(0, D + h - 0.02, 0, () => { const q = (t > 0 ? 1.0 : 0.72) + (a > 3 ? 0.14 : 0); p.cone(r + 0.035, q, { eave: 0.07, tall: 0.13, flare: 0.06 }), p.at(0, q, 0, () => { p.twCEpi(0.32), t > 0 && p.flag(0.72, 0.62, { kind: "pennon", turn: -0.5 }); }); });
      });
    }
    const n = far ? 5 : 9, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; const q = Mt * f; return r ? [-0.5 + (1 - Math.cos(q)), 1.575 + 0.5 * Math.sin(q)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1), m = (w1 - w0) / 2, W = w0 + w1; p.use(...st);
      for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.poly([[A[0], A[1], 0], [B[0], B[1], 0], [B[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [B[0], B[1], -deep / 2 - 0.02], [B[0], B[1], 0], [A[0], A[1], 0]); }
      p.use(...twCfDress); if (!far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1), k = 1.22, f = (q) => l && r ? [q[0], q[1] + 0.14] : [q[0] * (join(q[0] > 0 ? 1 : -1) ? 1 : k), 1.575 + (q[1] - 1.575) * k]; p.piece(), p.quad([A[0], A[1], 0.03], [B[0], B[1], 0.03], [...f(B), 0.03], [...f(A), 0.03]), p.state.tone = 1; }
      if (L & (s > 0 ? 4 : 8)) return; p.at(m, D - 0.02, 0, () => p.corbels(W - 0.3, 0.12, 0.30, { gap: 0.24 })); p.use(...st), p.box(m, D - 0.04, 0.06, W - 0.1, 0.05, 0.12, "f"); p.at(m, D, 0.12, () => twCfBreast(p, W - 0.1, st, { n: Math.max(2, Math.round(W / 0.5)) }));
      if (s > 0 && !l && !r) p.at(0, D - 0.50, 0.05, () => p.shield(0.44));
    });
    p.at(cx, D, mid, () => p.keep(() => { p.use("cobble", 0xa59c88, { wear: 0.2 }), p.box(0, -0.05, 0, wide, 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.74, D, mid, s * Mt, () => { twCfBreast(p, deep - 0.5, st, { n: 2 }), p.at(0, -0.10, 0.03, () => p.banner(0.48, 1.25, { tail: "swallow" })); });
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.6, 0.012], [-0.3, 1.6, 0.012], [0, 0, 1.6, 0.6]), p.use("iron", twIron); for (const y of [0.3, 1.2]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...st), p.box(0, 0, 0.9, 0.82, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.44, 0, 0.92, s * Mt, () => twCfBreast(p, 0.36, st, { n: 1, loops: false })); }); else p.use(...st), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      q.use("iron", 0x45423e); const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), B = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= B[0]) return Math.min(A[1], B[1]) + 0.05; } return 2.0; };
      for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.15; q.box(x, 0.12, 0, 0.045, y(x) - 0.12, 0.05, "lrfb"), q.box(x, 0.0, 0, 0.004, 0.12, 0.004, "lrfb", 0.045, 0.05); }
      q.use("oak", 0x5b4a38); for (let j = 0; j < 7; j++) q.box(0, 0.24 + j * 0.27, 0, 0.99, 0.055, 0.062, "fbtu");
    });
    p.height = 4.7;
  }
  function twCfLookout(p, o) {
    const a = o.age, D = 3.3, four = a > 3, r = 0.60, hex = 0x6b573f;
    if (a < 3) {
      // A tall post tower with a round basket of boards under a pointed hat
      p.use("rubble", twCf.rough), p.turn([[0.92, 0], [0.80, a > 1 ? 0.9 : 0.42], [0.62, a > 1 ? 0.94 : 0.46]], 10); p.use("oak", hex); for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6 * di, S = Math.sin(t), C = Math.cos(t); p.beam([S * 0.72, a > 1 ? 0.9 : 0.4, C * 0.72], [S * 0.56, D, C * 0.56], 0.12), p.box(S * 0.72, D, C * 0.72, 0.08, 1.05, 0.08, "lrfb"); }
      for (const [y, q] of [[1.35, 0.67], [2.25, 0.61]]) p.tkSides(6, q * 0.87, (len) => { p.use("oak", hex), p.box(0, y, 0, len, 0.09, 0.07, "lrfbtu"), p.far || p.beam([-len / 2, y + 0.08, 0], [len / 2, y + 0.85, -0.04], 0.05); });
    } else {
      // A slim round tower of stone with a stair inside
      p.twCRound(r, D - 0.02, { walk: false, stone: twCfStone(a), cover: twCfSlate, rise: 0.01, epi: 0.001, foot: 1.22, strings: [1.72], slits: [[0.5, 2.1], [1.4, 1.2]], open: [{ a: 0, y: 0, w: 0.50, h: 1.2, arch: "point", as: "door", dye: 1, deep: 0.12 }] });
      const n = p.far ? 8 : 12; p.use(...twCfDress); for (let i = 0; i < n; i++) p.at(0, D - 0.34, 0, i / n * di, () => { p.box(0, 0, r + 0.05, 0.10, 0.18, 0.12, "lrfu"), p.box(0, 0.17, r + 0.09, 0.11, 0.14, 0.22, "lrfu"); });
    }
    p.at(0, D, 0, () => {
      const R = 0.80, st = twCfStone(a); if (a < 3) p.tkSides(8, R, (len) => { p.use("board", p.pick([0x7f6c53, 0x8a775d, 0x74624b])), p.box(0, -0.12, 0, len, 0.56, 0.05, "lrfb"), p.use("oak", hex), p.box(0, 0.42, 0, len + 0.03, 0.06, 0.09, "lrfbtu"), p.box(0, -0.16, 0.0, len, 0.08, 0.08, "lrfbtu"); }); else p.use(...st), p.turn([[r, -0.05], [R, -0.05], [R, 0.40]], p.far ? 10 : 16, { cap: false }), p.use(...twCfDress), p.turn([[R, 0.38], [R + 0.03, 0.40], [R + 0.03, 0.45], [R - 0.11, 0.45], [R - 0.11, 0]], p.far ? 10 : 16, { cap: false });
      p.use("board", 0x857459, { wear: 0.12 }), twCDisc(p, R, 12, 0); p.use("oak", 0x5b4a38), p.at(0, -0.12, 0, () => p.keep(() => { for (let i = 0; i < 8; i++) p.poly([[0, 0, 0], ...[i + 0.5, i - 0.5].map((j) => [Math.sin(j / 8 * di) * R * 1.05, 0, Math.cos(j / 8 * di) * R * 1.05])], [0, -1, 0]); }));
      if (a > 2) { p.use(...twCfDress); for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6 * di; p.at(Math.sin(t) * (R - 0.06), 0.42, Math.cos(t) * (R - 0.06), t, () => p.box(0, 0, 0, 0.09, 0.70, 0.09, "lrfb")); } p.at(0, 1.08, 0, () => p.turn([[R - 0.12, 0], [R + 0.02, 0], [R + 0.05, 0.06]], p.far ? 10 : 16, { cap: false })); }
      p.at(0, a > 2 ? 1.12 : 1.04, 0, () => { a === 1 ? p.use("thatch", 0x9c8c66, { vary: 0 }) : p.use(...(a === 2 ? twCfTile : four ? twCfBlue : twCfSlate)); const q = a === 1 ? 1.15 : a === 2 ? 1.25 : 1.55; p.cone(R - 0.02, q, { eave: 0.16, tall: 0.145, flare: 0.08 }), p.at(0, q, 0, () => { a > 2 && p.twCEpi(0.42), p.flag(0.95, 0.9, { turn: -0.5 }); }); });
      for (const t of [0.35, 1.55]) p.at(0, 0.38, 0, t, () => p.at(0, 0, R + 0.06, () => p.banner(0.44, 0.95, { tail: "swallow" })));
    });
    a < 3 && p.at(0, 0, 0.93, () => p.lean(-0.085, 0, () => p.ladder(3.5, 0.32))), p.at(-0.85, 0, 0.72, () => p.barrel()); a > 2 && p.at(0.85, 0, 0.78, () => p.woodpile(0.5, 0.4));
    p.height = 5.7;
  }
  twBook("france", { tower: twCfTower, keep: twCfKeep, wall: twCfWall, palisade: twCfPalisade, gate: twCfGate, lookout: twCfLookout });
