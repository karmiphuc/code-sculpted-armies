  // ===== Eras: the guns, piece by piece =====
  // Near: rails with teeth, slots, pins, port, worn edges. Far: the same outline and colours from a handful of bars.
  // Three builds of the one rifle, so a section carries its own mixture; places (grips, muzzle, sight line, magazine) are the same in all three.
  var rfWorn = 0xa9b0b4, rfHole = ["bone", 0x121314];
  // Bare metal along the two upper edges of a bar (rows as in rfBar)
  function rfEdges(p, rows, edge = 0.5, hex = 0x8b9297, low = false) {
    if (p.far) return; p.use("steel", hex); const o = 0.05;
    for (const k of xe) for (const top of low ? [1, 0] : [1]) p.grid(rows.length - 1, 1, (s, t, q, i, j) => { const r = rows[i], c = Math.min(r[4] ?? edge, r[1] * 0.9, (r[3] - r[2]) * 0.45), a = 0.3 + 0.4 * j; q.x = (r[5] || 0) + k * (r[1] - c * a + o), q.y = r[0], q.z = top ? r[3] - c * (1 - a) + o : r[2] + c * (1 - a) - o; }, { flip: (k > 0) === !!top });
  }
  function rfBarW(p, rows, edge = 0.5, hex, low) { rfBar(p, rows, edge), rfEdges(p, rows, edge, hex, low); }
  // A rail: its bed and the teeth across it
  function rfRail(p, y0, y1, z, w = 2.2, hex = 0x33373b) {
    p.use("steel", hex), p.box(0, (y0 + y1) / 2, z + 0.35, w * 0.8, y1 - y0, 0.7); if (p.far) return p.box(0, (y0 + y1) / 2, z + 0.9, w, y1 - y0, 0.6);
    const n = Math.round((y1 - y0) / 1.5); p.use("steel", 0x596066); for (let i = 0; i < n; i++) p.box(0, y0 + (i + 0.5) * (y1 - y0) / n, z + 0.95, w, 0.85, 0.65);
  }
  // Pins and screws on both sides, at x: [y, z, radius]
  function rfPins(p, x, L, hex = rfWorn) { if (p.far) return; p.use("steel", hex); for (const [y, z, r = 0.42] of L) for (const k of xe) p.tube([[k * (x - 0.15), y, z], [k * (x + 0.16), y, z]], r, { seg: 6, cap: "bt" }); }
  function rfSlots(p, x, z, L, len = 3.6, high = 1.0) { if (p.far) return; p.use(...rfHole); for (const y of L) for (const k of xe) p.box(k * x, y, z, 0.22, len, high); }
  // The pistol grip with its ribs, and the guard round the trigger
  function rfGrips(p, hex, f = 1) {
    p.use("bone", hex), p.tube([[0, 1.1, 4.6], [0, 0, 0], [0, -1.3, -5.4]], [[1.55 * f, 2.3], [1.45 * f, 1.95], [1.7 * f, 2.4]], { seg: 8, up: [0, 1, 0] });
    p.use("steel", 0x3a3f44), p.tube([[0, 2.2, 3.6], [0, 4.2, 1.0], [0, 7.2, 1.1], [0, 8.4, 4.2]], [[0.85, 0.35]], { seg: 4 }); if (p.far) return;
    p.box(0, -1.45, -5.7, 3.5, 4.8, 0.7), p.use("steel", 0x8d9499), p.tube([[0, 4.6, 3.6], [0, 4.0, 2.4], [0, 4.5, 1.6]], [[0.42, 0.35]], { seg: 4 });
  }
  function rfForegrip(p, y, hex, z0 = 6, z1 = -4.2) {
    p.use("bone", hex), p.tube([[0, y - 0.6, z0], [0, y, (z0 + z1) / 2], [0, y + 0.4, z1]], [[1.5, 1.8], [1.38, 1.6], [1.6, 1.85]], { seg: 8, up: [0, 1, 0] }); if (p.far) return;
    p.use("steel", 0x33373b), p.box(0, y - 0.6, z0 - 0.7, 3.4, 4.6, 0.9), p.box(0, y + 0.45, z1 - 0.1, 3.5, 4.0, 0.6);
  }
  // Glasses. A tube with caps, or the open window with its hood
  function rfScope(p, y0, y1, z, r = 2.1) {
    const m = (y0 + y1) / 2; p.use("bone", 0x24272a), rfTurned(p, 0, z, [[y0, r * 0.7], [y0, r * 1.12], [y0 + 2.4, r * 1.12], [y0 + 3, r * 0.86], [y1 - 4, r * 0.86], [y1 - 3, r * 1.2], [y1, r * 1.2], [y1, r * 0.8]], 12);
    p.use("steel", 0x6d2b22), p.tube([[0, y1 - 0.5, z], [0, y1 - 0.25, z]], r * 0.95, { seg: 9, cap: "t" }), p.use("steel", 0x31485a), p.tube([[0, y0 + 0.25, z], [0, y0 + 0.5, z]], r * 0.9, { seg: 9, cap: "b" }); if (p.far) return;
    p.use("steel", 0x53595f), rfTurned(p, 0, z, [[y0 + 3.4, r * 0.95], [y0 + 4.6, r * 0.95]], 12), p.tube([[0, m, z + r * 0.7], [0, m, z + r * 1.35]], 1.05, { seg: 8, cap: "t" }), p.tube([[r * 0.7, m, z], [r * 1.35, m, z]], 1.0, { seg: 8, cap: "t" }), p.use("steel", rfWorn), p.box(0, m, z + r * 1.38, 1.3, 0.35, 0.25);
    p.use("steel", 0x3a3f44); for (const y of [m - 2.3, m + 2.3]) p.box(0, y, z - r * 0.5 - 1.8, 3.3, 1.5, 3.6), p.box(1.8, y, z - 4, 0.8, 1.0, 1.0);
  }
  function rfWindow(p, y, z) { // z: the middle of the window
    p.use("bone", 0x26292c), rfBar(p, [[y - 4.4, 1.9, z - 4.2, z - 1.6], [y - 3.9, 2.2, z - 4.4, z - 1.3], [y + 3.4, 2.2, z - 4.4, z - 1.3], [y + 3.9, 1.9, z - 4.2, z - 1.6]], 0.5);
    for (const k of xe) p.box(k * 2.0, y + 0.8, z + 0.1, 0.55, 4.0, 3.4); p.box(0, y + 0.8, z + 1.95, 4.5, 4.4, 0.55);
    p.use("steel", 0x7fa3ad), p.box(0, y + 0.9, z + 0.1, 3.5, 0.3, 3.1); if (p.far) return;
    p.use("steel", 0xd05a35), p.box(0, y + 0.7, z, 0.5, 0.1, 0.5), rfPins(p, 2.25, [[y - 2.6, z - 2.7, 0.5], [y - 0.6, z - 2.7, 0.35]], 0x565c62), p.use("steel", 0x3a3f44), p.box(0, y, z - 4.7, 3.0, 5.0, 0.9);
  }
  // What sits on the front rail: a box with two eyes (light one tone, so it is seen), and a lamp on the right
  function rfBox(p, y, z, hex) { p.use("bone", hex), rfBar(p, [[y - 3.4, 1.8, z, z + 2.0], [y + 3, 1.95, z, z + 2.3]], 0.4); if (p.far) return; p.use(...rfHole), p.tube([[-0.9, y + 2.9, z + 1.2], [-0.9, y + 3.2, z + 1.2]], 0.55, { seg: 7, cap: "t" }), p.tube([[0.9, y + 2.9, z + 1.2], [0.9, y + 3.2, z + 1.2]], 0.55, { seg: 7, cap: "t" }), p.box(0, y - 1.6, z + 2.2, 1.5, 1.4, 0.3), p.use("bone", 0x202224), p.tube([[1.3, y - 3.2, z + 0.9], [2.2, y - 5, z + 0.2], [2.3, y - 8, z - 1.4]], 0.28, { seg: 4, cap: "" }); }
  function rfLamp(p, x, y, z) { p.use("steel", 0x2f3336), rfTurned(p, x, z, [[y - 4, 0.1], [y - 4, 1.05], [y + 1.4, 1.05], [y + 2.6, 1.45], [y + 4.4, 1.45], [y + 4.4, 1.1]], 9), p.use("steel", 0xdfe3d2), p.tube([[x, y + 4.0, z], [x, y + 4.2, z]], 1.1, { seg: 8, cap: "t" }), p.far || (p.use("steel", 0x596066), p.box(x * 0.78, y - 1, z, 1.2, 2.4, 1.3)); }
  // Muzzles: a brake with its ports, or the long can
  function rfBrake(p, y0, y1, z, r = 1.45) { p.use("steel", 0x3f454b), rfTurned(p, 0, z, [[y0, r * 0.7], [y0 + 0.5, r], [y0 + 0.5, r], [y1, r * 0.94], [y1, r * 0.94], [y1, r * 0.45]], 10); if (p.far) return; p.use(...rfHole); const n = Math.max(2, Math.round((y1 - y0) / 2.2)); for (let i = 0; i < n; i++) p.box(0, y0 + 1.7 + i * (y1 - y0 - 1.6) / n, z + 0.2, r * 2.16, 0.95, 1.2); p.tube([[0, y1 + 0.02, z], [0, y1 + 0.05, z]], r * 0.45, { seg: 7, cap: "t" }); }
  function rfCan(p, y0, y1, z, hex, r = 1.95) { p.use("steel", hex), rfTurned(p, 0, z, [[y0, r * 0.6], [y0 + 1, r], [y1 - 0.8, r], [y1, r * 0.82], [y1, r * 0.82], [y1, r * 0.4]], 12); if (p.far) return; p.use("steel", 0x6b7176); for (let i = 0; i < 3; i++) rfTurned(p, 0, z, [[y0 + 1.6 + i * 0.9, r + 0.12], [y0 + 2.0 + i * 0.9, r + 0.12]], 12); p.use(...rfHole), p.tube([[0, y1 + 0.02, z], [0, y1 + 0.05, z]], r * 0.4, { seg: 7, cap: "t" }); }
  // A magazine. Origin: the middle of the fist round it. rows as the tube goes down, ribs across, a window that shows the brass, a foot
  function rfMagazine(p, hex, foot, C, w, d) {
    const f = p.far ? 1.2 : 1; p.on(23).use("bone", hex), p.tube(C, [[w * f, d]], { seg: 8, up: [0, 1, 0] }); const e = C.at(-1), at = (t) => { const i = Math.min(C.length - 2, Math.floor(t * (C.length - 1))), u = t * (C.length - 1) - i; return C[i].map((v, j) => knMix(v, C[i + 1][j], u)); };
    p.use("bone", foot), p.box(0, e[1] + 0.1, e[2] - 0.3, w * 2.3 * f, d * 2.25, 1.3); if (p.far) return;
    p.use("bone", hex); for (const t of [0.42, 0.56, 0.70, 0.84]) { const q = at(t); p.box(0, q[1], q[2], w * 2.14, d * 1.9, 0.55); }
    p.use("brass", 0xb98f42); for (const k of xe) { const a = at(0.5), b = at(0.88); p.tube([[k * (w + 0.03), a[1] - d * 0.45, a[2]], [k * (w + 0.03), b[1] - d * 0.45, b[2]]], [[0.12, 0.35]], { seg: 4, up: [0, 1, 0] }); }
    const q = C[0]; p.tube([[0, q[1] - d * 0.6, q[2] + 0.3], [0, q[1] + d * 0.75, q[2] + 0.5]], 0.55, { seg: 6, cap: "bt" }); // the first round lies on top
  }

  // ----- The rifle: short, its magazine behind the grip -----
  // skin: body, second tone, magazine, foot of it. glass "tube" | "window", can: the long silencer
  var rfSkins = [
    { body: 0x86694a, two: 0x7a5f42, mag: 0x806446, foot: 0x5f4a34, grip: 0x7a5f42, box: 0x35393a, glass: "tube", can: 0x86694a, lamp: 1, metal: 0x7b6046 },
    { body: 0x34383a, two: 0x6a6d49, mag: 0x9a8456, foot: 0x6f5f3e, grip: 0x34383a, box: 0xa08a5c, glass: "window", can: 0x7d6c49, lamp: 0 },
    { body: 0x646a4a, two: 0x2f3334, mag: 0x4a4e3a, foot: 0x2b2e2c, grip: 0x2f3334, box: 0xa08a5c, glass: "window", can: 0, lamp: 1 }];
  var rfSkinOf = (seed) => rsLook === 0 ? 0 : rsDice(seed, 21) % 3;
  function rfRifleOf(p, n) {
    const K = rfSkins[n], f = p.far ? 1.2 : 1, near = !p.far; p.on(21);
    // The butt: ribbed rubber, the shell with a recess, a raised cheek in the second tone
    p.use("bone", 0x1f2122), rfBar(p, [[-32, 1.8 * f, -3.0, 10.8], [-31, 2.05 * f, -3.3, 11.1], [-30, 2.05 * f, -3.3, 11.1]], 0.7); if (near) for (let i = 0; i < 5; i++) p.box(0, -32.1, -1.2 + i * 2.6, 3.2, 0.5, 1.0);
    const S = [[-30, 2.0 * f, -2.9, 10.6], [-25, 2.05 * f, -1.9, 10.6], [-20.5, 2.1 * f, 1.0, 10.6], [-8.4, 2.1 * f, 1.2, 10.4], [-6.6, 2.0 * f, 3.6, 10.2], [9, 2.0 * f, 3.8, 10.0]]; p.use("bone", K.body), rfBarW(p, S, 0.8, 0xb9b39c);
    if (near) {
      p.use(...rfHole); for (const k of xe) p.box(k * 2.0, -26.2, 3.6, 0.2, 4.2, 5.0); p.use("bone", K.two); for (const k of xe) p.tube([[k * 2.02, -28.2, 1.2], [k * 2.1, -24.2, 6.2]], [[0.25, 0.7]], { seg: 4, up: [0, 0, 1] });
      for (const k of xe) p.box(k * 2.08, -14.2, 4.2, 0.3, 9.4, 0.5), p.box(k * 2.08, -14.2, 2.2, 0.3, 9.4, 0.5); // ribs of the well
      p.use("steel", 0x6b7176), p.tube([[-2.0, -28, -0.6], [-3.3, -28, -0.6], [-3.3, -26, 0], [-2.0, -26, 0]], 0.3, { seg: 4, cap: "" }); // the loop of the sling
    }
    p.use("bone", K.two), rfBar(p, [[-27, 1.7 * f, 9.6, 10.9], [-26, 1.9 * f, 9.6, 11.3], [-14, 1.9 * f, 9.6, 11.3], [-13, 1.7 * f, 9.6, 11.0]], 0.8);
    // The receiver of metal on top, port and bolt on the right, handle in its slot on the left
    const M = [[-13, 1.75 * f, 8.6, 11.1], [-12, 1.9 * f, 8.2, 11.3], [14.4, 1.9 * f, 8.0, 11.3], [15, 1.8 * f, 8.0, 11.2]]; p.use(K.metal ? "bone" : "steel", K.metal || 0x4c5258), rfBarW(p, M, 0.6, K.metal ? 0xa58a68 : rfWorn);
    if (near) {
      p.use(...rfHole), p.box(2.02, -8.2, 8.2, 0.35, 7.6, 2.5), p.use("steel", 0xb4babd), p.box(2.12, -7.2, 8.3, 0.3, 4.8, 1.6), p.use("steel", 0x3a3f44), p.tube([[2.0, -12.4, 6.9], [2.8, -12.8, 8.2], [2.0, -12.6, 9.6]], [[0.5, 0.7]], { seg: 4 });
      p.use(...rfHole), p.box(-1.96, 7, 9.8, 0.2, 12, 0.9), p.use("steel", rfWorn); for (const k of xe) p.tube([[k * 2.0, 1.2, 6.3], [k * 2.45, 1.2, 6.3]], 0.75, { seg: 7, cap: "t" }), p.box(k * 2.4, 2.4, 6.5, 0.3, 2.2, 0.6);
      p.use("steel", 0xb5422e), p.box(-2.03, 3.9, 6.9, 0.12, 0.6, 0.6), p.box(-2.03, 0.0, 7.7, 0.12, 0.35, 0.35), rfPins(p, 2.02, [[-5, 5.2], [5.6, 5.0], [-22.4, 8.8, 0.5], [-9.6, 2.4]]);
    }
    p.use("steel", 0x6b7176), p.tube([[-1.8, 7, 10], [-5.9, 7, 10]], 0.6, { seg: 6 }), p.use("bone", 0x24272a), p.tube([[-4.2, 7, 10], [-6.6, 7, 10]], 0.95, { seg: 7, cap: "bt" });
    // The guard of the barrel: eight-sided, slots along it
    const H = [[9, 2.1 * f, 4.4, 10.2], [10.6, 2.35 * f, 4.2, 10.9], [28, 2.15 * f, 4.9, 10.9], [31, 1.75 * f, 5.8, 10.6]]; p.use("bone", K.two), rfBarW(p, H, 1.2, n === 1 ? 0x9b9d74 : 0x7b8185);
    rfSlots(p, 2.27, 7.7, [13.4, 18.2, 23.0, 27.2], 3.2, 1.1); if (near) { p.use(...rfHole); for (let i = 0; i < 5; i++) p.box(0, 24.2 + i * 1.5, 5.0, 2.4, 0.7, 0.9); rfPins(p, 2.2, [[10.4, 6.0, 0.4], [29.4, 8, 0.4]]); }
    rfRail(p, -11.5, 30, 11.1, 2.3);
    // Barrel
    p.use("steel", 0x40464c), p.tube([[0, 30, 9], [0, K.can ? 35 : 42, 9]], 0.95 * f, { seg: 8 }); if (near) p.box(0, 32.2, 9, 2.7, 2.0, 3.1), p.box(0, 32.2, 11.2, 0.7, 1.4, 2.4), p.box(1.5, 32.2, 9, 0.4, 1.0, 1.0);
    if (K.can) rfCan(p, 33.6, 47, 9, K.can); else rfBrake(p, 40.4, 47, 9);
    rfGrips(p, K.grip, f), rfForegrip(p, 20.6, K.two === 0x6a6d49 ? 0x2d3031 : K.two);
    if (K.glass === "tube") rfScope(p, -5, 9, 17); else { rfWindow(p, 4.6, 17), near && (p.use("steel", 0x3a3f44), p.box(0, -7.6, 13.4, 2.4, 1.4, 1.6), p.box(0, -7.6, 15, 2.6, 0.5, 2.6), p.use(...rfHole), p.box(0, -7.85, 15.3, 0.7, 0.2, 0.7)); }
    rfBox(p, 24.4, 12.7, K.box); if (K.lamp) rfLamp(p, 3.3, 25.6, 8.2);
    rfMagazine(p, K.mag, K.foot, [[0, 0, 8.5], [0, 0.3, 3.5], [0, 0.9, -1], [0, 1.9, -5.4]], 1.3, 3.1);
  }
  function rfRifle(p) { rfRifleOf(p, 0); }

  // ----- The light machine gun: long and heavy in front, a box of belt under it, the legs on their own bone -----
  function rfMGun(p) {
    const f = p.far ? 1.2 : 1, near = !p.far, tan = 0xa08a5c, dark = 0x2d3031; p.on(21);
    p.use("bone", 0x1f2122), rfBar(p, [[-33, 1.9 * f, -3.0, 9.6], [-32, 2.15 * f, -3.4, 10], [-31, 2.15 * f, -3.4, 10]], 0.7);
    // An open butt: an upper beam, a lower strut, and the plate that joins them
    const U = [[-31, 2.0 * f, 5.4, 9.8], [-16, 1.9 * f, 5.4, 9.6], [-10.6, 2.1 * f, 4.8, 9.8]]; p.use("bone", tan), rfBarW(p, U, 0.8, 0xc4b68e), p.use("bone", tan), rfBar(p, [[-31, 1.9 * f, -3.0, 6], [-28, 1.8 * f, -2.8, 6]], 0.6), p.tube([[0, -28.6, -1.6], [0, -20, 2.6], [0, -13, 5.6]], [[1.4 * f, 1.2]], { seg: 6, up: [0, 0, 1] });
    if (near) p.use("steel", 0x6b7176), p.tube([[-1.9, -26, 7.6], [-3.4, -26, 7.6], [-3.4, -23.6, 7.6], [-1.9, -23.6, 7.6]], 0.32, { seg: 4, cap: "" });
    // The box of the works in pressed steel, ribs along it; tray and cover, hinge in front
    const B = [[-11, 2.2 * f, 4.4, 9.4], [-10, 2.45 * f, 4.2, 9.8], [18, 2.45 * f, 4.2, 9.8], [19, 2.2 * f, 4.6, 9.6]], C = [[-7.4, 2.5 * f, 9.8, 11.6], [-5.6, 2.85 * f, 9.8, 12.9], [12.6, 2.85 * f, 9.8, 12.9], [15.4, 2.3 * f, 9.8, 11.4]];
    p.use("steel", 0x4c5258), rfBarW(p, B, 0.5, rfWorn, true), p.use("steel", 0x3c4146), rfBarW(p, C, 0.9, rfWorn);
    if (near) {
      p.use("steel", 0x5f666c); for (const k of xe) p.box(k * 2.5, 6, 8.6, 0.35, 19, 0.7), p.box(k * 2.5, 6, 5.4, 0.35, 19, 0.7); p.use(...rfHole), p.box(2.55, 3.4, 7, 0.25, 8, 1.3), p.box(-2.7, 9.5, 10.2, 0.8, 7.2, 1.4), p.box(2.8, 9.5, 10.2, 0.6, 6, 1.1);
      p.use("steel", 0x8d9499), p.tube([[2.5, 4, 8], [4.6, 4, 8]], 0.55, { seg: 6 }), p.use("bone", 0x24272a), p.tube([[4.0, 4, 8], [5.8, 4, 8]], 0.95, { seg: 7, cap: "bt" }), p.use("steel", rfWorn), p.tube([[-2.6, 14.4, 11.2], [2.6, 14.4, 11.2]], 0.55, { seg: 6, cap: "bt" }), p.box(0, -7.2, 11.9, 2.2, 1.3, 0.8), rfPins(p, 2.55, [[-7.6, 6.8, 0.55], [-3.4, 5.2], [14.4, 7.2, 0.55], [16.4, 5.2]]);
      p.use("steel", 0xb5422e), p.box(-2.55, 0.6, 6.9, 0.14, 0.6, 0.6);
    }
    rfRail(p, -4.6, 11.6, 12.8, 2.3), rfGrips(p, dark, f);
    // The guard: vents above, rails at the sides, a strap of cloth round the front
    const H = [[19, 2.4 * f, 4.2, 10], [20.4, 2.75 * f, 3.8, 10.2], [34, 2.6 * f, 4.4, 10.2], [36, 2.1 * f, 5.2, 9.8]]; p.use("bone", tan), rfBarW(p, H, 1.3, 0xc4b68e), rfSlots(p, 2.68, 7.4, [23, 27.6, 32], 3.0, 1.1), rfForegrip(p, 21, dark, 5, -4);
    p.use("steel", 0x3a3f44), p.tube([[0, 36, 8], [0, 60, 8]], p.far ? 1.7 : 1.3, { seg: 9 }), p.tube([[0, 35.4, 5.2], [0, 49, 5.2], [0, 50, 7.4]], 0.8, { seg: 6 }), rfBrake(p, 58.6, 66, 8, 1.75);
    if (near) {
      p.use("steel", 0x596066); for (let i = 0; i < 11; i++) p.tube([[0, 37 + i * 1.15, 8], [0, 37.5 + i * 1.15, 8]], 1.72, { seg: 9, cap: "bt" }); p.box(0, 51, 8, 3.2, 2.4, 3.6), p.box(0, 53.6, 11, 0.8, 1.2, 4.2), p.box(-0.9, 53.6, 12, 0.4, 1.2, 2.8), p.box(0.9, 53.6, 12, 0.4, 1.2, 2.8);
      p.use(...rfHole); for (let i = 0; i < 4; i++) p.box(0, 23 + i * 3, 10.15, 1.4, 1.6, 0.25);
    }
    // Handle to change the barrel
    p.use("steel", 0x596066), p.tube([[2.2, 24, 10], [3.6, 23, 13.8]], 0.6, { seg: 5 }), p.use("bone", dark), p.tube([[3.6, 23.6, 14], [3.6, 13.4, 14.6]], [1.1, 1.0], { seg: 7, cap: "bt" }); if (near) for (let i = 0; i < 4; i++) p.tube([[3.6, 15 + i * 2, 14.5], [3.6, 15.7 + i * 2, 14.5]], 1.25, { seg: 7, cap: "bt" });
    rfScope(p, -4, 7, 16.5, 2.0);
    // The bag of the belt: cloth on a frame, a flap with its buckle, brass in black links up into the tray
    p.on(23).use("linen", 0x8d7c52), p.loft([[-7.8, 4.7, 5.6, 5.6, 0], [-6.4, 5.5, 6.4, 6.4, 0], [4.8, 5.6, 6.6, 6.6, 0], [6.6, 5.0, 6.0, 6.0, 0]], { seg: 14, square: 4.4, cap: "bt", shade: (th, t) => 0.92 + 0.14 * Math.sin(th * 4 + t * 6) });
    if (near) { p.use("linen", 0xb9a878); for (const z of [-4.6, 3.4]) p.loft([[z, 5.75, 6.75, 6.75, 0], [z + 1.2, 5.75, 6.75, 6.75, 0]], { seg: 14, square: 4.4 }); p.use("linen", rsPot.dark); for (const k of xe) p.box(k * 5.75, 0, -0.6, 0.4, 2.2, 11.6), p.use("bone", 0x24272a), p.box(k * 5.95, 0, 0.4, 0.6, 3.0, 2.2), p.use("linen", rsPot.dark); }
    for (let i = 0, n = near ? 9 : 2; i < n; i++) { const t = i / (n - 1), x = -4.2 - 1.6 * Math.sin(t * Math.PI); p.use("brass", 0xb98f42), p.at(x, 0, 5.2 + t * 6.6, 0, (t - 0.5) * 0.9, 0, () => { p.box(0, -0.8, 0, 0.95, 4.6, near ? 0.8 : 3); if (near) p.use("steel", 0x9c5a35), p.tube([[0, 1.5, 0], [0, 3.6, 0]], [0.38, 0.1], { seg: 5 }), p.use("steel", 0x26292c), p.box(0.1, -0.9, 0, 1.15, 1.2, 0.95); }); }
    p.on(24).use("steel", 0x3f444b); for (const k of xe) { p.use("steel", 0x3f444b), p.tube([[0, 0, 0], [k * 2.2, 0, -6], [k * 7.5, 0, -23.6]], [0.8, 0.85, 0.65], { seg: 6 }), near && (p.use("steel", 0x6b7176), p.tube([[k * 4.4, 0, -13], [k * 7.5, 0, -23.6]], 0.55, { seg: 5 }), p.tube([[k * 4.1, 0, -12.2], [k * 4.5, 0, -13.6]], 1.15, { seg: 7, cap: "bt" })), p.use("bone", 0x1f2122), p.box(k * 7.7, 0, -24.3, 3.0, 3.4, 1.2); }
  }
