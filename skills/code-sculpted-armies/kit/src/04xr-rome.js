  // ===== Rome: the legion. Polished iron and bronze over pale tunics, red-brown leather, and one strong field of the army's yellow in cloak, scarf, crest and shield =====
  // Weld on wool under a blue sky turns to butter: this tint keeps the yellow of the legion deep and golden
  var knSun = [1.18, 1.02, 0.28];
  // Leather strips over the kilt, brass on their ends. y0: where they start, len: how long
  // A point on a limb, off cm above it (see knLimb)
  function knOnLimb(k, leg, t, th, off) { return knLimbPoint(k, leg, t, th, off); }
  function knStrips(p, { hex = 0x6e3020, mat = "leather", y0 = 100, len = 26, r = 18.6, shoulders = 0, tips = 1, on = null, half = 0 } = {}) {
    if (half && p.far) return shoulders ? knStrips(p, { hex, mat, tips, shoulders, len: 0 }) : p;
    const n = p.far ? 12 : 17, w = p.far ? 3.3 : 2.7, long = tips === 2 ? 6 : 4, tip = () => tips === 2 ? p.use("wool", knSun, 1) : p.use("brass", knPot.brass);
    // on: { hem, off, flare } of the kilt under them; the strips then lie on it wherever it goes
    const at = on ? (x, z, y, more = 0) => { const q = on.off + more + on.flare * Math.pow(knClamp((106 - y) / (106 - on.hem)), 0.9) * (1 + 0.18 * Math.abs(x)); return [x * (16.4 + q), y, -0.4 + z * ((z > 0 ? 10.4 : 11.8) + q)]; } : (x, z, y, more = 0) => { const q = r + more + 5 * (y0 - y) / len; return [x * q, y, z * (q * 1.02 - 4.2)]; };
    p.on(knSkirtBone);
    if (len) for (let i = 0; i < n; i++) {
      const a = (i + half) / n * knTau, x = Math.sin(a), z = Math.cos(a);
      if (p.far) { const flat = (u, v, more) => p.grid(1, 1, (s, t, o) => { const [X, Y, Z] = at(x, z, knMix(v, u, t), more), e = (s - 0.5) * 2 * w; o.x = X + z * e, o.y = Y, o.z = Z - x * e; }); p.use(mat, hex), flat(y0, y0 - len, 0.4), tips === 2 && (tip(), flat(y0 - len + long, y0 - len - 0.6, 0.8)); continue; }
      p.use(mat, hex), p.tube([at(x, z, y0), at(x, z, y0 - len * 0.5), at(x, z, y0 - len)], [[w, 0.5]], { seg: 4, up: [x, 0, z] }), tips && (tip(), p.tube([at(x, z, y0 - len + long, 0.3), at(x, z, y0 - len - 0.6, 0.3)], [[w + 0.2, 0.8]], { seg: 4, up: [x, 0, z] }));
    }
    if (shoulders) for (const k of xe) for (let i = 0; i < (p.far ? 3 : 7); i++) {
      const a = k * (0.15 + i * (p.far ? 1.1 : 0.44)), up = [Math.sin(a), 0, Math.cos(a)], bone = knArmBone(k);
      if (p.far) { p.use(mat, hex), knLimb(p, k, false, 0.12, 0.70, 3.6, { seg: 2, step: 0.3, arc: [a - 0.36, a + 0.36] }); continue; }
      p.on(bone).use(mat, hex), p.tube([0.10, 0.40, 0.70].map((t) => knOnLimb(k, false, t, a, 3.7)), [[2.0, 0.5]], { seg: 4, up }), tips === 2 && (tip(), p.tube([0.58, 0.72].map((t) => knOnLimb(k, false, t, a, 4.0)), [[2.2, 0.7]], { seg: 4, up }));
    }
  }
  // Two woven stripes from the shoulders to the hem and a border below
  function knClavi(p, { hex = 1, dye = 1, hem = 58, off = 1.4, flare = 6, wide = 0.10, border = 1, mat = "damask" } = {}) {
    const w = [0, 0, 0, 0];
    p.use(mat, hex, dye).on(knSkirtBone);
    const c = knSewn(p, hem), rows = c ? c.Y.filter((y) => y < 149) : [], at = (a, y, o) => {
      if (c) return c.at(a, y, 0.75, o);
      const d = Math.max(0, 106 - y) / (106 - hem), sn = Math.sin(a), cs = Math.cos(a), S = (v) => y > 106 ? Math.sign(v) * Math.pow(Math.abs(v), 0.89) : v;
      knWaist(Math.max(y, 98), w); const r = off + 1.2 + flare * Math.pow(d, 0.9); return o.x = (w[0] + r) * S(sn), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs), o;
    }, sew = c ? c.lift : (fn) => fn();
    sew(() => { for (const b of [0, Math.PI]) for (const k of xe) p.grid(p.far ? 1 : 2, c ? rows.length - 1 : p.far ? 4 : 8, (s, t, o, i, j) => at(b + k * 0.42 + (s - 0.5) * 2 * wide, c ? rows[j] : knMix(hem + 1, 148, t), o)); });
    if (!border) return;
    if (c) sew(() => p.grid(c.cols, 1, (q, t, o) => at(c.A[0] + (c.A[1] - c.A[0]) * (q === 1 ? 0.99999 : q), hem + 2 + t * 5, o)));
    else knGirdle(p, hem + 3, hem + 7.6, off + flare + 0.8, { hem, belt: 106 });
  }
  // Open boots: the foot shows between straps of tan leather, laced up the bare shin
  function knSandals(p, skin, { hex = 0x7a4a28, high = 1.62 } = {}) {
    const foot = p.foot; knCobbler[8] = { len: 24.8, point: 0, curl: 0, sole: [1.7, 0x3a2414] };
    p.foot = 8; try { p.with({ dirt: 0.35 }, () => knFeet(p, p.far ? hex : skin, { high: 1.9, mat: p.far ? "leather" : "skin" })); } finally { p.foot = foot; }
    p.use("leather", hex); for (const k of xe) {
      if (p.far) { knLimb(p, k, true, high, 2.0, 1.4, { seg: 7, step: 0.3 }); continue; }
      knLimb(p, k, true, 1.87, 2.0, 1.9, { seg: 7, step: 0.16 });
      for (let i = 0; i < 3; i++) knLimb(p, k, true, high + i * 0.09, high + i * 0.09 + 0.03, 1.5, { seg: 7, step: 0.1 });
      p.on(knLegBone(k)); for (const a of [0, Math.PI]) p.tube([high - 0.02, 1.76, 1.9].map((t) => knOnLimb(k, true, t, a, 1.7)), [[0.8, 0.4]], { seg: 4, up: [0, 0, 1] });
      p.on(k > 0 ? knB.footL : knB.footR), p.at(k * 10.2, 0, 0, 0, k * 0.12, 0, () => {
        const over = (z, h, w) => p.tube([[-w, 1.4, z - 0.6], [-w * 0.86, h * 0.62, z], [0, h, z + 0.4], [w * 0.86, h * 0.62, z], [w, 1.4, z - 0.6]], [[0.45, 1.05]], { seg: 4, up: [0, 0, 1] });
        over(1.8, 9.2, 4.9), over(5.4, 7.5, 5.2), over(8.8, 6.0, 5.6), over(12, 4.8, 5.4), p.tube([[0, 10.8, 0.6], [0, 7.4, 6], [0, 4.6, 13]], [[0.9, 0.4]], { seg: 4 }), p.loft([[1.2, 4.3, 0.1, 9.4, 0.6], [6.4, 4.4, 0.1, 9.2, 0.6]], { arc: [1.5, knTau - 1.5], seg: 7, thick: 0.4 });
      });
    }
  }
  // The scarf of the legionary, knotted under the chin, its ends on the breastplate
  function knFocale(p, { hex = 1, dye = 1, off = 0 } = {}) {
    p.use("wool", hex, dye).on((x, y) => [2, 3, knSmooth(146, 156, y) * 0.8]);
    p.loft([[143.4, 11.2 + off, 13.6 + off, 11.6, -0.4], [147.6, 12.4 + off, 13.4 + off, 13.2, -0.6], [152.6, 11.0, 11.4, 12.6, -0.4], [156.4, 9.0, 9.4, 10.6, 0]], { seg: 17, smooth: 2, fold: (th, t) => (Math.sin(th * 7 + 1) * 0.55 + Math.sin(th * 3 + t * 5) * 0.4) * (1 - t * 0.6) - (Math.cos(th) > 0.8 ? 1.2 * (1 - t) : 0) });
    if (p.far) return p.on(2), p.tube([[0, 144, 14 + off], [0.6, 131, 17.6 + off]], [[2.4, 1.2], [3.2, 0.8]], { seg: 4 });
    p.on(2), p.ball(0, 143.6, 14.2 + off, 2.6, 2.3, 1.7, 8, 5); for (const k of xe) p.tube([[k * 0.8, 143, 14.6 + off], [k * 2.2, 137, 16.6 + off], [k * (3.0 + (k > 0)), 128.6 + k, 17.0 + off]], [[1.5, 0.8], [2.4, 0.6], [3.0, 0.45]], { seg: 6 });
  }
  // ----- Helmets -----
  // A brush of horsehair. Along the skull or across it, stiff as a broom, with a tail down the nape
  function knBristle(p, { cross = 0, h = 9.6, hex = knSun, dye = 1, tail = 1 } = {}) {
    const n = p.far ? 8 : 28, prof = p.far ? [[1.2, 0], [2.2, 0.92], [-2.2, 0.92], [-1.2, 0]] : [[1.1, 0], [1.9, 0.55], [2.3, 0.90], [0.5, 1.03], [-0.5, 1.03], [-2.3, 0.90], [-1.9, 0.55], [-1.1, 0]];
    const lay = () => p.grid(n, prof.length - 1, (s, t, o, i, j) => {
      const a = cross ? knMix(0.12, Math.PI - 0.12, s) : knMix(0.62, 3.40, s), [x, e] = prof[j], r = Math.sin(i * 12.99) * 43758.55, lock = p.far ? 0 : (r - Math.floor(r) - 0.5) * 2, hh = h * (cross ? 0.84 + 0.20 * Math.sin(Math.PI * s) : 0.70 + 0.38 * Math.sin(Math.PI * Math.min(1, s * 1.05))) * e * (1 + lock * 0.05 * (e > 0.95 ? 1 : 0));
      o.z = Math.cos(a) * ((cross ? 11.2 : 12.6) + hh) - 0.3, o.y = 169.8 + Math.sin(a) * (14.4 + hh), o.x = x * (0.85 + 0.25 * Math.sin(Math.PI * s)) , o.shade = (0.50 + 0.56 * e) * (1 + lock * 0.16);
    });
    p.on(25).use("plume", hex, dye), cross ? p.at(0, 0, 0, 0, Math.PI / 2, 0, lay) : lay();
    if (!cross && tail) p.tube([[0, 168, -14.6], [0, 161, -19.6], [0, 151, -21.4], [0, 141, -20]], [[2.3, 4.4], [2.8, 3.6], [2.4, 2.6], [0.5, 0.6]], { seg: 7 });
    p.on(4).use("brass", knPot.brass), p.far || cross || p.tube([[0, 177.4, 10.4], [0, 183.6, 4.6], [0, 184.8, -1], [0, 182, -7.4], [0, 176, -11.6]], [[1.5, 0.7]], { seg: 5, up: [1, 0, 0] });
  }
  // The helmet of the Gauls that the legion made its own: brow bar, ribbed nape, wide neck guard, ears cut free, great cheek plates
  function knGallic(p, { hex = 0xd3d8de, crest = 0, trim = knPot.brass, plumes = 0, mask = 0, bars = 1, cheek = 1 } = {}) {
    const metal = (hex >> 16) > (hex & 255) * 1.35 ? "brass" : "steel", tm = "brass";
    p.on(4).use(metal, hex), p.loft([[165, 10.4, 11.4, 12.4, 0], [169.4, 10.6, 11.7, 12.5, 0], [175, 9.6, 10.6, 11.4, -0.1], [179.8, 6.9, 7.7, 8.4, -0.2], [183, 3.0, 3.4, 3.7, -0.3], [183.9, 0.6, 0.7, 0.7, -0.3]], { seg: 18, smooth: 2, cap: "t" });
    // Neck guard, wide and low
    p.on((x, y) => [3, 4, 0.8]), p.loft([[156.2, 13.6, 9, 20.6, 0], [157.6, 13.0, 9, 18.6, 0], [161, 11.4, 9, 14, 0], [166, 10.6, 9, 12.6, 0]], { arc: [1.72, knTau - 1.72], seg: 12, thick: 0.6 });
    if (!p.far) p.use(tm, trim), p.tube(Array.from({ length: 11 }, (_, i) => { const a = 1.74 + i / 10 * (knTau - 3.48); return [Math.sin(a) * 13.7, 156.1, Math.cos(a) * 20.7]; }), [[0.55, 0.55]], { seg: 4, cap: "" }), [160.4, 163].forEach((y, i) => p.tube(Array.from({ length: 9 }, (_, j) => { const a = 2.0 + j / 8 * (knTau - 4), r = i ? 12.9 : 14.6; return [Math.sin(a) * (i ? 11 : 12), y, Math.cos(a) * r]; }), [[0.35, 0.5]], { seg: 4, cap: "" }));
    p.on(4).use(tm, trim), p.loft([[164.8, 10.9, 11.9, 12.9, 0], [167.0, 11.1, 12.1, 13, 0]], { seg: 18, thick: 0.4 }), p.tube([[-11.2, 168.4, 3.4], [-7.6, 168.6, 10.4], [0, 168.8, 14.4], [7.6, 168.6, 10.4], [11.2, 168.4, 3.4]], [[0.8, 1.2]], { seg: 4, up: [0, 1, 0] });
    if (!p.far) for (const k of xe) p.tube([[k * 1.4, 171.4, 11.9], [k * 4.6, 173.8, 10.6], [k * 8.0, 172.6, 7.6], [k * 9.8, 170.6, 4.2]], [[0.5, 0.45], [0.7, 0.5], [0.6, 0.45], [0.2, 0.2]], { seg: 4 }), p.ball(k * 10.9, 168.4, 1.6, 0.8, 1.6, 1.6, 7, 4);
    if (cheek && !mask) for (const k of xe) {
      const front = (t) => 0.44 + 0.34 * Math.exp(-(((t - 0.86) / 0.13) ** 2)) + 0.17 * Math.exp(-(((t - 0.36) / 0.10) ** 2)), plate = (s, t, o, up = 0) => { const a = knMix(front(t), 1.42 - 0.34 * (1 - t) ** 2, s), y = 149.6 + 16.6 * t - 1.6 * Math.sin(s * Math.PI) * (1 - t), r = 9.9 + up + 0.9 * Math.sin(Math.PI * s) * Math.sin(Math.PI * t); o.x = k * Math.sin(a) * (r - 0.4), o.y = y, o.z = Math.cos(a) * (r + 1.5) - 1.9 * (1 - t) * (1 - s); };
      p.on((x, y) => [3, 4, 0.55 + 0.45 * knStep(152, 163, y)]).use(metal, hex), p.grid(p.far ? 2 : 3, p.far ? 3 : 7, (s, t, o) => plate(s, t, o), { thick: 0.6, flip: k < 0 });
      if (!p.far) p.use(tm, trim), p.tube(Array.from({ length: 9 }, (_, i) => { const o = {}; return plate(0, i / 8, o, 0.4), [o.x, o.y, o.z]; }), [[0.5, 0.5]], { seg: 4, cap: "" }), p.ball(k * 9.2, 157.6, 5.8, 1.1, 1.1, 0.9, 6, 4);
    }
    // Two iron bars crossed on the skull: the smiths of Trajan added them against the falx
    if (bars && !crest && !p.far) p.use(tm, trim), p.tube([[0, 169, 12.4], [0, 175.6, 11.2], [0, 181, 7.4], [0, 184.6, 0], [0, 181, -8], [0, 175.6, -11.8], [0, 168, -13]], [[1.1, 0.45]], { seg: 4, up: [1, 0, 0], cap: "" }), p.tube([[-11.2, 168, 0], [-10.2, 175.4, 0], [-6.8, 180.6, 0], [0, 184.5, 0], [6.8, 180.6, 0], [10.2, 175.4, 0], [11.2, 168, 0]], [[0.45, 1.1]], { seg: 4, up: [0, 0, 1], cap: "" });
    if (!crest && !plumes) p.use(tm, trim), p.tube([[0, 184, -0.3], [0, 187.6, -0.3]], [1.5, 1.0], { seg: 6 });
    if (mask) knMaskVisor(p, mask);
    // Three tall feathers of the first line
    if (plumes) for (const [x, l] of [[0, 27], [-5.6, 22], [5.6, 22]]) { p.on(25).use("plume", knSun, 1), p.grid(2, p.far ? 3 : 7, (s, t, o) => { const w = 3.0 * Math.sin(Math.PI * Math.min(0.96, 0.10 + t * 0.86)); o.x = x * (0.8 + 0.7 * t) + (s - 0.5) * 2 * w, o.y = 181 - Math.abs(x) * 0.5 + l * t, o.z = -0.6 - 5 * t * t + (s === 0.5 ? 0.6 : 0), o.shade = 0.8 + 0.3 * t; }, { thick: 0.5 }), p.on(4).use("brass", trim), p.tube([[x * 0.8, 180 - Math.abs(x) * 0.6, -0.6], [x * 0.84, 185 - Math.abs(x) * 0.5, -0.6]], 1.2, { seg: 5 }); }
    crest && knBristle(p, { cross: crest === 2 });
  }
  // The silver face of the horsemen of the parade
  function knMaskVisor(p, hex = 0xe2e2de) {
    p.on(4).use(hex === knPot.gold ? "brass" : "steel", hex);
    p.grid(p.far ? 8 : 14, p.far ? 6 : 13, (s, t, o) => { const a = (s - 0.5) * 2.9, y = 148.6 + 19.4 * t, x = Math.sin(a), n = Math.exp(-((x * 10 / 1.6) ** 2)), jaw = 1 - 0.24 * (1 - t) ** 2.2; o.x = x * 9.9 * jaw, o.y = y - (1 - t) * (1 - Math.abs(x)) * 1.4, o.z = Math.cos(a) * 11.9 * (1 - 0.05 * (1 - t)) + n * (2.6 * Math.exp(-(((t - 0.47) / 0.13) ** 2)) + 1.4 * Math.exp(-(((t - 0.66) / 0.14) ** 2))) + 0.9 * Math.exp(-(((t - 0.25) / 0.055) ** 2)) * Math.exp(-((x * 10 / 3) ** 2)) - 0.9 * Math.exp(-(((t - 0.70) / 0.06) ** 2)) * Math.exp(-(((Math.abs(x) * 10 - 4) / 2.2) ** 2)) + 0.6 * Math.exp(-((t / 0.10) ** 2)) * Math.exp(-((x * 10 / 3) ** 2)); });
    p.use("steel", 0x0b0908); for (const k of xe) p.tube([[k * 2.2, 162.2, 12.0], [k * 4.2, 162.8, 11.4], [k * 6.2, 162.2, 10.0]], [[0.4, 0.5], [0.95, 0.5], [0.3, 0.4]], { seg: 5, up: [0, 0, 1] }); p.tube([[-2.2, 153.6, 12.2], [0, 153.4, 13.2], [2.2, 153.6, 12.2]], [[0.45, 0.4]], { seg: 4, up: [0, 0, 1] });
  }
  // The tall helm of the archers of Syria: plates in a frame, a spike, a cloth wound round it, mail on the neck
  function knEastHelm(p, { hex = 0xc9ced4, trim = knPot.brass, wound = 1, plume = 0 } = {}) {
    p.on(4).use("steel", hex), p.loft([[166.4, 10.3, 11.3, 11.9, 0], [172, 10.0, 11.0, 11.6, 0], [178, 7.9, 8.7, 9.2, 0], [184.6, 4.3, 4.8, 5.0, 0], [190.6, 1.4, 1.5, 1.5, 0]], { seg: 16, smooth: 2, cap: "t" });
    p.use("brass", trim), p.tube([[0, 189.6, 0], [0, 192, 0], [0, 197, 0]], [2.1, 1.4, 0.3], { seg: 7 });
    p.far || [0, 1, 2, 3].forEach((i) => { const a = i * Math.PI / 2 + Math.PI / 4, x = Math.sin(a), z = Math.cos(a); p.tube([[x * 10.8, 167, z * 11.8], [x * 10.3, 173, z * 11.2], [x * 7.6, 179.4, z * 8.3], [x * 4.2, 185.4, z * 4.6], [x * 1.4, 190.6, z * 1.4]], [[1.0, 0.45]], { seg: 4, up: [x, 0, z] }); });
    wound ? (p.use("linen", knSun, 1), p.loft([[164.6, 11.4, 12.4, 13, 0], [167, 12.8, 13.8, 14.4, 0], [169.8, 12.4, 13.4, 14, 0], [171.8, 10.8, 11.8, 12.4, 0]], { seg: 18, smooth: 2, fold: (th, t) => Math.sin(th * 6 + t * 9) * 0.5 }), p.on(knNeckBone), p.with({ flutter: 0.1 }, () => p.tube([[5, 168, -12.4], [7, 160, -16], [6.4, 148, -17.6]], [[2.0, 1.0], [3.0, 0.7], [3.4, 0.4]], { seg: 5 }))) : p.loft([[164.8, 10.8, 11.8, 12.4, 0], [168, 10.9, 11.9, 12.5, 0]], { seg: 16, thick: 0.5 });
  }
  // ----- Armour -----
  // Hoops of polished iron: breast and back plates, five bands round the body, bands over the shoulders, brass loops and a thong down the front
  function knLorica(p, { hex = 0xd3d8de, trim = knPot.brass, n = 5 } = {}) {
    const w = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.9);
    knCuirass(p, { hex, off: 2.3, ridge: 0, lo: 121, hi: 146 });
    for (let i = 0; i < n; i++) { const y0 = 96.4 + i * 5.7; p.use("steel", hex).on(knTorsoBone), p.grid(p.seg(20, 9), p.far ? 1 : 3, (s, t, o) => { const th = Math.PI + knTau * s, sn = Math.sin(th), cs = Math.cos(th), r = p.far ? 3.3 - t : 2.7 + 1.0 * Math.sin(Math.PI * Math.min(1, 0.30 + t * 0.70)) - 0.9 * t * t, y = y0 + t * 6.4; knWaist(Math.max(98, y), w), o.x = (w[0] + r) * S(sn), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs), o.shade = t < 0.1 ? 0.80 : t > 0.9 ? 0.52 : 1.04; }); }
    for (const k of xe) knHoops(p, k, { hex });
    if (p.far) return;
    p.on(knTorsoBone); for (let i = 0; i < n + 1; i++) { const y = 99.6 + i * 5.7, z = (knWaist(y, w), w[3] + w[1] + 3.7 + (i === n ? 1.4 : 0)); p.use("brass", trim), xe.forEach((k) => (p.ball(k * 2.6, y, z, 1.5, 1.1, 0.7, 7, 3), p.tube([[k * 1.6, y - 1.2, z], [k * 0.9, y, z + 0.9], [k * 1.6, y + 1.2, z]], 0.35, { seg: 4 }))), p.use("leather", 0x5a2c1a), p.tube([[-1.2, y, z + 0.4], [1.2, y, z + 0.4]], [[0.5, 0.35]], { seg: 4 }); }
    p.use("brass", trim); for (const k of xe) { p.ball(k * 8.4, 139.6, 14.6, 1.6, 1.6, 0.7, 8, 3), p.ball(k * 8.4, 128, 16.2, 1.3, 1.3, 0.6, 8, 3); }
  }
  // Coat of iron rings with its double piece over the shoulders, hooked on the breast
  function knHamata(p, { hex = knPot.mail, hem = 76, trim = knPot.brass, sleeve = 0.44, edge = 0x6e3020, seed = 1 } = {}) {
    p.use("mail", hex), knCoat(p, { hem, off: 2.6, flare: 3.2, folds: 0.4, seed }), xe.forEach((k) => (p.use("mail", hex), knLimb(p, k, false, -0.1, sleeve, 3.0, { seg: 9 })));
    p.use("mail", hex).on(knYoke); const w = [0, 0, 0, 0];
    for (const k of xe) p.grid(p.far ? 2 : 4, p.far ? 5 : 12, (s, t, o) => { const u = t * 2 - 1, x = k * knMix(5.0, 15.4, s), a = u * 1.62, y = 128 + 22.6 * Math.cos(a * 0.94) - (s > 0.5 ? (s - 0.5) * 5 * Math.cos(a) : 0); knWaist(Math.min(146, Math.max(118, y)), w); const e = Math.sqrt(Math.max(0.1, 1 - (x / 25) ** 2)); o.x = x, o.y = y, o.z = Math.sin(a) > 0 ? w[3] + (w[1] + 4.4) * Math.abs(Math.sin(a)) ** 0.55 * e : w[3] - (w[2] + 4.4) * Math.abs(Math.sin(a)) ** 0.55 * e; }, { thick: 0.7, flip: k < 0 });
    if (p.far) return;
    p.use("brass", trim).on(2), p.tube([[-7.4, 131, 17.4], [-3.4, 132.6, 18.2], [0, 131.4, 18.5], [3.4, 132.6, 18.2], [7.4, 131, 17.4]], [[0.8, 0.5]], { seg: 5 }), p.ball(0, 131.6, 18.7, 1.5, 1.5, 0.8, 8, 4);
  }
  // Coat of scales, rounded below; a leather edge and strips under it
  function knSquama(p, { hex = 0xc9ced4, hem = 78, trim = knPot.brass, sleeve = 0.36, seed = 1, a = 1.0, b = 1.75 } = {}) {
    knGrain(p, a, b, () => { p.use("lames", hex), knCoat(p, { hem, off: 2.8, flare: 3.0, folds: 0.25, seed }), xe.forEach((k) => (p.use("lames", hex), knLimb(p, k, false, -0.1, sleeve, 3.4, { seg: 9, thick: 0.6 }))); });
    if (p.far) return;
    // The lowest row shows its single scales against the cloth
    const c = knSewn(p, hem); p.use("lames", hex).on(knSkirtBone), c && c.lift(() => p.grid(44, 1, (s, t, o, i) => { c.at(c.A[0] + (c.A[1] - c.A[0]) * Math.min(s, 0.99999), c.Y[0] + t * 1.2, 0.5, o), t || (o.y -= i % 2 ? 3.6 : 0.6); }));
    p.use("leather", 0x6e3020).on((x, y) => [2, 3, knSmooth(149, 157, y)]), p.loft([[144.6, 14.0, 13.6, 13.6, -0.8], [148.6, 11.6, 11.8, 12.2, -0.8], [151.4, 10.0, 10.6, 11, -0.5]], { seg: 16, thick: 0.6 });
  }
  // Bronze or iron beaten to the shape of a hero's body
  function knMuscle(p, { hex = knPot.bronze, trim = knPot.gold, off = 2.7, mat = "brass", sash = 1 } = {}) {
    const w = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.88), g = (v, s) => Math.exp(-((v / s) ** 2)), rel = (x, y) => { let r = -0.9 * g(x, 1.2) * knStep(104, 112, y) * knStep(143, 136, y); for (const k of xe) { const d = Math.hypot((x - k * 7.4) / 7.4, (y - 132.6) / 6.2); r += 2.1 * knStep(1.06, 0.62, d); for (const q of [122.6, 116.2, 109.8]) r += 0.85 * knStep(1.05, 0.45, Math.hypot((x - k * 3.4) / 3.2, (y - q) / 3.1)); r += 0.8 * g(x - k * 11.4, 2.4) * g(y - 116, 9); } return r - 0.9 * Math.exp(-((x / 1.1) ** 2) - (((y - 105.4) / 1.3) ** 2)); };
    p.use(mat, hex).on(knTorsoBone);
    p.grid(p.seg(24, 9), p.far ? 5 : 18, (s, t, o) => { const th = knMix(-1.62, 1.62, s), low = 99.5 - 6.5 * g(th, 0.55), y = knMix(low, 146.5, t), sn = Math.sin(th), cs = Math.cos(th); knWaist(Math.max(y, 98), w); const x0 = (w[0] + off) * S(sn), r = rel(x0, y); o.x = x0 * (y > 138 ? 1 - (y - 138) * 0.012 : 1), o.y = y - 4.6 * knSmooth(0.86, 1, t) * g(th, 0.46), o.z = w[3] + (w[1] + off + r + 0.6) * S(cs), o.shade = 0.86 + 0.13 * r; });
    p.grid(p.seg(18, 7), p.far ? 4 : 9, (s, t, o) => { const th = Math.PI + knMix(-1.62, 1.62, s), y = knMix(99.5, 146.5, t), sn = Math.sin(th), cs = Math.cos(th); knWaist(y, w); const x0 = (w[0] + off) * S(sn), r = -0.9 * g(x0, 1.4) + 0.9 * g(Math.abs(x0) - 8, 4) * g(y - 134, 7); o.x = x0 * (y > 138 ? 1 - (y - 138) * 0.012 : 1), o.y = y, o.z = w[3] + (w[2] + off + r) * S(cs), o.shade = 0.9 + 0.12 * r; });
    p.use("brass", trim), p.tube(Array.from({ length: p.far ? 7 : 15 }, (_, i) => { const th = knMix(-1.6, 1.6, i / (p.far ? 6 : 14)), y = 99.7 - 6.5 * g(th, 0.55); knWaist(98, w); return [(w[0] + off + 0.5) * S(Math.sin(th)), y, w[3] + (w[1] + off + 1.4) * S(Math.cos(th))]; }), [[0.9, 0.9]], { seg: 5, cap: "" });
    for (const k of xe) p.on(2).use(mat, hex), p.tube([[k * 10.2, 137, 15.6], [k * 11.4, 146, 11.6], [k * 11.8, 151.4, 1], [k * 11.4, 146.6, -11], [k * 10.4, 138, -14.6]], [[2.5, 0.8]], { seg: 5, up: [0, 0, 1] }), p.use("gild", trim), p.ball(k * 10.0, 136.4, 16.2, 1.7, 1.7, 0.9, 8, 4);
    p.far || (p.use("gild", trim), p.ball(0, 139.4, 16.2, 2.6, 2.8, 1.2, 9, 5), xe.forEach((k) => p.tube([[k * 2, 140, 16.6], [k * 5.4, 141.6, 16.2], [k * 7.6, 139.6, 15.8]], [[1.4, 0.5], [1.5, 0.5], [0.2, 0.2]], { seg: 4, up: [0, 0, 1] })));
    // The officer's sash, tied in the knot of Hercules
    if (sash) p.use("wool", knSun, 1), knGirdle(p, 115.4, 120.4, off + 1.7, { folds: 0.2 }), p.on(1, 2, 0.5), p.ball(0, 118, 17.6 + off, 2.6, 2.2, 1.5, 8, 5), xe.forEach((k) => (p.tube([[k * 0.6, 118.4, 17.8 + off], [k * 4.4, 121.4, 17.6 + off], [k * 5.4, 117.8, 17.4 + off], [k * 1, 117.4, 17.8 + off]], 0.95, { seg: 5, cap: "" }), p.tube([[k * 1.4, 117, 17.8 + off], [k * 3.0, 110, 18.4 + off], [k * 4.0, 101, 17.6 + off]], [[1.3, 0.6], [1.9, 0.5], [2.2, 0.4]], { seg: 5 })));
  }
  // The stiff white linen of the old phalanx: a tube laced on the left, two flaps tied down over the breast, strips below, all edged in the army's colour
  function knLinothorax(p, { hex = 0xd9cfb4, off = 2.8 } = {}) {
    const w = [0, 0, 0, 0];
    knGrain(p, 1.9, 1.9, () => knCuirass(p, { hex, mat: "linen", off, ridge: 0, lo: 98, hi: 141 }));
    for (const [a, b] of [[98, 101.6], [116.4, 119.6]]) p.use("wool", knSun, 1), knGirdle(p, a, b, off + 1.0);
    p.on(knYoke);
    for (const k of xe) for (const e of p.far ? [0] : [0, 1]) { p.use(e ? "wool" : "linen", e ? knSun : hex, e), p.grid(p.far ? 2 : e ? 1 : 3, p.far ? 5 : 11, (s, t, o) => { const u = t * 2 - 1, x = k * knMix(e ? 3.6 : 4.0, e ? 5.2 : 14.0, s) * (u > 0 ? 1 : 1 + 0.1 * u), a = u * 1.60, y = 127 + 24.4 * Math.cos(a * 0.95) - (s * (1 - e)) * 3 * Math.cos(a); knWaist(Math.min(146, Math.max(118, y)), w); const q = Math.sqrt(Math.max(0.1, 1 - (x / 25) ** 2)); o.x = x, o.y = y, o.z = (Math.sin(a) > 0 ? w[3] + (w[1] + off + 1.8 + e * 0.6) * Math.abs(Math.sin(a)) ** 0.55 * q : w[3] - (w[2] + off + 1.8 + e * 0.6) * Math.abs(Math.sin(a)) ** 0.55 * q); }, { thick: 0.9, flip: k < 0 }); }
    if (!p.far) p.use("gild", knPot.gold).on(2), p.ball(0, 131, 17.2 + off * 0.5, 2.8, 2.8, 1.0, 10, 4), xe.forEach((k) => (p.ball(k * 8.4, 127.4, 16.4 + off * 0.5, 1.5, 1.5, 0.8, 7, 4), p.tube([[k * 8, 127, 17 + off * 0.5], [k * 4, 121, 17.4 + off * 0.5], [k * 1.6, 117, 17.4 + off * 0.5]], 0.5, { seg: 4 })));
  }
  // Three bronze discs on a harness: the breastplate of a man who cannot pay for more
  function knDiscs(p, { hex = knPot.bronze } = {}) {
    const disc = (x, y, z, r, tilt = 0) => p.at(x, y, z, tilt, x * 0.035, 0, () => p.grid(p.far ? 8 : 14, p.far ? 1 : 4, (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t); o.x = Math.cos(a) * r * q, o.y = Math.sin(a) * r * q, o.z = 1.8 * (1 - q * q) + 0.7 * Math.exp(-(((q - 0.72) / 0.10) ** 2)), o.shade = 0.9 + 0.2 * Math.exp(-(((q - 0.72) / 0.12) ** 2)); }, { flip: true, thick: 0.6 }));
    p.on(2).use("brass", hex); for (const b of [0, 1]) p.at(0, 0, 0, 0, b * Math.PI, 0, () => { const z = b ? 13.4 : 14.8; p.on(2).use("brass", hex), disc(-6.3, 131.4, z, 6.6, -0.12), disc(6.3, 131.4, z, 6.6, -0.12), disc(0, 120.4, z + 0.4, 6.6, 0.04); });
    p.use("leather", 0x6e3020); for (const k of xe) p.on(2), p.tube([[k * 8.6, 137, 14.2], [k * 10.4, 147, 9.4], [k * 11, 151, 0], [k * 10.6, 147, -10], [k * 8.6, 137, -14]], [[1.9, 0.6]], { seg: 4, up: [0, 0, 1] }), p.tube([[k * 12, 128, 12.4], [k * 19.6, 126, 0], [k * 12, 128, -12.6]], [[0.6, 1.8]], { seg: 4, up: [0, 1, 0] });
  }
  // Rewards of a long service: gilded discs on straps over the armour
  function knPhalera(p, { off = 3.4 } = {}) {
    const z = (x, y) => { const w = knWaist(Math.min(146, y), [0, 0, 0, 0]); return w[3] + (w[1] + off + 0.8) * Math.sqrt(Math.max(0.1, 1 - (x / (w[0] + off)) ** 2)); };
    p.on(2).use("leather", 0x5a2818); for (const x of [-7.4, 0, 7.4]) p.tube([139, 131, 123, 115].map((y) => [x, y, z(x, y)]), [[0.9, 0.4]], { seg: 4 }); for (const y of [135.4, 126.8, 118.2]) p.tube([-10.4, -5, 0, 5, 10.4].map((x) => [x, y, z(x, y) + 0.1]), [[0.4, 0.9]], { seg: 4, up: [0, 1, 0] });
    for (const y of [135.4, 126.8, 118.2]) for (const x of [-7.4, 0, 7.4]) p.use("gild", knPot.gold), p.ball(x, y, z(x, y) + 0.6, 2.7, 2.7, 1.2, p.far ? 6 : 9, p.far ? 3 : 4);
    for (const k of xe) p.use("leather", 0x5a2818), p.tube([[k * 7.4, 139, z(7.4, 139)], [k * 9.6, 148, 8.6 + off * 0.4], [k * 10.4, 152.6, 0], [k * 10, 147, -11 - off * 0.6], [k * 8, 132, -13 - off]], [[1.1, 0.5]], { seg: 4, up: [0, 0, 1] });
  }
  // Bands of iron or thick cloth from the shoulder to the wrist
  function knManica(p, k, { hex = 0xc9ced4, mat = "steel" } = {}) {
    // One sheet bent into steps, each hoop pushed over the one below it
    const n = p.far ? 4 : 9, w = 1.78 / n, saw = (t) => { const u = (t - 0.10) / w; return u - Math.floor(u + 1e-4); };
    p.use(mat, hex), knLimb(p, k, false, 0.10, 1.88, (t) => 2.7 - 1.7 * Math.min(1, saw(t) * 1.15), { seg: 9, step: p.far ? w / 3.8 : w / 3, shade: (t) => 1.12 - 0.5 * saw(t) ** 3 });
  }
  // The gilded eagle on the pole: wings raised, a wreath and the bolts under him
  function knAquila(p, y, s = 1) {
    p.at(0, y, 0, 0, 0, 0, () => p.scaled(s, s, s, () => {
      p.use("gild", knPot.gold), p.tube([[0, 0, -4], [0, 4, -1.6], [0, 9, 0.6], [0, 13, 2.0], [0, 15.4, 4.4], [0, 14.4, 7.4]], [[0.8, 0.6], [2.4, 2.2], [3.2, 3.0], [1.9, 2.0], [1.6, 1.7], [0.3, 0.3]], { seg: 7 }), p.box(0, -1.4, 0, 9, 2.2, 4);
      for (const k of xe) for (let i = 0; i < (p.far ? 3 : 6); i++) { const u = i / (p.far ? 2 : 5), a = knMix(0.18, 1.35, u), l = knMix(17, 11, u); p.tube([[k * 2.4, 10 - u * 3, -0.6], [k * (3 + Math.sin(a) * l * 0.55), 10 - u * 3 + Math.cos(a) * l * 0.6, -1.6], [k * (3 + Math.sin(a) * l), 9 - u * 3 + Math.cos(a) * l, -1]], [[1.6, 0.6], [1.9, 0.5], [0.4, 0.3]], { seg: 4, up: [0, 0, 1] }); }
      p.tube(Array.from({ length: p.far ? 6 : 9 }, (_, i) => { const a = i / (p.far ? 5 : 8) * knTau; return [Math.sin(a) * 6.2, -9.4 + Math.cos(a) * 6.2, 0]; }), 1.15, { seg: 5, cap: "" });
    }));
  }
  // body: hoops, mail, scales, muscle, linen, discs or none; over a tunic of wool or linen, bare knees, laced boots
  knSuit.rome = function (p, o) {
    const { body = "none", hem = 62, wool = 0xd6c9a6, dye = 0, mat = "linen", hose = 0, hex, trim = knPot.brass, arm = 0.72, legs = 0, flare = 5.4, strips = 0x6e3020, tips = 1, strap = "leather", low = null, belt = 1 } = o;
    hose ? (knHose(p, "wool", hose, 0, 1.0), knFeet(p, knPot.tan, { high: 1.5 })) : (knHose(p, "wool", 0x5c4030, 0, 1.0, { to: hem > 70 ? 0.62 : 0.86 }), p.use("skin", o.skin), xe.forEach((k) => knLimb(p, k, true, hem > 70 ? 0.60 : 0.84, legs ? 1.24 : 1.95, 0)), knSandals(p, o.skin));
    arm < 1.2 && knSkinArms(p, { skin: o.skin }, 0.5), p.use(mat, wool, dye), knSleeves(p, mat, wool, dye, (t) => 0.5 + 1.6 * knStep(0.25, 0.6, t), { to: arm, folds: 0.4, bag: 0.3 });
    const H = { mail: 76, scales: 80, hoops: 101, muscle: 0, linen: 0, discs: 0, none: 0 }[body], armour = low ?? H;
    p.use(mat, wool, dye), knCoat(p, { hem, off: 1.5, flare, folds: flare > 1 ? 1 : 0, seed: o.v, under: low ?? H });
    const on = { hem, off: 3.5, flare: 5.4 }, row = (y0, len, q = {}) => strips && knStrips(p, { hex: strips, mat: strap, tips, y0, len, on, ...q });
    if (body === "hoops") row(97, 23), knLorica(p, { hex, trim });
    else if (body === "mail") row(armour + 6, 15, { on: { ...on, off: 3.9 } }), knHamata(p, { hex, hem: armour, trim, seed: o.v });
    else if (body === "scales") row(armour + 6, 16, { on: { ...on, off: 4.1 }, shoulders: 1 }), knSquama(p, { hex, hem: armour, trim, seed: o.v });
    else if (body === "muscle") row(99, 27, { tips: 2 }), row(100, 16, { half: 0.5, shoulders: 1, on: { ...on, off: 4.4 } }), knMuscle(p, { hex, trim, mat: o.metal || "brass", sash: o.sash ?? 1 });
    else if (body === "linen") row(99, 24, { hex: 0xd9cfb4, mat: "linen", tips: 2 }), row(99, 24, { half: 0.5, hex: 0xc9bd9c, mat: "linen", tips: 2, on: { ...on, off: 2.9 } }), knLinothorax(p, {});
    else if (body === "discs") knDiscs(p, { hex });
    if (legs) p.with({ dirt: 0.25 }, () => xe.forEach((k) => (knGreaves(p, k, { thigh: 0, knee: 0, foot: 0, hex: legs, mat: legs[2] > 1 ? "steel" : "brass" }), p.use("brass", trim), knLimb(p, k, true, 1.08, 1.13, 3.0, { seg: 10, thick: 0.5 }))));
    belt && body !== "muscle" && (knBelt(p, { off: { hoops: 3.9, mail: 3.6, scales: 3.9, linen: 4.2 }[body] ?? 2.4, pouch: 0, h: 4.6, metal: trim }), knApronStuds(p, { off: { hoops: 4.8, mail: 4.6, scales: 4.8, linen: 5 }[body] ?? 3.2, y: 97, trim }));
  };
  // The studded thongs that hang from a soldier's belt and ring as he walks
  function knApronStuds(p, { off = 4, y = 97, len = 19, trim = knPot.brass } = {}) {
    if (p.far) return; p.on(knB.front);
    for (const x of [-4.2, -1.4, 1.4, 4.2]) { const l = len - Math.abs(x) * 0.6, at = (t) => [x * (1 + 0.12 * t), y - l * t, 12.2 + off + 4.2 * t]; p.use("leather", 0x5a2818), p.tube([at(0), at(0.5), at(1)], [[1.05, 0.4]], { seg: 4 }), p.use("brass", trim); for (const t of [0.24, 0.52]) { const [a, b, c] = at(t); p.ball(a, b, c + 0.5, 0.8, 0.8, 0.45, 5, 2); } const [a, b, c] = at(1); p.ball(a, b - 0.8, c, 1.3, 1.5, 0.6, 6, 3); }
  }
  {
    const P = knPot, bright = 0xd3d8de, iron = 0x9aa0a6, bronze = 0xcfa066, ink = 0x5a2a1e, cream = 0xd6c9a6, oat = 0xb9a680, bone = 0xcabf9f, lion = 0xb08a4e, sun = knSun, brz = 0xe6b878, shin = [1.12, 0.74, 0.34], shinIron = [0.72, 0.74, 0.78], pale = (v) => [cream, oat, bone, 0xc4b48c][v % 4];
    const H = { ...knHats,
      gallic: (q) => knHat((p) => knGallic(p, q), q?.mask ? "none" : "rim", { plume: q?.crest || q?.plumes ? 1 : 0 }), gallicMail: (q) => knHat((p) => (knAventail(p, { hex: q?.mail || P.mail }), knGallic(p, q)), "none", { plume: q?.crest || q?.plumes ? 1 : 0 }),
      east: (q) => knHat((p) => (q?.mail && knAventail(p), knEastHelm(p, q)), q?.mail ? "none" : "rim"),
      // Felt cap of the free man
      pileus: (hex = 0x8a6a48, dye = 0) => knHat((p) => { p.on(4).use("wool", hex, dye), p.loft([[167.2, 10.0, 10.8, 11.8, 0], [169.6, 10.4, 11.2, 12.2, 0], [175.4, 9.4, 10.0, 11, 0], [181.6, 5.6, 6, 6.8, -0.6], [184.6, 1.4, 1.6, 1.8, -1]], { seg: 14, smooth: 2, cap: "t", fold: (th, t) => Math.sin(th * 4 + t * 3) * 0.3 }); }, "rim"),
      // A sling to spare wound round the brow
      fillet: () => knHat((p) => { p.on(4).use("linen", knSun, 1); for (const i of [0, 1]) p.loft([[168.0 + i * 1.8, 10.1, 10.8, 11.8, 0.1], [169.8 + i * 1.8, 10.1, 10.7, 11.7, 0.1]], { seg: 15, thick: 0.6, fold: (th) => Math.sin(th * 2 + i * 2) * 0.3 }); p.on(knNeckBone), p.with({ flutter: 0.16 }, () => p.tube([[2, 169, -12], [4, 162, -14.6], [3.4, 152, -16.4]], [[1.2, 0.6], [1.6, 0.5], [2.0, 0.3]], { seg: 4 })); }, "all"),
      beast: (hex, bear) => knHat((p) => knBeastHood(p, hex, bear), "rim", { plume: 1 }),
      // Laurel of beaten gold
      laurel: () => knHat((p) => { p.on(4); for (const k of xe) for (let i = 0; i < (p.far ? 5 : 9); i++) { const a = k * (0.22 + i * (p.far ? 0.56 : 0.31)), x = Math.sin(a), z = Math.cos(a), q = i % 2; p.use("gild", q ? P.gold : 0xb98f3a), p.at(x * 10.2, 169.6 + q * 1.6, z * 11.2, 0, a, 0, () => p.grid(2, 2, (s, t, o) => { const w = 1.5 * Math.sin(Math.PI * (0.08 + t * 0.88)); o.x = k * (t * 5 - 1), o.y = (s - 0.5) * 2 * w + t * 1.4, o.z = 0.9 + 0.8 * t - (s - 0.5) ** 2 * 2; }, { thick: 0.35, flip: k < 0 })); } }, "all"),
    };
    // The tunic of a man without armour. v even: in the army's colour with dark stripes, odd: pale with stripes and hem of the colour
    const tun = (v, more = {}) => ["rome", { wool: v % 2 ? pale(v >> 1) : sun, dye: v % 2 ? 0 : 1, hem: 64, strips: 0, belt: 0, ...more }], stripes = (p, v, hem, q = {}) => knClavi(p, { hem, mat: "wool", ...(v % 2 ? { hex: sun } : { hex: ink, dye: 0 }), ...q });
    // The boards of the legion. Inside they are covered with hide in the same colour
    const deep = (p, fn) => { const w = p.with; p.with = function (o, f) { return w.call(this, o.mat === knMat.painted ? { ...o, col: [1.62, 1.35, 0.94] } : o, f); }; try { fn(); } finally { delete p.with; } };
    const back = ["leather", knSun, 1], oval = (p, c, r, { R = 34, x = 0.92, y = 1.2 } = {}) => p.scaled(x, y, 1, () => { deep(p, () => knShield.round(p, c, r, { R, rim: "brass", rimHex: P.brass, boss: 1, hex: P.brass })); p.on(22).use("leather", knSun, 1), p.grid(p.far ? 12 : 22, 1, (s, t, o) => { const a = -s * knTau, q = 0.42 + 0.54 * (1 - t); o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 7.7 - 5 * q * q, o.shade = 0.92 + 0.1 * Math.sin(a * 22); }); });
    const cloak = (q = {}) => (p, o) => knPinned(p, { hem: 58, wide: 21, over: 3.8, low: 131, hex: sun, realm: o.r, pin: P.brass, ...q });
    // The vexillum: a square cloth on a cross bar, discs and a wreath on the pole, the eagle above
    const vexillum = (p, bone, row) => {
      p.on(bone).use("wood", 0x7a4a28), p.tube([[0, -88, 0], [0, 60, 0], [0, 208, 0]], [2.0, 1.9, 1.7], { seg: 6 }), p.use("steel", P.steel), p.tube([[0, -88, 0], [0, -98, 0]], [1.8, 0.2], { seg: 5 });
      p.on(bone), knAquila(p, 222, 1.12), p.on(24).use("brass", P.brass), p.tube([[-33, 200, 2.4], [33, 200, 2.4]], [[1.5, 1.5]], { seg: 6 }), xe.forEach((k) => p.ball(k * 34, 200, 2.4, 2.4, 2.4, 2.4, 7, 5));
      const cloth = (z, side) => p.on(24).with({ mat: knMat.arms, col: [1.3, 1.18, 0.86], dye: 1 }, () => p.hang(4, () => p.grid(p.far ? 4 : 10, p.far ? 3 : 9, (s, t, o) => { o.x = (s - 0.5) * 60 * side, o.y = 199 - 62 * (1 - t), o.z = z + Math.sin(s * 9 + t * 2) * 1.4 * (1 - t) + side * 0.35, o.flutter = 0.22 * (1 - t), o.u = (2.03 + 0.94 * s) / 4, o.v = (row + 0.02 + 0.96 * (1 - t)) / 8; })));
      cloth(4, 1), cloth(4, -1);
      p.use("wool", ink).on(24); for (let i = 0; i < (p.far ? 0 : 11); i++) p.with({ flutter: 0.26 }, () => p.tube([[-29 + i * 58 / (p.far ? 5 : 10), 138, 4], [-29 + i * 58 / (p.far ? 5 : 10), 129, 4]], [[2.0, 0.5]], { seg: 4 }));
      p.on(bone); for (const y of [122, 105, 88]) p.at(0, y, 0, 0, 0, 0, () => { p.use("gild", P.gold), p.ball(0, 0, 0, 7.4, 7.4, 3.4, p.far ? 7 : 11, p.far ? 3 : 5); });
    };
    knDress("rome", {
      people: { skin: 0xc8976e, hair: [0x2a1c14, 0x3a261a, 0x1d1511, 0x4a3020], beard: [0, 1, 0, 1, 2, 0], cut: [0, 0, 1, 0] },
      worker(p, c, o) {
        const v = c.variant; if (c.female) return knWorker(p, c, o);
        knSuit.rome(p, { ...o, ...tun(v, { hem: 68 })[1] }), stripes(p, v, 68), knBelt(p, { off: 2.4, pouch: 0 }), knKitbag(p, { off: 2.4, knife: 1, gourd: v % 2, bag: v % 2 ? 0 : 0xa8956e }), v % 2 && knFocale(p, { hex: sun });
      },
      workerHat(p, c, v) { c.female ? knKerchief(p, v) : v === 1 ? knStrawHat(p) : v === 3 && H.pileus().build(p); }, workerHair: (woman, v) => woman ? v % 3 === 0 ? "rim" : "all" : v % 2 ? "rim" : "all",
      shields: {
        round: (p, c, r) => oval(p, c, r), kite: (p, c, r) => oval(p, c, r, { R: 38, x: 0.90, y: 1.26 }), buckler: (p, c, r) => oval(p, c, r, { R: 23, x: 1, y: 1 }), heater: (p, c, r) => oval(p, c, r, { R: 35, x: 0.84, y: 1.34 }),
        scutum: (p, c, r) => { deep(p, () => knShieldPlate(p, { h: 104, up: 44, width: () => 33, curve: 0.0135, realm: r, picture: 1, rim: "brass", rimHex: P.brass, z: 10, back })), p.at(0, -8, 0, 0, 0, 0, () => knBoss(p, 9.6, 10, P.brass)); },
        // The older board, rounded at both ends, a rib down its middle
        tower: (p, c, r) => { deep(p, () => knShieldPlate(p, { h: 112, up: 48, width: (t) => 31 * Math.pow(Math.max(0.02, 1 - Math.abs(t * 2 - 1) ** 4.5), 0.42), curve: 0.012, realm: r, picture: 1, rim: "brass", rimHex: P.brass, z: 10, back })), p.on(22).use("wood", 0x7a4a28), p.tube([[0, 40, 10.4], [0, 14, 11.6], [0, -8, 12.4], [0, -30, 11.6], [0, -56, 10.4]], [[1.0, 0.8], [2.0, 1.6], [3.0, 2.2], [2.0, 1.6], [1.0, 0.8]], { seg: 6 }), p.at(0, -8, 0, 0, 0, 0, () => p.scaled(0.9, 1.5, 1, () => knBoss(p, 11, 8, P.brass))); },
      },
      standard: (p, bone, row) => vexillum(p, bone, row),
      weapons: { spear: (p, c, o) => { knWeapon.spear(p, c, { hex: 0x8a5a34 }), p.on(21).use("wool", sun, 1), p.tube([[0, 98, 0], [0, 104, 0]], 2.3, { seg: 7 }), o.far && knPennon(p, 96, o.far, o.r); } },
      kit: {
        villager: { suit: () => ["tunic", {}] },
        militia: { looks: 4, suit: (v) => tun(v, { hem: 66 }), over: (p, o) => { stripes(p, o.v, 66), knPatches(p, 66, [[0.7, 82, 0.34, 11, 0x9a8660], [-2.4, 92, 0.3, 9, 0x8a6a48]]), knBelt(p, { off: 2.6 }), knKitbag(p, { off: 2.8, bag: 1, gourd: o.v === 1 }), o.v % 2 && knFocale(p, { hex: sun }); }, hats: [H.pileus(0x8a6a48), H.bare(), H.pileus(sun, 1), H.fillet()] },
        pathfinder: { suit: (v) => tun(1 + 2 * (v % 2), { hem: 66 }), over: (p, o) => { stripes(p, 1, 66), knBelt(p, { off: 2.6 }), knKitbag(p, { off: 2.8, seax: 1, gourd: 1 }), knFocale(p, { hex: sun }); }, back: (p) => knCape(p, { hem: 74, wide: 20, hex: sun }), hats: [H.hood("wool", sun, 1, { peak: 1 }), H.pileus(0x7a5a3c)] },
        // The first line: pale tunic, three bronze discs, three tall feathers
        spearman: { looks: 4, suit: (v) => ["rome", { body: v % 2 ? "mail" : "discs", hex: v % 2 ? P.mail : bronze, wool: v % 2 ? cream : sun, dye: v % 2 ? 0 : 1, hem: 62, strips: v % 2 ? 0x6e3020 : 0, low: 82 }], over: (p, o) => { o.v % 2 ? (knClavi(p, { hem: 62, hex: sun, mat: "wool" }), knFocale(p, { hex: sun })) : knClavi(p, { hem: 62, hex: ink, dye: 0, mat: "wool" }), knScabbard(p, 52), knKitbag(p, { off: 3, knife: 1 }); }, hats: [H.gallic({ hex: brz, plumes: 1 }), H.gallic({ hex: iron, plumes: 1 }), H.gallic({ hex: bright, plumes: 1 })] },
        // The auxiliary: rings, a scarf, an oval board. No crest
        swordsman: { looks: 4, suit: (v) => ["rome", { body: "mail", wool: v % 2 ? cream : sun, dye: v % 2 ? 0 : 1 }], over: (p, o) => { knClavi(p, { hem: 62, mat: "wool", ...(o.v % 2 ? { hex: sun } : { hex: ink, dye: 0 }) }), knScabbard(p, 58), knFocale(p, { hex: sun, off: 1.6 }), knKitbag(p, { off: 4, knife: 1 }); }, back: (p, o) => o.v % 2 && cloak({ hem: 64, low: 133 })(p, o), hats: [H.gallic({ hex: iron }), H.gallic({ hex: bright }), H.gallic({ hex: brz })] },
        // The guard of the emperor: scales, tall crest, long cloak, the old rounded board
        guard: { suit: (v) => ["rome", { body: "scales", hex: v === 1 ? bronze : bright, wool: cream, legs: shin }], over: (p) => { knClavi(p, { hem: 62, hex: sun, mat: "wool" }), knFocale(p, { hex: sun, off: 1.8 }), knScabbard(p, 60); }, back: (p, o) => knCape(p, { hem: 44, wide: 23, hex: sun, realm: o.r, border: 1 }), hats: [H.gallic({ hex: bright, crest: 1, trim: P.gold }), H.gallic({ hex: brz, crest: 1 })] },
        // The legion itself: hoops, scutum, crest
        legionary: { looks: 3, suit: (v) => ["rome", { body: "hoops", hex: bright, wool: v === 1 ? cream : sun, dye: v === 1 ? 0 : 1 }], over: (p, o) => { knClavi(p, { hem: 62, mat: "wool", ...(o.v === 1 ? { hex: sun } : { hex: ink, dye: 0 }) }), knFocale(p, { hex: sun, off: 1.4 }), knScabbard(p, 52), knKitbag(p, { off: 4.2, knife: 1 }); }, hats: [H.gallic({ hex: bright, crest: 1 }), H.gallic({ hex: bright }), H.gallic({ hex: bright, crest: 1 }), H.gallic({ hex: iron, crest: 2 })] },
        // The first centurion: gilded breast of a hero, crest across the helm, silver on his shins
        champion: { suit: () => ["rome", { body: "muscle", hex: P.gold, trim: P.gold, wool: cream, hem: 60, legs: [1.30, 0.92, 0.36], strips: 0x7a2c20 }], over: (p) => { knClavi(p, { hem: 60, hex: sun, mat: "wool" }), knScabbard(p, 66), knLimb(p.use("gild", P.gold), -1, false, 1.62, 1.80, 1.0, { seg: 9, thick: 0.5 }), knLimb(p, 1, false, 1.62, 1.80, 1.0, { seg: 9, thick: 0.5 }); }, back: (p, o) => knCape(p, { hem: 34, wide: 26, mat: "wool", hex: sun, realm: o.r, border: 1 }), hats: [H.gallic({ hex: P.gold, crest: 2, trim: P.gold }), H.gallic({ hex: bright, crest: 2, trim: P.gold })] },
        // The engineer: a coat of red-brown hide with strips
        axeman: { suit: (v) => ["rome", { wool: sun, dye: 1, hem: 60, strips: 0, belt: 0 }], over: (p, o) => { knClavi(p, { hem: 60, hex: cream, dye: 0, mat: "wool" }), knStrips(p, { y0: 90, len: 20, on: { hem: 60, off: 4.4, flare: 5.4 }, hex: 0x6e3020, shoulders: 1 }), p.use("leather", [0x7a3824, 0x5c3424, 0x86502c][o.v]), knCoat(p, { hem: 86, off: 3.8, flare: 2.8, folds: 0.25, seed: 2, thick: 1 }), knLacing(p, 4.9, { lo: 112, hi: 138, half: 2.6 }), knBelt(p, { off: 4.8, h: 5 }), knKitbag(p, { off: 5, bag: 1, knife: 1 }), knFocale(p, { hex: sun, off: 2.4 }); }, hats: [H.gallic({ hex: iron }), H.gallic({ hex: brz }), H.pileus(0x6a4a30)] },
        // A man of the arena: bare breast, bands of iron on one arm, broad belt, a lion on the shoulder
        raider: { suit: (v) => ["rome", { mat: "skin", wool: 0xc8976e, dye: 0, hem: 98, flare: 0.3, strips: 0, belt: 0, arm: 0.6 }], over: (p, o) => { p.use("wool", sun, 1), knCoat(p, { hem: 66, top: 104, off: 1.8, flare: 5.6, folds: 1, seed: 2 }), knHemBand(p, 66, 1.8, { wide: 5, mat: "wool", hex: ink, dye: 0 }), p.use("brass", bronze), knGirdle(p, 98.6, 110, 3.6), p.use("leather", 0x5a2818), knGirdle(p, 97, 99, 4.0), knGirdle(p, 109.6, 111.4, 4.0), knManica(p, -1, { hex: [bright, iron, bronze][o.v], mat: o.v === 2 ? "brass" : "steel" }), knStrap(p, 1, { hex: 0x6e3020, off: 1.0, wide: 2.2 }), knStrap(p, -1, { hex: 0x6e3020, off: 1.0, wide: 2.2 }), p.on(2).use("gild", P.gold), p.ball(0, 129, 14.6, 4.6, 4.6, 1.6, 12, 5), p.use("leather", 0x6e3020), knLimb(p, 1, false, 1.3, 1.86, 1.0, { seg: 8, step: 0.12, thick: 0.5 }), knShag(p, [lion, 0x9a7440, 0x8a6a40][o.v], { low: 139, over: 0.4, open: 0.8, rag: 4 }), p.with({ dirt: 0.25 }, () => xe.forEach((k) => knGreaves(p, k, { thigh: 0, knee: 0, foot: 0, hex: shin, mat: "brass" }))); }, hats: [H.gallic({ hex: brz, crest: 1 }), H.fillet(), H.gallic({ hex: bright, crest: 1 })] },
        // Heavy iron from the shoulder to the hand
        mauler: { suit: (v) => ["rome", { body: "hoops", hex: 0x8d9196, wool: sun, dye: 1, legs: shinIron }], over: (p) => { for (const k of xe) knManica(p, k, { hex: 0x8d9196 }); knFocale(p, { hex: sun, off: 1.6 }), knWaistband(p, { off: 5.2, hex: sun }); }, hats: [H.gallicMail({ hex: iron }), H.gallicMail({ hex: iron, crest: 1 })] },
        // The centurion of the first rank: rings, his rewards on his breast, the crest across
        vanguard: { suit: (v) => ["rome", { body: v % 2 ? "scales" : "mail", hex: bright, wool: sun, dye: 1, legs: shin, trim: P.gold }], over: (p) => { knClavi(p, { hem: 62, hex: cream, dye: 0, mat: "wool" }), knPhalera(p, { off: 4.6 }), knScabbard(p, 58); }, back: (p, o) => knCape(p, { hem: 50, wide: 23, hex: sun, realm: o.r, border: 1 }), hats: [H.gallic({ hex: bright, crest: 2, trim: P.gold }), H.gallic({ hex: brz, crest: 2 })] },
        // From the Balearic isles: one light tunic, one sling in the hand, one round the head
        slinger: { suit: (v) => tun(v * 2 % 4 ? 1 : 0, { hem: 76, arm: 0.36 }), over: (p, o) => { stripes(p, o.v === 1 ? 1 : 0, 76), knStones(p), knBelt(p, { off: 2.6, pouch: 0 }), knKitbag(p, { off: 2.8, gourd: 1 }), o.v % 2 && knShag(p, 0xa89878, { low: 141, open: 0.9, over: -0.6 }); }, hats: [H.fillet(), H.bare(), H.pileus(sun, 1)] },
        // The bowmen of Syria: tall helm, long tunic, trousers
        archer: { looks: 4, suit: (v) => ["rome", { wool: v % 2 ? pale(v >> 1) : sun, dye: v % 2 ? 0 : 1, hem: 56, strips: 0, belt: 0, arm: 1.86, low: v % 2 ? 86 : 0, hose: [0x7a5a3c, 0x5c4030, 0x8a7a5c, 0x5c4030][v] }], over: (p, o) => { stripes(p, o.v, 56), o.v % 2 && knSquama(p, { hex: o.v === 3 ? bronze : bright, hem: 86, sleeve: 0.3 }), knWaistband(p, { off: o.v % 2 ? 4.4 : 2.8, ...(o.v % 2 ? { hex: sun } : { hex: ink, dye: 0 }) }), knBracer(p), knKitbag(p, { off: 4, seax: 1 }); }, quiver: { hex: 0x7a3824 }, hats: [H.east({}), H.east({ hex: brz }), H.east({ hex: iron })] },
        // The old phalanx in white linen
        pikeman: { suit: (v) => ["rome", { body: "linen", wool: sun, dye: 1, legs: v === 1 ? brz : 0 }], over: (p) => { knClavi(p, { hem: 62, hex: cream, dye: 0, mat: "wool" }), knScabbard(p, 52); }, hats: [H.gallic({ hex: brz, crest: 1 }), H.gallic({ hex: brz }), H.gallic({ hex: bright, crest: 1 })] },
        // The young light men in the skins of wolves
        skirmisher: { suit: (v) => tun(v === 1 ? 1 : 0, { hem: 72, arm: 0.4 }), over: (p, o) => { stripes(p, o.v === 1 ? 1 : 0, 72), knBelt(p, { off: 2.6 }), knKitbag(p, { off: 2.8, gourd: 1, knife: 1 }), knShag(p, [0x9a8c78, 0x8a7a66, 0x7a6450][o.v], { low: 139, over: 0, rag: 4 }); }, back: (p) => knDarts(p, { hex: 0x7a3824, band: sun }), hats: [H.beast(0x9a8c78), H.beast(0x8a7a66), H.fillet()] },
        javelineer: { suit: (v) => ["rome", { body: "mail", wool: v % 2 ? cream : sun, dye: v % 2 ? 0 : 1, low: 84 }], over: (p, o) => { knClavi(p, { hem: 62, mat: "wool", ...(o.v % 2 ? { hex: sun } : { hex: ink, dye: 0 }) }), knWaistband(p, { off: 4.6, hex: sun }), knFocale(p, { hex: sun, off: 1.4 }); }, back: (p) => knDarts(p, { hex: 0x7a3824, band: sun }), hats: [H.gallic({ hex: iron }), H.gallic({ hex: brz }), H.pileus(sun, 1)] },
        outrider: { suit: (v) => tun(v, { hem: 70, arm: 1.86, hose: [0x7a5a3c, 0x5c4030, 0x8a7a5c][v] }), over: (p, o) => { stripes(p, o.v, 70), knWaistband(p, { off: 2.8, ...(o.v % 2 ? { hex: sun } : { hex: ink, dye: 0 }) }), knBracer(p); }, back: (p, o) => knCape(p, { hem: 84, wide: 18, hex: sun }), quiver: { hip: 1 }, hats: [H.east({}), H.fillet(), H.pileus(0x7a5a3c)], horse: { cloth: 1, tassels: 1 } },
        crossbow: { suit: (v) => ["gambeson", { hex: v === 1 ? sun : [cream, 0, oat][v], dye: v === 1 ? 1 : 0, hem: 66, hose: 0x5c4030, arm: ["wool", v === 1 ? cream : sun, v === 1 ? 0 : 1] }], over: (p, o) => { knHemBand(p, 66, 2.0, { flare: 5, wide: 8, ...(o.v === 1 ? { mat: "leather", hex: 0x6e3020, dye: 0 } : { hex: sun }) }), knFocale(p, { hex: sun, off: 0.8 }), knBelt(p, { off: 3.6, h: 5 }), knKitbag(p, { off: 3.8, bag: 1 }); }, quiver: { bolts: 1, hip: 1 }, hats: [H.gallic({ hex: iron }), H.gallic({ hex: brz }), H.gallic({ hex: bright, plumes: 1 })] },
        arbalest: { suit: (v) => ["rome", { body: "scales", hex: v === 1 ? bronze : iron, wool: v === 2 ? cream : sun, dye: v === 2 ? 0 : 1, arm: 1.86 }], over: (p) => { knFocale(p, { hex: sun, off: 1.8 }), knSash(p, { off: 5.2, tail: 0, hex: sun, wide: 3 }); }, back: (p) => knCape(p, { hem: 76, wide: 18, hex: sun }), quiver: { bolts: 1, hip: 1 }, hats: [H.gallicMail({ hex: iron }), H.gallicMail({ hex: bright, crest: 1 })] },
        pavise: { suit: (v) => ["rome", { body: "mail", wool: v === 1 ? cream : sun, dye: v === 1 ? 0 : 1, arm: 1.86, hem: 58 }], over: (p, o) => { knClavi(p, { hem: 58, mat: "wool", ...(o.v === 1 ? { hex: sun } : { hex: ink, dye: 0 }) }), knFocale(p, { hex: sun, off: 1.4 }), knWaistband(p, { off: 4.6, hex: sun }), knKitbag(p, { off: 4, bag: 1 }); }, back: (p) => knCape(p, { hem: 78, wide: 18, hex: sun }), quiver: { bolts: 1, hip: 1 }, hats: [H.gallic({ hex: iron }), H.gallic({ hex: brz })] },
        halberdier: { suit: (v) => ["rome", { body: "scales", hex: [bright, bronze, iron][v], wool: sun, dye: 1, legs: shinIron, low: 70, hem: 56 }], over: (p) => { knWaistband(p, { off: 5.0, hex: sun }), knFocale(p, { hex: sun, off: 1.8 }); }, back: cloak({ hem: 64, wide: 20 }), hats: [H.gallicMail({ hex: bright, crest: 1 }), H.gallicMail({ hex: iron }), H.gallicMail({ hex: brz, crest: 1 })] },
        scout: { suit: (v) => tun(v, { hem: 72, hose: v === 1 ? 0x5c4030 : 0 }), over: (p, o) => { stripes(p, o.v, 72), knBelt(p, { off: 2.6 }), knScabbard(p, 56), knKitbag(p, { off: 2.8, gourd: 1 }); }, back: cloak({ hem: 76, wide: 19, over: 1.4 }), hats: [H.gallic({ hex: iron }), H.pileus(0x7a5a3c), H.fillet()], horse: { cloth: 1, tassels: 1 } },
        rider: { suit: (v) => ["rome", { body: v === 1 ? "scales" : "mail", hex: v === 1 ? bronze : P.mail, wool: v === 1 ? sun : cream, dye: v === 1 ? 1 : 0, low: 80, hem: 68 }], over: (p) => { knFocale(p, { hex: sun, off: 1.6 }), knScabbard(p, 64); }, back: (p) => knCape(p, { hem: 74, wide: 20, hex: sun }), hats: [H.gallic({ hex: bright, plumes: 1 }), H.gallic({ hex: brz, crest: 1 }), H.gallic({ hex: iron, plumes: 1 })], horse: { cloth: 1, long: 1, tassels: 1 } },
        lancer: { suit: () => ["rome", { body: "scales", hex: bright, trim: P.gold, wool: sun, dye: 1, low: 80, hem: 66, legs: shinIron }], over: (p) => { knFocale(p, { hex: sun, off: 1.8 }), knScabbard(p, 64); }, back: (p, o) => knCape(p, { hem: 70, wide: 21, hex: sun, realm: o.r, border: 1 }), hats: [H.gallic({ hex: bright, crest: 1, mask: 0xdfe0dc }), H.gallic({ hex: brz, crest: 1 })], horse: { cloth: 1, long: 1, tassels: 1, bard: 1 } },
        horsebow: { suit: (v) => ["rome", { body: "scales", hex: v ? iron : bright, wool: v === 1 ? sun : cream, dye: v === 1 ? 1 : 0, low: 82, hem: 66, arm: 1.86, hose: 0x7a5a3c }], over: (p) => { knWaistband(p, { off: 4.8, hex: sun }), knBracer(p), knClavi(p, { hem: 66, hex: sun, mat: "wool" }); }, back: (p) => knCape(p, { hem: 84, wide: 17, hex: sun }), quiver: { hip: 1 }, hats: [H.east({ mail: 1 }), H.east({ mail: 1, hex: brz }), H.east({ mail: 1, hex: iron })], horse: { cloth: 1, tassels: 1 } },
        // Man and horse in scales, a face of silver, bands of iron to the fingers
        cataphract: { suit: () => ["rome", { body: "scales", hex: bright, trim: P.gold, low: 76, hem: 64, wool: sun, dye: 1, legs: shinIron }], over: (p) => { for (const k of xe) knManica(p, k, { hex: bright }); knSash(p, { mat: "damask", off: 5.2, tail: 0, hex: sun }); }, back: (p, o) => knCape(p, { hem: 62, wide: 23, mat: "damask", hex: sun, realm: o.r, border: 1 }), hats: [H.gallicMail({ hex: bright, crest: 1, trim: P.gold, mask: 0xe2e2de }), H.gallicMail({ hex: P.gold, crest: 1, trim: P.gold, mask: P.gold })], horse: { cloth: 0, bard: 2, neck: 0, tassels: 1, dress: (p, q, at) => knScaledHorse(p, at) } },
        // The healer: a priest in white, the shawl of his office in the army's colour, laurel in his hair
        monk: { suit: (v) => ["robe", { hex: [cream, bone, oat][v], hem: 8 }], over: (p) => { knClavi(p, { hem: 8, hex: sun, mat: "wool" }), knWaistband(p, { off: 3.6, hex: sun }), knKitbag(p, { off: 4, bag: 1 }); }, back: (p, o) => knPinned(p, { hem: 40, wide: 20, over: 1.8, hex: sun, pin: P.brass }), hats: [H.laurel(), H.hood("wool", sun, 1, { peak: 0 }), H.laurel()] },
        // The bearer of the standard: a lion's head on his own, its skin down his back
        herald: { suit: (v) => ["rome", { body: v % 2 ? "scales" : "mail", hex: v % 2 ? bronze : P.mail, wool: sun, dye: 1, legs: shin }], over: (p) => { knClavi(p, { hem: 62, hex: cream, dye: 0, mat: "wool" }), knPhalera(p, { off: 4.6 }), knScabbard(p, 54); }, back: (p) => { knHide(p, lion, { hem: 52, hug: 1 }), knShag(p, lion, { low: 139, over: 1.4, flat: 5, open: 0.8, rag: 4 }); }, hats: [H.beast(lion, 1)] },
        abbot: { suit: () => ["robe", { mat: "damask", hex: cream, stole: 1, sash: ["damask", sun, 1] }], back: (p, o) => knCape(p, { mat: "damask", hem: 12, wide: 26, hex: sun, realm: o.r, border: 1 }), hats: [knHat((p) => { p.on(4).use("damask", cream), p.loft([[167.6, 9.9, 10.6, 11.6, 0], [174, 10.8, 11.6, 12.4, 0], [181, 10.4, 11, 12, 0], [185.4, 6, 6.6, 7.4, 0], [187, 1, 1, 1, 0]], { seg: 14, smooth: 2, cap: "t" }), p.use("damask", sun, 1), p.loft([[167.4, 10.6, 11.4, 12.4, 0], [170.4, 10.8, 11.6, 12.6, 0]], { seg: 14, thick: 0.4 }), p.use("gild", P.gold), p.box(0, 191, 0, 1.4, 8, 1.4), p.box(0, 192, 0, 5, 1.4, 1.4); })] },
        // The general: bronze body of a hero, gold on it, the long cloak of command
        marshal: { suit: () => ["rome", { body: "muscle", hex: bright, metal: "steel", trim: P.gold, wool: cream, hem: 64, legs: [1.30, 0.92, 0.36], strips: 0x7a2c20 }], over: (p) => { knClavi(p, { hem: 64, hex: sun, mat: "wool" }), knScabbard(p, 60); }, back: (p, o) => knCape(p, { hem: 46, wide: 27, mat: "wool", hex: sun, realm: o.r, border: 1 }), hats: [H.gallic({ hex: P.gold, crest: 1, trim: P.gold })], horse: { cloth: 1, long: 1, bard: 2, tassels: 1 } },
      },
    });
  }
  // The crest in the panels and on the planted standards (08-ui, 05q) is drawn from an outline: give it the same eagle
  if (typeof nr === "function") {
    const crest = nr, line = (q, k) => '<path d="M' + q.map(([a, b]) => (25 + a * k * 1.18).toFixed(1) + " " + (25.4 - b * 1.18).toFixed(1)).join("L") + 'Z"/>', art = [knEagle.wing, knEagle.bolt].flatMap((q) => [line(q, 1), line(q, -1)]).join("") + line(knEagle.body, 1);
    nr = (i) => i === "rome" ? crest(i).replace(/(stroke-width="\.45">)[^]*?(<\/g><\/svg>)/, "$1" + art + "$2") : crest(i);
  }
  // Scales over the whole horse
  function knScaledHorse(p, { breed }) {
    knHorsePen(p, breed);
    const f = knBody(breed, p.far).f.trunk;
    p.on(knSkinBone).use("lames", knPot.bright);
    // Three sheets, each laced to a band of dyed leather that shows at its lower edge
    const sheet = [[-66, -30, 2.2], [-31, 24, 2.35], [23, 50, 2.1]], lay = (z0, z1, L, s, t, off, o) => { knOver(f, knMix(z0, z1, t), knMix(-L, L, s), off, o); return o; };
    knFacing(p, knBody(breed, p.far).f, () => { for (const [z0, z1, L] of sheet) p.grid(p.seg(20, 10), p.far ? 2 : 4, (s, t, o) => lay(z0, z1, L, s, t, 2.0, o), { thick: p.far ? 0 : 0.7 }); });
    p.use("damask", 1, 1);
    for (const [z0, z1, L] of sheet) for (const e of [0, 1]) p.tube(Array.from({ length: p.far ? 3 : 7 }, (_, i, q) => { const o = lay(z0, z1, L, e, i / (p.far ? 2 : 6), 2.4, {}); return [o.x, o.y, o.z]; }), [[1.0, 2.4]], { seg: 4, cap: "", up: [1, 0, 0] });
    knCrinet(p, { breed, hex: knPot.bright });
  }
