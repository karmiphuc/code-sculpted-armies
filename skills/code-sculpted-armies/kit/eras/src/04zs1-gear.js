  // ===== Eras: what the rifleman wears, piece by piece =====
  // Helmets with their rails, mounts and headsets, carriers with sewn webbing, pouches with magazines in them, packs with straps and zips.
  // Everything small is left out far away (p.far); the outline is the same.
  var rsTrim = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.86);
  // Where a thing lies on the trunk: angle, height, how far off the body
  function rsOnBody(th, y, off, W = [0, 0, 0, 0]) { knWaist(y, W); const c = Math.cos(th); return [(W[0] + off) * rsTrim(Math.sin(th)), y, W[3] + ((c > 0 ? W[1] : W[2]) + off) * rsTrim(c)]; }
  // One row of webbing sewn down every four centimetres: the loops stand out, the stitches lie deep
  function rsLoops(p, a0, a1, Y, off, hex = rsPot.edge, high = 2.1, n = 0) {
    if (p.far) { if (!p.mass) p.use("linen", hex), Y.forEach((y) => rsPanel(p, a0, a1, y, y + high, off + 0.3, { thick: 0.3, rows: 1 })); return; }
    n = n || Math.max(2, Math.round((a1 - a0) * 4.4)); p.use("linen", hex); for (const y of Y) p.on(knTorsoBone).grid(n * 4, 1, (s, t, q, i) => { const e = i % 4 === 0, v = rsOnBody(a0 + (a1 - a0) * s, y + high * t, off + (e ? 0.05 : 0.65)); q.x = v[0], q.y = v[1], q.z = v[2], q.shade = e ? 0.42 : 1.06 - 0.16 * (t < 0.5 ? 1 : 0); });
  }
  // A buckle with two prongs, lying flat before (0, 0, 0)
  function rsBuckle(p, w = 2.4, h = 3) { p.use("bone", 0x26292a), p.box(0, 0, 0, w, h, 0.9); if (p.far) return; p.use("bone", 0x4b5052), p.box(0, h * 0.1, 0.5, w * 0.42, h * 0.5, 0.2); for (const k of xe) p.box(k * w * 0.42, h * 0.12, 0.4, w * 0.13, h * 0.42, 0.3); }
  // ----- Pouches. kind "mag": two magazines stand out of it; "bag": soft and open; "med": with its cross and a red pull; else a flap, strap and buckle -----
  function rsPouchIn(p, w, h, d, kind) {
    const far = p.far, seg = far ? 8 : 12, body = (y0, y1, k = 1) => p.loft([[y0, w * 0.47 * k, d * 0.40, d * 0.45, 0], [y0 + h * 0.08, w * 0.5 * k, d * 0.52, d * 0.5, 0], [y1 - h * 0.06, w * 0.5 * k, d * 0.50, d * 0.5, 0], [y1, w * 0.48 * k, d * 0.42, d * 0.47, 0]], { seg, square: 5, cap: "bt" });
    if (kind === "mag") {
      p.use("bone", rsPot.mag), p.at(0, h * 0.10, -d * 0.05, 0.05, 0, 0, () => p.loft([[0, w * 0.36, d * 0.36, d * 0.36, 0], [h * 0.50, w * 0.36, d * 0.36, d * 0.36, 0], [h * 0.55, w * 0.31, d * 0.30, d * 0.30, 0]], { seg: 8, square: 6, cap: "t" }));
      p.use("linen", rsPot.pouch), body(-h * 0.5, h * 0.22); if (far) return;
      p.use("bone", rsPot.magRib || 0x24282a); for (const y of [0.34, 0.44]) p.box(0, h * y, 0, w * 0.76, h * 0.03, d * 0.74); p.use("linen", rsPot.edge), p.box(0, h * 0.18, d * 0.03, w * 1.04, h * 0.07, d * 1.04);
      p.use("linen", rsPot.web); for (const y of [-0.30, -0.06]) p.box(0, h * y, d * 0.55, w * 0.98, h * 0.13, 0.5); p.use("linen", rsPot.dark); for (const x of [-0.25, 0.25]) p.box(w * x, -h * 0.18, d * 0.58, 0.35, h * 0.4, 0.5);
      p.use("linen", 0x2b2c26), p.tube([[-w * 0.3, h * 0.16, d * 0.56], [-w * 0.06, h * 0.40, d * 0.46], [0, h * 0.60, d * 0.1], [w * 0.06, h * 0.40, d * 0.46], [w * 0.3, h * 0.16, d * 0.56]], 0.24, { seg: 4, cap: "" }), p.use("linen", rsPot.tab), p.box(0, h * 0.60, d * 0.1, 1.2, 1.5, 0.7); return;
    }
    if (kind === "bag") return p.use("linen", rsPot.pouch), p.loft([[-h * 0.5, w * 0.36, d * 0.36, d * 0.3, 0], [-h * 0.36, w * 0.5, d * 0.56, d * 0.42, 0], [h * 0.2, w * 0.53, d * 0.6, d * 0.42, 0], [h * 0.46, w * 0.5, d * 0.5, d * 0.42, 0]], { seg: 12, square: 2.8, smooth: 2, cap: "b", fold: (th, t) => 0.35 * Math.sin(th * 5 + t * 6) * (1 - t) }), p.use("linen", rsPot.dark), p.loft([[h * 0.40, w * 0.47, d * 0.47, d * 0.4, 0], [h * 0.41, w * 0.46, d * 0.46, d * 0.39, 0]], { seg: 10, square: 2.8, cap: "t" }), p.use("linen", rsPot.edge), p.loft([[h * 0.38, w * 0.54, d * 0.57, d * 0.45, 0], [h * 0.49, w * 0.54, d * 0.57, d * 0.45, 0]], { seg: 12, square: 2.8, thick: 0.6 }), far || (p.use("linen", rsPot.web), p.box(0, -h * 0.02, d * 0.57, w * 0.2, h * 0.8, 0.5), p.at(0, h * 0.12, d * 0.62, 0, 0, 0, () => rsBuckle(p, w * 0.24, h * 0.13)));
    p.use("linen", rsPot.pouch), body(-h * 0.5, h * 0.44); p.use("linen", rsPot.web), p.loft([[h * 0.06, w * 0.52, d * 0.59, d * 0.5, 0], [h * 0.10, w * 0.525, d * 0.60, d * 0.5, 0], [h * 0.42, w * 0.52, d * 0.56, d * 0.5, 0], [h * 0.51, w * 0.48, d * 0.44, d * 0.48, 0]], { seg, square: 5, cap: "bt" }); if (far) return;
    p.use("linen", rsPot.edge), p.box(0, h * 0.075, d * 0.595, w * 0.98, h * 0.035, 0.35);
    if (kind === "med") return p.use("knit", 0x3f5a3a), p.box(0, h * 0.28, d * 0.60, w * 0.42, h * 0.26, 0.3), p.use("linen", 0xd8d4c4), p.box(0, h * 0.28, d * 0.64, w * 0.09, h * 0.20, 0.3), p.box(0, h * 0.28, d * 0.64, w * 0.28, h * 0.065, 0.3), p.box(w * 0.4, h * 0.50, d * 0.3, 1.0, 2.4, 1.6);
    p.use("linen", rsPot.edge), p.box(0, -h * 0.06, d * 0.60, w * 0.17, h * 0.56, 0.45), p.at(0, -h * 0.02, d * 0.66, 0, 0, 0, () => rsBuckle(p, w * 0.28, h * 0.17)), p.use("linen", rsPot.web), p.box(0, -h * 0.32, d * 0.55, w * 0.98, h * 0.10, 0.4);
  }
  function rsPouch(p, th, y, off, w, h, d, kind = "") { const v = rsOnBody(th, y, off + d / 2); p.on(knTorsoBone).at(v[0], v[1], v[2], 0, th, 0, () => rsPouchIn(p, w, h, d, kind)); }
  // ----- Helmets -----
  // kind: see rsHeadOf. 0 and 2 are cut high over the ears, with a rail there; 1 (net) and 3 (pale cover) come down over them.
  // more: 0 goggles on the brow, 1 the night glasses folded up, 2 the bare mount and glasses before the eyes
  function rsHelmet(p, look, hat = 0, kind = 0, more = 0) {
    const far = p.far, high = kind === 0 || kind === 2, top = 183.6, S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.92), near = (th) => Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) / Math.PI;
    const lo = high ? (a) => 170.0 + 1.9 * knSmooth(0.24, 0.36, a) - 6.6 * knSmooth(0.60, 0.74, a) : (a) => 169.8 - 5.6 * knSmooth(0.22, 0.46, a) - 1.2 * knSmooth(0.6, 0.95, a), wide = (a) => 1 + 0.045 * knSmooth(0.2, 0.5, a);
    const at = (th, y, off, q = {}) => { const a = near(th), l = Math.min(lo(a), y), u = knClamp((y - l) / (top - l)), g = Math.pow(Math.max(0, 1 - u ** 2.5), 0.5) * wide(a) * (1 - 0.05 * u), c = Math.cos(th); q.x = Math.sin(th) * (11.7 * g + off), q.y = y, q.z = -0.8 + S(c) * ((c > 0 ? 12.9 : 13.7) * g + off); return q; };
    const patch = (a0, a1, y0, y1, off, o = {}) => p.on(4).grid(o.n || (far ? 3 : 6), o.m || 2, (s, t, q) => { const a = a0 + (a1 - a0) * s; at(a, lo(near((a0 + a1) / 2)) + y0 + (y1 - y0) * t, off - (o.round ? 0.5 * Math.abs(s * 2 - 1) ** 4 : 0), q), o.shade && (q.shade = o.shade(s, t)); }, { thick: o.thick ?? 0.5 });
    const C = { 0: ["linen", rsCam(108), 0x5c5a40], 1: ["linen", rsCam(84), 0x5c5a40], 2: ["bone", 0x6c6f52, 0x4c5140], 3: ["linen", rsCam(124), 0x7d7552], 5: ["linen", rsCam(108), 0x4a5038] }[kind];
    p.on(4).use(C[0], C[1]); let from = p.P.length / 3;
    p.grid(p.seg(36, 12), far ? 5 : 12, (s, t, q) => { const th = Math.PI + s * knTau, l = lo(near(th)), seam = Math.min(Math.abs(Math.sin(th)), 1); at(th, l + (top - l) * Math.sin(t * Math.PI / 2), far || kind === 2 ? 0 : 0.16 * Math.sin(th * 5 + 1) * (1 - t) * t * 3 + 0.35 * Math.exp(-((seam / 0.10) ** 2)) * (1 - t), q); q.shade = (t < 0.10 ? 0.82 : 1) * (0.92 + 0.16 * t); }, { thick: far ? 0.9 : 0 });
    if (kind === 2) rsPaint(p, from, (x, y, z) => { const n = Math.sin(x * 0.9 + z * 0.4) + Math.sin(y * 1.1 - z * 0.7) + 0.7 * Math.sin(x * 0.5 - y * 0.6 + 2); return n > 0.7 ? [0.75, 0x8a7a55, 1] : n < -1.2 ? [0.7, 0x474a35, 1] : [0.3 * knSmooth(177, 183, y), rsDust, 1]; }); /* sprayed by hand over a rag */
    // The rim: a turned edge; the low ones have a short brim. Dark pads within
    p.use("bone", high ? 0x33372f : 0x5a5639), p.grid(p.seg(30, 10), 2, (s, t, q) => { const th = Math.PI + s * knTau, a = near(th), e = t * (high ? 0.75 : 2.1 - 1.3 * knSmooth(0.16, 0.36, a)); at(th, lo(a) + 0.4, e, q), q.y -= e * (0.25 + 0.5 * a), q.shade = 0.7 + 0.6 * t; }, { thick: 0.8 });
    if (!far) p.use("linen", 0x3a3a30), p.grid(20, 1, (s, t, q) => { const th = Math.PI + s * knTau, a = near(th); at(th, lo(a) + 0.6 - 2.0 * t, -1.6 - 0.5 * t, q), q.shade = 0.75; }, { thick: 0.5 });
    // The army's colour: a band round it, a square on the crown for who looks from above
    p.use(...(rsLivery === "tape" ? rsTape : ["wool", 1, 0.95])), p.grid(p.seg(32, 12), 1, (s, t, q) => { const th = Math.PI + s * knTau; at(th, lo(near(th)) + 1.3 + t * (far ? 5.4 : 3.1), far ? 0.9 : 0.55 + (far ? 0 : 0.10 * Math.sin(th * 7 + t * 2)), q); }); if (kind !== 1) p.use(...(rsLivery === "tape" ? rsTape : ["wool", 1, 0.95])), rsLivery === "tape" ? p.grid(far ? 6 : 18, 1, (s, t, q) => { const e = s * 2 - 1, l = lo(0.5), u = Math.pow(Math.cos(e * Math.PI / 2 * 0.90), 0.75), w = (t - 0.5) * (far ? 4.6 : 3.0); at((e < 0 ? -1 : 1) * 1.60, l + (top - l) * u, 0.5, q), q.z += w - 0.8, q.y += 0.45 * u - 0.03 * w * w * u; }, { flip: true, thick: 0.25 }) : patch(Math.PI - 0.30, Math.PI + 0.30, 9.8, 12.9, 0.35, { thick: 0.3 });
    if (kind === 1) { // strips of cloth knotted into the net: his head has no smooth edge
      const N = far ? (p.mass ? 0 : 9) : 58, r = knRand(5), q = {}; for (let i = 0; i < N; i++) { const th = i * 2.39996, u = 0.16 + 0.80 * Math.sqrt((i + 0.5) / N), l = lo(near(th)); at(th, l + (top - l) * (1 - u * u * 0.80), 0.3, q); const c = Math.cos(th), g = Math.sqrt(1 - Math.min(1, u) ** 2), nx = Math.sin(th) * u, nz = c * u, m = Math.hypot(nx, g, nz); rsRag(p, q.x, q.y, q.z, nx / m, g / m, nz / m, (far ? 7 : 4.2) * (0.8 + 0.5 * r()), far ? 5 : 2.3, r() * 6.3, rsRags[r() * 5 | 0]); }
    }
    if (kind !== 1) {
      if (!far) { // pile for badges, at the sides and behind the crown; a band of elastic on the covers, vents in the bare shell
        for (const k of xe) p.use("wool", kind === 2 ? 0x565b45 : C[2]), patch(k * 0.62, k * 1.18, 6.4, 10.4, 0.3, { round: 1, thick: 0.25 });
        if (kind === 2) { p.use("bone", 0x1b1d1a); for (const k of xe) for (const a of [1.42, 1.86]) patch(k * a, k * (a + 0.26), 5.6, 7.0, 0.12, { n: 2, m: 1, thick: 0.1 }); }
        else p.use("linen", rsPot.dark), p.grid(28, 1, (s, t, q) => { const th = Math.PI + s * knTau; at(th, lo(near(th)) + 4.7 + t * 1.2, 0.55, q), q.shade = Math.round(s * 28) % 4 ? 1 : 0.6; });
      }
      // The mount on the brow: a plate with its cut, screws
      if (more === 4) rsGoggleBag(p, at, lo); else if (more === 3); else if (more) p.use("bone", 0x2c302e), patch(-0.30, 0.30, 4.0, 9.4, 0.85, { n: 4, round: 1, thick: 0.7 }), far || (p.use("steel", 0x7d848a), patch(-0.13, 0.13, 4.8, 8.4, 1.05, { n: 2, m: 1, thick: 0.3 }), p.use("bone", 0x17191a), patch(-0.07, 0.07, 5.2, 7.8, 1.2, { n: 2, m: 1, thick: 0.2 }), p.use("steel", rsMetal), xe.forEach((k) => { const q = at(k * 0.23, lo(0) + 5, 1.1); p.ball(q.x, q.y, q.z, 0.5, 0.5, 0.4, 5, 3); }));
      else { // goggles: frame, two panes with a light rim, strap
        p.use("bone", rsPot.poly), p.grid(p.seg(12, 5), 2, (s, t, q) => { const a = (s - 0.5) * 1.9; at(a, lo(0) + 4.4 + t * 4.8, 2.5 - 1.5 * Math.abs(t * 2 - 1) ** 2 - 0.8 * Math.abs(s * 2 - 1) ** 4, q); }, { thick: 0.8 });
        p.use("steel", 0xb07a34); for (const k of xe) p.grid(4, 2, (s, t, q) => { const a = k * (0.12 + s * 0.66); at(a, lo(0) + 5.3 + t * 3.0, 2.75, q), q.shade = 0.7 + 0.6 * t * (1 - 0.5 * s); }, { thick: 0.2 }); p.use("linen", rsPot.dark), p.grid(p.seg(18, 6), 1, (s, t, q) => { const a = 0.95 + s * (knTau - 1.9); at(a, lo(0) + 6.0 - 2.0 * Math.sin(s * Math.PI) + t * 2.2, 0.85, q); });
      }
      if (more === 1) { // night glasses on their arm, folded up over the brow
        p.on(4).use("bone", 0x2c302e), p.tube([[0, 175.4, 12.6], [0, 177.4, 13.8], [0, 180, 12.4]], [[1.8, 1.1]], { seg: 5, up: [1, 0, 0] }), p.box(0, 180.0, 12.2, 6.6, 2.2, 3.0);
        for (const k of xe) p.use("bone", 0x3f4438), p.at(k * 2.75, 181.2, 11.6, -0.70, 0, 0, () => { p.tube([[0, 0, -2.4], [0, 0, -1.6], [0, 0, 3.2], [0, 0, 3.8], [0, 0, 5.8]], [1.4, 1.75, 1.75, 2.05, 2.05], { seg: far ? 6 : 10, cap: "bt" }); if (far) return; p.use("bone", 0x202322), p.tube([[0, 0, 0.6], [0, 0, 1.8]], 1.9, { seg: 10 }), p.use("steel", 0x46604a), p.tube([[0, 0, 5.75], [0, 0, 5.95]], 1.6, { seg: 9, cap: "t" }); });
      }
      if (high) for (const k of xe) { // the rail over the ear and what hangs on it: the headset
        p.use("bone", 0x33372f), patch(k * 1.02, k * 2.02, 1.2, 4.0, 1.0, { n: 5, thick: 0.8 });
        if (!far) { p.use("bone", 0x191b18); for (let i = 0; i < 4; i++) patch(k * (1.10 + i * 0.23), k * (1.24 + i * 0.23), 2.0, 3.1, 1.12, { n: 1, m: 1, thick: 0.1 }); p.use("steel", rsMetal); for (const a of [1.05, 1.99]) { const q = at(k * a, lo(near(a)) + 2.6, 1.2); p.ball(q.x, q.y, q.z, 0.5, 0.5, 0.5, 5, 3); } }
        rsEar(p, k, kind === 2 ? 0x565b45 : 0x6d6644);
      }
      p.use("bone", 0x3a3e35), p.on(4), p.at(0, lo(1) + 5.6, -14.6, 0.16, 0, 0, () => { p.box(0, 0, 0, 6.6, 4.4, 2.2); if (!far) p.use("linen", rsPot.edge), p.box(0, 0.2, -1.15, 5.4, 0.8, 0.3), p.use("bone", 0x202322), p.box(0, 1.6, -1.1, 6.7, 0.5, 0.4); });
      if (!far) p.use("bone", 0xb5a77c), p.at(0, 182.2, -7.6, -0.62, 0, 0, () => { p.box(0, 0.6, 0, 2.2, 1.6, 4.2), p.use("bone", 0x202322), p.box(0, 1.45, 1.2, 0.9, 0.4, 0.9); }); // the small lamp by which his own side knows him
    }
    if (more === 2) rsShades(p); rsChin(p);
  }
  // A cup over the ear, its cushion against the head, a short horn before the mouth on the left
  function rsEar(p, k, hex) {
    p.on(4).use("bone", 0x1f2221), p.at(k * 9.6, 163.6, -1.0, 0, 0, 0, () => { p.tube([[-k * 1.0, 0, 0], [k * 1.4, 0, 0]], [[4.7, 3.7]], { seg: p.far ? 7 : 12, up: [0, 1, 0], cap: "bt" }); p.use("bone", hex), p.tube([[k * 1.2, 0, 0], [k * 2.9, 0.1, 0], [k * 3.5, 0.2, 0]], [[4.3, 3.3], [4.0, 3.1], [2.9, 2.2]], { seg: p.far ? 7 : 12, up: [0, 1, 0], cap: "bt" }); if (p.far) return; p.use("bone", 0x26292a), p.box(k * 3.5, 0.6, 0, 0.4, 3.4, 1.4), p.box(k * 2.2, 5.4, 0, 1.0, 4.4, 1.8), p.ball(k * 2.9, -3.2, 1.6, 0.8, 0.8, 0.8, 5, 3); });
    if (k > 0 && !p.far) p.use("bone", 0x1f2221), p.tube([[11.6, 160.6, 1.6], [10.8, 157.4, 6.6], [7.2, 156.2, 10.6], [4.0, 156.6, 12.6]], 0.36, { seg: 4 }), p.ball(3.6, 156.7, 12.8, 1.35, 0.9, 0.8, 7, 4);
  }
  // Shooting glasses: one bent pane, dark, with a lighter upper edge
  function rsShades(p) {
    const at = (a, y, e, q) => { q.x = Math.sin(a) * (8.5 + e), q.y = y - 0.8 * Math.abs(Math.sin(a)) ** 3, q.z = 0.9 + Math.cos(a) * (10.3 + e); }; p.on(4).use("lacquer", 0x3d3022); for (const k of xe) p.grid(p.seg(10, 4), p.far ? 2 : 5, (s, t, q) => { const u = s * 2 - 1, a = k * (0.13 + 0.86 * (k > 0 ? s : 1 - s)), e = (k > 0 ? s : 1 - s), low = 162.75 + 0.9 * (1 - e) ** 3 + 0.7 * e ** 3; at(a, knMix(low, 165.6, t), 0.35 - 0.25 * Math.abs(u) ** 4, q), q.shade = 0.55 + 2.4 * knSmooth(0.35, 0.95, t) * Math.exp(-(((e - 0.38 - t * 0.12) / 0.20) ** 2)) + 0.3 * t; }, { thick: 0.3 });
    p.use("bone", 0x1c1e1d), p.grid(p.seg(12, 5), 1, (s, t, q) => at((s - 0.5) * 2.2, 165.4 + 0.55 * t, 0.5, q), { thick: 0.5 }); p.far || xe.forEach((k) => p.tube([[k * 7.6, 165.6, 6.2], [k * 8.9, 165.2, 1.0]], [[0.6, 0.25]], { seg: 4, cap: "" }));
  }
  // Two shades beside the ground colour: -1 the dark one, 1 the light one, 0 none; in broken bands as on woven field cloth
  var rsCamo = (x, y, z) => { const a = Math.sin(x * 0.27 + y * 0.17 + 1.1 + 0.9 * Math.sin(z * 0.23)) + 0.9 * Math.sin(y * 0.36 - z * 0.21 + 0.8 * Math.sin(x * 0.31)) + 0.5 * Math.sin((x - z) * 0.55 + y * 0.42); return a > 0.85 ? -1 : a < -1.15 ? 1 : 0; };
  // ----- The knee: a cushion, a hard shell with two grooves, straps above and below -----
  function rsKnee(p, k) {
    const cap = (w, h, z0, high, off, o = {}) => p.grid(p.far ? 4 : 12, p.far ? 4 : 14, (s, t, q) => { const u = s * 2 - 1, v = t * 2 - 1, e = Math.pow(Math.max(0, 1 - Math.abs(u) ** 2.8), 0.55) * Math.pow(Math.max(0, 1 - Math.abs(v) ** 3.4), 0.5), rib = off ? 0.55 * (Math.exp(-(((v - 0.36) / 0.09) ** 2)) + Math.exp(-(((v + 0.36) / 0.09) ** 2))) : 0; q.x = k * 9.9 + w * u * (1 - 0.14 * v * v), q.y = 49.8 + h * v, q.z = z0 + (high - rib) * e, q.shade = (e < 0.25 ? 0.7 : 0.92 + 0.22 * e) * (1 - 0.75 * rib); }, { thick: 1.4 });
    p.on(k > 0 ? 12 : 15).use("linen", rsPot.dark), cap(5.7, 7.2, 8.2, 2.3, 0); const from = p.P.length / 3; p.use("bone", rsPot.pad), cap(4.7, 5.9, 8.8, 3.0, 1); if (p.far) return;
    rsPaint(p, from, (x, y, z) => [0.45 * knSmooth(11.4, 12.8, z), rsDust, 1]); p.use("steel", rsMetal); for (const e of xe) p.ball(k * 9.9 + e * 4.0, 49.8, 10.0, 0.6, 0.6, 0.5, 5, 3);
    p.use("linen", rsPot.dark), knLimb(p, k, true, 1.13, 1.165, 3.5, { seg: 12, step: 0.03 }), knLimb(p, k, true, 0.86, 0.895, 3.5, { seg: 12, step: 0.03 });
  }
  // ----- The carrier: plates before and behind, belly band with its rows, broad straps, and what hangs on it -----
  function rsCarrier(p, look, gear, role, carries, smock) {
    const far = p.far, rifle = role === "rifle", W = [0, 0, 0, 0], belt = role === "gunner" || role === "grenadier" || carries === "bandolier";
    p.use("linen", rsPot.web), rsPad(p, -0.86, 0.86, 109, 144.2, 4.4, { thick: 2.0, cut: 0.40 }), rsPad(p, Math.PI - 0.95, Math.PI + 0.95, 108, 143.6, 4.2, { thick: 2.0, cut: 0.28 });
    for (const k of xe) {
      p.use("linen", rsPot.web), rsPad(p, k * 1.52 - 0.74, k * 1.52 + 0.74, 107.6, 121, 3.8, { thick: 1.0, rows: 3, cols: 8 }), rsLoops(p, k * 1.52 - 0.62, k * 1.52 + 0.62, [109, 113, 117], 4.1);
      const on = (x, y, back) => { knWaist(y, W); const h = Math.sqrt(Math.max(0, 1 - (x / (W[0] + 2)) ** 2)); return [k * x, y, W[3] + (back ? -(W[2] + 5.2) : W[1] + 5.4) * h]; };
      const way = [on(8.0, 135), on(8.6, 141), [k * 9.6, 148.6, 10.2], [k * 10.4, 153.0, 3.4], [k * 10.4, 153.0, -4.4], [k * 9.8, 148.8, -11.6], on(8.8, 141, 1), on(8.4, 136, 1)];
      p.use("linen", rsPot.web), p.on(rsStrap).tube(way, [[2.8, 0.9]], { seg: 6, up: [0, 0, 1] });
      if (far) continue;
      p.use("linen", rsPot.pouch), p.tube([[k * 9.9, 150.0, 8.8], [k * 10.4, 153.7, 3.4], [k * 10.4, 153.7, -4.4], [k * 10.0, 150.2, -10.4]], [[3.5, 0.9]], { seg: 6, up: [0, 0, 1], cap: "bt" }), p.use("linen", rsPot.edge), p.tube([[k * 10.4, 154.5, 3.0], [k * 10.4, 154.5, -3.8]], [[1.2, 0.25]], { seg: 4, up: [0, 0, 1], cap: "bt" });
      p.at(k * 9.3, 146.0, 13.0, -0.62, 0, 0, () => rsBuckle(p, 4.4, 3.4)), p.use("linen", rsPot.edge), p.at(k * 8.5, 140.6, 16.4, -0.28, 0, 0, () => p.box(0, 0, 0, 2.2, 6.0, 0.45)); // the strap runs through its buckle, its end hangs
      for (const y of [111, 117]) { const v = rsOnBody(k * 0.93, y, 6.1); p.on(knTorsoBone).at(v[0], v[1], v[2], 0, k * 0.93, 1.57, () => rsBuckle(p, 2.6, 3.4)); }
    }
    // Breast: rows of loops, a field of pile above them with the name strip in the army's colour
    rsLoops(p, -0.72, 0.72, [123.4, 127.4, 131.4], 4.8); if (!far) p.use("wool", rsPot.pouch), rsPanel(p, -0.50, 0.50, 134.6, 139.4, 4.9, { thick: 0.3, rows: 1 }); if (rsLivery !== "tape") p.use("wool", 1, 0.95), rsPanel(p, -0.30, 0.30, 135.8, 138.6, far ? 5.0 : 5.4, { thick: 0.3, rows: 1 }); else p.use(...rsTape), rsPanel(p, far ? -0.46 : -0.38, far ? 0.46 : 0.38, 134.0, 139.4, far ? 6 : 5.3, { thick: 0.3, rows: 1 }); /* so that a man on his back is known too */
    rsLoops(p, Math.PI - 0.82, Math.PI + 0.82, [112, 116.6, 121.2, 125.8, 130.4], 4.6);
    if (!far) p.on(2).use("linen", rsPot.dark), p.tube([[-4, 142, -16.6], [-3.4, 145.4, -18.4], [3.4, 145.4, -18.4], [4, 142, -16.6]], [[1.1, 0.5]], { seg: 4, up: [0, 1, 0] }); // the handle by which he is dragged
    // Magazines, or closed pouches under the smock's outline
    if (role !== "gunner") { if (look === 2) for (const a of role === "marksman" ? [-0.22, 0.22] : [-0.60, -0.20, 0.20, 0.60]) rsPouch(p, a, 115.2, 5.0, role === "marksman" ? 8 : 6.8, 13, 3.8); else for (const a of [-0.46, 0, 0.46]) rsPouch(p, a, 115.6, 5.0, 7.8, 14.4, 3.8, "mag"); }
    // High on the right a flat pouch with pens in it; on the left strap the band that stops blood
    if (!belt && role !== "leader" && role !== "marksman") { rsPouch(p, -0.40, 129.6, 5.4, 9.6, 8.4, 2.4); if (!far) { const v = rsOnBody(-0.52, 135.2, 6.0); p.on(knTorsoBone).use("bone", 0x26292a), p.box(v[0], v[1], v[2], 0.6, 3.6, 0.6), p.use("bone", 0x8e3f30), p.box(v[0] + 1.2, v[1] - 0.3, v[2] + 0.3, 0.6, 3.2, 0.6); } }
    if (!far && !belt && role !== "leader") p.on(rsStrap).at(-9.0, 142.6, 15.6, -0.35, 0, 0.12, () => { p.use("bone", 0x222523), p.box(0, 0, 0.6, 2.8, 7.0, 1.6), p.use("linen", rsPot.tab), p.box(0, 2.4, 1.5, 3.0, 1.5, 0.4), p.use("bone", 0x8d9499), p.tube([[-1.0, -1.4, 1.7], [1.0, 1.0, 1.7]], 0.35, { seg: 5, cap: "bt" }); });
    if (role !== "gunner") rsPouch(p, -1.30, 114, 4.6, 9, 11, 4.6, "med");
    // The radio in its pouch on the left breast: knobs, whip, the button on its cord
    if (rifle && gear === 0 && !belt || role === "leader") {
      const v = rsOnBody(0.62, 128, 5.2); p.on(knTorsoBone).at(v[0], v[1], v[2] + 1.0, 0, 0.55, 0, () => { p.use("bone", 0x2a2e2b), p.box(0, 3.4, 0, 5.0, 8.0, 3.0), p.use("linen", rsPot.pouch), p.box(0, -1.6, 0.1, 5.8, 9.0, 3.9), p.tube([[-1.4, 7, 0], [-1.4, 18, -0.5], [-1.2, 27, -1.6]], [0.55, 0.42, 0.3], { seg: 5 }); if (far) return; p.use("linen", rsPot.edge), p.box(0, 1.6, 0.2, 6.0, 0.8, 4.0), p.use("bone", 0x51574f), p.tube([[1.0, 7.2, 0], [1.0, 8.8, 0]], 0.8, { seg: 7, cap: "bt" }), p.use("steel", 0x8fa07a), p.box(0.6, 5.2, 1.55, 2.4, 1.6, 0.2); });
      if (!far) p.on(rsStrap).use("bone", 0x202322), p.tube([[12.4, 135, 14.2], [12.0, 139.4, 14.8], [9.6, 143.2, 14.6]], 0.34, { seg: 4, cap: "" }), p.ball(9.3, 144.2, 14.8, 1.5, 1.5, 0.9, 8, 5), p.tube([[9.3, 145, 14.4], [11.6, 151, 8], [11.4, 156.4, 1.5]], 0.32, { seg: 4, cap: "" });
    }
  }
  // ----- The pack: body, lid, two pockets with their zips, sewn rows, straps at the sides, a loop to lift it -----
  function rsPack(p, y0, y1, w, d, z, flap) {
    const h = y1 - y0, back = z - d, far = p.far, sq = { seg: far ? 10 : 18, square: 3.6, smooth: 2 }; p.on(2).use("linen", rsPot.pack); const from = p.P.length / 3;
    p.loft([[y0, w - 3, d - 1.6, d - 1.4, z], [y0 + 4, w, d, d + 0.6, z], [y0 + h * 0.6, w - 0.4, d, d + 0.4, z], [y1 - 5, w - 1.2, d - 0.6, d - 0.4, z], [y1, w - 4.5, d - 3, d - 2.6, z + 0.4]], { ...sq, cap: "bt", fold: (th, t) => far ? 0 : (0.55 * Math.sin(th * 6 + t * 9) + 0.75 * Math.sin(th * 3 + t * 14 + y1)) * (1 - t * 0.6), shade: (th, t) => far ? 1 : 1 + 0.10 * Math.sin(th * 3 + t * 14 + y1) }), rsPaint(p, from, (x, y) => [0.22 * knSmooth(y0 + h * 0.3, y0, y), rsMud, 1]);
    p.use("linen", ...(flap && rsLivery !== "tape" ? [1, 0.95] : [rsPot.web])), p.loft([[y1 - h * (flap ? 0.36 : 0.24), w + 0.7, d + 0.7, d + 1.5, z], [y1 - 5, w - 0.1, d + 0.4, d + 0.9, z], [y1 + 0.8, w - 4, d - 2.3, d - 1.9, z + 0.4]], { ...sq, cap: "t" });
    // the big pocket and a flat one over it
    p.use("linen", rsPot.pouch), p.loft([[y0 + h * 0.06, w * 0.62, 1, 3.0, back + 0.4], [y0 + h * 0.13, w * 0.72, 1, 4.6, back + 0.4], [y0 + h * 0.44, w * 0.72, 1, 4.4, back + 0.4], [y0 + h * 0.52, w * 0.62, 1, 2.6, back + 0.4]], { seg: far ? 8 : 12, square: 3.6, cap: "bt" });
    xe.forEach((k) => { p.use("linen", rsPot.edge), p.box(k * w * 0.50, y0 + h * 0.62, back - 1.5, 1.9, h * 0.46, 0.7), p.at(k * w * 0.50, y0 + h * 0.60, back - 2.2, 0, Math.PI, 0, () => rsBuckle(p, 3.0, 3.2)); });
    if (far) return;
    p.use("linen", rsPot.edge); for (const t of [0.18, 0.29]) p.grid(12, 1, (s, u, q, i) => { q.x = w * 0.62 * (1 - 2 * s), q.y = y0 + h * t + 1.7 * u, q.z = back - (i % 3 ? 4.7 : 4.2), q.shade = i % 3 ? 1.05 : 0.45; });
    p.use("linen", 0x2b2c26), p.tube([[-w * 0.60, y0 + h * 0.36, back - 3.7], [-w * 0.50, y0 + h * 0.43, back - 4.2], [w * 0.50, y0 + h * 0.43, back - 4.2], [w * 0.60, y0 + h * 0.36, back - 3.7]], 0.4, { seg: 4 }), p.use("steel", rsMetal), p.box(w * 0.36, y0 + h * 0.41, back - 4.6, 0.7, 1.9, 0.4);
    if (rsLivery === "tape") rsSignal(p, 0, y1 - h * 0.27, back - 1.9, w * 1.25, Math.min(8.0, h * 0.22)), p.use(...rsTape), p.box(0, y1 + 0.9, z + 0.4, w * 1.05, 0.7, d * 1.0); else if (!flap) p.use("wool", 1, 0.95), p.box(0, y1 - h * 0.13, back - 1.0, 7.4, 4.0, 0.6); // the patch in the army's colour, for who walks behind him
    for (const k of xe) { // straps that draw it together, and their loose ends
      p.use("linen", rsPot.edge); for (const t of [0.30, 0.64]) p.box(k * (w + 0.1), y0 + h * t, z, 0.7, 1.7, d * 1.7); p.at(k * (w + 0.6), y0 + h * 0.64, z - 1, 0, k * 1.57, 1.57, () => rsBuckle(p, 2.2, 3.0)), p.use("linen", rsPot.dark), p.box(k * w * 0.50, y0 + h * 0.36, back - 5.0, 1.3, h * 0.12, 0.4), p.box(k * (w * 0.8), y0 - 2.4, z - d * 0.5, 1.5, 6.4, 0.5);
      p.use("linen", rsPot.pouch), p.loft([[y0 + h * 0.06, 1.6, d * 0.5, d * 0.5, z, k * (w + 1.2)], [y0 + h * 0.12, 2.3, d * 0.62, d * 0.62, z, k * (w + 1.2)], [y0 + h * 0.24, 2.3, d * 0.62, d * 0.62, z, k * (w + 1.2)]], { seg: 9, square: 3, cap: "bt" });
    }
    p.use("steel", 0x596a52), p.tube([[w + 1.6, y0 + h * 0.10, z], [w + 1.6, y0 + h * 0.42, z], [w + 1.6, y0 + h * 0.46, z], [w + 1.6, y0 + h * 0.50, z]], [2.1, 2.1, 1.2, 1.2], { seg: 9, cap: "bt" }); // a bottle in the side pocket
    p.use("linen", rsPot.dark), p.tube([[-3, y1 - 0.4, z + d - 3], [-2.4, y1 + 2.8, z + d - 2.8], [2.4, y1 + 2.8, z + d - 2.8], [3, y1 - 0.4, z + d - 3]], 0.65, { seg: 5 });
  }
  // The belt over it: a padded band with its rows, a cobra buckle, and a rag or gloves tucked in
  function rsWaist(p, smock) {
    const off = smock ? 3.6 : 3.2; knBelt(p, { hex: rsPot.dark, off, y: 103, metal: 0x3a3f3a, tail: 0, h: 5.0 }); if (p.far) return;
    for (const [a, b] of [[0.42, 2.72], [-2.72, -0.42]]) rsLoops(p, a, b, [101.9], off + 0.45, rsPot.web, 2.3);
    const v = rsOnBody(0, 103, off + 1.1); p.on(knTorsoBone).at(v[0], v[1], v[2] + 0.2, 0, 0, 1.57, () => { rsBuckle(p, 3.6, 6.4), p.use("steel", 0xa8a48c), p.box(0, 0, 0.62, 1.1, 4.4, 0.25); });
  }
