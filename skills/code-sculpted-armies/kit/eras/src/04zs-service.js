  // ===== Plain Service: the modern rifleman of Vale =====
  // Three outlines for Gate 1, all over the grey man's body and movements. The army's colour lies on plain cloth, never on a pattern.
  // Each has one big shape: 1 the vest over a shirt in the army's colour and a small pack, 2 the smock and a roll across the back, 3 the scarf, brassards and a tall pack with a coloured flap.
  var rsLook = 0; // 0 the grey man, 1 2 3 the outlines, a function (seed) => look, or "mix": all three in one squad
  var rsHem = 0.9; // the smock's cloth is this thick; clip.mjs sets 0, for a hollow shell has no inside
  var rsDice = (seed, k) => { let h = Math.imul((seed | 0) + 1 + k * 7919, 0x9e3779b1); h = Math.imul(h ^ h >>> 15, 0x85ebca6b), h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return (h ^ h >>> 16) >>> 0; };
  var rsMix = (seed) => 1 + rsDice(seed, 0) % 3;
  // What differs from man to man, whatever his outline: skin, hair, goggles, gloves, what hangs at his belt
  var rsSkins = [0xb88b69, 0x8a5f42, 0xc0946f, 0xa97c5c, 0x6b4630], rsHairs = [0x4a3626, 0x1c1512, 0x7a5a34, 0x2a1c14, 0x15110f];
  var rsOwn = (seed) => ({ face: rsDice(seed, 1) % 5, beard: [0, 1, 2, 0, 1][rsDice(seed, 2) % 5], gear: rsDice(seed, 3) % 3 });
  var rsPot = { cloth: 0xb5a67c, helm: 0x887e55, blot: 0x6b6340, dark: 0x45432f, web: 0x7a6b47, pouch: 0x695a3a, pack: 0x6c6a48, roll: 0x9a8a62, pocket: 0xa0916a, boot: 0x74583a, poly: 0x2c2f2c, glove: 0x94703f, skin: 0xc49a7a, edge: 0x9a8a5e, mag: 0x35393a, tab: 0xa8482f, leaf: 0x7f8252, dapple: 0x746640 };
  // Straps over the shoulder stay with the chest; bound to the neck they stood up beside the cheek when he aimed
  var rsStrap = (x, y) => y < 134 ? knTorsoBone(x, y) : [2, 3, 0];
  // ----- What a man has of his own (from his number): what covers his head, how he wears his sleeves, the shade of his kit, what he carries -----
  // All in one family of cloth. 18 bodies in all, so a company does not fill the memory with cloth of its own.
  var rsTones = [{}, { cloth: 0x9b966e, pocket: 0x87835d, blot: 0x5b5a37, leaf: 0xbcae7e, dapple: 0x65623c }, { cloth: 0xb2986b, pocket: 0x9c845a, blot: 0x705a3a, leaf: 0x7d7b4c, dapple: 0x745c38 }]; // trousers: sand, olive, brown
  var rsWebs = [{}, { web: 0x5d6040, pouch: 0x4e5136, pack: 0x5a5e40, edge: 0x8c8d60, mag: 0x9a8456, magRib: 0x6f5f3e }, { web: 0x96814f, pouch: 0x836d40, pack: 0x867650, edge: 0xb8a672 }]; // vest: brown, green, sand
  var rsKits = [ // [sleeves rolled, trousers, vest, knee pads (1 left, 2 right, 3 both), carries, scarf]
    [0, 0, 0, 3, "shovel", 0], [1, 1, 2, 1, "bandolier", 0], [0, 2, 1, 2, "bed", 0], [1, 0, 1, 3, "shovel", 0xb39a62], [0, 1, 0, 0, "bandolier", 0], [1, 2, 0, 1, "bed", 0x6f6a45],
    [0, 1, 0, 3, "", 0], [1, 0, 2, 1, "shovel", 0], [0, 2, 0, 2, "bandolier", 0xb39a62], [1, 1, 1, 3, "", 0], [0, 0, 1, 1, "shovel", 0], [1, 2, 2, 0, "bandolier", 0],
    [0, 2, 1, 3, "", 0], [1, 1, 0, 1, "", 0], [0, 0, 2, 2, "shovel", 0], [1, 2, 1, 3, "bandolier", 0], [0, 1, 2, 1, "bed", 0], [1, 0, 0, 0, "", 0]];
  var rsRoleKits = { gunner: [0, 1, 0, 3, "", 0], radio: [0, 2, 1, 3, "", 0], marksman: [0, 1, 0, 3, "", 0], rocket: [0, 2, 0, 3, "", 0] };
  var rsKitOf = (seed, look, gear) => (look - 1) * 6 + gear * 2 + rsDice(seed, 8) % 2;
  // Head: 0 a cloth cover, 1 a net with strips of cloth, 2 the bare painted shell, 3 a pale cover, 4 a soft hat (one man in nine)
  var rsHeadOf = (seed) => [0, 1, 2, 3, 1, 2, 0, 3, 4][rsDice(seed, 11) % 9];
  // Paints over what has been drawn since corner `from`: fn(x, y, z) gives [how much, colour (-1 the army's), light]. Earth lies on dyed cloth too. Costs no triangle
  function rsPaint(p, from, fn, only = -1) {
    for (let v = from, n = p.P.length / 3; v < n; v++) { if (only >= 0 && p.K[v * 4 + 3] !== only) continue; const q = fn(p.P[v * 3], p.P[v * 3 + 1], p.P[v * 3 + 2]); if (!q) continue; const [k, hex, l = 1] = q, c = hex < 0 ? [0.95, 0.95, 0.95] : hex ? knCol(hex) : null, i = v * 4; dyed = hex < 0 || p.C[i + 3] > 0.5, kc = !dyed ? k : hex < 0 ? k * k : Math.sqrt(k); for (let j = 0; j < 3; j++) p.C[i + j] = (c ? knMix(p.C[i + j], c[j], kc) : p.C[i + j]) * l; if (c) p.C[i + 3] = hex < 0 ? 0.95 * Math.sqrt(k) : p.C[i + 3] * (dyed ? 1 - k * k : 1 - k); } // (paint and dye do not go over at one pace, or the middle between them would be white)
  }
  var rsMud = 0x6f5a38, rsDust = 0xab9669, rsMetal = 0x9b9d94;
  // Blots of a second shade, a hand wide
  var rsBlot = (x, y, z) => knSmooth(0.1, 1.3, Math.sin(x * 0.29 + y * 0.12 + 1) + 0.8 * Math.sin(y * 0.23 - z * 0.27) + 0.7 * Math.sin((x + z) * 0.16 - y * 0.09 + 2));
  // A padded plate on the trunk: its rim is turned in and stitched, so it catches the light at the edge and is dark beside it
  function rsPad(p, a0, a1, y0, y1, off, o = {}) {
    if (p.far) return rsPanel(p, a0, a1, y0, y1, off, o); const { thick = 1.2, cut = 0, rows = 6, cols = 10 } = o, W = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.86), nu = cols + 2, nv = rows + 2;
    p.on(knTorsoBone).grid(nu, nv, (s, t, q, i, j) => { const e = i === 0 || j === 0 || i === nu || j === nv, r1 = i < 2 || j < 2 || i > nu - 2 || j > nv - 2, u = knClamp((i - 1) / cols), v = knClamp((j - 1) / rows), h = (a1 - a0) / 2 * (1 - cut * Math.max(0, (v - 0.6) / 0.4)), th = (a0 + a1) / 2 + (u * 2 - 1) * h, y = knMix(y0, y1, v), c = Math.cos(th); knWaist(y, W); const r = off - (e ? thick : r1 ? 0.35 : 0); q.x = (W[0] + r) * S(Math.sin(th)), q.y = y, q.z = W[3] + ((c > 0 ? W[1] : W[2]) + r) * S(c), q.shade = e ? 0.55 : r1 ? 1.28 : i === 2 || j === 2 || i === nu - 2 || j === nv - 2 ? 0.80 : 1; });
  }
  // A strip of torn cloth from a point outwards (net and cape of the marksman)
  function rsRag(p, x, y, z, nx, ny, nz, len, w, turn, hex) {
    let ax = -nz, az = nx, l = Math.hypot(ax, az) || 1; ax /= l, az /= l; const c = Math.cos(turn), s = Math.sin(turn), b = [ny * az, nz * ax - nx * az, -ny * ax], d = [ax * c + b[0] * s, b[1] * s, az * c + b[2] * s], e = [ax * -s + b[0] * c, b[1] * c, az * -s + b[2] * c];
    const X = [e[1] * d[2] - e[2] * d[1], e[2] * d[0] - e[0] * d[2], e[0] * d[1] - e[1] * d[0]], out = X[0] * nx + X[1] * ny + X[2] * nz; p.use("linen", hex), p.hang(4, () => p.grid(1, 2, (u, v, o) => { const g = (u - 0.5) * w * (1 - 0.55 * v), k = v * len, up = 0.4 + len * 0.34 * Math.sin(v * 2.0); o.x = x + d[0] * k + e[0] * g + nx * up, o.y = y + d[1] * k + e[1] * g + ny * up - len * 0.12 * v * v, o.z = z + d[2] * k + e[2] * g + nz * up, o.shade = 0.80 + 0.42 * v; }, { flip: out < 0 }));
  }
  var rsRags = [0x7d7a48, 0xa3925a, 0x666a40, 0xb9a66c, 0x7c643c];
  // Something that lies on the trunk at angle a0..a1, so far off the body
  function rsPanel(p, a0, a1, y0, y1, off, { thick = 1.2, cut = 0, lift = 0, rows = 6 } = {}) {
    const W = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.86);
    p.on(knTorsoBone).grid(p.seg(10, 4), p.far ? 3 : rows, (s, t, o) => { const h = (a1 - a0) / 2 * (1 - cut * Math.max(0, (t - 0.6) / 0.4)), th = (a0 + a1) / 2 + (s * 2 - 1) * h, y = knMix(y0, y1, t), c = Math.cos(th); knWaist(y, W); const r = off + lift * t; o.x = (W[0] + r) * S(Math.sin(th)), o.y = y, o.z = W[3] + ((c > 0 ? W[1] : W[2]) + r) * S(c); }, { thick });
  }
  // The chin strap lies on the cheek, before the ear, and goes round under the point of the chin; a second one runs behind the jaw. A buckle on the left
  function rsChin(p) {
    p.on(4).use("leather", 0x4b3d2a); const w = [0, 0, 0, 0], on = (k, a, y, e) => { knSkullAt(y, w); const c = Math.cos(a); return [k * Math.sin(a) * (w[0] + e), y, w[3] + c * ((c > 0 ? w[1] : w[2]) + e)]; };
    for (const k of xe) p.tube([on(k, 1.42, 166, 0.9), on(k, 1.25, 161, 0.7), on(k, 1.05, 156.4, 0.8), on(k, 0.6, 153.6, 0.9), [0, 152.4, 7.6]], [[0.75, 0.28]], { seg: 4, cap: "" }), p.far || p.tube([on(k, 2.1, 164, 0.9), on(k, 1.6, 158.6, 0.8), on(k, 1.1, 156, 0.9)], [[0.55, 0.25]], { seg: 4, cap: "" });
    if (!p.far) { const q = on(1, 1.12, 158, 1.2); p.use("steel", rsMetal), p.at(q[0], q[1], q[2], 0, 1.12, 0.2, () => p.box(0, 0, 0, 1.9, 1.3, 0.5)); }
  }
  // A soft hat with a brim all round, for the few who leave the helmet at the belt
  function rsHat(p) {
    const n = p.seg(26, 11), top = 182.4, lo = 169.6, at = (th, u, off, q) => { const c = Math.cos(th), g = u < 0.6 ? 1 + 0.05 * u : 1.03 * Math.pow(Math.max(0, 1 - ((u - 0.6) / 0.4) ** 2.8), 0.5); q.x = Math.sin(th) * (9.9 * g + off), q.z = -0.8 + c * ((c > 0 ? 11.2 : 11.8) * g + off), q.y = lo + (top - lo) * u + (c > 0 ? 0.9 : -0.8) * Math.abs(c) * (1 - u); return q; };
    p.on(4).use("linen", 0xa2946a), p.grid(n, p.far ? 5 : 9, (s, t, q) => { const th = Math.PI + s * knTau; at(th, t, 0.3 * Math.sin(th * 5 + 1) * t * (1 - t) * 3, q), q.shade = t > 0.5 && t < 0.64 ? 0.82 : 1; });
    p.use("wool", 1, 0.95), p.grid(n, 1, (s, t, q) => { at(Math.PI + s * knTau, 0.06 + t * 0.28, 0.5, q); });
    p.use("linen", 0xa2946a), p.grid(n, p.far ? 1 : 3, (s, t, q) => { const th = Math.PI + s * knTau; at(th, 0.03, 0.2 + t * 7.2, q), q.y -= t * t * (1.6 + 1.5 * Math.abs(Math.sin(th))) - 0.5 * t * Math.sin(th * 3 + 0.6), q.shade = t > 0.95 ? 1.2 : t > 0.6 ? 0.86 : 0.96; }, { thick: 0.7 });
    p.far || (p.use("leather", 0x4b3d2a), xe.forEach((k) => p.tube([[k * 9.6, 168, -1], [k * 8.7, 160, 1.5], [k * 6.6, 154.2, 5]], 0.35, { seg: 4, cap: "" })));
  }
  // The face: the common one, with days without sleep in it. Dark under the eyes, red on nose and cheekbones, dust where sweat has dried
  function rsFace(p, o) {
    const from = p.P.length / 3; knFace(p, { skin: rsSkins[o.face], hair: rsHairs[o.face], beard: o.beard, style: 9 }); if (p.far) return;
    rsPaint(p, from, (x, y, z) => { const a = Math.abs(x), g = (v, at, w) => Math.exp(-(((v - at) / w) ** 2)), front = knSmooth(2, 5, z), tired = g(a, 3.2, 1.8) * g(y, 162.6, 0.9) * front, red = Math.max(g(a, 5.2, 1.7) * g(y, 162, 1.7), g(a, 0, 1.4) * g(y, 161.6, 1.6)) * front, dirt = Math.max(knSmooth(155, 150, y), 0.8 * g(y, 168.4, 1.6) * front, 0.7 * knSmooth(0.5, 1, Math.sin(x * 0.9 + y * 0.7 + 1)) * front); return red > 0.35 ? [0.20 * red, 0x9c4a35, 1] : [0.34 * dirt, 0x6b543a, 1 - 0.34 * tired]; }, knMat.skin);
  }
  // Plain cloth without the long folds the light paints on cloaks (knHang): on trousers they shine like satin
  function rsFlat(p, build) { const h = p.hang; p.hang = function (k, fn) { return fn(), this; }; try { build(); } finally { p.hang = h; } }
  // Folds as cloth makes them where a limb bends: sharp valleys that run round the inside of the joint and die out on the outside.
  // leg: behind the knee, at the crotch and over the boot. arm: in the elbow, under the armpit and at the cuff. -1 the valley, about 0.5 the ridge
  function rsFold(k, leg) {
    const cut = (x) => 0.5 - 1.5 * Math.pow(1 - Math.abs(Math.sin(x)), 2.2);
    return (t, th) => {
      const c = Math.cos(th), s = Math.sin(th) * k, inside = leg ? 0.55 - 0.45 * c : 0.55 + 0.45 * c, at = (m, w) => Math.exp(-(((t - m) / w) ** 2));
      const joint = at(1.0, leg ? 0.20 : 0.30) * inside * cut(t * (leg ? 24 : 13) + c * 1.5 + k), end = (leg ? knSmooth(1.26, 1.48, t) : knSmooth(1.45, 1.75, t)) * 0.8 * cut(t * (leg ? 27 : 15) + Math.sin(th * 2 + k) * 0.9), top = (leg ? at(0.20, 0.17) * (0.65 + 0.35 * c) * cut(t * 19 + s * 2.1) : at(0.40, 0.24) * (0.75 - 0.25 * s) * cut(t * 12 + c * 1.6 + s * 0.8)) * 0.9;
      const long = 0.35 * at(leg ? 0.62 : 0.68, 0.2) * cut(th * 1.5 + t * 7 + k) * (Math.abs(th) < 3 ? 1 : 0) * knSmooth(3.1, 2.2, Math.abs(th));
      return joint + end + top + long;
    };
  }
  // ----- Roles: machine gunner, radio man, leader, marksman, rocket man beside the rifleman -----
  // Each is known from above by one thing: the long gun and the belt of brass, the tall set with its aerial, the cap in the army's colour,
  // the ragged cape of the marksman, the thick tube slanting over the back of the rocket man
  var rsRoleOf = () => "rifle"; // (seed) => "rifle" | "gunner" | "radio" | "leader" | "marksman" | "rocket"
  var rsSection = ["leader", "rifle", "gunner", "rifle", "radio", "marksman", "rocket", "rifle", "rifle"]; // nine men, and what each of them is
  var rsRoles = { gunner: { look: 1 }, radio: { look: 1 }, leader: { look: 3 }, marksman: { look: 2 }, rocket: { look: 1 }, rifle: {} };
  function rsBelt(p) { // the belt of cartridges, from the left shoulder to the right hip
    const W = [0, 0, 0, 0], at = (t) => { const y = 145 - 34 * t, x = 10.5 - 23 * t; knWaist(y, W); const w = W[0] + 6.4, z = W[3] + (W[1] + 7.2) * Math.sqrt(Math.max(0.04, 1 - (x / w) ** 2)); return [x, y, z]; }, n = p.far ? 5 : 17;
    p.on(rsStrap).use("linen", rsPot.dark), p.tube([[10.4, 152.6, -3], [11, 152.8, 3], at(0), at(0.25), at(0.5), at(0.75), at(1), [-19, 106, 2]], [[2.6, 0.5]], { seg: 4, up: [0, 0, 1] });
    p.use("brass", 0xb98f42); for (let i = 0; i < n; i++) { const t = i / n + 0.03, q = at(t); p.at(q[0], q[1], q[2] + 0.7, 0, Math.asin(knClamp(q[0] / 20, -1, 1)), 0.98, () => p.box(0, 0, 0, p.far ? 3 : 1.05, 6.2, 1.3)); }
  }
  function rsSet(p) { // the radio on his back: a tall box, knobs above, a long aerial, the handset on its cord
    p.on(2).use("linen", 0x4b4d37), p.loft([[101, 14, 7.4, 6.6, -23], [104, 15, 8.2, 7.4, -23], [147, 15, 8.2, 7.4, -23], [150, 14, 7.4, 6.6, -23]], { seg: 14, square: 6, cap: "bt" });
    p.use("wool", 1, 0.95), p.loft([[137, 16.3, 9.6, 8.6, -23], [141, 15.8, 9.0, 8.1, -23], [147.6, 15.6, 8.8, 7.9, -23], [150.6, 14.6, 8.0, 7.2, -23], [152, 12.4, 6.4, 5.8, -23]], { seg: p.far ? 14 : 28, square: 5, smooth: 1, cap: "t", fold: (th, t) => p.far ? 0 : 0.7 * Math.sin(th * 9 + 1) * (1 - t) });
    if (!p.far) { p.use("linen", rsPot.web); for (const k of xe) p.tube([[k * 9.5, 128, -32.2], [k * 9.5, 137, -33.0], [k * 9.5, 147.5, -32.0], [k * 9.3, 152, -28.6], [k * 9, 153, -23]], [[1.2, 0.3]], { seg: 4, cap: "", up: [1, 0, 0] }); } // the cover in the army's colour, seen from above
    p.use("linen", rsPot.web), xe.forEach((k) => p.box(k * 9.5, 116, -31, 2.4, 28, 1.0));
    p.on(2).at(-3.6, 113, -31.6, 0, Math.PI, 0, () => rsPouchIn(p, 10, 15, 5, "")), p.at(6.0, 113, -31.4, 0, Math.PI, 0, () => rsPouchIn(p, 6.4, 13, 4.6, "")), p.on(2);
    if (!p.far) { p.use("steel", 0x596066); for (const k of xe) p.tube([[k * 15.4, 102, -29], [k * 15.4, 129, -29]], 0.8, { seg: 6 }), p.tube([[k * 15.4, 102, -17], [k * 15.4, 129, -17]], 0.8, { seg: 6 }), p.tube([[k * 15.4, 116, -29], [k * 15.4, 116, -17]], 0.7, { seg: 5 }); xe.forEach((k) => p.at(k * 9.5, 128, -31.8, 0, Math.PI, 0, () => rsBuckle(p, 3.2, 3.6))); p.use("linen", rsPot.edge), p.box(0, 124.4, -31.2, 16, 1.4, 0.5); p.use("steel", 0x8d9499), p.tube([[2.6, 151, -21], [2.6, 153.4, -21]], 1.5, { seg: 8, cap: "bt" }); }
    p.use("bone", rsPot.poly), p.ball(-7.4, 152.6, -21, 1.7, 1.6, 1.7, 7, 4), p.ball(-2.6, 152.4, -21, 1.3, 1.3, 1.3, 7, 4), p.tube([[8.5, 150, -21], [8.5, 157, -21.4]], [1.5, 1.1], { seg: 6 });
    p.use("steel", 0x3c4045), p.tube([[8.5, 151, -21.4], [8.8, 185, -24], [9.4, 214, -30], [10.4, 236, -39]], [p.far ? 2.2 : 1.1, p.far ? 1.9 : 0.95, p.far ? 1.7 : 0.85, p.far ? 1.5 : 0.7], { seg: 5 }), p.use("linen", 0xd8cda6), p.ball(10.4, 236, -39, p.far ? 3.4 : 2, p.far ? 4.6 : 3, p.far ? 3.4 : 2, 7, 5);
    // Cord and handset. The cord belongs to his back at one end and to the handset at the other
    const c = rfClip; p.on((x, y, z) => [2, 24, z > 8 ? knSmooth(143, 129, y) : 0]).use("bone", 0x26282a), p.tube([[9, 146, -18], [13.4, 152, -9], [14.4, 152.6, 2], [14.2, 146, 13], [14.4, 135.6, 19], [c[0] + 0.4, c[1] - 11, c[2]], [c[0], c[1] - 8, c[2]]], 0.55, { seg: 4 });
    p.on(24), p.tube([[c[0], c[1] - 7.6, c[2]], [c[0], c[1], c[2]], [c[0], c[1] + 8.6, c[2]]], [[1.7, 1.5]], { seg: 7, up: [0, 0, 1] }), p.box(c[0], c[1] + 8.4, c[2] + 0.4, 4.4, 4.6, 4.4), p.box(c[0], c[1] - 7.6, c[2] + 0.4, 4.0, 4.0, 4.0);
  }
  function rsBarrelBag(p) { // the spare barrel in its long bag, from the right hip up over the left shoulder: his outline from every side
    p.on(2).use("linen", 0xa3935f), p.tube([[-20.6, 90, -29], [-19.6, 92, -29.4], [-6, 111, -30.4], [6, 129.6, -30], [18.6, 149, -27], [21, 152.6, -26.6], [21.8, 153.8, -26.6]], [3.2, 4.4, 4.5, 4.2, 4.3, 3.8, 2.4], { seg: p.far ? 6 : 10 });
    if (!p.far) p.use("leather", rsPot.dark), p.tube([[16.6, 146, -27.3], [19.8, 150.8, -26.8], [21.2, 152.9, -26.6], [22.2, 154.4, -26.6]], [4.7, 4.5, 3.9, 2.0], { seg: 10 }), p.use("linen", rsPot.dark), p.tube([[-8, 107, -34.6], [-7, 110, -36.4], [2, 123, -36.6], [4, 125, -34.4]], [[1.1, 0.4]], { seg: 4 }), p.on(rsStrap), p.tube([[-18.8, 97, -25], [-19.6, 104, -8], [-18.2, 106, 5], [-14, 121, 15.4], [-2, 137, 19.0], [8.6, 150.8, 10.4], [11.6, 154, -2], [15, 150, -20]], [[1.3, 0.4]], { seg: 4, up: [0, 0, 1] }), p.on(2);
    p.far || (p.use("linen", 0x2b2c26), p.tube([[-18.6, 93.4, -34.4], [17.6, 147.4, -32.4]], 0.45, { seg: 4 }));
    p.use("leather", rsPot.dark); for (const t of [0.16, 0.5, 0.84]) { const a = [-19.6 + 38.2 * t, 92 + 57 * t, -30 + 2 * t], b = [a[0] + 1.4, a[1] + 2.1, a[2] + 0.07]; p.tube([a, b], 4.9, { seg: p.far ? 6 : 9 }); }
  }
  function rsLeaderGear(p) { // field glasses on the chest, map case at the hip, a small flat bag behind
    const z = 19.6; p.on(2).use("bone", rsPot.poly); for (const k of xe) p.tube([[k * 2.7, 137.6, z], [k * 2.9, 133, z + 0.6], [k * 3.2, 128.6, z + 1]], [1.8, 2.1, 2.7], { seg: 8 }); p.box(0, 134.4, z + 0.2, 3, 3.4, 2);
    p.use("leather", rsPot.dark), xe.forEach((k) => p.tube([[k * 3, 137, z - 0.5], [k * 6.6, 146, 14.5], [k * 7.6, 152.4, 6]], [[0.8, 0.3]], { seg: 4 }));
    p.on(knTorsoBone).at(-19.4, 95, 4, 0, -1.35, 0.06, () => rsPouchIn(p, 13.5, 17, 4.2, "bag"));
    p.on(rsStrap).use("leather", rsPot.dark), p.tube([[-18.6, 104, 3], [-17, 122, 13], [-4, 138, 17.4], [8.6, 150.8, 9], [10.6, 153.4, -2], [2, 143, -17.6], [-12, 122, -17], [-19, 104, -1]], [[1.3, 0.45]], { seg: 4, up: [0, 0, 1] });
  }
  // The leader's cap: soft crown in the army's colour, peak, headset over it with a small microphone before the mouth
  function rsCap(p) {
    const n = p.seg(26, 11), top = 182, lo = 170.4, at = (th, u, off, q) => { const c = Math.cos(th), g = u < 0.55 ? 1 + 0.10 * u : 1.055 * Math.pow(Math.max(0, 1 - ((u - 0.55) / 0.45) ** 2.6), 0.5); q.x = Math.sin(th) * (9.9 * g + off), q.z = -0.9 + c * ((c > 0 ? 11.3 : 11.9) * g + off), q.y = lo + (top - lo) * u + (c > 0 ? 1.0 : -0.8) * Math.abs(c) * (1 - u); return q; };
    p.on(4).use("linen", 1, 0.95), p.grid(n, p.far ? 5 : 9, (s, t, q) => { const th = Math.PI + s * knTau; at(th, t, 0.25 * Math.sin(th * 4 + 1) * t * (1 - t) * 3, q), q.shade = t < 0.24 ? 0.84 : t > 0.52 && t < 0.62 ? 0.86 : 1; }, { thick: 0.8 });
    p.use("linen", 0xc9b98c), p.grid(n, 1, (s, t, q) => { at(Math.PI + s * knTau, 0.03 + t * 0.24, 0.5, q); }, { thick: 0.4 }); // the sand band parts the cap from the shoulders
    p.use("linen", 0.80, 0.95), p.grid(p.seg(12, 6), 3, (s, t, q) => { const a = (s - 0.5) * 2.1, e = t * 7.8 * Math.pow(Math.cos(a * 0.72), 0.8); at(a, 0.04, 0.5 + e, q), q.y -= e * 0.30 + 0.6 * Math.abs(Math.sin(a)) * t; }, { thick: 0.8 });
    p.use("bone", rsPot.poly), p.tube(Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - 0.5) * Math.PI * 1.02; return [Math.sign(a) * 12.1 * Math.abs(Math.sin(a)) ** 0.62, 166 + 17.2 * Math.max(0, Math.cos(a)) ** 0.62, -1.6]; }), [[1.3, 0.5]], { seg: 4, up: [0, 0, 1] });
    for (const k of xe) rsEar(p, k, 0x6d6644); if (p.far) return;
    p.use("linen", 0x55523a), p.grid(5, 1, (s, t, q) => { at((s - 0.5) * 0.62, 0.32 + t * 0.26, 0.75, q); }, { thick: 0.4 }), p.use("linen", rsPot.edge), p.grid(3, 1, (s, t, q) => { at((s - 0.5) * 0.34, 0.39 + t * 0.12, 1.1, q); }, { thick: 0.3 }); // a badge on the brow
    p.use("linen", 0.62, 0.95); for (const a of [-2.4, -1.2, 0, 1.2, 2.4]) p.tube([0.30, 0.50, 0.68, 0.84, 0.95].map((u) => { const q = at(a, u, 0.25, {}); return [q.x, q.y, q.z]; }), 0.22, { seg: 3, cap: "" }); // seams of the crown
    p.use("bone", 0x26292a), p.box(-9.8, 172.4, -1.4, 1.8, 3.0, 2.6), p.box(9.8, 172.4, -1.4, 1.8, 3.0, 2.6);
  }
  // ----- What riflemen carry on the back or across the chest -----
  function rsShovel(p, look) { // short, its blade up: beside the pack, or across the back of the tall one
    const a = look === 3 ? [-9, 104, -37.2] : look === 2 ? [-10, 100, -35.4] : [-17.6, 98, -23], b = look === 3 ? [6, 141, -36.6] : look === 2 ? [7, 134, -34.8] : [-15.4, 137, -24.4], m = (t) => a.map((v, i) => v + (b[i] - v) * t), d = [b[0] - a[0], b[1] - a[1]], tilt = -Math.atan2(d[0], d[1]);
    p.on(2).use("wood", 0xa9834f), p.tube([a, m(0.5), b], p.far ? 1.7 : 1.25, { seg: 6 }), p.far || p.at(a[0], a[1], a[2], 0, 0, tilt, () => p.tube([[-3.4, -0.6, 0], [3.4, -0.6, 0]], p.far ? 1.7 : 1.3, { seg: 5 }));
    p.at(b[0], b[1], b[2], 0, 0, tilt, () => { p.use("leather", 0x5c6152), p.grid(p.far ? 2 : 6, p.far ? 2 : 6, (s, t, o) => { const w = 6.6 * (t < 0.17 ? 0.75 + t * 1.5 : 1 - 0.92 * Math.pow(knClamp((t - 0.55) / 0.45), 1.7)), u = s * 2 - 1; o.x = u * w, o.y = -2 + t * 19, o.z = -1.2 - 1.2 * (1 - u * u), o.shade = Math.abs(u) > 0.9 || t > 0.95 ? 2.4 : 1; }, { thick: p.far ? 0 : 0.7, flip: true, back: ["leather", 0x9aa08a] }); });
    p.far || (p.use("leather", rsPot.dark), [0.3, 0.72].forEach((t) => { const q = m(t); p.box(q[0], q[1], q[2] + 0.6, 4.2, 1.6, 3.6); }));
  }
  function rsBandolier(p) { // pockets of cloth on a strap from the left shoulder to the right hip
    const W = [0, 0, 0, 0], at = (t) => { const y = 145 - 32 * t, x = 10.5 - 23 * t; knWaist(y, W); const w = W[0] + 7, z = W[3] + (W[1] + 8.0) * Math.sqrt(Math.max(0.04, 1 - (x / w) ** 2)); return [x, y, z]; };
    p.on(rsStrap).use("linen", 0xb7a470), p.tube(p.far ? [[11, 153, 2], at(0), at(0.5), at(1)] : [[10.4, 152.8, -3], [11, 153, 3], at(0), at(0.25), at(0.5), at(0.75), at(1), [-19.4, 107, 2]], [[p.far ? 3.3 : 2.5, 0.7]], { seg: p.far ? 3 : 4, up: [0, 0, 1], cap: p.far ? "" : "bt" }); if (p.far) return;
    for (let i = 0; i < 5; i++) { const q = at(0.09 + i * 0.19), turn = Math.asin(knClamp(q[0] / 21, -1, 1)); p.at(q[0], q[1], q[2] + 0.9, 0, turn, 0.95, () => { p.use("linen", 0xa8935c), p.box(0, 0, 0, 5.4, 6.4, 2.2), p.use("linen", 0xc4b27e), p.box(0, 1.9, 0.3, 5.7, 2.8, 2.3), p.use("steel", rsMetal), p.ball(0, 0.7, 1.6, 0.55, 0.55, 0.4, 5, 3); }); }
  }
  function rsBed(p, hex) { // a blanket rolled under the pack
    p.on(2).use("wool", hex), p.tube([[-17.4, 103, -24], [-16.8, 103, -24], [-8, 103, -24.4], [8, 103, -24.4], [16.8, 103, -24], [17.4, 103, -24]], [4.2, 5.1, 5.3, 5.3, 5.1, 4.2], { seg: 9 }), p.use("leather", rsPot.dark), xe.forEach((k) => p.tube([[k * 9 - 0.9, 103, -24.4], [k * 9 + 0.9, 103, -24.4]], 5.75, { seg: 9, cap: "" }));
  }
  // ----- Pistol and grenades of everyone but the gunner. The pistol itself is a piece of its own: these are the places it goes by -----
  var rsHolsterAt = [-20.4, 85, 1], rsNadesAt = [[14.2, 110.5, 15.0], [14.6, 119.5, 14.8]]; // middle of the pistol's grip in the holster (thigh, bone 14), middles of the grenades (body)
  var rsPress = (t, th) => 3.4 * knSmooth(0.08, 0.20, t) * knSmooth(0.60, 0.48, t) * knSmooth(0.3, 0.8, -Math.sin(th)); // the straps draw his trousers in, there it lies
  function rsHolster(p) { // open above and behind, where the grip stands out; barrel down, two straps round the thigh, one up to the belt
    p.on(14).use("leather", 0x4a3a28);
    p.at(-20.5, 77, 4.4, 0, 0.30, 0.02, () => { p.loft([[-10, 1.3, 1.9, 1.7, 0.6], [-8.6, 1.8, 2.7, 2.3, 0.4], [2, 2.0, 3.0, 3.0, 0], [8.6, 2.1, 3.3, 3.5, 0]], { seg: 10, square: 3.2, cap: "b", shade: (th, t) => t > 0.9 ? 1.35 : 0.95 }); if (!p.far) p.use("linen", rsPot.web), p.box(0.7, -1, 0, 1.6, 15, 8.4), p.use("leather", 0x6b5236), p.box(-2.1, 4.6, 0.6, 0.6, 1.8, 6.4), p.use("steel", rsMetal), p.ball(-2.5, 4.6, 2.6, 0.7, 0.7, 0.7, 5, 3); });
    p.use("linen", rsPot.web), knLimb(p, -1, true, 0.33, 0.545, (u, th) => 3.0 - rsPress(u, th) * 0.55, { seg: p.far ? 3 : 6, step: p.far ? 0.11 : 0.045, thick: 0.9, arc: [-Math.PI / 2 - 0.50, -Math.PI / 2 + 0.62] });
    if (p.far) return; p.use("linen", rsPot.dark); for (const t of [0.36, 0.47]) knLimb(p, -1, true, t, t + 0.045, (u, th) => 2.9 - rsPress(u, th) * 0.55, { seg: 11, step: 0.045 });
    p.on((x, y) => [0, 14, knSmooth(rfSkin.hem[0], rfSkin.hem[1], y)]).tube([[-18.6, 101, 3.4], [-19.6, 95, 3.8], [-20.2, 90, 4.0], [-20.4, 84, 4.4]], [[0.4, 2.0]], { seg: 4, up: [0, 0, 1], cap: "" });
  }
  function rsNades(p) { if (p.far) return;
    for (const [x, y, z] of rsNadesAt) p.on(knTorsoBone).at(x, y, z, 0, 0.75, 0, () => { p.use("steel", 0x46512f), p.ball(0, 0, 0, 2.7, 3.2, 2.7, 9, 6), p.use("steel", 0x8f8a62), p.tube([[0, 2.6, 0], [0, 4.5, 0]], [1.2, 1.0], { seg: 6 }), p.use("steel", 0x6e7450), p.box(1.1, 4.4, 0.6, 3.2, 0.6, 1.2), p.box(2.7, 1.9, 0.6, 0.6, 5.0, 1.2), p.use("linen", rsPot.dark), p.tube([[0, -1.4, 0], [0, 0.2, 0]], 2.95, { seg: 9, cap: "" }); });
  }
  // ----- Marksman: net and strips of cloth over helmet, nape and shoulders -----
  function rsCowl(p) {
    rsHelmet(p, 2, 1, 1, 0); const r = knRand(11), n = p.mass ? 0 : p.far ? 6 : 34; // what hangs down behind and beside his face
    p.on((x, y) => y > 161 ? [4, 4, 0] : [3, 4, knSmooth(150, 161, y)]).use("linen", 0x5f5f3d);
    p.grid(p.seg(18, 7), p.far ? 1 : 4, (s, t, q) => { const a = 0.95 + s * (knTau - 1.9), y = knMix(152.2 + 1.2 * Math.sin(s * 37), 167.4, t), e = 1 - t; q.x = Math.sin(a) * (11.5 + 1.0 * e), q.y = y, q.z = -0.8 + Math.cos(a) * ((Math.cos(a) > 0 ? 11 : 13.4) + 1.0 * e), q.shade = 0.8 + 0.25 * Math.sin(s * 40 + t * 3); });
    for (let i = 0; i < n; i++) { const a = 1.0 + (i + r()) / n * (knTau - 2.0), y = 155 + r() * 12; rsRag(p, Math.sin(a) * 12, y, -0.8 + Math.cos(a) * 13.2, Math.sin(a), 0.2, Math.cos(a), p.far ? 9 : 5.5, p.far ? 5 : 2.6, 1.57 * (Math.sin(a) < 0 ? -1 : -1) + (r() - 0.5) * 1.2, rsRags[r() * 5 | 0]); }
  }
  function rsCape(p) {
    const cloth = 0x67663f, r = knRand(23);
    p.use("linen", cloth), xe.forEach((k) => { p.use("linen", cloth), knLimb(p, k, false, -0.14, 0.50, (t, th) => 3.9 + 0.5 * Math.sin(th * 5 + t * 9), { seg: 12, step: 0.12, folds: 0.4, shade: (t, th) => 0.92 + 0.14 * Math.sin(th * 7 + t * 23) }); });
    p.on((x, y) => y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knCoatBone(x, y)).loft([[125, 20.6, 18.8, 18.2, -0.6], [134, 20.8, 19.4, 18.2, -0.6], [141, 19.4, 18.2, 17.0, -0.8], [147, 15.6, 14.4, 13.2, -0.8], [152.6, 11.4, 10.6, 11.2, -0.8], [155.4, 9.8, 9.4, 10.2, -0.6]], { seg: 20, square: 2.4, smooth: 1, tilt: 0.14, fold: (th, t) => 0.6 * Math.sin(th * 7 + t * 4) * (1.2 - t), shade: (th, t) => 0.9 + 0.16 * Math.sin(th * 9 + t * 15) });
    const N = p.mass ? 0 : p.far ? 12 : 170;
    for (let i = 0; i < N; i++) { const hex = rsRags[r() * 5 | 0], len = (p.far ? 10 : 6.6) * (0.7 + 0.6 * r()), w = p.far ? 6 : 2.7, k = i % 2 ? 1 : -1;
      if (i % 5 < 2) { const t = 0.10 + 0.36 * r(), th = k * (0.1 + 2.7 * r()), q = knLimbPoint(k, false, t, th, 4.0), s = Math.sin(th), c = Math.cos(th); p.on(knArmBone(k)); rsRag(p, q[0], q[1], q[2], s * 0.97, 0.2, c, len, w, -1.57 + (r() - 0.5) * 1.1, hex); }
      else { const low = i % 5 === 4 || i % 10 === 3, th = r() * knTau, y = (low ? 125.5 + 2 * r() : 129 + 22 * r()) + 2.6 * Math.cos(th), u = knSmooth(141, 153, y), a = Math.sin(th), c = Math.cos(th); p.on(knCoatBone); rsRag(p, a * knMix(20.6, 12, u), y, -0.6 + c * knMix(c > 0 ? 19 : 18, 11, u), a * 0.9, 0.25 + 0.6 * u, c * 0.9, len, w, -1.57 + (r() - 0.5) * 1.1, hex); } }
  }
  function rsBody(p, look, gear = 0, role = "rifle", kit = -1) {
    const K = rsKits[kit] || rsRoleKits[role] || [0, 0, 0, 3, "", 0], was = { ...rsPot }; Object.assign(rsPot, rsTones[K[1]], rsWebs[K[2]]); try { rsBody1(p, look, gear, role, K); } finally { Object.assign(rsPot, was); }
  }
  // A sleeve rolled above the elbow; the bare forearm is a piece of its own, or every body would be needed in five skins
  function rsBareArms(p, face) { p.use("skin", rsSkins[face]); const from = p.P.length / 3; for (const k of xe) knLimb(p, k, false, 0.94, p.far ? 1.96 : 1.86, 0.1, { seg: p.far ? 7 : 9, step: p.far ? 0.4 : 0.22 }); rsPaint(p, from, (x, y, z) => [0.22 * knSmooth(0.2, 0.9, Math.sin(y * 0.5 + z * 0.7)) + 0.12, 0x6b5136, y < 93 ? 0.85 : 1]); }
  function rsBody1(p, look, gear, role, [roll, , , pads, carries, scarf]) {
    const c = rsPot.cloth, smock = look === 2, hem = smock ? 87 : 97;
    const lit = (v) => Math.max(0.42, 1 + (v < 0 ? 0.72 : 0.22) * v), armed = role !== "gunner", rolled = roll ? 1 : 0; let from = p.P.length / 3; const mark = () => { from = p.P.length / 3; };
    p.use("linen", c), rsFlat(p, () => xe.forEach((k) => { const f = rsFold(k, 1); knLimb(p, k, true, 0, 1.66, (t, th) => 0.7 - (k < 0 && armed ? rsPress(t, th) : 0) - 2.8 * knSmooth(0.14, 0, t) + 1.8 * knSmooth(0.1, 0.6, t) + 1.9 * knSmooth(1.30, 1.52, t) + (p.far ? 0 : 1.2 * f(t, th)), { seg: p.far ? 12 : 22, step: p.far ? 0.2 : 0.05, folds: 0.4, bag: 0.9, seed: k, shade: (t, th) => lit(f(t, th)) }); })), p.use("linen", c), knRumpRf(p, 1.3);
    // Two shades of cloth, earth on the knees (the right one he kneels on) and shins, dust on the seat
    rsPaint(p, from, (x, y, z) => { const knee = Math.exp(-(((y - 48) / 7.5) ** 2)) * knSmooth(-2, 6, z), low = knSmooth(44, 24, y), b = rsBlot(x, y, z); const c = rsCamo(x * 1.45, y * 1.45, z * 1.45); return knee > 0.5 || low > 0.9 ? [Math.min(0.85, knee * (x < 0 ? 0.95 : 0.55) + low * 0.36), rsMud, 1 - 0.10 * b] : c < 0 ? [1, rsPot.dapple, 1] : c > 0 ? [0.9, rsPot.leaf, 1] : [0.2 * b, rsPot.blot, y > 88 ? 0.9 : 1]; });
    if (!p.far) p.on(0).use("linen", rsPot.pocket), p.tube([[0, 98, 12.6], [0, 92, 12.7], [0.2, 86, 10.6]], [[0.9, 0.35]], { seg: 4 });
    // Seams, a second layer on knee and seat, the drawstring over the boot
    if (!p.far) for (const k of xe) { const side = k * Math.PI / 2; p.use("linen", rsPot.pocket), knLimb(p, k, true, 0.80, 1.32, (t) => 4.5 - 0.9 * Math.abs((t - 1.06) / 0.26) ** 4, { seg: 8, step: 0.05, thick: 0.4, arc: [-1.0, 1.0] }), p.use("linen", rsPot.edge), knLimb(p, k, true, 0.80, 0.815, 4.2, { seg: 8, step: 0.02, thick: 0.2, arc: [-1.0, 1.0] }), knLimb(p, k, true, 1.30, 1.315, 4.2, { seg: 8, step: 0.02, thick: 0.2, arc: [-1.0, 1.0] }), p.use("linen", rsPot.dapple), knLimb(p, k, true, 0.80, 1.50, 4.1, { seg: 1, step: 0.05, thick: 0.4, arc: [side - 0.05, side + 0.05] }); }
    // Pockets on the thighs, pads on the knees
    for (const k of armed ? [1] : xe) { const side = k > 0 ? Math.PI / 2 : -Math.PI / 2; p.use("linen", rsPot.cloth), knLimb(p, k, true, 0.42, 0.78, (t) => 3.5 - 1.3 * knSmooth(0.70, 0.78, t), { seg: 5, step: 0.09, thick: 1.0, arc: [side - 0.62, side + 0.62] }), p.use("linen", rsPot.pocket), knLimb(p, k, true, 0.40, 0.53, 4.0, { seg: 5, step: 0.07, thick: 0.5, arc: [side - 0.68, side + 0.68] }); if (p.far) continue;
      p.use("linen", rsPot.dapple), knLimb(p, k, true, 0.535, 0.77, (t) => 3.75 - 1.3 * knSmooth(0.70, 0.78, t), { seg: 1, step: 0.05, thick: 0.3, arc: [side - 0.07, side + 0.07] }), p.use("bone", 0x33352c); for (const e of xe) { const q = knLimbPoint(k, true, 0.495, side + e * 0.42, 4.6); p.on(k > 0 ? 11 : 14).ball(q[0], q[1], q[2], 0.6, 0.6, 0.6, 6, 4); } }
    xe.forEach((k) => { if (!(pads & (k > 0 ? 1 : 2))) return; rsKnee(p, k); });
    if (armed) rsHolster(p); mark();
    // High boots with a thick sole
    knFeet(p, rsPot.boot, { high: 1.5 }), p.use("leather", rsPot.boot), xe.forEach((k) => knLimb(p, k, true, 1.6, 2.02, 2.0, { seg: 9, step: 0.14 }));
    rsPaint(p, from, (x, y, z) => [y < 9 ? 0.45 * knSmooth(9, 3, y) : 0, rsMud, z > 15 && y > 4 ? 1.25 : y > 20 ? 0.9 : 1.05]);
    p.use("leather", rsPot.dark), xe.forEach((k) => knLimb(p, k, true, 1.56, 1.62, 2.5, { seg: 9, step: 0.05 }));
    if (!p.far) { p.use("linen", 0x2b2620); for (const k of xe) { for (let i = 0; i < 4; i++) p.on(k > 0 ? 12 : 15).at(k * 10.2, 25 - i * 4, 6.6 - i * 0.2, 0, k * 0.1, (i % 2 ? 1 : -1) * 0.22, () => p.box(0, 0, -0.5, 3.6, 0.6, 0.5)); p.on(k > 0 ? knB.footL : knB.footR).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => { for (let i = 0; i < 3; i++) p.box(0, 8.9 - i * 1.3, 4.6 + i * 2.5, 3.4, 0.5, 0.6); p.use("leather", rsPot.boot), p.ball(0, 3.2, 14.6, 5.3, 3.6, 5.6, 10, 6), p.use("linen", 0x2b2620); }); } }
    p.use("leather", 0x231d18); for (const k of xe) p.on(k > 0 ? knB.footL : knB.footR).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => { p.loft([[0.1, 4.7, 20.6, 9.0, 0], [2.3, 5.1, 21.0, 9.4, 0]], { seg: 12, square: 2.7, cap: "bt" }); });
    // Smock or shirt in one piece with its sleeves
    const own = look === 3 ? [c, 0] : [1, 0.95], end = rolled ? 0.99 : 1.9; mark();
    p.use("linen", ...own), rsFlat(p, () => xe.forEach((k) => { const f = rsFold(k, 0); knLimb(p, k, false, -0.14, end, (t, th) => 1.9 * (1 - 0.34 * knSmooth(1.5, 1.88, t)) + (p.far ? 0 : 1.35 * f(t, th)), { seg: 12, step: p.far ? 0.2 : 0.055, folds: 0.5, bag: 0.9, seed: k * 3 + 1, shade: (t, th) => lit(f(t, th)) }), rolled ? knLimb(p, k, false, 0.85, 1.01, (t, th) => 2.7 + 1.5 * Math.sin(Math.PI * knClamp((t - 0.85) / 0.16)) + 0.25 * Math.sin(th * 3 + k), { seg: p.far ? 8 : 12, step: p.far ? 0.08 : 0.032, shade: (t) => 0.78 + 0.42 * Math.sin(Math.PI * knClamp((t - 0.85) / 0.16)) }) : p.far || knLimb(p, k, false, 1.80, 1.91, 2.0, { seg: 10, step: 0.05, thick: 0.6 }); }));
    // Sun on the shoulders, sweat under the arms, earth on the elbows
    rsPaint(p, from, (x, y, z) => { const a = Math.abs(x), pit = Math.exp(-(((a - 16.5) / 3) ** 2) - (((y - 131) / 7) ** 2)), elbow = Math.exp(-(((y - 114) / 6) ** 2)) * knSmooth(-1, -5, z); return [0.60 * elbow + (y < 96 ? 0.2 : 0), rsMud, (y > 140 ? 1.10 : 1) * (1 - 0.42 * pit)]; });
    // A pocket with its flap on the upper arm, and the seam of the shoulder
    if (!p.far && look !== 3) xe.forEach((k) => { const side = k * Math.PI / 2, on = (t0, t1, off, w, v) => (p.use("linen", v, 0.95), knLimb(p, k, false, t0, t1, off, { seg: 4, step: 0.08, thick: 0.6, arc: [side - w, side + w] })); on(0.44, 0.76, 3.3, 0.62, 0.86), on(0.42, 0.53, 3.9, 0.68, 0.70); });
    if (look === 3) p.use("wool", 1, 0.95), xe.forEach((k) => knLimb(p, k, false, -0.14, 0.62, 3.5, { seg: 12, step: 0.12, thick: 0.6, folds: 0.3 })); // broad brassards on both shoulders
    p.far || rolled || (p.use("linen", look === 3 ? rsPot.pocket : 0.72, look === 3 ? 0 : 0.95), xe.forEach((k) => knLimb(p, k, false, 0.84, 1.18, (t) => 2.9 - 0.8 * Math.abs((t - 1.01) / 0.17) ** 3, { seg: 6, step: 0.06, thick: 0.5, arc: [Math.PI - 1.0, Math.PI + 1.0] })));
    mark(), p.use("linen", ...(smock || rolled && look === 1 ? own : [c, 0])), knCoat(p, { hem, off: smock ? 2.6 : 1.7, flare: smock ? 1.7 : 0.4, belt: 104, thick: smock ? rsHem : 0, folds: smock ? 0.5 : 0.28, blouse: 0.5, seed: 2 });
    rsPaint(p, from, (x, y, z) => { const wet = knSmooth(143, 150, y) + 0.8 * Math.exp(-((x / 6) ** 2)) * knSmooth(0, -6, z) * knSmooth(108, 122, y) + 0.7 * Math.exp(-(((Math.abs(x) - 17) / 4) ** 2) - (((y - 130) / 7) ** 2)); const yoke = knSmooth(10, 13, Math.abs(x)) * knSmooth(122, 130, y), l = 1 - 0.34 * Math.min(1, wet); return yoke ? [yoke, -1, l] : [y < 92 ? 0.3 * rsBlot(x, y, z) : 0, rsMud, l]; }); // (the yoke of the shirt has the colour of the sleeve head, so a lifted arm shows no patch of another cloth)
    p.use("wool", ...(role === "leader" ? [0xae9a68, 0] : look === 3 ? [1, 0.95] : [rsPot.dark, 0]));
    if (look === 3) p.on((x, y) => y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knTorsoBone(x, y)).loft([[143, 14.6, 13.6, 11.4, -0.6], [146, 15.2, 14.2, 12.2, -0.8], [150, 12.8, 12.0, 11.4, -0.8], [153.4, 9.6, 9.0, 9.8, -0.6], [154, 8.2, 7.8, 8.6, -0.5]], { seg: 16, smooth: 2, fold: (th, t) => 0.55 * Math.sin(th * 5 + t * 5) }); // a scarf laid round the neck
    else if (scarf) p.use("wool", scarf).on((x, y) => y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knTorsoBone(x, y)).loft([[145, 13.4, 13.2, 11.8, -0.6], [148.4, 13.2, 12.8, 11.8, -0.8], [152.4, 10.4, 9.8, 10.2, -0.7], [155, 8.4, 8.0, 8.8, -0.5]], { seg: 16, smooth: 2, fold: (th, t) => 0.6 * Math.sin(th * 5 + t * 6) });
    else p.on(knTorsoBone).loft([[148.4, 10.6, 8.2, 9.6, -1.4], [152.4, 8.6, 7.8, 9.0, -0.9], [155.2, 8.1, 7.7, 8.6, -0.5]], { seg: 13, thick: 0.6 });
    rsCarrier(p, look, gear, role, carries, smock);
    rsWaist(p, smock), p.use("linen", rsPot.pouch), gear === 2 || rsPouch(p, 1.62, 97.5, smock ? 2.4 : 1.8, 11, 15, 5.4, role === "gunner" ? "" : "bag"), carries === "bed" || rsPouch(p, Math.PI + 0.62, 99, smock ? 2.2 : 1.6, 9, 9, 5.4);
    if (armed) rsNades(p);
    if (gear === 2) { p.on(knTorsoBone).use("linen", rsPot.pouch), p.at(18.4, 96, -4, 0, 0, 0, () => p.loft([[-7, 3.0, 5.2, 5.2, 0], [4, 3.2, 5.6, 5.6, 0], [7, 1.6, 2.4, 2.4, 0]], { seg: 10, square: 2.8, smooth: 2, cap: "bt" })), p.use("bone", rsPot.poly), p.ball(18.4, 104, -4, 1.6, 1.4, 1.6, 7, 4); }
    if (rolled && !p.far) { p.use("leather", 0x7a5c33), xe.forEach((k) => knLimb(p, k, false, 1.74, 1.88, 1.3, { seg: 9, step: 0.08 })); if (!p.far) { p.use("leather", 0x2e2a24), knLimb(p, 1, false, 1.62, 1.68, 0.8, { seg: 9, step: 0.06 }); const q = knLimbPoint(1, false, 1.65, 1.4, 1.1); p.use("steel", rsMetal), p.ball(q[0], q[1], q[2], 0.7, 1.3, 1.3, 7, 4); } } // the cuff of the glove, and a watch
    mark(), knHands(p, { skin: rsPot.skin, open: 0 }, ["leather", rsPot.glove]), rsPaint(p, from, (x, y, z) => { const a = Math.abs(x), dark = y < 84.5 ? 1 : 0; return dark ? [0.72, 0x37352c, 1] : [0, 0, 0.98]; }); // (dark palms and fingers, a light back)
    // The big shape
    if (role === "radio") return rsSet(p); if (role === "leader") return rsLeaderGear(p), rsPack(p, 108, 132, 11.5, 4.6, -19.4, 0); if (role === "gunner") rsBelt(p), xe.forEach((k) => rsPouch(p, k * 1.12, 101, 3.4, 12, 15, 7.4)), rsBarrelBag(p);
    if (carries === "bandolier") rsBandolier(p); if (carries === "shovel") rsShovel(p, look); if (carries === "bed") rsBed(p, look === 3 ? 0x9a8a62 : 0x7f7a52);
    if (role === "marksman") return rsCape(p); if (role === "rocket") return;
    if (look === 1) rsPack(p, 108, 139, 13, 6.4, -21.2, 0);
    if (look === 2) rsPack(p, 106, 136, 14, 7, -21.8, 0), p.on(2).use("wool", rsPot.roll), p.tube([[-20.5, 140.6, -22.6], [-20, 140.6, -22.6], [20, 140.6, -22.6], [20.5, 140.6, -22.6]], [4.4, 5.2, 5.2, 4.4], { seg: 9 }), p.use("leather", rsPot.dark), xe.forEach((k) => p.tube([[k * 10 - 1, 140.6, -22.6], [k * 10 + 1, 140.6, -22.6]], 5.7, { seg: 9 }));
    if (look === 3) { rsPack(p, 99, 146, 15.6, 8, -22.8, 1); for (const k of xe) p.on(2).use("wool", rsPot.pack), p.loft([[104, 3.8, 5, 5, -22.4, k * 18.4], [120, 3.8, 5, 5, -22.4, k * 18.4], [123, 2.6, 3.4, 3.4, -22.4, k * 18]], { seg: 9, square: 3, cap: "bt" }); }
  }
  {
    const rig = knRig; knRig = function (actor, c, seed) {
      const d = rig(actor, c, seed); if (!d.rf) return d; const look = rsLook === "mix" ? rsMix(seed) : typeof rsLook === "function" ? rsLook(seed) : rsLook; if (!look) return d;
      const said = rsRoleOf(seed), role = rsRoles[said] ? said : "rifle", R = rsRoles[role], o = rsOwn(seed), L = rsLook === "mix" && R.look || look, f = d.rf; d.look = L, d.role = role, f.pad = 1;
      f.plan = role !== "rifle" ? (rfPlans[role] ? role : "rifle") : rsLook === "mix" && rsDice(seed, 4) % 5 < 2 ? "cover" : "rifle", f.gun = role === "gunner" ? rfMG : role === "marksman" && typeof rfDMR !== "undefined" ? rfDMR : rfGun, f.set = role === "radio" ? "strap" : null;
      if (rsLook === "mix") f.alt = { kneel: role === "radio" ? "kneelLow" : ["kneel", "kneelLow", "kneelTall"][rsDice(seed, 5) % 3], down: role === "gunner" ? "down" : ["down", "downDrawn", "downClose"][rsDice(seed, 6) % 3] };
      const bare = role === "leader", hat = o.gear === 1 || role === "gunner" ? 1 : 0, plain = role === "rifle", kind = plain ? rsHeadOf(seed) : 0, kit = plain ? rsKitOf(seed, L, o.gear) : -1, own = role === "marksman" && typeof rfDMRifle !== "undefined", more = role === "gunner" ? 2 : role === "radio" ? 1 : role === "rocket" ? 0 : rsDice(seed, 12) % 3;
      d.pieces = [["face/service" + o.face + o.beard, (p) => rsFace(p, o), 2],
        bare ? ["head/cap", rsCap, 1] : role === "marksman" ? ["head/cowl", rsCowl, 1] : kind === 4 ? ["head/hat", rsHat, 1] : ["head/service" + kind + more, (p) => rsHelmet(p, L, 0, kind, more), 1],
        ["body/service" + L + o.gear + role + kit, (p) => rfDress(() => rsBody(p, L, o.gear, role, kit)), 1], ...(plain && rsKits[kit][0] ? [["bare/arms" + o.face, (p) => rfDress(() => rsBareArms(p, o.face)), 1]] : []),
        role === "gunner" ? ["arm/light", rfMGun, 0] : own ? ["arm/marksman", rfDMRifle, 0] : ["arm/rifle" + rfSkinOf(seed), (p) => rfRifleOf(p, rfSkinOf(seed)), 0]].map(([key, build, body]) => { let piece = knPieces.get(key); piece || knPieces.set(key, piece = { key, build: key.startsWith("arm/") ? rfClean(build) : build, body }); piece.worn = (piece.worn || 0) + 1; return { piece, shot: false, hand: key[0] === "a" }; });
      return d;
    };
  }
