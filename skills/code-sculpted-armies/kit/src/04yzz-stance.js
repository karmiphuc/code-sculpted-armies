  // ===== How men stand and march at ease =====
  // The weapon is the sign of the class, the shield the sign of the realm. Seen from above, a blade beside the leg is lost in the
  // shadow of the coat and a shield at the hip shows its edge. So at ease the weapon stands clear of the body, and the shield is
  // carried before the left breast, its painted face forward, a little outward and a little up, where the eye of the player is.
  // Three or four ways to stand for every trade; a company never stands like one man. Riders keep their own (04y-motion.js).
  {
    const M = knMoves, K = (o) => knPose(knRest, o), up = Math.PI;
    knRest.set(knPose(knRest, { g: [-25.5, 88.5, 8], o: [25.5, 89, 8], n: [0.06, -0.30, 0.95] }));
    // An arm with nothing in the hand hangs beside the thigh. Thumb in the belt, hand on the hip: two more ways to have it free.
    const empty = { o: [25.5, 89, 8], n: [0.06, -0.30, 0.95] }, belt = { o: [17, 101, 17], n: [-0.55, 0.05, 0.83] };
    const face = { o: [22, 124, 35], n: [0.16, 0.30, 0.94], ol: -0.06 }, front = { o: [16, 118, 31], n: [0.16, 0.26, 0.95], ol: 0 }, wide = { o: [32, 125, 25], n: [0.57, 0.28, 0.77], ol: -0.14 }, go = { o: [26, 124, 28], n: [0.48, 0.24, 0.84], ol: -0.08 };
    // Which leg is free, and how far it is put out
    const easyL = { fl: [15, 8.5, 9, 0, 0.42], fr: [-9, 8.5, -3, 0, -0.26], h: [-2, -1.8, 0], hr: [0, -0.05, -0.04], s: [0.03, 0.04, 0.05] }, easyR = { fl: [9, 8.5, -2, 0, 0.24], fr: [-15, 8.5, 9, 0, -0.44], h: [2, -1.8, 0], hr: [0, 0.05, 0.04], s: [0.03, -0.04, -0.05] }, set = { fl: [13, 8.5, 5, 0, 0.30], fr: [-13, 8.5, -4, 0, -0.36] };
    // Half turned to his right, eyes to the front: a shaft before the middle of the breast stands beside the face
    const half = { ...easyL, hr: [0, -0.24, -0.04], s: [0.03, -0.12, 0.05], fl: [14, 8.5, 11, 0, 0.16], fr: [-10, 8.5, -4, 0, -0.62] };
    const use = (name, stand, march) => { M[name] = { ...M[name], stand: stand.map(K), march: K(march) }; };
    // Sword, axe, mace: on the shoulder; upright before it; drawn, the point lowered and away from the leg; out to the side
    const one = [{ ...easyL, g: [-25, 112, 20], d: [-0.05, 0.86, -0.51], ...face }, { ...set, g: [-28, 101, 24], d: [-0.30, 0.89, 0.34], rl: 0.7, ...front }, { ...easyR, g: [-30, 93, 18], d: [-0.66, -0.56, 0.50], ...face }, { ...easyL, g: [-29, 98, 21], d: [-0.62, 0.66, 0.43], rl: 0.6, ...wide }];
    use("one", one, { g: [-28, 110, 21], d: [-0.12, 0.88, -0.45], ...go }), use("baton", one, { g: [-28, 110, 21], d: [-0.12, 0.88, -0.45], ...go });
    // Two blades: one up, the other hangs ready
    use("dual", [{ ...set, g: [-27, 106, 22], d: [-0.32, 0.90, 0.30], rl: 0.8, o: [26, 110, 20], n: [0.10, 0.50, 0.86], ol: 0.10 }, { ...easyL, g: [-25, 112, 20], d: [-0.08, 0.84, -0.52], o: [27, 98, 20], n: [0.30, -0.42, 0.86], ol: -0.75 }, { ...easyR, g: [-29, 93, 15], d: [-0.66, -0.56, 0.50], o: [27, 104, 26], n: [0.10, -0.36, 0.93], ol: -0.40 }],
      { g: [-26, 112, 19], d: [-0.14, 0.86, -0.49], o: [26, 110, 20], n: [0.10, 0.48, 0.87], ol: 0.12 });
    // Great blades and axes: on the shoulder; held upright; across the body in both hands; the point on the ground, hands on the end
    use("two", [{ ...easyL, g: [-17, 125, 25], d: [-0.16, 0.82, -0.55], rl: 0.9, lh: 0, ...belt }, { ...set, g: [-23, 106, 25], d: [-0.20, 0.95, 0.22], rl: 0.9, lh: 0, ...empty }, { ...easyR, g: [-10, 115, 28], d: [-0.50, 0.85, 0.16], rl: 0.6, lh: 1, ld: -34 }, { ...set, g: [-1, 97, 35], d: [0.02, -0.998, 0.05], lh: 1, ld: -13, s: [0.08, 0, 0] }],
      { g: [-17, 126, 25], d: [-0.12, 0.82, -0.56], rl: 0.9, lh: 0, ...empty });
    // A shaft stands beside the head, its butt on the ground: held low, held high and leaned on, in both hands
    use("pole", [{ ...easyL, g: [-29, 96, 17], d: [-0.02, 1, 0.01], lh: 0, ...empty }, { ...half, g: [-1, 97, 31], d: [0.03, 1, 0.02], lh: 1, ld: 34 }, { ...easyR, g: [-27, 128, 20], d: [0.03, 1, -0.03], lh: 0, ...belt, s: [0.05, -0.05, -0.05] }, { ...set, g: [-27, 104, 19], d: [-0.06, 0.985, 0.14], lh: 0, ...belt }],
      { g: [-23, 113, 20], d: [-0.10, 0.94, -0.33], lh: 0, ...empty });
    use("pike", [{ ...half, g: [-1, 98, 31], d: [0.02, 1, 0.01], lh: 1, ld: 34, sl: -18 }, { ...easyL, g: [-26, 110, 18], d: [-0.01, 1, -0.02], lh: 0, sl: -16, ...empty }, { ...easyL, g: [-26, 132, 20], d: [0.01, 1, -0.02], lh: 0, sl: 0, ...belt, s: [0.05, -0.04, 0.03] }],
      { g: [-22, 110, 20], d: [-0.03, 0.995, -0.10], lh: 0, ...empty, sl: -18 });
    use("spear", [{ ...easyL, g: [-29, 98, 17], d: [-0.02, 1, 0.01], ...face }, { ...set, g: [-28, 103, 19], d: [-0.05, 1, 0.05], ...front }, { ...easyR, g: [-27, 124, 20], d: [0.03, 1, -0.02], ...face, s: [0.05, -0.05, -0.04] }, { ...easyL, g: [-29, 100, 18], d: [-0.07, 0.99, 0.10], ...wide }],
      { g: [-24, 112, 18], d: [-0.10, 0.94, -0.33], ...go });
    // the owner: a bow is level until he shoots. It hangs by its grip in the long left arm as one carries a pail: the stave by the thigh, the
    // string outside, so that the D of bow and string lies open to the sky and the camera above sees a bow and not a stick. The upper limb
    // looks forward and a little up: so the bows of a file pass over one another. It rises when he nocks (M.bow in 04y-motion.js).
    // ol: how far the stave is turned out of the upright, half a turn / 2 is level.
    const flat = { g: [-28, 90, 11], d: [0, 0.2, 1] };
    use("bow", [{ ...easyL, ...flat, o: [31, 90, 10], n: [-0.97, -0.20, 0.05], ol: 1.36 }, { ...easyR, ...flat, o: [32, 93, 15], n: [-0.95, -0.28, 0.14], ol: 1.44 }, { ...set, ...flat, o: [32, 90, 5], n: [-0.96, -0.16, -0.14], ol: 1.50 }, { ...easyR, o: [34, 103, 16], n: [-0.96, -0.26, -0.06], ol: 1.26, g: [-17, 101, 17], d: [0.55, 0.05, 0.83] }],
      { ...flat, g: [-29, 97, 15], er: 0.35, o: [32, 95, 11], n: [-0.95, -0.24, 0.10], ol: 1.34 });
    // In the saddle it lies across the thighs before his belt, the hand on it from above; it never sticks out to the left
    { const R = M["r-bow"], low = R.stand[0], ride = (o) => knPose(low, { g: [-27, 105, 25], d: [0.35, -0.15, 0.92], er: 0.12, el: 0.2, ...o }); R.stand = [{ o: [-4, 114, 36], n: [0.60, 0, 0.80], ol: -1.40 }, { o: [-7, 114, 37], n: [0.50, 0.10, 0.86], ol: -1.45 }, { o: [-4, 114, 36], n: [0.36, 0.25, 0.92], ol: -1.52 }].map(ride), R.march = ride({ o: [-5, 114, 36], n: [0.52, 0.06, 0.85], ol: -1.44 }); }
    // the owner: a crossbow points to the ground until he aims. Slanting before the thighs in both hands; by the tiller in the right hand,
    // outside the leg, where the bow is seen from behind too: so he marches. The cross of stock and bow is turned to the sky. The gun keeps its muzzle up.
    const bolt = { rl: -1.2, sl: -13, lh: 1, dr: 1 }, trail = { g: [-33, 102, 17], d: [-0.35, -0.88, 0.32], sl: -30, rl: 3.3, lh: 0, ...empty };
    use("xbow", [{ ...easyR, ...bolt, g: [-12.4, 110, 32], d: [0.68, -0.52, 0.52], rl: 2.7, ld: 26, er: 0.2 }, { ...easyL, ...bolt, ...trail }, { ...set, ...bolt, g: [-9, 114, 29], d: [0.36, -0.78, 0.50], rl: 3.0, ld: 23 }, { ...easyR, ...bolt, ...trail, d: [-0.28, -0.92, 0.27], ...belt }],
      { ...bolt, ...trail });
    use("gun", [{ ...easyR, g: [-20, 105, 24], d: [0.72, 0.62, 0.31], rl: up, sl: -13, lh: 1, ld: 25 }, { ...easyL, g: [-25, 106, 17], d: [-0.02, 0.94, -0.34], rl: up, sl: -13, lh: 0, ...empty }, { ...set, g: [-17, 110, 26], d: [0.52, 0.80, 0.30], rl: up, sl: -13, lh: 1, ld: 24 }],
      { g: [-16, 126, 26], d: [-0.10, 0.80, -0.59], rl: up, sl: -13, lh: 0, ...empty });
    use("sling", [{ ...easyL, g: [-29, 98, 22], d: [0, 1, 0.1], ...face }, { ...easyR, g: [-25, 106, 24], d: [0, 1, 0.1], ...wide }, { ...set, g: [-27, 101, 25], d: [0, 1, 0.1], ...front }], { g: [-28, 101, 21], d: [0, 1, 0.1], ...go });
    // the owner: a javelin is carried underhand. The arm hangs, the hand has it by the middle, it lies level at the hip and points forward
    use("throw", [{ ...easyL, g: [-29, 90, 9], d: [0.02, 0.07, 1], sl: 12, ...face }, { ...set, g: [-30, 88, 5], d: [-0.05, -0.10, 0.99], sl: 12, ...front }, { ...easyR, g: [-28, 93, 15], d: [0.08, 0.16, 0.98], sl: 12, ...face }], { g: [-29, 92, 9], d: [0.02, 0.09, 0.99], sl: 12, ...go });
    use("falcon", [{ ...easyL, d: [0, 0, 1], o: [18, 118, 32], n: [-0.2, 0, 1] }, { ...easyR, g: [-17, 101, 17], d: [0.55, 0.05, 0.83], o: [20, 121, 30], n: [-0.1, 0, 1] }], { g: [-26, 98, 13], d: [0, 0, 1], o: [19, 118, 31], n: [-0.2, 0, 1] });
    use("banner", [{ ...easyL, g: [-26, 104, 20], d: [0.0, 1, 0.02], ...empty }, { ...half, g: [-1, 104, 31], d: [0.03, 0.99, 0.05], lh: 1, ld: 29 }, { ...set, g: [-26, 126, 21], d: [0.02, 1, 0], ...belt }], { g: [-26, 108, 23], d: [0.02, 0.985, 0.12], ...empty });
    use("staff", [{ ...easyL, g: [-27, 108, 19], d: [0.01, 1, 0.01], ...empty }, { ...easyR, g: [-26, 114, 20], d: [-0.02, 1, 0.03], ...empty }, { ...set, s: [0.03, -0.20, 0], g: [-3, 104, 30], d: [0.02, 1, 0.0], lh: 1, ld: 27, er: 0.3, el: 0.12 }], { g: [-25, 110, 21], d: [0.0, 0.99, 0.12], ...empty });
    use("tool", [{ ...easyL, g: [-22, 114, 21], d: [-0.12, 0.82, -0.56], ...empty }, { ...easyR, g: [-26, 90, 12], d: [-0.20, -0.58, 0.79], ...belt }], { g: [-22, 113, 20], d: [-0.12, 0.82, -0.56], ...empty });
  }

  // ===== The standard in the fist of its bearer =====
  // 05q-standard.js picks a man and flies the cloth; here he takes the pole in his hand. A man with one free hand holds it all the time, his
  // shield goes on his back. A man who needs both hands to fight plants it in the ground beside him, and takes it up again after.
  // Who has a flag of his own (herald, lancer with a pennon, the little banner on a Japanese back) is not given a second one.
  var knBothHands = ["two", "pole", "pike", "xbow", "gun", "bow"], knOneHand = ["one", "baton", "spear", "throw", "sling", "r-one", "r-baton", "r-spear", "r-lance"], knOwnFlag = new Map(), knBackFlags = 0;
  {
    const old = knSashimono;
    knSashimono = (p, o) => (knBackFlags++, old(p, o));
  }
  function knHasFlag(d) {
    if (d.flag) return true;
    return d.pieces.some(({ piece }) => {
      if (!/^(back|body)/.test(piece.key)) return false;
      if (!knOwnFlag.has(piece.key)) { const n = knBackFlags; piece.build(new KnLevelPen(0)), knOwnFlag.set(piece.key, knBackFlags > n); }
      return knOwnFlag.get(piece.key);
    });
  }
  // The arm that holds it, laid over the finished pose
  function knBear(d, F, dt, march) {
    const on = qtFlag.now - d.bearAt < 0.5 ? 1 : 0;
    d.bear = knMix(d.bear ?? on, on, dt > 0 ? 1 - Math.exp(-dt * 5) : 1);
    if (d.bear < 0.004) { d.bearAt = null, d.bear = 0; return; }
    const both = knBothHands.includes(d.style), s = d.bear * (both ? 1 - knStep(0.08, 0.45, d.war) : 1), up = 38 * (d.bearUp || 0), bow = d.style === "bow", i = bow ? 22 : 29;
    d.bearing = s;
    if (s < 0.01) return;
    F[i] = knMix(F[i], bow ? -28 : d.spec ? 33 : 28, s), F[i + 1] = knMix(F[i + 1], (d.spec ? 121 : 117) + up, s), F[i + 2] = knMix(F[i + 2], d.spec ? 15 : 19, s);
    if (bow) F[25] = knMix(F[25], 0.02, s), F[26] = knMix(F[26], 1, s), F[27] = knMix(F[27], 0, s);
    else F[32] = knMix(F[32], -0.86, s), F[33] = knMix(F[33], 0, s), F[34] = knMix(F[34], 0.50, s), F[35] *= 1 - s, F[36] *= 1 - s, d.offItem && s > 0.5 && (d.offBack = 2);
  }
  // For qtFlag.hold: null, he has his own; nothing, it stands beside him; or the foot of the pole and how high above it the fist is
  function knHoldStandard(u, m) {
    const d = l0.get(m), f = qtBearer(u);
    if (!d?.kn || !f) return;
    if (d.ownFlag ??= knHasFlag(d)) return null;
    const both = knBothHands.includes(d.style);
    if (!both && !knOneHand.includes(d.style) || d.offItem && d.pieces.some((q) => /^(axe2|standard)/.test(q.piece.key))) return;
    d.bearAt = qtFlag.now, d.bearUp = f.up > qtFlag.now ? Math.sin(Math.PI * Math.min(1, (f.up - qtFlag.now) / 1.6)) : 0;
    if (d.bearing == null || d.fall) return;
    const o = f.own ??= { x: 0, y: 0, z: 0, high: 0, held: true }, k = d.style === "bow" ? -1 : 1, b = k > 0 ? 7 : 10, B = d.B, e = b * 12, J = knJoint[b], x = J[0] + 0.242 * k * knPalm, y = J[1] - 0.970 * knPalm, z = J[2], sy = d.cm * d.big, sx = sy * d.wide, a = m.rotation.y, c = Math.cos(a), s = Math.sin(a);
    const X = (B[e] * x + B[e + 1] * y + B[e + 2] * z + B[e + 3]) * sx, Y = (B[e + 4] * x + B[e + 5] * y + B[e + 6] * z + B[e + 7]) * sy, Z = (B[e + 8] * x + B[e + 9] * y + B[e + 10] * z + B[e + 11]) * sx;
    const hx = m.position.x + c * X + s * Z, hz = m.position.z - s * X + c * Z, foot = m.position.y + (d.spec ? Math.max(0.3, Y - 0.70) : 0.16 * (d.march || 0) + 38 * sy * d.bearUp);
    if (d.bearing > 0.6 || !o.at) o.x = hx, o.y = foot, o.z = hz, o.high = m.position.y + Y - foot, o.at = 1;
    else {
      // Planted: it stays where it stands while he fights, and he does not leave it behind
      o.high = 0; const dx = m.position.x - o.x, dz = m.position.z - o.z, far = Math.hypot(dx, dz);
      far > 0.9 && (o.x += dx * (1 - 0.9 / far), o.z += dz * (1 - 0.9 / far), o.y = m.position.y);
    }
    return o;
  }
