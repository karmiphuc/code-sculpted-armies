  // ===== Heads, helmets, weapons and shields =====
  // Heads hang on the head bone, weapons on "main" with the grip at the origin and the edge towards +z, shields on "off" with the face towards +z.
  var knTau = Math.PI * 2;
  // The skull: [height, half the breadth, front, back, middle]. What sits on a head asks knSkullAt how wide it is there.
  var knSkull = [[152.4, 2.6, 3.6, 1.6, 3.8], [154.2, 5.0, 5.6, 4.0, 2.8], [157.6, 6.7, 7.0, 7.2, 1.7], [161, 7.6, 7.7, 8.8, 1.0], [164.6, 8.0, 7.9, 9.6, 0.7], [168, 8.2, 8.7, 9.9, 0.5], [172, 8.0, 8.5, 9.6, 0.3], [175.8, 6.4, 6.8, 7.8, 0], [178.4, 2.6, 2.8, 3.4, -0.4], [179.2, 0.2, 0.2, 0.2, -0.4]];
  function knSkullAt(y, o = []) {
    const R = knSkull; let k = 0; while (k < R.length - 2 && y > R[k + 1][0]) k++;
    const a = R[Math.max(0, k - 1)], b = R[k], c = R[k + 1], d = R[Math.min(R.length - 1, k + 2)], t = knClamp((y - b[0]) / (c[0] - b[0]));
    for (let i = 1; i < 5; i++) o[i - 1] = Math.max(0.1, 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t) * (i < 4 ? 1 : 1) + (i === 4 ? 0 : 0)), i === 4 && (o[3] = b[4] + (c[4] - b[4]) * t);
    return o;
  }
  // The face in cm out of the skull at x (from the middle) and y: brow, sockets, cheekbones, the hollow of the cheek, mouth and chin
  function knFeature(x, y, soft = 1) {
    const g = (v, at, w) => Math.exp(-(((v - at) / w) ** 2)), a = Math.abs(x);
    return 0.62 * soft * g(y, 167.3, 1.25) * g(a, 3.0, 3.0) - 1.15 * g(y, 164.7, 1.3) * g(a, 3.1, 1.75) + 0.6 * g(a, 0, 1.2) * knStep(168, 165.5, y) * knStep(159.6, 161.5, y) + 0.5 * g(y, 162.2, 1.5) * g(a, 5.4, 1.8) - 0.5 * soft * g(y, 158.4, 2) * g(a, 5.0, 1.6)
      + 0.55 * g(y, 158.2, 2.0) * g(a, 0, 2.8) - 0.42 * g(y, 158.15, 0.5) * g(a, 0, 2.2) - 0.3 * g(y, 156.2, 0.7) * g(a, 0, 1.9) + 0.6 * g(y, 154.4, 1.3) * g(a, 0, 1.9) + 0.4 * soft * g(y, 157, 2) * g(a, 6.2, 1.4);
  }
  // Hair grows out of the scalp: thin at the hairline, thick above it, in locks, and its lower edge is ragged.
  // edge(a) is the height of the hairline a radians from the middle of the face, top where it stops, deep its thickness.
  function knScalp(p, edge, { top = 180, deep = 1.1, part = 0, wave = 1, seed = 0, tuft = 1 } = {}) {
    const w = [0, 0, 0, 0], cols = p.seg(30, 9), rows = p.far ? 5 : 9;
    p.grid(cols, rows, (s, t, o) => {
      const th = Math.PI + s * knTau, a = Math.abs(th - knTau), lo = Math.min(edge(a, th) - (p.far ? 0 : tuft * (0.55 * Math.abs(Math.sin(th * 8.5 + seed)) + 0.4 * Math.sin(th * 13 + seed * 3))), top - 0.4), e = Math.pow(t, 0.82), y = lo + (top - lo) * e;
      knSkullAt(Math.min(Math.max(y - (y > 176 ? (y - 176) * 0.30 : 0), 161), 179.2), w);
      const hang = Math.max(0, 161 - y), root = knSmooth(0, 0.24, t), lock = Math.sin(th * 14 + y * 0.30 + 1.6 * Math.sin(y * 0.22 + th * 2 + seed)) * 0.6 + Math.sin(th * 6 - y * 0.24 + seed) * 0.4, split = part ? Math.exp(-(((th - knTau - part) / 0.11) ** 2)) * knSmooth(0.25, 0.7, t) : 0;
      const thin = knSmooth(0.5, 3, top - lo), c = Math.cos(th), end = t === 1 && top > 179 ? 0 : 1; let r = -0.7 * (1 - thin) + 0.12 + thin * deep * (hang > 0 ? knMix(0.55, 1, root) : root) + lock * 0.34 * wave * (1 - 0.6 * t) - split * 0.55 + (a > 1.6 ? hang * 0.035 : -hang * 0.02);
      top < 179 && t === 1 && (r = -0.6); // hair that ends below the crown lies down on the skin there
      o.x = Math.sin(th) * (w[0] + r) * end, o.y = y + (y > 174 ? deep * 0.75 * knSmooth(174, 179, y) : 0), o.z = w[3] + c * ((c > 0 ? w[1] : w[2]) + r) * end, o.shade = (0.94 + 0.17 * lock) * (1 - 0.35 * split) * knMix(0.80, 1, root);
    });
  }
  function knFace(p, o) {
    const { skin, hair, beard = 0, style = 0, woman = 0, old = 0 } = o, jaw = woman ? 0.88 : 1, soft = woman ? 0.45 : 1, w = [0, 0, 0, 0], own = hair % 7;
    p.on((x, y) => y < 152 ? [2, 3, knStep(146, 151, y)] : [3, 4, knStep(151, 156, y)]).use("skin", skin);
    // The neck: two cords run from behind the ears to the pit between the collar bones, the apple lies between them
    p.loft([[144, 7.4, 6.4, 7.2, -0.8], [150, 6.0, 5.7, 6.3, -0.4], [156, 5.8, 5.4, 6.2, 0]], { seg: 11, smooth: 2, fold: (th, t, y) => { const x = Math.sin(th) * 6, f = Math.cos(th) > 0; return f ? 0.45 * Math.exp(-(((Math.abs(x) - knMix(1.6, 5.4, knClamp((y - 145) / 11))) / 0.9) ** 2)) + (woman ? 0 : 0.45 * Math.exp(-((x / 0.9) ** 2) - (((y - 152) / 1.3) ** 2))) : 0; } });
    p.on(4);
    const stubble = beard === 1 ? 0.80 : 1, Y = p.far ? [152.4, 154.2, 157.6, 161, 164.6, 168, 172, 175.8, 178.4, 179.2] : [152.4, 153.4, 154.6, 156.0, 157.2, 158.2, 159.4, 160.8, 162.2, 163.4, 164.6, 165.8, 167.0, 168.4, 170.4, 173, 175.8, 177.6, 178.4, 179.2];
    const at = (th, y, q, more = 0) => { knSkullAt(y, w); const sn = Math.sin(th), cs = Math.cos(th), j = y < 161 ? jaw : 1, r = (cs > 0.05 && !p.far ? knFeature(w[0] * sn * 1.02, y, soft) * knSmooth(0.05, 0.4, cs) : 0) + more; q.x = (w[0] * j + r) * sn, q.y = y, q.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * cs; return q; };
    // The place on the skin with this distance from the middle of the face
    const spot = (x, y, more = 0) => { knSkullAt(y, w); const q = at(Math.asin(knClamp(x / w[0], -0.95, 0.95)), y, {}, more); return [q.x, q.y, q.z]; };
    p.grid(p.seg(24, 7), Y.length - 1, (s, t, q, i, j) => {
      const th = Math.PI + s * knTau + 0.42 * Math.sin(s * knTau), y = Y[j]; at(th, y, q); if (Math.cos(th) <= 0) return; const a = Math.abs(q.x);
      q.shade = (1 - 0.34 * Math.exp(-(((a - 3.1) / 1.9) ** 2) - (((y - 165.1) / 1.5) ** 2))) * (y < 160.5 && y > 153 ? knMix(1, stubble, knSmooth(160.5, 158.5, y)) : 1) * (1 - 0.30 * Math.exp(-((a / 2.3) ** 2) - (((y - 158.1) / 0.55) ** 2))) * (y < 154 ? 0.86 : 1) * (1 + 0.05 * Math.exp(-(((a - 5.2) / 1.6) ** 2) - (((y - 161.8) / 1.6) ** 2)));
    });
    
    if (!p.mass) {
      const n = p.level === undefined || p.level > 1;
      p.tube([[0, 167.0, 8.9], [0, 164.4, 9.9], [0, 161.9, 10.9], [0, 160.7, 10.3], [0, 160.3, 9.0]], [[0.75, 0.6], [0.85, 0.9], [1.15, 1.2], [1.25, 0.9], [0.9, 0.5]], { seg: 7 });
      n && xe.forEach((k) => p.ball(k * 1.05, 160.9, 9.3, 0.85, 0.72, 1.0, 6, 4));
      for (const k of xe) p.ball(k * 8.1, 163.4, -0.6, 1.0, 2.9, 1.8, 7, 5);
      if (n) {
        // An eye: the white lies deep and in shadow, the iris is half under the lid, and lids close round it. He looks, he does not stare
        for (const k of xe) p.use("skin", 0xa8978a), p.ball(k * 3.1, 164.45, 6.5, 1.42, 1.0, 1.35, 9, 6), p.use("skin", own < 2 ? 0x2c3a40 : 0x24150d), p.ball(k * 3.0, 164.4, 7.42, 0.62, 0.62, 0.5, 8, 5), p.use("skin", skin), p.ball(k * 3.1, 165.25, 6.45, 1.72, 0.98, 1.62, 9, 6), p.ball(k * 3.1, 163.45, 6.5, 1.6, 0.52, 1.36, 8, 5);
      } else p.use("skin", 0x2a1c14), xe.forEach((k) => p.ball(k * 3.1, 164.6, 7.6, 1.5, 0.62, 0.7, 6, 3));
      const lip = new et(skin); lip.r *= woman ? 0.86 : 0.74, lip.g *= woman ? 0.42 : 0.48, lip.b *= woman ? 0.42 : 0.46;
      p.use("skin", lip.getHex()), p.ball(0, 158.55, 8.35, 1.9, 0.42, 0.72, 8, 4), p.ball(0, 157.55, 8.35, 1.7, 0.5, 0.75, 8, 4);
      p.use("hair", hair); for (const k of xe) p.tube([[1.4, 167.0, 0.26], [3.4, 167.6, 0.32], [5.4, 166.6, 0.1]].map(([x, y, e]) => spot(k * x, y, e)), woman ? [0.22, 0.28, 0.12] : [0.36, 0.48, 0.2], { seg: 4 });
    }
    if (beard >= 2 && !woman) {
      const long = beard === 4 ? 9 : beard === 3 ? 3.2 : 0.8;
      p.use("hair", hair);
      // It starts under the lip and at the corners of the mouth, climbs the cheek to the ear, follows the jaw and ends in locks
      beard === 5 || p.grid(p.seg(22, 6), p.far ? 3 : 7, (s, t, q) => {
        const th = (s * 2 - 1) * 1.70, a = Math.abs(th), hi = a < 0.30 ? 156.7 : a < 0.95 ? knMix(156.7, 159.6, knSmooth(0.26, 0.62, a)) : knMix(159.6, 165.4, knSmooth(0.95, 1.6, a)), lo = knMix(152.6 - long * (0.35 + 0.65 * Math.cos(Math.min(1, a / 0.9) * Math.PI / 2)), 157.6, knSmooth(0.75, 1.6, a)) - (p.far ? 0 : 0.5 * Math.abs(Math.sin(th * 9))), y = knMix(lo, hi, t), under = Math.max(0, 153.6 - y), lock = Math.sin(th * 15 + y * 0.5 + own) * 0.6 + Math.sin(th * 7 - y * 0.4) * 0.4;
        at(th, Math.max(y, 153.6), q, 0.08 + (0.75 + long * 0.05) * knSmooth(1, 0.62, t) + lock * 0.18 * (1 - t));
        const g = 1 - 0.045 * under; q.x *= g, q.y = y, q.z = (q.z - 5) * (1 - 0.02 * under) + 5 + under * 0.10, q.shade = (0.95 + 0.16 * lock) * knMix(0.84, 1, knSmooth(1, 0.7, t));
      });
      p.mass || p.tube([[4.6, 157.2, 0.3], [2.6, 159.0, 0.5], [0, 159.75, 0.75], [-2.6, 159.0, 0.5], [-4.6, 157.2, 0.3]].reverse().map(([x, y, e]) => spot(x, y, e)), [[0.3, 0.4], [0.62, 0.85], [0.55, 0.7], [0.62, 0.85], [0.3, 0.4]], { seg: 6 });
    }
    if (style === 9) return; // under a helmet
    p.use("hair", hair);
    const long = style === 2 || woman, low = long ? 148 : style === 1 ? 156 : 160.4, brow = own % 3 === 0 ? 174.4 : 173.2;
    // The hairline: over the brow, back at the temples, down before the ear, round it (or over it, when the hair is long) and to the nape
    const line = (a, th) => {
      const front = brow + (own % 2 ? 0.9 : -0.9) * Math.sin((th - knTau) * 1.7) + (own % 3 === 0 ? 1.4 : 0.5) * Math.exp(-(((a - 0.72) / 0.2) ** 2)), side = long || style === 1 ? low : 162.4;
      let y = knMix(front, side, knSmooth(0.80, long || style === 1 ? 1.14 : 1.22, a)); long || style === 1 || (y = knMix(y, 167, knSmooth(1.36, 1.5, a) * knSmooth(1.95, 1.8, a)));
      return knMix(y, low, knSmooth(1.8, 2.05, a));
    };
    if (style === 3) { // topknot over a shaved brow
      knScalp(p, (a, th) => a < 1.15 ? knMix(177.6, 164, knSmooth(0.86, 1.15, a)) : line(a, th), { deep: 0.8, tuft: 0.4, wave: 0.6 }), p.tube([[0, 178.6, -7.0], [0, 181.6, -4.6], [0, 181.4, -0.6], [0, 180.4, 2.4]], [[1.0, 1.0], [1.5, 1.3], [1.5, 1.1], [0.9, 0.7]], { seg: 7 });
      return;
    }
    if (style === 4) return knScalp(p, (a, th) => Math.min(line(a, th), 171.4), { top: 174.8, deep: 1.0, tuft: 0.7 }); // tonsure
    if (style === 8) return knScalp(p, line, { top: 171.6, deep: long ? 1.3 : 0.8, tuft: 0.8 }); // the crown is under a cap
    knScalp(p, line, { deep: long ? 1.7 : style === 1 ? 1.5 : 1.0, part: style ? own % 2 ? 0.42 : -0.42 : 0, seed: own });
    woman && (p.ball(0, 169, -12.4, 4.4, 4.6, 3.6, 8, 5));
  }

  // ----- Cloth on the head -----
  // Mail, lames and veils that hang from a helmet bend with the whole neck
  var knNeckBone = (x, y) => y < 152 ? [2, 3, knSmooth(141, 152, y)] : [3, 4, knSmooth(152, 162, y)];
  function knHood(p, mat, hex, dye, { peak = 1, low = 149, open = 0.72 } = {}) {
    p.on((x, y) => [3, 4, knStep(150, 157, y)]).use(mat, hex, dye);
    const wr = (th, t, y) => Math.sin(th * 5 + y * 0.35) * 0.35;
    // Its opening frames the face and closes under the chin; the edge is turned back once
    const R = [[low, 11.0, 9.6, 11.4, -1, 0.30], [153, 9.7, 9.7, 10.9, -0.7, 0.40], [157, 9.6, 9.6, 11.2, -0.5, 0.86], [161.6, 10.0, 9.4, 12.0, -0.4, 1.10], [166, 10.3, 10.2, 12.4, -0.4, 1.12], [170.4, 10.2, 10.8, 12.6, -0.4, 0.98]], S = p.far ? 1 : 2, n = (R.length - 1) * S, w = [];
    p.grid(p.seg(18, 7), n, (s, t, o) => {
      const e = t * (R.length - 1), k = Math.min(R.length - 2, Math.floor(e)), q = e - k; for (let i = 0; i < 6; i++) w[i] = knMix(R[k][i], R[k + 1][i], q);
      const gap = w[5] * open, th = gap + (knTau - 2 * gap) * s, c = Math.cos(th), rim = Math.exp(-((Math.min(s, 1 - s) / 0.05) ** 2)), r = wr(th, t, w[0]) + 0.5 * rim;
      o.x = Math.sin(th) * (w[1] + r), o.y = w[0], o.z = w[4] + c * ((c > 0 ? w[2] : w[3]) + r), o.shade = 1 - 0.10 * rim;
    }, { thick: 0.7, back: ["linen", knPot.brown, 0] });
    p.loft([[170.4, 10.2, 10.8, 12.6, -0.4], [175.4, 8.9, 9.4, 11.6, -0.8], [179.2, 5.6, 5.8, 8.4, -1.8], [181.6, 1.4, 1.4, 3.4, -3.6]], { seg: 14, cap: "t", fold: wr, thick: 0.6 });
    peak && p.tube([[0, 177.6, -7.4], [0, 175.4, -14.2], [1, 166, -16.8], [1.6, 156, -16.6]].slice(0, peak > 1 ? 4 : 2), [[3.6, 3.4], [2.2, 2], [1.8, 1.6], [1.5, 1.3]], { seg: 6 });
  }
  function knCap(p, mat, hex, dye, { kind = 0, band = 0, feather = 0 } = {}) {
    p.on(4).use(mat, hex, dye);
    if (kind === 1) p.loft([[168.5, 10.0, 10.8, 11.6, 0], [171, 14.6, 15.8, 14.4, 0.4], [173.4, 14.2, 15.0, 14.6, 0.2], [177.4, 8.4, 8.8, 9.8, -0.6], [178.6, 2, 2, 2.4, -1]], { seg: 15, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 7) * 0.5 });
    else if (kind === 2) p.loft([[167.4, 9.7, 10.2, 11.2, 0], [170.8, 10.4, 11, 11.8, 0], [170.8, 9.7, 10.2, 11.2, 0], [176.4, 7.8, 8.2, 9.4, -0.4], [181.8, 3.6, 3.6, 4.8, -1.8], [183.6, 0.8, 0.8, 1, -3.4]], { seg: 13, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 6 + 1) * 0.3 });
    else p.loft([[166.6, 9.9, 10.4, 11.4, 0], [172, 9.6, 10.2, 11, 0], [177.6, 6.4, 6.8, 7.6, 0], [180, 1.6, 1.6, 2, 0]], { seg: 13, smooth: 2, cap: "t" });
    band && (p.use("fur", band), p.loft([[166.4, 10.4, 11, 11.8, 0], [168.6, 11.9, 12.5, 13.3, 0], [171.4, 10.6, 11.2, 12, 0]], { seg: 14, fold: (th) => Math.sin(th * 15) * 0.4 }));
    feather && knFeather(p, 8.6, 171, -3, feather, 1);
  }
  // One long feather leaning back
  function knFeather(p, x, y, z, hex, dye = 1, len = 24) {
    p.use("plume", dye ? hex : hex, dye), p.with({ flutter: 0.03 }, () => p.grid(2, p.far ? 3 : 5, (s, t, o) => { const w = 2.5 * Math.sin(Math.PI * Math.min(0.98, t * 0.9 + 0.08)); o.x = x + 0.4 + (s - 0.5) * 1.6, o.y = y + len * 0.72 * Math.sin(t * 1.5) , o.z = z - len * 0.8 * t * t + (s - 0.5) * 2 * w; }, { thick: 0.35 }));
  }
  // A brush of horsehair or ostrich, swaying on the crest bone
  function knPlume(p, y = 184, z = -2, { hex = 1, dye = 1, n = 9, len = 21, wide = 6, tip = null } = {}) {
    p.on(25);
    const m = p.far ? 5 : n;
    for (let i = 0; i < m; i++) {
      const a = (i / (m - 1) - 0.5) * 2, r = 0.75 + 0.25 * Math.cos(i * 2.4), l = len * r;
      p.use("plume", tip && i % 3 === 1 ? tip : hex, tip && i % 3 === 1 ? 0 : dye), p.with({ flutter: 0.05 }, () => p.tube([[a * 1.2, y, z], [a * wide * 0.5, y + l * 0.46, z - 1], [a * wide * 0.95, y + l * 0.52, z - l * 0.45], [a * wide, y + l * 0.12, z - l * 0.86], [a * wide * 0.9, y - l * 0.30, z - l * 0.98]], [[1.2, 1.2], [2.8, 2.0], [3.2, 2.2], [2.5, 1.7], [0.7, 0.5]], { seg: 5, cap: "" }));
    }
  }
  function knCrestComb(p, { hex = 1, dye = 1, y = 183, h = 12, cross = 0 } = {}) {
    p.on(25).use("plume", hex, dye);
    const f = () => p.grid(p.far ? 7 : 13, 2, (s, t, o) => { const a = -0.75 + s * 2.9, r = 12.5 + t * h * (0.8 + 0.2 * Math.sin(s * Math.PI)); o.z = Math.cos(a + 0.35) * r - 1, o.y = y - 14 + Math.sin(a + 0.35) * r, o.x = Math.sin(s * 40) * 0.3 * t; }, { thick: 2.6 });
    cross ? p.at(0, 0, 0, 0, Math.PI / 2, 0, f) : f();
  }

  // ----- Helmets -----
  function knAventail(p, { hex = knPot.mail, low = 141, open = 0.62, mat = "mail" } = {}) {
    p.use(mat, hex).on((x, y) => y < 152 ? [2, 3, knStep(143, 152, y) * 0.8] : [3, 4, knStep(151, 159, y)]);
    p.loft([[low, 18.6, 12.8, 14, -1], [146.4, 15.6, 11.6, 12.8, -1], [151, 10.6, 9.8, 10.8, -0.7], [155, 9.4, 9.2, 10.4, 0]], { seg: 16, fold: (th, t) => Math.sin(th * 7) * 0.5 * (1 - t), thick: 0.6 });
    p.loft([[155, 9.4, 9.2, 10.4, 0], [161, 9.5, 9.4, 11, 0], [168.6, 9.7, 10.4, 11.2, 0]], { arc: [open, knTau - open], seg: 14, thick: 0.6 });
  }
  function knCoif(p, hex = knPot.mail) {
    knAventail(p, { hex }), p.on(4).use("mail", hex), p.loft([[168.6, 9.7, 10.4, 11.2, 0], [173, 9.1, 9.8, 10.7, 0], [177.4, 6.4, 7.0, 7.9, 0], [179.8, 1.4, 1.6, 2, 0]], { seg: 14, smooth: 2, cap: "t", thick: 0 });
  }
  function knKettle(p, { hex = knPot.steel, wide = 1, mat = "steel", band = null } = {}) {
    p.on(4).use(mat, hex);
    p.loft([[165.6, 16.0 * wide, 17.4 * wide, 17.4 * wide, 0], [166.4, 16.2 * wide, 17.6 * wide, 17.6 * wide, 0], [168.4, 13.4, 14.8, 14.8, 0], [170.6, 10.3, 11.5, 11.8, 0]], { seg: 18, thick: 0.6, fold: (th) => Math.cos(th * 2) * 0.35 });
    p.loft([[170.6, 10.3, 11.5, 11.8, 0], [175, 9.8, 10.9, 11.3, 0], [180, 7.9, 8.6, 9, 0], [183.6, 4.2, 4.6, 4.8, 0], [184.8, 1, 1, 1, 0]], { seg: 16, smooth: 2, cap: "t", fold: (th) => 0.35 * Math.exp(-((Math.sin(th) / 0.13) ** 2)) });
    p.use(band ? "wool" : "leather", band ? 0.95 : knPot.dark, band ? 1 : 0), p.loft([[170.4, 10.8, 12.0, 12.2, 0], [band ? 173.6 : 172, 10.6, 11.7, 12, 0]], { seg: 16, thick: 0.4 });
    p.use("leather", knPot.dark), p.tube([[9.6, 169, 3], [7.4, 158, 5.6], [0, 152.6, 7.6], [-7.4, 158, 5.6], [-9.6, 169, 3]], [[0.7, 0.4]], { seg: 4, cap: "" });
  }
  function knNasal(p, { hex = knPot.steel, trim = knPot.brass, tall = 1, spangen = 0, wings = 0, eyes = 0 } = {}) {
    p.on(4).use("steel", hex);
    p.loft([[167.2, 10.0, 11.1, 11.6, 0], [171, 9.9, 11, 11.5, 0], [176, 8.8, 9.8, 10.3, 0], [180 + 2 * tall, 6.0, 6.8, 7.1, 0], [184 + 4 * tall, 1.6, 1.8, 1.8, 0], [185 + 5 * tall, 0.3, 0.3, 0.3, 0]], { seg: 16, smooth: 2, fold: (th) => 0.4 * Math.exp(-((Math.sin(th) / 0.1) ** 2)) });
    p.use(trim === knPot.brass ? "brass" : "steel", trim), p.loft([[166.6, 10.4, 11.5, 12, 0], [169.8, 10.5, 11.6, 12.1, 0]], { seg: 16, thick: 0.5 });
    p.tube([[0, 170, 11.7], [0, 165, 12.2], [0, 159.6, 12.4]], [[1.0, 0.5], [1.1, 0.5], [1.9, 0.6]], { seg: 5 });
    if (spangen) for (const q of [0, Math.PI / 2]) p.at(0, 0, 0, 0, q, 0, () => p.tube([[-10.9, 170, 0], [-9.8, 176, 0], [-6.6, 182, 0], [0, 189.4, 0], [6.6, 182, 0], [9.8, 176, 0], [10.9, 170, 0]], [[1.5, 0.5]], { seg: 4, up: [0, 0, 1], cap: "" }));
    if (eyes) p.use("steel", hex), p.with({}, () => { for (const k of xe) p.tube([[k * 1, 166.6, 11.9], [k * 3.2, 162.2, 11.2], [k * 6.4, 162.6, 9.2], [k * 8.4, 166.8, 6.6]], [[0.7, 0.7]], { seg: 5 }); });
    if (wings) knWings(p, wings);
  }
  function knWings(p, size = 1, hex = knPot.white, y = 171) {
    for (const k of xe) for (let i = 0; i < (p.far ? 3 : 5); i++) {
      const u = i / 4, l = (25 - i * 3.4) * size;
      p.on(4).use("plume", i ? hex : 0xb9b09a), p.at(k * 10.6, y + i * 0.6, -1 - i * 1.6, -0.42 - u * 0.75, k * 0.85, -k * 0.22, () => p.slab([[-0.4, 0], [-0.5, l * 0.6], [0, l], [0.5, l * 0.6], [0.4, 0]], 0, 4.6 - i * 0.35));
    }
    p.use("brass", knPot.gold); for (const k of xe) p.ball(k * 10.8, y, -2, 1.3, 3, 3.6, 7, 4);
  }
  function knSallet(p, { hex = knPot.steel, visor = 1, bevor = 1, plume = 0, trim = null } = {}) {
    p.on(4).use("steel", hex);
    const ridge = (th) => 0.5 * Math.exp(-((Math.sin(th) / 0.1) ** 2));
    p.loft([[159.4, 10.9, 9.6, 18.4, 0], [162.4, 10.8, 10.4, 15.2, 0], [166.4, 10.6, 11.6, 12.9, 0]], { arc: [0.72, knTau - 0.72], seg: 15, thick: 0.6 });
    p.loft([[166.4, 10.6, 11.6, 12.9, 0], [171.6, 10.3, 11.5, 12.2, 0], [177, 8.8, 9.8, 10.4, -0.2], [181.6, 5.4, 6, 6.6, -0.4], [183.8, 1.2, 1.4, 1.6, -0.6]], { seg: 16, smooth: 2, cap: "t", fold: ridge });
    if (visor) p.loft([[161.8, 10.2, 12.0, 6, 0.4], [165.0, 10.9, 13.1, 6, 0.4]], { arc: [-1.35, 1.35], seg: 10, thick: 0.6, fold: ridge }), p.loft([[166.4, 11.2, 13.0, 6, 0.4], [170.6, 11.0, 12.5, 6, 0.3], [172.4, 10.7, 12.0, 6, 0.2]], { arc: [-1.35, 1.35], seg: 10, thick: 0.6, fold: ridge }), p.use("steel", 0x08090a), p.loft([[164.8, 10.4, 12.4, 6, 0.4], [166.6, 10.4, 12.4, 6, 0.4]], { arc: [-1.2, 1.2], seg: 8 }), p.use("brass", knPot.brass), trim !== 0 && [-1, 1].forEach((k) => p.ball(k * 11.2, 168.4, 3.2, 0.9, 1.3, 1.3, 6, 4));
    if (bevor) p.on((x, y) => [2, 3, knStep(146, 154, y)]).use("steel", hex), p.loft([[143.6, 13.4, 13.4, 9, -0.4], [148, 10.6, 12.2, 9, 0.2], [153, 9.6, 12.2, 8, 0.6], [160.4, 9.4, 11.6, 7, 0.6]], { arc: [-1.7, 1.7], seg: 12, thick: 0.6, smooth: 2, fold: ridge });
    plume && knPlume(p, 182, -6, { len: plume, hex: 1, dye: 1 });
    trim && (p.on(4).use("brass", trim), p.loft([[172.6, 10.8, 12.0, 12.6, 0], [174.4, 10.4, 11.5, 12.1, 0]], { seg: 16, thick: 0.35 }));
  }
  function knBascinet(p, { hex = knPot.steel, visor = 0, plume = 0, trim = knPot.brass } = {}) {
    knAventail(p, { open: visor ? 0.5 : 0.62, low: 139.5 });
    p.on(4).use("steel", hex);
    p.loft([[156.4, 10.2, 7, 11.6, -0.2], [162, 10.4, 8, 12.2, -0.2], [168.6, 10.4, 11.4, 12.4, -0.2]], { arc: [0.80, knTau - 0.80], seg: 14, thick: 0.6 });
    p.loft([[168.6, 10.4, 11.4, 12.4, -0.2], [174, 9.6, 10.6, 11.9, -0.4], [180, 7.0, 7.8, 9.6, -1.4], [185.4, 3.2, 3.4, 5.0, -3.2], [188.6, 0.4, 0.4, 0.8, -4.6]], { seg: 15, smooth: 2, fold: (th) => 0.35 * Math.exp(-((Math.sin(th) / 0.1) ** 2)) });
    if (trim) p.use("brass", trim), p.loft([[168, 10.9, 11.9, 12.8, -0.2], [170.2, 10.8, 11.8, 12.7, -0.2]], { seg: 15, thick: 0.35 }), p.on((x, y) => [3, 4, 0.5]), p.loft([[155.2, 10.7, 9.6, 12, -0.2], [157, 10.8, 9.6, 12.1, -0.2]], { arc: [0.7, knTau - 0.7], seg: 13, thick: 0.35 });
    if (visor) {
      p.on(4).use("steel", hex);
      // The hound's snout
      p.grid(p.seg(14, 8), p.far ? 3 : 5, (s, t, o) => { const a = s * knTau, q = 1 - t, cx = 0, cy = 163 - 1.6 * t, r = q > 0.05 ? Math.pow(q, 0.72) : 0; o.x = cx + Math.cos(a) * 9.6 * r, o.y = cy + Math.sin(a) * (Math.sin(a) > 0 ? 7.6 : 8.6) * r, o.z = 7.6 + 15.5 * t + (1 - Math.abs(Math.cos(a))) * 4.0 * q; });
      p.use("steel", 0x070808); for (const k of xe) p.tube([[k * 1.6, 166.8, 12.6], [k * 4.4, 166.9, 11.6], [k * 7.4, 166.4, 9.2]], [[0.5, 0.7]], { seg: 4 });
      if (!p.far) for (const k of xe) for (let i = 0; i < 5; i++) p.ball(k * (2.5 + (i % 2) * 1.4), 161.6 - i * 1.1, 16.4 - i * 0.6, 0.45, 0.45, 0.6, 4, 3);
      p.use("brass", knPot.brass); for (const k of xe) p.ball(k * 10.9, 168.6, 1, 0.9, 1.8, 1.8, 7, 4);
    }
    plume && knPlume(p, 184, -7, { len: plume, tip: knPot.white });
  }
  function knGreatHelm(p, { hex = knPot.steel, trim = knPot.gold, wings = 0, plume = 0, horns = 0 } = {}) {
    p.on(4).use("steel", hex);
    const keel = (th) => 0.9 * Math.exp(-((Math.sin(th) / 0.16) ** 2)) * (Math.cos(th) > 0 ? 1 : 0.2);
    p.loft([[149.6, 10.8, 13.6, 11, 0.3], [156, 10.9, 13.5, 11.8, 0.2], [164, 10.9, 13, 12.2, 0], [170.6, 10.7, 12.4, 12.2, 0], [170.6, 10.4, 12.0, 11.9, 0], [176.6, 9.0, 10.2, 10.3, -0.2], [181, 5.9, 6.6, 6.8, -0.3], [183.4, 1.6, 1.8, 1.8, -0.4]], { seg: 16, smooth: 2, cap: "t", fold: keel, thick: 0 });
    p.use("steel", 0x070808); for (const k of xe) p.tube([[k * 1.7, 165.3, 13.5], [k * 5, 165.4, 12.4], [k * 8.8, 165.2, 8.6]], [[0.6, 0.8]], { seg: 4 });
    if (!p.far) for (const k of xe) for (let i = 0; i < 6; i++) p.ball(k * (3.4 + (i % 2) * 2.2), 160.4 - (i >> 1) * 2.6, 12.9 - (i % 2) * 1.0, 0.5, 0.5, 0.6, 4, 3);
    p.use("brass", trim), p.tube([[0, 170, 13.3], [0, 160, 14.5], [0, 150.4, 14.9]], [[1.3, 0.5]], { seg: 4 }), p.tube([[-10.6, 167.4, 5], [-6, 167.4, 12.0], [0, 167.4, 14.1], [6, 167.4, 12.0], [10.6, 167.4, 5]], [[0.4, 1.0]], { seg: 4, up: [0, 1, 0] });
    p.loft([[169.8, 11.2, 12.8, 12.7, 0], [171.8, 11.0, 12.6, 12.5, 0]], { seg: 16, thick: 0.35 });
    wings && knWings(p, wings, knPot.white, 172);
    horns && knHorns(p, horns);
    plume && knPlume(p, 182, -3, { len: plume, tip: knPot.white });
  }
  function knHorns(p, s = 1, hex = knPot.horn) { p.on(4).use("bone", hex); for (const k of xe) p.tube([[k * 9.6, 173, 0], [k * 15 * s, 175, 1], [k * 19 * s, 181 * 1, 2], [k * 18.4 * s, 189, 3]], [2.5, 2.1, 1.4, 0.3], { seg: 6 }); }
  function knMorion(p, { hex = knPot.steel, trim = knPot.brass, plume = 0 } = {}) {
    p.on(4).use("steel", hex);
    p.grid(p.seg(18, 10), 3, (s, t, o) => { const a = Math.PI + s * knTau, r = 1 - t * 0.34, c = Math.cos(a); o.x = Math.sin(a) * 15.4 * r, o.z = c * 19.4 * r, o.y = 166.4 + 7.6 * c * c * (1 - t * 0.7) + t * 2.8; }, { thick: 0.6 });
    p.loft([[169, 10.3, 12.4, 12.4, 0], [174, 10, 11.6, 11.6, 0], [180, 7.4, 8.4, 8.4, 0], [184, 2.4, 3, 3, 0]], { seg: 15, smooth: 2, cap: "t" });
    p.grid(p.far ? 6 : 10, 1, (s, t, o) => { const a = s * Math.PI; o.x = 0, o.z = Math.cos(a) * (11 + t * 1.5), o.y = 172 + Math.sin(a) * (11.6 + t * 6.5); }, { thick: 1 });
    trim && (p.use("brass", trim), p.loft([[169.6, 10.8, 12.9, 12.9, 0], [171, 10.7, 12.7, 12.7, 0]], { seg: 15, thick: 0.35 }));
    plume && knPlume(p, 174, -11, { len: plume, tip: knPot.white });
  }
  function knGalea(p, { hex = knPot.steel, crest = 0, cross = 0, trim = knPot.brass } = {}) {
    p.on(4).use("steel", hex);
    p.loft([[167, 10.2, 11.2, 11.6, 0], [172, 10, 11, 11.4, 0], [177.6, 7.8, 8.6, 9, 0], [181.6, 3.4, 3.8, 4, 0], [182.6, 1, 1, 1, 0]], { seg: 15, smooth: 2, cap: "t" });
    p.on((x, y) => [3, 4, 0.75]), p.loft([[158, 11.4, 8, 18, 0], [160, 11, 8, 15.2, 0], [167, 10.3, 9, 11.8, 0]], { arc: [1.75, knTau - 1.75], seg: 10, thick: 0.6 }), p.on(4);
    for (const k of xe) p.grid(3, 3, (s, t, o) => { const a = k * (0.62 + s * 0.72); o.x = Math.sin(a) * 9.8, o.y = 153.5 + t * 14 + (1 - t) * Math.abs(s - 0.4) * 5, o.z = Math.cos(a) * 9.6 + 0.6; }, { thick: 0.5, flip: k < 0 });
    p.use("brass", trim), p.loft([[166.8, 10.7, 11.8, 12, 0], [169, 10.6, 11.7, 11.9, 0]], { seg: 15, thick: 0.4 }), p.tube([[-9.6, 169.6, 6], [0, 168.8, 13.4], [9.6, 169.6, 6]], [[0.5, 1.2]], { seg: 4, up: [0, 1, 0] });
    crest && knCrestComb(p, { cross });
  }
  function knTurban(p, { hex = 1, dye = 1, spike = 0, veil = 0, helm = 0 } = {}) {
    p.on(4);
    if (helm) p.use("steel", knPot.steel), p.loft([[170, 9.6, 10.6, 11.4, 0], [177, 8.6, 9.4, 10, 0], [184, 4.4, 4.8, 5.2, 0], [190, 1.2, 1.2, 1.2, 0], [197, 0.4, 0.4, 0.4, 0]], { seg: 14, smooth: 2, fold: (th) => Math.sin(th * 12) * 0.22 });
    else p.use("wool", knPot.russet), p.ball(0, 176.4, -0.5, 7, 6, 7.6, 10, 5);
    p.use("linen", hex, dye);
    for (let i = 0; i < 4; i++) p.grid(p.seg(16, 9), p.far ? 4 : 6, (s, t, o) => { const a = s * knTau, b = t * knTau, y = 168.6 + i * 2.7, R = 10.6 + (i === 1 || i === 2 ? 1.3 : 0) - (i === 3 ? 1.4 : 0), r = 2.5 + 0.4 * Math.sin(a * 5 + i * 2); o.x = Math.sin(a) * (R + Math.cos(b) * r) , o.z = Math.cos(a) * (R + 0.9 + Math.cos(b) * r) - 0.3, o.y = y + Math.sin(b) * r + Math.sin(a + i * 2.2) * 1.6; o.shade = 0.86 + 0.14 * Math.cos(b); });
    spike && (p.use("brass", knPot.gold), p.ball(0, 173, 13.6, 1.8, 2.6, 1, 7, 4), knFeather(p, 0, 175, 12, 1, 1, 18));
    if (veil) p.use("linen", veil === 1 ? knPot.cream : 1, veil === 1 ? 0 : 1), p.on(knNeckBone), p.loft([[136, 14, 10, 15, -1], [146, 12.6, 9.4, 13, -0.8], [156, 10.2, 9, 12, -0.4], [167, 10.6, 9.6, 12.4, -0.2]], { arc: [0.8, knTau - 0.8], seg: 13, thick: 0.6, fold: (th) => Math.sin(th * 9) * 0.4 });
  }
  function knJadeHelm(p, { hex = knPot.steel, plume = 0, brim = 0 } = {}) {
    p.on(4).use("steel", hex);
    p.loft([[168, 10.3, 11.3, 11.7, 0], [173, 10, 11, 11.4, 0], [179, 7.6, 8.4, 8.8, 0], [184, 3.4, 3.8, 4, 0], [187, 1.2, 1.2, 1.2, 0]], { seg: 16, smooth: 2, cap: "t", fold: (th) => Math.sin(th * 8) * 0.16 });
    p.use("brass", knPot.brass), p.loft([[167, brim ? 14 : 10.8, brim ? 15 : 11.9, brim ? 15 : 12.2, 0], [170, 10.7, 11.8, 12.1, 0]], { seg: 16, thick: 0.4 }), p.tube([[0, 186, 0], [0, 193, 0]], [1, 0.5], { seg: 5 }), p.ball(0, 172, 12, 2, 2.8, 0.8, 7, 4);
    p.on(knNeckBone).use("lames", knPot.iron), p.loft([[146, 13.8, 9, 14, -0.8], [156, 10.8, 9, 12.4, -0.2], [167, 10.6, 10, 12, 0]], { arc: [0.85, knTau - 0.85], seg: 13, thick: 0.6 });
    plume && knPlume(p, 191, 0, { len: plume, wide: 4 });
  }

  // ----- Japan -----
  function knJingasa(p, { hex = knPot.urushi, mon = 1, cloth = 1 } = {}) {
    p.on(4).use("lacquer", hex);
    p.loft([[168.0, 20.6, 20.6, 20.6, 0], [168.8, 20.8, 20.8, 20.8, 0], [172.6, 14.4, 14.4, 14.4, 0], [177.6, 8.0, 8.0, 8.0, 0], [181.4, 2.8, 2.8, 2.8, 0], [182.2, 0.6, 0.6, 0.6, 0]], { seg: 20, cap: "t", thick: 0.6, back: ["lacquer", knPot.cinnabar, 0], fold: (th) => (Math.abs(Math.sin(th * 4)) > 0.97 ? 0.35 : 0) });
    mon && p.with({ mat: knMat.arms, col: [1, 1, 1], dye: 1 }, () => p.grid(5, 3, (s, t, o) => { const a = (s - 0.5) * 0.72, q = 0.25 + t * 0.5, r = knMix(20.8, 14.4, q); o.x = Math.sin(a) * (r + 0.35), o.z = Math.cos(a) * (r + 0.35), o.y = knMix(168.8, 172.6, q) + 0.5; const u = s * 2 - 1, v = t * 2 - 1; o.u = (0 + 0.5 + u * 0.33) / 4, o.v = (4 + 0.5 - v * 0.33) / 8; }));
    p.use("linen", 1, 1), p.tube([[9.4, 167, 2], [7.6, 158, 5], [0, 152.4, 7.6], [-7.6, 158, 5], [-9.4, 167, 2]], 0.6, { seg: 4, cap: "" });
    cloth && (p.use("linen", 1, 1), p.on(knNeckBone), p.with({ flutter: 0.02 }, () => p.loft([[147, 12.6, 9, 14.6, -1.4], [158, 11.6, 9, 13.6, -0.8], [169.6, 12.6, 11, 14, -0.4]], { arc: [1.25, knTau - 1.25], seg: 10, thick: 0.4, fold: (th) => Math.sin(th * 8) * 0.5 })));
  }
  function knHachimaki(p) { p.on(4).use("linen", 1, 1), p.loft([[168.6, 9.6, 10, 11.4, 0.2], [171.4, 9.6, 10, 11.4, 0.1]], { seg: 14, thick: 0.4 }), p.with({ flutter: 0.06 }, () => { for (const k of xe) p.tube([[k * 1, 170, -11.4], [k * 3, 165, -14.4], [k * 4.4, 157, -15.6]], [[1.7, 0.3], [1.6, 0.3], [1.5, 0.3]], { seg: 4 }); }); }
  // maedate: 0 none, 1 kuwagata, 2 crescent, 3 sun, 4 stag horns, 5 buffalo horns
  function knKabuto(p, { hex = knPot.urushi, lace = 1, dye = 1, crest = 1, mask = 0, plates = "steel" } = {}) {
    const gold = knPot.gold;
    p.on(4).use(plates === "steel" ? "steel" : "lacquer", hex);
    p.loft([[168, 10.6, 11.8, 12.2, 0], [173.4, 10.4, 11.5, 12, 0], [179, 8.2, 9.1, 9.6, 0], [183.4, 4.2, 4.6, 5, 0], [184.8, 1.6, 1.8, 2, 0]], { seg: 22, smooth: 2, cap: "t", fold: (th) => 0.32 * Math.pow(Math.abs(Math.cos(th * 8)), 8) });
    p.use("brass", gold), p.loft([[184.4, 2.4, 2.4, 2.4, 0], [186.2, 1.8, 1.8, 1.8, 0], [186.8, 0.8, 0.8, 0.8, 0]], { seg: 8, cap: "t" }), p.loft([[167.4, 11.1, 12.3, 12.6, 0], [169.4, 11.0, 12.2, 12.5, 0]], { seg: 18, thick: 0.4 });
    p.use("lacquer", hex), p.grid(p.seg(9, 5), 2, (s, t, o) => { const a = (s - 0.5) * 2.1, r = 1 + (1 - t) * 0.34; o.x = Math.sin(a) * 11.2 * (r * 0.9 + 0.1), o.z = Math.cos(a) * 12.4 * r, o.y = 166.4 + t * 2.4; }, { thick: 0.5 });
    // Neck guard: four laced lames flaring outwards
    const n = p.far ? 2 : 4;
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 1.12) / n, w = (q) => 11.6 + 8.8 * Math.pow(q, 1.25), y = (q) => 168.4 - 16.6 * q;
      p.on((x, yy) => [3, 4, 0.55 + 0.45 * (1 - u)]).use("kozane", hex === knPot.urushi ? knPot.black : hex, dye), p.loft([[y(v), w(v), w(v), w(v) + 1.6, -0.6], [y(u), w(u) - 0.3, w(u), w(u) + 0.8, -0.3]], { arc: [0.98, knTau - 0.98], seg: 14, thick: 0.7, back: ["lacquer", knPot.cinnabar, 0] });
    }
    // Turned-back wings with the crest on them
    for (const k of xe) p.on(4).use("lacquer", hex), p.at(k * 12.6, 164.6, 8.0, 0, k * 0.62, -k * 0.10, () => { p.slab([[-3.6, -4.4], [3.6, -4.6], [4.2, 3.6], [-3.6, 4.2]], 0, 0.8), p.use("arms", 1, 1), p.at(0, 0, 0.55, 0, 0, 0, () => p.slab([[-2.9, -3.2], [2.9, -3.3], [3.3, 2.8], [-2.9, 3.2]], 0, 0.2, { map: (x, y) => [(0.5 + x / 7.4) / 4, (4.5 - y / 7.4) / 8] })); });
    p.use("brass", gold);
    if (crest === 1) for (const k of xe) p.slab([[0.6, 169], [3.2, 170], [6.4, 175.4], [9.4, 184], [12.2, 194], [16.8, 202.4], [14.6, 193], [15.8, 187.4], [12.0, 187.8], [10.0, 178], [6.8, 170.6], [2.6, 167.6]].map(([x, y]) => [k * x * 1.42, 169 + (y - 169) * 1.26]), 14.0, 0.8);
    if (crest === 1) p.ball(0, 171.4, 13.8, 3.6, 3.8, 1, 9, 4);
    if (crest === 2) p.slab([[0, 169.6], [7, 171.6], [13.4, 177], [17.4, 185.4], [18.4, 194.6], [14.8, 187], [9.6, 180], [4.4, 176.4], [0, 175.4], [-4.4, 176.4], [-9.6, 180], [-14.8, 187], [-18.4, 194.6], [-17.4, 185.4], [-13.4, 177], [-7, 171.6]], 14.0, 0.8);
    if (crest === 3) p.slab(Array.from({ length: 18 }, (_, i) => [8.2 * Math.sin(i / 18 * knTau), 181 + 8.2 * Math.cos(i / 18 * knTau)]), 13.6, 0.8), p.tube([[0, 169, 13], [0, 174, 13.6]], 0.8, { seg: 4 });
    if (crest === 4) { p.use("bone", 0x9b7a48); for (const k of xe) p.tube([[k * 7, 172, 8], [k * 13, 180, 9], [k * 15, 190, 8], [k * 12, 200, 6]], [1.4, 1.3, 1.0, 0.3], { seg: 5 }), p.tube([[k * 12.4, 179, 9], [k * 20, 184, 10], [k * 22.4, 191, 10]], [1.1, 0.8, 0.2], { seg: 5 }), p.tube([[k * 15, 189, 8], [k * 21, 196, 7], [k * 21, 201, 6]], [0.9, 0.6, 0.2], { seg: 4 }); }
    if (crest === 5) { p.use("lacquer", 0x15120f); for (const k of xe) p.tube([[k * 8, 171, 7], [k * 18, 178, 6], [k * 24, 190, 3], [k * 22, 204, 0]], [[2.4, 1.6], [2.4, 1.5], [1.8, 1.1], [0.4, 0.3]], { seg: 6 }); p.use("brass", gold), p.ball(0, 172, 13.4, 3.6, 3.6, 1, 9, 4); }
    if (mask) {
      p.use("lacquer", mask === 2 ? 0x1b1a1c : 0x5c1912), p.loft([[151.4, 3.6, 5.6, 2, 4.4], [154.6, 6.8, 7.6, 4, 2.6], [158.6, 8.4, 8.8, 6, 1.4], [162.6, 8.8, 9.0, 7, 0.9]], { arc: [-1.75, 1.75], seg: 11, thick: 0.4, fold: (th, t, y) => 0.4 * Math.sin(y * 1.9) * (Math.abs(Math.sin(th)) > 0.35 ? 1 : 0.2) }), p.tube([[0, 165, 9.2], [0, 161.4, 11.6]], [1, 1.7], { seg: 6 }), p.use("lacquer", 0x120806), p.ball(0, 157.3, 9.9, 3, 1.0, 0.8, 7, 3);
      p.use("hair", 0xb8ae98); for (const k of xe) p.tube([[0, 159.8, 11.0], [k * 3.6, 159, 10.2], [k * 7, 155.6, 8]], [0.6, 0.9, 0.2], { seg: 4 });
      p.on((x, y) => [2, 3, 0.7]).use("kozane", knPot.black, 1), p.loft([[142.6, 13.4, 14.4, 8, -0.6], [147, 11.4, 12.8, 8, 0], [152, 8.6, 10.4, 7, 0.8]], { arc: [-1.35, 1.35], seg: 9, thick: 0.6 });
    }
    p.on(4).use("linen", 1, 1), p.tube([[8, 162, 5.4], [5.6, 154, 7.4], [0, 151, 8.8], [-5.6, 154, 7.4], [-8, 162, 5.4]], 0.75, { seg: 4, cap: "" });
  }
  function knEboshi(p, hex = 0x17161a) { p.on(4).use("lacquer", hex), p.loft([[169, 9.6, 10.4, 11.2, 0], [174, 9.2, 10, 10.6, -0.4], [184, 6.4, 7.6, 8.4, -2.4], [193, 2.6, 5, 5.6, -5.4], [196, 0.6, 2.2, 2.4, -7]], { seg: 13, smooth: 2, cap: "t" }), p.use("linen", 1, 1), p.loft([[168.4, 9.9, 10.7, 11.5, 0], [170.6, 9.8, 10.6, 11.4, 0]], { seg: 13, thick: 0.4 }); }

  // ----- Weapons. Grip at the origin, along +y, edge towards +z. -----
  function knHaft(p, a, b, r = 1.35, hex = knPot.ash, n = 2) { r *= p.far ? 1.5 : 1.15, p.use("wood", hex), p.tube(Array.from({ length: n + 1 }, (_, i) => [0, knMix(a, b, i / n), 0]), [[r * 0.92, r * 1.1]], { seg: 6 }); }
  function knSocket(p, a, b, r = 1.7, hex = knPot.iron) { r *= p.far ? 1.4 : 1.12, p.use("steel", hex), p.tube([[0, a, 0], [0, b, 0]], [r, r * 0.8], { seg: 6 }); }
  function knButt(p, y) { p.use("steel", knPot.iron), p.tube([[0, y + 7, 0], [0, y, 0], [0, y - 6, 0]], [1.6, 1.5, 0.3], { seg: 5 }); }
  var knWeapon = {
    sword(p, c, { len = 78, w = 2.7, guard = 20, two = 0, hex = knPot.edge, trim = knPot.brass, wheel = 1 } = {}) {
      p.on(21).use("steel", hex);
      p.blade([[6, w, 0.62], [6 + len * 0.55, w * 0.86, 0.5], [6 + len * 0.90, w * 0.56, 0.36], [6 + len, 0.12, 0.1]]);
      p.far || (p.use("steel", 0xa2a8ae), p.box(0, 6 + len * 0.3, 0, 1.75, len * 0.5, w * 0.6));
      p.use(trim === knPot.brass || trim === knPot.gold ? "brass" : "steel", trim), p.tube([[0, 5.2, -guard / 2], [0, 5.6, -guard / 4], [0, 5.2, 0], [0, 5.6, guard / 4], [0, 5.2, guard / 2]], [[1.1, 1.2], [0.9, 0.9], [1.3, 1.3], [0.9, 0.9], [1.1, 1.2]], { seg: 5 });
      p.use("leather", knPot.dark), p.tube([[0, 5, 0], [0, -4 - two * 0.5, 0], [0, -7 - two, 0]], [[1.1, 1.5], [1.3, 1.7], [1.0, 1.3]], { seg: 6 });
      p.use(trim === knPot.brass || trim === knPot.gold ? "brass" : "steel", trim), wheel ? p.at(0, -9.6 - two, 0, 0, 0, 0, () => p.ball(0, 0, 0, 1.4, 3, 3, 9, 5)) : p.ball(0, -9 - two, 0, 2, 2.2, 2.2, 7, 5);
    },
    shortsword(p, c) { p.on(21).use("steel", knPot.edge), p.blade([[5, 2.9, 0.6], [30, 2.5, 0.55], [44, 3.0, 0.5], [57, 0.15, 0.1]]), p.use(c.rome ? "bone" : "steel", c.rome ? knPot.bone : knPot.iron), p.box(0, 4.2, 0, 2.6, 2.2, 9), p.use(c.rome ? "bone" : "leather", c.rome ? knPot.bone : knPot.dark), p.tube([[0, 3.4, 0], [0, -6.4, 0]], [[1.3, 1.5]], { seg: 6 }), p.use(c.rome ? "bone" : "steel", c.rome ? knPot.bone : knPot.iron), p.ball(0, -8.4, 0, 2.2, 2.6, 2.6, 8, 5); },
    saber(p, c) { p.on(21).use("steel", knPot.edge), p.blade([[5, 1.9, 0.6, 0], [30, 2.1, 0.55, -1.4], [55, 2.3, 0.5, -5], [72, 2.0, 0.4, -10], [82, 0.15, 0.1, -14.6]]), p.use("brass", knPot.brass), p.tube([[0, 4.6, -7], [0, 4.8, 0], [0, 4.6, 7]], [[1, 0.9], [1.3, 1.3], [1, 0.9]], { seg: 5 }), p.use("leather", knPot.dark), p.tube([[0, 4, 0], [0, -4, 0.4], [0, -8, 2.2]], [[1.2, 1.5], [1.2, 1.5], [1.5, 1.9]], { seg: 6 }); },
    knife(p) { p.on(21).use("steel", knPot.edge), p.blade([[4, 1.7, 0.5], [20, 1.6, 0.45], [31, 0.12, 0.1]]), p.use("leather", knPot.dark), p.tube([[0, 4, 0], [0, -6, 0]], [[1.2, 1.5]], { seg: 6 }), p.use("steel", knPot.iron), p.box(0, 4, 0, 2, 1.4, 5.4); },
    katana(p, c, { len = 72, long = 0, hex = knPot.edge } = {}) {
      p.on(21).use("steel", hex);
      const g = long ? 9 : 5, L = len, bow = L * 0.055;
      p.blade([[g, 1.65, 0.5, 0], [g + L * 0.33, 1.6, 0.48, -bow * 0.55], [g + L * 0.66, 1.5, 0.45, -bow * 1.5], [g + L * 0.93, 1.3, 0.38, -bow * 2.7], [g + L, 0.15, 0.1, -bow * 3.0 - 1]]);
      p.use("brass", knPot.gold), p.tube([[0, g - 0.6, 0], [0, g + 0.7, 0]], [[3.4, 4.0]], { seg: 9 }), p.use("linen", 1, 1), p.tube([[0, g - 1, 0], [0, -8 - long, 0.3], [0, -15 - long * 1.7, 1.0]], [[1.2, 1.6]], { seg: 6 });
      if (!p.far) for (let i = 0; i < 4 + (long ? 3 : 0); i++) p.use("leather", 0x17130f), p.ball(0, g - 4 - i * (long ? 5.6 : 4.4), 0, 1.45, 1.1, 1.1, 4, 3);
      p.use("brass", knPot.gold), p.tube([[0, -14 - long * 1.7, 0.9], [0, -17 - long * 1.7, 1.2]], [[1.5, 1.9], [1.3, 1.7]], { seg: 6 });
    },
    axe(p, c, { haft = 1, big = 1, beard = 0 } = {}) {
      p.on(21), knHaft(p, -15 * haft, 50 * haft, 1.4), knSocket(p, 43 * haft, 51 * haft, 2.1);
      p.use("steel", knPot.steel), p.at(0, 47 * haft, 0, 0, -Math.PI / 2, 0, () => p.scaled(big, big, 1, () => { p.slab(beard ? [[-3.4, 3.4], [2, 3], [9, 5.4], [15, 8.4], [17, 1], [15.4, -7], [11.4, -11.6], [9, -3.8], [2, -3], [-3.4, -3]] : [[-3.6, 3.2], [2, 2.6], [9, 6], [14.6, 9.6], [17.4, 3.4], [17.4, -3.4], [14.6, -9.6], [9, -6], [2, -2.6], [-3.6, -3.2]], 0, 1.5), p.use("steel", knPot.edge), p.slab(beard ? [[13.4, 7.9], [15.8, 9.2], [18, 1], [16.2, -7.8], [13.8, -9.6], [15.2, -6], [16, 1]] : [[13.4, 9], [15.2, 10.4], [18.4, 3.6], [18.4, -3.6], [15.2, -10.4], [13.4, -9], [16, -3.2], [16, 3.2]], 0, 0.8); }));
    },
    greataxe(p, c) {
      p.on(21), knHaft(p, -38, 92, 1.6), knSocket(p, 80, 93, 2.4);
      p.use("steel", knPot.steel), p.at(0, 86, 0, 0, -Math.PI / 2, 0, () => { p.slab([[-4, 4], [3, 3.4], [11, 9], [18, 16.4], [22.6, 6], [22.6, -6], [18, -16.4], [11, -9], [3, -3.4], [-4, -4]], 0, 1.6), p.use("steel", knPot.edge), p.slab([[17, 15.6], [19, 18], [24, 6.4], [24, -6.4], [19, -18], [17, -15.6], [21.4, -5.6], [21.4, 5.6]], 0, 0.8), p.use("steel", knPot.iron), p.slab([[-4, 2], [-11, 0.8], [-11, -0.8], [-4, -2]], 0, 1.6); });
      p.use("leather", knPot.dark), p.tube([[0, -20, 0], [0, 10, 0]], [[1.75, 1.95]], { seg: 6 });
    },
    mace(p, c) { p.on(21), knHaft(p, -14, 34, 1.3, knPot.oak), p.use("steel", knPot.steel), p.tube([[0, 33, 0], [0, 37, 0], [0, 49, 0], [0, 54, 0]], [1.6, 2.1, 2.1, 0.8], { seg: 8 }); for (let i = 0; i < 6; i++) p.at(0, 43, 0, 0, i * Math.PI / 3, 0, () => p.slab([[1, -6], [5, -3.4], [6.6, 0.6], [4.6, 4.4], [1, 6]], 0, 0.9)); p.use("leather", knPot.dark), p.tube([[0, -10, 0], [0, 6, 0]], 1.65, { seg: 6 }); },
    club(p, c) { p.on(21).use("wood", knPot.oak), p.tube([[0, -14, 0], [0, 10, 0], [0, 34, 0.5], [0, 50, 0], [0, 56, 0]], [1.5, 1.6, 2.7, 3.6, 2.2], { seg: 8 }), p.use("steel", knPot.iron); for (let i = 0; i < (p.far ? 0 : 9); i++) { const a = i * 2.4; p.tube([[Math.cos(a) * 2.6, 38 + i * 1.8, Math.sin(a) * 2.6], [Math.cos(a) * 5.4, 38.6 + i * 1.8, Math.sin(a) * 5.4]], [0.7, 0.1], { seg: 4 }); } },
    maul(p, c, { iron = 0 } = {}) {
      p.on(21), knHaft(p, -42, 82, 1.75, knPot.oak);
      p.use(iron ? "steel" : "wood", iron ? knPot.iron : knPot.oak), p.at(0, 84, 0, Math.PI / 2, 0, 0, () => { p.tube([[0, -14.5, 0], [0, -8, 0], [0, 8, 0], [0, 14.5, 0]], [[7.2, 7.2], [7.9, 7.9], [7.9, 7.9], [7.2, 7.2]], { seg: 9 }), p.use("steel", knPot.iron); for (const y of [-12, 0, 12]) p.tube([[0, y - 1.7, 0], [0, y + 1.7, 0]], y ? 8.1 : 8.6, { seg: 9 }); });
      p.use("steel", knPot.iron), p.tube([[0, 90, 0], [0, 103, 0]], [1.6, 0.2], { seg: 5 }), p.use("leather", knPot.dark), p.tube([[0, -18, 0], [0, 12, 0]], [[1.95, 2.1]], { seg: 6 });
    },
    kanabo(p, c) { p.on(21).use("wood", 0x2c1d15), p.tube([[0, -34, 0], [0, 20, 0], [0, 50, 0], [0, 92, 0], [0, 95, 0]], [1.8, 2.1, 3.6, 5.2, 3], { seg: 8 }), p.use("steel", knPot.iron); for (const y of [40, 62, 92]) p.tube([[0, y - 1.4, 0], [0, y + 1.4, 0]], y > 80 ? 5.7 : y > 50 ? 4.7 : 3.7, { seg: 8 }); if (!p.far) for (let i = 0; i < 18; i++) { const a = i * 2.1, y = 46 + (i % 6) * 8, r = 3.6 + (y - 50) * 0.036; p.ball(Math.cos(a) * r, y, Math.sin(a) * r, 1.2, 1.2, 1.2, 4, 3); } p.use("linen", 1, 1), p.tube([[0, -28, 0], [0, 6, 0]], 2.2, { seg: 6 }); },
    spear(p, c, { a = -92, b = 112, leaf = 1, pennon = 0, hex = knPot.ash, yari = 0, realm = 0 } = {}) {
      p.on(21), knHaft(p, a, b, 1.35, hex), knButt(p, a);
      if (yari) p.use("lacquer", 0x2a1512), p.tube([[0, b - 34, 0], [0, b, 0]], 1.55, { seg: 6 }), p.use("steel", knPot.edge), p.blade([[b, 1.5, 0.8], [b + 24, 1.3, 0.7], [b + 31, 0.1, 0.1]]);
      else knSocket(p, b - 5, b + 4, 1.9), p.use("steel", knPot.edge), p.blade([[b + 2, 1.1, 0.8], [b + 9, 3.5 * leaf, 0.7], [b + 20, 2.3 * leaf, 0.5], [b + 31, 0.1, 0.1]]);
      pennon && knPennon(p, b - 8, pennon, realm);
    },
    pike(p, c, { yari = 0 } = {}) { p.on(21), knHaft(p, -118, 222, 1.4, yari ? 0x4a1c14 : knPot.ash, 5), knButt(p, -118), p.use("steel", knPot.iron), p.tube([[0, 196, 0], [0, 226, 0]], 1.65, { seg: 5 }), p.use("steel", knPot.edge), p.blade([[224, 1.0, 0.8], [231, 2.4, 0.7], [248, 0.1, 0.1]]); },
    javelin(p) { p.on(21), knHaft(p, -52, 58, 1.05), p.use("steel", knPot.edge), p.blade([[57, 0.8, 0.6], [62, 1.9, 0.5], [76, 0.1, 0.1]]); },
    dart(p) { p.on(21), knHaft(p, -38, 44, 1.0), p.use("steel", knPot.edge), p.blade([[43, 0.8, 0.6], [49, 1.8, 0.5], [60, 0.1, 0.1]]), p.use("plume", 1, 1); for (const b of [0, 1, 2]) p.at(0, -32, 0, 0, b * 2.09, 0, () => p.slab([[0, -8], [3.6, -5], [3.6, 5], [0, 8]], 0, 0.4)); },
    halberd(p, c) {
      p.on(21), knHaft(p, -100, 98, 1.5), knButt(p, -100), p.use("steel", knPot.iron), p.box(0, 78, 0, 3.4, 34, 1.4), p.use("steel", knPot.steel);
      p.at(0, 98, 0, 0, -Math.PI / 2, 0, () => { p.slab([[-2, 9], [3, 8], [13, 14], [19, 11.4], [20.4, 0], [16.4, -13.6], [9.6, -7.4], [3, -7], [-2, -9]], 0, 1.7), p.use("steel", knPot.edge), p.slab([[12.6, 13.4], [19.6, 13], [22, 0], [17, -15.6], [15.2, -12], [19, 0], [17.4, 10.6]], 0, 0.8), p.use("steel", knPot.steel), p.slab([[-1.4, 4], [-9, 2.4], [-16.4, -4.4], [-9, -2.4], [-1.4, -4]], 0, 1.6); });
      p.use("steel", knPot.edge), p.blade([[105, 1.6, 1.1], [116, 1.7, 0.9], [139, 0.1, 0.1]]);
    },
    bill(p, c) { p.on(21), knHaft(p, -98, 96, 1.5), knButt(p, -98), knSocket(p, 88, 98, 2), p.use("steel", knPot.steel), p.at(0, 96, 0, 0, -Math.PI / 2, 0, () => { p.slab([[-2.4, 0], [3.4, 0], [5, 14], [12, 17], [18, 11.4], [20, 18], [14, 25], [6, 24], [3, 27], [-2.4, 24]], 0, 1.5), p.slab([[-2, 12], [-11, 15], [-2, 17.6]], 0, 1.4); }), p.use("steel", knPot.edge), p.blade([[118, 1.5, 0.9], [142, 0.1, 0.1]]); },
    glaive(p, c, { japan = 0, long = 0 /* so much longer the shaft, a third of it behind the hands */ } = {}) {
      if (long) return p.on(21), p.at(0, long * 0.7, 0, 0, 0, 0, () => knWeapon.glaive(p, c, { japan })), p.on(21).use("lacquer", 0x35110d), p.tube([[0, -94 - long * 0.3, 0], [0, -80 + long * 0.7, 0]], 1.5, { seg: 6 }), knButt(p, -88 - long * 0.3);
      p.on(21), knHaft(p, -88, 84, 1.45, japan ? 0x35110d : knPot.ash), knButt(p, -88), p.use(japan ? "brass" : "steel", japan ? knPot.gold : knPot.iron), p.tube([[0, 74, 0], [0, 86, 0]], [2, 1.8], { seg: 7 });
      japan && (p.use("linen", 1, 1), p.tube([[0, 48, 0], [0, 73, 0]], 1.75, { seg: 6 }), p.use("brass", knPot.gold), p.tube([[0, 85, 0], [0, 86.6, 0]], [[3.2, 3.8]], { seg: 8 }));
      p.use("steel", knPot.edge), p.blade([[86, 2.0, 0.7, 0], [104, 2.5, 0.65, 0.6], [122, 3.0, 0.55, -1.6], [134, 2.2, 0.4, -6], [142, 0.15, 0.1, -11]]);
      c.team !== undefined && !japan && knTassel(p, 80);
    },
    lance(p, c, { pennon = 1, stripe = 1, realm = 0 } = {}) {
      p.on(21), knHaft(p, -58, 196, 1.7, knPot.ash, 4);
      if (stripe) { p.use("painted", 1, 1); for (let i = 0; i < 6; i++) p.use(i % 2 ? "linen" : "wool", i % 2 ? knPot.cream : 1, i % 2 ? 0 : 1), p.tube([[0, 26 + i * 25, 0], [0, 51 + i * 25, 0]], 1.9, { seg: 6, cap: "" }); }
      p.use("steel", knPot.steel), p.tube([[0, 7, 0], [0, 11, 0], [0, 25, 0]], [7.6, 6.4, 1.9], { seg: 10 }), p.use("leather", knPot.dark), p.tube([[0, -14, 0], [0, 8, 0]], 2, { seg: 6 }), knSocket(p, 190, 200, 2.1), p.use("steel", knPot.edge), p.blade([[199, 1.4, 1.1], [205, 2.8, 0.9], [221, 0.1, 0.1]]);
      pennon && knPennon(p, 186, pennon, realm);
    },
    sunlance(p, c) { knWeapon.lance(p, c, { pennon: 2 }), p.on(21).use("gild", knPot.gold), p.at(0, 200, 0, 0, Math.PI / 2, 0, () => p.slab(Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 4.4 : 9.4, a = i / 16 * knTau; return [Math.sin(a) * r, Math.cos(a) * r]; }), 0, 1.2)); },
    staff(p, c, { a = -92, b = 62, crook = 0, cross = 0, beads = 0, ring = 0 } = {}) {
      p.on(21).use("wood", knPot.oak), p.tube([[0, a, 0], [0, -20, 0.5], [0, 30, -0.4], [0, b, 0.4]], [1.5, 1.6, 1.6, 2.1], { seg: 6 });
      if (crook) p.use("gild", knPot.gold), p.tube([[0, b, 0], [0, b + 14, 0], [0, b + 23, 5], [0, b + 22, 13], [0, b + 14, 15], [0, b + 10, 10], [0, b + 14, 7]], [1.7, 1.6, 1.6, 1.5, 1.3, 1.1, 0.7], { seg: 6 }), p.ball(0, b, 0, 3, 3, 3, 8, 5);
      if (cross) p.use("gild", knPot.gold), p.box(0, b + 9, 0, 1.6, 20, 2.4), p.box(0, b + 11, 0, 1.6, 2.4, 13);
      if (ring) p.use("brass", knPot.gold), p.tube(Array.from({ length: 13 }, (_, i) => [Math.sin(i / 12 * knTau) * 0.1, b + 9 + Math.cos(i / 12 * knTau) * 8, Math.sin(i / 12 * knTau) * 6.4]), 0.8, { seg: 5, cap: "" });
    },
    baton(p) { p.on(21).use("gild", knPot.gold), p.tube([[0, -14, 0], [0, 34, 0]], [1.5, 1.7], { seg: 7 }), p.ball(0, 36, 0, 3, 3, 3, 8, 5), p.ball(0, -15, 0, 2.2, 2.2, 2.2, 7, 5), p.use("wool", 1, 1), p.tube([[0, -5, 0], [0, 9, 0]], 1.9, { seg: 7 }); },
    // The war fan of a Japanese general
    gunbai(p) { p.on(21), p.use("lacquer", 0x2a1512), p.tube([[0, -14, 0], [0, 34, 0]], [[1.2, 1.2]], { seg: 6 }), p.at(0, 20, 0, 0, Math.PI / 2, 0, () => { p.use("lacquer", knPot.urushi), p.slab([[-3, -10], [-10, -7], [-12, 2], [-8, 9], [-10, 17], [-6, 23], [0, 21], [6, 23], [10, 17], [8, 9], [12, 2], [10, -7], [3, -10]], 0, 1.2), p.use("brass", knPot.gold), p.slab(Array.from({ length: 14 }, (_, i) => [5 * Math.sin(i / 14 * knTau), 6 + 5 * Math.cos(i / 14 * knTau)]), 0, 1.8); }); },
    tool(p, c, v) {
      p.on(21), knHaft(p, -30, 48, 1.5, knPot.ash), p.use("steel", knPot.iron);
      if (v === 1) p.tube([[0, 47, -17], [0, 50, -6], [0, 50.4, 0], [0, 50, 6], [0, 47, 17]], [[0.5, 0.5], [1.7, 1.5], [2.2, 2], [1.7, 1.5], [0.5, 0.5]], { seg: 6 });
      else if (v === 2) p.box(0, 48, 2, 7, 7, 13); else if (v === 3) p.tube([[0, 48, 0], [0, 47, 8], [0, 40, 16]], [[4, 0.8], [6, 0.8], [6.4, 0.5]], { seg: 5 });
      else p.at(0, 45, 0, 0, -Math.PI / 2, 0, () => p.slab([[-3.4, 3], [2, 2.6], [8, 5], [12, 7], [13.4, 0], [12, -7], [8, -4.6], [2, -2.6], [-3.4, -3]], 0, 1.8));
    },
    goad(p) { p.on(21), knHaft(p, -60, 74, 1.4), p.use("brass", knPot.gold), p.blade([[73, 1.2, 0.9], [90, 0.1, 0.1]]), p.tube([[0, 72, 0], [0, 78, 6], [0, 73, 10]], [1.3, 1.1, 0.2], { seg: 5 }); },
  };
  function knTassel(p, y) { p.use("plume", 1, 1), p.with({ flutter: 0.03 }, () => p.loft([[y - 11, 3.4, 3.4], [y - 5, 3.0, 3.0], [y, 1.8, 1.8]], { seg: 7, fold: (th) => Math.sin(th * 7) * 0.4 })); }
  function knPennon(p, y, kind = 1, realm = 0) {
    // Swallow-tailed, flying back from the shaft on its own bone
    p.with({ mat: knMat.arms, dye: 1, col: [1, 1, 1], uvs: 1, bone: [24, 24, 0] }, () => p.hang(4, () => p.grid(p.far ? 6 : 12, p.far ? 2 : 4, (s, t, o) => { const L = kind === 2 ? 66 : 54, H = kind === 2 ? 30 : 24, v = t * 2 - 1; o.z = -1 - s * L * (0.66 + 0.34 * Math.pow(Math.abs(v), 0.8)), o.y = y - H / 2 + v * H / 2 * (1 - 0.28 * s), o.x = Math.sin(s * 6) * 1.2 * s, o.flutter = 0.20 * s, o.u = (2 + 0.04 + 0.92 * s) / 4, o.v = (realm + 0.96 - 0.92 * t) / 8; })));
  }

  // ----- Shields. The hand is at the origin, the face stands 5 cm in front. -----
  // width(t) gives half the width at height t (0 foot, 1 top)
  function knShieldPlate(p, { h, up, width, curve = 0.012, realm = 0, picture = 0, rim = "leather", rimHex = knPot.dark, keep = 1, z = 6, back = ["wood", knPot.ash, 0] }) {
    const nu = p.far ? 4 : 8, nv = p.far ? 5 : 10, W = Math.max(...Array.from({ length: 20 }, (_, i) => width(i / 19))), spot = (s, t, o) => { const w = width(t), x = (s * 2 - 1) * w; o.x = x, o.y = up - h * (1 - t), o.z = z - curve * x * x; };
    p.on(22).with({ mat: knMat.painted, col: [keep, keep, keep], dye: 1 }, () => p.grid(nu, nv, (s, t, o) => { spot(s, t, o), o.u = (picture + 0.5 + o.x / W * 0.47) / 4, o.v = (realm + 0.98 - 0.96 * t) / 8; }, { thick: 1.6, back }));
    if (rim) { p.use(rim, rimHex); const line = [], o = {}; for (let i = 0; i <= 8; i++) spot(1, i / 8, o), line.push([o.x, o.y, o.z - 0.8]); for (let i = 1; i < 6; i++) spot(1 - i / 6, 1, o), line.push([o.x, o.y, o.z - 0.8]); for (let i = 8; i >= 0; i--) spot(0, i / 8, o), line.push([o.x, o.y, o.z - 0.8]); line.push([0, up - h, z - 0.8]); p.tube(line, [[1.25, 1.5]], { seg: 5, up: [0, 0, 1], cap: "" }); }
  }
  // Shields on straps hang on the whole forearm: their middle lies behind the wrist, not on the fist
  var knStrapAt = [7.4, -5.6, 6.6], knStrapLow = { kite: 7, tower: 7, jade: 7, scutum: 7, pavise: 7, heater: 3, rodela: 0, round: 0, buckler: 0 }, knStrapped = (c, kind = c.shield) => c.horse || ["kite", "heater", "rodela", "jade", "tower"].includes(kind) ? 1 : 0;
  // What holds it: a bar for the fist behind the boss, or a strap round the forearm and one in the fist. Seen from near only.
  function knHolds(p, strapped) {
    if (p.far) return;
    p.on(22);
    if (!strapped) { p.use("wood", knPot.oak), p.tube([[0, -17, 7.4], [0, -8.5, 0.6], [0, 0, 0], [0, 8.5, 0.6], [0, 17, 7.4]], [[1.2, 1.2], [1.3, 1.3], [1.5, 1.5], [1.3, 1.3], [1.2, 1.2]], { seg: 6 }); return; }
    p.use("leather", knPot.leather);
    p.tube([[-7, -3.8, 10], [-5.6, -2.1, 1], [-2.3, 1.9, -1], [1, 5.9, 1], [2.4, 7.6, 10]], [[1.1, 0.5]], { seg: 5, up: [0, 0, 1] });
    p.tube(Array.from({ length: 11 }, (_, i) => { const a = -2 + i * 0.4, r = 4.7, s = i % 10 ? Math.sin(a) : Math.sign(a); return [6.2 + s * 0.64 * r, -5.1 + s * 0.77 * r, i % 10 ? -0.4 - Math.cos(a) * r * 0.88 : 10]; }), [[1.6, 0.3]], { seg: 4, up: [0.77, -0.64, 0], cap: "" });
  }
  var knShield = {
    kite(p, c, r) { knShieldPlate(p, { h: 88, up: 32, width: (t) => 25 * Math.pow(Math.max(0, Math.sin(Math.min(1, t * 1.24 + 0.02) * Math.PI * 0.5)), 0.86) * (t > 0.8 ? 1 - (t - 0.8) ** 2 * 7.5 : 1) + 0.4, curve: 0.009, realm: r }); knBoss(p, 5); },
    heater(p, c, r) { knShieldPlate(p, { h: 64, up: 28, width: (t) => 25 * Math.pow(Math.max(0, Math.sin(Math.min(1, t * 1.5 + 0.02) * Math.PI * 0.5)), 0.8) + 0.4, curve: 0.008, realm: r, rim: "steel", rimHex: knPot.iron }); },
    tower(p, c, r) { knShieldPlate(p, { h: 98, up: 38, width: (t) => 27 * (t < 0.12 ? 0.82 + t * 1.5 : 1) * (t > 0.88 ? 1 - (t - 0.88) * 2.2 : 1), curve: 0.0085, realm: r, rim: "steel", rimHex: knPot.iron }), p.use("steel", knPot.steel), p.on(22), p.tube([[0, -57, 6.6], [0, -8, 7.6], [0, 35, 6.6]], [[2.6, 1.3], [3.4, 1.6], [2.6, 1.3]], { seg: 5, up: [0, 0, 1] }); },
    pavise(p, c, r) { knShieldPlate(p, { h: 118, up: 58, width: (t) => 31 * (t > 0.9 ? 1 - (t - 0.9) * 1.8 : 1), curve: 0.004, realm: r, picture: 0, rim: "leather" }), p.on(22).with({ mat: knMat.painted, col: [0.9, 0.9, 0.9], dye: 1 }, () => p.grid(3, 2, (s, t, o) => { o.x = (s * 2 - 1) * 6, o.y = -58 + t * 114, o.z = 6.5 + (1 - (s * 2 - 1) ** 4) * 4, o.u = (0.5 + (s - 0.5) * 0.18) / 4, o.v = (r + 0.98 - 0.96 * t) / 8; })); },
    scutum(p, c, r) { knShieldPlate(p, { h: 104, up: 44, width: () => 33, curve: 0.0135, realm: r, rim: "brass", rimHex: knPot.brass, z: 10 }), knBoss(p, 9.6, 9, knPot.brass); },
    jade(p, c, r) { knShieldPlate(p, { h: 92, up: 42, width: (t) => 25 * (0.86 + 0.14 * Math.sin(t * Math.PI)), curve: 0.008, realm: r, rim: "brass", rimHex: knPot.brass }); },
    round(p, c, r, { R = 33, boss = 1, hex = knPot.iron, rim = 0, rimHex = 0 } = {}) {
      p.on(22).with({ mat: knMat.painted, col: [1, 1, 1], dye: 1 }, () => p.grid(p.far ? 12 : 22, p.far ? 2 : 4, (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t); o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 9.5 - 5 * q * q, o.u = (0.5 + Math.cos(a) * q * 0.48) / 4, o.v = (r + 0.5 - Math.sin(a) * q * 0.48) / 8; }, { thick: 1.4, back: ["wood", knPot.ash, 0], flip: true }));
      p.use(rim || "leather", rimHex || knPot.dark), p.tube(Array.from({ length: p.far ? 13 : 25 }, (_, i, a) => { const q = i / (p.far ? 12 : 24) * knTau; return [Math.cos(q) * R, Math.sin(q) * R, 4]; }), [[1.4, 1.7]], { seg: 5, cap: "", up: [0, 0, 1] });
      boss && knBoss(p, 9, R > 30 ? 8.5 : 5.6, hex);
      if (!p.far) p.use("steel", knPot.iron), Array.from({ length: 10 }, (_, i) => { const a = i / 10 * knTau; p.ball(Math.cos(a) * R * 0.86, Math.sin(a) * R * 0.86, 6.2, 0.9, 0.9, 0.7, 5, 3); });
    },
    buckler(p, c, r) { p.on(22).use("steel", knPot.steel), p.grid(p.far ? 10 : 18, 3, (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t), R = 16.5; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 7.4 - 2.6 * q * q; }, { thick: 0.8, flip: true }), p.use("wool", 1, 1), p.grid(p.far ? 10 : 18, 1, (s, t, o) => { const a = -s * knTau, q = 0.88 - 0.26 * t, R = 16.5; o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 8.0 - 2.6 * q * q; }, { flip: true }), knBoss(p, 7.4, 5.4, knPot.iron); },
    rodela(p, c, r) { knShield.round(p, c, r, { R: 27, rim: "steel", rimHex: knPot.steel, boss: 1, hex: knPot.brass }); },
  };
  function knBoss(p, z, R = 6, hex = knPot.iron) { p.on(22).use(hex === knPot.brass ? "brass" : "steel", hex), p.grid(p.far ? 8 : 12, 3, (s, t, o) => { const a = -s * knTau, b = t * Math.PI / 2, r = R * Math.cos(b) * (t < 0.01 ? 1.35 : 1); o.x = Math.cos(a) * r, o.y = Math.sin(a) * r, o.z = z - 1.4 + Math.sin(b) * R * 0.8; }, { flip: true }); }

  // ----- Bows, crossbows, guns -----
  // The stave stands on "off"; the string runs to the nock bone, which carries the arrow along +z.
  var knBrace = 13, knBowGive = 0.26;
  function knBow(p, kind) {
    const T = kind === "longbow" ? { u: 92, d: 88, b: 15, r: 1.55, re: 0, hex: 0x8a5a2c } : kind === "yumi" ? { u: 128, d: 82, b: 22, r: 1.4, re: 7, hex: 0x1c1512 } : kind === "recurve" ? { u: 57, d: 56, b: 31, r: 1.7, re: 16, hex: 0x5a3a20 } : { u: 70, d: 68, b: 15, r: 1.5, re: 0, hex: 0x7a4f2a };
    // The limbs hang on the string bone with a share that grows towards the tips, so they bend when the string comes back.
    // At rest that bone already stands knBrace behind the grip: the drawing leaves room for it.
    const give = (y) => { const q = Math.abs(y) / (y < 0 ? T.d : T.u); return knClamp(q) ** 2 * knBowGive; };
    p.on((x, y) => [22, 23, give(y)]);
    const L = [], R = [], at = (y, len) => { const q = Math.abs(y) / len; return [0, y, 2 - T.b * q * q + T.re * Math.pow(q, 6) + knBrace * give(y)]; };
    for (let i = -7; i <= 7; i++) { const y = i < 0 ? i / 7 * T.d : i / 7 * T.u, q = Math.abs(i) / 7; L.push(at(y, i < 0 ? T.d : T.u)), R.push([T.r * (1.12 - q * 0.6), T.r * (1.2 - q * 0.65)]); }
    p.use(kind === "yumi" ? "lacquer" : "wood", T.hex), p.tube(L, R, { seg: 6, up: [0, 0, 1] });
    p.use("leather", knPot.dark), p.tube([[0, -7, 1.9], [0, 7, 1.9]], [[1.9, 2.1]], { seg: 6 });
    if (kind === "yumi") { p.use("straw", 0xc9a35a); for (const y of [-55, -30, 28, 55, 82, 106]) { const q = at(y, y < 0 ? T.d : T.u); p.tube([[0, y - 2, q[2] + 0.1], [0, y + 2, q[2]]], 1.75, { seg: 5, cap: "" }); } }
    // String: ends ride the stave, middle rides the nock
    const top = L[14], low = L[0], a = p.P.length / 3, w = 0.38 + 1.25 * (p.bold || 0);
    p.group++, p.use("linen", 0xf2ead4);
    const ring = (pt, bone) => { p.on(...bone); const s = p.P.length / 3; for (const [x, z] of [[w, 0], [-0.6 * w, 0.9 * w], [-0.6 * w, -0.9 * w]]) p.vert(pt[0] + x, pt[1], pt[2] + z, 0, pt[1]); return s; }, tip = [22, 23, knBowGive];
    const A = ring(low, tip), B = ring([0, -1.4, 0], [23]), C = ring([0, 1.4, 0], [23]), D = ring(top, tip);
    for (const [m, n] of [[A, B], [B, C], [C, D]]) for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; p.I.push(m + i, n + i, n + j, m + i, n + j, m + j); }
    return a;
  }
  function knArrow(p, len = 76, feathers = knPot.white, dye = 0, heavy = 0) {
    p.on(24), p.at(0, 0, 0, Math.PI / 2, 0, 0, () => { p.use("wood", knPot.ash), p.tube([[0, 0, 0], [0, len, 0]], 0.62, { seg: 4 }), p.use("steel", knPot.iron), p.blade([[len, heavy ? 1.6 : 0.9, 0.7], [len + 8, 0.1, 0.1]]), p.use("plume", dye ? 1 : feathers, dye); for (const b of [0, 1, 2]) p.at(0, 8, 0, 0, b * 2.09, 0, () => p.slab([[0, -5], [2.4, -4], [2.0, 4], [0, 7]], 0, 0.35)); });
  }
  // Stock along +y, prod across x, the bolt lies on +z
  function knCrossbow(p, { heavy = 0, repeater = 0 } = {}) {
    p.on(21).use("wood", knPot.oak), p.tube([[0, -40, -1.4], [0, -16, -0.4], [0, 14, 0], [0, 44, 0]], [[2.1, 3.6], [2.0, 2.9], [2.2, 2.6], [1.9, 2.1]], { seg: 6, up: [0, 0, 1] });
    const w = heavy ? 41 : 36; p.use(heavy ? "steel" : "wood", heavy ? knPot.iron : 0x4c331e), p.tube([[-w, 26, 0.6], [-w * 0.72, 36, 0.6], [-w * 0.34, 41.4, 0.6], [0, 42.8, 0.6], [w * 0.34, 41.4, 0.6], [w * 0.72, 36, 0.6], [w, 26, 0.6]], [[1.0, 0.9], [1.5, 1.4], [1.9, 1.9], [2.1, 2.2], [1.9, 1.9], [1.5, 1.4], [1.0, 0.9]], { seg: 5, up: [0, 0, 1] });
    p.use("steel", knPot.iron), p.tube([[-3.6, 44, 0], [-3.6, 53, 0], [3.6, 53, 0], [3.6, 44, 0]], 0.7, { seg: 4 }), p.tube([[0, -4, -2.6], [0, -13, -6]], [[0.7, 0.7]], { seg: 4 }), p.use("linen", knPot.rope), p.tube([[0, 40, 0.4], [0, 45.5, 0.4]], [[3.0, 3.0]], { seg: 6 });
    // string, drawn back to the nut on the nock bone
    p.group++, p.use("linen", 0xf2ead4);
    const ring = (pt, bone) => { p.on(bone); const s = p.P.length / 3; for (const [y, z] of [[0.35, 0], [-0.2, 0.3], [-0.2, -0.3]]) p.vert(pt[0], pt[1] + y, pt[2] + z, pt[0], 0); return s; }, A = ring([-w, 26, 1.6], 21), B = ring([0, 0, 0], 23), C = ring([w, 26, 1.6], 21);
    for (const [m, n] of [[A, B], [B, C]]) for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; p.I.push(m + i, n + j, n + i, m + i, m + j, n + j); }
    if (heavy) p.on(21).use("steel", knPot.steel), p.at(0, -36, 0, 0, 0, 0, () => { p.box(0, 0, 0, 8, 7, 7), p.tube([[-9, 0, 3], [9, 0, 3]], 0.9, { seg: 4 }); });
    if (repeater) p.on(21).use("wood", 0x3c1f16), p.box(0, 16, 6, 5, 34, 9), p.use("wool", 1, 1), p.box(0, 16, 10.8, 5.4, 26, 0.8);
  }
  function knBolt(p) { p.on(24), p.at(0, 0, 0, 0, 0, 0, () => { p.use("wood", knPot.ash), p.tube([[0, 0, 0.8], [0, 34, 0.8]], 0.8, { seg: 4 }), p.use("steel", knPot.iron), p.blade([[33, 1.2, 0.9], [41, 0.1, 0.1]]), p.use("plume", 1, 1), p.box(0, 5, 1.2, 4.6, 8, 0.4); }); }
  function knGun(p, { short = 0, japan = 0 } = {}) {
    const a = short ? 52 : japan ? 86 : 80;
    p.on(21).use("wood", japan ? 0x3a1a12 : knPot.oak), p.tube(japan ? [[0, -20, -6], [0, -13, -2.6], [0, 0, 0], [0, a * 0.9, 0.4]] : [[0, -38, -7], [0, -20, -3.6], [0, -4, 0], [0, a * 0.86, 0.3]], japan ? [[1.8, 3.4], [1.9, 2.5], [2, 2.3], [1.7, 1.7]] : [[2.4, 5], [2.2, 3.6], [2, 2.5], [1.6, 1.7]], { seg: 6, up: [0, 0, 1] });
    p.use("steel", knPot.black), p.tube([[0, -2, 2.4], [0, 22, 2.4], [0, a, 2.4], [0, a, 2.4], [0, a + 3, 2.4]], [2.1, 1.9, 1.5, 2.1, 2.0], { seg: 8 }), p.use("brass", knPot.brass); for (const y of [12, a * 0.45, a * 0.8]) p.tube([[0, y - 1, 1.6], [0, y + 1, 1.6]], [[2.5, 3]], { seg: 7, cap: "" });
    p.box(2.1, 1, 1.8, 1, 8, 3.4), p.tube([[2.6, 0, 2], [2.8, 4, 6.4], [2.4, 7, 5]], [0.6, 0.6, 0.4], { seg: 4 });
  }
  function knSling(p) { p.on(21).use("leather", knPot.tan), p.tube([[0, 0, 0], [0, -20, 1], [0, -40, 0], [0, -44, 0]], [[0.4, 0.4], [0.4, 0.4], [2.4, 1.2], [2.0, 1.2]], { seg: 5 }), p.tube([[0, 0, 0], [0.8, -20, -1], [0, -42, -0.8]], 0.4, { seg: 4 }), p.use("bone", knPot.flint), p.ball(0, -42, 0.6, 2.2, 2.4, 2.2, 6, 4); }
  function knFalcon(p) {
    p.on(22).use("plume", 0x5d5146), p.loft([[2, 2.4, 2.4, 3.6, -2], [7, 4.2, 4.4, 5, -1], [13, 4.4, 4.4, 4.6, 0], [17, 2.8, 2.9, 3, 0.8]], { seg: 9, smooth: 2 }), p.use("plume", 0xb9a686), p.ball(0, 10, 2.2, 3, 5, 2.6, 7, 5), p.use("plume", 0x43392f), p.ball(0, 19.4, 1.4, 2.8, 2.8, 3.2, 8, 5), p.use("bone", 0xc99b3a), p.tube([[0, 19, 4.2], [0, 18, 6]], [0.9, 0.2], { seg: 4 });
    p.use("plume", 0x4c4137); for (const k of xe) p.tube([[k * 4, 14, -1], [k * 4.8, 7, -3], [k * 3, -4, -6]], [[1, 2.6], [1.1, 3.2], [0.4, 0.8]], { seg: 5, up: [0, 0, 1] }); p.tube([[0, 3, -4], [0, -9, -8]], [[2, 0.6], [2.8, 0.4]], { seg: 4 });
  }
