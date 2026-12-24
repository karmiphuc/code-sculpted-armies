  // ===== The tailor of the West =====
  // Pieces that the books of France and of the Vale both cut from: coats that open over a shirt, hoods with a shoulder cape, rolled
  // cloaks, what hangs on a belt, hats, and the plates of two armourers. Everything asks knWaist and knLimb where the body is, so
  // it follows when the body changes. th is the turn round the body: 0 in front, a quarter to his left hand (+x). cm everywhere.
  var knTailor = (() => {
    const P = knPot, PI = Math.PI, W = [0, 0, 0, 0], sq = (v, e = 0.889) => Math.sign(v) * Math.pow(Math.abs(v), e), bump = (x, w) => Math.exp(-((x / w) ** 2));
    // A point on a man: turn, height, how far from the skin
    const skin = (th, y, off, o = {}) => { knWaist(knClamp(y, 98, 150), W); const s = Math.sin(th), c = Math.cos(th), e = y > 104 ? 0.889 : 1; return o.x = (W[0] + off) * sq(s, e), o.y = y, o.z = W[3] + ((c > 0 ? W[1] : W[2]) + off) * sq(c, e), o; };
    const at = (th, y, off) => { const o = skin(th, y, off); return [o.x, o.y, o.z]; };
    // A cape over the shoulders: rings [height, side, front, back, middle], and a hem that climbs over the arms by lift.
    // ring(turn, 0 hem .. 1 neck, out, o): a point of it
    const capeRings = (R, lift) => (th, t, out, o) => {
      const top = R[R.length - 1][0], sn = Math.sin(th), low = R[0][0] + lift * sn * sn, y = low + (top - low) * t; let i = 0; while (i < R.length - 2 && R[i + 1][0] < y) i++;
      const a = R[i], b = R[i + 1], q = knClamp((y - a[0]) / (b[0] - a[0])), m = (n) => knMix(a[n], b[n], q);
      return o.x = sn * (m(1) + out), o.y = y, o.z = m(4) + Math.cos(th) * (m(Math.cos(th) > 0 ? 2 : 3) + out), o;
    }, capeStep = [0, 0.20, 0.42, 0.60, 0.74, 0.87, 1];
    // Cloth over the shoulders goes a part of the way with the arm
    const yoke = (x, y) => { const w = knStep(8, 31, Math.abs(x)) * knStep(157, 146, y) * 0.50; return w > 0.02 ? [2, x > 0 ? knB.armL : knB.armR, w] : [2, 3, knStep(149, 157, y)]; };
    const T = {
      skin, at,
      // ----- A coat that opens. neck: half of the opening at the collar, shut: the height where it closes, skirt: half of the
      // opening at the hem, slit: the same at both sides, rag: how torn the hem is, edge: [material, colour, dye] of a border.
      cote(p, { mat = "wool", hex = 1, dye = 1, hem = 72, top = 150.5, off = 2.1, flare = 5.6, folds = 0.9, n = 7, seed = 1, belt = 106, neck = 0.42, shut = 122, skirt = 0.05, blouse = 1, rag = 0, thick = 0.7, edge = null, hemEdge = null, wide = 2.6, lace = 0, laceHex = P.dark, under = 0, back = null } = {}) {
        const gap = (y) => y > shut ? neck * Math.pow(knClamp((y - shut) / (top - shut)), 0.75) + 0.012 : y < belt ? skirt * knClamp((belt - y) / (belt - hem)) + 0.012 : 0.012;
        const torn = (th) => rag ? rag * (Math.max(0, Math.sin(th * 5 + seed * 2)) ** 3 * 5 + Math.sin(th * 13 + seed) * 1.1 + Math.sin(th * 29) * 0.7) : 0;
        const stand = (th, y) => { const d = Math.max(0, belt - y) / Math.max(1, belt - hem), f = d > 0 ? Math.pow(d, 0.9) : 0; return off + flare * f * (1 + 0.18 * Math.abs(Math.sin(th))) + (y > belt ? blouse * bump(y - belt - 7, 6) : 0) + knDrape(th, y, { belt, hem, folds, n, seed }) - (under ? 2.4 * knStep(under - 14, under - 1, y) : 0); };
        (p.worn ??= []).push({ off, hem, top, A: [0, knTau], lie: stand });
        const cloth = (th, y, out, o) => {
          const sn = Math.sin(th), d = Math.max(0, belt - y) / Math.max(1, belt - hem), f = d > 0 ? Math.pow(d, 0.9) : 0, k = knDrape(th, y, { belt, hem, folds, n, seed });
          const r = stand(th, y) + out;
          return skin(th, y, r, o), knWaist(Math.max(Math.min(y, 150), 98), W), y > top && (() => { const q = (y - top) / 2.8, c = Math.cos(th); o.x = knMix(o.x, sn * 8.8, q), o.z = knMix(o.z, c * (c > 0 ? 8.9 : 9.3) - 0.8, q); })(), y < belt && (o.x = (W[0] + r) * sn, o.z = W[3] + ((Math.cos(th) > 0 ? W[1] : W[2]) + r) * Math.cos(th)), o.y = y + (y < belt - 2 ? Math.sin(th * 3 + seed) * folds * 0.9 * f : 0), o.shade = knFoldShade(k / Math.max(0.6, folds)), o;
        };
        const Y = [], step = p.far ? 12 : 6.5, down = Math.max(1, Math.round((belt - hem) / step)), up = Math.max(3, Math.round((top - belt) / (p.far ? 9 : 5)));
        for (let i = 0; i < down; i++) Y.push(hem + (belt - hem) * i / down);
        for (let i = 0; i <= up; i++) Y.push(belt + (top - belt) * i / up);
        Y.push(top + 2.8);
        const turn = (s, y) => { const g = gap(y); return g + s * (knTau - 2 * g); }, hang = folds > 0.3 ? 1 : 0, N = p.seg(folds > 0.3 && !p.far ? 28 : 21, 8);
        p.use(mat, hex, dye).on(knSkirtBone), p.hang(hang, () => p.grid(N, Y.length - 1, (s, t, o, i, j) => { cloth(turn(s, Y[j]), Y[j], 0, o), j || (o.y += torn(turn(s, Y[j]))); }, { thick, back }));
        // A border down both edges of the front, and one along the hem
        if (edge) p.use(...edge), p.hang(hang, () => { for (const e of xe) p.grid(1, Y.length - 1, (s, t, o, i, j) => { const g = gap(Y[j]) + (e > 0 ? s : 1 - s) * wide / 17; cloth(e * g, Y[j], 0.55, o); }); });
        if (hemEdge) p.use(...hemEdge), p.hang(hang, () => p.grid(N, 1, (s, t, o) => { const y = knMix(hem + 0.3, hem + wide * 1.6, t); cloth(turn(s, y), y, 0.6, o); }));
        // Laces across the opening
        if (lace && !p.far) { p.use("leather", laceHex); for (let i = 0; i < lace; i++) { const y = knMix(shut + 1.5, top - 3.5, i / Math.max(1, lace - 1)), a = {}, b = {}; for (const e of xe) cloth(-e * (gap(y) + 0.02), y, 0.5, a), cloth(e * (gap(y + 2.6) + 0.02), y + 2.6, 0.5, b), p.tube([[a.x, a.y, a.z], [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2 + 0.5], [b.x, b.y, b.z]], 0.36, { seg: 4, cap: "" }); } }
        return { cloth, gap, Y };
      },
      // The shirt where it shows: the breast in the opening of a coat, and a soft collar
      shirt(p, { hex = P.cream, low = 116, collar = 1, half = 0.62 } = {}) {
        p.use("linen", hex).on(knTorsoBone), p.grid(p.seg(6, 3), p.far ? 2 : 5, (s, t, o) => { const y = knMix(low, 151, t), th = (s - 0.5) * 2 * half; skin(th, y, 0.7 + 0.35 * Math.sin(th * 9 + y * 0.3), o); });
        collar && (p.on((x, y) => [2, 3, knStep(147, 156, y)]), p.loft([[147.6, 11.6, 9.2, 10.4, -1.2], [151.4, 8.8, 8.2, 9.2, -0.8], [155.2, 7.9, 8.2, 8.6, -0.3]], { arc: [0.24, knTau - 0.24], seg: 13, thick: 0.6, fold: (th) => Math.sin(th * 9) * 0.25 }));
      },
      // A sleeve rolled up above or below the elbow: two turns of cloth lying on each other
      rolled(p, t, mat, hex, dye = 0, only = 0) { p.use(mat, hex, dye); for (const k of xe) only && only !== k || knLimb(p, k, false, t - 0.13, t + 0.11, (q) => 1.5 + 1.3 * Math.pow(Math.abs(Math.sin((q - t + 0.13) / 0.24 * PI * (p.far ? 1 : 2))), 0.6), { seg: 9, step: 0.034 }); },
      // Short sleeves over the shirt, wide at the mouth, cut in tongues if dag is set
      short(p, mat, hex, dye, { to = 0.55, off = 2.2, wide = 1.6, dag = 0, folds = 0.4, thick = 0.6 } = {}) { p.use(mat, hex, dye); for (const k of xe) knLimb(p, k, false, -0.14, to, (t, th) => off + wide * knStep(0.1, to, t), { seg: dag && !p.far ? 14 : 9, step: 0.14, folds, seed: k * 3, thick }), dag && knLimb(p, k, false, to - 0.02, to + 0.15, (t, th) => off + wide + 0.3 + 0.9 * Math.sin(th * 5) * (t > to + 0.05 ? 1 : 0), { seg: p.far ? 7 : 20, step: 0.12, thick: 0.4 }); },
      // Hose of two colours: this leg over the common hose
      leg(p, k, hex, dye, { from = 0.05, to = 1.5, off = 1.2, mat = "wool" } = {}) { p.use(mat, hex, dye), knLimb(p, k, true, from, to, off, { seg: 9, folds: 0.3, seed: k * 2 }); },
      // A close row of buttons from the collar to the hip
      buttons(p, off = 3.2, hex = P.brass, y0 = 100, y1 = 147) { if (p.far) return; p.use("brass", hex).on(knTorsoBone); const n = p.level > 1 ? 12 : 7; for (let i = 0; i < n; i++) { const [x, y, z] = at(0, knMix(y0, y1, i / (n - 1)), off); p.ball(x, y, z, 1.15, 1.15, 0.8, 6, 3); } },
      // Wide sleeves slashed from shoulder to wrist: the pale lining swells out between bands of the coat's cloth
      puffs(p, pale = P.cream) {
        for (const k of xe) {
          const full = k > 0 ? 1.4 : 0.7, bag = (t) => t < 0.98 ? 0.8 + full * Math.sin(knClamp(t + 0.04) * PI) ** 0.7 : 1.0 + 0.5 * Math.sin((t - 1) * 3.4), n = p.far ? 3 : 6;
          p.use("linen", pale), knLimb(p, k, false, -0.1, 1.86, (t) => bag(t) + 0.3, { seg: 10, step: 0.12, folds: 0.3, seed: k });
          p.use("wool", 1, 1); for (let i = 0; i < n; i++) knLimb(p, k, false, 0.02, 1.86, (t) => bag(t) + 1.0, { seg: 2, step: p.far ? 0.3 : 0.14, arc: [i / n * knTau, (i + 0.55) / n * knTau], thick: 0.4 });
          for (const t of [0.98, 1.84]) knLimb(p, k, false, t - 0.05, t + 0.05, 2.4, { seg: 9, step: 0.05 });
        }
      },
      patch(p, k, hex, dye = 0) { p.use("wool", hex, dye), knLimb(p, k, true, 0.80, 1.10, 1.15, { seg: 6, step: 0.10, arc: [-0.95, 0.75] }); },
      garters(p, hex = 1, dye = 1) { for (const k of xe) p.use("wool", hex, dye), knLimb(p, k, true, 1.13, 1.23, 1.5, { seg: 8, step: 0.05 }), p.far || (p.on(k > 0 ? 12 : 15), (() => { const [x, y, z] = knLimbAt(k, true, 1.18); for (const d of [0, 1]) p.tube([[x + k * 6.6, y, z + 2.6 - d * 2], [x + k * 8.4, y - 4 - d, z + 3.4 - d * 3], [x + k * 8.2, y - 9 - d * 2, z + 3 - d * 3]], [[0.9, 0.35]], { seg: 4 }); })()); },

      // ----- Hoods -----
      // The gugel: a cape over the shoulders, its hem cut in tongues (dags), the hood thrown back on the shoulder blades, its long tail hanging
      gugel(p, { mat = "wool", hex = 1, dye = 1, low = 134.5, dags = 0, deep = 6, over = 0, down = 1, tail = 1, edge = null, seed = 1 } = {}) {
        const N = dags && !p.far ? dags * 4 : p.seg(22, 9), e = over, tongue = (th) => dags ? deep * Math.pow(Math.abs(Math.sin(th * dags / 2)), 0.7) : 0;
        const x = knJoint[5][0] + knArmR[0][1] + 3.7 + e, R = [[low, x + 0.7, 15.8 + e, 16.0 + e, -0.8], [140, x + 0.3, 15.2 + e, 15.7 + e, -0.9], [146, x - 2.6, 14.2 + e, 15.0 + e, -1.1], [150.6, x - 7.2, 12.8 + e * 0.7, 13.9 + e * 0.7, -1.2], [153.2, x - 12.4, 11.0 + e * 0.4, 12.2 + e * 0.4, -1.1], [155, 11.0, 9.4, 10.5, -0.8], [157.4, 8.3, 8.6, 8.9, -0.4]];
        const ring = capeRings(R, 3.2), f = (th, t, o, out = 0) => { const q = 1 - t, k = (Math.sin(th * 7 + seed) * 0.62 + Math.sin(th * 12 + seed * 2) * 0.38) * (0.15 + 1.25 * q * q); ring(th, t, k + out, o), o.shade = 1 + knClamp(k * 0.10, -0.2, 0.08); };
        p.use(mat, hex, dye).on(yoke), p.grid(N, 6, (s, t, o, i, j) => { const th = PI + s * knTau; f(th, capeStep[j], o), j || (o.y -= tongue(th)); }, { thick: 0.8 });
        edge && (p.use(...edge), p.grid(N, 1, (s, t, o) => { const th = PI + s * knTau; f(th, t * 0.12, o, 0.5), t || (o.y -= tongue(th)); }));
        if (!down) return;
        // The hood itself, empty, lies in a roll round the neck and in a bag between the shoulders
        const m = p.far ? 8 : 16; p.use(mat, hex, dye).on((x, y) => [2, 3, 0.45]);
        p.tube(Array.from({ length: m + 1 }, (_, i) => { const a = i / m * knTau, c = Math.cos(a); return [Math.sin(a) * 9.4, 154.4 - 1.9 * c, -0.9 + c * (c > 0 ? 8.6 : 10.6)]; }), Array.from({ length: m + 1 }, (_, i) => { const c = Math.cos(i / m * knTau), k = 2.3 - 0.9 * c + 0.25 * Math.sin(i * 2.4); return [k * 0.92, k * 1.15]; }), { seg: 7, cap: "", up: [0, 1, 0] });
        p.on(2), p.loft([[137, 1.4, 1.2, 1.6, -17.6], [140.6, 5.0, 2.2, 3.0, -17.0], [146, 7.6, 3.0, 4.2, -15.2], [151.4, 8.4, 3.4, 4.0, -12.2], [155, 6.6, 3, 2.6, -10.6]], { seg: 10, smooth: 2, fold: (th, t) => Math.sin(th * 4 + t * 5) * 0.4 });
        tail && p.with({ flutter: 0.02 }, () => p.on((x, y) => y > 128 ? [2, 1, knStep(140, 124, y) * 0.5] : [1, 0, 0.3]).tube([[0, 139, -18.4], [1.2, 131, -19.0], [2.2, 121, -18.0], [2.6, 111, -17.4]], [[1.9, 1.3], [1.7, 1.1], [1.4, 1.0], [0.8, 0.7]], { seg: 5, up: [0, 0, 1] }));
      },
      // A scarf knotted round the neck, two ends on the breast
      scarf(p, { mat = "wool", hex = 1, dye = 1, side = 1 } = {}) {
        const m = p.far ? 8 : 16; p.use(mat, hex, dye).on((x, y) => [2, 3, knStep(146, 157, y) * 0.8]);
        p.tube(Array.from({ length: m + 1 }, (_, i) => { const a = i / m * knTau, c = Math.cos(a); return [Math.sin(a) * 9.6, 152.6 - 2.6 * c, -0.8 + c * (c > 0 ? 9.6 : 9.8)]; }), Array.from({ length: m + 1 }, (_, i) => { const k = 2.5 + 0.35 * Math.sin(i * 2.1); return [k * 0.9, k * 1.1]; }), { seg: 7, cap: "", up: [0, 1, 0] });
        const y = 148.4, z = 10.8; p.on(2).ball(side * 3, y, z, 2.6, 2.2, 1.9, 7, 4), p.with({ flutter: 0.03 }, () => { p.tube([[side * 3, y - 1, z + 0.4], [side * 4.6, y - 7, z + 3.8], [side * 4.4, y - 15, z + 5.4]], [[1.8, 0.7], [2.6, 0.6], [2.9, 0.5]], { seg: 5, up: [0, 0, 1] }), p.tube([[side * 3, y - 1, z], [side * 0.8, y - 6, z + 3.2], [side * 0.2, y - 11, z + 4.4]], [[1.6, 0.7], [2.3, 0.6], [2.5, 0.5]], { seg: 5, up: [0, 0, 1] }); });
      },
      // His cloak, rolled up and worn over one shoulder, tied together at the other hip: the poor man's coat of colours
      cloakRoll(p, { mat = "wool", hex = 1, dye = 1, k = 1, r = 4.0, off = 3.4, cord = P.dark, lining = null } = {}) {
        const L = [], put = (x, y, f, more = 0) => { knWaist(y, W); const q = knClamp(x / (W[0] + off), -0.97, 0.97); L.push([x, y, W[3] + (f ? 1 : -1) * ((f ? W[1] : W[2]) + off + r * 0.55 + more) * Math.pow(1 - Math.pow(Math.abs(q), 2.25), 0.444)]); }, m = p.far ? 3 : 6;
        for (let i = 0; i <= m; i++) put(k * knMix(11.4, -13.5, i / m), knMix(146.5, 107, i / m), 1);
        L.push([-k * (20.6 + off * 0.8), 101.5, 0.4]);
        for (let i = m; i >= 0; i--) put(k * knMix(11.4, -13.5, i / m), knMix(147.5, 107, i / m), 0);
        L.push([k * 12.4, 155 + r * 0.2, -1.2]), L.push(L[0]);
        const R = L.map((_, i) => { const q = i / (L.length - 1), w = r * (1 + 0.07 * Math.sin(i * 2.3)); return [w, w * 0.92]; });
        p.use(mat, hex, dye).on((x, y) => y > 150 ? [2, 3, 0.15] : knTorsoBone(x, y)), p.tube(L, R, { seg: 9, cap: "", up: [0, 0, 1] });
        // The outer turn of the cloth, a little loose, and the cords that hold the roll
        const cut = (q) => { const i = Math.min(L.length - 2, Math.floor(q * (L.length - 1))), u = q * (L.length - 1) - i; return L[i].map((v, n) => knMix(v, L[i + 1][n], u)); };
        p.use("leather", cord); for (const q of p.far ? [] : [0.10, 0.27, 0.62, 0.80]) { const a = cut(q - 0.012), b = cut(q + 0.012); p.tube([a, b], [[r * 1.10, r * 1.04]], { seg: 9, cap: "" }); }
        if (!p.far) { const a = [-k * (21.4 + off * 0.8), 100, 1.6]; p.on(0, 1, 0.4).tube([[a[0], a[1], a[2] - 3], [a[0], a[1], a[2] + 3]], r * 0.92, { seg: 8 }), p.tube([a, [a[0] - k * 1.6, a[1] - 9, a[2] + 2], [a[0] - k * 1, a[1] - 17, a[2] + 2.6]], [[1.0, 0.4]], { seg: 4 }); }
      },

      // ----- What hangs on a belt. Drawn hanging from (0, 0), its face to +z. th: where on the belt -----
      hip(p, th, y, off, fn, share = 0.4) { const [x, , z] = at(th, y, off); p.on(knB.hips, Math.sin(th) > 0 ? knB.thighL : knB.thighR, share), p.at(x, y, z, 0, Math.atan2(x * 1.15, z), 0, fn); },
      purse(p, th = -0.75, off = 5, hex = P.tan) { T.hip(p, th, 103, off, () => { p.use("leather", hex), p.loft([[-13.4, 2.4, 1.2, 0.8], [-12, 4.6, 2.4, 1.2], [-7, 5.2, 3.2, 1.2], [-2, 4.0, 2.2, 1.0], [1.6, 3.2, 1.4, 0.8]], { seg: 9, cap: "b", smooth: 2, fold: (a) => Math.sin(a * 5) * 0.25 }), p.use("leather", P.dark), p.grid(p.far ? 2 : 5, p.far ? 1 : 3, (s, t, o) => { const a = (s - 0.5) * 2; o.x = a * 4.6, o.y = 2 - (1 - t) * (9.4 - 3.2 * a * a), o.z = 1.7 + 2.4 * Math.sin((1 - t) * 1.9) * (1 - 0.3 * a * a); }, { thick: 0.5 }), p.use("brass", P.brass), p.ball(0, -7.2, 4.1, 1.1, 1.1, 0.7, 6, 4); }); },
      // A bottle gourd on a cord
      gourd(p, th = 1.05, off = 5, hex = 0xa8763a) { T.hip(p, th, 103, off + 2, () => { p.at(0, 0, 1.6, 0.06, 0, 0.10, () => { p.use("bone", hex), p.loft([[-20, 0.8, 0.8], [-18.4, 3.9, 3.9], [-14, 5.0, 5.0], [-10, 3.5, 3.5], [-7.8, 2.2, 2.2], [-5, 2.9, 2.9], [-2.6, 1.7, 1.7], [-1.2, 1.2, 1.2]], { seg: 9, smooth: 2, cap: "b" }), p.use("wood", P.oak), p.tube([[0, -1.6, 0], [0, 1.2, 0]], 1.2, { seg: 6 }), p.use("linen", P.rope), p.loft([[-8.6, 2.7, 2.7], [-7.2, 2.7, 2.7]], { seg: 8 }), p.tube([[2.4, -8, 0], [3.4, -2, -1], [1, 2.6, -2]], 0.5, { seg: 4 }), p.tube([[-2.4, -8, 0], [-3.4, -2, -1], [-1, 2.6, -2]], 0.5, { seg: 4 }); }); }); },
      // Bread in a linen bag, its strap over the shoulder
      satchel(p, th = 1.9, off = 5.4, hex = 0xb09c74, { k = -1, strap = 1, flap = null } = {}) {
        T.hip(p, th, 101, off + 1.4, () => { p.use("linen", hex), p.loft([[-16.5, 6.6, 2.0, 1.4], [-15, 8.2, 3.2, 1.8], [-8, 8.4, 3.8, 1.8], [-1, 7.4, 2.2, 1.2], [1, 6.8, 1.2, 1.0]], { seg: 10, square: 2.8, cap: "b", fold: (a, t) => Math.sin(a * 4 + t * 6) * 0.3 }), p.use(...(flap || ["linen", hex, 0])), p.grid(p.far ? 2 : 5, p.far ? 1 : 3, (s, t, o) => { const a = (s - 0.5) * 2; o.x = a * 7.9, o.y = 1.6 - (1 - t) * (10.6 + 0.6 * Math.sin(s * 7)), o.z = 1.6 + 3.0 * Math.sin((1 - t) * 1.8), o.shade = 1.06; }, { thick: 0.6 }), p.far || (p.use("bone", P.horn), p.ball(0, -7.6, 5.0, 1.0, 1.0, 0.6, 6, 3)); }, 0.3);
        strap && knStrap(p, k, { hex: P.tan, off: off - 0.6, wide: 1.6 });
      },
      // The horn that calls the company, on a cord
      horn(p, th = 1.2, off = 5.4) { T.hip(p, th, 104, off + 1.6, () => { p.use("bone", 0xbfa878), p.tube([[-9.5, -1, 0], [-7, -7.6, 1.2], [-0.5, -11.6, 1.8], [6.4, -9.4, 1.2], [10.6, -3, 0]], [3.3, 2.8, 2.2, 1.5, 0.9], { seg: 8 }), p.use("brass", P.brass), p.tube([[-9.9, 0.4, 0], [-9.1, -2.4, 0.2]], 3.5, { seg: 8 }), p.tube([[10.2, -3.8, 0], [11.4, -1.2, -0.2]], 1.2, { seg: 6 }), p.use("leather", P.dark), p.tube([[-8, -4, 0], [-3, 2, -2], [4, 2.4, -2], [9.6, -4.6, 0]], 0.5, { seg: 4, cap: "" }); }, 0.3); },
      // A small round shield of steel, hung on the hilt at the left hip
      buckler(p, th = 1.45, off = 6.4, y = 95) { T.hip(p, th, y, off + 1, () => { p.use("steel", P.steel), p.grid(p.far ? 9 : 18, 3, (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t), R = 13.4; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 4.4 - 3.2 * q * q; }, { thick: 0.8, flip: true }), p.use("wool", 1, 1), p.grid(p.far ? 9 : 18, 1, (s, t, o) => { const a = -s * knTau, q = 0.86 - 0.24 * t; o.x = Math.cos(a) * 13.4 * q, o.y = Math.sin(a) * 13.4 * q, o.z = 5.1 - 3.2 * q * q; }, { flip: true }), p.use("steel", P.iron), p.ball(0, 0, 4.4, 4.6, 4.6, 3.2, 10, 5); }, 0.4); },
      // Arrows through the belt behind the right hip, or in a bag of linen: [how many, colour of the bag]
      sheaf(p, { n = 12, bag = 0, y = 103, off = 5.6, th = -2.45, lean = 0.40, long = 62 } = {}) {
        const [x, , z] = at(th, y, off); p.on(knB.hips, knB.belly, 0.3), p.at(x, y, z - 1.2, -0.10, 0, -lean, () => {
          bag && (p.use("linen", bag), p.loft([[-34, 3.2, 3.2], [-31, 4.6, 4.2], [-8, 5.4, 4.8], [4, 4.6, 4.2], [8, 3.6, 3.4], [12, 4.8, 4.6]], { seg: 9, cap: "b", fold: (a, t) => Math.sin(a * 6) * 0.3, thick: p.far ? 0 : 0.4 }), p.use("wool", 1, 1), p.loft([[7, 4.0, 3.8], [9.4, 4.0, 3.8]], { seg: 9 }), p.loft([[-27, 4.9, 4.5], [-19, 5.3, 4.8]], { seg: 9 }));
          bag || (p.use("leather", P.dark), p.loft([[-3, 4.4, 3.2], [2, 4.4, 3.2]], { seg: 8, thick: 0.4 }));
          const m = p.far ? Math.min(7, n) : n;
          for (let i = 0; i < m; i++) { const a = i * 2.4, q = Math.sqrt((i + 0.5) / m), ex = Math.cos(a) * q * 3.4, ez = Math.sin(a) * q * 2.6, h = long * 0.52 + (i * 7) % 6, gx = ex * 1.9, gz = ez * 1.8; p.use("wood", P.ash), p.tube([[ex * 0.7, bag ? 0 : -long * 0.52, ez * 0.7], [gx, h, gz]], 0.55, { seg: 3, cap: "" }), p.use("plume", i % 4 === 1 ? 1 : P.white, i % 4 === 1 ? 1 : 0); for (const b of [0, 1, 2]) p.at(gx * 0.93, h - 4.6, gz * 0.93, 0, b * 2.09, 0, () => p.slab([[0, -5.6], [2.3, -4.0], [2.3, 3.6], [0, 5.4]], 0, 0.35)); if (!bag) p.use("steel", P.iron), p.far || p.at(ex * 0.7, -long * 0.52, ez * 0.7, PI, 0, 0, () => p.blade([[0, 0.8, 0.5], [6, 0.1, 0.1]])); }
        });
      },
      // Bolts in a wide box of hide and wood at the right hip, its mouth open
      boltBox(p, { hex = 0x6b4a2c, th = -2.0, off = 6 } = {}) {
        T.hip(p, th, 100, off + 1, () => p.at(0, 0, 0, 0.05, 0, -0.16, () => { p.use("fur", hex), p.loft([[-22, 7.4, 3.6, 2.8], [-6, 6.2, 3.4, 2.8], [6, 4.8, 3.2, 2.6]], { seg: 10, square: 3, cap: "b", thick: 0.5 }), p.use("leather", P.dark), p.loft([[-22.4, 7.7, 3.9, 3.1], [-20, 7.6, 3.9, 3.1]], { seg: 10, square: 3 }), p.use("wool", 1, 1), p.loft([[3.4, 5.4, 3.6, 3.0], [6.6, 5.2, 3.6, 3.0]], { seg: 10, square: 3 }); const m = p.far ? 5 : 11; for (let i = 0; i < m; i++) { const x = (i / (m - 1) - 0.5) * 7.4, z = i % 2 ? 1.2 : -0.8, h = 12 + (i * 5) % 4; p.use("wood", P.ash), p.tube([[x * 0.9, 0, z], [x * 1.1, h, z]], 0.75, { seg: 3, cap: "" }), p.use("plume", i % 3 ? P.white : 1, i % 3 ? 0 : 1), p.at(x * 1.08, h - 3, z, 0, i, 0, () => p.slab([[-1.9, -3.4], [1.9, -3.4], [1.5, 3.2], [-1.5, 3.2]], 0, 0.35)); } }), 0.3);
      },

      // Prayer beads or a chain with a cross, from the girdle
      beads(p, hex = 0x4a2f1c) { p.on(knB.front).use(hex === P.gold ? "gild" : "wood", hex); const n = p.far ? 0 : 13; for (let i = 0; i < n; i++) p.ball(-6.5 + 2.6 * Math.sin(i / 12 * PI), 101 - i * 2.1, 15.6 + i * 0.22, 0.95, 0.95, 0.95, 6, 4); p.use("gild", P.gold), p.box(-6.4, 70.4, 19.0, 1.3, 7.6, 1), p.box(-6.4, 71.8, 19.0, 5, 1.3, 1); },
      // The square sleeves of a herald's tabard, the arms on both of them
      shoulderWings(p, o) { p.use("arms", 1, 1); for (const k of xe) p.on((x, y) => [2, k > 0 ? knB.armL : knB.armR, knStep(10, 31, Math.abs(x)) * 0.8]), p.grid(p.seg(8, 4), p.far ? 2 : 6, (s, t, q) => { const a = (s - 0.5) * 2, u = 1 - t; q.x = k * (15 + 15.4 * Math.sin(Math.min(1.5, u * 1.75)) + 1.5 * u), q.y = 152.6 - 1.4 * a * a - 23 * u * u, q.z = -1 + a * (9.6 + 3.2 * u), q.u = (6.5 + a * 0.38) / 4, q.v = (o.r + 0.04 + u * 0.5) / 8; }, { thick: 0.7, flip: k < 0 }); },
      // The veil of a married woman, and a kerchief knotted at the nape
      wimple(p, hex = P.cream) { const w = [0, 0, 0, 0], lie = (y, side, front, back, off) => (knWaist(y, w), [y, side, Math.max(front, w[3] + 1 + w[1] + off), Math.max(back, w[2] + off - w[3] - 1), -1]); p.on((x, y) => y > 160 ? [4, 4, 0] : [2, 3, knStep(146, 158, y)]).use("linen", hex), p.loft([lie(139, 18.6, 14.4, 16.4, 4.6), lie(144, 17.8, 13.4, 15.6, 4.8), lie(148.6, 16.0, 11.6, 13.6, 4.8), [152.6, 11.8, 10.4, 12.4, -0.6], [155.4, 9.8, 9.0, 11.0, -0.2], [158, 9.6, 9.0, 11.2, 0]], { seg: 16, square: 2.2, thick: 0.5, fold: (th, t) => Math.sin(th * 7) * 0.5 * (1 - t) }), p.loft([[158, 9.8, 9.2, 11.8, 0], [164, 10.6, 9.6, 12.8, 0], [170, 10.9, 11.2, 12.8, 0]], { arc: [0.82, knTau - 0.82], seg: 13, thick: 0.6 }), p.loft([[170, 10.9, 11.5, 12.8, 0], [175.4, 9.4, 10.2, 11.4, 0], [179.6, 5.6, 6.2, 7.4, -0.4], [181.4, 1, 1, 1.4, -0.6]], { seg: 14, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 5) * 0.25 }); },
      scarfHead(p, hex = 1, dye = 1) { p.on(4).use("linen", hex, dye), p.loft([[165.4, 10.2, 8.4, 12.6, 0], [169.6, 10.3, 10.9, 12.3, 0], [174.6, 9.4, 10.3, 11.4, 0], [178.8, 6.0, 6.8, 8.0, 0], [181, 1, 1, 1, 0]], { seg: 13, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 6) * 0.3 }), p.ball(0, 164.4, -12.6, 2.4, 2.0, 2.0, 7, 4), p.with({ flutter: 0.03 }, () => { for (const k of xe) p.tube([[k * 0.6, 164, -12.6], [k * 2.6, 158, -14.2], [k * 3.2, 151, -14.6]], [[1.6, 0.5], [2.2, 0.4], [2.0, 0.3]], { seg: 4 }); }); },

      // ----- Hats -----
      // A cap of linen tied under the chin
      coif(p, hex = P.cream) { p.on(4).use("linen", hex), p.loft([[158.4, 9.4, 6, 11.2, 0], [163, 9.9, 8, 11.7, 0.1], [168.4, 10.1, 9.8, 11.9, 0.1]], { arc: [0.98, knTau - 0.98], seg: 13, thick: 0.5 }), p.loft([[168.4, 10.1, 10.6, 11.9, 0.1], [173.6, 9.5, 10.2, 11.2, 0], [178, 6.6, 7.2, 8.2, 0], [180.2, 1.6, 1.8, 2.2, 0]], { seg: 14, smooth: 2, cap: "t", fold: (th, t) => 0.35 * bump(Math.sin(th), 0.12) }), p.tube([[8.8, 160, 4.4], [6.4, 154, 6.6], [0, 151.6, 8.4], [-6.4, 154, 6.6], [-8.8, 160, 4.4]], 0.5, { seg: 4, cap: "" }); },
      // The hat of an archer: long beak in front, the brim turned up behind
      bycocket(p, { hex = 1, dye = 1, lining = [P.cream, 0], feather = null, fdye = 0, beak = 1, mat = "wool" } = {}) {
        p.on(4).use(mat, hex, dye), p.loft([[168, 10.2, 10.8, 11.8, 0], [172.4, 9.8, 10.4, 11.4, 0], [178, 7.4, 8.0, 9.2, -0.4], [183.4, 3.6, 4.0, 5.2, -1.8], [185.6, 0.8, 0.8, 1.2, -3.2]], { seg: 14, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 3 + 1) * 0.35 });
        const brim = (s, t, o, out = 0) => { const a = PI + s * knTau, c = Math.cos(a), sn = Math.sin(a), f = knStep(0.25, 0.92, c), ext = 1.0 + 3.4 * (1 - f) * 0.35 + 11.5 * beak * f, u = 6.8 * (1 - f) + 0.4 * f, r = t * ext + out; o.x = sn * (10.3 + r * (1 - 0.5 * f)), o.z = c * ((c > 0 ? 10.9 : 11.9) + r), o.y = 168.4 + u * Math.pow(t, 0.8) - 1.2 * f * t * t; };
        p.use(mat, lining[0], lining[1]), p.grid(p.seg(22, 11), 2, (s, t, o) => brim(s, t, o), { thick: 0.7, back: [mat, hex, dye] });
        feather !== null && knFeather(p, 10.4, 171, -1, feather, fdye, 27);
      },
      // The knitted cap of a townsman, its edge turned up in a roll
      acorn(p, { hex = 1, dye = 1, roll = null, feather = null, fdye = 0 } = {}) {
        p.on(4).use("wool", hex, dye), p.loft([[168.6, 10.2, 10.8, 11.8, 0], [173.6, 10.2, 10.9, 11.8, -0.2], [179, 7.6, 8.2, 9.4, -0.9], [182.2, 3.0, 3.2, 4.0, -1.8], [183.6, 0.8, 0.8, 1, -2.2]], { seg: 14, smooth: 2, cap: "t", fold: (th, t) => Math.sin(th * 5 + 1) * 0.35 * (1 - t) });
        p.use("wool", ...(roll || [hex, dye])), p.grid(p.seg(18, 9), 4, (s, t, o) => { const a = PI + s * knTau, b = t * PI, c = Math.cos(a), r = 1.5 * Math.sin(b); o.x = Math.sin(a) * (10.5 + r), o.z = c * ((c > 0 ? 11.1 : 12.1) + r), o.y = 169.0 + (1 - Math.cos(b)) * 2.0 + 0.5 * Math.sin(a * 3 + 1), o.shade = 0.94 + 0.06 * Math.sin(b * 2); });
        feather !== null && knFeather(p, 10.8, 172, -2, feather, fdye, 25);
      },
      // The French chaperon: a thick roll of cloth on the head, the old hood falling out of it on one side, its tail thrown over the shoulder
      chaperon(p, { hex = 1, dye = 1, fall = [0.80, 1], tail = 1, k = -1, feather = null } = {}) {
        const m = p.far ? 9 : 22, R = 3.5;
        p.on(4).use("wool", ...fall), p.loft([[170, 10.2, 10.8, 11.6, 0], [175.4, 9.6, 10.2, 11, 0], [178.6, 6.4, 6.8, 7.6, 0], [180, 1.2, 1.2, 1.6, 0]], { seg: 11, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 5) * 0.5 });
        p.use("wool", hex, dye), p.tube(Array.from({ length: m + 1 }, (_, i) => { const a = i / m * knTau, c = Math.cos(a); return [Math.sin(a) * 11.4, 172.2 + 1.3 * Math.sin(a) * k - 0.5 * c, c * (c > 0 ? 12.2 : 13.0) - 0.2]; }), Array.from({ length: m + 1 }, (_, i) => { const w = R * (1 + (p.far ? 0 : 0.10 * Math.sin(i / m * knTau * 6))); return [w * 0.94, w]; }), { seg: 8, cap: "", up: [0, 1, 0] });
        // The fall: gathered at the crown, spread in pleats over the ear, its edge cut in leaves
        p.use("wool", ...fall), p.with({ flutter: 0.012 }, () => p.grid(p.seg(12, 5), p.far ? 3 : 5, (s, t, o) => { const a = (s - 0.5) * 2, u = 1 - t, w = knMix(2.4, 8.6, u), pl = Math.sin(s * 22) * 0.6 * u; o.x = k * (4 + 13.4 * Math.sin(Math.min(1.5, u * 1.9)) - 2.4 * knStep(0.6, 1, u) + pl), o.y = 178.6 + 3.2 * Math.sin(u * 2.9) - 19.6 * u * u - (t === 0 ? 1.8 * Math.abs(Math.sin(s * 9)) : 0), o.z = -1.5 + a * w * (1 - 0.1 * u); }, { thick: 0.7, flip: k < 0 }));
        if (tail) p.use("wool", hex, dye), p.on((x, y) => y > 160 ? [4, 3, knStep(172, 158, y) * 0.6] : [2, 3, knStep(146, 160, y)]), p.with({ flutter: 0.015 }, () => p.tube([[-k * 9, 173, -4], [-k * 13.6, 166, -5], [-k * 13.2, 157, -1.6], [-k * 11.4, 152.4, 6.0], [-k * 9.4, 143, 14.6], [-k * 8.4, 128, 16.4], [-k * 8.8, 116, 16.6]], [[2.4, 1.2], [2.8, 0.9], [2.8, 0.9], [2.8, 0.8], [2.7, 0.6], [2.6, 0.5], [2.4, 0.4]], { seg: 5, up: [0, 0, 1] }));
        feather !== null && knFeather(p, k * 11, 175, 1, feather, 0, 28);
      },
      // A tall hat of felt with a narrow brim, bent up on one side
      tallHat(p, { hex = 0x70502f, dye = 0, band = [1, 1], feather = P.white, fdye = 0, high = 1, lining = null } = {}) {
        p.on(4).use("wool", hex, dye), p.loft([[168.4, 10.2, 10.8, 11.8, 0], [173, 9.6, 10.2, 11, 0], [180, 8.0, 8.4, 9.2, -0.4], [168 + 19 * high, 6.0, 6.2, 6.8, -1.2], [168 + 21.6 * high, 3.2, 3.2, 3.6, -1.6], [168 + 22.2 * high, 0.8, 0.8, 0.8, -1.7]], { seg: 14, smooth: 2, cap: "t", fold: (th, t) => Math.sin(th * 2 + 4 * t) * 0.35 });
        p.use("wool", ...(lining || [hex, dye])), p.grid(p.seg(20, 10), 2, (s, t, o) => { const a = PI + s * knTau, c = Math.cos(a), sn = Math.sin(a), e = 5.2 * t; o.x = sn * (10.2 + e * (sn > 0 ? 0.55 : 1)), o.z = c * ((c > 0 ? 10.9 : 11.8) + e), o.y = 168.4 + t * (0.4 + 5.6 * knStep(0.2, 0.9, sn) + 0.8 * c * c); }, { thick: 0.7, back: ["wool", hex, dye] });
        p.use("wool", ...band), p.loft([[168.9, 10.6, 11.2, 12.1, 0], [173.2, 10.0, 10.6, 11.4, 0]], { seg: 13, thick: 0.35, fold: (th) => Math.sin(th * 11) * 0.15 });
        feather !== null && knFeather(p, 10.6, 171, 0, feather, fdye, 28);
      },
      // The French iron hat: a tall cone with a narrow brim that falls like a roof. mail: a hood of mail under it
      chapel(p, { hex = P.steel, band = 0, low = 0, mail = 0 } = {}) {
        const h = low ? 0.72 : 1, y = (v) => 169 + (v - 169) * h;
        mail && (p.on((x, yy) => [2, 3, knStep(148, 157, yy)]).use("mail", P.mail), p.loft([[142.6, 17.4, 12.6, 13.6, -1], [148, 13.4, 11.2, 12.4, -0.8], [153, 9.8, 9.8, 10.8, -0.4], [157, 9.4, 9.4, 11, 0]], { seg: 14, thick: 0.5 }), p.loft([[157, 9.5, 9.4, 11, 0], [163, 9.7, 9.6, 11.3, 0], [169, 9.8, 10.4, 11.4, 0]], { arc: [0.62, knTau - 0.62], seg: 13, thick: 0.6 }));
        p.on(4).use("steel", hex), p.loft([[169, 10.5, 11.2, 12.2, 0], [y(174), 9.9, 10.6, 11.6, -0.1], [y(181), 7.6, 8.2, 9.2, -0.5], [y(188), 4.2, 4.6, 5.4, -1], [y(193), 1.4, 1.5, 1.8, -1.4], [y(194.4), 0.4, 0.4, 0.5, -1.5]], { seg: 16, smooth: 2, cap: "t", fold: (th) => 0.4 * bump(Math.sin(th * 2), 0.14) });
        p.grid(p.seg(20, 11), 2, (s, t, o) => { const a = PI + s * knTau, c = Math.cos(a), e = 6.6 * t; o.x = Math.sin(a) * (10.4 + e), o.z = c * ((c > 0 ? 11.1 : 12.1) + e * 1.08), o.y = 169.8 - 4.2 * t - 0.9 * t * t; }, { thick: 0.7, flip: true });
        p.use("steel", P.edge), p.tube(Array.from({ length: p.far ? 11 : 21 }, (_, i) => { const a = i / (p.far ? 10 : 20) * knTau, c = Math.cos(a); return [Math.sin(a) * 17, 164.9, c * ((c > 0 ? 11.1 : 12.1) + 7.1)]; }), 0.6, { seg: 5, cap: "" });
        p.use(...(band ? ["wool", 1, 1] : ["leather", P.dark])), p.loft([[169.3, 10.9, 11.6, 12.6, 0], [band ? 173.4 : 171.4, 10.4, 11.1, 12.1, 0]], { seg: 14, thick: 0.4 });
      },
      // Twisted cloth round a helmet, white and dyed by turns, and the mantling that falls behind
      torse(p, { y = 172.4, r = 11.4, back = 12.2, mantle = 1, pale = P.cream } = {}) {
        const m = p.far ? 8 : 12; p.on(4);
        for (let i = 0; i < m; i++) { const a = i / m * knTau, b = (i + 1.15) / m * knTau, q = (u) => [Math.sin(u) * r, y, Math.cos(u) * back]; p.use("wool", i % 2 ? pale : 1, i % 2 ? 0 : 1), p.tube([q(a), q((a + b) / 2), q(b)], [2.1, 2.5, 2.1], { seg: 6, cap: "", up: [0, 1, 0] }); }
        mantle && p.with({ flutter: 0.03 }, () => p.on((x, yy) => [4, 3, knStep(166, 148, yy) * 0.7]).use("wool", 1, 1).grid(p.seg(14, 6), p.far ? 3 : 6, (s, t, o) => { const u = 1 - t, a = PI + (s - 0.5) * knMix(2.4, 2.9, u), w = knMix(10.6, 14.8, u) + Math.sin(s * 25) * 0.9 * u; o.x = Math.sin(a) * w, o.z = Math.cos(a) * (w + 1.6), o.y = y + 1 - 25 * u + (t === 0 ? -3.4 * Math.abs(Math.sin(s * 9.4)) : 0); }, { thick: 0.6, back: ["wool", pale, 0] }));
      },

      // ----- Two armourers -----
      // The shoulder of Milan: one great smooth plate that wraps breast and back, a rolled edge, and on the left a wall that guards the neck
      milan(p, k, { hex = P.steel, trim = null, s = 1, wall = 6.4 } = {}) {
        const S = knJoint[k > 0 ? 5 : 8], bone = k > 0 ? 5 : 8;
        p.at(S[0] - k * 0.8, S[1] + 1.4, S[2], 0, 0, k * 0.14, () => {
          const f = (a, t, o, out = 0) => { const sn = Math.sin(a), cs = Math.cos(a), side = Math.max(0, sn), R = (sn < 0 ? 8.2 : 8.2 + 2.0 * side) + 3.6 * Math.abs(cs) ** 1.6 + (cs < 0 ? 0.8 * -cs : 0), r = R * s * Math.pow(Math.cos(t * PI / 2), 0.62) + 0.9 * (1 - t) ** 8 + out; o.x = k * (1.0 + sn * r), o.y = s * (5.0 * Math.pow(Math.sin(t * PI / 2), 0.8) - 0.6 - (9.0 * side ** 1.3 + 3.4 * Math.abs(cs) ** 2) * Math.pow(1 - t, 1.5)) + out * t, o.z = cs * r; };
          p.on(knPlateBone(k, 0.42)), p.use("steel", hex), p.grid(p.seg(18, 8), p.far ? 3 : 7, (u, t, o) => f(k * (-PI + u * knTau), t, o), { thick: 0.8 });
          const m = p.far ? 9 : 20; p.use(trim ? "brass" : "steel", trim || P.edge), p.tube(Array.from({ length: m + 1 }, (_, i) => { const o = {}; f(-PI + i / m * knTau, 0, o, 0.1); return [o.x, o.y, o.z]; }), [[0.75, 0.75]], { seg: 5, cap: "" });
          if (wall) p.use("steel", hex), p.grid(p.far ? 4 : 9, p.far ? 1 : 3, (u, t, o) => { const a = (u - 0.5) * 2.1, h = wall * (k > 0 ? 1 : 0.62) * (1 - 0.55 * Math.abs(u - 0.5) ** 1.5 * 2.8); o.x = -k * (3.4 + 1.0 * t * t) + k * (1 - Math.cos(a)) * 6.5, o.y = 3.2 + h * t, o.z = Math.sin(a) * 9.6; }, { thick: 0.8 });
          p.on(knPlateBone(k, 0.80)); for (const i of [0, 1]) p.use("steel", hex), p.grid(p.seg(9, 6), 1, (u, t, o) => { const a = PI / 2 + (u - 0.5) * PI * 1.1, r = (10.0 - i * 1.0 + (1 - t) * 0.7) * s; o.x = k * (0.8 + Math.sin(a) * r * 0.94), o.y = (-7.0 - i * 3.8 - 4.8 * (1 - t) + 2.4 * Math.abs(u - 0.5) * 2) * s, o.z = Math.cos(a) * r; }, { thick: 0.7, flip: k < 0 });
        });
      },
      // The shoulder of France: many narrow plates close to the arm, each edged with gold, and a gilt roundel before the armpit
      spaulder(p, k, { hex = P.steel, trim = P.gold, s = 1, lames = 5, disc = k < 0 } = {}) { // on the left the shield guards the armpit
        const S = knJoint[k > 0 ? 5 : 8], bone = k > 0 ? 5 : 8, L = p.far ? 3 : lames;
        p.at(S[0] - k * 0.6, S[1] + 0.8, S[2], 0, 0, k * 0.16, () => {
          // Each plate is a hoop from breast to back, lying over the next one below
          const hoop = (i, u, t, o, out = 0) => { const e = (i + t * -1.18 + 1) / L, b = -0.42 + 1.95 * e, a = (u - 0.5) * PI * knMix(0.92, 1.24, e), r = 9.6 - (k > 0 ? 1.5 : 1.0) * e + (t < 0.5 ? 0.35 : 0) + out, up = Math.cos(b), ou = Math.sin(b); o.x = k * (ou * r * Math.cos(a) * 0.98 + 0.6), o.y = (up * r * 0.72 * Math.cos(a) - (k > 0 ? 6.4 : 7.6) * Math.max(0, e - 0.62)) * s - 1.4 - 1.6 * (1 - Math.cos(a)), o.z = Math.sin(a) * r * 1.04; };
          for (let i = 0; i < L; i++) p.on(knPlateBone(k, 0.30 + 0.58 * i / L)), p.use("steel", hex), p.grid(p.seg(12, 6), p.far ? 1 : 2, (u, t, o) => hoop(i, u, t, o), { thick: 0.7, flip: k < 0 }), trim && (p.level || i === L - 1) && (p.use("brass", trim), p.grid(p.seg(12, 6), 1, (u, t, o) => hoop(i, u, t * 0.24, o, 0.45), { thick: 0.35, flip: k < 0 }));
        });
        disc && (p.on(2, bone, 0.25), p.at(k * 16.4, 137.4, 12.4, 0.10, k * 0.42, 0, () => { p.use("steel", hex), p.grid(p.far ? 7 : 14, p.far ? 1 : 2, (s2, t, o) => { const a = s2 * knTau, r = t * 5.2; o.x = Math.cos(a) * r, o.y = Math.sin(a) * r, o.z = 1.6 - t * t * 1.5; }, { thick: 0.6, flip: true }), p.use("brass", trim || P.brass), p.tube(Array.from({ length: p.far ? 8 : 15 }, (_, i) => { const a = i / (p.far ? 7 : 14) * knTau; return [Math.cos(a) * 5.2, Math.sin(a) * 5.2, 0.2]; }), 0.62, { seg: 5, cap: "" }), p.ball(0, 0, 1.7, 1.5, 1.5, 0.8, 7, 4); }));
      },
      // A closed helmet of Milan: a round skull with a low comb, the visor a sparrow's beak, a small disc at the nape
      armet(p, { hex = P.steel, trim = null, plume = 0, tip = P.white, open = 0 } = {}) {
        const comb = (th) => 0.95 * bump(Math.sin(th), 0.10), prow = (d, w) => (th) => d * bump(th, w);
        p.on((x, y) => [2, 3, knStep(147, 155, y)]).use("steel", hex), p.loft([[143.6, 14.6, 13.6, 13.4, -0.7], [148, 11.6, 11.6, 12.0, -0.5], [153, 9.6, 10.8, 11.2, 0]], { seg: 14, thick: 0.6 }), p.on((x, y) => [3, 4, knStep(150, 156, y)]), p.loft([[150.6, 9.4, 10.8, 11.0, 0], [153.6, 9.0, 10.6, 11.0, 0.1]], { seg: 14, thick: 0.6 });
        p.on(4).use("steel", hex), p.loft([[153.4, 9.4, 6, 11.0, -0.1], [160, 10.2, 8, 12.4, -0.2], [168.6, 10.7, 11.4, 12.8, -0.2]], { arc: [0.75, knTau - 0.75], seg: 14, thick: 0.6, smooth: 2 }), p.loft([[168.6, 10.7, 11.6, 12.8, -0.2], [174, 10.2, 11.2, 12.2, -0.3], [179.6, 7.8, 8.6, 9.6, -0.5], [183.6, 3.6, 4.0, 4.6, -0.9], [185.2, 0.8, 0.8, 1.0, -1.1]], { seg: 18, smooth: 2, cap: "t", fold: comb });
        p.loft([[152.4, 8.8, 10.4, 7, 0.5], [157, 10.0, 12.4, 7, 0.6], [161.6, 10.7, 13.0, 7, 0.6], [164.6, 10.9, 12.8, 7, 0.4]], { arc: [-1.62, 1.62], seg: 12, thick: 0.6, smooth: 2, fold: prow(1.8, 0.30) });
        open || p.loft([[161.4, 10.9, 13.6, 6, 0.6], [164.2, 11.2, 15.0, 6, 0.6], [166.4, 11.2, 14.6, 6, 0.5]], { arc: [-1.42, 1.42], seg: 12, thick: 0.6, fold: prow(3.4, 0.34) }), p.loft([[167.7, 11.2, 13.9, 6, 0.4], [171.4, 11.1, 12.8, 6, 0.2], [174.6, 10.7, 11.9, 6, 0]], { arc: [-1.42, 1.42], seg: 12, thick: 0.6, fold: prow(1.8, 0.30) });
        p.use("steel", 0x08090a), p.loft([[166.0, 10.7, 13.0, 6, 0.4], [168.4, 10.7, 13.0, 6, 0.4]], { arc: [-1.25, 1.25], seg: 8 });
        p.use("brass", trim || P.brass); for (const k of xe) p.ball(k * 11.4, 168.4, 2.0, 0.9, 1.7, 1.7, 7, 4);
        trim && p.loft([[174.2, 10.9, 12.0, 12.6, -0.3], [175.6, 10.5, 11.6, 12.1, -0.3]], { seg: 16, thick: 0.35 });
        p.use("steel", hex), p.at(0, 157.6, -14.6, 0.16, PI, 0, () => { p.tube([[0, 0, -3], [0, 0, 1]], 0.8, { seg: 5 }), p.grid(p.far ? 7 : 12, 1, (s, t, o) => { const a = s * knTau, r = t * 4.0; o.x = Math.cos(a) * r, o.y = Math.sin(a) * r, o.z = 1.4 - t * 0.6; }, { thick: 0.6 }); });
        plume && knPlume(p, 183, -7, { len: plume, tip });
      },
      // The bascinet of France: tall as a sugar loaf, its point drawn back, a long pierced beak, and a collar of mail or of dyed cloth
      bacinet(p, { hex = P.steel, trim = P.gold, visor = 0, plume = 0, tip = P.white, collar = ["mail", P.mail, 0], border = null, tall = 1, wreath = 0, low = 0 /* 1: the collar ends at the neck, under a pelt */ } = {}) {
        const up = (y) => 168.6 + (y - 168.6) * tall;
        // The collar follows the breast and back of the man and lies on his plate or coat
        const w = [0, 0, 0, 0], lie = (y, side, front, back, off = 4.5) => (knWaist(y, w), [y, side, Math.max(front, w[3] + 1 + w[1] + off), Math.max(back, w[2] + off - w[3] - 1), -1]);
        p.use(...collar).on((x, y) => y < 150 ? [2, 3, knStep(139, 150, y)] : [3, 4, knStep(150, 160, y)]);
        p.loft([...(low ? [] : [lie(138.6, 23.0, 15.0, 15.8, 6.0), lie(143.6, 22.0, 14.6, 15.4, 6.3), lie(148.4, 19.0, 13.4, 14.6, 7.3), lie(150.4, 17.4, 13.2, 14.6, 7.5), [152.2, 14.8, 12.8, 15.2, -1.4]]), [154.2, 11.6, 10.8, 12.2, -0.6], [156.4, 9.8, 9.6, 10.8, 0]], { seg: 18, square: 2.2, fold: (th, t) => Math.sin(th * 7) * 0.7 * (1 - t), thick: 0.6 }), p.loft([[155, 9.5, 9.3, 10.5, 0], [161, 9.6, 9.5, 11, 0], [168.6, 9.8, 10.4, 11.2, 0]], { arc: [visor ? 0.5 : 0.64, knTau - (visor ? 0.5 : 0.64)], seg: 14, thick: 0.6 });
        border && (p.use(...border), p.loft([lie(138.0, 23.4, 15.4, 16.2, 6.4), lie(140.2, 23.0, 15.3, 16.1, 6.4)], { seg: 18, square: 2.2, fold: (th) => Math.sin(th * 7) * 0.7, thick: 0.4 }));
        p.on(4).use("steel", hex), p.loft([[155.6, 10.1, 7, 11.8, -0.2], [162, 10.6, 8, 12.6, -0.2], [168.6, 10.7, 11.6, 12.8, -0.3]], { arc: [0.80, knTau - 0.80], seg: 14, thick: 0.6, smooth: 2 });
        p.loft([[168.6, 10.7, 11.6, 12.8, -0.3], [up(175), 9.9, 11.0, 12.2, -0.6], [up(182), 7.7, 8.5, 10.2, -1.6], [up(188.5), 4.5, 4.9, 6.6, -3.2], [up(194), 1.5, 1.6, 2.5, -5.2], [up(195.8), 0.3, 0.3, 0.5, -5.9]], { seg: 16, smooth: 2, fold: (th) => 0.5 * bump(Math.sin(th), 0.10) });
        // A gilded band round the brow and down the cheeks
        if (trim) p.use("brass", trim), p.loft([[167.8, 11.1, 12.1, 13.2, -0.3], [170.6, 10.95, 11.95, 13.0, -0.3]], { seg: 15, thick: 0.4 }), p.far || p.on((x, y) => [3, 4, 0.8]).loft([[154.8, 10.6, 9.6, 12.3, -0.2], [156.8, 10.7, 9.6, 12.4, -0.2]], { arc: [0.74, knTau - 0.74], seg: 13, thick: 0.35 });
        if (visor) {
          const beak = (s, t, o, out = 0) => { const a = s * knTau, q = 1 - t, r = (q > 0.04 ? Math.pow(q, 0.66) : 0), c = Math.cos(a), n = Math.sin(a); o.x = c * (10.0 * r + out), o.y = 163.2 - 2.6 * t + n * ((n > 0 ? 7.8 : 8.8) * r + out), o.z = 7.0 + 17.0 * t * visor + (1 - Math.abs(c)) * 4.4 * q; };
          p.on(4).use("steel", hex), p.grid(p.seg(16, 8), p.far ? 3 : 7, (s, t, o) => beak(s, t, o));
          p.use("brass", trim || P.brass), p.grid(p.seg(16, 8), 1, (s, t, o) => beak(s, t * 0.10, o, 0.4)), p.tube([[0, 170.6, 12.2], [0, 167.0, 16.2], [0, 163.6, 19.6]], [[0.8, 0.45], [0.8, 0.45], [0.4, 0.3]], { seg: 4 });
          p.use("steel", 0x070808); for (const k of xe) p.tube([[k * 1.7, 167.4, 13.8], [k * 4.6, 167.5, 12.4], [k * 7.8, 166.9, 9.6]], [[0.55, 0.8]], { seg: 4 });
          if (!p.far) for (const k of xe) for (let i = 0; i < 6; i++) p.ball(k * (2.4 + (i % 2) * 1.5), 161.4 - (i >> 1) * 1.5, 17.6 - (i % 2) * 1.0 - (i >> 1) * 0.5, 0.5, 0.5, 0.6, 4, 3);
          p.use("brass", trim || P.brass); for (const k of xe) p.ball(k * 11.2, 168.4, 1, 0.9, 1.9, 1.9, 7, 4);
        }
        wreath && T.torse(p, { y: 172.6, r: 11.2, back: 12.6, mantle: 0 });
        plume && (p.use("brass", trim || P.brass), p.on(4).tube([[0, up(184), -10.2], [0, up(189), -10.6]], [1.0, 1.3], { seg: 6 }), knPlume(p, up(187.5), -9.8, { len: plume, tip }));
      },
      // ----- Whole pieces of dress -----
      // The realm's badge on a square of its own cloth, sewn to a jack. back: between the shoulders
      badge(p, o, { y0 = 118, y1 = 136, half = 0.56, off = 3.2, back = 0 } = {}) {
        p.use("arms", 1, 1).on(knTorsoBone), p.grid(p.seg(6, 3), p.far ? 2 : 4, (s, t, q) => { const th = (back ? PI : 0) + (s - 0.5) * 2 * half; skin(th, knMix(y0, y1, t), off + 0.5 * Math.cos((s - 0.5) * PI), q), q.u = (6 + 0.5 + (s - 0.5) * 0.74) / 4, q.v = (o.r + 0.268 + (0.5 - t) * 0.53) / 8; }, { thick: 0.4 });
      },
      // A sheepskin worn with the wool out, open in front, no sleeves
      fleece(p, hex = 0xa89a78, { hem = 84, off = 4.6 } = {}) { T.cote(p, { mat: "fur", hex, dye: 0, hem, off, flare: 3.4, folds: 0.2, neck: 0.62, shut: 106, skirt: 0.5, rag: 0.7, thick: 1.6, blouse: 0, back: ["leather", 0x8a6a48, 0] }), p.use("fur", hex); for (const k of xe) knLimb(p, k, false, -0.14, 0.22, (t, th) => 3.6 + 0.4 * Math.sin(th * 6), { seg: 12, step: 0.1, thick: 1 }); },
      // The neck of a livery coat: from its upper edge to the collar. And the bag of the slinger, on a strap that lies on his coat
      neck(p, off, mat = "wool", hex = 1, dye = 1, trim = ["linen", P.cream, 0]) {
        knWaist(150, W); const a = W[0] + off, b = W[1] + off, c = W[2] + off, z = W[3]; p.use(mat, hex, dye).on((x, y) => [2, 3, knStep(150, 156, y) * 0.6]), p.loft([[149.2, a - 0.5, b - 0.4, c - 0.4, z], [152.0, a * 0.74 + 2.2, b * 0.78 + 1.6, c * 0.78 + 1.6, -1.3], [154.6, 8.9, 8.9, 9.3, -0.8]], { seg: 15 });
        const R = (y, e) => (knWaist(y, W), [y, W[0] + off + e, W[1] + off + e, W[2] + off + e, W[3]]); trim && (p.use(...trim).on(knTorsoBone), p.loft([R(148.2, 1.0), R(150, 1.3), R(151.6, 1.1)], { seg: 15, square: 2.25, thick: 0.5 }));
      },
      stones(p, off = 3.6) {
        p.on(knB.hips, knB.thighR, 0.3), p.at(-14.5, 92, 15.6, 0.06, -0.55, 0.05, () => { p.use("leather", 0x9a7448), p.loft([[-13, 5, 4], [-9, 11, 8.4], [1, 12.4, 9.4], [9, 10.6, 8.2]], { seg: 11, cap: "b", thick: 0.6, fold: (th) => Math.sin(th * 5) * 0.6 }), p.use("leather", P.dark), p.loft([[7.4, 11.3, 8.9], [9.6, 11.0, 8.6]], { seg: 11 }), p.use("bone", 0xa8a398); for (const [x, y, z, r] of [[-5, 9, 1.4, 4.2], [3.4, 9.6, -2, 4.4], [5.6, 8.6, 3.4, 3.8], [-0.8, 12.2, 1.8, 4]]) p.ball(x, y, z, r, r * 0.86, r, 7, 5); });
        knStrap(p, 1, { hex: P.dark, off, wide: 2.1 });
      },
      // Mail over the shoulders and round the neck, its edge of brass rings
      bishop(p, { low = 135, hex = P.mail, trim = P.brass, over = 0 } = {}) { p.use("mail", hex), T.yokeLoft(p, low, 0.4 + over, 0), trim && (p.use("brass", trim), T.yokeLoft(p, low, 0.8 + over, 1)); },
      yokeLoft(p, low, e, rim) { p.on(yoke); const x = knJoint[5][0] + knArmR[0][1] + 4.0 + e, R = [[low, x + 0.4, 15.4 + e, 15.8 + e, -0.8], [140.6, x, 14.8 + e, 15.4 + e, -0.9], [146, x - 2.4, 13.8 + e, 14.8 + e, -1.1], [150.4, x - 7.0, 12.4 + e, 13.6 + e, -1.2], [153, x - 12.6, 10.6 + e, 11.6 + e, -1.0], [155.4, 9.2, 9.2, 9.8, -0.5]]; const ring = capeRings(R, 6.5); p.grid(p.seg(20, 9), rim ? 1 : 6, (s, t, o, i, j) => { const th = PI + s * knTau, q = rim ? t * 0.07 : capeStep[j]; ring(th, q, Math.sin(th * 6) * 0.35 * (1 - q), o); }, { thick: 0.5 }); },
    };
    // ----- Suits -----
    // A man of the people: hose, shoes, shirt, coat, belt, and what he carries. coat: options of T.cote. sleeve: [material, colour, dye,
    // to, off]. roll: where the shirt sleeves are rolled up. kit: ["purse", turn, off, ...]
    knSuit.folk = function (p, o) {
      const { hose = P.brown, parti = null, patch = null, garters = null, boot = P.boot, high = 1.45, cuff = 0, wraps = 0, shirt = P.cream, roll = 0, coat = {}, sleeve = null, belt = P.leather, kit = [], breast = 1, pouch = 0 } = o, off = coat.off ?? 2.1, bo = off + (coat.mat === "quilt" ? 1.5 : 1.2);
      knHose(p, "wool", hose, hose === 1 ? 1 : 0), wraps && knWraps(p, wraps), knFeet(p, boot, { high, cuff }), parti && T.leg(p, ...parti), patch && T.patch(p, ...patch), garters && T.garters(p, ...garters);
      const full = sleeve && sleeve[3] > 1.6;
      (roll || !full) && knSkinArms(p, { skin: o.skin }, roll ? Math.max(0.3, roll - 0.1) : 1.7);
      breast && T.shirt(p, { hex: shirt, low: Math.max(108, (coat.shut ?? 122) - 5), half: (coat.neck ?? 0.42) + 0.22 });
      full || (p.use("linen", shirt), knSleeves(p, "linen", shirt, 0, 1.0, { to: roll || 1.9, folds: 0.7, bag: roll ? 0.4 : 0.9, from: sleeve ? 0.1 : -0.14 }), roll && T.rolled(p, roll, "linen", shirt));
      if (sleeve) { const [m, h, d, to, so = 1.9] = sleeve; to < 0.9 ? T.short(p, m, h, d, { to, off: so }) : (p.use(m, h, d), knSleeves(p, m, h, d, so, { to, folds: 0.55, bag: 0.7 }), to < 1.7 && T.rolled(p, to, m, h, d)); }
      T.cote(p, { seed: o.v + 1, ...coat, off }), belt && knBelt(p, { hex: belt, off: bo, pouch });
      for (const [name, ...q] of kit) T[name](p, ...q);
    };
    // Plate of either school over mail: school "milan" or "france". coat: 1 the arms of the realm to the knee, 2 short, 0 bare steel
    knSuit.harness = function (p, o) {
      const { trim = null, velvet = 0, coat = 1, hex = P.steel, school = "milan", hem = coat > 1 ? 64 : 76, skirt = null, wall = 6.4, s = 1 } = o;
      p.use("mail", P.darkmail), knHose(p, "mail", P.darkmail, 0, 0.7), p.use("mail", P.mail), knCoat(p, { hem: 74, top: 130, off: 1.4, flare: 3, folds: 0.5, seed: o.v }), knSleeves(p, "mail", P.mail, 0, 1.0, { from: 0, to: 1.9, folds: 0.2 });
      if (coat) p.use("arms", 1, 1), knCoat(p, { hem, off: 4.0, flare: 4.4, folds: 0.7, square: 2.35, top: 149, seed: o.v, picture: o.cut ?? [6, 4, 6][o.v % 3], realm: o.r });
      else skirt && (p.use(...skirt), knCoat(p, { hem, top: 112, off: 2.0, flare: 6.4, folds: 1.1, seed: o.v + 2 })), velvet ? (p.use("brig", 1, 1), knCoat(p, { hem: 97, top: 149, off: 3.2, flare: 1, folds: 0, square: 2.35, belt: 106 }), T.neck(p, 3.2, "brig")) : knCuirass(p, { hex, off: 2.8, trim, ridge: school === "milan" ? 0.8 : 2.2 }), knFaulds(p, { hex, n: 3, off: 2.8, trim }), knTassets(p, { hex, trim, y: 90 });
      xe.forEach((k) => { knArmour(p, k, { hex, trim }), school === "milan" ? T.milan(p, k, { hex, trim, wall, s }) : T.spaulder(p, k, { hex, trim: trim || P.gold, s }), knGreaves(p, k, { hex, trim }); }), knGorget(p, { hex, trim });
      // A belt of gilt plaques low on the hips
      p.use("leather", P.dark), knBelt(p, { off: coat ? 5.8 : 3.8, y: coat ? 100 : 104, metal: P.gold, pouch: 0, tail: 0, h: 4.2 });
      p.far || (p.use("brass", trim || P.brass), Array.from({ length: 14 }, (_, i) => { const [x, y, z] = at((i + 0.5) / 14 * knTau, coat ? 100 : 104, coat ? 6.9 : 4.9); p.on(0, 1, 0.5).at(x, y, z, 0, Math.atan2(x * 1.2, z), 0, () => p.box(0, 0, 0, 3.6, 4.0, 0.9)); }));
    };
    // The shared coat of plates and the shared half harness, with the shoulders of the realm's own armourer.
    // shoulder: "milan", "france" or 0 for none; plates: options for them
    for (const [name, base] of [["nails", "brig"], ["breast", "half"]]) knGloves[name] = knGloves[base], knSuit[name] = function (p, o) {
      const common = knPauldron, coat = knCoat, sleeves = knSleeves, make = o.shoulder === "milan" ? T.milan : T.spaulder;
      knPauldron = (q, k, a) => o.shoulder && make(q, k, { hex: a.hex, trim: a.trim, ...o.plates });
      // Under a breastplate the coat lies closer, or its folds come through the steel
      if (base === "half") knCoat = (q, a) => coat(q, { ...a, off: a.off + 0.3, folds: 0.5, under: 105 });
      // A man with slashed sleeves of his own does not wear a second pair under them
      if (o.slashed) knSleeves = () => {};
      try { knSuit[base](p, o); } finally { knPauldron = common, knCoat = coat, knSleeves = sleeves; }
    };
    knGloves.harness = knGloves.plate;
    // Two straps that hold a breastplate worn without a back: over the shoulders, crossed between the blades, down to the belt
    T.straps = (p, off = 3.8, hex = P.dark) => {
      const w = [0, 0, 0, 0], at = (x, y) => { knWaist(y, w); const s = Math.pow(Math.min(1, Math.abs(x) / (w[0] + off)), 1.125); return [x, y, w[3] - (w[2] + off) * Math.pow(1 - s * s, 0.445)]; };
      p.use("leather", hex).on(knTorsoBone);
      for (const k of xe) p.tube([[k * 9, 144, 12.8], [k * 9.6, 152.6, 7], [k * 9.8, 155.2, 0], [k * 9.2, 152.4, -9], at(k * 8, 146), at(k * 5, 139), at(k * 1.6, 131), at(-k * 2.2, 122), at(-k * 5.6, 113), at(-k * 7.4, 106)], [[1.5, 0.45]], { seg: 4, up: [0, 0, 1] });
    };
    // The people of a village. dress: { gown, apron, bodice, coat } colours of the land
    T.worker = function (p, c, o, q = {}) {
      const v = c.variant, linen = [P.cream, P.linen, 0xbfae88, P.cream][v];
      if (c.female) {
        knFeet(p, P.boot, { high: 1.7 }), knSkinArms(p, { skin: o.skin }, 0.8), p.use("linen", linen), knSleeves(p, "linen", linen, 0, 1.2, { to: 1.05, folds: 0.7, bag: 0.9 }), T.rolled(p, 1.05, "linen", linen), T.shirt(p, { hex: linen, low: 108, collar: 0, half: 0.66 });
        // Under-skirt, gown tucked up on one side, laced bodice, apron, a purse
        p.use("linen", q.under ?? 0x8a7a5c), knCoat(p, { hem: 8, top: 62, off: 0.8, flare: 9.2, folds: 1.0, n: 8, seed: v + 1 }), T.cote(p, { mat: "wool", hex: [1, 0.9, 1, 0.95][v], dye: 1, hem: v % 2 ? 27 : 17, off: 2.0, flare: 12, folds: 1.4, n: 8, seed: v + 1, neck: 0.40, shut: 113, skirt: 0.02, lace: 5, laceHex: P.dark, hemEdge: ["wool", q.edge ?? 0x6a5638, 0] }), T.short(p, "wool", [1, 0.9, 1, 0.95][v], 1, { to: 0.42, off: 2.4, wide: 0.8 });
        knApronLong(p, [0xb09f7c, 0xc0b18e, 0x9a8a68, 0xc6b996][v]), p.use("linen", P.cream), knGirdle(p, 101, 105.4, 3.8), v % 2 ? T.purse(p, 0.95, 5.4) : T.hip(p, -1.0, 102, 5, () => { p.use("steel", P.iron), p.tube([[0, 0, 0], [0, -9, 0.6]], 0.6, { seg: 4 }), p.box(1.4, -9, 0.8, 2.6, 2.4, 0.6), p.tube([[1.4, 0, 0.4], [2.4, -7, 1]], 0.5, { seg: 4 }); });
      } else {
        const coat = [{ mat: "wool", hex: 1, dye: 1, hem: 74 }, { mat: "leather", hex: 0x7a5534, dye: 0, hem: 82, folds: 0.3, flare: 3.4 }, { mat: "wool", hex: 0.92, dye: 1, hem: 76, rag: 0.6 }, { mat: "wool", hex: q.coat ?? 0x75694c, dye: 0, hem: 74 }][v];
        knSuit.folk(p, { ...o, v, hose: [P.brown, 0x7a6b4a, 0x6a5743, P.brown][v], shirt: linen, roll: [0.98, 0.92, 1.1, 0.98][v], coat: { neck: 0.5, shut: 116, lace: 4, ...coat }, wraps: v % 2 ? P.hemp : 0, patch: v === 2 ? [1, 0x8a7650, 0] : v === 1 ? [-1, 1, 1] : null, kit: [[["purse", -0.8, 5], ["gourd", 1.1, 4.4], ["purse", 0.9, 5], ["satchel", 1.9, 5]][v]] });
        v === 1 && T.scarf(p), v === 3 && T.gugel(p, { low: 137, over: 0.6 });
      }
    };
    return T;
  })();
  // A book may draw its own sheaf of arrows: quiver: { hip: 1, own: (p) => ... }. The drawing hand reaches for the place as before.
  {
    const quiver = knQuiver;
    knQuiver = (p, q = {}) => q.own ? q.own(p) : quiver(p, q);
  }
  // ===== The Kingdom of France: long coats buttoned to the hip, white lilies and white crosses on orange, parti-coloured hose, padded chaperons, tall pointed bascinets edged with gold =====
  {
    const H = knHats, P = knPot, T = knTailor, cream = 0xd8bd86, jack = [0xbda67a, 0x84673f, 0xa58c5c, 0xc8b388], hose = [0x7f6140, cream, 0x6a5848, 0x73502e], walnut = 0x7d5832, chalk = 0xcfb27c, hide = [0x6a4a2e, 0x54402e, 0x7b5836];
    const hat = (name, q, hair = "rim", more) => knHat((p) => T[name](p, q), hair, more), dye = (k = 1) => ["wool", k, 1], bare = ["skin", 0xd6a681, 0], plumed = { plume: 1 };
    const bacinet = (q = {}) => hat("bacinet", q, "none", q.plume ? plumed : undefined), clothed = { collar: ["wool", 1, 1], border: ["brass", P.gold, 0] };
    // Hose of two colours: this leg in the army's dye, the other as the hose
    const parti = (p, k = 1) => T.leg(p, k, 1, 1);
    // The coat of the king's foot over mail or a jack, longer than an Englishman's
    const livery = (p, o, cut = 6, hem = 62, off = 3.7) => { p.use("arms", 1, 1), knCoat(p, { hem, off, flare: 6.6, folds: 0.9, blouse: 0.6, seed: o.v + 3, picture: cut, realm: o.r }), T.neck(p, off); };
    // A white cross of linen sewn on breast and back, lying on a coat that stands off from the body by this much
    const cross = (p, off = 3.4) => { p.use("linen", P.cream).on(knTorsoBone); for (const b of [0, Math.PI]) for (const [x, y0, y1] of [[0.125, 108, 147], [0.56, 127.4, 133]]) p.grid(p.seg(6, 2), p.far ? 1 : 3, (s, t, o) => T.skin(b + knMix(-x, x, s), knMix(y0, y1, t), off, o), { thick: 0.35 }); };
    // The long coat of a townsman, close at the waist, buttoned down to the hip, belted low
    const cotte = (q = {}) => ({ hem: 64, blouse: 0, flare: 6.8, folds: 1.05, n: 6, neck: 0.14, shut: 146, skirt: 0.30, belt: 102, ...q });
    knDress("france", {
      people: { skin: 0xd6a681, hair: [0x4a2f20, 0x6e4a2a, 0x241a14], beard: [0, 0, 1, 5, 2, 1], cut: [1, 1, 0, 2] },
      worker: (p, c, o) => T.worker(p, c, o, { under: 0x6f5f52, edge: P.cream, coat: walnut }),
      workerHair: (woman, v) => woman ? v === 1 ? "all" : "rim" : v === 3 ? "all" : "rim",
      workerHat: (p, c, v) => c.female ? v === 1 ? 0 : v === 2 ? T.scarfHead(p, P.cream, 0) : T.wimple(p, v ? P.linen : P.cream) : v === 0 ? T.chaperon(p, { tail: 0, hex: 0x856842, dye: 0, fall: [1, 1] }) : v === 1 ? knStrawHat(p) : v === 2 && T.coif(p),
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // Townsmen of the commune: the town pays for orange cloth, the rest is their own
        militia: { looks: 4, suit: (v) => ["folk", [
          { shirt: P.cream, roll: 0.98, coat: { hex: 1, dye: 1, hem: 75, rag: 0.9, neck: 0.5, shut: 114, lace: 5 }, hose: cream, parti: [-1, 0x73502e, 0], kit: [["purse", -0.8, 4.4], ["satchel", 1.9, 4.4, 0xa8946c]] },
          { shirt: P.linen, sleeve: ["wool", 1, 1, 1.9, 1.8], coat: { mat: "leather", hex: hide[0], dye: 0, hem: 78, folds: 0.3, flare: 3.8, neck: 0.44, shut: 114, lace: 5 }, hose: hose[0], parti: [1, 1, 1], kit: [["purse", -0.8, 4.4]] },
          { shirt: P.cream, sleeve: ["wool", 1, 1, 0.6, 2.0], coat: { hex: walnut, dye: 0, hem: 74, rag: 0.7, neck: 0.46, shut: 118, lace: 4, hemEdge: dye() }, hose: cream, patch: [1, 1, 1], kit: [["gourd", 1.1, 4.4], ["purse", -0.8, 4.4]] },
          { sleeve: ["quilt", jack[2], 0, 1.92, 2.2], shirt: P.linen, coat: { mat: "quilt", hex: jack[2], dye: 0, hem: 72, folds: 0.34, flare: 4.4, neck: 0.3, shut: 130, lace: 2, hemEdge: dye(), wide: 4 }, hose: hose[2], parti: [-1, 1, 1] }][v]],
          over: (p, o) => { o.v === 0 ? T.scarf(p, { hex: cream, dye: 0 }) : o.v === 1 ? T.gugel(p, { low: 135, dags: 9, over: 0.8 }) : o.v === 2 ? T.scarf(p) : (cross(p, 3.5), T.cloakRoll(p, { k: -1, r: 4.2, off: 3.8 })); }, hats: [hat("chaperon", { tail: 0 }), hat("coif"), hat("chaperon", { tail: 0, hex: 0x856842, dye: 0, fall: [1, 1] }), H.straw()] },
        pathfinder: { suit: (v) => ["folk", { shirt: P.cream, sleeve: ["wool", [walnut, 0x856842, 1][v], v === 2 ? 1 : 0, 1.9, 1.8], coat: cotte({ mat: v === 1 ? "leather" : "wool", hex: [walnut, hide[2], 1][v], dye: v === 2 ? 1 : 0, hem: 74, hemEdge: v < 2 ? dye() : null }), hose: [cream, hose[0], hose[2]][v], high: 1.12, cuff: 0x8a6a42, kit: [["horn", 1.15, 4.6], ["purse", -0.85, 4.4]] }], over: (p) => { knDagger(p), T.gugel(p, { low: 133, dags: 7, deep: 7, over: 0.8, down: 0 }); }, back: (p) => knCape(p, { hem: 62, wide: 17, border: 0 }), hats: [H.hood("wool", 1, 1, { peak: 2 }), hat("tallHat", { feather: P.white })] },
        // Jack and long livery, white lily or white cross; tall caps of steel
        spearman: { looks: 4, suit: (v) => ["folk", { sleeve: ["quilt", jack[v], 0, 1.92, 2.2], shirt: P.linen, coat: { mat: "quilt", hex: jack[v], dye: 0, hem: 68, folds: 0.34, flare: 4.2, neck: 0.3, shut: 134 }, belt: 0, hose: [hose[0], cream, hose[2], cream][v], parti: v % 2 ? [1, 1, 1] : null }], over: (p, o) => { livery(p, o, [4, 6, 5, 4][o.v], 70), knBelt(p, { off: 4.6, y: 102, pouch: 0 }), T.purse(p, -0.8, 6), o.v === 2 && T.gugel(p, { low: 137, over: 1.4, hex: walnut, dye: 0 }); }, hats: [hat("chapel", { band: 1 }), bacinet({ trim: null }), hat("chapel", {}), bacinet({ trim: null, tall: 0.72 })] },
        // Mail and one good coat, a plain pointed cap ...
        swordsman: { looks: 4, suit: (v) => ["mail", { surcoat: 0, hem: 67, hose: hose[v], skirt: v === 2 ? 8 : 0, under: 1, sleeves: v === 1 ? 1.35 : 1.9 }], over: (p, o) => { livery(p, o, [6, 4, 5, 6][o.v], o.v === 2 ? 72 : 64, 3.6), knBelt(p, { off: 4.6, y: 102, pouch: 0 }), knScabbard(p, 74), T.purse(p, -0.85, 6), o.v % 2 && parti(p); }, hats: [bacinet({ trim: null }), hat("chapel", { band: 1, mail: 1 }), bacinet({ trim: null, collar: ["wool", 1, 1] })] },
        manatarms: { suit: (v) => ["nails", { shoulder: "france", plates: { disc: 0, lames: 3 }, trim: P.brass, hex: [1, 0.88, 1][v], dye: 1, hem: 80 }], over: (p, o) => { knScabbard(p, 66), o.v === 1 ? knSash(p, { hex: cream, dye: 0, off: 5.2, wide: 3.4 }) : cross(p, 4.6); }, hats: [bacinet({ visor: 0.8, trim: P.brass }), bacinet({ trim: P.brass }), H.sallet({ visor: 1, plume: 14 })] },
        // ... gilt nails and gilt edges, a cloth over the mail collar, a cloak ...
        guard: { suit: (v) => ["nails", { shoulder: "france", plates: { s: 1.02 }, trim: P.gold, surcoat: 0, hem: 78 }], over: (p, o) => { o.v === 1 ? (livery(p, o, 5, 70, 5.0), knBelt(p, { off: 6.2, y: 101, pouch: 0, metal: P.gold })) : knSash(p, { mat: "damask", hex: cream, dye: 0, off: 5.4, wide: 3.4 }), knScabbard(p, 66); }, back: (p, o) => knCape(p, { hem: 58, wide: 19, realm: o.r, border: 1 }), hats: [bacinet({ visor: 1, plume: 16, ...clothed }), bacinet({ visor: 1, ...clothed }), bacinet({ plume: 16, ...clothed })] },
        // ... and gold on every plate, the coat to the knee, a cloak lined with fur
        champion: { suit: (v) => ["harness", { school: "france", trim: P.gold, coat: 1, hem: 66, hex: P.bright, cut: [5, 6, 5][v] }], over: (p) => knScabbard(p, 76), back: (p, o) => knCape(p, { hem: 30, realm: o.r, border: 1, fur: 0xc3b89f }), hats: [bacinet({ visor: 1, plume: 25, wreath: 1, ...clothed }), knHat((p) => (knGreatHelm(p, { plume: 25 }), T.torse(p, { y: 172.8, r: 11.6, back: 13 })), "none", plumed)] },
        axeman: { looks: 4, suit: (v) => ["folk", { shirt: P.cream, roll: 1.02, sleeve: ["quilt", 1, 1, 0.62, 2.2], coat: cotte({ mat: v % 2 ? "quilt" : "wool", hex: v === 1 ? jack[1] : v === 3 ? jack[0] : 1, dye: v % 2 ? 0 : 1, hem: 64, folds: v % 2 ? 0.34 : 1, hemEdge: v % 2 ? dye() : ["wool", chalk, 0], wide: 4 }), hose: hose[(v + 2) % 4], belt: P.dark, kit: [["purse", -0.85, 5]] }], over: (p, o) => { T.bishop(p, { low: 135, over: 0.4, trim: P.brass }), knDagger(p, 1), xe.forEach((k) => (p.use("leather", P.dark), knLimb(p, k, false, 1.34, 1.88, 1.5, { seg: 8, thick: 0.5 }), knGreaves(p, k, { thigh: 0, shin: 0, foot: 0 }))), o.v % 2 && knWaistband(p, { off: 4.8 }); }, hats: [bacinet({ trim: null }), hat("chapel", { hex: P.iron, band: 1 }), H.coif()] },
        raider: { suit: (v) => ["tunic", { hex: [1, 0.9, 0.95][v], dye: 1, hem: 69, sleeve: v === 1 ? bare : ["wool", 1, 1], long: v === 1 ? 0.4 : 1.05, hose: [P.cream, 0x6a5848, P.brown][v], wraps: P.linen }], over: (p, o) => { T.cote(p, { mat: "leather", hex: hide[o.v], dye: 0, hem: 84, off: 4.2, flare: 3.2, folds: 0.4, neck: 0.46, shut: 114, lace: 5, skirt: 0.24 }), knBelt(p, { hex: P.dark, off: 5.8 }), knWaistband(p, { off: 6.2, y0: 99, y1: 104 }), knPelt(p, knPick(o.v, 0x6a5138, 0x5c4430, 0x4a3b30)), T.purse(p, 0.9, 7), o.v !== 1 && parti(p); }, hats: [bacinet({ trim: null, low: 1 }), hat("chaperon", { tail: 0 }), H.bare()] },
        mauler: { suit: () => ["breast", { shoulder: "france", plates: { disc: 0 }, tassets: 0, coat: ["quilt", 1, 1], legs: 2, arms: 1, hex: P.iron, trim: P.brass }], over: (p, o) => { knApron(p, { low: 70, hex: [0x5a3c26, 0x6e4c2e, 0x7a5a3a][o.v], off: 7.6, flare: 5 }), knWaistband(p, { off: 6.8, apron: 3.0, y0: 99, y1: 104 }); }, hats: [bacinet({ visor: 0.8, hex: P.iron, trim: P.brass, collar: ["wool", 1, 1] }), H.sallet({ visor: 1, hex: P.iron, plume: 14 })] },
        vanguard: { suit: () => ["harness", { school: "france", coat: 0, velvet: 1, skirt: ["damask", 1, 1], trim: P.gold, hem: 64 }], over: (p) => knSash(p, { mat: "damask", hex: cream, dye: 0, off: 5.6, wide: 3.6 }), back: (p, o) => knCape(p, { hem: 60, wide: 20, realm: o.r, border: 1 }), hats: [bacinet({ visor: 1, plume: 23, ...clothed }), H.sallet({ visor: 1, plume: 23, trim: P.gold })] },
        // Big slashed sleeves, white and orange, over half a harness
        zweihander: { suit: (v) => ["breast", { slashed: 1, shoulder: 0, coat: ["wool", 1, 1], legs: 1, arms: 0, trim: P.brass, hose: cream }], over: (p, o) => { T.puffs(p, P.cream), parti(p, o.v % 2 ? 1 : -1), xe.forEach((k) => T.spaulder(p, k, { trim: P.brass, disc: 0, lames: 3, s: 0.92 })), knSash(p, { hex: cream, dye: 0, off: 6.4 }); }, hats: [hat("tallHat", { hex: 1, dye: 1, band: [cream, 0], feather: P.white, high: 0.7 }), H.sallet({ visor: 0, bevor: 0, plume: 24 }), hat("chaperon", { feather: P.white })] },
        slinger: { looks: 4, suit: (v) => ["folk", [
          { shirt: P.cream, roll: 0.98, coat: { hex: 1, dye: 1, hem: 73, rag: 1.1, neck: 0.5, shut: 114, lace: 4 }, hose: 0x86704a, patch: [1, walnut, 0], wraps: P.linen, kit: [["gourd", 1.15, 4.2]] },
          { shirt: P.cream, sleeve: ["wool", 1, 1, 0.6, 2.0], roll: 1.05, coat: { hex: 0x86683c, dye: 0, hem: 72, rag: 0.8, neck: 0.48, shut: 116, lace: 4, hemEdge: dye() }, hose: cream, parti: [1, 1, 1], kit: [["satchel", 1.9, 4.2, 0xa8946c, { strap: 0 }]] },
          { shirt: P.linen, roll: 0.95, coat: { hex: 0.92, dye: 1, hem: 80, neck: 0.3, shut: 128 }, belt: 0, hose: hose[2], wraps: P.hemp },
          { shirt: P.cream, roll: 1.0, coat: { mat: "leather", hex: hide[2], dye: 0, hem: 82, folds: 0.3, flare: 3.4, neck: 0.48, shut: 108, lace: 5 }, hose: hose[0], parti: [-1, 1, 1], wraps: P.linen, kit: [["gourd", 1.15, 4.2]] }][v]],
          over: (p, o) => { o.v === 2 && (T.fleece(p, 0x8f7c60, { hem: 90 }), knBelt(p, { off: 5.6 })), T.stones(p, o.v === 2 ? 6.6 : 4), o.v === 0 ? T.scarf(p, { hex: cream, dye: 0, side: -1 }) : o.v === 1 ? T.scarf(p, { side: -1 }) : T.gugel(p, { low: 136, dags: o.v === 3 ? 9 : 0, over: o.v === 2 ? 2.4 : 0.5 }), o.v === 3 && knWaistband(p, { off: 4.8 }); }, hats: [hat("chaperon", { tail: 0 }), H.bare(), hat("coif", P.cream), hat("chaperon", { tail: 0, hex: 0x856842, dye: 0, fall: [1, 1] })] },
        // The bowman of the king: a coat close to the body, hose of two colours, a tall hat with a feather
        archer: { looks: 4, suit: (v) => ["folk", [
          { shirt: P.cream, sleeve: ["wool", cream, 0, 1.92, 1.6], coat: cotte({ hex: 1, dye: 1, hem: 68, hemEdge: ["wool", chalk, 0] }), hose: cream, parti: [-1, 0x73502e, 0] },
          { shirt: P.cream, sleeve: ["wool", cream, 0, 1.92, 1.6], coat: cotte({ hex: 0x80602f, dye: 0, hem: 68, hemEdge: dye() }), hose: cream, parti: [1, 1, 1] },
          { shirt: P.cream, coat: { mat: "leather", hex: hide[0], dye: 0, hem: 74, folds: 0.4, flare: 4.6, neck: 0.44, shut: 112, lace: 5 }, hose: hose[0], parti: [-1, 1, 1] },
          { shirt: P.cream, sleeve: ["wool", 0x856842, 0, 1.92, 1.6], coat: cotte({ hex: 0.94, dye: 1, hem: 70, hemEdge: ["wool", 0x856842, 0] }), hose: hose[2] }][v]],
          over: (p, o) => { T.buttons(p, 3.2), T.gugel(p, { low: 135, dags: 9, deep: 5.4, over: 0.6, down: o.v !== 1, hex: [walnut, 1, 1, 0x856842][o.v], dye: o.v === 1 || o.v === 2 ? 1 : 0 }), knBracer(p), knDagger(p, 1), T.purse(p, -0.9, 4.4), o.v === 2 && knWaistband(p, { off: 4.6, y0: 97, y1: 102 }); }, quiver: { hex: 0x7a4a2a }, hats: [hat("tallHat", { feather: P.white }), hat("tallHat", { hex: 1, dye: 1, band: [cream, 0], feather: P.white }), hat("chaperon", { feather: null })] },
        pikeman: { suit: (v) => ["breast", { shoulder: "france", plates: { disc: 0, lames: 3 }, coat: ["quilt", [1, 0.9, 1.08][v], 1], legs: 0, arms: 1, hose: cream }], over: (p, o) => { parti(p), o.v && knSash(p, { hex: cream, dye: 0, off: 6.6, wide: 3 }); }, hats: [bacinet({ trim: null, collar: ["wool", 1, 1] }), hat("chapel", { band: 1 }), H.sallet({ visor: 0, bevor: 0, plume: 12 })] },
        skirmisher: { looks: 4, suit: (v) => ["folk", { shirt: P.cream, sleeve: ["wool", v % 2 ? P.cream : 1, v % 2 ? 0 : 1, 1.05, 1.9], coat: { mat: v === 1 ? "wool" : "leather", hex: v === 1 ? 1 : hide[v % 3], dye: v === 1 ? 1 : 0, hem: 78, folds: 0.4, flare: 4, neck: 0.44, shut: 114, lace: 5, hemEdge: v === 1 ? ["wool", chalk, 0] : null }, hose: [cream, hose[0], hose[2], cream][v], parti: v === 1 ? null : [1, 1, 1], wraps: P.linen, kit: [v % 2 ? ["gourd", 1.1, 4.4] : ["purse", 0.95, 4.6]] }], over: (p, o) => { o.v === 1 ? T.gugel(p, { hex: 0x856842, dye: 0, low: 136, over: 0.8 }) : T.gugel(p, { low: 135, dags: o.v ? 9 : 0, over: 0.8 }), knWaistband(p, { off: 4.6, y0: 98, y1: 103, hex: o.v === 1 ? P.cream : 1, dye: o.v === 1 ? 0 : 1 }); }, back: (p) => knBundle(p, { n: 4 }), hats: [hat("chaperon", { tail: 0 }), hat("chapel", { hex: P.iron, low: 1 }), hat("coif")] },
        outrider: { suit: (v) => ["gambeson", { hex: jack[v], hem: 74, hose: hose[v], tabard: 2 }], over: (p) => (knBracer(p), T.gugel(p, { low: 136, over: 1.6, dags: 9 })), quiver: { hip: 1, hex: 0x7a4a2a }, hats: [hat("tallHat", { feather: P.white }), bacinet({ trim: null, low: 1 }), hat("chaperon", {})], horse: { cloth: 1, tassels: 1 } },
        // White jack, orange hood, bolts in a box of hide: the crossbows of the towns
        crossbow: { suit: (v) => ["folk", { sleeve: ["quilt", [jack[3], jack[1], 1][v], v === 2 ? 1 : 0, 1.92, 2.3], shirt: P.linen, coat: { mat: "quilt", hex: [jack[3], jack[1], 1][v], dye: v === 2 ? 1 : 0, hem: 64, folds: 0.34, flare: 4.4, neck: 0.3, shut: 134, hemEdge: v === 2 ? ["wool", chalk, 0] : dye(), wide: 4 }, hose: [cream, hose[0], hose[2]][v], parti: v === 2 ? null : [1, 1, 1] }], over: (p, o) => { o.v === 2 ? cross(p, 3.6) : T.gugel(p, { low: 135, dags: 9, over: 1.2, down: 0 }), knWaistband(p, { off: 5, y0: 97, y1: 102, hex: o.v === 2 ? P.cream : 1, dye: o.v === 2 ? 0 : 1 }), knDagger(p, 1), xe.forEach((k) => knGreaves(p, k, { thigh: 0, shin: 0, foot: 0 })); }, quiver: { hip: 1, own: (p) => T.boltBox(p) }, hats: [hat("chapel", { band: 1 }), bacinet({ trim: null, low: 1 }), hat("chapel", { low: 1 })] },
        falconer: { suit: (v) => ["folk", { shirt: P.cream, sleeve: ["damask", v === 1 ? P.cream : 1, v === 1 ? 0 : 1, 1.92, 1.6], coat: cotte({ mat: "damask", hex: 1, dye: 1, hem: 52, flare: 8.4, hemEdge: ["fur", 0xb9a98a, 0], wide: 3 }), hose: cream, parti: [-1, 0x73502e, 0], high: 1.12, cuff: 0x8a6a42, pouch: 0, kit: [["purse", -0.85, 5]] }], over: (p) => { T.buttons(p, 3.2, P.gold), knHawkGlove(p); }, hats: [hat("chaperon", { hex: 0x856842, dye: 0, fall: [1, 1], feather: P.white }), hat("tallHat", { hex: 1, dye: 1, band: [P.gold, 0] })] },
        halberdier: { suit: (v) => ["breast", { shoulder: "france", coat: ["wool", v === 2 ? 0.88 : 1, 1], legs: 1, arms: 2, trim: P.brass, hose: cream }], over: (p, o) => { o.v === 1 ? cross(p, 5.4) : knSash(p, { hex: cream, dye: 0, off: 6.6, wide: 3.2 }), knScabbard(p, 60); }, hats: [bacinet({ visor: 0.8, trim: P.brass, plume: 18, collar: ["wool", 1, 1] }), bacinet({ trim: P.brass, plume: 18, collar: ["wool", 1, 1] }), H.sallet({ visor: 1, plume: 20, trim: P.brass })] },
        pavise: { suit: (v) => ["mail", { surcoat: 0, hem: 68, hose: cream }], over: (p, o) => { livery(p, o, [4, 6, 4][o.v], 66, 3.6), knBelt(p, { off: 4.6, y: 102, pouch: 0 }), parti(p), xe.forEach((k) => knGreaves(p, k, { thigh: 0, shin: 0, foot: 0 })); }, quiver: { hip: 1, own: (p) => T.boltBox(p, { off: 7 }) }, hats: [bacinet({ trim: P.brass }), hat("chapel", { band: 1 })] },
        scout: { suit: (v) => ["folk", { shirt: P.cream, sleeve: ["wool", v === 1 ? 0x856842 : 1, v === 1 ? 0 : 1, 1.92, 1.6], coat: cotte({ mat: v === 1 ? "wool" : "leather", hex: v === 1 ? 1 : hide[v], dye: v === 1 ? 1 : 0, hem: 76 }), hose: P.dark, high: 0.98, cuff: 0x8a6a42, kit: [["horn", 1.2, 4.6], ["purse", -0.85, 4.6]] }], over: (p) => (T.gugel(p, { low: 135, dags: 9, over: 0.8 }), knScabbard(p, 60)), back: (p) => knCape(p, { hem: 78, wide: 19, hex: 0.95 }), hats: [hat("tallHat", { feather: P.white }), hat("chaperon", {}), hat("tallHat", { hex: 1, dye: 1, band: [cream, 0], feather: P.white })], horse: { cloth: 1 } },
        rider: { suit: (v) => ["mail", { surcoat: 1, hem: 72, chausses: 1 }], over: (p) => (xe.forEach((k) => T.spaulder(p, k, { trim: P.brass, lames: 3 })), knScabbard(p, 66)), hats: [bacinet({ trim: P.brass, plume: 16 }), bacinet({ trim: P.brass, collar: ["wool", 1, 1] }), hat("chapel", { band: 1, mail: 1 })], horse: { cloth: 1, long: 1, tassels: 1 } },
        sergeant: { suit: (v) => ["nails", { shoulder: "france", plates: { disc: 0 }, trim: P.brass, hem: 82 }], over: (p) => (cross(p, 4.6), knScabbard(p, 66)), hats: [bacinet({ visor: 0.8, trim: P.brass, plume: 18 }), hat("chapel", { band: 1, mail: 1 }), bacinet({ trim: P.brass, plume: 18 })], horse: { trapper: 1, half: 1 } },
        lancer: { suit: () => ["mail", { surcoat: 1, hem: 72, plate: 2, chausses: 1, trim: P.brass }], over: (p) => xe.forEach((k) => T.spaulder(p, k, { trim: P.brass })), hats: [bacinet({ visor: 1, plume: 24, trim: P.brass, collar: ["wool", 1, 1] }), bacinet({ visor: 1, plume: 24, trim: P.brass })], horse: { trapper: 1, half: 1 } },
        knight: { suit: (v) => ["harness", { school: "france", trim: P.gold, coat: 1, hem: 70, cut: [5, 6, 5][v] }], over: (p) => knScabbard(p, 76), hats: [bacinet({ visor: 1, plume: 32, ...clothed }), knHat((p) => (knGreatHelm(p, { plume: 30 }), T.torse(p, { y: 172.8, r: 11.6, back: 13 })), "none", plumed), bacinet({ visor: 1, plume: 32, wreath: 1 })], horse: { trapper: 1, bard: 1, mat: "damask" } },
        // The heaviest horse in the west: bare gilt steel, a skirt of damask, the tallest plumes
        gendarme: { suit: () => ["harness", { school: "france", trim: P.gold, coat: 0, hex: P.bright, skirt: ["damask", 1, 1], hem: 66, s: 1.05 }], over: (p) => { knSash(p, { mat: "damask", off: 5.6, wide: 4 }); }, hats: [bacinet({ visor: 1.1, plume: 40, hex: P.bright, ...clothed }), hat("armet", { hex: P.bright, trim: P.gold, plume: 40 }, "none", plumed)], horse: { trapper: 1, bard: 2, mat: "damask" } },
        monk: { suit: (v) => ["robe", { hex: [P.cream, 0xa89c80, 0xb3a684][v], sash: ["linen", P.rope, 0] }], over: (p) => { T.gugel(p, { low: 131, over: 1.2, tail: 0 }), T.satchel(p, 1.75, 5.4, 0x7a6446), T.beads(p); }, hats: [H.bare(), H.hood("wool", 1, 1), H.bare()] },
        herald: { suit: () => ["tunic", { hex: 1, dye: 1, hem: 64, hose: cream, sleeve: ["damask", P.cream, 0], high: 1.2 }], over: (p, o) => { knTabard(p, o, 1), knBelt(p, { off: 4.6, pouch: 0, metal: P.gold }), parti(p, -1), T.shoulderWings(p, o); }, hats: [hat("chaperon", { hex: cream, dye: 0, fall: [1, 1], feather: null }), hat("tallHat", { hex: 1, dye: 1, band: [P.gold, 0], feather: P.white })] },
        abbot: { suit: () => ["robe", { mat: "damask", hex: P.cream, stole: 1, sash: ["damask", 1, 1] }], over: (p) => T.beads(p, P.gold), back: (p, o) => knCape(p, { mat: "damask", hem: 14, wide: 25, realm: o.r, border: 1 }), hats: [knHat((p) => knMitre(p))] },
        marshal: { suit: () => ["harness", { school: "france", trim: P.gold, coat: 1, hem: 66, hex: P.bright, cut: 5 }], over: (p) => knScabbard(p, 76), back: (p, o) => knCape(p, { hem: 54, wide: 26, fur: 0xc3b89f, realm: o.r, border: 1 }), hats: [knHat((p) => (T.bacinet(p, { plume: 38, hex: P.bright, ...clothed }), knCrown(p)), "none", plumed)], horse: { trapper: 1, bard: 2, mat: "damask" } },
      },
    });
  }
