  // ===== How men stand and march at ease =====
  // The weapon is the sign of the class, the shield the sign of the realm. Seen from above, a blade beside the leg is lost in the
  // shadow of the coat and a shield at the hip shows its edge. So at ease the weapon stands clear of the body, and the shield is
  // carried before the left breast, its painted face forward, a little outward and a little up, where the eye of the player is.
  // Three or four ways to stand for every trade; a company never stands like one man. Riders keep their own (04y-motion.js).
  {
    const M = knMoves, K = (o) => knPose(knRest, o), up = Math.PI;
    knRest.set(knPose(knRest, { hd: [-0.12, 0, 0], /* chin up: a head that hangs looks beaten, and from above it is all hat */ g: [-25.5, 88.5, 8], o: [25.5, 89, 8], n: [0.06, -0.30, 0.95] }));
    // the owner: no open empty hand beside a weapon. Who can has both hands on it, also at rest and on the march: the shaft comes before him, or lies on the shoulder with its end in
    // both fists, so that no arm has to cross the breast. Where one hand is enough the other has a place of its own: thumb in the belt, on the buckle, on the strap across the breast.
    const belt = { o: [17, 101, 17], n: [-0.55, 0.05, 0.83] }, strap = { o: [5, 121, 23], n: [-0.80, 0.30, 0.52] }, buckle = { o: [8, 103, 21], n: [-0.85, 0.05, 0.52] }, two = (ld, o) => ({ lh: 1, ld, ...o });
    const face = { o: [22, 124, 35], n: [0.16, 0.30, 0.94], ol: -0.06 }, front = { o: [16, 118, 31], n: [0.16, 0.26, 0.95], ol: 0 }, wide = { o: [32, 125, 25], n: [0.57, 0.28, 0.77], ol: -0.14 }, go = { o: [26, 124, 28], n: [0.48, 0.24, 0.84], ol: -0.08 };
    // Which leg is free, and how far it is put out
    const easyL = { fl: [15, 8.5, 9, 0, 0.42], fr: [-9, 8.5, -3, 0, -0.26], h: [-2, -1.8, 0], hr: [0, -0.05, -0.04], s: [0.03, 0.04, 0.05] }, easyR = { fl: [9, 8.5, -2, 0, 0.24], fr: [-15, 8.5, 9, 0, -0.44], h: [2, -1.8, 0], hr: [0, 0.05, 0.04], s: [0.03, -0.04, -0.05] }, set = { fl: [13, 8.5, 5, 0, 0.30], fr: [-13, 8.5, -4, 0, -0.36] };
    // march: one way to carry it, or a list of ways; every man keeps to his own
    const use = (name, stand, march) => { const ways = (Array.isArray(march) ? march : [march]).map(K); M[name] = { ...M[name], stand: stand.map(K), back: null, march: ways[0], marches: ways }; };
    // Sword, axe, mace: on the shoulder; upright before it; drawn, the point lowered and away from the leg; out to the side
    const one = [{ ...easyL, g: [-25, 112, 20], d: [-0.05, 0.86, -0.51], ...face }, { ...set, g: [-28, 101, 24], d: [-0.30, 0.89, 0.34], rl: 0.7, ...front }, { ...easyR, g: [-30, 93, 18], d: [-0.66, -0.56, 0.50], ...face }, { ...easyL, g: [-29, 98, 21], d: [-0.62, 0.66, 0.43], rl: 0.6, ...wide }];
    const oneGo = [{ g: [-27, 109, 27], d: [-0.12, 0.84, -0.53], rl: 0.5, ...go }, { g: [-30, 99, 24], d: [-0.24, 0.88, 0.41], rl: 0.7, ...go, o: [24, 122, 31] }, { g: [-31, 92, 16], d: [-0.44, -0.50, 0.75], ...go, o: [27, 126, 26] }];
    use("one", one, oneGo), use("baton", one, oneGo);
    // Two blades: one up, the other hangs ready
    use("dual", [{ ...set, g: [-27, 106, 22], d: [-0.32, 0.90, 0.30], rl: 0.8, o: [26, 110, 20], n: [0.10, 0.50, 0.86], ol: 0.10 }, { ...easyL, g: [-25, 112, 20], d: [-0.08, 0.84, -0.52], o: [27, 98, 20], n: [0.30, -0.42, 0.86], ol: -0.75 }, { ...easyR, g: [-29, 93, 15], d: [-0.66, -0.56, 0.50], o: [27, 104, 26], n: [0.10, -0.36, 0.93], ol: -0.40 }],
      [{ g: [-26, 110, 25], d: [-0.14, 0.84, -0.53], o: [26, 108, 24], n: [0.10, 0.48, 0.87], ol: 0.12 }, { g: [-30, 94, 16], d: [-0.44, -0.50, 0.75], o: [27, 98, 20], n: [0.30, -0.42, 0.86], ol: -0.75 }, { g: [-29, 100, 24], d: [-0.24, 0.88, 0.41], rl: 0.8, o: [27, 104, 26], n: [0.10, -0.36, 0.93], ol: -0.40 }]);
    // Great blades and axes: on the shoulder, both fists on the end; held upright; across the body; the point on the ground, the hands on the end
    use("two", [two(-27, { ...easyL, g: [-5, 123, 21], d: [-0.36, 0.86, -0.36], rl: 0.9 }), two(-25, { ...set, g: [-3, 108, 33], d: [-0.22, 0.95, 0.22], rl: 0.9 }), two(-34, { ...easyR, g: [-10, 115, 28], d: [-0.50, 0.85, 0.16], rl: 0.6 }), two(-19, { ...set, g: [1, 95, 32], d: [-0.10, -0.985, 0.10], rl: 1.3, s: [0.05, 0, -0.03] })],
      [two(-27, { g: [-6, 129, 22], d: [-0.38, 0.86, -0.34], rl: 0.9 }), two(-26, { g: [-3, 119, 33], d: [-0.24, 0.95, 0.16], rl: 1.1 }), two(-28, { g: [-8, 127, 22], d: [-0.48, 0.80, -0.36], rl: 1.1 })]);
    // A long sword without a shield (the men of Japan): two fists on the grip, or the left hand at the sheath
    M.katana = M.one; use("katana", [two(-14, { ...easyL, g: [-4, 118, 27], d: [-0.42, 0.80, -0.43], rl: 0.5 }), two(-14, { ...set, g: [2, 99, 34], d: [-0.02, 0.52, 0.85] }), { ...easyR, g: [-30, 93, 18], d: [-0.66, -0.56, 0.50], ...belt }, two(-14, { ...easyL, g: [-2, 94, 32], d: [-0.42, -0.52, 0.74] })],
      [two(-14, { g: [-4, 119, 27], d: [-0.42, 0.80, -0.43], rl: 0.5 }), { g: [-31, 92, 16], d: [-0.44, -0.50, 0.75], ...belt }, two(-14, { g: [-1, 108, 33], d: [-0.26, 0.92, 0.30], rl: 0.6 })]);
    // A shaft stands before him, its butt on the ground, and both hands have it, one above the other; or slanting across him, the iron over one shoulder or the other; or he leans
    // on it, both fists high. The iron is turned so that its broad side is seen. On the march: on the shoulder, slanting, or carried upright. The shaft goes by before the
    // middle of his breast: neither arm has to come across it
    use("pole", [two(56, { ...easyL, g: [-14, 78, 34], d: [0.56, 0.827, -0.05], el: -0.7, rl: 1.9, sl: -46 }), two(55, { ...set, g: [-15, 77, 34], d: [0.53, 0.846, -0.06], el: -0.7, rl: 2.0, sl: -47 }), two(56, { ...easyR, g: [-13, 79, 34], d: [0.58, 0.813, -0.07], el: -0.7, rl: 2.1, sl: -45 }), two(55, { ...set, g: [-14, 77, 34], d: [0.55, 0.834, -0.04], el: -0.7, rl: 1.8, sl: -46 })],
      [two(-36, { g: [-8, 130, 19], d: [-0.37, 0.88, -0.30], rl: 1.0, sl: -56 }), two(48, { g: [-18, 93, 21], d: [0.43, 0.89, 0.17], rl: 1.1, sl: -40 }), two(36, { g: [-2, 100, 33], d: [0.11, 0.99, -0.10], rl: 1.2, sl: -62 })]);
    // One way of holding cannot be right from all sides: what leaves the face free in front runs behind the helmet from behind. So whoever turns his back to the player leans the shaft
    // forward, clear of his head, both hands to be seen (knWay in 04yz-act.js). Same feet, same order.
    M.pole.back = [two(60, { ...easyL, g: [-25, 88, 10], d: [0.40, 0.82, 0.41], rl: 1.1, sl: -46 }), two(58, { ...set, g: [-27, 84, 4], d: [0.42, 0.84, 0.34], rl: 1.1, sl: -48 }), two(60, { ...easyR, g: [-26, 90, 13], d: [0.34, 0.90, 0.28], rl: 1.2, sl: -44 }), two(56, { ...set, g: [-24, 86, 14], d: [0.45, 0.84, 0.30], rl: 1.0, sl: -46 })].map(K);
    // A long spear for two hands fights like a halberd but rests like a pike, its butt on the ground
    M.shaft = M.pole; use("shaft", [two(35, { ...easyL, g: [-2, 95, 33], d: [0.12, 0.99, 0.03], rl: 1.2, sl: 2 }), two(47, { ...set, g: [-18, 90, 19], d: [0.45, 0.86, 0.25], rl: 1.1, sl: 10 }), two(33, { ...easyR, g: [-1, 103, 33], d: [0.09, 1, 0], rl: 1.3, sl: 9, s: [0.05, -0.03, -0.04] }), two(-38, { ...set, g: [-10, 130, 26], d: [-0.36, 0.93, -0.06], rl: 1.0, sl: 46 })],
      [two(-36, { g: [-8, 130, 19], d: [-0.37, 0.88, -0.30], rl: 1.0, sl: -56 }), two(48, { g: [-18, 93, 21], d: [0.43, 0.89, 0.17], rl: 1.1, sl: -40 }), two(36, { g: [-2, 100, 33], d: [0.11, 0.99, -0.10], rl: 1.2, sl: -62 })]);
    use("pike", [two(36, { ...set, g: [-2, 96, 33], d: [0.08, 1, 0.02], sl: -27 }), two(34, { ...easyL, g: [-1, 104, 33], d: [0.06, 1, 0], sl: -19 }), two(33, { ...easyR, g: [-1, 106, 33], d: [0.05, 1, 0.01], sl: -16, s: [0.05, -0.04, 0.03] })],
      [two(36, { g: [-2, 99, 33], d: [0.08, 0.99, -0.10], sl: -86 }), two(-36, { g: [-8, 131, 20], d: [-0.33, 0.92, -0.20], sl: -78 }), two(36, { g: [-3, 100, 31], d: [0.11, 0.985, -0.14], sl: -82 })]);
    use("spear", [{ ...easyL, g: [-29, 98, 17], d: [-0.02, 1, 0.01], ...face }, { ...set, g: [-28, 103, 19], d: [-0.05, 1, 0.05], ...front }, { ...easyR, g: [-27, 124, 20], d: [0.03, 1, -0.02], ...face, s: [0.05, -0.05, -0.04] }, { ...easyL, g: [-29, 100, 18], d: [-0.07, 0.99, 0.10], ...wide }],
      { g: [-25, 111, 25], d: [-0.10, 0.92, -0.38], ...go });
    // the owner: a bow is level until he shoots. It hangs by its grip in the long left arm as one carries a pail: the stave by the thigh, the
    // string outside, so that the D of bow and string lies open to the sky and the camera above sees a bow and not a stick. The upper limb
    // looks forward and a little up: so the bows of a file pass over one another. It rises when he nocks (M.bow in 04y-motion.js).
    // ol: how far the stave is turned out of the upright, half a turn / 2 is level.
    // His right hand has nothing to hold: thumb in the belt, on the strap of the quiver, on the buckle
    const thumb = { g: [-17, 101, 17], d: [0.55, 0.05, 0.83] }, sling = { g: [-6, 121, 23], d: [0.80, 0.30, 0.52] }, clasp = { g: [-8, 103, 21], d: [0.85, 0.05, 0.52] };
    use("bow", [{ ...easyL, ...thumb, o: [31, 90, 10], n: [-0.97, -0.20, 0.05], ol: 1.36 }, { ...easyR, ...sling, o: [32, 93, 15], n: [-0.95, -0.28, 0.14], ol: 1.44 }, { ...set, ...clasp, o: [32, 90, 5], n: [-0.96, -0.16, -0.14], ol: 1.50 }, { ...easyR, o: [34, 103, 16], n: [-0.96, -0.26, -0.06], ol: 1.26, ...thumb }],
      [{ ...thumb, o: [32, 95, 11], n: [-0.95, -0.24, 0.10], ol: 1.34 }, { ...sling, o: [34, 101, 17], n: [-0.96, -0.26, -0.04], ol: 1.26 }, { ...clasp, o: [31, 91, 8], n: [-0.97, -0.18, -0.10], ol: 1.46 }]);
    // In the saddle it lies across the thighs before his belt, the hand on it from above; it never sticks out to the left
    { const R = M["r-bow"], low = R.stand[0], ride = (o) => knPose(low, { g: [-27, 105, 25], d: [0.35, -0.15, 0.92], er: 0.12, el: 0.2, ...o }); R.stand = [{ o: [-4, 114, 36], n: [0.60, 0, 0.80], ol: -1.40 }, { o: [-7, 114, 37], n: [0.50, 0.10, 0.86], ol: -1.45 }, { o: [-4, 114, 36], n: [0.36, 0.25, 0.92], ol: -1.52 }].map(ride), R.march = ride({ o: [-5, 114, 36], n: [0.52, 0.06, 0.85], ol: -1.44 }); }
    // the owner: a crossbow points to the ground until he aims. Slanting before the thighs in both hands; by the tiller in the right hand,
    // outside the leg, where the bow is seen from behind too, the other thumb in the belt: so some march. The cross of stock and bow is turned to the sky. The gun keeps its muzzle up.
    const bolt = { rl: -1.2, sl: -13, lh: 1, dr: 1 }, trail = { g: [-33, 102, 17], d: [-0.35, -0.88, 0.32], sl: -30, rl: 3.3, lh: 0, ...belt };
    use("xbow", [{ ...easyR, ...bolt, g: [-11, 114, 31], d: [0.50, -0.78, 0.37], rl: 2.8, ld: 25, er: 0.2 }, { ...easyL, ...bolt, g: [-2, 112, 33], d: [0.18, -0.90, 0.40], rl: 3.1, ld: 24, er: 0.1 }, { ...set, ...bolt, g: [-9, 115, 31], d: [0.36, -0.83, 0.43], rl: 3.0, ld: 23 }, { ...easyR, ...bolt, ...trail, d: [-0.28, -0.92, 0.27], ...belt }],
      [{ ...bolt, g: [-8, 113, 33], d: [0.46, -0.78, 0.42], rl: 2.8, ld: 24, er: 0.2 }, { ...bolt, g: [-4, 112, 33], d: [0.28, -0.86, 0.42], rl: 3.0, ld: 23, er: 0.1 }, { ...bolt, ...trail, g: [-34, 105, 20], d: [-0.42, -0.83, 0.37] }]);
    // At rest the gun stands on its butt beside his right leg, the right hand on the barrel, the thumb of the other in the belt: both hands on it before the belly look like folded arms
    use("gun", [{ ...easyR, g: [-32, 105, 20], d: [-0.06, 1, 0.02], rl: up, sl: 65, lh: 0, ...belt }, two(-19, { ...easyL, g: [-4, 120, 26], d: [-0.32, 0.86, -0.38], rl: up, sl: -6 }), two(28, { ...set, g: [-17, 108, 26], d: [0.52, 0.80, 0.30], rl: up, sl: -13 })],
      [two(-21, { g: [-4, 119, 24], d: [-0.31, 0.85, -0.42], rl: up, sl: -13 }), two(24, { g: [-13, 107, 28], d: [0.60, 0.77, 0.20], rl: up, sl: -13 }), two(-21, { g: [-5, 118, 24], d: [-0.42, 0.82, -0.38], rl: up, sl: -13 })]);
    use("sling", [{ ...easyL, g: [-29, 98, 22], d: [0, 1, 0.1], ...face }, { ...easyR, g: [-25, 106, 24], d: [0, 1, 0.1], ...wide }, { ...set, g: [-27, 101, 25], d: [0, 1, 0.1], ...front }], { g: [-28, 101, 21], d: [0, 1, 0.1], ...go });
    // the owner: a javelin is carried underhand. The arm hangs, the hand has it by the middle, it lies level at the hip and points forward
    use("throw", [{ ...easyL, g: [-29, 90, 9], d: [0.02, 0.07, 1], sl: 12, ...face }, { ...set, g: [-30, 88, 5], d: [-0.05, -0.10, 0.99], sl: 12, ...front }, { ...easyR, g: [-28, 93, 15], d: [0.08, 0.16, 0.98], sl: 12, ...face }], [{ g: [-29, 92, 9], d: [0.02, 0.09, 0.99], sl: 12, ...go }, { g: [-31, 95, 13], d: [-0.05, 0.13, 0.99], sl: 16, ...go, o: [24, 122, 31] }, { g: [-28, 90, 7], d: [0.06, -0.02, 1], sl: 8, ...go, o: [27, 126, 26] }]);
    use("falcon", [{ ...easyL, ...clasp, o: [18, 118, 32], n: [-0.2, 0, 1] }, { ...easyR, g: [-17, 101, 17], d: [0.55, 0.05, 0.83], o: [20, 121, 30], n: [-0.1, 0, 1] }], { ...thumb, o: [19, 118, 31], n: [-0.2, 0, 1] });
    use("banner", [two(34, { ...easyL, g: [-2, 98, 33], d: [0.08, 1, 0.02] }), two(34, { ...easyR, g: [-1, 104, 33], d: [0.06, 1, 0.02] }), two(32, { ...set, g: [0, 113, 34], d: [0.05, 1, 0] })], two(34, { g: [-2, 103, 35], d: [0.06, 0.985, -0.15], sl: -50 }));
    // A monk has his staff before him, or goes with it in the right hand and the left one on his breast
    use("staff", [two(33, { ...easyL, g: [-1, 98, 33], d: [0.09, 1, 0.01] }), two(31, { ...easyR, g: [0, 109, 34], d: [0.07, 1, 0.03] }), { ...set, g: [-29, 116, 24], d: [-0.02, 1, 0.04], ...strap }], [{ g: [-25, 109, 27], d: [0.0, 0.99, 0.12], ...strap }, two(44, { g: [-17, 98, 22], d: [0.43, 0.88, 0.18] }), { g: [-26, 106, 27], d: [-0.02, 0.99, 0.10], ...buckle }]);
    use("tool", [two(-21, { ...easyL, g: [-4, 120, 24], d: [-0.34, 0.86, -0.38] }), two(-19, { ...easyR, g: [-2, 104, 33], d: [-0.16, 0.95, 0.27] })], [two(-21, { g: [-4, 121, 24], d: [-0.34, 0.86, -0.38] }), two(-21, { g: [-3, 108, 32], d: [-0.28, 0.92, 0.28] })]);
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
