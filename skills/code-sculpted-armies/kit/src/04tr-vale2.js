  // ===== The Vale builds: castle, walls and works of war =====
  // Heights that the rules know: tower deck 3.6, keep deck 4.25, wall 2.5, palisade 1.9, gate 2.85. Where men stand: docs/ARCHITECTURE.md.
  var tvStoneOf = (a) => a >= 4 ? ["ashlar", 0xbcb099] : ["rubble", 0xaca18b], tvDressed = 0xbfb49d;
  // A stone floor on a roof, w by d, its top at y 0
  function tvDeck(p, w, d, wood) { p.keep(() => { wood ? p.use("board", 0x86745a, { wear: 0.12 }) : p.use("ashlar", 0x9f9684, { vary: 0.05, wear: 0.20 }); const n = p.far ? 1 : 4; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.box(-w / 2 + (i + 0.5) * w / n, -0.05, -d / 2 + (j + 0.5) * d / n, w / n, 0.05, d / n, "t"); }); }
  function tvTower(p, o) {
    const a = o.age, D = 3.6;
    if (a === 1) {
      // Raw timber on stones, hides against fire
      p.use("rubble", tvRubble); for (const s of be) for (const t of be) p.box(s * 1.16, 0, t * 1.16, 0.42, 0.22, 0.42, "lrfbt", 0.34, 0.34);
      p.use("oak", 0x6d5740); for (const s of be) for (const t of be) p.beam([s * 1.16, 0.15, t * 1.16], [s * 1.0, D - 0.12, t * 1.0], 0.2);
      p.sides(2.16, 2.16, (w, k) => { p.beam([-w / 2, 0.45, 0.04], [w / 2 - 0.04, 1.75, -0.02], 0.09), p.beam([w / 2, 0.45, 0.0], [-w / 2 + 0.04, 1.75, -0.06], 0.09), p.beam([-w / 2, 1.85, -0.03], [w / 2, 1.85, -0.03], 0.12), p.beam([-w / 2, 1.95, 0.0], [w / 2, 3.1, -0.05], 0.08), p.beam([w / 2, 1.95, -0.04], [-w / 2, 3.1, -0.08], 0.08); });
      p.at(0, 0, 0, () => { p.use("oak", twOak); for (let i = 0; i < 5; i++) p.box(-1.2 + i * 0.6, D - 0.24, 0, 0.12, 0.19, 2.95, "lrfb"); });
      p.at(0, D, 0, () => tvDeck(p, 2.86, 2.86, true));
      p.at(0, D, 0, () => p.sides(2.9, 2.9, (w, k) => { const n = p.far ? 4 : 11; for (let i = 0; i < n; i++) p.use("board", p.pick([0x7b674e, 0x86725a, 0x715d46])), p.box(-w / 2 + (i + 0.5) * w / n, -0.32, -0.05, w / n - 0.012, 0.70 + 0.10 * p.rnd(), 0.05, "lrfb"); p.use("oak", twOak), p.box(0, 0.28, -0.1, w, 0.08, 0.06, "fbt"), p.box(0, -0.28, 0, w, 0.12, 0.09, "lrftu"); if (k === 0 || k === 1) p.at(0, 0.30, 0.02, () => p.banner(0.62, 1.0, { tail: "swallow", wind: 0.4 })); }));
      p.at(0.9, 0, 0.55, () => { p.at(0, 0.0, 0, Mt, () => p.lean(-0.08, 0, () => p.ladder(D - 0.2, 0.34))); });
    } else {
      const up = a === 2 ? 2.25 : D - 0.42, W = a === 2 ? 2.3 : 2.38, st = tvStoneOf(a), trim = ["ashlar", tvDressed];
      const door = tvDoor(0, 0.72, 1.3, { arch: a === 4 ? "point" : "round", deep: 0.14, dye: 1 });
      p.use(...st), p.foot(W, W, 0.5, 0.17, 1.12);
      const holes = (k, w) => k === 0 ? [{ x: 0, y: 2.02, w: 0.40, h: 0.62, arch: "round", as: "window", stone: true, deep: 0.14, mullion: 1 }] : [{ x: -w * 0.2, y: 1.2, w: 0.09, h: 0.5, as: "slit", deep: 0.1 }, { x: w * 0.2, y: 2.2, w: 0.09, h: 0.5, as: "slit", deep: 0.1 }].filter((q) => q.y + q.h < up - 0.05);
      p.sides(W, W, (w, k) => { p.use(...st), p.wall(w, up, { open: a === 2 && k === 0 ? [] : holes(k, w) }); });
      p.use(...trim), p.at(0, 0.5, 0, () => p.quoins(W, W, up - 0.5, { size: 0.2, high: 0.24 }));
      // the door stands in a shallow porch
      p.at(0, 0, W / 2 + 0.17, () => { p.use(...trim), p.wall(1.12, 1.62, { open: [door] }); for (const s of be) p.box(s * 0.55, 0, -0.1, 0.04, 1.62, 0.22, "lr"); p.box(0, 1.6, -0.09, 1.24, 0.1, 0.3, "lrftu"); });
      if (a > 2) p.use(...trim), p.at(0, 1.78, 0, () => p.band(W, W, 0, 0.09, 0.04));
      if (a === 2) {
        // the head is still of wood and stands out on brackets
        p.at(0, up, 0, () => {
          p.sides(W, W, (w) => p.jetty(w, 0.27, { brackets: 4 }));
          p.sides(2.88, 2.88, (w, k) => { p.use("board", 0x7c6950), p.wall(w, D - up + 0.02, { step: 0.7, open: [-0.75, 0, 0.75].map((x) => ({ x, y: 0.62, w: 0.2, h: 0.24, deep: 0.06, as: "dark" })) }), p.frame(w, D - up, { bays: 4, rails: [0.5], brace: "none", size: 0.09, open: [] }); });
        });
        p.at(0, D, 0, () => { tvDeck(p, 2.82, 2.82, true), p.sides(2.9, 2.9, (w) => { p.use("board", 0x82705a); for (const x of [-1.08, -0.36, 0.36, 1.08]) p.box(x, 0, -0.06, 0.46, 0.46, 0.07, "lrfbt"); p.box(0, 0, -0.06, w, 0.2, 0.075, "lrfbt"), p.use("oak", twOak), p.box(0, 0.19, -0.06, w, 0.06, 0.11, "lrfbtu"); }); });
      } else {
        p.at(0, D - 0.42, 0, () => { p.sides(W, W, (w) => { p.use(...trim), p.at(0, 0.34, 0, () => p.corbels(w + 0.1, 0.25, 0.36)); }); p.use(...st), p.box(0, 0, 0, W - 0.02, 0.4, W - 0.02, "lrfb"), p.box(0, 0.32, 0, 2.9, 0.10, 2.9, "lrfbu"); });
        p.at(0, D, 0, () => { tvDeck(p, 2.88, 2.88), p.sides(2.9, 2.9, (w) => { p.use(...st), p.crenels(w, { n: 5, t: 0.2, low: 0.2, high: 0.25, gap: 0.24 }); }); });
      }
      if (a === 4) for (const s of be) p.at(s * 1.24, 0, -1.24, () => { p.at(0, D - 0.95, 0, () => p.keep(() => { p.use(...trim), p.turn([[0.02, -0.5], [0.16, -0.25], [0.33, 0]], 10, { cap: false }); })), p.at(0, D - 0.95, 0, () => p.keep(() => { p.use(...st), p.turn([[0.33, 0], [0.33, 2.0]], 12), p.use("plaster", 0x0d0c0a), p.at(0, 1.35, 0, s * -0.8, () => p.box(0, 0, 0.32, 0.05, 0.34, 0.025, "f")), p.use(...trim), p.at(0, 1.88, 0, () => p.turn([[0.33, 0], [0.39, 0.07], [0.39, 0.13]], 12)), p.at(0, 2.0, 0, () => { p.use(...tvCovers.dark.cover), p.cone(0.36, 1.05, { eave: 0.08, tall: 0.13, flare: 0.08 }), p.finial(1.05); s > 0 && p.at(0, 1.1, 0, () => p.flag(0.85, 0.8, { turn: -0.5 })); }); })); });
      p.sides(W, W, (w, k) => { if (k < 2) p.at(k ? 0 : 0.78 * 0, D - 0.62, 0.06, () => k ? p.banner(0.56, 1.35, { tail: "swallow" }) : 0); if (!k) for (const s of be) p.at(s * 0.76, D - 0.62, 0.06, () => p.banner(0.42, 1.15, { tail: "point" })); });
    }
    p.at(0, D, 0, () => {
      p.at(0, 0.0, -0.1, () => p.trapdoor(0.0001 + 0.42)), p.at(1.08, 0, 1.08, () => p.quiver()), p.at(-1.08, 0, 1.08, () => p.stones(6, 0.075));
      a < 4 && p.at(-1.18, 0, -1.18, () => p.flag(1.7, 0.95, { turn: -0.5 })), a < 4 && p.at(1.12, 0, -1.12, () => p.brazier());
    });
    p.height = a === 4 ? 6.4 : 5.3;
  }
  function tvKeep(p, o) {
    const a = Math.max(3, o.age), D = 4.25, st = tvStoneOf(a), trim = ["ashlar", tvDressed], W = 4.24, H = D - 0.45, front = o.civic;
    p.use(...st), p.foot(W, W, 0.62, 0.21, 1.66);
    const two = (x, y, s = 1) => ({ x, y, w: 0.46 * s, h: 0.86 * s, arch: a === 4 ? "point" : "round", as: "window", stone: true, deep: 0.16, mullion: 1, transom: 0.5 }), slit = (x, y) => ({ x, y, w: 0.10, h: 0.56, as: "slit", deep: 0.12 });
    p.sides(W, W, (w, k) => {
      p.use(...st), p.wall(w, H, { open: k === 0 ? [{ x: 0, y: 0, w: 1.1, h: 1.7, as: "none", deep: 0.2 }, two(-1.05, 2.35), two(0, 2.5, 1.15), two(1.05, 2.35), slit(-1.15, 1.15), slit(1.15, 1.15)] : [two(-0.82, 2.35), two(0.82, 2.35), slit(-0.82, 1.1), slit(0.82, 1.1)] });
      p.use(...trim);
      if (k) p.box(0, 0, 0.05, 0.46, H - 0.1, 0.14, "lrft"), p.box(0, 0, 0.09, 0.56, 0.9, 0.24, "lrft", 0.46, 0.14);
      p.box(0, 2.02, 0.02, w - 0.6, 0.10, 0.08, "ftu");
    });
    // The gate of the keep: a deep arch, studded leaves, a stair of three steps
    p.at(0, 0, W / 2 + 0.17, () => {
      p.use(...trim), p.wall(1.66, 1.98, { open: [tvDoor(0, 1.02, 1.62, { arch: a === 4 ? "point" : "round", deep: 0.30, leaves: 2, dye: 1, step: false })] });
      for (const s of be) p.quad([s * 0.83, 0, 0], [s * 0.83, 0, -0.3], [s * 0.83, 1.98, -0.3], [s * 0.83, 1.98, 0]);
      p.box(0, 1.96, -0.12, 1.8, 0.11, 0.34, "lrftu"), p.at(0, 2.07, -0.13, () => p.crenels(1.7, { n: 4, t: 0.12, low: 0.09, high: 0.13, gap: 0.16, loops: false }));
      p.use("ashlar", 0xa79d89, { wear: 0.3 }); for (let i = 0; i < 2; i++) p.box(0, 0, 0.06 + 0.06 * (1 - i), 1.36 - i * 0.2, 0.07 * (i + 1), 0.20 + 0.10 * (1 - i), "lrft");
    });
    // The head: corbels, a walk behind teeth
    p.at(0, H, 0, () => { p.sides(W, W, (w) => { p.use(...trim), p.at(0, 0.36, 0, () => p.corbels(w - 0.5, 0.26, 0.42, { gap: 0.36 })); }); p.use(...st), p.box(0, 0, 0, W - 0.02, 0.4, W - 0.02, "lrfb"), p.box(0, 0.34, 0, W + 0.56, 0.11, W + 0.56, "lrfbu"); });
    p.at(0, D, 0, () => { tvDeck(p, W + 0.5, W + 0.5), p.sides(W + 0.56, W + 0.56, (w) => { p.use(...st), p.crenels(w - 0.9, { n: 6, t: 0.2, low: 0.22, high: 0.25, gap: 0.26 }); }); });
    // Four round towers. The two at the back stand higher and carry roofs in the last age
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const roofed = a === 4 && t < 0 && !o.civic, h = roofed ? D + 1.5 : D + (t < 0 && !o.civic ? 0.85 : o.civic ? 0.0 : 0.5), aim = Math.atan2(s, t);
      p.round(0.47, h, { stuff: st, trim, strings: [2.02], slits: [[aim, 1.1], [aim + 0.5, 2.7], [aim - 0.6, 3.4 ]], top: roofed ? "cone" : "teeth", rise: 1.35, cover: tvCovers.dark.cover, out: 0.06, teeth: { n: 6 } });
      if (t < 0 && !o.civic) p.keep(() => { p.use("plaster", twDark, { ao: 0.5 }), p.at(0, D, 0, Math.atan2(-s, -t), () => { p.box(0, 0, 0.44, 0.36, 0.84, 0.05, "f"), p.use("board", 0x6b5439), p.box(-0.2, 0, 0.52, 0.03, 0.84, 0.2, "lrfb"); }); });
      if (t < 0) p.at(0, roofed ? h + 1.4 : h, 0, () => p.flag(roofed ? 0.95 : 1.45, 1.15, { turn: -0.5 + s * 0.12 }));
    });
    p.sides(W, W, (w, k) => {
      if (k === 0) for (const s of be) p.at(s * 0.52, 3.62, 0.08, () => p.banner(0.42, 1.25, { tail: "point" }));
      if (k === 1 || k === 3) p.at(0, 3.62, 0.16, () => p.banner(0.66, 1.75, { tail: "swallow" }));
    });
    if (o.civic) {
      p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); });
      p.braziers = true;
    }
    // What the garrison keeps up there, clear of every place where a man stands
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier());
      // a kerb of dressed stone round the floor, planks from the trap to the turret doors, and along the parapet water, sand, spare shafts and a bench
      p.use("ashlar", 0xb5aa94, { wear: 0.15 }), p.sides(W + 0.10, W + 0.10, (w) => p.box(0, 0, -0.06, w, 0.02, 0.12, "fbt")), p.use("board", 0x7f6d55, { wear: 0.1 });
      for (const s of be) for (let i = 0; i < 5; i++) { const f = (i + 0.5) / 5; p.at(s * (0.30 + 1.22 * f), 0, 0.70 - 2.22 * f, s * -0.50, () => p.box(0, 0, 0, 0.30, 0.016, 0.46, "lrfbt")); }
      if (!p.far) p.at(0, 0, 1.99, () => p.barrel({ r: 0.13, h: 0.34 })), p.at(-0.28, 0, 2.02, () => p.barrel({ r: 0.11, h: 0.28 })), p.at(0, 0, -1.99, () => p.bench(0.7)), p.at(1.99, 0, 1.18, () => p.crate(0.28)), p.at(-1.99, 0, 1.16, () => p.sack({ s: 0.14 })), p.at(-1.98, 0, 0.14, () => p.basket(0.13, 0x9b9383)), p.at(-1.16, 0, 2.02, () => p.stones(5, 0.075)), p.at(1.99, 0, 0.06, Mt, () => { p.use("oak", 0x9a8259); for (let i = 0; i < 5; i++) p.beam([-0.30, 0.03 + (i % 2) * 0.035, -0.06 + i * 0.03], [0.30, 0.03 + (i % 2) * 0.035, -0.05 + i * 0.03], 0.028, 0.028, false); }); });
    p.height = a === 4 && !o.civic ? 7.75 : 6.4;
  }
  // Walls: one tile, joined to its neighbours. links: 1 +x, 2 -x, 4 +z, 8 -z; the same times 16 when the neighbour is a tower or a keep
  function tvWall(p, o) {
    const a = o.age, D = 2.5, L = o.links, st = a >= 4 ? ["ashlar", 0xb7ab94, { run: 1 }] : ["rubble", a === 2 ? 0xa2977f : 0xaca18b, { run: 1 }], cap = ["ashlar", tvDressed, { run: 1 }], T = 0.878;
    p.use(...st), p.box(0, 0, 0, T, D - 0.05, T, "");
    p.at(0, D, 0, () => p.keep(() => { p.use("cobble", 0x9b917e, { run: 1, wear: 0.2 }), p.box(0, -0.05, 0, 1, 0.05, 1, "t"); }));
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4;
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          const R = far ? 1.1 : 0.5;
          if (!far && R === 0.5) { p.use(...st), p.quad([-T / 2, 0, 0.5], [T / 2, 0, 0.5], [T / 2, 0.02, 0.5], [-T / 2, 0.02, 0.5]); }
          // the arm toward the neighbour; its side faces belong to the corner posts below
          for (const s of be) { p.use(...st); if (far) p.quad(s > 0 ? [T / 2, 0, R] : [-T / 2, 0, T / 2], s > 0 ? [T / 2, 0, T / 2] : [-T / 2, 0, R], s > 0 ? [T / 2, D, T / 2] : [-T / 2, D, R], s > 0 ? [T / 2, D, R] : [-T / 2, D, T / 2]), p.at(s * 0.40, D, (R + 0.5) / 2, s * Mt, () => p.crenels(R - 0.5, { n: 1, t: 0.16, low: 0.2, high: 0.24, loops: false })); }
          if (far) p.keep(() => { p.use("cobble", 0x9b917e, { run: 1, wear: 0.2 }), p.box(0, D - 0.05, (R + 0.5) / 2, 0.9, 0.05, R - 0.5, "t"); });
          for (const s of be) { const side = k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8); if (!(L & side)) continue; p.use(...st), p.box(s * (T / 2 + 0.03), 0, T / 2 + 0.03, 0.06, D, 0.06, "lrf"); }
          return;
        }
        // an outer face: battered foot, two courses that stand out, a parapet with two teeth
        p.at(0, 0, T / 2, () => {
          p.use(...st), p.wall(1, D, { step: 0.55 }), p.box(0, 0, 0.0, 1, 0.42, 0.2, "f", 1, 0.02);
          p.use(...cap), p.box(0, D - 0.30, 0.03, 1, 0.07, 0.08, "ftu"), p.box(0, D - 0.06, 0.03, 1, 0.08, 0.1, "ftu");
          if (!p.far) for (const x of [-0.375, -0.125, 0.125, 0.375]) p.box(x, D - 0.2, 0.035, 0.09, 0.14, 0.09, "lrfu");
        });
        p.at(0, D, T / 2 + 0.03, () => {
          p.use(...st); for (const x of [-0.25, 0.25]) { p.box(x, 0.2, -0.08, 0.29, 0.24, 0.16, "lrfb"), p.keep(() => { p.use(...cap), p.box(x, 0.43, -0.08, 0.32, 0.05, 0.2, "lrfbtu", 0.26, 0.1); }); if (!p.far && x > 0) p.keep(() => { p.use("plaster", 0x100e0c, { ao: 0.6 }), p.box(x, 0.16, -0.08, 0.035, 0.22, 0.172, "fb"); }); }
          p.box(0, 0, -0.08, 1, 0.2, 0.16, "fbt");
        });
        if (o.v && (k === 0 || k === 1 || !(L & 3) )) p.at(0, D - 0.24, T / 2 + 0.1, () => p.banner(0.44, 1.05, { tail: "swallow", wind: 0.4 }));
      });
    }
  }
  function tvPalisade(p, o) {
    const D = 1.9, L = o.links, T = 0.80;
    p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x84735c, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); }));
    p.use("oak", twOak); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.1, D - 0.05, 0.1, "lrfb");
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k];
      p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x84735c), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) for (let i = 0; i < 3; i++) p.use("oak", 0x74604a), p.at(s * 0.42, 0, 0.6 + i * 0.2, () => { p.piece(), p.turn([[0.1, 0], [0.095, D + 0.25], [0, D + 0.46]], 7, { cap: false }); }); }); return; }
        const n = 5;
        for (let i = 0; i < n; i++) { const x = -0.4 + i * 0.2, h = D + 0.27 + 0.16 * p.rnd(); p.use("oak", p.pick([0x7a664e, 0x6d5a44, 0x857158])), p.at(x, 0, 0.44 + 0.02 * p.rnd(), p.rnd() * 6, () => { p.piece(), p.turn([[0.108, 0], [0.10, h]], 8, { cap: false }), p.keep(() => { p.use("oak", 0xa98c62), p.at(0, h, 0, () => p.turn([[0.10, 0], [0, 0.19]], 8)); }); }); }
        p.use("oak", twOak), p.box(0, 1.5, 0.32, 1, 0.09, 0.07, "fbtu"), p.box(0, 0.5, 0.32, 1, 0.09, 0.07, "fbtu");
        if (!p.far) p.use("cloth", 0xa8946c, { vary: 0 }), p.beam([-0.5, 1.56, 0.555], [0.5, 1.56, 0.555], 0.03, 0.05, false), p.beam([-0.5, 0.52, 0.565], [0.5, 0.52, 0.565], 0.03, 0.05, false);
        p.use("turf", 0x66703f), p.box(0, 0, 0.52, 1, 0.13, 0.14, "ft", 1, 0.0);
        if (o.v && k < 2) p.at(0, 1.72, 0.57, () => p.shield(0.44));
      });
    }
  }
  function tvGate(p, o) {
    // The way goes along z, one tile wide. 256 and 512: another gate stands at +x or -x and the two share one arch.
    const a = o.age, L = o.links, D = 2.85, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, st = tvStoneOf(Math.max(3, a)), trim = ["ashlar", tvDressed];
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74;
    for (const s of be) if (!join(s)) {
      p.use(...st), p.box(s * 0.62, 0, mid, 0.24, D - 0.05, deep, "lrfb"), p.box(s * 0.63, 0, mid, 0.27, 0.45, deep + 0.06, s > 0 ? "rfb" : "lfb", 0.24, deep);
      // round shoulders stand before the piers
      if (!(L & 4)) p.at(s * 0.68, 0, front - 0.02, () => tvBartizan(p, a, D, st, trim, s, 1, !(L & (s > 0 ? 16 : 32))));
      if (!(L & 8)) p.at(s * 0.68, 0, -back + 0.02, () => tvBartizan(p, a, D, st, trim, s, -1, !(L & (s > 0 ? 16 : 32))));
    }
    // the arch: stones over the way, and the vault behind them
    const n = p.far ? 5 : 9, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; const q = Mt * f; return r ? [-0.5 + (1 - Math.cos(q)), 1.575 + 0.5 * Math.sin(q)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1);
      p.use(...st);
      for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.poly([[A[0], A[1], 0], [B[0], B[1], 0], [B[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [B[0], B[1], -deep / 2 - 0.02], [B[0], B[1], 0], [A[0], A[1], 0]); }
      p.use(...trim); if (!p.far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1), k = 1.24, f = (q) => l && r ? [q[0], q[1] + 0.14] : [q[0] * (join(q[0] > 0 ? 1 : -1) ? 1 : k), 1.575 + (q[1] - 1.575) * k]; p.piece(), p.quad([A[0], A[1], 0.03], [B[0], B[1], 0.03], [...f(B), 0.03], [...f(A), 0.03]), p.state.tone = 1; }
      p.box((w1 - w0) / 2, D - 0.42, 0.03, w0 + w1, 0.08, 0.1, "lrftu");
      if (!(L & (s > 0 ? 4 : 8))) { if (!p.far) p.at((w1 - w0) / 2, D - 0.04, 0, () => p.corbels(w0 + w1 - 0.3, 0.12, 0.28, { gap: 0.26, arches: false })); p.at((w1 - w0) / 2, D, 0.10, () => { p.use(...st), p.crenels(w0 + w1 - 0.1, { n: 3, t: 0.15, low: 0.2, high: 0.24, gap: 0.2 }); }); !l && !r && p.at(0, D - 0.12, 0.13, () => p.shield(0.46)); }
    });
    p.at((X(1) - X(-1)) / 2, D, mid, () => p.keep(() => { p.use("cobble", 0x9b917e, { wear: 0.2 }), p.box(0, -0.05, 0, X(1) + X(-1), 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.74, D, mid, s * Mt, () => { p.use(...st), p.crenels(deep - 0.4, { n: 2, t: 0.15, low: 0.2, high: 0.24 }), p.at(0, -0.22, 0.02, () => p.banner(0.5, 1.2, { tail: "swallow" })); });
    // leaves folded back against the walls of the passage
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.6, 0.012], [-0.3, 1.6, 0.012], [0, 0, 1.6, 0.6]), p.use("iron", twIron); for (const y of [0.3, 1.2]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); }));
    // arms to a wall or a tower
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...st), p.box(0, 0, 0.9, 0.878, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.44, 0, 0.92, s * Mt, () => p.crenels(0.36, { n: 1, t: 0.15, low: 0.2, high: 0.24, loops: false })); }); else p.use(...st), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      q.use("iron", 0x45423e); const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), B = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= B[0]) return Math.min(A[1], B[1]) + 0.05; } return 2.0; };
      for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.15; q.box(x, 0.12, 0, 0.045, y(x) - 0.12, 0.05, "lrfb"), q.box(x, 0.0, 0, 0.004, 0.12, 0.004, "lrfb", 0.045, 0.05); }
      q.use("oak", 0x5b4a38); for (let j = 0; j < 7; j++) q.box(0, 0.24 + j * 0.27, 0, 0.99, 0.055, 0.062, "fbtu");
    });
    p.height = 3.8;
  }
  function tvBartizan(p, a, D, st, trim, s, t, free) {
    p.keep(() => {
      p.use(...st), p.turn([[0.235, 0], [0.2, 0.36], [0.19, 0.42], [0.19, D - 0.24]], 10, { cap: false });
      p.use("plaster", 0x0d0c0a, { ao: 0.6 }), p.at(0, 1.25, 0, t > 0 ? s * 0.35 : Math.PI - s * 0.35, () => p.box(0, 0, 0.18, 0.045, 0.34, 0.03, "f"));
      p.use(...trim), p.at(0, D - 0.26, 0, () => p.turn([[0.19, 0], [0.245, 0.14], [0.245, 0.24]], 10));
      if (!free) return;
      p.use(...st), p.at(0, D - 0.02, 0, () => p.turn([[0.225, 0], [0.225, 0.44]], 10));
      a >= 4 ? (p.use(...tvCovers.dark.cover), p.at(0, D + 0.42, 0, () => { p.cone(0.225, 0.62, { eave: 0.07, tall: 0.12, flare: 0.05 }), p.finial(0.62); })) : p.at(0, D + 0.38, 0, () => p.ringCrenels(0.235, { n: 4, low: 0.05, high: 0.13, t: 0.08 }));
    });
  }
  function tvLookout(p, o) {
    // A watch tower: four legs, a roofed box, a ladder
    const a = o.age, D = 3.3, cover = a < 3 ? ["shingle", 0x83735f] : tvCovers.stone.cover;
    p.use("rubble", tvRubble); for (const s of be) for (const t of be) p.box(s * 0.72, 0, t * 0.72, 0.34, a > 2 ? 0.7 : 0.2, 0.34, "lrfbt", 0.27, 0.27);
    p.use("oak", 0x6a543c); for (const s of be) for (const t of be) p.beam([s * 0.72, 0.12, t * 0.72], [s * 0.56, D + 1.05, t * 0.56], 0.14);
    p.sides(1.36, 1.36, (w) => { p.beam([-w / 2, 0.5, 0.04], [w / 2 - 0.06, 1.6, -0.03], 0.07), p.beam([w / 2, 0.5, 0], [-w / 2 + 0.06, 1.6, -0.07], 0.07), p.beam([-w / 2 + 0.03, 1.68, -0.02], [w / 2 - 0.03, 1.68, -0.02], 0.09), p.beam([-w / 2, 1.78, -0.02], [w / 2 - 0.1, 2.95, -0.09], 0.06), p.beam([w / 2, 1.78, -0.05], [-w / 2 + 0.1, 2.95, -0.12], 0.06); });
    p.at(0, D, 0, () => {
      p.use("oak", twOak); for (const x of [-0.6, 0, 0.6]) p.box(x, -0.2, 0, 0.09, 0.14, 1.76, "lrfb"); tvDeck(p, 1.7, 1.7, true);
      p.sides(1.72, 1.72, (w, k) => { const n = p.far ? 3 : 7; for (let i = 0; i < n; i++) p.use("board", p.pick([0x7b674e, 0x86725a, 0x715d46])), p.box(-w / 2 + (i + 0.5) * w / n, -0.12, -0.04, w / n - 0.012, 0.60, 0.04, "lrfb"); p.use("oak", twOak), p.box(0, 0.46, -0.04, w + 0.04, 0.06, 0.09, "lrfbtu"), k < 2 && p.at(0, 0.42, 0.02, () => p.banner(0.48, 0.86, { tail: "swallow" })); });
      p.at(0, 1.05, 0, () => { p.use("oak", twOak), p.sides(1.1, 1.1, (w) => p.box(0, -0.06, 0, w + 0.06, 0.09, 0.09, "fbtu")), p.at(0, 0.06, 0, () => { p.use(...cover), p.roof(1.18, 1.18, { rise: 0.92, eave: 0.32, verge: 0.32, hip: 1, sag: 0, tall: 0.14, rafters: false, ...(a > 2 ? {} : { ridge: "board" }) }), p.at(0, 0.9, 0, () => p.flag(0.75, 0.7, { kind: "pennon" })); }); });
      p.at(0.4, 0, -0.45, () => p.brazier());
    });
    p.at(0, 0, 0.93, () => p.lean(-0.085, 0, () => p.ladder(3.5, 0.32)));
    p.at(-0.6, 0, 0.2, () => p.barrel());
    p.height = 5.3;
  }
  twBook("vale", { tower: tvTower, keep: tvKeep, wall: tvWall, palisade: tvPalisade, gate: tvGate, lookout: tvLookout });
