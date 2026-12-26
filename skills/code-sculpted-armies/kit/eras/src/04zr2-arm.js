  // ===== Eras: the arm =====
  // The medieval arm (knArm) lays a fist on a shaft and does not ask whether a wrist can do that. Here shoulder, elbow, forearm and wrist are found
  // together: the elbow swings round the line from shoulder to hand, the hand turns round what it holds and lets it lie more or less aslant in the
  // palm, until no joint is bent further than a man can and no elbow stands in the ribs.
  //   grip G: the middle of the fist. a: the bar in it, towards the thumb. e: where the knuckles look (away from the forearm). pole: where the elbow
  //   would like to be. hold: how fast the hand is bound: 0 nothing in it, 1 round a grip it may turn about, 3 on the pistol grip, the finger at the trigger
  // Angles in radians: back (+) or in (-), thumb side (+) or little finger side (-), palm up (+) or down (-) from the thumb upward. The limits are in eras/tools/hands.mjs, here a little inside them
  // What hangs or is held on bones 17 and 18 is built 300 cm up. Those bones carry the skirt of a coat, and the shader pushes every skirt below 94 cm off the legs:
  // a shell near a thigh was bent out of shape. Whoever sets such a bone gives rfHigh as its joint
  var rfHigh = [0, 300, 0];
  function rfHi(build) { return (p) => { const from = p.P.length / 3; build(p); for (let i = from; i < p.P.length / 3; i++) if (p.K[i * 4] === 17 || p.K[i * 4] === 18) p.P[i * 3 + 1] += 300; }; }
  var rfBend = { out: [-0.80, 0.86], side: [-0.52, 0.27], turn: [-1.30, 1.30] }, rfSlant = [0.20, 0.08]; // slant: how far from square a bar lies in the fist as it is sculpted (left, right)
  var rfCupSlant = 0.52; // the hand under a fore-end: the gun lies across the palm from the heel to the forefinger
  // What else is in the way of an arm: rods with a thickness (the gun, his thighs). How deep the piece a-b of the arm lies in rod r, squared
  function rfInWay(a, b, W, thick) {
    let sum = 0; for (const [c, e, r] of W) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - c[0], vy = e[1] - c[1], vz = e[2] - c[2], wx = a[0] - c[0], wy = a[1] - c[1], wz = a[2] - c[2], A = ux * ux + uy * uy + uz * uz + 1e-6, V = vx * vx + vy * vy + vz * vz + 1e-6, f = vx * wx + vy * wy + vz * wz, g = ux * wx + uy * wy + uz * wz, m = ux * vx + uy * vy + uz * vz, D = A * V - m * m; let s = D > 1e-4 ? (m * f - g * V) / D : 0; s = s < 0 ? 0 : s > 1 ? 1 : s; let t = (m * s + f) / V; if (t < 0) t = 0, s = -g / A; else if (t > 1) t = 1, s = (m - g) / A; s = s < 0 ? 0 : s > 1 ? 1 : s; const x = wx + ux * s - vx * t, y = wy + uy * s - vy * t, z = wz + uz * s - vz * t, d = r + thick - Math.sqrt(x * x + y * y + z * z); if (d > 0) sum += d * d; }
    return sum;
  }
  function rfArmTry(q, u, o) { // u: elbow round the line, hand round the bar, bar aslant in the fist
    const { k, S, a, n, w, R } = q, c1 = Math.cos(u[1]), s1 = Math.sin(u[1]), N = [n[0] * c1 + w[0] * s1, n[1] * c1 + w[1] * s1, n[2] * c1 + w[2] * s1], b = q.slant + u[2], cb = Math.cos(b), sb = Math.sin(b);
    const Y = [N[0] * cb - a[0] * sb, N[1] * cb - a[1] * sb, N[2] * cb - a[2] * sb], Z = [a[0] * cb + N[0] * sb, a[1] * cb + N[1] * sb, a[2] * cb + N[2] * sb], G = q.G, T = [G[0] + Y[0] * knPalm, G[1] + Y[1] * knPalm, G[2] + Y[2] * knPalm];
    let dx = T[0] - S[0], dy = T[1] - S[1], dz = T[2] - S[2], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-3; dx /= l, dy /= l, dz /= l; const L = l < 17 ? 17 : l > 53.9 ? 53.9 : l, m = (knArm1 * knArm1 - knArm2 * knArm2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0.3, knArm1 * knArm1 - m * m));
    const P = q.P, r = P[0] * dx + P[1] * dy + P[2] * dz; let p0 = P[0] - dx * r, p1 = P[1] - dy * r, p2 = P[2] - dz * r; const pl = Math.sqrt(p0 * p0 + p1 * p1 + p2 * p2) || 1e-3; p0 /= pl, p1 /= pl, p2 /= pl;
    const c0 = Math.cos(u[0]), s0 = Math.sin(u[0]), x0 = p0 * c0 + (dy * p2 - dz * p1) * s0, x1 = p1 * c0 + (dz * p0 - dx * p2) * s0, x2 = p2 * c0 + (dx * p1 - dy * p0) * s0;
    const E = [S[0] + dx * m + x0 * h, S[1] + dy * m + x1 * h, S[2] + dz * m + x2 * h], T2 = [S[0] + dx * L, S[1] + dy * L, S[2] + dz * L], f0 = (E[0] - T2[0]) / knArm2, f1 = (E[1] - T2[1]) / knArm2, f2 = (E[2] - T2[2]) / knArm2;
    const X0 = Y[1] * Z[2] - Y[2] * Z[1], X1 = Y[2] * Z[0] - Y[0] * Z[2], X2 = Y[0] * Z[1] - Y[1] * Z[0], fx = (f0 * X0 + f1 * X1 + f2 * X2) * k, fy = f0 * Y[0] + f1 * Y[1] + f2 * Y[2], fz = f0 * Z[0] + f1 * Z[1] + f2 * Z[2];
    const out = Math.atan2(fx, fy), side = Math.asin(fz < -1 ? -1 : fz > 1 ? 1 : fz);
    // the thumb against the hinge of the elbow, seen along the forearm
    const h0 = (dy * x2 - dz * x1) * k, h1 = (dz * x0 - dx * x2) * k, h2 = (dx * x1 - dy * x0) * k, t0 = Z[0] - f0 * fz, t1 = Z[1] - f1 * fz, t2 = Z[2] - f2 * fz, sn = (h1 * t2 - h2 * t1) * f0 + (h2 * t0 - h0 * t2) * f1 + (h0 * t1 - h1 * t0) * f2; let turn = Math.atan2(sn * k, h0 * t0 + h1 * t1 + h2 * t2) + Math.PI / 2; if (turn > Math.PI) turn -= 2 * Math.PI;
    const B = rfBend, x = (v, [lo, hi]) => v < lo ? (lo - v) * (lo - v) : v > hi ? (v - hi) * (v - hi) : 0, H = q.hold;
    let cost = 60 * x(out, B.out) + 110 * x(side, B.side) + 40 * x(turn, B.turn) + 0.25 * out * out + 0.5 * side * side + 0.10 * turn * turn + 0.22 * u[0] * u[0] + (0.10 + 0.9 * H) * u[1] * u[1] + (0.10 + 7 * H) * u[2] * u[2] + 0.02 * (L - l) * (L - l);
    // elbow and forearm beside the ribs, not in them; and not in the grass
    for (let i = -1; i < 3; i++) { const s = i < 0 ? 0.35 : i * 0.42, V = i < 0 ? S : T2, ex = E[0] + (V[0] - E[0]) * s - q.C[0], ey = E[1] + (V[1] - E[1]) * s - q.C[1], ez = E[2] + (V[2] - E[2]) * s - q.C[2], by = R[3] * ex + R[4] * ey + R[5] * ez; if (by < -44 || by > 20) continue; const bx = (R[0] * ex + R[1] * ey + R[2] * ez) / (q.wide + 4.4), bz = (R[6] * ex + R[7] * ey + R[8] * ez - 0.5) / (q.deep + 3.6), v = bx * bx + bz * bz; if (v < 1) cost += 16 * (1 - v) * (1 - v); }
    if (q.way.length) { const u1 = [E[0] + (S[0] - E[0]) * 0.55, E[1] + (S[1] - E[1]) * 0.55, E[2] + (S[2] - E[2]) * 0.55], f_ = [E[0] + (T2[0] - E[0]) * q.near, E[1] + (T2[1] - E[1]) * q.near, E[2] + (T2[2] - E[2]) * q.near]; cost += 0.10 * (rfInWay(E, u1, q.way, 5.2) + rfInWay(E, f_, q.way, 4.4)); }
    if (E[1] < 5.4) cost += 0.12 * (5.4 - E[1]) * (5.4 - E[1]); { const up = R[3] * (E[0] - S[0]) + R[4] * (E[1] - S[1]) + R[5] * (E[2] - S[2]); if (up > -9 && !q.high) cost += 0.009 * (up + 9) * (up + 9); const high = E[1] - S[1]; if (high > -8 && !q.high) cost += 0.010 * (high + 8) * (high + 8); } // (an elbow above the shoulder is for throwing)
    if (o) o.Y = Y, o.Z = Z, o.E = E, o.T = T2, o.P = [x0, x1, x2], o.D = [dx, dy, dz], o.out = out, o.side = side, o.turn = turn, o.off = [T2[0] - T[0], T2[1] - T[1], T2[2] - T[2]]; return cost;
  }
  var rfVestWide = 19.5; // half the breadth of a man in his vest
  // The gun from butt to magazine for the arm that does not lie along it, and both thighs as they stood a moment ago
  function rfWayOf(r, B, k, hold) {
    const W = [], J = knJoint, at = (i) => [0, 4, 8].map((q) => B[i * 12 + q] * J[i][0] + B[i * 12 + q + 1] * J[i][1] + B[i * 12 + q + 2] * J[i][2] + B[i * 12 + q + 3]), O = r.out, g = r.gun;
    if (O.G && O.W && !r.stow && g.low?.length && !(r.crew && !r.crewGun)) { const p = (q) => rfAdd(O.G, rfV(O.W, ...q)); W.push([p([0, g.butt[1], g.butt[2]]), p([0, k > 0 ? 8 : -5, 7]), 3.4]); if (k < 0 && g.mag[1] < 0) W.push([p([0, g.mag[1], 2]), p([0, g.mag[1], -12]), 2.6]); }
    if (B[11 * 12] || B[11 * 12 + 1] || B[11 * 12 + 2]) for (const i of [11, 14]) { const a = at(i), b = at(i + 1); W.push([rfMix(a, b, 0.25), b, 7.4]), W.push([b, rfMix(b, at(i + 2), 0.6), 5.4]); }
    return W;
  }
  var rfArmLast = {}; // what the last arm came to, for whoever holds something in that hand
  function rfArm(d, k, S, G, a, e, R, C, pole, hold, dt) {
    const r = d.rf, B = d.B, i = k > 0 ? 5 : 8, J = knJoint, F = knManBind, now = (r.arms ??= [null, null]), side = k > 0 ? 0 : 1; a = rfNorm(a); let n = rfAdd(e, a, -rfDot(e, a)); n = rfLen(n) < 0.05 ? rfNorm(rfAdd(rfAdd(S, G, -1), a, -rfDot(rfAdd(S, G, -1), a))) : rfNorm(n).map((v) => -v);
    const q = { k, S, G, a, n, w: rfX(a, n), R, C, P: rfAdd(pole, S, -1), hold, wide: rfVestWide, deep: r.crew ? 12.5 : 16, way: rfWayOf(r, B, k, hold), near: hold > 0.4 ? 0.62 : 0.8, slant: r.gun.cup && k > 0 ? rfCupSlant : rfSlant[side], high: G[1] > S[1] + 6 }, old = now[side], u = old ? [...old] : [0, 0, 0];
    let best = rfArmTry(q, u); if (!old) for (const p of [-1.4, -0.7, 0, 0.7, 1.4]) for (const t of [-0.9, 0, 0.9]) { const v = [p, t * Math.min(1, 1.2 / (0.4 + hold)), 0], c = rfArmTry(q, v); if (c < best) best = c, u[0] = v[0], u[1] = v[1], u[2] = 0; }
    { const z = [0, 0, 0], c = rfArmTry(q, z); if (c < best * 0.6 - 0.05) best = c, u[0] = u[1] = u[2] = 0; } // (back home once there is room again)
    for (const step of old ? [0.16, 0.05, 0.015] : [0.4, 0.16, 0.05, 0.015]) for (let more = 3; more--;) { let went = false; for (let c = 0; c < 3; c++) for (const s of [step, -step]) { const v = u[c]; u[c] = v + s; if (c === 2 && hold > 0.5 && Math.abs(u[2]) > 0.34) { u[c] = v; continue; } const x = rfArmTry(q, u); if (x < best - 1e-6) { best = x, went = true; break; } u[c] = v; } if (!went) break; }
    if (old && dt) { const m = 1 - Math.exp(-dt * 32), most = [11, 14, 10]; for (let c = 0; c < 3; c++) u[c] = old[c] + knClamp((u[c] - old[c]) * m, -most[c] * dt, most[c] * dt); }
    now[side] = u; const o = {}; rfArmTry(q, u, o);
    // To the bones. The roll of the hand is shared between shoulder, elbow and wrist
    const { Y, Z, E, T } = o, up = rfNorm(rfAdd(S, E, -1)), fo = rfNorm(rfAdd(E, T, -1)), H = rfNorm(rfX(o.D, o.P)), f = i * 9, vec = (j) => rfV(R, F[f + j], F[f + j + 1], F[f + j + 2]), b = vec(3); let X = vec(0), t = rfDot(X, up) / Math.max(0.08, 1 + rfDot(b, up)); X = rfAdd(X, rfAdd(b, up), -t);
    X = rfAdd(H, X, rfDot(X, H) < -0.6 ? 0.25 : 0.6), X = rfNorm(rfAdd(X, up, -rfDot(X, up))), knPutFrame(B, i, X, up, rfX(X, up), S, J[i], F, f);
    const Xh = rfX(Y, Z); knPutFrame(B, i + 2, Xh, Y, Z, T, J[i + 2], F, f + 18);
    X = rfNorm(rfAdd(Xh, fo, -rfDot(Xh, fo))), X = rfAdd(H, X, rfDot(X, H) < -0.7 ? 0.3 : 0.9), X = rfNorm(rfAdd(X, fo, -rfDot(X, fo))), knPutFrame(B, i + 1, X, fo, rfX(X, fo), E, J[i + 1], F, f + 9);
    const cb = Math.cos(q.slant), sb = Math.sin(q.slant); rfArmLast = { a: [0, 1, 2].map((c) => Z[c] * cb - Y[c] * sb), e: [0, 1, 2].map((c) => -(Y[c] * cb + Z[c] * sb)), o, cost: best };
    return rfAdd(G, o.off);
  }
