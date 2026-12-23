  // ===== Parts that several realms share =====
  // Eastern and southern roofs, stacked storeys, many-sided bodies, galleries, drums, blind arches, lanterns, garden plants, cloths.
  // Every part is a word of the pen like those of 04ta-parts.js, and every word begins with tk: p.tkRoof(3, 2, { skirt: 0.5 }).
  // docs/ARCHITECTURE-SHARED.md holds one working example of each; node tools/town/shared.mjs TAG draws those very examples.
  var tkWood = 0x5a4632, tkRed = 0x7d3024, tkLime = 0xddd3bd, tkStone = 0xb3a994;
  // Stone fitted without lime, large and dark in the joints: castle feet of the east, terraces, field walls
  twStuff.drystone = { id: twStuffs.length, layer: 0, freq: 1 / 3.3, bump: 1.7, tone: 1.0, rough: 0.92, moss: 0.70, streak: 0.8, joint: -0.60 }, twStuffs.push("drystone");

  // ----- Helpers -----
  // The line of an arch over an opening w wide and h high, from the right springing over the top to the left one.
  // round, flat, point (Gothic), four (low and pointed: Persia, late Gothic), ogee (a double curve with a tip), horse (horseshoe), lobes (seven small bows), none.
  // y: where it springs. x: half the clear width there (a horseshoe is narrower at its foot than in its middle)
  function tkArc(w, h, kind, n = 10) {
    const r = w / 2, pts = [];
    if (!kind || kind === "none") return { y: h, x: r, pts: [[r, h], [-r, h]] };
    if (kind === "horse" || kind === "lobes") {
      const s = kind === "horse" ? 0.46 : 0.24, c = h - r, k = 7, m = kind === "lobes" ? Math.max(n, k * 4) : n;
      for (let i = 0; i <= m; i++) { const f = i / m, a = -s + (Math.PI + 2 * s) * f, q = kind === "lobes" ? r * (0.84 + 0.16 * Math.pow(Math.abs(Math.sin(f * k * Math.PI)), 0.7)) : r; pts.push([q * Math.cos(a), c + q * Math.sin(a)]); }
      return { y: pts[0][1], x: pts[0][0], pts };
    }
    const bow = (b, d, e) => (s) => { const i = 1 - s, A = 3 * i * i * s, B = 3 * i * s * s; return [r * (i * i * i + A + B * d), A * b + B * e + s * s * s]; };
    const up = kind === "round" ? r : kind === "flat" ? w * 0.16 : kind === "four" ? w * 0.60 : kind === "ogee" ? w * 0.92 : w * 0.866;
    const f = kind === "round" ? (s) => [r * Math.cos(s * Mt), Math.sin(s * Mt)] : kind === "flat" ? (s) => [r * (1 - s), 1 - (1 - s) ** 2] : kind === "four" ? bow(0.62, 0.66, 0.80) : kind === "ogee" ? bow(0.62, 0.36, 0.60) : (s) => [w * Math.cos(s * Math.PI / 3) - r, Math.sin(s * Math.PI / 3) / 0.866];
    n += n & 1;
    for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, [x, v] = f(1 - Math.abs(t)); pts.push([t < 0 ? x : -x, h - up + v * up]); }
    return { y: h - up, x: r, pts };
  }
  // The part of a flat piece between two heights
  function tkClip(P, y0, y1) {
    for (const [c, s] of [[y0, 1], [y1, -1]]) {
      const out = [];
      for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], d = (a[1] - c) * s, e = (b[1] - c) * s; d >= 0 && out.push(a), (d > 0 && e < 0 || d < 0 && e > 0) && out.push([a[0] + (b[0] - a[0]) * d / (d - e), c, a[2]]); }
      P = out;
    }
    return P;
  }
  // The corner of a roof bends up and a little outwards. s: z(t), y(t, x), lo(t), hi(t), lift, fade(t), cl cr: which ends are corners
  function tkSpot(s, x, t, q) {
    const a = s.lo(t), b = s.hi(t), h = Math.max(1e-3, (b - a) / 2), e = Math.max(-1, Math.min(1, (x - (a + b) / 2) / h)), k = (Math.abs(e) - 0.35) / 0.65, up = k > 0 && s.lift && (e > 0 ? s.cr : s.cl) ? s.lift * k * k * s.fade(t) : 0;
    const cut = k > 0 && s.round && (e > 0 ? s.cr : s.cl) ? s.round * k * k * Math.sqrt(s.fade(t)) : 0; // straw is cut round at the corners
    q.x = x + Math.sign(e) * (up * 0.45 - cut), q.y = s.y(t, x) + up, q.z = s.z(t) + up * 0.45 - cut;
    return q;
  }
  // How many pieces a lifted eave w wide has from afar
  function tkFarCut(w) { return w > 1.3 ? 6 : w > 1.05 ? 4 : 3; }
  // One slope of a roof, seen from the front: x along the eaves, t from 0 at the eaves to s.T.
  // style: tube (round tiles in rows with an end tile, the East), pan (short tapering tiles, one on the other, the South), rows (slate, shingle: as in the kit), thatch
  function tkSlope(p, s) {
    const S = p.state, T = s.T ?? 1, far = p.far, pitch = s.pitch || (s.style === "pan" ? 0.165 : 0.155), tall = s.tall || 0.17, n = Math.max(2, Math.round(s.run * T / tall)), q = {}, A = {}, B = {}, bent = s.lift || s.bent;
    const ts = [0]; for (const k of [...(s.knots || []), T]) { const a = ts[ts.length - 1]; if (k - a < 0.02) continue; const m = Math.max(1, Math.round((k - a) * (far ? bent ? s.run > 0.7 ? 3 : 2 : 1 : bent ? s.run > 0.7 ? 7 : 4 : 2))); for (let i = 1; i <= m; i++) ts.push(a + (k - a) * i / m); }
    const wide = s.hi(0) - s.lo(0), nu = far ? s.lift ? tkFarCut(wide) : 1 : Math.max(s.lift ? wide < 1.1 ? 5 : 8 : 2, Math.round(wide / 0.5)), K = ts.length - 1;
    if (s.style === "thatch") {
      // a thick coat: under the edge, round it, then up
      const th = s.thick || 0.22, E = [[0.06, 0.02, 0], [0, -0.02, -0.03], [0, th * 0.30, 0.03], [0, th * 0.86, 0.0]], N = K + E.length;
      return p.grid(far ? Math.max(nu, 5) : Math.max(10, nu * 2), N, (u, v, g) => { const j = Math.round(v * N), e = E[j], t = e ? e[0] : ts[Math.max(0, j - E.length)] + (j === E.length ? 0.03 : 0), a = s.lo(t), b = s.hi(t), x = a + (b - a) * u; tkSpot(s, x, t, g); const r = far ? 0 : (Math.sin(x * 5.1 + t * 9) + Math.sin(x * 11.3 - t * 17) + Math.sin(x * 2.3 + t * 5)) * 0.008; g.y += e ? e[1] : th + r, g.z += e ? e[2] + r : 0, e && (g.x += e[2] * (u * 2 - 1)), g.u = x + 20, g.v = e ? e[1] : th + t * s.run, g.t = j < 2 ? 0.55 : j < 4 ? 0.86 : 1 + r * 5; });
    }
    if (!far && s.style === "rows") return p.rows((u, v, g) => { const t = v * T, a = s.lo(t), b = s.hi(t), x = a + (b - a) * u; tkSpot(s, x, Math.max(0, t), g), g.w = x + 40; }, n, Math.max(2, Math.round(wide / 0.36)), { tall, thick: s.thick, curve: 1 });
    const unit = s.style === "rows" ? tall : pitch, off = s.style === "rows" ? 40 : 39.81, tone = S.tone, lv = S.lv; S.lv ||= 1;
    S.tone = tone * (!far ? 0.86 : s.style === "rows" ? 1 : 0.84);
    p.grid(nu, K, (u, v, g) => { const t = ts[Math.round(v * K)], a = s.lo(t), b = s.hi(t), x = a + (b - a) * u; tkSpot(s, x, t, g), S.glow = Math.min(1, t / T), g.u = x / unit + off, g.v = t * n / T; });
    S.tone = tone;
    if (far) { S.glow = 0, S.lv = lv; return; }
    const reach = (x) => { if (x <= s.hi(T) && x >= s.lo(T)) return T; let a = 0, b = T; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; x <= s.hi(m) && x >= s.lo(m) ? a = m : b = m; } return a; };
    // up from the slope, by its fall
    const up = (x, t) => { tkSpot(s, x, Math.max(0, t - 0.02), A), tkSpot(s, x, Math.min(T, t + 0.02), B); const y = B.y - A.y, z = B.z - A.z, l = Math.hypot(y, z) || 1; return [-z / l, y / l]; };
    const R = pitch * 0.30, i0 = Math.ceil(s.lo(0) / pitch - 0.30), i1 = Math.floor(s.hi(0) / pitch - 0.70);
    for (let i = i0; i <= i1; i++) {
      const x = (i + 0.5) * pitch, end = reach(x), len = end * s.run; if (len < 0.09) continue;
      if (s.style === "pan") {
        const m = Math.max(1, Math.round(len / (tall * 1.45)));
        for (let j = 0; j < m; j++) {
          const t0 = end * j / m - (j ? 0.022 : 0), t1 = end * (j + 1) / m, dx = (p.rnd() - 0.5) * 0.014, k = 0.94 + 0.12 * p.rnd(); S.tone = tone * (0.84 + 0.34 * p.rnd()), S.glow = Math.min(1, Math.max(0, (t0 + t1) / 2 / T));
          p.grid(3, 1, (u, v, g) => { const t = v ? t1 : t0, r = R * (v ? 0.86 : 1.10) * k, [ny, nz] = up(x, t), a = (u - 0.5) * Math.PI * 1.02, c = Math.cos(a) * r * 1.15 + (v ? -0.004 : 0.012); tkSpot(s, x, t, q), g.x = q.x + dx + Math.sin(a) * r, g.y = q.y + ny * c, g.z = q.z + nz * c, g.u = i + 0.31 + (u - 0.5) * 0.3, g.v = j + 0.1 + v * 0.62; });
        }
        S.tone = tone; continue;
      }
      const m = bent ? Math.max(1, Math.round(len * 3.6)) : 1; S.tone = tone * (0.93 + 0.15 * p.rnd());
      p.grid(3, m, (u, v, g) => { S.glow = Math.min(1, end * v / T); const t = end * v, [ny, nz] = up(x, t), a = (u - 0.5) * Math.PI, c = Math.cos(a) * R * 1.1; tkSpot(s, x, t, q), g.x = q.x + Math.sin(a) * R, g.y = q.y + ny * c, g.z = q.z + nz * c, g.u = i + 0.31 + (u - 0.5) * 0.3, g.v = t * n / T; });
      // the round end tile, and between two of them the lip that throws off the rain
      const [ny, nz] = up(x, 0), N = [0, -nz * 0.9 - 0.1, ny], disc = (r, z, m) => p.poly(Array.from({ length: m }, (_, k) => { const a = k / m * di, c = Math.cos(a) * r + R * 0.35; return [q.x + Math.sin(a) * r, q.y + c * ny + N[1] * z, q.z + c * nz + N[2] * z]; }), N);
      S.glow = 0, tkSpot(s, x, 0, q), S.tone = tone * 1.08, disc(R * 1.12, 0.012, 7), S.tone = tone * 0.74, disc(R * 0.62, 0.016, 5);
      S.tone = tone * 0.9; if (i < i1) { tkSpot(s, x + pitch / 2, 0, A); const w = pitch * 0.24; p.poly([[A.x - w, A.y + 0.012, A.z + 0.01], [A.x - w * 0.62, A.y - 0.030, A.z + 0.012], [A.x, A.y - 0.042, A.z + 0.012], [A.x + w * 0.62, A.y - 0.030, A.z + 0.012], [A.x + w, A.y + 0.012, A.z + 0.01]], [0, 0, 1]); }
    }
    S.tone = tone, S.glow = 0, S.lv = lv;
  }
  // What one sees from below: boards from the wall at slope height tw to the edge, rafters, the board along the edge. a, b: the ends of the wall
  function tkEaves(p, s, tw, a, b, o = {}) {
    const th = o.deep ?? 0.06, A = {}, nu = p.far ? s.lift ? tkFarCut(s.hi(0) - s.lo(0)) : 1 : s.lift ? s.hi(0) - s.lo(0) > 1.3 ? 12 : 6 : 2, L = s.lo(0), R = s.hi(0), at = (x) => tkSpot(s, x, 0, A), W = (x) => [Math.max(a, Math.min(b, x)), s.y(tw, Math.max(a, Math.min(b, x))) - th, s.z(tw) - 0.02];
    p.keep(() => {
      p.use("board", o.under || 0x6a543f, { ao: 0.78, vary: 0 });
      p.grid(nu, 1, (u, v, g) => { const x = L + (R - L) * u; if (v) [g.x, g.y, g.z] = W(x); else at(x), g.x = A.x, g.y = A.y - th * 0.8, g.z = A.z - 0.01; g.u = v, g.v = x; }, { flip: true });
      o.fascia !== false && (p.use("oak", o.woodHex || tkWood, { vary: 0, dye: o.fasciaDye || 0 }), p.grid(nu, 1, (u, v, g) => { const x = L + (R - L) * u; at(x), g.x = A.x, g.y = A.y - (v ? -0.004 : th), g.z = A.z - 0.012, g.u = x, g.v = v * th; }));
      if (!p.far && o.rafters !== false) {
        p.use("oak", o.woodHex || tkWood); const gap = o.gap || 0.24, m = Math.max(1, Math.round((b - a) / gap));
        for (let i = 0; i <= m; i++) { const x = a + 0.03 + (b - a - 0.06) * i / m, w = W(x); at(x), p.beam([w[0], w[1] - 0.026, w[2]], [A.x, A.y - th * 0.8 - 0.026, A.z - 0.05], 0.045, 0.05, true); }
      }
    });
  }
  // A built-up ridge along a line of points: courses of flat tile under a round cap, w wide and h high
  function tkCrest(p, pts, w, h, o = {}) {
    const big = !p.far && !o.small, Q = p.far ? [[-0.5, 0], [-0.42, 0.9], [0.42, 0.9], [0.5, 0]] : o.small ? [[-0.5, 0], [-0.44, 0.58], [-0.22, 0.98], [0.22, 0.98], [0.44, 0.58], [0.5, 0]] : [[-0.5, 0], [-0.5, 0.30], [-0.40, 0.34], [-0.40, 0.66], [-0.30, 0.72], [-0.24, 0.92], [0, 1.03], [0.24, 0.92], [0.30, 0.72], [0.40, 0.66], [0.40, 0.34], [0.5, 0.30], [0.5, 0]], n = pts.length - 1, run = [0];
    for (let i = 1; i <= n; i++) run.push(run[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
    const side = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], x = b[0] - a[0], z = b[2] - a[2], l = Math.hypot(x, z) || 1; return [-z / l, x / l]; }), M = Q.length - 1;
    const at = (i, k) => { const c = pts[i], [x, z] = side[i], e = Q[k][0] * w; return [c[0] + x * e, c[1] + Q[k][1] * h - 0.01, c[2] + z * e]; };
    const lv = p.state.lv; p.state.lv = 2;
    p.grid(M, n, (u, v, g) => { const k = Math.round(u * M), i = Math.round(v * n); [g.x, g.y, g.z] = at(i, k), g.u = run[i] / 0.17, g.v = k / M * Math.max(1, Math.round((w + 2 * h) / 0.15)), g.t = big && (k === 2 || k === 3 || k === 9 || k === 10) ? 0.80 : 1; });
    if (o.caps !== false) for (const i of [0, n]) { const j = i ? n - 1 : 1, d = [pts[i][0] - pts[j][0], 0, pts[i][2] - pts[j][2]], l = Math.hypot(d[0], d[2]) || 1; p.poly((big ? [0, 1, 4, 6, 8, 11, 12] : Q.map((_, k) => k)).map((k) => at(i, k)), [d[0] / l, 0, d[2] / l]); }
    p.state.lv = lv;
  }
  // Small glazed tiles over a field whose half width at height y is half(y), from y0 to y1. pattern: check, bands, mixed (each a little different), star (a pale tile among four dark)
  function tkMosaic(p, half, y0, y1, z, o = {}) {
    const C = o.colours || [0x3e7f86, 0x356c78], s0 = o.size || 0.11, n = Math.max(1, Math.round((y1 - y0) / s0)), s = (y1 - y0) / n, S = p.state, m = Math.ceil(Math.max(half(y0), half((y0 + y1) / 2)) / s) * 2;
    if (p.far) { const c = C.reduce((a, b, i) => i ? twMix(a, b, o.pattern === "star" ? 0.12 : 1 / (i + 1)) : b); p.use(o.stuff || "glaze", c, { dye: o.dye || 0, vary: 0 }); const k = Math.min(n, 6); for (let j = 0; j < k; j++) { const a = y0 + (y1 - y0) * j / k, b = y0 + (y1 - y0) * (j + 1) / k, h = half((a + b) / 2); h > 0.01 && p.quad([-h, a, z], [h, a, z], [h, b, z], [-h, b, z], [0.25 + j, 0.42, 0.37 + j, 0.54]); } return; }
    p.use(o.stuff || "glaze", C[0], { dye: o.dye || 0, vary: 0 });
    for (let j = 0; j < n; j++) { const a = y0 + j * s, b = a + s, h = half((a + b) / 2); for (let i = 0; i < m; i++) { const l = Math.max(-h, (i - m / 2) * s), e = Math.min(h, (i + 1 - m / 2) * s); if (e - l < 0.004) continue; const k = o.pattern === "bands" ? j : o.pattern === "mixed" ? Math.floor(p.rnd() * 97) : o.pattern === "star" ? (i % 3 === 1 && j % 3 === 1 ? 1 : 0) : i + j; p.use(o.stuff || "glaze", C[k % C.length], { dye: o.dye || 0, vary: 0 }), S.tone = 0.84 + 0.30 * p.rnd(); const g = 0.004, u = Math.floor(p.rnd() * 8) + 0.25, v = Math.floor(p.rnd() * 8) + 0.40; p.quad([l + g, a + g, z], [e - g, a + g, z], [e - g, b - g, z], [l + g, b - g, z], [u, v, u + 0.12, v + 0.12]); } }
    S.tone = 1;
  }
  // Several slopes that share corners, and what belongs to them. L: list of { turn, s: the slope, tw, a, b, hip: the corner at its right hand end is covered by a small ridge }
  function tkCover(p, L, o) {
    const S = { ...p.state };
    for (const { turn, s, tw, a, b } of L) p.at(0, 0, 0, turn, () => { tkSlope(p, s), Object.assign(p.state, S), o.under !== false && tkEaves(p, s, tw, a, b, { ...o, fascia: s.style === "thatch" ? false : o.fascia }); });
    if (o.hips === false || L[0].s.style === "thatch") return;
    p.keep(() => {
      o.ridge ? p.use(...o.ridge) : p.set({ tone: S.tone * 0.86 });
      const w = (o.ridgeWide || 0.15) * 0.74, h = (o.ridgeHigh || 0.16) * 0.58;
      for (const { turn, s, hip } of L) if (hip) p.at(0, 0, 0, turn, () => {
        const m = p.far ? s.lift || s.bent ? 2 : 1 : s.lift || s.bent ? s.run < 0.75 ? 4 : 6 : 1, pts = Array.from({ length: m + 1 }, (_, i) => { const t = hip * i / m, q = tkSpot(s, s.hi(t), t, {}); return [q.x, q.y, q.z]; });
        const a = pts[0], b = pts[1], l = Math.hypot(a[0] - b[0], a[2] - b[2]) || 1; pts[0] = [a[0] + (a[0] - b[0]) / l * 0.03, a[1], a[2] + (a[2] - b[2]) / l * 0.03];
        tkCrest(p, pts, w, h, { small: true });
        // the horned tile at the corner, and small beasts that ride down the ridge
        if (!p.far && s.style === "tube") { const t = Math.atan2(a[0] - b[0], a[2] - b[2]); p.at(pts[0][0], pts[0][1] + h * 0.5, pts[0][2], t, () => { p.lean(-0.35, 0, () => p.box(0, -h * 0.5, 0.01, w * 1.05, h * 1.25, 0.03, "lrfbt", w * 0.6)); });
          for (let i = 0; i < (o.beasts || 0); i++) { const f = 0.10 + i * 0.11, k = Math.min(m - 1, Math.floor(f * m)), r = f * m - k, c = [0, 1, 2].map((j) => pts[k][j] + (pts[k + 1][j] - pts[k][j]) * r); p.at(c[0], c[1] + h * 0.94, c[2], t, () => tkBeast(p, 0.078)); } }
      });
    });
  }
  // A small seated beast that looks along +z
  function tkBeast(p, s) { p.turn([[s * 0.42, 0], [s * 0.36, s * 0.4], [s * 0.20, s * 0.85]], 5, { cap: false }), p.at(0, s * 0.8, s * 0.12, () => p.box(0, 0, 0, s * 0.42, s * 0.42, s * 0.6, "lrfbt", s * 0.3, s * 0.4)); }
  function tkCurve(c) { return (t) => (1 - c) * t + c * t * t; }
  function tkStyle(p, o) { const m = p.state.mat; return o.style || (m === 5 ? "thatch" : m === 8 || m === 20 ? "tube" : "rows"); }
  // One skirt made of several slopes. L: { turn, len: the wall above, dist: how far it stands from the middle, out, inset, sl sr: how far the ends spread (null: an open end), il ir }
  function tkHem(p, L, o) {
    const fall = o.fall ?? L[0].out * 0.6, f = tkCurve(o.curve ?? 0.38), style = tkStyle(p, o), lift = o.lift ?? (style === "thatch" ? 0 : 0.13), end = o.verge ?? 0.07, S = { ...p.state };
    const list = L.map((q) => {
      const T = 1, tw = q.out > 0 ? 1 - q.inset / q.out : 1, lo = (t) => -q.len / 2 - (q.sl == null ? end : q.sl * (1 - t)), hi = (t) => q.len / 2 + (q.sr == null ? end : q.sr * (1 - t));
      return { turn: q.turn, tw: Math.min(0.995, tw), a: -q.len / 2 - (q.sl == null ? 0 : q.il), b: q.len / 2 + (q.sr == null ? 0 : q.ir), hip: q.sr == null ? 0 : 0.98, s: { style, pitch: o.pitch, tall: o.tall, thick: o.thick, run: Math.hypot(q.out, fall), lift, round: style === "thatch" ? 0.12 : 0, bent: o.curve !== 0, fade: (t) => Math.pow(Math.max(0, 1 - t), 1.6), cl: q.sl != null, cr: q.sr != null, T, z: (t) => q.dist + q.out * (1 - t), y: (t) => -fall * (1 - f(t)), lo, hi } };
    });
    tkCover(p, list, o);
    // the course that seals the roof against the wall, and boards at open ends
    p.keep(() => {
      o.ridge ? p.use(...o.ridge) : p.set({ tone: S.tone * 0.86 });
      const c = style === "thatch" ? 0 : 0.075; if (c && o.seal !== false) for (const q of L) p.at(0, 0, 0, q.turn, () => p.box(0, -0.03, q.dist + 0.025, q.len + (q.sr == null ? 0 : 0.06), c + 0.03, 0.09, "lrft", undefined, 0.05));
      p.use("oak", o.woodHex || tkWood, { vary: 0 }); const m = p.far ? 1 : 4;
      L.forEach((q, i) => p.at(0, 0, 0, q.turn, () => { for (const e of be) if ((e > 0 ? q.sr : q.sl) == null) for (let j = 0; j < m; j++) { const s = list[i].s, x = e > 0 ? s.hi(0) : s.lo(0), t0 = j / m, t1 = (j + 1) / m, a = [x + e * 0.012, s.y(t0), s.z(t0)], b = [x + e * 0.012, s.y(t1), s.z(t1)], h = 0.10; p.quad(...(e > 0 ? [[a[0], a[1] - h, a[2]], [b[0], b[1] - h, b[2]], [b[0], b[1] + 0.03, b[2]], [a[0], a[1] + 0.03, a[2]]] : [[b[0], b[1] - h, b[2]], [a[0], a[1] - h, a[2]], [a[0], a[1] + 0.03, a[2]], [b[0], b[1] + 0.03, b[2]]])); } }));
    });
    Object.assign(p.state, S);
    return { fall, at: (z) => -fall * (1 - f(1 - (Math.abs(z) - L[0].dist) / L[0].out)) };
  }

  // A moulding round a body with n sides (0: round). slope: how much its upper (above 0) or lower (below 0) edge leans back
  function tkRing(p, n, r, y, high, out, o = {}) {
    const m = n || (p.far ? 10 : 18), k = Math.tan(Math.PI / m), s = o.slope || 0, a = r + (s < 0 ? out * (1 + s) : out), b = r + (s > 0 ? out * (1 - s) : out), c = p.far ? high : high * 0.5;
    p.tkSides(m, 0, () => {
      const F = (r0, y0, r1, y1) => p.quad([-r0 * k, y0, r0], [r0 * k, y0, r0], [r1 * k, y1, r1], [-r1 * k, y1, r1]);
      s && !p.far ? s > 0 ? (F(a, y, a, y + c), F(a, y + c, b, y + high)) : (F(a, y, b, y + c), F(b, y + c, b, y + high)) : F(a, y, b, y + high);
      F(b, y + high, r - 0.01, y + high + (s > 0 ? out * 0.1 : 0.015)), o.under !== false && s <= 0 && F(r - 0.01, y, a, y);
    });
  }

  Object.assign(twKit, {
    // ----- Roofs of the east and the south -----
    // A roof over walls w (along the ridge) by d, standing on the wall head (y 0), its cover the stuff in hand.
    // skirt: how far up the slope all four sides fall before a gable stands on them. 0.5 is the hip-and-gable roof of China and Japan, 0 a plain gable, 1 a full hip.
    // rise, eave, verge (how far the gable edge stands out), curve 0..1 (hollow slope), lift (corners rise), bow (ends of the ridge rise), sag (its middle hangs)
    // style: tube, pan, rows, thatch (chosen by the stuff). pitch: distance of the tile rows. ridge: [stuff, hex, options], ridgeHigh, ridgeWide, ends: owl fish oni none, beasts: how many on each corner ridge
    // gable: [stuff, hex] of the gable wall, timber: false for a bare one, bargeHex, bargeDye, bargeHigh, pendant: false. cross: so many crossed logs on a ridge of straw
    tkRoof(p, w, d, o = {}) {
      const S = { ...p.state }, skirt = o.skirt ?? 0.5, plain = skirt <= 0, full = skirt >= 1, style = tkStyle(p, o), straw = style === "thatch", eave = o.eave ?? 0.34, verge = o.verge ?? (plain ? 0.2 : 0.15), rise = o.rise ?? d * 0.5, Z = d / 2 + eave, X = w / 2 + (plain ? verge : eave);
      const f = tkCurve(o.curve ?? (straw ? 0.12 : 0.38)), lay = o.lay ?? 0.05, H = (rise - lay) / (1 - f(eave / Z)), y0 = rise - H, lift = o.lift ?? (plain || straw ? 0 : 0.16), bow = o.bow || 0, sag = o.sag || 0, k = full ? Math.min(1, X * 0.94 / Z) : Math.min(1, X * 0.8 / (Z * Math.max(0.2, skirt)));
      const xg = plain ? X : X - skirt * Z * k, xw = plain ? w / 2 : xg - verge, tall = o.tall, pitch = o.pitch, run = Math.hypot(Z, rise - y0), th = straw ? o.thick || 0.22 : 0;
      const y = (t, gx) => y0 + H * f(t) + t * (bow * (gx / X) ** 2 - sag * Math.max(0, 1 - (gx / X) ** 2)), gl = plain || full ? 1 : skirt, fade = (t) => t < gl ? Math.pow(1 - t / gl, 1.5) : 0;
      const base = { style, pitch, tall, run, lift, fade, cl: true, cr: true, bent: (o.curve ?? 1) > 0.05 || bow || sag, thick: o.thick, round: straw ? o.round ?? 0.16 : 0 }, hi = (t) => plain ? X : t <= skirt || full ? X - t * Z * k : xg;
      const front = { ...base, z: (t) => Z * (1 - t), y, lo: (t) => -hi(t), hi, knots: plain || full ? [] : [skirt] }, T = full ? 1 : Math.min(1, skirt + (verge + 0.03) / (Z * k));
      const side = { ...base, z: (t) => X - t * Z * k, y: (t) => y(t, X - t * Z * k), lo: (t) => -Z * (1 - t), hi: (t) => Z * (1 - t), T }, L = [], tw = eave / Z;
      for (const s of [0, 1]) L.push({ turn: s * Math.PI, s: front, tw, a: plain ? -X : -w / 2, b: plain ? X : w / 2, hip: plain ? 0 : skirt });
      if (!plain) for (const s of be) L.push({ turn: s * Mt, s: side, tw: eave / (Z * k), a: -d / 2, b: d / 2, hip: skirt });
      tkCover(p, L, o);
      const n = p.far ? 2 : 6, from = plain ? tw : T, topY = y(1, 0) + th, rw = o.ridgeWide || (straw ? 0.34 : 0.15), rh = o.ridgeHigh ?? (straw ? 0.12 : 0.17), xr = full ? Math.max(0, X - Z * k) : xg + 0.03, tone = S.tone;
      if (!full) for (const s of be) p.at(0, 0, 0, s * Mt, () => p.keep(() => {
        const at = (t, x = xw) => [Z * (1 - t), y(t, x)], c = o.bargeHigh ?? 0.13;
        // the gable wall, its timbers, then the boards along the edge and the hanging carving at the point
        p.use(...(o.gable || ["plaster", 0xcfc4ab]));
        for (let i = 0; i < n; i++) { const [a, ya] = at(from + (1 - from) * i / n), [b, yb] = at(from + (1 - from) * (i + 1) / n); const y0 = plain && !i ? -0.02 : ya - 0.02; p.poly(b > 0.01 ? [[-a, y0, xw], [a, y0, xw], [b, yb - 0.02, xw], [-b, yb - 0.02, xw]] : [[-a, ya - 0.02, xw], [a, ya - 0.02, xw], [0, yb - 0.02, xw]], [0, 0, 1]); }
        const [a, ya] = at(from), tallest = topY - th - ya;
        p.use("oak", o.woodHex || tkWood);
        if (o.timber !== false && tallest > 0.25) {
          p.box(0, ya - 0.02, xw + 0.02, a * 2 - 0.08, 0.09, 0.06, p.far ? "ft" : "ftu"), p.box(0, ya + 0.06, xw + 0.015, 0.09, tallest - 0.14, 0.05, "lrf");
          if (!p.far && tallest > 0.45) { const [m, ym] = at(from + (1 - from) * 0.5); p.box(0, ym - 0.08, xw + 0.02, m * 2 - 0.06, 0.07, 0.05, "ftu"); for (const e of be) p.box(e * a * 0.42, ya + 0.06, xw + 0.012, 0.06, (ym - ya) * 0.92, 0.04, "lrf"); }
        }
        p.use(o.bargeStuff || "oak", o.bargeHex || tkWood, { dye: o.bargeDye || 0, vary: 0, lv: 4 });
        const m = p.far ? 2 : 6, up = straw ? th * 0.2 : 0.02, t0 = plain ? 0 : skirt;
        for (const e of be) for (let i = 0; i < m; i++) {
          const A = at(t0 + (1 - t0) * i / m, xg), B = at(t0 + (1 - t0) * (i + 1) / m, xg), g = straw ? 0.02 : 0.012, za = e * A[0], zb = e * B[0], P = [[za, A[1] + up - c, xg + g], [zb, B[1] + up - c, xg + g], [zb, B[1] + up, xg + g], [za, A[1] + up, xg + g]];
          e < 0 ? p.quad(P[0], P[1], P[2], P[3]) : p.quad(P[1], P[0], P[3], P[2]);
          p.quad([za, P[0][1], xg + g], [zb, P[1][1], xg + g], [zb, P[1][1], xw], [za, P[0][1], xw]);
          if (straw) { const s0 = { ...p.state }; Object.assign(p.state, S), p.set({ tone: tone * 0.78 }), p.quad(...(e < 0 ? [0, 1, 2, 3] : [1, 0, 3, 2]).map((j) => { const q = j % 3 ? B : A; return [e * q[0], q[1] + (j > 1 ? th : 0), xg + 0.004]; })), Object.assign(p.state, s0); }
        }
        if (o.pendant !== false && !p.far) p.use(o.pendantStuff || "oak", o.pendantHex || o.bargeHex || tkWood), p.poly([[-0.05, topY - th - c + 0.04, xg + 0.03], [-0.085, topY - th - c - 0.05, xg + 0.03], [0, topY - th - c - 0.17, xg + 0.03], [0.085, topY - th - c - 0.05, xg + 0.03], [0.05, topY - th - c + 0.04, xg + 0.03]], [0, 0, 1]);
      }));
      p.keep(() => {
        o.ridge ? p.use(...o.ridge) : p.set({ tone: tone * 0.86 });
        const m = bow || sag ? p.far ? 3 : 8 : 1, pts = Array.from({ length: m + 1 }, (_, i) => { const x = xr * (i / m * 2 - 1); return [x, y(1, Math.min(X, Math.abs(x))) + th - 0.03, 0]; });
        if (xr > 0.05) rh && tkCrest(p, pts, rw, rh); else p.at(0, topY - 0.05, 0, () => p.turn([[0.14, 0], [0.12, 0.08], [0.05, 0.13], [0, 0.15]], 8));
        // ridges that run down beside the gable edge
        if (!plain && !full && !straw && o.descend !== false) for (const s of be) for (const e of be) { const m = p.far ? 1 : 4, t1 = 0.97; tkCrest(p, Array.from({ length: m + 1 }, (_, i) => { const t = skirt + 0.02 + (t1 - skirt - 0.02) * i / m; return [s * (xg - 0.085), y(t, xg) + 0.01, e * Z * (1 - t)]; }), rw * 0.72, rh * 0.55); }
        if (o.ends && o.ends !== "none" && xr > 0.05) for (const s of be) p.at(s * (xr - 0.06), topY + (bow ? bow * (xr / X) ** 2 : 0) + rh - 0.05, 0, s * Mt, () => p.tkRidgeEnd(o.ends, o.endSize || 0.29));
        if (straw && o.cross) { p.use("oak", o.woodHex || 0x6a5640); for (let i = 0; i < o.cross; i++) { const x = -xr + 0.12 + (2 * xr - 0.24) * i / Math.max(1, o.cross - 1), yy = topY + rh; for (const e of be) p.beam([x + e * 0.02, yy - 0.34, e * 0.36], [x + e * 0.02, yy + 0.16, -e * 0.14], 0.06, 0.06); } }
      });
      Object.assign(p.state, S);
      return { top: topY + rh, left: -xr, right: xr, X, Z, at: (z) => y(1 - Math.min(Z, Math.abs(z)) / Z, 0) + th };
    },
    // What sits on the end of a ridge and looks out along +z. kind: owl (the curled tail of China), fish (Japan), oni (a horned tile), horn (a plain upward tip)
    tkRidgeEnd(p, kind, s = 0.29) {
      p.scale(s, s, s, () => {
        if (kind === "owl") {
          p.loft([[-0.04, -0.60, 0.16, 0.14], [0.12, -0.36, 0.24, 0.30], [0.36, -0.10, 0.25, 0.40], [0.66, 0.06, 0.22, 0.36], [0.94, 0.05, 0.18, 0.27], [1.13, -0.08, 0.13, 0.18], [1.17, -0.26, 0.08, 0.12], [1.05, -0.35, 0.03, 0.05]], 8);
          if (!p.far) for (const [y, z, h] of [[0.40, 0.26, 0.17], [0.68, 0.36, 0.17], [0.96, 0.27, 0.15]]) p.poly([[0, y - 0.10, z - 0.12], [0, y, z + h * 0.7], [0, y + 0.13, z - 0.08]], [1, 0, 0]);
          p.box(0, -0.1, -0.1, 0.46, 0.24, 0.62, "lrfbt", 0.36, 0.5);
        } else if (kind === "fish") {
          p.loft([[0.10, 0.20, 0.15, 0.12], [0.16, 0.05, 0.22, 0.22], [0.34, -0.12, 0.20, 0.25], [0.62, -0.14, 0.15, 0.19], [0.88, 0.0, 0.09, 0.12], [1.04, 0.12, 0.05, 0.07]], 8);
          for (const e of be) p.poly([[e * 0.03, 0.98, 0.08], [e * 0.10, 1.18, 0.42], [e * 0.16, 1.42, 0.30], [e * 0.12, 1.36, 0.10], [e * 0.10, 1.40, -0.10]], [e, 0.2, 0]);
          if (!p.far) { for (const e of be) p.poly([[e * 0.18, 0.30, 0.02], [e * 0.42, 0.42, -0.16], [e * 0.30, 0.20, -0.22]], [e * 0.3, 1, 0]); for (let i = 0; i < 4; i++) p.poly([[0, 0.30 + i * 0.16, -0.30 + i * 0.03], [0, 0.44 + i * 0.16, -0.48 + i * 0.05], [0, 0.46 + i * 0.16, -0.28 + i * 0.05]], [1, 0, 0]); }
          p.box(0, -0.12, 0, 0.44, 0.24, 0.5, "lrfbt", 0.34, 0.4);
        } else if (kind === "oni") {
          p.box(0, -0.42, 0.10, 0.86, 0.50, 0.14, "lrfbt", 0.62, 0.12), p.box(0, 0.08, 0.10, 0.62, 0.34, 0.13, "lrfbt", 0.30, 0.10);
          if (!p.far) { for (const e of be) p.beam([e * 0.18, 0.34, 0.10], [e * 0.34, 0.66, 0.12], 0.09, 0.07), p.box(e * 0.16, 0.04, 0.18, 0.13, 0.12, 0.07, "lrftu"); p.box(0, -0.16, 0.19, 0.18, 0.18, 0.09, "lrftu", 0.12), p.box(0, -0.34, 0.18, 0.44, 0.10, 0.06, "lrftu"); }
        } else p.loft([[0.0, -0.7, 0.20, 0.16], [0.10, -0.2, 0.18, 0.18], [0.34, 0.16, 0.14, 0.15], [0.72, 0.36, 0.06, 0.07]], 7);
      });
      return p;
    },
    // A skirt of roof round a wall w by d. Its upper edge meets the wall at y 0; it reaches out and comes down by fall. sides: which of f r b l; where two meet there is a corner.
    // inset: the wall below stands so far out from the wall above (one number, or [sideways, front and back]): the boards under the eaves stop there. The rest as in tkRoof
    tkSkirt(p, w, d, o = {}) {
      const on = o.sides || "frbl", K = "frbl", reach = Array.isArray(o.out) ? o.out : [o.out ?? 0.5, o.out ?? 0.5], inset = Array.isArray(o.inset) ? o.inset : [o.inset || 0, o.inset || 0], L = [];
      for (let k = 0; k < 4; k++) if (on.includes(K[k])) { const e = k % 2, r = on.includes(K[(k + 1) % 4]), l = on.includes(K[(k + 3) % 4]); L.push({ turn: k === 3 ? -Mt : k * Mt, len: e ? d : w, dist: (e ? w : d) / 2, out: reach[e ? 0 : 1], inset: inset[e ? 0 : 1], sl: l ? reach[e ? 1 : 0] : null, sr: r ? reach[e ? 1 : 0] : null, il: l ? inset[e ? 1 : 0] : 0, ir: r ? inset[e ? 1 : 0] : 0 }); }
      return tkHem(p, L, o);
    },
    // A lean-to of roof on one wall w long: over a door, a shop front, a veranda. The wall is at z 0, the upper edge at y 0
    tkPent(p, w, o = {}) { return tkHem(p, [{ turn: 0, len: w, dist: 0, out: o.out ?? 0.5, inset: 0, sl: null, sr: null, il: 0, ir: 0 }], { lift: 0, ...o }); },
    // The same skirt round a body with n equal sides, r from its middle to the middle of a side
    tkSkirtRing(p, n, r, o = {}) { const k = Math.tan(Math.PI / n), out = o.out ?? 0.5, i = o.inset || 0; return tkHem(p, Array.from({ length: n }, (_, j) => ({ turn: j * di / n, len: 2 * r * k, dist: r, out, inset: i, sl: out * k, sr: out * k, il: i * k, ir: i * k })), o); },
    // A pointed roof over n sides (4, 6, 8 ...), r to the middle of a side of the wall. tip: ball, spire (the ringed mast of a pagoda), lead, none
    tkPointed(p, n, r, rise, o = {}) {
      const S = { ...p.state }, eave = o.eave ?? 0.34, R = r + eave, k = Math.tan(Math.PI / n), f = tkCurve(o.curve ?? 0.38), lay = 0.05, H = (rise - lay) / (1 - f(eave / R)), y0 = rise - H, style = tkStyle(p, o), T = 0.985;
      const s = { style, pitch: o.pitch, tall: o.tall, thick: o.thick, run: Math.hypot(R, rise - y0), lift: o.lift ?? 0.14, fade: (t) => Math.pow(Math.max(0, 1 - t), 1.6), cl: true, cr: true, bent: true, T, z: (t) => R * (1 - t), y: (t) => y0 + H * f(t), lo: (t) => -R * (1 - t) * k, hi: (t) => R * (1 - t) * k };
      tkCover(p, Array.from({ length: n }, (_, i) => ({ turn: i * di / n, s, tw: eave / R, a: -r * k, b: r * k, hip: 0.97 })), o);
      p.at(0, rise + (style === "thatch" ? o.thick || 0.22 : 0) - 0.04, 0, () => p.tkTip(o.tip || "ball", o.tipSize || 1, o)), Object.assign(p.state, S);
      return { top: rise, at: (z) => y0 + H * f(1 - Math.abs(z) / R) };
    },
    // The point of a pointed roof. ball: a glazed pearl on a foot, spire: mast with rings, lead: a lead cap with a gilded knob
    tkTip(p, kind = "ball", s = 1, o = {}) {
      kind !== "none" && p.keep(() => p.scale(s, s, s, () => {
        const n = 8;
        if (kind === "spire") { p.use(o.tipStuff || "iron", o.tipHex || 0x6d6a5c), p.box(0, 0, 0, 0.26, 0.10, 0.26, "lrfbt"), p.at(0, 0.10, 0, () => p.turn([[0.13, 0], [0.11, 0.07], [0.03, 0.10]], n)), p.turn([[0.022, 0.1], [0.018, 1.25]], 5), p.far ? p.at(0, 0.26, 0, () => p.turn([[0.09, 0], [0.055, 0.68]], 6)) : Array.from({ length: 7 }, (_, i) => p.at(0, 0.26 + i * 0.105, 0, () => p.turn([[0.03, 0.015], [0.105 - i * 0.008, 0], [0.105 - i * 0.008, 0.032], [0.03, 0.02]], n, { cap: false }))); p.use("gilt", 0xb08a3c), p.at(0, 1.05, 0, () => p.turn([[0.03, 0], [0.06, 0.07], [0.045, 0.13], [0.012, 0.20], [0, 0.30]], n)); }
        else if (kind === "lead") p.use("iron", 0x737a7f, { ao: 0.9 }), p.turn([[0.13, 0], [0.05, 0.14], [0.03, 0.30]], n), p.use("gilt", o.tipHex || 0xb98f3c), p.at(0, 0.28, 0, () => p.turn([[0.02, 0], [0.055, 0.04], [0.055, 0.075], [0.014, 0.12], [0.008, 0.32], [0, 0.36]], n));
        else p.use(o.tipStuff || (o.ridge ? o.ridge[0] : "tile"), o.tipHex || (o.ridge ? o.ridge[1] : 0x565b5a), o.ridge?.[2]), p.turn([[0.19, 0], [0.17, 0.06], [0.08, 0.10], [0.07, 0.15]], n, { cap: false }), p.at(0, 0.14, 0, () => p.turn([[0.05, 0], [0.12, 0.06], [0.13, 0.13], [0.08, 0.21], [0.03, 0.26], [0, 0.34]], n, { soft: true }));
      }));
      return p;
    },
    // Storeys one on the other, each with its skirt of roof, the last with a roof of its own: keeps of Japan, halls and pagodas of China.
    // levels: [{ w, d (or n, r for many sides), h, stuff, bands, frame, open: (side, length) => [openings], posts, more: (side, length) => ... }]; o.cover: [stuff, hex, options] of all roofs,
    // o.skirt: options for the skirts (out over the wall below, fall), o.roof: options of the last roof (tkRoof or tkPointed), or a function; o.brackets: options of tkBrackets under every eave
    tkStack(p, levels, o = {}) {
      let y = 0; const q = o.skirt || {}, cover = o.cover || ["tile", 0x555a5c], N = levels.length;
      levels.forEach((f, i) => {
        const up = levels[i + 1], eave = q.out ?? 0.42, ins = !up ? 0 : f.n ? f.r - up.r : (f.w - up.w) / 2, inz = !up ? 0 : f.n ? ins : (f.d - up.d) / 2, out = [ins + eave, inz + eave], fall = q.fall ?? out[1] * 0.62, c = tkCurve(q.curve ?? 0.38), low = (z) => -fall * (1 - c(1 - z / out[1]));
        // the bracket sets stand so low that the purlin they carry lies under the boards
        const bo = o.brackets?.out || 0.25, drop = o.brackets ? 0.05 + (up ? low(inz) - low(inz + bo) : bo * 0.55) : 0;
        p.at(0, y, 0, () => {
          const face = (len, k) => { f.stuff && p.use(...f.stuff), p.tkWall(len, f.h, { open: f.open?.(k, len), bands: f.bands, step: f.step }), f.frame && p.frame(len, f.h, { open: f.open?.(k, len), ...f.frame }), f.more?.(k, len), o.brackets && p.at(0, f.h - (o.brackets.high || 0.3) - drop, 0, () => p.tkBrackets(len, bo, o.brackets.high || 0.3, { ring: f.n, ...o.brackets })); };
          f.n ? p.tkSides(f.n, f.r, face) : p.sides(f.w, f.d, face);
          if (f.posts) p.keep(() => { p.use(...f.posts); const s = f.posts[3] || 0.13; f.n ? p.tkSides(f.n, f.r, (len) => p.box(len / 2, 0, 0, s, f.h, s, "lrfb")) : p.sides(f.w, f.d, (len) => p.box(len / 2 - s * 0.3, 0, -s * 0.3, s, f.h, s, "lrfb")); });
          p.use(...cover);
          if (up) {
            const rise = 0.05 - low(inz);
            p.at(0, f.h + rise, 0, () => f.n ? p.tkSkirtRing(f.n, up.r, { ...q, out: out[0], fall, inset: ins }) : p.tkSkirt(up.w, up.d, { ...q, out, fall, inset: [ins, inz] }));
          } else if (typeof o.roof === "function") p.at(0, f.h, 0, () => o.roof(f));
          else if (o.roof !== false) p.at(0, f.h, 0, () => f.n ? p.tkPointed(f.n, f.r, o.roof?.rise ?? f.r * 0.9, { ...q, out: 0, ...o.roof }) : p.tkRoof(f.w, f.d, { curve: q.curve, lift: q.lift, ridge: q.ridge, ...o.roof }));
        });
        y += f.h;
      });
      return { y };
    },

    // ----- Walls -----
    // The wall of the kit (w wide, h high, open: the list of openings) with every arch of tkArc, laid in bands if you like:
    // bands: [[stuff, hex, height, options], ...] from the ground up, over and over. Without bands it takes the stuff in hand.
    tkWall(p, w, h, o = {}) {
      const open = o.open || [], step = p.far ? 1.3 : o.step || 0.62, n = p.far ? 6 : 14, S = { ...p.state }, B = [];
      if (o.bands) for (let y = 0, i = 0; y < h - 0.01; i++) { const b = o.bands[i % o.bands.length], e = Math.min(h, y + b[2]); B.push([y, h - e < 0.03 ? h : e, b]), y = B[B.length - 1][1]; } else B.push([0, h, null]);
      const ink = (b) => b ? p.use(b[0], b[1], b[3]) : Object.assign(p.state, S), shapes = open.map((q) => tkArc(q.w, q.h, q.arch, n));
      const X = [-w / 2, w / 2], Y = [0, h]; h > 0.9 && !p.far && !o.bands && Y.push(0.22, h - 0.2); for (const b of B) Y.push(b[0]);
      for (const q of open) X.push(q.x - q.w / 2, q.x + q.w / 2), Y.push(q.y, q.y + q.h);
      const lines = (L, lo, hi) => { L = [...new Set(L.map((v) => +v.toFixed(4)))].filter((v) => v >= lo - 1e-4 && v <= hi + 1e-4).sort((a, b) => a - b); const out = [L[0]]; for (let i = 1; i < L.length; i++) { const k = Math.ceil((L[i] - L[i - 1]) / step); for (let j = 1; j <= k; j++) out.push(L[i - 1] + (L[i] - L[i - 1]) * j / k); } return out; }, xs = lines(X, -w / 2, w / 2), ys = lines(Y, 0, h);
      for (let j = 0, b = 0; j + 1 < ys.length; j++) {
        const cy = (ys[j] + ys[j + 1]) / 2; while (b < B.length - 1 && cy > B[b][1]) b++; ink(B[b][2]);
        let from = -1;
        for (let i = 0; i < xs.length; i++) { const last = i + 1 === xs.length, cx = last ? 0 : (xs[i] + xs[i + 1]) / 2, hole = last || open.some((q) => Math.abs(cx - q.x) < q.w / 2 && cy > q.y && cy < q.y + q.h); if (hole) { if (from >= 0) twStrip(p, xs, from, i, ys[j], ys[j + 1]); from = -1; } else if (from < 0) from = i; }
      }
      const lay = (P) => { let a = 1e9, c = -1e9; for (const q of P) a = Math.min(a, q[1]), c = Math.max(c, q[1]); for (const b of B) if (b[1] > a + 1e-4 && b[0] < c - 1e-4) { ink(b[2]); const C = B.length > 1 ? tkClip(P, b[0], b[1]) : P; C.length > 2 && p.poly(C, [0, 0, 1]); } };
      open.forEach((q, j) => {
        const deep = q.deep ?? 0.12, a = shapes[j], top = q.y + q.h, r = q.w / 2, P = a.pts.map(([x, y]) => [q.x + x, q.y + y]), m = P.length - 1;
        if (q.arch && q.arch !== "none") {
          for (let i = 0; i < m; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], right = (x0 + x1) / 2 > q.x, ex = right ? q.x + r : q.x - r; if (right ? x1 > x0 : x1 > x0) lay(right ? [[x0, y0, 0], [ex, y0, 0], [ex, y1, 0], [x1, y1, 0]] : [[x0, y0, 0], [x1, y1, 0], [ex, y1, 0], [ex, y0, 0]]); else lay([[x1, y1, 0], [x0, y0, 0], [x0, top, 0], [x1, top, 0]]); }
          if (a.x < r - 0.004) for (const e of be) lay(e > 0 ? [[q.x + a.x, q.y, 0], [q.x + r, q.y, 0], [q.x + r, q.y + a.y, 0], [q.x + a.x, q.y + a.y, 0]] : [[q.x - r, q.y, 0], [q.x - a.x, q.y, 0], [q.x - a.x, q.y + a.y, 0], [q.x - r, q.y + a.y, 0]]);
        }
        const band = (y) => { for (const b of B) if (y <= b[1]) return ink(b[2]); };
        for (let i = 0; i < m; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1]; band((y0 + y1) / 2), p.quad([x0, y0, -deep], [x1, y1, -deep], [x1, y1, 0], [x0, y0, 0]); }
        for (const b of B) { const y0 = Math.max(q.y, b[0]), y1 = Math.min(q.y + a.y, b[1]), l = q.x - a.x, e = q.x + a.x; if (y1 - y0 > 0.004) ink(b[2]), p.quad([l, y0, -deep], [l, y0, 0], [l, y1, 0], [l, y1, -deep]), p.quad([e, y0, 0], [e, y0, -deep], [e, y1, -deep], [e, y1, 0]); }
        q.y > 0.02 && (band(q.y), p.quad([q.x - a.x, q.y, 0], [q.x + a.x, q.y, 0], [q.x + a.x, q.y, -deep], [q.x - a.x, q.y, -deep]));
        // the kit's pane may follow a slightly different curve: darkness behind it, so that no daylight shows round its edge
        if (["dark", "slit", "door", "window"].includes(q.as) && ["point", "four", "ogee", "horse", "lobes"].includes(q.arch)) p.keep(() => { p.use("plaster", 0x14110e, { ao: 0.5, vary: 0 }), p.quad([q.x - r - 0.02, q.y, -deep - 0.006], [q.x + r + 0.02, q.y, -deep - 0.006], [q.x + r + 0.02, top + 0.02, -deep - 0.006], [q.x - r - 0.02, top + 0.02, -deep - 0.006]); });
        if (q.as && q.as !== "none") Object.assign(p.state, S), p.keep(() => p.at(q.x, q.y, -deep, () => twKit[q.as](p, q.w, q.h, q)));
      });
      Object.assign(p.state, S);
      return p;
    },
    // Go round a body with n equal sides, r from its middle to the middle of a side: fn(length, side). Side 0 is the front, 1 the next one to the right
    tkSides(p, n, r, fn) { const len = 2 * r * Math.tan(Math.PI / n); for (let k = 0; k < n; k++) p.at(0, 0, 0, k * di / n, () => p.at(0, 0, r, () => fn(len, k))); return p; },
    // A body with n equal sides (6, 8, 12), h high. fn(length, side) gives the openings of a side.
    // bands: see tkWall. posts: [stuff, hex, thickness] at the corners, foot: [height, how far it stands out], cap: the same for a cornice, trim: [stuff, hex] of both, deck: [stuff, hex] a flat top
    tkBody(p, n, r, h, fn = () => [], o = {}) {
      p.tkSides(n, r, (len, k) => p.tkWall(len, h, { open: fn(len, k) || [], bands: o.bands, step: o.step }));
      p.keep(() => {
        o.trim && p.use(...o.trim);
        o.foot && tkRing(p, n, r, 0, o.foot[0], o.foot[1], { slope: 0.6 }), o.cap && tkRing(p, n, r, h - o.cap[0], o.cap[0], o.cap[1], { under: true, slope: -0.5 });
        if (o.posts) { const [stuff, hex, s = 0.12] = o.posts; p.use(stuff, hex); p.tkSides(n, r, (len) => p.at(len / 2, 0, 0, Math.PI / n, () => p.box(0, 0, -s * 0.15, s, h, s, "lrf"))); }
        if (o.deck) p.use(...o.deck), p.at(0, h, 0, 0, () => p.poly(Array.from({ length: n }, (_, i) => { const a = (i + 0.5) * di / n, q = (r - 0.01) / Math.cos(Math.PI / n); return [Math.sin(a) * q, 0, Math.cos(a) * q]; }), [0, 1, 0]));
      });
      return p;
    },
    // A moulding round a body with n sides: from height y, high, standing out by out
    tkRing(p, n, r, y, high, out, o) { tkRing(p, n, r, y, high, out, o); return p; },
    // The raised frame of an arch, w wide and h high inside, standing before a wall. t: its width, out: how far it stands out. stones: [[stuff, hex], [stuff, hex]] by turns; legs: false starts at the springing; key: a longer stone at the top
    tkFrame(p, w, h, o = {}) {
      const t = o.t || 0.1, out = o.out ?? 0.045, m = o.n || (p.far ? 6 : o.stones ? 13 : 12), a = tkArc(w, h, o.arch ?? "round", m), S = { ...p.state }, P = a.pts, L = P.length - 1;
      const off = P.map((_, i) => { const A = P[Math.max(0, i - 1)], B = P[Math.min(L, i + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, x = (B[1] - A[1]) / l, y = (A[0] - B[0]) / l, u = P[i], v = i < L ? P[i + 1] : P[i - 1], c = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, k = 1 / Math.max(0.6, Math.abs((i < L ? 1 : -1) * ((v[1] - u[1]) * x - (v[0] - u[0]) * y) / c)); return [u[0] + x * t * Math.min(1.35, k), u[1] + y * t * Math.min(1.35, k)]; });
      for (let i = 0; i < L; i++) {
        const A = P[i], B = P[i + 1], C = off[i + 1], D = off[i], z = out + (o.stones && i % 2 ? 0.006 : 0); o.stones ? p.use(...o.stones[i % 2]) : p.piece();
        const tone = p.state.tone; p.quad([A[0], A[1], z], [D[0], D[1], z], [C[0], C[1], z], [B[0], B[1], z]), p.state.tone = tone, p.quad([D[0], D[1], z], [D[0], D[1], 0], [C[0], C[1], 0], [C[0], C[1], z]), p.quad([B[0], B[1], z], [B[0], B[1], 0], [A[0], A[1], 0], [A[0], A[1], z]);
      }
      Object.assign(p.state, S);
      if (o.key) p.box(0, h - 0.01, out * 0.5 + 0.01, t * 0.9, t * 1.5, out + 0.02, "lrftu", t * 1.25);
      if (o.legs !== false && a.y > 0.02) for (const e of be) p.box(e * (a.x + t / 2), 0, out / 2, t, a.y, out, "lrf"), o.block !== false && p.box(e * (a.x + t / 2), a.y - 0.05, out / 2 + 0.008, t + 0.05, 0.06, out + 0.03, "lrftu");
      return p;
    },
    // A row of n blind arches on a wall w long and h high. out: relief, t: width of the strips, post: "strip" or "shaft" (slender columns), back: [stuff, hex] inside the arches, cross: each arch spans two bays and they interlace
    tkBlind(p, w, h, n, o = {}) {
      const bay = w / n, t = o.t || Math.min(0.09, bay * 0.2), out = o.out ?? 0.045, S = { ...p.state }, kind = o.arch ?? "round", clear = bay - t, a = tkArc(clear, h - t, kind, p.far ? 6 : 12), wide = 2 * bay - t, spring = o.cross ? h - t - tkArc(wide, 9, kind, 4).pts.reduce((m, q) => Math.max(m, q[1]), 0) + tkArc(wide, 9, kind, 4).y : a.y;
      if (o.back) for (let i = 0; i < n; i++) p.at(-w / 2 + bay * (i + 0.5), 0, 0, () => {
        const y = Math.max(0.05, spring), top = o.cross ? [] : a.pts, half = (v) => { if (v <= y || !top.length) return clear / 2; for (let j = 0; j + 1 < top.length; j++) if (top[j + 1][1] >= v) return Math.max(0, top[j][0]) + t * 0.2; return 0; };
        if (o.back[0] === "glaze") tkMosaic(p, half, 0, o.cross ? y : h - t, 0.005, { colours: [].concat(o.back[1]), ...o.back[2] });
        else p.use(...o.back), p.poly([[-clear / 2, 0, 0.005], [clear / 2, 0, 0.005], [clear / 2, y, 0.005], [-clear / 2, y, 0.005]], [0, 0, 1]), o.cross || p.poly(top.map(([u, v]) => [u, v, 0.005]), [0, 0, 1]);
      }), Object.assign(p.state, S);
      if (o.cross) for (let i = 0; i + 1 < n; i++) p.at(-w / 2 + bay * (i + 1), 0, 0, () => p.tkFrame(wide, h - t, { arch: kind, t, out: out + (i % 2 ? 0.010 : 0), legs: false, stones: o.stones }));
      else for (let i = 0; i < n; i++) p.at(-w / 2 + bay * (i + 0.5), 0, 0, () => p.tkFrame(clear, h - t, { arch: kind, t: t * 0.55, out, legs: false, stones: o.stones }));
      for (let i = 0; i <= n; i++) p.at(-w / 2 + bay * i, 0, 0, () => {
        if (o.post === "shaft") p.keep(() => { p.use(...(o.shaft || ["ashlar", 0xc4b8a0])), p.at(0, 0, out * 0.6, () => p.column(Math.max(0.1, spring), t * 0.42, { head: o.head || "plain", sides: 8 })); });
        else p.box(0, 0, out / 2, t, spring, out, "lrf"), p.box(0, spring - 0.05, out / 2 + 0.008, t + 0.04, 0.055, out + 0.03, "lrftu");
      });
      return p;
    },
    // A field of small glazed tiles on a wall, w by h, its foot at y 0. size, colours: [hex, ...], pattern: check bands mixed star, dye, frame: [stuff, hex] a border round it
    tkPanel(p, w, h, o = {}) { p.keep(() => { tkMosaic(p, () => w / 2, 0, h, 0.006, o); if (o.frame) { p.use(...o.frame); for (const e of be) p.box(e * (w / 2 + 0.02), -0.02, 0.012, 0.045, h + 0.04, 0.03, "lrf"); p.box(0, h, 0.012, w + 0.08, 0.045, 0.035, "lrftu"), p.box(0, -0.045, 0.012, w + 0.08, 0.045, 0.035, "lrftu"); } }); return p; },
    // A filling for an opening: a niche with a round back and a shell over it. Use it as { x, y, w, h, arch: "round", deep: 0.03, as: "tkNiche", hollow: how deep, ribs, figure: a saint of stone, stuff: [stuff, hex] }
    tkNiche(p, w, h, o = {}) {
      p.keep(() => {
        p.use(...(o.stuff || ["ashlar", 0xb9ad95]));
        const a = tkArc(w, h, o.arch, p.far ? 6 : 14), top = a.pts.slice(0, a.pts.length / 2 + 1 | 0), dp = o.hollow || w * 0.42, R = [[a.x, 0], ...top], m = R.length - 1, ribs = o.ribs ?? 9;
        p.grid(p.far ? 6 : 18, m, (u, v, g) => { const [r, y] = R[Math.round(v * m)], b = (u - 0.5) * Math.PI; g.x = r * Math.sin(b), g.y = y, g.z = -dp * Math.cos(b) * Math.min(1, Math.sqrt(Math.max(0, r / (w / 2)))), g.u = b * w / 2, g.v = y, g.t = y > a.y + 0.01 && !p.far ? 0.90 + 0.18 * Math.cos(b * ribs * 2) : 1; });
        p.poly(Array.from({ length: 9 }, (_, i) => { const b = (i / 8 - 0.5) * Math.PI; return [a.x * Math.sin(b), 0.002, -dp * Math.cos(b)]; }), [0, 1, 0]), p.quad([-a.x, 0.002, 0], [a.x, 0.002, 0], [a.x, 0.002, 0.04], [-a.x, 0.002, 0.04].map((v, i) => i === 2 ? 0.04 : v));
        if (o.figure) p.use("ashlar", o.figureHex || 0xc6bca6), p.at(0, 0, -dp * 0.42, () => { const s = Math.min(a.y * 0.98, h * 0.82); p.box(0, 0, 0, w * 0.42, s * 0.12, w * 0.36, "lrfbt"), p.scale(s, s, s, () => { p.at(0, 0.12, 0, () => p.turn([[0.15, 0], [0.12, 0.10], [0.11, 0.34], [0.145, 0.56], [0.10, 0.66], [0.045, 0.70]], 9, { cap: false, soft: true })), p.at(0, 0.80, 0, () => p.turn([[0, 0], [0.058, 0.03], [0.068, 0.09], [0.05, 0.15], [0, 0.18]], 8, { cap: false, soft: true })); for (const e of be) p.beam([e * 0.135, 0.63, 0.0], [e * 0.13, 0.46, 0.07], 0.065, 0.065), p.beam([e * 0.13, 0.46, 0.06], [e * 0.015, 0.54, 0.145], 0.055, 0.055); }); });
      });
      return p;
    },

    // ----- Rails, balconies, verandas -----
    // A railing w long along x, its foot at y 0. style: bars, cross, fret (the broken lattice of China), board, stone (panels between posts with heads), turned (small round balusters)
    tkRail(p, w, h = 0.5, o = {}) {
      p.keep(() => {
        const st = o.style || "bars", stone = st === "stone", s = o.post || (stone ? 0.11 : 0.07), n = Math.max(1, Math.round(w / (o.bay || (stone ? 0.62 : 0.75)))), bay = w / n, far = p.far;
        p.use(o.stuff || (stone ? "ashlar" : "oak"), o.hex || (stone ? 0xbfb6a2 : tkWood), { dye: o.dye || 0 });
        for (let i = 0; i <= n; i++) if (o.ends !== false || i && i < n) { const x = -w / 2 + bay * i; p.box(x, 0, 0, s, h + (stone ? 0.10 : 0.05), s, "lrfbt"); if (!far && (stone || o.knob)) p.at(x, h + (stone ? 0.10 : 0.05), 0, () => p.turn([[s * 0.36, 0], [s * 0.52, s * 0.35], [s * 0.42, s * 0.75], [0, s * 1.05]], 6)); }
        if (stone) { p.box(0, h * 0.86, 0, w, h * 0.12, s * 0.72, "ftbu"), p.box(0, 0.02, 0, w, far ? h * 0.7 : h * 0.52, s * 0.42, "fbt"); if (!far) for (let i = 0; i < n; i++) for (const e of [-0.22, 0, 0.22]) p.box(-w / 2 + bay * (i + 0.5) + e * bay, h * 0.52, 0, 0.05, h * 0.35, s * 0.4, "lrfb", 0.075); return; }
        p.box(0, h - 0.055, 0, w, 0.055, s * 0.8, "fbtu"), p.box(0, h * 0.10, 0, w, 0.045, s * 0.55, "fbtu");
        if (st === "board") { p.use("board", o.fillHex || 0x7a664b, { dye: o.fillDye || 0 }), p.box(0, h * 0.12, 0, w, h * 0.74, 0.03, "fb"); return; }
        for (let i = 0; i < n; i++) {
          const a = -w / 2 + bay * i + s / 2, b = a + bay - s, y0 = h * 0.12, y1 = h - 0.05, c = (a + b) / 2;
          if (st === "cross") p.beam([a, y0, 0], [b, y1, 0], 0.035, 0.04, false), p.beam([b, y0, 0.004], [a, y1, 0.004], 0.035, 0.04, false);
          else if (st === "fret") { const T = 0.022, D = 0.03, bw = b - a, bh = y1 - y0; p.box(c, y0 + bh * 0.32, 0, bw, T, D, "fbtu"), p.box(c, y0 + bh * 0.66, 0, bw, T, D, "fbtu"); if (!far) { for (const e of be) p.box(c + e * bw * 0.27, y0, 0, T, bh * 0.66, D, "lrfb"), p.box(c + e * bw * 0.12, y0 + bh * 0.32, 0, T, bh * 0.68, D, "lrfb"); p.box(c, y0, 0, T, bh * 0.32, D, "lrfb"); } }
          else { const k = Math.max(1, Math.round((b - a) / (far ? 0.26 : st === "turned" ? 0.13 : 0.10))); for (let j = 0; j < k; j++) { const x = a + (b - a) * (j + 0.5) / k; st === "turned" && !far ? p.at(x, y0, 0, () => p.turn([[0.018, 0], [0.034, (y1 - y0) * 0.22], [0.016, (y1 - y0) * 0.52], [0.028, (y1 - y0) * 0.76], [0.016, y1 - y0]], 6, { cap: false })) : p.box(x, y0, 0, 0.026, y1 - y0, 0.026, "lrfb"); } }
        }
      });
      return p;
    },
    // A balcony on a wall: w wide, standing out by out, its floor at y 0. rail: options of tkRail, railHigh. under: beam (timber brackets), stone (corbels), none. floor: [stuff, hex].
    // roof: { h: height over the floor, cover, ... as tkPent } puts posts and a small roof over it
    tkBalcony(p, w, out, o = {}) {
      p.keep(() => {
        const st = o.floor || ["board", 0x77634a], rh = o.railHigh || 0.5, hex = o.hex || tkWood;
        p.use(...st), p.box(0, -0.07, out / 2, w, 0.07, out, "lrftu");
        const n = Math.max(2, Math.round(w / 0.62));
        if (o.under === "stone") { p.use(...(o.corbel || ["ashlar", 0xb8ac95])); for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.08 + (w - 0.16) * i / n; p.box(x, -0.17, out * 0.44, 0.13, 0.10, out * 0.88, "lrfu"), p.box(x, -0.28, out * 0.30, 0.13, 0.11, out * 0.60, "lrfu", undefined, out * 0.7), p.box(x, -0.40, out * 0.14, 0.13, 0.12, out * 0.28, "lrfu", undefined, out * 0.42); } }
        else if (o.under !== "none") { p.use("oak", hex); for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.06 + (w - 0.12) * i / n; p.box(x, -0.15, out / 2, 0.075, 0.08, out + 0.08, "lrfu"), i % 2 && n > 3 || p.beam([x, -0.52, 0.0], [x, -0.13, out * 0.82], 0.06, 0.07, false); } }
        const R = { hex, ...o.rail }, side = (e) => p.at(e * (w / 2 - 0.04), 0, out / 2, e * Mt, () => p.tkRail(out - 0.06, rh, { ...R, ends: false }));
        p.at(0, 0, out - 0.04, () => p.tkRail(w - 0.04, rh, R)), side(1), side(-1);
        if (o.roof) { const H = o.roof.h || 1.25, k = o.roof.posts ?? Math.max(1, Math.round(w / 0.9)); p.use(o.rail?.stuff || "oak", hex, { dye: o.rail?.dye || 0 }); for (let i = 0; i <= k; i++) p.box(-w / 2 + 0.05 + (w - 0.1) * i / k, 0, out - 0.05, 0.065, H, 0.065, "lrfb"); p.box(0, H - 0.07, out - 0.05, w, 0.08, 0.08, "lrfbu");
          p.use(...(o.roof.cover || ["tile", 0xa8603f])); const reach = out + (o.roof.eave ?? 0.16), fall = o.roof.fall ?? reach * 0.42; p.at(0, H + fall * out / reach + 0.03, 0, () => p.tkPent(w + 0.1, { style: "pan", curve: 0, ...o.roof, out: reach, fall })); }
      });
      return p;
    },
    // A gallery round a tower, its floor at y 0. n: sides (0: round, then r is the radius), r to the wall, out: how far it stands out. under: stone (three rows of small corbels), beam, none. rail, railHigh, floor as in tkBalcony
    tkGallery(p, n, r, out, o = {}) {
      p.keep(() => {
        const m = n || (p.far ? 10 : 16), R = r + out, hex = o.hex || tkWood, k = Math.tan(Math.PI / m), rh = o.railHigh || 0.5, st = o.floor || (o.under === "beam" ? ["board", 0x77634a] : ["ashlar", 0xbdb29c]);
        p.use(...st), p.tkSides(m, 0, () => { p.quad([-r * k, 0, r], [-R * k, 0, R], [R * k, 0, R], [r * k, 0, r]), p.quad([-R * k, -0.07, R], [R * k, -0.07, R], [R * k, 0, R], [-R * k, 0, R]); });
        if (o.under === "beam") { p.use("board", 0x5f4c39, { ao: 0.7 }), p.tkSides(m, 0, () => p.quad([-r * k, -0.07, r], [r * k, -0.07, r], [R * k, -0.07, R], [-R * k, -0.07, R])), p.use("oak", hex), p.tkSides(m, r, (len) => { for (const x of n && len > 0.9 ? [-len * 0.3, len * 0.3] : [0]) p.box(x, -0.15, out / 2, 0.07, 0.08, out + 0.05, "lrfu"), p.beam([x, -0.5, 0], [x, -0.12, out * 0.82], 0.055, 0.065, false); }); }
        else if (o.under !== "none") { p.use(...(o.corbel || st)); const h = o.deep || Math.min(0.42, out * 1.1); for (let j = 0; j < 3; j++) { const a = out * j / 3, b = out * (j + 1) / 3 - 0.012, y = -0.07 - h * (3 - j) / 3, c = p.far ? 0 : Math.max(1, Math.round(2 * r * k / 0.17)); p.tkSides(m, r, (len) => { const A = len / 2 + a * k, B = len / 2 + b * k; c ? (p.quad([-A, y, a], [A, y, a], [A, y + h / 3, a], [-A, y + h / 3, a]), p.quad([-A, y + h / 3, a], [A, y + h / 3, a], [B, y + h / 3, b], [-B, y + h / 3, b])) : p.quad([-A, y, a], [A, y, a], [B, y + h / 3, b], [-B, y + h / 3, b]); for (let i = 0; i < c; i++) p.box((i + (j % 2 ? 0.5 : 0.25) - c / 2) * len / c, y, (a + b) / 2, len / c * 0.46, h / 3, b - a, "lrfu", len / c * 0.62); }); } }
        p.tkSides(m, R - 0.045, (len) => p.tkRail(len, rh, { hex, bay: 9, ...o.rail, post: o.rail?.post || 0.06 }));
      });
      return p;
    },
    // A veranda before a wall w long, d deep, h high from its floor to the beam. floor: how high its boards lie, posts: how many bays, post: [stuff, hex, thickness], round: round posts, rail: options (with gap: the way to the door), cover: [stuff, hex] of its roof, roof: options of tkPent, steps
    tkVeranda(p, w, d, h, o = {}) {
      p.keep(() => {
        const y = o.floor ?? 0.24, n = o.posts || Math.max(1, Math.round(w / 1.0)), post = o.post || ["oak", tkWood, 0.10], s = post[2] || 0.10, z = d - s * 0.8;
        if (y > 0.02) { p.use("board", o.floorHex || 0x8a7355), p.box(0, y - 0.05, d / 2, w, 0.05, d, "lrftu"), p.use("oak", post[1] === tkRed ? post[1] : tkWood), p.box(0, y - 0.13, d - 0.05, w, 0.09, 0.07, "lrfu"); p.use("ashlar", 0x9d9484); for (let i = 0; i <= n; i++) p.box(-w / 2 + s * 0.7 + (w - s * 1.4) * i / n, 0, z, s * 1.8, y - 0.12, s * 1.8, "lrf"); if (o.steps !== false) p.box(o.gapAt || 0, 0, d + 0.14, 0.72, y * 0.5, 0.30, "lrft"); }
        p.use(post[0], post[1], post[3]);
        for (let i = 0; i <= n; i++) { const x = -w / 2 + s * 0.7 + (w - s * 1.4) * i / n; o.round ? p.at(x, y, z, () => p.turn([[s * 0.52, 0], [s * 0.52, h * 0.5], [s * 0.46, h]], 9, { cap: false })) : p.box(x, y, z, s, h, s, "lrfb"); if (!p.far && o.brace !== false) for (const e of be) if (i + e >= 0 && i + e <= n) p.beam([x + e * s * 0.4, y + h - 0.32, z], [x + e * 0.27, y + h - 0.04, z], 0.05, 0.06, false); }
        p.box(0, y + h - 0.05, z, w + 0.06, 0.11, s * 0.9, "lrfbu");
        if (o.rail) { const g = o.rail.gap ?? 0.8, x = o.gapAt || 0, L = x - g / 2 + w / 2 - s, R = w / 2 - x - g / 2 - s, q = { hex: post[1], stuff: post[0], ...o.rail }; L > 0.2 && p.at(-w / 2 + s + L / 2, y, z, () => p.tkRail(L, o.railHigh || 0.42, q)), R > 0.2 && p.at(w / 2 - s - R / 2, y, z, () => p.tkRail(R, o.railHigh || 0.42, q)); if (o.rail.sides !== false) for (const e of be) p.at(e * (w / 2 - 0.05), y, d / 2, e * Mt, () => p.tkRail(d - 0.1, o.railHigh || 0.42, { ...q, ends: false })); }
        if (o.cover !== false) { const out = d + (o.roof?.eave ?? 0.26), fall = o.roof?.fall ?? out * 0.42, f = tkCurve(o.roof?.curve ?? 0.2), t = 1 - (d - s * 0.8) / out; p.use(...(o.cover || ["shingle", 0x7d6d5a])), p.at(0, y + h + 0.10 + fall * (1 - f(t)), 0, () => p.tkPent(w + 0.16, { curve: 0.2, ...o.roof, out, fall })); }
      });
      return p;
    },

    // ----- Drums and lanterns -----
    // A drum with n sides and a window in each, r to the middle of a side, h high, for the foot of a dome. every: a window in every second side only; window: options of the opening; shafts: slender columns at the corners (false for none);
    // stones: two stuffs by turns in the window arches; bands: see tkWall; trim: [stuff, hex]; dome: { rise, stuff: [stuff, hex], ... options of dome } or top: a function
    tkDrum(p, n, r, h, o = {}) {
      const S = { ...p.state }, len = 2 * r * Math.tan(Math.PI / n), trim = o.trim || ["ashlar", 0xc6bba4], q = { w: Math.min(len * 0.56, 0.42), h: h * 0.62, arch: "round", as: "window", stone: trim[1], deep: 0.08, mullion: 0, sill: false, ...o.window };
      p.tkSides(n, r, (l, k) => {
        const on = !o.every || k % o.every === 0; p.tkWall(l, h, { bands: o.bands, open: on ? [{ x: 0, y: h * 0.18, ...q }] : [] });
        p.keep(() => { p.use(...trim); if (on || o.blind) p.at(0, h * 0.18, 0, () => { p.tkFrame(q.w, q.h, { arch: q.arch, t: 0.06, out: 0.035, stones: o.stones, legs: !p.far, block: false }); p.box(0, -0.05, 0.03, q.w + 0.14, 0.05, 0.07, "lrftu"); }); });
        o.shafts === false || p.keep(() => { p.use(...trim), p.at(l / 2, 0, 0, Math.PI / n, () => p.at(0, 0, 0.02, () => p.far ? p.box(0, 0, 0, 0.08, h, 0.08, "lrf") : p.column(h - 0.05, 0.036, { head: "plain", sides: 7 }))); });
      });
      p.keep(() => { p.use(...trim), tkRing(p, n, r, 0, 0.09, 0.07, { slope: 0.5 }), tkRing(p, n, r, h - 0.10, 0.12, 0.09, { slope: -0.7 }); if (!p.far) p.tkSides(n, r, (l) => { const m = Math.max(2, Math.round(l / 0.13)); for (let i = 0; i < m; i++) p.box((i + 0.5 - m / 2) * l / m, h - 0.155, 0.02, 0.05, 0.06, 0.06, "lrfu"); }); });
      p.at(0, h + 0.02, 0, () => { if (o.top) o.top(p); else if (o.dome) p.keep(() => { const { rise = r * 0.9, stuff, ...d } = o.dome; stuff && p.use(...stuff), p.dome(r + 0.03, rise, d), p.at(0, rise - 0.03, 0, () => p.tkTip(o.tip || "lead", 0.8, o)); }); });
      Object.assign(p.state, S);
      return p;
    },
    // The small house of light on a roof or a dome: n sides, r to a side, h high to its eaves. fill: window, lattice, open (posts only; a bell hangs inside with bell: true). body, cover: [stuff, hex], rise, roof: options of tkPointed, dome: { ... } instead of a pointed roof
    tkCupola(p, n, r, h, o = {}) {
      p.keep(() => {
        const body = o.body || ["oak", tkWood], len = 2 * r * Math.tan(Math.PI / n), low = o.low ?? h * 0.24, fill = o.fill || "window";
        p.use(...body); p.tkBody(n, r, low, undefined, { step: 9 }), p.at(0, low, 0, () => {
          const H = h - low;
          if (fill === "window") p.tkSides(n, r, (l) => p.tkWall(l, H, { step: 9, open: [{ x: 0, y: 0.03, w: l * 0.66, h: H * 0.88, arch: o.arch || "round", as: "window", deep: 0.05, mullion: 0, sill: false }] }));
          else { p.tkSides(n, r, (l) => { p.box(0, H - 0.07, -0.03, l, 0.07, 0.07, "lrfbu"), p.at(l / 2, 0, 0, Math.PI / n, () => p.box(0, 0, -0.035, 0.07, H, 0.07, "lrfb")); if (fill === "lattice") p.at(0, 0, -0.03, () => p.lattice(l - 0.05, H - 0.05, { style: o.style || "bars", gap: 0.09, hex: body[1] })); }); fill === "lattice" && (p.keep(() => { p.use("plaster", twDark, { ao: 0.6 }), p.box(0, 0, 0, r * 1.7, H, r * 1.7, "lrfb"); })); }
          if (o.bell) p.use("gilt", 0x8a6a34), p.at(0, H - 0.07 - r * 1.15, 0, () => p.turn([[r * 0.52, 0], [r * 0.44, r * 0.12], [r * 0.33, r * 0.55], [r * 0.25, r * 0.85], [r * 0.08, r * 1.0]], 9));
          p.use(...body), p.at(0, H, 0, () => { const c = o.cover || ["slate", 0x656a69]; if (o.dome) { tkRing(p, n, r, -0.03, 0.06, 0.06), p.use(...c), p.dome(r + 0.03, o.rise || r, { plain: true, ...o.dome }), p.at(0, (o.rise || r) - 0.02, 0, () => p.tkTip(o.tip || "lead", 0.55, o)); } else p.use(...c), p.tkPointed(n, r, o.rise || r * 1.6, { eave: 0.10, lift: 0, curve: 0.25, rafters: false, tall: 0.11, pitch: 0.11, hips: !p.far, ridgeWide: 0.08, ridgeHigh: 0.07, tip: "lead", tipSize: 0.55, deep: 0.035, ...o.roof }); });
        });
      });
      return p;
    },
    // A lantern. It hangs from the pen's place on a cord hang long; stone stands on the ground.
    // kind: paper (a round one of ribs and paper), box (a wooden frame with paper), iron (glass behind bars), brass (a lamp of the mosque), stone (the garden lantern of Japan). s: its height, dye: army colour of the paper
    tkLantern(p, o = {}) {
      p.keep(() => {
        const kind = o.kind || "paper", s = o.s || { paper: 0.36, box: 0.34, iron: 0.34, brass: 0.30, stone: 0.95 }[kind], hang = o.hang ?? 0.14, id = 0.05 + 0.42 * p.rnd(), n = 9;
        if (kind === "stone") {
          p.use(o.stuff || "ashlar", o.hex || 0x9c988c); p.scale(s, s, s, () => { p.turn([[0.24, 0], [0.22, 0.07], [0.11, 0.12]], 6, { cap: false }), p.at(0, 0.11, 0, () => p.turn([[0.085, 0], [0.075, 0.18], [0.085, 0.34]], 8, { cap: false })), p.at(0, 0.44, 0, () => p.turn([[0.09, 0], [0.21, 0.08], [0.21, 0.12]], 6));
            for (const a of be) for (const b of be) p.box(a * 0.115, 0.56, b * 0.115, 0.06, 0.17, 0.06, "lrfb"); p.keep(() => { p.use("paper", 0xe0d4b0, { glow: id }), p.box(0, 0.56, 0, 0.19, 0.17, 0.19, "lrfb"); }); p.at(0, 0.73, 0, () => p.turn([[0.10, 0], [0.33, 0.02], [0.33, 0.055], [0.16, 0.14], [0.05, 0.19]], 6)), p.at(0, 0.90, 0, () => p.turn([[0.05, 0], [0.07, 0.05], [0, 0.13]], 7)); });
          return;
        }
        if (hang > 0.01) p.use(kind === "iron" || kind === "brass" ? "iron" : "cloth", kind === "iron" || kind === "brass" ? twIron : 0x4a3a2a), p.box(0, -hang, 0, 0.014, hang, 0.014, "lrfb");
        p.at(0, -hang - s, 0, () => {
          if (kind === "paper") { const r = o.r || s * 0.40, m = p.far ? 3 : 8; p.use("paper", o.hex || (o.dye ? 0xe8e0d0 : 0xb0402a), { glow: id, dye: o.dye || 0, vary: 0 }); p.grid(p.seg(12), m, (u, v, g) => { const a = u * di, k = r * (0.52 + 0.48 * Math.sin(Math.PI * (0.06 + 0.88 * v))) + (p.far || Math.round(v * m) % 2 ? 0 : -0.006); g.x = Math.sin(a) * k, g.z = Math.cos(a) * k, g.y = s * (0.06 + 0.88 * v), g.u = u, g.v = v, g.t = Math.round(v * m) % 2 ? 1 : 0.86; }, { round: true }); p.use("lacquer", 0x2a211c); p.turn([[r * 0.56, 0], [r * 0.58, s * 0.09]], n), p.at(0, s * 0.91, 0, () => p.turn([[r * 0.58, 0], [r * 0.52, s * 0.09]], n)); if (o.tassel && !p.far) p.use("cloth", 0xb88a3a, { wave: 0.1 }), p.box(0, -s * 0.36, 0, 0.03, s * 0.36, 0.03, "lrfb"); }
          else if (kind === "box") { const w = o.w || s * 0.62; p.use("paper", o.hex || 0xe2d6b8, { glow: id, dye: o.dye || 0 }), p.box(0, 0.02, 0, w - 0.02, s - 0.05, w - 0.02, "lrfb"), p.use("oak", o.woodHex || 0x3f3026), p.box(0, 0, 0, w + 0.02, 0.035, w + 0.02, "lrfbtu"), p.box(0, s - 0.05, 0, w + 0.05, 0.05, w + 0.05, "lrfbtu", w * 0.7, w * 0.7); for (const a of be) for (const b of be) p.box(a * w / 2, 0, b * w / 2, 0.022, s - 0.04, 0.022, "lrfb"); if (!p.far) p.sides(w, w, () => { p.box(0, s * 0.45, 0, w, 0.014, 0.012, "ftu"), p.box(0, 0.02, 0, 0.014, s - 0.06, 0.012, "lrf"); }); }
          else if (kind === "iron") { const r = o.r || s * 0.30; p.use("glass", 0x5a5038, { glow: id }), p.at(0, 0.03, 0, () => p.turn([[r * 0.80, 0], [r * 0.95, s * 0.58]], 6, { cap: false })), p.use("iron", twIron), p.turn([[r * 0.9, 0], [r * 0.95, 0.03]], 6), p.at(0, s * 0.62, 0, () => p.turn([[r * 1.18, 0], [r * 1.0, 0.03], [r * 0.35, s * 0.22], [r * 0.18, s * 0.38]], 6)); if (!p.far) for (let i = 0; i < 6; i++) p.at(0, 0, 0, i / 6 * di, () => p.beam([0, 0.02, r * 0.86], [0, s * 0.62, r * 1.02], 0.016, 0.016, false)); }
          else { const r = o.r || s * 0.42; p.use("glass", o.hex || 0x6f8a80, { glow: id }), p.turn([[r * 0.30, s * 0.05], [r * 0.80, s * 0.26], [r * 0.86, s * 0.42], [r * 0.46, s * 0.62], [r * 0.78, s * 0.92]], n, { cap: false, soft: true }), p.use("gilt", 0xb08d42), p.turn([[r * 0.12, -s * 0.06], [r * 0.34, 0], [r * 0.32, s * 0.09]], n, { cap: false }), p.at(0, s * 0.60, 0, () => p.turn([[r * 0.50, 0], [r * 0.50, s * 0.05]], n, { cap: false })), p.at(0, s * 0.90, 0, () => p.turn([[r * 0.78, 0], [r * 0.82, s * 0.04], [r * 0.78, s * 0.06]], n, { cap: false })); if (!p.far) for (let i = 0; i < 3; i++) p.at(0, 0, 0, i / 3 * di, () => p.beam([0, s * 0.92, r * 0.78], [0, s + 0.04, 0], 0.01, 0.01, false)); }
        });
      });
      return p;
    },

    // ----- Timber of the east, stone of the east -----
    // Bracket sets under the eaves of a wall w long: they rise from y 0 by high and step out by out, in tiers. gap: distance of the sets, ring: how many sides the body has (the corner sets then stand once, turned to the corner), hex: the arms, hex2: blocks and beams. The purlin they carry lies at y high, z out
    tkBrackets(p, w, out, high, o = {}) {
      p.keep(() => {
        const T = o.tiers || 2, n = o.n || Math.max(1, Math.round(w / (o.gap || 0.62))), st = o.stuff || "lacquer", a = o.hex ?? 0x4b6257, b = o.hex2 ?? tkRed, foot = high * 0.18, k = (high - foot) / (T + 0.45), F = p.far;
        const arm = () => p.use(st, a, { dye: o.dye || 0, vary: 0.08 }), block = () => p.use(st, b, { vary: 0.08 });
        const R = o.ring || 0, last = R ? n - 1 : n, turn = (i) => R && !i ? -Math.PI / R : 0;
        if (F) { // from afar: a sloping board, a wedge for every set, the purlin
          block(), p.box(0, -0.05, 0.03, w, 0.06, 0.12, "f"), p.box(0, high - 0.07, out, w + out * (o.corner === false ? 0 : 1.1), 0.08, 0.08, "fut"), arm(), p.state.tone = 0.8, p.quad([-w / 2, 0, 0.04], [w / 2, 0, 0.04], [w / 2, high - 0.06, out - 0.05], [-w / 2, high - 0.06, out - 0.05]), p.state.tone = 1;
          for (let i = 0; i <= last; i++) p.at(-w / 2 + w * i / n, 0, 0, turn(i), () => p.box(0, 0, 0.05, 0.09, high - 0.05, 0.12, "lrft", Math.min(w / n * 0.7, 0.30), out * 2));
          return;
        }
        block(), p.box(0, -0.05, 0.03, w, 0.06, 0.12, "lrftu");
        for (let i = 0; i <= last; i++) p.at(-w / 2 + w * i / n, 0, 0, turn(i), () => {
          block(), p.box(0, 0, 0.05, 0.10, foot, 0.10, "lrf", 0.15, 0.15);
          for (let t = 0; t < T; t++) {
            const y = foot + t * k, z0 = out * t / T, z1 = out * (t + 1) / T, L = Math.min(w / n * 0.86, 0.30 + 0.09 * t);
            arm(), p.box(0, y, (z1 - 0.02) / 2 + 0.02, 0.06, k * 0.62, z1 + 0.08, t === T - 1 ? "lrfut" : "lrfu");
            p.box(0, y + 0.004, z0 + 0.05, L * 0.62, k * 0.55, 0.055, "lrfu", L);
            block(); for (const e of [-1, 0, 1]) p.box(e * (L / 2 - 0.035), y + k * 0.56, z0 + 0.05, 0.055, k * 0.42, 0.07, t === T - 1 ? "lrft" : "lrf", 0.075, 0.09);
            p.box(0, y + k * 0.60, z1, 0.06, k * 0.40, 0.07, "lrf", 0.085, 0.09);
            if (t === T - 1) arm(), p.box(0, y + k * 0.98, z1, L * 0.66, k * 0.40, 0.055, "lrfut", L);
          }
        });
        block(); for (let t = 0; t < T; t++) p.box(0, foot + (t + 0.98) * k, out * t / T + 0.05, w, k * 0.24, 0.05, "lrfut"); p.box(0, high - 0.07, out, w + out * (o.corner === false ? 0 : 1.1), 0.08, 0.08, "lrfbut");
      });
      return p;
    },
    // The curved foot of a castle in fitted stone, laid dry: its top w by d at height h, its foot standing out by out all round, steep above and running out below.
    // stuff: [stuff, hex], corner: [stuff, hex] of the long and short corner stones, coping: [stuff, hex] along the top, floor: [stuff, hex] on top (false: open), size: how large the stones are, stair: the width of a flight of steps up the front (at stairAt)
    tkBase(p, w, d, h, out, o = {}) {
      p.keep(() => {
        const st = o.stuff || ["drystone", 0x98938a], co = o.coping || ["ashlar", 0xa8a294], bend = o.bend ?? 1.9, off = (t) => out * Math.pow(1 - t, bend), nv = p.far ? 4 : 10, k = 1 / (o.size || 1), run = [0];
        for (let i = 1; i <= nv; i++) run.push(run[i - 1] + Math.hypot(h / nv, off((i - 1) / nv) - off(i / nv)));
        p.use(...st), p.sides(w, d, (len) => { const nu = p.far ? 2 : Math.max(4, Math.round(len / 0.45)); p.grid(nu, nv, (u, v, g) => { const e = off(v), i = Math.round(u * nu), j = Math.round(v * nv), r = p.far || i === 0 || i === nu || j === nv ? 0 : (Math.sin(i * 12.99 + j * 78.2) * 43.7 % 1) * 0.022; g.x = (u - 0.5) * (len + 2 * e), g.y = v * h, g.z = e + r, g.u = g.x * k + 30, g.v = run[j] * k, g.t = 0.78 + 0.24 * Math.min(1, v * 3); }); });
        // corner stones, long and short by turns, each a dressed block standing a little proud of the wall
        const cs = o.corner || ["rock", 0xa19c91], m = p.far ? 3 : Math.max(3, Math.round(h / 0.21)), lift = o.proud ?? 0.034;
        p.use(...cs); for (const [turn, W, D] of [[0, w, d], [Mt, d, w], [Math.PI, w, d], [-Mt, d, w]]) p.at(0, 0, 0, turn, () => { for (const e of be) for (let i = 0; i < m; i++) {
          const t0 = i / m, t1 = (i + 1) / m - (p.far ? 0 : 0.016), L = p.far ? 0.30 : ((i % 2 ^ (e > 0 ? 1 : 0)) ? 0.40 : 0.22) + 0.05 * Math.sin(i * 7.3 + turn), a = off(t0), b = off(t1), y0 = t0 * h, y1 = t1 * h, c = p.far ? 0 : 0.012, tone = p.far ? 1 : 0.90 + 0.18 * Math.abs(Math.sin(i * 5.1 + (e > 0 ? turn : turn - Mt) * 3.7));
          // x along the wall, y up, z out: k leans the corner with the slope, in and up draw the edges in
          const P = (l, t, out_) => { const q = off(t) + out_; return [e * (W / 2 + q - l), t * h, D / 2 + q]; }, f = [P(0, t0, lift), P(L, t0, lift), P(L - c, t1, lift), P(0, t1, lift)], q = [P(L, t0, -0.03), P(L, t1, -0.03), P(0, t1, -0.03)], S = (A) => e > 0 ? A : [A[1], A[0], A[3], A[2]];
          p.state.tone = tone, p.quad(...S([f[1], f[0], f[3], f[2]]), [i * 0.83, i * 0.57, i * 0.83 + L, i * 0.57 + h / m]);
          if (!p.far) p.state.tone = tone * 0.72, p.quad(...S([q[0], f[1], f[2], q[1]])), p.state.tone = tone * 1.05, p.quad(...S([f[2], f[3], q[2], q[1]]));
        } p.state.tone = 1; });
        // the coping along the top, and the ground on it
        p.use(...co), p.sides(w, d, (len) => { const c = p.far ? 1 : Math.max(2, Math.round(len / 0.42)); for (let i = 0; i < c; i++) p.box(-len / 2 + (i + 0.5) * len / c, h - 0.10, -0.07, len / c - 0.008, 0.10, 0.18, "ft"); });
        if (o.floor !== false) p.use(...(o.floor || ["soil", 0x8a7a62])), p.box(0, h - 0.012, 0, w - 0.1, 0.005, d - 0.1, "t");
        if (o.stair) { p.use("ashlar", 0xa8a294, { wear: 0.25 }); const c = Math.max(2, Math.round(h / 0.15)), q = h / c, r = o.run || 0.19, z = d / 2 + 0.02, x = o.stairAt || 0; for (let i = 0; i < c; i++) p.box(x, 0, z + (c - i - 0.5) * r - 0.0, o.stair, q * (i + 1), r + 0.01, "lrft"); p.use(...st); for (const e of be) p.poly([[x + e * (o.stair / 2 + 0.09), 0, z - 0.1], [x + e * (o.stair / 2 + 0.09), 0, z + c * r + 0.10], [x + e * (o.stair / 2 + 0.09), 0.13, z + c * r + 0.10], [x + e * (o.stair / 2 + 0.09), h + 0.13, z]], [e, 0, 0]), p.use(...co), p.quad(...(e > 0 ? [[0, 1], [1, 1], [1, 0], [0, 0]] : [[0, 1], [1, 1], [1, 0], [0, 0]]).map(([a, b]) => [x + e * o.stair / 2 + (a ? 0.10 : -0.03) * 1 * (e > 0 ? 1 : 1) + (e < 0 ? -0.07 : 0), b ? 0.13 : h + 0.13, b ? z + c * r + 0.10 : z])), p.use(...st); }
      });
      return p;
    },
    // Tubular tiles on any flat slope of your own, w wide and run long up the slope: the eaves at y 0, z 0, rising towards -z by rise. style as in tkRoof
    tkTiles(p, w, deep, rise, o = {}) { const S = { ...p.state }; tkSlope(p, { style: tkStyle(p, o), pitch: o.pitch, tall: o.tall, run: Math.hypot(deep, rise), lift: 0, fade: () => 0, bent: false, z: (t) => -deep * t, y: (t) => rise * t, lo: () => -w / 2, hi: () => w / 2 }), Object.assign(p.state, S); return p; },

    // ----- Shields and cloths -----
    // Round shields side by side on a wall w long, their middles at y 0. r: radius, n: how many, colours: [hex, ...] of the bare fields. Every shield has fields of the army's dye too
    tkShields(p, w, o = {}) {
      p.keep(() => {
        const r = o.r || 0.27, n = o.n || Math.max(1, Math.round(w / (r * 1.75))), F = p.far, C = o.colours || [0xd8cdb4, 0x8a6a44, 0xcdbf9f, 0x3b332c];
        for (let i = 0; i < n; i++) p.at(-w / 2 + (i + 0.5) * w / n, (p.rnd() - 0.5) * 0.03, 0.03 + (i % 2) * 0.022, () => p.lean(-0.08, p.rnd() * 6, () => {
          const kind = i % 4, m = F ? 8 : 20, bare = C[i % C.length], split = [4, 2, 8, 1][kind];
          for (let s = 0; s < split; s++) { s % 2 || split === 1 ? p.use("board", 0xe2dccb, { dye: 0.92, vary: 0 }) : p.use("board", bare, { vary: 0 }); const c = Math.max(1, m / split), P = [[0, 0, 0.045]]; for (let j = 0; j <= c; j++) { const a = (s + j / c) / split * di; P.push([Math.cos(a) * r, Math.sin(a) * r, 0.012]); } if (split === 1) for (let j = 0; j < 4; j++) p.poly([P[0], ...P.slice(1 + j * m / 4, 2 + (j + 1) * m / 4)], [0, 0, 1]); else p.poly(P, [0, 0, 1]); }
          p.use("iron", 0x7d7f80); p.at(0, 0, 0.03, () => p.lean(Mt, 0, () => p.turn(F ? [[r * 0.28, 0], [0, 0.06]] : [[r * 0.33, 0.006], [r * 0.30, 0.022], [r * 0.20, 0.022], [r * 0.18, 0.055], [r * 0.10, 0.082], [0, 0.088]], F ? 5 : 9)));
          if (!F) p.use("cloth", 0x4d3826), p.lean(Mt, 0, () => p.turn([[r * 1.02, 0], [r * 1.02, 0.026], [r * 0.93, 0.030]], 18, { cap: false }));
        }));
      });
      return p;
    },
    // The split curtain before a door, w wide, h long, hung from a bar at y 0. n: panels, dye 0..1, hex, mark: the arms of the realm on it
    tkCurtain(p, w, h, o = {}) {
      p.keep(() => {
        const S = p.state, n = o.n || 3, k = w / n, row = knArmsRow[o.realm || p.realm] ?? 0; p.use("oak", o.woodHex || 0x8a6f48), p.beam([-w / 2 - 0.07, 0.015, 0.01], [w / 2 + 0.07, 0.015, 0.01], 0.03, 0.03);
        for (let i = 0; i < n; i++) { p.use("cloth", o.hex || 0xdfd8c8, { dye: o.dye ?? 0.95, vary: 0 }); const x0 = -w / 2 + i * k; p.grid(p.far ? 1 : 4, p.far ? 1 : 5, (u, v, g) => { S.wave = 0.42 * v * v; g.x = x0 + 0.006 + (k - 0.012) * u, g.y = -h * v, g.z = 0.015 + 0.022 * Math.sin(u * Math.PI + i) * v, g.u = g.x, g.v = g.y; }, { flip: true }); }
        S.wave = 0; if (!p.far) for (let i = 0; i < n; i++) p.use("cloth", o.hex || 0xdfd8c8, { dye: o.dye ?? 0.95 }), p.box(-w / 2 + (i + 0.5) * k, -0.03, 0.012, k * 0.24, 0.065, 0.045, "lrfb");
        if (o.mark) {
          const r = Math.min(h * 0.26, w * 0.2), y = -h * 0.5, m = p.far ? 8 : 16, V = (q, a, z, U, v) => { const b = y + Math.sin(a) * q; S.wave = p.far ? -0.42 * b / h : 0.42 * (b / h) ** 2; return p.vert(Math.cos(a) * q, b, z, 0, 0, 1, U, v); }, ring = (q, z, f) => Array.from({ length: m }, (_, i) => { const a = i / m * di; return V(q, a, z, ...f(a)); });
          const fan = (z, q, f, u, v) => { const c = V(0, 0, z, u, v), L = ring(q, z, f); for (let i = 0; i < m; i++) p.face(c, L[i], L[(i + 1) % m]); };
          p.use("cloth", o.rimHex || 0xd9d1bd, { vary: 0 }), fan(0.042, r * 1.13, (a) => [Math.cos(a) * r, Math.sin(a) * r], 0, 0), p.use("arms", 0xd8d2c6, { vary: 0 }), fan(0.047, r, (a) => [(0.5 + Math.cos(a) * 0.44) / 8, (row + 0.5 - Math.sin(a) * 0.44) / 8], 0.5 / 8, (row + 0.5) / 8), S.wave = 0;
        }
      });
      return p;
    },
    // A sheet spread over a yard between three or four points [[x, y, z], ...] (go round it). sag, dye, hex, stripes: how many, mat: reed instead of cloth, poles: which points stand on a pole, ropes: false for none
    tkSail(p, pts, o = {}) {
      p.keep(() => {
        const S = p.state, [A, B, C, D = C] = pts, n = o.stripes ? Math.max(2, o.stripes) : 1, sag = o.sag ?? 0.16, M = p.far ? 3 : 8, mid = [0, 1, 2].map((j) => pts.reduce((a, q) => a + q[j], 0) / pts.length);
        for (let i = 0; i < n; i++) { o.mat ? p.use("thatch", o.hex || 0xb39a66, { dye: 0, vary: 0 }) : i % 2 ? p.use("cloth", o.hex2 || 0xd6ccb4, { vary: 0 }) : p.use("cloth", o.hex || 0xe0d8c6, { dye: o.dye ?? 0.9, vary: 0 }); p.grid(Math.max(1, Math.round(M / n)), M, (s, v, g) => { const u = (i + s) / n, q = (j) => (A[j] * (1 - u) + B[j] * u) * (1 - v) + (D[j] * (1 - u) + C[j] * u) * v, e = Math.sin(u * Math.PI) * Math.sin(v * Math.PI), c = 0.10 * (Math.sin(u * Math.PI) * (1 - Math.sin(v * Math.PI)) + Math.sin(v * Math.PI) * (1 - Math.sin(u * Math.PI))); S.wave = o.mat ? 0 : 0.14 * e; g.x = q(0) + (mid[0] - q(0)) * c, g.z = q(2) + (mid[2] - q(2)) * c, g.y = q(1) - sag * e + (p.far ? 0 : 0.008 * Math.sin(u * 31 + v * 7) * e), g.u = u * Math.hypot(B[0] - A[0], B[2] - A[2]), g.v = v * Math.hypot(D[0] - A[0], D[2] - A[2]); }, { ny: 1 }); }
        S.wave = 0; p.use("oak", twOldOak); for (const i of o.poles || []) { const q = pts[i], x = q[0] + (q[0] - mid[0]) * 0.06, z = q[2] + (q[2] - mid[2]) * 0.06; p.beam([x + (x - mid[0]) * 0.04, 0, z + (z - mid[2]) * 0.04], [x, q[1] + 0.10, z], 0.055); if (!p.far && o.ropes !== false) p.use("cloth", 0xa8946c), p.beam([x, q[1] + 0.05, z], [x + (x - mid[0]) * 0.36, 0, z + (z - mid[2]) * 0.36], 0.014, 0.014, false), p.beam([x, q[1] + 0.02, z], q, 0.014, 0.014, false), p.use("oak", twOldOak); }
      });
      return p;
    },
    // The tall narrow banner of the east on a pole h high, w wide: a dyed field with the arms near its top. turn: which way it flies, plain: no arms, hex2: a pale foot
    tkStreamer(p, h, w = 0.34, o = {}) {
      const row = knArmsRow[o.realm || p.realm] ?? 0, L = Math.min(h * 0.72, o.long || w * 5.2);
      p.keep(() => {
        const S = p.state; p.use("oak", 0x6f5a3e), p.turn([[0.030, 0], [0.020, h]], 6), p.use(o.tipStuff || "gilt", 0xb08d42), p.at(0, h, 0, () => p.turn([[0.012, 0], [0.034, 0.05], [0, 0.14]], 6));
        p.at(0, h - 0.07, 0, o.turn ?? 0.35, () => {
          p.use("oak", 0x6f5a3e), p.beam([-0.02, 0.01, 0], [w + 0.05, 0.03, 0], 0.022, 0.022);
          const N = p.far ? 4 : 12, sheet = (y0, y1, arms) => p.grid(p.far ? 1 : 3, Math.max(1, Math.round(N * (y1 - y0) / L)), (u, v, g) => { const y = y0 + (y1 - y0) * v, f = y / L; S.wave = 0.60 * u * (0.25 + 0.75 * f) + 0.02; g.x = 0.022 + u * w, g.y = -y - 0.006 + 0.02 * u, g.z = 0.05 * u * Math.sin(f * 9), arms ? (g.u = (2.01 + 0.98 * u) / 8, g.v = (row + 0.01 + 0.98 * v) / 8) : (g.u = g.x, g.v = g.y); }, { flip: true });
          const a = w * 0.5, b = a + w * 1.02, foot = L * 0.84, dye = () => p.use("cloth", 0xe6e0d2, { dye: 1, vary: 0 });
          dye(), sheet(0, o.plain ? foot : a, false), o.plain || (sheet(b, foot, false), p.use("arms", 0xd2ccc0, { vary: 0 }), sheet(a, b, true)), p.use("cloth", o.hex2 || 0xd8cfba, { vary: 0 }), sheet(foot, L, false);
          S.wave = 0; if (!p.far) { p.use("cloth", 0xd8cfba); for (let i = 1; i < 8; i++) p.box(0.012, -L * i / 8, 0, 0.055, 0.03, 0.03, "fb"); }
        });
      });
      return p;
    },

    // ----- Garden plants. Each stands at y 0 round its own middle -----
    // A date palm h high to its crown. dates: false for none
    tkPalm(p, h = 2.6, o = {}) {
      p.keep(() => {
        const s = o.s || h * 0.36, bend = o.bend ?? 0.16, a0 = p.rnd() * 6, m = p.far ? 4 : 13, at = (f) => [bend * f * f * Math.sin(a0), h * f, bend * f * f * Math.cos(a0)];
        p.use("thatch", o.trunk || 0x8a7456, { dye: 0 }), p.grid(p.seg(8), m, (u, v, g) => { const c = at(v), a = u * di, j = Math.round(v * m), r = 0.075 * (1.35 - 0.45 * Math.min(1, v * 4)) * (p.far ? 1 : j % 2 ? 1.12 : 0.92) + (v > 0.93 ? 0.03 : 0); g.x = c[0] + Math.sin(a) * r, g.z = c[2] + Math.cos(a) * r, g.y = c[1], g.u = a * 0.09, g.v = v * h, g.t = j % 2 ? 1.05 : 0.8; }, { round: true });
        const c = at(1), n = p.far ? 9 : 17, N = p.far ? 3 : 8;
        for (let i = 0; i < n; i++) {
          const a = a0 + i * 2.4, e = 0.95 - 1.35 * (i / n) + 0.16 * (p.rnd() - 0.5), L = s * (0.86 + 0.24 * p.rnd()), old = i > n - (p.far ? 2 : 4), P = (t) => { const x = L * t * Math.cos(e * (1 - t * 0.25)) * (1 - 0.10 * t), y = L * (Math.sin(e) * t - 0.62 * t * t); return [x, y]; };
          p.use("turf", old ? 0x9a8a50 : [0x657f3c, 0x728a44, 0x5b7638][i % 3], { vary: 0.1 }), p.at(c[0], c[1], c[2], a, () => {
            if (p.far) { p.grid(2, N, (u, v, g) => { const [x, y] = P(v), w = 0.17 * s * Math.sin(Math.min(1, v * 1.15 + 0.12) * Math.PI) ** 0.7 + 0.006; g.x = (u - 0.5) * 2 * w, g.y = y - Math.abs(u - 0.5) * w * 0.9, g.z = x, g.u = u, g.v = v; }, { flip: true }); return; }
            // a rib with leaflets on both sides, hanging a little
            for (let j = 0; j < N; j++) { const t = 0.12 + 0.88 * j / N, t1 = 0.12 + 0.88 * (j + 1) / N, [x, y] = P(t), [x1, y1] = P(t1), w = 0.36 * s * Math.sin(Math.min(1, t * 0.86 + 0.16) * Math.PI) ** 0.75, f = 0.15 * s; p.quad([-0.006, y1, x1], [0.006, y1, x1], [0.008, y, x], [-0.008, y, x]); for (const k of be) for (const q of [0, 0.5]) { const X = x + (x1 - x) * q, Y = y + (y1 - y) * q; p.piece(); const q4 = [[0, Y, X], [0, Y - 0.004, X + (x1 - x) * 0.42], [k * w * (0.92 + 0.16 * p.rnd()), Y - w * 0.42, X + f + 0.03], [k * w * 0.86, Y - w * 0.42, X + f]]; p.quad(...(k > 0 ? q4 : q4.reverse())); } }
            p.state.tone = 1;
          });
        }
        if (o.dates !== false && !p.far) for (let i = 0; i < 3; i++) { const a = a0 + 1 + i * 2.1; p.use("cloth", 0x9a5a26), p.at(c[0] + Math.sin(a) * 0.13, c[1] - 0.24, c[2] + Math.cos(a) * 0.13, () => p.turn([[0, 0], [0.055, 0.05], [0.06, 0.13], [0.015, 0.26]], 7, { cap: false, soft: true })); }
      });
      return p;
    },
    // A clump of bamboo, w by d, h high. n: canes
    tkBamboo(p, w = 0.7, d = 0.4, h = 2.2, o = {}) {
      p.keep(() => {
        const n = o.n || Math.round((p.far ? 9 : 19) * Math.sqrt(w * d) * 1.6) + 2, leaf = [0x6f8a3e, 0x7f9a4a, 0x5f7a38], cane = [0x8d9350, 0x7c8a48, 0xa19a58];
        for (let i = 0; i < n; i++) {
          const x = (p.rnd() - 0.5) * w, z = (p.rnd() - 0.5) * d, H = h * (0.70 + 0.34 * p.rnd()), lx = (p.rnd() - 0.5) * 0.5 + x * 0.7, lz = (p.rnd() - 0.5) * 0.4 + z * 0.7, P = (f) => [x + lx * f * f * f, H * (f - 0.10 * f * f * f), z + lz * f * f * f], N = p.far ? 2 : 6, r = 0.036, R = (f) => r * (1 - 0.88 * f * f);
          p.use("lacquer", cane[i % 3], { vary: 0.1 }); for (let j = 0; j < N; j++) p.state.tone = j % 2 ? 0.92 : 1.05, p.beam(P(j / N), P((j + 1) / N), R(j / N), R((j + 0.7) / N), false);
          p.use("turf", leaf[i % 3], { vary: 0.12 });
          // twigs from the joints, each with a hand of narrow hanging leaves
          const T = p.far ? 5 : 8, m = p.far ? 1 : 5;
          for (let j = 0; j < T; j++) { const f = 0.34 + 0.66 * (j + 0.6 * p.rnd() + 0.4) / T, c = P(f), a = i * 1.7 + j * 2.4, b = 0.06 + 0.17 * p.rnd() * (1.2 - f * 0.6); for (let k = 0; k < m; k++) { const l = (p.far ? 0.34 : 0.16) * (0.8 + 0.5 * p.rnd()), q = p.far ? 0.10 : 0.020, y = a + (k - (m - 1) / 2) * 0.55, e = b * (0.7 + 0.12 * k); p.piece(), p.state.tone = 0.78 + 0.44 * p.rnd(), p.at(c[0] + Math.sin(a) * e, c[1] + 0.05 - 0.025 * k, c[2] + Math.cos(a) * e, y, () => p.quad([0, -l * 0.66, l], [q, -l * 0.28, l * 0.55], [q * 0.3, 0, 0], [-q * 0.3, 0, 0])); } p.state.tone = 1; }
        }
      });
      return p;
    },
    // A dark slender cypress h high, r wide
    tkCypress(p, h = 2.8, r = 0.32, o = {}) {
      p.keep(() => {
        p.use("oak", 0x5b4a3a), p.turn([[0.06, 0], [0.05, 0.3]], 6, { cap: false });
        const nu = p.far ? 7 : 14, nv = p.far ? 5 : 13, s = p.rnd() * 9, W = (v) => r * Math.pow(Math.sin(Math.PI * Math.min(1, 0.10 + v * 0.9)), 0.62) * (1 - v * 0.42);
        p.use("turf", o.hex || 0x44583a, { vary: 0 }), p.grid(nu, nv, (u, v, g) => { const i = Math.round(u * nu) % nu, a = i / nu * di, k = 1 + 0.10 * Math.sin(a * 3 + v * 11 + s) + (p.far ? 0 : 0.15 * ((Math.sin(i * 12.9 + Math.round(v * nv) * 78.2 + s) * 4375.5 % 1 + 1) % 1 - 0.5)), q = v > 0.999 ? 0.004 : W(v) * k; g.x = Math.sin(a) * q, g.z = Math.cos(a) * q, g.y = 0.14 + v * (h - 0.14), g.u = a * r * 1.4, g.v = v * h * 0.5, g.t = 0.72 + 0.40 * v + (p.far ? 0 : 0.14 * Math.sin(i * 5 + v * 40)); }, { round: true });
        if (!p.far) for (let i = 0; i < 150; i++) { const v = 0.03 + 0.90 * p.rnd(), a = p.rnd() * di, q = W(v) * 0.94, l = 0.13 + 0.09 * p.rnd(); p.state.tone = 0.72 + 0.62 * p.rnd(), p.at(Math.sin(a) * q, 0.14 + v * (h - 0.14), Math.cos(a) * q, a, () => p.quad([-0.032, 0, 0], [0.032, 0, 0], [0.012, l, 0.045], [-0.012, l, 0.045])); }
        p.state.tone = 1;
      });
      return p;
    },
    // A fig in a tub, or with fruit: 0xd8862c an orange tree. tub: [stuff, hex], h: its height, bare: without the tub
    tkFig(p, h = 1.25, o = {}) {
      p.keep(() => {
        const y = o.bare ? 0 : 0.30, r = o.r || h * 0.27;
        if (!o.bare) { p.use(...(o.tub || ["lacquer", 0x9a5a3a])), p.turn([[0.15, 0], [0.19, 0.03], [0.22, 0.24], [0.25, 0.26], [0.25, 0.31], [0.20, 0.31], [0.19, 0.27]], 12, { cap: false }), p.use("soil", 0x5a4433), p.at(0, 0.275, 0, () => p.turn([[0.20, 0], [0, 0.012]], 9)); }
        p.use("oak", 0x7d6c58); const c = [0.03, h - r * 1.05, 0]; p.beam([0, y - 0.03, 0], [0.03, y + (c[1] - y) * 0.5, 0.02], 0.055), p.beam([0.03, y + (c[1] - y) * 0.46, 0.02], [-0.07, c[1], 0.03], 0.04), p.beam([0.03, y + (c[1] - y) * 0.46, 0.02], [0.12, c[1], -0.04], 0.035);
        tkLeaves(p, c[0], c[1], c[2], r, 0.92, o.hex || 0x5f7a3c, 150, 0.10); p.far || tkLeaves(p, c[0] - r * 0.55, c[1] - r * 0.25, r * 0.3, r * 0.6, 0.9, o.hex || 0x668040, 50, 0.095);
        if (o.fruit && p.far) { p.use("cloth", o.fruit); for (let i = 0; i < 7; i++) { const a = i * 2.4, e = -0.2 + 1.1 * ((i * 0.618) % 1), q = r * 1.02; p.piece(), p.at(c[0] + Math.sin(a) * Math.cos(e) * q, c[1] + Math.sin(e) * q * 0.92, c[2] + Math.cos(a) * Math.cos(e) * q, a, () => p.lean(-e, 0, () => p.quad([0, -0.04, 0.01], [0.04, 0, 0.01], [0, 0.04, 0.01], [-0.04, 0, 0.01]))); } }
        if (o.fruit && !p.far) for (let i = 0; i < 11; i++) { const a = i * 2.4, e = -0.5 + 1.3 * ((i * 0.618) % 1), q = r * 1.03; p.use("cloth", o.fruit, { vary: 0.12 }), p.piece(), p.at(c[0] + Math.sin(a) * Math.cos(e) * q, c[1] + Math.sin(e) * q * 0.92, c[2] + Math.cos(a) * Math.cos(e) * q, () => p.scale(0.034, 0.034, 0.034, () => p.turn([[0, -1], [0.8, -0.6], [1, 0], [0.8, 0.6], [0, 1]], 6, { cap: false, soft: true }))); }
        p.state.tone = 1;
      });
      return p;
    },
    // A small pine cut into clouds, h high, leaning
    tkPine(p, h = 1.7, o = {}) {
      p.keep(() => {
        const s = h / 1.7, a = o.turn ?? p.rnd() * 6, L = [[0, 0, 0], [0.10, 0.36, 0.02], [0.02, 0.70, 0.06], [0.20, 1.04, 0.02], [0.14, 1.42, 0]], C = [[0.16, 1.52, 0.0, 0.33], [0.56, 1.14, 0.06, 0.29], [-0.30, 0.94, 0.12, 0.31], [0.08, 0.80, -0.38, 0.27], [0.44, 0.62, 0.32, 0.25]];
        p.at(0, 0, 0, a, () => p.scale(s, s, s, () => {
          p.use("oak", 0x6d4f3c); for (let i = 0; i + 1 < L.length; i++) p.beam(L[i], L[i + 1], 0.12 - i * 0.022, 0.12 - i * 0.022, false);
          const from = [4, 3, 2, 2, 1]; C.forEach((c, i) => { p.use("oak", 0x6d4f3c), i && p.beam(L[from[i]], [c[0] * 0.8, c[1] - 0.05, c[2] * 0.8], 0.045, 0.045, false), tkLeaves(p, c[0], c[1], c[2], c[3], 0.40, o.hex || 0x4d6a3e, p.far ? 0 : 74, 0.10, true); });
        }));
      });
      return p;
    },
  });
  // A ball of leaves (flat: a cushion of needles). squash: its height against its width
  function tkLeaves(p, x, y, z, r, squash, hex, n, size, needles) {
    const s = p.rnd() * 9, nu = p.far ? 6 : 11, nv = p.far ? 3 : 7;
    p.use("turf", hex, { vary: 0 }), p.at(x, y, z, () => {
      p.grid(nu, nv, (u, v, g) => { const i = Math.round(u * nu) % nu, a = i / nu * di, e = (v - 0.5) * Math.PI, b = Math.sin(a * 3 + v * 7 + s) * Math.sin(v * 8 + a + s) + 0.4 * Math.sin(i * 2.4 + v * 9 + s), k = r * (p.far ? 1.0 : 0.90) * (1 + (needles ? 0.09 : 0.13) * b); g.x = Math.sin(a) * Math.cos(e) * k, g.z = Math.cos(a) * Math.cos(e) * k, g.y = Math.sin(e) * k * squash * (needles && v < 0.5 ? 0.45 : 1), g.u = a * r, g.v = v * r * 2, g.t = 0.50 + 0.52 * v + (p.far ? 0 : 0.12 * b); }, { round: true });
      if (!p.far) for (let i = 0; i < n; i++) {
        const a = i * 2.4 + s, e = Math.asin(Math.max(-0.95, Math.min(1, -0.75 + 1.75 * (i + 0.5) / n))), c = Math.cos(e), N = [Math.sin(a) * c, Math.sin(e), Math.cos(a) * c], q = size * (0.8 + 0.5 * p.rnd()), t = p.rnd() * 6, R = 0.90 + 0.16 * p.rnd(); if (needles && N[1] < -0.2) continue;
        // a leaf lies almost on the ball, and takes its light from the ball
        const U = [Math.cos(a) * Math.cos(t) - N[1] * Math.sin(a) * Math.sin(t), c * Math.sin(t), -Math.sin(a) * Math.cos(t) - N[1] * Math.cos(a) * Math.sin(t)], V = [N[1] * U[2] - N[2] * U[1], N[2] * U[0] - N[0] * U[2], N[0] * U[1] - N[1] * U[0]], O = [N[0] * r * R, N[1] * r * squash * R, N[2] * r * R], w = needles ? 0.35 : 0.42;
        p.state.tone = (0.62 + 0.62 * p.rnd()) * (0.82 + 0.30 * N[1]); const V4 = (f, g, h) => p.vert(O[0] + (U[0] * f + V[0] * g + N[0] * h) * q, O[1] + (U[1] * f + V[1] * g + N[1] * h) * q, O[2] + (U[2] * f + V[2] * g + N[2] * h) * q, N[0], N[1] + 0.25, N[2], f * q, g * q), i0 = V4(-0.5, 0, 0.0);
        V4(0, -w, 0.16), V4(0.62, 0, needles ? 0.55 : 0.50), V4(0, w, 0.16), p.face(i0, i0 + 1, i0 + 2), p.face(i0, i0 + 2, i0 + 3);
      }
      p.state.tone = 1;
    });
  }
