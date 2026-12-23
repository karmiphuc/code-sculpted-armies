  // ===== Palisade, wall and gate for every realm whose own book has none =====
  // One plan for all (the places of men, ladders, links and the passage are those of docs/ARCHITECTURE.md), and for each realm and age its own stone, foot, parapet and gate head.
  // A style: { fill: the stuff of the body, bands: the face in bands, foot: [stuff, how high, how far out], trim, deck, course: a moulding under the walk, parapet(p, w): outer face at z 0, on the walk,
  //   more(p): on each outer face, y 0 the ground; ring: the stones of the gate arch; leaf: of the doors; head(p, s, t, free): what stands on the pier at the corner s, t; over(p, w, front): over the arch; teeth(p, w): parapet of the gate }
  function twDStyle(realm, a) {
    const n = (l) => l[Math.max(0, Math.min(2, a - 2))], box = (p, x, y, z, w, h, d, s, a1, b1) => p.box(x, y, z, w, h, d, s, a1, b1);
    if (realm === "spain") {
      const fill = n([["mud", twDEarth], ["rubble", 0xbaa57b], ["ashlar", twDGold]]), cap = n([["brick", twDBrick], ["brick", twDBrick], ["ashlar", 0xd3c29a]]);
      return { fill, bands: n([twDTapia, twDToledo, null]), foot: [n([["rubble", 0xa6957a], ["rubble", twDSand], ["ashlar", 0xb9a47a]]), 0.42, 0.1], trim: n([["brick", twDBrick], ["brick", twDBrick], twDCut]), deck: ["cobble", 0xb09f7e], teethBand: a < 4,
        parapet: (p, w) => { p.use(...fill), twDPoints(p, w, { n: Math.max(1, Math.round(w * 2)), t: 0.16, low: 0.2, high: 0.18, gap: 0.2, tip: 0.17, cap }); }, ring: ["brick", twDBrick, 0xd9cfb6], leaf: ["board", 0xe0d8c6, { dye: 0.95 }],
        head: (p, s, t, free) => { if (!free) return; p.use(...(a < 4 ? ["brick", twDBrick] : fill)), p.at(0, -0.55, 0, () => twDSentry(p, 0.2, 1.05, { drop: 0.5, slits: [t > 0 ? s * 0.5 : Math.PI - s * 0.5], points: a < 4, dome: a === 4, cover: ["ashlar", 0xcfbc93], rise: 1.1 })); }, over: (p, w) => { p.at(0, 2.2, 0, () => twDTeeth(p, w - 0.1, 0.13)); } };
    }
    if (realm === "fjord") {
      // Turf and drystone laced with logs; later boulder walls, a breastwork of thick boards, shields between the posts
      const fill = n([["drystone", 0x8b877c], ["rubble", 0x918d83], ["rubble", 0x9a968b]]), wood = n([0x76664f, 0x6d5c47, 0x5d4d3b]);
      const boards = (p, w) => { const m = Math.max(1, Math.round(w * (p.far ? 3 : 6))); for (let i = 0; i < m; i++) { const tall = Math.floor((i + 0.5) / m * w * 2.0001 + 0.0) % 2 === 0; p.use("board", p.pick([wood, twMix(wood, 0x9a8a70, 0.25), twMix(wood, 0x40362a, 0.2)])), p.box(-w / 2 + (i + 0.5) * w / m, -0.1, -0.05, w / m - 0.008, (tall ? 0.52 : 0.31) + 0.03 * p.rnd(), 0.07, "lrfbt"); } p.use("oak", wood), p.box(0, 0.14, -0.1, w, 0.07, 0.06, "fbt"); };
      return { fill, foot: [["rubble", 0x7f7a70], 0.5, 0.14], trim: ["oak", wood], deck: ["board", 0x7d6f5a], log: true, wood, parapet: boards, ring: null, frame: wood, leaf: ["board", 0xd8cfba, { dye: 0.8 }],
        more: (p) => { a === 2 && (p.use("turf", 0x67703f), p.box(0, 0.92, 0.0, 1, 0.09, 0.03, "ft"), p.box(0, 1.5, 0, 1, 0.09, 0.03, "ft")); }, shields: a > 2,
        head: (p, s, t, free) => { p.use("oak", wood), p.box(0, -2.85, 0, 0.24, free ? 3.75 : 2.85, 0.24, "lrfb"); if (free) { p.at(0, 0.88, 0, () => { p.use("shingle", 0x6d5f4e), p.tkPointed(4, 0.17, 0.42, { eave: 0.14, style: "rows", curve: 0, lift: 0, rafters: false, tip: "none", tall: 0.13 }); }); t > 0 && p.at(0, 1.02, 0.1, () => twDDragon(p, 0.5, wood)); } },
        over: (p, w) => { p.use("oak", wood), p.box(0, 2.14, -0.03, w, 0.22, 0.16, "lrfbtu"); if (!p.far) { p.use("oak", twMix(wood, 0xc0a878, 0.35)); for (let i = 0; i < 5; i++) { const x = -w * 0.36 + i * w * 0.18; p.box(x, 2.19, 0.055, w * 0.11, 0.025, 0.012, "ftu"), p.box(x + w * 0.05, 2.19, 0.055, 0.025, 0.11, 0.012, "lrf"); } } } };
    }
    if (realm === "dune") {
      const fill = n([["mud", 0xbb9b70], ["brick", 0xb8946a], ["brick", 0xc0a078]]);
      return { fill, foot: [n([["mud", 0xa98a62], ["brick", 0xa5835c], ["ashlar", 0xb8a27c]]), 0.6, 0.16], trim: fill, deck: ["mud", 0xc0a47c], leaf: ["board", 0x7a5c3c], tile: a > 2 && [0x3e7f86, a > 3 ? 0xc9a24a : 0x2f6a72], ring: ["brick", 0xc7a57c, a > 2 ? 0x3e7f86 : null],
        more: (p) => { if (a > 2) p.keep(() => { p.use("brick", twMix(fill[1], 0x7a5a3c, 0.25)); for (const x of [-0.25, 0.25]) p.box(x, 0.62, 0, 0.05, 1.45, 0.05, "lrf"); p.box(0, 2.02, 0, 1, 0.05, 0.06, "ftu"); }); },
        parapet: (p, w) => { p.use(...fill); const m = Math.max(1, Math.round(w * 2)), k = w / m; p.box(0, 0, -0.08, w, 0.2, 0.16, "fbt"); for (let i = 0; i < m; i++) { const x = -w / 2 + k * (i + 0.5); a === 2 ? (p.box(x, 0.2, -0.08, k * 0.62, 0.15, 0.15, "lrfbt"), p.at(x, 0.35, -0.08, () => p.turn([[k * 0.3, 0], [k * 0.26, 0.09], [k * 0.1, 0.17], [0, 0.18]], 7))) : [0.8, 0.54, 0.26].forEach((q, j) => p.box(x, 0.2 + j * 0.095, -0.08, k * q, 0.095, 0.15, "lrfbt")); } },
        head: (p, s, t, free) => { if (!free) return; p.use(...fill), p.at(0, -2.85, 0, () => p.turn([[0.27, 0], [0.22, 1.4], [0.2, 3.35]], 12, { cap: false })), p.at(0, 0.5, 0, () => { p.turn([[0.2, 0], [0.26, 0.05], [0.26, 0.1], [0.19, 0.1]], 12), p.use(...(a > 2 ? ["glaze", 0x3e7f86] : ["mud", 0xc7aa82])), p.at(0, 0.1, 0, () => p.dome(0.2, 0.26, { plain: true })), p.use("gilt", 0xb98f3c), p.at(0, 0.34, 0, () => p.turn([[0.03, 0], [0.04, 0.05], [0.01, 0.1], [0, 0.2]], 6)); }); },
        over: (p, w) => { a > 2 && p.at(0, 2.14, 0.005, () => p.tkPanel(w - 0.5, 0.24, { pattern: a > 3 ? "star" : "mixed", colours: [0x3e7f86, a > 3 ? 0xc9a24a : 0xd6c8a4], size: 0.08 })); } };
    }
    if (realm === "jade") {
      const fill = n([["mud", 0xa98f6a], ["brick", 0x8d8a82], ["brick", 0x97948b]]), cap = ["brick", 0x86837c];
      return { fill, foot: [n([["drystone", 0x8f8a7e], ["ashlar", 0x9d988b], ["ashlar", 0xa9a496]]), n([0.4, 0.6, 0.7]), 0.12], trim: a === 2 ? ["brick", 0x8d8a82] : ["ashlar", 0xa49f92], deck: ["brick", 0x9a968c], ring: ["ashlar", 0xb0ab9c], leaf: ["lacquer", 0xd9cfbd, { dye: 0.92 }], studs: true,
        parapet: (p, w) => { p.use(...cap); const m = Math.max(1, Math.round(w * 2)), k = w / m; p.box(0, 0, -0.08, w, 0.22, 0.16, "fbt"); for (let i = 0; i < m; i++) { const x = -w / 2 + k * (i + 0.5); p.box(x, 0.22, -0.08, k * 0.66, 0.24, 0.16, "lrfb"), p.keep(() => { p.set({ tone: 1.08 }), p.box(x, 0.46, -0.08, k * 0.72, 0.05, 0.2, "lrfbtu", k * 0.7, 0.06); }); if (!p.far) p.keep(() => { p.use("plaster", 0x171412, { ao: 0.6 }), p.box(x, 0.1, -0.08, 0.055, 0.1, 0.168, "f"); }); } },
        head: (p, s, t, free) => { if (!free) return; const red = ["lacquer", 0x7d3226]; for (const x of be) for (const z of be) p.use(...red), p.box(x * 0.17, 0, z * 0.17, 0.055, 0.98, 0.055, "lrfb"); p.use(...cap), p.box(0, 0, 0, 0.42, 0.26, 0.42, "lrfbt"), p.use(...red), p.at(0, 0.92, 0, () => p.sides(0.42, 0.42, (l) => p.box(0, 0, -0.04, l, 0.07, 0.06, "fbu"))); p.at(0, 0.98, 0, () => { p.use("tile", 0x5f6a5c, { dye: 0.08 }), p.tkPointed(4, 0.21, 0.36, { eave: 0.17, lift: 0.1, style: "rows", tall: 0.1, tip: "ball", rafters: false }); }); },
        over: (p, w) => { p.at(0, 2.42, 0, () => { p.use("tile", 0x5f6a5c, { dye: 0.08 }), p.tkPent(w * 0.86, { out: 0.24, fall: 0.13, style: "rows", tall: 0.11, rafters: false }); }), p.use("ashlar", 0x9d988b), p.box(0, 2.11, 0.0, 0.66, 0.2, 0.05, "lrftu"), p.use("lacquer", 0x2c2a33), p.box(0, 2.14, 0.026, 0.58, 0.14, 0.012, "lrftu"), p.use("gilt", 0xb98f3c); if (!p.far) for (const x of [-0.16, 0, 0.16]) p.box(x, 2.165, 0.034, 0.07, 0.09, 0.006, "f"); } };
    }
    if (realm === "japan") {
      const base = ["drystone", n([0x8a857b, 0x918c82, 0x969187])], white = a === 2 ? ["board", 0x5a4c3e] : ["plaster", 0xdcd6c6];
      const tileCap = (p, w, y) => { p.use("tile", 0x62605a, { dye: 0.08 }), p.at(0, y, -0.08, () => { for (const s of be) p.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => p.quad([-w / 2, 0, 0.17], [w / 2, 0, 0.17], [w / 2, 0.12, 0], [-w / 2, 0.12, 0])); p.box(0, 0.09, 0, w, 0.06, 0.07, "fbtlr"), p.quad([-w / 2, 0, -0.17], [w / 2, 0, -0.17], [w / 2, 0, 0.17], [-w / 2, 0, 0.17]); if (!p.far) { const m = Math.round(w / 0.125); for (let i = 0; i < m; i++) p.beam([-w / 2 + (i + 0.5) * w / m, 0.012, 0.172], [-w / 2 + (i + 0.5) * w / m, 0.118, 0.02], 0.04, 0.03); } }); };
      return { fill: base, curve: true, foot: [base, 1.5, 0.11], upper: [white, 1.62], trim: ["oak", 0x4a3f33], deck: ["soil", 0x9a8d74], ring: null, frame: 0x4a3f33, leaf: ["board", 0x5f4c39], band: a > 2 ? ["board", 0x463c32] : null, tileCap,
        parapet: (p, w) => { p.use(...white), p.box(0, 0, -0.08, w, 0.24, 0.12, "fb"); if (!p.far && a > 2) p.keep(() => { p.use("plaster", 0x191613, { ao: 0.6 }); for (const x of w > 0.7 ? [-0.25, 0.25] : [0]) p.box(x, 0.06, -0.018, x > 0 ? 0.09 : 0.05, x > 0 ? 0.09 : 0.15, 0.004, "f"); }); tileCap(p, w, 0.24); },
        head: (p, s, t, free) => { p.use("oak", 0x4a3f33), p.box(0, -2.85, 0, 0.25, free ? 3.35 : 2.85, 0.25, "lrfb"), p.use("iron", twIron), p.box(0, -2.85, 0, 0.27, 0.16, 0.27, "lrfbt"), p.box(0, -1.6, 0, 0.27, 0.07, 0.27, "lrfbtu"); if (free) p.at(0, 0.5, 0, () => { p.use("tile", 0x62605a, { dye: 0.08 }), p.tkPointed(4, 0.13, 0.26, { eave: 0.13, lift: 0.05, style: "rows", tall: 0.09, tip: "none", rafters: false }); }); },
        over: (p, w) => { p.use("oak", 0x4a3f33), p.box(0, 2.1, -0.02, w + 0.02, 0.2, 0.2, "lrfbtu"), p.at(0, 2.52, 0.0, () => { p.use("tile", 0x62605a, { dye: 0.08 }), p.tkPent(w * 0.92, { out: 0.34, fall: 0.16, style: "rows", tall: 0.12, lift: 0.04, rafters: false }); }); } };
    }
    if (realm === "france") {
      const fill = n([["rubble", 0xb3aa94], ["ashlar", 0xc4baa2], ["ashlar", 0xccc3ac]]), cut = ["ashlar", 0xcdc4ae];
      return { fill, foot: [["ashlar", 0xb0a68f], 0.55, 0.15], trim: cut, deck: ["cobble", 0xa39b8a], arches: a > 2, ring: ["ashlar", 0xd2cab5], leaf: ["board", 0xe2dccb, { dye: 0.9 }],
        parapet: (p, w) => { p.use(...fill); const m = Math.max(1, Math.round(w)), k = w / m; p.box(0, 0, -0.08, w, 0.21, 0.16, "fbt"); for (let i = 0; i < m; i++) { const x = -w / 2 + k * (i + 0.5); p.box(x, 0.21, -0.08, k * 0.6, 0.27, 0.16, "lrfb"), p.keep(() => { p.use(...cut), p.box(x, 0.47, -0.08, k * 0.66, 0.05, 0.21, "lrfbtu"), p.box(x, 0.52, -0.08, k * 0.64, 0.07, 0.17, "lrfb", k * 0.62, 0.02); }); if (!p.far) p.keep(() => { p.use("plaster", 0x141210, { ao: 0.6 }), p.box(x, 0.16, -0.08, 0.04, 0.24, 0.168, "fb"); }); } },
        head: (p, s, t, free) => { p.use(...fill), p.at(0, -2.85, 0, () => p.turn([[0.27, 0], [0.22, 0.45], [0.21, 2.6]], 12, { cap: false })), p.use(...cut), p.at(0, -0.3, 0, () => p.turn([[0.21, 0], [0.27, 0.18], [0.27, 0.3]], 12)); if (free) { p.use(...fill), p.turn([[0.25, 0], [0.25, 0.5]], 12, { cap: false }), p.use("slate", 0x5d636b), p.at(0, 0.5, 0, () => { p.cone(0.25, 0.85, { eave: 0.06, tall: 0.12, flare: 0.05 }), p.use("iron", 0x6b7278), p.at(0, 0.8, 0, () => p.turn([[0.035, 0], [0.012, 0.12], [0.03, 0.17], [0, 0.32]], 6)); }); } },
        over: (p, w) => { p.use(...cut), p.box(0, 2.13, 0.0, 0.42, 0.3, 0.05, "lrftu", 0.38, 0.02); } };
    }
    // Rome: small squared stone between courses of flat brick, tall narrow teeth, a cornice
    const fill = n([["rubble", 0xb0a68e], ["rubble", 0xb8ae95], ["ashlar", 0xcac1ab]]), brick = 0xa8694c;
    return { fill, bands: a < 4 ? [["ashlar", 0xb8ae98, 0.44], ["brick", brick, 0.1], ["rubble", 0xb0a68e, 0.46], ["brick", brick, 0.1], ["rubble", 0xb8ae95, 0.46], ["brick", brick, 0.1], ["rubble", 0xb0a68e, 9]] : [["ashlar", 0xbcb39c, 0.5], ["ashlar", 0xcac1ab, 1.15], ["brick", brick, 0.13], ["ashlar", 0xcac1ab, 9]], foot: [["ashlar", 0xaea58f], 0.34, 0.08], trim: ["ashlar", 0xcfc7b3], deck: ["cobble", 0xa69e8c], cornice: true, ring: a < 4 ? ["brick", brick] : ["ashlar", 0xd6cebb], leaf: ["board", 0xe2dccb, { dye: 0.9 }],
      parapet: (p, w) => { p.use(...fill); const m = Math.max(1, Math.round(w * 1.0)), k = w / m; p.box(0, 0, -0.08, w, 0.2, 0.16, "fbt"); for (let i = 0; i < m; i++) { const x = -w / 2 + k * (i + 0.5); p.box(x, 0.2, -0.08, k * 0.42, 0.36, 0.16, "lrfb"), p.keep(() => { p.use("ashlar", 0xcfc7b3), p.box(x, 0.56, -0.08, k * 0.5, 0.06, 0.22, "lrfbtu"); }); } },
      head: (p, s, t, free) => { p.use(...(a < 4 ? ["brick", brick] : ["ashlar", 0xcac1ab])), p.box(0, -2.85, 0, 0.32, free ? 3.2 : 2.85, 0.3, "lrfb"), p.use("ashlar", 0xcfc7b3), p.box(0, -2.85, 0, 0.38, 0.2, 0.36, "lrfbt"), p.box(0, -0.55, 0, 0.38, 0.1, 0.36, "lrfbtu"); if (free) p.box(0, 0.35, 0, 0.4, 0.08, 0.38, "lrfbtu"), p.at(0, 0.43, 0, () => { p.use("tile", 0xa66a4c, { dye: 0.05 }), p.tkPointed(4, 0.17, 0.17, { eave: 0.07, lift: 0, curve: 0, style: "rows", tall: 0.1, tip: "ball", rafters: false }); }); },
      over: (p, w) => { p.use("ashlar", 0xcfc7b3), p.box(0, 2.18, 0.02, w - 0.5, 0.07, 0.09, "lrftu"), p.box(0, 2.52, 0.02, w - 0.4, 0.09, 0.14, "lrftu"), p.use("ashlar", 0xb8ae98), p.box(0, 2.25, 0.0, w - 0.62, 0.27, 0.03, "lrf"), a > 3 && p.at(0, 2.61, 0.06, () => { p.use("ashlar", 0xcfc7b3), p.at(0, 0, 0, () => p.gable(1.05, 0.24)); }); } };
  }
  // The first gate, of whole logs, where the wall beside it is still a palisade
  function twDStyleRaw(realm) {
    const S = twDStyle(realm, 2); if (realm === "fjord" || realm === "japan" || realm === "dune") return S;
    const wood = { jade: 0x7d6c4e, france: 0x75634b, spain: 0x7a654a, rome: 0x716049 }[realm] || 0x75634b, tan = twMix(wood, 0xc8a878, 0.55), mud = realm === "spain";
    return { fill: mud ? ["mud", twDEarth] : ["board", wood], foot: [["rubble", 0x948b79], 0.4, 0.08], trim: ["oak", wood], deck: ["board", 0x84735c], log: true, ring: null, frame: twMix(wood, 0x2c241c, 0.25), leaf: ["board", 0xe0d8c6, { dye: 0.9 }],
      parapet: (p, w) => { const n = Math.max(1, Math.round(w * 5)); for (let i = 0; i < n; i++) p.at(-w / 2 + (i + 0.5) * w / n, 0, -0.08, () => { const h = 0.26 + 0.08 * p.rnd(); p.use("oak", p.pick([wood, twMix(wood, 0x40342a, 0.2)])), p.piece(), p.turn([[0.095, -0.12], [0.09, h]], 7, { cap: false }), p.use("oak", tan), p.at(0, h, 0, () => p.turn([[0.09, 0], [0, 0.17]], 7)); }); },
      head: (p, s, t, free) => { p.use("oak", twMix(wood, 0x2c241c, 0.2)), p.at(0, -2.85, 0, () => p.turn([[0.16, 0], [0.14, free ? 3.55 : 2.85]], 9)); if (!free) return; p.at(0, 0.68, 0, () => { realm === "jade" ? (p.use("thatch", 0x9a8a62), p.cone(0.14, 0.32, { eave: 0.16, tall: 0.18 })) : (p.use("oak", tan), p.turn([[0.14, 0], [0, 0.26]], 9)); }); },
      over: (p, w) => { p.use("oak", twMix(wood, 0x2c241c, 0.2)), p.box(0, 2.12, -0.03, w, 0.2, 0.17, "lrfbtu"), p.box(0, 2.62, -0.03, w, 0.14, 0.14, "lrfbtu"); } };
  }
  // The head of a beast on a prow or a gable, looking along +z and up, s long
  function twDDragon(p, s = 0.5, hex = 0x5d4d3b) {
    p.keep(() => { p.use("oak", hex); p.loft([[-0.05, -0.32, 0.055, 0.09], [0.12, -0.05, 0.05, 0.085], [0.36, 0.12, 0.045, 0.075], [0.60, 0.16, 0.045, 0.07], [0.76, 0.28, 0.05, 0.075], [0.78, 0.44, 0.04, 0.055], [0.74, 0.58, 0.022, 0.03]].map(([y, z, w, h]) => [y * s, z * s, w * s * 1.6, h * s * 1.6]), 7); if (p.far) return; for (const e of be) p.at(e * 0.05 * s, 0.86 * s, 0.24 * s, 0, () => p.lean(-0.7, 0, () => p.turn([[0.03 * s, 0], [0, 0.24 * s]], 4))); p.use("gilt", 0xb98f3c), p.at(0, 0.78 * s, 0.32 * s, () => be.forEach((e) => p.box(e * 0.085 * s, 0, 0, 0.02 * s, 0.05 * s, 0.05 * s, "lrfbt"))); });
  }
  // One outer face of a wall, w wide, its middle at the pen's place on the line T / 2, y 0 the ground
  function twDWallFace(p, S, w, D) {
    if (S.upper) { p.use(...S.fill), p.grid(1, p.far ? 1 : 4, (u, v, g) => { const y = v * S.upper[1]; g.x = (u - 0.5) * w, g.y = y, g.z = 0.13 * (1 - v) ** 1.8, g.u = g.x, g.v = y; }), p.use(...S.upper[0]), p.at(0, S.upper[1], -0.035, () => p.wall(w, D - S.upper[1] + 0.02)), p.use(...S.fill), p.box(0, S.upper[1] - 0.005, -0.02, w, 0.005, 0.05, "t"); if (S.band) p.use(...S.band), p.box(0, S.upper[1], -0.02, w, 0.36, 0.03, "ft"); if (!p.far) p.use(...S.trim), p.box(0, D - 0.18, -0.01, w, 0.07, 0.05, "ftu"); return; }
    S.bands ? p.tkWall(w, D, { bands: S.bands }) : (p.use(...S.fill), p.wall(w, D, { step: 0.55 }));
    if (S.foot) p.use(...S.foot[0]), p.box(0, 0, 0, w, S.foot[1], S.foot[2] * 2, "f", w, 0.02);
    S.more?.(p, w);
    if (S.log) { p.use(...S.trim); for (const y of [0.78, 1.62]) p.box(0, y, 0.0, w, 0.11, 0.07, "ftu"); if (!p.far) for (const x of w > 0.7 ? [-0.25, 0.25] : [0]) p.at(x, 1.67, 0, () => p.lean(Mt, 0, () => p.turn([[0.05, 0], [0.045, 0.12]], 7))); p.box(0, D - 0.12, 0.02, w, 0.12, 0.1, "ftu"); return; }
    p.use(...S.trim);
    if (S.arches) { p.box(0, D - 0.07, 0.05, w, 0.09, 0.12, "ftu"), p.at(0, D - 0.07, 0, () => p.corbels(w, 0.11, 0.3, { n: Math.round(w * 4) })); }
    else if (S.teethBand) p.at(0, D - 0.2, 0, () => twDTeeth(p, w, 0.15)), p.use(...S.trim), p.box(0, D - 0.05, 0.03, w, 0.06, 0.09, "ftu");
    else if (S.cornice) { p.box(0, D - 0.14, 0.02, w, 0.06, 0.07, "ftu"), p.box(0, D - 0.07, 0.04, w, 0.08, 0.12, "ftu"); if (!p.far) for (let i = 0; i < Math.round(w * 7); i++) p.box(-w / 2 + (i + 0.5) * w / Math.round(w * 7), D - 0.22, 0.02, 0.06, 0.08, 0.06, "lrfu"); }
    else p.box(0, D - 0.06, 0.03, w, 0.08, 0.1, "ftu");
    if (S.tile) p.at(0, D - 0.3, 0.004, () => p.tkPanel(w, 0.16, { colours: S.tile, pattern: "mixed", size: 0.08 }));
  }
  function twDWallAny(p, o) {
    const D = 2.5, T = 0.878, L = o.links, S = twDStyle(o.realm, o.age);
    p.at(0, D, 0, () => p.keep(() => { p.use(...S.deck), p.set({ wear: 0.2 }), p.box(0, -0.05, 0, 1, 0.05, 1, "t"); }));
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], on = L & bit, far = L & bit << 4;
      p.at(0, 0, 0, k * Mt, () => {
        if (on) {
          // the arm toward the neighbour; a tower stands further off. Its side faces belong to the corner posts below
          if (far) { for (const s of be) p.at(s * T / 2, 0, (1.1 + T / 2) / 2, s * Mt, () => { twDWallFace(p, S, 1.1 - T / 2, D), p.at(0, D, 0.03, () => S.parapet(p, 0.6)); }); p.keep(() => { p.use(...S.deck), p.box(0, D - 0.05, 0.8, 0.9, 0.05, 0.6, "t"); }); }
          for (const s of be) { const side = k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8); if (!(L & side)) continue; p.use(...S.fill), p.box(s * (T / 2 + 0.03), 0, T / 2 + 0.03, 0.06, D, 0.06, "lrf"); }
          return;
        }
        p.at(0, 0, T / 2, () => { twDWallFace(p, S, 1, D), p.at(0, D, 0.03, () => S.parapet(p, 1)); });
        if (S.shields && !p.far) p.at(0, D + 0.12, T / 2 + 0.06, () => p.tkShields(1, { r: 0.17, n: 2 }));
        if (o.v && (k === 0 || k === 1 || !(L & 3))) p.at(0, D - 0.24, T / 2 + 0.1, () => o.realm === "japan" || o.realm === "jade" ? p.banner(0.3, 1.15, { tail: "square", wind: 0.4 }) : p.banner(0.44, 1.05, { tail: o.realm === "france" ? "swallow" : o.realm === "rome" ? "square" : "point", wind: 0.4 }));
      });
    }
  }
  function twDGateAny(p, o) {
    // The way goes along z, one tile wide. 256 and 512: another gate stands at +x or -x and the two share one arch
    const a = Math.max(2, o.age), L = o.links, D = 2.85, S = o.age === 1 ? twDStyleRaw(o.realm) : twDStyle(o.realm, a), front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2;
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74;
    for (const s of be) if (!join(s)) {
      p.use(...S.fill), p.box(s * 0.62, 0, mid, 0.24, D - 0.05, deep, "lrfb");
      if (!S.upper && S.foot) p.use(...S.foot[0]), p.box(s * 0.63, 0, mid, 0.27, S.foot[1], deep + 0.06, s > 0 ? "rfb" : "lfb", 0.24, deep);
      if (S.upper) p.use(...S.upper[0]), p.box(s * 0.745, 1.62, mid, 0.012, D - 1.62, deep - 0.1, s > 0 ? "r" : "l");
      for (const t of be) if (!(L & (t > 0 ? 4 : 8))) p.at(s * 0.66, D, t > 0 ? front - 0.02 : 0.02 - back, () => S.head(p, s, t, !(L & (s > 0 ? 16 : 32))));
    }
    const n = p.far ? 5 : 10, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; return r ? [-0.5 + (1 - Math.cos(Mt * f)), 1.575 + 0.5 * Math.sin(Mt * f)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1), w = w0 + w1, cx = (w1 - w0) / 2;
      p.use(...(S.upper ? S.upper[0] : S.fill));
      for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.poly([[A[0], A[1], 0], [B[0], B[1], 0], [B[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [B[0], B[1], -deep / 2 - 0.02], [B[0], B[1], 0], [A[0], A[1], 0]); }
      if (S.ring && !p.far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1), f = (q) => l && r ? [q[0], q[1] + 0.14] : [q[0] * (join(q[0] > 0 ? 1 : -1) ? 1 : 1.24), 1.575 + (q[1] - 1.575) * 1.24]; p.use(S.ring[0], S.ring[2] && i % 2 ? S.ring[2] : S.ring[1]), p.piece(), p.quad([A[0], A[1], 0.03], [B[0], B[1], 0.03], [...f(B), 0.03], [...f(A), 0.03]), p.state.tone = 1; }
      if (S.frame) { p.use("oak", S.frame); if (!p.far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.beam([A[0], A[1] + 0.03, 0.02], [B[0], B[1] + 0.03, 0.02], 0.09, 0.09, false); } }
      p.at(cx, 0, 0, () => S.over(p, w));
      if (!(L & (s > 0 ? 4 : 8))) {
        p.use(...S.trim), S.log || S.upper || p.box(cx, D - 0.08, 0.04, w, 0.09, 0.12, "lrftu");
        p.at(cx, D, 0.08, () => S.parapet(p, w - (l || r ? 0.06 : 0.34)));
        if (!l && !r && o.realm !== "jade" && o.realm !== "japan") p.at(0, 2.42, 0.1, () => o.realm === "rome" ? 0 : p.shield(0.4));
        if (o.realm === "japan" || o.realm === "jade") for (const e of be) join(e * s) || p.at(cx + e * (w / 2 - 0.02), 2.35, 0.2, () => p.banner(0.22, 0.95, { tail: "square" }));
      }
    });
    p.at((X(1) - X(-1)) / 2, D, mid, () => p.keep(() => { p.use(...S.deck), p.box(0, -0.05, 0, X(1) + X(-1), 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.74, D, mid, s * Mt, () => { S.parapet(p, deep - 0.4), o.realm === "japan" || o.realm === "jade" || p.at(0, -0.22, 0.03, () => p.banner(0.5, 1.2, { tail: "swallow" })); });
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use(...S.leaf), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.6, 0.012], [-0.3, 1.6, 0.012], [0, 0, 1.6, 0.6]); if (S.studs) { p.use("gilt", 0xb98f3c); if (!p.far) for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) p.box(-0.21 + i * 0.14, 0.2 + j * 0.2, 0.016, 0.04, 0.04, 0.016, "lrftu"); } else { p.use("iron", twIron); for (const y of [0.3, 1.2]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); } }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { if (k % 2) p.use(...S.fill), p.box(0, 0, 0.9, 0.878, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.44, 0, 0.92, s * Mt, () => S.parapet(p, 0.36)); }); else p.use(...S.fill), p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), B = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= B[0]) return Math.min(A[1], B[1]) + 0.05; } return 2.0; }, east = o.realm === "jade" || o.realm === "japan" || o.realm === "fjord";
      if (east) { q.use("board", o.realm === "jade" ? 0x7d3226 : 0x6a5642); for (let i = 0; i < 6; i++) { const x = -0.415 + i * 0.166; q.box(x, 0.03, 0, 0.155, Math.max(1.55, y(x)) - 0.03, 0.05, "lrfb"); } q.use("iron", 0x45423e); for (const h of [0.35, 1.1, 1.5]) q.box(0, h, 0, 0.99, 0.06, 0.075, "fbtu"); return; }
      q.use("iron", 0x45423e); for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.15; q.box(x, 0.12, 0, 0.045, y(x) - 0.12, 0.05, "lrfb"), q.box(x, 0.0, 0, 0.004, 0.12, 0.004, "lrfb", 0.045, 0.05); }
      q.use("oak", 0x5b4a38); for (let j = 0; j < 7; j++) q.box(0, 0.24 + j * 0.27, 0, 0.99, 0.055, 0.062, "fbtu");
    });
    p.height = 3.8;
  }
  function twDPaleAny(p, o) {
    // The first wall of each people: stakes, logs on a bank, bamboo, mud on a wattle core. The walk is 1.90 high everywhere
    const D = 1.9, L = o.links, r = o.realm, wood = { fjord: 0x75654f, dune: 0x8a7050, jade: 0x9a9258, japan: 0x6b5a46, france: 0x7d6b52, spain: 0x80694c, rome: 0x776650 }[r] || 0x7a664e, tan = twMix(wood, 0xc8a878, 0.55);
    p.at(0, D, 0, () => p.keep(() => { p.use("board", 0x84735c, { wear: 0.15 }), p.box(0, -0.06, 0, 1, 0.06, 1, "tu"); })), p.use("oak", twOak); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.1, D - 0.05, 0.1, "lrfb");
    const row = (w) => {
      const n = Math.max(1, Math.round(w * 5));
      if (r === "dune" || r === "spain") {
        // mud over wattle, with the ends of palm or oak logs through it
        const mud = r === "dune" ? 0xbb9b70 : twDEarth; p.use("mud", mud, { run: 1 }), p.wall(w, D + 0.2, { step: 0.5 }), p.at(0, 0, -0.14, Math.PI, () => p.quad([-w / 2, 1.3, 0], [w / 2, 1.3, 0], [w / 2, D + 0.2, 0], [-w / 2, D + 0.2, 0])), p.use(...(r === "dune" ? ["mud", 0xa98a62] : ["rubble", 0xa6957a])), p.box(0, 0, 0, w, 0.5, 0.26, "f", w, 0.02);
        p.use("mud", twMix(mud, 0xe0c8a0, 0.2)); const m = Math.round(w * 2); if (r === "dune") for (let i = 0; i < Math.max(1, m); i++) p.at(-w / 2 + (i + 0.5) * w / Math.max(1, m), D + 0.16, -0.07, () => p.turn([[0.15, 0], [0.13, 0.12], [0.05, 0.24], [0, 0.26]], 7)); p.box(0, D + 0.19, -0.07, w, 0.03, 0.17, "fbt");
        p.use("oak", wood); if (!p.far) for (const y of [0.8, 1.45]) for (const x of w > 0.7 ? [-0.25, 0.25] : [0]) p.at(x, y, 0, () => p.lean(Mt, 0, () => p.turn([[0.045, 0], [0.04, 0.13]], 7)));
        if (r === "spain") for (let i = 0; i < n; i++) p.use("oak", p.pick([wood, twMix(wood, 0x4a3c2c, 0.2)])), p.at(-w / 2 + (i + 0.5) * w / n, D + 0.1, -0.07, () => { const h = 0.3 + 0.1 * p.rnd(); p.turn([[0.075, 0], [0.07, h], [0, h + 0.16]], 7, { cap: false }); });
        return;
      }
      if (r === "jade") {
        const m = p.far ? n + 1 : Math.round(w * 9); for (let i = 0; i < m; i++) { const x = -w / 2 + (i + 0.5) * w / m, h = D + 0.32 + 0.16 * p.rnd(), q = w / m * 0.5; p.use("lacquer", p.pick([0x8f8a55, 0x9c945c, 0x857d4c]), { vary: 0 }), p.at(x, 0, 0, () => { p.piece(), p.turn(p.far ? [[q, 0], [q, h]] : [[q, 0], [q, h * 0.3], [q * 1.12, h * 0.31], [q, h * 0.33], [q, h * 0.62], [q * 1.12, h * 0.63], [q, h * 0.65], [q * 0.97, h]], 7, { cap: true }); }); }
        p.use("cloth", 0xa8946c, { vary: 0 }); for (const y of [0.55, 1.5]) p.box(0, y, 0.0, w, 0.06, 0.16, "ftu"); p.use("rubble", 0x8f8a7e), p.box(0, 0, 0.05, w, 0.26, 0.16, "ft", w, 0.04); return;
      }
      if (r === "japan") {
        // boards between posts under a narrow roof of bark
        p.use("board", 0x655443), p.wall(w, D + 0.24, { step: 0.5 }), p.at(0, 0, -0.06, Math.PI, () => p.quad([-w / 2, 1.3, 0], [w / 2, 1.3, 0], [w / 2, D + 0.24, 0], [-w / 2, D + 0.24, 0])), p.use("oak", 0x4a3f33); for (const x of w > 0.7 ? [-0.44, 0.06] : [0]) p.box(x, 0, 0.0, 0.1, D + 0.24, 0.1, "lrf"); for (const y of [0.3, 1.1, 1.75]) p.box(0, y, 0.0, w, 0.07, 0.05, "ftu"); p.use("drystone", 0x8a857b), p.box(0, 0, 0.0, w, 0.24, 0.24, "ft", w, 0.12);
        p.use("shingle", 0x6c5b49), p.at(0, D + 0.24, -0.03, () => { for (const s of be) p.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => p.quad([-w / 2, 0, 0.18], [w / 2, 0, 0.18], [w / 2, 0.11, 0], [-w / 2, 0.11, 0])); p.quad([-w / 2, -0.005, -0.18], [w / 2, -0.005, -0.18], [w / 2, -0.005, 0.18], [-w / 2, -0.005, 0.18]), p.use("lacquer", 0x8f8a55), p.box(0, 0.09, 0, w, 0.05, 0.06, "lrfbt"); }); return;
      }
      // stakes: thick and barked in the north, split and pointed elsewhere, on a bank in the Roman way
      for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, h = D + 0.26 + (r === "fjord" ? 0.24 : 0.12) * p.rnd(); p.use("oak", p.pick([wood, twMix(wood, 0x40342a, 0.18), twMix(wood, 0xb0a080, 0.2)])), p.at(x, 0, 0.02 * p.rnd(), p.rnd() * (r === "france" ? 0.24 : 6), () => { p.piece(), r === "france" ? p.box(0, 0, 0, 0.196, h, 0.1, "lrfb") : p.turn([[0.108, 0], [0.10, h]], 8, { cap: false }), p.keep(() => { p.use("oak", tan), p.at(0, h, 0, () => r === "france" ? p.box(0, 0, 0, 0.196, 0.2, 0.1, "lrfb", 0.01, 0.06) : p.turn([[0.10, 0], [0, 0.2]], 8)); }); }); }
      p.use("oak", twOak), p.box(0, 1.5, -0.12, w, 0.09, 0.07, "fbtu"), p.box(0, 0.5, -0.12, w, 0.09, 0.07, "fbtu");
      if (r === "rome") { p.use("turf", 0x747a48), p.box(0, 0, 0.0, w, 0.85, 0.34, "f", w, 0.06), p.use("oak", tan); if (!p.far) for (const x of w > 0.7 ? [-0.3, 0, 0.3] : [0]) p.beam([x, 0.55, 0.05], [x + 0.05, 0.86, 0.26], 0.05); }
      else if (r === "fjord") { p.use("rubble", 0x85816f), p.box(0, 0, 0.05, w, 0.42, 0.2, "ft", w, 0.05), p.use("turf", 0x66703f), p.box(0, 0.42, 0.05, w, 0.02, 0.1, "ft"); }
      else { p.use("turf", 0x66703f), p.box(0, 0, 0.08, w, 0.13, 0.14, "ft", w, 0.0); if (!p.far) p.use("cloth", 0xa8946c, { vary: 0 }), p.beam([-w / 2, 1.56, 0.115], [w / 2, 1.56, 0.115], 0.03, 0.05, false), p.beam([-w / 2, 0.52, 0.125], [w / 2, 0.52, 0.125], 0.03, 0.05, false); }
    };
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k];
      p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) { if (L & bit << 4) p.keep(() => { p.use("board", 0x84735c), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) p.at(s * 0.42, 0, 0.78, s * Mt, () => row(0.6)); }); return; }
        p.at(0, 0, 0.44, () => row(1));
        if (o.v && k < 2) p.at(0, 1.72, 0.58, () => r === "japan" || r === "jade" ? p.banner(0.28, 0.9, { tail: "square" }) : p.shield(0.44, { round: r === "fjord" }));
      });
    }
  }
  twBook("any", { wall: twDWallAny, gate: twDGateAny, palisade: twDPaleAny });
