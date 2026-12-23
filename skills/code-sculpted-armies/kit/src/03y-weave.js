  // ===== Materials of the men =====
  // Every surface is a tileable square made here at start: a normal (rg), a shade (b) and a mask (a).
  // The squares live in one texture array with full mipmaps, so rings, threads and scratches melt into calm tone with distance.
  var knMat = { linen: 0, wool: 1, leather: 2, mail: 3, steel: 4, brig: 5, wood: 6, skin: 7, hair: 8, coat: 9, kozane: 10, quilt: 11, damask: 12, plume: 13, lames: 14, brass: 16, lacquer: 17, arms: 18, painted: 19, fur: 20, straw: 21, bone: 22, gild: 23 };
  // For each material: layer, tile in centimetres, roughness, metal, bump, sheen of the nap, wrap of the light,
  // width of the pattern in centimetres when it should stay readable from afar (0: it may melt away)
  var knTable = [
    [0, 15, 0.92, 0, 0.7, 0.10, 0.34], [1, 17, 0.96, 0, 0.8, 0.26, 0.38], [2, 17, 0.60, 0, 0.32, 0.04, 0.2], [3, 18, 0.44, 1, 1.35, 0, 0.1, 2.25], [4, 74, 0.36, 1, 0.17, 0, 0.05], [5, 22, 0.88, 0, 1.0, 0.16, 0.3, 7.3],
    [6, 34, 0.72, 0, 0.9, 0.02, 0.2], [7, 40, 0.56, 0, 0.18, 0.05, 0.42], [8, 13, 0.60, 0, 1.0, 0.10, 0.34], [9, 38, 0.50, 0, 0.30, 0.10, 0.28], [10, 11, 0.46, 0, 1.25, 0.05, 0.22, 5.5], [11, 19, 0.93, 0, 1.5, 0.12, 0.36, 4.75],
    [12, 34, 0.60, 0, 0.6, 0.22, 0.3], [13, 15, 0.80, 0, 1.0, 0.35, 0.45], [14, 12, 0.36, 1, 1.3, 0, 0.08, 6], [15, 64, 0.9, 0, 0, 0, 0.3], [4, 48, 0.36, 1, 0.20, 0, 0.08], [4, 54, 0.22, 0, 0.35, 0, 0.12], [1, 15, 0.92, 0, 0.7, 0.16, 0.34],
    [6, 40, 0.58, 0, 0.6, 0.02, 0.16], [8, 21, 0.85, 0, 1.6, 0.30, 0.42], [13, 9, 0.80, 0, 0.9, 0.06, 0.3], [7, 30, 0.5, 0, 0.4, 0.05, 0.3], [4, 30, 0.38, 1, 0.8, 0, 0.08],
  ];
  function knNoise(seed) {
    // Tileable value noise: n(x, y, period) with x and y in 0..1.
    const T = new Float32Array(4096);
    let s = seed >>> 0;
    for (let i = 0; i < 4096; i++) s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x9e3779b9 >>> 0, T[i] = ((s ^ (s >>> 13)) >>> 0) / 4294967296;
    const at = (x, y, p, q) => T[((x % p + p) % p + ((y % q + q) % q) * 61 + p * 7) & 4095];
    return (x, y, p, q = p) => {
      x *= p, y *= q;
      const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
      return (at(i, j, p, q) * (1 - u) + at(i + 1, j, p, q) * u) * (1 - v) + (at(i, j + 1, p, q) * (1 - u) + at(i + 1, j + 1, p, q) * u) * v;
    };
  }
  function knWeaves() {
    const S = 256, L = 16, data = new Uint8Array(S * S * 4 * L), n = knNoise(77), H = new Float32Array(S * S), B = new Float32Array(S * S), A = new Float32Array(S * S), PI = Math.PI;
    const fract = (x) => x - Math.floor(x), clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, step = (a, b, x) => (x = clamp((x - a) / (b - a)), x * x * (3 - 2 * x));
    const fbm = (x, y, p, q = p) => n(x, y, p, q) * 0.55 + n(x, y, p * 2, q * 2) * 0.28 + n(x, y, p * 4, q * 4) * 0.17;
    // Each maker returns height, shade and mask at x, y in 0..1. bump is the steepness of the height.
    const make = [
      // 0 linen: a fine plain weave whose threads are never the same, thick here, thin there, and washed soft
      [1.5, (x, y) => { const w = (n(x, y, 7) - 0.5) * 0.05, u = (x + w) * 46, v = (y - w) * 46, over = (Math.floor(u) + Math.floor(v)) & 1, a = Math.sin(fract(u) * PI), b = Math.sin(fract(v) * PI), slub = n(x, y, 5, 92) * 0.5 + n(x, y, 92, 5) * 0.5, soft = step(0.30, 0.75, fbm(x + 0.6, y + 0.2, 6)); return [(over ? a * 0.6 + b * 0.4 : b * 0.6 + a * 0.4) * (0.25 + 0.5 * soft) + slub * 0.55, 0.80 + 0.07 * (a * b - 0.4) * soft + 0.20 * (slub - 0.5) + 0.10 * (fbm(x, y, 6) - 0.5), fbm(x, y, 5)]; }],
      // 1 wool: a twill nearly lost under a felted nap
      [1.6, (x, y) => { const d = fract(x * 40 + y * 40 + (n(x, y, 9) - 0.5) * 0.9), f = fbm(x, y, 46), t = Math.sin(d * PI), nap = step(0.35, 0.72, fbm(x + 0.3, y, 7)); return [t * 0.22 * nap + f * 0.9, 0.79 + 0.04 * t * nap + 0.26 * (fbm(x, y, 7) - 0.5) + 0.12 * (f - 0.5), fbm(x, y, 6)]; }],
      // 2 leather: grain cells and creases
      [2.6, (x, y) => { const c = Math.abs(n(x, y, 34) - 0.5) * 2, k = Math.abs(fbm(x, y, 6, 5) - 0.5) * 2, w = step(0, 0.16, k); return [step(0, 0.5, c) * 0.5 + w * 0.5, 0.66 + 0.16 * w + 0.12 * step(0, 0.6, c) + 0.26 * (fbm(x, y, 4) - 0.45), fbm(x, y, 9)]; }],
      // 3 mail: every ring hangs through two above and two below; between them it is dark. Mask is the rivet.
      [3.6, (x, y) => {
        const N = 8, u = x * N, v = y * N * 2, j0 = Math.floor(v); let h = 0, rivet = 0;
        for (let j = j0 - 1; j <= j0 + 2; j++) for (let i = -1; i <= 1; i++) {
          const c = Math.floor(u) + i + ((j % 2 + 2) % 2 ? 0.5 : 0) + 0.5, du = u - c, dv = (v - j - 0.5) / 2, r = Math.hypot(du, dv * 1.06), ring = Math.exp(-(((r - 0.46) / 0.105) ** 2));
          // the lower half of a ring lies over its neighbours, the upper half under them
          const z = ring * (0.72 - 0.5 * dv + ((j % 2 + 2) % 2 ? du : -du) * 0.12); z > h && (h = z, rivet = step(0.12, 0.04, Math.hypot(du, dv + 0.46)));
        }
        return [h, 0.10 + 0.86 * step(0.16, 0.66, h) + 0.16 * (fbm(x, y, 5) - 0.5), Math.max(rivet * 0.4, step(0.55, 0.8, fbm(x + 0.31, y, 6)))];
      }],
      // 4 plate: planished dents, long scratches, stains
      [1.1, (x, y) => { const d = n(x, y, 13) * 0.6 + n(x, y, 23) * 0.4, s1 = step(0.80, 0.97, n(x + y * 0.25, y, 7, 150)), s2 = step(0.84, 0.98, n(x, y + x * 0.5, 170, 9)); return [d * 1.3 - s1 * 0.16 - s2 * 0.12, 0.86 + 0.12 * (d - 0.5) - 0.13 * (s1 + s2) + 0.16 * (fbm(x, y, 5) - 0.5), step(0.50, 0.78, fbm(x + 0.31, y, 6))]; }],
      // 5 brigandine: cloth over small hidden plates, laid like bricks, each held by three gilt rivets. Mask is the rivet.
      [2.6, (x, y) => {
        const v = y * 4, row = Math.floor(v), u = x * 3 + (row & 1) * 0.5, du = fract(u) - 0.5, dv = fract(v) - 0.5; let r = 9;
        for (const o of [-0.27, 0, 0.27]) r = Math.min(r, Math.hypot((du - o) * 7.3, (dv - 0.20) * 5.5));
        const head = 1 - step(0.52, 0.92, r), down = Math.exp(-(((0.5 - Math.abs(dv)) / 0.09) ** 2)), side = Math.exp(-(((0.5 - Math.abs(du)) / 0.05) ** 2)), seam = Math.max(down, side * 0.7), w = Math.sin(fract((x + y) * 24) * PI), worn = step(0.56, 0.74, fbm(x + 0.2, y, 9));
        return [head * 0.75 - seam * 0.20 + w * 0.08 + 0.10 * (0.5 - dv), 0.80 - 0.15 * seam - 0.16 * step(0.6, 0.2, Math.abs(r - 1.1)) + 0.10 * worn + 0.12 * (fbm(x, y, 8) - 0.5) + 0.05 * w, head];
      }],
      // 6 wood: grain along y, with knots of darker growth
      [1.7, (x, y) => { const warp = n(x, y, 4, 2) * 0.35 + n(x, y, 8, 3) * 0.12, g = Math.sin((x + warp * 0.16) * 2 * PI * 11) * 0.5 + 0.5, f = n(x, y, 90, 5); return [g * 0.4 + f * 0.6, 0.66 + 0.20 * g + 0.24 * (f - 0.5) + 0.18 * (n(x, y, 5, 2) - 0.5), n(x, y, 24, 7)]; }],
      // 7 skin
      [0.7, (x, y) => { const p = n(x, y, 70), m = fbm(x, y, 6); return [p, 0.90 + 0.12 * (m - 0.5) + 0.05 * (p - 0.5), m]; }],
      // 8 hair and fur: locks along y
      [3.2, (x, y) => { const w = n(x, y, 7, 4) * 0.16, a = n(x + w, y, 46, 4), b = n(x + w * 0.6, y, 90, 7), lock = n(x + w, y, 11, 3); return [a * 0.6 + b * 0.25 + lock * 0.6, 0.42 + 0.42 * a + 0.12 * b + 0.30 * (lock - 0.3), n(x, y, 8, 5)]; }],
      // 9 the coat of a horse: short hair, soft dapples
      [1.0, (x, y) => {
        // A dapple is a pale, uneven round that melts into the darker coat; some are strong, some hardly there
        const a = n(x + n(x, y, 5) * 0.05, y, 130, 20), m = fbm(x, y, 5), N = 6, luck = (i, j, k) => { const h = Math.sin(((i % N + N) % N) * 127.1 + ((j % N + N) % N) * 311.7 + k * 74.7) * 43758.5453; return h - Math.floor(h); }, X = (x + 0.02 * n(x, y, 11)) * N, Y = (y + 0.02 * n(y, x, 11)) * N; let f = 9, g = 9;
        for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = Math.floor(X) + i, q = Math.floor(Y) + j, r = 0.75 + 0.8 * luck(p, q, 1), d = Math.hypot(p + 0.05 + 0.9 * luck(p, q, 2) - X, q + 0.05 + 0.9 * luck(p, q, 3) - Y) * r; d < f ? (g = f, f = d) : d < g && (g = d); }
        return [a * 0.7 + m * 0.4, 0.80 + 0.12 * (a - 0.5) + 0.26 * (m - 0.5), 0.45 + 0.42 * (step(0.62, 0.10, f) * step(-0.05, 0.35, g - f) * (0.5 + 0.9 * n(x, y, 9)) - 0.36) * (0.45 + 0.55 * step(0.25, 0.6, n(x, y, 4)))];
      }],
      // 10 laced scales: rows of small lacquered plates under upright cords. Mask is the cord.
      [2.8, (x, y) => {
        const v = y * 2, q = fract(v), u = x * 6, cu = fract(u) - 0.5, cord = step(0.40, 0.26, Math.abs(cu)) * step(0.10, 0.17, q) * step(1.0, 0.93, q), plait = Math.sin((y * 30 + Math.abs(cu) * 1.6) * 2 * PI) * 0.5 + 0.5, lip = step(0.16, 0.04, q);
        const h = 0.55 * (1 - q) + cord * (0.42 + 0.14 * plait) + lip * 0.15;
        return [h, (cord ? 0.62 + 0.20 * plait + 0.16 * (1 - Math.abs(cu) * 2) : 0.50 + 0.30 * lip) * (0.70 + 0.34 * step(0.98, 0.70, q)) + 0.12 * (fbm(x, y, 7) - 0.5), cord];
      }],
      // 11 quilting: stuffed channels, sewn by hand. They wander, no two are as wide, and every span a knot pulls them in
      [1.9, (x, y) => {
        const q = x * 4 + 0.13 * Math.sin(2 * PI * (y + 0.2)) + 0.30 * (n(x, y, 4, 3) - 0.5), col = Math.floor(q), u = fract(q) - 0.5, h = Math.pow(Math.max(0, Math.cos(u * PI)), 0.6), knot = Math.pow(0.5 + 0.5 * Math.cos(2 * PI * (y * 3 + (((col + (u > 0 ? 1 : 0)) % 2 + 2) % 2) * 0.5)), 3), t = Math.pow(Math.abs(Math.sin(y * PI * 30)), 0.5), w = n(x, y, 12, 26), line = step(0.42, 0, h);
        const slack = 0.62 + 0.38 * knot, worn = step(0.58, 0.76, fbm(x + 0.4, y + 0.1, 6)), weave = Math.sin(x * PI * 60) * Math.sin(y * PI * 60);
        return [1 - (1 - h) * slack * 1.15 + 0.16 * w + 0.05 * weave, 0.88 - 0.36 * line * slack + 0.12 * (w - 0.5) + 0.20 * (fbm(x, y, 5) - 0.5) + 0.10 * worn - 0.10 * line * t, fbm(x, y, 6)];
      }],
      // 12 figured silk: a pomegranate net. Mask is the raised thread.
      [0.9, (x, y) => { const u = x * 2, v = y * 2, a = fract(u + (Math.floor(v) & 1) * 0.5) - 0.5, b = fract(v) - 0.5, net = Math.abs(Math.abs(a) * 1.15 + Math.abs(b) - 0.5), leaf = Math.hypot(a * 2.6, b * 1.7), pet = Math.cos(Math.atan2(b, a) * 6) * 0.08, m = Math.max(1 - step(0.02, 0.05, net), leaf < 0.40 + pet && leaf > 0.17 ? 1 : leaf < 0.09 ? 1 : 0), w = Math.sin(fract((x - y) * 46) * PI); return [m * 0.5 + w * 0.14, 0.82 + 0.06 * w + 0.14 * (fbm(x, y, 6) - 0.5), m]; }],
      // 13 plume and straw: fine barbs off a quill
      [2.4, (x, y) => { const k = fract((y + Math.abs(x - 0.5) * 0.5) * 22), a = Math.sin(k * PI), b = n(x, y, 30, 40); return [a * 0.7 + b * 0.4, 0.62 + 0.26 * a + 0.16 * (b - 0.5) + 0.12 * (n(x, y, 5) - 0.5), b]; }],
      // 14 small metal lames laced edge to edge
      [2.6, (x, y) => { const v = y * 2, row = Math.floor(v), q = fract(v), u = x * 5 + (row & 1) * 0.5, cu = fract(u), e = step(0, 0.13, cu), top = step(0, 0.10, q), dot = Math.min(Math.hypot((cu - 0.5) * 3, (q - 0.24) * 4.4), Math.hypot((cu - 0.5) * 3, (q - 0.8) * 4.4)), hole = 1 - step(0.18, 0.34, dot); return [e * 0.35 + (1 - cu) * 0.35 + (1 - q) * 0.55 + top * 0.1 - hole * 0.3, 0.58 + 0.36 * e * top - 0.28 * hole + 0.12 * (fbm(x, y, 5) - 0.5), hole]; }],
      // 15 the big slow blotch every man shares: folds, sun, sweat, dust
      [0, (x, y) => [0, fbm(x, y, 5), fbm(x + 0.37, y + 0.21, 11)]],
    ];
    for (let l = 0; l < L; l++) {
      const [bump, f] = make[l], o = l * S * S * 4;
      for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) { const r = f(x / S, y / S); H[i] = r[0], B[i] = r[1], A[i] = r[2]; }
      for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
        const dx = (H[y * S + (x + 1 & 255)] - H[y * S + (x - 1 & 255)]) * bump * 1.6, dy = (H[(y + 1 & 255) * S + x] - H[(y - 1 & 255) * S + x]) * bump * 1.6, k = 1 / Math.sqrt(1 + dx * dx + dy * dy), p = o + i * 4;
        data[p] = 127.5 - dx * k * 127.5, data[p + 1] = 127.5 - dy * k * 127.5, data[p + 2] = clamp(B[i]) * 255, data[p + 3] = clamp(A[i]) * 255;
      }
    }
    const t = new Dc(data, S, S, L);
    return t.wrapS = t.wrapT = Io, t.magFilter = Ji, t.minFilter = Ss, t.generateMipmaps = true, t.anisotropy = 4, t.needsUpdate = true, t;
  }

  // ----- Heraldry. Red channel: gold leaf, green: ivory, blue: the dark tincture. The field itself is the army's dye. -----
  // Four pictures per realm: shield, tabard, banner, border.
  var knArmsRow = { vale: 0, fjord: 1, dune: 2, jade: 3, japan: 4, france: 5, spain: 6, rome: 7 };
  // The eagle of Rome, in halves: wing and thunderbolt are drawn twice, the body once. The crest in the panels uses it too (04xr-rome)
  var knEagle = {
    wing: [[2.6, 3.4], [4.6, 6.6], [6.0, 11.2], [8.6, 14.2], [8.8, 11.0], [11.4, 12.8], [11.0, 9.2], [13.6, 9.8], [12.4, 6.4], [14.6, 6.0], [12.4, 3.4], [13.8, 2.0], [10.8, 0.8], [11.2, -1.4], [7.6, -0.8], [4.6, -1.4], [2.2, -3.0], [0, -1]],
    body: [[-1.7, 4], [-1.8, 7.4], [-4.4, 7.7], [-6.0, 6.7], [-4.4, 9.5], [-1.4, 10.6], [1.2, 9.4], [2.0, 6.8], [2.6, 3.4], [3.4, -1.6], [2.0, -5.4], [4.8, -12.6], [2.2, -11.6], [0, -13.8], [-2.2, -11.6], [-4.8, -12.6], [-2.0, -5.4], [-3.4, -1.6], [-2.6, 3.4]],
    bolt: [[2.2, -5.0], [6.2, -4.0], [5.8, -5.6], [9.8, -4.6], [9.0, -3.0], [13.6, -6.0], [9.6, -9.0], [9.6, -7.4], [6.4, -8.0], [6.6, -6.6], [2.4, -7.2]],
  };
  function knHeraldry() {
    const C = 256, W = C * 8, Hh = C * 8, [canvas, g] = vf(W, Hh);
    g.fillStyle = "#000", g.fillRect(0, 0, W, Hh);
    const GOLD = "#f00", IVORY = "#0f0", DARK = "#00f", FIELD = "#000";
    const cell = (i, j, draw) => { g.save(), g.beginPath(), g.rect(i * C, j * C, C, C), g.clip(), g.translate(i * C + C / 2, j * C + C / 2), draw(), g.restore(); };
    // While halo is set, shapes only lay down a dark rim: the shadow line that lifts a badge off its cloth
    let halo = 0, haloInk = DARK;
    const poly = (p, c, s = 1, x = 0, y = 0, turn = 0) => { g.save(), g.translate(x, y), g.rotate(turn), g.fillStyle = c, g.beginPath(), p.forEach(([a, b], i) => i ? g.lineTo(a * s, -b * s) : g.moveTo(a * s, -b * s)), g.closePath(), halo ? (g.strokeStyle = haloInk, g.lineWidth = halo * 2, g.lineJoin = "round", g.stroke()) : g.fill(), g.restore(); };
    const box = (c, x, y, w, h) => { g.fillStyle = c, g.fillRect(x, y, w, h); }, disc = (c, x, y, r) => { g.fillStyle = halo ? haloInk : c, g.beginPath(), g.arc(x, y, r + halo, 0, 7), g.fill(); }, ring = (c, x, y, r, w) => { g.strokeStyle = halo ? haloInk : c, g.lineWidth = w + 2 * halo, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(); }, line = (c, w, ...p) => { g.strokeStyle = c, g.lineWidth = w, g.lineCap = "round", g.beginPath(), p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)), g.stroke(); };
    const H = C / 2;
    const star = (n, r, q) => Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, k = i % 2 ? q : r; return [Math.sin(a) * k, Math.cos(a) * k]; });
    const badge = {
      // The sun of the Vale: sixteen points round a white lozenge
      vale(s, x = 0, y = 0) { poly(Array.from({ length: 32 }, (_, i) => { const a = i * Math.PI / 16, k = i % 2 ? 7.4 : i % 4 ? 11.6 : 14.4; return [Math.sin(a) * k, Math.cos(a) * k]; }), GOLD, s, x, y), halo || (ring(DARK, x, y, 6.3 * s, 0.8 * s), poly([[0, 4.2], [3.4, 0], [0, -4.2], [-3.4, 0]], IVORY, s, x, y)); },
      fjord(s, x = 0, y = 0) { poly(rT, IVORY, s, x, y), poly([[0, 9], [3, 5], [0, 2], [-3, 5]], DARK, s, x, y), poly([[0, -3], [4, -8], [0, -13], [-4, -8]], GOLD, s, x, y); },
      dune(s, x = 0, y = 0) { poly(m3, GOLD, s, x, y), poly([[4, 8], [6, 4], [10, 2], [6, 0], [4, -4], [2, 0], [-2, 2], [2, 4]], IVORY, s, x, y); },
      jade(s, x = 0, y = 0) { poly(A3, GOLD, s, x, y), poly([[0, 6], [3, 0], [0, -6], [-3, 0]], IVORY, s, x, y); },
      // Three stars under one bar in a ring, after the three-stone crest of the original
      japan(s, x = 0, y = 0) { ring(IVORY, x, y, 13.2 * s, 1.7 * s), disc(IVORY, x, y - 5.6 * s, 4.7 * s), disc(IVORY, x - 5.4 * s, y + 3.6 * s, 4.7 * s), disc(IVORY, x + 5.4 * s, y + 3.6 * s, 4.7 * s); },
      // The white lily: three petals through a band of gold, three roots below it
      france(s, x = 0, y = 0) {
        poly([[0, 16.4], [2.6, 12], [4.1, 7.4], [3.7, 3], [2, -1.4], [-2, -1.4], [-3.7, 3], [-4.1, 7.4], [-2.6, 12]], IVORY, s, x, y);
        for (const k of xe) poly([[k * 2.6, -1.4], [k * 4.6, 3.4], [k * 7, 7.4], [k * 10.2, 8.8], [k * 13.2, 7.2], [k * 14.2, 3.8], [k * 13, 0.6], [k * 10.4, -0.6], [k * 9.4, 1.2], [k * 10.4, 3.2], [k * 9, 4.2], [k * 7.4, 2], [k * 6.2, -1.4]], IVORY, s, x, y), poly([[k * 2.6, -4.2], [k * 6, -4.2], [k * 7.4, -7.4], [k * 9.6, -8.8], [k * 7.6, -11.4], [k * 4.6, -9.4]], IVORY, s, x, y);
        poly([[-2.1, -4.2], [2.1, -4.2], [3, -9], [0, -14.6], [-3, -9]], IVORY, s, x, y), poly([[-7.6, -1.2], [7.6, -1.2], [7.6, -4.6], [-7.6, -4.6]], GOLD, s, x, y);
      },
      spain(s, x = 0, y = 0) { poly(g3, GOLD, s, x, y); for (const r of xe) poly([[-1, -2], [-1, 2], [1, 2], [1, -2]], DARK, s, x + r * 7 * s, y); },
      // The eagle of the legions: wings raised, head turned, thunderbolt in his claws
      rome(s, x = 0, y = 0) { for (const k of xe) poly(knEagle.wing.map(([a, b]) => [a * k, b]), IVORY, s, x, y), poly(knEagle.bolt.map(([a, b]) => [a * k, b]), GOLD, s, x, y); poly(knEagle.body, IVORY, s, x, y); },
    };
    const crest = (name, s, x = 0, y = 0, rim = 3) => { halo = rim, badge[name](s, x, y), halo = 0, badge[name](s, x, y); };
    // On shields a thin ivory line stands round the badge, so it reads from afar
    const bright = (name, s, x = 0, y = 0, rim = 5) => { haloInk = IVORY, halo = rim, badge[name](s, x, y), haloInk = DARK, crest(name, s, x, y, 1.6); };
    // The small figure woven into the ground between the badges
    const cross = [[-1.6, 9], [1.6, 9], [1.6, 1.6], [7, 1.6], [7, -1.6], [1.6, -1.6], [1.6, -9], [-1.6, -9], [-1.6, -1.6], [-7, -1.6], [-7, 1.6], [-1.6, 1.6]];
    // A laurel wreath round a dark ground: two rows of leaves that meet above
    const wreath = (r) => { ring(DARK, 0, 0, r + 1, 22), ring(IVORY, 0, 0, r + 13, 3); for (const k of xe) for (let i = 0; i < 13; i++) { const a = Math.PI - 0.14 - i * 0.232; for (const q of [-1, 1]) poly([[0, 0], [4.6, 6], [3.4, 13], [0, 18], [-3.4, 13], [-4.6, 6]], IVORY, 0.86, k * Math.sin(a) * r, -Math.cos(a) * r, k * (a - Math.PI / 2) + q * 0.55); } };
    const field = {
      vale() { for (const x of [-64, 64]) box(DARK, x - 13, -H, 26, C); },
      fjord() { g.fillStyle = IVORY; for (const k of [0, 1]) g.beginPath(), g.moveTo(0, 0), g.arc(0, 0, C, k * Math.PI + 0.12, k * Math.PI + Math.PI / 2 - 0.12), g.fill(); },
      dune() { box(IVORY, -H, 40, C, 26), box(IVORY, -H, -66, C, 26); }, jade() { ring(DARK, 0, 0, 96, 18), ring(GOLD, 0, 0, 108, 5); }, japan() { box(DARK, -H, 78, C, 60); },
      france() { box(GOLD, -H, -H, C, 7); }, spain() { box(IVORY, -H, -H, H, H), box(IVORY, 0, 0, H, H); }, rome() { wreath(98); },
    };
    // Dune and Spain keep more than the common border in their cell of borders: see knSouth.lanes in 04xr-dune.js.
    // Tall letters without words: uprights on a line, some with a hook or an eye
    const script = (c, x0, x1, y, h, seed = 3) => { const r = knNoise(seed); box(c, x0, y + h * 0.30, x1 - x0, h * 0.14); for (let x = x0 + 4, i = 0; x < x1 - 6; i++) { const a = r(i * 0.137, 0.3, 64), t = h * (a > 0.5 ? 0.86 : 0.52), w = h * 0.13; box(c, x, y + h * 0.40 - t, w, t), i % 3 === 1 && box(c, x - w * 0.9, y + h * 0.40 - t, w * 2.2, h * 0.11), i % 4 === 2 && ring(c, x + w * 2.4, y + h * 0.13, h * 0.15, h * 0.10), x += w * (i % 4 === 2 ? 5.0 : 2.4 + 1.2 * a); } };
    // The flowered cross of the orders of Spain
    const flory = (c, s, x, y) => { for (let k = 0; k < 4; k++) poly([[-1.5, 0], [-1.5, 7], [-5.6, 7.4], [-6.4, 9.8], [-3.8, 9.2], [-2.4, 10.4], [0, 14], [2.4, 10.4], [3.8, 9.2], [6.4, 9.8], [5.6, 7.4], [1.5, 7], [1.5, 0]], c, s, x, y, k * Math.PI / 2); };
    const south = {
      dune: {
        // A round shield: gold rim, a ring of letters, the crescent in the middle
        0() { disc(DARK, 0, 0, 126), disc(FIELD, 0, 0, 116), ring(GOLD, 0, 0, 113, 7), ring(IVORY, 0, 0, 92, 25), ring(GOLD, 0, 0, 74, 5); const r = knNoise(5); for (let i = 0; i < 44; i++) { const a = i / 44 * 2 * Math.PI, t = r(i * 0.171, 0.4, 64) > 0.5 ? 20 : 12; g.save(), g.rotate(a), box(DARK, -3, 81, 6, t), i % 3 === 0 && box(DARK, -3, 81 + t - 5, 11, 5), i % 4 === 1 && box(DARK, -8, 86, 9, 4), g.restore(); } ring(DARK, 0, 0, 81.5, 3.4), bright("dune", 4.1, 0, 0, 3); },
        // A tall shield: stripes at the foot, letters across, the crescent above
        1() { box(IVORY, -H, 22, C, 44), script(DARK, -H, H, 44, 38, 9), box(GOLD, -H, 14, C, 6), box(GOLD, -H, 68, C, 6); for (const x of [-64, 0, 64]) box(DARK, x - 12, 78, 24, 60); box(GOLD, -H, -H, C, 7), bright("dune", 5.4, 0, -50, 4); },
      },
      spain: {
        // Castles on the dye, the cross of the order on the pale quarters
        0() { box(IVORY, -H, -H, H, H), box(IVORY, 0, 0, H, H), box(DARK, -3, -H, 6, C), box(DARK, -H, -3, C, 6), crest("spain", 4.3, 62, -60), crest("spain", 4.3, -62, 62), flory(FIELD, 4.0, -62, -60), flory(FIELD, 4.0, 62, 62); },
        // The white cloak of an order, with its cross
        1() { box(IVORY, -H, -H, C, C), halo = 2.4, flory(DARK, 7.4, 0, -4), halo = 0, flory(FIELD, 7.4, 0, -4); },
      },
    };
    const lanes = {
      // from the top of the cell: letters on gold, stars and leaves on ivory, (the common border), stripes of a sash, a fine line
      dune() { box(GOLD, -H, -124, C, 44), script(DARK, -H, H, -101, 34, 21), box(DARK, -H, -124, C, 3), box(DARK, -H, -83, C, 3); box(IVORY, -H, -75, C, 42); for (let i = 0; i < 8; i++) { const x = -H + i * 32 + 16; poly([[0, 15], [6, 6], [15, 0], [6, -6], [0, -15], [-6, -6], [-15, 0], [-6, 6]], FIELD, 1, x, -54), poly([[0, 5], [5, 0], [0, -5], [-5, 0]], GOLD, 1, x, -54), poly([[0, 8], [4, 0], [0, -8], [-4, 0]], DARK, 1, x + 16, -54); } box(GOLD, -H, -75, C, 4), box(GOLD, -H, -37, C, 4); box(IVORY, -H, 34, C, 40), box(FIELD, -H, 40, C, 8), box(GOLD, -H, 50, C, 7), box(FIELD, -H, 60, C, 8); box(GOLD, -H, 82, C, 42), box(DARK, -H, 90, C, 3), box(DARK, -H, 113, C, 3); for (let i = 0; i < 16; i++) poly([[0, 8], [6, 0], [0, -8], [-6, 0]], DARK, 1, -H + i * 16 + 8, 103); },
      // gold lace, crosses on ivory, (the common border), the stripes of a blanket, gold edge
      spain() { box(GOLD, -H, -124, C, 4), box(GOLD, -H, -84, C, 4); for (let i = 0; i < 8; i++) { const x = -H + i * 32 + 16; ring(GOLD, x, -101, 11, 4), poly([[0, 7], [3, 0], [0, -7], [-3, 0]], GOLD, 1, x + 16, -101), disc(IVORY, x, -101, 3.4); } box(IVORY, -H, -75, C, 42); for (let i = 0; i < 6; i++) flory(FIELD, 1.25, -H + (i + 0.5) * C / 6, -54); box(GOLD, -H, -75, C, 3), box(GOLD, -H, -36, C, 3); box(IVORY, -H, 34, C, 40), box(DARK, -H, 34, C, 6), box(FIELD, -H, 45, C, 18), box(GOLD, -H, 51, C, 5), box(DARK, -H, 68, C, 6); box(GOLD, -H, 82, C, 42), box(FIELD, -H, 92, C, 22), box(IVORY, -H, 100, C, 6); },
    };
    for (const [name, j] of Object.entries(knArmsRow)) {
      cell(0, j, () => {
        if (south[name]) return south[name][0]();
        field[name]();
        name === "france" ? [[-57, -52], [57, -52], [0, 56]].forEach(([x, y]) => crest("france", 4.3, x, y, 4)) : name === "spain" ? (crest("spain", 4.1, 62, -62), crest("spain", 4.1, -62, 62), poly(star(8, 13, 5), GOLD, 2.6, -62, -62), poly(star(8, 13, 5), GOLD, 2.6, 62, 62)) : name === "fjord" ? (disc(FIELD, 0, 0, 62), badge.fjord(4.1)) : name === "japan" ? crest(name, 5.4) : name === "rome" ? crest("rome", 5.6, 0, 0, 9) : bright(name, name === "vale" ? 6.9 : 6.1);
        if (name === "japan") line(IVORY, 7, [-H, 78], [H, 78]);
      });
      cell(1, j, () => {
        if (south[name]) return south[name][1]();
        // Tabards: the original checker of the Vale, stripes and crosses elsewhere
        if (name === "vale") { box(IVORY, 0, 0, H, H), box(IVORY, -H, -H, 0, 0), box(DARK, -H, 0, H, H), crest("vale", 5.6, 0, -22); }
        else if (name === "japan") badge.japan(5.6, 0, 0);
        else if (name === "france") crest("france", 6.4, 0, 0, 4);
        else if (name === "rome") {
          // The tall board of the legion. The boss stands in the middle; from it go the wings of the eagle, up and down the bolts of Jupiter. The cell is square and the board half as high again, so all is drawn flatter.
          g.save(), g.scale(1, 0.64);
          const Q = H / 0.64, wing = [[14, 8], [30, 26], [52, 44], [84, 58], [112, 62], [96, 48], [110, 42], [92, 32], [106, 24], [86, 17], [98, 7], [76, 4], [84, -8], [60, -7], [62, -18], [40, -12], [20, -10]];
          box(DARK, -H, -Q, C, 9), box(DARK, -H, Q - 9, C, 9), box(DARK, -H, -Q, 9, C / 0.64), box(DARK, H - 9, -Q, 9, C / 0.64);
          for (const v of xe) {
            for (const k of xe) for (const [c, e] of [[DARK, 11], [IVORY, 0]]) g.lineJoin = "round", halo = e, haloInk = c, poly(wing.map(([a, b]) => [a * k, (b + 12) * v]), c, 1, 0, 0), halo = 0, haloInk = DARK;
            const bolt = [[-7, 30], [7, 30], [5, 78], [15, 74], [2, 122], [10, 120], [0, 168], [-9, 116], [-2, 120], [-14, 72], [-4, 76]];
            halo = 10, poly(bolt.map(([a, b]) => [a, b * v]), DARK), halo = 0, poly(bolt.map(([a, b]) => [a, b * v]), IVORY);
            for (const k of xe) { const z = [[24, 92], [58, 128], [50, 134], [84, 172], [70, 146], [80, 140], [44, 100], [54, 94], [34, 84]].map(([a, b]) => [a * k, b * v]); halo = 9, poly(z, DARK), halo = 0, poly(z, IVORY); }
          }
          disc(DARK, 0, 0, 34), ring(IVORY, 0, 0, 34, 5), g.restore();
        }
        else if (name === "fjord") { for (let i = -1; i < 2; i += 2) line(IVORY, 9, [i * 92, -H], [i * 92, H]); badge.fjord(4.4); }
        else crest(name, 5.6);
      });
      cell(2, j, () => {
        if (name === "vale") box(IVORY, 0, 0, H, H), box(IVORY, -H, -H, H, H), crest("vale", 7.2, 0, 0, 4), box(GOLD, -H, -H, C, 9), box(GOLD, -H, H - 9, C, 9), box(GOLD, -H, -H, 9, C), box(GOLD, H - 9, -H, 9, C);
        else if (name === "japan") { box(DARK, -H, -H, C, 40), badge.japan(6.2, 0, 22), box(IVORY, -H, -H + 40, C, 9); box(IVORY, -H, H - 16, C, 16); }
        else if (name === "france") { for (const [x, y] of [[-62, -66], [44, -66], [-10, 0], [-62, 66], [44, 66]]) crest("france", 3.7, x, y, 3); box(GOLD, H - 10, -H, 10, C), box(GOLD, -H, -H, C, 9), box(GOLD, -H, H - 9, C, 9); }
        else field[name](), name === "fjord" ? (disc(FIELD, 0, 0, 74), badge.fjord(4.9)) : name === "rome" ? crest("rome", 5.8, 0, 0, 5) : name === "spain" ? (crest("spain", 4.4, 62, -58), crest("spain", 4.4, -62, 62), flory(FIELD, 4.0, -62, -60), flory(FIELD, 4.0, 62, 58)) : crest(name, 6.4), box(name === "fjord" ? IVORY : name === "rome" ? DARK : GOLD, -H, -H, C, 9), box(name === "fjord" ? IVORY : name === "rome" ? DARK : GOLD, -H, H - 9, C, 9);
      });
      // 4 to 6: whole surcoats, from the collar to the hem, half of the way round. They are twice as tall as wide, so all is drawn flatter; a little taller than true, because the eye looks down on a breast and shortens it.
      const chest = (s, y = -60) => { g.save(), g.translate(0, y), g.scale(1, 0.76), crest(name, s), g.restore(); };
      const rim = () => {
        box(FIELD, -H, 106, C, 22);
        for (let i = 0; i < 10; i++) { const x = -H + (i + 0.5) * C / 10, c = i % 2 ? IVORY : GOLD; name === "japan" || name === "rome" ? (box(c, x - 8, 113, 16, 3), box(c, x - 8, 119, 8, 3)) : poly([[0, 6], [9, 0], [0, -6], [-9, 0]], c, 1, x, 116); }
        box(name === "japan" || name === "fjord" ? IVORY : GOLD, -H, 106, C, 2.6), box(name === "japan" || name === "fjord" ? IVORY : GOLD, -H, 125, C, 3);
      };
      cell(4, j, () => {
        if (name === "france") { // the white cross of the king's foot, the lily where its arms meet
          box(IVORY, -14, -H, 28, C), box(IVORY, -H, -70, C, 20), g.save(), g.translate(0, -60), g.scale(1, 0.76), disc(FIELD, 0, 0, 56), ring(GOLD, 0, 0, 56, 5), g.restore(), chest(3.3);
        }
        else if (name === "fjord") { for (const x of [-96, -32, 32, 96]) box(IVORY, x - 11, -H, 22, C); box(FIELD, -58, -104, 116, 76), chest(4.4); }
        else if (name === "japan" || name === "jade") box(DARK, -H, -8, C, C), chest(5.2);
        else if (name === "dune") { for (let i = 0; i < 5; i++) box(IVORY, -H, -4 + i * 26, C, 12); chest(5); }
        else if (name === "rome") box(DARK, -H, -H, 42, C), box(DARK, H - 42, -H, 42, C), chest(4.6);
        else box(IVORY, 0, -H, H, H - 6), box(IVORY, -H, -6, H, C), chest(5.2);
        rim();
      });
      cell(5, j, () => {
        if (name === "france") { for (let b = -2; b < 3; b++) for (let a = -2; a < 3; a++) (g.save(), g.translate(a * 64 + (b % 2 ? 32 : 0), b * 46 - 8), g.scale(1, 0.62), crest("france", 2.7, 0, 0, 2.4), g.restore()); }
        else if (name === "fjord") { for (let i = -6; i < 7; i++) poly([[0, 0], [34, 0], [120, 256], [86, 256]], i % 2 ? IVORY : FIELD, 1, i * 34 - 40, H); }
        else if (name === "japan" || name === "jade") chest(3.4, -70), box(IVORY, -H, 40, C, 7), box(IVORY, -H, 56, C, 14);
        else if (name === "dune") box(IVORY, -20, -H, 40, C), chest(4.4);
        else if (name === "rome") box(GOLD, -H, 58, C, 4), chest(4);
        else if (name === "spain") { for (const x of [-105, -63, -21, 21, 63, 105]) box(GOLD, x - 9, -H, 18, C); } // the gold pales of Aragon
        else box(DARK, 0, -H, H, C), chest(5.2);
        rim();
      });
      cell(6, j, () => { chest(name === "france" ? 6.4 : 5.8, name === "france" ? -54 : -60); rim(); });
      // 7: the horse's cloth, one flank from chest to tail
      cell(7, j, () => {
        // The cloth is longer than high, so everything is drawn narrower and lies true on the horse. One great badge on the
        // shoulder and one on the quarter; between them a net of dark thread with small figures, which melts into a calm tone from afar.
        const Z = 137 / 212, W2 = H / Z, big = [[-108, 4], [98, 2]], small = name === "france" ? cross.map(([a, b]) => [a * 0.7, b]) : name === "spain" || name === "rome" ? cross : name === "vale" ? star(8, 9.5, 5) : name === "fjord" ? null : star(6, 8, 3.6);
        g.save(), g.scale(Z, 1);
        if (name === "fjord") for (let i = -5; i < 6; i += 2) box(IVORY, i * 38 - 13, -H, 26, C);
        if (name === "spain") box(IVORY, -W2, -H, 42, C), box(IVORY, W2 - 46, -H, 46, C);
        const U = 52, V = 44;
        if (small) for (let i = -9; i < 10; i++) for (const k of xe) line(DARK, 2.4, [i * U - 4 * U * k, -4 * V], [i * U + 4 * U * k, 4 * V]);
        if (small) for (let a = -5; a < 6; a++) for (let b = -5; b < 6; b++) { const x = (a + (b & 1) * 0.5) * U, y = b * V / 2; if (big.some(([p, q]) => Math.hypot(p - x, q - y) < 62)) continue; const s = name === "france" ? 0.85 : name === "vale" ? 1.15 : 1.0; halo = 0, name === "france" ? badge.france(0.98, x, y) : poly(small, name === "spain" ? DARK : GOLD, s, x, y), name === "france" || poly([[0, 2], [2, 0], [0, -2], [-2, 0]], IVORY, 1, x, y); }
        for (const [x, y] of big) name === "fjord" && disc(FIELD, x, y, 54), small && disc(name === "rome" ? DARK : FIELD, x, y, 56), crest(name, { vale: 4.0, france: 3.8, spain: 3.7, rome: 3.3, dune: 3.9, jade: 3.7, japan: 3.4, fjord: 3.1 }[name], x, y, 3.4);
        g.restore();
        box(FIELD, -H, 86, C, 42), box(DARK, -H, 92, C, 30);
        for (let i = 0; i < 16; i++) poly([[0, 12], [6.6, 0], [0, -12], [-6.6, 0]], i % 2 ? IVORY : GOLD, 1, -H + (i + 0.5) * C / 16, 107);
        box(name === "fjord" ? IVORY : GOLD, -H, 87, C, 5), box(name === "fjord" ? IVORY : GOLD, -H, 122, C, 6);
      });
      cell(3, j, () => {
        // Borders repeat four times across and are drawn in the middle band of the cell
        name === "rome" && box(DARK, -H, -24, C, 48);
        for (let i = 0; i < 8; i++) {
          const x = -H + i * 32 + 16;
          if (name === "vale") poly([[0, 13], [13, 0], [0, -13], [-13, 0]], i % 2 ? IVORY : GOLD, 1, x, 0);
          else if (name === "fjord") line(IVORY, 6, [x - 16, i % 2 ? 11 : -11], [x + 16, i % 2 ? -11 : 11]), line(GOLD, 4, [x - 16, i % 2 ? -11 : 11], [x + 16, i % 2 ? 11 : -11]);
          else if (name === "japan") disc(IVORY, x, 0, i % 2 ? 4 : 10); else if (name === "rome") line(IVORY, 6, [x - 14, 10], [x - 14, -10], [x + 8, -10], [x + 8, 4], [x - 4, 4]); else if (name === "france") i % 2 ? poly([[0, 11], [6, 0], [0, -11], [-6, 0]], GOLD, 1, x, 0) : badge.france(1.02, x, 0); else poly(star(4, 13, 5), GOLD, 1, x, 0);
        }
        box(name === "japan" || name === "fjord" ? IVORY : GOLD, -H, -24, C, 5), box(name === "japan" || name === "fjord" ? IVORY : GOLD, -H, 19, C, 5);
        if (name === "fjord") {
          // The room above and below the border holds four more boards for the shields of the Skeld (see board in 04xr-fjord.js), 47 dots in radius
          const spot = (x, y, draw) => { g.save(), g.beginPath(), g.arc(x, y, 50, 0, 7), g.clip(), g.translate(x, y), draw(), g.restore(); }, rays = (n, twist) => { for (let i = 0; i < n; i++) { const p = [], a = i / n * 2 * Math.PI, w = Math.PI / n; for (let r = 0; r <= 52; r += 4) p.push([Math.sin(a + twist * r / 52) * r, Math.cos(a + twist * r / 52) * r]); for (let r = 52; r >= 0; r -= 4) p.push([Math.sin(a + w + twist * r / 52) * r, Math.cos(a + w + twist * r / 52) * r]); poly(p, IVORY); } };
          spot(-64, -77, () => rays(4, 0.9));
          spot(64, -77, () => { box(IVORY, -52, -52, 52, 104), ring(DARK, 0, 0, 30, 5); });
          spot(-64, 77, () => { disc(IVORY, 0, 0, 52), box(FIELD, -8, -52, 16, 104), box(FIELD, -52, -8, 104, 16), ring(FIELD, 0, 0, 40, 6); });
          // Two ravens chase each other round the boss
          const crow = [[-26, 26], [-17, 31], [-13, 35], [-6, 35], [-2, 31], [8, 29], [20, 20], [33, 14], [44, 0], [30, 5], [36, -4], [24, 6], [22, 10], [12, 14], [2, 17], [-7, 22], [-13, 28]];
          spot(64, 77, () => { ring(IVORY, 0, 0, 45, 5), poly(crow, IVORY), poly(crow, IVORY, 1, 0, 0, Math.PI), ring(GOLD, 0, 0, 13, 4); });
        }
        lanes[name]?.();
      });
    }
    // The flags of Japan are more than twice as high as wide: everything in them is drawn flatter, so that a ring stays a ring
    {
      const j = knArmsRow.japan, K = 0.44, flat = (x, y, draw) => { g.save(), g.translate(x, y), g.scale(1, K), draw(), g.restore(); }, clean = (c) => box(c, -H, -H, C, C);
      const mon = (c, s, y) => flat(0, y, () => { ring(c, 0, 0, 13.2 * s, 1.9 * s), disc(c, 0, -5.6 * s, 4.7 * s), disc(c, -5.4 * s, 3.6 * s, 4.7 * s), disc(c, 5.4 * s, 3.6 * s, 4.7 * s); });
      cell(2, j, () => { clean(FIELD), box(DARK, -H, -H, C, 26), box(IVORY, -H, -H + 26, C, 7), mon(IVORY, 7.4, -40), box(IVORY, -H, 34, C, 12), box(IVORY, -H, 58, C, 12), box(IVORY, -H, H - 9, C, 9); });
      cell(4, j, () => { clean(IVORY), box(FIELD, -H, -H, C, 34), mon(FIELD, 7.4, -30), box(FIELD, -H, 36, C, 22), box(FIELD, -H, H - 26, C, 26), box(GOLD, -H, H - 34, C, 5), box(GOLD, -H, -H + 37, C, 5); });
      cell(5, j, () => { clean(FIELD); for (const y of [-84, -24, 36]) mon(IVORY, 5.2, y); for (let i = 0; i < 6; i++) poly([[-22, 0], [0, 34], [22, 0]], IVORY, 1, -H + (i + 0.5) * C / 6, H); box(IVORY, -H, -H, 13, C), box(IVORY, H - 13, -H, 13, C); });
      cell(6, j, () => { clean(FIELD), flat(0, -58, () => { disc(GOLD, 0, 0, 82), ring(IVORY, 0, 0, 98, 9); }); for (const y of [12, 40, 68]) box(IVORY, -H, y, C, 14); box(GOLD, -H, H - 10, C, 10); });
    }
    const t = new ns(new Uint8Array(g.getImageData(0, 0, W, Hh).data.buffer.slice(0)), W, Hh);
    return t.magFilter = Ji, t.minFilter = Ss, t.generateMipmaps = true, t.anisotropy = 4, t.needsUpdate = true, t;
  }
