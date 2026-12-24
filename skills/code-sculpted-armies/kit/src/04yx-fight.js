  // ===== How men fight =====
  // Every trade has a language of its own: two to four guards and two to four blows. They are written down below as key poses, some seven
  // for a blow. When a man first needs a blow a table of it is worked out (knForge): the pelvis goes first, the chest after it, then the
  // fist, last the point of the weapon. The fist travels round the shoulder on an arc, not straight from key to key. knMove (04yz-act.js) only looks up.
  // Times are parts of the blow: 0 the simulation begins it, zi (0.45) the hit falls, 1 it is over. Before 0 the man already draws back:
  // the simulation tells how long he still has to wait (knWait), so a wind-up can be read although a blow takes two thirds of a second.
  var knBefore = 0.55, knRowsOf = 72, knFights = {};
  // A smooth line through keys at the times T, n numbers each. swift: it passes a key with the mean speed of its neighbours, so it goes in
  // arcs; without, it turns round exactly at the key and never beyond. at(t, O, o) writes the numbers into O from place o on
  function knLine(T, V, swift) {
    const k = T.length, n = V[0].length, S = V.map(() => new Float32Array(n));
    for (let i = 1; i < k - 1; i++) {
      const u = T[i] - T[i - 1], w = T[i + 1] - T[i];
      for (let c = 0; c < n; c++) { const a = (V[i][c] - V[i - 1][c]) / u, b = (V[i + 1][c] - V[i][c]) / w; S[i][c] = swift ? (a * w + b * u) / (u + w) : a * b <= 0 ? 0 : 3 * (u + w) / ((2 * w + u) / a + (w + 2 * u) / b); }
    }
    return (t, O, o = 0) => {
      let i = 0; while (i < k - 2 && t > T[i + 1]) i++;
      const h = T[i + 1] - T[i], q = Math.max(0, Math.min(1, (t - T[i]) / h)), q2 = q * q, q3 = q2 * q, a = 2 * q3 - 3 * q2 + 1, b = 3 * q2 - 2 * q3, e = h * (q3 - 2 * q2 + q), f = h * (q3 - q2);
      for (let c = 0; c < n; c++) O[o + c] = V[i][c] * a + V[i + 1][c] * b + S[i][c] * e + S[i + 1][c] * f;
    };
  }
  // Where chest and shoulders are in a pose: the same way knSolve goes. Leaves the joint of the chest in C, its turn in R, the shoulders in L and Q
  var knWhere = (() => {
    const J = knJoint, R0 = new Float32Array(9), R1 = new Float32Array(9), T = new Float32Array(9), p0 = new Float32Array(3), p1 = new Float32Array(3); // (the same kind of list as in knSolve: with another kind knGo would become slow for everybody)
    return (P, seat, W) => {
      const hollow = seat ? 0 : 0.085 * Math.max(0, 1 - Math.abs(P[6]) * 2.2);
      knEuler(R0, P[3], P[4], P[5]), p0[0] = P[0], p0[1] = 94 + P[1], p0[2] = P[2], knGo(p1, p0, R0, J[1], J[0]);
      knEuler(T, P[6] * 0.45 - hollow, P[7] * 0.42, P[8] * 0.45), knMul(R1, R0, T), knGo(W.C, p1, R1, J[2], J[1]);
      knEuler(T, P[6] * 0.55 + hollow, P[7] * 0.58, P[8] * 0.55), knMul(W.R, R1, T), knGo(W.L, W.C, W.R, J[5], J[2]), knGo(W.Q, W.C, W.R, J[8], J[2]);
      return W;
    };
  })();
  var knPlace = () => ({ C: new Float32Array(3), R: new Float32Array(9), L: new Float32Array(3), Q: new Float32Array(3) });
  // The pelvis finds its own place: so far forward and so high that the left knee is bent by a and the right one by b (degrees). A small a and
  // a large b: his weight is on the back foot; the other way round he lunges. low: that much deeper. A heel that is up makes its leg longer
  function knWeight(P, a, b, low = 0) {
    const F = Float32Array.from(P), R = knEuler(new Float32Array(9), F[3], F[4], F[5]), l = knLegLong(a * Math.PI / 180), r = knLegLong(b * Math.PI / 180);
    for (const i of [12, 17]) { const t = F[i + 3], z = knRollZ(t); F[i] += z * Math.sin(F[i + 4]), F[i + 1] = knAnkle + knRollY(t), F[i + 2] += z * Math.cos(F[i + 4]); }
    let back = Math.min(F[14], F[19]), fore = Math.max(F[14], F[19]); const way = F[14] > F[19] ? 1 : -1;
    for (let i = 0; i < 24; i++) { F[2] = (back + fore) / 2, knHips(F, R); (knHipOver(0, l) - knHipOver(1, r)) * way > 0 ? fore = F[2] : back = F[2]; }
    P[2] = F[2], P[1] = knLower(knHipOver(0, l), knHipOver(1, r)) - low; return P;
  }
  // A blow from guard A to guard B becomes a table: knRowsOf rows of knN numbers from -knBefore to 1.
  // blow: { keys: [[time, { pose }, { more }], ...], step: [[time, { feet }], ...] }. A key is told from the guard.
  // set.leads: for each blow how far hips and chest run ahead of the hand, so that their greatest speeds follow each other (measured: anatomy.mjs)
  // blow.iron: when the iron falls, if something else strikes first (the shield at zi)
  // more.knee: [left, right] bend of the knees in degrees, and with it where his weight is (knWeight), more.low: that much deeper, null: this leg does not carry him
  function knForge(set, blow, A, B) {
    // (hits: only the hit is told anew. The run and the leap before it are taken from the keys as they were)
    if (blow.hits) {
      const rows = knForge(set, { ...blow, hits: null, of: blow }, A, B), told = knForge(set, { ...blow, hits: null, of: blow, keys: blow.keys.map((k) => blow.hits.find((h) => h[0] === k[0]) || k) }, A, B);
      for (let i = 0; i < knRowsOf; i++) { const t = i / (knRowsOf - 1) * (1 + knBefore) - knBefore, e = knStep(0.31, 0.44, t) * knStep(0.80, 0.58, t), P = rows.subarray(i * knN, (i + 1) * knN); if (e > 0) { for (let k = 0; k < knN; k++) P[k] += (told[i * knN + k] - P[k]) * e; for (const k of [25, 32]) { const l = Math.hypot(P[k], P[k + 1], P[k + 2]) || 1; P[k] /= l, P[k + 1] /= l, P[k + 2] /= l; } } }
      return rows.was = rows.far, rows.far = told.far, rows;
    }
    const seat = set.seat, deg = Math.PI / 180, start = Float32Array.from(set.guards[A]), end = Float32Array.from(set.guards[B]), T = [-knBefore], K = [start], rows = new Float32Array(knRowsOf * knN), W = knPlace(), more = [{}];
    for (let [t, pose, m] of blow.keys) typeof pose === "function" && (pose = pose(end)), T.push(t), K.push(pose instanceof Float32Array ? Float32Array.from(pose) : knPose(set.guards[0], { ...set.plain, ...pose })), more.push(m || {});
    T.push(1), K.push(end), more.push({});
    // The way home is even: for hands and weapon (H) the last key before the guard lies where the turn that is left asks for it, or the iron would whip back as fast as it struck
    const H = T.slice(), e = T.length - 1; if (!set.old && T[e - 1] > 0.7 && T[e - 2] > 0.6) {
      const turn = (P, Q) => Math.acos(knClamp(P[25] * Q[25] + P[26] * Q[26] + P[27] * Q[27], -1, 1)), a = turn(K[e - 2], K[e - 1]), b = turn(K[e - 1], K[e]);
      if (a + b > 1.96) H[e - 1] = T[e - 2] + (1 - T[e - 2]) * knClamp(a / (a + b * 1.25), 0.36, 0.66);
    }
    // The feet are set where they are to stand; how they get there is the work of knTread
    const steps = [[-9, Float32Array.from(start)], ...(blow.step || []).map(([t, f]) => [t, knPose(end, f)])], feet = (t) => { let P = start; for (const [s, F] of steps) if (t >= s) P = F; return P; };
    if (!seat) K.forEach((P, i) => {
      const inner = i && i < K.length - 1, m = more[i], F = feet(T[i] + (m.feet ?? (!inner ? 0 : T[i] < 0.15 ? -0.15 : T[i] < 0.6 ? 0.10 : T[i] < 0.75 ? -0.08 : 0))); for (let k = 12; k < 22; k++) P[k] = F[k];
      inner && !set.old && knWeight(P, ...(m.knee || [24, 20]), m.low);
      if (inner && !set.old && T[i] > 0.2 && T[i] < 0.36) P[2] += 0.35 * (K[i - 1][2] - P[2]); // (and does not run ahead of it)
      if (inner && !set.old && T[i] > 0.76) P[2] += 0.45 * (K[i - 1][2] - P[2]); // (his weight comes home after the foot)
    });
    const lead = set.leads?.[set.blows.indexOf(blow.of || blow)] || [0.085, 0.045], pick = (list, a, b) => list.map((P) => P.slice(a, b)), hips = knLine(T, pick(K, 0, 6)), back = knLine(T, pick(K, 6, 9)), head = knLine(T, pick(K, 9, 12)), rest = knLine(H, pick(K, 35, 44)), roll = knLine(H, pick(K, 28, 29)), point = knLine(H, pick(K, 25, 28), true), face = knLine(H, pick(K, 32, 35), true), sole = knLine(T, K.map((P) => [P[15], P[16], P[20], P[21]]));
    const body = (t, P) => { const e = knStep(-knBefore, -knBefore + 0.2, t) * knStep(1, 0.85, t); hips(t + lead[0] * e, P, 0), back(t + lead[1] * e, P, 6); return knWhere(P, seat, W); };
    // The fist as the shoulder sees it: which way and how far. So it goes round the shoulder
    const seen = (i, left) => { const P = Float32Array.from(K[i]), w = body(H[i], P), S = left ? w.L : w.Q, R = w.R, g = left ? 29 : 22, v = [0, 1, 2].map((c) => w.C[c] + K[i][g + c] - knJoint[2][c] - S[c]), q = [0, 1, 2].map((c) => R[c * 3] * v[0] + R[c * 3 + 1] * v[1] + R[c * 3 + 2] * v[2]), l = Math.hypot(...q); return [...q.map((x) => x / l), l]; };
    const round = (left) => { const V = K.map((_, i) => seen(i, left)), way = knLine(H, V.map((v) => v.slice(0, 3)), true), far = knLine(H, V.map((v) => [v[3]])), O = [0, 0, 0, 0]; return (t, P, w) => { way(t, O), far(t, O, 3); const l = O[3] / Math.hypot(O[0], O[1], O[2]), S = left ? w.L : w.Q, R = w.R, g = left ? 29 : 22; for (let c = 0; c < 3; c++) P[g + c] = S[c] - w.C[c] + knJoint[2][c] + (R[c] * O[0] + R[3 + c] * O[1] + R[6 + c] * O[2]) * l; }; };
    const tip = set.free ? knLine(H, K.map((P) => knLeftWay(P, [0, 0, 0])), true) : null, right = round(false), left = set.free ? round(true) : ((o) => (t, P) => o(t, P, 29))(knLine(H, pick(K, 29, 32), true));
    for (let i = 0; i < knRowsOf; i++) {
      const t = i / (knRowsOf - 1) * (1 + knBefore) - knBefore, P = rows.subarray(i * knN, (i + 1) * knN), F = feet(t), w = body(t, P);
      head(t, P, 9), P.set(F.subarray(12, 22), 12), sole(t, [], 0); const s = [0, 0, 0, 0]; sole(t, s), P[15] = s[0], P[16] = s[1], P[20] = s[2], P[21] = s[3];
      point(t, P, 25), roll(t, P, 28), face(t, P, 32), rest(t, P, 35), right(t, P, w), left(t, P, w);
      for (const k of [25, 32]) { const l = Math.hypot(P[k], P[k + 1], P[k + 2]) || 1; P[k] /= l, P[k + 1] /= l, P[k + 2] /= l; }
      // The left hand changes its place on the shaft from before the right one to behind it: it lets go, passes outside and takes hold again
      let n = 0; while (n < H.length - 2 && t > H[n + 1]) n++;
      const a = K[n][37], b = K[n + 1][37];
      if (a * b < 0 && K[n][36] > 0.5 && K[n + 1][36] > 0.5) knChangeHands(P, a, b, knClamp((t - H[n]) / (H[n + 1] - H[n])));
    }
    blow.point ? knStraight(rows, seat, blow.iron) : set.keen && blow.left !== 1 && knKeen(rows, seat, set.keen, 0, null, blow.iron), blow.left && knKeen(rows, seat, set.keen, 1, (i, o) => tip(i / (knRowsOf - 1) * (1 + knBefore) - knBefore, o));
    if (set.keen && (blow.point || blow.left === 1)) for (let i = 0, was = start[28]; i < knRowsOf; i++) { const P = knFaced(rows.subarray(i * knN, (i + 1) * knN), seat); const t = i / (knRowsOf - 1) * (1 + knBefore) - knBefore; blow.point && P[36] < 0.5 && (P[28] += 0.6 * knStep(-0.1, 0.2, t) * knStep(0.92, 0.72, t)); P[28] -= Math.round((P[28] - was) / knTau) * knTau, was = P[28]; } // (a weapon that does not cut in this blow keeps its edge to the enemy; a fist that thrusts lies a little over on its side, or the wrist would have to break)
    { const h = Math.round(((blow.iron ?? zi) + knBefore) / (1 + knBefore) * (knRowsOf - 1)) * knN; rows.far = rows[h + 2] + 30 * (rows[h + 3] + rows[h + 6]) + rows[h + 24] - rows[h + 27] * rows[h + 43]; } // (how far before him the hand that thrusts is when it lands: 04yz-act.js, d.stop)
    return rows;
  }
  // ----- The edge leads -----
  // the owner: the cutting edge leads every cut, the blade never lands flat. Every iron looks to +z of its bone, so the shapes are right; the poses only
  // have to be turned. Nobody writes that turn down by hand: the forge knows the way of the iron and turns the edge into it (tools/look/edge.mjs measures it).
  // The edge without any roll: forward on an upright weapon, down on a levelled one. R: the frame the weapon is told in
  function knEdgeOf(o, D, R) {
    const x = R[0], y = R[1], z = R[2], q = x * D[0] + y * D[1] + z * D[2], w = 0.3 * q * q, a = y * D[2] - z * D[1] + R[6] * w, b = z * D[0] - x * D[2] + R[7] * w, c = x * D[1] - y * D[0] + R[8] * w, e = a * D[0] + b * D[1] + c * D[2];
    o[0] = a - D[0] * e, o[1] = b - D[1] * e, o[2] = c - D[2] * e; return knUnit(o);
  }
  // (All vectors here are typed ones, like those of the poses: a single plain array makes knCross and knUnit slow for every man of every frame)
  var knV3 = (x, y, z) => { const o = new Float32Array(3); o[0] = x, o[1] = y, o[2] = z; return o; };
  // Which way a left blade points, told in the frame of the pose: up, across the way its edge looks, and canted
  function knLeftWay(P, o) { const N = knUnit(knV3(P[32], P[33], P[34])), U = knSetOver(knV3(0, 1, 0), N), X = knCross(knV3(0, 0, 0), U, N), c = Math.cos(P[35]), s = Math.sin(P[35]); for (let i = 0; i < 3; i++) o[i] = U[i] * c + X[i] * s; return o; }
  var knKeenAt = (() => { // where fist and weapon of a pose are in the world: C the chest, K the frame of the weapon, G the fist, D the way it points
    const W = knPlace(), C = W.C, K = new Float32Array(9);
    return (P, seat, left = 0) => {
      knWhere(P, seat, W); for (let i = 0; i < 9; i++) K[i] = W.R[i] * (1 - P[42]) + (i % 4 ? 0 : P[42]);
      const o = left ? 29 : 22, G = new Float32Array(3), D = new Float32Array(3); knGo(G, C, K, knV3(P[o], P[o + 1], P[o + 2]), knJoint[2]);
      if (!left) return knUnit(knTurn(D, K, P[25], P[26], P[27])), { C, K, G, D, Q: W.Q };
      const u = knLeftWay(P, knV3(0, 0, 0)); return knUnit(knTurn(D, K, u[0], u[1], u[2])), { C, K, G, D, N: knUnit(knTurn(new Float32Array(3), K, P[32], P[33], P[34])) };
    };
  })();
  var knAngle = (E, D, o) => Math.atan2((D[1] * o[2] - D[2] * o[1]) * E[0] + (D[2] * o[0] - D[0] * o[2]) * E[1] + (D[0] * o[1] - D[1] * o[0]) * E[2], knDot(E, o)); // how far E is turned from o round D
  var knRound = (E, D, a) => { const c = Math.cos(a), s = Math.sin(a), x = D[1] * E[2] - D[2] * E[1], y = D[2] * E[0] - D[0] * E[2], z = D[0] * E[1] - D[1] * E[0]; return knV3(E[0] * c + x * s, E[1] * c + y * s, E[2] * c + z * s); }, knSetOver = (E, D) => { const q = knDot(E, D); return knUnit(knV3(E[0] - D[0] * q, E[1] - D[1] * q, E[2] - D[2] * q)); };
  // A cut. keen: how far from the grip the middle of the iron is. From the top of the swing to its end the edge looks where the iron goes; before and after it turns out of
  // the guard and into the next one, evenly and by the shortest way
  function knKeen(rows, seat, keen, left, way, at = zi) {
    const n = knRowsOf, row = (i) => rows.subarray(i * knN, (i + 1) * knN), L = Array.from({ length: n }, (_, i) => { const P = row(i), q = knKeenAt(P, seat, left), l = left ? keen : keen - P[43]; if (way) { const o = knV3(0, 0, 0); way(i, o), knUnit(knTurn(q.D, q.K, o[0], o[1], o[2])); } q.R = Float32Array.from(q.K), q.M = [0, 1, 2].map((c) => q.G[c] + q.D[c] * l); return q; });
    const O = L.map((q, i) => left ? null : knEdgeOf(knV3(0, 0, 0), q.D, q.R)), was = (i) => left ? knSetOver(L[i].N, L[i].D) : knRound(O[i], L[i].D, row(i)[28]), hit = Math.round((at + knBefore) / (1 + knBefore) * (n - 1));
    const V = L.map((q, i) => { const a = L[Math.max(0, i - 1)].M, b = L[Math.min(n - 1, i + 1)].M, v = knV3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e = knDot(v, q.D); return knV3(v[0] - q.D[0] * e, v[1] - q.D[1] * e, v[2] - q.D[2] * e); }), fast = V.map((v) => Math.hypot(...v)), most = Math.max(...fast.slice(hit - 12, hit + 3));
    let a = Math.min(hit, fast.indexOf(most)), b = hit; while (a > 1 && fast[a - 1] > most * 0.3) a--; while (b < n - 2 && fast[b + 1] > most * 0.45 && b < hit + 16) b++;
    // from the hit backwards and forwards, never faster than a hand turns
    const E = [], turn = (from, to, i) => { const T = knSetOver(from, L[i].D), w = knAngle(to, L[i].D, T); return knRound(T, L[i].D, Math.abs(w) > 0.62 ? w - 0.32 * Math.sign(w) : knClamp(w, -0.30, 0.30)); };
    E[hit] = knUnit(Float32Array.from(V[hit])); for (let i = hit - 1; i >= a; i--) E[i] = turn(E[i + 1], V[i], i); for (let i = hit + 1; i <= b; i++) E[i] = turn(E[i - 1], V[i], i);
    for (let i = a - 1; i >= 0; i--) E[i] = knSetOver(E[i + 1], L[i].D); for (let i = b + 1; i < n; i++) E[i] = knSetOver(E[i - 1], L[i].D);
    const x = knAngle(was(0), L[0].D, E[0]), y = knAngle(was(n - 1), L[n - 1].D, E[n - 1]);
    for (let i = 0; i < a; i++) E[i] = knRound(E[i], L[i].D, x * (1 - knStep(0, 1, i / a))); for (let i = b + 1; i < n; i++) E[i] = knRound(E[i], L[i].D, y * knStep(0, 1, (i - b) / (n - 1 - b)));
    let old = null; for (let i = 0; i < n; i++) {
      const P = row(i), { D, R } = L[i]; let r;
      if (left) { // N is the edge, the cant says where the blade points. An edge that looks straight down has no up: a little aside
        const N = E[i], q = [0, 1, 2].map((c) => R[c * 3] * N[0] + R[c * 3 + 1] * N[1] + R[c * 3 + 2] * N[2]); P[32] = q[0], P[33] = q[1], P[34] = q[2]; const u = knSetOver(knV3(R[3], R[4], R[5]), N), s = knCross(knV3(0, 0, 0), u, N); r = Math.atan2(knDot(D, s), knDot(D, u));
      } else r = knAngle(E[i], D, O[i]);
      const k = left ? 35 : 28; r -= Math.round((r - (old ?? P[k])) / knTau) * knTau, P[k] = old = r;
    }
  }
  // A thrust: the shaft runs along itself. Fist and point stay on the line on which the point arrives, from the end of the wind-up till the arm is back. At the hit the arm
  // is not yet long: the point still drives when it meets the enemy
  function knStraight(rows, seat, at = zi) {
    const n = knRowsOf, hit = Math.round((at + knBefore) / (1 + knBefore) * (n - 1)), { G: g, D: d } = knKeenAt(rows.subarray(hit * knN, (hit + 1) * knN), seat);
    // One arm thrusts from beside him: the line runs from where the fist is drawn back to where the point arrives. Along the line of the hit alone it would pass through his armpit
    if (!seat && rows[hit * knN + 36] < 0.5) { const { G: a } = knKeenAt(rows.subarray(29 * knN, 30 * knN), seat), t = [0, 1, 2].map((c) => g[c] + d[c] * 110); for (let c = 0; c < 3; c++) d[c] = t[c] - a[c]; knUnit(d); for (let c = 0; c < 3; c++) g[c] = t[c] - d[c] * 110; }
    // No fist fits into its own shoulder: a line that passes it too near moves down, or up when it lies above
    if (rows[hit * knN + 36] < 0.5) for (let i = 26, v = knV3(0, 0, 0); i < hit; i++) { const { G, Q } = knKeenAt(rows.subarray(i * knN, (i + 1) * knN), seat), s = knDot(knV3(G[0] - g[0], G[1] - g[1], G[2] - g[2]), d); for (let c = 0; c < 3; c++) v[c] = g[c] + d[c] * s - Q[c]; const l = Math.hypot(...v), e = 25 - l; if (e > 0) { if (v[1] < 8) v[1] -= 14; const b = knDot(v, d); for (let c = 0; c < 3; c++) v[c] -= d[c] * b; const n = Math.hypot(...v) || 1; for (let c = 0; c < 3; c++) g[c] += v[c] / n * e; } }
    // No further than the arm is long: what is too much where he reaches furthest is taken off the whole way
    let long = 0; if (rows[hit * knN + 36] < 0.5) for (let i = hit - 1; i < hit + 5; i++) { const { G, Q } = knKeenAt(rows.subarray(i * knN, (i + 1) * knN), seat), v = knV3(g[0] - Q[0], g[1] - Q[1], g[2] - Q[2]), b = knDot(v, d), s = knDot(knV3(G[0] - g[0], G[1] - g[1], G[2] - g[2]), d); long = Math.max(long, s + b - Math.sqrt(Math.max(0, 2700 - knDot(v, v) + b * b))); }
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1) * (1 + knBefore) - knBefore - (at - zi), w = knStep(-0.45, 0.02, t) * knStep(0.80, 0.56, t), late = 14 * knStep(0.24, 0.38, t) * knStep(0.53, 0.38, t), P = rows.subarray(i * knN, (i + 1) * knN); if (w < 0.001) continue;
      const { C, K, G, D } = knKeenAt(P, seat), s = (G[0] - g[0]) * d[0] + (G[1] - g[1]) * d[1] + (G[2] - g[2]) * d[2] - late - long * knStep(0.05, 0.40, t); for (let c = 0; c < 3; c++) G[c] += (g[c] + d[c] * s - G[c]) * w - C[c], D[c] += (d[c] - D[c]) * w; knUnit(D);
      for (let c = 0; c < 3; c++) P[22 + c] = knJoint[2][c] + K[c * 3] * G[0] + K[c * 3 + 1] * G[1] + K[c * 3 + 2] * G[2], P[25 + c] = K[c * 3] * D[0] + K[c * 3 + 1] * D[1] + K[c * 3 + 2] * D[2];
    }
  }
  // In a guard the edge looks at the enemy, as far as the way the weapon points allows it: down, when it is levelled at him
  function knFaced(P, seat) {
    const { K, D } = knKeenAt(P, seat), e = knClamp((D[2] - 0.75) / 0.2), o = knEdgeOf(knV3(0, 0, 0), D, K); P[28] = knAngle(knSetOver(knV3(0, -e, 1 - 0.9 * e), D), D, o); return P;
  }
  // The left hand changes its place on the shaft from a to b (as q goes from 0 to 1): it lets go, passes outside and takes hold again
  function knChangeHands(P, a, b, q) {
    const m = knStep(0.08, 0.92, q), o = Math.sin(Math.PI * m), e = a + (b - a) * m;
    P[36] = 1 - knStep(0.03, 0.30, q) * knStep(0.97, 0.70, q), P[37] = q < 0.5 ? a : b, P[29] = P[22] + P[25] * e + 7 * o, P[30] = P[23] + P[26] * e - 2 * o, P[31] = P[24] + P[27] * e + 5 * o;
  }
  // One way to hold it goes over into another by e. A left hand that comes to the other side of the right one does not slide through it
  function knRegrip(Q, P, e) { const a = Q[37], b = P[37], turn = e > 0.001 && e < 0.999 && a * b < 0 && Q[36] > 0.5 && P[36] > 0.5; knLerp(Q, P, e); turn && knChangeHands(Q, a, b, e); }
  // The table of one blow, made when it is asked for the first time
  function knBlowTable(set, blow, A, B) { const key = (blow * 8 + A) * 8 + B; return (set.tables ??= [])[key] ??= knForge(set, set.blows[blow], A, B); }
  // Row of a table at the time u, mixed into the pose Q by e, the feet by e * legs
  function knShowBlow(T, u, Q, e, legs) {
    const x = knClamp((u + knBefore) / (1 + knBefore)) * (knRowsOf - 1.001), i = x | 0, f = x - i, a = i * knN, b = a + knN;
    if (e > 0.999 && legs > 0.999) for (let k = 0; k < knN; k++) Q[k] = T[a + k] + (T[b + k] - T[a + k]) * f;
    else { const g = e * legs; for (let k = 0; k < knN; k++) Q[k] += (T[a + k] + (T[b + k] - T[a + k]) * f - Q[k]) * (k > 11 && k < 22 || k === 1 ? g : e); }
    if (legs > 0.999) for (let c = f < 0.5 ? a : b, k = 12; k < 22; k++) if (k !== 15 && k !== 20) Q[k] = T[c + k]; // (a foot is told at once where it has to go, not by and by)
  }

  // ----- The trades -----
  {
    const K = knPose, G = (o, knee = [28, 20], low = 0) => knWeight(K(knRest, { ws: 1, ...o }), ...knee, low), up = Math.PI;
    // Left foot forward, the right one turned out behind: the feet of nearly every guard, wide or long
    const feet = (x, z, back = z, out = -0.85) => ({ fl: [x, 8.5, z, 0, 0.10], fr: [-x - 1, 8.5, -back, 0, out] });
    // The front foot steps out by n and comes home; the back foot stays where it is, its heel comes up and turns out
    const step = (n, heel = 0.5, x = 12, z = 21, off = 0.02, home = 0.70) => [[off, { fl: [x, 8.5, z + n, 0, 0.04] }], [0.20, { fl: [x, 8.5, z + n, 0, 0.04], fr: [-x - 1, 8.5, -z, heel, -0.42] }], [home, {}]];
    // Every blow has feet of its own, or forty men lift the same heel. pass: he draws the left foot in and gathers himself over the right one, then the right foot goes through and
    // lands before the left as the blow lands; hip and shoulder come round with it, so a cut in two hands ends before a breast that has turned and no arm lies across the belly.
    // n: how far before him it lands, z: where the left foot is drawn to. out: he steps aside with the left foot and turns on the ball of the right one. beside: the right foot
    // goes out of the line. gather: the rear foot is drawn up first, then he pushes off it. plant: the feet stay, the knees do the work
    const pass = (n = 38, x = 13, z = -8, home = 0.62) => { const l = { fl: [x, 8.5, z, 0, 0.34] }, r = { fr: [-9, 8.5, n, 0, -0.06] }; return [[-0.46, l], [0, { ...l, ...r }], [0.24, { fl: [x, 8.5, z, 0.34, 0.62], ...r }], [home, r], [home + 0.16, {}]]; };
    const out = (n, w = 9, x = 13, z = 22, home = 0.72) => [[0, { fl: [x + w, 8.5, z + n, 0, -0.10] }], [0.20, { fl: [x + w, 8.5, z + n, 0, -0.10], fr: [-x - 1, 8.5, -z, 0.62, -0.02] }], [home, {}]];
    const beside = (w = 12, n = 10, x = 13, z = 22, home = 0.72) => [[0.02, { fr: [-x - 1 - w, 8.5, n - z, 0, -0.62] }], [0.20, { fl: [x, 8.5, z, 0.16, 0.05], fr: [-x - 1 - w, 8.5, n - z, 0, -0.62] }], [home, {}]];
    const gather = (n = 13, x = 11, z = 24, home = 0.66) => [[-0.40, { fr: [-x - 1, 8.5, n - z, 0, -0.85] }], [0.20, { fr: [-x - 1, 8.5, n - z, 0.35, -0.60] }], [home, {}]];
    const plant = (heel = 0.18, x = 13, z = 22) => [[0.16, { fr: [-x - 1, 8.5, -z, heel, -0.60] }], [0.74, {}]];
    // What the body does in a blow from the right: wound up over the back foot, driving, landing over the front foot, going on past the target
    const back = { knee: [10, 40] }, fore = { knee: [38, 8] }, home = { knee: [30, 22] };
    const wound = { h: [-3, 0, -10], hr: [-0.03, -0.66, 0.02], s: [-0.05, -0.42, -0.05], hd: [-0.08, -0.02, 0] };
    const drives = { h: [0, 0, 4], hr: [0.05, -0.16, 0], s: [0.03, -0.26, 0], hd: [-0.06, 0, 0] };
    const lands = { h: [2, 0, 13], hr: [0.08, 0.06, 0], s: [0.13, 0.28, 0.03], hd: [-0.04, 0, 0] };
    const past = { h: [3, 0, 13], hr: [0.08, 0.14, 0], s: [0.22, 0.44, 0.06], hd: [0, 0.03, 0] };
    // The same when the right foot passes: hip and shoulder come round to the enemy
    const comes = { h: [4, 0, 4], hr: [0.04, -0.10, 0], s: [0.02, -0.24, 0], hd: [-0.06, 0, 0] }, meets = { h: [-1, 0, 13], hr: [0.08, 0.34, 0], s: [0.14, 0.22, 0.02], hd: [-0.04, 0, 0] }, turns = { h: [-3, 0, 13], hr: [0.09, 0.44, 0], s: [0.24, 0.44, 0.05], hd: [0, 0.03, 0] };
    // With both hands on the weapon the hips come round as far, but the breast only as far as the fists have come: ahead of them the left arm would lie across it, behind them the right one
    const draws2 = { ...comes, hr: [0.04, -0.04, 0], s: [0.02, -0.58, 0] }, meets2 = { ...meets, hr: [0.08, 0.26, 0], s: [0.14, -0.12, 0.02] }, turns2 = { ...turns, hr: [0.09, 0.32, 0], s: [0.24, 0.03, 0.05] };
    const calm = { h: [0, 0, 3], hr: [0.03, -0.20, 0], s: [0.08, -0.02, 0], hd: [-0.08, 0, 0] };

    // Sword and shield. Guards: drawn back over the shoulder; the point over the rim; low behind the hip; open, blade and shield apart
    const shield = { o: [15, 136, 35], n: [0.24, 0.10, 0.97], ol: -0.04 }, cover = { o: [8, 138, 38], n: [0.10, 0.12, 0.98], ol: 0 }, aside = { o: [25, 132, 25], n: [0.70, 0.16, 0.70], ol: -0.10 };
    knFights.sword = {
      keen: 50,
      leads: [[0.085, 0.02], [0.115, 0.03], [0.085, 0.045], [0.05, 0.03], [0.03, 0.01]],
      guards: [
        G({ ...feet(12, 21), h: [0, -1, -4], hr: [0.02, -0.44, 0], s: [0.02, -0.22, 0], hd: [-0.13, 0, 0], g: [-37, 150, -5], d: [-0.30, 0.84, -0.45], rl: 0.6, er: 0.10, ...shield }),
        G({ ...feet(11, 24), h: [0, -2, 0], hr: [0.03, -0.50, 0], s: [0.06, -0.20, 0], hd: [-0.12, 0, 0], g: [-31, 141, 13], d: [0.20, 0.06, 0.98], er: 0.15, ...shield }),
        G({ ...feet(13, 22), h: [0, -4, 2], hr: [0.03, -0.42, 0], s: [0.08, -0.26, 0], hd: [-0.14, 0, 0], g: [-36, 97, -10], d: [-0.36, -0.30, -0.88], ...cover }),
        G({ ...feet(14, 17), h: [-1, -1, -3], hr: [0, -0.30, 0], s: [0, -0.10, 0], hd: [-0.13, 0, 0], g: [-42, 116, 14], d: [-0.46, 0.76, 0.45], rl: 0.7, ...aside }),
      ],
      blows: [
        { // from the right shoulder down to the left knee
          keys: [[0.10, { ...wound, g: [-36, 163, -12], d: [-0.10, 0.42, -0.90], er: 0.35, ...cover }, back], [0.27, { ...drives, g: [-29, 169, 10], d: [-0.16, 0.42, -0.89], er: 0.35, ...cover }, { knee: [26, 24] }], [0.37, { ...lands, g: [-16, 156, 46], d: [-0.05, 0.90, 0.42], ...shield }, { knee: [32, 12] }],
            [0.45, { ...lands, g: [-5, 131, 62], d: [0.06, 0.20, 0.98], o: [21, 133, 27], n: [0.60, 0.16, 0.78] }, fore], [0.50, { ...lands, g: [-1, 124, 62], d: [0.12, 0.02, 0.99], o: [23, 132, 25], n: [0.64, 0.16, 0.75] }, { knee: [42, 8] }], [0.64, { ...past, g: [17, 98, 42], d: [0.66, -0.45, 0.60], ...aside }, { knee: [36, 12] }], [0.80, { ...calm, g: [-10, 108, 40], d: [0.20, 0.42, 0.88], ...shield }, home]],
          step: step(16) },
        { // the thrust over the rim (an axe or a mace has no point)
          not: /^(axe|mace|club)$/, point: 1,
          keys: [[0.12, { ...wound, g: [-34, 135, -8], d: [0.16, 0.10, 0.98], ...cover }, back], [0.33, { ...drives, hr: [0.05, -0.30, 0], s: [0.03, -0.38, 0], g: [-26, 138, 26], d: [0.12, 0.05, 0.99], ...cover }, { knee: [30, 14] }], [0.45, { ...lands, s: [0.14, 0.34, 0.02], g: [-9, 139, 68], d: [0.03, 0, 1], o: [23, 133, 26], n: [0.66, 0.16, 0.74] }, fore], [0.52, { ...lands, s: [0.15, 0.36, 0.02], g: [-8, 138, 69], d: [0.03, -0.02, 1], o: [23, 133, 24], n: [0.66, 0.16, 0.74] }, { knee: [42, 8] }], [0.70, { ...calm, g: [-25, 130, 30], d: [0.08, 0.16, 0.98], ...shield }, home]],
          step: step(21, 0.12) },
        { // backhand: from over the left shoulder, across to the right
          keys: [[0.10, { h: [1, 0, -8], hr: [-0.02, -0.20, 0], s: [-0.02, 0.36, 0.04], hd: [-0.08, 0, 0], g: [-2, 144, 36], d: [0.62, 0.60, -0.50], er: 0.45, o: [24, 122, 20], n: [0.66, 0.05, 0.74] }, back], [0.31, { h: [0, 0, 5], hr: [0.05, -0.10, 0], s: [0.04, 0.16, 0], hd: [-0.06, 0, 0], g: [2, 146, 36], d: [0.72, 0.60, -0.22], er: 0.4, o: [25, 124, 18], n: [0.72, 0.05, 0.70] }, { knee: [28, 18] }],
            [0.45, { h: [1, 0, 12], hr: [0.08, -0.12, 0], s: [0.12, -0.10, 0], hd: [-0.04, 0, 0], g: [-13, 136, 58], d: [0.06, 0.16, 0.98], o: [21, 132, 26], n: [0.52, 0.12, 0.84] }, fore], [0.50, { h: [1, 0, 12], hr: [0.08, -0.14, 0], s: [0.13, -0.14, 0], hd: [-0.04, 0, 0], g: [-17, 132, 56], d: [-0.08, 0.06, 0.99], ...shield }, { knee: [40, 8] }], [0.77, { h: [0, 0, 9], hr: [0.06, -0.30, 0], s: [0.14, -0.30, 0], hd: [-0.03, 0, 0], g: [-39, 115, 33], d: [-0.72, -0.10, 0.68], ...cover }, { knee: [32, 16] }], [0.89, { ...calm, g: [-42, 112, 14], d: [-0.42, 0.72, 0.55], ...shield }, home]],
          step: beside(12, 10, 12, 21) },
        { // over the rim from above, and the right foot goes through with it: an axe hews, a sword cleaves
          keys: [[-0.05, { ...wound, hr: [-0.03, -0.50, 0], s: [-0.12, -0.30, -0.02], g: [-27, 176, -6], d: [-0.10, 0.36, -0.93], er: 0.4, ...cover }, { knee: [22, 27] }], [0.27, { ...comes, s: [-0.02, -0.20, 0], g: [-24, 180, 14], d: [-0.10, 0.52, -0.85], er: 0.4, ...cover }, { knee: [30, 34] }], [0.37, { ...comes, hr: [0.06, 0.12, 0], s: [0.08, 0.02, 0], g: [-17, 164, 46], d: [-0.05, 0.92, 0.38], ...cover }, { knee: [46, 36] }],
            [0.45, { ...meets, s: [0.20, 0.20, 0], g: [-8, 137, 61], d: [0.02, 0.22, 0.98], o: [25, 126, 20], n: [0.74, 0.10, 0.66] }, { knee: [42, 30] }], [0.51, { ...meets, s: [0.26, 0.24, 0], g: [-7, 124, 60], d: [0.03, -0.06, 1], o: [27, 124, 16], n: [0.78, 0.10, 0.62] }, { knee: [46, 40] }], [0.66, { ...turns, hr: [0.10, 0.38, 0], s: [0.32, 0.30, 0.03], g: [-6, 100, 47], d: [0.10, -0.38, 0.92], o: [27, 124, 16], n: [0.78, 0.10, 0.62] }, { knee: [50, 44] }], [0.84, { ...calm, s: [0.14, 0.06, 0], g: [-22, 108, 38], d: [-0.10, 0.46, 0.88], ...shield }, { knee: [32, 24] }]],
          step: pass(38, 12) },
        { // the beard of the axe goes over the rim of the shield and tears it down: he throws his weight back on to the right leg
          only: /axe/, pulls: true, // (after the hit comes a second movement: the measure of a blow ends with the hit)
          keys: [[0.08, { ...wound, g: [-33, 162, -10], d: [-0.12, 0.44, -0.89], er: 0.3, ...cover }, { knee: [14, 36] }], [0.29, { ...drives, g: [-27, 171, 14], d: [-0.06, 0.60, -0.80], er: 0.3, ...cover }, { knee: [40, 10] }], [0.45, { ...lands, s: [0.14, 0.26, 0], g: [-8, 141, 66], d: [0.10, 0.02, 0.995], rl: 0, ...shield }, { knee: [44, 8] }], [0.54, { ...lands, s: [0.12, 0.20, 0], g: [-10, 131, 60], d: [0.10, 0.02, 0.995], ...shield }, { knee: [42, 10] }],
            [0.74, { h: [-3, 0, -8], hr: [-0.02, -0.52, 0], s: [0.10, -0.34, 0], hd: [-0.08, 0, 0], g: [-33, 106, 12], d: [0.10, 0.18, 0.98], ...cover }, { knee: [14, 44] }], [0.90, { ...calm, h: [-1, 0, -2], hr: [0.01, -0.44, 0], g: [-38, 114, 10], d: [-0.24, 0.62, 0.75], ...shield }, { knee: [24, 32] }]],
          step: [[0.02, { fl: [12, 8.5, 34, 0, 0.04] }], [0.20, { fl: [12, 8.5, 34, 0, 0.04], fr: [-13, 8.5, -21, 0.3, -0.55] }], [0.60, { fr: [-13, 8.5, -21, 0, -0.80] }]] },
      ],
      not: [null, /^(axe|mace|club)$/],
    };
    // Spear and shield. Guards: level beside the ribs; low behind the hip, the point up; high beside the shoulder
    const rim = { o: [23, 133, 26], n: [0.66, 0.16, 0.74], ol: 0 }, over = { rl: Math.PI, er: 0.25 };
    knFights.wall = {
      leads: [[0.085, 0.045], [0.085, 0.045], [0.085, 0.02], [0.05, 0.02]],
      guards: [
        G({ ...feet(12, 22), h: [0, -2, -2], hr: [0.03, -0.46, 0], s: [0.06, -0.24, 0], hd: [-0.12, 0, 0], g: [-33, 115, 2], d: [0.13, 0.10, 0.985], ...shield }),
        G({ ...feet(13, 23), h: [0, -4, 1], hr: [0.04, -0.50, 0], s: [0.10, -0.24, 0], hd: [-0.14, 0, 0], g: [-34, 97, -8], d: [0.13, 0.27, 0.95], ...cover }),
        G({ ...feet(11, 23), h: [0, -1, -2], hr: [0.02, -0.52, 0], s: [0.02, -0.24, 0], hd: [-0.12, 0, 0], g: [-37, 134, -4], d: [0.15, -0.03, 0.99], er: 0.2, ...shield }),
      ],
      blows: [
        { // past the edge of the shield, the whole man behind it
          point: 1, keys: [[0.10, { ...wound, g: [-35, 112, -20], d: [0.15, 0.10, 0.98], ...cover }, back], [0.33, { ...drives, g: [-29, 118, 20], d: [0.10, 0.07, 0.99], ...cover }, { knee: [32, 14] }], [0.45, { ...lands, s: [0.16, 0.34, 0.02], g: [-10, 129, 67], d: [0.04, 0.04, 1], ...rim }, fore], [0.51, { ...lands, s: [0.17, 0.36, 0.02], g: [-9, 128, 68], d: [0.03, 0.03, 1], ...rim }, { knee: [44, 8] }], [0.68, { ...calm, g: [-28, 118, 26], d: [0.10, 0.09, 0.99], ...shield }, home]],
          step: step(20, 0.3) },
        { // over the rim into the face, the thumb towards the butt; the point stays as high as it was
          point: 1, keys: [[0.12, { ...wound, s: [-0.10, -0.42, -0.06], g: [-34, 163, -14], d: [0.14, 0.0, 0.99], ...over, ...cover }, back], [0.32, { ...drives, g: [-29, 169, 16], d: [0.10, -0.02, 0.995], ...over, ...cover }, { knee: [30, 14] }], [0.45, { ...lands, s: [0.20, 0.32, 0.02], g: [-11, 162, 58], d: [0.04, -0.09, 0.995], ...over, ...rim }, fore], [0.51, { ...lands, s: [0.22, 0.34, 0.02], g: [-10, 159, 59], d: [0.04, -0.12, 0.99], ...over, ...rim }, { knee: [42, 8] }], [0.68, { ...calm, g: [-29, 150, 20], d: [0.10, -0.05, 0.99], ...over, ...shield }, home]],
          step: gather(13, 12, 22) },
        { // low, under the other man's shield: he goes down with it behind his own
          point: 1, keys: [[0.10, { ...wound, h: [-2, 0, -8], g: [-35, 104, -16], d: [0.14, 0.12, 0.98], ...cover }, { knee: [22, 46] }], [0.33, { ...drives, s: [0.16, -0.24, 0], g: [-30, 102, 20], d: [0.09, -0.02, 0.995], ...cover }, { knee: [44, 26] }], [0.45, { ...lands, s: [0.30, 0.26, 0.02], g: [-12, 110, 64], d: [0.03, -0.12, 0.99], ...cover, o: [14, 140, 36] }, { knee: [54, 20] }], [0.51, { ...lands, s: [0.32, 0.28, 0.02], g: [-11, 108, 65], d: [0.03, -0.14, 0.99], ...cover, o: [14, 140, 36] }, { knee: [56, 20] }], [0.70, { ...calm, g: [-30, 108, 22], d: [0.10, 0.08, 0.99], ...shield }, { knee: [36, 26] }]],
          step: step(16, 0.35, 12, 23) },
        { // the shield goes ahead and pushes, the right foot follows through, and with it comes the spear
          point: 1, keys: [[-0.05, { ...wound, hr: [-0.02, -0.56, 0], g: [-36, 118, -16], d: [0.16, 0.08, 0.98], ...cover }, { knee: [22, 27] }], [0.24, { ...comes, g: [-32, 118, 6], d: [0.12, 0.06, 0.99], o: [6, 138, 47], n: [0.06, 0.08, 0.99], ol: 0 }, { knee: [32, 32] }], [0.36, { ...comes, hr: [0.06, 0.12, 0], s: [0.08, -0.04, 0], g: [-26, 122, 34], d: [0.08, 0.05, 0.995], o: [14, 136, 41], n: [0.30, 0.12, 0.94], ol: 0 }, { knee: [44, 34] }], [0.45, { ...meets, g: [-13, 130, 63], d: [0.03, 0.03, 1], ...rim }, { knee: [42, 30] }], [0.51, { ...meets, s: [0.16, 0.24, 0.02], g: [-12, 129, 64], d: [0.03, 0.02, 1], ...rim }, { knee: [46, 38] }], [0.70, { ...calm, g: [-28, 118, 26], d: [0.10, 0.09, 0.99], ...shield }, { knee: [38, 30] }]],
          step: pass(38, 12) },
      ],
    };
    // The Japanese sword in both hands. Beside the ear, before the middle, over the head. The cuts are drawn: at the end the blade is pulled home
    const both = (o) => ({ lh: 1, ld: -13, ...o });
    knFights.katana = {
      keen: 48,
      leads: [[0.05, 0.02], [0.10, 0.045], [0.10, 0.06]],
      guards: [
        G(both({ ...feet(12, 21), hr: [0.01, -0.46, 0], s: [0.01, -0.22, 0], hd: [-0.12, 0, 0], g: [-14, 139, 25], d: [-0.62, 0.76, -0.20], rl: 1.0, er: 0.25 })),
        G(both({ ...feet(9, 20), hr: [0.03, -0.20, 0], s: [0.04, -0.06, 0], hd: [-0.13, 0, 0], g: [-3, 108, 38], d: [0.02, 0.46, 0.89], ld: -14 })),
        G(both({ ...feet(10, 19), hr: [0, -0.24, 0], s: [-0.03, -0.08, 0], hd: [-0.12, 0, 0], g: [-4, 172, 22], d: [-0.12, 0.70, -0.70], er: 0.1, el: 0.1 })),
      ],
      blows: [
        { // from beside the ear down to the left knee, the right foot goes through
          keys: [[-0.05, both({ ...wound, g: [-18, 158, 6], d: [-0.46, 0.60, -0.65], er: 0.3 }), { knee: [22, 27] }], [0.28, both({ ...draws2, hr: [0.04, -0.14, 0], g: [-13, 166, 21], d: [-0.30, 0.52, -0.80], er: 0.3 }), { knee: [30, 34] }], [0.45, both({ ...meets2, hr: [0.08, 0.20, 0], g: [4, 131, 58], d: [-0.20, 0.24, 0.95] }), { knee: [42, 30] }], [0.52, both({ ...meets2, hr: [0.09, 0.28, 0], s: [0.20, 0.03, 0.03], g: [7, 120, 56], d: [-0.12, -0.04, 0.99] }), { knee: [46, 36] }], [0.66, both({ ...turns2, g: [9, 100, 47], d: [0.36, -0.44, 0.82] }), { knee: [46, 38] }], [0.84, both({ ...calm, g: [0, 104, 36], d: [0.10, 0.34, 0.93] }), { knee: [32, 24] }]],
          step: pass(38, 12) },
        { // straight down on the helmet
          keys: [[0.10, both({ ...wound, hr: [-0.03, -0.34, 0], s: [-0.10, -0.16, 0], g: [-4, 175, 8], d: [-0.10, 0.40, -0.91], er: 0.4, el: 0.4 }), back], [0.28, both({ ...drives, hr: [0.05, -0.12, 0], s: [-0.02, -0.08, 0], g: [-4, 176, 24], d: [-0.08, 0.50, -0.86], er: 0.4, el: 0.4 }), { knee: [28, 18] }], [0.45, both({ ...lands, hr: [0.08, -0.06, 0], s: [0.16, 0, 0], g: [-3, 139, 58], d: [0.01, 0.18, 0.98] }), fore], [0.52, both({ ...lands, hr: [0.08, -0.06, 0], s: [0.20, 0, 0], g: [-3, 126, 56], d: [0.01, -0.02, 1] }), { knee: [42, 8] }], [0.68, both({ ...calm, s: [0.20, -0.02, 0], g: [-3, 104, 40], d: [0.02, 0.10, 0.99] }), { knee: [34, 18] }]],
          step: step(20, 0.3, 10, 20) },
        { // level, from the right to the left, and drawn through: he steps out of the line
          keys: [[0.10, both({ ...wound, g: [-20, 141, 16], d: [-0.78, 0.52, -0.34] }), back], [0.30, both({ ...drives, g: [-15, 134, 31], d: [-0.93, 0.30, -0.20] }), { knee: [28, 18] }], [0.45, both({ ...lands, h: [6, 0, 12], hr: [0.08, 0.16, 0], s: [0.14, -0.24, 0], g: [5, 128, 56], d: [-0.36, 0.08, 0.93] }), fore], [0.52, both({ ...lands, h: [7, 0, 12], hr: [0.08, 0.22, 0], s: [0.12, -0.14, 0], g: [9, 126, 55], d: [-0.12, 0.06, 0.99] }), { knee: [40, 8] }], [0.66, both({ ...past, h: [8, 0, 12], hr: [0.08, 0.32, 0], s: [0.12, 0.14, 0], g: [9, 122, 47], d: [0.40, 0.14, 0.90] }), { knee: [36, 12] }], [0.84, both({ ...calm, g: [0, 112, 37], d: [0.18, 0.46, 0.87] }), home]],
          step: out(8, 9, 10, 20) },
      ],
    };

    // Two blades: one threatens while the other strikes. A blade in the left hand is told by the way it points
    const off = (x, y, z) => { const l = Math.hypot(x, y, z), h = Math.hypot(x, z) || 1; return { n: [x / h * y / l, -h / l, z / h * y / l] }; };
    const pair = { ol: 0 };
    knFights.dual = {
      keen: 45,
      leads: [[0.05, 0.02], [0.13, 0.045], [0.145, 0.095]],
      free: true,
      guards: [
        G({ ...feet(15, 19), hr: [0.03, -0.26, 0], s: [0.06, -0.10, 0], hd: [-0.13, 0, 0], g: [-40, 146, 4], d: [-0.34, 0.86, -0.38], rl: 0.6, o: [24, 112, 38], ...off(0.10, 0.45, 0.89), ...pair }, [30, 24]),
        G({ ...feet(17, 15), hr: [0.04, -0.10, 0], s: [0.09, 0, 0], hd: [-0.14, 0, 0], g: [-44, 104, 16], d: [-0.42, 0.10, 0.90], o: [43, 106, 18], ...off(0.42, 0.16, 0.89), ...pair }, [30, 25]),
        G({ ...feet(14, 21), hr: [0.02, -0.42, 0], s: [0.04, -0.22, 0], hd: [-0.13, 0, 0], g: [-36, 158, 0], d: [-0.10, 0.52, -0.85], er: 0.2, o: [18, 130, 46], ...off(-0.05, 0.22, 0.97), ...pair }, [28, 26]),
      ],
      blows: [
        { // the right one down, the left one draws back to strike
          keys: [[-0.05, { ...wound, g: [-34, 165, -10], d: [-0.12, 0.40, -0.91], er: 0.35, o: [18, 127, 46], ...off(-0.05, 0.40, 0.91), ...pair }, { knee: [22, 27] }], [0.27, { ...comes, g: [-28, 169, 12], d: [-0.16, 0.46, -0.87], er: 0.35, o: [24, 124, 36], ...off(0.05, 0.5, 0.86), ...pair }, { knee: [30, 32] }], [0.45, { ...meets, g: [-7, 130, 61], d: [0.10, 0.16, 0.98], o: [34, 124, 20], ...off(0.35, 0.86, 0.36), ...pair, o: [30, 122, 40], ol: 0.25 }, { knee: [42, 30] }], [0.51, { ...meets, hr: [0.09, 0.40, 0], s: [0.20, 0.32, 0.03], g: [-3, 121, 61], d: [0.18, -0.05, 0.98], o: [33, 124, 22], ...off(0.35, 0.90, 0.26), ...pair, o: [30, 122, 40], ol: 0.25 }, { knee: [46, 36] }], [0.64, { ...turns, s: [0.24, 0.30, 0.05], g: [8, 98, 48], d: [0.56, -0.45, 0.70], o: [32, 127, 21], ...off(0.35, 0.92, 0.10), ...pair, o: [30, 122, 40], ol: 0.25 }, { knee: [46, 38] }], [0.82, { ...calm, g: [-20, 106, 36], d: [-0.05, 0.30, 0.95], o: [34, 122, 30], ...off(0.2, 0.8, 0.56), ...pair }, home]],
          step: pass(38, 15) },
        { // the left one: up behind the left ear and down to the right
          left: 1, keys: [[0.10, { h: [2, 0, -6], hr: [-0.02, -0.02, 0], s: [-0.04, 0.42, 0.04], hd: [-0.08, 0, 0], g: [-22, 120, 38], d: [-0.05, 0.50, 0.86], o: [36, 163, -4], ...off(0.16, 0.50, -0.85), ol: 0, el: 0.35 }, { knee: [16, 34] }], [0.27, { h: [0, 0, 4], hr: [0.05, -0.08, 0], s: [0.02, 0.24, 0], hd: [-0.06, 0, 0], g: [-26, 120, 34], d: [-0.1, 0.55, 0.83], o: [30, 169, 14], ...off(0.20, 0.62, -0.76), ol: 0, el: 0.35 }, { knee: [28, 18] }], [0.45, { h: [0, 0, 10], hr: [0.08, -0.30, 0], s: [0.12, -0.28, 0], hd: [-0.04, 0, 0], g: [-38, 122, 8], d: [-0.35, 0.82, 0.45], o: [4, 132, 60], ...off(-0.06, 0.20, 0.98), ...pair }, fore], [0.51, { h: [0, 0, 10], hr: [0.08, -0.34, 0], s: [0.14, -0.34, 0], hd: [-0.04, 0, 0], g: [-40, 126, 4], d: [-0.35, 0.86, 0.36], o: [-2, 124, 58], ...off(-0.18, 0.05, 0.98), ...pair }, { knee: [40, 10] }], [0.64, { h: [0, 0, 8], hr: [0.08, -0.42, 0], s: [0.18, -0.44, 0], hd: [-0.02, 0, 0], g: [-41, 134, 0], d: [-0.34, 0.90, 0.10], o: [-10, 108, 42], ...off(-0.72, 0.03, 0.69), ...pair }, { knee: [34, 16] }], [0.82, { ...calm, g: [-40, 132, 8], d: [-0.35, 0.90, 0.1], o: [16, 110, 38], ...off(0, 0.35, 0.94), ...pair }, home]],
          step: step(15, 0.32, 14, 19) },
        { // both at once
          left: 2, keys: [[0.12, { h: [0, 0, -8], hr: [-0.03, -0.16, 0], s: [-0.14, 0, 0], hd: [-0.06, 0, 0], g: [-32, 168, -2], d: [-0.15, 0.50, -0.85], er: 0.3, o: [32, 168, -2], ...off(0.15, 0.50, -0.85), ol: 0, el: 0.3 }, back], [0.28, { h: [0, 0, 5], hr: [0.05, -0.10, 0], s: [-0.06, 0, 0], hd: [-0.06, 0, 0], g: [-27, 171, 18], d: [-0.14, 0.58, -0.80], er: 0.3, o: [27, 171, 18], ...off(0.14, 0.58, -0.80), ol: 0, el: 0.3 }, { knee: [28, 18] }], [0.45, { ...lands, hr: [0.10, -0.04, 0], s: [0.22, 0, 0], g: [-13, 132, 58], d: [0, 0.18, 0.98], o: [13, 132, 58], ...off(0, 0.18, 0.98), ...pair }, fore], [0.52, { ...lands, hr: [0.10, -0.04, 0], s: [0.26, 0, 0], g: [-12, 121, 57], d: [0, -0.02, 1], o: [12, 121, 57], ...off(0, 0.02, 1), ...pair }, { knee: [42, 8] }], [0.68, { ...calm, s: [0.24, 0, 0], g: [-26, 98, 36], d: [-0.20, -0.18, 0.96], o: [26, 98, 36], ...off(0.2, 0.05, 0.98), ...pair }, { knee: [36, 16] }]],
          step: step(21, 0.35, 14, 19) },
      ],
    };

    // Great swords, great axes and mauls: over the shoulder, over the head, before the middle. The iron pulls the man after it
    const heavy = (ld, o) => ({ lh: 1, ld, ...o });
    knFights.great = {
      keen: 90,
      leads: [[0.05, 0.02], [0.115, 0.03], [0.13, 0.045]],
      guards: [
        G(heavy(-30, { ...feet(13, 19), hr: [0.02, -0.46, 0], s: [0.02, -0.20, 0], hd: [-0.12, 0, 0], g: [-20, 133, 17], d: [-0.46, 0.78, -0.42], rl: 1.1 })),
        G(heavy(-24, { ...feet(12, 20), hr: [0, -0.44, 0], s: [-0.03, -0.24, 0], hd: [-0.13, 0, 0], g: [-25, 160, 6], d: [-0.40, 0.52, -0.75], rl: 0.5, er: 0.3, el: 0.15 })),
        G(heavy(-28, { ...feet(13, 22), hr: [0.03, -0.26, 0], s: [0.05, -0.06, 0], hd: [-0.13, 0, 0], g: [-8, 118, 41], d: [-0.31, 0.82, 0.48], rl: 0.9 })),
      ],
      blows: [
        { // from the right shoulder down to the left foot, and the right foot goes through with it
          keys: [[-0.30, heavy(-26, { ...feet(13, 19), hr: [0, -0.44, 0], s: [0, -0.22, 0], hd: [-0.10, 0, 0], g: [-21, 142, 18], d: [-0.72, 0.68, -0.12], er: 0.1 }), { knee: [20, 28] }], [-0.05, heavy(-24, { ...wound, g: [-26, 160, 0], d: [-0.42, 0.36, -0.83], er: 0.3 }), { knee: [22, 27] }], [0.24, heavy(-22, { ...draws2, hr: [0.04, -0.10, 0], g: [-20, 168, 18], d: [-0.36, 0.46, -0.81], er: 0.3 }), { knee: [30, 34] }], [0.45, heavy(-20, { ...meets2, g: [-2, 131, 58], d: [-0.16, 0.24, 0.957] }), { knee: [42, 30] }], [0.52, heavy(-20, { ...meets2, hr: [0.09, 0.28, 0], s: [0.22, 0.00, 0.03], g: [5, 118, 57], d: [-0.02, -0.06, 1] }), { knee: [46, 36] }], [0.68, heavy(-20, { ...turns2, g: [8, 99, 50], d: [0.26, -0.44, 0.86] }), { knee: [48, 40] }], [0.86, heavy(-24, { ...calm, s: [0.16, 0.06, 0], g: [0, 108, 42], d: [0.20, 0.50, 0.84] }), { knee: [32, 24] }]],
          step: pass(40) },
        { // level, with the whole turn of the body: he steps out to the left and turns on the right foot
          keys: [[0.08, heavy(-22, { ...wound, s: [-0.03, -0.52, 0], g: [-25, 135, 11], d: [-0.85, 0.32, -0.42], el: 0 }), back], [0.28, heavy(-21, { ...drives, hr: [0.05, -0.18, 0], s: [0.04, -0.36, 0], g: [-22, 134, 28], d: [-0.95, 0.26, -0.18] }), { knee: [28, 18] }], [0.45, heavy(-19, { ...lands, h: [6, 0, 12], hr: [0.08, 0.18, 0], s: [0.14, -0.20, 0], g: [4, 127, 57], d: [-0.30, 0.08, 0.951] }), fore], [0.52, heavy(-19, { ...lands, h: [7, 0, 12], hr: [0.08, 0.26, 0], s: [0.14, -0.02, 0], g: [10, 126, 57], d: [0, 0.08, 1] }), { knee: [42, 8] }], [0.68, heavy(-19, { ...past, h: [8, 0, 12], hr: [0.06, 0.36, 0], s: [0.10, 0.24, 0], g: [13, 127, 47], d: [0.62, 0.24, 0.75] }), { knee: [38, 12] }], [0.86, heavy(-24, { ...calm, g: [2, 116, 38], d: [0.34, 0.76, 0.55] }), home]],
          step: out(9, 9, 13, 22) },
        { // both arms over the head and straight down; the feet stay, he sinks with it
          keys: [[-0.16, heavy(-25, { ...feet(12, 20), hr: [0, -0.38, 0], s: [-0.04, -0.18, 0], hd: [-0.10, 0, 0], g: [-20, 156, 30], d: [-0.60, 0.80, -0.05], er: 0.2, el: 0.1 }), { knee: [20, 28] }], [0.08, heavy(-22, { ...wound, hr: [-0.03, -0.36, 0], s: [-0.16, -0.14, 0], g: [-17, 188, 26], d: [-0.36, 0.42, -0.83], er: 0.35, el: 0.35 }), { knee: [8, 26] }], [0.27, heavy(-21, { ...drives, hr: [0.05, -0.14, 0], s: [-0.06, -0.08, 0], g: [-13, 187, 26], d: [-0.24, 0.52, -0.82], er: 0.35, el: 0.35 }), { knee: [22, 14] }], [0.45, heavy(-19, { ...lands, hr: [0.12, -0.06, 0], s: [0.26, 0, 0], g: [-4, 130, 57], d: [0.01, 0.18, 0.98] }), { knee: [50, 28] }], [0.52, heavy(-19, { ...lands, hr: [0.16, -0.06, 0], s: [0.38, 0, 0], g: [-4, 112, 55], d: [0.01, -0.08, 1] }), { knee: [62, 38] }], [0.68, heavy(-19, { ...lands, hr: [0.16, -0.08, 0], s: [0.46, 0, 0], g: [-6, 95, 54], d: [-0.05, -0.28, 0.96] }), { knee: [64, 44] }], [0.87, heavy(-26, { ...calm, s: [0.16, 0, 0], g: [-8, 110, 42], d: [-0.10, 0.44, 0.89] }), { knee: [38, 28] }]],
          step: plant(0.30, 12, 20) },
      ],
    };

    // Long shafts. Levelled, the shaft passes low at his right hip, the rear fist on the hip and the left arm long, its elbow under it;
    // carried in front it stands slanting. So no arm lies across the belly.
    const side = { hr: [0.02, -0.72, 0], s: [0.06, -0.32, 0.11], hd: [-0.12, 0.02, 0] }, shaft = (g, d, ld, o) => ({ lh: 1, g, d, ld, er: 0, el: 0.15, ...o });
    const draw = { h: [-4, 0, -14], hr: [-0.02, -0.80, 0], s: [-0.02, -0.36, 0.08], el: 0.45, er: 0.5, hd: [-0.08, 0, 0] }, push = { h: [0, 0, 6], hr: [0.06, -0.60, 0], s: [0.08, -0.34, 0.06], el: 0.45, er: 0.55, hd: [-0.06, 0, 0] }, rams = { h: [2, 0, 18], hr: [0.10, -0.45, 0], s: [0.19, -0.25, 0.03], el: 0.4, er: 0.5, hd: [-0.04, 0, 0] };
    // At the hit the whole man stands behind the point: the rear leg long, the front knee deep, the trunk along the line from the rear foot to the iron, hips and breast turned in (that turn is the
    // force), the rear elbow at the ribs with its forearm along the shaft, the front arm long and under it, the head low behind the shoulder
    const cocks = { hr: [-0.03, -0.82, 0], s: [-0.04, -0.38, 0.08], el: 0.45, er: 0.5, hd: [-0.08, 0, 0] }, drive = { hr: [0.06, -0.60, 0], s: [0.06, -0.58, 0.05], el: 0.35, er: 0.65, hd: [-0.14, 0, 0] }, lunge = { hr: [0.20, -0.14, 0], s: [0.22, -0.40, 0.02], el: 0, er: 0.15, hd: [-0.22, 0, 0] }, eased = { hr: [0.10, -0.44, 0], s: [0.10, -0.34, 0.04], el: 0.1, er: 0, hd: [-0.12, 0, 0] };
    // the owner: the hands belong to the end of the shaft, not to its middle. The rear fist holds a hand's breadth before the butt (sl: so far behind the balance), the front one a long
    // forearm before it, and because no left arm reaches that far from a breast that looks ahead, he stands side-on. A thrust has force because it has a way: the rear hand is drawn far
    // behind the hip, the shaft runs through the front one, hip and breast turn in, the rear hand drives through to the ribs, and the front arm ends nearly straight, its elbow low
    const spear = (g, d, ld, o) => shaft(g, d, ld, { sl: -62, ...o }), pike = (g, d, ld, o) => shaft(g, d, ld, { sl: -72, ...o }), pole = (g, d, ld, o) => shaft(g, d, ld, { sl: -52, ...o }), hew = (sl, g, d, ld, o) => shaft(g, d, ld - sl, { sl, ...o });
    const long = feet(11, 24);
    // Home from a swing the shaft goes upright before him, not through his belly: from there it can be taken either way
    const upright = [0.85, (B) => B[37] > 0 ? shaft([-12, 104, 36], [0.02, 0.97, 0.22], 36, { ...calm, sl: Math.max(-44, B[43]), el: 0 }) : shaft([-12, 131, 37], [-0.22, 0.97, 0.08], -40, { ...calm, sl: Math.max(-14, B[43]), el: 0.6 }), { knee: [32, 20] }];
    knFights.spear = {
      leads: [[0.085, 0.045], [0.085, 0.02], [0.085, 0.045]],
      guards: [
        G(spear([-21, 102, -24], [0.14, 0.07, 0.988], 69, { ...long, ...side, el: 0.3 }), [30, 20]),
        G(spear([-22, 91, -22], [0.16, 0.24, 0.957], 69, { ...feet(12, 21), ...side, el: 0.3, hr: [0.02, -0.68, 0] }), [28, 22]),
        G(spear([-24, 116, -20], [0.14, -0.15, 0.98], 69, { ...feet(12, 22), ...side, el: 0.3, sl: -60, s: [0.07, -0.40, 0.11] }), [30, 20]),
      ],
      blows: [
        { // from the hip, the whole man behind it
          point: 1, keys: [[0.10, spear([-25, 104, -46], [0.13, 0.07, 0.99], 84, cocks), { knee: [10, 48] }], [0.31, spear([-23, 108, -31], [0.13, 0.06, 0.99], 79, drive), { knee: [26, 30] }], [0.45, spear([-17, 114, 2], [0.13, 0.04, 0.99], 60, lunge), { knee: [58, 4] }], [0.51, spear([-17, 114, 3], [0.13, 0.03, 0.99], 60, lunge), { knee: [60, 4] }], [0.72, spear([-20, 108, -9], [0.13, 0.08, 0.99], 60, eased), { knee: [42, 14] }]],
          step: step(28, 0.5, 11, 24) },
        { // from low up to the throat
          point: 1, keys: [[0.10, spear([-25, 95, -45], [0.13, 0.15, 0.98], 84, { ...cocks, s: [0.10, -0.40, 0.08] }), { knee: [18, 50] }], [0.31, spear([-23, 101, -31], [0.14, 0.15, 0.98], 79, { ...drive, s: [0.14, -0.40, 0.04] }), { knee: [26, 30] }], [0.45, spear([-17, 115, 2], [0.13, 0.15, 0.98], 60, { ...lunge, hr: [0.16, -0.16, 0], s: [0.16, -0.44, 0.02] }), { knee: [48, 4] }], [0.51, spear([-17, 121, 3], [0.13, 0.15, 0.98], 60, { ...lunge, hr: [0.16, -0.16, 0], s: [0.15, -0.44, 0.02] }), { knee: [50, 4] }], [0.72, spear([-20, 106, -9], [0.14, 0.17, 0.97], 60, eased), { knee: [38, 16] }]],
          step: step(20, 0.35, 11, 24) },
        { // the point goes up and beats down
          falls: 1, keys: [[0.08, spear([-24, 97, -18], [0.30, 0.62, 0.725], 64, { ...cocks, hr: [-0.02, -0.72, 0] }), { knee: [10, 48] }], [0.27, spear([-21, 103, -8], [0.28, 0.62, 0.73], 60, { ...drive, s: [0.06, -0.38, 0.04] }), { knee: [34, 18] }], [0.45, spear([-17, 112, 2], [0.11, 0.12, 0.987], 58, lunge), { knee: [54, 5] }], [0.51, spear([-17, 111, 2], [0.11, 0, 0.994], 58, { ...lunge, s: [0.27, -0.42, 0.02] }), { knee: [58, 5] }], [0.68, spear([-20, 107, -6], [0.12, -0.06, 0.99], 60, eased), { knee: [42, 16] }]],
          step: step(24, 0.10, 11, 24) },
      ],
    };
    // The pike: the same with ten feet more of wood. Low long step, everything he weighs goes into it
    const deep = feet(11, 29);
    knFights.pike = {
      leads: [[0.085, 0.02], [0.085, 0.02]],
      guards: [
        G(pike([-22, 103, -28], [0.13, 0.03, 0.99], 71, { ...feet(11, 25), ...side, el: 0.3, s: [0.06, -0.40, 0.11] }), [30, 18]),
        G(pike([-23, 94, -26], [0.14, 0.11, 0.984], 70, { ...deep, ...side, el: 0.3, s: [0.10, -0.40, 0.11] }), [28, 16]),
        G(pike([-20, 93, -25], [0.15, 0.20, 0.968], 71, { ...feet(12, 22), ...side, el: 0.3, hr: [0.02, -0.66, 0] }), [28, 20]),
      ],
      blows: [
        { // the whole body
          point: 1, keys: [[0.08, pike([-25, 104, -46], [0.14, 0.03, 0.995], 84, cocks), { knee: [8, 52] }], [0.31, pike([-23, 107, -31], [0.14, 0.03, 0.995], 79, drive), { knee: [26, 30] }], [0.45, pike([-17, 113, 2], [0.14, 0.02, 0.995], 60, lunge), { knee: [60, 4] }], [0.53, pike([-17, 113, 3], [0.14, 0.01, 0.995], 60, lunge), { knee: [64, 4] }], [0.74, pike([-20, 107, -9], [0.14, 0.04, 0.995], 60, eased), { knee: [44, 14] }]],
          step: step(28, 0.55, 11, 25) },
        { // short and up, at the faces
          point: 1, keys: [[0.10, pike([-25, 96, -45], [0.14, 0.12, 0.985], 84, { ...cocks, s: [0.08, -0.40, 0.08] }), { knee: [18, 50] }], [0.31, pike([-23, 101, -31], [0.14, 0.12, 0.985], 79, { ...drive, s: [0.14, -0.40, 0.04] }), { knee: [26, 30] }], [0.45, pike([-17, 114, 2], [0.14, 0.12, 0.985], 60, { ...lunge, hr: [0.18, -0.16, 0], s: [0.18, -0.44, 0.02] }), { knee: [52, 4] }], [0.52, pike([-17, 115, 3], [0.14, 0.12, 0.985], 60, { ...lunge, hr: [0.18, -0.16, 0], s: [0.17, -0.44, 0.02] }), { knee: [54, 4] }], [0.73, pike([-20, 106, -9], [0.14, 0.11, 0.985], 60, eased), { knee: [40, 16] }]],
          step: step(22, 0.45, 11, 25) },
      ],
    };
    // He is too near for the point: a shaft cannot run back as far as that, and the iron would come out behind him. With the same time to the hit he does something else.
    // At arm's length he shoves with the shaft, point up, both hands and his whole weight behind it; further off (the pike only) he lifts the point over the other's shoulder and
    // beats the wood down on it (lay: it lies on the shoulder, 04yz-act.js). near: which blow at the distance m, in cm, instead of a thrust
    const nearer = (S, hold, lead, ways) => [
      { only: /^$/, butt: 1, // the butt: the right foot goes through, hips and right shoulder come round with it, the front hand pulls the shaft back over the left shoulder and the rear one drives the end of it into him
        keys: [[0.08, hold([-29, 94, -5], [0.36, 0.76, 0.56], 54, { ...cocks, el: 0, er: 0.2, hr: [0.02, -0.66, 0], s: [0.04, -0.30, 0.04] }), { knee: [12, 48] }], [0.28, hold([-17, 90, 25], [0.42, 0.90, 0.10], 53, { hr: [0.06, -0.24, 0], s: [0.10, -0.22, 0.02], hd: [-0.12, 0, 0], el: 0, er: 0 }), { knee: [26, 40] }], [0.45, hold([0, 116, 50], [0.42, 0.68, -0.60], 51, { ...meets2, hr: [0.17, 0.28, 0], s: [0.33, 0.12, 0], hd: [-0.21, 0, 0], el: -0.15, er: 0 }), { knee: [16, 52] }], [0.54, hold([2, 118, 52], [0.43, 0.66, -0.62], 51, { ...meets2, hr: [0.19, 0.32, 0], s: [0.38, 0.14, 0], hd: [-0.22, 0, 0], el: -0.15, er: 0 }), { knee: [18, 54] }], [0.76, hold([-18, 98, 24], [0.30, 0.92, 0.24], 54, { ...calm, hr: [0.05, -0.10, 0], el: 0, er: 0 }), { knee: [30, 34] }]],
        step: pass(36, 13, -8, 0.57) },
      { only: /^$/, lay: 1, // over his shoulder and down
        keys: [[0.10, hold([-24, 99, -26], [0.28, 0.62, 0.73], 66, { ...cocks, el: 0, hr: [-0.05, -0.70, 0], s: [-0.10, -0.34, 0.06] }), { knee: [10, 52] }], [0.29, hold([-21, 104, -8], [0.12, 0.64, 0.76], 62, { ...drive, el: 0, s: [0.04, -0.38, 0.04] }), { knee: [34, 20] }], [0.45, hold([-16, 110, 8], [0.12, 0.30, 0.95], 54, { ...lunge, s: [0.27, -0.30, 0.02] }), { knee: [60, 6] }], [0.56, hold([-16, 107, 9], [0.12, 0.28, 0.955], 54, { ...lunge, hr: [0.22, -0.16, 0], s: [0.31, -0.28, 0.02] }), { knee: [66, 8] }], [0.76, hold([-21, 106, -8], [0.12, 0.40, 0.91], 62, eased), { knee: [40, 18] }]],
        step: step(24, 0.45, 12, 25) },
    ].slice(0, ways).map((B) => ((S.leads ??= [])[S.blows.length] = B.butt ? lead : [0.085, 0.02], S.blows.push(B) - 1));
    { const [a, b] = nearer(knFights.pike, pike, [0.05, 0.02], 2), [c] = nearer(knFights.spear, spear, [0.05, 0.02], 1); knFights.pike.near = (m) => m < 165 ? a : m < 246 ? b : -1, knFights.spear.near = (m) => m < 150 ? c : -1; }
    // While somebody stands as near as that he does not hold the point past him either: the shaft stands steep before him, both hands ready to strike with the butt (close: this guard, arm: so near)
    for (const [S, hold, arm] of [[knFights.pike, pike, 165], [knFights.spear, spear, 150]]) S.arm = arm, S.close = S.guards.push(G(hold([-23, 96, 8], [0.32, 0.88, 0.35], 55, { ...feet(12, 23), hr: [0.03, -0.50, 0], s: [0.08, -0.26, 0.04], hd: [-0.13, 0, 0], el: 0, er: 0 }), [32, 22])) - 1, S.not = [null, null, null, /./];
    // Halberd and bill. Slanting before him, blade up; levelled; over the right shoulder with the right hand near the iron, to chop
    knFights.halberd = {
      keen: 104, over: 12, drop: 7, gives: 1,
      leads: [[0.05, 0.02], [0.085, 0.045], [0.115, 0.08]],
      guards: [
        G({ ...feet(13, 21), hr: [0.02, -0.40, 0], s: [0.03, -0.18, 0], hd: [-0.13, 0, 0], ...pole([-25, 95, 11], [0.40, 0.79, 0.46], 50, { sl: -46, el: 0 }) }),
        G(pole([-21, 99, -24], [0.15, 0.10, 0.983], 62, { ...long, ...side, el: 0.5 }), [30, 20]),
        G({ ...feet(13, 22), hr: [0.02, -0.46, 0], s: [0.02, -0.22, 0], hd: [-0.12, 0, 0], ...hew(-12, [-24, 137, 13], [-0.50, 0.76, -0.41], -58, { el: 0 }) }),
      ],
      blows: [
        { // the chop: the right foot goes far through with the iron, and all of him bows into it: the rear leg long, the front knee deep, the hands end low before the belly. The front hand slides down to the rear one as it falls
          keys: [[-0.05, hew(-6, [-26, 160, -6], [-0.46, 0.46, -0.76], -52, { ...wound, er: 0.3, el: 0 }), { knee: [20, 30] }], [0.25, hew(-8, [-21, 170, 12], [-0.42, 0.58, -0.70], -52, { ...draws2, er: 0.3, el: 0 }), { knee: [24, 40] }], [0.45, hew(-26, [-3, 118, 47], [-0.24, 0.45, 0.86], -62, { ...meets2, hr: [0.15, 0.28, 0], s: [0.30, 0.02, 0], hd: [-0.17, 0, 0], el: 0.1 }), { knee: [8, 56] }], [0.52, hew(-28, [-1, 104, 48], [-0.30, 0.16, 0.94], -64, { ...meets2, hr: [0.18, 0.32, 0], s: [0.38, 0.04, 0], hd: [-0.17, 0, 0], el: 0.1 }), { knee: [8, 62] }], [0.66, hew(-28, [-1, 96, 46], [-0.46, -0.10, 0.88], -64, { ...turns2, hr: [0.17, 0.32, 0], s: [0.38, 0.06, 0], hd: [-0.15, 0, 0], el: 0.1 }), { knee: [16, 58] }], [0.75, hew(-20, [-4, 110, 48], [-0.60, 0.38, 0.70], -60, { ...calm, hr: [0.08, 0.10, 0], s: [0.20, 0.06, 0], el: 0.3 }), { knee: [32, 36] }], upright],
          step: pass(46, 13, -14) },
        { // the thrust with the spike
          point: 1, keys: [[0.10, pole([-25, 103, -46], [0.13, 0.07, 0.99], 83, cocks), { knee: [10, 48] }], [0.31, pole([-23, 108, -31], [0.13, 0.07, 0.99], 79, drive), { knee: [26, 30] }], [0.45, pole([-17, 114, 3], [0.13, 0.06, 0.99], 60, lunge), { knee: [58, 4] }], [0.51, pole([-17, 114, 6], [0.13, 0.05, 0.99], 60, lunge), { knee: [60, 4] }], [0.72, pole([-19, 107, -9], [0.17, 0.13, 0.98], 58, eased), { knee: [42, 14] }]],
          step: step(28, 0.4, 11, 24) },
        { // round from the right at the height of the neck: he steps out to the left, far, and goes down into that knee while hips and breast turn with the iron
          keys: [[0.08, hew(-10, [-30, 135, 9], [-0.80, 0.42, -0.42], -54, { ...wound, hr: [-0.03, -0.60, 0.02], s: [-0.02, -0.40, 0], el: 0.5 }), { knee: [10, 46] }], [0.29, hew(-12, [-20, 132, 27], [-0.80, 0.52, -0.30], -54, { ...drives, hr: [0.08, -0.18, 0], s: [0.08, -0.34, 0], el: 0.4 }), { knee: [36, 18] }], [0.45, hew(-24, [0, 121, 51], [-0.36, 0.38, 0.85], -62, { ...lands, hr: [0.15, 0.20, 0], s: [0.25, 0.08, 0], hd: [-0.20, 0, 0], el: 0 }), { knee: [56, 5] }], [0.52, hew(-24, [3, 119, 49], [-0.28, 0.36, 0.89], -62, { ...lands, hr: [0.16, 0.28, 0], s: [0.27, 0.18, 0], hd: [-0.20, 0, 0], el: 0 }), { knee: [60, 5] }], [0.68, hew(-20, [6, 118, 50], [-0.30, 0.40, 0.866], -60, { ...past, hr: [0.12, 0.36, 0], s: [0.20, 0.36, 0], hd: [-0.12, 0, 0], el: 0 }), { knee: [50, 10] }], upright],
          step: out(20, 9, 13, 24) },
      ],
    };
    // The glaive of the samurai: beside the ear, trailing low behind him, before the middle; long flowing cuts
    knFights.glaive = {
      keen: 114, over: 16, drop: 3, gives: 1,
      leads: [[0.05, 0.02], [0.115, 0.08], [0.085, 0.045]],
      guards: [
        G({ ...feet(12, 22), hr: [0.01, -0.50, 0], s: [0.01, -0.22, 0], hd: [-0.12, 0, 0], ...hew(-8, [-25, 143, 10], [-0.40, 0.86, -0.32], -54, { el: 0, er: 0.2 }) }),
        G({ ...feet(13, 24), ...side, ...pole([-21, 93, -24], [0.16, 0.22, 0.962], 62, { sl: -48, el: 0.4 }) }, [30, 20]),
        G({ ...feet(13, 21), hr: [0.02, -0.40, 0], s: [0.03, -0.18, 0], hd: [-0.13, 0, 0], ...pole([-25, 95, 11], [0.40, 0.79, 0.46], 50, { sl: -42, el: 0 }) }),
      ],
      blows: [
        { // the chop: the right foot goes through with the iron. The front hand slides down to the rear one as it falls. Lighter than with a halberd: the glaive is light
          keys: [[-0.05, hew(-6, [-26, 160, -6], [-0.46, 0.46, -0.76], -52, { ...wound, er: 0.3, el: 0 }), { knee: [22, 27] }], [0.25, hew(-8, [-21, 168, 14], [-0.42, 0.58, -0.70], -52, { ...draws2, er: 0.3, el: 0 }), { knee: [30, 34] }], [0.45, hew(-26, [0, 132, 55], [-0.26, 0.26, 0.93], -62, { ...meets2, s: [0.20, 0.02, 0], el: 0.2 }), { knee: [42, 30] }], [0.52, hew(-28, [2, 118, 55], [-0.32, -0.02, 0.947], -64, { ...meets2, hr: [0.10, 0.30, 0], s: [0.28, 0.04, 0], el: 0.2 }), { knee: [46, 36] }], [0.66, hew(-28, [1, 106, 52], [-0.50, -0.20, 0.84], -64, { ...turns2, hr: [0.10, 0.30, 0], s: [0.32, 0.06, 0], el: 0.2 }), { knee: [48, 40] }], [0.75, hew(-20, [-4, 114, 50], [-0.60, 0.38, 0.70], -60, { ...calm, hr: [0.06, 0.10, 0], s: [0.18, 0.06, 0], el: 0.3 }), { knee: [40, 30] }], upright],
          step: pass(38, 13) },
        { // round from the right at the height of the neck: he steps out to the left and turns with it
          keys: [[0.08, hew(-10, [-30, 135, 9], [-0.80, 0.42, -0.42], -54, { ...wound, hr: [-0.03, -0.60, 0.02], s: [-0.02, -0.40, 0], el: 0.5 }), back], [0.29, hew(-12, [-20, 134, 27], [-0.80, 0.56, -0.20], -54, { ...drives, hr: [0.05, -0.18, 0], s: [0.04, -0.34, 0], el: 0.3 }), { knee: [28, 18] }], [0.45, hew(-24, [-1, 131, 55], [-0.36, 0.52, 0.775], -62, { ...lands, h: [6, 0, 12], hr: [0.08, 0.20, 0], s: [0.14, 0.08, 0], el: 0 }), fore], [0.52, hew(-24, [5, 129, 55], [-0.28, 0.52, 0.807], -62, { ...lands, h: [7, 0, 12], hr: [0.08, 0.28, 0], s: [0.14, 0.18, 0], el: 0 }), { knee: [42, 8] }], [0.68, hew(-20, [6, 127, 51], [-0.30, 0.55, 0.78], -60, { ...past, h: [8, 0, 12], hr: [0.08, 0.36, 0], s: [0.10, 0.36, 0], el: 0 }), { knee: [38, 12] }], upright],
          step: out(9, 9, 13, 22) },
        knFights.halberd.blows[1],
      ],
    };
    knFights.halberd.near = knFights.glaive.near = (m) => m < 145 ? 0 : -1; // (too near for the spike: he chops)
    // Monks: the staff turns about its middle, first one end comes, then the other
    knFights.staff = {
      leads: [[0.10, 0.045], [0.13, 0.045], [0.10, 0.045]],
      guards: [
        G({ ...feet(13, 17), hr: [0.01, -0.34, 0], s: [0.02, -0.14, 0], hd: [-0.11, 0, 0], ...shaft([-23, 98, 18], [0.46, 0.76, 0.46], 40, { el: 0 }) }, [24, 20]),
        G({ ...feet(12, 18), hr: [0.01, -0.50, 0], s: [0.03, -0.20, 0], hd: [-0.11, 0, 0], ...shaft([-24, 93, -8], [0.20, 0.20, 0.96], 53, { el: 0.3 }) }, [24, 20]),
        G({ ...feet(13, 15), hr: [0, -0.26, 0], s: [0, -0.10, 0], hd: [-0.11, 0, 0], ...shaft([-25, 126, 16], [-0.58, 0.76, -0.29], -40, { el: 0 }) }, [22, 20]),
      ],
      blows: [
        { // the upper end from the right, the right foot goes through
          keys: [[-0.05, shaft([-24, 155, -2], [-0.60, 0.42, -0.68], -36, { ...wound, er: 0.2, el: 0 }), { knee: [22, 27] }], [0.26, shaft([-20, 158, 18], [-0.32, 0.62, -0.72], -34, { ...draws2, er: 0.2, el: 0 }), { knee: [30, 34] }], [0.45, shaft([3, 135, 56], [-0.43, 0.30, 0.85], -35, { ...meets2, el: 0.3 }), { knee: [42, 30] }], [0.52, shaft([5, 128, 56], [-0.50, 0.14, 0.855], -35, { ...meets2, hr: [0.08, 0.30, 0], s: [0.16, 0.08, 0], el: 0.3 }), { knee: [44, 34] }], [0.68, shaft([3, 120, 53], [-0.58, 0.18, 0.79], -35, { ...turns2, s: [0.16, 0.14, 0], el: 0.3 }), { knee: [44, 36] }], upright],
          step: pass(33, 13, -8) },
        { // the lower end up from the left side of it: the right hand pushes, the left one pulls back over the shoulder
          keys: [[0.10, shaft([-26, 96, 0], [0.50, 0.70, 0.51], 40, { ...wound, el: 0 }), back], [0.30, shaft([-20, 96, 18], [0.48, 0.80, 0.36], 38, { ...drives, el: 0 }), { knee: [28, 20] }], [0.45, shaft([-7, 110, 50], [0.54, 0.62, -0.57], 36, { ...lands, s: [0.06, 0.24, 0], el: 0.2 }), fore], [0.52, shaft([-3, 116, 52], [0.54, 0.50, -0.68], 36, { ...lands, s: [0.04, 0.30, 0], el: 0.25 }), { knee: [38, 8] }], [0.70, shaft([-16, 102, 34], [0.46, 0.86, 0.10], 38, { ...calm, el: 0.1 }), home]],
          step: beside(11, 12, 13, 17) },
        { // the thrust
          point: 1, keys: [[0.10, shaft([-24, 106, -28], [0.12, 0.10, 0.99], 66, { ...cocks, s: [-0.02, -0.36, 0.08] }), { knee: [12, 44] }], [0.31, shaft([-22, 108, -22], [0.11, 0.08, 0.99], 62, { ...drive, s: [0.08, -0.36, 0.08], el: 0.8 }), { knee: [26, 28] }], [0.45, shaft([-16, 113, 14], [0.13, 0.08, 0.99], 46, { ...lunge, el: 0.4 }), { knee: [50, 5] }], [0.51, shaft([-16, 113, 15], [0.10, 0.07, 0.99], 46, lunge), { knee: [52, 5] }], [0.70, shaft([-21, 106, 4], [0.14, 0.24, 0.96], 50, eased), home]],
          step: step(18, 0.40, 12, 18) },
      ],
    };
    // Villagers have not learned it: feet too close, everything from the arms, and the blow drags them along
    const poor = (x, z) => ({ fl: [x, 8.5, z, 0, 0.30], fr: [-x, 8.5, -z, 0, -0.50] });
    knFights.tool = {
      keen: 42,
      leads: [[0.13, 0.08], [0.085, 0.045]],
      guards: [
        G({ ...poor(11, 11), hr: [0.02, -0.20, 0], s: [0.10, -0.08, 0], hd: [-0.04, 0, 0], ...heavy(-24, { g: [-16, 122, 30], d: [-0.30, 0.90, 0.30] }) }, [26, 20]),
        G({ ...poor(13, 7), hr: [0.02, -0.12, 0], s: [0.14, 0, 0], hd: [-0.06, 0, 0], ...heavy(-22, { g: [-6, 108, 36], d: [-0.10, 0.60, 0.79] }) }, [28, 26]),
        G({ ...poor(11, 12), hr: [0.01, -0.34, 0], s: [0.02, -0.16, 0], hd: [-0.04, 0, 0], ...heavy(-24, { g: [-20, 140, 12], d: [-0.34, 0.82, -0.46] }) }, [22, 24]),
      ],
      blows: [
        { // as he splits wood
          keys: [[0.10, heavy(-20, { h: [0, 0, -6], hr: [-0.02, -0.26, 0], s: [-0.16, -0.10, 0], hd: [0, 0, 0], g: [-14, 180, 5], d: [-0.12, 0.36, -0.92], er: 0.3, el: 0.2 }), { knee: [14, 28] }], [0.28, heavy(-20, { h: [0, 0, 2], hr: [0.04, -0.18, 0], s: [0, -0.10, 0], hd: [0.02, 0, 0], g: [-10, 180, 21], d: [-0.20, 0.50, -0.84], er: 0.3, el: 0.2 }), { knee: [24, 18] }], [0.45, heavy(-20, { ...lands, hr: [0.10, -0.10, 0], s: [0.34, -0.04, 0], hd: [0.08, 0, 0], g: [-4, 124, 52], d: [0, 0.12, 0.99] }), { knee: [36, 18] }], [0.54, heavy(-20, { ...lands, hr: [0.12, -0.08, 0], s: [0.46, 0, 0], hd: [0.12, 0, 0], g: [-2, 104, 50], d: [0.02, -0.24, 0.97] }), { knee: [44, 24] }], [0.74, heavy(-20, { ...lands, hr: [0.10, -0.08, 0], s: [0.42, 0.04, 0], hd: [0.04, 0, 0], g: [-2, 96, 42], d: [0.05, -0.20, 0.98] }), { knee: [40, 24] }]],
          step: plant(0.25, 11, 11) },
        { // round, and it nearly turns him
          keys: [[0.10, heavy(-20, { ...wound, s: [0.04, -0.44, 0], hd: [0, 0, 0], g: [-22, 142, 12], d: [-0.80, 0.32, -0.51] }), { knee: [16, 30] }], [0.29, heavy(-20, { ...drives, s: [0.10, -0.32, 0], hd: [0, 0, 0], g: [-19, 133, 28], d: [-0.90, 0.40, -0.18] }), { knee: [24, 18] }], [0.45, heavy(-19, { ...lands, hr: [0.08, 0.16, 0], s: [0.22, -0.18, 0], hd: [0.04, 0, 0], g: [1, 122, 55], d: [-0.30, 0.04, 0.95] }), { knee: [34, 14] }], [0.53, heavy(-19, { ...lands, hr: [0.08, 0.26, 0], s: [0.24, -0.16, 0], hd: [0.04, 0.2, 0], el: 0.05, g: [4, 118, 54], d: [0, -0.02, 1] }), { knee: [32, 26] }], [0.74, heavy(-19, { ...past, hr: [0.08, 0.40, 0], s: [0.26, -0.14, 0.08], hd: [0.05, 0.3, 0], g: [6, 112, 47], d: [0.34, -0.10, 0.94] }), { knee: [36, 34] }]],
          step: [[0.02, { fl: [15, 8.5, 18, 0, 0.10] }], [0.34, { fl: [15, 8.5, 18, 0.15, 0.40], fr: [-7, 8.5, 18, 0, 0.10] }], [0.80, {}]] },
      ],
    };

    // Javelins. the owner: the elbow as high as the shoulder and bent at a right angle, the hand by the ear, the shaft level. Then the foot, the hips, the
    // breast, the elbow and last the hand; the arm swings through to the other knee. The next javelin comes out of the shield hand
    const cocked = (o) => ({ rl: up, sl: 12, er: 0.55, ...o }), guardShield = { o: [16, 134, 39], n: [0.24, 0.10, 0.97], ol: -0.04 };
    knFights.throw = {
      after: 2, leads: [[0.085, 0.045], [0.085, 0.045]],
      guards: [
        G({ ...feet(11, 23, 23, -1.0), hr: [0.01, -0.56, 0], s: [-0.02, -0.36, 0], hd: [-0.12, 0, 0], g: [-34, 173, -24], d: [0.07, 0.04, 1], ...cocked(), ...guardShield }, [25, 26]),
        G({ ...feet(12, 19, 19, -1.0), hr: [0, -0.62, 0], s: [-0.05, -0.38, 0], hd: [-0.13, 0, 0], g: [-34, 173, -25], d: [0.07, 0.12, 0.99], ...cocked(), o: [10, 138, 40], n: [0.12, 0.16, 0.98] }, [21, 26]),
        G({ ...feet(12, 17), hr: [0.02, -0.20, 0], s: [0.06, 0.02, 0], hd: [-0.06, 0.06, 0], g: [-6, 118, 37], d: [0.16, 0.30, 0.94], sl: 12, rl: 0, er: 0.1, ...guardShield, o: [14, 122, 34] }, [22, 20]),
      ],
      not: [null, null, /./],
      blows: [
        { // three steps in one: back foot, hips, arm
          keys: [[0.06, { h: [-3, 0, -12], hr: [-0.05, -0.74, 0], s: [-0.13, -0.44, -0.07], hd: [-0.12, 0, 0], g: [-31, 174, -23], d: [0.07, 0.10, 0.99], ...cocked(), o: [8, 142, 42], n: [0.10, 0.16, 0.98] }, { knee: [6, 46] }],
            [0.24, { h: [0, 0, 2], hr: [0.03, -0.30, 0], s: [-0.13, -0.42, -0.06], hd: [-0.10, 0, 0], g: [-31, 173, -18], d: [0.07, 0.06, 1], ...cocked(), o: [18, 138, 32], n: [0.4, 0.1, 0.9] }, { knee: [26, 20] }],
            [0.36, { ...lands, hr: [0.06, 0.04, 0], s: [0.04, 0.08, 0], g: [-27, 178, 14], d: [0.05, 0.0, 1], ...cocked(), ...aside }, { knee: [30, 10] }],
            [0.43, { ...lands, s: [0.20, 0.34, 0.03], g: [-20, 170, 50], d: [0.03, -0.04, 1], ...cocked({ er: 0.4 }), ...aside }, fore], [0.49, { ...lands, s: [0.30, 0.48, 0.04], g: [-10, 146, 60], d: [0.10, -0.30, 0.95], ...cocked({ er: 0.2 }), ...aside }, { knee: [42, 8] }],
            [0.62, { ...past, s: [0.38, 0.62, 0.05], g: [12, 104, 44], d: [0.4, -0.5, 0.77], ...cocked({ er: 0 }), o: [29, 128, 14], n: [0.85, 0.05, 0.5] }, { knee: [40, 14] }], [0.80, { ...calm, s: [0.20, 0.20, 0], g: [2, 108, 42], d: [0.3, 0, 0.95], sl: 12, rl: 0, ...guardShield }, home]],
          step: [[0, { fl: [11, 8.5, 38, 0, 0.04] }], [0.22, { fl: [11, 8.5, 38, 0, 0.04], fr: [-12, 8.5, -21, 0.6, -0.42] }], [0.60, { fl: [11, 8.5, 38, 0, 0.04], fr: [-12, 8.5, 4, 0.1, -0.3] }], [0.86, {}]] },
        { // from the stand, high
          keys: [[0.08, { h: [-2, 0, -9], hr: [-0.05, -0.68, 0], s: [-0.16, -0.38, -0.05], hd: [-0.15, 0, 0], g: [-31, 174, -22], d: [0.06, 0.24, 0.97], ...cocked(), o: [10, 146, 41], n: [0.10, 0.26, 0.96] }, { knee: [8, 40] }],
            [0.26, { h: [0, 0, 2], hr: [0.02, -0.28, 0], s: [-0.16, -0.36, -0.05], hd: [-0.12, 0, 0], g: [-31, 173, -17], d: [0.06, 0.20, 0.98], ...cocked(), o: [20, 136, 30], n: [0.5, 0.1, 0.86] }, { knee: [22, 16] }],
            [0.36, { ...lands, s: [0.0, 0.08, 0], g: [-26, 181, 14], d: [0.05, 0.16, 0.99], ...cocked(), ...aside }, { knee: [24, 8] }], [0.43, { ...lands, s: [0.12, 0.32, 0.03], g: [-19, 176, 46], d: [0.03, 0.08, 1], ...cocked({ er: 0.4 }), ...aside }, { knee: [30, 6] }], [0.50, { ...lands, s: [0.22, 0.44, 0.04], g: [-10, 152, 60], d: [0.08, -0.20, 0.98], ...cocked({ er: 0.2 }), ...aside }, { knee: [34, 6] }],
            [0.64, { ...past, s: [0.30, 0.56, 0.05], g: [10, 110, 46], d: [0.4, -0.45, 0.80], ...cocked({ er: 0 }), o: [29, 128, 14], n: [0.85, 0.05, 0.5] }, { knee: [34, 12] }], [0.82, { ...calm, s: [0.16, 0.16, 0], g: [2, 110, 42], d: [0.3, 0.05, 0.95], sl: 12, rl: 0, ...guardShield }, home]],
          step: step(14, 0.55, 12, 20, 0) },
      ],
    };

    // Without a shield the left arm points at the mark while the right one goes back, and swings down and back as the javelin flies
    { const T = knFights.throw, arm = (o) => ({ o, n: [0.1, -0.35, 0.93], ol: 0 }), at = (t) => arm(t < 0.3 ? [9, 152, 53] : t < 0.4 ? [24, 134, 36] : t < 0.7 ? [27, 109, 19] : [23, 112, 26]); knFights.dart = { ...T, guards: T.guards.map((P, i) => knPose(P, arm([[12, 146, 50], [9, 151, 52], [17, 114, 34]][i]))), blows: T.blows.map((b) => ({ ...b, keys: b.keys.map(([t, P, m]) => [t, { ...P, ...at(t) }, m]) })) }; }
    // Everyone else brings his poses along (04y-motion.js)
    const old = (style) => { const M = knMoves[style]; const cuts = /^(r-)?(one|baton|dual|two)$/.test(style); return !M.moves.length ? null : { old: true, keen: cuts ? 50 : 0, seat: style[0] === "r", guards: [M.ready], blows: M.moves.map((k) => ({ point: /^(r-)?(lance|spear|pole|pike)$/.test(style) ? 1 : 0, keys: k.slice(1, -1).map(([t, P]) => [t, P]) })) }; };
    // How he waits behind the first rank with the enemy near: upright, weapon at hand, half a step apart. How he receives a charge: low and long
    const near = (x, z, yaw, o, knee = [16, 14]) => G({ ...feet(x, z, z, -0.6), hr: [0, yaw, 0], s: [0.01, yaw * 0.3, 0], hd: [-0.12, 0, 0], ...o }, knee);
    knFights.sword.wait = near(11, 12, -0.22, { g: [-30, 117, 21], d: [-0.16, 0.86, -0.48], rl: 0.9, o: [18, 129, 34], n: [0.26, 0.20, 0.94], ol: -0.05 }), knFights.katana.wait = near(10, 12, -0.2, both({ g: [-9, 106, 34], d: [-0.30, 0.86, 0.41], rl: 1.0 }));
    knFights.dual.wait = near(13, 11, -0.12, { g: [-34, 102, 21], d: [-0.24, 0.42, 0.87], o: [34, 104, 21], ...off(0.24, 0.5, 0.83) }), knFights.great.wait = near(12, 13, -0.28, heavy(-28, { g: [-17, 117, 26], d: [-0.34, 0.92, -0.18], rl: 1.1 }));
    knFights.wall.wait = near(11, 12, -0.24, { g: [-29, 104, 18], d: [-0.06, 0.95, 0.30], ...shield, o: [18, 129, 34] });
    knFights.spear.wait = near(11, 13, -0.36, spear([-25, 96, 8], [0.34, 0.84, 0.43], 50, { el: 0 })), knFights.pike.wait = near(11, 17, -0.66, pike([-22, 92, -18], [0.11, 0.56, 0.82], 62, {}), [22, 18]);
    knFights.halberd.wait = knFights.glaive.wait = near(12, 13, -0.34, pole([-25, 95, 11], [0.36, 0.88, 0.31], 48, { sl: -44, el: 0 })), knFights.staff.wait = near(11, 10, -0.2, shaft([-24, 99, 17], [0.42, 0.84, 0.34], 40, { el: 0 }));
    knFights.throw.wait = near(11, 12, -0.24, { g: [-30, 98, 14], d: [0, 0.14, 0.99], sl: 12, ...guardShield });
    const kneel = { ...feet(11, 28), hr: [0.03, -0.66, 0], s: [0.15, -0.34, 0.11], hd: [-0.10, 0, 0] };
    knFights.spear.brace = G(spear([-23, 90, -26], [0.18, 0.26, 0.95], 65, { ...kneel, el: 0.52 }), [32, 26]), knFights.halberd.brace = knFights.glaive.brace = G(pole([-23, 90, -24], [0.18, 0.26, 0.95], 62, { ...kneel, sl: -48, el: 0.6 }), [32, 26]), knFights.pike.brace = G(pike([-24, 88, -28], [0.16, 0.24, 0.96], 66, { ...kneel, el: 0.45 }), [32, 26]);
    knFights.wall.brace = G({ ...feet(13, 25), hr: [0.04, -0.48, 0], s: [0.14, -0.14, 0], hd: [-0.12, 0, 0], g: [-34, 98, -8], d: [0.14, 0.30, 0.945], o: [9, 126, 40], n: [0.12, 0.18, 0.976], ol: 0 }, [34, 27]);
    knFights.sword.brace = G({ ...feet(13, 24), hr: [0.04, -0.46, 0], s: [0.14, -0.10, 0], hd: [-0.12, 0, 0], g: [-34, 128, 2], d: [-0.12, 0.84, -0.53], o: [9, 126, 40], n: [0.12, 0.18, 0.976], ol: 0 }, [32, 26]), knFights.katana.brace = knFights.katana.guards[0];

    // ----- The clash -----
    // The first blow after the run at the enemy (cxHeed, 04yza-clash.js). Nobody waits in a guard before it: he runs in the way that stands at the time 0, the weapon drawn
    // back, and the blow goes on from there. Its feet are not told here: cxStride puts them down.
    // how: 1 he leaps, 2 the shoulder goes first behind the shield, 3 low, 4 he goes through with the blow, 5 the points come on as a hedge. often: the share of the men.
    // fit: what he must hold for it, cover: he must have a shield. home: the guard he comes to after it
    const reach = (n = 32, m = -14, x = 13) => [[-0.05, { fl: [x, 8.5, n, 0, 0.04], fr: [-x - 1, 8.5, m, 0.12, -0.50] }], [0.72, {}]];
    const runs = { h: [0, 0, 2], hr: [0.05, -0.26, 0], s: [0.10, -0.20, 0], hd: [-0.14, 0.04, 0] }, ram = { h: [0, 0, 6], hr: [0.09, -0.54, 0], s: [0.26, -0.34, 0.02], hd: [-0.24, 0.02, 0] }, rammed = { h: [0, 0, 14], hr: [0.13, -0.56, 0], s: [0.32, -0.36, 0.02], hd: [-0.26, 0.02, 0] }, sinks = { h: [1, 0, 12], hr: [0.16, 0.08, 0], s: [0.42, 0.24, 0.02], hd: [-0.20, 0, 0] };
    const high = { o: [11, 142, 39], n: [0.14, 0.18, 0.97], ol: 0 }, front = { o: [6, 138, 44], n: [0.03, 0.12, 0.99], ol: 0 };
    const clash = (S, list, lead) => { S.clash = list.map((B) => { B.only = /^$/, B.step ??= reach(), (S.leads ??= [])[S.blows.length] = B.lead || lead; return S.blows.push(B) - 1; }); };
    clash(knFights.sword, [
      { how: 1, often: 0.36, home: 2, // up over the shoulder, and he comes down with it
        keys: [[0, { ...runs, g: [-34, 151, 6], d: [-0.18, 0.68, -0.71], er: 0.3, ...high }, { knee: [26, 24] }], [0.24, { ...runs, hr: [0, -0.32, 0], s: [-0.24, -0.26, -0.02], hd: [-0.02, 0, 0], g: [-26, 184, 4], d: [-0.12, 0.76, -0.64], er: 0.4, ...high, o: [11, 151, 38] }, { knee: [16, 16] }], [0.37, { ...comes, hr: [0.10, -0.04, 0], s: [0.10, 0.02, 0], g: [-17, 167, 44], d: [-0.05, 0.90, 0.42], ...cover }, { knee: [22, 20] }],
          [0.45, { ...lands, hr: [0.11, 0.04, 0], s: [0.26, 0.20, 0], g: [-7, 136, 61], d: [0.02, 0.18, 0.98], o: [25, 126, 22], n: [0.72, 0.12, 0.68] }, { knee: [46, 32] }], [0.52, { ...sinks, g: [-5, 112, 60], d: [0.04, -0.16, 0.99], o: [27, 124, 18], n: [0.76, 0.10, 0.64] }, { knee: [84, 68] }], [0.67, { ...sinks, s: [0.38, 0.30, 0.03], g: [-3, 95, 48], d: [0.16, -0.40, 0.90], o: [27, 124, 18], n: [0.76, 0.10, 0.64] }, { knee: [78, 62] }], [0.85, { ...calm, s: [0.16, 0.06, 0], g: [-20, 106, 38], d: [-0.10, 0.46, 0.88], ...shield }, { knee: [36, 26] }]] },
      { how: 2, often: 0.34, home: 1, cover: 1, iron: 0.62, // the shield strikes first, shoulder and all his weight behind it, the arm still drawn back; then over its rim comes the blade
        keys: [[0, { ...runs, hr: [0.07, -0.34, 0], s: [0.16, -0.40, 0], g: [-38, 142, -10], d: [-0.30, 0.78, -0.55], er: 0.2, ...front }, { knee: [26, 24] }], [0.25, { ...ram, g: [-36, 151, -9], d: [-0.20, 0.64, -0.74], er: 0.3, ...front, o: [4, 137, 44] }, { knee: [40, 28] }], [0.45, { ...rammed, g: [-35, 156, -9], d: [-0.18, 0.64, -0.75], er: 0.35, ...front, o: [1, 137, 53] }, { knee: [58, 16] }], [0.53, { ...rammed, hr: [0.10, -0.16, 0], s: [0.22, -0.04, 0], g: [-20, 168, 38], d: [-0.05, 0.94, 0.14], ...front, o: [9, 135, 43], n: [0.16, 0.12, 0.98] }, { knee: [54, 16] }],
          [0.62, { ...lands, s: [0.22, 0.24, 0], g: [-8, 138, 60], d: [0.02, 0.20, 0.98], ...rim, o: [23, 130, 26] }, { knee: [54, 18] }], [0.68, { ...lands, s: [0.28, 0.28, 0], g: [-6, 124, 60], d: [0.04, -0.08, 1], ...rim, o: [24, 128, 24] }, { knee: [56, 20] }], [0.84, { ...past, s: [0.22, 0.26, 0.03], g: [-2, 104, 46], d: [0.24, -0.16, 0.96], ...shield }, { knee: [40, 24] }]] },
      { how: 3, often: 0.16, home: 3, fit: /sword|saber|knife|sacred/, point: 1, step: reach(40, -20), // the point first, low, all his length behind it
        keys: [[0, { ...runs, hr: [0.05, -0.32, 0], g: [-35, 114, -4], d: [0.13, 0.10, 0.985], ...high, o: [10, 139, 40] }, { knee: [28, 24] }], [0.31, { ...drives, s: [0.20, -0.26, 0], g: [-30, 112, 16], d: [0.10, 0.02, 0.995], ...cover }, { knee: [50, 24] }], [0.45, { ...lands, hr: [0.11, 0.06, 0], s: [0.34, 0.30, 0.02], g: [-9, 116, 67], d: [0.03, -0.04, 1], o: [20, 134, 30], n: [0.5, 0.18, 0.85] }, { knee: [64, 12] }], [0.52, { ...lands, hr: [0.11, 0.06, 0], s: [0.36, 0.32, 0.02], g: [-8, 115, 68], d: [0.03, -0.06, 1], o: [20, 134, 30], n: [0.5, 0.18, 0.85] }, { knee: [66, 12] }], [0.70, { ...calm, g: [-25, 116, 28], d: [0.08, 0.12, 0.99], ...shield }, { knee: [46, 24] }]] },
      { how: 3, often: 0.14, home: 0, // trailing low behind him, and up under the shield
        keys: [[0, { ...runs, hr: [0.06, -0.36, 0], g: [-38, 100, -11], d: [-0.36, -0.22, -0.90], ...high }, { knee: [28, 24] }], [0.22, { ...drives, hr: [0.06, -0.40, 0], s: [0.20, -0.36, 0.03], g: [-38, 97, -7], d: [-0.44, -0.30, -0.85], ...cover }, { knee: [48, 30] }], [0.36, { ...drives, s: [0.18, -0.06, 0], g: [-28, 100, 36], d: [-0.34, -0.36, 0.87], ...cover }, { knee: [46, 20] }],
          [0.45, { ...lands, s: [0.10, 0.24, 0], g: [-13, 118, 61], d: [-0.06, 0.08, 0.995], o: [25, 128, 22], n: [0.70, 0.12, 0.70] }, { knee: [36, 10] }], [0.51, { ...lands, s: [0.05, 0.30, 0], g: [-6, 134, 59], d: [0.12, 0.44, 0.89], o: [26, 128, 20], n: [0.74, 0.12, 0.66] }, { knee: [28, 8] }], [0.66, { ...past, s: [0.04, 0.34, 0], g: [0, 146, 44], d: [0.42, 0.84, 0.34], ...aside }, { knee: [22, 10] }], [0.84, { ...calm, g: [-22, 134, 28], d: [-0.10, 0.94, 0.32], ...shield }, home]] },
    ], [0.05, 0.03]);
    clash(knFights.wall, [
      { how: 1, often: 0.34, home: 2, point: 1, // the spear over the head, down over the rim
        keys: [[0, { ...runs, hr: [0.05, -0.38, 0], s: [0.06, -0.30, -0.02], g: [-34, 160, -12], d: [0.13, 0.02, 0.99], ...over, ...high }, { knee: [26, 24] }], [0.24, { ...runs, hr: [0, -0.38, 0], s: [-0.22, -0.36, -0.04], hd: [-0.04, 0, 0], g: [-31, 176, -8], d: [0.09, -0.36, 0.93], ...over, ...high, o: [11, 151, 38] }, { knee: [16, 16] }], [0.45, { ...lands, hr: [0.11, 0.04, 0], s: [0.28, 0.30, 0], g: [-11, 157, 57], d: [0.04, -0.40, 0.915], ...over, ...rim }, { knee: [46, 32] }], [0.52, { ...sinks, s: [0.34, 0.32, 0.02], g: [-10, 148, 58], d: [0.04, -0.36, 0.93], ...over, ...rim }, { knee: [80, 64] }], [0.72, { ...calm, s: [0.20, -0.02, 0], g: [-29, 147, 20], d: [0.10, -0.06, 0.99], ...over, ...shield }, { knee: [46, 34] }]] },
      { how: 2, often: 0.36, home: 0, point: 1, cover: 1, iron: 0.62, // shield and shoulder first, then the point beside them
        keys: [[0, { ...runs, hr: [0.07, -0.34, 0], s: [0.16, -0.40, 0], g: [-35, 116, -7], d: [0.15, 0.08, 0.985], ...front }, { knee: [26, 24] }], [0.25, { ...ram, g: [-35, 114, -8], d: [0.14, 0.05, 0.99], ...front, o: [4, 137, 44] }, { knee: [40, 28] }], [0.45, { ...rammed, g: [-35, 114, -9], d: [0.14, 0.04, 0.99], ...front, o: [1, 137, 53] }, { knee: [58, 16] }], [0.53, { ...rammed, hr: [0.10, -0.12, 0], s: [0.20, 0, 0], g: [-26, 120, 32], d: [0.08, 0.04, 0.996], ...front, o: [12, 136, 42], n: [0.24, 0.12, 0.96] }, { knee: [54, 16] }], [0.62, { ...lands, s: [0.24, 0.30, 0.02], g: [-11, 129, 65], d: [0.03, 0.03, 1], ...rim }, { knee: [54, 16] }], [0.68, { ...lands, s: [0.26, 0.32, 0.02], g: [-10, 128, 66], d: [0.03, 0.02, 1], ...rim }, { knee: [54, 16] }], [0.85, { ...calm, g: [-28, 118, 24], d: [0.10, 0.09, 0.99], ...shield }, { knee: [38, 26] }]] },
      { how: 3, often: 0.30, home: 1, point: 1, step: reach(38, -20), // low, the whole length of man and shaft
        keys: [[0, { ...runs, hr: [0.06, -0.34, 0], s: [0.12, -0.32, 0], g: [-36, 110, -6], d: [0.14, 0.12, 0.98], ...high, o: [10, 139, 40] }, { knee: [28, 24] }], [0.32, { ...drives, s: [0.20, -0.24, 0], g: [-30, 106, 18], d: [0.09, 0.02, 0.996], ...cover }, { knee: [50, 24] }], [0.45, { ...lands, hr: [0.11, 0.04, 0], s: [0.34, 0.28, 0.02], g: [-11, 114, 65], d: [0.03, -0.06, 1], ...cover, o: [14, 139, 36] }, { knee: [62, 14] }], [0.52, { ...lands, hr: [0.11, 0.04, 0], s: [0.36, 0.30, 0.02], g: [-10, 113, 66], d: [0.03, -0.08, 1], ...cover, o: [14, 139, 36] }, { knee: [64, 14] }], [0.70, { ...calm, g: [-29, 110, 24], d: [0.10, 0.09, 0.99], ...shield }, { knee: [44, 26] }]] },
    ], [0.085, 0.045]);
    clash(knFights.katana, [
      { how: 1, often: 0.36, home: 1,
        keys: [[0, both({ ...runs, hr: [0.05, -0.20, 0], s: [0.06, -0.10, 0], g: [-6, 169, 21], d: [-0.16, 0.76, -0.63], er: 0.35, el: 0.15 }), { knee: [26, 24] }], [0.24, both({ ...runs, hr: [0, -0.20, 0], s: [-0.24, -0.10, 0], hd: [-0.02, 0, 0], g: [-4, 184, 17], d: [-0.08, 0.66, -0.75], er: 0.4, el: 0.4 }), { knee: [16, 16] }], [0.45, both({ ...lands, hr: [0.11, -0.04, 0], s: [0.24, 0, 0], g: [-3, 137, 57], d: [0.01, 0.18, 0.98] }), { knee: [46, 32] }], [0.52, both({ ...sinks, hr: [0.12, -0.04, 0], s: [0.34, 0, 0], g: [-3, 114, 55], d: [0.01, -0.14, 0.99] }), { knee: [84, 68] }], [0.68, both({ ...sinks, hr: [0.12, -0.06, 0], s: [0.34, -0.02, 0], g: [-3, 99, 45], d: [0.02, -0.12, 0.99] }), { knee: [76, 60] }], [0.86, both({ ...calm, s: [0.16, -0.02, 0], g: [-3, 106, 39], d: [0.02, 0.34, 0.94] }), { knee: [36, 26] }]] },
      { how: 4, often: 0.34, home: 1, step: reach(38, -10, 12), // from beside the ear, through him
        keys: [[0, both({ ...runs, g: [-16, 148, 18], d: [-0.50, 0.70, -0.51], er: 0.3 }), { knee: [26, 24] }], [0.28, both({ ...draws2, hr: [0.04, -0.14, 0], g: [-13, 165, 21], d: [-0.30, 0.54, -0.79], er: 0.3 }), { knee: [34, 30] }], [0.45, both({ ...meets2, hr: [0.08, 0.12, 0], g: [4, 131, 57], d: [-0.18, 0.24, 0.95] }), { knee: [48, 24] }], [0.52, both({ ...meets2, hr: [0.09, 0.20, 0], s: [0.22, 0.03, 0.03], g: [7, 119, 56], d: [-0.10, -0.05, 0.99] }), { knee: [52, 28] }], [0.66, both({ ...turns2, g: [9, 100, 47], d: [0.36, -0.44, 0.82] }), { knee: [48, 32] }], [0.84, both({ ...calm, g: [0, 104, 36], d: [0.10, 0.34, 0.93] }), { knee: [34, 24] }]] },
      { how: 3, often: 0.30, home: 0, step: reach(40, -18, 12), // the sword trails behind the hip and comes round, level
        keys: [[0, both({ ...runs, hr: [0.06, -0.38, 0], s: [0.10, -0.48, 0], g: [-13, 107, 11], d: [-0.52, -0.02, -0.85] }), { knee: [32, 26] }], [0.26, both({ ...drives, hr: [0.06, -0.40, 0], s: [0.14, -0.40, 0], g: [-23, 110, 17], d: [-0.82, 0.04, -0.57] }), { knee: [50, 24] }], [0.45, both({ ...lands, h: [5, 0, 12], hr: [0.09, 0.14, 0], s: [0.20, -0.22, 0], g: [4, 120, 57], d: [-0.36, 0.06, 0.93] }), { knee: [58, 12] }], [0.52, both({ ...lands, h: [6, 0, 12], hr: [0.09, 0.20, 0], s: [0.18, -0.12, 0], g: [9, 121, 55], d: [-0.10, 0.06, 0.99] }), { knee: [58, 12] }], [0.66, both({ ...past, h: [6, 0, 12], hr: [0.08, 0.26, 0], s: [0.16, 0.06, 0], g: [10, 121, 47], d: [0.36, 0.16, 0.92] }), { knee: [48, 14] }], [0.84, both({ ...calm, g: [0, 113, 37], d: [0.16, 0.48, 0.86] }), home]] },
    ], [0.05, 0.03]);
    clash(knFights.dual, [
      { how: 1, often: 0.44, home: 1, left: 2, // both at once
        keys: [[0, { ...runs, hr: [0.05, -0.12, 0], s: [0.04, 0, 0], g: [-34, 147, 17], d: [-0.20, 0.84, -0.50], er: 0.2, o: [34, 147, 21], ...off(0.20, 0.84, -0.50), ol: 0, el: 0 }, { knee: [26, 24] }], [0.25, { ...runs, hr: [0, -0.10, 0], s: [-0.24, 0, 0], hd: [0, 0, 0], g: [-27, 174, 12], d: [-0.14, 0.54, -0.83], er: 0.3, o: [27, 172, 20], ...off(0.14, 0.54, -0.83), ol: 0, el: 0 }, { knee: [16, 16] }], [0.45, { ...lands, hr: [0.11, -0.04, 0], s: [0.26, 0, 0], g: [-13, 132, 58], d: [0, 0.18, 0.98], o: [13, 132, 58], ...off(0, 0.18, 0.98), ...pair }, { knee: [46, 32] }], [0.52, { ...sinks, hr: [0.12, -0.04, 0], s: [0.34, 0, 0], g: [-12, 118, 57], d: [0, -0.06, 1], o: [12, 118, 57], ...off(0, 0.02, 1), ...pair }, { knee: [82, 66] }], [0.68, { ...sinks, hr: [0.10, -0.06, 0], s: [0.32, 0, 0], g: [-26, 99, 37], d: [-0.20, -0.14, 0.97], o: [26, 99, 37], ...off(0.2, 0.05, 0.98), ...pair }, { knee: [74, 58] }], [0.86, { ...calm, hr: [0.04, -0.10, 0], s: [0.14, 0, 0], g: [-38, 103, 22], d: [-0.36, 0.06, 0.93], o: [38, 104, 22], ...off(0.36, 0.12, 0.93), ...pair }, { knee: [36, 28] }]] },
      { how: 4, often: 0.56, home: 0, step: reach(36, -10, 15), // the right one hews, the left one is drawn back for the next
        keys: [[0, { ...runs, g: [-34, 153, 2], d: [-0.18, 0.62, -0.76], er: 0.3, o: [20, 124, 42], ...off(-0.05, 0.42, 0.90), ...pair }, { knee: [26, 24] }], [0.27, { ...comes, g: [-28, 169, 12], d: [-0.16, 0.46, -0.87], er: 0.35, o: [24, 124, 36], ...off(0.05, 0.5, 0.86), ...pair }, { knee: [34, 30] }], [0.45, { ...meets, hr: [0.08, 0.20, 0], g: [-7, 130, 61], d: [0.10, 0.16, 0.98], ...off(0.35, 0.86, 0.36), o: [30, 122, 40], ol: 0.25 }, { knee: [48, 24] }], [0.51, { ...meets, hr: [0.09, 0.26, 0], s: [0.22, 0.32, 0.03], g: [-3, 121, 61], d: [0.18, -0.05, 0.98], ...off(0.35, 0.90, 0.26), o: [30, 122, 40], ol: 0.25 }, { knee: [52, 28] }], [0.64, { ...turns, hr: [0.09, 0.34, 0], s: [0.24, 0.30, 0.05], g: [8, 98, 48], d: [0.56, -0.45, 0.70], ...off(0.35, 0.92, 0.10), o: [30, 122, 40], ol: 0.25 }, { knee: [48, 32] }], [0.82, { ...calm, g: [-20, 106, 36], d: [-0.05, 0.30, 0.95], o: [34, 122, 30], ...off(0.2, 0.8, 0.56), ...pair }, home]] },
    ], [0.05, 0.02]);
    clash(knFights.great, [
      { how: 1, often: 0.32, home: 2, // the long iron over the head
        keys: [[0, heavy(-24, { ...runs, hr: [0.05, -0.30, 0], s: [0.06, -0.16, 0], g: [-18, 156, 15], d: [-0.42, 0.62, -0.66], er: 0.3, el: 0.1 }), { knee: [26, 24] }], [0.24, heavy(-21, { ...runs, hr: [0, -0.20, 0], s: [-0.24, -0.10, 0], hd: [-0.02, 0, 0], g: [-10, 186, 16], d: [-0.16, 0.64, -0.75], er: 0.35, el: 0.35 }), { knee: [16, 16] }], [0.45, heavy(-19, { ...lands, hr: [0.12, -0.04, 0], s: [0.28, 0, 0], g: [-4, 130, 57], d: [0.01, 0.18, 0.98] }), { knee: [48, 34] }], [0.52, heavy(-19, { ...sinks, hr: [0.14, -0.04, 0], s: [0.38, 0, 0], g: [-4, 112, 55], d: [0.01, -0.08, 1] }), { knee: [86, 70] }], [0.68, heavy(-19, { ...sinks, hr: [0.14, -0.06, 0], s: [0.42, 0, 0], g: [-6, 97, 54], d: [-0.05, -0.22, 0.97] }), { knee: [80, 64] }], [0.87, heavy(-26, { ...calm, s: [0.16, 0, 0], g: [-8, 110, 42], d: [-0.10, 0.44, 0.89] }), { knee: [40, 28] }]] },
      { how: 4, often: 0.40, home: 1, step: reach(38, -10), // from the shoulder down, and he goes with it
        keys: [[0, heavy(-26, { ...runs, hr: [0.04, -0.34, 0], s: [0.06, -0.22, 0], g: [-22, 146, 13], d: [-0.56, 0.68, -0.47], er: 0.2 }), { knee: [26, 24] }], [0.25, heavy(-22, { ...draws2, hr: [0.04, -0.10, 0], g: [-20, 166, 18], d: [-0.38, 0.48, -0.79], er: 0.3 }), { knee: [34, 30] }], [0.45, heavy(-20, { ...meets2, hr: [0.08, 0.16, 0], g: [-2, 131, 58], d: [-0.16, 0.24, 0.957] }), { knee: [48, 24] }], [0.52, heavy(-20, { ...meets2, hr: [0.09, 0.20, 0], s: [0.24, 0.00, 0.03], g: [5, 118, 57], d: [-0.02, -0.06, 1] }), { knee: [52, 28] }], [0.68, heavy(-20, { ...turns2, g: [8, 99, 50], d: [0.26, -0.44, 0.86] }), { knee: [50, 34] }], [0.86, heavy(-24, { ...calm, s: [0.16, 0.06, 0], g: [0, 108, 42], d: [0.20, 0.50, 0.84] }), { knee: [34, 24] }]] },
      { how: 3, often: 0.28, home: 0, step: reach(38, -18), // level, out of the run
        keys: [[0, heavy(-23, { ...runs, hr: [0.05, -0.46, 0], s: [0.06, -0.38, 0], g: [-25, 130, 11], d: [-0.80, 0.42, -0.43] }), { knee: [28, 24] }], [0.27, heavy(-21, { ...drives, hr: [0.06, -0.26, 0], s: [0.10, -0.40, 0], g: [-23, 130, 26], d: [-0.95, 0.22, -0.22] }), { knee: [46, 24] }], [0.45, heavy(-19, { ...lands, h: [5, 0, 12], hr: [0.09, 0.16, 0], s: [0.20, -0.20, 0], g: [4, 125, 57], d: [-0.30, 0.06, 0.952] }), { knee: [56, 12] }], [0.52, heavy(-19, { ...lands, h: [6, 0, 12], hr: [0.09, 0.24, 0], s: [0.20, -0.02, 0], g: [10, 124, 57], d: [0, 0.06, 1] }), { knee: [56, 12] }], [0.68, heavy(-19, { ...past, h: [6, 0, 12], hr: [0.07, 0.24, 0], s: [0.14, 0.12, 0], g: [15, 126, 46], d: [0.46, 0.24, 0.85] }), { knee: [46, 14] }], [0.86, heavy(-24, { ...calm, g: [2, 116, 38], d: [0.34, 0.76, 0.55] }), home]] },
    ], [0.05, 0.02]);
    // Long shafts run half side-on, or the front arm would not reach: the hips look ahead, where the legs go, the breast is turned away. They come down level, and nobody leaps with them
    const bears = { h: [0, 0, 2], hr: [0.05, -0.38, 0], s: [0.10, -0.50, 0.08], hd: [-0.14, 0, 0], el: 0.6, er: 0.5 }, digs = { ...rams, hr: [0.11, -0.45, 0], s: [0.25, -0.26, 0.04] }, into = { ...lunge, s: [0.22, -0.46, 0.02] }; // into: the hit of a thrust told anew (hits). Run, leap and shock are the owner's favourite and stay as they were, to the digit
    const hedge = (shaft, low) => [
      { how: 5, often: low ? 0.6 : 0.5, home: 0, point: 1, step: reach(34, -24, 11), // the points come on as one, and every man puts his weight behind his own
        hits: [[0.45, shaft([-17, 113, 3], [0.13, 0.03, 0.99], 60, into), { knee: [50, 8] }], [0.52, shaft([-17, 112, -1], [0.13, 0.02, 0.99], 60, into), { knee: [54, 8] }]],
        keys: [[0, shaft([-24, 107, -36], [0.12, 0.05, 0.99], 79, bears), { knee: [28, 24] }], [0.31, shaft([-23, 109, -29], [0.12, 0.04, 0.99], 77, { ...push, s: [0.16, -0.36, 0.06] }), { knee: [40, 18] }], [0.45, shaft([-16, 116, 3], [0.13, 0.03, 0.99], 60, digs), { knee: [50, 8] }], [0.52, shaft([-16, 116, 4], [0.13, 0.02, 0.99], 60, digs), { knee: [54, 8] }], [0.73, shaft([-22, 107, -20], [0.12, 0.05, 0.99], 67, push), { knee: [40, 14] }]] },
      { how: 5, often: low ? 0.4 : 0.5, home: 1, point: 1, step: reach(32, -22, 11), // the same from lower down
        hits: [[0.45, shaft([-17, 114, 3], [0.13, 0.1, 0.99], 60, { ...into, s: [0.20, -0.42, 0.02] }), { knee: [44, 8] }], [0.52, shaft([-17, 114, -1], [0.13, 0.1, 0.99], 60, { ...into, s: [0.20, -0.42, 0.02] }), { knee: [46, 8] }]],
        keys: [[0, shaft([-24, 102, -35], [0.13, 0.10, 0.986], 78, { ...bears, s: [0.14, -0.54, 0.08] }), { knee: [30, 26] }], [0.31, shaft([-23, 104, -28], [0.12, 0.10, 0.99], 76, { ...push, s: [0.14, -0.36, 0.06] }), { knee: [42, 20] }], [0.45, shaft([-16, 116, 3], [0.13, 0.1, 0.99], 60, { ...digs, s: [0.18, -0.26, 0.04] }), { knee: [44, 8] }], [0.52, shaft([-16, 117, 4], [0.13, 0.1, 0.99], 60, { ...digs, s: [0.18, -0.26, 0.04] }), { knee: [46, 8] }], [0.72, shaft([-22, 106, -20], [0.12, 0.10, 0.99], 67, push), { knee: [38, 16] }]] }];
    clash(knFights.spear, hedge(spear), [0.085, 0.045]), clash(knFights.pike, hedge(pike, 1), [0.085, 0.02]);
    const hews = () => [
      { how: 4, often: 0.72, home: 0, step: reach(38, -8), // he steps through with the chop
        keys: [[0, hew(-8, [-25, 150, 9], [-0.48, 0.62, -0.62], -54, { ...runs, hr: [0.05, -0.32, 0], s: [0.05, -0.24, 0], er: 0.25, el: 0 }), { knee: [26, 24] }], [0.25, hew(-8, [-21, 167, 14], [-0.42, 0.58, -0.70], -52, { ...draws2, er: 0.3, el: 0 }), { knee: [34, 30] }], [0.45, hew(-26, [0, 132, 55], [-0.26, 0.26, 0.93], -62, { ...meets2, hr: [0.08, 0.20, 0], s: [0.22, 0.02, 0], el: 0.2 }), { knee: [50, 24] }], [0.52, hew(-28, [2, 118, 55], [-0.32, -0.02, 0.947], -64, { ...meets2, hr: [0.10, 0.24, 0], s: [0.30, 0.04, 0], el: 0.2 }), { knee: [54, 28] }], [0.66, hew(-28, [1, 106, 52], [-0.50, -0.20, 0.84], -64, { ...turns2, hr: [0.10, 0.28, 0], s: [0.32, 0.06, 0], el: 0.2 }), { knee: [50, 34] }], [0.75, hew(-20, [-4, 114, 50], [-0.60, 0.38, 0.70], -60, { ...calm, hr: [0.06, 0.10, 0], s: [0.18, 0.06, 0], el: 0.3 }), { knee: [42, 28] }], upright] },
      { how: 5, often: 0.28, home: 1, point: 1, step: reach(34, -22, 11), // the spike
        hits: [[0.45, pole([-17, 114, 3], [0.13, 0.06, 0.99], 60, into), { knee: [50, 8] }], [0.52, pole([-17, 113, -1], [0.13, 0.05, 0.99], 60, into), { knee: [54, 8] }]],
        keys: [[0, pole([-24, 106, -36], [0.14, 0.08, 0.987], 79, bears), { knee: [28, 24] }], [0.31, pole([-23, 109, -28], [0.13, 0.07, 0.99], 76, push), { knee: [40, 18] }], [0.45, pole([-16, 116, 3], [0.14, 0.06, 0.99], 60, digs), { knee: [50, 8] }], [0.52, pole([-16, 116, 4], [0.14, 0.05, 0.99], 60, digs), { knee: [54, 8] }], [0.72, pole([-22, 106, -20], [0.13, 0.13, 0.98], 65, push), { knee: [38, 14] }]] }];
    clash(knFights.halberd, hews(), [0.05, 0.02]), clash(knFights.glaive, hews(), [0.05, 0.02]);
    // ----- To receive them -----
    // take: for the first rank, several ways. press: the hand or the shield at the back of the man before him, for the second. A long shaft
    // is held at its end as always, the butt low against the leg that is behind, the point as high as a man's breast (planted in the ground, the hands would come to its middle)
    const set = (o, knee = [48, 32], z = 27) => G({ ...feet(13, z), hr: [0.05, -0.56, 0], s: [0.22, -0.26, 0.02], hd: [-0.17, 0.04, 0], ...o }, knee), wallIn = { o: [6, 130, 41], n: [0.05, 0.18, 0.98], ol: 0 };
    knFights.sword.take = [set({ g: [-33, 151, 0], d: [-0.26, 0.80, -0.54], er: 0.25, ...wallIn }), set({ g: [-29, 150, 16], d: [0.12, 0.06, 0.99], er: 0.3, ...wallIn }, [46, 30]), set({ g: [-37, 118, -8], d: [-0.42, 0.66, -0.62], ...wallIn, s: [0.28, -0.30, 0.02] }, [54, 36])];
    knFights.sword.press = [set({ g: [-34, 146, 7], d: [-0.22, 0.88, -0.42], er: 0.3, s: [0.26, -0.10, 0], hr: [0.06, -0.30, 0], o: [5, 137, 50], n: [0, 0.10, 0.995], ol: 0 }, [40, 18], 24)];
    knFights.wall.take = [set({ g: [-33, 100, -14], d: [0.13, 0.34, 0.93], ...wallIn }), set({ g: [-35, 146, -4], d: [0.13, 0.0, 0.99], ...over, ...wallIn }, [46, 30]), set({ g: [-33, 112, -4], d: [0.13, 0.14, 0.98], ...wallIn, s: [0.26, -0.28, 0.02] }, [52, 34])];
    knFights.wall.press = [set({ g: [-35, 146, -4], d: [0.13, 0.04, 0.99], ...over, s: [0.24, -0.12, 0], hr: [0.06, -0.30, 0], o: [5, 137, 50], n: [0, 0.10, 0.995], ol: 0 }, [40, 18], 24)];
    // The spear beside a shield: the fist has the shaft in its rear third, not in its middle (blows take it from the first guard)
    for (const P of [...knFights.wall.guards, knFights.wall.wait, knFights.wall.brace, ...knFights.wall.take, ...knFights.wall.press]) P[43] = -25;
    knFights.katana.take = [set(both({ hr: [0.04, -0.34, 0], s: [0.16, -0.10, 0], g: [-7, 97, 37], d: [0.02, 0.34, 0.94] }), [46, 30], 25), set(both({ hr: [0.05, -0.56, 0], s: [0.14, -0.38, 0], g: [-15, 100, 14], d: [-0.46, -0.12, -0.88] }), [44, 34], 25)];
    knFights.dual.take = [set({ hr: [0.05, -0.16, 0], s: [0.20, 0, 0], g: [-34, 104, 26], d: [0.10, 0.44, 0.89], o: [34, 106, 28], ...off(-0.10, 0.44, 0.89), ...pair }, [44, 32], 20), set({ hr: [0.04, -0.30, 0], s: [0.18, -0.12, 0], g: [-39, 146, 2], d: [-0.30, 0.84, -0.45], rl: 0.6, o: [20, 112, 42], ...off(-0.04, 0.40, 0.91), ...pair }, [44, 32], 23)];
    knFights.great.take = [set(heavy(-26, { hr: [0.04, -0.42, 0], s: [0.16, -0.20, 0], g: [-9, 111, 41], d: [-0.10, 0.60, 0.79] }), [46, 32], 24), set(heavy(-28, { hr: [0.04, -0.50, 0], s: [0.12, -0.26, 0], g: [-19, 134, 17], d: [-0.44, 0.80, -0.41], rl: 1.1, el: 0.3 }), [42, 32], 24)];
    const low = { ...side, s: [0.20, -0.36, 0.11], hd: [-0.12, -0.08, 0], er: 0.3, el: 0.45 };
    knFights.spear.take = [set(spear([-25, 76, -19], [0.16, 0.36, 0.92], 64, low), [50, 36], 29)], knFights.pike.take = [set(pike([-26, 76, -21], [0.13, 0.28, 0.95], 65, low), [50, 36], 30)];
    knFights.halberd.take = knFights.glaive.take = [set(pole([-25, 78, -18], [0.16, 0.38, 0.91], 60, { ...low, el: 0.55 }), [50, 36], 28)];
    knFights.spear.press = [knFights.spear.brace], knFights.pike.press = [knFights.pike.guards[0]], knFights.halberd.press = knFights.glaive.press = [set(pole([-25, 80, -18], [0.16, 0.44, 0.885], 60, { ...low, el: 0.65 }), [44, 28], 25)];

    for (const S of Object.values(knFights)) if (S.keen) for (const P of [...S.guards, S.wait, S.brace, ...(S.take || []), ...(S.press || [])]) P && knFaced(P, S.seat);
    // Which set a man fights with, and which of its guards and blows suit what he holds
    const sets = { spear: "wall", one: "sword", baton: "sword", dual: "dual", two: "great", pole: "halberd", pike: "pike", staff: "staff", tool: "tool", throw: "throw" }, prop = { spear: "spear", glaive: "glaive" };
    knFights.of = (d) => {
      const s = d.style, c = d.c;
      // the owner: nobody fights with one hand while the other hangs beside it. The hilt of every Japanese blade has room for two fists, and so has the haft of an axe, a mace, a club
      if (s === "one" && !d.offItem && (c.faction === "japan" ? /sword|saber|axe|mace|club/ : /^(sword|axe|mace|club)$/).test(c.prop)) return knFights.katana;
      if (s === "throw" && !d.offItem) return knFights.dart;
      const name = s === "pole" && prop[c.prop] || sets[s] || "old " + s;
      return knFights[name] ??= ((S) => { S?.keen && S.guards.forEach((P) => knFaced(P, S.seat)); return S; })(old(s));
    };
  }

  // ----- Shots -----
  // From one shot to the next, as a table over 0 to 2: 0 to 1 is the blow of the simulation (the arrow flies at zi), 1 to 2 the time until the next one.
  // keys: [time, pose, { knee: how the legs carry him, at: hands told as places above the ground, not from the chest }]
  var knShotRows = 144, knShots = {};
  function knForgeShot(keys, seat) {
    const T = keys.map((k) => k[0]), K = keys.map((k) => Float32Array.from(k[1])), rows = new Float32Array(knShotRows * knN), W = knPlace(), pick = (a, b) => K.map((P) => P.slice(a, b));
    if (!seat) K.forEach((P, i) => knWeight(P, ...(keys[i][2]?.knee || [12, 10])));
    const hips = knLine(T, pick(0, 6)), back = knLine(T, pick(6, 12)), rest = knLine(T, pick(35, 44)), roll = knLine(T, pick(28, 29)), left = knLine(T, pick(29, 32)), face = knLine(T, pick(32, 35)), point = knLine(T, pick(25, 28)), body = (t, P) => { hips(t, P, 0), back(t, P, 6); return knWhere(P, seat, W); };
    keys.forEach((k, i) => { if (k[2]?.at) { const w = body(T[i], new Float32Array(knN)); for (const o of [22, 29]) for (let c = 0; c < 3; c++) K[i][o + c] += knJoint[2][c] - w.C[c]; } });
    const hand = knLine(T, pick(29, 32)), V = K.map((P, i) => { const w = body(T[i], new Float32Array(knN)), v = [0, 1, 2].map((c) => w.C[c] + P[22 + c] - knJoint[2][c] - w.Q[c]), q = [0, 1, 2].map((c) => w.R[c * 3] * v[0] + w.R[c * 3 + 1] * v[1] + w.R[c * 3 + 2] * v[2]), l = Math.hypot(...q); return [...q.map((x) => x / l), l]; }), way = knLine(T, V), O = [0, 0, 0, 0];
    for (let i = 0; i < knShotRows; i++) {
      const t = i / (knShotRows - 1) * 2, P = rows.subarray(i * knN, (i + 1) * knN), w = body(t, P); let n = 0; while (n < T.length - 1 && t >= T[n + 1]) n++;
      P.set(K[n].subarray(12, 22), 12), point(t, P, 25), roll(t, P, 28), hand(t, P, 29), face(t, P, 32), rest(t, P, 35), way(t, O); if (t > zi && t < 0.8) P[38] = P[39] = 0; // (a string is let go in no time)
      const l = O[3] / Math.hypot(O[0], O[1], O[2]); for (let c = 0; c < 3; c++) P[22 + c] = w.Q[c] - w.C[c] + knJoint[2][c] + (w.R[c] * O[0] + w.R[3 + c] * O[1] + w.R[6 + c] * O[2]) * l;
      for (const k of [25, 32]) { const l = Math.hypot(P[k], P[k + 1], P[k + 2]) || 1; P[k] /= l, P[k + 1] /= l, P[k + 2] /= l; }
    }
    return rows;
  }
  function knShowShot(T, x, Q, e) { const y = knClamp(x * 0.5) * (knShotRows - 1.001), i = y | 0, f = y - i, a = i * knN, b = a + knN; for (let k = 0; k < knN; k++) Q[k] += (T[a + k] + (T[b + k] - T[a + k]) * f - Q[k]) * e; }
  {
    const up = Math.PI, first = (keys) => { keys.push([2, keys[0][1], keys[0][2]]); return keys; };
    // Bow. He draws with his back: the bow goes up to the mark, the shoulder blades close, the elbow comes round into line with the arrow. After the shot
    // the hand flies back past the ear, the bow gives forward and sinks; the hand fetches an arrow and lays it on.
    const bow = (M, low, high) => {
      const K = (P, o) => knPose(P, o), grab = low ? M.reachLow : M.reach, way = low ? M.midLow : M.mid, aim = (o) => K(M.aim, { hd: [-0.05, -0.02, -0.05], ...o }), seat = M === knMoves["r-bow"];
      if (seat) return first([[0, K(M.aim, { dr: 0.80 })], [0.18, K(M.aim, { dr: 0.98 })], [0.30, M.aim], [0.468, M.aim], [0.50, K(M.loose, { g: [-8, 157, 6] })], [0.56, K(M.loose, { g: [-17, 157, 4] })], [0.76, K(M.loose, { g: [-23, 150, 8] })], [1.02, grab], [1.12, grab], [1.26, way], [1.42, M.nock], [1.52, M.nock], [1.70, K(M.aim, { dr: 0.15 })]]);
      return first([
        [0, aim({ dr: 0.80, hr: [0, -0.80, 0], s: [-0.05, -0.44, 0] }), { knee: [8, 17] }], [0.18, aim({ dr: 0.98, hr: [0, -0.84, 0], s: [-0.08, -0.52, 0] }), { knee: [12, 11] }], [0.30, aim({ s: [-0.09, -0.54, 0] }), { knee: [15, 8] }], [0.468, aim({ s: [-0.10, -0.55, 0] }), { knee: [16, 7] }],
        [0.50, K(M.loose, { g: [-9, 158, 3], s: [-0.10, -0.57, 0], hd: [-0.05, 0, -0.03] }), { knee: [17, 6] }], [0.55, K(M.loose, { g: [-20, 157, -17], er: 0.4, s: [-0.10, -0.68, 0], hd: [-0.06, 0, -0.02], o: [-4, 151, 72], n: [0, -0.10, 0.995], ol: 0.18 }), { knee: [22, 5] }], [0.66, K(M.loose, { g: [-23, 154, -19], er: 0.35, s: [-0.09, -0.68, 0], hd: [-0.07, 0, 0], o: [-3, 148, 71], n: [0, -0.16, 0.987], ol: 0.26 }), { knee: [23, 5] }], [0.82, K(M.loose, { g: [-26, 150, -4], er: 0.2, s: [-0.05, -0.54, 0], hd: [-0.08, 0, 0], o: [0, 140, 64], n: [0, -0.04, 0.999], ol: 0.50 }), { knee: [18, 8] }],
        [1.02, K(grab, { hr: [0, -0.70, 0], s: [0, -0.36, 0], hd: [-0.06, 0.05, 0] })], [1.12, grab], [1.26, way], [1.40, K(M.nock, { hd: [0.14, 0.06, 0], s: [0.05, -0.30, 0] })], [1.50, K(M.nock, { hd: [0.06, 0.02, 0] })],
        high ? [1.68, K(M.aim, { dr: 0.10, o: [-3, 172, 50], n: [0, 0.30, 0.95], ol: 0.05, hr: [0, -0.70, 0], s: [-0.07, -0.34, 0], hd: [-0.10, 0, 0] })] : [1.68, K(M.aim, { dr: 0.12, o: [-3, 148, 63], n: [0, 0.12, 0.99], ol: 0.30, hr: [0, -0.70, 0], s: [0.01, -0.32, 0], hd: [-0.08, 0, 0] })],
        high ? [1.86, K(M.aim, { dr: 0.45, o: [-4, 163, 62], n: [0, 0.22, 0.97], ol: 0.08, hr: [0, -0.76, 0], s: [-0.06, -0.38, 0], hd: [-0.07, 0, 0] })] : [1.86, K(M.aim, { dr: 0.45, o: [-5, 153, 68], ol: 0.18, hr: [0, -0.76, 0], s: [-0.02, -0.38, 0], hd: [-0.06, 0, 0] })],
      ]);
    };
    // Crossbow. The kick goes through shoulder and spine; then the nose goes to the ground, the foot into the stirrup, he bends down, takes the string
    // in both hands and straightens his back: so it is spanned. A bolt, and up again
    const xbow = (M) => {
      const K = (o) => knPose(M.aim, o), feet = { fl: [1, 8.5, 21, 0, 0.05], fr: [-15, 8.5, -11, 0, -0.55] }, span = (o) => knPose(knRest, { ws: 1, ...feet, rl: up, lh: 0, el: 0, er: 0, d: [0, -0.908, -0.42], n: [0, -0.6, 0.8], ...o });
      return first([
        [0, K({ g: [-10, 148, 35], hd: [0, -0.04, -0.14] })], [0.14, K({ g: [-10.5, 150, 35.5] })], [0.468, K({ g: [-10.5, 150, 35.5] })], [0.50, K({ g: [-9, 152, 24], d: [0.12, 0.15, 0.98], s: [-0.07, -0.54, 0], hr: [-0.02, -0.66, 0], hd: [-0.05, -0.06, -0.10], dr: 0 })], [0.60, K({ g: [-8, 145, 30], d: [0.12, 0.0, 0.993], hd: [-0.03, -0.03, -0.06], dr: 0 })],
        [0.80, K({ g: [-9, 122, 35], d: [0.20, -0.55, 0.81], hr: [0.10, -0.40, 0], s: [0.14, -0.20, 0], hd: [0.10, 0, 0], dr: 0, ...feet }), { knee: [24, 20] }],
        [1.02, span({ hr: [0.50, -0.10, 0], s: [0.55, 0, 0], hd: [0.72, 0, 0], g: [-5, 62, 53], sl: -4, o: [8, 60, 51] }), { at: 1, knee: [44, 34] }],
        [1.18, span({ hr: [0.62, -0.06, 0], s: [0.46, 0, 0], hd: [0.90, 0, 0], g: [-5, 47, 51], sl: 23, o: [7, 47, 51] }), { at: 1, knee: [66, 50] }], [1.26, span({ hr: [0.62, -0.06, 0], s: [0.46, 0, 0], hd: [0.88, 0, 0], g: [-5, 46, 51], sl: 24, o: [7, 46, 51] }), { at: 1, knee: [66, 50] }],
        [1.48, span({ hr: [0.42, -0.06, 0], s: [0.42, 0, 0], hd: [0.34, 0, 0], g: [-5, 57, 45], sl: 0, o: [7, 57, 45], dr: 1 }), { at: 1, knee: [30, 24] }], [1.55, span({ hr: [0.40, -0.06, 0], s: [0.42, 0, 0], hd: [0.34, 0, 0], g: [-5, 58, 45], sl: -2, o: [7, 57, 45], dr: 1 }), { at: 1, knee: [28, 22] }],
        [1.74, K({ g: [-12, 114, 36], d: [0.24, -0.24, 0.94], hr: [0.06, -0.40, 0], s: [0.10, -0.24, 0], hd: [0.16, 0, 0], ...feet }), { knee: [18, 16] }], [1.90, K({ g: [-8, 136, 34], d: [0.13, 0, 0.99], hd: [-0.02, -0.02, -0.06] })],
      ]);
    };
    // The one with a magazine stays at the shoulder; the hand works its lever
    const repeats = (M) => { const K = (o) => knPose(M.aim, o); return first([[0, K({})], [0.468, K({})], [0.50, K({ g: [-8, 148, 29], d: [0.09, 0.08, 0.993], s: [0.02, -0.48, 0], dr: 0 })], [0.80, K({ g: [-8, 141, 32], d: [0.10, 0.02, 1], dr: 0 })], [1.10, K({ g: [-9, 137, 28], d: [0.12, 0.04, 0.99], sl: -26, hd: [0.02, 0, -0.08], dr: 0 })], [1.55, K({ g: [-8, 140, 33], d: [0.10, 0.03, 1], hd: [0.02, 0, -0.10] })]]); };
    // Hand gun: it throws his shoulder back and the muzzle up. Then the butt goes to the ground an arm's length before him, and he rams the load down
    const gun = (M) => {
      const K = (o) => knPose(M.aim, o), ram = (ld, o) => knPose(knRest, { ws: 1, h: [0, 0, 0], hr: [0.05, -0.22, 0], s: [0.13, -0.10, 0], hd: [0.12, 0, 0], g: [-9, 84, 45], d: [0.05, 0.995, 0.06], rl: up, lh: 1, ld, sl: 44, fl: [11, 8.5, 12, 0, 0.1], fr: [-12, 8.5, -11, 0, -0.6], ...o }), k = { knee: [18, 16] };
      if (M === knMoves["r-gun"]) return first([[0, M.aim], [0.468, M.aim], [0.50, M.kick], [0.62, M.aim], [1.0, M.down], [1.12, M.pull], [1.22, M.down], [1.32, M.pull], [1.42, M.down], [1.52, M.pull], [1.74, knPose(M.ready, { g: [-12, 127, 32], d: [0.30, 0.42, 0.86] })]]);
      return first([[0, K({})], [0.468, K({ g: [-10.5, 147, 35] })], [0.50, K({ g: [-7.2, 149, 27], d: [0.03, 0.09, 0.995], s: [-0.10, -0.58, 0.03], hr: [-0.03, -0.70, 0], hd: [-0.10, -0.08, -0.10] })], [0.52, K({ g: [-7.2, 150, 25], d: [0.05, 0.14, 0.99], s: [-0.14, -0.62, 0.04], hr: [-0.05, -0.72, 0], hd: [-0.13, -0.06, -0.08] })], [0.66, K({ g: [-11, 146, 30], d: [0.03, 0.02, 1], hd: [-0.05, -0.02, -0.06] })], [0.82, K({ g: [-13, 128, 35], d: [0.10, 0.40, 0.91], hr: [0.02, -0.44, 0], s: [0.05, -0.24, 0], hd: [0, 0, 0] })],
        [1.02, ram(33), k], [1.12, ram(34), k], [1.19, ram(16, { s: [0.17, -0.06, 0] }), k], [1.27, ram(34), k], [1.34, ram(16, { s: [0.17, -0.06, 0] }), k], [1.42, ram(34), k], [1.49, ram(16, { s: [0.17, -0.06, 0] }), k], [1.58, ram(32), k],
        [1.74, K({ g: [-13, 116, 37], d: [0.28, 0.60, 0.75], hr: [0.02, -0.44, 0], s: [0.05, -0.24, 0], hd: [-0.04, 0, 0] })], [1.89, K({ g: [-12, 136, 33], d: [0.05, 0.10, 0.99], hd: [-0.04, -0.02, -0.08] })]]);
    };
    knShots.of = (d) => {
      const s = d.style, M = knMoves[s]; if (!M.aim) return null;
      const c = d.c.prop, n = s + (d.bow ? (d.hipQuiver ? " low" : "") + (c === "yumi" ? " high" : "") : c === "repeater" ? " repeater" : "");
      return knShots[n] ??= knForgeShot(d.bow || s === "r-bow" ? bow(M, d.hipQuiver, c === "yumi") : c === "repeater" ? repeats(M) : s.endsWith("gun") ? gun(M) : xbow(M), s[0] === "r");
    };
  }

  // Who draws a bow does not let go on a word: one is at full draw sooner and holds it, his neighbour takes his time. The arrow leaves at zi for all of them
  function knShotAt(d, x) { return !d.bow || x <= 0 || x >= zi ? x : zi * Math.pow(x / zi, 0.7 + 0.8 * d.sway); }
  // The sling: he stands on his right leg, breast turned away, and whirls it over his head, and his hips go round with it; then the left foot steps out, hips and breast
  // come round, the arm follows overhead and swings through to the other hip. b: his place in the blow (the stone flies at zi), below zero he only whirls
  function knWhirl(d, Q, t, b) {
    const a = t * 15 + d.seed, c = Math.cos(a), s = Math.sin(a), r = b < 0 ? 0 : knStep(0.20, 0.47, b), home = b < 0 ? 0 : knStep(0.70, 1, b), e = r * (1 - home), k = 1 - r, x = b < 0 ? 0 : knStep(0.24, 0.40, b) * (1 - home), y = knStep(0.43, 0.68, b), z = 1 - y;
    Q[0] += (2.5 * c - 0.5) * k + 2 * e, Q[2] += (2 * s - 1) * k + 6 * e, Q[1] += 1.5 * k - 5 * e, Q[3] += 0.05 * e, Q[4] += -0.26 * k + 0.34 * e, Q[5] += 0.03 * c * k, Q[6] += -0.07 * k + 0.24 * e, Q[7] += (-0.12 + 0.05 * s) * k + 0.40 * e, Q[8] -= (0.05 + 0.03 * c) * k - 0.05 * e;
    if (b > 0.12 && b < 0.80) Q[14] += 17; Q[20] += 0.45 * e;
    const g = [-23 + 5 * c, 186, 6 + 5 * s, -c, 0.20, -s], o = [-20 * z + 8 * y, 180 * z + 112 * y - 6 * y * z, 30 * z + 40 * y + 78 * y * z, 0.25 * y, 0.35 * z - 0.55 * y, 0.94 * z + 0.80 * y];
    for (let i = 0; i < 6; i++) Q[22 + i] = g[i] + (o[i] - g[i]) * x;
    Q[41] = 0.35 * (1 - x), Q[29] += 5 * e - 9 * k, Q[31] += 3 * k - 9 * e;
  }
  // The healing sign: slowly down and across with the raised hand, then it rests over him who is cared for. He bows to him, his staff stands on the ground
  function knHealing(d, Q, t, e) {
    const u = ((t * 0.31 + d.sway) % 1 + 1) % 1, down = knStep(0.04, 0.24, u) * knStep(0.40, 0.28, u), side = knStep(0.30, 0.38, u) * knStep(0.70, 0.62, u), over = knStep(0.39, 0.58, u), rest = knStep(0.62, 0.76, u) * knStep(1.02, 0.94, u), nod = Math.sin(t * 0.9 + d.seed);
    Q[29] += (-10 + side * (20 * over - 10) - 3 * rest) * e, Q[30] += (6 - 25 * down - 9 * side - 20 * rest) * e, Q[31] += (2 + 6 * rest) * e, Q[33] += (-0.25 * rest) * e, Q[3] += 0.05 * e, Q[6] += (0.10 + 0.05 * rest + 0.02 * nod) * e, Q[9] += (0.20 + 0.08 * rest) * e, Q[10] += 0.06 * nod * e, Q[2] += 1.5 * rest * e;
  }

  // ----- Between the blows -----
  // The guard he stands in now. Blows end in another guard than they began in; a man who has nobody to strike changes his by himself
  var knGuardMix = new Float32Array(knN), knGuardTime = 0.62;
  function knGuardNow(d, dt, t) {
    const S = d.fight.guards;
    if (d.guards.length > 1 && t > (d.nextGuard ||= t + 2 + 5 * d.sway) && d.wasGuard == null) {
      const n = d.guardNo = (d.guardNo || 0) + 1, B = d.guards[(d.guards.indexOf(d.onGuard) + 1 + (knHash(d.seed + n * 29) * (d.guards.length - 1) | 0)) % d.guards.length];
      d.nextGuard = t + 2.4 + 3.6 * knHash(d.seed * 3 + n * 7), d.wasGuard = d.onGuard, d.onGuard = B, d.turnGuard = 0;
    }
    const A = S[d.onGuard];
    if (d.wasGuard == null) return A;
    d.turnGuard += dt / knGuardTime; if (d.turnGuard >= 1) return d.wasGuard = null, A;
    const P = S[d.wasGuard], q = d.turnGuard, e = knStep(0, 1, q), O = knGuardMix; for (let k = 0; k < knN; k++) O[k] = P[k] + (A[k] - P[k]) * e;
    if (P[36] > 0.5 && P[37] * A[37] < 0) knChangeHands(O, P[37], A[37], q);
    return O;
  }
  // Nobody who waits for his moment stands like a statue. Every one to two seconds his weight goes to the other foot, and with it something small: he feints,
  // looks over the rim, shifts his grip, looks to the comrade beside him; every third time or so he takes half a step, both feet one after the other, and stays there.
  // All of it follows from the clock and his seed, nothing has to be remembered. e: how much, room: he has time for it before his next blow
  function knRestless(d, F, t, e, room) {
    const T = t + d.seed * 7.31, a = Math.sin(T * 2.1), c = Math.sin(T * 1.37 + 1), b = Math.sin(T * 3.3 + 2), both = F[36], r = room * e;
    F[0] += 0.8 * a * e, F[2] += 0.7 * c * e, F[1] -= (0.4 + 0.5 * b) * e, F[7] += 0.03 * c * e, F[6] += 0.012 * a * e, F[22] += 0.7 * c * e, F[23] += 1.2 * a * e, F[24] += 0.9 * b * e, F[25] += 0.016 * b * e, F[26] += 0.02 * c * e;
    if (both < 0.5) F[30] += 1.1 * c * e, F[31] += 0.9 * a * e;
    if (r < 0.01) return;
    const L = 1.15 + 0.85 * d.sway, u = T / L, n = Math.floor(u), p = u - n, S = d.seed * 11, w0 = knHash(S + n * 53 - 53), w1 = knHash(S + n * 53), go = knStep(0, 0.45, p);
    // His weight: over the front foot, over the back one, or between them
    const g = (w0 + (w1 - w0) * go - 0.5) * r, y = 4 * go * (1 - go) * Math.min(1, Math.abs(w1 - w0) * 1.6) * r;
    F[2] += 12 * g, F[0] += (3.5 - 2 * both) * g, F[1] += 3.6 * Math.abs(g) - 0.6 * y, F[4] += 0.07 * g, F[7] -= (0.16 - 0.10 * both) * g, F[6] += 0.05 * g;
    // Half a step
    const v = (T + 0.4 * L) / (L * 2.6), m = Math.floor(v), q = knStep(0, 0.15, v - m), x0 = knHash(S + m * 71 - 71) - 0.5, x1 = knHash(S + m * 71) - 0.5, z0 = knHash(S + m * 37 - 37) - 0.5, z1 = knHash(S + m * 37) - 0.5, X = 10 * r, Z = 17 * r;
    if (!d.spec) F[12] += x1 * X, F[17] += x1 * X, F[14] += z1 * Z, F[19] += z1 * Z, F[0] += (x0 + (x1 - x0) * q) * X, F[2] += (z0 + (z1 - z0) * q) * Z;
    const h = r * Math.sin(Math.PI * Math.min(1, p / 0.62)) * (p < 0.62 ? 1 : 0), k = h * h * (3 - 2 * h), what = knHash(S + n * 19 + 5), side = w1 < 0.5 ? -1 : 1;
    if (k < 0.002 || d.style === "banner" && what >= 0.75) return; // (a standard is held still)
    if (what < 0.30) { F[7] += (0.16 - 0.14 * both) * k, F[2] += 4 * k; if (d.style !== "throw") F[24] += (11 - 3 * both) * k, F[23] += (3 - 5 * both) * k; } // a feint: the weapon jerks forward and comes back
    else if (what < 0.55) { if (both < 0.5) F[30] += 9 * k, F[31] += 3 * k, F[1] -= 1.2 * k, F[9] += 0.08 * k; else F[23] += 2 * k, F[24] -= 2 * k, F[26] += 0.05 * k; } // the shield goes up, he looks over the rim; the weapon goes up
    else if (what < 0.75) F[10] += 0.55 * side * k, F[7] += 0.05 * side * k, F[9] += 0.03 * k; // he looks beside him
    else if (d.style !== "throw") F[25] += (0.12 - 0.08 * both) * side * k, F[26] -= (0.10 - 0.08 * both) * k, F[23] -= (4 - 3 * both) * k, F[8] += 0.04 * side * k; // he lets his weapon sink and takes a new hold
  }

  // ----- Hits -----
  // Who was struck, from where and how hard, and who is being struck at: noted by the simulation and by those who strike, read by the man himself
  var knHurts = { id: new Int32Array(4096), t: new Float64Array(4096), x: new Float32Array(4096), z: new Float32Array(4096), f: new Float32Array(4096) }, knThreats = { id: new Int32Array(4096), t: new Float64Array(4096), b: new Float32Array(4096), by: new Array(4096) };
  function knNote(g, e, x, z, force) {
    const i = e.id & 4095, H = knHurts, l = Math.hypot(x, z) || 1;
    if (H.id[i] === e.id && H.t[i] === g.time && H.f[i] >= force) return;
    H.id[i] = e.id, H.t[i] = g.time, H.x[i] = x / l, H.z[i] = z / l, H.f[i] = force;
  }
  gwOn("fight", {
    hurt(g, e, amount, by, from) {
      if (e.type !== "unit" || !(amount > 0)) return;
      const s = from?.type === "unit" ? from : from?.from != null ? g.get(from.from) || from : from;
      s?.x != null && knNote(g, e, e.x - s.x, e.z - s.z, knClamp(0.45 + 2.2 * amount / (e.max || 100), 0.45, 1.25));
    },
  });
  // Something strikes him, the push goes to x (his left) and z (forward), force about 0.5 to 1.2. It enters at the breast or a shoulder and runs through him:
  // chest first, the pelvis after it, the head stays behind and comes last
  function knJolt(d, x, z, force) {
    const J = (d.jolt ??= new Float32Array(28)).subarray(14), side = knHash(d.seed + (d.jolts = (d.jolts || 0) + 1) * 31) < 0.5 ? -1 : 1, f = force * 0.9;
    J[1] += (z < 0 ? 11 : 9) * z * f, J[3] -= 10 * x * f + 1.8 * side * f, J[5] += 9.5 * side * f, J[7] += 230 * z * f, J[9] += 200 * x * f, J[11] -= (z < 0 ? 9.5 : 5) * z * f, J[13] -= 215 * f;
    d.jolted = 1.4;
    // Struck hard enough he gives ground: 19 to 27 cm the way he was pushed. Not at every blow: who is struck again and again stands his ground
    const W = d.tread, now = knNow.value; if (d.spec || !W || force < 0.45 || W[gaReel] > 0 || now < W[gaReel + 4] && now > W[gaReel + 4] - 4) return;
    const far = 11 + 16 * Math.min(1, force); W[gaReel] = 0.001, W[gaReel + 1] = x * far, W[gaReel + 2] = z * far, W[gaReel + 3] = -1, W[gaReel + 4] = now + 1.9 + 1.6 * d.sway;
  }
  // Every frame of him until he stands firm again
  function knShaken(d, F, dt) {
    const J = d.jolt; d.jolted -= dt; if (d.jolted <= 0) { J.fill(0); return; }
    // (iron and wood meet him for five hundredths of a second, not for none)
    { const k = Math.min(1, dt / 0.05); for (let i = 1; i < 14; i += 2) { const v = J[14 + i] * k; J[i] += v, J[14 + i] = Math.abs(J[14 + i]) < 1e-3 ? 0 : J[14 + i] - v; } }
    const p = knSpring(J, 0, 0, 1.45, 0.42, dt), r = knSpring(J, 2, 0, 1.45, 0.45, dt), y = knSpring(J, 4, 0, 1.6, 0.5, dt), z = knSpring(J, 6, 0, 1.15, 0.6, dt), x = knSpring(J, 8, 0, 1.15, 0.6, dt), h = knSpring(J, 10, 0, 1.9, 0.38, dt), a = knSpring(J, 12, 0, 1.2, 0.5, dt);
    if (d.spec) F[6] += p; else F[3] += p * 0.38, F[6] += p * (d.bow ? 0.48 : 0.62) /* (an archer leans back already) */; F[8] += r, F[7] += y * (d.poled ? 0.75 : 1) /* (both hands on a shaft: the breast cannot turn away from them) */, F[9] += h + p * 0.4, F[11] += r * 0.8, F[10] += y * 0.4, F[23] += a * (1 - 0.5 * F[36]), F[24] -= a * 0.7, F[22] += a * 0.2 * (1 - F[36]), F[26] += a * (0.035 - 0.02 * F[36]) /* the point drops, the shield swings open */, F[30] += a * 0.7, F[31] += a * (1.5 * d.met - 0.4), F[32] -= a * 0.035 * (1 - d.met); if (d.bow) { const k = d.jolted > 0.8 ? 0 : knStep(0.8, 0.4, d.jolted); F[38] *= k, F[39] *= k; }
    // The trunk gives way, what he holds stays before it: no shaft goes into the hip, no rim into the thigh, no fist into the cheek
    if (!d.spec) { const q = Math.min(1, Math.abs(p) * 5 + Math.abs(y) * 2.5 + Math.abs(r) * 2), two = F[36] > 0.5 && !d.bow; if (d.style === "pike") F[22] -= 12 * q, F[24] += 17 * q; else if (two) d.xbow || d.gun || (F[22] -= 5 * q, F[24] += 4.6 * q); else if (d.bow) F[22] -= 5 * q, F[23] -= 6 * q; else if (d.offItem) F[29] += 5 * q, F[30] += 3 * q, F[31] += 5 * q, F[33] += 0.16 * q; }
    if (!d.spec) F[2] += z, F[0] += x, F[1] -= 0.35 * Math.abs(z) + 0.2 * Math.abs(x);
  }
  // He gives ground: the foot on the far side goes first, the other one is drawn after it, his weight goes with them. When he has caught himself he comes back the same way.
  // free: 0 while he strikes or walks (then his feet have something else to do). The feet themselves are lifted and set down by knTread
  function knReel(d, F, dt, free) {
    const W = d.tread, t = W[gaReel] += dt, x = W[gaReel + 1], z = W[gaReel + 2]; if (t > 1.5 || free < 0.05) { W[gaReel] = 0; return; }
    if (W[gaReel + 3] < 0) W[gaReel + 3] = F[12] * x + F[14] * z > F[17] * x + F[19] * z ? 0 : 1;
    const lead = W[gaReel + 3], hold = 0.72 + 0.25 * d.sway, on = (a, b) => t > a && t < b ? free : 0, l = lead ? on(0.17, hold) : on(0, hold + 0.26), r = lead ? on(0, hold + 0.26) : on(0.17, hold), w = knStep(0.02, 0.32, t) * knStep(hold + 0.52, hold + 0.05, t) * free;
    F[12] += x * l, F[14] += z * l, F[17] += x * r, F[19] += z * r, F[0] += x * w, F[2] += z * w, F[1] -= 7 * w * knStep(0.75, 0.35, t), W[gaHaste] = lead ? 0.8 : 1.05;
  }
  // ----- Falls -----
  // Seven ways to go down. The joints give way in their order: knees, hips, trunk; the arms try to catch him, the head comes last, then all of it
  // settles. Written for a man who was struck as the name says; knFallPlan turns it to where the blow came from, mirrors it and makes it his own.
  // Keys: [time, pose]. A foot of five numbers stands in the world, one of six is told by its hip and knee: [bend of the hip, of the knee, spread, pitch, yaw, 0].
  // main and off: where weapon and shield come to lie: [x, z, the way they point, sideways and forward], long: a long one. other: both of them, when he falls the other way round
  var knFallSets = (() => {
    const R = new Float32Array(9), leg = (h, hr, k, hip, knee, out, pitch, yaw) => {
      knEuler(R, ...hr); const a = Math.sin(out) * k, c = Math.cos(out), q = hip - knee, x = 9 * k + a * (42 + 41.5 * Math.cos(knee)), y = -2 - c * (42 * Math.cos(hip) + 41.5 * Math.cos(q)), z = 42 * Math.sin(hip) + 41.5 * Math.sin(q);
      return [h[0] + R[0] * x + R[3] * y + R[6] * z, 94 + h[1] + R[1] * x + R[4] * y + R[7] * z, h[2] + R[2] * x + R[5] * y + R[8] * z, pitch, yaw * k];
    };
    const K = (t, h, hr, s, hd, fl, fr, g, o) => { const f = [fl, fr].map((q, i) => q.length === 6 ? leg(h, hr, i ? -1 : 1, ...q.slice(0, 5)) : q); return [t, knPose(knRest, { h, hr, s, hd, fl: f[0], fr: f[1], g, d: [0.2, 0.3, 0.93], o, n: [0.3, 0.35, 0.9] })]; };
    return {
      // Struck before the breast, not hard: he folds over the wound, one knee goes down, then the other, he hangs there a moment and goes over on his face
      knees: { way: [0, -1], main: [-56, 40, 0.35, 0.94], off: [60, 26], keys: [
        K(0.09, [1, -5, -5], [0.06, -0.12, 0], [0.34, -0.05, 0.05], [0.30, 0, 0], [12, 8.5, 17, 0, 0.2], [-12, 9, -17, 0.15, -0.4], [-20, 110, 26], [18, 108, 26]),
        K(0.27, [0, -40, 8], [0.16, -0.10, 0.02], [0.34, 0.02, 0.06], [0.30, 0.1, 0], [13, 8.5, 26, 0, 0.2], [-12, 13, -24, 0.95, -0.2], [-16, 104, 26], [14, 102, 27]),
        K(0.38, [1, -42, 6], [0.24, -0.05, 0.04], [0.52, 0.06, 0.08], [0.42, 0.1, 0], [14, 9, 24, 0.2, 0.2], [-12, 11, -28, 1.15, -0.15], [-20, 100, 27], [16, 100, 29]),
        K(0.52, [4, -46, 20], [0.44, 0.02, 0.06], [0.52, 0.10, 0.08], [0.05, 0.25, 0], [14, 13, -4, 1.1, 0.15], [-11, 11, -26, 1.2, -0.1], [-33, 116, 44], [30, 116, 42]),
        K(0.66, [5, -80, 34], [1.46, 0.08, 0.04], [0.06, 0.10, 0.04], [-0.28, 0.45, 0], [0.02, 0.36, 0.14, 1.0, 0.4, 0], [0.04, 0.46, 0.16, 1.2, 0.4, 0], [-40, 146, 22], [36, 138, 22]),
        K(0.74, [5, -81, 34], [1.50, 0.08, 0.02], [0.06, 0.06, 0.02], [0.06, 0.75, 0], [0.02, 0.16, 0.15, 1.1, 0.5, 0], [0.08, 0.34, 0.18, 1.2, 0.5, 0], [-43, 152, 12], [37, 134, 14]),
        K(1.00, [5, -82, 34], [1.53, 0.08, 0.02], [0.03, 0.04, 0], [0.02, 0.95, 0], [-0.02, 0.05, 0.18, 1.2, 0.55, 0], [0.08, 0.22, 0.24, 1.25, 0.55, 0], [-44, 154, 7], [38, 128, 6])] },
      // Struck hard: breast and shoulders fly back, the head and the arms stay behind, he steps once, sits down, his back meets the ground, the legs fly up and drop
      back: { way: [0, -1], main: [-62, -8, -0.4, 0.9], off: [66, -22], keys: [
        K(0.07, [0, -3, -8], [-0.08, -0.10, 0], [-0.24, -0.10, 0], [0.42, 0, 0], [12, 8.5, 18, 0, 0.2], [-12, 9.5, -16, 0.1, -0.35], [-33, 124, 34], [33, 126, 36]),
        K(0.20, [0, -11, -26], [-0.28, -0.10, 0.03], [-0.26, -0.14, 0], [0.50, 0, 0], [13, 9.5, 20, -0.25, 0.2], [-13, 9, -36, 0.1, -0.3], [-42, 132, 26], [42, 136, 26]),
        K(0.36, [0, -45, -46], [-0.50, -0.06, 0.04], [0.02, -0.08, 0], [0.50, 0.05, 0], [14, 12, 26, -0.4, 0.25], [-14, 9, -14, 0, -0.3], [-48, 126, 18], [48, 128, 18]),
        K(0.47, [0, -80, -54], [-0.78, -0.02, 0.04], [0.16, 0, 0], [0.40, 0.05, 0], [15, 17, 32, -0.5, 0.3], [-14, 9, 4, -0.1, -0.35], [-50, 116, -8], [48, 116, -6]),
        K(0.62, [0, -78, -58], [-1.42, 0.02, 0.02], [0.02, 0, 0.02], [0.30, 0.30, 0], [0.50, 0.50, 0.16, 0.2, 0.4, 0], [0.72, 0.95, 0.18, 0.4, 0.3, 0], [-48, 158, 14], [48, 156, 16]),
        K(0.72, [0, -79.5, -58], [-1.52, 0.03, 0], [-0.05, 0, 0.02], [0.02, 0.70, 0], [0.28, 0.30, 0.18, 0.3, 0.5, 0], [0.80, 1.25, 0.20, 0.6, 0.3, 0], [-47, 170, 0], [46, 124, 8]),
        K(1.00, [0, -80.5, -58], [-1.55, 0.03, 0], [-0.03, 0, 0.03], [-0.02, 0.98, 0], [0.02, 0.06, 0.24, 0.45, 0.7, 0], [0.55, 1.20, 0.46, 0.75, 0.5, 0], [-45, 176, -7], [43, 110, -6])] },
      // Struck on the left shoulder: he is spun round, his legs cross, he comes down on his right side and rolls a little on to his back
      spin: { way: [-0.94, -0.35], main: [-8, 88, 0.45, 0.9], long: [-92, 16, -0.55, 0.83], off: [56, -34], other: [-52, 6, 16, 78], keys: [
        K(0.08, [-4, -4, -3], [0.02, 0.10, 0.05], [0.06, 0.42, 0.18], [0.10, -0.35, 0], [12, 8.5, 14, 0, 0.2], [-12, 8.5, -12, 0, -0.35], [-34, 112, 22], [34, 126, 30]),
        K(0.24, [-13, -18, 0], [0.10, 0.45, 0.16], [0.20, 0.44, 0.22], [0.25, -0.15, 0.1], [10, 14, 20, 0.5, 0.5], [-14, 8.5, -10, 0, -0.1], [-46, 118, 20], [30, 122, 34]),
        K(0.42, [-22, -44, 4], [0.20, 0.72, 0.66], [0.20, 0.26, 0.22], [0.10, 0, -0.05], [8, 13, 12, 0.8, 0.7], [-8, 9, -6, 0.2, 0.3], [-48, 128, 22], [20, 122, 36]),
        K(0.58, [-27, -75, 8], [0.12, 0.85, 1.36], [0.10, 0.10, 0.16], [0.05, 0, -0.38], [0.36, 0.75, 0.02, 0.5, 0.1, 0], [0.22, 0.60, 0.02, 0.6, 0.1, 0], [-34, 164, 26], [18, 128, 38]),
        K(0.70, [-27, -75, 8], [0.0, 0.88, 1.46], [0.12, 0.06, -0.02], [0.10, 0.02, 0.30], [0.50, 0.95, -0.06, 0.5, 0.1, 0], [0.30, 0.80, 0.04, 0.6, 0.1, 0], [-28, 166, 22], [10, 118, 34]),
        K(1.00, [-27, -77, 8], [-0.32, 0.90, 1.40], [0.12, -0.10, 0.06], [0.0, -0.25, 0.30], [0.42, 1.00, -0.10, 0.6, 0.1, 0], [0.22, 0.65, 0.04, 0.65, 0.1, 0], [-30, 166, 14], [27, 112, 26])] },
      // Struck from behind, or in full run: the hips are pushed out, the back is hollow, one long step, then he dives and slides on his breast, the legs fly up behind
      dive: { way: [0, 1], main: [-58, 118, 0.25, 0.96], off: [64, 92], keys: [
        K(0.08, [0, -3, 9], [-0.05, -0.05, 0], [-0.30, -0.05, 0], [-0.42, 0, 0], [12, 8.5, 18, 0, 0.2], [-12, 11, -16, 0.5, -0.3], [-42, 116, 2], [42, 120, 6]),
        K(0.22, [0, -13, 30], [0.28, 0.06, 0], [-0.10, 0.05, 0], [-0.30, 0, 0], [12, 13, 17, 0.6, 0.2], [-12, 11, 38, -0.2, -0.1], [-42, 118, 24], [40, 124, 28]),
        K(0.38, [1, -34, 54], [0.86, 0.10, 0.03], [0.10, 0.05, 0], [-0.42, 0, 0], [12, 24, 6, 1.1, 0.1], [-12, 17, 26, 0.9, -0.1], [-34, 144, 42], [32, 146, 42]),
        K(0.52, [2, -72, 72], [1.38, 0.10, 0.04], [0.06, 0, 0], [-0.55, 0.1, 0], [-0.12, 0.49, 0.14, 1.1, 0.3, 0], [0.26, 0.73, 0.12, 0.9, 0.3, 0], [-34, 164, 30], [34, 160, 28]),
        K(0.62, [2, -80, 80], [1.60, 0.10, 0.02], [-0.10, 0, 0], [-0.40, 0.3, 0], [-0.14, 0.36, 0.16, 1.2, 0.4, 0], [0.0, 0.46, 0.14, 1.2, 0.4, 0], [-38, 168, 12], [38, 156, 10]),
        K(0.76, [2, -81, 86], [1.56, 0.10, 0], [-0.03, 0, 0], [0.0, 0.7, 0], [-0.05, 0.10, 0.18, 1.2, 0.5, 0], [0.02, 0.20, 0.20, 1.2, 0.5, 0], [-40, 170, 7], [42, 148, 7]),
        K(1.00, [2, -82, 87], [1.54, 0.10, 0], [0.02, 0, 0.03], [0.02, 0.92, 0], [-0.02, 0.05, 0.20, 1.25, 0.6, 0], [0.10, 0.24, 0.30, 1.25, 0.6, 0], [-41, 170, 6], [44, 140, 6])] },
      // Out of his senses at once: head and arms drop, knees fold, he sinks like an empty sack on to his left hip and rolls on to his back, his legs under and beside him
      sack: { way: [0, 0], main: [-44, 34, 0.5, 0.86], off: [84, 70], other: [-80, 64, 42, 34], keys: [
        K(0.10, [0, -9, 1], [0.05, -0.08, -0.02], [0.18, 0, -0.04], [0.62, 0, 0], [12, 8.5, 16, 0, 0.2], [-12, 9, -13, 0.1, -0.35], [-29, 100, 16], [28, 100, 18]),
        K(0.28, [5, -40, 2], [0.12, 0.06, -0.12], [0.26, 0.05, -0.14], [0.66, 0, -0.10], [15, 9.5, 15, 0.3, 0.45], [-9, 13, -14, 0.9, 0.05], [-28, 100, 22], [30, 98, 20]),
        K(0.42, [18, -66, -12], [-0.22, 0.12, -0.58], [0.20, 0, -0.12], [0.60, 0, -0.14], [22, 9.5, 34, 0.1, 0.6], [-2, 11, 24, 0.4, 0.4], [-30, 108, 26], [42, 112, 18]),
        K(0.60, [27, -78, -12], [-0.64, 0.10, -1.14], [0.10, -0.08, -0.08], [0.30, 0, 0.18], [0.54, 1.20, 0.24, 0.6, 0.4, 0], [0.66, 1.25, -0.06, 0.6, 0, 0], [-22, 116, 32], [48, 142, 22]),
        K(0.72, [28, -80, -12], [-0.90, 0.10, -1.43], [0.0, -0.05, 0.02], [0.05, 0.10, -0.10], [0.50, 1.20, 0.18, 0.7, 0.4, 0], [0.68, 1.30, -0.10, 0.7, 0, 0], [-19, 110, 24], [48, 150, 22]),
        K(1.00, [28, -81, -12], [-1.02, 0.10, -1.48], [0.0, 0.06, 0.02], [0.02, -0.35, -0.06], [0.42, 1.10, 0.16, 0.8, 0.4, 0], [0.56, 1.15, -0.12, 0.8, 0, 0], [-13, 107, 18], [47, 152, 20])] },
      // A deep wound: he bends double, both hands to his belly, sinks to both knees, sits on his heels, tips over and lies curled up on his right side
      fold: { way: [0, -0.6], main: [-28, 92, 0.45, 0.9], long: [-84, -4, -0.8, 0.6], off: [58, -26], other: [-52, 20, 36, 82], keys: [
        K(0.09, [0, -4, -7], [0.14, -0.05, 0], [0.50, 0, 0], [0.34, 0, 0], [12, 8.5, 17, 0, 0.2], [-12, 8.5, -15, 0, -0.35], [-13, 106, 22], [12, 104, 24]),
        K(0.26, [0, -35, -4], [0.26, -0.03, 0], [0.62, 0, -0.03], [0.30, 0, 0], [12, 11, 2, 0.6, 0.15], [-12, 13, -23, 1.2, -0.15], [-9, 102, 20], [9, 99, 21]),
        K(0.40, [-1, -51, -12], [0.24, 0, 0.05], [0.72, 0, 0.03], [0.36, 0, 0], [11, 10, -20, 2.1, 0.1], [-12, 10, -23, 2.1, -0.1], [-9, 101, 20], [9, 98, 21]),
        K(0.54, [-10, -61, -10], [0.34, 0.20, 0.52], [0.66, 0.02, 0.12], [0.30, 0, 0.05], [2, 12, -11, 2.0, 0.15], [-15, 10, -11, 2.0, 0], [-16, 104, 26], [10, 99, 24]),
        K(0.70, [-22, -76, 2], [0.24, 0.50, 1.34], [0.44, 0.02, 0.10], [0.25, 0, -0.10], [0.85, 1.75, 0.02, 0.5, 0.1, 0], [0.75, 1.65, 0.02, 0.6, 0.1, 0], [-16, 116, 34], [10, 102, 26]),
        K(1.00, [-22, -76, 4], [0.18, 0.52, 1.47], [0.46, 0.02, 0.04], [0.26, 0.05, 0.24], [0.60, 1.45, -0.04, 0.55, 0.1, 0], [0.50, 1.30, 0.02, 0.6, 0.1, 0], [-14, 120, 36], [12, 100, 25])] },
      // Out of the saddle (knTopple and knCarry take him over the side)
      saddle: { way: [0, -1], main: [-42, 0, 0.3, 0.95], off: [48, 0], keys: [
        K(0.20, [0, -8, -12], [-0.22, 0, 0], [-0.36, -0.2, 0], [0.45, 0, 0], [12, 14, 20, -0.35, 0.2], [-12, 8.5, -6, 0, -0.3], [-40, 122, 28], [40, 124, 28]),
        K(0.50, [0, -48, -32], [-0.90, 0.05, 0.05], [-0.1, -0.1, 0], [0.45, 0, 0], [13, 20, 24, -0.3, 0.2], [-13, 10, 16, 0.4, -0.2], [-50, 140, 14], [50, 142, 16]),
        K(0.74, [0, -82, -30], [-1.53, 0.1, 0], [-0.04, 0, 0.06], [0.0, 0.2, 0], [0.26, 0.30, 0.22, 0.35, 0.6, 0], [0.86, 1.35, 0.16, 0.75, 0.2, 0], [-50, 150, 2], [48, 130, 4]),
        K(1.00, [0, -82, -30], [-1.53, 0.1, 0], [0.0, 0, 0.06], [0.0, 0.55, 0], [0.04, 0.10, 0.24, 0.35, 0.6, 0], [0.66, 1.35, 0.26, 0.75, 0.2, 0], [-50, 140, -4], [46, 120, -4])] },
    };
  })(), knFallNames = ["knees", "back", "spin", "dive", "sack", "fold"];
  // Which way he goes down: from where the last blow came and how hard, and whether he ran. x to his left, z forward. The rest is his own chance
  function knFallKind(d, variant) {
    const i = d.who & 4095, H = knHurts, struck = d.who != null && H.id[i] === d.who && knNow.value - H.t[i] < 3, c = d.cosA, s = d.sinA, x = struck ? H.x[i] * c - H.z[i] * s : 0, z = struck ? H.x[i] * s + H.z[i] * c : -1, f = struck ? H.f[i] : 0.7, r = knHash(d.seed * 37 + variant * 11 + 3), run = (d.v || 0) > 1.3;
    const name = run && r < 0.75 ? "dive" : Math.abs(x) > 0.75 ? r < 0.62 ? "spin" : r < 0.82 ? "sack" : "fold" : z > 0.2 ? r < 0.60 ? "dive" : r < 0.82 ? "knees" : "sack" : f > 0.8 ? r < 0.55 ? "back" : r < 0.75 ? "spin" : r < 0.90 ? "sack" : "knees" : r < 0.26 ? "back" : r < 0.48 ? "knees" : r < 0.66 ? "fold" : r < 0.84 ? "spin" : "sack";
    return [knFallFor(d, name), x, z, f];
  }
  // His own fall as smooth lines: the first key is what he does now, every later one is turned, mirrored and changed a little
  // Who carries something on his back does not come to lie on it
  function knFallFor(d, name) { return !d.pack ? name : name === "back" ? "spin" : name === "sack" ? "knees" : name; } // (a shield, a flag or a bundle)
  function knFallPlan(d, s, variant) {
    const own = (n) => knHash(d.seed * 5 + variant * 3 + n * 17) * 2 - 1, as = d.fallAs && knFallFor(d, d.fallAs), [name, x, z] = d.spec ? ["saddle", 0, -1] : as ? [as, ...(knFallSets[as].way[0] ? [-1, 0] : [0, knFallSets[as].way[1] || -1])] : knFallKind(d, variant), S = knFallSets[name], [wx, wz] = S.way;
    // A blow from the other side: everything the other way round. Where the side does not matter his own chance decides
    const flip = d.spec ? false : wx ? x * wx < 0 : own(1) < 0, sx = flip ? -1 : 1;
    let turn = wx || wz ? Math.atan2(x, z) - Math.atan2(wx * sx, wz) : 0; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); turn = d.spec ? 0 : knClamp(turn, -0.8, 0.8) * 0.8 + 0.30 * own(2);
    const drift = d.spec ? 0 : Math.min(60, (d.v || 0) * 26) * (name === "back" ? -0.4 : name === "dive" ? 0.6 : 1), T = [0], K = [s.from], swap = (P, a, b) => { for (let i = 0; i < 5; i++) { const v = P[a + i], k = i === 0 || i === 4 ? -1 : 1; P[a + i] = P[b + i] * k, P[b + i] = v * k; } };
    S.keys.forEach(([t, Q], n) => {
      const P = Float32Array.from(Q), w = knStep(0.05, 0.5, t), late = knStep(0.4, 1, t);
      if (d.pack && name === "spin" && t > 0.8) P[3] = 0.02; // (on his side, not over on what he carries)
      if (flip) { for (const i of [0, 4, 5, 7, 8, 10, 11]) P[i] = -P[i]; swap(P, 12, 17); for (let i = 0; i < 3; i++) { const k = i ? 1 : -1, v = P[22 + i]; P[22 + i] = P[29 + i] * k, P[29 + i] = v * k; } }
      const a = turn * w, c = Math.cos(a), q = Math.sin(a); // round the mark on which he stood
      for (const i of [0, 12, 17]) { const x = P[i], z = P[i + 2] + drift * knStep(0, 0.7, t); P[i] = x * c + z * q, P[i + 2] = z * c - x * q; }
      P[4] += a, P[16] += a * (1 - late), P[21] += a * (1 - late);
      P[22] += 5 * own(3) * w, P[23] += 8 * own(4) * w, P[29] += 5 * own(5) * w, P[30] += 8 * own(6) * w, P[10] *= 1 + 0.25 * own(7), P[12] += 4 * own(8) * w, P[17] += 4 * own(9) * w;
      T.push(n === S.keys.length - 1 ? t : t * (1 + 0.06 * own(10))), K.push(P);
    });
    s.way = name, s.turn = turn, s.last = T[T.length - 2];
    const pick = (a, b) => K.map((P) => P.slice(a, b));
    s.lines = { hips: knLine(T, pick(0, 6)), back: knLine(T, pick(6, 9)), head: knLine(T, pick(9, 12)), feet: knLine(T, pick(12, 22)), arms: knLine(T, pick(22, 36)) };
    const c = Math.cos(turn), q = Math.sin(turn), at = ([x, z, a, b]) => { const l = Math.hypot(a, b) || 1, w = turn + 0.35 * own(11); z += drift; return [x * c + z * q, z * c - x * q, (a * Math.cos(w) + b * Math.sin(w)) / l, (b * Math.cos(w) - a * Math.sin(w)) / l]; };
    const o = flip && S.other; s.main = at(o ? [o[0], o[1], -0.25, 0.97] : d.long && S.long || S.main), s.off = at(o ? [o[2], o[3], 0.5, 0.86] : [...S.off, 0.5, 0.86]);
  }
  // u: 0 he is struck, 1 he lies. The chest follows the hips, the arms follow the chest, the head comes last
  function knFallPose(s, u, F) {
    const L = s.lines, w = knStep(0, 0.12, u) * knStep(1, 0.86, u);
    L.hips(u, F, 0), L.back(u - 0.012 * w, F, 6), L.head(u - 0.035 * w, F, 9), L.feet(u, F, 12), L.arms(u - 0.022 * w, F, 22);
    for (const k of [25, 32]) { const l = Math.hypot(F[k], F[k + 1], F[k + 2]) || 1; F[k] /= l, F[k + 1] /= l, F[k + 2] /= l; }
    for (let k = 36; k < knN; k++) F[k] = 0;
    // A small shudder as the ground stops him
    const j = u - s.last; if (j > 0) F[1] += 2.2 * Math.exp(-22 * j) * Math.sin(48 * j);
  }
  // Before the pose (knHeed, 04z-troops.js): what has happened to him, and who strikes at him
  function knFeels(d, g, actor, game) {
    const now = knNow.value, i = (d.who = g.id) & 4095, H = knHurts, W = knThreats, m = actor.userData.motion, c = d.cosA, s = d.sinA;
    if (H.id[i] === g.id && H.t[i] > (d.hurtAt ?? -1)) { d.hurtAt = H.t[i]; d.hurtX = H.x[i] * c - H.z[i] * s, d.hurtZ = H.x[i] * s + H.z[i] * c, d.hurtF = H.f[i]; if (now - H.t[i] < 0.4) { knJolt(d, d.hurtX, d.hurtZ, d.hurtF * (d.met > 0.6 ? 0.55 : 1)); if (d.met > 0.6 && d.offItem) d.jolt[27] -= 70 * d.hurtF; } /* (the shield is knocked back) */ }
    if (g.recoil && g.recoil !== d.recoilAt) d.recoilAt = g.recoil, now - g.recoil < 0.3 && knJolt(d, 0, -1, 1.1);
    const w = g.swing;
    // (where he stands in this picture, for those who strike at him, and the man he strikes at himself: knMeets, 04yz-act.js. He stays "his" till the next blow)
    const p = actor.position; d.atX = p.x, d.atY = p.y, d.atZ = p.z, knFolk[i] = d;
    if (w && !w.spent && w.to != null && m?.attack != null) { const j = w.to & 4095, e = knFolk[j]; W.id[j] = w.to, W.t[j] = now, W.b[j] = m.attack, W.by[j] = d, d.his = e !== null && e.who === w.to ? e : null; }
    d.threat = W.id[i] === g.id && now - W.t[i] < 0.12 && now >= W.t[i] ? W.b[i] : -1;
  }
