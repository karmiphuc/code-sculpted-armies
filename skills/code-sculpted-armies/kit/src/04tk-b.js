  // ===== Own parts of the Saffron Sands and of China =====
  // Every part is a word of the pen, like those of 04ta-parts.js, and every name here begins with twB.
  // Sands: flat roofs with soft mud parapets, beam ends, wind towers, the great arched porch, ribbed domes, minarets, lattice bays, mud domes and vaults, black tents.
  // China: courtyard walls with tile caps, stepped gables, screen walls, lattice doors between red posts, terraces, memorial arches, stone lions, brick battlements.
  var twBMud = 0xb7996f, twBClay = 0xa98960, twBPale = 0xc7ae86, twBSand = 0xcab893, twBLime = 0xd6c8ab, twBPalm = 0x80684a, twBCedar = 0x5b422d, twBTurq = 0x458a80, twBBlue = 0x2b5f7e;
  var twBGrey = 0x85827b, twBWhite = 0xd5cfc0, twBRed = 0x7a3027, twBTile = 0x7c7970, twBGreen = 0x55704a, twBBeam = 0x3f5f5c;
  // A soft uneven line for hand-made things: the same for near and far
  function twBWave(x, s) { return Math.sin(x * 2.1 + s) * 0.5 + Math.sin(x * 5.3 + s * 2.7) * 0.3 + Math.sin(x * 9.7 + s * 1.3) * 0.2; }
  // A length of wall, one tile, joined to its neighbours: the same body for every realm, S tells the dress.
  // S: { stuff, floor: [stuff, hex], face(k): what stands before the bare outer face (the pen on its foot), teeth(w, n): the parapet, its outer face at z 0, sign(): the army's cloth on it }
  function twBWallTile(p, o, S) {
    const D = 2.5, L = o.links, T = 0.878, st = S.stuff, floor = () => p.use(...S.floor);
    p.keep(() => { floor(), p.box(0, D - 0.05, 0, 1, 0.05, 1, "t"); });
    for (let k = 0; k < 4; k++) {
      const bit = [4, 1, 8, 2][k], far = L & bit << 4;
      p.at(0, 0, 0, k * Mt, () => {
        if (L & bit) {
          const R = 1.1;
          if (far) { for (const s of be) p.use(...st), p.quad(s > 0 ? [T / 2, 0, R] : [-T / 2, 0, T / 2], s > 0 ? [T / 2, 0, T / 2] : [-T / 2, 0, R], s > 0 ? [T / 2, D, T / 2] : [-T / 2, D, R], s > 0 ? [T / 2, D, R] : [-T / 2, D, T / 2]), p.at(s * (T / 2 + 0.03), D, 0.8, s * Mt, () => S.teeth(0.6, 1)); p.keep(() => { floor(), p.box(0, D - 0.05, 0.8, 0.9, 0.05, 0.6, "t"); }); }
          for (const s of be) { const side = k === 0 ? (s > 0 ? 1 : 2) : k === 1 ? (s > 0 ? 8 : 4) : k === 2 ? (s > 0 ? 2 : 1) : (s > 0 ? 4 : 8); if (L & side) p.use(...st), p.box(s * (T / 2 + 0.03), 0, T / 2 + 0.03, 0.06, D, 0.06, "lrf"); }
          return;
        }
        const sign = o.v && (k === 0 || k === 1 || !(L & 3)); p.at(0, 0, T / 2, () => { p.use(...st), S.face(k, sign); }), p.at(0, D, T / 2 + 0.03, () => { p.use(...st), S.teeth(1, 2); });
        if (sign) p.at(0, D, T / 2 + 0.07, () => S.sign());
      });
    }
  }
  // A gate over the way (along z, one tile wide), joined to its neighbours. S: { stuff, trim, floor, teeth(w, n), shoulder(s, t, free): what stands before the piers, front(w, s): the dress of the face over the arch (the pen at the middle, y 0),
  // leaf: [stuff, hex, opt], sign(): cloth on the free ends, iron: [stuff, hex] and wood of the grille, ring: the stones of the arch }
  function twBGateTile(p, o, S) {
    const L = o.links, D = 2.85, front = L & 4 ? 0.47 : 0.8, back = L & 8 ? 0.47 : 0.8, deep = front + back, mid = (front - back) / 2, st = S.stuff, trim = S.trim;
    const join = (s) => !!(L & (s > 0 ? 256 : 512)), X = (s) => join(s) ? 0.5 : 0.74;
    for (const s of be) if (!join(s)) {
      p.use(...st), p.box(s * 0.62, 0, mid, 0.24, D - 0.05, deep, "lrfb"), p.use(...(S.foot || st)), p.box(s * 0.63, 0, mid, 0.27, 0.45, deep + 0.06, s > 0 ? "rfb" : "lfb", 0.24, deep);
      if (!(L & 4)) p.at(s * 0.68, 0, front - 0.02, () => S.shoulder(s, 1, !(L & (s > 0 ? 16 : 32)))); if (!(L & 8)) p.at(s * 0.68, 0, -back + 0.02, () => S.shoulder(s, -1, !(L & (s > 0 ? 16 : 32))));
    }
    const n = p.far ? 6 : 10, l = join(-1), r = join(1), top = 2.075, curve = (i) => { const f = i / n; if (l && r) return [-0.5 + f, top]; const t = Math.PI * (1 - f); if (!l && !r) return [0.5 * Math.cos(t), 1.575 + 0.5 * Math.sin(t)]; const q = Mt * f; return r ? [-0.5 + (1 - Math.cos(q)), 1.575 + 0.5 * Math.sin(q)] : [0.5 - (1 - Math.cos(Mt * (1 - f))), 1.575 + 0.5 * Math.sin(Mt * (1 - f))]; };
    for (const s of [1, -1]) p.at(0, 0, s > 0 ? front : -back, s > 0 ? 0 : Math.PI, () => {
      const C = (i) => { const c = curve(s > 0 ? i : n - i); return s > 0 ? c : [-c[0], c[1]]; }, w0 = s > 0 ? X(-1) : X(1), w1 = s > 0 ? X(1) : X(-1), open = !(L & (s > 0 ? 4 : 8));
      p.use(...st);
      for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1); p.poly([[A[0], A[1], 0], [B[0], B[1], 0], [B[0], D, 0], [A[0], D, 0]], [0, 0, 1]), p.quad([A[0], A[1], -deep / 2 - 0.02], [B[0], B[1], -deep / 2 - 0.02], [B[0], B[1], 0], [A[0], A[1], 0]); }
      p.use(...(S.ring || trim)); if (!p.far) for (let i = 0; i < n; i++) { const A = C(i), B = C(i + 1), k = 1.22, f = (q) => l && r ? [q[0], q[1] + 0.14] : [q[0] * (join(q[0] > 0 ? 1 : -1) ? 1 : k), 1.575 + (q[1] - 1.575) * k]; p.piece(), p.quad([A[0], A[1], 0.03], [B[0], B[1], 0.03], [...f(B), 0.03], [...f(A), 0.03]), p.state.tone = 1; }
      if (open) p.at((w1 - w0) / 2, 0, 0, () => { S.front(w0 + w1, s, !l && !r), p.at(0, D, 0.10, () => { p.use(...st), S.teeth(w0 + w1 - 0.1, 3); }); });
    });
    p.at((X(1) - X(-1)) / 2, D, mid, () => p.keep(() => { p.use(...S.floor), p.box(0, -0.05, 0, X(1) + X(-1), 0.05, deep, "t"); }));
    for (const s of be) if (!join(s) && !(L & (s > 0 ? 1 : 2))) p.at(s * 0.74, D, mid, s * Mt, () => { p.use(...st), S.teeth(deep - 0.4, 2), S.sign(); });
    for (const s of be) if (!join(s)) p.at(s * 0.487, 0, mid - 0.18, -s * Mt, () => p.keep(() => { p.use(...(S.leaf || ["board", 0xe2dccb, { dye: 0.9 }])), p.quad([-0.3, 0.03, 0.012], [0.3, 0.03, 0.012], [0.3, 1.6, 0.012], [-0.3, 1.6, 0.012], [0, 0, 1.6, 0.6]), p.use("iron", twIron); for (const y of [0.3, 1.2]) p.box(0, y, 0.016, 0.56, 0.05, 0.012, "ftu"); }));
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; if (L & bit << 4) p.at(0, 0, 0, k * Mt, () => { p.use(...st); if (k % 2) p.box(0, 0, 0.9, 0.878, D - 0.04, 0.4, "lrt"), p.at(0, D, 0, () => { for (const s of be) p.at(s * 0.47, 0, 0.92, s * Mt, () => S.teeth(0.36, 1)); }); else p.box(0, 2.25, 0.8, 0.95, 0.6, 0.6, "lrfbtu"); }); }
    p.child("grille", [0, 0, (L & 4 ? 0.2 : 0.42)], 0, (q) => {
      q.use(...(S.iron || ["iron", 0x45423e])); const y = (x) => { for (let i = 0; i < 24; i++) { const A = curve(i / 24 * n), B = curve((i + 1) / 24 * n); if (x >= A[0] - 1e-6 && x <= B[0]) return Math.min(A[1], B[1]) + 0.05; } return 2.0; };
      for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.15; q.box(x, 0.12, 0, 0.045, y(x) - 0.12, 0.05, "lrfb"), q.box(x, 0.0, 0, 0.004, 0.12, 0.004, "lrfb", 0.045, 0.05); }
      q.use("oak", S.wood || 0x5b4a38); for (let j = 0; j < 7; j++) q.box(0, 0.24 + j * 0.27, 0, 0.99, 0.055, 0.062, "fbtu");
    });
    p.height = 3.8;
  }
  // A fence of stakes, one tile, a walk of boards behind it. side(k, n): what stands on an open side (the pen at the middle of the tile, looking out), arm(): what guards the way to a tower
  function twBFenceTile(p, o, S) {
    const D = 1.9, L = o.links;
    p.keep(() => { p.use("board", S.deck || 0x84735c, { wear: 0.15 }), p.box(0, D - 0.06, 0, 1, 0.06, 1, "tu"), p.use("oak", S.post || twBPalm); for (const s of be) for (const t of be) p.box(s * 0.36, 0, t * 0.36, 0.1, D - 0.05, 0.1, "lrfb"); });
    for (let k = 0; k < 4; k++) { const bit = [4, 1, 8, 2][k]; p.at(0, 0, 0, k * Mt, () => { if (!(L & bit)) return S.side(k); if (L & bit << 4) p.keep(() => { p.use("board", S.deck || 0x84735c), p.box(0, D - 0.06, 0.8, 0.9, 0.06, 0.6, "tulr"); for (const s of be) p.at(s * 0.42, 0, 0.8, s * Mt, () => S.arm()); }); }); }
  }
  // Tufts of standing corn or rice in a row l long: h high, colours, gap
  function twBCorn(p, l, h, list, o = {}) {
    p.keep(() => {
      const n = Math.max(2, Math.round(l / ((o.gap || 0.085) * (p.far ? 2.4 : 1)))), W = (o.w || 0.055) * (p.far ? 2.2 : 1), S = p.state;
      for (let k = 0; k < n; k++) { const x = -l / 2 + (k + 0.5) / n * l, H = h * (0.86 + 0.28 * p.rnd()), c = p.pick(list), e = (p.rnd() - 0.4) * 0.09; p.use(o.stuff || "thatch", c, { vary: 0 }), p.at(x, 0, 0.05 * (p.rnd() - 0.5), p.rnd() * 3, () => { for (let b = 0; b < (p.far ? 2 : 3); b++) p.at(0, 0, 0, b * (p.far ? 1.57 : 1.05), () => p.grid(1, p.far ? 1 : 2, (u, v, g) => { const w = W * (o.leaf ? 0.5 + 0.8 * v : v < 0.4 ? 0.55 : 1.25); g.x = (u - 0.5) * 2 * w + e * v * v, g.y = H * v, g.z = e * v * 0.6, g.u = (u - 0.5) * w * 2.2, g.v = v * 0.4, g.t = 0.62 + 0.72 * v, S.wave = v * 0.10; })); }); }
      S.wave = 0;
    });
  }
  Object.assign(twKit, {
    // ----- The Sands: walls and roofs -----
    // The parapet round a flat roof w by d and the floor inside it. up: how high, t: how thick, in the stuff in hand.
    // top: soft (mud, rounded by the hand), step (stepped teeth), flat (a coping of stone). horns: raised corners, as high as given. floor: [stuff, hex], false for none. gap: { k, x, w } a way through on side k. spouts: which sides throw off the rain
    twBTop(p, w, d, up, o = {}) {
      const t = o.t || 0.13, kind = o.top || "soft", S = { ...p.state }, seed = o.seed || 0;
      o.floor !== false && p.keep(() => { p.use(...(o.floor || ["mud", twBPale])), p.box(0, -0.03, 0, w - 0.02, 0.04, d - 0.02, "t"); });
      p.sides(w, d, (l, k) => {
        if (o.sides && !o.sides.includes("frbl"[k])) return;
        const g = o.gap?.k === k ? o.gap : null;
        if (kind === "soft") {
          const n = p.far ? 2 : Math.max(3, Math.round(l / 0.34)), at = (x) => up * (1 + 0.16 * twBWave(x + k * 3.7, seed));
          for (let i = 0; i < n; i++) {
            const a = -l / 2 + l * i / n, b = a + l / n; if (g && (a + b) / 2 > g.x - g.w / 2 && (a + b) / 2 < g.x + g.w / 2) continue;
            const A = at(a), B = at(b), r = p.far ? 0 : 0.035;
            p.quad([a, 0, 0], [b, 0, 0], [b, B - r, 0], [a, A - r, 0]), p.quad([b, 0, -t], [a, 0, -t], [a, A - r, -t], [b, B - r, -t]);
            const lv = p.state.lv; p.state.lv = 3; // the crown of the parapet, limewashed in the owner's colour
            r ? (p.quad([a, A - r, 0], [b, B - r, 0], [b, B, -r], [a, A, -r]), p.quad([a, A, -r], [b, B, -r], [b, B, r - t], [a, A, r - t]), p.quad([a, A, r - t], [b, B, r - t], [b, B - r, -t], [a, A - r, -t])) : p.quad([a, A, 0], [b, B, 0], [b, B, -t], [a, A, -t]);
            p.state.lv = lv;
          }
        } else if (kind === "step") p.twBStep(l, { t, low: up * 0.45, high: up * 0.62, n: o.n ? Math.max(2, Math.round(o.n * l / w)) : undefined });
        else p.box(0, 0, -t / 2, l, up, t, "fbt"), p.keep(() => { o.coping && p.use(...o.coping), p.set({ lv: 3 }), p.box(0, up, -t / 2, l + 0.05, 0.05, t + 0.07, "lrfbtu"); });
        if (!p.far && (o.spouts ?? "f").includes("frbl"[k])) p.keep(() => { p.use("oak", twBPalm); const n = Math.max(1, Math.round(l / 1.3)); for (let i = 0; i < n; i++) p.box(((i + 0.5) / n - 0.5) * l + 0.1, 0.015, 0.11, 0.06, 0.05, 0.3, "lrfut"); });
      });
      if (o.horns) for (const a of be) for (const b of be) p.at(a * (w / 2 - 0.13), 0, b * (d / 2 - 0.13), () => { p.box(0, 0, 0, 0.27, up + o.horns * 0.35, 0.27, "lrfbt"), p.box(0, up + o.horns * 0.35, 0, 0.17, o.horns * 0.4, 0.17, "lrfbt"), p.box(0, up + o.horns * 0.75, 0, 0.09, o.horns * 0.25, 0.09, "lrfbt", 0.05, 0.05); });
      Object.assign(p.state, S); return p;
    },
    // The ends of palm beams that stick out of a mud wall w long, their middles at y 0
    twBBeams(p, w, o = {}) {
      p.keep(() => {
        const gap = (o.gap || 0.3) * (p.far ? 2 : 1), n = Math.max(1, Math.round(w / gap)), out = o.out || 0.13, r = o.r || 0.04; p.use("oak", o.hex || twBPalm);
        for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; p.piece(), p.far ? p.box(x, -r, out / 2, r * 2, r * 2, out, "lrfu") : p.at(x, 0.01 * twBWave(x, 1), 0, () => p.lean(Mt, 0, () => p.turn([[r, 0], [r * 0.95, out * (0.8 + 0.4 * p.rnd())]], 7))); }
      }); return p;
    },
    // A wind tower w by d and h high, its foot at y 0: a plain shaft, above it tall slots that catch the air on every side. n: slots on a wide side, trim: [stuff, hex] of its bands, tile: [hex] a glazed band, crest: step teeth on top
    twBWind(p, w, d, h, o = {}) {
      p.keep(() => {
        const st = o.stuff || ["mud", twBMud], head = o.head || Math.min(1.35, h * 0.5), y = h - head, trim = o.trim || st, s = 0.09;
        p.use(...st), y > 0.02 && p.box(0, 0, 0, w, y, d, "lrfb");
        p.use("plaster", 0x5a4835, { ao: 0.7, vary: 0 }), p.box(0, y, 0, w - 0.22, head - 0.1, d - 0.22, "lrfb"), p.use(...st), p.box(0, y - 0.01, 0, w, 0.03, d, "t");
        for (const a of be) for (const b of be) p.box(a * (w / 2 - s / 2), y, b * (d / 2 - s / 2), s, head - 0.12, s, "lrfb");
        p.sides(w, d, (l) => { const n = Math.max(2, Math.round((o.n || 3) * l / w)), b = (l - 2 * s) / n; for (let i = 1; i < n; i++) p.box(-l / 2 + s + b * i, y, -0.05, 0.05, head - 0.12, 0.10, "lrf"); if (!p.far) p.box(0, y + head * 0.46, -0.06, l - 0.1, 0.05, 0.05, "ftu"); });
        p.use(...trim), p.box(0, y - 0.05, 0, w + 0.08, 0.07, d + 0.08, "lrfbtu"), p.box(0, h - 0.18, 0, w + 0.04, 0.12, d + 0.04, "lrfbu"), p.box(0, h - 0.08, 0, w + 0.14, 0.09, d + 0.14, "lrfbtu");
        if (o.tile) p.use("glaze", o.tile, { vary: 0 }), p.box(0, y - 0.24, 0, w + 0.02, 0.13, d + 0.02, "lrfb");
        if (o.crest) p.use(...st), p.at(0, h, 0, () => p.sides(w + 0.04, d + 0.04, (l) => p.twBStep(l, { t: 0.08, low: 0.03, high: 0.15, n: Math.round(l / 0.22) })));
        // the poles that tie the shaft and carry the plasterer's planks
        if (o.poles !== false) { p.use("oak", twBPalm); for (const q of o.poles || [y + 0.12, h - 0.3]) { p.beam([-w / 2 - 0.2, q, d * 0.18], [w / 2 + 0.2, q, d * 0.18], 0.045), p.beam([w * 0.18, q + 0.06, -d / 2 - 0.2], [w * 0.18, q + 0.06, d / 2 + 0.2], 0.045); } }
      }); return p;
    },
    // The great arched porch: a slab w wide, h high and deep thick that stands before a wall (its back at z 0), with a tall arch ow by oh in it. In the stuff in hand.
    // arch, back: openings of the wall inside, tile: [hexes] glazed tiles in the corners over the arch and in a band round it, trim: [stuff, hex], crest: teeth on top, stalk: the little vaults hanging in the head of the arch
    twBPorch(p, w, h, deep, ow, oh, o = {}) {
      const S = { ...p.state }, arch = o.arch || "four", trim = o.trim || ["ashlar", 0xd2c4a2], b = Math.max(0.10, Math.min(0.2, (w - ow) * 0.2)), D = o.niche ?? Math.max(0.12, deep - 0.22);
      p.at(0, 0, deep, () => {
        p.wall(w, h, { open: [{ x: 0, y: 0, w: ow, h: oh, arch, deep: D, as: "none" }] });
        p.quad([-w / 2, 0, -deep], [-w / 2, 0, 0], [-w / 2, h, 0], [-w / 2, h, -deep]), p.quad([w / 2, 0, 0], [w / 2, 0, -deep], [w / 2, h, -deep], [w / 2, h, 0]), p.quad([-w / 2, h, 0], [w / 2, h, 0], [w / 2, h, -deep], [-w / 2, h, -deep]), p.quad([w / 2, 0, -deep], [-w / 2, 0, -deep], [-w / 2, h, -deep], [w / 2, h, -deep]);
        p.at(0, 0, -D, () => { p.set({ tone: 0.92 }), p.wall(ow + 0.04, oh, { open: o.back || [] }), Object.assign(p.state, S); });
        if (o.tile) {
          // a coat of tiles over the arch, then the raised edge, then the band
          const th = Math.min(oh + 0.22, h - b * 2 - 0.05), y0 = oh * 0.5, q = o.pattern || "star";
          p.keep(() => { p.use("glaze", o.tile[0], { vary: 0 }), p.at(0, 0, 0.016, () => p.at(0, y0, 0, () => p.wall(ow + 0.24, th - y0, { open: [{ x: 0, y: 0, w: ow, h: oh - y0, arch, deep: 0.02, as: "none" }] }))); });
          p.keep(() => { const C = { colours: o.tile, pattern: q, size: 0.085 }; for (const e of be) p.at(e * (w / 2 - b * 0.9), 0.34, 0, () => p.tkPanel(b * 0.9, h - b * 1.4 - 0.34, C)); p.at(0, h - b * 1.4, 0, () => p.tkPanel(w - b * 0.9, b * 0.9, C)); });
        }
        p.keep(() => {
          p.use(...trim); const e = b * 0.32; for (const s of be) p.box(s * (w / 2 - e / 2), 0, 0.012, e, h, 0.05, "lrf"), o.tile && p.box(s * (w / 2 - b * 1.52), 0, 0.012, e * 0.8, h - b * 1.55, 0.04, "lrf"); p.box(0, h - e, 0.012, w, e, 0.05, "fu"), o.tile && p.box(0, h - b * 1.55 - e * 0.5, 0.012, w - b * 2.9, e * 0.8, 0.04, "ftu");
          p.tkFrame(ow, oh, { arch, t: 0.06, out: 0.045, block: false });
          p.box(0, h, -deep / 2, w + 0.10, 0.08, deep + 0.10, "lrfbtu");
          // the hood of cells in the head of the arch: rows of small blocks, each row further out than the one below
          if (o.stalk && !p.far) p.at(0, 0, -D, () => { for (let j = 0; j < 4; j++) { const y = oh - ow * (0.56 - j * 0.12), W = ow * (0.90 - j * 0.17), n = 6 - j; for (let i = 0; i < n; i++) p.set({ tone: 0.92 + 0.1 * ((i + j) % 2) }), p.box(-W / 2 + (i + 0.5) * W / n, y, 0, W / n * 0.94, ow * 0.125, 2 * D * (0.16 + j * 0.13), "lrfbu", W / n * 0.94, 2 * D * (0.24 + j * 0.13)); } });
        });
        if (o.crest) p.at(0, h + 0.08, 0.02, () => { p.twBStep(w + 0.04, { t: 0.1, low: 0.03, high: 0.17, n: Math.round(w / 0.26) }); });
      });
      Object.assign(p.state, S); return p;
    },
    // A pointed dome with ribs, r wide at its foot and rise high, in the stuff in hand: its skin swells a little over the drum. ribs: how many (0: smooth), swell, tip: false for none, moon: a crescent on the tip
    twBDome(p, r, rise, o = {}) {
      const ribs = o.ribs ?? 16, sw = o.swell ?? 0.07, N = p.far ? r < 0.5 ? 10 : Math.min(18, Math.max(12, ribs)) : ribs ? ribs * 3 : r < 0.5 ? 18 : 26, M = p.far ? r < 0.5 ? 4 : 6 : r < 0.7 ? 8 : 13;
      const out = (t) => { const a = t * Mt, c = Math.cos(a), k = Math.pow(Math.max(0, c), 0.92) * (1 + sw * Math.sin(Math.min(1, t * 2.6) * Math.PI)); return [k * (1 - 0.10 * Math.sin(t * Math.PI) * t), Math.pow(Math.sin(a), 1.06) * (0.90 + 0.10 * t * t)]; };
      const tone = p.state.tone, lv = p.state.lv; p.state.lv = 5;
      p.grid(N, M, (u, v, g) => { const [k, y] = out(v), i = Math.round(u * N), c = ribs && !p.far ? [0.955, 1.02, 1.02][i % 3] : 1, a = (i % 3 === 0 || p.far || !ribs ? u : u + ([0, 0.05, -0.05][i % 3]) / ribs) * di, q = r * k * (c + (1 - c) * v * v); g.x = Math.sin(a) * q, g.z = Math.cos(a) * q, g.y = rise * y, g.u = a * r * 2.2 + 40, g.v = v * (r + rise) * 3.2, g.t = tone * (ribs && !p.far && i % 3 === 0 ? 0.72 : 1); }, { round: true });
      p.state.lv = lv;
      if (o.tip !== false) p.keep(() => { const s = o.tip || Math.min(1.1, 0.45 + r * 0.45); p.use("gilt", 0xa88a48), p.at(0, rise - 0.03 * s, 0, () => { p.turn(p.far ? [[0.05 * s, 0], [0.07 * s, 0.14 * s], [0.02 * s, 0.3 * s], [0, 0.52 * s]] : [[0.10 * s, 0], [0.03 * s, 0.05 * s], [0.075 * s, 0.13 * s], [0.02 * s, 0.21 * s], [0.052 * s, 0.28 * s], [0.014 * s, 0.35 * s], [0.032 * s, 0.40 * s], [0.008 * s, 0.46 * s], [0, 0.62 * s]], 7); if (o.moon && !p.far) for (let i = 0; i < 7; i++) { const a = -2.4 + i * 0.68, b = a + 0.68; p.beam([Math.sin(a) * 0.075 * s, 0.68 * s - Math.cos(a) * 0.075 * s, 0], [Math.sin(b) * 0.075 * s, 0.68 * s - Math.cos(b) * 0.075 * s, 0], 0.02 * s, 0.025 * s, false); } }); });
      return p;
    },
    // A minaret h high to its balcony and r wide, on a square foot. stuff, bands: [[y, high, hex], ...] glazed rings, stage: the upper part's height, cap: [stuff, hex] of its small dome
    twBMinaret(p, h, r, o = {}) {
      p.keep(() => {
        const st = o.stuff || ["brick", 0xb99870], trim = o.trim || ["ashlar", 0xd0c2a0], n = p.far ? 10 : 18, foot = o.foot ?? h * 0.22, up = o.stage ?? h * 0.26, r1 = r * 0.80, R = (y) => r + (r1 - r) * (y - foot) / (h - foot);
        p.use(...st), foot > 0.05 && (p.box(0, 0, 0, r * 2.35, foot, r * 2.35, "lrfb"), p.keep(() => { p.use(...trim), p.box(0, foot, 0, r * 2.35 + 0.08, 0.07, r * 2.35 + 0.08, "lrfbtu"); }));
        p.at(0, foot, 0, () => p.turn([[r, 0], [r1, h - foot]], n, { cap: false }));
        for (const [y, high, hex] of o.bands || []) p.keep(() => { hex ? p.use("glaze", hex, { vary: 0 }) : p.use(...trim), p.at(0, y, 0, () => p.turn([[R(y) + 0.012, 0], [R(y + high) + 0.012, high]], n, { cap: false })); });
        p.at(0, h, 0, () => { const q = r1 * 0.96, R1 = q + (o.out || r * 0.72), hh = r * 1.05, m = p.far ? 10 : 20; p.use(...trim); if (p.far) p.turn([[q, -hh], [R1, 0], [R1, 0.30], [R1 - 0.05, 0.30], [R1 - 0.05, 0.02], [q * 0.5, 0.02]], m, { cap: false }); else { for (let j = 0; j < 3; j++) { const a = q + (R1 - q) * j / 3, b = q + (R1 - q) * (j + 1) / 3, y = -hh * (3 - j) / 3; p.turn([[a, y], [a + 0.01, y + hh * 0.08], [b, y + hh * 0.30], [b, y + hh / 3]], m, { cap: false }); for (let i = 0; i < m; i++) p.at(0, y, 0, (i + j * 0.5) / m * di, () => p.box(0, 0, a + 0.005, 0.012 + a * 0.1, hh * 0.26, (b - a) * 1.5, "lrf", a * 0.24)); } p.turn([[R1, 0], [R1 + 0.02, 0.03], [R1, 0.06], [R1, 0.28], [R1 + 0.025, 0.30], [R1 + 0.025, 0.33], [R1 - 0.055, 0.33], [R1 - 0.055, 0.02], [q * 0.5, 0.02]], m, { cap: false }); p.keep(() => { p.use("plaster", 0x4b3c2c, { ao: 0.7 }); for (let i = 0; i < 10; i++) p.at(0, 0.11, 0, i / 10 * di, () => p.box(0, 0, R1 - 0.002, 0.05, 0.13, 0.012, "f")); }); } });
        p.at(0, h, 0, () => { const q = r1 * 0.66; p.use(...st), p.turn([[q, 0], [q * 0.94, up]], n, { cap: false }); p.keep(() => { p.use("plaster", 0x4b3926, { ao: 0.7 }), p.at(0, 0, 0, o.look ?? 0.5, () => p.box(0, 0, q - 0.02, Math.min(0.2, q * 0.9), Math.min(0.62, up * 0.7), 0.035, "lrft")); }), p.use(...trim), p.at(0, up - 0.04, 0, () => p.turn([[q * 0.98, 0], [q * 1.28, 0.08], [q * 1.28, 0.13]], n)), p.use(...(o.cap || ["glaze", twBTurq])), p.at(0, up + 0.09, 0, () => p.twBDome(q * 1.02, q * 1.55, { ribs: 0, tip: r * 2.4, moon: true })); });
      }); return p;
    },
    // A bay of turned lattice that hangs on a wall, w wide, h high, standing out by out: women look down on the street from it. Its foot at y 0. dye: army colour of its lower boards
    twBBay(p, w, h, out, o = {}) {
      p.keep(() => {
        const hex = o.hex || twBCedar, low = h * 0.30, S = 0.06;
        p.use("oak", hex); for (const e of p.far || w < 0.7 ? be : [-1, 0, 1]) p.box(e * (w / 2 - 0.07), -0.26, out * 0.42, 0.07, 0.26, out * 0.84, "lrfu", 0.07, out * 0.9), p.box(e * (w / 2 - 0.07), -0.1, out * 0.5, 0.08, 0.1, out, "lrfu");
        p.box(0, 0, out / 2, w + 0.06, 0.06, out + 0.04, "lrftu"), p.box(0, h - 0.06, out / 2, w + 0.04, 0.07, out + 0.03, "lrfu"), p.box(0, low, out / 2, w + 0.02, 0.05, out + 0.02, "lrf");
        for (const e of be) p.box(e * (w / 2 - S / 2), 0.05, out - S / 2, S, h - 0.1, S, "lrfb");
        p.use("board", o.dye ? 0xe0d8c6 : 0x7a5c3e, { dye: o.dye || 0 }), p.box(0, 0.05, out / 2, w - 0.03, low - 0.05, out - 0.03, "lrf");
        p.use("paper", 0x34281d, { glow: 0.27, ao: 0.7, vary: 0 }), p.box(0, low, out / 2 - 0.03, w - 0.1, h - low - 0.05, out - 0.1, "lrf");
        const L = (l, d) => p.at(0, low + 0.04, d - 0.045, () => p.lattice(l, h - low - 0.1, { style: o.style || "slant", gap: 0.085, t: 0.017, hex: twMix(hex, 0xa07a50, 0.35), frame: 0.035 }));
        L(w - 0.08, out); for (const e of be) p.at(0, 0, out / 2, e * Mt, () => L(out - 0.08, w / 2));
        // its little roof, with a cut board hanging from the edge
        p.use("board", 0x6d5238), p.quad([-w / 2 - 0.10, h - 0.02, out + 0.12], [w / 2 + 0.10, h - 0.02, out + 0.12], [w / 2 + 0.10, h + 0.17, 0], [-w / 2 - 0.10, h + 0.17, 0]), p.poly([[-w / 2 - 0.1, h - 0.02, out + 0.12], [-w / 2 - 0.1, h + 0.17, 0], [-w / 2 - 0.1, h - 0.04, 0]], [-1, 0, 0]), p.poly([[w / 2 + 0.1, h - 0.02, out + 0.12], [w / 2 + 0.1, h - 0.04, 0], [w / 2 + 0.1, h + 0.17, 0]], [1, 0, 0]), p.quad([-w / 2 - 0.1, h - 0.03, 0], [w / 2 + 0.1, h - 0.03, 0], [w / 2 + 0.1, h - 0.03, out + 0.12], [-w / 2 - 0.1, h - 0.03, out + 0.12]);
        p.use("oak", hex), p.box(0, h - 0.09, out + 0.12, w + 0.2, 0.09, 0.025, "lrfb");
      }); return p;
    },
    // A dome of mud brick over a square hut: r wide, h high. steps: rings that show
    twBHive(p, r, h, o = {}) {
      const n = p.far ? 10 : 18, m = p.far ? 5 : 12, tone = p.state.tone;
      p.grid(n, m, (u, v, g) => { const a = u * di, k = Math.pow(Math.max(0, 1 - Math.pow(v, 1.7)), 0.72), w = p.far ? 0 : 0.012 * twBWave(a * 1.3 + v * 7, 2) * (1 - v); g.x = Math.sin(a) * (r * k + w), g.z = Math.cos(a) * (r * k + w), g.y = h * v, g.u = a * r, g.v = v * h * 1.25, g.t = tone * (p.far || Math.round(v * m) % 2 ? 1 : 0.94); }, { round: true });
      if (o.pegs && !p.far) p.keep(() => { p.use("rubble", 0xa08a68); for (let j = 1; j < 4; j++) for (let i = 0; i < 8; i++) { const a = (i + j % 2 * 0.5) / 8 * di, v = j * 0.2, k = r * Math.pow(1 - Math.pow(v, 1.7), 0.72); p.at(0, h * v, 0, a, () => p.box(0, 0, k, 0.07, 0.05, 0.13, "lrftu")); } });
      if (o.vent !== false) p.keep(() => { p.use("mud", twBClay, { soot: 0.3 }), p.at(0, h - 0.03, 0, () => p.turn([[r * 0.17, 0], [r * 0.13, 0.12], [r * 0.09, 0.12], [r * 0.08, 0.02]], p.far ? 6 : 9, { cap: false })); });
      return p;
    },
    // A barrel vault along x over a room w by d, rise high, in the stuff in hand; both ends closed. ribs: rings that show, hole: a small opening in the ends
    twBVault(p, w, d, rise, o = {}) {
      const n = p.far ? 6 : 14, m = p.far ? 1 : Math.max(2, Math.round(w / 0.4)), S = { ...p.state }, at = (v) => { const a = v * Math.PI; return [Math.pow(Math.sin(a), 0.86) * rise, Math.cos(a) * d / 2]; };
      p.grid(m, n, (u, v, g) => { const [y, z] = at(v); g.x = (u - 0.5) * w, g.y = y + (p.far ? 0 : 0.010 * twBWave(g.x * 1.6, 1)), g.z = z, g.u = g.x, g.v = v * (d + rise); });
      for (const e of be) p.poly(Array.from({ length: n + 1 }, (_, i) => { const [y, z] = at(e > 0 ? i / n : 1 - i / n); return [e * w / 2, y, z]; }), [e, 0, 0]);
      if (o.rim) p.keep(() => { p.use(...o.rim); for (const e of be) for (let i = 0; i < n; i++) { const a = at(i / n), b = at((i + 1) / n); p.beam([e * (w / 2 - 0.02), a[0], a[1]], [e * (w / 2 - 0.02), b[0], b[1]], 0.10, 0.07, false); } });
      Object.assign(p.state, S); return p;
    },
    // The black tent of goat hair, w wide and d deep, open to the front. peaks: poles along its ridge, dye: a woven band of the army
    twBTent(p, w, d, h, o = {}) {
      p.keep(() => {
        const n = o.peaks || 3, N = p.far ? n * 2 : n * 6, M = p.far ? 4 : 12, hex = o.hex || 0x4a3d32, back = o.back ?? 0.34, S = p.state;
        const at = (u, v) => { const x = (u - 0.5) * w, c = Math.abs(((u * n) % 1) - 0.5) * 2, ends = Math.min(1, Math.min(u, 1 - u) * n * 1.6), top = h * (0.80 + 0.20 * (1 - c * c)) * (0.62 + 0.38 * ends), f = v < 0.42 ? v / 0.42 : 1 - (v - 0.42) / 0.58, edge = v < 0.42 ? h * 0.60 : back; return [x * (1 + 0.05 * (1 - f)), edge + (top - edge) * Math.pow(Math.max(0, f), 1.25), d / 2 - v * d]; };
        const strip = (a, b, dye, col) => { p.use("cloth", col, { dye, vary: 0 }); const m = Math.max(1, Math.round(M * (b - a))); p.grid(N, m, (s, v, g) => { const u = s, q = a + (b - a) * v, [x, y, z] = at(u, q); S.wave = 0.10 * Math.sin(u * Math.PI * n) ** 2; g.x = x, g.y = y, g.z = z, g.u = x, g.v = q * d * 1.2; }, { ny: 1 }); };
        const B = [[0, 0.07, o.dye ? 0.9 : 0, 0xcdbf9f], [0.07, 0.30, 0, hex], [0.30, 0.35, 0, 0x9a8a70], [0.35, 0.60, 0, hex], [0.60, 0.65, 0, 0x9a8a70], [0.65, 1, 0, hex]];
        for (const [a, b, dye, col] of p.far ? [[0, 0.07, o.dye ? 0.9 : 0, 0xcdbf9f], [0.07, 0.42, 0, hex], [0.42, 1, 0, hex]] : B) strip(a, b, dye, col);
        S.wave = 0;
        // the back wall and the ends, a woven sheet pinned to the roof
        p.use("cloth", twMix(hex, 0x8a7355, 0.35), { vary: 0 }), p.quad([w / 2 * 1.04, 0, -d / 2 + 0.03], [-w / 2 * 1.04, 0, -d / 2 + 0.03], [-w / 2 * 1.04, back + 0.02, -d / 2 + 0.03], [w / 2 * 1.04, back + 0.02, -d / 2 + 0.03]), p.quad([-w / 2 * 1.02, 0, -d / 2 + 0.06], [w / 2 * 1.02, 0, -d / 2 + 0.06], [w / 2 * 1.02, back + 0.1, -d / 2 + 0.06], [-w / 2 * 1.02, back + 0.1, -d / 2 + 0.06]);
        for (const e of be) for (const k of be) { const P = [0, 0.15, 0.3, 0.42, 0.6, 0.8, 1].map((v) => { const q = at(e > 0 ? 1 : 0, v); return [e * w / 2 * 1.0 - e * (k > 0 ? 0 : 0.02), q[1], q[2]]; }), L = [[P[0][0], 0, d / 2], ...P, [P[0][0], 0, -d / 2]]; p.poly(e * k > 0 ? L : L.slice().reverse(), [e * k, 0, 0]); }
        p.use("oak", twBPalm); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, [x, y, z] = at(u, 0.42); p.beam([x, 0, z], [x, y + 0.02, z], 0.05); const f = at(u, 0); p.beam([f[0], 0, f[2] + 0.02], [f[0], f[1] + 0.05, f[2]], 0.045); }
        if (!p.far) { p.use("cloth", 0xa8946c); for (let i = 0; i <= n; i++) { const u = Ie(i / n, 0.02, 0.98), a = at(u, 0), b = at(u, 1); p.beam(a, [a[0] * 1.03, 0, a[2] + 0.42], 0.012, 0.012, false), p.beam(b, [b[0] * 1.03, 0, b[2] - 0.2], 0.012, 0.012, false); } }
      }); return p;
    },
    // A big jar of clay, h high
    twBJar(p, h = 0.5, hex = 0xa9794f, o = {}) { p.keep(() => { p.use("lacquer", hex, { vary: 0.1 }), p.piece(), p.scale(h, h, h, () => p.turn([[0.15, 0], [0.30, 0.30], [0.33, 0.52], [0.26, 0.76], [0.13, 0.88], [0.17, 0.98], [0.12, 0.98], [0.09, 0.86]], p.far ? 7 : 12, { cap: false, soft: true })); if (o.lid) p.use("thatch", 0xa88f5c), p.at(0, h * 0.94, 0, () => p.turn([[h * 0.30, 0], [h * 0.05, h * 0.22], [0, h * 0.24]], 9)); }); return p; },
    // The bread oven of the yard: a mud bell with a dark mouth
    // The paved deck of a citadel, w square, its top at y 0: slabs along the parapet, joints of stone, fields of brick laid now along and now across. All flat, so nobody trips.
    twBPaved(p, w, brick, stone, o = {}) {
      p.keep(() => {
        const e = o.edge || 0.62, j = 0.12, n = o.n || 3, f = (w - 2 * e - (n + 1) * j) / n, pave = (x, z, a, b) => p.box(x, -0.06, z, a, 0.06, b, "t");
        p.use("ashlar", stone, { vary: 0.03 }); for (const s of be) pave(0, s * (w / 2 - e / 2), w, e), pave(s * (w / 2 - e / 2), 0, e, w - 2 * e);
        for (let i = 0; i <= n; i++) { const q = -w / 2 + e + j / 2 + i * (f + j); pave(q, 0, j, w - 2 * e); for (let k = 0; k < n; k++) pave(-w / 2 + e + j + f / 2 + k * (f + j), q, f, j); }
        for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { p.use(...brick), p.set({ tone: [0.95, 1.03, 0.99, 1.06][(i * 2 + k * 3) % 4] }); p.at(-w / 2 + e + j + f / 2 + i * (f + j), 0, -w / 2 + e + j + f / 2 + k * (f + j), (i + k) % 2 ? Mt : 0, () => pave(0, 0, f, f)); }
      }); return p;
    },
    // Gear of the engine's crew: low things that stand clear of every place of the garrison
    twBGear(p) {
      p.keep(() => {
        const n = p.far ? 7 : 12; p.at(0.60, 0, 0.60, 0.3, () => p.crate(0.30)), p.at(1.42, 0, 0.62, -0.2, () => p.crate(0.24)), p.at(1.44, 0, -0.72, () => p.stones(4, 0.08));
        p.use("thatch", 0x7f6c4b, { vary: 0 }), p.at(-0.62, 0, 0.62, () => p.turn([[0.17, 0], [0.18, 0.05], [0.15, 0.10], [0.07, 0.10], [0.06, 0]], n, { cap: false }));
        p.use("board", 0x7d6144), p.at(-1.40, 0, -0.72, () => p.turn([[0.12, 0], [0.15, 0.24], [0.13, 0.24], [0.12, 0.17], [0, 0.17]], n, { cap: false }));
      }); return p;
    },
    twBOven(p, s = 1) { p.keep(() => p.scale(s, s, s, () => { p.use("mud", twBClay, { soot: 0.08 }), p.turn([[0.34, 0], [0.32, 0.18], [0.24, 0.36], [0.13, 0.46], [0.09, 0.46], [0.08, 0.38]], p.far ? 8 : 13, { cap: false, soft: true }), p.use("plaster", twDark, { ao: 0.5, soot: 1 }), p.at(0, 0.41, 0, () => p.turn([[0.09, 0], [0, 0.001]], 8)), p.at(0, 0, 0.30, () => { p.use("mud", twBClay), p.box(0, 0, 0, 0.26, 0.20, 0.14, "lrft", 0.22, 0.10), p.use("plaster", 0x241a12, { ao: 0.6 }), p.box(0, 0.01, 0.066, 0.15, 0.13, 0.012, "f"); }); })); return p; },
    // A basin of water in a court: n sides, r to a side, with a raised rim
    twBPool(p, n, r, o = {}) { p.keep(() => { const st = o.stuff || ["ashlar", 0xcbbd9c], h = o.h ?? 0.16; p.use(...st); const k = 1 / Math.cos(Math.PI / n); p.turn([[r * k, 0], [r * k, h], [(r - 0.09) * k, h], [(r - 0.09) * k, h * 0.4]], n, { cap: false, exact: true, from: Math.PI / n }), p.use("lacquer", o.water || 0x3d6a66, { vary: 0 }), p.at(0, h * 0.62, 0, () => p.poly(Array.from({ length: n }, (_, i) => { const a = (i + 0.5) * di / n, q = (r - 0.08) * k; return [Math.sin(a) * q, 0, Math.cos(a) * q]; }), [0, 1, 0])); if (o.jet) p.use(...st), p.turn([[0.05, 0], [0.04, h + 0.16], [0.14, h + 0.22], [0.13, h + 0.25], [0.02, h + 0.2]], 9, { cap: false }); }); return p; },
    // A camel. down: it kneels, load: [hex, hex] bales on its back, dye: a saddle cloth of the army
    twBCamel(p, hex = 0xa98459, o = {}) {
      p.keep(() => {
        const down = o.down, y = down ? 0.30 : 0.98; p.use("cloth", hex, { vary: 0.06 });
        p.loft([[y - 0.02, -0.52, 0.07, 0.08], [y + 0.02, -0.40, 0.15, 0.17], [y + 0.06, -0.12, 0.19, 0.22], [y + 0.04, 0.18, 0.18, 0.23], [y + 0.04, 0.42, 0.13, 0.17], [y + 0.02, 0.52, 0.06, 0.08]], p.far ? 6 : 10);
        p.at(0, y + 0.18, 0.0, () => p.turn([[0.17, 0], [0.13, 0.14], [0.06, 0.24], [0, 0.26]], p.far ? 6 : 9, { cap: false, soft: true }));
        // neck and head
        p.beam([0, y + 0.02, 0.42], [0, y + 0.10, 0.74], 0.13, 0.16, false), p.beam([0, y + 0.08, 0.70], [0, y + 0.62, 0.92], 0.10, 0.13, false), p.loft([[y + 0.60, 0.82, 0.05, 0.06], [y + 0.62, 0.92, 0.065, 0.08], [y + 0.58, 1.06, 0.05, 0.055], [y + 0.54, 1.15, 0.035, 0.035]], p.far ? 5 : 7);
        if (down) for (const s of be) p.box(s * 0.15, 0, 0.34, 0.09, 0.14, 0.44, "lrfbt"), p.box(s * 0.16, 0, -0.28, 0.11, 0.18, 0.42, "lrfbt"); else for (const s of be) for (const t of be) p.beam([s * 0.10, 0, t * 0.34], [s * 0.10, 0.50, t * 0.33 + 0.03], 0.055, 0.06, false), p.beam([s * 0.10, 0.48, t * 0.33 + 0.03], [s * 0.09, y, t * 0.33], 0.085, 0.11, false);
        p.beam([0, y + 0.02, -0.50], [0, y - 0.32, -0.58], 0.03, 0.03, false);
        if (o.dye) p.use("cloth", 0xe0d8c6, { dye: 0.9, vary: 0 }), p.loft([[y + 0.05, -0.20, 0.205, 0.235], [y + 0.05, 0.20, 0.195, 0.245]], p.far ? 6 : 10);
        if (o.load) o.load.forEach((c, i) => { p.use("cloth", c, { vary: 0 }); const s = i ? 1 : -1; p.at(s * 0.27, y - 0.06, 0, () => p.loft([[0.0, -0.26, 0.09, 0.13], [0, -0.2, 0.13, 0.17], [0, 0.2, 0.13, 0.17], [0, 0.26, 0.09, 0.13]], p.far ? 5 : 8)); });
      }); return p;
    },
    // A target of straw for the bow, small and plain
    twBButt(p, o = {}) { p.keep(() => { p.use("thatch", o.hex || 0xa8925f), p.at(0, 0.5, 0, () => p.lean(Mt - 0.12, 0, () => p.turn([[0.27, -0.10], [0.29, 0], [0.27, 0.07]], p.far ? 8 : 14))), p.use("cloth", 0x5f4c39), p.at(0, 0.5, 0.065, () => p.lean(Mt - 0.12, 0, () => p.turn([[0.06, 0], [0.055, 0.02]], 7))), p.use("oak", twBPalm); for (const s of be) p.beam([s * 0.26, 0, 0.12], [s * 0.16, 0.86, -0.08], 0.045); p.beam([0, 0, -0.42], [0, 0.8, -0.1], 0.045); if (!p.far) p.use("oak", 0xb79a68), p.beam([0.08, 0.58, 0.05], [0.14, 0.72, 0.42], 0.014, 0.014, false), p.beam([-0.06, 0.42, 0.05], [-0.03, 0.5, 0.42], 0.014, 0.014, false); }); return p; },
    // The well of a dry land: a low kerb, two horns of masonry, a roller between them. stuff: [stuff, hex]
    twBWell(p, o = {}) { p.keep(() => { const st = o.stuff || ["mud", twBMud]; p.use(...st), p.turn([[0.46, 0], [0.42, 0.34], [0.29, 0.34], [0.28, 0.05]], p.far ? 9 : 14, { cap: false }), p.use("lacquer", 0x1f2e30, { vary: 0 }), p.at(0, 0.12, 0, () => p.turn([[0.29, 0], [0, 0.001]], 10)), p.use(...st); for (const e of be) p.box(e * 0.50, 0, 0, 0.24, 1.12, 0.26, "lrfbt", 0.14, 0.17); p.use("oak", twBPalm), p.beam([-0.62, 1.02, 0], [0.62, 1.02, 0], 0.08), p.at(-0.15, 1.02, 0, () => p.lean(0, -Mt, () => p.turn([[0.10, 0], [0.10, 0.3]], 7))), p.use("cloth", 0xa8946c), p.beam([0, 1.0, 0.09], [0, 0.3, 0.09], 0.018, 0.018, false), p.use("cloth", 0x6e5438), p.at(0.45, 0, 0.42, () => p.turn([[0.10, 0], [0.13, 0.2], [0.10, 0.2]], 7, { cap: false })); }); return p; },
    // An outside stair along a wall: it climbs towards +x from x 0, n steps, each rise high and run deep, w wide, its back at z 0
    twBStair(p, n, rise, run, w, o = {}) { p.keep(() => { o.stuff && p.use(...o.stuff); if (p.far) { const L = n * run, H = n * rise; p.quad([0, 0, w], [L, 0, w], [L, H, w], [L, H, w]), p.quad([0, 0, w], [L, H, w], [L, H, 0], [0, 0, 0]), p.quad([L, 0, w], [L, 0, 0], [L, H, 0], [L, H, w]); return; } for (let i = 0; i < n; i++) p.box((i + 0.5) * run, 0, w / 2, run + 0.004, rise * (i + 1), w, i === n - 1 ? "lrft" : "lft"); }); return p; },
    // ----- China: walls -----
    // A garden or court wall w long and h high to its cap, t thick, along x, its middle at z 0. stuff: of the wall, foot: [stuff, hex, height], cover: [stuff, hex, opt] of the cap, ends: "lr" which ends show, caprise
    twBYard(p, w, h, o = {}) {
      p.keep(() => {
        const t = o.t || 0.2, st = o.stuff || ["plaster", twBWhite], ft = o.foot, ends = o.ends ?? "lr", y0 = ft ? ft[2] : 0;
        if (ft) p.use(ft[0], ft[1]), p.box(0, 0, 0, w, y0, t + 0.04, "fbt" + ends);
        p.use(...st), p.box(0, y0, 0, w, h - y0, t, "fb" + ends);
        p.at(0, h, 0, () => p.twBCap(w, t, { cover: o.cover, ends }));
      }); return p;
    },
    // The little roof of tiles on top of a wall w long and t thick
    twBCap(p, w, t, o = {}) {
      p.keep(() => {
        const c = o.cover || ["tile", twBTile, { dye: 0 }], e = t / 2 + (o.eave || 0.10), r = o.rise || 0.13, W = w / 2 + 0.03, pitch = 0.14;
        p.use("brick", 0x8a867d), p.box(0, -0.05, 0, w + 0.02, 0.05, t + 0.07, "lrfbu"), p.use(...c);
        for (const s of be) p.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => { p.set({ tone: 0.86 }), p.quad([-W, -0.02, e], [W, -0.02, e], [W, r, 0], [-W, r, 0], [(-W + 40) / pitch, 0, (W + 40) / pitch, 1.4]), p.quad([-W, -0.06, e - 0.03], [W, -0.06, e - 0.03], [W, -0.02, e], [-W, -0.02, e]); if (!p.far) { const n = Math.max(1, Math.floor(2 * W / pitch)); for (let i = 0; i < n; i++) { const x = (i + 0.5 - n / 2) * pitch; p.set({ tone: 0.98 + 0.10 * p.rnd() }), p.beam([x, -0.012, e + 0.012], [x, r, 0.0], 0.085, 0.04, true); } } p.set({ tone: 1 }); });
        p.set({ tone: 0.82 }), p.box(0, r - 0.02, 0, 2 * W, 0.09, 0.11, "lrfbt", 2 * W, 0.08);
        if (o.ends?.includes("l")) p.poly([[-W, -0.05, -e], [-W, -0.05, e], [-W, r, 0]], [-1, 0, 0]); if (o.ends?.includes("r")) p.poly([[W, -0.05, e], [W, -0.05, -e], [W, r, 0]], [1, 0, 0]);
        if (o.horn) for (const s of be) if (o.horn === true || o.horn === (s > 0 ? "r" : "l")) p.beam([s * (W - 0.10), r + 0.04, 0], [s * (W + 0.05), r + 0.12, 0], 0.06, 0.05);
      }); return p;
    },
    // The stepped fire gable of a house d deep: a wall that looks sideways (+x) and rises over the roof in steps, each with its own cap. h: the wall head, rise: the roof's rise, n: steps on each side
    twBGable(p, d, h, rise, o = {}) {
      p.keep(() => {
        const t = o.t || 0.18, st = o.stuff || ["plaster", twBWhite], n = o.n || 2, over = o.over || 0.24, D = d / 2 + 0.16, k = 2 * n + 1, L = [];
        const mid = o.mid || 0.72, rest = (2 * D - mid) / (2 * n);
        L.push([0, mid, h + rise + over]); for (let i = 1; i <= n; i++) for (const s of be) L.push([s * (mid / 2 + rest * (i - 0.5)), rest, h + (rise + over) * (1 - i / (n + 0.25)) + 0.10]);
        for (const [z, w, y] of L) { p.use(...st), p.box(0, 0, z, t, y, w, "lrfb"); if (o.foot) p.use(...o.foot), p.box(0.01, 0, z, t, o.foot[2] || 0.5, w + 0.01, "rl"); p.at(0, y, z, Mt, () => p.twBCap(w, t, { cover: o.cover, ends: "lr", horn: z === 0 ? true : z > 0 ? "l" : "r", eave: 0.08, rise: 0.10 })); }
      }); return p;
    },
    // A row of tall lattice leaves, w wide and h high, n leaves: carved boards below, paper behind a lattice above. hex: the wood, dye: army colour of the lower boards, dark: seen from the shade
    twBLeaves(p, w, h, n, o = {}) {
      p.keep(() => {
        const hex = o.hex || twBRed, b = w / n, low = h * (o.low ?? 0.36), s = 0.035, id = 0.10 + 0.35 * p.rnd();
        p.use("paper", 0xb9a77e, { glow: id, vary: 0 }), p.quad([-w / 2, low, -0.02], [w / 2, low, -0.02], [w / 2, h, -0.02], [-w / 2, h, -0.02]), p.use("board", o.dye ? 0xe0d8c6 : twMix(hex, 0x3a201a, 0.2), { dye: o.dye || 0, vary: 0.05 }), p.quad([-w / 2, 0, -0.012], [w / 2, 0, -0.012], [w / 2, low, -0.012], [-w / 2, low, -0.012]);
        p.use("lacquer", hex); for (let i = 0; i <= n; i++) p.box(-w / 2 + i * b, 0, 0, i % n ? s * 1.3 : s, h, 0.03, "lrf"); for (const y of [0, low - s, low + h * 0.08, h - s]) p.box(0, y, 0.002, w, s, 0.03, "ftu");
        if (p.far) { p.state.tone = 0.9; for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * b, low + h * 0.1, -0.006, 0.03, h - low - h * 0.12, 0.01, "f"); return; }
        const y0 = low + h * 0.08 + s, H = h - s - y0, q = 0.012, m = Math.max(2, Math.round(b / 0.085)), r = Math.max(3, Math.round(H / 0.12));
        for (let i = 0; i < n; i++) { const x = -w / 2 + i * b; for (let j = 1; j < m; j++) p.box(x + b * j / m, y0, -0.006, q, H, 0.012, "f"); } for (let j = 1; j < r; j++) p.box(0, y0 + H * j / r, -0.005, w, q, 0.012, "f");
        p.state.tone = 1.25; for (let i = 0; i < n; i++) p.box(-w / 2 + (i + 0.5) * b, low * 0.22, -0.008, b * 0.56, low * 0.5, 0.012, "f");
      }); return p;
    },
    // The front of a timber hall w wide: n bays between round posts h high on stone feet, a painted beam over them; the pen stands on the line of the posts. fill: a function (width, bay) that stands in every bay, set back by `back`. r: of the posts, hex: their colour, beam: [stuff, hex, opt]
    twBFront(p, w, h, n, o = {}) {
      p.keep(() => {
        const r = o.r || 0.075, b = o.bays || Array.from({ length: n }, () => 1), sum = b.reduce((a, c) => a + c, 0), W = w - 2 * r, X = [-W / 2]; for (const c of b) X.push(X[X.length - 1] + W * c / sum);
        for (const x of X) p.at(x, 0, 0, () => { p.use("ashlar", 0xb0a998), p.turn([[r * 1.75, 0], [r * 1.8, 0.05], [r * 1.25, 0.10]], p.far ? 6 : 11, { cap: false }), p.use("lacquer", o.hex || twBRed), p.at(0, 0.09, 0, () => p.turn([[r, 0], [r, (h - 0.09) * 0.6], [r * 0.9, h - 0.09]], p.far ? 6 : 11, { cap: false })); });
        const B = o.beam || ["lacquer", twBBeam]; p.use(...B), p.box(0, h - 0.17, 0, w, 0.17, r * 1.5, "lrfbt"), p.state.tone = 0.8, p.box(0, h - 0.24, 0, w - r, 0.05, r, "fbu"), p.state.tone = 1;
        if (!p.far && o.gild !== false) p.use("gilt", 0x9a7c3e), X.slice(1).forEach((x, i) => { const c = (x + X[i]) / 2, l = (x - X[i]) * 0.3; p.box(c, h - 0.13, r * 0.75, l, 0.09, 0.012, "ftu"), p.box(c, h - 0.105, r * 0.76, l * 1.6, 0.04, 0.01, "f"); });
        if (o.fill) X.slice(1).forEach((x, i) => p.at((x + X[i]) / 2, 0, -(o.back || 0), () => o.fill(x - X[i] - r * 1.6, i)));
      }); return p;
    },
    // A terrace of stone w by d and h high. rail: balustrade with this height (0 none), stairs: [{ k, x, w }] flights on side k, way: fence gaps are left before them, floor: [stuff, hex]
    twBTerrace(p, w, d, h, o = {}) {
      p.keep(() => {
        const st = o.stuff || ["ashlar", 0xb5ae9e], S = o.stairs || [{ k: 0, x: 0, w: 1.1 }];
        p.use(...st), p.box(0, 0, 0, w + 0.10, h * 0.22, d + 0.10, "lrfbt"), p.box(0, h * 0.2, 0, w - 0.06, h * 0.62, d - 0.06, "lrfb"), p.box(0, h * 0.8, 0, w + 0.06, h * 0.2, d + 0.06, "lrfbu"), p.use(...(o.floor || ["cobble", 0x9d978a])), p.box(0, h - 0.004, 0, w + 0.06, 0.005, d + 0.06, "t");
        for (const { k, x = 0, w: sw } of S) { const n = Math.max(2, Math.round(h / 0.13)), r = 0.17; p.at(k === 1 ? w / 2 : k === 3 ? -w / 2 : 0, 0, k === 0 ? d / 2 : k === 2 ? -d / 2 : 0, k === 3 ? -Mt : k * Mt, () => { p.use(...st); p.at(x, 0, 0.03, () => { for (let i = 0; i < n - 0; i++) p.box(0, 0, (n - i - 0.5) * r, sw, h * (i + 1) / (n + 1), r + 0.006, "lrft"); for (const e of be) p.poly([[e * (sw / 2 + 0.05), 0, 0], [e * (sw / 2 + 0.05), 0, n * r + 0.12], [e * (sw / 2 + 0.05), 0.06, n * r + 0.12], [e * (sw / 2 + 0.05), h + 0.05, 0.02], [e * (sw / 2 + 0.05), h + 0.05, 0]], [e, 0, 0]), p.quad([e * (sw / 2) + (e > 0 ? -0.04 : -0.05), 0.06, n * r + 0.12], [e * (sw / 2) + (e > 0 ? 0.05 : 0.04), 0.06, n * r + 0.12], [e * (sw / 2) + (e > 0 ? 0.05 : 0.04), h + 0.05, 0.02], [e * (sw / 2) + (e > 0 ? -0.04 : -0.05), h + 0.05, 0.02]); }); }); }
        if (o.rail) p.at(0, h, 0, () => p.sides(w - 0.02, d - 0.02, (l, k) => {
          if (o.railSides && !o.railSides.includes("frbl"[k])) return; const s = S.filter((q) => q.k === k).sort((a, b) => a.x - b.x); let x = -l / 2;
          for (const q of [...s, null]) { const e = q ? (q.x || 0) - q.w / 2 - 0.06 : l / 2, L = e - x; L > 0.2 && p.at((x + e) / 2, 0, -0.04, () => p.tkRail(L, o.rail, { style: "stone", hex: o.railHex || 0xc2bbab, bay: 0.56, ends: true })); if (q) x = (q.x || 0) + q.w / 2 + 0.06; }
        }));
      }); return p;
    },
    // A lion of stone on its block, s high. side: which way its head turns
    twBLion(p, s = 0.8, side = 1) {
      p.keep(() => p.scale(s, s, s, () => {
        p.use("ashlar", 0xa9a292), p.box(0, 0, 0, 0.44, 0.30, 0.58, "lrfb"), p.box(0, 0.28, 0, 0.50, 0.06, 0.64, "lrfbtu");
        p.use("rock", 0xa8a190), p.at(0, 0.34, -0.02, () => {
          p.loft([[0.10, -0.26, 0.10, 0.09], [0.16, -0.16, 0.15, 0.15], [0.26, 0.0, 0.14, 0.16], [0.38, 0.08, 0.13, 0.14], [0.46, 0.10, 0.08, 0.08]], p.far ? 5 : 9); // the back rises to the shoulders
          for (const e of be) p.beam([e * 0.09, 0, 0.17], [e * 0.08, 0.32, 0.12], 0.075, 0.08), p.box(e * 0.13, 0, -0.10, 0.10, 0.14, 0.24, "lrft");
          p.at(0, 0.40, 0.12, side * 0.45, () => { p.turn([[0.10, 0], [0.165, 0.07], [0.16, 0.17], [0.09, 0.25], [0, 0.27]], p.far ? 6 : 10, { cap: false, soft: true }), p.box(0, 0.04, 0.12, 0.15, 0.11, 0.12, "lrftu", 0.12), p.far || p.box(0, 0.075, 0.185, 0.10, 0.02, 0.01, "f"); }), p.beam([0, 0.14, -0.24], [0, 0.36, -0.28], 0.05, 0.07);
        });
      })); return p;
    },
    // A memorial arch across a street, w wide: n openings (1 or 3), h high to the beam of the middle one. cover: tiles, hex: posts, dye: army colour of the name board
    twBArch(p, w, h, n = 3, o = {}) {
      p.keep(() => {
        const hex = o.hex || twBRed, cover = o.cover || ["tile", twBTile, { dye: 0.06 }], mid = n > 1 ? w * 0.46 : w, X = n > 1 ? [-w / 2, -mid / 2, mid / 2, w / 2] : [-w / 2, w / 2], r = 0.075;
        for (const x of X) { const H = Math.abs(x) > mid / 2 + 0.01 ? h * 0.80 : h + 0.28; p.use("ashlar", 0xaba493), p.box(x, 0, 0, 0.26, 0.28, 0.56, "lrfbt", 0.22, 0.34), p.use("lacquer", hex), p.box(x, 0.2, 0, r * 2, H - 0.2, r * 2, "lrfb"); }
        const span = (x, l, y, up) => p.at(x, y, 0, () => { p.use("lacquer", twBBeam), p.box(0, -0.12, 0, l, 0.13, 0.10, "fbtu"), p.box(0, 0.22, 0, l + 0.1, 0.10, 0.12, "lrfbtu"), p.use("board", 0xdfd6c2, { dye: up ? 0.9 : 0.4 }), p.box(0, 0.01, 0, l * 0.98, 0.21, 0.05, "fb"); if (up) p.use("gilt", 0x9a7c3e), p.box(0, 0.045, 0.03, l * 0.42, 0.14, 0.02, "f"), p.box(0, 0.045, -0.03, l * 0.42, 0.14, 0.02, "b"); p.far || !up || p.at(0, 0.32, 0, () => { for (const t of be) p.at(0, 0, t * 0.05, t > 0 ? 0 : Math.PI, () => p.tkBrackets(l * 0.9, 0.12, 0.14, { tiers: 1, gap: 0.3, corner: false })); }); p.use(...cover), p.at(0, 0.44, 0, () => p.tkRoof(l + 0.04, 0.20, { skirt: 1, rise: 0.30, eave: 0.20, lift: 0.12, ends: "owl", endSize: 0.17, ridgeHigh: 0.10, ridgeWide: 0.10, rafters: false, under: 0x6a3a2c, tall: 0.2 })); });
        if (n > 1) for (const s of be) span(s * (w / 2 + mid / 2) / 2, w / 2 - mid / 2 + 0.05, h * 0.74, false); span(0, mid + 0.1, h, true);
      }); return p;
    },
    // A screen wall that keeps bad spirits from the door: a foot, a framed field, a cap of tiles
    twBScreen(p, w, h, o = {}) { p.keep(() => { const t = 0.2; p.use("ashlar", 0x9f998b), p.box(0, 0, 0, w + 0.14, 0.16, t + 0.12, "lrfbt", w + 0.08), p.use("brick", twBGrey), p.box(0, 0.16, 0, w, h - 0.16, t, "lrfb"), p.use("plaster", o.hex || twBWhite), p.box(0, 0.30, 0, w - 0.22, h - 0.44, t + 0.012, "fb"); if (!p.far) p.use("brick", 0x77746c), p.at(0, 0.3 + (h - 0.44) / 2, t / 2 + 0.01, () => p.lean(Mt, 0, () => p.turn([[0.15, 0], [0.12, 0.025], [0.05, 0.03], [0, 0.03]], 8))); p.at(0, h, 0, () => p.twBCap(w, t, { cover: o.cover, ends: "lr", horn: true })); }); return p; },
    // Bronze: a three-legged burner for incense, or a round vat for water against fire
    twBUrn(p, s = 0.6, kind = "burner") { p.keep(() => p.scale(s, s, s, () => { p.use("iron", 0x5c5a45, { ao: 0.9 }); const n = p.far ? 7 : 12; if (kind === "vat") { p.turn([[0.30, 0], [0.42, 0.25], [0.46, 0.55], [0.42, 0.62], [0.36, 0.62], [0.36, 0.5]], n, { cap: false }), p.use("lacquer", 0x34504e, { vary: 0 }), p.at(0, 0.52, 0, () => p.turn([[0.38, 0], [0, 0.001]], n)); return; } for (let i = 0; i < 3; i++) { const a = i / 3 * di; p.beam([Math.sin(a) * 0.26, 0, Math.cos(a) * 0.26], [Math.sin(a) * 0.18, 0.4, Math.cos(a) * 0.18], 0.08); } p.at(0, 0.34, 0, () => p.turn([[0.12, 0], [0.32, 0.12], [0.36, 0.34], [0.32, 0.42], [0.38, 0.46], [0.30, 0.46], [0.28, 0.36]], n, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 0.72, 0, () => p.turn([[0.28, 0], [0, 0.03]], n)); for (const e of be) p.use("iron", 0x5c5a45), p.beam([e * 0.36, 0.72, 0], [e * 0.44, 0.98, 0], 0.05, 0.10); })); return p; },
    // A round drum on a frame of red wood, r wide
    twBDrum(p, r = 0.3, o = {}) { p.keep(() => { const n = p.far ? 9 : 16, y = o.y ?? r + 0.32; p.use("oak", o.hex || twBRed); for (const e of be) p.beam([-r * 0.9, 0, e * r * 0.55], [-r * 0.75, y + r * 0.2, e * r * 0.55], 0.055), p.beam([r * 0.9, 0, e * r * 0.55], [r * 0.75, y + r * 0.2, e * r * 0.55], 0.055), p.beam([-r * 0.9, y - r * 0.72, e * r * 0.55], [r * 0.9, y - r * 0.72, e * r * 0.55], 0.05); p.at(0, y, -r * 0.55, () => p.lean(Mt, 0, () => { p.use("lacquer", 0x8a3426), p.turn([[r * 0.86, 0], [r, r * 0.3], [r, r * 0.8], [r * 0.86, r * 1.1]], n, { cap: false, soft: true }), p.use("cloth", 0xcdb98f, { vary: 0 }), p.at(0, r * 1.09, 0, () => p.turn([[r * 0.87, 0], [0, 0.012]], n)); })); }); return p; },
    // Flat trays of plaited bamboo on a rack, with the harvest drying: list of colours
    twBTrays(p, list = [0x7d3f2a, 0x9c8244, 0x7a6c46], o = {}) { p.keep(() => { const r = o.r || 0.24, w = r * 2.1; p.use("oak", 0x9a8656); for (const e of be) p.box(0, 0.42, e * r * 0.55, w * list.length, 0.035, 0.04, "lrfbtu"), p.far || p.beam([-w * list.length / 2 + 0.08, 0, e * r * 0.6], [-w * list.length / 2 + 0.08, 0.44, e * r * 0.5], 0.04), p.beam([w * list.length / 2 - 0.08, 0, e * r * 0.6], [w * list.length / 2 - 0.08, 0.44, e * r * 0.5], 0.04); list.forEach((c, i) => p.at((i - (list.length - 1) / 2) * w, 0.455, 0, () => p.lean(0.10, 0, () => { const n = p.far ? 8 : 14; p.use("thatch", 0xb39a62, { vary: 0.06 }), p.turn([[r, 0], [r, 0.05], [r * 0.93, 0.05], [r * 0.91, 0.02]], n, { cap: false }), p.use("soil", c), p.at(0, 0.022, 0, () => p.turn([[r * 0.92, 0], [0, 0.03]], n)); }))); }); return p; },
    // Long cloths hung to dry from a high frame w wide: the dyer's yard. dyes: 0..1 for each length
    twBCloths(p, w, h = 1.6, o = {}) { p.keep(() => { const n = o.n || Math.max(2, Math.round(w / 0.34)), S = p.state; p.use("oak", 0x8f7a50); for (const e of be) p.beam([e * w / 2, 0, -0.12], [e * w / 2, h + 0.08, 0], 0.045), p.beam([e * w / 2, 0, 0.16], [e * w / 2, h, 0], 0.045); p.beam([-w / 2 - 0.1, h + 0.02, 0], [w / 2 + 0.1, h + 0.02, 0], 0.045); for (let i = 0; i < n; i++) { const b = w / n, x0 = -w / 2 + b * i + 0.02, L = h * (0.70 + 0.16 * p.rnd()), dye = (o.dyes || [0.95, 0, 0.55])[i % 3]; p.use("cloth", dye ? 0xe0d8c6 : 0xd2c8b0, { dye, vary: 0 }); for (const s of be) p.grid(p.far ? 1 : 3, p.far ? 2 : 6, (u, v, g) => { S.wave = 0.35 * v; g.x = x0 + (b - 0.05) * u, g.y = h - L * v, g.z = s * (0.02 + 0.03 * v) + 0.02 * Math.sin(u * 5 + i) * v, g.u = g.x, g.v = g.y; }, { flip: s > 0 }); } S.wave = 0; }); return p; },
    // A battlement of brick in the way of China, w long, its outer face at z 0: broad teeth close together, each with a square hole
    twBTeeth(p, w, o = {}) {
      const low = o.low ?? 0.20, high = o.high ?? 0.28, t = o.t ?? 0.16, gap = o.gap ?? 0.15, n = o.n || Math.max(1, Math.round((w + gap) / (0.44 + gap))), b = (w - gap * (n - 1)) / n;
      p.box(0, 0, -t / 2, w, low, t, "lrfbt"); for (let i = 0; i < n; i++) { const x = -w / 2 + b / 2 + i * (b + gap); lvTooth(p, () => p.box(x, low, -t / 2, b, high, t, "lrfb")), p.keep(() => { p.set({ tone: 1.08 }), lvCap(p), p.far ? p.box(x, low + high, -t / 2, b, 0.012, t, "t") : p.box(x, low + high - 0.02, -t / 2, b + 0.05, 0.05, t + 0.05, "lrfbtu", b, t * 0.55); }); if (!p.far && b > 0.2) p.keep(() => { p.use("plaster", 0x15120f, { ao: 0.6 }), p.box(x, low + high * 0.18, -t / 2, 0.075, 0.095, t + 0.012, "fb"); }); }
      return p;
    },
    // ----- What both use -----
    // The stepped teeth of the desert (merlons of the kit); from afar two steps and only the faces one can see
    twBStep(p, w, o = {}) {
      if (!p.far) return p.merlons(w, o);
      const n = o.n || Math.max(1, Math.round(w / 0.42)), t = o.t || 0.14, low = o.low ?? 0.16, high = o.high || 0.26, k = w / n;
      low > 0.05 && p.box(0, 0, -t / 2, w, low, t, "fbt"); for (let i = 0; i < n; i++) { const x = -w / 2 + k * (i + 0.5); p.box(x, low, -t / 2, k * 0.80, high * 0.46, t, "rft"), p.keep(() => { lvCap(p), p.box(x, low + high * 0.46, -t / 2, k * 0.42, high * 0.54, t, "rft"); }); }
      return p;
    },
    // A flag on a pole h high, l long, flying across the player's sight: the army's colour with a hem. shape: tri (pointed) or tail (square with two tails), high: its height as a part of its length
    twBFlag(p, h, l, o = {}) {
      p.keep(() => {
        const S = p.state, H = l * (o.high || 0.56), tri = o.shape !== "tail", hem = o.hem ?? 0.13;
        p.use("oak", o.wood || 0x7a6248), p.turn([[0.034, 0], [0.024, h]], 6), p.use(o.tipStuff || "gilt", 0xb48f45), p.at(0, h, 0, () => p.turn([[0.012, 0], [0.036, 0.05], [0, 0.15]], 6));
        const strip = (a, b) => p.grid(p.far ? 4 : 9, 1, (u, v, g) => { const t = a + (b - a) * v, q = tri ? 1 - 0.94 * u : 1, L = l * (tri ? 1 : 1 - (1 - Math.abs(t * 2 - 1)) * 0.22); S.wave = Math.min(1, 0.1 + u * 0.9); g.x = 0.02 + u * L, g.y = -0.03 - (tri ? 0.5 * H * (1 - q) * 0.75 + t * H * q : t * H) - u * u * 0.05 * l, g.z = 0.05 * Math.sin(u * 5), g.u = u * l, g.v = t * H; }, { flip: true });
        p.at(0, h - 0.02, 0, o.turn ?? 0.6, () => { p.use("cloth", 0xe6e0d2, { dye: 1, vary: 0 }), strip(hem, 1 - hem), p.use("cloth", o.hem2 || 0xd3c08e, { vary: 0 }), strip(0, hem), strip(1 - hem, 1); });
        S.wave = 0;
      }); return p;
    },
    // Trunks laid in a heap, l long: n in the lowest row
    twBLogs(p, l, n = 3, r = 0.12, o = {}) { p.keep(() => { for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) { const z = (i - (n - j - 1) / 2) * r * 2.02, y = r + j * r * 1.74, q = r * (0.9 + 0.16 * p.rnd()), L = l * (0.9 + 0.14 * p.rnd()), m = p.far ? 5 : 8; p.at(-L / 2, y, z, () => p.lean(0, -Mt, () => { p.use("oak", o.hex || 0x8a7354), p.piece(), p.turn([[q, 0], [q * 0.94, L]], m, { cap: false }), p.use("oak", 0xba9a6c), p.at(0, L, 0, () => p.turn([[q * 0.94, 0], [0, 0.002]], m)); })); } }); return p; },
    // The barrow of China: one great wheel in the middle, the load on both sides
    twBBarrow(p, hex = 0xb39a66) { p.keep(() => { p.use("oak", 0x7d664b); for (const e of be) p.beam([e * 0.13, 0.36, 0.45], [e * 0.24, 0.50, -0.85], 0.045), p.beam([e * 0.18, 0.40, -0.35], [e * 0.2, 0, -0.42], 0.04), p.box(e * 0.24, 0.40, 0.05, 0.24, 0.035, 0.66, "lrfbtu"); p.at(0, 0.32, 0.12, Mt, () => p.wheel(0.32)); p.use("cloth", hex, { vary: 0.1 }); for (const e of be) p.at(e * 0.25, 0.43, 0.05, () => p.loft([[0, -0.28, 0.10, 0.06], [0.10, -0.12, 0.13, 0.11], [0.10, 0.14, 0.13, 0.11], [0, 0.30, 0.10, 0.06]].map(([y, z, w, h]) => [0.09 + y * 0.2, z, w, h]), p.far ? 5 : 8)); }); return p; },
    // The filling of a window: a screen over a warm dark room, or over paper. style, gap, hex: the screen; pane: [stuff, hex, opt]; shutters: army coloured leaves at both sides (dye), leaves of wood with bare
    twBNet(p, w, h, o = {}) {
      p.keep(() => {
        let pane = o.pane || ["plaster", 0x4b3c2c, { ao: 0.75, vary: 0 }]; const d = o.deep ?? 0.12; if (p.far) pane = [pane[0], twMix(pane[1], o.hex || twBCedar, 0.34), pane[2]]; p.use(...pane), p.quad([-w / 2, 0, 0.002], [w / 2, 0, 0.002], [w / 2, h, 0.002], [-w / 2, h, 0.002]);
        p.far ? (p.use(o.stuff || "oak", o.hex || twBCedar), p.box(0, 0, 0.02, w, 0.035, 0.03, "f"), p.box(0, h - 0.035, 0.02, w, 0.035, 0.03, "f"), (w > 0.5 ? [-0.25, 0, 0.25] : [0]).forEach((x) => p.box(x * w, 0, 0.015, 0.03, h, 0.03, "f")), be.forEach((e) => p.box(e * (w / 2 - 0.02), 0, 0.015, 0.045, h, 0.03, "f"))) : p.at(0, 0, 0.01, () => p.lattice(w, h, { style: o.style || "grid", gap: o.gap || 0.075, t: o.t || 0.016, hex: o.hex || twBCedar, stuff: o.stuff, frame: 0.03 }));
        if (o.sill) p.use(...o.sill), p.box(0, -0.055, d + 0.03, w + 0.12, 0.055, 0.10, "lrftu");
        if (o.shutters) for (const s of be) { const lw = w * 0.52; p.use("board", o.bare ? 0x7a6246 : 0xe0d8c6, { dye: o.bare ? 0 : 0.92 }), p.box(s * (w / 2 + lw / 2 + 0.01), 0, d + 0.02, lw, h, 0.03, "lrftu"); if (!p.far) { p.use("oak", twBCedar); for (const y of [0.16, 0.76]) p.box(s * (w / 2 + lw / 2 + 0.01), h * y, d + 0.038, lw * 0.9, 0.035, 0.012, "f"); } }
      }); return p;
    },
    // A rug or cloth hung over a parapet, w wide: h down the outside; the wall's outer face at z 0, its top at y 0
    twBRug(p, w, h, o = {}) {
      p.keep(() => {
        const S = p.state, t = o.t || 0.14, sheet = (x0, x1, a, b, col, dye, z) => { p.use("cloth", col, { dye, vary: 0 }); p.grid(p.far ? 1 : 3, p.far ? 1 : 5, (u, v, g) => { const y = -(a + (b - a) * v); S.wave = 0.05 * (a + (b - a) * v) / h; g.x = x0 + (x1 - x0) * u, g.y = y, g.z = z + 0.012 * Math.sin(u * 4 + y * 3), g.u = g.x, g.v = y; }, { flip: true }); };
        p.use("cloth", 0xe0d8c6, { dye: o.dye ?? 0.92, vary: 0 }), p.quad([-w / 2, 0.02, 0.02], [w / 2, 0.02, 0.02], [w / 2, 0.02, -t - 0.02], [-w / 2, 0.02, -t - 0.02]), p.quad([w / 2, 0.02, -t - 0.02], [-w / 2, 0.02, -t - 0.02], [-w / 2, -h * 0.3, -t - 0.02], [w / 2, -h * 0.3, -t - 0.02]);
        sheet(-w / 2, w / 2, -0.02, h, 0xe0d8c6, o.dye ?? 0.92, 0.02);
        const c = o.hex || 0xcbb68c; if (!p.far) { sheet(-w / 2 + 0.04, -w / 2 + 0.075, 0.05, h - 0.05, c, 0, 0.028), sheet(w / 2 - 0.075, w / 2 - 0.04, 0.05, h - 0.05, c, 0, 0.028); for (let i = 0; i < (o.n || 2); i++) p.at(0, -h * (i + 0.6) / ((o.n || 2) + 0.2), 0.032, () => { p.use("cloth", c, { vary: 0 }); const r = Math.min(w * 0.24, h * 0.16); p.poly([[0, -r, 0], [r, 0, 0], [0, r, 0], [-r, 0, 0]], [0, 0, 1]), p.use("cloth", 0x6e2f26, { vary: 0 }), p.poly([[0, -r * 0.5, 0.004], [r * 0.5, 0, 0.004], [0, r * 0.5, 0.004], [-r * 0.5, 0, 0.004]], [0, 0, 1]); }); } else { sheet(-w / 2, -w / 2 + 0.05, 0, h, c, 0, 0.026), sheet(w / 2 - 0.05, w / 2, 0, h, c, 0, 0.026), p.use("cloth", twMix(c, 0x6e2f26, 0.3), { vary: 0 }); for (let i = 0; i < (o.n || 2); i++) { const r = Math.min(w * 0.24, h * 0.16), y = -h * (i + 0.6) / ((o.n || 2) + 0.2); p.poly([[0, y - r, 0.034], [r, y, 0.034], [0, y + r, 0.034], [-r, y, 0.034]], [0, 0, 1]); } }
        p.use("cloth", c, { vary: 0 }), p.box(0, -h - 0.035, 0.03, w * 0.96, 0.04, 0.006, "f"); S.wave = 0;
      }); return p;
    },
  });
