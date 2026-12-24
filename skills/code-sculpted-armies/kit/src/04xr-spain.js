  // ===== The Crown of Spain: from the wars of the frontier to the first tercios. Slashed sleeves and paned hose in magenta and
  // cream, gold lace, brigandines with gilded nails, buff leather, morions, broad felt hats, the red-purple cross of the orders =====
  {
    const P = knPot, S = knSouth, ROW = 6, ochre = 0xa5823c, black = 0x322c2b, buff = 0xa27a45, brown = 0x634630, ivory = 0xcdbd95, hemp = 0xb09a6a, grey = 0x7d7363;
    const team = ["wool", 1, 1], deep = ["wool", 0.72, 1], pale = ["wool", ivory, 0], dark = ["wool", black, 0], gold = ["wool", ochre, 0], earth = ["wool", brown, 0], raw = ["wool", hemp, 0];

    // ----- Legs -----
    // Knitted stockings, one colour for each leg if one likes, tied below the knee with a ribbon
    function stocks(p, a = pale, b = a, { garter = team, boot = black, high = 1.86, from = 0, bag = 0 } = {}) {
      for (const k of xe) p.use(...(k > 0 ? a : b)), knLimb(p, k, true, from, 1.95, 0.55, { seg: 10, folds: 0.2, bag, seed: k });
      p.use(...a), knRump(p, 0.6);
      if (garter) for (const k of xe) {
        p.use(...garter), knLimb(p, k, true, 1.17, 1.27, 1.4, { seg: 9 }); if (p.far) continue;
        const q = knLimbAt(k, true, 1.22), x = q[0] + k * 6.4, y = q[1]; p.on(knLegBone(k)), p.ball(x + k * 0.6, y, q[2] + 1.4, 1.5, 1.7, 1.9, 7, 5);
        for (const d of xe) p.tube([[x + k * 0.6, y, q[2] + 1.4], [x + k * 1.5, y - 3.4, q[2] + 1.4 + d * 1.8], [x + k * 0.9, y - 8.6 - d, q[2] + 1.4 + d * 2.4]], [[0.7, 1.0], [0.6, 1.5], [0.5, 1.7]], { seg: 5 });
      }
      S.feet(p, boot, { high });
    }
    // Loose breeches of a poor man, gathered at the knee; below them bare shins, cloth bound with cords, or stockings
    function breeches(p, o, { use = earth, below = "wrap", wrap = hemp, boot = 0x5d3d26, bag = 2.4 } = {}) {
      if (below === "bare") p.use("skin", o.skin), xe.forEach((k) => knLimb(p, k, true, 0.9, 2.0, 0.1, { seg: 8 }));
      else p.use("wool", wrap), xe.forEach((k) => knLimb(p, k, true, 0.9, 1.95, 0.5, { seg: 9, folds: 0.2 }));
      if (below === "wrap" && !p.far) { p.use("leather", 0x4a3020); for (const k of xe) for (const d of xe) p.on(knLegBone(k)).tube(Array.from({ length: 9 }, (_, i) => { const t = knMix(1.84, 1.18, i / 8), a = d * i / 8 * 5.4, q = knLimbAt(k, true, t), r = knAlong(knLegR, t) + 1.0; return [q[0] + Math.sin(a) * r, q[1], q[2] + Math.cos(a) * r]; }), 0.5, { seg: 4, cap: "" }); }
      p.use(...use); for (const k of xe) knLimb(p, k, true, 0.02, 1.16, 1.1, { seg: 10, folds: 0.6, bag, seed: k * 2, hip: 0.09 });
      knRump(p, 1), S.feet(p, boot, { high: 1.88 });
    }
    // Paned hose: full cloth under loose bands, a band of lace at the foot. Shorter and flatter than a ball
    function panes(p, { use = team, under = pale, lace = 1, puff = 5.4, to = 0.66 } = {}) {
      const r = (t) => 1.2 + puff * Math.pow(Math.sin(Math.PI * knClamp((t + 0.16) / (to + 0.20))), 0.7), n = p.far ? 5 : 8;
      for (const k of xe) {
        p.use(...under), knLimb(p, k, true, -0.05, to, r, { seg: 12, step: 0.12, hip: 0.07, folds: 0.5, seed: k, shade: (t, th) => p.far ? 1 : 0.72 + 0.28 * Math.abs(Math.sin(th * n / 2)) });
        p.use(...use); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * knTau; knLimb(p, k, true, -0.05, to, (t) => r(t) + 0.9, { seg: p.far ? 2 : 3, step: 0.14, hip: 0.07, arc: [a - knTau / n * 0.33, a + knTau / n * 0.33] }); }
        p.use(...use), knLimb(p, k, true, to - 0.03, to + 0.07, 2.2, { seg: 9 }), lace && !p.far && S.cuff(p, k, true, to - 0.02, to + 0.06, 2.5, ROW, "edge");
      }
      knRump(p, 1.6);
    }
    const boots = (p, hex = 0x4a3020, high = 0.98) => (S.feet(p, hex, { high }), p.use("leather", 0x8a6238), xe.forEach((k) => knLimb(p, k, true, high - 0.05, high + 0.13, (t) => 2.4 + 8 * knStep(high + 0.05, high - 0.05, t) * 0.12, { seg: 9 })));

    // ----- Body -----
    // Sleeves cut open: a full pale sleeve under bands of the coat above the elbow, a close one with a laced cuff below
    function slashed(p, { use = team, under = pale, puff = 2.4, low = use, off = 1.0, cuff = 1 } = {}) {
      const r = (t) => off + 0.7 + puff * Math.sin(Math.PI * knClamp((t + 0.24) / 0.98)), n = p.far ? 4 : 7;
      p.use(...low), knSleeves(p, ...low, off, { from: 0.62, to: 1.9, folds: 0.4 });
      p.use(...under), knSleeves(p, ...under, r, { to: 0.72, folds: 0.4 });
      for (const k of xe) { p.use(...use); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * knTau; knLimb(p, k, false, -0.14, 0.72, (t) => r(t) + 0.8 + 0.8 * knStep(0.3, -0.1, t), { seg: p.far ? 2 : 3, arc: [a - knTau / n * 0.34, a + knTau / n * 0.34] }); } p.use(...use), knLimb(p, k, false, 0.68, 0.78, off + 1.3, { seg: 9 }); cuff && !p.far && S.cuff(p, k, false, 1.72, 1.86, off + 0.7, ROW, "edge"); }
      p.far || (p.use("linen", P.cream), xe.forEach((k) => knLimb(p, k, false, 1.86, 1.95, off + 0.9, { seg: 9 })));
    }
    // The doublet: close to the body, short skirts, gold lace and buttons down the front
    function doublet(p, o, { use = team, hem = 86, off = 1.5, flare = 4.4, lace = "text", ruff = 1, sleeves = "slashed", under = pale, foot = null, puff = 2.4 } = {}) {
      sleeves === "slashed" ? slashed(p, { use, under, puff }) : sleeves && (p.use(...use), knSleeves(p, ...use, 1.2, { to: 1.9, folds: 0.5, bag: 0.5, cuff: ["linen", P.cream, 0] }));
      p.use(...use), knCoat(p, { hem, off, flare, folds: 0.4, seed: o.v });
      lace && S.seam(p, hem, ROW, lace, () => 0, 149.4, hem + 0.6, { wide: p.far ? 5 : 4 }), foot && S.hem(p, hem, ROW, foot, { wide: 4.6 });
      p.use(...use), p.on(knTorsoBone), p.loft([[148.4, 11.4, 7.8, 9.1, -1.5], [152.6, 9.1, 8.2, 9.2, -1.0], [156, 8.4, 8.4, 9.0, -0.4]], { seg: 13, thick: 0.6 });
      ruff && frill(p);
    }
    function frill(p, big = 0) { p.on(3).use("linen", P.cream), p.loft([[155.4, 8.8, 8.8, 9.4, -0.4], [156.2, 11.4 + big, 11.2 + big, 11.8 + big, -0.2], [157.6, 11.6 + big, 11.4 + big, 12 + big, -0.2], [158.4, 8.6, 8.8, 9.2, -0.1]], { seg: 22, fold: (th) => Math.sin(th * 13) * 0.7 }); }
    // Shirt of a poor man: full sleeves rolled to the elbow, open neck
    function shirt(p, o, { use = pale, hem = 74, arm = 0.98, foot = null, off = 1.3 } = {}) {
      knSkinArms(p, o, Math.max(0, arm - 0.3)), p.use(...use), knSleeves(p, ...use, 1.1, { to: arm, folds: 0.6, bag: 1.0 }), p.use(...use), xe.forEach((k) => (knLimb(p, k, false, arm - 0.14, arm + 0.03, 2.4, { seg: 9 })));
      p.use(...use), knCoat(p, { hem, off, flare: 6, folds: 1, blouse: 1.4, seed: o.v }), foot && S.hem(p, hem, ROW, foot, { wide: 5.6 });
      p.use(...use), p.on(knTorsoBone), p.loft([[148.4, 11.5, 7.9, 9.2, -1.5], [151.6, 9.8, 8.6, 9.6, -1.1], [154, 9.2, 9.0, 9.2, -0.6]], { seg: 13, thick: 0.5 });
    }
    // A jerkin without sleeves, laced down the front, with small wings over the shoulders
    function jerkin(p, { use = ["leather", buff, 0], hem = 84, off = 3.6, flare = 3.8, wings = 1, lace = P.cream, foot = null, gap = 0.10 } = {}) {
      p.use(...use), knCoat(p, { hem, off, flare, folds: 0.25, arc: [gap, knTau - gap], thick: 0.8, seed: 2 });
      wings && (p.use(...use), xe.forEach((k) => knLimb(p, k, false, -0.14, 0.20, 3.7, { seg: 10, thick: 0.6 })));
      foot && S.hem(p, hem, ROW, foot, { wide: 4.4 });
      if (p.far || !lace) return;
      p.use("linen", lace).on(knTorsoBone); for (const d of xe) { const L = []; for (let i = 0; i < 9; i++) { const y = 146 - i * 4.6, q = S.skin(d * (i % 2 ? 1 : -1) * 0.14, y, off + 0.6, {}); L.push([q.x, q.y, q.z]); } p.tube(L, [[0.45, 0.35]], { seg: 4, cap: "" }); }
    }
    // Velvet over plates, the heads of the nails gilded: three rows between the borders of lace
    function brigandine(p, o, { use = ["damask", 1, 1], hem = 82, off = 3.2 } = {}) {
      p.use(...use), knCoat(p, { hem, off, flare: 3.0, folds: 0.14, square: 2.4, seed: o.v });
      S.hem(p, hem, ROW, "edge", { wide: 3.6 }), S.seam(p, hem, ROW, "text", () => 0, 146, hem + 1, { wide: 4.4 });
      p.use("gild", P.gold); if (p.far) { for (const y of [94, 116, 134]) knGirdle(p, y, y + 1.6, off + 0.5, { hem, flare: 3 }); return; }
      p.on(knSkirtBone); for (let j = 0; j < 7; j++) { const y = 90 + j * 8.4, n = 14; for (let i = 0; i < n; i++) { const th = (i + 0.5 + (j % 2) * 0.5) / n * knTau, q = S.skin(th, y, off + 0.4, {}, 3); Math.abs(th) > 0.12 && Math.abs(th - knTau) > 0.12 && p.ball(q.x, q.y, q.z, 1.05, 1.05, 1.05, 5, 3); } }
    }
    // A breastplate of the new shape: deep at the belly, cut out for the arms, bands of etched gold down breast and back, straps
    // over the shoulders; two hoops below it and tassets of three lames
    function breast(p, { hex = P.steel, trim = P.gold, off = 3.0, bands = 1 } = {}) {
      const w = [0, 0, 0, 0], lo = 102.6, hi = 148.4;
      const at = (th, t, o, f, e = 0) => {
        const y = lo + (hi - lo) * t, c = Math.cos(th), sn = Math.sin(th), S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.88), belly = f > 0 ? 4.4 * Math.sin(Math.PI * Math.pow(t, 0.56)) + 1.5 * Math.exp(-((sn / 0.12) ** 2)) * Math.sin(Math.PI * Math.pow(t, 0.7)) : 1.8 * Math.sin(Math.PI * Math.pow(t, 1.1)) - 1.2 * Math.exp(-((sn / 0.14) ** 2)) * Math.sin(Math.PI * t);
        knWaist(Math.min(y, 146), w), o.x = (w[0] + off + e) * S(sn) * f, o.y = y - (f > 0 ? 4.6 : 1.6) * knStep(0.80, 1, t) * Math.exp(-((sn / 0.36) ** 2)), o.z = w[3] + f * ((f > 0 ? w[1] : w[2]) + off + belly * Math.abs(c) + e) * S(c) - f * 1.6 * knStep(0.9, 1, t); return o;
      };
      const side = (t) => knMix(1.60, 0.92, knStep(0.36, 0.98, t) * 0.55 + 0.45 * knStep(0.60, 0.92, t));
      for (const f of [1, -1]) {
        p.use("steel", hex).on(knTorsoBone), p.grid(p.seg(14, 7), p.far ? 4 : 10, (s, t, o) => { at((s - 0.5) * 2 * side(t), t, o, f); }, { thick: 0.8 });
        if (!trim) continue; p.use("gild", trim);
        const edge = (g, r, n) => p.tube(Array.from({ length: n + 1 }, (_, i) => { const q = g(i / n); return [q.x, q.y, q.z]; }), r, { seg: 5, cap: "" }), N = p.far ? 5 : 10;
        edge((i) => at((i - 0.5) * 2 * side(1), 1, {}, f, 0.4), [[0.95, 0.95]], N); for (const k of xe) p.far || edge((i) => at(k * side(i), i, {}, f, 0.4), [[0.8, 0.8]], N);
        const strip = (a0, a1, t0, t1, wide) => p.grid(1, p.far ? 3 : 9, (s, t, o) => at(knMix(a0, a1, t) + (s - 0.5) * wide, knMix(t0, t1, t), o, f, 0.9), {});
        strip(0, 0, 0.05, 0.84, f > 0 ? 0.24 : 0.20); if (bands) for (const k of xe) strip(k * 0.42, k * 0.78, 0.05, f > 0 ? 0.90 : 0.93, 0.16);
      }
      p.use("gild", trim || P.brass), knGirdle(p, 101.6, 103.8, off + 1.1); for (const k of xe) p.use("leather", 0x6a4628).on(2), p.tube([[k * 10.6, 141.6, 11.6 + off], [k * 11.4, 146.6, 9.0 + off * 0.6], [k * 12.2, 150.6, 4.4], [k * 12.2, 152.0, -1.6], [k * 11.6, 150.0, -7.6], [k * 11.0, 144.4, -9.8 - off]], [[1.5, 0.45]], { seg: 5, up: [k * 0.2, 0, 1], cap: "" }), p.far || (p.use("gild", trim || P.brass), p.ball(k * 10.6, 142.0, 12.2 + off, 1.5, 1.5, 0.9, 6, 4));
    }
    function cuirass(p, { hex = P.steel, trim = P.gold, off = 3.0, tassets = 1, gorget = 1, bands = 1 } = {}) {
      breast(p, { hex, off, trim, bands }), knFaulds(p, { hex, n: 2, off, trim });
      if (tassets) for (const k of xe) for (let i = 0; i < 3; i++) {
        const at = (s, t, o, more = 0) => { const a = k * 0.60 + (s - 0.5) * (0.98 - i * 0.05), y = 95 - i * 6.6 - 7.8 * (1 - t), r = 21.4 + (95 - y) * 0.26 + more + (t < 0.5 ? 0.6 : 0); o.x = Math.sin(a) * (r + 1.4), o.y = y + 2.4 * (s - 0.5) ** 2 + (i === 2 && t < 0.5 ? 2.2 * Math.abs(s - 0.5) : 0), o.z = Math.cos(a) * (r - 2.0); return o; };
        p.on(knB.front, k > 0 ? knB.thighL : knB.thighR, 0.8).use("steel", hex), p.grid(4, 2, (s, t, o) => at(s, t, o), { thick: 0.8 }), trim && !p.far && (p.use("gild", trim), p.tube([0, 0.25, 0.5, 0.75, 1].map((s) => { const q = at(s, 0, {}, 0.4); return [q.x, q.y, q.z]; }), [[0.6, 0.5]], { seg: 4, cap: "" }));
      }
      gorget && collar(p, { hex, trim });
    }
    // The collar of steel stands low, so that the chin is free above it
    function collar(p, { hex = P.steel, trim = P.gold } = {}) {
      p.use("steel", hex), p.on((x, y) => [2, 3, knStep(149, 156, y)]), p.loft([[143.5, 15.6, 13.0, 12.8, -0.8], [147.4, 13.8, 11.8, 12.3, -0.9], [150.8, 10.9, 10.3, 11.0, -0.7], [154.4, 9.4, 9.5, 9.8, -0.3]], { seg: 15, thick: 0.6 });
      trim && (p.use("gild", trim), p.loft([[153.7, 9.9, 10.0, 10.3, -0.3], [155.0, 9.9, 10.1, 10.3, -0.3]], { seg: 14, thick: 0.4 }), p.far || p.loft([[143.0, 16.1, 13.5, 13.3, -0.8], [144.4, 15.5, 13.0, 12.9, -0.8]], { seg: 15, thick: 0.4 }));
    }
    // Plates of the arm over cloth, and the shoulder
    function arms(p, { hex = P.steel, trim = P.gold, s = 0.96, upper = 1, hand = 0 } = {}) { xe.forEach((k) => (knArmour(p, k, { hex, trim, upper, hand }), knPauldron(p, k, { hex, trim, s, lames: 3 }))); }
    // The skin of a wolf over the shoulders, open in front, its paws knotted on the breast
    function wolf(p, hex) {
      p.use("fur", hex), knCoat(p, { hem: 100, top: 149, off: 5.2, flare: 2, folds: 1.1, arc: [1.75, knTau - 1.75], thick: 1.2, seed: 5, n: 7 });
      xe.forEach((k) => knLimb(p, k, false, -0.2, 0.17, (t, th) => 4.4 + 0.8 * Math.sin(th * 7 + k), { seg: 11, thick: 0.8 })), p.on(knTorsoBone);
      for (const k of xe) p.tube([[k * 15.5, 148.6, 2], [k * 11.6, 144.4, 12.6], [k * 6.0, 138.4, 16.8], [k * 0.8, 133.4, 18.4], [-k * 3.4, 126.6, 18.6]], [[4.4, 1.9], [4.0, 1.8], [2.9, 1.6], [2.2, 1.5], [3.0, 1.7]], { seg: 7, up: [0, 0, 1] }), p.far || (p.use("bone", P.bone), [-1, 0, 1].forEach((d) => p.tube([[-k * 3.4 + d * 1.5, 126.2, 19], [-k * 3.9 + d * 2.0, 122.8, 19.6]], [0.7, 0.15], { seg: 4 })), p.use("fur", hex));
      p.far || (p.use("gild", P.brass), p.ball(0, 133.8, 20.0, 2.0, 2.0, 1.2, 7, 4));
    }
    // The striped blanket of the shepherds over the left shoulder, its fringes at the knee
    function manta(p, { off = 3.4, lane = "wide", front = 92, back = 84, x0 = 0.5, x1 = 18.5 } = {}) {
      const w = [0, 0, 0, 0], z = (x, y, f) => { knWaist(knClamp(y, 98, 147), w); const a = Math.asin(knClamp(x / (w[0] + off), -1, 1)), e = Math.max(off, Math.min(off + 2.6, knWorn(p, f > 0 ? a : Math.PI - a, y) + 0.8)) + (y < 104 ? (104 - y) * 0.16 : 0); return w[3] + f * ((f > 0 ? w[1] : w[2]) + e) * Math.pow(1 - Math.pow(knClamp(Math.abs(x) / (w[0] + e), 0, 0.985), 2.25), 0.444); };
      const at = (q, t, o) => {
        const x = knMix(x1, x0, t), top = 150.6 + off * 0.55 - (x - 5) * 0.34;
        if (q < 0.42) { const y = knMix(front, 144, q / 0.42); o.x = x, o.y = y, o.z = z(x, y, 1) + 0.5 * Math.sin(x * 0.9 + y * 0.1); }
        else if (q > 0.58) { const y = knMix(144, back, (q - 0.58) / 0.42); o.x = x, o.y = y, o.z = z(x, y, -1) - 0.5 * Math.sin(x * 0.9 + y * 0.1); }
        else { const a = (q - 0.42) / 0.16 * Math.PI; o.x = x, o.y = 144 + (top - 144) * Math.sin(a), o.z = knMix(z(x, 144, 1), z(x, 144, -1), (1 - Math.cos(a)) / 2); }
        o.shade = 0.92 + 0.08 * Math.sin(x * 0.9 + q * 6);
      };
      p.on((x, y, zz) => y > 100 ? knTorsoBone(x, y) : [0, zz > 0 ? knB.front : knB.back, knStep(100, 90, y)]).use("arms", 1, 1);
      p.hang(1, () => S.ribbon(p, ROW, lane, 2, p.far ? 5 : 13, at, { across: p.far ? 1 : 4 })), p.use(...team), p.hang(1, () => p.grid(p.far ? 10 : 26, 1, (s, t, o) => { at(s, t, o); const k = s < 0.42 ? -0.6 : s > 0.58 ? 0.6 : 0; o.z += k, o.y -= k ? 0 : 0.6, o.shade = 0.7; }, { flip: true }));
      p.far || (p.use("plume", P.cream), [0, 1].forEach((e) => { for (let i = 0; i < 6; i++) { const q = {}; at(e, (i + 0.5) / 6, q); p.on(e ? knB.back : knB.front).tube([[q.x, q.y + 0.6, q.z], [q.x, q.y - 5, q.z]], [[0.9, 0.5], [1.2, 0.5]], { seg: 4, cap: "" }); } }));
    }
    // The belt of cloth of the common man, wound many times
    const faja = (p, q = {}) => S.sash(p, { a: team, off: 4.2, y0: 97, y1: 109, ...q });
    // The flowered cross, cut out of cloth: two bars whose ends open like lilies. g(dx, dy, o) puts a point on what it is sewn to
    function flower(p, g, size, use) {
      p.use(...use); const h = (q) => { q = Math.abs(q); return size * (0.19 + 0.29 * knStep(0.56, 0.80, q) - 0.50 * knStep(0.82, 1.0, q)); };
      for (const v of [0, 1]) p.grid(p.far ? 1 : 4, p.far ? 8 : 18, (s, t, o) => { const q = (t - 0.5) * 2, a = q * size, b = (s - 0.5) * 2 * Math.max(0.05, h(q)); v ? g(a, -b, o, 0.12) : g(b, a, o, 0); }, {});
    }
    // The outside of a cloak from knCape, so that a cross can lie on its folds
    function onCape(hem, wide, out = 1.3) {
      const W = [0, 0, 0, 0];
      return (a, t, o, more = 0) => {
        const y = knMix(hem, 150, t), d = 1 - t, th = Math.PI + a * knMix(1.02, 1.42, knStep(0.75, 1, t)), w = knMix(wide + 7, 17.6, Math.pow(t, 0.7)), k = Math.sin(a * 11 + 0.7) * 0.62 + Math.sin(a * 19 + 2.2) * 0.3, r = k * (0.4 + 2.5 * d), e = out + more;
        o.x = Math.sin(th) * (w + r * 0.4) * -1, o.y = y, o.z = -5.4 + Math.cos(th) * (knMix(13.5, 9.8, t) + r + e) - d * 9, o.flutter = 0.12 * d * d; const u = knStep(112, 134, y);
        if (u > 0) { knWaist(Math.min(y, 148), W); const x = Math.sin(th) * -(12 + (151 - y) * 0.21) / 0.99; o.x += (x - o.x) * u, o.z += (W[3] - (W[2] + 6.4) * Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(x) / (W[0] + 9), 2.3)), 0.435) - r * 0.5 - e - o.z) * u; }
      };
    }
    function cross(p, { hem, wide, y = 104, size = 19, use = team } = {}) {
      const at = onCape(hem, wide), w = knMix(wide + 7, 17.6, Math.pow((y - hem) / (150 - hem), 0.7)) * 1.02;
      p.on((x, yy) => yy > 132 ? [2, knB.cape, knStep(149, 134, yy)] : [knB.cape, knB.hem, knStep(118, 84, yy)]), p.hang(3, () => flower(p, (dx, dy, o, e) => at(-dx / w, (y + dy - hem) / (150 - hem), o, e), size, use));
    }
    // The cloak of the orders
    const order = (p, o, { hem = 40, wide = 24, use = pale, sign = team, y, size, border = 0 } = {}) => { knCape(p, { mat: use[0], hex: use[1], dye: use[2], hem, wide, realm: o.r, border }), cross(p, { hem, wide, use: sign, y, size }); };
    // A short cape that hangs from the left shoulder
    function cape(p, o, { use = dark, hem = 82, lining = team, border = 0 } = {}) { p.at(3.2, 0, -0.6, 0, -0.34, 0, () => (knCape(p, { mat: use[0], hex: use[1], dye: use[2], hem, wide: 15, realm: o.r, border }))); lining && (p.use(...lining).on((x, y) => [2, 3, knStep(148, 156, y) * 0.8]), p.loft([[148.4, 13.8, 11.8, 13.6, -1.2], [151.0, 12.2, 11.0, 12.4, -1.2], [154.8, 10.2, 10.2, 11, -0.6]], { seg: 15, smooth: 2, thick: 0.6 })); }

    // ----- On the head -----
    // The broad felt hat, its brim turned up on one side, a band of gold and feathers
    function felt(p, { hex = black, dye = 0, band = team, plume = 1, tip = P.cream, wide = 1, up = 1, side = -1, low = 0, tall = 1, turn = 1.45, pl = side } = {}) {
      p.on(4).use("wool", hex, dye);
      const brim = (th, t) => up * 7.4 * Math.exp(-(((Math.atan2(Math.sin(th - side * turn), Math.cos(th - side * turn))) / 0.72) ** 2)) * t * t - 1.4 * low * t;
      p.grid(p.seg(22, 11), p.far ? 1 : 3, (s, t, o) => { const th = Math.PI + s * knTau, b = brim(th, t), r = knMix(10.4, 20.4 * wide, t) - b * 0.62; o.x = Math.sin(th) * r, o.z = Math.cos(th) * (r + 1.0) - 0.2, o.y = 170.6 + b + 1.0 * Math.sin(th * 2 + 0.8) * t; }, { thick: 0.9 });
      p.loft([[169.6, 10.3, 11.4, 12.0, 0], [174, 10.0, 11.0, 11.6, 0], [178.6 + tall, 9.0, 9.8, 10.4, 0], [182 + tall * 1.8, 6.4, 7.0, 7.6, 0], [183 + tall * 1.8, 1.2, 1.2, 1.4, 0]], { seg: 16, smooth: 2, cap: "t", fold: (th, t) => 0.5 * Math.sin(th * 2 + 1) * t });
      p.use(...band), p.loft([[170.8, 10.9, 11.9, 12.5, 0], [174.2, 10.5, 11.5, 12.1, 0]], { seg: 15, thick: 0.4 }), p.use("gild", P.gold), p.ball(side * 9.8, 173.4, 5.2, 1.6, 1.6, 1.6, 7, 4);
      plume && knOstrich(p, { at: [pl * 7.6, 176, pl === side ? 6 : -1], len: 17 + plume * 5, wide: 6.4, hex: 1, dye: 1, tip: tip || null, rise: 0.8 });
    }
    // The long cap of the coast: a bag of wool that falls over the ear or down the back
    function barretina(p, { use = team, side = 1, band = dark } = {}) {
      p.on(4).use(...use), p.loft([[166.6, 10.2, 10.9, 11.7, 0], [171, 10.5, 11.2, 12.0, 0], [176, 9.6, 10.2, 11.2, -0.4], [180.4, 7.2, 7.6, 8.6, -1.6]], { seg: 14, smooth: 2, fold: (th, t) => 0.45 * Math.sin(th * 5 + 1) * t });
      p.tube([[0, 176, -1], [side * 3, 183.4, -3.6], [side * 10.5, 180.6, -8], [side * 13.4, 172, -10.4], [side * 13.2, 164.6, -11]], [[8.4, 9.2], [7.0, 6.6], [5.6, 4.8], [4.4, 3.4], [2.0, 1.6]], { seg: 9, up: [0, 0, 1] });
      p.use(...band), p.loft([[166.0, 10.7, 11.4, 12.2, 0], [169.8, 10.9, 11.6, 12.4, 0]], { seg: 14, thick: 0.5 });
    }
    // A bonnet of cloth, flat, slashed, with a feather lying round it
    function bonnet(p, { use = team, under = pale, feather = P.cream, tilt = 0.16 } = {}) {
      p.on(4), p.at(0, 171, 0, -0.10, 0, tilt, () => {
        p.use(...use), p.loft([[-3.4, 10.4, 11.2, 11.8, 0], [0.2, 13.8, 14.6, 15.2, 0], [3.6, 13.8, 14.4, 15.0, 0], [6.4, 9.4, 10, 10.6, 0], [7.2, 1, 1, 1, 0]], { seg: 18, smooth: 2, cap: "t", fold: (th) => 0.5 * Math.sin(th * 9) }), p.use(...under), p.loft([[-3.8, 10.7, 11.5, 12.1, 0], [-1.0, 11.2, 12.0, 12.6, 0]], { seg: 14, thick: 0.4 });
        if (feather !== null) p.use("plume", feather, feather === 1 ? 1 : 0), p.with({ flutter: 0.03 }, () => p.grid(p.far ? 4 : 11, 2, (s, t, o) => { const a = 0.5 - s * 3.0, r = 14.2 + 0.8 * Math.sin(s * 3), w = 3.6 * Math.sin(Math.PI * knClamp(0.12 + s * 0.86)); o.x = Math.sin(a) * (r + (t - 0.5) * w * 0.9), o.z = Math.cos(a) * (r + (t - 0.5) * w * 0.9), o.y = 4.4 + (t - 0.5) * w * -1.4 + 2.2 * s; }, { thick: 0.5 }));
      });
    }
    // The morion: a high comb, a brim that rises to a point before and behind, gold on every edge, a row of roses
    function morion(p, { hex = P.steel, trim = P.gold, plume = 0, tip = P.cream, comb = 1 } = {}) {
      p.on(4).use("steel", hex);
      const brim = (s, t, o, out = 0) => { const a = Math.PI + s * knTau, c = Math.cos(a), r = knMix(1, 0.66, t); o.x = Math.sin(a) * (13.6 + out) * r, o.z = c * (18.6 + out) * r, o.y = 167.0 + 8.2 * c * c * (1 - t * 0.8) + t * 2.2; return o; };
      p.grid(p.seg(20, 10), p.far ? 2 : 4, (s, t, o) => brim(s, t, o), { thick: 0.6 });
      p.loft([[168.8, 10.3, 12.4, 12.4, 0], [174, 10.1, 11.9, 11.9, 0], [180, 7.9, 9.2, 9.2, 0], [184.6, 3.2, 4.4, 4.4, 0], [185.6, 0.8, 1.2, 1.2, 0]], { seg: 16, smooth: 2, cap: "t" });
      const crest = (a, h) => [0, 172 + Math.sin(a) * (12.4 + 7.4 * h * comb), Math.cos(a) * (11.6 + 1.8 * h)];
      p.grid(p.far ? 6 : 12, 1, (s, t, o) => { [o.x, o.y, o.z] = crest(s * Math.PI, t); }, { thick: 1.1 });
      if (trim) {
        p.use("gild", trim), p.tube(Array.from({ length: p.far ? 7 : 13 }, (_, i) => crest(i / (p.far ? 6 : 12) * Math.PI, 1)), [[0.8, 0.8]], { seg: 5 }), p.loft([[169.4, 10.8, 12.9, 12.9, 0], [172.0, 10.7, 12.7, 12.7, 0]], { seg: 15, thick: 0.35 });
        if (!p.far) { p.tube(Array.from({ length: 25 }, (_, i) => { const q = brim(i / 24, 0, {}, 0.3); return [q.x, q.y + 0.2, q.z]; }), [[0.6, 0.6]], { seg: 4, cap: "" }); for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * knTau; p.ball(Math.sin(a) * 11.1, 170.7, Math.cos(a) * 13.1, 1.2, 1.2, 1.2, 5, 4); } }
      }
      p.use("leather", P.dark), p.far || p.tube([[9.4, 168, 3], [7.4, 158, 5.6], [0, 152.6, 7.6], [-7.4, 158, 5.6], [-9.4, 168, 3]], [[0.7, 0.4]], { seg: 4, cap: "" });
      plume && knOstrich(p, { at: [4.5, 178.6, -8], len: plume, wide: 6, hex: 1, dye: 1, tip });
    }
    // The cabasset: tall as an almond, a short stalk at the top, a narrow brim. chin: the bevor of the foot soldier of the frontier
    function cabasset(p, { hex = P.steel, trim = P.gold, chin = 0, band = 0 } = {}) {
      if (chin) p.on((x, y) => [2, 3, knStep(146, 155, y)]).use("mail", P.mail), p.loft([[139.5, 19.8, 13.6, 14.8, -1], [146, 15.8, 11.8, 13, -1], [151, 11, 10.6, 11.4, -0.6], [157, 9.8, 10.6, 11, 0], [168, 9.8, 9.8, 11.4, 0]], { arc: [0.52, knTau - 0.52], seg: 14, thick: 0.6 }), p.on(3).use("steel", hex), p.loft([[148, 10.6, 13.4, 11, 0], [152, 10.2, 13.6, 11, 0], [156.4, 9.9, 12.4, 11, 0.2], [160, 9.9, 12.0, 11, 0.4]], { arc: [-1.5, 1.5], seg: 12, thick: 0.6, fold: (th) => 0.7 * Math.exp(-((Math.sin(th) / 0.14) ** 2)) });
      p.on(4).use("steel", hex), p.loft([[166.2, 15.0, 16.2, 16.2, 0], [167.0, 15.2, 16.4, 16.4, 0], [168.6, 12.2, 13.4, 13.4, 0], [170.2, 10.3, 11.7, 12, 0]], { seg: 18, thick: 0.6, fold: (th) => Math.cos(th * 2) * 0.5 });
      p.loft([[170, 10.3, 11.7, 12, 0], [176, 9.6, 10.9, 11.2, -0.1], [182, 7.2, 8.3, 8.6, -0.5], [187, 3.6, 4.6, 4.8, -1.0], [189.4, 0.7, 1.0, 1.0, -1.6]], { seg: 16, smooth: 2, cap: "t", fold: (th) => 0.5 * Math.exp(-((Math.sin(th) / 0.12) ** 2)) }), p.tube([[0, 188, -1.6], [0, 191, -3.6]], [0.9, 0.3], { seg: 5 });
      band ? (p.use(...team), p.loft([[170.2, 10.9, 12.3, 12.6, 0], [174.2, 10.5, 11.8, 12.1, 0]], { seg: 15, thick: 0.4 })) : trim && (p.use("gild", trim), p.loft([[170.2, 10.8, 12.2, 12.5, 0], [172.2, 10.7, 12, 12.3, 0]], { seg: 15, thick: 0.35 }));
      if (trim && !p.far) { p.use("gild", trim); for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * knTau; p.ball(Math.sin(a) * 12.6, 168.7, Math.cos(a) * 13.9, 1.0, 1.0, 1.0, 5, 3); } }
      p.use("leather", P.dark), chin || p.far || p.tube([[9.6, 168, 3], [7.4, 158, 5.6], [0, 152.6, 7.6], [-7.4, 158, 5.6], [-9.6, 168, 3]], [[0.7, 0.4]], { seg: 4, cap: "" });
    }
    const H = { ...knHats,
      felt: (q) => knHat((p) => felt(p, q), "rim", { plume: q?.plume === 0 ? 0 : 1 }), barretina: (q) => knHat((p) => barretina(p, q), "rim"), bonnet: (q) => knHat((p) => bonnet(p, q), "rim", { plume: 1 }),
      morion: (q) => knHat((p) => morion(p, q), "rim", { plume: q?.plume ? 1 : 0 }), cabasset: (q) => knHat((p) => cabasset(p, q), q?.chin ? "none" : "rim"),
      band: () => knHat((p) => { p.on(4).use(...team), p.loft([[169.4, 10.3, 11.2, 11.8, 0], [173.6, 10.1, 11, 11.7, 0]], { seg: 14, thick: 0.6, fold: (th) => 0.3 * Math.sin(th * 6) }), p.tube([[-3, 171, -12], [-5, 163, -14.6], [-5.6, 153, -15.6]], [[1.6, 0.6], [2, 0.5], [2.2, 0.3]], { seg: 4 }); }, "all"),
    };

    // ----- Shields -----
    // The leather shield of the light horse: two ovals grown together, white hide with the cross, tassels hanging from its face
    function adarga(p, c, r) {
      const lobe = (x, h, a, b) => h * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) - a) / b) ** 2)), top = (x) => 1 + lobe(x, 36, 9, 17.6), low = (x) => 1 - lobe(x, 37, 9, 17.6), R = 26.5, nu = p.far ? 8 : 18, nv = p.far ? 3 : 7;
      const at = (s, t, o, z = 0) => { const x = R * Math.sin((s - 0.5) * Math.PI) , y = knMix(low(x), top(x), t); o.x = x, o.y = y, o.z = 8.4 - 0.006 * x * x - 0.0016 * y * y + z; return o; };
      p.on(22).use("painted", 1, 1), p.grid(nu, nv, (s, t, o) => { at(s, t, o), o.u = (1.5 + o.x / 74) / 4, o.v = (r + 0.52 - o.y / 78) / 8; }, { flip: false });
      p.use("leather", 0x9a744a), p.grid(nu, p.far ? 2 : 4, (s, t, o) => at(s, t, o, -1.2), { flip: true });
      const L = [], n = p.far ? 7 : 15; for (let i = 0; i <= n; i++) { const q = at(i / n, 1, {}, -0.5); L.push([q.x, q.y, q.z]); } for (let i = n - 1; i >= 0; i--) { const q = at(i / n, 0, {}, -0.5); L.push([q.x, q.y, q.z]); }
      p.use(...team), p.tube(L, [[1.3, 1.5]], { seg: 5, cap: "", up: [0, 0, 1] });
      for (const [x, y] of [[-11, -10], [11, -10], [0, -22]]) p.use("gild", P.gold), p.ball(x, y, 9.0 - 0.006 * x * x - 0.0016 * y * y, 2.0, 2.0, 1.4, 7, 4), S.tassel(p, x, y - 1, 9.6 - 0.006 * x * x, { len: 13, r: 2.1 });
      S.lining(p, 16, 22, 6.4, [0.006], 1);
    }
    // A round shield of steel: hammered rays, a gilded wreath, a spike
    function rodela(p, c, r) {
      const R = 28, disc = (s, t, o, a0 = 0, a1 = 1, z = 0) => { const a = -s * knTau, q = knMix(a1, a0, t) * 0.98 + 0.02; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 10 - 5.4 * q * q + z; return [a, q]; };
      p.on(22).use("steel", P.steel), p.grid(p.far ? 12 : 32, p.far ? 2 : 4, (s, t, o) => { const [a, q] = disc(s, t, o); o.z += 0.7 * Math.sin(a * 8) * knStep(0.2, 0.55, q) * knStep(0.92, 0.7, q); }, { flip: true });
      p.use("leather", 0x6a4a2c), p.grid(p.far ? 10 : 20, 2, (s, t, o) => { disc(s, t, o, 0, 1, -1.2); }, { flip: false });
      S.rings(p, R, [[0.70, 0.86, "wool", 1, 1, 1.3], [0.67, 0.71, "gild", P.gold, 0, 1.5], [0.855, 0.90, "gild", P.gold, 0, 1.4]]);
      p.use("gild", P.gold), p.tube(Array.from({ length: p.far ? 13 : 25 }, (_, i, l) => { const q = i / (p.far ? 12 : 24) * knTau; return [Math.cos(q) * R, Math.sin(q) * R, 4.6]; }), [[1.2, 1.4]], { seg: 5, cap: "", up: [0, 0, 1] }), p.ball(0, 0, 10, 6, 6, 3.2, 10, 5), p.use("steel", P.bright), p.at(0, 0, 12, Math.PI / 2, 0, 0, () => p.tube([[0, 0, 0], [0, 9, 0]], [1.8, 0.15], { seg: 6 }));
      S.lining(p, 21, 21, 8.4, 5.4 / 784);
    }
    const shield = {
      round(p, c, r) { knShield.round(p, c, r, { R: 32, rim: "leather", rimHex: 0x8a5f34, boss: 1, hex: P.brass }), S.lining(p, 26, 26, 8.0, 5 / 1024); },
      kite(p, c, r) { knShield.kite(p, c, r), S.lining(p, 17, 28, 4.2, [0.009], -4); },
      heater(p, c, r) { knShield.heater(p, c, r), S.lining(p, 18, 20, 4.2, [0.008], 2); },
      buckler(p, c, r) { knShield.buckler(p, c, r), S.lining(p, 12, 12, 6.2, 2.6 / 272); },
      tower(p, c, r) { knShieldPlate(p, { h: 101, up: 38, width: (t) => 27 * (t < 0.24 ? Math.sqrt(knClamp(1 - ((0.24 - t) / 0.25) ** 2)) : 1) + 0.4, curve: 0.0085, realm: r, rim: "brass", rimHex: P.gold }), p.on(22).use("gild", P.gold); for (const [x, y] of [[-20, 30], [20, 30], [-21, -8], [21, -8], [0, -54]]) p.ball(x, y, 6.6 - 0.0085 * x * x, 2.0, 2.0, 1.4, 7, 4); S.lining(p, 19, 36, 4.3, [0.0085], -12); },
    };

    // ----- Weapons -----
    // Straight blade, drooping arms with two rings before the hand, a gilded pommel
    function espada(p, c, { len = 82, s = 1 } = {}) {
      p.on(21).use("steel", P.edge), p.blade([[6, 2.6 * s, 0.6], [6 + len * 0.6, 2.1 * s, 0.48], [6 + len * 0.92, 1.3 * s, 0.34], [6 + len, 0.12, 0.1]]), p.use("gild", P.gold);
      p.tube([[0, 6.8, -9.4], [0, 5.2, -5.4], [0, 5.0, 0], [0, 5.2, 5.4], [0, 6.8, 9.4]], [[1.2, 1.2], [0.8, 0.9], [1.3, 1.3], [0.8, 0.9], [1.2, 1.2]], { seg: 5 }); for (const d of xe) p.tube([[0, 5, d * 1.2], [1.2, 7.8, d * 5.0], [0.4, 10.6, d * 2.6]], [0.55, 0.6, 0.45], { seg: 4, cap: "" });
      p.tube([[0, 5.4, 5.6], [0, 1.4, 7.2], [0, -4.6, 5.8], [0, -8.4, 1.6]], [0.6, 0.65, 0.6, 0.5], { seg: 4, cap: "" }), p.use("leather", 0x2a1a16), p.tube([[0, 5, 0], [0, -7, 0]], [[1.2, 1.6], [1.0, 1.3]], { seg: 6 }), p.use("gild", P.gold), p.ball(0, -9.4, 0, 1.4, 2.5, 2.5, 9, 5);
    }
    // The montante: longer than a man's leg, two hooks above the rings
    function montante(p, c) {
      p.on(21).use("steel", P.edge), p.blade([[8, 2.6, 0.7], [30, 2.6, 0.65], [94, 2.2, 0.5], [116, 1.5, 0.35], [126, 0.12, 0.1]]), p.at(0, 27, 0, 0, Math.PI / 2, 0, () => p.slab([[-2, -3], [-7, 5], [-2, 3], [2, 3], [7, 5], [2, -3]], 0, 1.2)), p.use("gild", P.gold);
      p.tube([[0, 8.6, -17], [0, 5.8, -9], [0, 5.2, 0], [0, 5.8, 9], [0, 8.6, 17]], [[1.5, 1.5], [1.0, 1.1], [1.6, 1.6], [1.0, 1.1], [1.5, 1.5]], { seg: 5 }); for (const d of xe) p.tube([[d * 1, 5, -5], [d * 5, 5.4, 0], [d * 1, 5, 5]], 0.7, { seg: 4, cap: "" });
      p.use(...team), p.tube([[0, 5, 0], [0, -10, 0], [0, -26, 0]], [[1.4, 1.7], [1.6, 1.9], [1.1, 1.4]], { seg: 6 }), p.use("gild", P.gold), p.ball(0, -28.6, 0, 2.6, 3.0, 2.6, 8, 5), knTassel(p, 23);
    }
    // The hammer: a steel head with a waffled face, a beak behind, a spike on top, straps down the haft
    function martillo(p, c) {
      p.on(21), knHaft(p, -44, 86, 1.8, 0x5a3a22), knButt(p, -44), p.use("steel", P.iron); for (const x of xe) p.box(x * 1.5, 70, 0, 0.9, 30, 2.4); p.use("gild", P.gold); for (const y of [54, 66]) p.tube([[0, y, 0], [0, y + 2.4, 0]], 2.7, { seg: 7 });
      p.at(0, 88, 0, 0, 0, 0, () => { p.use("steel", P.steel), p.box(0, 0, 0, 8.6, 9.4, 11), p.box(0, 0, 10, 10.4, 11.4, 9.6), p.use("steel", P.edge), p.box(0, 0, 15.4, 11.6, 12.6, 2.6); for (let i = 0; i < (p.far ? 0 : 9); i++) p.at((i % 3 - 1) * 3.6, (Math.floor(i / 3) - 1) * 3.8, 17.2, Math.PI / 2, 0, 0, () => p.tube([[0, -1, 0], [0, 1.6, 0]], [1.6, 0.2], { seg: 4 })); p.use("steel", P.steel), p.tube([[0, 1.4, -4], [0, 1.6, -11], [0, -1.4, -19], [0, -6.4, -25]], [[4.4, 4.4], [3.6, 3.2], [2.2, 2.0], [0.2, 0.2]], { seg: 5 }), p.use("gild", P.gold), p.box(0, 0, 5, 9.6, 10.4, 1.6), p.box(0, 0, -5, 8.8, 9.6, 1.6); });
      p.use("steel", P.edge), p.tube([[0, 92, 0], [0, 108, 0]], [[1.9, 1.9], [0.2, 0.2]], { seg: 4 }), p.use("leather", 0x2a1a16), p.tube([[0, -18, 0], [0, 14, 0]], [[2.0, 2.2]], { seg: 6 }), knTassel(p, 52);
    }
    const tasselled = (make, y, ball = 0) => (p, c, o) => { make(p, c, o), ball && (p.on(21).use("gild", P.gold), p.ball(0, ball, 0, 2.5, 2.5, 2.5, 7, 5)), knTassel(p, y); };

    // ----- Small things -----
    // Horn of powder at the right hip, on a cord
    function horn(p) { p.on(knB.hips, knB.thighR, 0.35), p.at(-22, 92, 3, 0.2, 0, 0.1, () => { p.use("bone", 0xb79a6a), p.tube([[0, -8, -7], [0, -9.4, 0], [0, -5, 6.4], [0, 2.4, 9.4]], [[3.8, 3.0], [3.4, 2.7], [2.3, 2.0], [1.0, 1.0]], { seg: 7 }), p.use("gild", P.gold), p.tube([[0, -8, -7.6], [0, -8, -6.4]], [[4.2, 3.4]], { seg: 7 }), p.tube([[0, 1.6, 9], [0, 4, 10]], 1.4, { seg: 6 }); }), knStrap(p, 1, { hex: P.dark, off: 3.9, wide: 1.1 }); }
    // The forked rest of the gunner, slung on his back
    function rest(p) { p.on(knB.chest), p.at(2, 104, -17.4, -0.05, 0, 0.42, () => { p.use("wood", P.ash), p.tube([[0, -58, 0], [0, 50, 0]], 1.3, { seg: 5 }), p.use("steel", P.steel), p.tube([[-6.6, 63, 0], [-6, 55, 0], [0, 50, 0], [6, 55, 0], [6.6, 63, 0]], [[0.8, 0.8], [1.2, 1.2], [1.7, 1.7], [1.2, 1.2], [0.8, 0.8]], { seg: 5 }), p.tube([[0, -57, 0], [0, -66, 0]], [1.5, 0.2], { seg: 5 }), knTassel(p, 44); }); }
    // Two spare slings: one round the brow, one over the shoulder
    const slings = (p) => { p.use("linen", P.cream), knSash(p, { mat: "linen", hex: P.cream, dye: 0, off: 3.2, wide: 1.0, tail: 0 }); };
    knSuit.spain = (p, o) => o.cut(p, o);
    const suit = (cut) => (v, o) => ["spain", { cut: (p, q) => cut(p, q, v) }];
    knDress("spain", {
      people: { skin: 0xc4926a, hair: [0x2a1c14, 0x3a261a, 0x1d1511], beard: [5, 2, 1, 5, 3, 0], cut: [0, 0, 1, 0] },
      worker(p, c, o) {
        const v = c.variant;
        if (c.female) {
          S.feet(p, 0x4a3020, { high: 1.7 }), knSkinArms(p, o, 0.8), p.use(...pale), knSleeves(p, ...pale, 1.0, { to: 1.12, folds: 0.6, bag: 1.8 });
          const skirt = [team, dark, team, deep][v], over = [dark, team, gold, pale][v]; p.use(...pale), knCoat(p, { hem: 7, top: 60, off: 0.8, flare: 9.6, folds: 1, n: 8, seed: v + 1 }), p.use(...pale), knCoat(p, { hem: 102, off: 1.3, flare: 1, folds: 0.5, seed: v });
          p.use(...skirt), knCoat(p, { hem: 12, top: 108, off: 2.0, flare: 12, folds: 1.4, n: 9, seed: v + 1 }), S.hem(p, 12, ROW, v === 1 ? "text" : "wide", { wide: 7 }), S.hem(p, 12, ROW, "edge", { wide: 3, low: 13, out: 1.0 });
          jerkin(p, { use: over, hem: 100, off: 2.9, flare: 1, wings: 0, gap: 0.28 }), p.use(...[raw, pale, pale, dark][v]).on(knB.front), p.grid(p.seg(8, 4), p.far ? 3 : 6, (s, t, q) => { const y = knMix(38, 103, t), th = (s - 0.5) * 1.15; S.skin(th, y, 3.6 + knClamp((104 - y) / 90) * 9.5 + 0.7 * Math.sin(th * 9) * (1 - t), q); }, { thick: 0.6 });
          return S.sash(p, { a: v === 1 ? gold : team, off: 4.2, y0: 101, y1: 107, ends: 0 });
        }
        v === 1 ? stocks(p, pale, pale, { boot: 0x4a3020 }) : 0, v === 1 ? panes(p, { use: earth, under: earth, lace: 0, puff: 3.6, to: 0.9 }) : breeches(p, o, { use: [earth, 0, raw, dark][v] || earth, below: ["wrap", "", "bare", "sock"][v], wrap: hemp });
        shirt(p, o, { use: v === 3 ? raw : pale, hem: 84, arm: 0.98 }), v !== 2 && jerkin(p, { use: [team, ["leather", 0x7a5430, 0], 0, deep][v], hem: 94, off: 3.4, flare: 1.6, wings: 0, gap: 0.34 }), faja(p, { a: v === 0 ? gold : team, off: v === 2 ? 3.6 : 5.2, y0: 98, y1: 108 }), v === 2 && manta(p, { front: 104, back: 100, off: 3.0 });
      },
      workerHair: (woman) => woman ? "rim" : "rim",
      workerHat(p, c, v) { c.female ? S.veil(p, { use: [pale, team, gold, pale][v], trim: v === 2 ? null : "vine", row: ROW }) : v === 0 ? felt(p, { hex: 0x5a4632, plume: 0, up: 0.2 }) : v === 1 ? barretina(p) : v === 2 ? knStrawHat(p, { hex: 0xb8954e }) : barretina(p, { use: earth, band: team, side: -1 }); },
      shields: { ...shield, rodela },
      weapons: {
        sword: espada, greatsword: (p, c) => espada(p, c, { len: 94, s: 1.16 }), zweihander: montante, maul: martillo, saber: (p, c) => espada(p, c, { len: 78, s: 0.94 }), spear: (p, c, o) => { knWeapon.spear(p, c, { leaf: 1.15, pennon: o?.far || 0, realm: o?.r }), p.on(21).use("gild", P.gold), p.ball(0, 107, 0, 2.4, 2.4, 2.4, 7, 5), o?.far || knTassel(p, 105); },
        pike: tasselled(knWeapon.pike, 218, 221), halberd: tasselled(knWeapon.halberd, 60, 62), staff: (p, c) => knWeapon.staff(p, c, { cross: 1 }),
      },
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // Herdsmen and ploughmen: shirt, breeches, the wide belt, a striped blanket on the shoulder
        militia: { looks: 4, suit: suit((p, o, v) => { breeches(p, o, { use: [earth, raw, dark, earth][v], below: ["wrap", "bare", "wrap", "sock"][v], wrap: [hemp, 0, ivory, 0x8a7a5c][v] }), shirt(p, o, { use: [pale, team, raw, pale][v], hem: 80, arm: 0.98 }), v === 0 && (manta(p), faja(p)), v === 1 && (jerkin(p, { use: ["leather", 0x7a5430, 0], hem: 92, wings: 0, gap: 0.3 }), faja(p, { a: gold, off: 5.4 }), S.gourd(p)), v === 2 && (jerkin(p, { use: team, hem: 88, off: 3.6, wings: 1, gap: 0.2 }), faja(p, { a: gold, off: 5.4 })), v === 3 && (knMantle(p, "wool", 1, 1, { low: 130, dag: 0.6, off: 5.6 }), faja(p), S.satchel(p, 1, { a: ["wool", 0x8a6a44, 0], b: team })); }), hats: [H.felt({ hex: 0x5a4632, plume: 0, up: 0.2 }), H.barretina(), H.straw({ hex: 0xb08c4a }), H.cabasset({ hex: P.iron, trim: null })] },
        // The men of the frontier who live on the road: goatskin, bare knees, leather on the shins, a net of iron on the hair
        pathfinder: { suit: suit((p, o, v) => { breeches(p, o, { use: earth, below: "bare", bag: 1.6 }), p.use("leather", 0x8a5f34), xe.forEach((k) => knLimb(p, k, true, 1.18, 1.86, 1.2, { seg: 9 })), shirt(p, o, { use: v === 1 ? pale : team, hem: 78, arm: 0.6 }), p.use("fur", [0x9a7c50, 0x6f5638, 0xb09a70][v]), knCoat(p, { hem: 86, off: 3.8, flare: 3.6, folds: 0.5, arc: [0.22, knTau - 0.22], thick: 1.2, seed: 2 }), faja(p, { off: 5.6, a: v === 1 ? team : gold, y0: 98 }), knDagger(p); }), hats: [H.barretina(), H.band(), H.barretina({ use: earth, band: team, side: -1 })] },
        // Quilted coat to the knee, the tall cap of steel
        spearman: { looks: 4, suit: suit((p, o, v) => { stocks(p, ...[[dark, dark], [pale, team], [earth, earth], [gold, gold]][v], { garter: v === 1 ? dark : team }); const q = [["quilt", ivory, 0], ["quilt", 1, 1], ["quilt", 0.84, 1], ["quilt", hemp, 0]][v]; p.use(...q), knSleeves(p, ...q, 1.9, { to: 1.9, folds: 0.35, bag: 0.4 }), p.use(...q), knCoat(p, { hem: 74, off: 2.0, flare: 4.6, folds: 0.4, blouse: 0.8, seed: v }), S.hem(p, 74, ROW, v % 3 ? "text" : "wide", { wide: 6.6 }), S.seam(p, 74, ROW, v % 3 ? "text" : "star", () => 0, 149, 75, { wide: 5 }), p.loft([[148, 11.8, 8.2, 9.4, -1.4], [153, 9.0, 8.8, 9.4, -0.8], [156.4, 8.6, 8.6, 9.2, -0.4]], { seg: 13, thick: 0.7 }), v % 3 === 0 && knMantle(p, "wool", 1, 1, { low: 136 }), v === 2 && knTippet(p), S.sash(p, { a: v % 3 ? gold : team, off: 4.2, y0: 98, y1: 107 }), v === 1 && knDagger(p); }), hats: [H.cabasset(), H.cabasset({ hex: P.iron, trim: P.brass, band: 1 }), H.barretina({ band: gold })] },
        // Mail, the short coat of arms of Castile, chin and cheeks behind steel
        swordsman: { looks: 3, suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null, boot: 0x4a3020, high: 1.3 }), knSuit.mail(p, { ...o, surcoat: 0, hem: 72, sleeves: 1.9, hose: black, under: hemp }), v === 1 ? (jerkin(p, { use: team, hem: 80, off: 3.8, foot: "text", wings: 1, lace: null, gap: 0.06 }), S.sash(p, { a: gold, off: 5.4, y0: 98, y1: 107 })) : (p.use("arms", 1, 1), knCoat(p, { hem: 68, off: 3.6, flare: 5.6, folds: 0.9, blouse: 1.2, seed: v + 3, picture: [6, 0, 4][v], realm: o.r }), knBelt(p, { off: 4.6, pouch: 0 })), knScabbard(p, 70); }), hats: [H.cabasset({ chin: 1 }), H.cabasset({ chin: 1, hex: P.iron, trim: P.brass, band: 1 }), H.kettleMail({ band: 1 })] },
        // Velvet with gilded nails, steel on arms and shins
        manatarms: { looks: 2, suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null }), p.use("mail", P.mail), knCoat(p, { hem: 66, top: 112, off: 1.7, flare: 5, folds: 0.6, seed: v, under: 82 }), p.use(...team), knSleeves(p, ...team, 1.4, { to: 1.9, folds: 0.5, bag: 0.6 }), brigandine(p, o), arms(p, { upper: 0, s: 0.92, trim: P.brass }), xe.forEach((k) => knGreaves(p, k, { trim: P.brass, foot: 0 })), knBelt(p, { off: 4.4, pouch: 0, metal: P.gold }); }), hats: [H.sallet({ visor: 0, trim: P.brass }), H.cabasset({ chin: 1 })] },
        // The guard of the palace: bright steel over slashed cloth, long shields
        guard: { looks: 2, suit: suit((p, o, v) => { stocks(p, pale, team, { garter: dark }), panes(p, { under: gold }), doublet(p, o, { puff: 0.8, hem: 90, ruff: 0, under: gold, lace: null }), cuirass(p), frill(p), xe.forEach((k) => knPauldron(p, k, { trim: P.gold, s: 0.9, lames: 2 })), S.sash(p, { a: ["damask", 1, 1], off: 4.4, y0: 100, y1: 107, len: 24 }), knScabbard(p, 66); }), hats: [H.morion({ plume: 24 }), H.morion({ plume: 24, tip: null })] },
        // A knight of the order on foot: white cloak and coat with the cross
        champion: { looks: 2, suit: suit((p, o, v) => { knSuit.plate(p, { ...o, trim: P.gold, jupon: 2, cut: 1, hex: P.bright }), S.hem(p, 64, ROW, "edge", { wide: 3, out: 2.6 }); }), back: (p, o) => order(p, o, { hem: 36, wide: 25, border: 1, size: 24 }), hats: [H.great({ plume: 26 }), H.sallet({ visor: 1, plume: 26, trim: P.gold })] },
        axeman: { suit: suit((p, o, v) => { stocks(p, ...[[dark, dark], [team, pale], [earth, earth]][v], { garter: v === 1 ? dark : gold, high: 1.5, boot: 0x4a3020 }), shirt(p, o, { use: [team, pale, team][v], hem: 72, arm: 0.98, foot: "text" }), jerkin(p, { use: ["leather", [buff, 0x6e4a2c, 0x8a6238][v], 0], hem: 82, foot: "edge", wings: 0 }), knMantle(p, "mail", P.mail, 0, { low: 137, off: 4.4 }), S.sash(p, { a: v === 1 ? team : gold, off: 5.2, y0: 98, y1: 107 }), xe.forEach((k) => (p.use("leather", 0x5a3820), knLimb(p, k, false, 1.3, 1.88, 1.0, { seg: 9 }))); }), hats: [H.cabasset({ hex: P.iron, trim: P.brass }), H.barretina({ band: gold }), H.cabasset({ band: 1 })] },
        // The almogavar in anger: bare arms, a wolf on his shoulders, two axes
        raider: { suit: suit((p, o, v) => { breeches(p, o, { use: [dark, earth, team][v], below: "bare", bag: 1.6 }), p.use("leather", 0x7a5030), xe.forEach((k) => knLimb(p, k, true, 1.18, 1.86, 1.2, { seg: 9 })), shirt(p, o, { use: v === 2 ? pale : team, hem: 76, arm: 0.36 }), jerkin(p, { use: ["leather", [0x6e4a2c, 0x45342a, 0x8a6238][v], 0], hem: 90, off: 3.6, wings: 0, gap: 0.26 }), xe.forEach((k) => knStrap(p, k, { hex: 0x3a2418, off: 5.0, wide: 1.8 })), wolf(p, [0x8d7a62, 0x5b4c3e, 0xa89070][v]), faja(p, { a: v === 2 ? team : gold, off: 5.4 }), p.use("leather", 0x5a3820), xe.forEach((k) => knLimb(p, k, false, 1.3, 1.88, 1.0, { seg: 9 })); }), hats: [H.barretina(), H.band(), H.cabasset({ hex: P.iron, trim: null, band: 1 })] },
        // The breaker of doors: black steel, sleeves of quilted magenta, a smith's apron
        mauler: { looks: 2, suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null }), knSuit.half(p, { ...o, tassets: 0, coat: ["quilt", 1, 1], legs: 2, arms: 0, hex: P.iron, hem: 64, trim: P.brass }), xe.forEach((k) => (knArmour(p, k, { hex: P.iron, trim: P.brass, upper: 0, hand: 0 }), knPauldron(p, k, { hex: P.iron, trim: P.brass, s: 1.0, lames: 3 }))), S.hem(p, 64, ROW, "text", { wide: 6 }), knApron(p, { low: 76, hex: 0x6a4628, off: 7.4, flare: 6, belt: 0 }), S.sash(p, { a: team, off: 8.2, lean: 1.3, y0: 96, y1: 109 }); }), hats: [H.sallet({ visor: 1, hex: P.iron, trim: P.brass }), H.cabasset({ chin: 1, hex: P.iron, trim: P.brass, band: 1 })] },
        // Three quarters of gilded steel, a short cape from one shoulder, the tallest plume
        vanguard: { looks: 2, suit: suit((p, o, v) => { stocks(p, team, v ? team : pale, { garter: null, boot: 0x3a2820 }), panes(p, { under: v ? pale : gold }), doublet(p, o, { hem: 90, ruff: 0, lace: null, under: gold }), cuirass(p, { hex: P.bright }), xe.forEach((k) => (knPauldron(p, k, { hex: P.bright, trim: P.gold, s: 0.98, lames: 3 }), knArmour(p, k, { hex: P.bright, trim: P.gold, upper: 0, hand: 0 }), knGreaves(p, k, { hex: P.bright, trim: P.gold, thigh: 0, foot: 0 }))), frill(p); }), back: (p, o) => cape(p, o, { use: ["damask", 1, 1], hem: 70, lining: null, border: 1 }), hats: [H.morion({ hex: P.bright, plume: 30 }), H.morion({ hex: P.bright, plume: 30, tip: null })] },
        // The man of the great sword: all cuts and ribbons, a hat like a wheel
        zweihander: { suit: suit((p, o, v) => { stocks(p, ...[[pale, team], [team, team], [gold, pale]][v], { garter: v === 1 ? gold : dark }), panes(p, { use: v === 2 ? ["wool", black, 0] : team, under: [gold, pale, team][v], puff: 6.4, to: 0.74 }), doublet(p, o, { hem: 90, under: [gold, pale, pale][v], ruff: 1, lace: null }), breast(p), knFaulds(p, { n: 2, off: 3.0, trim: P.gold }), S.sash(p, { a: v === 1 ? pale : gold, off: 5.0, y0: 101, y1: 107, side: 1 }); }), hats: [H.felt({ plume: 3, hex: black, up: 1.6, wide: 0.94, pl: 1 }), H.bonnet({ under: gold }), H.felt({ plume: 3, hex: 1, dye: 1, band: gold, up: 1.6, wide: 0.94, pl: 1 })] },
        // The slinger of the islands: short shirt, bare limbs, spare slings on brow and shoulder, a goat's skin
        slinger: { suit: suit((p, o, v) => { breeches(p, o, { use: [raw, pale, earth][v], below: "bare", bag: 1.4, boot: 0x7a5232 }), shirt(p, o, { use: [team, pale, deep][v], hem: 72, arm: 0.36, foot: v === 1 ? "vine" : "text" }), slings(p), v !== 0 && (p.use("fur", v === 1 ? 0xb39a6c : 0x8a6c46), knCoat(p, { hem: 92, off: 3.6, flare: 2.6, folds: 0.5, arc: [0.5, knTau - 0.5], thick: 1.2, seed: 2 })), knStones(p), faja(p, { a: v === 1 ? team : gold, off: v ? 5.4 : 4.2, y0: 98, y1: 107, side: 1 }); }), hats: [H.band(), H.barretina(), H.straw({ hex: 0xb8954e })] },
        // Green wood and grey goose: laced buckskin over full sleeves, a cap with a feather
        archer: { suit: suit((p, o, v) => { stocks(p, ...[[dark, dark], [pale, team], [earth, earth]][v], { garter: v === 1 ? dark : gold, high: 1.3, boot: 0x5d3d26 }), doublet(p, o, { use: v === 1 ? pale : team, hem: 76, under: v === 1 ? team : pale, ruff: 0, lace: null, foot: "text" }), jerkin(p, { use: ["leather", [buff, 0x7a5430, 0x8a6a40][v], 0], hem: 88 }), knBracer(p), S.sash(p, { a: v === 1 ? team : gold, off: 5.2, y0: 99, y1: 107, side: 1 }), knDagger(p); }), quiver: { hex: 0x7a4e2c }, hats: [H.felt({ hex: 0x5a4632, plume: 1, tip: null, turn: 2.35, up: 1.3, wide: 0.94, pl: 1 }), H.bonnet({ under: dark }), H.barretina({ band: gold })] },
        // The square of pikes: breastplates, combs of steel, paned hose of every pair of colours
        pikeman: { looks: 4, suit: suit((p, o, v) => { stocks(p, ...[[pale, pale], [team, team], [dark, dark], [pale, team]][v], { garter: v === 1 ? gold : team }), panes(p, { use: [team, ["wool", ochre, 0], team, dark][v], under: [gold, pale, pale, team][v] }), doublet(p, o, { use: [team, team, gold, team][v], hem: 90, under: [pale, gold, team, pale][v], ruff: v % 2, lace: v === 3 ? "text" : null }), v === 3 ? (jerkin(p, { use: ["leather", buff, 0], hem: 80 }), collar(p, { trim: P.brass }), S.sash(p, { a: team, off: 5.4, y0: 100, y1: 107 })) : (cuirass(p, { hex: v === 1 ? P.iron : P.steel, trim: v === 1 ? P.brass : P.gold }), v === 0 && knSash(p, { off: 5.6 })); }), hats: [H.morion(), H.morion({ hex: P.iron, trim: P.brass }), H.cabasset(), H.morion({ plume: 18 })] },
        // Quick feet: three darts in a case, laced leather, bare forearms
        skirmisher: { suit: suit((p, o, v) => { breeches(p, o, { use: [earth, dark, raw][v], below: ["wrap", "sock", "bare"][v], wrap: ivory }), shirt(p, o, { use: [team, pale, team][v], hem: 80, arm: 0.98 }), jerkin(p, { use: v === 1 ? team : ["leather", v ? 0x7a5430 : buff, 0], hem: 90, off: 3.6 }), faja(p, { a: v === 1 ? gold : team, off: 5.4, y0: 98 }), S.gourd(p, 1); }), back: (p) => S.darts(p, { hex: 0x6a4428 }), hats: [H.barretina(), H.cabasset({ hex: P.iron, trim: null, band: 1 }), H.felt({ hex: 0x5a4632, plume: 0 })] },
        javelineer: { suit: suit((p, o, v) => { stocks(p, ...[[team, team], [dark, dark], [pale, pale]][v], { garter: v ? team : dark, high: 1.3, boot: 0x5d3d26 }), knSkinArms(p, o, 1.0), p.use(...[pale, team, pale][v]), knSleeves(p, ...[pale, team, pale][v], 1.0, { from: 0.6, to: 1.9, folds: 0.6, bag: 0.8 }), p.use("mail", P.mail), knSleeves(p, "mail", P.mail, 0, 2.0, { to: 0.92, folds: 0.3 }), p.use(...team), knCoat(p, { hem: 66, top: 126, off: 0.5, flare: 5.6, under: 82, folds: 1, seed: v }), S.hem(p, 66, ROW, "text", { wide: 6 }), p.use("mail", P.mail), knCoat(p, { hem: 80, off: 2.0, flare: 4.4, folds: 0.4, seed: v }), knMantle(p, "wool", 1, 1, { low: 135, off: 3.8 }), S.sash(p, { a: gold, off: 3.8, y0: 98, y1: 107 }); }), back: (p) => S.darts(p, { hex: 0x5a3420, trim: P.gold }), hats: [H.cabasset({ band: 1 }), H.cabasset(), H.kettleMail({ band: 1 })] },
        // The men of the tercio with fire: measures of powder across the breast, horn and match, the forked rest
        handgunner: { looks: 4, suit: suit((p, o, v) => { stocks(p, ...[[pale, pale], [dark, dark], [gold, gold], [team, pale]][v], { garter: team }), panes(p, { use: [dark, team, team, dark][v], under: [team, gold, pale, gold][v] }), doublet(p, o, { use: [team, gold, team, team][v], hem: 90, under: [pale, team, gold, pale][v], ruff: 1, lace: v % 2 ? null : "text" }), v % 2 && jerkin(p, { use: ["leather", buff, 0], hem: 82 }), knStrap(p, 1, { hex: 0x5a3420, off: v % 2 ? 5.0 : 3.2, wide: 2.0 }), knCharges(p, v % 2 ? 6.4 : 4.6), S.sash(p, { a: v % 2 ? team : gold, off: v % 2 ? 5.4 : 3.8, y0: 100, y1: 107, side: 1 }), horn(p); }), back: (p) => rest(p), hats: [H.felt({ hex: black, plume: 1 }), H.morion(), H.felt({ hex: 0x5a4632, plume: 2, band: gold }), H.morion({ hex: P.iron, trim: P.brass })] },
        // The yellow and purple guard with the long axes
        halberdier: { suit: suit((p, o, v) => { stocks(p, ...[[gold, team], [team, pale], [pale, pale]][v], { garter: dark }), panes(p, { use: team, under: gold, puff: 6 }), doublet(p, o, { hem: 90, under: gold, ruff: 0, lace: null }), cuirass(p, { hex: v === 1 ? P.bright : P.steel }), xe.forEach((k) => (knPauldron(p, k, { trim: P.gold, s: 0.92, lames: 2 }), v === 2 && knArmour(p, k, { trim: P.gold, upper: 0, hand: 0 }))), frill(p, 1); }), hats: [H.morion({ plume: 22 }), H.bonnet({ under: gold }), H.morion({ plume: 22, tip: P.gold })] },
        // Sword and round shield of steel
        rodelero: { suit: suit((p, o, v) => { stocks(p, ...[[dark, dark], [pale, pale], [team, team]][v], { garter: v === 2 ? gold : team, high: 1.24, boot: 0x4a3020 }), panes(p, { use: [team, dark, team][v], under: [pale, team, gold][v] }), p.use("mail", P.mail), knSleeves(p, "mail", P.mail, 0, 1.8, { to: 1.7, folds: 0.3 }), p.use(...team), knCoat(p, { hem: 88, off: 1.5, flare: 4.4, folds: 0.4, seed: v }), S.hem(p, 88, ROW, "text", { wide: 4.4 }), cuirass(p, { tassets: 0, trim: v === 1 ? P.brass : P.gold }), xe.forEach((k) => (p.use(...team), knLimb(p, k, false, -0.14, 0.34, 3.2, { seg: 10, thick: 0.6 }), p.far || S.cuff(p, k, false, 0.26, 0.36, 3.6, ROW, "edge"))), knSash(p, { off: 5.6, hex: v === 2 ? P.cream : 1, dye: v === 2 ? 0 : 1 }), knScabbard(p, 70); }), hats: [H.morion(), H.cabasset(), H.morion({ plume: 18 })] },
        // The light horse of the frontier: heart-shaped shield, short stirrups, hat or helmet, a white or purple cloak
        scout: { shield: adarga, suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null }), boots(p, 0x5d3d26), shirt(p, o, { use: pale, hem: 80, arm: 1.7 }), jerkin(p, { use: [team, ["leather", buff, 0], deep][v], hem: 80, off: 3.4, foot: "text", gap: 0.18 }), S.sash(p, { a: v === 1 ? team : gold, off: 5.0, y0: 98, y1: 107, ends: 0 }), knScabbard(p, 60); }), back: (p, o) => cape(p, o, { use: o.v === 1 ? team : pale, hem: 86, lining: o.v === 1 ? team : pale }), hats: [H.felt({ hex: 0x5a4632, plume: 1 }), H.cabasset({ band: 1 }), H.barretina({ band: gold })], horse: { cloth: 1, tassels: 1, breed: "palfrey" } },
        rider: { shield: adarga, looks: 2, suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null }), boots(p), knSkinArms(p, o, 1.5), p.use("mail", P.mail), knSleeves(p, "mail", P.mail, 0, 1.9, { to: 1.86, folds: 0.3, bag: 0.4 }), p.use("mail", P.mail), knCoat(p, { hem: 78, off: 1.8, flare: 5, folds: 0.4, seed: v }), v ? (brigandine(p, o, { hem: 88, off: 3.6 })) : jerkin(p, { use: ["damask", 1, 1], hem: 86, off: 3.8, foot: "text", lace: null, gap: 0.05 }), S.sash(p, { a: gold, off: 5.2, y0: 98, y1: 107, ends: 0 }), knScabbard(p, 66); }), back: (p, o) => o.v === 0 && knCape(p, { mat: "wool", hex: ivory, dye: 0, hem: 76, wide: 19 }), hats: [H.cabasset({ chin: 1 }), H.cabasset({ chin: 1, band: 1 })], horse: { cloth: 1, long: 1, tassels: 1, breed: "palfrey" } },
        outrider: { suit: suit((p, o, v) => { stocks(p, dark, dark, { garter: null }), boots(p, 0x5d3d26), doublet(p, o, { use: v === 1 ? gold : team, under: v === 1 ? team : pale, hem: 80, ruff: 0, lace: null, foot: "text" }), jerkin(p, { use: ["leather", [buff, 0x7a5430, 0x8a6a40][v], 0], hem: 88 }), S.sash(p, { a: v === 1 ? team : gold, off: 5.2, y0: 99, y1: 107, ends: 0 }); }), quiver: { hip: 1, hex: 0x7a4e2c }, hats: [H.felt({ hex: 0x5a4632, plume: 1, tip: null }), H.cabasset({ band: 1 }), H.bonnet({ under: dark })], horse: { cloth: 1, tassels: 1, breed: "palfrey" } },
        lancer: { looks: 2, suit: suit((p, o, v) => { knSuit.half(p, { ...o, coat: ["damask", 1, 1], legs: 2, arms: 2, trim: P.gold, hem: 78, tassets: 0 }), S.hem(p, 78, ROW, "text", { wide: 5.6 }), knSash(p, { off: 5.4, hex: v ? P.cream : 1, dye: v ? 0 : 1 }); }), back: (p, o) => cape(p, o, { use: team, hem: 82, lining: null, border: 1 }), hats: [H.sallet({ visor: 1, plume: 24, trim: P.gold }), H.morion({ plume: 24 })], horse: { trapper: 1, half: 1 } },
        knight: { looks: 2, suit: suit((p, o, v) => knSuit.plate(p, { ...o, trim: P.brass, jupon: 1, cut: v ? 0 : 6 })), hats: [H.sallet({ visor: 1, plume: 28, trim: P.brass }), H.great({ plume: 26 })], horse: { trapper: 1, bard: 1, mat: "damask" } },
        paladin: { looks: 1, suit: suit((p, o, v) => { knSuit.plate(p, { ...o, trim: P.gold, jupon: 1, cut: 1, hex: P.bright }); }), back: (p, o) => order(p, o, { hem: 58, wide: 22, y: 110, size: 20, border: 1 }), hats: [H.great({ plume: 30, trim: P.gold }), H.sallet({ visor: 1, plume: 30, trim: P.gold })], horse: { trapper: 1, bard: 2, mat: "damask" } },
        // Breastplate and comb, short gun, tall boots, a black cape with a purple collar
        conquistador: { looks: 2, suit: suit((p, o, v) => { panes(p, { use: v ? dark : team, under: gold }), stocks(p, dark, dark, { garter: null }), boots(p, 0x4a3020, 0.9), doublet(p, o, { puff: 0.8, use: team, under: v ? gold : pale, hem: 90, ruff: 0, lace: null }), cuirass(p, { hex: P.bright }), xe.forEach((k) => knPauldron(p, k, { hex: P.bright, trim: P.gold, s: 0.92, lames: 3 })), frill(p), knSash(p, { mat: "damask", off: 5.6 }), knScabbard(p, 70); }), back: (p, o) => cape(p, o, { use: dark, hem: 80 }), hats: [H.morion({ hex: P.bright, plume: 28 }), H.morion({ hex: P.bright, plume: 28, tip: P.gold })], horse: { bard: 1, cloth: 1, long: 1, breed: "destrier" } },
        // The friar of the order: white habit, the long cloth with the cross, a black or purple cloak
        monk: { suit: suit((p, o, v) => { knSuit.robe(p, { ...o, hex: [ivory, 0xb3a07a, ivory][v], dye: 0, sash: ["leather", 0x4a3020, 0] }), p.use(...(v === 1 ? deep : team)); for (const f of [1, -1]) p.on((x, y) => y > 104 ? knTorsoBone(x, y) : [f > 0 ? knB.front : knB.back, f > 0 ? knB.front : knB.back, 0]), p.grid(p.far ? 2 : 6, p.far ? 5 : 12, (s, t, q) => { const y = knMix(24, 149, t), x = (s - 0.5) * 21, w = knWaist(knClamp(y, 98, 147)), e = 4.0 + (y < 104 ? (104 - y) * 0.118 + 1.2 : 0); q.x = x, q.y = y, q.z = w[3] + f * ((f > 0 ? w[1] : w[2]) + e) * Math.pow(1 - Math.pow(knClamp(Math.abs(x) / (w[0] + e), 0, 0.98), 2.25), 0.444), q.shade = 1 - 0.1 * Math.abs(s - 0.5) * 2; }, { thick: 0.7 }); p.on(knTorsoBone), flower(p, (dx, dy, o2, e) => { const w = knWaist(knClamp(121 + dy, 98, 147)); o2.x = dx, o2.y = 121 + dy, o2.z = w[3] + (w[1] + 5.6 + e) * Math.pow(1 - Math.pow(knClamp(Math.abs(dx) / (w[0] + 5), 0, 0.98), 2.25), 0.444); }, 9.4, ["wool", P.cream, 0]), knMantle(p, "wool", v === 1 ? 0.72 : 1, 1, { off: 4.2, low: 138 }), p.use("wood", 0x3a2418), p.on(knB.front), p.far || Array.from({ length: 9 }, (_, i) => p.ball(9 + Math.sin(i * 0.5) * 0.8, 101 - i * 3.4, 17 + i * 0.42, 1.1, 1.1, 1.1, 5, 3)); }), back: (p, o) => order(p, o, { hem: 26, wide: 21, use: [team, dark, deep][o.v], sign: [pale, team, pale][o.v], y: 116, size: 13 }), hats: [H.bare(), H.bare(), H.hood("wool", 1, 1, { peak: 0 })] },
        herald: { looks: 2, suit: suit((p, o, v) => { stocks(p, pale, team, { garter: gold }), panes(p, { under: gold }), doublet(p, o, { use: team, under: gold, ruff: 0, hem: 90 }), p.use("arms", 1, 1), knCoat(p, { hem: 70, off: 3.8, flare: 8, folds: 0.9, blouse: 1.4, seed: v + 3, picture: v ? 4 : 6, realm: o.r }), knBelt(p, { off: 5.0, pouch: 0, metal: P.gold }), frill(p, 2); }), hats: [H.felt({ hex: 1, dye: 1, plume: 3, band: gold }), H.bonnet({ under: gold })] },
        abbot: { looks: 1, suit: suit((p, o) => knSuit.robe(p, { ...o, mat: "damask", hex: ivory, stole: 1, sash: ["damask", 1, 1] })), back: (p, o) => (knCape(p, { mat: "damask", hem: 14, wide: 25, realm: o.r, border: 1 }), cross(p, { hem: 14, wide: 25, y: 106, size: 20, use: ["damask", 0xcfa347, 0] })), hats: [knHat((p) => knMitre(p))] },
        marshal: { looks: 1, suit: suit((p, o) => { knSuit.plate(p, { ...o, trim: P.gold, jupon: 0, hex: P.bright }), p.use("damask", 1, 1), knCoat(p, { hem: 78, top: 104, off: 4.6, flare: 6, folds: 1, seed: 2 }), S.hem(p, 78, ROW, "text", { wide: 6 }), knSash(p, { mat: "damask", off: 5.4, wide: 5 }), frill(p, 3); }), back: (p, o) => knCape(p, { hem: 54, wide: 25, mat: "damask", realm: o.r, border: 1, fur: 0x4a3b30 }), hats: [H.morion({ hex: P.bright, plume: 36 }), H.felt({ hex: black, plume: 4, band: gold })], horse: { trapper: 1, bard: 2, mat: "damask" } },
      },
    });
  }
