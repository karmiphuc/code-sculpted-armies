  // ===== The book of Skeld: the houses of the North =====
  // Long houses bowed like ships under turf, straw and split pine; trunks and staves; beasts on the gables. Stone comes late and stays at the feet.
  // Colour of the army: carved doors, the shields along the hall, sails, booths and banners. Names begin with twaN.
  var twaNLog = [0x8f7b62, 0x9a7d58, 0x7d664e, 0x74604c], twaNPlank = [0x8d7a60, 0x8d7253, 0x80664b, 0x7a6148], twaNFoot = ["drystone", 0x928d81];
  var twaNTurf = ["turf", 0x7b7f45], twaNStraw = ["thatch", 0x9b8d69], twaNDeal = ["board", 0x8b8172], twaNPine = ["shingle", 0x7d7163, { dye: 0.05 }], twaNTar = ["shingle", 0x685c50, { dye: 0.05 }], twaNGrey = ["shingle", 0x918a7d, { dye: 0.05 }], twaNSlab = ["slate", 0x84806f, { dye: 0.05 }];
  var twaND = (x, w, h, o = {}) => ({ x, y: 0, w, h, as: "door", deep: 0.10, dye: 1, ...o }), twaNW = (x, y, w, h, o = {}) => ({ x, y, w, h, as: "window", deep: 0.08, hex: 0x5a4835, ...o });
  twRoofOf.fjord[1] = ["thatch", 0x9b8d69], twRoofOf.fjord[2] = ["shingle", 0x7d7163], twRoofOf.fjord[3] = ["shingle", 0x685c50], twRoofOf.fjord[4] = ["shingle", 0x685c50];
  // A straight house, w along its ridge (x) and d deep, h to the eaves. kind: log, stave, clay, stone. fore: the roof runs on over the right gable and stands on two posts. No roof: { roof: false }
  function twaNRoom(p, w, d, h, o = {}) {
    const k = o.kind || "log", open = o.open || (() => []), hex = o.hex || 0x8f7452, R = {};
    if (k === "log") p.twaLogRoom(w, d, h, open, { hex, over: o.over, n: o.n });
    else if (k === "stave") p.sides(w, d, (l, s) => p.twaStaves(l, h, { open: open(l, s) || [], wall: ["board", hex], post: o.post, bows: o.bows, bays: o.bays }));
    else if (k === "stone") p.use("rubble", hex), p.room(w, d, h, (l, s) => open(l, s) || []), p.use("ashlar", 0xaaa392), p.quoins(w, d, h, { size: 0.17, high: 0.2 });
    else p.sides(w, d, (l, s) => { const q = open(l, s) || []; p.use("plaster", hex), p.wall(l, h, { open: q }), p.frame(l, h, { bays: Math.max(2, Math.round(l / 0.7)), rails: [], brace: "none", size: 0.10, hex: o.post || 0x6a563f, open: q }); });
    if (o.roof === false) return { h };
    const c = { tan: 1.05, ...o.roof }, f = o.fore || 0; for (const s of be) p.at(s * w / 2, h, 0, s * Mt, () => { const g = d / 2 * c.tan; p.use(...(o.gable || ["board", twMix(hex, 0x8a7a64, 0.4)])), p.gable(d, g + 0.05), p.use("oak", o.post || twaTar), p.box(0, -0.07, 0.03, d + 0.02, 0.11, 0.09, "lrftu"), p.box(0, 0, 0.02, 0.09, g, 0.05, "lrf"), g > 0.7 && p.box(0, g * 0.46, 0.02, d * 0.54, 0.08, 0.06, "ftu"); });
    if (f) for (const t of be) p.use("oak", o.post || twaTar), p.box(w / 2 + f - 0.08, 0, t * (d / 2 - 0.05), 0.12, h + 0.02, 0.12, "lrfb"), p.beam([w / 2, h - 0.02, t * (d / 2 - 0.05)], [w / 2 + f + 0.06, h - 0.02, t * (d / 2 - 0.05)], 0.11, 0.11);
    p.at(f / 2, h, 0, () => Object.assign(R, p.twaKeel(w + f, () => d / 2, c)));
    return { ...R, h, ridge: () => h + R.top };
  }
  // The store on stilts: a narrow room of trunks below, a wider loft of staves above it with a row of small arches
  function twaNLoft(p, w, d, o = {}) {
    const a = o.age, y0 = 0.22, h = o.h || 1.24, up = o.up || 1.02, j = o.jet || 0.24, W = w + j * 2, D = d + j * 2, hex = twaNLog[a - 1], pl = twaNPlank[a - 1]; let R;
    if (o.stone) p.at(0, 0, 0, () => twaNRoom(p, w, d, y0 + h, { kind: "stone", hex: 0x9f9887, roof: false, open: o.open }));
    else { p.use(...twaNFoot); for (const s of be) for (const t of be) p.box(s * (w / 2 - 0.12), 0, t * (d / 2 - 0.12), 0.34, y0, 0.34, "lrfb", 0.24, 0.24); p.box(0, 0, 0, w * 0.4, y0, d * 0.6, "lrfb"); p.at(0, y0, 0, () => twaNRoom(p, w, d, h, { hex, roof: false, open: o.open })); }
    p.at(0, y0 + h, 0, () => {
      p.use("oak", twaTar); for (const t of be) p.beam([-W / 2 - 0.05, 0.02, t * (d / 2 - 0.1)], [W / 2 + 0.05, 0.02, t * (d / 2 - 0.1)], 0.13, 0.15); for (const t of be) p.beam([t * (w / 2 - 0.1), 0.05, -D / 2], [t * (w / 2 - 0.1), 0.05, D / 2], 0.12, 0.12);
      p.use("board", 0x4d3f31, { ao: 0.7 }), p.box(0, 0.10, 0, W, 0.04, D, "u"), p.use("board", twMix(pl, 0x9a8262, 0.3)), p.box(0, 0.14, 0, w, up, d, "lrfb");
      const arch = (l) => { const n = Math.max(2, Math.round((l - 0.3) / 0.42)); return Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.42, y: up * 0.44, w: 0.29, h: up * 0.38, arch: "round", as: "none", deep: 0.07 })); };
      p.at(0, 0.10, 0, () => { R = twaNRoom(p, W, D, up, { kind: "stave", hex: pl, bays: 2, open: (l, s) => s === (o.blind ?? 3) ? [] : arch(l), roof: { tan: 0.95, eave: 0.17, verge: 0.17, ...o.roof } }); });
    });
    return { y: y0 + h + 0.10, ridge: () => y0 + h + 0.10 + R.ridge() };
  }
  function twaNHouse(p, o) {
    const a = o.age, v = o.v, foot = [...twaNFoot, 0.3];
    if (v === 0) {
      // the long house
      const L = 2.72, W = 1.78; let R;
      p.at(0, 0, -0.28, () => {
        const open = (k) => k === 0 ? [twaND(-0.42, 0.62, 1.2)] : k === 1 && a > 1 ? [twaNW(0, 0.62, 0.32, 0.34, { shutters: 2 })] : [];
        R = p.twaShip(L, W, a === 1 ? { kind: "turf", h: 1.36, end: 1.36, open, roof: { cover: twaNTurf, tan: 0.92, cross: 0.24 } }
          : { h: 1.34, end: 1.24, open, rake: a === 2, wall: ["board", a > 2 ? 0x8f8069 : twaNPlank[1]], foot: a > 2 ? [...twaNFoot, a === 3 ? 0.3 : 0.5] : ["drystone", 0x928d81, 0.12], roof: { cover: a === 2 ? twaNPine : a === 3 ? twaNTar : twaNSlab, tan: 1.08, beast: a === 2 ? 0 : 0.85, cross: 0.24, sweep: 0.10, comb: a > 2 } });
        p.at(0.35, 0, 0, () => p.twaLouver(R.ridge(0.35), { cover: a === 1 ? ["board", 0x7d705d] : a === 4 ? twaNTar : ["board", 0x6b5a47], w: 0.5, d: 0.32, h: 0.24 }));
        if (a > 2) p.at(-0.42, 0, R.half(-0.42) + 0.03, () => p.twaPortal(0.62, 1.12, { hex: a === 4 ? 0x9a7a4f : 0x7f6443 }));
      });
      a === 1 ? p.at(1.02, 0, 0.98, 0.25, () => p.woodpile(0.62, 0.42)) : a === 2 ? p.at(0.72, 0, 1.22, () => p.twaFish(0.95, { h: 0.95 })) : p.at(0.62, 0, 0.98, () => p.bench(0.7));
      a > 2 && (p.at(-1.18, 0, 0.98, () => p.barrel()), p.at(1.2, 0, 1.0, 0.4, () => p.woodpile(0.5, 0.42))); p.at(-0.42, 0, 1.12, () => p.ground(0.95, 0.62, { hex: 0x76664d })), p.hens([[0.1, 1.28], [-0.85, 1.32]]);
      p.height = R.ridge(0) + 0.35;
    } else if (v === 1) {
      if (a === 1) {
        // a hut of trunks; the turf runs out over the door
        p.at(0, 0, -0.32, -Mt, () => { const R = twaNRoom(p, 1.85, 1.75, 1.34, { hex: twaNLog[0], fore: 0.55, roof: { cover: twaNTurf, tan: 0.86, cross: 0.22, eave: 0.24 }, open: (l, k) => k === 1 ? [twaND(-0.2, 0.62, 1.22)] : k === 2 ? [twaNW(0.1, 0.62, 0.34, 0.30, { shutters: 1 })] : [] }); p.at(-0.35, 0, 0, () => p.twaLouver(R.ridge(), { w: 0.4, d: 0.28, h: 0.2, cover: ["board", 0x7d705d] })); });
        p.at(0.55, 0, 0.78, () => p.woodpile(0.5, 0.5)), p.at(-1.22, 0, 0.5, 0.3, () => p.barrel()), p.at(-0.2, 0, 1.2, () => p.ground(0.9, 0.5, { hex: 0x76664d }));
        p.height = 2.6;
      } else {
        let R; p.at(-0.06, 0, -0.16, -Mt, () => { R = twaNLoft(p, 1.72, 1.62, { age: a, stone: a === 4, up: 0.98, jet: 0.22, open: (l, k) => k === 1 ? [twaND(-0.28, 0.62, 1.16, { step: a === 4 })] : k === 2 ? [twaNW(0, 0.5, 0.30, 0.34)] : [], roof: { cover: a === 2 ? twaNTurf : a === 3 ? twaNGrey : twaNTar, beast: a > 2 ? 0.8 : 0, cross: 0.22, tan: a > 2 ? 1.05 : 0.9, comb: a > 2 } }); });
        // the stair to the loft
        p.at(0.62, 0, 0.94, Mt, () => { p.use("oak", twaTar); for (const s of be) p.beam([-0.42 + 0.0, 0, s * 0.19], [0.55, 1.5, s * 0.19], 0.05, 0.12); p.use("board", 0x85704f); for (let i = 1; i < 7; i++) p.box(-0.42 + i * 0.139, i * 0.215, 0, 0.17, 0.035, 0.36, "lrfbtu"); });
        p.at(-1.15, 0, 0.95, () => p.barrel()), p.at(-0.34, 0, 1.24, () => p.ground(0.95, 0.5, { hex: 0x76664d })), a > 2 ? p.at(1.22, 0, 0.2, Mt, () => p.woodpile(0.8, 0.5)) : p.at(1.2, 0, 0.15, Mt, () => p.twaFish(0.8, { h: 0.9 }));
        p.height = R.ridge() + 0.35;
      }
    } else if (a === 1) {
      // straw down to the hip, the door in a little porch at the gable
      let R; p.at(0.1, 0, -0.28, -Mt, () => { R = p.twaShip(2.3, 1.95, { kind: "clay", wall: ["plaster", 0xb09f7c], post: 0x6a563f, h: 0.78, end: 1.6, roof: { cover: twaNStraw, tan: 1.22, cross: 0.24, eave: 0.24 } }); p.at(0.2, 0, 0, () => p.twaLouver(R.ridge(0.2), { w: 0.42, d: 0.3, h: 0.2, cover: ["board", 0x7d705d] })); });
      p.at(0.1, 0, 1.02, -Mt, () => twaNRoom(p, 0.5, 0.92, 1.26, { kind: "stave", hex: 0x85735a, bays: 1, roof: { cover: twaNDeal, tan: 0.9, eave: 0.12, verge: 0.12, cross: 0.12, barge: 0.09 }, open: (l, k) => k === 1 ? [twaND(0, 0.62, 1.16)] : [] }));
      p.at(-1.02, 0, 0.8, 1.2, () => p.at(0, 0.42, 0, () => p.lean(Math.PI, 0, () => p.twaBoat(1.35, { b: 0.24, d: 0.26, high: 0.14 })))), p.at(1.12, 0, 0.98, () => p.barrel());
      p.height = R.ridge(0) + 0.25;
    } else if (a === 2) {
      // one roof over a room of trunks and the boat beside it
      let R; p.at(-0.42, 0, -0.35, () => twaNRoom(p, 1.6, 1.6, 1.32, { hex: twaNLog[1], roof: false, open: (l, k) => k === 0 ? [twaND(-0.32, 0.62, 1.2), twaNW(0.42, 0.62, 0.3, 0.3)] : [] }));
      p.at(0, 1.32, -0.35, () => { for (const s of be) p.at(s * 1.24 + (s < 0 ? 0.02 : 0), 0, 0, s * Mt, () => { p.use("board", 0x8b7a62), p.gable(1.6, 0.86), p.use("oak", twaTar), p.box(0, -0.08, 0.02, 1.62, 0.12, 0.08, "lrftu"); }); R = p.twaKeel(2.5, () => 0.8, { cover: twaNDeal, tan: 1.02, cross: 0.22, eave: 0.24 }); });
      p.use("oak", twaTar); for (const t of be) p.box(1.18, 0, -0.35 + t * 0.74, 0.13, 1.34, 0.13, "lrfb"), p.beam([0.3, 1.27, -0.35 + t * 0.74], [1.26, 1.27, -0.35 + t * 0.74], 0.11);
      p.at(0.85, 0.02, 0.02, Mt - 0.08, () => p.twaBoat(1.9, { b: 0.27, d: 0.24, high: 0.24, dye: 0.7 })), p.at(-1.2, 0, 0.75, () => p.barrel()), p.at(-0.74, 0, 0.8, () => p.ground(0.95, 0.55, { hex: 0x76664d })), p.at(0.12, 0, 0.7, 0.1, () => p.basket(0.15)), p.hens([[-0.3, 1.15], [0.2, 1.3]]);
      p.height = 2.65;
    } else {
      // two houses grown together: the low one lies along the lane, the tall one looks at it with its gable
      let R; p.at(-0.25, 0, -0.55, () => { R = p.twaShip(2.2, 1.55, { h: 1.3, end: 1.3, wall: ["board", twaNPlank[a - 1]], foot, open: (k) => k === 0 ? [twaND(-0.62, 0.6, 1.16)] : [], roof: { cover: a === 3 ? twaNTurf : twaNGrey, tan: 1.0, cross: 0.2, skip: 1 } }); });
      p.at(0.62, 0, -0.2, -Mt, () => { const h = a === 3 ? 1.62 : 1.3; let Q; if (a === 4) twaNRoom(p, 1.9, 1.3, h, { kind: "stone", hex: 0x9f9887, roof: false, open: (l, k) => k === 1 ? [twaNW(0, 0.55, 0.42, 0.46, { shutters: 1, mullion: 1 })] : k === 2 ? [twaNW(-0.4, 0.55, 0.3, 0.36)] : [] }); else p.use(...twaNFoot), p.box(0, 0, 0, 2.0, 0.2, 1.42, "lrfb", 1.94, 1.36);
        p.at(0, a === 4 ? h : 0.18, 0, () => { Q = twaNRoom(p, a === 4 ? 2.1 : 1.9, a === 4 ? 1.5 : 1.3, a === 4 ? 0.82 : h, { kind: a === 4 ? "stave" : "log", hex: a === 4 ? 0x967650 : 0x937650, bays: 3, roof: { cover: a === 3 ? twaNGrey : twaNPine, tan: 1.15, beast: 0.8, comb: true, eave: 0.18 }, open: (l, k) => a === 4 ? k === 1 ? [twaNW(-0.3, 0.24, 0.24, 0.36, { arch: "round" }), twaNW(0.3, 0.24, 0.24, 0.36, { arch: "round" })] : k === 2 ? [twaNW(-0.5, 0.24, 0.24, 0.36, { arch: "round" }), twaNW(0.35, 0.24, 0.24, 0.36, { arch: "round" })] : [] : k === 1 ? [twaNW(0, 0.62, 0.36, 0.4, { shutters: 1 })] : k === 2 ? [twaNW(-0.3, 0.62, 0.3, 0.34)] : [] }); }); p.height = (a === 4 ? h : 0.18) + Q.ridge() + 0.3; });
      p.at(-0.7, 0, -0.55, () => p.twaLouver(R.ridge(-0.45), { w: 0.42, d: 0.3, h: 0.22 }));
      p.at(-0.87, 0, 0.62, () => p.ground(0.95, 0.7, { hex: 0x76664d })), p.at(-0.2, 0, 0.52, () => p.barrel()), p.at(-1.2, 0, 1.0, 0.15, () => p.twaDry(0.5, 0.3)), p.at(0.62, 0, 1.08, () => p.bench(0.62));
    }
  }
  // The hall of the chief. Its landmark is the tower of staves over the high seat, a step higher in every age, with a ship's vane on top.
  function twaNHall(p, o) {
    const a = o.age, L = 5.3, W = 2.5, h = 1.62, Z = -0.95, tx = -1.05, main = a === 1 ? twaNStraw : a === 2 ? twaNPine : a === 3 ? twaNTar : twaNGrey; let R;
    p.at(0, 0, Z, () => {
      R = p.twaShip(L, W, { h, end: 1.7, n: 8, kind: a === 1 ? "turf" : "stave", wall: a === 1 ? undefined : ["board", twaNPlank[a - 1]], foot: a === 1 ? null : [...twaNFoot, [0, 0.14, 0.3, 0.55][a - 1]], rake: a > 1, open: (k) => k === 1 ? [twaNW(0, 0.7, 0.4, 0.44, { shutters: 1 })] : [], roof: { cover: main, tan: 1.06, beast: [1.05, 1.15, 1.25, 1.35][a - 1], sweep: 0.14, comb: a > 1, eave: 0.24, verge: 0.2, barge: 0.2, bargeHex: a > 2 ? 0x54443a : 0x6b5640 } });
      for (const x of a > 2 ? [0.75] : [0.6, 1.75]) p.at(x, 0, 0, () => p.twaLouver(R.ridge(x), { cover: a > 2 ? twaNTar : ["board", 0x7d6c58], w: 0.62, d: 0.36, h: 0.28 }));
      // the shields of the household, each in its bay between the leaning posts
      const n = a > 2 ? 3 : 6; for (let i = 0; i < n; i++) { const x = 0.12 + i * 0.36, z = R.half(x) + (a === 1 ? 0.14 : 0.07); p.at(x, 0.98, z, () => p.shield(0.32, { round: true })); }
      for (let i = 0; i < 2; i++) { const x = -2.38 + i * 0.36; p.at(x, 0.98, R.half(x) + (a === 1 ? 0.14 : 0.07), () => p.shield(0.32, { round: true })); }
    });
    // the high tower
    const y = R.ridge(tx) - [0.55, 0.62, 0.7, 0.75][a - 1], tall = [[[1.05, 1.15]], [[1.35, 1.12], [0.86, 0.66]], [[1.5, 1.12], [1.06, 0.62], [0.64, 0.5]], [[1.6, 1.2], [1.16, 0.7], [0.74, 0.52]]][a - 1];
    p.at(tx, y, Z, () => {
      const top = p.twaSteps(tall, { cover: a < 3 ? twaNPine : twaNTar, wall: ["board", twaNPlank[a - 1]], spire: [0.95, 1.15, 1.15, 1.35][a - 1], bows: a > 2 });
      p.at(0, top - 0.06, 0, () => p.twaVane(0.72, 0.5 + 0.03 * a)); p.height = y + top + 0.4;
      if (a > 2) for (const k of [0, 1, 2, 3]) p.at(0, 0, 0, (k + 0.5) * Mt, () => p.at(0, tall[0][1] - 0.10, tall[0][0] * 0.7 + 0.18, -Mt, () => p.twaBeast(0.62)));
    });
    // the porch, with the best carving in the land
    p.at(tx, 0, 0.72, -Mt, () => { const q = twaNRoom(p, 1.05, 1.42, 1.62, { kind: "stave", hex: twaNPlank[a - 1], bays: 1, roof: { cover: a === 1 ? twaNDeal : a === 4 ? twaNTar : main, tan: 1.12, beast: 1.0 + 0.08 * a, eave: 0.2, verge: 0.2, comb: a > 1, skip: -1, gilt: a === 4 }, open: (l, k) => k === 1 ? [twaND(0, 0.9, 1.4, { leaves: 2, step: false, deep: 0.14 })] : [] }); p.at(0.525, 0, 0, Mt, () => p.twaPortal(0.9, 1.4, { board: 0.2, curls: true, hex: a > 2 ? 0x8d6f49 : 0x98794f })); });
    p.at(tx, 0, 1.25, () => { p.use("ashlar", 0x9c9686, { wear: 0.3 }), p.box(0, 0, 0.12, 1.3, 0.06, 0.36, "lrft"); }), p.at(tx, 0, 1.95, () => p.ground(1.5, 1.25, { hex: 0x76664d }));
    for (const s of be) p.at(tx + s * 0.98, 0, 1.55, () => { p.use("oak", 0x5b4938), p.beam([0, 0, 0], [0, 1.72, 0], 0.09), p.at(0, 1.7, 0, s > 0 ? 0 : Math.PI, () => p.twaBeast(0.5)), p.at(0, 1.62, 0.02, () => p.banner(0.42, 1.0, { tail: "point", wind: 0.7 })); });
    // the wing: a store for the mead and the silver
    if (a > 2) p.at(1.75, 0, 0.98, -Mt, () => twaNLoft(p, 1.75, 1.42, { age: a, stone: a === 4, h: 1.2, up: 0.95, jet: 0.17, open: (l, k) => k === 1 ? [twaND(-0.25, 0.62, 1.16)] : k === 2 ? [twaNW(-0.3, 0.55, 0.3, 0.36), ...(a === 4 ? [twaNW(0.4, 0.55, 0.3, 0.36)] : [])] : [], roof: { cover: a === 3 ? twaNTurf : twaNSlab, beast: 0.9, tan: 1.0, comb: a === 4 } }));
    else if (a === 2) p.at(1.95, 0, 1.05, -Mt, () => twaNRoom(p, 1.45, 1.3, 1.3, { hex: twaNLog[1], open: (l, k) => k === 1 ? [twaND(0, 0.6, 1.16, { dye: 0, hex: 0x6d563d })] : [], roof: { cover: twaNTurf, tan: 0.9 } }));
    else p.at(1.75, 0, 1.0, () => { p.ground(1.3, 1.1, { hex: 0x5f5548 }), p.stones(9, 0.10, 0x77716a), p.at(0, 0.05, 0, () => p.flames(0.3, 0.3)); for (const s of be) p.at(s * 0.62, 0, 0.1, Mt, () => p.bench(0.8)); });
    // on the green: the chief's boat, a stone for the dead
    p.at(-1.45 + (a > 2 ? 0.75 : 0.9), 0.09, 2.42, 0.03, () => p.twaBoat(2.3 + 0.08 * a, { beast: 0.7, dye: 0.85, b: 0.34, d: 0.25, high: 0.36 })); p.use("oak", twaGrey); for (const x of [-1.2, -0.55, 0.1]) p.box(x + (a > 2 ? 0.0 : 0.15), 0, 2.42, 0.12, 0.09, 0.95, "lrfbt");
    p.at(-2.42, 0, 1.45, 0.25, () => p.twaRune(1.15 + 0.08 * a)), p.at(-2.5, 0, 0.3, () => p.stores(3)), p.at(0.35, 0, 0.98, () => p.bench(0.8)), a < 3 && p.at(2.4, 0, 2.3, 0.3, () => p.woodpile(0.8, 0.5)), a > 2 && p.at(2.45, 0, 2.35, () => p.stores(4));
  }
  function twaNBarracks(p, o) {
    // the house of the household men: whole trunks, a gallery along the yard, stakes round the rest
    const a = o.age, hex = twaNLog[a - 1], cover = [twaNTurf, twaNPine, twaNTurf, twaNSlab][a - 1]; let R;
    p.at(0, 0, 0.95, () => p.ground(3.4, 1.8, { hex: 0x7c6b50 }));
    p.at(-0.2, 0, -0.98, () => {
      if (a > 2) p.use(...twaNFoot), p.box(0, 0, 0, 3.3, a === 4 ? 0.42 : 0.22, 1.5, "lrfb", 3.26, 1.46);
      R = twaNRoom(p, 3.2, 1.4, 1.5, { hex, roof: { cover, tan: 1.0, beast: a > 1 ? 1.0 : 0, cross: 0.26, comb: a === 4 }, open: (l, k) => k === 0 ? [twaND(-0.35, 0.72, 1.28, { step: false }), twaNW(-1.12, 0.66, 0.34, 0.34), twaNW(0.42, 0.66, 0.34, 0.34)] : k === 1 && a < 2 ? [twaNW(0, 0.62, 0.32, 0.32)] : [] });
      p.at(0.4, 0, 0, () => p.twaLouver(R.ridge(), { cover: ["board", 0x6f5e4b], w: 0.6, d: 0.34, h: 0.26 }));
      // the gallery: posts, a rail, and on the rail the shields
      const w = a > 1 ? 2.05 : 3.2, x = a > 1 ? -0.57 : 0; p.at(x, 0, 0.7, () => {
        p.use(...(a === 1 ? twaNDeal : cover === twaNTurf ? twaNGrey : cover)), p.at(0, 1.62, 0.0, () => p.tkPent(w + 0.2, { out: 0.78, fall: 0.38, style: "rows" })); p.use("oak", twaTar); const n = a > 1 ? 3 : 4; for (let i = 0; i <= n; i++) { const q = -w / 2 + 0.06 + (w - 0.12) * i / n; p.box(q, 0, 0.6, 0.12, 1.28, 0.12, "lrfb"), p.beam([q, 1.2, 0.6], [q, 1.42, 0.02], 0.08); } p.box(0, 1.2, 0.6, w, 0.11, 0.11, "lrfbu");
        for (let i = 0; i < n; i++) { if (i === (a > 1 ? 1 : 1)) continue; const q = -w / 2 + 0.06 + (w - 0.12) * (i + 0.5) / n, l = (w - 0.12) / n; p.use("oak", twaTar), p.box(q, 0.58, 0.6, l, 0.07, 0.07, "fbtu"); for (const s of be) p.at(q + s * l * 0.23, 0.5, 0.65, () => p.shield(0.30, { round: true })); }
      });
    });
    // from the second age a wing toward the yard; it becomes a loft with arches, then a tower of two steps
    if (a === 2) p.at(1.15, 0, -0.35, -Mt, () => twaNRoom(p, 2.3, 1.3, 1.5, { hex, roof: { cover: twaNDeal, tan: 1.1, beast: 0.9 }, open: (l, k) => k === 1 ? [twaNW(0, 0.62, 0.36, 0.36, { shutters: 1 })] : k === 2 ? [twaNW(-0.5, 0.62, 0.32, 0.34), twaNW(0.4, 0.62, 0.32, 0.34)] : [] }));
    if (a > 2) p.at(1.12, 0, -0.42, -Mt, () => twaNLoft(p, 2.0, 1.24, { age: a, stone: a === 4, up: 1.05, jet: 0.17, h: 1.4, open: (l, k) => k === 1 ? [twaND(0, 0.62, 1.2)] : k === 2 ? [twaNW(-0.5, 0.6, 0.3, 0.4), twaNW(0.45, 0.6, 0.3, 0.4)] : [], roof: { cover: twaNTar, tan: 1.15, beast: 1.05, comb: true } }));
    if (a === 4) p.at(1.12, 3.55, -0.95, () => { const y = p.twaSteps([[0.82, 0.62]], { cover: twaNTar, wall: ["board", twaNPlank[3]], spire: 1.0 }); p.at(0, y - 0.05, 0, () => p.twaVane(0.55, 0.42)); });
    // stakes, and the yard for practice
    p.at(-1.84, 0, 0.75, () => { for (let i = 0; i < 9; i++) p.use("oak", p.pick([0x7a684f, 0x86755d, 0x6d5c47])), p.at(0, 0, -0.95 + i * 0.235, p.rnd() * 4, () => { const h = 0.95 + 0.14 * p.rnd(); p.turn([[0.095, 0], [0.09, h], [0, h + 0.17]], p.far ? 5 : 7, { cap: false }); }); p.use("oak", twaTar), p.box(-0.02, 0.55, 0, 0.14, 0.07, 2.0, "lrtu"); });
    p.at(-1.0, 0, 1.05, 0.4, () => p.pell()), p.at(-0.25, 0, 1.45, 0.1, () => p.pell()), p.at(0.62, 0, 1.32, 0.05, () => p.rack(0.85)), p.at(1.55, 0, 1.45, () => p.stores(3)), p.at(-1.35, 0, 1.72, 0.1, () => p.bench(0.7));
    p.at(1.84, 0, 1.75, () => p.flag(2.2, 0.85, { turn: -0.5 }));
    p.height = a === 1 ? R.ridge() + 0.3 : a === 2 ? 3.1 : a === 3 ? 4.0 : 5.4;
  }
  function twaNRange(p, o) {
    // the shooting house: a closed gable for the bowyer, a long open roof beside it, and beasts of wood to shoot at
    const a = o.age, hex = twaNLog[a - 1], roof = [twaNDeal, twaNTurf, twaNGrey, twaNPine][a - 1]; let R;
    p.at(0.2, 0, 0.7, () => p.ground(3.2, 2.0, { hex: 0x82745a }));
    p.at(0.72, 0, -1.12, () => {
      const w = 2.3, d = 1.2, h = 1.42; p.use(...(a > 2 ? twaNFoot : ["board", twaNPlank[a - 1]])), p.box(0, 0, -d / 2 + 0.05, w, h, 0.1, "lrfb"), a > 2 && (p.use("board", twaNPlank[a - 1]), p.box(0, 0.6, -d / 2 + 0.12, w, h - 0.6, 0.06, "f"));
      p.use("oak", twaTar); for (let i = 0; i < 4; i++) { const x = -w / 2 + 0.07 + (w - 0.14) * i / 3; p.box(x, 0, d / 2 - 0.06, 0.13, h, 0.13, "lrfb"), i < 3 && p.beam([x + 0.03, h * 0.72, d / 2 - 0.06], [x + 0.3, h - 0.04, d / 2 - 0.06], 0.07), i && p.beam([x - 0.03, h * 0.72, d / 2 - 0.06], [x - 0.3, h - 0.04, d / 2 - 0.06], 0.07); } p.box(0, h - 0.1, d / 2 - 0.06, w + 0.1, 0.12, 0.13, "lrfbu");
      p.at(w / 2, h, 0, Mt, () => { p.use("board", twaNPlank[a - 1]), p.gable(d, d / 2 * 0.95); }), p.at(0, h, 0, () => p.twaKeel(w + 0.4, () => d / 2, { cover: roof, tan: 0.95, eave: 0.24, cross: 0.22, skip: -1, beast: a > 2 ? 0.85 : 0 }));
      p.at(-0.4, 0, -0.25, () => p.rack(0.9)), p.at(0.55, 0, -0.2, () => p.table ? p.table(0.9, 0.4) : 0), p.at(1.0, 0, 0.25, () => p.quiver());
    });
    p.at(-1.02, 0, -0.75, -Mt, () => {
      if (a < 3) R = twaNRoom(p, 1.95, 1.4, 1.5, { hex, roof: { cover: a === 1 ? twaNTurf : twaNPine, tan: 1.15, beast: a > 1 ? 1 : 0, cross: 0.26 }, open: (l, k) => k === 1 ? [twaND(0, 0.64, 1.22)] : [] });
      else { const q = twaNLoft(p, 1.85, 1.3, { age: a, stone: a === 4, up: 0.9, jet: 0.15, h: 1.25, open: (l, k) => k === 1 ? [twaND(0, 0.64, 1.18)] : [], blind: 2, roof: { cover: twaNTar, tan: 1.1, beast: 1, comb: true } }); R = { ridge: q.ridge }; }
    });
    // butts of straw seen from behind, a boar and a bear of planks
    for (const [x, z, t] of [[-1.2, 1.5, 2.9], [0.0, 1.62, 3.2]]) p.at(x, 0, z, t, () => p.keep(() => { p.use("oak", twaGrey); for (const s of be) p.beam([s * 0.3, 0, -0.16], [s * 0.12, 0.98, 0.02], 0.05); p.beam([0, 0, -0.42], [0, 0.9, -0.02], 0.05), p.use("thatch", 0xb29c66), p.box(0, 0.24, 0.04, 0.62, 0.62, 0.2, "lrfbtu", 0.56, 0.18), p.use("cloth", 0x8b7447); for (const y of [0.36, 0.7]) p.box(0, y, 0.04, 0.625, 0.035, 0.21, "lrfb"); }));
    const beast = (P, legs, h) => p.keep(() => { p.use("board", 0x7d6343), p.at(0, h, 0, () => { twaCarve(p, P, 0.06); for (const x of legs) p.box(x, -h, 0, 0.09, h, 0.05, "lrfb"); }), p.use("oak", 0x5d4c3a), p.box(0, 0, 0, 0.9, 0.05, 0.12, "lrfbt"); });
    p.at(1.05, 0, 1.2, -0.25, () => beast([[-0.42, 0.18, 0.10], [-0.3, 0.2, 0.2], [0, 0.24, 0.24], [0.25, 0.2, 0.2], [0.42, 0.1, 0.11], [0.55, 0.03, 0.05]], [-0.3, 0.22], 0.26));
    p.at(1.55, 0, 0.35, () => p.quiver()), p.at(-0.35, 0, 0.62, 0.2, () => p.bench(0.7)), p.at(1.6, 0, 1.75, () => p.flag(1.7, 0.75, { kind: "pennon" })), p.at(-1.75, 0, 0.75, () => p.barrel());
    if (a > 1) p.at(1.88, 0, 0.6, Mt, () => a > 2 ? p.twaDry(2.2, 0.36) : p.rail(2.2, 0.55));
    p.height = R.ridge() + 0.3;
  }
  function twaNStable(p, o) {
    // the byre: turf to the ground behind, a row of stalls before, hay on its poles
    const a = o.age, cover = [twaNTurf, twaNTurf, twaNPine, twaNSlab][a - 1]; let R; const X = [-1.0, -0.12, 0.76];
    p.at(0, 0, 0.85, () => p.ground(3.5, 1.9, { hex: 0x76664d }));
    p.at(0, 0, -0.85, () => {
      const open = (k) => k === 0 ? X.map((x) => ({ x, y: 0, w: 0.62, h: 1.24, as: "none", deep: 0.16 })) : k === 1 && a > 1 ? [twaNW(0, 0.7, 0.34, 0.3, { shutters: 2 })] : [];
      R = p.twaShip(3.45, 1.75, { h: 1.42, end: 1.3, n: 5, kind: "stave", wall: ["board", twaNPlank[a - 1]], foot: a > 2 ? [...twaNFoot, 0.34] : null, open, roof: { cover, tan: 0.98, eave: 0.26, beast: a > 2 ? 0.95 : 0, cross: 0.26 } });
      p.use("plaster", 0x2a2119, { ao: 0.6 }), p.box(0, 0.02, 0.25, 3.0, 1.35, 0.04, "f");
      X.forEach((x, i) => p.at(x, 0, R.half(x) - 0.02, () => { p.use("board", i % 2 ? 0x8a7354 : 0xe2dccb, { dye: i % 2 ? 0 : 0.9 }), p.box(0, 0.05, -0.04, 0.58, 0.56, 0.05, "lrfbt"), p.use("oak", twaTar), p.box(0, 0.6, -0.04, 0.62, 0.05, 0.08, "lrfbt"), i !== 1 && p.at(0, 0, -0.1, () => p.horse([0x7a5a3a, 0, 0xb9b0a2][i])); }));
      // the loft for hay looks out over the middle stall
      if (a > 1) p.at(-0.12, 1.42, 0.52, -Mt, () => { const w = 1.0, d = 0.86, h = 0.62; p.sides(w, d, (l, k) => k !== 3 && p.twaStaves(l, h, { bays: 1, wall: ["board", twaNPlank[a - 1]], open: k === 1 ? [{ x: 0, y: 0.1, w: 0.46, h: 0.46, as: "none", deep: 0.08 }] : [] })), p.at(w / 2, h, 0, Mt, () => { p.use("board", twaNPlank[a - 1]), p.gable(d, d / 2 * 1.1); }), p.use("thatch", 0xb39b5e), p.box(w / 2 - 0.1, 0.08, 0, 0.12, 0.4, 0.48, "rt"), p.at(0, h, 0, () => p.twaKeel(w, () => d / 2, { cover: a === 2 ? twaNDeal : a === 3 ? twaNTar : twaNTar, tan: 1.1, eave: 0.15, verge: 0.18, skip: -1, beast: a > 2 ? 0.75 : 0, cross: 0.16, barge: 0.11 })); });
      else p.at(0.5, 0, 0, () => p.twaLouver(R.ridge(0.5), { w: 0.5, d: 0.32, h: 0.22 }));
    });
    p.at(-0.75, 0, 1.62, 0.04, () => p.twaHesje(1.7)), p.at(-0.75, 0, 1.1, 0.02, () => p.twaHesje(1.35, { h: 0.72 })), p.at(0.72, 0, 1.45, () => p.trough(0.85)), p.at(1.5, 0, 0.65, 0.3, () => p.barrel()), p.at(1.35, 0, 1.6, () => p.hay(0.3, 0.42));
    for (const s of be) p.at(s * 1.86, 0, 0.95, Mt, () => a > 2 ? p.twaDry(1.7, 0.4) : p.rail(1.7, 0.6)); p.at(1.84, 0, 1.84, () => p.flag(1.7, 0.7, { kind: "pennon" }));
    p.height = R.ridge(0) + 0.3;
  }
  function twaNAbbey(p, o) {
    // the church of staves: roof over roof, beasts on the gables, a cloister walk round its feet
    const a = o.age, wall = ["board", [0x8d7a60, 0x866c4e, 0x755e48, 0x6d5742][a - 1]], cover = [twaNDeal, twaNPine, twaNTar, twaNTar][a - 1], beast = [0.8, 0.95, 1.05, 1.15][a - 1], z = -0.3, x = -0.32;
    p.use(...twaNFoot), p.box(x, 0, z, 3.0, 0.1, 2.55, "lrfbt", 2.94, 2.5);
    const L = a === 1 ? [[2.0, 1.55, 1.45]] : a === 2 ? [[2.75, 1.22, 2.3], [1.85, 1.55, 1.35]] : a === 3 ? [[2.85, 1.24, 2.35], [2.05, 1.5, 1.5], [1.4, 0.8, 0.95]] : [[2.85, 1.26, 2.35], [2.1, 1.5, 1.56], [1.5, 0.82, 1.04]]; 
    p.at(x, 0.1, z, () => {
      p.twaSteps(L, { cover, wall, beast, bows: a > 1, gilt: a === 4, top: () => { const t = p.twaSteps(a < 3 ? [[0.42, 0.42]] : a === 3 ? [[0.55, 0.5]] : [[0.62, 0.42], [0.36, 0.34]], { cover, wall, holes: false, spire: [0.8, 0.95, 1.1, 1.15][a - 1] }); p.at(0, t - 0.06, 0, () => twaNCross(p, 0.42)); } });
    });
    // the choir and its round apse with a pointed cap
    if (a > 1) p.at(x + 1.42 + 0.3, 0, z, () => { const h = a > 2 ? 1.75 : 1.55, n = 8, r = a > 2 ? 0.56 : 0.5; p.use(...wall), p.tkSides ? p.tkSides(n, r, (l) => p.twaStaves(l, h, { wall, bays: 1, open: [] })) : 0; p.use(...cover), p.at(0, h, 0, () => p.tkPointed(n, r, a > 2 ? 1.05 : 0.8, { style: "rows", tip: "none", eave: 0.14 })), p.at(0, h + (a > 2 ? 1.05 : 0.8), 0, () => p.finial(0)); });
    // the door in its own gable
    p.at(x, 0, z + L[0][2] / 2 + 0.22, -Mt, () => { p.at(0, 0, 0, () => twaNRoom(p, 0.62, 0.98, 1.42, { kind: "stave", hex: wall[1], bays: 1, roof: { cover, tan: 1.35, eave: 0.15, verge: 0.18, skip: -1, beast: 0.8, gilt: a === 4, comb: a > 2 }, open: (l, k) => k === 1 ? [twaND(0, 0.64, 1.3, { arch: "round", deep: 0.12 })] : [] })), p.at(0.31, 0, 0, Mt, () => p.twaPortal(0.64, 1.3, { board: 0.15 })); });
    // the bell hangs in a frame of its own; graves and a wall of field stones
    p.at(1.45, 0, 1.25, () => { p.use("oak", twaTar); for (const s of be) for (const t of be) p.beam([s * 0.34, 0, t * 0.3], [s * 0.22, 1.35, t * 0.2], 0.09); p.sides(0.44, 0.4, (l) => p.box(0, 1.28, 0, l + 0.08, 0.09, 0.09, "fbtu")), p.at(0, 1.36, 0, () => p.twaKeel(0.56, () => 0.25, { cover, tan: 1.15, eave: 0.14, verge: 0.12, cross: 0.1, barge: 0.08, tall: 0.12 })), p.use("gilt", 0x8d7a4a), p.at(0, 0.86, 0, () => p.turn([[0.16, 0], [0.13, 0.08], [0.10, 0.24], [0.04, 0.32]], 9)); });
    p.at(x - 0.1, 0, 1.55, () => p.ground(1.0, 1.0, { hex: 0x76664d })); p.at(-1.55, 0, 1.45, 0.1, () => p.twaRune(0.72)), p.at(-1.02, 0, 1.62, -0.1, () => p.twaRune(0.55)), p.at(0.55, 0, 1.62, 0.1, () => p.twaRune(0.6));
    a > 1 && (p.at(-1.35, 0, 1.88, () => p.twaDry(1.0, 0.3)), p.at(0.9, 0, 1.88, () => p.twaDry(1.7, 0.3)), p.at(1.86, 0, 0.6, Mt, () => p.twaDry(2.3, 0.3)));
    for (const s of be) p.at(x + s * 0.86, 0, z + 1.52, () => { p.use("oak", 0x5b4938), p.beam([0, 0, 0], [0, 1.95, 0], 0.07), p.at(0, 1.9, 0.02, () => p.banner(0.4, 1.15, { tail: "point", wind: 0.7 })); });
    p.height = [3.7, 5.0, 6.0, 6.6][a - 1];
  }
  function twaNCross(p, h) { p.keep(() => { p.use("gilt", 0xb48d3e), p.box(0, 0, 0, 0.04, h, 0.04, "lrfbt"), p.box(0, h * 0.6, 0, h * 0.55, 0.045, 0.04, "lrfbtu"); }); }
  twBook("fjord", { house: twaNHouse, hall: twaNHall, barracks: twaNBarracks, range: twaNRange, stable: twaNStable, abbey: twaNAbbey });
