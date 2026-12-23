  // ===== China builds: towers, walls and the crafts =====
  // Heights and places where men stand: docs/ARCHITECTURE.md
  function twBjFloor(p, w, d, a) { p.keep(() => { a === 1 ? p.use("board", 0x8f7a5a) : p.use("cobble", a === 2 ? 0xa89873 : 0x97938a, { vary: 0.03 }); const n = p.far ? 1 : 3; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p.box(-w / 2 + (i + 0.5) * w / n, -0.05, -d / 2 + (j + 0.5) * d / n, w / n, 0.05, d / n, "t"); }); }
  // A cloth of the army hung from a rod, w wide and h long, the pen at its upper edge
  function twBjCloth(p, w, h) { p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -h, 0.02, w, h, 0.02, "lrfb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -h - 0.06, 0.02, w, 0.07, 0.022, "f"), p.box(0, -0.12, 0.02, w, 0.06, 0.022, "f"), p.use("oak", 0x7a3a2c), p.box(0, -0.03, 0.02, w + 0.1, 0.05, 0.05, "lrfbt"); if (!p.far) { const r = w * 0.34; p.use("cloth", 0xcdb070, { vary: 0 }), p.at(0, -h / 2, 0.034, () => p.poly([[0, -r, 0], [r, 0, 0], [0, r, 0], [-r, 0, 0]], [0, 0, 1])); } }); }
  // A small window of an arrow tower: a brick reveal, a painted shutter with a round eye
  function twBjPort(x, y, w = 0.24, h = 0.28) { return { x, y, w, h, deep: 0.07, as: "twBPort" }; }
  twKit.twBPort = (p, w, h) => { p.keep(() => { p.use("board", 0xe0d8c6, { dye: 0.9 }), p.quad([-w / 2, 0, 0.004], [w / 2, 0, 0.004], [w / 2, h, 0.004], [-w / 2, h, 0.004]); if (!p.far) p.use("lacquer", twBRed), p.sides && [[-w / 2 + 0.015, 0.03, h], [w / 2 - 0.015, 0.03, h]].forEach(([x, b, H]) => p.box(x, 0, 0.006, b, H, 0.012, "f")), p.use("plaster", 0x15120f, { ao: 0.6 }), p.at(0, h * 0.5, 0.012, () => p.lean(Mt, 0, () => p.turn([[Math.min(w, h) * 0.24, 0], [0, 0.0006]], 8))); }); };
  // A battered wall of brick with its painted shutters; from afar they lie on the wall instead of in it
  function twBjPortWall(p, l, h, lean, ports, rest = []) {
    p.wall(l, h, { lean, open: p.far ? rest : [...rest, ...ports] }); if (p.far) p.keep(() => { p.use("board", 0xb9b0a0, { dye: 0.86 }); for (const q of ports) p.box(q.x * (1 - 2 * lean / l * q.y / h), q.y, 0.01 - lean * (q.y + q.h * 0.4) / h, q.w, q.h, 0.02, "f"); });
  }
  // The skirt of tiles that runs round a tower under its battlement; the wall is w by d, the upper edge at y 0
  function twBjHem(p, w, d, out, fall, o = {}) { p.keep(() => { p.use(...(o.green ? ["glaze", twBGreen, { dye: 0 }] : twBjTile)), p.tkSkirt(w, d, { out, fall, lift: 0.09, style: "tube", pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, ridgeWide: 0.10, ridgeHigh: 0.09, gap: 0.3, ...o }); }); }
  function twBjTower(p, o) {
    const a = o.age, D = 3.6, W = 2.3, cloth = () => { for (const q of [0, Mt]) p.at(0, 0, 0, q, () => a < 3 ? p.at(0, D + 0.3, 1.46, () => twBjCloth(p, 0.44, 1.4)) : p.at(0, 3.08, 1.26, () => twBjCloth(p, 0.42, 1.25))); };
    if (a === 1) {
      // Four leaning trunks on a foot of beaten earth, a platform behind mats of bamboo
      p.use("mud", 0xa88c64), p.sides(2.3, 2.3, (l, k) => p.wall(l, 1.42, { lean: 0.10, open: k === 0 ? [twBjDoor(1, 0, 0.66, 1.2)] : [] })), p.box(0, 1.40, 0, 2.1, 0.03, 2.1, "t"), p.keep(() => { p.use("rubble", 0x9a9181), p.foot(2.3, 2.3, 0.26, 0.06, 0.72); });
      p.use("oak", 0x6b563e); for (const s of be) for (const t of be) p.beam([s * 1.02, 1.3, t * 1.02], [s * 1.16, D, t * 1.16], 0.17); p.sides(2.1, 2.1, () => { p.beam([-0.98, 1.5, 0.03], [1.05, 3.2, 0.10], 0.08), p.beam([0.98, 1.5, 0.0], [-1.05, 3.2, 0.06], 0.08); }); for (const z of [-1.1, 0, 1.1]) p.box(0, D - 0.32, z, 2.9, 0.16, 0.14, "lrfbu");
      p.use("board", 0x86705a), p.box(0, D - 0.16, 0, 2.9, 0.16, 2.9, "lrfbu"), p.at(0, D, 0, () => { twBjFloor(p, 2.86, 2.86, 1); p.sides(2.9, 2.9, (l) => { p.use("thatch", 0xa8945c, { vary: 0.04 }), p.box(0, -0.12, -0.03, l, 0.34, 0.05, "lrfbt"); const n = 4, b = l / n; for (let i = 0; i < n; i++) p.box(-l / 2 + (i + 0.5) * b, 0.2, -0.03, b * 0.66, 0.24, 0.05, "lrfbt"); p.use("oak", 0x9a8656); for (const y of [-0.08, 0.14]) p.box(0, y, -0.03, l + 0.08, 0.05, 0.10, "lrfbtu"); if (!p.far) for (let i = 0; i <= n; i++) p.box(-l / 2 + i * b, -0.12, 0.0, 0.05, 0.42, 0.05, "lrfbt"); }); });
    } else if (a === 2) {
      // Beaten earth in layers, leaning in as it goes up; a head of brick
      const lean = 0.17, H = 3.05; p.use("mud", 0xb29b73), p.room(W, W, H, (l, k) => k === 0 ? [twBjDoor(2, 0, 0.66, 1.24), twBjPort(0, 2.1, 0.3, 0.34)] : [twBjPort(-0.4, 1.35), twBjPort(0.4, 2.1)], { lean });
      p.keep(() => { p.use("mud", 0x937c56); const n = p.far ? 5 : 11; for (let i = 1; i < n; i++) { const y = H * i / n, w = W - 2 * lean * y / H; p.sides(w, w, (l, k) => { if (k === 0 && y < 1.4) { for (const s of be) p.box(s * (l / 4 + 0.2), y, 0.003, l / 2 - 0.42, 0.035, 0.012, "f"); } else p.box(0, y, 0.003, l, 0.035, 0.012, "f"); }); } p.use(...twBjBrick), p.foot(W, W, 0.36, 0.07, 0.72); });
      p.use(...twBjBrick), p.box(0, H - 0.02, 0, 2.2, 0.14, 2.2, "lrfbu"), p.box(0, H + 0.12, 0, 2.5, 0.14, 2.5, "lrfbu"), p.box(0, H + 0.26, 0, 2.9, D - H - 0.26, 2.9, "lrfbu"); p.at(0, D, 0, () => { twBjFloor(p, 2.86, 2.86, 2); p.sides(2.9, 2.9, (l) => { p.use(...twBjBrick), p.twBTeeth(l, { n: 5 }); }); });
    } else {
      // Grey brick on stone, painted shutters in rows, a skirt of tiles under the battlement; later a second skirt and two small pavilions
      const w2 = 2.62, lean = (W + 0.12 - w2) / 2; p.use(...twBjBrick), p.sides(2.62, 2.62, (l, k) => twBjPortWall(p, l, 3.28, 0.09, [...[-0.62, 0.62].map((x) => twBjPort(x, 1.62)), ...(k < 2 ? [-0.72, 0.72] : [-0.72, 0, 0.72]).map((x) => twBjPort(x, 2.52))], k === 0 ? [twBjDoor(3, 0, 0.72, 1.28, { arch: "round", deep: 0.16 })] : []));
      p.keep(() => { p.use("ashlar", 0xaaa394), p.foot(2.62, 2.62, 0.52, 0.07, 0.86); if (a === 4) p.use("ashlar", 0xb5ae9e), p.sides(2.56, 2.56, (l) => p.box(0, 2.24, 0.0, l + 0.04, 0.10, 0.07, "ftu")); });
      p.at(0, 3.42, 0, () => twBjHem(p, 2.46, 2.46, 0.40, 0.24)); if (a === 4) p.at(0, 1.62 + 0.62, 0, () => 0);
      p.use(...twBjBrick), p.box(0, 3.28, 0, 2.5, 0.2, 2.5, "lrfb"), p.box(0, 3.42, 0, 2.9, 0.18, 2.9, "lrfbu"), p.keep(() => { p.use("ashlar", 0xb5ae9e), p.box(0, D - 0.07, 0, 2.95, 0.07, 2.95, "lrfbu"); }); p.at(0, D, 0, () => { twBjFloor(p, 2.86, 2.86, a); p.sides(2.9, 2.9, (l) => { p.use(...twBjBrick), p.twBTeeth(l, { n: 5 }); }); });
      if (a === 4) for (const s of be) p.at(s * 1.17, D, -1.17, () => { p.use(...twBjBrick), p.box(0, 0, 0, 0.56, 0.5, 0.56, "lrfbt"), p.at(0, 0.5, 0, () => twBjKiosk(p, 0.42, 0.62, 4, { r: 0.04, rise: 0.42, eave: 0.18, tipSize: 0.5 })); });
    }
    cloth(); p.at(0, D, 0, () => { p.at(0, 0, -0.1, () => p.trapdoor(0.42)), p.at(1.1, 0, 1.1, () => p.quiver()), p.at(-1.1, 0, 1.1, () => p.stones(6, 0.075)); a < 4 ? p.at(-1.2, 0, -1.2, () => p.twBFlag(1.9, 1.2, { wood: 0x7a3a2c, hem2: 0xcdb070 })) : p.at(-1.17, 1.5, -1.17, () => p.twBFlag(1.0, 1.0, { wood: 0x7a3a2c, hem2: 0xcdb070 })); a < 4 && p.at(1.14, 0, -1.14, () => p.brazier()); });
    p.height = a === 4 ? 5.5 : 5.2;
  }
  function twBjKeep(p, o) {
    // The citadel: like the arrow towers of the northern walls, grey brick with rows of painted shutters, a skirt of tiles, four corner towers under lifted roofs
    const a = Math.max(3, o.age), D = 4.25, W = 4.5, H = D - 0.33, ports = (l, x, no) => [1.32, 2.12, 2.92].flatMap((y, i) => x.filter((q) => !(no && i < 2 && Math.abs(q) < 0.8)).map((q) => twBjPort(q, y, 0.27, 0.32)));
    p.use(...twBjBrick), p.sides(W, W, (l, k) => twBjPortWall(p, l, H, 0.13, ports(l, [-1.26, -0.63, 0, 0.63, 1.26], k === 0), k === 0 ? [{ x: 0, y: 0, w: 1.02, h: 1.68, arch: "round", deep: 0.24, as: "door", dye: 0.95, leaves: 2, frameHex: twBRed, step: false }] : []));
    p.keep(() => { p.use("ashlar", 0xaaa394), p.foot(W, W, 0.72, 0.09, 1.3); });
    // the gate: a ring of stone, a name board, a small roof of its own
    p.at(0, 0, W / 2, () => { p.keep(() => { p.use("ashlar", 0xb5ae9e); p.at(0, 0, 0.004, () => p.tkFrame(1.02, 1.68, { arch: "round", t: 0.14, out: 0.06 })); p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(0, 1.92, 0.02, 0.86, 0.26, 0.06, "lrftu"), p.use("gilt", 0x9a7c3e), p.box(0, 1.97, 0.055, 0.62, 0.15, 0.012, "f"); }); p.at(0, 2.42, -0.06, () => { p.use(...twBjTile), p.tkPent(1.7, { out: 0.36, fall: 0.2, style: "tube", pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, gap: 0.3 }); }); });
    p.at(0, H + 0.06, 0, () => twBjHem(p, W - 0.28, W - 0.28, 0.50, 0.30, { pitch: 0.215, tall: 0.3 }));
    p.use(...twBjBrick), p.box(0, H - 0.02, 0, W - 0.26, 0.16, W - 0.26, "lrfb"), p.box(0, H + 0.10, 0, 4.8, D - H - 0.10, 4.8, "lrfbu"), p.keep(() => { p.use("ashlar", 0xb5ae9e), p.box(0, D - 0.07, 0, 4.84, 0.07, 4.84, "lrfbu"); });
    p.at(0, D, 0, () => { p.twBPaved(4.74, ["brick", 0x8c887f, { vary: 0.03 }], 0xa8a294); p.sides(4.8, 4.8, (l) => { p.use(...twBjBrick), p.twBTeeth(l - 1.7, { n: 6, t: 0.19 }); }); });
    for (const s of be) for (const t of be) p.at(s * 2.03, 0, t * 2.03, () => {
      const w = 0.94, h = o.civic ? D : D + (t < 0 ? 0.62 : 0.34); p.use(...twBjBrick), p.sides(w, w, (l, k) => k === (t > 0 ? 0 : 2) || k === (s > 0 ? 1 : 3) ? twBjPortWall(p, l, h, 0, [twBjPort(0, 1.7, 0.22, 0.28), twBjPort(0, 2.6, 0.22, 0.28)]) : p.box(0, 0, 0, l, h, 0.01, "f")), p.box(0, h - 0.01, 0, w, 0.012, w, "t");
      p.keep(() => { p.use("ashlar", 0xaaa394), p.box(0, 0, 0, w + 0.12, 0.80, w + 0.12, "lrfbt", w + 0.03, w + 0.03), p.use("ashlar", 0xb5ae9e), p.box(0, h - 0.08, 0, w + 0.08, 0.09, w + 0.08, "lrfbtu"); });
      if (o.civic) p.at(0, h, 0, () => p.sides(w, w, (l) => { p.use(...twBjBrick), p.twBTeeth(l, { n: 2, low: 0.14, high: 0.2, t: 0.12 }); }));
      else if (t < 0 || a > 3) { p.at(0, h, 0, () => twBjKiosk(p, w - 0.18, t < 0 ? 0.86 : 0.66, a, { r: 0.05, rail: "frbl", rise: 0.62, eave: 0.24 })); if (t < 0) p.at(0, h + 1.36, 0, () => p.twBFlag(1.25, 1.25, { wood: 0x7a3a2c, hem2: 0xcdb070 })); }
      else p.at(0, h, 0, () => p.sides(w, w, (l) => { p.use(...twBjBrick), p.twBTeeth(l, { n: 2, low: 0.14, high: 0.2, t: 0.12 }); }));
    });
    for (const q of [0, Mt]) for (const e of be) p.at(0, 0, 0, q, () => p.at(e * 0.945, 3.56, W / 2 - 0.06, () => twBjCloth(p, 0.33, 1.5)));
    if (o.civic) { p.keep(() => { for (const s of be) p.at(s * 1.8633, 0, 2.627, () => { p.use("iron", twIron), p.beam([0, 1.84, -0.24], [0, 2.02, 0], 0.035), p.at(0, 1.96, 0, () => p.turn([[0.03, 0], [0.12, 0.08], [0.13, 0.2], [0.10, 0.2]], 8, { cap: false })), p.use("ember", 0x5a2a18), p.at(0, 2.12, 0, () => p.turn([[0.10, 0], [0.06, 0.07], [0, 0.10]], 7)); }); }); p.braziers = true; }
    p.at(0, D, 0, () => { p.at(0, 0, 0.98, () => p.trapdoor(0.46)), p.at(1.98, 0, -0.35, () => p.quiver()), p.at(-1.98, 0, -0.4, () => p.stones(8, 0.085)), p.at(1.98, 0, -0.75, () => p.quiver()), p.at(-1.96, 0, -0.95, () => p.brazier()), p.at(1.94, 0, 1.12, () => p.twBUrn(0.42, "vat")), p.twBGear(); });
    p.height = o.civic ? 5.4 : 6.6;
  }
  function twBjWallTile(p, o) {
    const a = o.age, D = 2.5, st = a === 2 ? ["mud", 0xb29b73, { run: 1 }] : [...twBjBrick, { run: 1 }], brick = [...twBjBrick, { run: 1 }];
    twBWallTile(p, o, { stuff: st, floor: ["cobble", a === 2 ? 0xa89873 : 0x97938a, { run: 1 }], teeth: (w, n) => { p.use(...brick), p.twBTeeth(w, { n: p.far && n > 1 ? 2 : n, t: 0.16, gap: n > 1 ? 0.12 : 0.1 }); },
      sign: () => p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -0.98, 0.015, 0.40, 1.12, 0.02, "lrfb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -1.04, 0.015, 0.40, 0.07, 0.022, "f"), p.box(0, 0.06, 0.015, 0.40, 0.05, 0.022, "f"); }),
      face: (k, sign) => {
        p.wall(1, D, { step: 0.7 });
        if (a === 2) { p.box(0, 0, 0, 1, D - 0.2, 0.10, "f", 1, 0.02); p.keep(() => { p.use("mud", 0x937c56, { run: 1 }); const n = p.far ? 4 : 8; for (let i = 1; i < n; i++) { const y = (D - 0.2) * i / n; p.box(0, y, 0.052 - 0.04 * i / n, 1, 0.035, 0.012, "f"); } p.use(...brick), p.box(0, 0, 0, 1, 0.34, 0.16, "ft"), p.box(0, D - 0.22, 0.02, 1, 0.20, 0.10, "fu"); }); }
        else p.keep(() => { p.use(...st), p.box(0, 0, 0, 1, 1.5, 0.12, "f", 1, 0.0), p.use("ashlar", a === 4 ? 0xb5ae9e : 0xa39d8f, { run: 1 }), p.box(0, 0, 0, 1, a === 4 ? 0.72 : 0.46, 0.18, "ft", 1, 0.11), p.box(0, D - 0.10, 0.03, 1, 0.08, 0.10, "ftu"); if (a === 4 && !sign) p.use("ashlar", 0xb5ae9e), p.box(0, D - 0.34, 0.03, 0.16, 0.10, 0.26, "lrftu"); });
      } });
  }
  function twBjPalisade(p, o) {
    // Stems of bamboo as thick as an arm, cut slantwise, bound with rope, and shields of plaited mats
    const D = 1.9, stem = (x, z, h) => { p.use("oak", p.pick([0x9a9355, 0x8c8a4c, 0xa89b5e])), p.at(x, 0, z, p.rnd() * 6, () => { const n = p.far ? 4 : 6, r = 0.068 + 0.012 * p.rnd(); p.far ? p.turn([[r, 0], [r * 0.9, h], [0.004, h + 0.17]], n) : p.turn([...Array.from({ length: 6 }, (_, i) => [r * (i % 2 ? 1.0 : 1.10) * (1 - 0.02 * i), h * i / 5]), [0.004, h + 0.17]], n); }); };
    twBFenceTile(p, o, { deck: 0x9a835e, post: 0x7d6a48, arm: () => { for (let i = 0; i < 4; i++) stem(-0.26 + i * 0.16, 0, D + 0.24); }, side: (k) => {
      const n = p.far ? 5 : 7; for (let i = 0; i < n; i++) stem(-0.5 + (i + 0.5) / n, 0.45, D + 0.18 + 0.16 * p.rnd());
      p.use("cloth", 0x8a7448, { vary: 0 }); for (const y of [0.62, 1.45]) p.box(0, y, 0.53, 1, 0.06, 0.03, "ftu"); p.use("oak", 0x7d6a48), p.box(0, 1.42, 0.35, 1, 0.09, 0.07, "fbtu"); if (k === 0 || k === 1) p.beam([0.38, 0, 0.84], [0.30, 1.3, 0.50], 0.06);
      if (o.v && k < 2) p.at(0, D + 0.12, 0.56, () => p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -0.84, 0, 0.40, 0.84, 0.02, "lrfb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -0.9, 0, 0.40, 0.07, 0.022, "f"); }));
    } });
  }
  function twBjGate(p, o) {
    const a = Math.max(2, o.age), D = 2.85, st = a === 2 ? ["mud", 0xb29b73] : twBjBrick, stone = ["ashlar", a === 4 ? 0xb5ae9e : 0xa39d8f];
    twBGateTile(p, o, { stuff: st, foot: a === 2 ? twBjBrick : stone, trim: stone, ring: a === 2 ? twBjBrick : stone, floor: ["cobble", a === 2 ? 0xa89873 : 0x97938a], teeth: (w, n) => { p.use(...twBjBrick), p.twBTeeth(w, { n, t: 0.15, gap: 0.10 }); }, iron: ["lacquer", 0x6d2f26], wood: 0x55402f,
      sign: () => p.at(0, 0.30, 0.01, () => p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -1.4, 0.015, 0.44, 1.40, 0.02, "lrfb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -1.46, 0.015, 0.44, 0.07, 0.022, "f"); })),
      shoulder: (s, t, free) => { p.use(...st), p.box(0, 0, 0, 0.44, D - 0.02, 0.30, "lrfbt", 0.38, 0.22), p.use(...(a === 2 ? twBjBrick : stone)), p.box(0, 0, 0, 0.48, 0.46, 0.36, "lrfbt", 0.44, 0.31), p.box(0, D - 0.12, 0, 0.46, 0.12, 0.30, "lrfbtu"); if (free) p.use(...twBjBrick), p.box(0, D, 0, 0.34, 0.52, 0.26, "lrfb"), p.at(0, D + 0.52, 0, () => { p.use(...twBjTile), p.tkPointed(4, 0.14, 0.26, { style: "rows", pitch: 0.165, eave: 0.12, lift: 0.08, rafters: false, under: 0x5e4334, ridgeWide: 0.06, ridgeHigh: 0.05, tip: "ball", tipSize: 0.4 }); }); },
      front: (w, s, alone) => {
        // the eave over the arch, low enough to leave the battlement free
        p.at(0, D - 0.12, -0.02, () => { p.use(...twBjTile), p.tkPent(alone ? 0.94 : w, { out: 0.34, fall: 0.20, style: "tube", pitch: 0.165, tall: 0.24, rafters: false, under: 0x5e4334, gap: 0.3 }); });
        if (alone) p.keep(() => { p.use("board", 0xe0d8c6, { dye: 0.95 }), p.box(0, D - 0.62, 0.03, 0.62, 0.20, 0.05, "lrftu"), p.use("gilt", 0x9a7c3e), p.box(0, D - 0.58, 0.06, 0.42, 0.12, 0.012, "f"); });
      } });
    p.height = 3.8;
  }
  function twBjLookout(p, o) {
    const a = o.age, D = 3.3, wood = twBjWood(a);
    if (a < 3) {
      p.use("oak", a === 1 ? 0x9a9058 : 0x6a5038); for (const s of be) for (const t of be) p.beam([s * 0.74, 0, t * 0.74], [s * 0.46, D, t * 0.46], a === 1 ? 0.11 : 0.13); p.sides(1.0, 1.0, () => { p.beam([-0.62, 0.35, 0.16], [0.56, 1.55, 0.03], 0.06, 0.06, false), p.beam([0.62, 0.35, 0.16], [-0.56, 1.55, 0.03], 0.06, 0.06, false), p.box(0, 1.6, 0.02, 1.26, 0.07, 0.07, "fbtu"), p.beam([-0.52, 1.75, 0.0], [0.48, 3.05, -0.06], 0.06, 0.06, false); });
      if (a === 2) p.use("mud", 0xb29b73), p.box(0, 0, 0, 1.62, 0.9, 1.62, "lrfbt", 1.4, 1.4), p.use(...twBjBrick), p.box(0, 0, 0, 1.70, 0.24, 1.70, "lrfbt", 1.66, 1.66);
      p.use("board", 0x86705a), p.box(0, D - 0.10, 0, 1.36, 0.10, 1.36, "lrfbtu"), p.sides(1.32, 1.32, (l) => { p.use("thatch", 0xa8945c), p.box(0, D, -0.02, l, 0.40, 0.04, "lrfbt"), p.use("oak", 0x9a8656), p.box(0, D + 0.38, -0.02, l + 0.06, 0.05, 0.07, "lrfbtu"); });
      p.at(0, D, 0, () => twBjKiosk(p, 1.02, 1.34, a, { r: 0.05, rise: 0.75, eave: 0.32 })), p.at(0, 0, 0.80, () => p.lean(-0.12, 0, () => p.ladder(D, 0.32)));
    } else {
      // the beacon tower of the long wall, with its little house for the watch
      p.use(...twBjBrick), p.sides(1.6, 1.6, (l, k) => p.wall(l, D - 0.12, { lean: 0.16, open: k === 0 ? [twBjDoor(3, 0, 0.56, 1.16, { arch: "round", leaves: 1 }), twBjPort(0, 2.2)] : [twBjPort(0, 1.3), twBjPort(0, 2.2)] })), p.keep(() => { p.use("ashlar", 0xaaa394), p.foot(1.6, 1.6, 0.4, 0.06, 0.6), p.box(0, D - 0.14, 0, 1.46, 0.14, 1.46, "lrfbtu"); });
      p.at(0, D, 0, () => { p.sides(1.44, 1.44, (l) => { p.use(...twBjBrick), p.twBTeeth(l, { n: 3, t: 0.10, low: 0.18, high: 0.2 }); }); if (a === 4) { p.at(0, 0, 0, () => twBjKiosk(p, 0.98, 1.26, 4, { r: 0.055, rise: 0.62, eave: 0.36, tip: "none" })), p.at(0, 1.72, 0, () => { p.use("lacquer", twBRed), p.box(0, -0.12, 0, 0.5, 0.3, 0.5, "lrfb"), p.use(...twBjTile), p.at(0, 0.18, 0, () => p.tkPointed(4, 0.25, 0.42, { style: "tube", pitch: 0.165, tall: 0.24, eave: 0.24, lift: 0.14, rafters: false, under: 0x5e4334, ridgeWide: 0.09, ridgeHigh: 0.08, tip: "ball", tipSize: 0.6 })); }); } else p.at(0, 0, 0, () => twBjKiosk(p, 0.98, 1.3, 3, { r: 0.055, rise: 0.72, eave: 0.34 })); });
    }
    p.at(-0.62, D, -0.62, () => p.twBFlag(2.3, 1.05, { wood: 0x7a3a2c, hem2: 0xcdb070 })), p.at(0.62, D - 0.05, 0.70, 0.78, () => p.tkLantern({ kind: "paper", dye: 0.95, s: 0.34, hang: 0.06, tassel: true }));
    p.height = a === 4 ? 5.9 : 5.5;
  }

  // ----- Crafts and trade -----
  function twBjMill(p, o) {
    // The wheel of the salt coast: eight sails like those of a junk go round a standing axle, over an eight-sided mill house
    const a = o.age, wood = 0x7d664b, H = 1.36, r = 1.0, y0 = 2.06, y1 = 3.86;
    p.at(0, 0, 0.95, () => p.ground(2.6, 1.0, { stuff: "soil", hex: 0x927b57 }));
    p.at(0, 0, -0.12, () => {
      if (a > 1) p.use(...(a > 2 ? ["ashlar", 0xaaa394] : twBjBrick)), p.turn([[r * 1.2, 0], [r * 1.18, 0.12]], 8, { exact: true, from: Math.PI / 8 });
      p.use(...twBjWall(a)), p.tkBody(8, r, H, (l, k) => k === 0 ? [twBjDoor(a, 0, 0.58, 1.14, { leaves: 1 })] : k % 2 && k !== 4 ? [twBjWin(a, 0, 0.55, 0.40, 0.42)] : [], { posts: [a > 2 ? "lacquer" : "oak", twBjWood(a), 0.09] });
      p.at(0, H, 0, () => p.keep(() => { a === 1 ? p.use("thatch", 0x9a8a60) : p.use(...twBjTile); p.tkPointed(8, r, 0.62, a === 1 ? { style: "thatch", thick: 0.15, eave: 0.24, lift: 0, tip: "none", rafters: false } : { style: "tube", pitch: 0.18, tall: 0.24, eave: 0.28, lift: a > 2 ? 0.12 : 0.04, rafters: false, under: 0x5e4334, ridgeWide: 0.10, ridgeHigh: 0.09, tip: "none" }); }));
      // the frame that carries the head of the axle: two pairs of poles and a beam
      p.keep(() => { p.use("oak", wood); for (const s of be) { p.beam([s * 1.32, 0, -0.34], [s * 1.26, y1 + 0.12, 0], 0.10), p.beam([s * 1.32, 0, 0.34], [s * 1.26, y1 + 0.12, 0], 0.10), p.box(s * 1.30, 1.5, 0, 0.07, 0.07, 0.42, "lrfbtu"); } p.beam([-1.38, y1 + 0.14, 0], [1.38, y1 + 0.14, 0], 0.13), p.box(0, y1 + 0.04, 0, 0.26, 0.2, 0.26, "lrfbtu"); });
    });
    p.child("sails", [0, y0, -0.12], 0, (q) => q.lean(Mt, 0, () => {
      const h = y1 - y0, R = 0.94; q.use("oak", 0x6d553a), q.turn([[0.075, -0.35], [0.055, h]], 8);
      for (let i = 0; i < 8; i++) q.at(0, 0, 0, i / 8 * di, () => {
        q.use("oak", 0x7d664b); for (const y of [0.10, h - 0.12]) q.box(0, y, R / 2, 0.04, 0.05, R, "lrfbtu"); q.box(0, 0.06, R, 0.045, h - 0.12, 0.045, "lrfb");
        // a sail of matting with its battens, set aslant to the arm
        q.at(0, 0, R, 0.5, () => { const dye = i % 4 === 0; dye ? q.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }) : q.use("thatch", i % 2 ? 0xc2ab74 : 0xb39a62, { vary: 0.05 }); const n = q.far ? 2 : 5; q.grid(n, q.far ? 2 : 6, (u, v, g) => { g.x = 0.02 + 0.05 * Math.sin(u * Math.PI), g.y = 0.16 + (h - 0.34) * v, g.z = -0.44 + 0.62 * u, g.u = g.z, g.v = g.y; }); q.use("oak", 0x8f7a50); for (let j = 0; j < (q.far ? 3 : 6); j++) q.box(0.05, 0.18 + (h - 0.40) * j / (q.far ? 2 : 5), -0.13, 0.03, 0.03, 0.64, "lrfbtu"); });
      });
    })), p.kids[p.kids.length - 1].tilt = -Mt;
    p.at(0.95, 0, 1.18, 0.4, () => p.twBBarrow(0xc2ab74)), p.at(-0.72, 0, 1.12, () => p.sack({ hex: 0xc7b48c })), p.at(-0.98, 0, 0.98, () => p.sack()), p.at(-0.42, 0, 1.25, () => p.basket(0.18, 0xb8973e)), p.hens([[0.2, 1.3], [0.42, 1.05]]), a > 1 && p.at(-1.18, 0, 0.62, () => p.twBJar(0.44, 0x5f4a38, { lid: true }));
    p.at(-1.26, y1 + 0.14, -0.12, () => p.twBFlag(0.8, 0.8, { wood: 0x7a3a2c, hem2: 0xcdb070 }));
    p.height = 4.2;
  }
  function twBjMarket(p, o) {
    const a = Math.max(2, o.age);
    p.keep(() => { p.use(a > 2 ? "cobble" : "soil", a > 2 ? 0xa39d90 : 0x9a8460, { vary: 0 }), p.box(0, 0, 0.2, 3.7, 0.03, 3.3, "t"); });
    // the great shop: open to the street, a gallery above
    p.at(-0.1, 0, -1.18, () => {
      const w = 3.2, d = 1.15, h = 1.42, up = a > 2 ? 1.0 : 0; p.tkStack; const wood = twBjWood(a), st = ["plaster", a > 2 ? twBWhite : 0xcfc7b4];
      const front = (l, k) => { if (k !== 0) return; p.at(0, 0, 0, () => p.twBFront(l, h - 0.02, 4, { r: 0.07, hex: wood, beam: a > 2 ? null : ["oak", wood], gild: a > 2, back: 0.05, fill: (b, i) => { p.use("board", i % 2 ? 0x8a6a48 : 0xe0d8c6, { dye: i % 2 ? 0 : 0.9 }), p.box(0, 0, 0, b + 0.1, 0.5, 0.18, "lrft"); const L = [[0xa9713c, 0x7a4326], [0x9c8244, 0x5d7440], [0x7d3f2a, 0xb39a66], [0x35506b, 0x7a3a2c]][i]; i === 3 ? p.at(0, 0.5, 0, () => p.rolls(b * 0.8, 0.2, [0x35506b, 0x7a3a2c, 0xb39a66])) : L.forEach((c, j) => p.at((j - 0.5) * b * 0.46, 0.48, 0, () => { const m = p.far ? 5 : 9; p.use("thatch", 0xa8874e), p.turn([[0.10, 0], [0.14, 0.09]], m, { cap: false }), p.use("soil", c), p.at(0, 0.08, 0, () => p.turn([[0.135, 0], [0.03, 0.07], [0, 0.07]], m)); })); } })); };
      p.use(...st), p.sides(w, d, (l, k) => { p.use(...st), p.wall(l, h + up, { open: k === 0 ? [{ x: 0, y: 0, w: l - 0.12, h: h - 0.06, deep: 0.05, as: "none" }, ...(up ? [{ x: 0, y: h + 0.32, w: l - 0.5, h: 0.54, deep: 0.07, as: "twBNet", hex: wood, gap: 0.09, pane: ["paper", 0xb7a67e, { glow: 0.35, vary: 0 }] }] : [])] : k === 1 ? [twBjWin(a, 0, 0.6, 0.4, 0.44), ...(up ? [twBjWin(a, 0, h + 0.34, 0.4, 0.44)] : [])] : [] }); front(l, k); p.keep(() => { p.use(...twBjBrick), k && p.box(0, 0, 0.01, l, 0.34, 0.05, "ft"); }); });
      if (up) p.at(0, h + 0.22, d / 2, () => { p.use(...twBjTile), p.tkPent(w, { out: 0.42, fall: 0.24, style: "tube", pitch: 0.18, tall: 0.24, rafters: false, under: 0x5e4334, gap: 0.3 }); });
      p.at(0, h + up, 0, () => { p.use(...st), twBjRoof(p, w, d, a, { rise: 0.72, eave: 0.32, skirt: a > 3 ? 0.5 : 0, verge: 0.16, ends: a > 2 ? "owl" : "horn" }); });
      for (const x of [-1.2, -0.4, 0.4, 1.2]) p.at(x, h - 0.04, d / 2 + 0.36, () => p.tkLantern({ kind: "paper", dye: 0.95, s: 0.32, hang: 0.05, tassel: true }));
    });
    // stalls under mats and cloth
    p.tkSail([[-1.7, 1.45, 0.15], [-0.55, 1.45, 0.15], [-0.55, 1.25, 1.05], [-1.7, 1.25, 1.05]], { dye: 0.95, sag: 0.08, poles: [0, 1, 2, 3], ropes: false }), p.at(-1.12, 0, 0.62, () => p.stall(0.95)); p.tkSail([[0.72, 1.45, 0.0], [1.72, 1.45, 0.0], [1.72, 1.22, 0.85], [0.72, 1.22, 0.85]], { mat: true, sag: 0.08, poles: [0, 1, 2, 3], ropes: false }), p.at(1.22, 0, 0.42, () => p.stall(0.85));
    // the arch at the end of the street
    p.at(0.05, 0, 1.52, () => a > 2 ? p.twBArch(2.7, 1.72, 3, { cover: a > 3 ? ["glaze", 0x5d7046, { dye: 0 }] : twBjTile }) : twBjWicket(p, 2, { w: 1.3, h: 1.75, leaves: false }));
    p.at(-0.12, 0, 0.55, -0.5, () => p.twBBarrow(0xb39a66)), p.at(-1.5, 0, 1.52, () => p.twBJar(0.48, 0x5f4a38, { lid: true })), p.at(1.62, 0, 1.35, () => p.stores(3)), p.at(0.45, 0, 1.12, () => p.basket(0.17, 0xa9713c)), p.at(0.16, 0, 1.0, () => p.basket(0.15, 0x5d7440)); for (const x of [-1.72, 1.74]) p.at(x, 0, 1.68, () => p.tkStreamer(2.5, 0.28, { turn: 0.5 }));
    p.height = a > 2 ? 3.3 : 2.5;
  }
  function twBjFarm(p, o) {
    // Rice: flat fields under water between banks of earth, and the pump of pallets that lifts the water
    const a = o.age, W = 3.72, bank = (x, z, l, t) => p.at(x, 0, z, t, () => { p.use("turf", 0x7f8a4c), p.box(0, 0, 0, l, 0.13, 0.22, "lrfbt", l - 0.02, 0.12); });
    p.use("soil", 0x6f5c40, { vary: 0 }), p.box(0, 0, 0, W, 0.05, W, "lrfbt", W - 0.06, W - 0.06);
    const field = (cx, cz, w, d, fn) => { p.use("lacquer", 0x6f8480, { vary: 0, wear: 0 }), p.box(cx, 0.066, cz, w, 0.004, d, "t"), p.at(cx, 0.06, cz, () => fn(w - 0.2, d - 0.18)); };
    const rice = (list, h, o2) => (w, d) => { const n = Math.round(d / 0.27); for (let i = 0; i < n; i++) p.at(0, 0, -d / 2 + (i + 0.5) * d / n, () => twBCorn(p, w, h, list, { leaf: true, stuff: "turf", w: 0.05, gap: 0.13, ...o2 })); };
    field(0.78, -0.92, 1.98, 1.72, rice([0x98a84c, 0x8a9c44, 0xa8b058], 0.30)), field(-1.05, -0.92, 1.42, 1.72, rice([0xb7ab55, 0xc4b05c, 0xa8a24e], 0.34)), field(-0.62, 0.98, 2.28, 1.62, rice([0x86a050, 0x94aa58], 0.18, { gap: 0.17 }));
    field(1.35, 0.98, 0.85, 1.62, () => 0);
    bank(0, -W / 2 + 0.1, W, 0), bank(0, W / 2 - 0.1, W, 0), bank(0, 0.05, W, 0), bank(-W / 2 + 0.1, 0, W, Mt), bank(W / 2 - 0.1, 0, W, Mt), bank(-0.28, -0.9, 1.8, Mt), bank(0.72, 0.95, 1.7, Mt);
    // the pump: a trough lying aslant with its chain of pallets, a treading bar under a hat of straw
    p.at(1.32, 0.08, 0.72, 0.0, () => p.keep(() => { p.use("oak", 0x7d664b); for (const e of be) p.beam([e * 0.11, 0.06, 0.72], [e * 0.11, 0.52, -0.48], 0.03, 0.15); p.far || Array.from({ length: 7 }, (_, i) => p.box(0, 0.10 + i * 0.066, 0.62 - i * 0.17, 0.19, 0.13, 0.02, "fbt")); p.at(0, 0.6, -0.52, () => p.lean(0, Mt, () => p.turn([[0.05, -0.42], [0.05, 0.42]], 7))); for (const e of be) p.box(e * 0.40, 0, -0.52, 0.07, 1.35, 0.07, "lrfb"); p.box(0, 1.05, -0.52, 0.84, 0.05, 0.05, "fbtu"); p.use("thatch", 0xa8945c), p.at(0, 1.35, -0.52, () => p.tkPointed(4, 0.42, 0.34, { style: "thatch", thick: 0.09, eave: 0.16, lift: 0, tip: "none", rafters: false })); }));
    // a man of straw in an old coat of the army under a wide hat, ducks on the water
    p.at(-0.28, 0.1, -0.3, 0.3, () => p.keep(() => { p.use("oak", 0x9a8656), p.box(0, 0, 0, 0.045, 0.95, 0.045, "lrfb"), p.use("cloth", 0xcfc6b2, { dye: 0.9 }), p.at(0, 0.36, 0, () => p.turn([[0.16, 0], [0.09, 0.32], [0.03, 0.35]], 7, { cap: false })), p.beam([-0.28, 0.66, 0.01], [0.28, 0.66, 0.01], 0.09, 0.08), p.use("thatch", 0xc2ab74), p.at(0, 0.80, 0, () => p.turn([[0.22, 0], [0.20, 0.015], [0, 0.14]], 9)); }));
    p.keep(() => { for (const [x, z, t] of [[1.18, 1.42, 0.6], [1.52, 1.58, 2.4], [-1.4, 0.4, 1.2]]) p.at(x, 0.075, z, t, () => { p.use("cloth", 0xd8d2c4, { vary: 0 }), p.loft([[0.02, -0.10, 0.02, 0.02], [0.04, -0.03, 0.045, 0.04], [0.04, 0.04, 0.04, 0.04], [0.05, 0.09, 0.015, 0.02]], p.far ? 4 : 6), p.beam([0, 0.05, 0.07], [0, 0.12, 0.09], 0.025), p.box(0, 0.11, 0.10, 0.035, 0.035, 0.05, "lrfbt"); }); });
    a > 1 && p.at(-1.62, 0.08, 1.62, () => p.basket(0.17, 0x86a050)); if (a > 2) p.at(1.68, 0.05, -1.68, () => p.tkFig(1.05, { bare: true, r: 0.32, hex: 0x5d7440 })); if (a > 3) p.at(0.72, 0.1, 0.02, () => p.tkLantern({ kind: "stone", s: 0.55 }));
    p.height = 1.2;
  }
  function twBjSmith(p, o) {
    const a = Math.max(2, o.age), h = 1.52, w = 1.9, d = 1.35;
    p.at(0.1, 0, 0.75, () => p.ground(2.6, 1.4, { stuff: "soil", hex: 0x7d6a50 }));
    p.at(-0.42, 0, -0.68, () => {
      if (a > 2) p.use("ashlar", 0xaaa394), p.box(0, 0, 0.04, w + 0.16, 0.08, d + 0.2, "lrft");
      p.sides(w, d, (l, k) => { if (k < 2) return; p.use(...twBjWall(a, 1)), p.wall(l, h, {}), p.use(...twBjBrick), p.box(0, 0, 0.01, l, 0.4, 0.05, "ft"); }); for (const [x, z] of [[-w / 2, d / 2], [0, d / 2], [w / 2, d / 2], [w / 2, -d / 2]]) twBjPost(p, x, z, h, 0.065, a);
      p.keep(() => { p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : 0x6a5038), p.box(0, h - 0.15, d / 2, w, 0.15, 0.09, "fbu"), p.box(w / 2, h - 0.15, 0, 0.09, 0.15, d, "lru"); });
      // the hearth with its box bellows
      p.at(-0.42, 0, -0.32, () => { p.use(...twBjBrick), p.box(0, 0, 0, 0.8, 0.52, 0.55, "lrfbt"), p.use("ember", 0x7a3418, { glow: 0.8 }), p.box(0, 0.52, 0, 0.45, 0.03, 0.3, "t"), p.at(0, 0.54, 0, () => p.flames(0.3, 0.24)), p.use("board", 0x86694a), p.box(0.68, 0.12, 0, 0.48, 0.4, 0.36, "lrfbtu"), p.use("oak", 0x6b563e), p.beam([0.9, 0.34, 0], [1.14, 0.34, 0], 0.035); });
      p.at(0, h, 0, () => { p.use(...twBjWall(a, 1)), twBjRoof(p, w, d, a, { rise: 0.72, eave: 0.32, skirt: a > 3 ? 0.5 : 0, verge: 0.2 }); });
      // the raised lantern of the roof lets the smoke out
      p.at(-0.2, h + 0.56, 0, () => { p.use("oak", 0x4d3b2c), p.box(0, 0, 0, 0.62, 0.32, 0.36, "lrfb"), p.at(0, 0.32, 0, () => twBjRoof(p, 0.68, 0.36, a, { rise: 0.24, eave: 0.16, verge: 0.10, lift: 0, ends: "none", ridgeHigh: 0.09, ridgeWide: 0.10, rafters: false, tall: 0.2 })), p.smoke(0, 0.5, 0); });
      p.at(0.48, h - 0.16, d / 2 + 0.05, () => p.tkCurtain(0.86, 0.34, { n: 3, dye: 0.95 }));
    });
    // a new bell hangs in its frame
    p.at(1.12, 0, 0.12, 0.5, () => p.keep(() => { p.use("oak", twBjWood(a)); for (const e of be) p.box(e * 0.42, 0, 0, 0.09, 1.25, 0.09, "lrfb"), p.box(e * 0.42, 0, 0, 0.10, 0.08, 0.5, "lrfbt"); p.box(0, 1.18, 0, 1.08, 0.10, 0.11, "lrfbtu"), p.use("iron", 0x77765a, { ao: 0.9 }), p.at(0, 0.42, 0, () => p.turn([[0.27, 0], [0.24, 0.12], [0.21, 0.42], [0.12, 0.56], [0.03, 0.60]], p.far ? 8 : 15, { soft: true })), p.use("oak", 0x4d3b2c), p.beam([0, 1.0, 0], [0, 1.2, 0], 0.04); }));
    p.at(0.18, 0, 0.62, () => p.anvil()), p.at(0.82, 0, 0.98, 0.4, () => p.grindstone()), p.at(-0.55, 0, 0.72, () => p.twBUrn(0.46, "vat")), p.at(-1.2, 0, 0.78, 0.3, () => p.rack(0.7)), p.at(1.22, 0, -0.85, () => p.woodpile(0.5, 0.46)), p.at(0.35, 0, 1.18, () => p.basket(0.16, 0x2e2b28)); twBjPoles(p, [[-1.32, 1.25]], 2.3, 0.9);
    p.height = 2.7;
  }
  function twBjWorkshop(p, o) {
    // The arsenal: a high open hall, a bed crossbow on trestles, rockets in their basket
    const a = Math.max(3, o.age), h = 1.95, w = 3.2, d = 1.55;
    p.at(0, 0, 0.8, () => p.ground(3.6, 2.2, { stuff: "soil", hex: 0x8a7556 }));
    p.at(-0.12, 0, -0.92, () => {
      p.use("ashlar", 0xaaa394), p.box(0, 0, 0.04, w + 0.2, 0.10, d + 0.2, "lrft"); p.sides(w, d, (l, k) => { if (k === 0) return; p.use(...twBjBrick), p.wall(l, k === 1 ? 1.0 : h, {}); });
      for (let i = 0; i < 4; i++) twBjPost(p, -w / 2 + i * w / 3, d / 2, h, 0.08, a); twBjPost(p, w / 2, -d / 2, h, 0.08, a); p.keep(() => { p.use("lacquer", twBBeam), p.box(0, h - 0.18, d / 2, w, 0.18, 0.11, "fbu"), p.box(w / 2, h - 0.18, 0, 0.11, 0.18, d, "lru"); });
      p.at(0, h, 0, () => { p.use(...twBjBrick), twBjRoof(p, w, d, a, { rise: 0.98, eave: 0.38, skirt: 0.5, verge: 0.2, pitch: 0.18, gable: ["lacquer", 0x7a4032] }); });
      p.at(-0.95, 0.1, -0.1, () => p.table(1.0, 0.5)), p.at(0.1, 0.1, -0.35, () => p.rack(0.8)), p.at(1.0, 0.1, -0.35, () => p.planks(0.9, 0.55, 0.6)); for (const x of [-1.07, 0, 1.07]) p.at(x, h - 0.2, d / 2 + 0.07, () => p.keep(() => { p.use("cloth", 0xe2dccd, { dye: 0.95, vary: 0 }), p.box(0, -0.42, 0, 0.72, 0.42, 0.02, "fb"), p.use("cloth", 0xcdb070, { vary: 0 }), p.box(0, -0.47, 0, 0.72, 0.06, 0.022, "f"); }));
      a > 3 && p.at(0, h + 0.86, 0, () => { p.use("lacquer", twBRed), p.box(0, -0.2, 0, 1.0, 0.42, 0.42, "lrfb"), p.at(0, 0.22, 0, () => twBjRoof(p, 1.0, 0.42, a, { rise: 0.34, eave: 0.2, verge: 0.12, skirt: 0.5, ends: "horn", endSize: 0.14, ridgeHigh: 0.10, ridgeWide: 0.11, rafters: false })); });
    });
    // the bed crossbow
    p.at(-0.5, 0, 1.0, 0.2, () => p.keep(() => { p.use("oak", 0x8f7755); for (const s of be) p.box(s * 0.26, 0.5, 0, 0.09, 0.12, 1.5, "lrfbtu"), p.beam([s * 0.36, 0, 0.6], [s * 0.26, 0.55, 0.5], 0.08), p.beam([s * 0.36, 0, -0.6], [s * 0.26, 0.55, -0.5], 0.08); for (const z of [-0.6, 0, 0.6]) p.box(0, 0.52, z, 0.5, 0.08, 0.09, "fbtu"); p.box(0, 0.62, 0, 0.12, 0.08, 1.5, "lrfbt"); p.use("oak", 0x7a3a2c); for (const [z, l] of [[0.55, 0.85], [0.15, 0.7]]) for (const s of be) p.beam([0, 0.72, z], [s * l * 0.6, 0.74, z - 0.03], 0.075, 0.06), p.beam([s * l * 0.6, 0.74, z - 0.03], [s * l, 0.74, z - 0.2], 0.05, 0.04); p.use("cloth", 0xcbbf9c, { vary: 0 }); for (const s of be) p.beam([s * 0.85, 0.75, 0.35], [0, 0.72, -0.3], 0.016, 0.016, false); p.use("oak", 0x9a7a4a), p.beam([0, 0.73, -0.35], [0, 0.74, 0.95], 0.035), p.use("iron", 0x777b7e), p.at(0, 0.74, 0.95, () => p.lean(Mt, 0, () => p.turn([[0.05, 0], [0, 0.16]], 5))); }));
    // baskets of rockets, powder jars, bamboo, a barrow
    p.at(1.05, 0, 0.6, () => p.keep(() => { p.use("thatch", 0xa8874e), p.turn([[0.20, 0], [0.27, 0.62]], p.far ? 7 : 12, { cap: false }), p.use("cloth", 0x9c3d2c, { vary: 0.1 }); for (let i = 0; i < 9; i++) { const q = i * 2.4, r = 0.06 * Math.sqrt(i); p.beam([Math.cos(q) * r, 0.2, Math.sin(q) * r], [Math.cos(q) * r * 1.35, 0.86 + 0.06 * (i % 3), Math.sin(q) * r * 1.35], 0.055); } }));
    for (const [x, z, s] of [[1.52, 0.72, 0.44], [1.6, 1.05, 0.38], [1.32, 0.98, 0.36]]) p.at(x, 0, z, () => p.twBJar(s, 0x5f4a38, { lid: true })); p.at(0.75, 0, 1.45, 0.3, () => p.twBBarrow(0x8a7354)), p.at(-1.5, 0, 0.95, Mt, () => p.twBLogs(1.1, 3, 0.08, { hex: 0xa89b5e })), p.at(0.2, 0, 1.68, () => p.stones(6, 0.11)); twBjPoles(p, [[-1.7, 1.72], [1.7, 1.72]], 2.8, 1.0);
    p.height = a > 3 ? 3.6 : 3.1;
  }
  function twBjCamp(p, o) {
    const a = o.age;
    p.at(0.1, 0, 0.5, () => p.ground(2.6, 1.9, { stuff: "soil", hex: 0x8a7556 }));
    // an open shed for timber, the sawyers' trestle, bamboo in bundles
    p.at(-0.35, 0, -0.78, () => { const w = 2.05, d = 1.05, h = 1.42; for (const x of [-w / 2, 0, w / 2]) for (const z of be) twBjPost(p, x, z * d / 2, h, 0.06, a); p.keep(() => { p.use(a > 2 ? "lacquer" : "oak", a > 2 ? twBBeam : 0x6a5038); for (const z of be) p.box(0, h - 0.13, z * d / 2, w, 0.13, 0.08, "fbu"); }); p.use(...twBjWall(a, 1)), p.box(-w / 2, 0, 0, 0.08, h, d, "lrfb"), p.box(0, 0, -d / 2, w, h * 0.7, 0.07, "fbt"); p.at(0.42, 0, -0.08, () => p.twBLogs(1.05, 4, 0.12, { hex: 0x86694a })), p.at(-0.6, 0, 0, () => p.planks(0.7, 0.5, 0.7)); p.at(0, h, 0, () => { p.use(...twBjWall(a, 1)), twBjRoof(p, w, d, a, { rise: a === 1 ? 0.78 : 0.66, eave: 0.28, verge: 0.2, skirt: a > 3 ? 0.5 : 0 }); }); });
    p.at(-0.62, 0, 0.72, 0.15, () => p.keep(() => { p.use("oak", 0x7d664b); for (const s of be) p.beam([s * 0.45, 0, -0.24], [s * 0.45, 0.75, 0.13], 0.06), p.beam([s * 0.45, 0, 0.24], [s * 0.45, 0.75, -0.13], 0.06); p.use("oak", 0x9a7a50), p.at(-0.72, 0.66, 0, () => p.lean(0, -Mt, () => p.turn([[0.11, 0], [0.10, 1.45]], p.far ? 6 : 9))), p.use("oak", 0x6b563e), p.box(0.12, 0.36, 0, 0.04, 0.55, 0.05, "lrfbt"), p.beam([0.12, 0.88, -0.42], [0.12, 0.88, 0.42], 0.035), p.use("iron", 0x8a8d8e), p.box(0.12, 0.40, 0, 0.012, 0.05, 0.78, "lrfbtu"); }));
    p.at(1.18, 0, -0.55, () => p.keep(() => { p.use("oak", 0xa89b5e); for (let i = 0; i < (p.far ? 5 : 10); i++) p.beam([(p.rnd() - 0.5) * 0.5, 0, 0.32 * p.rnd()], [(p.rnd() - 0.5) * 0.34, 1.9 + 0.35 * p.rnd(), -0.12], 0.05); p.use("oak", 0x7d664b), p.box(0, 1.15, -0.12, 0.7, 0.06, 0.06, "lrfbtu"); for (const e of be) p.box(e * 0.32, 0, -0.14, 0.07, 1.25, 0.07, "lrfbt"); }));
    p.at(0.62, 0, 0.92, -0.4, () => p.twBBarrow(0x86694a)), p.at(1.22, 0, 0.42, () => p.basket(0.18, 0x86694a)), p.at(-1.32, 0, 1.12, () => p.stores(2)), p.at(0.05, 0, 1.28, 0.2, () => p.twBLogs(0.8, 2, 0.11, { hex: 0x86694a })); twBjPoles(p, [[1.32, 1.3]], 2.4, 0.95);
    p.height = 2.2;
  }
  function twBjMine(p, o) {
    const a = o.age, wood = twBjWood(a);
    p.at(0.1, 0, 0.7, () => p.ground(2.5, 1.4, { stuff: "soil", hex: 0x7d6e58 }));
    p.at(0.2, 0, -0.72, () => p.rock(2.6, 1.5, 1.85, { seed: 22 })), p.at(-0.80, 0, -0.62, () => p.rock(1.5, 1.5, 1.65, { seed: 25 })), p.at(1.08, 0, -0.30, () => p.rock(0.9, 1.1, 0.85, { seed: 28 }));
    // the mouth under a small roof
    p.at(-0.42, 0, 0.34, () => { p.keep(() => { p.use("plaster", 0x120f0c, { ao: 0.4 }), p.box(0, 0, -0.16, 0.92, 1.42, 0.04, "f"); if (a > 2) p.use(...twBjBrick), p.sides && [-0.58, 0.58].forEach((x) => p.box(x, 0, -0.1, 0.3, 1.5, 0.4, "lrfb")); p.use(a > 2 ? "lacquer" : "oak", wood); for (const e of be) p.box(e * 0.47, 0, 0.06, 0.13, 1.46, 0.13, "lrfb"); p.box(0, 1.34, 0.06, 1.18, 0.15, 0.14, "lrfbu"); }); p.at(0, 1.48, 0.04, () => twBjRoof(p, 1.12, 0.52, a, { rise: a === 1 ? 0.42 : 0.34, eave: 0.22, verge: 0.12, ends: a > 2 ? "horn" : "none", endSize: 0.15, ridgeHigh: 0.10, ridgeWide: 0.11, rafters: false, thick: 0.12 })); p.at(0, 1.32, 0.16, () => p.tkCurtain(0.76, 0.26, { n: 3, dye: 0.95 })); });
    // two men's windlass over the shaft, on a frame of bamboo
    p.at(0.82, 0, 0.62, -0.25, () => p.keep(() => { p.use(...(a > 1 ? twBjBrick : ["rubble", 0x9a9181])), p.sides(0.66, 0.66, (l) => p.box(0, 0, -0.05, l, 0.26, 0.1, "fbt")), p.use("plaster", 0x120f0c), p.box(0, 0.12, 0, 0.52, 0.01, 0.52, "t"), p.use("oak", 0x9a9058); for (const e of be) p.beam([e * 0.42, 0, -0.32], [e * 0.36, 1.35, 0], 0.06), p.beam([e * 0.42, 0, 0.32], [e * 0.36, 1.35, 0], 0.06); p.beam([-0.48, 1.32, 0], [0.48, 1.32, 0], 0.06), p.use("oak", 0x7d664b), p.at(0, 0.88, 0, () => p.lean(0, Mt, () => p.turn([[0.09, -0.36], [0.09, 0.36]], 8))), p.rope([0, 0.82, 0.08], [0, 0.36, 0.05], 0), p.at(0, 0.2, 0.05, () => p.basket(0.13, 0x77716a)); }));
    // the furnace, baskets on their pole, a barrow of ore
    p.at(-1.2, 0, 0.68, () => { p.use(...(a > 1 ? twBjBrick : ["mud", 0x9a7a55])), p.turn([[0.31, 0], [0.33, 0.35], [0.25, 0.78], [0.18, 0.95], [0.12, 0.95], [0.11, 0.85]], p.far ? 8 : 13, { cap: false }), p.use("ember", 0x7a3418, { glow: 0.75 }), p.at(0, 0.05, 0.31, () => p.box(0, 0, 0, 0.16, 0.18, 0.05, "f")), p.smoke(0, 1.05, 0); });
    p.at(0.05, 0, 1.22, 0.35, () => p.twBBarrow(0x7d7468)), p.at(-0.62, 0, 1.12, () => p.basket(0.18, 0x77716a)), p.at(-0.92, 0, 1.28, () => p.basket(0.16, 0xa0793c)), p.at(1.28, 0, 1.25, () => p.stones(9, 0.12, 0x7f7a70)); twBjPoles(p, [[1.38, -1.3]], 2.7, 1.0);
    p.height = 2.2;
  }
  twBook("jade", { tower: twBjTower, keep: twBjKeep, wall: twBjWallTile, palisade: twBjPalisade, gate: twBjGate, lookout: twBjLookout, mill: twBjMill, market: twBjMarket, farm: twBjFarm, smith: twBjSmith, workshop: twBjWorkshop, camp: twBjCamp, mine: twBjMine });
