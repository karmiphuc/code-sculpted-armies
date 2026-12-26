  // ----- From pose to bones -----
  var knKs_ = Array.from({ length: 14 }, () => new Float32Array(3)), knKw_ = new Float32Array(9), knKa_ = new Float32Array(9), knKi_ = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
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
  var knBars = { pike: [-124, 248], spear: [-98, 143], halberd: [-106, 139], bill: [-104, 142], glaive: [-94, 142], naginata: [-100, 156], banner: [-98, 240], staff: [-92, 81], crozier: [-92, 98], greataxe: [-38, 104], maul: [-42, 103], zweihander: [-37, 128], odachi: [-32, 108], greatsword: [-20, 100], sword: [-13, 84], sacred: [-13, 92], saber: [-9, 82], shortsword: [-11, 57], axe: [-15, 57], mace: [-14, 54], club: [-14, 60], javelin: [-52, 76], dart: [-40, 60], tool: [-30, 52], handgun: [-39, 88], crossbow: [-40, 53], arbalest: [-40, 53], repeater: [-40, 53] };
  var knLongCloth = /^(dune|fjord) |^jade (herald|guard|halberdier|arbalest|pavise|champion|ironmonk)$|^rome (halberdier|archer)$| (herald|falconer)$/; // whose mail, robe or coat hangs below the knee
  var knLongShoes = /^(vale|spain|france) champion$|^(vale|france) vanguard$|^(spain|france) mauler$/; // plate over the toes
  function knKnow(d) {
    const s = d.style.replace("r-", ""), c = d.c; gvKnow(d);
    d.haft = s === "two" && ["maul", "greataxe"].includes(c.prop) ? -17 : 0; // both hands at the end of a long haft
    d.bar = d.mainItem ? knBars[c.kind === "samurai" && c.prop === "glaive" ? "naginata" : c.prop] || null : null, d.hilt = Math.min(-19, (d.bar?.[0] ?? -30) + 11);
    d.hawk = s.endsWith("falcon"), d.bow = s === "bow", d.poled = ["pike", "pole", "spear", "lance", "push"].includes(s), d.over = s === "spear" || s === "throw", d.robe = c.kind === "monk" || c.kind === "abbot", d.blade = ["one", "dual", "two", "tool", "baton"].includes(s);
    // What is his own (see gaOwn, gaHeavy, gaToe)
    const own = (n) => knHash(d.seed * 7 + n * 131) * 2 - 1, armour = te[c.kind]?.armor ?? 1;
    d.load = knBurden[s] || knBurden.one, d.tread ??= new Float32Array(64), d.tread.set([1 + 0.16 * own(1), 1 + 0.18 * own(2), 0.022 * own(3), 0.13 + 0.06 * own(4), 1 + 0.12 * own(5), 0.10 * own(6)], gaOwn), d.tread[gaAhead] = d.tread[gaCos] = d.tread[gaHaste] = 1;
    d.tread[gaHeavy] = knClamp((armour - 0.5) / 4.5) * (d.robe ? 0 : 1), d.tread[gaPlod] = Math.max(["pike", "pole", "two", "banner", "gun"].includes(s) ? 0.20 : 0, armour > 2.5 ? 0.20 : 0, c.kind === "villager" ? 0.25 : 0), d.tread[gaCloth] = c.female ? 1.3 : d.robe ? 1.2 : knLongCloth.test(c.faction + " " + c.kind) ? 1 : 0, d.tread[gaToe] = knLongShoes.test(c.faction + " " + c.kind) ? 5 : c.faction === "france" ? 4 : 0; // (toe: what his plate or pointed shoes are longer than a foot)
    d.eyes = (knHash(d.seed * 23 + 3) - 0.5) * 0.5; // (every man looks a little another way)
    d.strap = d.offItem && !d.slung && knStrapped(c) && d.pieces.some((q) => /^shield/.test(q.piece.key)) ? 1 : 0, d.known = 1;
    // Which blows and guards he has, how long a blow lasts and how long he waits from one to the next
    d.fight = knFights.of(d), d.way = d.fight && d.fight === knFights.katana ? "katana" : d.style === "pole" && c.prop === "spear" ? "shaft" : d.style, d.shots = knShots.of(d), d.span = ja(c.kind) / zi, d.every = te[c.kind]?.interval ?? 1.2;
    if (d.way === "katana" && /axe|mace|club/.test(c.prop)) d.haft = 6; // both fists on a short haft: the front one goes up a little, so that the rear one has wood under it
    if (d.fight) d.blows = d.fight.blows.map((_, i) => i).filter((i) => { const B = d.fight.blows[i]; return !B.not?.test(c.prop) && (!B.only || B.only.test(c.prop)); }), d.guards = d.fight.guards.map((_, i) => i).filter((i) => !d.fight.not?.[i]?.test(c.prop)), d.onGuard = d.guards[d.seed % d.guards.length];
    // Everything a man gets in the course of his life is set here once, for all in the same order: the engine is a fifth quicker when all men have one shape
    d.blows ??= null, d.guards ??= null, d.onGuard ??= 0, d.next ??= null, d.wasGuard ??= null, d.nextGuard ??= 0, d.turnGuard ??= 0, d.guardNo ??= 0, d.blow ??= 0, d.nearAt ??= -1, d.nearBlow ??= -1, d.givesAt ??= -1, d.gives ??= 0, d.markOf ??= 0, d.tail ??= 999, d.bowed ??= 0, d.given ??= 0, d.lays ??= 0, d.leisure ??= 1, d.setOff ??= -9, d.lifts ??= 0, d.drawnX ??= 0, d.drawnZ ??= 0, d.drawnA ??= 0, d.owed ??= 0, d.sure ??= 0, d.puff ??= 0, d.pant ??= 0, d.liftZ ??= 0, d.sight ??= null, d.nocked ??= null, d.jolt ??= null, d.jolted ??= 0, d.crestX ??= 0, d.cuts ??= 0, d.cx ??= null, d.charges ??= 0, d.ahead ??= null, d.behind ??= 0, d.beside ??= 0, d.mark ??= 0, d.stop ??= 0, d.foe ??= 0;
  }
  // Where the hand is that has nothing to hold: thumb in the belt, on the buckle, on the strap across the breast, at the sheath
  var knFreeHand = [[17, 101, 17, -0.55, 0.05, 0.83], [8, 103, 21, -0.85, 0.05, 0.52], [5, 121, 23, -0.80, 0.30, 0.52], [21, 101, 13, -0.35, 0.10, 0.93]];
  // The same in a fight with a knife or a short sword: on the strap, closed before the breast, at the sheath. A fist out in the air beside the weapon looks empty
  var knFreeWar = [[5, 121, 23, -0.80, 0.30, 0.52], [12, 127, 22, -0.72, 0.42, 0.55], [21, 101, 13, -0.35, 0.10, 0.93]], knFreeWhirl = [34, 111, 48, 0.45, -0.2, 0.86];
  // The blow and the guard a man goes on to: number n of his fight
  function knBlowOf(d, n) { return d.blows[Math.floor(knHash(d.seed + n * 17) * d.blows.length)]; }
  // The same, but a thrust at a man who stands too near becomes something else (near, 04yx-fight.js). It is settled as soon as the blow is wound up and he has seen how far
  // the other is (who has just come running has not looked yet: -2), and stays so till it is over
  function knBlowNow(d, n, b) {
    const S = d.fight, k = gvPick(d, n, knBlowOf(d, n)); if (!S.near) return k;
    if (d.nearAt !== n) d.nearAt = n, d.nearBlow = -2;
    if (d.nearBlow === -2 && (d.mark > 0 || b > 0.12)) d.nearBlow = d.mark > 0 && (S.blows[k].point || S.blows[k].falls) ? S.near(d.mark) : -1;
    return d.nearBlow < 0 ? k : d.nearBlow;
  }
  // ----- Where a blow lands -----
  // Blind critics said it twice: "shields are the great weakness, shafts, blades and axe heads pass through them", "it looks as if it struck the air behind the man". So he who cuts looks at
  // the man who is there (d.his, knFeels): at the rim and the face of his shield where it is held now, or at his neck. The swing stays as it was forged; towards the hit the shaft
  // is raised, slides through the fists and the hands give, till the middle of the iron lies on that place, and there it stays for a moment (knRests). Nearer means steeper:
  // so nobody's elbows go behind his back. Nothing is allocated but eight numbers for each man, once, and only men in a blow come here.
  var knFolk = new Array(4096).fill(null), knSpot = new Float32Array(9), knSeen = { C: new Float32Array(3), R: new Float32Array(9), L: new Float32Array(3), Q: new Float32Array(3) }, knAside = new Float32Array(knN), knStill = new Float32Array(knN);
  // How far his shield reaches: its middle, half its breadth, its upper and lower end and its face, as it hangs on its bone. Read from the shape itself, once for each shield
  function knWoodOf(f) {
    const q = f.offItem && !f.slung ? f.pieces.find((q) => /^shield/.test(q.piece.key)) : null; if (!q) return null; if (q.piece.wood) return q.piece.wood;
    const p = new KnPen(0.55), W = new Float32Array(5); q.piece.build(p); let a = 99, b = -99, lo = 99, hi = -99, z = 0;
    for (let i = 0, n = p.P.length / 3; i < n; i++) if (p.K[i * 4] === 22) a = Math.min(a, p.P[i * 3]), b = Math.max(b, p.P[i * 3]), lo = Math.min(lo, p.P[i * 3 + 1]), hi = Math.max(hi, p.P[i * 3 + 1]), z = Math.max(z, p.P[i * 3 + 2]);
    W[0] = (a + b) / 2, W[1] = (b - a) / 2, W[2] = hi, W[3] = lo, W[4] = z; return q.piece.wood = W;
  }
  // One place on the wood (u, v on its face) as the striker sees it: he stands at X, Y, Z, turned by c, s
  function knOnWood(O, B, z, u, v, X, Y, Z, c, s, tall) {
    const px = B[264] * u + B[265] * v + B[266] * z + B[267], py = B[268] * u + B[269] * v + B[270] * z + B[271], pz = B[272] * u + B[273] * v + B[274] * z + B[275]; O[0] = X + px * c + pz * s, O[1] = Y + py * tall, O[2] = Z - px * s + pz * c;
  }
  // The place on him that is struck, as the striker sees it (in his own cm, x to his left): O 0 to 2 the place, 3 to 5 the way the wood looks. want: how far to the side the iron comes.
  // butt: not the rim but the middle of the wood, about as high as y. Gives 1 for the shield, 2 for the body, 0 when he does not lie before him
  function knStruck(d, f, O, want, butt, y) {
    const k = d.cm * d.big * d.wide, r = f.cm * f.big * f.wide / k, up = d.cm * d.big, tall = f.cm * f.big / up, ex = (f.atX - d.atX) / k, ez = (f.atZ - d.atZ) / k, X = ex * d.cosA - ez * d.sinA, Z = ex * d.sinA + ez * d.cosA, Y = (f.atY - d.atY) / up, c = (f.cosA * d.cosA + f.sinA * d.sinA) * r, s = (f.sinA * d.cosA - f.cosA * d.sinA) * r, B = f.B;
    if (Z < 60 || Z > 330 || Math.abs(X) > 0.6 * Z) return 0;
    const w = f.wood === undefined ? f.wood = knWoodOf(f) : f.wood;
    if (w !== null && !f.offBack && !f.fall) {
      const i = 264, nx = B[i + 2] * c + B[i + 10] * s, nz = B[i + 10] * c - B[i + 2] * s, ny = B[i + 6] * tall, ax = (B[i] * c + B[i + 8] * s) || 0.01, h = butt ? 0 : w[2] - 4;
      knOnWood(O, B, w[4], w[0], h, X, Y, Z, c, s, tall); if (nz < -0.3 * r && Math.abs(O[0] - want) < w[1] + 10 && O[2] < Z - 12) {
        const u = w[0] + knClamp((want - O[0]) / ax, -0.5 * w[1], 0.5 * w[1]), v = butt ? knClamp((y - O[1]) / Math.max(0.4, B[i + 5]), w[3] * 0.35, w[2] * 0.5) : h;
        knOnWood(O, B, w[4], u, v, X, Y, Z, c, s, tall); if (!butt && O[1] > 172) knOnWood(O, B, w[4], u, v - (O[1] - 172) / Math.max(0.4, B[i + 5]), X, Y, Z, c, s, tall);
        O[3] = nx / r, O[4] = ny / tall, O[5] = nz / r; return 1;
      }
    }
    if (f.fall) return 0;
    const i = butt ? 12 : 24, px = knClamp(-want / r, -9, 9) * (butt ? 0.5 : 1), py = butt ? 108 : 150, pz = butt ? 13 : 6; // (his belly; his neck, on the side from which the iron comes)
    { const x = B[i] * px + B[i + 1] * py + B[i + 2] * pz + B[i + 3], y = B[i + 4] * px + B[i + 5] * py + B[i + 6] * pz + B[i + 7], z = B[i + 8] * px + B[i + 9] * py + B[i + 10] * pz + B[i + 11]; O[0] = X + x * c + z * s, O[1] = Y + y * tall, O[2] = Z - x * s + z * c, O[3] = O[4] = 0, O[5] = -1; }
    return 2;
  }
  // Where hand and shaft of a blow are when it lands: worked out once for its table. 0 to 2 the hand, 3 to 5 the way of the shaft, 6 to 8 the chest, 9 how far the shaft has slid,
  // 10 how far the shaft is turned aside, 11 to 13 the way the iron goes, 14 which foot moves while he winds up (14 the left, 19 the right one, the places of their z)
  function knHandOf(S, T) {
    const J = knJoint[2], h = Math.round((zi + knBefore) / (1 + knBefore) * (knRowsOf - 1)), o = h * knN, P = T.subarray(o, o + knN), H = T.hand = new Float32Array(15); knWhere(P, null, knSeen);
    for (let i = 0; i < 3; i++) H[i] = knSeen.C[i] + P[22 + i] - J[i], H[3 + i] = P[25 + i], H[6 + i] = knSeen.C[i]; H[9] = P[43], H[10] = Math.atan2(P[25], P[27]);
    if (S.keen) { const at = (i) => { const Q = T.subarray(i * knN, (i + 1) * knN), { G, D } = knKeenAt(Q, null), l = S.keen - Q[43]; return knV3(G[0] + D[0] * l, G[1] + D[1] * l, G[2] + D[2] * l); }, a = at(h - 2), b = at(h + 1), v = knUnit(knSetOver(knV3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), knV3(H[3], H[4], H[5]))); H.set(v, 11); }
    H[14] = Math.abs(T[14 + 12 * knN] - T[14]) > 5 ? 14 : 19; return H;
  }
  // Two blind critics said it of the halberd: "the arms stay folded against the belly, the haft runs through his own skirt". The other one stood too near for the long shaft, and the
  // hands had to pay for it. A man with a halberd makes room with his feet: while he winds up he draws one foot back, the whole of him goes with it, and then he has both arms' length
  // and his whole lunge for the blow (s, in cm). How much is settled once, when the wind-up begins
  function knGives(d, T, Q, u, n, march) {
    const S = d.fight, H = T.hand ?? knHandOf(S, T);
    if (d.givesAt !== n && u > -0.5 && (d.mark > 0 || u > 0.1)) { const f = d.markOf ? knFolk[d.markOf & 4095] : d.his; d.givesAt = n, d.gives = d.mark > 0 ? knClamp(H[8] + 46 + 0.80 * (S.keen - H[9] - 24) + (f !== null && f.offItem && !f.slung && !f.offBack ? 62 - S.over : 38) - d.mark, 0, Math.max(16, Math.min(60, d.tail - 40))) : 0; }
    if (d.givesAt !== n || d.gives < 2 || march > 0.5) { d.given = 0; return; }
    const early = H[14] === 14 ? 14 : 19, late = 33 - early, home = u > 0.74, s = d.given = d.gives * (early === 14 ? knStep(-0.22, 0.2, u) : knStep(-0.42, -0.04, u)) * knStep(1, 0.72, u);
    Q[2] -= s; if (!home && u > -0.42) Q[early] -= d.gives; if (!home) { if (u > 0) Q[late] -= d.gives; else if (early === 19 && u > -0.2) Q[late] -= Math.max(0, d.gives - 20); }
  }
  function knMeets(d, F, T, b, how) {
    const f = d.his, S = d.fight, M = d.meet ??= new Float32Array(8), long = d.long; if (b > 0.86 || f.spec || !f.known) return;
    const H = T.hand ?? knHandOf(S, T);
    if (b < zi || M[6] === 0) { // (till the hit he looks where the other one is, then the place is settled: a man who is thrown back does not take the iron with him)
      const want = how === 2 ? H[0] - H[3] * 50 : 0.4 * (H[0] + H[3] * 90), kind = knStruck(d, f, knSpot, want, how === 2, how === 2 ? H[1] - H[4] * 45 : 0);
      if (M[6] === 0) M[3] = 1;
      if (!kind) { if (M[6] === 0 || (M[3] -= d.dt * 7) <= 0) { d.meets = M[6] = 0; return; } } // (he stepped out of the way: the iron leaves his place bit by bit, it does not hop)
      else { M[3] = Math.min(1, M[3] + d.dt * 7);
      const e = how === 2 ? 2 : 5, q = M[6] > 0 ? 1 - Math.exp(-d.dt * 30) : 1, x = knSpot[0] + knSpot[3] * e, y = knSpot[1] + knSpot[4] * e + (how === 2 ? 0 : 4), z = knSpot[2] + knSpot[5] * e; M[0] += (x - M[0]) * q, M[1] += (y - M[1]) * q, M[2] += (z - M[2]) * q, M[6] = 1, M[7] = kind; }
    }
    // (after the hit hands and iron are still those of the hit, only his chest goes on: knRests)
    const live = b >= zi, slid = H[9] + d.haft, dx = H[3], dy = H[4], dz = H[5]; let hx = H[0], hy = H[1], hz = H[2] - d.given, cz = H[8] - d.given;
    if (live) { knWhere(F, null, knSeen); const C = knSeen.C; hx += C[0] - H[6], hy += C[1] - H[7], hz = H[2] + C[2] - H[8], cz = C[2]; }
    const e = M[3] * (live ? 1 - knHome(b) : knStep(0.24, 0.43, b));
    if (how === 2) { // the butt goes on in its own line, only as far as he stands. The hand at the shoulder stays there, the lower one lifts or sinks till the butt meets the wood: so the shaft tips, no arm goes up before his face
      const l = d.bar[0] - slid, out = hz + dz * l - M[2], step = knClamp(out - 6, 0, 28), arms = knClamp(out - step, -14, 26), k = e / (1 - l / F[37]), x = knClamp(M[0] - hx - dx * l, -14, 14) * k, y = knClamp(M[1] - hy - dy * l, -10, 30) * k;
      F[22] += x, F[23] += y, F[24] -= arms * e, F[2] -= step * e, F[F[14] > F[19] ? 14 : 19] -= step * e, F[25] -= x / F[37], F[26] -= y / F[37];
      const n = Math.sqrt(F[25] * F[25] + F[26] * F[26] + F[27] * F[27]) || 1; F[25] /= n, F[26] /= n, F[27] /= n, d.meets = live ? d.meets : out > -30 ? 1 : 0; return;
    }
    if (S.gives) { knReaches(d, F, b, e, live, S.keen - slid, hx, hy, hz, cz, H); return; }
    const sink = live ? 4 * knStep(zi, 0.58, b) : 0, tx = M[0] - hx, ty = M[1] - sink - hy, tz = M[2] + 0.5 * sink - hz, far = Math.sqrt(tx * tx + ty * ty + tz * tz), l0 = S.keen - slid;
    const on = live ? d.meets : knStep(l0 + 40, l0 + 18, far); if (on < 0.01) { d.meets = 0; return; } if (!live) d.meets = on > 0.5 ? 1 : 0;
    // Nearer means steeper, but never so steep that the butt goes into the ground; then the shaft slides, and what is still missing he steps back
    const near = 20, room = Math.max(4, M[2] - cz - near), flat = Math.sqrt(tx * tx + tz * tz) || 1, most = d.bar && long ? Math.asin(knClamp((M[1] - 7) / (S.keen - d.bar[0]), 0.3, 0.95)) : 1.1;
    const l = l0; let el = Math.min(Math.atan2(ty, flat), most); if (l * Math.cos(el) > room) el = Math.min(most, Math.acos(knClamp(room / l, 0.2, 1)));
    // At arm's length even that is not enough: then the shaft stands up all the same and the iron comes down higher, on his helmet
    let top = M[1]; if (l * Math.cos(el) > room + 54) el = Math.acos(knClamp((room + 54) / l, 0.2, 1)), top = long && d.bar ? Math.max(top, 7 + (S.keen - d.bar[0]) * Math.sin(el)) : top;
    const c = Math.cos(el), yaw = knClamp(Math.atan2(tx, Math.max(tz, 1)), -0.45, 0.45) /* (the hands stay before him) */, nx = c * Math.sin(yaw), ny = Math.sin(el), nz = c * Math.cos(yaw), x = M[0] - nx * l, y = top - sink - ny * l, w = e * on, step = knClamp(cz + near - M[2] + nz * l, 0, 48), z = Math.max(M[2] - nz * l, cz + near - step);
    F[22] += (x - hx) * w, F[23] += (y - hy) * w, F[24] += (z - hz + step) * w, F[43] += (l0 - l) * w, F[2] -= step * w, F[F[14] > F[19] ? 14 : 19] -= step * w;
    F[25] += (nx - dx) * w, F[26] += (ny - dy) * w, F[27] += (nz - dz) * w; const n = Math.sqrt(F[25] * F[25] + F[26] * F[26] + F[27] * F[27]) || 1; F[25] /= n, F[26] /= n, F[27] /= n;
  }
  // The same for a polearm in both hands. Both arms stay long before him and the shaft keeps the slant it was forged with, so that its butt goes past his hip and not through his skirt.
  // Is there too little room, then in this order: the shaft slides through the fists, it stands steeper, the arms give a little, the front foot steps less far, and only
  // at arm's length it stands up. A halberd goes over the rim (over: so far beyond it is the iron) to the man behind it: on the rim itself the axe seemed to hang in the air. Without
  // a shield it is the edge that lies on his neck, not the shaft
  function knReaches(d, F, b, e, live, l0, hx, hy, hz, cz, H) {
    const S = d.fight, M = d.meet, wood = M[7] === 1, free = knStep(70, 95, M[2] - cz), over = wood ? S.over * free : 0, V = wood ? 0 : 6, sink = (wood ? 13 : 20) * knStep(zi - 0.04, 0.58, b), X = M[0] - H[11] * V, Y = M[1] - sink - H[12] * V - (wood ? S.drop * free - 4 * (1 - free) : 16), Z = M[2] - H[13] * V - (wood ? 0 : 6);
    const far = Math.sqrt((X - hx) * (X - hx) + (Y - hy) * (Y - hy) + (Z - hz) * (Z - hz)) + over, on = live ? d.meets : knStep(l0 + 44, l0 + 20, far); if (on < 0.01) { d.meets = 0; return; } if (!live) d.meets = on > 0.5 ? 1 : 0;
    const need = 46, aside = Math.min(1.15 * H[10], -0.42), cy = Math.cos(aside), room = Z - cz, most = d.bar ? Math.asin(knClamp((M[1] - 7) / (S.keen - over - d.bar[0]), 0.3, 0.95)) : 1.1, up = Math.min(0.80, most), lift = (l) => knClamp(Math.asin(knClamp((Y - hy) / l, -0.2, 0.9)), 0.1, up);
    let l = l0 - over, el = lift(l), lack = need - room + l * Math.cos(el) * cy;
    if (lack > 0) l = Math.max(l - 24, l - lack / (Math.cos(el) * cy)), el = lift(l), lack = need - room + l * Math.cos(el) * cy;
    if (lack > 0) el = Math.max(el, Math.acos(knClamp((room - need) / (l * cy), Math.cos(Math.min(up, 0.62)), 1))), lack = need - room + l * Math.cos(el) * cy;
    const arms = knClamp(lack, 0, 8); lack -= arms;
    if (lack > 0) el = Math.max(el, Math.acos(knClamp((room - need + arms) / (l * cy), Math.cos(up), 1))), lack = need - arms - room + l * Math.cos(el) * cy;
    let step = knClamp(lack, 0, 26); lack -= step;
    if (lack > 0) el = Math.max(el, Math.acos(knClamp((room - need + arms + step) / (l * cy), Math.cos(most), 1))), lack = need - arms - step - room + l * Math.cos(el) * cy;
    const more = knClamp(lack, 0, 14), back = knClamp(lack - more, 0, 20); step += back, lack -= more + back;
    // (and if even that is not enough the shaft stands up before the shield and the iron comes down higher, on his helmet)
    if (lack > 0) el = Math.max(el, Math.acos(knClamp((room - need + arms + more + step) / (l * cy), 0.3, 1)));
    const c = l * Math.cos(el), tilt = Math.max(0, el - 0.45), x = knClamp(X - c * Math.sin(Math.max(-1, aside - 0.9 * tilt)), hx - 4, Math.max(hx, 27)), yaw = Math.asin(knClamp((X - x) / c, -0.8, 0.8)), z = knClamp(Z - c * Math.cos(yaw), cz + need - arms - step - more, hz + 10), y = Math.max(Y - l * Math.sin(el), d.bar && lack > 0 ? 6 + (S.keen - over - l - d.bar[0]) * Math.sin(el) : 0), w = e * on;
    const nx = Math.cos(el) * Math.sin(yaw), ny = Math.sin(el), nz = Math.cos(el) * Math.cos(yaw);
    F[22] += (x - hx) * w, F[23] += (y - hy) * w, F[24] += (z - hz + step) * w, F[43] += (l0 - over - l) * w, F[2] -= step * w, F[F[14] > F[19] ? 14 : 19] -= step * w;
    F[25] += (nx - H[3]) * w, F[26] += (ny - H[4]) * w, F[27] += (nz - H[5]) * w; const n = Math.sqrt(F[25] * F[25] + F[26] * F[26] + F[27] * F[27]) || 1; F[25] /= n, F[26] /= n, F[27] /= n;
  }
  var knHome = (u) => knStep(0.62, 0.86, u);
  // After it: hands and iron stay where they struck while his weight still sinks after them, then he lifts the weapon away and goes home, not through the other man
  function knRests(T, u, Q, w) {
    const o = Math.round((zi + knBefore) / (1 + knBefore) * (knRowsOf - 1)) * knN, q = knHome(u), A = knAside, S = knStill; knShowBlow(T, Math.max(u, 0.86), A, 1, 1), knShowBlow(T, Math.min(u, 0.53), S, 1, 1);
    for (let k = 22; k < knN; k++) S[k] = T[o + k]; knRegrip(S, A, q); for (let k = 0; k < knN; k++) if (k < 12 || k > 21) Q[k] += (S[k] - Q[k]) * w;
  }
  function knGuardOf(d, n) { return d.guards[Math.floor(knHash(d.seed * 5 + n * 41) * d.guards.length)]; }
  var knJoin = new Float32Array(3), knJoinE = new Float32Array(3), knQuick = 1 /* 1 in a blow: the arms go at full speed */, knHung = false; // the turn of the pelvis is worked out already (knMove)
  function knFar_(a) { if (a !== knSwing) knSwing = a, knSwingC = Math.cos(a), knSwingS = Math.sin(a); }
  // The edge of the main weapon: forward on an upright one, down on a levelled one (knEdgeOf, 04yx-fight.js). A roll turns it over
  function knEdgeAt(o, D, roll) { knEdgeOf(o, D, knKw_); if (roll) { const X = knCross(knKs_[10], D, o), c = Math.cos(roll), s = Math.sin(roll); o[0] = o[0] * c + X[0] * s, o[1] = o[1] * c + X[1] * s, o[2] = o[2] * c + X[2] * s; } }
  var knSame = (o, a) => { o[0] = a[0], o[1] = a[1], o[2] = a[2]; }; // (three numbers: quicker than set)
  function knSolve(d, F) {
    d.known || knKnow(d);
    knMemo = d.fall ? null : d.memo ??= new Float32Array(12), knFar_(d.dt > 0 ? d.dt * (knQuick > 0.99 ? 14 : 7) : 0), knSwingE = knQuick > 0.99 || d.toil > 0.5 || !(d.dt > 0) ? 1 : knEase(d.dt, 16);
    const B = d.B, J = knJoint, [R0, R1, R2, R3, R4, T0, T1] = knR, [p0, p1, p2, p3, p4, SL, SR, G, D, E, X, C, N, U] = knKs_;
    knHung ? knHung = false : knEuler(R0, F[3], F[4], F[5]);
    if (d.seatR) { const q = d.seatP, r = d.seatR; knMul(T0, r, R0), R0.set(T0), knTurn(p0, r, F[0], F[1], F[2]), p0[0] += q[0], p0[1] += q[1], p0[2] += q[2]; }
    else p0[0] = F[0], p0[1] = 94 + F[1], p0[2] = F[2];
    knPut(B, 0, R0, p0, J[0]);
    // The spine takes a bend and spreads it over its length. Upright it is hollow at the small of the back and round between the shoulders
    const hollow = d.seatR || d.fall ? 0 : 0.085 * Math.max(0, 1 - Math.abs(F[6]) * 2.2);
    knEuler(T0, F[6] * 0.45 - hollow, F[7] * 0.42, F[8] * 0.45), knMul(R1, R0, T0), knGo(p1, p0, R0, J[1], J[0]), knPut(B, 1, R1, p1, J[1]);
    knEuler(T0, F[6] * 0.55 + hollow, F[7] * 0.58, F[8] * 0.55), knMul(R2, R1, T0), knGo(p2, p1, R1, J[2], J[1]), knPut(B, 2, R2, p2, J[2]);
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
    if (ws > 0.001) { knEuler(T0, d.aimUp || 0, d.aim || 0, 0); for (let i = 0; i < 9; i++) knKw_[i] = R2[i] * (1 - ws) + T0[i] * ws; } else for (let i = 0; i < 9; i++) knKw_[i] = R2[i];
    U[0] = F[22], U[1] = F[23], U[2] = F[24], knGo(G, p2, knKw_, U, J[2]), knUnit(knTurn(D, knKw_, F[25], F[26], F[27]));
    if (d.grip) G.set(d.grip), D[0] = 1, D[1] = D[2] = 0;
    if (d.bar && !d.seatR && !d.grip && !d.fall && !d.mainBack) gvTurn(d, G, D, slid, (d.xbow || d.gun) && ws > 0.05 && d.lastB >= 0), gvOwn(d, G, D, slid); // (who stands in its way, and his own clothes: 04zy-berth.js)
    // No point and no butt goes into the earth: the bar tips up in the fist, or the fist comes up with it
    if (d.bar && !d.seatR && !d.grip) {
      const lo = d.bar[0] - slid, hi = d.bar[1] - slid, a = G[1] + D[1] * lo, b = G[1] + D[1] * hi, e = 1.5 - Math.min(a, b);
      if (e > 0) {
        const end = a < b ? lo : hi, up = e * knStep(0.25, 0.97, Math.abs(D[1])); let t = knClamp(D[1] + (e - up) / end, -0.98, 0.98); // (the steeper it hangs, the more the fist has to come up)
        G[1] += Math.max(up, e - (t - D[1]) * end);
        { const w = Math.sqrt((1 - t * t) / Math.max(0.02, 1 - D[1] * D[1])); D[0] *= w, D[2] *= w, D[1] = t; }
      }
    }
    // Shield, bow or second weapon: C the fist, N where its face looks, U its upper end
    U[0] = F[29], U[1] = F[30], U[2] = F[31], knGo(C, p2, knKw_, U, J[2]), knUnit(knTurn(N, knKw_, F[32], F[33], F[34]));
    knTurn(U, knKw_, 0, 1, 0), q = knDot(U, N), U[0] -= N[0] * q, U[1] -= N[1] * q, U[2] -= N[2] * q, knUnit(U), knCross(X, U, N);
    if (F[35]) { const c = Math.cos(F[35]), s = Math.sin(F[35]); for (let i = 0; i < 3; i++) { const e = U[i] * c + X[i] * s; X[i] = X[i] * c - U[i] * s, U[i] = e; } }
    if (d.spec && d.offItem && !d.offBack && !d.fall && !d.hawk && d.seatR) gvNeck(d, C, X, U, N, bow ? (1 - knStep(0.1, 0.5, F[39])) * (d.lastB >= 0 ? 1 : 0) : 1); // (at rest and on the ride the bow lies flat and does not stick out)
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
    // While the free hand goes to the shaft, or leaves it, it turns from the way it hangs to the way it grips
    const both = F[36], lifted = d.lift, joins = both > 0.001 && both < 0.999 && (d.offItem === 0 || d.offBack) && !bow && !d.fall;
    // The left arm of a man with a shield, a bow, a bird or nothing
    if (both < 0.999) {
      if (d.strap && !d.offBack && !d.fall) {
        // A shield on straps. C is the middle of the wood: the elbow lies low on the outside, the fist high on the inside,
        // and the wood stands as far out as the upper arm can carry it.
        const cb = 0.77, sb = 0.64, y = knHy_;
        for (let i = 0; i < 3; i++) y[i] = X[i] * cb - U[i] * sb, p3[i] = C[i] + y[i] * 18.4 - SL[i];
        let a = knDot(p3, N);
        { // would the fist be inside the chest? then the shield turns to the side
          const e = knArm1 * knArm1 - knDot(p3, p3) + a * a, s = Math.sqrt((e + Math.sqrt(e * e + 3600)) * 0.5) - a, l = knArm2 + knPalm - 3; let fx = 0, fz = 0;
          for (let i = 0; i < 3; i++) { const v = p3[i] + N[i] * s - y[i] * l; fx += R2[i] * v, fz += R2[6 + i] * v; }
          fx = (fx + 17.4) / 26, fz /= 23; const m = 1 - Math.sqrt(fx * fx + fz * fz);
          if (m > 0) { const c = Math.cos(m * 1.3), n = Math.sin(m * 1.3); for (let i = 0; i < 3; i++) { const v = N[i]; N[i] = v * c + X[i] * n, X[i] = X[i] * c - v * n, y[i] = X[i] * cb - U[i] * sb, p3[i] = C[i] + y[i] * 18.4 - SL[i]; } a = knDot(p3, N); }
        }
        const e = knDot(p3, p3) - a * a, j = knArm1 * knArm1 - e, s = Math.sqrt((j + Math.sqrt(j * j + 3600)) * 0.5), w = knArm1 / Math.sqrt(e + s * s); // (without a corner where the wood is as far off as the arm is long)
        for (let i = 0; i < 3; i++) p3[i] = SL[i] + (p3[i] + N[i] * (s - a)) * w, C[i] = p3[i] - y[i] * (knArm2 + knPalm);
        knSame(p4, U), knArm(B, 1, SL, C, U, 0, R2, { strap: 1, at: p3 });
        // the forearm carries the wood with it
        q = knDot(N, y), N[0] -= y[0] * q, N[1] -= y[1] * q, N[2] -= y[2] * q, knUnit(N), knCross(X, N, y);
        for (let i = 0; i < 3; i++) U[i] = X[i] * cb - y[i] * sb, C[i] += y[i] * 3 + N[i] * 2.1;
        knCross(X, U, N);
        // the fist closes round its strap, across the forearm
        knCross(E, y, N), knDot(E, U) < 0 && (E[0] = -E[0], E[1] = -E[1], E[2] = -E[2]), knHand(B, 1, knHt_, y, E);
      } else joins || knArm(B, 1, SL, C, U, F[40], R2, d.fall ? knLimp(d.fall.eL, d.fall.held, R2) : d.offItem === 0 && !bow ? knLoose : knFist), d.fall && knLimped(d.fall.eL, R2), knCross(X, U, N);
    }
    if (d.offBack) d.slung === 2 ? gvOnArm(d, R2) : d.slung && d.offBack === 2 ? d.cape && !d.fall || gvOnBack(d, R2, p2, R2, d.cape) : knBackItem(d, p2, R2, 22, d.offBack); else { knSame(p1, C), lifted && (p1[1] += lifted, p1[2] += d.liftZ || 0), knPut(B, 22, knCols(T1, X, U, N), p1, J[22]); }
    // Bow: the string and the arrow. The hand that draws hooks the string, the arrow lies on the bow fist.
    if (bow) {
      // the string breaks where the fingers and the nock of the arrow are, a hand above its middle
      const up = knArrowRest * F[38];
      for (let i = 0; i < 3; i++) p1[i] = E[i] = C[i] - N[i] * back + U[i] * up;
      // The tips of the limbs hang on this bone too (knBow): it grows shorter along the bow as the string comes back, and they come together
      const c = 1 - 0.36 * F[38]; T1[3] *= c, T1[4] *= c, T1[5] *= c, knPut(B, 23, T1, p1, J[23]);
      // The arrow is off: the string is gone at once, the hand goes on from where it had it
      const o = d.nocked ??= new Float32Array(3), slow = d.dt > 0 ? Math.exp(-d.dt * 9) * (1 - knStep(0.3, 0.9, held)) : 0; for (let i = 0; i < 3; i++) o[i] += ((E[i] - G[i]) * held - o[i]) * (1 - slow), G[i] += o[i];
      for (let i = 0; i < 3; i++) D[i] = U[i];
    }
    knShoulder(SR, -1, p2, R2, G);
    if (both > 0.001) {
      // Both hands on the shaft: if the left cannot come to it, the shaft comes to the left
      let at = F[37];
      E[0] = SL[0] - G[0], E[1] = SL[1] - G[1], E[2] = SL[2] - G[2];
      const along = knDot(E, D), R = 55; let far = Math.sqrt(Math.max(0, knDot(E, E) - along * along));
      if (far > R - 4) { const t = (1 - (R - 4) / far) * both; for (let i = 0; i < 3; i++) G[i] += (E[i] - D[i] * along) * t; far *= 1 - t; }
      const half = Math.sqrt(Math.max(1, R * R - far * far)), least = along - half + 6, most = along + half - 6, off = 11 * knStep(0.45, 0.85, both) /* (never on the right fist; on its way past it the hand is free) */; at = at > most ? most + 6 - 6 * Math.exp((most - at) / 6) : at < least ? least - 6 + 6 * Math.exp((at - least) / 6) : at /* (the hand comes to the end of its reach ever more slowly) */, at = F[37] > 0 ? Math.max(off, at) : Math.min(-off, at);
      knEdgeAt(E, D, F[28]), knArm(B, -1, SR, G, D, F[41], R2, knGrip(E, d.poled ? 0.8 : 0.5, 0));
      p1[0] = G[0] + D[0] * at, p1[1] = G[1] + D[1] * at, p1[2] = G[2] + D[2] * at;
      if (both < 0.999) { p1[0] = C[0] + (p1[0] - C[0]) * both, p1[1] = C[1] + (p1[1] - C[1]) * both, p1[2] = C[2] + (p1[2] - C[2]) * both; }
      let W = D, V = E; if (joins) { W = knJoin, V = knJoinE /* (a copy: the weapon itself needs its edge at full length, or it is pressed as flat as paper) */; for (let i = 0; i < 3; i++) W[i] = U[i] * (1 - both) + D[i] * both, V[i] = E[i] * both; knUnit(W); }
      knSame(p3, knHy_), knArm(B, 1, SL, p1, W, F[40], R2, knGrip(V, (d.poled || d.xbow || d.gun ? 0.1 : 0.5) * both, 0)), knSame(knHy_, p3);
    } else knEdgeAt(E, D, F[28]), knArm(B, -1, SR, G, D, F[41], R2, d.fall ? knLimp(d.fall.eR, d.fall.held, R2) : bow ? knString : knGrip(E, 0.5, d.over && F[28] > 1.57 ? 1 : 0)), d.fall && knLimped(d.fall.eR, R2);
    // In the hand the arrow points down the line it will fly
    if (bow) { for (let i = 0; i < 3; i++) p3[i] = G[i] + (p1[i] - G[i]) * Math.min(1, held * 1.7); knCols(T1, X, U, N), knPut(B, 24, T1, p3, J[24]); }
    if (d.mainBack) knBackItem(d, p2, R2, 21, d.mainBack);
    else {
      // The edge of a blade lies under the knuckles, so the wrist turns it. In a fight the blow knows better (knKeen)
      if (d.blade && both < 0.5) { const y = knHy_, s = knDot(y, D); const w = d.war || 0, m = 0.35 + 0.65 * w, n = 1 - w; for (let i = 0; i < 3; i++) E[i] = E[i] * m - (y[i] - D[i] * s) * n; q = knDot(E, D), E[0] -= D[0] * q, E[1] -= D[1] * q, E[2] -= D[2] * q, knUnit(E); }
      if (d.bar && !bow && both < 0.5 && !d.fall && !d.grip) gvCuff(d, G, D, E, slid); // (04zy-berth.js)
      knCross(X, D, E); if (slid) for (let i = 0; i < 3; i++) p1[i] = G[i] - D[i] * slid; else knSame(p1, G); knPut(B, 21, knCols(T1, X, D, E), p1, J[21]);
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
    let hi = 0, lo = 0, fh = 0, fl = 0, fm = 9, hm = 9, rh = 0, rl = 0;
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
      if (d.fall) knChain(B, i, S, T, knLeg1, knLeg2, knMix(Math.sin(yaw) + k * 0.10, R0[6] + R0[0] * 0.4 * k, d.fall.foot), knMix(0.05, R0[7] + R0[1] * 0.4 * k, d.fall.foot), knMix(Math.cos(yaw), R0[8] + R0[2] * 0.4 * k, d.fall.foot), 1, J, knManBind);
      else knChain(B, i, S, T, knLeg1, knLeg2, Math.sin(yaw) + (d.seatR ? k * 0.62 : k * 0.10), d.seatR ? 0.35 : 0.05, Math.cos(yaw), 1, J, knManBind);
      // How far the thigh swings forward, seen from the hips
      const sy = Math.sin(F[4]), cy = Math.cos(F[4]), sw = d.seatR ? Math.atan2(knKe_[2] - S[2], S[1] - knKe_[1]) : Math.atan2((knKe_[2] - S[2]) * cy + (knKe_[0] - S[0]) * sy, Math.max(4, S[1] - knKe_[1]));
      if (d.fall) { const a = knKe_[0] - S[0], b = knKe_[1] - S[1], c = knKe_[2] - S[2], w = Math.atan2(a * R0[6] + b * R0[7] + c * R0[8], Math.max(4, -(a * R0[3] + b * R0[4] + c * R0[5]))); fh = Math.max(fh, w), fl = Math.min(fl, w), fm = Math.min(fm, w), hm = Math.min(hm, Math.max(0, sw)); }
      hi = Math.max(hi, sw), lo = Math.min(lo, sw);
      if (d.robe || !d.seatR && !d.fall && d.tread[gaCloth]) { const a = Math.atan2((T[2] - S[2]) * cy + (T[0] - S[0]) * sy, Math.max(9, S[1] - T[1])); rh = Math.max(rh, a), rl = Math.min(rl, a); }
      knEuler(T0, F[f + 3], F[f + 4], 0), d.seatR ? (knMul(T1, d.seatR, T0), knPut(B, i + 2, T1, T, J[i + 2])) : d.fall ? (knMul(T1, R0, T0), knMid(T1, T0, T1, d.fall.foot), knPut(B, i + 2, T1, T, J[i + 2])) /* standing, his soles belong to the ground, lying to his legs */ : knPut(B, i + 2, T0, T, J[i + 2]);
    }
    // Skirts follow the leading and the trailing thigh, the cloak falls behind and lags. A long robe hangs from the knee to the shin.
    if (d.robe) hi = Math.max(hi * 0.72, rh * 0.8) + 0.05, lo = Math.min(lo * 0.72, rl * (d.fall ? 0.8 : 0.82 + 0.22 * d.tread[gaJog])) - 0.05; else lo = Math.min(lo, rl * 0.45); // (a long coat is kicked up by the heel)
    knGo(p1, p0, R0, J[17], J[0]);
    if (d.fall) { // from hanging upright to lying round the man
      const g = d.fall.limp, most = 1.6, KQ = 0.25; { const m = Math.max(0, fm) * KQ; fl = Math.max(fl, m), lo = Math.max(lo, hm * KQ); }
      // Cloth does not stretch: where one thigh is far before the other the seams at the sides hold front and back together
      { const a = hi - lo - most, b = fh - fl - most; a > 0 && (hi -= a * 0.45, lo += a * 0.55), b > 0 && (fh -= b * 0.45, fl += b * 0.55); }
      knEuler(T0, -hi * 0.97, F[4], 0), knEuler(R3, -fh * 0.95, 0, 0), knMul(T1, R0, R3), knMid(T0, T0, T1, g), knPut(B, 17, T0, p1, J[17]);
      knEuler(T0, -lo * 0.97, F[4], 0), knEuler(R3, -fl * 0.97, 0, 0), knMul(T1, R0, R3), knMid(T0, T0, T1, g), knPut(B, 18, T0, p1, J[18]);
    } else knEuler(T0, -hi * (d.seatR ? 0.72 : 0.97), F[4], 0), knPut(B, 17, T0, p1, J[17]), knEuler(T0, d.seatR ? 0.2 - lo * 0.8 : -lo * 0.97, F[4], 0), knPut(B, 18, T0, p1, J[18]);
    if (d.cape) {
      const yaw = F[4] + F[7], turn = F[4] + F[7] * 0.85;
      knGo(p1, p2, R2, J[19], J[2]);
      const a = Math.max(0.02, d.capeA, knOverBack(B, p1, yaw, 0, 4), knOverElbow(B, p2, yaw)); let b = Math.max(d.capeB, a * 0.6, d.seatR ? 0 : -lo * 0.75); const on = d.slung === 1 && d.offBack === 2 && !d.fall; if (on) d.gvLean = Math.max(0.02, knOverBack(B, p1, yaw, 0, 4), Math.min(a, (d.seatR ? 0.0 : 0.14) - Math.asin(R2[7]))), b = Math.min(b, d.gvLean + 0.03);
      if (d.fall) knEuler(T0, a, yaw, 0), knMid(T0, T0, R2, d.fall.limp), knPut(B, 19, T0, p1, J[19]), knPut(B, 20, T0, knGo(p3, p1, T0, J[20], J[19]), J[20]);
      else knEuler(T0, on ? d.gvLean : a, yaw, 0), knPut(B, 19, T0, p1, J[19]), on && gvOnBack(d, T0, p2, R2, true), knGo(p3, p1, T0, J[20], J[19]), on || (b = Math.max(b, knOverBack(B, p3, turn, 4, 6))), knEuler(T0, b, turn, d.capeS || 0), knPut(B, 20, T0, p3, J[20]);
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

  // ----- A weapon laid on its mark -----
  // How far up the weapon points in the pose with which this trade aims
  function knAimPose(M) { const a = M.aim, k = a[39] ? 32 : 25; return M.lay ??= Math.asin(a[k + 1] / (Math.hypot(a[k], a[k + 1], a[k + 2]) || 1)); }
  // Arms and weapon turn together, up by u and to his left by a, about the cheek where string and butt lie; back and head go with them. A dart turns in the hand alone
  function knAimOn(d, F, u, a) {
    const c = Math.cos(u), s = Math.sin(u), C = Math.cos(a), S = Math.sin(a), held = d.style !== "throw", w = F[42];
    if (w < 0.01) return;
    for (let k = held ? 22 : 25; k < 35; k += k === 25 ? 4 : 3) {
      const at = k === 22 || k === 29, x = F[k] + (at ? 7 : 0), y0 = F[k + 1] - (at ? 152 : 0), z0 = F[k + 2] - (at ? 5 : 0), y = y0 * c + z0 * s, z = z0 * c - y0 * s, X = x * C + z * S - (at ? 7 : 0), Y = y + (at ? 152 : 0), Z = z * C - x * S + (at ? 5 : 0);
      F[k] += (X - F[k]) * w, F[k + 1] += (Y - F[k + 1]) * w, F[k + 2] += (Z - F[k + 2]) * w;
      if (!held) return;
    }
    d.bow ? F[35] -= 0.2 * u * w : F[22] += 11 * Math.abs(u) * w; // (the upper string stays clear of his brow, the left forearm out of the way of the right one)
    F[6] -= 0.35 * u * w * Math.max(0, 1 - Math.abs(d.aim || 0)), F[9] -= 0.7 * u * w, F[10] += 0.6 * a * w, F[7] += 0.3 * a * w;
  }

  // ----- One frame of one soldier -----
  var knClock = new Map(), knClockNext = new Map(), knWind = { x: 0.8, z: 0.35 };
  var knLerp = (o, P, t) => { if (t > 0.999) o.set(P); else if (t > 0.001) for (let k = 0; k < knN; k++) o[k] += (P[k] - o[k]) * t; };
  var knHash = (n) => { let s = Math.imul(n ^ 0x5bd1e995, 0x2c1b3c6d); s ^= s >>> 13, s = Math.imul(s, 0x297a2d39); return ((s ^ (s >>> 16)) >>> 0) / 4294967296; };
  var knSharp = false, knCoarse = false; // true while the camera is so close that the fine figures are drawn; so far away that a man is 40 dots high
  // What a follower catches up in dt seconds at this rate. All men of one picture ask for the same few numbers
  var knEased = new Float64Array(64).fill(-1), knEaseDt = -1;
  function knEase(dt, rate) { if (dt !== knEaseDt) knEaseDt = dt, knEased.fill(-1); const v = knEased[rate]; return v < 0 ? knEased[rate] = 1 - Math.exp(-dt * rate) : v; }
  // From which side the player looks. x, z: the way a man looks whose back is seen best: away from the player and a little to the left of the picture, since there too a shaft held for the front
  // points at the camera. still: what counts without a view (0 from the front, 1 from behind)
  var knEye = { on: false, x: 0, z: 1, still: 0 }, knWays = [0, 1, 2].map(() => new Float32Array(knN));
  // Way i of standing, as this side of him wants it
  function knWay(d, M, i, o) {
    const u = M.back ? knStep(0, 1, d.away) : 0, A = M.stand[i];
    if (u < 0.004) return A;
    const B = M.back[i]; if (u > 0.996) return B;
    const W = knWays[o]; for (let k = 0; k < knN; k++) W[k] = knMix(A[k], B[k], u);
    return W;
  }
  function knMove(d, action, t, dist, s, brace, charge, hit0, f) {
    if (d.fall) return;
    const c = d.c, M = knMoves[d.way || d.style], b = f ? f.attack ?? -1 : action === "attack" ? (s + zi) % 1 : -1, w = f?.locomotion ?? (action === "walk" || action === "carry" ? 1 : 0), hit = f?.hit ?? hit0 ?? 0, guard = f?.guard ?? 0;
    // Some thirty poses a second are enough for men who only stand and breathe, and from far away for walkers: there a step
    // moves a foot by about one dot between two pictures (not so for a trotting horse). Blows, blocks and shots are shown in full,
    // but not where a man is only some forty dots high.
    if (f && (knCoarse || b < 0 && hit < 0.01 && guard < 0.01 && !(d.jolted > 0.7)) && !f.climbing && !d.guard && d.known && !d.loose && t > d.last && t - d.last < 0.026 && (w < 0.01 || !knSharp && !(d.spec && d.v > 1)) && (action === "idle" || action === "walk" || action === "carry" || action === "attack" && (knCoarse || !M.aim)) && !brace === !d.was) { if (d.beat ??= d.seed & 1) d.beat = 0; else { f.landed = false; return 1; } }
    d.was = !!brace;
    const step = t - (d.last ?? t), live = f && d.last != null && step >= 0 && step < 0.4, dt = d.dt = live ? step : 0, k7 = live ? knEase(dt, 7) : 1, e6 = knEase(dt, 6), fight = action === "attack" || b >= 0 ? 1 : 0, work = action === "gather" || action === "build" ? 1 : 0, heal = action === "heal" ? 1 : 0;
    d.last = t;
    // How far and how fast
    const gone = d.dist == null ? 0 : dist - d.dist, moved = gone >= 0 && gone < 1.2 ? gone : 0;
    d.dist = dist;
    if (dt > 0) d.v = knMix(d.v ?? 0, moved / dt, e6); else d.v ??= w * (d.spec ? 2.4 : 1.7);
    let v = d.v; const on = d.spec; on || d.known || knKnow(d); const W = d.tread, C = d.cx != null && d.cx[cxRest] === 0 ? d.cx : null, fresh = b >= 0 && (d.lastB == null || d.lastB < 0 || b < d.lastB - 0.2), comes = C !== null && cxComes(d, C, b, dt, fresh), rush = C !== null ? C[cxRush] : 0, take = C !== null ? C[cxTake] : 0; // (04yza-clash.js)
    let pace = 0, going = false;
    if (on) d.step = knClamp(0.75 + 0.38 * v, 0.85, 2.2) * (d.mount === "elephant" ? 0.92 : 1);
    else {
      const fast = dt > 0 ? moved / dt : v, off = comes ? false : f ? W[gaGoing] ? w > 0.18 && v > 0.06 : w > 0.3 && (moved > 0 || !live) : w > 0.5;
      // The figure is at full speed from one picture to the next: so are his legs, while his weight (gaHeft) comes after
      if (live && off && !W[gaGoing]) d.v = v = Math.max(v, fast * 0.9); W[gaHeft] = live && W[gaHeft] >= 0 ? W[gaHeft] + (fast - W[gaHeft]) * e6 : fast;
      // Walk or jog? The speed decides, and who does the one keeps to it until he is clearly too fast or too slow for it
      pace = v / d.big, going = off, W[gaJogs] = pace - W[gaPlod] > (W[gaJogs] ? knWalkTo : knJogFrom) ? 1 : 0, W[gaJog] = !live ? W[gaJogs] : off && !W[gaGoing] ? W[gaJogs] || 0.6 * knStep(1.4, 1.7, pace) : off ? knMix(W[gaJog], W[gaJogs], e6) : W[gaJog];
      d.step = (W[gaJog] < 0.998 ? knPaceSize(0, pace) * (1 - W[gaJog]) : 0) + (W[gaJog] > 0.002 ? knPaceSize(1, pace) * W[gaJog] : 0), d.step *= d.cm * d.big * d.wide;
      live && going && !W[gaGoing] && (knSetOff(d, pace), W[gaStop] = 0, d.setOff = t, f.lastFoot = Math.floor(d.phase * 2)); live && !going && W[gaGoing] && !comes && knBrake(d, pace); W[gaStop] > 0 && (W[gaStop] = fight && b >= 0 ? 0 : Math.max(0, W[gaStop] - dt)); W[gaGoing] = going ? 1 : 0;
      { const e = live ? knEase(dt, 18) : 1, g = going ? 1 : 0; W[gaGo1] = knMix(W[gaGo1], g, e), W[gaGo] = knMix(W[gaGo], W[gaGo1], e), W[gaGo] < 0.002 && !going && (W[gaGo] = 0); }
      // Which way he goes, seen from the way he looks: aside and back as well
      if (d.slip && moved > 0 && dt > 0) { const x = d.slip.x, z = d.slip.z, l = Math.sqrt(x * x + z * z); if (l > 0.05 && (W[gaWay] || x * x > 0.01 * z * z || z < 0)) { const e = knEase(dt, 7), a = knMix(W[gaWay], x / l, e), c = knMix(W[gaAhead], z / l, e), n = Math.sqrt(a * a + c * c) || 1; W[gaWay] = a / n, W[gaAhead] = c / n; } }
    }
    if (d.phase == null) d.phase = d.seed * 0.618 + dist / d.step; else if (f) d.phase += moved / d.step * (!on && t - d.setOff < 0.7 ? 1 + 0.22 * d.sway : 1) /* (at first he takes shorter steps, one more than the other) */; else d.phase = d.seed * 0.618 + dist / d.step;
    // A company keeps step, as far as men do who were never drilled
    if (f && w > 0.6 && !on && d.band && dt > 0) {
      const now = d.phase * knTau, m = knClockNext.get(d.band) || [0, 0], old = knClock.get(d.band);
      m[0] += Math.cos(now), m[1] += Math.sin(now), knClockNext.set(d.band, m);
      if (old && Math.hypot(old[0], old[1]) > 1.5) { let e = Math.atan2(old[1], old[0]) - now + (d.sway - 0.5) * 3.4; e -= Math.round(e / knTau) * knTau, d.phase += knClamp(e / knTau, -0.10, 0.10) * dt * 1.4; }
    }
    if (f) { const foot = Math.floor(d.phase * 2); f.landed = f.lastFoot != null && foot > f.lastFoot && w > 0.34 && moved > 0, f.lastFoot = foot; }
    const war = d.war = knMix(d.war ?? fight, Math.max(fight, brace || rush > 0 || take > 0 ? 1 : 0, guard > 0.3 ? 1 : 0), !fight && live ? knEase(dt, d.bow ? 3 : !brace && d.fight && w < 0.3 ? 2 : 7) : live && d.poled ? knEase(dt, 6) /* (a long shaft is not swung about like a sword) */ : k7), march = d.march = knMix(d.march ?? w * (1 - war), w * (1 - war * 0.9), live ? knEase(dt, 9) : 1), Q = knQ;
    d.brace = knMix(d.brace ?? 0, brace ? 1 : 0, k7), d.rush = knMix(d.rush ?? 0, charge ? 1 : 0, k7), d.toil = knMix(d.toil ?? work, work, k7), d.pray = knMix(d.pray ?? heal, heal, k7);
    // Standing: weight goes from leg to leg, eyes wander
    if (M.back) { const to = knEye.on && d.cosA != null ? knStep(0, 0.35, d.sinA * knEye.x + d.cosA * knEye.z) : knEye.still; d.away = d.away < 0 || !live ? to : d.away + knClamp(to - d.away, -0.9 * dt, 0.9 * dt); }
    const stand = knWay(d, M, d.seed % M.stand.length, 0), T = t + d.seed * 7.31, lean = Math.sin(T * 0.33), easy = (1 - (on ? w : march)) * (1 - war) * (1 - d.toil);
    const armed = war * (1 - march * 0.4), full = armed > 0.999; // (on guard nothing is seen of how he stands and marches)
    full || march > 0.999 || Q.set(stand);
    // Nobody stands for minutes like a post: now and then a man takes up another way to stand, one foot after the other
    d.stood = easy > 0.6 ? (d.stood || 0) + dt : 0;
    if (d.stood > 0 && M.stand.length > 1) {
      const long = knLong(d), u = d.stood / long, i = Math.floor(u), n = M.stand.length, q = knClamp((u - i - 1) * long / 1.9 + 1);
      i > 0 && Q.set(knWay(d, M, (d.seed + i) % n, 1));
      if (q > 0) {
        const N = knWay(d, M, (d.seed + i + 1) % n, 2), a = knStep(0, 0.55, q), b = knStep(0.45, 1, q), m = knStep(0.05, 0.95, q);
        for (let k = 0; k < knN; k++) Q[k] = knMix(Q[k], N[k], k > 11 && k < 17 ? a : k > 16 && k < 22 ? b : m);
        // a weapon turned end for end goes round by the outside, not through the man
        const S = knWay(d, M, (d.seed + i) % n, 1), o = Math.sin(Math.PI * m) * knStep(0.75, -0.3, S[25] * N[25] + S[26] * N[26] + S[27] * N[27]);
        Q[22] -= 4 * o, Q[24] += 5 * o, Q[25] -= 0.85 * o, Q[27] += 0.35 * o, S[37] * N[37] < 0 && S[36] * N[36] > 0.5 && knChangeHands(Q, S[37], N[37], m);
        if (!on) Q[13] += 4 * Math.sin(Math.PI * a), Q[18] += 4 * Math.sin(Math.PI * b);
      }
    }
    // One leg carries: the pelvis stands over it, drops on the free side and the spine brings the shoulders back over the foot. The free knee hangs loose
    let bears = 0;
    if (!on) bears = knClamp(Q[0] * 0.42 + lean * 1.1, -1, 1), bears *= 1.5 - 0.5 * bears * bears, Q[0] += bears * 3.0 * easy, Q[5] += bears * 0.055 * easy, Q[8] -= bears * 0.085 * easy, Q[4] += bears * 0.05 * easy, Q[7] -= bears * 0.03 * easy, Q[bears > 0 ? 19 : 14] += 4 * Math.abs(bears) * easy, Q[bears > 0 ? 17 : 12] -= 2 * bears * easy;
    const beat = Math.floor(T / 3.1), glance = (knHash(beat + d.seed * 31) - 0.5) * 1.5, held = knHash(beat * 7 + d.seed) > 0.45 ? 1 : 0;
    d.gaze = knMix(d.gaze ?? 0, glance * held * (1 - w * 0.75) * (1 - war), live ? knEase(dt, 5) : 1);
    full || knRegrip(Q, M.marches ? M.marches[(d.seed * 7 + (d.seed >> 3)) % M.marches.length] : M.march, march);
    // The enemy is near and it is not his turn yet: he makes himself ready
    if (!full && d.fight?.wait) { const near = knClamp(((d.alert || 0) - 0.02) * 1.02) * (1 - d.toil) * (1 - march * 0.7); near > 0.01 && knRegrip(Q, d.fight.wait, near); }
    war > 0.001 && knRegrip(Q, d.fight ? knGuardNow(d, dt, t) : M.ready, armed), d.close > 0.004 && war > 0.001 && C === null && knRegrip(Q, d.fight.guards[d.fight.close], armed * knStep(0, 1, d.close)), d.fight && war < 0.98 && war > 0.02 && (Q[36] < 0.5 || d.poled) && (Q[24] += (Q[36] < 0.5 ? 40 : 26) * war * (1 - war)) /* a weapon goes up and down in front of him, not past his ribs */, M.brace && knRegrip(Q, d.fight?.brace || M.brace, d.brace), M.charge && knLerp(Q, M.charge, Math.max(d.rush, war * 0.55 * w));
    if (C !== null && (take > 0.001 || rush > 0.001) && d.fight) cxPoses(d, Q, C, take, rush, going);
    // Blows
    const ranged = M.aim;
    if (fresh) d.blow = (d.blow || 0) + 1;
    d.lastB = b;
    let quick = 0, blow = 0, lands = 0, lander = 0, D = null;
    d.since = b >= 0 ? 0 : (d.since ?? 9) + dt;
    if (ranged) {
      // One table from shot to shot (knForgeShot, 04yx-fight.js): b is his place in it, after the blow the share of the time until the next one
      const bow = d.style.endsWith("bow") && !d.xbow, tail = fight ? knClamp(d.since / d.rest) : 1, x = b >= 0 ? b : 1 + tail;
      let shot = 1;
      if (fight) {
        shot = b >= 0 ? b < zi ? 1 : 0 : tail < (bow ? 0.12 : 0.62) ? 0 : 1;
        if (b >= zi && d.P) d.P[38] = 0, d.P[39] = 0; // (a string does not come home slowly)
        const r = d.style[0] === "r"; knShowShot(d.shots, knShotAt(d, x), Q, r ? 1 : (1 - 0.9 * march) * knStep(0, 0.55, war)), quick = b >= 0 || r ? 1 : knStep(0.75, 1, war);
      }
      d.shot = fight ? shot : d.xbow ? 1 : war > 0.5 ? 1 : 0;
      d.aim = knMix(d.aim || 0, (f?.aimYaw || 0), live ? knEase(dt, 12) : 1);
      // As long as he aims, and again when the weapon comes up for the next shot, it lies on the mark (mzAim, 05n-shots.js)
      const lay = !fight || f?.aimUp == null ? 0 : x < 0.52 ? 1 : knStep(0.95, 0.55, x) + knStep(1.78, 1.97, x);
      d.layUp = knMix(d.layUp || 0, lay && lay * (f.aimUp - knAimPose(M)), live ? knEase(dt, 14) : 1), d.layOff = knMix(d.layOff || 0, lay && lay * f.aimOff, live ? knEase(dt, 14) : 1);
    } else if (d.fight) {
      // How long until the next blow? The simulation counts in tenths of a second, he counts on in between
      let u = b; W[gaHaste] = 1;
      if (b >= 0) d.wait = null;
      else if (fight && s > 0 && w < 0.3 && !(C !== null && C[cxPend])) { const left = (1 - s) * d.every; d.wait = d.wait == null ? left : Math.max(left - 0.1, Math.min(left, d.wait - dt)), u = -Math.max(0, d.wait) / d.span; } else d.wait = null, u = -9;
      if (u <= -knBefore && d.meets > 0) d.meets = Math.max(0, d.meets - dt * 5); // (the blow is over: what held his iron lets go bit by bit)
      if (u > -knBefore) {
        const n = (d.blow || 0) + (b < 0 ? 1 : 0), first = C !== null && C[cxHit] > 0, k = first ? C[cxBlow] : knBlowNow(d, n, b), S = d.fight, kind = S.blows[k], B = first ? kind.home : kind.butt ? S.close : S.after ?? knGuardOf(d, n);
        d.cuts = S.keen && !kind.point ? 1 : 0, d.lays = kind.lay || 0, blow = knStep(-knBefore, -knBefore + 0.15 + (kind.butt && !first ? 0.35 * (1 - d.close) : 0), u) /* (when a foe is suddenly close the shaft needs longer to come up for the butt) */, D = knBlowTable(S, k, first ? 0 : kind.butt ? S.close : d.onGuard, B), lands = D.far, knShowBlow(D, u, Q, blow, 1 - march), quick = 1, W[gaHaste] = 1 - 0.26 * blow; // (in a blow the feet are quicker)
        // What he strikes stops him (knMeets): there the iron stays for a moment, then he takes it home
        if (fresh || first || b >= 0 && b < 0.02 || !live || d.his === null) d.meets = 0, d.meet !== null && (d.meet[6] = 0); /* (he may come back into the picture in the middle of another blow, at a house: then there is nobody whom he met) */
        else if (d.meets > 0) { if (b < 0 || b > 0.8 || d.his.fall) d.meets = Math.max(0, d.meets - dt * (d.his.fall ? 7 : 5)); b > zi && !kind.pulls && knRests(D, u, Q, d.meets); }
        if (S.gives && d.cuts && !first) knGives(d, D, Q, u, n, march); else d.given = 0;
        lander = b >= 0 && !first && (kind.butt ? 2 : d.cuts && d.hews && !kind.left ? 1 : 0); // (a sword goes on through its cut)
        b >= 0 && (d.next = kind.butt ? d.onGuard : B);
      }
      if (b < 0 && d.next != null) d.onGuard = d.next, d.next = null, d.wasGuard = null, d.nextGuard = t + (d.fight.after != null ? 0.2 : 2.5 + 4 * d.sway);
      d.leisure = u < -knBefore ? knClamp((-knBefore - u) * 3) : 0;
    }
    if (d.style === "throw" || d.style === "sling") d.shot = b < 0 ? (fight ? d.since > d.rest * 0.35 : 1) : b < 0.43 ? 1 : 0;
    if (d.style === "sling" && fight && w < 0.5) knWhirl(d, Q, t, b), quick = b >= 0 ? 1 : knStep(0.75, 1, war), blow = b < 0 ? 0 : 1;
    if (d.hawk) { const q = b < 0 ? 0 : knStep(0.18, 0.46, b) * (1 - knStep(0.62, 1, b)); d.lift = q ? q * 62 : 0, d.liftZ = q * 150; }
    // Work: long, heavy strokes
    if (d.toil > 0.01 && M.lift) {
      const q = (t * 1.04 % 1 + 1) % 1, L = knF; let e = q < 0.30 ? knStep(0, 0.29, q) : q < 0.575 ? 1 - knStep(0.36, 0.575, q) ** 1.6 : 0; L.set(M.hit), knLerp(L, M.lift, e), e *= 1 - e, L[26] += 2.4 * e, L[24] += 36 * e; // (the iron goes up and over, not past his hip)
      knLerp(Q, L, d.toil), quick = 1;
    }
    d.pray > 0.01 && M.heal && (knLerp(Q, M.heal, d.pray), knHealing(d, Q, t, d.pray));
    // Weight in every change of pose: it gathers speed and comes to rest, one filter after the other. A blow brings its own timing and gets one quick filter only
    const P = d.P ??= new Float32Array(knN * 2); // what he shows, then the first filter
    const F = knF;
    if (d.P0 && d.fight && d.fight.keen) { let w = Math.round((P[28] - Q[28]) / knTau) * knTau; w && (P[28] -= w, P[28 + knN] -= w), w = Math.round((P[35] - Q[35]) / knTau) * knTau, w && (P[35] -= w, P[35 + knN] -= w); } // (an edge that went all the way round is where it was)
    if (!d.P0 || !live) { for (let k = 0; k < knN; k++) F[k] = P[k] = P[k + knN] = Q[k]; d.P0 = 1; }
    else if (quick === 1) { d.sure = Math.min(1, (d.sure || 0) + dt * 7); const r = 1 - Math.exp(-dt * (24 + 170 * d.sure * d.sure)); /* (from wherever he is he falls in with the blow, then nothing holds it back) */ for (let k = 0; k < knN; k++) { const q = P[k + knN] = Q[k]; F[k] = P[k] += (q - P[k]) * r; } if (!on && march < 0.01) for (let k = 12; k < 22; k++) if (k !== 15 && k !== 20) F[k] = P[k] = Q[k]; }
    else { d.sure = 0; const r = knEase(dt, (d.bow && war > 0.03 && !fight ? 9 : 16) + Math.round(24 * quick)); /* after the last shot a bow sinks, it does not drop */ for (let k = 0; k < knN; k++) { const n = P[k + knN] += (Q[k] - P[k + knN]) * r; F[k] = P[k] += (n - P[k]) * r; } }
    // A weapon that is turned end for end (point down in front of him, point up on the way) goes round by the outside: straight through, the wrist would have to snap over
    if (quick < 1 && !on) { const n = Math.sqrt(F[25] * F[25] + F[26] * F[26] + F[27] * F[27]); if (n < 0.9) { const k = (0.9 - n) * (0.9 - n) * 1.5; F[25] -= 0.95 * k, F[27] += 0.55 * k; } }
    // From the hip to the shoulder a javelin goes round by the outside: straight up, the fist would pass through his armpit
    if (d.style === "throw" && blow < 0.99 && F[23] > 98 && F[23] < 160) { const x = (F[23] - 98) / 62, a = 4 * x * (1 - x) * (1 - blow); F[22] -= 9 * a, F[24] += 24 * a; }
    // The poses tell where the middle of a strapped shield goes. A shield held by its grip hangs lower on the way; an empty hand stays by the body.
    if (!on && !d.strap && (d.style === "one" || d.style === "spear" || d.style === "throw" || d.style === "sling")) {
      const g = d.offItem ? knStep(10, 34, F[31]) : war;
      if (d.offItem) F[30] -= 16 * (1 - g) + 3 * g, F[31] += 2 * (1 - g), F[35] = 0;
      else { const k = d.fight === knFights.dart ? 1 - war : 1 /* (a javelin needs the free arm too) */, whirl = d.style === "sling", o = knFreeHand[(d.seed >> 1) % knFreeHand.length], w = whirl ? knFreeWhirl : knFreeWar[(d.seed >> 1) % knFreeWar.length]; for (let i = 0; i < 6; i++) F[29 + i] += (o[i] + (w[i] - o[i]) * g - F[29 + i]) * k; F[35] = 0; if (d.brace > 0.01 && d.style === "one" && F[36] < 0.98) { const e = d.brace * (1 - blow) * (1 - F[36]); F[22] += (-25 - F[22]) * e, F[23] += (101 - F[23]) * e, F[24] += (30 - F[24]) * e, F[25] += (0.12 - F[25]) * e, F[26] += (0.42 - F[26]) * e, F[27] += (0.90 - F[27]) * e, F[1] -= 3 * e, F[6] += 0.08 * e; } /* (nothing to hide behind: he crouches, his blade low before the hip) */ }
    }
    // The right hand of a man with a great axe slides along the haft, a sword gives no more than its hilt
    if (d.style === "two" && F[36] > 0) { if (d.haft) F[43] += Math.max(0, -F[37] + d.haft); else F[37] = Math.max(F[37], d.hilt); }
    // Breath, deep and fast for a while after a fight; the raised guard
    const puff = d.puff = on || !(dt > 0) ? d.puff || 0 : fight ? Math.min(1, (d.puff || 0) + dt * 0.10) : (d.puff || 0) * (1 - knEase(dt, 1) * 0.16), deep = 1 + 2.6 * puff * (1 - war), breath = Math.sin(T * 1.7 + (d.pant = (d.pant || 0) + dt * 2.6 * puff));
    F[6] += 0.010 * breath * deep, F[23] += 0.5 * breath * deep, F[30] += 0.4 * breath * deep, F[9] += 0.012 * breath * deep, F[10] += d.gaze + d.eyes * (1 - 0.7 * war), on || (F[7] += (d.gaze + d.eyes * 0.5) * 0.20 * easy, F[4] += d.gaze * 0.07 * easy);
    if (guard > 0.01 && (d.style === "one" || d.style === "spear" || d.style === "r-one")) { const g = Math.min(1, guard * 1.4); F[29] += (4 - F[29]) * g, F[30] += (126 - F[30]) * g, F[31] += (39 - F[31]) * g, F[32] *= 1 - g, F[33] += 0.15 * g, F[34] += (1 - F[34]) * g, F[1] -= 2 * g; }
    // Behind a comrade the long weapon goes over his shoulder
    if (d.behind > 0.01 && d.long && !on) {
      const q = d.behind * war * knStep(0.80, 0.45, Math.abs(F[26])), close = 1 - Math.min(1, Math.abs((d.beside || 0) + 27) / 18);
      F[23] += (159 + 9 * close - F[23]) * q, F[26] += (0.05 + 0.15 * close) * q, F[41] += (0.45 - F[41]) * q, F[40] += (0.10 - F[40]) * q;
    }
    // The iron goes to the enemy and not far out of his back. In a thrust the arms stay bent, then the shaft (as much of it from the wind-up on as will be too long at the hit, or the point would not move at all) slides back through the fists, but never till they hold it in the
    // middle; what is still too long goes past his side. In a cut it is the blade that has to meet him, not the spike: first the hands slide, then the arms give
    if (lander && d.his !== null && !on && march < 0.5) knMeets(d, F, D, b, lander);
    let slid = 0; if (d.stop > 0.01 && d.foe && d.bar && !on && F[27] > 0.5 && d.meets < 1) {
      // The wood that is beaten down on his shoulder stays on it, beside the head
      const lays = d.lays * blow * d.stop * knStep(0.95, 0.62, b); if (lays > 0) { const l = Math.max(30, d.foe - F[2] - 30 * (F[3] + F[6]) - F[24]), y = (170 - F[23] - F[1]) / l * F[27]; F[25] += ((20 + d.foeX - F[22] - F[0]) / l * F[27] - F[25]) * lays, F[26] < y && (F[26] += (y - F[26]) * lays); }
      const cut = blow > 0.5 && d.cuts, two = F[36] > 0.5, leaps = C !== null, own = leaps ? cut || !two ? 0 : knStep(0.31, 0.44, b) : 1 /* (in a charge, from the run to the shock, and in him who receives one, the arms give as they always did) */, level = leaps ? F[27] > 0.6 ? 1 : 0 : knStep(0.5, 0.8, F[27]) /* (a shaft that comes down begins to stop bit by bit) */, now = F[2] + 30 * (F[3] + F[6]) + F[24] + F[27] * ((cut ? d.fight.keen + 8 : d.bar[1]) - F[43] - d.haft), out = Math.max(0, (blow > 0 && !cut && D && (leaps || d.nearBlow < 0) ? knMix(now, (own < 1 && D.was || lands) * (1 - own) + lands * own + d.bar[1], blow) : now) - d.foe) * d.stop * war * level * (1 - lays) * (1 - d.meets), slide = !two ? 34 : cut ? 24 + 8 * own : d.bar[1] > 200 ? 78 : 42 + 6 * own;
      const arms = Math.min(cut || two ? Math.max(0, out - (cut ? slide : slide * own)) : out, cut ? (two ? 24 : 16) : Math.max(0, F[24] + (two ? 34 : 24)), two && !cut ? 24 - 20 * own : 24), back = Math.min(out - arms, slide), step = !two || leaps ? 0 : cut ? knClamp(out - arms - back, 0, 20) * blow : knClamp(out - arms - back - 13, 0, 13) * blow, left = out - arms - back - step;
      F[24] -= arms, slid = back / F[27], F[2] -= step, F[F[14] > F[19] ? 14 : 19] -= step, cut || (F[1] += step * 0.3) /* (and he steps less far, the rear leg stays long; in a cut he stays down in his knee, that is its weight) */; if (!(left > 3) || cut) d.past = 0; else { const x = F[22] + F[25] / F[27] * (d.foe - F[24]) - d.foeX; if (leaps || !d.past || x * d.past < -26) d.past = x < 0 ? -1 : 1; /* (on which side of him it goes past: he does not change his mind) */ const to = 32 * d.past; (to - x) * to > 0 && (F[25] += (to - x) / (d.foe - F[24]) * Math.min(1, left / 16)); }
    }
    // The hands run along the shaft, they do not leap: after the blow, when it goes up before a man who stands close, they need a fifth of a second for the way back, and the butt stays out of the ground
    if (slid !== 0 || d.slid !== 0) { if (live && C === null) { const m = dt * (500 + 6000 * blow); slid = knClamp(slid, d.slid - m, d.slid + m), slid > 0 && F[26] > 0.2 && d.bar && (slid = Math.min(slid, Math.max(0, (F[23] + F[1] - 4) / F[26] + d.bar[0] - F[43]))); } d.slid = slid, F[43] += slid; }
    if (!on && war > 0.05 && w < 0.5) knRestless(d, F, t, war * (1 - w) * (b < 0 ? 1 : 0.3), d.fight ? d.leisure ?? 1 : ranged ? 0 : 1);
    // Someone strikes at him: the shield goes to meet the blow, a man without one leans away from it
    if (d.met > 0.01 || d.threat >= 0) {
      const p = d.threat, m = p >= 0 && (b < 0 || b > 0.62) && !(f && f.climbing) ? knStep(0.12, 0.27, p) * knStep(0.92, 0.60, p) : 0; d.met = live ? knMix(d.met || 0, m, knEase(dt, m > d.met ? 32 : 9)) : m; // (up in a tenth of a second, down slowly)
      const g = d.met * (1 - blow * 0.8);
      if (d.offItem && !d.bow && !d.xbow && !d.offBack && d.style !== "dual") F[29] += (6 - F[29]) * g, F[30] += (148 - F[30]) * g, F[31] += (38 - F[31]) * g, F[32] += (0.06 - F[32]) * g, F[33] += (0.28 - F[33]) * g, F[34] += (0.96 - F[34]) * g, on || (F[1] -= 6 * g, F[6] += 0.10 * g, F[9] += 0.10 * g); // (he ducks behind it)
      else F[6] -= 0.10 * g, on || (F[2] -= 5 * g, F[1] -= 1.5 * g), F[7] -= 0.08 * g;
    }
    // A polearm that comes down on him: the shield is beaten down under it, he bows and gives in the knees, then he comes up again
    if (d.threat > 0.35 && d.threat < 0.6 && d.bowed === 0) { const by = knThreats.by[d.who & 4095]; if (by && by.meets > 0.5 && by.fight?.gives) d.bowed = 1e-4; }
    if (d.bowed > 0) {
      d.bowed += Math.max(0, dt); if (d.bowed > 0.8) d.bowed = 0;
      else { const a = knStep(0, 0.07, d.bowed) * knStep(0.8, 0.28, d.bowed) * (1 - blow * 0.8); if (d.offItem && !d.bow && !d.xbow && !d.offBack && d.style !== "dual") F[30] -= 18 * a, F[31] -= 5 * a, F[33] += 0.16 * a, F[6] += 0.08 * a; else F[6] += 0.10 * a, F[9] -= 0.10 * a, F[8] += 0.14 * a, F[10] += 0.25 * a, F[23] -= 9 * a, on || (F[1] -= 6 * a, F[2] -= 8 * a); F[8] += 0.05 * a, on || (F[1] -= 7 * a, F[2] -= 4 * a); }
    }
    d.jolted > 0 && dt > 0 && knShaken(d, F, dt), W && W[gaReel] > 0 && dt > 0 && knReel(d, F, dt, (1 - blow) * (1 - march));
    // Walking and running
    const ph = d.phase * knTau, s1 = w > 0 || W && W[gaGo] > 0 ? Math.sin(ph) : 0, c1 = w > 0 || W && W[gaGo] > 0 ? Math.cos(ph) : 1, s2 = 2 * s1 * c1, c2 = 2 * c1 * c1 - 1;
    if (on) F[6] -= 0.10 * hit, knRide(d, F, w, t, hit, b);
    else {
      const go = W[gaGo];
      if (go > 0.004) knPaceRead(pace, W[gaJog], d.phase), knStride(d, F, go, pace, war * (1 - 0.7 * rush) /* (in the charge the arms swing again) */, s1, c1), rush > 0 && (F[1] += (0.8 * W[gaHeavy] - 1.75 * war) * rush * go);
      if (dt > 0) {
        // He leans into the start, and when his feet stop his weight comes after them. In a turn he leans inwards and looks where he goes
        const x = knSpring(W, gaLean, knClamp(moved / dt - W[gaHeft], -1.7, 1.7) * (moved > 0 ? 0.125 : 0.19), 1.6, 0.55, dt), turn = (d.sinA * W[gaCos] - d.cosA * W[gaSin]) / dt || 0, lie = knSpring(W, gaLie, knClamp(turn * v * 0.09, -0.12, 0.12) * go, 1.3, 0.8, dt);
        W[gaWheel] = knMix(W[gaWheel], knClamp(turn, -3, 3), knEase(dt, 9));
        W[gaLag] = knClamp((W[gaLag] + (W[gaHeft] * dt - moved) * 96 / d.big) * (1 - knEase(dt, 12)), -12, 12); // his hips come after the figure (in units), and swing on when it stops
        if (W[gaStop] > 0) { const k = knStep(0, 0.4, W[gaStop]) * (1 - W[gaGo]); F[1] -= 7 * k, F[2] += 5 * k; } // (he sinks into the leg that stops him)
        F[2] += W[gaLag], F[3] += 0.3 * x, F[6] += 0.7 * x, F[1] -= 20 * Math.abs(x), F[5] -= lie * 0.3, F[8] -= lie * 0.6, F[10] += lie * 1.6;
      }
      W[gaCos] = d.cosA, W[gaSin] = d.sinA, W[gaStay] = v > 0.2 ? Math.min(0.6, knDown * d.step / v) : 0;
      const look = F[4] + F[7]; F[10] = Math.max(look - 1.18, Math.min(look + 1.18, F[10])); // no neck turns further against the chest
      comes ? cxStride(d, F, C, live ? dt : -1) : knTread(d, F, going, live ? dt : -1, moved);
      if (d.given > 0 && !going) F[2] = -knLower(-F[2], 46 - (F[14] > F[19] ? F[14] : F[19]), 0.12); // (he gives ground no faster than his feet: he sits back over the rear leg, not down on the grass)
      // The pelvis rides as high as the legs allow, and at ease the leg that carries is straight
      const R = knEuler(knR[0], F[3], F[4], F[5]), l = !going && !comes || W[3] < 0, m = !going && !comes || W[15] < 0; knHung = true, knHips(F, R);
      if (easy > 0.01 && go < 0.99 && !d.grip && d.style !== "push") F[1] += (knLower(knHipOver(0, bears < 0 ? knMix(knLegStood, knLegLoose, -bears) : knLegStood), knHipOver(1, bears > 0 ? knMix(knLegStood, knLegLoose, bears) : knLegStood)) - F[1]) * easy * (1 - go);
      // On guard he stands springy, not in a chair: the pelvis rides so high that the leg that is stretched most has its knee bent a little. In a blow he may go as deep as the blow wants
      const poise = d.fight ? 0 : war * (1 - blow) * (1 - go) * (1 - d.toil);
      if (poise > 0.01) { const h = knLower(knHipOver(0, knLegGuard), knHipOver(1, knLegGuard))  - 5 * d.brace; h > F[1] && (F[1] += (h - F[1]) * poise); }
      // (a leg that is about to leave the ground does not pull him down: its heel comes up)
      if (live && !going && blow < 0.01 && F[1] > W[gaTall]) F[1] = W[gaTall] + (F[1] - W[gaTall]) * knEase(dt, 9 + (5 * easy | 0)); // (he straightens up slowly, however soon his legs would let him)
      W[gaTall] = F[1], l && knHeel(d, F, 0), m && knHeel(d, F, 1);
      const most = l ? knHipOver(0, knLegMost) + (going ? knLate(d.phase) : 0) : 99, much = m ? knHipOver(1, knLegMost) + (going ? knLate(d.phase + 0.5) : 0) : 99, h = most < much ? most : much; h < F[1] + 1.5 && (F[1] = knLower(F[1], h, 0.05));
      W[gaTall] > F[1] + 0.5 && (W[gaTall] = F[1] + 0.5);
      l || knReach(F, 0), m || knReach(F, 1);
    }
    // Ladders and stone-throwing on the wall
    const climb = f?.climbing;
    d.mainBack = climb && !["one", "dual"].includes(d.style) ? 1 : 0, d.offBack = d.slung ? 2 : climb && c.shield ? 2 : 0;
    if (climb) {
      const a = Math.sin(dist * 6.5), up = (k) => 158 + 16 * k * a;
      knHung = false, F.set(knRest), F[2] = -4, F[6] = 0.12, F[9] = -0.45, F[1] = -4, F[22] = -14, F[23] = up(1), F[24] = 34, F[25] = 1, F[26] = 0.05, F[27] = 0, F[29] = 14, F[30] = up(-1), F[31] = 34, F[32] = 0, F[33] = 0, F[34] = 1, F[35] = Math.PI / 2;
      F[12] = 11, F[13] = 26 - 18 * a, F[14] = 16, F[15] = 0.1, F[17] = -11, F[18] = 26 + 18 * a, F[19] = 16, F[20] = 0.1;
    }
    if (d.guard) {
      const q = b < 0 ? 0.54 : b < zi ? b + 1 - zi : b - zi, down = 1 - knStep(0.04, 0.33, q), stoop = knStep(0, 0.26, q) - knStep(0.29, 0.54, q), raise = knStep(0.58, 0.84, q) - knStep(0.84, 1, q);
      knHung = false, F[6] = 0.12 + 0.75 * stoop - 0.30 * raise + 0.35 * down * (1 - stoop), F[1] = -3 - 16 * stoop, F[22] = -15, F[23] = 118 - 34 * stoop + 52 * raise - 14 * down, F[24] = 32 - 14 * raise + 14 * down, F[25] = 1, F[26] = 0, F[27] = 0, F[36] = 1, F[37] = 30, F[42] = 0, d.stone = q >= 0.27;
    }
    d.bearAt != null && !climb && !d.guard && knBear(d, F, dt); // he carries the standard of the company: 04yzz-stance.js
    d.flag && (d.windX = knWind.x * d.cosA - knWind.z * d.sinA, d.windZ = knWind.x * d.sinA + knWind.z * d.cosA - v * w * 0.85);
    if (d.cape) {
      const a = 0.05 + (on ? 0.42 : 0.08) + (0.06 + 0.09 * v) * w + 0.03 * s2 * w + 0.012 * Math.sin(T * 1.1), g = live ? e6 : 1;
      d.capeA = knMix(d.capeA ?? a, Math.max(a, F[6] * -0.4 + 0.05), g), d.capeB = knMix(d.capeB ?? a, a * 1.25 + 0.05 * (0.5403 * s2 - 0.8415 * c2) * w, g * 0.6), d.capeS = 0.05 * (0.6967 * s1 + 0.7174 * c1) * w;
    }
    const cg = 0.05 * s2 * w + 0.03 * Math.sin(T * 1.3) - 0.10 * w; d.crest = knMix(d.crest ?? cg, cg, live ? 0.3 : 1);
    ranged ? (d.layUp || d.layOff) && knAimOn(d, F, d.layUp, d.layOff) : d.style === "throw" && f?.aimUp != null && b > 0.2 && b < 0.7 && knAimOn(d, F, (f.aimUp + 0.10) * knStep(0.25, 0.42, b) * knStep(0.7, 0.5, b), f.aimOff * knStep(0.25, 0.42, b) * knStep(0.7, 0.5, b));
    knQuick = quick, knSolve(d, F), knQuick = 1, on && knMounted(d), d.F ??= new Float32Array(knN), d.F.set(F), d.loose && knShed(d);
  }

  // ----- Falling -----
  // Between two turns: the columns mix and are set square again
  function knMid(O, A, B, t) {
    const X = knV[4], Y = knV[5], Z = knV[6];
    for (let i = 0; i < 3; i++) X[i] = knMix(A[i], B[i], t), Y[i] = knMix(A[3 + i], B[3 + i], t);
    knUnit(Y); const q = knDot(X, Y); for (let i = 0; i < 3; i++) X[i] -= Y[i] * q;
    return knUnit(X), knCross(Z, X, Y), knCols(O, X, Y, Z);
  }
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
      const s = d.fall = { from: Float32Array.from(d.F || knRest), side: (d.seed >> 2) & 1 ? 1 : -1, B0: Float32Array.from(B), yaw: (d.sway - 0.5) * 1.1 }, A = s.from, J = knJoint, W = knManBind, S = B, X = knV[4], Y = knV[5], Z = knV[6];
      const at = (b, p) => [0, 4, 8].map((r) => S[b * 12 + r] * p[0] + S[b * 12 + r + 1] * p[1] + S[b * 12 + r + 2] * p[2] + S[b * 12 + r + 3]), turn = (b, v) => [0, 4, 8].map((r) => S[b * 12 + r] * v[0] + S[b * 12 + r + 1] * v[1] + S[b * 12 + r + 2] * v[2]), chest = (v) => [0, 1, 2].map((c) => S[24 + c] * v[0] + S[28 + c] * v[1] + S[32 + c] * v[2]), less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], p2 = at(2, J[2]);
      for (const k of [1, -1]) {
        const i = k > 0 ? 5 : 8, T = at(i + 2, J[i + 2]), y = turn(i + 2, W.subarray((i + 2) * 9 + 3, (i + 2) * 9 + 6)), z = turn(i + 2, W.subarray((i + 2) * 9 + 6, (i + 2) * 9 + 9)), g = chest(less(T.map((v, c) => v - y[c] * knPalm), p2)), D = chest(z);
        for (let c = 0; c < 3; c++) g[c] += J[2][c];
        const E = chest(less(at(i + 1, J[i + 1]), at(i, J[i]))); k > 0 ? s.eL = E : s.eR = E;
        if (k < 0) A.set(g, 22), A.set(D, 25);
        else { const q = D[1] < 0 ? -1 : 1, n = [-D[0] * D[1], 1 - D[1] * D[1], -D[2] * D[1]]; Math.hypot(...n) < 0.05 && (n[0] = 0, n[1] = -D[2], n[2] = D[1]), A.set(g, 29), A.set(n, 32), A[35] = q < 0 ? Math.PI : 0; }
      }
      A[36] = A[38] = A[39] = A[42] = 0, A[40] = A[41] = 0, knFallPlan(d, s, variant);
    }
    const s = knFalling = d.fall;
    d.shot = 0, d.mainBack = 0, d.offBack = d.slung || d.bear > 0.5 ? 2 : 0, d.lift = 0, d.stone = false;
    const F = knF; knFallPose(s, u, F);
    s.held = 1 - knStep(0, 0.34, u), s.limp = knStep(0.02, 0.45, u), F[43] = s.from[43] * (1 - knStep(0.1, 0.6, u)); // the fist does not jump along the shaft
    s.sink = 1 - Math.exp(-9 * Math.max(0, u - (s.at || 0))), s.at = u, s.foot = d.spec ? 1 : knStep(0.22, 0.55, u);
    // A hand that was above the head comes down in front of the shoulder, not through it
    for (const [h, x] of [[22, -1], [29, 1]]) { const o = knStep(165, 185, s.from[h + 1]) * Math.sin(Math.PI * knStep(0, 0.6, u)); F[h] += 6 * x * o, F[h + 2] += 15 * o; }
    // A great sword or a great axe stood before his breast: it goes out to his right as he goes down, not through him
    if (d.style === "two" || d.style === "tool" || d.style === "pole" || d.style === "pike" || d.style === "staff") { const o = knStep(0, 0.16, u) * (1 - knStep(0.4, 0.95, u)); F[22] -= 11 * o, F[24] += 18 * o, F[25] += 0.4 * o, F[27] -= 0.4 * o; }
    // A rider throws up his arm: the weapon goes out to the side, not through the neck of his horse
    if (d.spec) { const o = knStep(0, 0.14, u), D = d.long ? knOut2 : knOut1; for (let r = 0; r < 3; r++) F[25 + r] = knMix(F[25 + r], D[r], o), F[22 + r] = knMix(F[22 + r], knOutG[r], o * (1 - knStep(0.3, 0.6, u))); }
    const haft = d.haft, bar = d.bar; d.haft = 0, d.bar = null, knFloor = 0;
    // The ground carries the man: he is lifted until nothing of his body lies in it
    const rest = () => {
      knSolve(d, F); let up = 0;
      for (const [b, x, y, z, r] of knLying) { const o = b * 12 + 4; up = Math.max(up, knFloor + r - 2.6 - (B[o] * x + B[o + 1] * y + B[o + 2] * z + B[o + 3])); }
      F[1] += up;
      // Limp hands hang on from their forearms, wherever the pose holds them, and lie on the grass, not in it
      if (s.limp > 0.01) {
        const X = knV[4], Y = knV[5], w = s.limp;
        for (const k of [1, -1]) {
          const e = (k > 0 ? 6 : 9) * 12, h = e + 12, J = knJoint[k > 0 ? 7 : 10], E = knJoint[k > 0 ? 6 : 9], at = (o, j, r) => B[o + r * 4] * j[0] + B[o + r * 4 + 1] * j[1] + B[o + r * 4 + 2] * j[2] + B[o + r * 4 + 3], to = (v, O) => { for (let c = 0; c < 3; c++) O[c] = B[24 + c] * v[0] + B[28 + c] * v[1] + B[32 + c] * v[2]; return O; };
          for (let r = 0; r < 3; r++) Y[r] = at(h, J, r) - at(e, E, r);
          knUnit(Y); const low = knFloor + 4.5 - Math.min(at(h, J, 1), at(h, J, 1) + Y[1] * 9) - up, g = k > 0 ? 29 : 22;
          to(Y, X); const a = X[0], b = X[1], c = X[2];
          if (low > 0) { X[0] = 0, X[1] = low, X[2] = 0, to(X.slice(), X); for (let i = 0; i < 3; i++) F[g + i] += X[i]; }
          // (the way the fist points, square to the forearm)
          if (k < 0) { const q = (F[25] * a + F[26] * b + F[27] * c) * w; F[25] -= a * q, F[26] -= b * q, F[27] -= c * q; const l = Math.hypot(F[25], F[26], F[27]) || 1; F[25] /= l, F[26] /= l, F[27] /= l; }
          else { let y = F[33], n0 = F[32], n2 = F[34], D0 = n0 * y, D1 = y * y - 1, D2 = n2 * y; const v = Math.hypot(D0, D1, D2) || 1, f = F[35] > 1.57 ? 1 : -1; D0 *= f / v, D1 *= f / v, D2 *= f / v; const q = (D0 * a + D1 * b + D2 * c) * w; D0 -= a * q, D1 -= b * q, D2 -= c * q; const l = Math.hypot(D0, D1, D2) || 1; D0 /= l, D1 /= l, D2 /= l; const m = Math.hypot(D0 * D1, 1 - D1 * D1, D2 * D1); if (m > 0.05) F[32] = -D0 * D1 / m, F[33] = (1 - D1 * D1) / m, F[34] = -D2 * D1 / m, F[35] = D1 < 0 ? Math.PI : 0; }
        }
      }
      (up > 0.05 || s.limp > 0.01) && knSolve(d, F);
    };
    if (d.spec) {
      knTopple(d, s, u);
      // The rider goes over the side
      const m = -s.side, g = knStep(0.12, 0.70, u), q = knClamp((u - 0.14) / 0.54), R = d.fallR ??= new Float32Array(9), P = d.fallP ??= new Float32Array(3), h = s.seatP;
      knEuler(R, 0, m * 0.45 * g, -m * 1.4 * knStep(0.08, 0.40, u) * knStep(0.82, 0.58, u)), P[0] = knMix(h[0], m * knThrow, g), P[1] = knMix(h[1], 94, q * q) + Math.sin(Math.PI * knClamp((u - 0.08) / 0.45)) * 9 /* (he is thrown and drops, shoulder first; he does not float) */, P[2] = knMix(h[2], 6, g); // clear of the hooves
      const seat = d.seatR; d.seatR = null, d.fall.on = 1, knFloor = 94 - P[1];
      for (const k of [1, -1]) { const j = k > 0 ? 12 : 17; F[j + 1] = knMix(20, F[j + 1], g); }
      rest(), d.seatR = seat;
      // Carry the whole man from the saddle to where he lies
      for (let b = 0; b < 26; b++) { if (b === 21 || b === 22 && d.offItem && !d.slung) continue; knCarry(B, b, R, P); }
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
    d.mainItem && drop(21, 10, ride ? [near ? -140 : d.long ? -196 : -178, d.long ? 2.4 : 2, d.long ? -30 : 22] : [s.main[0], d.long ? 2.4 : 2, s.main[1] - (d.long ? 40 * s.main[3] : 0)], ride ? [0.35 * s.side, 0.004, d.long ? 0.94 : 0.8] : [s.main[2], 0.004, s.main[3]], d.xbow ? [0.05, 1, 0] : ride ? [d.flatEdge ? 0.9 : 0.05, 0.05, -0.3] : [s.main[3], 0.05, -s.main[2]], d.long ? 0.05 : 0.20, ride ? 0.70 : 0.60, bar ? bar[0] : d.style === "sling" ? -50 : -16, bar ? bar[1] : 72, d.xbow ? 36 : d.c.prop === "maul" ? 11 : 3);
    d.offItem && !d.slung && drop(22, d.strap ? 6 : 7, ride ? [near ? 232 : 142, d.round ? 0.5 : 2.5, -8] : [s.off[0], d.round ? 0.5 : 2.5, s.off[1]], ride ? [0.5, d.round ? 0.08 : 0.02, 0.86] : [s.off[2], d.round ? 0.08 : 0.02, s.off[3]], d.round ? [0.05, 1, 0] : [0.95, 0.02, -0.4], ride ? 0.10 : d.strap ? 0.28 : 0.20, ride ? 0.60 : 0.62, d.bow ? -76 : d.round ? -36 : -14, d.bow ? 76 : d.round ? 36 : 40, d.round ? 24 : 3);
    d.mainItem && !d.spec && gvSlips(d, s, 21), d.offItem && !d.slung && !d.hawk && (!d.spec || u > 0.3 && !d.bow) && gvSlips(d, s, 22); // (beside his limbs, not in them: 04zy-berth.js)
    if (d.style.endsWith("bow") && !d.xbow) for (const b of [23]) { const o = 22 * 12, y = knV[8]; for (let r = 0; r < 3; r++) y[r] = B[o + 3 + r * 4] - B[o + 2 + r * 4] * 13; for (let r = 0; r < 12; r++) B[b * 12 + r] = B[o + r]; for (let r = 0; r < 3; r++) B[b * 12 + 3 + r * 4] = y[r]; }
    if (d.xbow) { const o = 21 * 12; for (let r = 0; r < 12; r++) B[23 * 12 + r] = B[o + r]; for (let r = 0; r < 3; r++) B[23 * 12 + 3 + r * 4] += B[o + 1 + r * 4] * 27 + B[o + 2 + r * 4] * 1.6; }
    if (d.flag) { const o = (d.flag === 21 ? 21 : 22) * 12; for (let r = 0; r < 12; r++) B[24 * 12 + r] = B[o + r]; }
    // The falcon leaves the fist and settles in the grass near his master
    if (d.hawk) {
      const o = 22 * 12, S = s.hawk ??= Float32Array.from(s.B0.subarray(o, o + 12)), q = knStep(0.04, 0.80, u), e = knStep(0, 0.3, u), P = knV[7]; if (d.spec) for (let r = 0; r < 12; r++) S[r] = u < 0.03 ? B[o + r] : S[r];
      knEuler(knR[7], 0.25 * Math.sin(Math.PI * q), 0.8 * s.side * q, 0.5 * Math.sin(Math.PI * q)); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) B[o + r * 4 + c] = knMix(S[r * 4 + c], knR[7][c * 3 + r], e);
      P[0] = ride ? near ? 170 : 130 : s.off[0] * 1.25, P[1] = 26, P[2] = ride ? 10 : s.off[1] * 1.2; for (let r = 0; r < 3; r++) B[o + 3 + r * 4] = knMix(S[3 + r * 4], P[r], q) + (r === 1 ? 70 * Math.sin(Math.PI * q) : 0);
    }
    d.loose && knShed(d);
  }
  // bone = move(R, P) after its own matrix, about the standing point (0, 94, 0)
  function knCarry(B, b, R, P) {
    const o = b * 12, M = knR[7], x = knV[9];
    for (let c = 0; c < 4; c++) { const a = B[o + c], e = B[o + 4 + c] - (c === 3 ? 94 : 0), z = B[o + 8 + c]; x[0] = R[0] * a + R[3] * e + R[6] * z, x[1] = R[1] * a + R[4] * e + R[7] * z, x[2] = R[2] * a + R[5] * e + R[8] * z; B[o + c] = x[0] + (c === 3 ? P[0] : 0), B[o + 4 + c] = x[1] + (c === 3 ? P[1] : 0), B[o + 8 + c] = x[2] + (c === 3 ? P[2] : 0); }
  }
