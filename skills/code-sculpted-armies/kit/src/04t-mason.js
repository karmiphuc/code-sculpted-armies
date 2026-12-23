  // ===== The mason's yard =====
  // One paint for every building: real grain, wear by height and slope, soot, moss, light behind glass at night.
  // 04t-mason.js    materials, the paint and the pen that draws the shapes
  // 04ta-parts.js   the kit: walls, frames, roofs, doors, windows, chimneys, battlements, yard things
  // 04tb-books.js   the book of each realm, the models, two levels of detail, building stages
  // 04tr-REALM.js   how one realm builds each kind in each age. What a book does not hold is drawn by the old builder.
  // See docs/ARCHITECTURE.md before writing a book.

  // Materials by name. The number goes into the corner points, the table beside it into the paint.
  //         layer: picture  freq: pictures per tile of ground (roofs count in rows of tiles, eight rows to a picture)
  //         bump: depth of the grain   tone: how much light and dark it carries   rough: 1 chalk .. .1 glass
  //         moss, streak: how much of each it takes   joint: colour of the joints, below 0 darker, above 0 lime
  var twStuff = {
    rubble:  { id: 0, layer: 0, freq: 1 / 1.95, bump: 1.5, tone: 1.0, rough: 0.92, moss: 0.75, streak: 0.8, joint: 0.45 },
    ashlar:  { id: 1, layer: 1, freq: 1 / 1.5, bump: 0.95, tone: 1.0, rough: 0.88, moss: 0.35, streak: 1.0, joint: -0.45 },
    plaster: { id: 2, layer: 2, freq: 1 / 3.0, bump: 0.7, tone: 1.0, rough: 0.95, moss: 0.10, streak: 1.0, joint: -0.16 },
    oak:     { id: 3, layer: 3, freq: 1 / 1.6, bump: 1.2, tone: 1.0, rough: 0.80, moss: 0.10, streak: 0.2, joint: -0.60 },
    board:   { id: 4, layer: 4, freq: 1 / 1.2, bump: 1.2, tone: 1.0, rough: 0.82, moss: 0.20, streak: 0.5, joint: -0.70 },
    thatch:  { id: 5, layer: 5, freq: 1 / 1.05, bump: 1.25, tone: 1.0, rough: 1.00, moss: 0.85, streak: 0.0, joint: -0.50, lean: 0.05 },
    slate:   { id: 6, layer: 6, freq: 1 / 8.0, bump: 0.9, tone: 1.0, rough: 0.52, moss: 0.60, streak: 0.0, joint: -0.55, lean: 0.25 },
    shingle: { id: 7, layer: 7, freq: 1 / 8.0, bump: 1.1, tone: 1.0, rough: 0.85, moss: 0.80, streak: 0.0, joint: -0.60, lean: 0.14 },
    tile:    { id: 8, layer: 8, freq: 1 / 8.0, bump: 1.7, tone: 1.0, rough: 0.70, moss: 0.40, streak: 0.0, joint: -0.55, lean: 0.18 },
    brick:   { id: 9, layer: 9, freq: 1 / 1.0, bump: 0.8, tone: 1.0, rough: 0.90, moss: 0.30, streak: 0.9, joint: 0.55 },
    mud:     { id: 10, layer: 10, freq: 1 / 3.0, bump: 1.0, tone: 1.0, rough: 1.00, moss: 0.00, streak: 1.0, joint: -0.30 },
    lacquer: { id: 11, layer: 11, freq: 1 / 2.0, bump: 0.3, tone: 0.7, rough: 0.34, moss: 0.00, streak: 0.2, joint: -0.40 },
    cobble:  { id: 12, layer: 12, freq: 1 / 1.35, bump: 1.5, tone: 1.0, rough: 0.90, moss: 0.45, streak: 0.0, joint: -0.45 },
    cloth:   { id: 13, layer: 13, freq: 1 / 0.8, bump: 0.6, tone: 0.9, rough: 0.95, moss: 0.00, streak: 0.0, joint: -0.20 },
    iron:    { id: 14, layer: 14, freq: 1 / 1.0, bump: 0.7, tone: 0.9, rough: 0.46, moss: 0.00, streak: 0.0, joint: -0.10 },
    turf:    { id: 15, layer: 15, freq: 1 / 1.5, bump: 1.3, tone: 1.0, rough: 1.00, moss: 0.00, streak: 0.0, joint: -0.40 },
    // These draw themselves in the paint
    glass:   { id: 16, layer: 11, freq: 1 / 2.0, bump: 0.5, tone: 0.3, rough: 0.16, moss: 0.00, streak: 0.0, joint: 0 },
    paper:   { id: 17, layer: 2, freq: 1 / 1.0, bump: 0.2, tone: 0.6, rough: 0.95, moss: 0.00, streak: 0.0, joint: 0 },
    arms:    { id: 18, layer: 13, freq: 8.0, bump: 0.5, tone: 0.6, rough: 0.95, moss: 0.00, streak: 0.0, joint: 0 },
    ember:   { id: 19, layer: 12, freq: 1 / 0.42, bump: 1.0, tone: 1.0, rough: 1.00, moss: 0.00, streak: 0.0, joint: -0.60 },
    glaze:   { id: 20, layer: 8, freq: 1 / 8.0, bump: 1.6, tone: 0.9, rough: 0.20, moss: 0.10, streak: 0.0, joint: -0.55 },
    gilt:    { id: 21, layer: 14, freq: 1 / 1.0, bump: 0.5, tone: 0.8, rough: 0.30, moss: 0.00, streak: 0.0, joint: -0.10 },
    soil:    { id: 22, layer: 10, freq: 1 / 1.7, bump: 1.6, tone: 1.0, rough: 1.00, moss: 0.00, streak: 0.0, joint: -0.35 },
    rock:    { id: 23, layer: 10, freq: 1 / 2.6, bump: 2.4, tone: 1.2, rough: 0.95, moss: 0.90, streak: 0.5, joint: -0.50 },
  };
  var twStuffs = Object.keys(twStuff);
  var twTex = { value: null }, twGlow = { value: 0 }, twAir = { value: null }, twLoom = null; // twAir: moss, dust, snow, damp of the map

  // ----- The pictures: 17 layers, xy the slope of the grain, z light and dark, w joints, cracks and lichen -----
  function twBlocks(S, seed, rows, lo, hi) {
    // Courses of blocks with uneven heights and widths, closed at the borders. ask(x, y, o) in pixels.
    let s = seed >>> 0, y = 0;
    const rnd = () => (s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296, sum = rows.reduce((a, b) => a + b), rowAt = new Uint8Array(S), R = [];
    rows.forEach((h, k) => {
      const a = y / sum * S, b = (y += h) / sum * S, first = rnd() * hi * S, edges = [], at = new Uint8Array(S), tone = [];
      for (let x = first; x < first + S - lo * S * 0.7; x += (lo + (hi - lo) * rnd()) * S) edges.push(x), tone.push(rnd());
      edges.push(first + S);
      for (let j = 0, i = 0; i < S; i++) { while (j < tone.length - 1 && first + i >= edges[j + 1]) j++; at[i] = j; }
      for (let i = Math.floor(a); i < b && i < S; i++) rowAt[i] = k;
      R.push({ a, b, first, edges, at, tone });
    });
    return (x, y, o) => {
      x -= S * Math.floor(x / S), y -= S * Math.floor(y / S);
      const k = rowAt[y | 0], r = R[k];
      x < r.first && (x += S);
      const j = r.at[Math.min(S - 1, x - r.first | 0)], l = r.edges[j], e = r.edges[j + 1];
      o.dx = Math.min(x - l, e - x), o.dy = Math.min(y - r.a, r.b - y), o.u = (x - l) / (e - l), o.v = (y - r.a) / (r.b - r.a), o.t = r.tone[j], o.k = k, o.wide = e - l, o.high = r.b - r.a;
    };
  }
  function* twSpin() {
    const S = 512, Q = S - 1, L = 17, data = new Uint8Array(S * S * 4 * L), n = knNoise(4711), N = S * S;
    const step = (a, b, x) => (x = (x - a) / (b - a), x = x < 0 ? 0 : x > 1 ? 1 : x, x * x * (3 - 2 * x)), PI = Math.PI;
    // Four noises are drawn once and then only looked up
    const A = new Float32Array(N), B = new Float32Array(N), C = new Float32Array(N), D = new Float32Array(N);
    for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) { const u = x / S, v = y / S; A[i] = n(u, v, 4) * 0.55 + n(u, v, 9) * 0.28 + n(u, v, 19) * 0.17; }
    yield;
    for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) { const u = x / S, v = y / S; B[i] = n(u, v, 21) * 0.5 + n(u, v, 43) * 0.3 + n(u, v, 91) * 0.2; }
    yield;
    for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) { const u = x / S, v = y / S; C[i] = n(u, v, 53, 3) * 0.45 + n(u, v, 121, 7) * 0.35 + n(u, v, 230, 19) * 0.2; }
    let seed = 99; for (let i = 0; i < N; i++) seed = Math.imul(seed, 1664525) + 1013904223 >>> 0, D[i] = seed / 4294967296;
    yield;
    const at = (F, x, y) => F[(y & Q) * S + (x & Q)], H = new Float32Array(N), T = new Float32Array(N), M = new Float32Array(N), o = {};
    const save = (layer, bump) => {
      let sum = 0;
      for (let i = 0; i < N; i++) sum += T[i];
      const k = 127.5 * N / sum;
      for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
        const dx = (H[y * S + (x - 1 & Q)] - H[y * S + (x + 1 & Q)]) * bump, dy = (H[(y - 1 & Q) * S + x] - H[(y + 1 & Q) * S + x]) * bump, l = 1 / Math.sqrt(dx * dx + dy * dy + 1), q = (layer * N + i) * 4;
        data[q] = 127.5 + 127 * dx * l, data[q + 1] = 127.5 + 127 * dy * l, data[q + 2] = Math.max(0, Math.min(255, T[i] * k)), data[q + 3] = Math.max(0, Math.min(255, M[i] * 255));
      }
    };
    const each = (f) => { for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) f(x, y, i); };
    let ask;
    // 0 rubble: field stones laid in rough courses, wide lime joints
    ask = twBlocks(S, 11, [1.0, 0.7, 1.3, 0.85, 1.1, 0.6, 1.25, 0.9, 0.75, 1.2], 0.075, 0.20);
    each((x, y, i) => {
      ask(x + (A[i] - 0.5) * 26 + (B[i] - 0.5) * 15, y + (at(A, x + 200, y + 90) - 0.5) * 30 + (at(B, x + 77, y + 31) - 0.5) * 11, o);
      const d = Math.min(o.dx, o.dy) + Math.min(6, Math.max(o.dx, o.dy) * 0.12) - 2, j = 1 - step(1.0, 6.5, d), f = at(B, x * 2 + (o.t * 300 | 0), y * 2);
      H[i] = step(0, 15, d) * 3.4 + o.t * 1.4 + (f - 0.5) * 2.0, T[i] = 0.70 + 0.30 * o.t + 0.22 * (f - 0.5) - 0.10 * step(9, 0, d) + 0.05 * (D[i] - 0.5), M[i] = j;
    }); save(0, 0.42); yield;
    // 1 dressed stone: courses of uneven height, the slanting marks of the chisel, pits, worn edges, joints that come and go
    ask = twBlocks(S, 23, [1.0, 1.25, 0.82, 1.1, 0.95, 1.3, 0.8, 1.05], 0.13, 0.33);
    each((x, y, i) => {
      ask(x + (B[i] - 0.5) * 5 + (A[i] - 0.5) * 5, y + (at(A, x + 140, y + 60) - 0.5) * 7 + (B[i] - 0.5) * 2, o);
      const d = Math.min(o.dx, o.dy) + Math.min(3, Math.max(o.dx, o.dy) * 0.08) - 1, m = o.t * 200 | 0, f = at(B, x + m, y), chip = at(B, x * 2 + 9, y * 2 + 5), worn = step(0.50, 0.74, at(A, x + 150, y + 330));
      const tool = at(C, o.t > 0.45 ? x + y + m : x - y + m, y) - 0.5, pit = step(0.36, 0.24, at(B, x * 3 + m, y * 3 + 11)), full = step(0.34, 0.62, at(B, x + 61, y + 17) * 0.6 + A[i] * 0.4);
      H[i] = step(0.2, 4.0 + 5 * worn, d + (chip - 0.5) * (3 + 6 * worn)) * 2.0 + (f - 0.5) * 1.8 + tool * 1.5 * (1 - 0.7 * worn) - pit * 1.1 + o.t * 0.7;
      T[i] = 0.84 + 0.30 * (o.t - 0.5) + 0.16 * (f - 0.5) + 0.10 * tool - 0.09 * pit + 0.03 * (D[i] - 0.5), M[i] = (1 - step(0.4, 2.8 + 1.5 * worn, d + (chip - 0.6) * 2.6)) * (0.30 + 0.70 * full);
    }); save(1, 0.42); yield;
    // 2 lime plaster: the sweep of the float, hair cracks, stains
    each((x, y, i) => {
      const a = A[i], b = B[i], crack = 1 - step(0.0, 0.012, Math.abs(at(A, x + 130 + (b * 16 | 0), y + 60) - 0.5)) , keep = step(0.52, 0.66, at(A, x + 300, y + 200));
      H[i] = a * 5 + b * 2.0 - crack * keep * 1.2 + D[i] * 0.12, T[i] = 0.90 + 0.14 * (a - 0.5) + 0.10 * (b - 0.5) + 0.02 * D[i], M[i] = Math.max(crack * keep * 0.9, step(0.60, 0.78, a) * 0.5);
    }); save(2, 0.36); yield;
    // 3 oak: grain along x, checks where it has dried
    each((x, y, i) => {
      const g = at(C, y + (A[i] * 40 | 0), x), g2 = at(C, y * 2 + 91, x + 200), c = step(0.30, 0.17, at(C, y + 17, x * 2 + 40)) * step(0.45, 0.6, at(A, x + 80, y));
      H[i] = g * 2.2 + g2 * 1.2 - c * 2.4, T[i] = 0.74 + 0.42 * (g - 0.5) + 0.20 * (g2 - 0.5) + 0.16 * (A[i] - 0.5), M[i] = c;
    }); save(3, 0.42); yield;
    // 4 boards: six to the picture, grain along x, nails near the ends
    ask = twBlocks(S, 41, [1.0, 1.15, 0.9, 1.1, 0.85, 1.0], 0.9, 1.0);
    each((x, y, i) => {
      ask(x, y + (A[i] - 0.5) * 2.5, o);
      const g = at(C, y + (o.k * 91) + (A[i] * 26 | 0), x), tone = (o.k * 0.618 + 0.2) % 1, gap = 1 - step(0.8, 3.2, o.dy + (at(B, x, y) - 0.5) * 2);
      H[i] = step(0, 5, o.dy) * 1.5 + g * 1.8, T[i] = 0.74 + 0.26 * (tone - 0.5) + 0.36 * (g - 0.5) + 0.10 * (A[i] - 0.5), M[i] = gap;
    }); save(4, 0.40); yield;
    // 5 thatch: reed along y, laid in coats
    each((x, y, i) => {
      const g = at(C, x + (B[i] * 9 | 0), y), g2 = at(C, x * 2 + 31, y + 90), coat = ((y / S * 3 + (A[i] - 0.5) * 0.7 + (B[i] - 0.5) * 0.2 + (at(C, x * 3, 7) - 0.5) * 0.34) % 1 + 1) % 1;
      H[i] = g * 2.6 + g2 * 1.6 + (1 - coat) * 1.4, T[i] = 0.66 + 0.50 * (g - 0.5) + 0.26 * (g2 - 0.5) + 0.34 * (A[i] - 0.5) - 0.07 * step(0.80, 1, coat), M[i] = step(0.36, 0.20, g2) * 0.8;
    }); save(5, 0.42); yield;
    // 6, 7 slates and split shingles: eight rows, the lower edge of each lies on the row below it
    const lay = (layer, sd, lo, hi, grain, ragged, bump) => {
      ask = twBlocks(S, sd, [1, 1, 1, 1, 1, 1, 1, 1], lo, hi);
      each((x, y, i) => {
        ask(x + (B[i] - 0.5) * 2, y, o);
        const t0 = o.t, bite = (t0 * 7.3 % 1 - 0.35) * ragged + (at(B, x, y) - 0.5) * ragged * 0.8;
        let v = o.v, t = t0, dx = o.dx;
        // where a short tile ends early, the one below shows
        if (v < bite) ask(x + 23, y - 64, o), v = o.v, t = o.t * 0.8, dx = o.dx;
        const g = grain ? at(C, x + (t * 200 | 0), y) : at(B, x + (t * 300 | 0), y), gap = 1 - step(0.7, 2.6, dx), under = step(0.80, 1.0, v);
        H[i] = (1 - v) * 3.2 + t * 1.3 + g * (grain ? 1.8 : 0.9) - gap * 1.6, T[i] = 0.76 + 0.34 * (t - 0.5) + (grain ? 0.34 : 0.14) * (g - 0.5) - 0.22 * under + 0.10 * (A[i] - 0.5), M[i] = Math.max(gap, under * 0.55);
      }); save(layer, bump);
    };
    lay(6, 61, 0.075, 0.125, false, 0.10, 0.36); yield;
    lay(7, 71, 0.040, 0.085, true, 0.20, 0.36); yield;
    // 8 round clay tiles: rows of hollow tiles, rolls along y
    each((x, y, i) => {
      const col = Math.floor(x / 64), row = Math.floor(y / 64), t = ((col * 0.618 + row * 0.414 + ((col * 7 + row * 13) % 11) * 0.37) % 1), wob = (A[i] - 0.5) * 3, u = (((x + wob) % 64 + 64) % 64) / 64, v = (y % 64) / 64;
      const roll = u < 0.62 ? Math.sin(u / 0.62 * PI) : -0.55 * Math.sin((u - 0.62) / 0.38 * PI), under = step(0.80, 1, v);
      H[i] = roll * 7.5 + (1 - v) * 2.6 + (B[i] - 0.5) * 1.0, T[i] = 0.78 + 0.30 * (t - 0.5) + 0.12 * (B[i] - 0.5) + 0.12 * (A[i] - 0.5) + (roll < 0 ? 0.30 * roll : 0) - 0.16 * under, M[i] = Math.max(under * 0.5, step(-0.2, -0.5, roll) * 0.7);
    }); save(8, 0.26); yield;
    // 9 brick: sixteen courses, headers and stretchers by turns
    {
      const rowsB = Array.from({ length: 16 }, () => 1);
      ask = twBlocks(S, 97, rowsB, 0.075, 0.15);
      each((x, y, i) => {
        ask(x + (B[i] - 0.5) * 3, y + (A[i] - 0.5) * 5, o);
        const d = Math.min(o.dx, o.dy), f = at(B, x * 2 + (o.t * 200 | 0), y * 2);
        H[i] = step(0.5, 4, d) * 1.8 + f * 0.8, T[i] = 0.80 + 0.36 * (o.t - 0.5) + 0.16 * (f - 0.5), M[i] = 1 - step(1.4, 3.4, d + (f - 0.5) * 2);
      }); save(9, 0.40);
    } yield;
    // 10 mud and earth: smears of the hand, chopped straw, and here and there a net of fine drying cracks
    {
      const n = 9, cell = S / n, px = [], py = []; let q = 5; const rnd = () => (q = Math.imul(q, 1664525) + 1013904223 >>> 0) / 4294967296;
      for (let k = 0; k < n * n; k++) px.push(rnd()), py.push(rnd());
      each((x, y, i) => {
        const a = A[i], b = B[i], dry = step(0.50, 0.66, at(A, x + 170, y + 60)), smear = at(B, x * 0.6 + a * 90 | 0, y * 2.2 + a * 60 | 0);
        let cr = 0;
        if (dry > 0.02) {
          const X = (x + (a - 0.5) * 46 + (b - 0.5) * 12 + S) / cell, Y = (y + (at(A, x + 90, y + 210) - 0.5) * 46 + S) / cell, cx = Math.floor(X), cy = Math.floor(Y); let d = 9, e = 9;
          for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const k = (cy + v + n * 2) % n * n + (cx + u + n * 2) % n, w = Math.hypot(cx + u + px[k] - X, cy + v + py[k] - Y); w < d ? (e = d, d = w) : w < e && (e = w); }
          cr = (1 - step(0.0, 0.045, e - d)) * dry * step(0.30, 0.55, at(B, x + 60, y + 130));
        }
        H[i] = a * 4.5 + smear * 2.6 + b * 1.2 - cr * 1.1, T[i] = 0.82 + 0.22 * (a - 0.5) + 0.12 * (smear - 0.5) + 0.05 * D[i], M[i] = cr * 0.55;
      });
      for (let k = 0; k < 1500; k++) { let x = rnd() * S, y = rnd() * S; const t = rnd() * Math.PI, c = Math.cos(t), e = Math.sin(t) * 0.6, l = 5 + rnd() * 13, up = rnd() < 0.7 ? 0.13 : -0.12; for (let g = 0; g < l; g++, x += c, y += e) { const i = (y & Q) * S + (x & Q); T[i] += up, H[i] += 0.5; } }
      save(10, 0.40);
    } yield;
    // 11 lacquer and glass: nearly smooth, worn at the edges
    each((x, y, i) => { H[i] = A[i] * 3 + B[i] * 0.5, T[i] = 0.92 + 0.10 * (A[i] - 0.5) + 0.05 * (B[i] - 0.5), M[i] = step(0.70, 0.80, B[i]); }); save(11, 0.25); yield;
    // 12 cobbles
    ask = twBlocks(S, 131, [1, 0.9, 1.1, 0.95, 1.05, 1, 0.9, 1.1, 1, 1], 0.085, 0.125);
    each((x, y, i) => {
      ask(x + (A[i] - 0.5) * 30 + (B[i] - 0.5) * 9, y + (at(A, x + 200, y + 90) - 0.5) * 30, o);
      const u = o.u * 2 - 1, v = o.v * 2 - 1, r = Math.pow(Math.pow(Math.abs(u), 2.6) + Math.pow(Math.abs(v), 2.6), 1 / 2.6), dome = Math.sqrt(Math.max(0, 1 - r * r));
      H[i] = dome * 6 + (B[i] - 0.5) * 1.5, T[i] = 0.62 + 0.24 * dome + 0.26 * (o.t - 0.5) + 0.12 * (B[i] - 0.5), M[i] = step(0.80, 1.0, r);
    }); save(12, 0.34); yield;
    // 13 cloth
    each((x, y, i) => {
      const u = x / 4, v = y / 4, over = (Math.floor(u) + Math.floor(v)) & 1, a = Math.sin((u % 1) * PI), b = Math.sin((v % 1) * PI);
      H[i] = (over ? a : b) * 0.9 + A[i] * 5, T[i] = 0.88 + 0.08 * (over ? a : b) + 0.16 * (A[i] - 0.5) + 0.08 * (B[i] - 0.5), M[i] = step(0.62, 0.8, A[i]);
    }); save(13, 0.35); yield;
    // 14 beaten iron
    each((x, y, i) => { H[i] = B[i] * 4 + A[i] * 2, T[i] = 0.84 + 0.22 * (B[i] - 0.5) + 0.14 * (A[i] - 0.5), M[i] = step(0.52, 0.72, A[i] * 0.6 + B[i] * 0.4); }); save(14, 0.34); yield;
    // 15 turf, hay and leaves
    each((x, y, i) => { const g = at(C, x + (A[i] * 60 | 0), y * 3), b = at(B, x * 2, y * 2); H[i] = g * 3 + b * 3, T[i] = 0.66 + 0.5 * (g - 0.5) + 0.5 * (b - 0.5) + 0.3 * (A[i] - 0.5), M[i] = step(0.42, 0.25, b); }); save(15, 0.40); yield;
    // 16 weather: r wide blotches, g rain down a wall, b fine blotches, a where moss sits
    each((x, y, i) => {
      const q = (16 * N + i) * 4, rain = at(C, x, y), moss = step(0.40, 0.72, B[i] * 0.55 + at(A, x + 90, y + 170) * 0.45);
      data[q] = Math.min(255, Math.max(0, (A[i] - 0.5) * 1.7 + 0.5) * 255), data[q + 1] = Math.max(0, Math.min(255, ((rain - 0.5) * 1.8 + 0.5) * 255)), data[q + 2] = B[i] * 255, data[q + 3] = moss * 255;
    });
    const t = new Dc(data, S, S, L);
    t.minFilter = Ss, t.magFilter = Ji, t.generateMipmaps = true, t.wrapS = t.wrapT = Io, t.anisotropy = 8, t.needsUpdate = true;
    twTex.value = t;
  }
  // The pictures are painted a slice at a time while the title stands. Whoever draws a wall before they are done sees plain walls for a moment, never a stop.
  var twDone = false;
  function twReady(slice = Infinity) {
    if (twDone) return true;
    const plain = twTex.value;
    twLoom ??= twSpin();
    const end = performance.now() + slice;
    do if (twLoom.next().done) return plain?.dispose(), twLoom = null, twDone = true; while (performance.now() < end);
    return false;
  }
  function twSoon() {
    if (twDone || twTex.value) return;
    const d = new Uint8Array(17 * 4); for (let i = 0; i < 68; i++) d[i] = [128, 128, 128, 0][i % 4];
    const t = twTex.value = new Dc(d, 1, 1, 17); t.wrapS = t.wrapT = Io, t.needsUpdate = true;
    const go = () => twReady(9) || setTimeout(go, 4); setTimeout(go, 30);
  }

  // ----- The paint -----
  var twPaints = /* @__PURE__ */ new Map();
  // The army's dye as it looks on cloth and painted wood: the same pots the soldiers' coats come from.
  function twDye(hex) {
    const k = typeof Ui !== "undefined" ? Ui.indexOf(hex) : -1;
    return k >= 0 && typeof knDyes !== "undefined" && knDyes[k + 1] ? knDyes[k + 1] : new et(hex);
  }
  function twPaint(dye = "#2871c4", burn = 0) {
    const key = dye + "/" + burn;
    let m = twPaints.get(key);
    if (m) return m;
    m = new fa({ vertexColors: true, specular: 0, shininess: 1, side: pn });
    m.onBeforeCompile = (s) => {
      twSoon(), knReady();
      const row = (f) => twStuffs.map((k) => `vec4(${f(twStuff[k]).map((v) => v.toFixed(4)).join(",")})`).join(",");
      twAir.value ??= new Oi(1, 0, 0, 1);
      Object.assign(s.uniforms, { twTex, twGlow, twAir, knArms, bannerTime: X3, twDye: { value: twDye(dye) }, twBurn: { value: burn / 3 } });
      s.vertexShader = `attribute vec4 twA,twB; uniform float bannerTime;
        varying vec3 vTwQ,vTwP,vTwN; varying vec4 vTwA,vTwB; flat varying float vTwM; flat varying vec2 vTwS;\n` + s.vertexShader
        .replace("#include <begin_vertex>", `
        #include <begin_vertex>
        vec4 tO=modelMatrix*vec4(0.,0.,0.,1.);
        if(twB.y>0.){
          float t=bannerTime*2.9+tO.x*.7+tO.z*.4,q=position.y*3.1+(position.x+position.z)*2.3;
          // what hangs on a wall only swings away from it; what flies from a pole goes both ways
          transformed+=normal*twB.y*.17*(sin(q-t*1.9)+.45*sin(q*1.9-t*3.1)+1.5*(1.-smoothstep(.36,.55,twB.y)));
          transformed.x+=twB.y*twB.y*.05*sin(t*.7);
        }
        vTwP=(modelMatrix*vec4(transformed,1.)).xyz;vTwN=mat3(modelMatrix)*normal;
        vTwQ=vec3(uv,vTwP.y-tO.y);vTwA=twA;vTwB=twB;vTwM=floor(twA.x*255.+.5);
        if(twB.w>.5){vec3 a=abs(vTwN);vTwQ.xy=a.y>.75?vTwP.xz:a.x>a.z?vTwP.zy:vTwP.xy;}
        vTwS=fract(sin(vec2(dot(tO.xz,vec2(12.99,78.23)),dot(tO.xz,vec2(39.35,11.14))))*vec2(4375.55,2371.31));`);
      s.fragmentShader = `
        precision highp sampler2DArray;
        varying vec3 vTwQ,vTwP,vTwN; varying vec4 vTwA,vTwB; flat varying float vTwM; flat varying vec2 vTwS;
        uniform sampler2DArray twTex; uniform sampler2D knArms; uniform float twGlow,twBurn,bannerTime; uniform vec3 twDye; uniform vec4 twAir;
        const vec4 twK[${twStuffs.length}]=vec4[${twStuffs.length}](${row((k) => [k.layer, k.freq, k.bump, k.tone])});
        const vec4 twJ[${twStuffs.length}]=vec4[${twStuffs.length}](${row((k) => [k.rough, k.moss, k.streak, k.joint])});
        mat3 twFrame(vec3 p,vec3 n,vec2 q){
          vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(q),t=dFdy(q);
          vec3 u=cross(b,n),v=cross(n,a),T=u*s.x+v*t.x,B=u*s.y+v*t.y;
          float m=max(max(dot(T,T),dot(B,B)),1e-12);
          return mat3(T*inversesqrt(m),B*inversesqrt(m),n);
        }
        float twHash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4371.5);}\n` + s.fragmentShader
        .replace("#include <lights_phong_pars_fragment>", `
        varying vec3 vViewPosition;
        struct BlinnPhongMaterial{vec3 diffuseColor;vec3 f0;float rough;float ao;};
        void RE_Direct_BlinnPhong(const in IncidentLight L,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 C,const in BlinnPhongMaterial m,inout ReflectedLight o){
          // Light that only grazes a wall is let go: there the shadow map cannot tell the wall from its own shade
          float nl=saturate(dot(N,L.direction)),soft=nl*smoothstep(.0,.16,nl);
          vec3 H=normalize(L.direction+V);
          float nh=saturate(dot(N,H)),nv=saturate(dot(N,V))+1e-4,vh=saturate(dot(V,H));
          float a=m.rough*m.rough,a2=max(a*a,.003),d=nh*nh*(a2-1.)+1.,D=a2/(PI*d*d),G=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-4);
          vec3 F=m.f0+(1.-m.f0)*pow(1.-vh,5.);
          float open=mix(1.,m.ao,.45);
          o.directDiffuse+=L.color*soft*open*BRDF_Lambert(m.diffuseColor);
          o.directSpecular+=L.color*nl*open*min(D*G,1.6)*F;
        }
        void RE_IndirectDiffuse_BlinnPhong(const in vec3 I,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 C,const in BlinnPhongMaterial m,inout ReflectedLight o){
          // Walls are seen from the side the sun does not reach: the light thrown back by ground and neighbours is warm
          vec3 w=inverseTransformDirection(N,viewMatrix);float side=1.-abs(w.y);
          o.indirectDiffuse+=I*mix(vec3(1.),vec3(1.62,1.44,1.20),side*side)*m.ao*BRDF_Lambert(m.diffuseColor);
        }
        #define RE_Direct RE_Direct_BlinnPhong
        #define RE_IndirectDiffuse RE_IndirectDiffuse_BlinnPhong`)
        .replace("#include <color_fragment>", `
        int tM=int(vTwM+.5);
        vec4 tK=twK[tM],tJ=twJ[tM];
        vec3 tW=normalize(vTwN)*(gl_FrontFacing?1.:-1.);
        float tFlat=abs(tW.y),tSide=1.-smoothstep(.30,.72,tFlat),tH=vTwQ.z,tAo=clamp(vTwA.z,0.,1.),tRough=tJ.x,tMetal=0.,tSky=0.;
        vec2 tQ=vTwQ.xy*tK.y;
        vec4 tT=texture(twTex,vec3(tQ,tK.x)),tB=texture(twTex,vec3((tFlat>.75?vTwP.xz:vec2(vTwP.x+vTwP.z,vTwP.y))*.137,16.));
        vec3 tV=clamp(vColor.rgb,0.,1.),tC=tV*tV*2.,tE=vec3(0.); // clamped: at the rim of a sliver the values run past its corners and shone white
        float tDark=dot(tC,vec3(.3,.6,.1));
        if(vTwB.w>.02&&vTwB.w<.19){
          // The owner's colour on a great roof (04tv-livery.js): coloured slate, glazed tile, limewash and ochre. It keeps the light and dark of the stuff it lies on
          float lvT=vTwB.z,lvW=clamp(fwidth(lvT),.004,.2),lvK=vTwA.y;
          if(vTwB.w>.118)lvK*=max(1.-smoothstep(.19-lvW,.19+lvW,lvT),smoothstep(.88-lvW,.88+lvW,lvT)); // only the courses along the eaves and under the ridge
          tC=mix(tC,twDye*clamp(.62+2.5*tDark,.6,1.35),lvK);
        }else if(tM==18){
          vec3 h=texture(knArms,vTwQ.xy).rgb;
          tC=mix(mix(mix(twDye,vec3(.60,.53,.39),h.g),twDye*.30,h.b),vec3(.62,.38,.095),h.r)*tC;
        }else if(tM>=5&&tM<=8)tC*=mix(vec3(1.),clamp(twDye/(dot(twDye,vec3(.3,.6,.1))+.04),vec3(.35),vec3(1.9)),vTwA.y); // a roof only leans towards the army's hue
        else tC*=mix(vec3(1.),twDye,vTwA.y);
        tC*=1.+.13*(vTwS.x-.5);tC*=mix(vec3(1.03,1.,.95),vec3(.97,1.,1.04),vTwS.y);
        // no two roofs of one street were laid in one year
        if(tM>=5&&tM<=8)tC*=(.90+.22*vTwS.y)*mix(vec3(1.09,1.,.89),vec3(.96,1.,1.05),vTwS.x);
        float tTone=(tT.b*2.-1.)*tK.w;
        tC*=max(.05,1.+tTone)*(1.+tTone*vec3(.10,.0,-.13));
        // Joints: lime where the mason pointed them, dark where wood and tile gape
        tC=tJ.w>0.?mix(tC,mix(tC,vec3(.44,.38,.28)*(.75+.5*tB.b)*min(1.4,.35+tDark*2.2),.8),tT.a*tJ.w):tC*(1.+tT.a*tJ.w);
        tC*=.84+.32*tB.r;
        // Rain, damp and moss
        float tLow=tH+(tB.r-.5)*.55+(tB.b-.5)*.35,tDamp=tSide*smoothstep(.62,.02,tLow)*twAir.w;
        float tRain=textureLod(twTex,vec3(vec2(vTwP.x+vTwP.z,vTwP.y*.22)*.23,16.),3.).g;
        // The grain of the stuff itself, for eyes that stand before it; from afar it averages out
        float tFine=texture(twTex,vec3(vTwQ.xy*(tK.y<.2?.19:1.13),16.)).b-.5;tC*=1.+tFine*(tM==16||tM==18?.12:.34);
        tC*=1.-tSide*tJ.z*smoothstep(.50,1.,tRain*.75+.3*tB.r)*(.20+.34*(1.-tAo));
        tC*=mix(vec3(1.),vec3(.60,.57,.48),tDamp*(tM<16||tM==23?1.:0.));
        float tNorth=dot(tW,vec3(.62,.34,-.36)),tMoss=tJ.y*twAir.x*smoothstep(.30,.80,tB.a*.8+tNorth*.42+tDamp*.55*tSide-.16+(tT.a-.4)*.16-.30*tT.b);
        tC=mix(tC,vec3(.105,.112,.036)*(.7+.9*tB.b),min(.85,tMoss));
        tC=mix(tC,vec3(.155,.115,.070)*(.8+.5*tB.b),vTwA.w*smoothstep(.15,.75,tB.b*.6+vTwA.w*.6));
        tC=mix(tC,vec3(.45,.33,.19),twAir.y*smoothstep(.55,1.,tW.y)*(.35+.4*tB.r));
        tC=mix(tC,vec3(.74,.78,.84),twAir.z*smoothstep(.45,.75,tW.y+(tB.b-.5)*.5)*smoothstep(.2,.55,tAo+(tB.r-.5)*.4));
        // Soot from hearth and fire
        tC*=mix(vec3(1.),vec3(.17,.155,.15),clamp(vTwB.x*(.55+.9*tB.b),0.,.92));
        if(twBurn>0.){
          float s=tB.r+.35*(tB.b-.5)-.16*twBurn*smoothstep(.7,2.6,tH),e=.31+twBurn*.36; // fire climbs: the roof is black before the foot of the wall
          tC*=mix(vec3(1.),vec3(.13,.11,.105),(1.-smoothstep(e-.10,e+.10,s))*(.72+.28*twBurn));
        }
        if(tM==16){
          // Small panes in lead, dark by day. At dusk somebody lights a candle behind some of them.
          vec2 g=vTwQ.xy*7.5,w=fwidth(g)*.75+.02;vec2 l=abs(fract(vec2(g.x+g.y,g.x-g.y))-.5);
          float lead=max(smoothstep(.07+w.x+w.y,.05,l.x),smoothstep(.07+w.x+w.y,.05,l.y))*smoothstep(.7,.25,max(w.x,w.y));
          vec2 pane=floor(vec2(g.x+g.y,g.x-g.y)+.5);
          tC=mix(tC*(.7+.6*twHash(pane)),vec3(.03),lead*.85);
          float some=twHash(vTwS*7.+floor(vTwB.z*250.+.5)),lit=step(.30,some)*twGlow*(1.-twBurn);
          tE=vec3(1.,.47,.13)*lit*(.55+.5*some)*(1.-.8*lead)*(.62+.38*twHash(pane+3.))*(.93+.07*sin(bannerTime*3.+some*60.));
          // by day every little pane leans its own way and catches another piece of the sky, more of it the higher the window
          tRough=.12+.3*twHash(pane+9.);tSky=(1.-.8*lead)*(.35+.65*mix(.5,twHash(pane+5.),smoothstep(.7,.25,max(w.x,w.y))))*mix(.42,1.,smoothstep(.5,1.9,tH));
        }else if(tM==17){
          float some=twHash(vTwS*7.+floor(vTwB.z*250.+.5)),lit=step(.22,some)*twGlow*(1.-twBurn);
          tE=vec3(1.,.55,.20)*lit*(.34+.35*some)*(.9+.1*sin(bannerTime*2.+some*60.));
        }else if(tM==19){
          float f=.5+.5*sin(bannerTime*5.+vTwP.x*17.)*sin(bannerTime*3.1+vTwP.z*23.);
          float hot=smoothstep(.30,.75,tB.b*.5+tT.b*.5+f*.22);
          // glow 0: a bed of coals. glow above 0: a tongue of flame, paler toward its foot
          tE=vTwB.z>.004?mix(vec3(1.9,.92,.26),vec3(1.25,.26,.03),vTwB.z)*(.8+.4*f):mix(vec3(.10,.008,.0),vec3(1.7,.42,.07),hot)*(1.-.92*tT.a);tC*=.25;
        }else if(tM==14||tM==21){
          float rust=tM==14?tT.a*.62:0.;tMetal=1.-rust;
          tC=mix(tC,vec3(.15,.075,.036),rust);tRough=mix(tRough,.9,rust);
        }
        diffuseColor.rgb=tC;`)
        .replace("#include <normal_fragment_maps>", `
        #ifdef DOUBLE_SIDED
        if(tM==15)normal*=faceDirection; // a blade of grass is lit like the turf it stands on, from either side
        #endif
        vec3 tN=tT.xyz*2.-1.;tN.z=sqrt(max(.05,1.-dot(tN.xy,tN.xy)));
        normal=normalize(twFrame(-vViewPosition,normal,tQ)*vec3(tN.xy*tK.z,tN.z));`)
        .replace("#include <lights_phong_fragment>", `
        BlinnPhongMaterial material;
        material.diffuseColor=tC*(1.-.8*tMetal);material.f0=mix(vec3(.035),tC,tMetal);material.rough=tRough;material.ao=tAo;`)
        .replace("#include <opaque_fragment>", `
        {
          float nv=saturate(dot(normal,geometryViewDir));
          vec3 r=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix),sky=vec3(.6),land=vec3(.2);
          #if NUM_HEMI_LIGHTS > 0
            sky=hemisphereLights[0].skyColor*RECIPROCAL_PI,land=hemisphereLights[0].groundColor*RECIPROCAL_PI*.6;
          #endif
          vec3 F=material.f0+(max(vec3(1.-tRough),material.f0)-material.f0)*pow(1.-nv,5.);
          outgoingLight+=mix(land,sky*1.15,smoothstep(-.25,.35,r.y))*F*tAo*(1.-.55*tRough);
          outgoingLight+=tE+sky*vec3(1.04,1.,.90)*tSky*.30*(.35+.65*tAo);
        }
        #include <opaque_fragment>
        gl_FragColor.a=1.;`);
    };
    m.customProgramCacheKey = () => "crownvale-mason-7";
    twPaints.set(key, m);
    return m;
  }

  // ----- The pen -----
  // Draws into long shared lists. Lengths are tiles of ground: a man is 1.17 high. Y is up, a wall's face looks along +z.
  var twP = new Float32Array(3 * 32768), twN = new Float32Array(3 * 32768), twU = new Float32Array(2 * 32768), twC = new Uint8Array(3 * 32768), twA = new Uint8Array(4 * 32768), twB = new Uint8Array(4 * 32768), twI = new Uint32Array(3 * 65536);
  function twRoom(v, t) {
    if (v * 3 > twP.length) { const n = Math.max(v, twP.length / 3 * 2 | 0), g = (T, a, k) => { const b = new T(n * k); b.set(a); return b; }; twP = g(Float32Array, twP, 3), twN = g(Float32Array, twN, 3), twU = g(Float32Array, twU, 2), twC = g(Uint8Array, twC, 3), twA = g(Uint8Array, twA, 4), twB = g(Uint8Array, twB, 4); }
    if (t * 3 > twI.length) { const b = new Uint32Array(Math.max(t * 3, twI.length * 2)); b.set(twI), twI = b; }
  }
  var twSrgb = (() => { const t = new Float32Array(256); for (let i = 0; i < 256; i++) { const c = i / 255; t[i] = c < 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); } return t; })();
  function twPen(far = false, seed = 1) {
    let nv = 0, ni = 0, lates = [], s = (seed * 7919 + 13) >>> 0;
    // The place: columns x, y, z and origin
    let m = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
    const S = { mat: 1, r: 1, g: 1, b: 1, dye: 0, ao: 1, wear: 0, soot: 0, wave: 0, glow: 0, run: 0, vary: 0, tone: 1, lv: 0 };
    const p = {
      far, state: S, smokes: [], kids: [], base: 0, realm: "vale", liv: null,
      get count() { return nv; }, get tris() { return ni / 3; },
      rnd: () => (s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296,
      pick: (list) => list[Math.floor(p.rnd() * list.length) % list.length],
      // use(material, colour, options): options dye 0..1 (roofs lean a little towards the army's hue by themselves), wear, soot, wave, glow, run (stone runs on from tile to tile), vary (each piece a little lighter or darker)
      use(mat, hex = 0xffffff, o) {
        const k = twStuff[mat]; if (!k) throw Error("No such stuff: " + mat);
        S.mat = k.id, S.r = twSrgb[hex >> 16 & 255], S.g = twSrgb[hex >> 8 & 255], S.b = twSrgb[hex & 255], S.dye = k.lean || 0, S.wear = 0, S.soot = 0, S.wave = 0, S.glow = 0, S.run = 0, S.lv = 0, S.ao = 1, S.tone = 1, S.vary = mat === "oak" || mat === "board" ? 0.16 : 0.05;
        o && Object.assign(S, o);
        return p;
      },
      set(o) { Object.assign(S, o); return p; },
      // Paint something and come back to the stuff in hand
      keep(fn) { const old = { ...S }; fn(); Object.assign(S, old); return p; },
      at(x, y, z, turn, fn) {
        if (typeof turn === "function") fn = turn, turn = 0;
        const o = m, c = Math.cos(turn), d = Math.sin(turn);
        m = [o[0] * c - o[6] * d, o[1] * c - o[7] * d, o[2] * c - o[8] * d, o[3], o[4], o[5], o[0] * d + o[6] * c, o[1] * d + o[7] * c, o[2] * d + o[8] * c, o[0] * x + o[3] * y + o[6] * z + o[9], o[1] * x + o[4] * y + o[7] * z + o[10], o[2] * x + o[5] * y + o[8] * z + o[11]];
        fn(p), m = o;
        return p;
      },
      // Lean: turn about the x axis, then the z axis
      lean(rx, rz, fn) {
        const o = m; let c = Math.cos(rx), d = Math.sin(rx);
        m = [o[0], o[1], o[2], o[3] * c + o[6] * d, o[4] * c + o[7] * d, o[5] * c + o[8] * d, o[6] * c - o[3] * d, o[7] * c - o[4] * d, o[8] * c - o[5] * d, o[9], o[10], o[11]];
        if (rz) { const q = m; c = Math.cos(rz), d = Math.sin(rz), m = [q[0] * c + q[3] * d, q[1] * c + q[4] * d, q[2] * c + q[5] * d, q[3] * c - q[0] * d, q[4] * c - q[1] * d, q[5] * c - q[2] * d, q[6], q[7], q[8], q[9], q[10], q[11]]; }
        fn(p), m = o;
        return p;
      },
      scale(x, y, z, fn) { const o = m; m = [o[0] * x, o[1] * x, o[2] * x, o[3] * y, o[4] * y, o[5] * y, o[6] * z, o[7] * z, o[8] * z, o[9], o[10], o[11]]; fn(p), m = o; return p; },
      where: (x, y, z) => [m[0] * x + m[3] * y + m[6] * z + m[9], m[1] * x + m[4] * y + m[7] * z + m[10], m[2] * x + m[5] * y + m[8] * z + m[11]],
      smoke(x, y, z) { p.smokes.push(p.where(x, y, z)); },
      // What the household sets out when the house is done (yard, barrels, hens): a building site does not show it before the very end
      late(fn) { const a = ni / 3; fn(p), ni / 3 > a && lates.push([a, ni / 3]); return p; },
      // A moving part: drawn as a mesh of its own after the rest. name: sails, grille
      child(name, at, turn, fn) { p.kids.push({ name, at, turn, fn }); },
      vert(x, y, z, a, b, c, u, v) {
        nv + 1 > twP.length / 3 && twRoom(nv + 1, 0);
        const i = nv * 3, j = nv * 4, t = S.tone;
        twP[i] = m[0] * x + m[3] * y + m[6] * z + m[9], twP[i + 1] = m[1] * x + m[4] * y + m[7] * z + m[10], twP[i + 2] = m[2] * x + m[5] * y + m[8] * z + m[11];
        const e = m[0] * a + m[3] * b + m[6] * c, f = m[1] * a + m[4] * b + m[7] * c, g = m[2] * a + m[5] * b + m[8] * c, l = 1 / (Math.sqrt(e * e + f * f + g * g) || 1);
        twN[i] = e * l, twN[i + 1] = f * l, twN[i + 2] = g * l, twU[nv * 2] = u, twU[nv * 2 + 1] = v;
        const q = (k) => { k = Math.sqrt(k * t * 0.5) * 255; return k > 255 ? 255 : k + 0.5; };
        twC[i] = q(S.r), twC[i + 1] = q(S.g), twC[i + 2] = q(S.b);
        twA[j] = S.mat, twA[j + 1] = S.dye * 255, twA[j + 2] = S.ao * 255, twA[j + 3] = S.wear * 255, twB[j] = S.soot * 255, twB[j + 1] = S.wave * 255, twB[j + 2] = S.glow * 255, twB[j + 3] = S.run ? 255 : 0;
        p.liv && lvInk(p.liv, S, f * l, i, j);
        return nv++;
      },
      face(a, b, c) { ni + 3 > twI.length && twRoom(0, ni / 3 + 1); twI[ni++] = a, twI[ni++] = b, twI[ni++] = c; },
      // Each piece of timber or stone has a tone of its own
      piece() { S.tone = S.vary ? 1 + S.vary * (p.rnd() * 2 - 1) : 1; return p; },
      // Four corners, counter-clockwise from the front. uv: [u0,v0,u1,v1] or measured along the edges.
      quad(a, b, c, d, uv) {
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2], wx = c[0] - b[0], wy = c[1] - b[1], wz = c[2] - b[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        if (nx * nx + ny * ny + nz * nz < 1e-12) nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
        uv ??= [0, 0, Math.hypot(ux, uy, uz), Math.max(Math.hypot(vx, vy, vz), Math.hypot(wx, wy, wz))];
        const i = p.vert(a[0], a[1], a[2], nx, ny, nz, uv[0], uv[1]);
        p.vert(b[0], b[1], b[2], nx, ny, nz, uv[2], uv[1]), p.vert(c[0], c[1], c[2], nx, ny, nz, uv[2], uv[3]), p.vert(d[0], d[1], d[2], nx, ny, nz, uv[0], uv[3]);
        p.face(i, i + 1, i + 2), p.face(i, i + 2, i + 3);
      },
      // A flat many-sided piece, its picture laid on by place: pts [x,y,z], n the way it faces
      poly(pts, n) {
        const first = nv, ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]);
        for (const q of pts) ay > ax && ay > az ? p.vert(q[0], q[1], q[2], n[0], n[1], n[2], q[0], q[2]) : ax > az ? p.vert(q[0], q[1], q[2], n[0], n[1], n[2], q[2], q[1]) : p.vert(q[0], q[1], q[2], n[0], n[1], n[2], q[0], q[1]);
        for (let i = 2; i < pts.length; i++) p.face(first, first + i - 1, first + i);
      },
      // A curved sheet: fn(s, t, o) sets o.x o.y o.z (and o.u o.v), s and t from 0 to 1. Light runs smoothly over it.
      grid(nu, nw, fn, o = {}) {
        const G = [], q = { x: 0, y: 0, z: 0, u: 0, v: 0 }, W = nu + 1;
        for (let j = 0; j <= nw; j++) for (let i = 0; i <= nu; i++) q.u = i / nu, q.v = j / nw, q.t = 1, fn(i / nu, j / nw, q), G.push(q.x, q.y, q.z, q.u, q.v, q.t, S.wave, S.glow);
        const P = (i, j) => (j * W + i) * 8, sign = o.flip ? -1 : 1, first = nv, tone = S.tone;
        for (let j = 0; j <= nw; j++) for (let i = 0; i <= nu; i++) {
          const wrap = o.round, l = P(i > 0 ? i - 1 : wrap ? nu - 1 : i, j), r = P(i < nu ? i + 1 : wrap ? 1 : i, j), d = P(i, j > 0 ? j - 1 : j), u = P(i, j < nw ? j + 1 : j), e = P(i, j);
          const ax = G[r] - G[l], ay = G[r + 1] - G[l + 1], az = G[r + 2] - G[l + 2], bx = G[u] - G[d], by = G[u + 1] - G[d + 1], bz = G[u + 2] - G[d + 2];
          let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
          if (nx * nx + ny * ny + nz * nz < 1e-14) nx = o.nx || 0, ny = o.ny ?? sign, nz = o.nz || 0;
          S.tone = tone * G[e + 5], S.wave = G[e + 6], S.glow = G[e + 7];
          p.vert(G[e], G[e + 1], G[e + 2], nx * sign, ny * sign, nz * sign, G[e + 3], G[e + 4]);
        }
        S.tone = tone;
        for (let j = 0; j < nw; j++) for (let i = 0; i < nu; i++) { const a = first + j * W + i, b = a + 1, c = b + W, d = a + W; o.flip ? (p.face(a, c, b), p.face(a, d, c)) : (p.face(a, b, c), p.face(a, c, d)); }
      },
      // A block standing on y. sides: which faces to draw, by letters l r f b t u (left right front back top under); w2 d2: size at the top
      box(x, y, z, w, h, d, sides = "lrfbt", w2 = w, d2 = d) {
        p.piece();
        const a = w / 2, c = d / 2, e = w2 / 2, g = d2 / 2, Y = y + h, wood = S.mat === 3 || S.mat === 4, long = wood && h >= w * 0.9, side = wood && h >= d * 0.9, off = wood ? p.rnd() * 3 : 0;
        const F = (A, B, C, D, u0, v0, u1, v1, turn) => {
          const i = nv, ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          turn ? (p.vert(A[0], A[1], A[2], nx, ny, nz, v0 + off, u0 + off), p.vert(B[0], B[1], B[2], nx, ny, nz, v0 + off, u1 + off), p.vert(C[0], C[1], C[2], nx, ny, nz, v1 + off, u1 + off), p.vert(D[0], D[1], D[2], nx, ny, nz, v1 + off, u0 + off))
            : (p.vert(A[0], A[1], A[2], nx, ny, nz, u0 + off, v0 + off), p.vert(B[0], B[1], B[2], nx, ny, nz, u1 + off, v0 + off), p.vert(C[0], C[1], C[2], nx, ny, nz, u1 + off, v1 + off), p.vert(D[0], D[1], D[2], nx, ny, nz, u0 + off, v1 + off));
          p.face(i, i + 1, i + 2), p.face(i, i + 2, i + 3);
        };
        for (const k of sides) {
          k === "f" ? F([x - a, y, z + c], [x + a, y, z + c], [x + e, Y, z + g], [x - e, Y, z + g], x - a, y, x + a, Y, long)
            : k === "b" ? F([x + a, y, z - c], [x - a, y, z - c], [x - e, Y, z - g], [x + e, Y, z - g], x + a, y, x - a, Y, long)
            : k === "r" ? F([x + a, y, z + c], [x + a, y, z - c], [x + e, Y, z - g], [x + e, Y, z + g], z + c, y, z - c, Y, side)
            : k === "l" ? F([x - a, y, z - c], [x - a, y, z + c], [x - e, Y, z + g], [x - e, Y, z - g], z - c, y, z + c, Y, side)
            : k === "t" ? F([x - e, Y, z + g], [x + e, Y, z + g], [x + e, Y, z - g], [x - e, Y, z - g], x - e, z + g, x + e, z - g, wood && d2 > w2)
            : F([x - a, y, z - c], [x + a, y, z - c], [x + a, y, z + c], [x - a, y, z + c], x - a, z - c, x + a, z + c, wood && d > w);
        }
        S.tone = 1;
      },
      // A timber from one point to another, w wide and h high
      beam(a, b, w, h = w, ends = true) {
        let X = b[0] - a[0], Y = b[1] - a[1], Z = b[2] - a[2]; const L = Math.hypot(X, Y, Z) || 1e-6;
        X /= L, Y /= L, Z /= L;
        let sx = Z, sy = 0, sz = -X, l = Math.hypot(sx, sz);
        l < 0.02 ? (sx = 1, sz = 0) : (sx /= l, sz /= l);
        const ux = Y * sz - Z * sy, uy = Z * sx - X * sz, uz = X * sy - Y * sx, k = uy < 0 ? -1 : 1, off = p.rnd() * 3;
        p.piece(), w /= 2, h /= 2 * k;
        const c = (e, i, j) => [e[0] + sx * w * i + ux * h * j, e[1] + sy * w * i + uy * h * j, e[2] + sz * w * i + uz * h * j];
        // grain runs along the timber
        const Q = (A, B, C, D) => { const i = nv, ex = B[0] - A[0], ey = B[1] - A[1], ez = B[2] - A[2], fx = D[0] - A[0], fy = D[1] - A[1], fz = D[2] - A[2], t = Math.hypot(fx, fy, fz), nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; p.vert(A[0], A[1], A[2], nx, ny, nz, off, off), p.vert(B[0], B[1], B[2], nx, ny, nz, off + L, off), p.vert(C[0], C[1], C[2], nx, ny, nz, off + L, off + t), p.vert(D[0], D[1], D[2], nx, ny, nz, off, off + t), p.face(i, i + 1, i + 2), p.face(i, i + 2, i + 3); };
        const go = (i, j, q, r) => { const A = c(a, i, j), B = c(b, i, j), C = c(b, q, r), D = c(a, q, r); Q(A, B, C, D); };
        // four long sides, facing outwards
        const out = (i, j, q, r) => { // test the way it faces against its own side
          const A = c(a, i, j), B = c(b, i, j), D = c(a, q, r), ex = B[0] - A[0], ey = B[1] - A[1], ez = B[2] - A[2], fx = D[0] - A[0], fy = D[1] - A[1], fz = D[2] - A[2], M = [(A[0] + D[0]) / 2 - a[0], (A[1] + D[1]) / 2 - a[1], (A[2] + D[2]) / 2 - a[2]];
          (ey * fz - ez * fy) * M[0] + (ez * fx - ex * fz) * M[1] + (ex * fy - ey * fx) * M[2] > 0 ? go(i, j, q, r) : go(q, r, i, j);
        };
        out(-1, 1, 1, 1), out(1, 1, 1, -1), out(1, -1, -1, -1), out(-1, -1, -1, 1);
        if (ends) for (const [e, d] of [[a, -1], [b, 1]]) { const A = c(e, -1, -1), B = c(e, 1, -1), C = c(e, 1, 1), D = c(e, -1, 1), nx = (B[1] - A[1]) * (D[2] - A[2]) - (B[2] - A[2]) * (D[1] - A[1]), ny = (B[2] - A[2]) * (D[0] - A[0]) - (B[0] - A[0]) * (D[2] - A[2]), nz = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); (nx * X + ny * Y + nz * Z) * d > 0 ? p.quad(A, B, C, D) : p.quad(D, C, B, A); }
        S.tone = 1;
      },
      // Round things: profile [[radius, height], ...] turned about the y axis. exact: keeps the number of sides from afar too
      turn(prof, n = 12, o = {}) {
        o.exact || (n = p.seg(n));
        const top = prof[prof.length - 1], arc = o.arc ?? di, a0 = o.from || 0, mid = Math.max(...prof.map((q) => q[0]));
        let run = [0]; for (let i = 1; i < prof.length; i++) run.push(run[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
        const wood = S.mat === 3 || S.mat === 4;
        // soft: one skin instead of bands
        const Q = o.soft && prof.map((_, k) => { const A = prof[Math.max(0, k - 1)], B = prof[Math.min(prof.length - 1, k + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(B[1] - A[1]) / l, (A[0] - B[0]) / l]; });
        for (let k = 0; k + 1 < prof.length; k++) {
          const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], L = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / L, nr = (y1 - y0) / L, i0 = nv;
          for (let i = 0; i <= n; i++) { const a = a0 + arc * i / n, X = Math.sin(a), Z = Math.cos(a), u = a * mid; Q ? (p.vert(X * r0, y0, Z * r0, X * Q[k][0], Q[k][1], Z * Q[k][0], u, run[k]), p.vert(X * r1, y1, Z * r1, X * Q[k + 1][0], Q[k + 1][1], Z * Q[k + 1][0], u, run[k + 1])) : wood ? (p.vert(X * r0, y0, Z * r0, X * nr, ny, Z * nr, run[k], u), p.vert(X * r1, y1, Z * r1, X * nr, ny, Z * nr, run[k + 1], u)) : (p.vert(X * r0, y0, Z * r0, X * nr, ny, Z * nr, u, o.v0 != null ? o.v0 + run[k] : y0 + (y1 === y0 ? run[k] : 0)), p.vert(X * r1, y1, Z * r1, X * nr, ny, Z * nr, u, o.v0 != null ? o.v0 + run[k + 1] : y1 + (y1 === y0 ? run[k + 1] : 0))); }
          for (let i = 0; i < n; i++) { const a = i0 + i * 2; r0 > 1e-4 && p.face(a, a + 2, a + 1), r1 > 1e-4 && p.face(a + 1, a + 2, a + 3); }
        }
        if (o.cap !== false && top[0] > 1e-3) p.poly(Array.from({ length: n }, (_, i) => { const a = a0 + arc * i / n; return [Math.sin(a) * top[0], top[1], Math.cos(a) * top[0]]; }), [0, 1, 0]);
      },
      drum(x, y, z, r, h, n = 10, r2 = r, o) { p.piece(), p.at(x, y, z, () => p.turn([[r, 0], [r2, h]], n, o)), S.tone = 1; },
      seg: (n) => far ? Math.max(4, Math.round(n * 0.62)) : n,
    };
    for (const k of Object.keys(twKit)) p[k] = (...a) => twKit[k](p, ...a);
    // Ends the drawing: shade in the corners, triangles in order of height, a geometry for the card
    p.done = (o = {}) => {
      // The card turns a corner's light by the way round the triangle is drawn: both must agree
      for (let i = 0; i < ni; i += 3) {
        const a = twI[i] * 3, b = twI[i + 1] * 3, c = twI[i + 2] * 3, ux = twP[b] - twP[a], uy = twP[b + 1] - twP[a + 1], uz = twP[b + 2] - twP[a + 2], vx = twP[c] - twP[a], vy = twP[c + 1] - twP[a + 1], vz = twP[c + 2] - twP[a + 2];
        if ((uy * vz - uz * vy) * (twN[a] + twN[b] + twN[c]) + (uz * vx - ux * vz) * (twN[a + 1] + twN[b + 1] + twN[c + 1]) + (ux * vy - uy * vx) * (twN[a + 2] + twN[b + 2] + twN[c + 2]) < 0) { const k = twI[i + 1]; twI[i + 1] = twI[i + 2], twI[i + 2] = k; }
      }
      twShade(nv, ni, o.shade ?? 1, p.base);
      const g = new li(), order = twOrder(ni / 3, lates); lates = [];
      g.setAttribute("position", new qt(twP.slice(0, nv * 3), 3));
      const N = new Int8Array(nv * 3); for (let i = 0; i < nv * 3; i++) N[i] = Math.round(twN[i] * 127);
      g.setAttribute("normal", new Ar(N, 3, true)), g.setAttribute("color", new Xr(twC.slice(0, nv * 3), 3, true)), g.setAttribute("uv", new qt(twU.slice(0, nv * 2), 2));
      g.setAttribute("twA", new Xr(twA.slice(0, nv * 4), 4, true)), g.setAttribute("twB", new Xr(twB.slice(0, nv * 4), 4, true));
      g.setIndex(new (nv < 65536 ? Fc : Nc)(order.index, 1)), g.userData.tops = order.tops;
      g.computeBoundingBox(), g.computeBoundingSphere(), nv = ni = 0, m = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
      return g;
    };
    return p;
  }
  // Triangles from the ground up, so that a building can grow course by course
  function twOrder(n, lates = []) {
    const top = new Float32Array(n), keys = new Uint32Array(n);
    for (let i = 0; i < n; i++) top[i] = Math.max(twP[twI[i * 3] * 3 + 1], twP[twI[i * 3 + 1] * 3 + 1], twP[twI[i * 3 + 2] * 3 + 1]);
    // counted into slots of a hundredth of a tile
    let lo = 1e9, hi = -1e9; for (let i = 0; i < n; i++) lo = Math.min(lo, top[i]), hi = Math.max(hi, top[i]);
    for (const [a, b] of lates) top.fill(hi, a, b);
    const K = 1024, q = (K - 1) / Math.max(1e-6, hi - lo), at = new Uint32Array(K + 1), slot = new Uint16Array(n);
    for (let i = 0; i < n; i++) slot[i] = (top[i] - lo) * q, at[slot[i] + 1]++;
    for (let i = 0; i < K; i++) at[i + 1] += at[i];
    for (let i = 0; i < n; i++) keys[at[slot[i]]++] = i;
    const index = new Uint32Array(n * 3), tops = new Float32Array(n);
    for (let i = 0; i < n; i++) { const k = keys[i]; index[i * 3] = twI[k * 3], index[i * 3 + 1] = twI[k * 3 + 1], index[i * 3 + 2] = twI[k * 3 + 2], tops[i] = top[k]; }
    return { index, tops };
  }
  // Shade where the sky cannot see: the shape is filled into small cells and every corner point looks about it.
  var twCells = new Uint8Array(0);
  var twLook = (() => {
    const out = [];
    for (const [y, n, a] of [[0.95, 1, 0], [0.62, 6, 0.3], [0.12, 8, 0], [-0.45, 5, 0.5], [-0.95, 1, 0]]) { const r = Math.sqrt(1 - y * y); for (let i = 0; i < n; i++) { const t = a + i / n * Math.PI * 2; out.push([Math.sin(t) * r, y, Math.cos(t) * r]); } }
    return out;
  })();
  function twShade(nv, ni, amount, base = 0) {
    if (!amount || !nv) return;
    let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
    for (let i = 0; i < nv * 3; i += 3) { const x = twP[i], y = twP[i + 1], z = twP[i + 2]; x < x0 && (x0 = x), x > x1 && (x1 = x), y < y0 && (y0 = y), y > y1 && (y1 = y), z < z0 && (z0 = z), z > z1 && (z1 = z); }
    const c = Math.max(0.12, Math.cbrt((x1 - x0) * (y1 - y0) * (z1 - z0) / 180000)), W = Math.ceil((x1 - x0) / c) + 3, H = Math.ceil((y1 - y0) / c) + 3, D = Math.ceil((z1 - z0) / c) + 3, n = W * H * D, X = x0 - c, Y = y0 - c, Z = z0 - c, q = 1 / c;
    twCells.length < n ? twCells = new Uint8Array(n) : twCells.fill(0, 0, n);
    const cell = twCells;
    for (let t = 0; t < ni; t += 3) {
      const a = twI[t] * 3, b = twI[t + 1] * 3, d = twI[t + 2] * 3;
      if (twB[twI[t] * 4 + 1]) continue; // cloth in the wind casts no fixed shade
      const ax = twP[a], ay = twP[a + 1], az = twP[a + 2], ux = twP[b] - ax, uy = twP[b + 1] - ay, uz = twP[b + 2] - az, vx = twP[d] - ax, vy = twP[d + 1] - ay, vz = twP[d + 2] - az;
      const N = Math.ceil(Math.max(Math.hypot(ux, uy, uz), Math.hypot(vx, vy, vz)) * q * 1.1) || 1;
      if (N === 1) { cell[((az + (uz + vz) / 3 - Z) * q | 0) * W * H + ((ay + (uy + vy) / 3 - Y) * q | 0) * W + ((ax + (ux + vx) / 3 - X) * q | 0)] = 1; continue; }
      for (let i = 0; i < N; i++) for (let j = 0; j < N - i; j++) { const e = (i + 0.33) / N, f = (j + 0.33) / N; cell[((az + uz * e + vz * f - Z) * q | 0) * W * H + ((ay + uy * e + vy * f - Y) * q | 0) * W + ((ax + ux * e + vx * f - X) * q | 0)] = 1; }
    }
    const steps = [1.1, 2.1, 3.3, 5, 7.5], weigh = [1, 0.85, 0.62, 0.40, 0.2], ground = Math.max(Y, base - c * 0.5);
    for (let i = 0; i < nv; i++) {
      const a = i * 3, nx = twN[a], ny = twN[a + 1], nz = twN[a + 2], x = (twP[a] + nx * c * 0.9 - X) * q, y = (twP[a + 1] + ny * c * 0.9 - Y) * q, z = (twP[a + 2] + nz * c * 0.9 - Z) * q, g = (ground - Y) * q;
      let sum = 0, hid = 0;
      for (const d of twLook) {
        const w = d[0] * nx + d[1] * ny + d[2] * nz;
        if (w < 0.12) continue;
        sum += w;
        for (let k = 0; k < 5; k++) {
          const s = steps[k], v = y + d[1] * s;
          if (v < g) { hid += w * weigh[k] * 0.55; break; }
          const u = x + d[0] * s, r = z + d[2] * s;
          if (u < 0 || r < 0 || u >= W || r >= D || v >= H) break;
          if (cell[(r | 0) * W * H + (v | 0) * W + (u | 0)]) { hid += w * weigh[k]; break; }
        }
      }
      const ao = 1 - amount * 0.86 * Math.min(1, hid / (sum || 1));
      twA[i * 4 + 2] = Math.max(26, twA[i * 4 + 2] * ao);
    }
  }
