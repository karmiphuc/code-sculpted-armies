  // ===== The Saffron Sands build: towers, walls and the crafts =====
  // Heights and places where men stand: docs/ARCHITECTURE.md
  // The parapet of a tower or a wall, w long, its outer face at z 0: soft teeth of mud, or stepped teeth of brick and stone
  function twBdTeeth(p, w, a, o = {}) {
    const t = o.t || 0.17, low = 0.2, n = o.n || Math.max(1, Math.round(w / 0.48)), b = w / n;
    if (a > 2) return p.twBStep(w, { t, low, high: 0.26, n });
    p.box(0, 0, -t / 2, w, low, t, "lrfbt", w, t * 0.86); for (let i = 0; i < n; i++) { const x = -w / 2 + b * (i + 0.5), k = 1 + 0.08 * twBWave(x * 3, w); p.box(x, low - 0.01, -t / 2, b * 0.72, 0.16 * k, t * 0.86, "lrfb", b * 0.58, t * 0.76), p.keep(() => { p.set({ lv: 3 }), p.box(x, low - 0.01 + 0.16 * k, -t / 2, b * 0.58, 0.09, t * 0.76, "lrfbt", b * 0.26, t * 0.4); }); }
    return p;
  }
  function twBdFloor(p, w, d, hex) { p.keep(() => { p.use("mud", hex || 0xb39c74, { vary: 0.03, wear: 0.12 }); const n = p.far ? 1 : 3; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.box(-w / 2 + (i + 0.5) * w / n, -0.05, -d / 2 + (j + 0.5) * d / n, w / n, 0.05, d / n, "t"); }); }
  // The back of a blind arch, with a slit or a window in it
  twKit.twBBack = (p, w, h, o) => { p.wall(w, h, { open: o.inner || [] }); };
  function twBdTower(p, o) {
    const a = o.age, D = 3.6, st = twBdSkin(a), slit = (x, y) => ({ x, y, w: 0.09, h: 0.46, as: "slit", deep: 0.1 }), W = 2.3;
    const rugs = (z) => { p.at(0, D + 0.02, z, () => p.twBRug(0.62, 1.05, { n: 3, t: 0.17 })), p.at(z, D + 0.02, 0, Mt, () => p.twBRug(0.62, 1.05, { n: 3, t: 0.17 })); };
    if (a < 3) {
      // Mud, thick at the foot; the head stands out on palm logs
      const lean = 0.17, H = a === 1 ? 3.02 : 3.12, w1 = W - 2 * lean;
      p.use(...st), p.room(W, W, H, (l, k) => k === 0 ? [twBdDoor(a, 0, 0.66, 1.22, { arch: "flat" }), { x: 0, y: 2.05, w: 0.34, h: 0.44, deep: 0.12, as: "twBNet", style: "bars", hex: twBPalm }] : [slit(-0.4, 1.2), slit(0.4, 2.1)], { lean });
      p.keep(() => { p.use(...twBdFoot(a)), p.foot(W - 0.02, W - 0.02, 0.32, 0.10, 0.86); });
      if (a === 2) p.at(0, 1.72, 0, () => p.sides(W - 0.19, W - 0.19, (l) => p.twBBeams(l - 0.3, { gap: 0.42 })));
      p.use("oak", twBPalm); for (let i = 0; i < 6; i++) { const x = -1.2 + i * 0.48; p.at(x, H + 0.05, 0, () => p.lean(Mt, 0, () => p.turn([[0.08, -1.40], [0.08, 1.40]], p.far ? 5 : 8))); } if (!p.far) for (let i = 0; i < 6; i++) { const z = -1.2 + i * 0.48; p.at(0, H + 0.19, z, () => p.lean(0, Mt, () => p.turn([[0.065, -1.42], [0.065, 1.42]], 7))); }
      if (a === 1) {
        // a fence of palm ribs and mats
        p.use("board", 0x8a7354), p.box(0, D - 0.36, 0, 2.86, 0.32, 2.86, "lrfbu"), p.at(0, D, 0, () => { twBdFloor(p, 2.82, 2.82, 0xa58b62); p.sides(2.86, 2.86, (l) => { p.use("thatch", 0xa88f5e, { vary: 0.05 }); const n = 4, b = l / n; p.box(0, -0.34, 0.0, l, 0.54, 0.05, "lrfbt"); for (let i = 0; i < n; i++) p.box(-l / 2 + (i + 0.5) * b, 0.2, 0, b * 0.62, 0.20, 0.05, "lrfbt"); p.use("oak", twBPalm), p.box(0, 0.12, 0.0, l + 0.06, 0.06, 0.09, "lrfbtu"), p.box(0, -0.22, 0.0, l + 0.06, 0.06, 0.09, "lrfbtu"); }); });
      } else p.use(...st), p.box(0, H + 0.24, 0, 2.9, D - H - 0.24, 2.9, "lrfbu"), p.at(0, D, 0, () => { twBdFloor(p, 2.86, 2.86); p.sides(2.9, 2.9, (l) => { p.use(...st), twBdTeeth(p, l, a, { n: 6 }); }); for (const s of be) for (const t of be) p.use(...st), p.box(s * 1.34, 0, t * 1.34, 0.24, 0.56, 0.24, "lrfbt", 0.20, 0.20), p.box(s * 1.34, 0.56, t * 1.34, 0.13, 0.18, 0.13, "lrfbt", 0.06, 0.06); });
      rugs(1.46);
    } else {
      // The ribat tower: round shoulders at the corners, a deep pointed bay on every side, stepped teeth
      const H = D - 0.45, foot = twBdFoot(a);
      p.use(...foot), p.foot(W, W, 0.5, 0.16, 1.12);
      const door = twBdDoor(a, 0, 0.72, 1.32, { arch: "point", deep: 0.12 });
      p.sides(W, W, (l, k) => {
        p.use(...st), p.wall(l, H, { open: [{ x: 0, y: k ? 0.62 : 0, w: 1.12, h: k ? 2.05 : 2.62, arch: "point", deep: 0.15, as: "twBBack", inner: k ? [slit(0, 0.62)] : [door, twBdWin(a, 0, 1.66, 0.34, 0.5)] }] });
        p.keep(() => { p.use(...twBdTrim), p.at(0, k ? 0.62 : 0, 0, () => p.tkFrame(1.12, k ? 2.05 : 2.62, { arch: "point", t: 0.07, out: 0.03, block: false, legs: !p.far })); k && p.box(0, 0.55, 0.02, 1.32, 0.08, 0.09, "lrftu"); });
      });
      for (const s of be) for (const t of be) p.at(s * 1.06, 0, t * 1.06, () => { const n = p.far ? 8 : 14; p.use(...st), p.turn([[0.36, 0], [0.31, 1.0], [0.29, H]], n, { cap: false }), p.use(...foot), p.turn([[0.40, 0], [0.36, 0.46], [0.32, 0.50]], n, { cap: false }); });
      if (a === 4) p.at(0, H - 0.18, 0, () => p.sides(W, W, (l) => { p.at(0, 0, 0.0, () => p.tkPanel(l - 0.62, 0.17, { colours: twBdTiles, size: 0.085, pattern: "star" })); }));
      p.at(0, H, 0, () => { p.sides(W, W, (l) => { p.use(...twBdTrim), p.at(0, 0.36, 0, () => p.corbels(l + 0.1, 0.29, 0.36, { gap: 0.27 })); }); p.use(...st), p.box(0, 0, 0, W - 0.02, 0.44, W - 0.02, "lrfb"), p.box(0, 0.34, 0, 2.9, 0.11, 2.9, "lrfbu"); });
      p.at(0, D, 0, () => { twBdFloor(p, 2.86, 2.86, a === 4 ? 0xbfae8a : 0); p.sides(2.9, 2.9, (l) => { p.use(...st), twBdTeeth(p, l, a, { n: 6 }); }); });
      if (a === 4) for (const s of be) p.at(s * 1.25, 0, -1.25, () => { const n = p.far ? 8 : 14; p.use(...twBdTrim), p.at(0, D - 0.72, 0, () => p.turn([[0.06, -0.42], [0.30, 0]], n, { cap: false })), p.use(...st), p.at(0, D - 0.72, 0, () => p.turn([[0.30, 0], [0.30, 1.72]], n, { cap: false })), p.use("plaster", 0x3a2d20, { ao: 0.6 }); for (let i = 0; i < 6; i++) p.at(0, D + 0.62, 0, i / 6 * di, () => p.box(0, 0, 0.30, 0.13, 0.26, 0.015, "f")); p.use(...twBdTrim), p.at(0, D + 0.96, 0, () => p.turn([[0.30, 0], [0.36, 0.05], [0.36, 0.10]], n)), p.at(0, D + 1.06, 0, () => { p.use("plaster", 0xc9b991), p.twBDome(0.30, 0.44, { ribs: 12, tip: 0.6 }); }); });
      rugs(1.46);
    }
    p.at(0, D, 0, () => {
      p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(1.08, 0, 1.08, () => p.quiver()), p.at(-1.08, 0, 1.08, () => p.stones(6, 0.075));
      a < 4 ? p.at(-1.16, 0, -1.16, () => p.twBFlag(1.8, 1.15)) : p.at(-1.25, 1.5, -1.25, () => p.twBFlag(0.9, 0.95)); a < 4 && p.at(1.12, 0, -1.12, () => p.brazier());
    });
    p.height = a === 4 ? 5.6 : 5.2;
  }
  function twBdKeep(p, o) {
    const a = Math.max(3, o.age), D = 4.25, st = twBdSkin(a), foot = twBdFoot(a), W = 4.24, H = D - 0.45, slit = (x, y) => ({ x, y, w: 0.10, h: 0.52, as: "slit", deep: 0.1 });
    p.use(...foot), p.foot(W, W, 0.72, 0.20, 1.7);
    // three tall blind arches on every side: the strength of the qasr
    p.sides(W, W, (l, k) => {
      const bay = (x) => ({ x, y: 0.72, w: 0.84, h: 2.62, arch: "point", deep: 0.16, as: "twBBack", inner: [slit(0, 0.42), twBdWin(a, 0, 1.45, 0.34, 0.6)] });
      p.use(...st), p.wall(l, H, { open: k ? [bay(-1.06), bay(0), bay(1.06)] : [bay(-1.18), bay(1.18), { x: 0, y: 0, w: 1.1, h: 1.9, as: "none", deep: 0.2 }] });
      if (!p.far) p.keep(() => { p.use(...twBdTrim); for (const x of k ? [-1.06, 0, 1.06] : [-1.18, 1.18]) p.at(x, 0.72, 0, () => p.tkFrame(0.84, 2.62, { arch: "point", t: 0.07, out: 0.03, block: false, legs: false })); });
      if (a === 4) p.at(0, 3.50, 0, () => p.tkPanel(k ? 3.2 : 3.2, 0.20, { colours: twBdTiles, size: 0.10, pattern: "star" }));
    });
    // the gate, and the box above it that guards the door
    p.at(0, 0, W / 2 - 0.02, () => { p.use(...st), p.twBPorch(1.62, 2.42, 0.36, 1.06, 1.86, { arch: "point", niche: 0.2, tile: a === 4 ? twBdTiles : 0, trim: twBdTrim, back: [twBdDoor(a, 0, 0.98, 1.62, { arch: "point", leaves: 2, deep: 0.10 })] }); });
    p.at(0, 2.86, W / 2, () => { p.use(...twBdTrim); for (const x of [-0.42, 0, 0.42]) p.box(x, -0.34, 0.11, 0.12, 0.34, 0.22, "lrfu", 0.12, 0.36); p.use(...st), p.box(0, 0, 0.17, 1.06, 0.62, 0.34, "lrfbu"), p.keep(() => { p.use("plaster", 0x3a2d20, { ao: 0.6 }); for (const x of [-0.3, 0, 0.3]) p.box(x, 0.18, 0.342, 0.07, 0.3, 0.012, "f"); }), p.box(0, 0.62, 0.12, 1.06, 0.12, 0.24, "lrft", 1.0, 0.10); });
    p.at(0, H, 0, () => { p.sides(W, W, (l) => { p.use(...twBdTrim), p.at(0, 0.36, 0, () => p.corbels(l - 0.5, 0.26, 0.38, { gap: 0.34 })); }); p.use(...st), p.box(0, 0, 0, W - 0.02, 0.4, W - 0.02, "lrfb"), p.box(0, 0.34, 0, W + 0.56, 0.11, W + 0.56, "lrfbu"); });
    p.at(0, D, 0, () => { p.twBPaved(W + 0.5, ["brick", a === 4 ? 0xb59a74 : 0xa88a64, { vary: 0.03 }], a === 4 ? 0xc6b692 : 0xb7a27c); p.sides(W + 0.56, W + 0.56, (l) => { p.use(...st), twBdTeeth(p, l - 0.9, a, { n: 8, t: 0.19 }); }); });
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const dome = a === 4 && !o.civic && t < 0, h = o.civic ? D : t < 0 ? D + (dome ? 0.95 : 0.8) : D + 0.45, n = p.far ? 9 : 16, aim = Math.atan2(s, t);
      p.use(...st), p.turn([[0.56, 0], [0.50, 0.9], [0.47, 1.6], [0.47, h]], n, { cap: false }), p.use(...foot), p.turn([[0.60, 0], [0.55, 0.70], [0.51, 0.74]], n, { cap: false });
      p.keep(() => { p.use("plaster", 0x14110d, { ao: 0.6 }); for (const [q, y] of [[aim, 1.2], [aim + 0.55, 2.6], [aim - 0.55, 3.3]]) p.at(0, y, 0, q, () => p.box(0, 0, 0.475, 0.055, 0.4, 0.02, "f")); p.use(...twBdTrim); for (const y of [2.1, h - 0.12]) p.at(0, y, 0, () => p.turn([[0.47, 0], [0.52, 0.04], [0.52, 0.09], [0.47, 0.10]], n, { cap: false })); });
      p.at(0, h, 0, () => { if (dome) { p.use("plaster", 0x3a2d20, { ao: 0.6 }); for (let i = 0; i < 8; i++) p.at(0, -0.42, 0, i / 8 * di, () => p.box(0, 0, 0.475, 0.14, 0.26, 0.012, "f")); p.use("plaster", 0xc9b991), p.twBDome(0.48, 0.72, { ribs: 14, tip: 0.8 }); } else p.use(...st), p.turn([[0.47, 0], [0, 0.001]], n), p.ringCrenels(0.50, { n: 7, low: 0.16, high: 0.2, t: 0.13 }); });
      if (t < 0 && !o.civic) p.keep(() => { p.use("plaster", twDark, { ao: 0.5 }), p.at(0, D, 0, Math.atan2(-s, -t), () => { p.box(0, 0, 0.44, 0.36, 0.84, 0.05, "f"), p.use("board", 0x6b5439), p.box(-0.2, 0, 0.52, 0.03, 0.84, 0.2, "lrfb"); }); });
      if (t < 0) p.at(0, dome ? h + 0.98 : h, 0, () => p.twBFlag(dome ? 0.95 : 1.5, 1.25));
    });
    p.sides(W + 0.56, W + 0.56, (l, k) => { if (k === 2) return; for (const x of k ? [0] : [-1.18, 1.18]) p.at(x, D + 0.02, 0.01, () => p.twBRug(k ? 0.86 : 0.62, k ? 1.7 : 1.25, { n: k ? 4 : 3, t: 0.2 })); });
    if (o.civic) { p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); }); p.braziers = true; }
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()), p.at(1.96, 0, 1.05, () => p.twBJar(0.4)), p.twBGear(); });
    p.height = o.civic ? 5.4 : a === 4 ? 6.9 : 6.4;
  }
  function twBdWall(p, o) {
    const a = o.age, D = 2.5, st = [...twBdSkin(a), { run: 1 }], foot = [...twBdFoot(a), { run: 1 }];
    twBWallTile(p, o, { stuff: st, floor: ["mud", a === 4 ? 0xbfae8a : 0xb39c74, { run: 1, wear: 0.15 }], teeth: (w, n) => twBdTeeth(p, w, a, { n, t: 0.16 }), sign: () => p.twBRug(0.5, 1.0, { t: 0.16, n: 2 }),
      face: (k, sign) => {
        p.wall(1, D, { step: 0.7, open: a === 4 && !p.far ? [{ x: 0, y: 0.95, w: 0.56, h: 1.05, arch: "point", deep: 0.07, as: "twBBack" }] : [] }), p.use(...foot), p.box(0, 0, 0, 1, a === 2 ? 0.34 : 0.62, 0.22, "f", 1, 0.03);
        if (a === 2) for (const x of sign ? [-0.38, 0.38] : [0]) p.at(x, D - 0.16, 0, () => p.twBBeams(sign ? 0.2 : 1, { gap: 0.33, out: 0.16 }));
        else p.keep(() => { p.use(...twBdTrim, { run: 1 }), p.box(0, D - 0.12, 0.03, 1, 0.10, 0.08, "ftu"), a === 4 && p.box(0, 0.62, 0.03, 1, 0.06, 0.07, "ftu"); });
      } });
  }
  function twBdPalisade(p, o) {
    // Trunks of palm, set close, a hedge of thorn at the foot
    const D = 1.9, trunk = (x, z, h) => { p.use("oak", p.pick([0x8a7354, 0x7d684c, 0x93795a])), p.at(x, 0, z, p.rnd() * 6, () => { const n = p.far ? 5 : 7, r = 0.115 + 0.015 * p.rnd(); p.far ? p.turn([[r, 0], [r * 0.92, h]], n) : p.turn(Array.from({ length: 8 }, (_, i) => [r * (i % 2 ? 0.90 : 1.05) * (1 - 0.07 * i / 7), h * i / 7]), n); }); };
    twBFenceTile(p, o, { deck: 0x9a835e, post: twBPalm, arm: () => { for (const x of [-0.18, 0.02, 0.22]) trunk(x, 0, D + 0.34); }, side: (k) => {
      for (let i = 0; i < 4; i++) trunk(-0.375 + i * 0.25, 0.44, D + 0.26 + 0.18 * p.rnd());
      p.use("cloth", 0xa8946c, { vary: 0 }), p.box(0, 1.52, 0.575, 1, 0.05, 0.02, "f"), p.box(0, 0.7, 0.58, 1, 0.05, 0.02, "f"), p.use("oak", twBPalm), p.box(0, 1.46, 0.31, 1, 0.09, 0.07, "fbtu");
      p.use("turf", 0x8f8455), p.box(0, 0, 0.60, 1, 0.24, 0.24, "ft", 1, 0.02); if (!p.far) { p.use("oak", 0x8a7a58); for (let i = 0; i < 9; i++) { const x = -0.45 + i * 0.11; p.beam([x, 0.02, 0.64], [x + 0.22 * (p.rnd() - 0.5), 0.34 + 0.14 * p.rnd(), 0.74 + 0.08 * p.rnd()], 0.016, 0.016, false); } }
      if (o.v && k < 2) p.at(0, D + 0.02, 0.57, () => p.twBRug(0.46, 0.72, { t: 0.2, n: 2 }));
    } });
  }
  function twBdGate(p, o) {
    const a = Math.max(2, o.age), D = 2.85, st = twBdSkin(a), foot = twBdFoot(a);
    twBGateTile(p, o, { stuff: st, foot, trim: a > 2 ? twBdTrim : ["oak", twBPalm], ring: a > 2 ? twBdTrim : st, floor: ["mud", a === 4 ? 0xbfae8a : 0xb39c74], teeth: (w, n) => twBdTeeth(p, w, a, { n, t: 0.15 }), iron: ["oak", 0x6d553a], wood: 0x7a6040, sign: () => p.at(0, 0.02, 0.01, () => p.twBRug(0.56, 1.2, { t: 0.15, n: 3 })),
      shoulder: (s, t, free) => { const n = p.far ? 8 : 14; p.use(...st), p.turn([[0.26, 0], [0.215, 0.7], [0.205, D - 0.1]], n, { cap: false }), p.use(...foot), p.turn([[0.28, 0], [0.25, 0.46], [0.22, 0.48]], n, { cap: false }); if (a > 2) p.use(...twBdTrim), p.at(0, D - 0.14, 0, () => p.turn([[0.205, 0], [0.25, 0.05], [0.25, 0.12]], n)); if (free) p.use(...st), p.at(0, D - 0.02, 0, () => a === 4 ? (p.turn([[0.21, 0], [0.21, 0.42]], n, { cap: false }), p.use("plaster", 0xc9b991), p.at(0, 0.42, 0, () => p.twBDome(0.22, 0.30, { ribs: 10, tip: 0.42 }))) : p.turn(a === 2 ? [[0.21, 0], [0.21, 0.42], [0.15, 0.56], [0, 0.62]] : [[0.21, 0], [0.21, 0.46]], n, { soft: a === 2 })); else p.use(...st), p.at(0, D - 0.02, 0, () => p.turn([[0.205, 0], [0.205, 0.04]], n)); },
      front: (w, s, alone) => {
        if (a === 2) return void p.at(0, D - 0.22, 0, () => p.twBBeams(w - 0.3, { gap: 0.26, out: 0.17 }));
        p.use(...twBdTrim), p.box(0, D - 0.10, 0.03, w, 0.08, 0.1, "lrftu");
        if (alone) { p.at(0, 0, 0.004, () => p.tkFrame(1.02, 2.40, { arch: "point", t: 0.08, out: 0.05, legs: false })); if (a === 4) p.at(0, D - 0.36, 0.006, () => p.tkPanel(w - 0.5, 0.2, { colours: twBdTiles, size: 0.085, pattern: "star", frame: twBdTrim })); }
      } });
    p.height = 3.8;
  }
  function twBdLookout(p, o) {
    const a = o.age, D = 3.3, shade = (y, w, hex) => { p.use("oak", twBPalm); for (const s of be) for (const t of be) p.box(s * w * 0.42, D, t * w * 0.42, 0.055, y, 0.055, "lrfb"); p.at(0, D + y, 0, () => { p.use("thatch", hex || 0xa8925c), p.thatch(w * 0.8, w * 0.8, { rise: 0.42, eave: 0.16, verge: 0.16, thick: 0.09, ridge: 0.09, hip: true, hex: hex || 0xa8925c, sag: 0 }); }); };
    if (a === 1) {
      p.use("oak", twBPalm); for (const s of be) for (const t of be) p.at(0, 0, 0, () => p.beam([s * 0.72, 0, t * 0.72], [s * 0.42, D, t * 0.42], 0.13)); p.sides(1.0, 1.0, (l) => { p.beam([-0.62, 0.5, 0.12], [0.5, 1.75, -0.02], 0.06, 0.06, false), p.beam([0.5, 1.85, -0.03], [-0.44, 3.1, -0.10], 0.06, 0.06, false); });
      p.use("board", 0x93805f), p.box(0, D - 0.08, 0, 1.32, 0.08, 1.32, "lrfbtu"), p.sides(1.3, 1.3, (l) => { p.use("thatch", 0xa88f5e), p.box(0, D, -0.02, l, 0.42, 0.04, "lrfbt"), p.use("oak", twBPalm), p.box(0, D + 0.40, -0.02, l + 0.05, 0.05, 0.07, "lrfbtu"); }), shade(1.28, 1.3), p.at(0.0, 0, 0.74, () => p.lean(-0.10, 0, () => p.ladder(D, 0.32))), p.at(-0.55, D, -0.55, () => p.twBFlag(2.1, 0.95));
    } else {
      const st = twBdSkin(a), n = p.far ? 9 : 18; p.use(...st), p.turn([[0.80, 0], [0.62, 1.1], [0.50, D - 0.32]], n, { cap: false }), p.use(...twBdFoot(a)), p.turn([[0.86, 0], [0.78, 0.34], [0.74, 0.38]], n, { cap: false });
      p.at(0, 0, 0, () => { p.use(...st), p.at(0, 0, 0.62, () => { p.box(0, 0, 0, 0.82, 1.32, 0.34, "lrft"), p.at(0, 0, 0.175, () => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(0, 0.02, 0, 0.48, 1.12, 0.03, "f"), p.use("oak", twBCedar), p.box(0, 1.12, 0.01, 0.6, 0.08, 0.06, "lrftu"); }); }); });
      if (a < 4) for (const y of [1.55, 2.4]) p.keep(() => { p.use("oak", twBPalm); for (let i = 0; i < 8; i++) p.at(0, y, 0, i / 8 * di + y, () => p.box(0, 0, 0.56, 0.06, 0.06, 0.24, "lrftu")); });
      else p.keep(() => { for (const [y, r] of [[1.35, 0.605], [2.2, 0.555]]) p.use("glaze", 0x2b6f86), p.at(0, y, 0, () => p.turn([[r, 0], [r - 0.012, 0.16]], n, { cap: false })); });
      p.at(0, D, 0, () => { p.use(...(a > 2 ? twBdTrim : ["oak", twBPalm])), p.turn([[0.50, -0.34], [0.74, -0.06], [0.74, 0]], n), p.use(...st), p.turn([[0.74, 0], [0.74, 0.42], [0.64, 0.42], [0.64, 0]], n, { cap: false }); });
      if (a === 4) { p.use(...twBdTrim); for (let i = 0; i < 6; i++) { const q = (i + 0.5) / 6 * di; p.at(Math.sin(q) * 0.60, D + 0.4, Math.cos(q) * 0.60, () => p.turn([[0.05, 0], [0.045, 0.85]], 6, { cap: false })); } p.at(0, D + 1.22, 0, () => { p.use(...twBdTrim), p.turn([[0.60, 0], [0.74, 0.04], [0.74, 0.12]], n), p.use("plaster", 0xc9b991), p.at(0, 0.12, 0, () => p.twBDome(0.62, 0.62, { ribs: 14, tip: 0.8 })); }), p.at(0, D + 1.9, 0, () => p.twBFlag(0.9, 0.9)); } else shade(1.36, 1.24), p.at(-0.5, D, -0.5, () => p.twBFlag(2.1, 0.95));
      p.at(0, D + 0.42, 0.72, () => p.twBRug(0.42, 0.62, { t: 0.1, n: 2 }));
    }
    p.height = 5.2;
  }

  // ----- Crafts and trade -----
  function twBdMill(p, o) {
    // The mill of Sistan: between two high walls of mud a wheel of reed sails turns lying flat, and the wind itself drives the stone below
    const a = o.age, st = twBdSkin(a), h = 1.42, T = 2.2 + (a > 2 ? 0.2 : 0), w = 2.3, d = 1.85;
    p.at(0.1, 0, 1.0, () => p.ground(2.4, 0.9, { stuff: "soil", hex: 0x9d8260 }));
    p.at(0, 0, -0.35, () => {
      twBdHouse(p, w, d, h, a, { up: 0.0, sides: "x", open: (k) => k === 0 ? [twBdDoor(a, 0.45, 0.66, 1.22, { dye: 0.95 }), twBdWin(a, -0.55, 0.62, 0.36, 0.46)] : k === 1 ? [twBdWin(a, 0, 0.72, 0.32, 0.42)] : [] });
      p.at(0, h, 0, () => {
        p.use("mud", twBPale), p.box(0, -0.02, 0, w - 0.06, 0.03, d - 0.06, "t");
        const X = w / 2 - 0.13;
        for (const s of be) { p.use(...st), p.box(s * X, 0, 0, 0.26, T, d - 0.04, "lrfbt", 0.18, d - 0.16); for (const z of [-0.62, 0, 0.62]) p.box(s * X, T - 0.02, z, 0.17, 0.2, 0.24, "lrfbt", 0.12, 0.08); }
        // screens that let the wind in on one side only
        p.use(...st), p.box(-0.55, 0, d / 2 - 0.12, 0.92, T - 0.12, 0.2, "lrfbt", 0.92, 0.13), p.box(0.55, 0, -d / 2 + 0.12, 0.92, T - 0.12, 0.2, "lrfbt", 0.92, 0.13);
        if (a > 2) p.keep(() => { p.use(...twBdTrim); for (const s of be) p.box(s * X, T * 0.5, 0, 0.27, 0.06, d - 0.06, "lrfb"); p.box(-0.55, T * 0.5, d / 2 - 0.12, 0.94, 0.06, 0.23, "lrf"); });
        p.use("oak", twBPalm); for (const z of [-0.16, 0.16]) p.beam([-X - 0.25, T - 0.10, z], [X + 0.25, T - 0.10, z], 0.10); p.box(0, T - 0.16, 0, 0.3, 0.16, 0.46, "lrfbtu"), p.beam([-X - 0.2, T * 0.62, -d / 2 + 0.3], [X + 0.2, T * 0.62, -d / 2 + 0.3], 0.07);
        p.at(-X, T + 0.1, 0, () => p.twBFlag(1.15, 0.95)); p.at(-0.55, T - 0.10, d / 2 - 0.03, () => p.twBRug(0.5, 0.95, { t: 0.14, n: 3 }));
      });
    });
    p.child("sails", [0, h + 0.05, -0.35], 0, (q) => q.lean(Mt, 0, () => {
      const H = T - 0.28, R = 0.80, N = 8; q.use("oak", 0x6d553a), q.turn([[0.07, 0], [0.055, H]], 8);
      for (let i = 0; i < N; i++) q.at(0, 0, 0, i / N * di, () => { q.use("oak", 0x80684a); for (const y of [0.14, H * 0.5, H - 0.12]) q.box(0, y, R / 2, 0.045, 0.05, R, "lrfbtu"); i % 4 === 1 ? q.use("cloth", 0xe0d8c6, { dye: 0.9, vary: 0 }) : q.use("thatch", i % 2 ? 0xa88f5a : 0xb89c66, { vary: 0.05 }); q.box(0.012, 0.10, R * 0.66, 0.03, H - 0.2, R * 0.62, "lrfbtu"); });
    })), p.kids[p.kids.length - 1].tilt = -Mt;
    // corn comes in on a camel and goes out as flour
    p.at(-0.55, 0, 1.12, 1.9, () => p.twBCamel(0xa98760, { down: true, load: [0xb39a66, 0x9c8a62] })), p.at(0.98, 0, 0.95, () => p.sack()), p.at(1.22, 0, 0.75, () => p.sack({ hex: 0xc7b48c })), p.at(1.22, 0, 1.12, () => p.sack()), p.at(0.55, 0, 1.25, () => p.basket(0.18, 0xb8973e)), p.hens([[0.1, 1.3], [0.35, 0.95]]);
    p.height = h + T + 0.3;
  }
  function twBdMarket(p, o) {
    // The caravanserai: arches round a court, bales and rugs, sails of cloth against the sun
    const a = Math.max(2, o.age), st = twBdSkin(a), h = 1.5;
    p.keep(() => { p.use(a > 2 ? "cobble" : "soil", a > 2 ? 0xb9a985 : 0xa58b66, { vary: 0 }), p.box(0, 0, 0.1, 3.6, 0.03, 3.4, "t"); });
    const goods = (k) => { for (let i = 0; i < 4; i++) p.at(-1.25 + i * 0.82, 0, -0.12, () => { const q = (i + k) % 4; q === 0 ? (p.box, p.rolls(0.5, 0.5, [0x7a3a2c, 0x35506b, 0xb39a66])) : q === 1 ? (p.basket(0.17, 0xa9713c), p.at(0.3, 0, 0.05, () => p.basket(0.15, 0x7a4326))) : q === 2 ? p.twBJar(0.5) : p.crate(0.42); }); };
    p.at(0, 0, -1.32, () => twBdLoggia(p, 3.5, 1.05, h, 4, a, { arch: "four", up: 0.22, seed: 1, inside: () => goods(0), on: () => { if (a > 2) for (let i = 0; i < 4; i++) p.at(-1.3 + i * 0.866, 0, 0, () => { if (a > 3 && i === 3) return p.twBWind(0.70, 0.62, 1.85, { stuff: st, trim: twBdTrim, tile: 0x3f8a88, crest: true, head: 1.05 }); p.use("mud", twMix(st[1], 0xa88e68, 0.4)), p.twBDome(0.34, 0.30, { ribs: 0, tip: false }); }); else p.at(0.9, 0, 0, () => twBdRoofLife(p, 1, 0.7, 1)), p.at(-0.9, 0, 0, () => twBdRoofLife(p, 1, 0.7, 2)); } }));
    p.at(-1.36, 0, 0.42, Mt, () => twBdLoggia(p, 2.35, 0.95, h - 0.1, 3, a, { arch: "four", up: 0.2, seed: 7, inside: () => goods(2), on: () => { p.at(-0.5, 0, 0, () => twBdRoofLife(p, 1.0, 0.7, 1)), p.at(0.6, 0.0, 0, () => twBdRoofLife(p, 1.0, 0.7, 0)); } }));
    // the gate of the merchants at the corner of the court
    p.at(-1.36, 0, 1.55, () => { const H = a === 2 ? 1.95 : 2.35; p.use(...st), p.twBPorch(1.02, H, 0.32, 0.66, H - 0.55, { arch: "four", niche: 0.14, tile: a > 2 ? [0x2f7f80, 0x2b5f7e] : 0, trim: twBdTrim, crest: true, back: [twBdDoor(a, 0, 0.62, 1.26, { leaves: 2, deep: 0.08 })] }); p.at(0.38, H, 0.1, () => p.twBFlag(1.15, 0.95)); });
    // sails over the court, one in the army's colour
    p.tkSail([[-0.75, 1.62, -0.72], [0.55, 1.62, -0.72], [0.6, 1.42, 0.55], [-0.78, 1.42, 0.5]], { dye: 0.92, stripes: 5, sag: 0.14, poles: [2], ropes: false }), p.tkSail([[0.65, 1.62, -0.72], [1.66, 1.62, -0.72], [1.7, 1.36, 0.4], [0.7, 1.40, 0.42]], { mat: true, sag: 0.12, poles: [2, 3], ropes: false });
    // stalls
    const spice = (x, z, L) => p.at(x, 0, z, () => { p.use("board", 0x86694a), p.box(0, 0, 0, 0.98, 0.40, 0.46, "lrfbt"), L.forEach((c, i) => p.at(-0.33 + i * 0.33, 0.40, 0, () => { p.use("thatch", 0x9a7a4a), p.turn([[0.12, 0], [0.145, 0.10]], p.far ? 6 : 10, { cap: false }), p.use("soil", c), p.at(0, 0.09, 0, () => p.turn([[0.14, 0], [0.02, 0.10], [0, 0.10]], p.far ? 6 : 10)); })); });
    spice(0.0, 0.05, [0xa8662c, 0x8a3f26, 0xb08d3a]), spice(1.15, -0.15, [0x7a7a3c, 0xa8662c, 0x6b4630]);
    p.at(-0.45, 0.02, 1.05, 0.1, () => { p.use("cloth", 0x7a3a2c, { vary: 0 }), p.box(0, 0, 0, 0.66, 0.02, 0.46, "lrfbt"), p.use("cloth", 0xcbb68c, { vary: 0 }), p.box(0, 0.02, 0, 0.5, 0.004, 0.3, "t"), p.use("cloth", 0x35506b, { vary: 0 }), p.box(0, 0.024, 0, 0.36, 0.004, 0.18, "t"); }), p.at(0.15, 0, 1.45, () => p.rolls(0.5, 0.62, [0x7a3a2c, 0xb39a66, 0x35506b]));
    p.at(1.12, 0, 1.12, -0.7, () => p.twBCamel(0xa98760, { load: [0x8a5a3a, 0xb39a66], dye: 1 })), p.at(1.52, 0, 0.52, () => p.stores(3)), p.at(0.62, 0, 1.55, () => p.twBJar(0.46)), p.at(0.86, 0, 1.68, () => p.twBJar(0.36, 0xb48a5c));
    p.height = a > 3 ? 3.4 : 3.0;
  }
  function twBdFarm(p, o) {
    // An oasis: beds between ditches of water, palms in two corners, a lifting pole at the well
    const a = o.age, W = 3.72;
    p.use("soil", 0x8f7450, { vary: 0 }), p.box(0, 0, 0, W, 0.05, W, "lrfbt", W - 0.08, W - 0.08);
    p.use("lacquer", 0x4d746c, { vary: 0 }), p.box(0, 0.052, 0, W - 0.2, 0.004, 0.16, "t"), p.box(-0.35, 0.053, 0, 0.16, 0.004, W - 0.2, "t"); p.use("mud", 0xa78a62); for (const z of [-0.12, 0.12]) p.box(0, 0.04, z, W - 0.2, 0.05, 0.07, "fbt", W - 0.2, 0.03); for (const x of [-0.47, -0.23]) p.box(x, 0.04, 0, 0.07, 0.05, W - 0.2, "lrt", 0.03);
    const plot = (cx, cz, w, d, rows, fn) => { for (let i = 0; i < rows; i++) p.at(cx, 0.045, cz - d / 2 + (i + 0.5) * d / rows, () => { p.use("soil", 0x9a7d57), p.box(0, 0, 0, w, 0.04, d / rows * 0.72, "ft", w, d / rows * 0.4), p.at(0, 0.03, 0, () => fn(w - 0.1, i)); }); };
    const wheat = [0xe3bd68, 0xd6ad58, 0xeccb80];
    plot(0.82, -0.98, 1.85, 1.45, 4, (w) => twBCorn(p, w, 0.40, wheat)), plot(-1.12, -0.80, 1.15, 1.1, 3, (w) => twBCorn(p, w, 0.38, wheat)), plot(0.82, 0.98, 1.85, 1.45, 4, (w, i) => i < 2 ? twBCorn(p, w, 0.40, wheat) : twBCorn(p, w, 0.22, [0x7f9a4a, 0x6f8a42], { leaf: true, stuff: "turf", w: 0.07, gap: 0.13 }));
    plot(-1.12, 0.95, 1.15, 1.35, 3, (w) => { for (let i = 0; i < 4; i++) p.at(-w / 2 + (i + 0.5) * w / 4, 0, 0, () => p.bush(0.12, p.pick([0x7f9a4e, 0x6d8a45, 0x8aa35e]))); });
    p.at(-1.55, 0, -1.55, () => p.tkPalm(2.15, { s: 0.75 })), p.at(1.62, 0, -1.68, () => p.tkPalm(1.75, { s: 0.66 }));
    // the lifting pole
    p.at(-0.35, 0, 1.62, 0.3, () => p.keep(() => { p.use("mud", twBClay); for (const e of be) p.box(e * 0.20, 0, 0, 0.13, 0.72, 0.15, "lrfbt", 0.09, 0.11); p.use("oak", twBPalm), p.beam([-0.27, 0.68, 0], [0.27, 0.68, 0], 0.05), p.beam([0, 0.42, -0.55], [0, 1.05, 0.72], 0.045), p.use("mud", twBClay), p.at(0, 0.33, -0.55, () => p.turn([[0.10, 0], [0.13, 0.1], [0.05, 0.22]], 7)), p.use("cloth", 0xa8946c), p.beam([0, 1.03, 0.70], [0, 0.32, 0.70], 0.014, 0.014, false), p.use("cloth", 0x6e5438), p.at(0, 0.16, 0.70, () => p.turn([[0.07, 0], [0.10, 0.16]], 7, { cap: false })); }));
    if (a > 1) for (const [x, z, l, t] of [[0, -W / 2 + 0.07, W - 0.1, 0], [-W / 2 + 0.07, 0, W - 0.1, Mt]]) p.at(x, 0, z, t, () => { p.use(...(a > 2 ? twBdFoot(a) : twBdSkin(a))), p.box(0, 0, 0, l, a > 2 ? 0.32 : 0.26, 0.15, "lrfbt", l, 0.09); }); else for (const [x, z, l, t] of [[0, -W / 2 + 0.07, W - 0.1, 0], [-W / 2 + 0.07, 0, W - 0.1, Mt]]) p.at(x, 0, z, t, () => p.wattle(l, 0.3));
    // sheaves and a scarecrow in an old coat of the army
    p.at(1.5, 0.05, 0.42, () => p.keep(() => { p.use("thatch", 0xc9a85c); for (const x of [-0.16, 0.12]) p.at(x, 0, x * 0.4, () => p.turn([[0.11, 0], [0.07, 0.22], [0.13, 0.42], [0.05, 0.48]], 8)); }));
    p.at(0.15, 0, -0.62, 0.2, () => p.keep(() => { p.use("oak", 0x7a6248), p.box(0, 0, 0, 0.045, 0.85, 0.045, "lrfb"), p.use("cloth", 0xcfc6b2, { dye: 0.85 }), p.at(0, 0.30, 0, () => p.turn([[0.15, 0], [0.09, 0.31], [0.03, 0.34]], 7, { cap: false })), p.beam([-0.26, 0.6, 0.01], [0.26, 0.6, 0.01], 0.09, 0.08), p.use("cloth", 0xd2c8b0), p.at(0, 0.66, 0, () => p.turn([[0.05, 0], [0.10, 0.06], [0.09, 0.15], [0, 0.18]], 8)); }));
    p.height = 1.1;
  }
  function twBdSmith(p, o) {
    const a = Math.max(2, o.age), st = twBdSkin(a), h = 1.5;
    p.at(0.1, 0, 0.75, () => p.ground(2.6, 1.4, { stuff: "soil", hex: 0x8f785a }));
    p.at(-0.48, 0, -0.75, () => twBdLoggia(p, 1.9, 1.3, h, 1, a, { arch: "point", up: 0.22, horns: a === 2 ? 0.24 : 0, spring: 0.46, inside: () => { p.at(-0.45, 0, -0.25, () => { p.use("mud", twBClay, { soot: 0.25 }), p.box(0, 0, 0, 0.72, 0.52, 0.5, "lrfbt"), p.use("ember", 0x7a3418, { glow: 0.8 }), p.box(0, 0.52, 0, 0.42, 0.03, 0.3, "t"), p.at(0, 0.54, 0, () => p.flames(0.3, 0.22)); }); p.at(0.5, 0, -0.25, () => p.rack(0.7)); }, on: () => p.at(0.35, 0, -0.1, () => twBdRoofLife(p, 0.9, 0.8, 2)) }));
    // the furnace: a tall bell of mud that smokes
    p.at(1.0, 0, -0.72, () => { p.use("mud", twMix(st[1], 0x8f6d4a, 0.4), { soot: 0.12 }), p.turn([[0.52, 0], [0.50, 0.5], [0.40, 1.15], [0.24, 1.85], [0.20, 2.15], [0.13, 2.15], [0.12, 1.95]], p.far ? 9 : 16, { cap: false, soft: true }), p.use("ember", 0x7a3418, { glow: 0.75 }), p.at(0, 0.08, 0.47, () => p.lean(-0.05, 0, () => p.box(0, 0, 0, 0.26, 0.28, 0.06, "f"))), p.use("mud", twBClay, { soot: 0.2 }); for (const e of be) p.box(e * 0.18, 0.04, 0.50, 0.09, 0.36, 0.10, "lrft"); p.box(0, 0.38, 0.49, 0.46, 0.09, 0.12, "lrftu"); if (a > 2) p.use(...twBdTrim), p.at(0, 1.12, 0, () => p.turn([[0.41, 0], [0.44, 0.03], [0.42, 0.09]], p.far ? 9 : 16, { cap: false })); p.smoke(0, 2.25, 0); });
    p.at(-0.48, 1.40, -0.10, () => p.awning(1.7, 0.78, 0.30, { poles: -1.10, dye: 0.95 }));
    p.at(0.22, 0, 0.55, () => p.anvil()), p.at(0.92, 0, 0.62, 0.4, () => p.grindstone()), p.at(-1.15, 0, 0.85, 0.3, () => p.rack(0.8)), p.at(1.18, 0, 0.1, () => p.woodpile(0.5, 0.42)), p.at(-0.4, 0, 1.12, () => p.trough(0.6)), p.at(0.62, 0, 1.2, () => p.twBJar(0.42)), p.at(-1.42, 0.62, -0.75, -Mt, () => p.shield(0.4, { round: true })), p.at(0.49, 0.72, -0.62, Mt, () => 0);
    p.at(0.40, h + 0.02, -0.10, () => 0), p.at(-1.3, h + 0.2, -1.25, () => p.twBFlag(1.1, 0.9));
    p.height = 2.4;
  }
  function twBdWorkshop(p, o) {
    // Where the mangonels are made: two high vaults open to the yard
    const a = Math.max(3, o.age), st = twBdSkin(a), h = 2.0;
    p.at(0, 0, 0.8, () => p.ground(3.6, 2.2, { stuff: "soil", hex: 0x9d8260 }));
    p.at(-0.2, 0, -0.95, () => {
      twBdLoggia(p, 3.1, 1.6, h, 2, a, { arch: "point", spring: 0.46, up: 0.2, top: a === 4 ? "step" : "flat", inside: () => { p.at(-0.8, 0, -0.1, () => p.table(1.0, 0.5)), p.at(0.8, 0, -0.35, () => p.planks(1.0, 0.6, 0.6)), p.at(-0.3, 0, -0.5, () => p.rack(0.8)); }, on: () => { for (const x of [-0.76, 0.76]) p.at(x, -0.03, 0, Mt, () => { p.use("mud", twMix(st[1], 0xa88e68, 0.35)), p.twBVault(1.42, 1.16, 0.55, { rim: twBdTrim }); }); } });
      for (const x of [-1.42, 0, 1.42]) p.at(x, h + 0.06, 0.81, () => p.twBRug(0.32, 0.8, { n: 2, t: 0.14 }));
    });
    if (a === 4) p.at(-1.55, 2.0, -1.5, () => p.twBWind(0.6, 0.6, 1.5, { stuff: st, trim: twBdTrim, crest: true, head: 0.95 }));
    // shear legs over an engine half done
    p.at(1.18, 0, 0.62, () => p.keep(() => { p.use("oak", 0x8a7354); const top = [0, 2.75, 0]; for (const [x, z] of [[-0.62, -0.42], [0.55, -0.5], [0.05, 0.75]]) p.beam([x, 0, z], top, 0.09); p.rope([0, 2.68, 0.0], [0, 1.25, 0.02], 0), p.use("oak", 0x7d664b), p.at(0, 1.15, 0.02, 0.3, () => p.beam([-0.6, 0, 0], [0.6, 0.06, 0], 0.14)); }));
    p.at(-0.55, 0, 0.95, 0.12, () => p.keep(() => {
      p.use("oak", 0x8f7755); for (const s of be) { p.box(s * 0.38, 0.16, 0, 0.11, 0.13, 1.5, "lrfbt"), p.beam([s * 0.37, 0.28, 0.5], [s * 0.32, 1.35, 0], 0.09), p.beam([s * 0.37, 0.28, -0.5], [s * 0.32, 1.35, 0], 0.09); for (const z of [-0.5, 0.5]) p.at(s * 0.47, 0.2, z, Mt, () => p.wheel(0.2)); } for (const z of [-0.6, 0.6]) p.box(0, 0.17, z, 0.8, 0.1, 0.11, "lrfbt"); p.beam([-0.45, 1.34, 0], [0.45, 1.34, 0], 0.09), p.beam([0, 0.55, 0.85], [0, 2.05, -0.55], 0.10), p.use("cloth", 0x6e5438), p.at(0, 0.42, 0.95, () => p.turn([[0.05, 0], [0.18, 0.06], [0.20, 0.14]], 8, { cap: false })), p.use("cloth", 0xe0d8c6, { dye: 0.95 }), p.box(0, 1.6, -0.18, 0.13, 0.16, 0.18, "lrfbtu");
    }));
    p.at(-1.62, 0, 0.85, () => p.twBJar(0.5, 0x6f5a45)), p.at(-1.5, 0, 1.2, () => p.twBJar(0.42, 0x6f5a45)), p.at(0.55, 0, 1.6, () => p.stones(8, 0.12)), p.at(1.52, 0, 1.58, () => p.stores(3)), p.at(-1.05, 0, 1.68, 0.1, () => p.twBLogs(1.05, 3, 0.11)), p.at(0.2, 0, 1.75, () => twBdPole(p, 2.6, 1.05));
    p.height = 3.3;
  }
  function twBdCamp(p, o) {
    const a = o.age, st = twBdSkin(a);
    p.at(0.1, 0, 0.5, () => p.ground(2.6, 1.9, { stuff: "soil", hex: 0x9d8260 }));
    p.at(-0.72, 0, -0.78, () => a === 1 ? (p.use("thatch", 0xa88f5e), p.sides(1.3, 1.1, (l, k) => p.wall(l, 1.25, { open: k === 0 ? [{ x: 0, y: 0, w: 0.6, h: 1.1, deep: 0.08, as: "dark", hex: 0x33281c }] : [] })), p.at(0, 1.25, 0, () => p.thatch(1.3, 1.1, { rise: 0.55, eave: 0.2, verge: 0.18, thick: 0.12, ridge: 0.12, hip: true, hex: 0xa38d5e }))) : twBdHouse(p, 1.4, 1.2, 1.36, a, { up: 0.2, horns: a === 2 ? 0.22 : 0, top: a > 2 ? "step" : "soft", n: 5, beams: a === 2 ? "fr" : "", open: (k) => k === 0 ? [twBdDoor(a, 0, 0.6, 1.16)] : k === 1 ? [twBdWin(a, 0, 0.62, 0.32, 0.4)] : [], on: () => twBdRoofLife(p, 0.9, 0.8, 1) }));
    // a roof of mats over the sawyers
    p.tkSail([[0.1, 1.72, -1.2], [1.38, 1.72, -1.2], [1.40, 1.45, 0.05], [0.08, 1.45, 0.05]], { mat: true, sag: 0.10, poles: [0, 1, 2, 3], ropes: false }), p.at(0.75, 0, -0.75, () => p.twBLogs(1.05, 4, 0.13)), p.at(0.72, 0, -0.28, () => p.planks(1.0, 0.36, 0.42));
    p.at(-0.75, 0, 0.62, 0.15, () => p.keep(() => { p.use("oak", twBPalm); for (const s of be) p.beam([s * 0.5, 0, -0.24], [s * 0.5, 0.75, 0.13], 0.06), p.beam([s * 0.5, 0, 0.24], [s * 0.5, 0.75, -0.13], 0.06); p.use("oak", 0x8d7352), p.at(-0.78, 0.66, 0, () => p.lean(0, -Mt, () => p.turn([[0.12, 0], [0.11, 1.55]], p.far ? 6 : 9))), p.use("iron", 0x8a8d8e), p.box(0.16, 0.42, 0, 0.014, 0.42, 0.5, "lrfbtu"); }));
    p.at(0.78, 0, 0.88, 0.5, () => p.twBCamel(0xa98760, { load: [0x7d664b, 0x7d664b], dye: 1 })), p.at(-0.15, 0, 1.25, 0.3, () => p.twBLogs(0.8, 2, 0.12)), p.at(-1.3, 0, 1.15, () => p.stores(2)), p.at(-1.32, a === 1 ? 0 : 1.36, -1.25, () => p.twBFlag(a === 1 ? 2.4 : 1.4, 0.95));
    p.height = 2.0;
  }
  function twBdMine(p, o) {
    const a = o.age, st = twBdSkin(a);
    p.at(0.1, 0, 0.7, () => p.ground(2.5, 1.4, { stuff: "soil", hex: 0x8f7a5c }));
    p.at(0.2, 0, -0.72, () => p.rock(2.6, 1.5, 1.85, { seed: 12 })), p.at(-0.80, 0, -0.62, () => p.rock(1.5, 1.5, 1.65, { seed: 15 })), p.at(1.08, 0, -0.30, () => p.rock(0.9, 1.1, 0.85, { seed: 18 }));
    p.at(-0.42, 0, 0.36, () => { p.use(...st), p.wall(1.42, 1.72, { open: [{ x: 0, y: 0, w: 0.76, h: 1.36, arch: a > 2 ? "point" : "flat", as: "dark", hex: 0x120f0c, deep: 0.26 }] }); for (const s of be) p.quad([s * 0.71, 0, 0], [s * 0.71, 0, -0.6], [s * 0.71, 1.72, -0.6], [s * 0.71, 1.72, 0]); p.at(0, 1.72, -0.12, () => { p.use(...st), p.twBTop(1.42, 0.3, 0.14, { top: a > 2 ? "step" : "soft", spouts: "", n: 5 }); }); if (a < 3) p.use("oak", twBPalm), p.box(0, 1.36, 0.02, 1.1, 0.12, 0.09, "lrftu"); else p.use(...twBdTrim), p.tkFrame(0.76, 1.36, { arch: "point", t: 0.08, out: 0.04 }); for (const e of be) p.at(e * 0.56, 1.66, 0.02, () => p.twBRug(0.2, 0.62, { n: 1, t: 0.05 })); });
    // the furnace where ore is smelted, the shaft with its horns
    p.at(-1.18, 0, 0.72, () => { p.use("mud", twBClay, { soot: 0.1 }), p.turn([[0.32, 0], [0.30, 0.35], [0.20, 0.78], [0.15, 0.95], [0.10, 0.95], [0.09, 0.85]], p.far ? 8 : 13, { cap: false, soft: true }), p.use("ember", 0x7a3418, { glow: 0.75 }), p.at(0, 0.05, 0.29, () => p.box(0, 0, 0, 0.16, 0.18, 0.05, "f")), p.smoke(0, 1.05, 0); });
    p.at(0.82, 0, 0.62, -0.3, () => p.twBWell({ stuff: st })), p.at(-0.42, 0, 0.98, () => p.basket(0.2, 0x77716a)), p.at(-0.08, 0, 1.18, () => p.basket(0.18, 0xa0793c)), p.at(1.22, 0, 1.25, () => p.stones(9, 0.12, 0x8a8272)), p.at(0.35, 0, 1.32, () => { p.use("rock", 0x9a9184), p.box(0, 0, 0, 0.5, 0.2, 0.36, "lrfbt", 0.42, 0.3), p.at(0.02, 0.2, 0, () => p.stones(4, 0.07, 0xa0793c)); }), p.at(1.38, 0, -1.3, () => p.twBFlag(2.6, 1.0));
    p.height = 2.2;
  }
  twBook("dune", { tower: twBdTower, keep: twBdKeep, wall: twBdWall, palisade: twBdPalisade, gate: twBdGate, lookout: twBdLookout, mill: twBdMill, market: twBdMarket, farm: twBdFarm, smith: twBdSmith, workshop: twBdWorkshop, camp: twBdCamp, mine: twBdMine });
