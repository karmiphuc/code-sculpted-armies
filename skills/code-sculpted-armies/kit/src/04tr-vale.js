  // ===== The Vale builds =====
  // English and Burgundian. First wattle, oak and thatch; then framed houses on stone feet; then stone below and jettied oak above, under tile and stone slate;
  // then dressed stone, close studding, tall chimneys and lead. The clock on the hall, the windmill and the round towers are the owner's own.
  var tvStone = 0xb9ad95, tvRubble = 0xa69c87, tvLime = 0xdccfb0, tvOchre = 0xc9ae7c, tvRose = 0xc99a7c, tvStraw = 0xa39269, tvBrick = 0xa0634a, tvGrey = 0x8b8172, tvGold = 0xc5b594, tvTrim = 0xcdc1a7;
  // Sheets of lead over boards: grey, dull, streaked by rain
  twStuff.lead = { id: twStuffs.length, layer: 14, freq: 1 / 1.7, bump: 0.5, tone: 0.8, rough: 0.66, moss: 0.10, streak: 0.7, joint: -0.10 }, twStuffs.push("lead");
  // Rows of openings along a wall
  var tvWin = (x, y, w, h, o = {}) => ({ x, y, w, h, as: "window", deep: 0.09, ...o }), tvDoor = (x, w, h, o = {}) => ({ x, y: 0, w, h, as: "door", deep: 0.12, ...o });
  // What lies on the roofs of the Vale. Each house has what its owner could pay: stone slate from the quarry, plain clay tile, oak shingle; dark slate and lead come from far and cover the hall and the church.
  // A ridge is of the roof's own stuff: clay caps on tile, sawn stone on slate.
  var tvClay = (hex, cap) => ({ cover: ["slate", hex, { dye: 0.02, vary: 0.10 }], tall: 0.13, thick: 0.011, ridgeStuff: "tile", ridgeHex: cap, ridgeDye: 0, ridgeSize: 0.056 });
  var tvCovers = {
    stone: { cover: ["slate", 0x958870, { dye: 0.02, vary: 0.10 }], tall: 0.17, thick: 0.016 }, grey: { cover: ["slate", 0x857e70, { dye: 0.03, vary: 0.08 }], tall: 0.15, thick: 0.013 },
    red: tvClay(0x9f6247, 0xa05a40), brown: tvClay(0x8f6448, 0x955a3f), old: tvClay(0x9b6f50, 0x97603f),
    dark: { cover: ["slate", 0x777068, { dye: 0.05, vary: 0.06 }], tall: 0.15, thick: 0.013 }, wood: { cover: ["shingle", 0x877763, { dye: 0.05 }], tall: 0.17 }, silver: { cover: ["shingle", 0x7f776a, { dye: 0.04 }], tall: 0.16 },
  };
  // The hall alone carries the army's colour on its ridge: a line of glazed tiles
  var tvRidge = { ridgeStuff: "glaze", ridgeHex: 0xd6cfbe, ridgeDye: 0.85, ridgeSize: 0.05 };
  // ----- Parts of the Vale's masons and plumbers -----
  Object.assign(twKit, {
    // A pointed roof of lead: n sides, r to a side, h high, a roll over every joint. prof: [[share of r, share of h], ...]
    tvSpire(p, n, r, h, o = {}) {
      p.keep(() => {
        const t = Math.tan(Math.PI / n), P = o.prof || [[1.12, -0.03], [0.90, 0.045], [0.72, 0.15], [0.46, 0.45], [0.20, 0.78], [0.03, 1]];
        p.use("lead", o.hex || 0x9b9d98, { vary: 0.10 });
        for (let i = 0; i < n; i++) p.at(0, 0, 0, i / n * di, () => { for (let k = 0; k + 1 < P.length; k++) { const a = P[k][0] * r, b = P[k + 1][0] * r, y = P[k][1] * h, Y = P[k + 1][1] * h; p.piece(), p.quad([-a * t, y, a], [a * t, y, a], [b * t, Y, b], [-b * t, Y, b], [i * 0.7 - a * t, y, i * 0.7 + a * t, Y]), p.state.tone = 1, p.far || p.beam([a * t, y, a], [b * t, Y, b], 0.032, 0.032, false), !p.far && k && k + 2 < P.length && p.beam([-a * t, y + 0.004, a + 0.004], [a * t, y + 0.004, a + 0.004], 0.016, 0.016, false); } });
      });
      return p;
    },
    // A slim turret on a corner, r wide, from y0 up to y1, under a small cap of lead shaped like a bell
    tvTurret(p, r, y0, y1, o = {}) {
      p.keep(() => {
        const n = p.far ? 6 : 8, S = o.stuff || ["ashlar", tvGold], T = o.trim || ["ashlar", tvTrim], cap = o.cap ?? r * 3.2, q = { exact: true, from: Math.PI / 8 };
        p.use(...T), o.foot !== false && p.turn([[r * 0.2, y0 - r * 2.4], [r * 0.72, y0 - r * 1.1], [r * 1.12, y0 - r * 0.3], [r * 1.12, y0]], n, { ...q, cap: true });
        p.use(...S), p.turn([[r, y0], [r, y1]], n, { ...q, cap: false }), p.use(...T);
        for (const y of p.far ? [] : o.strings || []) p.at(0, y, 0, () => p.turn([[r, 0], [r * 1.18, 0.02], [r * 1.16, 0.06], [r, 0.09]], n, { ...q, cap: false }));
        p.turn(p.far ? [[r, y1 - 0.06], [r * 1.26, y1 + 0.02]] : [[r, y1 - 0.08], [r * 1.26, y1 - 0.01], [r * 1.26, y1 + 0.04]], n, q);
        p.use("lead", o.lead || 0x9b9d98), p.at(0, y1 + 0.04, 0, () => p.turn(p.far ? [[r * 1.12, 0], [r * 0.80, cap * 0.32], [r * 0.22, cap * 0.64], [r * 0.08, cap * 1.2]] : [[r * 1.12, 0], [r * 1.02, cap * 0.14], [r * 0.80, cap * 0.32], [r * 0.40, cap * 0.50], [r * 0.18, cap * 0.68], [r * 0.10, cap]], n, { ...q, cap: false, soft: true }));
        p.far || p.use("gilt", 0xc99a42), p.far || p.at(0, y1 + 0.02 + cap, 0, () => p.turn([[0.012, 0], [0.036, 0.03], [0.034, 0.055], [0.010, 0.08], [0, 0.20]], 6, { cap: false }));
      });
      return p;
    },
    // Boards that slope in a belfry window and let the sound of the bells out
    tvLouvre(p, w, h, o = {}) {
      p.dark(w, h, o), p.use("oak", 0x7a6a55); const a = twArch(w, h, o.arch, 2), n = p.far ? 3 : 6;
      for (let i = 0; i < n; i++) { const y = h * (i + 0.15) / n, k = y > a.y ? Math.max(0.15, 1 - ((y - a.y) / (h - a.y + 0.01)) ** 1.6) : 1; p.quad([-w / 2 * k, y, 0.07], [w / 2 * k, y, 0.07], [w / 2 * k, y + h / n * 0.62, 0.02], [-w / 2 * k, y + h / n * 0.62, 0.02]); }
    },
    // The dial in a square frame of dressed stone with a drip mould over it; the pen stands at its middle
    tvClock(p, r, o = {}) {
      const R = r * 1.31;
      p.keep(() => {
        p.use(...(o.trim || ["ashlar", tvTrim])), p.box(0, -R - 0.07, 0.03, R * 2 + 0.18, 0.08, 0.13, "lrftu"), p.box(0, R, 0.03, R * 2 + 0.22, 0.05, 0.12, "lrftu"), p.box(0, R + 0.05, 0.05, R * 2 + 0.28, 0.05, 0.19, "lrftu", R * 2 + 0.2, 0.12);
        for (const s of be) p.box(s * (R + 0.025), -R, 0.02, 0.07, R * 2, 0.08, "lrf");
        if (!p.far) { p.use("gilt", 0xc99a42); for (const s of be) for (const t of be) p.at(s * R * 0.84, t * R * 0.84, 0.012, () => p.lean(0, Math.PI / 4, () => p.box(0, -0.03, 0, 0.06, 0.06, 0.016, "lrftu"))); }
        p.clock(r);
      });
    },
    // A bay window that hangs on the wall: w wide, h high, out deep, on a moulded foot, under a small roof of lead. The pen stands at its floor.
    tvOriel(p, w, h, out, o = {}) {
      p.keep(() => {
        const f = w * 0.58, sx = (w - f) / 2, len = Math.hypot(sx, out), S = o.stuff || ["ashlar", tvGold], T = o.trim || ["ashlar", tvTrim], P = [[-w / 2, 0], [-f / 2, out], [f / 2, out], [w / 2, 0]];
        const ring = (L) => { for (let k = 0; k + 1 < L.length; k++) { const [a, y] = L[k], [b, Y] = L[k + 1]; for (let i = 0; i < 3; i++) p.quad([P[i][0] * a, y, P[i][1] * a], [P[i + 1][0] * a, y, P[i + 1][1] * a], [P[i + 1][0] * b, Y, P[i + 1][1] * b], [P[i][0] * b, Y, P[i][1] * b]); } };
        const pane = (l) => [tvWin(0, h * 0.24, l - 0.13, h * 0.64, { stone: true, sill: false, deep: 0.05, transom: 0.62, mullion: l > 0.42 ? 1 : 0, arch: o.arch })];
        p.at(0, 0, out, () => { p.use(...S), p.wall(f, h, { open: pane(f) }); });
        for (const s of be) p.at(s * (w + f) / 4, 0, out / 2, s * Math.atan2(out, sx), () => { p.use(...S), p.wall(len, h, { open: pane(len) }); });
        p.use(...T), ring([[0.10, -0.52], [0.42, -0.36], [0.55, -0.22], [0.90, -0.10], [1.06, -0.04], [1.06, 0.02], [1.0, 0.04]]), ring([[1.0, h - 0.07], [1.10, h - 0.01], [1.10, h + 0.04]]);
        p.use("lead", 0x9b9d98), ring([[1.13, h + 0.03], [0.80, h + 0.17], [0.40, h + 0.32], [0.06, h + 0.40]]);
        if (!p.far) for (const i of [1, 2]) p.beam([P[i][0] * 1.13, h + 0.035, P[i][1] * 1.13], [P[i][0] * 0.40, h + 0.32, P[i][1] * 0.40], 0.03, 0.03, false);
        o.crest && p.at(0, h * 0.02, out + 0.012, () => p.shield(h * 0.17));
      });
    },
    // A block of living rock with flat broken faces: w wide, h high, d deep
    tvBoulder(p, w, h, d, o = {}) {
      p.keep(() => {
        const s = o.seed || 0, n = 7, R = [[1.0, 0], [0.98, 0.30], [0.80, 0.68], [0.46, 0.93]], N = (i, j) => { const v = Math.sin(i * 12.9 + j * 78.2 + s * 37.7) * 4375.5; return v - Math.floor(v); };
        const P = (i, j) => { i %= n; const a = (i + 0.5 * (N(i, j) - 0.5) + j * 0.22) / n * di, k = R[j][0] * (0.80 + 0.36 * N(i + 9, j)); return [Math.sin(a) * k * w / 2, h * R[j][1] * (j ? 0.88 + 0.24 * N(i, j + 5) : 1), Math.cos(a) * k * d / 2]; }, top = [w * 0.12 * (N(1, 1) - 0.5), h * 0.98, d * 0.12 * (N(2, 2) - 0.5)];
        p.use("rock", o.hex || 0x7d7a73, { vary: 0.16 });
        const tri = (A, B, C) => { const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2], l = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; p.piece(), p.poly([A, B, C], l); };
        for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const A = P(i, j), B = P(i + 1, j), C = P(i + 1, j + 1), D = P(i, j + 1); N(i, j + 20) < 0.5 ? (tri(A, B, C), tri(A, C, D)) : (tri(A, B, D), tri(B, C, D)); }
        for (let i = 0; i < n; i++) tri(P(i, 3), P(i + 1, 3), top);
        p.state.tone = 1;
      });
    },
    // A stack of brick as the Tudors built it: slim shafts with eight sides on one foot, each under its own crown
    tvShafts(p, h, n = 2, o = {}) {
      p.keep(() => {
        const S = ["brick", o.hex || tvBrick], w = 0.27 * n + 0.10, foot = o.foot ?? h * 0.42, L = h - foot;
        p.use(...S), p.box(0, 0, 0, w, foot, 0.36, "lrfb"), p.use("ashlar", tvTrim), p.box(0, foot - 0.02, 0, w + 0.08, 0.06, 0.44, "lrfbtu", w + 0.02, 0.38);
        for (let i = 0; i < n; i++) p.at((i - (n - 1) / 2) * 0.27, foot + 0.03, 0, () => {
          if (p.far) return p.use(...S), p.turn([[0.105, 0], [0.092, L - 0.16], [0.140, L - 0.08], [0.140, L + 0.02], [0.05, L - 0.02]], 6, { exact: true, cap: false });
          p.use(...S), p.turn([[0.125, 0], [0.125, 0.06], [0.092, 0.10], [0.092, L - 0.20]], 8, { exact: true, cap: false });
          if (!p.far) for (let k = 0; k < 8; k++) p.lean(0, 0, () => p.beam([0.093 * Math.sin(k * 0.785), 0.10, 0.093 * Math.cos(k * 0.785)], [0.093 * Math.sin(k * 0.785 + (i % 2 ? -1.6 : 1.6)), L - 0.21, 0.093 * Math.cos(k * 0.785 + (i % 2 ? -1.6 : 1.6))], 0.022, 0.022, false));
          p.set({ soot: 0.25 }), p.turn([[0.092, L - 0.20], [0.128, L - 0.13], [0.128, L - 0.09], [0.108, L - 0.07], [0.140, L - 0.02], [0.140, L + 0.02], [0.075, L + 0.02], [0.060, L - 0.08]], 8, { exact: true, cap: false }), p.use("plaster", 0x15120f, { soot: 1 }), p.at(0, L - 0.08, 0, () => p.turn([[0.062, 0], [0, 0.001]], 6, { cap: false }));
        });
        o.quiet || p.smoke(0, h + 0.12, 0);
      });
    },
    // A cloth stretched over a door or a table, of plain linen or hide: w wide, d deep, falling by drop. The pen hangs it at the wall.
    tvCloth(p, w, d, drop, o = {}) {
      p.keep(() => {
        const S = p.state, n = Math.max(2, Math.round(w / 0.45)); p.use("oak", twOldOak);
        if (o.poles !== false) for (const s of be) p.beam([s * w * 0.47, o.poles || -1.4, d - 0.02], [s * w * 0.47, -drop + 0.03, d - 0.02], 0.045);
        p.beam([-w / 2 - 0.03, -drop - 0.01, d - 0.02], [w / 2 + 0.03, -drop - 0.01, d - 0.02], 0.035), p.beam([-w / 2, 0, 0.02], [w / 2, 0, 0.02], 0.045);
        p.use("cloth", o.hex || 0xb7a686, { dye: o.dye || 0, vary: 0 });
        p.grid(p.far ? n : n * 3, p.far ? 2 : 6, (u, v, g) => { const e = v > 0.88, f = Math.min(1, v / 0.88), bay = (u * n) % 1 || (u ? 1 : 0), belly = 0.07 * Math.sin(f * Math.PI) * (0.6 + 0.4 * Math.sin(bay * Math.PI)); g.x = (u - 0.5) * w, g.z = f * d + (e ? 0.012 : 0), g.y = 0.025 - drop * f - belly - (e ? (v - 0.88) / 0.12 * (0.11 + 0.02 * Math.sin(u * 23)) : 0), S.wave = e ? 0.10 : 0.03 * f, g.u = g.x, g.v = v * d; }, { flip: true });
        S.wave = 0;
      });
    },
  });
  function tvHouse(p, o) {
    // Six sorts: three plans, and each of them again turned about, with other plaster and another roof
    if (o.v > 2) return p.scale(-1, 1, 1, () => tvHome(p, o, o.v - 3, 1));
    tvHome(p, o, o.v, 0);
  }
  function tvHome(p, o, v, twin) {
    const a = o.age, plaster = ["plaster", twin ? [0xd2bb8c, 0xddd2bb, 0xd3b795][v] : [tvLime, tvOchre, tvRose][v]], army = { dye: 1 };
    if (a === 1) {
      // A cottage of wattle and daub under one great hat of straw
      const long = v === 2, w = long ? 2.45 : 2.15, d = 1.5, h = 1.34, turn = v === 1 ? Mt : 0;
      p.at(v === 1 ? 0.28 : 0, 0, v === 1 ? 0 : -0.48, turn, () => {
        const front = v === 1 ? 3 : 0;
        p.block(w, d, [{ h, stuff: ["plaster", [0xcdbb94, 0xbfa67a, 0xc6b38e][(v + twin) % 3], { wear: 0.12 }], frame: { bays: v === 1 ? 2 : 3, rails: [], brace: "foot", size: 0.105, hex: 0x76634c }, plinth: ["rubble", tvRubble], plinthHigh: 0.17,
          open: (k) => k === front ? [tvDoor(v === 1 ? 0.2 : -0.36, 0.60, 1.2, { frameHex: 0x6a563f, ...army }), tvWin(v === 1 ? -0.5 : 0.52, 0.52, 0.42, 0.42, { shutters: 2, glass: 0x2a2620, mullion: 1 })] : k === 2 || v === 1 && k === 0 ? [tvWin(0.3, 0.55, 0.32, 0.34, { shutters: 2, leaves: 1, mullion: 1 })] : [] }],
        { thatch: true, rise: 1.18, eave: 0.24, verge: 0.2, hex: [tvStraw, 0x9c8d6a, 0x94886c][(v + twin) % 3], seed: v * 3 + twin, hip: v !== 1, old: v === 2 });
        // a hide or a piece of old sailcloth over the door
        const at = v === 1 ? 0.2 : -0.36; p.at(front ? -w / 2 - 0.02 : at, 1.40, front ? at : d / 2 + 0.02, front ? -Mt : 0, () => p.tvCloth(0.86, 0.52, 0.2, { poles: -1.36, hex: [0xa98f68, 0xb9ab8c, 0x9a8460][(v + twin) % 3] }));
        p.at(w * 0.31, h + 0.55, -0.1, () => { p.use("rubble", 0x988d7a), p.chimney(0.42, 0.36, 0.95, { stuff: ["rubble", 0x988d7a], pots: 0 }); });
      });
    } else {
      const top = a > 2, w = 2.1 + (v === 2 ? 0.2 : 0), d = top ? 1.5 : 1.62, cross = v === 1 && top, h = top ? 1.36 : 1.5, up = a === 4 ? 1.1 : 1.04, rise = top ? 1.12 : v === 1 ? 1.2 : 1.24;
      const oak = [0x6b553c, 0x5c4833, 0x4f3f2e][a - 2], frame = a === 4 ? { bays: Math.round(w / 0.3), size: 0.07, rails: [up * 0.5], brace: "none", hex: oak } : { bays: 3, rails: [up * 0.46], brace: v ? "head" : "foot", hex: oak, size: 0.095 };
      const roof = a === 2 ? [0, "wood", 0, "silver", 0, "wood"][v + twin * 3] : a === 3 ? ["stone", "red", "brown", "old", "grey", "red"][v + twin * 3] : ["red", "stone", "old", "grey", "stone", "brown"][v + twin * 3];
      const stone = ["rubble", a === 4 ? 0xaea48e : tvRubble], doorAt = [-0.42, 0.45, 0.1][v];
      const ground = a === 2 ? { h, stuff: plaster, frame: { bays: 3, rails: [h * 0.5], brace: "foot", hex: oak }, plinth: ["rubble", tvRubble] } : { h, stuff: a === 4 ? ["ashlar", tvStone] : stone, quoins: a === 3 ? ["ashlar", 0xb5aa94] : null, plinth: a === 4 ? ["ashlar", 0xa99f8a] : null, plinthHigh: 0.2 };
      ground.open = (k) => k === 0 ? [tvDoor(doorAt, 0.6, 1.22, { ...army, arch: a === 4 ? "four" : a === 3 ? "round" : 0 }), tvWin(doorAt > 0.2 ? -0.42 : doorAt + 0.95, 0.5, 0.52, 0.5, { shutters: 1, stone: top, transom: a === 4 ? 0.62 : 0 }), ...(v === 2 ? [tvWin(-0.72, 0.5, 0.42, 0.5, { shutters: 1, leaves: 1, stone: top })] : [])] : k === 2 ? [tvWin(0.4, 0.55, 0.4, 0.45, { stone: top })] : k === 1 ? [tvWin(0.1, 0.54, 0.4, 0.46, { stone: top, shutters: 2 })] : [];
      const floors = [ground];
      top && floors.push({ h: up, jet: 0.15, jetSides: v === 2 ? "fr" : "f", stuff: plaster, frame, open: (k, len) => k === 0 ? [tvWin(-len * 0.23, 0.32, 0.5, 0.5, { transom: a === 4 ? 0.6 : 0 }), tvWin(len * 0.23, 0.32, 0.5, 0.5, { transom: a === 4 ? 0.6 : 0 })] : [tvWin(0, 0.34, 0.42, 0.44)] });
      p.at(0, 0, top ? -0.52 : -0.46, () => {
        const b = p.block(w, d, floors, roof ? { ...tvCovers[roof], rise, eave: 0.22, verge: 0.17, sag: a === 4 ? 0.02 : 0.05, hip: v === 2 ? [0, 0.42] : 0, bargeHex: oak } : { thatch: true, rise, hip: v === 2, hex: twin ? 0x998a68 : tvStraw, eave: 0.25, seed: twin });
        if (cross) p.at(-0.42, b.y - up, b.z + b.d / 2, () => {
          // the cross gable looks at the street and stands a hand's breadth before the wall
          const gw = 1.16, gd = 0.95, out = 0.12, gr = 0.84, panes = [tvWin(0, 0.30, 0.62, 0.56, { mullion: 2, transom: a === 4 ? 0.6 : 0 })]; p.at(0, 0, out, () => {
            p.jetty(gw, out, { brackets: 2, below: h, open: ground.open(0).map((q) => ({ ...q, x: q.x + 0.42 })) }), p.use(...plaster), p.wall(gw, up, { open: panes }), p.frame(gw, up, { ...frame, bays: a === 4 ? 4 : 2, open: panes });
            for (const s of be) p.use(...plaster), p.quad([s * gw / 2, 0, 0], [s * gw / 2, 0, -out - 0.02], [s * gw / 2, up, -out - 0.02], [s * gw / 2, up, 0]);
            p.at(0, up, 0, () => { p.use(...plaster), p.gable(gw, gr), p.gableFrame(gw, gr, { hex: oak, posts: 4, size: 0.075 }); });
            p.at(0, up + 0.05, -gd / 2, -Mt, () => { const c = tvCovers[roof]; p.use(...c.cover), p.roof(gd, gw, { ...c, rise: gr, eave: 0.14, verge: 0.14, sag: 0, rafters: false, bargeHex: oak }); });
          });
        });
        if (a === 4 && !cross) p.at(v ? -0.35 : 0.4, b.y + b.roof.at(b.d / 2 - 0.16), b.z + b.d / 2 - 0.16, () => p.dormer(0.56, 0.5, 0.8, { wall: ["plaster", tvLime], roof: tvCovers[roof] }));
        const cx = v === 1 ? w / 2 - 0.05 : -w / 2 + 0.02, over = b.y + b.roof.top, st = ["rubble", 0x9b917e], br = ["brick", twin ? 0x94604a : tvBrick];
        p.at(cx, 0, -0.18, () => {
          p.use(...(a < 4 ? st : br)), p.box(0, 0, 0, 0.44, b.y + 0.3, 0.72, "lrfb", 0.44, 0.62), p.box(0, b.y + 0.3, 0, 0.44, 0.2, 0.62, "lrfbt", 0.34, 0.5);
          p.at(0, b.y + 0.45, 0, a === 4 ? Mt : 0, () => a === 4 ? p.tvShafts(over + 0.45 - b.y - 0.45, 1 + (v !== 0), { foot: 0.45, hex: br[1] }) : p.chimney(0.34, 0.48, over + 0.32 - b.y - 0.45, { stuff: st, pots: a - 2 }));
        });
      });
    }
    // The yard: what a household leaves at its door
    p.late(() => {
      const z = 0.95;
      p.at(-0.1, 0, z - 0.12, () => p.ground(1.5, 1.0, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x958b7b : 0x7d6a50 }));
      if (v === 0) p.at(0.86, 0, 1.02, () => p.bed(0.95, 0.66)), p.at(0.86, 0, 1.4, () => p.wattle(1.05, 0.34)), p.at(-1.22, 0, 0.35, Mt, () => p.woodpile(0.62, 0.62)), p.at(-0.95, 0, 1.12, () => p.barrel()), p.hens([[-0.35, 1.22], [-0.1, 1.05], [0.12, 1.3]]);
      else if (v === 1) twin ? (p.at(-0.95, 0, 1.0, () => p.bed(0.7, 0.7)), p.at(-0.95, 0, 1.38, () => p.wattle(0.8, 0.32))) : p.at(-0.98, 0, 0.98, 0.7, () => p.cart({ load: "hay" })), p.at(1.0, 0, 1.05, () => p.barrel()), p.at(1.27, 0, 0.86, () => p.crate(0.32)), p.at(0.62, 0, 1.28, 0.3, () => p.bench(0.7)), p.hens([[0.1, 1.3], [-0.2, 1.4]]);
      else p.at(1.17, 0, 0.92, Mt, () => p.washing(1.02)), p.at(-1.0, 0, 1.05, () => p.bed(0.62, 0.7)), p.at(-0.45, 0, 1.3, () => p.basket(0.15, 0xa04a2c)), p.at(0.72, 0, 1.32, () => p.barrel()), p.at(0.98, 0, 1.36, () => p.sack()), p.hens([[0.2, 0.9], [-0.3, 0.98]]);
    });
  }
  // ----- What the other builders of the Vale use -----
  // A roof for the age: straw, then oak shingles with painted bargeboards, then what the owner could pay. o.as: a name from tvCovers
  function tvCover(a, o = {}) {
    const { as, thick, ...q } = o; // thick is for thatch only: the same word means the thickness of each slate in a row
    a === 1 && thick && (q.thick = thick);
    return a === 1 ? { thatch: true, hip: false, hex: tvStraw, eave: 0.26, verge: 0.2, ...q, sag: 0.05 } : a === 2 ? { ...tvCovers.wood, eave: 0.24, verge: 0.18, sag: 0.05, bargeHex: 0x6b553c, ridge: "board", ...q } : { ...tvCovers[as || "stone"], eave: 0.22, verge: 0.16, sag: a === 3 ? 0.035 : 0.012, bargeHex: 0x5c4833, ...q };
  }
  // The same as a part: puts the roof here, over w by d
  function tvRoof(p, w, d, a, o = {}) { const c = tvCover(a, o); if (c.thatch) return p.thatch(w, d, c); p.use(...c.cover); return p.roof(w, d, c); }
  // A ground floor for the age
  function tvLow(a, h, o = {}) {
    const oak = [0x76634c, 0x6b553c, 0x5c4833, 0x4f3f2e][a - 1];
    return a < 3 ? { h, stuff: ["plaster", a === 1 ? 0xc4b189 : tvLime, { wear: a === 1 ? 0.12 : 0 }], frame: { bays: 4, rails: a === 1 ? [] : [h * 0.5], brace: "foot", size: 0.11, hex: oak }, plinth: ["rubble", tvRubble], plinthHigh: 0.22, ...o } : { h, stuff: a === 3 ? ["rubble", tvRubble] : ["ashlar", tvStone], quoins: a === 3 ? ["ashlar", 0xb5aa94] : null, plinth: ["ashlar", 0xa99f8a], plinthHigh: 0.24, ...o };
  }
  // An upper floor: plaster in an oak frame, close set in the last age, standing out over the street
  function tvHigh(a, h, o = {}) { const oak = a === 4 ? 0x4f3f2e : 0x5c4833; return { h, jet: 0.16, jetSides: "f", stuff: ["plaster", tvLime], frame: a === 4 ? { bays: 12, size: 0.075, rails: [h * 0.5], brace: "none", hex: oak } : { bays: 5, size: 0.1, rails: [h * 0.48], brace: "arch", hex: oak }, ...o }; }
  // A proud stack of brick
  function tvStack(p, h, o = {}) { p.use("brick", tvBrick), p.chimney(o.w || 0.36, o.d || 0.6, h, { stuff: o.stuff || ["brick", tvBrick], pots: o.pots ?? 2, quiet: o.quiet }); }
  function tvHall(p, o) {
    // the owner's hall: one long roof, a gabled porch to the market, and from the second age the square tower that carries the clock
    const a = o.age;
    if (a === 4) return tvGuildhall(p, o);
    const W = 4.5, D = 2.2, Z = -0.95, low = [1.75, 1.7, 1.5][a - 1], up = a > 2 ? 1.1 : 0, oak = [0x76634c, 0x6b553c, 0x5c4833][a - 1];
    const win = (x, o2 = {}) => tvWin(x, 0.55, 0.5, a > 2 ? 0.66 : 0.52, { stone: a > 2, shutters: a < 3 ? 2 : 0, mullion: 1, ...o2 });
    const f = [tvLow(a, low, { frame: a < 3 ? { bays: 7, rails: a === 1 ? [] : [low * 0.5], brace: "foot", size: 0.12, hex: oak } : null, open: (k) => k === 0 ? [win(-1.75), win(a > 2 ? 1.8 : 1.75)] : k === 1 ? [tvDoor(-0.45, 0.62, 1.25, { dye: 1, arch: a > 2 ? "round" : 0 }), win(0.45)] : k === 2 ? [win(-1.2), win(1.2)] : [win(0)] })];
    if (up) f.push(tvHigh(a, up, { jetSides: "flr", frame: { bays: 7, size: 0.1, rails: [up * 0.48], brace: "arch", hex: oak }, open: (k) => k === 0 ? [-1.75, -1.05, 1.05, 1.75].map((x) => tvWin(x, 0.32, 0.44, 0.54, { transom: 0.6 })) : [tvWin(-0.5, 0.32, 0.46, 0.54, { transom: 0.6 }), tvWin(0.5, 0.32, 0.46, 0.54, { transom: 0.6 })] }));
    a > 2 && (p.use("ashlar", 0xa59b87), p.box(0, 0, Z + 0.1, W + 0.6, 0.12, D + 0.7, "lrfbt"));
    p.at(0, 0, Z, () => {
      const b = p.block(W, D, f, tvCover(a, { as: "grey", ...(a > 2 ? tvRidge : a === 2 ? { bargeHex: 0xd8cfba, bargeDye: 0.8 } : {}), rise: [1.75, 1.65, 1.35][a - 1], gableMore: (k, d, r) => a > 1 && p.at(0, r * 0.18, 0, () => { p.use("oak", oak), p.box(0, 0, 0.02, 0.44, 0.5, 0.05, "lrftu"), p.at(0, 0.05, 0.045, () => p.window(0.34, 0.4, { deep: 0.02, stone: a > 2 })); }) }));
      // smoke: a hole under the ridge in the first age, stacks later
      if (a === 1) p.at(1.15, b.y + b.roof.top - 0.12, 0, () => { p.use("oak", 0x6a553e), p.box(0, 0, 0, 0.62, 0.3, 0.42, "lrfb"), p.at(0, 0.3, 0, () => tvRoof(p, 0.62, 0.42, 1, { rise: 0.34, eave: 0.12, verge: 0.1, thick: 0.08, ridge: 0.1 })), p.smoke(0, 0.6, 0); });
      else p.at(1.62, b.y + 0.2, -0.35, () => tvStack(p, a === 2 ? 1.85 : 1.7, { stuff: a === 2 ? ["rubble", 0x9b917e] : 0, pots: a === 2 ? 0 : 2, d: 0.72 }));
      if (a > 2) for (const x of [-1.08, 1.08]) p.at(x, b.y + b.roof.at(b.d / 2 - 0.2), b.z + b.d / 2 - 0.2, () => p.dormer(0.46, 0.46, 0.8, { roof: tvCovers.grey }));
      if (a === 1) p.at(-0.95, b.y + b.roof.top - 0.2, 0, () => {
        // a bell under a small roof, where the clock will stand one day
        p.use("oak", 0x6a553e); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.09, 0.95, 0.09, "lrfb"); p.sides(0.8, 0.8, (w) => { p.box(0, 0.26, -0.03, w, 0.05, 0.05, "fbtu"), p.box(0, 0.88, -0.03, w, 0.08, 0.08, "fbtu"); });
        p.use("gilt", 0x8a6a34), p.at(0, 0.45, 0, () => p.turn([[0.15, 0], [0.11, 0.14], [0.08, 0.26], [0, 0.3]], 9)), p.at(0, 0.95, 0, () => { p.use("thatch", tvStraw), p.roof(0.8, 0.8, { rise: 0.72, eave: 0.2, verge: 0.2, hip: 1, sag: 0, cover: 0, tall: 0.3, ridge: "board", rafters: false }), p.at(0, 0.7, 0, () => p.flag(1.0, 0.9, { turn: -0.5 })); });
      });
    });
    // The porch: its gable looks at whoever comes
    const pw = a < 3 ? 1.75 : 1.7, pd = 1.7, ph = a < 3 ? 1.62 : 1.85, PZ = 0.85, front = PZ + pd / 2;
    p.at(0, 0, PZ, -Mt, () => {
      const g = tvLow(a, ph, { frame: a < 3 ? { bays: 2, rails: [], brace: "foot", size: 0.12, hex: oak } : null, open: (k) => k === 1 ? [tvDoor(0, 0.92, 1.4 + (a > 2 ? 0.12 : 0), { leaves: 2, dye: 1, arch: a === 1 ? 0 : "round", step: false, deep: 0.16, ring: a === 3 ? ["ashlar", 0xb5aa94, { size: 0.13 }] : void 0 })] : k === 0 || k === 2 ? [tvWin(k ? -0.2 : 0.2, 0.62, 0.42, 0.55, { stone: a > 2, mullion: 1 })] : [] });
      p.block(pd, pw, [g], tvCover(a, { as: "stone", rise: a < 3 ? 1.35 : 1.12, verge: 0.2, gable: ["plaster", tvLime], gableFrame: { hex: oak, posts: 4 }, gableMore: (k, d, r) => k && p.at(0, r * 0.18, 0.03, () => p.shield(0.56)) }));
    });
    if (a > 1) p.at(0, 0, front + 0.03, () => { p.use("ashlar", 0xa79d89, { wear: 0.25 }), p.at(0, 0, 0.5, () => p.steps(1.5, a === 2 ? 1 : 2, 0.07, 0.22, { inset: 0.16 })); });
    for (const s of be) p.at(s * (pw / 2 - 0.19), a < 3 ? 1.6 : 1.8, front + 0.06, () => p.banner(0.30, 0.95, { tail: "point" }));
    if (a > 1) {
      // The tower. Its dials stand clear of every ridge; under the front one a window looks over the porch
      const T = a === 2 ? 1.18 : 1.44, base = a === 2 ? 2.4 : 0, H = a === 2 ? 4.5 : 4.95, tz = Z + (a === 2 ? 0 : 0.62), st = a === 3 ? ["rubble", tvRubble] : ["board", 0x86725a], cr = a === 2 ? 0.36 : 0.40, cy = H - base - cr * 1.3 - 0.06;
      p.at(0, base, tz, () => {
        const h = H - base;
        p.sides(T, T, (w, k) => {
          p.use(...st), p.wall(w, h, { open: a > 2 && k === 0 ? [tvWin(0, 3.06, 0.38, 0.52, { stone: true, arch: "round", mullion: 1, deep: 0.1 })] : [] });
          a === 2 && p.frame(w, h, { bays: 2, rails: [h * 0.46], brace: "none", size: 0.1, hex: oak });
          p.at(0, cy, 0.02, () => a === 2 ? p.clock(cr) : p.tvClock(cr, { trim: ["ashlar", 0xb9ae98] }));
        });
        if (a > 2) p.use("ashlar", 0xb5aa94), p.quoins(T, T, h, { size: 0.18, high: 0.22 }), p.band(T, T, h - 0.02, 0.12, 0.10);
        else p.use("oak", oak), p.band(T, T, h - 0.1, 0.1, 0.05);
        p.at(0, h + (a > 2 ? 0.1 : 0.0), 0, () => {
          // the belfry stands open under the roof
          const q = T - 0.1, bh = a === 2 ? 0 : 0.6;
          if (bh) { p.use("plaster", twDark, { ao: 0.5 }), p.box(0, 0, 0, q - 0.5, bh, q - 0.5, "lrfb"), p.use("gilt", 0x8a6a34), p.at(0, 0.1, q / 2 - 0.2, () => p.turn([[0.13, 0], [0.11, 0.05], [0.075, 0.2], [0.05, 0.28], [0, 0.30]], 9)), p.sides(q, q, (w) => { p.use("oak", oak); for (const x of [-w / 2 + 0.07, 0, w / 2 - 0.07]) p.box(x, 0, -0.07, x ? 0.14 : 0.08, bh, 0.12, "lrfb"); p.box(0, 0, -0.05, w, 0.14, 0.08, "ftb"), p.box(0, bh - 0.09, -0.05, w, 0.1, 0.12, "fbu"); if (!p.far) for (const s of be) for (const t of be) p.beam([s * w / 4 + t * (w / 4 - 0.05), bh - 0.26, -0.06], [s * w / 4 + t * (w / 4 - 0.18), bh - 0.08, -0.06], 0.05, 0.05, false); }); }
          p.at(0, bh, 0, () => {
            const r = a === 2 ? 1.0 : 1.4; tvRoof(p, q, q, a, { as: "grey", rise: r, eave: 0.2, verge: 0.2, hip: 1, sag: 0, flare: 0.12, rafters: false, ridgeSize: 0.05 });
            p.finial(r), p.at(0, r + 0.12, 0, () => p.flag(0.82, 1.0, { turn: -0.45 }));
          });
        });
      });
    }
    if (a > 2) p.at(-1.98, 0, 0.55, () => {
      // the first of the owner's two pavilions beside the porch
      const w = 1.12, h = 2.65;
      p.block(w, w, [tvLow(a, 1.6, { open: (k) => k === 2 ? [] : [tvWin(0, 0.55, 0.42, 0.66, { stone: true, arch: "round", mullion: 1 })] }), tvHigh(a, h - 1.6, { jet: 0.1, jetSides: "flr", frame: { bays: 3, size: 0.09, rails: [], brace: "arch", hex: oak }, open: () => [tvWin(0, 0.3, 0.46, 0.5)] })], tvCover(a, { as: "grey", rise: 1.2, hip: 1, sag: 0, flare: 0.08, rafters: false, eave: 0.18, verge: 0.18, ridgeSize: 0.05 }));
      p.at(0, h + 1.16, 0, () => p.finial(0.02));
    });
    // The yard
    p.late(() => {
      p.at(0, 0, 2.05, () => p.ground(3.4, 1.5, { stuff: a > 2 ? "cobble" : "soil", hex: a > 2 ? 0x958b7b : 0x7d6a50 }));
      if (a < 3) {
        p.at(-1.75, 1.72, 0.16, () => p.tvCloth(1.25, 0.85, 0.3, { poles: -1.68, hex: a === 1 ? 0xa58c66 : 0xc4b595 })), p.at(-1.75, 0, 0.72, () => p.table(1.05, 0.42)), p.at(-1.98, 0.55, 0.72, () => p.basket(0.13, 0xa04a2c)), p.at(-1.55, 0.55, 0.72, () => p.basket(0.13, 0x7a8a3c));
        p.at(-2.35, 0, 1.75, () => p.rail(1.0)), p.at(2.35, 0, 1.75, () => p.rail(1.0)), p.at(-2.8, 0, 1.2, Mt, () => p.rail(1.1));
      } else p.at(1.7, 0, 1.95, 0.4, () => p.bench(0.7));
      p.at(1.9, 0, 0.75, () => p.stores(4)), p.at(-2.2, 0, a > 2 ? 2.2 : 2.35, 1.35, () => p.cart({ load: a < 3 ? "logs" : "sacks" })), p.at(2.5, 0, 0.1, Mt, () => p.woodpile(0.9, 0.55)), p.hens([[0.9, 2.3], [1.15, 2.1], [-0.9, 2.4]]);
    });
    p.height = [5.7, 6.7, 7.2][a - 1];
  }
  function tvGuildhall(p) {
    // The last age. Honey-coloured stone with dressed corners; a clock tower between four slim turrets, its spire and caps of lead; two pavilions; a bay window over the garden; a stair in a round tower.
    const W = 4.36, D = 2.2, Z = -0.95, low = 1.5, up = 1.1, S = ["ashlar", tvGold], T = ["ashlar", tvTrim], lead = 0x9b9d98, dark = tvCovers.dark, leadHip = { ridge: "lead", ridgeHex: 0x8f918c, ridgeSize: 0.045 };
    const ring = (size = 0.08) => [...T, { size, out: 0.03 }], light = (x, y, w, h, q = {}) => tvWin(x, y, w, h, { stone: tvTrim, arch: "point", mullion: w > 0.34 ? 1 : 0, transom: h > 0.8 ? 0.45 : 0, ring: w > 0.3 && !p.far && !q.plain ? ring(0.085) : void 0, ...q });
    // a plinth that steps out, and the terrace
    p.use("ashlar", 0xa99f8a), p.box(0, 0, Z + 0.02, W + 0.34, 0.10, D + 0.44, "lrfbt");
    p.at(0, 0, Z, () => {
      const f = [{ h: low, stuff: S, quoins: T, plinth: T, plinthHigh: 0.26, open: (k) => k === 1 ? [tvDoor(0.32, 0.56, 1.24, { dye: 1, arch: "point", ring: ring() }), light(-0.62, 0.5, 0.24, 0.6)] : k === 3 ? [light(0, 0.5, 0.42, 0.7)] : k === 2 ? [-1.5, 0.5].map((x) => light(x, 0.5, 0.42, 0.7, { plain: 1 })) : [light(-1.08, 0.5, 0.3, 0.7), light(1.08, 0.5, 0.3, 0.7)] },
        { h: up, stuff: S, quoins: T, open: (k) => k === 1 ? [] : k === 3 ? [light(0, 0.2, 0.62, 0.76, { mullion: 2 })] : k === 2 ? [-1.5, 0.5].map((x) => light(x, 0.2, 0.42, 0.66, { plain: 1 })) : [light(-1.08, 0.2, 0.3, 0.66), light(1.08, 0.2, 0.3, 0.66)] }];
      const b = p.block(W, D, f, { ...dark, ...tvRidge, rise: 1.32, eave: 0.2, verge: 0.06, sag: 0.01, ends: "cope", copeHex: tvTrim, gable: S, gableFrame: false, gableMore: (k, d, r) => p.at(0, r * 0.40, 0, () => p.rose(0.22, { n: 6 })) });
      p.use(...T), p.band(W, D, low - 0.05, 0.08, 0.045), p.band(W, D, low + up - 0.12, 0.10, 0.06);
      for (const s of be) p.at(s * (W / 2 - 0.03), b.y + b.roof.top + 0.06, 0, () => { p.use(...T), p.box(0, 0, 0, 0.12, 0.16, 0.12, "lrfb"), p.box(0, 0.16, 0, 0.16, 0.05, 0.16, "lrfbtu"), p.turn([[0.05, 0.21], [0.075, 0.27], [0.05, 0.34], [0.02, 0.40], [0, 0.46]], 6); });
      // the great bay over the garden
      p.at(W / 2, low - 0.02, 0.17, Mt, () => p.tvOriel(1.02, 0.98, 0.32));
      for (const x of [-1.08, 1.08]) p.at(x, b.y + b.roof.at(b.d / 2 - 0.12), b.d / 2 - 0.12, () => p.dormer(0.44, 0.44, 0.75, { wall: S, frame: false, window: { stone: tvTrim, arch: "point", w: 0.26, h: 0.34, y: 0.06 }, roof: { ...dark, ...leadHip, ends: "barge", bargeStuff: "lead", bargeHex: lead } }));
      for (const [x, n] of [[-1.62, 3], [1.52, 2]]) p.at(x, b.y + 0.15, -0.50, () => p.tvShafts(1.72, n, { quiet: n === 3, foot: 1.02 }));
      // buttresses at the back and on the left
      p.use(...S); for (const x of p.far ? [-2.0] : [-2.0, -1.0, 0, 1.0]) p.at(x, 0, -D / 2, Math.PI, () => p.buttress(0.18, 0.22, 1.9)); p.at(-W / 2, 0, 0, -Mt, () => p.buttress(0.18, 0.2, 1.9));
    });
    // ----- The tower: it stands a little before the wall and comes down to the ground behind the porch
    const t = 1.42, tz = -0.32, cr = 0.40, cy = 4.44, H1 = 5.04, H = 5.72;
    p.at(0, 0, tz, () => {
      p.sides(t, t, (w, k) => {
        const bell = [-0.21, 0.21].map((x) => ({ x, y: H1 + 0.13, w: 0.26, h: 0.44, arch: "point", as: "tvLouvre", deep: 0.10, ring: p.far ? void 0 : ring(0.06) }));
        p.use(...S), p.wall(w, H, { step: 0.9, open: k === 0 ? [light(0, 3.12, 0.44, 0.60), ...bell] : bell });
        p.at(0, cy, 0.0, () => p.tvClock(cr));
        // the head: a row of little corbels under a parapet
        p.at(0, H, 0, () => { p.use(...T), p.far ? p.box(0, -0.10, 0.02, w, 0.10, 0.08, "fu") : p.corbels(w - 0.2, 0.09, 0.16, { gap: 0.17, arches: false }); p.box(0, 0, 0, w, 0.05, 0.22, "ftu"), p.at(0, 0.05, 0.09, () => { p.use(...S), p.crenels(w - 0.2, { n: 3, t: 0.10, low: 0.11, high: 0.12, gap: 0.17, loops: false }); }); });
      });
      p.use(...T), p.band(t, t, 2.92, 0.07, 0.045), p.band(t, t, H1, 0.08, 0.05), p.use("lead", lead), p.box(0, H + 0.03, 0, t, 0.03, t, "t");
      for (const s of be) for (const q of be) p.at(s * (t / 2 + 0.01), 0, q * (t / 2 + 0.01), () => p.tvTurret(0.135, q > 0 ? 1.7 : 2.6, H + 0.42, { foot: false, strings: [2.92, H1 - 0.01, H - 0.02], cap: 0.50, stuff: S }));
      // the spire: eight sides of lead, four small gabled lights at its foot
      p.at(0, H + 0.06, 0, () => {
        p.tvSpire(8, 0.56, 1.95);
        for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * Mt, () => p.at(0, 0.10, 0.52, () => { p.use(...T), p.wall(0.24, 0.26, { open: [{ x: 0, y: 0.03, w: 0.13, h: 0.21, arch: "point", as: "dark", deep: 0.03 }] }), p.gable(0.24, 0.22), p.use("lead", lead); for (const s of be) p.quad(s < 0 ? [-0.16, 0.22, 0.03] : [0, 0.50, 0.03], s < 0 ? [0, 0.50, 0.03] : [0.16, 0.22, 0.03], s < 0 ? [0, 0.50, -0.34] : [0.16, 0.22, -0.22], s < 0 ? [-0.16, 0.22, -0.22] : [0, 0.50, -0.34]); for (const s of be) p.poly([[s * 0.12, 0, 0], [s * 0.12, 0, -0.14], [s * 0.12, 0.26, -0.18], [s * 0.12, 0.26, 0]], [s, 0, 0]); }));
        p.at(0, 1.90, 0, () => { p.finial(0.05), p.at(0, 0.10, 0, () => p.flag(0.85, 1.0, { turn: -0.45 })); });
      });
    });
    // ----- The porch
    const pw = 1.62, pd = 1.34, PZ = 1.0, front = PZ + pd / 2, ph = 1.72, pr = 1.12;
    p.at(0, 0, PZ, -Mt, () => {
      const g = { h: ph, stuff: S, plinth: T, plinthHigh: 0.26, open: (k) => k === 1 ? [tvDoor(0, 0.96, 1.52, { leaves: 2, dye: 1, arch: "point", step: false, deep: 0.24, ring: ring(0.12) })] : k === 3 ? [] : [light(0, 0.55, 0.40, 0.74)] };
      p.block(pd, pw, [g], { ...tvCovers.stone, ...leadHip, rise: pr, eave: 0.16, verge: 0.05, sag: 0, ends: "cope", copeHex: tvTrim, gable: S, gableFrame: false });
    });
    p.at(0, 0, front, () => {
      // over the door: the arms between two saints, a cross on the gable, a buttress with its pinnacle at either side
      p.use(...T), p.box(0, ph - 0.04, 0.02, pw, 0.07, 0.09, "ftu");
      p.at(0, ph + 0.40, 0.02, () => { p.keep(() => { p.use(...T), p.box(0, -0.29, 0.0, 0.56, 0.05, 0.10, "lrftu"), p.box(0, 0.24, 0.0, 0.56, 0.05, 0.10, "lrftu"); for (const s of be) p.box(s * 0.255, -0.25, 0, 0.05, 0.50, 0.07, "lrf"); }), p.shield(0.40); });
      for (const s of be) p.at(s * (pw / 2 - 0.02), 0, 0, () => { p.use(...S), p.buttress(0.20, 0.24, 1.75), p.use(...T), p.box(0, 1.62, 0.05, 0.17, 0.42, 0.17, "lrfb"), p.box(0, 2.04, 0.05, 0.21, 0.04, 0.21, "lrfbtu"), p.box(0, 2.08, 0.05, 0.16, 0.40, 0.16, "lrfb", 0.015, 0.015), p.at(0, 2.46, 0.05, () => p.turn([[0.02, 0], [0.045, 0.03], [0.02, 0.07], [0, 0.09]], 6)); });
      p.at(0, ph + pr + 0.10, -0.03, () => { p.use(...T), p.box(0, 0, 0, 0.15, 0.10, 0.13, "lrfbt"), p.box(0, 0.1, 0, 0.055, 0.36, 0.055, "lrfb"), p.box(0, 0.26, 0, 0.24, 0.055, 0.055, "lrfbtu"); });
      p.use("ashlar", 0xb2a78f, { wear: 0.25 }), p.at(0, 0, 0.72, () => p.steps(1.9, 3, 0.055, 0.22, { inset: 0.2 }));
    });
    // ----- the owner's two pavilions
    for (const s of be) p.at(s * 1.98, 0, 0.55, () => {
      const w = 1.10, h1 = 1.62, h = 3.2, side = s > 0 ? 1 : 3;
      p.block(w, w, [{ h: h1, stuff: S, quoins: T, plinth: T, plinthHigh: 0.26, open: (k) => k === 2 ? [] : k === side || k === 0 ? [light(0, 0.52, 0.44, 0.76)] : [] },
        { h: h - h1, stuff: S, quoins: T, open: (k) => k === 2 ? [] : k === 0 ? [] : k === side ? [light(0, 0.34, 0.44, 0.80)] : s < 0 ? [light(0, 0.5, 0.2, 0.6)] : [] }],
      { ...dark, ...leadHip, rise: 1.42, hip: 1, sag: 0, flare: 0.10, rafters: false, eave: 0.17, verge: 0.17 });
      p.use(...T), p.band(w, w, h1 - 0.03, 0.08, 0.05), p.band(w, w, h - 0.16, 0.12, 0.06), p.at(0, h + 1.36, 0, () => p.finial(0.02));
      p.at(0, h - 0.24, w / 2 + 0.05, () => p.banner(0.50, 1.18, { tail: "swallow" }));
      p.use(...S); for (const q of be) p.at(q * (w / 2 - 0.09), 0, w / 2, () => p.buttress(0.16, 0.17, 1.15)); p.at(s * w / 2, 0, w / 2 - 0.09, s * Mt, () => p.buttress(0.16, 0.17, 1.15));
    });
    // the stair in its round tower; its lights climb with the steps
    p.at(2.38, 0, -2.05, () => p.round(0.45, 4.2, { stuff: S, trim: T, strings: [low - 0.04, 2.55], slits: [[1.9, 0.75], [1.45, 1.75], [1.0, 2.75], [0.55, 3.35]], top: "cone", rise: 1.55, cover: dark.cover, vane: true }));
    // ----- The yard: paved before the door, a well, herbs under the bay window
    p.late(() => {
      p.at(0, 0, 2.05, () => p.ground(4.0, 1.5, { stuff: "cobble", hex: 0x9d9382 }));
      p.at(-1.95, 0, 1.95, () => p.well()), p.at(1.72, 0, 1.55, () => p.bench(0.8)), p.at(1.98, 0, 2.05, 0.3, () => p.stores(3)), p.at(2.52, 0, -0.75, Mt, () => p.bed(1.0, 0.36));
      for (const s of be) p.at(s * 1.12, 0, 2.42, () => { p.use(...T), p.turn([[0.10, 0], [0.075, 0.06], [0.07, 0.42], [0.09, 0.45], [0.09, 0.49]], 8), p.at(0, 0.49, 0, () => p.turn([[0.03, 0], [0.075, 0.05], [0.075, 0.09], [0, 0.15]], 8, { cap: false, soft: true })); });
      p.hens([[0.5, 2.55], [-1.2, 2.5]]);
    });
    p.height = 7.9;
  }
  twBook("vale", { house: tvHouse, hall: tvHall, twins: true });
