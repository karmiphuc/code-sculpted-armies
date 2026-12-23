  // ===== Parts of Japan and France =====
  // Every name begins with twC. Words of the pen: p.twCBars(...) and so on; as fillings of an opening: as: "twCShoji", "twCSlide", "twCBars", "twCTracery".
  // Japan first: paper doors, barred windows, board skirts, board roofs held by stones, show gables, walls with a cap of tile, yard goods.
  var twCj = { wood: 0x66523f, old: 0x82745f, black: 0x3d3731, lime: 0xd6d0c1, earth: 0xb39c76, straw: 0x9c8860, bark: 0x7b6651, board: 0x8d7d69, tile: 0x6c665a, dark: 0x5e594f, stone: 0x98938a, red: 0x7f4433, rope: 0xb5a06e };
  // A soft lump: a river stone, a rice cake, a tea bowl. r wide, h high
  function twCLump(p, r, h, n = 7) { p.turn(p.far ? [[r * 0.8, 0], [r, h * 0.45], [0, h]] : [[r * 0.72, 0], [r, h * 0.35], [r * 0.82, h * 0.78], [0, h]], n, { cap: false, soft: true }); }
  // Runs of a wall w long that are free of openings between the heights y0 and y1
  function twCRuns(w, open, y0, y1, pad = 0.05) {
    const cut = open.filter((q) => q.y < y1 - 0.02 && q.y + q.h > y0 + 0.02).map((q) => [q.x - q.w / 2 - pad, q.x + q.w / 2 + pad]).sort((a, b) => a[0] - b[0]), out = []; let x = -w / 2;
    for (const [a, b] of [...cut, [w / 2, w / 2]]) { a - x > 0.03 && out.push([x, a]); x = Math.max(x, b); }
    return out;
  }
  // A smooth ribbon of stone along a line of points in the plane of the wall: t wide, out how far it stands out. closed: the line ends where it begins
  function twCRibbon(p, P, t, out, o = {}) {
    const n = P.length - 1, z = o.z || 0, L = [], R = [], dir = (i, j) => { const x = P[j][0] - P[i][0], y = P[j][1] - P[i][1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    for (let i = 0; i <= n; i++) { const a = i ? dir(i - 1, i) : o.closed ? dir(n - 1, n) : dir(0, 1), b = i < n ? dir(i, i + 1) : o.closed ? dir(0, 1) : dir(n - 1, n), x = -(a[1] + b[1]), y = a[0] + b[0], l = Math.hypot(x, y) || 1, k = t / 2 / Math.max(0.45, l / 2); L.push([P[i][0] + x / l * k, P[i][1] + y / l * k]), R.push([P[i][0] - x / l * k, P[i][1] - y / l * k]); }
    let run = 0;
    for (let i = 0; i < n; i++) {
      const l = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), a = L[i], b = L[i + 1], c = R[i + 1], d = R[i], u = [run, 0, run + l, t];
      p.quad([d[0], d[1], z + out], [c[0], c[1], z + out], [b[0], b[1], z + out], [a[0], a[1], z + out], u);
      if (!p.far) p.quad([a[0], a[1], z + out], [b[0], b[1], z + out], [b[0], b[1], z], [a[0], a[1], z], u), p.quad([c[0], c[1], z + out], [d[0], d[1], z + out], [d[0], d[1], z], [c[0], c[1], z], u);
      run += l;
    }
    if (o.ends) for (const [i, s] of [[0, -1], [n, 1]]) { const a = L[i], b = R[i]; s < 0 ? p.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + out], [a[0], a[1], z + out]) : p.quad([b[0], b[1], z], [a[0], a[1], z], [a[0], a[1], z + out], [b[0], b[1], z + out]); }
  }
  Object.assign(twKit, {
    // ----- Japan: fillings of openings -----
    // Sliding screens of paper in a thin lattice, two or more side by side, each on its own groove. o.n: how many, o.open: which one is pushed aside (then one looks into the room), o.low: share of the height that is of board
    twCShoji(p, w, h, o = {}) {
      const deep = o.deep ?? 0.1, n = o.n || Math.max(2, Math.round(w / 0.42)), k = w / n, id = 0.05 + 0.42 * p.rnd(), hex = o.hex || twCj.wood, low = h * (o.low ?? 0.26), gone = o.open ?? -1;
      if (gone >= 0) p.use("plaster", 0x2c241c, { ao: 0.6 }), p.quad([-w / 2, 0, 0.002], [w / 2, 0, 0.002], [w / 2, h, 0.002], [-w / 2, h, 0.002]);
      for (let i = 0; i < n; i++) {
        if (i === gone) continue;
        const x = -w / 2 + k * (i + 0.5), z = deep * (i % 2 ? 0.28 : 0.55), t = 0.022, W = k + (p.far ? 0 : 0.02), S = "f";
        p.use("paper", o.paper || 0xcfc6ae, { glow: id }), p.quad([x - W / 2, low, z], [x + W / 2, low, z], [x + W / 2, h, z], [x - W / 2, h, z]);
        p.use("board", hex), p.quad([x - W / 2, 0, z], [x + W / 2, 0, z], [x + W / 2, low, z], [x - W / 2, low, z]);
        p.use("oak", hex); for (const s of be) p.box(x + s * (W / 2 - t / 2), 0, z, t, h, t, p.far ? S : "lrf"); p.box(x, low - t / 2, z, W, t * 1.3, t, S), p.box(x, h - t, z, W, t, t, S);
        if (p.far) p.box(x, (h + low) / 2, z + 0.004, W, 0.016, 0.004, "f"); else { p.box(x, 0, z, W, t, t, "ft"); const a = Math.max(2, Math.round(W / 0.15)), b = Math.max(2, Math.round((h - low) / 0.15)); for (let j = 1; j < a; j++) p.box(x - W / 2 + W * j / a, low, z + 0.004, 0.009, h - low, 0.006, "f"); for (let j = 1; j < b; j++) p.box(x, low + (h - low) * j / b, z + 0.006, W, 0.009, 0.004, "f"); }
      }
      p.use("oak", hex), p.box(0, -0.02, deep * 0.5, w, 0.03, deep + 0.05, "ft");
    },
    // A sliding door of boards with battens across. o.ajar 0..1: how far it is pushed aside, o.leaves, o.dye: painted for the army
    twCSlide(p, w, h, o = {}) {
      const deep = o.deep ?? 0.1, two = o.leaves === 2, W = two ? w / 2 + 0.02 : w, aj = o.ajar || 0, m = p.far ? 0 : 5;
      p.use("plaster", 0x241d17, { ao: 0.6 }), p.quad([-w / 2, 0, 0.002], [w / 2, 0, 0.002], [w / 2, h, 0.002], [-w / 2, h, 0.002]);
      for (const s of two ? be : [-1]) {
        const cut = W * (1 - aj), x = s * (w / 2 - cut / 2), z = deep * (s > 0 ? 0.6 : 0.35);
        p.use("board", o.dye ? 0xe2dccb : o.hex || 0x74604a, { dye: o.dye ? 0.9 : 0, wear: 0.1 }), p.quad([x - cut / 2, 0.01, z], [x + cut / 2, 0.01, z], [x + cut / 2, h, z], [x - cut / 2, h, z], [0, 0, h, cut]);
        p.use("oak", o.barHex || twCj.wood, { dye: o.dye ? 0.5 : 0 }); for (let i = 0; i < m; i++) p.box(x, h * (i + 0.12) / m, z + 0.008, cut, 0.03, 0.016, "ftu"); if (!p.far) p.box(x - s * cut * 0.38, h * 0.42, z + 0.02, 0.035, 0.14, 0.012, "lrf");
      }
      if (o.step !== false) p.use("ashlar", 0x9a9486, { wear: 0.3 }), p.box(0, -0.02, deep + 0.12, w + 0.1, 0.075, 0.26, "lrft");
    },
    // Upright bars before a paper window: of wood on a house, thick and plastered on a store or a castle. o.bar: [stuff, hex], o.gap, o.thick, o.rail: a bar across, o.back: colour behind
    twCBars(p, w, h, o = {}) {
      const deep = o.deep ?? 0.08, n = Math.max(2, Math.round(w / ((o.gap || 0.085) * (p.far ? 1.9 : 1)))), t = (o.thick || 0.034) * (p.far ? 1.6 : 1);
      p.use("paper", o.back || 0x8d836d, { glow: 0.05 + 0.42 * p.rnd() }), p.quad([-w / 2, 0, 0.004], [w / 2, 0, 0.004], [w / 2, h, 0.004], [-w / 2, h, 0.004]);
      p.use(...(o.bar || ["oak", twCj.wood])); for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * w / n, 0, deep * 0.62, t, h, t, p.far ? "f" : "lrf");
      o.rail && p.box(0, h * o.rail, deep * 0.62 + t * 0.4, w, 0.03, 0.02, "ftu");
      if (o.prop) { p.use("board", o.propHex || twCj.black); const y = h + 0.02, z = deep + 0.02, W = w / 2 + 0.03, a = [[-W, y, z], [W, y, z], [W, y - h * 0.42, z + h * 0.86], [-W, y - h * 0.42, z + h * 0.86]]; p.quad(a[3], a[2], a[1], a[0]), p.quad(a[0], a[1], a[2], a[3]); if (!p.far) p.use("oak", twCj.old), p.beam([w * 0.3, 0, deep], [w * 0.3, y - h * 0.40, z + h * 0.80], 0.02, 0.02, false); } o.sill !== false && p.box(0, -0.045, deep * 0.5 + 0.015, w + 0.09, 0.045, deep + 0.05, "lrftu");
    },
    // ----- Japan: walls and roofs -----
    // Weather boards along the foot of a wall w long, up to h, clear of the openings
    twCSkirt(p, w, h, open = [], hex = twCj.black, out = 0.035) {
      p.keep(() => {
        const n = p.far ? 1 : Math.max(2, Math.round(h / 0.15)), full = open.every((q) => q.y >= h - 0.02 || q.y < 0.05), rows = p.far && !full ? [[0, Math.min(...open.filter((q) => q.y >= 0.05).map((q) => q.y))], [Math.min(...open.filter((q) => q.y >= 0.05).map((q) => q.y)), h]] : Array.from({ length: n }, (_, i) => [h * i / n, h * (i + 1) / n]);
        rows.forEach(([y0, y1], i) => { const top = i + 1 === rows.length; p.use("board", hex); for (const [a, b] of twCRuns(w, open, y0, y1)) { const e = a < -w / 2 + 0.01 ? out : 0, f = b > w / 2 - 0.01 ? out : 0, W = b - a + e + f, x = (a - e + b + f) / 2; p.box(x, y0, out / 2, W, y1 - y0 + (top ? 0 : 0.012), out, top ? "lrft" : "lrf", W, out * (rows.length > 1 ? 0.45 : 0.9)); } });
        if (!p.far) { p.use("oak", hex); const m = Math.max(1, Math.round(w / 0.46)); for (let i = 0; i <= m; i++) { const x = -w / 2 + 0.01 + (w - 0.02) * i / m; let y = h; for (const q of open) if (Math.abs(q.x - x) < q.w / 2 + 0.05) y = Math.min(y, q.y - 0.04); y > 0.08 && p.box(x, 0, out * 0.95, 0.03, y, 0.02, "lrf"); } }
      });
      return p;
    },
    // A low roof of long boards, held down by poles and river stones. Walls w (along the ridge) by d; gables are filled with o.gable
    twCBoards(p, w, d, o = {}) {
      const rise = o.rise ?? d * 0.30; let R;
      p.keep(() => {
        if (o.gable !== false) for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => { p.use(...(o.gable || ["board", 0x8a7760])), p.gable(d, rise + 0.02); p.use("oak", o.hex || twCj.wood), p.box(0, -0.03, 0.02, d, 0.08, 0.05, "lrftu"), p.box(0, 0, 0.018, 0.08, rise - 0.03, 0.04, "lrf"); });
        p.use("shingle", o.cover || twCj.board, { dye: 0.05 }), p.at(0, 0.03, 0, () => { R = p.roof(w, d, { eave: 0.28, verge: 0.24, sag: 0.02, tall: 0.23, ridge: "board", bargeHex: o.hex || twCj.wood, woodHex: twCj.old, barge: 0.09, ...o, rise, gable: 0 }); });
        const F = p.far, f = F ? [0.16, 0.62] : [0.10, 0.45, 0.80], at = (z) => R.at(z) + 0.045;
        for (const s of be) f.forEach((k, j) => {
          const z = s * R.Z * (1 - k), y = at(z), n = Math.max(2, Math.round(2 * R.X / (F ? 0.75 : 0.44))); p.use("oak", 0x8b7c66), p.beam([-R.X + 0.03, y, z], [R.X - 0.03, y, z], 0.036, 0.036, !F);
          for (let i = 0; i < n; i++) { const x = -R.X + 0.12 + (2 * R.X - 0.24) * (i + (j % 2 ? 0.75 : 0.35) + 0.2 * p.rnd()) / n, r = 0.062 + 0.026 * p.rnd(); if (x > R.X - 0.08) continue; p.use("rock", p.pick([0x8f8b82, 0x7f7c74, 0x9b9589]), { vary: 0.1 }), p.piece(), p.at(x, y + 0.012 + (F ? 0 : 0.008), z - s * 0.052 * (F ? 0 : 1), p.rnd() * 3, () => F ? p.box(0, -0.02, 0, r * 2, r * 1.1, r * 1.7, "lrft", r * 1.2, r) : p.scale(1.15, 1, 0.9, () => twCLump(p, r, r * 1.15, 6))); }
          p.state.tone = 1;
        });
      });
      return R;
    },
    // The bow-shaped gable over a proud entrance: w wide, reaching back by deep, its front at z 0 and its lowest line at y 0. cover: [stuff, hex, opts], o.dye: army colour on the carved board
    twCKara(p, w, deep, rise, o = {}) {
      p.keep(() => {
        const F = (x) => { const s = Math.min(1, Math.abs(x) * 2 / w), a = Math.min(1, s / 0.80); return rise * (0.5 + 0.5 * Math.cos(Math.PI * a)) + rise * 0.17 * Math.pow(Math.max(0, (s - 0.62) / 0.38), 1.7); }, n = p.far ? 8 : 20, X = (i) => (i / n - 0.5) * w, m = p.far ? 1 : 4, th = 0.05, g = 0.10, hex = o.hex || twCj.black; let run = [0]; for (let i = 1; i <= n; i++) run.push(run[i - 1] + Math.hypot(w / n, F(X(i)) - F(X(i - 1))));
        p.use(...(o.cover || ["tile", twCj.tile, { dye: 0.06 }])), p.grid(n, m, (u, v, q) => { const i = Math.round(u * n), x = X(i); q.x = x, q.y = F(x) + th + 0.10, q.z = 0.03 - v * (deep + 0.03), q.u = v * deep / 0.16, q.v = run[i] / 0.17; });
        for (let i = 0; i < n; i++) { const a = X(i), b = X(i + 1); p.quad([a, F(a) + 0.09, 0.03], [b, F(b) + 0.09, 0.03], [b, F(b) + th + 0.10, 0.03], [a, F(a) + th + 0.10, 0.03]); }
        // ribs of tile running back
        if (!p.far) for (let k = 0; k < 9; k++) { const x = (k / 8 - 0.5) * w * 0.94; p.beam([x, F(x) + th + 0.115, 0.045], [x, F(x) + th + 0.115, -deep], 0.045, 0.045); }
        p.use("oak", o.dye ? 0xd8d0bd : hex, { dye: o.dye || 0 }); for (let i = 0; i < n; i++) { const a = X(i), b = X(i + 1); p.quad([a, F(a) - g * 0.35, 0.012], [b, F(b) - g * 0.35, 0.012], [b, F(b) + 0.092, 0.012], [a, F(a) + 0.092, 0.012]); }
        p.use("board", 0x5a4735, { ao: 0.8 }); for (let i = 0; i < n; i++) { const a = X(i), b = X(i + 1); p.quad([a, F(a) + 0.02, -deep], [b, F(b) + 0.02, -deep], [b, F(b) + 0.02, 0.01], [a, F(a) + 0.02, 0.01]); }
        // the wall under the bow, a beam, a carved prop, the hanging fish of the gable
        p.use(...(o.fill || ["plaster", twCj.lime])); for (let i = 0; i < n; i++) { const a = X(i), b = X(i + 1); if (Math.abs(a + b) / 2 > w * 0.42) continue; p.quad([a, -0.06, -0.10], [b, -0.06, -0.10], [b, F(b) + 0.03, -0.10], [a, F(a) + 0.03, -0.10]); }
        p.use("oak", hex), p.box(0, -0.10, -0.06, w * 0.86, 0.10, 0.10, "lrftu"), p.box(0, 0, -0.07, 0.34, 0.13, 0.05, "lrft", 0.16);
        if (!p.far) p.use("gilt", 0x9a7f45), p.poly([[-0.10, rise * 0.98 - 0.06, 0.03], [-0.13, rise * 0.98 - 0.14, 0.03], [0, rise * 0.98 - 0.26, 0.03], [0.13, rise * 0.98 - 0.14, 0.03], [0.10, rise * 0.98 - 0.06, 0.03]], [0, 0, 1]);
        p.use(...(o.cover || ["tile", twCj.dark, { dye: 0.05 }])), p.at(0, rise + th + 0.10, 0, () => { tkCrest(p, [[0, 0, 0.05], [0, 0, -deep]], 0.13, 0.11, { small: true }), p.at(0, 0.10, 0.06, () => p.tkRidgeEnd("oni", 0.17)); });
      });
      return p;
    },
    // A small pointed show gable on the slope of a roof: its face at z 0, w wide, rise high, its ridge running back by deep into the roof
    twCPeak(p, w, rise, deep, o = {}) {
      p.keep(() => { p.use(...(o.cover || ["tile", twCj.tile, { dye: 0.06 }])), p.at(0, 0, -deep / 2, -Mt, () => p.tkRoof(deep, w, { skirt: 0, rise, eave: 0.12, verge: 0.10, curve: 0.34, pitch: 0.17, gable: o.gable || ["plaster", twCj.lime], timber: false, bargeHex: o.hex || twCj.black, bargeHigh: 0.10, ridgeHigh: 0.10, ridgeWide: 0.11, rafters: false, under: false, ends: p.far ? "none" : "oni", endSize: 0.16, ...o.roof })); });
      return p;
    },
    // A cap of tile along the top of a wall len long and t thick, its foot at y 0: a small roof with two slopes. ends: "lr" closes them
    twCCap(p, len, w = 0.34, rise = 0.13, o = {}) {
      p.keep(() => {
        p.use(...(o.cover || ["tile", twCj.tile, { dye: 0.06 }])); for (const s of [0, 1]) p.at(0, 0, 0, s * Math.PI, () => { p.at(0, 0, w / 2, () => p.tkTiles(len, w / 2, rise, { style: o.cover?.[0] === "shingle" ? "rows" : "tube", pitch: o.pitch || 0.235, tall: 0.13 })); });
        p.set({ tone: 0.85 }), p.quad([-len / 2, 0, -w / 2], [len / 2, 0, -w / 2], [len / 2, 0, w / 2], [-len / 2, 0, w / 2]); p.at(0, rise, 0, () => tkCrest(p, [[-len / 2, 0, 0], [len / 2, 0, 0]], 0.09, 0.065, { small: true, caps: !!o.ends }));
        if (o.ends) for (const s of be) p.poly([[s * len / 2, 0, -w / 2], [s * len / 2, 0, w / 2], [s * len / 2, rise, 0]], [s, 0, 0]);
      });
      return p;
    },
    // Loopholes in a white wall: upright for bows, three-cornered, round and square for guns, by turns. L: [[x, y, kind], ...] kind 0 tall 1 three-cornered 2 round 3 square. They are dark hollows in a small frame
    twCHoles(p, L, s = 1) {
      p.keep(() => { for (const [x, y, k] of L) p.at(x, y, 0.004, () => {
        const P = k === 0 ? [[-0.035, 0], [0.035, 0], [0.035, 0.24], [-0.035, 0.24]] : k === 1 ? [[-0.075, 0.02], [0.075, 0.02], [0, 0.15]] : k === 2 ? Array.from({ length: p.far ? 6 : 8 }, (_, i, n = p.far ? 6 : 8) => [Math.sin(i / n * di) * -0.065, 0.085 - Math.cos(i / n * di) * 0.065]).reverse() : [[-0.06, 0.02], [0.06, 0.02], [0.06, 0.14], [-0.06, 0.14]], g = P.map(([a, b]) => [a * s, b * s]);
        if (!p.far) { p.use("plaster", 0xc3bca9, { ao: 0.9 }); const c = [g.reduce((a, q) => a + q[0], 0) / g.length, g.reduce((a, q) => a + q[1], 0) / g.length]; twCRibbon(p, [...g, g[0]].map(([a, b]) => [c[0] + (a - c[0]) * 1.24, c[1] + (b - c[1]) * 1.24]), 0.024 * s, 0.014, { closed: true }); }
        p.use("plaster", 0x2b2622, { ao: 0.6, vary: 0 }), p.poly(g.map(([a, b]) => [a, b, 0.001]), [0, 0, 1]);
      }); });
      return p;
    },
    // A plaster wall with a cap of tile, len long along x, h high to the foot of its cap. holes: loopholes; skirt: height of dark boards; foot: height of field stones; back: false when nobody sees it
    twCDobei(p, len, h, o = {}) {
      p.keep(() => {
        const t = o.t || 0.14, f = o.foot ?? 0.14; f && (p.use("drystone", twCj.stone), p.box(0, 0, 0, len, f, t + 0.10, "lrfbt", len, t + 0.02));
        p.use(...(o.stuff || ["plaster", twCj.lime])), p.box(0, f, 0, len, h - f, t, "lrfb");
        for (const s of [0, 1]) if (!s || o.back !== false) p.at(0, f, (s ? -1 : 1) * t / 2, s * Math.PI, () => { o.skirt && p.twCSkirt(len, o.skirt, [], o.skirtHex, 0.022); if (o.holes !== false) { const n = Math.max(1, Math.round(len / 0.55)); p.twCHoles(Array.from({ length: n }, (_, i) => [-len / 2 + (i + 0.5) * len / n, (h - f) * 0.42 + (o.skirt ? 0.04 : 0), (i + s) % 3]), 0.9); } });
        p.at(0, h - 0.01, 0, () => p.twCCap(len + (o.over || 0), o.wide || 0.36, o.rise || 0.13, { ends: true, ...o.cap }));
      });
      return p;
    },
    // ----- Japan: cloth, gates and yard goods -----
    // The camp curtain: a long cloth on a rope between poles, the arms of the realm on it again and again. w long, h high
    twCMaku(p, w, h = 0.9, o = {}) {
      p.keep(() => {
        const S = p.state, n = o.n || Math.max(1, Math.round(w / 1.15)), k = w / n, row = knArmsRow[o.realm || p.realm] ?? 0, y1 = (o.y || 0.16) + h, M = p.far ? 3 : 8;
        p.use("oak", 0x7d6a50); for (let i = 0; i <= n; i++) if (o.poles !== false) p.box(-w / 2 + k * i, 0, -0.02, 0.05, y1 + 0.10, 0.05, "lrfbt");
        for (let i = 0; i < n; i++) {
          const x0 = -w / 2 + k * i, V = (u, y, g) => { const f = (y1 - y) / h, e = Math.sin(u * Math.PI); S.wave = 0.30 * f * f; g.x = x0 + u * k, g.y = y - 0.07 * e * (1 - f * 0.6), g.z = 0.012 + (0.030 * Math.sin(u * 19 + i) + 0.03 * e) * f; }, band = (a, b, hex, dye) => { p.use("cloth", hex, { dye, vary: 0 }), p.grid(M, p.far ? 1 : 2, (u, v, g) => { V(u, y1 - h * (a + (b - a) * v), g), g.u = g.x, g.v = g.y; }, { flip: true }); };
          band(0, 0.13, 0xd8cfba, 0), band(0.13, 0.86, 0xe6e0d2, 1), band(0.86, 1, 0xd8cfba, 0);
          const s = h * 0.56, a = 0.5 - s / k / 2, b = 0.5 + s / k / 2; p.use("arms", 0xd2ccc0, { vary: 0 }), p.grid(p.far ? 1 : 4, p.far ? 1 : 3, (u, v, g) => { V(a + (b - a) * u, y1 - h * (0.20 + 0.60 * v), g), g.z += 0.010, g.u = (2.03 + 0.94 * u) / 8, g.v = (row + 0.03 + 0.94 * v) / 8; }, { flip: true });
        }
        S.wave = 0;
      });
      return p;
    },
    // The gate of a shrine, w between its posts and h high to the lower beam
    twCTorii(p, w = 1.1, h = 1.5, o = {}) {
      p.keep(() => {
        const r = o.r || 0.075, n = p.far ? 1 : 6, H = h * 1.22; p.use(o.stuff || "lacquer", o.hex || 0x8f4a38, { wear: 0.05 });
        for (const s of be) p.at(s * w / 2, 0, 0, () => p.lean(0, s * 0.045, () => p.turn([[r, 0], [r * 0.86, H]], 9, { cap: false }))); p.box(0, h - 0.06, 0, w + 0.36, 0.11, 0.07, "lrfbtu"), p.box(0, h + 0.05, 0, 0.10, H - h - 0.05, 0.06, "lrf");
        const Y = (u) => H + 0.10 * Math.pow(Math.abs(u), 2.2), W = w / 2 + 0.34; for (let i = 0; i < n * 2; i++) { const a = i / n - 1, b = (i + 1) / n - 1; p.beam([a * W, Y(a) + 0.045, 0], [b * W, Y(b) + 0.045, 0], 0.11, 0.10); }
        p.use("shingle", 0x4c453e); for (let i = 0; i < n * 2; i++) { const a = i / n - 1, b = (i + 1) / n - 1; p.beam([a * (W + 0.07), Y(a) + 0.125, 0], [b * (W + 0.07), Y(b) + 0.125, 0], 0.16, 0.06); }
        p.use("rock", 0x8f8b80); for (const s of be) p.at(s * (w / 2 + H * 0.0), 0, 0, () => p.turn([[r * 1.75, 0], [r * 1.55, 0.09], [r * 1.0, 0.12]], 9));
        if (o.rope && !p.far) p.use("thatch", twCj.rope), p.rope([-w / 2, h - 0.12, 0.05], [w / 2, h - 0.12, 0.05], 0.08, 0.05);
      });
      return p;
    },
    // Rice in bales of straw: a stack n wide
    twCBales(p, n = 3, o = {}) {
      p.keep(() => { const r = o.r || 0.115, L = o.long || 0.42; for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) p.at((i - (n - j - 1) / 2) * r * 2.03, r + j * r * 1.72, L / 2, () => p.lean(-Mt, 0, () => { p.use("thatch", p.pick([0xb99e64, 0xad9058, 0xc4aa70])), p.piece(), p.turn([[0, 0], [r * 0.66, 0.004], [r, L * 0.14], [r, L * 0.86], [r * 0.66, L]].map(([a, b]) => [a, b]), p.far ? 6 : 9, { soft: false }), p.state.tone = 1; if (!p.far) { p.use("thatch", 0x8d7442); for (const y of [0.22, 0.5, 0.78]) p.at(0, L * y, 0, () => p.turn([[r * 1.0, -0.012], [r * 1.05, 0], [r * 1.0, 0.012]], 9, { cap: false })); } })); });
      return p;
    },
    // A fence of split bamboo or brushwood, along x
    twCFence(p, w, h = 0.5, o = {}) {
      p.keep(() => { const n = p.far ? Math.max(2, Math.round(w / 0.24)) : Math.round(w / 0.075), m = Math.max(1, Math.round(w / 0.7)); p.use("oak", twCj.old); for (let i = 0; i <= m; i++) p.box(-w / 2 + w * i / m, 0, 0, 0.055, h + 0.05, 0.055, "lrfbt"); for (let i = 0; i < n; i++) p.use("lacquer", p.pick([0xa79a62, 0x98905c, 0xb3a56c]), { vary: 0.1 }), p.box(-w / 2 + (i + 0.5) * w / n, 0.02, 0.02, w / n * (p.far ? 0.7 : 0.72), h * (0.92 + 0.1 * p.rnd()), 0.02, "lrfbt"); p.use("lacquer", 0x8d8350); for (const y of [0.3, 0.78]) p.box(0, h * y, 0.045, w, 0.028, 0.028, "ftbu"); });
      return p;
    },
    // Radishes or persimmons drying on poles: w wide
    twCDrying(p, w = 0.9, o = {}) {
      p.keep(() => { const H = o.h || 0.95; p.use("oak", twCj.old); for (const s of be) p.box(s * w / 2, 0, 0, 0.045, H + 0.06, 0.045, "lrfbt"); for (const y of [H, H * 0.62]) p.beam([-w / 2 - 0.06, y, 0], [w / 2 + 0.06, y, 0], 0.03, 0.03); const n = p.far ? 5 : 13; for (const y of [H, H * 0.62]) { if (p.far) { p.use("cloth", o.fruit ? 0x9c5a30 : 0xb9b29c); for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * w / n, y - 0.24, 0, w / n * 0.42, 0.22, 0.04, "lrfb"); continue; } for (let i = 0; i < n; i++) { const x = -w / 2 + 0.05 + (w - 0.1) * i / (n - 1); if (o.fruit) { p.use("cloth", 0xa3592c, { vary: 0.16 }); if (i % 2) continue; for (let j = 0; j < 2 + (i * 7 % 3); j++) p.piece(), p.at(x, y - 0.075 - j * 0.062, 0, () => twCLump(p, 0.024, 0.05, 5)); } else p.use("cloth", 0xdad4c2, { vary: 0.08 }), p.piece(), p.at(x, y - 0.25, 0, () => p.turn([[0, 0], [0.020, 0.07], [0.025, 0.20], [0.008, 0.225]], 5, { cap: false })), p.use("turf", 0x6d8048), p.box(x, y - 0.03, 0, 0.03, 0.05, 0.02, "lrfb"); } } p.state.tone = 1; });
      return p;
    },
    // Lengths of cloth fresh from the dyer's vat, hung over a high pole to dry: w wide, the pole at height h
    twCDyed(p, w = 1, h = 1.5, o = {}) {
      p.keep(() => {
        const S = p.state, n = o.n || Math.max(2, Math.round(w / 0.27)), k = w / n; p.use("oak", twCj.old); for (const s of be) p.beam([s * (w / 2 + 0.04), 0, 0], [s * (w / 2 + 0.04), h + 0.05, 0], 0.05, 0.05); p.use("lacquer", 0xa0935c), p.beam([-w / 2 - 0.14, h, 0], [w / 2 + 0.14, h, 0], 0.04, 0.04);
        for (let i = 0; i < n; i++) { const L = h * (0.62 + 0.14 * p.rnd()), x0 = -w / 2 + k * i, pale = i % 3 === 1; for (const s of be) { const l = s > 0 ? L : L * 0.7; p.use("cloth", pale ? 0xd9d2bf : 0xe2dccd, { dye: pale ? 0.35 : 0.96, vary: 0 }), p.grid(p.far ? 1 : 3, p.far ? 2 : 5, (u, v, g) => { S.wave = 0.35 * v * v, g.x = x0 + 0.015 + (k - 0.03) * u, g.y = h + 0.025 - l * v, g.z = s * (0.02 + 0.05 * v) + 0.012 * Math.sin(u * 7 + i) * v, g.u = g.x, g.v = g.y; }, { flip: s > 0 }); } }
        S.wave = 0;
      });
      return p;
    },
    // The foot of a castle like tkBase, with a way cut through its front: top w by d at height h, foot out by out. door: { w, h }: the hole, clear down to the plane z = d / 2 - 0.08, where the leaves hang
    twCMound(p, w, d, h, out, o = {}) {
      p.keep(() => {
        const far = p.far, nv = far ? 4 : 9, off = (t) => out * Math.pow(1 - Math.min(1, t), 1.9), k = 1 / (o.size || 1), st = o.stuff || ["drystone", twCj.stone], q = o.door, zb = d / 2 - 0.08;
        // part of a face between two lines (functions of the height) and two heights
        const part = (D, a, b, y0, y1, mu) => p.grid(mu, Math.max(1, Math.round(nv * (y1 - y0) / h)), (u, v, g) => { const y = y0 + (y1 - y0) * v, t = y / h, A = a(t), B = b(t), n = far || u === 0 || u === 1 || v === 0 || v === 1 ? 0 : (Math.sin(u * 91.7 + y * 47.3 + D) * 43.7 % 1) * 0.022; g.x = A + (B - A) * u, g.y = y, g.z = D / 2 + off(t) + n, g.u = g.x * k + 30, g.v = y * k, g.t = 0.78 + 0.24 * Math.min(1, t * 3); });
        p.use(...st); for (const [turn, W, D, hole] of [[0, w, d, q], [Mt, d, w], [Math.PI, w, d], [-Mt, d, w]]) p.at(0, 0, 0, turn, () => { const L = (t) => -W / 2 - off(t), R = (t) => W / 2 + off(t), m = far ? 2 : Math.max(3, Math.round(W / 0.5)); if (!hole) return part(D, L, R, 0, h, m); const H = q.w / 2; part(D, L, () => -H, 0, q.h, far ? 1 : 3), part(D, () => H, R, 0, q.h, far ? 1 : 3), part(D, L, R, q.h, h, m); });
        if (q) { p.use(...st); const n = far ? 2 : 5; for (const s of be) for (let i = 0; i < n; i++) { const y0 = q.h * i / n, y1 = q.h * (i + 1) / n, a = d / 2 + off(y0 / h), b = d / 2 + off(y1 / h), P = [[s * q.w / 2, y0, a], [s * q.w / 2, y0, zb], [s * q.w / 2, y1, zb], [s * q.w / 2, y1, b]]; s < 0 ? p.quad(P[1], P[0], P[3], P[2]) : p.quad(P[0], P[1], P[2], P[3]); } p.use("ashlar", 0x99938a), p.box(0, q.h - 0.01, d / 2 + off(q.h / h) / 2, q.w + 0.1, 0.02, off(q.h / h) + 0.2, "u"); }
        // the corner stones, long and short by turns
        const m = far ? 3 : Math.max(4, Math.round(h / 0.24)); p.use("rock", o.cornerHex || 0xa19c91); for (const [turn, W, D] of [[0, w, d], [Mt, d, w], [Math.PI, w, d], [-Mt, d, w]]) p.at(0, 0, 0, turn, () => { for (const e of be) for (let i = 0; i < m; i++) { const t0 = i / m, t1 = (i + 1) / m - (far ? 0 : 0.014), l = far ? 0.30 : ((i % 2 ^ (e > 0 ? 1 : 0)) ? 0.42 : 0.24) + 0.05 * Math.sin(i * 7.3 + turn), P = (x, t) => { const z = off(t) + 0.03; return [e * (W / 2 + z - x), t * h, D / 2 + z]; }; p.state.tone = far ? 1 : 0.9 + 0.18 * Math.abs(Math.sin(i * 5.1 + (e > 0 ? turn : turn - Mt) * 3.7)); const f = [P(l, t0), P(0, t0), P(0, t1), P(l, t1)]; e > 0 ? p.quad(f[0], f[1], f[2], f[3], [i * 0.8, i * 0.6, i * 0.8 + l, i * 0.6 + h / m]) : p.quad(f[1], f[0], f[3], f[2], [i * 0.8, i * 0.6, i * 0.8 + l, i * 0.6 + h / m]); } p.state.tone = 1; });
        p.use("ashlar", 0xa8a294), p.sides(w, d, (l) => { const c = far ? 1 : Math.max(2, Math.round(l / 0.5)); for (let i = 0; i < c; i++) p.box(-l / 2 + (i + 0.5) * l / c, h - 0.10, -0.07, l / c - 0.008, 0.10, 0.18, "ft"); });
      });
      return p;
    },
    // Stepping stones from a to b
    twCStones(p, L) { p.keep(() => { p.use("rock", 0x9a958a, { wear: 0.2 }); for (const [x, z, s = 0.14] of L) p.piece(), p.at(x, 0, z, p.rnd() * 3, () => p.scale(1.15, 1, 0.85, () => p.turn([[s, 0], [s * 0.92, 0.035]], 7))); p.state.tone = 1; }); return p; },
    // A tub or a cask of cedar with hoops of bamboo, wider above; full of water with o.water
    twCTub(p, r = 0.2, h = 0.3, o = {}) { p.keep(() => { p.use("board", o.hex || 0xa58a62), p.turn([[r * 0.86, 0], [r, h], [r * 0.90, h], [r * 0.88, h * 0.8]], 11, { cap: false }), p.use("lacquer", 0x8f8a50); if (!p.far) for (const y of [0.2, 0.72]) p.at(0, h * y, 0, () => p.turn([[r * (0.88 + 0.14 * y), 0], [r * (0.90 + 0.14 * y), 0.012], [r * (0.88 + 0.14 * y), 0.026]], 11, { cap: false })); o.lid ? (p.use("board", 0x9b8058), p.at(0, h - 0.02, 0, () => p.turn([[r * 0.92, 0], [0, 0.002]], 11))) : (p.use("lacquer", 0x66715f, { vary: 0 }), p.at(0, h * 0.84, 0, () => p.turn([[r * 0.90, 0], [0, 0.001]], 11))); }); return p; },
    // The small house of a field god on a post, looking out along +z
    twCHokora(p, s = 1) { p.keep(() => p.scale(s, s, s, () => { p.use("rock", 0x8f8b80), p.box(0, 0, 0, 0.42, 0.16, 0.36, "lrfbt", 0.38, 0.32), p.use("oak", 0x8a6248), p.box(0, 0.16, -0.02, 0.26, 0.28, 0.22, "lrfb"), p.use("board", 0x5d4634), p.box(0, 0.19, 0.092, 0.16, 0.2, 0.006, "f"), p.use("cloth", 0xe0dac9), p.box(0, 0.35, 0.10, 0.2, 0.06, 0.004, "f"), p.use("shingle", twCj.bark), p.at(0, 0.44, 0, () => p.roof(0.28, 0.24, { rise: 0.17, eave: 0.12, verge: 0.08, tall: 0.09, sag: 0, rafters: false, ridge: "board", barge: 0.05, flare: 0.03 })); })); return p; },
  });
  // ----- France: pale stone, steep slate, cones and carved gables -----
  var twCf = { stone: 0xcbbfa3, rough: 0xbcae90, dress: 0xd2c7ae, lime: 0xd8ccb0, slate: 0x68665f, blue: 0x5e605c, clay: 0x98674d, straw: 0xa39269, oak: 0x5c4937, old: 0x74624c, lead: 0x7d817f, brick: 0xa36a50, iron: 0x54524e };
  // Points of a smooth line through L
  function twCSmooth(L, n = 4) { const out = []; for (let k = 0; k + 1 < L.length; k++) { const q = (i) => L[Math.max(0, Math.min(L.length - 1, i))], A = q(k - 1), B = q(k), C = q(k + 1), D = q(k + 2); for (let i = 0; i < n; i++) { const f = i / n; out.push([0, 1].map((j) => 0.5 * (2 * B[j] + (C[j] - A[j]) * f + (2 * A[j] - 5 * B[j] + 4 * C[j] - D[j]) * f * f + (3 * B[j] - A[j] - 3 * C[j] + D[j]) * f * f * f))); } } out.push(L[L.length - 1]); return out; }
  // A round floor with stones or boards laid straight across it
  function twCDisc(p, r, n = 16, y = 0) { p.poly(Array.from({ length: n }, (_, i) => [Math.sin(i / n * di) * r, y, Math.cos(i / n * di) * r]), [0, 1, 0]); }
  Object.assign(twKit, {
    // A window with stone tracery that runs up like flames, for a pointed opening. o.n: how many lights
    twCTracery(p, w, h, o = {}) {
      const arch = o.arch || "point", far = p.far, n = o.n || (w > 0.62 ? 3 : 2), k = w / n, t = Math.min(0.05, w * 0.075), z = 0.03, hex = o.hex || twCf.dress;
      p.use("glass", o.glass || 0x5c7078, { glow: 0.05 + 0.42 * p.rnd() }), twPane(p, w, h, arch, 0.01);
      const a = twArch(w, h, arch, 2), y0 = Math.min(a.y, h * 0.62), top = h - y0; p.use("ashlar", hex);
      for (let i = 1; i < n; i++) p.box(-w / 2 + k * i, 0, z, t, y0 + (far ? top * 0.3 : 0.02), 0.05, far ? "f" : "lrf");
      if (far) { twCRibbon(p, [[-w * 0.30, y0 + top * 0.10], [0, y0 + top * 0.52], [w * 0.30, y0 + top * 0.10]], t * 1.1, 0.03, { z }); return; }
      const R = (L, s = 1) => twCRibbon(p, twCSmooth(L, w < 0.56 ? 2 : 3), t * s, 0.032, { z: 0.012 });
      // the heads of the lights: small ogees
      for (let i = 0; i < n; i++) { const c = -w / 2 + k * (i + 0.5), e = k * 0.46; R([[c - e, y0 - k * 0.16], [c - e * 0.72, y0 + k * 0.10], [c - e * 0.22, y0 + k * 0.22], [c, y0 + k * 0.40]], 0.8), R([[c + e, y0 - k * 0.16], [c + e * 0.72, y0 + k * 0.10], [c + e * 0.22, y0 + k * 0.22], [c, y0 + k * 0.40]], 0.8); }
      // flames: they swing out from the mullions and close under the point
      const Y = (f) => y0 + top * f; for (const s of be) R([[s * w * (n === 2 ? 0.02 : 0.17), Y(0.02)], [s * w * 0.20, Y(0.30)], [s * w * 0.13, Y(0.56)], [0, Y(0.90)]], 0.8), R([[s * w * 0.40, Y(0.10)], [s * w * 0.31, Y(0.32)], [s * w * 0.17, Y(0.42)]], 0.7); if (w > 0.56) R([[0, Y(0.16)], [-w * 0.07, Y(0.34)], [0, Y(0.60)]], 0.6), R([[0, Y(0.16)], [w * 0.07, Y(0.34)], [0, Y(0.60)]], 0.6);
      if (o.sill !== false) p.box(0, -0.06, (o.deep || 0.14) + 0.01, w + 0.12, 0.06, 0.12, "lrftu");
    },
    // Sloping boards in the opening of a belfry: the sound goes out, the rain stays out
    twCLouvre(p, w, h, o = {}) {
      p.use("plaster", 0x3c362e, { ao: 0.7 }), twPane(p, w, h, o.arch || "point", 0.0); p.use("board", 0x8b8272); const n = p.far ? 3 : 5; for (let i = 0; i < n; i++) { const y = h * 0.92 * i / n, W = w * (i / n > 0.62 ? 1 - (i / n - 0.62) * 1.9 : 1); p.quad([-W / 2, y, 0.07], [W / 2, y, 0.07], [W / 2, y + h * 0.66 / n, 0.005], [-W / 2, y + h * 0.66 / n, 0.005]); } p.use("ashlar", twCf.dress), p.box(0, 0, 0.07, 0.045, h * 0.82, 0.05, "lrf");
    },
    // A stone cross in a square window: the croisee of a French house. Small panes behind, a drip over it
    twCCroisee(p, w, h, o = {}) {
      p.window(w, h, { stone: twCf.dress, mullion: w > 0.34 ? 1 : 0, transom: 0.58, glass: o.glass || 0x5a6668, ...o, as: undefined }); if (!p.far && o.drip !== false) p.use("ashlar", twCf.dress), p.box(0, h + 0.05, (o.deep || 0.12) + 0.03, w + 0.24, 0.05, 0.08, "lrftu");
    },
    // Lead work along a ridge len long: a rail, points and buds; a finial at both ends
    twCCrest(p, len, o = {}) {
      p.keep(() => { const h = o.h || 0.16, far = p.far; p.use("iron", twCf.lead, { vary: 0 }), p.box(0, -0.03, 0, len, 0.07, 0.09, "lrft"); if (far) p.poly([[-len / 2, 0.03, 0], [len / 2, 0.03, 0], [len / 2, h * 0.55, 0], [-len / 2, h * 0.55, 0]], [0, 0, 1]), p.poly([[-len / 2, 0.03, 0], [len / 2, 0.03, 0], [len / 2, h * 0.55, 0], [-len / 2, h * 0.55, 0]], [0, 0, -1]); else { const n = Math.max(2, Math.round(len / 0.15)); for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n, k = i % 2 ? 0.75 : 1; for (const s of be) p.poly([[x - 0.045, 0.03, 0], [x + 0.045, 0.03, 0], [x + 0.018, h * 0.4 * k, 0], [x + 0.042, h * 0.62 * k, 0], [x, h * k, 0], [x - 0.042, h * 0.62 * k, 0], [x - 0.018, h * 0.4 * k, 0]], [0, 0, s]); } } if (o.ends !== false) for (const s of be) p.at(s * (len / 2 + 0.01), 0, 0, () => p.twCEpi(o.epi || 0.42)); });
      return p;
    },
    // A lead finial on the point of a roof, h high. o.vane: a small painted flag of tin
    twCEpi(p, h = 0.45, o = {}) { p.keep(() => { p.use("iron", twCf.lead, { vary: 0 }), p.turn(p.far ? [[0.07, -0.08], [0.028, h * 0.3], [0, h]] : [[0.085, -0.10], [0.05, 0.02], [0.028, h * 0.18], [0.058, h * 0.26], [0.062, h * 0.32], [0.02, h * 0.42], [0.014, h * 0.72], [0.034, h * 0.78], [0.034, h * 0.82], [0, h]], p.far ? 5 : 8, { cap: false }); if (o.vane) p.use("cloth", 0xe8e2d4, { dye: 1, vary: 0 }), p.box(0.13, h * 0.56, 0, 0.24, 0.13, 0.008, "fbt"); }); return p; },
    // A steep hipped roof on a body w by d, crested with lead
    twCPavilion(p, w, d, rise, o = {}) {
      const run = o.run ?? 0.42, eave = o.eave ?? 0.14, half = w / 2 + eave - (d / 2 + eave) * run; p.use(...(o.cover || ["slate", twCf.slate, { dye: 0.05 }])); const R = p.roof(w, d, { tall: 0.145, sag: 0, hip: 1, rafters: false, ridge: "lead", ridgeSize: 0.05, flare: 0.07, ...o, eave, run, rise, cover: undefined });
      o.crest !== false && p.at(0, rise + 0.03, 0, () => p.twCCrest(Math.max(0.12, half * 2 - 0.02), { h: o.high || 0.17, epi: o.epi })); return R;
    },
    // A small square pier with a pointed top and buds on its edges, s thick and h high
    twCPinnacle(p, h = 0.7, s = 0.10, o = {}) {
      p.keep(() => { p.use("ashlar", o.hex || twCf.dress); const y = h * (o.shaft ?? 0.42); p.box(0, 0, 0, s, y, s, "lrfb"), p.box(0, y - 0.02, 0, s * 1.35, 0.04, s * 1.35, p.far ? "lrft" : "lrfbtu"), p.box(0, y, 0, s * 0.95, h - y, s * 0.95, "lrfb", 0.008, 0.008); if (!p.far) { for (let j = 1; j < 3; j++) { const f = j / 3 - 0.06, q = s * 0.48 * (1 - f) + 0.012; for (const a of be) for (const b of be) p.box(a * q, y + (h - y) * f - 0.02, b * q, 0.03, 0.045, 0.03, "lrfb"); } p.box(0, h - 0.03, 0, 0.05, 0.03, 0.05, "lrfbt"); } });
      return p;
    },
    // Carved coping on a stone gable w wide and rise high: a steep moulding with leaves along it, a flower on the point, pinnacles at the feet
    twCGable(p, w, rise, o = {}) {
      p.keep(() => {
        const t = o.t || 0.055, hex = o.hex || twCf.dress, z = o.z ?? 0.02; p.use("ashlar", hex); for (const s of be) p.beam([s * (w / 2 + 0.02), -0.02, z], [0, rise + 0.05, z], t * 1.5, t, false);
        if (!p.far) { const n = Math.max(2, Math.round(Math.hypot(w / 2, rise) / (o.gap || 0.17))); for (const s of be) for (let i = 1; i < n; i++) { const f = i / n; p.at(s * (w / 2 + 0.03) * (1 - f) + s * 0.03, rise * f + 0.02, z, () => p.box(0, 0, 0, 0.05, 0.055, 0.06, "lrfbt", 0.028, 0.03)); } }
        p.at(0, rise + 0.02, z, () => { p.box(0, 0, 0, 0.05, 0.12, 0.05, "lrfb"), p.box(0, 0.08, 0, 0.14, 0.055, 0.075, p.far ? "lrft" : "lrfbtu"), p.box(0, 0.13, 0, 0.055, 0.10, 0.055, "lrfb", 0.01, 0.01); });
        if (o.pins !== false) for (const s of be) p.at(s * (w / 2 + 0.03), -(o.drop ?? 0.18), z, () => p.twCPinnacle(o.pinHigh || 0.62, o.pin || 0.085, { hex }));
      });
      return p;
    },
    // A tall dormer of stone that stands on the wall head: w wide, h high to the foot of its gable, its little roof running back by deep. The front at z 0
    twCLucarne(p, w, h, deep, o = {}) {
      const g = o.rise || w * 1.25, st = o.stone || ["ashlar", twCf.stone];
      p.keep(() => {
        p.use(...st), p.wall(w, h, { open: [{ x: 0, y: h * 0.14, w: w * 0.62, h: h * 0.76, deep: 0.08, as: "twCCroisee", ...o.window }] }), p.at(0, h, 0, () => { p.use(...st), p.gable(w, g); if (!p.far && o.blind !== false) p.use("ashlar", twCf.dress), p.at(0, g * 0.26, 0.004, () => p.lean(Mt, 0, () => p.turn([[w * 0.15, 0], [w * 0.14, 0.02], [w * 0.10, 0.02], [w * 0.09, 0]], 12, { cap: false }))); });
        p.use(...st); for (const s of be) p.poly([[s * w / 2, 0, 0], [s * w / 2, 0, -deep], [s * w / 2, h, -deep], [s * w / 2, h, 0]], [s, 0, 0]);
        p.use(...(o.cover || ["slate", twCf.slate, { dye: 0.05 }])), p.at(0, h - 0.02, -deep / 2 - 0.03, Mt, () => p.roof(deep - 0.02, w - 0.02, { rise: g - 0.03, eave: 0.05, verge: 0, sag: 0, rafters: false, ends: "none", ridge: "lead", ridgeSize: 0.035, tall: 0.15, hip: 0, deep: 0.03 }));
        p.at(0, h, 0, () => o.plain ? p.twCGable(w, g, { pins: false, gap: 0.24 }) : p.twCGable(w, g, { drop: h * 0.72, pinHigh: h * 0.72 + g * 0.42, ...o.gable }));
      });
      return p;
    },
    // A round tower of France. To the walk: r wide, h high, a leaning foot, corbels and arches under a breast wall; over it, set back, a second drum (up high) and a tall cone. o.walk false: no walk, the cone sits on the drum
    twCRound(p, r, h, o = {}) {
      p.keep(() => {
        const st = o.stone || ["ashlar", twCf.stone], trim = o.trim || ["ashlar", twCf.dress], out = o.out ?? 0.11, N = o.seg || (p.far ? 12 : 18), cover = o.cover || ["slate", twCf.slate, { dye: 0.05 }], rise = o.rise || r * 3, walk = o.walk !== false, up = walk ? o.up ?? 0.62 : 0, wall = o.wall ?? 0.40, r2 = walk ? r * (o.inner || 0.80) : r;
        const cuts = (o.slits || []).map(([a, y]) => ({ a, y, w: 0.06, h: 0.40, as: "slit", deep: 0.05 })), wins = (o.windows || []).map(([a, y, s = 1]) => ({ a, y, w: 0.30 * s, h: 0.50 * s, as: "twCCroisee", deep: 0.09, drip: false }));
        p.use(...st), p.roundWall(r, h, { prof: [[r * (o.foot || 1.15), 0], [r * 1.04, 0.42], [r, 0.52], [r, h - (walk ? 0.12 : 0.02)]], seg: N, step: 1.8, open: [...(o.open || []), ...cuts, ...wins] });
        p.use(...trim); for (const y of o.strings || [h * 0.52]) p.at(0, y, 0, () => p.turn([[r, 0], [r + 0.035, 0.02], [r + 0.03, 0.07], [r, 0.09]], N, { cap: false }));
        if (walk) {
          // the corbels and the small arches between them
          const m = Math.max(8, Math.round((r + out) * 6.28 / (p.far ? 0.42 : 0.27))); for (let i = 0; i < m; i++) p.at(0, h - 0.36, 0, i / m * di, () => p.far ? p.box(0, 0, r + out / 2, 0.09, 0.32, out, "lrfu") : (p.box(0, 0, r + out * 0.18, 0.075, 0.12, out * 0.36, "lrfu"), p.box(0, 0.11, r + out * 0.34, 0.075, 0.12, out * 0.68, "lrfu"), p.box(0, 0.22, r + out / 2, 0.085, 0.12, out, "lrfu")));
          p.use(...st), p.at(0, h - 0.04, 0, () => p.turn([[r, 0], [r + out, 0], [r + out, wall]], N, { cap: false })), p.use(...trim), p.at(0, h + wall - 0.05, 0, () => p.turn([[r + out, 0], [r + out + 0.03, 0.02], [r + out + 0.03, 0.07], [r + out - 0.10, 0.07], [r + out - 0.10, -0.3]], N, { cap: false }));
          if (o.teeth !== false) { p.use(...st); const n = Math.max(5, Math.round((r + out) * 6.28 / 0.55)); for (let i = 0; i < n; i++) p.at(0, h + wall, 0, (i + 0.5) / n * di, () => { const W = (r + out) * 6.28 / n * 0.58, H = o.tooth || 0.17; p.box(0, 0, r + out - 0.05, W, H, 0.10, "lrfb"), p.use(...trim), p.box(0, H - 0.01, r + out - 0.05, W + 0.03, 0.05, 0.14, p.far ? "lrft" : "lrfbtu", W - 0.03, 0.05), p.use(...st); }); }
          if (o.deck) { p.use("cobble", 0xa59c88), twCDisc(p, r + out - 0.05, N, h); return; }
          p.use(...st), p.at(0, h, 0, () => p.roundWall(r2, up + 0.10, { seg: N, step: 1.8, prof: [[r2, 0], [r2, up + 0.10]], open: [...be.map((s) => ({ a: s * 0.62 + 0.3, y: 0.34, w: 0.18, h: 0.30, as: "twCCroisee", mullion: 0, sill: false, drip: false, deep: 0.05 }))] })), p.use("cobble", 0xa59c88), p.at(0, h + 0.01, 0, () => p.turn([[r + out - 0.06, 0], [r2, 0.001]], N, { cap: false }));
        }
        const y = h + up + (walk ? 0.06 : 0); p.use(...trim), p.at(0, y - 0.06, 0, () => p.turn([[r2, 0], [r2 + 0.06, 0.05], [r2 + 0.06, 0.09]], N, { cap: false })); p.use(...cover), p.at(0, y + 0.02, 0, () => { p.cone(r2 + 0.02, rise, { eave: 0.10, tall: 0.145, flare: 0.10 }), p.at(0, rise, 0, () => { p.twCEpi(o.epi || 0.5, { vane: o.vane }), o.flag && p.at(0, 0.02, 0, () => p.flag(0.9, o.flag, { kind: "pennon", turn: -0.5 })); }); });
        // little hoods of lead in the cone, for light
        if (o.hoods) for (const a of o.hoods) p.at(0, y + rise * 0.30, 0, a, () => p.at(0, 0, (r2 + 0.10) * 0.70 + 0.05, () => { p.use(...trim), p.box(0, -0.10, -0.06, 0.18, 0.24, 0.18, "lrf"), p.use("plaster", 0x37322b), p.box(0, -0.05, 0.031, 0.10, 0.17, 0.004, "f"), p.use(...cover), p.at(0, 0.13, -0.10, Mt, () => p.roof(0.26, 0.18, { rise: 0.24, eave: 0.04, verge: 0.02, sag: 0, rafters: false, ends: "none", ridge: "none", tall: 0.12, deep: 0.02 })); }));
      });
      return p;
    },
    // A stair turret with n sides: r wide, h high, windows that climb with the steps, a spire. o.door: [w, h] a door at its foot
    twCStair(p, r, h, o = {}) {
      p.keep(() => {
        const n = o.n || 8, st = o.stone || ["ashlar", twCf.stone], trim = ["ashlar", twCf.dress], T = Math.tan(Math.PI / n); p.use(...st);
        const lit = o.lit || [[1, 0.9], [0, 1.9], [n - 1, 2.6], [1, 3.4]]; p.prism(n, r, h, (len, k) => { const L = k === 0 && o.door ? [{ x: 0, y: 0, w: o.door[0], h: o.door[1], as: "door", arch: "four", dye: 1, deep: 0.10, step: false }] : []; for (const [s, y] of lit) if (s === k && y + 0.55 < h) L.push({ x: 0, y, w: Math.min(0.24, len * 0.5), h: 0.44, deep: 0.08, as: "twCCroisee", transom: 0.5, mullion: 0, drip: false }); return L; });
        p.use(...trim); for (const y of o.bands || [h * 0.36, h * 0.70]) tkRing(p, n, r, y, 0.07, 0.035); tkRing(p, n, r, h - 0.10, 0.12, 0.07, { under: true }); if (!p.far || n < 9) p.tkSides(n, r, (len) => p.at(len / 2, 0, 0, Math.PI / n, () => p.box(0, 0, 0, 0.075, h - 0.08, 0.06, "lrf")));
        if (o.rail) p.tkSides(n, r + 0.03, (len) => p.at(0, h, 0, () => { p.use(...trim), p.box(0, 0, 0, len, 0.05, 0.06, "fbt"), p.box(0, 0.26, 0, len, 0.05, 0.06, "fbt"); for (const q of [-0.5, -0.17, 0.17, 0.5]) p.box(q * len, 0, 0, 0.04, 0.28, 0.05, "lrfb"); p.at(len / 2, 0, 0, () => p.twCPinnacle(0.62, 0.07)); }));
        const r2 = o.rail ? r * 0.80 : r; if (o.rail) p.use(...st), p.at(0, h, 0, () => p.prism(n, r2, 0.42, () => [])); p.use(...(o.cover || ["slate", twCf.slate, { dye: 0.05 }])), p.at(0, h + (o.rail ? 0.42 : 0), 0, () => { const q = o.rise || r * 3.2; p.cone((r2 + 0.02) / Math.cos(Math.PI / n), q, { sides: n, eave: 0.08, tall: 0.145, flare: 0.08 }), p.at(0, q, 0, () => { p.twCEpi(0.45, { vane: o.vane }); o.flag && p.flag(0.9, o.flag, { kind: "pennon", turn: -0.5 }); }); });
      });
      return p;
    },
    // A small round turret that grows out of a corner or a wall at height 0: r wide, h high, its cone
    twCPerch(p, r = 0.28, h = 0.9, o = {}) {
      p.keep(() => { const N = p.far ? 9 : 12, st = o.stone || ["ashlar", twCf.stone]; p.use("ashlar", twCf.dress), p.turn(p.far ? [[0.03, -r * 1.7], [r, 0]] : [[0.02, -r * 1.75], [r * 0.32, -r * 1.35], [r * 0.40, -r * 1.25], [r * 0.40, -r * 1.12], [r * 0.68, -r * 0.75], [r * 0.76, -r * 0.65], [r * 0.76, -r * 0.5], [r, -0.05], [r + 0.03, 0], [r + 0.03, 0.05], [r, 0.06]], N, { cap: false }); p.use(...st), p.roundWall(r, h, { prof: [[r, 0], [r, h]], seg: N, step: 2, open: (o.windows || [[0.5, h * 0.36], [-0.7, h * 0.36]]).map(([a, y]) => ({ a, y, w: 0.13, h: 0.32, as: "twCCroisee", mullion: 0, deep: 0.05, drip: false, sill: false })) }); p.use("ashlar", twCf.dress), p.at(0, h - 0.03, 0, () => p.turn([[r, 0], [r + 0.045, 0.03], [r + 0.045, 0.07]], N, { cap: false })); p.use(...(o.cover || ["slate", twCf.slate, { dye: 0.05 }])), p.at(0, h + 0.03, 0, () => { const q = o.rise || r * 3.4; p.cone(r + 0.01, q, { eave: 0.07, tall: 0.13, flare: 0.06 }), p.at(0, q, 0, () => { p.twCEpi(0.36, { vane: o.vane }); o.flag && p.flag(0.8, o.flag, { kind: "pennon", turn: -0.5 }); }); }); });
      return p;
    },
    // Dark bricks in a net of diamonds over a brick wall w by h, clear of the openings
    twCDiaper(p, w, h, open = [], o = {}) {
      p.keep(() => { const a = o.a || 0.42, b = o.b || 0.52, nx = Math.max(1, Math.round((w - 0.2) / a)), ny = Math.max(1, Math.round((h - 0.1) / b)), A = (w - 0.2) / nx, B = (h - 0.1) / ny; p.use("brick", o.hex || 0x7d5447, { vary: 0 }); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = -w / 2 + 0.1 + A * (i + 0.5), y = 0.05 + B * (j + 0.5); if (open.some((q) => Math.abs(q.x - x) < q.w / 2 + A / 2 - 0.02 && y + B / 2 > q.y && y - B / 2 < q.y + q.h)) continue; twCRibbon(p, [[x - A / 2, y], [x, y - B / 2], [x + A / 2, y], [x, y + B / 2], [x - A / 2, y]], 0.045, 0.004, { closed: true }); } });
      return p;
    },
    // Vines on stakes, a row w long along x
    twCVines(p, w, o = {}) {
      p.keep(() => { const n = Math.max(2, Math.round(w / (p.far ? 0.42 : 0.30))); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; p.use("oak", 0x8a7862), p.box(x, 0, 0, 0.03, 0.62 + 0.05 * p.rnd(), 0.03, "lrfbt"); p.use("oak", 0x65533f), p.beam([x + 0.03, 0, 0.02], [x + 0.01, 0.34, 0.03], 0.035, 0.035, false); tkLeaves(p, x, 0.42, 0.01, 0.17, 0.9, p.pick([0x7f9447, 0x8fa251, 0x9aa04e]), p.far ? 5 : 8, p.far ? 0.17 : 0.135); if (!p.far && o.grapes !== false) { p.use("cloth", 0x4a3550, { vary: 0.1 }); for (let j = 0; j < (o.few ? 1 : 2); j++) p.piece(), p.at(x + (j ? 0.09 : -0.07), 0.24 + 0.06 * p.rnd(), 0.11, () => p.turn([[0, 0], [0.032, 0.05], [0.026, 0.09], [0, 0.10]], 5)); p.state.tone = 1; } } });
      return p;
    },
  });
