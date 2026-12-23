  // ===== Parts for Castile, for the landmarks, for the walls of every realm and for the Great Works =====
  // Plain functions of the pen: twDPoints(p, 2.4, { n: 4 }). Lengths, sides and the two levels of detail as in docs/ARCHITECTURE.md.
  var twDLime = 0xddd5c1, twDGold = 0xc4ae82, twDSand = 0xb5a078, twDBrick = 0xa5694b, twDEarth = 0xb4906a, twDClay = 0x9c6b4e, twDWood = 0x57452f, twDCut = ["ashlar", 0xcab894];
  // Rammed earth in lifts with courses of brick between them, and stone with brick: bands for p.tkWall
  var twDTapia = [["rubble", 0xa6957a, 0.3], ["mud", twDEarth, 0.62], ["brick", twDBrick, 0.09], ["mud", 0xba9871, 0.62], ["brick", twDBrick, 0.09], ["mud", twDEarth, 0.62], ["brick", twDBrick, 0.09], ["mud", 0xba9871, 9]];
  var twDToledo = [["rubble", twDSand, 0.40], ["brick", twDBrick, 0.09], ["rubble", 0xbba67d, 0.40], ["brick", twDBrick, 0.09]];

  // A roof of short clay tiles, low as in the south. hip: true for four slopes. Walls w (along the ridge) by d
  function twDTile(p, w, d, o = {}) {
    p.use("tile", o.hex || twDClay, { dye: 0.05 });
    return p.tkRoof(w, d, { skirt: o.hip ? 1 : 0, style: "pan", rise: d * (o.hip ? 0.27 : 0.25), eave: 0.19, verge: 0.09, curve: 0, lift: 0, timber: false, gable: o.wall || ["plaster", twDLime], pendant: false, bargeHigh: 0.055, bargeHex: 0x6b5640, ridgeHigh: 0.07, ridgeWide: 0.13, ...o });
  }
  // One slope of the same tiles: a lean-to w wide, its upper edge at y 0 on the wall at z 0
  function twDLean(p, w, out, fall, o = {}) { p.use("tile", o.hex || twDClay, { dye: 0.05 }), p.tkPent(w, { out, fall, style: "pan", curve: 0, ridgeHigh: 0.05, ...o }); }
  // A parapet w long, its outer face at z 0: teeth under little pyramids, as the Moors left them
  function twDPoints(p, w, o = {}) {
    const low = o.low ?? 0.2, high = o.high ?? 0.22, t = o.t ?? 0.18, gap = o.gap ?? 0.22, n = o.n || Math.max(1, Math.round((w + gap) / (0.42 + gap))), k = (w - gap * (n - 1)) / n, tip = o.tip ?? 0.17;
    p.box(0, 0, -t / 2, w, low, t, "lrfbt");
    for (let i = 0; i < n; i++) { const x = -w / 2 + k / 2 + i * (k + gap); lvTooth(p, () => p.box(x, low, -t / 2, k, high, t, "lrfb")), p.keep(() => { o.cap ? p.use(...o.cap) : p.set({ tone: 1.08 }), lvCap(p), p.box(x, low + high, -t / 2, k + 0.045, tip, t + 0.045, p.far ? "lrfb" : "lrfbu", k * 0.12, 0.012); }); }
  }
  // Bricks set on their corners between two plain courses: the saw-tooth band of the Mudejars. w long, h high, face at z 0
  function twDTeeth(p, w, h = 0.13, o = {}) {
    p.keep(() => {
      p.use("brick", o.hex || twDBrick), p.box(0, h * 0.72, 0, w, h * 0.28, 0.09, "lrftu"), p.box(0, 0, 0, w, h * 0.26, 0.07, "lrftu");
      if (p.far) { p.set({ tone: 0.8 }), p.box(0, h * 0.26, 0, w, h * 0.46, 0.03, "f"); return; }
      const n = Math.max(2, Math.round(w / 0.1)); for (let i = 0; i < n; i++) { const a = -w / 2 + w * i / n, b = a + w / n, m = (a + b) / 2, y = h * 0.26, Y = h * 0.72; p.quad([a, y, 0], [m, y, 0.04], [m, Y, 0.04], [a, Y, 0]), p.quad([m, y, 0.04], [b, y, 0], [b, Y, 0], [m, Y, 0.04]); }
    });
  }
  // Rows of small corbels under an eave, w long, their top at y 0, standing out by j
  function twDEave(p, w, j = 0.16, o = {}) {
    p.keep(() => { p.use(o.stuff || "brick", o.hex || twDBrick); const n = Math.round(w / 0.13); p.box(0, -0.05, j / 2, w, 0.05, j, "lrfu"); if (p.far) p.box(0, -0.16, j * 0.3, w, 0.11, j * 0.6, "lrfu"); else { for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * w / n, -0.12, j * 0.42, 0.06, 0.07, j * 0.84, "lrfu"); p.box(0, -0.16, j * 0.2, w, 0.04, j * 0.4, "lrfu"); } });
  }
  // A bell on its yoke, r wide at the lip, hanging from y 0
  function twDBell(p, r = 0.16) {
    p.keep(() => { p.use("oak", 0x4f3c2a), p.box(0, -r * 0.5, 0, r * 2.3, r * 0.55, r * 0.6, "lrfbu"), p.use("gilt", 0x8a7348), p.at(0, -r * 2.4, 0, () => p.turn([[r * 1.02, 0], [r * 0.80, r * 0.35], [r * 0.62, r * 1.0], [r * 0.52, r * 1.55], [r * 0.2, r * 1.95], [0, r * 2.0]], 10, { cap: false, soft: true })), p.use("iron", 0x2c2a28), p.box(0, -r * 2.6, 0, r * 0.2, r * 0.4, r * 0.2, "lrfb"); });
  }
  // Glass or darkness behind forged bars that stand out from the wall: for as: "twDReja"
  twKit.twDReja = function (p, w, h, o = {}) {
    p.window(w, h, { stone: true, sill: false, mullion: 0, glass: 0x33383a, ...o, shutters: 0 });
    p.keep(() => {
      const z = (o.deep || 0.09) + 0.045, W = w + 0.07, H = h + 0.07, n = p.far ? 4 : Math.max(4, Math.round(W / 0.085));
      p.use("iron", 0x505356); p.at(0, -0.035, z, () => { for (let i = 0; i <= n; i++) p.box(-W / 2 + W * i / n, 0, 0, p.far ? 0.022 : 0.017, H, 0.017, "lrf"); if (!p.far) for (const y of [0, 0.34, 0.68, 1]) p.box(0, y * H - 0.009, 0, W + 0.02, 0.018, 0.024, "ftu"), y % 1 || p.box(-W / 2, y * H - 0.009, -0.04, 0.018, 0.018, 0.09, "lt"), y % 1 || p.box(W / 2, y * H - 0.009, -0.04, 0.018, 0.018, 0.09, "rt"); });
    });
  };
  // A small round window: dark leaded glass behind three crossed bars of stone and a ring: for as: "twDOculus" with arch: "disc"
  twKit.twDOculus = function (p, w, h) {
    p.use("glass", 0x33383a, { glow: 0.3 }), twPane(p, w, h, "disc", 0.01), p.use("ashlar", 0xcbbd9a);
    p.at(0, h / 2, 0, () => { for (let i = 0; i < 3; i++) p.lean(0, i / 3 * Math.PI, () => p.box(0, -h / 2, 0.05, 0.034, h, 0.045, "lrf")); p.at(0, 0, 0.03, () => p.lean(Mt, 0, () => p.turn([[0.085, 0], [0.08, 0.055], [0.045, 0.055], [0.04, 0]], p.far ? 6 : 10, { cap: false }))); });
    return p;
  };
  // A white chimney with a small roof of two tiles
  function twDChim(p, h, w = 0.34) {
    p.keep(() => { p.use("plaster", 0xd9d0bb), p.box(0, 0, 0, w, h - 0.14, w * 0.85, "lrfb"), p.use("brick", twDBrick), p.box(0, h - 0.16, 0, w + 0.07, 0.04, w * 0.85 + 0.07, "lrfbtu"), p.use("plaster", 0x1c1814, { soot: 0.7, ao: 0.5 }), p.box(0, h - 0.12, 0, w * 0.7, 0.12, w * 0.6, "lrfb"), p.use("tile", 0x8d5f47); for (const s of be) p.quad(...(s > 0 ? [[-w * 0.62, h, w * 0.56], [w * 0.62, h, w * 0.56], [w * 0.62, h + 0.13, 0], [-w * 0.62, h + 0.13, 0]] : [[w * 0.62, h, -w * 0.56], [-w * 0.62, h, -w * 0.56], [-w * 0.62, h + 0.13, 0], [w * 0.62, h + 0.13, 0]])), p.poly([[s * w * 0.62, h, -w * 0.56], [s * w * 0.62, h, w * 0.56], [s * w * 0.62, h + 0.13, 0]], [s, 0, 0]); });
    p.smoke(0, h + 0.2, 0);
  }
  // A big jar for oil or water, h high
  function twDJar(p, h = 0.5, hex = 0xa8704c) { p.keep(() => { p.use("lacquer", hex, { vary: 0, wear: 0.3 }), p.turn([[h * 0.16, 0], [h * 0.30, h * 0.25], [h * 0.36, h * 0.52], [h * 0.28, h * 0.80], [h * 0.14, h * 0.90], [h * 0.19, h], [h * 0.12, h], [h * 0.10, h * 0.9]], p.far ? 7 : 12, { cap: false, soft: true }); }); }
  // A pot with a red flower
  function twDPot(p, s = 0.13) { p.keep(() => { p.use("lacquer", 0xa5633f), p.turn([[s * 0.5, 0], [s * 0.72, s * 0.9], [s * 0.6, s * 0.9]], 7, { cap: false }), p.at(0, s * 1.35, 0, () => p.bush(s * 0.85, 0x5f7f3e)); if (!p.far) p.use("cloth", 0xb03a2c, { vary: 0 }), [0, 2.1, 4.2].forEach((a) => p.box(Math.sin(a) * s * 0.55, s * 1.75, Math.cos(a) * s * 0.55, 0.035, 0.035, 0.035, "lrfbt")); }); }
  // A round basin with a jet stone in the middle
  // An arcade that saves, from afar, what nobody sees there: its back and the plain rings round its arches
  function twDArc(p, w, h, n, o = {}) { return p.arcade(w, h, n, p.far ? { ...o, back: false, ring: o.ring || false } : o); }
  function twDFount(p, r = 0.42) { p.keep(() => { p.use("ashlar", 0xc3b795), p.tkBody(8, r, 0.24, () => []), p.use("ashlar", 0xb8ab8a), p.tkRing(8, r, 0.2, 0.07, 0.04), p.use("glaze", 0x3f5450), p.at(0, 0.262, 0, () => p.turn([[r * 0.98, 0], [0, 0.0005]], 8)), p.use("ashlar", 0xcfc3a4), p.turn([[0.09, 0.2], [0.05, 0.3], [0.05, 0.46], [0.17, 0.53], [0.18, 0.56], [0.04, 0.56], [0.03, 0.66], [0, 0.68]], 9, { cap: false }); }); }
  // An olive tree: grey green, wide, on a short thick trunk
  function twDOlive(p, h = 1.5, o = {}) { p.at(0, 0, 0, () => p.scale(1.12, 0.92, 1.12, () => p.tkFig(h, { bare: true, hex: 0x7c8866, ...o }))); }
  // A wall w long and h high pierced by n arches with bells in them, a stepped or curved head and a ball on top: the bell gable. Its middle at z 0
  function twDEspa(p, w, h, o = {}) {
    const t = o.t || 0.26, wall = { ...p.state }, trim = o.trim || twDCut, n = o.n ?? 2, bw = (w - 0.2) / n * 0.66, bh = h * 0.62, top = o.top ?? 1, y0 = h * 0.16;
    const open = Array.from({ length: n }, (_, i) => ({ x: -w / 2 + 0.1 + (w - 0.2) * (i + 0.5) / n, y: y0, w: bw, h: bh, arch: o.arch || "round", as: "none", deep: t / 2 }));
    for (const s of be) p.at(0, 0, s * t / 2, s > 0 ? 0 : Math.PI, () => { Object.assign(p.state, wall), p.wall(w, h, { open }); });
    for (const s of be) p.box(s * w / 2 - s * 0.0005, 0, 0, 0.001, h, t, s > 0 ? "r" : "l");
    p.use(...trim), p.box(0, h, 0, w + 0.12, 0.09, t + 0.12, "lrfbtu"), p.box(0, y0 - 0.07, 0, w + 0.06, 0.06, t + 0.08, "lrfbtu");
    for (const q of open) p.at(q.x, y0 + bh * 0.96, 0, () => twDBell(p, Math.min(0.17, bw * 0.4)));
    if (top) p.at(0, h + 0.09, 0, () => {
      const W = w * 0.5, H = o.crown ?? W * 0.95, oc = top > 1 ? [{ x: 0, y: 0.05, w: W * 0.45, h: H * 0.62, arch: "round", as: "none", deep: t / 2 }] : [];
      for (const s of be) p.at(0, 0, s * t / 2, s > 0 ? 0 : Math.PI, () => { Object.assign(p.state, wall); oc.length ? p.wall(W, H * 0.8, { open: oc }) : p.wall(W, H * 0.8); p.at(0, H * 0.8, 0, () => p.gable(W, W * 0.34)); for (const e of be) p.poly([[e * W / 2, 0, 0], [e * w * 0.47, 0, 0], [e * W * 0.68, H * 0.18, 0], [e * W / 2, H * 0.55, 0]].slice(0, 4), [0, 0, 1]); });
      for (const e of be) p.box(e * W / 2, 0, 0, 0.001, H * 0.8, t, e > 0 ? "r" : "l");
      if (oc.length) p.at(0, H * 0.62, 0, () => twDBell(p, W * 0.17));
      p.use("tile", twDClay); for (const e of be) p.quad(...(e > 0 ? [[W * 0.58, H * 0.76, t * 0.62], [W * 0.58, H * 0.76, -t * 0.62], [0, H * 0.8 + W * 0.4, -t * 0.62], [0, H * 0.8 + W * 0.4, t * 0.62]] : [[-W * 0.58, H * 0.76, -t * 0.62], [-W * 0.58, H * 0.76, t * 0.62], [0, H * 0.8 + W * 0.4, t * 0.62], [0, H * 0.8 + W * 0.4, -t * 0.62]])), p.quad(...(e > 0 ? [[-w * 0.5, 0.0, t * 0.6], [-w * 0.5, 0, -t * 0.6], [-W * 0.66, H * 0.21, -t * 0.6], [-W * 0.66, H * 0.21, t * 0.6]].reverse() : [[w * 0.5, 0.0, t * 0.6], [w * 0.5, 0, -t * 0.6], [W * 0.66, H * 0.21, -t * 0.6], [W * 0.66, H * 0.21, t * 0.6]]));
      p.use(...trim); for (const e of be) p.at(e * w * 0.44, 0, 0, () => p.turn([[0.07, 0], [0.05, 0.06], [0.08, 0.13], [0.06, 0.2], [0, 0.26]], 7));
      p.at(0, H * 0.8 + W * 0.36, 0, () => { p.turn([[0.06, 0], [0.04, 0.05], [0.07, 0.12], [0, 0.18]], 7), p.use("iron", 0x3a3a3a), o.cross !== false && (p.box(0, 0.15, 0, 0.03, 0.42, 0.03, "lrfb"), p.box(0, 0.38, 0, 0.22, 0.03, 0.03, "lrfbtu")); });
    });
    Object.assign(p.state, wall);
  }
  // A small round or eight-sided sentry house that grows out of a corner on rings of stone. r wide, its floor at y 0, h high to the eaves
  function twDSentry(p, r, h, o = {}) {
    p.keep(() => {
      const n = p.far ? 8 : 12, wall = { ...p.state }, trim = o.trim || twDCut;
      p.use(...trim), p.at(0, -(o.drop ?? 0.55), 0, () => { const d = o.drop ?? 0.55; p.turn([[0.03, 0], [r * 0.42, d * 0.24], [r * 0.46, d * 0.36], [r * 0.72, d * 0.5], [r * 0.76, d * 0.64], [r * 1.0, d * 0.8], [r * 1.05, d * 0.98], [r, d]], n, { cap: false }); });
      Object.assign(p.state, wall), p.turn([[r, 0], [r, h]], n, { cap: false });
      p.use("plaster", 0x14110e, { ao: 0.6 }); for (const a of o.slits || [0]) p.at(0, h * 0.42, 0, a, () => p.box(0, 0, r - 0.01, 0.055, h * 0.32, 0.02, "f"));
      p.use(...trim), p.at(0, h, 0, () => p.turn([[r, 0], [r * 1.16, 0.05], [r * 1.16, 0.1], [r * 0.9, 0.1]], n, { cap: false }));
      if (o.points) { Object.assign(p.state, wall), p.at(0, h + 0.1, 0, () => { p.turn([[r * 1.1, 0], [r * 1.1, 0.06]], n); for (let i = 0; i < 6; i++) p.at(0, 0.06, 0, (i + 0.5) / 6 * di, () => { p.box(0, 0, r * 0.94, r * 0.62, 0.15, 0.09, "lrfb"), p.box(0, 0.15, r * 0.94, r * 0.66, 0.12, 0.11, "lrfb", 0.02, 0.01); }); }); return; }
      p.at(0, h + 0.09, 0, () => { p.use(...(o.cover || ["tile", twDClay])), o.dome ? p.dome(r * 1.02, r * (o.rise || 1.1), { plain: true }) : p.cone(r * 1.05, r * (o.rise || 1.5), { eave: 0.05, flare: 0, tall: 0.13 }), p.use(...trim), p.at(0, r * (o.rise || (o.dome ? 1.1 : 1.5)) - 0.03, 0, () => p.turn([[0.05, 0], [0.035, 0.05], [0.065, 0.11], [0, 0.17]], 7)); });
    });
  }
  // A square brick tower of the Mudejars from y 0: w wide, levels [{ h, open: (side) => [...], blind: n, cross, tiles: [hex, hex], teeth }]. Returns its height
  function twDBrickTower(p, w, levels, o = {}) {
    const st = o.stuff || ["brick", twDBrick]; let y = 0, W = w;
    for (const L of levels) {
      W = L.w || W;
      p.at(0, y, 0, () => {
        const s0 = L.stuff || st;
        p.sides(W, W, (l, k) => {
          p.use(...s0), (L.bands ? p.tkWall(l, L.h, { open: L.open?.(k, l) || [], bands: L.bands }) : p.wall(l, L.h, { open: L.open?.(k, l) || [] }));
          if (p.far && k > 1) return;
          if (L.blind) p.use("brick", twMix(s0[1], 0xd8b89a, 0.25)), p.at(0, L.blindAt ?? 0.1, 0, () => p.tkBlind(l * 0.9, L.blindHigh || L.h * 0.62, L.blind, { cross: L.cross, t: 0.05, out: 0.035, arch: L.arch || "round", back: L.back }));
          if (L.tiles) p.at(0, L.h - 0.30, 0, () => p.tkPanel(l * 0.9, 0.13, { colours: L.tiles, pattern: "mixed", size: 0.065 }));
          if (L.teeth !== false) p.at(0, L.h - 0.13, 0, () => twDTeeth(p, l + 0.02, 0.13));
        });
      });
      y += L.h;
    }
    return y;
  }
  // A string of washing, peppers or lamps is not worth a word; a rug over a rail is: w wide, hanging h down before the rail at z 0
  function twDRug(p, w, h, o = {}) { p.keep(() => { p.use("cloth", 0xe2dccd, { dye: o.dye ?? 1, vary: 0 }), p.grid(p.far ? 1 : 3, p.far ? 1 : 4, (u, v, g) => { p.state.wave = 0.15 * v, g.x = (u - 0.5) * w, g.y = 0.02 - v * h, g.z = 0.035 + 0.012 * Math.sin(u * 8), g.u = u * w, g.v = v * h; }, { flip: true }), p.state.wave = 0; if (!p.far) p.use("cloth", 0xe6dcc0, { vary: 0 }), p.quad([-w / 2, 0.06 - h, 0.052], [w / 2, 0.06 - h, 0.052], [w / 2, 0.12 - h, 0.052], [-w / 2, 0.12 - h, 0.052]); }); }
  // A column of the south with its arch wall: see p.arcade. This one takes the colours of Castile
  function twDArches(p, w, h, n, o = {}) { p.use(...(o.wall || ["plaster", twDLime])), twDArc(p, w, h, n, { t: 0.2, r: 0.065, arch: "round", post: ["ashlar", 0xcfc3a4], ring: ["brick", twDBrick, { size: 0.09 }], ...o }); }
  // Dark hollow of w by h and d deep that opens towards +z: the inside of a shed or a gallery, so that no daylight is seen through it
  function twDCave(p, w, h, d, o = {}) { p.keep(() => { p.use(...(o.stuff || ["plaster", 0x8f8370])), p.set({ ao: o.ao ?? 0.45 }), p.quad([-w / 2, 0, -d], [w / 2, 0, -d], [w / 2, h, -d], [-w / 2, h, -d]), p.quad([-w / 2, 0, 0], [-w / 2, 0, -d], [-w / 2, h, -d], [-w / 2, h, 0]), p.quad([w / 2, 0, -d], [w / 2, 0, 0], [w / 2, h, 0], [w / 2, h, -d]), p.use(...(o.floor || ["cobble", 0x8b8069])), p.set({ ao: 0.6 }), p.quad([-w / 2, 0.012, 0], [w / 2, 0.012, 0], [w / 2, 0.012, -d], [-w / 2, 0.012, -d]); o.lid !== false && (p.use("board", 0x5b4a39, { ao: 0.6 }), p.quad([-w / 2, h, -d], [w / 2, h, -d], [w / 2, h, 0], [-w / 2, h, 0])); }); }
  // A wall face laid in bands (or in the stuff in hand) with openings; a ring on an opening is laid as a raised frame of stones. arch names of p.tkWall
  function twDFace(p, w, h, o = {}) {
    const S = { ...p.state }; p.tkWall(w, h, o);
    for (const q of o.open || []) if (q.ring) p.keep(() => { p.use(...q.ring), p.at(q.x, q.y, 0, () => p.tkFrame(q.w, q.h, { arch: q.arch || "flat", t: q.ring[2]?.size || 0.1, out: q.ring[2]?.out || 0.03, stones: q.ring[2]?.hex2 ? [[q.ring[0], q.ring[1]], [q.ring[2].stuff2 || q.ring[0], q.ring[2].hex2]] : void 0, legs: q.ring[2]?.legs })); });
    Object.assign(p.state, S);
  }
  // A coping of tiles on a garden wall: w long, over a wall t thick with its middle at z 0, its foot at y 0
  function twDCoping(p, w, t = 0.16, o = {}) {
    p.keep(() => { const d = t / 2 + 0.06, r = o.rise || 0.11; p.use("tile", o.hex || twDClay, { dye: 0.05 }); for (const s of be) p.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => p.far || s < 0 ? p.quad([-w / 2, 0, d], [w / 2, 0, d], [w / 2, r, 0], [-w / 2, r, 0]) : p.at(0, 0, d, () => p.tkTiles(w, d, r, { style: "pan", tall: 0.16 }))); if (!p.far) p.beam([-w / 2, r, 0], [w / 2, r, 0], 0.07, 0.05); for (const s of be) p.poly([[s * w / 2, 0, -d], [s * w / 2, 0, d], [s * w / 2, r, 0]], [s, 0, 0]); });
  }
  // A cloth with the army's colour hung from a rail or a sill, as on a feast day: w wide, h long, its top at y 0 on a wall at z 0; the arms of the realm in the middle when it is wide enough
  function twDHanging(p, w, h, o = {}) { p.banner(w, h, { tail: "square", bar: true, wind: 0.2, ...o }); }
