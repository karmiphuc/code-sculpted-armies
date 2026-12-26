  // ===== Eras: other arms than the rifle and the light machine gun =====
  // All in gun space, as in 04zr-rifle.js: cm, origin the middle of the fist round the pistol grip, y along the barrel, z up to the sights, x to his right.
  // The marksman's rifle sits on bone 21, its magazine on 23, its legs on 24, like the machine gun. What he takes up for a moment
  // (pistol, launcher, grenade) sits on bone 22 with its origin at 0, 0, 0.
  // (fore was wished at y 27: with the butt at -36 his left arm ends 10 cm before that. 18 is the furthest he reaches from every hold, within 2.4 cm)
  var rfDMR = { butt: [0, -36, 4], muzzle: [0, 78, 8], bore: 8, sight: 17, grip: [0, 0, 0], fore: [0, 16.5, 1.6], back: [0.5, -20, -4], mag: [0, 11, -5], handle: [4.2, -4, 8.5], tilt: [0, -0.22, 0.975], foreTilt: [0, 0.12, 0.993], low: [[0, 78, 8], [0, -36, -4], [0, 12, -13]], pod: [0, 46, 5.6], leg: 25, load: "magFront" };
  // The left fist lies over the right one from HIS LEFT, so its x is negative; its thumb points forward along the slide
  var rfPistolGun = { grip: [0, 0, 0], muzzle: [0, 15, 6.2], bore: 6.2, sight: 9.2, fore: [-2.6, 1.6, -1.2], tilt: [0, 0.05, 0.999], foreTilt: [0.10, 0.42, 0.90], low: [[0, 15, 5], [0, -2, -7]], pod: null };
  // On the right shoulder: rest is the place that lies on it, side is the x of the sight line, rear is where the back blast leaves
  var rfTubeGun = { grip: [0, 0, 0], muzzle: [0, 42, 12], rear: [0, -58, 12], bore: 12, sight: 20, side: -7, rest: [0, -22, 6.4], tail: [-3.6, -40, 13], tailTilt: [0, 1, 0], tailWay: [0.9, 0, -0.4], fore: [0, 17, 3], tilt: [0, -0.22, 0.975], foreTilt: [0, 0.12, 0.993], low: [[0, 42, 7], [0, -58, 5.4], [0, 0, -7], [0, 17, -2]], pod: null };

  // A bar along the barrel with broken edges. rows: [y, half its breadth, lowest z, highest z, edge, x of its middle], y growing
  function rfBar(p, rows, edge = 0.5, cap = "bt") {
    const k = 1 + (p.thicker || 0), at = (r) => { const w = r[1] * (r[1] < 2.5 ? k : 1), h = (r[3] - r[2]) / 2 * (r[3] - r[2] < 5 ? k : 1), m = (r[3] + r[2]) / 2, c = Math.min(r[4] ?? edge, w * 0.9, h * 0.9), x = r[5] || 0; return (p.far ? [[w, h], [w, -h], [-w, -h], [-w, h], [w, h]] : [[w, h - c], [w, c - h], [w - c, -h], [c - w, -h], [-w, c - h], [-w, h - c], [c - w, h], [w - c, h], [w, h - c]]).map((q) => [x + q[0], r[0], m + q[1]]); }, R = rows.map(at), n = p.far ? 4 : 8;
    p.grid(n, rows.length - 1, (s, t, o, i, j) => { const q = R[j][i]; o.x = q[0], o.y = q[1], o.z = q[2]; });
    for (const e of cap) { const r = e === "t" ? rows.at(-1) : rows[0], q = e === "t" ? R.at(-1) : R[0]; p.group++; const c = p.vert(r[5] || 0, r[0], (r[2] + r[3]) / 2, 0, 0), b = p.P.length / 3; q.forEach((v) => p.vert(...v, v[0], v[2])); for (let i = 0; i < n; i++) e === "t" ? p.I.push(c, b + i, b + i + 1) : p.I.push(c, b + i + 1, b + i); }
  }
  // Turned on the lathe about a line along y at x, z. rows: [y, radius], a row told twice makes a hard edge. Going back in y shows the inside
  function rfTurned(p, x, z, rows, n = 12, shade = null) {
    const k = p.thicker || 0, seg = p.far ? 7 : n, f = (r) => r * (1 + k * knClamp(1 - (r - 3) / 6)); let from = 0;
    for (let e = 1; e <= rows.length; e++) if (e === rows.length || rows[e][0] === rows[e - 1][0] && rows[e][1] === rows[e - 1][1]) {
      const run = rows.slice(from, e); from = e;
      if (run.length > 1) p.grid(seg, run.length - 1, (s, t, o, i, j) => { const a = s * knTau, r = f(run[j][1]); o.x = x - Math.sin(a) * r, o.z = z - Math.cos(a) * r, o.y = run[j][0], shade && (o.shade = shade(a, run[j][0])); }, { flip: true });
    }
  }
  var rfInk = ["bone", 0x24262a], rfIron = ["steel", 0x565c64], rfDark = ["steel", 0x3f444b], rfOlive = ["bone", 0x565840], rfSand = ["linen", 0xa3935f];
  function rfLegs(p) { p.on(24).use(...rfDark); for (const k of xe) p.tube([[0, 0, 0], [k * 2.2, 0, -6], [k * 7.5, 0, -23.6]], [0.7, 0.8, 0.7], { seg: 5 }), p.box(k * 7.7, 0, -24.4, 2.6, 2.6, 1.0); } // (as on the machine gun)

  // ----- The marksman's rifle: long and slim, green furniture, a big glass on top -----
  function rfDMRifle(p) {
    const f = p.far ? 1.2 : 1, near = !p.far, green = 0x6b6f4c, light = 0xa7a883, dark = 0x2d3031; p.on(21);
    // Butt: pad, a spine with a hollow under it, the cheek on two screws, the hook for the left hand
    p.use("bone", 0x1f2122), rfBar(p, [[-36.4, 1.7 * f, -3.6, 10.6], [-35.4, 1.95 * f, -4.0, 11], [-34.2, 1.95 * f, -4.0, 11]], 0.8);
    const S = [[-34.2, 1.75 * f, -3.6, 9.6], [-28.6, 1.75 * f, -2.8, 9.6], [-27.4, 1.7 * f, 0.6, 9.6], [-17, 1.7 * f, 3.0, 9.6], [-10, 1.85 * f, 3.8, 9.8]]; p.use("bone", green), rfBarW(p, S, 0.7, light);
    p.use("bone", dark), rfBar(p, [[-31, 1.7, 9.6, 11.6], [-29.6, 2.0, 9.2, 12.4], [-18, 2.0, 9.2, 12.4], [-16.4, 1.6, 9.6, 11.4]], 0.9);
    if (near) { p.use("steel", 0x8d9499); for (const y of [-27.4, -20.4]) p.tube([[1.7, y, 7.8], [2.6, y, 7.8]], 0.9, { seg: 8, cap: "t" }); p.use(...rfHole); for (const k of xe) p.box(k * 1.72, -24, 5.4, 0.2, 7.4, 2.0); p.use("steel", 0x596066), p.tube([[0, -33, -3.4], [0, -33, -5.4]], 0.9, { seg: 7, cap: "bt" }), p.tube([[-1.7, -31.6, 2], [-3, -31.6, 2], [-3, -29.6, 2], [-1.7, -29.6, 2]], 0.3, { seg: 4, cap: "" }); }
    // Receiver in two halves
    const U = [[-10.4, 1.8 * f, 5.8, 10.6], [-9, 2.0 * f, 5.4, 11], [17, 2.0 * f, 5.4, 11]], L = [[-7.4, 1.7 * f, 3.4, 5.6], [6, 1.75 * f, 3.0, 5.6], [6.4, 2.1 * f, 1.2, 5.6], [15.2, 2.1 * f, 1.6, 5.6]]; p.use("steel", 0x4c5258), rfBarW(p, U, 0.6, rfWorn), p.use("steel", 0x3c4146), rfBarW(p, L, 0.45, 0x7d848a, true);
    if (near) {
      p.use(...rfHole), p.box(2.02, 5.6, 8.3, 0.25, 8.4, 2.4), p.use("steel", 0xb4babd), p.box(2.1, 5.2, 8.3, 0.25, 5.6, 1.5), p.use("steel", 0x3a3f44), p.box(2.2, 6, 6.6, 0.4, 7.6, 0.8); for (const k of xe) p.box(k * 2.12, 10.8, 3.6, 0.25, 6.6, 0.5), p.box(k * 2.12, 10.8, 2.4, 0.25, 6.6, 0.5);
      rfPins(p, 1.95, [[-6.4, 6.6, 0.5], [3.4, 4.6], [16, 6.6, 0.5], [-1.8, 4.8, 0.6]]), p.use("steel", 0xb5422e), p.box(-2.0, 0.6, 5.2, 0.12, 0.6, 0.6);
    }
    p.use("steel", 0x8d9499), p.tube([[1.5, -4, 8.5], [4.4, -4, 8.5]], 0.6, { seg: 6 }), p.use("bone", 0x24272a), p.tube([[4.0, -4, 8.5], [5.9, -4, 8.5]], 0.95, { seg: 7, cap: "bt" });
    rfGrips(p, dark, f), rfForegrip(p, 17.9, dark, 6, -3.4);
    // The long guard: eight-sided and slotted, the rail over all of it
    const H = [[17, 2.3 * f, 4.8, 11], [18.6, 2.5 * f, 4.5, 11.1], [45.4, 2.2 * f, 5.1, 10.9], [47.4, 1.8 * f, 5.8, 10.4]]; p.use("bone", green), rfBarW(p, H, 1.25, light); rfSlots(p, 2.36, 8.0, [22, 27, 32, 37, 42], 3.3, 1.1);
    if (near) { p.use(...rfHole); for (let i = 0; i < 5; i++) p.box(0, 24 + i * 4.6, 5.0, 1.3, 2.6, 0.5); } rfRail(p, -8.6, 46, 11, 2.2);
    p.use("steel", 0x3a3f44), p.tube([[0, 47, 8], [0, 71, 8]], 1.1 * f, { seg: 9, cap: "" }), near && p.box(0, 50.6, 8.1, 2.8, 3.2, 3.7);
    p.use(...rfSand), p.tube([[0, 55.4, 8], [0, 56, 8], [0, 59, 8], [0, 62, 8], [0, 66, 8]], [1.1, 1.6 * f, 1.42 * f, 1.62 * f, 1.4 * f], { seg: 8, cap: "", shade: null }), near && (p.use("linen", 0x6b6840), p.tube([[0, 58.6, 8], [0, 59.3, 8]], 1.72, { seg: 8 }), p.tube([[0, 63.4, 8], [0, 64.1, 8]], 1.72, { seg: 8 }));
    rfBrake(p, 69.6, 78, 8, 1.85);
    // The big glass in two rings, its caps thrown open, turrets above and at the side
    p.use("bone", 0x24272a), rfTurned(p, 0, 17, [[-9, 1.6], [-9, 2.4], [-5.2, 2.4], [-4, 1.7], [11, 1.7], [15.4, 2.95], [23, 3.05], [23, 2.3]], 12), p.use("steel", 0x31485a), p.tube([[0, 22.3, 17], [0, 22.5, 17]], 2.6, { seg: 10, cap: "t" }), p.tube([[0, -8.7, 17], [0, -8.5, 17]], 2.0, { seg: 9, cap: "b" });
    p.use("steel", 0x3a3f44); for (const y of [-1.4, 9.2]) rfBar(p, [[y - 1.2, 2.1, 12.2, 19.1], [y + 1.2, 2.1, 12.2, 19.1]], 1.2);
    p.use("steel", 0x596066), p.tube([[0, 3.8, 18], [0, 3.8, 21.2]], 1.45, { seg: 9, cap: "t" }), near && (p.tube([[1, 3.8, 17], [4.0, 3.8, 17]], 1.35, { seg: 9, cap: "t" }), rfTurned(p, 0, 17, [[-3.8, 2.0], [-2.7, 2.0]], 12), p.use("steel", rfWorn), p.tube([[0, 3.8, 19.4], [0, 3.8, 19.8]], 1.55, { seg: 9 }), p.box(0, 3.8, 21.25, 0.4, 2.2, 0.15), p.use("bone", 0x24272a), p.tube([[0, 23.4, 22.6], [0, 24.0, 22.8]], 2.9, { seg: 10, cap: "bt" }));
    // Magazine (origin: the fist round it) and legs
    rfMagazine(p, 0x4a4e3a, 0x25282a, [[0, 0, 8], [0, 0.2, 3], [0, 0.5, -2], [0, 0.8, -6.6]], 1.5, 3.5);
    rfLegs(p);
  }

  // ----- The pistol: a light slide on a dark frame -----
  function rfPistol(p) {
    const near = !p.far; p.on(22).use("bone", 0x8d7a50), rfBar(p, [[-3.6, 1.15, 3.2, 5.0], [2, 1.25, 3.0, 5.2], [12.4, 1.2, 3.5, 5.2]], 0.35);
    const S = [[-4.2, 1.2, 5.0, 7.9], [-3.6, 1.38, 5.0, 8.2], [13.8, 1.38, 5.0, 8.2], [14.6, 1.1, 5.2, 7.7]]; p.use("steel", 0x4e545a), rfBarW(p, S, 0.5, 0xc0c6c9);
    p.use("bone", 0x8d7a50), p.tube([[0, 0.4, 4.0], [0, -0.5, 0], [0, -1.9, -5.4]], [[1.45, 2.4], [1.4, 2.2], [1.55, 2.5]], { seg: 8, up: [0, 1, 0] }), p.use("bone", 0x24272a), p.box(0, -2.0, -5.9, 3.2, 5.4, 1.0);
    p.tube([[0, 2.0, 3.2], [0, 3.0, 0.9], [0, 5.8, 0.9], [0, 6.8, 3.2]], [[0.8, 0.35]], { seg: 4 });
    if (!near) return;
    p.use("steel", 0x8d9499), p.tube([[0, 13.6, 6.4], [0, 15, 6.4]], 0.75, { seg: 7 }), p.use(...rfHole), p.tube([[0, 15.02, 6.4], [0, 15.05, 6.4]], 0.45, { seg: 6, cap: "t" }), p.box(1.25, 4.2, 7.3, 0.35, 4.4, 1.5), p.use("steel", 0xb4babd), p.box(1.3, 4.2, 7.2, 0.3, 3.6, 0.9);
    p.use("bone", 0x24272a), p.box(0, -3.2, 8.6, 1.7, 0.9, 1.0), p.box(0, 13.2, 8.6, 0.5, 1.2, 0.9); for (let i = 0; i < 5; i++) p.box(0, -3.2 + i * 0.85, 6.6, 2.86, 0.32, 2.2), i < 3 && p.box(0, 10 + i * 0.85, 6.6, 2.86, 0.32, 2.2);
    p.use("steel", 0x33373c), p.tube([[0, -3.6, 5.6], [0, -5.0, 6.8]], [[0.5, 0.6]], { seg: 4 }), p.box(-1.3, 1.4, 4.4, 0.4, 2.6, 0.8), p.tube([[0, 4.1, 3.1], [0, 3.6, 2.0], [0, 4.0, 1.3]], [[0.4, 0.3]], { seg: 4 }); rfLamp(p, 0, 9.4, 2.4);
  }

  // ----- The short launcher of the grenadier: a fat tube over a pistol grip, a stock folded to the side, a leaf to aim by -----
  function rfForty(p) {
    const near = !p.far, n = near ? 13 : 7; p.on(22).use("bone", 0x33373a), rfTurned(p, 0, 7.4, [[-6, 2.2], [-5, 2.8], [6, 2.9], [22, 2.8], [23, 3.0], [24, 3.0], [24, 2.1]], n), p.use(...rfInk), p.tube([[0, 24.02, 7.4], [0, 22, 7.4]], 2.05, { seg: n, cap: "bt" });
    p.use("bone", 0x7d6c49), rfBar(p, [[-5, 1.5, 2.6, 5.2], [-3, 1.7, 2.2, 5.4], [7, 1.7, 3.2, 5.4], [18, 1.4, 4.0, 5.2]], 0.5), p.tube([[0, 0.6, 3.6], [0, -0.4, 0], [0, -1.8, -5.2]], [[1.5, 2.3], [1.45, 2.1], [1.6, 2.4]], { seg: 8, up: [0, 1, 0] }), p.tube([[0, 2.0, 2.8], [0, 3.2, 0.6], [0, 6.6, 0.6], [0, 7.6, 3.2]], [[0.8, 0.35]], { seg: 4 }), p.tube([[1.9, -6, 6], [2.4, -13, 5], [2.4, -16, 1]], [[0.7, 1.4]], { seg: 5 });
    if (!near) return; p.use("steel", 0x596066), rfRail(p, -4, 9, 10.4, 1.8), p.box(-2.0, 4, 10.6, 0.5, 5.4, 4.2), p.use("steel", 0x8d9499); for (const y of [9, 13, 17]) rfTurned(p, 0, 7.4, [[y, 2.86], [y + 0.8, 2.86]], 13);
  }

  // ----- The launcher that is used once: a tube of glass cloth under worn green paint -----
  function rfTubeOf(p, spent) {
    const near = !p.far, Z = 12, worn = (a, y) => { const n = Math.sin(a * 3 + y * 0.31 + 1.7) + Math.sin(a * 5 - y * 0.73) * 0.7 + Math.sin(y * 1.13 + a) * 0.5, end = Math.min(42 - y, y + 58); return (1 + 0.10 * n + (n > 1.35 ? 0.28 : 0)) * (spent ? knMix(0.30, 1, knSmooth(0, 17, end)) : 1); };
    const Y = near ? [-50, -34, -18, -2, 14, 26, 38] : [-50, 38];
    p.on(22).use("linen", 0x858c54), rfTurned(p, 0, Z, [[-58, 6.3], [-56.4, 6.3], [-53, 5.0], ...Y.map((y) => [y, 4.5]), [38, 4.5], [38.4, 5.0], [42, 5.0]], 13, worn);
    // Both ends are open: rim, wall and the dark behind
    p.use(...rfInk), rfTurned(p, 0, Z, [[42, 5.0], [42, 4.0], [42, 4.0], [33, 3.9], [33, 3.9], [33, 0.02]], 9, () => 0.7), rfTurned(p, 0, Z, [[-47, 0.02], [-47, 3.7], [-47, 3.7], [-58, 5.7], [-58, 5.7], [-58, 6.3]], 11, () => 0.7);
    p.use("linen", 0xb7a676), rfTurned(p, 0, Z, [[25, 4.66], [30.5, 4.66]], 14), p.use("bone", 0x2a2622), rfTurned(p, 0, Z, [[-43, 4.66], [-40.6, 4.66]], 14);
    if (near) p.use("steel", 0x6b6f68), rfTurned(p, 0, Z, [[-35, 4.55], [-34.6, 4.95], [-33, 4.75]], 12), rfTurned(p, 0, Z, [[32.4, 4.55], [32.8, 4.95], [34.4, 4.75]], 12);
    // Rest for the shoulder, housing of the lock, grips
    p.use("leather", rsPot.dark), p.grid(p.far ? 4 : 6, near ? 2 : 1, (s, t, o) => { const a = (s - 0.5) * 2.0, r = 5.9 + 0.35 * Math.sin(t * Math.PI); o.x = Math.sin(a) * r, o.z = Z - Math.cos(a) * r, o.y = -29 + t * 13; }, { thick: 1.3, flip: true });
    p.use(...rfInk), rfBar(p, [[-6, 1.4, 6.4, 8.4], [-4, 1.7, 3.4, 8.4], [8, 1.7, 3.8, 8.4], [10.5, 1.4, 6.2, 8.4]], 0.5), p.tube([[0, 0.9, 4.4], [0, 0, 0], [0, -1.2, -5.2]], [[1.5, 2.1], [1.45, 1.95], [1.6, 2.2]], { seg: 7, up: [0, 1, 0] }), p.tube([[0, 2.2, 3.8], [0, 4.2, 1.0], [0, 7.6, 1.0], [0, 8.4, 4.2]], [[0.9, 0.4]], { seg: 4 });
    p.tube([[0, 16.4, 8], [0, 17, 3], [0, 17.4, -1.8]], [[1.6, 2.2], [1.35, 1.6], [1.5, 1.8]], { seg: 7, up: [0, 1, 0] });
    if (near) p.use("steel", 0x8e3f30), p.box(1.9, 2.0, 6.0, 0.6, 2.6, 1.2), p.use(...rfDark), p.tube([[0, 5.2, 3.8], [0, 4.7, 2.6], [0, 5.2, 1.8]], [[0.4, 0.35]], { seg: 4 }), p.tube([[4.0, -46, 9.4], [5.6, -46, 8.2], [5.6, -44, 8.2], [4.0, -44, 9.4]], 0.35, { seg: 3, cap: "" }), p.tube([[4.0, 36, 9.4], [5.8, 36, 8.0], [5.8, 34, 8.0], [4.0, 34, 9.4]], 0.35, { seg: 3, cap: "" });
    // Clamps with their screws, ribs before the lock, the pictures that say how it is used, a strap to carry it
    if (near) {
      p.use("steel", 0x596066); for (const y of [-31.6, -11, 11.4, 21.6]) rfTurned(p, 0, Z, [[y, 4.6], [y, 5.0], [y + 1.8, 5.0], [y + 1.8, 4.6]], 14); p.use("steel", rfWorn); for (const y of [-30.7, -10.1, 12.3, 22.5]) p.tube([[4.6, y, Z + 1], [5.5, y, Z + 1]], 0.6, { seg: 6, cap: "t" }), p.tube([[-4.6, y, Z + 1], [-5.5, y, Z + 1]], 0.6, { seg: 6, cap: "t" });
      p.use("linen", 0xd8c98f); for (const k of xe) p.box(k * 4.62, 1, Z + 0.6, 0.12, 11, 3.0); p.use("bone", 0x2a2622); for (const k of xe) for (let i = 0; i < 4; i++) p.box(k * 4.70, -3 + i * 2.7, Z + 0.6, 0.1, 1.7, 1.9 - 0.4 * (i % 2));
      p.use("bone", 0xf0c23a), rfTurned(p, 0, Z, [[-38.6, 4.68], [-37.2, 4.68]], 14); rfRail(p, 0.5, 9.5, Z + 4.3, 2.0);
      p.use("linen", rsPot.dark), p.tube([[0.5, 35, 7.0], [1.6, 24, 2.6], [1.8, 13, 3.4]], [[1.2, 0.3]], { seg: 4, cap: "" });
    }
    // The sight stands up on the left: a leaf with a hole behind, a frame with a post before. When it is spent both lie flat
    p.use(...rfDark), rfBar(p, [[-5, 0.7, 12.4, 15.2, 0.2, -4.7], [15, 0.7, 12.4, 15.2, 0.2, -4.7]], 0.2);
    if (spent) return void (p.use(...rfInk), rfBar(p, [[-3, 0.35, 13, 16.6, 0.1, -5.6], [2, 0.35, 13, 16.6, 0.1, -5.6]]), rfBar(p, [[6, 0.35, 13, 17, 0.1, -5.6], [12, 0.35, 13, 17, 0.1, -5.6]]));
    for (const y of [-3, 13]) p.tube([[-5, y, 14.4], [-7, y, 16.2], [-7, y, 18.2]], [[0.9, 0.5]], { seg: 4 });
    p.use(...rfInk); if (near) for (const [y, r] of [[-3, 1.3], [13, 1.9]]) p.tube(Array.from({ length: 8 }, (_, i) => { const a = i / 7 * knTau; return [-7 + Math.sin(a) * r, y, 20 - Math.cos(a) * r]; }), 0.38, { seg: 3, cap: "", up: [0, 1, 0] }); else p.box(-7, -3, 20, 2.6, 1, 3), p.box(-7, 13, 20, 3.6, 1, 4);
    near && p.box(-7, 13, 19.2, 0.4, 0.4, 1.6);
  }
  function rfTube(p) { rfTubeOf(p, false); }
  function rfTubeSpent(p) { rfTubeOf(p, true); } // soot at both ends, the sights lie flat

  // ----- The hand grenade, origin its middle; the neck looks along z -----
  function rfGrenadeOf(p) {
    const near = !p.far; p.on(22).use("bone", 0x98a25a), p.grid(near ? 12 : 8, near ? 7 : 5, (s, t, o) => { const a = s * knTau, b = (0.5 - t) * Math.PI, c = Math.cos(b), n = Math.sin(a * 4 + t * 9) * Math.sin(t * 17 + a), k = 1 + (p.thicker || 0); o.x = -Math.sin(a) * c * 3.2 * k, o.y = Math.cos(a) * c * 3.2 * k, o.z = Math.sin(b) * 3.2 * k, o.shade = 1 + 0.12 * n; });
    p.use("bone", 0xf0c23a), rfUpright(p, [[2.0, 2.75], [1.2, 3.14], [0.2, 3.36], [-0.8, 3.3]], near ? 12 : 8); // (the yellow band: by it one sees what he holds)
    p.use("steel", 0x7d837f), p.tube([[0, 0, 2.7], [0, 0, 3.9], [0, 0, 4.0], [0, 0, 5.2]], [1.15, 1.15, 0.85, 0.85], { seg: 8 });
    p.use("steel", 0x9aa095), p.tube([[0, -0.8, 5.3], [0, 0.8, 5.5], [0, 2.4, 5.0], [0, 3.7, 3.0], [0, 4.0, 0.2], [0, 3.6, -1.8]], [[0.75, 0.22], [0.8, 0.22], [0.8, 0.22], [0.7, 0.22], [0.62, 0.22], [0.5, 0.2]], { seg: 4, up: [0, 0, 1] });
    if (near) p.tube([[-1.4, 0, 4.7], [1.3, 0, 4.7]], 0.22, { seg: 4 }), p.tube(Array.from({ length: 9 }, (_, i) => { const a = i / 8 * knTau; return [-1.5 - 0.35 * (1 - Math.cos(a)), Math.sin(a) * 1.35, 3.4 + Math.cos(a) * 1.35]; }), 0.2, { seg: 4, cap: "", up: [1, 0, 0] });
  }
  function rfUpright(p, rows, n) { const k = 1 + (p.thicker || 0); p.grid(n, rows.length - 1, (s, t, o, i, j) => { const a = s * knTau; o.x = -Math.sin(a) * rows[j][1] * k, o.y = Math.cos(a) * rows[j][1] * k, o.z = rows[j][0] * k; }); }
  function rfGrown(p, k, off, build) { const from = p.P.length; build(); for (let i = from; i < p.P.length; i++) p.P[i] = p.P[i] * k + off[(i - from) % 3]; } // a little larger than life, or nobody sees it from above
  function rfGrenade(p) { rfGrown(p, 1.35, [0, 0.8, 6.4], () => rfGrenadeOf(p)); } // in the hand it stands 6.4 cm up out of the fist: in the middle of it the fingers hide it whole
  // The land's mud climbs from height 0, and there every weapon is built: without this 80 in 100 of its colour is brown
  function rfClean(build) { return (p) => { const d = p.dirt; p.dirt = 0.12, build(p), p.dirt = d; }; }
