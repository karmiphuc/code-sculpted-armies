  // ===== The Skeld Clans: cloaks pinned on one shoulder, wolf and bear hides, woven bands, painted boards, spectacle helms =====
  // Norse of the old kind. The army's red is in the cloak, the tunic and the shield; oat, walnut and grey wool, furs and iron stand beside it.

  // ----- Pieces for the two realms of this artist (Fjord here, Rome in 04xr-rome.js) -----
  // A square cloak pinned on the right shoulder: it crosses the breast, lies over the left shoulder and falls down the back.
  // over: how far the clothes under it stand out. low: how deep it hangs on the breast. pin: colour of the brooch
  function knPinned(p, { mat = "wool", hex = 1, dye = 1, hem = 50, wide = 22, realm = 0, border = 0, low = 122, over = 1.6, pin = knPot.gold, edge = null, fold = 1 } = {}) {
    // The common cape is clasped at the throat. Only its sheet is wanted here
    const quiet = () => p; p.tube = quiet, p.ball = quiet;
    try { knCape(p, { mat, hex, dye, hem, wide, realm, border }); } finally { delete p.tube, delete p.ball; }
    const Y = [[114, 21.6, 17.6, 16.4], [126, 22.8, 18.0, 16.6], [136, 23.2, 17.4, 16.6], [142, 21.6, 16.2, 16.4], [147, 18.0, 14.2, 15.2], [151, 12.8, 11.6, 13.0], [155.6, 8.9, 9.4, 9.8]], A = -1.12, B = 2.62;
    const size = (y, k) => { let i = 0; while (i < Y.length - 2 && Y[i + 1][0] < y) i++; const s = knClamp((y - Y[i][0]) / (Y[i + 1][0] - Y[i][0])); return knMix(Y[i][k], Y[i + 1][k], s) + over * knStep(156, 147, y); };
    // Lower and upper edge at a turn: both run together at the pin
    const down = (a) => a < 0.55 ? knMix(145.5, low, knStep(A, 0.55, a)) : a < 1.5 ? knMix(low, 137, knStep(0.55, 1.5, a)) : 137, up = (a) => knMix(151.5, 155.4, knStep(A, -0.2, a));
    p.on((x, y) => x > 0 || y > 149 ? knYoke(x, y) : [2, 2, 0]);
    const at = (s, t, o, out = 0) => {
      const a = knMix(A, B, s), y = knMix(down(a), up(a), t), sn = Math.sin(a), cs = Math.cos(a), g = knStep(0, 0.22, s) * knStep(1, 0.8, s), S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.9);
      // Folds run from the pin across the breast and die out behind the shoulder
      const f = (Math.sin(t * 15 + 1.1 * Math.sin(a * 2.2)) * 0.75 + Math.sin(t * 26 - a * 1.8) * 0.35) * fold * (0.35 + 0.9 * g), r = f + 1.1 * knStep(0.80, 0.97, t) + out;
      return o.x = (size(y, 1) + r + 6 * knStep(152, 142, y) * knStep(0.5, 1, sn)) * S(sn), o.y = y + 2.4 * knStep(142, 147, y) * knStep(154, 150, y) * knStep(0.55, 0.9, sn), o.z = -1 + (size(y, cs > 0 ? 2 : 3) + r) * S(cs), o.shade = 1 + knClamp(f * 0.16, -0.26, 0.10), o;
    };
    p.use(mat, hex, dye), p.grid(p.seg(20, 10), p.far ? 5 : 11, (s, t, o) => at(s, t, o), { thick: 0.8 });
    if (edge && !p.far) p.use(...edge), p.grid(24, 1, (s, t, o) => at(s, 0.015 + t * 0.11, o, 0.6));
    // The corner that hangs from the pin
    p.use(mat, hex, dye).on(2), p.with({ flutter: 0.03 }, () => { for (const d of [0, 1]) p.tube([[-14.4 - d * 1.6, 147, 9.6 + over], [-15.2 - d * 2, 139, 13.2 + over], [-15 - d * 2.6, 130 + d * 5, 14.6 + over - d]], [[1.6, 1.2], [2.8, 0.9], [3.6, 0.6]], { seg: 5, up: [0, 0, 1] }); });
    p.use("brass", pin), p.ball(-14.6, 147.8, 10.6 + over, 3.1, 3.1, 1.5, 10, 5), p.far || p.tube([[-18.6, 145.4, 10.6 + over], [-10.4, 150.4, 11.4 + over]], [[0.45, 0.45]], { seg: 4 });
  }
  // A strip of woven braid on the cloth: the pattern of the realm, i to i + 1 times round. at(q, t, o) gives the place
  function knBraid(p, row, cols, rep, at) {
    p.use("arms", 1, 1);
    for (let i = 0; i < rep; i++) { const a = Math.round(cols * i / rep), b = Math.round(cols * (i + 1) / rep); p.grid(b - a, 1, (s, t, o) => { at(knMix(a, b, s) / cols, t, o), o.u = (3 + 0.01 + 0.98 * s) / 4, o.v = (row + 0.405 + 0.19 * (1 - t)) / 8; }); }
  }
  // Braid sewn along the hem of a coat; cuffs: how far down the arm its sleeves end; low: how far above the hem it lies
  function knBraidHem(p, hem, row, { h = 6.4, low = 0.6, rep = 7, cuffs = 0, out = 0.9, off = 1.9 } = {}) {
    const c = knSewn(p, hem);
    if (c) p.on(knSkirtBone), c.lift(() => knBraid(p, row, c.cols, p.far ? 1 : rep, (q, t, o) => c.at(c.A[0] + (c.A[1] - c.A[0]) * Math.min(q, 0.99999), c.Y[0] + low + h * t, out, o)));
    if (cuffs) p.use("arms", 1, 1), xe.forEach((k) => { p.with({ mat: knMat.arms }, () => { const g = p.grid; p.grid = function (n, m, f, q) { return g.call(p, n, m, (s, t, o, i, j) => { f(s, t, o, i, j), o.u = (3 + 0.01 + 0.98 * s) / 4, o.v = (row + 0.405 + 0.19 * t) / 8; }, q); }; try { knLimb(p, k, false, cuffs - 0.17, cuffs, off, { seg: 9, step: 0.2 }); } finally { delete p.grid; } }); });
  }
  // What a man on the march carries at his belt. off: how far his belt stands out
  function knKitbag(p, { off = 4, seax = 0, gourd = 0, bag = 0, horn = 0, knife = 0, metal = knPot.brass } = {}) {
    p.on(knB.hips, knB.belly, 0.3);
    // A long knife across the front of the belt, or a small one
    if (seax) p.use("leather", 0x54301c), p.tube([[7, 98.4, 12.6 + off], [-2, 97.4, 13.4 + off], [-12.6, 95.6, 9.4 + off]], [[1.0, 2.1], [0.9, 2.3], [0.7, 1.2]], { seg: 5, up: [0, 0, 1] }), p.use("wood", 0x8a6a42), p.tube([[7.6, 98.6, 12.6 + off], [12.6, 99.4, 10.4 + off]], [[1.2, 1.5]], { seg: 5 }), p.far || (p.use("brass", metal), p.ball(-12.8, 95.6, 9.4 + off, 1.2, 1.4, 1.2, 5, 4), p.ball(6.8, 98.5, 12.8 + off, 1.4, 2.2, 1.3, 6, 4));
    if (gourd) p.use("leather", 0x9a6a34), p.on(knB.hips, knB.back, 0.4), p.ball(-15 - off * 0.4, 90, -10 - off * 0.6, 5.0, 5.6, 4.0, 9, 6), p.ball(-15 - off * 0.4, 96.8, -10 - off * 0.6, 2.6, 2.8, 2.4, 7, 4), p.use("wood", knPot.oak), p.far || p.tube([[-15 - off * 0.4, 98.6, -10 - off * 0.6], [-15 - off * 0.4, 101.4, -10 - off * 0.6]], 1.1, { seg: 5 });
    if (bag) p.use("linen", bag > 1 ? bag : knPot.hemp), p.on(knB.hips, knB.back, 0.4), p.at(10, 91, -13.6 - off, -0.10, 0.5, 0, () => { p.loft([[-9, 5.4, 2.4], [-4, 8, 4.0], [3, 7.6, 3.6], [8, 6.6, 2.0]], { seg: 9, cap: "b", fold: (th) => Math.sin(th * 5) * 0.4 }), p.use("leather", knPot.leather), p.grid(4, 3, (s, t, o) => { o.x = (s - 0.5) * 14.4, o.y = 8.4 - t * 8.6, o.z = -3.9 - 1.2 * Math.sin(t * 2.6); }, { thick: 0.5, flip: false }); });
    if (horn) p.use("bone", 0xd8c8a0), p.on(knB.hips, knB.thighR, 0.4), p.tube([[-17 - off * 0.8, 97, 5], [-20 - off * 0.8, 89, 9], [-18 - off * 0.8, 81, 14], [-13 - off * 0.6, 77, 18]], [2.9, 2.5, 1.7, 0.5], { seg: 7 }), p.use("brass", metal), p.tube([[-16.8 - off * 0.8, 98, 4.6], [-17.4 - off * 0.8, 95.6, 5.6]], 3.2, { seg: 7 });
    if (knife) p.on(knB.hips, knB.thighR, 0.45), p.at(-15.6 - off * 0.7, 100, 7.4, 0.2, 0.4, 0.10, () => { p.use("leather", 0x4a2a1a), p.tube([[0, 2, 0], [0, -17, 0]], [[0.9, 1.9], [0.5, 0.8]], { seg: 4 }), p.use("wood", knPot.oak), p.tube([[0, 2, 0], [0, 10, 0]], 1.25, { seg: 5 }); });
  }
  // A patch or two on the cloth of a poor man: [turn, height, breadth in turns, height, colour]
  function knPatches(p, hem, list) {
    const c = knSewn(p, hem); if (!c || p.far) return;
    p.on(knSkirtBone); for (const [a, y, w, h, hex] of list) p.use("linen", hex), c.lift(() => p.grid(3, 2, (s, t, o) => { c.at(a + (s - 0.5) * w + (t - 0.5) * 0.03, y + (t - 0.5) * h + (s - 0.5) * 0.8, 0.55, o); }));
  }
  // Thongs that lace a jerkin over the breast, lying off cm from the body
  function knLacing(p, off, { lo = 108, hi = 138, n = 6, half = 2.6, hex = 0x2c1b10 } = {}) {
    if (p.far) return;
    const w = [0, 0, 0, 0], at = (x, y) => (knWaist(y, w), [x, y, w[3] + w[1] + off]);
    p.use("leather", hex).on(knTorsoBone); for (let i = 0; i < n; i++) { const y = knMix(lo, hi, i / n), z = (hi - lo) / n; p.tube([at(-half, y), at(0, y + z * 0.5).map((v, j) => j === 2 ? v + 0.5 : v), at(half, y + z)], [[0.45, 0.35]], { seg: 4, cap: "" }), p.tube([at(half, y), at(-half, y + z)], [[0.45, 0.35]], { seg: 4, cap: "" }); }
  }
  // Hide with the hair on. rows: [height, side, front, back, z] from below; its lower edge is torn into points
  function knFurs(p, hex, rows, { arc = null, seg = 22, rag = 3.4, teeth = 11, tip = 1.22, lift = 0 } = {}) {
    p.use("fur", hex); const A = arc || [Math.PI, 3 * Math.PI], n = p.seg(seg, 9), m = p.far ? 3 : 7, L = rows.length - 1;
    const row = (t) => { const x = t * L, i = Math.min(L - 1, x | 0), u = x - i; return rows[i].map((v, k) => knMix(v, rows[i + 1][k], u)); };
    return p.grid(n, m, (s, t, o) => {
      const a = knMix(A[0], A[1], s), sn = Math.sin(a), cs = Math.cos(a), [y, w, f, b, z] = row(t), tooth = Math.pow(Math.abs(Math.sin(a * teeth * 0.5 + Math.sin(a * 3) * 1.3)), 0.8), lock = Math.sin(a * 13 + t * 4) * 0.5 + Math.sin(a * 23 - t * 7) * 0.35, r = lock * (1 - 0.5 * t) + (t < 0.05 ? -0.8 : 0.5);
      o.x = (w + r) * sn, o.y = y - rag * (1 - t) ** 3 * tooth + lift * (1 - t) * sn * sn, o.z = z + ((cs > 0 ? f : b) + r) * cs, o.shade = knMix(tip, 0.80, knStep(0, 0.75, t)) * (1 + lock * 0.16);
    }, { thick: 1.2 });
  }
  // A pelt round the shoulders, open at the throat so the clothes are seen, its two paws hanging in front
  // What lies on the shoulders goes a little with the arms, so a lifted arm does not come through it
  function knYoke(x, y) { return y > 149 ? [2, 3, knStep(149, 157, y)] : [2, x > 0 ? knB.armL : knB.armR, 0.42 * knStep(12, 24, Math.abs(x)) * knStep(151, 141, y)]; }
  // Throwing spears in a tall case that lies against the back, thongs round it, only the heads above the shoulder
  function knDarts(p, { hex = 0x7a5230, band = 1, dye = 1, n = 5 } = {}) {
    p.on(knB.chest).at(1.5, 128, -19.6, -0.10, 0, -0.50, () => {
      p.use("leather", hex), p.loft([[-40, 2.6, 2.4], [-36, 3.6, 3.0], [-10, 4.8, 3.6], [14, 5.6, 4.0], [20, 6.2, 4.4]], { seg: 9, thick: 0.7, cap: "b" });
      p.use("wool", band, dye); for (const y of [-24, 8]) p.loft([[y, 5.2 + y * 0.025, 4.2 + y * 0.012], [y + 5, 5.4 + y * 0.025, 4.3 + y * 0.012]], { seg: 9 });
      p.use("leather", 0x3a2417), p.far || p.tube([[5.4, 16, -1], [8.4, 6, -2], [6.6, -8, -1.6]], [[0.8, 0.4]], { seg: 4, cap: "" });
      knDartFan(p, { n, from: 16, high: 56, wood: 0xa57a48 });
    });
    knStrap(p, 1, { hex: 0x3a2417 });
  }
  // The cape of a hood: soft wool over the shoulders, longer before and behind than over the arms, lying in folds
  function knGugel(p, { mat = "wool", hex = 1, dye = 1, low = 126, out = 0, folds = 1, dag = 0, roll = 1 } = {}) {
    p.use(mat, hex, dye).on((x, y) => y > 150 ? knYoke(x, y) : [2, x > 0 ? knB.armL : knB.armR, 0.3 * knStep(6, 26, Math.abs(x)) * knStep(156, 134, y)]), p.loft([[low, 23.0 + out, 14.9 + out, 14.6 + out, -0.9], [low + 6, 23.6 + out, 15.3 + out, 15.8 + out, -1.0], [low + 13, 22.8 + out, 15.0 + out * 0.9, 16.2 + out * 0.9, -1.1], [146, 20.6 + out * 0.8, 14.0 + out * 0.6, 15.8 + out * 0.7, -1.2], [151, 14.2 + out * 0.4, 11.8 + out * 0.2, 13.4 + out * 0.3, -1.1], [155.4, 9.2, 10.2, 10.4, -0.5]], { seg: 24, smooth: 2, thick: 0.8, fold: (th, t) => { const e = (1 - t) ** 1.4; return Math.sin(th * 2) ** 2 * (1.7 + out * 0.3) * Math.min(1, (1 - t) * 2.2) + (Math.sin(th * 5 + 0.7) * 0.9 + Math.sin(th * 9 + 2) * 0.55) * e * folds + (dag && t < 0.05 ? Math.abs(Math.sin(th * 9)) * -dag : 0); } });
    // The neck of the hood thrown back lies as a loose roll round the throat
    roll && !p.far && p.loft([[151.4, 10.6, 11.8, 12.4, -0.6], [153.6, 12.0, 13.4, 13.6, -0.6], [156.6, 11.4, 12.4, 13.2, -0.4], [158, 9.6, 9.8, 11.4, -0.2]], { seg: 15, smooth: 2, fold: (th) => Math.sin(th * 4 + 1) * 0.5 });
  }
  // Plates, scales and rings larger or finer than the cloth of the material says: a wide, b high
  function knGrain(p, a, b, fn) { const v = p.vert; p.vert = function (x, y, z, s, t, ...r) { return v.call(this, x, y, z, s * a, t * b, ...r); }; try { fn(); } finally { delete p.vert; } }
  function knShag(p, hex = 0x8a6a48, { low = 134, open = 0.62, over = 0, paws = 0, rag = 3.6, flat = 0 } = {}) {
    p.on(knYoke);
    knFurs(p, hex, [[low, 26.6 + over, 17 + over, 17.6 + over - flat, -1.6], [low + 6, 27.6 + over, 17.4 + over, 20.2 + over - flat, -1.8], [147, 22.8 + over, 14.8 + over, 18.8 + over - flat, -1.8], [152, 15.0 + over * 0.5, 11.8, 15.6, -1.5], [156.2, 9.8, 9.8, 10.8, -0.8]], { arc: [open, knTau - open], rag, lift: 8 }); // short over the arms, long before and behind
    if (paws) { p.use("fur", hex).on(2); for (const k of xe) p.tube([[k * 8.6, 145, 15.4 + over], [k * 7.0, 136, 18.4 + over], [k * 6.6, 126, 18.9 + over], [k * 7.2, 119, 18.6 + over]], [[3.6, 1.8], [3.0, 1.6], [2.2, 1.4], [2.6, 1.6]], { seg: 7, up: [0, 0, 1] }); p.far || (p.use("bone", 0x2a1f18), xe.forEach((k) => [-1, 0, 1].forEach((i) => p.tube([[k * 7.2 + i * 1.4, 119, 19.4 + over], [k * 7.2 + i * 1.6, 116.6, 20 + over]], [0.55, 0.1], { seg: 4, cap: "" })))); }
  }
  // The whole skin of a beast down the back, hind legs and tail below. It hangs on the bones of a cloak
  function knHide(p, hex = 0x7a6a58, { hem = 60, wide = 1, tail = 1, hug = 0 } = {}) {
    p.on((x, y) => y > 132 ? [2, knB.cape, knSmooth(149, 134, y)] : [knB.cape, knB.hem, knSmooth(118, 84, y)]).use("fur", hex);
    const W = [[0, 5.2], [0.10, 7.4], [0.20, 17.4], [0.30, 16.4], [0.50, 12.6], [0.75, 14.6], [0.92, 17.6], [1, 15]], w = [0, 0, 0, 0];
    p.grid(p.seg(12, 6), p.far ? 6 : 12, (s, t, o) => {
      const e = (s - 0.5) * 2, y = knMix(hem, 149, t), d = 1 - t, tooth = Math.abs(Math.sin(t * 34)) * 1.3 * Math.abs(e) ** 3, x = (knAlong(W, t) * wide + tooth) * e, back = (knWaist(Math.min(147, Math.max(98, y)), w), w[2]);
      o.x = x, o.y = y - (t < 0.24 ? Math.abs(e) ** 2 * 5 : 0), o.z = -1 - (back + 6.6 - hug * 3.4 + d * (7 - hug * 5.4)) * Math.pow(Math.max(0.1, 1 - Math.pow(Math.abs(x) / 30, 2.2)), 0.45) + Math.sin(e * 9) * 0.5, o.flutter = 0.08 * d * d, o.shade = (0.72 + 0.42 * Math.abs(e)) * (1 + 0.10 * Math.sin(e * 17 + t * 9));
    }, { flip: true, thick: 1.2 });
    tail && p.with({ flutter: 0.1 }, () => p.on(knB.hem).tube([[0, hem + 7, -24], [1, hem - 6, -26], [0, hem - 18, -25]], [[2.2, 1.6], [3.2, 2.4], [0.6, 0.5]], { seg: 7 }));
  }
  // Iron or bronze splints on leather round the forearms or the shins
  function knSplints(p, leg, { hex = knPot.steel, under = 0x4a2c1a, trim = knPot.brass } = {}) {
    for (const k of xe) {
      const a = leg ? 1.16 : 1.22, b = leg ? 1.86 : 1.86, off = leg ? 1.9 : 2.0;
      leg && (p.dirt = 0.35), p.use("leather", under), knLimb(p, k, leg, a, b, off, { seg: 9, step: 0.35 });
      if (p.far) { p.use("steel", hex), knLimb(p, k, leg, a + 0.05, b - 0.05, off + 0.5, { seg: 7, step: 0.3, arc: leg ? [-1.1, 1.1] : [k * 1.57 - 1.3, k * 1.57 + 1.3] }); continue; }
      for (let i = 0; i < 5; i++) { const c = (leg ? 0 : k * 1.57) + (i - 2) * 0.52; p.use("steel", hex), knLimb(p, k, leg, a + 0.04, b - 0.04, off + 0.7, { seg: 1, step: 0.7, arc: [c - 0.17, c + 0.17], thick: 0.5 }); }
      p.use("brass", trim); for (const t of [a + 0.08, b - 0.12]) knLimb(p, k, leg, t, t + 0.06, off + 1.1, { seg: 9 });
    }
    p.dirt = 1;
  }
  // The skin of a wolf or a bear with its head drawn over the brow
  function knBeastHood(p, hex = 0x5a4a3c, bear = 0) {
    p.on((x, y) => [3, 4, knStep(148, 158, y)]);
    knFurs(p, hex, [[142, 18.4, 10, 17, -2], [152, 13.0, 8.6, 14.0, -1.4], [160, 11.6, 9.6, 13.4, -0.8], [168, 11.6, 11.2, 13.4, -0.6], [175, 10.8, 11.4, 12.8, -0.6], [181, 7.9, 8.4, 9.4, -0.6], [184.8, 2, 2, 2.6, -0.8]], { arc: [0.74, knTau - 0.74], seg: 18, rag: 4, teeth: 13, tip: 1.16 });
    p.on(4).use("fur", hex);
    // Brow, muzzle and jaw of the beast stand out over the man's forehead
    const w = bear ? 1.16 : 1, m = bear ? 0.9 : 1.1;
    p.loft([[170.6, 8.8, 12.6, 6, 0], [175, 9.8 * w, 14.0, 8, 0], [180.6, 8.6 * w, 12.4, 8.4, -0.4], [185.2, 3.4, 4.6, 4.4, -0.8]], { seg: 14, cap: "t", fold: (th) => Math.sin(th * 9) * 0.45 });
    p.tube([[0, 178.4, 8], [0, 176.8, 14], [0, 174.6, 14 + 7 * m], [0, 173.4, 14 + 9.4 * m]], [[6.4 * w, 4.8], [5.2 * w, 4.4], [3.4 * w, 3.0], [2.2 * w, 1.9]], { seg: 9 });
    p.use("leather", 0x18110d), p.ball(0, 175.0, 14 + 9.8 * m, 2.1 * w, 1.7, 1.4, 7, 5), xe.forEach((k) => p.ball(k * 4.9 * w, 179.6, 12.4, 1.5, 1.2, 1.1, 6, 4));
    p.use("bone", 0xe2d8ba); for (const k of xe) for (const [z, l] of [[21.4 * (bear ? 0.94 : 1), 5.0], [18.6, 3.6], [16, 3.2]]) p.tube([[k * 3.2 * w, 172.4, z], [k * 3.4 * w, 172.6 - l, z + 0.5]], [0.95, 0.1], { seg: 4, cap: "" });
    p.use("fur", hex); for (const k of xe) bear ? p.ball(k * 8.8, 185.4, -1, 3.6, 3.8, 1.8, 7, 5) : p.tube([[k * 6.6, 181, -1], [k * 8.6, 188, -1.6], [k * 9.2, 194.4, -2.4]], [[3.1, 1.6], [2.4, 1.2], [0.3, 0.2]], { seg: 6 });
  }
  {
    const P = knPot, pelt = [0x6e523a, 0x8a6a4a, 0x4e3a2a, 0x7a6248], fur = [0x8a6a48, 0x7a6e5e, 0x6e523a, 0x8f7a58], cloth = [0xa8956e, 0x7a5a3c, 0x91897a, 0x7b7146], ROW = 1;
    // ----- Helmets -----
    const wings = (p, s = 1) => {
      // Two swan's wings swept up and back, three rows of feathers
      p.on(4);
      for (const k of xe) for (let i = 0; i < (p.far ? 4 : 6); i++) {
        const u = i / (p.far ? 3 : 5), l = knMix(24, 13, u) * s, a = -0.18 - u * 0.95;
        p.use("plume", i % 2 ? 0xe0d8c4 : 0xc6bca6), p.at(k * 10.4, 171.4 - u * 1.4, -1 - u * 3.4, 0, k * 0.52, 0, () => p.grid(2, p.far ? 3 : 5, (q, t, o) => { const wd = 3.3 * s * Math.sin(Math.PI * Math.min(0.97, 0.16 + t * 0.80)), y = Math.cos(a) * l * t, z = Math.sin(a) * l * t - 3.6 * t * t * s; o.x = k * (t * 5.4 - t * t * 3) * s, o.y = y + (q - 0.5) * 2 * wd * Math.sin(-a), o.z = z + (q - 0.5) * 2 * wd * Math.cos(a), o.shade = 0.84 + 0.26 * t; }, { thick: 0.5 }));
      }
      p.use("brass", P.gold); for (const k of xe) p.ball(k * 10.9, 170.6, -1.8, 1.5, 3.4, 4.4, 9, 5);
    };
    const horns = (p, s = 1) => { p.on(4); for (const k of xe) p.use("bone", 0xd8c9a2), p.tube([[k * 9.4, 172.4, 0], [k * 14.6 * s, 172.8, 0.6], [k * 19.4 * s, 176.6, 1.4], [k * 21.6 * s, 183.6, 2], [k * 20.4 * s, 191.4, 2.4]], [3.0, 2.8, 2.2, 1.4, 0.25], { seg: 7 }), p.use("brass", P.bronze), p.tube([[k * 8.6, 172.3, 0], [k * 11.6, 172.6, 0.2]], 3.5, { seg: 8 }); };
    // A dome of four plates in a frame, a keel from brow to nape and rings round the eyes. boar: the beast on the ridge of a rich man's helm
    const spect = (p, { hex = P.steel, trim = P.bronze, eyes = 1, boar = 0, keel = 1 } = {}) => {
      const metal = trim === P.iron || trim === P.steel ? "steel" : "brass";
      p.on(4).use("steel", hex), p.loft([[166.8, 10.2, 11.3, 11.8, 0], [171.6, 10.1, 11.2, 11.7, 0], [176.8, 8.7, 9.7, 10.2, 0], [181.4, 5.7, 6.4, 6.8, 0], [184.2, 1.6, 1.8, 1.9, 0]], { seg: 17, smooth: 2, cap: "t" });
      p.use(metal, trim), p.loft([[166.0, 10.6, 11.7, 12.2, 0], [169.6, 10.7, 11.8, 12.3, 0]], { seg: 17, thick: 0.6 });
      const over = (q, r) => { const e = q ? 11.4 : 9.9; p.at(0, 0, 0, 0, q, 0, () => p.tube([[-e, 169, 0], [-e * 0.985, 172, 0], [-e * 0.87, 176.8, 0], [-e * 0.58, 181.5, 0], [0, 184.5, 0], [e * 0.58, 181.5, 0], [e * 0.87, 176.8, 0], [e * 0.985, 172, 0], [e, 169, 0]], [r], { seg: 5, up: [0, 0, 1], cap: "" })); };
      keel && (over(Math.PI / 2, [1.3, 0.8]), over(0, [1.2, 0.45]));
      if (eyes) for (const k of xe) p.use(metal, trim), p.tube(Array.from({ length: p.far ? 7 : 11 }, (_, i, L) => { const a = i / (p.far ? 6 : 10) * knTau, x = 4.4 + 4.0 * Math.cos(a); return [k * x, 163.8 + 3.0 * Math.sin(a), 12.4 - 0.056 * x * x]; }), [[0.8, 0.7]], { seg: 5, cap: "", up: [0, 0, 1] });
      p.use(metal, trim), p.tube([[0, 168.6, 12.6], [0, 163, 13.4], [0, eyes ? 160.2 : 158.4, 13.6]], [[1.3, 0.7], [1.2, 0.7], [1.9, 0.7]], { seg: 5 });
      if (!p.far) p.use(metal, trim), Array.from({ length: 12 }, (_, i) => { const a = (i + 0.5) / 12 * knTau; p.ball(Math.sin(a) * 10.9, 167.8, Math.cos(a) * (Math.cos(a) > 0 ? 12 : 12.5), 0.6, 0.6, 0.6, 5, 3); });
      if (boar) p.use("gild", P.gold), p.tube([[0, 185.6, 9.4], [0, 188.4, 5.4], [0, 190.4, 0], [0, 188.8, -5.4], [0, 186.4, -8.6]], [[1.1, 1.0], [1.7, 1.9], [1.8, 2.5], [1.6, 2.0], [0.5, 0.5]], { seg: 6, up: [1, 0, 0] });
    };
    const mailed = (p, q) => knAventail(p, { hex: q?.mail || P.mail, open: q?.open ?? 0.66 });
    const H = { ...knHats,
      fur: (hex, dye = 1, band = pelt[0]) => knHat((p) => { p.on(4).use("wool", hex, dye), p.loft([[167.4, 9.9, 10.5, 11.5, 0], [173, 10.1, 10.8, 11.6, 0], [178.8, 7.4, 7.8, 8.8, -0.6], [182.4, 2.4, 2.6, 3.4, -1.6]], { seg: 14, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 6) * 0.3 }), p.on(4), knFurs(p, band, [[165.6, 11.2, 11.9, 12.7, 0], [167.4, 12.9, 13.6, 14.4, 0], [170.4, 12.7, 13.3, 14.2, 0], [172.4, 10.6, 11.2, 12.2, 0]], { seg: 18, rag: 1.2, teeth: 21, tip: 1.0 }); }, "rim"),
      beast: (hex, bear) => knHat((p) => knBeastHood(p, hex, bear), "rim", { plume: 1 }),
      spect: (q) => knHat((p) => { spect(p, q), q?.horns && horns(p, q.horns), q?.wings && wings(p, q.wings); }, "rim", { plume: q?.wings || q?.boar ? 1 : 0 }),
      spectMail: (q) => knHat((p) => { mailed(p, q), spect(p, q), q?.horns && horns(p, q.horns), q?.wings && wings(p, q.wings); }, "none", { plume: q?.wings || q?.boar ? 1 : 0 }),
      // A band of braid round loose hair
      band: () => knHat((p) => { p.on(4).use("wool", 1, 1), p.loft([[168.6, 9.9, 10.5, 11.6, 0.1], [171.2, 9.9, 10.4, 11.5, 0.1]], { seg: 15, thick: 0.5 }); }, "all"),
    };
    // ----- Clothes -----
    // Shirt, tunic with braid at hem and wrists, wound legs. v: 0 and 2 dyed, 1 and 3 oat, walnut or grey with a broad dyed band
    const tunic = (v, more = {}) => ["tunic", { hex: v % 2 ? cloth[(v >> 1) + (v > 1 ? 1 : 0)] : [1, 0, 0.86][v % 4], dye: v % 2 ? 0 : 1, hem: 62, hose: [P.brown, 0x6a6152, 0x55493a, P.brown][v % 4], wraps: [0xa8956e, 0x8a7a5c, 0xb3a37c, 0x7c6a50][v % 4], long: 1.86, ...more }];
    const braid = (p, v, hem, cuffs = 0, off) => (v % 2 && knHemBand(p, hem, 1.4, { wide: 10 }), knBraidHem(p, hem, ROW, { low: v % 2 ? 2.4 : 1.2, h: p.far ? 5 : 6, cuffs, off }));
    // Mail over a dyed tunic; its edge is cut in points
    const byrnie = (more = {}) => ["mail", { surcoat: 0, hem: 80, skirt: 24, sleeves: 0.98, under: 1, udye: 1, hose: P.brown, ...more }];
    const zigzag = (p, hem, off, hex = P.mail) => { if (p.far) return; p.use("mail", hex).on(knSkirtBone); const c = knSewn(p, hem); c && c.lift(() => p.grid(56, 1, (s, t, o, i) => { c.at(c.A[0] + (c.A[1] - c.A[0]) * Math.min(s, 0.99999), c.Y[0], 0.15, o), t || (o.y -= i % 2 ? 4.6 : 0.4); })); };
    // Small plates laced into a vest, worn over mail
    const vest = (p, { hex = P.steel, off = 3.4, lo = 98, hi = 143, trim = P.bronze, skirts = 2 } = {}) => {
      knGrain(p, 0.72, 1.12, () => { knCuirass(p, { hex, mat: "lames", off, lo, hi, ridge: 0 }); for (let i = 0; i < skirts; i++) p.use("lames", hex), knGirdle(p, lo - 6.6 - i * 6.6, lo + 1 - i * 6.6, off + 1.6 + i * 1.7); });
      p.use("leather", 0x5a2c1c); if (!p.far) for (let i = 0; i < skirts; i++) knGirdle(p, lo - 7.6 - i * 6.6, lo - 6.0 - i * 6.6, off + 1.9 + i * 1.7);
      for (const k of xe) p.on(2).use("leather", 0x5a2c1c), p.tube([[k * 10.6, 139, 13.4 + off * 0.6], [k * 11.6, 147, 9 + off * 0.5], [k * 11.8, 151, 0], [k * 11.4, 146, -10.6 - off * 0.5]], [[2.1, 0.7]], { seg: 4, up: [0, 0, 1] }), p.use("brass", trim), p.ball(k * 10.6, 138.4, 14.2 + off * 0.6, 1.5, 1.5, 0.9, 7, 4);
    };
    // Open jerkin of thick hide, laced over the breast, its edges turned and stitched
    const jerkin = (p, v, { hem = 80, hex = [0x7a4c2a, 0x5c4030, 0x8a6238][v % 3], gap = 0.17, off = 4.2 } = {}) => {
      p.use("leather", hex), knCoat(p, { hem, off, flare: 4.2, folds: 0.25, seed: 2, arc: [gap, knTau - gap], thick: 1.0, top: 150 }), knLacing(p, off + 0.9, { lo: 111, hi: 139, half: 3.4 });
      if (p.far) return; const c = knSewn(p, hem); p.use("leather", 0x3c2616).on(knSkirtBone), c.lift(() => p.grid(c.cols, 1, (s, t, o) => c.at(c.A[0] + (c.A[1] - c.A[0]) * Math.min(s, 0.9999), c.Y[0] + t * 2.4, 0.4, o)));
    };
    // Twisted rings of gold or bronze on the arm
    const rings = (p, hex = P.gold, at = [1.52, 1.62]) => { p.use("brass", hex); for (const k of xe) for (const t of at) knLimb(p, k, false, t, t + 0.045, 2.6, { seg: 9, step: 0.05, thick: 0.6 }); };
    const wristbands = (p) => { p.use("leather", 0x5a3c26); for (const k of xe) knLimb(p, k, false, 1.36, 1.86, 1.1, { seg: 9, step: 0.12, thick: 0.5 }); p.far || thongs(p); };
    const thongs = (p) => { p.use("leather", 0x2c1b10); for (const k of xe) for (const t of [1.42, 1.56, 1.70, 1.80]) knLimb(p, k, false, t, t + 0.03, 1.7, { seg: 8, step: 0.04 }); };
    // Paint of war on bare skin: bars of the army's colour over breast and arms
    const paint = (p) => { p.use("skin", 1, 1); for (const k of xe) for (const t of [0.42, 0.56]) knLimb(p, k, false, t, t + 0.07, 0.35, { seg: 8, step: 0.08 }); };
    // Boards painted in the colours of the clan. pic 0: the arms, 1 to 4: whorls, a cross, halves, a ring (03y, spare parts of the border's cell).
    // The hide of the face is turned over the rim, so the colour shows from behind too
    // A long shield and a board share their key between foot and saddle (04x-roster), so its size may not ask for the horse: riders who carry one bring their own (kit.shield)
    const board = (p, c, r, { R = 37, pic = 0, hex = P.iron, rim = 0xa8875a, rider = c.horse } = {}) => {
      rider && (R *= 0.87); const g = p.grid, at = [null, [-64, -77], [64, -77], [-64, 77], [64, 77]][pic];
      if (at) p.grid = function (n, m, f, q) { return g.call(p, n, m, p.mat !== knMat.painted ? f : (s, t, o, i, j) => { f(s, t, o, i, j); const U = (o.u * 4 - 0.5) / 0.48, V = (o.v * 8 - r - 0.5) / 0.48; o.u = (3.5 + (at[0] + U * 47) / 256) / 4, o.v = (r + 0.5 + (at[1] + V * 47) / 256) / 8; }, q); };
      try { knShield.round(p, c, r, { R, rim: "leather", rimHex: rim, boss: 1, hex }); } finally { delete p.grid; }
      p.on(22).use("leather", 1, 1), p.grid(p.far ? 12 : 22, 1, (s, t, o) => { const a = -s * knTau, q = 0.66 + 0.31 * (1 - t); o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 7.7 - 5 * q * q, o.shade = 0.92 + 0.1 * Math.sin(a * 22); });
    };
    // The banner of the raven: straight at the pole, round at the outer edge, tongues of cloth below, a gilded beast on top
    const raven = (p, bone, row) => {
      p.on(bone).use("wood", 0x6a4426), p.tube([[0, -98, 0], [0, 60, 0], [0, 214, 0]], [2.0, 1.9, 1.6], { seg: 6 }), p.use("brass", P.bronze); for (const y of [20, 110, 203]) p.tube([[0, y - 2, 0], [0, y + 2, 0]], 2.5, { seg: 7 });
      p.on(24).use("wood", 0x6a4426), p.tube([[0, 210, 3], [0, 210, -104]], [1.7, 1.2], { seg: 5 }), p.use("gild", P.gold), p.ball(0, 210, -106, 2.6, 2.6, 3.4, 7, 4);
      p.with({ mat: knMat.arms, col: [1, 1, 1], dye: 1, bone: [24, 24, 0] }, () => p.hang(4, () => p.grid(p.far ? 9 : 20, p.far ? 4 : 8, (s, t, o) => { const h = 100 * (1 - 0.62 * s ** 2.2); o.z = -2 - s * 98, o.y = 208 - h * (1 - t), o.x = Math.sin(s * 5 + t) * 2.4 * (1 - t), o.flutter = 0.55 * (1 - t), o.u = (2 + 0.03 + 0.94 * s) / 4, o.v = (row + 0.5 + (0.5 - (1 - h * (1 - t) / 100)) * 0.96) / 8; })));
      for (let i = 0; i < 7; i++) { const s = (i + 0.4) / 7, y = 208 - 100 * (1 - 0.62 * s ** 2.2), z = -2 - s * 98; p.use(i % 2 ? "linen" : "wool", i % 2 ? P.cream : 1, i % 2 ? 0 : 1).on(24), p.with({ flutter: 0.6 }, () => p.tube([[0, y + 2, z], [0.8, y - 9, z - 2], [0, y - 19, z - 5]], [[2.0, 0.5], [2.6, 0.4], [0.5, 0.3]], { seg: 4, up: [1, 0, 0] })); }
      p.on(bone).use("gild", P.gold), p.tube([[0, 213, 0], [0, 219, 0]], [2.6, 1.4], { seg: 7 }), p.tube([[0, 220, -9], [0, 221.6, -3], [0, 223, 3], [0, 228.4, 6.4], [0, 229.4, 10], [0, 227.6, 14.6]], [[0.4, 0.5], [2.0, 2.4], [2.2, 2.8], [1.8, 1.9], [1.7, 1.8], [0.3, 0.3]], { seg: 6, up: [1, 0, 0] }); for (const k of xe) p.tube([[k * 1.4, 223.6, 2], [k * 5, 231, -4], [k * 6.4, 238, -11]], [[1.0, 2.8], [0.8, 3.2], [0.2, 0.5]], { seg: 5, up: [k, 0, 0] });
    };
    const bare = ["skin", 0xd8aa86, 0], gold = { trim: P.gold };
    knDress("fjord", {
      people: { skin: 0xd8aa86, hair: [0x9a5426, 0xc79a56, 0x7a4320, 0xb48444], beard: [3, 4, 2, 4, 3], cut: [2, 2, 1, 2] },
      worker(p, c, o) {
        const v = c.variant;
        if (c.female) return knWorker(p, c, o), v % 2 ? knPinned(p, { hem: 78, low: 128, over: 0.6, pin: P.bronze }) : knShag(p, fur[v], { low: 139, paws: 0 });
        knSuit.tunic(p, { ...o, ...tunic(v, { long: 1.24, hem: 68 })[1] }), braid(p, v, 68), knKitbag(p, { off: 2.4, knife: 1, bag: v % 2 ? 0x9a8a68 : 0 }), v % 2 ? knGugel(p, { low: 129 }) : v === 0 && knShag(p, fur[3], { low: 139, paws: 0 });
      },
      workerHair: (woman, v) => woman ? v % 3 === 0 ? "rim" : "all" : v % 2 ? "rim" : "all",
      workerHat(p, c, v) { c.female ? knKerchief(p, v) : v % 2 && H.fur(1, 1, pelt[v]).build(p); },
      weapons: { spear: (p, c, o) => { knWeapon.spear(p, c, { leaf: 1.3 }), p.on(21).use("steel", P.iron), xe.forEach((k) => p.tube([[0, 110, 0], [0, 112, k * 5.4]], [0.9, 0.3], { seg: 4 })), o.far && knPennon(p, 102, o.far, o.r); }, axe: (p, c) => knWeapon.axe(p, c, { haft: c.horse ? 1.2 : 1.08, big: 1.05, beard: 1 }) },
      // Round painted boards for all, larger and richer for better men
      shields: {
        round: (p, c, r) => board(p, c, r, { R: 37, pic: 1 }), buckler: (p, c, r) => board(p, c, r, { R: 25, pic: 2 }),
        kite: (p, c, r) => board(p, c, r, { R: 39, pic: 0, rider: 0 }), heater: (p, c, r) => board(p, c, r, { R: 37, pic: 3 }),
        tower: (p, c, r) => board(p, c, r, { R: 43, pic: 4, hex: P.brass, rim: 0xb68a42 }),
      },
      standard: (p, bone, row) => raven(p, bone, row),
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // A farmer who took his club: patched wool, a hood or a sheepskin, a knife and bread
        militia: { looks: 4, suit: (v) => tunic(v, { hem: 68 }), over: (p, o) => { braid(p, o.v, 68, 1.86, 2.0), knPatches(p, 68, [[0.5, 84, 0.34, 11, 0x8a7a5c], [-2.5, 90, 0.3, 9, 0x6a5a44]]), knKitbag(p, { off: 2.6, knife: 1, bag: 1 }), o.v === 0 ? knShag(p, fur[3], { low: 138, paws: 0 }) : o.v % 2 && knGugel(p, { low: 127 }); }, hats: [H.fur(1), H.bare(), H.hood("wool", 1, 1), H.band()] },
        // Grey cloak would hide him; the clan's red hood says whose he is
        pathfinder: { suit: (v) => tunic(1 + 2 * (v % 2), { hem: 70 }), over: (p, o) => { jerkin(p, o.v, { hem: 88 }), knBelt(p, { off: 5.2 }), braid(p, 1, 70, 1.86, 2.0), knKitbag(p, { off: 5.2, seax: 1, gourd: 1 }), knGugel(p, { low: 126, out: 3.2 }); }, hats: [H.hood("wool", 1, 1, { peak: 0 }), H.fur(1, 1, pelt[1])] },
        spearman: { looks: 4, suit: (v) => tunic(2 * (v % 2), { hem: 58, hex: [1, 0.86, 1.1, 0.95][v], dye: 1 }), over: (p, o) => { p.use("quilt", [0xa8956e, 0x7a5a3c, 0x91897a, 0x9a8252][o.v]), knCoat(p, { hem: 80, off: 3.4, flare: 4.2, folds: 0.3, seed: 2 }), knHemBand(p, 80, 3.4, { wide: 4, mat: "leather", hex: 0x4a2c1a, dye: 0 }), braid(p, 0, 58, 1.86, 2.2), knBelt(p, { off: 4.8 }), knKitbag(p, { off: 4.8, seax: 1, bag: o.v % 2 }), o.v % 2 ? knShag(p, fur[o.v], { low: 137, over: 2 }) : knGugel(p, { low: 129, out: 2.4 }); }, hats: [H.spect({ hex: P.iron, trim: P.iron, eyes: 0 }), H.fur(1, 1, pelt[1]), H.nasal({ trim: P.bronze, spangen: 1 }), H.nasalMail({ trim: P.iron })] },
        // The good plain warrior: mail, a dyed tunic with braid, sword at the hip, a cloak for every second man
        swordsman: { looks: 4, suit: (v) => byrnie({ hose: [P.brown, 0x6a6152, 0x55493a, P.brown][v] }), over: (p, o) => { zigzag(p, 80, 1.7), braid(p, 0, 56, 1.90, 2.4), knScabbard(p, 70), knBelt(p, { off: 3.8, h: 4.4, metal: P.bronze }), knKitbag(p, { off: 3.8, seax: 1 }), o.v % 2 || (knWaistband(p, { off: 3.6 }), knShag(p, fur[o.v], { low: 138, over: 1.6 })); }, back: (p, o) => o.v % 2 && knPinned(p, { hem: 60, over: 2.2, low: 131, pin: P.bronze }), hats: [H.spectMail({ hex: P.iron, trim: P.bronze, eyes: 0 }), H.spectMail({ hex: P.steel, trim: P.iron }), H.nasalMail({ trim: P.bronze, spangen: 1 })] },
        manatarms: { suit: (v) => byrnie({ hem: 74, skirt: 18, hose: 0x55493a }), over: (p, o) => { vest(p, { hex: [P.iron, P.steel, 0x8d8a86][o.v], off: 3.8, skirts: 1 }), braid(p, 0, 56, 0), knSplints(p, false, {}), knScabbard(p, 62), knWaistband(p, { off: 6.0 }), knShag(p, fur[o.v], { low: 138, over: 3 }); }, hats: [H.spectMail({ trim: P.bronze, horns: 0.94 }), H.spectMail({ trim: P.iron, hex: P.iron, horns: 0.94 }), H.spectMail({ trim: P.bronze })] },
        // The better soldier: long mail, splinted arms and legs, a furred cloak
        guard: { suit: () => byrnie({ hem: 68, skirt: 14, hose: 0x55493a }), over: (p, o) => { zigzag(p, 68, 1.7), braid(p, 0, 54, 0), vest(p, { hex: o.v === 1 ? 0xa59a88 : P.steel, off: 3.6, skirts: 0, lo: 104 }), knSplints(p, false, { trim: P.bronze }), knSplints(p, true, { trim: P.bronze }), knScabbard(p, 70), knWaistband(p, { off: 5.4, tail: 0 }), knBelt(p, { off: 6.0, h: 3.6, metal: P.gold }); }, back: (p, o) => knPinned(p, { hem: 50, over: 3.8, wide: 23, realm: o.r, border: 1, low: 133 }), hats: [H.spectMail({ trim: P.bronze }), H.spectMail({ trim: P.gold, hex: P.bright })] },
        // The splendid one: gilded scales, a white bear on his shoulders, swan's wings on his helm
        champion: { suit: () => byrnie({ hem: 74, skirt: 24, under: 1, hose: 0x55493a, hex: P.bright }), over: (p, o) => { braid(p, 0, 50, 0), vest(p, { hex: o.v % 2 ? P.bright : P.gilt, off: 3.8, trim: P.gold, skirts: 2 }), knSplints(p, false, { hex: P.gilt, trim: P.gold }), knSplints(p, true, { hex: P.bright, trim: P.gold }), knWaistband(p, { off: 6.4, tail: 0 }), knBelt(p, { off: 7.0, h: 3.6, metal: P.gold }); }, back: (p, o) => { knCape(p, { hem: 34, wide: 25, realm: o.r, border: 1, hex: 1.08 }), knShag(p, knPick(o.v, 0xc9bda4, 0x9a8c78, 0x5a4634), { low: 136, over: 4.2, open: 0.74, rag: 4.6 }); }, hats: [H.spectMail({ hex: P.bright, ...gold, wings: 1.12 }), H.spectMail({ hex: P.bright, ...gold, boar: 1 })] },
        // Bare arms, an open jerkin of hide, a wolf over one shoulder
        axeman: { looks: 4, suit: (v) => tunic(2 * (v % 2), { hem: 60, hex: [1, 0.9, 1.08, 0.96][v], dye: 1, sleeve: bare, long: 0.4 }), over: (p, o) => { jerkin(p, o.v, { hem: 82 }), braid(p, 0, 60), knWaistband(p, { off: 5.6, tail: 0 }), knBelt(p, { off: 6.2, h: 3.2, metal: P.bronze }), knKitbag(p, { off: 6, horn: o.v % 2, seax: 1 }), knShag(p, fur[o.v], { low: 139, over: 2.6, rag: 4 }), wristbands(p), rings(p, P.bronze, [0.62]); }, hats: [H.nasal({ trim: P.bronze, spangen: 1 }), H.band(), H.spect({ hex: P.iron, trim: P.bronze, horns: 0.9 }), H.bare()] },
        // The wolf: his head over the brow, his skin down the back, an axe in each hand
        raider: { suit: (v) => tunic(0, { hex: [1, 0.88, 1.06][v], dye: 1, hem: 64, sleeve: bare, long: 0.34 }), over: (p, o) => { jerkin(p, o.v + 1, { hem: 90, gap: 0.34 }), braid(p, 0, 64), knWaistband(p, { off: 5.6 }), knKitbag(p, { off: 5.6, seax: 1 }), knShag(p, [0xa09482, 0x8a7a66, 0x6b5a48][o.v], { low: 135, over: 2.4, rag: 4.8 }), wristbands(p), paint(p); }, back: (p, o) => knHide(p, [0xa09482, 0x8a7a66, 0x6b5a48][o.v], { hem: 56 }), hats: [H.beast(0xa09482), H.beast(0x8a7a66), H.beast(0x6b5a48)] },
        mauler: { suit: () => byrnie({ hem: 72, skirt: 16, hose: 0x55493a, hex: 0x8c8f93 }), over: (p, o) => { braid(p, 0, 56, 0), knApron(p, { low: 66, hex: [0x7a4c2a, 0x5c4030, 0x6e4a2e][o.v], off: 4.6 }), knSplints(p, false, { hex: P.iron, trim: P.iron }), knSplints(p, true, { hex: P.iron, trim: P.iron }), knWaistband(p, { off: 4.4, apron: 2.2 }), knShag(p, [0x6e523a, 0x4a382a, 0x9a7650][o.v], { low: 134, over: 3.2, rag: 5, open: 0.8 }); }, hats: [H.spectMail({ hex: P.iron, trim: P.iron, horns: 1.05 }), H.spectMail({ hex: P.iron, trim: P.bronze })] },
        zweihander: { suit: (v) => byrnie({ hem: 78, skirt: 26, hose: 0x55493a }), over: (p, o) => { zigzag(p, 78, 1.7), braid(p, 0, 52, 0), vest(p, { hex: [P.steel, 0x9a948a, P.iron][o.v], off: 3.6, skirts: 1 }), knSplints(p, false, { trim: P.bronze }), knSplints(p, true, { trim: P.bronze }), knWaistband(p, { off: 6.0 }), knBelt(p, { off: 6.6, h: 3.4, metal: P.bronze }); }, back: (p, o) => { knCape(p, { hem: 64, wide: 22, hex: 0.96 }), knShag(p, fur[(o.v + 1) % 4], { low: 135, over: 4, open: 0.7, rag: 4.4 }); }, hats: [H.spectMail({ trim: P.bronze, horns: 1 }), H.spectMail({ trim: P.bronze }), H.band()] },
        // Shirt sleeves, a short dyed tunic, his bag of stones and a cap of the clan
        slinger: { suit: (v) => tunic(2 * (v % 2), { hem: 70, long: 1.05, hex: [1, 0.9, 1.08][v], dye: 1, sleeve: ["linen", P.cream, 0] }), over: (p, o) => { braid(p, 0, 70), o.v !== 1 && jerkin(p, o.v, { hem: 92, gap: 0.5, off: 3.8 }), knStones(p), knBelt(p, { off: o.v !== 1 ? 5 : 3, pouch: 0 }), knKitbag(p, { off: 3.4, gourd: 1 }); }, hats: [H.band(), H.fur(1), H.cap("wool", 1, 1, { kind: 2 })] },
        archer: { looks: 4, suit: (v) => tunic(v === 3 ? 2 : 1 + 2 * (v % 2), { hem: 66 }), over: (p, o) => { knBracer(p), braid(p, o.v === 3 ? 0 : 1, 66, 1.86, 2.0), knGugel(p, { low: 126 }), knBelt(p, { off: 3, pouch: 1 }), knKitbag(p, { off: 3, seax: 1, gourd: o.v % 2 }); }, quiver: { hex: 0x7a5230 }, hats: [H.hood("wool", 1, 1, { peak: 0 }), H.band(), H.fur(1, 1, pelt[2])] },
        pikeman: { suit: (v) => byrnie({ hem: 82, skirt: 24, hose: [P.brown, 0x6a6152, 0x55493a][v] }), over: (p, o) => { zigzag(p, 82, 1.7), braid(p, 0, 58, 1.9, 2.4), jerkin(p, o.v, { hem: 98, gap: 0.12, off: 4.4 }), knWaistband(p, { off: 5.8 }), knGugel(p, { low: 129, out: 2.2 }); }, hats: [H.spectMail({ hex: P.iron, trim: P.iron, eyes: 0 }), H.nasalMail({ spangen: 1, trim: P.bronze }), H.spectMail({ trim: P.bronze })] },
        skirmisher: { suit: (v) => tunic(v, { hem: 72, long: 0.9, sleeve: ["linen", P.linen, 0] }), over: (p, o) => { braid(p, o.v, 72), knWaistband(p, { off: 4.2 }), knKitbag(p, { off: 4, gourd: 1, knife: 1 }), knShag(p, fur[o.v], { low: 138, over: 0.6, rag: 4 }); }, back: (p) => knDarts(p), hats: [H.band(), H.fur(1), H.nasal({ trim: P.iron })] },
        javelineer: { suit: (v) => ["gambeson", { hex: [1, 0.88, 1.06][v], dye: 1, hem: 64, hose: P.brown, arm: ["wool", [0xa8956e, 0x91897a, 0x7a5a3c][v], 0] }], over: (p, o) => { knHemBand(p, 64, 2.0, { flare: 5, wide: 5, mat: "leather", hex: 0x4a2c1a, dye: 0 }), knTippet(p, { low: 132 }), knBelt(p, { off: 4 }), knKitbag(p, { off: 4, seax: 1, bag: 1 }), wristbands(p); }, back: (p) => knDarts(p), hats: [H.nasalMail({ trim: P.bronze, spangen: 1 }), H.spectMail({ hex: P.iron, trim: P.iron, eyes: 0 }), H.spectMail({ trim: P.bronze })] },
        outrider: { suit: (v) => tunic(2 * (v % 2), { hem: 74, high: 1.0, hex: [1, 0.9, 1.06][v], dye: 1 }), over: (p, o) => { braid(p, 0, 74, 1.86, 2.0), knKitbag(p, { off: 3, knife: 1 }), knShag(p, fur[o.v], { low: 137, rag: 4 }); }, quiver: { hip: 1 }, hats: [H.fur(1, 1, pelt[0]), H.band(), H.nasal({ trim: P.iron })], horse: { cloth: 1 } },
        crossbow: { suit: (v) => ["gambeson", { hex: [0xa8956e, 0x91897a, 0x8a6a48][v], hem: 66, hose: P.brown, arm: ["wool", 1, 1] }], over: (p, o) => { knHemBand(p, 66, 2.0, { flare: 5, wide: 9 }), knGugel(p, { low: 125, out: 1.2 }), knBelt(p, { off: 3.6 }), knKitbag(p, { off: 3.6, seax: 1, bag: o.v === 1 }); }, quiver: { bolts: 1, hip: 1 }, hats: [H.kettle({ hex: P.iron }), H.nasalMail({ trim: P.iron }), H.fur(1, 1, pelt[2])] },
        halberdier: { suit: (v) => byrnie({ hem: 76, skirt: 20, hose: 0x55493a }), over: (p, o) => { braid(p, 0, 56, 0), vest(p, { hex: [P.steel, P.iron, 0x9a948a][o.v], off: 3.8, skirts: 2 }), knSplints(p, false, {}), knWaistband(p, { off: 6.6 }); }, back: (p) => knPinned(p, { hem: 62, over: 3.8, wide: 21, low: 131, pin: P.bronze }), hats: [H.spectMail({ trim: P.bronze }), H.spectMail({ hex: P.iron, trim: P.iron, eyes: 0 }), H.nasalMail({ trim: P.bronze, spangen: 1 })] },
        // The king's own: long bright mail with gilded edges, his board on his back, the great axe
        huscarl: { suit: (v) => byrnie({ hem: 60, skirt: 10, sleeves: 1.3, hex: P.bright, trim: P.gold, hose: 0x55493a }), over: (p, o) => { p.use("brass", P.gold); const c = knSewn(p, 60); c && (p.on(knSkirtBone), c.lift(() => p.grid(c.cols, 1, (s, t, q) => c.at(c.A[0] + (c.A[1] - c.A[0]) * Math.min(s, 0.99999), c.Y[0] + t * 3, 0.7, q)))), braid(p, 0, 50, 0), knSplints(p, true, { hex: P.gilt, trim: P.gold }), knScabbard(p, 66), knWaistband(p, { off: 4.0 }), knBelt(p, { off: 4.6, h: 3.6, metal: P.gold }), rings(p); }, back: (p, o) => { knCape(p, { hem: 40, wide: 24, realm: o.r, border: 1 }), knShag(p, [0x8d8375, 0xc9b892, 0x5a4634][o.v], { low: 137, over: 3, flat: 4.6, open: 0.7, rag: 4.6 }); }, hats: [H.spectMail({ hex: P.bright, ...gold, boar: 1 }), H.spectMail({ hex: P.bright, ...gold }), H.spectMail({ hex: P.bright, ...gold, wings: 0.9 })] },
        // Bare breast, war paint, a bear's head on his own, its whole skin down his back
        berserker: { suit: (v) => ["tunic", { mat: "skin", hex: 0xd8aa86, dye: 0, hem: 98, flare: 1, sleeve: bare, hose: [P.brown, 0x6a6152, 0x55493a][v], wraps: 0xa8956e, belt: null }], over: (p, o) => { p.use("wool", 1, 1), knCoat(p, { hem: 60, top: 104, off: 1.8, flare: 6, folds: 1, seed: 2 }), braid(p, 0, 60), knFurs(p.on(knSkirtBone), [0x5a4028, 0x4a3426, 0x7a5c40][o.v], [[82, 22.6, 17.4, 19, -0.4], [92, 21.0, 15.4, 17, -0.4], [103, 18.6, 14.2, 14.4, -0.2]], { rag: 6, teeth: 13 }), knWaistband(p, { off: 5.0, y0: 98, y1: 107 }), knBelt(p, { off: 5.6, h: 3, metal: P.bronze }), knKitbag(p, { off: 5.6, horn: 1 }), knShag(p, [0x5a4028, 0x4a3426, 0x7a5c40][o.v], { low: 137, over: 1, open: 0.86, rag: 5 }), wristbands(p), paint(p), rings(p, P.bronze, [0.72]); }, back: (p, o) => knHide(p, [0x5a4028, 0x4a3426, 0x7a5c40][o.v], { hem: 52, wide: 1.12, tail: 0 }), hats: [H.beast(0x5a4028, 1), H.beast(0x4a3426, 1), H.beast(0x7a5c40, 1)] },
        scout: { suit: (v) => tunic(1 + 2 * (v % 2), { hem: 74, high: 1.0 }), over: (p, o) => { braid(p, 1, 74, 1.86, 2.0), knKitbag(p, { off: 3, seax: 1 }); }, back: (p, o) => knPinned(p, { hem: 78, wide: 19, pin: P.bronze }), hats: [H.fur(1, 1, pelt[1]), H.hood("wool", 1, 1, { peak: 0 }), H.band()], horse: { cloth: 1 } },
        rider: { suit: (v) => byrnie({ hem: 80, skirt: 20, hose: P.brown }), over: (p, o) => { braid(p, 0, 60, 1.9, 2.4), knScabbard(p, 66), knBelt(p, { off: 3.8, metal: P.bronze }), knShag(p, fur[o.v], { low: 138, over: 1.8 }); }, back: (p) => knCape(p, { hem: 74, wide: 20 }), hats: [H.spectMail({ trim: P.bronze, eyes: 0 }), H.nasalMail({ spangen: 1, trim: P.bronze }), H.spectMail({ hex: P.iron, trim: P.bronze })], horse: { cloth: 1, long: 1 } },
        lancer: { shield: (p, c, r) => board(p, c, r, { R: 34, pic: 0 }), suit: () => byrnie({ hem: 82, skirt: 16, hose: 0x55493a }), over: (p, o) => { braid(p, 0, 66, 0), vest(p, { hex: o.v ? P.steel : P.bright, off: 3.6, skirts: 1 }), knSplints(p, false, { trim: P.bronze }), knSplints(p, true, { trim: P.bronze }), knBelt(p, { off: 5.6, metal: P.bronze }); }, back: (p, o) => knPinned(p, { hem: 70, wide: 21, over: 3.8, low: 131 }), hats: [H.spectMail({ trim: P.bronze }), H.spectMail({ trim: P.bronze, horns: 0.95 })], horse: { cloth: 1, long: 1, tassels: 1, bard: 1, breed: "courser" } },
        knight: { shield: (p, c, r) => board(p, c, r, { R: 31, pic: 0 }), suit: () => byrnie({ hem: 82, skirt: 14, hex: P.bright, hose: 0x55493a }), over: (p, o) => { braid(p, 0, 68, 0), vest(p, { hex: o.v === 1 ? P.gilt : P.bright, off: 3.8, trim: P.gold, skirts: 2 }), knSplints(p, false, { hex: P.gilt, trim: P.gold }), knSplints(p, true, { hex: P.bright, trim: P.gold }), knBelt(p, { off: 6.4, h: 5, metal: P.gold }); }, back: (p, o) => { knCape(p, { hem: 62, wide: 23, realm: o.r, border: 1 }), knShag(p, fur[(o.v + 1) % 4], { low: 137, over: 4, open: 0.72 }); }, hats: [H.spectMail({ hex: P.bright, ...gold, wings: 1.05 }), H.spectMail({ hex: P.bright, ...gold, horns: 1 })], horse: { trapper: 1, half: 1 } },
        // Raven Hussar: black feathers at the shoulders
        hussar: { suit: () => byrnie({ hem: 82, skirt: 17, hex: P.darkmail, hose: 0x3a332c }), over: (p, o) => { braid(p, 0, 65, 0), vest(p, { hex: P.iron, off: 3.6, trim: P.bronze, skirts: 1 }), knSplints(p, false, { hex: P.iron, trim: P.bronze }), knWaistband(p, { off: 5.8 }); }, back: (p) => { knCape(p, { hem: 76, wide: 21 }), p.on(knB.chest); for (const k of xe) for (let i = 0; i < 6; i++) { const t = i / 5; p.use("plume", i % 2 ? 0x1d1a1e : 0x2c2830), p.tube([[k * (9 + t * 3), 146 - t * 8, -14], [k * (16 + t * 9), 168 - t * 22, -20 - t * 3], [k * (19 + t * 13), 182 - t * 40, -25]], [[2.2, 0.5], [3.4, 0.5], [0.6, 0.2]], { seg: 4, up: [0, 0, 1] }); } knShag(p, 0x2c2726, { low: 137, over: 3.6, open: 0.7, rag: 4.6 }); }, hats: [H.spectMail({ hex: P.iron, trim: P.bronze, wings: 0.9 }), H.spectMail({ hex: P.iron, trim: P.bronze })], horse: { cloth: 1, long: 1, tassels: 1, seat: 2, breed: "palfrey" } },
        monk: { suit: (v) => ["robe", { hex: [P.cream, 0xb3a684, P.linen][v], hem: 12 }], over: (p, o) => { knBraidHem(p, 12, ROW, { low: 2, h: 7 }), knWaistband(p, { off: 4.2 }), knShag(p, fur[(o.v + 1) % 4], { low: 136, over: 0.8, rag: 4 }), knKitbag(p, { off: 4.4, horn: 1 }); }, hats: [H.beast(0xa59a8a), H.hood("wool", 1, 1, { peak: 0 }), H.band()] },
        herald: { suit: (v) => byrnie({ hem: 80, skirt: 24 }), over: (p, o) => { braid(p, 0, 56, 1.9, 2.4), knBelt(p, { off: 4.0, pouch: 0, metal: P.gold }), knKitbag(p, { off: 5, horn: 1, metal: P.gold }), knScabbard(p, 62); }, back: (p, o) => { knHide(p, 0xa09482, { hem: 58, hug: 1 }); }, hats: [H.beast(0xa09482)] },
        marshal: { suit: () => byrnie({ hem: 82, skirt: 15, hex: P.bright, hose: 0x55493a }), over: (p) => { braid(p, 0, 67, 0), vest(p, { hex: P.gilt, off: 3.8, trim: P.gold, skirts: 2 }), knSplints(p, false, { hex: P.gilt, trim: P.gold }), knSplints(p, true, { hex: P.gilt, trim: P.gold }), knWaistband(p, { off: 6.4, tail: 0 }), knBelt(p, { off: 7.0, h: 3.6, metal: P.gold }); }, back: (p, o) => { knCape(p, { hem: 52, wide: 26, realm: o.r, border: 1, hex: 1.08 }), knShag(p, 0xc9bda4, { low: 135, over: 4.2, open: 0.74, rag: 4.8 }); }, hats: [H.spectMail({ hex: P.bright, ...gold, wings: 1.25 })], horse: { trapper: 1, half: 1, mat: "damask" } },
      },
    });
  }
  // Leather bands round bare forearms (Dune and Jade wear them too)
  function knWraps2(p) { p.use("leather", 0x5a3c26); for (const k of xe) knLimb(p, k, false, 1.3, 1.86, 1.0, { seg: 8, step: 0.12 }); p.use("wool", 1, 1); for (const k of xe) knLimb(p, k, false, 1.44, 1.56, 1.8, { seg: 8 }); }
