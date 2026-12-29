  // ===== Eras: the rifle leads =====
  // The medieval solver takes a gun for a stick with two fists on it. Here the gun is a thing with places: butt plate, pistol grip, front
  // grip, sight line, magazine well. The butt sits in the pocket of the shoulder, the eye goes to the sight, the hands go to their grips,
  // knees, toes and elbows stand on the ground. knMove (gait, feet, breath) works on underneath and is not changed.
  // Gun space, in cm: origin the middle of the fist on the pistol grip, y along the barrel, z up to the sights, x to his right.
  var rfGun = { butt: [0, -31, 5], muzzle: [0, 47, 9], bore: 9, sight: 17, grip: [0, 0, 0], fore: [0, 20.5, 1.5], back: [0, 13.5, 1.8], mag: [0, -13.5, -7], handle: [-4.6, 7, 10], tilt: [0, -0.22, 0.975], foreTilt: [0, 0.12, 0.993], low: [[0, 47, 9], [0, -31, -4], [0, -12.5, -13.5]], pod: null };
  // The light machine gun: longer, a box of belt under it, two legs near the muzzle that he lets down when he lies
  var rfMG = { ...rfGun, butt: [0, -32, 3.6], muzzle: [0, 66, 8], bore: 8, sight: 16.5, fore: [0, 21, 1.6], back: [0.5, -21, -4.5], mag: [0, 9.5, -4.5], handle: [4.4, 4, 8], low: [[0, 66, 8], [0, -32, -5], [0, 9.5, -11]], pod: [0, 40, 5.6], leg: 25 };
  var rfEye = [-3.0, 164.4, 7.4], rfPocket = [7.5, 2.6, 13.0]; // right eye in the head; the pocket seen from the right shoulder joint, in the chest
  // Channels of a posture, all in the space of the man (cm, ground at 0, he looks along z)
  var rfCh = ["hx", "hy", "hz", "hp", "hw", "hr", "sp", "sw", "sr", "lx", "ly", "lz", "lp", "lw", "lkx", "lky", "lkz", "rx", "ry", "rz", "rp", "rw", "rkx", "rky", "rkz", "lo", "ro", "le", "lex", "ley", "lez", "re", "rex", "rey", "rez", "np", "nw", "nr", "hl"], rfIx = Object.fromEntries(rfCh.map((c, i) => [c, i]));
  // Ways to hold it: b butt from the pocket (chest space), way of the barrel yaw pitch roll against the world, aim: how far the eye is bound to the sight, look: the head
  var rfHolds = {
    low: { b: [0, -1.5, 1.4], a: [0.24, -0.66, -0.05], aim: 0, look: [0, -0.05, 0], out: 0.8, slide: 0 },
    aim: { b: [0, 0, 0.9], a: [0, 0, 0], aim: 1, look: [0, 0, 0], out: 0.65, slide: 0 },
    port: { b: [-2.3, -20.8, 7.7], a: [0.88, 0.73, -0.31], aim: 0, look: [0, 0.02, 0], out: 1.6, slide: 0 },
    work: { b: [2, -5, 3], a: [0.10, 0.30, 0.25], aim: 0, look: [0.12, 0.34, -0.06], out: 0.95, slide: 0 },
    carry: { b: [-1, -12, 8], a: [0.60, 0.05, -0.12], aim: 0, look: [0, 0.02, 0], out: 1.5, slide: 0 }, // the heavy gun before the hips, level
    crawl: { b: [1, 0, 6.5], a: [0.10, 0.16, 0], aim: 0, look: [0, -0.10, 0], out: 0.7, slide: 1 },
  };
  // The body of a rifleman on his feet
  {
    const K = knPose, M = knMoves, stand = { ws: 1, h: [0, -2.2, 0], hr: [0.03, -0.20, 0], s: [0.09, -0.10, 0], hd: [0.02, 0, 0], fl: [11, 8.5, 9, 0, 0.20], fr: [-11, 8.5, -8, 0, -0.42] };
    const ready = { ws: 1, h: [0, -7, 4], hr: [0.11, -0.30, 0], s: [0.23, -0.16, 0], hd: [0, 0, 0], fl: [12, 8.5, 20, 0, 0.06], fr: [-12, 8.5, -19, 0, -0.62] };
    // Nobody waits with his weight on both feet for long. On the right leg, on the left one, tired with the feet together, alert with one foot before him: hips and shoulders lean against each other
    const waits = [
      { h: [-3.4, -1.9, 0], hr: [0.02, -0.16, 0.055], s: [0.07, -0.10, -0.075], fl: [9.5, 8.5, 11, 0, 0.42], fr: [-7.6, 8.5, -4, 0, -0.26] },
      { h: [2.4, -1.9, -1], hr: [0.02, -0.20, -0.045], s: [0.08, -0.08, 0.060], fl: [7.8, 8.5, 4, 0, 0.12], fr: [-10.5, 8.5, -11, 0, -0.42] },
      { h: [0.6, -1.7, -1], hr: [0.00, -0.12, 0.01], s: [0.14, -0.08, -0.01], hd: [0.05, 0, 0], fl: [8.2, 8.5, 4, 0, 0.26], fr: [-8.2, 8.5, -3, 0, -0.30] },
      { h: [0, -5.0, 3], hr: [0.08, -0.30, 0], s: [0.17, -0.10, 0], fl: [9.6, 8.5, 17, 0, 0.05], fr: [-10.4, 8.5, -13, 0, -0.60] },
      { h: [-3.8, -2.6, -1], hr: [0.00, -0.06, 0.06], s: [0.05, -0.16, -0.08], fl: [12.5, 8.5, 13, 0, 0.55], fr: [-7.4, 8.5, -5, 0, -0.18] },
      { h: [2.6, -2.8, 1], hr: [0.05, -0.34, -0.04], s: [0.12, -0.02, 0.055], fl: [8.4, 8.5, 10, 0, 0.02], fr: [-11.5, 8.5, -9, 0, -0.50] },
      {}].map((o) => K(knRest, { ...stand, ...o }));
    M.rifle = { stand: waits, ready: K(knRest, ready), march: K(knRest, { ws: 1, h: [0, -3, 0], hr: [0.04, -0.12, 0], s: [0.11, -0.10, 0], hd: [0.02, 0, 0] }), moves: [[[0, K(knRest, ready)], [1, K(knRest, ready)]]] };
  }
  var rfLie = [2.5, 1, -0.42]; // lying: the butt so much lower and further forward, the back so far bent
  // ----- Tables -----
  // Through all keys without swinging past any: what is told twice in a row stands quite still, so a planted toe stays planted
  function rfTable(keys) {
    const n = keys.length, m = rfCh.length, T = keys.map((k) => k[0]), V = keys.map((k) => k[1]), G = keys.map(() => new Float32Array(m));
    for (let c = 0; c < m; c++) for (let i = 1; i < n - 1; i++) { const a = T[i] - T[i - 1], b = T[i + 1] - T[i], p = (V[i][c] - V[i - 1][c]) / a, q = (V[i + 1][c] - V[i][c]) / b; G[i][c] = p * q <= 0 ? 0 : 3 * (a + b) / ((2 * b + a) / p + (b + 2 * a) / q); }
    return { T, V, G, end: T[n - 1] };
  }
  function rfRead(X, t, o) {
    let i = 0; const { T, V, G } = X; while (i < T.length - 2 && t >= T[i + 1]) i++;
    const h = T[i + 1] - T[i], x = knClamp((t - T[i]) / h), a = x * x * (3 - 2 * x), b = x * (1 - x) * (1 - x) * h, c = x * x * (x - 1) * h;
    for (let k = 0; k < o.length; k++) o[k] = V[i][k] + (V[i + 1][k] - V[i][k]) * a + G[i][k] * b + G[i + 1][k] * c;
    return o;
  }
  // Every key tells only what changes against the one before it. "home" in a key: that foot and body go back to how he stood
  function rfKeys(from, rows, home) {
    let now = Float32Array.from(from); const keys = [[0, now]]; if (now[rfIx.le] > 0 && !rows.some((q) => "le" in q[1])) rows = rows.map((q, i) => i ? q : [q[0], { ...q[1], le: 0 }]); // (a movement that says nothing of it takes his forearm off the ground)
    for (const [t, set] of rows) { now = Float32Array.from(now); for (const k in set) if (k === "home") for (const c of set.home) now[rfIx[c]] = home[rfIx[c]]; else now[rfIx[k]] = set[k]; keys.push([t, now]); }
    return rfTable(keys);
  }
  var rfAll = (p, a) => a.map((c) => p + c), rfBody = ["hx", "hy", "hz", "hp", "hw", "hr", "sp", "sw", "sr", "np", "nw", "nr", "hl"], rfLeftLeg = rfAll("l", ["x", "y", "z", "p", "w", "kx", "ky", "kz", "o"]), rfRightLeg = rfAll("r", ["x", "y", "z", "p", "w", "kx", "ky", "kz", "o"]);
  // ----- Changes of posture: [seconds, what is new] -----
  // lx ly lz and rx ry rz are the balls of the feet: a foot that rolls over its ball does not skate
  var rfKneeled = { hx: -1, hy: 49.5, hz: -20, hp: 0.10, hw: -0.34, hr: 0, sp: 0.20, sw: -0.10, sr: 0 }, rfBall = [0, -7.5, 13];
  var rfToes = { rx: -13, ry: 7.4, rz: -45, rp: 1.02, rw: -0.12 };
  var rfMoves = {
    // Weight on the left leg, the right toes go back, the knee comes down softly behind them
    kneel: [
      [0.20, { hy: 82, hz: 0, hp: 0.16, sp: 0.24, rx: -16, ry: 7, rz: -26, rp: 0.55, rw: -0.25, rkx: -0.2, rky: -0.2, rkz: 1 }],
      [0.38, { hy: 69, hz: -6, hp: 0.18, sp: 0.26, ...rfToes, rky: -0.4 }],
      [0.66, { hy: 50, hz: -17, hp: 0.14, sp: 0.26, rkx: -0.1, rky: -0.5 }],
      [0.90, { ...rfKneeled }],
    ],
    rise: [
      [0.24, { hy: 53, hz: -8, hp: 0.30, sp: 0.30 }],
      [0.48, { hy: 72, hz: 2, hp: 0.26, sp: 0.26, rky: 0, rkz: 1 }],
      [0.70, { hy: 83, hz: 3, hp: 0.14, sp: 0.2, rx: -16, ry: 8, rz: -26, rp: 0.5, rw: -0.4 }],
      [0.98, { home: [...rfBody, ...rfLeftLeg, ...rfRightLeg] }],
    ],
    // The left hand goes to the ground before him, the chest follows it, the legs go out behind, then the elbows
    down: [
      [0.32, { hy: 45, hz: -4, hp: 0.62, hw: -0.16, sp: 0.42, sw: -0.05 }],
      [0.56, { hy: 46, hz: 4, hp: 1.12, hw: -0.06, sp: 0.34, sw: 0, ly: 8, lp: 0.6 }],
      [0.70, { hy: 46, hz: 7, hp: 1.26, sp: 0.18, lx: 26, ly: 14, lz: -12, lp: 1.1, lkx: 1, lky: -0.1, lkz: 0.5 }], // (the knee goes round the outside: under him there is no room for it)
      [0.82, { hy: 43, hz: 10, hp: 1.34, hw: 0, sp: 0.05, lx: 15, ly: 12, lz: -34, lp: 1.4, lw: 0, lkx: 0.6, lky: -0.8, lkz: 0.3 }],
      [1.08, { hy: 25, hz: 24, hp: 1.50, sp: -0.18, lx: 26, ly: 6.5, lz: -64, lp: 1.62, lw: 0, lo: 0.55, lkx: 1, lky: -0.3, lkz: 0, rx: -18, ry: 6.8, rz: -57, rp: 1.6, rw: 0, ro: -0.45, rkx: -0.7, rky: -0.4, rkz: 0 }],
      [1.32, { hx: 1, hy: 14.2, hz: 27, hp: 1.55, hw: -0.12, sp: -0.46, sw: -0.16, sr: 0, lx: 42, ly: 5.4, lz: -57, lp: 1.72, lo: 1.22, rx: -36, ry: 5.4, rz: -60, rp: 1.72, ro: -1.22, rkx: -1, rky: -0.2 }],
      [1.55, { hy: 13.8, sp: rfLie[2] }],
    ],
    // Hands push the chest up, the right knee comes under him, the left foot comes forward
    up: [
      [0.28, { hy: 24, hz: 22, hp: 1.50, hw: 0, sw: 0, sp: -0.32, rx: -24, ry: 7, rz: -54, rp: 1.55, rw: 0, ro: -0.5, rkx: -0.8, rky: -0.8 }],
      [0.58, { hy: 37, hz: 14, hp: 1.36, hw: 0, sp: 0.02, ...rfToes, ro: 0, rkx: -0.1, rky: -0.9, rkz: 0.4, lx: 24, ly: 8, lz: -48, lp: 1.6, lw: 0, lo: 0 }],
      [0.71, { hy: 43, hz: 8, hp: 1.2, sp: 0.18, lx: 27, ly: 13, lz: -24, lp: 1.1, lkx: 1, lky: -0.1, lkz: 0.5 }],
      [0.84, { hy: 45, hz: 2, hp: 1.02, sp: 0.30, lx: 16, ly: 10, lz: -4, lp: 0.7, lw: 0.1, lkx: 0.5, lky: 0.2, lkz: 1, rky: -0.6, rkz: 1 }],
      [1.12, { hy: 46, hz: -10, hp: 0.58, sp: 0.36, home: rfLeftLeg }],
      [1.40, { ...rfKneeled, rky: -0.5 }],
    ],
  };
  // Other ways to do the same, chosen by the man (d.rf.alt): not all of a squad kneel and lie like one
  {
    const M = rfMoves, last = (L, set) => L.map((k, i) => i === L.length - 1 ? [k[0], { ...k[1], ...set }] : k);
    M.kneelLow = [...M.kneel, [1.25, { hy: 42, hz: -26, hp: 0.16, sp: 0.22, rkx: -0.35, rky: -0.5, rx: -14 }]]; // sits on his heel
    // Over the man who lies before him: on both knees, close to him, sitting back on his heels, bent low. He stops a step short, goes down and comes close on his knees, or his foot would land on the man. aidUp: the left foot comes forward again, then he can rise
    M.aid = [...M.kneel, [1.25, { hx: 0, hy: 52, hz: -10, hp: 0.16, hw: -0.1, sp: 0.26, lx: 14, ly: 9, lz: 6, lp: 0.5, lw: 0.1, lkx: 0.3, lky: -0.2, lkz: 1 }], [1.6, { hy: 51.5 }], [1.95, { hy: 51, hz: -2, ry: 11, rz: -34, ly: 10, lz: -14, lp: 0.9 }], [2.2, { hy: 50, hz: 6, hp: 0.24, hw: 0, sp: 0.34, lx: 13.5, ly: 7.4, lz: -17, ry: 7.4, lp: 1.02, lw: 0.12, lkx: 0.35, lky: -0.55, lkz: 1, rx: -13.5, rz: -19, rkx: -0.35, rky: -0.55 }], [2.5, { hy: 43.5, hz: 1, hp: 0.52, sp: 0.50, sw: 0.02, np: 0.20 }], [2.85, { hy: 42.5, hz: 2, hp: 0.58, sp: 0.56, np: 0.24 }]];
    M.aidUp = [[0.35, { hy: 50, hz: -8, ry: 10, rz: -34, hp: 0.26, sp: 0.34, np: 0.05, ly: 11, lz: -10, lp: 0.7, lkx: 0.5, lky: -0.2 }], [0.75, { home: rfLeftLeg, ...rfKneeled, ...rfToes, rky: -0.5 }]];
    M.kneelTall = last(M.kneel, { hy: 52, hz: -13, hp: 0.04, sp: 0.14, hw: -0.42 }); // tall
    M.downDrawn = [...M.down.slice(0, -1), [1.32, { ...M.down.at(-2)[1], hx: 3, hr: 0.10, rx: -47, rz: -34, rw: 0, rkx: -1, rky: 0.05, rkz: 0.35 }], [1.6, { hy: 14.6, sp: rfLie[2] }]].filter((k, i, L) => i === L.length - 1 || k[0] !== 1.32 || k[1].rx === -47); // the right knee drawn up beside him
    M.downClose = [...M.down.slice(0, -2), [1.32, { ...M.down.at(-2)[1], lx: 25, lz: -64, rx: -21, rz: -65, lkx: 0.9, lky: -0.4 }], [1.55, { hy: 13.8, sp: rfLie[2] }]]; // legs close together
  }
  // ----- What the left hand does -----
  // [seconds, space (0 gun, 1 chest, 2 ground), place, thumb's way, knuckles' way, event]. Between two rows it goes from one to the other, a little round about (bow)
  var rfFore = [0, "fore", "foreTilt", "foreWay"]; // (foreWay: where the knuckles look: along the barrel round an upright grip, to his right under a fore-end)
  var rfHandTables = {
    // A magazine behind the grip: the hand goes back under the arm, draws the empty one, stows it at the hip, takes a full one from the belly, seats it and strikes the catch
    mag: [[0, ...rfFore], [0.40, 0, "mag", [0, 0, 1], [0, 1, 0], "grab"], [0.58, 0, "mag", [0, 0, 1], [0, 1, 0], "out"], [0.80, 0, [1.5, -11.5, -22], [0, 0.1, 1], [0, 1, 0]], [0.98, 1, [27, 118, 22], [0.1, 1, 0.2], [0, -0.3, 1]], [1.24, 1, [25, 104, 7], [0.1, 1, 0.4], [0, -0.6, 1], "stow"], [1.34, 1, [25, 105, 8], [0.1, 1, 0.4], [0, -0.6, 1]], [1.66, 1, [9, 118, 22], [0, 1, 0.1], [-0.3, 0, 1], "fresh"], [1.76, 1, [9, 120, 24], [0, 1, 0.1], [-0.3, 0, 1]], [2.06, 0, [0.5, -12.8, -16], [0, 0.05, 1], [0, 1, 0]], [2.18, 0, [0.3, -13, -15], [0, 0.04, 1], [0, 1, 0]], [2.27, 0, "mag", [0, 0, 1], [0, 1, 0], "in"], [2.38, 0, "mag", [0, 0, 1], [0, 1, 0]], [2.60, 0, "handle", [0, 0.4, 1], [0.5, 1, 0], "bolt"], [2.78, 0, "handle", [0, 0.4, 1], [0.5, 1, 0]], [3.12, ...rfFore]],
    // The marksman's sits before the grip: straight down out of its well, the same way round by hip and belly, then the flat of the hand strikes the catch on his side of the gun
    magFront: [[0, ...rfFore], [0.34, 0, "mag", [0, 0, 1], [0, 1, 0], "grab"], [0.54, 0, "mag", [0, 0, 1], [0, 1, 0], "out"], [0.80, 0, [-1, 11.6, -20], [0, 0.1, 1], [0, 1, 0]], [1.06, 1, [27, 112, 20], [0.1, 1, 0.2], [0, -0.3, 1]], [1.32, 1, [25, 104, 7], [0.1, 1, 0.4], [0, -0.6, 1], "stow"], [1.42, 1, [25, 105, 8], [0.1, 1, 0.4], [0, -0.6, 1]], [1.76, 1, [10, 116, 23], [0, 1, 0.1], [-0.3, 0, 1], "fresh"], [1.88, 1, [10, 118, 25], [0, 1, 0.1], [-0.3, 0, 1]], [2.22, 0, [0, 11.4, -15], [0, 0.05, 1], [0, 1, 0]], [2.36, 0, [0, 11.2, -12], [0, 0.03, 1], [0, 1, 0]], [2.46, 0, "mag", [0, 0, 1], [0, 1, 0], "in"], [2.58, 0, "mag", [0, 0, 1], [0, 1, 0]], [2.84, 0, [-6.2, 7, 6.5], [0, 0.6, 1], [0.7, 0.7, 0]], [2.92, 0, [-4.6, 7, 6.5], [0, 0.6, 1], [0.7, 0.7, 0], "bolt"], [3.02, 0, [-5.4, 7, 6.5], [0, 0.6, 1], [0.7, 0.7, 0]], [3.36, ...rfFore]],
    // The handset hangs at the left strap. Space 3 is his head
    call: [[0, ...rfFore], [0.55, 1, [13, 138, 21], [0, 1, 0.1], [-0.4, 0.2, 1], "take"], [0.68, 1, [13, 138, 21], [0, 1, 0.1], [-0.4, 0.2, 1]], [1.3, 3, "ear", [-0.15, 0.75, -0.65], [-0.6, 0.4, -0.3]]],
    hang: [[0, 3, "ear", [-0.15, 0.75, -0.65], [-0.6, 0.4, -0.3]], [0.65, 1, [13, 138, 21], [0, 1, 0.1], [-0.4, 0.2, 1], "put"], [0.75, 1, [13, 138, 21], [0, 1, 0.1], [-0.4, 0.2, 1]], [1.3, ...rfFore]],
    // Fist up: halt. Arm forward: go on
    halt: [[0, ...rfFore], [0.55, 1, [31, 184, 5], [-1, 0.1, 0.2], [0, 1, 0.1]], [1.9, 1, [31, 184, 5], [-1, 0.1, 0.2], [0, 1, 0.1]], [2.4, ...rfFore]],
    ahead: [[0, ...rfFore], [0.40, 1, [28, 170, 6], [-1, 0.3, 0.2], [0, 1, 0.1]], [0.78, 1, [21, 151, 50], [-0.5, 1, 0.1], [0, 0.1, 1]], [1.5, 1, [21, 151, 50], [-0.5, 1, 0.1], [0, 0.1, 1]], [2.0, ...rfFore]],
    down: [[0, ...rfFore], [0.42, 2, [25, 21, 62], [0.2, 0.2, 1], [0, -1, 0.1]], [0.56, 2, [27, 6, 78], [0.25, 0, 1], [0, -1, 0]], [1.08, 2, [27, 6, 78], [0.25, 0, 1], [0, -1, 0]], [1.56, ...rfFore]],
    up: [[0, ...rfFore], [0.44, 2, [24, 6, 72], [0.25, 0, 1], [0, -1, 0]], [0.72, 2, [24, 6, 72], [0.25, 0, 1], [0, -1, 0]], [1.28, ...rfFore]],
  };
  // ----- Small helpers -----
  var rfV = (M, x, y, z) => [M[0] * x + M[3] * y + M[6] * z, M[1] * x + M[4] * y + M[7] * z, M[2] * x + M[5] * y + M[8] * z], rfTo = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
  var rfAdd = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], rfMix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], rfLen = (v) => Math.hypot(v[0], v[1], v[2]), rfNorm = (v) => { const l = rfLen(v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, rfX = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], rfDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  var rfRot = (p, y, r) => knEuler(new Float32Array(9), p, y, r), rfTimes = (A, B) => knMul(new Float32Array(9), A, B);
  // How his hips lie: pitch, way, tilt, and last hl, a roll round his own length. Without it nobody who lies can turn on his side: hw then only swings him round like the needle of a compass
  var rfHips = (p, w, r, l) => l ? rfTimes(rfRot(p, w, r), rfRot(0, l, 0)) : rfRot(p, w, r);
  function rfBasis(y, z) { y = rfNorm(y); z = rfNorm(rfAdd(z, y, -rfDot(z, y))); const x = rfX(y, z); return Float32Array.from([...x, ...y, ...z]); } // y kept, z near
  function rfNew() { const h = rfHolds.low; return { hold: "low", H: Float32Array.from([...h.b, ...h.a, h.aim, ...h.look, h.out, h.slide]), H1: Float32Array.from([...h.b, ...h.a, h.aim, ...h.look, h.out, h.slide]), rate: 9, S: new Float32Array(rfCh.length), post: null, at: 0, home: null, from: null, leave: 0, pace: 0, stops: false, wasL: 0, name: "", hand: null, handAt: 0, mag: "gun", kick: 0, kicked: 0, yaw: 0, events: [], out: {}, gun: rfGun, pole: [] }; }
  var rfElbows = [[16, -22, 4], [-13, -26, -6], [-34, -4, -8]]; // where the elbows hang when he is not lying: left, right close to the body, right far out (out in rfHolds: no further than the magazine and the stock ask), seen from the middle of shoulder and hand, in the chest
  var rfOutRate = [3.5, 0.5];
  // The left elbow by where the hand is, seen from the shoulder in the chest: hand before him, the elbow hangs below and outside; hand down at the
  // belt, it goes behind him. One fixed place for both turned the arm over within a tenth of a second (the owner saw it).
  var rfBeltPole = [24, -6, -18]; // the hand at his belt: the elbow goes behind him, clear of the ribs
  function rfElbowL(v) { const l = rfLen(v) || 1, b = knSmooth(0.35, 0.90, -v[1] / l); const ear = knSmooth(0.25, 0.55, v[1] / l) * knSmooth(34, 24, l); return rfMix(rfMix(rfElbows[0], rfBeltPole, b), [8, -30, 14], ear); } // (at the ear: down and before him)
  // How far a hand that holds nothing fast may be bent in the wrist, in radians: beyond that it follows the forearm
  var rfReach = 52.4, rfGive = 3.6; // cm from shoulder to fist, and how far the shoulder may follow
  var rfWrist = 0.45, rfSwing = 7; // (and how fast an elbow goes round, in radians a second)
  var rfEar = [13, 159, 17], rfClip = [13, 138, 21], rfHidden = new Float32Array(12);
  var rfSlung = { G: [-31, 108, -4], W: rfBasis([-0.12, -0.80, -0.58], [-1, 0.1, 0]), by: [-41, 112, 24], mid: rfBasis([-0.12, -1, 0.12], [-0.75, 0.1, 0.6]) }; // where a man on his knees has his rifle while he works, in his chest
  // One frame of what the plan wants: tables go on, holds follow
  var rfTick = function (d, dt) {
    const r = d.rf, h = rfHolds[r.hold], G = [...h.b, ...h.a, h.aim, h.look[0] + (r.glance || 0) * (1 - h.aim), h.look[1], h.look[2], h.out, h.slide], e = 1 - Math.exp(-dt * r.rate);
    if (r.hungAs !== r.hold) r.hungAs = r.hold, r.hung = 0; r.hung += dt; if (r.hold === "sweep") G[3] += 0.75 * Math.sin(2.1 * r.hung), G[5] += 0.10 * Math.sin(2.1 * r.hung + 0.5); if (r.hold.startsWith("hang")) { const w = 0.20 * Math.exp(-1.7 * r.hung) * Math.sin(5.4 * r.hung) + 0.022 * Math.sin(1.35 * r.hung + 1) * knClamp(r.hung); G[3] += w * 0.8, G[4] += w * 0.55; } // (what hangs on a strap swings, slower and slower)
    for (let i = 0; i < 12; i++) if (i !== 10) r.H1[i] += (G[i] - r.H1[i]) * e, r.H[i] += (r.H1[i] - r.H[i]) * e;
    // The elbow goes out before the stock comes, and comes in after it has gone
    { const e = 1 - Math.exp(-dt * r.rate * (G[10] > r.H[10] ? rfOutRate[0] : rfOutRate[1])); r.H1[10] += (G[10] - r.H1[10]) * e, r.H[10] += (r.H1[10] - r.H[10]) * e; }
    r.kick += (r.kicked - r.kick) * (1 - Math.exp(-dt * 70)), r.kicked *= Math.exp(-dt * 13);
    if (r.post) r.at = Math.min(r.at + dt, r.post.end);
    if (r.hand) {
      const T = rfHandTables[r.hand], was = r.handAt; r.handAt += dt;
      for (const k of T) if (k[5] && k[0] > was && k[0] <= r.handAt) { r.events.push(k[5]); if (k[5] === "out") r.mag = "hand"; if (k[5] === "stow") r.mag = "none"; if (k[5] === "fresh") r.mag = "hand"; if (k[5] === "in") r.mag = "gun", r.kicked = 0.3; if (k[5] === "bolt") r.kicked = 0.12; if (k[5] === "take") r.set = "hand"; if (k[5] === "put") r.set = "strap"; }
      if (r.handAt >= T[T.length - 1][0] && !rfStays.has(r.hand)) r.hand = null; // (he listens until he hangs up)
    }
  };
  // The stop: the left foot has just come down before him. It stays, his weight comes over it and sinks, the right foot steps up behind it
  function rfStop(S, v) {
    const l = S[rfIx.lz], x = S[rfIx.lx], f = { lx: x, ly: 1, lz: l, lp: 0 }, z = l - 19;
    const X = rfKeys(S, [
      [0.16, { ...f, hy: 85, hz: S[rfIx.hz] + (z - S[rfIx.hz]) * 0.55, hp: 0.03, hw: -0.12, sp: 0.16, sw: -0.12, ry: 9, rz: l - 62, rp: 0.7 }],
      [0.36, { hy: 84, hz: z - 1, hx: -1, hp: 0.10, hw: -0.28, hr: 0, sp: 0.24, sw: -0.16, sr: 0, rx: -18, ry: 5, rz: l - 44, rp: 0.2, rw: -0.4, rkx: -0.5 }],
      [0.48, { hz: z, rx: -19.5, ry: 1, rz: l - 41, rp: 0, rw: -0.55, rkx: -0.55, rky: 0.05, rkz: 0.85, lw: 0.06, lkx: 0.18, lky: 0.05, lkz: 1 }],
      [0.72, { hy: 87, hp: 0.11, sp: 0.23 }],
    ], S), h = rfIx.hz;
    X.G[0][h] = Math.min(v, 3 * (X.V[1][h] - X.V[0][h]) / 0.16); return X; // (he comes in at the speed he had)
  }
  // From his own stance back to the gait: first the right foot, then the left
  // Backwards the gait takes his feet over where they stand, so none of them has to slide to its place
  function rfHandOver(d) {
    const r = d.rf, S = r.S, s = d.tread; if (!s) return; r.sown = true;
    for (const [p, o] of [["l", 0], ["r", 12]]) { const w = S[rfIx[p + "w"]], q = rfV(rfRot(0, w, 0), ...rfBall); s[o] = S[rfIx[p + "x"]] - q[0], s[o + 1] = S[rfIx[p + "z"]] - q[2], s[o + 2] = w, s[o + 3] = -1, s[o + 8] = s[o + 9] = s[o + 10] = 0; }
  }
  function rfLeave(r, S, G) {
    const u = (a, b) => knStep(a, b, r.leave), t = u(0, 0.6), R = u(0, 0.32), L = u(0.28, 0.6);
    for (let i = 0; i < S.length; i++) { const c = rfCh[i], k = rfLeftLeg.includes(c) ? L : rfRightLeg.includes(c) ? R : t; S[i] = r.sown && /^[lr][xyzp]$/.test(c) ? G[i] : r.sown ? r.from[i] + (G[i] - r.from[i]) * t : 0; if (!r.sown) S[i] = r.from[i] + (G[i] - r.from[i]) * k; }
    if (!r.sown) for (const [p, k] of [["l", L], ["r", R]]) S[rfIx[p + "y"]] += 5 * Math.sin(Math.PI * k) * knClamp(Math.hypot(G[rfIx[p + "x"]] - r.from[rfIx[p + "x"]], G[rfIx[p + "z"]] - r.from[rfIx[p + "z"]]) / 12);
  }
  // Who sets off backwards lifts the foot that stands in front. The gait only knows men who set off forwards: it gets to see the feet the other way round
  { const off = knSetOff; knSetOff = function (d, v) { const s = d.tread; if (!d.rf || !s || s[gaAhead] >= 0) return off(d, v); s[1] = -s[1], s[13] = -s[13]; try { off(d, v); } finally { s[1] = -s[1], s[13] = -s[13]; } }; }
  var rfPost = function (d, name) {
    const r = d.rf; if (name === "stop") return r.post = rfStop(r.S, r.pace), r.at = 0, r.name = name, void 0; if (!r.home || name === "kneel") r.home = Float32Array.from(r.S);
    r.post = rfKeys(r.S, rfMoves[r.alt?.[name] || name], r.home), r.at = 0, r.name = name, (name === "down" || name === "up") && (r.hand = name, r.handAt = 0);
  };
  var rfShoot = (d) => { d.rf.kicked = (d.rf.gun === rfMG || d.rf.gun.heavy ? 0.8 : 1.35) * (d.rf.lies ? 0.5 : 1); }; // (a gun that lies jumps half as much)
  // ----- From the numbers to the bones -----
  var rfKneeOn = 9.9; // how high the joint of a knee is when its pad lies on the ground
  // How much he kneels on this knee, 0 to 1: his hips are low and the knee looks down
  var rfKneels = (S, p) => knClamp((62 - S[rfIx.hy]) / 8) * knClamp((-0.05 - S[rfIx[p + "ky"]]) / 0.1);
  // With hip and ankle where they are the knee can only go round on a circle. Its middle, its radius, the way down and the way across on it
  function rfKneeRing(a, b) { const v = rfAdd(b, a, -1), l = Math.max(1, rfLen(v)), u = v.map((q) => q / l), m = knClamp((l * l + knLeg1 * knLeg1 - knLeg2 * knLeg2) / (2 * l), 0, knLeg1), R = Math.sqrt(Math.max(0, knLeg1 * knLeg1 - m * m)), c = rfAdd(a, u, m), k = Math.sqrt(Math.max(1e-4, 1 - u[1] * u[1])), e = [u[1] * u[0] / k, (u[1] * u[1] - 1) / k, u[1] * u[2] / k]; return { c, R, k, e, f: rfX(u, e) }; }
  // The way the knee must look for its joint to be so high; it stays on the side it is on
  function rfKneeAt(a, b, high, pole) { const { c, R, k, e, f } = rfKneeRing(a, b), q = knClamp((c[1] - high) / Math.max(0.1, R * k), -1, 1), s = Math.sqrt(1 - q * q) * (rfDot(pole, f) < 0 ? -1 : 1); return [0, 1, 2].map((i) => e[i] * q + f[i] * s); }
  // By how much his hips are too high for that knee to touch the ground; and how much it is on its way there (1), or still up in the air (0): who shifts his feet or rises keeps his knee
  function rfKneeShort(S, i, p) {
    const I = rfIx, J = knJoint, R = rfHips(S[I.hp], S[I.hw], S[I.hr], S[I.hl]), h = rfAdd([S[I.hx], S[I.hy], S[I.hz]], rfV(R, J[i][0] - J[0][0], J[i][1] - J[0][1], J[i][2] - J[0][2])), T = rfAdd([S[I[p + "x"]], S[I[p + "y"]], S[I[p + "z"]]], rfV(rfTimes(rfRot(0, 0, S[I[p + "o"]]), rfRot(S[I[p + "p"]], S[I[p + "w"]], 0)), ...rfBall), -1);
    const low = (d) => { const g = rfKneeRing([h[0], h[1] - d, h[2]], T); return g.c[1] - g.R * g.k - rfKneeOn; }; const g = rfKneeRing(h, T), P = [S[I[p + "kx"]], S[I[p + "ky"]], S[I[p + "kz"]]], x = rfDot(P, g.e), y = rfDot(P, g.f), near = knClamp((27 - (g.c[1] - g.R * g.k * x / Math.max(1e-3, Math.hypot(x, y)))) / 9);
    if (low(0) <= 0 || !near) return [0, near]; let a = 0, b = 14; if (low(b) <= 0) for (let n = 0; n < 12; n++) { const m = (a + b) / 2; low(m) > 0 ? a = m : b = m; } return [b, near];
  }
  function rfSolve(d, F) {
    const r = d.rf, S = r.S, I = rfIx, J = knJoint, B = d.B, O = r.out, rfGun = r.gun; if (r.dead) return rfDeadSolve(d); rfBeltPole = r.crew ? [11, -6, -26] : [24, -6, -18]; // (arms that only hang bend backwards, not out to the side)
    // On his feet: hips, spine and feet as the gait gives them
    if (!r.post) {
      S[I.hx] = F[0], S[I.hy] = 94 + F[1], S[I.hz] = F[2], S[I.hp] = F[3], S[I.hw] = F[4], S[I.hr] = F[5], S[I.hl] = S[I.le] = 0, S[I.sp] = F[6], S[I.sw] = F[7], S[I.sr] = F[8];
      for (const [k, i, p] of [[1, 12, "l"], [-1, 17, "r"]]) { const yaw = F[i + 4] * 0.6 + F[4] * 0.4; { const q = rfAdd([F[i], F[i + 1], F[i + 2]], rfV(rfRot(F[i + 3], F[i + 4], 0), ...rfBall)); S[I[p + "x"]] = q[0], S[I[p + "y"]] = q[1], S[I[p + "z"]] = q[2]; } S[I[p + "p"]] = F[i + 3], S[I[p + "w"]] = F[i + 4], S[I[p + "kx"]] = Math.sin(yaw) + k * 0.10, S[I[p + "ky"]] = 0.05, S[I[p + "kz"]] = Math.cos(yaw), S[I[p + "e"]] = 0, S[I[p + "o"]] = 0; }
      { const a = r.H[6] * knStep(66, 80, S[I.hy]); if (a > 0.01) S[I.hw] -= 0.16 * a, S[I.sw] -= 0.26 * a, S[I.sp] += 0.08 * a; } // (who shoots as he goes turns his left shoulder to the front)
      if (r.from) rfLeave(r, S, Float32Array.from(S)), (r.leave += d.dt || 0) >= 0.6 && (r.from = null);
      r.sunk = 0; if (r.keep) rfKeep(r, S, d.dt || 0);
    } else {
      rfRead(r.post, r.at, S);
      if ((r.name === "rise" || r.name === "spring" || r.name === "riseBack" || r.name === "burst") && r.at >= r.post.end) r.post = null, r.home = null, r.from = Float32Array.from(S), r.leave = 0, r.sown = false;
      const t = (d.last || 0) + d.seed; S[I.sp] += 0.007 * Math.sin(t * 1.9), S[I.hx] += 0.35 * Math.sin(t * 0.83), S[I.sw] += 0.006 * Math.sin(t * 0.61); // (he breathes)
      // If the knee he kneels on cannot reach the ground, his hips come down till it does
      r.sunk = 0; for (const [k, i, p] of [[1, 11, "l"], [-1, 14, "r"]]) { const w = rfKneels(S, p), q = w > 0 ? rfKneeShort(S, i, p) : null; (r.kneels ??= {})[p] = q ? w * q[1] : 0; if (q) r.sunk += w * q[1] * q[0], S[I.hy] -= w * q[1] * q[0]; }
    }
    const flatOut = knClamp((S[I.hp] - 0.9) / 0.6); rfJolt(r, S, I, flatOut);
    knHung = false, knMemo = d.memo ??= new Float32Array(12), knFar_(d.dt > 0 ? d.dt * 12 : 0), knSwingE = d.dt > 0 ? 1 - Math.exp(-d.dt * 18) : 1;
    const K = r.kick, breath = (F[6] - (r.breath0 ?? F[6])) || 0, prone = knClamp((S[I.hp] - 0.9) / 0.6);
    // Trunk. The kick goes through it at a third
    const R0 = rfHips(S[I.hp], S[I.hw], S[I.hr], S[I.hl]), p0 = [S[I.hx], S[I.hy], S[I.hz] - 1.3 * K]; knPut(B, 0, R0, p0, J[0]);
    const sp = S[I.sp] - 0.022 * K, hollow = 0.085 * Math.max(0, 1 - Math.abs(sp) * 2.2) * (1 - prone);
    const R1 = rfTimes(R0, rfRot(sp * 0.45 - hollow, S[I.sw] * 0.42, S[I.sr] * 0.45)), p1 = knGo([0, 0, 0], p0, R0, J[1], J[0]); knPut(B, 1, R1, p1, J[1]);
    const R2 = rfTimes(R1, rfRot(sp * 0.55 + hollow, S[I.sw] * 0.58 - 0.02 * K, S[I.sr] * 0.55)), p2 = knGo([0, 0, 0], p1, R1, J[2], J[1]); knPut(B, 2, R2, p2, J[2]);
    const inChest = (q) => knGo([0, 0, 0], p2, R2, q, J[2]), p3 = rfAdd(inChest(J[3]), [0, 0, -0.3 * K]);
    // The gun: which way it looks (it goes a little with the chest while he moves), then where its butt sits
    const H = r.H, aim = H[6] * (1 - 0.8 * Math.min(1, r.jolt || 0)), yaw2 = Math.atan2(R2[6], R2[8]), dt = d.dt || 0; r.yaw += (yaw2 - r.yaw) * (dt ? 1 - Math.exp(-dt * 2.5) : 1);
    const sway = (1 - aim) * (1 - prone) * (yaw2 - r.yaw) * 0.6, t = (d.last || 0) + d.seed, Rg = rfRot(-H[4] - ((r.aimUp || 0) - 0.10 * (r.jolt || 0)) * aim - 0.030 * K + 0.0022 * Math.sin(t * 1.7), H[3] + sway + 0.007 * K + 0.0018 * Math.sin(t * 1.1), H[5]);
    const W = Float32Array.from([-Rg[0], -Rg[1], -Rg[2], Rg[6], Rg[7], Rg[8], Rg[3], Rg[4], Rg[5]]); // x to his right, y the barrel, z up
    const duck = r.jolt || 0, S0 = [J[8][0] + 0.9, J[8][1] + 1.6 + 1.8 * duck, J[8][2] + 1.6 + 1.0 * duck], pocket = [S0[0] + rfPocket[0], S0[1] + rfPocket[1] - rfLie[0] * prone, S0[2] + rfPocket[2] + (r.pad || 0) + rfLie[1] * prone];
    const kb = -1.0 * K * (1 - 0.9 * prone), back = [kb * W[3], kb * W[4], kb * W[5]]; let butt = rfAdd(inChest(rfAdd(pocket, [H[0], H[1], H[2]])), back), G = rfAdd(butt, rfV(W, ...rfGun.butt), -1), slide = [0, 0, 0];
    // The head. Free it looks where he is told; at the sight it leans over the stock till the right eye is behind it
    const Rn = rfRot(H[8] + 0.42 * duck, H[7] + S[I.nw], H[9] + 0.10 * duck * (r.side || 1)), Ra = rfTimes(rfBasisHead(W), rfRot(0.05, 0, 0.36)), q4 = (R) => rfV(R, rfEye[0] - J[4][0], rfEye[1] - J[4][1], rfEye[2] - J[4][2]), neck = rfLen([J[4][0] - J[3][0], J[4][1] - J[3][1], J[4][2] - J[3][2]]);
    const look = rfNorm([Rn[6], Rn[7], Rn[8]]), upN = rfNorm(rfAdd(rfNorm([R2[3], R2[4], R2[5]]), [Rn[3], Rn[4], Rn[5]], 0.9)); let N = rfAdd(p3, rfNorm(rfAdd(upN, look, 0.16)), neck), R4 = Rn;
    if (aim > 0.001) {
      const dir = [W[3], W[4], W[5]], o = rfAdd(rfAdd(G, rfV(W, 0, rfGun.butt[1], rfGun.sight)), q4(Ra), -1), v = rfAdd(o, p3, -1), along = rfDot(v, dir), side = rfAdd(v, dir, -along), far = rfLen(side), most = neck * 0.94;
      // What the neck cannot reach the shoulder gives: it lifts the butt and rolls inwards
      const give = Math.max(0, far - most); slide = far > 0 ? side.map((c) => -c / far * give) : slide; const s = side.map((c) => far > most ? c / far * most : c), z = Math.sqrt(Math.max(0, neck * neck - rfDot(s, s))), L = rfAdd(rfAdd(p3, s), dir, z);
      const e = aim * aim * (3 - 2 * aim); N = rfAdd(p3, rfNorm(rfAdd(rfMix(N, L, e), p3, -1)), neck), R4 = rfBlend(Rn, Ra, e); butt = rfAdd(butt, slide, e), G = rfAdd(G, slide, e), O.give = give * e;
    } else O.give = 0;
    const chin = rfNorm(rfAdd(N, p3, -1)), Rt = rfBlend(R2, R4, 0.5), R3 = rfBasis([0, 1, 0].map((_, i) => chin[i]), [Rt[6], Rt[7], Rt[8]]);
    knPut(B, 3, R3, p3, J[3]), knPut(B, 4, R4, N, J[4]), knPut(B, 25, R4, knGo([0, 0, 0], N, R4, J[25], J[4]), J[25]);
    // Pushed behind the right hip on its sling: the muzzle drops and swings back, both hands are free (r.lay 0 to 1, see rfTickMore)
    if (r.lay > 0.001) { const e = knSmooth(0, 1, r.lay), u = e < 0.5 ? e * 2 : e * 2 - 1, mid = rfTimes(R2, rfSlung.mid), X = e < 0.5 ? rfTurnTo(W, mid, u) : rfTurnTo(mid, rfTimes(R2, rfSlung.W), u), a = rfMix(G, inChest(rfSlung.by), e), b = rfMix(inChest(rfSlung.by), inChest(rfSlung.G), e); W.set(X), G = rfMix(a, b, e), butt = rfAdd(G, rfV(W, ...rfGun.butt)); } // (by way of straight down at his side, not across the breast)
    if (r.stow) W.set(rfTimes(R2, rfStowed.W)), G = inChest([rfStowed.G[0], rfStowed.G[1], rfStowPack[d.role] ?? rfStowed.G[2]]), butt = rfAdd(G, rfV(W, ...rfGun.butt)); // slung across the back: he needs both hands
    // No part of it goes into the ground
    { let e = 0; for (const q of rfGun.low) e = Math.max(e, 1.2 - (G[1] + rfV(W, ...q)[1])); e > 0 && (G[1] += e, butt[1] += e); }
    knPut(B, 21, W, G, J[21]); O.W = W, O.G = G; /* (the arms go round it) */
    // Right hand, always on its grip
    const place = (q) => rfAdd(G, rfV(W, ...q)), way = (q) => rfNorm(rfV(W, ...q)), arm = (k, sh, g, a, e, at, hold = 3) => {
      { const v = rfAdd(g, sh, -1), l = rfLen(v), more = l - rfReach; if (more > 0) sh = rfAdd(sh, v, Math.min(rfGive, more) / l); } // (the shoulder goes along when the arm is too short)
      const s = k > 0 ? knKs_[4] : knKs_[5], g_ = Float32Array.from(g), a_ = Float32Array.from(rfNorm(a)), e_ = Float32Array.from(rfNorm(rfAdd(e, a_, -rfDot(e, a_))));
      // An elbow lies on the grass, not in it: then it goes out to the side, just as far as it must. And it never flies: what it is told it reaches in a moment
      const S_ = Array.from(sh), v = rfAdd(g, S_, -1), l = Math.min(53, Math.max(16, rfLen(v))), n = rfNorm(v), c = (knArm1 * knArm1 - knArm2 * knArm2 + l * l) / (2 * l), h = Math.sqrt(Math.max(1, knArm1 * knArm1 - c * c)), q = rfAdd(at, S_, -1); let o = rfNorm(rfAdd(q, n, -rfDot(q, n)));
      const u0 = rfAdd([0, 1, 0], n, -n[1]), uL = rfLen(u0); if (uL > 0.05) { const u = rfNorm(u0), side = rfNorm(rfX(n, u)), s_ = side[0] * R2[0] + side[1] * R2[1] + side[2] * R2[2] > 0 ? k : -k, need = knClamp((5.0 - S_[1] - n[1] * c) / (h * uL), -1, 1), up = rfDot(o, u); if (up < need) o = rfAdd(u.map((x) => x * need), side, s_ * Math.sqrt(1 - need * need)); }
      const old = r.pole[k > 0 ? 0 : 1]; if (old && dt) { const w0 = rfV(R2, ...old), w = rfNorm(rfAdd(w0, n, -rfDot(w0, n))), z = rfX(n, w), t = Math.atan2(rfDot(o, z), rfDot(o, w)), y = knClamp(t * (1 - Math.exp(-dt * 16)), -rfSwing * dt, rfSwing * dt); o = rfAdd(w.map((x) => x * Math.cos(y)), z, Math.sin(y)); }
      r.pole[k > 0 ? 0 : 1] = rfTo(R2, o); for (let i = 0; i < 3; i++) at[i] = S_[i] + n[i] * c + o[i] * 40;
      return rfArm(d, k, Array.from(sh), Array.from(g_), a_, e_, R2, inChest([0, 124, 0]), Array.from(at), hold, dt);
    };
    const SRl = rfAdd(rfAdd(S0, rfTo(R2, slide), aim), rfTo(R2, back)), SR = inChest(SRl), eR = S[I.re] > 0.02 ? [S[I.rex], S[I.rey], S[I.rez]] : null, lies = knSmooth(0, 1, S[I.le]);
    let planted = 0; const elbow = (k, s, g) => { // lying, his elbows stand on the grass; else they hang beside him
      const l = k > 0 ? 8 : -20, m = rfMix(s, g, 0.5), low = [m[0] + l, -30, m[2] + (k > 0 ? 6 : 0)], free = rfAdd(m, rfV(R2, ...(k > 0 ? rfMix(rfElbowL(rfTo(R2, rfAdd(g, s, -1))), [30, 7, 0], r.leans || 0) : rfMix(rfElbows[1], rfElbows[2], H[10])))); const o = rfMix(free, low, prone); return Float32Array.from(k > 0 && planted ? rfMix(o, [m[0] + 24, m[1] - 3, m[2] - 9], planted) : o); // (a hand that carries him has its elbow outside, not under his chest)
    };
    const at_ = (q) => q === "fore" ? rfMix(rfGun.fore, rfGun.back, Math.max(H[11], prone)) : q === "foreWay" ? rfGun.foreWay || [0, 1, 0] : typeof q === "string" ? rfGun[q] : q, C = { r, B, R2, N, R4, O, place, way, inChest, at: at_, aR: way(rfGun.tilt), eR: way([0, 1, 0]) }; rfSecond(d, C);
    if (!r.handR) O.right = arm(-1, SR, place(rfGun.grip), C.aR, C.eR, elbow(-1, SR, G)); else rfRightArm(d, C, { arm, elbow, SR, SRl, G, prone });
    C.right = O.right;
    // Left hand: at the front grip, or on the way through its table
    let g, a, e, gun = 1; const spot = (k) => k[1] === 3 || k[1] > 4 ? rfSpot(k, C) : k[1] === 0 ? [place(at_(k[2])), way(at_(k[3])), way(at_(k[4]))] : k[1] === 1 ? [inChest(k[2]), rfNorm(rfV(R2, ...k[3])), rfNorm(rfV(R2, ...k[4]))] : [k[2], rfNorm(k[3]), rfNorm(k[4])];
    if (r.hand) {
      const T = rfHandTables[r.hand]; let i = 0; while (i < T.length - 2 && r.handAt >= T[i + 1][0]) i++;
      const u = knStep(T[i][0], T[i + 1][0], Math.min(r.handAt, T.at(-1)[0])), P = spot(T[i]), Q = spot(T[i + 1]), bow = Math.sin(Math.PI * u) * Math.min(1, rfLen(rfAdd(P[0], Q[0], -1)) / 40); g = rfAdd(rfMix(P[0], Q[0], u), rfV(R2, ...(T[i][1] === 9 ? [7, 0, 17] : [5, -2, 5])), bow), a = rfNorm(rfMix(P[1], Q[1], u)), e = rfNorm(rfMix(P[2], Q[2], u)), gun = T[i][1] === 0 && T[i + 1][1] === 0 && T[i][2] === T[i + 1][2] ? 1 : 0;
    } else [g, a, e] = spot([0, ...rfFore]);
    const reach = rfAdd(inChest([J[5][0] - 1, J[5][1] + 0.6, J[5][2] + 2.6]), rfNorm(rfAdd(g, inChest(J[5]), -1)), 2.2);
    if (r.hand) { const T = rfHandTables[r.hand]; let i = 0; while (i < T.length - 2 && r.handAt >= T[i + 1][0]) i++; const p = (k) => k[1] === 2 ? 1 : 0; planted = p(T[i]) + (p(T[i + 1]) - p(T[i])) * knStep(T[i][0], T[i + 1][0], r.handAt); }
    const pole = elbow(1, reach, g); let freeL = 0; if (r.hand) { const [P, Q, u] = rfRowAt(rfHandTables[r.hand], r.handAt); P[1] === Q[1] && P[2] === Q[2] || (freeL = 0.9 * Math.sin(Math.PI * u)); if (P[1] === 2 || P[1] === 4) freeL = Math.max(freeL, 0.7); }
    if (r.hand) { // the free hand goes with its forearm
      const T = rfHandTables[r.hand]; let i = 0; while (i < T.length - 2 && r.handAt >= T[i + 1][0]) i++;
      const free = (k) => k[1] === 1 || k[1] === 3 || k[1] === 7 ? 1 : 0, w = knSmooth(0, 0.4, free(T[i]) + (free(T[i + 1]) - free(T[i])) * knStep(T[i][0], T[i + 1][0], Math.min(r.handAt, T.at(-1)[0])));
      freeL = Math.max(freeL, w); if (w > 0) { const v = rfAdd(g, reach, -1), l = Math.min(53, rfLen(v)), n = rfNorm(v), c = (knArm1 * knArm1 - knArm2 * knArm2 + l * l) / (2 * l), h = Math.sqrt(Math.max(1, knArm1 * knArm1 - c * c)), q = rfAdd(pole, reach, -1), o = rfNorm(rfAdd(q, n, -rfDot(q, n))), E = rfAdd(rfAdd(reach, n, c), o, h), F = rfNorm(rfAdd(g, E, -1)), t = Math.acos(knClamp(rfDot(F, e), -1, 1)); if (t > rfWrist) { const k = w * (1 - rfWrist / t); e = rfNorm(rfMix(e, F, k)); } const m = rfAdd(a, e, -rfDot(a, e)); a = rfNorm(rfLen(m) > 0.2 ? rfMix(a, rfNorm(m), w) : a); }
    }
    // His left forearm lies on the ground and carries him (le): the elbow at lex, lez, the fist before it, turned out by ley. It stays there while he goes on over it
    if (lies > 0) { const w = [Math.sin(S[I.ley]), 0, Math.cos(S[I.ley])], E = [S[I.lex], 5.2, S[I.lez]], H_ = rfAdd(rfAdd(E, w, knArm2), [0, -0.4, 0]); g = rfAdd(rfMix(g, H_, lies), [0.6, 0, 0.8], 5 * Math.sin(Math.PI * lies)); a = rfNorm(rfMix(a, [0.25, 1, 0], lies)), e = rfNorm(rfMix(e, w, lies)); for (let i = 0; i < 3; i++) pole[i] += (E[i] - pole[i]) * lies; gun = lies > 0.05 ? 0 : gun, freeL = Math.max(freeL, 0.6 * lies); }
    O.want = g, O.gun = gun, O.left = arm(1, reach, g, a, e, pole, 1 - knClamp(freeL * 1.0)), C.aL = a, C.eL = e, r.crew && !r.crewGun && (C.aL = rfArmLast.a, C.eL = rfArmLast.e), C.left = O.left, r.C = C;
    // The magazine: in the gun, in the fist, or away. Origin: the middle of the fist that holds it
    if (r.mag === "none") B.set(rfHidden, 23 * 12), B[23 * 12 + 7] = -500; else if (r.mag === "gun") knPut(B, 23, W, place(rfGun.mag), J[23]); else { const M = rfBasis(e, a); knPut(B, 23, M, O.left, J[23]); }
    rfPlaceItems(d, C);
    // Legs
    for (const [k, i, p] of [[1, 11, "l"], [-1, 14, "r"]]) {
      let Rf; const s = knKs_[4], T = knKs_[5]; s.set(knGo([0, 0, 0], p0, R0, J[i], J[0])), Rf = rfTimes(rfRot(0, 0, S[I[p + "o"]]), rfRot(S[I[p + "p"]], S[I[p + "w"]], 0)); T.set(rfAdd([S[I[p + "x"]], S[I[p + "y"]], S[I[p + "z"]]], rfV(Rf, ...rfBall), -1));
      const kn = i + 1, s_ = s.slice(), T_ = T.slice(), bend = (x, y, z) => { s.set(s_), T.set(T_), knChain(B, i, s, T, knLeg1, knLeg2, x, y, z, 1, J, knManBind); return B[kn * 12 + 4] * J[kn][0] + B[kn * 12 + 5] * J[kn][1] + B[kn * 12 + 6] * J[kn][2] + B[kn * 12 + 7]; };
      // No knee goes under the ground, and the knee he kneels on (it looks down) lies on it, not a hand's breadth above
      const y0 = bend(S[I[p + "kx"]], S[I[p + "ky"]], S[I[p + "kz"]]); if (r.post) { const want = y0 < 6.2 ? 6.2 : y0 + (Math.min(y0, rfKneeOn) - y0) * r.kneels[p]; if (Math.abs(want - y0) > 0.02) bend(...rfKneeAt(s_, T_, want, [S[I[p + "kx"]], S[I[p + "ky"]], S[I[p + "kz"]]])); }
       knPut(B, i + 2, Rf, T, J[i + 2]);
    }
    rfSheathed(d);
    for (const i of [19, 20]) knPut(B, i, R2, inChest(J[i]), J[i]);
    B.set(rfHidden, 24 * 12), B[24 * 12 + 7] = -500;
    if (r.litter) knPut(B, 24, rfRot(0, 0, 0), [0, 0, 0], [0, 0, 0]);
    if (r.set) knPut(B, 24, r.set === "strap" ? R2 : (() => { const y = rfNorm(a), z = rfNorm(rfAdd(e, y, -rfDot(e, y))), x = rfX(y, z); return Float32Array.from([...x, ...y, ...z]); })(), r.set === "strap" ? inChest(rfClip) : O.left, rfClip); // (made where it hangs, so its cord may belong to both)
    if (rfGun.pod) { // the legs swing down as he lies, till they stand on the grass
      const P = place(rfGun.pod), down = knSmooth(0.80, 1, prone) * ((r.name === "down" || r.name === "drop" || r.name === "dive") ? knSmooth(0.65, 1, r.at / r.post.end) : r.name === "up" ? knSmooth(0.35, 0.05, r.at) : 0), most = Math.acos(knClamp((P[1] - 0.6) / rfGun.leg, 0, 1)), q = r.legs > 0.01 ? knMix(Math.PI / 2 - 0.04, Math.acos(knClamp((P[1] - r.legsOn - 0.2) / rfGun.leg, 0.3, 1)), r.legs) /* (they stand on what is before him: 04zw8-rest.js) */ : (Math.PI / 2 - 0.04) * (1 - down) + Math.min(most, 0.9) * down;
      const z = rfAdd([W[6] * Math.cos(q), W[7] * Math.cos(q), W[8] * Math.cos(q)], [W[3], W[4], W[5]], -Math.sin(q)); knPut(B, 24, rfBasis(rfX(z, [W[0], W[1], W[2]]), z), P, J[24]);
    }
    O.W = W, O.G = G, O.butt = place(rfGun.butt), O.pocket = inChest(rfAdd(SRl, [rfPocket[0], rfPocket[1] - rfLie[0] * prone, rfPocket[2] + (r.pad || 0) + rfLie[1] * prone])), O.hips = p0, O.muzzle = place(rfGun.muzzle), O.dir = [W[3], W[4], W[5]];
  }
  // The head that looks along the barrel, upright over it
  function rfBasisHead(W) { const z = [W[3], W[4], W[5]], y = [W[6], W[7], W[8]], x = rfX(y, z); return Float32Array.from([...x, ...y, ...z]); }
  function rfBlend(A, B, t) { if (t < 0.001) return A; if (t > 0.999) return B; const M = A.map((v, i) => v + (B[i] - v) * t), z = rfNorm([M[6], M[7], M[8]]), y = rfNorm(rfAdd([M[3], M[4], M[5]], z, -rfDot([M[3], M[4], M[5]], z))), x = rfX(y, z); return Float32Array.from([...x, ...y, ...z]); }

  // ----- The grey man (the guns are in 04zq3-guns.js) -----
  // A rifleman lifts both arms before him and folds in the hips, so what lies over a joint must follow it by the same share as what lies
  // under it: sleeve head and shirt by one rule at the shoulder, hem and trouser by one rule at the hip. The medieval kit has two, hidden under plates.
  var rfSkin = { a: -4, b: 11, lo: 130, hi: 141, hem: [101, 84], mid: 7 };
  function rfDress(build) {
    const arm = knArmBone, coat = knCoatBone, skirt = knSkirtBone, q = rfSkin, share = (x, y) => knSmooth(q.a, q.b, (Math.abs(x) - 17.4) * 0.75 - (y - 142.4) * 0.66);
    knArmBone = (k) => { const old = arm(k); return (x, y, z) => { const b = old(x, y, z); return b[0] === 2 ? [2, b[1], share(x, y)] : b; }; };
    knCoatBone = (x, y) => { const w = y > q.lo && y < 153 ? share(x, y) * knSmooth(q.lo, q.hi, y) * knSmooth(8, 13, Math.abs(x)) : 0; return w > 0.01 ? [2, x > 0 ? 5 : 8, w] : knTorsoBone(x, y); };
    knSkirtBone = (x, y, z) => y > q.hem[0] ? knCoatBone(x, y) : [0, x > 0 ? 11 : 14, knSmooth(q.hem[0], q.hem[1], y) * knSmooth(0, q.mid, Math.abs(x))];
    try { build(); } finally { knArmBone = arm, knCoatBone = coat, knSkirtBone = skirt; }
  }
  // The seat of his trousers, over the tail of the shirt: it bends with both thighs, so a raised knee takes its half of the cloth along
  function knRumpRf(p, off) {
    p.on((x, y) => y > 99 ? knTorsoBone(x, y) : [0, x > 0 ? 11 : 14, knSmooth(rfSkin.hem[0], rfSkin.hem[1], y) * knSmooth(0, rfSkin.mid, Math.abs(x))]);
    p.loft([82, 85, 88, 92, 96, 100, 104].map((y) => { const w = knWaist(y, [0, 0, 0, 0]), o = off - 3.2 * knSmooth(90, 82, y); return [y, w[0] + o, w[1] + o, w[2] + o, w[3]]; }), { seg: 18, cap: "b" });
  }
  function rfGreyBody(p) { rfDress(() => rfGrey1(p)); }
  function rfGrey1(p) {
    const c = 0xb4b6b8, d = 0x9a9da0; p.use("wool", d), xe.forEach((k) => knLimb(p, k, true, 0, 1.62, (t) => 0.7 + 0.5 * knSmooth(0.1, 0.4, t), { seg: 12, step: 0.1, folds: 0.2, seed: k })), p.use("wool", c), knSleeves(p, "wool", c, 0, 0.7, { to: 1.94, folds: 0.25, bag: 0.2 }), p.use("wool", c), p.use("wool", d), knRumpRf(p, 1.5), p.use("wool", c), knCoat(p, { hem: 97, off: 0.7, flare: 0, folds: 0.3, blouse: 0.3, seed: 1 }), knFeet(p, d, { high: 1.5, mat: "wool" }), knHands(p, { skin: 0xa3a6a8, open: 0 });
  }
  {
    const rig = knRig; knRig = function (actor, c, seed) {
      if (!(c.faction === "vale" && c.kind === "militia")) return rig(actor, c, seed);
      const d = rig(actor, c, seed); d.style = "rifle", d.rf = rfNew(), d.mainItem = 0, d.offItem = 0, d.cape = 0, d.pack = false, d.flag = 0, d.slung = 0, d.big = 1, d.wide = 1;
      d.pieces = [["face/grey", (p) => knFace(p, { skin: 0xa3a6a8, hair: 0, beard: 0, style: 9 }), 2], ["body/grey", rfGreyBody, 1], ["arm/rifle", rfRifle, 0]].map(([key, build, body]) => { let piece = knPieces.get(key); piece || knPieces.set(key, piece = { key, build, body }); piece.worn = (piece.worn || 0) + 1; return { piece, shot: false, hand: key[0] === "a" }; });
      return l0.set(actor, d), d;
    };
  }

  // ----- A plan: what he does, one thing after another -----
  // [seconds, what, value]. go: speed in tiles a second. hold, post (kneel rise down up), fire, mag, war: 1 the fighting stance
  // go below 0: backwards. turn [angle, seconds]: he turns about, on the spot or while he goes. P.x P.z P.yaw: his place in the world, in his own cm
  function rfPlayer(d, plan) {
    const P = { d, plan, i: 0, t: 0, v: 0, want: 0, war: 0, dist: 0, x: 0, z: 0, yaw: 0, log: [], fx: [], end: plan[plan.length - 1][0] }, r = d.rf, f = { attack: null, locomotion: 0, hit: 0, guard: 0, aimYaw: 0, climbing: false }, k = d.cm * d.big * d.wide;
    P.k = k, P.world = (q) => { const s = Math.sin(P.yaw), c = Math.cos(P.yaw); return [P.x + q[0] * c + q[2] * s, q[1], P.z - q[0] * s + q[2] * c]; }, P.man = (w) => { const s = Math.sin(P.yaw), c = Math.cos(P.yaw), x = w[0] - P.x, z = w[2] - P.z; return [x * c - z * s, w[1], x * s + z * c]; };
    const ahead = (cm) => { P.x += Math.sin(P.yaw) * cm, P.z += Math.cos(P.yaw) * cm; };
    // His place comes after his hips
    const rebase = (dz) => { const X = r.post, i = ["hz", "lz", "rz", "lez"].map((c) => rfIx[c]); for (const c of i) { r.S[c] -= dz; for (const v of new Set(X.V)) v[c] -= dz; } ahead(dz * 1); for (const B of [d.B, r.B0, r.B1]) if (B) for (let n = 0; n < 26; n++) B[n * 12 + 11] -= dz; for (const n of ["G", "butt", "pocket", "want", "left", "right", "muzzle", "hips"]) r.out[n] && (r.out[n][2] -= dz); };
    const DO = {
      stop: () => { r.stops = "stop"; }, leap: (x) => { r.stops = x; }, goal: (x) => { P.goal = x; }, go: (x) => { P.want = x; if (x && r.post && r.at >= r.post.end && r.S[rfIx.hy] > 78) r.post = null, r.home = null, r.from = Float32Array.from(r.pure || r.S), r.leave = 0, r.name = "", r.sown = false, x < 0 && rfHandOver(d); }, war: (x) => { P.war = x; }, hold: (x) => { r.hold = x; }, look: (x) => { r.glance = x; }, hand: (x) => { r.hand = x, r.handAt = 0; }, right: (x) => { r.handR = x, r.handRAt = 0; }, post: (x) => { r.pace = 0, rfPost(d, x); }, mag: () => { r.hand = r.gun.load || "mag", r.handAt = 0; },
      fire: () => { if (r.item === "pistol" && d.role === "grenadier") r.pushed2 = 2.2, r.events.push("forty"), P.fx.push({ t: P.t + 1.5, kind: "burst", at: P.world([40, 3, P.throwTo || 1500]) }); else if (r.item === "pistol") r.pushed2 = 1.4, r.events.push("pistol"); else rfShoot(d), r.events.push(d.role === "marksman" ? "dmr" : "fire"); },
      launch: () => { r.pushed2 = 2.6, r.jolted = Math.max(r.jolted || 0, 0.6), r.events.push("launch"), P.fx.push({ t: P.t, kind: "launch", at: P.world(rfAdd(r.out.G2 || r.tube.last[1], rfV(r.tube.last[0], ...rfTubeGun.muzzle))), dir: P.yaw }), r.shotTube = 1; },
      jolt: (x) => { r.side = x < 0 ? -1 : 1, r.jolted = Math.abs(x) * 1.45; }, snap: () => { r.events.push("snap"); }, up: (x) => { r.aimUp = x; }, low: (x) => { r.lowTo = x; }, sink: () => {},
      turn: ([a, secs]) => { P.turning = { from: P.yaw, to: P.yaw + a, t: 0, secs }, r.keep = { P, l: null, r: null, on: 1 }; },
      die: (x) => { P.want = 0, r.stops = false, rfDie(d, x, r.B0, r.dt0 || 1 / 60, P.v / k, P.walls?.()), P.v = 0; },
      end: () => {},
    };
    P.tick = (dt) => {
      P.t += dt; r.events.length = 0; r.B0 = r.B1, r.B1 = Float32Array.from(d.B), r.dt0 = dt;
      while (P.i < plan.length && plan[P.i][0] <= P.t) { const [, what, x] = plan[P.i++]; if (r.dead) continue; DO[what](x); /^(go|war|low|fire|stop|leap|goal|look|turn|jolt|snap|launch|die|up|end)$/.test(what) || r.events.push(what + " " + x); }
      // He stops, slides or leaps on the step in which the left foot comes down before him
      { const l = r.S[rfIx.lz], down = l < r.wasL && l > 24; r.wasL = l; if (r.stops && down) { const how = r.stops; r.stops = false, r.pace = P.v / k, P.v = P.want = 0; if (how !== "stop") { r.lowTo = 0; const g = P.goal; r.reach = g ? (g[0] - P.x) * Math.sin(P.yaw) + (g[1] - P.z) * Math.cos(P.yaw) : null, P.goal = null; } rfPost(d, how), r.events.push("step"), how !== "stop" && (r.hold = how === "dive" ? "dive" : "hug", r.rate = 14, r.events.push("post " + how)); } }
      P.v += (P.want - P.v) * (1 - Math.exp(-dt * 7)), Math.abs(P.want - P.v) < 0.03 && (P.v = P.want); const go = P.v * dt; P.dist += Math.abs(go), f.locomotion = Math.abs(P.v) > 0.05 ? 1 : 0;
      if (P.turning) { const T = P.turning; T.t += dt; P.yaw = T.from + (T.to - T.from) * knStep(0, T.secs, T.t); if (T.t > T.secs + 0.5) P.turning = null, r.keep = null; }
      // When he has stopped, his place is where his hips are. (Who is dead stays where he fell: his posture never changes again, and he crawled on for ever)
      if (r.dead) ; else if (r.name === "stop" && r.post && r.at >= r.post.end) { r.pure && r.S.set(r.pure); /* (his posture without the ducking, or he would duck twice) */ rebase(r.S[rfIx.hz]); r.post = rfTable([[0, Float32Array.from(r.S)], [1, Float32Array.from(r.S)]]), r.name = "stance", r.at = 0; }
      else if (r.comes != null && r.post && r.at >= r.post.end) { r.pure && r.S.set(r.pure), r.rate = 9; rebase(r.S[rfIx.hz] - r.comes); const now = Float32Array.from(r.S); r.post = rfTable([[0, now], [r.name === "creep" ? 0.34 : 0.01, now]]), r.at = r.name === "creep" ? 0 : 0.01, r.comes = null, r.home = rfHome, (r.name === "dive" || r.name === "drop" || r.name === "creep" || r.name === "lie") && (r.name = "down"); } // (the bones too: a man who stands is not worked out in every frame)
      else if (r.name === "down" && r.post && r.at >= r.post.end && r.S[rfIx.le] > 0.5) rfPost(d, "lie"); // (the last pull of a crawl: he lies, and the left hand goes back to the gun)
      const s = d.slip ??= { x: 0, z: 0, a: 0 }; s.z += go / k; ahead(go / k); if (d.tread && go && d.tread[gaAhead] * go < 0) d.tread[gaWay] = 0, d.tread[gaAhead] = Math.sign(go); /* (an exact half turn never starts by itself) */ rfTick(d, dt);
      if (r.dead || r.nade || r.tube && r.tube.u < 1 && r.tube.to || r.jolt > 0.01 || r.jolted > 0.01 || r.push2 > 0.01 || r.handR || P.turning || r.post && r.at < r.post.end || r.from || r.stops || r.hand || r.kick > 0.01 || r.kicked > 0.01) d.beat = 1; // (who changes his posture is worked out in every frame, not in every second one)
      knMove(d, Math.abs(P.v) > 0.05 ? "walk" : P.war ? "attack" : "idle", 20 + P.t, P.dist, 0, false, false, 0, f), f.landed && !r.dead && r.events.push("step"); rfThings(d, P, dt); for (const e of r.events) P.log.push([P.t, e]);
      return P;
    };
    return P;
  }
  // Everyone walks, runs and stops alike; what each does after that is his own
  var rfGo = [[0, "go", 1.2], [0, "hold", "low"], [3.0, "hold", "port"], [3.1, "go", 2.5], [5.5, "go", 1.75], [5.95, "stop"]], rfOn = [[25.7, "go", 1.2], [28, "end"]], rfShots = (...t) => t.map((x) => [x, "fire"]);
  var rfBurst = (t, n) => Array.from({ length: n }, (_, i) => [t + i * 0.1, "fire"]);
  var rfPlans = {
    // Stands and shoots, kneels, changes the magazine, lies down
    rifle: [...rfGo, [6.55, "hold", "aim"], ...rfShots(7.8, 8.3, 8.75), [9.2, "hold", "low"], [9.3, "post", "kneel"], [9.9, "hold", "aim"], ...rfShots(11.0, 11.4, 11.8), [12.4, "hold", "work"], [12.5, "mag"], [15.45, "hold", "aim"], ...rfShots(16.4, 16.8), [17.4, "hold", "crawl"], [17.5, "post", "down"], [18.8, "hold", "aim"], ...rfShots(20.4, 20.9, 21.4), [22.3, "hold", "crawl"], [22.4, "post", "up"], [23.6, "hold", "low"], [24.0, "post", "rise"], ...rfOn],
    // Kneels at once and stays there: keeps the others covered while they move, changes his magazine when they lie
    cover: [...rfGo, [6.8, "hold", "low"], [7.1, "post", "kneel"], [7.9, "hold", "aim"], ...rfShots(9.4, 9.9, 10.5, 12.9, 13.4, 14.0, 14.6), [15.6, "hold", "low"], [15.7, "look", 0.6], [17.0, "look", 0], [17.3, "hold", "aim"], ...rfShots(18.2, 18.7, 19.3), [19.9, "hold", "work"], [20.0, "mag"], [22.95, "hold", "aim"], [23.8, "hold", "low"], [24.0, "post", "rise"], ...rfOn],
    // Down behind his gun as soon as he can; long bursts while the others change their magazines
    gunner: [...rfGo.map((r) => r[2] === "port" ? [r[0], "hold", "carry"] : r), [6.8, "hold", "low"], [7.1, "post", "kneel"], [8.05, "hold", "crawl"], [8.15, "post", "down"], [9.5, "hold", "aim"], ...rfBurst(10.6, 5), ...rfBurst(12.7, 7), ...rfBurst(14.3, 5), ...rfBurst(17.6, 8), ...rfBurst(19.4, 5), [22.2, "hold", "crawl"], [22.3, "post", "up"], [23.6, "hold", "low"], [24.1, "post", "rise"], ...rfOn],
    // Kneels, takes the handset and speaks; shoots only at the end
    radio: [...rfGo, [6.6, "hold", "low"], [7.2, "post", "kneel"], [8.5, "hand", "call"], [9.5, "look", -0.25], [12.0, "look", 0.2], [15.0, "look", 0], [15.9, "hand", "hang"], [17.3, "hold", "aim"], ...rfShots(18.9, 19.5, 21.2), [22.6, "hold", "low"], [23.9, "post", "rise"], ...rfOn],
    // Fist up, looks round, kneels, looks again, sends them on
    leader: [...rfGo, [6.4, "hold", "low"], [6.55, "hand", "halt"], [7.0, "look", 0.55], [8.0, "look", -0.45], [9.1, "look", 0], [9.4, "post", "kneel"], [10.8, "look", 0.5], [12.3, "look", -0.3], [13.4, "look", 0], [13.5, "hold", "aim"], ...rfShots(14.8, 15.4), [16.2, "hold", "low"], [16.6, "hand", "ahead"], [16.6, "look", 0.3], [19.0, "look", -0.4], [21.0, "look", 0], [22.9, "post", "rise"], [24.1, "hand", "ahead"], ...rfOn],
  };
  var rfPlan = rfPlans.rifle;
