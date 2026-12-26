  // ===== Eras: other armies than the one of the west =====
  // An army is a book of what its men wear and carry. Cloth, webbing and tones are paint pots laid over rsPot while a piece is being built;
  // helmet, carrier and guns are builders of its own; what the book leaves out is as in the west. The movements are the same for all.
  // rsArmyOf says which army a man belongs to (from his number), rsField which print each side wears.
  var rsArmyOf = () => "west", rsArmyNow = "west", rsWearNow = null;
  function rsAs(army, pot, build) {
    const A = rsArmies[army] || {}, was = [{ ...rsPot }, rsTones, rsWebs, rsRags, rsArmyNow, rsWearNow];
    Object.assign(rsPot, A.pot, pot), rsTones = A.tones || rsTones, rsWebs = A.webs || rsWebs, rsRags = A.rags || rsRags, rsArmyNow = army, rsWearNow = pot || null;
    try { build(); } finally { for (const k in rsPot) k in was[0] || delete rsPot[k]; Object.assign(rsPot, was[0]), [, rsTones, rsWebs, rsRags, rsArmyNow, rsWearNow] = was; }
  }

  // ----- Guns of the east: magazine before the grip, wood or black plastic -----
  // Places as in rfGun, so every hold fits; the magazine is changed as on the marksman's rifle
  var rfAK = { butt: [0, -31, 4.2], muzzle: [0, 57, 8], bore: 8, sight: 17, grip: [0, 0, 0], fore: [0, 19.6, 1.4], back: [0, 18, 1.8], mag: [0, 11, -5], handle: [4.2, 5, 9], tilt: [0, -0.22, 0.975], foreTilt: [0, 0.12, 0.993], low: [[0, 57, 8], [0, -31, -4], [0, 15, -15]], pod: null, load: "magFront" };
  var rfUnder = (y, z) => ({ cup: 1, fore: [0, y, z], back: [0, y - 1.5, z], foreTilt: [0, 1, 0], foreWay: [1, 0, 0.1] }), rfAKwood = { ...rfAK, ...rfUnder(25.5, 6.3) }; // no upright grip in front: the hand lies under the wood
  var rfPK = { ...rfMG, heavy: 1 }, rfSV = { ...rfDMR, ...rfUnder(27, 6.6), pod: null, low: [[0, 78, 8], [0, -36, -4], [0, 13, -10]] };
  // The curved magazine: rows of its middle and how it leans, each lower and further forward
  function rfBanana(p, hex, foot, long = 1) {
    const f = p.far ? 1.2 : 1, C = [[0, -0.4, 9.4], [0, 0, 4.6], [0, 1.2, -0.4], [0, 3.2, -5.2], [0, 6.0, -9.6 * long]]; p.on(23).use("bone", hex), p.tube(C, [[1.35 * f, 3.0], [1.35 * f, 3.0], [1.35 * f, 3.0], [1.35 * f, 2.95], [1.35 * f, 2.8]], { seg: 8, up: [0, 1, 0], smooth: p.far ? 1 : 2 });
    if (p.far) return; p.use("bone", foot), p.at(0, 6.2, -9.9 * long, 0.55, 0, 0, () => p.box(0, 0, 0, 3.1, 6.4, 1.1)); p.use("bone", foot); for (const k of xe) p.tube(C.slice(1).map((q) => [k * 1.36, q[1] + 1.4, q[2]]), 0.28, { seg: 4 }), p.tube(C.slice(1).map((q) => [k * 1.36, q[1] - 1.2, q[2]]), 0.24, { seg: 4 }); p.use("brass", 0xb98f42), p.tube([[0, -2.4, 9.6], [0, 1.6, 9.9]], 0.5, { seg: 6, cap: "bt" });
  }
  // K: wood or plastic (furn), metal, mag, stock "wood" | "tube" | "fold", rail: a rail over all of it with a glass; else irons
  function rfAKOf(p, K) {
    const f = p.far ? 1.2 : 1, near = !p.far, Z = 8, metal = K.metal || 0x34383c, bright = 0x7f868b, mat = K.wood ? "wood" : "bone"; p.on(21);
    if (K.stock === "wood") p.use("wood", K.furn), rfBar(p, [[-30.6, 1.75 * f, -4.4, 8.2], [-28, 1.85 * f, -4.0, 8.6], [-20, 1.7 * f, -0.4, 8.7], [-13, 1.5 * f, 3.6, 8.8], [-10.6, 1.5 * f, 4.4, 8.8]], 1.1), p.use("steel", 0x596066), rfBar(p, [[-31.4, 1.7 * f, -4.6, 8.2], [-30.6, 1.85 * f, -4.7, 8.4]], 0.8);
    else if (K.stock === "fold") { p.use("steel", metal); p.tube([[0, -10.6, 7.6], [0, -29.6, 7.4]], 0.85 * f, { seg: 6 }), p.tube([[0, -10.8, 5.2], [0, -29.8, -2.6]], 0.75 * f, { seg: 6 }), p.use("steel", 0x24272a), rfBar(p, [[-31.2, 1.3 * f, -3.8, 8.6], [-29.4, 1.3 * f, -3.8, 8.6]], 0.6); near && (p.use("linen", 0x6a5f48), p.tube([[0, -14, 7.55], [0, -27, 7.4]], 1.35, { seg: 7 })); }
    else { p.use("steel", metal), p.tube([[0, -10.4, 7.4], [0, -25, 7.4]], 1.4 * f, { seg: 9 }); const S = [[-30.4, 1.9 * f, -3.6, 9.4], [-27, 2.0 * f, -2.6, 9.8], [-22.4, 2.0 * f, 2.4, 9.8], [-17.4, 1.9 * f, 5.0, 9.6]]; p.use("bone", K.furn), rfBarW(p, S, 0.8, 0x4c5154), p.use("bone", 0x1b1d1c), rfBar(p, [[-31.6, 1.8 * f, -3.6, 9.4], [-30.4, 1.95 * f, -3.9, 9.7]], 0.7); if (near) p.use(...rfHole), xe.forEach((k) => p.box(k * 1.95, -26.6, 2.8, 0.2, 2.4, 5.0)); }
    // The box of pressed steel, its round cover with ribs across, the long lever on the right
    const B = [[-11, 1.55 * f, 4.4, 8.8], [-10, 1.75 * f, 4.0, 9.2], [16.6, 1.75 * f, 4.0, 9.2], [17.6, 1.6 * f, 4.8, 9]], C = [[-10.6, 1.4 * f, 8.8, 10.4], [-9.6, 1.65 * f, 8.8, 11.4], [12.6, 1.65 * f, 8.8, 11.4], [13.6, 1.5 * f, 8.8, 11]]; p.use("steel", metal), rfBarW(p, B, 0.35, bright, true), rfBarW(p, C, 1.0, bright);
    if (near) {
      p.use("steel", metal); if (!K.rail) for (let i = 0; i < 6; i++) p.box(0, -7.4 + i * 2.1, 11.35, 2.3, 0.7, 0.35); p.use(...rfHole), p.box(1.72, 6.6, 9.4, 0.25, 7.6, 1.1), p.use("steel", 0xaab0b3), p.box(1.78, 5.2, 9.4, 0.25, 5.0, 0.8), p.use("steel", bright), p.tube([[1.6, 5.4, 9.4], [4.2, 5.8, 9.8]], [0.55, 0.8], { seg: 6, cap: "bt" });
      p.use("steel", bright), p.tube([[1.95, -4.6, 7.6], [1.98, 2, 7.9], [1.95, 7.6, 6.6]], [[0.18, 0.75], [0.18, 0.62], [0.18, 0.45]], { seg: 4, up: [0, 0, 1] }), p.tube([[1.9, 7.4, 6.6], [2.7, 7.8, 6.4]], 0.4, { seg: 5, cap: "t" }), rfPins(p, 1.76, [[-8.4, 5.4, 0.4], [-1.6, 5.4, 0.35], [2.2, 5.6, 0.4], [13.4, 5.4, 0.35], [15.2, 7.8, 0.35]], bright);
      if (!K.rail) p.use("steel", metal), p.box(-2.0, 0.6, 6.6, 0.5, 9.4, 1.6), p.box(-2.0, 0.6, 8.0, 0.8, 7.0, 0.5); // the side rail for a glass
    }
    // Guard below, tube of the gas above
    if (K.rail) { const H = [[17.4, 1.9 * f, 4.4, 10.6], [18.6, 2.15 * f, 4.2, 11], [34, 2.05 * f, 4.8, 11], [35.4, 1.7 * f, 5.6, 10.6]]; p.use("bone", K.furn), rfBarW(p, H, 1.0, 0x4c5154), rfSlots(p, 2.12, 7.4, [21.4, 26, 30.6], 3.2, 1.0), rfRail(p, -9.4, 34.6, 11.1, 2.2), rfForegrip(p, 19.8, 0x23262a, 5); }
    else { const H = [[17.6, 1.7 * f, 4.6, 8.8], [19, 2.1 * f, 4.0, 9], [27, 2.25 * f, 3.9, 9], [34.6, 1.9 * f, 4.6, 8.9], [35.6, 1.6 * f, 5.0, 8.6]], G = [[20.4, 1.2 * f, 9.2, 11.6], [21.4, 1.45 * f, 9.2, 12.2], [33.4, 1.4 * f, 9.2, 12.1], [34.4, 1.2 * f, 9.2, 11.6]]; p.use(mat, K.furn), rfBar(p, H, 1.1), rfBar(p, G, 0.9); if (near) p.use(...rfHole), xe.forEach((k) => (p.box(k * 2.16, 25.8, 7.4, 0.2, 9, 0.5), p.box(k * 1.4, 27, 9.7, 0.2, 7, 0.45))); p.use("steel", metal), rfBar(p, [[34.8, 1.7 * f, 4.8, 9], [36.6, 1.7 * f, 4.8, 9]], 0.5), rfBar(p, [[14.4, 1.4 * f, 9, 12.2], [19.8, 1.5 * f, 9, 13]], 0.4); }
    p.use("steel", metal), p.tube([[0, 34, Z], [0, 52, Z]], 0.95 * f, { seg: 8 }), p.tube([[0, 33.6, 10.7], [0, 40, 10.6]], 0.95 * f, { seg: 7 }), rfBar(p, [[37.6, 1.15 * f, 6.8, 11.8], [41, 1.15 * f, 6.8, 11.2]], 0.4), near && (p.use("steel", bright), p.tube([[0, 35, 6.3], [0, 53.4, 6.3]], 0.26, { seg: 4 }));
    // Irons: the post in its two ears, the leaf behind
    p.use("steel", metal), rfBar(p, [[47.2, 1.15 * f, 6.9, 11.2], [50.4, 1.15 * f, 6.9, 10.4]], 0.4); if (near) { p.tube([[0, 48.8, 10], [0, 48.8, 15.6]], 0.28, { seg: 5 }); for (const k of xe) p.tube([[k * 0.5, 48.8, 10.6], [k * 1.25, 48.8, 13.4], [k * 0.75, 48.8, 16.2]], [[0.35, 0.7]], { seg: 4, up: [0, 1, 0] }); }
    if (!K.rail) p.at(0, 16.6, 12.6, near ? 0.06 : 0.04, 0, 0, () => { p.box(0, -1.0, 0.35, 1.5 * f, 6.6, 0.7), near && (p.box(0, -4.0, 1.2, 1.7, 0.7, 1.4)); });
    rfBrake(p, 51.6, 57, Z, K.rail ? 1.5 : 1.3);
    p.use(K.wood && !K.dark ? "wood" : "bone", K.grip || K.furn), p.tube([[0, 1.1, 4.6], [0, 0, 0], [0, -1.6, -5.6]], [[1.5 * f, 2.1], [1.4 * f, 1.85], [1.55 * f, 2.1]], { seg: 8, up: [0, 1, 0] }), p.use("steel", metal), p.tube([[0, 2.0, 4.2], [0, 3.2, 1.2], [0, 7.6, 1.0], [0, 8.4, 4.2]], [[0.75, 0.25]], { seg: 4 }), near && (p.use("steel", bright), p.tube([[0, 5.2, 4.2], [0, 4.4, 2.8], [0, 5.0, 1.7]], [[0.4, 0.3]], { seg: 4 }));
    if (K.rail) K.glass === "tube" ? rfScope(p, -4, 7, 17, 1.9) : rfWindow(p, 3.4, 17), K.lamp && rfLamp(p, 3.0, 29.6, 8);
    if (K.tape && near) p.use("linen", K.tape), p.tube([[0, -24.6, 2.2], [0, -20.4, 3.8]], [[2.15, 5.6], [2.05, 4.9]], { seg: 8, up: [0, 0, 1], cap: "" });
    rfBanana(p, K.mag, K.foot || 0x24272a, K.rail ? 0.94 : 1);
  }
  var rfAKs = [
    { stock: "tube", rail: 1, furn: 0x2b2e2f, grip: 0x222526, mag: 0x2e3132, glass: "window", lamp: 1 }, { stock: "tube", rail: 1, furn: 0x4d523a, grip: 0x2a2d2b, mag: 0x3d4230, glass: "tube", lamp: 0 }, // the new rifle of the east
    { stock: "wood", wood: 1, furn: 0x8a5a33, mag: 0x33373b, foot: 0x24272a }, { stock: "wood", wood: 1, furn: 0x6e4526, grip: 0x2a211b, dark: 1, mag: 0x8a4526, foot: 0x5f2f1c, tape: 0x5c5a49 }, { stock: "fold", wood: 1, furn: 0xa06c3c, grip: 0x24211f, dark: 1, mag: 0x8a4526, foot: 0x5f2f1c }, { stock: "tube", rail: 1, furn: 0x7d6a4a, grip: 0x24272a, mag: 0x2e3132, glass: "window", lamp: 0 }]; // old ones with wood, much handled
  // The belt-fed gun: a skeleton butt of wood, a flat box of works, its belt from a green tin
  function rfPKOf(p, K) {
    const f = p.far ? 1.2 : 1, near = !p.far, metal = 0x363a3e, bright = 0x868d92, mat = K.wood ? "wood" : "bone"; p.on(21);
    p.use(mat, K.furn), rfBar(p, [[-31.4, 1.8 * f, 4.2, 9.2], [-20, 1.7 * f, 5.2, 9.2], [-11, 1.6 * f, 5.0, 9.2]], 0.9), rfBar(p, [[-31.4, 1.75 * f, -4.4, 0], [-28.6, 1.7 * f, -4.4, 1.0], [-25.6, 1.6 * f, -3.0, 1.2]], 0.8), rfBar(p, [[-31.6, 1.75 * f, -4.4, 9.2], [-28.8, 1.75 * f, -4.4, 9.2]], 0.8), p.tube([[0, -27, -1.6], [0, -19, 2.4], [0, -11, 6]], [[1.4 * f, 1.5]], { seg: 6, up: [0, 0, 1] }); p.use("steel", 0x24272a), rfBar(p, [[-33, 1.7 * f, -4.6, 9.4], [-31.6, 1.8 * f, -4.7, 9.5]], 0.7);
    const B = [[-11.4, 1.9 * f, 4.4, 9.2], [-10.4, 2.1 * f, 4.0, 9.6], [19, 2.1 * f, 4.0, 9.6], [20, 1.9 * f, 4.8, 9.4]], C = [[-8, 2.0 * f, 9.6, 11.0], [-6.6, 2.4 * f, 9.6, 12.2], [13, 2.4 * f, 9.6, 12.2], [15.6, 1.9 * f, 9.6, 11]]; p.use("steel", metal), rfBarW(p, B, 0.4, bright, true), rfBarW(p, C, 0.8, bright);
    p.use("steel", metal), rfBar(p, [[5.6, 1.4 * f, 6.4, 9.6, 0.4, 3.2], [13.6, 1.4 * f, 6.4, 9.6, 0.4, 3.2]], 0.4); // the tray on the right: the belt comes from there
    if (near) p.use("steel", bright), rfPins(p, 2.12, [[-8.6, 6, 0.45], [-3, 5.4], [16.8, 6, 0.45]]), p.tube([[2.1, -1, 7.8], [4.6, -1, 7.8]], 0.6, { seg: 6, cap: "t" }), p.use("steel", metal), p.box(0, -4.0, 12.4, 2.0, 5.4, 0.6), p.box(0, -6.2, 13.4, 1.7, 0.6, 1.8), p.use(...rfHole), p.box(-2.44, 8.4, 10.6, 0.2, 5.6, 1.2);
    // Barrel with flutes, tube of the gas under it, the handle by which it is carried and changed
    p.use("steel", metal), p.tube([[0, 19.6, 8], [0, 40, 8], [0, 60, 8]], [1.6 * f, 1.35 * f, 1.15 * f], { seg: 9 }), p.tube([[0, 20, 5.0], [0, 44, 5.0], [0, 45.4, 6.8]], [1.25 * f, 1.15 * f, 0.8], { seg: 8 }), rfTurned(p, 0, 8, [[59.4, 1.2], [60.4, 1.25], [66, 1.75], [66, 1.2]], 10);
    if (near) p.use("steel", bright), xe.forEach((k) => p.tube([[k * 1.32, 24, 8.6], [k * 1.2, 42, 8.6]], 0.16, { seg: 4 })), p.use("steel", metal), rfBar(p, [[43.4, 1.2, 4.0, 9.8], [46.4, 1.2, 4.4, 9.8]], 0.4), p.tube([[0, 57.4, 9], [0, 57.4, 14.4]], 0.4, { seg: 5 }), xe.forEach((k) => p.tube([[k * 0.8, 57.4, 9.4], [k * 1.3, 57.4, 12.6], [k * 0.8, 57.4, 15]], [[0.3, 0.7]], { seg: 4, up: [0, 1, 0] }));
    p.use(mat, K.furn), p.tube([[2.6, 15.6, 13.2], [2.8, 24.6, 13.4]], 1.15 * f, { seg: 7, cap: "bt" }), p.use("steel", metal), p.tube([[0.8, 21, 9.4], [2.7, 25.2, 13.4]], 0.5, { seg: 5 });
    rfGrips(p, 0x2a2725, f), rfForegrip(p, 21, 0x2a2725, 4.6, -4); if (K.glass) rfScope(p, -4, 7, 16.5, 2.0), near && (p.use("steel", metal), p.box(0, 1.4, 13, 2.6, 7, 1.4)); else rfBar(p, [[10, 1.0, 12, 15.2], [12, 1.0, 12, 15.2]], 0.3);
    // The tin under it, and the belt in steel links
    p.on(23).use("steel", K.tin || 0x4c5a3c), p.loft([[-8.6, 4.4, 7.4, 7.4, 0], [-8, 4.9, 7.9, 7.9, 0], [4.8, 4.9, 7.9, 7.9, 0], [5.4, 4.4, 7.4, 7.4, 0]].map((r) => r), { seg: 14, square: 7, cap: "bt" });
    if (near) { p.use("steel", 0x3b4630); for (const z of [-5.4, 1.6]) p.loft([[z, 5.05, 8.05, 8.05, 0], [z + 0.9, 5.05, 8.05, 8.05, 0]], { seg: 14, square: 7 }); p.use("steel", bright), p.box(5.1, 0, 3.6, 0.5, 2.6, 2.4); }
    for (let i = 0, n = near ? 9 : 2; i < n; i++) { const t = i / (n - 1), x = 4.0 + 1.9 * Math.sin(t * Math.PI); p.use("brass", 0xa9763c), p.at(x, 0, 4.4 + t * 7.2, 0, (0.5 - t) * 0.9, 0, () => { p.box(0, -0.8, 0, 0.95, 4.8, near ? 0.8 : 3); if (near) p.use("steel", 0x8d5a3a), p.tube([[0, 1.6, 0], [0, 3.8, 0]], [0.38, 0.1], { seg: 5 }), p.use("steel", 0x7d8488), p.box(-0.1, -0.9, 0, 1.15, 1.6, 0.95); }); }
    p.on(24); for (const k of xe) p.use("steel", metal), p.tube([[0, 0, 0], [k * 2.6, 0, -6], [k * 8.2, 0, -23.6]], [0.75, 0.8, 0.55], { seg: 6 }), p.box(k * 8.3, 0, -24.4, 2.6, 3.8, 0.7);
  }
  // The long rifle of the marksman: a cut-out butt with a cheek, a slim fore-end with slots, the glass set off on its rail
  function rfSVOf(p, K) {
    const f = p.far ? 1.2 : 1, near = !p.far, metal = 0x34383c, bright = 0x7f868b, mat = K.wood ? "wood" : "bone"; p.on(21);
    p.use(mat, K.furn), rfBar(p, [[-35.4, 1.8 * f, 3.4, 9.4], [-22, 1.7 * f, 5.0, 9.6], [-10.4, 1.7 * f, 5.0, 9.6]], 0.9), rfBar(p, [[-35.4, 1.8 * f, -4.2, 9.2], [-32.4, 1.8 * f, -4.2, 9.2]], 0.8), p.tube([[0, -33.4, -2.8], [0, -22, -2.0], [0, -9, -4.4]], [[1.5 * f, 1.4], [1.4 * f, 1.3], [1.5 * f, 1.6]], { seg: 7, up: [0, 0, 1] }), p.use("bone", 0x1f2122), rfBar(p, [[-36.4, 1.75 * f, -4.2, 9.4], [-35.4, 1.85 * f, -4.4, 9.5]], 0.8), p.use("leather", 0x3a2c20), rfBar(p, [[-29, 1.9 * f, 8.8, 11.4], [-17, 1.9 * f, 8.8, 11.4]], 1.0);
    p.use(mat, K.furn), p.tube([[0, 1.1, 4.6], [0, 0, 0], [0, -1.4, -5.4]], [[1.55 * f, 2.3], [1.45 * f, 1.95], [1.55 * f, 2.2]], { seg: 8, up: [0, 1, 0] });
    const B = [[-11, 1.6 * f, 4.4, 9], [-10, 1.8 * f, 4.0, 9.4], [18, 1.8 * f, 4.0, 9.4], [19, 1.6 * f, 4.8, 9.2]], C = [[-10.6, 1.45 * f, 9, 10.6], [-9.6, 1.7 * f, 9, 11.6], [12.6, 1.7 * f, 9, 11.6], [14, 1.5 * f, 9, 11]]; p.use("steel", metal), rfBarW(p, B, 0.4, bright, true), rfBarW(p, C, 1.0, bright), p.tube([[0, 2.0, 4.2], [0, 3.2, 1.2], [0, 7.6, 1.0], [0, 8.4, 4.2]], [[0.75, 0.25]], { seg: 4 });
    const H = [[19, 1.8 * f, 4.4, 10.8], [20.4, 2.1 * f, 4.0, 11.4], [44, 1.75 * f, 4.8, 11], [45.4, 1.5 * f, 5.4, 10.6]]; p.use(mat, K.furn), rfBar(p, H, 1.2); rfSlots(p, 1.98, 9.0, [25, 30.4, 35.8, 41], 3.6, 0.9);
    p.use("steel", metal), p.tube([[0, 45, 8], [0, 72, 8]], 0.9 * f, { seg: 8 }), rfBar(p, [[46, 1.1 * f, 6.8, 11.6], [50, 1.1 * f, 6.8, 11.2]], 0.4), rfBar(p, [[64, 1.0 * f, 7, 10.8], [66.6, 1.0 * f, 7, 10.2]], 0.3); near && p.tube([[0, 65.2, 10], [0, 65.2, 14.4]], 0.4, { seg: 5 }); rfBrake(p, 70, 78, 8, 1.35);
    if (near) p.use("steel", bright), p.tube([[1.7, 5.4, 9.8], [4.2, 5.8, 10]], [0.55, 0.8], { seg: 6, cap: "bt" }), p.tube([[1.98, -4.6, 7.6], [2.0, 7, 6.8]], [[0.18, 0.6]], { seg: 4, up: [0, 0, 1] }), rfPins(p, 1.82, [[-8.4, 5.4, 0.4], [2.2, 5.6, 0.4], [15.4, 6, 0.35]], bright);
    p.use("bone", 0x4a5140), rfTurned(p, 0, 17, [[-8, 1.6], [-8, 2.3], [-3.4, 2.3], [-2.6, 1.5], [8, 1.5], [10, 2.3], [17, 2.4], [17, 1.8]], 12), p.use("steel", 0x6d2b22), p.tube([[0, 16.2, 17], [0, 16.4, 17]], 1.9, { seg: 9, cap: "t" }), p.use("bone", 0x1f2122), rfTurned(p, 0, 17, [[-11.6, 2.5], [-8, 2.2]], 10); p.use("steel", metal), rfBar(p, [[-2, 1.3, 11.6, 16], [6, 1.3, 11.6, 16]], 0.4), near && (p.use("bone", 0x4a5140), p.tube([[0, 2.8, 18], [0, 2.8, 20.6]], 1.4, { seg: 9, cap: "t" }), p.tube([[1, 2.8, 17], [3.6, 2.8, 17]], 1.3, { seg: 9, cap: "t" }), p.box(0, 11.4, 14.4, 1.8, 4.6, 1.8));
    rfMagazine(p, 0x33373b, 0x25282a, [[0, 0, 8], [0, 0.3, 3], [0, 1.0, -2], [0, 2.0, -5.4]], 1.4, 3.4);
  }
  // ----- The launcher that is loaded again: a slim tube with a heat shield of wood, a bell behind, a fat round in its mouth -----
  var rfRpgGun = { ...rfTubeGun, muzzle: [0, 44, 12], rear: [0, -52, 12], fore: [0, 16.4, 4.4], rest: [0, -22, 7.4], tail: [-3.0, -36, 12.4] };
  function rfRpg(p) {
    const near = !p.far, Z = 12, metal = 0x3d4438; p.on(22).use("steel", metal), rfTurned(p, 0, Z, [[-44, 2.4], [44, 2.4], [44, 2.0]], 11, (a, y) => 1 + 0.10 * Math.sin(a * 3 + y * 0.4) + 0.14 * Math.sin(y * 1.3 + a)), rfTurned(p, 0, Z, [[-54, 5.0], [-53, 5.1], [-46, 3.0], [-43, 2.5]], 13), p.use(...rfInk), rfTurned(p, 0, Z, [[-47, 0.02], [-47, 2.2], [-54, 4.7], [-54, 5.0]], 11, () => 0.7);
    p.use("wood", 0x8a5a33), rfTurned(p, 0, Z, [[-35, 2.6], [-34, 3.8], [-22, 4.1], [-9, 3.8], [-8, 2.6]], 13, (a, y) => 1 + 0.16 * Math.sin(a * 5 + y * 0.7)); if (near) p.use("steel", 0x6b7176), rfTurned(p, 0, Z, [[-29, 4.05], [-28.2, 4.25], [-27, 4.1]], 13), rfTurned(p, 0, Z, [[-16, 4.05], [-15.2, 4.2], [-14, 3.98]], 13);
    // Lock and grip with its trigger, a second grip behind it
    p.use("steel", 0x2b2f31), rfBar(p, [[-5, 1.2, 6.6, 10.4], [-3.4, 1.5, 4.0, 10.4], [7.6, 1.5, 4.4, 10.4], [9.6, 1.2, 7, 10.4]], 0.5), p.use("wood", 0x6e4526), p.tube([[0, 0.9, 5], [0, 0, 0], [0, -1.2, -5.0]], [[1.5, 2.0], [1.4, 1.9], [1.5, 2.0]], { seg: 7, up: [0, 1, 0] }), p.tube([[0, 16.0, 9.6], [0, 16.4, 4.4], [0, 16.6, 0.2]], [[1.5, 1.9], [1.35, 1.7], [1.5, 1.8]], { seg: 7, up: [0, 1, 0] }), p.use("steel", 0x2b2f31), p.tube([[0, 2.2, 4.4], [0, 4.2, 1.4], [0, 7.2, 1.4], [0, 8, 4.8]], [[0.7, 0.3]], { seg: 4 });
    // The glass on its left side, irons folded, the sling
    p.use("bone", 0x2c302c), p.box(-5.6, 3, 16.4, 3.0, 6.4, 5.2), p.tube([[-7, -4.4, 20], [-7, 9.6, 20]], [1.9, 1.5], { seg: near ? 10 : 6, cap: "bt" }), p.use("bone", 0x1b1d1c), p.tube([[-7, -7.4, 20], [-7, -4.2, 20]], [2.2, 1.9], { seg: near ? 10 : 6, cap: "b" }), p.use("steel", 0x31485a), p.tube([[-7, 9.5, 20], [-7, 9.8, 20]], 1.3, { seg: 8, cap: "t" });
    if (near) p.use("steel", 0x2b2f31), p.box(0, 34, 15.4, 0.9, 1.2, 2.4), p.box(0, -2, 15.2, 1.1, 5, 1.0), p.use("linen", 0x6a5f48), p.tube([[1.6, 38, 10], [3.6, 20, 3.4], [3.8, -8, 1.6], [2.6, -36, 8.2]], [[1.3, 0.3]], { seg: 4, cap: "" });
  }
  // The round itself, origin where the mouth of the tube is, nose along y
  function rfRound(p) {
    const near = !p.far, n = near ? 14 : 7, T = (rows, sh) => rfTurned(p, 0, 0, rows, n, sh); p.use("bone", 0x5a6240), T([[0, 2.1], [6, 2.3], [11, 3.0], [15, 5.0], [16.4, 5.6], [18, 5.7]]), p.use("bone", 0x4c5436), T([[18, 5.7], [20, 5.5], [34, 1.7], [35, 1.5]]), p.use("steel", 0x9aa095), T([[35, 1.5], [38.6, 1.1], [39.6, 0.5], [39.8, 0.02]]); if (!near) return;
    p.use("bone", 0x23262a), T([[17.4, 5.76], [18.6, 5.76]]), T([[5.0, 2.42], [6.2, 2.5]]), p.use("bone", 0xb08a3a), T([[12.4, 3.62], [13.0, 3.9]]);
  }
  function rfRpgRound(p) { p.on(18).at(0, 43, 12, 0, 0, 0, () => rfRound(p)); }
  // Two spare rounds stand in a bag on his back, noses up: the outline of the man with the launcher
  function rsRounds(p) { p.on(2); for (const [x, z, a] of [[-6.6, -25, 0.10], [6.4, -24, -0.08]]) p.at(x, 134, z, -0.10, 0, a, () => rfRound(p)); }

  // ----- The east: a helmet that comes down over the ears, a broad vest in the same print, black boots -----
  // The goggles under their own cover of cloth: a soft lump on the brow, held by the strap
  function rsGoggleBag(p, at, lo) {
    const near = !p.far; p.on(4).use("linen", rsCam(122)), p.grid(near ? 14 : 5, near ? 7 : 3, (s, t, q) => { const u = s * 2 - 1, v = t * 2 - 1, e = Math.pow(Math.max(0, 1 - Math.abs(u) ** 3), 0.6) * Math.pow(Math.max(0, 1 - Math.abs(v) ** 2.6), 0.6); at(u * 0.98, lo(0) + 6.6 + v * 4.6, 0.4 + 4.0 * e + (near ? 0.45 * Math.sin(u * 9 + v * 4) * e : 0), q), q.shade = 0.84 + 0.2 * e; });
    p.use("linen", rsPot.dark), p.grid(p.seg(18, 6), 1, (s, t, q) => { const a = 0.95 + s * (knTau - 1.9); at(a, lo(0) + 5.4 - 2.4 * Math.sin(s * Math.PI) + t * 3.0, 0.9, q); });
  }
  function rsHelmetEast(p, more) { rsHelmet(p, 1, 0, 5, more); }
  function rsCarrierEast(p, look, gear, role, carries, smock) {
    const far = p.far, W = [0, 0, 0, 0], belt = role === "gunner" || role === "grenadier" || carries === "bandolier";
    p.use("linen", rsPot.web), rsPad(p, -1.02, 1.02, 106, 145.6, 4.8, { thick: 2.2, cut: 0.36 }), rsPad(p, Math.PI - 1.06, Math.PI + 1.06, 105, 145.4, 4.6, { thick: 2.2, cut: 0.26 });
    for (const k of xe) {
      p.use("linen", rsPot.pouch), rsPad(p, k * 1.55 - 0.62, k * 1.55 + 0.62, 106, 124, 4.0, { thick: 1.2, rows: 3, cols: 8 });
      const on = (x, y, back) => { knWaist(y, W); const h = Math.sqrt(Math.max(0, 1 - (x / (W[0] + 2)) ** 2)); return [k * x, y, W[3] + (back ? -(W[2] + 5.4) : W[1] + 5.8) * h]; }; // broad cushions on both shoulders
      p.use("linen", rsPot.pouch), p.on(rsStrap).tube([on(8.4, 137), on(9.0, 142.6), [k * 10.0, 149.4, 10.4], [k * 10.8, 154.4, 3.4], [k * 10.8, 154.4, -4.4], [k * 10.2, 149.4, -11.8], on(9.0, 142.6, 1), on(8.6, 137, 1)], [[4.0, 1.3]], { seg: 6, up: [0, 0, 1] }); if (far) continue;
      p.use("linen", rsPot.dark), p.tube([[k * 10.8, 155.9, 2.8], [k * 10.8, 155.9, -3.8]], [[2.0, 0.25]], { seg: 4, up: [0, 0, 1], cap: "bt" }), p.at(k * 9.0, 143.4, 15.6, -0.5, 0, 0, () => rsBuckle(p, 3.6, 3.4)); for (const y of [110, 119]) { const v = rsOnBody(k * 1.0, y, 6.6); p.on(knTorsoBone).at(v[0], v[1], v[2], 0, k * 1.0, 1.57, () => rsBuckle(p, 2.6, 3.2)); }
    }
    rsLoops(p, -0.86, 0.86, [126, 130], 5.2), rsLoops(p, Math.PI - 0.9, Math.PI + 0.9, [111, 116, 121, 126, 131], 5.0); p.use(...rsTape), rsPanel(p, far ? -0.46 : -0.36, far ? 0.46 : 0.36, 135.4, 140.2, far ? 6.3 : 5.7, { thick: 0.3, rows: 1 });
    // Closed pouches with a flap, four in a row, low on the belly; two grenades in their own above; a flat knife of a radio with a long whip at the left
    if (role !== "gunner") for (const a of role === "marksman" ? [-0.24, 0.24] : [-0.66, -0.22, 0.22, 0.66]) rsPouch(p, a, 114.4, 5.4, 7.6, 15.4, 4.4);
    if (!belt && role !== "leader" && role !== "marksman") for (const a of [-0.60, -0.34]) rsPouch(p, a, 129.6, 5.8, 5.4, 7.6, 4.6);
    if (role !== "gunner") rsPouch(p, -1.42, 114, 4.8, 9, 12, 5.2, "med");
    if (!far) p.on(2).use("linen", rsPot.dark), p.tube([[-4.6, 143, -17.4], [-4, 147, -19.4], [4, 147, -19.4], [4.6, 143, -17.4]], [[1.3, 0.5]], { seg: 4, up: [0, 1, 0] });
    if (role === "rifle" && gear === 0 && !belt || role === "leader") { const v = rsOnBody(0.66, 129, 5.8); p.on(knTorsoBone).at(v[0], v[1], v[2] + 1.0, 0, 0.6, 0, () => { p.use("linen", rsPot.pouch), p.box(0, -1, 0, 5.8, 11, 3.8), p.use("bone", 0x2a2e2b), p.box(0, 5.6, 0, 4.8, 3.4, 3.0), p.tube([[-1.4, 7, 0], [-1.6, 24, -1], [-2.4, 41, -5]], far ? [0.9, 0.7, 0.5] : [0.5, 0.36, 0.24], { seg: 5 }); }); }
  }
  // ----- Those without a uniform: a rig of cloth over a jacket -----
  // Four pockets with curved magazines on a panel, a strap round the neck and one round the back
  function rsRig(p, look, gear, role) {
    const far = p.far, W = [0, 0, 0, 0]; p.use("linen", rsPot.web), rsPad(p, -1.16, 1.16, 108, 124.4, 2.6, { thick: 0.9, rows: 4 });
    for (const k of xe) p.use("linen", rsPot.web), p.on(rsStrap).tube([rsOnBody(k * 0.62, 123, 3.0), rsOnBody(k * 0.50, 134, 3.2), [k * 9.0, 147.4, 9.6], [k * 9.2, 152.0, 2.6], [k * 8.6, 150.4, -6.4], [k * 5.4, 143, -13.6], [-k * 4, 130, -15.8], rsOnBody(Math.PI + k * 0.9, 113, 3.0)], [[1.9, 0.5]], { seg: 5, up: [0, 0, 1], smooth: far ? 1 : 2 }), p.use("linen", rsPot.edge), p.on(knTorsoBone).tube([rsOnBody(k * 1.1, 116, 2.8), rsOnBody(k * 1.9, 115, 2.4), rsOnBody(k * 2.6, 114, 2.4), rsOnBody(k * 3.14, 114, 2.4)], [[1.3, 0.4]], { seg: 4, up: [0, 1, 0] });
    if (role !== "gunner") for (const [i, a] of [-0.66, -0.22, 0.22, 0.66].entries()) { const v = rsOnBody(a, 113.6, 4.9); p.on(knTorsoBone).at(v[0], v[1], v[2], 0, a, 0, () => { // the magazine stands out under a strap instead of a flap, its curve to the side
      if ((i + gear) % 4) p.use("bone", i % 2 ? 0x33373b : 0x8a4526), p.tube([[0, 2, 0], [0.4, 9, 0], [1.6, 13.4, 0]], [[2.7, 1.25]], { seg: far ? 5 : 7, up: [0, 0, 1], cap: "t" }); p.use("linen", rsPot.pouch), p.loft([[-9, 3.6, 1.8, 1.8, 0], [-8, 3.9, 2.2, 2.0, 0], [6, 3.9, 2.2, 2.0, 0], [7, 3.6, 1.9, 1.9, 0]], { seg: far ? 6 : 11, square: 4, cap: "bt" }); if (far) return; p.use("linen", rsPot.edge), p.tube([[0.4, 5.6, 2.3], [0.8, 11, 1.7], [1.2, 14.0, 0.2]], [[0.7, 0.2]], { seg: 4, cap: "" }), p.box(0, -1.4, 2.3, 1.2, 8, 0.4), p.use("steel", rsMetal), p.ball(0, 1.6, 2.6, 0.5, 0.5, 0.3, 5, 3); }); }
    for (const k of xe) rsPouch(p, k * 1.20, 114.6, 2.8, 6.4, 11, 4.4, k > 0 ? "" : "bag"); if (far) return;
    const v = rsOnBody(0.60, 129, 3.4); p.on(rsStrap).at(v[0], v[1], v[2], 0, 0.5, 0.1, () => { p.use("bone", 0x24272a), p.box(0, 0, 0.8, 4.2, 9.6, 2.6), p.use("steel", 0x7b8a6b), p.box(0, 1.8, 2.2, 2.6, 2.2, 0.2), p.use("bone", 0x24272a), p.tube([[-1.2, 4, 0.8], [-1.2, 14, 0.4]], [0.6, 0.45], { seg: 5 }); }); // a radio from a shop
  }
  function rsBeltPlain(p) { knBelt(p, { hex: 0x3a2c20, off: 2.6, y: 102.5, metal: 0x9b9d94, tail: 0, h: 3.6 }); }
  // A cloth wound round the head, its end down over the nape; a knitted cap
  function rsWrap(p, hex, line) {
    const top = 184, near = !p.far; p.on(4).use("knit", hex); const from = p.P.length / 3;
    p.grid(p.seg(30, 11), near ? 11 : 4, (s, t, q) => { const th = Math.PI + s * knTau, c = Math.cos(th), side = Math.abs(Math.sin(th)), lo = 168.6 - 7.0 * knSmooth(0.5, -0.5, c), u = t, g = 1.04 * Math.pow(Math.max(0, 1 - Math.pow(u, 2.8)), 0.5), wind = near ? 0.55 * Math.sin(u * 15 + Math.sin(th) * 2.4) * (1 - u) : 0, r = 1.4 + wind; q.x = Math.sin(th) * (10.4 * g + r * g), q.y = lo + (top - lo) * Math.sin(u * Math.PI / 2), q.z = -0.9 + c * ((c > 0 ? 11.6 : 12.3) * g + r * g), q.shade = 0.92 + 0.13 * Math.sin(u * 15 + Math.sin(th) * 2.4 + 0.8) - 0.1 * side * (1 - t); }, { thick: near ? 0.6 : 0 });
    p.on((x, y) => y > 158 ? [4, 4, 0] : [3, 2, knSmooth(158, 146, y)]).grid(p.seg(20, 7), near ? 8 : 3, (s, t, q) => { const a = 1.15 + s * (knTau - 2.3), y = knMix(170, 143.5 + 3 * Math.sin(s * 9), t), e = t; q.x = Math.sin(a) * (11.4 + 4.2 * e * e), q.y = y, q.z = -1 + Math.cos(a) * (12.4 + 4.6 * e * e) - 1.4 * e, q.shade = 0.88 + 0.16 * Math.sin(s * 24 + t * 4); q.x += 0.5 * Math.sin(s * 24 + t * 4), q.z += 0.4 * Math.sin(s * 19 + t * 5); }, { thick: near ? 0.5 : 0 });
    if (near && line) rsPaint(p, from, (x, y, z) => { const a = Math.atan2(x, z), n = Math.abs(Math.sin(y * 1.25)) < 0.42 || Math.abs(Math.sin(a * 13)) < 0.30; return n ? [0.8, line, 1] : null; });
    p.use(...rsTape), p.on(4).grid(p.seg(26, 10), 1, (s, t, q) => { const th = Math.PI + s * knTau, c = Math.cos(th), y = 171.6 + t * (near ? 2.6 : 4) - 3.6 * knSmooth(0.5, -0.5, c); q.x = Math.sin(th) * 13.3, q.y = y, q.z = -0.9 + c * (c > 0 ? 14.4 : 15.1); });
  }
  function rsKnitCap(p, hex) {
    const near = !p.far, top = 183.2; p.on(4).use("knit", hex), p.grid(p.seg(28, 11), near ? 10 : 4, (s, t, q) => { const th = Math.PI + s * knTau, c = Math.cos(th), lo = 169.4 - 5.0 * knSmooth(0.4, -0.5, c), u = t, g = Math.pow(Math.max(0, 1 - Math.pow(u, 2.5)), 0.5), roll = u < 0.24 ? 0.9 : 0; q.x = Math.sin(th) * (10.3 * g + 0.5 + roll), q.y = lo + (top - lo) * Math.sin(u * Math.PI / 2), q.z = -0.9 + c * ((c > 0 ? 11.4 : 12.1) * g + 0.5 + roll), q.shade = (near ? 0.9 + 0.12 * Math.sin(th * 34) : 1) * (u > 0.2 && u < 0.3 ? 0.7 : 1); }, { thick: near ? 0.7 : 0 });
  }
  function rsBallCap(p, hex, ears) {
    const was = rsPot.hat; rsPot.hat = hex; const n = p.seg(26, 11), top = 182.2, lo = 170.2, at = (th, u, off, q) => { const c = Math.cos(th), g = Math.pow(Math.max(0, 1 - Math.pow(u, 2.7)), 0.5); q.x = Math.sin(th) * (10.2 * g + off), q.y = lo + (top - lo) * Math.sin(u * Math.PI / 2) - 1.2 * knSmooth(0.2, -0.9, c) * (1 - u), q.z = -0.9 + c * ((c > 0 ? 11.5 : 11.9) * g + off); return q; };
    p.on(4).use("knit", hex), p.grid(n, p.far ? 4 : 9, (s, t, q) => { at(Math.PI + s * knTau, t, 0.4, q), q.shade = t < 0.1 ? 0.8 : 1; }, { thick: 0.6 }), p.use("knit", rsShadeOf(hex, 0.8)), p.grid(p.seg(12, 6), 3, (s, t, q) => { const a = (s - 0.5) * 1.7, e = t * 7.6 * Math.pow(Math.max(0, Math.cos(a * 1.35)), 0.55); at(a, 0.03, 0.5 + e, q), q.y -= e * 0.22 + 1.5 * Math.abs(Math.sin(a)) ** 2 * t; }, { thick: 0.7 });
    p.far || (p.use("knit", rsShadeOf(hex, 0.7)), p.on(4), p.ball(0, 182.7, -0.9, 0.8, 0.5, 0.8, 7, 4)); if (ears) { p.use("bone", rsPot.poly), p.tube(Array.from({ length: 9 }, (_, i) => { const a = (i / 8 - 0.5) * Math.PI * 1.02; return [Math.sign(a) * 12.1 * Math.abs(Math.sin(a)) ** 0.62, 166 + 17.4 * Math.max(0, Math.cos(a)) ** 0.62, -1.6]; }), [[1.3, 0.5]], { seg: 4, up: [0, 0, 1] }); for (const k of xe) rsEar(p, k, 0x5b5f4c); } rsPot.hat = was;
  }
  var rsShadeOf = (hex, k) => hex >= 0x1000000 ? rsCam(Math.round((hex & 255) * k)) : [16, 8, 0].reduce((v, s) => v + (Math.round((hex >> s & 255) * k) << s), 0);

  // What a man without uniform puts on in the morning. 14 of them: jacket and trousers never match for long
  var rsHomeClothes = [
    { cloth: 0x54483a, legs: 0x35435a, shoe: 1, boot: 0x77756d, sole: 0xcfcabd, vest: "rig", web: rsWeb(0x5d5a3c), pouch: rsWeb(0x6a6644), edge: rsWeb(0x7f7a55) },
    { cloth: 0x3c454c, legs: rsCam(100), boot: 0x4a3a2a, vest: "rig", web: rsWeb(0x3a3b34), pouch: rsWeb(0x44453c), edge: rsWeb(0x5b5c50) },
    { cloth: rsCam(104), legs: 0x4a463d, shoe: 1, boot: 0x2f3234, sole: 0xb8b4aa, vest: "plate", web: rsWeb(0x2d2f2f), pouch: rsWeb(0x373a39), edge: rsWeb(0x4d504e) },
    { cloth: 0x7d745f, legs: 0x5a5847, boot: 0x5a4630, rolled: 1, vest: "rig", web: rsWeb(0x7a6745), pouch: rsWeb(0x86734e), edge: rsWeb(0x9d8a62) },
    { cloth: 0x262a2e, legs: 0x262a2e, seam: 0xc9c9c4, shoe: 1, boot: 0xa9a9a4, sole: 0xd9d6cc, vest: "rig", web: rsWeb(0x565a3e), pouch: rsWeb(0x626648), edge: rsWeb(0x7c805c) },
    { cloth: 0x4f5640, legs: 0x6f6550, boot: 0x3a2e24, vest: "plate", web: rsWeb(0x6e5b3d), pouch: rsWeb(0x7a6646), edge: rsWeb(0x95805a) },
    { cloth: 0x8b7f66, legs: 0x48597a, shoe: 1, boot: 0x54402e, sole: 0x8c7c62, rolled: 1, vest: "rig", web: rsWeb(0x46402f), pouch: rsWeb(0x534b38), edge: rsWeb(0x6c6349) },
    { cloth: rsCam(110), legs: rsCam(96), boot: 0x2d2823, vest: "rig", web: rsWeb(0x5a5238), pouch: rsWeb(0x675e42), edge: rsWeb(0x80764f) },
    { cloth: 0x5a4a44, legs: 0x3e3a35, boot: 0x4a3a2a, vest: "rig", web: rsWeb(0x3f4434), pouch: rsWeb(0x4a4f3d), edge: rsWeb(0x62674f) },
    { cloth: 0x65706e, legs: 0x2f3746, shoe: 1, boot: 0x3b3f42, sole: 0xc4c0b4, vest: "plate", web: rsWeb(0x4a4e3a), pouch: rsWeb(0x555941), edge: rsWeb(0x6e7156) }];
  // Hired men: field trousers, a shirt with rolled sleeves, a slim carrier, a cap with a headset
  var rsHiredClothes = [
    { cloth: 0x6d7a80, legs: 0x8a7a5c, rolled: 1, web: rsWeb(0x7a6545), pouch: rsWeb(0x86704d), edge: rsWeb(0x9f8a63) }, { cloth: 0x7d7766, legs: 0x5e5846, web: rsWeb(0x3b3e33), pouch: rsWeb(0x474a3c), edge: rsWeb(0x5f624f) },
    { cloth: 0x4a4f45, legs: 0x857658, rolled: 1, web: rsWeb(0x2b2d2d), pouch: rsWeb(0x363938), edge: rsWeb(0x4c4f4d) }, { cloth: 0x6a5648, legs: 0x6b6450, rolled: 1, web: rsWeb(0x5d5f43), pouch: rsWeb(0x686b4c), edge: rsWeb(0x808360) },
    { cloth: 0x39434f, legs: 0x7a6d52, web: rsWeb(0x7a6545), pouch: rsWeb(0x86704d), edge: rsWeb(0x9f8a63) }, { cloth: 0x8d8370, legs: 0x4c4a3f, rolled: 1, web: rsWeb(0x474a36), pouch: rsWeb(0x555941), edge: rsWeb(0x6e7156) }];
  var rsNoTones = [{}, {}, {}];
  var rsArmies = {
    west: {},
    east: {
      pot: { cloth: rsCam(104), knit: 0x4f5740, dark: 0x2b2e27, web: rsCam(94), pouch: rsCam(84), pack: rsCam(80), edge: rsWeb(0x59604a), roll: 0x565c42, pocket: rsCam(94), pile: 0x4f5540, boot: 0x2d2925, glove: 0x2e312e, palm: 0x1f2120, pad: 0x3f4536, mag: 0x2b2e2f, magRib: 0x1e2021, tab: 0x8c3b2b },
      tones: [{}, { cloth: rsCam(114), pocket: rsCam(104), knit: 0x5b6146, boot: 0x332d27 }, { cloth: rsCam(94), pocket: rsCam(86), knit: 0x434a38, glove: 0x4a4e3d }], webs: [{}, { web: rsWeb(0x434a37), pouch: rsWeb(0x4e5540), pack: rsWeb(0x495039), edge: rsWeb(0x687056) }, { web: rsWeb(0x3b4132), pouch: rsWeb(0x474d3a), edge: rsWeb(0x5d6450) }],
      rags: [0x5a6238, 0x7d8250, 0x49522f, 0x8a8558, 0x59492f], carrier: rsCarrierEast,
      guns: { gunner: { table: rfPK, key: "arm/pk0", build: (p) => rfPKOf(p, { furn: 0x2b2e2f, glass: 1 }) }, marksman: { table: rfSV, key: "arm/sv0", build: (p) => rfSVOf(p, { furn: 0x2f3233 }) } },
      tube: { table: rfRpgGun, key: "arm2/rpg", build: rfRpg, round: rfHi(rfRpgRound) },
      wear(seed, role, o) {
        const more = role === "gunner" || role === "medic" ? 2 : role === "rocket" ? 0 : [4, 0, 4, 2][(seed >> 2) % 4]; if (o.beard > 1) o.beard = 1;
        return { head: role === "leader" ? ["head/cap", rsCap] : role === "marksman" ? ["head/cowl", rsCowl] : role === "drone" ? ["head/pilot", rsPilotHead] : role === "rifle" && rsDice(seed, 11) % 8 === 7 ? ["head/hat", rsHat] : ["head/low" + more, (p) => rsHelmetEast(p, more)] };
      },
    },
    rebel: {
      pot: { mat: "knit", plain: 1, bare: 1, jacket: 1, dark: 0x3a3228, pack: rsWeb(0x3d4348), roll: 0x6b6250, pocket: 0x4a4335, glove: 0x4a4034, palm: 0x2e2822, tab: 0x7a3a2a, sock: 0x6f6a5e }, tones: rsNoTones, webs: rsNoTones, rags: [0x7d7a58, 0x8f7f55, 0x5f5a3c, 0xa39468, 0x6a5538],
      guns: { gunner: { table: rfPK, key: "arm/pk1", build: (p) => rfPKOf(p, { wood: 1, furn: 0x7a4c2a }) }, marksman: { table: rfSV, key: "arm/sv1", build: (p) => rfSVOf(p, { wood: 1, furn: 0x7d4a26 }) } },
      tube: { table: rfRpgGun, key: "arm2/rpg", build: rfRpg, round: rfHi(rfRpgRound) },
      carrier: (p, ...a) => (rsWearNow?.vest === "plate" ? rsCarrierWest : rsRig)(p, ...a), belt: rsBeltPlain,
      wear(seed, role, o) {
        const i = ((seed >> 2) * 7 + rsDice(seed >> 6, 51)) % rsHomeClothes.length, C = rsHomeClothes[i], h = role === "marksman" ? 9 : role === "drone" ? 8 : ((seed >> 2) * 3 + 1) % 7, face = { beard: [1, 2, 3, 2, 1, 3, 2][rsDice(seed, 53) % 7], mask: h === 1 ? 2 * (rsDice(seed, 54) % 2) : rsDice(seed, 55) % 5 === 0 ? 1 : 0, style: h === 2 || h === 6 ? [0, 1][rsDice(seed, 56) % 2] : 9 };
        const cloth = [[0xb9b2a0, 0x2f3230], [0x8f8a72, 0x3d3a2f], [0xb5a88c, 0x6d2f26], [0x3a3d3a, 0]][rsDice(seed, 57) % 4], knit = [0x2c2f33, 0x4a4d3a, 0x5a4636][rsDice(seed, 58) % 3], cap = [0x33383c, 0x6d6448, 0x4e5539][rsDice(seed, 59) % 3];
        return { kit: 100 + i, pot: C, face, bare: 1, rolled: C.rolled || 0, head: h === 9 ? ["head/cowl", rsCowl] : h === 8 ? ["head/pilot", rsPilotHead] : h < 2 ? ["head/wrap" + cloth[0], (p) => rsWrap(p, ...cloth)] : h === 3 || h === 5 ? ["head/knit" + knit, (p) => rsKnitCap(p, knit)] : h === 4 ? ["head/ball" + cap, (p) => rsBallCap(p, cap, 0)] : ["head/bare", (p) => { p.far || (p.use("leather", 0x2a211b), p.on(4).ball(0, 176, -3, 0.01, 0.01, 0.01, 4, 3)); }] };
      },
    },
    hired: {
      pot: { mat: "knit", plain: 0, dark: 0x3a382e, pack: rsWeb(0x5a5a44), pocket: 0x6b6148, boot: 0x7a5f42, glove: 0x3a3a34, palm: 0x2a2a26, tab: 0x8c3b2b }, tones: rsNoTones, webs: rsNoTones, carrier: (p, ...a) => rsCarrierWest(p, ...a),
      wear(seed, role, o) {
        const i = ((seed >> 2) * 5 + rsDice(seed >> 6, 51)) % rsHiredClothes.length, C = rsHiredClothes[i], cap = [0x6d6448, 0x33383c, 0x7d7460, 0x4e5539][rsDice(seed, 59) % 4], h = role === "marksman" ? 3 : role === "drone" ? 4 : (seed >> 2) % 5, more = rsDice(seed, 12) % 3;
        return { kit: 200 + i, pot: { ...C, plain: 1, legMat: "knit" }, rolled: C.rolled || 0, face: { beard: [2, 3, 1, 2][rsDice(seed, 53) % 4], mask: rsDice(seed, 54) % 3 ? 1 : 0 }, head: h < 3 ? ["head/ball" + cap + "e", (p) => rsBallCap(p, cap, 1)] : h === 3 ? ["head/hat", rsHat] : ["head/shell" + more, (p) => rsHelmet(p, 1, 0, 2, more)] };
      },
    },
  };
  // Rifles of an army are dealt out by the man's number
  { const deal = (L, seed) => { const i = L[rsDice(seed, 21) % L.length]; return { table: rfAKs[i].rail ? rfAK : rfAKwood, key: "arm/ak" + i, build: (p) => rfAKOf(p, rfAKs[i]) }; }, G = rsGunWest; rsGunWest = function (seed, role) { const a = rsArmyOf(seed); return a === "east" ? deal([0, 1, 0], seed) : a === "rebel" ? deal([2, 3, 4, 2, 3, 5], seed) : G(seed, role); }; }
  // Whoever builds a vest, a belt or a pack asks first whose it is
  var rsCarrierWest = rsCarrier; rsCarrier = function (p, ...a) { return (rsArmies[rsArmyNow].carrier || rsCarrierWest)(p, ...a); };
  { const waist = rsWaist; rsWaist = function (p, smock) { return (rsArmies[rsArmyNow].belt || waist)(p, smock); }; }
