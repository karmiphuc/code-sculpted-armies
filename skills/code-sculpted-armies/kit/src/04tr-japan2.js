  // ===== How Japan builds: castle, walls and works of war =====
  // Heights that the rules know: tower deck 3.6, keep deck 4.25, wall 2.5, palisade 1.9, gate 2.85. Men stand where they always stood: see 04tr-vale2.js.
  // A leaning foot of fitted stones before a wall w wide: out at the ground, nothing at h, steeper towards the top. l, r: true when it turns the corner there
  function twCjBatter(p, w, h, out, l, r, stuff = ["drystone", twCj.stone]) {
    p.keep(() => { p.use(...stuff); const n = p.far ? 3 : 5, z = (v) => out * Math.pow(1 - v, 2.1), e = w / 2; p.grid(1, n, (u, v, g) => { const o = z(v), a = l ? -e - o : -0.5, b = r ? e + o : 0.5; g.x = a + (b - a) * u, g.y = h * v, g.z = o, g.u = g.x, g.v = g.y; }); });
  }
  function twCjDeck(p, w, d) { p.keep(() => { const n = p.far ? w > 3 ? 5 : 2 : Math.max(2, Math.round(w / 0.36)); for (let i = 0; i < n; i++) p.use("board", p.far ? [0x8d7c64, 0x867559][i % 2] : p.pick([0x8d7c64, 0x857459, 0x948369, 0x7e6e57]), { wear: 0.12, vary: 0.05 }), p.box(-w / 2 + (i + 0.5) * w / n, -0.05, 0, w / n - (p.far ? 0 : 0.012), 0.05, d, "t"); if (w > 3) { p.use("oak", 0x6f5d48); for (const s of [-1, 0, 1]) p.box(0, 0, s * d * 0.30, w, 0.012, 0.10, "fbt"), p.box(s * w * 0.30, 0, 0, 0.10, 0.014, d, "lrt"); } }); }
  // The breast wall of a castle: lime with loopholes under a cap of tile. Its inner side stands at z 0; h: to the top of the cap
  function twCjBreast(p, len, h, a, o = {}) {
    p.keep(() => {
      const c = 0.10, z = 0.13, H = h - c; p.use(...(o.stuff || (a > 3 ? ["plaster", 0xdad5c8] : twCjLime))); p.box(0, o.drop ? -o.drop : 0, z, len, H + (o.drop || 0), 0.11, "lrfb");
      if (o.holes !== false) { const n = Math.max(1, Math.round(len / 0.5)); p.at(0, 0, z + 0.055, () => p.twCHoles(Array.from({ length: n }, (_, i) => [-len / 2 + (i + 0.5) * len / n, 0.05, (i + (o.start || 0)) % 3]), 0.72)); }
      p.at(0, H - 0.01, z, () => p.twCCap(len + (o.over ?? 0), 0.27, c, { ends: o.ends !== false, cover: a < 3 ? ["shingle", twCj.board, { dye: 0.05 }] : twCjCover(a) }));
    });
  }
  function twCjTower(p, o) {
    const a = o.age, D = 3.6;
    if (a < 3) {
      const W = a === 1 ? 2.2 : 2.3;
      if (a === 1) {
        p.use("rock", 0x8f8b82); for (const s of be) for (const t of be) p.at(s * 1.16, 0, t * 1.16, () => twCLump(p, 0.24, 0.22, 7));
        p.use("oak", 0x6b573f); for (const s of be) for (const t of be) p.beam([s * 1.16, 0.12, t * 1.16], [s * 1.0, D - 0.1, t * 1.0], 0.17); for (const s of be) p.beam([s * 1.08, 0, 1.08], [s * 1.0, D - 0.1, 1.0], 0.001);
        // three rows of rails driven through the posts, and boards to the first of them
        p.sides(2.24, 2.24, (w, k) => { for (const [y, z] of [[0.95, 0], [1.95, -0.05], [2.85, -0.09]]) p.box(0, y, z, w + 0.18, 0.11, 0.08, "lrfbtu"); p.box(0, 0, 0.0, 0.11, D - 0.2, 0.10, "lrfb"); const n = p.far ? 3 : 8; if (k !== 1) for (let i = 0; i < n; i++) p.use("board", p.pick([0x7b674e, 0x86725a, 0x715d46])), p.box(-w / 2 + (i + 0.5) * w / n, 0.12, -0.06, w / n - 0.012, 1.84, 0.04, "lrfbt"); p.use("oak", 0x6b573f); });
        p.at(0.9, 0, 0.50, () => p.at(0, 0, 0, Mt, () => p.lean(-0.08, 0, () => p.ladder(D - 0.2, 0.34))));
      } else {
        p.tkBase(W + 0.12, W + 0.12, 0.8, 0.2, { size: 0.85 });
        p.at(0, 0.8, 0, () => twCjFloor(p, W, W, 1.95, { stuff: ["plaster", 0xb8a27c], rails: [1.0], bays: 4, size: 0.09, hex: 0x5b4a39, open: (k) => k === 0 ? [twCjDoor(0, 0.72, 1.24, { dye: 1, ajar: 0.35 })] : [twCjBars(0, 1.2, 0.5, 0.34, { bar: ["oak", 0x4c4035], thick: 0.045 })], skirt: 0.9, skirtHex: 0x4a3f36 }));
        p.at(0, 0, W / 2 + 0.05, () => p.keep(() => { p.use("ashlar", 0x99938a); for (let i = 0; i < 4; i++) p.box(0, 0, 0.14 + 0.17 * i, 0.86, 0.8 - i * 0.2, 0.18, "lrft"); }));
        p.at(0, 2.75, 0, () => p.sides(W, W, (w) => { p.use("oak", 0x5b4a39); const n = p.far ? 3 : 6; for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * w / n, -0.02, 0.10, 0.09, 0.13, 0.36, "lrfu"); p.box(0, 0.11, 0.26, w + 0.6, 0.1, 0.1, "lrfbtu"); }));
        p.use("board", 0x6a5740, { ao: 0.7 }), p.box(0, 2.86, 0, 2.8, 0.04, 2.8, "u"), p.use("oak", 0x5b4a39);
        p.sides(2.84, 2.84, (w) => { p.use("board", 0x4d4238), p.box(0, 2.88, -0.02, w, 0.70, 0.05, "lrf"), p.use("oak", 0x5b4a39); for (let i = 0; i <= 5; i++) p.box(-w / 2 + w * i / 5, 2.88, 0.01, 0.07, 0.72, 0.05, "lrf"); p.at(0, 3.02, 0.01, () => p.twCHoles([[-0.85, 0, 3], [0, 0, 3], [0.85, 0, 3]], 1.2)); });
      }
      p.at(0, D, 0, () => {
        p.use("oak", 0x6b573f), p.box(0, -0.2, 0, 2.86, 0.15, 2.86, "lrfbu"); twCjDeck(p, 2.86, 2.86);
        // a row of standing shields: thick boards on a rail, some with the arms of the army
        p.sides(2.9, 2.9, (w, k) => { const n = 7; for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, painted = i % 3 === 1; p.use("board", painted ? 0xe2dccb : p.pick([0x7f6b52, 0x8a765c]), { dye: painted ? 0.88 : 0 }), p.box(x, a === 1 ? -0.18 : 0, -0.05, w / n - 0.022, (a === 1 ? 0.62 : 0.44) + (p.far ? 0.03 : 0.05 * p.rnd()), 0.05, "lrfbt"); if (painted && !p.far) p.use("arms", 0xd2ccc0, { vary: 0 }), p.keep(() => { const row = (knArmsRow[o.realm] ?? 0), s = 0.15; p.grid(1, 1, (u, v, g) => { g.x = x + (u - 0.5) * 2 * s, g.y = 0.22 + (0.5 - v) * 2 * s, g.z = -0.018, g.u = (2.03 + 0.94 * u) / 8, g.v = (row + 0.03 + 0.94 * v) / 8; }, { flip: true }); }); } p.use("oak", 0x6b573f), p.box(0, 0.24, -0.10, w, 0.07, 0.06, "fbtu"); });
        // straw over the stair head, in the corner where nobody stands
        p.at(-1.20, 0, -1.20, () => { p.use("oak", 0x6b573f); for (const s of be) for (const t of be) p.box(s * 0.19, 0, t * 0.19, 0.06, 1.42, 0.06, "lrfb"); p.at(0, 1.40, 0, () => { p.use(...(a === 1 ? ["thatch", twCj.straw, { vary: 0 }] : ["shingle", twCj.board, { dye: 0.05 }])), p.tkPointed(4, 0.27, a === 1 ? 0.44 : 0.36, { eave: 0.14, curve: 0.1, thick: 0.11, lift: 0, tall: 0.12, tip: "none" }); }); });
      });
      for (const [x, z] of a === 1 ? [[1.38, 1.38], [-1.38, 1.38]] : [[1.38, 1.38], [-1.38, 1.38]]) p.at(x, D - 0.55, z, () => p.tkStreamer(2.15, 0.36, { turn: 0.45 }));
      p.height = 5.5;
    } else {
      const four = a > 3, bh = four ? 1.72 : 1.45, W = 2.34, up = 3.02;
      const out = four ? 0.36 : 0.34, dh = four ? 1.40 : 1.22;
      p.twCMound(W + 0.10, W + 0.10, bh, out, { size: 0.95, door: { w: 0.76, h: dh } });
      // the way in is a cut through the stones, with a small gate before it
      p.at(0, 0, W / 2 - 0.03, () => p.twCSlide(0.76, dh, { deep: 0.10, leaves: 2, dye: 1, barHex: twIron, ajar: 0.3 }));
      p.at(0, 0, W / 2 + out + 0.05, () => { p.use("oak", 0x4d3f33); for (const s of be) p.box(s * 0.46, 0, 0, 0.14, dh + 0.12, 0.14, "lrfbt"); p.box(0, dh + 0.02, 0, 1.24, 0.13, 0.15, "lrfbtu"); p.at(0, dh + 0.15, -0.12, () => p.twCCap(1.34, 0.60, 0.21, { ends: true, pitch: 0.212, cover: twCjCover(a) })); });
      const C = twCjCastle(a), wins = (k) => [-0.62, 0.62].map((x) => twCjBars(x, up - bh - 0.62, 0.40, 0.32, { bar: C.bar, gap: 0.095, thick: 0.045, prop: !four, sill: false }));
      p.at(0, bh, 0, () => p.block(W, W, [{ h: up - bh, stuff: C.wall, open: (k) => wins(k), more: (k, len) => { p.twCSkirt(len, four ? 0.42 : up - bh - 0.18, wins(k), C.skirtHex, 0.03), p.twCHoles([[0, up - bh - 0.56, 1], [-1.02, up - bh - 0.56, 2], [1.02, up - bh - 0.56, 0]], 0.9); } }], false));
      // beams carry the head out; under it a skirt of tile throws the rain off
      p.at(0, up + 0.30, 0, () => { p.use(...twCjCover(a)), p.tkSkirt(W - 0.1, W - 0.1, { out: 0.52, fall: 0.30, curve: 0.34, lift: 0.10, pitch: 0.27, under: four ? 0xc9c3b4 : 0x6a543f, rafters: false }); });
      p.use("oak", 0x4d3f33), p.box(0, D - 0.25, 0, 2.76, 0.20, 2.76, "lrfbu");
      p.at(0, D, 0, () => { twCjDeck(p, 2.72, 2.72), p.sides(2.52, 2.52, (w, k) => twCjBreast(p, w + 0.26, 0.45, a, { drop: 0.16, start: k })); });
      // corner turrets behind: the head of the stair, and a store
      for (const s of four ? be : [-1]) p.at(s * 1.26, D - 0.12, -1.26, () => {
        const h = 1.34, w = 0.62; p.use(...C.wall), p.box(0, 0, 0, w, h, w, "lrfb"), p.sides(w, w, (l, k) => { p.twCSkirt(l, 0.5, [], C.skirtHex, 0.02); p.twCHoles([[0, 0.72, k % 3]], 0.9); }); p.use("oak", 0x4d3f33), p.box(0, h - 0.07, 0, w + 0.04, 0.07, w + 0.04, "lrfb");
        p.at(0, h, 0, () => { p.use(...twCjCover(a)), p.tkRoof(w, w * 0.98, { skirt: 0.5, rise: 0.46, eave: 0.18, curve: 0.36, lift: 0.08, pitch: 0.245, ridgeHigh: 0.09, ridgeWide: 0.10, gable: twCjLime, rafters: false, under: four ? 0xc9c3b4 : 0x6a543f, ends: p.far ? "none" : four ? "fish" : "oni", endSize: four ? 0.2 : 0.14 }), four && s > 0 && p.at(0, 0.5, 0, () => p.flag(0.8, 0.8, { turn: -0.5 })); });
      });
      if (four) p.at(0, up + 0.06, W / 2 + 0.30, () => p.twCPeak(0.98, 0.44, 0.42, { cover: twCjCover(a) }));
      p.sides(W, W, (w, k) => { if (k === 1) p.at(0, up - 0.30, 0.10, () => p.banner(0.50, 1.15, {})); });
      for (const s of be) p.at(s * 1.42, D - 0.5, 1.42, () => p.tkStreamer(2.0, 0.34, { turn: 0.45 }));
      p.height = four ? 6.1 : 5.7;
    }
    p.at(0, D, 0, () => { p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(1.08, 0, 1.08, () => p.quiver()), p.at(-1.08, 0, 1.08, () => p.stones(6, 0.075)), a < 4 && p.at(1.10, 0, -1.10, () => p.brazier()); });
  }
  function twCjKeep(p, o) {
    const a = Math.max(3, o.age), four = a > 3, D = 4.25, bh = 2.05, W = 4.02, up = 3.62, C = twCjCastle(a), cover = twCjCover(a);
    p.twCMound(W + 0.12, W + 0.12, bh, 0.42, { size: 1.15, door: { w: 1.16, h: 1.66 } });
    // the great gate, let into the stones: iron-bound leaves deep inside, posts and a bow-shaped gable before them
    p.at(0, 0, W / 2 - 0.02, () => p.twCSlide(1.16, 1.66, { deep: 0.10, leaves: 2, dye: 1, barHex: twIron, ajar: 0.32 }));
    p.at(0, 0, W / 2 + 0.44, () => {
      p.use("oak", 0x4d3f33); for (const s of be) p.box(s * 0.68, 0, 0, 0.20, 1.78, 0.18, "lrfbt"), p.box(s * 0.68, 0, 0.005, 0.24, 0.14, 0.21, "lrft"); p.box(0, 1.66, 0, 1.90, 0.17, 0.20, "lrfbtu"); p.use("iron", twIron); if (!p.far) for (const s of be) for (const y of [0.5, 1.1]) p.box(s * 0.68, y, 0.002, 0.215, 0.05, 0.19, "lrf");
      p.at(0, 1.92, 0.04, () => p.twCKara(2.06, 0.55, 0.34, { cover, hex: 0x4a3f35, dye: 0.8 })), p.use("ashlar", 0x99938a, { wear: 0.3 }), p.box(0, 0, -0.10, 1.12, 0.05, 0.5, "lrft");
    });
    const row = (k) => (k === 0 ? [-1.45, 1.45] : [-1.2, 0, 1.2]).map((x) => twCjBars(x, 0.86, 0.46, 0.34, { bar: C.bar, gap: 0.095, thick: 0.045, prop: !four, sill: false }));
    p.at(0, bh, 0, () => p.block(W, W, [{ h: up - bh, stuff: C.wall, open: (k) => row(k), more: (k, len) => { p.twCSkirt(len, four ? 0.56 : up - bh - 0.2, row(k), C.skirtHex, 0.03), p.twCHoles((k === 0 ? [-0.95, 0.95, -0.5, 0.5] : [-0.6, 0.6, -1.68, 1.68]).map((x, i) => [x, 0.9, (i + k) % 3])); } }], false));
    p.at(0, up + 0.34, 0, () => { p.use(...cover), p.tkSkirt(W - 0.1, W - 0.1, { out: 0.60, fall: 0.34, curve: 0.34, lift: 0.12, pitch: 0.275, under: four ? 0xc9c3b4 : 0x6a543f, rafters: !four }); });
    // show gables on the skirt: one to the front in the third age, more in the fourth
    if (four) { for (const s of be) p.at(s * 0.86, up + 0.06, W / 2 + 0.34, () => p.twCPeak(1.18, 0.50, 0.5, { cover })); p.at(W / 2 + 0.34, up + 0.06, 0, Mt, () => p.twCPeak(1.5, 0.54, 0.5, { cover })); p.at(-W / 2 - 0.34, up + 0.06, 0, -Mt, () => p.twCPeak(1.5, 0.54, 0.5, { cover })); }
    else p.at(0, up + 0.06, W / 2 + 0.34, () => p.twCPeak(1.5, 0.52, 0.5, { cover }));
    p.use("oak", 0x4d3f33), p.box(0, D - 0.28, 0, W + 0.62, 0.23, W + 0.62, "lrfbu");
    p.at(0, D, 0, () => { twCjDeck(p, W + 0.6, W + 0.6), p.sides(4.44, 4.44, (w, k) => twCjBreast(p, w - 0.60, 0.46, a, { drop: 0.18, start: k })); });
    for (const s of be) for (const t of be) p.at(s * 2.09, 0, t * 2.09, () => {
      const back = t < 0 && !o.civic, w = 0.80, h = back ? 1.42 : 0.42;
      p.use(...C.wall), p.box(0, D - 0.5, 0, w, h + 0.5, w, "lrfb"); if (back) p.at(0, D, 0, () => p.sides(w, w, (l, k) => { p.twCSkirt(l, 0.5, [], C.skirtHex, 0.02), p.at(0, 0.62, 0.004, () => p.twCBars(0.36, 0.30, { bar: C.bar, gap: 0.095, thick: 0.045, deep: 0.02, sill: false })); }));
      p.at(0, D + h, 0, () => {
        p.use(...cover); if (!back) { p.tkPointed(4, w / 2 / Math.cos(Math.PI / 4) * 0.72, 0.30, { eave: 0.13, curve: 0.3, lift: 0.04, pitch: 0.252, tip: "ball", tipSize: 0.5, rafters: false }); return; }
        if (!four) { p.tkRoof(w, w * 0.98, { skirt: 0.5, rise: 0.56, eave: 0.22, curve: 0.36, lift: 0.10, pitch: 0.262, ridgeHigh: 0.10, ridgeWide: 0.11, gable: twCjLime, rafters: false, ends: p.far ? "none" : "oni", endSize: 0.17 }), p.at(0, 0.6, 0, () => p.flag(1.0, 1.0, { turn: -0.5 + s * 0.12 })); return; }
        p.tkStack([{ w: 0.62, d: 0.62, h: 0.001 }], {}), p.at(0, 0.18, 0, () => p.tkSkirt(w - 0.12, w - 0.12, { out: 0.26, fall: 0.18, curve: 0.34, lift: 0.08, pitch: 0.252, under: 0xc9c3b4, rafters: false })), p.use(...C.wall), p.box(0, 0.1, 0, w - 0.14, 0.72, w - 0.14, "lrfb"), p.sides(w - 0.14, w - 0.14, () => p.at(0, 0.34, 0.004, () => p.twCBars(0.32, 0.26, { bar: C.bar, gap: 0.095, thick: 0.045, deep: 0.02, sill: false })));
        p.at(0, 0.82, 0, () => { p.use(...cover), p.tkRoof(w - 0.14, w - 0.15, { skirt: 0.5, rise: 0.56, eave: 0.22, curve: 0.36, lift: 0.11, pitch: 0.262, ridgeHigh: 0.10, ridgeWide: 0.11, gable: twCjLime, rafters: false, under: 0xc9c3b4, ends: "fish", endSize: 0.26 }); s > 0 && p.at(0, 0.6, 0, () => p.flag(0.9, 1.0, { turn: -0.4 })); });
      });
    });
    p.sides(W, W, (w, k) => { if (k === 1 || k === 3) for (const s of be) p.at(s * 0.60, up - 0.14, 0.12, () => p.banner(0.46, 1.25, {})); });
    if (!o.civic) for (const s of be) p.at(s * 2.44, D - 0.6, 1.55, () => p.tkStreamer(2.2, 0.38, { turn: 0.45 }));
    if (o.civic) {
      p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.80, -0.52], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); });
      p.braziers = true;
    }
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()); });
    p.height = o.civic ? 5.2 : four ? 7.1 : 6.4;
  }
  // Walls, one tile each. links as in the Vale: 1 +x, 2 -x, 4 +z, 8 -z; the same times 16 when the neighbour is a tower or a keep
  function twCjWall(p, o) {
    const a = o.age, D = 2.5, L = o.links, four = a > 3, T = 0.878, H = T / 2, st = ["drystone", twCj.stone, { run: 1 }], lime = [a < 3 ? "plaster" : "plaster", a < 3 ? 0xb8a27c : four ? 0xdad5c8 : twCj.lime, { run: 1 }], foot = a < 3 ? 0.62 : four ? 1.42 : 1.12, cap = a < 3 ? ["shingle", twCj.board, { dye: 0.05 }] : twCjCover(a);
    p.keep(() => { p.use("board", 0x8d7c64, { run: 1, wear: 0.15 }), p.box(0, D - 0.05, 0, 1, 0.05, 1, "t"); });
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4, sideOf = (s) => k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8);
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          const R = far ? 1.1 : 0.5;
          if (far) { for (const s of be) p.at(s * H, 0, (R + 0.5) / 2, s * Mt, () => { const l = R - 0.5; p.use(...st), p.box(0, 0, -0.05, l, foot, 0.1, "f"), p.use(...lime), p.box(0, foot, -0.05, l, D - foot, 0.1, "f"), p.at(0, D, -H + 0.40, () => twCjBreast(p, l, 0.40, a, { drop: 0.10, holes: false, ends: false })); }); p.keep(() => { p.use("board", 0x8d7c64, { run: 1, wear: 0.15 }), p.box(0, D - 0.05, (R + 0.5) / 2, 0.9, 0.05, R - 0.5, "t"); }); }
          for (const s of be) if (L & sideOf(s)) p.use(...st), p.box(s * (H + 0.03), 0, H + 0.03, 0.06, foot, 0.06, "lrf"), p.use(...lime), p.box(s * (H + 0.03), foot, H + 0.03, 0.06, D - foot, 0.06, "lrf");
          return;
        }
        const l = !(L & sideOf(-1)), r = !(L & sideOf(1));
        p.at(0, 0, H, () => {
          twCjBatter(p, T, foot, a < 3 ? 0.10 : 0.26, l, r, st);
          p.use(...lime), p.box(0, foot, -0.05, 1, D - foot, 0.1, "f");
          if (a < 3) { p.use("oak", twCj.wood); for (const x of [-0.5, 0]) p.box(x, foot, 0.01, 0.09, D - foot, 0.05, "lrf"); p.box(0, foot + 0.86, 0.01, 1, 0.08, 0.045, "ftu"), p.box(0, foot, 0.02, 1, 0.08, 0.06, "ftu"); }
          else { four || p.at(0, foot, 0, () => p.twCSkirt(1, 0.52, [], twCj.black, 0.03)), p.at(0, foot + (four ? 0.44 : 0.78), 0, () => p.twCHoles([[-0.25, 0, k % 2 ? 1 : 0], [0.25, 0, 2]], 0.95)); }
          p.use("oak", a < 3 ? twCj.wood : 0x4d3f33), p.box(0, D - 0.13, 0.05, 1, 0.09, 0.14, "ftu"); if (!p.far) for (const x of [-0.375, -0.125, 0.125, 0.375]) p.box(x, D - 0.22, 0.05, 0.07, 0.10, 0.16, "lrfu");
          p.at(0, D, -H + 0.40, () => twCjBreast(p, 1 + (l ? 0.10 : 0) + (r ? 0.10 : 0), 0.40, a, { drop: 0.08, start: k, ends: l || r, holes: !p.far }));
        });
        if (o.v && (k === 0 || k === 1 || !(L & 3))) p.at(0, D - 0.10, H + 0.20, () => p.banner(0.42, 1.05, {}));
      });
    }
    p.keep(() => cap && 0);
  }
  function twCjPalisade(p, o) {
    // Split bamboo and stakes lashed to rails, with a walk of boards behind
    const D = 1.9, L = o.links;
    p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x8d7c64, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); }));
    p.use("oak", twCj.wood); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.09, D - 0.05, 0.09, "lrfb");
    const stake = (x, z, h, r) => { p.piece(), p.at(x, 0, z, p.rnd() * 6, () => { p.use("lacquer", p.pick([0x9d9560, 0xa89f68, 0x8f8a58]), { vary: 0.12 }), p.turn([[r, 0], [r * 0.96, h]], p.far ? 5 : 6, { cap: false }); if (!p.far) { p.use("lacquer", 0x837c4c); for (const y of [0.62, 1.12, 1.66]) y < h - 0.1 && p.at(0, y, 0, () => p.turn([[r * 1.10, 0], [r * 0.99, 0.022]], 6, { cap: false })); } p.use("board", 0xc9b98c), p.at(0, h, 0, () => p.poly(Array.from({ length: 6 }, (_, i) => [Math.sin(i / 6 * di) * r * 0.96, 0.10 * (0.5 + 0.5 * Math.sin(i / 6 * di)), Math.cos(i / 6 * di) * r * 0.96]), [-0.6, 0.8, 0])); }); p.state.tone = 1; };
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k];
      p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x8d7c64), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) for (let i = 0; i < 4; i++) stake(s * 0.43, 0.56 + i * 0.15, D + 0.30, 0.065); }); return; }
        const n = p.far ? 6 : 8; for (let i = 0; i < n; i++) stake(-0.5 + (i + 0.5) / n, 0.45 + 0.015 * p.rnd(), D + 0.24 + 0.17 * p.rnd(), 0.5 / n * 0.96);
        p.use("oak", twCj.wood); for (const y of [0.42, 1.25, 1.98]) p.box(0, y, 0.35, 1, 0.075, 0.06, "fbtu"); p.box(0.5, 0, 0.53, 0.10, D + 0.42, 0.10, "lrfbt");
        p.use("lacquer", 0x7b7347); for (const y of [0.5, 1.33]) p.box(0, y, 0.53, 1, 0.045, 0.035, "ftu"); if (!p.far) { p.use("thatch", twCj.rope); for (const x of [-0.25, 0.0, 0.25]) for (const y of [0.5, 1.33]) p.box(x, y - 0.025, 0.535, 0.03, 0.095, 0.045, "lrftu"); }
        p.use("soil", 0x7c6a50), p.box(0, 0, 0.54, 1, 0.14, 0.16, "ft", 1, 0.0);
        // a standing shield with the arms
        if (o.v && k < 2) p.at(-0.12, 0.55, 0.585, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.box(0, 0, 0, 0.42, 1.0, 0.05, "lrftu"); const row = knArmsRow[o.realm] ?? 0; p.use("arms", 0xd2ccc0, { vary: 0 }), p.grid(1, 1, (u, v, g) => { g.x = (u - 0.5) * 0.38, g.y = 0.62 + (0.5 - v) * 0.38, g.z = 0.032, g.u = (2.03 + 0.94 * u) / 8, g.v = (row + 0.03 + 0.94 * v) / 8; }, { flip: true }); }));
      });
    }
  }
  function twCjGate(p, o) {
    // Two great posts and a beam. The way goes along z, one tile wide and 2.1 high; 256 and 512: another gate stands at +x or -x
    const a = o.age, L = o.links, D = 2.85, four = a > 3, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, st = ["drystone", twCj.stone], C = twCjCastle(Math.max(3, a)), hex = a < 3 ? 0x5f4c3a : 0x463a30, lime = a < 3 ? ["board", 0x7a6750] : C.wall, top = 2.10, cover = a < 3 ? ["shingle", twCj.board, { dye: 0.05 }] : twCjCover(a);
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74, cx = (X(1) - X(-1)) / 2, wide = X(1) + X(-1);
    for (const s of be) if (!join(s)) {
      const foot = a === 1 ? 0.35 : a === 2 ? 0.8 : 1.25; p.use(...st), p.box(s * 0.62, 0, mid, 0.24, foot, deep - 0.04, "lrfb"), p.use(...lime), p.box(s * 0.62, foot, mid, 0.235, D - 0.05 - foot, deep - 0.06, "lrfb");
      // the outer cheeks lean out like the foot of a castle
      if (!(L & (s > 0 ? 1 : 2))) p.at(s * 0.74, 0, mid, s * Mt, () => p.keep(() => { p.use(...st), p.grid(1, p.far ? 2 : 4, (u, v, g) => { const q = 0.16 * Math.pow(1 - v, 2); g.x = (u - 0.5) * (deep + 2 * q), g.y = foot * v, g.z = q, g.u = g.x, g.v = g.y; }); }));
      for (const [t, z, on] of [[1, front, L & 4], [-1, -back, L & 8]]) if (!on) p.at(s * 0.60, 0, z, t > 0 ? 0 : Math.PI, () => {
        p.use(...st), p.keep(() => p.box(0, 0, 0.02, 0.32, 0.2, 0.32, "lrft", 0.28, 0.26)), p.use("oak", hex), p.box(0, 0.18, 0.02, 0.205, top + 0.30, 0.22, "lrft"), p.use("iron", twIron); if (!p.far) for (const y of [0.55, 1.15, 1.75]) p.box(0, y, 0.02, 0.215, 0.05, 0.23, "lrf");
      });
    }
    for (const [t, z, on] of [[1, front, L & 4], [-1, -back, L & 8]]) p.at(cx * (t > 0 ? 1 : 1), 0, z, t > 0 ? 0 : Math.PI, () => {
      p.use("oak", hex), p.box(0, top + 0.01, 0.01, wide, 0.26, 0.24, "lrftbu"); if (on) { p.use(...lime), p.box(0, top + 0.26, -0.03, wide, D - top - 0.3, 0.06, "f"); return; }
      p.box(0, top + 0.03, 0.16, wide + 0.34, 0.19, 0.12, "lrftbu"); p.use(...lime), p.box(0, top + 0.26, -0.03, wide, D - top - 0.30, 0.06, "f");
      // a roof of its own over the beam
      p.at(0, D - 0.12, -0.02, () => { p.use(...cover), p.tkPent(wide + 0.30, { out: 0.46, fall: 0.26, curve: a < 3 ? 0 : 0.3, pitch: 0.212, tall: 0.15, rafters: !p.far, seal: false, woodHex: hex, under: four ? 0xc9c3b4 : 0x6a543f }); }), p.at(0, D, 0.0, () => twCjBreast(p, wide + 0.02, 0.40, a, { drop: 0.02, start: 1, stuff: a < 2 && ["board", 0x8a7357] }));
      if (!join(-1) && !join(1) && a > 1) p.at(0, top + 0.13, 0.235, () => p.keep(() => { const row = knArmsRow[o.realm] ?? 0; p.use("gilt", 0x9a7f45), p.box(0, -0.12, 0, 0.30, 0.24, 0.02, "lrftu"), p.use("arms", 0xd2ccc0, { vary: 0 }), p.grid(1, 1, (u, v, g) => { g.x = (u - 0.5) * 0.26, g.y = (0.5 - v) * 0.22, g.z = 0.016, g.u = (2.03 + 0.94 * u) / 8, g.v = (row + 0.03 + 0.94 * v) / 8; }, { flip: true }); }));
    });
    p.use("board", 0x5a4836, { ao: 0.6 }), p.box(cx, top + 0.02, mid, wide, 0.04, deep, "u");
    p.at(cx, D, mid, () => p.keep(() => { p.use("board", 0x8d7c64, { wear: 0.15 }), p.box(0, -0.05, 0, wide, 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.60, D, mid, s * Mt, () => { twCjBreast(p, deep - 0.02, 0.40, a, { drop: 0.02, start: 2, stuff: a < 2 && ["board", 0x8a7357] }), p.at(0, -0.06, 0.23, () => p.banner(0.46, 1.15, {})); });
    // the leaves, folded back
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.9, 0.012], [-0.3, 1.9, 0.012], [0, 0, 1.9, 0.6]), p.use("iron", twIron); for (const y of [0.3, 0.95, 1.55]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...st), p.box(0, 0, 0.9, 0.878, 1.1, 0.4, "lrt"), p.use(...lime), p.box(0, 1.1, 0.9, 0.876, D - 1.14, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.40, 0, 0.92, s * Mt, () => twCjBreast(p, 0.36, 0.40, a, { drop: 0.06, holes: false, ends: false, stuff: a < 2 && ["board", 0x8a7357] })); }); else p.use(...lime), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      q.use("oak", 0x4f4236); const n = 6; for (let i = 0; i < n; i++) { const x = -0.44 + i * 0.88 / (n - 1); q.box(x, 0.10, 0, 0.065, top - 0.12, 0.06, "lrfb"), q.use("iron", 0x45423e), q.box(x, 0.0, 0, 0.004, 0.11, 0.004, "lrfb", 0.06, 0.055), q.use("oak", 0x4f4236); }
      for (let j = 0; j < 6; j++) q.box(0, 0.24 + j * 0.34, 0, 0.99, 0.07, 0.075, "fbtu"); q.use("iron", 0x45423e); if (!q.far) for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) q.box(-0.44 + i * 0.88 / (n - 1), 0.255 + j * 0.34, 0, 0.035, 0.035, 0.095, "lrfb");
    });
    p.height = 3.6;
  }
  function twCjLookout(p, o) {
    // The fire watch: four leaning posts, a boarded box under a small roof, a bell to beat
    const a = o.age, D = 3.3, hex = a < 3 ? 0x6b573f : 0x54453a;
    if (a > 2) p.tkBase(1.72, 1.72, 0.5, 0.18, { size: 0.7 }); else p.use("rock", 0x8f8b82), be.forEach((s) => be.forEach((t) => p.at(s * 0.74, 0, t * 0.74, () => twCLump(p, 0.19, 0.17, 7))));
    p.use("oak", hex); for (const s of be) for (const t of be) p.beam([s * 0.74, a > 2 ? 0.48 : 0.10, t * 0.74], [s * 0.52, D + 1.12, t * 0.52], 0.13);
    p.sides(1.30, 1.30, (w, k) => { for (const [y, z] of [[1.15, 0.02], [2.15, -0.04]]) p.box(0, y, z, w + 0.1, 0.09, 0.07, "lrfbtu"); if (k !== 0) p.beam([-w / 2, a > 2 ? 0.55 : 0.3, 0.04], [w / 2 - 0.06, 1.15, 0.01], 0.055), p.beam([w / 2, 1.2, 0], [-w / 2 + 0.06, 2.15, -0.05], 0.055), p.beam([-w / 2 + 0.05, 2.2, -0.05], [w / 2 - 0.1, D - 0.1, -0.1], 0.055); });
    if (a > 2) p.at(0, 0.5, 0, () => p.sides(1.36, 1.36, (w, k) => { if (!k) return; p.use("board", twCj.black), p.box(0, 0, -0.02, w + 0.03, 0.72, 0.05, "lrft"); }));
    p.at(0, D, 0, () => {
      p.use("oak", hex); for (const x of [-0.6, 0, 0.6]) p.box(x, -0.19, 0, 0.08, 0.14, 1.74, "lrfb"); twCjDeck(p, 1.68, 1.68);
      p.sides(1.70, 1.70, (w, k) => { if (a < 3) { const n = p.far ? 3 : 7; for (let i = 0; i < n; i++) p.use("board", p.pick([0x7b674e, 0x86725a, 0x715d46])), p.box(-w / 2 + (i + 0.5) * w / n, -0.12, -0.04, w / n - 0.012, 0.58, 0.04, "lrfb"); } else p.use(...(a > 3 ? ["plaster", 0xdad5c8] : ["board", twCj.black])), p.box(0, -0.12, -0.04, w, 0.58, 0.05, "lrfb"), p.at(0, 0.10, 0, () => p.twCHoles([[-0.45, 0, 1], [0.45, 0, 2]], 0.9)); p.use("oak", hex), p.box(0, 0.44, -0.04, w + 0.04, 0.06, 0.09, "lrfbtu"), k < 2 && p.at(k ? 0 : 0.0, 0.40, 0.03, () => p.banner(0.50, 0.90, {})); });
      p.at(0, 1.10, 0, () => { p.use("oak", hex), p.sides(1.04, 1.04, (w) => p.box(0, -0.06, 0, w + 0.06, 0.09, 0.09, "fbtu")); p.at(0, 0.05, 0, () => { if (a === 1) p.use("thatch", twCj.straw, { vary: 0 }), p.tkPointed(4, 0.56, 0.86, { eave: 0.30, curve: 0.1, thick: 0.17, lift: 0, tip: "none" }); else if (a === 2) p.twCBoards(1.06, 1.06, { rise: 0.46, eave: 0.34, verge: 0.30 }); else twCjTile(p, 1.06, 1.05, 0.62, { eave: 0.30, pitch: 0.262, rafters: !p.far && a < 4 }); }); });
      // the bell under the eaves
      p.at(0.42, 0.66, 0.42, () => { p.use("iron", 0x6b6a50), p.turn([[0.10, 0], [0.105, 0.05], [0.085, 0.17], [0.03, 0.22], [0, 0.22]], 9, { cap: false, soft: true }), p.use("oak", hex), p.box(0, 0.21, 0, 0.02, 0.26, 0.02, "lrfb"); });
    });
    p.at(0, 0, a > 2 ? 1.02 : 0.93, () => p.lean(-0.085, 0, () => p.ladder(3.5, 0.32))), p.at(-0.95, 0, 0.55, () => p.twCTub(0.19, 0.28)); p.at(0.95, 0, 0.95, () => p.tkStreamer(2.4, 0.34, { turn: 0.45 }));
    p.height = 5.3;
  }
  twBook("japan", { tower: twCjTower, keep: twCjKeep, wall: twCjWall, palisade: twCjPalisade, gate: twCjGate, lookout: twCjLookout });
