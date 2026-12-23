  // ===== More parts: the North and Rome =====
  // Made for the books of Skeld (04tr-fjord.js) and Rome (04tr-rome.js). Every word of the pen begins with twa: p.twaShip(4, 2, { h: 1.2 }).
  // The North: boat-shaped houses under turf, straw or shingles, walls of whole logs, beasts on the gables, a boat, a booth of cloth, racks for fish and hay.
  // Rome: walls laid in bands, low roofs of pan and cover tiles, pediments, porticoes, a dome on a drum, jars, vines and olive trees.
  var twaTar = 0x4a3d32, twaGrey = 0x8a7f6e, twaPine = 0x87694a, twaBirch = 0xc4b698;

  // A curved sheet like p.grid whose colour may run from the one in hand to a second and a third: g.k 0..1 toward hex2, g.j 0..1 toward hex3
  function twaSkin(p, nu, nv, fn, hex2, hex3) {
    const S = p.state, G = [], q = {}, W = nu + 1, lin = (h) => [twSrgb[h >> 16 & 255], twSrgb[h >> 8 & 255], twSrgb[h & 255]], A = [S.r, S.g, S.b], B = lin(hex2), C = lin(hex3 ?? hex2), tone = S.tone, first = p.count;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) q.u = i / nu, q.v = j / nv, q.t = 1, q.k = q.j = 0, fn(i / nu, j / nv, q), G.push([q.x, q.y, q.z, q.u, q.v, q.t, q.k, q.j]);
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const e = G[j * W + i], l = G[j * W + Math.max(0, i - 1)], r = G[j * W + Math.min(nu, i + 1)], d = G[Math.max(0, j - 1) * W + i], u = G[Math.min(nv, j + 1) * W + i], ax = r[0] - l[0], ay = r[1] - l[1], az = r[2] - l[2], bx = u[0] - d[0], by = u[1] - d[1], bz = u[2] - d[2], k = Ie(e[6], 0, 1), m = Ie(e[7], 0, 1), mix = (n) => { const c = A[n] + (B[n] - A[n]) * k; return c + (C[n] - c) * m; };
      S.r = mix(0), S.g = mix(1), S.b = mix(2), S.tone = tone * e[5], p.vert(e[0], e[1], e[2], ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx, e[3], e[4]);
    }
    [S.r, S.g, S.b] = A, S.tone = tone;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = first + j * W + i; p.face(a, a + 1, a + W + 1), p.face(a, a + W + 1, a + W); }
  }
  // Places where a bowed wall may bend: every so often, but never inside an opening
  function twaCuts(L, n, open) {
    let X = Array.from({ length: n + 1 }, (_, i) => -L / 2 + L * i / n);
    for (const q of open) { const a = q.x - q.w / 2 - 0.11, b = q.x + q.w / 2 + 0.11; X = X.filter((x) => x < a - 0.06 || x > b + 0.06 || Math.abs(x) > L / 2 - 1e-6), a > -L / 2 + 0.05 && X.push(a), b < L / 2 - 0.05 && X.push(b); }
    return X.sort((a, b) => a - b);
  }
  // A wall of sods w wide, laid in courses that bulge a little; it leans back by lean. Openings reach from the ground up.
  function twaSods(p, w, h, lean, open, wall) {
    const n = p.far ? 1 : Math.max(4, Math.round(h / 0.17)), H = h / n, S = p.state, [stuff, hex, opt] = wall;
    for (let i = 0; i < n; i++) {
      const y = i * H, z = (y) => lean * (1 - y / h) + 0.02; let L = [[-w / 2 - 0.02, w / 2 + 0.02]]; for (const q of open) if (y < q.y + q.h - 0.02) L = L.flatMap(([a, b]) => [[a, Math.min(b, q.x - q.w / 2 - 0.02)], [Math.max(a, q.x + q.w / 2 + 0.02), b]].filter(([c, d]) => d - c > 0.03));
      const k = p.rnd(); p.use(stuff, p.far ? hex : twMix(hex, i % 2 ? 0x5f5038 : 0x8a8a52, 0.25 + 0.35 * k), { vary: 0, ...opt }), S.tone = 0.94 + 0.12 * p.rnd();
      const off = p.rnd() * 7; for (const [a, b] of L) p.grid(p.far ? 1 : Math.max(2, Math.round((b - a) / 0.25)), p.far ? 1 : 3, (u, v, g) => { g.x = a + (b - a) * u, g.y = y + H * v, g.z = z(g.y) + (p.far ? 0 : 0.035 * Math.sin(v * Math.PI) ** 0.5 + 0.008 * Math.sin(g.x * 19 + i * 5) * Math.sin(v * Math.PI)), g.u = g.x * 1.1 + off, g.v = off + v * H, g.t = p.far ? 0.72 + 0.28 * v : 0.62 + 0.40 * Math.sin(Math.PI * (0.15 + v * 0.75)); });
    }
    S.tone = 1;
  }
  // Boards laid from the ridge to the eaves, every second one over its neighbours: at(u, v, q) as in p.rows. l the length of a board, w the length of the eaves
  function twaPlanks(p, at, l, w, o = {}) {
    if (p.far) return p.rows((u, v, q) => (at(u, v, q), q.w = 40 + u * w), 4, Math.max(8, Math.round(w / 0.4)), { tall: 0.3, curve: 1 });
    const S = p.state, n = Math.max(4, Math.round(w / (o.wide || 0.19))), q = {}, tone = S.tone, get = (u, v) => (at(Math.min(1, Math.max(0, u)), v, q), [q.x, q.y, q.z]);
    for (let i = 0; i < n; i++) {
      const over = i % 2, a = (i - (over ? 0.16 : 0)) / n, b = (i + 1 + (over ? 0.16 : 0)) / n, up = over ? 0.032 : 0.006, cut = -0.012 - 0.02 * p.rnd(), k = p.rnd() * 9; S.tone = tone * (0.84 + 0.3 * p.rnd());
      const A = get(a, 0), B = get(b, 0), C = get(b, 1), D = get(a, 1), N = [(B[1] - A[1]) * (D[2] - A[2]) - (B[2] - A[2]) * (D[1] - A[1]), (B[2] - A[2]) * (D[0] - A[0]) - (B[0] - A[0]) * (D[2] - A[2]), (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0])], m = Math.hypot(...N) || 1, e = (P, Q, t, h) => [0, 1, 2].map((j) => P[j] + (Q[j] - P[j]) * t + N[j] / m * h);
      const f = p.count, V = (P, u, v) => p.vert(P[0], P[1], P[2], N[0] / m, N[1] / m, N[2] / m, u, v); V(e(A, D, cut, up), k, k), V(e(B, C, cut, up), k, k + 0.2), V(e(B, C, 1, up), k + l, k + 0.2), V(e(A, D, 1, up), k + l, k), p.face(f, f + 1, f + 2), p.face(f, f + 2, f + 3);
      p.quad(e(A, D, cut, up - 0.035), e(B, C, cut, up - 0.035), e(B, C, cut, up), e(A, D, cut, up));
      if (over) p.quad(e(A, D, 1, 0), e(A, D, cut, 0), e(A, D, cut, up), e(A, D, 1, up)), p.quad(e(B, C, cut, 0), e(B, C, 1, 0), e(B, C, 1, up), e(B, C, cut, up));
    }
    S.tone = tone;
  }
  // One flat carved piece in the plane x y, t thick, along a line of [x, y, half width]
  function twaCarve(p, C, t) {
    const n = C.length - 1, N = C.map((_, i) => { const a = C[Math.max(0, i - 1)], b = C[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), P = (i, s, z) => [C[i][0] + N[i][0] * C[i][2] * s, C[i][1] + N[i][1] * C[i][2] * s, z];
    for (let i = 0; i < n; i++) {
      for (const z of be) p.poly([P(i, -1, z * t / 2), P(i + 1, -1, z * t / 2), P(i + 1, 1, z * t / 2), P(i, 1, z * t / 2)], [0, 0, z]);
      for (const s of be) p.poly([P(i, s, t / 2), P(i + 1, s, t / 2), P(i + 1, s, -t / 2), P(i, s, -t / 2)], [N[i][0] * s, N[i][1] * s, 0]);
    }
    p.poly([P(n, -1, t / 2), P(n, 1, t / 2), P(n, 1, -t / 2), P(n, -1, -t / 2)], [C[n][0] - C[n - 1][0], C[n][1] - C[n - 1][1], 0]);
  }

  // ----- The North -----
  // The head of a beast on a long neck, looking along +x, about 0.42 high when s is 1. In the timber in hand.
  twKit.twaBeast = (p, s = 1, o = {}) => {
    p.piece(), p.scale(s, s, s, () => {
      const N = p.far ? [[-0.04, -0.08, 0.055], [0.045, 0.16, 0.045], [0.10, 0.33, 0.055], [0.26, 0.36, 0.045], [0.36, 0.29, 0.015]] : [[-0.05, -0.10, 0.06], [0.01, 0.03, 0.052], [0.05, 0.14, 0.045], [0.055, 0.24, 0.042], [0.09, 0.33, 0.052], [0.165, 0.375, 0.062], [0.25, 0.365, 0.05], [0.33, 0.325, 0.034], [0.355, 0.275, 0.012]];
      twaCarve(p, N, o.t || 0.075);
      if (p.far) return;
      // lower jaw, tongue, ear and a mane of curls
      twaCarve(p, [[0.13, 0.31, 0.03], [0.22, 0.275, 0.022], [0.285, 0.235, 0.010]], 0.055);
      twaCarve(p, [[0.12, 0.42, 0.028], [0.075, 0.475, 0.018], [0.03, 0.485, 0.006]], 0.085);
      for (const [x, y, k] of [[0.035, 0.34, 1], [0.0, 0.22, 0.95], [-0.04, 0.09, 0.9]]) twaCarve(p, [[x + 0.02, y, 0.03 * k], [x - 0.035, y + 0.035, 0.022 * k], [x - 0.055, y + 0.075, 0.008 * k]], 0.05);
      p.keep(() => { p.use(o.gilt ? "gilt" : "oak", o.gilt ? 0xb98f3c : 0x15100c, { vary: 0 }); for (const z of be) p.box(0.175, 0.375, z * 0.040, 0.026, 0.026, 0.012, z > 0 ? "f" : "b"); });
    }), p.state.tone = 1;
    return p;
  };
  // Boards along a gable edge from [z0, y0] to the ridge, crossing over it by c and ending in beasts. The gable looks along +x of the pen, its edge at x 0.
  twKit.twaVindskeid = (p, Z, y0, rise, o = {}) => {
    const c = o.cross ?? 0.22, tan = (rise - y0) / Z, h = o.high ?? 0.15;
    p.keep(() => {
      p.use("oak", o.hex || twaTar, { dye: o.dye || 0, vary: 0.1, lv: 4 });
      for (const t of be) p.beam([t > 0 ? 0.03 : 0, y0 - 0.02, t * (Z + 0.02)], [t > 0 ? 0.03 : 0, rise + 0.02 + (o.beast ? 0.03 : c * tan), o.beast ? -t * 0.03 : -t * c], 0.05, h);
      p.set({ lv: 0 }); if (o.beast) for (const t of be) p.at(t > 0 ? 0.03 : 0, rise + 0.03, -t * 0.02, t * Mt, () => p.twaBeast(o.beast, { gilt: o.gilt }));
    });
    return p;
  };
  // The roof of a boat-shaped house: L long, half(x) half as wide as the house at that place. The wall heads lie at y 0, the ridge is highest amidships.
  // cover: ["turf" | "thatch" | "shingle" | "slate" | "board", hex, options]; tan: how steep; sweep: the ends of the ridge rise again by so much; beast: size of the heads on the gables, 0 for plain crossed boards
  twKit.twaKeel = (p, L, half, o = {}) => {
    if (!o.flat) { const l = o.lift ?? 0.075; let R; p.at(0, l, 0, () => R = p.twaKeel(L, half, { ...o, flat: true })); return { ...R, top: R.top + l, end: R.end + l, at: (z, x) => R.at(z, x) + l }; }
    const [stuff, hex, opt] = o.cover || ["shingle", 0x6a5c4c], tan = o.tan ?? 1.15, eave = o.eave ?? 0.2, verge = o.verge ?? 0.16, X = L / 2 + verge, sweep = o.sweep || 0, soft = stuff === "turf" || stuff === "thatch", H = (x) => half(Ie(x, -L / 2, L / 2)), y0 = -eave * tan, S = p.state, old = { ...S };
    const rise = (x) => H(x) * tan + sweep * Math.abs(x / X) ** 3, l = Math.hypot(1, tan), th = o.thick ?? (stuff === "turf" ? 0.15 : 0.17), ox = th * tan / l, oy = th / l, up = soft ? th * l * 0.98 : 0.02, k0 = p.rnd() * 9;
    const wave = (a, b) => Math.sin(a * 2.9 + b * 2.1 + k0) + 0.6 * Math.sin(a * 5.7 - b * 4.3 + k0 * 2) + 0.4 * Math.sin(a * 11.3 + b * 9.1);
    const line = (x) => p.far ? [-1, -0.5, 0, 0.5, 1].map((k) => k * x) : Array.from({ length: 11 }, (_, i) => (i / 5 - 1) * x);
    if (soft) {
      const grass = stuff === "turf", N = p.far ? 3 : 7, nu = p.far ? 8 : Math.max(10, Math.round(L / 0.15));
      const prof = (x) => {
        const h = H(x), Z = h + eave, r = rise(x), a3 = Z + ox * 0.55 - 0.06, b3 = y0 + oy + 0.07 * tan, P = [[h - 0.05, -0.03, 0], [Z - 0.02, y0, 0.2], [Z + ox * 0.35 + 0.035, y0 + oy * 0.30, 0.8], [Z + ox * 0.72 + 0.01, y0 + oy * 0.82, 1]];
        for (let i = 0; i <= N; i++) { const f = i / N, a = a3 * (1 - f); P.push([a, b3 + (r + up - b3) * f - 0.05 * Math.exp(-a * a * 60), 1]); }
        return [...P, ...P.slice(0, -1).reverse().map(([a, b, c]) => [-a, b, c])];
      };
      const K = prof(0).length - 1, mid = prof(0), run = [0]; for (let i = 1; i <= K; i++) run.push(run[i - 1] + Math.hypot(mid[i][0] - mid[i - 1][0], mid[i][1] - mid[i - 1][1]));
      const spot = (x, k, P = prof(x)) => { const [a, b, m] = P[k], q = wave(x * 1.3, a * 1.6) * 0.012 * m, edge = k === 2 || k === K - 2, rag = edge ? (grass ? 0.026 : 0.008) * (Math.sin(x * 17 + k0 + a) + 0.7 * Math.sin(x * 41 + a)) : 0; return [x * (1 + (Math.abs(x) > X - 0.01 ? 0.010 * Math.sin(a * 23 + k0) * m : 0)), b + q * 1.7 - rag * 0.7, a + Math.sign(a) * (q * 0.5 + rag)]; };
      p.use(stuff, hex, { vary: 0, ...opt });
      twaSkin(p, nu, K, (u, v, g) => {
        const k = Math.round(v * K), x = (u * 2 - 1) * X, q = spot(x, k), P = prof(x)[k], under = k < 2 || k > K - 2, top = Math.abs(k - K / 2) < 1.1;
        g.x = q[0], g.y = q[1], g.z = q[2], g.u = grass ? x + 20 : x + 20, g.v = run[k];
        const n = wave(x * 0.85 + 5, P[0] * 1.2);
        g.t = under ? 0.42 : (0.98 + 0.09 * wave(x * 0.9 + 3, P[0] * 1.1)) * (k === 2 || k === K - 2 ? 0.78 : 1) * (top ? 1.08 : 1);
        grass ? (g.k = 0.30 * n + 0.22 + (top ? 0.25 : 0), g.j = under ? 1 : Math.max(0, wave(x * 1.9 + 1, P[0] * 2.3) - 1.15) * 0.8) : (g.k = Math.max(0, -n) * 0.3 + (k === 2 || k === K - 2 ? 0.3 : 0), g.j = 0);
      }, grass ? 0x9d9355 : 0x6e6a4a, grass ? 0x5d4c37 : hex);
      // the cut ends: roots and earth, or the stalks of the straw
      p.use(grass ? "soil" : "thatch", grass ? 0x53422f : twMix(hex, 0x3a2f20, 0.45), { vary: 0 });
      for (const s of be) { const P = prof(s * X), f = p.count, r0 = rise(X); for (let k = 1; k < K; k++) { const [a, b] = P[k], q = spot(s * X, k, P), r = Math.min(H(X) + eave, Math.abs(a)); p.vert(q[0] - s * 0.004, q[1], q[2], s, 0, 0, q[2], q[1]), p.vert(s * (X - 0.004), r0 - r * (r0 - y0) / (H(X) + eave), Math.sign(a) * r, s, 0, 0, q[2], q[1] - 0.15); } for (let k = 0; k + 2 < K; k++) p.face(f + k * 2, f + k * 2 + 2, f + k * 2 + 3), p.face(f + k * 2, f + k * 2 + 3, f + k * 2 + 1); }
      // birch bark looks out below the turf; a log on pegs keeps it from sliding
      const E = line(X);
      if (grass) {
        p.use("board", twaBirch, { ao: 0.85, vary: 0 }); for (const s of be) for (let i = 0; i + 1 < E.length; i++) { const a = H(E[i]) + eave, b = H(E[i + 1]) + eave; p.poly([[E[i], y0 - 0.02, s * (a + 0.045)], [E[i + 1], y0 - 0.02, s * (b + 0.045)], [E[i + 1], y0 + 0.02, s * (b + 0.035)], [E[i], y0 + 0.02, s * (a + 0.035)]], [0, 0, s]); }
        p.use("oak", twaGrey); for (const s of be) for (let i = 0; i + 1 < E.length; i++) p.beam([E[i] - (i ? 0.01 : 0.05), y0 + 0.045, s * (H(E[i]) + eave + 0.10)], [E[i + 1] + (i + 2 < E.length ? 0.01 : 0.05), y0 + 0.045, s * (H(E[i + 1]) + eave + 0.10)], 0.085, 0.085, i === 0 || i + 2 === E.length);
      } else {
        // straw is held on the ridge by crossed sticks
        p.use("oak", twaGrey); const n = p.far ? 5 : Math.round(X * 2 / 0.34); for (let i = 0; i <= n; i++) { const x = -X + 0.10 + (2 * X - 0.2) * i / n, y = rise(x) + up; for (const s of be) p.beam([x + s * 0.02, y - 0.24 * tan + 0.04, s * 0.24], [x + s * 0.02, y + 0.12 * tan + 0.01, -s * 0.12], 0.04, 0.045, !p.far); }
        for (let i = 0; i + 1 < E.length; i++) p.beam([E[i], rise(E[i]) + up + 0.03, 0], [E[i + 1], rise(E[i + 1]) + up + 0.03, 0], 0.06, 0.06, false);
      }
      if (grass && !p.far) {
        const T = [hex, 0x9c9550, 0x5b6a38, 0xb3a45e], tuft = (x, y, z, h, out) => { p.use("turf", T[p.rnd() * 4 | 0], { vary: 0 }), S.tone = 1.05 + 0.4 * p.rnd(); for (let i = 0; i < 3; i++) { const a = p.rnd() * di, c = Math.cos(a) * 0.019, e = Math.sin(a) * 0.019, lx = (p.rnd() - 0.5) * 0.09, lz = out * h * 0.8 + (p.rnd() - 0.5) * 0.07, m = h * (0.7 + 0.5 * p.rnd()) * (out ? 0.35 : 1), f = p.vert(x - c, y, z - e, 0, 1, out * 0.6, 0.1, 0.1); p.vert(x + c, y, z + e, 0, 1, out * 0.6, 0.14, 0.1), p.vert(x + lx, y + m, z + lz, 0, 1, out * 0.6, 0.12, 0.2), p.face(f, f + 1, f + 2); } S.tone = 1; };
        for (const s of be) for (let i = 0, n = Math.round(X * 2 / 0.06); i < n; i++) { const x = -X + 2 * X * (i + p.rnd()) / n; tuft(x, y0 + oy * (0.5 + 0.5 * p.rnd()), s * (H(x) + eave + ox * 0.6 + 0.01), 0.09 + 0.08 * p.rnd(), s); }
        for (let i = 0, n = Math.round(X * H(0) * 4 * 9); i < n; i++) { const x = (p.rnd() * 2 - 1) * (X - 0.04), z = (p.rnd() * 2 - 1) * (H(x) + eave), a3 = H(x) + eave + ox * 0.55 - 0.06, b3 = y0 + oy + 0.07 * tan; tuft(x, b3 + (rise(x) + up - b3) * (1 - Math.abs(z) / a3) - 0.05 * Math.exp(-z * z * 60) + wave(x * 1.3, z * 1.6) * 0.018 - 0.01, z, 0.05 + 0.08 * p.rnd() ** 2, 0); }
      }
    } else {
      const tall = o.tall || 0.17, n = Math.max(3, Math.round((H(0) + eave) * l / tall));
      p.use(stuff, hex, opt);
      for (const s of be) { const sheet = (u, v, q) => { const x = s * (u * 2 - 1) * X, Z = H(x) + eave; q.x = x, q.z = s * (1 - v) * Z, q.y = y0 + (rise(x) - y0) * v, q.w = (u * 2 - 1) * X + 40; }; stuff === "board" ? twaPlanks(p, sheet, (H(0) + eave) * l, 2 * X, o) : p.rows(sheet, n, p.far ? Math.max(12, Math.round(L / 0.22)) : Math.max(10, Math.round(L / 0.3)), { tall, curve: 1, rough: 0.10, open: false }); }
      // the ridge: a plank on edge, cut in teeth in rich houses
      const E = line(X); p.use("oak", o.ridgeHex || twaTar, { dye: o.ridgeDye || 0, lv: 2 });
      for (let i = 0; i + 1 < E.length; i++) p.beam([E[i], rise(E[i]) + 0.05, 0], [E[i + 1], rise(E[i + 1]) + 0.05, 0], p.liv ? 0.17 : 0.09, 0.13, i === 0 || i + 2 === E.length);
      if (o.comb && !p.far) for (let i = 0, m = Math.round(X * 2 / 0.13); i < m; i++) { const x = -X + (i + 0.5) * 2 * X / m; p.box(x, rise(x) + 0.10, 0, 0.055, 0.075, 0.035, "lrfb", 0.02); }
      p.use("oak", twaTar); for (const s of be) for (let i = 0; i + 1 < E.length; i++) p.beam([E[i], y0 - 0.03, s * (H(E[i]) + eave - 0.04)], [E[i + 1], y0 - 0.03, s * (H(E[i + 1]) + eave - 0.04)], 0.05, 0.08, false);
    }
    // boards below
    p.use("board", 0x57483a, { ao: 0.72, vary: 0 }); const E = line(X); for (const s of be) for (let i = 0; i + 1 < E.length; i++) { const a = E[i], b = E[i + 1], u = (x) => [x, y0 - 0.012, s * (H(x) + eave - 0.02)], v = (x) => [x, rise(x) - 0.03, 0]; p.poly([u(a), u(b), v(b), v(a)], [0, -1, s * -0.6]); }
    if (!p.far) { p.use("oak", twaTar); const n = Math.round(L / 0.38); for (const s of be) for (let i = 0; i <= n; i++) { const x = -L / 2 + 0.05 + (L - 0.1) * i / n, z = H(x); p.beam([x, -0.05, s * (z - 0.05)], [x, y0 - 0.045, s * (z + eave - 0.05)], 0.05, 0.06); } }
    if (o.ends !== false) for (const s of be) s !== o.skip && p.at(s * (X + 0.015), 0, 0, s > 0 ? 0 : Math.PI, () => p.twaVindskeid(H(X) + eave + (soft ? ox * 0.5 : 0), y0 + (soft ? oy * 0.35 : -0.02), rise(X) + (soft ? up * 0.55 : 0.03), { cross: o.cross, beast: o.beast, hex: o.bargeHex, dye: o.bargeDye, gilt: o.gilt, high: o.barge ?? (soft ? 0.19 : 0.15) }));
    Object.assign(S, old);
    return { top: rise(0) + up, end: rise(X) + up, X, at: (z, x = 0) => rise(x) + up - Math.abs(z) * tan, half: H, Z: H(0) + eave };
  };
  // A whole boat-shaped house, L long, W wide amidships, its ridge along x. h: the height of the wall; end: how wide at the gables
  // wall: [stuff, hex, options]; kind: "stave" upright planks between posts, "turf" thick sods with a wooden front, "clay" daub between posts, "stone"
  // open: (side) => openings, sides as in p.sides (0 front, 1 right, 2 back, 3 left); rake: leaning posts along the walls; foot: [stuff, hex, height] a plinth; roof: options of twaKeel; gable: [stuff, hex]
  twKit.twaShip = (p, L, W, o = {}) => {
    const w = o.end ?? W * 0.72, h = o.h ?? 1.2, half = (x) => w / 2 + (W - w) / 2 * Math.max(0, 1 - (2 * x / L) ** 2), kind = o.kind || "stave", turf = kind === "turf", wall = o.wall || (turf ? ["turf", 0x67683f, { vary: 0 }] : ["board", 0x7a664b]), post = o.post || twaTar, lean = turf ? 0.16 : 0, foot = o.foot;
    for (const k of [0, 2]) p.at(0, 0, 0, k ? Math.PI : 0, () => {
      const open = o.open?.(k, L) || [], X = twaCuts(L, o.n || 6, open);
      for (let i = 0; i + 1 < X.length; i++) {
        const a = X[i], b = X[i + 1], za = half(a), zb = half(b), len = Math.hypot(b - a, zb - za), q = open.filter((q) => q.x > a && q.x < b).map((q) => ({ ...q, x: (q.x - (a + b) / 2) * len / (b - a) }));
        p.at((a + b) / 2, 0, (za + zb) / 2, Math.atan2(za - zb, b - a), () => {
          p.use(...wall); turf ? twaSods(p, len, h, lean, q, wall) : p.wall(len, h, { open: q });
          if (foot) { p.use(foot[0], foot[1]); const door = q.find((q) => q.y < 0.1), z = turf ? lean : 0; for (const [c, d] of door ? [[-len / 2, door.x - door.w / 2 - 0.08], [door.x + door.w / 2 + 0.08, len / 2]] : [[-len / 2, len / 2]]) d - c > 0.04 && p.box((c + d) / 2, 0, z + 0.02, d - c + 0.02, foot[2] || 0.24, 0.12, "lrft", d - c + 0.02, 0.05); }
          if (!turf) {
            p.use("oak", post); p.box(0, 0, 0.012, len, 0.10, 0.06, "ft"), p.box(0, h - 0.10, 0.012, len + 0.01, 0.10, 0.06, "fu");
            if (o.rail) p.box(0, o.rail, 0.008, len, 0.075, 0.05, q.length ? "" : "ftu");
            o.more?.(k, (a + b) / 2, len, q);
          } else for (const e of q) { p.use("oak", post); for (const s of be) p.box(e.x + s * (e.w / 2 + 0.035), 0, lean * 0.6, 0.09, Math.min(h, e.y + e.h + 0.02), lean + 0.12, "lrf"); p.box(e.x, e.y + e.h, lean * 0.6 - 0.02, e.w + 0.2, Math.max(0.03, Math.min(0.10, h - e.y - e.h)), lean + 0.12, "lrfu"), e.as && e.as !== "none" && p.keep(() => p.at(e.x, e.y, 0.02, () => twKit[e.as](p, e.w, e.h, { ...e, deep: 0.1, frame: false }))); }
        });
        if (!turf && !(i === 0)) { const z = half(a); p.use("oak", post), p.box(a, 0, z + 0.005, 0.11, h, 0.11, "lrf"); if (o.rake && !open.some((q) => Math.abs(q.x - a) < q.w / 2 + 0.16)) p.beam([a, 0, z + 0.40], [a, h * 0.92, z + 0.05], 0.085, 0.085, false), p.far || (p.use("drystone", 0x8d887c), p.box(a, 0, z + 0.42, 0.2, 0.07, 0.18, "lrfbt", 0.14, 0.12)); }
      }
    });
    const R = {};
    for (const s of be) p.at(s * L / 2, 0, 0, s * Mt, () => {
      const open = o.open?.(s > 0 ? 1 : 3, w) || [], G = o.gable || (turf ? ["board", 0x7a664b] : wall), rise = w / 2 * (o.roof?.tan ?? 1.15) + (o.roof?.sweep || 0) * 0.7;
      p.use(...(turf ? G : wall)), p.wall(w, h, { open }), p.use(...G), p.at(0, h, 0, () => p.gable(w, rise));
      if (foot && !turf) p.use(foot[0], foot[1]), p.box(0, 0, 0.02, w + 0.04, foot[2] || 0.24, 0.12, open.some((q) => q.y < 0.1) ? "" : "lrft", w, 0.05);
      p.use("oak", post); for (const t of be) p.box(t * w / 2, 0, 0, 0.15, h, 0.15, "lrfb");
      p.box(0, h - 0.06, 0.02, w, 0.12, 0.08, "ftu"), rise > 0.7 && p.box(0, h + rise * 0.48, 0.02, w * 0.5, 0.09, 0.07, "ftu"), p.box(0, h, 0.02, 0.10, rise - 0.05, 0.06, "lrf");
      if (turf) { p.use(...wall); for (const t of be) p.box(t * (w / 2 + 0.02), 0, 0.06, 0.42, h, 0.12, "lrft", 0.26, 0.10); }
      o.gableMore?.(s > 0 ? 1 : 3, w, rise, h);
    });
    p.at(0, h, 0, () => Object.assign(R, p.twaKeel(L, half, o.roof)));
    return { ...R, h, half, w, ridge: (x) => h + R.at(0, x) };
  };
  // A wall of whole trunks laid flat, w wide and h high. open: as in p.wall. over: how far the ends stand out at the corners; odd: this wall lies half a trunk higher than its neighbours
  twKit.twaLogs = (p, w, h, o = {}) => {
    const n = o.n || Math.max(3, Math.round(h / 0.205)), H = h / n, r = H * 0.57, over = o.over ?? 0.13, open = o.open || [], hex = o.hex || twaPine, m = p.far ? 2 : 4, S = p.state;
    p.keep(() => {
      for (let i = 0; i < n; i++) {
        const y = (i + (o.odd ? 0.5 : 0) + 0.5) * H; if (y - H / 2 > h - 0.01) break;
        let L = [[-w / 2, w / 2]]; for (const q of open) if (y + H * 0.35 > q.y && y - H * 0.35 < q.y + q.h) L = L.flatMap(([a, b]) => [[a, Math.min(b, q.x - q.w / 2)], [Math.max(a, q.x + q.w / 2), b]].filter(([c, d]) => d - c > 0.03));
        p.use("oak", hex, { vary: 0.2, ...o.opt }), p.piece(); const off = p.rnd() * 5, k = r * (0.95 + 0.1 * p.rnd());
        for (const [a, b] of L) p.grid(1, m, (u, v, g) => { const t = (v - 0.5) * Math.PI * (p.far ? 0.78 : 0.94); g.x = a + (b - a) * u, g.y = y + k * Math.sin(t) * 1.02, g.z = k * Math.cos(t) - k * 0.55, g.u = g.x + off, g.v = off + v * k * 3, g.t = 0.72 + 0.28 * Math.sin(Math.PI * (0.15 + v * 0.8)); });
        // the ends beyond the corner
        if (!p.far && over && y < h - H * 0.3) for (const s of be) { p.at(s * w / 2, y, -k * 0.55, s * Mt, () => p.lean(Mt, 0, () => { const e = over * (0.8 + 0.35 * p.rnd()), K = 8; p.turn([[k * 0.92, -0.02], [k * 0.92, e]], K, { cap: false }); const c = S.tone; S.mat = twStuff.board.id, S.tone = c * 1.35, p.poly(Array.from({ length: K }, (_, j) => [Math.sin(j / K * di) * k * 0.92, e, Math.cos(j / K * di) * k * 0.92]), [0, 1, 0]), S.mat = twStuff.oak.id, S.tone = c; })); }
        S.tone = 1;
      }
      if (p.far && over) { p.use("oak", twMix(hex, 0x2a2018, 0.15)); for (const s of be) p.box(s * (w / 2 + over / 2), 0, -r * 0.5, over, h, r * 1.3, "lrf"); }
      for (const q of open) {
        const deep = q.deep ?? 0.12, z = -deep;
        p.use("oak", o.jamb || twMix(hex, 0x2a2018, 0.45)); for (const s of be) p.box(q.x + s * (q.w / 2 + 0.03), q.y - (q.y > 0.1 ? 0.05 : 0), z / 2 + 0.03, 0.11, q.h + 0.08 + (q.y > 0.1 ? 0.05 : 0), deep + 0.12, "lrf"); p.box(q.x, q.y + q.h, z / 2 + 0.035, q.w + 0.24, 0.12, deep + 0.13, "lrftu"), q.y > 0.1 && p.box(q.x, q.y - 0.09, z / 2 + 0.035, q.w + 0.2, 0.09, deep + 0.15, "lrftu");
        q.as && q.as !== "none" && p.keep(() => p.at(q.x, q.y, z, () => twKit[q.as](p, q.w, q.h, { ...q, deep, frame: false, sill: false })));
      }
    });
    return p;
  };
  // Four walls of trunks, notched over each other at the corners. fn(length, side) => openings
  twKit.twaLogRoom = (p, w, d, h, fn = () => [], o = {}) => { p.sides(w, d, (len, k) => p.twaLogs(len, h, { ...o, odd: k % 2, open: fn(len, k) || [] })); return p; };
  // A wall of upright staves between round posts on a sill: w wide, h high. It stands in the board in hand or [stuff, hex] wall
  twKit.twaStaves = (p, w, h, o = {}) => {
    const open = o.open || [], post = o.post || twaTar, n = o.bays ?? Math.max(1, Math.round(w / 0.7));
    p.use(...(o.wall || ["board", 0x6f5a42])), p.wall(w, h, { open });
    p.keep(() => {
      p.use("oak", post), p.box(0, 0, 0.015, w, 0.12, 0.09, open.some((q) => q.y < 0.1) ? "" : "ft"), p.box(0, h - 0.11, 0.015, w, 0.11, 0.09, "fu");
      for (const q of open) if (q.y < 0.1) for (const s of be) { const a = s < 0 ? -w / 2 : q.x + q.w / 2, b = s < 0 ? q.x - q.w / 2 : w / 2; b - a > 0.05 && p.box((a + b) / 2, 0, 0.015, b - a, 0.12, 0.09, "lrft"); }
      for (let i = 0; i <= n; i++) { const x = -w / 2 + w * i / n; if (i && i < n && open.some((q) => Math.abs(q.x - x) < q.w / 2 + 0.07)) continue; if (p.far) p.box(x, 0, 0.0, 0.11, h, 0.11, "lrf"); else p.at(x, 0, 0, () => p.turn([[0.075, 0], [0.066, 0.16], [0.062, h - 0.14], [0.085, h - 0.10], [0.085, h]], 7, { cap: false })); }
      // bent knees under the plate, the bows of a stave church
      if (o.bows && !p.far) for (let i = 0; i < n; i++) { const a = -w / 2 + w * i / n, b = a + w / n, y = h - 0.12; if (open.some((q) => q.x + q.w / 2 > a && q.x - q.w / 2 < b && q.y + q.h > y - 0.2)) continue; for (let j = 0; j < 5; j++) { const t = j / 5 * Math.PI, u = (j + 1) / 5 * Math.PI, c = (a + b) / 2, r = (b - a) / 2 - 0.06, P = (t, e) => [c - (r + e) * Math.cos(t), y - 0.18 + Math.sin(t) * (0.15 + e), 0.035]; p.quad(P(t, 0), P(u, 0), P(u, 0.05), P(t, 0.05)); } }
    });
    return p;
  };
  // A small roof over a smoke hole on a ridge, w long. y: the height of the ridge. In the cover given.
  twKit.twaLouver = (p, y, o = {}) => {
    const w = o.w || 0.62, d = o.d || 0.36, h = o.h || 0.3;
    p.at(0, y - 0.18, 0, () => p.keep(() => {
      p.use("plaster", 0x120f0c, { ao: 0.5 }), p.box(0, 0.12, 0, w - 0.08, h, d - 0.08, "lrfb"), p.use("oak", twaTar); for (const s of be) for (const t of be) p.box(s * w / 2, 0, t * d / 2, 0.07, h + 0.16, 0.07, "lrfb"); p.sides(w, d, (l) => p.box(0, 0.05, 0, l, 0.12, 0.045, "fbt"));
      p.at(0, h + 0.16, 0, () => p.twaKeel(w, () => d / 2, { cover: o.cover || ["board", 0x6f5c47], tan: 0.95, eave: 0.12, verge: 0.12, cross: 0.08, barge: 0.07, tall: 0.14, thick: 0.08 }));
      p.smoke(0, h + 0.5, 0);
    }));
  };
  // A booth of striped cloth over a ridge pole, its boards crossed and carved: w along the ridge, d deep, h high
  twKit.twaBooth = (p, w, d, h, o = {}) => {
    p.keep(() => {
      const S = p.state, n = Math.max(3, Math.round(w / 0.24)) | 1, X = w / 2;
      for (const s of be) for (let i = 0; i < n; i++) { const pale = i % 2; p.use("cloth", pale ? o.pale || 0xd2c6a8 : o.hex || 0xe2dccd, { dye: pale ? 0 : o.dye ?? 1, vary: 0 }); p.grid(1, p.far ? 2 : 4, (u, v, g) => { const x = -X + w * (i + u) / n; S.wave = 0.05 * (1 - v); g.x = s * x, g.y = h * v - 0.07 * Math.sin(v * Math.PI) + 0.06, g.z = s * (d / 2) * (1 - v) + s * 0.012, g.u = x, g.v = v * h; }); }
      S.wave = 0; for (const e of [-1, 1]) { p.use("plaster", 0x17120e, { ao: 0.5, vary: 0 }); if (e < 0 || !o.open) p.use("cloth", 0xb9ad92, { vary: 0 }), p.poly([[e * (X - 0.05), 0.05, d / 2 - 0.03], [e * (X - 0.05), 0.05, -d / 2 + 0.03], [e * (X - 0.05), h - 0.02, 0]], [e, 0, 0]); }
      p.use("oak", o.wood || 0x6d563e); p.beam([-X - 0.06, h + 0.06, 0], [X + 0.06, h + 0.06, 0], 0.05);
      for (const s of be) { for (const t of be) p.beam([s * X, 0, t * (d / 2 + 0.05)], [s * X + t * 0.02, h + 0.16, -t * 0.09], 0.04, 0.10); o.beast && p.at(s * X, h + 0.12, 0, 0, () => { for (const t of be) p.at(t * 0.02, 0, -t * 0.06, t * Mt, () => p.twaBeast(o.beast)); }); p.beam([s * X, 0.05, -d / 2], [s * X, 0.05, d / 2], 0.05); }
    });
  };
  // A clinker-built boat, L long, its bow toward +x. It stands on its keel; high: how far stem and stern rise; beast: a head on the stem
  twKit.twaBoat = (p, L, o = {}) => {
    const b = o.b || L * 0.15, d = o.d || L * 0.10, high = o.high ?? L * 0.13, nu = p.far ? 5 : 12, n = p.far ? 2 : 5, B = (u) => b * Math.pow(Math.max(0, 1 - Math.abs(u * 2 - 1) ** 2.3), 0.75), Y = (u) => d + high * Math.abs(u * 2 - 1) ** 2.6, K = (u) => d * 0.75 * Math.abs(u * 2 - 1) ** 4;
    p.keep(() => {
      const S = p.state, at = (u, v, k) => { const c = Math.sin(v * Mt) ** 0.72; return [(u - 0.5) * L, K(u) + (Y(u) - K(u)) * Math.pow(v, 1.25), B(u) * c * k]; };
      for (const s of be) for (let j = 0; j < n; j++) { p.use("oak", j === n - 1 && o.dye ? 0xe2dccb : o.hex || 0x6a523a, { dye: j === n - 1 ? o.dye || 0 : 0, vary: 0.14 }), p.piece(); p.grid(nu, 1, (u, v, g) => { const f = (j + v) / n, q = at(u, f, 1); g.x = q[0], g.y = q[1], g.z = s * (q[2] + (v ? 0 : 0.012)), g.u = q[0] + j, g.v = f * 0.4; }, { flip: s < 0 }); S.tone = 1; }
      p.use("oak", 0x4e3d2d); for (const s of be) p.grid(nu, p.far ? 1 : 2, (u, v, g) => { const q = at(u, 1 - v * 0.72, 0.93); g.x = q[0], g.y = q[1] - 0.01, g.z = s * q[2], g.u = q[0], g.v = v; }, { flip: s > 0 });
      p.grid(nu, 1, (u, v, g) => { const q = at(u, 0.3, 0.95); g.x = q[0], g.y = q[1], g.z = q[2] * (1 - v * 2), g.u = q[0], g.v = v * 0.3; });
      p.use("oak", 0x574432); for (const s of be) for (let i = 0; i < (p.far ? 1 : 3); i++) { const m = p.far ? 1 : 3, a = 0.5 + s * (0.44 + 0.06 * i / m), c = 0.5 + s * (0.44 + 0.06 * (i + 1) / m); p.beam([(a - 0.5) * L, K(a) + (Y(a) - K(a)) * (i / m) * 0.9, 0], [(c - 0.5) * L * 1.01, K(c) + (Y(c) - K(c)) * ((i + 1) / m) * 1.06, 0], 0.045, 0.07); }
      if (!p.far) { p.use("board", 0x82694c); for (const u of [0.28, 0.5, 0.72]) p.box((u - 0.5) * L, d * 0.72, 0, 0.12, 0.025, B(u) * 1.7, "lrfbt"); p.use("oak", 0x8d7352), p.beam([-L * 0.26, d * 0.86, b * 0.3], [L * 0.24, d * 0.9, b * 0.24], 0.025), p.beam([-L * 0.22, d * 0.86, -b * 0.3], [L * 0.27, d * 0.9, -b * 0.2], 0.025); }
      if (o.beast) p.use("oak", 0x4e3d2d), p.at(L * 0.5, d + high * 0.9, 0, () => p.twaBeast(o.beast)), p.at(-L * 0.5, d + high * 0.9, 0, Math.PI, () => p.twaCurl(o.beast * 0.8));
    });
  };
  // A curl like a tail or a wave, looking along +x
  twKit.twaCurl = (p, s = 1) => { p.piece(), p.scale(s, s, s, () => twaCarve(p, p.far ? [[-0.03, -0.06, 0.05], [0.03, 0.2, 0.04], [0.15, 0.28, 0.03], [0.2, 0.2, 0.01]] : [[-0.03, -0.08, 0.055], [0.0, 0.08, 0.045], [0.03, 0.2, 0.038], [0.09, 0.285, 0.032], [0.165, 0.29, 0.027], [0.205, 0.23, 0.022], [0.17, 0.185, 0.016], [0.13, 0.205, 0.008]], 0.055)), p.state.tone = 1; return p; };
  // Cod drying in the wind on a rack: w wide
  twKit.twaFish = (p, w, o = {}) => p.keep(() => {
    const h = o.h || 1.15, S = p.state; p.use("oak", twaGrey); for (const s of be) p.beam([s * w / 2, 0, -0.28], [s * w / 2, h + 0.08, 0.06], 0.055), p.beam([s * w / 2, 0, 0.28], [s * w / 2, h + 0.08, -0.06], 0.055); for (const [y, z] of [[h, 0], [h * 0.62, 0.13], [h * 0.62, -0.13]]) p.beam([-w / 2 - 0.08, y, z], [w / 2 + 0.08, y, z], 0.04);
    p.use("cloth", 0xb9ac8e, { vary: 0.25 }); const n = Math.round(w / (p.far ? 0.22 : 0.1)); for (const [y, z] of [[h, 0], [h * 0.62, 0.13], [h * 0.62, -0.13]]) for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, l = 0.2 + 0.08 * p.rnd(), e = p.far ? 0.07 : 0.034; p.piece(), p.poly([[x - e * 0.5, y - 0.01, z + 0.02], [x - e, y - l * 0.6, z + 0.028], [x, y - l, z + 0.02], [x + e, y - l * 0.6, z + 0.028], [x + e * 0.5, y - 0.01, z + 0.02]], [0, 0.1, 1]), p.far || p.poly([[x - e * 0.5, y - 0.01, z + 0.018], [x - e, y - l * 0.6, z + 0.026], [x, y - l, z + 0.018], [x + e, y - l * 0.6, z + 0.026], [x + e * 0.5, y - 0.01, z + 0.018]], [0, 0.1, -1]); } S.tone = 1;
  });
  // Hay hung to dry on a fence of poles: w wide
  twKit.twaHesje = (p, w, o = {}) => p.keep(() => {
    const h = o.h || 0.85, n = Math.max(2, Math.round(w / 0.5)); p.use("oak", twaGrey); for (let i = 0; i <= n; i++) p.beam([-w / 2 + w * i / n, 0, 0], [-w / 2 + w * i / n, h + 0.12, 0], 0.045);
    for (const y of p.far ? [0.55, 1] : [0.36, 0.68, 1]) { const t = p.far ? 0.42 : 0.30; p.use("thatch", y === 1 ? 0xb9a968 : 0xa99a5c, { vary: 0 }); for (const s of be) p.grid(p.far ? 3 : 10, 2, (u, v, g) => { const x = (u - 0.5) * w * 1.02, q = 1 - v; g.x = s * x, g.y = h * y + 0.03 - q * h * t - (q ? 0.025 * Math.sin(x * 23 + y * 7) : 0), g.z = s * (0.02 + 0.085 * Math.sqrt(q) + (q === 1 ? 0.02 * Math.sin(x * 31) : 0)), g.u = x, g.v = v * 0.4, g.t = 0.72 + 0.34 * v; }); }
  });
  // A standing stone with a serpent cut into it and painted
  twKit.twaRune = (p, h = 1.1, o = {}) => p.keep(() => {
    const w = h * 0.46, t = 0.14; p.use("rock", 0x8b877e); const P = [[-0.46, 0], [0.48, 0], [0.52, 0.45], [0.36, 0.84], [0.06, 1], [-0.30, 0.90], [-0.50, 0.5]].map(([x, y]) => [x * w, y * h]);
    for (const s of be) p.poly(P.map(([x, y]) => [x * 0.93, y * 0.985, s * t / 2]), [0, 0, s]); for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], e = [b[1] - a[1], a[0] - b[0], 0], c = [a[0] * 0.93, a[1] * 0.985], d = [b[0] * 0.93, b[1] * 0.985]; p.poly([[c[0], c[1], t / 2], [d[0], d[1], t / 2], [d[0], d[1], -t / 2], [c[0], c[1], -t / 2]], e); }
    if (p.far) return; p.use("lacquer", 0x8a3a2a, { vary: 0, dye: o.dye ?? 0.5 }); const C = Array.from({ length: 19 }, (_, i) => { const a = -2.3 + i / 18 * 4.9, r = 0.33 + 0.02 * Math.sin(i * 1.9); return [Math.sin(a) * w * r * 1.08, h * 0.5 + Math.cos(a) * h * r]; }); for (let i = 0; i < 18; i++) for (const e of [0, 0.032]) p.beam([C[i][0] * (1 - e * 3), h * 0.5 + (C[i][1] - h * 0.5) * (1 - e * 2.4), t / 2 + 0.002], [C[i + 1][0] * (1 - e * 3), h * 0.5 + (C[i + 1][1] - h * 0.5) * (1 - e * 2.4), t / 2 + 0.002], 0.011, 0.011, false); p.beam([-w * 0.1, h * 0.36, t / 2 + 0.002], [w * 0.1, h * 0.64, t / 2 + 0.002], 0.016, 0.016, false), p.beam([w * 0.1, h * 0.36, t / 2 + 0.002], [-w * 0.1, h * 0.64, t / 2 + 0.002], 0.016, 0.016, false);
  });
  // Round shields hung side by side along w: small, quiet ones, n of them. y 0 is their middle
  twKit.twaShields = (p, w, n, r = 0.15) => { for (let i = 0; i < n; i++) p.at(n > 1 ? -w / 2 + w * i / (n - 1) : 0, 0, 0, () => p.shield(r * 2, { round: true })); return p; };
  // A field wall or a cairn of loose stones along x: w long, h high
  twKit.twaDry = (p, w, h, t = 0.26, o = {}) => p.keep(() => { p.use("drystone", o.hex || 0x8f8a7e), p.box(0, 0, 0, w, h, t, "lrfb", w - 0.04, t * 0.72); const n = p.far ? 2 : Math.max(2, Math.round(w / 0.24)); for (let i = 0; i < n; i++) p.set({ tone: 0.95 + 0.25 * p.rnd() }), p.box(-w / 2 + (i + 0.5) * w / n, h - 0.02, 0, w / n - (p.far ? 0 : 0.015), 0.06 + 0.04 * p.rnd(), t * 0.82, "lrfbt", w / n * 0.86, t * 0.6); });

  // A ship's vane on a pole h high, gilded and pierced, s its length
  twKit.twaVane = (p, h = 0.6, s = 0.5) => p.keep(() => {
    p.use("oak", twaTar), p.beam([0, 0, 0], [0, h, 0], 0.045, 0.045), p.use("gilt", 0xb48d3e, { vary: 0 });
    const P = [[0.02, 0.06], [0.3, 0.12], [0.62, 0.32], [0.86, 0.62], [0.9, 0.78], [0.02, 0.66]].map(([x, y]) => [x * s, h - s * 0.72 + y * s]);
    for (const e of be) p.poly(P.map(([x, y]) => [x, y, e * 0.012]), [0, 0, e]); if (!p.far) { for (let i = 0; i < 6; i++) { const a = P[i], b = P[(i + 1) % 6]; p.beam([a[0], a[1], 0], [b[0], b[1], 0], 0.03, 0.034); } for (const t of [0.35, 0.55, 0.75]) p.beam([t * s, h - s * (0.52 - t * 0.35), 0], [t * s + 0.01, h - s * (0.68 - t * 0.35), 0], 0.012, 0.012, false); }
    p.at(0.80 * s, h + s * 0.06, 0, () => p.twaBeast(s * 0.5, { t: 0.05 }));
  });
  // The boards round a door of the North, carved with a pair of serpents. Stands on the face of the wall, w and h are those of the opening
  twKit.twaPortal = (p, w, h, o = {}) => p.keep(() => {
    const b = o.board || 0.17, H = h + 0.02; p.use("oak", o.hex || 0x8d6f49, { vary: 0.08 });
    for (const s of be) p.box(s * (w / 2 + b / 2), 0, 0.03, b, H + 0.1, 0.07, "lrfb", b * 0.9), o.curls && p.at(s * (w / 2 + b * 0.55), H + 0.08, 0.03, s > 0 ? 0 : Math.PI, () => p.twaCurl(0.75)); p.box(0, H, 0.03, w + 0.06, 0.16, 0.07, "ftu", w * 0.7);
    if (!p.far) { p.use("oak", 0x5b4530, { vary: 0 }); for (const s of be) for (const e of be) { p.piece(); for (let i = 0, n = 9; i < n; i++) { const f = (t) => [s * (w / 2 + b / 2) + e * b * 0.28 * Math.sin(t * 9.4), 0.06 + t * (H - 0.06), 0.07]; p.beam(f(i / n), f((i + 1) / n), 0.024, 0.02, false); } } }
  });
  // A square tower of staves in steps, as over a stave church: L = [[width, height of wall, depth], ...] from below, each step under its own skirt of shingles.
  // o: cover, wall [stuff, hex], post, tan of the roofs, beast size on the topmost gables or 0 for a plain spire, spire: rise of the last roof, holes: windows in the steps, d: deeper by so much
  twKit.twaSteps = (p, L, o = {}) => {
    const cover = o.cover || ["shingle", 0x544a40, { dye: 0.05 }], wall = o.wall || ["board", 0x5f4d3b], deep = o.d || 0; let y = 0;
    L.forEach(([w, h, d = w + deep], i) => {
      const last = i === L.length - 1; p.at(0, y, 0, () => {
        p.sides(w, d, (l, k) => p.twaStaves(l, h, { wall, post: o.post, bays: Math.max(2, Math.round(l / 0.42)), bows: !!o.bows && !last, open: o.holes === false || p.far && l < 0.7 ? [] : (l > 1.05 ? [-0.25, 0.25] : [0]).map((x) => ({ x: x * l, y: h - 0.42, w: 0.17, h: 0.25, arch: "round", as: "window", deep: 0.05, sill: false })) }));
        if (!last) { const [n, , m = n + deep] = L[i + 1], out = (w - n) / 2 + 0.19, f = out * (o.tan || 1.2); p.use(...cover), p.at(0, h - 0.19 * (o.tan || 1.2) + f, 0, () => p.tkSkirt(n, m, { out, fall: f, style: "rows", lift: 0, curve: 0.12, ridge: ["oak", twaTar], ridgeHigh: 0.05, ridgeWide: 0.07 })); y += h + (w - n) / 2 * (o.tan || 1.2) - 0.06; }
        else p.at(0, h, 0, () => {
          const spire = o.spire ?? w * 1.4;
          if (o.beast) { const R = p.twaKeel(w, () => d / 2, { cover, tan: 1.35, eave: 0.16, verge: 0.13, beast: o.beast, gilt: o.gilt, tall: 0.13, barge: 0.10, comb: true }); p.sides(w, d, (l, k) => { k % 2 && (p.use(...wall), p.at(0, 0, 0, () => p.gable(d, d / 2 * 1.35))); }); o.top && p.at(0, R.top, 0, () => o.top(R)); y += h + R.top; }
          else p.use(...cover), p.roof(w, d, { rise: spire, eave: 0.17, verge: 0.17, hip: 1, sag: 0, flare: 0.12, tall: 0.14, rafters: false, ridge: "board" }), y += h + spire, o.top && p.at(0, spire - 0.05, 0, () => o.top());
        });
      });
    });
    return y;
  };

  // Standing corn along x, len long: hexes [ear, ear, ...], h high. loose: how far apart
  twKit.twaCorn = (p, len, h, hexes, o = {}) => p.keep(() => {
    const S = p.state, n = Math.round(len / ((o.loose || 1) * (p.far ? 0.17 : 0.07))), W = (p.far ? 0.13 : 0.055) * (o.wide || 1);
    p.use("thatch", twMix(hexes[0], 0x4c4020, 0.45), { vary: 0 }), p.box(0, 0, 0, len, h * 0.55, 0.12, "lrfb", len, 0.05);
    for (let k = 0; k < n; k++) for (const s of p.far ? [0] : be) { const x = -len / 2 + (k + 0.5) / n * len, H = h * (0.88 + 0.3 * p.rnd()), z = s * 0.055 + 0.03 * (p.rnd() - 0.5), c = p.pick(hexes), l = (p.rnd() - 0.4) * 0.08; p.at(x, 0, z, p.rnd() * 3, () => { for (let b = 0; b < 2; b++) p.at(0, 0, 0, b * 1.57, () => { p.use("thatch", c, { vary: 0 }), p.grid(1, p.far ? 1 : 2, (u, v, g) => { const w = W * (p.far ? 0.7 + 0.6 * v : v < 0.4 ? 0.55 : v < 0.9 ? 0.9 : 1.2); g.x = (u - 0.5) * 2 * w + l * v * v, g.y = H * v, g.z = l * v * 0.6, g.u = (u - 0.5) * w * 2.2, g.v = v * 0.4, g.t = 0.62 + 0.7 * v, S.wave = v * 0.1; }); }); }); }
    S.wave = 0;
  });

  // ----- Rome -----
  var twaLimeStone = 0xcdc2a8, twaBrick = 0xa9694d, twaClay = 0xb88f6c;
  // A cornice along a wall head, w long: three courses that step out. y 0 is its lower edge, high its height, out how far it stands out. teeth: small blocks below
  twKit.twaCornice = (p, w, high = 0.14, out = 0.12, o = {}) => p.keep(() => {
    p.use("ashlar", o.hex || twaLimeStone); if (p.far) return p.box(0, 0, 0, w + out * 1.6, high, out * 1.6, "lrftu");
    p.box(0, 0, 0, w + out * 0.6, high * 0.4, out * 0.6, "lrfu"), p.box(0, high * 0.4, 0, w + out * 2, high * 0.6, out * 2, "lrftu"); if (o.teeth !== false) { const n = Math.max(2, Math.round(w / 0.16)); for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * w / n, high * 0.12, out * 0.45, 0.06, high * 0.3, out * 0.9, "lrfu"); }
  });
  // A pediment on a front w wide: field, raking cornices, a level one. y 0 is the wall head. field: [stuff, hex, options]
  twKit.twaPediment = (p, w, rise, o = {}) => p.keep(() => {
    const out = o.out ?? 0.13, W = w / 2 + (o.over ?? 0.14), h = o.high || 0.10; p.use(...(o.field || ["plaster", 0xd9ccb0])), p.gable(w, rise * w / 2 / W); p.at(0, -h * 0.6, 0, () => p.twaCornice(w, h, out * 0.8, { hex: o.hex, teeth: o.teeth }));
    p.use("ashlar", o.hex || twaLimeStone); for (const s of be) p.beam([s * W, 0.02, out / 2 - 0.02], [0, rise + 0.05, out / 2 - 0.02], out + 0.05, h);
    if (o.mark && !p.far) p.use("ashlar", twaLimeStone), p.lean(Mt, 0, () => p.at(0, 0, -rise * 0.36, () => p.turn([[rise * 0.20, 0], [rise * 0.20, 0.035], [rise * 0.15, 0.035], [rise * 0.13, 0.015], [0, 0.015]], 14))); if (o.balls) for (const x of [-W, 0, W]) p.at(x, x ? 0.03 : rise + 0.08, out / 2, () => { p.box(0, 0, 0, 0.12, 0.08, 0.12, "lrfbt"), p.at(0, 0.08, 0, () => p.turn([[0.03, 0], [0.07, 0.05], [0.06, 0.12], [0, 0.19]], 7)); });
  });
  // Columns before a wall and the beam on them; the wall stands at z 0, the columns out before it. h: to the top of the beam. n columns. cover: the pent roof of tiles over the walk, fall: its height; false: only the beam
  twKit.twaPortico = (p, w, out, h, o = {}) => p.keep(() => {
    const n = o.n || Math.max(2, Math.round(w / 0.75) + 1), r = o.r || 0.085, st = o.stuff || ["ashlar", 0xd2c8b0], b = 0.2; for (let i = 0; i < n; i++) { const x = -w / 2 + 0.12 + (w - 0.24) * i / (n - 1); if (o.skip?.(x)) continue; p.at(x, 0, out - 0.1, () => { if (o.wood) p.use("oak", o.wood), p.box(0, 0.08, 0, 0.12, h - b - 0.08, 0.12, "lrfb"), p.box(0, h - b - 0.09, 0, 0.32, 0.1, 0.13, "lrfbu"), p.use("ashlar", 0xb5aa92), p.box(0, 0, 0, 0.2, 0.09, 0.2, "lrfbt"); else p.use(...st), p.column(h - b, r, { head: o.head || "plain" }); }); }
    if (o.wood) p.use("oak", o.wood), p.box(0, h - b, out - 0.1, w + 0.06, b * 0.7, 0.13, "lrfbu"); else p.use(...(o.beam || st)), p.box(0, h - b, out - 0.1, w, b, 0.2, "lrfbu"), p.at(0, h - (o.cover === false ? 0.07 : 0.15), out, () => p.twaCornice(w, 0.08, o.cover === false ? 0.05 : 0.03, { teeth: false }));
    if (o.cover !== false) p.use(...(o.cover || ["tile", twaClay, { dye: 0.06 }])), p.at(0, h + (o.fall || 0.34), 0, () => p.tkPent(w, { out: out + 0.1, fall: (o.fall || 0.34) + 0.03, style: o.style || "pan" })); else p.use("board", 0x6b5a45), p.box(0, h - 0.05, out / 2, w, 0.05, out, "tu");
  });
  // Half a round room against a wall, r wide each way from its middle, h high to the eaves, looking along +z, under half a dome. bands: courses of its wall, open: [{ a, y, w, h, ... }] as in p.roundWall, cover
  twKit.twaApse = (p, r, h, o = {}) => p.keep(() => {
    const B = o.bands || [["ashlar", twaLimeStone, h]]; let y = 0, i = 0;
    if (p.far || o.open?.length) p.use(...(o.wall || B[0])), p.roundWall(r, h, { seg: 12, arc: Math.PI, from: -Mt, open: o.open || [] }); else for (; y < h - 0.01; i++) { const b = B[i % B.length], q = Math.min(h - y, b[2]); p.use(b[0], b[1], b[3]), p.at(0, y, 0, () => p.roundWall(r, q, { seg: 12, arc: Math.PI, from: -Mt })), y += q; }
    p.use("ashlar", twaLimeStone), p.at(0, h - 0.08, 0, () => { const m = p.far ? 6 : 12; for (const [a, b, c, d] of [[r, 0, r + 0.09, 0.05], [r + 0.09, 0.05, r + 0.09, 0.11], [r + 0.09, 0.11, r - 0.02, 0.13]]) p.grid(m, 1, (u, v, g) => { const t = (u - 0.5) * Math.PI, R = a + (c - a) * v; g.x = Math.sin(t) * R, g.z = Math.cos(t) * R, g.y = b + (d - b) * v, g.u = t * r, g.v = v * 0.1; }, { round: true }); });
    const c = o.cover || ["tile", twaClay, { dye: 0.06 }], rise = o.rise || r * 0.8, R = r + 0.09; p.use(...c), p.at(0, h + 0.03, 0, () => { const at = (u, v, q) => { const a = (u - 0.5) * Math.PI, e = v * Mt; q.x = Math.sin(a) * Math.cos(e) * R, q.z = Math.cos(a) * Math.cos(e) * R, q.y = Math.sin(e) * rise, q.w = a * R * 0.8 + 40; }; o.plain ? p.grid(p.seg(12), p.seg(7), (u, v, g) => { const q = {}; at(u, v, q), g.x = q.x, g.y = q.y, g.z = q.z, g.u = q.w, g.v = v * R * 1.5; }, { round: true }) : p.rows(at, Math.max(3, Math.round(R * 1.5 / 0.17)), p.seg(12), { tall: 0.17, curve: 1 }); });
  });
  // A barrel vault over a room w long (x) and d deep, seen from outside: tiles or plaster on the round back, a half-round wall at each end with a window of three lights
  twKit.twaVault = (p, w, d, rise, o = {}) => p.keep(() => {
    const e = 0.12, R = d / 2 + e, X = w / 2 + 0.1; p.use(...(o.cover || ["tile", twaClay, { dye: 0.06 }])); for (const s of be) p.rows((u, v, q) => { const a = v * Mt; q.x = s * (u * 2 - 1) * X, q.z = s * Math.cos(a) * R, q.y = Math.sin(a) * rise - 0.02, q.w = q.x * s + 40; }, Math.max(4, Math.round(R * 1.5 / 0.17)), Math.max(3, Math.round(w / 0.35)), { tall: 0.17, curve: 1 });
    p.use("tile", o.ridge || 0x9c7258), p.box(0, rise - 0.03, 0, 2 * X, 0.07, 0.13, "lrfbt", 2 * X, 0.07);
    for (const s of be) p.at(s * w / 2, 0, 0, s * Mt, () => { const n = p.far ? 6 : 12, P = (i, k = 1) => [-Math.cos(i / n * Math.PI) * d / 2 * k, Math.sin(i / n * Math.PI) * rise * k * 0.97, 0]; p.use(...(o.end || ["brick", twaBrick])); if (s === o.blind) return p.poly(Array.from({ length: n + 1 }, (_, i) => P(i)), [0, 0, 1]); const h = 0.62; for (let i = 0; i < n; i++) p.poly([P(i), P(i + 1), P(i + 1, h), P(i, h)].reverse(), [0, 0, 1]); p.use("glass", 0x4d524c, { glow: 0.3 }), p.at(0, 0, -0.07, () => p.poly(Array.from({ length: n + 1 }, (_, i) => P(i, h)), [0, 0, 1])); p.use("ashlar", twaLimeStone); for (const t of be) p.box(t * d * 0.11, 0, -0.03, 0.07, rise * h * 0.86, 0.08, "lrf"); p.box(0, -0.05, 0.02, d, 0.09, 0.1, "ftu"); if (!p.far) for (let i = 0; i < n; i++) p.poly([[...P(i, 1).slice(0, 2), 0.02], [...P(i + 1, 1).slice(0, 2), 0.02], [...P(i + 1, 0.9).slice(0, 2), 0.02], [...P(i, 0.9).slice(0, 2), 0.02]].reverse(), [0, 0, 1]); });
  });
  // Four low wings round an open court, W by D outside and t deep, the walls h high: roofs of tiles that fall outward and inward. fn(length, side): openings of the outer walls. bands of the walls. court(w, d): what stands in the middle
  twKit.twaCourt = (p, W, D, t, h, o = {}) => {
    const rise = o.rise ?? t * 0.3, cover = o.cover || ["tile", twaClay, { dye: 0.06 }], ie = 0.12, e = 0.16, k = rise / (t / 2);
    p.sides(W, D, (l, s) => p.tkWall(l, h, { bands: o.bands, open: o.open?.(l, s) || [] })), p.sides(W, D, (l) => p.at(0, h - 0.17, 0, () => p.twaCornice(l, 0.1, 0.05, { teeth: false })));
    p.keep(() => { for (let s = 0; s < 4; s++) { const L = s % 2 ? D : W, z = (s % 2 ? W : D) / 2; p.at(0, 0, 0, s * Mt + Math.PI, () => { p.use(...(o.inner || ["plaster", 0xd9ccb0])), p.at(0, 0, -(z - t), () => p.tkWall(L - 2 * t, h, { open: o.gate?.(L - 2 * t, s) || [] })); }); } });
    p.keep(() => { p.use(...cover), p.at(0, h + rise, 0, () => p.tkSkirt(W - t, D - t, { out: t / 2 + e, fall: rise + e * k, style: "pan", lift: 0, curve: 0, ridgeHigh: 0.07, ridgeWide: 0.10, seal: false }));
      for (let s = 0; s < 4; s++) { const L = (s % 2 ? D : W) - t, z0 = ((s % 2 ? W : D) - t) / 2, run = t / 2 + ie; p.use(...cover), p.at(0, 0, 0, s * Mt + Math.PI, () => { p.rows((u, v, q) => { const w = L - 2 * run * (1 - v); q.x = (u - 0.5) * w, q.z = -z0 + (1 - v) * run, q.y = h + rise * v - ie * k * (1 - v) + 0.02, q.w = q.x + 40; }, Math.max(2, Math.round(run / 0.17)), Math.max(2, Math.round(L / 0.3)), { tall: 0.17 }); if (!p.far) for (let i = 0, m = Math.round(L / 0.155); i < m; i++) { const x = -L / 2 + (i + 0.5) * L / m, v = Math.max(0, 1 - (L / 2 - Math.abs(x)) / run); if (v > 0.9) continue; // round tiles over the joints, one on the other, up from the court
          const up = rise + ie * k, l = Math.hypot(run, up), ny = run / l, nz = up / l, c = Math.max(1, Math.round((1 - v) * l / 0.24)), tone = p.state.tone;
          for (let j = 0; j < c; j++) { const t0 = v + (1 - v) * j / c - (j ? 0.03 : 0), t1 = v + (1 - v) * (j + 1) / c, dx = (p.rnd() - 0.5) * 0.012; p.state.tone = tone * (0.84 + 0.30 * p.rnd()); p.grid(3, 1, (a, b, g) => { const t = b ? t1 : t0, R = 0.05 * (b ? 0.86 : 1.1), e = (a - 0.5) * Math.PI * 1.02, C = Math.cos(e) * R + 0.022; g.x = x + dx + Math.sin(e) * R, g.y = h + rise * t - ie * k * (1 - t) + ny * C, g.z = -z0 + (1 - t) * run + nz * C, g.u = i + 0.31 + (a - 0.5) * 0.3, g.v = j + 0.1 + b * 0.62; }); } p.state.tone = tone; } }); }
      p.use("tile", o.ridge || 0x9c7258); for (let s = 0; s < 4; s++) { const L = (s % 2 ? D : W) - t, z0 = ((s % 2 ? W : D) - t) / 2; p.at(0, h + rise, z0 * (s < 2 ? 1 : -1), () => 0), p.at(0, 0, 0, s * Mt, () => p.box(0, h + rise - 0.02, z0, L + 0.1, 0.07, 0.12, "lrfbt", L + 0.1, 0.06)); } });
    o.court && o.court(W - 2 * t, D - 2 * t); return { top: h + rise };
  };
  // A round dome of lead or tile with ribs and the cross on it: r wide, rise high
  twKit.twaDome = (p, r, rise, o = {}) => p.keep(() => {
    const lead = o.lead; p.use(...(o.cover || (lead ? ["slate", 0x8f928d, { dye: 0.04 }] : ["tile", twaClay, { dye: 0.06 }]))), p.dome(r, rise, { plain: lead, tall: 0.17 }); const n = o.ribs ?? 12;
    if (n) { p.use(lead ? "slate" : "tile", lead ? 0x7f8380 : 0x9c7258, { vary: 0, dye: 0.03 }); const m = p.far ? 4 : 8; for (let i = 0; i < n; i++) p.at(0, 0, 0, i / n * di, () => { for (let j = 0; j < m; j++) { const a = j / m * Mt * 0.94, b = (j + 1) / m * Mt * 0.94; p.beam([0, Math.sin(a) * rise, Math.cos(a) * r], [0, Math.sin(b) * rise, Math.cos(b) * r], 0.045, 0.05, false); } }); }
    if (o.cross) p.use("iron", 0x7d8385), p.at(0, rise - 0.04, 0, () => p.turn([[r * 0.17, 0], [r * 0.10, 0.10], [0.03, 0.16]], 9)), p.at(0, rise + 0.1, 0, () => p.twaCross(o.cross));
  });
  twKit.twaCross = (p, h = 0.45) => p.keep(() => { p.use("gilt", 0xc09a48), p.at(0, 0, 0, () => p.turn([[0.03, 0], [0.065, 0.05], [0.03, 0.10]], 8)), p.box(0, 0.08, 0, 0.045, h, 0.04, "lrfbt", 0.06), p.box(0, 0.08 + h * 0.56, 0, h * 0.62, 0.05, 0.04, "lrfbtu"); });
  // Jars with two ears, n of them; the big ones for oil stand in the ground
  twKit.twaJars = (p, n = 3, s = 1) => p.keep(() => { for (let i = 0; i < n; i++) p.at((i % 3 - 1) * 0.27 * s + (i > 2 ? 0.13 : 0), 0, i > 2 ? 0.24 * s : 0, p.rnd() * 6, () => { const k = s * (0.85 + 0.3 * p.rnd()); p.use("tile", p.pick([0xb5805f, 0xc09372, 0xa8704f]), { vary: 0, dye: 0 }), p.state.mat = twStuff.plaster.id; p.turn([[0.06 * k, 0], [0.13 * k, 0.14 * k], [0.13 * k, 0.26 * k], [0.055 * k, 0.38 * k], [0.05 * k, 0.44 * k], [0.075 * k, 0.47 * k], [0.04 * k, 0.47 * k]], p.far ? 6 : 10, { cap: false }); if (!p.far) for (const e of be) p.beam([e * 0.05 * k, 0.43 * k, 0], [e * 0.13 * k, 0.40 * k, 0], 0.025), p.beam([e * 0.13 * k, 0.41 * k, 0], [e * 0.125 * k, 0.26 * k, 0], 0.025); }); });
  // Do something with dice of its own, so that what comes after it is the same from near and from afar
  function twaApart(p, fn) { const old = p.rnd; let s = old() * 1e9 | 0; p.rnd = () => { s = Math.imul(s ^ s >>> 15, 2246822519) + 1831565813 | 0; return ((s ^ s >>> 13) >>> 0) / 4294967296; }; try { fn(); } finally { p.rnd = old; } }
  // An olive tree: a twisted grey trunk, a loose crown of silver leaves
  twKit.twaOlive = (p, h = 1.6) => p.keep(() => twaApart(p, () => {
    const k = h / 1.6; p.use("oak", 0x857a68), p.beam([0, 0, 0], [0.07 * k, h * 0.3, 0.03], 0.15 * k), p.beam([0.07 * k, h * 0.28, 0.03], [-0.17 * k, h * 0.6, 0.06], 0.09 * k), p.beam([0.07 * k, h * 0.28, 0.03], [0.26 * k, h * 0.62, -0.07], 0.08 * k), p.beam([0.05 * k, h * 0.28, 0.0], [0.03 * k, h * 0.66, -0.2 * k], 0.07 * k);
    for (const [x, y, z, r, c] of [[-0.24, 0.66, 0.10, 0.27, 0], [0.26, 0.69, 0.08, 0.28, 1], [0.03, 0.83, -0.02, 0.29, 2], [0.05, 0.66, -0.25, 0.25, 0]]) tkLeaves(p, x * k, y * h, z * k, r * k, 0.72, [0x6f7d59, 0x788662, 0x7f8d6a][c], 46, 0.095);
  }));
  // Vines on stakes along x, len long: a thin hedge of leaves, dark grapes under it
  twKit.twaVines = (p, len) => p.keep(() => { const n = Math.max(2, Math.round(len / 0.5)); for (let i = 0; i < n; i++) { const x = -len / 2 + (i + 0.5) * len / n; p.use("oak", 0x8a7a64), p.beam([x, 0, 0], [x + 0.02, 0.62, 0], 0.035), p.beam([x - 0.02, 0, 0.02], [x + 0.03, 0.34, 0.0], 0.05), p.at(x + 0.04 * p.rnd(), 0.42, 0, () => p.scale(1.75, 1, 0.72, () => p.twaCrown(0.15 + 0.03 * p.rnd(), p.pick([0x8aa552, 0x9ab25e, 0x7a9548]), 0.95, 22))); if (!p.far) { p.use("lacquer", 0x5b3a5e, { vary: 0 }); for (const e of be) p.at(x + e * 0.12, 0.2, 0.09, () => p.turn([[0.005, 0], [0.032, 0.05], [0.03, 0.09], [0, 0.11]], 5)); } } p.use("oak", 0x9a8a70), p.beam([-len / 2, 0.56, 0], [len / 2, 0.56, 0], 0.022, 0.022, false); });
  // A smoke pipe of burnt clay standing through a roof, h high, with a hood and holes
  twKit.twaPot = (p, h = 0.4) => p.keep(() => { p.use("tile", 0xa8745a, { vary: 0 }), p.state.mat = twStuff.plaster.id, p.box(0, -0.12, 0, 0.26, h * 0.45 + 0.12, 0.26, "lrfbt", 0.22, 0.22), p.at(0, h * 0.45, 0, () => p.turn([[0.09, 0], [0.075, h * 0.42], [0.11, h * 0.46], [0.10, h * 0.56], [0, h * 0.8]], p.far ? 6 : 10)); if (!p.far) p.use("plaster", 0x2a1c14), p.sides(0.16, 0.16, () => p.box(0, h * 0.72, 0.0, 0.05, h * 0.12, 0.012, "f")); p.smoke(0, h + 0.08, 0); });
  // Still water, dark, without the lead lines that the window glass carries
  twKit.twaWater = (p, w, d) => p.keep(() => { p.use("lacquer", 0x4d6a68, { vary: 0, dye: 0 }), d ? p.box(0, 0, 0, w, 0.01, d, "t") : p.turn([[w, 0], [0, 0.001]], 12); });
  // A bush or a crown of leaves, r wide and flat times as high; leaves: how many stand out of it when seen close
  twKit.twaCrown = (p, r, hex, flat = 1, leaves = Math.round(30 + 60 * r)) => p.keep(() => twaApart(p, () => tkLeaves(p, 0, 0, 0, r, flat, hex, leaves, Math.min(0.10, r * 0.5))));
  // The long shield of a legion, h high and half as wide, bent round the arm: dark leather rim, painted field, a spine and a boss of brass
  twKit.twaOval = (p, h = 0.5) => p.keep(() => {
    const e = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.72), m = p.far ? 1 : 2, W = h * 0.25, H = h * 0.5, z = (x) => 0.05 - 0.6 * x * x / W;
    const face = (k, o) => { const T = Array.from({ length: m * 2 + 1 }, (_, i) => { const c = Math.PI * (i / (m * 2)), x = -e(Math.cos(c)) * W * k, y = H * k * (i === 0 || i === m * 2 ? 0.55 : e(Math.sin(c))); return [x, y]; }); for (let i = 0; i + 1 < T.length; i++) { const [x, y] = T[i], [X, Y] = T[i + 1]; p.quad([x, -y, z(x) + o], [X, -Y, z(X) + o], [X, Y, z(X) + o], [x, y, z(x) + o]); } };
    p.use("lacquer", 0x5d4a38, { dye: 0, vary: 0 }), face(1, 0), p.use("lacquer", 0xb9ad98, { dye: 0.85, vary: 0 }), face(0.86, 0.006); if (p.far) return;
    p.use("oak", 0x6d5742), p.box(0, -H * 0.78, 0.058, h * 0.03, H * 1.56, 0.012, "lrf"), p.use("gilt", 0xa8874a, { vary: 0 }), p.lean(Mt, 0, () => p.at(0, 0.055, 0, () => p.turn([[h * 0.09, 0], [h * 0.06, 0.03], [0, 0.045]], 8)));
  });
  // The square flag of a legion on its cross bar: pole h high, w wide
  twKit.twaVexillum = (p, h = 2.2, w = 0.5) => p.keep(() => { p.use("oak", 0x7d6345), p.beam([0, 0, 0], [0, h, 0], 0.05), p.beam([-w * 0.56, h - 0.14, 0.03], [w * 0.56, h - 0.14, 0.03], 0.035), p.use("gilt", 0xb98f3c), p.at(0, h, 0, () => p.turn([[0.05, 0], [0.02, 0.04], [0.045, 0.09], [0, 0.24]], 6)), p.at(0, h - 0.15, 0.05, () => p.banner(w, w * 1.05, { tail: "square", wind: 0.5 })); });
