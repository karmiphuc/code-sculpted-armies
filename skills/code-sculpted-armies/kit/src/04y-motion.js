  // ===== Motion =====
  // A pose is a list of numbers: hips, spine, head, feet, weapon, shield, hands. Key poses are blended, the hands follow the
  // weapon and the legs follow the ground through two-bone chains, and the bones go to the shader.
  // Pose numbers. h hips (from the standing height), hr their pitch, yaw, roll, s spine, hd head (always against the world),
  // fl fr feet (ankle over a flat sole, pitch, yaw), g right fist and d the way its bar points, sl how far the fist has slid
  // along the bar, rl roll of the edge, o left fist, n where the shield looks or the arrow points, ol cant of shield or bow,
  // lh both hands on the shaft and ld how far apart, dr bow drawn, rh right hand on the string, el er lifted elbows,
  // ws 1: weapons are led against the world, 0: they turn with the chest.
  var knN = 44, knAt = { h: 0, hr: 3, s: 6, hd: 9, fl: 12, fr: 17, g: 22, d: 25, rl: 28, o: 29, n: 32, ol: 35, lh: 36, ld: 37, dr: 38, rh: 39, el: 40, er: 41, ws: 42, sl: 43 };
  var knRest = new Float32Array(knN);
  function knPose(base, set) {
    const P = Float32Array.from(base || knRest);
    for (const k in set) { const v = set[k], i = knAt[k]; typeof v === "number" ? P[i] = v : P.set(v, i); }
    return P;
  }
  knRest.set(knPose(null, { h: [0, -1.6, 0], s: [0.03, 0, 0], hd: [-0.05, 0, 0], fl: [11, 8.5, 4, 0, 0.22], fr: [-11, 8.5, -3, 0, -0.34], g: [-29, 90, 9], d: [-0.12, -0.6, 0.79], o: [29, 91, 10], n: [0.1, -0.35, 0.93] }));
  var knMoves = (() => {
    const M = {}, K = knPose, make = (name, stand, ready, march, moves) => { const s = stand.map((q) => K(knRest, q)), r = K(knRest, ready), m = K(knRest, march); M[name] = { stand: s, ready: r, march: m, moves: moves(r) }; };
    // A blow: weight goes to the back foot, the hips turn first, the weapon comes last, then the man gathers himself
    const cut = (base, wind, strike, follow, t = [0.22, 0.45, 0.60], home = null) => [[0, null], [t[0], K(base, wind)], [t[1], K(base, strike)], [t[2], K(base, follow)], ...(home ? [[0.80, K(base, home)]] : []), [1, null]];
    // The point comes home over the front, never through the man's own face
    const over = { g: [-20, 120, 36], d: [0.06, 0.52, 0.85] }, over2 = { g: [-9, 126, 40], d: [-0.36, 0.80, 0.48], ld: -28 };
    // Left foot forward, right shoulder back, knees soft
    const war = { h: [0, -7, -2], hr: [0.03, -0.34, 0], s: [0.10, -0.20, 0], hd: [0.05, -0.04, 0], fl: [12, 8.5, 21, 0, 0.12], fr: [-13, 8.5, -21, 0, -0.80], ws: 1 };
    const back = { h: [-3, -8, -11], hr: [-0.02, -0.50, 0], s: [-0.06, -0.38, -0.05], hd: [0.03, 0.02, 0], fl: [12, 8.5, 24, 0, 0.1] };
    const lunge = { h: [2, -13, 12], hr: [0.10, -0.02, 0], s: [0.22, 0.34, 0.05], hd: [0.02, 0.02, 0], fl: [12, 8.5, 38, 0, 0.06], fr: [-13, 8.5, -21, 0.52, -0.52] };
    // Two hands on one weapon: no arm ever crosses the breast (the owner, tools/look/arms.mjs). A shaft that points at the enemy runs before
    // the breast only when the man stands side-on: left foot and left shoulder forward, hips and chest turned to his right. Then the left
    // hand leads on its own side, the right one is back at the right hip, and half a metre lies between them.
    const edge = { hr: [0.03, -0.60, 0], s: [0.10, -0.42, 0], hd: [0.05, -0.04, 0], fl: [10, 8.5, 23, 0, 0.02], fr: [-10, 8.5, -22, 0, -1.10] };
    const drawn = { h: [-2, -9, -11], hr: [0, -0.66, 0], s: [0, -0.48, 0], hd: [0.03, 0.02, 0], fl: [10, 8.5, 25, 0, 0.02] };
    const drive = { h: [1, -14, 14], hr: [0.09, -0.46, 0], s: [0.22, -0.24, 0], hd: [0.02, 0.02, 0], fl: [10, 8.5, 40, 0, 0.02], fr: [-10, 8.5, -21, 0.50, -0.80] };
    // Shields on straps cover chin to thigh; carried, they hang at the left side
    const low = { o: [31, 121, 10], n: [0.93, 0.02, 0.36], ol: -0.42 }, side = { o: [31, 129, 17], n: [0.95, 0.04, 0.30], ol: -0.16 }, guard = { o: [9, 131, 36], n: [0.22, 0.08, 0.97], ol: 0 }, empty = { o: [29, 91, 9], n: [0.1, -0.35, 0.93] };
    make("one", [{ g: [-30, 89, 10], d: [-0.10, -0.62, 0.77], ...low }, { g: [-25, 114, 20], d: [-0.16, 0.86, -0.48], ...low, hr: [0, 0.06, 0] }, { g: [-31, 93, 15], d: [-0.16, -0.50, 0.85], ...low, s: [0.05, 0.05, 0] }],
      { ...war, g: [-34, 131, 9], d: [-0.10, 0.93, -0.34], ...guard }, { g: [-26, 112, 17], d: [-0.14, 0.87, -0.47], ...side },
      (r) => [
        // from the right shoulder down to the left knee
        cut(r, { ...back, g: [-30, 160, -9], d: [-0.24, 0.34, -0.91], er: 0.35, o: [5, 131, 37] }, { ...lunge, g: [-5, 133, 60], d: [0.10, 0.26, 0.96], o: [22, 131, 26], n: [0.68, 0.20, 0.71] }, { ...lunge, h: [3, -15, 12], s: [0.30, 0.58, 0.07], g: [17, 98, 40], d: [0.60, -0.50, 0.62], o: [27, 131, 18], n: [0.78, 0.05, 0.62] }, undefined, over),
        // flat across, from the right
        cut(r, { ...back, hr: [-0.02, -0.55, 0], s: [0, -0.55, 0], g: [-46, 136, -8], d: [-0.62, 0.42, -0.66], o: [5, 130, 37] }, { ...lunge, g: [-13, 133, 62], d: [-0.08, 0.10, 0.99], o: [23, 131, 25], n: [0.72, 0.18, 0.67] }, { ...lunge, s: [0.20, 0.66, 0], g: [24, 126, 36], d: [0.93, 0.16, 0.33], o: [28, 131, 14], n: [0.85, 0.05, 0.5] }, undefined, over),
        // the thrust
        cut(r, { ...back, g: [-34, 116, -12], d: [0.14, 0.12, 0.98], o: [4, 131, 38] }, { ...lunge, s: [0.24, 0.46, 0.03], g: [-9, 135, 68], d: [0.03, 0.0, 1], o: [25, 131, 22], n: [0.68, 0.20, 0.71] }, { ...lunge, s: [0.22, 0.36, 0], g: [-13, 131, 58], d: [0.04, 0.04, 1], o: [23, 131, 25], n: [0.68, 0.20, 0.71] }),
      ]);
    M.baton = { ...M.one, ready: K(M.one.ready, { h: [0, -3, 0], g: [-30, 116, 26], d: [-0.05, 0.72, 0.69] }) };
    // A blade and an axe: one hand always threatens while the other strikes
    make("dual", [{ g: [-30, 88, 10], d: [-0.10, -0.5, 0.86], o: [30, 88, 11], n: [0.10, -0.92, -0.36] }, { g: [-25, 113, 20], d: [-0.12, 0.84, -0.52], o: [30, 88, 11], n: [0.10, -0.92, -0.36] }],
      { ...war, h: [0, -9, -2], g: [-34, 140, 6], d: [-0.2, 0.86, -0.46], o: [20, 118, 36], n: [0.02, -0.62, 0.78] }, { g: [-30, 98, 16], d: [-0.12, 0.42, 0.90], o: [30, 98, 15], n: [0.1, -0.86, 0.5] },
      (r) => [cut(r, { ...back, g: [-29, 162, -8], d: [-0.2, 0.30, -0.93], er: 0.35, o: [15, 120, 38], n: [0, -0.5, 0.86] }, { ...lunge, g: [-6, 131, 60], d: [0.10, 0.18, 0.98], o: [33, 122, 10], n: [0.1, -0.35, 0.93] }, { ...lunge, h: [3, -15, 12], s: [0.32, 0.58, 0.05], g: [15, 96, 40], d: [0.58, -0.55, 0.6], o: [38, 130, -4], n: [0.1, 0.1, 0.99] }, undefined, { g: [-27, 118, 34], d: [-0.16, 0.42, 0.89], o: [26, 118, 28], n: [0.06, -0.3, 0.95] }),
        cut(r, { ...back, hr: [0, -0.15, 0], s: [-0.05, 0.42, 0], g: [-26, 126, 28], d: [-0.05, 0.70, 0.70], o: [32, 158, -4], n: [0.04, 0.94, 0.34] }, { ...lunge, hr: [0.1, -0.25, 0], s: [0.26, -0.30, 0], g: [-34, 118, 2], d: [-0.3, 0.5, 0.8], o: [8, 128, 52], n: [0, -0.98, 0.18] }, { ...lunge, hr: [0.1, -0.25, 0], s: [0.36, -0.52, 0], g: [-36, 122, -4], d: [-0.3, 0.6, 0.72], o: [-9, 98, 42], n: [-0.3, -0.84, -0.45] })]);
    // Great swords, great axes, mauls. On guard the blade stands before the right breast and the end of the haft before the left hip.
    // Every cut is made with both fists before the middle of the breast, and the breast turns with the blade. ld: how far apart the fists are;
    // on a haft the right one slides up to 34 away and comes down to the left in the blow, on a sword the hilt is the limit (knMove).
    make("two", [{ g: [-15, 130, 27], d: [-0.08, 0.75, -0.66], lh: 0, ...empty, s: [0.03, 0.05, 0] }, { g: [-28, 92, 15], d: [-0.10, -0.50, 0.86], lh: 0, ...empty }],
      { ...war, h: [0, -9, -3], hr: [0.03, -0.30, 0], s: [0.10, -0.14, 0], g: [-17, 127, 26], d: [-0.36, 0.92, 0.10], lh: 1, ld: -34 }, { g: [-15, 130, 27], d: [-0.08, 0.75, -0.66], lh: 0, ...empty },
      (r) => [
        cut(r, { ...back, s: [-0.16, -0.36, -0.03], g: [-20, 168, 2], d: [-0.08, 0.16, -0.98], ld: -24, er: 0.2 }, { ...lunge, h: [1, -16, 13], hr: [0.10, -0.12, 0], s: [0.40, -0.16, 0], g: [-3, 128, 54], d: [0.05, 0.20, 0.98], ld: -20 }, { ...lunge, h: [1, -20, 14], hr: [0.10, -0.12, 0], s: [0.52, -0.12, 0], g: [3, 98, 46], d: [0.12, -0.42, 0.90], ld: -20 }, [0.26, 0.45, 0.56], over2),
        cut(r, { ...back, s: [-0.02, -0.55, 0], g: [-32, 138, 8], d: [-0.62, 0.50, -0.60], ld: -22 }, { ...lunge, h: [2, -14, 12], hr: [0.10, -0.12, 0], s: [0.24, -0.14, 0], g: [-5, 128, 54], d: [-0.02, 0.06, 1], ld: -19 }, { ...lunge, h: [3, -14, 12], hr: [0.10, 0.06, 0], s: [0.24, 0.36, 0], g: [24, 122, 40], d: [0.62, 0.12, 0.78], ld: -19 }, [0.26, 0.45, 0.60], over2),
      ]);
    // Halberd, bill, glaive, long spear: left hand leads, right hand drives from the hip
    make("pole", [{ g: [-28, 108, 15], d: [0.01, 1, 0.01], lh: 0, ...empty }, { g: [-25, 108, 18], d: [0.05, 1, -0.02], lh: 1, ld: 16, s: [0.05, 0.1, 0] }],
      { ...war, ...edge, h: [0, -10, -3], g: [-21, 109, -13], d: [0.12, 0.14, 0.98], lh: 1, ld: 50 }, { g: [-24, 114, 18], d: [-0.08, 0.92, -0.38], lh: 0, ...empty },
      (r) => [
        // the thrust: the right hand drives the shaft through the left, the whole man goes with it side-on
        cut(r, { ...drawn, g: [-23, 112, -23], d: [0.12, 0.10, 0.99], ld: 52, er: 0.15 }, { ...drive, g: [-19, 119, 19], d: [0.10, 0.03, 1], ld: 37 }, { ...drive, h: [1, -13, 11], g: [-20, 117, 8], d: [0.11, 0.05, 0.99], ld: 42 }, [0.22, 0.45, 0.55]),
        // the chop: the head goes up before the right shoulder and comes down with the weight of the man
        cut(r, { ...drawn, hr: [0, -0.40, 0], s: [-0.10, -0.22, 0], g: [-13, 112, 24], d: [0.04, 0.985, -0.17], ld: 33 }, { ...drive, s: [0.32, -0.30, 0], g: [-21, 113, 3], d: [0.10, 0.08, 0.99], ld: 37 }, { ...drive, h: [1, -18, 12], s: [0.40, -0.26, 0], g: [-21, 110, -1], d: [0.13, -0.27, 0.95], ld: 38 }, [0.25, 0.45, 0.57]),
      ]);
    M.pole.brace = K(M.pole.ready, { h: [0, -21, 1], hr: [0.03, -0.46, 0], g: [-22, 95, -12], d: [0.11, 0.40, 0.91], ld: 50, s: [0.16, -0.30, 0], hd: [0.05, -0.10, 0] });
    // The pike lies level at the ribs, the right hand far behind on it
    make("pike", [{ g: [-23, 108, 19], d: [0.02, 1, 0.0], lh: 0, sl: -18, ...empty }, { g: [-26, 110, 17], d: [-0.01, 1, -0.02], lh: 0, sl: -16, ...empty }],
      { ...war, ...edge, h: [0, -9, -3], g: [-23, 115, -10.5], d: [0.11, 0.06, 0.99], lh: 1, ld: 49 }, { g: [-20, 110, 20], d: [-0.02, 0.995, -0.10], lh: 0, sl: -18, ...empty },
      (r) => [cut(r, { ...drawn, g: [-24, 118, -25], d: [0.11, 0.04, 0.99], ld: 54, er: 0.15 }, { ...drive, g: [-19, 122, 19], d: [0.09, 0.0, 1], ld: 37 }, { ...drive, h: [1, -13, 11], g: [-20, 120, 7], d: [0.10, 0.02, 0.99], ld: 43 }, [0.22, 0.45, 0.60])]);
    M.pike.brace = K(M.pike.ready, { h: [0, -23, 1], hr: [0.03, -0.46, 0], g: [-22, 100, -13], d: [0.11, 0.42, 0.90], ld: 50, s: [0.17, -0.30, 0], hd: [0.05, -0.10, 0] });
    make("spear", [{ g: [-28, 101, 15], d: [0.01, 1, 0.01], ...low }, { g: [-27, 102, 17], d: [-0.03, 1, 0.03], ...low, s: [0.05, -0.05, 0] }],
      { ...war, g: [-32, 116, 3], d: [0.13, 0.12, 0.98], ...guard }, { g: [-25, 113, 17], d: [-0.08, 0.92, -0.38], ...side },
      (r) => [
        cut(r, { ...back, g: [-34, 118, -18], d: [0.15, 0.08, 0.99], o: [5, 130, 37] }, { ...lunge, s: [0.22, 0.38, 0.03], g: [-10, 131, 66], d: [0.04, 0.0, 1], o: [23, 131, 25], n: [0.72, 0.18, 0.67] }, { ...lunge, g: [-14, 124, 42], d: [0.05, 0.04, 1], o: [21, 131, 27], n: [0.55, 0.05, 0.84] }, [0.22, 0.45, 0.55]),
        // over the shield rim, thumb towards the butt
        cut(r, { ...back, g: [-34, 158, -8], d: [0.14, -0.05, 0.99], rl: Math.PI, er: 0.2, o: [6, 130, 37] }, { ...lunge, s: [0.24, 0.36, 0], g: [-11, 153, 56], d: [0.05, -0.20, 0.98], rl: Math.PI, o: [23, 131, 25], n: [0.72, 0.18, 0.67] }, { ...lunge, g: [-14, 148, 34], d: [0.07, -0.26, 0.96], rl: Math.PI, o: [21, 131, 27], n: [0.55, 0.05, 0.84] }, [0.22, 0.45, 0.55]),
      ]);
    M.spear.brace = K(M.spear.ready, { h: [0, -21, 3], g: [-32, 100, -4], d: [0.13, 0.34, 0.93], o: [10, 128, 38], n: [0.20, 0.26, 0.94], s: [0.18, -0.14, 0] });
    M.one.brace = K(M.one.ready, { h: [0, -18, 3], g: [-34, 122, 8], d: [-0.10, 0.70, 0.70], o: [10, 128, 38], n: [0.20, 0.26, 0.94], s: [0.18, -0.14, 0] });
    // Bows. o is the bow fist, n where the arrow points, ol the cant of the bow. The man stands sideways to the mark.
    const archer = { h: [0, -3, -2], hr: [0, -0.66, 0], s: [0, -0.30, 0], hd: [0.02, 0.0, 0], fl: [6, 8.5, 20, 0, -0.35], fr: [-7, 8.5, -20, 0, -1.25], ws: 1 };
    make("bow", [{ g: [-29, 90, 9], d: [0, 0.2, 1], o: [31, 90, 10], n: [-0.97, -0.20, 0.05], ol: 1.36 }],
      { ...archer, g: [-10, 122, 22], o: [9, 115, 43], n: [-0.16, -0.36, 0.92], ol: 0.95, rh: 1, er: 0.3 }, { g: [-29, 98, 14], d: [0, 0.2, 1], o: [32, 95, 11], n: [-0.95, -0.24, 0.10], ol: 1.34 }, () => []);
    M.bow.aim = K(M.bow.ready, { h: [0, -3, -1], s: [-0.07, -0.52, 0], hr: [0, -0.84, 0], hd: [-0.03, -0.02, -0.05], o: [-5, 154, 70], n: [0, 0.16, 0.99], ol: 0.12, dr: 1, rh: 1, er: 0.32, el: 0.05, g: [-6, 157, 6] });
    M.bow.loose = K(M.bow.aim, { dr: 0, rh: 0, g: [-13, 157, -9], d: [0, 1, 0.1], er: 0.3, s: [-0.09, -0.56, 0] });
    M.bow.reach = K(M.bow.ready, { g: [-13, 162, -25], d: [-0.40, 0.8, 0.46], rh: 0, o: [8, 114, 42], n: [-0.20, -0.38, 0.90], ol: 1.12, er: 0.3 });
    M.bow.reachLow = K(M.bow.ready, { g: [-11, 113, -29], d: [-0.49, 0.8, 0.34], rh: 0, o: [8, 114, 42], n: [-0.20, -0.38, 0.90], ol: 1.12 });
    // round the shoulder, not through it
    M.bow.mid = K(M.bow.reach, { g: [-32, 148, 0], d: [-0.2, 0.7, 0.7], er: 0.45 }), M.bow.midLow = K(M.bow.reachLow, { g: [-33, 122, 0], d: [-0.2, 0.7, 0.7] });
    M.bow.nock = K(M.bow.ready, { rh: 1, o: [7, 123, 46], n: [-0.04, -0.26, 0.96], ol: 0.62, er: 0.35 });
    // Crossbow and hand gun: the butt in the hollow of the right shoulder, the cheek on the stock
    const up = Math.PI, shoulder = { ...archer, hr: [0.02, -0.62, 0], s: [0.05, -0.44, 0], fl: [9, 8.5, 21, 0, -0.10], fr: [-9, 8.5, -20, 0, -1.15] };
    make("xbow", [{ g: [-21, 106, 27], d: [0.62, 0.40, 0.68], rl: up, sl: -13, lh: 1, ld: 24, dr: 1 }, { g: [-18, 110, 27], d: [0.45, 0.72, 0.53], rl: up, sl: -13, lh: 1, ld: 22, dr: 1 }],
      { ...shoulder, g: [-19, 130, 28], d: [0.12, -0.16, 0.98], rl: up, sl: -13, lh: 1, ld: 26, dr: 1 }, { g: [-19, 111, 28], d: [0.42, 0.76, 0.50], rl: up, sl: -13, lh: 1, ld: 19, dr: 1 }, () => []);
    M.xbow.aim = K(M.xbow.ready, { g: [-10, 148, 35.5], d: [0.06, 0.05, 1], hd: [0.05, -0.04, -0.16], er: 0.22, h: [0, -4, 0] });
    M.xbow.kick = K(M.xbow.aim, { g: [-11, 150, 25], d: [0.03, 0.13, 0.99], s: [-0.04, -0.48, 0], dr: 0 });
    M.xbow.down = K(knRest, { h: [0, -19, -9], hr: [0.22, 0, 0], s: [0.55, 0, 0], hd: [0.42, 0, 0], g: [-2, 88, 15], d: [0.05, -0.97, 0.22], ws: 1, rl: up, sl: -13, lh: 1, ld: 23, dr: 0, fl: [8, 8.5, 18, 0, 0.1], fr: [-13, 8.5, -8, 0, -0.4] });
    M.xbow.pull = K(M.xbow.down, { h: [0, -7, -6], hr: [0.10, 0, 0], s: [0.32, 0, 0], hd: [0.28, 0, 0], g: [-2, 85, 17], sl: -26, dr: 1 });
    make("gun", [{ g: [-17, 106, 25], d: [0.48, 0.77, 0.42], rl: up, sl: -13, lh: 1, ld: 26 }, { g: [-27, 106, 16], d: [0.0, 0.93, -0.36], rl: up, sl: -13, lh: 0, ...empty }],
      { ...shoulder, g: [-19, 128, 25], d: [0.12, 0.06, 0.99], rl: up, sl: -13, lh: 1, ld: 32 }, { g: [-16, 130, 27], d: [-0.08, 0.76, -0.65], rl: up, sl: -13, lh: 0, ...empty }, () => []);
    M.gun.aim = K(M.gun.ready, { g: [-10, 147, 34.5], d: [0.06, 0.03, 1], hd: [0.05, -0.04, -0.16], er: 0.35, h: [0, -4, 0] });
    M.gun.kick = K(M.gun.aim, { g: [-9, 150, 22], d: [0.07, 0.17, 0.98], s: [-0.10, -0.52, 0] });
    M.gun.down = K(knRest, { h: [0, -4, -2], s: [0.16, 0.1, 0], hd: [0.30, 0, 0], g: [-3, 80, 34], d: [0.05, 0.99, 0.08], rl: up, lh: 1, ld: 46, sl: 16 });
    M.gun.pull = K(M.gun.down, { ld: 32, s: [0.22, 0.1, 0] });
    make("sling", [{ g: [-29, 92, 10], d: [0, 1, 0.1], ...low }], { ...war, g: [-26, 146, 8], d: [0, 1, 0.1], ...guard }, { g: [-29, 100, 14], d: [0, 1, 0.1], ...side }, () => []);
    make("falcon", [{ g: [-29, 90, 10], d: [0, 0, 1], o: [18, 118, 33], n: [-0.2, 0, 1] }], { h: [0, -3, 0], g: [-14, 109, 24], d: [0.7, 0.1, 0.7], o: [15, 126, 39], n: [-0.1, 0, 1], hr: [0.02, -0.12, 0], fl: [11, 8.5, 12, 0, 0.1], fr: [-11, 8.5, -12, 0, -0.5] }, { g: [-29, 100, 14], d: [0, 0, 1], o: [19, 118, 31], n: [-0.2, 0, 1] },
      (r) => [cut(r, { o: [15, 108, 28], s: [0.10, -0.2, 0], h: [0, -7, -4] }, { o: [10, 148, 50], s: [-0.06, 0.15, 0], h: [0, -3, 4] }, { o: [12, 142, 47], s: [0, 0.1, 0] })]);
    // the owner: elbow up, forearm at a right angle to the upper arm. The upper arm lies back from the shoulder at its own height, the forearm
    // stands on it, the hand is by the ear and the shaft level. Then the foot, the hips and the breast go, the elbow after them, the hand last.
    make("throw", [{ g: [-29, 90, 9], d: [0.02, 0.07, 1], sl: 12, ...low }], { ...war, hr: [0.02, -0.46, 0], s: [0.02, -0.34, -0.03], fr: [-12, 8.5, -21, 0, -1.0], g: [-32, 175, -27], d: [0.08, 0.05, 1], sl: 12, rl: up, er: 0.5, ...guard }, { g: [-29, 92, 9], d: [0.02, 0.09, 0.99], sl: 12, ...side },
      (r) => [cut(r, { ...back, h: [-3, -10, -14], hr: [-0.04, -0.62, 0], s: [-0.14, -0.50, -0.06], g: [-37, 174, -27], d: [0.09, 0.07, 0.99], rl: up, er: 0.55, o: [6, 136, 40] }, { ...lunge, h: [2, -13, 15], s: [0.26, 0.46, 0.04], g: [-28, 171, 50], d: [0.03, -0.02, 1], rl: up, er: 0.55, o: [28, 131, 14], n: [0.85, 0, 0.5] }, { ...lunge, h: [2, -17, 15], s: [0.44, 0.64, 0], g: [6, 110, 48], d: [0.4, -0.4, 0.82], rl: up, o: [29, 131, 11], n: [0.9, 0, 0.4] }, [0.24, 0.43, 0.62])]);
    make("banner", [{ g: [-26, 104, 19], d: [0.0, 1, 0.02], ...empty, n: [0.1, -0.35, 0.93] }, { g: [-1, 104, 30], d: [0.03, 0.99, 0.05], lh: 1, ld: 28 }], { ...war, h: [0, -4, 0], g: [-10, 107, 28], d: [0.05, 0.99, 0.08], lh: 1, ld: 30 }, { g: [-26, 108, 22], d: [0.02, 0.99, 0.12], lh: 0, ...empty },
      (r) => [cut(r, { ...back, g: [-16, 110, 24], d: [0.24, 0.95, 0.20], lh: 1, ld: 30 }, { ...lunge, hr: [0.10, -0.24, 0], s: [0.22, -0.12, 0], g: [-15, 114, 32], d: [0.30, 0.86, 0.40], lh: 1, ld: 30 }, { ...lunge, hr: [0.10, -0.24, 0], s: [0.22, -0.12, 0], g: [-15, 112, 32], d: [0.30, 0.87, 0.38], lh: 1, ld: 30 })]);
    make("staff", [{ g: [-28, 108, 17], d: [0.01, 1, 0.01], ...empty }, { g: [-27, 110, 18], d: [-0.02, 1, 0.03], ...empty, s: [0.05, 0.06, 0] }], { h: [0, -3, 0], ws: 1, g: [-14, 110, 29], d: [0.20, 0.91, 0.36], er: 0.3, lh: 1, ld: 30, o: [20, 124, 36], n: [0, -0.5, 0.8], hr: [0, -0.25, 0], s: [0.06, -0.15, 0], fl: [11, 8.5, 12, 0, 0.1], fr: [-11, 8.5, -12, 0, -0.5] }, { g: [-27, 110, 21], d: [0.0, 0.99, 0.12], ...empty },
      (r) => [cut(r, { ...back, hr: [-0.02, -0.40, 0], s: [-0.06, -0.24, 0], g: [-16, 116, 22], d: [0.04, 0.95, -0.30], lh: 1, ld: 30 }, { ...lunge, hr: [0.10, -0.34, 0], s: [0.22, -0.16, 0], g: [-22, 116, 20], d: [0.16, 0.22, 0.96], lh: 1, ld: 34 }, { ...lunge, hr: [0.10, -0.34, 0], s: [0.32, -0.12, 0], g: [-22, 112, 18], d: [0.16, 0.06, 0.99], lh: 1, ld: 34 })]);
    M.staff.heal = K(M.staff.ready, { lh: 0, ws: 0, s: [-0.05, 0, 0], hd: [-0.12, 0, 0], g: [-29, 99, 24], d: [0.02, 1, 0.03], o: [22, 154, 38], n: [0, -0.2, 0.98] });
    make("tool", [{ g: [-26, 112, 18], d: [-0.16, 0.80, -0.58], ...empty }, { g: [-29, 90, 11], d: [-0.08, -0.60, 0.80], ...empty }], { ...war, h: [0, -4, 0], g: [-17, 122, 27], d: [-0.30, 0.93, 0.05], lh: 1, ld: -22 }, { g: [-26, 112, 18], d: [-0.16, 0.80, -0.58], ...empty },
      (r) => [cut(r, { ...back, g: [-20, 162, 4], d: [-0.08, 0.36, -0.93], lh: 1, ld: -20 }, { ...lunge, hr: [0.10, -0.12, 0], s: [0.34, -0.16, 0], g: [0, 126, 47], d: [-0.04, 0.10, 0.99], lh: 1, ld: -20 }, { ...lunge, hr: [0.10, -0.12, 0], s: [0.44, -0.12, 0], g: [4, 100, 45], d: [-0.02, -0.5, 0.87], lh: 1, ld: -20 })]);
    // The crew of an engine: arms straight against the bar, weight in the legs
    const shove = { h: [0, -10, -5], hr: [0.12, 0, 0], s: [0.32, 0, 0], hd: [0.02, 0, 0], lh: 1, ld: 26, fl: [9, 8.5, 12, 0, 0.1], fr: [-10, 8.5, -24, 0.42, -0.2] };
    make("push", [{ ...shove, h: [0, -4, -2], hr: [0.04, 0, 0], s: [0.20, 0, 0] }], shove, shove, (r) => [cut(r, { h: [0, -6, -10], s: [0.14, 0, 0] }, { h: [0, -14, 2], s: [0.44, 0, 0], hd: [0.1, 0, 0] }, { h: [0, -10, -2], s: [0.36, 0, 0] })]);
    M.tool.lift = K(M.tool.ready, { h: [-1, -4, -7], s: [-0.10, -0.28, 0], hd: [0.2, 0.08, 0], hr: [0.03, -0.40, 0], g: [-16, 162, 9], d: [-0.44, 0.44, -0.78], lh: 1, ld: -20, er: 0.2 });
    M.tool.hit = K(M.tool.ready, { h: [0, -19, 3], hr: [0.14, -0.20, 0], s: [0.52, -0.10, 0], hd: [0.32, 0, 0], g: [-1, 98, 48], d: [0.05, -0.30, 0.95], lh: 1, ld: -20 });
    // Riders
    const seat = { h: [0, 0, 0], hr: [0, 0, 0], s: [0.02, 0, 0], hd: [-0.06, 0, 0] }, rideShield = { o: [24, 128, 24], n: [0.72, 0.04, 0.70] };
    for (const [name, m] of Object.entries({ ...M })) {
      const f = (P, more) => { const q = K(P, more); q[0] = q[1] = q[2] = 0, q[3] *= 0.3; const y = q[4], a = name === "bow" ? 0.26 : 0.35; q[4] = y * a, q[7] += y * (0.35 - a), q[5] = 0; return q; }; // (an archer turns in the waist: his thighs lie on the horse)
      M["r-" + name] = { stand: m.stand.map((P) => f(P, seat)), ready: f(m.ready, {}), march: f(m.march, seat), moves: m.moves.map((k) => k.map(([t, P]) => [t, P && f(P, {})])), ...Object.fromEntries(["aim", "loose", "reach", "reachLow", "mid", "midLow", "nock", "kick", "down", "pull", "brace", "heal"].filter((k) => m[k]).map((k) => [k, f(m[k], {})])) };
    }
    const R = M["r-one"], ride = (set, k = rideShield) => K(knRest, { ...seat, ...k, ...set });
    R.stand = [ride({ g: [-29, 114, 20], d: [-0.14, 0.86, -0.49] }), ride({ g: [-34, 104, 20], d: [-0.16, 0.62, 0.77] })], R.march = ride({ g: [-30, 111, 19], d: [-0.16, 0.86, -0.48] }), R.ready = ride({ g: [-36, 136, 8], d: [-0.22, 0.90, -0.36], s: [0.12, -0.12, 0] });
    R.moves = [
      cut(R.ready, { g: [-36, 163, -8], d: [-0.24, 0.36, -0.90], s: [-0.04, -0.45, 0.02], hd: [0.05, 0.1, 0], er: 0.3 }, { g: [-30, 122, 42], d: [-0.10, -0.05, 0.99], s: [0.36, 0.28, -0.18], hd: [0.1, 0, 0] }, { g: [-38, 98, 14], d: [-0.24, -0.80, -0.40], s: [0.36, 0.22, -0.22], hd: [0.1, 0, 0] }),
      cut(R.ready, { g: [-46, 146, -10], d: [-0.62, 0.45, -0.64], s: [0, -0.55, 0] }, { g: [-28, 124, 46], d: [-0.05, 0.0, 1], s: [0.32, 0.2, -0.12] }, { g: [6, 128, 44], d: [0.8, 0.2, 0.55], s: [0.26, 0.5, 0] }),
    ];
    M["r-baton"] = { ...R, ready: ride({ g: [-32, 122, 26], d: [-0.05, 0.65, 0.76] }), stand: [ride({ g: [-30, 106, 22], d: [-0.05, 0.75, 0.66] })], march: ride({ g: [-30, 106, 22], d: [-0.05, 0.75, 0.66] }) };
    // An arrow is laid on over the neck of the horse, not through it. The upper limb leans a little to his right: it never goes out to the left
    for (const k of ["ready", "nock", "reach", "reachLow", "mid", "midLow"]) { const P = M["r-bow"][k]; M["r-bow"][k] = K(P, { o: [P[29] + 2, P[30] + 8, P[31] - 3], n: [-0.12, -0.08, 0.99], ol: -0.3 }); }
    M["r-lance"] = { stand: [ride({ g: [-34, 112, 14], d: [-0.05, 0.99, 0.08] }), ride({ g: [-33, 115, 15], d: [-0.08, 0.99, -0.02] })], march: ride({ g: [-33, 113, 14], d: [-0.07, 0.985, -0.12] }), ready: ride({ g: [-31, 119, 9], d: [0.08, 0.34, 0.94], s: [0.14, -0.1, 0] }) };
    M["r-lance"].charge = ride({ g: [-31, 118, 8], d: [0.14, 0.0, 0.99], s: [0.32, -0.12, 0], hd: [-0.06, 0.05, 0], o: [17, 130, 32], n: [0.5, 0.05, 0.86], ws: 1 });
    const L = M["r-lance"]; L.moves = [cut(L.charge, { g: [-35, 118, -16], d: [0.13, 0.02, 0.99], s: [0.02, -0.52, 0], er: 0.35 }, { g: [-24, 121, 41], d: [0.07, -0.07, 1], s: [0.42, 0.26, 0] }, { g: [-28, 118, 20], d: [0.10, -0.06, 0.99], s: [0.36, 0.06, 0] }) /* (from the saddle: drawn back with the shoulder, driven through with the trunk) */];
    M["r-spear"] = { ...L, stand: [ride({ g: [-34, 114, 14], d: [-0.04, 1, 0.02] })] }, M["r-pole"] = { ...L, stand: [ride({ g: [-34, 114, 14], d: [-0.04, 1, 0.02] })] };
    M.lance = M["r-lance"];
    for (const n of ["bow", "xbow", "gun"]) for (const k of ["stand", "march"]) { const q = M["r-" + n]; k === "stand" ? q.stand = q.stand.map((P) => K(P, { hr: [0, 0, 0] })) : 0; }
    for (const m of Object.values(M)) for (const k of m.moves) k[0][1] ??= m.ready, k[k.length - 1][1] ??= m.ready;
    return M;
  })();

  // ----- Bones -----
  // Bind frames of every bone: which way its length and its side point
  function knBind(J, chain) {
    const F = new Float32Array(J.length * 9);
    J.forEach((p, i) => { F.set([1, 0, 0, 0, 1, 0, 0, 0, 1], i * 9); });
    for (const [i, j] of chain) { const a = J[i], b = J[j]; let y = [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; const l = Math.hypot(...y); y = y.map((v) => v / l); let x = [1 - y[0] * y[0], -y[0] * y[1], -y[0] * y[2]]; const m = Math.hypot(...x); x = x.map((v) => v / m); F.set([...x, ...y, x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], i * 9); }
    return F;
  }
  var knManBind = knBind(knJoint, [[5, 6], [6, 7], [7, 6].reverse(), [8, 9], [9, 10], [11, 12], [12, 13], [14, 15], [15, 16]].filter(([a, b]) => a < b));
  knManBind.set(knManBind.subarray(54, 63), 63), knManBind.set(knManBind.subarray(81, 90), 90);
  for (const b of Object.values(knBeast)) { b.bind = knBind(b.joint, [[6, 7], [7, 8], [9, 10], [10, 11], [12, 13], [13, 14], [15, 16], [16, 17]]); b.len = [6, 7, 12, 13].map((i) => { const p = b.joint[i], q = b.joint[i + 1]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); }); }
  var knR = Array.from({ length: 8 }, () => new Float32Array(9)), knV = Array.from({ length: 24 }, () => new Float32Array(3)), knF = new Float32Array(knN), knQ = new Float32Array(knN);
  function knEuler(M, p, y, r) { // Ry * Rx * Rz, columns first
    const cx = Math.cos(p), sx = Math.sin(p), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(r), sz = Math.sin(r);
    M[0] = cy * cz + sy * sx * sz, M[1] = cx * sz, M[2] = -sy * cz + cy * sx * sz, M[3] = -cy * sz + sy * sx * cz, M[4] = cx * cz, M[5] = sy * sz + cy * sx * cz, M[6] = sy * cx, M[7] = -sx, M[8] = cy * cx;
    return M;
  }
  function knMul(O, A, B) { for (let c = 0; c < 9; c += 3) { const x = B[c], y = B[c + 1], z = B[c + 2]; O[c] = A[0] * x + A[3] * y + A[6] * z, O[c + 1] = A[1] * x + A[4] * y + A[7] * z, O[c + 2] = A[2] * x + A[5] * y + A[8] * z; } return O; }
  // out = p + R (a - b)
  function knGo(o, p, R, a, b) { const x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; o[0] = p[0] + R[0] * x + R[3] * y + R[6] * z, o[1] = p[1] + R[1] * x + R[4] * y + R[7] * z, o[2] = p[2] + R[2] * x + R[5] * y + R[8] * z; return o; }
  function knPut(B, i, R, p, J) { // columns R, joint at p
    const k = i * 12, a = J[0], b = J[1], c = J[2];
    B[k] = R[0], B[k + 1] = R[3], B[k + 2] = R[6], B[k + 3] = p[0] - (R[0] * a + R[3] * b + R[6] * c);
    B[k + 4] = R[1], B[k + 5] = R[4], B[k + 6] = R[7], B[k + 7] = p[1] - (R[1] * a + R[4] * b + R[7] * c);
    B[k + 8] = R[2], B[k + 9] = R[5], B[k + 10] = R[8], B[k + 11] = p[2] - (R[2] * a + R[5] * b + R[8] * c);
  }
  var knT = new Float32Array(9);
  function knPutFrame(B, i, X, Y, Z, p, J, F, f) { // new axes X Y Z against the bind axes F
    const R = knT, x0 = X[0], x1 = X[1], x2 = X[2], y0 = Y[0], y1 = Y[1], y2 = Y[2], z0 = Z[0], z1 = Z[1], z2 = Z[2];
    for (let c = 0; c < 9; c += 3, f++) { const a = F[f], b = F[f + 3], e = F[f + 6]; R[c] = x0 * a + y0 * b + z0 * e, R[c + 1] = x1 * a + y1 * b + z1 * e, R[c + 2] = x2 * a + y2 * b + z2 * e; }
    knPut(B, i, R, p, J);
  }
  var knUnit = (v) => { const x = v[0], y = v[1], z = v[2], q = x * x + y * y + z * z, l = q > 0 ? 1 / Math.sqrt(q) : 1; v[0] = x * l, v[1] = y * l, v[2] = z * l; return v; }, knCross = (o, a, b) => { const x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0]; o[0] = x, o[1] = y, o[2] = z; return o; }, knDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  // Two bones from S to T. pole: where the joint points. sign +1 knee, -1 elbow or hock. T is pulled in when out of reach.
  var knKx_ = new Float32Array(3), knKy_ = new Float32Array(3), knKz_ = new Float32Array(3), knKe_ = new Float32Array(3), knKd_ = new Float32Array(3);
  // While a man falls no joint goes into the earth: knees and elbows turn aside. knFloor: height of the ground, null: none.
  var knFloor = null, knAbU = new Float32Array(3), knAbS = new Float32Array(3);
  function knAbove(p, d, need) {
    if (p[1] >= need) return;
    const U = knAbU, S = knAbS, top = Math.sqrt(Math.max(1e-4, 1 - d[1] * d[1]));
    U[0] = -d[0] * d[1] / top, U[1] = top, U[2] = -d[2] * d[1] / top, knCross(S, U, d);
    const c = Math.min(1, need / top), s = Math.sqrt(1 - c * c) * (knDot(p, S) < 0 ? -1 : 1);
    for (let i = 0; i < 3; i++) p[i] = U[i] * c + S[i] * s;
  }
  function knChain(B, i, S, T, l1, l2, px, py, pz, sign, J, F, off = 0) {
    knKd_[0] = T[0] - S[0], knKd_[1] = T[1] - S[1], knKd_[2] = T[2] - S[2];
    let l = Math.sqrt(knKd_[0] * knKd_[0] + knKd_[1] * knKd_[1] + knKd_[2] * knKd_[2]) || 1e-3;
    const max = (l1 + l2) * 0.9985, min = Math.abs(l1 - l2) + 3;
    knKd_[0] /= l, knKd_[1] /= l, knKd_[2] /= l;
    if (l > max || l < min) l = l > max ? max : min, T[0] = S[0] + knKd_[0] * l, T[1] = S[1] + knKd_[1] * l, T[2] = S[2] + knKd_[2] * l;
    const a = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), q = px * knKd_[0] + py * knKd_[1] + pz * knKd_[2];
    knKe_[0] = px - knKd_[0] * q, knKe_[1] = py - knKd_[1] * q, knKe_[2] = pz - knKd_[2] * q, knUnit(knKe_), knFloor !== null && knAbove(knKe_, knKd_, (knFloor + 7.5 - S[1] - knKd_[1] * a) / Math.max(1, h)), knCross(knKx_, sign > 0 ? knKe_ : knKd_, sign > 0 ? knKd_ : knKe_);
    const ex = S[0] + knKd_[0] * a + knKe_[0] * h, ey = S[1] + knKd_[1] * a + knKe_[1] * h, ez = S[2] + knKd_[2] * a + knKe_[2] * h;
    knKy_[0] = (S[0] - ex) / l1, knKy_[1] = (S[1] - ey) / l1, knKy_[2] = (S[2] - ez) / l1, knCross(knKz_, knKx_, knKy_), knPutFrame(B, i + off, knKx_, knKy_, knKz_, S, J[i], F, i * 9);
    knKe_[0] = ex, knKe_[1] = ey, knKe_[2] = ez;
    knKy_[0] = (ex - T[0]) / l2, knKy_[1] = (ey - T[1]) / l2, knKy_[2] = (ez - T[2]) / l2, knCross(knKz_, knKx_, knKy_), knPutFrame(B, i + 1 + off, knKx_, knKy_, knKz_, knKe_, J[i + 1], F, (i + 1) * 9);
  }
  // ----- Arms -----
  // Where the elbow of a man goes when his hand is in some direction from the shoulder, in the frame of the chest:
  // [outward, up, forward] of the hand, then the same of the elbow. In between the nearest of these mix.
  var knElbow = new Float32Array([
    [0.15, -1, 0.1, 0.35, 0, -1], [0.1, -0.7, 0.7, 0.55, -0.45, -0.75], [0, 0, 1, 0.62, -0.85, 0], [0, 0.5, 0.87, 0.72, -0.62, 0.3], [0, 0.87, 0.5, 0.80, -0.30, 0.6], [0.1, 1, 0, 0.70, 0, 0.75], [0, 0.7, -0.7, 0.62, 0.5, 0.6],
    [-0.7, 0, 0.7, 0.62, -0.85, 0.35], [-0.8, -0.45, 0.4, 0.62, -0.55, -0.35], [-0.6, -0.8, 0.1, 0.80, -0.2, -0.62], [-0.65, 0.7, 0.3, 0.68, 0.2, 0.7], [1, 0, 0.1, 0.1, -0.75, -0.65], [0.7, 0, 0.7, 0.42, -0.82, -0.3], [0.7, -0.7, 0, 0.2, -0.2, -0.95],
    [0.7, 0.7, 0, 0.45, -0.60, 0.2], [0.1, -0.7, -0.7, 0.62, 0.35, -0.7], [0, 0, -1, 0.9, 0.35, 0], [0.7, 0, -0.7, 0.45, -0.25, -0.5],
  ].flatMap((q) => { const l = Math.hypot(q[0], q[1], q[2]), m = Math.hypot(q[3], q[4], q[5]); return [q[0] / l, q[1] / l, q[2] / l, q[3] / m, q[4] / m, q[5] / m]; }));
  // The same field on the unfolded octahedron of all directions, 40 by 40 cells: one look instead of a sum over all poses
  var knElbowN = 40, knElbowMap = (() => {
    const N = knElbowN, W = knElbow, O = new Float32Array((N + 1) * (N + 1) * 3);
    for (let j = 0, o = 0; j <= N; j++) for (let i = 0; i <= N; i++, o += 3) {
      let u = i / N * 2 - 1, v = j / N * 2 - 1, y = 1 - Math.abs(u) - Math.abs(v), a = 0, b = 0, c = 0;
      if (y < 0) { const t = (1 - Math.abs(v)) * (u < 0 ? -1 : 1); v = (1 - Math.abs(u)) * (v < 0 ? -1 : 1), u = t; }
      const l = Math.hypot(u, y, v);
      for (let e = 0; e < W.length; e += 6) { let q = (W[e] * u + W[e + 1] * y + W[e + 2] * v) / l; if (q > 0) q *= q, q *= q, a += W[e + 3] * q, b += W[e + 4] * q, c += W[e + 5] * q; }
      const m = 1 / Math.sqrt(a * a + b * b + c * c + 1e-6); O[o] = a * m, O[o + 1] = b * m, O[o + 2] = c * m;
    }
    return O;
  })();
  var knHx_ = new Float32Array(3), knHy_ = new Float32Array(3), knHz_ = new Float32Array(3), knHt_ = new Float32Array(3), knHe_ = new Float32Array(3), knHd_ = new Float32Array(3), knHp_ = new Float32Array(3), knHq_ = new Float32Array(3), knPalm = 5.6;
  var knArm1 = Math.hypot(6.9, 27.6), knArm2 = Math.hypot(6.3, 25.2);
  // One arm from the shoulder S to a fist at G round a bar along D. k: 1 left, -1 right. R: the chest. up: 0 to 1 lifts the
  // elbow. edge: where the knuckles would like to look. flat: what the forearm should lie across (D for a bar, the face of a
  // shield for a strap), pull how strongly. turned: thumb towards the butt. The grip G gives way when it is out of reach.
  // Leaves the elbow in knHe_, the wrist in knHt_ and the hand's own up in knHy_.
  var knMemo = null, knSwing = 0, knSwingC = 1, knSwingS = 0, knSwingE = 1; // how far an elbow may swing round between two pictures, 0: as far as it likes (C, S: its cosine and sine), and the share of its way it goes in one
  function knArm(B, k, S, G, D, up, R, { edge = null, flat = D, pull = 0.6, turned = 0, strap = 0, at = null, was = null, ww = 0 } = {}) {
    const i = k > 0 ? 5 : 8, T = knHt_, Y = knHy_, E = knHe_, d = knHd_, p = knHp_, l1 = knArm1, l2 = knArm2, F = knManBind, W = knElbowMap;
    let px = 0, pz = 0, q, l, y0 = 9, y1 = 0, y2 = 0;
    // The hand starts from where it was a moment ago, so one round is enough most of the time
    const M = knMemo, o = k > 0 ? 0 : 3;
    if (M && M[o] + M[o + 1] + M[o + 2] !== 0) y0 = Y[0] = M[o], y1 = Y[1] = M[o + 1], y2 = Y[2] = M[o + 2]; else for (let c = 0; c < 3; c++) Y[c] = S[c] - G[c];
    if (!strap) q = knDot(Y, D), Y[0] -= D[0] * q, Y[1] -= D[1] * q, Y[2] -= D[2] * q;
    knUnit(Y);
    const most = knCoarse && M ? 2 : 4, calm = knCoarse ? 4e-3 : 4e-4;
    for (let n = 0; n < most; n++) {
      T[0] = G[0] + Y[0] * knPalm, T[1] = G[1] + Y[1] * knPalm, T[2] = G[2] + Y[2] * knPalm;
      d[0] = T[0] - S[0], d[1] = T[1] - S[1], d[2] = T[2] - S[2], l = Math.sqrt(knDot(d, d)) || 1e-3, d[0] /= l, d[1] /= l, d[2] /= l;
      // Nobody reaches further than his arm, and no fist fits into its own shoulder
      const far = l > 53.6 ? 53.6 - l : l < 16 ? 16 - l : 0;
      if (far) l += far, G[0] += d[0] * far, G[1] += d[1] * far, G[2] += d[2] * far, T[0] += d[0] * far, T[1] += d[1] * far, T[2] += d[2] * far;
      const dx = (R[0] * d[0] + R[1] * d[1] + R[2] * d[2]) * k, dy = R[3] * d[0] + R[4] * d[1] + R[5] * d[2], dz = R[6] * d[0] + R[7] * d[1] + R[8] * d[2], a = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0.5, l1 * l1 - a * a));
      let x = 0, y = 0, z = 0;
      if (!at) {
        q = 1 / (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) + 1e-9); let u = dx * q, v = dz * q;
        if (dy < 0) { const t = (1 - Math.abs(v)) * (u < 0 ? -1 : 1); v = (1 - Math.abs(u)) * (v < 0 ? -1 : 1), u = t; }
        u = (u + 1) * 0.5 * knElbowN, v = (v + 1) * 0.5 * knElbowN; const i0 = Math.min(knElbowN - 1, u | 0), j0 = Math.min(knElbowN - 1, v | 0), e = (j0 * (knElbowN + 1) + i0) * 3, g = e + (knElbowN + 1) * 3; u -= i0, v -= j0;
        const a = (1 - u) * (1 - v), b = u * (1 - v), c = (1 - u) * v, h = u * v;
        x = W[e] * a + W[e + 3] * b + W[g] * c + W[g + 3] * h, y = W[e + 1] * a + W[e + 4] * b + W[g + 1] * c + W[g + 4] * h, z = W[e + 2] * a + W[e + 5] * b + W[g + 2] * c + W[g + 5] * h;
      }
      x = (x * (1 - up) + 0.55 * up + px) * k, y = y * (1 - up) + 0.80 * up, z = z * (1 - up) + 0.22 * up + pz;
      p[0] = R[0] * x + R[3] * y + R[6] * z, p[1] = R[1] * x + R[4] * y + R[7] * z, p[2] = R[2] * x + R[5] * y + R[8] * z;
      if (at) p[0] = at[0] - S[0], p[1] = at[1] - S[1], p[2] = at[2] - S[2]; else
      // The forearm would rather cross the bar than run along it
      q = knClamp(knDot(d, flat) * (l - a) / h, -1.2, 1.2) * pull, p[0] += flat[0] * q, p[1] += flat[1] * q, p[2] += flat[2] * q;
      was && (p[0] += (was[0] - p[0]) * ww, p[1] += (was[1] - p[1]) * ww, p[2] += (was[2] - p[2]) * ww);
      q = knDot(p, d), p[0] -= d[0] * q, p[1] -= d[1] * q, p[2] -= d[2] * q, knUnit(p), knFloor !== null && knAbove(p, d, (knFloor + 6 - S[1] - d[1] * a) / h);
      E[0] = S[0] + d[0] * a + p[0] * h, E[1] = S[1] + d[1] * a + p[1] * h, E[2] = S[2] + d[2] * a + p[2] * h;
      let free = true;
      if (n < most - 1 && !at) {
        // Elbow and forearm go round the body, not through it
        for (let t = 0; t < 0.5; t += 0.45) {
          const ex = E[0] + (T[0] - E[0]) * t - S[0], ey = E[1] + (T[1] - E[1]) * t - S[1], ez = E[2] + (T[2] - E[2]) * t - S[2], bx = (R[0] * ex + R[1] * ey + R[2] * ez) * k + 17.4, by = R[3] * ex + R[4] * ey + R[5] * ez, bz = R[6] * ex + R[7] * ey + R[8] * ez - 1;
          if (by < -62 || by > 4) continue;
          const u = bx / 24.6, v = bz / 19.6, w = Math.sqrt(u * u + v * v);
          w < 1 && (free = false, px += (Math.max(u, 0.15) / (w + 0.05)) * (1 - w) * 1.8, pz += (v / (w + 0.05)) * (1 - w) * 1.8);
        }
      }
      // The hand looks up its forearm, and a bar may lie a little aslant in the fist
      Y[0] = (E[0] - T[0]) / l2, Y[1] = (E[1] - T[1]) / l2, Y[2] = (E[2] - T[2]) / l2;
      if (!strap) {
        const s = knDot(Y, D); q = knClamp(s * 0.62, -0.46, 0.46);
        Y[0] -= D[0] * s, Y[1] -= D[1] * s, Y[2] -= D[2] * s;
        if (edge) { const e = 0.16 + 0.5 * s * s * s * s; Y[0] -= edge[0] * e, Y[1] -= edge[1] * e, Y[2] -= edge[2] * e; const r = knDot(Y, D); Y[0] -= D[0] * r, Y[1] -= D[1] * r, Y[2] -= D[2] * r; }
        knUnit(Y); const c = Math.sqrt(1 - q * q); Y[0] = Y[0] * c + D[0] * q, Y[1] = Y[1] * c + D[1] * q, Y[2] = Y[2] * c + D[2] * q;
      }
      // Settled: another round would not move the hand
      if ((Y[0] - y0) * (Y[0] - y0) + (Y[1] - y1) * (Y[1] - y1) + (Y[2] - y2) * (Y[2] - y2) < calm && free) break;
      y0 = Y[0], y1 = Y[1], y2 = Y[2];
    }
    M && (M[o] = Y[0], M[o + 1] = Y[1], M[o + 2] = Y[2]);
    // After the last turn of the hand the wrist moves a little: close the arm once more
    T[0] = G[0] + Y[0] * knPalm, T[1] = G[1] + Y[1] * knPalm, T[2] = G[2] + Y[2] * knPalm;
    d[0] = T[0] - S[0], d[1] = T[1] - S[1], d[2] = T[2] - S[2], l = Math.sqrt(knDot(d, d)) || 1e-3;
    if (l > 54.2 || l < 12) { const f = (l > 54.2 ? 54.2 : 12) / l - 1; for (let c = 0; c < 3; c++) G[c] += d[c] * f, T[c] += d[c] * f; l *= 1 + f, d[0] *= 1 + f, d[1] *= 1 + f, d[2] *= 1 + f; }
    d[0] /= l, d[1] /= l, d[2] /= l;
    const a = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    q = knDot(p, d), p[0] -= d[0] * q, p[1] -= d[1] * q, p[2] -= d[2] * q, knUnit(p), knFloor !== null && knAbove(p, d, (knFloor + 6 - S[1] - d[1] * a) / Math.max(1, h));
    if (M && !at) { // the elbow swings round, it does not jump
      const m = o + 6, x = M[m], y = M[m + 1], z = M[m + 2], w = knKe_;
      if (knSwing > 0 && x * x + y * y + z * z > 0.5) {
        w[0] = R[0] * x + R[3] * y + R[6] * z, w[1] = R[1] * x + R[4] * y + R[7] * z, w[2] = R[2] * x + R[5] * y + R[8] * z, q = knDot(w, d), w[0] -= d[0] * q, w[1] -= d[1] * q, w[2] -= d[2] * q, knUnit(w);
        if (knSwingE < 1 && knDot(w, p) > -0.7) { const e = knSwingE; p[0] = w[0] + (p[0] - w[0]) * e, p[1] = w[1] + (p[1] - w[1]) * e, p[2] = w[2] + (p[2] - w[2]) * e, knUnit(p); }
        if (knDot(w, p) < knSwingC) {
          const u = knCross(knKy_, d, w), c = knSwingC, s = knDot(u, p) < 0 ? -knSwingS : knSwingS;
          p[0] = w[0] * c + u[0] * s, p[1] = w[1] * c + u[1] * s, p[2] = w[2] * c + u[2] * s;
        }
      }
      M[m] = R[0] * p[0] + R[1] * p[1] + R[2] * p[2], M[m + 1] = R[3] * p[0] + R[4] * p[1] + R[5] * p[2], M[m + 2] = R[6] * p[0] + R[7] * p[1] + R[8] * p[2];
    }
    E[0] = S[0] + d[0] * a + p[0] * h, E[1] = S[1] + d[1] * a + p[1] * h, E[2] = S[2] + d[2] * a + p[2] * h;
    // The hinge of the elbow. Upper arm and forearm share the roll of the hand between shoulder, elbow and wrist.
    const X = knHx_, Z = knHz_, H = knKx_, u = knKy_, v = knKe_, w = knKz_;
    knCross(H, d, p), knUnit(H);
    u[0] = (S[0] - E[0]) / l1, u[1] = (S[1] - E[1]) / l1, u[2] = (S[2] - E[2]) / l1, v[0] = (E[0] - T[0]) / l2, v[1] = (E[1] - T[1]) / l2, v[2] = (E[2] - T[2]) / l2;
    // the way the upper arm would hang from the chest without any roll of its own
    const f = i * 9, bx = R[0] * F[f + 3] + R[3] * F[f + 4] + R[6] * F[f + 5], by = R[1] * F[f + 3] + R[4] * F[f + 4] + R[7] * F[f + 5], bz = R[2] * F[f + 3] + R[5] * F[f + 4] + R[8] * F[f + 5];
    X[0] = R[0] * F[f] + R[3] * F[f + 1] + R[6] * F[f + 2], X[1] = R[1] * F[f] + R[4] * F[f + 1] + R[7] * F[f + 2], X[2] = R[2] * F[f] + R[5] * F[f + 1] + R[8] * F[f + 2];
    q = knDot(X, u) / Math.max(0.08, 1 + bx * u[0] + by * u[1] + bz * u[2]), X[0] -= (bx + u[0]) * q, X[1] -= (by + u[1]) * q, X[2] -= (bz + u[2]) * q;
    q = knDot(X, H) < -0.6 ? 0.25 : 0.8, X[0] = X[0] * q + H[0], X[1] = X[1] * q + H[1], X[2] = X[2] * q + H[2], q = knDot(X, u), X[0] -= u[0] * q, X[1] -= u[1] * q, X[2] -= u[2] * q, knUnit(X), knCross(w, X, u), knPutFrame(B, i, X, u, w, S, knJoint[i], F, f);
    // the hand
    q = turned && !strap ? -1 : 1, Z[0] = D[0] * q, Z[1] = D[1] * q, Z[2] = D[2] * q;
    q = knDot(Z, Y), Z[0] -= Y[0] * q, Z[1] -= Y[1] * q, Z[2] -= Y[2] * q, knUnit(Z), knCross(X, Y, Z), knPutFrame(B, i + 2, X, Y, Z, T, knJoint[i + 2], F, f + 18);
    // the forearm, half way between hinge and hand
    q = knDot(X, v), X[0] -= v[0] * q, X[1] -= v[1] * q, X[2] -= v[2] * q, knUnit(X), q = knDot(X, H) < -0.7 ? 0.3 : 0.9;
    X[0] = X[0] * q + H[0], X[1] = X[1] * q + H[1], X[2] = X[2] * q + H[2], knUnit(X), knCross(w, X, v), knPutFrame(B, i + 1, X, v, w, E, knJoint[i + 1], F, f + 9);
  }
  // The collar bone: the shoulder goes up with a lifted hand, forward with a long reach and back with a drawn one
  function knShoulder(S, k, p, R, G) {
    const a = G[0] - p[0], b = G[1] - p[1], c = G[2] - p[2], x = (R[0] * a + R[1] * b + R[2] * c) * k, y = R[3] * a + R[4] * b + R[5] * c + 124, z = R[6] * a + R[7] * b + R[8] * c, q = knV[10];
    let u = 3.0 * knStep(126, 162, y) - 0.5 * knStep(110, 86, y), f = 2.8 * knStep(16, 52, z) - 2.4 * knStep(4, -24, z), n = -1.8 * knStep(4, -26, x);
    const l = Math.sqrt(u * u + f * f + n * n); if (l > 3.7) { const t = 3.7 / l; u *= t, f *= t, n *= t; }
    return q[0] = (17.4 + n) * k, q[1] = 142.4 + u, q[2] = -1 + f, knGo(S, p, R, q, knJoint[2]);
  }
