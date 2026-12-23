  // ===== The Saffron Court: green kaftans with bands of gold letters, wide sashes, quilted coats, mirror plates, turbaned helms =====
  // What the tailors of Dune and of Spain both know. Every piece takes the pen first.
  // The curved sheath of the south, hung from two rings on the left hip
  function knScabbardCurved(p, len) {
    p.on(knB.hips, knB.thighL, 0.45), p.at(21.4, 101, -1, 0.74, 0, 0.10, () => { const L = (t) => [0, 4 - len * t, -9 * t * t], T = [0, 0.3, 0.6, 0.85, 1]; p.use("leather", 0x4a2a1c), p.tube(T.map(L), [[1.1, 2.6], [1.0, 2.5], [0.9, 2.3], [0.8, 2.0], [0.4, 0.8]], { seg: 5 }), p.use("gild", knPot.gold); for (const [a, b] of [[0, 0.08], [0.34, 0.39], [0.84, 1.02]]) p.tube([L(a), L((a + b) / 2), L(b)], [[1.4, 2.9], [1.4, 2.9], [1.0, 1.8]], { seg: 5 }); });
    p.use("leather", knPot.dark).on(knB.hips), p.far || p.tube([[14, 105, 8], [20, 102, 3], [21.6, 99, -4]], [[0.9, 0.4]], { seg: 4 });
  }
  var knSouth = {
    // Strips of pattern in the realm's cell of borders (03y, "lanes"), top and bottom in shares of the cell
    lanes: { text: [0.018, 0.182], vine: [0.207, 0.373], star: [0.402, 0.598], wide: [0.633, 0.787], edge: [0.822, 0.982] },
    // Pattern along a line: at(q, t, o) is a point, q along it, t across it. The pattern repeats reps times
    ribbon(p, row, lane, reps, cols, at, { flip = false, across = 1 } = {}) {
      const [a, b] = knSouth.lanes[lane];
      for (let i = 0; i < reps; i++) p.grid(cols, across, (s, t, o) => { at((i + s) / reps, t, o), o.u = (3.01 + 0.98 * s) / 4, o.v = (row + knMix(b, a, t)) / 8; }, { flip });
    },
    // A patterned band round an arm or a leg, t0 to t1 along it
    cuff(p, k, leg, t0, t1, off, row, lane, seg = 9) {
      const from = p.U.length; p.use("arms", 1, 1), knLimb(p, k, leg, t0, t1, off, { seg, step: 1 });
      let wide = 0.01, tall = 0.01; const [a, b] = knSouth.lanes[lane];
      for (let i = from; i < p.U.length; i += 2) wide = Math.max(wide, p.U[i]), tall = Math.max(tall, p.U[i + 1]);
      for (let i = from; i < p.U.length; i += 2) p.U[i] = (3.01 + 0.98 * p.U[i] / wide) / 4, p.U[i + 1] = (row + knMix(a, b, p.U[i + 1] / tall)) / 8;
    },
    // A strip sewn on a coat from y1 down to y0; turn(y) is where round the body it runs
    seam(p, hem, row, lane, turn, y1, y0, { wide = 5, out = 0.9, plain = null } = {}) {
      const s = knSewn(p, hem); if (!s) return;
      const reps = Math.max(1, Math.round((y1 - y0) / (wide * 5.6))), cols = Math.max(2, Math.round((y1 - y0) / reps / (p.far ? 11 : 5.5))), at = (q, t, o) => { const y = knMix(y1, y0, q); s.at(turn(y) + (t - 0.5) * wide / (y > 100 ? 17 : 21), y, out, o); };
      p.on(knSkirtBone), plain ? p.use(...plain) : p.use("arms", 1, 1);
      s.lift(() => plain ? p.grid(cols * reps, 1, at) : knSouth.ribbon(p, row, lane, reps, cols, at));
    },
    // A patterned band along a hem
    hem(p, hem, row, lane, { wide = 7, low = 0, out = 0.9 } = {}) {
      const s = knSewn(p, hem); if (!s) return;
      const reps = Math.max(1, Math.round(s.cols / (p.far ? 2 : 4))), cols = Math.round(s.cols / reps), all = cols * reps, whole = Math.abs(s.A[1] - s.A[0] - knTau) < 0.01;
      p.on(knSkirtBone).use("arms", 1, 1), s.lift(() => knSouth.ribbon(p, row, lane, reps, cols, (q, t, o) => s.at(s.A[0] + (s.A[1] - s.A[0]) * (q > 0.9999 ? 0.99999 : all === s.cols || !whole ? q : Math.round(q * all) / all), knMix(s.Y[0] + low, s.Y[0] + low + wide, t), out, o)));
    },
    // A point on the clothed body, off cm out: the shape of all belts
    skin(th, y, off, o, flare = 5) {
      const w = knWaist(Math.max(y, 98)), sn = Math.sin(th), cs = Math.cos(th), d = Math.max(0, 106 - y) / 46, r = off + flare * Math.pow(d, 0.9) * (1 + 0.18 * Math.abs(sn)), S = (v) => y > 98 ? Math.sign(v) * Math.pow(Math.abs(v), 0.89) : v;
      return o.x = (w[0] + r) * S(sn), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs), o;
    },
    // A wide sash wound several times round the waist, knotted at one side, with two fringed ends
    sash(p, { a = ["wool", 1, 1], b = null, off = 4.3, y0 = 96, y1 = 108.5, side = -1, ends = knSeated ? 0 : 1, len = 27, lean = 0 /* closer to the body behind, where no apron is */ } = {}) {
      const n = b ? 4 : 3, wrap = (from, to, rolls) => p.on(knSkirtBone).grid(p.seg(18, 7), p.far ? 1 : rolls * 3, (s, t, o) => { const th = Math.PI + knTau * s, y = knMix(from, to, t), f = Math.abs(Math.sin(Math.PI * rolls * t)); knSouth.skin(th, y + 0.9 * Math.sin(th * 2 + from), off - (lean ? lean * knStep(0.35, -0.65, Math.cos(th)) + 3.4 * knStep(0.82, 1, t) : 0) + (p.far ? 0.8 : 0.2 + 0.9 * f) + 0.25 * Math.sin(th * 7 + y), o), o.shade = p.far ? 1 : 0.70 + 0.36 * f; });
      p.use(...a), wrap(y0, b ? knMix(y0, y1, 0.62) : y1, b ? 2 : n), b && (p.use(...b), wrap(knMix(y0, y1, 0.58), y1, 2));
      if (!ends) return;
      p.use(...a), p.on(knB.hips, knB.belly, 0.3), p.ball(side * 9, (y0 + y1) / 2, 12.6 + off, 3.4, 3.6, 2.4, 7, 5);
      p.on(knB.front), p.with({ flutter: 0 }, () => { for (const d of [0, 1]) p.use(...(d && b || a)), p.tube([[side * (9 + d * 2.4), y0 + 5, 14 + off], [side * (10 + d * 4), y0 - 8, 15.6 + off], [side * (10.4 + d * 5.4), y0 - len + d * 6, 17.4 + off]], [[2.0, 0.7], [2.7, 0.5], [3.4, 0.4]], { seg: 4 }), p.far || (p.use("plume", knPot.cream), p.tube([[side * (10.4 + d * 5.4), y0 - len + d * 6 + 0.6, 17.4 + off], [side * (10.6 + d * 5.8), y0 - len + d * 6 - 4, 17.8 + off]], [[3.3, 0.45], [3.6, 0.3]], { seg: 4, cap: "" })); });
    },
    // Small things a man carries at his belt. side 1 is his left
    gourd(p, side = -1, hex = 0xa8783c) {
      p.on(knB.hips, side > 0 ? knB.thighL : knB.thighR, 0.35), p.at(side * 19.5, 89, -9.5, -0.12, 0, -side * 0.12, () => { p.use("bone", hex), p.loft([[-9.5, 1.4, 1.4], [-7, 5.4, 5.4], [-2.4, 6.7, 6.7], [2, 4.6, 4.6], [4.4, 2.7, 2.7], [7.4, 3.7, 3.7], [10.4, 2.4, 2.4], [12.4, 1.3, 1.3]], { seg: 9, smooth: 2, cap: "tb" }), p.use("leather", knPot.dark), p.tube([[0, 12, 0], [0, 15, 0]], 1.5, { seg: 5 }), p.far || (p.tube(Array.from({ length: 9 }, (_, i) => [Math.sin(i / 8 * knTau) * 2.9, 4.4, Math.cos(i / 8 * knTau) * 2.9]), 0.5, { seg: 4, cap: "" }), p.tube([[2.4, 4.6, 0], [-side * 1, 13, 3], [-side * 3, 17, 5]], 0.5, { seg: 4 })); });
    },
    // A bag of striped wool on a strap: bread, dates, a spare shirt
    satchel(p, side = 1, { a = ["wool", 0x8a6a44, 0], b = ["wool", knPot.cream, 0], off = 3.6, strap = knPot.leather } = {}) {
      p.on(knB.hips, side > 0 ? knB.thighL : knB.thighR, 0.35), p.at(side * (17.4 + off), 91, -7.5, 0, side * 1.05, 0, () => {
        const bag = (y, w, d) => [y, w, d, d]; p.use(...a), p.loft([bag(-11, 7.4, 1.8), bag(-8, 8.6, 3.2), bag(0, 8.8, 3.4), bag(6, 8.2, 2.4), bag(9, 7.6, 1.2)], { seg: 10, square: 3, cap: "tb" });
        p.use(...b), p.loft([bag(-6.4, 9.0, 3.6), bag(-3.8, 9.1, 3.7)], { seg: 10, square: 3 }), p.far || (p.loft([bag(-1.4, 9.1, 3.7), bag(0, 9.1, 3.7)], { seg: 10, square: 3 }), p.use("leather", knPot.dark), p.box(0, 4.6, 3.1, 15.6, 8.6, 1.2), p.use("plume", a[1], a[2]), [-7, 0, 7].forEach((x) => p.tube([[x, -10, 0], [x, -16, 0]], [1.0, 1.4], { seg: 5 })));
      });
      knStrap(p, -side, { hex: strap, off, wide: 1.4 });
    },
    // Short javelins in a case that hangs across the back: only the points look over the shoulder
    darts(p, { n = 4, hex = 0x7a4a2a, dye = 1, trim = knPot.brass } = {}) {
      p.on(knB.chest), p.at(1.6, 119, -18.6, -0.05, 0, 0.40, () => {
        p.use("leather", hex), p.loft([[-41, 1.8, 1.6], [-38, 3.6, 3.0], [-14, 4.8, 3.9], [14, 5.6, 4.4]], { seg: 10, cap: "b", thick: 0.7 }), p.use("wool", 1, dye), p.loft([[3, 5.9, 4.7], [12, 6.1, 4.9]], { seg: 10 }), p.use("brass", trim), p.loft([[13.2, 6.1, 4.9], [15, 6.2, 5.0]], { seg: 10, thick: 0.4 }), p.far || p.loft([[-41.6, 2.0, 1.8], [-37, 4.2, 3.5]], { seg: 9, cap: "b" });
        knDartFan(p, { n, from: 12, high: 54, step: 4.6 });
      });
      knStrap(p, -1, { hex: knPot.dark });
    },
    // A band laid on the body of a beast from (0, y, z): a(-1..1) gives the direction. Things hang from it: hung(x, y, z, i)
    collar(p, f, bone, y, z, { reach = 1.25, drop = 0.4, off = 1.6, wide = 2.4, use = ["wool", 1, 1], n = 7, hung = null } = {}) {
      const at = (q) => { const a = q * reach, d = -drop * Math.cos(a), l = Math.hypot(1, d), r = knSurf(f, 0, y, z, Math.sin(a) / l, d / l, Math.cos(a) / l, 90) + off; return [Math.sin(a) / l * r, y + d / l * r, z + Math.cos(a) / l * r]; };
      p.on(bone).use(...use), p.tube(Array.from({ length: p.far ? 7 : 17 }, (_, i, m) => at(i / (p.far ? 6 : 16) * 2 - 1)), [[1.1, wide]], { seg: 5, up: [0, 0, 1] });
      if (hung) for (let i = 0; i < n; i++) hung(...at((i + 0.5) / n * 2 - 1), i);
    },
    // A tassel hanging from a point
    tassel(p, x, y, z, { len = 11, r = 2.2, use = ["plume", 1, 1], flutter = 0.05 } = {}) { p.use(...use), p.with({ flutter }, () => p.loft([[y - len, r, r, r, z, x], [y - len * 0.3, r * 0.78, r * 0.78, r * 0.78, z, x], [y, r * 0.3, r * 0.3, r * 0.3, z, x]], { seg: 6 })); },
  };
  {
    const P = knPot, S = knSouth, ROW = 2, saffron = 0xb18432, sand = 0xbe9c62, clay = 0x8f6248, camelhair = 0x9c7440, soot = 0x3a332e, ivory = 0xcfbd90, yellow = 0xa8762e;
    const pale = ["wool", ivory, 0], team = ["wool", 1, 1], deep = ["wool", 0.72, 1], gold = ["wool", saffron, 0], tan = ["wool", sand, 0];

    // ----- On the head -----
    // How far a turban stands from the axis at the height y
    const bulge = (y, w, h) => { const T = [[166.2, 10.3], [167.6, 12.1], [170.6, 13.9], [174, 13.7], [177, 11.9], [179.4, 9.0]], q = 166.2 + (y - 166.2) / h; let i = 0; while (i < 4 && T[i + 1][0] < q) i++; const a = T[i], b = T[i + 1], r = knMix(a[1], b[1], knClamp((q - a[0]) / (b[0] - a[0]))); return 10.3 + (r - 10.3) * w; };
    // A wound turban: a body with slanting folds, broad turns that cross over the brow, a cap that looks out on top
    // wide and high: its size. cap: [cloth, colour, dye] or null for a helmet. tail: an end down the back. jewel: a brooch with feathers
    function turban(p, { a = pale, b = team, cap = gold, wide = 1, high = 1, turns = 3, tail = 1, jewel = 0, low = 0, open = 0 } = {}) {
      p.on(4), cap ||= open ? null : a;
      const R = (y) => bulge(y, wide, high), y0 = 166.2 - low, ys = [0, 1.4, 4.2, 7.6, 10.6, 13.2].map((d) => y0 + d * high);
      p.use(...a), p.loft(ys.map((y) => [y, R(y + low), R(y + low) + 0.9, R(y + low) + 1.7, 0]), { seg: 18, smooth: 2, fold: (th, t, y) => 0.75 * Math.abs(Math.sin(th * 4.5 + y * 0.55)) - 0.5, shade: (th, t, y) => 0.76 + 0.30 * Math.abs(Math.sin(th * 4.5 + y * 0.55)) });
      const top = R(ys[5] + low); p.loft([[ys[5] - 0.3, top + 0.6, top + 1.5, top + 2.3, 0], [ys[5] + 0.9 * high, 7, 7.6, 8.2, -0.2]], { seg: 14 }); // closed between the outer turn and the cap
      // The turns lie one over the other, each on its own slant
      for (let i = 0; i < turns; i++) {
        const turn = [2.35, -2.35, 0.2, 1.4][i], lean = [3.3, 3.3, 2.2, 3.4][i] * high, mid = y0 + [5.8, 5.6, 9.4, 4.8][i] * high, w = [4.6, 4.6, 4.0, 3.4][i] * high;
        p.use(...(i % 2 ? a : b)), p.grid(p.seg(18, 9), p.far ? 1 : 4, (s, t, o) => { const th = s * knTau + Math.PI, y = Math.min(ys[5] - 0.7, mid + lean * Math.cos(th - turn) + (t - 0.5) * w), h = Math.sin(Math.PI * (p.far ? 0.5 : t)), r = R(y + low) - (p.far ? 0 : 0.7) + 2.2 * h + i * 0.15; o.x = Math.sin(th) * r, o.y = y, o.z = Math.cos(th) * (r + (Math.cos(th) > 0 ? 0.9 : 1.7)), o.shade = 0.74 + 0.30 * h; });
      }
      cap && (p.use(...cap), p.loft([[y0 + 10.4 * high, 9.4, 10, 10.6, 0], [y0 + 13.6 * high, 8.4, 9, 9.6, -0.2], [y0 + 16.2 * high, 5.4, 5.8, 6.4, -0.4], [y0 + 17.4 * high, 1.0, 1.0, 1.2, -0.5]], { seg: 12, smooth: 2, cap: "t", fold: (th) => 0.32 * Math.abs(Math.sin(th * 5)) }));
      tail && p.with({ flutter: 0.045 }, () => p.on((x, y) => [3, 4, knStep(146, 164, y)]).use(...b).tube([[4.6, 169, -12.4], [6.6, 160, -15.6], [6.2, 148, -17.4], [7, 133, -18.4]], [[2.2, 0.8], [2.8, 0.7], [3.1, 0.6], [3.6, 0.45]], { seg: 4, up: [0, 0, 1] }));
      if (jewel) p.on(4).use("gild", P.gold), p.ball(0, y0 + 6 * high, R(170) + 2.4, 2.2, 3.0, 1.2, 8, 5), p.use("lacquer", 0x1c5c3a), p.ball(0, y0 + 6 * high, R(170) + 3.4, 1.0, 1.4, 0.7, 6, 4), knFeather(p, 0, y0 + 7.4 * high, R(170) + 1.4, jewel === 2 ? P.white : 1, jewel === 2 ? 0 : 1, 25), jewel > 0 && knFeather(p, 1.8, y0 + 7 * high, R(170) + 1.0, jewel === 2 ? 1 : P.white, jewel === 2 ? 1 : 0, 19);
    }
    // The cloth of the desert: over the shoulders, round the neck and, if he likes, over mouth and nose
    function cowl(p, { use = team, veil = 0, low = 139 } = {}) {
      p.use(...use).on((x, y) => y < 152 ? [2, 3, knStep(142, 152, y)] : [3, 4, knStep(152, 159, y)]);
      const top = veil ? 162 : 154.5;
      p.loft([[low, 20.6, 14.0, 15.0, -1.0], [low + 4, 20.2, 14.6, 15.6, -1.0], [147, 16.0, 13.6, 14.4, -0.9], [151, 12.6, 12.6, 13.0, -0.6], [154.6, 10.9, 11.6, 12.4, -0.1], ...(veil ? [[159, 10.0, 11.0, 12.0, 0.3], [top, 9.5, 10.6, 11.7, 0.4]] : [])], { seg: 16, smooth: 2, fold: (th, t, y) => 1.0 * Math.sin(y * 0.95 + Math.sin(th) * 2.0 + Math.cos(th) * 1.2) * (y < 156 ? 1 : 0.35) + 0.4 * Math.sin(th * 7), shade: (th, t, y) => 0.88 + 0.16 * Math.sin(y * 0.95 + Math.sin(th) * 2.0 + Math.cos(th) * 1.2) });
    }
    // A pointed helm: fluted bowl, engraved gold round the brow, a nose guard that slides, ear plates, a horse tail at the point
    // wrap: a small turban round it. mail: 1 a curtain to the shoulders, 2 one that leaves only the eyes. tuft: a horse tail. feather: two of them in a tube
    function helm(p, { hex = P.steel, trim = P.gold, wrap = null, mail = 1, tuft = 0, feather = 0, nose = 1, tall = 1 } = {}) {
      if (mail) {
        p.use("mail", hex === P.iron ? P.darkmail : P.mail).on((x, y) => y < 152 ? [2, 3, knStep(143, 152, y) * 0.8] : [3, 4, knStep(151, 159, y)]);
        const rag = (th, t, y) => Math.sin(th * 7) * 0.5 * (1 - t);
        p.loft([[139.5, 20.6, 14.6, 16.2, -1], [146.4, 17.0, 12.8, 14.2, -1], [151, 11.6, 10.8, 11.8, -0.7], [155, 9.7, 9.9, 10.8, 0]], { seg: 16, thick: 0.6, fold: rag });
        mail > 1 ? p.loft([[155, 9.7, 9.9, 10.8, 0], [161.8, 9.8, 10.9, 11.3, 0.2]], { seg: 14, thick: 0.6 }) : 0;
        p.loft([[mail > 1 ? 161.8 : 155, 9.7, mail > 1 ? 10.4 : 9.4, 11, 0], [168.4, 9.9, 10.6, 11.5, 0]], { arc: mail > 1 ? [0.86, knTau - 0.86] : [0.62, knTau - 0.62], seg: 14, thick: 0.6 });
        trim && !p.far && (p.use("mail", P.latten).on((x, y) => [2, 3, 0.1]), p.loft([[138.6, 21.1, 15.0, 16.6, -1], [141.2, 20.2, 14.6, 16.2, -1]], { seg: 16, fold: rag }));
      }
      p.on(4).use("steel", hex);
      const h = 6 * (tall - 1), flute = (th, t, y) => 0.30 * Math.sin(th * 11 + (y - 170) * 0.16) * knStep(169, 173, y) * knStep(194, 184, y);
      p.loft([[167, 10.4, 11.5, 12.0, 0], [171, 10.3, 11.4, 11.9, 0], [176, 9.2, 10.2, 10.7, 0], [181 + h * 0.4, 7.0, 7.7, 8.1, 0], [186 + h * 0.7, 4.3, 4.7, 4.9, 0], [191 + h, 2.0, 2.1, 2.2, 0], [197 + h, 0.8, 0.8, 0.8, 0], [203 + h, 0.25, 0.25, 0.25, 0]], { seg: 18, smooth: 2, fold: flute });
      if (trim) p.use("gild", trim), p.loft([[166.4, 10.8, 12.0, 12.5, 0], [170.8, 10.9, 12.0, 12.5, 0]], { seg: 16, thick: 0.4 }), p.far || p.loft([[184.6 + h * 0.6, 5.5, 5.9, 6.2, 0], [186.6 + h * 0.7, 4.7, 5.0, 5.3, 0]], { seg: 12, thick: 0.4 }), p.ball(0, 194 + h, 0, 2.1, 1.9, 2.1, 7, 5);
      if (nose) p.use(trim ? "gild" : "steel", trim || hex), p.tube([[0, 175, 11.6], [0, 168, 12.8], [0, 160.4, 13.3]], [[0.9, 0.4], [1.0, 0.45], [1.5, 0.45]], { seg: 5 }), p.far || (p.ball(0, 176, 11.6, 2.1, 2.5, 0.7, 7, 4), p.ball(0, 160.6, 13.3, 2.0, 1.3, 0.5, 7, 4));
      if (!wrap && mail < 2) p.use("steel", hex), xe.forEach((k) => p.grid(4, 4, (s, t, o) => { const a = k * (1.24 + (s - 0.5) * 0.86 * Math.sqrt(1 - t * 0.86)), y = 167.4 - 13 * t; o.x = Math.sin(a) * (10.7 + 0.5 * t), o.y = y, o.z = Math.cos(a) * (11.2 + 0.3 * t) + 0.3; }, { thick: 0.5, flip: k > 0 }));
      wrap && turban(p, { ...wrap, cap: null, open: 1, tail: 1, wide: 0.72, high: 0.80, turns: 2 });
      if (tuft) p.on(25), p.use("gild", P.gold), p.tube([[0, 196 + h, 0], [0, 200 + h, 0]], 1.3, { seg: 6 }), p.use("plume", 1, 1), p.with({ flutter: 0.06 }, () => { for (let i = 0; i < (p.far ? 4 : 9); i++) { const a = i / (p.far ? 4 : 9) * knTau + 0.4, sn = Math.sin(a), cs = Math.cos(a) - 0.35; p.tube([[0, 200 + h, 0], [sn * 3.4, 203 + h, cs * 3.4], [sn * 6.4, 197 + h, cs * 6.8], [sn * 7.4, 186 + h, cs * 8.4]], [[1.0, 1.0], [2.0, 1.4], [2.4, 1.3], [0.5, 0.4]], { seg: 5, cap: "" }); } });
      if (feather) for (const k of xe) p.on(4).use("gild", P.gold), p.tube([[k * 6.4, 172, 9.6], [k * 6.8, 179, 9.8]], 0.8, { seg: 5 }), knFeather(p, k * 6.8, 178, 9.4, k > 0 ? 1 : feather, k > 0 ? 1 : 0, 27);
    }
    // A skullcap with a patterned rim
    function skullcap(p, { use = team } = {}) { p.on(4).use(...use), p.loft([[166.8, 9.9, 10.5, 11.5, 0], [172.4, 9.6, 10.3, 11.1, 0], [177.4, 6.9, 7.3, 8.1, 0], [180, 1.8, 1.8, 2.2, 0]], { seg: 14, smooth: 2, cap: "t", fold: (th) => 0.16 * Math.sin(th * 10) }), p.use("arms", 1, 1), S.ribbon(p, ROW, "vine", 2, p.seg(8, 4), (q, t, o) => { const a = q * knTau + Math.PI; o.x = Math.sin(a) * 10.4, o.y = 166.4 + t * 4.4, o.z = Math.cos(a) * (Math.cos(a) > 0 ? 11 : 12); }); }
    // A woman's scarf: round the face, folded under the chin and thrown over one shoulder
    function veil(p, { use = team, trim = "vine", row = ROW } = {}) {
      const wave = (th, t, y) => 0.6 * Math.sin(y * 0.7 + Math.sin(th) * 2.4 + Math.cos(th)) * knStep(166, 150, y) + 0.35 * Math.sin(th * 6 + y * 0.1);
      p.use(...use).on((x, y) => y < 152 ? [2, 3, knStep(140, 152, y)] : [3, 4, knStep(151, 159, y)]);
      p.on((x, y) => y > 148 ? knCowlBone(x, y) : [2, x > 0 ? knB.armL : knB.armR, 0.78 * knSmooth(8, 21, Math.abs(x)) * knSmooth(150, 141, y)]).loft([...[[138.4, 17.8, 19.2, 3.4], [141.4, 17.4, 18.6, 3.9], [144.4, 16.4, 17.4, 4.2], [147.4, 15.0, 16.0, 4.0]].map(([y, f, b, e]) => [y, knShoulderAt(y) + e, f, b, -1.2]), [150.6, 13.4, 12.6, 14.0, -0.7], [153, 11.4, 11.5, 12.9, -0.2], [155.6, 10.4, 11.0, 12.4, 0]], { seg: 19, smooth: 2, square: 2.2, fold: wave, thick: 0.5 }), p.on((x, y) => [3, 4, knStep(151, 159, y)]);
      p.loft([[153.8, 10.0, 10.6, 12.0, 0], [160, 10.6, 11.4, 12.4, 0], [166, 10.9, 11.6, 12.6, -0.1], [172.4, 10.6, 11.4, 12.4, -0.2]], { arc: [0.70, knTau - 0.70], seg: 14, thick: 0.6, fold: wave });
      p.loft([[170.6, 11.1, 12.0, 13.0, -0.2], [172.6, 10.9, 11.8, 12.7, -0.2], [176.4, 9.0, 9.8, 11.0, -0.5], [179.8, 5.4, 5.9, 7.2, -0.9], [181.2, 1.2, 1.3, 1.8, -1.2]], { seg: 14, smooth: 2, cap: "t", fold: (th) => 0.3 * Math.sin(th * 5) });
      trim && (p.on(4).use("arms", 1, 1), S.ribbon(p, row, trim, 1, p.seg(12, 6), (q, t, o) => { const a = (q - 0.5) * 2.5; o.x = Math.sin(a) * 11.0, o.y = 170.4 + t * 3.2 - Math.cos(a) * 0.4, o.z = Math.cos(a) * 12.0 - 0.2; }));
      p.on(2, 3, 0.2).use(...use), p.with({ flutter: 0.02 }, () => p.tube([[-9, 151.6, 9], [-1, 147.4, 15.4], [9, 146, 15.2], [16.6, 146.4, 5], [16.6, 142, -9], [15.4, 131, -19.0], [13.0, 119, -20.2], [14.6, 107, -20.8]], [[1.4, 1.0], [3.2, 1.3], [4.0, 1.3], [4.4, 1.3], [4.4, 1.1], [4.2, 0.9], [3.6, 0.7], [1.9, 0.4]], { seg: 6, up: [0, 0.5, 1] }));
    }
    // The broad hat of palm leaf over a cloth
    function palmhat(p, { cloth = team } = {}) {
      p.on((x, y) => y > 152 ? [3, 4, knStep(150, 162, y)] : knCowlBone(x, y)).use(...cloth), p.loft([[143.4, knShoulderAt(143.4) + 2.2, 12, 16.4, -1.2], [146.6, knShoulderAt(146.6) + 2.5, 11.4, 15.8, -1.1], [149.8, 16.0, 10.8, 15.8, -0.9], [153, 12.6, 9.9, 13.9, -0.6], [161, 10.4, 9.6, 12.2, -0.2], [168.6, 10.2, 10.8, 12.0, 0]], { arc: [0.84, knTau - 0.84], seg: 13, thick: 0.6, fold: (th, t) => Math.sin(th * 8) * 0.5 * (1.2 - t) });
      p.on(4).use("straw", 0xb8954e), p.loft([[168.4, 19.6, 18.6, 20.4, 0], [169.2, 19.7, 18.7, 20.5, 0], [171.6, 11.6, 12.2, 12.8, 0], [173.4, 9.8, 10.4, 11, 0], [180, 6.8, 7.2, 7.6, 0], [185, 2.6, 2.6, 2.8, 0], [186, 0.6, 0.6, 0.6, 0]], { seg: 18, cap: "t", thick: 0.6, fold: (th, t) => t < 0.3 ? Math.sin(th * 3 + 1) * 0.9 : 0 }), p.use(...cloth), p.loft([[172.2, 10.7, 11.3, 11.9, 0], [175, 9.8, 10.3, 10.9, 0]], { seg: 14, thick: 0.4 });
    }

    // ----- On the body -----
    // Slippers and boots of the colour one wants: the cobbler of the realm has only one leather
    function feet(p, hex, q) { const s = knCobbler[p.foot ?? ROW], h = s.hex; s.hex = hex; try { knFeet(p, hex, q); } finally { s.hex = h; } }
    // Wide trousers gathered below the knee. bare: naked shins and slippers
    function legs(p, o, { use = pale, bag = 2.8, boot = 0x7c4a28, bare = 0, high = 1.3 } = {}) {
      // The width of the trousers sits at the knee: higher up they would come through the skirts when he strides
      const end = bare ? 1.36 : high + 0.04, wide = (t) => 0.4 + bag * knStep(bare ? 0.2 : 0.55, bare ? 0.7 : 1.0, t) * knStep(end, end - 0.24, t);
      p.use(...use); for (const k of xe) knLimb(p, k, true, 0.02, end, wide, { seg: 10, folds: 0.4, seed: k * 2 });
      knRump(p, 1);
      bare && (p.use("skin", o.skin), xe.forEach((k) => knLimb(p, k, true, 1.2, 2.0, 0.1, { seg: 8 }))), feet(p, boot, { high: bare ? 1.88 : high });
      bare || p.far || (p.use("leather", 0x5a3420), xe.forEach((k) => knLimb(p, k, true, high - 0.05, high + 0.08, 2.3, { seg: 9, step: 0.1 })));
    }
    // The kaftan: crossed over the breast, a band of stars down its edge, letters on the upper arm.
    // arm "long", "half" or "none"; robe: [cloth, colour, dye, hem] a longer one under it; edge, tiraz and foot name lanes of pattern
    function kaftan(p, o, { use = team, hem = 46, off = 1.5, flare = 8, arm = "long", robe = null, edge = "star", tiraz = "text", foot = null, cross = 1, shirt = pale, folds = 1, blouse = 1.3, neck = null } = {}) {
      robe && (p.use(robe[0], robe[1], robe[2]), knCoat(p, { hem: robe[3], top: 126, off: 0.5, flare: flare - 0.8, under: hem, folds: 1, seed: o.v + 2 }));
      const quilt = use[0] === "quilt", s = arm === "long" ? 1.2 : 2.0;
      if (arm !== "long") p.use(...shirt), knSleeves(p, ...shirt, 0.9, { from: arm === "none" ? -0.14 : 0.8, to: 1.9, folds: 0.6, bag: 0.9 });
      if (arm !== "none") p.use(...use), knSleeves(p, ...use, s, { to: arm === "long" ? 1.86 : 1.0, folds: quilt ? 0.3 : 0.6, bag: 0.6 });
      p.use(...use), knCoat(p, { hem, off, flare, folds: quilt ? folds * 0.45 : folds, blouse, seed: o.v });
      const turn = (y) => cross ? knMix(0.50, -0.46, knStep(150, 108, y)) : 0;
      edge && S.seam(p, hem, ROW, edge, turn, 149.6, hem + 0.6, { wide: p.far ? 5.4 : 4.6 });
      foot && S.hem(p, hem, ROW, foot, { wide: p.far ? 7.4 : 6.4 });
      if (tiraz && arm !== "none") for (const k of xe) S.cuff(p, k, false, 0.40, 0.64, s + 1.1, ROW, tiraz);
      // The collar stands a little
      p.use(...(neck || (use[2] ? pale : team))), p.on(knTorsoBone), p.loft([[148.6, 11.4, 7.8, 9.1, -1.5], [152.6, 9.1, 8.1, 9.2, -1.0], [155.8, 8.3, 8.2, 8.8, -0.4]], { seg: 13, thick: 0.6 });
    }
    // A coat worn over the shoulders and open down the front, its edges patterned
    function open(p, { use = team, hem = 70, off = 4.2, gap = 0.42, flare = 6.5, edge = "star", foot = null, seed = 1, short = 0 } = {}) {
      p.use(...use), knCoat(p, { hem, off, flare, folds: 0.8, arc: [gap, knTau - gap], thick: 0.7, seed });
      edge && xe.forEach((k) => S.seam(p, hem, ROW, edge, (y) => k * (gap + 0.13), 149, hem + 0.5, { wide: 4.2, out: 0.8 })), foot && S.hem(p, hem, ROW, foot, { wide: 6, out: 0.8 });
      if (short) p.use(...use), knSleeves(p, ...use, 3.0, { to: short, folds: 0.5, bag: 0.4 });
    }
    // Mail with a border of brass rings
    function mail(p, o, { hem = 76, hex = P.mail, off = 2.4, arm = 0.98, flare = 4.6, brass = 1 } = {}) {
      p.use("mail", hex), knSleeves(p, "mail", hex, 0, 2.2, { to: arm, folds: 0.3 }), p.use("mail", hex), knCoat(p, { hem, off, flare, folds: 0.4, seed: o.v });
      if (brass) knHemBand(p, hem, off, { mat: "mail", hex: P.latten, dye: 0, wide: 4 }), xe.forEach((k) => (p.use("mail", P.latten), knLimb(p, k, false, arm - 0.10, arm + 0.02, 2.9, { seg: 9 })));
    }
    // Rows of small plates from the breast to the hip, edged with gold
    function plates(p, o, { hex = P.steel, off = 3.6, top = 124, hem = 80, trim = P.gold, flare = 4.4, belly = null } = {}) {
      p.use("lames", hex), knCoat(p, { hem, top, off, flare, folds: 0.12, square: 2.3, seed: o.v });
      if (belly) p.on(knSkirtBone).use("lames", belly), knGirdle(p, 109, 116, off + 0.4);
      trim && (p.use("gild", trim), knGirdle(p, top - 1.4, top + 1, off + 0.7), knGirdle(p, hem - 0.4, hem + 2, off + 0.8, { hem, flare }));
    }
    // A shield of steel on breast and back, with a gold ring, held by crossed straps. small: four little ones round it
    function mirror(p, { off = 2.6, R = 11.4, y = 127, hex = P.bright, trim = P.gold, straps = 1, small = 1, back = 1 } = {}) {
      straps && xe.forEach((k) => knStrap(p, k, { hex: P.dark, off: off + 0.6, wide: 1.5 }));
      const w = knWaist(y);
      const disc = (x, yy, r, f, m, c, lift, dome) => { const o = S.skin((f > 0 ? 0 : Math.PI) + f * Math.asin(knClamp(x / (w[0] + off))), yy, off + 0.9 + lift, {}), bend = 0.011, tip = x * 0.028; p.use(m, c).grid(p.seg(16, 8), p.far ? 2 : 5, (s, t, q) => { const a = -s * knTau * f, e = 1 - t, u = Math.cos(a) * r * e, v = Math.sin(a) * r * e; q.x = x + u, q.y = yy + v, q.z = o.z + f * (dome * (1 - e * e) - bend * u * u - u * tip); }, { flip: true }); p.use("gild", trim), p.tube(Array.from({ length: p.far ? 9 : 21 }, (_, i, l) => { const a = i / (p.far ? 8 : 20) * knTau, u = Math.cos(a) * r, v = Math.sin(a) * r; return [x + u, yy + v, o.z - f * (bend * u * u + u * tip)]; }), [[1.0, 0.9]], { seg: 5, cap: "", up: [0, 0, f] }); };
      p.on(knTorsoBone);
      for (const f of back ? [1, -1] : [1]) {
        disc(0, y, R, f, "steel", hex, 0, 2.4);
        const z = S.skin(f > 0 ? 0 : Math.PI, y, off + 2.6, {}).z;
        p.use("gild", trim), p.far || p.tube(Array.from({ length: 17 }, (_, i) => { const a = i / 16 * knTau; return [Math.cos(a) * R * 0.62, y + Math.sin(a) * R * 0.62, z + f * 0.5]; }), 0.45, { seg: 4, cap: "" }), p.ball(0, y, z + f * 0.7, 3.2, 3.2, 1.3, 9, 5);
        if (small && !p.far) for (const k of xe) disc(k * 11.6, y - 12.5, 4.6, f, "steel", hex, 0.2, 1.0);
      }
    }
    // The four mirrors: curved plates on breast, back and flanks, engraved and edged with gold
    function four(p, { off = 3.2, hex = P.bright, trim = P.gold, y0 = 106.5, y1 = 139 } = {}) {
      const plate = (mid, half, lo, hi, cut) => {
        const at = (s, t, more, o) => { const c = Math.abs(s * 2 - 1), y = knMix(lo + (cut ? 1.6 * c * c : 0), hi - (cut ? 3.4 * Math.exp(-(((s - 0.5) / 0.22) ** 2)) : 1.6 * c ** 4), t); return S.skin(mid + (s * 2 - 1) * half * (cut ? 1 - 0.20 * knStep(0.72, 1, t) : 1), y, off + more + 0.8 * Math.sin(Math.PI * t), o); };
        p.on(knTorsoBone).use("steel", hex), p.grid(p.seg(8, 4), p.far ? 3 : 6, (s, t, o) => at(s, t, 0, o), { thick: 1.0 });
        const m = p.far ? 3 : 7, L = [], put = (s, t) => { const o = at(s, t, 0.25, {}); L.push([o.x, o.y, o.z]); };
        for (let i = 0; i < m; i++) put(i / m, 0); for (let i = 0; i < m; i++) put(1, i / m); for (let i = 0; i < m; i++) put(1 - i / m, 1); for (let i = 0; i <= m; i++) put(0, 1 - i / m);
        p.use("gild", trim), p.tube(L, [[0.95, 0.95]], { seg: 5, cap: "" });
        if (p.far) { if (cut) { const o = at(0.5, 0.46, 0.8, {}); p.ball(o.x, o.y, o.z, 4.6, 5.4, 1.4, 7, 4); } return; }
        // A panel inside the edge and a flower in the middle
        for (const [a, b, c, d] of [[0.14, 0.12, 0.86, 0.12], [0.86, 0.12, 0.86, 0.80], [0.86, 0.80, 0.14, 0.80], [0.14, 0.80, 0.14, 0.12]]) p.tube(Array.from({ length: 7 }, (_, i) => { const o = at(knMix(a, c, i / 6), knMix(b, d, i / 6), 0.25, {}); return [o.x, o.y, o.z]; }), 0.4, { seg: 4, cap: "" });
        const R = cut ? 6 : 4; for (let i = 0; i < 8; i++) { const a = i / 8 * knTau, o = at(0.5 + Math.cos(a) * R * 0.62 / (half * 38), 0.46 + Math.sin(a) * R * 0.62 / (hi - lo), 0.5, {}); p.ball(o.x, o.y, o.z, R * 0.24, R * 0.24, R * 0.24, 6, 4); } const o = at(0.5, 0.46, 0.7, {}); p.ball(o.x, o.y, o.z, R * 0.42, R * 0.42, R * 0.42, 8, 5);
      };
      plate(0, 0.70, y0, y1, 1), plate(Math.PI, 0.70, y0, y1, 1), xe.forEach((k) => plate(k * Math.PI / 2, 0.44, y0 + 0.6, y1 - 13, 0));
      p.use("leather", P.dark).on(2); for (const k of xe) p.tube([[k * 9.4, 137, 15.4], [k * 11.4, 147, 9], [k * 11, 150.8, -1], [k * 11, 146, -10], [k * 9.6, 137, -15.4]], [[1.8, 0.6]], { seg: 4, up: [0, 0, 1] });
    }
    // Forearm guards with a pointed elbow
    function guards(p, { hex = P.steel, trim = P.gold, only = 0 } = {}) { for (const k of xe) { if (only && only !== k) continue; p.use("steel", hex), knLimb(p, k, false, 1.12, 1.92, (t) => 2.6 - 0.5 * knStep(1.3, 1.9, t), { seg: 10, thick: 0.5 }), trim && (p.use("gild", trim), knLimb(p, k, false, 1.84, 1.94, 2.8, { seg: 10 }), knLimb(p, k, false, 1.10, 1.18, 3.1, { seg: 10 })); } }
    // Shoulder plates of three lames
    function shoulders(p, { hex = P.steel, trim = P.gold, mat = "lames" } = {}) { for (const k of xe) { for (let i = 0; i < 3; i++) p.use(mat, hex), knLimb(p, k, false, i ? 0.04 + i * 0.16 : -0.14, 0.26 + i * 0.17, 4.0 - i * 0.35, { seg: 10, step: 0.14, thick: 0.6 }); trim && (p.use("gild", trim), knLimb(p, k, false, 0.56, 0.61, 3.9, { seg: 10 })); } }
    // The curved dagger in the sash, right before the belly
    function jambiya(p, off = 5.4) { p.on(knB.hips, knB.belly, 0.4), p.at(3.4, 104, 12.6 + off, 0, 0, -0.30, () => { p.use("leather", 0x5a2f1c), p.tube([[0, 3, 0], [0, -6, 0.2], [2.4, -12, 0], [7.6, -14.6, -0.8]], [[2.2, 1.1], [2.0, 1.0], [1.6, 0.9], [0.9, 0.7]], { seg: 6 }), p.use("gild", P.gold), p.tube([[0, 3, 0], [0, 5.4, 0]], [[2.6, 1.3]], { seg: 6 }), p.tube([[5.4, -13.8, -0.4], [8.4, -14.8, -0.9]], [[1.6, 1.0], [0.8, 0.7]], { seg: 5 }), p.use("bone", 0x8a6a42), p.tube([[0, 5, 0], [0, 9, 0.4], [0, 13, 0.4]], [[1.1, 1.0], [1.0, 0.9], [2.4, 1.3]], { seg: 6 }); }); }
    // Sabre at the left hip, in a green sheath with gold mounts
    // On a horse it hangs as all swords of riders do (knSeatGear, 04yh)
    let seatSheath = null;
    function sheath(p, len = 62) { (knSeated ? seatSheath ??= knSeatGear(knScabbardCurved, [knB.hips, knH.skirt, 0.6], () => [21.5, 101, -3, 0.98, -0.30, 0]) : knScabbardCurved)(p, len); }
    // The cloak of the desert: wool with a hood that hangs down the back, a tassel at its point
    function burnous(p, o, { use = team, hem = 46, wide = 22, hood = pale, border = 1 } = {}) {
      knCape(p, { mat: use[0], hex: use[1], dye: use[2], hem, wide, realm: o.r, border });
      p.use(...hood).on((x, y) => [2, 3, knStep(148, 157, y) * 0.3]);
      p.loft([[117, 0.9, 0.8, 0.8, -23.6], [123, 3.4, 2.0, 2.2, -23.0], [131, 7.6, 3.4, 4.9, -21.8], [139, 11.2, 5.0, 6.4, -19.0], [146, 13.6, 7.6, 7.6, -14.4], [149.4, 13.6, 8.4, 8.8, -11.4], [152.2, 13.0, 8.6, 7.0, -8.4]], { seg: 13, smooth: 2, fold: (th, t) => Math.sin(th * 5 + 1) * 0.5 * t }), p.far || S.tassel(p, 0, 118, -23.8, { len: 9, r: 1.6, use: hood[2] ? ["plume", ivory, 0] : ["plume", 1, 1] });
    }
    // A broad scarf over one shoulder, its ends hanging before and behind
    function shawl(p, { use = team, off = 3.6 } = {}) { knSash(p, { mat: use[0], hex: use[1], dye: use[2], off, wide: 6.4, tail: 0 }); }

    // ----- Shields: bossed steel and hide, bound with brass, tassels at the rim -----
    const rings = (p, R, list) => list.forEach(([a, b, mat, hex, dye, lift = 0.5]) => p.on(22).use(mat, hex, dye).grid(p.far ? 12 : 24, 1, (s, t, o) => { const th = -s * knTau, q = knMix(b, a, t); o.x = Math.cos(th) * R * q, o.y = Math.sin(th) * R * q, o.z = 9.5 - 5 * q * q + lift; }, { flip: true }));
    const bosses = (p, R, q = 0.52, r = 2.7) => { p.on(22).use("gild", P.gold); for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) p.ball(x * R * q * 0.72, y * R * q * 0.72, 9.5 - 5 * q * q + 0.6, r, r, 1.7, 7, 4); };
    const fringe = (p, R, n = 3) => { p.on(22); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.52; S.tassel(p, Math.cos(a) * R, Math.sin(a) * R + 1, 4.4, { len: 10, r: 2.0 }); } };
    // What the man himself sees of it: a cushion in the colour of his house, stitched to the wood
    const lining = (p, rx, ry, z, bend, y0 = 0) => {
      const at = (a, q, up, o) => { const x = Math.cos(a) * rx * q, y = Math.sin(a) * ry * q; o.x = x, o.y = y0 + y, o.z = z - (bend.length ? bend[0] * x * x : bend * (x * x + y * y)) - up; return o; };
      p.on(22).use("quilt", 1, 1), p.grid(p.far ? 10 : 18, p.far ? 1 : 3, (s, t, o) => { const q = 1 - t; at(-s * knTau, q, 1.2 * (1 - q ** 4), o); }, { flip: false });
      if (p.far) return; p.use("brass", P.brass); for (let i = 0; i < 8; i++) { const o = at((i + 0.5) / 8 * knTau, 1.04, 0.1, {}); p.ball(o.x, o.y, o.z, 1.1, 1.1, 0.7, 5, 3); }
    };
    const round = {
      // hide, painted with letters round the crescent
      hide(p, c, r) { knShield.round(p, c, r, { R: 31, rim: "leather", rimHex: 0x8a5a30, boss: 0 }), bosses(p, 31, 0.98, 1.9), lining(p, 25, 25, 8.0, 5 / 961), fringe(p, 31, 1); },
      // steel with a dyed field and gold rings
      steel(p, c, r) { knShield.round(p, c, r, { R: 32, rim: "brass", rimHex: P.gold, boss: 0 }), rings(p, 32, [[0.70, 0.98, "steel", P.steel, 0], [0.66, 0.71, "gild", P.gold, 0, 0.7], [0.0, 0.26, "steel", P.steel, 0, 0.5], [0.25, 0.30, "gild", P.gold, 0, 0.8]]), bosses(p, 32, 0.84, 2.6), p.on(22).use("gild", P.gold), p.ball(0, 0, 10, 4.2, 4.2, 3.4, 10, 5), lining(p, 26, 26, 8.0, 5 / 1024), fringe(p, 32, 3); },
      // the small one of light troops: hammered steel, a dyed ring
      small(p, c, r) { p.on(22).use("steel", P.steel), p.grid(p.far ? 10 : 20, 3, (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t), R = 17.5; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 7.8 - 3.2 * q * q; }, { thick: 0.8, flip: true, back: ["leather", 0x6a4a2c, 0] }), p.use("wool", 1, 1), p.grid(p.far ? 10 : 20, 1, (s, t, o) => { const a = -s * knTau, q = 0.90 - 0.36 * t, R = 17.5; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 8.5 - 3.2 * q * q; }, { flip: true }), p.use("brass", P.brass), p.tube(Array.from({ length: p.far ? 11 : 21 }, (_, i, l) => { const a = i / (p.far ? 10 : 20) * knTau; return [Math.cos(a) * 17.5, Math.sin(a) * 17.5, 4.6]; }), [[0.9, 1.1]], { seg: 5, cap: "", up: [0, 0, 1] }), knBoss(p, 7.8, 5.0, P.brass), S.tassel(p, 0, -16.6, 4.6, { len: 8, r: 1.7 }); },
      // the tall one of the guard, pointed below
      tall(p, c, r) { knShieldPlate(p, { h: 104, up: 42, width: (t) => 27.5 * Math.pow(Math.max(0, Math.sin(Math.min(1, t * 1.5 + 0.02) * Math.PI * 0.5)), 0.74) * (t > 0.74 ? Math.sqrt(Math.max(0, 1 - ((t - 0.74) / 0.275) ** 2)) : 1) + 0.5, curve: 0.0105, realm: r, picture: 1, rim: "brass", rimHex: P.gold }), p.on(22).use("gild", P.gold); for (const [x, y] of [[0, 34], [-17, 22], [17, 22], [0, -46]]) p.ball(x, y, 6.6 - 0.0105 * x * x, 2.3, 2.3, 1.5, 7, 4); lining(p, 20, 40, 4.3, [0.0105], -6); },
    };

    S.veil = veil, S.lining = lining, S.rings = rings, S.bosses = bosses, S.feet = feet;

    // ----- Weapons -----
    // Broad at the end and hollow behind; a cross guard with drooping ends, a hooked grip
    function saber(p, c, { s = 1, tail = 1 } = {}) {
      p.on(21).use("steel", P.edge), p.blade([[5, 2.0, 0.65, 0], [24 * s, 2.1, 0.6, -0.6], [44 * s, 2.3, 0.55, -3.2], [60 * s, 2.7, 0.5, -7.2], [72 * s, 2.9, 0.45, -11.6], [82 * s, 1.9, 0.35, -16.6], [90 * s, 0.15, 0.1, -21.6]]);
      p.use("gild", P.gold), p.tube([[0, 6.4, -8.6], [0, 5.2, -5], [0, 5.2, 0], [0, 5.2, 5], [0, 6.4, 8.6]], [[1.2, 1.2], [0.9, 0.9], [1.4, 1.4], [0.9, 0.9], [1.2, 1.2]], { seg: 5 }), p.tube([[0, 2, 0], [0, 9.6, 0]], [[1.2, 1.5], [0.8, 0.5]], { seg: 5 });
      p.use("leather", 0x2a1a14), p.tube([[0, 4, 0], [0, -4, 0.4], [0, -8, 2.0]], [[1.2, 1.6], [1.2, 1.5], [1.4, 1.8]], { seg: 6 }), p.use("gild", P.gold), p.tube([[0, -7.4, 1.6], [0, -9.6, 3.2]], [[1.6, 2.0], [1.3, 1.6]], { seg: 6 });
      tail && S.tassel(p, 0, -9.4, 3.4, { len: 6, r: 1.3 });
    }
    // The crescent axe: a wide thin blade with horns, gold where it meets the haft
    function tabar(p, c, { haft = 1, big = 1 } = {}) {
      p.on(21), knHaft(p, -16 * haft, 55 * haft, 1.45, 0x6a4024), p.use("gild", P.gold), p.tube([[0, 42 * haft, 0], [0, 54 * haft, 0]], 2.3, { seg: 7 }), p.tube([[0, 55 * haft, 0], [0, 61 * haft, 0]], [1.9, 0.3], { seg: 6 });
      p.at(0, 48 * haft, 0, 0, -Math.PI / 2, 0, () => p.scaled(big, big, 1, () => { p.use("steel", P.steel), p.slab([[-3, 3], [3, 2.8], [7, 6], [9, 12], [9, 18], [14, 15.4], [18, 8.6], [19.4, 0], [18, -8.6], [14, -15.4], [9, -18], [9, -12], [7, -6], [3, -2.8], [-3, -3]], 0, 1.5), p.use("steel", P.edge), p.slab([[9, 18.6], [15.2, 15.6], [19.6, 8.8], [21, 0], [19.6, -8.8], [15.2, -15.6], [9, -18.6], [13.4, -13], [16.6, -7.4], [17.6, 0], [16.6, 7.4], [13.4, 13]], 0, 0.8), p.use("steel", P.iron), p.box(-5.6, 0, 0, 6, 5, 3.4), p.use("gild", P.gold), p.ball(8.4, 0, 0, 2.8, 2.8, 1.3, 7, 4); }));
      p.use("leather", 0x3a2418), p.tube([[0, -12, 0], [0, 6, 0]], [[1.7, 1.9]], { seg: 6 });
    }
    // The gurz of the heroes: a ribbed head of steel as big as a man's own, eight gilded wings, a point on top
    function gurz(p, c, o) {
      p.on(21), knHaft(p, -42, 80, 1.8, 0x4a2c1c), knButt(p, -42), p.use("gild", P.gold); for (const y of [30, 56]) p.tube([[0, y, 0], [0, y + 4, 0]], 2.5, { seg: 7 });
      p.use("steel", P.steel), p.loft([[74, 2.6, 2.6], [77, 5.6, 5.6], [83, 9.4, 9.4], [90, 10.4, 10.4], [97, 8.8, 8.8], [103, 5.4, 5.4], [107, 2.6, 2.6], [115, 0.2, 0.2]], { seg: 14, smooth: 2, cap: "b", fold: (th, t, y) => 0.7 * Math.abs(Math.sin(th * 4)) * knStep(75, 84, y) * knStep(106, 97, y) });
      p.use("gild", P.gold); for (let i = 0; i < 8; i++) p.at(0, 0, 0, 0, i / 8 * knTau, 0, () => p.slab([[8.4, 80], [12.6, 84], [13.8, 90], [12.4, 96], [7.6, 102], [8.6, 90]], 0, 1.3));
      p.tube([[0, 74, 0], [0, 78.4, 0]], [3.2, 6.2], { seg: 9 }), p.tube([[0, 102.6, 0], [0, 105.4, 0]], [6.0, 4.2], { seg: 9 }), p.use("leather", 0x2a1a14), p.tube([[0, -18, 0], [0, 12, 0]], [[2.0, 2.2]], { seg: 6 }), knTassel(p, 70);
    }
    // A spear with a leaf of steel, a gold ball and a tuft of green hair
    function spear(p, c, o) { knWeapon.spear(p, c, { leaf: 1.15, pennon: o?.far || 0, realm: o?.r }), p.on(21).use("gild", P.gold), p.ball(0, 107, 0, 2.6, 2.4, 2.6, 7, 5), o?.far || knTassel(p, 105); }
    function pike(p, c) { knWeapon.pike(p, c), p.on(21).use("gild", P.gold), p.ball(0, 222, 0, 2.6, 2.6, 2.6, 7, 5), knTassel(p, 220); }
    // The staff of the wise: a crescent on a gold ball
    function moonstaff(p, c, r = 8, b = 62) { knWeapon.staff(p, c, { b }), p.on(21).use("gild", P.gold), p.ball(0, b + 1, 0, 2.8, 2.8, 2.8, 8, 5), p.tube(Array.from({ length: 13 }, (_, i) => { const a = 0.55 + i / 12 * 5.2; return [0, b + 4 + r + Math.cos(a) * r, Math.sin(a) * r]; }), Array.from({ length: 13 }, (_, i) => 0.5 + 1.0 * Math.sin(Math.PI * (i + 0.5) / 13)), { seg: 5 }); }

    // ----- Beasts -----
    // The armour of a Mamluk horse: rows of small plates on quilted green, each sheet edged with a woven band, tassels below
    function barding(p, { breed, row }) {
      knHorsePen(p, breed);
      const B = knBody(breed, p.far).f, f = B.trunk, sheets = [[-66, -33, 2.25], [24, 51, 2.15]], lay = (z0, z1, L, s, t, off, o) => knOver(f, knMix(z0, z1, t), knMix(-L, L, s), off, o);
      p.on(knClothBone), knFacing(p, B, () => { for (const [z0, z1, L] of sheets) {
        p.use("quilt", 1, 1), p.grid(p.seg(20, 10), p.far ? 2 : 4, (s, t, o) => lay(z0, z1, L + 0.12, s, t, 1.5, o), { thick: p.far ? 0 : 0.6 });
        p.use("lames", P.steel), p.grid(p.seg(20, 10), p.far ? 2 : 4, (s, t, o) => lay(z0 + 3, z1 - 3, L - 0.16, s, t, 2.5, o), { thick: p.far ? 0 : 0.6 });
        for (const e of [0, 1]) p.use("arms", 1, 1), S.ribbon(p, row, "vine", 2, p.far ? 1 : 3, (q, t, o) => lay(z0, z1, L, e ? 1 - 0.032 * (1 - t) : 0.032 * (1 - t), e ? 1 - q : q, 3.2, o));
      } });
      for (const [z0, z1, L] of sheets) for (const e of [0, 1]) for (let i = 0; i < (p.far ? 2 : 4); i++) { const o = lay(z0, z1, L + 0.12, e, (i + 0.5) / (p.far ? 2 : 4), 2.0, {}); S.tassel(p, o.x, o.y + 1, o.z, { len: 8, r: 1.7 }); }
      p.use("gild", P.gold); for (const k of xe) for (const z of [-50, 36]) { const o = lay(z, z, 1.2, k > 0 ? 1 : 0, 0, 3.4, {}); p.ball(o.x, o.y, o.z, 1.4, 3.8, 3.8, 8, 5); }
    }
    // The driver of the elephant: green coat, white sash and trousers, a turban like the others
    knMahout = function (p) {
      const y = 226, z = 62, on = p.on; p.on(knH.fore, knH.neck, 0.5);
      p.on = function () { return this; };
      try {
        p.use(...team), p.loft([[y - 4, 17, 15, 16, z], [y + 4, 16.4, 13, 14.6, z], [y + 14, 13.6, 10.4, 11.6, z], [y + 26, 14.4, 10.2, 11.2, z - 1], [y + 38, 17.0, 10.8, 11.4, z - 2], [y + 47, 17.4, 10.0, 10.6, z - 2], [y + 53, 13.4, 8.4, 9.2, z - 2], [y + 57, 7.4, 6.8, 7.4, z - 1.6]], { seg: 16, smooth: 2, cap: "t", fold: (th, t, q) => 0.5 * Math.sin(th * 7 + q * 0.1) * (q < y + 16 ? 1.6 : 0.7) });
        p.use(...pale), p.loft([[y + 9, 14.8, 11.8, 13, z], [y + 12.4, 15.2, 12.2, 13.4, z], [y + 16, 14.4, 11.4, 12.4, z]], { seg: 14, fold: (th, t) => 0.5 * Math.sin(th * 3 + t * 9) });
        for (const k of xe) {
          p.use(...pale), p.tube([[k * 9, y + 6, z + 3], [k * 24, y - 1, z + 7], [k * 37, y - 16, z + 4], [k * 40, y - 30, z - 1]], [[9.0, 9.0], [9.4, 9.4], [8.0, 8.0], [5.4, 5.4]], { seg: 8 }), p.use("leather", 0x7c4a28), p.tube([[k * 40, y - 28, z - 1], [k * 42, y - 50, z - 6]], [[5.0, 5.0], [3.4, 3.4]], { seg: 7 }), p.tube([[k * 42, y - 51, z - 10], [k * 42.6, y - 53, z + 2], [k * 43, y - 51, z + 9]], [[3.4, 3], [3.2, 2.2], [0.8, 0.8]], { seg: 6 });
          const A = [[k * 14.6, y + 50.5, z - 2], [k * 19.4, y + 45, z - 1.4], [k * 22.6, y + 34, z + 1.6], [k * 21.6, y + 25, z + 10], [k * 16.8, y + 23, z + 19]]; p.use(...team), p.tube(A, [[4.6, 4.6], [6.4, 6.4], [6.0, 6.0], [5.4, 5.4], [4.8, 4.8]], { seg: 8 }), p.use(...gold), p.tube([A[3], A[4]].map((q, i) => q.map((v, j) => knMix(A[3][j], A[4][j], 0.72 + i * 0.36))), [[5.2, 5.2]], { seg: 8 }), p.use("skin", 0x7a4c30), p.tube([A[4], [k * 11.6, y + 22.6, z + 28]], [[3.2, 3.2], [2.6, 2.6]], { seg: 7 }), p.ball(k * 10.8, y + 22.6, z + 30, 3.4, 3.8, 3.8, 7, 5);
        }
        p.use("skin", 0x7a4c30), p.tube([[0, y + 55, z - 1.4], [0, y + 66, z]], [5, 4.8], { seg: 8, cap: "" }), p.ball(0, y + 71, z + 1.4, 7.4, 10, 8.8, 12, 9), p.ball(0, y + 70, z + 10.4, 1.4, 2.4, 1.8, 6, 4), p.use("hair", 0x15100d), p.ball(0, y + 64, z + 6.4, 5.0, 4.6, 4.0, 8, 5), p.ball(0, y + 67.4, z + 9.6, 3.4, 0.9, 1.2, 7, 4);
        p.at(0, y + 74 - 166, z, 0, 0, 0, () => turban(p, { ...W.light, tail: 0 }));
        p.use("wood", P.ash), p.tube([[-10.8, y + 8, z + 32], [-10.8, y + 48, z + 29]], 1.1, { seg: 5 }), p.use("gild", P.gold), p.tube([[-10.8, y + 47, z + 29], [-10.8, y + 56, z + 28]], [1.6, 0.2], { seg: 5 }), p.tube([[-10.8, y + 48, z + 29], [-10.8, y + 52, z + 34], [-10.8, y + 48, z + 37]], [1.0, 0.9, 0.2], { seg: 5 });
      } finally { p.on = on; }
    };
    // The tower: turned posts, panels woven with stars and crescents, letters along the rail, tassels all round, two pennants
    knHowdah = function (p, realm) {
      const Y = 236, Z = -14, W1 = 37, D = 44, pole = [[1, 1], [1, -1], [-1, 1], [-1, -1]], at = [knH.fore, knH.hind, 0.5];
      p.on(...at).use("wool", 1, 0.85); for (const x of [-26, 26]) p.tube([[x, Y - 5, Z - D - 4], [x, Y - 4, Z], [x, Y - 5, Z + D + 4]], [[9, 6]], { seg: 8, up: [0, 1, 0] });
      p.use("wood", 0x5a3420), p.box(0, Y + 2, Z, W1 * 2 + 6, 5, D * 2 + 6); for (const [x, z] of pole) p.loft([[Y + 2, 3.2, 3.2, 3.2, Z + z * D, x * W1], [Y + 16, 2.4, 2.4, 2.4, Z + z * D, x * W1], [Y + 24, 3.6, 3.6, 3.6, Z + z * D, x * W1], [Y + 32, 2.4, 2.4, 2.4, Z + z * D, x * W1], [Y + 48, 3.0, 3.0, 3.0, Z + z * D, x * W1]], { seg: 7, cap: "t" });
      const face = (w, fn) => { // one board, seen from its own front
        p.use("arms", 1, 1), p.grid(p.far ? 2 : 6, p.far ? 1 : 3, (s, t, o) => { o.x = knMix(-w, w, s), o.y = knMix(6, 36, t), o.z = 0.8, o.u = (7 + knMix(0.02, 0.98, s)) / 4, o.v = (realm + knMix(0.74, 0.28, t)) / 8; }, { flip: false });
        S.ribbon(p, realm, "text", w > 40 ? 2 : 2, p.far ? 1 : 3, (q, t, o) => { o.x = knMix(-w, w, q), o.y = 36 + t * 9, o.z = 1.6; }), p.use("wood", 0x5a3420), p.box(0, 21, -1.4, w * 2, 36, 2.4), p.box(0, 46, 0, w * 2 + 6, 3, 5);
        p.use("gild", P.gold); for (const y of [5.4, 36, 47.8]) p.box(0, y, 1.6, w * 2, 1.2, 1.6);
        for (let i = 0; i < (p.far ? 3 : 7); i++) S.tassel(p, knMix(-w, w, (i + 0.5) / (p.far ? 3 : 7)), 0.5, 3.4, { len: 9, r: 1.9, use: ["plume", P.gold, 0], flutter: 0.03 });
      };
      for (const x of xe) p.at(x * (W1 + 1), Y, Z, 0, x * Math.PI / 2, 0, () => face(D - 2)); for (const z of xe) p.at(0, Y, Z + z * (D + 1), 0, z < 0 ? Math.PI : 0, 0, () => face(W1 - 2));
      p.use("gild", P.gold); for (const [x, z] of pole) p.ball(x * W1, Y + 52, Z + z * D, 3.6, 4.4, 3.6, 8, 6), p.tube([[x * W1, Y + 55, Z + z * D], [x * W1, Y + 60, Z + z * D]], [1.4, 0.2], { seg: 5 });
      for (const x of xe) p.on(...at).use("wood", P.ash), p.tube([[x * W1, Y + 40, Z - D - 3], [x * (W1 + 4), Y + 112, Z - D - 9]], 1.2, { seg: 5 }), p.use("gild", P.gold), p.ball(x * (W1 + 4), Y + 114, Z - D - 9, 2.2, 3.2, 2.2, 7, 5), p.use("arms", 1, 1), p.grid(p.far ? 3 : 8, p.far ? 1 : 2, (s, t, o) => { const l = 34 * s, h = 1 - 0.86 * s; o.x = x * (W1 + 3.8) + Math.sin(s * 5 + x) * 2.4 * s, o.y = Y + 101 + (t - 0.5) * 20 * h - 3 * s, o.z = Z - D - 9 - l, o.flutter = 0.16 * s, o.u = (0.5 + (s - 0.36) * 0.62) / 4, o.v = (realm + 0.5 - (t - 0.5) * h * 0.72) / 8; }, { thick: 0.4 });
      if (!p.far) { p.on(...at).use("linen", P.rope); for (const k of xe) for (const z of [30, -52]) p.tube([[k * W1, Y + 2, z], [k * 47, Y - 18, z]], 1.1, { seg: 4, cap: "" }); }
      knMahout(p);
    };
    // Bells at the breast, gold on the ankles and the points of the tusks, tassels beside the brow
    function elephant(p, q) {
      knElephant(p, q);
      const f = knElephantBody(p.far).f, bell = (x, y, z) => { p.use("gild", P.gold), p.loft([[y - 11, 4.0, 4.0, 4.0, z, x], [y - 6, 3.4, 3.4, 3.4, z, x], [y - 1.4, 1.6, 1.6, 1.6, z, x]], { seg: 7, cap: "t" }); };
      S.collar(p, f.trunk, knH.fore, 186, 40, { reach: 1.36, drop: 0.55, off: 1.8, wide: 3.4, n: p.far ? 5 : 9, hung: (x, y, z, i) => i % 2 ? S.tassel(p, x, y, z + 1, { len: 14, r: 2.8 }) : bell(x, y, z + 1) });
      for (const k of xe) for (const front of [1, 0]) { const b = knLegOf(front, k), z = front ? 50 : -61; p.on(b + 2, b + 3, 0.6).use("gild", P.gold), p.tube(Array.from({ length: p.far ? 9 : 17 }, (_, i, m) => { const a = i / (p.far ? 8 : 16) * knTau; return [k * 31 + Math.sin(a) * 16.4, 19, z + Math.cos(a) * 17.0]; }), [[1.6, 2.4]], { seg: 5, cap: "", up: [0, 1, 0] }); }
      p.on(knH.head); for (const k of xe) p.use("gild", P.gold), p.tube([[k * 19.6, 147.0, 190], [k * 17.6, 149.6, 197], [k * 14.6, 154, 206]], [[3.0, 3.0], [2.2, 2.2], [0.3, 0.3]], { seg: 7 }), S.tassel(p, k * 31, 214, 112, { len: 24, r: 3.4 }), S.tassel(p, k * 32.4, 216, 106, { len: 17, r: 2.8, use: ["plume", P.gold, 0] });
    }
    // Camel: bags of striped wool, a breast band with tassels, a plume on the brow, rug and water skin behind the saddle
    {
      const tack = knCamelTack;
      knCamelTack = function (p, f, realm) {
        const use = p.use; p.use = function (m, h, d) { return h === 0x7a3527 ? use.call(p, "wool", camelhair, 0) : use.call(p, m, h, d); };
        try { tack(p, f, realm); } finally { delete p.use; }
        const g = f.trunk;
        // Stripes over the bags
        for (const k of xe) p.on(knTrunkBone).use("arms", 1, 1), S.ribbon(p, realm, "wide", 1, p.far ? 3 : 7, (q, t, o) => { const a = knMix(1.52, 1.86, t); knOver(g, -26 + (q - 0.5) * 23, k * a, 3.0 + 7.6 * Math.sqrt(Math.sin(Math.PI * knClamp(q, 0.02, 0.98)) * Math.sin(Math.PI * (a - 1.35) / 0.9)), o, 146, 34); });
        S.collar(p, f, knH.fore, 150, 20, { reach: 1.3, drop: 0.30, off: 1.2, wide: 2.6, n: p.far ? 5 : 9, hung: (x, y, z, i) => S.tassel(p, x, y, z + 0.6, { len: 12, r: 2.3, use: i % 2 ? ["plume", 1, 1] : ["plume", saffron, 0] }) });
        p.on(knTrunkBone).use(...team), p.tube([[-24, 186, -44], [0, 189, -46], [24, 186, -44]], [[6.4, 6.4]], { seg: 9, up: [0, 0, 1] }), p.use("leather", P.dark); for (const x of [-15, 15]) p.tube([[x - 1.4, 187, -45], [x + 1.4, 187.4, -45]], 6.9, { seg: 9 });
        p.on(knH.head), S.tassel(p, 0, 214, 108, { len: 9, r: 2.4 });
      };
    }

    const H = { ...knHats,
      turban: (q) => knHat((p) => turban(p, q), "rim", { plume: q?.jewel ? 1 : 0 }), desert: (q, w = {}) => knHat((p) => (cowl(p, w), turban(p, { tail: 0, ...q })), w.veil ? "none" : "rim"),
      helm: (q) => knHat((p) => helm(p, q), q?.mail === 0 ? "rim" : "none", { plume: q?.tuft || q?.feather ? 1 : 0 }), skull: (q) => knHat((p) => skullcap(p, q), "rim"), palm: (q) => knHat((p) => palmhat(p, q), "rim"),
    };
    // The windings of a turban: striped, all green, white with a gold cap ...
    const W = { mixed: { a: pale, b: team }, green: { a: team, b: deep, cap: gold }, light: { a: pale, b: tan, cap: team }, gilt: { a: pale, b: gold, cap: team }, dark: { a: team, b: pale, cap: ["wool", soot, 0] }, poor: { a: tan, b: team, cap: null, wide: 0.72, high: 0.86, turns: 2 } };
    const skinArm = (o) => ["skin", o.skin, 0];

    // ===== Who wears what =====
    // Shirt to the knee of a man without armour: cloth, a coloured hem, a slit neck, sleeves rolled up. bare: the right shoulder free
    function shirt(p, o, { use = pale, hem = 62, arm = 0.9, foot = null, patch = 0, off = 1.3, flare = 7 } = {}) {
      knSkinArms(p, o, Math.min(0.5, arm - 0.3)), arm > 0 && (p.use(...use), knSleeves(p, ...use, 1.1, { to: arm, folds: 0.6, bag: 0.6 }), p.use(...use), xe.forEach((k) => knLimb(p, k, false, arm - 0.13, arm + 0.03, 2.3, { seg: 9 })));
      p.use(...use), knCoat(p, { hem, off, flare, folds: 1, blouse: 1.4, seed: o.v }), foot && S.hem(p, hem, ROW, foot, { wide: 6.6 });
      p.use(...use), p.on(knTorsoBone), p.loft([[148.4, 11.5, 7.9, 9.2, -1.5], [151.6, 9.6, 8.3, 9.6, -1.1], [153.4, 8.4, 7.9, 8.8, -0.7]], { seg: 13, thick: 0.5 });
      // The slit of the neck, sewn round with thread
      p.far || S.seam(p, hem, ROW, "vine", () => 0, 149.6, 132, { wide: 4.4, out: 0.7 });
      if (patch && !p.far) { const s = knSewn(p, hem); p.use("wool", patch === 1 ? camelhair : clay).on(knSkirtBone), s.lift(() => p.grid(2, 2, (a, b, q) => s.at(0.7 + a * 0.42, hem + 7 + b * 11, 0.6, q))); }
    }
    knSuit.dune = (p, o) => o.cut(p, o);
    const suit = (cut) => (v, o) => ["dune", { cut: (p, q) => cut(p, q, v) }];

    knDress("dune", {
      elephant,
      people: { skin: 0xa26a40, hair: [0x17120f, 0x1f1713, 0x3a302a], beard: [3, 2, 3, 5, 4], cut: [0, 1, 0, 0] },
      worker(p, c, o) {
        const v = c.variant;
        if (c.female) {
          // A long dress in two layers, a patterned breast, a striped apron
          feet(p, 0x7c4a28, { high: 1.7 }), p.use(...pale), knSleeves(p, ...pale, 1.0, { to: 1.8, folds: 0.6, bag: 1.2 }), knSkinArms(p, { skin: o.skin }, 1.7), p.use(...(v % 2 ? tan : pale)), knCoat(p, { hem: 7, top: 60, off: 0.8, flare: 9.4, folds: 1, n: 8, seed: v + 1 });
          const use = [team, ["wool", saffron, 0], team, ["wool", 0.8, 1]][v]; p.use(...use), knSleeves(p, ...use, 1.9, { to: 1.0, folds: 0.6, bag: 0.6 }), p.use(...use), knCoat(p, { hem: 18, off: 1.9, flare: 11, folds: 1.3, n: 8, seed: v + 1 }), S.seam(p, 18, ROW, "vine", () => 0, 150, 116, { wide: 10 }), S.hem(p, 18, ROW, v === 1 ? "star" : "vine", { wide: 7 });
          return S.sash(p, { a: v === 1 ? team : gold, off: 3.6, y0: 99, y1: 107, len: 34 });
        }
        legs(p, o, { use: v % 2 ? tan : pale, bare: 1 }), shirt(p, o, { use: [pale, tan, ["wool", 1, 1], ["wool", 0x8a7a5a, 0]][v], hem: 58, arm: 1.2, foot: v === 2 ? "vine" : v ? null : "star", patch: v % 2 });
        v % 2 === 1 && open(p, { use: v === 1 ? team : deep, hem: 80, off: 3.8, edge: null }), S.sash(p, { a: v === 2 ? gold : team, off: v % 2 ? 5.4 : 4.0, y0: 98, y1: 107 }), v === 3 && S.gourd(p);
      },
      workerHair: () => "rim",
      workerHat(p, c, v) { c.female ? veil(p, { use: [pale, team, gold, deep][v], trim: v === 2 ? "star" : "vine" }) : v === 0 ? palmhat(p) : v === 1 ? turban(p, W.poor) : v === 2 ? skullcap(p) : turban(p, { ...W.light, wide: 0.9, high: 0.9 }); },
      shields: { round: round.hide, buckler: round.small, kite: round.steel, heater: round.steel, tower: round.tall },
      weapons: {
        sword: saber, saber, greatsword: (p, c) => p.scaled(1.1, 1.16, 1.25, () => saber(p, c)), axe: (p, c) => tabar(p, c, { haft: c.horse ? 1.15 : 1 }), axe2: (p, c) => tabar(p, c, { haft: 0.92, big: 0.92 }), maul: gurz, spear, pike,
        staff: (p, c) => moonstaff(p, c), crozier: (p, c) => { moonstaff(p, c, 10, 70), p.on(21).use("gild", P.gold); for (const y of [30, 52]) p.tube([[0, y, 0], [0, y + 3, 0]], 2.4, { seg: 7 }); knTassel(p, 68); },
      },
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // The levy: a shirt to the knee, a scarf or a short coat of the army, bread and water at the hip
        militia: { looks: 4, suit: suit((p, o, v) => { legs(p, o, { use: [pale, tan, pale, team][v], bare: 1 }), shirt(p, o, { use: [pale, team, ["wool", 0x8a7452, 0], tan][v], hem: v === 3 ? 66 : 60, arm: 0.95, foot: v % 2 ? "vine" : null, patch: v === 1 ? 0 : 1 + (v & 1) }); v === 0 ? (shawl(p), S.sash(p, { a: team, off: 4.2, y0: 97 }), S.gourd(p)) : v === 1 ? (S.sash(p, { a: gold, off: 4.2, y0: 98, y1: 107 }), S.satchel(p, 1)) : v === 2 ? (open(p, { use: team, hem: 82, off: 4.0, edge: "vine" }), S.sash(p, { a: tan, off: 5.6, y0: 99, y1: 107 }), S.gourd(p)) : (S.sash(p, { a: team, b: pale, off: 4.2 }), S.satchel(p, 1, { a: team, b: pale })); }), hats: [H.turban(W.poor), H.palm(), H.skull(), H.desert({ ...W.poor, a: team, b: deep }, { use: team })] },
        // He finds the way: a short camel-hair coat, the scarf of the desert, his house on his back
        pathfinder: { suit: suit((p, o, v) => { legs(p, o, { use: tan, high: 1.16 }), kaftan(p, o, { use: [["wool", camelhair, 0], ["wool", 0x7a6a4c, 0], ["wool", 0x86583a, 0]][v], hem: 62, arm: "long", edge: "vine", tiraz: "vine", foot: "vine" }), S.sash(p, { a: team, off: 4.3 }), jambiya(p, 5.6), S.gourd(p, 1); }), hats: [H.desert({ ...W.poor, a: team, b: pale, wide: 0.9 }, { use: team, veil: 1 }), H.desert({ a: pale, b: team, cap: null, wide: 0.9, turns: 2 }, { use: team })] },
        // Quilted coat with short sleeves over a white shirt
        spearman: { looks: 4, suit: suit((p, o, v) => { legs(p, o), kaftan(p, o, { use: [["quilt", 1, 1], ["quilt", sand, 0], ["quilt", 0.82, 1], ["quilt", 1.06, 1]][v], hem: 74, arm: "half", off: 2.0, flare: 5.6, robe: ["wool", v === 1 ? 1 : ivory, v === 1 ? 1 : 0, 54], edge: v === 1 ? "star" : "vine", foot: v === 1 ? "star" : "vine", tiraz: v === 1 ? "star" : "text" }), S.sash(p, { a: v === 1 ? team : gold, b: v === 3 ? pale : null, off: 4.4, y0: 97 }), v % 2 && S.gourd(p); }), hats: [H.turban(W.mixed), H.helm({ mail: 0, wrap: W.mixed }), H.turban(W.gilt), H.turban(W.green)] },
        // Mail over a green robe, a steel disc on the breast
        swordsman: { looks: 3, suit: suit((p, o, v) => { legs(p, o), p.use(...team), knSleeves(p, "wool", 1, 1, 1.0, { from: 0.8, to: 1.9, folds: 0.6, bag: 0.9 }), p.use("wool", v === 1 ? 0.8 : 1, 1), knCoat(p, { hem: 52, top: 126, off: 1.0, flare: 9.4, under: 76, folds: 1.1, seed: v }), S.hem(p, 52, ROW, "vine", { wide: 6.6 }), mail(p, o), v === 1 ? (open(p, { use: ["quilt", 1, 1], hem: 88, off: 4.0, gap: 0.62, flare: 4.6, edge: "star" }), mirror(p, { off: 3.0, R: 10, small: 0, back: 0 })) : mirror(p, { off: 2.8, small: v === 2 ? 0 : 1 }), S.sash(p, { a: v === 1 ? pale : gold, off: v === 1 ? 5.6 : 4.2, y0: 98, y1: 107 }), sheath(p); }), hats: [H.helm({ wrap: W.mixed }), H.turban({ ...W.green, wide: 1.1 }), H.helm({ wrap: { a: team, b: pale } })] },
        // Rows of plates over mail, face behind rings, the green cloak
        guard: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { use: pale, boot: yellow }), knGreaves(p, 1, { thigh: 0, foot: 0, trim: P.gold }), knGreaves(p, -1, { thigh: 0, foot: 0, trim: P.gold }), p.use("damask", 1, 1), knCoat(p, { hem: 52, top: 126, off: 0.8, flare: 8.6, under: 76, folds: 1, seed: v }), S.hem(p, 52, ROW, "text", { wide: 7.4 }), mail(p, o, { arm: 1.2, brass: 0, hem: 78 }), plates(p, o, { hem: 74, top: 126, off: 3.8, belly: P.latten }), shoulders(p), guards(p), S.sash(p, { a: ["damask", 1, 1], b: gold, off: 5.2, y0: 97 }); }), back: (p, o) => knCape(p, { hem: 42, mat: "damask", realm: o.r, border: 1 }), hats: [H.helm({ mail: 2, tuft: 1 }), H.helm({ mail: 2, wrap: W.mixed, feather: P.white })] },
        // A jerkin of camel hide, bare arms, the crescent axe
        axeman: { suit: suit((p, o, v) => { legs(p, o), knSkinArms(p, o, 0.2), p.use(...[pale, team, pale][v]), knCoat(p, { hem: 50, top: 126, off: 0.6, flare: 7.4, under: 78, folds: 1.1, seed: v }), S.hem(p, 50, ROW, v === 1 ? "vine" : "star", { wide: 7 }), p.use("leather", [0x8a5a30, 0x6e4526, 0x9a7040][v]), knCoat(p, { hem: 76, off: 2.2, flare: 5, folds: 0.3, seed: v }), p.use("leather", [0x8a5a30, 0x6e4526, 0x9a7040][v]), xe.forEach((k) => { for (let i = 0; i < 2; i++) knLimb(p, k, false, i ? 0.18 : -0.14, 0.24 + i * 0.16, 3.0 - i * 0.4, { seg: 10, step: 0.14, thick: 0.7 }); }), S.seam(p, 76, ROW, "star", (y) => 0, 149, 77, { wide: 6 }), S.hem(p, 76, ROW, "edge", { wide: 4 }), guards(p, { hex: P.steel }), S.sash(p, { a: team, b: v === 2 ? gold : null, off: 4.6 }), v === 1 && mirror(p, { off: 2.6, R: 9, straps: 1, small: 0 }), jambiya(p, 5.8); }), hats: [H.helm({ mail: 0, wrap: { a: team, b: pale } }), H.turban(W.green), H.helm({ mail: 1, wrap: W.gilt })] },
        // The robber of the sands: his face behind the scarf, short green shirt, bare arms, crossed belts
        raider: { suit: suit((p, o, v) => { legs(p, o, { use: [tan, pale, ["wool", soot, 0]][v], bag: 3.6 }), shirt(p, o, { use: [team, deep, team][v], hem: 66, arm: 0.42, foot: "star", flare: 6 }), knWraps2(p), xe.forEach((k) => knStrap(p, k, { hex: 0x5a3420, off: 3.6, wide: 2.0 })), S.sash(p, { a: v === 1 ? pale : gold, b: ["wool", clay, 0], off: 4.2, y0: 95 }), jambiya(p, 5.4), v === 1 && knPelt(p, 0xa8824a, { low: 138 }); }), hats: [H.desert({ a: team, b: deep, cap: null, turns: 3 }, { use: deep, veil: 1 }), H.desert({ a: pale, b: team, cap: null }, { use: pale, veil: 1 }), H.desert({ a: ["wool", soot, 0], b: team, cap: null }, { use: team, veil: 1 })] },
        // The hammer: black plates to the elbow, leather over the belly, an iron head as big as his own
        mauler: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { use: team, bag: 3.2, boot: 0x4a2c1c }), knGreaves(p, 1, { thigh: 0, foot: 0, hex: P.iron, trim: P.brass }), knGreaves(p, -1, { thigh: 0, foot: 0, hex: P.iron, trim: P.brass }), p.use(...team), knCoat(p, { hem: 54, top: 126, off: 0.8, flare: 8.6, under: 78, folds: 1.1, seed: v }), S.hem(p, 54, ROW, "star", { wide: 7 }), mail(p, o, { hex: P.darkmail, hem: 74, arm: 1.2 }), p.use("leather", 0x5a3a24), knCoat(p, { hem: 80, top: 128, off: 3.6, flare: 4.6, folds: 0.2, seed: v }), p.use("steel", P.iron), knGirdle(p, 109, 127, 4.6), p.use("gild", P.brass), knGirdle(p, 126, 128.4, 5.2), shoulders(p, { hex: P.iron, trim: P.brass, mat: "steel" }), guards(p, { hex: P.iron, trim: P.brass }), S.sash(p, { a: team, off: 5.6, y0: 94, y1: 109 }); }), hats: [H.helm({ mail: 2, hex: P.iron, trim: P.brass, wrap: { a: team, b: deep } }), H.helm({ mail: 2, hex: P.iron, trim: P.brass, tuft: 1 })] },
        // The finest foot of the court: four mirrors on green silk, a tail of green hair on the helm
        vanguard: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), knGreaves(p, 1, { thigh: 0, foot: 0, trim: P.gold }), knGreaves(p, -1, { thigh: 0, foot: 0, trim: P.gold }), kaftan(p, o, { use: ["damask", 1, 1], hem: 52, flare: 9, arm: "long", edge: "star", foot: "text", tiraz: null }), mail(p, o, { hem: 84, arm: 0.72, off: 2.6 }), four(p, { off: 3.6 }), S.cuff(p, 1, false, 0.78, 0.98, 2.6, ROW, "text"), S.cuff(p, -1, false, 0.78, 0.98, 2.6, ROW, "text"), guards(p), S.sash(p, { a: gold, b: v ? pale : null, off: 4.8, y0: 95, y1: 105 }); }), back: (p, o) => knCape(p, { hem: 60, wide: 20, realm: o.r, border: 1 }), hats: [H.helm({ mail: 1, tuft: 1, feather: P.white }), H.helm({ mail: 1, tuft: 1, wrap: W.gilt })] },
        // A shepherd: bare arms, a short shirt, the bag of stones, a sheepskin or a scarf
        slinger: { suit: suit((p, o, v) => { legs(p, o, { use: [pale, tan, pale][v], bare: 1, bag: 2.2 }), shirt(p, o, { use: [team, pale, tan][v], hem: 70, arm: 0.34, foot: v ? "star" : "vine", patch: v }), v === 1 && shawl(p, { off: 3.4 }), v === 2 && (p.use("fur", 0xb3a07a), knCoat(p, { hem: 88, off: 3.4, flare: 4, folds: 0.5, arc: [0.42, knTau - 0.42], thick: 1.2, seed: 2 })), knStones(p), S.sash(p, { a: v ? team : gold, off: v === 2 ? 5.2 : 4.2, y0: 97, y1: 107, side: 1 }); }), hats: [H.turban({ ...W.poor, a: pale, b: team }), H.skull(), H.desert({ ...W.poor, a: team, b: deep }, { use: team, low: 141 })] },
        // Long green coat, the burnous thrown back, letters on the arms
        archer: { suit: suit((p, o, v) => { legs(p, o, { boot: v === 1 ? yellow : 0x7c4a28 }), kaftan(p, o, { use: [team, pale, ["wool", 0.84, 1]][v], hem: 50, robe: v === 1 ? ["wool", 1, 1, 36] : null, edge: v === 1 ? "star" : "vine", foot: "star", tiraz: "text" }), knBracer(p), S.sash(p, { a: v === 1 ? team : gold, off: 4.3 }), jambiya(p, 5.4); }), back: (p, o) => o.v === 1 && burnous(p, o, { hem: 62, wide: 20 }), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [H.turban(W.mixed), H.turban({ ...W.gilt, wide: 1.1 }), H.desert({ a: pale, b: team, cap: null, wide: 0.9 }, { use: pale })] },
        // Mail to the elbow and rows of plates at the waist, a tall helm
        pikeman: { suit: suit((p, o, v) => { legs(p, o), p.use(...[team, pale, team][v]), knSleeves(p, ...[team, pale, team][v], 1.0, { from: 0.8, to: 1.9, folds: 0.6, bag: 0.9 }), knCoat(p, { hem: 48, top: 126, off: 0.5, flare: 7.2, under: 80, folds: 1.1, seed: v }), S.hem(p, 48, ROW, v === 1 ? "star" : "vine", { wide: 7 }), mail(p, o, { hem: 80 }), plates(p, o, { top: 120, hem: 90, off: 3.2, hex: v === 2 ? P.latten : P.steel }), S.sash(p, { a: v === 1 ? team : gold, off: 4.8, y0: 98, y1: 107 }), v === 0 && shawl(p, { off: 4.4 }); }), hats: [H.helm({ tall: 1.5, wrap: W.mixed }), H.helm({ tall: 1.5 }), H.helm({ tall: 1.5, wrap: { a: team, b: pale } })] },
        // Light feet: short coat without sleeves, bare arms, javelins on the back
        skirmisher: { suit: suit((p, o, v) => { legs(p, o, { use: [pale, tan, pale][v], bag: 3.2, high: 1.42 }), shirt(p, o, { use: [pale, tan, pale][v], hem: 66, arm: 0.5, foot: "star" }), open(p, { use: [team, deep, ["leather", 0x8a5a30, 0]][v], hem: 82, off: 4.0, edge: v === 2 ? "star" : "vine", foot: v === 2 ? "star" : null }), S.sash(p, { a: v === 2 ? team : gold, off: 5.6, y0: 97 }), S.gourd(p, 1); }), back: (p) => S.darts(p), hats: [H.skull(), H.turban({ ...W.poor, a: team, b: pale }), H.turban(W.mixed)] },
        // The dart men of the court: quilted green with a disc
        javelineer: { suit: suit((p, o, v) => { legs(p, o, { high: 1.42 }), kaftan(p, o, { use: ["quilt", [1, sand, 0.84][v], v === 1 ? 0 : 1], hem: 78, arm: "half", off: 2.0, flare: 5, robe: ["wool", v === 1 ? 1 : ivory, v === 1 ? 1 : 0, 56], edge: null, foot: "star", tiraz: "text", cross: 0 }), mirror(p, { off: 2.8, R: 9.6, small: 0 }), S.sash(p, { a: v === 1 ? team : gold, off: 4.4, y0: 98, y1: 107 }); }), back: (p) => S.darts(p, { hex: 0x5a3420, trim: P.gold }), hats: [H.helm({ mail: 0, wrap: W.mixed }), H.turban(W.green), H.helm({ mail: 0, wrap: { a: team, b: pale } })] },
        // Short quilted coat and a collar of mail
        crossbow: { suit: suit((p, o, v) => { legs(p, o, { high: 1.2 }), kaftan(p, o, { use: ["quilt", [1, camelhair, 0.8][v], v === 1 ? 0 : 1], hem: 72, arm: "half", off: 2.0, flare: 5.2, robe: ["wool", v === 1 ? 1 : ivory, v === 1 ? 1 : 0, 54], edge: "star", foot: "star" }), knTippet(p, { low: 138 }), guards(p, { hex: P.steel, trim: P.brass, only: 1 }), S.sash(p, { a: v === 1 ? team : ["wool", clay, 0], off: 4.4, y0: 98, y1: 107 }); }), quiver: { bolts: 1, hip: 1 }, hats: [H.helm({ mail: 0, wrap: W.mixed }), H.helm({ mail: 0, trim: P.brass }), H.turban(W.gilt)] },
        // A lord's hunter: silk to the ankle, the great turban with a jewel
        falconer: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: ["damask", 1, 1], hem: 47, flare: 9, edge: "text", foot: "text", tiraz: "text", robe: ["wool", ivory, 0, 38] }), v && open(p, { use: ["damask", ivory, 0], hem: 66, off: 4.4, edge: "star" }), knHawkGlove(p), S.sash(p, { a: gold, b: pale, off: v ? 5.8 : 4.4, y0: 95 }), jambiya(p, v ? 6.8 : 5.4); }), hats: [H.turban({ ...W.light, wide: 1.45, high: 1.2, turns: 4, jewel: 1 }), H.turban({ ...W.mixed, wide: 1.4, high: 1.2, jewel: 2 })] },
        scout: { suit: suit((p, o, v) => { legs(p, o), kaftan(p, o, { use: [team, tan, team][v], hem: 60, robe: null, edge: "vine", foot: "star", tiraz: "text" }), S.sash(p, { a: v === 1 ? team : gold, off: 4.3 }), sheath(p, 66); }), back: (p, o) => burnous(p, o, { use: o.v === 1 ? team : pale, hood: o.v === 1 ? pale : team, hem: 78, wide: 19 }), hats: [H.desert({ a: pale, b: team, cap: null, wide: 0.9 }, { use: pale }), H.turban(W.green), H.turban(W.mixed)], horse: { cloth: 1, tassels: 1, seat: 2, breed: "palfrey" } },
        outrider: { suit: suit((p, o, v) => { legs(p, o), kaftan(p, o, { use: [["quilt", 1, 1], pale, ["quilt", 0.84, 1]][v], arm: v === 1 ? "long" : "half", off: v === 1 ? 1.5 : 2.0, hem: 62, edge: "star", foot: "star", tiraz: "text" }), S.sash(p, { a: v === 1 ? team : gold, off: 4.4 }), v === 1 && shawl(p, { off: 3.8 }); }), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [H.turban(W.mixed), H.desert({ a: team, b: deep, cap: null, wide: 0.9 }, { use: team, veil: 1 }), H.turban(W.gilt)], horse: { cloth: 1, tassels: 1, seat: 2, breed: "steppe" } },
        rider: { shield: round.steel, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), p.use(...team), knSleeves(p, ...team, 1.0, { from: 0.8, to: 1.5, folds: 0.6, bag: 0.9 }), p.use(...(v === 1 ? pale : team)), knCoat(p, { hem: 58, top: 126, off: 0.6, flare: 7, under: 80, folds: 1.1, seed: v }), S.hem(p, 58, ROW, "star", { wide: 7 }), mail(p, o, { hem: 80 }), v === 0 ? (open(p, { use: ["quilt", 1, 1], hem: 88, off: 4.0, gap: 0.62, flare: 4.6, edge: "star" }), mirror(p, { off: 3.0, R: 10, small: 0, back: 0 })) : mirror(p, { off: 2.8 }), guards(p), S.sash(p, { a: v === 1 ? team : gold, off: v ? 4.2 : 5.6, y0: 98, y1: 107 }), sheath(p, 62); }), hats: [H.helm({ wrap: W.mixed }), H.helm({ tuft: 1 }), H.helm({ wrap: { a: team, b: pale } })], horse: { cloth: 1, long: 1, tassels: 1, seat: 2, breed: "palfrey" } },
        lancer: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), knGreaves(p, 1, { thigh: 0, foot: 0, trim: P.gold }), knGreaves(p, -1, { thigh: 0, foot: 0, trim: P.gold }), p.use("damask", 1, 1), knSleeves(p, "damask", 1, 1, 1.2, { from: 0.7, to: 1.5, folds: 0.6, bag: 0.6 }), knCoat(p, { hem: 58, top: 126, off: 0.6, flare: 7, under: 80, folds: 1.1, seed: v }), S.hem(p, 58, ROW, "text", { wide: 7 }), mail(p, o, { hem: 82, arm: 0.8 }), v ? four(p, { off: 3.4 }) : (plates(p, o, { hem: 80, top: 128, off: 3.6 }), shoulders(p)), guards(p), S.sash(p, { a: gold, off: v ? 4.6 : 5.0, y0: 97, y1: 106 }); }), back: (p, o) => knCape(p, { hem: 72, realm: o.r, border: 1 }), hats: [H.helm({ tuft: 1, mail: 2 }), H.helm({ feather: P.white, tuft: 1 })], horse: { cloth: 1, long: 1, tassels: 1, seat: 2, bard: 1, breed: "palfrey", dress: (p, q, at) => barding(p, at) } },
        horsebow: { suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: [team, ["quilt", 1, 1], pale][v], arm: v === 1 ? "half" : "long", off: v === 1 ? 2 : 1.5, hem: 62, edge: "vine", foot: "star", tiraz: "text" }), plates(p, o, { top: 124, hem: 92, off: 3.4, hex: v === 1 ? P.latten : P.steel }), S.sash(p, { a: v === 2 ? team : gold, off: 4.8, y0: 97, y1: 106 }); }), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [H.helm({ mail: 1, wrap: W.mixed }), H.turban(W.green), H.helm({ mail: 0, wrap: W.gilt })], horse: { cloth: 1, long: 1, tassels: 1, seat: 2, breed: "steppe" } },
        windbow: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: ["damask", 1, 1], hem: 70, edge: "text", foot: "text", tiraz: "text" }), knBracer(p), mirror(p, { off: 2.8, R: 10, hex: P.latten, small: 0 }), S.sash(p, { a: gold, b: pale, off: 4.4 }); }), back: (p, o) => burnous(p, o, { use: pale, hood: team, hem: 70, wide: 21 }), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [H.desert({ a: pale, b: gold, cap: null, wide: 1.1, high: 1.1, turns: 4, jewel: 1 }, { use: pale, veil: 1 }), H.desert({ a: team, b: pale, cap: null, wide: 1.1, high: 1.1, turns: 4, jewel: 2 }, { use: team, veil: 1 })], horse: { cloth: 1, long: 1, tassels: 1, seat: 2, breed: "steppe" } },
        camel: { suit: suit((p, o, v) => { legs(p, o), kaftan(p, o, { use: [team, pale, ["wool", 0.84, 1]][v], hem: 58, edge: "vine", foot: "star", tiraz: "text" }), v !== 1 && (p.use("mail", P.mail), knCoat(p, { hem: 88, off: 2.9, flare: 4, folds: 0.4, seed: v })), v === 1 && shawl(p, { off: 3.8 }), S.sash(p, { a: v === 1 ? team : gold, off: 4.6 }), jambiya(p, 5.8); }), back: (p, o) => burnous(p, o, { use: o.v === 1 ? team : pale, hood: o.v === 1 ? pale : team, hem: 76, wide: 20 }), hats: [H.desert({ a: pale, b: team, cap: null }, { use: pale, veil: 1 }), H.desert({ a: team, b: deep, cap: null }, { use: team, veil: 1 }), H.desert({ a: pale, b: gold, cap: null }, { use: pale, veil: 1 })] },
        elephant: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { use: pale }), kaftan(p, o, { use: v ? ["wool", saffron, 0] : team, arm: "half", hem: 74, edge: "vine", foot: "star", tiraz: "text" }), mirror(p, { off: 2.6, R: 9.4, small: 0 }), S.sash(p, { a: v ? team : gold, off: 4.3 }); }), hats: [H.turban({ ...W.mixed, wide: 1.15 }), H.turban({ ...W.green, wide: 1.15, jewel: 2 })] },
        towerElephant: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: team, hem: 58, edge: "text", foot: "star", tiraz: "text" }), v ? plates(p, o, { top: 126, hem: 88, off: 3.4 }) : (p.use("mail", P.mail), knCoat(p, { hem: 84, off: 2.9, flare: 4, folds: 0.4, seed: v }), mirror(p, { off: 3.2 })), knBracer(p), S.sash(p, { a: gold, off: 4.8, y0: 97, y1: 106 }); }), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [H.helm({ wrap: W.mixed }), H.helm({ tuft: 1 })] },
        // The healer: long pale robe, green coat open over it, books and herbs in his bag
        monk: { suit: suit((p, o, v) => { feet(p, 0x7c4a28, { high: 1.6 }), legs(p, o, { use: pale }), kaftan(p, o, { use: [pale, tan, ["wool", 0x9a8a66, 0]][v], hem: 9, flare: 9.5, off: 1.6, edge: "star", foot: "star", tiraz: null, arm: "long" }), open(p, { use: [team, deep, team][v], hem: 22, off: 4.2, flare: 10, edge: "vine", foot: "vine", short: 1.5 }), S.sash(p, { a: gold, off: 4.2, y0: 99, y1: 107, ends: 0 }), S.satchel(p, 1, { a: ["leather", 0x7a4a2a, 0], b: ["leather", 0x5a3420, 0], off: 6 }); }), hats: [H.turban({ ...W.light, wide: 1.25, high: 1.1 }), H.turban({ a: pale, b: pale, cap: team, wide: 1.2, high: 1.05 })] },
        herald: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: ["damask", v ? ivory : 1, v ? 0 : 1], hem: 49, flare: 9, edge: "text", foot: "text", tiraz: "text", robe: ["wool", v ? 1 : ivory, v, 40] }), v && open(p, { use: ["damask", 1, 1], hem: 64, off: 4.4, edge: "star" }), S.sash(p, { a: gold, b: pale, off: v ? 5.8 : 4.4, y0: 95 }); }), hats: [H.turban({ ...W.mixed, wide: 1.4, high: 1.2, jewel: 2 }), H.helm({ tuft: 1, feather: P.white, wrap: W.gilt })] },
        abbot: { looks: 2, suit: suit((p, o, v) => { legs(p, o, { boot: yellow }), kaftan(p, o, { use: ["damask", ivory, 0], hem: 7, flare: 10, edge: "text", foot: "text", tiraz: "text" }), open(p, { use: ["damask", 1, 1], hem: 14, off: 4.4, flare: 11, edge: "text", foot: "text", short: 1.56 }), S.sash(p, { a: gold, b: pale, off: 4.4, y0: 97, y1: 107, ends: 0 }); }), back: (p, o) => knCape(p, { mat: "damask", hem: 12, wide: 25, realm: o.r, border: 1 }), hats: [H.turban({ a: pale, b: gold, cap: team, wide: 1.6, high: 1.35, turns: 4, jewel: 1 })] },
        marshal: { looks: 1, suit: suit((p, o) => { legs(p, o, { boot: yellow }), knGreaves(p, 1, { thigh: 0, foot: 0, hex: P.bright, trim: P.gold }), knGreaves(p, -1, { thigh: 0, foot: 0, hex: P.bright, trim: P.gold }), kaftan(p, o, { use: ["damask", 1, 1], hem: 54, edge: null, foot: "text", tiraz: null, arm: "long" }), mail(p, o, { hem: 82, arm: 0.8, hex: P.latten }), four(p, { off: 3.4, hex: P.gilt, trim: P.bright }), S.cuff(p, 1, false, 0.84, 1.04, 2.8, ROW, "text"), S.cuff(p, -1, false, 0.84, 1.04, 2.8, ROW, "text"), guards(p, { hex: P.gilt }), S.sash(p, { a: ["damask", 1, 1], b: gold, off: 4.8, y0: 95, y1: 106 }), sheath(p, 72); }), back: (p, o) => knCape(p, { hem: 54, wide: 25, mat: "damask", realm: o.r, border: 1 }), hats: [H.helm({ hex: P.gilt, trim: P.bright, tuft: 1, feather: P.white, wrap: { a: pale, b: team } })], horse: { trapper: 1, bard: 2, mat: "damask", tassels: 1 } },
      },
    });
  }
