  // ===== The landmarks: six for each realm, every one a building of its own =====
  // Two may be built in an age, so a town that has all six shows them side by side: each needs its own outline, its own trade told by things that stand about, and the hand of its realm.
  // They stand on 4 by 4 tiles, nobody walks on them. Names as in lcCatalog: monument + realm + 0..5 (Japan has no realm in the name).
  function twDMarks(realm, list) { const b = {}; list.forEach((fn, k) => { b["monument" + (realm === "japan" ? "" : realm) + k] = fn; }); twBook("any", b); }
  // A plain block with a roof on it. wall: [stuff, hex] or { bands }, open(side, length)
  function twDBody(p, w, d, h, wall, open, roof) { p.sides(w, d, (l, k) => twDFace(p, l, h, (Array.isArray(wall) ? p.use(...wall) : 0, { bands: wall.bands, open: open?.(k, l) || [] }))), roof && p.at(0, h, 0, roof); }
  // A row of the same thing: at(-1..1 as f, i)
  function twDRow(n, w, fn) { for (let i = 0; i < n; i++) fn(n < 2 ? 0 : -w / 2 + w * i / (n - 1), i); }
  // Rows of slate or shingle on a sheet with four corners: a b along the eaves, d c along the ridge above them
  function twDPlane(p, a, b, c, d, o = {}) { const run = Math.hypot(...[0, 1, 2].map((i) => (d[i] + c[i] - a[i] - b[i]) / 2)), m = (e, f, u, i) => e[i] + (f[i] - e[i]) * u; p.rows((u, v, q) => { const P = [0, 1, 2].map((i) => m(a, b, u, i) + (m(d, c, u, i) - m(a, b, u, i)) * v); q.x = P[0], q.y = P[1], q.z = P[2], q.w = u * Math.hypot(b[0] - a[0], b[2] - a[2]); }, p.far ? 1 : Math.max(2, Math.round(run / (o.tall || 0.13))), 1, { tall: o.tall || 0.13 }); }
  // The middles of n equal bays of a wall l long
  function twDPlaces(n, l) { return Array.from({ length: n }, (_, i) => -l / 2 + (i + 0.5) * l / n); }
  // A tree with a thick trunk and a broad crown of several masses. hex: its green, fruit: small balls near by
  function twDTree(p, h = 2, r = 0.7, hex = 0x5d7340, o = {}) {
    p.keep(() => {
      const bark = o.bark || 0x6d5c48, f = o.flat || 0.82, L = [[0, 0.70, 0, 0.72], [0.52, 0.55, 0.22, 0.52], [-0.48, 0.58, 0.3, 0.54], [0.08, 0.56, -0.52, 0.52], [-0.12, 0.88, 0.05, 0.44]];
      p.use("oak", bark), p.turn([[h * 0.07, 0], [h * 0.045, h * 0.12], [h * 0.036, h * 0.5]], 7, { cap: false });
      for (const [x, y, z, k] of L) { p.far || (p.use("oak", bark), p.beam([0, h * 0.34, 0], [x * r, h * y, z * r], 0.045)); tkLeaves(p, x * r, h * y, z * r, r * k, f, twMix(hex, y > 0.8 ? 0x93a05c : 0x33402a, 0.18 * p.rnd()), 62, o.leaf || 0.11, o.needles); }
      if (o.fruit && !p.far) { p.use("lacquer", o.fruit, { vary: 0 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = r * (0.92 + 0.14 * p.rnd()); p.at(Math.sin(a) * q, h * (0.42 + 0.34 * p.rnd()), Math.cos(a) * q, () => p.turn([[0, 0], [0.034, 0.03], [0, 0.064]], 5)); } }
    });
  }
  // A garden wall round w by d with a gap in front, coping of the stuff given
  function twDYard(p, w, d, h, stuff, o = {}) {
    const gap = o.gap ?? 1, t = o.t || 0.15, g = o.at || 0; p.use(...stuff);
    const run = (l) => { p.use(...stuff), p.box(0, 0, 0, l, h, t, "lrfb"), p.at(0, h, 0, () => o.cap ? o.cap(l) : p.box(0, 0, 0, l + 0.04, 0.05, t + 0.07, "lrfbt")); };
    for (const s of o.sides || "lrbf") s === "l" || s === "r" ? p.at((s === "l" ? -1 : 1) * (w / 2 - t / 2), 0, 0, Mt, () => run(d)) : s === "b" ? p.at(0, 0, t / 2 - d / 2, () => run(w)) : (() => { const a = w / 2 + g - gap / 2, b = w / 2 - g - gap / 2; a > 0.1 && p.at(-w / 2 + a / 2, 0, d / 2 - t / 2, () => run(a)), b > 0.1 && p.at(w / 2 - b / 2, 0, d / 2 - t / 2, () => run(b)); })();
  }
  // A ship's bow standing out of a shed, planks and all: long along +z, keel at y 0
  function twDBow(p, l, w, h, hex = 0x75603f, o = {}) {
    p.keep(() => { p.use("board", hex, { ao: 1 }); for (const s of be) p.grid(p.far ? 4 : 9, p.far ? 3 : 7, (u, v, g) => { const k = Math.sqrt(Math.max(0, 1 - u ** 2.4)), y = v * h * (1 + 0.24 * u * u); g.x = s * w / 2 * k * Math.sin(Math.min(1, v * 1.25) * Mt * 0.96), g.y = y, g.z = u * l * (0.86 + 0.14 * v), g.u = g.z, g.v = v * h; }, { flip: s < 0 });
      p.use("oak", twMix(hex, 0x2c2118, 0.4)), p.beam([0, 0, 0], [0, 0, l * 0.86], 0.06), p.beam([0, 0, l * 0.86], [0, h * 1.36, l * 1.03], 0.07); for (const s of be) p.far || p.beam([s * w / 2, h, 0], [s * w * 0.28, h * 1.1, l * 0.74], 0.05); });
  }
  // A gun of bronze on a trestle, long along x
  function twDGun(p, l = 1.1, r = 0.11, o = {}) { p.keep(() => { p.use("gilt", o.hex || 0x8c7044), p.at(-l / 2, o.y ?? 0.42, 0, () => p.lean(0, -Mt, () => p.turn([[0, -0.12], [r * 0.4, -0.1], [r * 0.4, -0.04], [r * 1.25, 0], [r * 1.25, l * 0.08], [r * 1.08, l * 0.1], [r * 1.02, l * 0.42], [r * 1.14, l * 0.44], [r * 0.9, l * 0.5], [r * 0.74, l * 0.93], [r * 1.0, l * 0.95], [r * 1.0, l], [r * 0.5, l], [r * 0.45, l * 0.9], [0, l * 0.9]], p.far ? 7 : 12))); if (o.bare) return; p.use("oak", twOak); for (const s of be) { p.beam([s * l * 0.28, 0, -0.18], [s * l * 0.28, (o.y ?? 0.42) - r * 0.6, 0], 0.06), p.beam([s * l * 0.28, 0, 0.18], [s * l * 0.28, (o.y ?? 0.42) - r * 0.6, 0], 0.06); } }); }
  // Balls in a pyramid
  function twDBalls(p, n = 3, r = 0.06, hex = 0x4a4d50) { p.keep(() => { p.use(hex === 0x4a4d50 ? "iron" : "rubble", hex); for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) for (let k = 0; k < n - j; k++) p.at((i - (n - j - 1) / 2) * r * 2, j * r * 1.5, (k - (n - j - 1) / 2) * r * 2, () => p.turn([[0, 0], [r, r], [0, 2 * r]], p.far ? 4 : 7, { soft: true })); }); }

  // ----- Spain -----
  twDMarks("spain", [
    // The Royal Mint: a strong house of banded stone, barred windows, two giant white chimneys over the melting hearths, the screw press in the yard
    (p) => {
      const wall = { bands: [["ashlar", 0xb9a47a, 0.42], ["rubble", twDSand, 0.5], ["brick", twDBrick, 0.09], ["rubble", 0xbba67d, 0.5], ["brick", twDBrick, 0.09]] };
      p.at(0.35, 0, 1.15, () => p.ground(3.0, 1.6, { stuff: "cobble", hex: 0xa89b7d }));
      p.at(-0.05, 0, -1.02, () => { twDRoom(p, 3.6, 1.7, 2.15, wall, (k, l) => k === 0 ? [twDDoor(0.62, 0.72, 1.4, { ring: ["ashlar", 0xd3c29a, { size: 0.14 }], as: "door", dye: 1 }), twDWin(-0.25, 1.35, 0.34, 0.5, { as: "twDReja" }), twDWin(1.35, 0.7, 0.34, 0.6, { as: "twDReja" })] : k === 1 ? [-0.45, 0.45].map((x) => twDWin(x, 1.2, 0.34, 0.55, { as: "twDReja" })) : []); p.use(...twDCut), p.quoins(3.6, 1.7, 2.15); p.at(0, 2.15, 0, () => { p.sides(3.6, 1.7, (l) => twDEave(p, l + 0.1, 0.14)), twDTile(p, 3.6, 1.7, { hip: true, rise: 0.5 }); });
        // the chimneys: a square foot, then a slender cone as high again
        for (const [x, z] of [[-1.05, 0.05], [0.25, -0.1]]) p.at(x, 2.15, z, () => { p.use("plaster", 0xe0d8c4, { run: 1 }), p.box(0, 0, 0, 0.94, 0.55, 0.94, "lrfb"), p.at(0, 0.55, 0, () => p.turn([[0.5, 0], [0.42, 0.35], [0.27, 1.1], [0.17, 1.75], [0.15, 1.95]], p.far ? 9 : 16, { cap: false })), p.use("brick", twDBrick), p.at(0, 0.5, 0, () => p.turn([[0.53, 0], [0.53, 0.07], [0.45, 0.09]], 16, { cap: false })), p.at(0, 2.42, 0, () => p.turn([[0.15, 0], [0.21, 0.05], [0.21, 0.1], [0.12, 0.12], [0.1, 0.02]], 10, { cap: false })), p.use("plaster", 0x1c1814, { soot: 0.7, ao: 0.5 }), p.at(0, 2.5, 0, () => p.turn([[0.12, 0], [0, 0.001]], 8)), p.smoke(0, 2.75, 0); });
        p.at(0.57, 1.72, 0.87, () => p.shield(0.5)); });
      // the counting wing on the left, with a gallery over the yard
      p.at(-1.42, 0, 0.72, () => { twDRoom(p, 0.95, 1.85, 1.55, wall, (k) => k === 1 ? [twDDoor(-0.4, 0.5, 1.2), twDWin(0.3, 0.55, 0.3, 0.5, { as: "twDReja" })] : k === 0 ? [twDWin(0, 0.6, 0.34, 0.5, { as: "twDReja" })] : []), p.at(0, 1.55, 0, Mt, () => twDTile(p, 1.85, 0.95, { rise: 0.26 })); });
      // the press: a screw in a frame, a long bar with lead weights
      p.at(0.35, 0, 0.75, 0.35, () => { p.use("ashlar", 0xb9a883), p.box(0, 0, 0, 0.8, 0.26, 0.6, "lrfbt", 0.74, 0.54), p.use("oak", 0x5a4632); for (const s of be) p.box(s * 0.26, 0.26, 0, 0.12, 0.92, 0.2, "lrfb"); p.box(0, 1.1, 0, 0.74, 0.17, 0.26), p.use("iron", twIron), p.box(0, 0.26, 0, 0.3, 0.16, 0.24, "lrfbt"), p.drum(0, 0.55, 0, 0.06, 0.95, 7), p.box(0, 1.46, 0, 1.4, 0.05, 0.05), p.use("gilt", 0x8a7348); for (const s of be) p.at(s * 0.7, 1.4, 0, () => p.turn([[0, 0], [0.1, 0.06], [0.1, 0.12], [0, 0.18]], 8)); });
      p.at(1.5, 0, 0.55, -0.2, () => p.crate(0.42)), p.at(1.55, 0, 1.05, 0.3, () => { p.use("board", 0x6b4f34), p.box(0, 0, 0, 0.5, 0.26, 0.3, "lrfbt"), p.use("iron", twIron); for (const x of [-0.16, 0.16]) p.box(x, 0, 0, 0.04, 0.27, 0.31, "lrfbt"); p.far || (p.use("gilt", 0xc49a3e), p.at(0, 0.24, 0, () => p.heap(0.4, 0.22, 0xc49a3e))); });
      // the wall to the street
      p.at(0.5, 0, 1.82, () => { const run = (x, l) => p.at(x, 0, 0, () => { p.use("plaster", twDLime), p.box(0, 0, 0, l, 0.72, 0.15, "lrfb"), p.at(0, 0.72, 0, () => twDCoping(p, l + 0.04, 0.15)); }); run(-0.62, 0.62), run(1.06, 0.8); for (const x of [-0.27, 0.62]) p.use(...twDCut), p.box(x, 0, 0, 0.2, 1.0, 0.2, "lrfb"), p.at(x, 1.0, 0, () => p.turn([[0.14, 0], [0.14, 0.05], [0.09, 0.08], [0.1, 0.17], [0, 0.27]], 8)); });
      p.at(-0.92, 1.35, 1.0, Mt, () => p.banner(0.34, 0.85, { tail: "point" })), p.height = 4.9;
    },
    // The Arsenal: three naves of brick arches on the water side, a galley on the slip in the middle one
    (p) => {
      p.at(0, 0, 1.5, () => p.ground(3.8, 1.0, { stuff: "cobble", hex: 0xa39576 }));
      const W = 1.24, D = 2.75, H = [1.5, 1.8, 1.5];
      [-1, 0, 1].forEach((i, k) => p.at(i * W, 0, -0.48, () => {
        const h = H[k], q = { x: 0, y: 0, w: 0.92, h: h - 0.22, arch: "horse", as: "none", deep: 0.3, ring: ["brick", 0x9a5f45, { size: 0.12, out: 0.03 }] };
        p.at(0, 0, D / 2, () => { twDFace(p, W, h, { bands: [["ashlar", 0xb9a47a, 0.36], ["brick", twDBrick, 9]], open: [q] }), twDCave(p, 0.92, h - 0.1, i ? 1.2 : 2.2, { ao: 0.5, stuff: ["brick", 0x6d5342] }); p.use("brick", twDBrick), p.at(0, h, 0, () => p.gable(W, 0.36)), p.at(0, h - 0.07, 0, () => twDTeeth(p, W, 0.12)); p.use("plaster", 0x1a1512, { ao: 0.6 }), p.at(0, h + 0.1, 0.004, () => p.box(0, 0, 0, 0.12, 0.13, 0.01, "f")); });
        if (i) p.at(i * W / 2, 0, 0, i * Mt, () => { twDFace(p, D, h, { bands: [["ashlar", 0xb9a47a, 0.36], ["brick", twDBrick, 9]], open: [-0.8, 0, 0.8].map((x) => twDWin(x, 0.75, 0.3, 0.5, { arch: "horse", as: "twDReja" })) }), p.use("brick", twMix(twDBrick, 0x4a3426, 0.2)); for (const x of [-1.2, -0.4, 0.4, 1.2]) p.at(x, 0, 0, () => p.buttress(0.17, 0.13, h * 0.85)); });
        else for (const s of be) p.use("brick", twDBrick), p.box(s * (W / 2 - 0.001), 1.4, 0, 0.002, 0.42, D, s > 0 ? "r" : "l");
        p.at(0, 0, -D / 2, Math.PI, () => { p.use("brick", twDBrick), p.wall(W, h), p.at(0, h, 0, () => p.gable(W, 0.36)); });
        p.at(0, h, 0, Mt, () => twDTile(p, D, W, { hex: twDTiles[k], rise: 0.36, eave: 0.07, verge: 0.06, wall: ["brick", twDBrick] }));
      }));
      // the galley: its ram and prow come out into the sun
      p.at(0, 0.18, 0.3, () => { twDBow(p, 1.62, 0.78, 0.6, 0x7a5f40), p.use("cloth", 0xe2dccd, { dye: 1 }), p.box(0.0, 0.42, 1.12, 0.52, 0.1, 0.5, "lrf", 0.4, 0.42), p.use("gilt", 0xb08a40), p.at(0, 0.86, 1.6, () => p.lean(1.1, 0, () => p.turn([[0.05, 0], [0.03, 0.2], [0, 0.42]], 7))); });
      p.use("oak", twOldOak); for (const s of be) p.box(s * 0.3, 0, 0.98, 0.1, 0.1, 1.7, "lrft"); for (const z of [1.1, 1.45, 1.78]) p.box(0, 0.02, z, 0.95, 0.09, 0.12, "lrfbt");
      p.at(-1.25, 0, 1.35, 0.1, () => twDGun(p, 0.95, 0.1)), p.at(-1.55, 0, 1.72, () => twDBalls(p, 3, 0.07)), p.at(1.15, 0, 1.3, 0.3, () => p.logs(0.9, 3, 0.09));
      p.at(1.62, 0, 1.68, -0.4, () => { p.use("iron", 0x4a4d50); p.lean(-0.5, 0, () => { p.box(0, 0, 0, 0.06, 0.85, 0.06, "lrfb"), p.at(0, 0.12, 0, () => { for (const s of be) p.beam([0, -0.08, 0], [s * 0.26, 0.14, 0], 0.05), p.beam([s * 0.26, 0.14, 0], [s * 0.2, 0.25, 0], 0.07); }), p.box(0, 0.72, 0, 0.42, 0.06, 0.06); }); });
      p.at(0.0, 2.02, 1.02, () => p.flag(1.5, 0.85, { turn: 0.4 })), be.forEach((s) => p.at(s * 0.62, 1.42, 0.95, () => p.banner(0.26, 0.8, { tail: "point" }))), p.height = 3.6;
    },
    // The Gunmakers' Quarter: low white shops round a yard, a great brick furnace with its fire, a wheel that drives the boring bench
    (p) => {
      p.at(0.15, 0, 0.7, () => p.ground(3.0, 2.2, { stuff: "soil", hex: 0x8f7a5c }));
      const wall = { bands: [["rubble", twDSand, 0.36], ["plaster", twDLime, 9]] };
      p.at(-0.55, 0, -1.3, () => { twDRoom(p, 2.6, 1.15, 1.5, wall, (k) => k === 0 ? [twDDoor(-0.85, 0.6, 1.2), { x: 0.05, y: 0, w: 0.82, h: 1.18, arch: "round", as: "dark", deep: 0.16, ring: twDRing(0.1) }, twDWin(0.88, 0.55, 0.4, 0.5, { as: "twDReja" })] : []), p.at(0, 1.5, 0, () => { twDEave(p, 2.6, 0.12), twDTile(p, 2.6, 1.15, { hex: twDTiles[0] }); }), p.at(-0.75, 1.5, -0.1, () => twDChim(p, 0.85, 0.4)); });
      p.at(-1.42, 0, 0.45, () => { twDRoom(p, 0.95, 2.1, 1.3, wall, (k) => k === 1 ? [twDDoor(0.55, 0.52, 1.12), { x: -0.4, y: 0, w: 0.75, h: 1.1, arch: "round", as: "dark", deep: 0.14, ring: twDRing(0.1) }] : k === 0 ? [twDWin(0, 0.55, 0.4, 0.45, { as: "twDReja" })] : []), p.at(0, 1.3, 0, Mt, () => twDTile(p, 2.1, 0.95, { hex: twDTiles[2], rise: 0.28 })); });
      // the furnace: brick bound with iron, its mouth to the yard
      p.at(1.18, 0, -1.02, () => { p.use("ashlar", 0xb0a07c), p.tkBody(8, 0.8, 0.5, () => []), p.use("brick", 0x9a6049), p.roundWall(0.78, 1.5, { prof: [[0.76, 0.45], [0.74, 1.1], [0.62, 1.6]], seg: 16, open: [{ a: -0.25, y: 0.55, w: 0.46, h: 0.6, arch: "round", as: "dark", deep: 0.2, ring: ["ashlar", 0xb9a883, { size: 0.09 }] }] }), p.at(0, 1.6, 0, () => p.turn([[0.62, 0], [0.4, 0.5], [0.33, 1.6], [0.39, 1.66], [0.39, 1.76], [0.28, 1.78]], 16, { cap: false })), p.use("iron", 0x45474a); for (const [y, r] of [[1.0, 0.765], [1.5, 0.66], [2.3, 0.395], [2.9, 0.36]]) p.at(0, y, 0, () => p.turn([[r, 0], [r + 0.02, 0.01], [r + 0.02, 0.07], [r, 0.08]], 16, { cap: false })); p.at(0, 0, 0, -0.25, () => p.at(0, 0.56, 0.62, () => p.flames(0.36, 0.26))), p.use("plaster", 0x15110e, { soot: 0.8 }), p.at(0, 3.32, 0, () => p.turn([[0.3, 0], [0, 0.001]], 10)), p.smoke(0, 3.6, 0); });
      // the boring bench and its wheel
      p.at(0.55, 0, 0.5, -0.05, () => { twDGun(p, 1.35, 0.13, { y: 0.55 }), p.use("iron", 0x505356), p.at(1.2, 0.58, 0, () => p.lean(0, -Mt, () => p.turn([[0.03, 0], [0.03, 0.6]], 6))); p.at(1.24, 0.62, 0, () => p.wheel(0.6)); p.use("oak", twOak); for (const z of be) p.beam([1.24, 0, z * 0.24], [1.24, 0.62, z * 0.1], 0.07); });
      p.at(-0.25, 0, 1.5, 0.1, () => { p.use("oak", twOak); for (const s of be) p.box(s * 0.5, 0, 0, 0.07, 0.75, 0.3, "lrfbt", 0.07, 0.08); p.box(0, 0.36, 0.07, 1.1, 0.05, 0.05), p.box(0, 0.66, 0.02, 1.1, 0.05, 0.05), p.use("iron", 0x5a5d60); for (let i = 0; i < (p.far ? 4 : 9); i++) p.beam([-0.42 + i * (p.far ? 0.28 : 0.105), 0.02, 0.26], [-0.42 + i * (p.far ? 0.28 : 0.105), 0.95, 0.02], p.far ? 0.06 : 0.035); });
      p.at(1.35, 0, 1.45, () => twDBalls(p, 3, 0.075)), p.at(1.72, 0, 0.55, () => p.barrel()), p.at(1.6, 0, 1.0, 0.3, () => p.barrel({ r: 0.13, h: 0.36 }));
      p.at(-0.93, 1.26, 1.35, Mt, () => p.banner(0.3, 0.8, { tail: "point" })), p.at(-1.75, 0, 1.75, () => p.flag(2.9, 0.9, { turn: 0.4 })), p.at(-0.5, 1.18, -0.71, () => p.awning(1.0, 0.5, 0.16, { poles: false })), p.height = 4.6;
    },
    // The Riders' Plaza: arcades and balconies round a sanded square, open to the street, with needle roofs on its corners
    (p) => {
      p.keep(() => { p.use("soil", 0xc2a877, { vary: 0 }), p.box(0, 0, 0.45, 2.3, 0.02, 2.9, "t"); });
      const lime = ["plaster", twDLime], brick = ["brick", twDBrick], face = (w, h, n) => {
        // from the yard: arches below, two rows of balconies above
        twDArches(p, w, 0.98, n, { wall: brick, ring: ["ashlar", 0xcfc3a4, { size: 0.07 }], ends: "pier" }), p.at(0, 0, -0.1, () => twDCave(p, w, 0.96, 0.4, { ao: 0.6 }));
        p.at(0, 0.98, 0.1, () => { twDFace(p, w, h - 0.98, { bands: [["brick", twDBrick, 9]], open: twDPlaces(n, w).flatMap((x) => [0.12].concat(h > 2.4 ? [0.94] : []).map((y) => ({ x, y, w: 0.3, h: 0.58, as: "window", shutters: 1, stone: true, mullion: 1, deep: 0.08, sill: false }))) });
          for (const y of [0.08].concat(h > 2.4 ? [0.9] : [])) p.at(0, y, 0, () => p.tkBalcony(w - 0.06, 0.17, { under: "none", floor: ["ashlar", 0xcbb894], railHigh: 0.26, rail: { stuff: "iron", hex: 0x4a4c4e, style: "bars" } })); });
      };
      const spire = (h) => { p.use("slate", 0x6f7276), p.cone(0.36, h, { sides: 4, flare: 0.1, eave: 0.06, tall: 0.12 }), p.use("gilt", 0xb08a40), p.at(0, h - 0.04, 0, () => p.turn([[0.03, 0], [0.05, 0.06], [0.01, 0.12], [0, 0.3]], 6)); };
      p.at(0, 0, -1.45, () => { p.at(0, 0, 0.4, () => face(2.4, 2.62, 5)), p.use(...brick), p.box(0, 0, -0.03, 3.7, 2.62, 0.86, "lrb"), p.at(0, 2.62, -0.03, () => { p.at(0, 0, 0.5, () => twDEave(p, 2.6, 0.12)), twDTile(p, 3.7, 0.92, { rise: 0.3 }); });
        // the captain's box in the middle, with its clock of the sun and the arms
        p.at(0, 2.62, 0.24, () => { p.use("ashlar", 0xcbb894), p.box(0, -0.06, 0, 0.95, 0.72, 0.5, "lrfb"), p.box(0, 0.66, 0, 1.05, 0.08, 0.6, "lrfbtu"), p.at(0, 0.74, 0.28, () => p.gable(0.9, 0.24)), p.at(0, 0.3, 0.26, () => p.shield(0.46)); for (const s of be) p.at(s * 0.48, 0.74, 0.2, () => p.turn([[0.06, 0], [0.05, 0.1], [0.07, 0.16], [0, 0.3]], 7)); }); });
      for (const s of be) p.at(s * 1.5, 0, 0.42, () => { const D = 2.85; p.at(-s * 0.35, 0, 0, -s * Mt, () => face(D - 0.0, 1.8, 5)), p.use(...brick), p.at(s * 0.35, 0, 0, s * Mt, () => twDFace(p, D, 1.8, { bands: [["ashlar", 0xb9a47a, 0.36], ["brick", twDBrick, 9]], open: twDPlaces(4, D).flatMap((x) => [twDWin(x, 1.06, 0.28, 0.5, { shutters: 1 }), twDWin(x, 0.42, 0.28, 0.38, { as: "twDReja" })]) }));
        p.at(0, 0, D / 2, () => twDFace(p, 0.7, 1.8, { bands: [["ashlar", 0xb9a47a, 0.36], ["brick", twDBrick, 9]], open: [twDDoor(0, 0.4, 1.1), twDWin(0, 1.25, 0.24, 0.36)] })), p.at(0, 1.8, 0, Mt, () => twDTile(p, D, 0.76, { rise: 0.26, eave: 0.14 }));
        p.at(0, 0, D / 2 - 0.35, () => { p.use(...brick), p.box(0, 1.8, 0, 0.72, 0.72, 0.72, "lrfb"), p.use(...twDCut), p.box(0, 2.5, 0, 0.82, 0.08, 0.82, "lrfbtu"), p.sides(0.72, 0.72, (l, k) => { p.use("plaster", 0x2a2622, { ao: 0.7 }), p.at(0, 1.98, 0.004, () => p.box(0, 0, 0, 0.24, 0.36, 0.006, "f")); }), p.at(0, 2.58, 0, () => spire(1.15)); }); });
      p.at(0, 0, 0.45, () => { p.use("board", 0xd9d2c2, { dye: 0.95 }), p.box(0, 0.02, 0, 1.35, 0.42, 0.05, "lrfb"), p.use("oak", 0x6b553c), p.box(0, 0.42, 0, 1.4, 0.05, 0.08, "lrfbtu"); for (const x of [-0.66, 0, 0.66]) p.box(x, 0, 0, 0.07, 0.46, 0.09, "lrfb"); });
      p.at(-0.7, 0, 1.45, () => p.trough(0.6)), p.at(0.65, 0, 1.35, () => p.scale(0.7, 0.8, 0.7, () => twDFount(p))), p.at(-0.85, 2.3, -1.0, () => twDHanging(p, 0.5, 0.75)), p.at(0.85, 2.3, -1.0, () => twDHanging(p, 0.5, 0.75)), p.height = 4;
    },
    // The Palace of Captains: a town palace studded with shells, an open gallery under the eaves, a tower with a crown of points
    (p) => {
      const gold = ["ashlar", 0xc9b487], cut = ["ashlar", 0xd8c8a0], h = 2.55, W = 3.1, D = 2.6;
      p.at(0, 0, 1.6, () => p.ground(3.4, 0.7, { stuff: "cobble", hex: 0xa89b7d }));
      p.at(0.25, 0, 0, () => {
        p.sides(W, D, (l, k) => {
          p.use(...gold), p.wall(l, h, { open: k === 0 ? [{ x: 0, y: 0, w: 0.86, h: 1.42, arch: "flat", as: "door", dye: 1, leaves: 2, deep: 0.18, ring: [...cut, { size: 0.16 }] }, ...be.map((s) => twDWin(s * 1.05, 0.55, 0.36, 0.55, { as: "twDReja" })), ...be.map((s) => ({ x: s * 1.02, y: 1.6, w: 0.46, h: 0.68, arch: "round", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...cut, { size: 0.08 }] })), { x: 0, y: 1.98, w: 0.3, h: 0.4, as: "window", stone: true, deep: 0.1 }] : k === 1 ? [-0.75, 0.1].flatMap((x) => [twDWin(x, 0.55, 0.34, 0.5, { as: "twDReja" }), { x, y: 1.6, w: 0.44, h: 0.66, arch: "round", as: "window", stone: true, mullion: 1, deep: 0.12, ring: [...cut, { size: 0.08 }] }]) : [] });
          if (!p.far && k < 2) { p.use(...cut); for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { const x = (i - 4 + (j % 2 ? 0.5 : 0)) * l / 9.2, y = 0.4 + j * 0.46; if (Math.abs(x) > l / 2 - 0.12 || k === 0 && Math.abs(x) < 0.68 && y < 2.4 || [0.55, 1.6].some((Y) => y > Y - 0.16 && y < Y + 0.82) && (k ? [-0.75, 0.1] : [-1.03, 1.03]).some((X) => Math.abs(x - X) < 0.38)) continue; p.at(x, y, 0, () => { p.poly([[0.055, 0, 0.035], [0, 0.065, 0.035], [-0.055, 0, 0.035], [0, -0.045, 0.035]], [0, 0, 1]), p.quad([0.07, -0.02, 0], [0.055, 0, 0.035], [0, -0.045, 0.035], [0, -0.07, 0]), p.quad([0, -0.07, 0], [0, -0.045, 0.035], [-0.055, 0, 0.035], [-0.07, -0.02, 0]), p.quad([0, 0.09, 0], [0, 0.065, 0.035], [0.055, 0, 0.035], [0.07, -0.02, 0]), p.quad([-0.07, -0.02, 0], [-0.055, 0, 0.035], [0, 0.065, 0.035], [0, 0.09, 0]); }); } }
        });
        p.use(...cut), p.band(W, D, 1.48, 0.07, 0.04), p.band(W, D, h, 0.09, 0.09), p.foot(W, D, 0.3, 0.07, 1.1), p.use(...cut), p.quoins(W, D, h);
        // the gallery: a row of small arches all round, then a low roof with deep eaves
        p.at(0, h + 0.09, 0, () => { p.sides(W, D, (l, k) => p.at(0, 0, -0.1, () => { p.use(...gold), k < 2 ? twDArc(p, l, 0.78, k ? 7 : 9, { t: 0.18, r: 0.045, arch: "round", post: cut, head: "leaf", ends: "pier" }) : p.box(0, 0, 0, l, 0.78, 0.18, "fb"); k < 2 && p.at(0, 0, -0.12, () => twDCave(p, l - 0.2, 0.76, 0.45, { ao: 0.6 })); })), p.at(0, 0.78, 0, () => { p.sides(W, D, (l) => twDEave(p, l + 0.16, 0.2, { stuff: "oak", hex: 0x5a4630 })), twDTile(p, W, D, { hip: true, rise: 0.58, eave: 0.3 }); }); });
        p.at(0, 1.5, D / 2 + 0.05, () => p.shield(0.44)), be.forEach((s) => p.at(s * 1.02, 1.55, D / 2 + 0.05, () => p.tkBalcony(0.72, 0.26, { under: "stone", floor: cut, railHigh: 0.3, rail: { stuff: "iron", hex: 0x4a4c4e, style: "bars" } }))), be.forEach((s) => p.at(s * 1.02, 1.82, D / 2 + 0.37, () => twDHanging(p, 0.62, 0.5)));
      });
      // the tower
      p.at(-1.42, 0, -0.72, () => {
        const T = 1.12, H = 4.15; p.sides(T, T, (l, k) => { p.use(...gold), p.wall(l, H, { open: k === 2 ? [] : [{ x: 0, y: 3.2, w: 0.42, h: 0.66, arch: "round", as: "window", stone: true, mullion: 1, deep: 0.14, ring: [...cut, { size: 0.08 }] }, { x: 0, y: 1.5, w: 0.1, h: 0.4, as: "slit" }] }); p.at(0, 2.35, 0.03, () => k < 2 && p.shield(0.44)); });
        p.use(...cut), p.quoins(T, T, H), p.band(T, T, 2.85, 0.07, 0.05), p.band(T, T, H, 0.1, 0.1), p.at(0, H + 0.1, 0, () => { p.sides(T + 0.1, T + 0.1, (l) => { p.use(...cut), p.box(0, 0, -0.06, l, 0.16, 0.1, "fbt"); const n = p.far ? 4 : 7; for (let i = 0; i < n; i++) p.box(-l / 2 + (i + 0.5) * l / n, 0.16, -0.06, l / n * 0.62, 0.2, 0.08, "lrfb", 0.03, 0.03); }), p.use(...cut); for (const x of be) for (const z of be) p.at(x * T / 2, 0, z * T / 2, () => p.turn([[0.1, 0], [0.09, 0.3], [0.13, 0.36], [0.06, 0.45], [0.08, 0.52], [0, 0.78]], 7)); p.use("cobble", 0xb0a383), p.box(0, 0, 0, T, 0.04, T, "t"), p.at(0, 0, 0, () => p.flag(1.7, 1.0, { turn: 0.3 })); });
      });
      p.at(1.85, 0, 1.55, () => twDPot(p, 0.2)), p.at(-1.35, 0, 1.0, () => p.tkFig(1.35, { fruit: 0xd8862c, hex: 0x55713a })), p.height = 5.6;
    },
    // The Order of Santiago: a church with two bell towers and a many-sided lantern over the crossing
    (p) => {
      const st = ["ashlar", 0xc6b38a], cut = ["ashlar", 0xd8c8a2], tile = 0x9c6b4e, h = 2.0;
      p.at(0, 0, 1.72, () => p.ground(3.0, 0.5, { stuff: "cobble", hex: 0xa89b7d }));
      const lights = (n, l, y, H) => twDPlaces(n, l).map((x) => ({ x, y, w: 0.24, h: H, arch: "round", as: "window", stone: true, mullion: 0, deep: 0.14, ring: [...cut, { size: 0.07 }] }));
      p.at(0, 0, -0.52, () => { p.use(...st), p.sides(1.7, 2.6, (l, k) => { p.use(...st), p.wall(l, h, { open: k % 2 ? lights(4, l - 0.3, 0.85, 0.75) : [] }); }), p.at(0, h, 0, Mt, () => twDTile(p, 2.6, 1.7, { hex: tile, rise: 0.5 })); p.use(...cut); for (const s of be) for (const z of [-0.36, 0.33, 1.0]) p.at(s * 0.85, 0, z, s * Mt, () => p.buttress(0.18, 0.2, 1.75)); });
      // the arms of the cross, and the lantern
      p.at(0, 0, -0.72, () => { p.sides(3.5, 1.15, (l, k) => { p.use(...st), p.wall(l, h, { open: k % 2 ? [{ x: 0, y: 0.95, w: 0.4, h: 0.75, arch: "round", as: "window", stone: true, mullion: 1, deep: 0.16, ring: [...cut, { size: 0.09 }] }] : [] }); }), p.use(...cut), p.quoins(3.5, 1.15, h), p.at(0, h, 0, () => twDTile(p, 3.5, 1.15, { hex: 0x8b624f, rise: 0.46, wall: st }));
        p.at(0, h + 0.18, 0, () => { p.use(...st), p.tkBody(8, 0.66, 0.42, () => []), p.at(0, 0.42, 0, () => p.tkDrum(8, 0.64, 0.7, { window: { w: 0.24, h: 0.46, arch: "round" }, trim: cut, bands: [[...st, 9]], top: () => { p.use("tile", tile, { dye: 0.05 }), p.cone(0.7, 0.72, { sides: 8, eave: 0.09, flare: 0, tall: 0.14 }), p.use(...cut), p.at(0, 0.68, 0, () => p.turn([[0.1, 0], [0.07, 0.1], [0.1, 0.16], [0, 0.28]], 8)), p.use("iron", twIron), p.box(0, 0.94, 0, 0.03, 0.4, 0.03, "lrfb"), p.box(0, 1.14, 0, 0.22, 0.03, 0.03); } })); if (!p.far) for (let i = 0; i < 4; i++) p.at(0, 0.0, 0, Math.PI / 4 + i * Mt, () => p.at(0, 0, 0.72, () => { p.use(...cut), p.turn([[0.1, 0], [0.1, 0.5], [0.13, 0.55], [0, 0.85]], 8); })); }); });
      p.at(0, 0, -1.72, () => { p.use(...st), p.roundWall(0.6, h - 0.3, { arc: Math.PI, from: Mt, seg: 10 }), p.use("tile", tile, { dye: 0.05 }), p.at(0, h - 0.3, 0, () => p.cone(0.6, 0.42, { eave: 0.1, flare: 0, tall: 0.15 })); });
      // the front
      p.at(0, 0, 1.12, () => {
        p.use(...st), p.wall(1.35, 2.5, { open: [{ x: 0, y: 0, w: 0.72, h: 1.35, arch: "round", as: "door", dye: 1, leaves: 2, deep: 0.3, ring: [...cut, { size: 0.16 }] }, { x: 0, y: 1.62, w: 0.42, h: 0.62, arch: "round", as: "window", stone: true, mullion: 1, deep: 0.16, ring: [...cut, { size: 0.09 }] }] }), p.use(...cut), p.at(0, 2.5, 0, () => p.gable(1.35, 0.5, { step: 0 })), p.box(0, 2.46, 0.02, 1.4, 0.08, 0.1, "lrftu"), p.at(0, 1.44, 0.02, () => p.box(0, 0, 0, 1.2, 0.07, 0.09, "lrftu")), p.quad([-0.68, 2.5, -0.3], [0.68, 2.5, -0.3], [0.68, 2.5, 0], [-0.68, 2.5, 0]);
        for (const s of be) p.at(s * 0.42, 0, 0.06, () => { p.use(...cut), p.column(0.95, 0.055, { head: "leaf" }); });
        for (const s of be) p.at(s * 1.08, 0, -0.32, () => {
          const T = 0.92; p.sides(T, T, (l, k) => { p.use(...st), p.wall(l, 2.75, { open: k === 2 ? [] : [{ x: 0, y: 1.2, w: 0.1, h: 0.42, as: "slit" }] }); }), p.use(...cut), p.quoins(T, T, 2.75), p.band(T, T, 1.5, 0.06, 0.04), p.band(T, T, 2.75, 0.09, 0.07);
          p.at(0, 2.84, 0, () => { p.sides(T - 0.06, T - 0.06, (l, k) => { p.use(...st), p.wall(l, 0.95, { open: [{ x: 0, y: 0.12, w: 0.42, h: 0.66, arch: "round", as: "none", deep: 0.14, ring: [...cut, { size: 0.07 }] }] }), p.use(...st), p.at(0, 0, -0.14, Math.PI, () => p.wall(l - 0.28, 0.95, { open: [{ x: 0, y: 0.12, w: 0.42, h: 0.66, arch: "round", as: "none", deep: 0.01 }] })); }), p.at(0, 0.72, 0, () => twDBell(p, 0.15)), p.use(...cut), p.band(T - 0.06, T - 0.06, 0.95, 0.09, 0.08); p.at(0, 1.04, 0, () => { p.use("tile", s > 0 ? tile : 0x8b624f, { dye: 0.05 }), p.cone(0.48, 0.62, { sides: 4, eave: 0.08, flare: 0, tall: 0.14 }), p.use(...cut), p.at(0, 0.6, 0, () => p.turn([[0.06, 0], [0.05, 0.08], [0.07, 0.13], [0, 0.24]], 7)); }); });
          p.at(0, 1.45, T / 2 + 0.03, () => p.banner(0.4, 1.0, { tail: "point" })); });
      });
      p.use(...cut), p.box(0, 0, 1.36, 1.3, 0.1, 0.4, "lrft"), p.box(0, 0.1, 1.28, 1.05, 0.09, 0.26, "lrft"), p.at(1.72, 0, 0.3, () => p.tkCypress(2.3, 0.22)), p.at(-1.72, 0, 0.3, () => p.tkCypress(2.0, 0.2)), p.height = 4.6;
    },
  ]);
