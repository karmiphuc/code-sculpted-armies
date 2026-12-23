  // ===== The book of Rome: late Rome and Byzantium =====
  // Stone laid in bands with brick, low roofs of pan and cover tiles, walls round a court, columns, round arches of brick, and a dome over the hall. The army's colour is cloth, doors and shutters.
  // Names begin with twaR.
  var twaRTile = [["tile", 0xb88f6c, { dye: 0.03 }], ["tile", 0x957a68, { dye: 0.03 }], ["tile", 0xcdb088, { dye: 0.03 }], ["tile", 0xa8745a, { dye: 0.03 }]], twaRReed = ["thatch", 0xab9b70], twaRTrim = ["ashlar", 0xd2c8b0], twaRRing = ["brick", 0xb0684c, { size: 0.10, hex2: 0xd6c9ab }];
  twRoofOf.rome[1] = ["thatch", 0xab9b70], twRoofOf.rome[2] = ["tile", 0xb88f6c], twRoofOf.rome[3] = ["tile", 0xa98268], twRoofOf.rome[4] = ["tile", 0xb88f6c];
  // Walls by age: clay with a red foot, lime with a red foot, stone and brick in bands, dressed stone and brick in bands
  function twaRBand(a, i = 0) { return a === 1 ? [["mud", [0xc7b08c, 0xbfa57e, 0xcdb894][i % 3], 9]] : a === 2 ? [["plaster", 0xa05f4a, 0.40], ["plaster", [0xe0d4b8, 0xd9bd8f, 0xd8a98c][i % 3], 9]] : a === 3 ? [["rubble", 0xc6bba1, 0.42], ["brick", 0xa9694d, 0.15]] : [["ashlar", 0xd2c8b0, 0.46], ["brick", 0xa5644a, 0.13]]; }
  var twaRD = (x, w, h, o = {}) => ({ x, y: 0, w, h, as: "door", deep: 0.13, dye: 1, ...o }), twaRW = (x, y, w, h, o = {}) => ({ x, y, w, h, as: "window", deep: 0.09, hex: 0x7a6248, glass: 0x64645a, ...o });
  var twaRA = (a, q) => a > 2 ? { ...q, arch: "round", ring: twaRRing } : q;
  // Two or three lights side by side under round arches, parted by slender shafts
  function twaRLights(x, y, n, w, h, o = {}) { return Array.from({ length: n }, (_, i) => twaRW(x + (i - (n - 1) / 2) * (w + 0.09), y, w, h, { arch: "round", mullion: 0, sill: false, ring: false, ...o })); }
  // A room w (x) by d, h high, under a low roof of tiles. roof: { rise, hip, eave, verge, cover, turn } or false; ped: true: the gables are pediments with cornices
  function twaRRoom(p, w, d, h, o = {}) {
    const trim = o.trim !== false; p.sides(w, d, (l, k) => p.tkWall(l, h, { bands: o.bands, open: o.open?.(l, k) || [] })); if (trim) p.sides(w, d, (l) => p.at(0, h - (o.roof === false ? 0.12 : 0.19), 0, () => p.twaCornice(l, 0.12, o.roof === false ? 0.06 : 0.05, { teeth: !!o.teeth })));
    if (o.roof === false) return { y: h, top: 0 }; const c = o.roof || {}, rise = c.rise ?? d * 0.27, last = o.bands[o.bands.length - 1], cover = c.cover || twaRTile[0]; let R;
    p.at(0, h, 0, () => {
      if (cover[0] === "thatch") R = p.thatch(w, d, { rise: rise * 1.25, hex: cover[1], hip: !!c.hip, eave: 0.2, verge: 0.16, thick: 0.13 }), c.hip || p.sides(w, d, (l, k) => { k % 2 && (p.use(last[0], last[1]), p.gable(d, rise * 1.2)); });
      else {
        p.use(...cover), R = p.tkRoof(w, d, { skirt: c.hip ? 1 : 0, style: "pan", rise, eave: c.eave ?? 0.17, verge: c.verge ?? 0.14, curve: 0, lift: 0, timber: false, gable: o.ped ? ["plaster", 0xd9ccb0] : [o.bands[0][0], o.bands[0][1]], pendant: false, bargeHigh: 0.07, ridgeHigh: 0.09, ridgeWide: 0.12, rafters: false });
        if (o.ped && !c.hip) p.sides(w, d, (l, k) => { if (k % 2 && (o.ped === true || o.ped === k)) p.at(0, 0, 0.03, () => p.twaPediment(l + 0.02, rise - 0.03, { out: 0.12, over: 0.17, mark: o.mark, balls: o.balls, teeth: false })); });
      }
    });
    return { y: h, top: rise };
  }
  function twaRHouse(p, o) {
    const a = o.age, v = o.v, tile = twaRTile[(v + a) % 4], B = a > 2 && v === 0 ? [[a === 3 ? "plaster" : "ashlar", a === 3 ? 0xa05f4a : 0xd2c8b0, 0.42], ["plaster", a === 3 ? 0xd8b06c : 0xe4d9c0, 9]] : twaRBand(a, v);
    if (v === 0) {
      if (a === 1) {
        // a farm of clay: one long room, a roof of reed, a pergola and an oven
        let R; p.at(0, 0, -0.5, () => R = twaRRoom(p, 2.5, 1.4, 1.42, { bands: B, trim: false, open: (l, k) => k === 0 ? [twaRD(0.3, 0.62, 1.22), twaRW(-0.62, 0.72, 0.34, 0.32, { shutters: 2 })] : k === 1 ? [twaRW(0, 0.8, 0.3, 0.3)] : [], roof: { cover: twaRReed, rise: 0.62 } }));
        p.at(-0.5, 0, 0.66, () => { p.use("oak", 0x8a7555); for (const x of [-0.65, 0.65]) p.beam([x, 0, 0.32], [x, 1.32, 0.32], 0.07), p.beam([x, 1.32, 0.38], [x, 1.36, -0.45], 0.06); for (const z of [-0.3, 0.0, 0.3]) p.beam([-0.8, 1.38, z], [0.8, 1.38, z], 0.045); for (const [x, z] of [[-0.62, 0.12], [-0.3, 0.02], [-0.02, 0.2], [0.28, 0.04], [0.6, 0.14], [-0.42, -0.22], [0.12, -0.2]]) p.at(x, 1.42, z, p.rnd() * 6, () => p.scale(1.25, 1, 0.9, () => p.twaCrown(0.22, p.pick([0x7a9548, 0x8aa552, 0x6e8a42]), 0.4))); if (!p.far) p.use("lacquer", 0x5b3a5e, { vary: 0 }), [-0.45, 0.05, 0.42].forEach((x) => p.at(x, 1.2, 0.1, () => p.turn([[0.005, 0], [0.035, 0.07], [0.03, 0.13], [0, 0.15]], 6))); });
        p.at(1.0, 0, 0.82, 0.3, () => { p.use("mud", 0xc7a884), p.turn([[0.36, 0], [0.36, 0.2], [0.30, 0.42], [0.16, 0.56], [0, 0.6]], 10), p.use("plaster", 0x1a120d), p.box(0, 0.16, 0.33, 0.2, 0.2, 0.06, "f"); }), p.at(-1.15, 0, 1.05, () => p.twaJars(3)), p.at(0.32, 0, 0.55, () => p.ground(0.9, 0.8, { stuff: "soil", hex: 0x9a8768 })), p.hens([[0.35, 1.2], [-0.25, 1.28]]);
        p.height = 2.35;
      } else {
        // the house round a court
        const W = 2.74, D = 2.6, t = 0.86, h = a === 2 ? 1.36 : 1.42; p.at(0, 0, -0.08, () => {
          const c = p.twaCourt(W, D, t, h, { cover: tile, bands: B, inner: ["plaster", a > 2 ? 0xd8b48c : 0xe0d4b8], open: (l, k) => k === 0 ? [twaRA(a, twaRD(-0.1, 0.66, 1.2, { leaves: 2 })), twaRW(0.72, 0.68, 0.34, 0.34, { shutters: 1 }), twaRW(-0.88, 0.68, 0.34, 0.34, { shutters: 1 })] : k === 1 ? [twaRW(-0.6, 0.72, 0.3, 0.3), twaRW(0.35, 0.72, 0.3, 0.3)] : [], gate: (l, k) => k === 0 ? [] : [], court: (w, d) => { p.ground(w * 0.98, d * 0.98, { hex: 0xb0a48c }), p.use(...twaRTrim), p.box(0, 0, 0, 0.5, 0.07, 0.42, "lrfb"), p.at(0, 0.05, 0, () => p.twaWater(0.42, 0.34)), a > 2 && p.at(-0.34, 0, -0.26, () => p.tkCypress(1.9, 0.16)), p.at(-0.36, 0.1, 0.3, () => p.twaCrown(0.14, 0x8aa35e)); } });
          // an upper room over the corner; in the last age it opens in arches to the wind
          if (a > 2) p.at(W / 2 - 0.62, 0, -D / 2 + 0.6, () => { p.at(0, h, 0, () => twaRRoom(p, 1.16, 1.12, 1.12, { bands: a === 3 ? [["plaster", 0xe0d4b8, 9]] : B, open: (l, k) => k > 1 ? [] : a === 4 ? twaRLights(0, 0.4, 3, 0.24, 0.46) : [twaRW(0, 0.42, 0.34, 0.4, { shutters: 1 })], roof: { hip: true, rise: 0.36, cover: tile } })); p.height = h + 1.6; }); else p.height = c.top + 0.2; p.at(-0.75, c.top - 0.04, -D / 2 + t / 2, () => p.twaPot(0.36));
        });
        if (a > 2) for (const s of be) p.at(-0.1 + s * 0.48, 0, 1.28, () => { p.use(...twaRTrim), p.column(1.25, 0.06, { head: a === 4 ? "leaf" : "plain" }); }); p.at(-0.1, 0, 1.5, () => p.ground(0.9, 0.4, { hex: 0xa89c86 })); p.at(1.0, 0, 1.38, () => p.bench(0.6)), p.at(-1.05, 0, 1.36, () => p.twaJars(2, 0.85));
      }
    } else if (v === 1) {
      // the house of many households: shops below, rooms to let above
      if (a === 1) {
        p.at(-0.15, 0, -0.25, () => { twaRRoom(p, 1.9, 1.7, 2.15, { bands: B, trim: false, open: (l, k) => k === 0 ? [twaRD(-0.42, 0.62, 1.2), twaRW(0.4, 1.42, 0.32, 0.34, { shutters: 1 }), twaRW(-0.42, 1.48, 0.26, 0.28)] : k === 1 ? [twaRW(0.2, 1.4, 0.3, 0.34, { shutters: 2 }), twaRW(-0.3, 0.7, 0.26, 0.28)] : [], roof: { hip: true, cover: twaRReed, rise: 0.6 } }); p.use("oak", 0x8a7555); if (!p.far) for (let i = 0; i < 6; i++) p.box(-0.78 + i * 0.31, 1.27, 0.88, 0.07, 0.07, 0.16, "lrfbtu"); });
        p.at(0.42, 0, 0.66, () => { p.use("board", 0x8a7555), p.at(0, 1.18, 0, () => p.awning(1.0, 0.62, 0.2, { poles: -1.0, dye: 1 })); }), p.at(0.42, 0, 0.98, () => p.table(0.8, 0.34)), p.at(1.2, 0, 0.3, () => p.twaJars(4)), p.at(-1.22, 0, 0.75, () => p.barrel()), p.at(-0.55, 0, 0.95, () => p.ground(0.9, 0.6, { stuff: "soil", hex: 0x9a8768 }));
        p.height = 3.0;
      } else {
        const F = a === 2 ? [1.42, 1.02] : [1.40, 0.95, 0.9], w = 2.3, d = 1.95, face = a > 2 ? [["brick", 0xb07a5c, 9]] : 0; let y = 0; p.at(-0.12, 0, -0.32, () => {
          F.forEach((h, i) => { p.at(0, y, 0, () => { const last = i === F.length - 1, bands = i === 0 || a === 4 && last ? B : a === 2 ? [["plaster", 0xd9bd8f, 9]] : i === 1 ? face : [["plaster", 0xe0d0ae, 9]], n = [-0.74, 0, 0.74];
            twaRRoom(p, w, d, h, { bands, teeth: last && a === 4, roof: last ? { hip: true, rise: 0.46, cover: tile, eave: 0.22 } : false, open: (l, k) => i === 0 ? k === 0 ? [{ x: -0.62, y: a > 2 ? 0 : 0.42, w: 0.78, h: a > 2 ? 1.16 : 0.68, as: "none", deep: 0.3, arch: a > 2 ? "round" : 0, ring: a > 2 ? twaRRing : false }, twaRA(a, twaRD(0.55, 0.62, 1.16))] : k === 1 ? [twaRA(a, twaRW(0.3, 0.5, 0.4, 0.5)), twaRA(a, twaRW(-0.45, 0.5, 0.4, 0.5))] : [] : a === 4 && last ? k < 2 ? [-0.68, 0, 0.68].flatMap((x) => twaRLights(x * (k ? 0.8 : 1), 0.24, 2, 0.21, 0.46)) : [] : k === 0 ? n.map((x, j) => i === 1 && j === 1 ? { ...twaRD(x, 0.46, 0.8, { step: false }), y: 0.05 } : twaRA(a > 2 && last ? 4 : 0, twaRW(x, 0.3, 0.32, 0.42, { shutters: j === 1 ? 0 : 1 }))) : k === 1 ? [-0.52, 0.12, 0.66].map((x, j) => twaRW(x, 0.3, 0.30, 0.42, { shutters: j === 1 ? 1 : 0 })) : [] });
          }); y += h; });
          p.use("plaster", 0x4a3b2c, { ao: 0.6 }), p.box(-0.62, 0.02, d / 2 - 0.32, 0.8, 1.2, 0.03, "f");
          // the shop's counter with sunk jars, its awning, the balcony of the best rooms
          p.at(-0.62, 0, d / 2 + 0.05, () => { p.use(...(a > 2 ? twaRTrim : ["plaster", 0xb8745a])), p.box(-0.06, 0, 0, 0.62, 0.42, 0.24, "lrfbt"); p.use("tile", 0x6b4634); for (const x of [-0.24, 0.08]) p.at(x, 0.422, 0, () => p.turn([[0.075, 0], [0.05, 0.004]], 8)); }), p.at(-0.62, F[0] - 0.16, d / 2 + 0.02, () => p.awning(1.0, 0.55, 0.22, { poles: false, dye: 1 }));
          p.at(0.0, F[0] + 0.02, d / 2, () => p.tkBalcony(a > 2 ? 1.1 : 1.0, 0.36, { under: a === 4 ? "stone" : "beam", railHigh: 0.34, rail: { style: a === 4 ? "stone" : "cross" } })); if (a > 2) p.at(0.0, F[0] + 0.40, d / 2 + 0.40, () => p.banner(0.42, 0.40, { tail: "square", wind: 0.15, bar: false })), p.at(w / 2, F[0] + 0.02, 0.12, Mt, () => p.tkBalcony(0.8, 0.3, { under: "beam", railHigh: 0.32, rail: { style: "cross" } })); p.at(-0.55, y + 0.24, -0.35, () => p.twaPot(0.46));
        });
        p.at(1.2, 0, 0.3, () => p.twaJars(4)), p.at(0.43, 0, 0.98, () => p.ground(0.9, 0.55, { hex: 0xa89c86 })), a > 2 ? p.at(1.24, 0, -0.75, () => p.tkCypress(2.3, 0.2)) : p.at(1.28, 0, -0.55, () => p.crate(0.3)), p.at(-1.24, 0, 1.0, () => p.basket(0.15, 0x9a7f52));
        p.height = y + 0.6;
      }
    } else {
      // the house behind columns
      const h = [1.45, 1.75, 1.95, 2.0][a - 1], w = 2.62, d = 1.35; p.at(0, 0, -0.62, () => {
        twaRRoom(p, w, d, h, { bands: B, trim: a > 1, open: (l, k) => k === 0 ? [twaRA(a, twaRD(0.42, 0.64, 1.18, { step: false })), ...(a > 1 ? [twaRW(-0.4, 0.5, 0.36, 0.44, { shutters: 1 })] : [])] : k === 1 ? [twaRA(a, twaRW(0, 0.75, 0.36, 0.48))] : [], ped: a > 2, roof: { rise: a === 1 ? 0.55 : 0.46, cover: a === 1 ? twaRReed : tile } }); if (a > 1) p.at(-0.85, h + 0.36, -0.12, () => p.twaPot(0.42));
        p.at(0, 0, d / 2, () => a === 1 ? p.twaPortico(w, 0.78, 1.18, { n: 4, wood: 0x8a7050, cover: ["thatch", 0xab9b70], fall: 0.2, style: "thatch" }) : p.twaPortico(w, 0.78, [0, 1.3, 1.34, 1.38][a - 1], { n: a > 2 ? 5 : 4, wood: a === 2 ? 0x7d6345 : 0, cover: tile, fall: 0.28, head: a === 4 ? "leaf" : "plain" }));
        a > 2 && p.at(0, h - 0.40, d / 2 + 0.005, () => { if (!p.far) p.use("glass", 0x565d58), [-0.8, 0, 0.8].forEach((x) => p.box(x, 0.06, 0, 0.26, 0.2, 0.01, "f")); });
      });
      if (a === 4) p.at(0.42, 0, 0.1, -Mt, () => { p.use(...tile), p.at(0.38, 1.5, 0, () => p.tkRoof(0.98, 1.0, { skirt: 0, style: "pan", rise: 0.34, eave: 0.12, verge: 0.05, curve: 0, lift: 0, timber: false, pendant: false, gable: ["plaster", 0xd9ccb0], bargeHigh: 0.05, ridgeHigh: 0.07, ridgeWide: 0.10, rafters: false })), p.at(0.87, 1.5, 0, Mt, () => { p.at(0, 0, 0.03, () => p.twaPediment(1.0, 0.33, { out: 0.10, over: 0.12, teeth: false })), p.use(...twaRTrim), p.box(0, -0.16, -0.04, 1.04, 0.16, 0.18, "lrfbu"); for (const s of be) p.at(s * 0.42, -1.5, -0.04, () => p.column(1.34, 0.08, { head: "leaf" })); }); });
      p.at(-0.85, 0, 1.02, () => p.twaOlive(a > 2 ? 1.9 : 1.6)), p.at(1.05, 0, 1.0, () => p.twaJars(4)), p.at(0.42, 0, 1.02, () => p.ground(0.95, 0.7, { stuff: a > 1 ? "cobble" : "soil", hex: a > 1 ? 0xa89c86 : 0x9a8768 })), p.hens([[0.3, 1.32], [-0.15, 1.25]]);
      if (a > 1) p.at(-0.85, 0, 1.34, () => { p.use(...B[0]), p.box(0, 0, 0, 1.1, 0.3, 0.13, "lrfb"), p.use("tile", 0xa2705a), p.box(0, 0.3, 0, 1.14, 0.06, 0.2, "lrfbt", 1.12, 0.08); });
      p.height = h + 0.62;
    }
  }
  function twaRHall(p, o) {
    // The seat of the governor. Its landmark is the vault over the crossing: a lantern of timber, eight sides under tiles, a drum with windows, at last a dome of lead with the cross.
    const a = o.age, B = twaRBand(a), tile = twaRTile[a === 4 ? 0 : a - 1], h = [1.72, 1.85, 2.0, 2.05][a - 1], zc = -1.05, w = 4.7, d = 2.3, aw = 2.15, cover = a === 1 ? twaRReed : tile;
    p.at(0, 0, 1.35, () => p.ground(4.9, 2.7, { stuff: a > 1 ? "cobble" : "soil", hex: a > 1 ? 0xb0a48c : 0x9a8768 }));
    p.at(0, 0, zc, () => twaRRoom(p, w, d, h, { bands: B, trim: a > 1, teeth: a === 4, open: (l, k) => k === 0 ? [-1.7, 1.7].map((x) => twaRA(a, twaRW(x, a > 1 ? 0.55 : 0.7, 0.42, a > 2 ? 0.7 : 0.45, { shutters: a < 3 ? 1 : 0 }))) : k === 1 ? a > 2 ? [] : [twaRW(0, 0.7, 0.42, 0.46)] : [], ped: a > 1, roof: { rise: 0.62, cover } }));
    // the walk before the side rooms
    if (a > 1) for (const s of be) p.at(s * 1.72, 0, zc + d / 2, () => p.twaPortico(1.24, 0.72, 1.36, { n: 3, cover: tile, fall: 0.27, head: a === 4 ? "leaf" : "plain", wood: a === 2 ? 0x7d6345 : 0 }));
    // the great arm toward the forum, its gable carried by columns
    const H = h + 0.22, z0 = zc, z1 = 0.62, z2 = 1.42; p.at(0, 0, (z0 + z1) / 2, -Mt, () => { p.sides(z1 - z0, aw, (l, k) => k !== 3 && p.tkWall(l, H, { bands: B, open: k === 1 ? [{ x: 0, y: 0, w: 1.0, h: 1.56, as: "door", leaves: 2, dye: 1, deep: 0.18, arch: a > 2 ? "round" : 0, ring: a > 2 ? twaRRing : false, step: false }] : [] })); });
    const rise = 0.6; if (a > 1) p.at(0, 0, z1, () => p.twaPortico(aw, z2 - z1, H, { n: 4, cover: false, r: 0.105, head: a > 2 ? "leaf" : "plain", stuff: a === 4 ? ["ashlar", 0xdcd4c2] : ["ashlar", 0xd2c8b0] })); else { p.use("oak", 0x7d6345); for (const x of [-0.95, -0.35, 0.35, 0.95]) p.box(x, 0, z2 - 0.1, 0.14, H - 0.12, 0.14, "lrfb"); p.box(0, H - 0.14, z2 - 0.1, aw + 0.1, 0.16, 0.16, "lrfbtu"); for (const s of be) p.box(s * 0.95, H - 0.12, (z1 + z2) / 2, 0.12, 0.12, z2 - z1, "lrfbtu"); }
    p.at(0, H, (z0 + z2) / 2, -Mt, () => { const l = z2 - z0; if (a === 1) p.thatch(l, aw, { rise: 0.75, hex: 0xab9b70, hip: false, eave: 0.2, verge: 0.12, thick: 0.13 }), p.at(l / 2, 0, 0, Mt, () => { p.use("board", 0x8a7555), p.gable(aw, 0.72); }); else p.use(...tile), p.tkRoof(l, aw, { skirt: 0, style: "pan", rise, eave: 0.17, verge: 0.06, curve: 0, lift: 0, timber: false, gable: ["plaster", 0xd9ccb0], pendant: false, bargeHigh: 0.06, ridgeHigh: 0.09, ridgeWide: 0.12, rafters: false }), p.at(l / 2, 0, 0, Mt, () => p.at(0, 0, 0.03, () => p.twaPediment(aw + 0.02, rise - 0.02, { out: 0.15, over: 0.17, mark: true, balls: a > 2, field: a === 4 ? ["plaster", 0xe2dccb, { dye: 0.8 }] : ["plaster", 0xd9ccb0] }))); });
    p.at(0, 0, z2 + 0.02, () => { p.use("ashlar", 0xbdb29a, { wear: 0.25 }), p.at(0, 0, 0.36, () => p.steps(aw + 0.5, 2, 0.05, 0.2)); });
    // the crossing
    p.at(0, 0, zc, () => {
      const y0 = h + 0.1; if (a === 1) { p.at(0, y0, 0, () => twaRRoom(p, 1.5, 1.5, 1.35, { bands: [["board", 0x8f7a5a, 9]], trim: false, open: (l) => [-0.4, 0, 0.4].map((x) => ({ x, y: 0.72, w: 0.24, h: 0.42, as: "window", deep: 0.06, hex: 0x6a553c })), roof: { hip: true, rise: 0.62, cover: twaRTile[1] } })), p.at(0, y0 + 1.35 + 0.6, 0, () => p.finial(0)), p.height = y0 + 2.4; return; }
      const q = 2.2, hq = a === 2 ? 0.92 : 1.0; p.at(0, y0, 0, () => { p.sides(q, q, (l) => p.tkWall(l, hq, { bands: B })), p.at(0, hq - 0.1, 0, () => p.sides(q, q, (l) => p.twaCornice(l, 0.12, 0.08, { teeth: a > 2 }))); });
      const y1 = y0 + hq + 0.02; p.use(...tile), p.at(0, y1 + 0.16, 0, () => p.tkSkirt(1.5, 1.5, { out: 0.42, fall: 0.18, style: "pan", lift: 0, curve: 0, seal: false, ridgeHigh: 0.05, ridgeWide: 0.08 }));
      if (a === 2) p.at(0, y1, 0, () => { p.tkBody(8, 0.86, 0.95, (l, k) => [twaRW(0, 0.34, 0.26, 0.44, { arch: "round", sill: false })], { bands: [["plaster", 0xe0d4b8, 9]], cap: [0.12, 0.08], trim: twaRTrim }), p.use(...tile), p.at(0, 0.95, 0, () => p.tkPointed(8, 0.86, 0.62, { style: "pan", lift: 0, curve: 0, eave: 0.14, tip: "none" })), p.at(0, 1.55, 0, () => p.finial(0)); }), p.height = y1 + 2.0;
      else { const n = 12, r = a === 3 ? 0.98 : 1.04, hd = a === 3 ? 0.78 : 0.92; p.at(0, y1, 0, () => p.tkDrum(n, r, hd, { every: 1, bands: a === 3 ? [["brick", 0xa9694d, 9]] : [["ashlar", 0xd2c8b0, 0.3], ["brick", 0xa5644a, 0.1]], stones: [["ashlar", 0xd2c6a8], ["brick", 0xa0583f]], trim: twaRTrim, window: { glass: 0x64645a }, top: () => p.twaDome(r + 0.06, a === 3 ? 0.78 : 0.95, { lead: a === 4, cover: a === 3 ? twaRTile[1] : 0, ribs: 12, cross: 0.55 }) })), p.height = y1 + hd + (a === 3 ? 0.78 : 0.95) + 0.6; }
    });
    // half domes lean against the ends; in the last age four small vaults stand about the great one
    if (a > 2) for (const s of be) p.at(s * w / 2, 0, zc, s * Mt, () => p.twaApse(0.62, h - 0.32, { bands: B, cover: a === 4 ? ["slate", 0x8f928d, { dye: 0.04 }] : tile, plain: a === 4, rise: 0.5 }));
    if (a === 4) for (const s of be) p.at(s * 1.72, h + 0.42, zc + 0.05, () => { p.tkBody(8, 0.36, 0.62, (l, k) => k % 2 || p.far ? [] : [twaRW(0, 0.2, 0.15, 0.3, { arch: "round", sill: false })], { bands: [["ashlar", 0xd2c8b0, 0.3], ["brick", 0xa5644a, 0.1]], cap: [0.1, 0.06], trim: twaRTrim }), p.at(0, 0.62, 0, () => p.twaDome(0.42, 0.36, { cover: twaRTile[0], ribs: 0, cross: 0.26 })); });
    // the forum: standards, an altar or a column of honour, a colonnade on one side
    for (const s of be) p.at(s * 1.42, 0, 1.72, () => p.twaVexillum(2.1 + 0.08 * a, 0.5)); for (const s of be) if (a > 1) p.at(s * 0.78, H - 0.28, z1 + 0.04, () => p.banner(0.3, 1.0, { tail: "point" }));
    if (a > 2) p.at(-2.42, 0, 1.55, Mt, () => { p.use(...twaRTrim), p.arcade(2.3, 1.42, 4, { arch: "round", r: 0.07, t: 0.2, ring: ["brick", 0xb0684c, { size: 0.08, hex2: 0xd6c9ab }], ends: "pier" }), p.use(...tile), p.at(0, 1.42, 0, () => p.tkRoof(2.3, 0.26, { skirt: 0, style: "pan", rise: 0.16, eave: 0.12, verge: 0.06, curve: 0, timber: false, pendant: false, bargeHigh: 0.05, ridgeHigh: 0.06, ridgeWide: 0.09, rafters: false })); });
    p.at(2.12, 0, 1.62, () => { p.use("ashlar", 0xc6bba1), p.box(0, 0, 0, 0.62, 0.12, 0.62, "lrfbt"), p.box(0, 0.12, 0, 0.44, 0.34, 0.44, "lrfb"), p.at(0, 0.44, 0, () => p.sides(0.44, 0.44, (l) => p.twaCornice(l, 0.08, 0.05, { teeth: false }))); if (a === 1) p.at(0, 0.5, 0, () => p.flames(0.22, 0.2)); else { const c = 0.9 + 0.22 * a; p.at(0, 0.5, 0, () => { p.use("ashlar", 0xdcd4c2), p.column(c, 0.12, { head: "leaf" }), p.use("gilt", 0xb08c44), p.at(0, c, 0, () => twaREagle(p, 0.42)); }); } });
    p.at(2.3, 0, 0.55, () => a > 1 ? p.tkCypress(2.4, 0.24) : p.twaJars(4)), a > 1 ? p.at(-1.75, 0, 2.35, () => p.bench(0.8)) : p.at(-2.2, 0, 1.0, () => p.twaOlive(1.9)), p.at(-2.45, 0, 2.5, () => p.stores(3)), p.at(1.55, 0, 2.45, () => p.twaJars(3));
  }
  // An eagle with spread wings, s high
  function twaREagle(p, s) { p.keep(() => { p.scale(s, s, s, () => { p.at(0, 0, 0, () => p.turn([[0.13, 0], [0.2, 0.28], [0.12, 0.62], [0.10, 0.8], [0, 0.92]], 7)), p.box(0, 0.76, 0.13, 0.07, 0.08, 0.16, "lrftu", 0.03); for (const e of be) for (const f of be) p.poly([[e * 0.1, 0.58, 0], [e * 0.45, 0.98, -0.05], [e * 0.72, 1.0, -0.08], [e * 0.66, 0.5, -0.08], [e * 0.4, 0.22, -0.04], [e * 0.1, 0.2, 0]], [0, 0, f]); }); }); }
  twBook("rome", { house: twaRHouse, hall: twaRHall });
