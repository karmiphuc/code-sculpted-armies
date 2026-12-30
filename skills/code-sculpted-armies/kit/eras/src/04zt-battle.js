  // ===== Eras: under fire =====
  // What a soldier does when it gets hot : ducks, throws himself down, slides behind cover, goes back shooting, throws a
  // grenade, takes another weapon, and dies. Movements are keys as in 04zr-rifle.js; a death is reckoned (see "Deaths" below).
  Object.assign(rfHolds, {
    hug: { b: [-5.3, -7.8, 17.7], a: [0.91, 0.50, -0.31], aim: 0, look: [0, 0.10, 0], out: 1.3, slide: 1 }, // behind cover: the gun upright before the chest
    dive: { b: [-2, -4, 17], a: [0.72, 0.12, 0], aim: 0, look: [0, -0.35, 0], out: 1.2, slide: 0 }, // through the air: the gun across before him
    flat: { b: [2, -4, 7], a: [0.10, 0.02, 0.35], aim: 0, look: [0.25, 0.42, 0.12], out: 0.8, slide: 1 }, // face in the grass
    one: { b: [-10.6, -58.3, 13.7], a: [0.69, 0.74, -0.31], aim: 0, look: [0, 0.02, 0], out: 1.0, slide: 0 },
    one2: { b: [-22.7, -41.2, 17.1], a: [0.53, 0.50, -0.44], aim: 0, look: [0, 0.02, 0], out: 1.0, slide: 0 }, // in the left hand alone, across the belly
    dash: { b: [0.5, -23.3, 8.9], a: [0.92, -0.02, -0.26], aim: 0, look: [0, 0.02, 0], out: 1.10, slide: 0 }, // running for his life: low across the chest
    hang: { b: [9, -38, 5.5], a: [0.42, -1.24, 0.15], aim: 0, look: [0, 0.0, 0], out: 1.0, slide: 0 }, // on its sling, nose down before the left hip
  });
  // ----- The body -----
  var rfHid = { hx: -1, hy: 37, hz: -26, hp: 0.46, hw: -0.30, hr: 0, sp: 0.60, sw: -0.06, sr: 0, ly: 1, lz: 22, lp: 0, lw: 0.06, lkx: 0.28, lky: 0.05, lkz: 1, lo: 0, rx: -14, ry: 7.4, rz: -45, rp: 1.02, rw: -0.12, rkx: -0.45, rky: -0.5, rkz: 1, ro: 0 };
  var rfFront = { hx: -1, hy: 87, hz: 0, hp: 0.11, hw: -0.28, hr: 0, sp: 0.23, sw: -0.16, sr: 0, lx: 7, ly: 1, lz: 19, lp: 0, lw: 0.06, lkx: 0.18, lky: 0.05, lkz: 1, rx: -19.5, ry: 1, rz: -22, rp: 0, rw: -0.55, rkx: -0.55, rky: 0.05, rkz: 0.85 }; // how he stands after the stop
  var rfHome = Float32Array.from(rfCh, (c) => rfFront[c] || 0);
  // A leg told by its joints, in degrees, and not by where the foot goes: flex the thigh forward, out to the side, turn round its own length, knee, sole (0: square to the shin, more: toes away).
  // Who told it by feet and knees got thighs bent 120 degrees backwards. side: "l" or "r"; b: the numbers of his hips
  function rfLimb(side, b, [flex, out, turn, knee, sole = 0]) {
    const J = knJoint, k = side === "l" ? 1 : -1, i = k > 0 ? 11 : 14, D = Math.PI / 180, X1 = (a) => rfRot(a * D, 0, 0), Y1 = (a) => rfRot(0, a * D, 0), Z1 = (a) => rfRot(0, 0, a * D), R = rfHips(b.hp || 0, b.hw || 0, b.hr || 0, b.hl || 0), d = (p, q) => rfAdd(J[p], J[q], -1);
    const T = rfTimes(R, rfTimes(X1(-flex), rfTimes(Z1(k * out), Y1(-k * turn)))), S = rfTimes(T, X1(knee)), F = rfTimes(S, X1(sole)), H = rfAdd([b.hx || 0, b.hy, b.hz || 0], rfV(R, ...d(i, 0))), K = rfAdd(H, rfV(T, ...d(i + 1, i))), A = rfAdd(K, rfV(S, ...d(i + 2, i + 1))), q = rfAdd(A, rfV(F, ...rfBall)), m = rfNorm(rfAdd(K, rfMix(H, A, 0.5), -1));
    const x = rfV(F, 1, 0, 0), y = rfV(F, 0, 1, 0), z = rfV(F, 0, 0, 1), o = { x: q[0], y: q[1], z: q[2], w: Math.asin(knClamp(-x[2], -1, 1)), p: Math.atan2(y[2], z[2]), o: Math.atan2(x[1], x[0]), kx: m[0], ky: m[1], kz: m[2] };
    const out_ = {}; for (const c in o) out_[side + c] = o[c]; Object.defineProperty(out_, "at", { value: { H, K, A, ball: q, heel: rfAdd(A, rfV(F, 0, -8, -6)) } }); return out_;
  }
  // The whole man below the belt: his hips, and both legs by their joints. z: where his hips are
  function rfBelow(b, l, r) { const q = { hx: 0, hr: 0, hw: 0, hl: 0, ...b }; return { ...q, ...rfLimb("l", q, l), ...rfLimb("r", q, r) }; }
  var rfLimbs = (o) => Object.fromEntries(Object.entries(o).filter(([c]) => /^[lr]/.test(c)));
  // Lying: legs a little apart, together, or one thigh drawn up beside him; knees and toes on the ground
  var rfLainHow = "down"; // how the man whose movement is just worked out lies: each has a way of his own (r.alt). All who dived lay with their legs wide, and seen from above a field was full of starfish
  var rfLainLeg = { down: [[7, 17, 19, 5, 49], [7, 14, 16, 5, 49]], downClose: [[7, 9, 10, 5, 50], [7, 9, 10, 5, 50]], downDrawn: [[7, 18, 18, 5, 49], [84, 55, -4, 85, 20]] };
  var rfLainAt = (z, how = "down") => ({ ...rfBelow({ hx: 1, hy: how === "downDrawn" ? 15.5 : 13.8, hz: z, hp: 1.55, hw: -0.12, hl: how === "downDrawn" ? -0.30 : 0 }, ...rfLainLeg[how]), sp: rfLie[2], sw: how === "downDrawn" ? 0.14 : -0.16, sr: how === "downDrawn" ? 0.04 : 0 });
  // On his left hip and forearm, his breast to the right. The upper leg stands on its foot: gathered, then it pushes and the hip comes up, then it is nearly straight
  var rfSided = [[17.5, 1.30, [81, 39, -25, 132, -25], [-13, -5, 24, 15, 35], -0.45, 0], [25, 1.22, [55, 30, -34, 101, -18], [-4, -5, 14, 31, 39], -0.45, 0], [19, 1.32, [37, 21, -32, 69, -9], [-11, -3, 18, 16, 38], -0.60, 0.15]];
  var rfSidedAt = (n, z) => { const [hy, hp, r, l, sp, sr] = rfSided[n]; return { ...rfBelow({ hy, hz: z, hp, hl: -0.95 }, l, r), sp, sw: -0.10, sr }; };
  var rfOnArm = (z, le = 1) => ({ le, lex: 22, ley: 0.12, lez: z }); // his left forearm on the ground, the elbow at z
  var rfComes = {}; // movements that take him along: where his hips are to be when they are over (hz)
  var rfLeans = (hy) => [[0.16, { hy: hy + 1, hz: -23, hp: 0.26, sp: 0.36 }], [0.44, { ...rfHid, lx: 11, hy, hz: -13, hp: 0.14, hw: -0.40, sp: 0.22, sw: -0.10 }]];
  // He sees the place he throws himself at (goal in his plan): a little faster or slower and he lands on it. secs: how long he glides, more: what his place moves besides
  var rfAimedAt = null, rfLands = (v, secs, more) => rfAimedAt == null ? v : knClamp((rfAimedAt - more) / secs, 0.5 * v, 1.15 * v);
  // Between two poses a leg goes through its joints, not through the air: the angles are mixed, by way of the middle
  function rfCreep(S, up) {
    const h = S[rfIx.hz], A = [98, 49, 12, 95, 20], M = [42, 44, -14, 63, 26], B = [1, 21, 5, 15, 35], mix = (u) => A.map((v, i) => u < 0.5 ? knMix(v, M[i], u * 2) : knMix(M[i], B[i], u * 2 - 1)), roll = up === "r" ? -0.30 : 0.30; rfComes.creep = h;
    const on = S[rfIx.le] > 0.5 ? 1 : 0, arm = (u) => up === "l" ? { le: Math.max(on, Math.min(1, u * 4)), lex: 21, ley: -0.15, lez: h + 66 } : { le: u >= 1 ? 1 : 0.72, lex: 21, ley: -0.15, lez: h + 24 + 84 * knStep(0.1, 1, u) }; // the arm across from the thigh that comes up goes forward with it, and carries in the next pull
    return [[0.02, { ...arm(0), le: on }], ...[0.20, 0.38, 0.56, 0.74, 0.92].map((t, n) => { const u = [0.2, 0.42, 0.65, 0.88, 1][n], push = mix(Math.min(1, u / 0.72)), draw = mix(1 - Math.max(0, (u - 0.28) / 0.72)), b = { hy: 21 + 1.5 * Math.sin(Math.PI * u), hz: h + 42 * u, hp: 1.45, hl: roll * (2 * u - 1), hw: 0 }; return [t, { ...(up === "r" ? rfBelow(b, push, draw) : rfBelow(b, draw, push)), ...arm(u), sp: -0.16, sw: -roll * (2 * u - 1) * 0.9 - 0.10, sr: 0 }]; })];
  }
  // From the knee to the belly and back, the legs by their joints (the tables of 04zr-rifle.js told them by feet: thighs spread like a frog's, and one bent up further than any goes). He kicks the front leg out behind him while his trunk is still half up
  var rfRow = (b, l, r) => { const q = { hx: 0, hw: 0, hr: 0, hl: 0, ...b }; return { ...q, ...(l ? rfLimb("l", q, l) : {}), ...(r ? rfLimb("r", q, r) : {}) }; };
  var rfGoesDown = [
    [0.26, { hy: 47, hz: -6, hp: 0.66, hw: -0.10, sp: 0.42, sw: -0.05 }],
    [0.44, { ...rfRow({ hy: 47, hz: 2, hp: 0.95 }, [104, 22, 5, 122, 10]), sp: 0.36, sw: 0 }],
    [0.60, { ...rfRow({ hy: 46, hz: 7, hp: 1.12 }, [66, 24, 0, 108, 25]), sp: 0.20 }],
    [0.76, { ...rfRow({ hy: 41, hz: 11, hp: 1.30 }, [28, 18, 5, 62, 35], [32, 8, 0, 72, 25]), sp: 0.04 }],
    [0.92, { ...rfRow({ hy: 32, hz: 18, hp: 1.44 }, [20, 18, 12, 36, 42], [24, 14, 6, 44, 38]), sp: -0.10 }],
    [1.10, { ...rfRow({ hy: 24, hz: 24, hp: 1.50 }, [15, 20, 15, 22, 45], [15, 20, 15, 22, 45]), sp: -0.20 }],
  ];
  for (const how of ["down", "downDrawn", "downClose"]) rfMoves[how] = [...rfGoesDown, [1.36, rfLainAt(27, how)], [1.55, rfLainAt(27, how)]];
  // T: the five moments
  var rfGetsUp = (T, h = 0) => [
    [T[0], { ...rfRow({ hy: 25, hz: 22, hp: 1.48 }, [18, 20, 15, 26, 45], [28, 24, 0, 62, 28]), sp: -0.30, sw: 0 }],
    [T[1], { ...rfRow({ hy: 39, hz: 14, hp: 1.30 }, [26, 18, 5, 62, 35]), ...rfToes, ro: 0, rkx: -0.1, rky: -0.9, rkz: 0.4, sp: 0.04 }],
    [T[2], { ...rfRow({ hy: 45 + h / 4, hz: 9, hp: 1.12 }, [66, 24, 0, 108, 25]), sp: 0.18 }],
    [T[3], { ...rfRow({ hy: 47 + h / 2, hz: 2, hp: 0.93 }, [104, 22, 5, 122, 10]), rky: -0.6, rkz: 1, sp: 0.30 }],
  ];
  rfMoves.up = [...rfGetsUp([0.26, 0.50, 0.66, 0.82]), [1.12, { hy: 46, hz: -10, hp: 0.58, sp: 0.36, home: rfLeftLeg }], [1.40, { ...rfKneeled, rky: -0.5 }]];
  Object.assign(rfMoves, {
    // Under fire nobody stands up first: from the knee straight into the run, the back still bent
    spring: [
      [0.14, { hy: 57, hz: -4, hp: 0.38, sp: 0.36 }],
      [0.30, { hy: 71, hz: 4, hp: 0.36, sp: 0.32, rky: 0, rkz: 1, rx: -16, ry: 9, rz: -28, rp: 0.55, rw: -0.4 }],
      [0.50, { home: [...rfBody, ...rfLeftLeg, ...rfRightLeg] }],
    ],
    // Up from the knee with a wall before his breast: straight, his weight over the hind foot, and only then forward
    riseBack: [
      [0.26, { hy: 55, hz: -17, hp: 0.12, sp: 0.16 }],
      [0.52, { hy: 72, hz: -14, hp: 0.08, sp: 0.12, rky: 0, rkz: 1 }],
      [0.76, { hy: 83, hz: -9, hp: 0.06, sp: 0.12, rx: -16, ry: 8, rz: -26, rp: 0.5, rw: -0.4 }],
      [1.05, { home: [...rfBody, ...rfLeftLeg, ...rfRightLeg] }],
    ],
    // The same from the belly: hands push, the right knee comes under him, and he is off
    burst: [
      ...rfGetsUp([0.17, 0.32, 0.43, 0.54], 10),
      [0.72, { hy: 68, hz: 0, hp: 0.52, sp: 0.36, home: rfLeftLeg, rx: -16, ry: 9, rz: -28, rp: 0.55, rw: -0.4, rkx: -0.3, rky: 0 }],
      [0.90, { home: [...rfBody, ...rfLeftLeg, ...rfRightLeg] }],
    ],
    // On forearms and knees, the belly just off the ground, 42 cm with every leg. One thigh is drawn up beside him while the other one, its knee on the ground, pushes till it is straight; the hips roll to the side of the straight one.
    creep: (S) => rfCreep(S, S[rfIx.rz] <= S[rfIx.lz] + 5 ? "r" : "l"), // (the leg that lies further back comes up)
    // The crawl is over: he lies and has his left hand free again
    lie: () => { rfComes.lie = 27; return [[0.32, { ...rfLainAt(27, rfLainHow), le: 0 }]]; },
    // On his side: hip, thigh and forearm of the left on the ground, the gun kept out of the dirt above them; the right foot pushes, 38 cm with every push. sideOn lays him down so, from the knee
    sideOn: [
      [0.02, rfOnArm(78, 0)],
      [0.28, { hy: 42, hz: -4, hp: 0.80, hw: -0.20, hr: 0, sp: 0.20, sw: -0.10, sr: 0 }],
      [0.45, { ...rfSidedAt(1, 4), ...rfOnArm(78) }],
      [0.85, rfSidedAt(0, 8)],
    ],
    // The same from the belly: he rolls over his left hip, the elbow comes under him, the upper foot is drawn up
    sideOver: (S) => { const h = S[rfIx.hz]; rfComes.sideOver = h; return [[0.02, rfOnArm(h + 70, 0)], [0.30, { ...rfSidedAt(2, h), ...rfOnArm(h + 70, 0.8) }], [0.62, { ...rfSidedAt(0, h), ...rfOnArm(h + 70) }]]; },
    // One push, 38 cm: the whole forearm lies on the ground and carries, the upper foot pushes, the hip comes off the ground, goes forward and is set down; then forearm and foot go after it
    sidle: (S) => {
      const h = S[rfIx.hz]; rfComes.sidle = h; const foot = (o, from, u, up) => { for (const c of ["rx", "ry", "rz"]) o[c] = knMix(from[c], o[c], u); o.ry += up; return o; };
      return [[0.02, rfOnArm(h + 70)], [0.26, rfSidedAt(1, h + 18)], [0.52, rfSidedAt(2, h + 38)], [0.64, { ...rfSidedAt(2, h + 38), ...rfOnArm(h + 70) }], [0.84, { ...foot(rfSidedAt(0, h + 38), rfSidedAt(2, h + 38), 0.55, 5), ...rfOnArm(h + 91, 0.72) }], [1.06, { ...rfSidedAt(0, h + 38), ...rfOnArm(h + 108) }]];
    },
    // Out of the run, over the left foot: a push, a short flight, belly and forearms take the ground, and he slides
    dive: (S, v) => {
      const I = rfIx, h = S[I.hz], l = S[I.lz], x = S[I.lx]; v = rfLands(v, 0.60, h - 1); const at = (t) => h + v * t; rfComes.dive = 27; const e = at(0.60) + 26;
      return [
        [0.10, { hy: 78, hz: at(0.10), hp: 0.42, hw: 0, hr: 0, sp: 0.42, sw: 0, sr: 0, lx: x, ly: 1, lz: l, lp: 0.02, lkx: 0.2, lky: 0, lkz: 1, rx: -12, ry: 26, rz: at(0.10) - 30, rp: 1.0, rw: 0, rkx: -0.15, rky: 0, rkz: 1 }],
        [0.22, { hy: 72, hz: at(0.22), hp: 0.88, sp: 0.30, ly: 4, lz: l + 4, lp: 0.95, ry: 32, rz: at(0.22) - 48, rp: 1.35 }],
        [0.36, { ...rfRow({ hy: 54, hz: at(0.35), hp: 1.26 }, [-8, 8, 5, 25, 40], [-12, 8, 5, 30, 40]), sp: 0.02 }],
        [0.48, { ...rfRow({ hy: 29, hz: at(0.46), hp: 1.50 }, [-4, 14, 10, 14, 45], [-6, 14, 10, 18, 45]), sp: -0.22 }],
        [0.60, { ...rfRow({ hy: 14.8, hz: at(0.55), hp: 1.56 }, [6, 20, 20, 6, 49], [6, 20, 20, 6, 49]), sp: -0.38 }],
        [0.98, rfLainAt(e, rfLainHow)],
        [1.25, rfLainAt(e, rfLainHow)],
      ];
    },
    // Straight down from standing or kneeling: the feet shoot out behind him, the left hand takes the fall
    drop: (S) => {
      const up = S[rfIx.hy] > 65, a = up ? 0.10 : 0; rfComes.drop = null;
      return [
        ...(up ? [[0.12, { hy: 68, hz: 2, hp: 0.62, hw: -0.05, sp: 0.50, sw: 0, ly: 4, lp: 0.3, ry: 5, rp: 0.5 }]] : []),
        [0.17 + a, { ...rfRow({ hy: 50, hz: 5, hp: 1.05 }, [62, 22, 5, 98, 25], [48, 12, 0, 92, 25]), sp: 0.30, sw: 0 }],
        [0.31 + a, { ...rfRow({ hy: 30, hz: 18, hp: 1.40 }, [22, 18, 10, 36, 42], [20, 16, 10, 34, 42]), sp: -0.08 }],
        [0.45 + a, { ...rfRow({ hy: 14.8, hz: 26, hp: 1.56 }, [7, 22, 22, 6, 49], [7, 22, 22, 6, 49]), sp: -0.38 }],
        [0.80 + a, rfLainAt(27, rfLainHow)],
      ];
    },
    // Out of the run on hip and shin behind a low wall; the left foot stops him
    slide: (S, v) => {
      const I = rfIx, h = S[I.hz], l = S[I.lz], x = S[I.lx]; v = rfLands(v, 0.50, h + 26); const at = (t) => h + v * t, e = at(0.50); rfComes.slide = -26;
      return [
        [0.13, { hy: 70, hz: at(0.13), hp: -0.20, hw: -0.20, hr: 0, sp: 0.24, sw: 0, sr: 0, lx: x, ly: 1, lz: l + 10, lp: -0.05, lkx: 0.2, lky: 0, lkz: 1, rx: -14, ry: 14, rz: at(0.13) - 36, rp: 0.9, rw: -0.2, rkx: -0.2, rky: 0, rkz: 1 }],
        [0.29, { hy: 38, hz: at(0.28), hp: -0.62, hw: -0.32, sp: 0.20, lx: 10, ly: 10, lz: at(0.28) + 70, lp: -0.40, lw: 0.05, rx: -16, ry: 7.5, rz: at(0.28) - 25, rp: 1.15, rkx: -0.45, rky: -0.4, rkz: 0.9 }],
        [0.52, { hy: 33, hz: at(0.42), hp: -0.52, sp: 0.26, ly: 5, lz: at(0.42) + 64, lp: -0.28, rz: at(0.42) - 23, rx: -15 }],
        [0.70, { hy: 36, hz: at(0.49), hp: 0.02, sp: 0.62, ly: 2, lz: at(0.49) + 52, lp: -0.05, rz: at(0.49) - 20 }],
        [0.92, { ...rfHid, lx: 11, hz: e, lz: e + 48, rz: e - 19 }],
      ];
    },
    // Behind the wall: down till nothing shows, and up again to shoot over it
    hide: (S) => [[0.22, { hy: Math.min(44.5, S[1] + 1.5), hz: -28, hp: 0.36, sp: 0.50 }], [0.42, { ...rfHid, lx: 11 }]],
    over: () => [[0.16, { hy: 45, hz: -23, hp: 0.24, sp: 0.34 }], [0.40, { ...rfHid, lx: 11, hy: 52, hz: -14, hp: 0.06, hw: -0.40, sp: 0.15, sw: -0.10 }]],
    // Behind the wall, his gun on it: lower than `over`, he leans in till the barrel lies on the edge
rest: () => rfLeans(46), restLow: () => rfLeans(40.5), // (sandbags 87 cm high; a barrier of concrete, 82)
    // The throw, on his feet: weight back, the left foot goes forward, hips before chest, the right heel comes up
    toss: (S) => [
      [0.95, { hy: 86, hz: -3, hp: 0.04, hw: -0.55, sp: 0.14, sw: -0.20 }],
      [1.30, { hy: 85, hz: -10, hx: -3, hp: -0.06, hw: -0.95, sp: -0.04, sw: -0.50, sr: -0.10, lx: 9, ly: 8, lz: 24, lp: -0.1, lkz: 1 }],
      [1.50, { hy: 83, hz: -2, hx: -1, hw: -0.80, sp: -0.10, sw: -0.62, ly: 1, lz: 40, lp: 0 }],
      [1.68, { hy: 81, hz: 14, hp: 0.10, hw: -0.05, sp: 0.16, sw: 0.18, sr: 0.10, rp: 0.5, ry: 4, rw: -0.3 }],
      [1.88, { hy: 79, hz: 20, hp: 0.22, hw: 0.22, sp: 0.42, sw: 0.42, sr: 0.05, rp: 0.75, ry: 6 }],
      [2.40, { hy: 83, hz: 8, hp: 0.12, hw: -0.20, sp: 0.24, sw: -0.05, sr: 0, rp: 0.3, ry: 4 }],
      [2.75, { ...rfFront, hz: 8, lz: 40, lx: 9, rz: -16, rp: 0.1, ry: 2, hy: 85 }],
    ],
    // The same behind a wall, from the knee: he comes up only for the throw
    lob: () => [
      [0.80, { ...rfHid, lx: 11, hy: 39, hw: -0.50, sw: -0.12 }],
      [1.28, { hy: 49, hz: -21, hp: 0.02, hw: -0.55, sp: 0.06, sw: -0.75, sr: -0.10 }],
      [1.50, { hy: 52, hz: -18, hp: -0.02, hw: -0.50, sp: -0.06, sw: -0.88 }],
      [1.68, { hy: 53, hz: -11, hp: 0.10, hw: -0.18, sp: 0.18, sw: 0.18, sr: 0.08 }],
      [1.86, { hy: 50, hz: -11, hp: 0.22, hw: -0.05, sp: 0.44, sw: 0.36, sr: 0 }],
      [2.15, { ...rfHid, lx: 11 }],
    ],
  });
  // ----- The hands -----
  // Rows as in rfHandTables. More spaces: 5 the right thigh (as in the bind pose), 6 the second weapon. A seventh place: where the elbow is to be, in the chest
  var rfGrip = [0, [0, 0, 0], "tilt", [0, 1, 0]], rfSheath = rsHolsterAt, rfStays = new Set(["aid", "call", "helm", "pair", "draw", "tube", "tubeL"]);
  Object.assign(rfHandTables, {
    drop: [[0, ...rfFore], [0.24, 2, [25, 26, 46], [0.2, 0.2, 1], [0, -1, 0.1]], [0.30, 2, [27, 6, 66], [0.25, 0, 1], [0, -1, 0]], [0.52, 2, [27, 6, 72], [0.25, 0, 1], [0, -1, 0]], [0.92, ...rfFore]],
    helm: [[0, ...rfFore], [0.34, 3, [5.5, 183, 1], [-0.75, 0, -0.5], [-0.4, 0.2, -1]]],
    helmOff: [[0, 3, [5.5, 183, 1], [-0.75, 0, -0.5], [-0.4, 0.2, -1]], [0.45, ...rfFore]],
    pair: [[0, ...rfFore], [0.06, ...rfFore], [0.34, 1, [6, 118, 17], [0, 1, 0.1], [-0.8, 0, 0.6]], [0.80, 1, [4, 120, 19], [0, 1, 0.1], [-0.8, 0, 0.6]], [1.10, 6, "fore", "foreTilt", "foreWay"]],
    unpair: [[0, 6, "fore", "foreTilt", "foreWay"], [0.26, 1, [5, 120, 18], [0, 1, 0.1], [-0.8, 0, 0.6]], [0.50, 1, [7, 116, 17], [0, 1, 0.1], [-0.8, 0, 0.6]], [0.86, ...rfFore]],
    tubeL: [[0, ...rfFore], [0.10, ...rfFore], [0.55, 1, [10, 120, 28], [0, 1, 0.1], [-0.6, 0.1, 0.8]], [0.95, 1, [-3, 118, 38], [0, 1, 0.1], [-0.6, 0.1, 0.8]], [1.34, 6, "fore", "foreTilt", "foreWay"], [2.05, 6, "fore", "foreTilt", "foreWay"]],
    tubeLOff: [[0, 6, "fore", "foreTilt", "foreWay"], [0.08, 6, "fore", "foreTilt", "foreWay"], [0.34, 1, [9, 118, 24], [0, 1, 0.1], [-0.6, 0, 0.8]], [0.98, ...rfFore]],
  });
  // First aid. The casualty lies across before him: the left hand presses, the right one takes a band from the vest, lays it round the limb, pulls it tight and winds the rod
  {
    const T = (x, y, z) => [2, [x, y, z + 26], [0.35, 0.05, 1], [0, -1, 0.15]], press = []; for (let i = 0; i < 25; i++) press.push([2.55 + i * 0.42, ...T(9 + (i % 5 === 4 ? 2 : 0), i % 2 ? 27.5 : 25.2, 45)]);
    rfHandTables.aid = [[0, ...rfFore], [0.12, ...rfFore], [0.75, 1, [13, 118, 28], [0, 1, 0.2], [-0.4, -0.4, 1]], [1.25, 1, [12, 114, 34], [0, 1, 0.1], [-0.3, -0.8, 0.6]], ...press];
    rfHandTables.aidOff = [[0, ...T(9, 26, 45)], [0.7, 1, [13, 116, 28], [0, 1, 0.1], [-0.5, 0, 1]], [1.25, 1, [11, 118, 30], [0, 1, 0.1], [-0.5, 0, 1]], [1.7, ...rfFore]];
  }
  var rfRightTables = {
    aid: (() => {
      const T = (x, y, z) => [2, [x, y, z + 26], [-0.35, 0.05, 1], [0, -1, 0.15]], wind = []; for (let i = 0; i < 20; i++) { const a = i * 1.9; wind.push([5.8 + i * 0.25, ...T(-11 + 4.2 * Math.cos(a), 31 + 1.2 * Math.sin(a * 2), 47 + 4.2 * Math.sin(a))]); }
      return [[0, ...rfGrip], [0.85, ...rfGrip, "lay"], [1.0, ...rfGrip], [1.6, 1, [-14, 118, 30], [0, 1, 0.1], [0.3, -0.8, 0.6]], [2.6, ...T(-9, 28, 44)], [2.8, ...T(-7, 26, 46)], [3.0, 1, [-9.5, 137, 20], [0, 1, 0.2], [0.4, 0, 1], "take band"], [3.2, 1, [-9.5, 138, 20], [0, 1, 0.2], [0.4, 0, 1]], [3.8, ...T(-13, 27, 50)], [4.2, ...T(-5, 22, 50)], [4.6, ...T(-14, 24, 42)], [5.05, ...T(-18, 36, 40), "cloth"], [5.4, ...T(-12, 30, 46)], ...wind, [10.8, ...T(-10, 27, 46)], [12.0, ...T(-9, 26, 46)]];
    })(),
    aidOff: [[0, 2, [-9, 26, 72], [-0.35, 0.05, 1], [0, -1, 0.15]], [0.5, 1, [-17, 116, 26], [0, 1, 0.2], [0.3, -0.2, 0.9], "lift"], [0.95, 1, [-19, 114, 24], [0, 1, 0.2], [0.3, -0.2, 0.9]], [1.45, ...rfGrip]],
    nade: [[0, ...rfGrip], [0.14, ...rfGrip], [0.46, 1, [8, 114, 21], [0.1, 1, 0.2], [0.8, 0, 0.5], "take"], [0.56, 1, [8, 114, 21], [0.1, 1, 0.2], [0.8, 0, 0.5]], [0.84, 1, [7, 124, 28], [0.2, 1, 0], [0.9, 0.1, 0.4]], [0.96, 1, [6, 124, 28], [0.2, 1, 0], [0.9, 0.1, 0.4], "pin"], [1.06, 1, [-4, 124, 28], [0.2, 1, 0], [0.9, 0.1, 0.4]],
      [1.36, 1, [-38, 162, -4], [0.6, 0.3, 0.6], [-0.1, 1, -0.2], null, [-47, 143, -8]], [1.52, 1, [-39, 168, -14], [0.7, 0.2, 0.5], [0, 1, -0.3], null, [-47, 148, -6]], [1.68, 1, [-22, 183, 26], [0.8, 0, -0.2], [0, 0.6, 1], "throw", [-36, 160, 12]], [1.88, 1, [2, 128, 44], [0.7, 0.6, 0], [0.3, -0.7, 0.7], null, [-20, 132, 26]], [2.36, ...rfGrip]],
    draw: [[0, ...rfGrip], [0.10, ...rfGrip], [0.34, 1, [-19, 108, 19], [0, 0.6, 1], [0, -0.6, 0.8]], [0.56, 5, rfSheath, [0, 0.05, 1], [0, -1, 0.05], "clasp"], [0.64, 5, rfSheath, [0, 0.05, 1], [0, -1, 0.05], "draw"], [0.84, 1, [-20, 112, 20], [0, 1, 0.3], [0, -0.2, 1]], [1.10, 6, "grip", "tilt", [0, 1, 0]]],
    sheath: [[0, 6, "grip", "tilt", [0, 1, 0]], [0.28, 1, [-20, 112, 20], [0, 1, 0.3], [0, -0.2, 1]], [0.58, 5, rfSheath, [0, 0.05, 1], [0, -1, 0.05], "sheath"], [0.66, 5, rfSheath, [0, 0.05, 1], [0, -1, 0.05]], [1.0, ...rfGrip]],
    // The launcher hangs behind his right shoulder, mouth down. He hooks the sling before the shoulder and draws it forward and down: the tube swings under the arm to the front, the left hand catches it, the right one takes the grip, together they lift it. No hand ever goes behind him
    tube: [[0, ...rfGrip], [0.08, ...rfGrip], [0.42, 1, [-15.5, 139, 15.5], [0.15, 1, 0], [0.2, 0.1, 1], "sling", [-33, 122, 4]], [0.56, 1, [-15.5, 138, 17], [0.15, 1, 0], [0.2, 0, 1], null, [-33, 120, 4]], [1.00, 1, [-21, 123, 27], [0.1, 1, 0.3], [0.2, -0.2, 1], null, [-33, 113, 2]], [1.36, 6, "grip", "tilt", [0, 1, 0]], [2.05, 6, "grip", "tilt", [0, 1, 0]]],
    tubeOff: [[0, 6, "grip", "tilt", [0, 1, 0]], [0.12, 6, "grip", "tilt", [0, 1, 0], "tubedown"], [0.70, 6, "grip", "tilt", [0, 1, 0], "tubeoff"], [1.20, ...rfGrip]],
  };
  rfPost = function (d, name) {
    const r = d.rf, M = rfMoves[r.alt?.[name] || name] || rfMoves[name]; r.pure && r.S.set(r.pure); if (!(r.S[rfIx.hy] > 1)) r.S.set(rfHome), r.home = Float32Array.from(rfHome); /* a plan that begins with a movement: he has not stood yet, and a knee without a direction shrinks thigh and shin to nothing */
    if (name === "stop") return r.post = rfStop(r.S, r.pace), r.at = 0, r.name = name, void 0;
    if (!r.home || name === "kneel" || name === "aid") r.home = r.name === "stance" || name === "kneel" || name === "aid" ? Float32Array.from(r.S) : rfHome;
    rfAimedAt = r.reach ?? null, r.reach = null; rfLainHow = r.alt?.down || "down"; const rows = typeof M === "function" ? M(r.S, r.pace) : M; r.post = rfKeys(r.S, rows, r.home), r.at = 0, r.name = name;
    r.comes = typeof M === "function" ? rfComes[name] : null;
    if (r.comes != null) { const h = rfIx.hz, X = r.post; X.G[0][h] = Math.min(r.pace, 3 * (X.V[1][h] - X.V[0][h]) / X.T[1]); }
    if (name === "aid") r.hand = r.handR = "aid", r.handAt = r.handRAt = 0;
    if (name === "down" || name === "up" || name === "drop") r.hand = name, r.handAt = 0;
  };
  // ----- Every frame: right hand, starts and ducks, what he carries -----
  // jolt: a round goes past, he starts. amp 1: he ducks by a hand's breadth. It comes in 0.06 s and leaves in about half a second
  function rfTickMore(d, dt) {
    const r = d.rf; r.dtNow = dt; r.jolt = (r.jolt || 0) + ((r.jolted || 0) - (r.jolt || 0)) * (1 - Math.exp(-dt * 21)), r.jolted = (r.jolted || 0) * Math.exp(-dt * (r.jolted > 0.4 ? 3.2 : 5));
    r.push2 = (r.push2 || 0) + ((r.pushed2 || 0) - (r.push2 || 0)) * (1 - Math.exp(-dt * 80)), r.pushed2 = (r.pushed2 || 0) * Math.exp(-dt * 15);
    if (r.tube) { const T = r.tube; T.to != null && (T.u = Math.min(1, T.u + dt / 1.6)); T.down && (T.down = Math.min(1, T.down + dt / 0.56)); }
    r.lay = knClamp((r.lay || 0) + (r.layTo ? dt : -dt) / 0.75);
    if (!r.handR) return;
    const T = rfRightTables[r.handR], was = r.handRAt; r.handRAt += dt;
    for (const k of T) if (k[5] && k[0] > was && k[0] <= r.handRAt) { const e = k[5]; r.events.push(e);
      if (e === "take") r.nade = "fist"; if (e === "throw") r.nade = "fly"; if (e === "draw") r.item = "pistol"; if (e === "sheath") r.item = null; if (e === "sling") r.tube && (r.tube.to = 1); if (e === "tubedown") r.tube && (r.tube.down = 1e-4); if (e === "tubeoff") r.tube && (r.tube.loose = 1); if (e === "lay") r.layTo = 1; if (e === "lift") r.layTo = 0; }
    if (r.handRAt >= T[T.length - 1][0] && !rfStays.has(r.handR)) r.handR = null;
  }
  { const tick = rfTick; rfTick = function (d, dt) { tick(d, dt), rfTickMore(d, dt); }; }
  // He starts: the head goes between the shoulders, the back bows, the knees give
  function rfJolt(r, S, I, prone) {
    (r.pure ??= new Float32Array(S.length)).set(S), r.pure[rfIx.hy] += r.sunk || 0 /* (his posture without what his knee took off it, or the next movement takes it off again) */; const a = r.jolt || 0, dt = r.dtNow || 0;
    // low: bent and with soft knees while they shoot at him. press: the breast flat on the ground
    r.low = (r.low || 0) + ((r.lowTo || 0) - (r.low || 0)) * (1 - Math.exp(-dt * 7)), r.press = (r.press || 0) + ((r.hold === "flat" ? 1 : 0) - (r.press || 0)) * (1 - Math.exp(-dt * 13));
    { const l = r.low * (1 - prone) * knSmooth(56, 74, S[I.hy]); if (l > 0.004) { const b = Math.min(l, Math.max(0, 1.22 - S[I.hp] - S[I.sp]) / 0.44); /* (bent through a right angle he would no longer know which way his gun points) */ S[I.hy] -= 10 * l, S[I.hp] += 0.17 * b, S[I.sp] += 0.27 * b, S[I.hz] -= 3 * l; } if (r.press > 0.004) S[I.sp] += 0.13 * r.press * prone, S[I.hy] -= 0.6 * r.press * prone; }
    rfBedDown(r, S, I, dt);
    if (a < 0.004) return; // (pure: how he stands without the start; every new movement begins from there)
    const f = 1 - prone, low = knSmooth(36, 60, S[I.hy]), up = 1 - 0.7 * (r.leans || 0); /* (who has his arms on an edge starts with head and shoulders: his knees would drag the arms down over it) */
    S[I.hy] -= 10 * a * f * low * up, S[I.hz] -= 14 * a * f * (r.leans || 0) /* (and back from it) */, S[I.hp] += 0.09 * a * f * (0.4 + 0.6 * low), S[I.sp] += 0.34 * a * f * (0.4 + 0.6 * low) + 0.12 * a * prone * (1 - 0.6 * (r.press || 0)), S[I.hy] += 1.2 * a * prone, S[I.lz] += a * prone, S[I.rz] += 0.6 * a * prone, S[I.sw] += 0.10 * a * f * (r.side || 1), S[I.sr] += 0.05 * a * (r.side || 1);
  }
  // Where a row of a table is just now, and which way thumb and knuckles look
  function rfSpot(k, c) {
    const s = k[1], n = (v) => rfNorm(v);
    if (s === 0) return [c.place(c.at(k[2])), c.way(c.at(k[3])), c.way(c.at(k[4]))];
    if (s === 1) return [c.inChest(k[2]), n(rfV(c.R2, ...k[3])), n(rfV(c.R2, ...k[4]))];
    if (s === 3) return [knGo([0, 0, 0], c.N, c.R4, k[2] === "ear" ? rfEar : k[2], knJoint[4]), n(rfV(c.R4, ...k[3])), n(rfV(c.R4, ...k[4]))];
    if (s === 5) { const B = c.B, o = 14 * 12, t = (v, w) => [0, 4, 8].map((r) => B[o + r] * v[0] + B[o + r + 1] * v[1] + B[o + r + 2] * v[2] + (w ? B[o + r + 3] : 0)); return [t(k[2], 1), n(t(k[3], 0)), n(t(k[4], 0))]; }
    if (s === 6) { const g = c.gun2, q = (v) => v === "foreWay" ? g.foreWay || [0, 1, 0] : typeof v === "string" ? g[v] : v; return [rfAdd(c.G2, rfV(c.W2, ...q(k[2]))), n(rfV(c.W2, ...q(k[3]))), n(rfV(c.W2, ...q(k[4])))]; }
    if (s === 7) return rfHangs(k[2], c);
    if (s === 9) { const w = c.r.from9[k[2]]; return [c.inChest(w[0]), n(rfV(c.R2, ...w[1])), n(rfV(c.R2, ...w[2]))]; }
    return [k[2], n(k[3]), n(k[4])];
  }
  function rfRowAt(T, at) { let i = 0; while (i < T.length - 2 && at >= T[i + 1][0]) i++; return [T[i], T[i + 1], knStep(T[i][0], T[i + 1][0], Math.min(at, T[T.length - 1][0]))]; }
  // Way of the barrel from yaw and pitch: x to his right, y the barrel, z up
  var rfWay = (pitch, yaw, roll = 0) => { const R = rfRot(-pitch, yaw, roll); return Float32Array.from([-R[0], -R[1], -R[2], R[6], R[7], R[8], R[3], R[4], R[5]]); };
  // How the launcher comes from his back to his shoulder: [share of the way, its middle in the chest, pitch, yaw]. Mouth down behind the shoulder, under the arm beside the ribs, before the breast; the last is the shoulder itself
  var rfTubeWay = [[0, [-13, 119, -25], -1.44, 0.04], [0.34, [-35, 108, 0], -0.62, -0.06], [0.60, [-19, 116, 33], -0.02, 0.85], [0.82, [-17, 141, 25], 0.10, 0.55], [1]];
  var rfOnBack = rfWay(rfTubeWay[0][2], rfTubeWay[0][3]), rfTubeMid = [0, -8, 12], rfTubeRest = (gun) => [rfTubeWay[0][1][0], rfTubeWay[0][1][1], gun ? -34 : -25];
  function rfTubeAt(c, gun, u, W1, G1) { // smooth through all of them
    const L = rfTubeWay, end = [rfAdd(G1, rfV(W1, ...rfTubeMid)), Math.asin(knClamp(W1[4], -1, 1)), 0], n = L.length - 1, P = L.map((q, i) => i === n ? end[0] : c.inChest(i ? q[1] : rfTubeRest(gun))), A = L.map((q, i) => i === n ? end[1] : q[2]), Y = L.map((q, i) => i === n ? end[2] : q[3]), T = L.map((q) => q[0]); let i = 0; while (i < n - 1 && u >= T[i + 1]) i++;
    const h = T[i + 1] - T[i], x = knClamp((u - T[i]) / h), at = (V) => { const m = (n) => n === 0 || n === L.length - 1 ? 0 : (V[n + 1] - V[n - 1]) / (T[n + 1] - T[n - 1]) * h; return V[i] * (2 * x * x * x - 3 * x * x + 1) + m(i) * (x * x * x - 2 * x * x + x) + V[i + 1] * (3 * x * x - 2 * x * x * x) + m(i + 1) * (x * x * x - x * x); }, p = [0, 1, 2].map((q) => at(P.map((v) => v[q]))), W = rfTurnTo(rfTimes(c.R2, rfOnBack), rfWay(at(A), at(Y)), knStep(0, 0.3, u)); return [W, rfAdd(p, rfV(W, ...rfTubeMid), -1)];
  }
  // The second weapon: the pistol before his eyes, or the tube from his back to his shoulder
  function rfSecond(d, c) {
    const r = d.rf, K = r.push2 || 0;
    if (r.tube) { const T = r.tube, W = rfWay(r.tubeUp || 0.02, 0), G = rfAdd(c.inChest([-15.2, 150.2, 2]), rfV(W, 0, -22 + 1.5 * K, 6.6), -1), [W2, G2] = rfTubeAt(c, T.gun, T.u || 0, W, G);
      c.gun2 = T.gun || rfTubeGun, c.W2 = W2, c.G2 = G2; if (T.down) { const q = T.down * T.down * (3 - 2 * T.down); c.G2 = rfAdd(rfMix(c.G2, c.inChest([-41, 97, 10]), q), rfV(c.R2, -12, 0, 4), Math.sin(Math.PI * q)), c.W2 = rfTurnTo(c.W2, rfWay(-0.14, -0.20), q); } return; }
    const eye = rfAdd(c.N, rfV(c.R4, rfEye[0] - knJoint[4][0], rfEye[1] - knJoint[4][1], rfEye[2] - knJoint[4][2])), W = rfWay((r.itemUp || 0) + 0.16 * K, 0), f = [W[3], W[4], W[5]];
    c.gun2 = rfPistolGun, c.W2 = W, c.G2 = rfAdd(rfAdd(eye, f, 43 - 3.5 * K), rfV(W, 0, 0, rfPistolGun.sight), -1);
  }
  // From one way of lying to another, round the shortest axis
  function rfTurnTo(A, B, t) {
    if (t <= 0) return A; if (t >= 1) return B; const D = new Float32Array(9); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) D[c * 3 + r] = A[r] * B[c] + A[3 + r] * B[3 + c] + A[6 + r] * B[6 + c]; // D = A Bt, columns
    const cs = knClamp((D[0] + D[4] + D[8] - 1) / 2, -1, 1), a = Math.acos(cs); if (a < 1e-4) return B; let x = [D[7] - D[5], D[2] - D[6], D[3] - D[1]]; x = rfNorm(rfLen(x) > 1e-4 ? x : [1, 0, 0]);
    const w = a * t, c = Math.cos(w), s = Math.sin(w), O = new Float32Array(9); for (let k = 0; k < 9; k += 3) { const v = [A[k], A[k + 1], A[k + 2]], q = rfX(x, v), p = rfDot(x, v) * (1 - c); for (let i = 0; i < 3; i++) O[k + i] = v[i] * c + q[i] * s + x[i] * p; } return O;
  }
  // Pistol, grenade, tube and sling after the arms are done
  function rfPlaceItems(d, c) {
    const r = d.rf, B = d.B;
    if (r.tube) { if (!r.tube.loose) knPut(B, 22, c.W2, c.G2, [0, 0, 0]), r.tube.last = [c.W2, c.G2]; }
    if (!r.tube && r.item === "pistol" && r.handR !== null) { const W = rfBasis(c.eR, c.aR); knPut(B, 22, W, c.right, [0, 0, 0]), c.O.W2 = W, c.O.G2 = c.right; }
    if (r.tube?.load && !r.shotTube) knPut(B, 18, c.W2, c.G2, rfHigh); /* the round sits in the mouth of the tube till it flies */ else if (r.nade === "fist") knPut(B, 18, rfBasis(c.eR, c.aR), rfAdd(c.right, c.eR, 1.9), rfHigh); else if (r.nade !== "fly") B.set(rfHidden, 18 * 12), B[18 * 12 + 7] = -500;
    if (r.lay > 0.6) B.set(rfHidden, 17 * 12), B[17 * 12 + 7] = -500; else rfSling(B, c.inChest([8.8, 143.5, 15.5]), c.place(rfSlingAt), c.R2);
  }
  // In the holster: with the thigh, after the legs are done
  function rfSheathed(d) { const r = d.rf, B = d.B, o = 14 * 12; if (r.tube || r.item === "pistol") return; const R = Float32Array.from([B[o], B[o + 4], B[o + 8], B[o + 1], B[o + 5], B[o + 9], B[o + 2], B[o + 6], B[o + 10]]), p = [0, 4, 8].map((k) => B[o + k] * rfSheath[0] + B[o + k + 1] * rfSheath[1] + B[o + k + 2] * rfSheath[2] + B[o + k + 3]); knPut(B, 22, rfTimes(R, rfBasis([0, -1, 0.02], [0, 0, 1])), p, [0, 0, 0]); }
  // The sling: a strap of length 1 that is drawn out from the shoulder to the gun
  var rfSlingAt = [-1.6, -7, 8.5];
  function rfSling(B, a, b, R2) { const v = rfAdd(b, a, -1), l = rfLen(v) || 1, y = v.map((q) => q / l), f = [R2[6], R2[7], R2[8]]; let z = rfAdd(f, y, -rfDot(f, y)); z = rfLen(z) < 0.1 ? rfNorm(rfAdd([R2[0], R2[1], R2[2]], y, -rfDot([R2[0], R2[1], R2[2]], y))) : rfNorm(z); const x = rfX(y, z); knPut(B, 17, Float32Array.from([...x, y[0] * l, y[1] * l, y[2] * l, ...z]), a, rfHigh); }
  function rfStrap(p) { p.on(17).use("linen", 0x4b4430), p.grid(1, 8, (s, t, o) => { const g = Math.sin(Math.PI * t); o.x = (s - 0.5) * 2.6 + 0.8 * g, o.y = t, o.z = 2.8 * g + 0.5 * Math.sin(t * 9) * g; }, { thick: 0.5 }); }

  // ----- Deaths -----
  // A dead man is no pose. Twenty points with weight (hips, loins, chest, head, elbows, fists, knees, ankles, toes) are held together by his bones; the
  // strength that held him up leaves him limb by limb, and the earth does the rest. He begins from exactly where he was, with the speed he had.
  // o: push [x y z] cm/s on the chest, hips the same, give: when left leg, right leg, back, arms give way (s), turn: twist, open: when the gun leaves his hand
  var rfPts = [["hipL", 0, [9, 92, 0], 11.5, 9], ["hipR", 0, [-9, 92, 0], 11.5, 9], ["loin", 0, [0, 106, 0], 11, 8], ["lap", 0, [0, 94, 8], 5, 4], ["shL", 2, [17.4, 142.4, -1], 8, 7], ["shR", 2, [-17.4, 142.4, -1], 8, 7], ["low", 2, [0, 116, 0], 12, 6], ["breast", 2, [0, 126, 12], 7, 5], ["back", 2, [0, 124, -20], 8, 4],
    ["head", 4, [0, 169, 0.5], 12.5, 5], ["elL", 6, [24.3, 114.8, -1], 5, 2], ["elR", 9, [-24.3, 114.8, -1], 5, 2], ["fiL", 7, [32, 84.2, -1], 4.2, 1.4], ["fiR", 10, [-32, 84.2, -1], 4.2, 1.4], ["knL", 12, [9.6, 50, 0.5], 7, 4], ["knR", 15, [-9.6, 50, 0.5], 7, 4], ["anL", 13, [10, 8.5, -1], 6.4, 2.2], ["anR", 16, [-10, 8.5, -1], 6.4, 2.2], ["toL", 13, [10, 2.6, 13], 2.8, 1], ["toR", 16, [-10, 2.6, 13], 2.8, 1]];
  var rfPn = Object.fromEntries(rfPts.map((p, i) => [p[0], i]));
  // Bones: always that long. Limits: [a, b, least, most]
  var rfRigid = [["hipL", "hipR"], ["hipL", "loin"], ["hipR", "loin"], ["hipL", "lap"], ["hipR", "lap"], ["loin", "lap"], ["shL", "shR"], ["shL", "low"], ["shR", "low"], ["shL", "breast"], ["shR", "breast"], ["low", "breast"], ["shL", "back"], ["shR", "back"], ["low", "back"], ["breast", "back"], ["loin", "low"], ["shL", "elL"], ["shR", "elR"], ["elL", "fiL"], ["elR", "fiR"], ["hipL", "knL"], ["hipR", "knR"], ["knL", "anL"], ["knR", "anR"], ["anL", "toL"], ["anR", "toR"]];
  var rfBounds = [["head", "shL", 20, 38], ["head", "shR", 20, 38], ["head", "breast", 32, 54], ["head", "back", 27, 54], ["head", "low", 44, 55], ["lap", "breast", 19, 36], ["hipL", "shR", 46, 62], ["hipR", "shL", 46, 62], ["hipL", "shL", 36, 55], ["hipR", "shR", 36, 55], ["hipL", "anL", 29, 83.6], ["hipR", "anR", 29, 83.6], ["knL", "breast", 30, 78], ["knR", "breast", 30, 78], ["knL", "back", 38, 99], ["knR", "back", 38, 99], ["knL", "knR", 15, 72], ["anL", "anR", 13, 90], ["anL", "knR", 13, 90], ["anR", "knL", 13, 90], ["knL", "hipR", 26, 58], ["knR", "hipL", 26, 58], ["toL", "knL", 38, 55.5], ["toR", "knR", 38, 55.5],
    ["elL", "breast", 21, 60], ["elR", "breast", 21, 60], ["elL", "loin", 25, 80], ["elR", "loin", 25, 80], ["elL", "back", 24, 60], ["elR", "back", 24, 60], ["elL", "shR", 29, 63], ["elR", "shL", 29, 63], ["fiL", "breast", 17, 90], ["fiR", "breast", 17, 90], ["fiL", "loin", 21, 90], ["fiR", "loin", 21, 90], ["fiL", "lap", 17, 99], ["fiR", "lap", 17, 99], ["fiL", "head", 19, 90], ["fiR", "head", 19, 90], ["fiL", "shL", 20, 58.5], ["fiR", "shR", 20, 58.5], ["fiL", "back", 26, 90], ["fiR", "back", 26, 90], ["fiL", "fiR", 10, 130], ["fiL", "knL", 13, 160], ["fiR", "knR", 13, 160], ["elL", "knL", 14, 160], ["elR", "knR", 14, 160]];
  // Limbs are solid. A rod from point to point (or half way between two) with a thickness; which rods may not go through which; the gun is a rod as well
  var rfRods = { trunk: ["loin", "neck", 12.5], lap: ["hipL", "hipR", 11], head: ["head", "head", 11], armL: ["shL", "elL", 5.6], armR: ["shR", "elR", 5.6], foreL: ["elL", "fiL", 4.8], foreR: ["elR", "fiR", 4.8], thL: ["hipL", "knL", 8], thR: ["hipR", "knR", 8], shiL: ["knL", "anL", 6.2], shiR: ["knR", "anR", 6.2], gun: ["gun", "gun", 3.4] };
  var rfApart = [["foreL", "trunk"], ["foreR", "trunk"], ["foreL", "head"], ["foreR", "head"], ["armL", "head"], ["armR", "head"], ["foreL", "foreR"], ["foreL", "armR"], ["foreR", "armL"], ["thL", "thR"], ["shiL", "shiR"], ["thL", "shiR"], ["thR", "shiL"], ["shiL", "trunk"], ["shiR", "trunk"], ["foreL", "thL"], ["foreR", "thR"], ["foreL", "thR"], ["foreR", "thL"], ["armL", "thL"], ["armR", "thR"], ["foreL", "lap"], ["foreR", "lap"], ["armL", "shiL"], ["armR", "shiR"], ["foreL", "shiL"], ["foreR", "shiR"],
    ["gun", "trunk"], ["gun", "lap"], ["gun", "head"], ["gun", "armL"], ["gun", "armR"], ["gun", "foreL"], ["gun", "thL"], ["gun", "thR"], ["gun", "shiL"], ["gun", "shiR"], ["gun", "foreR"]];
  // The nearest places of two rods a-b and c-e: how far along each
  function rfNearest(a, b, c, e) {
    const u = rfAdd(b, a, -1), v = rfAdd(e, c, -1), w = rfAdd(a, c, -1), A = rfDot(u, u), E = rfDot(v, v), f = rfDot(v, w); if (A < 1e-4) return [0, E < 1e-4 ? 0 : knClamp(f / E)]; const q = rfDot(u, w); if (E < 1e-4) return [knClamp(-q / A), 0];
    const m = rfDot(u, v), den = A * E - m * m; let s = den > 1e-3 ? knClamp((m * f - q * E) / den) : 0.5, t = (m * s + f) / E; if (t < 0) t = 0, s = knClamp(-q / A); else if (t > 1) t = 1, s = knClamp((m - q) / A); return [s, t];
  }
  // What his strength still holds while it lasts, by limb
  var rfTone = { l: [["hipL", "anL"], ["knL", "breast"], ["knL", "back"], ["toL", "knL"], ["hipR", "knL"]], r: [["hipR", "anR"], ["knR", "breast"], ["knR", "back"], ["toR", "knR"], ["hipL", "knR"]], back: [["lap", "breast"], ["hipL", "shR"], ["hipR", "shL"], ["hipL", "shL"], ["hipR", "shR"], ["loin", "back"], ["head", "breast"], ["head", "back"], ["head", "shL"], ["head", "shR"]], arms: [["fiL", "shL"], ["fiL", "breast"], ["elL", "loin"], ["elL", "back"], ["fiR", "shR"], ["fiR", "breast"], ["elR", "loin"], ["elR", "back"], ["fiL", "fiR"]] };
  var rfDeaths = {
    // Hit in the chest on his feet: thrown back, one step does not save him
    back: { push: [40, 40, -330], hips: [0, 0, -120], give: [0.16, 0.34, 0.30, 0.22], turn: 60, open: 0.13, fling: [-120, -10, 70], head: [0, 0, 120], loose: [[170, 60, -60], [-60, -120, -60]] },
    // The legs go first: he sinks straight down, then over his side
    sink: { push: [90, -20, -30], hips: [-30, 0, -20], give: [0.02, 0.08, 0.42, 0.30], turn: 30, open: 0.30, fling: [-40, 0, 40], loose: [[40, -60, 40], [-70, -40, -20]] },
    // On the run: the feet stay behind, the weight goes on
    run: { push: [-30, 20, 60], hips: [0, 0, -20], give: [0.03, 0.10, 0.25, 0.20], turn: -80, open: 0.16, fling: [-90, 60, 160] },
    // Kneeling or at the wall: sags forward and to the side
    slump: { push: [220, 16, 30], hips: [0, 0, 12], give: [0.10, 0.04, 0.60, 0.12], turn: -12, open: 0.30, fling: [-20, 0, 20] },
    // From the side: turned about before he falls
    spin: { push: [-250, 60, -110], hips: [-60, 0, -30], give: [0.24, 0.12, 0.34, 0.26], turn: -330, open: 0.12, fling: [90, -20, 130], loose: [[150, 50, 40], [-130, -60, -90]] },
    // Lying: only the strength leaves him
    lie: { push: [95, 95, -45], hips: [35, 20, -10], head: [30, 40, -60], give: [0.0, 0.0, 0.12, 0.10], turn: 60, open: 0.22, fling: [-30, 0, 10] },
    // A grenade close before him: trunk and head go first, legs and arms trail
    blast: { push: [70, 190, -430], hips: [40, 170, -300], legs: [10, 120, -130], head: [0, 0, -70], give: [0.02, 0.05, 0.10, 0.04], turn: 70, open: 0.03, fling: [-150, 40, -330], whirl: [120, 150, 60], loose: [[210, 130, 120], [-230, 60, 90]] },
    // The rocket strikes his cover: knocked over sideways and stretched out, the gun stays at the wall
    knock: { push: [-380, 170, -150], hips: [-260, 150, -110], legs: [-60, 90, -30], head: [-90, 0, -30], give: [0.02, 0.03, 0.22, 0.05], turn: -150, open: 0.03, fling: [60, 30, -40], whirl: [40, 60, 90], loose: [[-170, 90, 130], [-60, 160, -40]] },
  };
  var rfMatV = (B, i, q) => { const k = i * 12; return [B[k] * q[0] + B[k + 1] * q[1] + B[k + 2] * q[2] + B[k + 3], B[k + 4] * q[0] + B[k + 5] * q[1] + B[k + 6] * q[2] + B[k + 7], B[k + 8] * q[0] + B[k + 9] * q[1] + B[k + 10] * q[2] + B[k + 11]]; };
  var rfColsOf = (B, i) => { const o = i * 12; return Float32Array.from([B[o], B[o + 4], B[o + 8], B[o + 1], B[o + 5], B[o + 9], B[o + 2], B[o + 6], B[o + 10]]); }, rfBack_ = (A) => Float32Array.from([A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]]);
  // was: the bones a frame ago, dt between them; speed: how fast his place itself moves (cm/s ahead)
  // The cover a man lies or kneels behind, for the case that he falls against it. m: { cover, at: second at which he is there, ahead }, way: his places so far. Film and checks ask here:
  // they once had their own answers, and the check looked at other dead than the film showed. [half its breadth, near side, far side, height] without the loose stones
  var rfCoverSize = { rfBags: [86, -2, 37, 82], rfWall: [96, -2, 36, 88], rfLog: [108, 0, 50, 54] };
  function rfCoverOf(P, m, way) { if (m.walls) return m.walls.map(([x, z, turn, hw, hd, h]) => { const q = P.man([x, 0, z]); return { x: q[0], z: q[2], a: turn - P.yaw, hw, hd, h }; }); /* (what stands there already, each at its own angle; cm and turn from where he set out) */ const w = m.cover && way[Math.round(m.at * 60)]; if (!w) return null; const o = m.ahead ?? 44, q = P.man([w[0] + Math.sin(w[2]) * o, 0, w[1] + Math.cos(w[2]) * o]), [x, a, b, h] = rfCoverSize[m.cover]; return [{ x0: q[0] - x, x1: q[0] + x, z0: q[2] + a, z1: q[2] + b, h }]; }
  // Out of a thing that stands at an angle: the nearest way, to a side or up. X: his points, at k, `share` of the push
  function rfOutOf(w, x, y, z, R) { const s = Math.sin(w.a), c = Math.cos(w.a), u = (x - w.x) * c - (z - w.z) * s, v = (x - w.x) * s + (z - w.z) * c, eu = w.hw + R - Math.abs(u), ev = w.hd + R - Math.abs(v), up = w.h + R - y; if (eu <= 0 || ev <= 0 || up <= 0) return null; if (up < eu && up < ev) return [0, up, 0]; const p = eu < ev ? eu * Math.sign(u || 1) : 0, q = eu < ev ? 0 : ev * Math.sign(v || 1); return [p * c + q * s, 0, q * c - p * s]; }
  function rfDie(d, kind, was, dt, speed, walls) {
    const r = d.rf, B = d.B, D = rfDeaths[kind] || rfDeaths.back, n = rfPts.length, X = new Float64Array(n * 3), V = new Float64Array(n * 3), dice = (k) => rsDice(d.seed, 40 + k) / 4294967296 - 0.5;
    const side = r.mirror ? -1 : 1; for (let i = 0; i < n; i++) { const [name, b, q, , m] = rfPts[i], p = rfMatV(B, b, q), o = was ? rfMatV(was, b, q) : p; for (let c = 0; c < 3; c++) { let v = was ? knClamp((p[c] - o[c]) / dt, -700, 700) : 0; if (c === 2) v += speed; X[i * 3 + c] = p[c], V[i * 3 + c] = v; }
      const f = name === "hipL" || name === "hipR" || name === "loin" || name === "lap" ? D.hips : /^(kn|an|to)/.test(name) ? D.legs : name === "head" ? rfAdd(D.push, D.head || [0, 0, 0]) : /^(fi|el)/.test(name) ? D.push.map((x) => x * 0.6) : D.push; if (f) for (let c = 0; c < 3; c++) V[i * 3 + c] += f[c] * (c === 0 ? side : 1) * (1 + 0.3 * dice(c + i % 3)); }
    // the twist about his own axis
    { const a = [X[rfPn.loin * 3], X[rfPn.loin * 3 + 2]]; for (const k of ["shL", "shR", "breast", "back", "head"]) { const i = rfPn[k] * 3, w = D.turn * side * (1 + 0.4 * dice(9)) / 57.3 * 2; V[i] += w * (X[i + 2] - a[1]), V[i + 2] -= w * (X[i] - a[0]); } }
    const rest = (a, b) => Math.hypot(...[0, 1, 2].map((c) => rfPts[a][2][c] - rfPts[b][2][c])), len = (a, b) => Math.hypot(X[a * 3] - X[b * 3], X[a * 3 + 1] - X[b * 3 + 1], X[a * 3 + 2] - X[b * 3 + 2]), ix = ([a, b]) => [rfPn[a], rfPn[b]];
    const bones = rfRigid.map((q) => { const [a, b] = ix(q); return [a, b, q[0] === "loin" && q[1] === "low" ? len(a, b) : /^sh/.test(q[0]) && /^el/.test(q[1]) || /^hip/.test(q[0]) && /^kn/.test(q[1]) || /^(el|kn)/.test(q[0]) ? len(a, b) : rest(a, b)]; });
    const bounds = rfBounds.map((q) => { const [a, b] = ix(q), l = len(a, b); return [a, b, Math.min(q[2], l), Math.max(q[3], l), q[2], q[3]]; }), tone = Object.fromEntries(Object.entries(rfTone).map(([k, L]) => [k, L.map((q) => { const [a, b] = ix(q); return [a, b, len(a, b)]; })]));
    // The gun: butt, nose and grip, a stiff rod with a heavy middle
    const g = r.gun, G = [[0, g.butt[1], g.butt[2]], [0, g.muzzle[1], g.muzzle[2]], [0, 0, -4], [3, 4, g.sight - 4], [0, g.mag[1] + 1, g.mag[2] - 6.5]], GX = new Float64Array(15), GV = new Float64Array(15); G.forEach((q, i) => { const p = rfMatV(B, 21, q), o = was ? rfMatV(was, 21, q) : p; for (let c = 0; c < 3; c++) GX[i * 3 + c] = p[c], GV[i * 3 + c] = (was ? knClamp((p[c] - o[c]) / dt, -500, 500) : 0) + (c === 2 ? speed : 0) + D.fling[c] * (c === 0 ? side : 1) * (i === 1 ? 1.3 : 0.8) + (D.whirl ? D.whirl[c] * (i === 1 ? 1 : i === 0 ? -1 : 0) : 0); });
    const local = (a, b) => rfTimes(rfBack_(rfColsOf(B, a)), rfColsOf(B, b));
    r.dead = { D, X, V, bones, bounds, tone, t: 0, left: 0, G, GX, GV, gl: G.map((q, i) => G.map((w) => rfLen(rfAdd(q, w, -1)))), W0: rfColsOf(B, 21), grip: rfTo(rfColsOf(B, 10), rfAdd(rfMatV(B, 21, [0, 0, 0]), rfMatV(B, 10, [-32, 84.2, -1]), -1)), handL: local(6, 7), handR: local(9, 10), head: local(2, 4), up0: rfNorm(rfTo(rfColsOf(B, 2), rfAdd([X[27], X[28], X[29]], rfMatV(B, 3, knJoint[3]), -1))), foot: [local(12, 13), local(15, 16)], walls: walls || null, gunHeld: true, spare: [22, 23, 24, 18].map((i) => [i, B.slice(i * 12, i * 12 + 12)]) };
    r.hand = r.handR = null, r.events.push("hit"), r.jolt = r.jolted = 0;
  }
  function rfSolid(Q, h) {
    const X = Q.X, gx = Q.GX, at = (k, o, first) => { if (k === "gun") { const i = first ? 0 : 3; return [gx[i], gx[i + 1], gx[i + 2]]; } if (k === "neck") return [0, 1, 2].map((c) => (X[rfPn.shL * 3 + c] + X[rfPn.shR * 3 + c]) / 2); const i = rfPn[k] * 3; return [X[i], X[i + 1], X[i + 2]]; };
    const E = {}; for (const [n, [a, b, r]] of Object.entries(rfRods)) E[n] = [at(a, X, true), at(b, X, false), r];
    const shift = (k, v, w, first) => { if (k === "gun") { const i = first ? 0 : 3; for (let c = 0; c < 3; c++) gx[i + c] += v[c] * w * 1.4, gx[6 + c] += v[c] * w * 0.5, gx[9 + c] += v[c] * w * 0.5, gx[12 + c] += v[c] * w * 0.5; } else if (k === "neck") shift("shL", v, w * 0.5), shift("shR", v, w * 0.5); else { const i = rfPn[k] * 3; for (let c = 0; c < 3; c++) X[i + c] += v[c] * w; } };
    const L = Q.apart ??= rfApart.map(() => -1);
    rfApart.forEach(([p, q], i) => {
      if (p === "gun" && (Q.gunHeld || q === "foreR" && Q.t < Q.D.open + 0.12)) return; const [a, b, r] = E[p], [c, e, r2] = E[q], [s, t] = rfNearest(a, b, c, e), x = rfMix(a, b, s), y = rfMix(c, e, t), v = rfAdd(x, y, -1), l = rfLen(v) || 1e-3;
      if (L[i] < 0) L[i] = Math.min(l, r + r2); const R = L[i] = Math.min(r + r2, L[i] + h * (p === "gun" ? 60 : 7)); if (l >= R) return; // (what was closer at the start comes apart slowly)
      const heavy = q === "trunk" || q === "lap" || q === "head" || p === "gun" ? 0.12 : 0.5, k = 0.45 * (R - l) / l, u = v.map((n) => n * k), P = rfRods[p], T = rfRods[q];
      shift(P[0], u, (1 - heavy) * (1 - s) * 1.5, true), shift(P[1], u, (1 - heavy) * s * 1.5, false), shift(T[0], u, -heavy * (1 - t) * 1.5, true), shift(T[1], u, -heavy * t * 1.5, false);
    });
  }
  // One small step. Bones first, then what limits the joints, then the ground
  function rfDeadStep(r, h) {
    const Q = r.dead, X = Q.X, V = Q.V, n = rfPts.length, g = Q.D.give, t = Q.t, P0 = Q.P0 ??= new Float64Array(X.length), G0 = Q.G0 ??= new Float64Array(15), late = knStep(1.3, 2.4, t);
    Q.t += h; const damp = Math.exp(-h * (0.9 + 14 * late));
    for (let i = 0; i < X.length; i++) { P0[i] = X[i]; if (i % 3 === 1) V[i] -= 981 * h; V[i] *= damp; X[i] += V[i] * h; }
    for (let i = 0; i < 15; i++) { G0[i] = Q.GX[i]; if (i % 3 === 1) Q.GV[i] -= 981 * h; Q.GV[i] *= damp; Q.GX[i] += Q.GV[i] * h; }
    const pull = (a, b, l, s) => { const i = a * 3, j = b * 3, x = X[i] - X[j], y = X[i + 1] - X[j + 1], z = X[i + 2] - X[j + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, wa = 1 / rfPts[a][4], wb = 1 / rfPts[b][4], k = s * (d - l) / d / (wa + wb); X[i] -= x * k * wa, X[i + 1] -= y * k * wa, X[i + 2] -= z * k * wa, X[j] += x * k * wb, X[j + 1] += y * k * wb, X[j + 2] += z * k * wb; };
    const limb = [["l", g[0], 0.10], ["r", g[1], 0.10], ["back", g[2], 0.35], ["arms", Math.min(g[3], Q.D.open), 0.12]].map(([k, at, over]) => [Q.tone[k], (k === "l" || k === "r" ? 0.75 : 0.30) * (1 - knStep(at, at + over, t)) + (k === "back" ? 0.0016 : k === "arms" ? 0 : 0.0003 * (1 - knStep(0.5, 0.9, t)))]);
    for (let n_ = 0; n_ < 9; n_++) {
      for (const [L, s] of limb) for (const [a, b, l] of L) pull(a, b, l, a === 9 && L === Q.tone.back ? s - 0.0016 : s); // (9: the head, nothing holds it up)
      for (const b of Q.bounds) { b[2] = Math.min(b[4], b[2] + h * 3), b[3] = Math.max(b[5], b[3] - h * 3); const i = b[0] * 3, j = b[1] * 3, d = Math.hypot(X[i] - X[j], X[i + 1] - X[j + 1], X[i + 2] - X[j + 2]); d < b[2] ? pull(b[0], b[1], b[2], 0.5) : d > b[3] && pull(b[0], b[1], b[3], 0.5); }
      // A knee bends one way only: it stays before the line from hip to ankle
      for (const [a, k, c] of [[0, 14, 16], [1, 15, 17]]) { const L = [X[6] - (X[0] + X[3]) / 2, X[7] - (X[1] + X[4]) / 2, X[8] - (X[2] + X[5]) / 2], F = [X[9] - (X[0] + X[3]) / 2, X[10] - (X[1] + X[4]) / 2, X[11] - (X[2] + X[5]) / 2], x = rfNorm(rfX(L, F)), H = [X[a * 3], X[a * 3 + 1], X[a * 3 + 2]], A = [X[c * 3], X[c * 3 + 1], X[c * 3 + 2]], v = rfAdd(A, H, -1), f = rfNorm(rfX(v, x)), m = rfMix(H, A, 0.5), e = rfDot(rfAdd([X[k * 3], X[k * 3 + 1], X[k * 3 + 2]], m, -1), f); if (e < 1.5) { const w = Math.min(0.5, 1.5 - e); for (let q = 0; q < 3; q++) X[k * 3 + q] += f[q] * w * 0.5, X[a * 3 + q] -= f[q] * w * 0.12, X[c * 3 + q] -= f[q] * w * 0.25; } }
      if (n_ % 3 === 1) rfSolid(Q, h);
      for (const [a, b, l] of Q.bones) pull(a, b, l, 1);
      for (let i = 0; i < n; i++) { const y = rfPts[i][3], k = i * 3; X[k + 1] < y && (X[k + 1] += (y - X[k + 1]) * 0.9);
        if (Q.walls) for (const w of Q.walls) { const R = y * 0.9; if (w.a != null) { const e = rfOutOf(w, X[k], X[k + 1], X[k + 2], y + 1); if (e) for (let c = 0; c < 3; c++) X[k + c] += e[c] * 0.7; } else if (X[k] > w.x0 - R && X[k] < w.x1 + R && X[k + 2] > w.z0 - R && X[k + 2] < w.z1 + R && X[k + 1] < w.h + R) { const up = w.h + R - X[k + 1], near = X[k + 2] - (w.z0 - R), far = w.z1 + R - X[k + 2]; up < near && up < far ? X[k + 1] += up * 0.7 : near < far ? X[k + 2] -= near * 0.7 : X[k + 2] += far * 0.7; } } }
      // Nor a shin, a thigh or a forearm: the middle of each bone and what lies between
      if (Q.walls) for (const w of Q.walls) for (const [a, b, m] of Q.long ??= [["hipL", "knL", 8], ["hipR", "knR", 8], ["knL", "anL", 7], ["knR", "anR", 7], ["elL", "fiL", 5], ["elR", "fiR", 5]].map(([a, b, m]) => [rfPn[a] * 3, rfPn[b] * 3, m])) for (const s of [0.3, 0.6, 0.85]) {
        const x = X[a] + (X[b] - X[a]) * s, y = X[a + 1] + (X[b + 1] - X[a + 1]) * s, z = X[a + 2] + (X[b + 2] - X[a + 2]) * s; if (w.a != null) { const e = rfOutOf(w, x, y, z, m + 1); if (e) for (let c = 0; c < 3; c++) X[a + c] += e[c] * 0.6 * (1 - s), X[b + c] += e[c] * 0.6 * s; continue; } if (x < w.x0 - m || x > w.x1 + m || y > w.h + m || z < w.z0 - m || z > w.z1 + m) continue; const up = w.h + m - y, near = z - (w.z0 - m), far = w.z1 + m - z, c = up < near && up < far ? 1 : 2, e = (c === 1 ? up : near < far ? -near : far) * 0.6; X[a + c] += e * (1 - s), X[b + c] += e * s;
      }
      // The gun: in his hand till the hand opens, then a thing that falls
      const gx = Q.GX; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const i = a * 3, j = b * 3, x = gx[i] - gx[j], y = gx[i + 1] - gx[j + 1], z = gx[i + 2] - gx[j + 2], d = Math.hypot(x, y, z) || 1e-6, k = (d - Q.gl[a][b]) / d / 2; gx[i] -= x * k, gx[i + 1] -= y * k, gx[i + 2] -= z * k, gx[j] += x * k, gx[j + 1] += y * k, gx[j + 2] += z * k; }
      for (let i = 0; i < 5; i++) { const y = i > 2 ? 2.4 : 2.0; gx[i * 3 + 1] < y && (gx[i * 3 + 1] = y); }
      // Nor does it fall into a wall. A gun that lay on the edge would hang through it, the butt here and the muzzle there: all of it slides to the side on which its grip is
      if (Q.walls) for (const w of Q.walls) {
        const v = w.a != null ? w : { x: (w.x0 + w.x1) / 2, z: (w.z0 + w.z1) / 2, a: 0, hw: (w.x1 - w.x0) / 2, hd: (w.z1 - w.z0) / 2, h: w.h }, sn = Math.sin(v.a), cs = Math.cos(v.a), R = 8, across = (x, z) => (x - v.x) * sn + (z - v.z) * cs, along = (x, z) => (x - v.x) * cs - (z - v.z) * sn, side = across(gx[6], gx[8]) < 0 ? -1 : 1;
        for (const s of [0, 0.25, 0.5, 0.75, 1]) { const p = [0, 1, 2].map((c) => gx[c] + (gx[3 + c] - gx[c]) * s), q = side * across(p[0], p[2]), out = v.hd + R - q, up = v.h + 4 - p[1], end = v.hw + R - Math.abs(along(p[0], p[2])); if (out <= 0 || up <= 0 || end <= 0 || q < -v.hd - 90) continue; if (up < 9 && up < out) { gx[1] += up * 0.6 * (1 - s) * 1.5, gx[4] += up * 0.6 * s * 1.5, gx[7] += up * 0.5, gx[10] += up * 0.5, gx[13] += up * 0.5; continue; } const e = end < out && q > -v.hd ? [cs * Math.sign(along(p[0], p[2]) || 1) * Math.min(end, 7), -sn * Math.sign(along(p[0], p[2]) || 1) * Math.min(end, 7)] : [sn * side * Math.min(out, 7), cs * side * Math.min(out, 7)]; for (const [c, k] of [[0, 0], [2, 1]]) { const m = e[k] * 0.6; gx[c] += m * (1 - s) * 1.5, gx[3 + c] += m * s * 1.5, gx[6 + c] += m * 0.8, gx[9 + c] += m * 0.8, gx[12 + c] += m * 0.8; } }
      }
      if (!Q.gunHeld) for (const [k, R] of [[2, 15], [6, 16], [7, 13], [9, 14], [14, 9], [15, 9], [0, 14], [1, 14]]) { // not into him
        const p = [X[k * 3], X[k * 3 + 1], X[k * 3 + 2]], a = [gx[0], gx[1], gx[2]], b = [gx[3], gx[4], gx[5]], u = rfAdd(b, a, -1), s = knClamp(rfDot(rfAdd(p, a, -1), u) / rfDot(u, u)), q = rfAdd(rfMix(a, b, s), p, -1), l = rfLen(q) || 1; if (l < R) { const e = (R - l) / l * 0.35; for (let c = 0; c < 3; c++) gx[c] += q[c] * e * (1 - s) * 1.6, gx[3 + c] += q[c] * e * s * 1.6, gx[6 + c] += q[c] * e * 0.6, gx[9 + c] += q[c] * e * 0.6, gx[12 + c] += q[c] * e * 0.8; } }
      // It hangs on its sling: farther than that from his shoulder it never gets
      if (!Q.gunHeld) { const c0 = rfPn.shR * 3, w = [0, 1, 2].map((c) => gx[6 + c] - X[c0 + c]), l = rfLen(w); if (l > 82) for (let c = 0; c < 3; c++) { const e = w[c] * (l - 82) / l; for (let i = 0; i < 5; i++) gx[i * 3 + c] -= e * 0.5; X[c0 + c] += e * 0.02; } }
      if (Q.gunHeld) { const f = 13 * 3, m = 6; for (let c = 0; c < 3; c++) { const e = gx[m + c] - X[f + c]; gx[c] -= e * 0.4, gx[3 + c] -= e * 0.4, gx[m + c] -= e * 0.8, gx[9 + c] -= e * 0.4, gx[12 + c] -= e * 0.6, X[f + c] += e * 0.12; } }
    }
    // What touches the ground is held by it
    for (let i = 0; i < n; i++) { const k = i * 3, on = X[k + 1] < rfPts[i][3] + 0.6, f = on ? Math.exp(-h * (i >= 18 ? 26 - 20 * knStep(0.6, 1.0, t) : i >= 16 ? 26 : 15)) : 1; for (let c = 0; c < 3; c++) V[k + c] = knClamp((X[k + c] - P0[k + c]) / h, -900, 900) * (c === 1 ? 1 : f); if (on && V[k + 1] > 0) V[k + 1] *= 0.2; }
    for (let i = 0; i < 5; i++) { const on = Q.GX[i * 3 + 1] < 2.8, f = on ? Math.exp(-h * 18) : 1; for (let c = 0; c < 3; c++) Q.GV[i * 3 + c] = knClamp((Q.GX[i * 3 + c] - G0[i * 3 + c]) / h, -900, 900) * (c === 1 ? (on ? 0.6 : 1) : f); }
    // On magazine and butt it does not stand: it tips over to the side it leans to
    if (!Q.gunHeld && Q.GX[7] < 12 && Q.GX[10] > 4.5) { const G = Q.GX, u = rfNorm([G[3] - G[0], 0, G[5] - G[2]]), v = [-u[2], 0, u[0]], lean = (G[9] - G[6]) * v[0] + (G[11] - G[8]) * v[2] < 0 ? -1 : 1; for (const c of [0, 2]) Q.GV[9 + c] += v[c] * lean * 2600 * h; }
    if (Q.gunHeld && t > Q.D.open) { Q.gunHeld = false; const L = Q.D.loose, m = r.mirror ? -1 : 1; if (L) for (const [k, v, w] of [["fiL", L[0], 1], ["elL", L[0], 0.45], ["fiR", L[1], 1], ["elR", L[1], 0.45]]) for (let c = 0; c < 3; c++) V[rfPn[k] * 3 + c] += v[c] * w * (c ? 1 : m); } // (the arms lose what they held on to, each goes its own way)
    if (!Q.fell && Math.min(X[1], X[4]) < 17) Q.fell = 1, r.name !== "gone" && r.events.push("fall"); if (!Q.gunHeld && !Q.gunDown && Math.min(Q.GX[1], Q.GX[4]) < 4) Q.gunDown = 1, r.events.push("gundrop");
  }
  // From the points to the bones
  function rfDeadSolve(d) {
    const r = d.rf, Q = r.dead, B = d.B, X = Q.X, J = knJoint, dt = d.dt || 0, O = r.out; Q.left += Math.min(dt, 0.1); while (Q.left >= 1 / 240) Q.left -= 1 / 240, Q.t < 2.95 && rfDeadStep(r, 1 / 240);
    const p = (k) => { const i = rfPn[k] * 3; return [X[i], X[i + 1], X[i + 2]]; }, mid = (a, b) => rfMix(p(a), p(b), 0.5), frame = (x, y) => { x = rfNorm(x), y = rfNorm(rfAdd(y, x, -rfDot(y, x))); const z = rfX(x, y); return Float32Array.from([...x, ...y, ...z]); };
    // The chest is told by where its points should be: up runs from loins to shoulders, a little behind
    const hip = mid("hipL", "hipR"), R0 = frame(rfAdd(p("hipL"), p("hipR"), -1), rfAdd(p("loin"), hip, -1)), sh = mid("shL", "shR"), R2 = frame(rfAdd(p("shL"), p("shR"), -1), rfAdd(rfAdd(sh, p("low"), -1), rfV(R0, 0, 0, 0), 1)), R2_ = rfTimes(R2, rfRot(-0.038, 0, 0));
    const p0 = knGo([0, 0, 0], hip, R0, J[0], [0, 92, 0]), p2 = knGo([0, 0, 0], sh, R2_, J[2], [0, 142.4, -1]); knPut(B, 0, R0, p0, J[0]), knPut(B, 2, R2_, p2, J[2]);
    { const pb = knGo([0, 0, 0], p0, R0, J[1], J[0]), Rm = rfTurnTo(R0, R2_, 0.45), at = rfV(Rm, 0, 18, -1), want = rfAdd(p2, pb, -1), over = (rfLen(want) - rfLen(at)) / 2; knPut(B, 1, rfSwung(rfNorm(at), rfNorm(want), Rm), rfAdd(pb, rfNorm(want), over), J[1]); } // (the belly spans from pelvis to chest)
    const inChest = (q) => knGo([0, 0, 0], p2, R2_, q, J[2]), p3 = inChest(J[3]);
    // The head: as it was on the chest, swung to where its weight is now
    const was = rfNorm(rfV(R2_, ...Q.up0)), now = rfNorm(rfAdd(p("head"), p3, -1)), slack = knStep(0.1, 0.8, Q.t), Rh0 = rfTimes(R2_, rfTurnTo(Q.head, rfRot(0.05, 0.25 * (r.side || 1), 0), slack)), R4 = rfSwung(rfNorm(rfMix(was, rfV(R2_, 0, 1, 0.06), slack)), now, Rh0);
    const N = rfAdd(p3, now, rfLen([J[4][0] - J[3][0], J[4][1] - J[3][1], J[4][2] - J[3][2]])), Rt = rfBlend(R2_, R4, 0.5), R3 = rfBasis(now, [Rt[6], Rt[7], Rt[8]]);
    knPut(B, 3, R3, p3, J[3]), knPut(B, 4, R4, N, J[4]), knPut(B, 25, R4, knGo([0, 0, 0], N, R4, J[25], J[4]), J[25]);
    knHung = false, knMemo = null, knSwingE = 1, knFar_(0);
    for (const [k, s, e, f, up, hand] of [[1, "shL", "elL", "fiL", 6, "handL"], [-1, "shR", "elR", "fiR", 9, "handR"]]) {
      const S = p(s), E = p(e), F = p(f), fore = rfNorm(rfAdd(E, F, -1)), Rf = rfColsOf(B, up), L = rfTurnTo(Q[hand], rfRot(0.25, 0, 0), knStep(0.15, 0.9, Q.t)), Rh = rfTimes(Rf, L), th = rfNorm([Rh[6], Rh[7], Rh[8]]);
      // the thumb goes along with the forearm as it was a moment ago; the knuckles look down the arm
      const a = rfNorm(rfAdd(th, fore, -0.8 * rfDot(th, fore))), v = rfAdd(F, S, -1), l = rfLen(v), s_ = k > 0 ? knKs_[4] : knKs_[5]; s_.set(S); const edge = rfNorm(rfAdd(fore.map((c) => -c), a, rfDot(fore, a)));
      const g = rfArm(d, k, Array.from(S), Array.from(F), a, edge, R2_, inChest([0, 124, 0]), Array.from(E), 0, dt); O[k > 0 ? "left" : "right"] = g;
    }
    for (const [h, kn, an, to, i] of [["hipL", "knL", "anL", "toL", 11], ["hipR", "knR", "anR", "toR", 14]]) {
      const s = knKs_[4], T = knKs_[5], H = knGo([0, 0, 0], p0, R0, J[i], J[0]), K = p(kn), A = p(an); s.set(H), T.set(A); const pole = rfAdd(K, H, -1); knChain(B, i, s, T, knLeg1, knLeg2, pole[0], pole[1], pole[2], 1, J, knManBind);
      const z = rfNorm(rfAdd(p(to), A, -1)), shin = rfNorm(rfAdd(K, A, -1)), z2 = rfV(rfBasis(shin, z), 0, 0, 1), y = rfNorm(rfAdd(shin, z, -rfDot(shin, z))), Rf0 = rfBasis(y, z), Rf = rfTimes(Rf0, rfRot(-0.40, 0, 0)); knPut(B, i + 2, Rf, T, J[i + 2]);
    }
    // The gun
    { const g = Q.GX, a = [g[0], g[1], g[2]], b = [g[3], g[4], g[5]], m = [g[6], g[7], g[8]], s = [g[9], g[10], g[11]], G = Q.G, y0 = rfNorm(rfAdd(G[1], G[0], -1)), z0 = rfAdd(G[3], G[2], -1), y1 = rfNorm(rfAdd(b, a, -1)), z1 = rfAdd(s, m, -1), W = rfTimes(rfBasis(y1, z1), rfBack_(rfBasis(y0, z0))), o = rfAdd(m, rfV(W, ...G[2]), -1); knPut(B, 21, W, o, J[21]), O.G = o, O.W = W;
      if (r.mag === "gun") knPut(B, 23, W, rfAdd(o, rfV(W, ...r.gun.mag)), J[23]); else B.set(rfHidden, 23 * 12), B[23 * 12 + 7] = -500;
      if (r.gun.pod) { const P = rfAdd(o, rfV(W, ...r.gun.pod)); knPut(B, 24, rfBasis([W[6], W[7], W[8]].map((v) => v), [-W[3], -W[4], -W[5]].map((v) => -v)), P, J[24]); } else if (r.set) knPut(B, 24, R2_, inChest(rfClip), rfClip); else B.set(rfHidden, 24 * 12), B[24 * 12 + 7] = -500; }
    for (const i of [19, 20]) knPut(B, i, R2_, inChest(J[i]), J[i]);
    if (r.nade === "fist") r.nade = null; if (r.nade !== "fly" && !r.tube?.load) B.set(rfHidden, 18 * 12), B[18 * 12 + 7] = -500;
    B.set(rfHidden, 17 * 12), B[17 * 12 + 7] = -500; // (the sling is off)
    if (r.tube && !r.tube.loose) { const Wb = rfTimes(R2_, rfOnBack); for (const b of r.tube.load ? [22, 18] : [22]) knPut(B, b, Wb, rfAdd(inChest(rfTubeRest(r.tube.gun)), rfV(Wb, ...rfTubeMid), -1), b === 18 ? rfHigh : [0, 0, 0]); } else if (!r.tube) rfSheathed(d);
    O.hips = p0;
  }
  // The turn that takes direction a to b, laid on R
  function rfSwung(a, b, R) { const x = rfX(a, b), s = rfLen(x), c = rfDot(a, b), O = new Float32Array(9); if (s < 1e-5) return R; const u = x.map((q) => q / s); for (let k = 0; k < 9; k += 3) { const v = [R[k], R[k + 1], R[k + 2]], q = rfX(u, v), p = rfDot(u, v) * (1 - c); for (let i = 0; i < 3; i++) O[k + i] = v[i] * c + q[i] * s + u[i] * p; } return O; }

  // ----- The right hand on its way (04zr-rifle.js calls it when the hand is not on the grip) -----
  function rfRightArm(d, C, { arm, elbow, SR, SRl, G, prone }) {
    const r = d.rf, T = rfRightTables[r.handR], [P, Q, u] = rfRowAt(T, r.handRAt), p = rfSpot(P, C), q = rfSpot(Q, C), R2 = C.R2, bow = Math.sin(Math.PI * u) * (P[1] === 6 && Q[1] === 6 ? 0 : Math.min(1, rfLen(rfAdd(p[0], q[0], -1)) / 40));
    let g = rfAdd(rfMix(p[0], q[0], u), rfV(R2, ...(P[1] === 9 ? [-7, 0, 17] : [-5, -1, 4])), bow), a = rfNorm(rfMix(p[1], q[1], u)), e = rfNorm(rfMix(p[2], q[2], u));
    // the shoulder goes up and forward with a lifted hand
    const s_ = knKs_[5]; knShoulder(s_, -1, C.inChest(knJoint[2]), R2, g); const on = (k) => k[1] === 0 ? 0 : 1, w = on(P) + (on(Q) - on(P)) * u, S = rfMix(SR, [s_[0], s_[1], s_[2]], w);
    const hint = (k, pos) => { if (k[6]) return C.inChest(k[6]); const v = rfTo(R2, rfAdd(pos, S, -1)); if (!on(k)) return Array.from(elbow(-1, S, pos)); const m = rfElbowL([-v[0], v[1], v[2]]); return rfAdd(rfMix(S, pos, 0.5), rfV(R2, -m[0], m[1], m[2])); };
    const pole = rfMix(hint(P, g), hint(Q, g), u);
    // A hand that holds nothing fast follows its forearm
    { const free = (k) => k[1] === 1 || k[1] === 7 ? 1 : 0, w = knSmooth(0, 0.4, free(P) + (free(Q) - free(P)) * u), v = rfAdd(g, S, -1), l = Math.min(53, rfLen(v)), n = rfNorm(v), c = (knArm1 * knArm1 - knArm2 * knArm2 + l * l) / (2 * l), h = Math.sqrt(Math.max(1, knArm1 * knArm1 - c * c)), z = rfAdd(pole, S, -1), o = rfNorm(rfAdd(z, n, -rfDot(z, n))), E = rfAdd(rfAdd(S, n, c), o, h), F = rfNorm(rfAdd(g, E, -1)), t = Math.acos(knClamp(rfDot(F, e), -1, 1)); if (w > 0 && t > rfWrist) e = rfNorm(rfMix(e, F, w * (1 - rfWrist / t))); }
    { const m = rfAdd(a, e, -rfDot(a, e)); a = rfLen(m) > 0.15 ? rfNorm(m) : a; }
    const hold = (k) => k[2] === "tail" ? 0.2 : k[1] === 0 || k[1] === 6 ? 3 : k[1] === 1 || k[1] === 7 || k[1] === 3 || k[1] === 9 ? 0 : 0.25; C.aR = a, C.eR = e, C.O.wantR = g, C.O.right = arm(-1, S, g, a, e, Float32Array.from(pole), (hold(P) + (hold(Q) - hold(P)) * u) * (P[1] === Q[1] && P[2] === Q[2] ? 1 : 1 - 0.92 * Math.sin(Math.PI * u))), r.crew && (C.aR = rfArmLast.a, C.eR = rfArmLast.e);
  }
  // Feet that stand on the ground stay there while he turns over them; lifted, they come back to where the gait wants them
  function rfKeep(r, S, dt) {
    const K = r.keep, P = K.P; for (const p of ["l", "r"]) {
      const x = rfIx[p + "x"], y = rfIx[p + "y"], z = rfIx[p + "z"], w = rfIx[p + "w"]; let L = K[p] ??= { at: null, o: [0, 0], w: 0, yaw: 0 };
      if (S[y] < 3.5 && P.turning && P.turning.t < P.turning.secs) { if (!L.at) L.at = P.world([S[x] + L.o[0], 0, S[z] + L.o[1]]), L.yaw = P.yaw; const m = P.man(L.at); L.o = [m[0] - S[x], m[2] - S[z]]; const n = Math.hypot(...L.o); if (n > 34) L.o = L.o.map((v) => v * 34 / n), L.at = P.world([S[x] + L.o[0], 0, S[z] + L.o[1]]); L.w = knClamp(L.yaw - P.yaw, -0.9, 0.9); }
      else { L.at = null; const e = Math.exp(-dt * 11); L.o = L.o.map((v) => v * e), L.w *= e; }
      S[x] += L.o[0], S[z] += L.o[1], S[w] += L.w;
    }
  }
  // ----- What has left his hands: grenade and empty tube -----
  function rfThings(d, P, dt) {
    const r = d.rf, B = d.B;
    if (r.nade === "fly") {
      let N = P.nade; if (!N) { const p = P.world(rfMatV(B, 18, rfHigh)), far = P.throwTo || 900, T = 1.25, s = Math.sin(P.yaw), c = Math.cos(P.yaw); N = P.nade = { p, v: [s * far / T, (490.5 * T * T - p[1] + 3) / T, c * far / T], t: 0, a: 0 }; }
      N.t += dt, N.v[1] -= 981 * dt, N.a += dt * 9; for (let i = 0; i < 3; i++) N.p[i] += N.v[i] * dt; if (N.p[1] < 3.2 && N.v[1] < 0) { N.p[1] = 3.2, N.v[1] *= -0.28, N.v[0] *= 0.42, N.v[2] *= 0.42; if (N.v[1] > 40) r.events.push("bounce"); else N.v[1] = 0; }
      if (N.t > 1.9) r.nade = null, P.nade = null, r.events.push("burst"), P.fx.push({ t: P.t, kind: "burst", at: N.p.slice() }); else { const m = P.man(N.p); knPut(B, 18, rfRot(N.a, 0.3, 0).map((v) => v * 1.3), m, [0, 300.8, 6.4]); /* turns about its own middle, a little larger so that it is seen */ }
    }
    if (r.tube?.loose) { // it slides from his shoulder and rolls beside him
      const T = r.tube; if (!T.f) { const [W, G] = T.last, c = rfAdd(G, rfV(W, 0, -8, 12)); T.f = { W: Float32Array.from(W), c: P.world(c), v: [-Math.cos(P.yaw) * 55, -30, Math.sin(P.yaw) * 55], yaw: P.yaw, tip: 0, t: 0 }; }
      const F = T.f; F.t += dt; F.v[1] -= 981 * dt; for (let i = 0; i < 3; i++) F.c[i] += F.v[i] * dt; if (F.c[1] < 5) { F.v[1] < -120 && r.events.push("gundrop"); F.c[1] = 5, F.v[1] *= -0.22, F.v[0] *= Math.exp(-dt * 7), F.v[2] *= Math.exp(-dt * 7); } F.tip += (0.35 * Math.exp(-F.t * 3) * 6 * dt) * (F.c[1] > 6 ? 1 : 0);
      const W = rfTimes(rfRot(0, F.yaw - P.yaw + 0.25 * Math.min(1, F.t * 2), 0), rfWay(-Math.max(0, Math.min(F.tip, (F.c[1] - 5) / 48)), 0, 0)), m = P.man(F.c); knPut(B, 22, W, rfAdd(m, rfV(W, 0, -8, 12), -1), [0, 0, 0]);
    }
  }
  // The same thing built on another bone
  function rfMoved(build, from, to) { return (p) => { const on = p.on; p.on = function (b, ...x) { return on.call(this, b === from ? to : b, ...x); }; build(p), delete p.on; }; }
  // Marks left on the tables: who carries what
  {
    const rig = knRig; knRig = function (actor, c, seed) {
      const d = rig(actor, c, seed); if (!d.rf) return d; const r = d.rf, add = (key, build, body = 0) => { let piece = knPieces.get(key); piece || knPieces.set(key, piece = { key, build: key === "gear/sling" ? build : rfClean(build), body }); piece.worn = (piece.worn || 0) + 1; d.pieces.splice(d.pieces.length - 1, 0, { piece, shot: false, hand: false }); };
      r.side = d.seed & 1 ? 1 : -1; const T = rsArmies[d.army]?.tube, crew = rsRoles[d.role]?.crew; if (crew) return rfCrewed(d, add), d; add("gear/sling", rfHi(rfStrap)); d.role !== "marksman" && !(T && d.role === "rocket") && add("gear/nade", rfHi(rfMoved(rfGrenade, 22, 18))); if (d.role === "rocket") r.tube = { u: 0, to: null, gun: T?.table, load: T ? 1 : 0 }, T ? (add(T.key, T.build), add(T.key + "/round", T.round)) : add("arm2/tube", rfTube); else (!d.role || rsSide(d.role)) && d.role === "grenadier" ? (r.itemUp = 0.26, add("arm2/forty", rfForty)) : add("arm2/pistol", rfPistol); // only some have a holster
      return d;
    };
  }

  // ----- Plans that show one thing each -----
  var rfRun = [[0, "go", 1.2], [0, "hold", "low"], [0.9, "hold", "port"], [1.0, "go", 2.5]], rfStand = [[0, "go", 1.2], [0, "hold", "low"], [0.7, "go", 1.75], [1.2, "stop"]];
  Object.assign(rfPlans, {
    dive: [...rfRun, [3.0, "leap", "dive"], [4.75, "hold", "aim"], ...rfShots(6.0, 6.35, 6.8), [8, "end"]],
    drop: [...rfStand, [2.6, "hold", "aim"], ...rfShots(3.7, 4.1), [4.6, "snap"], [4.65, "jolt", 1], [4.78, "hold", "crawl"], [4.78, "post", "drop"], [5.8, "hold", "aim"], ...rfShots(6.9), [8, "end"]],
    // Under fire: he starts, goes flat, face down and a hand on the helmet, waits, looks up again
    pinned: [...rfStand, [2.4, "post", "kneel"], [3.1, "hold", "aim"], ...rfShots(4.2, 4.6), [5.0, "snap"], [5.05, "jolt", 0.8], [5.5, "snap"], [5.55, "jolt", -1.1], [5.7, "hold", "crawl"], [5.7, "post", "drop"], [6.5, "hold", "flat"], [6.6, "hand", "helm"], [7.0, "snap"], [7.05, "jolt", 0.7], [7.6, "snap"], [7.65, "jolt", 1], [8.4, "snap"], [8.45, "jolt", 0.6], [9.4, "hand", "helmOff"], [9.7, "hold", "crawl"], [10.1, "hold", "aim"], ...rfShots(11.1, 11.5), [12.5, "end"]],
    // Slides behind a wall, ducks, comes up and shoots over it, ducks again
    cover2: [...rfRun, [3.0, "leap", "slide"], [5.1, "snap"], [5.15, "jolt", 0.7], [5.9, "hold", "low"], [6.0, "post", "over"], [6.25, "hold", "aim"], ...rfShots(7.2, 7.5, 7.9), [8.2, "snap"], [8.25, "jolt", 1], [8.35, "hold", "hug"], [8.4, "post", "hide"], [10, "end"]],
    toss: [...rfStand, [2.6, "hold", "one"], [2.65, "right", "nade"], [2.65, "post", "toss"], [4.3, "hold", "low"], [7.5, "end"]],
    lob: [...rfRun, [3.0, "leap", "slide"], [4.9, "hold", "one2"], [4.95, "right", "nade"], [4.95, "post", "lob"], [6.45, "hold", "hug"], [7.7, "jolt", 1], [9, "end"]],
    pistol: [...rfStand, [2.4, "hold", "aim"], ...rfShots(3.4, 3.8), [4.4, "hold", "hang"], [4.4, "right", "draw"], [4.4, "hand", "pair"], ...rfShots(6.0, 6.3, 6.6, 7.1), [7.9, "right", "sheath"], [7.9, "hand", "unpair"], [8.2, "hold", "low"], [10, "end"]],
    // The medic: runs to the casualty, kneels, slings the rifle, works with both hands, looks up once, takes the rifle again
    aid: [...rfRun, [2.0, "go", 1.75], [2.4, "stop"], [3.25, "post", "aid"], [8.6, "look", 0.5], [9.5, "look", 0], [14.0, "right", "aidOff"], [14.0, "hand", "aidOff"], [14.0, "post", "aidUp"], [15.0, "hold", "low"], [16.2, "post", "rise"], [18, "end"]],
    // The grenadier: the rifle hangs, the short launcher comes from the thigh; it lobs, so he aims high
    grenadier: [...rfStand, [2.4, "post", "kneel"], [3.3, "hold", "hang2"], [3.3, "right", "draw"], [3.3, "hand", "pair"], [5.4, "fire"], [6.6, "right", "sheath"], [6.6, "hand", "unpair"], [6.9, "hold", "low"], [7.4, "hold", "aim"], ...rfShots(8.6, 9.1), [11, "end"]],
    rocket: [...rfStand, [2.4, "post", "kneel"], [3.4, "hold", "hang2"], [3.4, "right", "tube"], [3.4, "hand", "tubeL"], [5.9, "launch"], [6.7, "right", "tubeOff"], [6.7, "hand", "tubeLOff"], [7.15, "hold", "low"], [9.5, "end"]],
    // Shoots, walks back shooting, turns and runs, turns again and kneels
    back: [...rfStand, [2.4, "hold", "aim"], ...rfShots(3.3, 3.6), [3.8, "low", 1], [4.0, "go", -0.52], ...rfShots(4.6, 5.0, 5.5, 5.9), [6.05, "snap"], [6.1, "jolt", 0.6], [6.1, "go", 0], [6.15, "hold", "dash"], [6.2, "turn", [Math.PI, 0.6]], [6.9, "go", 2.8], [9.2, "turn", [Math.PI, 0.7]], [9.2, "go", 1.2], [9.7, "stop"], [10.0, "low", 0], [10.6, "hold", "low"], [10.9, "post", "kneel"], [11.6, "hold", "aim"], ...rfShots(12.7, 13.0), [14, "end"]],
    // Kneels far back and takes his time for each shot
    marksman: [...rfStand, [2.4, "post", "kneel"], [3.2, "hold", "aim"], ...rfShots(5.0, 7.2, 9.6), [10.6, "hold", "low"], [10.8, "look", 0.5], [12.2, "look", 0], [12.6, "hold", "aim"], ...rfShots(14.2), [15.4, "hold", "work"], [15.5, "mag"], [19.0, "hold", "aim"], ...rfShots(20.4), [21.4, "hold", "low"], [21.6, "post", "rise"], [22.8, "go", 1.2], [25, "end"]],
    dieBack: [...rfStand, [2.6, "hold", "aim"], ...rfShots(3.6), [4.0, "die", "back"], [8, "end"]],
    dieSink: [...rfStand, [2.6, "hold", "low"], [4.0, "die", "sink"], [8, "end"]],
    dieSpin: [...rfStand, [2.6, "hold", "aim"], [4.0, "die", "spin"], [8, "end"]],
    dieRun: [...rfRun, [4.0, "die", "run"], [8, "end"]],
    dieKneel: [...rfStand, [2.2, "post", "kneel"], [2.9, "hold", "aim"], [4.0, "die", "slump"], [8, "end"]],
    dieProne: [...rfStand, [1.9, "hold", "crawl"], [1.9, "post", "drop"], [2.8, "hold", "aim"], [4.0, "die", "lie"], [8, "end"]],
    dieKnock: [...rfStand, [2.2, "post", "kneel"], [2.9, "hold", "aim"], [4.0, "die", "knock"], [8, "end"]],
    dieBlast: [...rfStand, [2.6, "hold", "low"], [4.0, "die", "blast"], [8, "end"]],
  });
  Object.assign(rfHolds, { hang2: { b: [7.1, -21.1, 18.5], a: [-0.63, -0.86, 0.53], aim: 0, look: [0, 0, 0], out: 1.0, slide: 0 } }); // kneeling: over the left hip, beside the raised knee
