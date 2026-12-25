  // ===== A weapon gives everybody a wide berth =====
  // The poses are forged for one man alone. In a company somebody stands beside him, behind him, before him, and a horse is broad: a pike of
  // 3.7 m went through comrades and their horses in every seventh picture of a fight. No table of poses can know that, so here the weapon itself
  // looks where bodies are and turns aside, or up, by as little as it takes (gvTurn, called by knSolve when grip and direction are known, before
  // the arms are laid on it: hands, elbows and shoulders follow by themselves). The rules never hear of it.
  // Everybody is a post: a man 21 cm thick with a head on it, a mount three posts along its back and its rider. In his own units, 1 = 1 cm of a man of 178.
  var gvMost = 8, gvYaws = [0, 9, -9, 18, -18, 30, -30, 45, -45].map((a) => a / 57.3), gvUps = [0, 10, 22, 38, 55].map((a) => a / 57.3), gvPost = new Float32Array(gvMost * 3 * 5), gvN = 0, gvU = new Float32Array(3);
  // All his fields at once and in one order (knKnow): added one by one, in another order on every man, they made each pose of everybody a third dearer
  function gvKnow(d) {
    d.gvL = null, d.gvM = d.gvAsk = d.gvBeat = d.gvN = 0, d.gvBlow = d.gvFor = -1, d.gvKind = 0, d.gvX = d.gvZ = d.gvY = d.gvUp = d.gvToY = d.gvToUp = d.gvLean = 0, d.gvG = d.gvW = undefined, d.gvS = new Float32Array(18), d.gvT = new Float32Array(3), d.cross = null, d.away = -1, d.gvN = gvTurns++ & 3, d.gvBroad = d.pieces.some((q) => /^tack.*"(trapper|bard)":[1-9]/.test(q.piece.key)) ? 22.5 : 16.5; // (half as thick as the neck of his horse, with its cloth)
  }
  // Who stands within reach of it? Asked seven times a second (idle men: three times). x, z: where he stands in the picture
  function gvLook(d, g, W, X, Z, i0, j0, game) {
    const c = knCrowd, idle = (d.war || 0) < 0.05;
    if ((c.tick + g.id) % (idle ? 20 : 8) === 0 || d.gvL === null) {
      const L = d.gvL ??= new Float32Array(gvMost * 5), P = W.pos, far = Math.max(d.bar[1], -d.bar[0]) * d.cm + 0.45, r = far > 1.55 ? 2 : 1, aim = g.swing && !g.swing.spent ? g.swing.to : g.focus || g.target; let n = 0;
      for (let i = i0 - r; i <= i0 + r; i++) for (let j = j0 - r; j <= j0 + r; j++) for (let men = 1; men >= 0; men--) for (let e = (men ? W.men : W.mounts)[knCell(i, j)]; e >= 0; e = W.next[e]) {
        if (W.id[e] === g.id) continue;
        const ex = P[e * 4] - X, ez = P[e * 4 + 1] - Z, l2 = ex * ex + ez * ez; if (l2 > far * far || l2 < 0.02) continue;
        const foe = W.team[e] !== g.team && !game.friendly(W.team[e], g.team); if (foe && (W.id[e] === aim || W.id[e] === d.markOf)) continue; // (him it is meant for)
        let o = n; if (n === gvMost) { o = 0; let m = 0; for (let k = 0; k < n; k++) { const x = L[k * 5] - X, z = L[k * 5 + 1] - Z, q = x * x + z * z; q > m && (m = q, o = k); } if (l2 >= m) continue; } else n++;
        o *= 5, L[o] = P[e * 4], L[o + 1] = P[e * 4 + 1], L[o + 2] = P[e * 4 + 2], L[o + 3] = P[e * 4 + 3], L[o + 4] = W.kind[e] + (foe ? 10 : 0);
      }
      d.gvM = n, d.gvAsk = 1;
    }
    d.gvX = X, d.gvZ = Z;
  }
  // The posts as he sees them: across, ahead, thickness, height, weight
  function gvPosts(d) {
    const L = d.gvL, P = gvPost, c = d.cosA, s = d.sinA, k = 1 / (d.cm * d.big * d.wide); gvN = 0;
    for (let i = 0; i < d.gvM; i++) {
      const o = i * 5, foe = L[o + 4] > 9, kind = L[o + 4] - (foe ? 10 : 0), D = knDisc[kind];
      for (let u = 0; u < D.length; u += 2) {
        const x = L[o] + L[o + 2] * D[u] - d.gvX, z = L[o + 1] + L[o + 3] * D[u] - d.gvZ, q = gvN++ * 5;
        P[q] = (x * c - z * s) * k, P[q + 1] = (x * s + z * c) * k, P[q + 2] = (kind ? D[u + 1] * k * 0.95 : 21) + (d.xbow ? 9 : 0) /* (its bow is broad) */, P[q + 3] = kind ? kind === 3 ? 330 : u === 2 ? 268 : 172 : 181, P[q + 4] = foe ? 0.5 : 1;
      }
    }
  }
  // How many cm of the bar lie in somebody, when it points along x y z
  function gvInside(gx, gy, gz, x, y, z, lo, hi, floor) {
    const P = gvPost, a = x * x + z * z; let sum = 0;
    for (let i = 0; i < gvN; i++) {
      const o = i * 5, px = P[o] - gx, pz = P[o + 1] - gz, r = P[o + 2], b = px * x + pz * z, c = px * px + pz * pz - r * r, q = b * b - a * c;
      if (q <= 0) { if (a > 1e-6 || c > 0) continue; }
      const w = a > 1e-6 ? Math.sqrt(q) : 1e6, i0 = a > 1e-6 ? (b - w) / a : lo, i1 = a > 1e-6 ? (b + w) / a : hi; let t0 = i0 > lo ? i0 : lo, t1 = i1 < hi ? i1 : hi;
      const top = P[o + 3] - gy; if (y > 0.01) t1 = Math.min(t1, top / y); else if (y < -0.01) t0 = Math.max(t0, top / y); else if (top < 0) continue;
      t1 > t0 && (sum += (t1 - t0) * P[o + 4]);
    }
    const low = Math.min(gy + y * lo, gy + y * hi); return low < floor ? sum + (floor - low) * 0.6 : sum;
  }
  // The weapon in his fist: G the grip, D its way. Turned to the side about the upright, then raised
  function gvAim(o, D, yaw, up) {
    const c = Math.cos(yaw), s = Math.sin(yaw), x = D[0] * c + D[2] * s, z = D[2] * c - D[0] * s, h = Math.sqrt(x * x + z * z);
    if (h < 1e-3 || up === 0) return o[0] = x, o[1] = D[1], o[2] = z, o;
    const e = Math.min(Math.atan2(D[1], h) + up, Math.max(1.42, Math.atan2(D[1], h))), k = Math.cos(e) / h; return o[0] = x * k, o[1] = Math.sin(e), o[2] = z * k, o;
  }
  function gvTurn(d, G, D, slid, aims) { // aims: a gun or a crossbow at the shoulder points at its mark and nowhere else
    const live = d.dt > 0, still = !d.gvM || aims || d.style === "banner" || d.march > 0.6 || d.meets > 0.6 || d.mainBack, long = d.bar[1] - d.bar[0] > 120; // (spear, pike and halberd look twice as often in a blow, dodge faster and sooner; a sword that dodges like that misses its man)
    let yaw = d.gvY, up = d.gvUp;
    if (still) d.gvToY = d.gvToUp = 0;
    else if (live && (d.gvAsk || d.blow !== d.gvBlow || d.lastB >= 0 && (d.gvBeat = d.gvBeat + 1) % (long ? 2 : 4) === 0)) {
      d.gvAsk = 0, d.gvBlow = d.blow, gvPosts(d);
      const lo = d.bar[0] - slid, hi = d.bar[1] - slid, floor = Math.min(1, G[1] + D[1] * lo, G[1] + D[1] * hi), o = gvU, hits = d.lastB < 0 ? long ? 0.62 : 1 : long ? 0.75 : 2.2, all = gvInside(G[0], G[1], G[2], D[0], D[1], D[2], lo, hi, floor);
      let best = all, a = 0, b = 0;
      if (all > 3) for (const u of gvUps) for (const y of gvYaws) {
        const toll = ((y < 0 ? -y : y) * 16 + u * 13) * hits - (y === d.gvToY && u === d.gvToUp ? 5 : 0); if (toll >= best || !u && !y) continue;
        gvAim(o, D, y, u); const q = gvInside(G[0], G[1], G[2], o[0], o[1], o[2], lo, hi, floor) + toll; q < best && (best = q, a = y, b = u);
      }
      d.gvToY = a, d.gvToUp = b;
    }
    if (yaw === 0 && up === 0 && !d.gvToY && !d.gvToUp) return;
    const e = live ? knEase(d.dt, d.lastB >= 0 ? long ? 20 : 12 : long ? 9 : 7) : 0; yaw += (d.gvToY - yaw) * e, up += (d.gvToUp - up) * e;
    !d.gvToY && !d.gvToUp && Math.abs(yaw) + up < 0.004 && (yaw = up = 0), d.gvY = yaw, d.gvUp = up;
    gvAim(gvU, D, yaw, up), D[0] = gvU[0], D[1] = gvU[1], D[2] = gvU[2];
  }
  // Which of his blows has room? A chop swings its butt back and its iron over the heads beside him, a thrust goes between them. Six moments of each
  // blow are laid among the posts; he keeps the one that was his turn unless another is clearly better (k: his turn, n: the number of the blow)
  var gvTimes = [-0.3, -0.05, 0.12, 0.27, 0.38, 0.5];
  function gvPick(d, n, k) {
    if (d.gvFor === n) return d.gvKind;
    d.gvFor = n, d.gvKind = k; if (!d.gvM || !d.bar || d.spec || d.blows.length < 2 || d.bar[1] - d.bar[0] < 120) return k;
    gvPosts(d); const S = d.fight, end = S.after ?? knGuardOf(d, n); let best = 1e9, pick = k;
    for (const i of d.blows) {
      const T = knBlowTable(S, i, d.onGuard, end); let sum = i === k ? 0 : 25;
      for (const t of gvTimes) { const a = Math.round((t + knBefore) / (1 + knBefore) * (knRowsOf - 1)) * knN, h = d.haft + T[a + 43]; sum += gvInside(T[a] + T[a + 22], T[a + 1] + T[a + 23], T[a + 2] + T[a + 24], T[a + 25], T[a + 26], T[a + 27], d.bar[0] - h, d.bar[1] - h, -99); }
      sum < best && (best = sum, pick = i);
    }
    return d.gvKind = pick;
  }
  // ----- His own clothes and legs -----
  // How broad his skirts are at every height, read from the shape itself when it is cut (knCut): nobody has to write down a number for a new coat.
  // Ten heights from 10 to 100 cm: how far to the side, how far before him, how far behind. 0: no cloth there, only legs
  function gvGirth(P, K) {
    const O = new Float32Array(30); let any = 0;
    for (let v = 0, n = P.length / 3; v < n; v++) {
      const b = K[v * 4 + 2] > 0.5 ? K[v * 4 + 1] : K[v * 4]; if (b !== 17 && b !== 18) continue;
      const i = Math.round(P[v * 3 + 1] / 10) - 1; if (i < 0 || i > 9) continue; const x = Math.abs(P[v * 3]), z = P[v * 3 + 2], o = i * 3; any = 1;
      x > O[o] && (O[o] = x), z > O[o + 1] && (O[o + 1] = z), -z > O[o + 2] && (O[o + 2] = -z);
    }
    if (!any) return null;
    for (let i = 8; i >= 0; i--) if (!O[i * 3] && O[i * 3 + 3]) { let j = i - 1; while (j >= 0 && !O[j * 3]) j--; if (j >= 0) for (let c = 0; c < 3; c++) O[i * 3 + c] = O[i * 3 + 3 + c]; } // (a row between two rings of the cloth)
    return O;
  }
  var gvWay = new Float32Array(3), gvLegs = [[11, 11, 94, 50, 10.4, 8.6], [12, 11, 50, 10, 8.4, 6], [14, -11, 94, 50, 10.4, 8.6], [15, -11, 50, 10, 8.4, 6]];
  // How far this point lies in his skirts or legs as they hung in the last picture, and the way out of them (gvWay). Bones 17 and 18 carry the cloth before and behind him
  function gvDeep(d, x, y, z) {
    const B = d.B, O = d.gvG, W = gvWay; let deep = 0;
    if (O) for (let b = 17; b < 19; b++) {
      const k = b * 12, a = x - B[k + 3], e = y - B[k + 7], c = z - B[k + 11], v = B[k + 1] * a + B[k + 5] * e + B[k + 9] * c; if (v < 8 || v > 99) continue;
      const u = B[k] * a + B[k + 4] * e + B[k + 8] * c, w = B[k + 2] * a + B[k + 6] * e + B[k + 10] * c; if (b === 17 ? w < 0 : w > 0) continue;
      const f = v / 10 - 1, i = f < 0 ? 0 : f | 0, j = Math.min(9, i + 1), t = f < 0 ? 0 : f - i, s = b - 16, p = O[i * 3], q = O[j * 3]; if (!p || !q) continue;
      const rx = p + (q - p) * t + 2.4, rz = O[i * 3 + s] + (O[j * 3 + s] - O[i * 3 + s]) * t + 2.4, l = Math.sqrt(u * u / (rx * rx) + w * w / (rz * rz)); if (l >= 1) continue;
      let nx = u / (rx * rx), nz = w / (rz * rz); const m = Math.sqrt(nx * nx + nz * nz); if (m < 1e-5) continue; nx /= m, nz /= m;
      const far = l > 0.05 ? (1 - l) / l * Math.sqrt(u * u + w * w) : Math.min(rx, rz); if (far > deep) deep = far, W[0] = B[k] * nx + B[k + 2] * nz, W[1] = 0, W[2] = B[k + 8] * nx + B[k + 10] * nz;
    }
    if (deep === 0) for (const [b, ax, hi, lo, r1, r0] of gvLegs) {
      const k = b * 12, a = x - B[k + 3], e = y - B[k + 7], c = z - B[k + 11], v = B[k + 1] * a + B[k + 5] * e + B[k + 9] * c; if (v < lo || v > hi) continue;
      const u = B[k] * a + B[k + 4] * e + B[k + 8] * c - ax, w = B[k + 2] * a + B[k + 6] * e + B[k + 10] * c, r = r0 + (r1 - r0) * (v - lo) / (hi - lo) + 1.5, l = Math.sqrt(u * u + w * w);
      if (l < r && r - l > deep && l > 0.05) deep = r - l, W[0] = (B[k] * u + B[k + 2] * w) / l, W[1] = (B[k + 4] * u + B[k + 6] * w) / l, W[2] = (B[k + 8] * u + B[k + 10] * w) / l;
    }
    return deep;
  }
  // The bar leaves them: near the fist the fist goes out with it, farther away the bar swings about the fist
  function gvOwn(d, G, D, slid) {
    if (d.gvG === undefined) for (const q of d.pieces) if (q.piece.girth !== undefined && (q.piece.girth || /^(body|worker)/.test(q.piece.key))) { d.gvG = q.piece.girth; break; }
    if (d.gvG === undefined || d.B[17 * 12 + 5] === 0) return;
    // The way out is kept and goes over bit by bit, so that nothing leaps when it changes sides; and it is looked for only in every second picture, from afar in every fourth
    const S = d.gvS, still = !(d.dt > 0), turn = d.gvN = d.gvN + 1 & 3;
    if (still || (knCoarse ? turn === 0 : (turn & 1) === 0)) {
      for (let i = 0; i < 3; i++) gvG[i] = G[i], gvD[i] = D[i]; gvOut(d, gvG, gvD, slid); for (let i = 0; i < 3; i++) S[i] = gvG[i] - G[i], S[i + 3] = (gvD[i] - D[i]) * 60;
    }
    // (a spring that does not swing: an eased step alone starts with a jerk, and one sees it in the elbow)
    if (still) for (let i = 0; i < 6; i++) S[i + 6] = S[i], S[i + 12] = 0;
    else { const w = d.lastB >= 0 ? 24 : 9, t = Math.min(d.dt, 0.034); for (let i = 0; i < 6; i++) { const f = 1 + w * t; S[i + 12] = (S[i + 12] + w * w * t * (S[i] - S[i + 6])) / (f * f), S[i + 6] += S[i + 12] * t, Math.abs(S[i + 6]) < 1e-3 && !S[i] && Math.abs(S[i + 12]) < 1e-2 && (S[i + 6] = S[i + 12] = 0); } }
    if (S[6] || S[7] || S[8] || S[9] || S[10] || S[11]) { for (let i = 0; i < 3; i++) G[i] += S[i + 6], D[i] += S[i + 9] / 60; knUnit(D); }
  }
  var gvG = new Float32Array(3), gvD = new Float32Array(3), gvTurns = 0;
  function gvOut(d, G, D, slid) {
    const lo = d.bar[0] - slid + 2, hi = d.bar[1] - slid - 2;
    for (let round = 0; round < 3; round++) {
      let deep = 0.3, at = 0, wx = 0, wy = 0, wz = 0;
      for (let s = lo; s <= hi; s += 9) { const y = G[1] + D[1] * s; if (y > 104 || y < 2 || s > -7 && s < 7) continue; const e = gvDeep(d, G[0] + D[0] * s, y, G[2] + D[2] * s); if (e > deep) deep = e, at = s, wx = gvWay[0], wy = gvWay[1], wz = gvWay[2]; }
      if (!at) return;
      const l = Math.abs(at), move = d.style === "banner" ? deep /* (a standard stays upright: it steps aside as a whole) */ : l < 40 ? deep * (1 - l / 60) : deep * 0.33, k = (deep - move) / at; // (a third of it the hand does even far away: the turn of the wrist stays small)
      G[0] += wx * move, G[1] += wy * move, G[2] += wz * move, D[0] += wx * k, D[1] += wy * k, D[2] += wz * k, knUnit(D);
    }
  }
  // The pommel lies beside his wrist, the cross-guard above his cuff and the blade before his upper arm: the weapon tilts a little in the fist, the hand stays where it is. Not in a blow, there the edge knows better
  function gvCuff(d, G, D, E, slid) {
    const T = d.gvT, B = d.B, lo = Math.max(d.bar[0] - slid, -32); let deep = 0, x = 0, y = 0, z = 0;
    if (d.lastB < 0) {
      const a = knJoint[9], b = knJoint[10], W = gvG, U = gvU; let l = 0;
      for (let r = 0; r < 3; r++) { const o = 108 + r * 4, q = o + 12; W[r] = B[q] * b[0] + B[q + 1] * b[1] + B[q + 2] * b[2] + B[q + 3], U[r] = B[o] * a[0] + B[o + 1] * a[1] + B[o + 2] * a[2] + B[o + 3] - W[r], l += U[r] * U[r]; }
      l = Math.sqrt(l) || 1; for (let r = 0; r < 3; r++) U[r] /= l;
      for (let s = lo; s < -6; s += 5) {
        const px = G[0] + D[0] * s - W[0], py = G[1] + D[1] * s - W[1], pz = G[2] + D[2] * s - W[2], t = px * U[0] + py * U[1] + pz * U[2], vx = px - U[0] * t, vy = py - U[1] * t, vz = pz - U[2] * t, m = Math.sqrt(vx * vx + vy * vy + vz * vz), e = (8.4 - m) * knStep(-4, 1, t) / -s;
        if (t < l && m > 0.2 && e > deep) deep = e, x = -vx / m, y = -vy / m, z = -vz / m;
      }
      if (d.cross ??= /sword|sacred|saber/.test(d.c.prop) ? 1 : 0) { // (its arm over the wrist: the sword stands up until that is clear)
        const k = knDot(E, U) > 0 ? 9.5 : -9.5, px = G[0] + D[0] * 6 + E[0] * k - W[0], py = G[1] + D[1] * 6 + E[1] * k - W[1], pz = G[2] + D[2] * 6 + E[2] * k - W[2], t = px * U[0] + py * U[1] + pz * U[2], vx = px - U[0] * t, vy = py - U[1] * t, vz = pz - U[2] * t, m = Math.sqrt(vx * vx + vy * vy + vz * vz), e = (8 - m) * knStep(-5, 0, t) * Math.abs(knDot(E, U)) / 9.5;
        if (e > deep) { const q = k > 0 ? -1 : 1; deep = e, x = E[0] * q, y = E[1] * q, z = E[2] * q; }
      }
      const c = knJoint[8], hi = Math.min(d.bar[1] - slid, 78); l = 0; // (the upper arm: W the elbow, U up to the shoulder)
      for (let r = 0; r < 3; r++) { const o = 96 + r * 4; W[r] = B[o] * a[0] + B[o + 1] * a[1] + B[o + 2] * a[2] + B[o + 3], U[r] = B[o] * c[0] + B[o + 1] * c[1] + B[o + 2] * c[2] + B[o + 3] - W[r], l += U[r] * U[r]; }
      l = Math.sqrt(l) || 1; for (let r = 0; r < 3; r++) U[r] /= l;
      for (let s = 14; s < hi; s += 8) {
        const px = G[0] + D[0] * s - W[0], py = G[1] + D[1] * s - W[1], pz = G[2] + D[2] * s - W[2], t = knClamp((px * U[0] + py * U[1] + pz * U[2]) / l) * l, vx = px - U[0] * t, vy = py - U[1] * t, vz = pz - U[2] * t, m = Math.sqrt(vx * vx + vy * vy + vz * vz), e = (7.4 + 3.4 * t / l - m) / s;
        if (m > 0.2 && e > deep) deep = e, x = vx / m, y = vy / m, z = vz / m;
      }
      deep = Math.min(deep, 0.45 - 0.2 * (d.war || 0));
    }
    const e = d.dt > 0 ? knEase(d.dt, 8) : 1; T[0] += (x * deep - T[0]) * e, T[1] += (y * deep - T[1]) * e, T[2] += (z * deep - T[2]) * e;
    if (Math.abs(T[0]) + Math.abs(T[1]) + Math.abs(T[2]) < 1e-3) return;
    for (let r = 0; r < 3; r++) D[r] += T[r]; knUnit(D); const q = knDot(E, D); for (let r = 0; r < 3; r++) E[r] -= D[r] * q; knUnit(E);
  }
  // ----- A shield on the back -----
  // It lies on the cloak and not in it: it hangs from the same shoulders, leans out with the cloth and holds it down.
  function gvWood(d) { if (d.gvW !== undefined) return d.gvW; const slung = d.slung; d.slung = false; try { return d.gvW = knWoodOf(d); } finally { d.slung = slung; } }
  var gvR = [new Float32Array(9), new Float32Array(9)], gvP = [new Float32Array(3), new Float32Array(3)];
  function gvOnBack(d, R, p2, R2, cape) { // R: how the cloak hangs; p2, R2: the chest
    const [T, M] = gvR, [X, P] = gvP, W = gvWood(d), h = W === null ? 30 : (W[2] - W[3]) / 2; knEuler(T, 0, Math.PI, 0.12), X[0] = 0, X[1] = 124, X[2] = -14;
    if (cape) X[2] -= 4 + h * Math.max(0, R[3] * R2[6] + R[4] * R2[7] + R[5] * R2[8]); // (its upper rim stays behind the shoulders, however far the cloak stands off)
    knMul(M, R, T), knGo(P, p2, R2, X, knJoint[2]), knPut(d.B, 22, M, P, knJoint[22]);
  }
  // The owner's idea: a rider who needs both hands wears a small shield strapped to his left shoulder. It goes with the upper arm and never comes near the horse
  function gvOnArm(d, R2) {
    const B = d.B, [, M] = gvR, [N, P] = gvP, Y = gvU, a = knJoint[5], b = knJoint[6]; let q = 0;
    for (let r = 0; r < 3; r++) { const o = 60 + r * 4, s = B[o] * a[0] + B[o + 1] * a[1] + B[o + 2] * a[2] + B[o + 3], e = B[o] * b[0] + B[o + 1] * b[1] + B[o + 2] * b[2] + B[o + 3]; Y[r] = s - e, P[r] = s + (e - s) * 0.42, N[r] = R2[r] * 0.95 - R2[6 + r] * 0.30; }
    knUnit(Y), q = knDot(N, Y); for (let r = 0; r < 3; r++) N[r] -= Y[r] * q; knUnit(N);
    const X = gvG; knCross(X, Y, N); for (let r = 0; r < 3; r++) P[r] += N[r] * 5; knPut(B, 22, knCols(M, X, Y, N), P, knJoint[22]);
  }
  // A shield (or a bow) before a rider goes out to his left until it is clear of the neck of his horse. C its middle, X and U its axes, w: how much of it
  var gvRing = Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.6283), Math.sin(i * 0.6283)]);
  function gvNeck(d, C, X, U, N, w) {
    const W = d.bow ? null : gvWood(d), B = d.B, L = d.seatR, J = d.spec.joint; let most = 0;
    if ((W !== null || d.bow) && w > 0 && B[knH.neck * 12 + 5] !== 0) {
      const E = gvEnds; for (let i = 0; i < 4; i++) { const b = i === 0 ? knH.fore : knH.neck + i - 1, o = b * 12, j = J[b - knBones1]; for (let r = 0; r < 3; r++) E[i * 3 + r] = B[o + r * 4] * j[0] + B[o + r * 4 + 1] * j[1] + B[o + r * 4 + 2] * j[2] + B[o + r * 4 + 3]; }
      const deep = W === null ? 0 : 7, wide = W === null ? 0 : W[1] * 0.96, tall = W === null ? 58 : (W[2] - W[3]) * 0.48;
      for (const [c, s] of gvRing) {
        const px = C[0] + N[0] * deep + X[0] * c * wide + U[0] * s * tall, py = C[1] + N[1] * deep + X[1] * c * wide + U[1] * s * tall, pz = C[2] + N[2] * deep + X[2] * c * wide + U[2] * s * tall;
        for (let i = 0; i < 9; i += 3) {
          const ux = E[i + 3] - E[i], uy = E[i + 4] - E[i + 1], uz = E[i + 5] - E[i + 2], t = knClamp(((px - E[i]) * ux + (py - E[i + 1]) * uy + (pz - E[i + 2]) * uz) / (ux * ux + uy * uy + uz * uz || 1)), x = px - E[i] - ux * t, y = py - E[i + 1] - uy * t, z = pz - E[i + 2] - uz * t, a = x * L[0] + y * L[1] + z * L[2], q = 1 - (x * x + y * y + z * z - a * a) / (d.gvBroad * d.gvBroad * 2.4); // (narrow and tall)
          if (q > 0) most = Math.max(most, d.gvBroad * Math.sqrt(q) - a);
        }
      }
      most = Math.min(most, 24) * w;
    }
    const e = d.dt > 0 ? knEase(d.dt, 10) : 1, m = d.gvLean += (most - d.gvLean) * e; if (m > 0.05) for (let r = 0; r < 3; r++) C[r] += L[r] * m;
  }
  // ----- What a falling man lets go of -----
  // It slips off his limbs and comes to lie beside them. bone 21 his weapon, 22 his shield
  var gvLimbs = [[11, 12, 10.6, 8.6], [12, 13, 8.4, 6], [14, 15, 10.6, 8.6], [15, 16, 8.4, 6], [0, 2, 14, 16], [2, 3, 16, 11], [3, 4, 10, 11], [5, 6, 6.6, 6], [6, 7, 6, 5], [8, 9, 6.6, 6], [9, 10, 6, 5]], gvEnds = new Float32Array(26 * 3), gvSpots = new Float32Array(28 * 3);
  var gvPad = 4.8; // (coat and greaves over the limb)
  function gvSlips(d, s, bone) {
    const B = d.B, E = gvEnds, Q = gvSpots, b = bone * 12; let n = 0;
    const add = (x, y) => { for (let r = 0; r < 3; r++) Q[n * 3 + r] = B[b + r * 4] * x + B[b + r * 4 + 1] * y + B[b + r * 4 + 3]; n++; };
    if (bone === 22 && d.bow) for (let i = 0; i < 20; i++) add(0, i * 7.6 - 72); else if (bone === 22) { const W = d.round || d.strap ? gvWood(d) : null; if (W === null) return; const h = (W[2] + W[3]) / 2, v = (W[2] - W[3]) / 2; if (d.round && v < W[1] * 1.2) { add(W[0], h); for (let i = 0; i < 16; i++) { const k = i & 1 ? 0.95 : 0.55; add(W[0] + W[1] * k * Math.cos(i * 0.3927), h + v * k * Math.sin(i * 0.3927)); } } else for (let i = 0; i < 25; i++) add(W[0] + W[1] * 0.46 * (i % 5 - 2), h + v * 0.48 * ((i / 5 | 0) - 2)); }
    else { const bar = d.bar || knBars[d.c.prop]; if (!bar) return; for (let i = 0; i < 20; i++) add(0, bar[0] + (bar[1] - bar[0]) * i / 19); if (d.xbow) for (let i = -2; i < 3; i++) add(i * 14, bar[1] - 9 - Math.abs(i) * 3); }
    for (const [i, j] of gvLimbs) for (const k of [i, j]) { const J = knJoint[k], o = k * 12; for (let r = 0; r < 3; r++) E[k * 3 + r] = B[o + r * 4] * J[0] + B[o + r * 4 + 1] * J[1] + B[o + r * 4 + 2] * J[2] + B[o + r * 4 + 3]; }
    const O = s["o" + bone] ??= new Float32Array(3), mx = Q[(n >> 1) * 3], mz = Q[(n >> 1) * 3 + 2];
    for (let round = 0; round < 10; round++) {
      let deep = 0.4, x = 0, y = 0, z = 0;
      for (const [i, j, r0, r1] of gvLimbs) {
        if (s.held > 0.02 && (bone === 22 ? i === 5 || i === 6 : i === 9 || i === 8 && !d.long)) continue; // (the arm that holds it still)
        const a = i * 3, c = j * 3, ux = E[c] - E[a], uy = E[c + 1] - E[a + 1], uz = E[c + 2] - E[a + 2], l2 = ux * ux + uy * uy + uz * uz || 1;
        for (let k = 0; k < n; k++) {
          const px = Q[k * 3] + O[0] - E[a], py = Q[k * 3 + 1] + O[1] - E[a + 1], pz = Q[k * 3 + 2] + O[2] - E[a + 2], t = knClamp((px * ux + py * uy + pz * uz) / l2); let vx = px - ux * t, vy = py - uy * t, vz = pz - uz * t; const r = r0 + (r1 - r0) * t + gvPad, l = Math.sqrt(vx * vx + vy * vy + vz * vz), e = r - l; if (e <= deep) continue;
          deep = e; if (vy < 0 || l < 1) { // (never down into the grass: aside, away from the limb)
            vx = mx + O[0] - (E[a] + E[c]) / 2, vy = 0, vz = mz + O[2] - (E[a + 2] + E[c + 2]) / 2; }
          const m = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1; x = vx / m, y = vy / m, z = vz / m;
        }
      }
      // The skirts of his coat, as they lie now
      if (d.gvG && (bone === 22 || s.held < 0.3)) for (let k = 0; k < n; k++) { const e = gvDeep(d, Q[k * 3] + O[0], Q[k * 3 + 1] + O[1], Q[k * 3 + 2] + O[2]); if (e <= deep) continue; const m = Math.sqrt(gvWay[0] * gvWay[0] + gvWay[2] * gvWay[2]); if (m < 0.1) continue; deep = e, x = gvWay[0] / m, y = 0, z = gvWay[2] / m; }
      if (deep <= 0.4) break;
      if (round > 4) { x = mx + O[0] - E[0], z = mz + O[2] - E[2], y = 0; const m = Math.sqrt(x * x + z * z) || 1; x /= m, z /= m; } // (caught between two limbs: straight away from the hips)
      O[0] += x * deep, O[1] += y * deep, O[2] += z * deep;
    }
    if (O[1] > 0) O[1] *= 0.9; const far = Math.sqrt(O[0] * O[0] + O[2] * O[2]); if (far > 60) O[0] *= 60 / far, O[2] *= 60 / far;
    // The place it has reached goes over bit by bit: nothing leaps
    const S = s["g" + bone] ??= new Float32Array(3), m = Math.sqrt((O[0] - S[0]) ** 2 + (O[1] - S[1]) ** 2 + (O[2] - S[2]) ** 2), v = s["v" + bone] = Math.min((s["v" + bone] || 0) + 5, 16), k = m > v ? v / m : 1; if (m < 1) s["v" + bone] = 2; for (let r = 0; r < 3; r++) S[r] += (O[r] - S[r]) * k, B[b + r * 4 + 3] += S[r];
  }
