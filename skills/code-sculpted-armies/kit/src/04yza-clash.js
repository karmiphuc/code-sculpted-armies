  // ===== The clash =====
  // The last steps before two lines meet, so that one feels it. Shields come up and weapons come down along the line in a ragged wave, men lean into long strides with
  // the weapon drawn back. Of those with swords, axes, maces and one-handed spears one in three springs and comes down with the blow; others ram with the shoulder behind
  // the shield, thrust low, or step through with the iron; points come on as a hedge. Those who receive them crouch behind shield and shaft. Then both sides are rocked.
  // The rules only say when, in four times of the simulation; where they are missing nothing here happens:
  //   u.rushAt he began to run at the enemy, u.braceAt he set himself to receive a charge, u.clashAt his first blow after the run, u.shockAt such a blow struck him.
  // The poses stand with the blows (knFights.*.clash, take, press in 04yx-fight.js). knMove (04yz-act.js) asks here what is added; the picture alone knows about it.
  // A man on the run stays a little behind the place the rules give him (cxBehind). So there is ground left for the last stride or the leap when his blow begins, and
  // he lands on his place in the moment in which the blow falls.
  // What he remembers of it, d.cx, is made when he first runs or braces. Times in seconds of the game, lengths in tiles.
  var cxRan = 0 /* the rushAt he has seen */, cxWave = 1 /* so much later than the first he begins */, cxRush = 2 /* how far he is in it, 0 to 1 */, cxPend = 3 /* the first blow is still to come */, cxBlow = 4 /* which blow that is */, cxLast = 5 /* when he last ran */,
    cxLag = 6 /* how far behind his place he is shown */, cxLeft = 7 /* how far he still has to go to it, when the blow began */, cxX = 8, cxZ = 9 /* the way he runs */, cxOn = 10 /* he is in his last stride: 1 to 5 as in the poses */, cxT = 11 /* how far through it, 1 is the hit */, cxHit = 12 /* this swing is that blow */,
    cxTake = 13 /* how far he has set himself */, cxSet = 14 /* the braceAt he has seen */, cxShock = 15, cxMet = 16 /* the shockAt and the clashAt he has seen */, cxSeen = 17 /* the last picture */, cxLand = 18 /* earth flies: how much */, cxHop = 19, cxWay = 20 /* which way to receive them */, cxSwing = 21, cxRest = 22 /* until then nothing of it is left to look at */, cxFoot = 24 /* and seven more, then the same for the right foot */, cxN = 40;
  // For each way to arrive: when the front foot lands, when the rear one leaves the ground and when it lands (1: the hit), how high he springs, how high each foot is drawn up, how far behind his place he runs
  var cxWays = [null, [1.10, 0.05, 1.26, 31, 30, 17, 0.56], [0.72, 0.26, 1.16, 2.5, 13, 9, 0.30], [0.84, 0.34, 1.30, 1.5, 11, 7, 0.34], [0.92, 0.36, 1.45, 2.5, 13, 9, 0.32], [0.82, 0.34, 1.30, 1, 9, 6, 0.24]];
  // How often he may start, how loud it is: what the ear gets (06b-voice.js)
  var cxHeard = { rush: 0, x: 0, z: 0, clash: 0, cx: 0, cz: 0, at: -9 };
  function cxNew(d) {
    const C = d.cx = new Float64Array(cxN); C[cxMet] = C[cxShock] = C[cxRan] = C[cxSet] = C[cxLast] = -9, C[cxWave] = 0.3 * knHash(d.seed * 3 + 11), C[cxBlow] = -1, C[cxZ] = 1; return C;
  }
  var cxMay = (d, B) => B.fit?.test(d.c.prop) !== false && (!B.cover || !!d.offItem && !d.slung);
  // Which blow he runs in with. n: so often he has done it
  function cxPick(d, n) {
    const S = d.fight; if (!S?.clash) return -1;
    let x = knHash(d.seed * 11 + n * 37 + 5), all = 0;
    for (const k of S.clash) cxMay(d, S.blows[k]) && (all += S.blows[k].often);
    x *= all; for (const k of S.clash) if (cxMay(d, S.blows[k]) && (x -= S.blows[k].often) <= 0) return k;
    return S.clash[0];
  }
  // The table of that blow, and the way he runs with it: its row at the time 0. Not more than one is made for one picture
  var cxForged = -1;
  function cxRow(S, k) {
    const B = S.blows[k]; if (B.row) return B.row;
    if (cxForged === knFrameNo && knFrameNo > 0) return null; cxForged = knFrameNo;
    B.row = new Float32Array(knN), knShowBlow(knBlowTable(S, k, 0, B.home), 0, B.row, 1, 1); return B.row;
  }

  // ----- Before the picture: what the rules say (knHeed, 04z-troops.js) -----
  function cxHeed(d, g, actor) {
    const r = g.rushAt || 0, b = g.braceAt || 0, s = g.shockAt || 0;
    let C = d.cx; if (!C) { if (!r && !b && !s || d.spec || !d.known) return; C = cxNew(d); }
    const now = knNow.value, dt = Math.min(0.1, Math.max(0, now - C[cxSeen])); C[cxSeen] = now;
    // (his clash is over, or nothing has come of it yet: most men in most pictures)
    if (C[cxRest] > now && r === C[cxRan] && b === C[cxSet] && s === C[cxShock] && (g.clashAt || 0) === C[cxMet]) return;
    // The run
    if (r !== C[cxRan]) { C[cxRan] = r; if (r > 0 && now - r < 2) C[cxPend] = 1, C[cxLast] = now, C[cxBlow] = cxPick(d, d.charges = (d.charges || 0) + 1), C[cxHit] = 0, cxHeard.rush++, cxHeard.x += actor.position.x, cxHeard.z += actor.position.z; }
    const runs = r > 0 && now >= r + C[cxWave] && now - r < 9 && g.action === "walk" && !(g.rout > 0);
    if (runs) {
      C[cxLast] = now; const x = g.x - g.px, z = g.z - g.pz, l = Math.sqrt(x * x + z * z);
      if (l > 0.02) { const e = C[cxRush] < 0.05 ? 1 : knEase(dt, 9), a = C[cxX] + (x / l - C[cxX]) * e, c = C[cxZ] + (z / l - C[cxZ]) * e, n = Math.sqrt(a * a + c * c) || 1; C[cxX] = a / n, C[cxZ] = c / n; }
    } else if (C[cxPend] && now - C[cxLast] > 0.7 && !(r > 0 && now < r + C[cxWave])) C[cxPend] = 0; // (no enemy was left for him)
    const goal = runs || C[cxPend] && C[cxRush] > 0 ? 1 : 0; C[cxRush] += knClamp(goal - C[cxRush], -dt * 4, dt * 5);
    // He sets himself
    if (b !== C[cxSet]) C[cxSet] = b, C[cxWay] = Math.floor(knHash(d.seed * 5 + Math.round(b * 10)) * 64);
    const takes = b > 0 && now >= b + C[cxWave] * 0.8 && now - b < 14 && !runs && g.action !== "walk" && g.action !== "carry" && !(g.rout > 0) && !(g.lastSwing > b + 0.3); C[cxTake] += knClamp((takes ? 1 : 0) - C[cxTake], -dt * 3.2, dt * 4);
    // The shock. He who gives it is rocked when his blow falls, he who gets it when the rules say so
    const m = g.clashAt || 0; if (m !== C[cxMet]) { C[cxMet] = m; if (m > 0 && now - m < 0.5) { const w = g.swing; C[cxSwing] = w && !w.spent && w.at + w.delay > now ? w.at + w.delay : now; } }
    if (C[cxSwing] > 0 && now >= C[cxSwing]) { if (now - C[cxSwing] < 0.3) { cxHeard.clash++, cxHeard.cx += actor.position.x, cxHeard.cz += actor.position.z; const k = d.offItem && d.style !== "dual" ? 1 : 0; knJolt(d, 0, -1, 0.42); k && (d.jolt[27] -= 60); C[cxLand] = Math.max(C[cxLand], 0.8); } C[cxSwing] = 0; }
    if (s !== C[cxShock]) { C[cxShock] = s; if (s > 0 && now - s < 0.4) cxRock(d, C, now - (d.hurtAt ?? -9) < 0.3 ? d.hurtX : 0, now - (d.hurtAt ?? -9) < 0.3 ? d.hurtZ : -1); }
    C[cxRest] = C[cxRush] || C[cxTake] || C[cxPend] || C[cxHit] || C[cxSwing] || C[cxLag] || C[cxOn] || C[cxLand] || r > 0 && now - r < 9 || b > 0 && now - b < 14 ? 0 : now + 3600;
  }
  // The first blow of a charge meets him: the shield is driven back into the shoulder, he is thrown a step back and catches himself
  function cxRock(d, C, x, z) {
    const W = d.tread; if (W) W[gaReel] = 0, W[gaReel + 4] = 0;
    knJolt(d, x, z, d.long ? 0.78 : 1.1); if (d.offItem) d.jolt[27] -= 90; if (W && W[gaReel] > 0) { // one gives way with the rear foot, his neighbour with the front one, a third to the side
      const v = knHash(d.seed * 13 + (d.jolts || 0) * 7), k = v < 0.35 ? 1.25 : v < 0.7 ? 1.15 : 1, a = v < 0.7 ? 0 : v < 0.85 ? 14 : -14, p = W[gaReel + 1], q = W[gaReel + 2];
      W[gaReel + 1] = p * k + a * z, W[gaReel + 2] = q * k - a * x; if (v >= 0.35 && v < 0.7) W[gaReel + 3] = 0;
    }
    C[cxTake] = Math.min(C[cxTake], 0.55), C[cxLand] = 1.5;
  }
  // How far behind the place x, z between two ticks he is shown (knRoom, 04zz-room.js)
  function cxBehind(d, g, x, z) {
    const C = d.cx, dt = knCrowd.dt, w = g.swing, now = knNow.value, way = cxWays[d.fight?.blows[C[cxBlow]]?.how || 0];
    if (!(dt > 0)) return C[cxLag];
    if ((C[cxPend] || C[cxHit]) && w && !w.spent && way && now < w.at + w.delay) { // his blow has begun: evenly over the ground that is left, to land in time. The last hand's breadth comes with his weight
      const rest = Math.max(0, (g.x - x) * C[cxX] + (g.z - z) * C[cxZ]), left = w.at + w.delay * way[0] - now;
      if (!C[cxLeft]) C[cxLeft] = C[cxLag] + rest + 1e-6;
      C[cxLeft] = left > 0 ? 0.06 + Math.max(0, C[cxLeft] - 0.06) * (1 - dt / (left + dt)) : C[cxLeft] * Math.exp(-dt * 14), C[cxLag] = Math.max(0, C[cxLeft] - rest);
    } else if (C[cxRush] > 0.1 && g.action === "walk" && way) C[cxLeft] = 0, C[cxLag] += Math.min(Math.max(0, way[6] - C[cxLag]), dt * 0.42);
    else if (C[cxLag] > 0) C[cxLeft] = 0, C[cxLag] = Math.max(0, C[cxLag] * Math.exp(-dt * (C[cxOn] ? 14 : 5)) - dt * 0.04);
    return C[cxLag];
  }

  var cxSpot = { x: 0, z: 0, back: 0 };
  function cxPlace(S, C, back) { cxSpot.x = S.x - C[cxX] * back, cxSpot.z = S.z - C[cxZ] * back, cxSpot.back = back; return cxSpot; }

  // ----- In the pose (knMove, 04yz-act.js) -----
  // This function and cxPoses are long on purpose: short ones are built into knMove by the engine, and then every pose of every man costs 4 % more while a clash goes on
  // Is he in the last stride? b: his place in the blow, below zero: none. fresh: it begins now
  function cxComes(d, C, b, dt, fresh) {
    if (fresh) {
      C[cxHit] = 0;
      if (C[cxPend] && C[cxBlow] >= 0) {
        C[cxPend] = 0, C[cxHit] = 1; const how = d.fight.blows[C[cxBlow]].how;
        if (C[cxRush] > 0.4) {
          // The stride begins. The foot that swings goes on and lands before him, the one that stands pushes him off. If both are in the air, the one that leads comes down first
          // Kept for each foot from cxFoot on: when it leaves the ground, when it lands, where it was (3 numbers), how high, how far tipped, 1: it has still to come down
          C[cxOn] = how, C[cxT] = b / zi;
          // He who leaps goes off with the foot in front that is in front already, whichever of them stands: so no foot has to pass the other in the air
          const s = d.tread, l = s[3] < 0, r = s[15] < 0, front = how === 1 ? s[13] > s[1] ? 1 : 0 : l !== r ? l ? 1 : 0 : s[1] > s[13] ? 1 : 0, way = cxWays[how];
          for (let f = 0; f < 2; f++) {
            const o = f * 12, k = cxFoot + f * 8, up = s[o + 3] >= 0; C[k] = how === 1 ? up ? 0 : f === front ? 0.02 : way[1] : f === front ? up ? 0 : 0.10 : up ? Math.max(0.36, way[1]) : way[1], C[k + 1] = f === front ? way[0] : way[2], C[k + 2] = s[o], C[k + 3] = s[o + 1], C[k + 4] = s[o + 2], C[k + 5] = s[o + 8], C[k + 6] = s[o + 9], C[k + 7] = how > 1 && up && f !== front ? 1 : 0;
          }
          C[cxHop] = front;
        }
      }
    } else if (b < 0) C[cxHit] = 0;
    if (!C[cxOn]) return false;
    C[cxT] = b >= 0 ? Math.max(C[cxT], b / zi) : C[cxT] + dt / 0.3;
    if (C[cxT] > 1.52 || b < 0 && C[cxT] > 1.35) C[cxOn] = 0;
    return C[cxOn] > 0;
  }
  // The feet in the last stride, in the place of knTread. A foot that stands, stands on the ground, whatever he does above it
  function cxStride(d, F, C, dt) {
    const s = d.tread, how = C[cxOn], way = cxWays[how], goal = d.fight.blows[C[cxBlow]].step[0][1], t = C[cxT], front = C[cxHop], ahead = C[cxLag] / (d.cm * d.big * d.wide), u = knClamp((t - 0.06) / (way[0] - 0.06)), leap = how === 1, hop = way[3] * (leap ? knStep(0, 0.36, u) * knStep(1.04, 0.56, u) /* (up there he hangs for a moment) */ : knStep(0, 0.5, u) * knStep(1, 0.5, u));
    if (dt >= 0) { // (where a foot left the ground is a place on the ground too)
      for (let i = 0; i < 3; i++) C[cxFoot + 2 + i] -= s[i], C[cxFoot + 10 + i] -= s[12 + i];
      knKeepFeet(d); for (let i = 0; i < 3; i++) C[cxFoot + 2 + i] += s[i], C[cxFoot + 10 + i] += s[12 + i];
    }
    for (let f = 0; f < 2; f++) {
      const o = f * 12, k = cxFoot + f * 8, i = f ? 17 : 12, side = f ? -1 : 1, first = f === front, G = first ? goal.fl : goal.fr, own = F[i + 3]; let lift = 0, tip = C[k + 6];
      if (t < C[k] && s[o + 1] < -46 && !C[k + 7]) C[k] = t; // (his leg is no longer than that)
      if (t < C[k]) { // it stands, or comes down where it is; then the heel comes up and pushes him off
        const q = C[k + 7] ? knClamp(t / 0.14) : 1; if (q < 1) lift = C[k + 5] * (1 - q) * (1 - q), tip *= 1 - q; else { if (C[k + 7]) C[k + 7] = 0, C[k + 6] = tip = 0; tip = C[k + 6] = Math.max(0, tip) + (first ? 0 : 2.2 * Math.max(0, dt) * knStep(0, -30, s[o + 1])), C[k + 5] = 0; }
        C[k + 2] = s[o], C[k + 3] = s[o + 1], C[k + 4] = s[o + 2], s[o + 3] = q < 1 ? 2 : -1;
      } else if (leap && t < C[k + 1]) { // the front knee high, the rear leg long behind him; then both reach for the ground
        const q = (t - C[k]) / (C[k + 1] - C[k]), a = knStep(0, 0.36, q), b = knStep(0.50, 0.98, q), x = Math.abs(G[0]) * side, z = C[k + 3] + ((first ? 29 : -51) * (1 - 0.25 * Math.min(1, s[gaCloth])) /* (no further than a long skirt allows) */ - C[k + 3]) * a;
        s[o] = C[k + 2] + (x - C[k + 2]) * a, s[o + 1] = z + (G[2] + ahead - z) * b, s[o + 2] = C[k + 4] + (Math.abs(G[4]) * side - C[k + 4]) * a, s[o + 3] = 2;
        lift = C[k + 5] * (1 - a) + hop + (first ? way[4] : way[5]) * a * (1 - b), tip = tip + ((first ? 0.12 : 0.95) - tip) * a, tip += ((first ? -0.16 : G[3]) - tip) * b;
      } else if (t < C[k + 1]) {
        const q = (t - C[k]) / (C[k + 1] - C[k]), e = knStep(0, 0.9, q), p = Math.pow(q, first ? 0.9 : 0.72), r = Math.sin(Math.PI * p), h = p < 0.5 ? r * r : r;
        s[o] = C[k + 2] + (Math.abs(G[0]) * side - C[k + 2]) * e + side * 2 * h, s[o + 1] = C[k + 3] + (G[2] + ahead - C[k + 3]) * e, s[o + 2] = C[k + 4] + (Math.abs(G[4]) * side - C[k + 4]) * e, s[o + 3] = 2;
        lift = C[k + 5] * (1 - q) * (1 - q) + hop + (first ? way[4] : way[5]) * h, tip = tip * (1 - knStep(0, 0.6, q)) + (first ? 0.10 * h - 0.16 * knStep(0.55, 0.95, q) : (how === 1 ? 0.75 : 0.55) * h + G[3] * q);
      } else {
        if (s[o + 3] !== -1) s[o] = Math.abs(G[0]) * side, s[o + 1] = G[2] + ahead, s[o + 2] = Math.abs(G[4]) * side, s[o + 3] = -1, s[o + 10] = 0, C[k + 6] = tip = first ? -0.16 : G[3], first && (C[cxLand] = Math.max(C[cxLand], how === 1 ? 1.3 : 0.7));
        tip = C[k + 6] += knClamp(own - tip, -9 * Math.max(0, dt), 9 * Math.max(0, dt)); // (from the heel to the whole sole)
      }
      s[o + 8] = lift, s[o + 9] = tip - own, F[i] = s[o], F[i + 1] = knAnkle + lift, F[i + 2] = s[o + 1], F[i + 3] = tip, F[i + 4] = s[o + 2];
      if (tip > 0.0005 || tip < -0.0005) { const n = Math.sin(tip), c = 1 - Math.cos(tip), P = tip > 0 ? knRollP(tip) : -6.6, a = s[o + 2], z = P * c + knAnkle * n; F[i + 1] += P * n - knAnkle * c, F[i] += z * Math.sin(a), F[i + 2] += z * Math.cos(a); }
    }
    // The right foot in front: the hips come round with it, the breast stays where the weapon wants it
    if (front) { const e = 0.30 * knStep(0.2, 0.9, t); F[4] += e, F[7] -= e * 0.9; }
    F[1] += hop, d.tread2 = 1;
  }
  // How he holds himself to receive them (take) and how he runs (rush), 0 to 1. What is his own in the run: everybody holds head, breast and weapon a little otherwise
  function cxPoses(d, F, C, take, rush, going) {
    const S = d.fight;
    if (take > 0.001) { const L = d.ahead > 0.4 && S.press || S.take; L && knRegrip(F, L[C[cxWay] % L.length], knStep(0, 1, take)); }
    if (!(rush > 0.001) || C[cxBlow] < 0) return;
    const R = cxRow(S, C[cxBlow]); if (!R) return;
    const e = knStep(0, 1, rush), l1 = F[1], l2 = F[2]; knRegrip(F, R, e);
    const a = knHash(d.seed * 7 + 3) - 0.5, b = knHash(d.seed * 7 + 5) - 0.5, c = knHash(d.seed * 7 + 9) - 0.5, two = F[36] > 0.5 ? 0.4 : 1;
    // Shoulders and weapon go with the legs, every man a little sooner or later than the others and more or less than they
    if (going) { const p = d.phase * knTau - 0.5 - 0.9 * c, m = (1 + 0.6 * a) * e, x = Math.cos(p) * m, y = Math.cos(2 * p) * m; F[7] += 0.05 * x, F[23] += 4.6 * y, F[26] += 0.08 * y; if (two < 1) F[24] += 6 * x + 7 * m, F[22] -= 2 * x; else F[24] += 13 * x + 3 * m, F[22] += 4 * x - 5 * m /* (past his ear, not through it) */, F[23] -= 3 * x, F[27] += 0.12 * x, F[31] -= 3 * x; }
    F[6] += (0.12 + 0.08 * b) * knClamp(1.9 - 7 * (F[3] + F[6])) * e /* (who runs behind his shoulder leans already) */, F[8] += 0.08 * a * e, F[9] -= 0.05 * e, F[10] += 0.20 * c * e, F[23] += 9 * a * two * e, F[24] += 7 * b * two * e, F[25] += 0.12 * c * two * e, F[26] += 0.10 * a * two * e; if (two === 1) F[30] += 6 * c * e, F[31] += 4 * b * e;
    if (going) F[1] = l1, F[2] = l2;
  }

  // ----- What is seen and heard of it beside the men -----
  // Turf and dust where he lands, where he is driven back, and now and then under his feet in the run (knShow, 04z-troops.js)
  // A field has so much dust and no more: each puff is written into one buffer that goes to the card, and 600 men who run would fill it alone
  var cxDust = { left: 0, at: 0 };
  // Feet that struggle and bodies that land throw up earth and dust.
  var blDust = (g) => g.options.map === "fjord" ? 0xdfe6e8 : g.options.map === "oasis" ? 0xe6c48e : 0xb79f7c;
  function blDirt(view, x, z, much, angle = qwRand() * 6.28, spread = 6.28) {
    const g = view.game, air = view.ln?.air; if (!qwGround(g, x, z) || !air) return;
    for (let i = 0, n = Math.ceil(2 * much); i < n; i++) { const a = angle + (qwRand() - 0.5) * spread; air.puff(1, x + Math.sin(a) * 0.12, 0.08, z + Math.cos(a) * 0.12, Math.sin(a) * 0.55 * much, 0.16 + 0.12 * qwRand(), Math.cos(a) * 0.55 * much, 0.7 + 0.5 * qwRand(), 0.16, 0.42 + 0.30 * much, blDust(g), 0.20 + 0.10 * much); }
  }
  function cxSoil(view, actor, d) {
    const C = d.cx, much = C[cxLand]; C[cxLand] = 0; if (!(much > 0) && !(C[cxRush] > 0.6 && actor.userData.motion?.landed) || view.view.span > 32) return;
    const now = knNow.value, D = cxDust; if (now !== D.at) D.left = Math.min(9, D.left + Math.max(0, Math.min(1, now - D.at)) * 60), D.at = now;
    const need = much > 1 ? 1 : much > 0 ? 3 : 6; if (D.left < need || need > 1 && qwRand() < 0.6) return; // (the shock comes first, then who lands, then who runs)
    const p = actor.position; D.left -= much > 1 ? 3 : 1;
    if (much > 0) {
      blDirt(view, p.x + C[cxX] * 0.12, p.z + C[cxZ] * 0.12, Math.min(1, much), actor.rotation.y, much > 1 ? 4.5 : 2.6);
      // and a cloud that stands over the place where the lines have met
      const air = view.ln?.air, v = qwRand() - 0.5, w = qwRand() - 0.5; much > 1 && air && qwGround(view.game, p.x, p.z) && air.puff(1, p.x + v * 0.5, 0.16, p.z + w * 0.5, v * 0.5, 0.26 + 0.2 * qwRand(), w * 0.5, 1.5 + 0.9 * qwRand(), 0.3, 1.25 + 0.7 * qwRand(), blDust(view.game), 0.55);
    } else blDirt(view, p.x - C[cxX] * 0.1, p.z - C[cxZ] * 0.1, 0.5, actor.rotation.y + Math.PI, 1.6);
  }
  // A company that sets off roars, once and not for long; where the lines meet it crashes. Not each man for himself: what happens within a quarter of a second is one sound
  if (typeof document !== "undefined") gwOn("clash", {
    frame(app) {
      const H = cxHeard; if (!H.rush && !H.clash) return;
      const now = performance.now(); if (H.at < 0 || now - H.at > 900) H.at = now; if (now - H.at < (H.clash ? 70 : 240)) return;
      const say = (n, x, z, name) => {
        const v = app.view, q = v.project({ x: x / n, z: z / n, y: 0 }), W = v.width || innerWidth; if (app.frozen || !q || q.x < -W * 0.2 || q.x > W * 1.2) return;
        app.audio[name]?.(knClamp(q.x / W * 1.5 - 0.75, -0.8, 0.8), n, Math.min(1, 21.4 / v.view.span));
      };
      H.rush >= 4 && say(H.rush, H.x, H.z, "roar"), H.clash >= 2 && say(H.clash, H.cx, H.cz, "shock"), H.rush = H.clash = H.x = H.z = H.cx = H.cz = 0, H.at = -9;
    },
  });
