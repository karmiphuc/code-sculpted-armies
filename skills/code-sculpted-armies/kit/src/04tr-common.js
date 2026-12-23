  // ===== What every realm shares =====
  // The three posts on the great road, the merchant's wagon, and the engines that stand on towers and keeps.
  // A realm that wants its own simply names the same kind in its own book.
  // The posts: the deck lies at 2.09 and men stand on it at x +-0.91, z +-0.88; keep those corners clear.
  // The engines turn on a post, so nothing wider than 0.36 may stand lower than 1.2 (the heads of the garrison); they shoot towards +z.

  // A round pavilion of striped cloth, r wide and h high, its wall straight, its roof hollow like a real one
  function twTent(p, r, h, o = {}) {
    p.keep(() => {
      const n = p.far ? 8 : 12, S = p.state, wall = o.wall ?? 0.46, m = p.far ? 3 : 6;
      const R = (v) => v < 0.3 ? r * (0.97 + 0.03 * v / 0.3) : r * 1.06 * Math.pow(1 - (v - 0.3) / 0.7, 1.22), Y = (v) => v < 0.3 ? h * wall * v / 0.3 : h * wall + h * (1 - wall) * Math.pow((v - 0.3) / 0.7, 0.94);
      for (let i = 0; i < n; i++) {
        i % 2 ? p.use("cloth", o.pale || 0xd8cdb2, { vary: 0 }) : p.use("cloth", 0xe2dccd, { dye: o.dye ?? 1, vary: 0 });
        const L = o.door && i === 0 ? 0.3 : 0; // the door flap is tied back
        p.grid(2, m, (u, v, g) => { const V = L + (1 - L) * v, a = (i + u - 0.5) / n * di, k = R(V) * (1 - (V > 0.3 ? 0.05 * Math.sin(u * Math.PI) * (1 - V) : 0)); S.wave = V < 0.3 ? 0.05 * (0.3 - V) / 0.3 : 0; g.x = Math.sin(a) * k, g.y = Y(V), g.z = Math.cos(a) * k, g.u = u * r * 0.8, g.v = V * h; });
      }
      S.wave = 0;
      // the valance that hides the seam
      p.use("cloth", 0xe2dccd, { dye: o.dye ?? 1, vary: 0 });
      const z = p.far ? 8 : 24; p.grid(z, 1, (u, v, g) => { const a = u * di, k = r * (1.075 - 0.01 * v); S.wave = v ? 0.10 : 0; g.x = Math.sin(a) * k, g.y = h * wall + 0.015 - v * 0.10, g.z = Math.cos(a) * k, g.u = u * r * 6, g.v = v * 0.1; }, { flip: true, round: true });
      S.wave = 0;
      if (o.door) p.use("plaster", 0x14100d, { ao: 0.5 }), p.box(0, 0.01, r * 0.80, r * 0.5, h * wall * 0.94, 0.02, "f");
      p.use("gilt", 0xb98f3c), p.at(0, h - 0.01, 0, () => p.turn([[0.03, 0], [0.05, 0.05], [0, 0.12]], 6));
      if (!p.far && o.ropes) { p.use("thatch", 0xb7a57d); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * di; p.beam([Math.sin(a) * r * 1.05, h * wall, Math.cos(a) * r * 1.05], [Math.sin(a) * r * 1.34, 0.02, Math.cos(a) * r * 1.34], 0.012, 0.012, false); } }
    });
  }
  // A deck of planks w by d at height y on joists, with a rail of posts all round; gap: the side left open for the ladder
  function twPlatform(p, w, d, y, o = {}) {
    p.keep(() => {
      const n = p.far ? 5 : Math.round(d / 0.24), hex = [0x8a7355, 0x7f694c, 0x947c5c];
      p.use("oak", twOak); for (const s of [-0.38, 0, 0.38]) p.box(s * w, y - 0.22, 0, 0.11, 0.17, d - 0.06, "lrfb");
      for (let i = 0; i < n; i++) p.use("board", hex[i % 3]), p.box(0, y - 0.05, -d / 2 + (i + 0.5) * d / n, w + (p.far ? 0 : 0.05 * (p.rnd() - 0.5)), 0.05, d / n - 0.008, "lrfbt");
      if (o.rail === false) return;
      p.sides(w - 0.08, d - 0.08, (l, k) => {
        p.use("oak", twOak); const m = Math.max(1, Math.round(l / 0.8));
        for (let i = 0; i < m; i++) p.box(-l / 2 + l * i / m, y - 0.2, 0, 0.09, 0.64, 0.09, "lrfbt");
        p.box(0, y + 0.36, 0, l, 0.07, 0.07, "fbtu"), o.board ? (p.use("board", 0x7a664b), p.box(0, y + 0.02, 0, l, 0.32, 0.035, "fb")) : p.box(0, y + 0.17, 0, l, 0.055, 0.045, "fbtu");
      });
    });
  }
  // The post an engine turns on: sole, knees, iron hoops and the turning ring, its top at height h
  function twPivot(p, h, r) {
    p.keep(() => {
      const n = p.far ? 6 : 8;
      p.use("oak", 0x6b553e), p.box(0, 0, 0, r * 2.05, 0.11, 0.2, "lrfbt"), p.box(0, 0, 0, 0.2, 0.11, r * 2.05, "lrfbt");
      p.use("oak", 0x7a634a), p.turn([[r * 0.62, 0.05], [r * 0.52, 0.3], [r * 0.52, h - 0.22]], n, { cap: false });
      for (let i = 0; i < 4; i++) p.at(0, 0, 0, i * Mt, () => { p.use("oak", 0x6b553e), p.beam([0, 0.1, r * 0.92], [0, 0.48, r * 0.46], 0.075, 0.075, false), p.beam([0, h - 0.44, r * 0.46], [0, h - 0.10, r * 1.0], 0.08, 0.08, false); });
      p.use("iron", twIron); for (const y of [0.52, h - 0.52]) p.at(0, y, 0, () => p.turn([[r * 0.55, 0], [r * 0.60, 0.012], [r * 0.60, 0.05], [r * 0.55, 0.06]], n, { cap: false }));
      p.use("oak", 0x84694c), p.at(0, h - 0.13, 0, () => p.turn([[r * 0.7, 0], [r * 1.12, 0.045], [r * 1.12, 0.12]], n + 2, { cap: true }));
      p.use("iron", twIron), p.at(0, h - 0.055, 0, () => p.turn([[r * 1.13, 0], [r * 1.15, 0.02], [r * 1.13, 0.045]], n + 2, { cap: false }));
    });
  }
  twBook("any", {
    // ----- The road -----
    oreHouse(p, o) {
      const D = 2.09;
      p.at(0, 0, 0.55, () => p.ground(3.0, 2.0, { stuff: "soil", hex: 0x77705f }));
      p.at(-0.55, 0, -0.45, () => p.rock(1.9, 1.7, 1.86, { seed: 3 })), p.at(0.62, 0, -0.5, () => p.rock(1.8, 1.6, 1.80, { seed: 6, hex: 0x7a766d })), p.at(1.22, 0, 0.42, () => p.rock(0.7, 0.8, 0.75, { seed: 9 })), p.at(-1.24, 0, 0.35, () => p.rock(0.66, 0.8, 0.95, { seed: 4 }));
      // the vein that brought the miners here
      p.use("gilt", 0x9a7a3c); for (const [x, y, z, s] of [[1.13, 0.72, 0.30, 0.12], [1.21, 0.95, 0.12, 0.10], [1.16, 1.22, -0.12, 0.09], [-1.22, 0.86, 0.42, 0.10], [-1.24, 1.10, 0.18, 0.08], [1.05, 1.44, -0.3, 0.07]]) p.at(x, y, z, x * 3, () => p.lean(0.4, 0.5, () => p.box(0, -s / 2, 0, s, s, s * 0.8)));
      // the props that carry the deck, and the mouth between them
      p.use("oak", 0x65513b); for (const s of be) for (const t of be) p.box(s * 1.08, 0, t * 1.02, 0.17, D - 0.2, 0.17, "lrfb"); for (const s of be) p.beam([s * 1.08, 1.35, 1.05], [s * 0.62, D - 0.2, 1.05], 0.09), p.beam([s * 1.1, 1.35, 0.98], [s * 1.1, D - 0.2, 0.5], 0.09);
      p.box(0, D - 0.36, 1.02, 2.3, 0.17, 0.17, "lrfbtu"), p.box(0, D - 0.36, -1.02, 2.3, 0.17, 0.17, "lrfbtu");
      p.at(0, 0, 0.72, () => {
        p.use("oak", 0x6d5840); for (const s of be) p.box(s * 0.47, 0, 0, 0.17, 1.36, 0.2, "lrfb"); p.box(0, 1.34, 0, 1.24, 0.19, 0.22, "lrfbtu"); for (const s of be) p.beam([s * 0.42, 1.0, 0.02], [s * 0.14, 1.35, 0.02], 0.085);
        p.use("board", 0x6f5b43); for (const s of be) for (let i = 0; i < (p.far ? 1 : 4); i++) p.box(s * 0.72, 0.02 + i * (p.far ? 1 : 0.37), -0.06, 0.4, p.far ? 1.46 : 0.355, 0.06, "f");
        p.use("plaster", 0x0b0a09, { ao: 0.4 }), p.box(0, 0, -0.30, 0.94, 1.4, 0.05, "f");
        p.at(0, 1.13, 0.13, () => p.shield(0.36));
        if (!p.far) { p.use("oak", 0x66523c); for (let i = 0; i < 6; i++) p.box(0, 0.015, -0.2 + i * 0.22, 0.52, 0.035, 0.08, "lrfbt"); }
        p.use("oak", 0x7d6a55); for (const s of be) p.box(s * 0.16, 0.05, 0.38, 0.045, 0.045, 1.2, "lrfbt");
      });
      p.at(0, 0.09, 1.22, () => p.keep(() => { p.use("board", 0x7a664e), p.box(0, 0.12, 0, 0.4, 0.3, 0.5, "lrfb", 0.5, 0.6), p.use("iron", twIron), p.box(0, 0.40, 0, 0.51, 0.03, 0.61, "lrfb"); for (const s of be) for (const t of be) p.at(s * 0.18, 0.07, t * 0.16, Mt, () => p.lean(Mt, 0, () => p.turn([[0.08, -0.02], [0.08, 0.02], [0, 0.02]], 8))); p.at(0, 0.27, 0, () => { p.scale(0.72, 1, 0.85, () => p.stones(9, 0.10, 0x77716a)), p.at(0.05, 0.13, 0.06, () => p.scale(0.6, 0.8, 0.6, () => p.stones(4, 0.10, 0xa8843a))); }); }));
      twPlatform(p, 2.46, 2.4, D);
      // headframe over the shaft: four legs, the great wheel, a roof of shingles
      p.at(0, D, -0.42, () => {
        p.use("oak", 0x6b553e); for (const s of be) for (const t of be) p.beam([s * 0.52, 0, t * 0.40], [s * 0.34, 1.32, t * 0.10], 0.1); for (const s of be) p.beam([s * 0.47, 0.5, -0.30], [s * 0.47, 0.5, 0.30], 0.06); p.box(0, 1.28, 0, 1.0, 0.11, 0.32, "lrfbtu");
        p.at(0, 0.88, 0, Mt, () => p.wheel(0.40)); p.use("iron", twIron), p.beam([-0.46, 0.88, 0], [0.46, 0.88, 0], 0.04);
        p.use("thatch", 0xa58f66), p.beam([0.0, 1.24, 0.40], [0.0, 0.62, 0.62], 0.02), p.beam([0, 1.27, 0.0], [0, 1.24, 0.40], 0.02);
        p.at(0, 0.30, 0.62, () => { p.basket(0.15, 0x6f6a62), p.at(0, 0.20, 0, () => p.stones(4, 0.05, 0xa8843a)); });
        p.use("oak", 0x6b553e), p.beam([0, 1.28, 0.05], [0, 1.28, 0.52], 0.08);
        p.at(0, 1.39, 0, () => { for (const s of be) p.at(s * 0.48, 0, 0, s * Mt, () => { p.use("board", 0x85725a), p.gable(0.78, 0.36); }); p.use("shingle", 0x7d6d59), p.roof(0.98, 0.8, { rise: 0.38, eave: 0.12, verge: 0.12, tall: 0.15, sag: 0, rafters: false, ridge: "board" }), p.at(-0.36, 0.38, 0, () => p.flag(0.72, 0.85, { turn: -0.5 })); });
        p.use("plaster", 0x0b0a09), p.box(0, 0.002, 0, 0.6, 0.006, 0.55, "t");
      });
      p.at(-1.25, 0, 1.12, () => p.barrel()), p.at(1.32, 0, 1.16, () => p.stones(9, 0.11, 0x7b756c)), p.at(1.24, 0, 0.9, 0.5, () => p.keep(() => { p.use("oak", 0x8d7352), p.beam([0, 0, 0], [0.10, 0.62, -0.25], 0.035), p.use("iron", 0x777b7e), p.beam([-0.12, 0.57, -0.23], [0.30, 0.60, -0.25], 0.04); }));
      p.at(1.0, 0, -1.06, 0, () => p.lean(-0.0, 0, () => p.at(0, 0, -0.16, () => p.ladder(D + 0.3, 0.34))));
      p.height = 4.3;
    },
    freeCompany(p, o) {
      const D = 2.09, W = 2.24;
      p.at(0, 0, 0.75, () => p.ground(3.1, 1.9, { stuff: "soil", hex: 0x7d6a50 }));
      // the blockhouse: whole trunks set side by side, their points above the deck
      p.sides(W, W, (w, k) => {
        const n = p.far ? 7 : 11; for (let i = 0; i <= n - 1; i++) { const x = -w / 2 + (i + 0.5) * w / n; if (k === 0 && Math.abs(x) < 0.44) continue; const h = D + 0.28 + 0.10 * p.rnd(), r = w / n * 0.53; p.at(x, 0, -0.02, () => { p.use("oak", p.pick([0x7b664b, 0x6d5941, 0x86704f])), p.piece(), p.turn([[r * 1.04, 0], [r, h - 0.16], [0, h]], p.far ? 5 : 7, { cap: false }); }); }
        p.use("oak", twOak); for (const y of [0.55, 1.65]) k === 0 ? [-1, 1].forEach((s) => p.box(s * 0.80, y, 0.10, 0.62, 0.10, 0.08, "lrftu")) : p.box(0, y, 0.10, w, 0.10, 0.08, "lrftu");
      });
      p.at(0, 0, W / 2, () => { p.use("oak", 0x65513b); for (const s of be) p.box(s * 0.50, 0, 0.03, 0.17, 1.86, 0.24, "lrfb"); p.box(0, 1.72, 0.03, 1.3, 0.2, 0.26, "lrfbtu"), p.use("board", 0x6f5b43), p.box(0, 1.9, 0, 1.0, 0.44, 0.10, "f"); p.use("plaster", 0x100d0b, { ao: 0.5 }), p.box(0, 0, -0.26, 0.9, 1.74, 0.02, "f"); p.at(-0.42, 0, -0.02, 1.15, () => { p.use("board", 0xe2dccb, { dye: 0.92 }), p.box(0.2, 0.03, 0, 0.42, 1.62, 0.05, "lrfbt"); }); p.at(0, 2.02, 0.09, () => p.shield(0.40)); });
      p.at(0, 0, 0, () => twPlatform(p, W - 0.1, W - 0.1, D, { rail: false }));
      // the captain's tent stands on the deck, clear of the four men at the corners
      p.at(0, D, 0, () => { twTent(p, 0.60, 1.42, { door: true }), p.at(0, 1.42, 0, () => p.flag(0.75, 0.9, { turn: -0.5 })); });
      // two more before the gate, with the trophies of the company
      for (const s of be) p.at(s * 1.08, 0, 1.22, s * 0.25, () => twTent(p, 0.46, 1.38, { door: true, ropes: true, pale: s > 0 ? 0xcfc09c : 0xd8cdb2 }));
      for (const s of be) p.at(s * W / 2, 1.18, -0.1, s * Mt, () => { for (const x of [-0.62, 0, 0.62]) p.at(x, 0, 0.10, () => x ? p.shield(0.34, { round: true }) : p.banner(0.5, 1.05, { tail: "swallow" })); });
      p.at(-1.42, 0, 0.42, Mt, () => p.rack(0.7)), p.at(0.36, 0, 1.55, () => p.brazier()), p.at(1.42, 0, 0.45, () => p.barrel()), p.at(1.36, 0, 0.08, () => p.crate(0.3)), p.at(-0.40, 0, 1.62, 0.3, () => p.bench(0.6));
      p.at(0.6, 0, -1.22, () => p.ladder(D + 0.3, 0.34));
      p.height = 4.3;
    },
    silkHall(p, o) {
      // A counting house of dressed stone: arches below for the bales, a lantern of lead and glass above
      const D = 2.09, W = 2.36, st = ["ashlar", 0xbfb196], trim = ["ashlar", 0xcfc4ab];
      p.at(0, 0, 0.7, () => p.ground(3.1, 1.8, { stuff: "cobble", hex: 0x958b7b }));
      p.at(0, 0, -0.12, () => {
        p.sides(W, W, (w, k) => {
          const open = k === 0 ? [{ x: -0.74, y: 0.62, w: 0.56, h: 0.86, arch: "round", as: "dark", deep: 0.22 }, { x: 0, y: 0, w: 0.72, h: 1.5, arch: "round", as: "door", deep: 0.22, dye: 1, leaves: 2, ajar: 0.6 }, { x: 0.74, y: 0.62, w: 0.56, h: 0.86, arch: "round", as: "dark", deep: 0.22 }] : [-0.74, 0, 0.74].map((x) => ({ x, y: 0.72, w: 0.46, h: 0.8, arch: "round", as: "window", deep: 0.14, stone: true, mullion: 1 }));
          p.use(...st), p.wall(w, D - 0.05, { open }), p.use(...trim);
          for (const x of [-1.1, -0.37, 0.37, 1.1]) p.box(x, 0, 0.03, 0.13, 1.72, 0.08, "lrft");
          p.box(0, 1.72, 0.03, w + 0.06, 0.09, 0.10, "ftu"), p.box(0, D - 0.12, 0.05, w + 0.1, 0.12, 0.16, "ftu");
          // a parapet of small arches with cloth between: low enough to shoot over
          p.at(0, D, 0.06, () => { p.use(...trim), p.box(0, 0.28, -0.07, w + 0.12, 0.07, 0.15, "fbtu"); const n = p.far ? 5 : 9; for (let i = 0; i <= n; i++) p.box(-w / 2 + i * w / n, 0, -0.07, 0.08, 0.28, 0.09, "lrfb"); p.box(0, 0, -0.07, w, 0.05, 0.12, "fbt"); });
        });
        p.at(0, D - 0.0, 0, () => { p.use("cobble", 0xa79b84, { run: 1 }), p.box(0, -0.05, 0, W, 0.05, W, "t"); for (const s of be) for (const t of be) p.use(...trim), p.box(s * W / 2, 0, t * W / 2, 0.2, 0.46, 0.2, "lrfb"), p.box(s * W / 2, 0.46, t * W / 2, 0.24, 0.1, 0.24, "lrfbt", 0.06, 0.06); });
        // the lantern
        p.at(0, D, 0, () => {
          p.use(...st), p.turn([[0.60, 0], [0.60, 0.42]], 8, { cap: false }); p.use(...trim), p.at(0, 0.42, 0, () => p.turn([[0.60, 0], [0.66, 0.03], [0.66, 0.08], [0.58, 0.10]], 8, { cap: false }));
          p.use("glass", 0x3e4a50, { glow: 0.6 }), p.at(0, 0.5, 0, () => p.turn([[0.54, 0], [0.54, 0.42]], 8, { cap: false })); p.use("oak", 0x5c4833); for (let i = 0; i < 8; i++) { const a = i / 8 * di; p.box(Math.sin(a) * 0.56, 0.5, Math.cos(a) * 0.56, 0.08, 0.44, 0.08, "lrfb"); }
          p.use(...trim), p.at(0, 0.93, 0, () => p.turn([[0.56, 0], [0.68, 0.04], [0.68, 0.09]], 8, { cap: true }));
          p.at(0, 1.02, 0, () => { p.use("plaster", 0x7c9c8c, { wear: 0.1 }), p.turn(p.far ? [[0.64, 0], [0.58, 0.28], [0.34, 0.54], [0.08, 0.66]] : [[0.64, 0], [0.64, 0.10], [0.59, 0.26], [0.48, 0.42], [0.32, 0.55], [0.15, 0.63], [0.07, 0.70]], p.far ? 8 : 16, { soft: true }), p.use("plaster", 0x5f7f70); if (!p.far) for (let i = 0; i < 8; i++) p.at(0, 0, 0, i / 8 * di, () => { p.beam([0, 0, 0.645], [0, 0.27, 0.59], 0.03, 0.02, false), p.beam([0, 0.27, 0.59], [0, 0.55, 0.325], 0.03, 0.02, false), p.beam([0, 0.55, 0.325], [0, 0.70, 0.08], 0.025, 0.02, false); }); p.at(0, 0.68, 0, () => p.finial(0)), p.at(0, 0.72, 0, () => p.flag(0.72, 0.85, { turn: -0.5 })); });
        });
        // the silk itself, in the shade of its awnings
        for (const s of be) p.at(s * 0.80, 1.60, W / 2 + 0.05, () => p.awning(0.92, 0.72, 0.26, { poles: -1.6, dye: s < 0 ? 1 : 0, hex: s < 0 ? 0xe2dccd : 0x2f7a72 }));
        for (const s of be) p.at(s * 0.80, 0, W / 2 + 0.52, () => { p.table(0.84, 0.4, 0.5), p.at(0, 0.5, 0, () => p.rolls(0.74, 0.34, s < 0 ? [0x9c2f35, 0xc79a3e, 0x2f6f6a, 0x7a3f6a, 0xd8cdb2] : [0x3a5a8c, 0xb5562e, 0xd8cdb2, 0x2f7a5a, 0x9c2f35])); });
      });
      for (const s of be) p.at(s * W / 2, 1.98, -0.12, s * Mt, () => p.at(0, 0, 0.12, () => p.banner(0.5, 1.2, { tail: "swallow" })));
      p.at(-1.42, 0, 0.32, () => p.crate(0.36)), p.at(-1.42, 0.29, 0.32, 0.4, () => p.crate(0.24)), p.at(1.44, 0, 0.3, () => p.barrel()), p.at(1.42, 0, -0.1, 0.5, () => p.sack());
      p.at(0.7, 0, -1.40, () => p.ladder(D + 0.3, 0.34));
      p.height = 4.3;
    },
    merchantWagon(p) {
      // Four wheels, a boarded body, a tilt of waxed linen over ash hoops, bales within
      p.use("oak", twOak); for (const z of [-0.42, 0.38]) p.beam([-0.42, 0.30, z], [0.42, 0.30, z], 0.07); p.box(0, 0.32, 0, 0.12, 0.09, 1.3, "lrfbu");
      p.use("board", 0x80684a), p.box(0, 0.42, -0.02, 0.66, 0.05, 1.34, "lrfbtu"); for (const s of be) p.box(s * 0.35, 0.44, -0.02, 0.04, 0.26, 1.34, "lrfbt", 0.04); p.box(0, 0.44, -0.68, 0.68, 0.26, 0.04, "fbt"), p.box(0, 0.44, 0.64, 0.68, 0.18, 0.04, "fbt");
      p.use("oak", 0x6b553e); for (const s of be) for (const z of [-0.6, -0.02, 0.56]) p.box(s * 0.375, 0.42, z, 0.035, 0.31, 0.06, "lrfbt");
      for (const s of be) p.at(s * 0.46, 0.30, -0.42, () => p.wheel(0.30)), p.at(s * 0.46, 0.25, 0.38, () => p.wheel(0.25));
      // the tilt: every third width is dyed
      const n = p.far ? 5 : 9, m = p.far ? 5 : 10, S = p.state;
      for (let i = 0; i < n; i++) {
        i % 3 === 1 ? p.use("cloth", 0x3f7f78, { vary: 0 }) : p.use("cloth", 0xd6caac, { vary: 0 });
        p.grid(m, p.far ? 1 : 2, (u, v, g) => { const a = (u - 0.5) * Math.PI * 1.06, f = (i + v) / n, sag = 0.02 * Math.sin(f * n * Math.PI) ** 2; S.wave = 0.03; g.x = Math.sin(a) * (0.385 - sag * 0.6), g.y = 0.66 + Math.cos(a) * (0.53 - sag) + 0.03 * Math.abs(f - 0.5), g.z = -0.72 + f * 1.4, g.u = u, g.v = f * 1.4; });
      }
      S.wave = 0, p.use("plaster", 0x1a1511, { ao: 0.5 }), p.box(0, 0.62, -0.60, 0.62, 0.42, 0.02, "b"), p.box(0, 0.62, 0.54, 0.62, 0.42, 0.02, "f");
      p.at(-0.12, 0.46, 0.60, () => p.sack({ s: 0.13 })), p.at(0.16, 0.46, 0.56, () => p.crate(0.24)), p.at(0, 0.62, -0.70, () => p.rolls(0.5, 0.16, [0x9c2f35, 0x2f6f6a, 0xc79a3e]));
      p.use("oak", twOak); for (const s of be) p.beam([s * 0.18, 0.34, 0.62], [s * 0.22, 0.42, 1.16], 0.045, 0.05); p.beam([-0.24, 0.42, 1.12], [0.24, 0.42, 1.12], 0.04);
      p.at(0.40, 0.46, -0.3, () => p.scale(0.7, 0.7, 0.7, () => p.at(0, -0.06, 0, () => p.basket(0.13)))), p.at(-0.42, 0.40, 0.0, () => p.scale(0.5, 0.5, 0.5, () => p.barrel()));
      p.height = 1.24;
    },
    // ----- Engines on towers (post 1.06) and keeps (post 1.36) -----
    bombard(p) {
      const E = 1.064, r = 0.33; twPivot(p, E, r);
      p.at(0, E, 0, () => {
        p.use("oak", 0x6b553e), p.box(0, 0, -0.05, 0.40, 0.13, 0.98, "lrfbtu"), p.use("board", 0xe2dccb, { dye: 0.92 }); for (const s of be) p.box(s * 0.20, 0.06, -0.08, 0.06, 0.34, 0.74, "lrfbt", 0.06, 0.52);
        p.use("iron", twIron); for (const s of be) for (const z of [-0.26, 0.10]) p.box(s * 0.236, 0.05, z, 0.012, 0.32, 0.05, "lrf");
        p.use("oak", 0x7a634a), p.box(0, 0.13, -0.36, 0.24, 0.12, 0.2, "lrfbt");
        // hooped wrought iron, breech and barrel
        p.at(0, 0.33, -0.55, () => p.lean(Mt - 0.10, 0, () => {
          p.use("iron", 0x4d4d4c), p.turn([[0, 0], [0.09, 0.01], [0.105, 0.05], [0.105, 0.30], [0.135, 0.34], [0.135, 0.98], [0.168, 1.0], [0.172, 1.12], [0.115, 1.12], [0.10, 1.02]], p.far ? 8 : 12, { cap: false });
          p.use("iron", 0x5b5957); for (const y of p.far ? [0.34, 0.66] : [0.02, 0.16, 0.34, 0.5, 0.66, 0.82]) p.at(0, y, 0, () => p.turn([[0.10, 0], [y < 0.3 ? 0.125 : 0.156, 0.012], [y < 0.3 ? 0.125 : 0.156, 0.06], [0.10, 0.072]], p.far ? 8 : 12, { cap: false }));
          p.use("plaster", 0x080706, { ao: 0.3 }), p.at(0, 1.03, 0, () => p.turn([[0.112, 0], [0, 0.001]], 8));
        }));
        p.at(0, 0.27, -0.63, () => p.lean(0.2, 0, () => { p.use("iron", twIron), p.beam([-0.12, 0.05, 0], [0.12, 0.05, 0], 0.03); }));
      });
      p.height = 2.0;
    },
    arrows(p) {
      // A chest of heavy darts under one great bow: one pull, a whole flight
      const E = 1.064, r = 0.33; twPivot(p, E, r);
      p.at(0, E, 0, () => {
        p.use("oak", 0x6b553e), p.box(0, 0, 0, 0.30, 0.12, 0.92, "lrfbtu"); for (const s of be) p.box(s * 0.13, 0.12, 0.1, 0.06, 0.16, 0.09, "lrfb"), p.box(s * 0.13, 0.10, -0.32, 0.06, 0.08, 0.09, "lrfb");
        p.at(0, 0.19, -0.05, () => p.lean(-0.09, 0, () => {
          p.use("board", 0xe2dccb, { dye: 0.92 }); for (const s of be) p.box(s * 0.25, 0, 0, 0.045, 0.34, 0.92, "lrfbt"); p.use("board", 0x7a664b), p.box(0, 0, 0, 0.46, 0.04, 0.92, "fbtu"), p.box(0, 0.33, -0.08, 0.54, 0.035, 0.7, "lrfbtu"), p.box(0, 0.0, -0.45, 0.5, 0.34, 0.03, "fb");
          p.use("iron", twIron); for (const z of [-0.30, 0.14]) p.box(0, 0.0, z, 0.56, 0.375, 0.035, "lrt");
          for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const x = -0.165 + i * 0.11, y = 0.09 + j * 0.09; p.use("oak", 0xb79a68, { vary: 0 }), p.beam([x, y, -0.2], [x, y, 0.62], 0.026, 0.026, false), p.use("iron", 0x8d9296), p.at(x, y, 0.62, () => p.lean(Mt, 0, () => p.turn([[0.032, 0], [0, 0.13]], p.far ? 3 : 4, { cap: false }))); }
          // the bow
          p.use("oak", 0x7d5f3e); const B = [[0, 0.62], [0.24, 0.60], [0.46, 0.50], [0.66, 0.30]]; for (const s of be) for (let i = 0; i < 3; i++) p.beam([s * B[i][0], -0.035, B[i][1]], [s * B[i + 1][0], -0.035, B[i + 1][1]], 0.075 - i * 0.014, 0.085 - i * 0.012, i === 2);
          p.use("thatch", 0xc9ba92); for (const s of be) p.beam([s * 0.65, -0.03, 0.30], [0, -0.03, -0.30], 0.02, 0.02, false);
        }));
        for (const s of be) p.at(s * 0.30, 0.38, -0.02, s * Mt, () => p.shield(0.24));
      });
      p.height = 1.8;
    },
    ballista(p) {
      const E = 1.361, r = 0.30; twPivot(p, E, r);
      p.at(0, E, 0, () => {
        p.use("oak", 0x6b553e); for (const s of be) p.beam([s * 0.14, 0, 0.16], [s * 0.05, 0.27, 0.10], 0.08), p.beam([s * 0.14, 0, -0.2], [s * 0.05, 0.22, -0.12], 0.08);
        p.at(0, 0.29, 0, () => p.lean(-0.07, 0, () => {
          // stock and slider
          p.use("oak", 0x7a634a), p.box(0, -0.07, 0.04, 0.15, 0.13, 1.86, "lrfbtu"), p.use("board", 0xe2dccb, { dye: 0.92 }); for (const s of be) p.box(s * 0.082, -0.05, -0.1, 0.012, 0.09, 1.2, "lr"); p.use("oak", 0x8d7352), p.box(0, 0.06, 0.02, 0.09, 0.045, 1.7, "lrfbt");
          // the frame with its two twisted skeins
          p.at(0, 0, 0.42, () => {
            p.use("oak", 0x65513b), p.box(0, -0.17, 0, 0.78, 0.075, 0.2, "lrfbtu"), p.box(0, 0.33, 0, 0.78, 0.075, 0.2, "lrfbtu"); for (const s of be) p.box(s * 0.36, -0.1, 0, 0.055, 0.44, 0.17, "lrfb"), p.box(s * 0.115, -0.1, 0, 0.05, 0.44, 0.15, "lrfb");
            for (const s of be) p.at(s * 0.235, -0.1, 0, () => { p.use("thatch", 0xb9a87f), p.turn([[0.075, 0], [0.055, 0.2], [0.075, 0.43]], p.far ? 5 : 8, { cap: false }), p.use("iron", twIron), p.at(0, 0.50, 0, () => p.turn([[0.085, 0], [0.085, 0.05]], p.far ? 5 : 8)); });
            p.use("iron", twIron); for (const s of be) p.box(s * 0.36, 0.05, 0, 0.065, 0.05, 0.19, "lrfbtu"); p.at(0, 0.44, 0.02, () => p.shield(0.26));
          });
          // arms drawn back, the string, the bolt
          p.use("oak", 0x8a6a44); for (const s of be) p.beam([s * 0.21, 0.12, 0.44], [s * 0.62, 0.12, 0.26], 0.085, 0.095, false), p.beam([s * 0.62, 0.12, 0.26], [s * 0.98, 0.12, 0.02], 0.062, 0.07);
          p.use("thatch", 0xcabb93); for (const s of be) p.beam([s * 0.97, 0.125, 0.03], [0, 0.125, -0.52], 0.022, 0.022, false);
          p.use("oak", 0xb79a68, { vary: 0 }), p.beam([0, 0.135, -0.52], [0, 0.135, 1.02], 0.04, 0.04), p.use("iron", 0x9a9fa3), p.at(0, 0.135, 1.0, () => p.lean(Mt, 0, () => p.turn([[0.052, 0], [0.03, 0.09], [0, 0.24]], p.far ? 4 : 6)));
          p.use("cloth", 0xe2dccd, { dye: 1 }); for (const a of [0.8, 2.35, 3.95, 5.5]) p.at(0, 0.135, -0.36, () => p.quad([0, 0, -0.12], [0, 0, 0.12], [Math.sin(a) * 0.09, Math.cos(a) * 0.09, 0.06], [Math.sin(a) * 0.09, Math.cos(a) * 0.09, -0.12]));
          // the windlass
          p.at(0, 0.02, -0.82, () => { p.use("oak", 0x6b553e), p.lean(0, Mt, () => p.turn([[0, -0.2], [0.05, -0.2], [0.05, 0.2], [0, 0.2]], 7)), p.use("iron", twIron); for (const s of be) for (const k of [0.4, 0.4 + Mt]) p.beam([s * 0.22, -Math.sin(k) * 0.19, -Math.cos(k) * 0.19], [s * 0.22, Math.sin(k) * 0.19, Math.cos(k) * 0.19], 0.025, 0.025); });
        }));
      });
      p.height = 2.1;
    },
    catapult(p) {
      const E = 1.361, r = 0.30; twPivot(p, E, r);
      p.at(0, E, 0, () => {
        p.use("oak", 0x6b553e); for (const s of be) p.box(s * 0.30, 0, -0.03, 0.11, 0.14, 1.56, "lrfbtu"); for (const z of [-0.74, -0.2, 0.68]) p.box(0, 0.01, z, 0.52, 0.12, 0.12, "fbtu");
        // cheeks and the padded beam the arm strikes
        for (const s of be) p.beam([s * 0.30, 0.10, 0.62], [s * 0.28, 0.86, 0.22], 0.09), p.beam([s * 0.30, 0.10, -0.24], [s * 0.28, 0.86, 0.16], 0.10); p.box(0, 0.78, 0.19, 0.74, 0.12, 0.13, "lrfbtu");
        p.use("cloth", 0xe2dccd, { dye: 1 }), p.at(0, 0.84, 0.10, () => p.lean(0, Mt, () => p.turn([[0, -0.2], [0.085, -0.19], [0.095, 0], [0.085, 0.19], [0, 0.2]], p.far ? 6 : 9)));
        p.use("board", 0xe2dccb, { dye: 0.92 }); for (const s of be) p.box(s * 0.362, 0.01, -0.05, 0.012, 0.12, 1.3, "lr");
        // the skein lies across, its washers outside
        p.use("thatch", 0xb9a87f), p.at(0, 0.13, 0.12, () => p.lean(0, Mt, () => p.turn([[0.10, -0.25], [0.075, 0], [0.10, 0.25]], p.far ? 6 : 10, { cap: false }))); p.use("iron", twIron); for (const s of be) p.at(s * 0.37, 0.13, 0.12, () => p.lean(0, Mt, () => p.turn([[0, -0.03], [0.12, -0.03], [0.12, 0.03], [0, 0.03]], p.far ? 6 : 10)));
        // the arm, wound half back, with its spoon and stone
        p.use("oak", 0x8a6a44), p.beam([0, 0.10, 0.14], [0, 0.88, -0.58], 0.11, 0.12); p.use("iron", twIron); for (const f of [0.3, 0.6]) p.box(0, 0.10 + 0.78 * f - 0.06, 0.14 - 0.72 * f, 0.125, 0.12, 0.05);
        p.at(0, 0.88, -0.62, () => p.lean(-0.75, 0, () => { p.use("oak", 0x7a5f40), p.turn([[0.05, -0.03], [0.17, 0.03], [0.21, 0.12], [0.18, 0.12], [0.13, 0.05]], p.far ? 7 : 10, { cap: false }), p.use("rubble", 0x9b9383), p.at(0, 0.03, 0, () => p.turn([[0, 0], [0.10, 0.03], [0.145, 0.12], [0.10, 0.22], [0, 0.26]], p.far ? 6 : 8, { soft: true })); }));
        p.use("thatch", 0xc9ba92), p.beam([0, 0.74, -0.46], [0, 0.10, -0.74], 0.025, 0.025, false);
        p.at(0, 0.05, -0.76, () => { p.use("iron", twIron); for (const s of be) for (const k of [0.4, 0.4 + Mt]) p.beam([s * 0.40, -Math.sin(k) * 0.17, -Math.cos(k) * 0.17], [s * 0.40, Math.sin(k) * 0.17, Math.cos(k) * 0.17], 0.025, 0.025); });
      });
      p.height = 2.6;
    },
  });
