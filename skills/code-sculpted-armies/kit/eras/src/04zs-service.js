  // ===== Plain Service: the modern rifleman of Vale =====
  // Three outlines for Gate 1, all over the grey man's body and movements. The army's colour lies on plain cloth, never on a pattern.
  // Each has one big shape: 1 the vest over a shirt in the army's colour and a small pack, 2 the smock and a roll across the back, 3 the scarf, brassards and a tall pack with a coloured flap.
  var rsLook = 0; // 0 the grey man, 1 2 3 the outlines, a function (seed) => look, or "mix": all three in one squad
  var rsHem = 0.9; // the smock's cloth is this thick; clip.mjs sets 0, for a hollow shell has no inside
  var rsDice = (seed, k) => { let h = Math.imul((seed | 0) + 1 + k * 7919, 0x9e3779b1); h = Math.imul(h ^ h >>> 15, 0x85ebca6b), h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return (h ^ h >>> 16) >>> 0; };
  var rsMix = (seed) => 1 + rsDice(seed, 0) % 3;
  // What differs from man to man, whatever his outline: skin, hair, goggles, gloves, what hangs at his belt
  var rsSkins = [0xb88b69, 0x8a5f42, 0xc0946f, 0xa97c5c, 0x6b4630], rsHairs = [0x4a3626, 0x1c1512, 0x7a5a34, 0x2a1c14, 0x15110f];
  var rsOwn = (seed) => ({ face: rsDice(seed, 1) % 5, beard: [0, 1, 2, 0, 1][rsDice(seed, 2) % 5], gear: rsDice(seed, 3) % 3, mask: [0, 1, 2, 4, 3, 5, 6][rsDice(seed, 31) % 7] }); // mask, added up: 1 dark glasses, 2 the neck cloth drawn up over the nose, 4 paint on the skin
  var rsPot = { cloth: rsCam(104), knit: 0x9d8d68, helm: 0x887e55, blot: 0x6b6340, dark: 0x45432f, web: rsWeb(0x4d4b38), pouch: rsCam(92), pack: rsCam(84), roll: 0x9a8a62, pocket: rsCam(94), pile: 0x77704f, boot: 0x8b6b48, poly: 0x2c2f2c, glove: 0x3a3a34, palm: 0x2a2a26, pad: 0x6d6a4c, skin: 0xc49a7a, edge: rsCam(94), mag: 0x35393a, tab: 0xa8482f, leaf: 0x7f8252, dapple: 0x746640 };
  // Straps over the shoulder stay with the chest; bound to the neck they stood up beside the cheek when he aimed
  var rsStrap = (x, y) => y < 134 ? knTorsoBone(x, y) : [2, 3, 0];

  // ----- What marks the side: "tape", bands of coloured tape on both arms, one thigh and the helmet, as men do it in the field; "cloth", whole shirts in the army's colour -----
  var rsLivery = "tape", rsTape = ["tape", 1.0, 1], rsNip = (t, m) => Math.exp(-(((t - m) / 0.075) ** 4));
  // The tape is wound twice and pulled tight: it lies in the cloth, the cloth swells beside it. One end sticks out
  function rsTapes(p, armed, odd = 1) {
    const near = !p.far, band = (k, leg, t0, t1, off, e, out = 0) => { p.use(...rsTape), knLimb(p, k, leg, t0, t1, (t, th) => off + out * Math.max(0, Math.sin(th) * k) ** 2 + (near ? 0.16 * Math.sin(th * 5 + k) + 0.30 * Math.max(0, Math.sin(th + t * 40 + k * 2)) + 0.12 * Math.sin(th * 11 + t * 60) : e), { seg: leg ? 16 : 12, step: near ? (t1 - t0) / 4 : t1 - t0, thick: 0.35, shade: (t, th) => near ? 0.90 + 0.16 * Math.sin((t - t0) / (t1 - t0) * 9 + th * 0.5) : 1 }); };
    for (const k of [odd]) band(k, false, (near ? 0.62 : 0.56) + 0.03 * k * odd, (near ? 0.78 : 0.82) + 0.03 * k * odd, 1.85, 0.9), near && (p.use(...rsTape), knLimb(p, k, false, 0.66, 0.74, 2.3, { seg: 2, step: 0.04, thick: 0.2, arc: [k * 2.3, k * 2.3 + 0.35] }));
  }
  // The signal panel: a square of bright cloth on the back, so that his own side knows him from above
  function rsSignal(p, x, y, z, w, h, lean = 0, bone = 2) {
    if (rsLivery !== "tape") return; p.on(bone).use(...rsTape), p.at(x, y, z, lean, Math.PI, 0, () => p.grid(p.far ? 1 : 6, p.far ? 1 : 4, (s, t, o) => { o.x = (s - 0.5) * w, o.y = (t - 0.5) * h, o.z = p.far ? 0.5 : 0.4 + 0.35 * Math.sin(s * 8 + t * 3) * Math.sin(t * 5 + s), o.shade = 0.96 + 0.08 * Math.sin(s * 8 + t * 3); }, { thick: 0.4 }));
  }
  // A low standing collar, open at the throat
  function rsCollar(p, how) {
    p.use(...how).on((x, y) => y > 151 ? [2, 3, knSmooth(151, 157, y) * 0.8] : knTorsoBone(x, y));
    p.grid(p.seg(22, 9), p.far ? 1 : 4, (s, t, q) => { const a = 0.20 + s * (knTau - 0.40), c = Math.cos(a), r = knMix(9.6, 7.9, Math.min(1, t * 1.25)) + (t > 0.95 ? 0.25 : 0); q.x = Math.sin(a) * r * 1.02, q.z = -1.2 + c * (c > 0 ? r * 1.02 : r * 1.10), q.y = 147.6 + 7.2 * t - (c > 0 ? 2.6 * c * c * (0.5 + t * 0.5) : -0.6) + 0.2 * Math.sin(a * 5), q.shade = t > 0.9 ? 1.12 : 0.82 + 0.24 * t; }, { thick: 0.7 });
  }
  // Boots of rough hide: a sole with its heel and lugs, a welt, a counter and a toe with their seams, a tongue between two rows of eyes, a padded collar
  var rsLast = [[-8.6, 0.05, 6.2], [-8.5, 2.2, 6.6], [-7.8, 3.3, 9.6], [-6.1, 3.8, 12.2], [-3, 4.0, 13.4], [0.4, 4.05, 13.0], [3.4, 4.05, 11.2], [6.4, 4.3, 9.1], [9.4, 4.6, 7.5], [12.2, 4.7, 6.5], [14.8, 4.4, 5.6], [16.8, 3.5, 4.8], [18.1, 2.1, 3.9], [18.6, 0.6, 3.1]];
  function rsBoots(p) {
    const near = !p.far, L = near ? rsLast : rsLast.filter((_, i) => [0, 3, 5, 7, 9, 11, 13].includes(i)), hide = rsPot.boot, F = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
    for (const k of xe) {
      const f = k > 0 ? knB.footL : knB.footR, x = k * 10.2, shin = k > 0 ? 12 : 15;
      // the shaft: soft, it folds above the ankle
      rsPot.shoe ? (p.use("knit", rsPot.sock || 0x8f8b80), knLimb(p, k, true, 1.84, 2.04, 0.9, { seg: 9, step: 0.1 })) : p.use("suede", hide) && knLimb(p, k, true, 1.5, 2.04, (t, th) => 1.65 + 0.55 * knSmooth(1.75, 1.55, t) + (near ? 0.42 * Math.sin(t * 52 + Math.cos(th) * 1.3) * Math.exp(-(((t - 1.88) / 0.10) ** 2)) : 0), { seg: 12, step: near ? 0.045 : 0.2, shade: (t, th) => near ? 0.94 + 0.12 * Math.sin(t * 52 + Math.cos(th) * 1.3 + 0.6) * Math.exp(-(((t - 1.88) / 0.10) ** 2)) : 1 });
      p.on(f).at(x, 0, 0, 0, k * 0.1, 0, () => {
        p.use("suede", hide), p.grid(p.seg(16, 7), L.length - 1, (s, t, o, i, j) => { const [z, w, h] = L[j], a = s * knTau, c = Math.cos(a), sn = Math.sin(a), ball = Math.exp(-(((z - 11) / 5) ** 2)); o.x = -F(sn, 0.85) * w * (c > 0 ? 1 - 0.16 * c * c : 1) + k * 0.7 * ball, o.y = 1.5 + (c + 1) / 2 * (h - 1.5) - (c < 0 ? 0.2 : 0), o.z = z, o.shade = o.y < 2.6 ? 0.62 : 1 + (near && z > 5 && z < 9 ? 0.10 * Math.sin(z * 3.1) * c : 0); });
        // the sole: heel and ball touch the ground, the waist does not
        const S = (g, y0, y1, z0, z1, hex) => { p.use("bone", hex); const at = (z) => { let i = 0; while (i < rsLast.length - 2 && rsLast[i + 1][0] < z) i++; const a = rsLast[i], b = rsLast[i + 1]; return knMix(a[1], b[1], knClamp((z - a[0]) / (b[0] - a[0]))) * 0.97 + g; }, n = near ? 9 : 4, ring = []; for (let i = 0; i <= n; i++) { const u = i / n, z = z0 + (z1 - z0) * (0.5 - 0.5 * Math.cos(Math.PI * u)); ring.push([at(z), z]); } const pts = [...ring.map(([w, z]) => [w, z]), ...ring.slice().reverse().map(([w, z]) => [-w, z])]; pts.push(pts[0]); const mid = (z) => k * 0.7 * Math.exp(-(((z - 11) / 5) ** 2));
          p.grid(pts.length - 1, near ? 2 : 1, (s, t, o, i) => { const q = pts[i]; o.x = q[0] * (t > 0.99 || t < 0.01 ? 1 : 1.03) + mid(q[1]), o.z = q[1], o.y = knMix(y0, y1, t); }, { flip: true }); for (const [y, up] of [[y1, 1], [y0, 0]]) { p.group++; const c = p.vert(0, y, (z0 + z1) / 2, 0, 0), b = p.P.length / 3; pts.forEach((q) => p.vert(q[0] + mid(q[1]), y, q[1], q[0], q[1])); for (let i = 0; i < pts.length - 1; i++) up ? p.I.push(c, b + i + 1, b + i) : p.I.push(c, b + i, b + i + 1); } };
        S(0.42, 1.0, 2.4, -8.9, 19.0, rsPot.sole || 0x4a4134), S(0.25, 0.0, 1.0, -8.7, -2.6, 0x211e1a), S(0.25, 0.0, 1.0, 3.6, 18.4, 0x211e1a); if (!near) return;
        p.use("bone", 0x211e1a); for (let i = 0; i < 7; i++) for (const e of xe) p.box(e * (i < 2 ? 3.9 : 4.3) + k * 0.6 * (i > 2 && i < 6 ? 1 : 0.4), 0.7, i < 2 ? -7 + i * 2.8 : 1.6 + i * 2.5, 0.9, 1.6, 1.3);
        // seams of toe and heel, the tongue, the laces over it
        const over = (z, a0, a1, r = 0.16) => { let i = 0; while (i < rsLast.length - 2 && rsLast[i + 1][0] < z) i++; const a = rsLast[i], b = rsLast[i + 1], u = knClamp((z - a[0]) / (b[0] - a[0])), w = knMix(a[1], b[1], u), h = knMix(a[2], b[2], u), ball = k * 0.7 * Math.exp(-(((z - 11) / 5) ** 2)); return Array.from({ length: 9 }, (_, j) => { const t = a0 + (a1 - a0) * j / 8, c = Math.cos(t), sn = Math.sin(t); return [-F(sn, 0.85) * w * (1 - 0.16 * Math.max(0, c) ** 2) * 1.02 + ball, 1.5 + (c + 1) / 2 * (h - 1.5) + 0.1, z - 1.5 * Math.abs(sn) * (z > 8 ? 1 : -1)]; }); };
        p.use("suede", 0x5c462f), p.tube(over(13.6, -1.7, 1.7), 0.24, { seg: 4, cap: "" }), p.tube(over(-3.6, 0.9, 1.8), 0.2, { seg: 4, cap: "" }), p.tube(over(-3.6, -1.8, -0.9), 0.2, { seg: 4, cap: "" });
        p.use("linen", 0x54432e); for (let i = 0; i < 4; i++) p.at(k * 0.45, 8.0 + i * 1.12, 8.6 - i * 1.75, -0.58, 0, (i % 2 ? 1 : -1) * 0.20, () => p.box(0, 0.25, 0, 4.6, 0.55, 0.55));
        p.use("steel", 0x4a443a); for (let i = 0; i < 4; i++) for (const e of xe) p.ball(k * 0.45 + e * 2.6, 7.2 + i * 1.10, 8.2 - i * 1.75, 0.42, 0.42, 0.42, 5, 3);
      });
      if (!near) continue;
      if (!rsPot.shoe) p.on(shin).use("linen", 0x54432e); if (!rsPot.shoe) for (let i = 0; i < 4; i++) { const q = knLimbPoint(k, true, 1.63 + i * 0.075, 0, 2.15 - 0.12 * i); p.at(q[0], q[1], q[2], 0, 0, (i % 2 ? 1 : -1) * 0.24, () => p.box(0, 0, -0.1, 4.2, 0.55, 0.5)); }
    }
  }
  // Gloves: a light back, a hard guard over the knuckles, dark palms, a cuff with its tab
  function rsGloves(p) {
    const from = p.P.length / 3; knHands(p, { skin: rsPot.skin, open: 0 }, ["suede", rsPot.glove]); rsPaint(p, from, (x, y, z) => y < 84.5 ? [0.80, rsPot.palm, 1] : [0, 0, 1]);
    for (const k of xe) {
      p.use("knit", rsPot.palm), knLimb(p, k, false, 1.80, 1.955, 1.55, { seg: 10, step: 0.05, thick: 0.4 }); if (p.far) continue;
      const [x, y, z] = knLimbAt(k, false, 2); p.use("bone", 0x26282a), p.at(x + 0.242 * k * 5.6, y - 0.970 * 5.6, z, 0, 0, k * 0.245, () => { p.on(k > 0 ? knB.handL : knB.handR); for (const w of [3.1, 1.05, -1.05, -3.0]) p.ball(k * 3.9, 0.3, w, 0.75, 1.15, 0.95, 6, 4); p.on(knArmBone(k)); p.box(k * 3.1, 4.6, 0, 0.9, 1.1, 5.2); });
      p.use("bone", 0x33342e); const q = knLimbPoint(k, false, 1.87, k * 1.2, 2.2); p.on(knArmBone(k)).ball(q[0], q[1], q[2], 0.5, 1.0, 1.6, 6, 4);
    }
  }
  // ----- What a man has of his own (from his number): what covers his head, how he wears his sleeves, the shade of his kit, what he carries -----
  // All in one family of cloth. 18 bodies in all, so a company does not fill the memory with cloth of its own.
  var rsTones = [{}, { cloth: rsCam(116), pocket: rsCam(106), knit: 0x8a8460, boot: 0x7a5f42, glove: 0x7c6a48, palm: 0x4b4232 }, { cloth: rsCam(94), pocket: rsCam(86), knit: 0xa8946c, boot: 0x947552, glove: 0x4d5040, palm: 0x2f312a }]; // the same print, new, washed pale, or worn dark; shirt, boots and gloves with it
  var rsWebs = [{}, { web: rsWeb(0x474a36), pouch: rsWeb(0x555941), pack: rsWeb(0x50543d), edge: rsWeb(0x6e7156), mag: 0x9a8456, magRib: 0x6f5f3e, pad: 0x4a4d3a }, { web: rsWeb(0x6e5b3d), pouch: rsWeb(0x806a48), pack: rsWeb(0x7a6545), edge: rsWeb(0x9b8560), pad: 0x7a6846 }]; // vest: in the print, plain green, plain coyote
  var rsKits = [ // [sleeves rolled, trousers, vest, knee pads (1 left, 2 right, 3 both), carries, scarf]
    [0, 0, 0, 0, "shovel", 0], [1, 1, 2, 2, "bandolier", 0], [0, 2, 1, 0, "bed", 0], [1, 0, 1, 3, "shovel", 0x8f8358], [0, 1, 0, 0, "bandolier", 0], [1, 2, 0, 0, "bed", 0x5f5d40],
    [0, 1, 0, 0, "", 0], [1, 0, 2, 2, "shovel", 0], [0, 2, 0, 0, "bandolier", 0x8f8358], [1, 1, 1, 0, "", 0], [0, 0, 1, 3, "shovel", 0], [1, 2, 2, 0, "bandolier", 0],
    [0, 2, 1, 0, "", 0], [1, 1, 0, 2, "", 0], [0, 0, 2, 0, "shovel", 0], [1, 2, 1, 3, "bandolier", 0], [0, 1, 2, 0, "bed", 0], [1, 0, 0, 0, "", 0]];
  var rsRoleKits = { gunner: [0, 1, 1, 3, "", 0], radio: [0, 2, 0, 0, "", 0], marksman: [0, 1, 0, 2, "", 0], rocket: [0, 2, 2, 0, "", 0], leader: [0, 0, 0, 0, "", 0], medic: [0, 0, 2, 0, "", 0], grenadier: [0, 2, 0, 2, "", 0], drone: [0, 1, 1, 0, "", 0], officer: [0, 0, 0, 0, "", 0], tanker: [0, 0, 0, 0, "", 0], pilot: [0, 0, 0, 0, "", 0], loader: [1, 1, 1, 0, "", 0], mortar: [0, 2, 1, 2, "", 0], sapper: [0, 0, 2, 3, "", 0], bearer: [1, 0, 0, 0, "", 0], casualty: [0, 1, 0, 0, "", 0] };
  // Who has a pistol at the hip. A rifleman has none: his thigh has a pocket on both sides
  var rsPistols = new Set(["leader", "marksman", "medic", "drone", "officer", "tanker", "pilot"]), rsSide = (role) => rsPistols.has(role);
  var rsKitOf = (seed, look, gear) => (look - 1) * 6 + gear * 2 + rsDice(seed, 8) % 2;
  // Head: 0 a cloth cover, 1 a net with strips of cloth, 2 the bare painted shell, 3 a pale cover, 4 a soft hat (one man in nine)
  var rsHeadOf = (seed) => [0, 1, 2, 3, 1, 2, 0, 3, 4][rsDice(seed, 11) % 9];
  // Paints over what has been drawn since corner `from`: fn(x, y, z) gives [how much, colour (-1 the army's), light]. Earth lies on dyed cloth too. Costs no triangle
  function rsPaint(p, from, fn, only = -1) {
    for (let v = from, n = p.P.length / 3; v < n; v++) { if (only >= 0 && p.K[v * 4 + 3] !== only) continue; const q = fn(p.P[v * 3], p.P[v * 3 + 1], p.P[v * 3 + 2]); if (!q) continue; const [k, hex, l = 1] = q; if (p.K[v * 4 + 3] % 32 === knMat.camo) { const i = v * 4; for (let j = 0; j < 3; j++) p.C[i + j] *= l; if (hex === rsMud || hex === rsDust) p.C[i + 3] = Math.max(p.C[i + 3], Math.min(0.85, k)); continue; } const c = hex < 0 ? [0.95, 0.95, 0.95] : hex ? knCol(hex) : null, i = v * 4; dyed = hex < 0 || p.C[i + 3] > 0.5, kc = !dyed ? k : hex < 0 ? k * k : Math.sqrt(k); for (let j = 0; j < 3; j++) p.C[i + j] = (c ? knMix(p.C[i + j], c[j], kc) : p.C[i + j]) * l; if (c) p.C[i + 3] = hex < 0 ? 0.95 * Math.sqrt(k) : p.C[i + 3] * (dyed ? 1 - k * k : 1 - k); } // (paint and dye do not go over at one pace, or the middle between them would be white)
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
    p.on(4).use("linen", rsCam(108)), p.grid(n, p.far ? 5 : 9, (s, t, q) => { const th = Math.PI + s * knTau; at(th, t, 0.3 * Math.sin(th * 5 + 1) * t * (1 - t) * 3, q), q.shade = t > 0.5 && t < 0.64 ? 0.82 : 1; });
    p.use(...(rsLivery === "tape" ? rsTape : ["wool", 1, 0.95])), p.grid(n, 1, (s, t, q) => { at(Math.PI + s * knTau, 0.08 + t * 0.24, 0.5, q); });
    p.use("linen", rsCam(108)), p.grid(n, p.far ? 1 : 3, (s, t, q) => { const th = Math.PI + s * knTau; at(th, 0.03, 0.2 + t * 7.2, q), q.y -= t * t * (1.6 + 1.5 * Math.abs(Math.sin(th))) - 0.5 * t * Math.sin(th * 3 + 0.6), q.shade = t > 0.95 ? 1.2 : t > 0.6 ? 0.86 : 0.96; }, { thick: 0.7 });
    p.far || (p.use("leather", 0x4b3d2a), xe.forEach((k) => p.tube([[k * 9.6, 168, -1], [k * 8.7, 160, 1.5], [k * 6.6, 154.2, 5]], 0.35, { seg: 4, cap: "" })));
  }
  // The face: the common one, with days without sleep in it. Dark under the eyes, red on nose and cheekbones, dust where sweat has dried
  function rsFace(p, o) {
    const from = p.P.length / 3; knFace(p, { skin: rsSkins[o.face], hair: rsHairs[o.face], beard: o.beard, style: o.style ?? 9 }); const faced = p.P.length / 3; if (o.mask & 2) rsGaiter(p, [0x6f6c4a, 0x8a7a58, 0x4d4f42, 0x7b6a4a, 0x5a5d44][o.face]); if (o.mask & 1) rsShades(p); if (p.far) return rsStubble(p, from, faced, o);
    // Eyes a man looks out of: a full dark iris under the lid, a dark line of lashes
    for (const k of xe) p.on(4).use("skin", 0x1d130d), p.ball(k * 3.1, 164.36, 7.20, 1.12, 0.86, 0.66, 9, 6), p.use("skin", rsSkins[o.face]), p.ball(k * 3.1, 165.45, 6.75, 1.85, 0.95, 1.62, 9, 6), p.use("skin", 0x3a2418), p.tube([[k * 1.7, 164.9, 7.9], [k * 3.1, 165.3, 8.15], [k * 4.5, 164.8, 7.2]], [[0.16, 0.2], [0.2, 0.26], [0.14, 0.18]], { seg: 4, cap: "" }), p.use("skin", 0xd9cfc4), p.ball(k * 3.1 + 0.3, 164.75, 7.82, 0.16, 0.16, 0.12, 4, 3);
    rsStubble(p, from, faced, o);
    rsPaint(p, from, (x, y, z) => { const a = Math.abs(x), g = (v, at, w) => Math.exp(-(((v - at) / w) ** 2)), front = knSmooth(2, 5, z), tired = g(a, 3.2, 1.8) * g(y, 162.6, 0.9) * front, red = Math.max(g(a, 5.2, 1.7) * g(y, 162, 1.7), g(a, 0, 1.4) * g(y, 161.6, 1.6)) * front, dirt = Math.max(knSmooth(155, 150, y), 0.8 * g(y, 168.4, 1.6) * front, 0.7 * knSmooth(0.5, 1, Math.sin(x * 0.9 + y * 0.7 + 1)) * front); return red > 0.35 ? [0.20 * red, 0x9c4a35, 1] : [0.34 * dirt, 0x6b543a, (1 - 0.46 * tired) * (1 - 0.30 * knSmooth(165.6, 168.4, y) * front) * (1 - 0.16 * g(a, 6.4, 1.5) * g(y, 158.4, 2.4) * front) * (1 - 0.20 * g(a, 3.1, 2.2) * g(y, 166.0, 1.0) * front) * (1 + 0.10 * g(a, 5.0, 1.4) * g(y, 162.4, 1.0) * front)]; }, knMat.skin);
  }
  // Hair cut to the skin at the temples and nape, two days of beard: a shadow in the skin, no triangle
  function rsStubble(p, from, to, o) {
    const hair = rsHairs[o.face], end = p.P.length / 3, cut = { K: p.K, C: p.C }; for (let v = from; v < to && v < end; v++) { if (cut.K[v * 4 + 3] !== knMat.skin) continue; const x = p.P[v * 3], y = p.P[v * 3 + 1], z = p.P[v * 3 + 2], a = Math.abs(x), side = knSmooth(4.6, 1.2, z), head = side * knSmooth(160.6, 163.4, y + z * 0.35) * (a > 8.6 && z > -2.6 && z < 1.4 && y < 167 ? 0.2 : 1), jaw = knSmooth(159.8, 157.6, y) * knSmooth(151.5, 153.5, y) * knSmooth(-1, 2.5, z) * (o.beard ? 0.62 : 0.30), lip = Math.exp(-((a / 2.6) ** 4) - (((y - 159.7) / 0.7) ** 2)) * knSmooth(5, 7, z) * (o.beard ? 0.5 : 0.22), k = Math.min(0.88, Math.max(head * 0.86, jaw, lip)); if (k > 0.02) { const c = knCol(hair); for (let j = 0; j < 3; j++) p.C[v * 4 + j] = knMix(p.C[v * 4 + j], c[j], k); } }
    if (o.mask & 4) for (let v = from; v < to; v++) { if (p.K[v * 4 + 3] !== knMat.skin) continue; const x = p.P[v * 3], y = p.P[v * 3 + 1], z = p.P[v * 3 + 2]; if (Math.abs(Math.abs(x) - 3.1) < 1.7 && Math.abs(y - 164.4) < 1.0 && z > 5) continue; const n = Math.sin(x * 0.62 + y * 0.80 + 0.6) + 0.35 * Math.sin(x * 1.4 - y * 0.5), k = 0.66 * knSmooth(0.05, 0.75, Math.abs(n)), c = knCol(n > 0 ? 0x4a5236 : 0x5a4632); for (let j = 0; j < 3; j++) p.C[v * 4 + j] = knMix(p.C[v * 4 + j], c[j], k); }
  }
  // A tube of thin cloth from the collar up over the nose
  function rsGaiter(p, hex) {
    const w = [0, 0, 0, 0], near = !p.far; p.on((x, y) => y < 152 ? [2, 3, knSmooth(146, 151, y)] : [3, 4, knSmooth(151, 156, y)]).use("knit", hex);
    p.grid(p.seg(26, 9), near ? 9 : 4, (s, t, q) => { const a = Math.PI + s * knTau, c = Math.cos(a), front = knSmooth(-0.2, 0.9, c), top = 157.4 + 5.0 * front - 0.6 * Math.abs(Math.sin(a)) * front, y = knMix(147.5, top, t); knSkullAt(Math.max(y, 152.6), w); const low = knSmooth(154.5, 149, y), nose = Math.exp(-((Math.sin(a) / 0.24) ** 2)) * front * knSmooth(156.8, 161.6, y) * 2.5, f = near ? 0.30 * Math.sin(y * 1.9 + a * 2) * knSmooth(158, 152, y) + 0.22 * Math.sin(a * 7 + y * 0.8) * (1 - t) : 0, r = (v) => knMix(v, 7.3, low) + 0.7 + f; q.x = Math.sin(a) * r(w[0]), q.y = y, q.z = knMix(w[3], -0.6, low) + c * (r(c > 0 ? w[1] : w[2]) + nose); q.shade = t > 0.95 ? 1.12 : 0.90 + 0.10 * Math.sin(y * 1.9 + a * 2 + 0.7) * low; }, { thick: near ? 0.35 : 0 });
  }
  // Plain cloth without the long folds the light paints on cloaks (knHang): on trousers they shine like satin
  function rsFlat(p, build) { const h = p.hang; p.hang = function (k, fn) { return fn(), this; }; try { build(); } finally { p.hang = h; } }
  // Folds as cloth makes them where a limb bends: sharp valleys that run round the inside of the joint and die out on the outside.
  // leg: behind the knee, at the crotch and over the boot. arm: in the elbow, under the armpit and at the cuff. -1 the valley, about 0.5 the ridge
  // The one seam of a sleeve or a trouser leg lies on the inner side, where no one looks
  var rsInseam = (k, leg) => k > 0 ? [-Math.PI / 2, Math.PI * 1.5] : [-Math.PI * 1.5, Math.PI / 2];
  function rsFold(k, leg) {
    const cut = (x) => 0.5 - 1.5 * Math.pow(1 - Math.abs(Math.sin(x)), 2.2);
    return (t, th) => {
      const c = Math.cos(th), s = Math.sin(th) * k, inside = leg ? 0.55 - 0.45 * c : 0.55 + 0.45 * c, at = (m, w) => Math.exp(-(((t - m) / w) ** 2));
      const joint = at(1.0, leg ? 0.17 : 0.26) * inside * (0.75 + 0.45 * Math.sin(th * 2 + k)) * cut(t * (leg ? 24 : 13) + c * 1.5 + k), end = (leg ? knSmooth(1.26, 1.48, t) : knSmooth(1.45, 1.75, t)) * 0.8 * cut(t * (leg ? 27 : 15) + Math.sin(th * 2 + k) * 0.9), top = (leg ? at(0.20, 0.17) * (0.65 + 0.35 * c) * cut(t * 19 + s * 2.1) : at(0.40, 0.24) * (0.75 - 0.25 * s) * cut(t * 12 + c * 1.6 + s * 0.8)) * 0.9;
      const long = 0.35 * at(leg ? 0.62 : 0.68, 0.2) * cut(th * 1.5 + t * 7 + k) * knSmooth(-0.98, -0.6, Math.cos(th));
      return joint + end + top + long;
    };
  }
  // ----- Roles: machine gunner, radio man, leader, marksman, rocket man beside the rifleman -----
  // Each is known from above by one thing: the long gun and the belt of brass, the tall set with its aerial, the cap in the army's colour,
  // the ragged cape of the marksman, the thick tube slanting over the back of the rocket man
  var rsRoleOf = () => "rifle"; // (seed) => "rifle" | "gunner" | "radio" | "leader" | "marksman" | "rocket"
  var rsSection = ["leader", "rifle", "gunner", "grenadier", "medic", "marksman", "rocket", "drone", "rifle"]; // nine men, and what each of them is
  var rsRoles = { gunner: { look: 1 }, radio: { look: 1 }, leader: { look: 3 }, marksman: { look: 2 }, rocket: { look: 1 }, medic: { look: 1 }, grenadier: { look: 1 }, drone: { look: 3 }, rifle: {} };
  function rsBelt(p) { // the belt of cartridges, from the left shoulder to the right hip
    const W = [0, 0, 0, 0], at = (t) => { const y = 145 - 34 * t, x = 10.5 - 23 * t; knWaist(y, W); const w = W[0] + 6.4, z = W[3] + (W[1] + 7.2) * Math.sqrt(Math.max(0.04, 1 - (x / w) ** 2)); return [x, y, z]; }, n = p.far ? 5 : 17;
    p.on(rsStrap).use("linen", rsPot.dark), p.tube([[10.4, 152.6, -3], [11, 152.8, 3], at(0), at(0.25), at(0.5), at(0.75), at(1), [-19, 106, 2]], [[2.6, 0.5]], { seg: 4, up: [0, 0, 1] });
    p.use("brass", 0xb98f42); for (let i = 0; i < n; i++) { const t = i / n + 0.03, q = at(t); p.at(q[0], q[1], q[2] + 0.7, 0, Math.asin(knClamp(q[0] / 20, -1, 1)), 0.98, () => p.box(0, 0, 0, p.far ? 3 : 1.05, 6.2, 1.3)); }
  }
  function rsSet(p) { // the radio on his back: a tall box, knobs above, a long aerial, the handset on its cord
    p.on(2).use("gear", 0x4b4d37), p.loft([[101, 14, 7.4, 6.6, -23], [104, 15, 8.2, 7.4, -23], [147, 15, 8.2, 7.4, -23], [150, 14, 7.4, 6.6, -23]], { seg: 14, square: 6, cap: "bt" });
    p.use(...(rsLivery === "tape" ? ["linen", rsPot.pack] : ["wool", 1, 0.95])), p.loft([[137, 16.3, 9.6, 8.6, -23], [141, 15.8, 9.0, 8.1, -23], [147.6, 15.6, 8.8, 7.9, -23], [150.6, 14.6, 8.0, 7.2, -23], [152, 12.4, 6.4, 5.8, -23]], { seg: p.far ? 14 : 28, square: 5, smooth: 1, cap: "t", fold: (th, t) => p.far ? 0 : 0.7 * Math.sin(th * 9 + 1) * (1 - t) });
    if (rsLivery === "tape") rsSignal(p, 0, 144.0, -31.6, 21, 9), p.use(...rsTape), p.box(0, 152.2, -23, 17, 0.7, 9); if (!p.far) { p.use("linen", rsPot.web); for (const k of xe) p.tube([[k * 9.5, 128, -32.2], [k * 9.5, 137, -33.0], [k * 9.5, 147.5, -32.0], [k * 9.3, 152, -28.6], [k * 9, 153, -23]], [[1.2, 0.3]], { seg: 4, cap: "", up: [1, 0, 0] }); } // the cover in the army's colour, seen from above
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
    p.on(2).use("linen", rsArmyNow === "west" ? 0xa3935f : rsPot.roll), p.tube([[-20.6, 90, -29], [-19.6, 92, -29.4], [-6, 111, -30.4], [6, 129.6, -30], [18.6, 149, -27], [21, 152.6, -26.6], [21.8, 153.8, -26.6]], [3.2, 4.4, 4.5, 4.2, 4.3, 3.8, 2.4], { seg: p.far ? 6 : 10 });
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
    const tp = rsLivery === "tape"; p.on(4).use("linen", ...(tp ? [rsPot.hat || rsCam(108)] : [1, 0.95])), p.grid(n, p.far ? 5 : 9, (s, t, q) => { const th = Math.PI + s * knTau; at(th, t, 0.25 * Math.sin(th * 4 + 1) * t * (1 - t) * 3, q), q.shade = t < 0.24 ? 0.84 : t > 0.52 && t < 0.62 ? 0.86 : 1; }, { thick: 0.8 });
    p.use(...(tp ? rsTape : ["linen", 0xc9b98c])), p.grid(n, 1, (s, t, q) => { at(Math.PI + s * knTau, 0.05 + t * 0.20, 0.5, q); }, { thick: 0.4 }); // the sand band parts the cap from the shoulders
    p.use("linen", ...(tp ? [rsPot.hat || rsCam(98)] : [0.80, 0.95])), p.grid(p.seg(12, 6), 3, (s, t, q) => { const a = (s - 0.5) * 2.1, e = t * 7.8 * Math.pow(Math.cos(a * 0.72), 0.8); at(a, 0.04, 0.5 + e, q), q.y -= e * 0.30 + 0.6 * Math.abs(Math.sin(a)) * t; }, { thick: 0.8 });
    p.use("bone", rsPot.poly), p.tube(Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - 0.5) * Math.PI * 1.02; return [Math.sign(a) * 12.1 * Math.abs(Math.sin(a)) ** 0.62, 166 + 17.2 * Math.max(0, Math.cos(a)) ** 0.62, -1.6]; }), [[1.3, 0.5]], { seg: 4, up: [0, 0, 1] });
    for (const k of xe) rsEar(p, k, 0x6d6644); if (p.far) return;
    p.use("linen", 0x55523a), p.grid(5, 1, (s, t, q) => { at((s - 0.5) * 0.62, 0.32 + t * 0.26, 0.75, q); }, { thick: 0.4 }), p.use("linen", rsPot.edge), p.grid(3, 1, (s, t, q) => { at((s - 0.5) * 0.34, 0.39 + t * 0.12, 1.1, q); }, { thick: 0.3 }); // a badge on the brow
    p.use("linen", ...(tp ? [rsPot.hat || rsCam(72)] : [0.62, 0.95])); for (const a of [-2.4, -1.2, 0, 1.2, 2.4]) p.tube([0.30, 0.50, 0.68, 0.84, 0.95].map((u) => { const q = at(a, u, 0.25, {}); return [q.x, q.y, q.z]; }), 0.22, { seg: 3, cap: "" }); // seams of the crown
    p.use("bone", 0x26292a), p.box(-9.8, 172.4, -1.4, 1.8, 3.0, 2.6), p.box(9.8, 172.4, -1.4, 1.8, 3.0, 2.6);
  }
  // ----- Medic: a tall bag that opens like a book, its cross white on green, and a stretcher folded beside it: two poles stand up over his shoulder -----
  function rsMedic(p) {
    const near = !p.far; rsPack(p, 100, 146, 14.6, 7.6, -22.6, 0); p.on(2).use("knit", 0x3f5a3a), p.box(0, 113.4, -35.4, 13, 12, 0.7), p.use("linen", 0xe2ded0), p.box(0, 113.4, -36.0, 9.0, 2.9, 0.5), p.box(0, 113.4, -36.0, 2.9, 9.0, 0.5); // on the big pocket, clear of the signal panel
    for (const e of [0, 1]) p.use("bone", 0x2c302c), p.tube([[15.4 + e * 4.6, 90, -24 - e * 4], [13.0 + e * 4.4, 194, -25 - e * 4]], near ? 1.6 : 2.1, { seg: near ? 9 : 6, cap: "bt" }), near && (p.use("bone", 0x15171a), p.tube([[15.4 + e * 4.6, 88, -24 - e * 4], [15.15 + e * 4.6, 99, -24.1 - e * 4]], 2.0, { seg: 9, cap: "bt" }), p.tube([[13.2 + e * 4.4, 184, -24.9 - e * 4], [12.95 + e * 4.4, 195.4, -25 - e * 4]], 2.0, { seg: 9, cap: "bt" }));
    p.use("linen", 0x6a6b4a), p.tube([[17.4, 102, -27.4], [17.3, 104, -27.6], [16.4, 140, -28], [15.7, 176, -28.2], [15.6, 178, -28]], [[3.2, 3.0], [4.4, 4.0], [4.7, 4.3], [4.3, 4.0], [3.0, 2.8]], { seg: near ? 12 : 7, cap: "bt" });
    p.use("linen", rsPot.dark); for (const y of [112, 138, 166]) { const x = 17.5 - (y - 102) * 0.025; p.tube([[x, y, -27.8], [x, y + 2.4, -27.9]], near ? [[4.95, 4.55]] : [[5.0, 4.6]], { seg: near ? 12 : 7 }); }
    if (!near) return; for (const k of xe) p.on(rsStrap).at(k * 9.2, 137.4, 16.9, -0.25, 0, k * 0.1, () => { p.use("bone", 0x26282a), p.box(0, 0, 0.5, 2.6, 7.6, 1.4), p.use("linen", rsPot.tab), p.box(0, 2.6, 1.3, 2.8, 1.4, 0.4); }); // bands that stop blood, one on each strap
  }
  // ----- Grenadier: fat rounds with golden noses in loops across the chest, the short launcher on his back -----
  function rsForty(p) {
    const near = !p.far, W = [0, 0, 0, 0], at = (t) => { const y = 146 - 34 * t, x = 10.5 - 23 * t; knWaist(y, W); const w = W[0] + 7, z = W[3] + (W[1] + 7.4) * Math.sqrt(Math.max(0.04, 1 - (x / w) ** 2)); return [x, y, z]; }, n = near ? 7 : 5;
    p.on(rsStrap).use("linen", rsPot.web), p.tube([[10.4, 153, -3], [11, 153.2, 3], at(0), at(0.25), at(0.5), at(0.75), at(1), [-19.4, 107, 2]], [[near ? 3.2 : 3.8, 0.6]], { seg: 4, up: [0, 0, 1] });
    for (let i = 0; i < n; i++) { const q = at(0.05 + i / n * 0.95), turn = Math.asin(knClamp(q[0] / 21, -1, 1)), r = near ? 1.95 : 2.5; p.at(q[0], q[1], q[2] + 1.6, 0, turn, 0.86, () => { p.use("steel", 0x9b9d94), p.tube([[0, -4.4, 0], [0, -0.6, 0]], r, { seg: near ? 10 : 6, cap: "b" }), p.use("bone", 0x4e5a38), near && p.tube([[0, -0.6, 0], [0, 0.6, 0]], r * 0.97, { seg: 10 }), p.use("brass", 0xd6a53a), p.tube([[0, near ? 0.6 : -0.6, 0], [0, 2.0, 0], [0, 3.3, 0], [0, 4.0, 0]], [r * 0.95, r * 0.86, r * 0.55, r * 0.12], { seg: near ? 10 : 6 }), near && (p.use("linen", rsPot.dark), p.tube([[0, -2.6, 0], [0, -0.9, 0]], r + 0.25, { seg: 10 })); }); }
    p.on(2).at(-3, 128, -27.4, 0, 0, 1.02, () => { p.use("bone", 0x25282a), p.tube([[0, -15, 0], [0, 13, 0]], 2.9, { seg: near ? 12 : 6 }), p.use("bone", 0x0f1011), p.tube([[0, 13, 0], [0, 13.1, 0]], 2.3, { seg: near ? 12 : 6, cap: "t" }), p.use("steel", 0x3b4045), p.box(0, -8, 0, 5.0, 15, 6.2), p.use("bone", 0x25282a), p.tube([[2.6, -8, 0], [9.0, -10.4, 0]], [[2.2, 1.5]], { seg: 6, cap: "bt", up: [0, 1, 0] }), p.tube([[2.6, 6, 0], [8.4, 6, 0]], [[1.9, 1.5]], { seg: 6, cap: "bt", up: [0, 1, 0] }), p.box(0, -21, 0, 3.2, 12, 3.0), p.box(0.6, -27, 0, 8.6, 1.8, 3.6); if (near) p.use("steel", 0x6b7176), p.box(-3.4, 3, 0, 1.4, 9, 2.0); });
  }
  // ----- The pilot of drones: a quadrotor strapped flat on the pack, two aerials in a V, the control box at the hip, the visor pushed up on the brow -----
  function rsQuad(p) {
    const near = !p.far; p.use("bone", 0x1d1f21), p.box(0, 0, 0, 6.4, 13.5, 2.0), p.use("bone", 0xb5622a), near && p.box(0, -1, 1.5, 4.6, 8.6, 1.4); if (near) p.use("linen", 0x26282a), p.box(0, 1, 2.4, 5.0, 2.0, 0.5);
    for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { p.use("bone", 0x26292b), p.tube([[x * 2, y * 4, 0], [x * 12.4, y * 12.4, 0]], [[near ? 1.0 : 1.5, 0.6]], { seg: 4, up: [0, 0, 1] }), p.use("steel", 0x8d9499), p.tube([[x * 12.4, y * 12.4, -0.4], [x * 12.4, y * 12.4, 2.4]], near ? 1.5 : 1.9, { seg: near ? 9 : 5, cap: "bt" }), p.use("bone", 0x4a4f52); for (const a of [0.5 + x, 0.5 + x + Math.PI]) p.at(x * 12.4, y * 12.4, 2.6, 0, 0, a, () => p.grid(near ? 5 : 2, 1, (s, t, o) => { o.x = 0.4 + s * 8.2, o.y = (t - 0.5) * (near ? 1.7 : 2.4) * (1 - 0.55 * s), o.z = (t - 0.5) * 0.5; }, { thick: 0.25 })); }
    if (near) p.use("bone", 0x111314), p.box(0, 7.4, 1.0, 2.6, 2.0, 2.4), p.use("steel", 0x31485a), p.at(0, 8.5, 1.4, 0, 0, 0, () => p.ball(0, 0, 0, 0.8, 0.5, 0.8, 7, 4)), p.use("bone", 0x26282a), p.tube([[0, -6.6, 0.6], [0, -10.5, 2.6]], 0.28, { seg: 4 }), p.use("bone", 0xb5622a), p.ball(0, -10.8, 2.8, 0.9, 0.9, 0.9, 6, 4);
  }
  function rsPilot(p) {
    const near = !p.far; rsPack(p, 100, 142, 14.6, 7.4, -22.4, 0); p.on(2).at(0, 127, -32.8, 0, Math.PI, 0, () => rsQuad(p));
    for (const k of xe) p.use("linen", rsPot.dark), p.box(k * 3.6, 127, -35.6, 1.4, 27, 0.5), p.use("bone", 0x1c1e20), p.tube([[k * 9.6, 138, -25], [k * 12.4, 158, -27], [k * 15.6, 181, -29.4]], near ? [0.75, 0.6, 0.5] : [1.6, 1.4, 1.2], { seg: 5, cap: "bt" }), p.tube([[k * 9.4, 135, -24.8], [k * 10.3, 143, -25.4]], near ? 1.3 : 2.0, { seg: 6 });
    p.on(knTorsoBone).at(18.8, 98, 7.4, 0, 1.12, 0.06, () => { p.use("bone", 0x24272a), p.loft([[-6.4, 6.4, 1.8, 2.0, 0], [-3, 8.6, 2.2, 2.2, 0], [4, 8.6, 2.2, 2.2, 0], [6.4, 6.6, 1.6, 2.0, 0]], { seg: near ? 14 : 8, square: 3.4, cap: "bt" }); if (!near) return; for (const k of xe) p.use("steel", 0x8d9499), p.tube([[k * 4.4, 1.4, 2.0], [k * 4.4, 1.4, 4.4]], [0.5, 0.95], { seg: 7, cap: "t" }), p.use("steel", 0x596066), p.tube([[k * 4.4, 1.4, 1.9], [k * 4.4, 1.4, 2.4]], 1.8, { seg: 10, cap: "t" }); p.use("steel", 0x7fa3ad), p.box(0, -2.4, 2.25, 5.0, 2.6, 0.2), p.use("bone", 0x24272a), p.tube([[0, 6, 0], [0, 9, 0.4], [3.4, 12, 0.6]], [0.8, 0.8, 0.7], { seg: 6, cap: "t" }); });
  }
  function rsPilotHead(p) {
    const near = !p.far; rsHelmet(p, 3, 0, 0, 2); p.on(4).at(0, 175.6, 12.6, -0.34, 0, 0, () => { p.use("bone", 0x1d2022), p.loft([[-4.4, 7.4, 3.4, 2.4, 0], [-3.4, 8.6, 4.6, 2.6, 0], [3.0, 8.6, 4.6, 2.6, 0], [4.2, 7.4, 3.6, 2.4, 0]], { seg: near ? 16 : 8, square: 3.8, cap: "bt" }); if (!near) return; p.use("bone", 0x3a3f42), p.box(0, 0, 4.7, 9.6, 3.6, 0.4), p.use("bone", 0xb5622a), p.box(6.0, 2.0, 4.65, 1.6, 0.8, 0.3); for (const k of xe) p.use("bone", 0x111314), p.tube([[k * 7.6, 3, 1], [k * 8.6, 9.6, 0.6]], [0.5, 1.0], { seg: 6, cap: "t" }), p.box(k * 4.4, -1.0, -3.2, 5.0, 4.4, 1.8); });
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
  // A mat rolled by hand: thick in the middle, drawn in by its two straps, no end like the other
  var rsRoll = (w, y, z) => [-1, -0.97, -0.75, -0.49, -0.25, 0, 0.25, 0.49, 0.75, 0.97, 1].map((u, i) => [u * w, y + 0.35 * Math.sin(i * 2.1), z + 0.3 * Math.sin(i * 1.3)]), rsRollR = (r) => [0.72, 0.98, 1.05, 0.88, 1.04, 1.08, 1.03, 0.88, 1.02, 1.0, 0.78].map((v) => v * r);
  function rsBed(p, hex) { // a blanket rolled under the pack
    p.on(2).use("wool", hex), p.tube(p.far ? [[-17.4, 103, -24], [17.4, 103, -24]] : rsRoll(17.4, 103, -24), p.far ? [5.1, 5.1] : rsRollR(5.3), { seg: p.far ? 7 : 11 }), p.use("leather", rsPot.dark), xe.forEach((k) => p.tube([[k * 9 - 0.9, 103, -24.4], [k * 9 + 0.9, 103, -24.4]], 5.75, { seg: 9, cap: "" }));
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
    const K = kit >= 100 && rsWearNow ? [rsWearNow.rolled || 0, 0, 0, rsWearNow.pads || 0, role === "rifle" ? ["", "", "bandolier", "bed"][kit % 4] : "", rsWearNow.scarf || 0] : rsKits[kit] || rsRoleKits[role] || [0, 0, 0, 3, "", 0], was = { ...rsPot }; Object.assign(rsPot, rsTones[K[1]], rsWebs[K[2]]); try { rsBody1(p, look, gear, role, K, kit); } finally { Object.assign(rsPot, was); }
  }
  // A sleeve rolled above the elbow; the bare forearm is a piece of its own, or every body would be needed in five skins
  function rsBareArms(p, face, sleeve = 1, hand = 0) { if (hand) knHands(p, { skin: rsSkins[face], open: 0 }); if (!sleeve) return; p.use("skin", rsSkins[face]); const from = p.P.length / 3; for (const k of xe) knLimb(p, k, false, 0.94, p.far ? 1.96 : 1.86, 0.1, { seg: p.far ? 7 : 9, step: p.far ? 0.4 : 0.22 }); rsPaint(p, from, (x, y, z) => [0.22 * knSmooth(0.2, 0.9, Math.sin(y * 0.5 + z * 0.7)) + 0.12, 0x6b5136, y < 93 ? 0.85 : 1]); }
  var rsLegs = () => rsPot.legs ? [rsPot.legMat || "knit", rsPot.legs] : ["linen", rsPot.cloth]; // trousers of another cloth than the jacket
  var rsDress = {}; // role => what he wears over his clothes in place of plates and pouches (04zu-crew.js)
  // What men of the west have on their heads and in their hands
  function rsHeadWest(seed, role, L, o) {
    const plain = role === "rifle", kind = plain ? rsHeadOf(seed) : 0, more = role === "gunner" ? 2 : role === "radio" ? 1 : role === "rocket" ? 0 : role === "medic" ? 2 : rsDice(seed, 12) % 3;
    return role === "leader" ? ["head/cap", rsCap] : role === "marksman" ? ["head/cowl", rsCowl] : role === "drone" ? ["head/pilot", rsPilotHead] : kind === 4 ? ["head/hat", rsHat] : ["head/service" + kind + more, (p) => rsHelmet(p, L, 0, kind, more)];
  }
  function rsGunWest(seed, role) { return role === "gunner" ? { table: rfMG, key: "arm/light", build: rfMGun } : role === "marksman" ? { table: rfDMR, key: "arm/marksman", build: rfDMRifle } : { table: rfGun, key: "arm/rifle" + rfSkinOf(seed), build: (p) => rfRifleOf(p, rfSkinOf(seed)) }; }
  function rsBody1(p, look, gear, role, [roll, , , pads, carries, scarf], kit = -1) {
    const c = rsPot.cloth, smock = look === 2, field = rsLivery === "tape" && look !== 2 && (role === "grenadier" || role === "rocket" || role === "gunner" || role === "rifle" && gear !== 1 || rsRoles[role]?.jacket || rsPot.jacket && !rsRoles[role]?.suit), suit = rsRoles[role]?.suit, hem = smock ? 87 : field ? 88.5 : 97; // field: the jacket hangs over the belt line; else the combat shirt of thin knit, its tail in the trousers
    const lit = (v) => Math.max(0.42, 1 + (v < 0 ? 0.72 : 0.22) * v), armed = rsSide(role), rolled = roll ? 1 : 0; let from = p.P.length / 3; const mark = () => { from = p.P.length / 3; };
    p.use(...rsLegs()), rsFlat(p, () => xe.forEach((k) => { const f = rsFold(k, 1); knLimb(p, k, true, 0, rsPot.shoe ? 1.92 : 1.66, (t, th) => 0.5 - (k < 0 && armed ? rsPress(t, th) : 0) - 0.5 * knSmooth(0.12, 0.0, t) + 1.2 * knSmooth(0.1, 0.6, t) + 0.9 * knSmooth(1.30, 1.44, t) + 0.45 * Math.exp(-(((t - 1.53) / 0.07) ** 2)) - 0.75 * Math.exp(-(((t - 1.10) / 0.11) ** 2)) * (0.55 - 0.45 * Math.cos(th)) + 0.55 * Math.exp(-(((t - 1.30) / 0.10) ** 2)) * Math.max(0, -Math.cos(th)) + (p.far ? 0 : 1.75 * f(t, th)), { arc: rsInseam(k, 1), seg: p.far ? 12 : 22, step: p.far ? 0.2 : 0.05, folds: 0.4, bag: 0.9, seed: k, shade: (t, th) => lit(f(t, th)) }); })), p.use(...rsLegs()), knRumpRf(p, 0.9);
    // Two shades of cloth, earth on the knees (the right one he kneels on) and shins, dust on the seat
    rsPaint(p, from, (x, y, z) => { const knee = Math.exp(-(((y - 48) / 7.5) ** 2)) * knSmooth(-2, 6, z), low = knSmooth(44, 24, y), b = rsBlot(x, y, z); const n = Math.sin(x * 0.9 + y * 0.7) * Math.sin(y * 0.5 - z * 0.8) * 0.5 + 0.5; return [Math.min(0.78, knee * (x < 0 ? 0.80 : 0.50) * (0.6 + 0.6 * n) + low * 0.42 * (0.35 + 0.65 * b) * (0.5 + 0.7 * n)), rsMud, y > 88 ? 0.92 : 1]; });
    if (!p.far) p.on(0).use("linen", rsPot.pocket), p.tube([[0, 98, 12.6], [0, 92, 12.7], [0.2, 86, 10.6]], [[0.9, 0.35]], { seg: 4 });
    // Seams, a second layer on knee and seat, the drawstring over the boot
    if (!p.far && rsPot.seam) for (const k of xe) p.use("knit", rsPot.seam), knLimb(p, k, true, 0.16, 1.88, (t) => 2.5 + 0.6 * knSmooth(1.2, 1.5, t), { seg: 2, step: 0.06, thick: 0.2, arc: [k * Math.PI / 2 - 0.16, k * Math.PI / 2 + 0.16] });
    if (!p.far && !rsPot.plain) for (const k of xe) { const side = k * Math.PI / 2; p.use("linen", rsPot.pocket), knLimb(p, k, true, 0.80, 1.32, (t) => 3.7 - 0.9 * Math.abs((t - 1.06) / 0.26) ** 4, { seg: 8, step: 0.05, thick: 0.4, arc: [-0.86, 0.86] }), p.use("linen", rsCam(70)), knLimb(p, k, true, 0.80, 1.50, 3.5, { seg: 1, step: 0.05, thick: 0.4, arc: [side - 0.05, side + 0.05] }); }
    // Pockets on the thighs, pads on the knees
    for (const k of rsPot.plain ? [] : armed ? [1] : xe) { const side = k > 0 ? Math.PI / 2 : -Math.PI / 2; p.use(...rsLegs()), knLimb(p, k, true, 0.42, 0.78, (t) => 3.7 - 1.5 * knSmooth(0.70, 0.78, t) - 1.0 * knSmooth(0.47, 0.42, t), { seg: 5, step: 0.07, thick: 1.0, arc: [side - 0.62, side + 0.62] }), p.use("linen", rsPot.pocket), knLimb(p, k, true, 0.40, 0.53, 4.0, { seg: 5, step: 0.07, thick: 0.5, arc: [side - 0.68, side + 0.68] }); if (p.far) continue;
      p.use("linen", rsCam(66)), knLimb(p, k, true, 0.535, 0.77, (t) => 3.75 - 1.3 * knSmooth(0.70, 0.78, t), { seg: 1, step: 0.05, thick: 0.3, arc: [side - 0.07, side + 0.07] }), p.use("bone", 0x33352c); for (const e of xe) { const q = knLimbPoint(k, true, 0.495, side + e * 0.42, 4.6); p.on(k > 0 ? 11 : 14).ball(q[0], q[1], q[2], 0.6, 0.6, 0.6, 6, 4); } }
    xe.forEach((k) => { if (!(pads & (k > 0 ? 1 : 2))) return; rsKnee(p, k); });
    if (armed) rsHolster(p); mark();
    // High boots with a thick sole
    rsBoots(p);
    rsPaint(p, from, (x, y, z) => { const n = Math.sin(x * 1.3 + z * 0.8) * Math.sin(z * 0.6 - y * 1.1) * 0.5 + 0.5; return [Math.min(0.8, 0.75 * knSmooth(15, 3, y) * (0.5 + 0.7 * n) + 0.18 * n), n > 0.72 ? rsDust : 0x54442e, 1 + 0.12 * (n - 0.5)]; });
    rsPot.shoe || (p.use("leather", rsPot.dark), xe.forEach((k) => knLimb(p, k, true, 1.56, 1.62, 2.5, { seg: 9, step: 0.05 })));
    if (!p.far && !rsPot.shoe) { p.use("linen", 0x2b2620); for (const k of xe) { for (let i = 0; i < 4; i++) p.on(k > 0 ? 12 : 15).at(k * 10.2, 25 - i * 4, 6.6 - i * 0.2, 0, k * 0.1, (i % 2 ? 1 : -1) * 0.22, () => p.box(0, 0, -0.5, 3.6, 0.6, 0.5)); p.on(k > 0 ? knB.footL : knB.footR).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => { for (let i = 0; i < 3; i++) p.box(0, 8.9 - i * 1.3, 4.6 + i * 2.5, 3.4, 0.5, 0.6); p.use("leather", rsPot.boot), p.ball(0, 3.2, 14.6, 5.3, 3.6, 5.6, 10, 6), p.use("linen", 0x2b2620); }); } }
    p.use("leather", rsPot.sole || 0x231d18); for (const k of xe) p.on(k > 0 ? knB.footL : knB.footR).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => { p.loft([[0.1, 4.7, 20.6, 9.0, 0], [2.3, 5.1, 21.0, 9.4, 0]], { seg: 12, square: 2.7, cap: "bt" }); });
    // Smock or shirt in one piece with its sleeves
    const tape = rsLivery === "tape", own = look === 3 || tape ? [c, 0] : [1, 0.95], end = rolled ? 0.99 : 1.9; mark();
    p.use(rsPot.mat || "linen", ...own), rsFlat(p, () => xe.forEach((k) => { const f = rsFold(k, 0); knLimb(p, k, false, -0.14, end, (t, th) => 1.15 * (1 - 0.75 * knSmooth(1.10, 1.80, t)) + 0.4 * Math.exp(-(((t - 1.0) / 0.16) ** 2)) - (tape ? 1.0 * rsNip(t, 0.70) : 0) + (p.far ? 0 : 1.85 * f(t, th)), { seg: 13, step: p.far ? 0.2 : 0.056, folds: 0.5, bag: 0.25, arc: rsInseam(k, 0), seed: k * 3 + 1, shade: (t, th) => lit(f(t, th)) }), rolled ? knLimb(p, k, false, 0.85, 1.01, (t, th) => 2.7 + 1.5 * Math.sin(Math.PI * knClamp((t - 0.85) / 0.16)) + 0.25 * Math.sin(th * 3 + k), { seg: p.far ? 8 : 12, step: p.far ? 0.08 : 0.032, shade: (t) => 0.78 + 0.42 * Math.sin(Math.PI * knClamp((t - 0.85) / 0.16)) }) : p.far || knLimb(p, k, false, 1.80, 1.91, 2.0, { seg: 10, step: 0.05, thick: 0.6 }); }));
    // Sun on the shoulders, sweat under the arms, earth on the elbows
    rsPaint(p, from, (x, y, z) => { const a = Math.abs(x), pit = Math.exp(-(((a - 16.5) / 3) ** 2) - (((y - 131) / 7) ** 2)), elbow = Math.exp(-(((y - 114) / 6) ** 2)) * knSmooth(-1, -5, z); return [0.62 * elbow + (y < 96 ? 0.18 : 0), rsMud, (y > 140 ? 1.06 : 1) * (1 - 0.36 * pit)]; });
    // A pocket with its flap on the upper arm, and the seam of the shoulder
    if (!p.far && look !== 3 && !rsPot.plain) xe.forEach((k) => { const side = k * Math.PI / 2, on = (t0, t1, off, w, how) => (p.use(...how), knLimb(p, k, false, t0, t1, off, { seg: 5, step: 0.06, thick: 0.5, arc: [side - w, side + w] })); if (!tape) return on(0.44, 0.76, 3.3, 0.62, ["linen", 0.86, 0.95]), on(0.42, 0.53, 3.9, 0.68, ["linen", 0.70, 0.95]); /* the pocket with its field of pile, and what is stuck on it */ on(0.17, 0.60, 2.5, 0.92, ["linen", rsPot.cloth]), on(0.22, 0.55, 2.9, 0.74, ["knit", rsPot.pile]), on(0.43, 0.53, 3.25, 0.44, ["knit", k > 0 ? 0x4b4a36 : 0x8d8057]); });
    if (tape) rsTapes(p, armed, (kit < 0 ? role.length : kit) % 2 ? 1 : -1), role === "marksman" || xe.forEach((k) => { const side = k * Math.PI / 2; p.use(...rsTape), p.far ? knLimb(p, k, false, 0.04, 0.50, 3.8, { seg: 6, step: 0.07, arc: [side - 1.10, side + 1.10] }) : (() => { const f = rsFold(k, 0), under = rsPot.plain ? 1.95 : 3.2; knLimb(p, k, false, rsPot.plain ? 0.16 : 0.20, rsPot.plain ? 0.40 : 0.42, (t, th) => under + (rsPot.plain ? 1.85 * Math.max(-0.3, f(t, th)) : 0.10 * Math.sin(th * 7 + t * 31)), { seg: 9, step: 0.028, thick: 0.25, arc: [side - 0.46, side + 0.46], shade: (t, th) => 0.94 + 0.08 * Math.sin(th * 7 + t * 31) }); })(); /* it is sewn to the sleeve and folds with it */ }); /* and a square of the same cloth on each shoulder: it is what the camera above sees first */
    if (look === 3 && !tape) p.use("wool", 1, 0.95), xe.forEach((k) => knLimb(p, k, false, -0.14, 0.62, 3.5, { seg: 12, step: 0.12, thick: 0.6, folds: 0.3 })); // broad brassards on both shoulders
    p.far || rolled || rsPot.plain || (p.use("linen", look === 3 || tape ? rsPot.pocket : 0.72, look === 3 || tape ? 0 : 0.95), xe.forEach((k) => knLimb(p, k, false, 0.84, 1.18, (t) => (tape ? 2.35 : 2.9) - 0.8 * Math.abs((t - 1.01) / 0.17) ** 3, { seg: 6, step: 0.06, thick: 0.5, arc: [Math.PI - 1.0, Math.PI + 1.0] })));
    mark(), p.use(...(tape && look === 1 && !field && !suit ? ["knit", rsPot.knit] : [rsPot.mat || "linen", ...(smock || rolled && look === 1 ? own : [c, 0])])), knCoat(p, { hem, off: smock ? 2.6 : field ? 2.1 : 1.7, flare: smock ? 1.7 : field ? 1.2 : 0.4, belt: 104, thick: smock ? rsHem : 0, folds: smock ? 0.5 : field ? 0.4 : 0.28, blouse: 0.5, seed: 2 });
    rsPaint(p, from, (x, y, z) => { const wet = knSmooth(143, 150, y) + 0.8 * Math.exp(-((x / 6) ** 2)) * knSmooth(0, -6, z) * knSmooth(108, 122, y) + 0.7 * Math.exp(-(((Math.abs(x) - 17) / 4) ** 2) - (((y - 130) / 7) ** 2)); const yoke = knSmooth(10, 13, Math.abs(x)) * knSmooth(122, 130, y), l = 1 - 0.34 * Math.min(1, wet); return yoke && !tape ? [yoke, -1, l] : [y < 92 ? 0.3 * rsBlot(x, y, z) : 0, rsMud, l]; }); // (the yoke of the shirt has the colour of the sleeve head, so a lifted arm shows no patch of another cloth)
    p.use("wool", ...(role === "leader" ? [0x8f8358, 0] : look === 3 ? tape ? [0x6f6c4a, 0] : [1, 0.95] : [rsPot.dark, 0]));
    if (look === 3) p.on((x, y) => y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knTorsoBone(x, y)).loft([[143, 14.6, 13.6, 11.4, -0.6], [146, 15.2, 14.2, 12.2, -0.8], [150, 12.8, 12.0, 11.4, -0.8], [153.4, 9.6, 9.0, 9.8, -0.6], [154, 8.2, 7.8, 8.6, -0.5]], { seg: 16, smooth: 2, fold: (th, t) => 0.55 * Math.sin(th * 5 + t * 5) }); // a scarf laid round the neck
    else if (scarf) p.use("wool", scarf).on((x, y) => y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knTorsoBone(x, y)).loft([[145, 13.4, 13.2, 11.8, -0.6], [148.4, 13.2, 12.8, 11.8, -0.8], [152.4, 10.4, 9.8, 10.2, -0.7], [155, 8.4, 8.0, 8.8, -0.5]], { seg: 16, smooth: 2, fold: (th, t) => 0.6 * Math.sin(th * 5 + t * 6) });
    else if (tape) rsCollar(p, look === 1 && !field && !suit ? ["knit", rsPot.knit] : [rsPot.mat || "linen", c]); else p.on(knTorsoBone).loft([[148.4, 10.6, 8.2, 9.6, -1.4], [152.4, 8.6, 7.8, 9.0, -0.9], [155.2, 8.1, 7.7, 8.6, -0.5]], { seg: 13, thick: 0.6 });
    if (rsDress[role]) return rsPot.bare || rsGloves(p), armed && rsNades(p), rsDress[role](p, look, kit);
    rsCarrier(p, look, gear, role, carries, smock);
    rsWaist(p, smock), p.use("linen", rsPot.pouch), gear === 2 || rsPouch(p, 1.62, 97.5, smock ? 2.4 : 1.8, 11, 15, 5.4, role === "gunner" ? "" : "bag"), carries === "bed" || rsPouch(p, Math.PI + 0.62, 99, smock ? 2.2 : 1.6, 9, 9, 5.4);
    if (armed) rsNades(p);
    if (gear === 2) { p.on(knTorsoBone).use("linen", rsPot.pouch), p.at(18.4, 96, -4, 0, 0, 0, () => p.loft([[-7, 3.0, 5.2, 5.2, 0], [4, 3.2, 5.6, 5.6, 0], [7, 1.6, 2.4, 2.4, 0]], { seg: 10, square: 2.8, smooth: 2, cap: "bt" })), p.use("bone", rsPot.poly), p.ball(18.4, 104, -4, 1.6, 1.4, 1.6, 7, 4); }
    if (rolled && !p.far) { p.use("knit", rsPot.palm), xe.forEach((k) => knLimb(p, k, false, 1.76, 1.88, 1.2, { seg: 9, step: 0.08 })); if (!p.far) { p.use("leather", 0x2e2a24), knLimb(p, 1, false, 1.62, 1.68, 0.8, { seg: 9, step: 0.06 }); const q = knLimbPoint(1, false, 1.65, 1.4, 1.1); p.use("steel", rsMetal), p.ball(q[0], q[1], q[2], 0.7, 1.3, 1.3, 7, 4); } } // the cuff of the glove, and a watch
    rsPot.bare || rsGloves(p);
    if (role === "casualty") return; // his pack stayed behind
    if (role === "sapper") return rsFlags(p);
    // The big shape
    if (role === "radio") return rsSet(p); if (role === "leader") return rsLeaderGear(p), rsPack(p, 108, 132, 11.5, 4.6, -19.4, 0); if (role === "gunner") rsBelt(p), xe.forEach((k) => rsPouch(p, k * 1.12, 101, 3.4, 12, 15, 7.4)), rsBarrelBag(p);
    if (carries === "bandolier") rsBandolier(p); if (carries === "shovel") rsShovel(p, look); if (carries === "bed") rsBed(p, look === 3 ? 0x9a8a62 : 0x7f7a52);
    if (role === "medic") return rsMedic(p); if (role === "grenadier") return rsPack(p, 108, 134, 12, 5, -20, 0), rsForty(p); if (role === "drone") return rsPilot(p); if (role === "marksman") return rsCape(p), rsSignal(p, 0, 138, -20.0, 17, 8, 0.06); if (role === "rocket" && rsArmies[rsArmyNow].tube) return rsPack(p, 104, 134, 12.6, 5.6, -20.6, 0), rsRounds(p); if (role === "rocket") return rsSignal(p, 0, 141, -19.4, 17, 7, 0.10);
    if (look === 1) rsPack(p, 108, 139, 13, 6.4, -21.2, 0);
    if (look === 2) rsPack(p, 106, 136, 14, 7, -21.8, 0), p.on(2).use("wool", rsPot.roll), p.tube(p.far ? [[-20.5, 140.6, -22.6], [20.5, 140.6, -22.6]] : rsRoll(20.5, 140.6, -22.6), p.far ? [5.2, 5.2] : rsRollR(5.4), { seg: p.far ? 7 : 11 }), p.use("leather", rsPot.dark), xe.forEach((k) => p.tube([[k * 10 - 1, 140.6, -22.6], [k * 10 + 1, 140.6, -22.6]], 5.7, { seg: 9 }));
    if (look === 3) { rsPack(p, 99, 146, 15.6, 8, -22.8, 1); for (const k of xe) p.on(2).use("wool", rsPot.pack), p.loft([[104, 3.8, 5, 5, -22.4, k * 18.4], [120, 3.8, 5, 5, -22.4, k * 18.4], [123, 2.6, 3.4, 3.4, -22.4, k * 18]], { seg: 9, square: 3, cap: "bt" }); }
  }
  {
    const rig = knRig; knRig = function (actor, c, seed) {
      const d = rig(actor, c, seed); if (!d.rf) return d; const look = rsLook === "mix" ? rsMix(seed) : typeof rsLook === "function" ? rsLook(seed) : rsLook; if (!look) return d;
      const said = rsRoleOf(seed), role = rsRoles[said] ? said : "rifle", R = rsRoles[role], army = rsArmies[rsArmyOf(seed)] ? rsArmyOf(seed) : "west", A = rsArmies[army], o = rsOwn(seed), L = rsLook === "mix" && R.look || (A.look ? A.look(look) : look), f = d.rf; d.look = L, d.role = role, d.army = army, f.pad = 1;
      f.plan = role !== "rifle" ? (rfPlans[role] ? role : "rifle") : rsLook === "mix" && rsDice(seed, 4) % 5 < 2 ? "cover" : "rifle", f.set = role === "radio" ? "strap" : null;
      if (rsLook === "mix") f.alt = { kneel: role === "radio" ? "kneelLow" : ["kneel", "kneelLow", "kneelTall"][rsDice(seed, 5) % 3], down: role === "gunner" ? "down" : ["down", "downDrawn", "downClose"][rsDice(seed, 6) % 3] };
      // Gun, head, body, bare skin: each army answers for itself, what it leaves open is as in the west (04zs2-armies.js)
      const W = A.wear?.(seed, role, o) || {}, plain = role === "rifle", kit = W.kit ?? (plain ? rsKitOf(seed, L, o.gear) : -1), G = R.gun ? R.gun(seed, A) : (A.guns?.[role] || rsGunWest(seed, role)); f.gun = G.table, Object.assign(o, W.face);
      const pot = R.pot ? { ...W.pot, ...(R.pot[army] || R.pot.west) } : W.pot, as = (build) => (p) => rsAs(army, pot, () => build(p)), pre = army === "west" ? "" : army + "/", head = R.head ? [R.head[0], R.head[1]] : W.head || rsHeadWest(seed, role, L, o), arms = W.bare ? [["bare/hands" + o.face + (W.rolled ? 1 : 0), (p) => rfDress(() => rsBareArms(p, o.face, W.rolled, 1)), 1]] : W.rolled ?? (plain ? rsKits[kit][0] : rsRoleKits[role]?.[0]) ? [["bare/arms" + o.face, (p) => rfDress(() => rsBareArms(p, o.face)), 1]] : [];
      d.pieces = [["face/service" + o.face + o.beard + o.mask + (o.style ?? ""), (p) => rsFace(p, o), 2], [pre + head[0], as(head[1]), 1], [pre + "body/service" + L + o.gear + role + kit, (p) => as(() => rfDress(() => rsBody(p, L, o.gear, role, kit)))(p), 1], ...arms, [G.key, G.build, 0, 1]].map(([key, build, body, gun]) => { let piece = knPieces.get(key); piece || knPieces.set(key, piece = { key, build: gun ? rfClean(build) : build, body }); piece.worn = (piece.worn || 0) + 1; return { piece, shot: false, hand: !!gun }; });
      return d;
    };
  }
