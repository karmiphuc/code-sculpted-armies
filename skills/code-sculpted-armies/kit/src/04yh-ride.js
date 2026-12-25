  // ===== Riding =====
  // All that moves with a mount: gaits, spine, legs, seat, the rider's legs and skirts, reins, cloth and the fall.
  // 04yz calls knRide before the man is solved, knMounted after it, knTopple when both fall.
  var knMv = Array.from({ length: 26 }, () => new Float32Array(3)), knMr = Array.from({ length: 11 }, () => new Float32Array(9));

  // Hundreds of horses move at once, so their small turns use short series (true to a thousandth up to 1.6) in place of
  // Math.sin, and knSoft(x) stands for 1 - exp(-x)
  function knTilt(M, p, y, r) {
    if (p > 1.6 || p < -1.6 || y > 1.6 || y < -1.6 || r > 1.6 || r < -1.6) return knEuler(M, p, y, r);
    const a = p * p, b = y * y, c = r * r;
    const sx = p * (1 - a * (0.1666666 - a * (0.0083333 - a * 0.000198))), cx = 1 - a * (0.5 - a * (0.0416666 - a * (0.0013888 - a * 0.0000248)));
    const sy = y * (1 - b * (0.1666666 - b * (0.0083333 - b * 0.000198))), cy = 1 - b * (0.5 - b * (0.0416666 - b * (0.0013888 - b * 0.0000248)));
    const sz = r * (1 - c * (0.1666666 - c * (0.0083333 - c * 0.000198))), cz = 1 - c * (0.5 - c * (0.0416666 - c * (0.0013888 - c * 0.0000248)));
    M[0] = cy * cz + sy * sx * sz, M[1] = cx * sz, M[2] = -sy * cz + cy * sx * sz, M[3] = -cy * sz + sy * sx * cz, M[4] = cx * cz, M[5] = sy * sz + cy * sx * cz, M[6] = sy * cx, M[7] = -sx, M[8] = cy * cx;
    return M;
  }
  // The cosine of a share of a full turn
  function knWave(x) { x -= Math.round(x); const y = (0.25 - (x < 0 ? -x : x)) * 6.2831853, a = y * y; return y * (1 - a * (0.1666666 - a * (0.0083333 - a * 0.000198))); }
  function knSoft(x) { return x > 1.5 ? 1 - Math.exp(-x) : x / (1 + x * (0.5 + x * 0.0833333)); }
  function knLen(x, y, z) { return Math.sqrt(x * x + y * y + z * z); }

  // ----- Gaits -----
  // The stride starts when the off hind foot lands. First the landings of near fore, off fore, near hind, off hind, then
  // the share of the stride a foot stands, how high fore and hind fetlocks rise, how far the hind feet reach under the body,
  // body lift and pitch twice in a stride, lift and pitch once in a stride, bend of the back, sinking, curl of the hooves.
  var knGaits = {
    walk: [0.73, 0.23, 0.50, 0, 0.62, 9, 5, 0, 1.1, 0.014, 0, 0, 0.01, 1, 0.55],
    trot: [0, 0.5, 0.5, 0, 0.43, 25, 15, 3, 3.4, 0.008, 0, 0, 0.02, 2.5, 0.9],
    canter: [0.58, 0.30, 0.30, 0, 0.36, 27, 15, 9, 0, 0, 4.4, 0.085, 0.09, 4, 1],
    gallop: [0.52, 0.38, 0.11, 0, 0.265, 36, 21, 12, 0, 0, 4.6, 0.070, 0.17, 6.5, 1.15],
    pace: [0.10, 0.60, 0.50, 0, 0.46, 20, 13, 2, 2.6, 0.006, 0, 0, 0.01, 2, 0.8],
    amble: [0.77, 0.27, 0.50, 0, 0.64, 12, 8, 0, 1.4, 0.010, 0, 0, 0, 1, 0.5],
  };
  // Legs of a mount: three lengths, the resting angle of the upper bone, the way from the toe to the fetlock
  for (const s of Object.values(knBeast)) {
    s.joint = s.joint.map((p) => Float32Array.from(p || [0, 0, 0])), s.seat = Float32Array.from(s.seat), s.rein && (s.rein = s.rein.map((p) => Array.isArray(p) ? Float32Array.from(p) : p));
    const J = s.joint, chain = [];
    s.limb = [knH.FL, knH.FR, knH.HL, knH.HR].map((bone, l) => {
      const i = bone - knBones1, [a, b, c, e] = [J[i], J[i + 1], J[i + 2], J[i + 3]], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), D = far(a, e), toe = [e[0], 0, s.toe[l >> 1][2]];
      chain.push([i, i + 1], [i + 1, i + 2], [i + 2, i + 3]);
      return { i, bone, a: far(a, b), b: far(b, c), c: far(c, e), D, turn: Math.acos(((b[0] - a[0]) * (e[0] - a[0]) + (b[1] - a[1]) * (e[1] - a[1]) + (b[2] - a[2]) * (e[2] - a[2])) / D / far(a, b)), side: l < 2 ? -1 : 1, toe, up: e[1], back: e[2] - toe[2], rest: e };
    });
    s.frame = knBind(J, chain), s.low = s.breed?.low ?? 1;
  }
  function knTo(o, p) { o[0] = p[0], o[1] = p[1], o[2] = p[2]; return o; }
  // One leg: S the joint in the body, T the fetlock (pulled in when out of reach), X the side of the body, tip and roll of the hoof
  function knLeg4(B, s, l, S, T, X0, H) {
    const L = s.limb[l], J = s.joint, d = knMv[20], X = knMv[21], e = knMv[22], E = knMv[23], Y = knMv[24], Z = knMv[25], i = L.i, n = knBones1;
    d[0] = T[0] - S[0], d[1] = T[1] - S[1], d[2] = T[2] - S[2];
    let D = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1e-3;
    const reach = (L.b + L.c) * 0.997, max = L.a + reach - 0.4;
    d[0] /= D, d[1] /= D, d[2] /= D;
    if (D > max) D = max, T[0] = S[0] + d[0] * D, T[1] = S[1] + d[1] * D, T[2] = S[2] + d[2] * D;
    let q = knDot(X0, d); X[0] = X0[0] - d[0] * q, X[1] = X0[1] - d[1] * q, X[2] = X0[2] - d[2] * q, knUnit(X), knCross(e, d, X);
    // A folding leg folds in every joint, a stretched one straightens
    let turn = Math.min(1.75, L.turn * (1 + 1.15 * Math.max(0, L.D - D) / L.D)); const c = (L.a * L.a + D * D - reach * reach) / (2 * L.a * D);
    c > Math.cos(turn) && (turn = Math.acos(Math.min(1, c)));
    const cs = Math.cos(turn) * L.a, sn = Math.sin(turn) * L.a * L.side;
    for (let r = 0; r < 3; r++) E[r] = S[r] + d[r] * cs + e[r] * sn, Y[r] = (S[r] - E[r]) / L.a;
    knCross(Z, X, Y), knPutFrame(B, L.bone, X, Y, Z, S, J[i], s.frame, i * 9);
    d[0] = T[0] - E[0], d[1] = T[1] - E[1], d[2] = T[2] - E[2], D = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1e-3, d[0] /= D, d[1] /= D, d[2] /= D;
    q = knDot(X, d), Z[0] = X[0] - d[0] * q, Z[1] = X[1] - d[1] * q, Z[2] = X[2] - d[2] * q, knUnit(Z), knTo(X, Z), knCross(e, d, X);
    const m = knClamp((L.b * L.b - L.c * L.c + D * D) / (2 * D), -L.b, L.b), h = Math.sqrt(Math.max(0, L.b * L.b - m * m)) * -L.side;
    for (let r = 0; r < 3; r++) S[r] = E[r] + d[r] * m + e[r] * h, Y[r] = (E[r] - S[r]) / L.b;
    knCross(Z, X, Y), knPutFrame(B, L.bone + 1, X, Y, Z, E, J[i + 1], s.frame, i * 9 + 9);
    for (let r = 0; r < 3; r++) Y[r] = (S[r] - T[r]) / L.c;
    knCross(Z, X, Y), knPutFrame(B, L.bone + 2, X, Y, Z, S, J[i + 2], s.frame, i * 9 + 18), knPut(B, L.bone + 3, H, T, J[i + 3]);
  }
  // Where bone b takes the bind point p
  function knAtBone(B, b, p, o) { const k = b * 12; o[0] = B[k] * p[0] + B[k + 1] * p[1] + B[k + 2] * p[2] + B[k + 3], o[1] = B[k + 4] * p[0] + B[k + 5] * p[1] + B[k + 6] * p[2] + B[k + 7], o[2] = B[k + 8] * p[0] + B[k + 9] * p[1] + B[k + 10] * p[2] + B[k + 11]; return o; }
  function knTurnOf(B, b, R) { const k = b * 12; R[0] = B[k], R[3] = B[k + 1], R[6] = B[k + 2], R[1] = B[k + 4], R[4] = B[k + 5], R[7] = B[k + 6], R[2] = B[k + 8], R[5] = B[k + 9], R[8] = B[k + 10]; return R; }

  // ----- Head, neck, ears, tail: a chain of small turns -----
  // p, y, r: pitch, yaw and roll of each part against the one before
  var knJ_ = { neck: knH.neck - knBones1, neck2: knH.neck2 - knBones1, neck3: knH.neck3 - knBones1, head: knH.head - knBones1, earL: knH.earL - knBones1, earR: knH.earR - knBones1, tail: knH.tail - knBones1, tail2: knH.tail2 - knBones1, brush: knH.brush - knBones1 };
  function knSpine(d, n1, n2, n3, hd, y, r, ears, turn, tail, tail2, sway, lag) {
    const s = d.spec, J = s.joint, B = d.B, N = knBones1, A = knMr[3], C = knMr[4], T0 = knMr[5], P = knMv[2], Q = knMv[3];
    let from = A, root = knH.fore;
    knTurnOf(B, root, A), knAtBone(B, root, J[knJ_.neck], P);
    const next = (bone, p, yaw, roll, jt) => { knTilt(T0, p, yaw, roll), knMul(C, A, T0), A.set(C), knPut(B, bone, A, P, jt); };
    next(knH.neck, n1, y * 0.3, r * 0.3, J[knJ_.neck]), knAtBone(B, knH.neck, J[knJ_.neck2], P), next(knH.neck2, n2, y * 0.3, r * 0.3, J[knJ_.neck2]);
    knAtBone(B, knH.neck2, J[knJ_.neck3], P), next(knH.neck3, n3, y * 0.25, r * 0.2, J[knJ_.neck3]), knAtBone(B, knH.neck3, J[knJ_.head], P), next(knH.head, hd, y * 0.25, r * 0.2, J[knJ_.head]);
    for (const k of xe) { const b = k > 0 ? knH.earL : knH.earR, j = J[k > 0 ? knJ_.earL : knJ_.earR]; knAtBone(B, knH.head, j, Q), knTilt(T0, -ears, k * (0.2 + 0.9 * Math.max(0, turn * k) + 1.2 * Math.max(0, ears)), 0), knMul(C, A, T0), knPut(B, b, C, Q, j); }
    // The trunk of an elephant hangs from his head, a tail from the croup
    s.trunk ? knTurnOf(B, knH.head, A) : knTurnOf(B, knH.hind, A), knAtBone(B, s.trunk ? knH.head : knH.hind, J[knJ_.tail], P);
    next(knH.tail, tail, sway * 0.5, sway * 0.4, J[knJ_.tail]), knAtBone(B, knH.tail, J[knJ_.tail2], P), next(knH.tail2, tail2, 0, sway * 0.5 + lag * 0.4, J[knJ_.tail2]), knAtBone(B, knH.tail2, J[knJ_.brush], P), next(knH.brush, tail2 * 0.9, 0, sway * 0.4 + lag, J[knJ_.brush]);
  }

  // ----- One frame of a mount -----
  function knRide(d, F, w, t, hit, b) {
    d.stirrup || knWears(d);
    const s = d.spec, J = s.joint, B = d.B, R0 = knMr[0], R1 = knMr[1], T0 = knMr[5], T1 = knMr[6], H = knMr[7], Rs = knMr[8], pF = knMv[0], pH = knMv[1], S = knMv[4], T = knMv[5], U = knMv[6], v = d.v || 0, dt = d.dt, mix = dt ? knSoft(dt * 5) : 1, big = s.trunk ? 0.45 : 1, wild = Math.sin(t * 0.31 + d.seed) * (1 - w);
    // Turning: the yaw rate of the whole figure
    const yaw = Math.atan2(d.sinA, d.cosA); let rate = 0;
    if (dt && d.yaw0 != null) { rate = yaw - d.yaw0, rate -= Math.round(rate / knTau) * knTau, rate = knClamp(rate / dt, -4, 4); }
    d.yaw0 = yaw, d.bend = knMix(d.bend ?? 0, rate, dt ? knSoft(dt * 6) : 1);
    // Braking: speed that goes away
    const slow = dt ? knClamp((d.v1 ?? v) - v, 0, 1) / dt : 0; d.v1 = v, d.brake = knMix(d.brake ?? 0, knClamp(slow * 0.22 - 0.1, 0, 1), dt ? knSoft(dt * 7) : 1);
    const brake = d.brake * (s.trunk ? 0.45 : 1), bend = d.bend * Math.min(1, v), lean = knClamp(d.bend * v * 0.045, -0.26, 0.26);
    // Which gait, on which lead
    const name = s.trunk ? "amble" : v < 1.35 ? "walk" : v < 2.65 && !(d.rush > 0.5 && v > 2.4) ? (s.pace ? "pace" : "trot") : v < 3.4 && !(d.rush > 0.5) ? "canter" : "gallop", goal = knGaits[name], G = d.gait ??= Float32Array.from(goal);
    if (name === "canter" || name === "gallop") { if (Math.abs(d.bend) > 0.5) d.lead = d.bend > 0 ? 1 : -1; } d.lead ??= d.seed & 1 ? 1 : -1;
    for (let i = 0; i < G.length; i++) { const j = d.lead < 0 && i < 4 ? i ^ 1 : i; let e = goal[j] - G[i]; i < 4 && (e -= Math.round(e)), G[i] += e * (i < 4 ? mix * 0.8 : mix); }
    // On the off lead the whole stride is mirrored, so its first foot is the near hind
    const run = d.run = knMix(d.run ?? (goal[12] > 0.05 ? 1 : 0), goal[12] > 0.05 ? 1 : 0, mix), gal = d.gal = knMix(d.gal ?? knStep(2.6, 3.6, v), knStep(2.6, 3.6, v), mix) * w, c1 = (at) => knWave(d.phase - at), c2 = (at) => knWave((d.phase - at) * 2);
    // Now and then a mount paws the ground, tosses its head, looks round, rests a hind leg
    const T7 = t + d.seed * 7.31, beat = Math.floor(T7 / 4.7), part = T7 / 4.7 - beat, whim = knHash(beat * 13 + d.seed), env = Math.sin(Math.PI * knClamp(part * 1.25)) ** 2 * (1 - w) * (1 - d.brace), calm = env * (1 - d.war);
    const paw = whim < 0.16 ? env * big : 0, toss = whim > 0.16 && whim < 0.34 ? env * Math.sin(T7 * 6.5) : 0, stoop = whim > 0.34 && whim < 0.5 ? calm : 0, look = whim > 0.5 ? env * (whim - 0.75) * (s.rein ? 2.0 : 3.2) * (1 - 0.6 * d.war) : 0, rest = knStep(0.1, 0.5, Math.sin(t * 0.19 + d.seed)) * (1 - w) * (1 - d.war);
    // Some blows are struck from a rearing horse; nobody shoots from one
    const up = b >= 0 && !s.trunk && !s.pace && !d.bow && !d.xbow && !d.gun && w < 0.3 && knHash(d.seed * 3 + (d.blow || 0) * 29) < 0.22 ? Math.sin(Math.PI * knClamp(b / 0.92)) : 0; d.rear = knMix(d.rear ?? 0, Math.max(up, 0), dt ? knSoft(dt * 10) : 1);
    const rear = d.rear * 0.62;
    // In a fight a horse does not stand like a monument: it sets its feet apart and anew, throws its head, and goes with the blow of its rider
    const stir = (1 - w) * d.war * (1 - d.brace) * big, hew = b >= 0 && stir > 0 ? Math.sin(Math.PI * knClamp((b - 0.12) / 0.7)) * stir : 0, side0 = Math.sin(T7 * 0.83) * stir, surge = b >= 0 && stir > 0 ? (knStep(0.20, 0.46, b) - knStep(0.55, 1, b)) * stir : 0;
    // Trunk
    const breath = Math.sin(T7 * 1.5) * 0.25, bob = (G[8] * c2(0.47) + G[10] * c1(0.92) - G[13]) * w * big + breath - hit * 3 - brake * 5 - rest * 0.8, pitch = (G[9] * c2(0.2) + G[11] * c1(0.70)) * w * big - brake * 0.07 + hit * 0.03 - rear + 0.035 * hew, roll = -lean + 0.022 * side0 + wild * 0.010 + (d.seed & 1 ? 1 : -1) * rest * 0.016 + knWave(d.phase - 0.25) * 0.016 * w * (1 - run);
    const flex = (-G[12] * c1(0.92) * w - brake * 0.12 - rear * 0.25) * big;
    knTilt(R0, pitch, 0.03 * side0, roll), knTilt(T0, flex, -bend * 0.05 - 0.07 * Math.sin(T7 * 0.71 + 2) * stir, 0), knMul(R1, R0, T0);
    pF[0] = wild * 1.2 + 3 * side0 - Math.sin(roll) * J[0][1], pF[1] = J[0][1] * (1 - 0.5 * lean * lean) + bob - 3.5 * stir - 1.5 * hew - Math.sin(pitch) * 25, pF[2] = J[0][2] + 5 * surge + 2 * Math.sin(T7 * 1.27) * stir;
    if (rear > 0.001) { // the body turns over the hind feet
      const e = Math.min(1, rear * 6); knGo(U, knNought, R0, J[0], J[1]);
      U[0] += J[1][0] + pF[0], U[1] += J[1][1] - 17 * rear, U[2] += J[1][2] - 3 - 10 * rear; for (let i = 0; i < 3; i++) pF[i] += (U[i] - pF[i]) * e;
    }
    knPut(B, knH.fore, R0, pF, J[0]), knGo(pH, pF, R0, J[1], J[0]), knPut(B, knH.hind, R1, pH, J[1]);
    // Neck and head: they balance the stride, reach out at speed and draw in when the horse is gathered
    const proud = s.proud ?? 0, nod = (0.040 * c2(0.10) * (1 - run) + 0.075 * c1(0.74) * run) * w * big, still = 1 - w, war = d.war, out = run * 0.10 + gal * 0.16, tuck = proud * (0.6 * still + 0.55 * war + 0.35) - gal * 0.5 + brake * 0.8;
    if (s.trunk) knSpine(d, 0.02 + nod * 0.6, 0, 0, 0.05 * Math.sin(t * 0.7 + d.seed) + nod * 0.5 - (b >= 0 ? 0.25 * Math.sin(Math.PI * b) : 0), look * 0.4 + bend * 0.1, 0, 0.25 * Math.sin(t * 1.3 + d.seed) + 0.2, 0, 0.05 + 0.08 * Math.sin(t * 1.1 + d.seed) - (b >= 0 ? 0.9 * Math.sin(Math.PI * b) : 0), 0.03 + 0.10 * Math.sin(t * 0.9 + 1) - (b >= 0 ? 0.55 * Math.sin(Math.PI * b) : 0), 0.14 * Math.sin(t * 0.8 + d.seed), 0.10 * knWave(d.phase - 0.25) * w);
    else {
      const down = stoop * 0.32 + out + nod + rear * 0.35 + hit * 0.10 + toss * 0.10 - 0.05 * tuck + (0.20 * hew + 0.08 * Math.sin(T7 * 2.3) * Math.max(0, Math.sin(T7 * 0.9))) * stir, wander = look + bend * 0.17 + 0.12 * Math.sin(T7 * 1.1 + 1) * stir;
      knSpine(d, down * 0.45 - pitch * 0.30, down * 0.32 + 0.04 * tuck, down * 0.23 + 0.10 * tuck, -down * 0.95 - pitch * 0.35 + 0.16 * tuck + toss * 0.22 + rear * 0.10 + 0.02 * Math.sin(T7 * 1.3), wander, -bend * 0.04,
        0.75 * Math.max(d.rush, war * 0.7, d.rear) + 0.15 * run + 0.12 * Math.sin(T7 * 0.9), Math.sin(Math.floor(T7 / 1.7) * 2.4) * 0.8 * (1 - war),
        0.04 + 0.10 * w + 0.40 * run * w + 0.26 * gal + 0.10 * c1(0.05) * run * w + 0.12 * d.rear + (d.capar ? 0.16 + 0.5 * Math.max(d.cloth?.[2] || 0, d.cloth?.[3] || 0) : 0), -0.20 * run * w + 0.20 * c1(0.25) * run * w + 0.04 * c2(0.3) * w, Math.sin(t * 1.9 + d.seed) * (0.09 + 0.16 * Math.max(0, Math.sin(t * 0.5 + d.seed))) - bend * 0.10, 0.10 * Math.sin(d.phase * knTau - 0.8) * w);
    }
    // Legs
    const stride = d.step / d.cm, u = G[4], half = stride * u * 0.5;
    // While the stride grows or shrinks every hoof on the ground would slide by the difference. It is picked up instead.
    dt && (d.slip = knMix(d.slip ?? 0, knClamp(Math.abs(half - (d.half1 ?? half)) / dt * 0.16, 0, 14), knSoft(dt * 14)), d.half1 = half);
    for (let l = 0; l < 4; l++) {
      const front = l < 2, k = l & 1 ? -1 : 1, L = s.limb[l], ro = L.up, bk = L.back;
      let p = d.phase - G[l]; p -= Math.floor(p);
      // z of the fetlock, its height and the tip of the hoof, against a horse that stands
      let z, y, tip; const off = 0.35 + 0.5 * G[14], rise = (q) => ro * Math.cos(q) - bk * Math.sin(q), slide = (q) => bk * Math.cos(q) + ro * Math.sin(q);
      if (p < u) { const q = p / u; tip = off * knStep(0.70, 1, q) ** 1.5, z = half * (1 - 2 * q) + slide(tip) - bk, y = rise(tip); }
      else {
        const q = (p - u) / (1 - u), q2 = q * q, q3 = q2 * q, m = -stride * (1 - u) * 0.55, zs = -half + slide(off) - bk;
        z = zs * (2 * q3 - 3 * q2 + 1) + m * (q3 - 2 * q2 + q) + half * (3 * q2 - 2 * q3) + m * (q3 - q2);
        tip = off * (1 - q) ** 2 + G[14] * (front ? 1.25 : 0.85) * Math.sin(Math.PI * Math.pow(q, 0.72)) * (1 - q3) - 0.10 * Math.sin(Math.PI * q3);
        y = Math.max(rise(off) * (1 - q) + ro * q + (front ? G[5] : G[6]) * s.low * Math.sin(Math.PI * Math.pow(q, 0.78)), rise(tip) + 1.5 * Math.sin(Math.PI * q));
      }
      const under = front ? 4 * run : G[7] + 0;
      const free = Math.min(11, Math.abs(z) * w * (1 - w) * 0.9 + (p < u ? (d.slip || 0) * Math.min(1, Math.abs(1 - 2 * p / u) * 1.6) * w : 0)); // from stride to stand and back a hoof is set down anew, it does not slide
      z = (z + under) * w, y = ro + (y - ro) * w + free, tip = tip * w + free * 0.03;
      let x = L.rest[0] * (1 - 0.22 * run * w) + lean * 4;
      if (stir > 0.02 && !s.trunk) { // (every second or two one foot after the other is set down somewhere else)
        const e = T7 / (1.5 + 0.9 * d.sway) + l * 0.27, m = Math.floor(e), f = knStep(0, 0.20, e - m), h0 = knHash(d.seed * 3 + m * 29 + l * 7 - 29), h1 = knHash(d.seed * 3 + m * 29 + l * 7), g = Math.min(1, 7 * f * (1 - f)) * stir, a = knStep(0.30, 0.74, f);
        z += (h0 + (h1 - h0) * a - 0.5) * (front ? 20 : 9) * stir, x += k * (1 + 5 * (h1 * a + h0 * (1 - a))) * stir, y += 8 * g, tip += 0.35 * g;
      }
      if (front) { if (paw && k === (d.seed & 2 ? 1 : -1)) { const q = Math.max(0, Math.sin(T7 * 4.2)); y += paw * (7 + 13 * q), z += paw * (6 + 12 * Math.cos(T7 * 4.2)), tip += paw * (0.34 + 0.56 * q); /* the toe scrapes, not the flat hoof */ } }
      else {
        // The hind legs step under the body one after the other when the horse is held back or rises
        const n = k * d.lead > 0, h0 = n ? knStep(0.02, 0.30, brake) : knStep(0.30, 0.70, brake), h1 = n ? knStep(0, 0.35, d.rear) : knStep(0.30, 0.75, d.rear), up = (h) => 4 * h * (1 - h);
        z += h0 * 11 + h1 * 8, y += (up(h0) + up(h1)) * 5, tip += (up(h0) + up(h1)) * 0.3, rest && k === (d.seed & 1 ? 1 : -1) && (tip += 0.42 * rest, y += (rise(0.42) - ro) * rest, z += (slide(0.42) - bk + 3) * rest); }
      T[0] = x, T[1] = y, T[2] = L.rest[2] + z, knTilt(H, tip, 0, 0);
      // The shoulder blade glides over the ribs
      const root = front ? knH.fore : knH.hind; knTo(U, J[L.i]), U[2] += knClamp(z * (front ? s.pace ? 0.09 : 0.17 : 0.012), -9, 9), U[1] -= front ? Math.abs(z) * 0.03 : 0, knAtBone(B, root, U, S);
      if (front && d.rear > 0.01) { // forelegs folded in the air
        const e = knStep(0, 0.35, d.rear), h = Math.sin(t * 9 + k * 1.4) * 5; U[0] = J[L.i][0], U[1] = J[L.i][1] - (k > 0 ? 58 : 66) * s.low + h, U[2] = J[L.i][2] + (k > 0 ? 16 : 6), knAtBone(B, root, U, knMv[8]); for (let i = 0; i < 3; i++) T[i] += (knMv[8][i] - T[i]) * e; knTilt(H, tip + (1.35 - pitch * 0 - tip) * e, 0, 0);
      }
      T1[0] = R0[0], T1[1] = R0[1], T1[2] = R0[2], knLeg4(B, s, l, S, T, T1, H);
    }
    knSeat(d, w, run, c1, c2, pitch, rear);
    // What the rider's body adds: he gives with the back, leans into speed and turns, stays upright when the horse rears
    // Without a shield the left hand carries the reins low over the withers
    if (!d.strap && !d.bow && !d.xbow && !d.gun && !s.stand) { const g = 1 - F[36]; F[29] += (5 - F[29]) * g, F[30] += (101 - F[30]) * g, F[31] += (31 - F[31]) * g, F[32] += (0.35 - F[32]) * g, F[33] += (0.1 - F[33]) * g, F[34] += (0.93 - F[34]) * g; }
    s.pace && F[23] < 130 && F[26] > 0.9 && (F[22] -= 9, F[25] += 0.14, F[27] += 0.16); // the shins of a camel's rider lie forward on its neck, the lance hangs outside them
    const st = d.stirrup; if (s.trunk && !s.stand) F[22] -= 4, F[24] += 3, F[30] += 9, F[31] += 3; // on a neck as wide as this the knees stand high
    for (const k of xe) { const i = k > 0 ? 12 : 17; F[i] = k * st[0], F[i + 1] = st[1], F[i + 2] = st[2], F[i + 3] = -0.16, F[i + 4] = k * 0.2; }
    F[3] += (0.02 + 0.05 * gal - 0.03 * c1(0.60) * run) * w, F[6] += (0.04 + 0.13 * gal + 0.045 * c1(0.55) * run) * w + rear * 0.55 - brake * 0.16, F[8] += lean * 0.25, F[9] -= 0.03 * w, F[7] += bend * 0.03, F[10] += bend * 0.10;
    if (d.rear > 0.01) { const r = d.rear; /lance|spear|pole/.test(d.style) ? (F[22] -= 4 * r, F[23] += 10 * r, F[24] += 15 * r, F[26] += 0.45 * r) : (F[22] -= 11 * r, F[23] += 24 * r, F[24] -= 6 * r, F[25] -= 0.45 * r, F[26] += 0.75 * r); } // over the neck of a rearing horse he strikes from high
    // Who shoots to the side turns his chest and his eyes that way
    if (d.aim && F[42] > 0.01 && (d.bow || d.xbow || d.gun)) { const a = knClamp(d.aim, -1.5, 1.5) * F[42]; F[7] += knClamp(a, d.bow ? -0.45 : -0.35, 1.25), F[10] += knClamp(a, -1.0, 1.4);
      // Shooting to the right the chest stays behind: the drawing hand passes outside the ear and the elbow stays low
      if (d.bow && a < -0.3) { const q = knClamp((-0.3 - a) / 0.9) * d.war; F[22] -= 9 * q, F[24] += 9 * q, F[41] *= 1 - 0.8 * q; } }
    // The rider strikes with hips and back: he draws away, rises in the stirrups and comes round with the blow
    if (b >= 0 && !s.trunk && !d.bow && !d.xbow && !d.gun) {
      const q = 1 - w * 0.5, back = knStep(0, 0.24, b) * knStep(0.44, 0.28, b), on = knStep(0.28, 0.47, b) * knStep(1, 0.62, b), turn = d.long ? 0 : 0.20;
      d.lifts = 2.4 * (knStep(0.05, 0.28, b) - knStep(0.32, 0.55, b)) * q, F[4] -= 0.7 * back * turn * q, F[7] -= back * turn * q, F[6] += (d.long ? 0 : 0.03 * on - 0.06 * back) * q, F[9] -= 0.05 * on * q, F[10] += 1.4 * back * turn * q;
    } else d.lifts = 0;
    d.strap && (F[30] += 24 * Math.max(0, F[6] - 0.14)); // a man who bends into his blow keeps the shield off his thigh
    F[23] += (1.2 * c2(0.6) * (1 - run) + 1.8 * c1(0.05) * run) * w, F[30] += (0.8 * c2(0.62) * (1 - run) + 1.2 * c1(0.08) * run) * w;
  }
  // The frame of the saddle lies between withers and loin. The rider's pelvis takes half of its pitch.
  function knSeat(d, w, run, c1, c2) {
    const s = d.spec, B = d.B, J = s.joint, R = knMr[8], Q = knMr[9], P = d.saddleP ??= new Float32Array(3), A = knMv[9];
    d.stirrup || knWears(d);
    knAtBone(B, knH.fore, s.seat, P), knAtBone(B, knH.hind, s.seat, A), knTurnOf(B, knH.fore, R), knTurnOf(B, knH.hind, Q);
    for (let i = 0; i < 3; i++) P[i] = (P[i] + A[i]) / 2; for (let i = 0; i < 9; i++) R[i] = (R[i] + Q[i]) / 2;
    const l0 = knLen(R[0], R[1], R[2]), l1 = knLen(R[3], R[4], R[5]), l2 = knLen(R[6], R[7], R[8]); for (let i = 0; i < 3; i++) R[i] /= l0, R[3 + i] /= l1, R[6 + i] /= l2;
    (d.saddleR ??= new Float32Array(9)).set(R);
    const pitch = -Math.asin(knClamp(R[7], -1, 1)), roll = Math.asin(knClamp(R[1], -1, 1));
    knTilt(d.seatR ??= new Float32Array(9), pitch * 0.5, 0, roll * 0.9), knTo(d.seatP ??= new Float32Array(3), P), d.seatP[1] += (d.lifts || 0) + (d.ridden === 2 ? 1 : 0) + (0.8 + 0.8 * c2(0.35)) * (1 - run) * w + (1.2 + 0.7 * c1(0.98)) * run * w;
    // The old names: the first joint of the mount as the saddle sees it
    knGo(d.seatO ??= new Float32Array(3), P, R, J[0], s.seat);
  }
  // Which breed a man rides, and what the mount wears. ridden: 2 war saddle, 1 eastern, 0 light; capar: 2 full cloth, 1 rear half
  function knBreedOf(c, realm, kit, jp) { const q = kit.horse || {}; return c.elephant ? c.kind === "towerElephant" ? "tower" : "elephant" : c.kind === "camel" ? "camel" : jp || realm === "dune" && c.bow || realm === "jade" ? "steppe" : q.bard ? "destrier" : /scout|hussar|horsebow|windbow/.test(c.kind) ? "palfrey" : "courser"; }
  function knSeatOf(c, realm, kit, jp) { const q = kit.horse || {}, mount = knBreedOf(c, realm, kit, jp), horse = !!knBeast[mount].horse; return { mount, ridden: !horse ? 0 : mount === "steppe" ? 1 : q.bard || q.trapper ? 2 : 0, capar: horse && q.trapper ? q.half ? 1 : 2 : 0, chest: horse && q.bard ? 1 : 0 }; }
  function knWears(d) { const w = d.wears || { mount: d.mount, ridden: 0, capar: 0, chest: 0 }; return d.spec = knBeast[w.mount], d.ridden = w.ridden, d.capar = w.capar, d.chest = w.chest, d.stirrup = knStirrup(d); }
  // Long stirrups and forward feet for men in armour, short ones for archers and light horse
  function knStirrup(d) {
    const s = d.spec;
    if (!s.horse) return s.foot;
    const y = s.seat[1], wide = 0.5 + 0.5 * s.breed.wide, q = d.ridden || 0;
    return q === 2 ? [41 * wide, y - 65, 15] : q === 1 ? [33.5 * wide, y - 60, 9] : [33 * wide, y - 67, 6];
  }

  // ----- After the man is solved: his legs, skirts and reins -----
  function knMounted(d) {
    const s = d.spec, B = d.B, J = knJoint, R = d.saddleR, T0 = knMr[5], T1 = knMr[6], S = knMv[4], T = knMv[5], U = knMv[6], st = d.stirrup;
    for (const k of xe) {
      const i = k > 0 ? 11 : 14; knAtBone(B, 0, J[i], S);
      U[0] = k * st[0], U[1] = st[1], U[2] = st[2], knGo(T, d.saddleP, R, U, s.seat);
      const px = k * (s.stand ? 0.35 : knKneeOut[d.ridden]), py = s.stand ? 0 : 0.3, pz = s.trunk && !s.stand ? 0.6 : 1;
      knChain(B, i, S, T, knLeg1, knLeg2, R[0] * px + R[3] * py + R[6] * pz, R[1] * px + R[4] * py + R[7] * pz, R[2] * px + R[5] * py + R[8] * pz, 1, J, knManBind);
      s.stand ? knTilt(T0, 0, k * 0.35, 0) : knTilt(T0, -0.15, k * 0.22, 0), knMul(T1, R, T0), knPut(B, i + 2, T1, T, J[i + 2]), B.copyWithin((k > 0 ? knH.stirL : knH.stirR) * 12, (i + 2) * 12, (i + 3) * 12);
    }
    d.cape && knRideCape(d), knPut(B, knH.skirt, R, d.saddleP, knManSeat), knReins(d, Math.max(d.bow || d.xbow || d.gun ? knStep(0.3, 0.8, d.war || 0) : 0, d.bearing || 0)), knClothBones(d); // who shoots drops the reins on the horse's neck
  }
  // A cloak in the saddle: from the shoulders to the belt it hangs down the back, then it lies spread over the croup. The
  // faster he rides, the more of it flies.
  function knRideCape(d) {
    const B = d.B, J = knJoint, T = knMr[5], P = knMv[8], Q = knMv[7], v = Math.min(4, (d.v || 0)), dt = d.dt || 0, g = dt ? knSoft(dt * 6) : 1, ph = d.phase * knTau, beat = Math.sin(ph * (d.run > 0.5 ? 1 : 2) - 0.7) * Math.min(1, v);
    const lean = Math.atan2(-B[2 * 12 + 9], B[2 * 12 + 5]), yaw = Math.atan2(B[2 * 12 + 2], B[2 * 12 + 10]);
    knAtBone(B, 2, J[19], P); const a = Math.max(-lean + 0.10, 0.10, knOverElbow(B, P, yaw)) + 0.02 * v + 0.085 * v * d.run + (0.02 + 0.05 * d.run) * beat, b = 0.86 + 0.09 * v * d.run + (0.03 + 0.09 * d.run) * Math.sin(ph * (d.run > 0.5 ? 1 : 2) - 1.9) * Math.min(1, v);
    d.cape1 = knMix(d.cape1 ?? a, a, g), d.cape2 = knMix(d.cape2 ?? b, b, g * 0.7);
    // Under a shield on his back the cloak is held down, and its hem, half tucked up, lies out over the croup
    if (d.slung === 1 && d.offBack === 2) { knAtBone(B, 2, J[19], P), knTilt(T, d.gvLean, yaw, 0), knPut(B, 19, T, P, J[19]), knAtBone(B, 19, J[20], Q), knTilt(T, d.gvLean + 0.86, yaw, 0); for (let i = 3; i < 6; i++) T[i] *= 0.6; knPut(B, 20, T, Q, J[20]); return; }
    knAtBone(B, 2, J[19], P), knTilt(T, d.cape1, yaw, 0), knPut(B, 19, T, P, J[19]), knAtBone(B, 19, J[20], Q), knTilt(T, d.cape2, yaw * 0.6, d.capeS || 0), knPut(B, 20, T, Q, J[20]);
  }
  // A rein runs from the bit past the neck to the hand. Each half is one bone that carries a hanging curve.
  var knBit = [5.4, ...knHeadAt(50, -3)];
  function knReins(d, loose) {
    const s = d.spec, B = d.B, T0 = knMr[10], A = knMv[4], C = knMv[5], D = knMv[6], U = knMv[7], V = knMv[8];
    if (!s.rein) return;
    for (const k of xe) {
      const b = k > 0 ? knH.reinL : knH.reinR;
      knTo(U, s.rein[0]), U[0] *= k, knAtBone(B, knH.head, U, A), knTo(U, s.rein[1]), U[0] = k * (U[0] + (d.capar === 2 ? 7.5 : 0)), knAtBone(B, s.rein[3] ?? knH.neck, U, C);
      U[0] = 31.2 + k * 1.4, U[1] = 84.5, U[2] = 1.5, knAtBone(B, 7, U, D);
      if (loose) { knTo(V, s.rein[2]), V[0] *= k, knAtBone(B, knH.neck, V, V); for (let i = 0; i < 3; i++) D[i] += (V[i] - D[i]) * loose; }
      knSpan(B, b, A, C, 4.5), knSpan(B, b + 1, C, D, s.rein[4] ?? 3);
    }
  }
  // Bone b takes the curve that is drawn from 0 to 100 along z to the line P Q, sagging by some centimetres
  function knSpan(B, b, P, Q, sag) {
    const T = knMr[10], x = Q[0] - P[0], y = Q[1] - P[1], z = Q[2] - P[2], l = knLen(x, y, z) || 1, h = Math.sqrt(x * x + z * z) || 1, k = sag / 10;
    T[0] = z / h, T[1] = 0, T[2] = -x / h, T[6] = x / 100, T[7] = y / 100, T[8] = z / 100;
    T[3] = -x * y / (l * h) * k, T[4] = h / l * k, T[5] = -z * y / (l * h) * k, knPut(B, b, T, P, knNought);
  }
  var knNought = new Float32Array(3), knManSeat = Float32Array.of(0, 94, 0), knKneeOut = [1.4, 1.4, 2.0];
  // ----- Skirts in the saddle -----
  // A coat made for a standing man is laid over saddle and thighs: each strand of cloth starts at the belt and falls over a
  // body made of horse, saddle and legs, at its true length. It splits before and behind. Below the belt it lies with the
  // saddle, not with the hips, so it stays where it is when the rider rises.
  var knDrapes = new Map();
  function knSitting(spec, ridden) {
    // The rider's legs as he sits, in the measure of the standing man
    const st = knStirrup({ spec, ridden }), S = spec.seat, T = [st[0] - S[0], st[1] - S[1] + 94, st[2] - S[2]], H = knJoint[11], d = [T[0] - H[0], T[1] - H[1], T[2] - H[2]], D = Math.hypot(...d), l = Math.min(D, knLeg1 + knLeg2 - 0.4), a = (knLeg1 ** 2 + l * l - knLeg2 ** 2) / (2 * l), h = Math.sqrt(Math.max(0, knLeg1 ** 2 - a * a)), u = d.map((v) => v / D), p = [knKneeOut[ridden], 0.3, spec.trunk ? 0.6 : 1], q = p[0] * u[0] + p[1] * u[1] + p[2] * u[2], e = p.map((v, i) => v - u[i] * q), m = Math.hypot(...e);
    return { hip: H, knee: H.map((v, i) => v + u[i] * a + e[i] / m * h), foot: T };
  }
  function knFallOver(mount, ridden, capar) {
    const key = [mount, ridden, capar].join("/"), old = knDrapes.get(key); if (old) return old;
    const spec = knBeast[mount], S = spec.seat, L = knSitting(spec, ridden), low = spec.breed ? (1 - spec.breed.low) * 84 : 0, body = spec.breed ? knBody(mount, true).f.trunk : (mount === "camel" ? knCamelBody(true) : knElephantBody(true)).f.trunk, pad = capar ? 4.6 : spec.breed ? 3.0 : 4.6, seat = spec.breed ? 150 - low : S[1] - 13, W = spec.breed ? 0.4 + 0.6 * spec.breed.wide : 1.1, rise = ridden === 2 ? [19, 20] : [9, 9];
    const bar = (x, y, z, A, B, r, s) => { const a = B[0] - A[0], b = B[1] - A[1], c = B[2] - A[2], t = knClamp(((x - A[0]) * a + (y - A[1]) * b + (z - A[2]) * c) / (a * a + b * b + c * c)); return Math.hypot(x - A[0] - a * t, y - A[1] - b * t, z - A[2] - c * t) - r - (s - r) * t; }, soft = (a, b, k) => { const h = k - Math.abs(a - b); return Math.min(a, b) - (h > 0 ? h * h / (4 * k) : 0); };
    // Distance to what the cloth lies on
    const field = (x, y, z) => {
      const Y = y + S[1] - 94, Z = z + S[2]; let d = body(x, Y + (Y > 84 - low ? low : 0), Z) - pad;
      const w = 14 * W, bow = (z0, h, wide) => Math.max(Math.abs(Z - z0) - 2.6, Math.hypot(x / wide * h, Math.max(0, Y - seat)) - h);
      d = soft(d, Math.max(Math.abs(x) - w, Y - seat - 0.5, Math.abs(Z + 5) - 22), 4), d = Math.min(d, bow(18, rise[0], 14 * W), bow(-27, rise[1], 17.5 * W));
      d = soft(d, bar(x, y, z, L.hip, L.knee, 9.6, 7.4), 4);
      return soft(d, bar(x, y, z, L.knee, L.foot, 7.4, 5.4), 3);
    };
    const N = 18, M = 30, step = 3, P = new Float32Array((N + 1) * (M + 1) * 6);
    const thigh = Math.hypot(...L.knee.map((v, i) => v - L.hip[i])), U = L.knee.map((v, i) => (v - L.hip[i]) / thigh);
    for (let i = 0; i <= N; i++) {
      const th = knMix(0.05, Math.PI - 0.05, i / N), ride = knStep(2.0, 1.3, th) * knMix(0.6, 1, knStep(0, 0.6, th)), p = [Math.sin(th) * 17.4, 98, Math.cos(th) * (th < 1.57 ? 11.4 : 13)], n = [Math.sin(th), 0, Math.cos(th)];
      for (let j = 0; j <= M; j++) {
        const o = (i * (M + 1) + j) * 6; for (let a = 0; a < 3; a++) P[o + a] = p[a], P[o + 3 + a] = n[a];
        // Down, away from the middle where bow and cantle stand, and on over the edge. Cloth that lies on the thigh runs along
        // it to the knee, what lies behind falls beside the saddle.
        const side = 1.3 * Math.exp(-((p[0] / 12) ** 2)) + 0.10, dz = 0.35 * (p[2] - 6) / 22, a = ride * knStep(1, 0.8, j * step / thigh), q = [p[0] + knMix(side * 0.75, U[0], a) * step, p[1] - knMix(1, 0.10 - U[1], a) * step, p[2] + knMix(dz * 0.4, U[2], a) * step];
        for (let k = 0; k < 4; k++) { const d = field(...q) - 0.6; if (d >= 0) break; const g = knSlope(field, q[0], q[1], q[2], 0.7); for (let a = 0; a < 3; a++) q[a] -= g[a] * (d - 0.05); }
        const l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1, g = knSlope(field, q[0], q[1], q[2], 2.5), near = knStep(9, 1, field(...q));
        for (let a = 0; a < 3; a++) p[a] += (q[a] - p[a]) / l * step, n[a] += (knMix(a === 1 ? 0 : a ? Math.cos(th) : Math.sin(th), g[a], near) - n[a]) * 0.6;
        p[0] = Math.max(p[0], 0.3); const m = Math.hypot(...n) || 1; for (let a = 0; a < 3; a++) n[a] /= m;
      }
    }
    // Neighbouring strands even each other out, so that the cloth has no steps
    const out = { P, N, M, step, field }; for (let r = 0; r < 2; r++) { const Q = P.slice(); for (let i = 1; i < N; i++) for (let j = 2; j <= M; j++) for (let a = 0; a < 6; a++) { const o = (i * (M + 1) + j) * 6 + a, w = (M + 1) * 6; P[o] = Q[o] * 0.5 + (Q[o - w] + Q[o + w]) * 0.25; } }
    for (let i = 0; i <= N; i++) for (let j = 2; j <= M; j++) { const o = (i * (M + 1) + j) * 6; for (let k = 0; k < 3; k++) { const d = field(P[o], P[o + 1], P[o + 2]) - 0.5; if (d >= 0) break; const g = knSlope(field, P[o], P[o + 1], P[o + 2], 0.7); for (let a = 0; a < 3; a++) P[o + a] -= g[a] * d; } }
    return knDrapes.set(key, out), out;
  }
  function knSeatSkirt(p, { mount, ridden, capar }) {
    const { P, K, G, I } = p, D = knFallOver(mount, ridden, capar), n = P.length / 3, groups = new Map(), flap = (b) => b === 17 || b === 18;
    for (let v = 0; v < n; v++) if (flap(K[v * 4]) || flap(K[v * 4 + 1]) && K[v * 4 + 2] > 0.02) groups.set(G[v], { sum: new Float64Array(20), num: new Float64Array(20) });
    if (!groups.size) return;
    // A belt draws the coat in
    const band = new Map(); for (let v = 0; v < n; v++) { const y = P[v * 3 + 1]; let b = band.get(G[v]); b || band.set(G[v], b = { lo: y, hi: y, r: 0, n: 0 }), K[v * 4] > 1 && !flap(K[v * 4]) && (b.lo = -99), b.lo = Math.min(b.lo, y), b.hi = Math.max(b.hi, y), b.r += Math.hypot(P[v * 3] / 16.6, P[v * 3 + 2] / (P[v * 3 + 2] > 0 ? 10.4 : 12)), b.n++; }
    const belts = new Set(); for (const [k, b] of band) if (b.lo > 95 && b.hi < 109 && b.hi - b.lo < 7 && b.n > 16 && b.r / b.n > 1.1) belts.add(k), groups.delete(k);
    for (const k of belts) { const b = band.get(k), most = b.r / b.n - 0.07; for (let v = 0; v < n; v++) { const y = P[v * 3 + 1], z = P[v * 3 + 2]; if (!groups.has(G[v]) || y < b.lo - 1.5 || y > b.hi + 4.5) continue; const r = Math.hypot(P[v * 3] / 16.6, z / (z > 0 ? 10.4 : 12)); r > most && (P[v * 3] *= most / r, P[v * 3 + 2] *= most / r); } }
    for (let v = 0; v < n; v++) if (belts.has(G[v])) K[v * 4] = 0, K[v * 4 + 1] = 1, K[v * 4 + 2] = 0;
    // Every triangle belongs to one side; corners on the middle line are doubled
    const twin = new Map(), side = new Int8Array(n);
    for (let t = 0; t < I.length; t += 3) {
      if (!groups.has(G[I[t]])) continue;
      const s = P[I[t] * 3] + P[I[t + 1] * 3] + P[I[t + 2] * 3] >= 0 ? 1 : -1, y = Math.max(P[I[t] * 3 + 1], P[I[t + 1] * 3 + 1], P[I[t + 2] * 3 + 1]); if (y > 103) continue;
      for (let c = 0; c < 3; c++) {
        let v = I[t + c]; if (P[v * 3 + 1] > 96) continue;
        if (!side[v]) side[v] = s; else if (side[v] !== s) {
          const k = v * 2 + (s > 0 ? 1 : 0); let w = twin.get(k);
          if (w == null) { w = P.length / 3; for (const [A, m] of [[p.P, 3], [p.U, 2], [p.C, 4], [p.K, 4], [p.X, 3], [p.G, 1]]) for (let i = 0; i < m; i++) A.push(A[v * m + i]); p.own?.has(v) && p.own.delete(v), twin.set(k, w), twin.set("s" + w, s); }
          I[t + c] = w;
        }
      }
    }
    const all = P.length / 3, ring = (v) => { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; return Math.hypot(x / 16.6, z / (z > 0 ? 10.4 : 12)); };
    for (let v = 0; v < all; v++) { const g = groups.get(G[v]); if (!g || P[v * 3 + 1] > 103) continue; const b = Math.min(19, Math.max(0, Math.floor((103 - P[v * 3 + 1]) / 6))); g.sum[b] += ring(v), g.num[b]++; }
    // How many coats lie under this one: read from how far it stands off a plain coat that widens towards its hem
    for (const g of groups.values()) { let b0 = g.num[1] ? 1 : g.num.findIndex((q) => q > 0); if (b0 < 0) b0 = 0; let last = g.sum[b0] / (g.num[b0] || 1); g.lay = knClamp((last - 0.945 - 0.051 * (b0 + 0.5)) * 14, 0, 7); for (let b = 0; b < 20; b++) last = g.num[b] ? g.sum[b] / g.num[b] : last, g.sum[b] = last; }
    const at = [0, 0, 0, 0, 0, 0];
    for (let v = 0; v < all; v++) {
      const g = groups.get(G[v]), y = P[v * 3 + 1]; if (!g) continue;
      if (y > 103) { flap(K[v * 4]) && (K[v * 4] = 0), flap(K[v * 4 + 1]) && (K[v * 4 + 1] = 0); continue; }
      const x = P[v * 3], z = P[v * 3 + 2], s = twin.get("s" + v) || (v < n && side[v]) || Math.sign(x) || 1, X = Math.max(0, x * s), th = Math.atan2(X / 1.6, z), k = ring(v), b = Math.min(19, Math.max(0, Math.floor((103 - y) / 6)));
      const i = knClamp((th - 0.05) / (Math.PI - 0.1)) * D.N, j = knClamp((98 - y) * 1.04 / D.step, 0, D.M), i0 = Math.min(D.N - 1, i | 0), j0 = Math.min(D.M - 1, j | 0), u = i - i0, w = j - j0, W = D.M + 1;
      for (let a = 0; a < 6; a++) { const A = D.P[(i0 * W + j0) * 6 + a], B = D.P[((i0 + 1) * W + j0) * 6 + a], C = D.P[(i0 * W + j0 + 1) * 6 + a], E = D.P[((i0 + 1) * W + j0 + 1) * 6 + a]; at[a] = (A * (1 - u) + B * u) * (1 - w) + (C * (1 - u) + E * u) * w; }
      const e = 0.5 + g.lay + knClamp((k - g.sum[b]) * 14, -1.2, 2.4), q = knStep(99, 90, y);
      P[v * 3] += (s * (at[0] + at[3] * e) - x) * q, P[v * 3 + 1] += (at[1] + at[4] * e - y) * q, P[v * 3 + 2] += (at[2] + at[5] * e - z) * q;
      K[v * 4] = 0, K[v * 4 + 1] = knH.skirt, K[v * 4 + 2] = knStep(101, 86, y), p.X[v * 3 + 1] = Math.min(p.X[v * 3 + 1], 0.05);
    }
  }

  // The caparison: it hangs from the trunk, falls plumb, and is pushed out by the leg that reaches furthest.
  // Each quarter is one bone that leans the cloth below its hinge.
  function knClothBones(d, dead) {
    const s = d.spec, B = d.B, J = s.joint, R = knMr[10], P = knMv[8], Q = knMv[7], C = d.cloth ??= new Float32Array(4), dt = d.dt || 0;
    if (!d.capar && !d.chest) return;
    const top = s.hang ??= s.breed ? s.breed.sink(knHem) : knHem, wind = d.run * 0.10 * Math.min(1, (d.v || 0) / 3);
    for (let l = 0; l < 4; l++) {
      const front = l < 2, k = l & 1 ? -1 : 1, body = front ? knH.fore : knH.hind, i = body * 12, L = s.limb[l], z0 = front ? 45 : -52, room = front ? 26 : 23, dir = front ? 1 : -1;
      knTurnOf(B, body, R);
      let lean = 0;
      // Knee, and the cannon just above the hem
      for (let j = 0; j < 2; j++) {
        knTo(Q, J[L.i + 2]), j && (Q[1] -= 13 * s.low, Q[2] -= front ? 0 : 4), knAtBone(B, L.bone + 2, Q, P);
        for (let a = 0; a < 3; a++) P[a] -= B[i + 3 + a * 4];
        const y = R[3] * P[0] + R[4] * P[1] + R[5] * P[2], z = (R[6] * P[0] + R[7] * P[1] + R[8] * P[2] - z0) * dir, h = Math.max(6, top - y);
        if (z > room) lean = Math.max(lean, Math.atan2(z, h) - Math.asin(room / Math.sqrt(h * h + z * z)));
      }
      const plumb = Math.asin(knClamp(-R[7], -1, 1)) * dir, want = dead ? 0 : Math.max(lean, plumb * 0.85 * (front ? 1 : 1) + (front ? 0 : wind), 0), rate = want > C[l] ? 30 : 7;
      C[l] = dt ? Math.max(lean * (dead ? 0 : 1), C[l] + (want - C[l]) * (knSoft(dt * rate))) : want;
      const c = Math.cos(C[l]), n = Math.sin(C[l]) * dir, w = k * (0.02 + 0.05 * d.run) + knClamp((d.bend || 0) * 0.02, -0.05, 0.05), b = (front ? k > 0 ? knH.clothFL : knH.clothFR : k > 0 ? knH.clothHL : knH.clothHR) * 12;
      for (let a = 0; a < 3; a++) { const x = B[i + a * 4], y = B[i + a * 4 + 1], z = B[i + a * 4 + 2]; B[b + a * 4] = x, B[b + a * 4 + 1] = c * y - w * x - n * z, B[b + a * 4 + 2] = z, B[b + a * 4 + 3] = B[i + a * 4 + 3] + w * top * x + (1 - c) * top * y + n * top * z; }
    }
  }
  var knClothOn = [[knH.clothFL, knH.fore], [knH.clothFR, knH.fore], [knH.clothHL, knH.hind], [knH.clothHR, knH.hind]];

  // ----- A mount falls -----
  // u 0..1. The forelegs give way or the horse goes over backwards, then it lies on its side and the legs and head come to rest.
  function knTopple(d, s, u) {
    const q = d.spec, J = q.joint, B = d.B, R0 = knMr[0], R1 = knMr[1], T0 = knMr[5], T1 = knMr[6], H = knMr[7], pF = knMv[0], pH = knMv[1], S = knMv[4], T = knMv[5], U = knMv[6], m = s.side, g = knStep(0.10, 0.78, u), big = q.trunk ? 1.9 : 1, wide = (q.breed?.wide ?? 1) * 27 * big;
    s.seatP ??= Float32Array.from(d.seatP), s.stumble ??= (d.seed >> 1) & 1;
    const trip = Math.sin(Math.PI * knStep(0, 0.55, u)), fall = g * g * (1.9 - 0.9 * g), roll = -m * 1.50 * fall, knock = Math.sin(Math.PI * knStep(0.78, 1, u));
    knTilt(R0, s.stumble ? trip * 0.42 : -trip * 0.34, 0.10 * m * g, roll), pF[0] = m * 20 * g, pF[1] = knMix(J[0][1] - (s.stumble ? 34 : 4) * trip * (1 - g), wide - 1, fall) + 1.6 * knock, pF[2] = J[0][2] + (s.stumble ? 10 : -8) * g;
    knPut(B, knH.fore, R0, pF, J[0]), knTilt(T0, -0.08 * g, 0.08 * m * g, 0), knMul(R1, R0, T0), knGo(pH, pF, R0, J[1], J[0]), knPut(B, knH.hind, R1, pH, J[1]);
    const late = knStep(0.45, 0.92, u), flop = knStep(0.6, 0.95, u) - 0.25 * knock;
    if (q.trunk) knSpine(d, 0, 0, 0, 0.1 * g, 0, -m * 0.12 * late, 0.1, 0, 0.1 * (1 - g), 0.1, m * 0.3 * late, 0);
    else knSpine(d, (s.stumble ? 0.2 : -0.15) * trip + 0.10 * g, 0.10 * g, 0.05 * g, -0.10 * g, m * 0.62 * flop - m * 0.25 * trip, 0, 0.5, 0, 0.25 * (1 - g) + 0.1, 0.1, m * 0.55 * late, 0);
    for (let l = 0; l < 4; l++) {
      const front = l < 2, k = l & 1 ? -1 : 1, L = q.limb[l], low = k === m;
      knAtBone(B, front ? knH.fore : knH.hind, J[L.i], S);
      // Lying, the legs reach out from the body, the upper pair sinks over the lower one
      U[0] = L.rest[0] * (1 - 0.3 * g), U[1] = L.rest[1] + (front ? (low ? 14 : 26) : low ? 10 : 20) * g * q.low * big + (s.stumble && front ? 26 * trip : !s.stumble && front ? 34 * trip : 0), U[2] = L.rest[2] + (front ? (low ? 20 : 2) : low ? -4 : 14) * g * big;
      knAtBone(B, knH.fore, U, T);
      const floor = (low ? 6 : 9) * big; T[1] = Math.max(T[1] - (T[1] - floor) * late * (low ? 0.9 : 0.75), knMix(L.up * 0.8, floor, g)), s.stumble || front || (T[1] = Math.max(T[1], floor));
      knTilt(T0, (front ? 0.7 : 0.4) * g + (front ? 0.8 * trip : 0), 0, 0), knMul(H, R0, T0), T1[0] = R0[0], T1[1] = R0[1], T1[2] = R0[2], knLeg4(B, q, l, S, T, T1, H);
    }
    // The stirrups stay with the saddle
    const loose = d.saddleP && (s.stirrup ??= [knH.stirL, knH.stirR].map((b, i) => {
      const f = s.B0.subarray(b * 12, b * 12 + 12), R = d.saddleR, P = d.saddleP, M = new Float32Array(12);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) M[r * 4 + c] = R[r * 3] * (f[c] - (c === 3 ? P[0] : 0)) + R[r * 3 + 1] * (f[4 + c] - (c === 3 ? P[1] : 0)) + R[r * 3 + 2] * (f[8 + c] - (c === 3 ? P[2] : 0));
      return M;
    }));
    d.saddleP && (knSeat(d, 0, 0, () => 0, () => 0), d.seatP.set(s.seatP)), knReins(d, knStep(0.05, 0.4, u)), knClothBones(d, 1);
    loose && loose.forEach((M, i) => { const o = (knH.stirL + i) * 12, R = d.saddleR; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) B[o + r * 4 + c] = R[r] * M[c] + R[3 + r] * M[4 + c] + R[6 + r] * M[8 + c] + (c === 3 ? d.saddleP[r] : 0); });
  }

  // ----- How a rider holds his things -----
  // The horse's neck stands before him and his own thighs lie to both sides, so shield, reins and weapon keep other ways
  // than those of a man on foot. The shield covers him from chin to thigh, its foot swung back past the knee.
  (() => {
    const each = (m, f) => { for (const k in m) { const q = m[k]; if (q instanceof Float32Array) f(q, k); else if (Array.isArray(q)) for (const e of q) e instanceof Float32Array ? f(e, k) : Array.isArray(e) && e.forEach((g) => g[1] instanceof Float32Array ? f(g[1], k) : 0); } };
    const seen = new Set(), M = knMoves, set = (P, o) => { for (const k in o) typeof o[k] === "number" ? P[knAt[k]] = o[k] : P.set(o[k], knAt[k]); };
    for (const name of ["one", "baton", "lance", "spear", "pole"]) each(M["r-" + name], (P, k) => { if (seen.has(P)) return; seen.add(P); P.set(k === "charge" ? [22, 128, 27, 0.62, 0.04, 0.78, -0.30] : [28, 132, 24, 0.62, 0.28, 0.73, -0.45], 29); });
    // A lance at rest stands before the knee, its butt by the stirrup
    for (const name of ["lance", "spear", "pole"]) { const m = M["r-" + name]; m.stand.forEach((P, i) => set(P, { g: [-37, 113 + i, 28], d: [0.06 + 0.02 * i, 0.99, -0.10], ws: 1 })), set(m.march, { g: [-38, 113, 29], d: [0.10, 0.975, -0.19], ws: 1 }); }
    // Blows from the saddle: the hand rises beside the ear, never behind the shoulder blade, and the blade passes the horse's head
    const [over, side] = M["r-one"].moves, keys = (m, list) => list.forEach((o, i) => o && set(m[i + 1][1], o));
    keys(over, [{ g: [-37, 158, 10], d: [-0.26, 0.66, -0.70], s: [0, -0.30, 0.02] }, { g: [-34, 125, 40], d: [-0.18, 0.30, 0.94] }, { g: [-42, 101, 16], d: [-0.34, -0.72, 0.30] }]);
    keys(side, [{ g: [-46, 144, 0], d: [-0.60, 0.56, -0.57], s: [0, -0.42, 0] }, { g: [-38, 130, 42], d: [-0.30, 0.18, 0.94], s: [0.16, 0.16, 0] }, { g: [-28, 140, 44], d: [-0.04, 0.76, 0.65], s: [0.14, 0.24, 0] }]);
    // A gun is loaded across the saddle, its butt before the right hip, the muzzle up to the left
    set(M["r-gun"].down, { g: [-17, 119, 25], d: [0.52, 0.80, 0.30], ld: 34, sl: -4, hd: [0.22, 0.1, 0] }), set(M["r-gun"].pull, { g: [-17, 119, 25], d: [0.52, 0.80, 0.30], ld: 24, sl: -4 });
    // The quiver lies at the belt with its mouth beside the right hip bone: the hand draws the arrow forward and up
    set(M["r-bow"].reachLow, { g: [-24, 121, 22], d: [0.10, 0.52, 0.85], er: 0.1 }), set(M["r-bow"].midLow, { g: [-31, 130, 31], d: [-0.52, 0.52, 0.68], er: 0.2 });
  })();
  // The goad of an elephant's rider is held near its end
  knWeapon.goad = (p) => { p.on(21), knHaft(p, -14, 80, 1.4), p.use("brass", knPot.gold), p.blade([[79, 1.2, 0.9], [96, 0.1, 0.1]]), p.tube([[0, 78, 0], [0, 84, 6], [0, 79, 10]], [1.3, 1.1, 0.2], { seg: 5 }); };
  // Swords and quivers of a rider hang so that they pass beside the croup and behind the thigh
  var knSeatGear = (make, bone, place) => function (p, ...a) {
    if (!knSeated) return make.call(this, p, ...a);
    const at = p.at, on = p.on; let deep = 0;
    p.on = function (...b) { return typeof b[0] === "function" ? on.call(p, ...b) : on.call(p, ...bone); };
    p.at = function (x, y, z, rx, ry, rz, fn) { if (deep) return at.call(p, x, y, z, rx, ry, rz, fn); deep = 1; const r = at.call(p, ...place(x, y, z, rx, ry, rz), fn); return deep = 0, r; };
    try { return make.call(this, p, ...a); } finally { delete p.at, delete p.on; }
  };
  knScabbard = knSeatGear(knScabbard, [knB.hips, knH.skirt, 0.6], () => [21.5, 101, -3, 0.98, -0.30, 0]);
  knSwords = knSeatGear(knSwords, [knB.hips, knH.skirt, 0.6], (x, y, z) => [x + 2.5, y, z - 4, 1.34, -0.34, 0]);
  // A quiver on the back leans out over the right shoulder, one at the belt lies along the saddle, its mouth to the front
  var knQuiverFoot = knQuiver, knSashimonoFoot = knSashimono;
  knQuiver = function (p, o = {}) {
    if (!knSeated) return knQuiverFoot(p, o);
    const at = p.at; let deep = 0;
    p.at = function (x, y, z, rx, ry, rz, fn) { if (deep) return at.call(p, x, y, z, rx, ry, rz, fn); deep = 1; const r = o.hip ? at.call(p, -25.5, 101.5, -9, 1.06, 0.26, 0, fn) : at.call(p, -6, 121, -18.5, -0.06, 0, 0.44, fn); return deep = 0, r; };
    try { knQuiverFoot(p, o); } finally { delete p.at; }
  };
  // The flag of a rider leans back from his helmet
  knSashimono = (p, o) => knSeated ? p.at(0, 112, -18.6, -0.13, 0, 0, () => p.at(0, -112, 17.6, 0, 0, 0, () => knSashimonoFoot(p, o))) : knSashimonoFoot(p, o);
  // The surcoat of a mounted samurai ends at the saddle, above the hanging plates
  var knJinbaoriFoot = knJinbaori;
  knJinbaori = function (p, o) {
    if (!knSeated) return knJinbaoriFoot(p, o);
    p.use("damask", 1, 1), knCoat(p, { hem: 95, off: 5.8, flare: 3.4, folds: 0.6, arc: [0.55, knTau - 0.55], thick: 0.8, seed: o.v }), knBadge(p, { off: 7.0, y0: 114, y1: 140, picture: 0, realm: 4, back: true, half: 0.62 });
  };
  // When a rider is thrown, his skirts leave the saddle with him: they turn with the hips, close round the legs and sink down
  var knFallFoot = knFall;
  knFall = function (d, e, variant = 0) {
    knFallFoot(d, e, variant);
    if (!d.spec) return;
    const B = d.B, o = knH.skirt * 12, u = knClamp(e), g = knStep(0.15, 0.7, u), T = knMr[10], a = 0.75 * g, c = Math.cos(a), n = Math.sin(a), wide = 1 - 0.30 * g, was = d.fall.skirt ??= Float32Array.from(d.fall.B0.subarray(o, o + 12)), k = knStep(0, 0.16, u);
    // hips * pitch about the hip joints * narrower
    T[0] = wide, T[1] = 0, T[2] = 0, T[3] = 0, T[4] = c, T[5] = n, T[6] = 0, T[7] = -n, T[8] = c;
    for (let r = 0; r < 3; r++) {
      const x = B[r * 4], y = B[r * 4 + 1], z = B[r * 4 + 2], m0 = x * T[0], m1 = y * T[4] + z * T[5], m2 = y * T[7] + z * T[8], m3 = B[r * 4 + 3] + (y - m1) * 98 + (z - m2) * 0;
      const M = [m0, m1, m2, m3]; for (let q = 0; q < 4; q++) B[o + r * 4 + q] = knMix(was[r * 4 + q], M[q], k);
    }
  };
