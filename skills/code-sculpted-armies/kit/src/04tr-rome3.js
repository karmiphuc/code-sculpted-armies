  // ===== Rome at war: tower, citadel, land walls =====
  // Heights of the decks, the places of the men and the links of the walls are those of the first book (docs/ARCHITECTURE.md, 2).
  // The parapet of the land walls: a low breast of stone, broad teeth of brick, each under a sloped cap. w wide, the outer face at z 0, y 0 is the deck
  function twaRTeeth(p, w, a, o = {}) {
    const t = o.t || 0.2, gap = o.gap || 0.26, n = o.n || Math.max(1, Math.round((w + gap) / 0.72)), run = o.run ? gap : 0, b = (w - run - gap * (n - 1)) / n, low = 0.21; p.keep(() => {
      const st = a === 1 ? ["mud", 0xc7b08c] : a === 2 ? ["rubble", 0xc6bba1] : a === 3 ? ["rubble", 0xc6bba1] : ["ashlar", 0xd2c8b0]; p.use(...st), p.box(0, 0, -t / 2, w, low, t, "lrfbt");
      for (let i = 0; i < n; i++) { const x = -w / 2 + run / 2 + b / 2 + i * (b + gap); p.use(...(a > 2 ? ["brick", a === 3 ? 0xa9694d : 0xa5644a] : st)), lvTooth(p, () => p.box(x, low, -t / 2, b, 0.19, t, "lrfb")), p.use(...(a > 2 ? ["ashlar", 0xd2c8b0] : ["tile", 0xa47a5c, { dye: 0 }])), lvCap(p), p.box(x, low + 0.19, -t / 2, b + 0.05, 0.075, t + 0.06, "lrfbtu", b - 0.05, 0.05); }
    });
  }
  // Paving on a fighting deck: a border of stone, a band of brick, slabs of two tones within, so that it is no empty floor
  function twaRDeck(p, w, d) {
    p.keep(() => {
      p.use("ashlar", 0xb0a58d, { vary: 0.03, wear: 0.15 }), p.box(0, -0.05, 0, w, 0.05, d, "t"); const W = w / 2 - 0.36, D = d / 2 - 0.36, q = 0.13; p.use("brick", 0xa06a50, { vary: 0.03, wear: 0.15 }), p.box(0, -0.03, 0, 2 * W, 0.035, 2 * D, "t");
      // two tones of slabs; from afar the darker lie on one light floor
      const X = W - q, Z = D - q, nx = Math.round(X / 0.36), nz = Math.round(Z / 0.36); if (p.far) p.use("ashlar", 0xb3a68c, { vary: 0.03, wear: 0.15 }), p.box(0, -0.02, 0, 2 * X, 0.03, 2 * Z, "t");
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const odd = (i + j) % 2; if (p.far && odd) continue; p.use("ashlar", odd ? 0xbdb198 : 0xa8957a, { vary: 0.05, wear: 0.15 }), p.box(-X + (i + 0.5) * 2 * X / nx, p.far ? -0.012 : -0.02, -Z + (j + 0.5) * 2 * Z / nz, 2 * X / nx - 0.02, 0.03, 2 * Z / nz - 0.02, "t"); }
    });
  }
  function twaRTower(p, o) {
    const a = o.age, D = 3.6, B = twaRBand(a), top = [["ashlar", 0xd2c8b0, 9]];
    if (a === 1) {
      // the signal tower of the frontier: a foot of clay brick, a frame of squared beams, a gallery with crossed rails
      const W = 2.3; p.sides(W, W, (l, k) => p.tkWall(l, 1.85, { bands: [["rubble", 0xb8ac92, 0.4], ["mud", 0xc7b08c, 9]], open: k === 0 ? [twaRD(0, 0.66, 1.22)] : [twaRW(0, 1.0, 0.26, 0.3, { sill: false })] })), p.use("oak", 0x86704f), p.box(0, 1.83, 0, W + 0.12, 0.13, W + 0.12, "lrfbtu");
      for (const s of be) for (const t of be) p.box(s * 1.05, 1.9, t * 1.05, 0.17, D - 2.1, 0.17, "lrfb"); p.sides(W - 0.1, W - 0.1, (l) => { for (const [x0, x1] of [[-1.05, 0], [0, 1.05]]) p.beam([x0, 2.0, 0], [x1, D - 0.3, 0], 0.075), p.beam([x1, 2.0, -0.02], [x0, D - 0.3, -0.02], 0.075); p.box(0, 1.95, 0, 0.13, D - 2.2, 0.13, "lrfb"); });
      p.use("oak", 0x7d6345); for (let i = 0; i < 5; i++) p.box(-1.2 + i * 0.6, D - 0.26, 0, 0.12, 0.18, 2.94, "lrfb");
      p.at(0, D, 0, () => { twaDeck(p, 2.86, 2.86, true), p.sides(2.88, 2.88, (l, k) => { p.at(0, 0, -0.05, () => p.tkRail(l, 0.40, { style: "cross", hex: 0x86704f, bay: 0.48, post: 0.08 })), p.use("board", 0x9a805c), p.box(0, -0.18, -0.02, l, 0.17, 0.06, "lrfbt"); if (k < 2) for (const x of [-0.72, 0.72]) p.at(x, 0.18, 0.02, () => p.twaOval(0.5)); }); });
    } else if (a < 4) {
      const W = 2.36, H = D - 0.34; p.use("rubble", 0xb8ac92), p.foot(W, W, 0.5, 0.14, 1.12);
      p.sides(W, W, (l, k) => p.tkWall(l, H, { bands: B, open: a === 2 ? k === 0 ? [twaRD(0, 0.66, 1.26, { arch: "round", ring: twaRRing }), twaRW(0, 2.1, 0.32, 0.5, { arch: "round", sill: false, ring: twaRRing })] : [twaRW(0, 2.1, 0.32, 0.5, { arch: "round", sill: false, ring: twaRRing })] : k === 0 ? [twaRD(0, 0.68, 1.3, { arch: "round", ring: twaRRing }), ...twaRLights(0, 2.15, 2, 0.26, 0.56)] : twaRLights(0, 2.15, 2, 0.26, 0.56) }));
      if (a === 3) p.use("ashlar", 0xcdc2a8), p.sides(W, W, (l) => { for (const s of be) p.box(s * (l / 2 - 0.13), 0, 0.02, 0.26, H, 0.09, "lrf"); p.box(0, 1.72, 0.02, l, 0.1, 0.09, "ftu"); });
      p.at(0, H, 0, () => { p.sides(W, W, (l) => { p.use("ashlar", 0xcdc2a8), p.at(0, 0.02, 0, () => p.corbels(l + 0.12, 0.26, 0.28, { gap: 0.4, arches: a > 2 })); }), p.use(...B[0]), p.box(0, 0, 0, W - 0.02, 0.3, W - 0.02, "lrfb"), p.use("ashlar", 0xcdc2a8), p.box(0, 0.02, 0, 2.9, 0.28, 2.9, "lrfbu"); });
      p.at(0, D, 0, () => { twaRDeck(p, 2.88, 2.88), p.sides(2.9, 2.9, (l) => twaRTeeth(p, l, a, { n: 4 })); });
      p.sides(W, W, (l, k) => { if (k === 0) for (const s of be) p.at(s * 0.82, D - 0.46, 0.08, () => p.banner(0.36, 1.25, { tail: "square" })); if (k === 1) p.at(0, D - 0.46, 0.08, () => p.banner(0.6, 0.62, { tail: "square" })); });
    } else {
      // eight sides, as on the land walls of the capital
      const r = 1.38, n = 8, H = D - 0.24; p.tkBody(n, r, H, (l, k) => k === 0 ? [twaRD(0, 0.66, 1.3, { arch: "round", ring: twaRRing }), twaRW(0, 2.15, 0.34, 0.62, { arch: "round", sill: false, ring: twaRRing })] : k < 3 || k === 7 ? [twaRW(0, 2.15, 0.34, 0.62, { arch: "round", sill: false, ring: twaRRing })] : [], { bands: B, foot: [0.55, 0.12], trim: ["ashlar", 0xcdc2a8] });
      p.use("ashlar", 0xdcd4c2), p.tkRing(n, r, 1.86, 0.11, 0.07, { slope: 0.3 }), p.tkRing(n, r, H - 0.12, 0.36, 0.09, { under: true, slope: 0 });
      p.at(0, D, 0, () => { p.use("ashlar", 0xb5aa92), p.poly(Array.from({ length: n }, (_, i) => { const t = (i + 0.5) * di / n, q = 1.46 / Math.cos(Math.PI / n); return [Math.sin(t) * q, 0, Math.cos(t) * q]; }), [0, 1, 0]); p.use("brick", 0xa06a50, { vary: 0.03 }), p.at(0, 0.006, 0, () => p.poly(Array.from({ length: n }, (_, i) => { const t = (i + 0.5) * di / n, q = 1.02 / Math.cos(Math.PI / n); return [Math.sin(t) * q, 0, Math.cos(t) * q]; }), [0, 1, 0])), p.use("ashlar", 0xb8ab92, { vary: 0.05 }), p.at(0, 0.011, 0, () => p.poly(Array.from({ length: n }, (_, i) => { const t = (i + 0.5) * di / n, q = 0.86 / Math.cos(Math.PI / n); return [Math.sin(t) * q, 0, Math.cos(t) * q]; }), [0, 1, 0])); p.tkSides(n, 1.47, (l) => twaRTeeth(p, l + 0.02, a, { n: 2, t: 0.19, gap: 0.3 })); });
      p.tkSides(n, r, (l, k) => { if (k === 1 || k === 7) p.at(0, D - 0.40, 0.08, () => p.banner(0.42, 1.3, { tail: "square" })); if (k === 2) p.at(0, 1.5, 0.05, () => p.twaOval(0.62)); });
    }
    p.at(0, D, 0, () => { const c = a === 4 ? 0.9 : 1.12; p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(c, 0, c, () => p.quiver()), p.at(-c, 0, c, () => p.stones(6, 0.075)), p.at(c, 0, -c, () => p.brazier()), p.at(-c - 0.05, 0, -c - 0.05, () => p.flag(1.75, 1.0, { turn: -0.5 })); });
    a < 3 ? p.at(1.32, 0, 0.55, Mt, () => p.lean(-0.06, 0, () => p.ladder(a === 1 ? 3.3 : 2.3, 0.34))) : p.at(0.95, 0, 1.3, () => p.twaJars(2, 0.8)); p.height = 5.3;
  }
  function twaRKeep(p, o) {
    // the citadel: walls in bands, a row of great windows, a gate like an arch of triumph, turrets of eight sides
    const a = Math.max(3, o.age), D = 4.25, W = 4.24, H = D - 0.22, B = twaRBand(a), front = W / 2, L = ["ashlar", 0xdcd4c2];
    p.use(...B[0]), p.foot(W, W, 0.6, 0.18, 2.2); const big = (x, k = 1) => ({ ...twaRW(x, 2.42, 0.50 * k, 0.95 * k, { arch: "round", mullion: 1, sill: false, ring: twaRRing }), deep: 0.16 });
    p.sides(W, W, (l, k) => { p.tkWall(l, H, { bands: B, open: k === 0 ? [{ x: 0, y: 0, w: 1.12, h: 1.8, as: "none", deep: 0.2 }, big(-1.1), big(-0.37), big(0.37), big(1.1)] : k === 2 ? [big(-0.8), big(0.8)] : [big(-0.82), big(0), big(0.82), twaRW(-0.82, 1.05, 0.26, 0.42, { arch: "round", sill: false }), twaRW(0.82, 1.05, 0.26, 0.42, { arch: "round", sill: false })] }); p.use(...L), p.box(0, 2.18, 0.02, l - 0.7, 0.12, 0.12, "ftu"); if (a === 4 && k) for (const x of [-0.41, 0.41]) p.box(x, 0.4, 0.02, 0.14, 1.8, 0.07, "lrf"); p.at(0, H - 0.08, 0, () => p.twaCornice(l - 0.6, 0.18, 0.09, {})); });
    // the gate
    p.at(0, 0, front + 0.24, () => {
      p.use(...L), p.tkWall(2.0, 2.1, { bands: a === 3 ? [["ashlar", 0xd2c8b0, 9]] : [["ashlar", 0xdcd4c2, 9]], open: [twaRD(0, 1.0, 1.66, { arch: "round", leaves: 2, deep: 0.34, step: false, ring: ["ashlar", 0xe2dccb, { size: 0.13, hex2: 0xc6bba1 }] })] }); for (const s of be) p.quad([s * 1.0, 0, 0], [s * 1.0, 0, -0.4], [s * 1.0, 2.1, -0.4], [s * 1.0, 2.1, 0]);
      for (const x of [-0.82, 0.82]) p.at(x, 0, 0.09, () => { p.use(...L), p.column(1.86, 0.09, { head: "leaf" }); }); p.at(0, 1.86, 0.05, () => { p.use(...L), p.box(0, 0, 0, 2.06, 0.2, 0.26, "lrfbtu"), p.at(0, 0.17, 0.1, () => p.twaCornice(2.02, 0.12, 0.07, {})), p.at(0, 0.3, 0.02, () => p.twaPediment(2.0, a === 4 ? 0.42 : 0.34, { out: 0.14, over: 0.12, field: a === 4 ? ["plaster", 0xe2dccb, { dye: 0.8 }] : ["plaster", 0xc9b48e], mark: a === 4, teeth: false })); });
      p.use("ashlar", 0xb5aa92), p.box(0, 0, 0.14, 1.5, 0.07, 0.3, "lrft"); for (const s of be) p.at(s * 0.82, 1.62, 0.21, () => p.banner(0.3, 1.0, { tail: "square" }));
    });
    p.at(0, D, 0, () => { twaRDeck(p, W + 0.02, W + 0.02), p.sides(W + 0.14, W + 0.14, (l) => { twaRTeeth(p, l - 0.72, a, { n: 5 }); }); });
    // the four turrets; the two behind carry small vaults in the last age
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const r = 0.47, dome = a === 4 && t < 0 && !o.civic, h = dome ? D + 0.95 : D + 0.30; p.tkBody(8, r + 0.09, 1.9, () => [], { bands: B, cap: [0.10, 0.05], trim: L }), p.at(0, 1.9, 0, () => p.tkBody(8, r, h - 1.9, (l, k) => dome && k % 2 === 0 ? [twaRW(0, h - 1.9 - 0.72, 0.2, 0.42, { arch: "round", sill: false })] : !dome && k === (s > 0 ? 1 : 7) && t > 0 ? [{ x: 0, y: 1.2, w: 0.09, h: 0.42, as: "slit", deep: 0.08 }] : [], { bands: B, cap: [0.13, 0.08], trim: L }));
      p.at(0, h, 0, () => { if (dome) p.twaDome(r + 0.07, 0.46, { lead: true, ribs: 8 }), p.at(0, 0.44, 0, () => p.flag(1.0, 1.05, { turn: -0.5 })); else { p.use("ashlar", 0xb5aa92), p.poly(Array.from({ length: 8 }, (_, i) => { const q = (i + 0.5) * di / 8; return [Math.sin(q) * 0.5, -0.06, Math.cos(q) * 0.5]; }), [0, 1, 0]); p.tkSides(8, r + 0.02, (l, k) => { p.use("ashlar", 0xd2c8b0), k % 2 ? p.box(0, 0, -0.06, l, 0.16, 0.12, "lrfbt") : p.box(0, 0, -0.06, l, 0.06, 0.12, "fbt"); }); if (t < 0) p.at(0, -0.06, 0, () => p.flag(1.75, 1.1, { turn: -0.5 })); } });
    });
    p.sides(W, W, (l, k) => { if (k === 1 || k === 3) for (const s of be) p.at(s * 0.41, 2.12, 0.12, () => p.banner(0.4, 1.35, { tail: "square" })); });
    if (o.civic) p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); }), p.braziers = true;
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()), p.at(0.72, 0, 0.72, 0.3, () => p.crate(0.24)), p.at(-0.76, 0, 0.74, () => p.basket(0.13, 0x9a7f52)); }); p.height = o.civic ? 6.4 : 6.6;
  }
  // The courses of the land walls, and the wall itself w wide
  function twaRFaces(a) { const B = a === 1 ? [["mud", 0xc7b08c, 9]] : a === 2 ? [["rubble", 0xc6bba1, 1.02], ["brick", 0xa9694d, 0.14]] : a === 3 ? [["rubble", 0xc6bba1, 0.48], ["brick", 0xa9694d, 0.16]] : [["ashlar", 0xd2c8b0, 0.62], ["brick", 0xa5644a, 0.17]]; return B.map((b) => [b[0], b[1], b[2], { run: 1 }]); }
  function twaRBands(p, w, h, B, y0 = 0) { for (let y = 0, i = 0; y < h - 0.01; i++) { const b = B[i % B.length], e = Math.min(h, y + b[2]); e > y0 && (p.use(b[0], b[1], b[3]), p.quad([-w / 2, Math.max(y, y0), 0], [w / 2, Math.max(y, y0), 0], [w / 2, e, 0], [-w / 2, e, 0])), y = e; } }
  function twaRWall(p, o) {
    const a = o.age, D = 2.5, L = o.links, T = 0.878, B = twaRFaces(a), trim = a > 2 ? ["ashlar", 0xd2c8b0, { run: 1 }] : ["brick", 0xa9694d, { run: 1 }];
    p.at(0, D, 0, () => p.keep(() => { p.use("ashlar", 0xb5aa92, { run: 1, wear: 0.15 }), p.box(0, -0.05, 0, 1, 0.05, 1, "t"); if (!p.far) p.use("brick", 0xa67a60, { run: 1 }), p.box(0, -0.02, 0, 0.42, 0.026, 0.42, "t"); }));
    const face = (w) => { twaRBands(p, w, D - 0.02, B), p.use(...trim), p.box(0, D - 0.16, -0.02, w, 0.14, 0.13, "ftu"); };
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4;
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          const R = far ? 1.1 : 0.5; for (const s of be) { if (far) p.at(s * T / 2, 0, (R + T / 2) / 2, s * Mt, () => face(R - T / 2)), p.at(s * 0.5, D, (R + 0.5) / 2, s * Mt, () => twaRTeeth(p, R - 0.5, a, { n: 1, t: 0.13 })); }
          if (far) p.keep(() => { p.use("ashlar", 0xb5aa92, { run: 1 }), p.box(0, D - 0.05, (R + 0.5) / 2, 0.9, 0.05, R - 0.5, "t"); });
          for (const s of be) { const side = k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8); if (!(L & side)) continue; p.use(...B[0].slice(0, 2)), p.box(s * (T / 2 + 0.03), 0, T / 2 + 0.03, 0.06, D, 0.06, "lrf"); }
          return;
        }
        p.at(0, 0, T / 2, () => { face(1), p.use(...B[0].slice(0, 2)), p.box(0, 0, 0, 1, 0.46, 0.22, "f", 1, 0.02); if (o.v) p.use(...trim), p.box(0, 0, 0.02, 0.36, D - 0.06, 0.12, "lrf"); });
        p.at(0, D, T / 2 + 0.06, () => twaRTeeth(p, 1, a, { n: p.far ? 1 : 2, t: 0.15, gap: p.far ? 0.3 : 0.17, run: true }));
        if (o.v && (k === 0 || k === 1 || !(L & 3))) p.at(0, D - 0.22, T / 2 + 0.12, () => k % 2 ? p.at(0, -0.55, 0.0, () => p.twaOval(0.66)) : p.banner(0.42, 1.25, { tail: "square" }));
      });
    }
  }
  function twaRPalisade(p, o) {
    // the rampart of a marching camp: cut sods laid like bricks, on them a breast of crossed laths between square posts
    const D = 1.9, L = o.links, sod = 0.98; p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x9a805c, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); })); p.use("oak", 0x86704f); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.12, D - 0.05, 0.12, "lrfb");
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k]; p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x9a805c), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) p.at(s * 0.44, 0, 0.8, s * Mt, () => { p.use("turf", 0x858750), p.box(0, 0, 0, 0.6, sod, 0.1, "f"), p.use("board", 0x9a805c), p.box(0, sod, 0, 0.6, D - sod + 0.2, 0.05, "fbt"); }); }); return; }
        const n = p.far ? 1 : 5; for (let i = 0; i < n; i++) p.use("turf", i % 2 ? 0x7f8450 : 0x8d8a56), p.box(0, i * sod / n, 0.42 + 0.02, 1, sod / n - 0.015, 0.34 - i * 0.05 * 5 / n * 0.8, "ft"), p.use("soil", 0x7d6a50), n > 1 && p.box(0, (i + 1) * sod / n - 0.02, 0.42, 1, 0.03, 0.26 - i * 0.04, "f");
        p.use("turf", 0x8d8a56), p.box(0, sod - 0.04, 0.45, 1, 0.05, 0.2, "ft"); p.use("board", 0xa48a63); const m = p.far ? 2 : 4; for (let i = 0; i < m; i++) p.piece(), p.use("board", p.pick([0xa48a63, 0x967c58, 0xb0976f])), p.box(0, sod + i * (D - sod) / m, 0.45, 1, (D - sod) / m - 0.012, 0.05, "fb");
        p.use("oak", 0x86704f); for (const x of [-0.5, 0]) p.box(x + 0.055, sod - 0.05, 0.50, 0.11, D - sod + 0.5, 0.11, "lrfbt", 0.05, 0.05); p.box(0, D + 0.17, 0.47, 1, 0.06, 0.06, "fbtu"), p.box(0, D - 0.03, 0.49, 1, 0.07, 0.08, "ftu"); for (const x of [-0.25, 0.25]) p.beam([x - 0.2, D + 0.02, 0.47], [x + 0.2, D + 0.18, 0.47], 0.035, 0.035, false), p.beam([x + 0.2, D + 0.02, 0.475], [x - 0.2, D + 0.18, 0.475], 0.035, 0.035, false);
        if (o.v && k < 2) for (const x of [-0.22, 0.28]) p.at(x, 1.5, 0.50, () => p.twaOval(0.62));
      });
    }
  }
  function twaRGate(p, o) {
    // The way goes along z, one tile wide. 256 and 512: another gate stands at +x or -x and the two share one arch. The links are those of the first book.
    const a = o.age, L = o.links, D = 2.85, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, B = twaRFaces(a), body = B[0].slice(0, 2), trim = a > 2 ? ["ashlar", 0xdcd4c2] : ["brick", 0xa9694d];
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74;
    for (const s of be) if (!join(s)) {
      p.at(s * 0.74, 0, mid, s * Mt, () => twaRBands(p, deep, D, B)), p.at(s * 0.5, 0, mid, -s * Mt, () => { p.use(...body), p.quad([-deep / 2, 0, 0], [deep / 2, 0, 0], [deep / 2, D - 0.2, 0], [-deep / 2, D - 0.2, 0]); }), p.use(...body), p.box(s * 0.63, 0, mid, 0.3, 0.5, deep + 0.10, "lrfbt", 0.25, deep), p.use(...trim), p.box(s * 0.62, 1.48, mid, 0.29, 0.1, deep + 0.09, "lrfbtu");
    }
    const n = p.far ? 5 : 11, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; const q = Mt * f; return r ? [-0.5 + (1 - Math.cos(q)), 1.575 + 0.5 * Math.sin(q)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1), cx = (w1 - w0) / 2, w = w0 + w1, open = !(L & (s > 0 ? 4 : 8));
      // the piers in bands, the field over the arch, the ring of brick and stone
      for (const e of be) if (!join(e * s)) p.at(e * 0.62, 0, 0, () => twaRBands(p, 0.24, D, B)); p.use(...body); for (let i = 0; i < n; i++) { const A = C(i), E = C(i + 1); p.poly([[A[0], A[1], 0], [E[0], E[1], 0], [E[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [E[0], E[1], -deep / 2 - 0.02], [E[0], E[1], 0], [A[0], A[1], 0]); }
      for (let i = 0; i < n; i++) { const A = C(i), E = C(i + 1), k = 1.34, f = (q) => l && r ? [q[0], q[1] + 0.17] : [q[0] * (join((q[0] > 0 ? 1 : -1) * s) ? 1 : k), 1.575 + (q[1] - 1.575) * k]; i % 2 ? p.use("ashlar", 0xdcd4c2) : p.use("brick", 0xa9694d), p.quad([A[0], A[1], 0.03], [E[0], E[1], 0.03], [...f(E), 0.03], [...f(A), 0.03]); }
      p.use(...trim), p.box(cx, D - 0.50, 0.03, w, 0.10, 0.12, "lrftu"), p.at(cx, D - 0.15, 0, () => a > 2 ? p.twaCornice(w - 0.02, 0.15, 0.09, { hex: 0xdcd4c2 }) : (p.box(0, 0, 0.04, w + 0.04, 0.14, 0.16, "lrftu")));
      if (open) { p.at(cx, D, 0.10, () => twaRTeeth(p, w + (!l && !r ? 0.06 : 0), a, { n: !l && !r ? 3 : 2, t: 0.18, gap: 0.22 })); if (!l) p.at(-0.62, 1.46, 0.09, () => p.banner(0.22, 0.95, { tail: "square" })); if (!r) p.at(0.62, 1.46, 0.09, () => p.banner(0.22, 0.95, { tail: "square" })); }
    });
    p.at((X(1) - X(-1)) / 2, D, mid, () => p.keep(() => { p.use("ashlar", 0xb5aa92, { wear: 0.15 }), p.box(0, -0.05, 0, X(1) + X(-1), 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.80, D, mid, s * Mt, () => { twaRTeeth(p, deep - 0.1, a, { n: 2, t: 0.16 }), p.at(0, -0.25, -0.02, () => p.banner(0.5, 1.3, { tail: "square" })); });
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use("board", 0xe2dccb, { dye: 0.9 }), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.45, 0.012], [-0.3, 1.45, 0.012], [0, 0, 1.45, 0.6]), p.use("gilt", 0x9a7a3c); for (const y of [0.3, 0.72, 1.14]) for (const x of [-0.18, 0.0, 0.18]) p.box(x, y, 0.016, 0.05, 0.05, 0.02, "lrftu"); }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...body), p.box(0, 0, 0.9, 0.878, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.5, 0, 0.92, s * Mt, () => twaRTeeth(p, 0.36, a, { n: 1, t: 0.13 })); }); else p.use(...body), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), E = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= E[0]) return Math.min(A[1], E[1]) + 0.05; } return 2.0; };
      q.use("iron", 0x4a4640); for (let i = 0; i < 6; i++) { const x = -0.42 + i * 0.168; q.box(x, 0.0, 0, 0.055, y(x), 0.055, "lrfb"); } for (let j = 0; j < 5; j++) q.box(0, 0.2 + j * 0.36, 0, 0.99, 0.05, 0.07, "fbtu");
    });
    p.height = 3.8;
  }
  function twaRLookout(p, o) {
    // the watch tower of the frontier: a square shaft, a gallery on beams, a low roof on posts, a torch on a long arm
    const a = o.age, D = 3.3, B = twaRBand(a), w = 1.42, tile = a === 1 ? twaRReed : twaRTile[[0, 0, 1, 2][a - 1]]; p.use(...(a < 3 ? ["rubble", 0xb8ac92] : B[0])), p.foot(w, w, 0.4, 0.12, 0.001);
    p.sides(w, w, (l, k) => p.tkWall(l, D - 0.22, { bands: B, open: k === 0 ? [twaRA(a, twaRD(0, 0.6, 1.2, { step: false })), twaRA(a, twaRW(0, 2.0, 0.28, 0.42, { sill: false }))] : k === 1 ? [twaRA(a, twaRW(0, 2.0, 0.28, 0.42, { sill: false }))] : [] })); if (a > 2) p.use("ashlar", 0xd2c8b0), p.box(0, 1.68, 0, w + 0.1, 0.09, w + 0.1, "lrfbtu");
    p.use("oak", 0x7d6345); for (const x of [-0.6, 0, 0.6]) p.box(x, D - 0.22, 0, 0.11, 0.17, 1.84, "lrfbu"), p.box(0, D - 0.36, x, 1.84, 0.15, 0.11, "lrfbu");
    p.at(0, D, 0, () => {
      twaDeck(p, 1.8, 1.8, true), p.sides(1.8, 1.8, (l, k) => { p.at(0, 0, -0.05, () => p.tkRail(l, 0.44, { style: "cross", hex: 0x86704f, bay: 0.45, post: 0.07 })); if (k < 2) p.at(0, 0.16, 0.0, () => p.twaOval(0.5)); });
      p.use("oak", 0x7d6345); for (const s of be) for (const t of be) p.box(s * 0.62, 0, t * 0.62, 0.12, 1.22, 0.12, "lrfb"); p.sides(1.24, 1.24, (l) => p.box(0, 1.12, 0, l + 0.1, 0.11, 0.11, "fbtu")); p.use(...tile), p.at(0, 1.22, 0, () => { a === 1 ? p.thatch(1.3, 1.3, { rise: 0.72, hex: 0xab9b70, hip: true, eave: 0.2, thick: 0.11 }) : p.tkRoof(1.3, 1.3, { skirt: 1, style: "pan", rise: 0.42, eave: 0.2, curve: 0, lift: 0, ridgeHigh: 0.07, ridgeWide: 0.10, rafters: false }), p.at(0, a === 1 ? 0.8 : 0.42, 0, () => p.flag(0.8, 0.7, { kind: "pennon" })); });
      p.use("oak", 0x86704f), p.beam([0.55, 0.40, 0.7], [1.0, 0.62, 1.35], 0.05), p.at(1.0, 0.62, 1.35, () => { p.use("iron", twIron), p.turn([[0.03, 0], [0.08, 0.08], [0.09, 0.16]], 7, { cap: false }), p.use("ember", 0x5a2a18), p.at(0, 0.10, 0, () => p.turn([[0.07, 0], [0.03, 0.08], [0, 0.12]], 6)); });
    });
    p.at(-0.45, 0, 0.92, () => p.lean(-0.09, 0, () => p.ladder(2.2, 0.32))), p.at(0.86, 0, 0.5, () => p.twaJars(2, 0.8)); p.height = 5.1;
  }
  twBook("rome", { tower: twaRTower, keep: twaRKeep, wall: twaRWall, palisade: twaRPalisade, gate: twaRGate, lookout: twaRLookout });
