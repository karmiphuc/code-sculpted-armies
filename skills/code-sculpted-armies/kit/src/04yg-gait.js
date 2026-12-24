  // ===== How a man walks, jogs and runs =====
  // Real people lead: the bend of hip, knee and ankle through one stride (gait laboratories, Winter 1991, Novacheck 1998) is written
  // down below. When the page loads, tables are made from it for every speed: where the ankle is, how the sole tips, how high the
  // pelvis rides. The pelvis hangs from the leg that carries it, so a walker is highest over the standing leg and lowest when both feet
  // are down, and a runner sinks into his knee and flies. knMove (04yz-act.js) only looks up, and locks the standing foot to the ground.
  // A stride begins when the left heel lands; the right foot is half a stride later. Lengths in cm of the man of 178, speeds in tiles a second.
  // The sole rolls over the ball of the foot, then over the toes (tip > 0), or over the heel. How the ankle travels meanwhile:
  function knRollP(a) { const q = a < 0.25 ? 0 : a > 0.8 ? 1 : (a - 0.25) / 0.55; return 17 + 5 * q * q * (3 - 2 * q); }
  var knAnkle = knJoint[13][1], knRollY = (a) => a > 0 ? knRollP(a) * Math.sin(a) - knAnkle * (1 - Math.cos(a)) : -6.6 * Math.sin(a) - knAnkle * (1 - Math.cos(a)), knRollZ = (a) => a > 0 ? knRollP(a) * (1 - Math.cos(a)) + knAnkle * Math.sin(a) : knAnkle * Math.sin(a) - 6.6 * (1 - Math.cos(a));
  var knLeg1 = Math.hypot(...[0, 1, 2].map((c) => knJoint[11][c] - knJoint[12][c])), knLeg2 = Math.hypot(...[0, 1, 2].map((c) => knJoint[12][c] - knJoint[13][c]));
  // How long a leg is, hip to ankle, with the knee bent by k
  var knLegLong = (k) => Math.sqrt(knLeg1 * knLeg1 + knLeg2 * knLeg2 + 2 * knLeg1 * knLeg2 * Math.cos(k));
  var knWalkTo = 1.42, knJogFrom = 1.54; // the walk ends and the jog begins between these two speeds, as each man (or company) comes from below or above. Men in heavy armour or with a long pole walk on for longer (gaPlod)
  var knPaces = [{ from: 0.2, to: 1.8 }, { from: 1.2, to: 3.4 }], knPaceStep = 0.1, knPhases = 98;
  {
    const deg = Math.PI / 180, hipY = knJoint[11][1] - knJoint[0][1], high = knJoint[0][1];
    // A smooth line through points [at, value], with a given slope at either end
    const line = (K, m0 = 0, m1 = 0) => {
      const n = K.length, m = K.map((k, i) => { if (!i) return m0; if (i === n - 1) return m1; const a = (k[1] - K[i - 1][1]) / (k[0] - K[i - 1][0]), b = (K[i + 1][1] - k[1]) / (K[i + 1][0] - k[0]), u = k[0] - K[i - 1][0], w = K[i + 1][0] - k[0]; return a * b <= 0 ? 0 : 3 * (u + w) / ((2 * w + u) / a + (w + 2 * u) / b); });
      return (x) => { let i = 0; while (i < n - 2 && x > K[i + 1][0]) i++; const [a, p] = K[i], [b, q] = K[i + 1], h = b - a, t = Math.max(0, Math.min(1, (x - a) / h)), t2 = t * t, t3 = t2 * t; return p * (2 * t3 - 3 * t2 + 1) + q * (3 * t2 - 2 * t3) + h * (m[i] * (t3 - 2 * t2 + t) + m[i + 1] * (t3 - t2)); };
    };
    // One gait at one speed. Returns the length of the stride, the share of it that a foot is down, and the curves at every phase.
    const make = (jog, v) => {
      const ms = v * 1.5, q = {};
      let S, u, tip, K, swing, mid, land, leave, haste = 0;
      if (!jog) {
        const a = knStep(0.3, 1.5, ms); // how much of a full stride this is
        haste = knStep(2.0, 2.8, ms); // (a walk that is almost a run: he sinks a little into his knees to reach further)
        S = 145 * Math.pow(ms / 1.3, 0.52), u = 0.65 - 0.05 * knStep(0.4, 1.7, ms) - 0.02 * knStep(1.7, 2.3, ms) - 0.035 * haste;
        const t0 = -0.33 * a, t1 = 0.35 + 0.72 * a, on = Math.min(1, (u - 0.3) / 0.285), at = (p) => p > 0.3 && p < u ? 0.3 + (p - 0.3) * on : p; // (the push-off keeps its shape when the foot leaves sooner)
        tip = line([[0, t0], [0.045, t0 * 0.38], [0.09, 0], [0.31, 0], [0.38, t1 * 0.08], [0.44, t1 * 0.24], [0.5, t1 * 0.52], [0.555, t1 * 0.82], [u, t1]].map(([p, k]) => [at(p), k]), -t0 * 19, 1.1); // (the sole slaps down fastest right after the heel has touched)
        K = line([[0, 14], [0.05, 12 + 5 * a], [0.12, 12 + 9 * a], [0.20, 11 + 4 * a + 4 * haste], [0.30, 8 + 8 * haste], [0.40, 8 + 8 * haste], [0.46, 11 + 7 * haste], [0.5, 15 + 5 * haste], [0.55, 22], [u, 27 + 8 * a]].map(([p, k]) => [at(p), k * deg]), 60 * deg, 330 * deg);
        swing = { knee: (k0, k1, m, a0, a1) => line([[0, k0], [0.12, knMix(k0, m, 0.55)], [0.29, m], [0.48, m * 0.78], [0.67, m * 0.42], [0.85, 14 * deg], [1, k1]], a0, a1 * 0.7), most: (40 + 24 * a) * deg, thigh: (h0, h1, a0, a1) => { const o = h1 + 6 * deg * a - h0; return line([[0, h0], [0.20, h0 + o * 0.42], [0.46, h0 + o * 0.86], [0.82, h0 + o], [1, h1]], a0, a1 * 0.9); }, foot: (t, sole) => line([[0, sole], [0.12, sole * 0.66], [0.32, -0.08], [0.5, -0.19], [0.68, -0.16], [0.86, -0.05], [1, 0]]) };
      } else {
        const r = knStep(2.1, 4.3, ms), r3 = knStep(1.8, 3.0, ms);
        S = 60 * 2 * ms * 101.7 / (150 + 10 * (ms - 2.3)), u = 0.43 - 0.05 * r3 - 0.07 * knStep(2.8, 4.4, ms);
        const t0 = -0.16 - 0.04 * r, t1 = 0.86 + 0.16 * r; mid = (43 + 4 * r) * deg, land = 20 * deg, leave = 20 * deg, K = line([[0, land], [0.44 * u, mid], [0.62 * u, mid - 6 * deg], [0.84 * u, leave + 5 * deg], [0.94 * u, leave + 1 * deg], [u, leave + 4 * deg]], 0, 220 * deg);
        tip = line([[0, t0], [0.10 * u, t0 * 0.4], [0.24 * u, 0], [0.46 * u, 0.0], [0.60 * u, t1 * 0.15], [0.74 * u, t1 * 0.42], [0.88 * u, t1 * 0.76], [u, t1]], -t0 * 22, 2.0);
        swing = { knee: (k0, k1, m, a0, a1) => line([[0, k0], [0.10, knMix(k0, m, 0.30)], [0.26, knMix(k0, m, 0.76)], [0.41, m], [0.58, m * 0.86], [0.73, m * 0.48], [0.83, knMix(k1 - 5 * deg, m * 0.48, 0.22)], [0.90, k1 - 5 * deg], [1, k1]], a0, a1 * 0.95), most: (64 + 40 * knStep(2.3, 4.0, ms)) * deg, thigh: (h0, h1, a0, a1) => { const o = h1 + (3 + 9 * r) * deg - h0; return line([[0, h0], [0.08, h0 - 1.5 * deg], [0.26, h0 + o * 0.28], [0.46, h0 + o * 0.70], [0.64, h0 + o * 0.95], [0.77, h0 + o], [1, h1]], a0, a1 * 0.9); }, foot: (t, sole) => line([[0, sole], [0.15, sole * 0.9], [0.45, 0.08], [0.62, -0.13], [0.8, -0.12], [1, 0]]) };
      }
      // The pelvis turns and tips (knStride), so the joint of the leg goes to and fro and up and down in it
      const own = jog ? 1 : knStep(0.1, 1.2, ms), jz = (p) => own * 0.72 * Math.cos(p * knTau) - 0.07, jy = (p) => own * 0.52 * Math.sin((p + 0.06) * knTau);
      // Hip above a standing ankle whose knee is bent by k, and the knee of a leg whose ankle is there. c: how far before him the foot was set down, in strides
      const at = (p, c) => { const t = tip(p); return [S * (c - p) + knRollZ(t), knAnkle + knRollY(t), t]; }, over = (p, c, k) => { const [z, y] = at(p, c), l = knLegLong(k); return y - jy(p) + Math.sqrt(Math.max(400, l * l - (z - jz(p)) ** 2 - 16)); };
      const bend = (y, z) => { const d = Math.min(knLeg1 + knLeg2 - 0.02, Math.hypot(y, z, 4)), k = Math.acos(Math.max(-1, Math.min(1, (d * d - knLeg1 * knLeg1 - knLeg2 * knLeg2) / (2 * knLeg1 * knLeg2)))); return [Math.atan2(z, y) + Math.atan2(knLeg2 * Math.sin(k), knLeg1 + knLeg2 * Math.cos(k)), k]; };
      const H = new Float64Array(240), n = H.length; let c = u / 2, lo = 0.02, hi = u;
      if (!jog) {
        // A walker vaults over his standing leg, which is all but straight in the middle of the step. How far before him he sets the other one down follows from the depth of the wave
        const deep = (0.8 + 1.0 * knStep(0.3, 1.5, ms)) * knStep(-0.2, 0.9, ms), wave = (p) => deep * (1 - Math.cos((p - 0.25) * 4 * Math.PI)); let top = 0;
        for (let i = 0; i < 40; i++) { c = (lo + hi) / 2, top = 1e9; for (let p = 0.14; p < 0.31; p += 0.02) top = Math.min(top, over(p, c, (8 + 8 * haste) * deg) + wave(p)); top - wave(0) < over(0, c, K(0)) ? lo = c : hi = c; }
        for (let i = 0; i < n; i++) H[i] = top - wave(i / n * 0.5);
      } else {
        // A runner is a weight that is thrown up and caught again: the push of the leg against his weight gives the bounce, however fast he goes
        const half = S / v / 152.7 / 2, dt = half / n, push = (i) => { const s = (i + 0.5) / n * 0.5 / u; return s < 1 ? Math.sin(Math.PI * Math.pow(s, 0.92)) : 0; }; let all = 0, y = 0, w = 0, mean = 0;
        for (let i = 0; i < n; i++) all += push(i);
        for (let round = 0; round < 2; round++) { y = 0, w = round ? -mean : 0, mean = 0; for (let i = 0; i < n; i++) H[i] = y, mean += w / n, w += (push(i) * n / all - 1) * 981 / 1.017 * dt, y += w * dt; }
        // How deep, how high and how far before him the foot lands: from the knee he lands on, the one that carries him and the one that pushes off
        const low = Math.round(0.44 * u * 2 * n), end = Math.min(n - 1, Math.round(u * 2 * n)), B = Float64Array.from(H); let lift = 0, deep = 1;
        for (let i = 0; i < 40; i++) { c = (lo + hi) / 2; const a = over(0, c, land), b = over(low / n * 0.5, c, mid); deep = (a - b) / (B[0] - B[low]), lift = b - B[low] * deep; lift + B[end] * deep < over(u, c, leave) ? hi = c : lo = c; }
        for (let i = 0; i < n; i++) H[i] = lift + B[i] * deep;
      }
      const hip = (p) => { const x = ((p * 2) % 1 + 1) % 1 * n, i = Math.floor(x) % n, f = x - Math.floor(x); return H[i] + (H[(i + 1) % n] - H[i]) * f; };
      // The heel comes up just so far that the knee keeps to its line: the sole gives what is too much between the hip and the ground
      const V = new Float64Array(65), from = jog ? 0.44 * u : 0.30;
      for (let i = 0; i < 65; i++) {
        const p = u * i / 64; V[i] = tip(p); if (p < from) continue;
        const far = (t) => { const z = S * (c - p) + knRollZ(t) - jz(p); return Math.hypot(hip(p) + jy(p) - knAnkle - knRollY(t), z, 4) - knLegLong(K(p)); }; let a = 0, b = 1.25; if (far(0) > 0) for (let n = 0; n < 24; n++) { const m = (a + b) / 2; far(m) > 0 ? a = m : b = m; } V[i] = a;
      }
      tip = (p) => { const x = Math.max(0, Math.min(63.999, p / u * 64)), i = x | 0; return V[i] + (V[i + 1] - V[i]) * (x - i); };
      const foot = (p) => at(p, c), off = foot(u), on = foot(0), stand = (p, f) => bend(hip(p) + jy(p) - f[1], f[0] - jz(p)), [h0, k0] = stand(u, off), [h1, k1] = stand(0, on);
      // The leg leaves the ground as fast as it stood on it, and swings back to meet it: the foot has most of the speed of the ground when it lands
      const pull = (p, e) => { const f = foot(p + e), g = stand(p + e, f), q = (1 - u) / e; return p ? [(g[0] - h0) * q, (g[1] - k0) * q] : [(g[0] - h1) * q, (g[1] - k1) * q]; }, m0 = pull(u, -0.012), m1 = pull(0, 0.012);
      // (its corners rounded off: the ends keep their place)
      const even = (f) => { let A = Float64Array.from({ length: 65 }, (_, i) => f(i / 64)); for (let n = 0; n < 14; n++) A = A.map((v, i) => i && i < 64 ? v + (A[i - 1] - 2 * v + A[i + 1]) / 4 * Math.min(1, i / 9, (64 - i) / 6) : v); return (x) => { const q = Math.max(0, Math.min(63.999, x * 64)), i = q | 0; return A[i] + (A[i + 1] - A[i]) * (q - i); }; };
      const thigh = swing.thigh(h0, h1, m0[0], m1[0]), knee = even(swing.knee(k0, k1, Math.max(swing.most, k0 + 0.1), m0[1], m1[1])), sole0 = off[2] + (h0 - k0), sole1 = on[2] + (h1 - k1), sole = swing.foot(0, sole0);
      const fly = (p) => { const s = (p - u) / (1 - u), h = thigh(s), k = knee(s), w = h - k, t = -w + sole(s) + sole1 * knStep(0.55, 1, s); let y = hip(p) + jy(p) - knLeg1 * Math.cos(h) - knLeg2 * Math.cos(w); const z = jz(p) + knLeg1 * Math.sin(h) + knLeg2 * Math.sin(w), low = y - knAnkle - knRollY(t), need = jog ? 1.9 * Math.sin(Math.PI * s) ** 2 : (2.2 + 1.5 * haste) * Math.sin(Math.PI * s) ** 1.1; y += (need - low + Math.sqrt((need - low) ** 2 + (jog ? 80 : 22) * Math.sin(Math.PI * s) ** 4)) / 2; return [z, y, t]; };
      // Stance and swing have a scale of their own (49 rows each), so that two speeds, and a walk and a jog, blend foot down with foot down
      const T = new Float32Array(knPhases * 4);
      for (let i = 0; i < knPhases; i++) { const down = i <= 48, p = down ? u * i / 48 : u + (1 - u) * (i - 49) / 48, f = down ? foot(p) : fly(p); T[i * 4] = down ? S * (c - p) : f[0] - knRollZ(f[2]), T[i * 4 + 1] = f[1] - knRollY(f[2]) - knAnkle, T[i * 4 + 2] = f[2], T[i * 4 + 3] = hip(p) - hipY - high; }
      return { S, u, c, T, foot, fly, hip, bend };
    };
    for (const [jog, g] of knPaces.entries()) {
      g.rows = Math.round((g.to - g.from) / knPaceStep) + 1, g.T = new Float32Array(g.rows * knPhases * 4), g.S = new Float32Array(g.rows), g.u = new Float32Array(g.rows), g.c = new Float32Array(g.rows), g.make = (v) => make(jog, v);
      for (let i = 0; i < g.rows; i++) { const m = make(jog, g.from + i * knPaceStep); g.T.set(m.T, i * knPhases * 4), g.S[i] = m.S, g.u[i] = m.u, g.c[i] = m.c; }
    }
  }

  // ----- Reading the tables -----
  // For both feet of a man at this moment. knPaceOut: [how far before him, height of the ankle over what the sole gives, tip of the sole,
  // height of the pelvis], left, then right. knDown: the share of the stride a foot stands. v: his speed over his size
  var knPaceOut = new Float32Array(8), knDown = 0.6;
  function knPaceSize(j, v) { const g = knPaces[j], x = knClamp((v - g.from) / knPaceStep, 0, g.rows - 1.001), i = x | 0; return g.S[i] + (g.S[i + 1] - g.S[i]) * (x - i); }
  // How far before him the foot is in the moment it leaves the ground, at the speed that was read last
  function knPaceLeft(jog) { let z = 0; for (let j = 0; j < 2; j++) { const g = knPaces[j], x = knClamp((knPaceV - g.from) / knPaceStep, 0, g.rows - 1.001), i = x | 0, a = (i * knPhases + 48) * 4; z += (j ? jog : 1 - jog) * (g.T[a] + (g.T[a + knPhases * 4] - g.T[a]) * (x - i)); } return z; }
  var knPaceV = 0;
  function knPaceRead(v, jog, phase) {
    const O = knPaceOut, R = knPhases * 4, one = jog < 0.0005 ? 0 : jog > 0.9995 ? 1 : -1, W = knPaces[0], J = knPaces[1]; // (one: a walk or a jog, and nothing between them)
    const x0 = knClamp((v - W.from) / knPaceStep, 0, W.rows - 1.001), i0 = x0 | 0, t0 = x0 - i0, x1 = knClamp((v - J.from) / knPaceStep, 0, J.rows - 1.001), i1 = x1 | 0, t1 = x1 - i1, w1 = one < 0 ? jog : one;
    const u = knDown = (1 - w1) * (W.u[i0] + (W.u[i0 + 1] - W.u[i0]) * t0) + w1 * (J.u[i1] + (J.u[i1 + 1] - J.u[i1]) * t1); knPaceV = v;
    let high = 0;
    for (let f = 0; f < 8; f += 4) {
      let p = phase + f * 0.125; p -= Math.floor(p);
      const s = p < u ? p / u * 48 : 49 + (p - u) / (1 - u) * 48, n = s | 0, q = s - n; let z = 0, y = 0, k = 0;
      for (let j = one < 0 ? 0 : one; j < 2; j++) {
        const T = j ? J.T : W.T, t = j ? t1 : t0, w = j ? w1 : 1 - w1, a = (j ? i1 : i0) * R + n * 4, b = a + R, C = w * t, A = w - C, B = A * q, D = C * q, E = A - B, G = C - D;
        z += T[a] * E + T[a + 4] * B + T[b] * G + T[b + 4] * D, y += T[a + 1] * E + T[a + 5] * B + T[b + 1] * G + T[b + 5] * D, k += T[a + 2] * E + T[a + 6] * B + T[b + 2] * G + T[b + 6] * D, high += T[a + 3] * E + T[a + 7] * B + T[b + 3] * G + T[b + 7] * D;
        if (one === 0) break;
      }
      O[f] = z, O[f + 1] = y, O[f + 2] = k;
    }
    O[3] = high * 0.5;
  }

  // What a man remembers of his gait stands together in one small record, d.tread, so that 600 men cost no more memory traffic than they must.
  // 0 to 23: his feet (see knTread). Heft: the speed his weight has. Jogs, Jog: does he jog, and how far he is on the way there. Going, Go1, Go: on his way, and how
  // far. Way, Ahead: which way he goes. Cos, Sin, Wheel: the way he faced, how fast he turns. Stay: how long a foot will stand. Lag: how far his hips are behind. Tall: how
  // high the pelvis was. Toe: how much longer than a foot his shoes are. Heavy: armour and arms, 0 to 1. Lean, Lie: springs, start and stop, and turns.
  // Plod: how much faster than others he goes before he falls into a jog. Cloth: his skirt hangs below the knee and holds his heel down when he runs (0 to 1).
  // Own: swing of the arms, of the hips, how he leans, how far the toes point out, height of the step, how late the arms are
  const gaHeft = 24, gaJogs = 25, gaJog = 26, gaGoing = 27, gaGo1 = 28, gaGo = 29, gaWay = 30, gaAhead = 31, gaCos = 32, gaSin = 33, gaStay = 34, gaWheel = 35, gaLag = 36, gaTall = 37, gaToe = 38, gaHeavy = 39, gaLean = 40, gaLie = 42, gaOwn = 44, gaPlod = 50, gaCloth = 51, gaGoal = 52 /* and three more: where each foot was sent */, gaHaste = 56 /* how long a single step takes, 1: as on guard */, gaReel = 57 /* he gives ground (knReel): since when, how far to his left and forward, which foot goes first, when he may again */, gaStop = 62 /* he brakes: how long still, and how far before him the foot goes that takes it up (below zero the right one) */;

  // ----- Building blocks for whoever moves a man -----
  // A weight on a spring: s[i] its place, s[i + 1] its speed. hz: how fast it would swing, damp: 1 comes to rest without passing the goal, 0.4 swings over it
  function knSpring(s, i, goal, hz, damp, dt) {
    if (goal === 0 && s[i] === 0 && s[i + 1] === 0) return 0;
    const w = hz * 6.2831853, n = dt * w > 0.6 ? 2 : 1, h = dt / n;
    for (let r = 0; r < n; r++) s[i + 1] += ((goal - s[i]) * w * w - 2 * damp * w * s[i + 1]) * h / (1 + 2 * damp * w * h), s[i] += s[i + 1] * h;
    if (goal === 0 && s[i] < 1e-5 && s[i] > -1e-5 && s[i + 1] < 1e-4 && s[i + 1] > -1e-4) s[i] = s[i + 1] = 0; // (he has come to rest)
    return s[i];
  }
  // How high the pelvis may ride (as F[1]) over each ankle: first knHips(F, R) with the turn R of the pelvis, then for the left (0) or right (1) leg
  // of length l between hip and ankle knHipOver(f, l). Lengths: knLegLong(bend of the knee)
  var knHipAt = new Float64Array(4), knHipX = new Float64Array(4);
  function knHips(F, R) {
    const b = knJoint[11][1] - knJoint[0][1], y = R[4] * b + knJoint[0][1], A = knHipAt, X = knHipX;
    for (let f = 0, i = 12, a = knJoint[11][0]; f < 4; f += 2, i = 17, a = -a) { const x = F[i] - F[0] - R[0] * a - R[3] * b, z = F[i + 2] - F[2] - R[2] * a - R[5] * b; A[f] = F[i + 1] - R[1] * a - y, A[f + 1] = x * x + z * z, X[f] = x, X[f + 1] = z; }
  }
  var knHipOver = (f, l) => { const q = l * l - knHipAt[f * 2 + 1]; return knHipAt[f * 2] + (q > 100 ? Math.sqrt(q) : 10); };
  // The lower of two heights, without a corner where they cross
  var knLower = (a, b, soft = 0.05) => { const h = (a - b) * 0.5; return (a + b) * 0.5 - Math.sqrt(h * h + soft); };
  var knLegMost = knLegLong(0.05), knLegStood = knLegLong(0.065), knLegLoose = knLegLong(0.16), knLegGuard = knLegLong(0.38);
  // An arm swings round its shoulder, forward for a > 0. i: 22 right fist, 29 left. e: the way of what it holds turns along by this much
  function knSwingArm(F, i, a, e) {
    const s = a * (1 - a * a * 0.1666), c = 1 - a * a * 0.5, y = F[i + 1] - 142.4, z = F[i + 2] + 1;
    F[i + 1] = 142.4 + y * c + z * s, F[i + 2] = -1 + z * c - y * s;
    if (e) { const o = i + 3, t = a * e, y = F[o + 1], z = F[o + 2]; F[o + 1] = y + z * t - y * t * t * 0.5, F[o + 2] = z - y * t - z * t * t * 0.5; }
  }

  // ----- The body above the stride -----
  // How each trade carries its load: swing of the right arm and of the left (1 a free arm), which hands are free, how much the chest turns
  var knBurden = { one: [1.05, 0.45, 0, 0, 1.5], baton: [1.0, 0.45, 0, 0, 1.45], dual: [1.0, 0.9, 0, 0, 1.4], two: [0.16, 1, 0, 1, 1.15], pole: [0.18, 1, 0, 1, 1.15], pike: [0.08, 0.9, 0, 1, 0.8], spear: [0.22, 0.45, 0, 0, 1.45], bow: [1, 0.45, 1, 0, 1.15], xbow: [0.28, 0.9, 0, 1, 1], gun: [0.10, 0.9, 0, 1, 0.9], sling: [0.95, 0.45, 0, 0, 1.35], falcon: [0.9, 0.08, 1, 0, 0.8], throw: [0.9, 0.45, 0, 0, 1.4], banner: [0.08, 0.9, 0, 1, 0.8], staff: [0.22, 0.9, 0, 1, 0.8], tool: [0.12, 1, 0, 1, 1], push: [0, 0, 0, 0, 0.3] };
  // go: how much he is on his way (0 stands), v: speed over size, war: weapons up, s1 and c1: sine and cosine of the stride. Reads knPaceOut, so knPaceRead comes first.
  function knStride(d, F, go, v, war, s1, c1) {
    const c2 = 2 * c1 * c1 - 1, s2 = 2 * s1 * c1, W = d.tread, j = W[gaJog], L = d.load, r = j * knStep(1.9, 3, v), A = go * knStep(0.1, 1.1, v), both = F[36], arm = go * (1 - 0.7 * war) * (1 - both);
    // The pelvis goes over the leg that carries, drops on the side of the leg that swings and turns with it; the chest turns against it
    const roll = A * W[gaOwn + 1] * (0.066 + 0.006 * j) * (0.94 * s1 + 0.34 * c1), yaw = A * W[gaOwn + 1] * (0.085 + 0.012 * j) * (0.995 * c1 + 0.1 * s1), twist = A * L[4] * W[gaOwn] * (0.095 + 0.055 * j) * (1 - 0.4 * both) * (0.955 * c1 + 0.296 * s1), lean = go * (0.015 + 0.02 * v + j * (0.015 + 0.085 * r) + W[gaOwn + 2]);
    F[0] += A * W[gaOwn + 1] * (1.9 - 0.9 * j) * (0.99 * s1 - 0.12 * c1), F[5] += roll, F[4] -= yaw, F[7] += twist + yaw, F[8] -= roll * 1.25;
    F[3] += lean * 0.35 + go * 0.02, F[6] += lean * 0.65 + A * (0.012 + 0.02 * j + 0.01 * W[gaHeavy]) * (0.45 * c2 + 0.89 * s2), F[9] += A * (0.008 + 0.012 * j) * (0.89 * s2 - 0.45 * c2);
    F[1] += (knPaceOut[3] - (0.5 + 0.6 * j) * W[gaHeavy] - 2.5 * war - F[1]) * go, F[2] -= F[2] * go * 0.8;
    // The arms swing against the legs from the shoulder, a little late. A hand that has nothing to hold does not hang open beside the weapon (the owner): in a walk it stays
    // where it is, at the belt or the breast, in a run it is a fist before the ribs and swings little
    const l = 0.3 + W[gaOwn + 5], cl = Math.cos(l), sl = Math.sin(l), a = c1 * cl + s1 * sl, late = c1 * 0.52 + s1 * 0.85 /* (a shield is heavy: it comes a tenth of a second after the arm) */, amp = (0.25 + 0.13 * j + 0.10 * r) * W[gaOwn] * knStep(0.1, 1.1, v), jolt = A * (0.5 + 0.9 * j) * (0.31 * c2 + 0.95 * s2);
    for (let i = 22, k = -1; i < 30; i += 7, k = 1) {
      const n = k < 0 ? 0 : 1, free = L[2 + n] || n && !d.offItem && !d.bow && L[1] < 0.5 ? 1 : 0, w = arm * free * j;
      if (w > 0.01) F[i] += (k * 18.5 - F[i]) * w, F[i + 1] += (109 - F[i + 1]) * w, F[i + 2] += (26 - F[i + 2]) * w, F[41 - n] -= 0.45 * w; // (elbow by the ribs)
      const u = k < 0 ? a : n && d.offItem ? -late : -a, g = arm * (free ? 0.08 + 0.32 * j : L[n]); knSwingArm(F, i, g * amp * u + arm * (free ? -0.04 * j : n || both ? 0 : 0.10), n ? 0 : 0.5), F[i + 1] += jolt;
      if (!free && g > 0.3) { const e = 1 - 0.085 * g * u; F[i + 1] = 142.4 + (F[i + 1] - 142.4) * e, F[i + 2] = -1 + (F[i + 2] + 1) * e; } // (the elbow opens when the arm goes back and bends when it comes forward)
    }
  }

  // ----- Feet -----
  // d.tread holds all that a man remembers of his gait: twelve numbers for each foot, then the ones that are named here.
  // Twelve for each foot: place and turn on the ground (as the man sees them, 0 to 2), what it does (3: -1 carries him, 0 to 1 a
  // single step, 2 swings in a stride), how far it was from its goal when it lifted (4 to 6), 7 when or how far, height and tip of the sole (8, 9), and what they were when it lifted (10, 11).
  // A foot that carries stays where it stands, whatever the pose or the stride ask for. go: he is on his way.
  var knAcross = (t, far) => t * t * (far < 14 ? t * (10 - t * (15 - 6 * t)) : 3 - 2 * t); // how far a step has come: in a small one the foot goes up first and then across
  function knTread(d, F, go, dt, moved) {
    const s = d.tread, O = knPaceOut, live = dt >= 0 && d.tread2 === 1, way = s[gaWay], ahead = s[gaAhead], lead = s[gaWheel] * s[gaStay]; // in a turn a foot is set down where it will be right when the body is over it
    if (live) { if (d.slip) knKeepFeet(d); else if (moved) { const z = moved / (d.cm * d.big * d.wide); s[1] -= z, s[13] -= z; } }
    let over = 0;
    for (let f = 0; f < 2; f++) {
      const i = f ? 17 : 12, o = f * 12, k = f ? -1 : 1; let lift = 0, tip = 0;
      if (go) {
        let p = d.phase + f * 0.5; p -= Math.floor(p);
        const z0 = O[f * 4], x = k * knTrack(s[gaJog]) + z0 * way - 9 * lead, z = z0 * ahead, y = k * s[gaOwn + 3] + 0.5 * lead;
        lift = O[f * 4 + 1], tip = O[f * 4 + 2];
        if (s[gaToe] && tip > 0) lift += s[gaToe] * Math.sin(tip) * Math.min(1, tip * 3) * (p < knDown ? knStep(0.35, 0.95, tip) : Math.max(knStep(0.35, 0.95, tip), knStep(0, 0.3, (p - knDown) / (1 - knDown)))); // (and he rolls over a longer sole)
        if (!live) s[o] = x, s[o + 1] = z, s[o + 2] = y, s[o + 3] = p < knDown ? -1 : 2, s[o + 4] = s[o + 5] = s[o + 6] = s[o + 7] = 0;
        else if (p < knDown) {
          if (s[o + 3] === 2 && p < 0.12) s[o] = x, s[o + 1] = z, s[o + 2] = y; // (he landed between two pictures: the foot is where it came down, not where it was a picture ago)
          if (tip < 0 && tip < s[o + 9]) tip = Math.min(0, s[o + 9]); // (only a foot that has just landed is on its heel)
          if (s[o + 3] === 2) s[o + 10] = 0; else if (s[o + 3] >= 0) s[o + 10] = s[o + 8]; // (he set off in the middle of a small step: the foot comes down, it does not drop)
          if (s[o + 10] > 0) s[o + 10] = s[o + 10] < 0.05 ? 0 : s[o + 10] * Math.exp(-dt * 40), lift += s[o + 10];
          if (d.last - d.setOff < 0.8 && p > 0.03) { const e = (z - s[o + 1]) * ahead * d.cm * d.big * d.wide / d.step; if (e > 0.01) d.phase += Math.min(0.3 * moved / d.step, 0.25 * e); } // (his first step is not a full one: the foot lifts when it is as far behind him as in any other)
          s[o + 3] = -1; // too far away for his leg: the foot has to come along
          const dx = s[o] - x, dz = s[o + 1] - z; dx > 24 ? s[o] = x + 24 : dx < -24 && (s[o] = x - 24), dz > 24 ? s[o + 1] = z + 24 : dz < -24 && (s[o + 1] = z - 24);
        } else {
          const q = (p - knDown) / (1 - knDown); if (s[gaCloth] && lift > 8) { const u = lift - 8; lift -= s[gaCloth] * 0.75 * u * u / (u + 9); }
          if (s[o + 3] !== 2) { const now = p - knDown < moved / d.step * 1.5, on = s[o + 3] < 0 && now ? z0 - knPaceLeft(s[gaJog]) + Math.min(p - knDown, moved / d.step) * d.step / (d.cm * d.big * d.wide) : 0; /* (he lifted it between two pictures) */ s[o + 3] = 2, s[o + 4] = s[o] - x + on * way, s[o + 5] = s[o + 1] - z + on * ahead, s[o + 6] = s[o + 2] - y, s[o + 7] = now ? 0 : Math.max(q, 0.001); if (!now && q < 0.3 && Math.abs(s[o + 5]) < 18 && Math.abs(s[o + 4]) < 18) { const r = 1 / (1 - q * q * (3 - 2 * q)); s[o + 4] *= r, s[o + 5] *= r, s[o + 6] *= r, s[o + 7] = 0; } /* (he fell into a jog meanwhile, whose feet lift sooner) */ if (s[o + 7]) { const u = moved / (d.cm * d.big * d.wide); s[o + 4] = s[o] + u * way, s[o + 5] = s[o + 1] + u * ahead, s[o + 6] = s[o + 2], s[o + 10] = s[o + 8], s[o + 11] = s[o + 9]; } }
          const a = s[o + 7]; if (s[gaToe] && tip > 0) tip *= 1 - s[gaToe] * 0.05 * knStep(0, 0.45, q); // (long shoes have to clear the ground: he pulls up the toes)
          if (!a) { const r = 1 - q * q * (3 - 2 * q); s[o] = x + s[o + 4] * r, s[o + 1] = z + s[o + 5] * r, s[o + 2] = y + s[o + 6] * r; }
          else { // he sets off, and this foot was not behind him as in a full stride: it leaves the ground where it stands (4 to 6) and joins the way of the others
            const t = (q - a) / (1 - a), e = knStep(0, 0.85, t), h = knStep(0, 0.62, t), u = moved / (d.cm * d.big * d.wide); s[o + 4] -= u * way, s[o + 5] -= u * ahead;
            s[o] = knMix(s[o + 4], x, e), s[o + 1] = knMix(s[o + 5], z, e), s[o + 2] = knMix(s[o + 6], y, e), lift = lift * h + s[o + 10] * (1 - h), tip = tip * h + s[o + 11] * (1 - h);
          }
        }
        F[i + 1] = knAnkle, s[o + 8] = lift, s[o + 9] = tip, over += s[o] - x;
      } else {
        const brake = s[gaStop] > 0 && (f ? s[gaStop + 1] < 0 : s[gaStop + 1] > 0) ? Math.abs(s[gaStop + 1]) : 0, x = F[i], z = F[i + 2] + brake, y = F[i + 4];
        if (!live) s[o] = x, s[o + 1] = z, s[o + 2] = y, s[o + 3] = -1, s[o + 8] = s[o + 9] = 0;
        else {
          const dx = s[o] - x, dz = s[o + 1] - z, dy = s[o + 2] - y, far = Math.sqrt(dx * dx + dz * dz) + Math.abs(dy) * 9, other = s[(1 - f) * 12 + 3];
          // It lifts when it has a way to go and the other one stands, or when the way is long. One that was in the air when he stopped goes straight on
          if (s[o + 3] === 2 || s[o + 3] < 0 && far > 3 && (other < 0 || far > 26 && other > 0.8 && other <= 1)) s[o + 10] = s[o + 3] === 2 ? s[o + 8] : 0, s[o + 11] = s[o + 9], s[o + 3] = 0, s[o + 4] = dx, s[o + 5] = dz, s[o + 6] = dy, s[o + 7] = far;
          else if (s[o + 3] >= 0 && Math.abs(x - s[gaGoal + f * 2]) + Math.abs(z - s[gaGoal + f * 2 + 1]) > 2) { // sent somewhere else on the way: he goes there from where the foot is now
            s[o + 10] = s[o + 8], s[o + 11] = s[o + 9], s[o + 4] = dx, s[o + 5] = dz, s[o + 6] = dy, s[o + 7] = far, s[o + 3] = Math.min(0.12, s[o + 3]); const t = s[o + 3], q = 1 / (1 - knAcross(t, far)); s[o + 4] *= q, s[o + 5] *= q, s[o + 6] *= q;
          } else if (s[o + 3] > 0) s[o + 4] += s[gaGoal + f * 2] - x, s[o + 5] += s[gaGoal + f * 2 + 1] - z; // (the goal moves on a little: he follows it as far as he has come)
          s[gaGoal + f * 2] = x, s[gaGoal + f * 2 + 1] = z;
          if (s[o + 3] >= 0) {
            const far = Math.min(45, s[o + 7]), t = s[o + 3] = Math.min(1, s[o + 3] + dt / ((far < 14 ? 0.36 : 0.21 + 0.0042 * far) * (s[o + 10] > 3 ? 0.7 : 1) * s[gaHaste])), q = 1 - knAcross(t, s[o + 7]), h = 4 * t * (1 - t), a = far < 14 ? h * h : h * Math.sqrt(h); // (it comes down softly)
            s[o] = x + s[o + 4] * q, s[o + 1] = z + s[o + 5] * q, s[o + 2] = y + s[o + 6] * q;
            lift = s[o + 10] * q + a * (1.6 + 0.10 * far), tip = s[o + 11] * q + (s[o + 5] < 0 ? 0.012 : -0.006) * far * a * (1 - t), t >= 1 && (s[o + 3] = -1, s[o + 10] = 0); if (s[gaToe]) lift += 1.3 * s[gaToe] * Math.sin(Math.max(0, tip + F[i + 3])) * h * (2 - h);
          } else tip = s[o + 9] * Math.max(0, 1 - dt * (far > 12 ? 0 : 11)); // (a foot that is left behind waits on its ball)
        }
        s[o + 8] = lift, s[o + 9] = tip, tip += F[i + 3];
      }
      F[i] = s[o], F[i + 1] += lift, F[i + 2] = s[o + 1], F[i + 3] = tip, F[i + 4] = s[o + 2];
      if (tip > 0.0005 || tip < -0.0005) { const n = Math.sin(tip), c = 1 - Math.cos(tip), P = tip > 0 ? knRollP(tip) : -6.6, a = s[o + 2], z = P * c + knAnkle * n; F[i + 1] += P * n - knAnkle * c, F[i] += z * Math.sin(a), F[i + 2] += z * Math.cos(a); } // knRollY and knRollZ, along the foot
    }
    if (over > 1 || over < -1) F[0] += s[gaGo] * (0.6 - 0.2 * s[gaJog]) * knClamp(over > 0 ? over - 1 : over + 1, -16, 16); // (he comes from a stand with his feet apart: first his weight goes over the foot that carries him)
    d.tread2 = 1;
  }
  // A foot in the air stays within the reach of its leg, and the knee never snaps straight: near the end of its reach it comes along ever more slowly
  var knNear = knLegLong(0.32), knFar = knLegLong(0.13) - knNear;
  function knReach(F, f) {
    const i = f ? 17 : 12, A = knHipAt, y = A[f * 2] - F[1], q = Math.sqrt(A[f * 2 + 1] + y * y);
    if (q > knNear) { const e = 1 - (knNear + knFar * (1 - Math.exp((knNear - q) / knFar))) / q; F[i] -= knHipX[f * 2] * e, F[i + 1] -= y * e, F[i + 2] -= knHipX[f * 2 + 1] * e; }
  }
  // A foot that stands behind him gives with the heel when the leg runs out of length: it rolls over the ball, so the knee need not lock and the pelvis need not drop
  var knSpare = knLegLong(0.17);
  function knHeel(d, F, f) {
    const i = f ? 17 : 12, A = knHipAt, X = knHipX, a = f * 2, s = d.tread, o = f * 12 + 9, yaw = F[i + 4], sn = Math.sin(yaw), cs = Math.cos(yaw);
    if (X[a + 1] > -6) return;
    for (let n = 0; n < 3; n++) {
      const y = A[a] - F[1], q = Math.sqrt(A[a + 1] + y * y) - knSpare;
      if (q < 0.02) return;
      const t0 = F[i + 3], t = Math.min(1.15, Math.max(0, t0) + q / 25), z = knRollZ(t) - knRollZ(t0), h = knRollY(t) - knRollY(t0);
      F[i] += z * sn, F[i + 1] += h, F[i + 2] += z * cs, F[i + 3] = t, s[o] += t - t0, A[a] += h, X[a] += z * sn, X[a + 1] += z * cs, A[a + 1] = X[a] * X[a] + X[a + 1] * X[a + 1];
    }
  }
  var knLate = (p) => 4 * knStep(0.65, 1, (p - Math.floor(p)) / knDown);
  // How far beside the line of march a foot is set down
  var knTrack = (jog) => 6.2 - 1.4 * jog;
  // He stops: the foot in the air comes down before him on its heel, or the one that is in front already holds him; then the other one is drawn up, and at last he puts the
  // first one where he wants to stand. v: how fast he was
  function knBrake(d, v) {
    const s = d.tread, far = knClamp(10 * v, 0, 18); if (far < 8) return;
    const f = s[3] === 2 ? 0 : s[15] === 2 ? 1 : s[1] > s[13] ? 0 : 1; s[gaStop] = 0.60 + 0.3 * d.sway, s[gaStop + 1] = (f ? -1 : 1) * far;
  }
  // He sets off: the foot that is further behind lifts at once, the other one carries him and is as far through its step as it stands behind his hips
  function knSetOff(d, v) {
    const s = d.tread, O = knPaceOut, apart = s ? s[1] - s[13] : 1, right = Math.abs(apart) < 16 ? (knHash(d.seed * 13 + Math.floor(d.last * 1.7)) < 0.5 ? 0 : 0.5) : apart > 0 ? 0 : 0.5 /* (feet side by side: every man has his own idea) */; // which one stands: 0 left
    knPaceRead(v, s[gaJog], 0); const z = s ? s[right ? 13 : 1] : 0, p = knClamp((O[0] - z) / (d.step / (d.cm * d.big * d.wide)), 0, knDown * 0.7);
    d.phase = Math.floor(d.phase ?? 0) + 1 + p + right;
  }
