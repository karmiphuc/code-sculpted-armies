  // ===== The Shogunate of Japan: black and brown lacquer, teal lacing with ivory rows, gold on the brow, flags on the back =====
  // The tools named knEast... are at the top of 04xr-jade.js. The riding code (04yh-ride.js) wraps knSwords, knSashimono and knJinbaori by name.
  // Long and short sword through the belt, edge up. drawn: the long one is in his hand, its sheath is empty.
  function knSwords(p, { drawn = 0, hex = 0x17131a, wrap = 0x26313a, fur = 0, pair = 0 } = {}) {
    if (pair && !knSeated) return knDaisho(p, pair > 1);
    for (const [len, dx, y, i] of [[72, 0.4, 101.6, 0], [42, 3.4, 104.4, 1]]) p.on(knB.hips, knB.belly, 0.3), p.at(17.4 + dx + (knSeated ? 1.6 : 0), y - (knSeated ? 0.6 : 0), 8.6 - dx - (knSeated ? 8 : 0), 1.02, 0.20, 0.0, () => {
      p.use(fur && !i ? "fur" : "lacquer", fur && !i ? fur : i ? 0x3a1f14 : hex), p.tube([[0, 8, 0], [0, -len * 0.5, 1.4], [0, -len, 5.6]], fur && !i ? [[2.0, 2.6]] : [[1.25, 1.95], [1.15, 1.85], [0.85, 1.4]], { seg: 6 }), p.use("linen", ...(i ? [knPot.cream, 0] : [1, 1])), p.tube([[0, 2.6, 0.2], [0, -4, 0.6]], [[1.7, 2.4]], { seg: 6, cap: "" });
      if (drawn && !i) return p.use("gild", knPot.gold), p.tube([[0, 7.4, 0], [0, 8.8, 0]], [[1.6, 2.3]], { seg: 7 });
      p.use("gild", knPot.gold), p.tube([[0, 8, 0], [0, 9.2, 0]], [[3.0, 3.6]], { seg: 9 }), p.use("linen", wrap), p.tube([[0, 9, 0], [0, i ? 20 : 31, -1.6]], [[1.35, 1.8]], { seg: 6 }), p.use("gild", knPot.gold), p.ball(0, i ? 21 : 32, -1.7, 1.5, 1.3, 2.0, 7, 4);
      p.far || (p.use("bone", 0xc9bda0), [0, 1, 2, 3].slice(0, i ? 2 : 4).forEach((j) => p.ball(0, 13 + j * 4.6, -0.3 * j, 1.5, 1.2, 1.3, 4, 3)));
    });
  }
  // The pair of a samurai, katana and wakizashi, worn to be seen: hilts before the belly, sheaths out behind the left hip.
  // The long one in the army's lacquer, the short one red, both ringed with gold. rich: more rings
  function knDaisho(p, rich) {
    for (const [len, x, y, z, rx, ry, hilt, i] of [[80, 20.2, 101.4, 8.6, 1.16, -0.50, 26, 0], [50, 16.2, 107.0, 14.2, 1.06, -0.72, 16, 1]]) p.on(knB.hips, knB.belly, 0.3), p.at(x, y, z, rx, ry, 0, () => {
      const way = (t) => [0, 8 - (len + 8) * t, 6.4 * t * t], ring = (t, w) => { const [, a, b] = way(t), [, c, d] = way(t + w / len); p.use("gild", knPot.gold), p.tube([[0, a, b], [0, c, d]], [[2.0, 2.9]], { seg: 7 }); };
      p.use("lacquer", ...(i ? [0x8e2a1c, 0] : [1, 1])), p.tube([way(0), way(0.33), way(0.66), way(1)], [[1.75, 2.6], [1.7, 2.5], [1.55, 2.3], [1.3, 1.9]], { seg: 7 });
      for (const t of p.far ? [0.93] : rich ? [0.02, 0.30, 0.52, 0.93] : [0.02, 0.40, 0.93]) ring(t, t > 0.9 ? 5.4 : 2.6);
      p.use("linen", knPot.cream), p.tube([way(0.12), way(0.20)], [[2.2, 3.1]], { seg: 6, cap: "" });
      p.use("gild", knPot.gold), p.tube([[0, 8.2, 0], [0, 9.6, 0]], [[3.7, 4.4]], { seg: 10 }), p.ball(0, 10 + hilt, -1.6, 1.9, 1.7, 2.5, 7, 4);
      p.use("linen", 0xd8cba6), p.tube([[0, 9.4, 0], [0, 9.6 + hilt, -1.6]], [[1.6, 2.2]], { seg: 6 });
      p.use("linen", i ? 0x5c1d16 : 0x26313a); if (p.far) p.tube([[0, 13, -0.2], [0, 6.6 + hilt, -1.4]], [[1.7, 2.3]], { seg: 5 }); else for (let k = 0, n = i ? 4 : 6; k < n; k++) { const q = 11.6 + k * (hilt - 2) / n; p.tube([[0, q, -0.06 * (q - 9)], [0, q + 2.3, -0.06 * (q - 7)]], [[1.85, 2.5]], { seg: 6 }); }
    });
  }
  // A flag on a bent pole in a socket between the shoulders. picture 2: the badge under a dark head; 5: stripes; 1: plain badge
  function knSashimono(p, { w = 34, h = 88, picture = 2, top = 238, x = 0, lean = 0, tint = 1 } = {}) {
    p.on(knB.chest).use("lacquer", 0x1a1512), p.box(x * 0.3, 128, -17.4, 6, 14, 4.4), p.use("gild", knPot.gold), p.box(x * 0.3, 133, -19.8, 7, 2, 1.4), p.use("lacquer", 0x1a1512), p.tube([[x * 0.3, 114, -19.8], [x * 0.6, 150, -22], [x + lean, top, -33]], [1.25, 1.2, 1.0], { seg: 5 }), p.tube([[x + lean, top - 1, -33], [x + lean - w - 2, top - 1, -33]], 0.85, { seg: 4 }), p.use("gild", knPot.gold), p.ball(x + lean, top + 1.4, -33, 1.9, 2.4, 1.9, 7, 5);
    p.at(x + lean, top - 1.6, -33, 0.10, Math.PI, 0, () => p.with({ col: [tint, tint, tint] }, () => knBanner(p, w, h, { picture, realm: 4, wave: 0.26, n: 6 })));
  }
  // A sleeveless coat for the field: open in front, faced with brocade, the badge between the shoulders
  function knSurcoat(p, { hem = knSeated ? 94 : 66, off = 6.6, flare = knSeated ? 3 : 6.4, cloth = [1, 1], mat = "damask", facing = ["gild", 0xa9803c, 0], badge = 1, seed = 1, fur = 0 } = {}) {
    p.use(mat, ...cloth), knCoat(p, { hem, off, flare, folds: 0.8, arc: [0.62, knTau - 0.62], seed, top: 150 });
    p.use(...facing); for (const k of xe) knEastStrip(p, [[k * 0.64, hem + 1], [k * 0.64, knMix(hem, 106, 0.55)], [k * 0.64, 106], [k * 0.66, 124], [k * 0.80, 141], [k * 1.35, 151.5], [k * 2.2, 153]], { wide: 4.4, off: off + 1.5, n: 16, thick: p.far ? 0 : 0.6, skirt: { hem, flare }, bone: knSkirtBone });
    badge && knEastMon(p, { y: 131, th: Math.PI, R: 10, off: off + 2.0, row: 4, zoom: 0.33 });
    if (fur) p.use("fur", fur), p.on((x, y) => [2, 3, knStep(150, 157, y)]).loft([[146, 17.4, 14.4, 16.4, -1], [150.6, 14.6, 13, 14.8, -0.8], [154.6, 10.6, 10.8, 11.8, -0.4]], { seg: 22, smooth: 2, arc: [0.5, knTau - 0.5], thick: p.far ? 0 : 1.6, fold: (th) => Math.sin(th * 13) * 0.6 });
  }
  function knJinbaori(p, o) { knSurcoat(p, o); }
  {
    const P = knPot, black = 0x241c16, umber = 0x3a2418, russet = 0x56301c, iron = 0x4b4641, tea = 0x7d5f3c, hemp = 0xa2916c, ink = 0x3d3a37, bark = 0x5a4331, cream = P.cream, straw = 0xb4924f, gilt = P.gilt, row = 4;

    // ----- Legs and feet -----
    // Bare feet or split socks in sandals of straw rope
    function feet(p, { sock = null, skin = 0xcc986c, high = 1.66 } = {}) {
      const W = [[0, 2.7], [0.10, 3.5], [0.36, 3.3], [0.68, 4.7], [0.84, 4.5], [0.94, 3.4], [1, 1.5]], own = sock === null ? ["skin", skin, 0] : ["linen", sock, 0], long = (t) => -7.6 + 24.5 * t, tall = (t) => knMix(knMix(9.4, 4.9, knStep(0.20, 0.66, t)), 2.2, knStep(0.70, 1, t));
      const wide = (t) => { let i = 0; while (i < W.length - 2 && W[i + 1][0] < t) i++; return knMix(W[i][1], W[i + 1][1], knStep(W[i][0], W[i + 1][0], t)); };
      for (const k of xe) {
        p.use(...own), knEastTube(p, k, true, high, 2.05, sock === null ? 0.1 : 0.7, { seg: 9, step: 0.14 });
        p.on(k > 0 ? knB.footL : knB.footR), p.at(k * 10.2, 0, 0, 0, k * 0.12, 0, () => {
          p.use(...own), p.grid(p.seg(10, 6), p.far ? 3 : 8, (q, t, o) => { const a = q * knTau, h = tall(t), c = Math.cos(a), m = Math.min(1.8, h * 0.42); o.x = -Math.sin(a) * wide(t) * (c > 0 ? 1 - 0.30 * c * c : 1), o.y = 1.5 + (c > 0 ? m + c * (h - m) : m * (1 + c * 0.98)), o.z = long(t); }), p.ball(0, 5.2, -6.8, 3.3, 4.2, 2.0, 7, 4);
          p.use("straw", straw), p.grid(2, p.far ? 4 : 9, (q, t, o) => { o.x = (1 - 2 * q) * (wide(t) + 1.0), o.y = 1.8, o.z = long(t) * 1.05 - 0.2; }, { thick: p.far ? 0 : 1.6 });
          if (p.far) return;
          p.use("straw", 0x96753c);
          p.tube([[-4.6, 1.6, 3], [-3.2, 5.6, 4.6], [0, 7.0, 6.4], [3.2, 5.6, 4.6], [4.6, 1.6, 3]], [[0.75, 0.6]], { seg: 5, cap: "" }), p.tube([[0, 2.2, 15], [0, 5.4, 11], [0, 7.0, 6.4]], [[0.6, 0.6]], { seg: 5, cap: "" }), p.tube([[-3.4, 1.8, -5.6], [-3.9, 6, -4.6], [-2.2, 9.4, 1.4], [0, 9.6, 2.8], [2.2, 9.4, 1.4], [3.9, 6, -4.6], [3.4, 1.8, -5.6]], [[0.6, 0.6]], { seg: 5, cap: "" });
        });
        p.far || (p.use("straw", 0x96753c), knEastTube(p, k, true, 1.90, 1.95, sock === null ? 0.8 : 1.3, { seg: 9, step: 0.1 }));
      }
    }
    // hose: ["bare"], ["breech", hex, dye, full, mat], ["tight", hex, dye], ["long", hex, dye]. shin: [hex, dye, tie] or null for bare shins
    function legs(p, { hose = ["breech", hemp, 0], shin = null, sock = null, skin }) {
      const [kind, hex = hemp, dye = 0, full = 4.6, mat = "wool"] = hose;
      if (kind === "bare") p.use("skin", skin), xe.forEach((k) => knEastTube(p, k, true, 0.30, 1.70, 0.1, { seg: 10 })), p.use(mat, hex, dye), xe.forEach((k) => knEastTube(p, k, true, 0.02, 0.44, (t) => 1.0 + 1.6 * t, { seg: 11, folds: 0.6, seed: k })), knRump(p, 1);
      else if (kind === "tight") knHose(p, mat, hex, dye, 0.5, { to: 1.72, folds: 0.4 });
      else if (kind === "long") {
        // The wide trousers of a man of rank: deep pleats to the ankle
        p.use(mat, hex, dye);
        for (const k of xe) { const pl = (t, th) => p.far ? 0 : Math.sin(th * 7 + k + 0.4 * Math.sin(t * 3)) * (0.3 + 0.9 * t); knEastTube(p, k, true, 0.02, 1.74, (t, th) => 1.4 + full * knStep(0.1, 1.7, t) + pl(t, th) * 0.8, { seg: 24, step: 0.2, shade: (t, th) => 1 + pl(t, th) * 0.16 }); }
        knRump(p, 1.4);
      } else knEastBreeches(p, mat, hex, dye, { full });
      if (kind !== "bare" && !shin) p.use("skin", skin), xe.forEach((k) => knEastTube(p, k, true, 1.12, 1.72, 0.1, { seg: 9 }));
      shin && knEastGaiters(p, shin[0], shin[1], { from: 1.19, tie: shin[2] ?? [cream, 0] });
      feet(p, { sock, skin });
    }

    // ----- Clothes -----
    // The cloth belt, wound twice and knotted
    function obi(p, { off = 3.2, hex = cream, dye = 0, mat = "linen", knot = 1, y = 103, wide = 4.6 } = {}) {
      p.use(mat, hex, dye), knGirdle(p, y - wide / 2, y + wide / 2, off, { folds: 0.25 });
      knot && (p.on(knB.front), p.ball(3, y, 11 + off, 2.5, 2.2, 1.6, 7, 5), p.with({ flutter: 0.03 }, () => { p.tube([[3.4, y, 11.6 + off], [5.6, y - 7, 13.4 + off], [5.2, y - 15, 15 + off]], [[1.5, 0.5], [1.7, 0.4], [1.8, 0.35]], { seg: 4 }), p.tube([[2.6, y, 11.6 + off], [0.6, y - 6, 13.6 + off], [1.4, y - 12, 15 + off]], [[1.4, 0.5], [1.6, 0.4], [1.7, 0.35]], { seg: 4 }); }));
    }
    // A long bag of rice, tied off for each day, slung from the left shoulder
    function rations(p, off = 5, hex = 0x9a8760) {
      const lump = (t) => p.far ? 0.7 : Math.pow(Math.abs(Math.sin(t * Math.PI * 9)), 0.6), way = [[-1.3, 107], [-0.75, 113], [-0.1, 121], [0.45, 131], [0.92, 142], [1.45, 150.4], [2.2, 146], [2.8, 135], [3.5, 121], [4.3, 110], [4.98, 107]];
      p.use("wool", hex), knEastStrip(p, way, { wide: (t) => 2.2 + 3.6 * lump(t), off: off - 0.6, round: (t) => 0.8 + 2.6 * lump(t), m: p.far ? 1 : 4, n: p.far ? 12 : 54, thick: p.far ? 0 : 0, bone: knTorsoBone, shade: (t) => p.far ? 1 : 0.60 + 0.46 * lump(t) });
    }
    function strawCoat(p, { low = 100 } = {}) {
      p.on((x, y) => [2, 3, knStep(150, 157, y)]);
      for (const [y0, y1, a, b, d] of [[low, 138, 25, 20, 0], [low + 18, 147, 24, 15, 1], [low + 32, 154, 20.5, 9.6, 2]]) p.use("straw", d === 1 ? 0xa3844a : straw), p.loft([[y0, a, 17.6, 19.6, -2], [knMix(y0, y1, 0.55), knMix(a, b, 0.32), 15.8, 17, -1.6], [y1, b, b * 0.78, b * 0.9, -1]], { seg: p.far ? 18 : 40, arc: [0.42, knTau - 0.42], fold: (th, t) => (p.far ? 0 : Math.sin(th * 23 + d) * 0.55 * (1 - t) + (t < 0.05 ? Math.sin(th * 41) * 0.9 : 0)), shade: (th) => 0.88 + 0.18 * Math.sin(th * 29 + d * 2) });
      p.use("straw", 0x8a6c38), p.loft([[151, 11.6, 9.4, 11, -1], [154, 9.4, 8.6, 9.8, -0.8]], { seg: 14, arc: [0.42, knTau - 0.42], thick: p.far ? 0 : 0.8 });
    }

    // ----- Armour -----
    // Colours of the lacing from the first row (u 0) to the last (u 1): how much of the army's dye; the rest is ivory
    const laces = {
      plain: (u) => u > 0.98 ? 0 : 1, solid: () => 1, fall: (u) => u < 0.12 ? 0 : u < 0.4 ? 0.45 : 1, rise: (u) => u > 0.88 ? 0 : u > 0.6 ? 0.45 : 1, twin: (u) => u > 0.30 && u < 0.62 ? 0 : 1, pale: (u) => u < 0.12 || u > 0.98 ? 1 : 0.12,
    };
    // The breast: riveted hoops of lacquered iron ("hoops"), rows of laced scales ("laced"), or smooth leather ("plain")
    function cuirass(p, { hex = black, make = "hoops", mon = 2, trim = 0, off = 3.2, lace = "plain", back = 1, ring = 0, R = 8.4 } = {}) {
      const n = make === "plain" ? 1 : p.far ? 2 : 5, lo = 104.6, hi = 134.5, laced = make === "laced", U = 0.98, mat = laced ? "kozane" : "lacquer", tone = (u) => p.use(mat, hex, laced ? laces[lace](u) : 0);
      for (let i = 0; i < n; i++) tone(lace === "fall" ? knMix(0.95, 0.3, i / Math.max(1, n - 1)) : 0.5), knEastPlate(p, knMix(lo, hi, i / n), knMix(lo, hi, (i + 1.06) / n), Math.PI, 3 * Math.PI, off + (n - i) * 0.10, { seg: 22, lip: 0.55 });
      // Upper plates: narrow, so the arms are free
      for (const c of back ? [0, Math.PI] : [0]) for (let i = 0; i < (p.far || make === "plain" ? 1 : 2); i++) tone(i ? (lace === "fall" ? 0 : 1) : (lace === "fall" ? 0.2 : 0.5)), knEastPlate(p, 133.6 + i * 5.2, p.far || make === "plain" ? 144.6 : 139.6 + i * 5.2, c - U + i * 0.10, c + U - i * 0.10, off + 0.1, { seg: 9, lip: 0.5 });
      // Edges, shoulder straps and the toggles that hold them
      p.use(trim ? "gild" : "leather", trim || 0x6b4a2c); for (const c of back ? [0, Math.PI] : [0]) knEastStrip(p, [[c - 0.92, 143.6], [c - 0.45, 145.6], [c, 145.0], [c + 0.45, 145.6], [c + 0.92, 143.6]], { wide: 1.8, off: off + 0.7, n: 8, thick: p.far ? 0 : 0.8, bone: knTorsoBone });
      p.use("lacquer", hex); for (const k of xe) p.on(knB.chest).tube([[k * 10.4, 142.6, 11.2], [k * 11.8, 148.8, 7], [k * 12.2, 151.4, -1], [k * 11.8, 148.6, -9.6], [k * 10.6, 142.4, -13.6]].filter((_, i) => !p.far || i % 2 === 0), [[2.7, 0.9]], { seg: p.far ? 4 : 5, up: [0, 1, 0] }), p.far || (p.use("bone", 0xcdbf9c), p.tube([[k * 10.2, 144.6, 12.8], [k * 10.9, 147.4, 11]], 0.9, { seg: 5 }), p.use("lacquer", hex));
      p.use(trim ? "gild" : "lacquer", trim || hex), knGirdle(p, 103.2, 105.4, off + 1.0);
      mon && mon < 3 && knEastMon(p, { y: 126, R, off: off + 0.85, row, ring }), mon > 1 && knEastMon(p, { y: 126, th: Math.PI, R, off: off + 0.85, row, ring });
    }
    // The skirt: narrow panels of laced scales on long cords. The last row is laced in ivory or edged with gold.
    function skirt(p, { hex = black, lace = "plain", n = 6, rows = 3, trim = 0, step = 6.6, wide = 0, cords = 1 } = {}) {
      const H = rows * step, top = 100.6, put = (a, y, out = 0) => { const d = (103 - y) / 26; return [Math.sin(a) * (19.8 + (5.6 + wide) * d + out), y, Math.cos(a) * (15.6 + (5.4 + wide) * d + out)]; };
      for (let i = 0; i < n; i++) {
        const a0 = (i + 0.07) / n * knTau + (n % 2 ? 0 : Math.PI / n), a1 = a0 + 0.86 / n * knTau, sheet = (y0, y1, out) => knEastSlat(p.on(knSkirtBone), p.far ? 2 : 4, 1, (s, t, o) => { [o.x, o.y, o.z] = put(knMix(a0, a1, s), knMix(y0, y1, t), out - 0.6 * t); }, 0.8);
        if (p.far) p.use("kozane", hex, laces[lace](0.4)), sheet(top - H + step, top + 2.6, 0), p.use("kozane", hex, laces[lace](1)), sheet(top - H, top - H + step, 0.5);
        else {
          for (let j = 0; j < rows; j++) p.use("kozane", hex, laces[lace](j / Math.max(1, rows - 1))), sheet(top - (j + 1.10) * step, top - j * step, 0.35 * j);
          cords && (p.use("linen", 1, 1), [0.2, 0.5, 0.8].forEach((s) => p.on(knSkirtBone).tube([[...put(knMix(a0, a1, s), top - 0.6, 0.3)], [...put(knMix(a0, a1, s), top + 2.6, -1.8)]], [[1.1, 0.4]], { seg: 4, cap: "" })));
        }
        trim && (p.use("gild", trim), sheet(top - H - 1.5, top - H + 0.3, 0.9, { thick: p.far ? 0 : 0.6 }));
      }
    }
    // Shoulder boards: six rows of scales on a curved board that hangs outside the arm and goes with it
    function board(p, k, { hex = black, lace = "plain", rows = 5, W = 13.6, H = 30, trim = 0, studs = 0 /* gold: an edge down both sides, a bar at half height, a boss */ } = {}) {
      const b = k > 0 ? 5 : 8, S = knJoint[b], n = rows, bend = (x) => 3.4 - x * x * 5.2;
      p.on(() => [2, b, 0.74]), p.at(S[0] + k * 8.2, S[1] + 2.4, S[2] - 0.6, 0, k * Math.PI / 2, 0, () => p.at(0, 0, 0, -0.27, 0, 0, () => {
        const sheet = (y0, y1, z) => knEastSlat(p, p.far ? 2 : 6, 1, (u, t, o) => { const x = u * 2 - 1; o.x = x * W * (1 + 0.05 * (y1 < -H * 0.5 ? 1 : 0)), o.y = knMix(y0, y1, t), o.z = bend(x) + z - 0.5 * t; }, 1.0), h = (H - 3) / n;
        if (p.far) p.use("kozane", hex, laces[lace](0.45)), sheet(-H + h * 1.4, -2.4, 0), p.use("kozane", hex, laces[lace](0.99)), sheet(-H, -H + h * 1.4, 0.6);
        else for (let i = 0; i < n; i++) p.use("kozane", hex, laces[lace](i / (n - 1))), sheet(-3 - (i + 1.12) * h, -3 - i * h, i * 0.28);
        p.use(trim ? "gild" : "lacquer", trim || hex), sheet(-3.6, 0.6, 1.0), trim && (sheet(-H - 1.4, -H + 0.4, 1.7));
        if (studs) {
          p.use("gild", trim), sheet(-H * 0.5 - 1.4, -H * 0.5 + 1.4, 1.9), sheet(-H, -H + 3.2, 1.9), sheet(-4, -0.6, 1.9);
          for (const e of xe) p.grid(1, p.far ? 1 : 4, (s, t, o) => { const x = e * 0.89 + (s - 0.5) * 0.24; o.x = x * W, o.y = knMix(-H, -1, t), o.z = bend(x) + 1.9 - 0.5 * t; }, { thick: p.far ? 0 : 0.6 });
          p.at(0, -H * 0.27, bend(0) + 2.2, 0, 0, 0, () => p.ball(0, 0, 0, 5.2, 5.2, 1.1, p.far ? 6 : 12, 4));
        }
        p.far || (p.use("linen", cream), xe.forEach((e) => p.tube([[e * W * 0.62, -1.2, 2.2], [e * W * 0.5, 1.4, 0.6], [e * W * 0.34, 3.6, -3.4], [e * W * 0.2, 5.0, -8.6]], 0.6, { seg: 5, cap: "" })));
      }));
    }
    // Sleeves of cloth and mail with long splints, an elbow plate and a plate on the back of the hand
    function splints(p, { hex = black, cloth = [0x3a322b, 0], trim = 0, from = 0.95 } = {}) {
      for (const k of xe) {
        p.use("linen", ...cloth), knEastTube(p, k, false, from, 1.95, 1.0, { seg: 9 }), p.use("lacquer", hex), knEastTube(p, k, false, 1.22, 1.86, 1.8, { seg: 10, arc: [k * Math.PI / 2 - 1.5, k * Math.PI / 2 + 1.5], thick: p.far ? 0 : 0.6 });
        // The plate lies on the sleeve, whatever its width, and takes the bend with it
        const lie = Math.max(1.6, ...(p.limbs || []).filter((q) => q.k === k && !q.leg).map((q) => q.r.reduce((m, r, v) => Math.abs(q.T[v / q.W | 0] - 1) < 0.17 && Math.sin(q.th[v % q.W]) * k > 0.6 ? Math.max(m, r) : m, 0) - knAlong(knArmR, 1)));
        const bend = knArmBone(k); p.on((a, b) => { const q = bend(a, b); return [q[0], q[1], knMix(q[2], 0.5, 0.6)]; }).grid(p.seg(6, 3), p.far ? 1 : 3, (s, t, o) => { const u = s * 2 - 1, w = t * 2 - 1; [o.x, o.y, o.z] = knEastLimb(k, false, 1 + w * 0.15 * (1 - 0.3 * u * u), k * Math.PI / 2 + u * 0.72 * (1 - 0.3 * w * w), lie + 0.3 + 0.9 * (1 - 0.5 * u * u - 0.5 * w * w)); }, { thick: p.far ? 0 : 0.5, flip: true });
        if (trim) p.use("gild", trim), knEastTube(p, k, false, 1.20, 1.26, 2.5, { seg: 9, step: 0.1 }), p.far || knEastTube(p, k, false, 1.82, 1.88, 2.4, { seg: 9, step: 0.1 });
        if (!p.far) { p.use(trim ? "gild" : "steel", trim || iron); for (const a of [-0.8, 0, 0.8]) p.on(knArmBone(k)).tube([1.28, 1.55, 1.8].map((t) => knEastLimb(k, false, t, k * Math.PI / 2 + a, 2.5)), [[0.7, 0.35]], { seg: 4, cap: "" }); }
      }
    }
    // Shin guards of splints with a knee plate
    function shins(p, { hex = black, trim = 0, knee = 1, cloth = [ink, 0] } = {}) {
      for (const k of xe) {
        p.use("linen", ...cloth), knEastTube(p, k, true, 1.16, 1.86, 0.8, { seg: 9 }), p.use("lacquer", hex), knEastTube(p, k, true, 1.17, 1.80, 1.9, { seg: 11, arc: [-1.9, 1.9], thick: p.far ? 0 : 0.7 });
        knee && (p.on(k > 0 ? 11 : 14, k > 0 ? 12 : 15, 0.5).grid(p.seg(8, 4), p.far ? 1 : 3, (s, t, o) => { const a = (s - 0.5) * 2.5, q = knEastLimb(k, true, knMix(1.17, 0.90 + 0.05 * Math.abs(s - 0.5) * 2, t), a, 2.6 + 1.6 * Math.sin(t * 2.4)); [o.x, o.y, o.z] = q; }, { thick: p.far ? 0 : 0.7, flip: false }));
        p.use("linen", cream), knEastTube(p, k, true, 1.28, 1.32, 2.5, { seg: 9, step: 0.1 }), p.far || knEastTube(p, k, true, 1.66, 1.70, 2.4, { seg: 9, step: 0.1 });
        if (!p.far) { p.use(trim ? "gild" : "steel", trim || iron); for (const a of [-0.9, -0.3, 0.3, 0.9]) p.on(knLegBone(k)).tube([1.2, 1.45, 1.62, 1.78].map((t) => knEastLimb(k, true, t, a, 2.7)), [[0.6, 0.35]], { seg: 4, cap: "" }); }
      }
    }
    // Thigh guards: a split apron of small plates
    function apron(p, { hex = black, dye = 1, trim = 0, from = 0.46, to = 0.93, off = 6.6 } = {}) { for (const k of xe) p.use("kozane", hex, dye), knEastTube(p, k, true, from, to, off, { seg: 9, step: 0.2, arc: [-1.25, 1.25], thick: p.far ? 0 : 0.8 }), trim && (p.use("gild", trim), knEastTube(p, k, true, to - 0.02, to + 0.03, off + 0.5, { seg: 9, step: 0.1, arc: [-1.25, 1.25], thick: p.far ? 0 : 0.5 })); }
    // Two small guards that hang before the armpits: one plate of metal, one of laced scales
    function flaps(p, hex, trim, more = 0) {
      const plate = (k, y0, y1, w, up) => knEastPlate(p, y0, y1, k * 0.80 - w, k * 0.80 + w, up + more, { seg: 4, lip: 0.3, thick: p.far ? 0 : 0.8, bone: knTorsoBone });
      p.use("gild", trim), plate(1, 129.4, 144, 0.24, 5.0), p.use("lacquer", 0x3a1f14), plate(1, 131, 142.6, 0.17, 5.7), p.use("gild", trim), p.on(knB.chest).ball(...knEastOn(0.80, 137, 6.8 + more), 1.8, 1.8, 0.9, 8, 4);
      plate(-1, 141.6, 144.4, 0.27, 5.0), [0, 1, 2].slice(p.far ? 2 : 0).forEach((i) => (p.use("kozane", hex, p.far || i < 2 ? 1 : 0), plate(-1, p.far ? 128.6 : 137.0 - i * 4.4, 142 - (p.far ? 0 : i * 4.4), 0.24, 5.0 + i * 0.2)));
      p.far || (p.use("linen", cream), xe.forEach((k) => p.on(knB.chest).tube([knEastOn(k * 0.80, 144, 5.4 + more), knEastOn(k * 0.88, 149, 4.8 + more)], 0.7, { seg: 4 })));
    }
    // The great bow of cord on a samurai's back
    function backBow(p, off = 4.6, hex = 0xc08a30) {
      const at = (x, y, up = 0) => { const q = knEastOn(Math.PI - x / 14, y, off + up); return q; };
      p.on(knB.chest).use("linen", hex); for (const k of xe) p.tube([[0, 135], [k * 4, 138.6], [k * 8, 137.4], [k * 9, 134], [k * 6, 131.6], [0, 134.4]].map(([x, y], i) => at(x, y, i && i < 5 ? 0.8 : 0.3)), 1.15, { seg: 5, cap: "" }), p.tube([[0, 134], [k * 2, 126], [k * 2.6, 117]].map(([x, y]) => at(x, y, 0.5)), 1.0, { seg: 5, cap: "" }), knEastTassel(p, ...at(k * 2.6, 117, 0.6), 9, hex, 0, 1.6), p.on(knB.chest).use("linen", hex);
      p.ball(...at(0, 134.6, 0.8), 2.0, 2.0, 1.4, 7, 5);
    }
    // ----- On the back -----
    // The storm cape: strips of silk over a cage of bamboo, filled by the wind, worn by men who carry orders
    function windCape(p, { hex = 1, dye = 1, low = 74, mon = 1, R = 27 } = {}) {
      const put = (a, t, o) => { const y = knMix(low, 151, t), b = Math.pow(Math.sin(Math.PI * knClamp(0.10 + 0.86 * t)), 0.62), r = 11 + R * 0.62 * b, back = R * b; o.x = Math.sin(a) * (r + 1.5) * -1, o.y = y + 5 * Math.sin(t * Math.PI) * Math.max(0, -Math.cos(a)) * 0, o.z = -11 + Math.cos(a) * back + (t > 0.9 ? (t - 0.9) * 40 : 0); };
      p.on((x, y) => [2, knB.cape, knStep(146, 84, y) * 0.34]).use("damask", hex, dye);
      p.hang(4, () => p.with({ flutter: 0.10 }, () => p.grid(p.far ? 9 : 30, p.far ? 7 : 12, (s, t, o) => { const a = Math.PI + (s - 0.5) * 2.9, g = Math.sin(s * Math.PI * 10); put(a, t, o), o.x *= 1 - (p.far ? 0 : 0.03 * (1 - Math.abs(g))), o.z -= p.far ? 0 : -0.7 * (1 - Math.abs(g)), o.shade = p.far ? 1 : 0.80 + 0.26 * Math.abs(g), o.flutter = 0.09 * (1 - t) * (0.3 + t) * 3; }, { flip: true })));
      mon && p.with({ mat: knMat.arms, col: [1, 1, 1], dye: 1 }, () => p.grid(p.far ? 9 : 16, p.far ? 1 : 3, (s, t, o) => { const a = -s * knTau, x = Math.cos(a) * t, z = Math.sin(a) * t; put(Math.PI + x * 0.62, 0.56 + z * 0.17, o), o.x *= 1.07, o.z = -11 + (o.z + 11) * 1.07, o.u = (1.5 + x * 0.33) / 4, o.v = (row + 0.5 - z * 0.33) / 8; }));
      p.use("linen", cream), p.on(knB.chest), knEastStrip(p, [[-2.4, 150.6], [-1.3, 151.4], [-0.55, 145], [0, 140], [0.55, 145], [1.3, 151.4], [2.4, 150.6]], { wide: 2, off: 4.2, n: 12, bone: knTorsoBone });
    }

    // ----- Heads -----
    // The soldier's war hat. shape 0 a low cone, 1 a folded dome of iron plates, 2 a tall point. The badge stands before and behind.
    const hats = [[[169.0, 19.4], [169.8, 19.6], [173.6, 13.2], [178.4, 6.6], [181.8, 2.2], [182.8, 0.5]], [[168.8, 18.4], [169.6, 18.6], [171.6, 14.4], [173.2, 11.6], [177.4, 9.2], [180.6, 5.2], [182.2, 0.6]], [[167.4, 16.8], [168.2, 17.0], [171.8, 12.6], [177.6, 8.4], [185, 4.2], [190.4, 0.8]]];
    function warHat(p, { hex = black, mat = "lacquer", shape = 0, mon = 1, rim = P.gold, cloth = 1, ribs = 0, inner = 0x5a2a1c, R = 5.8, cords = [1, 1] } = {}) {
      const H = hats[shape], tilt = 0.075, tall = (r) => { let i = 0; while (i < H.length - 2 && H[i + 1][1] > r) i++; return i ? knMix(H[i][0], H[i + 1][0], knClamp((H[i][1] - r) / (H[i][1] - H[i + 1][1]))) : H[1][0]; };
      p.on(4).use(mat, hex), p.loft(H.map(([y, r]) => [y, r, r, r, 0]), { seg: ribs ? 36 : 24, cap: "t", thick: p.far ? 0 : 0.6, tilt, back: ["lacquer", inner, 0], fold: ribs && !p.far ? (th, t) => 0.5 * Math.pow(Math.abs(Math.cos(th * 6)), 14) * (1 - t) : null });
      rim && (p.use("gild", rim), p.loft([[H[0][0] - 0.5, H[1][1] + 0.1, H[1][1] + 0.1, H[1][1] + 0.1, 0], [H[1][0] + 0.5, H[1][1] + 0.3, H[1][1] + 0.3, H[1][1] + 0.3, 0]], { seg: 24, tilt, thick: p.far ? 0 : 0.4 }));
      p.use("gild", P.gold), p.ball(0, H.at(-1)[0] + 0.3, 0, 1.5, 1.2, 1.5, 7, 4);
      mon && p.with({ mat: knMat.arms, col: [1, 1, 1], dye: 1 }, () => { for (const c of [0, Math.PI]) p.grid(p.far ? 9 : 16, 2, (s, t, o) => { const a = -s * knTau, x = Math.cos(a) * t, z = Math.sin(a) * t, r = 13.0 - z * R, th = c + x * R / 13; o.x = Math.sin(th) * r, o.z = Math.cos(th) * r, o.y = tall(r) + tilt * o.z + 0.75, o.u = (1.5 + x * 0.33) / 4, o.v = (row + 0.5 - z * 0.33) / 8; }); });
      p.use("linen", ...cords), p.tube([[9.2, 168, 2], [7.7, 158, 5], [0, 151.8, 7.6], [-7.7, 158, 5], [-9.2, 168, 2]], 0.65, { seg: 5, cap: "" });
      cloth && (p.use("linen", 1, 1).on(knNeckBone), p.with({ flutter: 0.03 }, () => p.loft([[145, 14.4, 9, 16.4, -1.4], [156, 12.6, 9, 14.4, -0.8], [169, 12.6, 11, 14, -0.4]], { arc: [1.30, knTau - 1.30], seg: 14, thick: p.far ? 0 : 0.4, fold: (th, t) => Math.sin(th * 9) * 0.7 * (1 - t) })));
    }
    // Plaited hats of the country: 0 wide and flat, 1 a deep bell that hides the brow
    function reedHat(p, { hex = straw, shape = 0, band = 1, dye = 1 } = {}) {
      const H = shape ? [[163.4, 15.6], [164, 15.8], [170, 14.2], [176, 10.8], [180.4, 6.4], [182.4, 0.8]] : [[169, 20.6], [169.7, 20.8], [173, 14.4], [177.4, 8], [181, 3], [182, 0.5]];
      p.on(4).use("straw", hex), p.loft(H.map(([y, r]) => [y, r, r, r, 0]), { seg: 26, cap: "t", thick: p.far ? 0 : 0.7, tilt: shape ? 0.10 : 0.08, back: ["straw", 0x6d5530, 0], fold: (th, t) => p.far ? 0 : (t < 0.1 ? Math.sin(th * 5 + 1) * 0.6 + Math.sin(th * 31) * 0.25 : 0), shade: (th, t) => 0.90 + 0.12 * Math.sin(t * 60) });
      band && (p.use("linen", band, dye), p.loft([[H[3][0] - 1.2, H[3][1] + 1.0, H[3][1] + 1.0, H[3][1] + 1.0, 0], [H[3][0] + 1.6, H[3][1] - 0.7, H[3][1] - 0.7, H[3][1] - 0.7, 0]], { seg: 20, thick: p.far ? 0 : 0.4, tilt: 0.08 }));
      p.use("linen", band || cream, band ? dye : 0), p.tube([[9.2, 167, 2], [7.7, 158, 5], [0, 151.8, 7.6], [-7.7, 158, 5], [-9.2, 167, 2]], 0.6, { seg: 5, cap: "" });
    }
    // A towel tied round the head, knotted at the side; plate 1: an iron plate on the brow
    function headCloth(p, { hex = 1, dye = 1, plate = 0, crown = 0 } = {}) {
      p.on(4).use("wool", hex, dye);
      if (crown) p.loft([[166.6, 10.2, 10.8, 12, 0], [171.6, 10.2, 10.9, 12.2, 0], [175.8, 8.4, 9, 10.4, -0.2], [178.8, 4.8, 4.8, 6.6, -1.2], [179.8, 0.8, 0.8, 1.6, -2.0]], { seg: 18, smooth: 2, cap: "t", fold: (th, t) => Math.sin(th * 6 + t * 7) * (p.far ? 0.3 : 0.5), shade: (th, t) => 0.84 + 0.16 * Math.sin(th * 6 + t * 7) });
      p.loft([[167.2, 10.0, 10.6, 11.8, 0.1], [169.4, 10.5, 11.1, 12.2, 0.1], [171.8, 10.0, 10.6, 11.7, 0]], { seg: 16, smooth: 2, thick: p.far ? 0 : 0.4, tilt: 0.05, fold: (th) => Math.sin(th * 4 + 1) * 0.2 });
      p.with({ flutter: 0.06 }, () => { for (const k of xe) p.tube([[k * 0.8, 169.4, -11.8], [k * 2.8, 165, -14.8], [k * 4.6, 156, -16]], [[1.5, 0.4], [1.9, 0.35], [1.7, 0.3]], { seg: 4 }); }), p.ball(0, 169.4, -12.4, 1.9, 1.6, 1.4, 7, 5);
      plate && (p.use("steel", P.steel), p.grid(p.far ? 4 : 9, 1, (s, t, o) => { const a = (s - 0.5) * 1.7; o.x = Math.sin(a) * 10.9, o.y = 167.8 + t * 4.4 + 0.6 * Math.cos(a * 1.6) * (t ? 1 : -1), o.z = Math.cos(a) * 11.6 + 0.4; }, { thick: p.far ? 0 : 0.7 }));
    }
    // The hair of a man without a master: drawn up and tied, loose locks before the ears
    function wildHair(p) {
      const curl = (th, t, y) => Math.sin(th * 11 + y * 0.5) * 0.4;
      p.on(4).use("hair", 0x1b1512), p.loft([[157, 8.8, 5, 10.2, -0.3], [163, 9.4, 6, 11.2, 0.1], [169, 9.5, 9.0, 11.2, 0.2]], { arc: [0.95, knTau - 0.95], seg: 16, smooth: 2, fold: curl }), p.loft([[168.6, 9.4, 9.6, 11.1, 0.2], [174, 8.4, 9.0, 10.2, -0.2], [178.4, 5.2, 5.6, 7.0, -1.4], [180.4, 1.8, 1.8, 3.0, -2.8]], { seg: 16, smooth: 2, cap: "t", fold: curl });
      p.with({ flutter: 0.03 }, () => { for (const [x, l, z] of [[0, 15, 0], [-1.8, 12, 1], [1.9, 13, 0.6], [0.6, 10, -2]]) p.tube([[0, 179, -5], [x * 0.7, 185.6, -7], [x * 1.6, 186, -11 + z], [x * 2.4, 186 - l, -14 + z]], [1.2, 1.7, 1.7, 0.4], { seg: 5 }); for (const k of xe) p.tube([[k * 8.4, 168, 5.6], [k * 9.0, 162, 6.2], [k * 8.2, 153, 6.4]], [0.9, 1.0, 0.3], { seg: 4 }); });
      p.use("linen", 1, 1), p.tube([[0, 179.6, -5.2], [0, 182.6, -6.2]], 1.9, { seg: 7, cap: "" });
    }
    // The cowl of the warrior monks: long bands wound round jaw and crown, a window for the eyes, the ends down the back
    function cowl(p, { hex = 0xc2b697, dye = 0, out = 0.6 } = {}) {
      const band = (th, y) => p.far ? 0 : Math.pow(Math.abs(Math.sin(y * 0.62 + Math.sin(th - 0.4) * 1.5)), 0.7), fold = (th, t, y) => 0.75 * band(th, y) - 0.3, shade = (th, t, y) => 0.78 + 0.26 * band(th, y);
      p.use("wool", hex, dye).on((x, y) => [2, 3, knStep(146, 156, y)]), p.loft([[136.6, 21.4 + out, 14.6 + out, 17 + out, -1], [142, 20.4 + out, 14.2 + out, 16.2 + out, -1.2], [147.6, 16.0 + out, 12.2 + out * 0.6, 14.2 + out * 0.6, -1.0], [152, 10.8, 10.6, 11.8, -0.5], [155.4, 9.4, 10.0, 11, 0]], { seg: 26, smooth: 2, thick: p.far ? 0 : 0.7, fold: (th, t) => p.far ? 0 : Math.sin(th * 6 + 1) * 1.1 * (1 - t) + Math.sin(th * 11) * 0.4 * (1 - t), shade: (th, t) => p.far ? 1 : 0.92 + 0.13 * Math.sin(th * 6 + 1) * (1 - t) });
      p.on((x, y) => [3, 4, knStep(150, 157, y)]), p.loft([[149.6, 10.4, 12.4, 11.4, -0.2], [153, 9.6, 12.4, 10.8, 0], [156, 9.4, 12.2, 11.0, 0.2], [159.2, 9.4, 11.8, 11.3, 0.3], [160.8, 9.0, 10.6, 11.3, 0.3]], { seg: 20, smooth: 2, fold, shade });
      p.on(4), p.loft([[159.4, 9.4, 8, 11.6, 0], [164, 9.8, 9.4, 12, 0], [169, 9.9, 9.8, 12, 0]], { arc: [0.98, knTau - 0.98], seg: 16, smooth: 2, thick: p.far ? 0 : 0.7, fold, shade }), p.loft([[167.6, 10.1, 10.9, 12.2, 0], [171.4, 10.2, 11.2, 12.2, 0], [176, 9.0, 9.8, 10.8, -0.2], [180, 5.8, 6.4, 7.2, -0.6], [182, 1, 1, 1.4, -0.8]], { seg: 20, smooth: 2, cap: "t", fold, shade });
      p.far || tails(p, hex, dye, out);
    }
    function tails(p, hex, dye, out = 0.6) { p.use("wool", hex, dye).on((x, y) => y > 150 ? [3, 4, knStep(150, 162, y)] : [2, 3, knStep(136, 150, y)]), p.with({ flutter: 0.05 }, () => { for (const [x, l] of [[-2.6, 34], [2.2, 27]]) p.tube([[x * 0.3, 163, -12.0], [x, 156, -14.8 - out], [x * 1.5, 163 - l * 0.7, -19.4 - out * 1.5], [x * 1.7, 163 - l, -20.4 - out * 1.8]], [[1.6, 0.8], [2.6, 0.7], [3.1, 0.5], [3.3, 0.4]], { seg: 5 }); }), p.ball(0, 162.6, -12.6, 2.6, 2.2, 1.6, 7, 5); }
    // The small black cap of the mountain monks, tied on the brow
    function tokin(p) { p.on(4).use("lacquer", 0x16130f), p.at(0, 172.4, 9.4, -0.42, 0, 0, () => p.loft([[-0.4, 4.0, 4.0], [2.6, 4.2, 4.2], [5.4, 2.6, 2.6], [6.4, 0.5, 0.5]], { seg: 8, cap: "t" })), p.use("linen", 1, 1), p.tube([[4, 172, 9.4], [9.6, 169, 3], [7.7, 158, 5], [0, 151.8, 7.6], [-7.7, 158, 5], [-9.6, 169, 3], [-4, 172, 9.4]], 0.7, { seg: 5, cap: "" }); }
    // Crests of gilded metal on the brow. s: size. 1 horns, 2 crescent, 3 sun with rays, 4 horns and a sword, 5 antlers, 6 the badge in a ring, 7 a tall leaf
    function crest(p, kind, s = 1) {
      p.on(4).use("brass", 0xd2a03c);
      const horn = [[0.4, -2], [5, -0.6], [10.4, 6], [15.6, 18], [20.6, 32], [27, 43], [15.8, 36], [10.4, 23], [6.4, 11], [0.4, 5]], z = 14.8;
      p.at(0, 170.6, z, -0.16, 0, 0, () => p.scaled(s, s, 1, () => {
        if (kind === 1 || kind === 4) for (const k of xe) p.slab(horn.map(([x, y]) => [k * x * (kind === 4 ? 1.08 : 1), y * (kind === 4 ? 0.86 : 1)]), 0, 1.6);
        if (kind === 1) p.ball(0, 2, 0.6, 5, 5, 1.6, 10, 4);
        if (kind === 4) p.slab([[-1.6, 2], [1.6, 2], [2.6, 20], [1.8, 40], [0, 48], [-1.8, 40], [-2.6, 20]], 0.6, 1.4), p.ball(0, 2, 1, 5.4, 4, 1.8, 10, 4);
        if (kind === 2) p.slab([[0, -2], [10, 0.6], [18.6, 7.6], [24, 18.6], [25.4, 31], [19.6, 20], [12.4, 11], [5.6, 6.8], [0, 5.6], [-5.6, 6.8], [-12.4, 11], [-19.6, 20], [-25.4, 31], [-24, 18.6], [-18.6, 7.6], [-10, 0.6]], 0, 1.7);
        if (kind === 3) p.slab(Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 9 : 15.6; return [r * Math.sin(i / 24 * knTau), 14 + r * Math.cos(i / 24 * knTau)]; }), 0, 1.0), p.slab(Array.from({ length: 16 }, (_, i) => [8.4 * Math.sin(i / 16 * knTau), 14 + 8.4 * Math.cos(i / 16 * knTau)]), 0.6, 1.6);
        if (kind === 6) p.slab(Array.from({ length: 18 }, (_, i) => [9.4 * Math.sin(i / 18 * knTau), 10 + 9.4 * Math.cos(i / 18 * knTau)]), 0, 1.4), p.use("arms", 1, 1), p.slab(Array.from({ length: 16 }, (_, i) => [7.8 * Math.sin(i / 16 * knTau), 10 + 7.8 * Math.cos(i / 16 * knTau)]), 1.0, 0.6, { map: (x, y) => [(1.5 + x / 24) / 4, (row + 0.5 - (y - 10) / 24) / 8] });
        if (kind === 7) p.slab([[-3, -1], [3, -1], [7, 12], [6.4, 26], [0, 40], [-6.4, 26], [-7, 12]], 0, 1.4), p.use("lacquer", black), p.slab([[-0.7, 2], [0.7, 2], [0.7, 33], [-0.7, 33]], 0.8, 0.8);
      }));
      if (kind === 5) { p.use("bone", 0x9b7a48); for (const k of xe) p.tube([[k * 7, 172, 8], [k * 14, 182, 9], [k * 17, 194, 8], [k * 14, 206, 5]], [1.7, 1.6, 1.3, 0.3], { seg: 6 }), p.tube([[k * 13, 180, 9], [k * 22, 186, 11], [k * 25.4, 195, 11]], [1.4, 1.1, 0.2], { seg: 5 }), p.tube([[k * 17, 193, 8], [k * 24, 201, 7], [k * 25, 208, 6]], [1.2, 0.9, 0.2], { seg: 5 }); }
    }
    // The helmet: a ribbed bowl, a wide neck guard of laced lames, turned-back wings, a crest and a mask
    function helm(p, { hex = black, bowl = "lacquer", dye = 1, light = 1, front = 0, size = 1, mask = 0, trim = P.gold, wide = 1, brow = 0, hair = 0 } = {}) {
      p.on(4).use(bowl, hex), p.loft([[168, 10.7, 11.9, 12.4, 0], [173.4, 10.6, 11.7, 12.2, 0], [179, 8.5, 9.4, 9.9, 0], [183.4, 4.4, 4.8, 5.2, 0], [184.8, 1.6, 1.8, 2, 0]], { seg: p.far ? 16 : 28, smooth: 2, cap: "t", fold: p.far ? null : (th) => 0.42 * Math.pow(Math.abs(Math.cos(th * 8)), 10) });
      p.use("gild", trim), p.loft([[184.2, 2.6, 2.6, 2.6, 0], [186.2, 1.9, 1.9, 1.9, 0], [187.2, 0.8, 0.8, 0.8, 0]], { seg: 9, cap: "t" }), p.loft([[167.2, 11.2, 12.4, 12.8, 0], [169.2, 11.2, 12.4, 12.8, 0]], { seg: 20, thick: p.far ? 0 : 0.4 });
      if (!p.far) for (const a of [-0.42, 0, 0.42]) p.tube([[170, 12], [174.4, 11.8], [179.6, 9.2], [183.6, 4.8]].map(([y, r]) => [Math.sin(a) * r * 0.92, y, Math.cos(a) * r]), [[0.5, 0.3], [0.45, 0.3], [0.35, 0.3], [0.2, 0.2]], { seg: 4, cap: "" });
      p.use("lacquer", hex === black ? 0x241a17 : hex), p.grid(p.seg(11, 5), 2, (s, t, o) => { const a = (s - 0.5) * 2.2, r = 1 + (1 - t) * 0.36; o.x = Math.sin(a) * 11.4 * (r * 0.9 + 0.1), o.z = Math.cos(a) * 12.5 * r, o.y = 166.2 + t * 2.6; }, { thick: p.far ? 0 : 0.6 });
      const n = p.far ? 2 : 5, w = (q) => 11.8 + 10.4 * wide * Math.pow(q, 1.2), y = (q) => 168.6 - 17.6 * q;
      for (let i = 0; i < n; i++) {
        const u = p.far ? [0, 0.78][i] : i / n, v = p.far ? [0.80, 1.02][i] : (i + 1.14) / n, last = i === n - 1;
        p.on(() => [3, 4, 0.55 + 0.45 * (1 - u)]).use("kozane", hex === black ? 0x211b18 : hex, last && light ? 0 : dye), p.loft([...(last || p.far ? [] : [[y(v) + 0.3, w(v) - 0.9, w(v) - 0.9, w(v) + 0.9, -0.6]]), [y(v), w(v), w(v), w(v) + 1.8, -0.6], [y(u), w(u) - 0.3, w(u), w(u) + 1.0, -0.3]], { arc: [1.02, knTau - 1.02], seg: p.far ? 14 : 16, thick: last && !p.far ? 0.8 : 0, back: ["lacquer", 0x4a2016, 0] });
        last && trim && (p.use("gild", trim), p.loft([[y(v) - 0.7, w(v) + 0.3, w(v) + 0.3, w(v) + 2.2, -0.6], [y(v) + 0.8, w(v) + 0.1, w(v) + 0.1, w(v) + 1.9, -0.6]], { arc: [1.02, knTau - 1.02], seg: 18, thick: p.far ? 0 : 0.4 }));
      }
      // Turned-back wings with the badge on them
      for (const k of xe) p.on(4), p.at(k * 13.2, 164.2, 8.2, 0, k * 0.55, -k * 0.14, () => { p.use("gild", trim || P.brass), p.slab([[-4.6, -5.4], [4.4, -5.8], [5.6, 4.4], [-4.2, 5.2]], 0, 0.9), p.use("arms", 1, 1), p.at(0, 0, 0.6, 0, 0, 0, () => p.slab([[-3.8, -4.6], [3.7, -4.9], [4.7, 3.6], [-3.5, 4.4]], 0, 0.3, { map: (x, y2) => [(1.5 + x / 17) / 4, (row + 0.5 - y2 / 17) / 8] })); });
      if (brow) p.on(4).use("fur", brow), p.loft([[168.4, 11.6, 12.9, 13.2, 0], [170.6, 12.8, 14, 14.4, 0], [173, 11.6, 12.8, 13.2, 0]], { seg: 22, fold: (th) => Math.sin(th * 17) * 0.4 });
      front && crest(p, front, size);
      hair && mane(p, hair);
      mask && face(p, mask, dye);
      p.on(4).use("linen", mask ? cream : 1, mask ? 0 : 1), p.tube([[8.6, 162, 5.4], [6, 154, 8], [0, 150.6, 9.6], [-6, 154, 8], [-8.6, 162, 5.4]], 0.8, { seg: 5, cap: "" }), p.ball(0, 150.4, 9.8, 1.5, 1.3, 1.2, 6, 4);
    }
    // A wig of white yak hair over the helmet, the pride of a great lord
    function mane(p, hex) {
      p.use("plume", hex).on((x, y) => y < 156 ? [3, 4, knStep(136, 156, y) * 0.7 + 0.3] : [4, knB.crest, 0.2]);
      for (const [a, r, low] of [[1.18, 0, 136], [1.30, 1.8, 146]]) p.with({ flutter: 0.05 }, () => p.loft([[low, 26 - r, 20, 27.4 - r, -3], [150, 25.4 - r, 19, 26.6 - r, -2.4], [156, 23.4 - r, 18, 24.2 - r, -2], [163, 19.4 - r, 17, 19.8 - r, -1.2], [171, 14.4 - r * 0.5, 14, 14.8 - r * 0.4, -0.4], [180, 10.8, 10.4, 11.2, -0.4], [186, 4.4, 3, 4.6, -0.6]], { arc: [a, knTau - a], seg: p.far ? 14 : r ? 26 : 40, smooth: r || p.far ? 1 : 2, fold: (th, t) => p.far ? 0 : Math.sin(th * 19 + r) * 0.8 * (1 - t * 0.6) + (t < 0.05 ? Math.sin(th * 31) * 1.6 : 0), shade: (th) => p.far ? 1 : 0.84 + 0.20 * Math.sin(th * 19 + r) }));
      p.on(knB.crest).use("plume", hex), p.with({ flutter: 0.06 }, () => { for (let i = 0; i < (p.far ? 4 : 9); i++) { const a = i / (p.far ? 4 : 9) * knTau; p.tube([[0, 184, -1], [Math.sin(a) * 5, 192, Math.cos(a) * 4 - 2], [Math.sin(a) * 11, 186, Math.cos(a) * 9 - 4], [Math.sin(a) * 13, 176, Math.cos(a) * 11 - 5]], [1.4, 2.4, 2.2, 0.4], { seg: 5 }); } });
    }
    // The iron half mask with its whiskers, and the laced guard of the throat
    function face(p, kind, dye = 1) {
      const skin = [0, 0x2a1a14, 0x1b1a1c, 0x4e2a1a][kind];
      p.on(4).use("lacquer", skin), p.loft([[151.2, 3.4, 5.8, 2, 4.4], [153.4, 6.2, 7.6, 4, 3.0], [156.6, 8.2, 8.9, 5, 1.8], [159.6, 8.8, 9.3, 6, 1.2], [162.8, 9.0, 9.0, 7, 0.9]], { arc: [-1.7, 1.7], seg: 14, smooth: 2, thick: p.far ? 0 : 0.5, fold: (th, t, y) => 0.45 * Math.sin(y * 1.7) * (Math.abs(Math.sin(th)) > 0.3 ? 1 : 0.1) }), p.tube([[0, 165.6, 9.4], [0, 163, 11.2], [0, 161.2, 12.4], [0, 160.2, 10.4]], [[0.9, 0.8], [1.2, 1.1], [1.9, 1.4], [1.4, 0.8]], { seg: 7 });
      p.use("lacquer", 0x0f0706), p.ball(0, 157.0, 10.5, 3.2, 1.15, 0.8, 8, 4), p.far || (p.use("bone", 0xcfc3a4), p.ball(0, 157.9, 10.9, 2.5, 0.4, 0.5, 6, 3));
      p.use("hair", 0xb8ae98); for (const k of xe) p.tube([[k * 0.5, 159.8, 11.8], [k * 3.8, 159.2, 11.0], [k * 7.4, 155.4, 8.8]], [0.7, 1.1, 0.2], { seg: 5 }); p.tube([[0, 153.6, 9.4], [0, 149, 10.8], [0, 144.6, 11.0]], [1.3, 1.5, 0.2], { seg: 5 });
      throat(p, dye);
    }
    function throat(p, dye = 1) { p.on((x, y) => [2, 3, 0.55]); for (const [y0, y1, r, d] of p.far ? [[141, 152, 13.6, dye]] : [[141.4, 145.6, 14.2, 0], [145, 149, 12.6, dye], [148.6, 152.6, 10.8, dye]]) p.use("kozane", 0x1f1c20, d), p.loft([[y0, r, r + 1.4, 9, -0.4], [y1, r - 2.0, r - 0.8, 8, 0.2]], { arc: [-1.35, 1.35], seg: 11, thick: p.far ? 0 : 0.7 }); }

    // ----- Whole suits -----
    // A plain man: legs, wrapped coat, belt, and what armour his lord lends him. a: see the book below
    knSuit.jpFoot = function (p, a) {
      const skin = a.skin, worn = a.plate;
      legs(p, { hose: a.hose, shin: a.shin, sock: a.sock ?? null, skin });
      knEastCoat(p, { cloth: a.cloth, mat: a.mat, snug: a.snug ?? (worn ? 1 : 0), hem: knSeated ? Math.max(a.hem ?? 0, worn ? 94 : 86) : a.hem ?? (worn ? 90 : 84), off: worn ? 0.9 : 1.2, folds: worn ? 0.4 : 0.9, blouse: worn ? 0.4 : 1.4, sleeve: a.sleeve, wide: a.wide, collar: a.collar, seed: a.v + 1, skin, bare: a.bare, tied: a.tied, flare: a.flare });
      a.arms && splints(p, { hex: a.arms === 1 ? black : a.arms, trim: a.trim });
      if (worn) cuirass(p, { hex: black, trim: a.trim || 0, ring: a.trim || 0, ...worn }), a.skirt !== 0 && skirt(p, { hex: worn.hex ?? black, ...a.skirt });
      a.boards && xe.forEach((k) => board(p, k, { hex: worn?.hex ?? black, rows: 3, W: 9.6, H: 19, ...a.boards }));
      a.belt !== 0 && obi(p, { off: worn ? 4.9 : 3.2, ...a.belt });
    };
    // The second breastplate of an elite: heavy lames of iron over the laced one, a gold edge on each, a high gilt collar and the badge in a gold ring
    function breast(p, { hex = black, trim = gilt } = {}) {
      const n = p.far ? 2 : 4, lo = 106.5, hi = 135;
      for (let i = 0; i < n; i++) { const y0 = knMix(lo, hi, i / n), y1 = knMix(lo, hi, (i + 1.08) / n); p.use("lacquer", hex), knEastPlate(p, y0, y1, Math.PI, 3 * Math.PI, 5.5 + (n - i) * 0.14, { seg: 22, lip: 0.7, thick: 1.1 }), p.use("gild", trim), knEastPlate(p, y0 - 0.8, y0 + 1.7, Math.PI, 3 * Math.PI, 6.5 + (n - i) * 0.14, { seg: 22, lip: 0.2, thick: p.far ? 0 : 0.5 }); }
      for (const c of [0, Math.PI]) p.use("lacquer", hex), knEastPlate(p, 134, 144.4, c - 0.86, c + 0.86, 5.2, { seg: 9, lip: 0.6, thick: 1.1 }), p.use("gild", trim), knEastPlate(p, 140.6, 145.2, c - 0.88, c + 0.88, 5.6, { seg: 9, lip: 0.2 }), p.far || knEastPlate(p, 134.2, 136.2, c - 0.84, c + 0.84, 6.2, { seg: 9, lip: 0.2 });
      knEastMon(p, { y: 125, R: 9.2, off: 7.4, row, ring: trim });
    }
    // The full harness of a man of rank
    knSuit.jpHarness = function (p, a) {
      const { hex = black, trim = gilt, cloth = [1, 1], hose = [tea, 0], plate = {}, lace = "plain", rows = 4, sock = 0xb8ad92 } = a, great = a.great ? 1 : 0;
      legs(p, { hose: ["breech", hose[0], hose[1], 3.6, "damask"], shin: null, sock, skin: a.skin }), shins(p, { hex, trim }), apron(p, { hex, trim: a.rich ? trim : 0 });
      knEastCoat(p, { cloth, mat: "damask", snug: 1, hem: 96, off: 0.9, folds: 0.4, blouse: 0.3, sleeve: 1.30, wide: 2.2, seed: a.v + 1, skin: a.skin, collar: [cream, 0] }), splints(p, { hex, trim });
      cuirass(p, { hex, make: "laced", mon: 0, trim, lace, ...plate }), skirt(p, { hex, lace, n: 7, rows, trim }), xe.forEach((k) => board(p, k, { hex, lace, trim, rows: 5, ...(great ? { rows: 6, W: 17.4, H: 41, studs: 1 } : 0), ...a.boards })), great && breast(p, { hex, trim }), a.rich && flaps(p, hex, trim, great * 2.4);
      great && xe.forEach((k) => { p.use("gild", trim), knEastTube(p, k, true, 0.90, 1.10, 5.0, { seg: 9, step: 0.1, arc: [-1.0, 1.0], thick: p.far ? 0 : 0.6 }), knEastTube(p, k, false, 1.66, 1.88, 2.9, { seg: 9, step: 0.1 }); }), a.belt !== 0 && obi(p, { off: 5.0 + great * 1.4, wide: 3.8, ...a.belt }), a.bow !== 0 && backBow(p, 4.8 + great * 2.2, a.bow || P.gold);
    };
    // A long robe with wide sleeves: priests, hunters, men of the court
    knSuit.jpRobe = function (p, a) {
      const { cloth = [cream, 0], mat = "wool", hem = 21, under = [cream, 0], wide = 7, sleeve = 1.72, belt = {} } = a;
      legs(p, { hose: ["tight", under[0], under[1]], shin: null, sock: 0xb8ad92, skin: a.skin }), hem > 12 && (p.use("linen", ...under), knCoat(p, { hem: hem - 7, top: 110, off: 0.6, flare: 7.4, folds: 1, n: 8, under: hem + 6, seed: a.v + 2 }));
      p.use("linen", ...under), knSleeves(p, "linen", ...under, 0.8, { from: 0.9, to: 1.9, folds: 0.4 }), knEastCoat(p, { cloth, mat, snug: 1, hem, off: 1.6, flare: 9.4, folds: 1.0, sleeve, wide, collar: a.collar ?? [cream, 0], seed: a.v + 1, skin: a.skin }), belt !== 0 && obi(p, { off: 4.0, ...belt });
    };

    // ----- The book -----
    const H = {
      bare: () => knHat(null, "all"), wild: () => knHat((p) => wildHair(p), "none", { plume: 1 }), war: (q) => knHat((p) => warHat(p, q), "rim"), reed: (q) => knHat((p) => reedHat(p, q), "rim"), band: (q) => knHat((p) => headCloth(p, q), "all"), wrap: (q) => knHat((p) => headCloth(p, { ...q, crown: 1 }), "rim"),
      helm: (q) => knHat((p) => helm(p, q), "none", { plume: 1 }), cowl: (q) => knHat((p) => cowl(p, q)), eboshi: () => knHat((p) => knEboshi(p), "rim"), tokin: () => knHat((p) => tokin(p), "all"),
      eboshiBand: () => knHat((p) => { knEboshi(p), headCloth(p, { hex: cream, dye: 0 }); }, "rim"),
    };
    const steed = { cloth: 1, japan: 1, seat: 3, breed: "steppe" };
    // Cloth of the ranks: the army's dye deep, washed out or fresh; undyed hemp and tea beside it
    const dyed = [[1, 1], [0.86, 1], [1.12, 1], [0.94, 1]], coats = [black, umber, black, iron], hoses = [hemp, bark, tea, ink];
    const drawnSwords = (p) => knSwords(p, { drawn: 1 });
    knDress("japan", {
      people: { skin: 0xcc986c, hair: [0x17120f, 0x1f1713, 0x2a2422], beard: [0, 1, 5, 0, 2], cut: [3, 3, 3, 3] },
      worker(p, c, o) {
        const v = c.variant, skin = o.skin;
        if (c.female) { legs(p, { hose: ["bare", cream, 0], skin }), knEastCoat(p, { cloth: v === 1 ? [hemp, 0] : [v === 3 ? 0.86 : 1, 1], hem: 30, flare: 6, folds: 1, sleeve: 1.2, wide: 4, collar: v % 2 ? [1, 1] : [cream, 0], seed: v + 1, skin, tied: v < 2 ? [cream, 0] : 0 }), obi(p, { hex: v % 2 ? 1 : tea, dye: v % 2 ? 1 : 0, wide: 9, y: 105, knot: 0 }); p.use("linen", v === 1 ? 1 : v === 3 ? cream : [cream, 0, hemp][v], v === 1 ? 0.9 : 0), p.on(knB.front).grid(p.seg(8, 4), 4, (s, t, q) => { const a = (s - 0.5) * 1.5; [q.x, q.y, q.z] = knEastOn(a, knMix(46, 101, t), 4.4 + Math.sin(s * 17) * 0.3, { hem: 30, flare: 6 }); }, { thick: p.far ? 0 : 0.6 }); return; }
        legs(p, { hose: [["bare", cream, 0], ["tight", ink, 0], ["breech", bark, 0, 3.4], ["bare", hemp, 0]][v], shin: v === 2 ? [hemp, 0] : null, skin });
        knEastCoat(p, { cloth: [[1, 1], [hemp, 0], [0.88, 1], [0.94, 1]][v], hem: [66, 80, 86, 68][v], flare: 4, sleeve: 1.02, wide: 2.6, collar: v === 1 ? [1, 1] : [cream, 0], seed: v + 1, skin, tied: v === 1 ? [1, 1] : 0 }), obi(p, { hex: v % 2 ? 1 : cream, dye: v % 2 ? 1 : 0, off: 4.4 });
        v === 1 && (p.use("linen", 1, 1), knApron(p, { hex: 1, mat: "linen", low: 62, off: 3.6 }), p.use("linen", 1, 1)), v === 3 && strawCoat(p, { low: 104 }), v === 2 && knEastGourd(p, -1.2, { cord: [cream, 0] });
      },
      workerHair: (woman, v) => "rim", workerHat(p, c, v) { v === 0 || v === 2 ? reedHat(p, { band: 1, shape: 0, hex: v ? 0x9c7c42 : straw }) : headCloth(p, { crown: 1, hex: c.female && v === 1 ? cream : 1, dye: c.female && v === 1 ? 0 : 1 }); },
      weapons: {
        sword: (p, c) => knWeapon.katana(p, c, { len: 76 }), shortsword: (p, c) => knWeapon.katana(p, c, { len: 60 }), saber: (p, c) => knWeapon.katana(p, c, { len: 76 }), greatsword: (p, c) => knWeapon.katana(p, c, { len: 90, long: 5 }), maul: (p, c) => knWeapon.kanabo(p, c), baton: (p) => knWeapon.gunbai(p),
        spear: (p, c) => knWeapon.spear(p, c, { yari: 1, hex: 0x3a1a12 }), pike: (p, c) => knWeapon.pike(p, c, { yari: 1 }), glaive: (p, c) => knWeapon.glaive(p, c, { japan: 1 }), halberd: (p, c) => knWeapon.glaive(p, c, { japan: 1 }), lance: (p, c) => knWeapon.spear(p, c, { yari: 1, a: -80, b: 160, hex: 0x3a1a12 }), staff: (p, c) => knWeapon.staff(p, c, { ring: 1 }), crozier: (p, c) => knWeapon.staff(p, c, { ring: 1 }),
      },
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // Farmers with clubs: work clothes, a towel on the head, one jacket in the army's colour
        militia: {
          looks: 4, suit: (v) => ["jpFoot", { cloth: [[1, 1], [hemp, 0], [0.88, 1], [tea, 0]][v], hose: [["bare", cream], ["breech", bark, 0, 4], ["tight", ink], ["bare", hemp]][v], shin: v === 1 ? [hemp, 0] : null, hem: v === 1 ? 88 : 71, sleeve: 1.0, wide: 2.6, collar: v % 2 ? [1, 1] : [cream, 0], tied: v === 0 ? [cream, 0] : 0, belt: v % 2 ? { hex: 1, dye: 1 } : {} }],
          over: (p, o) => { if (o.v === 1 || o.v === 3) p.use("linen", 1, 1), knCoat(p, { hem: 80, off: 3.4, flare: 4, folds: 0.7, arc: [0.42, knTau - 0.42], thick: p.far ? 0 : 0.7, seed: 2 }), knEastMon(p, { y: 130, th: Math.PI, R: 8, off: 4.6, row }), obi(p, { off: 5.2 }); o.v === 2 && knEastRoll(p, { hex: hemp, dye: 0, r: 4 }), o.v === 0 && knEastGourd(p, -1.3, { off: 5, cord: [cream, 0] }); },
          hats: [H.band(), H.reed(), H.wrap(), H.reed({ hex: 0x96753c, band: 0 })],
        },
        // A scout of the hills: dark clothes, a straw cape, the scarf over his mouth in the army's colour
        pathfinder: { suit: (v) => ["jpFoot", { cloth: v === 1 ? [0.8, 1] : [ink, 0], hose: ["breech", v === 1 ? ink : 0.74, v === 1 ? 0 : 1, 3.4], shin: [bark, 0], sock: 0x2f2b28, hem: 86, sleeve: 1.5, wide: 1.2, collar: [1, 1], arms: 0x2c2622, belt: { hex: 1, dye: 1 } }], over: (p, o) => { o.v < 2 && strawCoat(p, { low: 106 }), p.use("linen", 1, 1).on((x, y) => [2, 3, knStep(147, 156, y)]), p.loft([[146, 15, 13.4, 14.4, -1], [150, 12.4, 12.4, 12.8, -0.4], [155.6, 9.6, 10.6, 10.6, 0.2], [157, 8.6, 9.4, 9.8, 0.2]], { seg: 18, smooth: 2, fold: (th, t) => Math.sin(th * 3 + t * 5) * 0.7 }); }, hats: [H.wrap(), H.reed({ hex: 0x8a6c38 }), H.wrap({ hex: ink, dye: 0 })] },
        // The common spear: black breast with the badge, a bag of rice across it
        spearman: { looks: 4, suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", hoses[v], 0], shin: [[hemp, 0], [ink, 0, [hemp, 0]], [0.8, 1], [hemp, 0]][v], plate: { hex: coats[v], mon: v % 2 ? 2 : 3 }, skirt: { rows: 2, n: 6 }, sleeve: 1.42 }], over: (p, o) => { o.v % 2 === 0 ? rations(p) : knEastGourd(p, -1.25, { off: 7.4 }), knSwords(p, { drawn: 1 }); }, hats: [H.war(), H.war({ hex: umber }), H.war({ shape: 1, hex: iron, mat: "steel", ribs: 1 }), H.war({ shape: 2 })] },
        // A masterless swordsman: a worn coat, one arm free, wide trousers
        swordsman: { looks: 4, suit: (v) => ["jpFoot", { cloth: [[1, 1], [0.86, 1], [1.1, 1], [0.94, 1]][v], hose: ["long", [ink, tea, bark, hemp][v], 0, 5.4], hem: v === 3 ? 90 : 86, sleeve: [1.62, 1.30, 1.44, 1.3][v], wide: [6.4, 4.4, 5, 3.4][v], collar: [[cream, 0, ink], [ink, 0, cream], [cream, 0], [tea, 0]][v], bare: v === 2 ? 1 : 0, tied: v === 1 ? [cream, 0] : 0, plate: v === 3 ? { hex: umber, mon: 2 } : null, skirt: { rows: 2, n: 6 }, arms: v > 1 ? 0x2c2622 : 0, belt: { hex: [cream, tea, ink, cream][v], wide: 6 } }], over: (p, o) => { drawnSwords(p), o.v === 2 ? knEastGourd(p, -1.2, { off: 5, cord: [cream, 0] }) : o.v === 1 && knEastRoll(p, { hex: hemp, dye: 0, r: 3.8 }), patches(p, o.v); }, hats: [H.wild(), H.reed({ shape: 1, hex: 0x9c7c42 }), H.band({ hex: cream, dye: 0 }), H.band({ plate: 1 })] },
        // The lord's guard: laced armour, helmet, a standing shield of planks
        guard: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], trim: P.brass, hose: [[tea, 0], [hemp, 0], [bark, 0]][v], cloth: [1, 1], rows: 3, plate: { make: "hoops", mon: 2, R: 9, ring: P.brass }, boards: { H: 25, W: 11.5, rows: 4 }, bow: 0 }], over: drawnSwords, hats: [H.helm({ mask: 1 }), H.helm({ front: 6, size: 0.9, hex: umber }), H.helm({ front: 7, size: 0.72, mask: 2 })] },
        champion: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], hose: [0x8c7440, 0], lace: "rise", rich: 1, bow: 0 }], over: (p) => { knSurcoat(p), drawnSwords(p); }, hats: [H.helm({ front: 4, mask: 1 }), H.helm({ front: 2, mask: 2 })] },
        // A woodcutter gone to war: boar skin on the shoulders, the great axe
        axeman: { suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [bark, hemp, ink][v], 0, 4.2], shin: [[ink, 0], [bark, 0], [hemp, 0]][v], hem: 84, sleeve: 0.92, wide: 2.4, tied: [cream, 0], plate: { hex: [umber, black, russet][v], make: "plain", mon: 0 }, skirt: { rows: 2, n: 5, lace: "solid" }, collar: [cream, 0] }], over: (p, o) => { knEastHide(p, [0x5e4735, 0x6e543a, 0x4a3a30][o.v]), o.v === 1 ? knEastGourd(p, -1.2, { off: 7.4, cord: [cream, 0] }) : knDagger(p); }, hats: [H.band(), H.war({ shape: 1, hex: iron, mat: "steel", ribs: 1 }), H.wrap()] },
        // Wild men of the hills: bare arms, bear skin, cloth over the face, an axe in each hand
        raider: { suit: (v) => ["jpFoot", { cloth: [[1, 1], [0.86, 1], [1.1, 1]][v], hose: v === 1 ? ["bare", hemp] : ["breech", [bark, 0, ink][v], 0, 4], shin: v === 1 ? null : [hemp, 0], hem: 72, sleeve: 0.6, wide: 1.6, bare: v === 1 ? 1 : 0, belt: { hex: hemp, wide: 6 }, plate: v === 1 ? null : { hex: [black, 0, umber][v], make: "plain", mon: 0 }, skirt: 0 }], over: (p, o) => { knEastHide(p, [0x6a5038, 0x4a3c32, 0x86663f][o.v], { low: 116, rag: 1.5 }), o.v === 1 || (p.use("wool", 1, 1), knCoat(p, { hem: 78, top: 106, off: 3.4, flare: 4, folds: 1, seed: 3 }), obi(p, { off: 5.4, hex: hemp, wide: 5 })), armWraps(p); }, hats: [H.wild(), H.wrap(), H.band()] },
        // Mountain monks with iron-studded clubs: pale robes, tufts on the stole, a shell to blow
        mauler: { suit: (v) => ["jpFoot", { cloth: [[0xc3b795, 0], [1, 1], [0xb7a884, 0]][v], hose: ["breech", v === 1 ? 0xa5946c : 0.86, v === 1 ? 0 : 1, 5.6], shin: [cream, 0, [1, 1]], sock: 0xb8ad92, hem: 80, sleeve: 1.44, wide: 4.6, collar: v === 1 ? [cream, 0] : [1, 1], belt: { hex: v === 1 ? cream : 1, dye: v === 1 ? 0 : 1, wide: 6 }, arms: 0x2c2622, flare: 5 }], over: (p, o) => { stole(p, o.v === 1 ? [cream, 0] : [1, 1], o.v === 1 ? [1, 1] : [cream, 0]), shell(p); }, hats: [H.tokin(), H.cowl(), H.wild()] },
        // The long spears: one uniform, a flag on every third back. The wall of flags belongs to the samurai
        pikeman: { suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [hemp, tea, bark][v], 0], shin: [[ink, 0, [hemp, 0]], [ink, 0, [hemp, 0]], [hemp, 0]][v], plate: { hex: [black, umber, black][v] }, arms: 1, boards: v === 2 ? {} : null }], back: (p, o) => o.v === 0 && knSashimono(p, { w: 26, h: 62, top: 222 }), hats: [H.war(), H.war({ hex: umber }), H.war({ shape: 2 })] },
        // A hunter's boy: one shoulder bare, a bag of stones
        slinger: { suit: (v) => ["jpFoot", { cloth: [[1, 1], [0.88, 1], [1.08, 1]][v], hose: v === 1 ? ["breech", hemp, 0, 3.6] : ["bare", [cream, 0, hemp][v]], hem: 72, sleeve: 0.96, wide: 2.8, bare: v !== 1 ? 1 : 0, tied: v === 1 ? [cream, 0] : 0, collar: [cream, 0], belt: { hex: [hemp, tea, cream][v], wide: 7 } }], over: (p, o) => { knStones(p, { hex: 0x8a7a5a }), o.v === 2 ? knEastRoll(p, { hex: tea, dye: 0, r: 3.8, wide: 15 }) : knEastGourd(p, 1.5, { off: 4.6, cord: [cream, 0], s: 0.86 }); }, hats: [H.band({ hex: cream, dye: 0 }), H.reed(), H.wrap()] },
        // Archers of the line: a light leather breast, sleeve tied back, quiver at the hip
        archer: { looks: 4, suit: (v) => ["jpFoot", { cloth: [[1, 1], [1.08, 1], [0.86, 1], [1, 1]][v], hose: ["breech", [bark, hemp, tea, ink][v], 0, 4.4], shin: v === 1 ? null : [hemp, 0], hem: 86, sleeve: 1.06, wide: 3.4, tied: [cream, 0], plate: v % 2 ? null : { hex: [russet, 0, umber, 0][v], make: "plain", mon: 2 }, skirt: { rows: 2, n: 5 }, belt: { hex: v % 2 ? tea : cream } }], over: (p, o) => { p.use("leather", 0x5c3a24), knEastTube(p, 1, false, 1.12, 1.90, 1.5, { seg: 9, thick: p.far ? 0 : 0.6 }), p.use("linen", 1, 1), knEastTube(p, 1, false, 1.18, 1.24, 2.3, { seg: 9, step: 0.1 }), knEastTube(p, 1, false, 1.78, 1.84, 2.2, { seg: 9, step: 0.1 }), o.v % 2 && rations(p, 3.6), o.v === 0 && knSwords(p, { drawn: 1 }); }, quiver: { hip: 1, hex: 0x4a2f20 }, hats: [H.war({ hex: umber }), H.band(), H.eboshi(), H.reed({ hex: 0x9c7c42 })] },
        // Runners who throw: a short jacket with the badge on the back, bare arms, tight leggings
        skirmisher: { suit: (v) => ["jpFoot", { cloth: [[hemp, 0], [1, 1], [cream, 0]][v], hose: v === 1 ? ["bare", cream] : ["tight", [ink, 0, bark][v]], hem: 80, sleeve: 0.7, wide: 1.8, collar: [ink, 0], belt: { hex: tea } }], over: (p, o) => { p.use("wool", o.v === 1 ? 0.9 : 1, 1), knCoat(p, { hem: 74, off: 3.4, flare: 5, folds: 0.8, arc: [0.46, knTau - 0.46], thick: p.far ? 0 : 0.7, seed: o.v + 2 }), p.use("linen", ink), xe.forEach((k) => knEastStrip(p, [[k * 0.48, 75], [k * 0.48, 106], [k * 0.5, 130], [k * 0.9, 147], [k * 2, 153]], { wide: 3.2, off: 4.6, n: 12, skirt: { hem: 74, flare: 5 } })), knEastMon(p, { y: 118, th: Math.PI, R: 8, off: 4.8, row }), obi(p, { off: 5.4, hex: cream }); }, back: (p) => knEastDarts(p), hats: [H.reed(), H.band(), H.reed({ shape: 1 })] },
        // Throwers of heavy feathered darts, armoured on the breast and the shoulders
        javelineer: { suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [ink, hemp, bark][v], 0], shin: [[hemp, 0], [ink, 0, [hemp, 0]], [hemp, 0]][v], plate: { hex: [black, umber, black][v], make: "laced", mon: 0 }, skirt: { rows: 3, n: 6 }, boards: {}, arms: 1 }], back: (p) => knEastDarts(p, { fletch: 1, len: 78 }), hats: [H.war(), H.war({ shape: 1, hex: iron, mat: "steel", ribs: 1 }), H.band({ plate: 1 })] },
        // The great bow: old-style armour with wide boards, a tall quiver, horns on the brow
        yumi: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], hose: [[0x8c7440, 0], [bark, 0], [tea, 0]][v], cloth: [1, 1], boards: { H: 31, W: 14.2 }, plate: { make: v === 1 ? "laced" : "plain", mon: v === 1 ? 0 : 1, R: 7.6, ring: gilt } }], over: (p) => knSwords(p, { fur: 0x6a4e34 }), quiver: { hex: 0x3a1f14, hip: 1 }, hats: [H.helm({ front: 1, size: 0.82 }), H.eboshiBand(), H.helm({ front: 1, size: 0.82, mask: 1 })] },
        // Warrior monks: white cowl, dark robe over laced armour, the long curved blade
        halberdier: { suit: (v) => ["jpFoot", { cloth: [[0xc3b795, 0], [0xc3b795, 0], [1, 1]][v], hose: ["breech", [0.84, ink, 0xa5946c][v], v ? 0 : 1, 5.6], shin: [0xb8ad92, 0, [1, 1]], sock: 0xb8ad92, hem: 88, sleeve: 1.5, wide: 5, plate: { hex: black, make: "laced", mon: 0 }, skirt: { rows: 3, n: 7, trim: P.brass }, arms: 1, belt: { hex: cream, wide: 5 } }], over: (p, o) => { p.use("linen", 0x2c2928), knCoat(p, { hem: 77, top: 108, off: 1.4, flare: 5.6, folds: 1.0, seed: 4, arc: [0.9, knTau - 0.9], thick: p.far ? 0 : 0.6 }), knEastBeads(p), o.v === 1 && xe.forEach((k) => board(p, k, { hex: black, rows: 4, W: 10.4, H: 23, trim: P.brass })), knSwords(p); }, hats: [H.cowl(), H.cowl(), H.cowl({ hex: 0xb9ad90 })] },
        // The keeper of the hawk: hunting dress with great sleeves, deer skins over the legs
        falconer: { suit: (v) => ["jpFoot", { cloth: [[1, 1], [1.1, 1], [0.88, 1]][v], mat: "damask", hose: ["breech", [tea, ink, hemp][v], 0, 5], shin: [bark, 0, [hemp, 0]], sock: 0xb8ad92, hem: 72, sleeve: 1.62, wide: 6.4, flare: 5, collar: [cream, 0, ink], belt: { hex: [ink, tea, ink][v] } }], over: (p, o) => { xe.forEach((k) => { p.use("fur", [0x8a6238, 0x6a4a30, 0x9a7444][o.v]), knEastTube(p, k, true, 0.30, 1.52, (t) => 5.2 + 1.4 * knStep(0.4, 1.2, t), { seg: 12, step: 0.2, arc: [k * 0.35 - 1.5, k * 0.35 + 1.5], thick: p.far ? 0 : 0.9 }); }), knSwords(p), knHawkGlove(p), p.use("leather", 0x7a5230).on(knB.hips, knB.thighR, 0.4), p.at(-20, 92, 6, 0, -0.9, 0, () => { p.box(0, 0, 0, 10, 11, 5), p.use("leather", 0x4a2f20), p.box(0, 3, 0.6, 10.8, 5.4, 5.4); }); }, hats: [H.eboshi(), H.reed({ shape: 1, hex: 0x9c7c42 }), H.eboshi()] },
        // Matchlocks: a belt of charges, a horn of powder, a loop of glowing cord
        handgunner: { looks: 4, suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [bark, hemp, ink, tea][v], 0], shin: v % 2 ? [ink, 0, [hemp, 0]] : [hemp, 0], plate: { hex: [black, umber, black, black][v] }, skirt: { rows: 2, n: 6 }, arms: 1 }], over: (p, o) => { charges(p), knEastGourd(p, -1.35, { off: 7.6, s: 0.92, hex: 0x2a1a14 }), cord(p); }, back: (p, o) => o.v === 3 && knSashimono(p, { w: 24, h: 56, top: 216 }), hats: [H.war(), H.war({ hex: umber }), H.war({ shape: 1, hex: iron, mat: "steel", ribs: 1 })] },
        // Every plate laced in the army's colour with one row of ivory, a flag on the back, gold on the brow
        samurai: { looks: 4, weapon: (p, c) => knWeapon.glaive(p, c, { japan: 1, long: 20 }), suit: (v, o) => ["jpHarness", { hex: [black, black, umber, black][v], trim: gilt, rich: 1, great: o.c.elite, lace: ["plain", "rise", "fall", "twin"][v], plate: v === 1 ? { make: "hoops", mon: 2, R: 9.4, ring: gilt } : {}, hose: [[0x8c7440, 0], [bark, 0], [0xa39367, 0], [ink, 0]][v], cloth: [[1, 1], [0x9a8248, 0], [1, 1], [cream, 0]][v], belt: { hex: [cream, 1, cream, 1][v], dye: v % 2 } }], over: (p, o) => knSwords(p, { pair: o.c.elite ? 2 : 1 }), back: (p, o) => knSashimono(p, { w: [36, 30, 36, 30][o.v], h: [92, 104, 92, 104][o.v], top: [240, 250, 240, 250][o.v], picture: [2, 5, 4, 6][o.v] }), hats: [H.helm({ front: 1, mask: 1 }), H.helm({ front: 2, mask: 2 }), H.helm({ front: 4, mask: 3 }), H.helm({ front: 3, mask: 1, size: 1.05 }), H.helm({ front: 5, mask: 2, brow: 0x4a382b })] },
        // Light horse: no more iron than a hat and a breast plate
        scout: { suit: (v) => ["jpFoot", { cloth: [[1, 1], [0.88, 1], [1.08, 1]][v], hose: ["breech", [hemp, bark, tea][v], 0], shin: [ink, 0, [hemp, 0]], hem: 84, sleeve: 1.3, tied: v === 1 ? [cream, 0] : 0, plate: v === 1 ? null : { hex: [umber, 0, black][v], make: "plain", mon: 2 }, skirt: 0, arms: 0x2c2622 }], over: (p, o) => { drawnSwords(p), o.v === 1 && rations(p, 3.6); }, back: (p, o) => o.v === 1 ? knEastRoll(p, { hex: tea, dye: 0 }) : knCape(p, { mat: "linen", hem: 84, wide: 17 }), hats: [H.war({ hex: umber }), H.reed(), H.band({ plate: 1 })], horse: steed },
        // Riders of the household: laced armour and the storm cape
        rider: { suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [bark, hemp, ink][v], 0], shin: [ink, 0, [hemp, 0]], plate: { hex: [black, umber, black][v], make: "laced", mon: 0, trim: P.brass }, skirt: { rows: 3, n: 6, trim: P.brass }, boards: { rows: 4, W: 11, H: 23, trim: P.brass }, arms: 1 }], over: drawnSwords, back: (p, o) => o.v === 1 ? knSashimono(p, { w: 28, h: 70, top: 226 }) : windCape(p), hats: [H.helm({ front: 6, size: 0.86 }), H.helm({ front: 2, size: 0.62 }), H.helm({ mask: 2, hex: umber })], horse: { ...steed, long: 1, tassels: 1 } },
        lancer: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], trim: P.brass, hose: [[bark, 0], [tea, 0], [0x8c7440, 0]][v], lace: ["plain", "fall", "rise"][v], rows: 3 }], over: (p) => knSwords(p), back: (p, o) => knSashimono(p, { w: 32, h: 84, top: 238, picture: [2, 5, 6][o.v] }), hats: [H.helm({ front: 2, size: 0.8 }), H.helm({ front: 7, size: 0.8, mask: 1 }), H.helm({ front: 3, size: 0.8 })], horse: { ...steed, long: 1, tassels: 1, bard: 3, neck: 0 } },
        outrider: { suit: (v) => ["jpFoot", { cloth: dyed[v], hose: ["breech", [tea, bark, hemp][v], 0], shin: [ink, 0, [hemp, 0]], hem: 86, sleeve: 1.1, wide: 3.4, tied: [cream, 0], plate: v === 1 ? null : { hex: [black, 0, umber][v], make: "plain" }, skirt: { rows: 2, n: 5 } }], over: (p) => knSwords(p, { fur: 0x6a4e34 }), quiver: { hex: 0x3a1f14 }, hats: [H.war(), H.eboshiBand(), H.reed({ hex: 0x9c7c42 })], horse: steed },
        horsebow: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], hose: [[tea, 0], [0x8c7440, 0], [bark, 0]][v], boards: { H: 31, W: 14.2 }, plate: { make: v === 1 ? "laced" : "plain", mon: v === 1 ? 0 : 1, R: 7.6, ring: gilt }, rows: 3 }], over: (p) => knSwords(p, { fur: 0x6a4e34 }), quiver: { hex: 0x3a1f14 }, hats: [H.helm({ front: 1, size: 0.82 }), H.eboshiBand(), H.helm({ front: 1, size: 0.82, mask: 1 })], horse: { ...steed, tassels: 1 } },
        monk: { suit: (v) => ["jpRobe", { cloth: [[0x3b3733, 0], [0x6a4a2c, 0], [0xb3a585, 0]][v], collar: [cream, 0], belt: { hex: hemp } }], over: (p) => { knEastMantle(p), knEastBeads(p, 5.6); }, back: (p) => box(p), hats: [H.reed({ shape: 1, band: 0 }), knHat(null, "none"), knHat(null, "none")] },
        herald: { suit: (v) => ["jpHarness", { hex: [black, umber, black][v], trim: P.brass, hose: [bark, 0], rows: 3, boards: { H: 23, W: 11, rows: 4 }, bow: 0 }], over: (p) => { knSurcoat(p, { cloth: [1, 1] }), knSwords(p), shell(p); }, hats: [H.helm({ front: 3, size: 0.8 }), H.helm({ front: 6 }), H.war({ shape: 2 })] },
        abbot: { suit: () => ["jpRobe", { cloth: [0x4a3626, 0], mat: "damask", wide: 8.6, collar: [cream, 0, 0x9a8248], belt: 0 }], over: (p) => { knEastMantle(p, 1, 2.6), knEastBeads(p, 8.0, 0x8a6a3a); }, hats: [knHat((p) => silkHood(p))] },
        // The lord himself: gilded lacing, a coat of brocade, white hair falling from the golden horns
        marshal: { suit: (v) => ["jpHarness", { hex: v ? umber : black, trim: gilt, rich: 1, hose: [0x9a8248, 0], cloth: [1, 1], bow: 0, belt: { hex: P.gold } }], over: (p) => { knSurcoat(p, { fur: 0x5a4636 }), knSwords(p, { fur: 0x9a7444 }); }, hats: [H.helm({ front: 4, size: 1.06, mask: 1, hair: 0xd5cbb2 }), H.helm({ front: 1, size: 1.06, mask: 3, hair: 0xd5cbb2 })], horse: { ...steed, long: 1, tassels: 1, bard: 3 } },
      },
    });

    // ----- Small things of the trades -----
    // The stole of the mountain monks with its six tufts
    function stole(p, cloth, tufts) { p.use("damask", ...cloth), xe.forEach((k) => knEastStrip(p, [[k * 0.34, 104], [k * 0.40, 118], [k * 0.55, 134], [k * 0.95, 147], [k * 1.8, 153], [k * 2.6, 148], [k * 3.0, 134], [k * 3.05, 120]], { wide: 4.2, off: 3.2, n: 18, thick: p.far ? 0 : 0.6, bone: knCoatBone })), p.use("fur", ...tufts); for (const k of xe) for (const [th, y] of [[0.42, 120], [0.54, 134], [3.0, 134]]) { const [x, yy, z] = knEastOn(k * th, y, 4.6); p.on(knB.chest).ball(x, yy, z, 3.5, 3.3, 3.0, 9, 6, (a, t) => p.far ? 1 : 1 + 0.10 * Math.sin(a * 7 + t * 19)); } }
    // A great sea shell with a net of cord, blown for the signal
    function shell(p) { p.on(knB.hips, knB.thighL, 0.35), p.at(20.4, 96, 7.6, 0.2, 0.7, 0.5, () => { p.use("bone", 0xc6ab84), p.loft([[-11, 0.8, 0.8], [-8, 3.2, 3.0], [-3, 5.6, 5.0], [2, 6.2, 5.4], [6, 4.2, 3.8], [9, 2.4, 2.2], [13, 1.0, 1.0]], { seg: 11, smooth: 2, cap: "bt", fold: (th, t) => Math.sin(th * 2 + t * 22) * 0.35 }), p.use("gild", P.gold), p.tube([[0, 12, 0], [0, 17, 0]], [1.1, 1.5], { seg: 7 }), p.use("linen", 1, 1), p.loft([[-4, 6.0, 5.4], [-2.6, 6.2, 5.6]], { seg: 10 }), p.loft([[3, 6.4, 5.7], [4.4, 5.9, 5.2]], { seg: 10 }); }); }
    // Mends in the cloth of a poor man
    function patches(p, v) { if (p.far) return; for (const [th, y, w, h, c] of [[[1.0, 122, 0.20, 3.4, tea], [2.7, 131, 0.26, 4.2, ink]], [[-0.8, 118, 0.20, 3.6, ink], [-2.6, 126, 0.24, 4, hemp]], [[2.4, 118, 0.22, 3.6, tea]], [[2.8, 96, 0.20, 3, hemp]]][v]) p.use("wool", c), knEastPlate(p, y - h, y + h, th - w, th + w, 3.3, { seg: 3, rows: 2, thick: p.far ? 0 : 0.4, lip: 0.1, bone: knCoatBone, edge: (s, t) => s * 1.2 }); }
    // Strips of leather and dyed cloth round bare forearms
    function armWraps(p) { p.use("leather", 0x5a3c26), xe.forEach((k) => knEastTube(p, k, false, 1.28, 1.86, 1.0, { seg: 8, step: 0.12 })), p.use("wool", 1, 1), [1.34, 1.58, 1.76].forEach((t) => xe.forEach((k) => knEastTube(p, k, false, t, t + 0.08, 1.7, { seg: 8, step: 0.1 }))); }
    // Bamboo charges on a strap, one shot in each
    function charges(p) { knStrap(p, 1, { hex: 0x2a1d15, off: 5.0, wide: 1.6 }); if (p.mass) return; p.on(knTorsoBone); for (let i = 0; i < (p.far ? 5 : 8); i++) { const t = i / (p.far ? 4 : 7), [x, y, z] = knEastOn(knMix(0.62, -0.78, t), knMix(139, 112, t), 6.0); p.use("straw", 0xb89a58), p.tube([[x, y + 3.4, z], [x, y - 4.6, z + 0.3]], p.far ? 1.8 : 1.35, { seg: 6 }), p.far || (p.use("linen", 1, 1), p.tube([[x, y + 3.4, z], [x, y + 4.6, z]], 1.5, { seg: 6 })); } }
    // Slow match, wound round the left forearm
    function cord(p) { p.use("straw", 0xb09a6a), [1.34, 1.44, 1.54].forEach((t) => knEastTube(p, 1, false, t, t + 0.045, 2.9, { seg: 9, step: 0.1 })), p.far || (p.on(knArmBone(1)).tube([knEastLimb(1, false, 1.58, 1.2, 2.6), knEastLimb(1, false, 1.72, 1.4, 5), knEastLimb(1, false, 1.86, 1.2, 7)], 0.55, { seg: 5 })); }
    // The wooden travelling chest of a healer, with a roll on top
    function box(p) { p.on(knB.chest).use("lacquer", 0x4a2f20), p.box(0, 124, -22, 24, 34, 11), p.use("lacquer", 0x2a1a14); for (const y of [109, 124, 139]) p.box(0, y, -22, 25, 1.8, 12); p.use("gild", P.gold), p.box(0, 131, -28, 3, 3, 0.8), p.use("linen", 1, 1), p.tube([[-14, 145, -21], [-5, 146, -21.6], [5, 146, -21.6], [14, 145, -21]], [4.4, 4.8, 4.8, 4.4], { seg: 9 }), p.use("leather", 0x4a3020), xe.forEach((k) => (p.tube([[k * 6 - 1, 146, -21.6], [k * 6 + 1, 146, -21.6]], 5.5, { seg: 9, cap: "" }), knEastStrip(p, [[k * 2.55, 140], [k * 2.1, 150], [k * 1.2, 149], [k * 0.72, 138], [k * 1.0, 122], [k * 1.9, 112]], { wide: 2.4, off: 5.2, n: 14, bone: knB.chest === 2 ? knTorsoBone : knTorsoBone })), 0); }
    // The hood of an abbot: white silk with a band of gold brocade, its cape on the shoulders
    function silkHood(p) { cowl(p, { hex: 0xcfc4a8, out: 1.8 }), p.on(4).use("gild", 0xb98a38), p.loft([[167.0, 10.9, 11.7, 13.0, 0], [170.6, 11.0, 12.0, 13.0, 0]], { seg: 20, thick: p.far ? 0 : 0.5 }), p.on(knB.chest).use("gild", 0xb98a38), p.loft([[136.2, 23.7, 16.9, 19.3, -1], [138.8, 23.1, 16.6, 18.8, -1]], { seg: 26, thick: p.far ? 0 : 0.5 }); }
  }
