  // ===== Living woods: leaves, boughs, bark, stumps =====
  // Everything on a tree is drawn by code when the game starts: one sheet of leaf sprays, boughs, fronds and bark (woSheet).
  // A crown is some sixty small cards of leaves that turn to the eye, lit as one round mass and dark inside.
  // Every card has a rank. As the camera pulls back the low ranks shrink away while the rest grow, so near, far and
  // clump meshes hold the same picture at the moment they change places.
  // View only: nothing here is read by the simulation.

  // ----- The sheet: 8 x 4 cells of 256 pixels. Grey takes the colour of the tree, anything coloured keeps its own. -----
  // Leaf cells are twigs seen from the side: the cut end at the bottom, the tip at the top, leaves laid like shingles.
  var woCells = ["oak0", "oak1", "oak2", "linden0", "linden1", "birch0", "birch1", "maple0", "maple1", "olive0", "olive1", "bloom0", "bloom1", "bloom2", "mass", "berry", "spruce0", "spruce1", "snow0", "snow1", "pine", "palm", "willow", "fern", "bark", "pale", "grass", "reeds", "flowers", "heath", "twigs0", "twigs1"];
  var woCell = Object.fromEntries(woCells.map((n, i) => [n, i])), woSize = 256, woCols = 8, woRows = 4, woLevels = 7;
  // The paintings of one kind of spray.
  var woSprays = { oak: 3, linden: 2, birch: 2, maple: 2, olive: 2, bloom: 3, spruce: 2, snow: 2, twigs: 2 };
  function woPaintCells(c) {
    const S = woSize, r = ji(90125), H = S / 2, TAU = Math.PI * 2;
    const grey = (l, a = 1) => { const v = Math.round(Ie(l, 0, 1) * 255); return a < 1 ? `rgba(${v},${v},${v},${a})` : `rgb(${v},${v},${v})`; };
    const cell = (name, draw) => {
      const i = woCell[name];
      c.save(), c.translate((i % woCols) * S, Math.floor(i / woCols) * S), c.beginPath(), c.rect(5, 5, S - 10, S - 10), c.clip(), c.lineCap = "round", c.lineJoin = "round", draw(), c.restore();
    };
    // One leaf: two halves, one a little darker, and a pale rib. Shapes: plain, lobed (oak), star (maple).
    const outline = (shape, L, w, side) => {
      c.moveTo(0, 0);
      if (shape === "lobed") for (let k = 1; k <= 3; k++) c.quadraticCurveTo(L * (k - 0.55) / 3.2, side * w * (0.75 + 0.5 * Math.sin(k)), L * k / 3.4, side * w * 0.36);
      else if (shape === "star") c.lineTo(L * 0.12, side * w * 1.05), c.lineTo(L * 0.36, side * w * 0.52), c.lineTo(L * 0.62, side * w * 0.95), c.lineTo(L * 0.66, side * w * 0.36);
      else c.quadraticCurveTo(L * 0.38, side * w * 1.5, L, 0);
      c.lineTo(L, 0), c.closePath();
    };
    const leaf = (x, y, a, L, w, l, shape) => {
      c.save(), c.translate(x, y), c.rotate(a);
      c.fillStyle = grey(l * 0.88), c.beginPath(), outline(shape, L, w, 1), c.fill();
      c.fillStyle = grey(l * 1.06), c.beginPath(), outline(shape, L, w, -1), c.fill();
      c.strokeStyle = grey(l * 1.16, 0.55), c.lineWidth = 0.9, c.beginPath(), c.moveTo(0, 0), c.lineTo(L * 0.86, 0), c.stroke(), c.restore();
    };
    // Shade falls only on what is already painted, so the outline stays clean.
    const under = (x, y, a, L, w) => {
      c.save(), c.globalCompositeOperation = "source-atop", c.translate(x + 2, y + 4), c.rotate(a), c.fillStyle = "rgba(0,0,0,.26)", c.beginPath(), c.ellipse(L * 0.5, 0, L * 0.58, w * 1.15, 0, 0, TAU), c.fill(), c.restore();
    };
    const twig = (x0, y0, x1, y1, w, colour = "#4a3826") => { c.strokeStyle = colour, c.lineWidth = w, c.beginPath(), c.moveTo(x0, y0), c.quadraticCurveTo((x0 + x1) / 2 + (r() - 0.5) * 14, (y0 + y1) / 2 + (r() - 0.5) * 14, x1, y1), c.stroke(); };
    // Side shoots of a twig: where they start, where they point, how long. Uneven, and here and there one is missing.
    const shoots = (n, wide, { bend = 0, open = 0.95, from = 0.10, to = 0.90, miss = 0.12, lean = 0 }) => {
      const out = [], at = (t) => [H + bend * t * t, S - 8 - t * (S - 62)];
      for (let k = 0; k < n; k++) {
        const side = k & 1 ? 1 : -1, t = from + (to - from) * (k + 0.25 + 0.5 * r()) / n, [x, y] = at(t), swell = Math.pow(Math.sin(Math.PI * Ie(0.20 + 0.66 * t, 0, 1)), 0.7);
        if (r() < miss) continue;
        out.push({ x, y, a: -Math.PI / 2 + bend * t * 0.008 + side * (open - 0.42 * t + 0.28 * (r() - 0.5)), long: wide * swell * (0.66 + 0.56 * r()) * (1 + side * lean), side, t });
      }
      const [x, y] = at(to);
      return out.push({ x, y, a: -Math.PI / 2 + bend * 0.016 + (r() - 0.5) * 0.2, long: Math.max(16, y - 42), side: 0, t: 1 }), out;
    };
    const stalk = (bend, w = 4) => { c.strokeStyle = "#4a3826", c.lineWidth = w, c.beginPath(), c.moveTo(H, S), c.quadraticCurveTo(H, H, H + bend, 34), c.stroke(); };
    // A leafy twig: three layers of shoots, dark ones behind. Leaves near the cut end lie over those further out.
    const spray = (shape, L, w, { n = 15, wide = 104, gap = 0.44, turn = 0.72, bend = 0, clear = [0, 0, 0], ...o } = {}) => {
      stalk(bend);
      for (let layer = 0; layer < 3; layer++) {
        const list = shoots(n - layer * 2, wide * [1, 0.94, 0.80][layer], { bend, ...o, miss: [0.06, 0.14, 0.30][layer] });
        list.sort((a, b) => b.t - a.t);
        for (const s of list) {
          const steps = Math.max(2, Math.round(s.long / (L * gap))), cos = Math.cos(s.a), sin = Math.sin(s.a);
          if (layer) twig(s.x, s.y, s.x + cos * s.long * 0.8, s.y + sin * s.long * 0.8, 1.7);
          for (let j = steps; j >= 0; j--) {
            const f = j / steps, q = (j & 1 ? 1 : -1), x = s.x + cos * s.long * f, y = s.y + sin * s.long * f, a = s.a + (j === steps ? (r() - 0.5) * 0.3 : q * turn * (1.1 - 0.35 * f)) + (r() - 0.5) * 0.44, size = L * (0.74 + 0.42 * r()) * (1 - 0.22 * f), l = [0.45, 0.61, 0.77][layer] * (0.88 + 0.24 * r()) * (0.84 + 0.20 * f);
            layer && under(x, y, a, size, w), leaf(x, y, a, size, w * size / L, l, shape);
          }
        }
      }
    };
    cell("oak0", () => spray("lobed", 31, 9.5, { n: 15, bend: 12 })), cell("oak1", () => spray("lobed", 29, 9, { n: 13, wide: 92, open: 1.10, bend: -22, lean: 0.24 })), cell("oak2", () => spray("lobed", 33, 10, { n: 11, wide: 112, open: 0.80, bend: 8 }));
    cell("linden0", () => spray("plain", 25, 8.2, { n: 16, gap: 0.46 })), cell("linden1", () => spray("plain", 23, 7.8, { n: 13, wide: 90, bend: 24, lean: -0.22, open: 1.05 }));
    cell("birch0", () => spray("plain", 17, 5.6, { n: 15, wide: 88, gap: 0.62, open: 0.78, bend: 10 })), cell("birch1", () => spray("plain", 16, 5.4, { n: 12, wide: 98, gap: 0.62, open: 0.62, bend: -18 }));
    cell("maple0", () => spray("star", 30, 12, { n: 14, turn: 0.86 })), cell("maple1", () => spray("star", 28, 11.5, { n: 11, wide: 96, bend: -20, lean: 0.2, turn: 0.86, open: 1.1 }));
    cell("olive0", () => spray("plain", 26, 3.9, { n: 17, gap: 0.36, turn: 0.56 })), cell("olive1", () => spray("plain", 24, 3.8, { n: 14, wide: 92, gap: 0.36, turn: 0.56, bend: 20, open: 0.8 }));
    // Leaves every way round, for the dark heart of a crown.
    cell("mass", () => {
      const lobes = Array.from({ length: 6 }, (_, k) => [H + Math.cos(k * 1.05) * S * (0.18 + 0.1 * r()), H + Math.sin(k * 1.05) * S * (0.16 + 0.1 * r()), H * (0.42 + 0.14 * r())]);
      for (let layer = 0; layer < 3; layer++) for (let k = 0; k < [86, 74, 46][layer]; k++) { const [cx, cy, R] = lobes[k % 6], a = r() * TAU, d = Math.sqrt(r()) * R, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, b = Math.PI / 2 + (r() - 0.5) * 2.6; layer && under(x, y, b, 24, 8), leaf(x, y, b, 20 + 10 * r(), 8, [0.45, 0.60, 0.74][layer] * (0.88 + 0.24 * r()), "plain"); }
    });
    // A bush twig with small bunches of dull red fruit.
    cell("berry", () => {
      spray("plain", 24, 8, { n: 14, wide: 98 });
      for (let k = 0; k < 6; k++) {
        const t = 0.26 + 0.66 * ((k * 0.618) % 1), x = H + (k & 1 ? 1 : -1) * 78 * Math.sin(Math.PI * (0.22 + 0.6 * t)) * (0.25 + 0.7 * r()), y = S - 16 - t * (S - 70);
        for (let j = 0; j < 8; j++) { const b = j * 2.4, d = 3.8 * Math.sqrt(j), X = x + Math.cos(b) * d, Y = y + Math.sin(b) * d * 0.9, v = 0.74 + 0.42 * r(); c.fillStyle = `rgb(${Math.round(148 * v)},${Math.round(36 * v)},${Math.round(34 * v)})`, c.beginPath(), c.arc(X, Y, 4.7, 0, TAU), c.fill(), c.fillStyle = "rgba(226,120,104,.55)", c.beginPath(), c.arc(X - 1.4, Y - 1.6, 1.2, 0, TAU), c.fill(); }
      }
    });
    // Blossom: a dark forked twig with small bunches of flowers along it and air in between. A few bronze leaves.
    const flower = (x, y, R, l) => {
      const a = r() * TAU;
      c.save(), c.translate(x, y), c.rotate(r() * TAU), c.scale(1, 0.66 + 0.34 * r());
      for (let k = 0; k < 5; k++) { const b = a + k / 5 * TAU; c.fillStyle = grey(l * (0.94 + 0.10 * r())), c.beginPath(), c.ellipse(Math.cos(b) * R * 0.52, Math.sin(b) * R * 0.52, R * 0.54, R * 0.40, b, 0, TAU), c.fill(); }
      c.fillStyle = "rgba(168,92,84,.7)", c.beginPath(), c.arc(0, 0, R * 0.2, 0, TAU), c.fill(), c.restore();
    };
    const orchard = (n, wide, bend, full) => {
      const list = shoots(n, wide, { bend, open: 0.86, miss: 0.08, from: 0.06 }), buds = [];
      stalk(bend, 6);
      for (const s of list) {
        const cos = Math.cos(s.a), sin = Math.sin(s.a);
        twig(s.x, s.y, s.x + cos * s.long, s.y + sin * s.long, s.side ? 3.2 : 4, "#3b2a24");
        for (let d = 0.16; d <= 1.02; d += (15 + 9 * r()) / s.long) r() < full && buds.push([s.x + cos * s.long * d, s.y + sin * s.long * d, s.a]);
      }
      for (let k = 0; k < 12; k++) { const [x, y, a] = buds[Math.floor(r() * buds.length)]; c.save(), c.translate(x, y), c.rotate(a + (r() - 0.5) * 2), c.fillStyle = ["#6a6a3a", "#80663c", "#735038"][k % 3], c.beginPath(), c.ellipse(11, 0, 10, 3.2, 0, 0, TAU), c.fill(), c.restore(); }
      for (let layer = 0; layer < 3; layer++) for (const [x, y] of buds) for (let k = 0; k < [4, 3, 2][layer]; k++) { const a = r() * TAU, d = (3 + 10 * r()) * [1.15, 0.95, 0.7][layer], R = 5.6 + 2.6 * r(); layer && under(x + Math.cos(a) * d - R, y + Math.sin(a) * d - 1, 0, R * 2, R * 0.8), flower(x + Math.cos(a) * d, y + Math.sin(a) * d, R, [0.70, 0.84, 0.96][layer]); }
    };
    cell("bloom0", () => orchard(11, 100, 14, 0.94)), cell("bloom1", () => orchard(9, 92, -24, 0.90)), cell("bloom2", () => orchard(8, 108, 10, 0.78));
    // Boughs of a conifer: fingers of needles on both sides of the stem with air between them, uneven at the rim.
    const bough = (n, snowy) => {
      const wide = (t) => H * 0.92 * Math.pow(1 - t, 0.72) * (0.50 + 0.50 * Ie(t / 0.14, 0, 1)) + 9, fingers = [];
      const at = (q, f) => [H + Math.cos(q.a) * q.w * f, q.y + Math.sin(q.a) * q.w * f + q.sag * f * f];
      const ink = (l) => snowy ? `rgb(${[74, 116, 92].map((g) => Math.round(Ie(l * g * 1.5, 0, 255))).join()})` : grey(l);
      for (let k = 0; k < n; k++) for (const side of [-1, 1]) { const t = (k + 0.15 + 0.7 * r()) / n; r() > 0.07 && fingers.push({ y: S - 8 - t * (S - 36), t, a: -Math.PI / 2 + side * (1.10 - 0.46 * t + 0.24 * (r() - 0.5)), w: wide(t) * (0.70 + 0.42 * r()), sag: 10 + 8 * r() }); }
      fingers.push({ y: 62, t: 1, a: -Math.PI / 2 + 0.05, w: 50, sag: 0 }), fingers.sort((a, b) => b.t - a.t);
      twig(H, S, H, 20, 5, "#4a3726");
      for (let pass = 0; pass < 2; pass++) for (const q of fingers) {
        const tone = 0.88 + 0.24 * r(), N = q.w / 2.5;
        c.strokeStyle = "#43341f", c.lineWidth = 2, c.beginPath(), c.moveTo(...at(q, 0)), c.lineTo(...at(q, 0.9)), c.stroke();
        for (let m = 0; m < N; m++) for (const j of [-1, 1]) {
          const f = m / N, [x, y] = at(q, f), a = q.a + j * (0.58 + 0.42 * r()), L = (15 - 6 * f) * (0.6 + 0.8 * r()) * (pass ? 0.82 : 1.12);
          c.strokeStyle = ink((0.38 + 0.32 * f) * tone * (0.84 + 0.32 * r()) * (pass ? 1.14 : 0.72)), c.lineWidth = pass ? 1.9 : 2.3, c.beginPath(), c.moveTo(x, y), c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L), c.stroke();
        }
      }
      if (!snowy) return;
      // Snow lies along the top of every finger from the stem outwards. The needles at the rim hang free of it.
      for (const layer of [0, 1]) for (const q of fingers) {
        const end = snowy * (0.72 + 0.24 * r()), N = Math.ceil(q.w / 5);
        for (let m = 0; m < N * end; m++) { const f = m / N, [x, y] = at(q, f), R = (layer ? 6.4 : 9) * snowy * (1.05 - 0.50 * f) * (0.72 + 0.56 * r()); c.fillStyle = grey(layer ? 0.90 + 0.08 * r() : 0.70 + 0.08 * r()), c.beginPath(), c.ellipse(x + (r() - 0.5) * 3, y - (layer ? 2 : 0), R * 1.25, R * 0.82, q.a, 0, TAU), c.fill(); }
      }
      // Between the fingers it bridges near the stem, in one uneven cushion.
      for (let y = S - 8; y > 44; y -= 7) { const t = (S - 8 - y) / (S - 36), R = wide(t) * snowy * (0.20 + 0.26 * r()) + 4; c.fillStyle = grey(0.86 + 0.09 * r()), c.beginPath(), c.ellipse(H + (r() - 0.5) * 16 * (1 - t), y, R, 7 + 3 * r(), (r() - 0.5) * 0.5, 0, TAU), c.fill(); }
      for (const q of fingers) for (let m = 0; m < q.w / 13; m++) { const f = r(), [x, y] = at(q, f), a = q.a + (r() < 0.5 ? -1 : 1) * (0.6 + 0.4 * r()); c.strokeStyle = ink(0.42 + 0.2 * r()), c.lineWidth = 1.8, c.beginPath(), c.moveTo(x, y), c.lineTo(x + Math.cos(a) * 13, y + Math.sin(a) * 13), c.stroke(); }
    };
    cell("spruce0", () => bough(12, 0)), cell("spruce1", () => bough(9, 0)), cell("snow0", () => bough(11, 1)), cell("snow1", () => bough(10, 0.74));
    cell("pine", () => {
      for (let layer = 0; layer < 3; layer++) for (let k = 0; k < [15, 15, 11][layer]; k++) {
        const a = k * 2.39996 + layer, d = Math.sqrt((k + r()) / 15) * H * [0.68, 0.64, 0.56][layer], x = H + Math.cos(a) * d, y = H + Math.sin(a) * d;
        if (layer) under(x - 22, y, 0, 44, 20);
        for (let n = 0; n < 46; n++) { const b = r() * TAU, L = 17 + 17 * r(), l = [0.34, 0.54, 0.78][layer] * (0.8 + 0.4 * r()); c.strokeStyle = grey(l), c.lineWidth = 1.6, c.beginPath(), c.moveTo(x + Math.cos(b) * 3, y + Math.sin(b) * 3), c.lineTo(x + Math.cos(b) * L, y + Math.sin(b) * L), c.stroke(); }
        c.fillStyle = "#4b3a26", c.beginPath(), c.arc(x, y, 2.4, 0, TAU), c.fill();
      }
    });
    cell("palm", () => {
      for (let k = 0; k < 46; k++) {
        const t = k / 46, y = S - 8 - t * (S - 30), L = H * 0.94 * Math.pow(Math.sin(Math.PI * (0.14 + 0.80 * t)), 0.62);
        for (const side of [-1, 1]) {
          const a = -Math.PI / 2 + side * (1.12 - 0.62 * t + 0.16 * (r() - 0.5)), l = (0.50 + 0.36 * r()) * (side < 0 ? 1.08 : 0.86);
          c.save(), c.translate(H, y), c.rotate(a), c.fillStyle = grey(l), c.beginPath(), c.moveTo(0, -2.6), c.quadraticCurveTo(L * 0.5, -4.6, L, 0), c.quadraticCurveTo(L * 0.5, 3.4, 0, 2.6), c.fill(), c.restore();
        }
      }
      twig(H, S - 4, H, 12, 4.5, "#9a8a4c");
    });
    cell("willow", () => {
      // A lock of strands: they leave one bough together, fan out and end at different heights, the middle ones lowest.
      for (let layer = 0; layer < 3; layer++) for (let k = 0; k < 11; k++) {
        const u = ((k + r()) / 11 - 0.5) * 2, x0 = H + u * S * 0.26, y0 = 10 + 46 * u * u + 14 * r(), lean = u * 38 + (r() - 0.5) * 34, long = (S - 22 - y0) * (1 - 0.46 * u * u) * (0.52 + 0.48 * r()), n = Math.round(long / 7.5);
        c.strokeStyle = "#6d6a38", c.lineWidth = 1.2, c.beginPath(), c.moveTo(x0, y0), c.quadraticCurveTo(x0 + lean * 0.8, y0 + long * 0.5, x0 + lean, y0 + long), c.stroke();
        for (let j = 0; j < n; j++) { const t = j / n, x = x0 + lean * (1.6 * t - 0.6 * t * t), y = y0 + t * long, q = j & 1 ? 1 : -1; leaf(x, y, Math.PI / 2 - q * (0.5 + 0.35 * r()), 18 - 6 * t, 3 - t, [0.44, 0.60, 0.78][layer] * (0.85 + 0.3 * r()), "plain"); }
      }
    });
    // Undergrowth stands on the bottom edge of its cell.
    cell("fern", () => {
      for (let k = 0; k < 13; k++) {
        const a = -Math.PI / 2 + (k / 12 - 0.5) * 2.5 + (r() - 0.5) * 0.2, L = (0.72 + 0.34 * r()) * S * 0.62, l = 0.42 + 0.42 * (k % 3) / 2;
        let x = H + (r() - 0.5) * 26, y = S - 8, b = a;
        for (let n = 0; n < 22; n++) {
          const t = n / 22, w = 25 * Math.sin(Math.PI * (0.14 + 0.82 * t)) * (1 - 0.35 * t);
          for (const s of [-1, 1]) { c.save(), c.translate(x, y), c.rotate(b + s * 1.15), c.fillStyle = grey(l * (s < 0 ? 1.05 : 0.86)), c.beginPath(), c.ellipse(w * 0.5, 0, w * 0.55, 2.9, 0, 0, TAU), c.fill(), c.restore(); }
          x += Math.cos(b) * L / 22, y += Math.sin(b) * L / 22, b += (Math.cos(a) > 0 ? 1 : -1) * 0.045;
        }
      }
    });
    const blades = (n, high, w, dark, light, seed) => {
      // The foot of a tuft is a round patch seen from above: blades at the back start higher, those in front come last.
      const feet = Array.from({ length: n }, () => { const a = r() * TAU, d = Math.sqrt(r()); return [Math.cos(a) * d, Math.sin(a) * d]; }).sort((a, b) => a[1] - b[1]);
      feet.forEach(([u, v], k) => {
        const f = k / n, x = H + u * S * 0.25, y = S - 30 + v * 24, a = u * 0.62 + (r() - 0.5) * 0.45, L = high * (0.50 + 0.45 * r()) * (1 - 0.22 * u * u), l = dark + (light - dark) * (0.25 + 0.75 * f) * (0.75 + 0.5 * r());
        const tx = x + Math.sin(a) * L, ty = y - Math.cos(a) * L;
        c.fillStyle = grey(l), c.beginPath(), c.moveTo(x - w * 0.7, y), c.quadraticCurveTo(x - w * 0.8 + Math.sin(a) * L * 0.3, y - L * 0.55, tx, ty), c.quadraticCurveTo(x + w * 0.9 + Math.sin(a) * L * 0.36, y - L * 0.5, x + w * 0.7, y), c.fill();
        seed && r() < 0.6 && seed(tx, ty, a);
      });
    };
    cell("grass", () => blades(66, S * 0.84, 3.6, 0.36, 0.86));
    cell("reeds", () => blades(38, S * 0.94, 3.4, 0.38, 0.8, (x, y, a) => { if (r() < 0.5) c.save(), c.translate(x, y), c.rotate(a), c.fillStyle = "#6a4a2c", c.beginPath(), c.ellipse(0, 7, 4.2, 13, 0, 0, TAU), c.fill(), c.restore(); }));
    cell("flowers", () => blades(44, S * 0.62, 3, 0.36, 0.7, (x, y) => { if (r() < 0.62) { const q = ["#e8dfc4", "#e2c25a", "#c98aa6", "#9aa2d0"][Math.floor(r() * 4)]; for (let k = 0; k < 5; k++) c.fillStyle = q, c.beginPath(), c.arc(x + Math.cos(k * 1.257) * 4.5, y + Math.sin(k * 1.257) * 3.6, 3.4, 0, TAU), c.fill(); } }));
    cell("heath", () => {
      for (let k = 0; k < 40; k++) { const x = H + (r() - 0.5) * S * 0.7, a = (x - H) / H * 0.7 + (r() - 0.5) * 0.3, L = S * (0.34 + 0.36 * r()); twig(H + (x - H) * 0.4, S - 6, x + Math.sin(a) * L, S - 6 - L, 2, "#4a3a28"); for (let n = 3; n < 15; n++) { const t = n / 15; leaf(H + (x - H) * (0.4 + 0.6 * t) + Math.sin(a) * L * t, S - 6 - L * t, a - Math.PI / 2 + (n & 1 ? 1 : -1) * 0.8, 13, 3.4, (0.36 + 0.5 * t) * (0.8 + 0.4 * r()), "plain"); } }
    });
    // A bare branch: one cut end, forks that thin out slowly, so it holds together when it is small.
    const bareTwig = (lean, forks) => {
      const grow = (x, y, a, L, w, n) => {
        const x1 = x + Math.cos(a) * L, y1 = y + Math.sin(a) * L, xm = (x + x1) / 2 + (r() - 0.5) * L * 0.22, ym = (y + y1) / 2 + (r() - 0.5) * L * 0.22;
        c.strokeStyle = grey(0.54 + 0.16 * r()), c.lineWidth = w, c.beginPath(), c.moveTo(x, y), c.quadraticCurveTo(xm, ym, x1, y1), c.stroke();
        if (n) for (let k = 0; k < forks; k++) { const f = 0.42 + 0.58 * (k + 0.6 * r()) / forks; grow(x + (x1 - x) * f, y + (y1 - y) * f, a + (k & 1 ? 1 : -1) * (0.36 + 0.42 * r()), L * (0.52 + 0.18 * r()), Math.max(3.2, w * 0.62), n - 1); }
      };
      grow(H, S, -Math.PI / 2 + lean, S * 0.52, 10, 3);
    };
    cell("twigs0", () => bareTwig(0.06, 4)), cell("twigs1", () => bareTwig(-0.16, 3));
    // Bark fills its cell. Furrows run up the stem.
    const bark = (pale) => {
      c.fillStyle = grey(pale ? 0.86 : 0.50), c.fillRect(0, 0, S, S);
      if (pale) { for (let k = 0; k < 90; k++) { const w = 6 + 34 * r() * r(); c.fillStyle = grey(0.12 + 0.4 * r(), 0.8), c.beginPath(), c.ellipse(r() * S, r() * S, w, 1.5 + 3.4 * r(), (r() - 0.5) * 0.2, 0, TAU), c.fill(); } return; }
      for (let k = 0; k < 260; k++) {
        let x = r() * S, y = r() * S - 30; const L = 24 + 70 * r(), dark = k % 3;
        c.strokeStyle = grey(dark ? 0.20 + 0.14 * r() : 0.70 + 0.2 * r(), 0.75), c.lineWidth = dark ? 2 + 4 * r() : 2 + 2 * r(), c.beginPath(), c.moveTo(x, y);
        for (let j = 0; j < 4; j++) x += (r() - 0.5) * 11, y += L / 4, c.lineTo(x, y);
        c.stroke();
      }
    };
    cell("bark", () => bark(false)), cell("pale", () => bark(true));
  }

  // Smaller copies of the sheet lose thin leaves: each one is thickened until it covers as much as the full picture.
  // Clear pixels take the mean colour of their cell, so no dark or white seam creeps in.
  function woSheet() {
    if (woSheet.map) return woSheet.map;
    let W = woSize * woCols, H = woSize * woRows;
    const [, c] = vf(W, H);
    woPaintCells(c);
    const first = c.getImageData(0, 0, W, H).data, levels = [], cells = woCols * woRows;
    const fill = (d, w, h, s) => {
      for (let j = 0; j < woRows; j++) for (let i = 0; i < woCols; i++) {
        let R = 0, G = 0, B = 0, A = 0;
        for (let y = j * s; y < (j + 1) * s; y++) for (let x = i * s; x < (i + 1) * s; x++) { const k = (x + y * w) * 4, a = d[k + 3]; R += d[k] * a, G += d[k + 1] * a, B += d[k + 2] * a, A += a; }
        R /= A || 1, G /= A || 1, B /= A || 1;
        for (let y = j * s; y < (j + 1) * s; y++) for (let x = i * s; x < (i + 1) * s; x++) { const k = (x + y * w) * 4; if (d[k + 3] < 12) d[k] = R, d[k + 1] = G, d[k + 2] = B; }
      }
    };
    fill(first, W, H, woSize);
    const cover = new Float32Array(cells);
    for (let i = 0; i < cells; i++) { let n = 0; const x0 = (i % woCols) * woSize, y0 = Math.floor(i / woCols) * woSize; for (let y = 0; y < woSize; y += 2) for (let x = 0; x < woSize; x += 2) n += first[(x0 + x + (y0 + y) * W) * 4 + 3] > 127; cover[i] = n * 4 / (woSize * woSize); }
    levels.push({ data: new Uint8Array(first.buffer), width: W, height: H });
    let raw = Float32Array.from(first), s = woSize;
    for (let level = 1; level < woLevels; level++) {
      const w = W >> 1, h = H >> 1, next = new Float32Array(w * h * 4), out = new Uint8Array(w * h * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const k = (x * 2 + y * 2 * W) * 4, q = (x + y * w) * 4, l = W * 4, a = raw[k + 3], b = raw[k + 7], e = raw[k + l + 3], f = raw[k + l + 7], sum = a + b + e + f, t = sum || 1;
        for (let i = 0; i < 3; i++) next[q + i] = sum ? (raw[k + i] * a + raw[k + 4 + i] * b + raw[k + l + i] * e + raw[k + l + 4 + i] * f) / t : (raw[k + i] + raw[k + 4 + i] + raw[k + l + i] + raw[k + l + 4 + i]) / 4;
        next[q + 3] = sum / 4;
      }
      s >>= 1, W = w, H = h, raw = next;
      for (let i = 0; i < cells; i++) {
        const x0 = (i % woCols) * s, y0 = Math.floor(i / woCols) * s, tally = new Uint32Array(256);
        for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) tally[raw[(x0 + x + (y0 + y) * w) * 4 + 3] | 0]++;
        // The value at which this copy covers as much as the picture becomes the middle; full and empty stay full and empty.
        let at = 255;
        for (let left = cover[i] * s * s; at > 0 && (left -= tally[at]) > 0; at--);
        const cut = Ie(at, 28, 190), a = (v) => v < cut ? 127.5 * v / cut : 127.5 + 127.5 * (v - cut) / (255 - cut);
        for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const k = (x0 + x + (y0 + y) * w) * 4; out[k] = raw[k], out[k + 1] = raw[k + 1], out[k + 2] = raw[k + 2], out[k + 3] = a(raw[k + 3]); }
      }
      levels.push({ data: out, width: w, height: h });
    }
    const map = new ns(levels[0].data, levels[0].width, levels[0].height);
    map.mipmaps = levels, map.minFilter = Ss, map.magFilter = Ji, map.anisotropy = 2, map.needsUpdate = true;
    return woSheet.map = map;
  }

  // ----- The pen: stems and cards with ranks, turned into three meshes that hold ever fewer cards -----
  // leafCard: offset from the anchor, w: 0 solid stem, 1 card that turns to the eye, 1.25 the same but rooted in the ground, 2 card fixed to the tree,
  // 8 and more: a twig. xyz is the way it grows, its corner and half width are packed into w. The shader lays it along that line and turns its face to the eye.
  // leafTrait: rank, open light (0 deep inside, 1 at the skin), sway, beat of its flutter.
  // On a stem: rank, 0 (.5 for a core that hides with the crown), and where the middle of the trunk is at the height woCut.
  var woFar = 0.42, woThin = 0.16, woCut = 0.34;
  class WoPen {
    constructor(seed) { this.r = ji(seed * 7919 + 17), this.q = ji(seed * 104729 + 3), this.stems = [], this.cards = []; }
    // A tapering limb through points [x, y, z, radius].
    stem(points, { sides = 6, tint = [0.3, 0.2, 0.12], cell = "bark", rank = 0, light = 1, low = 0.72, up, core = 0, dusk = 0 } = {}) {
      // A trunk that passes the height of the cut gets two rings there: the upper one closes the stump when the crown draws in.
      const at = [0, 0], i = core ? -1 : points.findIndex((p, k) => k && p[1] > woCut && points[k - 1][1] <= woCut);
      if (i > 0) { const a = points[i - 1], b = points[i], f = (woCut - a[1]) / (b[1] - a[1]), q = a.map((v, k) => ti(v, b[k], f)); at[0] = q[0], at[1] = q[2], points = [...points.slice(0, i), q, [q[0], woCut + 0.012, q[2], q[3] * 0.995], ...points.slice(i)]; }
      this.stems.push({ points, sides, tint, cell, rank, light, low, up, dusk, trait: [rank, core ? 0.5 : 0, at[0] + 0.5, at[1] + 0.5], cut: i });
    }
    // A leafy twig: starts at x y z, grows along d for l, half as wide as w. sort: which sprays of the sheet.
    twig(o) { const q = this.q(); this.card({ l: 0.6, w: 0.25, ...o, cell: o.sort + Math.floor(q * (woSprays[o.sort] || 1)), axis: o.d }); }
    card(o) { this.cards.push({ x: 0, y: 0, z: 0, w: 0.3, h: 0.3, roll: this.r() * 6.283, cell: "oak", tint: [1, 1, 1], light: 1, sway: 1, n: [0, 1, 0], lobe: 0, weight: 0, tilt: 0.55, own: [this.q(), this.q(), this.q(), this.q()], ...o }); }
    // Every lobe keeps its share of cards at every distance: heavy cards first, lobes in turn.
    rank(keep = 1) {
      const lobes = new Map(), out = [];
      for (const c of this.cards) (lobes.get(c.lobe) || lobes.set(c.lobe, []).get(c.lobe)).push(c);
      const lists = [...lobes.values()];
      for (const l of lists) l.sort((a, b) => b.weight - a.weight);
      for (let k = 0; out.length < this.cards.length; k++) for (const l of lists) l[k] && out.push(l[k]);
      out.forEach((c, i) => c.rank = c.rank ?? Math.min(0.999, Math.pow((i + 0.5) / out.length, keep)));
      return this.cards = out.sort((a, b) => a.rank - b.rank), this;
    }
    // level 0 near, 1 far, 2 clump.
    mesh(level) {
      const p = [], o = [], n = [], c = [], u = [], t = [], index = [], limit = [2, woFar, woThin][level];
      const uv = (cell, x, y) => { const i = woCell[cell]; u.push((i % woCols + 0.024 + 0.952 * x) / woCols, (Math.floor(i / woCols) + 0.024 + 0.952 * y) / woRows); };
      const put = (a, off, mode, normal, tint, trait) => {
        const l = Math.hypot(...normal) || 1;
        p.push(a[0], a[1], a[2]), o.push(off[0], off[1], off[2], mode), n.push(normal[0] / l * 127, normal[1] / l * 127, normal[2] / l * 127);
        for (const v of tint) c.push(Math.min(255, Math.sqrt(Math.max(0, v)) * 180.3));
        for (const v of trait) t.push(Ie(v, 0, 1) * 255);
      };
      for (const s of this.stems) {
        if (s.rank >= limit) continue;
        const sides = level === 2 ? 3 : level ? Math.max(3, Math.ceil(s.sides * 0.6)) : s.sides, pts = level && s.points.length > 3 ? s.points.filter((_, i) => i % 2 === 0 || i === s.points.length - 1 || i === s.cut || i === s.cut + 1) : s.points, base = p.length / 3;
        for (const [i, q] of pts.entries()) {
          const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = new ie(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), side = Math.abs(d.y) > 0.9 ? new ie(1, 0, 0) : new ie(0, 1, 0), e = side.clone().cross(d).normalize(), f = d.clone().cross(e);
          const v = i & 1 ? 0.98 : 0.02, shade = s.light * (s.low + (1 - s.low) * Ie(q[1] * 1.6, 0, 1)) * (s.dusk ? 1 - 0.62 * Ie((q[1] - s.dusk) / 0.5, 0, 1) : 1);
          for (let k = 0; k <= sides; k++) {
            const w = k / sides * Math.PI * 2, x = Math.cos(w), y = Math.sin(w), nn = [e.x * x + f.x * y, e.y * x + f.y * y, e.z * x + f.z * y];
            put(q, [nn[0] * q[3], nn[1] * q[3], nn[2] * q[3]], 0, s.up || nn, s.tint.map((m) => m * shade), s.trait), uv(s.cell, k / sides, v);
          }
          if (i) for (let k = 0; k < sides; k++) { const m = base + (i - 1) * (sides + 1) + k, r = m + sides + 1; index.push(m, m + 1, r, m + 1, r + 1, r); }
        }
      }
      for (const k of this.cards) {
        if (k.rank >= limit) continue;
        const base = p.length / 3, trait = [k.rank, k.light, k.sway, k.own[0]];
        const at = [k.x, k.y, k.z];
        if (k.strip) {
          // A bough or frond: rows of left, rib and right, each [offset x3]. v runs from stem to tip.
          k.strip.forEach((row, i) => row.forEach((q, j) => { put(at, q, 2, k.normals ? k.normals[i] : k.n, k.tint.map((m) => m * (k.fade ? k.fade[i] : 1)), trait), uv(k.cell, 0.5 + (j - (row.length - 1) / 2) / (row.length - 1) * (k.wide ?? 1), 1 - i / (k.strip.length - 1)); }));
          const w = k.strip[0].length;
          for (let i = 0; i + 1 < k.strip.length; i++) for (let j = 0; j + 1 < w; j++) { const m = base + i * w + j; index.push(m, m + 1, m + w, m + 1, m + w + 1, m + w); }
          continue;
        }
        if (k.axis) {
          // Dark where it leaves the crown, light at the tip.
          const l = Math.hypot(...k.axis) || 1, a = k.axis.map((v) => v / l * k.l), flip = k.own[3] < 0.5;
          for (const [i, [x, y]] of [[-1, 0], [1, 0], [1, 1], [-1, 1]].entries()) put(at, a, 8 * (i + 1) + Math.min(7.9, k.w), k.n, k.tint, [trait[0], k.light * (y ? 1.10 : 0.62), trait[2], trait[3]]), uv(k.cell, flip ? 0.5 - x / 2 : 0.5 + x / 2, 1 - y);
          index.push(base, base + 1, base + 2, base, base + 2, base + 3);
          continue;
        }
        const cos = Math.cos(k.roll), sin = Math.sin(k.roll), tx = (k.own[1] - 0.5) * 2 * k.tilt, ty = (k.own[2] - 0.5) * 2 * k.tilt, flip = k.own[3] < 0.5;
        for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const a = x * k.w, b = y * k.h, X = a * cos - b * sin, Y = a * sin + b * cos;
          put(at, [X, Y, X * tx + Y * ty], k.foot ? 1.25 : 1, k.n, k.tint, [trait[0], k.light * (1 + 0.26 * Y / k.h), trait[2], trait[3]]), uv(k.cell, flip ? 0.5 - x / 2 : 0.5 + x / 2, 0.5 - y / 2);
        }
        index.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
      for (const f of this.fruits || []) {
        if (f.rank >= limit) continue;
        const base = p.length / 3;
        for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) put([f.x, f.y, f.z], d.map((v) => v * f.s), 0, d, f.tint, [f.rank, 1, 0.3, 0.5]), uv("pale", 0.5, 0.06);
        for (const [a, b, e] of [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]]) index.push(base + a, base + b, base + e);
      }
      const g = new li(), sign = (a, size) => new Ar(new Int8Array(a.map(Math.round)), size, true), byte = (a, size) => new Xr(new Uint8Array(a.map(Math.round)), size, true);
      g.setAttribute("position", new qt(p, 3)), g.setAttribute("leafCard", new qt(o, 4)), g.setAttribute("normal", sign(n, 3)), g.setAttribute("color", byte(c, 3)), g.setAttribute("uv", new qt(u, 2)), g.setAttribute("leafTrait", byte(t, 4)), g.setIndex(index);
      return g;
    }
  }

  // ----- Placing a card: turns it to the eye, bends it in the wind, lets it shrink or grow with distance -----
  // woZoom: half height of the view, where near trees give way to far ones, where far ones give way to clumps, 1 in the shadow pass.
  function woU() { return woU.all ??= { woZoom: { value: new Oi(10, 13, 37, 0) }, woWind: { value: 0 }, woSun: { value: new ie(-0.8, 0.59, 0.1) }, woLook: { value: new Oi(1, 1, 1, 0) } }; }
  function woPlace(shadow) {
    return `
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          mat3 woTurn=mat3(instanceMatrix);
          float woBig=length(woTurn[1]),woRank=leafTrait.x;
          vec2 woAt=instanceMatrix[3].xz;
          float woStep=.78+.44*fract(woAt.x*.61803399+woAt.y*.41421356);
          float woA=${shadow ? "1." : "clamp((woZoom.x/(woZoom.y*woStep)-.64)/.36,0.,1.)"},woB=clamp((woZoom.x/(woZoom.z*woStep)-.60)/.40,0.,1.);
          bool woTwig=leafCard.w>7.5,woStem=leafCard.w<.5;
          float woGrow=1.,woUp=clamp(woTurn[1].y/woBig,0.,1.);
          if(woRank>=${woFar.toFixed(3)})woGrow=1.-smoothstep(0.,1.,clamp(woA*1.5-.5*fract(woRank*37.),0.,1.));
          else if(!woStem){
            float g=mix(1.,1.36,woA)*(woRank>=${woThin.toFixed(3)}?1.-smoothstep(0.,1.,woB):mix(1.,1.44,woB));
            woGrow=leafCard.w>1.5&&!woTwig?mix(1.,g,g<1.?1.:.45):g;
          }
          float woOpen=0.,woCap=0.;
          ${shadow ? "" : `// A tree that would hide a soldier draws its whole crown into the stump: crown, core, limbs and upper trunk go together,
          // so nothing is left hanging in the air. The ground it covers is looked up at eight places, the same for every corner of the tree.
          if(lnPatchBox.w>.5&&instanceMatrix[1].x>0.&&woUp>.96){
            vec2 e=lnEye.xz/(lnEye.y*lnPatchBox.z),c=(woAt-lnPatchBox.xy)/lnPatchBox.z,q=normalize(vec2(-lnEye.z,lnEye.x))/lnPatchBox.z*woBig;
            #define woSee(h,o) texture2D(lnPatch,c-e*(woBig*h-.45)+q*o).r
            woOpen=max(max(max(woSee(.70,0.),woSee(1.15,.42)),max(woSee(1.15,-.42),woSee(1.65,.50))),max(max(woSee(1.65,-.50),woSee(2.05,.24)),max(woSee(2.05,-.24),woSee(2.45,0.))));
            woOpen=smoothstep(.05,.62,woOpen);
          }
          // A tree on the ground keeps its trunk and loses only the boughs in the way.
          else if(lnPatchBox.w>.5&&!woStem&&woUp<.9){
            vec3 woHere=(instanceMatrix*vec4(position,1.)).xyz;
            woGrow*=1.-smoothstep(.04,.50,texture2D(lnPatch,(woHere.xz-lnEye.xz*(max(0.,woHere.y-.45)/lnEye.y)-lnPatchBox.xy)/lnPatchBox.z).r);
          }`}
          // Plants at the foot belong to the ground: they do not fall with the tree.
          if(leafCard.w>1.1&&leafCard.w<1.4)woGrow*=smoothstep(.90,.99,woUp);
          // Under the war map the wood melts into the painted one, spray by spray.
          if(woZoom.w>0.&&abs(instanceMatrix[1].x-3e-4)>1e-4){
            float woMelt=1.-smoothstep(0.,1.,clamp(woZoom.w*1.5-.5*fract(woRank*61.),0.,1.));
            woGrow*=woMelt;
            if(woStem)transformed*=1.-woZoom.w;
          }
          // Berries keep nearly their own size: the leaves round them carry the colour further.
          if(woStem&&leafTrait.y>.9)woGrow*=mix(1.,1.22,clamp((woZoom.x/(13.*woStep)-.64)/.36,0.,1.))*(woRank>=${woThin.toFixed(3)}?1.-smoothstep(0.,1.,woB):1.);
          vec3 woOff=leafCard.xyz*woGrow;
          // A felled tree lies in its own boughs: they sweep up along the trunk.
          float woLie=1.-woUp;
          mat3 woEye=mat3(viewMatrix);
          if(woTwig){
            float woK=floor(leafCard.w*.125),woSide=woK>1.5&&woK<3.5?1.:-1.,woAlong=woK>2.5?1.:0.;
            vec3 a=woEye*(woTurn*leafCard.xyz)/woBig;
            float l=max(length(a),1e-4),s=length(a.xy);
            // Seen from its tip a twig is short, but never a line.
            vec2 d=s>1e-3?a.xy/s:vec2(0.,1.);
            float y=((woAlong-.5)*woGrow+.5*min(1.,woGrow))*max(s,.66*l),x=woSide*(leafCard.w-8.*woK)*woGrow;
            woOff=(vec3(d*y+vec2(d.y,-d.x)*x,a.z*woAlong*.6*min(1.,woGrow))*woEye)*woTurn/woBig;
            ${shadow ? "" : "vNormal=normalize(vNormal+vec3(vec2(d.y,-d.x)*woSide*.42+d*(woAlong-.5)*.30,0.));"}
          }
          else if(leafCard.w>1.5&&woLie>.01)woOff=mix(woOff,vec3(woOff.x*.62,woOff.y+.95*length(woOff.xz),woOff.z*.62),woLie);
          else if(leafCard.w>.5&&leafCard.w<1.4)woOff=(woOff*woEye)*woTurn/woBig;
          if(woOpen>0.&&(position.y>${(woCut + 0.005).toFixed(3)}||woStem&&abs(leafTrait.y-.5)<.1)){
            vec3 woRoot=vec3(0.,${woCut.toFixed(2)},0.);
            if(woStem&&leafTrait.y<.1)woRoot.xz=leafTrait.zw-.5;
            transformed=mix(transformed,woRoot,woOpen),woOff*=1.-woOpen;
            woCap=woStem?woOpen:0.;${shadow ? "" : "vNormal=normalize(mix(vNormal,woEye*vec3(0.,1.,0.),woCap));"}
          }
          transformed+=woOff;
          // Wind: slow gusts cross the map, the stem gives a little, sprays more, leaves flutter.
          float woGust=.5+.8*(.5+.5*sin(woWind*.55-woAt.x*.085-woAt.y*.05))*(.5+.5*sin(woWind*.23+woAt.y*.061));
          float woLift=max(0.,transformed.y-.35)*max(0.,woTurn[1].y/woBig);
          float woBeat=leafTrait.w*6.283;
          vec3 woBlow=vec3(.86,0.,.42)*(.022+.020*sin(woWind*1.35+woAt.x*.46+woAt.y*.73))*woLift*woGust;
          woBlow+=vec3(sin(woWind*2.3+woBeat),.6*sin(woWind*2.9+woBeat*1.7),cos(woWind*2.1+woBeat*2.3))*(woStem?0.:leafTrait.z)*.013*woGust*min(1.,woLift);
          transformed+=woBlow*woTurn/(woBig*woBig);
        #endif`;
  }
  var woHead = "attribute vec4 leafCard,leafTrait; uniform vec4 woZoom; uniform float woWind;\n";
  // How much of a pixel a leaf covers. Taken from the size of a texel on the screen, which is the same all over a card:
  // three.js asks the neighbouring pixel instead, and that answer flips with every pixel the camera moves.
  var woEdgeOf = `
        #ifdef ALPHA_TO_COVERAGE
          float woTexels=length(dFdx(vMapUv)*vec2(textureSize(map,0)));
          // Whole quarters only: the card holds four samples a pixel and would dither anything in between, in a pattern that stays on the screen.
          diffuseColor.a=(floor(clamp((diffuseColor.a-.5)/clamp(woTexels*1.1,.12,.9)+.5,0.,1.)*4.+.5)+.01)*.25;
          if(diffuseColor.a<.02)discard;
        #else
          if(diffuseColor.a<.5)discard;
        #endif`;
  // Leaves and bark share one paint, so a tree is one draw call.
  function woLeafPaint(land) {
    const paint = land.tint(new Ms({ vertexColors: true, side: pn, map: woSheet(), alphaTest: 0.5 })), tint = paint.onBeforeCompile;
    paint.alphaToCoverage = true, paint.defines = { WOODS: 1 };
    paint.onBeforeCompile = (s, r) => {
      tint.call(paint, s, r), Object.assign(s.uniforms, woU());
      s.vertexShader = woHead + "varying vec4 vLeaf; varying vec3 vDye; uniform vec3 woSun;\n" + s.vertexShader
        .replace("#include <begin_vertex>", woPlace(false) + `
        vLeaf=vec4(leafTrait.y,min(1.,leafCard.w),0.,0.);
        vDye=color*color*2.;
        #ifdef USE_INSTANCING
          // The end of a stump is torn wood, paler in the middle.
          if(woStem)vDye*=1.-.55*woOpen*smoothstep(.12,.40,vDye.g);
          vDye=mix(vDye,vec3(1.30,.78,.38),.90*woCap);
          // No two trees share one green: a little lighter or darker, warmer or cooler.
          vec2 woWho=fract(woAt*vec2(.7548776,.5698403)+woAt.yx*vec2(.3247179,.8191725));
          vDye*=mix(vec3(1.),(.86+.28*woWho.x)*mix(vec3(.92,1.02,1.08),vec3(1.10,1.,.86),woWho.y),vLeaf.y*woLook()*(1.-.70*smoothstep(.20,.34,min(vDye.r,min(vDye.g,vDye.b)))));
        #endif`.replace("woLook()", "1."))
        .replace("transformed.xz+=vec2(sway*.036", "if(false)transformed.xz+=vec2(sway*.036").replace("lnTree=1.;", "lnTree=0.;").replace(lnTreeShy(), "")
        // A crown throws no hard shade on itself: its own shading is painted in. Neighbours and houses still do.
        .replace("#include <shadowmap_vertex>", `#ifdef USE_SHADOWMAP
          worldPosition.xyz+=woSun*(.62*vLeaf.y);
        #endif
        #ifdef USE_INSTANCING
          // On unknown land only outlines are drawn, from steps in depth: there a tree is one flat shape, not a hundred leaves.
          float woKnown=smoothstep(.18,.42,texture2D(lnVeil,woAt/vec2(textureSize(lnVeil,0))).g);
          if(woKnown<1.)gl_Position.z=mix((projectionMatrix*(viewMatrix*vec4(woAt.x,.9*woBig,woAt.y,1.))).z,gl_Position.z,woKnown);
          vLeaf.z=(leafCard.w>.5&&leafCard.w<1.5||leafCard.w>7.5)&&woKnown<.5?1.:0.;
        #endif
        #include <shadowmap_vertex>`);
      s.fragmentShader = "varying vec4 vLeaf; varying vec3 vDye;\n" + s.fragmentShader
        .replace("#include <map_fragment>", `
        vec4 woTexel=texture2D(map,vMapUv,-.4);
        {
          float hi=max(woTexel.r,max(woTexel.g,woTexel.b)),lo=min(woTexel.r,min(woTexel.g,woTexel.b));
          float own=smoothstep(.10,.26,(hi-lo)/(hi+.02));
          vec3 lit=woTexel.rgb*woTexel.rgb;
          diffuseColor.rgb=mix(vDye*lit.g*2.3,lit,own);
          diffuseColor.a=woTexel.a;
          // A mapmaker draws a wood as clouds, not as leaves.
          if(vLeaf.z>.5)diffuseColor.a=step(length(fract(vMapUv*vec2(${woCols}.,${woRows}.))-.5),.36);
        }`)
        .replace("#include <alphatest_fragment>", woEdgeOf)
        .replace("#include <color_fragment>", "")
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal=normalize(vNormal);")
        .replace("#if defined(LAMBERT) && defined(USE_COLOR) && !defined(WIND_GRASS)", `
        {
          float deep=vLeaf.x,rim=1.-abs(normal.z);
          // Snow and blossom are pale all through: little difference between sun and shade, no yellow light, blossom warm in the shade.
          float pale=smoothstep(.20,.34,min(vDye.r,min(vDye.g,vDye.b)))*vLeaf.y,rosy=pale*smoothstep(.0,.05,vDye.r-vDye.b);
          vec3 sun=directionalLights[0].direction;
          float face=dot(normal,sun);
          // Darker inside, open sky on the skin of the crown.
          outgoingLight*=mix(1.,mix(mix(.26,1.12,deep)*mix(.70,1.16,smoothstep(-.55,.75,face)),mix(.62,1.,deep)*mix(.90,.94,smoothstep(-.55,.75,face)),pale),vLeaf.y);
          // Light through the leaves where the crown is thin and the sun stands behind it.
          float through=vLeaf.y*deep*pow(rim,1.6)*smoothstep(-.75,.55,face);
          through*=1.-pale;
          outgoingLight+=diffuseColor.rgb*vec3(1.15,1.02,.42)*(.10*(vLeaf.y-pale)*deep+.85*through)*directionalLights[0].color*.30;
          outgoingLight*=mix(vec3(1.),mix(vec3(.90,.98,1.07),vec3(1.04,1.02,.92),smoothstep(-.4,.7,face)),vLeaf.y-pale);
          outgoingLight*=mix(vec3(1.),mix(vec3(1.30,1.,.66),vec3(.95,1.,1.05),smoothstep(-.3,.6,face)),rosy);
          outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.27,.63,.10))),.10*vLeaf.y);
          outgoingLight*=mix(vec3(.66,.70,.75),vec3(1.),smoothstep(.0,.34,elevation));
        }
        #if 0`);
    };
    paint.customProgramCacheKey = () => "crownvale-woods";
    return paint;
  }
  function woDepthPaint() {
    const paint = new $d({ map: woSheet(), alphaTest: 0.5 });
    paint.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, woU());
      s.vertexShader = woHead + s.vertexShader.replace("#include <begin_vertex>", woPlace(true));
    };
    paint.customProgramCacheKey = () => "crownvale-woods-shade";
    return paint;
  }

  // ----- Trees. One tile is about two metres; a grown oak stands some two and a half tiles high. -----
  var woRGB = (hex) => { const c = bn(hex); return [c.r, c.g, c.b]; };
  // How much sky a place sees in one direction past the leaf masses [x, y, z, radius].
  function woOpenSky(lobes) {
    return (x, y, z, dx, dy, dz) => { let hit = 0; for (let k = 1; k <= 5; k++) for (const [a, b, c, R] of lobes) { const s = k * 0.15, q = ((x + dx * s - a) ** 2 + ((y + dy * s - b) / 0.86) ** 2 + (z + dz * s - c) ** 2) / (R * R); q < 0.92 && (hit += 0.92 - q); } return Math.exp(-0.62 * hit); };
  }
  // A crown is a set of boughs [from, to]. Each arches out of the trunk and carries twigs left, right and above, all pointing the way it grows.
  function woBoughs(pen, list, { sort, tint, alt, l = 0.58, w = 0.27, start = 0.34, droop = 0.12, fan = 1, arch = 0.10, bark = [0.2, 0.15, 0.1], stem = "bark", r0 = 0.045, mid, high, wide, sway = 1, heart = 4, bare = 0, dim = 1, sides = 4 }) {
    const [mx, my, mz] = mid, r = pen.r, at = (q, t) => [0, 1, 2].map((i) => (1 - t) ** 2 * q.a[i] + 2 * t * (1 - t) * q.m[i] + t * t * q.b[i]);
    const all = list.map(([a, b, n, big = 1]) => { const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return { a, b, n, big, m: [0, 1, 2].map((i) => (a[i] + b[i]) / 2 + (i === 1 ? arch * long : (r() - 0.5) * 0.22 * long)) }; });
    const open = woOpenSky(all.map((q) => { const p = at(q, 0.78); return [p[0], p[1] + 0.04, p[2], 0.50 * l * q.big + 0.10]; }));
    for (const [i, q] of all.entries()) {
      const thick = r0 * (0.8 + 0.4 * r()) * Math.sqrt(q.big), F = [0, 1, 2].map((k) => q.b[k] - q.m[k]), fl = Math.hypot(...F) || 1;
      F.forEach((v, k) => F[k] = v / fl);
      const sl = Math.hypot(F[0], F[2]), S = sl > 0.12 ? [-F[2] / sl, 0, F[0] / sl] : [Math.cos(i), 0, Math.sin(i)], U = [S[1] * F[2] - S[2] * F[1], S[2] * F[0] - S[0] * F[2], S[0] * F[1] - S[1] * F[0]].map((v) => v * (S[2] * F[0] - S[0] * F[2] < 0 ? -1 : 1)), steep = sl < 0.5;
      pen.stem([[...q.a, thick], [...at(q, 0.34), thick * 0.72], [...at(q, 0.68), thick * 0.46], [...at(q, 0.97), thick * 0.16]], { sides, tint: bark, cell: stem, rank: i % 3 ? 0.44 : 0.3, light: 0.86 });
      for (let k = 0; k < q.n; k++) {
        const last = k === q.n - 1, t = last ? 0.98 : start + (0.94 - start) * (k + 0.5 * r()) / Math.max(1, q.n - 1), P = at(q, t), side = k & 1 ? 1 : -1, turn = last ? (r() - 0.5) * 0.3 : fan * (1.12 - 0.50 * t) * (0.78 + 0.44 * r()), up = last ? 0 : steep ? r() * 6.283 : [0.15, 0.75, -0.2][k % 3] + (r() - 0.5) * 0.7;
        const D = [0, 1, 2].map((j) => F[j] * Math.cos(turn) + (S[j] * side * Math.cos(up) + U[j] * Math.sin(up)) * Math.sin(turn)), dl = droop * (0.5 + r()); D[1] -= dl;
        const long = l * q.big * (last ? 1.02 : 1.08 - 0.26 * t) * (0.80 + 0.40 * r()), dn = Math.hypot(...D), X = P[0] + D[0] / dn * long * 0.62, Y = P[1] + D[1] / dn * long * 0.62, Z = P[2] + D[2] / dn * long * 0.62;
        const ox = (X - mx) / wide, oy = (Y - my) / high, oz = (Z - mz) / wide, h = Math.hypot(ox, 0.01, oz), light = Ie(0.12 + 0.54 * open(X, Y, Z, 0, 1, 0) + 0.40 * open(X, Y, Z, ox / h * 0.8, 0.6, oz / h * 0.8) + 0.10 * oy, 0.09, 1) * dim;
        const other = alt && r() < alt[1], dye = (other && alt[2] || tint).map((m) => m * (0.90 + 0.2 * r()));
        pen.twig({ x: P[0], y: P[1], z: P[2], d: D, l: long, w: w * q.big * (long / (l * q.big)) ** 0.5, sort: other ? alt[0] : sort, tint: dye, light, sway, n: [ox * 0.75 + D[0] / dn * 0.35, 0.34 + oy * 0.50 + D[1] / dn * 0.2, oz * 0.75 + D[2] / dn * 0.35], lobe: i, weight: 0.5 * light + 0.35 * r() + (last ? 0.5 : 0) });
      }
    }
    // The heart of the crown is shade, not sky.
    for (let k = 0; k < heart; k++) { const a = k * 2.4 + 1, d = 0.30 * wide * Math.sqrt(k / heart); pen.card({ x: mx + Math.cos(a) * d, y: my - high * 0.10 + (r() - 0.5) * high * 0.5, z: mz + Math.sin(a) * d, w: wide * 0.40, h: wide * 0.36, cell: "mass", tint: tint.map((v) => v * 0.9), light: 0.10, sway: 0.3, n: [0, 1, 0], lobe: "heart", weight: 1 - k * 0.1 }); }
  }
  // Three storeys of boughs. Uneven on purpose: some reach out, some stop short, and there is sky between them.
  function woCrown(pen, { low = 5, mids = 4, tops = 3, reach = 0.80, from = 0.66, y = 1.20, top = 1.92, rise = 0.34, n = [7, 6, 5] } = {}, axis = (h) => [0, h, 0]) {
    const r = pen.r, list = [], turn = r() * 6.283, far = Math.floor(r() * low);
    for (let k = 0; k < low; k++) { const a = turn + (k + 0.7 * (r() - 0.5)) / low * 6.283, big = k === far ? 1.18 : 0.86 + 0.24 * r(), d = reach * big; list.push([axis(from + 0.24 * r()), [Math.cos(a) * d, y + rise * (r() - 0.5), Math.sin(a) * d], n[0], big]); }
    for (let k = 0; k < mids; k++) { const a = turn + 0.6 + (k + 0.7 * (r() - 0.5)) / mids * 6.283, d = reach * 0.64 * (0.80 + 0.42 * r()); list.push([axis(from + 0.36 + 0.2 * r()), [Math.cos(a) * d, ti(y, top, 0.56) + rise * 0.7 * (r() - 0.5), Math.sin(a) * d], n[1], 0.9 + 0.2 * r()]); }
    for (let k = 0; k < tops; k++) { const a = turn + 1.9 + k / tops * 6.283 + r(), d = reach * 0.26 * (0.5 + 0.9 * r()); list.push([axis(ti(from, top, 0.52 + 0.1 * r())), [Math.cos(a) * d, top + 0.16 * (r() - 0.4), Math.sin(a) * d], n[2], 0.84 + 0.18 * r()]); }
    return list;
  }
  function woRoots(pen, r0, tint, cell = "bark", n = 4, top = 1.5) { for (let k = 0; k < n; k++) { const a = k / n * 6.283 + pen.r(), d = r0 * (2.1 + pen.r()); pen.stem([[0, r0 * top, 0, r0 * 0.72], [Math.cos(a) * d * 0.55, r0 * 0.55, Math.sin(a) * d * 0.55, r0 * 0.46], [Math.cos(a) * d, -0.03, Math.sin(a) * d, r0 * 0.16]], { sides: 4, tint, cell, rank: 0.7, light: 0.75 }); } }
  // Ferns, saplings and grass at the foot of the tree. They are rooted in the ground, not in the tree.
  function woFoot(pen, plants, reach = 0.55) {
    for (const [k, [cell, w, h, tint, light = 0.62]] of plants.entries()) {
      const a = k * 2.4 + pen.r() * 1.4, d = reach * (0.5 + 0.6 * pen.r());
      pen.card({ x: Math.cos(a) * d, y: h * 0.92, z: Math.sin(a) * d, w, h, roll: 0, tilt: 0.12, foot: true, cell, tint: woRGB(tint), light, sway: 0.5, n: [Math.cos(a) * 0.4, 1, Math.sin(a) * 0.4], rank: 0.44 + 0.55 * pen.r() });
    }
  }
  // Young shoots low on the trunk: they are what stays green when the crown makes way for a soldier.
  function woShoots(pen, sort, tint, n = 3, r0 = 0.09, l = 0.34) {
    for (let k = 0; k < n; k++) { const a = k * 2.4 + pen.r() * 1.5, c = Math.cos(a), s = Math.sin(a); pen.twig({ x: c * r0 * 0.7, y: 0.14 + 0.19 * pen.r(), z: s * r0 * 0.7, d: [c, 0.35 + 0.5 * pen.r(), s], l: l * (0.8 + 0.4 * pen.r()), w: l * 0.42, sort, tint: tint.map((v) => v * 0.95), light: 0.55, sway: 0.4, n: [c * 0.7, 0.7, s * 0.7], rank: 0.30 + 0.2 * k }); }
  }
  var woTrees = {
    oak(pen, tint, o = {}) {
      const bark = woRGB(o.bark ?? 0x75614b), dye = woRGB(tint), lean = (pen.r() - 0.5) * 0.16, sort = o.leaf || "oak", axis = (h) => [lean * h * 0.8, h, lean * h * 0.3];
      pen.stem([[0, -0.05, 0, 0.165], [0.01, 0.14, 0, 0.115], [lean * 0.5, 0.62, lean * 0.2, 0.092], [lean * 0.85, 1.05, lean * 0.32, 0.066], [lean * 1.0, 1.32, lean * 0.4, 0.020]], { sides: 7, tint: bark });
      woRoots(pen, 0.10, bark);
      woBoughs(pen, woCrown(pen, o.crown, axis), { sort, tint: dye, bark, mid: [lean, 1.42, 0], high: 0.95, wide: 0.98, ...o.mass });
      woShoots(pen, sort, dye);
      woFoot(pen, o.foot || [["fern", 0.24, 0.2, 0x6f8a42], ["grass", 0.17, 0.15, 0x7c9150], ["fern", 0.2, 0.17, 0x64823f]]);
    },
    // Slim and airy, white stem, thin twigs that hang.
    birch(pen, tint, o = {}) {
      const bark = woRGB(o.bark ?? 0xcfc8b8), dye = woRGB(tint), r = pen.r, bend = (r() - 0.5) * 0.26, list = [], turn = r() * 6;
      for (let k = 0; k < 14; k++) { const t = k / 13, a = turn + k * 2.4 + 0.9 * r(), h = ti(0.80, 1.98, t), d = 0.46 * Math.pow(Math.sin(Math.PI * (0.20 + 0.70 * t)), 0.7) * (0.60 + 0.70 * r()), x = bend * h / 2; list.push([[x, h, 0], [x + Math.cos(a) * d, h + 0.26 + 0.26 * r(), Math.sin(a) * d], 5, (1.06 - 0.24 * t) * (0.86 + 0.28 * r())]); }
      pen.stem([[0, -0.05, 0, 0.09], [bend * 0.25, 0.5, 0, 0.064], [bend * 0.5, 1.0, 0, 0.050], [bend * 0.75, 1.5, 0, 0.032], [bend * 1.1, 2.2, 0, 0.008]], { sides: 6, tint: bark, cell: "pale", low: 0.30, dusk: 0.80 });
      woBoughs(pen, list, { sort: "birch", tint: dye, bark: woRGB(0x4d4438), r0: 0.018, l: 0.44, w: 0.22, start: 0.10, droop: 0.42, fan: 1.25, arch: 0.10, mid: [bend * 0.8, 1.62, 0], high: 1.0, wide: 0.62, sway: 1.7, heart: 4, sides: 3, ...o.mass });
      woShoots(pen, "birch", dye, 2, 0.06, 0.28);
      woFoot(pen, o.foot || [["grass", 0.18, 0.17, 0x8a9a58], ["fern", 0.2, 0.17, 0x6f8a46]]);
    },
    willow(pen, tint, o = {}) {
      const bark = woRGB(0x7a6850), dye = woRGB(tint), r = pen.r, lean = (r() - 0.5) * 0.3, axis = (h) => [lean * h * 0.8, h, 0];
      pen.stem([[0, -0.05, 0, 0.17], [0.03, 0.2, 0, 0.125], [lean * 0.55, 0.7, 0.02, 0.105], [lean * 0.95, 1.25, 0, 0.05]], { sides: 7, tint: bark });
      woRoots(pen, 0.11, bark);
      woBoughs(pen, woCrown(pen, { low: 5, mids: 3, tops: 3, reach: 0.56, y: 1.50, top: 1.90, n: [4, 4, 4] }, axis), { sort: "olive", tint: dye, bark, l: 0.46, w: 0.22, droop: 0.42, mid: [lean, 1.55, 0], high: 0.8, wide: 0.86, sway: 1.3, heart: 4 });
      // Hanging strands all round, longest outside.
      for (let k = 0; k < 34; k++) {
        const a = k * 2.39996, d = 0.40 + 0.46 * Math.sqrt((k + 0.5) / 34), h = 0.34 + 0.24 * r(), y = 1.40 - 0.30 * d + (r() - 0.5) * 0.44;
        pen.card({ x: lean + Math.cos(a) * d, y, z: Math.sin(a) * d, w: 0.23 + 0.08 * r(), h, roll: (r() - 0.5) * 0.22, tilt: 0.2, cell: "willow", tint: dye.map((m) => m * (0.88 + 0.26 * r())), light: 0.40 + 0.5 * d, sway: 2.6, n: [Math.cos(a) * 0.9, 0.55, Math.sin(a) * 0.9], lobe: "w" + k % 6, weight: d + 0.4 * r() });
      }
      woFoot(pen, o.foot || [["reeds", 0.16, 0.24, 0x8a9a58], ["grass", 0.2, 0.17, 0x7c9450], ["fern", 0.2, 0.16, 0x6a8a44]]);
    },
    // Whorls of drooping boughs round a dark core. Snow makes the upper side of every bough one cool white.
    spruce(pen, tint, o = {}) {
      const { tiers = 13, high = 3.05, wide = 0.80, droop = 0.42, snow = 0, first = 0.34, gap = 1, top = tint, core, slim = 1 } = o, bark = woRGB(o.bark ?? 0x5a4636), r = pen.r, dye = woRGB(tint), tip = woRGB(top);
      pen.stem([[0, -0.05, 0, 0.115], [0, 0.3, 0, 0.085], [0, high * 0.45, 0, 0.046], ...(core === 0 ? [[0, high * 0.72, 0, 0.014], [0, high - 0.1, 0, 0.005]] : [[0, high * 0.60, 0, 0.010]])], { sides: 6, tint: bark, dusk: 0.6 });
      core !== 0 && pen.stem([[0, first + 0.02, 0, wide * 0.20], [0, first + 0.5, 0, wide * 0.30], [0, high * 0.60, 0, wide * 0.15], [0, high * 0.80, 0, wide * 0.070], [0, high - 0.10, 0, 0.012]], { sides: 6, tint: snow ? tip.map((m) => m * 0.66) : woRGB(core ?? tint).map((m) => m * 0.72), cell: "bark", low: 1, light: 0.8, core: 1 });
      woRoots(pen, 0.075, bark, "bark", 3);
      const limb = (y, a, l, t, extra) => {
        const c = Math.cos(a), s = Math.sin(a), down = droop * (1.20 - 0.75 * t) * (0.8 + 0.4 * r()), w = (Math.min(0.32, l * 0.50) + 0.045) * slim;
        // Three rows of three: stem, middle, tip. The rib rides high, the edges hang, the tip lifts a little.
        const row = (f, half, sag) => { const X = c * l * f, Z = s * l * f, Y = -down * l * (f * 1.5 - 0.5 * f * f) + 0.04 * f; return [[X - s * half, Y - sag, Z + c * half], [X, Y, Z], [X + s * half, Y - sag, Z - c * half]]; };
        const mix = tip.map((m, i) => ti(dye[i], m, 0.3 + 0.7 * t) * (snow ? 0.96 + 0.08 * r() : 0.86 + 0.28 * r()));
        pen.card({ y, x: 0, z: 0, strip: [row(0.04, w, w * 0.2), row(0.5, w, w * 0.42), row(1, w, w * 0.5)], fade: snow ? [0.62, 0.94, 1.04] : [0.42, 0.88, 1.14], normals: [[c * 0.5, 0.7, s * 0.5], [c * 0.85, 0.60, s * 0.85], [c, 0.46, s]], cell: snow ? (r() < 0.25 + 0.75 * t ? "snow0" : "snow1") : "spruce" + (r() < 0.6 ? 0 : 1), tint: mix, sway: 0.9, ...extra });
      };
      for (let k = 0; k < tiers; k++) {
        const t = k / (tiers - 1), y = ti(first + 0.14, high - 0.16, Math.pow(t, 0.94)), L = wide * (1 - 0.88 * Math.pow(t, 0.92)) * (0.90 + 0.2 * r()) * (k === 0 ? 0.84 : 1), n = Math.round(ti(8.4, 5, t) * gap), turn = k * 0.9 + r();
        for (let j = 0; j < n; j++) { const l = L * (0.72 + 0.50 * r()); limb(y + (r() - 0.5) * 0.05, turn + j / n * 6.283 + (r() - 0.5) * 0.5, l, t, { light: 0.46 + 0.30 * t + 0.24 * Math.min(1, l / L), lobe: k, weight: r() * 0.5 + l }); }
      }
      // The lowest boughs stay when the crown makes way.
      for (let j = 0; j < 4; j++) limb(woCut - 0.01, j * 1.6 + r(), 0.40 * (0.8 + 0.4 * r()), 0, { light: 0.5, rank: 0.25 + 0.2 * j });
      // The leader and a few sprays that break the cone.
      for (let k = 0; k < 3; k++) pen.card({ x: 0, y: high - 0.02 - k * 0.07, z: 0, w: 0.07 + 0.025 * k, h: 0.17, roll: (k - 1) * 0.3, tilt: 0.1, cell: snow ? "snow1" : "spruce1", tint: tip, light: 0.95, sway: 0.8, n: [0, 1, 0.3], rank: 0.04 + 0.1 * k });
      woFoot(pen, o.foot || [["fern", 0.2, 0.16, 0x5c7440], ["twigs0", 0.14, 0.12, 0x6a5a48, 0.5]], 0.5);
    },
    // Scots or stone pine: a bare red stem under flat clouds of needles.
    pine(pen, tint, o = {}) {
      const bark = woRGB(o.bark ?? 0x86583c), r = pen.r, { high = 2.75, spread = 0.62, pads = 7, flat = 0.55 } = o, bend = (r() - 0.5) * 0.44, lobes = [];
      for (let k = 0; k < pads; k++) { const a = k * 2.4 + r(), t = k / (pads - 1), d = spread * (k === pads - 1 ? 0.05 : 0.62 + 0.5 * r()) * (1 - 0.35 * t); lobes.push([Math.cos(a) * d + bend, high * (0.60 + 0.34 * t), Math.sin(a) * d, 0.38 - 0.05 * t]); }
      pen.stem([[0, -0.05, 0, 0.125], [0, 0.22, 0, 0.09], [bend * 0.4, high * 0.36, 0, 0.076], [bend, high * 0.68, 0, 0.054], [bend, high * 0.92, 0, 0.02]], { sides: 7, tint: bark, low: 0.7 });
      woRoots(pen, 0.085, bark);
      for (const [i, [x, y, z, R]] of lobes.entries()) { const h = ti(high * 0.46, high * 0.8, (i % 4) / 4 + r() * 0.2), f = Ie(h / (high * 0.68), 0, 1); pen.stem([[bend * f, h, 0, 0.034], [x * 0.42 + bend * 0.5, ti(h, y, 0.5) + 0.03, z * 0.42, 0.021], [x * 0.94, y - R * 0.1, z * 0.94, 0.008]], { sides: 4, tint: bark, rank: 0.5, light: 0.85 }); }
      for (const [i, [x, y, z, R]] of lobes.entries()) for (let k = 0; k < 9; k++) {
        const a = k * 2.4 + i, d = Math.sqrt(k / 9) * R, up = (1 - (d / R) ** 2) * R * flat, ox = (x + Math.cos(a) * d - bend) / spread, oz = (z + Math.sin(a) * d) / spread, w = 0.25 + 0.06 * r();
        pen.card({ x: x + Math.cos(a) * d, y: y + up * (0.5 + 0.5 * r()) - 0.03, z: z + Math.sin(a) * d, w, h: w * 0.9, cell: "pine", tint: woRGB(tint).map((m) => m * (0.86 + 0.28 * r())), light: Ie(0.30 + 0.5 * (y / high) + 0.25 * up / R + 0.15 * Math.hypot(ox, oz), 0, 1), sway: 0.8, n: [Math.cos(a) * d / R * 0.8 + ox * 0.4, 0.9, Math.sin(a) * d / R * 0.8 + oz * 0.4], lobe: i, weight: up + 0.3 * r() });
      }
      woFoot(pen, o.foot || [["heath", 0.2, 0.17, 0x7a7a48], ["grass", 0.17, 0.14, 0x8f9258]]);
    },
    palm(pen, tint, o = {}) {
      const r = pen.r, bark = woRGB(0x8a6f50), { high = 2.35, fronds = 17, long = 1.02 } = o, bend = 0.12 + 0.34 * r(), a0 = r() * 6, bx = Math.cos(a0) * bend, bz = Math.sin(a0) * bend, pts = [];
      for (let k = 0; k <= 7; k++) { const t = k / 7; pts.push([bx * t * t, -0.05 + high * t, bz * t * t, (k ? 0.082 - 0.022 * t : 0.13) * (k & 1 ? 1.10 : 0.94)]); }
      pen.stem(pts, { sides: 6, tint: bark, low: 0.7 });
      pen.stem([[bx * 0.9, high * 0.93, bz * 0.9, 0.05], [bx, high + 0.02, bz, 0.12], [bx, high + 0.10, bz, 0.03]], { sides: 6, tint: woRGB(0x6f6a34), rank: 0.3 });
      for (let k = 0; k < fronds; k++) {
        const old = k >= fronds - 4, t = k / (fronds - 4), a = k * 2.39996, c = Math.cos(a), s = Math.sin(a), l = long * (old ? 0.72 : 0.86 + 0.24 * r()), rise = old ? -0.9 : 0.95 - 1.15 * t, w = 0.165;
        let X = 0, Y = 0, e = rise; const strip = [], normals = [];
        for (let j = 0; j <= 4; j++) { const f = j / 4, half = w * (0.7 + 0.5 * Math.sin(Math.PI * Math.min(1, f + 0.12))); strip.push([[c * X - s * half, Y - half * 0.42, s * X + c * half], [c * X, Y, s * X], [c * X + s * half, Y - half * 0.42, s * X - c * half]]), normals.push([-c * Math.sin(e) * 0.5 + c * 0.3, 0.9, -s * Math.sin(e) * 0.5 + s * 0.3]), X += Math.cos(e) * l / 4, Y += Math.sin(e) * l / 4, e -= old ? 0.2 : 0.46 + 0.12 * r(); }
        pen.card({ x: bx, y: high + 0.05, z: bz, strip, normals, fade: [0.5, 0.86, 1, 1.05, 1.1], cell: "palm", wide: 0.94, tint: old ? woRGB(0xa88a55) : woRGB(tint).map((m) => m * (0.84 + 0.32 * r())), light: old ? 0.45 : 0.92 - 0.3 * t, sway: 1.6, lobe: k % 5, weight: old ? 0 : 1 - Math.abs(t - 0.5) + 0.2 * r() });
      }
      // Dates under the crown.
      for (let k = 0; k < 3; k++) { const a = k * 2.1 + a0; pen.stem([[bx + Math.cos(a) * 0.09, high - 0.02, bz + Math.sin(a) * 0.09, 0.02], [bx + Math.cos(a) * 0.15, high - 0.14, bz + Math.sin(a) * 0.15, 0.058], [bx + Math.cos(a) * 0.14, high - 0.27, bz + Math.sin(a) * 0.14, 0.012]], { sides: 5, tint: woRGB(0xb06a28), rank: 0.8 }); }
      woFoot(pen, o.foot || [["grass", 0.2, 0.18, 0xa7a35c, 0.7], ["heath", 0.18, 0.14, 0x9a9250, 0.7], ["grass", 0.16, 0.13, 0xb8a868, 0.7]], 0.42);
    },
    // Low, broad and twisted, silver leaves.
    olive(pen, tint, o = {}) {
      const bark = woRGB(0x776754), dye = woRGB(tint), r = pen.r, list = [], turn = r() * 6;
      for (const s of [-1, 1]) pen.stem([[s * 0.05, -0.05, 0, 0.13], [s * 0.05, 0.2, 0.03 * s, 0.10], [s * 0.15, 0.5, -0.05 * s, 0.08], [s * 0.22, 0.86, 0.06, 0.05], [s * 0.3, 1.12, 0.1, 0.02]], { sides: 6, tint: bark, low: 0.7 });
      for (let k = 0; k < 13; k++) { const a = turn + k * 2.4, t = k / 12, d = ti(0.78, 0.18, t) * (0.76 + 0.46 * r()), s = Math.cos(a) < 0 ? -1 : 1; list.push([[s * 0.18, 0.60 + 0.34 * t, 0], [Math.cos(a) * d, ti(0.98, 1.52, t) + 0.14 * (r() - 0.5), Math.sin(a) * d], 5, 0.9 + 0.25 * r()]); }
      woRoots(pen, 0.11, bark);
      woBoughs(pen, list, { sort: "olive", tint: dye, bark, r0: 0.036, l: 0.44, w: 0.21, droop: 0.10, mid: [0, 1.14, 0], high: 0.70, wide: 0.92, heart: 3, ...o.mass });
      woShoots(pen, "olive", dye, 2, 0.10, 0.28);
      woFoot(pen, o.foot || [["grass", 0.19, 0.15, 0xb0a565, 0.7], ["heath", 0.2, 0.15, 0x99934f, 0.7]]);
    },
    // Umbrella of the dry lands: a flat roof on forked limbs.
    acacia(pen, tint, o = {}) {
      const bark = woRGB(0x6a523c), r = pen.r, list = [], turn = r() * 6;
      for (const s of [-1, 1]) pen.stem([[0, -0.05, 0, 0.11], [s * 0.02, 0.4, 0, 0.08], [s * 0.16, 1.0, s * 0.08, 0.055], [s * 0.34, 1.6, s * 0.16, 0.026]], { sides: 6, tint: bark, low: 0.7 });
      for (let k = 0; k < 13; k++) { const a = turn + k * 2.4 + 0.4 * r(), d = 0.90 * Math.sqrt((k + 0.4) / 13), s = Math.cos(a) < 0 ? -1 : 1; list.push([[s * 0.20, 1.12, s * 0.10], [Math.cos(a) * d, 1.92 - 0.18 * d + 0.07 * r(), Math.sin(a) * d], 5, 0.9 + 0.3 * r()]); }
      woRoots(pen, 0.08, bark);
      woBoughs(pen, list, { sort: "birch", tint: woRGB(tint), bark, r0: 0.026, l: 0.42, w: 0.22, start: 0.62, droop: 0.02, arch: 0.02, mid: [0, 1.5, 0], high: 0.7, wide: 1.0, heart: 0, sway: 0.9 });
      woFoot(pen, o.foot || [["grass", 0.2, 0.17, 0xb8a868, 0.7], ["heath", 0.18, 0.14, 0x9f9450, 0.7]]);
    },
    // A fruit tree in flower: dark forked limbs in full view, small bunches along them, sky and ground between.
    blossom(pen, tint, o = {}) {
      const bark = woRGB(o.bark ?? 0x51403a), dye = woRGB(tint), r = pen.r, list = [], turn = r() * 6, lean = (r() - 0.5) * 0.14, forks = 5;
      pen.stem([[0, -0.05, 0, 0.135], [0.01, 0.16, 0, 0.096], [lean * 0.6, 0.50, 0, 0.082], [lean, 0.70, 0, 0.060]], { sides: 7, tint: bark });
      for (let k = 0; k < forks; k++) {
        const a = turn + (k + 0.6 * (r() - 0.5)) / forks * 6.283, c = Math.cos(a), s = Math.sin(a), d = 0.40 + 0.12 * r(), e = [lean + c * d, 1.14 + 0.22 * r(), s * d];
        pen.stem([[lean * 0.8, 0.58, 0, 0.056], [lean + c * d * 0.45, 0.90, s * d * 0.45, 0.044], [...e, 0.028]], { sides: 5, tint: bark, rank: 0.1, light: 0.95 });
        for (const j of [-1, 1]) { const b = a + j * (0.46 + 0.22 * r()), q = 0.48 + 0.20 * r(); list.push([e, [e[0] + Math.cos(b) * q * 0.86, e[1] + 0.22 + 0.34 * r(), e[2] + Math.sin(b) * q * 0.86], 5, 0.9 + 0.2 * r()]); }
        list.push([[lean + c * d * 0.45, 0.92, s * d * 0.45], [lean + c * 0.24 * (0.6 + r()), 1.72 + 0.24 * r(), s * 0.24 * (0.6 + r())], 5, 0.95]);
      }
      woRoots(pen, 0.09, bark);
      woBoughs(pen, list, { sort: "bloom", tint: dye, bark, r0: 0.024, l: 0.46, w: 0.23, start: 0.22, droop: 0.02, fan: 0.9, mid: [lean, 1.42, 0], high: 0.9, wide: 1.0, sway: 1.2, heart: 0, ...o.mass });
      woShoots(pen, "linden", woRGB(0x6f8646), 3, 0.09, 0.26);
      woFoot(pen, o.foot || [["flowers", 0.2, 0.17, 0x86a052, 0.8], ["grass", 0.18, 0.15, 0x83a04e, 0.75], ["flowers", 0.18, 0.15, 0x8aa455, 0.8]]);
    },
    // Burnt, dead or winter-bare: limbs and twigs only. Every twig grows out of a limb and goes its way. Snow lies along the limbs.
    bare(pen, tint, o = {}) {
      const bark = woRGB(tint), r = pen.r, high = o.high ?? 1.9, few = o.few ? 5 : 9, white = woRGB(o.snow || 0), turn = r() * 6, list = [];
      pen.stem([[0, -0.05, 0, 0.13], [0.02, 0.3, 0, 0.09], [0.05, high * 0.5, 0.03, 0.06], [0.0, high * 0.92, 0.05, 0.018]], { sides: 6, tint: bark, low: 0.75 });
      woRoots(pen, 0.09, bark);
      for (let k = 0; k < few; k++) { const t = k / (few - 1), a = turn + k * 2.4 + r() * 0.5, h = high * ti(0.36, 0.84, t), d = ti(0.62, 0.20, t) * (0.8 + 0.4 * r()), x = 0.045 * t; list.push([[x, h, 0.03], [x + Math.cos(a) * d, h + 0.34 + 0.22 * r(), Math.sin(a) * d], o.few ? 2 : 4, 1 - 0.2 * t]); }
      const from = pen.stems.length;
      woBoughs(pen, list, { sort: "twigs", tint: bark.map((m) => m * 1.05), bark, r0: 0.038, l: 0.50, w: 0.24, start: 0.30, droop: -0.10, fan: 0.75, arch: -0.06, mid: [0, high * 0.7, 0], high: 0.9, wide: 0.9, sway: 0.7, heart: 0, dim: 1 });
      if (o.snow) for (const q of pen.stems.slice(from)) pen.stem(q.points.map(([x, y, z, R], i) => [x, y + R * 0.62 + 0.004, z, i === 3 ? 0.004 : R * 0.62 + 0.004]), { sides: 4, tint: white, cell: "pale", rank: q.rank, low: 1, up: [0, 1, 0] });
      woFoot(pen, o.foot || [["heath", 0.18, 0.15, 0x6f5a48, 0.6], ["grass", 0.16, 0.13, 0x8a7a58, 0.6]]);
    },
  };
  // What grows on each map: [tree, leaf colour, share, options]. The same kinds stand together in groves.
  var woPlans = {
    river: [["oak", 0x5f7d3a, 5], ["oak", 0x6f8a3e, 4, { leaf: "linden" }], ["oak", 0x4f7040, 3], ["birch", 0x8b9a4c, 2.4], ["willow", 0x86984c, 1.2], ["spruce", 0x3f5f42, 2.2], ["pine", 0x4f6c44, 1.4], ["bare", 0x7a6c5c, 0.35, { few: 1 }]],
    woods: [["oak", 0x8a6236, 4.2], ["oak", 0x97753e, 3.6, { leaf: "maple" }], ["oak", 0x7c4632, 2.2, { leaf: "maple" }], ["birch", 0xa3873f, 2.6], ["oak", 0x71693a, 4, { leaf: "linden" }], ["spruce", 0x44604a, 1.8], ["pine", 0x57694a, 1.2], ["bare", 0x6e5c4c, 0.4, { few: 1 }]],
    ridge: [["spruce", 0x42614e, 5], ["spruce", 0xaab4be, 1.7, { snow: 1, top: 0xb4bec8, core: 0x3f5a4a }], ["pine", 0x4f6b4a, 2.4, { high: 2.9 }], ["birch", 0x9c9a4c, 2], ["oak", 0x6c7f48, 1.4], ["spruce", 0x9a8f52, 0.6, { gap: 0.74, core: 0, tiers: 12, droop: 0.24, slim: 0.84, bark: 0x6a5240 }], ["bare", 0x7c7266, 0.4, { few: 1 }]],
    mere: [["willow", 0x8a9c50, 3.6], ["oak", 0x557c44, 3.6], ["oak", 0x6b8d44, 3, { leaf: "linden" }], ["birch", 0x889c4e, 3], ["spruce", 0x3e6048, 1.6], ["oak", 0x487048, 2], ["bare", 0x74685a, 0.35, { few: 1 }]],
    oasis: [["palm", 0x7f9048, 5], ["palm", 0x8c9650, 4, { high: 1.95, long: 0.95 }], ["olive", 0x8a9468, 3.4], ["acacia", 0x8f9648, 2.6], ["palm", 0x748a48, 2.4, { high: 2.7 }]],
    fjord: [["spruce", 0xaab4be, 6, { snow: 1, top: 0xb6c0ca, core: 0x3f5a4e }], ["spruce", 0xa8b2bc, 4, { snow: 1, top: 0xb4bec8, core: 0x3f5a4e, high: 2.7, tiers: 11 }], ["spruce", 0x46604f, 2.4], ["pine", 0x4c6655, 1.6, { high: 2.8 }], ["bare", 0x8b8781, 1.4, { snow: 0xb8c2cc }]],
    bloom: [["blossom", 0xbfb4aa, 2.8], ["blossom", 0xbda9a3, 3.4], ["blossom", 0xb39a94, 1.2], ["oak", 0x6f8c42, 4.2, { leaf: "linden" }], ["birch", 0x889a4c, 2.2], ["spruce", 0x46684a, 1]],
    caldera: [["pine", 0x56663a, 4, { high: 2.35, spread: 0.74, flat: 0.45 }], ["oak", 0x6e4f36, 2.2, { bark: 0x62554a }], ["oak", 0x666a3e, 3.6, { bark: 0x62554a, leaf: "olive" }], ["bare", 0x4a3f38, 2.2], ["oak", 0x8a6a3c, 1.8, { bark: 0x62554a, leaf: "maple" }], ["spruce", 0x47543c, 1.6]],
  };
  var woBuilt = new Map();
  function woTree(map, i, seed) {
    const key = map + "/" + i + "/" + seed;
    if (woBuilt.has(key)) return woBuilt.get(key);
    const [kind, tint, , o] = woPlans[map][i], pen = new WoPen(i * 31 + seed * 7 + map.length * 101);
    woTrees[kind](pen, tint, o), pen.rank(kind === "spruce" ? 1.5 : 1);
    const set = [0, 1, 2].map((l) => pen.mesh(l));
    return woBuilt.set(key, set), set;
  }

  // ----- Planting -----
  // Groves: a slow wave per kind raises its share here and lowers it there.
  function woPick(plan, x, z, roll) {
    let sum = 0;
    const share = plan.map((p, i) => { const w = p[2] * Math.exp(2.6 * _n(x * 0.21 + i * 19.7, z * 0.21 + i * 7.3)); return sum += w, w; });
    for (let i = 0, at = roll * sum; i < share.length; i++) if ((at -= share[i]) <= 0) return i;
    return 0;
  }
  var woSeeds = 2;
  // The shader works out the same number from where the tree stands: its own distance for changing level.
  function woStepAt({ x, z }) { const v = x * 0.61803399 + z * 0.41421356; return 0.78 + 0.44 * (v - Math.floor(v)); }
  function woPlant(land, g, scene) {
    if (typeof document === "undefined") return null;
    const map = g.options.map, plan = woPlans[map] || woPlans.river, sets = new Map(), W = land.woods = { paint: woLeafPaint(land), shade: woDepthPaint(), rock: woRockPaint(land), items: [], lodes: [] };
    for (const node of [...g.nodes, ...woGone(g)]) {
      const r = ji(node.id * 467 + g.options.seed + 87), wood = node.kind === "wood", spin = r();
      if (!wood) {
        const seed = node.id % 3, key = node.kind + seed;
        if (!sets.has(key)) sets.set(key, { items: [], geo: woNode(map, node.kind, seed), ore: node.kind });
        const item = { node, scale: 0.86 + spin * 0.26, angle: r() * ks, at: woStepAt(node), dx: (r() - 0.5) * 0.2, dz: (r() - 0.5) * 0.2 };
        sets.get(key).items.push(item), W.lodes.push(item);
        continue;
      }
      const kind = woPick(plan, node.x, node.z, tfHash(node.id * 3.1)), seed = node.id % (plan[kind][2] > 2.5 ? woSeeds : 1), key = kind + "/" + seed;
      if (!sets.has(key)) sets.set(key, { items: [], geo: woTree(map, kind, seed) });
      // Trees stand a little off the middle of their tile, so no wood grows in rows.
      const item = { node, scale: 0.80 + spin * 0.42, angle: r() * ks, dx: (r() - 0.5) * 0.44, dz: (r() - 0.5) * 0.44 };
      item.at = woStepAt({ x: node.x + item.dx, z: node.z + item.dz });
      sets.get(key).items.push(item), W.items.push(item);
    }
    for (const s of sets.values()) {
      const meshes = s.geo.map((q) => { const rock = s.ore && s.ore !== "food", m = new Ki(q, rock ? W.rock : W.paint, s.items.length); return m.castShadow = m.receiveShadow = true, rock || (m.customDepthMaterial = W.shade), m.frustumCulled = false, m.count = 0, scene.add(m), m; });
      meshes[2].renderOrder = 1.6, land.groups.push({ items: s.items, meshes: meshes.slice(0, 2), clump: meshes[2], wood: !s.ore });
    }
    woDress(land, g, scene);
    return [];
  }

  // Called by tfRefresh (05u-far.js): which trees are near, far or a clump, and which are down.
  function woRefresh(land, camera) {
    const top = camera.top, W = land.woods, stale = land.game.version !== land.version, q0 = land.quality === 0, swap = q0 ? 5.8 : land.quality === 2 ? 17 : 13, thin = q0 ? 24 : 37;
    const all = top > thin * 1.24, n = tfMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements, rim = 1 + 3.5 / top;
    { const u = woU().woZoom.value; u.x = top, u.y = swap, u.z = thin; }
    if (!land.lawn) woLawn(land);
    tfGrass.value = 1 - tfFade(swap * 0.72, swap * 1.12, top);
    for (const o of land.grass) o.visible = tfGrass.value > 0;
    for (const set of W.edges || []) { const l = top > thin * 1.22 ? 2 : top > swap * 1.22 ? 1 : 0; for (let k = 0; k < 3; k++) set[k].visible = k === l; }
    if (all && land.tfAll && !W.dirty && (!stale || tfTree.value <= 0)) return;
    land.tfAll = all, land.version = land.game.version, W.dirty = false;
    let shade = 0;
    const down = [0, 0, 0], put = (k, m) => { if (W.down && down[k] < W.down[k].instanceMatrix.count) m.elements[4] += 1e-4, W.down[k].setMatrixAt(down[k]++, m); };
    for (const o of land.groups) {
      const [near, far] = o.meshes, clump = o.clump || far, high = o.wood ? 2.5 : 2.12;
      let a = 0, b = 0, c = 0;
      for (const it of o.items) {
        const q = it.node, x0 = q.x + (it.dx || 0), z0 = q.z + (it.dz || 0);
        if (o.wood ? !q.amount && !W.down : !(it.left ?? q.amount)) continue;
        if (!all) {
          const x = n[0] * x0 + n[4] + n[8] * z0 + n[12], y = n[1] * x0 + n[5] + n[9] * z0 + n[13];
          if (x > rim || x < -rim || y > rim || y < -rim) continue;
        }
        let d = it.scale;
        if (o.wood) { if (!woStand(it, x0, z0, land, put)) continue; }
        // A lode shrinks as it is dug away.
        else d *= 0.52 + 0.48 * (it.left ?? 1), gn.makeRotationY(it.angle), gn.scale(xn.set(d, d, d)), gn.setPosition(x0, 0, z0);
        // The sign tells the shader wood from ore: crowns open over soldiers, unknown ore stays off the chart.
        if (!(it.state >= 1)) gn.elements[4] = o.wood ? 1e-4 : -1e-4;
        const at = it.at || 1;
        top > thin * at ? clump === far ? far.setMatrixAt(b++, gn) : clump.setMatrixAt(c++, gn) : top > swap * at ? far.setMatrixAt(b++, gn) : near.setMatrixAt(a++, gn);
        gn.makeScale(high * d, 1, high * d), gn.setPosition(x0, 8e-3, z0), land.nodeShade.setMatrixAt(shade++, gn);
      }
      for (const [m, k] of o.clump ? [[near, a], [far, b], [clump, c]] : [[near, a], [far, b]]) m.visible = k > 0, m.count = k, k && (m.instanceMatrix.needsUpdate = true), m.boundingSphere = null;
    }
    W.down?.forEach((m, k) => { m.count = down[k], m.visible = down[k] > 0 && tfTree.value > 0.02, down[k] && (m.instanceMatrix.needsUpdate = true); });
    land.nodeShade.count = shade, land.nodeShade.instanceMatrix.needsUpdate = true, land.nodeShade.boundingSphere = null;
  }
  // Grass tufts leave the ground a few at a time.
  function woLawn(land) {
    const lawn = land.lawn = land.grass.find((o) => o.material.defines?.WIND_GRASS)?.material || true;
    if (lawn === true) return;
    const dye = lawn.onBeforeCompile;
    lawn.onBeforeCompile = (s, r) => {
      dye.call(lawn, s, r), s.uniforms.tfGrass = tfGrass;
      s.vertexShader = "uniform float tfGrass;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        if(fract(sin(dot(floor(transformed.xz*1.7),vec2(12.9898,78.233)))*43758.5453)>=tfGrass)transformed.y=-1.;`);
    };
    lawn.customProgramCacheKey = () => "crownvale-far-lawn";
  }
  gwOn("woods", {
    scene(view, app, tools, time) {
      const u = woU();
      u.woWind.value = time, view.sun && u.woSun.value.subVectors(view.sun.position, view.sun.target.position).normalize(), u.woZoom.value.w = 1 - tfTree.value, woWatch(view.land, time);
    },
  });
