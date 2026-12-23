  // ===== The kit =====
  // Everything a town is built from. Each part is also a word of the pen: twKit.wall(p, 3, 2) is p.wall(3, 2).
  // A realm's artist may add parts of their own: twKit.myPagoda = (p, ...) => { ... }, with a name that nobody else uses.
  // Parts stand at the pen's place: use p.at(x, y, z, turn, () => ...) to move them. Walls look along +z, y is up.
  var twOak = 0x6b523a, twOldOak = 0x7d7263, twIron = 0x3a3d40, twDark = 0x15120f;
  // The upper edge of an opening w wide and h high, from right to left, seen from the front.
  // arch: round, point, flat, four (four-centred, Tudor and Persian), ogee, horse (horseshoe), foil (many lobes), or none. A number after a colon bends it:
  // "point:1.1" rise as a share of the width, so also for round, flat, four and ogee; "foil:7" how many lobes; "horse:0.35" how far the circle's middle stands above the capitals, as a share of its radius.
  // Closed shapes for slits and round windows: disc, cross, key (a slot over a round gun port).
  // Gives y: where the arch springs, c: the point everything is seen from, R: radius of its circle, pts. The widest place is always w: a horseshoe is narrower at the door posts.
  var twArch = (w, h, arch, n) => {
    const r = w / 2, [kind, num] = (arch || "").split(":"), k = +num || 0, P = [], H = Math.max(1, Math.round(n / 2));
    if (!kind || kind === "disc" || kind === "cross" || kind === "key") return { kind, y: kind ? h / 2 : h, c: h / 2, R: 0, pts: [[r, h], [-r, h]] };
    let up = r, c = 0, R = 0;
    // one half, from the right foot (r, 0) to the top (0, up); the other half is its mirror
    const half = (f) => { const a = Array.from({ length: H + 1 }, (_, i) => f(i / H)); a[H][0] = 0, P.push(...a, ...a.slice(0, H).reverse().map(([x, y]) => [-x, y])); };
    if (kind === "point") { up = Math.max(0.52, k || 0.866) * w, R = (up * up + r * r) / (2 * r); const e = Math.acos((R - r) / R), q = R; half((t) => [r - q + q * Math.cos(e * t), q * Math.sin(e * t)]), R = 0; }
    else if (kind === "flat") { up = (k || 0.16) * w; half((t) => [r * (1 - t), up * (1 - (1 - t) ** 2)]); }
    else if (kind === "four") {
      // a small circle at the foot, then a long flat one that meets its neighbour in a low point
      up = (k || 0.42) * w; const q = Math.min(0.25 * w, up * 0.6); let lo = 0.3, hi = 1.45;
      for (let i = 0; i < 22; i++) { const f = (lo + hi) / 2; 0.86 / Math.tan(f) * (r - q + q * Math.cos(f)) > up - q * Math.sin(f) ? lo = f : hi = f; }
      const X = r - q + q * Math.cos(lo), Y = q * Math.sin(lo), Z = Y + X * 0.5 / Math.tan(lo);
      half((t) => { if (t < 0.5) return [r - q + q * Math.cos(lo * t * 2), q * Math.sin(lo * t * 2)]; const b = t * 2 - 1, a = 1 - b; return [a * a * X + a * b * X, a * a * Y + 2 * a * b * Z + b * b * up]; });
    } else if (kind === "ogee") { up = (k || 0.8) * w; half((t) => { const a = 1 - t; return [a * a * a * r + 3 * a * a * t * r + 3 * a * t * t * r * 0.13, 3 * a * a * t * up * 0.72 + 3 * a * t * t * up * 0.60 + t * t * t * up]; }); }
    else if (kind === "horse") { const e = Math.asin(Ie(k || 0.5, 0.05, 0.9)); c = r * Math.sin(e), up = r + c, R = r; for (let i = 0; i <= H * 2; i++) { const a = -e + (Math.PI + 2 * e) * i / (H * 2); P.push([r * Math.cos(a), c + r * Math.sin(a)]); } }
    else if (kind === "foil") {
      const m = Math.max(3, k || 5), d = Math.PI / m / 2, q = r * (1 - Math.min(0.25, 0.9 / m)), D = (r * r - q * q) / (2 * (r - q * Math.cos(d))), l = r - D, e = Math.atan2(q * Math.sin(d), q * Math.cos(d) - D), K = Math.max(2, Math.round(n / 3)); R = r;
      for (let i = 0; i < m; i++) for (let j = i ? 1 : 0; j <= K; j++) { const a = d * (2 * i + 1), b = a - e + 2 * e * j / K; P.push([D * Math.cos(a) + l * Math.cos(b), Math.max(0, D * Math.sin(a) + l * Math.sin(b))]); }
    } else { up = (k || 0.5) * w, k && k !== 0.5 || (R = r); for (let i = 0; i <= H * 2; i++) { const a = Math.PI * i / (H * 2); P.push([r * Math.cos(a), up * Math.sin(a)]); } }
    const f = up > h ? h / up : 1, y = h - up * f;
    return { kind, y, c: y + c * f, R: f === 1 ? R : 0, pts: P.map(([a, b]) => [a, y + b * f]) };
  };
  // The whole outline of an opening against the clock, from its left foot on, and the point c inside it from which all of it can be seen
  function twLoop(w, h, arch, n) {
    const A = twArch(w, h, arch, n), r = w / 2, k = A.kind;
    if (k === "disc") return { c: h / 2, pts: Array.from({ length: Math.max(8, n + 2) }, (_, i, m = Math.max(8, n + 2)) => [-Math.sin((i + 0.5) / m * di) * -r, h / 2 - Math.cos((i + 0.5) / m * di) * h / 2]) };
    if (k === "cross") { const t = Math.max(0.018, w * 0.14), c = h * 0.6; return { c, pts: [[-t, 0], [t, 0], [t, c - t], [r, c - t], [r, c + t], [t, c + t], [t, h], [-t, h], [-t, c + t], [-r, c + t], [-r, c - t], [-t, c - t]] }; }
    if (k === "key") { const t = w * 0.17, a = Math.asin(t / r), m = Math.max(6, n), P = []; for (let i = 0; i <= m; i++) { const b = -a - (di - 2 * a) * i / m; P.push([Math.sin(b) * r, r + Math.cos(b) * r]); } return { c: r, pts: [...P, [t, h], [-t, h]] }; }
    const j = A.pts[0][0], P = A.pts; return { c: A.c, arch: A, pts: A.y > 1e-3 ? [[-j, 0], [j, 0], ...P] : P };
  }
  // The edge of an opening q in any wall. F(x, y, o) tells where the face of the wall is: x from the middle of the opening, y from the foot of the wall;
  // it sets o.x o.y o.z, the way it looks o.a o.b o.c and the picture o.u o.v. zb: how deep the hole goes. cuts: upright lines of the wall that meet the opening.
  // Fills what lies between the shape and its frame, lines the hole, puts the door or window at its bottom and voussoirs round the arch.
  function twHole(p, q, F, zb, cuts) {
    const L = twLoop(q.w, q.h, q.arch, p.far ? 4 : 12), P = L.pts, m = P.length, hw = q.w / 2, H = q.h, a = {}, e = 1e-4;
    const V = (x, y) => { F(x, q.y + y, a); return p.vert(a.x, a.y, a.z, a.a, a.b, a.c, a.u, a.v); };
    const side = ([x, y]) => (Math.abs(x - hw) < e ? 1 : 0) | (Math.abs(x + hw) < e ? 2 : 0) | (Math.abs(y - H) < e ? 4 : 0) | (Math.abs(y) < e ? 8 : 0);
    if (q.arch) {
      const out = ([x, y]) => { const dx = x, dy = y - L.c, t = Math.min(Math.abs(dx) > 1e-9 ? hw / Math.abs(dx) : 1e9, Math.abs(dy) > 1e-9 ? (dy > 0 ? H - L.c : L.c) / Math.abs(dy) : 1e9); return t < 1 + 1e-4 ? [x, y] : [dx * t, L.c + dy * t]; };
      for (let i = 0; i < m; i++) {
        const A = P[i], B = P[(i + 1) % m], C = out(A), D = out(B), s = side(C), t = side(D), G = [A], edge = [C];
        if (C === A || Math.hypot(C[0] - A[0], C[1] - A[1]) < e) if ((D === B || Math.hypot(D[0] - B[0], D[1] - B[1]) < e) && s & t) continue;
        s & t || edge.push([(s | t) & 1 ? hw : -hw, (s | t) & 4 ? H : 0]), edge.push(D);
        for (let j = 0; j < edge.length; j++) {
          const E = edge[j], N = edge[j + 1], old = G[G.length - 1]; Math.hypot(E[0] - old[0], E[1] - old[1]) > e && G.push(E);
          if (N && cuts && Math.abs(E[1] - N[1]) < e && (E[1] > H - e || E[1] < e)) cuts.filter((x) => (x - E[0]) * (x - N[0]) < -1e-7).sort((x, y) => (x - y) * (N[0] - E[0])).forEach((x) => G.push([x, E[1]]));
        }
        Math.hypot(B[0] - G[G.length - 1][0], B[1] - G[G.length - 1][1]) > e && G.push(B);
        if (G.length < 3) continue;
        const f = p.count; for (const g of G) V(g[0], g[1]); for (let j = 2; j < G.length; j++) p.face(f, f + j - 1, f + j);
      }
    }
    // the cheeks; light runs smoothly round an arch and breaks at its point
    const N = P.map((A, i) => { const B = P[(i + 1) % m], x = B[0] - A[0], y = B[1] - A[1], l = Math.hypot(x, y) || 1; return [-y / l, x / l, l]; });
    let run = 0; const lit = p.state.ao; q.as === "slit" && (p.state.ao = 0.35);
    for (let i = 0; i < m; i++) {
      const A = P[i], B = P[(i + 1) % m], [nx, ny, l] = N[i], up = Math.abs(nx) > 0.999, mix = (M) => { const d = M[0] * nx + M[1] * ny > 0.72; return d ? [M[0] + nx, M[1] + ny] : [nx, ny]; }, s = mix(N[(i + m - 1) % m]), t = mix(N[(i + 1) % m]);
      if (A[1] < e && B[1] < e && q.y < 0.02) continue;
      const f = p.count; for (const [E, M, w, back] of [[A, s, run, 0], [B, t, run + l, 0], [B, t, run + l, 1], [A, s, run, 1]]) { F(E[0], q.y + E[1], a); const deep = a.z - zb; p.vert(a.x, a.y, back ? zb : a.z, M[0], M[1], 0, up ? (back ? deep : 0) + a.u : w, up ? a.v : back ? deep : 0); }
      p.face(f, f + 1, f + 2), p.face(f, f + 2, f + 3), run += l;
    }
    p.state.ao = lit, F(0, q.y, a); const x = a.x, deep = a.z - zb;
    q.ring && L.arch && p.keep(() => { const [stuff, hex, o] = q.ring; p.use(stuff, hex), twRing(p, L.arch, { hex, stuff, ...o }, (X, Y, g) => F(X, q.y + Y, g)); });
    q.as && q.as !== "none" && p.keep(() => p.at(x, q.y, zb, () => twKit[q.as](p, q.w, q.h, { ...q, deep })));
  }
  // Voussoirs, the wedge stones round an arch A (from twArch), in the stuff in hand: size how high, out how far they stand out of the wall, n how many, hex2 the colour of every other one.
  // F as in twHole, or none for a flat face at z.
  function twRing(p, A, o = {}, F, z = 0) {
    const t = o.size || 0.1, out = o.out ?? 0.014, P = A.pts, m = P.length - 1, run = [0], g = {}, one = { ...p.state }, S = p.state;
    for (let i = 0; i < m; i++) run.push(run[i] + Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]));
    const nor = (i) => { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; };
    const E = P.map(([x, y], i) => { if (A.R) { const l = Math.hypot(x, y - A.c) || 1; return [x / l * (A.R + t), A.c + (y - A.c) / l * (A.R + t)]; } const a = nor(Math.max(0, i - 1)), b = nor(Math.min(m - 1, i)), c = 1 + a[0] * b[0] + a[1] * b[1], k = t / Math.max(0.55, c); return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k]; });
    const all = run[m], sharp = A.kind === "point" || A.kind === "ogee" || A.kind === "four", n = o.n || (sharp ? 2 * Math.max(2, Math.round(all / (t * 1.3))) : 1 + 2 * Math.max(2, Math.round(all / (t * 1.3)))), N = p.far ? Math.min(n, (sharp ? 6 : 7) + (o.hex2 != null ? 6 : 0)) : n, sub = p.far ? 1 : A.kind === "foil" ? 4 : 2, gap = p.far ? 0 : 0.0035;
    const at = (L, s) => { let i = 0; while (i < m - 1 && run[i + 1] < s) i++; const f = Ie((s - run[i]) / (run[i + 1] - run[i] || 1), 0, 1); return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; };
    const put = ([x, y], d, a, b, c, u, v) => { F ? F(x, y, g) : (g.x = x, g.y = y, g.z = z); return p.vert(g.x, g.y, g.z + d, a, b, c, u, v); };
    for (let j = 0; j < N; j++) {
      o.hex2 != null && j % 2 ? p.use(o.stuff || "ashlar", o.hex2) : Object.assign(S, one); S.tone = one.tone * (1 + (p.rnd() - 0.5) * 0.24); const u = j * 0.37;
      const A0 = [], B0 = []; for (let i = 0; i <= sub; i++) { const s = all * j / N + gap + (all / N - 2 * gap) * i / sub; A0.push(at(P, s)), B0.push(at(E, s)); }
      for (let i = 0; i < sub; i++) {
        const a = A0[i], b = A0[i + 1], c = B0[i + 1], d = B0[i], w = (j + i / sub) * all / N, x = (j + (i + 1) / sub) * all / N; const l0 = u + i * (x - w), l1 = l0 + x - w; let f = put(a, out, 0, 0, 1, l0, 0); put(d, out, 0, 0, 1, l0, t), put(c, out, 0, 0, 1, l1, t), put(b, out, 0, 0, 1, l1, 0), p.face(f, f + 1, f + 2), p.face(f, f + 2, f + 3);
        if (p.far) continue;
        const q = all * j / N, r = q + all / N, u0 = i ? 0 : 1, u1 = i + 1 === sub, a1 = u0 ? at(P, q) : a, b1 = u1 ? at(P, r) : b, c1 = u1 ? at(E, r) : c, d1 = u0 ? at(E, q) : d;
        for (const [k, l, s] of [[d1, c1, 1], [a1, b1, -1]]) { const X = (l[1] - k[1]) * s, Y = (k[0] - l[0]) * s; f = put(k, out, X, Y, 0, w, 0), put(k, -0.001, X, Y, 0, w, out), put(l, -0.001, X, Y, 0, x, out), put(l, out, X, Y, 0, x, 0), p.face(f, f + 1, f + 2), p.face(f, f + 2, f + 3); }
      }
    }
    Object.assign(S, one);
  }
  var twKit = {
    // Go round a block w wide and d deep: fn(length, side) with side 0 front, 1 right, 2 back, 3 left
    sides(p, w, d, fn) { for (let k = 0; k < 4; k++) p.at(k === 1 ? w / 2 : k === 3 ? -w / 2 : 0, 0, k === 0 ? d / 2 : k === 2 ? -d / 2 : 0, k === 3 ? -Mt : k * Mt, () => fn(k % 2 ? d : w, k)); },

    // ----- Walls -----
    // A wall face w wide, h high. open: list of { x, y, w, h, arch, deep, as: "door" | "window" | "slit" | "dark" | "none", ring, ... }; x is the middle, y the sill.
    // Openings are real holes with cheeks; the filling is drawn at the bottom of the hole. ring: [stuff, hex, { size, out, n, hex2 }] lays voussoirs round the arch.
    // lean: the wall slopes, its head stands back by so much. taper: both ends close in by so much too, so that four such walls meet (p.room and p.prism do this by themselves).
    wall(p, w, h, o = {}) {
      const open = o.open || [], step = p.far ? 1.3 : o.step || 0.62, lean = o.lean || 0, tp = o.taper || 0, W = w / 2 - tp, X = [-W, W], Y = [0, h];
      h > 0.9 && !p.far && Y.push(0.22, h - 0.2);
      for (const q of open) X.push(q.x - q.w / 2, q.x + q.w / 2), Y.push(q.y, q.y + q.h);
      const lines = (L, lo, hi) => { L = [...new Set(L.map((v) => +v.toFixed(4)))].filter((v) => v >= lo - 1e-4 && v <= hi + 1e-4).sort((a, b) => a - b); const out = [L[0]]; for (let i = 1; i < L.length; i++) { const k = Math.ceil((L[i] - L[i - 1]) / step); for (let j = 1; j <= k; j++) out.push(L[i - 1] + (L[i] - L[i - 1]) * j / k); } return out; };
      const xs = lines(X, -W, W), ys = lines(Y, 0, h);
      for (let j = 0; j + 1 < ys.length; j++) {
        let from = -1;
        for (let i = 0; i < xs.length; i++) {
          const last = i + 1 === xs.length, cx = last ? 0 : (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2, hole = last || open.some((q) => Math.abs(cx - q.x) < q.w / 2 && cy > q.y && cy < q.y + q.h);
          if (hole) { if (from >= 0) twStrip(p, xs, from, i, ys[j], ys[j + 1], lean / h); from = -1; } else if (from < 0) from = i;
        }
        if (tp) for (const s of be) { const a = ys[j], b = ys[j + 1], k = lean / h, c = s * (w / 2 - tp * a / h), d = s * (w / 2 - tp * b / h); p.poly(b > h - 1e-4 ? [[s * W, a, -a * k], [c, a, -a * k], [s * W, b, -b * k]] : [[s * W, a, -a * k], [c, a, -a * k], [d, b, -b * k], [s * W, b, -b * k]], [0, k, 1]); }
      }
      const k = lean / h, F = (q) => (x, y, g) => { g.x = g.u = q.x + x, g.y = g.v = y, g.z = -y * k, g.a = 0, g.b = k, g.c = 1; };
      for (const q of open) twHole(p, q, F(q), -(q.y + q.h) * k - (q.deep ?? 0.12));
      return p;
    },
    // A round wall, r at the foot, h high, seen from outside, with real openings: mill, minaret, apse, stair turret, round tower. In the stuff in hand.
    // open: as in wall, but a: where on the round (0 front, Mt right) in place of x. Doors and windows stand upright at the bottom of their holes, however much the wall slopes.
    // top: the radius at the head, for a wall that slopes. prof: [[radius, y], ...] for a battered foot or a belly. seg: how many flats. arc, from: a part of the round only (an apse: arc Math.PI, from -Mt + the way it looks).
    // Leave a hand's breadth between openings that stand side by side. It has no lid and no inside.
    roundWall(p, r, h, o = {}) {
      const prof = o.prof || [[r, 0], [o.top ?? r, h]], arc = o.arc ?? di, whole = arc > di - 1e-3, n = p.seg(o.seg || 16), step = p.far ? 9 : o.step || 0.9, mid = Math.max(...prof.map((q) => q[0])), wood = p.state.mat === 3 || p.state.mat === 4, bit = arc / n;
      const leg = (y) => { let i = 1; while (i < prof.length - 1 && y > prof[i][1] + 1e-6) i++; return i; }, R = (y, i = leg(y)) => { const [a, b] = prof[i - 1], [c, e] = prof[i]; return e > b ? a + (c - a) * Ie((y - b) / (e - b), 0, 1) : c; }, slope = (i) => prof[i][1] > prof[i - 1][1] ? (prof[i - 1][0] - prof[i][0]) / (prof[i][1] - prof[i - 1][1]) : 0;
      const all = (o.open || []).map((q) => ({ ...q, a: q.a || 0, half: Math.asin(Math.min(0.96, q.w / 2 / Math.min(R(q.y), R(q.y + q.h)))) })), flat = [], open = [];
      // from afar a slit is a dark mark and no hole
      for (const q of all) (p.far && q.as === "slit" ? flat : open).push(q);
      let A0 = o.from ?? -Math.PI;
      if (whole) for (let i = 0; i < 30; i++) { const a = Math.PI + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.2; if (open.every((q) => Math.abs(Math.atan2(Math.sin(q.a - a), Math.cos(q.a - a))) > q.half + 0.12)) { A0 = a; break; } }
      if (whole) for (const q of open) q.a = A0 + ((q.a - A0) % di + di) % di;
      const L = []; for (let i = 0; i <= n; i++) { const a = A0 + bit * i; (i === 0 || i === n || open.every((q) => Math.abs(q.a - a) > q.half + bit * 0.3)) && L.push({ a, x: 0 }); }
      for (const q of open) { const k = q.half * 2 > bit * 1.4 ? 4 : 2; for (let i = 0; i <= k; i++) { const x = q.w * (i / k - 0.5); L.some((l) => l.x === x && Math.abs(l.a - q.a) < 1e-4) || L.push({ a: q.a, x }); } }
      const ang = (l, y) => l.x ? l.a + Math.asin(Ie(l.x / R(y), -0.98, 0.98)) : l.a; L.sort((a, b) => ang(a, h / 2) - ang(b, h / 2));
      const Y = [...new Set([0, h, ...prof.map((q) => q[1]), ...open.flatMap((q) => [q.y, q.y + q.h])].map((v) => +v.toFixed(4)))].filter((v) => v >= 0 && v <= h).sort((a, b) => a - b), ys = [0];
      for (let i = 1; i < Y.length; i++) { const k = Math.ceil((Y[i] - Y[i - 1]) / step); for (let j = 1; j <= k; j++) ys.push(Y[i - 1] + (Y[i] - Y[i - 1]) * j / k); }
      for (let j = 0; j + 1 < ys.length; j++) {
        const y0 = ys[j], y1 = ys[j + 1], ym = (y0 + y1) / 2, i = leg(ym), k = slope(i), first = p.count;
        for (const l of L) for (const y of [y0, y1]) { const a = ang(l, y), q = R(y, i), s = Math.sin(a), c = Math.cos(a); wood ? p.vert(s * q, y, c * q, s, k, c, y, a * mid) : p.vert(s * q, y, c * q, s, k, c, a * mid, y); }
        for (let e = 0; e + 1 < L.length; e++) {
          const a = (ang(L[e], ym) + ang(L[e + 1], ym)) / 2; if (open.some((q) => ym > q.y && ym < q.y + q.h && Math.abs(Math.sin(a - q.a)) * R(ym) < q.w / 2 && Math.cos(a - q.a) > 0)) continue;
          const f = first + e * 2; p.face(f, f + 2, f + 3), p.face(f, f + 3, f + 1);
        }
      }
      for (const q of open) p.at(0, 0, 0, q.a, () => {
        // the face of the wall as it is drawn: flat between two upright lines
        const top = q.y + q.h, X = L.map((l) => ang(l, top) - q.a).filter((a) => Math.abs(a) < q.half + 0.2 && Math.abs(Math.sin(a)) * R(top) < q.w / 2 + 1e-4).map((a) => Math.sin(a) * R(top)), Z = (x, y) => { const c = R(y); return Math.sqrt(Math.max(0, c * c - x * x)); };
        const F = (x, y, g) => { let i = 0; while (i < X.length - 2 && X[i + 1] < x) i++; const a = X[i], b = X[i + 1], f = Ie((x - a) / (b - a || 1), 0, 1), c = R(y), s = Ie(x / c, -1, 1); g.x = x, g.y = y, g.z = Z(a, y) + (Z(b, y) - Z(a, y)) * f, g.a = s, g.b = slope(leg(y)), g.c = Math.sqrt(1 - s * s), g.u = (q.a + Math.asin(s)) * mid, g.v = y; };
        twHole(p, q, F, Math.min(Z(q.w / 2, top), Z(q.w / 2, q.y)) - (q.deep ?? 0.12), X);
      });
      if (flat.length) p.keep(() => { p.use("plaster", 0x0c0b0a, { ao: 0.6 }); for (const q of flat) p.at(0, q.y, 0, q.a, () => { const f = Math.abs(((q.a - A0) % bit + bit) % bit - bit / 2), z = R(q.y + q.h / 2) * Math.cos(bit / 2) / Math.cos(f) + 0.012; q.arch === "cross" ? (p.box(0, 0, z, q.w * 0.24, q.h, 0, "f"), p.box(0, q.h * 0.52, z, q.w, q.w * 0.24, 0, "f")) : p.box(0, 0, z, q.arch ? q.w * 0.6 : q.w, q.h, 0, "f"); }); });
      return p;
    },
    // n flat walls round a middle, r from it to each of them: an eight-sided tower, a pagoda, a battered platform (n 4). fn(length, side) gives the openings; side 0 looks to the front.
    // lean: every wall slopes inwards by so much, and all of them meet at the corners
    prism(p, n, r, h, fn = () => [], o = {}) {
      const t = Math.tan(Math.PI / n), lean = o.lean || 0;
      for (let i = 0; i < n; i++) p.at(Math.sin(i / n * di) * r, 0, Math.cos(i / n * di) * r, i / n * di, () => p.wall(2 * r * t, h, { ...o, open: fn(2 * r * t, i) || [], taper: lean * t }));
      return p;
    },
    // The pointed top of a gable wall, w wide at the foot. step > 0 gives a stair gable
    gable(p, w, rise, o = {}) {
      const n = p.far ? 2 : 4, W = (y) => w / 2 * (1 - y / rise);
      const top = o.cut ? rise * (1 - o.cut) : rise;
      for (let j = 0; j < n; j++) { const a = top * j / n, b = top * (j + 1) / n, A = W(a), B = W(b); for (const s of be) p.poly(B > 0.01 ? [[0, a, 0], [s * A, a, 0], [s * B, b, 0], [0, b, 0]] : [[0, a, 0], [s * A, a, 0], [0, b, 0]], [0, 0, 1]); }
      return p;
    },
    // Four walls. fn(length, side) returns the openings of that side. lean: they slope inwards by so much and still meet
    room(p, w, d, h, fn = () => [], o = {}) {
      p.sides(w, d, (len, k) => p.wall(len, h, { open: fn(len, k) || [], taper: o.lean, ...o }));
      return p;
    },
    // Corner stones: long and short by turns
    quoins(p, w, d, h, o = {}) {
      const s = o.size || 0.17, t = o.high || 0.2, out = o.out ?? 0.022, n = Math.max(1, Math.round(h / t));
      if (p.far) { for (const a of be) for (const b of be) p.box(a * (w / 2 - s * 0.55), 0, b * (d / 2 - s * 0.55), s * 1.2 + out, h, s * 1.2 + out, "lrfb"); return p; }
      for (const a of be) for (const b of be) for (let i = 0; i < n; i++) { const l = i % 2 ? s * 1.75 : s, m = i % 2 ? s : s * 1.75; p.box(a * (w / 2 - l / 2 + out), i * h / n, b * (d / 2 - m / 2 + out), l, h / n - 0.008, m, "lrfbt"); }
      return p;
    },
    // A plinth or a moulding all round
    band(p, w, d, y, high, out = 0.05, sides = "lrfbt") { p.box(0, y, 0, w + out * 2, high, d + out * 2, sides, w + out * 1.4, d + out * 1.4); return p; },

    // Timber framing on a wall face w by h. posts: number of bays or list of x; rails: heights; brace: foot, head, cross, down, none; open: keeps clear of openings
    frame(p, w, h, o = {}) {
      const t = o.size || 0.10, out = o.out ?? 0.03, open = o.open || [], X = twPosts(w, o), rails = o.rails || [h * 0.52], S = p.far ? "f" : "lrftu";
      p.keep(() => {
        o.stuff ? p.use(...o.stuff) : p.use("oak", o.hex || twOak);
        const free = (x0, x1, y0, y1) => !open.some((q) => x1 > q.x - q.w / 2 - 0.01 && x0 < q.x + q.w / 2 + 0.01 && y1 > q.y - 0.01 && y0 < q.y + q.h + 0.01);
        const bar = (x, y, a, b) => p.box(x, y, out / 2 - 0.01, a, b, out + 0.02, S);
        bar(0, 0, w, t * 0.95), bar(0, h - t, w, t);
        const xs = X.filter((x) => free(x - t / 2, x + t / 2, t, h - t) || Math.abs(x) > w / 2 - t);
        for (const x of X) xs.includes(x) ? bar(x, t * 0.9, t * (0.9 + 0.25 * p.rnd()), h - t * 1.85) : open.forEach((q) => { if (x + t / 2 > q.x - q.w / 2 && x - t / 2 < q.x + q.w / 2) { q.y + q.h < h - t * 1.8 && bar(x, q.y + q.h, t * 0.9, h - t - q.y - q.h), q.y > t * 1.8 && bar(x, t * 0.9, t * 0.9, q.y - t); } });
        // jambs beside the openings, a lintel above and a sill below
        for (const q of open) if (!q.arch) { const lo = q.y < 0.05 ? 0 : q.y - t * 0.8; for (const s of be) bar(q.x + s * (q.w / 2 + t * 0.42), Math.max(lo, 0), t * 0.85, q.y + q.h + t * 0.7 - Math.max(lo, 0)); bar(q.x, q.y + q.h, q.w, t * 0.8), q.y > 0.1 && bar(q.x, q.y - t * 0.8, q.w, t * 0.8); }
        const L = [...xs].sort((a, b) => a - b);
        for (const y of rails) for (let i = 0; i + 1 < L.length; i++) {
          let a = L[i] + t / 2, b = L[i + 1] - t / 2;
          for (const q of open) if (y + t > q.y - t && y < q.y + q.h + t) { const l = q.x - q.w / 2 - t * 0.8, r = q.x + q.w / 2 + t * 0.8; if (l > a - 0.02 && l < b) { l - a > 0.05 && bar((a + l) / 2, y - t / 2, l - a, t * 0.85); a = r; } else if (r > a && r < b) a = r; }
          b - a > 0.05 && bar((a + b) / 2, y - t / 2, b - a, t * 0.85);
        }
        // Braces bend like the branch they were cut from
        const bend = (x0, y0, x1, y1, bow) => {
          const N = p.far ? 1 : 3; let q = [x0, y0]; const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
          if (!free(Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1))) return;
          p.piece(); const f0 = p.rnd() * 3, tone = p.state.tone;
          for (let i = 1; i <= N; i++) { const f = i / N, k = 4 * f * (1 - f) * bow, e = [x0 + (x1 - x0) * f + nx * k, y0 + (y1 - y0) * f + ny * k], a = t * 0.42, dx = e[0] - q[0], dy = e[1] - q[1], m = Math.hypot(dx, dy) || 1, ax = -dy / m * a, ay = dx / m * a, z = out - 0.006; p.state.tone = tone, p.quad([q[0] - ax, q[1] - ay, z], [e[0] - ax, e[1] - ay, z], [e[0] + ax, e[1] + ay, z], [q[0] + ax, q[1] + ay, z], [f0 + (i - 1) * m, f0, f0 + i * m, f0 + a * 2]), q = e; }
          p.state.tone = 1;
        };
        const br = o.brace || "foot", low = t, high = h - t, mid = rails.length ? rails[0] : h * 0.6;
        if (br !== "none") for (let i = 0; i + 1 < L.length; i++) {
          const a = L[i], b = L[i + 1], c = b - a, edge = i === 0 || i + 2 === L.length; if (c < 0.3) continue;
          br === "foot" ? edge && (i === 0 ? bend(a + c * 0.92, low, a + 0.02, mid * 1.02, -0.05) : bend(b - c * 0.92, low, b - 0.02, mid * 1.02, 0.05))
            : br === "head" ? edge && (i === 0 ? bend(a, mid, b - 0.04, high, 0.05) : bend(b, mid, a + 0.04, high, -0.05))
            : br === "cross" ? (bend(a, low, b, mid, 0.03), bend(b, low, a, mid, -0.03))
            : br === "arch" ? (bend(a, mid * 0.75, a + c * 0.5, high, 0.09), bend(b, mid * 0.75, b - c * 0.5, high, -0.09))
            : br === "down" ? (i % 2 ? bend(a, high, b, low, 0.02) : bend(b, high, a, low, -0.02)) : 0;
        }
      });
      return p;
    },
    // Close studding: many posts, a sign of money
    studs(p, w, h, o = {}) { return p.frame(w, h, { bays: Math.round(w / (o.gap || 0.27)), size: 0.075, rails: [h * 0.5], brace: "none", ...o }); },
    // An upper floor that stands out: joist ends and brackets under a wall w wide that leans out by j
    // open: the openings of the wall below and below: how high that wall is; then no bracket hangs before a door or a window. posts: where the wall below can carry one (p.block passes all three)
    jetty(p, w, j, o = {}) {
      p.keep(() => {
        p.use("oak", o.hex || twOak);
        const n = p.far ? 0 : Math.round(w / 0.3);
        for (let i = 0; i <= n && n; i++) p.box(-w / 2 + 0.05 + (w - 0.1) * i / n, -0.10, j / 2 - 0.03, 0.075, 0.10, j + 0.12, "lrfu");
        p.box(0, -0.02, j - 0.02, w, 0.11, 0.09, "lrftu");
        for (const x of twPiers(w, o.brackets ?? Math.max(2, Math.round(w / 1.1) + 1), o)) p.far ? p.beam([x, -0.42, 0], [x, -0.06, j * 0.9], 0.07, 0.07, false) : (p.box(x, -0.5, 0.02, 0.09, 0.5, 0.06), p.beam([x, -0.44, 0.03], [x, -0.22, j * 0.36], 0.07, 0.07, false), p.beam([x, -0.24, j * 0.34], [x, -0.08, j * 0.94], 0.07, 0.07, false));
      });
      return p;
    },

    // Timbers of a gable w wide and rise high: a tie, a collar, a king post and struts
    // cut: how much of the point is taken off by a half hip
    gableFrame(p, w, rise, o = {}) {
      const t = o.size || 0.09, z = 0.012, S = p.far ? "f" : "lrftu", top = rise * (1 - (o.cut || 0)), H = (x) => Math.min(top, rise * (1 - Math.abs(x) / (w / 2)));
      if (top < 0.15) return p;
      p.keep(() => {
        o.stuff ? p.use(...o.stuff) : p.use("oak", o.hex || twOak);
        const n = o.posts ?? Math.max(2, Math.round(w / 0.5)), c = o.collar ?? 0.45, beam = o.cut ? top : rise * c;
        p.box(0, -t * 0.3, z, w, t, 0.04, S);
        for (let i = 1; i < n; i++) { const x = -w / 2 + w * i / n, h = Math.min(H(x) - 0.03, Math.abs(x) < 0.05 && !o.cut ? rise : o.tall ? rise : beam); h > 0.1 && p.box(x, 0, z, t * 0.9, h, 0.04, S); }
        o.cut ? p.box(0, top - t, z, w * o.cut + t, t, 0.045, S) : rise > 0.6 && p.box(0, rise * c, z, w * (1 - c) - 0.04, t, 0.04, S);
        if (!p.far && rise > 0.7 && !o.cut) for (const s of be) p.beam([s * w * (1 - c) * 0.36, rise * c + t * 0.5, z + 0.005], [s * w * 0.03, rise * 0.80, z + 0.005], t * 0.8, 0.04, false);
      });
      return p;
    },
    // A whole gabled body, ridge along x: floors from the ground up, then the roof.
    // floors: [{ h, stuff: [name, hex, opts], frame: {...} | false, lean: its walls slope inwards by so much, jet: how far it stands out over the floor below, jetSides: "f" "b" "l" "r", open: (side) => [openings], plinth }]
    // roof: { cover: [name, hex, opts], thatch: true, ...roof options }, or false for open walls, or a flat roof with a parapet:
    // { flat: [name, hex] the floor, parapet: 0.25 its height (0 none), merlons: true for stepped teeth, coping: [name, hex], drains: how many spouts at the front }. top: fn called at the top of the walls. Gives { y, w, d, roof }
    block(p, w, d, floors, roof = {}, o = {}) {
      let y = 0, cx = 0, cz = 0, W = w, D = d;
      const last = floors[floors.length - 1]; let low = null;
      for (const f of floors) {
        const j = f.jet || 0, on = f.jetSides || "fb";
        if (j) {
          const was = [W, D], c = { l: on.includes("l"), r: on.includes("r"), f: on.includes("f"), b: on.includes("b") };
          p.at(cx, y, cz, () => p.sides(was[0], was[1], (len, k) => { if (!c["frbl"[k]]) return; const open = low?.open?.(k, len) || []; p.jetty(len, j, { open, below: low?.h, posts: low?.frame ? twPosts(len, { ...low.frame, ...(low.frameSide?.(k) || {}) }) : void 0, ...f.jetty }); }));
          W += j * (c.l + c.r), D += j * (c.f + c.b), cx += j * (c.r - c.l) / 2, cz += j * (c.f - c.b) / 2;
          p.at(cx, y, cz, () => p.keep(() => { p.use("board", 0x5b4a39, { ao: 0.7 }), p.box(0, -0.012, 0, W, 0.01, D, "u"); }));
        }
        p.at(cx, y, cz, () => {
          p.sides(W, D, (len, k) => {
            const open = f.open?.(k, len) || [];
            f.stuff && p.use(...f.stuff), p.wall(len, f.h, { open, lean: f.lean, taper: f.lean, ...f.wall });
            f.frame && p.frame(len, f.h, { open, ...f.frame, ...(f.frameSide?.(k) || {}) });
            f.more?.(k, len);
          });
          f.quoins && (p.use(...f.quoins), p.quoins(W, D, f.h));
          f.plinth && (p.use(...f.plinth), p.sides(W, D, (len, k) => { const doors = (f.open?.(k, len) || []).filter((q) => q.y < 0.1).sort((a, b) => a.x - b.x); let x = -len / 2 - 0.04; for (const q of [...doors, { x: len / 2 + 0.04, w: 0 }]) { const e = q.x - q.w / 2 - (q.w ? 0.08 : 0); e - x > 0.04 && p.box((x + e) / 2, 0, 0.005, e - x, f.plinthHigh || 0.24, 0.07, "lrft", e - x, 0.03), x = q.x + q.w / 2 + 0.08; } }));
        });
        y += f.h, low = f, f.lean && (W -= 2 * f.lean, D -= 2 * f.lean);
      }
      let R = null;
      if (roof === false || roof.flat) {
        const up = roof ? roof.parapet ?? 0.25 : 0, t = 0.13, wall = last.stuff;
        p.at(cx, y, cz, () => {
          if (roof) p.use(...roof.flat), p.box(0, -0.03, 0, W, 0.03, D, "t");
          if (up) p.sides(W, D, (len, k) => {
            p.use(...wall), p.box(0, 0, -t / 2, len, up, t, "fbt"), roof.merlons && p.at(0, up, 0, () => p.merlons(len, { t, low: 0.02, high: 0.2 }));
            roof.coping && !roof.merlons && (p.use(...roof.coping), p.box(0, up, -t / 2, len + 0.05, 0.05, t + 0.07, "lrfbtu"));
            const n = k ? 0 : roof.drains ?? 2; p.use("oak", twOldOak); if (!p.far) for (let i = 0; i < n; i++) p.box(len * ((i + 0.5) / n - 0.5), 0.02, 0.1, 0.07, 0.05, 0.26, "lrfu");
          });
          R = { top: up, left: W / 2, right: W / 2, at: () => 0, X: W / 2, Z: D / 2 }, o.top?.(R);
        });
        return { y, w: W, d: D, x: cx, z: cz, roof: R };
      }
      const lay = roof.lay ?? (last.frame && !roof.thatch ? 0.055 : 0.02);
      p.at(cx, y, cz, () => {
        const rise = roof.rise ?? D * 0.62, hips = roof.thatch ? (roof.hip !== false ? [1, 1] : [0, 0]) : Array.isArray(roof.hip) ? roof.hip : [roof.hip || 0, roof.hip || 0];
        for (const k of [0, 1]) if (hips[k] < 1) p.at((k ? 1 : -1) * W / 2, 0, 0, (k ? 1 : -1) * Mt, () => {
          const G = roof.gable || last.stuff; p.use(...G);
          const cut = hips[k]; p.gable(D, rise + lay * 0.6, { cut });
          (roof.gableFrame ?? !!last.frame) && p.gableFrame(D, rise, { ...(last.frame ? { size: last.frame.size, hex: last.frame.hex, posts: last.frame.bays > 6 ? Math.round(D / (W / last.frame.bays)) : undefined } : {}), ...(roof.gableFrame === true ? {} : roof.gableFrame), cut });
          roof.gableMore?.(k, D, rise);
        });
        p.at(0, lay, 0, () => { if (roof.thatch) R = p.thatch(W, D, { ...roof, rise }); else p.use(...(roof.cover || ["shingle", 0x83725e])), R = p.roof(W, D, { ...roof, rise }); });
        o.top?.(R);
      });
      return { y, w: W, d: D, x: cx, z: cz, roof: R };
    },

    // ----- Fillings of openings; they stand at the sill, in the bottom of the hole -----
    dark(p, w, h, o) { p.use("plaster", o.hex || twDark, { ao: 0.6 }), twPane(p, w, h, o.arch, 0.002); },
    slit(p, w, h, o) { p.use("plaster", 0x0c0b0a, { ao: 0.5 }), twPane(p, w, h, o.arch, 0.002); },
    // style: plank (default), panel. dye: painted in the army's colour. leaves 1 or 2. ajar: 0..1
    door(p, w, h, o = {}) {
      const deep = o.deep ?? 0.12, f = Math.min(0.09, w * 0.12), two = o.leaves === 2;
      if (o.frame !== false && !o.arch) p.use("oak", o.frameHex || twOak), p.box(-w / 2 + f / 2, 0, deep * 0.5, f, h, deep * 0.9, "lrf"), p.box(w / 2 - f / 2, 0, deep * 0.5, f, h, deep * 0.9, "lrf"), p.box(0, h - f, deep * 0.5, w, f, deep * 0.9, "fu");
      const W = o.arch || o.frame === false ? w : w - f * 2, H = o.arch || o.frame === false ? h : h - f;
      const paint = () => p.use("board", o.dye ? 0xe2dccb : o.hex || 0x6f573e, { dye: o.dye ? 0.92 : 0, wear: 0.10 });
      if (o.ajar) {
        p.use("plaster", twDark, { ao: 0.5 }), twPane(p, W, H, o.arch, 0.002), paint();
        const leaf = two ? W / 2 : W;
        for (const s of two ? be : [-1]) p.at(s * W / 2, 0, 0.02, s * -o.ajar * 1.5, () => { const x = -s * leaf / 2, y = o.arch ? H - w * 0.4 : H - 0.01; p.quad([x - leaf / 2, 0.02, 0], [x + leaf / 2, 0.02, 0], [x + leaf / 2, y, 0], [x - leaf / 2, y, 0], [0.02, 0, 0.02 + y, leaf]); });
      } else {
        paint(), twPane(p, W, H, o.arch, 0.015, true);
        if (!p.far || W > 0.8) {
          p.use("iron", twIron);
          const y = o.arch ? twArch(W, H, o.arch, 2).y : H;
          for (const s of two ? be : [-1]) for (const k of [0.16, 0.80]) p.box(two ? s * W * 0.27 : -W * 0.08, y * k, 0.028, two ? W * 0.42 : W * 0.78, 0.035, 0.012, "ftu");
          if (!p.far) p.box(two ? 0.05 : W * 0.34, H * 0.44, 0.035, 0.05, 0.09, 0.03, "lrftu"), two && (p.use("oak", twOak), p.box(0, 0, 0.022, 0.03, y, 0.014, "lrf"));
        }
      }
      if (o.step !== false) p.use("ashlar", o.stepHex || 0xa39a88, { wear: 0.35 }), p.box(0, -0.03, deep + 0.11, w + 0.22, 0.075, 0.30, "lrft"), deep > 0.05 && p.box(0, 0, deep / 2, w, 0.044, deep, "t");
      return p;
    },
    // Glass behind lead in a frame. mullion: upright bars; transom: a bar across; shutters: 1 painted, 2 bare wood; sill
    window(p, w, h, o = {}) {
      const deep = o.deep ?? 0.12, id = 0.05 + 0.42 * p.rnd(), stone = o.stone, t = stone ? 0.055 : 0.045;
      if (o.paper) p.use("paper", o.paper === true ? 0xe6dcc0 : o.paper, { glow: id }); else p.use("glass", o.glass || 0x3e4a50, { glow: id });
      twPane(p, w, h, o.arch, 0.01);
      stone ? p.use("ashlar", stone === true ? 0xb9b1a0 : stone) : p.use("oak", o.hex || twOak);
      const a = twArch(w, h, o.arch, 2), n = o.mullion ?? (w > 0.5 ? Math.round(w / 0.32) - 1 : 0);
      if (!p.far && !o.arch) { for (const s of be) p.box(s * (w / 2 - t / 2), 0, 0.04, t, h, 0.06, "lrf"); p.box(0, h - t, 0.04, w, t, 0.06, "fu"), p.box(0, 0, 0.04, w, t, 0.06, "ft"); }
      for (let i = 1; i <= n; i++) p.box(-w / 2 + w * i / (n + 1), 0, 0.04, t, o.arch ? (n % 2 && i === (n + 1) / 2 ? h - 0.02 : a.y + (h - a.y) * 0.6) : h, 0.06, "lrf");
      o.transom && p.box(0, h * o.transom, 0.04, w, t, 0.055, "ftu");
      if (o.sill !== false && o.arch !== "disc") p.box(0, -0.055, deep + 0.02, w + 0.13, 0.055, 0.12 + 0.03, "lrftu");
      if (o.shutters) {
        const s1 = (o.leaves || 2) === 2 ? be : [-1], lw = w / 2 * 0.98;
        p.use("board", o.shutters === 1 ? 0xdcd6c4 : 0x74603f, { dye: o.shutters === 1 ? 0.9 : 0 });
        for (const s of s1) p.at(s * (w / 2 + 0.01), 0, deep + 0.015, () => {
          const x = s * lw / 2, back = 0.02 + 0.05 * p.rnd();
          p.piece(), p.quad([x - lw / 2, 0, s < 0 ? back : 0.012], [x + lw / 2, 0, s < 0 ? 0.012 : back], [x + lw / 2, h, s < 0 ? 0.012 : back], [x - lw / 2, h, s < 0 ? back : 0.012], [0, 0, h, lw]), p.state.tone = 1;
          if (!p.far) p.keep(() => { p.use("oak", twOldOak, { dye: o.shutters === 1 ? 0.6 : 0 }); for (const k of [0.16, 0.78]) p.box(x, h * k, back * 0.5 + 0.018, lw * 0.92, 0.035, 0.014 + back * 0.5, "ftu"); });
        });
      }
      return p;
    },

    // ----- Roofs -----
    // Rows of slates, shingles or tiles over any curved sheet: at(u, v, q) sets q.x q.y q.z for u along the eaves, v from the eaves (0) to the ridge (1); q.w is the length along the row.
    // Each row lies on the one below, so its lower edge has a real thickness. The panels of a row share their corners and the way these are lifted: no slit can open between them.
    // loop: the sheet closes round (dome, cone). sharp: flat sides with edges between them (a spire of eight sides). A row that ends in the open gets its end closed.
    rows(p, at, n, nu, o = {}) {
      const S = p.state, t = o.thick ?? twThick(S.mat), tall = o.tall || 0.17, q = { x: 0, y: 0, z: 0, w: 0 };
      const lv = S.lv; S.lv ||= 1;
      if (p.far) { p.grid(o.loop ? nu : Math.max(1, Math.round(nu * 0.35)), Math.max(1, Math.min(n, o.curve ? 6 : 2)), (u, v, g) => { S.glow = v, at(u, v, q), g.x = q.x, g.y = q.y, g.z = q.z, g.u = q.w / tall, g.v = v * n; }, { round: o.loop && !o.sharp }); S.glow = 0, S.lv = lv; return p; }
      const tone = S.tone, W = nu + 1, a = new Float64Array(W * 4), b = new Float64Array(W * 4), f = new Float64Array(nu * 3), g = new Float64Array(W * 3), T = new Float64Array(W), K = 1 / tall;
      const spot = (u, v, L, i) => { at(u, Math.min(1, Math.max(-0.02, v)), q), L[i] = q.x, L[i + 1] = q.y, L[i + 2] = q.z, L[i + 3] = q.w; };
      for (let r = 0; r < n; r++) {
        const v0 = r / n, v1 = (r + 1) / n, v = r % 8; let slip0 = 0;
        for (let i = 0; i < W; i++) { let slip = r ? (p.rnd() - 0.5) * (o.rough ?? 0.10) / n : 0; T[i] = t * (0.8 + 0.5 * p.rnd()), i || (slip0 = slip), o.loop && i === nu && (slip = slip0, T[i] = T[0]); spot(i / nu, v0 - (r ? 0.12 / n : 0) + slip, a, i * 4), spot(i / nu, v1, b, i * 4); }
        S.tone = tone * (0.94 + 0.12 * p.rnd()), S.glow = (r + 0.5) / n;
        for (let i = 0; i < nu; i++) {
          const A = i * 4, B = A + 4; let ux = a[B] - a[A], uy = a[B + 1] - a[A + 1], uz = a[B + 2] - a[A + 2]; ux * ux + uy * uy + uz * uz < 1e-8 && (ux = b[B] - b[A], uy = b[B + 1] - b[A + 1], uz = b[B + 2] - b[A + 2]);
          const wx = b[A] - a[A], wy = b[A + 1] - a[A + 1], wz = b[A + 2] - a[A + 2], nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.hypot(nx, ny, nz) || 1; f[i * 3] = nx / l, f[i * 3 + 1] = ny / l, f[i * 3 + 2] = nz / l;
        }
        for (let i = 0; i < W; i++) { const l = (i ? i - 1 : o.loop ? nu - 1 : 0) * 3, k = (i < nu ? i : o.loop ? 0 : nu - 1) * 3, x = f[l] + f[k], y = f[l + 1] + f[k + 1], z = f[l + 2] + f[k + 2], m = Math.hypot(x, y, z) || 1; g[i * 3] = x / m, g[i * 3 + 1] = y / m, g[i * 3 + 2] = z / m; }
        const low = (i, h, F, e) => p.vert(a[i * 4] + g[i * 3] * h, a[i * 4 + 1] + g[i * 3 + 1] * h, a[i * 4 + 2] + g[i * 3 + 2] * h, F[e], F[e + 1], F[e + 2], a[i * 4 + 3] * K, v + 0.02), high = (i, F, e) => p.vert(b[i * 4] + g[i * 3] * 0.004, b[i * 4 + 1] + g[i * 3 + 1] * 0.004, b[i * 4 + 2] + g[i * 3 + 2] * 0.004, F[e], F[e + 1], F[e + 2], b[i * 4 + 3] * K, v + 0.96);
        const thin = (L, i) => Math.abs(L[i * 4] - L[i * 4 + 4]) + Math.abs(L[i * 4 + 1] - L[i * 4 + 5]) + Math.abs(L[i * 4 + 2] - L[i * 4 + 6]) < 1e-4;
        const pair = (i, k, m, w) => { thin(a, i) || p.face(k, m, w), thin(b, i) || p.face(k, w, k + 1); };
        if (o.sharp) for (let i = 0; i < nu; i++) { const k = low(i, T[i], f, i * 3); high(i, f, i * 3), low(i + 1, T[i + 1], f, i * 3), high(i + 1, f, i * 3), pair(i, k, k + 2, k + 3); }
        else { const k = p.count; for (let i = 0; i < W; i++) low(i, T[i], g, i * 3), high(i, g, i * 3); for (let i = 0; i < nu; i++) pair(i, k + i * 2, k + i * 2 + 2, k + i * 2 + 3); }
        // the lower edge of the row
        const e = p.count; for (let i = 0; i < W; i++) { const A = i * 4, x = a[A] - b[A], y = a[A + 1] - b[A + 1], z = a[A + 2] - b[A + 2]; p.vert(a[A], a[A + 1], a[A + 2], x, y, z, a[A + 3] * K, v + 0.40), p.vert(a[A] + g[i * 3] * T[i], a[A + 1] + g[i * 3 + 1] * T[i], a[A + 2] + g[i * 3 + 2] * T[i], x, y, z, a[A + 3] * K, v + 0.48); }
        for (let i = 0; i < nu; i++) thin(a, i) || (p.face(e + i * 2, e + i * 2 + 2, e + i * 2 + 3), p.face(e + i * 2, e + i * 2 + 3, e + i * 2 + 1));
        if (!o.loop && o.open !== true) for (const [i, d] of [[0, 1], [nu, -1]]) { const A = i * 4, B = A + d * 4, x = a[A] - a[B], y = a[A + 1] - a[B + 1], z = a[A + 2] - a[B + 2], h = T[i], k = p.vert(a[A], a[A + 1], a[A + 2], x, y, z, 0, v + 0.40); p.vert(a[A] + g[i * 3] * h, a[A + 1] + g[i * 3 + 1] * h, a[A + 2] + g[i * 3 + 2] * h, x, y, z, 0.1, v + 0.46), p.vert(b[A] + g[i * 3] * 0.004, b[A + 1] + g[i * 3 + 1] * 0.004, b[A + 2] + g[i * 3 + 2] * 0.004, x, y, z, 1, v + 0.40), p.face(k, k + 1, k + 2); }
      }
      S.tone = tone, S.glow = 0, S.lv = lv;
      return p;
    },
    // A pitched roof over walls w (along the ridge) by d, standing on top of the walls (y 0). The stuff in hand is its cover: slate, shingle, tile, board; turf gives p.turf.
    // rise: height of the ridge. eave, verge: how far it stands out (a full hip stands out by the eave all round). sag: how deep an old ridge hangs. hip: 0 gable, 0.4 half hip, 1 hip (one number or [left, right]).
    // flare: the foot of the roof kicks out. lift: the corners rise (Asia). ends: "barge" boards, "cope" stone, "none". tall: height of a row. rafters: false, or true to show them under lifted eaves too
    // ridge: "tile" (default: capped in the roof's own clay, sawn slate or boards), "lead" a grey roll, "board" two planks and "none". ridgeStuff, ridgeHex, ridgeDye: another stuff or the army's colour, for halls. ridgeSize
    roof(p, w, d, o = {}) {
      const hips = Array.isArray(o.hip) ? o.hip : [o.hip || 0, o.hip || 0], full = hips[0] > 0.9 && hips[1] > 0.9;
      if (p.state.mat === 15 && !hips[0] && !hips[1]) return twKit.turf(p, w, d, o);
      const rise = o.rise ?? d * 0.55, eave = o.eave ?? 0.24, verge = o.verge ?? (full ? eave : 0.16), tan = rise / (d / 2), Z = d / 2 + eave, y0 = -eave * tan, tall = o.tall || 0.17, sag = o.sag ?? 0.03, X = w / 2 + verge, flare = o.flare || 0, lift = o.lift || 0, lean = hips.map((h) => h ? Math.min(o.run ?? 1, X / (h * Z)) : 1);
      const Y = (v) => y0 + (rise - y0) * v + flare * (1 - v) ** 3, end = (k, v) => X - Math.max(0, v - (1 - hips[k])) * Z * lean[k], S = { ...p.state }, T = twThick(S.mat);
      const dip = (x, v) => -sag * v * Math.max(0, 1 - (x / X) ** 2), curl = (e, v) => lift ? lift * Math.max(0, Math.abs(e) * 1.35 - 0.35) ** 3 * (1 - v) ** 2 : 0;
      const len = Math.hypot(Z, rise - y0), n = Math.max(3, Math.round(len / tall)), nu = Math.max(lift ? 6 : 2, Math.round(w / 0.36));
      for (const s of be) p.rows((u, v, q) => { const l = -end(s > 0 ? 0 : 1, v), r = end(s > 0 ? 1 : 0, v), x = l + (r - l) * u, e = r - l > 0.02 ? (x - (l + r) / 2) / ((r - l) / 2) : 0; q.x = s * x, q.z = s * (1 - v) * Z, q.y = Y(v) + dip(x, v) + curl(e, v), q.w = s * x + 40; }, n, nu, { ...o, open: false, tall, curve: flare || lift });
      for (const k of [0, 1]) if (hips[k]) { const s = k ? 1 : -1, v0 = 1 - hips[k], m = Math.max(2, Math.round(n * hips[k])); p.rows((u, t, q) => { const v = v0 + (1 - v0) * t, z = (1 - v) * Z, e = u * 2 - 1; q.z = -s * e * z, q.x = s * end(k, v), q.y = Y(v) + dip(q.x, v) + curl(e, v), q.w = q.z + 40; }, m, Math.max(lift ? 6 : 2, Math.round(d * hips[k] / 0.36)), { ...o, open: false, tall, curve: flare || lift }); }
      // the boards under the eaves follow the tiles from the edge to the head of the wall
      const wood = () => p.use("board", o.under || 0x5d4a38, { ao: 0.8 }), th = o.deep ?? 0.05, bent = !!(lift || flare);
      p.keep(() => {
        wood();
        // side 0 front, 1 right, 2 back, 3 left; e from -1 to 1 along the eave, t from the edge (0) to the wall (1)
        const under = (k) => {
          const long = k % 2 === 0, h = k === 1 ? 1 : 0, s = k === 0 || k === 1 ? 1 : -1, vw = long ? (eave + 0.05) / Z : (verge + 0.05) / (Z * lean[h]), M = lift ? (p.far ? 4 : 8) : 1, N = bent && !p.far ? 2 : 1;
          const at = (e, t) => { const v = Math.min(1, t * vw), r = hips[1] > 0.9 ? end(1, v) : X, l = hips[0] > 0.9 ? end(0, v) : X, x = long ? -l + (l + r) * (e + 1) / 2 : s * end(h, v), z = long ? s * (1 - v) * Z : e * (1 - v) * Z, flat = (Y(0) + curl(e, 0)) * (1 - t) - th * t; return [x, t ? Math.min(flat, Y(v) + dip(x, v) + curl(e, v) - 0.014) : flat, z]; };
          for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i / M * 2 - 1, b = (i + 1) / M * 2 - 1, c = j / N, f = (j + 1) / N; k === 0 || k === 3 ? p.quad(at(a, c), at(a, f), at(b, f), at(b, c)) : p.quad(at(b, c), at(b, f), at(a, f), at(a, c)); }
          // rafter ends
          if (long && !p.far && (o.rafters === true || o.rafters !== false && !lift)) { p.use("oak", o.woodHex || twOak); const c = Math.round(w / 0.42); for (let i = 0; i <= c; i++) { const x = -w / 2 + 0.05 + (w - 0.1) * i / c, e = x / X; p.beam([x, y0 + eave * tan - 0.045, s * (d / 2 - 0.04)], [x, Y(0.02) + curl(e, 0.02) - 0.05, s * (Z - 0.05)], 0.05, 0.07); } wood(); }
        };
        under(0), under(2), hips[1] > 0.9 && under(1), hips[0] > 0.9 && under(3);
      });
      // gable ends
      const ends = o.ends || "barge";
      for (const k of [0, 1]) {
        const s = k ? 1 : -1, v1 = 1 - hips[k]; if (v1 < 0.05) continue;
        const x = s * X, P = (v, e) => [x, Y(v) + curl(1, v) + e, (1 - v) * Z];
        p.keep(() => {
          // the board stands a little higher than the ends of the rows, so that no slate looks over it
          if (ends === "barge") { p.use(o.bargeStuff || "oak", o.bargeHex || twOak, { dye: o.bargeDye || 0, lv: 4 }); const m = bent ? p.far ? 2 : 5 : 1, h = o.barge ?? 0.13, e = (T * 1.25 + 0.006 - h / 2) * Math.hypot(1, tan); for (const t of be) for (let i = 0; i < m; i++) { const a = P(v1 * i / m - (i ? 0 : 0.01), e), b = P(v1 * (i + 1) / m, e); a[2] *= t, b[2] *= t, a[0] += s * 0.008, b[0] += s * 0.008, p.beam(a, b, 0.05, h); } }
          else if (ends === "cope") { p.use(o.copeStuff || "ashlar", o.copeHex || 0xa89f8c); for (const t of be) { const a = P(-0.01, 0.05), b = P(v1, 0.05); a[2] *= t, b[2] *= t, a[0] = b[0] = s * (X - 0.09), p.beam(a, b, 0.22, 0.17), p.box(s * (X - 0.09), a[1] - 0.16, a[2] - t * 0.03, 0.24, 0.24, 0.2); } p.box(s * (X - 0.09), Y(v1) - 0.02, 0, 0.24, 0.2, 0.22); }
        });
      }
      // ridge and hips
      const L = end(0, 1), R = end(1, 1), ridge = o.ridge || "tile", own = o.ridgeHex == null && ridge !== "board" && ridge !== "lead", planks = own && (S.mat === 6 || S.mat === 7 || S.mat === 4), size = o.ridgeSize || (own ? 0.062 : 0.075);
      if (ridge !== "none") {
        // One length of cap from a to b, lying on the roof, its ends closed. slope: how steeply the roof falls away on both sides
        const cap = (a, b, r, slope, on = 0) => {
          // on: another length follows, so this one reaches a little into it
          if (on) b = [0, 1, 2].map((i) => b[i] + (b[i] - a[i]) * Math.min(0.1, 0.014 / (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1)));
          const D = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...D) || 1, N = p.far ? 1 : Math.max(1, Math.round(l / 0.3)), h = Math.hypot(D[0], D[2]) || 1e-6, X1 = -D[2] / h, Z1 = D[0] / h, UX = -D[1] * D[0] / (h * l), UY = h / l, UZ = -D[1] * D[2] / (h * l), roofish = p.state.mat > 4 && p.state.mat < 9 || p.state.mat === 20, k = roofish ? 1 / 0.17 : 1;
          const spot = (f, c, e) => [a[0] + D[0] * f + X1 * c + UX * e, a[1] + D[1] * f + UY * e, a[2] + D[2] * f + Z1 * c + UZ * e];
          for (let i = 0; i < N; i++) {
            const f0 = i / N, f1 = (i + 1) / N + (i + 1 < N ? 0.06 / N : 0), up = p.far ? 0 : 0.010 * (i % 2), first = i === 0, last = i === N - 1; p.piece();
            if (planks) {
              // two sawn slabs leaning on each other
              const q = r * 1.55, y = T * 1.15 + 0.012 + up, foot = y - q * slope, M = [-1, 1];
              for (const s of M) { const A = spot(f0, s * q, foot), B = spot(f1, s * q, foot), C = spot(f1, 0, y), E = spot(f0, 0, y), u = f0 * l * k + i * 1.7; s > 0 ? p.quad(A, B, C, E, [u, 0.1, u + (f1 - f0) * l * k, 0.75]) : p.quad(B, A, E, C, [u, 0.1, u + (f1 - f0) * l * k, 0.75]); if (!p.far) { const F = spot(f0, s * q, foot - 0.026), G = spot(f1, s * q, foot - 0.026); s > 0 ? p.quad(F, G, B, A, [u, 0, u + 1, 0.1]) : p.quad(G, F, A, B, [u, 0, u + 1, 0.1]); } }
              for (const [f, on, s] of [[f0, first, -1], [f1, last, 1]]) on && p.poly([spot(f, -q, foot - 0.026), spot(f, 0, y - 0.03), spot(f, q, foot - 0.026), spot(f, q, foot), spot(f, 0, y), spot(f, -q, foot)], [D[0] * s / l, D[1] * s / l, D[2] * s / l]);
            } else {
              const R1 = r * (0.94 + 0.12 * p.rnd()), M = p.far ? 2 : 5, V = (u) => { const a1 = (u - 0.5) * Math.PI * 1.05; return [Math.sin(a1) * R1 * 1.2, Math.cos(a1) * R1 - R1 * 0.35 + up]; };
              p.grid(M, 1, (u, v, g) => { const [c, e] = V(u), f = v ? f1 : f0, q = spot(f, c, e); g.x = q[0], g.y = q[1], g.z = q[2], roofish ? (g.u = i * 3 + 0.06 + u * 0.88, g.v = i * 5 + 0.12 + v * 0.8) : (g.u = f * l, g.v = u * r * 3); }); // tile and glaze: one tile of the picture for each length, lying along the ridge
              for (const [f, on, s] of [[f0, first, -1], [f1, last, 1]]) on && p.poly(Array.from({ length: M + 1 }, (_, j) => spot(f, ...V(j / M))), [D[0] * s / l, D[1] * s / l, D[2] * s / l]);
            }
            p.state.tone = 1;
          }
        };
        p.keep(() => {
          if (ridge === "board") p.use("oak", o.woodHex || twOldOak); else if (ridge === "lead") p.use("iron", o.ridgeHex ?? 0x7b7f80); else if (!own) p.use(o.ridgeStuff || "tile", o.ridgeHex, { dye: o.ridgeDye || 0 });
          else p.set({ mat: S.mat === 8 || S.mat === 6 ? 10 : S.mat === 7 || S.mat === 4 ? 3 : S.mat, dye: S.mat === 20 ? S.dye : 0, vary: 0.12, tone: 1 });
          p.state.lv = 2;
          const N = sag && !p.far ? Math.max(1, Math.round((L + R) / 0.9)) : 1, top = (x) => Y(1) + dip(x, 1), r = size, q = r * 0.85;
          if (L + R > 0.05) for (let i = 0; i < N; i++) { const x0 = -L + (L + R) * i / N, x1 = -L + (L + R) * (i + 1) / N; ridge === "board" ? p.beam([x0, top(x0) + 0.02, 0], [x1, top(x1) + 0.02, 0], 0.13, 0.08) : cap([x0, top(x0), 0], [x1, top(x1), 0], r, tan, i + 1 < N); }
          for (const k of [0, 1]) if (hips[k]) {
            const s = k ? 1 : -1, v0 = 1 - hips[k], M = bent ? p.far ? 3 : 6 : 1, f = (v, t) => [s * end(k, v), Y(v) + dip(end(k, v), v) + curl(1, v) + 0.006, t * (1 - v) * Z];
            for (const t of be) for (let i = 0; i < M; i++) cap(f(v0 + (1 - v0) * i / M, t), f(v0 + (1 - v0) * (i + 1) / M, t), q, tan * 0.62, i + 1 < M);
            // a knob where ridge and hips meet, one on a pointed roof
            if (k === 0 || L + R > 0.05) p.piece(), p.at(s * end(k, 1), top(end(k, 1)), 0, () => p.turn([[r * 1.35, -r * 1.2], [r * 1.25, r * 0.35], [r * 0.8, r * 0.85], [0, r * 1.0]], 8, { cap: false, soft: true })), p.state.tone = 1;
          }
        });
      }
      Object.assign(p.state, S);
      return { top: Y(1), left: -L, right: R, at: (z) => Y(1 - Math.min(Z, Math.abs(z)) / Z), X, Z };
    },
    // Living turf on birch bark, a thick soft sheet with a ragged grassy edge, kept from sliding by a log along the eaves. Walls w (along the ridge) by d, the wall heads at y 0.
    // The stuff in hand is not used: hex is the colour of the grass (or the turf in hand, when p.roof calls). thick, sag, rise, eave, verge; log: false for none; ends: "barge" or "none"; cross: the gable boards cross over the ridge by so much
    turf(p, w, d, o = {}) {
      const rise = o.rise ?? d * 0.42, eave = o.eave ?? 0.2, verge = o.verge ?? 0.14, th = o.thick ?? 0.15, tan = rise / (d / 2), X = w / 2 + verge, Z = d / 2 + eave, y0 = -eave * tan, sag = o.sag ?? 0.05, l = Math.hypot(1, tan), ox = th * tan / l, oy = th / l, k0 = o.seed || p.rnd() * 9, S = p.state, old = { ...S };
      const wave = (a, b) => Math.sin(a * 2.9 + b * 2.1 + k0) + 0.6 * Math.sin(a * 5.7 - b * 4.3 + k0 * 2) + 0.4 * Math.sin(a * 11.3 + b * 9.1), dip = (x, y) => -sag * Math.max(0, (y - y0) / (rise - y0)) * Math.max(0, 1 - (x / X) ** 2);
      if (S.mat !== 15 || o.hex) p.use("turf", o.hex || 0x65713f, { vary: 0 });
      const grass = { ...S }, hex = (Math.round(Math.pow(S.r, 1 / 2.2) * 255) << 16) | (Math.round(Math.pow(S.g, 1 / 2.2) * 255) << 8) | Math.round(Math.pow(S.b, 1 / 2.2) * 255);
      // the line of the sheet from under the front eave over the ridge to under the back one: [out, up, how much of the bumps]
      const N = p.far ? 3 : 7, one = [[d / 2 - 0.05, -0.03, 0], [Z - 0.02, y0, 0.2], [Z + ox * 0.35 + 0.035, y0 + oy * 0.30, 0.8], [Z + ox * 0.72 + 0.01, y0 + oy * 0.82, 1]], a3 = [Z + ox * 0.55 - 0.06, y0 + oy + 0.07 * tan];
      for (let i = 0; i <= N; i++) { const f = i / N, a = a3[0] * (1 - f); one.push([a, a3[1] + (rise + th * l * 0.98 - a3[1]) * f - 0.05 * Math.exp(-a * a * 60), 1]); }
      const prof = [...one, ...one.slice(0, -1).reverse().map(([a, b, c]) => [-a, b, c])], K = prof.length - 1, run = [0]; for (let i = 1; i <= K; i++) run.push(run[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
      const spot = (x, k) => { const [a, b, m] = prof[k], q = wave(x * 1.3, a * 1.6) * 0.011 * m, rag = k === 2 || k === K - 2 ? 0.022 * Math.sin(x * 17 + k0 + a) + 0.016 * Math.sin(x * 41 + a) : 0; return [x * (1 + (Math.abs(x) > X - 0.01 ? 0.010 * Math.sin(a * 23 + k0) * m : 0)), b + q * 1.6 + dip(x, b) - rag * 0.7, a + Math.sign(a) * (q * 0.5 + rag)]; };
      Object.assign(S, grass), p.grid(p.far ? Math.max(4, Math.round(w / 0.5)) : Math.max(8, Math.round(w / 0.13)), K, (u, t, g) => { const k = Math.round(t * K), x = (u * 2 - 1) * X, q = spot(x, k); g.x = q[0], g.y = q[1], g.z = q[2], g.u = x + 20, g.v = run[k], g.t = k < 2 || k > K - 2 ? 0.42 : (0.98 + 0.10 * wave(x * 0.9 + 3, prof[k][0] * 1.1)) * (k === 2 || k === K - 2 ? 0.80 : 1); });
      // the cut ends: roots and earth
      p.use("soil", 0x53422f, { vary: 0 }); for (const s of be) { const f = p.count, n = [s, 0, 0]; for (let k = 1; k < K; k++) { const [a, b] = prof[k], q = spot(s * X, k), r = Math.min(Z, Math.abs(a)); p.vert(q[0] - s * 0.004, q[1], q[2], ...n, q[2], q[1]), p.vert(s * (X - 0.004), rise - r * tan + dip(X, rise - r * tan), Math.sign(a) * r, ...n, q[2], q[1] - 0.15); } for (let k = 0; k + 2 < K; k++) p.face(f + k * 2, f + k * 2 + 2, f + k * 2 + 3), p.face(f + k * 2, f + k * 2 + 3, f + k * 2 + 1); }
      // bark and boards below
      p.use("board", o.under || 0x5d4a38, { ao: 0.75 }); for (const s of be) p.quad([s * X, y0, s * Z], [-s * X, y0, s * Z], [-s * X, rise, 0], [s * X, rise, 0]);
      p.use("oak", o.woodHex || 0x74634d);
      // The log lies on hooked pegs before the foot of the turf
      if (o.log !== false) for (const s of be) p.at(-X - 0.03, y0 + 0.012, s * (Z + 0.052), () => p.lean(0, -Mt, () => { p.piece(), p.turn([[0, 0], [0.056, 0.002], [0.052, X], [0.056, 2 * X + 0.06], [0, 2 * X + 0.062]], 7, { cap: false }), S.tone = 1; }));
      if (o.log !== false && !p.far) { const n = Math.max(2, Math.round(w / 0.7)); for (const s of be) for (let i = 0; i <= n; i++) { const x = -X + 0.12 + (2 * X - 0.24) * i / n; p.beam([x, y0 + 0.07 * tan - 0.045, s * (Z - 0.08)], [x, y0 - 0.055, s * (Z + 0.10)], 0.04, 0.05), p.beam([x, y0 - 0.06, s * (Z + 0.10)], [x, y0 + 0.075, s * (Z + 0.125)], 0.035, 0.035); } }
      if (o.ends !== "none") { p.use(o.bargeStuff || "oak", o.bargeHex || twOak, { dye: o.bargeDye || 0, lv: 4 }); const c = o.cross || 0; for (const s of be) for (const t of be) p.beam([s * (X + 0.022), y0 - 0.02, t * (Z + 0.02)], [s * (X + 0.022 + (c && t > 0 ? 0.03 : 0)), rise + 0.02 + c * tan, -t * c], 0.045, o.barge ?? 0.15); }
      // grass that stands up along the edges and here and there on the slope
      if (!p.far) {
        const tints = [hex, twMix(hex, 0x9c9550, 0.45), twMix(hex, 0x4d6630, 0.4), twMix(hex, 0xb3a45e, 0.6)];
        const tuft = (x, y, z, h, out) => { p.use("turf", tints[p.rnd() * 4 | 0], { vary: 0 }), S.tone = 1.05 + 0.4 * p.rnd(); for (let i = 0; i < 3; i++) { const a = p.rnd() * di, c = Math.cos(a) * 0.019, e = Math.sin(a) * 0.019, lx = (p.rnd() - 0.5) * 0.09, lz = out * h * 0.8 + (p.rnd() - 0.5) * 0.07, H = h * (0.7 + 0.5 * p.rnd()) * (out ? 0.35 : 1), dx = (p.rnd() - 0.5) * 0.05, f = p.vert(x + dx - c, y, z - e, 0, 1, out * 0.6, 0.1, 0.1); p.vert(x + dx + c, y, z + e, 0, 1, out * 0.6, 0.14, 0.1), p.vert(x + dx + lx, y + H, z + lz, 0, 1, out * 0.6, 0.12, 0.2), p.face(f, f + 1, f + 2); } S.tone = 1; };
        const top = (x, z) => { const a = Math.abs(z), f = 1 - a / a3[0], y = a3[1] + (rise + th * l * 0.98 - a3[1]) * f - 0.05 * Math.exp(-a * a * 60); return y + wave(x * 1.3, z * 1.6) * 0.017 + dip(x, y) - 0.012; };
        for (const s of be) for (let i = 0, n = Math.round(X * 2 / 0.05); i < n; i++) tuft(-X + 2 * X * (i + p.rnd()) / n, y0 + oy * (0.5 + 0.5 * p.rnd()), s * (Z + ox * 0.6 + 0.01), 0.09 + 0.08 * p.rnd(), s);
        for (const s of be) for (let i = 0, n = Math.round(Z * 2 / 0.07); i < n; i++) { const z = -a3[0] + 2 * a3[0] * (i + p.rnd()) / n; tuft(s * (X - 0.02 - 0.03 * p.rnd()), top(X, z), z, 0.06 + 0.06 * p.rnd(), 0); }
        for (let i = 0, n = Math.round(X * Z * 4 * 12); i < n; i++) { const x = (p.rnd() * 2 - 1) * (X - 0.05), z = (p.rnd() * 2 - 1) * a3[0]; tuft(x, top(x, z), z, 0.05 + 0.07 * p.rnd() ** 2, 0); }
      }
      Object.assign(S, old);
      return { top: rise + th * l * 0.98 - 0.05, at: (z) => rise + th * l * 0.98 - Math.min(Z, Math.abs(z)) * tan, left: -X, right: X, X, Z };
    },
    // Straw, thick and round at the eaves. hip: false gives gable ends. The stuff in hand is not used: hex is the colour of the straw.
    thatch(p, w, d, o = {}) {
      const rise = o.rise ?? d * 0.62, eave = o.eave ?? 0.26, verge = o.verge ?? 0.2, th = o.thick ?? 0.17, tan = rise / (d / 2), hex = o.hex || 0xa58c5e, sag = o.sag ?? 0.05, X = w / 2 + verge, Z = d / 2 + eave, y0 = -eave * tan, bump = (a, b) => (Math.sin(a * 3.1 + b * 2.3 + (o.seed || 0)) + 0.6 * Math.sin(a * 6.7 - b * 4.1) + 0.5 * Math.sin(a * 1.3 + b * 7.9)) * 0.012;
      const old = { ...p.state }, l = Math.hypot(1, tan), ox = th * tan / l, oy = th / l;
      // the line of the straw from under the eaves over the round edge to the ridge: [out, up]
      const prof = [[d / 2 - 0.06, -0.03 + 0.06 * tan], [Z - 0.04, y0 + 0.01], [Z + ox * 0.35 + 0.02, y0 + oy * 0.22], [Z + ox * 0.85, y0 + oy * 0.75], [Z + ox * 0.80 - 0.05, y0 + oy + 0.06 * tan]], N = p.far ? 3 : 6;
      for (let i = 1; i <= N; i++) { const f = i / N, a = prof[4]; prof[4 + i] = [a[0] * (1 - f), a[1] + (rise + th * l * 0.92 - a[1]) * f + Math.sin(f * Math.PI) * -0.02]; }
      const run = [0]; for (let i = 1; i < prof.length; i++) run.push(run[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
      const K = prof.length - 1, top = prof[K][1];
      p.use("thatch", hex, { wear: o.old ? 0.25 : 0, vary: 0 });
      if (o.hip !== false) {
        // rings round the house: straight sides with round corners, closing to the ridge
        const nu = p.far ? 28 : 52, end = (o.steep ?? 0.8), ridge = Math.max(0.12, X - Z * end);
        p.grid(nu, K, (s, t, g) => {
          const k = Math.round(t * K), [a, b] = prof[k], f = Math.max(0, a) / Z, hx = ridge + (X - ridge) * f + (k < 4 ? 0 : 0), hz = Math.max(0.004, a), r = Math.min(hz, 0.42 * f + 0.02);
          // walk round the rounded block
          const A = hx - r, B = hz - r, q = Math.PI / 2 * r, per = 4 * (A + B + q); let c = ((s + 0.125) % 1) * per, x, z;
          const legs = [[2 * A, (e) => [e - A, hz]], [q, (e) => { const h = e / (r || 1); return [A + r * Math.sin(h), B + r * Math.cos(h)]; }], [2 * B, (e) => [hx, B - e]], [q, (e) => { const h = e / (r || 1); return [A + r * Math.cos(h), -B - r * Math.sin(h)]; }], [2 * A, (e) => [A - e, -hz]], [q, (e) => { const h = e / (r || 1); return [-A - r * Math.sin(h), -B - r * Math.cos(h)]; }], [2 * B, (e) => [-hx, e - B]], [q, (e) => { const h = e / (r || 1); return [-A - r * Math.cos(h), B + r * Math.sin(h)]; }]];
          for (const [L, at] of legs) { if (c <= L + 1e-9) { [x, z] = at(Math.min(c, L)); break; } c -= L; }
          x ??= 0, z ??= hz;
          const m = k > 1 ? bump(x * 1.4 + z, b * 2 + z) * (k === K ? 0.6 : 1) : 0, dip = -sag * (b - y0) / (top - y0) * Math.max(0, 1 - (x / X) ** 2);
          g.x = x * (1 + m * 0.3), g.y = b + m * 1.4 + dip, g.z = z + (z > 0 ? m : -m), g.u = s * 4 * (X + Z) * 0.94, g.v = run[k], g.t = k < 2 ? 0.62 : 1 + m * 4;
        }, { round: true, ny: 1 });
        var RL = ridge;
      } else {
        for (const s of be) p.grid(p.far ? 3 : Math.max(3, Math.round(w / 0.4)), K, (u, t, g) => { const k = Math.round(t * K), [a, b] = prof[k], x = (u * 2 - 1) * X, m = k > 1 ? bump(x * 1.4 + s, b * 2) : 0; g.x = s * x, g.z = s * a + s * m, g.y = b + m * 1.4 - sag * (b - y0) / (top - y0) * (1 - (x / X) ** 2), g.u = s * x + 20, g.v = run[k], g.t = k < 2 ? 0.62 : 1 + m * 4; });
        // the cut ends
        for (const s of be) for (const t of be) p.grid(1, K - 1, (u, v, g) => { const k = 1 + Math.round(v * (K - 1)), [a, b] = prof[k], under = [Math.max(0, a - ox * 0.9), Math.max(y0, b - th * l * 0.95)]; g.x = s * (X + (u ? -0.05 : 0.0)), g.z = t * (u ? under[0] : a), g.y = u ? under[1] : b, g.u = run[k], g.v = u * 0.25, g.t = 0.72; }, { flip: s * t < 0 });
        for (const s of be) for (const t of be) { const a = prof[1], c = [s * (X - 0.05), 0, 0]; p.set({ tone: 0.5 }), p.quad([c[0], y0, t * Z], [s * (w / 2 - 0.02), y0, t * Z], [s * (w / 2 - 0.02), rise - 0.02, 0], [c[0], rise - 0.02, 0]), p.set({ tone: 1 }); }
        var RL = X;
      }
      // The ridge has a second coat with a cut edge, pinned with hazel
      const cut = (o.ridge ?? 0.3) * (p.liv?.great ? 1.45 : 1), R = RL + (o.hip !== false ? 0.04 : 0.02);
      if (cut) {
        p.use("thatch", o.ridgeHex || twMix(hex, 0xc9b078, 0.35), { vary: 0, lv: 2 });
        const M = p.far ? 4 : Math.max(6, Math.round(R * 2 / 0.13)), yy = (x, z) => top - Math.abs(z) * (top - prof[4][1]) / prof[4][0] - sag * Math.max(0, 1 - (x / X) ** 2);
        for (const s of be) p.grid(M, 2, (u, t, g) => { const x = (u * 2 - 1) * R, i = Math.round(u * M), z = [cut * (p.far ? 0.9 : i % 2 ? 1.08 : 0.78), cut * 0.5, 0][Math.round(t * 2)]; g.x = s * x, g.z = s * z, g.y = yy(x, z) + (t === 0 ? 0.015 : 0.055), g.u = s * x + 9, g.v = 1 - z * 1.2, g.t = t === 0 ? 0.85 : 1.06; });
        if (!p.far) { p.use("oak", 0x8a6c42); for (const s of be) for (const z of [0.2, 0.5]) for (let i = 0; i < 2; i++) p.beam([-R + i * R, yy(-R + i * R, cut * z) + 0.06, s * cut * z], [-R + (i + 1) * R, yy(-R + (i + 1) * R, cut * z) + 0.06, s * cut * z], 0.018, 0.018, false); }
      }
      Object.assign(p.state, old);
      return { top, at: (z) => top - Math.abs(z) * (top - prof[4][1]) / prof[4][0], right: RL, left: -RL, X, Z };
    },
    // A round or many-sided pointed roof. sides: 0 round. flare: how the foot kicks out
    cone(p, r, rise, o = {}) {
      const tall = o.tall || 0.17, eave = o.eave ?? 0.14, R = r + eave, flare = o.flare ?? 0.12, y0 = -eave * 0.8, n = Math.max(4, Math.round(Math.hypot(R, rise) / tall)), N = o.sides || (p.far ? 10 : 18), bell = o.bell || 0;
      const at = (u, v, q) => { const a = (o.sides ? Math.round(u * N) / N : u) * di + (o.sides ? Math.PI / N : 0), k = R * (1 - v) * (1 + bell * Math.sin(v * Math.PI)) + flare * (1 - v) ** 4 * 0.6; q.x = Math.sin(a) * k, q.z = Math.cos(a) * k, q.y = y0 + (rise - y0) * v + flare * 0.35 * (1 - v) ** 4, q.w = a * R * 0.62 + 40; };
      const lv = p.state.lv; p.state.lv = 1;
      p.far ? p.grid(N, 4, (u, v, g) => { const q = {}; p.state.glow = v, at(u, v, q), g.x = q.x, g.y = q.y, g.z = q.z, g.u = q.w / tall, g.v = v * n; }, { round: !o.sides }) : p.rows(at, n, N, { ...o, tall, loop: true, sharp: !!o.sides });
      p.state.glow = 0, p.state.lv = lv;
      p.keep(() => { p.use("board", 0x55432f, { ao: 0.7 }), p.turn([[r * 0.96, y0 * 0.2], [R + flare * 0.55, y0 + flare * 0.32]], N, { cap: false, exact: true, from: o.sides ? Math.PI / N : 0 }); });
      return { top: rise };
    },
    // A dome of radius r, rise high: rows of tiles, or one smooth skin of lead or plaster (plain). bulge 0..1 makes a bulb: it swells over its foot (1.4 r at 1) and runs up into a point; give it a rise of about 2 r
    dome(p, r, rise, o = {}) {
      const b = o.bulge || 0, M = 40, L = [[0, 0, 0]], P = [[1, 0], [1 + 0.30 * b, 0.12], [1 + 0.42 * b, 0.29], [1 + 0.24 * b, 0.49], [0.80, 0.69], [0.41, 0.845], [0.13, 0.94], [0, 1]];
      // the outline as a smooth line through these points, then measured, so that all rows are of one height
      const line = (t) => { if (!b) return [Math.cos(t * Mt), Math.sin(t * Mt)]; const k = Math.min(P.length - 2, t * (P.length - 1) | 0), f = t * (P.length - 1) - k, q = (i) => P[Ie(i, 0, P.length - 1)], A = k ? q(k - 1) : [0.8, -0.07], B = q(k), C = q(k + 1), D = q(k + 2); return [0, 1].map((i) => 0.5 * (2 * B[i] + (C[i] - A[i]) * f + (2 * A[i] - 5 * B[i] + 4 * C[i] - D[i]) * f * f + (3 * B[i] - A[i] - 3 * C[i] + D[i]) * f * f * f)); };
      L[0] = [...line(0), 0]; for (let i = 1; i <= M; i++) { const c = line(i / M), a = L[i - 1]; L.push([Math.max(0, c[0]), c[1], a[2] + Math.hypot((c[0] - a[0]) * r, (c[1] - a[1]) * rise)]); }
      const all = L[M][2], tall = o.tall || 0.17, n = o.n || Math.max(3, Math.round(all / tall));
      const at = (u, v, q) => { const s = v * all; let i = 0; while (i < M - 1 && L[i + 1][2] < s) i++; const f = (s - L[i][2]) / (L[i + 1][2] - L[i][2]), k = r * (L[i][0] + (L[i + 1][0] - L[i][0]) * f), a = u * di; q.x = Math.sin(a) * k, q.z = Math.cos(a) * k, q.y = rise * (L[i][1] + (L[i + 1][1] - L[i][1]) * f), q.w = a * r * 0.8 + 40; };
      const lv = p.state.lv; p.state.lv = 1;
      o.plain ? p.grid(p.seg(22), b ? p.seg(16) : p.seg(9), (u, v, g) => { const q = {}; p.state.glow = v, at(u, v, q), g.x = q.x, g.y = q.y, g.z = q.z, g.u = q.w, g.v = v * all; }, { round: true }) : p.rows(at, n, p.seg(20), { ...o, tall, curve: 1, loop: true });
      p.state.glow = 0, p.state.lv = lv; return p;
    },
    // A small house in the roof with its window. Stand the pen where its face meets the slope (roof.at(z) tells the height there)
    dormer(p, w, h, deep, o = {}) {
      p.keep(() => {
        const s = { ...p.state };
        o.wall ? p.use(...o.wall) : p.use("plaster", 0xd8cbb0);
        p.wall(w, h, { open: [{ x: 0, y: h * 0.18, w: w * 0.62, h: h * 0.70, deep: 0.07, as: "window", ...o.window }] });
        for (const k of be) p.poly([[k * w / 2, 0, 0], [k * w / 2, 0, -deep], [k * w / 2, h, -deep], [k * w / 2, h, 0]], [k, 0, 0]);
        o.frame !== false && p.frame(w, h, { bays: 1, rails: [], brace: "none", size: 0.07, open: [] });
        p.at(0, h, 0, () => { o.wall ? p.use(...o.wall) : p.use("plaster", 0xd8cbb0), p.gable(w, w * 0.55); });
        o.roof?.cover ? p.use(...o.roof.cover) : Object.assign(p.state, s);
        p.at(0, h, -deep / 2, Mt, () => p.roof(deep, w, { rise: w * 0.55, eave: 0.08, verge: 0.06, sag: 0, rafters: false, barge: 0.075, ridgeSize: 0.045, ...o.roof, hip: 0 }));
      });
    },

    // ----- For the south and the east -----
    // A column h high and r thick at the foot, in the stuff in hand. head: "plain" (Tuscan), "leaf" (a basket of leaves), "block" (a cushion); base: false for a post on the bare floor. slab: width of the stone on its head (about 3 r)
    column(p, h, r, o = {}) {
      const n = p.far ? 6 : o.sides || 12, slab = o.slab || r * (o.head === "leaf" ? 3.1 : 2.8), k = slab / (r * 2.9), cap = (o.head === "leaf" ? r * 2.6 : r * 1.5) * Math.max(1, k * 0.85), foot = o.base === false ? 0 : r * 0.9, R = r * k;
      foot && (p.box(0, 0, 0, r * 2.9, foot * 0.5, r * 2.9, "lrfbt"), p.at(0, foot * 0.5, 0, () => p.turn([[r * 1.35, 0], [r * 1.4, foot * 0.25], [r * 1.02, foot * 0.5]], n, { cap: false })));
      p.turn([[r, foot], [r * 1.02, foot + (h - foot) * 0.35], [r * 0.86, h - cap]], n, { cap: false });
      if (o.head === "leaf") p.at(0, h - cap, 0, () => { p.turn([[r * 0.95, 0], [r * 1.0, cap * 0.2], [(r + R) * 0.66, cap * 0.42], [(r + R) * 0.55, cap * 0.46], [R * 1.5, cap * 0.8], [R * 1.25, cap * 0.84]], n, { cap: false }), p.box(0, cap * 0.84, 0, slab, cap * 0.16, slab, "lrfbtu"); });
      else if (o.head === "block") p.at(0, h - cap, 0, () => { const c = cap * 0.62; p.turn([[r * 0.95, 0], [r * 1.0, cap * 0.12], [r * 0.95, cap * 0.16]], n, { cap: false }), p.box(0, cap * 0.14, 0, r * 1.75, c - cap * 0.14, r * 1.75, "lrfbu", slab * 0.92, slab * 0.92), p.box(0, c, 0, slab, cap - c, slab, "lrfbtu"); });
      else p.at(0, h - cap, 0, () => { p.turn([[r * 0.95, 0], [r * 1.0, cap * 0.3], [R * 1.3, cap * 0.62]], n, { cap: false }), p.box(0, cap * 0.62, 0, slab, cap * 0.38, slab, "lrfbtu"); });
      return p;
    },
    // A row of n arches on columns, w wide and h high to the top of the wall over them, t thick, standing free with its middle at z 0. Nothing stands out beyond w.
    // arch: any of twArch ("round", "point", "horse", "foil:5", "ogee", "four"). spring: height of the capitals' top. r: how thick the columns are. post: their stuff, head as in column.
    // ring: [stuff, hex, { hex2, size, out, n }] the voussoirs, false for none (default: the wall's own stone). ends: "pier" stone piers at both ends in place of columns. back: false when nobody sees behind
    arcade(p, w, h, n, o = {}) {
      const t = o.t || 0.2, r = o.r || 0.07, slab = Math.max(t + 0.035, r * 2.8), e = slab / 2, bay = (w - slab) / n, clear = bay - slab * 0.86, kind = o.arch || "round", wall = { ...p.state }, z = t / 2;
      // the widest place of the arch, for a horseshoe swells out over its capitals
      const probe = twArch(1, 9, kind, 8), W = clear / (2 * probe.pts[0][0]), tall = (9 - probe.y) * W, size = o.ring?.[2]?.size || Math.min(0.12, bay * 0.13), spring = o.spring ?? Ie(h - tall - size - 0.08, h * 0.42, h * 0.72), H = spring + Math.min(tall, h - spring - 0.05), A = twArch(W, H, kind, p.far ? 5 : 14), P = A.pts, m = P.length - 1, b = bay / 2;
      if (A.y < spring - 1e-6) { const f = (H - spring) / (H - A.y); for (const q of P) q[1] = spring + (q[1] - A.y) * f; A.c = spring + (A.c - A.y) * f, A.R = 0, A.y = spring; }
      const pier = o.ends === "pier";
      for (let i = 0; i < n; i++) p.at(-w / 2 + e + bay * (i + 0.5), 0, 0, () => {
        for (const s of be) p.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
          if (s < 0 && o.back === false) return;
          // what lies between the arch and the corners of the bay
          const F = [0, 0, 1], c = Math.max(A.c, spring + 0.001), out = ([x, y]) => { const dy = y - c, k = Math.min(Math.abs(x) > 1e-9 ? b / Math.abs(x) : 1e9, Math.abs(dy) > 1e-9 ? (dy > 0 ? h - c : c - spring) / Math.abs(dy) : 1e9); return [x * k, c + dy * k]; };
          const side = (q) => (Math.abs(Math.abs(q[0]) - b) < 1e-4 ? q[0] > 0 ? 1 : 2 : 0) | (Math.abs(q[1] - h) < 1e-4 ? 4 : 0) | (Math.abs(q[1] - spring) < 1e-4 ? 8 : 0);
          for (let j = 0; j < m; j++) { const a = P[j], d = P[j + 1], g = out(a), k = out(d), u = side(g), v = side(k), L = [a, g]; u & v || L.push([(u | v) & 1 ? b : -b, (u | v) & 4 ? h : spring]); L.push(k, d); p.poly(L.map(([x, y]) => [x, y, z]), F); }
          // the feet, down to the capitals
          for (const [q, k] of [[P[0], 1], [P[m], -1]]) { const g = out(q); p.poly([[q[0], q[1], z], g[1] <= spring + 1e-4 ? [g[0], spring, z] : [k * b, spring, z], [k * b, Math.max(g[1], spring), z], [g[0], g[1], z]], F); }
          o.ring !== false && p.keep(() => { o.ring ? p.use(o.ring[0], o.ring[1]) : p.set({ tone: 1.05 }), twRing(p, A, { size, ...(o.ring ? { stuff: o.ring[0], ...o.ring[2] } : {}) }, null, z); });
        });
        // under the arch
        let run = 0; const N = P.slice(1).map((q, j) => { const x = q[0] - P[j][0], y = q[1] - P[j][1], l = Math.hypot(x, y) || 1; return [-y / l, x / l, l]; });
        for (let j = 0; j < m; j++) { const [x, y, l] = N[j], mix = (q) => q && q[0] * x + q[1] * y > 0.72 ? [q[0] + x, q[1] + y] : [x, y], a = mix(N[j - 1]), d = mix(N[j + 1]), f = p.count; for (const [q, M, k, s] of [[P[j], a, run, -1], [P[j + 1], d, run + l, -1], [P[j + 1], d, run + l, 1], [P[j], a, run, 1]]) p.vert(q[0], q[1], s * z, M[0], M[1], 0, k, s * z + z); p.face(f, f + 1, f + 2), p.face(f, f + 2, f + 3), run += l; }
      });
      // the wall over the end columns, its ends and its top
      for (const s of be) { const x = s * (w / 2 - e / 2); for (const k of be) (k > 0 || o.back !== false) && p.poly([[x - e / 2, spring, k * z], [x + e / 2, spring, k * z], [x + e / 2, h, k * z], [x - e / 2, h, k * z]], [0, 0, k]); p.poly([[s * w / 2, spring, -z], [s * w / 2, spring, z], [s * w / 2, h, z], [s * w / 2, h, -z]], [s, 0, 0]); }
      p.box(0, h - 0.001, 0, w, 0.001, t, "t"), pier && (p.box(-w / 2 + e, 0, 0, slab - 0.035, spring, t, "lrfb"), p.box(w / 2 - e, 0, 0, slab - 0.035, spring, t, "lrfb"));
      p.keep(() => { p.use(...(o.post || ["ashlar", 0xc4b8a0])); for (let i = 0; i <= n; i++) p.at(-w / 2 + e + bay * i, 0, 0, () => pier && (i === 0 || i === n) ? p.box(0, spring - 0.07, 0, slab, 0.07, slab, "lrfbtu") : p.column(spring, r, { head: o.head || "plain", slab })); });
      Object.assign(p.state, wall); return p;
    },
    // The bracket sets under an eastern eave, w long, standing out by j and h high, their foot on the wall head
    brackets(p, w, j, h, o = {}) {
      const n = o.n || Math.max(2, Math.round(w / (o.gap || 0.42)));
      p.keep(() => { p.use(o.stuff || "lacquer", o.hex || 0x7a2f22, { dye: o.dye || 0 }); p.box(0, 0, 0.02, w, h * 0.22, 0.07, "lrftu"); for (let i = 0; i <= n; i++) p.at(-w / 2 + w * i / n, h * 0.22, 0, () => { p.box(0, 0, 0.05, 0.11, h * 0.2, 0.13, "lrfb", 0.15, 0.17); p.box(0, h * 0.2, j * 0.32, 0.06, h * 0.17, j * 0.8, "lrfu"); if (!p.far) p.box(0, h * 0.2, 0.05, 0.32, h * 0.17, 0.06, "lrftu"), p.box(0, h * 0.37, j * 0.34, 0.09, h * 0.12, 0.09, "lrf"), p.box(0, h * 0.49, j * 0.34, 0.38, h * 0.17, 0.055, "lrftu"); p.box(0, h * 0.49, j * 0.5, 0.06, h * 0.17, j, "lrfu"); }); p.box(0, h * 0.88, j * 0.9, w + 0.1, h * 0.14, 0.07, "lrfbu"); });
      return p;
    },
    // A screen of thin bars before an opening w by h. style: grid (paper doors), slant (reed and cedar screens), bars (upright)
    lattice(p, w, h, o = {}) {
      p.keep(() => {
        p.use(o.stuff || "oak", o.hex || twOak, { dye: o.dye || 0 }); const g = (o.gap || 0.13) * (p.far ? 2 : 1), t = o.t || 0.018;
        if (o.style === "slant") { const m = Math.ceil((w + h) / (g * 1.4)); for (let i = 1; i < m; i++) { const c = i * g * 1.4 - h / 2 - w / 2, cut = (k) => { const a = Math.max(-w / 2, k < 0 ? -h / 2 - c : c - h / 2), b = Math.min(w / 2, k < 0 ? h / 2 - c : c + h / 2); return [a, b]; }; const [a, b] = cut(1); b - a > 0.02 && (p.beam([a, h / 2 + (c - a) * 1, 0.01], [b, h / 2 + (c - b), 0.01], t, t, false), p.beam([a, h / 2 - (c - a), 0.02], [b, h / 2 - (c - b), 0.02], t, t, false)); } }
        else { const nx = Math.max(2, Math.round(w / g)), ny = o.style === "bars" ? 2 : Math.max(2, Math.round(h / g / 1.25)); for (let i = 1; i < nx; i++) p.box(-w / 2 + w * i / nx, 0, 0.01, t, h, t, "lrf"); for (let j = 1; j < ny; j++) p.box(0, h * j / ny, 0.014, w, t, t, "ftu"); }
        const f = o.frame ?? 0.045; for (const s of be) p.box(s * (w / 2 - f / 2), 0, 0.02, f, h, 0.05, "lrf"); p.box(0, 0, 0.02, w, f, 0.05, "ftu"), p.box(0, h - f, 0.02, w, f, 0.05, "ftu");
      });
      return p;
    },
    // Stepped teeth of the desert, a parapet w long, its outer face at z 0
    merlons(p, w, o = {}) {
      const n = o.n || Math.max(1, Math.round(w / 0.42)), t = o.t || 0.14, low = o.low ?? 0.16, high = o.high || 0.26, k = w / n;
      p.box(0, 0, -t / 2, w, low, t, "fbt"); for (let i = 0; i < n; i++) { const x = -w / 2 + k * (i + 0.5); p.keep(() => { for (let j = 0; j < 3; j++) j === 1 && lvCap(p), p.box(x, low + high * j / 3, -t / 2, k * (0.86 - j * 0.28), high / 3, t, "lrfbt"); }); }
      return p;
    },

    // ----- Chimneys, stairs, battlements -----
    // A stack from y 0 to h. pots: how many; the smoke rises from the first
    chimney(p, w, d, h, o = {}) {
      p.keep(() => {
        o.stuff ? p.use(...o.stuff) : p.use("brick", 0x9a5b41);
        const S = { ...p.state };
        const m = p.far ? 1 : 3; for (let i = 0; i < m; i++) p.set({ soot: i === m - 1 ? 0.18 : 0 }), p.box(0, h * i / m, 0, w, h / m, d, "lrfb");
        p.set({ soot: 0.35 }), p.box(0, h - 0.13, 0, w + 0.09, 0.05, d + 0.09, "lrftu"), p.box(0, h - 0.06, 0, w + 0.05, 0.09, d + 0.05, "lrft");
        const n = o.pots ?? 1;
        for (let i = 0; i < n; i++) { const x = n > 1 ? (i / (n - 1) - 0.5) * (w - 0.18) : 0; p.use("lacquer", o.potHex || 0x9c5a3c, { soot: 0.45 }), p.at(x, h + 0.02, 0, () => p.turn([[0.075, 0], [0.06, 0.10], [0.058, 0.2], [0.075, 0.23], [0.05, 0.235], [0.04, 0.12]], 8, { cap: false })); }
        if (!n) p.set({ soot: 0.5 }), p.sides(w + 0.02, d + 0.02, (l) => { const t = Math.max(0.09, Math.min(w, d) * 0.27); p.box(0, h + 0.02, -t / 2, l, 0.085, t, "fbt"); }), p.use("plaster", 0x2a2622, { soot: 1, ao: 0.5 }), p.box(0, h + 0.022, 0, w - 0.1, 0.012, d - 0.1, "t"); // a rim, and the soot a hand deep in it
        o.quiet || p.smoke(0, h + (n ? 0.3 : 0.1), 0);
        Object.assign(p.state, S);
      });
    },
    steps(p, w, n, rise, run, o = {}) { for (let i = 0; i < n; i++) p.box(0, 0, -run * i - run / 2, w - (o.inset || 0) * i, rise * (i + 1), run + 0.01, "lrft"); return p; },
    // A parapet w long, its outer face at z 0, t thick: a low wall and teeth on it. loops: arrow slits in every other tooth
    crenels(p, w, o = {}) {
      const low = o.low ?? 0.22, high = o.high ?? 0.24, t = o.t ?? 0.16, gap = o.gap ?? 0.26, n = o.n || Math.max(1, Math.round((w + gap) / (0.42 + gap))), tooth = (w - gap * (n - 1)) / n, cap = p.state;
      p.box(0, 0, -t / 2, w, low, t, "lrfbt");
      for (let i = 0; i < n; i++) {
        const x = -w / 2 + tooth / 2 + i * (tooth + gap);
        lvTooth(p, () => p.box(x, low, -t / 2, tooth, high, t, "lrfb")), p.keep(() => { p.set({ tone: 1.06 }), lvCap(p); p.far ? p.box(x, low + high, -t / 2, tooth, 0.012, t, "t") : p.box(x, low + high - 0.012, -t / 2, tooth + 0.05, 0.05, t + 0.05, "lrfbtu", tooth - 0.02, t * 0.6); });
        if (!p.far && o.loops !== false && i % 2 === (n > 2 ? 1 : 0) && tooth > 0.25) p.keep(() => { p.use("plaster", 0x100e0c, { ao: 0.6 }), p.box(x, low * 0.55, -t / 2, 0.035, high * 0.9, t + 0.012, "fb"); });
      }
      return p;
    },
    // Stone brackets that carry a parapet standing out by j (the holes between them look down on the ladder)
    corbels(p, w, j, h, o = {}) {
      const n = o.n || Math.max(2, Math.round(w / (o.gap || 0.32)));
      for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.06 + (w - 0.12) * i / n; p.far ? p.box(x, -h, j / 2, 0.11, h, j, "lrfu", 0.11, j) : (p.box(x, -h, j * 0.17, 0.10, h * 0.36, j * 0.34, "lrfu"), p.box(x, -h * 0.68, j * 0.34, 0.10, h * 0.36, j * 0.68, "lrfu"), p.box(x, -h * 0.35, j * 0.5, 0.11, h * 0.35, j, "lrfu")); }
      if (!p.far && o.arches !== false) for (let i = 0; i < n; i++) { const a = -w / 2 + 0.06 + (w - 0.12) * i / n + 0.05, b = -w / 2 + 0.06 + (w - 0.12) * (i + 1) / n - 0.05, c = (a + b) / 2, r = (b - a) / 2; for (let k = 0; k < 4; k++) { const A = k / 4 * Math.PI, B = (k + 1) / 4 * Math.PI; p.poly([[c - r * Math.cos(A), -h * 0.3 + Math.sin(A) * r * 0.8, j], [c - r * Math.cos(B), -h * 0.3 + Math.sin(B) * r * 0.8, j], [c - r * Math.cos(B), 0.001, j], [c - r * Math.cos(A), 0.001, j]], [0, 0, 1]); } }
      return p;
    },
    // A wooden gallery hung on a wall head: boards, a small roof and brackets, w wide, its face at z j
    hoarding(p, w, h, j, o = {}) {
      p.keep(() => {
        p.use("board", o.hex || 0x75624a), p.at(0, 0, j, () => p.wall(w, h, { step: 0.7, open: Array.from({ length: Math.max(1, Math.round(w / 0.7)) }, (_, i, n = Math.max(1, Math.round(w / 0.7))) => ({ x: -w / 2 + (i + 0.5) * w / n, y: h * 0.52, w: 0.16, h: 0.16, deep: 0.05, as: "dark" })) }));
        p.quad([-w / 2, 0, 0], [w / 2, 0, 0], [w / 2, 0, j], [-w / 2, 0, j]);
        for (const s of be) p.poly([[s * w / 2, 0, 0], [s * w / 2, 0, j], [s * w / 2, h, j], [s * w / 2, h, 0]], [s, 0, 0]);
        p.use("oak", twOak); const n = Math.max(2, Math.round(w / 0.6)); for (let i = 0; i <= n; i++) { const x = -w / 2 + 0.05 + (w - 0.1) * i / n; p.beam([x, -0.36, 0], [x, 0, j - 0.03], 0.07), p.box(x, -0.07, j / 2, 0.08, 0.07, j + 0.12, "lrfu"); }
        o.roof !== false && (p.use("shingle", 0x86796a), p.rows((u, v, q) => { q.x = (u - 0.5) * (w + 0.2), q.z = j + 0.14 - v * (j + 0.24), q.y = h - 0.05 + v * (j * 0.62), q.w = q.x + 20; }, 3, Math.round(w / 0.4), { tall: 0.17 }));
      });
      return p;
    },

    // Teeth round a round tower of radius r
    ringCrenels(p, r, o = {}) {
      const n = o.n || Math.max(5, Math.round(r * 6.28 / 0.52)), low = o.low ?? 0.2, high = o.high ?? 0.22, t = o.t ?? 0.13;
      p.turn([[r, 0], [r, low], [r - t, low], [r - t, 0]], o.seg || 14, { cap: false });
      for (let i = 0; i < n; i++) p.at(0, low, 0, (i + 0.5) / n * di, () => { const w = r * 6.28 / n * 0.56; lvTooth(p, () => p.box(0, 0, r - t / 2, w, high, t + 0.01, "lrfbt")), p.far || p.keep(() => { p.set({ tone: 1.06 }), lvCap(p), p.box(0, high - 0.01, r - t / 2, w + 0.04, 0.04, t + 0.05, "lrfbt"); }); });
      return p;
    },
    // A round tower of radius r and height h: battered foot, string courses, a head that stands out. top: "teeth", "cone", "none"
    // slits: [[a, y, size], ...] where the arrow slits are; slit: their shape: "slot" (default), "cross" (western, 13th century on), "gun" (a round port with a slot over it, 15th century), "none". No slits unless you list them.
    // open: doors and windows as in roundWall: { a, y, w, h, arch, as, ... }
    round(p, r, h, o = {}) {
      const st = o.stuff || ["ashlar", 0xb9ad95], out = o.out ?? 0.07, n = o.seg || 14, K = o.slit || "slot";
      const cuts = K === "none" ? [] : (o.slits || []).map(([a, y, k = 1]) => ({ a, y, as: "slit", deep: 0.05, ...(K === "cross" ? { w: 0.19, h: 0.42 * k, arch: "cross" } : K === "gun" ? { w: 0.17, h: 0.36 * k, arch: "key" } : { w: 0.05, h: 0.36 * k }) }));
      p.use(...st);
      p.roundWall(r, h, { prof: [[r * 1.16, 0], [r * 1.03, 0.42], [r, 0.5], [r, h - 0.3]], seg: n, step: 1.6, open: [...(o.open || []), ...cuts] });
      p.keep(() => {
        p.use(o.trim?.[0] || "ashlar", o.trim?.[1] || 0xb0a58f);
        for (const y of o.strings || [h * 0.5]) p.at(0, y, 0, () => p.turn([[r, 0], [r + 0.035, 0.02], [r + 0.03, 0.07], [r, 0.1]], n, { cap: false }));
        p.at(0, h - 0.3, 0, () => p.turn([[r, 0], [r + out, 0.2], [r + out, 0.3]], n, { cap: o.top !== "cone" }));
        if (!p.far) for (let i = 0; i < Math.round(r * 16); i++) p.at(0, h - 0.34, 0, i / Math.round(r * 16) * di, () => p.box(0, 0, r + out * 0.4, 0.07, 0.17, out * 0.9, "lrfu"));
      });
      if (o.top === "none") return p;
      p.at(0, h, 0, () => {
        if (o.top === "cone") { p.use(...(o.cover || ["slate", 0x5a6875])), p.cone(r + out - 0.02, o.rise || r * 2.6, { eave: 0.10, flare: 0.10, tall: 0.14, ...o.roof }), p.finial(o.rise || r * 2.6, o); }
        else p.use(...st), p.ringCrenels(r + out, o.teeth);
      });
      return p;
    },
    // Lead cap, gilded ball and a little banner of metal. y: where the roof ends
    finial(p, y, o = {}) {
      p.keep(() => {
        p.use("iron", 0x6b7278, { ao: 0.9 }), p.at(0, y - 0.12, 0, () => p.turn([[0.085, 0], [0.04, 0.10], [0.02, 0.2]], 7));
        p.use("gilt", 0xd0a044), p.at(0, y + 0.08, 0, () => p.turn([[0.015, 0], [0.05, 0.035], [0.05, 0.065], [0.012, 0.10], [0.008, 0.30], [0, 0.34]], 7));
        if (o.vane) p.use("cloth", 0xe8e2d4, { dye: 1, vary: 0 }), p.quad([0.01, y + 0.24, 0], [0.24, y + 0.27, 0], [0.24, y + 0.36, 0], [0.01, y + 0.40, 0]);
      });
      return p;
    },
    // A clock with one hand for the hour and one for the minute; r its radius
    clock(p, r) {
      p.keep(() => {
        const disc = (q, z) => p.at(0, 0, z, () => p.lean(Mt, 0, () => p.turn([[q, 0], [0, 0.0005]], p.far ? 14 : 24)));
        p.use("ashlar", 0xb7ac95), p.lean(Mt, 0, () => p.turn([[r * 1.24, 0], [r * 1.22, 0.05], [r * 1.05, 0.05], [r * 1.0, 0.02]], p.far ? 14 : 24, { cap: false }));
        p.use("lacquer", 0xe3e0d6, { dye: 0.9, vary: 0 }), disc(r * 1.02, 0.02), p.use("lacquer", 0xe4d8bd, { vary: 0 }), disc(r * 0.72, 0.026);
        p.use("gilt", 0xd8a94a); for (let i = 0; i < 12; i++) p.at(0, 0, 0.03, () => p.lean(0, i / 12 * di, () => p.box(0, r * 0.77, 0, i % 3 ? 0.022 : 0.036, r * 0.2, 0.008, "f")));
        p.use("iron", 0x1f1d1c); p.at(0, 0, 0.036, () => { p.lean(0, 0.85, () => p.box(0, -0.04, 0, 0.034, r * 0.58, 0.008, "f", 0.014)), p.lean(0, -1.9, () => p.box(0, -0.05, 0, 0.026, r * 0.86, 0.008, "f", 0.01)); }), p.use("gilt", 0xd8a94a), disc(0.035, 0.047);
      });
      return p;
    },
    // A round window with stone petals and coloured glass, r its radius
    rose(p, r, o = {}) {
      p.keep(() => {
        const n = o.n || 8; p.use("glass", o.glass || 0x4a5f86, { glow: 0.31 }), p.at(0, 0, 0.012, () => p.lean(Mt, 0, () => p.turn([[r, 0], [0, 0.0005]], 16)));
        p.use("ashlar", o.stone || 0xbcb19a), p.lean(Mt, 0, () => p.turn([[r * 1.18, 0], [r * 1.16, 0.06], [r * 0.98, 0.07], [r * 0.92, 0.02]], p.far ? 12 : 22, { cap: false }));
        for (let i = 0; i < n; i++) p.lean(0, i / n * di, () => p.box(0, r * 0.2, 0.03, 0.03, r * 0.76, 0.035, "lrf"));
        p.lean(Mt, 0, () => p.turn([[r * 0.26, 0], [r * 0.25, 0.05], [r * 0.17, 0.05], [r * 0.15, 0.0]], 10, { cap: false }));
      });
      return p;
    },
    // A horse looking out over its door
    horse(p, hex = 0x6e4a30) {
      p.keep(() => {
        p.use("cloth", hex, { vary: 0 }), p.loft([[0.55, -0.44, 0.115, 0.19], [0.78, -0.24, 0.085, 0.165], [0.98, -0.06, 0.066, 0.12], [1.035, 0.03, 0.07, 0.105], [0.985, 0.13, 0.068, 0.095], [0.90, 0.25, 0.052, 0.068], [0.845, 0.33, 0.046, 0.056], [0.815, 0.375, 0.034, 0.036]], 9);
        for (const s of be) p.at(s * 0.045, 1.10, 0.0, 0, () => p.turn([[0.022, 0], [0.016, 0.055], [0, 0.10]], 4));
        p.use("cloth", 0x231a14, { vary: 0 });
        for (let i = 0; i < 4; i++) { const t = i / 4, u = t + 0.27; p.beam([0, 0.77 + 0.40 * t, -0.50 + 0.43 * t], [0, 0.77 + 0.40 * u, -0.50 + 0.43 * u], 0.035, 0.10); }
        if (!p.far) { for (const s of be) p.box(s * 0.062, 1.0, 0.09, 0.014, 0.022, 0.026, "lrfbt"); p.use("oak", 0x4a3222); for (const z of [[0.93, 0.2, 0.122, 0.17], [1.02, 0.02, 0.15, 0.22]]) p.at(0, z[0], z[1], 0, () => p.lean(0.62, 0, () => p.box(0, -z[3] / 2, 0, z[2], z[3], 0.016, "lrfbtu"))); }
      });
    },
    // A skin drawn over oval hoops that stand along a line in the plane x = 0: [y, z, half width, half height] each
    loft(p, hoops, n = 8, o = {}) {
      const m = hoops.length - 1, T = hoops.map((_, i) => { const a = hoops[Math.max(0, i - 1)], b = hoops[Math.min(m, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
      p.grid(p.seg(n), m, (u, v, g) => { const i = Math.round(v * m), h = hoops[i], a = u * di, c = Math.cos(a) * h[3], t = T[i]; g.x = Math.sin(a) * h[2], g.y = h[0] + c * t[1], g.z = h[1] - c * t[0], g.u = a * h[2], g.v = v * m * 0.12; }, { round: true });
      if (o.cap !== false) for (const i of [0, m]) { const h = hoops[i], t = T[i], s = i ? 1 : -1; p.poly(Array.from({ length: p.seg(n) }, (_, k) => { const a = k / p.seg(n) * di, c = Math.cos(a) * h[3]; return [Math.sin(a) * h[2], h[0] + c * t[1], h[1] - c * t[0]]; }), [0, t[0] * s, t[1] * s]); }
    },
    // Tongues of fire over a bed of coals, w wide
    // Tongues of fire. They lean and curl but sway little, so that they never reach through the wall behind them.
    flames(p, w = 0.3, h = 0.3) { p.keep(() => { const n = p.far ? 3 : 7; p.use("ember", 0x5a2a18, { vary: 0 }); for (let i = 0; i < n; i++) { const x = (i / (n - 1) - 0.5) * w * 0.9, k = h * (0.55 + 0.75 * p.rnd()) * (1 - Math.abs(x) / w), r = w * 0.09 * (0.8 + 0.5 * p.rnd()), c = (p.rnd() - 0.5) * w * 0.3; p.at(x, 0, (p.rnd() - 0.4) * w * 0.22, 0, () => p.grid(4, p.far ? 2 : 5, (u, v, g) => { const a = u * di, q = r * (p.far ? 1.2 * (1 - v) : 1.5 * Math.pow(1 - v, 0.8) * (0.55 + 0.9 * Math.sqrt(v))); p.state.wave = v * v * 0.02, p.state.glow = 0.04 + 0.9 * v, g.x = Math.sin(a) * q + c * v * v, g.z = Math.cos(a) * q, g.y = v * k, g.u = u, g.v = v; }, { round: true })); } p.state.wave = p.state.glow = 0; }); },
    // A man of straw to fight against
    pell(p) { p.keep(() => { p.use("oak", twOak), p.box(0, 0, 0, 0.09, 1.0, 0.09, "lrfb"), p.beam([-0.3, 0.78, 0], [0.3, 0.78, 0], 0.05), p.use("thatch", 0xb49a5e), p.at(0, 0.42, 0, () => p.turn([[0.11, 0], [0.16, 0.12], [0.17, 0.36], [0.08, 0.46]], 8)), p.at(0, 0.92, 0, () => p.turn([[0.05, 0], [0.09, 0.07], [0.07, 0.17], [0, 0.2]], 7)), p.use("cloth", 0xddd6c6, { dye: 0.9 }), p.at(0, 0.62, 0, () => p.turn([[0.176, 0], [0.178, 0.10]], 8, { cap: false })); }); },
    // Buttress against a wall: w wide, d deep, h high, with one or two weathered steps
    buttress(p, w, d, h, o = {}) {
      // a sloping stone from depth z and width a at y, to depth z1 and width b at y1
      const slope = (a, z, y, b, z1, y1) => { a /= 2, b /= 2, p.quad([-a, y, z], [a, y, z], [b, y1, z1], [-b, y1, z1]), p.quad([a, y, z], [a, y, 0], [b, y1, 0], [b, y1, z1]), p.quad([-a, y, 0], [-a, y, z], [-b, y1, z1], [-b, y1, 0]); };
      p.box(0, 0, d / 2, w, h * 0.55, d, "lrf"), slope(w, d, h * 0.55, w * 0.94, d * 0.66, h * 0.55 + Math.min(d * 0.3, h * 0.2)), p.box(0, h * 0.55, d * 0.33, w * 0.94, h * 0.38, d * 0.66, "lrf"), slope(w * 0.94, d * 0.66, h * 0.93, w * 0.94, 0.01, h * 1.03);
      return p;
    },
    // The battered foot of a wall round a w by d block: high, standing out by out. gap: how wide it stays open for the door in front
    foot(p, w, d, high, out, gap = 0) {
      p.sides(w, d, (len, k) => { const e = len / 2, runs = !k && gap ? [[-e - out, -gap / 2], [gap / 2, e + out]] : [[-e - out, e + out]]; for (const [a, b] of runs) p.quad([a, 0, out], [b, 0, out], [Math.min(b, e), high, 0.004], [Math.max(a, -e), high, 0.004]); if (!k && gap) for (const s of be) p.poly([[s * gap / 2, 0, -0.02], [s * gap / 2, 0, out], [s * gap / 2, high, 0.004], [s * gap / 2, high, -0.02]], [-s, 0, 0]); });
      return p;
    },
    // Living rock, w by d and h high. moss: how green its back is
    rock(p, w, d, h, o = {}) {
      const s = o.seed || 0, k = (a, v) => 0.82 + 0.16 * Math.sin(a * 2 + s * 1.7) + 0.12 * Math.sin(a * 5 + v * 7 + s) + 0.08 * Math.sin(a * 9 - v * 11 + s * 3);
      p.use(o.stuff || "rock", o.hex || 0x827e76), p.grid(p.far ? 9 : 16, p.far ? 4 : 7, (u, v, g) => { const a = Math.round(u * (p.far ? 9 : 16)) % (p.far ? 9 : 16) / (p.far ? 9 : 16) * di, r = v > 0.999 ? 0 : Math.cos(v * 1.25) * k(a, v) + 0.03 * Math.sin(v * 25 + a * 3); g.x = Math.sin(a) * r * w / 2, g.z = Math.cos(a) * r * d / 2, g.y = h * (Math.sin(v * Mt) * (0.9 + 0.12 * Math.sin(a * 3 + v * 9 + s))), g.u = a * w * 0.5, g.v = v * h, g.t = 0.86 + 0.3 * ((Math.sin(a * 17 + v * 31 + s) + 1) / 2); });
      return p;
    },
    // Sacks, a barrel, a crate: a corner of stores. seed picks which
    stores(p, n = 3) { const L = [[0, 0], [0.34, 0.08], [0.1, 0.36], [-0.3, 0.2]]; for (let i = 0; i < n; i++) p.at(L[i][0], 0, L[i][1], p.rnd() * 0.6 - 0.3, () => { const k = Math.floor(p.rnd() * 4); k === 0 ? p.barrel() : k === 1 ? p.crate(0.28 + 0.1 * p.rnd()) : k === 2 ? p.sack() : p.basket(0.15, p.pick([0xa04a2c, 0x7a8a3c, 0xc0a050])); }); },
    // A table of goods for the market: w wide
    stall(p, w, o = {}) {
      p.keep(() => {
        p.use("board", 0x8c7252), p.box(0, 0.12, 0, w, 0.36, 0.42, "lrfb");
        p.at(0, 0.48, 0.03, () => p.lean(0.22, 0, () => {
          const n = Math.round(w / 0.3), W = w / n - 0.05;
          for (let i = 0; i < n; i++) p.at(-w / 2 + (i + 0.5) * w / n, 0, 0, 0, () => {
            p.use("board", 0x7a6040), p.box(0, 0, 0, w / n - 0.015, 0.075, 0.46, "lrfb"), p.box(0, 0, 0, W, 0.045, 0.42, "t");
            p.at(0, 0.045, 0, () => { switch ((i + (o.from || 0)) % 6) {
              case 0: return p.heap(W, 0.40, 0xa8402c, { size: 0.036 });
              case 1: return p.heap(W, 0.40, 0xb98a4a, { size: 0.045, long: 1.7 });
              case 2: return p.heap(W, 0.40, 0x7f9455, { size: 0.062 });
              case 3: return p.rolls(W, 0.40, [0x7a3f5a, 0x4e6a86, 0xb9a06a]);
              case 4: return p.heap(W, 0.40, 0xb77f3e, { size: 0.038 });
              default: return p.heap(W, 0.40, 0xd8c48e, { size: 0.075, flat: 0.55 });
            } });
          });
        }));
      });
    },
    // ----- Cloth -----
    // A banner hung from a bar at y 0, w wide, h long, with the arms of the realm. tail: swallow, point, square. face: which picture, 2 banner 0 shield 4..6 long
    banner(p, w, h, o = {}) {
      const row = knArmsRow[o.realm || p.realm] ?? 0, col = o.face ?? 2, long = Math.min(1, h / w / 2.2);
      p.keep(() => {
        if (o.bar !== false) p.use("oak", twOak), p.beam([-w / 2 - 0.05, 0.015, 0], [w / 2 + 0.05, 0.015, 0], 0.03, 0.03);
        const S = p.state, plain = Math.max(0, h - w * 1.12), M = p.far ? 3 : 7;
        // the arms above, plain dyed cloth below them
        const sheet = (y0, y1, arms) => p.grid(p.far ? 2 : 4, M, (u, v, g) => { const y = -y0 - (y1 - y0) * v, f = -y / h, cut = o.tail === "swallow" ? Math.max(0, f - 0.8) * 0.9 * (1 - Math.abs(u * 2 - 1)) * h : o.tail === "point" ? Math.max(0, f - 0.75) * 1.2 * Math.abs(u * 2 - 1) * h * 0.8 : 0; S.wave = Math.min(1, (o.wind ?? 0.35) * f), g.x = (u - 0.5) * w, g.y = y + cut, g.z = 0.02 + 0.015 * Math.sin(u * 9) * f, arms ? (g.u = (col + 0.01 + 0.98 * u) / 8, g.v = (row + 0.01 + 0.98 * v) / 8) : (g.u = u * w, g.v = y); }, { flip: true });
        const a = Math.min(h, w * 1.12), at = o.high ? 0 : plain * 0.12;
        p.use("cloth", 0xe6e0d2, { dye: 1, vary: 0 }), plain > 0.02 && (at > 0.02 && sheet(0, at, false), sheet(at + a, h, false));
        p.use("arms", 0xd2ccc0, { vary: 0 }), sheet(at, at + a, true), S.wave = 0;
      });
    },
    // A pole h high with a flag l long. kind: flag (arms), pennon (a plain tail). mount: a wooden or stone foot
    flag(p, h, l, o = {}) {
      const row = knArmsRow[o.realm || p.realm] ?? 0, H = o.kind === "pennon" ? l * 0.30 : l * 0.72;
      p.keep(() => {
        p.use("oak", 0x7a6248), p.turn([[0.032, 0], [0.022, h]], 6), p.use("gilt", 0xc79a3e), p.at(0, h, 0, () => p.turn([[0.012, 0], [0.036, 0.04], [0, 0.10]], 6));
        const S = p.state, a = o.turn ?? 0.5;
        o.kind === "pennon" ? p.use("cloth", 0xe6e0d2, { dye: 1, vary: 0 }) : p.use("arms", 0xd2ccc0, { vary: 0 });
        p.at(0, h - 0.03, 0, a, () => p.grid(p.far ? 4 : 9, p.far ? 1 : 3, (u, v, g) => { S.wave = Math.min(1, 0.1 + u * 0.9); const k = o.kind === "pennon" ? H * (1 - u * 0.86) : H; g.x = 0.02 + u * l, g.y = -0.02 - v * k - (o.kind === "pennon" ? u * 0.03 : 0) - u * u * 0.05, g.z = 0.05 * Math.sin(u * 5), o.kind === "pennon" ? (g.u = u * l, g.v = v * k) : (g.u = (2.01 + 0.98 * u) / 8, g.v = (row + 0.01 + 0.98 * v) / 8); }, { flip: true }));
        S.wave = 0;
      });
    },
    // Striped cloth on two poles before a shop: w wide, standing out by d from the wall, its upper edge at y 0, falling by drop
    awning(p, w, d, drop, o = {}) {
      p.keep(() => {
        const S = p.state, n = Math.max(3, Math.round(w / 0.24)) | 1;
        if (o.poles !== false) { p.use("oak", twOak); for (const s of be) p.beam([s * w * 0.48, o.poles || -1.4, d - 0.03], [s * w * 0.48, -drop + 0.02, d - 0.03], 0.045); }
        for (let i = 0; i < n; i++) { i % 2 ? p.use("cloth", 0xd9cfb6, { vary: 0 }) : p.use("cloth", o.hex || 0xe2dccd, { dye: o.dye ?? 1, vary: 0 }); p.grid(1, p.far ? 2 : 5, (u, v, g) => { const x = -w / 2 + w * (i + u) / n, z = v < 0.86 ? v / 0.86 * d : d + 0.012; S.wave = v > 0.8 ? 0.12 : 0.05 * v; g.x = x, g.z = z, g.y = v < 0.86 ? -drop * (v / 0.86) - 0.10 * Math.sin(v / 0.86 * Math.PI) : -drop - (v - 0.86) / 0.14 * (0.13 + (o.scallop === false ? 0 : 0)); g.u = x, g.v = v * d; }, { flip: true }); }
        S.wave = 0;
      });
    },
    // A shield of the realm hung on a wall
    shield(p, s, o = {}) {
      const row = knArmsRow[o.realm || p.realm] ?? 0;
      p.keep(() => { p.use("arms", 0xd8d2c6, { vary: 0 }); const f = [[-0.5, 0.5], [0.5, 0.5], [0.5, 0.0], [0.32, -0.34], [0, -0.62], [-0.32, -0.34], [-0.5, 0.0]], P = o.round ? Array.from({ length: 12 }, (_, i) => [Math.cos(i / 12 * di) * 0.52, Math.sin(i / 12 * di) * 0.52]) : f; const c = p.vert(0, 0, 0.09 * s, 0, 0, 1, 0.5 / 8, (row + 0.5) / 8), L = P.map(([x, y]) => p.vert(x * s, y * s, 0.02, x * 0.5, y * 0.5, 1, (0.5 + x * 0.94) / 8, (row + 0.47 - y * 0.88) / 8)); for (let i = 0; i < L.length; i++) o.round ? p.face(c, L[i], L[(i + 1) % L.length]) : p.face(c, L[(i + 1) % L.length], L[i]); });
    },
    // Linen on a line between two poles
    washing(p, w, o = {}) {
      p.keep(() => {
        const S = p.state; p.use("oak", twOldOak); for (const s of be) p.beam([s * w / 2, 0, 0], [s * w / 2 + s * 0.03, 1.12, 0], 0.045);
        p.use("cloth", 0xb9ad94), p.beam([-w / 2, 1.08, 0], [0, 1.0, 0], 0.012, 0.012, false), p.beam([0, 1.0, 0], [w / 2, 1.08, 0], 0.012, 0.012, false);
        let x = -w / 2 + 0.14; const L = [[0.30, 0.42, 0xd9d2c0], [0.2, 0.34, 0xb59a72], [0.34, 0.5, 0xe0dac9], [0.22, 0.3, 0x8b7a68]];
        for (let i = 0; x < w / 2 - 0.25; i++) { const [a, h, c] = L[i % 4]; p.use("cloth", c, { dye: i % 4 === 1 ? 0.7 : 0, vary: 0 }); const x0 = x; p.grid(p.far ? 2 : 7, p.far ? 1 : 5, (u, v, g) => { S.wave = v * v * 0.28; const X = x0 + u * a; g.x = X + 0.012 * Math.sin(v * 5 + i) * v, g.y = 1.0 + 0.08 * (X / w * 2) ** 2 - v * h + 0.03 * v * Math.sin(u * 3 + i * 2) - 0.018 * Math.sin(u * Math.PI) * (1 - v), g.z = (0.012 + 0.045 * v) * Math.sin(u * 11 + i * 1.7) + 0.05 * v * v, g.u = X, g.v = v * h; }, { flip: true }); x += a + 0.05; }
        S.wave = 0;
      });
    },
    rope(p, a, b, sag = 0.1, r = 0.014) { const n = p.far ? 2 : 5; let q = a; for (let i = 1; i <= n; i++) { const f = i / n, e = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - sag * 4 * f * (1 - f), a[2] + (b[2] - a[2]) * f]; p.beam(q, e, r, r, false), q = e; } },

    // ----- Things that lie about in a yard. Each stands at y 0 round its own middle -----
    barrel(p, o = {}) { p.keep(() => { const r = o.r || 0.15, h = o.h || 0.42; p.use("board", o.hex || 0x7b6043), p.piece(), p.turn([[r * 0.82, 0], [r, h * 0.33], [r, h * 0.67], [r * 0.82, h], [r * 0.74, h], [r * 0.74, h - 0.03]], 9), p.state.tone = 1, p.use("iron", 0x4a4a48); if (!p.far) for (const y of [0.16, 0.72]) p.turn([[r * 0.955, h * y], [r * 1.0, h * (y + 0.09)]], 9, { cap: false }); if (o.full) p.use("glass", o.full, {}), p.at(0, h - 0.05, 0, () => p.turn([[r * 0.76, 0], [0, 0.001]], 9)); }); },
    crate(p, s = 0.36, o = {}) { p.keep(() => { p.use("board", o.hex || 0x8b7150), p.box(0, 0, 0, s, s * 0.8, s, "lrfbt"); if (!p.far) { p.use("oak", 0x6d5538); for (const a of be) for (const b of be) p.box(a * s * 0.48, 0, b * s * 0.48, 0.05, s * 0.82, 0.05, "lrfbt"); } }); },
    sack(p, o = {}) { p.keep(() => { const s = o.s || 0.17; p.use("cloth", o.hex || 0xb79c70), p.piece(), p.turn([[s * 0.7, 0], [s * 1.02, s * 0.35], [s * 1.0, s * 1.0], [s * 0.72, s * 1.55], [s * 0.26, s * 1.85], [s * 0.42, s * 2.15], [0, s * 2.05]], 9, { cap: false, soft: true }), p.use("cloth", 0x6e5a3c, { vary: 0 }), p.far || p.at(0, s * 1.80, 0, () => p.turn([[s * 0.30, 0], [s * 0.30, s * 0.1]], 7, { cap: false })), p.state.tone = 1; }); },
    basket(p, r = 0.16, fill = 0, o = {}) { p.keep(() => { p.use("thatch", 0x9a7a4a), p.turn([[r * 0.78, 0], [r, r * 1.1], [r * 0.9, r * 1.1], [r * 0.85, r * 0.8]], 8, { cap: false }); if (fill) { p.use(o.stuff || "cloth", fill, { vary: 0 }); p.at(0, r * 0.8, 0, () => { p.turn([[r * 0.88, 0], [r * 0.6, r * 0.2], [0, r * 0.25]], 8); if (!p.far) for (let i = 0; i < 9; i++) { const a = i * 2.4, k = r * 0.24 * Math.sqrt(i), q = r * 0.27 * (0.9 + 0.2 * p.rnd()); p.state.tone = 0.8 + 0.4 * p.rnd(); p.at(Math.sin(a) * k, r * 0.2 - k * 0.3, Math.cos(a) * k, a, () => p.scale(q, q, q, () => p.turn([[0.8, 0.1], [1, 0.8], [0.6, 1.5], [0, 1.75]], 6, { cap: false, soft: true }))); } }); } }); },
    // Split logs under the eaves: w long, h high, one log deep, ends to the front
    woodpile(p, w, h, d = 0.34) {
      p.keep(() => {
        const r = 0.062, n = Math.round(w / (r * 1.9)), m = Math.max(1, Math.round(h / (r * 1.72)));
        if (p.far) { p.use("oak", 0x8f7350), p.box(0, 0, 0, w, h, d, "lrfbt"); return; }
        p.use("oak", 0x5e4a36), p.box(0, 0, 0, w - 0.03, h - r, d - 0.05, "lrbt");
        for (let j = 0; j < m; j++) for (let i = 0; i < n - (j % 2); i++) { const x = -w / 2 + r + (i + (j % 2) / 2) * r * 1.9, y = r + j * r * 1.72, k = r * (0.85 + 0.25 * p.rnd()), z = d / 2 + (p.rnd() - 0.5) * 0.05; p.piece(); const a0 = p.rnd() * 3; p.use("oak", p.rnd() < 0.5 ? 0xb08f62 : 0x9c7c54); p.state.tone = 0.8 + 0.4 * p.rnd(); p.poly(Array.from({ length: 6 }, (_, q) => [x + Math.cos(q / 6 * di + a0) * k, y + Math.sin(q / 6 * di + a0) * k, z]), [0, 0, 1]); p.use("oak", 0x6a5640), p.at(x, y, z, () => p.lean(-Mt, 0, () => p.turn([[k, 0], [k, 0.09]], 6, { cap: false }))); }
        p.use("oak", twOldOak); for (const s of be) p.box(s * (w / 2 + 0.03), 0, 0, 0.05, h + 0.1, 0.06, "lrfbt");
      });
    },
    // Whole trunks, lying along x
    logs(p, l, n = 3, r = 0.13) { p.keep(() => { let k = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++, k++) { const z = (i - (n - j - 1) / 2) * r * 2.02, y = r + j * r * 1.74, q = r * (0.88 + 0.2 * p.rnd()), L = l * (0.9 + 0.14 * p.rnd()); p.at(-L / 2, y, z, () => p.lean(0, -Mt, () => { p.use("oak", 0x5f4a36), p.piece(), p.turn([[q, 0], [q * 0.94, L]], 8, { cap: false }), p.use("oak", 0xba9a6c), p.at(0, L, 0, () => p.turn([[q * 0.94, 0], [0, 0.002]], 8)), p.lean(Math.PI, 0, () => p.turn([[q, 0], [0, 0.002]], 8)); })); } }); },
    planks(p, l, w, h) { p.keep(() => { p.use("board", 0xa98a60); const n = p.far ? 1 : Math.max(1, Math.round(h / 0.07)); for (let i = 0; i < n; i++) p.box((p.rnd() - 0.5) * 0.06, i * h / n, (p.rnd() - 0.5) * 0.04, l, h / n - 0.012, w, "lrfbt"); }); },
    // A wheel with spokes, standing across x
    wheel(p, r, o = {}) { p.keep(() => { p.use("oak", o.hex || 0x6f573c); const n = p.far ? 8 : 12, q = r * 0.84; p.lean(0, -Mt, () => { p.at(0, -0.025, 0, () => p.turn([[q, 0], [r, 0], [r, 0.05], [q, 0.05], [q, 0]], n, { cap: false })), p.at(0, -0.045, 0, () => p.turn([[0.05, 0], [0.05, 0.09]], 6)); }); for (let i = 0; i < (p.far ? 4 : 8); i++) { const a = i / (p.far ? 4 : 8) * di; p.beam([0, 0, 0], [0, Math.sin(a) * q, Math.cos(a) * q], 0.025, 0.025, false); } }); },
    // A two-wheeled handcart, shafts towards +z. load: hay, sacks, stone, none
    cart(p, o = {}) {
      p.keep(() => {
        p.use("board", 0x80684a), p.box(0, 0.36, 0, 0.62, 0.05, 0.9, "lrfbtu"); for (const s of be) p.box(s * 0.31, 0.4, 0, 0.035, 0.2, 0.9, "lrfbt"); p.box(0, 0.4, -0.44, 0.62, 0.2, 0.035, "fbt");
        p.use("oak", twOak); for (const s of be) p.beam([s * 0.24, 0.36, 0.3], [s * 0.2, 0.2 + (o.up ? 0.6 : 0), 1.15], 0.045, 0.05);
        for (const s of be) p.at(s * 0.38, 0.3, -0.05, () => p.wheel(0.3));
        if (o.load === "hay") p.at(0, 0.42, 0, () => p.hay(0.36, 0.34)); else if (o.load === "sacks") for (const [x, z] of [[-0.14, -0.22], [0.14, -0.2], [0, 0.1]]) p.at(x, 0.4, z, p.rnd() * 3, () => p.sack({ s: 0.15 })); else if (o.load === "stone") { p.use("rubble", 0xa39b8a); for (const [x, z, s] of [[-0.12, -0.2, 0.26], [0.14, 0, 0.24], [-0.1, 0.2, 0.22]]) p.at(x, 0.4, z, p.rnd() * 3, () => p.box(0, 0, 0, s, s * 0.7, s * 0.9)); }
      });
    },
    // A heap of hay or straw as it falls from the fork
    hay(p, r, h, o = {}) {
      p.keep(() => {
        p.use("soil", o.hex || 0xb99d5c); const n = p.seg(12), R = Array.from({ length: n * 5 }, () => 0.86 + 0.28 * p.rnd()), at = (i, j) => R[j * n + i % n];
        p.grid(n, 4, (u, v, g) => { const i = Math.round(u * n), j = Math.round(v * 4), a = u * di, k = r * [1, 1.02, 0.80, 0.42, 0.02][j] * (j < 4 ? at(i, j) : 1); g.x = Math.sin(a) * k, g.z = Math.cos(a) * k, g.y = h * [0, 0.34, 0.70, 0.95, 1][j] * (j && j < 4 ? 0.90 + 0.2 * at(i + 3, j) - 0.08 : 1), g.u = g.x + g.y * 0.6, g.v = g.z * 0.8 + g.y * 0.5; }, { round: true });
        // loose stalks lie over it every way
        for (let i = 0; i < (p.far ? 10 : 70); i++) {
          const a = p.rnd() * di, f = 0.08 + 0.88 * Math.sqrt(p.rnd()), k = r * (1.06 - 0.10 * f) * f, y = h * (1.02 - Math.pow(f, 2.6) * 0.92), t = p.rnd() * 6.3, l = (p.far ? 0.16 : 0.10) * (0.7 + 0.8 * p.rnd()), b = p.far ? 0.03 : 0.011, X = Math.sin(t) * l, Z = Math.cos(t) * l, x = Math.sin(a) * k, z = Math.cos(a) * k, drop = l * (0.1 + f * f * 1.1) * (X * x + Z * z > 0 ? 1 : -1) * 0.7;
          p.use("thatch", p.pick([0xd0b36c, 0xb2935a, 0xc4a55f, 0x9c8450]), { vary: 0 }), p.quad([x - X - Z * b / l, y + drop, z - Z + X * b / l], [x - X + Z * b / l, y + drop, z - Z - X * b / l], [x + X + Z * b / l, y - drop + 0.03, z + Z - X * b / l], [x + X - Z * b / l, y - drop + 0.03, z + Z + X * b / l]);
        }
      });
    },
    // Small round things in a heap w by d: apples, onions, loaves (long), cabbages (big), cheeses (flat)
    heap(p, w, d, hex, o = {}) {
      p.keep(() => {
        const q = o.size || 0.055, sx = o.long || 1, sy = o.flat || 1;
        p.use(o.stuff || "cloth", hex, { vary: 0 });
        if (p.far) { p.box(0, 0, 0, w, q * 1.4, d, "lrfbt", w * 0.8, d * 0.7); return; }
        for (let j = 0; j < 2; j++) { const W = w - j * q * 2.2, D = d - j * q * 2.2, nx = Math.max(1, Math.floor(W / (q * 2.05 * sx))), nz = Math.max(1, Math.floor(D / (q * 2.05))); for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { if (j && p.rnd() < 0.35) continue; const k = q * (0.88 + 0.2 * p.rnd()); p.state.tone = 0.8 + 0.4 * p.rnd(); p.at((a + 0.5 - nx / 2) * W / nx, j * q * 1.45 * sy, (b + 0.5 - nz / 2) * D / nz, sx > 1 ? (p.rnd() - 0.5) * 0.4 : p.rnd() * 3, () => p.scale(k * sx, k * sy, k, () => p.turn([[0.72, 0.25], [1, 0.95], [0.66, 1.68], [0, 1.95]], 6, { cap: false, soft: true }))); } }
      });
    },
    // Rolls of cloth side by side
    rolls(p, w, d, list) { p.keep(() => { const n = p.far ? 2 : Math.max(2, Math.round(w / 0.085)), r = w / n / 2; for (let i = 0; i < n; i++) { p.use("cloth", list[i % list.length], { vary: 0 }); p.far ? p.box((i + 0.5) * w / n - w / 2, 0, 0, w / n, r * 1.4, d, "lrft") : p.at((i + 0.5) * w / n - w / 2, r, d / 2, () => p.lean(-Mt, 0, () => p.turn([[0, 0], [r * 0.98, 0.003], [r * 0.98, d]], 8, { cap: false }))); } }); },
    hen(p, c = 0) {
      p.keep(() => {
        p.use("cloth", [0xb98a55, 0x8a4a2c, 0xd9d2c4, 0x3a342e][c % 4], { vary: 0 });
        p.at(0, 0.115, 0, () => {
          p.lean(1.25, 0, () => p.turn([[0, -0.085], [0.042, -0.055], [0.056, 0], [0.044, 0.045], [0.026, 0.075], [0, 0.085]], 8, { cap: false, soft: true })); // body
          p.at(0, 0.01, 0.055, () => p.lean(0.35, 0, () => p.turn([[0.034, -0.02], [0.022, 0.035], [0.021, 0.065], [0.010, 0.085], [0, 0.088]], 7, { cap: false, soft: true }))); // neck and head
          for (const a of [-0.35, 0, 0.35]) p.quad([a * 0.03 - 0.012, 0.0, -0.05], [a * 0.03 + 0.012, 0.0, -0.05], [a * 0.12 + 0.02, 0.095, -0.115], [a * 0.12 - 0.02, 0.095, -0.115]);
          p.use("cloth", 0xa8261c, { vary: 0 }), p.box(0, 0.088, 0.088, 0.007, 0.022, 0.03, "lrfbt"), p.box(0, 0.055, 0.112, 0.008, 0.018, 0.008, "lrf");
          p.use("oak", 0xc08a30), p.beam([0, 0.078, 0.10], [0, 0.07, 0.128], 0.011, 0.011), p.box(-0.018, -0.115, 0, 0.007, 0.07, 0.007, "lrfb"), p.box(0.018, -0.115, 0, 0.007, 0.07, 0.007, "lrfb");
        });
      });
    },
    hens(p, list) { if (!p.far) list.forEach(([x, z], i) => p.at(x, 0, z, p.rnd() * 6, () => p.hen(i))); },
    // Rows of cabbages and leeks in dug earth, w by d
    bed(p, w, d, o = {}) {
      p.keep(() => {
        p.use("soil", 0x6a4f38, { vary: 0 }); const n = Math.max(1, Math.round(d / 0.24));
        for (let i = 0; i < n; i++) { const z = -d / 2 + (i + 0.5) * d / n; p.grid(p.far ? 1 : 3, 2, (u, v, g) => { g.x = (u - 0.5) * w, g.z = z + (v - 0.5) * d / n, g.y = [0.012, 0.075, 0.012][Math.round(v * 2)], g.u = g.x, g.v = g.z; }, { flip: true }); const m = Math.round(w / (i % 2 ? 0.15 : 0.22)); if (p.far) { p.use("turf", i % 2 ? 0x5c7a3a : 0x6d8748), p.box(0, 0.05, z, w * 0.94, 0.09, 0.10, "lrfbt", w * 0.9, 0.05), p.use("soil", 0x6a4f38, { vary: 0 }); continue; }
          for (let k = 0; k < m; k++) { const x = -w / 2 + (k + 0.5) * w / m + (p.rnd() - 0.5) * 0.03; if (p.rnd() < 0.1) continue; p.use("turf", i % 2 ? 0x5f8038 : 0x7b9a58), p.piece(); i % 2 ? p.at(x, 0.06, z, p.rnd() * 3, () => { for (const s of be) p.quad([-0.05 * s, 0, 0], [0.05 * s, 0, 0], [0.09 * s, 0.17, 0.05 * s], [-0.09 * s, 0.17, -0.05 * s]); }) : p.at(x, 0.05, z, () => p.turn([[0.03, 0], [0.085, 0.05], [0.06, 0.10], [0, 0.11]], 6)); p.state.tone = 1; } p.use("soil", 0x6a4f38, { vary: 0 }); }
      });
    },
    // A woven hazel fence along x
    wattle(p, w, h = 0.5) { p.keep(() => { const n = Math.max(1, Math.round(w / 0.28)); p.use("oak", 0x6b563e); for (let i = 0; i <= n; i++) p.box(-w / 2 + w * i / n, 0, 0, 0.032, h + 0.05 + 0.06 * p.rnd(), 0.032, "lrfbt"); p.use("thatch", 0x7d6446); if (p.far) { p.quad([-w / 2, 0.02, 0], [w / 2, 0.02, 0], [w / 2, h, 0], [-w / 2, h, 0], [0, 0, h, w]); return; } const m = Math.round(h / 0.062); for (let j = 0; j < m; j++) p.grid(n * 2, 1, (u, v, g) => { const k = Math.round(u * n * 2); g.x = (u - 0.5) * w, g.y = 0.02 + (j + v) * h / m, g.z = (k % 2 ? 0 : ((k / 2 + j) % 2 ? 0.028 : -0.028)), g.u = g.y * 2, g.v = g.x; }); }); },
    // Posts and rails along x
    rail(p, w, h = 0.55, o = {}) { p.keep(() => { p.use("oak", o.hex || twOldOak); const n = Math.max(1, Math.round(w / 0.8)); for (let i = 0; i <= n; i++) p.box(-w / 2 + w * i / n, 0, 0, 0.075, h, 0.075, "lrfbt"); for (const y of o.rails || [0.45, 0.85]) for (let i = 0; i < n; i++) p.beam([-w / 2 + w * i / n - 0.03, h * y + (p.rnd() - 0.5) * 0.03, 0.03], [-w / 2 + w * (i + 1) / n + 0.03, h * y + (p.rnd() - 0.5) * 0.03, 0.03], 0.04, 0.06); }); },
    well(p, o = {}) { p.keep(() => { p.use("rubble", o.hex || 0xa1998a), p.turn([[0.36, 0], [0.36, 0.42], [0.25, 0.42], [0.25, 0.1]], 12, { cap: false }), p.use("lacquer", 0x1c2a30, { vary: 0 }), p.at(0, 0.16, 0, () => p.turn([[0.26, 0], [0, 0.001]], 10)), p.use("oak", twOak); for (const s of be) p.box(s * 0.33, 0.3, 0, 0.07, 1.0, 0.07, "lrfb"); p.beam([-0.33, 1.0, 0], [0.33, 1.0, 0], 0.07), p.use("cloth", 0xb5a27a), p.beam([0.04, 1.0, 0.04], [0.04, 0.62, 0.04], 0.015, 0.015, false), p.use("board", 0x7a6044), p.at(0.04, 0.5, 0.04, () => p.turn([[0.06, 0], [0.08, 0.13]], 7)), p.use(o.cover || "shingle", o.roofHex || 0x7f7263), p.at(0, 1.28, 0, () => p.roof(0.72, 0.5, { rise: 0.3, eave: 0.1, verge: 0.08, sag: 0, tall: 0.12, rafters: false })); }); },
    trough(p, w = 0.8) { p.keep(() => { p.use("ashlar", 0x9a9282), p.box(0, 0, 0, w, 0.28, 0.32, "lrfb"), p.box(0, 0.28, 0.14, w, 0.02, 0.05, "tb"), p.box(0, 0.28, -0.14, w, 0.02, 0.05, "tf"), p.box(-w / 2 + 0.03, 0.28, 0, 0.06, 0.02, 0.3, "tr"), p.box(w / 2 - 0.03, 0.28, 0, 0.06, 0.02, 0.3, "tl"), p.use("lacquer", 0x2c4048, { vary: 0 }), p.box(0, 0.25, 0, w - 0.1, 0.012, 0.24, "t"); }); },
    bench(p, w = 0.8) { p.keep(() => { p.use("oak", twOldOak), p.box(0, 0.28, 0, w, 0.05, 0.22, "lrfbtu"); for (const s of be) p.box(s * w * 0.4, 0, 0, 0.06, 0.28, 0.18, "lrfb"); }); },
    table(p, w = 1, d = 0.5, h = 0.55) { p.keep(() => { p.use("board", 0x8a7050), p.box(0, h - 0.05, 0, w, 0.05, d, "lrfbtu"), p.use("oak", twOak); for (const s of be) for (const t of be) p.beam([s * w * 0.42, 0, t * d * 0.42], [s * w * 0.40, h - 0.05, t * d * 0.3], 0.05); }); },
    ladder(p, h, w = 0.3) { p.keep(() => { p.use("oak", 0x8a7354); for (const s of be) p.beam([s * w / 2, 0, 0], [s * w / 2 * 0.9, h, 0], 0.045); const n = Math.round(h / 0.24); for (let i = 1; i < n; i++) p.beam([-w / 2, h * i / n, 0], [w / 2, h * i / n, 0], 0.03, 0.03, false); }); },
    // Straw butt with a painted cloth
    butt(p, o = {}) {
      p.keep(() => {
        // a boss of coiled straw as wide as a man's chest, on three legs, with a pale mark in the middle
        const r = o.r || 0.25, y = o.y || 0.58; p.use("oak", twOak); for (const s of be) p.beam([s * 0.24, 0, 0.10], [s * 0.07, y + r + 0.10, -0.07], 0.04); p.beam([0, 0, -0.36], [0, y + r + 0.06, -0.08], 0.04), p.beam([-0.2, y - r * 0.96, 0.05], [0.2, y - r * 0.96, 0.05], 0.04);
        p.at(0, y, 0.05, () => p.lean(Mt - 0.16, 0, () => { p.use("thatch", 0xa88f5c, { vary: 0 }); p.turn([[r * 0.96, -0.07], [r, 0], [r * 0.96, 0.05]], 14, { cap: false }); const n = p.far ? 2 : 5; for (let i = 0; i < n; i++) { const a = r * 0.96 * (1 - i / n), b = r * 0.96 * (1 - (i + 1) / n); p.set({ tone: i % 2 ? 0.80 : 1.05 }), p.turn([[a, 0.05], [(a + b) / 2, 0.062], [b, 0.05]], 14, { cap: false }); } p.use("cloth", 0xcfc5ac), p.at(0, 0.066, 0, () => p.turn([[r * 0.24, 0], [0, 0.003]], 9, { cap: false })); }));
        if (!p.far) { p.use("oak", 0xc2a878, { vary: 0 }); for (const [x, q] of [[0.04, 0.06], [-0.07, -0.05], [0.10, -0.10]]) p.beam([x, y + q, 0.10], [x + 0.03, y + q + 0.05, 0.44], 0.011, 0.011); }
      });
    },
    // Spears and bills leaning in a rack w wide
    rack(p, w = 0.8, o = {}) { p.keep(() => { p.use("oak", twOak); for (const s of be) p.box(s * w / 2, 0, 0, 0.06, 0.8, 0.06, "lrfbt"); p.box(0, 0.7, 0, w, 0.05, 0.05), p.box(0, 0.12, 0.08, w, 0.04, 0.05); const n = Math.round(w / 0.13); for (let i = 1; i < n; i++) { const x = -w / 2 + w * i / n, h = 1.35 + 0.15 * p.rnd(); p.use("oak", 0x8d7452), p.beam([x, 0.02, 0.12], [x + (p.rnd() - 0.5) * 0.04, h, -0.06], 0.022, 0.022, false), p.use("iron", 0x9a9c9c), p.at(x, h, -0.06, () => p.box(0, 0, 0, 0.035, 0.18, 0.012, "lrfb", 0.004)); } }); },
    anvil(p) { p.keep(() => { p.use("oak", 0x5f4a36), p.drum(0, 0, 0, 0.17, 0.3, 9, 0.15), p.use("iron", 0x55585a), p.box(0, 0.3, 0, 0.16, 0.08, 0.13), p.box(0, 0.38, 0, 0.34, 0.09, 0.13), p.at(0.17, 0.425, 0, () => p.lean(0, -Mt, () => p.turn([[0.045, 0], [0, 0.16]], 6))); }); },
    grindstone(p) { p.keep(() => { p.use("oak", twOak); for (const s of be) p.box(0, 0, s * 0.13, 0.5, 0.4, 0.05, "lrfbt", 0.16); p.use("plaster", 0x99917f), p.at(0, 0.44, -0.05, () => p.lean(Mt, 0, () => p.turn([[0.05, -0.004], [0.225, 0], [0.24, 0.015], [0.24, 0.085], [0.225, 0.1]], 16))), p.use("board", 0x6d5a44), p.box(0, 0.10, 0, 0.44, 0.10, 0.16, "lrfb", 0.52), p.use("oak", twOldOak), p.beam([0, 0.44, -0.2], [0, 0.44, 0.22], 0.035); }); },
    // An iron basket of coals on legs
    brazier(p, o = {}) { p.keep(() => { p.use("iron", twIron); for (let i = 0; i < 3; i++) { const a = i / 3 * di; p.beam([Math.sin(a) * 0.17, 0, Math.cos(a) * 0.17], [Math.sin(a) * 0.12, 0.42, Math.cos(a) * 0.12], 0.025); } p.at(0, 0.36, 0, () => p.turn([[0.09, 0], [0.17, 0.09], [0.18, 0.2], [0.15, 0.2]], 9, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 0.52, 0, () => { p.turn([[0.16, 0], [0.1, 0.06], [0, 0.08]], 8), p.flames(0.2, 0.24); }); }); },
    // What a garrison keeps on its roof
    trapdoor(p, w = 0.5) { p.keep(() => { p.use("oak", twOak), p.box(0, 0, 0, w + 0.1, 0.05, w + 0.1, "lrfbt"), p.use("board", 0x75603f), p.at(0, 0.055, -w / 2, () => p.lean(-0.9, 0, () => { p.box(0, 0, 0, w, 0.03, 0.001, "", w); p.box(0, 0, w / 2, w, 0.035, w, "lrfbtu"); })), p.use("plaster", twDark, { ao: 0.5 }), p.box(0, 0.05, 0, w * 0.94, 0.006, w * 0.94, "t"); }); },
    // The small house over a stair that comes up through a roof
    stairhead(p, w = 0.7, d = 0.85, h = 1.3, o = {}) { p.keep(() => { const S = { ...p.state }; p.sides(w, d, (l, k) => p.wall(l, h, { open: k ? [] : [{ x: 0, y: 0, w: 0.42, h: 1.0, arch: o.arch ?? "round", deep: 0.1, as: "door", ajar: 0.7, step: false }] })), p.use(o.cover || "slate", o.hex || 0x68717c), p.at(0, h, 0, () => p.roof(d, w, { rise: w * 0.45, eave: 0.09, verge: 0.09, sag: 0, rafters: false, ends: "none", hip: 1 })); Object.assign(p.state, S); }); },
    stones(p, n = 7, r = 0.09, hex = 0x9b9383) { p.keep(() => { p.use("rubble", hex); const L = []; for (let j = 0, k = 0; k < n; j++) for (let i = 0; i < Math.max(1, 3 - j) && k < n; i++) for (let q = 0; q < Math.max(1, 3 - j) && k < n; q++, k++) L.push([(i - (2 - j) / 2) * r * 2.05, j * r * 1.6, (q - (2 - j) / 2) * r * 2.05]); for (const [x, y, z] of L) p.at(x, y + r, z, p.rnd() * 6, () => { p.piece(), p.scale(r * (0.9 + 0.2 * p.rnd()), r, r, () => p.turn([[0, -1], [0.72, -0.7], [1, 0], [0.7, 0.72], [0, 1]], 6)), p.state.tone = 1; }); }); },
    quiver(p) { p.keep(() => { p.barrel({ r: 0.12, h: 0.36 }); if (p.far) { p.use("oak", 0xc2ab80), p.box(0, 0.34, 0, 0.15, 0.24, 0.15, "lrfbt"); return; } for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.025 + 0.06 * (i % 3) / 2, x = Math.sin(a) * r, z = Math.cos(a) * r; p.use("oak", 0xb79a68, { vary: 0 }), p.beam([x, 0.2, z], [x * 1.5, 0.62, z * 1.5], 0.012, 0.012, false), p.use("cloth", i % 3 ? 0xe2dccc : 0xd8d2c2, { dye: i % 3 ? 0 : 1 }), p.box(x * 1.5, 0.54, z * 1.5, 0.035, 0.09, 0.006, "fb"), p.box(x * 1.5, 0.54, z * 1.5, 0.006, 0.09, 0.035, "lr"); } }); },
    beehive(p) { p.keep(() => { p.use("oak", twOldOak), p.box(0, 0, 0, 0.34, 0.2, 0.3), p.use("thatch", 0xb79a5e), p.at(0, 0.2, 0, () => p.turn([[0.15, 0], [0.155, 0.1], [0.12, 0.21], [0.05, 0.27], [0, 0.28]], 9)); }); },
    // Trodden earth or paving before a door: a flat patch with an uneven edge
    ground(p, w, d, o = {}) { p.keep(() => { p.use(o.stuff || "cobble", o.hex || 0x8d8373, { vary: 0 }); const n = 14, y = o.y ?? 0.014; const pts = Array.from({ length: n }, (_, i) => { const a = -i / n * di, k = 0.86 + 0.2 * p.rnd(), c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.abs(c) ** 3 + Math.abs(s) ** 3, -1 / 3); return [c * q * w / 2 * k, y, s * q * d / 2 * k]; }); p.poly(pts, [0, 1, 0]); }); },
    // A bush, a climbing rose, a hedge
    bush(p, r = 0.25, hex = 0x5d7a3c) { p.keep(() => { p.use("turf", hex), p.grid(p.seg(9), p.far ? 3 : 5, (u, v, g) => { const a = u * di, e = (v * 1.12 - 0.12) * Math.PI, k = r * (1 + 0.16 * Math.sin(a * 4 + v * 9) + 0.08 * Math.sin(a * 9 - v * 5)); g.x = Math.sin(a) * Math.sin(Math.min(Math.PI, Math.max(0.0, Math.PI - e))) * k, g.z = Math.cos(a) * Math.sin(Math.min(Math.PI, Math.max(0, Math.PI - e))) * k, g.y = r * 0.62 - Math.cos(e) * k * 0.72, g.u = a * r, g.v = v * r * 3; }, { round: true }); }); },
  };
  // How thick one row of a roof is: slate, shingle, tile
  function twThick(mat) { return mat === 6 ? 0.018 : mat === 7 ? 0.024 : 0.032; }
  // One row of wall squares, joined where nothing lies between them. k: how much the wall leans back for each step up
  function twStrip(p, xs, a, b, y0, y1, k = 0) { for (let i = a; i < b; i++) p.poly([[xs[i], y0, -y0 * k], [xs[i + 1], y0, -y0 * k], [xs[i + 1], y1, -y1 * k], [xs[i], y1, -y1 * k]], [0, k, 1]); }
  // Where the posts of a frame stand
  function twPosts(w, o) { const t = o.size || 0.10, n = o.bays || Math.max(1, Math.round(w / 0.72)); return Array.isArray(o.posts) ? o.posts : Array.from({ length: n + 1 }, (_, i) => -w / 2 + t / 2 + (w - t) * i / n); }
  // Where k brackets may stand under a jetty w wide: evenly, but clear of what opens below them (door, window, its shutters) and on a post if there are posts
  function twPiers(w, k, { open = [], below = 0, posts, reach = 0.56 }) {
    const e = w / 2 - 0.06, shut = open.filter((q) => q.y + q.h > below - reach).map((q) => { const a = q.w / 2 + 0.07 + (q.shutters ? q.w * 0.5 : 0) + (q.ring ? 0.1 : 0); return [q.x - a, q.x + a]; }), free = (x) => Math.abs(x) <= e + 1e-6 && shut.every(([a, b]) => x <= a + 1e-6 || x >= b - 1e-6), out = [];
    const spots = posts ? posts.map((x) => Ie(x, -e, e)).filter(free) : [];
    for (let i = 0; i < k; i++) {
      const want = k > 1 ? -e + 2 * e * i / (k - 1) : 0, list = (spots.length > 1 ? spots : [want, ...shut.flat()]).filter((x) => free(x) && out.every((y) => Math.abs(x - y) > 0.28));
      if (list.length) { const x = list.reduce((a, b) => Math.abs(b - want) < Math.abs(a - want) ? b : a); Math.abs(x - want) < 0.75 && out.push(x); }
    }
    return out;
  }
  // A pane that fills an opening. up: boards stand upright
  function twPane(p, w, h, arch, z, up = false) {
    const L = twLoop(w, h, arch, p.far ? 4 : 12), P = L.pts, m = P.length, first = p.count, V = (x, y) => up ? p.vert(x, y, z, 0, 0, 1, y, x) : p.vert(x, y, z, 0, 0, 1, x, y);
    if (!arch) { for (const q of P) V(...q); for (let i = 2; i < m; i++) p.face(first, first + i - 1, first + i); return; }
    V(0, L.c); for (const q of P) V(...q); for (let i = 0; i < m; i++) p.face(first, first + 1 + i, first + 1 + (i + 1) % m);
  }
  function twMix(a, b, t) { const f = (s) => Math.round((a >> s & 255) + ((b >> s & 255) - (a >> s & 255)) * t) << s; return f(16) | f(8) | f(0); }
