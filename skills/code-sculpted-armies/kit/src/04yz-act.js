  // ----- From pose to bones -----
  var knKs_ = Array.from({ length: 14 }, () => new Float32Array(3)), knKw_ = new Float32Array(9), knKa_ = new Float32Array(9), knKi_ = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  var knLeg1 = Math.hypot(0.6, 42, 0.5), knLeg2 = Math.hypot(0.4, 41.5, 1.5);
  function knCols(M, X, Y, Z) { M[0] = X[0], M[1] = X[1], M[2] = X[2], M[3] = Y[0], M[4] = Y[1], M[5] = Y[2], M[6] = Z[0], M[7] = Z[1], M[8] = Z[2]; return M; }
  function knTurn(o, R, x, y, z) { o[0] = R[0] * x + R[3] * y + R[6] * z, o[1] = R[1] * x + R[4] * y + R[7] * z, o[2] = R[2] * x + R[5] * y + R[8] * z; return o; }
  // How a hand holds: a bare fist, an open arm, the string of a bow, a grip whose knuckles follow an edge
  var knArrowRest = 4.2, knFist = { pull: 0.5 }, knLoose = { pull: 0 }, knString = { pull: 0.9 }, knGrip_ = { edge: null, pull: 0.5, turned: 0 };
  var knGrip = (edge, pull, turned) => { knGrip_.edge = edge, knGrip_.pull = pull, knGrip_.turned = turned; return knGrip_; };
  // The arm of a falling man starts from where it was in the fight and lets go of it
  var knLimp_ = { pull: 0, was: new Float32Array(3), ww: 0 };
  // An arm that goes limp keeps the side its elbow points to from frame to frame and lets it sink slowly, so it never flips
  var knLimp = (e, w, R) => {
    const k = e === knFalling.eL ? 8 : -8, v = 1 - w, x = e[0] * w + k * v, y = e[1] * w - 27 * v, z = e[2] * w - 3 * v, o = e.side;
    if (o) { const l = 1 / (Math.hypot(x, y, z) || 1), g = knFalling.sink; knTurn(knLimp_.was, R, o[0] + (x * l - o[0]) * g, o[1] + (y * l - o[1]) * g, o[2] + (z * l - o[2]) * g), knLimp_.ww = 1; }
    else knTurn(knLimp_.was, R, x, y, z), knLimp_.ww = 0.85 + 0.15 * w;
    return knLimp_;
  }, knLimped = (e, R) => { const p = knHp_, o = e.side ??= [0, 0, 0]; for (let c = 0; c < 3; c++) o[c] = R[c * 3] * p[0] + R[c * 3 + 1] * p[1] + R[c * 3 + 2] * p[2]; }, knFalling = null;
  function knHand(B, k, T, Y, D) { // turns a finished hand round its wrist
    const X = knHx_, Z = knHz_, i = k > 0 ? 7 : 10; Z.set(D); const q = knDot(Z, Y); Z[0] -= Y[0] * q, Z[1] -= Y[1] * q, Z[2] -= Y[2] * q, knUnit(Z), knCross(X, Y, Z), knPutFrame(B, i, X, Y, Z, T, knJoint[i], knManBind, i * 9);
  }
  // What the solver has to know about this man's gear, once
  var knBars = { pike: [-124, 248], spear: [-98, 143], halberd: [-106, 139], bill: [-104, 142], glaive: [-94, 142], banner: [-98, 240], staff: [-92, 81], crozier: [-92, 98], greataxe: [-38, 104], maul: [-42, 103], zweihander: [-37, 128], odachi: [-32, 108], greatsword: [-20, 100], sword: [-13, 84], sacred: [-13, 92], saber: [-9, 82], shortsword: [-11, 57], axe: [-15, 57], mace: [-14, 54], club: [-14, 60], javelin: [-52, 76], dart: [-40, 60], tool: [-30, 52], handgun: [-39, 88], crossbow: [-40, 53], arbalest: [-40, 53], repeater: [-40, 53] };
  function knKnow(d) {
    const s = d.style.replace("r-", ""), c = d.c;
    d.haft = s === "two" && ["maul", "greataxe"].includes(c.prop) ? -17 : 0; // both hands at the end of a long haft
    d.bar = d.mainItem ? knBars[c.prop] || null : null, d.hilt = Math.min(-19, (d.bar?.[0] ?? -30) + 11);
    d.bow = s === "bow", d.poled = ["pike", "pole", "spear", "lance", "push"].includes(s), d.over = s === "spear" || s === "throw", d.robe = c.kind === "monk" || c.kind === "abbot", d.blade = ["one", "dual", "two", "tool", "baton"].includes(s);
    d.strap = d.offItem && !d.slung && knStrapped(c) && d.pieces.some((q) => /^shield/.test(q.piece.key)) ? 1 : 0, d.known = 1;
  }
  function knSolve(d, F) {
    d.known || knKnow(d);
    knMemo = d.fall ? null : d.memo ??= new Float32Array(12), knSwing = d.dt > 0 ? d.dt * 14 : 0;
    const B = d.B, J = knJoint, [R0, R1, R2, R3, R4, T0, T1] = knR, [p0, p1, p2, p3, p4, SL, SR, G, D, E, X, C, N, U] = knKs_;
    knEuler(R0, F[3], F[4], F[5]);
    if (d.seatR) { const q = d.seatP, r = d.seatR; knMul(T0, r, R0), R0.set(T0), knTurn(p0, r, F[0], F[1], F[2]), p0[0] += q[0], p0[1] += q[1], p0[2] += q[2]; }
    else p0[0] = F[0], p0[1] = 94 + F[1], p0[2] = F[2];
    knPut(B, 0, R0, p0, J[0]);
    knEuler(T0, F[6] * 0.45, F[7] * 0.42, F[8] * 0.45), knMul(R1, R0, T0), knGo(p1, p0, R0, J[1], J[0]), knPut(B, 1, R1, p1, J[1]);
    knEuler(T0, F[6] * 0.55, F[7] * 0.58, F[8] * 0.55), knMul(R2, R1, T0), knGo(p2, p1, R1, J[2], J[1]), knPut(B, 2, R2, p2, J[2]);
    knEuler(R4, F[9], F[10], F[11]);
    d.fall && (knMul(T0, R2, R4), R4.set(T0));
    // The neck shares the turn of the head
    for (let i = 0; i < 9; i++) R3[i] = (R2[i] + R4[i]) * 0.5;
    X[0] = R3[0], X[1] = R3[1], X[2] = R3[2], U[0] = R3[3], U[1] = R3[4], U[2] = R3[5], knUnit(U);
    let q = knDot(X, U); X[0] -= U[0] * q, X[1] -= U[1] * q, X[2] -= U[2] * q, knUnit(X), knCross(E, X, U), knCols(R3, X, U, E);
    knGo(p3, p2, R2, J[3], J[2]), knPut(B, 3, R3, p3, J[3]), knGo(p4, p3, R3, J[4], J[3]), knPut(B, 4, R4, p4, J[4]);
    knEuler(T0, d.crest || 0, 0, d.crestX || 0), knMul(T1, R4, T0), knGo(X, p4, R4, J[25], J[4]), knPut(B, 25, T1, X, J[25]);
    // The frame in which the weapon is held: the chest, or the world when a man takes aim
    const ws = F[42], bow = d.bow, slid = F[43] + d.haft;
    if (ws > 0.001) { knEuler(T0, d.aimUp || 0, d.aim || 0, 0); for (let i = 0; i < 9; i++) knKw_[i] = R2[i] * (1 - ws) + T0[i] * ws; } else knKw_.set(R2);
    U[0] = F[22], U[1] = F[23], U[2] = F[24], knGo(G, p2, knKw_, U, J[2]), knUnit(knTurn(D, knKw_, F[25], F[26], F[27]));
    if (d.grip) G.set(d.grip), D[0] = 1, D[1] = D[2] = 0;
    // No point and no butt goes into the earth: the bar tips up in the fist, or the fist comes up with it
    if (d.bar && !d.seatR && !d.grip) {
      const lo = d.bar[0] - slid, hi = d.bar[1] - slid, a = G[1] + D[1] * lo, b = G[1] + D[1] * hi, e = 1.5 - Math.min(a, b);
      if (e > 0) {
        const end = a < b ? lo : hi; let t = D[1] + e / end;
        if (Math.abs(D[1]) > 0.9 || Math.abs(t) > 0.98) G[1] += e;
        else { const w = Math.sqrt((1 - t * t) / Math.max(0.02, 1 - D[1] * D[1])); D[0] *= w, D[2] *= w, D[1] = t; }
      }
    }
    // The edge leads: forward on an upright weapon, down on a levelled one. A roll turns it over.
    const edgeOf = (o, D, roll) => {
      X[0] = knKw_[0], X[1] = knKw_[1], X[2] = knKw_[2], knCross(o, X, D);
      const w = 0.3 * knDot(X, D) * knDot(X, D); o[0] += knKw_[6] * w, o[1] += knKw_[7] * w, o[2] += knKw_[8] * w, q = knDot(o, D), o[0] -= D[0] * q, o[1] -= D[1] * q, o[2] -= D[2] * q, knUnit(o);
      if (roll) { knCross(X, D, o); const c = Math.cos(roll), s = Math.sin(roll); for (let i = 0; i < 3; i++) o[i] = o[i] * c + X[i] * s; }
    };
    // Shield, bow or second weapon: C the fist, N where its face looks, U its upper end
    U[0] = F[29], U[1] = F[30], U[2] = F[31], knGo(C, p2, knKw_, U, J[2]), knUnit(knTurn(N, knKw_, F[32], F[33], F[34]));
    knTurn(U, knKw_, 0, 1, 0), q = knDot(U, N), U[0] -= N[0] * q, U[1] -= N[1] * q, U[2] -= N[2] * q, knUnit(U), knCross(X, U, N);
    if (F[35]) { const c = Math.cos(F[35]), s = Math.sin(F[35]); for (let i = 0; i < 3; i++) { const e = U[i] * c + X[i] * s; X[i] = X[i] * c - U[i] * s, U[i] = e; } }
    // At full draw the string stands at the jaw, the arrow lies over the bow fist and both point at the mark
    // Where he cannot turn his chest side-on (across) the bow arm does not reach so far: he draws less and holds the hand outside the cheek
    const across = bow ? knStep(0.92, 0.45, knDot(N, R2)) : 0, held = bow ? F[39] : 0, back = 13 + (57 - 21 * across) * F[38];
    if (bow && !d.fall) {
      // and after the shot the bow fist stays up for a moment before it sinks
      const t = held * F[38] > 0.02 ? held * knStep(0.25, 0.85, F[38]) : 0, o = d.sight ??= new Float32Array(4), g = t >= o[3] || !d.dt ? 1 : 1 - Math.exp(-d.dt * 6);
      if (t || o[3] > 0.004) {
        if (t) p1[0] = -7 - 5.5 * across, p1[1] = 156 - 2 * across, p1[2] = 8.5 + 3 * across, knGo(p3, p4, R4, p1, J[4]);
        for (let i = 0; i < 3; i++) o[i] += ((t ? (p3[i] + N[i] * back - U[i] * knArrowRest - C[i]) * t : 0) - o[i]) * g, C[i] += o[i];
        o[3] += (t - o[3]) * g;
      }
    }
    knShoulder(SL, 1, p2, R2, F[36] > 0.5 ? G : C);
    const both = F[36], lifted = d.lift;
    // The left arm of a man with a shield, a bow, a bird or nothing
    if (both < 0.999) {
      if (d.strap && !d.offBack && !d.fall) {
        // A shield on straps. C is the middle of the wood: the elbow lies low on the outside, the fist high on the inside,
        // and the wood stands as far out as the upper arm can carry it.
        const cb = 0.77, sb = 0.64, y = knHy_;
        for (let i = 0; i < 3; i++) y[i] = X[i] * cb - U[i] * sb, p3[i] = C[i] + y[i] * 18.4 - SL[i];
        let a = knDot(p3, N);
        { // would the fist be inside the chest? then the shield turns to the side
          const e = Math.max(0, knArm1 * knArm1 - knDot(p3, p3) + a * a), s = Math.sqrt(e) - a, l = knArm2 + knPalm - 3; let fx = 0, fz = 0;
          for (let i = 0; i < 3; i++) { const v = p3[i] + N[i] * s - y[i] * l; fx += R2[i] * v, fz += R2[6 + i] * v; }
          fx = (fx + 17.4) / 26, fz /= 23; const m = 1 - Math.sqrt(fx * fx + fz * fz);
          if (m > 0) { const c = Math.cos(m * 1.3), n = Math.sin(m * 1.3); for (let i = 0; i < 3; i++) { const v = N[i]; N[i] = v * c + X[i] * n, X[i] = X[i] * c - v * n, y[i] = X[i] * cb - U[i] * sb, p3[i] = C[i] + y[i] * 18.4 - SL[i]; } a = knDot(p3, N); }
        }
        const e = knDot(p3, p3) - a * a; let s = -a, w = 1;
        if (e < knArm1 * knArm1) s += Math.sqrt(knArm1 * knArm1 - e); else w = knArm1 / Math.sqrt(e);
        for (let i = 0; i < 3; i++) p3[i] = SL[i] + (p3[i] - N[i] * a) * w + N[i] * (a + s), C[i] = p3[i] - y[i] * (knArm2 + knPalm);
        p4.set(U), knArm(B, 1, SL, C, U, 0, R2, { strap: 1, at: p3 });
        // the forearm carries the wood with it
        q = knDot(N, y), N[0] -= y[0] * q, N[1] -= y[1] * q, N[2] -= y[2] * q, knUnit(N), knCross(X, N, y);
        for (let i = 0; i < 3; i++) U[i] = X[i] * cb - y[i] * sb, C[i] += y[i] * 3 + N[i];
        knCross(X, U, N);
        // the fist closes round its strap, across the forearm
        knCross(E, y, N), knDot(E, U) < 0 && (E[0] = -E[0], E[1] = -E[1], E[2] = -E[2]), knHand(B, 1, knHt_, y, E);
      } else knArm(B, 1, SL, C, U, F[40], R2, d.fall ? knLimp(d.fall.eL, d.fall.held, R2) : d.offItem === 0 && !bow ? knLoose : knFist), d.fall && knLimped(d.fall.eL, R2), knCross(X, U, N);
    }
    if (d.offBack) knBackItem(d, p2, R2, 22, d.offBack); else { p1.set(C), lifted && (p1[1] += lifted, p1[2] += d.liftZ || 0), knPut(B, 22, knCols(T1, X, U, N), p1, J[22]); }
    // Bow: the string and the arrow. The hand that draws hooks the string, the arrow lies on the bow fist.
    if (bow) {
      // the string breaks where the fingers and the nock of the arrow are, a hand above its middle
      const up = knArrowRest * F[38];
      for (let i = 0; i < 3; i++) p1[i] = E[i] = C[i] - N[i] * back + U[i] * up;
      // The tips of the limbs hang on this bone too (knBow): it grows shorter along the bow as the string comes back, and they come together
      const c = 1 - 0.36 * F[38]; T1[3] *= c, T1[4] *= c, T1[5] *= c, knPut(B, 23, T1, p1, J[23]);
      for (let i = 0; i < 3; i++) G[i] += (E[i] - G[i]) * held, D[i] = U[i];
    }
    knShoulder(SR, -1, p2, R2, G);
    if (both > 0.001) {
      // Both hands on the shaft: if the left cannot come to it, the shaft comes to the left
      let at = F[37];
      E[0] = SL[0] - G[0], E[1] = SL[1] - G[1], E[2] = SL[2] - G[2];
      const along = knDot(E, D), far = Math.sqrt(Math.max(0, knDot(E, E) - along * along)), R = 55;
      if (far > R - 1) { const t = (1 - (R - 1) / far) * both; for (let i = 0; i < 3; i++) G[i] += (E[i] - D[i] * along) * t; }
      const half = Math.sqrt(Math.max(1, R * R - far * far)); at = knClamp(at, along - half, along + half), at = F[37] > 0 ? Math.max(11, at) : Math.min(-11, at);
      edgeOf(E, D, F[28]), knArm(B, -1, SR, G, D, F[41], R2, knGrip(E, d.poled ? 0.8 : 0.5, 0));
      p1[0] = G[0] + D[0] * at, p1[1] = G[1] + D[1] * at, p1[2] = G[2] + D[2] * at;
      if (both < 0.999) { p1[0] = C[0] + (p1[0] - C[0]) * both, p1[1] = C[1] + (p1[1] - C[1]) * both, p1[2] = C[2] + (p1[2] - C[2]) * both; }
      p3.set(knHy_), knArm(B, 1, SL, p1, D, F[40], R2, knGrip(E, d.poled ? 0.8 : 0.5, 0)), knHy_.set(p3);
    } else edgeOf(E, D, F[28]), knArm(B, -1, SR, G, D, F[41], R2, d.fall ? knLimp(d.fall.eR, d.fall.held, R2) : bow ? knString : knGrip(E, 0.5, d.over && F[28] > 1.57 ? 1 : 0)), d.fall && knLimped(d.fall.eR, R2);
    // In the hand the arrow points down the line it will fly
    if (bow) { for (let i = 0; i < 3; i++) p3[i] = G[i] + (p1[i] - G[i]) * Math.min(1, held * 1.7); knCols(T1, X, U, N), knPut(B, 24, T1, p3, J[24]); }
    if (d.mainBack) knBackItem(d, p2, R2, 21, d.mainBack);
    else {
      // The edge of a blade lies under the knuckles, so the wrist turns it
      if (d.blade && both < 0.5) { const y = knHy_, s = knDot(y, D); for (let i = 0; i < 3; i++) E[i] = E[i] * 0.35 - (y[i] - D[i] * s); q = knDot(E, D), E[0] -= D[0] * q, E[1] -= D[1] * q, E[2] -= D[2] * q, knUnit(E); }
      knCross(X, D, E); if (slid) for (let i = 0; i < 3; i++) p1[i] = G[i] - D[i] * slid; else p1.set(G); knPut(B, 21, knCols(T1, X, D, E), p1, J[21]);
      if (d.xbow) { // string and bolt on the stock
        const y = 27 - 25 * F[38], b = 2 - F[43]; p1[0] = G[0] + D[0] * (y + b - 2) + E[0] * 1.6, p1[1] = G[1] + D[1] * (y + b - 2) + E[1] * 1.6, p1[2] = G[2] + D[2] * (y + b - 2) + E[2] * 1.6, knPut(B, 23, T1, p1, J[23]), p1[0] = G[0] + D[0] * b + E[0] * 1.6, p1[1] = G[1] + D[1] * b + E[1] * 1.6, p1[2] = G[2] + D[2] * b + E[2] * 1.6, knPut(B, 24, T1, p1, J[24]);
      }
    }
    // Cloth on a pole flies with the wind and against the march
    if (d.flag) {
      const o = (d.flag === 21 ? 21 : 22) * 12, x = [B[o + 1], B[o + 5], B[o + 9]];
      E[0] = -d.windX, E[1] = 0.25, E[2] = -d.windZ, q = E[0] * x[0] + E[1] * x[1] + E[2] * x[2], E[0] -= x[0] * q, E[1] -= x[1] * q, E[2] -= x[2] * q, knUnit(E), U.set(x), knCross(X, U, E), p1[0] = B[o + 3], p1[1] = B[o + 7], p1[2] = B[o + 11], knPut(B, 24, knCols(T1, X, U, E), p1, J[24]);
    }
    // Legs
    let hi = 0, lo = 0, fh = 0, fl = 0, rh = 0, rl = 0;
    for (const k of [1, -1]) {
      const i = k > 0 ? 11 : 14, f = k > 0 ? 12 : 17, S = knKs_[5], T = knKs_[6];
      knGo(S, p0, R0, J[i], J[0]);
      if (d.seatR) { U[0] = F[f], U[1] = F[f + 1], U[2] = F[f + 2], knGo(T, d.seatO, d.seatR, U, d.spec.joint[0]); } else T[0] = F[f], T[1] = F[f + 1], T[2] = F[f + 2];
      const yaw = F[f + 4] * 0.6 + F[4] * 0.4;
      if (d.fall) { // the sole and the toes stay above the grass
        knEuler(T0, F[f + 3], F[f + 4], 0), knMul(T1, R0, T0); let y = 0;
        for (let c = 0; c < 3; c++) { const v = T1[4] * -8 + T1[7] * (c === 0 ? 19 : c === 1 ? -5 : 8) + T1[1] * (c === 2 ? 4 : 0); y = Math.min(y, v, v + T1[1] * -4); }
        T[1] = Math.max(T[1], (knFloor ?? 0) - y);
      }
      if (d.fall) knChain(B, i, S, T, knLeg1, knLeg2, R0[6] + R0[0] * 0.4 * k, R0[7] + R0[1] * 0.4 * k, R0[8] + R0[2] * 0.4 * k, 1, J, knManBind);
      else knChain(B, i, S, T, knLeg1, knLeg2, Math.sin(yaw) + (d.seatR ? k * 0.62 : k * 0.10), d.seatR ? 0.35 : 0.05, Math.cos(yaw), 1, J, knManBind);
      // How far the thigh swings forward, seen from the hips
      const sy = Math.sin(F[4]), cy = Math.cos(F[4]), sw = d.seatR ? Math.atan2(knKe_[2] - S[2], S[1] - knKe_[1]) : Math.atan2((knKe_[2] - S[2]) * cy + (knKe_[0] - S[0]) * sy, Math.max(4, S[1] - knKe_[1]));
      if (d.fall) { const a = knKe_[0] - S[0], b = knKe_[1] - S[1], c = knKe_[2] - S[2], w = Math.atan2(a * R0[6] + b * R0[7] + c * R0[8], Math.max(4, -(a * R0[3] + b * R0[4] + c * R0[5]))); fh = Math.max(fh, w), fl = Math.min(fl, w); }
      hi = Math.max(hi, sw), lo = Math.min(lo, sw);
      if (d.robe) { const a = Math.atan2((T[2] - S[2]) * cy + (T[0] - S[0]) * sy, Math.max(9, S[1] - T[1])); rh = Math.max(rh, a), rl = Math.min(rl, a); }
      knEuler(T0, F[f + 3], F[f + 4], 0), d.seatR ? (knMul(T1, d.seatR, T0), knPut(B, i + 2, T1, T, J[i + 2])) : d.fall ? (knMul(T1, R0, T0), knPut(B, i + 2, T1, T, J[i + 2])) : knPut(B, i + 2, T0, T, J[i + 2]);
    }
    // Skirts follow the leading and the trailing thigh, the cloak falls behind and lags. A long robe hangs from the knee to the shin.
    if (d.robe) hi = Math.max(hi * 0.72, rh * 0.8) + 0.05, lo = Math.min(lo * 0.72, rl * 0.8) - 0.05;
    knGo(p1, p0, R0, J[17], J[0]);
    if (d.fall) { // from hanging upright to lying round the man
      const g = d.fall.limp, most = 1.0;
      // Cloth does not stretch: where one thigh is far before the other the seams at the sides hold front and back together
      { const a = hi - lo - most, b = fh - fl - most; a > 0 && (hi -= a * 0.45, lo += a * 0.55), b > 0 && (fh -= b * 0.45, fl += b * 0.55); }
      knEuler(T0, -hi * 0.97, F[4], 0), knEuler(R3, -fh * 0.97, 0, 0), knMul(T1, R0, R3), knMid(T0, T0, T1, g), knPut(B, 17, T0, p1, J[17]);
      knEuler(T0, -lo * 0.97, F[4], 0), knEuler(R3, -fl * 0.97, 0, 0), knMul(T1, R0, R3), knMid(T0, T0, T1, g), knPut(B, 18, T0, p1, J[18]);
    } else knEuler(T0, -hi * (d.seatR ? 0.72 : 0.97), F[4], 0), knPut(B, 17, T0, p1, J[17]), knEuler(T0, d.seatR ? 0.2 - lo * 0.8 : -lo * 0.97, F[4], 0), knPut(B, 18, T0, p1, J[18]);
    if (d.cape) {
      const yaw = F[4] + F[7], turn = F[4] + F[7] * 0.85;
      knGo(p1, p2, R2, J[19], J[2]);
      const a = Math.max(0.02, d.capeA, knOverBack(B, p1, yaw, 0, 4), knOverElbow(B, p2, yaw)); let b = Math.max(d.capeB, a * 0.6, d.seatR ? 0 : -lo * 0.75);
      if (d.fall) knEuler(T0, a, yaw, 0), knMid(T0, T0, R2, d.fall.limp), knPut(B, 19, T0, p1, J[19]), knPut(B, 20, T0, knGo(p3, p1, T0, J[20], J[19]), J[20]);
      else knEuler(T0, a, yaw, 0), knPut(B, 19, T0, p1, J[19]), knGo(p3, p1, T0, J[20], J[19]), b = Math.max(b, knOverBack(B, p3, turn, 4, 6)), knEuler(T0, b, turn, d.capeS || 0), knPut(B, 20, T0, p3, J[20]);
    }
  }
  // Weapons and shields slung across the back
  // How far a cloak must stand off so that an elbow behind the back lifts it as a whole
  // How far a cloak that hangs from p must lean out to lie on the back and not in it: a few points of the coat, left and
  // right, seen from where the cloth hangs. The cloak was cut round the man standing, so only the change counts.
  var knBackPts = null;
  function knOverBack(B, p, yaw, from, to) {
    knBackPts ??= [[133, 2, 19], [119, 1, 19], [86, 0, 20]].flatMap(([y, b, j]) => [9.5, -9.5].map((x) => { const w = knWaist(y), z = w[3] - (w[2] + 5) * Math.pow(1 - Math.pow(9.5 / (w[0] + 5), 2.3), 0.435); return [x, y, z, b * 12, Math.atan2(knJoint[j][2] - z, knJoint[j][1] - y)]; }));
    const c = Math.cos(yaw), s = Math.sin(yaw); let a = 0;
    for (let i = from; i < to; i++) {
      const q = knBackPts[i], o = q[3], x = B[o] * q[0] + B[o + 1] * q[1] + B[o + 2] * q[2] + B[o + 3] - p[0], y = B[o + 4] * q[0] + B[o + 5] * q[1] + B[o + 6] * q[2] + B[o + 7] - p[1], z = B[o + 8] * q[0] + B[o + 9] * q[1] + B[o + 10] * q[2] + B[o + 11] - p[2];
      a = Math.max(a, Math.atan2(-(z * c + x * s), Math.max(3, -y)) - q[4] + 0.02);
    }
    return Math.min(a, 1.4);
  }
  function knOverElbow(B, p, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw); let a = 0;
    for (const b of [6, 9]) {
      const o = b * 12, J = knJoint[b], x = B[o] * J[0] + B[o + 1] * J[1] + B[o + 2] * J[2] + B[o + 3] - p[0], y = B[o + 4] * J[0] + B[o + 5] * J[1] + B[o + 6] * J[2] + B[o + 7] - p[1], z = B[o + 8] * J[0] + B[o + 9] * J[1] + B[o + 10] * J[2] + B[o + 11] - p[2];
      a = Math.max(a, Math.atan2(-(z * c + x * s) - 1, Math.max(20, 23 - y)) * knStep(36, 25, Math.abs(x * c - z * s)));
    }
    return Math.min(a, 0.8);
  }
  function knBackItem(d, p2, R2, bone, how) {
    const [, , , , , T0, T1] = knR, X = knV[0], P = knV[1];
    if (how === 2) knEuler(T0, 0, Math.PI, 0.12), X[0] = 0, X[1] = 124, X[2] = -14; else knEuler(T0, 0.05, 0.1, bone === 22 ? 0.4 : 0.75), X[0] = bone === 22 ? 6 : 8, X[1] = 112, X[2] = -19;
    knMul(T1, R2, T0), knGo(P, p2, R2, X, knJoint[2]), knPut(d.B, bone, T1, P, knJoint[bone]);
  }

  // ----- Feet -----
  // A foot that carries weight stays where it stands. When the pose asks for another place it lifts, steps and is put down.
  // Between strides of a walk the gait has the feet, and hands them over when the man stops.
  // How the ankle travels when the sole rolls over the toes (tip > 0) or the heel
  var knRollY = (a) => a > 0 ? 21 * Math.sin(a) - 8.5 * (1 - Math.cos(a)) : -6.6 * Math.sin(a) - 8.5 * (1 - Math.cos(a)), knRollZ = (a) => a > 0 ? 21 * (1 - Math.cos(a)) + 8.5 * Math.sin(a) : 8.5 * Math.sin(a) - 6.6 * (1 - Math.cos(a));
  function knTread(d, F, w, dt) {
    const s = d.tread ??= new Float32Array(16), free = d.tread2 !== 1 || dt < 0 || w > 0.45;
    knKeepFeet(d);
    for (let f = 0; f < 2; f++) {
      const i = f ? 17 : 12, o = f * 8, x = F[i], z = F[i + 2], y = F[i + 4];
      if (free) s[o] = x, s[o + 1] = z, s[o + 2] = y, s[o + 3] = -1;
      else {
        // a foot never stays behind further than a long step
        const ox = x - s[o], oz = z - s[o + 1], gone = Math.sqrt(ox * ox + oz * oz); if (gone > 34) { const q = 1 - 34 / gone; s[o] += ox * q, s[o + 1] += oz * q; }
        const dx = x - s[o], dz = z - s[o + 1], far = Math.sqrt(dx * dx + dz * dz) + Math.abs(y - s[o + 2]) * 9;
        if (s[o + 3] < 0 && far > 3 && (s[(1 - f) * 8 + 3] < 0 || far > 13)) s[o + 3] = 0, s[o + 4] = s[o], s[o + 5] = s[o + 1], s[o + 6] = s[o + 2], s[o + 7] = far;
        if (s[o + 3] >= 0) {
          const t = s[o + 3] = Math.min(1, s[o + 3] + dt / (0.15 + 0.004 * Math.min(40, s[o + 7]))), q = t * t * (3 - 2 * t);
          s[o] = s[o + 4] + (x - s[o + 4]) * q, s[o + 1] = s[o + 5] + (z - s[o + 5]) * q, s[o + 2] = s[o + 6] + (y - s[o + 6]) * q, F[i + 1] += Math.sin(Math.PI * t) * (2.6 + 0.13 * Math.min(45, s[o + 7])), F[i + 3] += Math.sin(Math.PI * t) * 0.10;
          t >= 1 && (s[o + 3] = -1);
        }
      }
      F[i] = s[o], F[i + 2] = s[o + 1], F[i + 4] = s[o + 2];
      // A raised heel turns the foot over its ball, a raised toe over the heel
      const tip = F[i + 3], u = 1 - w;
      F[i + 1] += knRollY(tip) * u, F[i + 2] += knRollZ(tip) * u;
    }
    d.tread2 = 1;
  }

  // ----- One frame of one soldier -----
  var knClock = new Map(), knClockNext = new Map(), knWind = { x: 0.8, z: 0.35 };
  function knKeys(keys, b, out) {
    let i = 0;
    while (i < keys.length - 2 && b > keys[i + 1][0]) i++;
    const [a, P] = keys[i], [c, Q] = keys[i + 1], t = knClamp((b - a) / (c - a)), blow = i === 1, e = blow ? t * t * (1.6 - 0.6 * t) : i === 0 ? t * (2 - t) : t * t * (3 - 2 * t);
    // hips and shoulders go ahead of the hands
    const u = blow ? knClamp(t * 1.5) : t, lead = blow ? u * u * (3 - 2 * u) : e;
    for (let k = 0; k < knN; k++) out[k] = P[k] + (Q[k] - P[k]) * (k < 9 ? lead : e);
  }
  var knLerp = (o, P, t) => { if (t > 0) for (let k = 0; k < knN; k++) o[k] += (P[k] - o[k]) * t; };
  var knHash = (n) => { let s = Math.imul(n ^ 0x5bd1e995, 0x2c1b3c6d); s ^= s >>> 13, s = Math.imul(s, 0x297a2d39); return ((s ^ (s >>> 16)) >>> 0) / 4294967296; };
  var knSharp = false, knCoarse = false; // true while the camera is so close that the fine figures are drawn; so far away that a man is 40 dots high
  function knMove(d, action, t, dist, s, brace, charge, hit0, f) {
    if (d.fall) return;
    const c = d.c, M = knMoves[d.style], b = f ? f.attack ?? -1 : action === "attack" ? (s + zi) % 1 : -1, w = f?.locomotion ?? (action === "walk" || action === "carry" ? 1 : 0), hit = f?.hit ?? hit0 ?? 0, guard = f?.guard ?? 0;
    // Some thirty poses a second are enough for men who only stand and breathe, and from far away for walkers: there a step
    // moves a foot by about one dot between two pictures (not so for a trotting horse). Blows, blocks and shots are shown in full,
    // but not where a man is only some forty dots high.
    if (f && (knCoarse || b < 0 && hit < 0.01 && guard < 0.01) && !f.climbing && !d.guard && d.known && !d.loose && t > d.last && t - d.last < 0.026 && (w < 0.01 || !knSharp && !(d.spec && d.v > 1)) && (action === "idle" || action === "walk" || action === "carry" || action === "attack" && (knCoarse || !M.aim)) && !brace === !d.was) { if (d.beat ??= d.seed & 1) d.beat = 0; else { f.landed = false; return; } }
    d.was = !!brace;
    const step = t - (d.last ?? t), live = f && d.last != null && step >= 0 && step < 0.4, dt = d.dt = live ? step : 0, k7 = live ? 1 - Math.exp(-dt * 7) : 1, fight = action === "attack" || b >= 0 ? 1 : 0, work = action === "gather" || action === "build" ? 1 : 0, heal = action === "heal" ? 1 : 0;
    d.last = t;
    // How far and how fast
    const gone = d.dist == null ? 0 : dist - d.dist, moved = gone >= 0 && gone < 1.2 ? gone : 0;
    d.dist = dist;
    if (dt > 0) d.v = knMix(d.v ?? 0, moved / dt, 1 - Math.exp(-dt * 6)); else d.v ??= w * (d.spec ? 2.4 : 1.7);
    const v = d.v, on = d.spec;
    d.step = on ? knClamp(0.75 + 0.38 * v, 0.85, 2.2) * (d.mount === "elephant" ? 0.92 : 1) : knClamp(0.60 + 0.35 * v, 0.72, 1.62) * d.big;
    if (d.phase == null) d.phase = d.seed * 0.618 + dist / d.step; else if (f) d.phase += moved / d.step; else d.phase = d.seed * 0.618 + dist / d.step;
    // A company keeps step
    if (f && w > 0.6 && !on && d.band && dt > 0) {
      const now = d.phase * knTau, m = knClockNext.get(d.band) || [0, 0], old = knClock.get(d.band);
      m[0] += Math.cos(now), m[1] += Math.sin(now), knClockNext.set(d.band, m);
      if (old && Math.hypot(old[0], old[1]) > 1.5) { let e = Math.atan2(old[1], old[0]) - now + (d.sway - 0.5) * 0.5; e -= Math.round(e / knTau) * knTau, d.phase += knClamp(e / knTau, -0.25, 0.25) * dt * 1.7; }
    }
    if (f) { const foot = Math.floor(d.phase * 2); f.landed = f.lastFoot != null && foot > f.lastFoot && w > 0.34 && moved > 0, f.lastFoot = foot; }
    const war = d.war = knMix(d.war ?? fight, Math.max(fight, brace ? 1 : 0, guard > 0.3 ? 1 : 0), d.bow && !fight && live ? 1 - Math.exp(-dt * 3) : k7), march = d.march = knMix(d.march ?? w * (1 - war), w * (1 - war * 0.9), live ? 1 - Math.exp(-dt * 9) : 1), Q = knQ;
    d.brace = knMix(d.brace ?? 0, brace ? 1 : 0, k7), d.rush = knMix(d.rush ?? 0, charge ? 1 : 0, k7), d.toil = knMix(d.toil ?? work, work, k7), d.pray = knMix(d.pray ?? heal, heal, k7);
    // Standing: weight goes from leg to leg, eyes wander
    const stand = M.stand[d.seed % M.stand.length], T = t + d.seed * 7.31, lean = Math.sin(T * 0.33), side = Math.sign(lean) * knStep(0.15, 0.75, Math.abs(lean)), easy = (1 - w) * (1 - war) * (1 - d.toil);
    Q.set(stand);
    // Nobody stands for minutes like a post: now and then a man takes up another way to stand, one foot after the other
    d.stood = easy > 0.6 ? (d.stood || 0) + dt : 0;
    if (d.stood > 0 && M.stand.length > 1) {
      const long = knLong(d), u = d.stood / long, i = Math.floor(u), n = M.stand.length, q = knClamp((u - i - 1) * long / 1.9 + 1);
      i > 0 && Q.set(M.stand[(d.seed + i) % n]);
      if (q > 0) {
        const N = M.stand[(d.seed + i + 1) % n], a = knStep(0, 0.55, q), b = knStep(0.45, 1, q), m = knStep(0.05, 0.95, q);
        for (let k = 0; k < knN; k++) Q[k] = knMix(Q[k], N[k], k > 11 && k < 17 ? a : k > 16 && k < 22 ? b : m);
        // a weapon turned end for end goes round by the outside, not through the man
        const S = M.stand[(d.seed + i) % n], o = Math.sin(Math.PI * m) * knStep(0.75, -0.3, S[25] * N[25] + S[26] * N[26] + S[27] * N[27]);
        Q[22] -= 4 * o, Q[24] += 5 * o, Q[25] -= 0.85 * o, Q[27] += 0.35 * o;
        if (!on) Q[13] += 4 * Math.sin(Math.PI * a), Q[18] += 4 * Math.sin(Math.PI * b);
      }
    }
    if (!on) Q[0] += side * 3.4 * easy, Q[1] -= Math.abs(side) * 0.5 * easy, Q[5] += side * 0.055 * easy, Q[8] -= side * 0.075 * easy, Q[side > 0 ? 19 : 14] += 5 * Math.abs(side) * easy, Q[side > 0 ? 17 : 12] += (side > 0 ? -3 : 3) * Math.abs(side) * easy;
    const beat = Math.floor(T / 3.1), glance = (knHash(beat + d.seed * 31) - 0.5) * 1.5, held = knHash(beat * 7 + d.seed) > 0.45 ? 1 : 0;
    d.gaze = knMix(d.gaze ?? 0, glance * held * (1 - w * 0.75) * (1 - fight), live ? 1 - Math.exp(-dt * 4.5) : 1);
    knLerp(Q, M.march, march), war > 0.001 && knLerp(Q, M.ready, war * (1 - march * 0.4)), M.brace && knLerp(Q, M.brace, d.brace), M.charge && knLerp(Q, M.charge, Math.max(d.rush, war * 0.55 * w));
    // Blows
    const ranged = M.aim, fresh = b >= 0 && (d.lastB == null || d.lastB < 0 || b < d.lastB - 0.2);
    if (fresh) d.blow = (d.blow || 0) + 1;
    d.lastB = b;
    let quick = 0;
    d.since = b >= 0 ? 0 : (d.since ?? 9) + dt;
    if (ranged) {
      const bow = d.style.endsWith("bow") && !d.xbow, tail = fight ? knClamp(d.since / d.rest) : 1;
      let shot = 1, L = knF;
      const seq = (P, R, e) => { L.set(P), knLerp(L, R, knStep(0, 1, e)); }, clear = (e) => { e > 0 && e < 1 && (e = Math.sin(e * Math.PI), L[22] -= 5 * e, L[24] += 15 * e); } /* the butt goes round the belly */, grab = d.hipQuiver ? M.reachLow : M.reach, way = d.hipQuiver ? M.midLow : M.mid;
      if (fight) {
        if (bow) {
          if (b >= 0 && b < zi) seq(M.nock, M.aim, 0.86 + 0.14 * b / zi), L[38] = 0.86 + 0.14 * knStep(0, 0.3, b);
          else if (b >= 0) { const q = (b - zi) / (1 - zi); shot = 0, q < 0.45 ? (L.set(M.loose)) : seq(M.loose, grab, (q - 0.45) / 0.5), d.P && (d.P[39] = 0); }
          else if (tail < 0.12) seq(grab, grab, 1), shot = 0; else if (tail < 0.22) seq(grab, way, (tail - 0.12) / 0.10); else if (tail < 0.36) seq(way, M.nock, (tail - 0.22) / 0.14); else seq(M.nock, M.aim, 0.86 * knClamp((tail - 0.36) / (0.5 + 0.14 * d.sway)));
        } else {
          if (b >= 0 && b < zi) seq(M.ready, M.aim, 0.6 + 0.4 * b / (zi * 0.6)); else if (b >= 0) { const q = (b - zi) / (1 - zi); shot = 0, q < 0.16 ? seq(M.aim, M.kick, q / 0.16) : (seq(M.kick, M.down, (q - 0.25) / 0.6), clear((q - 0.25) / 0.6)), L[38] = 0; }
          else if (tail < 0.30) shot = 0, seq(M.down, M.pull, d.gun ? 0.5 - 0.5 * Math.cos(tail * 70) : tail / 0.28); else if (tail < 0.55) seq(M.pull, M.ready, (tail - 0.30) / 0.25), clear((tail - 0.30) / 0.25); else seq(M.ready, M.aim, (tail - 0.55) / 0.4);
          d.xbow && tail >= 0.30 && b < 0 && (L[38] = 1);
        }
        knLerp(Q, L, d.style[0] === "r" ? 1 : 1 - 0.9 * march), quick = 1;
      }
      d.shot = fight ? shot : d.xbow ? 1 : war > 0.5 ? 1 : 0;
      d.aim = knMix(d.aim || 0, (f?.aimYaw || 0), live ? 1 - Math.exp(-dt * 12) : 1);
    } else if (b >= 0 && M.moves.length) {
      const keys = M.moves[Math.floor(knHash(d.seed + (d.blow || 0) * 17) * M.moves.length)];
      knKeys(keys, b, knF);
      const env = knStep(0, 0.12, b) * (1 - knStep(0.86, 1, b)), legs = 1 - march;
      for (let k = 0; k < knN; k++) Q[k] += (knF[k] - Q[k]) * env * (k < 22 && k > 11 ? legs : 1);
      quick = 1;
    }
    if (d.style === "throw" || d.style === "sling") d.shot = b < 0 ? (fight ? d.since > d.rest * 0.35 : 1) : b < 0.43 ? 1 : 0;
    if (d.style === "sling" && fight) { const a = t * 15 + d.seed, sw = b >= 0 && b > 0.4 ? Math.max(0, 1 - (b - 0.4) * 3) : 1; Q[22] = -23 + Math.cos(a) * 5 * sw, Q[23] = 184 - 56 * (1 - sw), Q[24] = 8 + Math.sin(a) * 5 * sw + 34 * (1 - sw), Q[25] = -Math.cos(a), Q[26] = 0.20, Q[27] = -Math.sin(a); }
    if (d.style.endsWith("falcon")) { const q = b < 0 ? 0 : knStep(0.18, 0.46, b) * (1 - knStep(0.62, 1, b)); d.lift = q ? q * 62 : 0, d.liftZ = q * 150; }
    // Work: long, heavy strokes
    if (d.toil > 0.01 && M.lift) {
      const q = (t * 1.04 % 1 + 1) % 1, L = knF; q < 0.30 ? (L.set(M.hit), knLerp(L, M.lift, knStep(0, 0.29, q))) : q < 0.575 ? (L.set(M.lift), knLerp(L, M.hit, knStep(0.36, 0.575, q) ** 1.6)) : L.set(M.hit);
      knLerp(Q, L, d.toil), quick = 1;
    }
    d.pray > 0.01 && M.heal && knLerp(Q, M.heal, d.pray);
    // Low pass: weight in every change of pose
    const P = d.P ??= Float32Array.from(Q), rate = d.P0 ? live ? 1 - Math.exp(-dt * (quick ? 30 : d.bow && war > 0.03 ? 5 : 9)) : 1 : 1; // after the last shot a bow sinks, it does not drop
    d.P0 = 1;
    for (let k = 0; k < knN; k++) P[k] += (Q[k] - P[k]) * rate;
    const F = knF; F.set(P);
    // The poses tell where the middle of a strapped shield goes. A shield held by its grip hangs lower on the way; an empty hand stays by the body.
    if (!on && !d.strap && (d.style === "one" || d.style === "spear" || d.style === "throw" || d.style === "sling")) {
      const g = knStep(10, 34, F[31]);
      if (d.offItem) F[30] -= 16 * (1 - g) + 3 * g, F[31] += 2 * (1 - g), F[35] = 0;
      else F[29] = knMix(29, 21, g), F[30] = knMix(91, 112, g), F[31] = knMix(9, 24, g), F[32] = knMix(0.1, 0.45, g), F[33] = knMix(-0.35, -0.2, g), F[34] = knMix(0.93, 0.86, g), F[35] = 0;
    }
    // The right hand of a man with a great axe slides along the haft, a sword gives no more than its hilt
    if (d.style === "two" && F[36] > 0) { if (d.haft) F[43] += Math.max(0, -F[37] + d.haft); else F[37] = Math.max(F[37], d.hilt); }
    // Breath, flinch, raised guard
    const breath = Math.sin(T * 1.7);
    F[6] += 0.010 * breath - 0.20 * hit, F[7] += 0.12 * hit, F[23] += 0.5 * breath, F[30] += 0.4 * breath, F[2] -= 5 * hit, F[1] -= 3 * hit, F[9] += 0.012 * breath + 0.08 * hit, F[10] += d.gaze;
    if (guard > 0.01 && (d.style === "one" || d.style === "spear" || d.style === "r-one")) { const g = Math.min(1, guard * 1.4); F[29] += (4 - F[29]) * g, F[30] += (126 - F[30]) * g, F[31] += (39 - F[31]) * g, F[32] *= 1 - g, F[33] += 0.15 * g, F[34] += (1 - F[34]) * g, F[1] -= 4 * g; }
    // Behind a comrade the long weapon goes over his shoulder
    if (d.behind > 0.01 && d.long && !on) {
      const q = d.behind * war * knStep(0.80, 0.45, Math.abs(F[26])), close = 1 - Math.min(1, Math.abs((d.beside || 0) + 27) / 18);
      F[23] += (159 + 9 * close - F[23]) * q, F[26] += (0.05 + 0.15 * close) * q, F[41] += (0.45 - F[41]) * q, F[40] += (0.10 - F[40]) * q;
    }
    // The point goes to the enemy and not far out of his back: the shaft slides back through the fists, then the arms give
    if (d.stop > 0.01 && d.foe && d.bar && !on && F[27] > 0.6) {
      const out = Math.max(0, F[2] + F[24] + F[27] * (d.bar[1] - F[43] - d.haft) - d.foe) * d.stop * war, back = Math.min(out, d.bar[1] > 200 ? 75 : 42);
      F[43] += back / F[27], F[24] -= Math.min(24, (out - back) * 0.5);
    }
    // Nobody who waits for his moment stands like a statue
    if (!on && war > 0.05 && w < 0.5) {
      const q = war * (1 - w) * (b < 0 ? 1 : 0.35), a = Math.sin(T * 2.1), c = Math.sin(T * 1.37 + 1), e = Math.sin(T * 3.3 + 2);
      F[0] += 1.8 * a * q, F[2] += 1.5 * c * q, F[1] -= (0.6 + 0.7 * e) * q, F[7] += 0.035 * c * q, F[6] += 0.02 * a * q, F[22] += 0.9 * c * q, F[23] += 1.6 * a * q, F[24] += 1.2 * e * q, F[25] += 0.018 * e * q, F[26] += 0.022 * c * q, F[30] += 1.3 * c * q, F[31] += 1.0 * a * q;
    }
    // Walking and running
    const ph = d.phase * knTau;
    if (!on && w > 0.002) {
      const run = knStep(1.75, 2.6, v), u = knMix(0.60, 0.42, run), S = d.step / d.cm, arm = 1 - war;
      F[1] += (-3.6 - 1.6 * run + (1.7 + 1.6 * run) * Math.cos(ph * 2 + 0.5)) * w, F[0] += Math.sin(ph + 0.9) * 2.3 * w, F[5] += Math.sin(ph + 0.9) * 0.045 * w, F[4] += Math.sin(ph) * 0.12 * w, F[7] -= Math.sin(ph) * 0.26 * w * (F[36] > 0.5 ? 0.4 : 1), F[6] += (0.05 + 0.15 * run) * w, F[3] += 0.05 * w, F[9] -= 0.02 * w;
      // Hands swing against the feet; loads sway
      F[24] -= Math.sin(ph) * (4 + 6 * run) * w * arm * (d.style === "two" || d.style === "gun" ? 0.15 : 1), F[23] += Math.cos(ph * 2) * 1.0 * w, F[31] += Math.sin(ph) * (5 + 6 * run) * w * arm * (F[36] > 0.5 ? 0 : d.strap ? 0.2 : 1), F[30] += Math.cos(ph * 2 + 1) * 1.0 * w, F[25] += Math.sin(ph + 0.4) * 0.035 * w, F[27] += Math.cos(ph * 2) * 0.03 * w;
      for (const k of [1, -1]) {
        const i = k > 0 ? 12 : 17; let p = (d.phase + (k > 0 ? 0 : 0.5)) % 1; p < 0 && (p += 1);
        let z, y = 0, tip;
        if (p < u) { const q = p / u; z = S * u * (0.5 - q), tip = -0.34 * (1 - knStep(0, 0.16, q)) + 0.74 * knStep(0.60, 1, q); }
        else { const q = (p - u) / (1 - u), e = q * q * (3 - 2 * q); z = S * u * (e - 0.5), y = Math.sin(Math.PI * Math.pow(q, 0.75)) * (7 + 17 * run), tip = knMix(0.74, -0.34, knStep(0.05, 0.85, q)); }
        // The ankle rises over the ball of the foot, sinks over the heel
        y += knRollY(tip), z += knRollZ(tip);
        F[i] += (k * 7.6 - F[i]) * w, F[i + 1] += (8.5 + y - F[i + 1]) * w, F[i + 2] += (z + 2 - F[i + 2]) * w, F[i + 3] += (tip - F[i + 3]) * w, F[i + 4] += (k * 0.08 - F[i + 4]) * w;
      }
    }
    on ? knRide(d, F, w, t, hit, b) : knTread(d, F, w, live ? dt : -1);
    // Ladders and stone-throwing on the wall
    const climb = f?.climbing;
    d.mainBack = climb && !["one", "dual"].includes(d.style) ? 1 : 0, d.offBack = d.slung ? 2 : climb && c.shield ? 2 : 0;
    if (climb) {
      const a = Math.sin(dist * 6.5), up = (k) => 158 + 16 * k * a;
      F.set(knRest), F[2] = -4, F[6] = 0.12, F[9] = -0.45, F[1] = -4, F[22] = -14, F[23] = up(1), F[24] = 34, F[25] = 1, F[26] = 0.05, F[27] = 0, F[29] = 14, F[30] = up(-1), F[31] = 34, F[32] = 0, F[33] = 0, F[34] = 1, F[35] = Math.PI / 2;
      F[12] = 11, F[13] = 26 - 18 * a, F[14] = 16, F[15] = 0.1, F[17] = -11, F[18] = 26 + 18 * a, F[19] = 16, F[20] = 0.1;
    }
    if (d.guard) {
      const q = b < 0 ? 0.54 : b < zi ? b + 1 - zi : b - zi, down = 1 - knStep(0.04, 0.33, q), stoop = knStep(0, 0.26, q) - knStep(0.29, 0.54, q), raise = knStep(0.58, 0.84, q) - knStep(0.84, 1, q);
      F[6] = 0.12 + 0.75 * stoop - 0.30 * raise + 0.35 * down * (1 - stoop), F[1] = -3 - 16 * stoop, F[22] = -15, F[23] = 118 - 34 * stoop + 52 * raise - 14 * down, F[24] = 32 - 14 * raise + 14 * down, F[25] = 1, F[26] = 0, F[27] = 0, F[36] = 1, F[37] = 30, F[42] = 0, d.stone = q >= 0.27;
    }
    d.bearAt != null && !climb && !d.guard && knBear(d, F, dt); // he carries the standard of the company: 04yzz-stance.js
    d.flag && (d.windX = knWind.x * d.cosA - knWind.z * d.sinA, d.windZ = knWind.x * d.sinA + knWind.z * d.cosA - v * w * 0.85);
    if (d.cape) {
      const a = 0.05 + (on ? 0.42 : 0.08) + (0.06 + 0.09 * v) * w + 0.03 * Math.sin(ph * 2) * w + 0.012 * Math.sin(T * 1.1), g = live ? 1 - Math.exp(-dt * 6) : 1;
      d.capeA = knMix(d.capeA ?? a, Math.max(a, F[6] * -0.4 + 0.05), g), d.capeB = knMix(d.capeB ?? a, a * 1.25 + 0.05 * Math.sin(ph * 2 - 1) * w, g * 0.6), d.capeS = 0.05 * Math.sin(ph + 0.8) * w;
    }
    const cg = 0.05 * Math.sin(ph * 2) * w + 0.03 * Math.sin(T * 1.3) - 0.10 * w; d.crest = knMix(d.crest ?? cg, cg, live ? 0.3 : 1);
    knSolve(d, F), on && knMounted(d), d.F ??= new Float32Array(knN), d.F.set(F), d.loose && knShed(d);
  }

  // ----- Falling -----
  // Between two turns: the columns mix and are set square again
  function knMid(O, A, B, t) {
    const X = knV[4], Y = knV[5], Z = knV[6];
    for (let i = 0; i < 3; i++) X[i] = knMix(A[i], B[i], t), Y[i] = knMix(A[3 + i], B[3 + i], t);
    knUnit(Y); const q = knDot(X, Y); for (let i = 0; i < 3; i++) X[i] -= Y[i] * q;
    return knUnit(X), knCross(Z, X, Y), knCols(O, X, Y, Z);
  }
  var knFallKeys = (() => {
    const R = new Float32Array(9);
    // A leg told by the bend of hip and knee, as seen from the hips, and how far it is spread
    const leg = (h, hr, k, hip, knee, out, pitch, yaw) => {
      knEuler(R, ...hr); const a = Math.sin(out) * k, c = Math.cos(out), q = hip - knee, x = 9 * k + a * (42 + 41.5 * Math.cos(knee)), y = -2 - c * (42 * Math.cos(hip) + 41.5 * Math.cos(q)), z = 42 * Math.sin(hip) + 41.5 * Math.sin(q);
      return [h[0] + R[0] * x + R[3] * y + R[6] * z, 94 + h[1] + R[1] * x + R[4] * y + R[7] * z, h[2] + R[2] * x + R[5] * y + R[8] * z, pitch, yaw * k];
    };
    const K = (set) => { for (const k of ["fl", "fr"]) if (set[k].length === 6) { const [a, b, c, e, f] = set[k]; set[k] = leg(set.h, set.hr, k === "fl" ? 1 : -1, a, b, c, e, f); } return knPose(knRest, set); };
    return [
      // The knees give, the hands reach for the ground, then the face meets it
      [[0.30, K({ h: [2, -30, 2], hr: [0.22, 0.1, 0], s: [0.50, 0.15, 0.1], hd: [0.45, 0, 0], fl: [12, 9, 6, 0.1, 0.2], fr: [-12, 16, -30, 0.8, -0.2], g: [-31, 100, 26], o: [29, 100, 28], n: [0.4, 0.2, 0.9] })], [0.56, K({ h: [2, -54, 8], hr: [0.55, 0.15, 0.05], s: [0.45, 0.2, 0.1], hd: [0.2, 0.2, 0], fl: [12, 12, -36, 1.0, 0.1], fr: [-12, 11, -40, 1.1, -0.1], g: [-30, 118, 42], o: [27, 118, 44], n: [0.3, 0.5, 0.8] })], [0.80, K({ h: [3, -82, 4], hr: [1.53, 0.2, 0.05], s: [0.03, 0.05, 0], hd: [-0.15, 0.85, 0], fl: [-0.02, 0.06, 0.16, 1.05, 0.5, 0], fr: [0.05, 0.55, 0.30, 1.25, 0.5, 0], g: [-40, 156, 12], d: [0.3, 1, 0.1], o: [38, 116, 10], n: [0.2, 0.2, 1] })]],
      // Struck back, flat on the back, one knee up
      [[0.22, K({ h: [0, -8, -12], hr: [-0.22, 0, 0], s: [-0.36, -0.2, 0], hd: [0.4, 0, 0], fl: [12, 14, 20, -0.35, 0.2], fr: [-12, 8.5, -6, 0, -0.3], g: [-40, 122, 28], o: [40, 124, 28], n: [0.4, -0.3, 0.8] })], [0.52, K({ h: [0, -48, -32], hr: [-0.90, 0.05, 0.05], s: [-0.1, -0.1, 0], hd: [0.45, 0, 0], fl: [13, 20, 24, -0.3, 0.2], fr: [-13, 10, 16, 0.4, -0.2], g: [-50, 126, 14], o: [50, 126, 16], n: [0.5, 0, 0.8] })], [0.78, K({ h: [0, -82, -30], hr: [-1.53, 0.1, 0], s: [0.03, 0, 0.06], hd: [0.06, 0.5, 0], fl: [0.04, 0.10, 0.22, 0.35, 0.6, 0], fr: [0.72, 1.35, 0.16, 0.75, 0.2, 0], g: [-50, 128, 0], d: [0.3, -0.2, 1], o: [42, 104, 2], n: [0.2, 0.3, 0.9] })]],
      // Spun round and down on the side, knees drawn up a little
      [[0.28, K({ h: [-5, -18, -3], hr: [0.05, 0.45, 0.28], s: [0.2, 0.45, 0.2], hd: [0.3, 0.3, 0.2], fl: [14, 9, 10, 0, 0.3], fr: [-10, 8.5, -8, 0, 0], g: [-34, 98, 22], o: [22, 110, 30], n: [0.6, 0, 0.8] })], [0.56, K({ h: [-10, -52, -4], hr: [0.12, 0.8, 0.85], s: [0.2, 0.25, 0.12], hd: [0.2, 0.1, 0.1], fl: [20, 12, 14, 0.3, 0.6], fr: [8, 9, -8, 0.3, 0.4], g: [-32, 112, 30], o: [14, 112, 34], n: [0.6, 0.1, 0.8] })], [0.80, K({ h: [-14, -75, -2], hr: [0.10, 0.95, 1.46], s: [0.22, 0.05, 0.10], hd: [0.15, 0, 0.32], fl: [0.78, 1.15, -0.08, 0.5, 0, 0], fr: [0.40, 0.80, 0.02, 0.6, 0, 0], g: [-6, 146, 40], d: [0.2, 0.6, 0.8], o: [6, 112, 36], n: [0.5, 0.1, 0.8] })]],
    ];
  })();
  // What touches the ground first when a man lies down: bone, point, thickness of flesh and coat
  var knLying = [[0, 8, 94, 0, 12], [0, -8, 94, 0, 12], [1, 0, 110, 0, 12], [2, 9, 131, 0, 13], [2, -9, 131, 0, 13], [5, 17.4, 142.4, -1, 9.3], [8, -17.4, 142.4, -1, 9.3], [4, 0, 172, 1, 11.5]];
  // The bone goes with a hand as if it were still held
  function knFollow(B, b, h, H0, B0) {
    const o = b * 12, a = h * 12, M = knR[6];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) M[c * 3 + r] = B[a + r * 4] * H0[c * 4] + B[a + r * 4 + 1] * H0[c * 4 + 1] + B[a + r * 4 + 2] * H0[c * 4 + 2];
    const x = H0[3], y = H0[7], z = H0[11];
    for (let r = 0; r < 3; r++) {
      const p = B[a + r * 4 + 3] - (M[r] * x + M[3 + r] * y + M[6 + r] * z);
      for (let c = 0; c < 4; c++) B[o + r * 4 + c] = M[r] * B0[o + c] + M[3 + r] * B0[o + 4 + c] + M[6 + r] * B0[o + 8 + c] + (c === 3 ? p : 0);
    }
  }
  var knThrow = 132, knOut1 = [-0.75, 0.55, -0.35], knOut2 = [-0.45, 0.88, 0.12], knOutG = [-46, 132, 14];
  // How long this man stands in one way, in seconds
  function knLong(d) { return 22 + 20 * knHash(d.seed * 13 + 5); }
  function knFall(d, e, variant = 0) {
    d.guard && knGuard(d, false);
    const B = d.B, u = knClamp(e);
    if (!d.fall) {
      // Where arms and hands are at this moment, told from the chest
      const s = d.fall = { from: Float32Array.from(d.F || knRest), kind: (d.seed + variant) % 3, side: (d.seed >> 2) & 1 ? 1 : -1, B0: Float32Array.from(B), yaw: (d.sway - 0.5) * 1.1 }, A = s.from, J = knJoint, W = knManBind, S = B, X = knV[4], Y = knV[5], Z = knV[6];
      const at = (b, p) => [0, 4, 8].map((r) => S[b * 12 + r] * p[0] + S[b * 12 + r + 1] * p[1] + S[b * 12 + r + 2] * p[2] + S[b * 12 + r + 3]), turn = (b, v) => [0, 4, 8].map((r) => S[b * 12 + r] * v[0] + S[b * 12 + r + 1] * v[1] + S[b * 12 + r + 2] * v[2]), chest = (v) => [0, 1, 2].map((c) => S[24 + c] * v[0] + S[28 + c] * v[1] + S[32 + c] * v[2]), less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], p2 = at(2, J[2]);
      for (const k of [1, -1]) {
        const i = k > 0 ? 5 : 8, T = at(i + 2, J[i + 2]), y = turn(i + 2, W.subarray((i + 2) * 9 + 3, (i + 2) * 9 + 6)), z = turn(i + 2, W.subarray((i + 2) * 9 + 6, (i + 2) * 9 + 9)), g = chest(less(T.map((v, c) => v - y[c] * knPalm), p2)), D = chest(z);
        for (let c = 0; c < 3; c++) g[c] += J[2][c];
        const E = chest(less(at(i + 1, J[i + 1]), at(i, J[i]))); k > 0 ? s.eL = E : s.eR = E;
        if (k < 0) A.set(g, 22), A.set(D, 25);
        else { const q = D[1] < 0 ? -1 : 1, n = [-D[0] * D[1], 1 - D[1] * D[1], -D[2] * D[1]]; Math.hypot(...n) < 0.05 && (n[0] = 0, n[1] = -D[2], n[2] = D[1]), A.set(g, 29), A.set(n, 32), A[35] = q < 0 ? Math.PI : 0; }
      }
      A[36] = A[38] = A[39] = A[42] = 0, A[40] = A[41] = 0;
    }
    const s = knFalling = d.fall;
    d.shot = 0, d.mainBack = 0, d.offBack = d.slung || d.bear > 0.5 ? 2 : 0, d.lift = 0, d.stone = false;
    const F = knF, keys = knFallKeys[d.spec ? 1 : s.kind], ease = (t) => t * t * (2.2 - 1.2 * t);
    let a = 0, A = s.from, i = 0;
    while (i < 2 && u > keys[i][0]) a = keys[i][0], A = keys[i][1], i++;
    const q = knClamp((u - a) / (keys[i][0] - a)), f = i === 2 ? ease(q) : i === 0 ? q * (2 - q) * 0.6 + q * 0.4 : q;
    for (let k = 0; k < knN; k++) F[k] = A[k] + (keys[i][1][k] - A[k]) * f;
    F[36] = F[38] = F[39] = F[42] = F[43] = 0, F[40] = F[41] = 0, s.held = 1 - knStep(0, 0.34, u), s.limp = knStep(0.02, 0.45, u); F[43] = s.from[43] * (1 - knStep(0.1, 0.6, u)); // the fist does not jump along the shaft
    s.sink = 1 - Math.exp(-9 * Math.max(0, u - (s.at || 0))), s.at = u;
    // A hand that was above the head comes down in front of the shoulder, not through it
    for (const [h, x] of [[22, -1], [29, 1]]) { const o = knStep(165, 185, s.from[h + 1]) * Math.sin(Math.PI * knStep(0, 0.6, u)); F[h] += 6 * x * o, F[h + 2] += 15 * o; }
    // A great sword or a great axe stood before his breast: it goes out to his right as he goes down, not through him
    if (d.style === "two" || d.style === "tool") { const o = knStep(0, 0.16, u) * (1 - knStep(0.4, 0.95, u)); F[22] -= 11 * o, F[24] += 18 * o, F[25] += 0.4 * o, F[27] -= 0.4 * o; }
    F[1] += Math.sin(Math.PI * knStep(0.80, 1, u)) * 1.6;
    // A rider throws up his arm: the weapon goes out to the side, not through the neck of his horse
    if (d.spec) { const o = knStep(0, 0.14, u), D = d.long ? knOut2 : knOut1; for (let r = 0; r < 3; r++) F[25 + r] = knMix(F[25 + r], D[r], o), F[22 + r] = knMix(F[22 + r], knOutG[r], o * (1 - knStep(0.3, 0.6, u))); }
    const haft = d.haft, bar = d.bar; d.haft = 0, d.bar = null, knFloor = 0;
    // The ground carries the man: he is lifted until nothing of his body lies in it
    const rest = () => {
      knSolve(d, F); let up = 0;
      for (const [b, x, y, z, r] of knLying) { const o = b * 12 + 4; up = Math.max(up, knFloor + r - 2.6 - (B[o] * x + B[o + 1] * y + B[o + 2] * z + B[o + 3])); }
      up > 0.05 && (F[1] += up, knSolve(d, F));
    };
    if (d.spec) {
      knTopple(d, s, u);
      // The rider goes over the side
      const m = -s.side, g = knStep(0.16, 0.80, u), R = d.fallR ??= new Float32Array(9), P = d.fallP ??= new Float32Array(3), h = s.seatP;
      knEuler(R, 0, m * 0.45 * g, 0), P[0] = knMix(h[0], m * knThrow, g), P[1] = knMix(h[1], 94, g) + Math.sin(Math.PI * g) * 22, P[2] = knMix(h[2], 6, g); // clear of the hooves
      const seat = d.seatR; d.seatR = null, d.fall.on = 1, knFloor = 94 - P[1];
      for (const k of [1, -1]) { const j = k > 0 ? 12 : 17; F[j + 1] = knMix(20, F[j + 1], g); }
      rest(), d.seatR = seat;
      // Carry the whole man from the saddle to where he lies
      for (let b = 0; b < 26; b++) { if (b === 21 || b === 22 && d.offItem) continue; knCarry(B, b, R, P); }
    } else rest();
    knFloor = null, d.haft = haft, d.bar = bar;
    // An item stays in the fist for a moment, slips out of it and comes to rest on the ground
    const drop = (bone, hand, at, D, N, a, b, lo, hi, side) => {
      const o = bone * 12, keep = (y, Yy, Xy) => Math.max(0, 0.5 - Math.min(Yy * lo, Yy * hi) + Math.abs(Xy) * side - y);
      if (u <= a || !s["r" + bone]) { knFollow(B, bone, hand, s.B0.subarray(hand * 12, hand * 12 + 12), s.B0), s["r" + bone] = Float32Array.from(B.subarray(o, o + 12)); if (u <= a) { const j = knJoint[bone]; B[o + 7] += keep(B[o + 4] * j[0] + B[o + 5] * j[1] + B[o + 6] * j[2] + B[o + 7], B[o + 5], B[o + 4]) * Math.min(1, u * 8); return; } }
      const S = s["r" + bone], q = knClamp((u - a) / (b - a)), t = q * (2 - q), X = knV[4], Y = knV[5], Z = knV[6], P = knV[7], j = knJoint[bone];
      for (let r = 0; r < 3; r++) { const p0 = S[r * 4] * j[0] + S[r * 4 + 1] * j[1] + S[r * 4 + 2] * j[2] + S[r * 4 + 3]; Y[r] = knMix(S[1 + r * 4], D[r], t), Z[r] = knMix(S[2 + r * 4], N[r], t), P[r] = knMix(p0, at[r], r === 1 ? q * q : t); }
      knUnit(Y); const m = knDot(Z, Y); for (let r = 0; r < 3; r++) Z[r] -= Y[r] * m; knUnit(Z), knCross(X, Y, Z);
      P[1] += keep(P[1], Y[1], X[1]), knPut(B, bone, knCols(knR[7], X, Y, Z), P, j);
    };
    // What a rider lets go of falls on its own side: beyond him, or behind the back of the horse. Nothing crosses the horse.
    const ride = d.spec ? -s.side : 0, near = ride > 0;
    d.mainItem && drop(21, 10, ride ? [near ? -140 : d.long ? -196 : -178, d.long ? 2.4 : 2, d.long ? -30 : 22] : [-42, d.long ? 2.4 : 2, d.long ? -20 : 26], [0.35 * s.side, 0.004, d.long ? 0.94 : 0.8], d.xbow ? [0.05, 1, 0] : [d.flatEdge ? 0.9 : 0.05, 0.05, -0.3], d.long ? 0.05 : 0.20, 0.70, bar ? bar[0] : d.style === "sling" ? -50 : -16, bar ? bar[1] : 72, d.xbow ? 36 : 3);
    d.offItem && !d.slung && drop(22, d.strap ? 6 : 7, ride ? [near ? 196 : 142, d.round ? 0.5 : 2.5, -8] : [d.round ? 60 : 48, d.round ? 0.5 : 2.5, -8], [0.5, d.round ? 0.08 : 0.02, 0.86], d.round ? [0.05, 1, 0] : [0.95, 0.02, -0.4], 0.24, 0.74, d.bow ? -76 : d.round ? -36 : -14, d.bow ? 76 : d.round ? 36 : 40, d.round ? 24 : 3);
    if (d.style.endsWith("bow") && !d.xbow) for (const b of [23]) { const o = 22 * 12, y = knV[8]; for (let r = 0; r < 3; r++) y[r] = B[o + 3 + r * 4] - B[o + 2 + r * 4] * 13; for (let r = 0; r < 12; r++) B[b * 12 + r] = B[o + r]; for (let r = 0; r < 3; r++) B[b * 12 + 3 + r * 4] = y[r]; }
    if (d.xbow) { const o = 21 * 12; for (let r = 0; r < 12; r++) B[23 * 12 + r] = B[o + r]; for (let r = 0; r < 3; r++) B[23 * 12 + 3 + r * 4] += B[o + 1 + r * 4] * 27 + B[o + 2 + r * 4] * 1.6; }
    if (d.flag) { const o = (d.flag === 21 ? 21 : 22) * 12; for (let r = 0; r < 12; r++) B[24 * 12 + r] = B[o + r]; }
    d.loose && knShed(d);
  }
  // bone = move(R, P) after its own matrix, about the standing point (0, 94, 0)
  function knCarry(B, b, R, P) {
    const o = b * 12, M = knR[7], x = knV[9];
    for (let c = 0; c < 4; c++) { const a = B[o + c], e = B[o + 4 + c] - (c === 3 ? 94 : 0), z = B[o + 8 + c]; x[0] = R[0] * a + R[3] * e + R[6] * z, x[1] = R[1] * a + R[4] * e + R[7] * z, x[2] = R[2] * a + R[5] * e + R[8] * z; B[o + c] = x[0] + (c === 3 ? P[0] : 0), B[o + 4 + c] = x[1] + (c === 3 ? P[1] : 0), B[o + 8 + c] = x[2] + (c === 3 ? P[2] : 0); }
  }
