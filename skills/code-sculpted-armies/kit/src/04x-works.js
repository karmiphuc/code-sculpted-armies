  // ===== Great Works and siege batteries: models =====
  // One geometry kit in the same attribute format as the town buildings (05-view.js b0), so dye, grain, scorch and waving cloth match.
  // Triangles are sorted by height. A site under construction draws only the part already built, so it rises course by course.
  var wkMeshes = new Map(), wkGold = 0xf6c24a, wkPale = 0xfff1c9, wkInk = 0x2a2430, wkGlow = 0xffc860, wkIron = 0x4c5058, wkPlank = 0xb98a55, wkRope = 0xd9c08c, wkBeam = 0x5a4330;
  var wkLook = {
    vale: { stone: 0xeadfc8, rock: 0xa99b86, wall: 0xf4ead2, wood: 0x8a5a34, dark: 0x573a28, glass: 0x5aa7e8 },
    fjord: { stone: 0xa9aaa2, rock: 0x6d7274, wall: 0xa8713f, wood: 0x7a4a2b, dark: 0x3d2a22, glass: 0xffc25a },
    dune: { stone: 0xf0d9a8, rock: 0xc09a63, wall: 0xf6e6c0, wood: 0x93633a, dark: 0x6b4226, glass: 0x2f9fa8 },
    jade: { stone: 0xe9e6da, rock: 0xa5a79c, wall: 0xb8352c, wood: 0x9b2f26, dark: 0x5c1f1c, glass: 0xffd072 },
    japan: { stone: 0x9b9a92, rock: 0x6a6b69, wall: 0xf9f4e6, wood: 0x4b3a33, dark: 0x2c2522, glass: 0xffd88a },
    france: { stone: 0xefe3c9, rock: 0xa79a84, wall: 0xf3ead6, wood: 0x7d5436, dark: 0x4d3426, glass: 0x7fb4ee },
    spain: { stone: 0xeed9ae, rock: 0xb98f63, wall: 0xf7e9cb, wood: 0x8c5a35, dark: 0x5d3826, glass: 0x7cc4e6 },
    rome: { stone: 0xf0e6d2, rock: 0xb09f8b, wall: 0xf2e4d0, wood: 0x8b5a3a, dark: 0x5a3a2a, glass: 0x9fc3e8 },
  };
  var wkStones = /* @__PURE__ */ new Set(Object.entries(wkLook).flatMap(([k, p]) => /fjord|jade|japan/.test(k) ? [p.stone, p.rock] : [p.stone, p.rock, p.wall]));
  // Heraldry as flat polygons in a unit circle.
  var wkSigils = {
    vale: () => [...Array.from({ length: 12 }, (_, i) => { const a = i * di / 12, r = i % 2 ? 0.72 : 0.95, w = 0.13; return [[Math.sin(a - w) * 0.42, Math.cos(a - w) * 0.42], [Math.sin(a) * r, Math.cos(a) * r], [Math.sin(a + w) * 0.42, Math.cos(a + w) * 0.42]]; }), Array.from({ length: 12 }, (_, i) => [Math.sin(i * di / 12) * 0.36, Math.cos(i * di / 12) * 0.36])],
    fjord: () => [[[-0.1, -0.85], [0.1, -0.85], [0.1, 0.85], [-0.1, 0.85]], [[0.1, 0.8], [0.62, 0.35], [0.5, 0.2], [0.1, 0.55]], [[0.1, 0.3], [0.62, -0.15], [0.5, -0.3], [0.1, 0.05]], [[-0.1, 0.8], [-0.62, 0.35], [-0.5, 0.2], [-0.1, 0.55]]],
    dune: () => Array.from({ length: 9 }, (_, i) => { const p = (k, r, o) => { const a = 0.75 + k * (di - 1.5) / 9; return [Math.sin(a) * r + o, Math.cos(a) * r]; }; return [p(i, 0.85, 0), p(i + 1, 0.85, 0), p(i + 1, 0.62, 0.2), p(i, 0.62, 0.2)]; }),
    jade: () => [-1.1, -0.55, 0, 0.55, 1.1].map((a) => { const p = (r, w) => [Math.sin(a) * r + Math.cos(a) * w, Math.cos(a) * r - Math.sin(a) * w - 0.35]; return [p(0.08, 0), p(0.55, 0.2), p(1.15, 0), p(0.55, -0.2)]; }),
    japan: () => [0, 1, 2].map((k) => Array.from({ length: 12 }, (_, i) => [Math.sin(k * di / 3) * 0.46 + Math.sin(i * di / 12) * 0.38, Math.cos(k * di / 3) * 0.46 + Math.cos(i * di / 12) * 0.38])),
    france: () => [[[0, 0.92], [0.22, 0.4], [0.1, -0.75], [-0.1, -0.75], [-0.22, 0.4]], ...[-1, 1].flatMap((s) => [[[0.1 * s, -0.25], [0.32 * s, 0.24], [0.56 * s, 0.4], [0.78 * s, 0.18], [0.44 * s, 0.08]], [[0.1 * s, -0.3], [0.5 * s, -0.62], [0.22 * s, -0.58]]]), [[-0.42, -0.34], [0.42, -0.34], [0.42, -0.18], [-0.42, -0.18]]],
    spain: () => [[[-0.7, -0.7], [0.7, -0.7], [0.7, 0], [-0.7, 0]], ...[-0.52, 0, 0.52].map((x) => [[x - 0.17, -0.1], [x + 0.17, -0.1], [x + 0.17, x ? 0.4 : 0.78], [x - 0.17, x ? 0.4 : 0.78]])],
    rome: () => [[[0, 0.8], [0.16, 0.55], [0.13, -0.6], [0, -0.85], [-0.13, -0.6], [-0.16, 0.55]], ...[-1, 1].map((s) => [[0.1 * s, 0.35], [0.55 * s, 0.7], [0.95 * s, 0.62], [0.72 * s, 0.12], [0.42 * s, -0.12], [0.12 * s, -0.2]])],
  };
  function wkKit(seed = 5) {
    const D = new et(1, 1, 1), memo = new Map(), pos = [], col = [], flu = [], tri = [];
    D.dyed = true;
    // say: what a flat piece is, for twDress. 127 paint of the army, 110 its cloth, 60 other cloth, 90 roof, 40 glass, 50 lit glass, 30 flame, 20 gold, 10 stone
    let ox = 0, oy = 0, oz = 0, turn = 0, wave = 0, say = 0, n = seed * 7919 + 13;
    const rnd = () => (n = n * 1664525 + 1013904223 >>> 0) / 4294967296;
    const C = (c) => c.isColor ? c : (memo.has(c) || memo.set(c, Object.assign(new et(c), { say: c === wkGold || c === wkPale ? 20 : c === wkGlow ? 50 : c === 0xffa63a || c === 0xff9a2e ? 30 : wkStones.has(c) ? 10 : 0 })), memo.get(c));
    const tint = (c, f) => { const v = C(c).clone().multiplyScalar(f); return C(c).dyed && (v.dyed = true), v.say = C(c).say, v; };
    const K = { D, rnd, tint };
    K.at = (x, z, r, fn, y = 0) => {
      const a = ox, b = oz, c = turn, d = oy, s = Math.sin(turn), k = Math.cos(turn);
      ox += x * k + z * s, oz += z * k - x * s, turn += r, oy += y, fn(), ox = a, oz = b, turn = c, oy = d;
    };
    K.four = (fn) => { for (let i = 0; i < 4; i++) K.at(0, 0, i * Mt, () => fn(i)); };
    K.cloth = (fn) => { wave = 1, fn(), wave = 0; };
    K.poly = (c, ...pts) => {
      const base = pos.length / 3, v = C(c), s = Math.sin(turn), k = Math.cos(turn);
      let top = -1e9;
      for (const [x, y, z] of pts) {
        const h = y + oy, shade = 0.5 + 0.5 * Math.min(1, Math.max(0, h) / 0.55), sway = wave ? Math.min(127, Math.abs(x) * 100) : 0;
        pos.push(ox + x * k + z * s, h, oz + z * k - x * s), col.push(v.r * shade, v.g * shade, v.b * shade), flu.push(sway * s, sway * k, sway, say === 60 ? v.dyed ? 110 : 60 : say || (v.dyed ? 127 : v.say || 0)), top = Math.max(top, h);
      }
      for (let i = 2; i < pts.length; i++) tri.push([top, base, base + i - 1, base + i]);
    };
    // Boxes, posts and rings all stand on y.
    const as = (what, fn) => { const old = say; say = what, fn(), say = old; }, roofed = (c, fn) => c.dyed && !say ? as(90, fn) : fn();
    K.fabric = (fn) => as(60, fn);
    K.box = (x, y, z, w, h, d, c, tw = w, td = d) => {
      const q = (a, b, e) => [[x - a / 2, e, z + b / 2], [x + a / 2, e, z + b / 2], [x + a / 2, e, z - b / 2], [x - a / 2, e, z - b / 2]], lo = q(w, d, y), hi = q(tw, td, y + h);
      for (let i = 0; i < 4; i++) K.poly(c, lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]);
      K.poly(c, ...hi);
    };
    K.beam = (a, b, w, c, h = w) => {
      const u = new ie(...b).sub(new ie(...a)).normalize(), s = new ie(Math.abs(u.z) > 0.98 ? 1 : 0, 0, 1).cross(u).normalize(), t = u.clone().cross(s).multiplyScalar(h / 2);
      s.multiplyScalar(w / 2);
      const ring = (p) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [p[0] + s.x * i + t.x * j, p[1] + s.y * i + t.y * j, p[2] + s.z * i + t.z * j]), lo = ring(a), hi = ring(b);
      for (let i = 0; i < 4; i++) K.poly(c, lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]);
      K.poly(c, ...hi), K.poly(c, ...lo.reverse());
    };
    K.ring = (x, y, z, r, m) => Array.from({ length: m }, (_, i) => [x + r * Math.sin((i + 0.5) * di / m), y, z + r * Math.cos((i + 0.5) * di / m)]);
    K.cyl = (x, y, z, r, h, c, r2 = r, m = 12, cap = true) => {
      const lo = K.ring(x, y, z, r, m);
      if (r2 < 1e-4) roofed(c, () => { for (let i = 0; i < m; i++) K.poly(c, lo[i], lo[(i + 1) % m], [x, y + h, z]); });
      else {
        const hi = K.ring(x, y + h, z, r2, m);
        for (let i = 0; i < m; i++) K.poly(tint(c, 0.94 + 0.12 * rnd()), lo[i], lo[(i + 1) % m], hi[(i + 1) % m], hi[i]);
        cap && K.poly(c, ...hi);
      }
    };
    K.disc = (x, y, z, r, c, m = 14) => K.poly(c, ...Array.from({ length: m }, (_, i) => [x + r * Math.sin(i * di / m), y + r * Math.cos(i * di / m), z]));
    // A turned shape: profile = [[radius, height], ...]. ribs draws gold lines down the outside.
    K.lathe = (x, y, z, profile, c, m = 20, ribs = 0, rc = wkGold, alt = null) => {
      for (let k = 1; k < profile.length; k++) {
        const [r1, h1] = profile[k - 1], [r2, h2] = profile[k], lo = K.ring(x, y + h1, z, Math.max(r1, 1e-3), m), hi = K.ring(x, y + h2, z, Math.max(r2, 1e-3), m);
        roofed(c, () => { for (let i = 0; i < m; i++) K.poly(tint(c.dyed || !(alt && i % 2) ? c : alt, 0.95 + 0.1 * rnd()), lo[i], lo[(i + 1) % m], hi[(i + 1) % m], hi[i]); });
      }
      if (ribs) for (let i = 0; i < ribs; i++) {
        const a = i * di / ribs;
        for (let k = 1; k < profile.length; k++) K.beam([x + Math.sin(a) * (profile[k - 1][0] + 0.02), y + profile[k - 1][1], z + Math.cos(a) * (profile[k - 1][0] + 0.02)], [x + Math.sin(a) * (profile[k][0] + 0.02), y + profile[k][1], z + Math.cos(a) * (profile[k][0] + 0.02)], 0.06, rc);
      }
    };
    // Block walls laid in courses, so a half-built wall has a straight broken top.
    K.wall = (x, y, z, w, d, h, c, step = 0.42, brick = 0.6) => {
      const rows = Math.max(1, Math.round(h / step)), s = h / rows;
      for (let r = 0; r < rows; r++) {
        const y0 = y + r * s, y1 = y0 + s;
        K.at(x, z, 0, () => {
          for (let f = 0; f < 4; f++) K.at(0, 0, f * Mt, () => {
            const a = f % 2 ? d : w, b = (f % 2 ? w : d) / 2, m = Math.max(1, Math.round(a / brick));
            for (let i = 0; i < m + r % 2; i++) {
              const p = Math.max(-a / 2, -a / 2 + (i - r % 2 * 0.5) * a / m), q = Math.min(a / 2, -a / 2 + (i + 1 - r % 2 * 0.5) * a / m);
              q - p > 0.01 && K.poly(tint(c, (r % 2 ? 0.92 : 0.96) + 0.10 * rnd()), [p, y0, b], [q, y0, b], [q, y1, b], [p, y1, b]);
            }
          });
        });
      }
      K.poly(tint(c, 0.8), [x - w / 2, y + h, z + d / 2], [x + w / 2, y + h, z + d / 2], [x + w / 2, y + h, z - d / 2], [x - w / 2, y + h, z - d / 2]);
    };
    // Gable roof with tile rows. The ridge runs along z.
    K.gable = (x, y, z, w, d, h, c, end, over = 0.16) => {
      const rows = Math.max(3, Math.round(Math.hypot(w / 2, h) / 0.3)), a = w / 2 + over, b = d / 2 + over;
      for (const s of be) for (let r = 0; r < rows; r++) {
        const f = r / rows, g = (r + 1) / rows, m = Math.max(2, Math.round(b * 2 / 0.5));
        for (let i = 0; i < m; i++) {
          const p = z - b + i * 2 * b / m, q = p + 2 * b / m, lift = 0.05;
          roofed(c, () => K.poly(tint(c, 0.94 + 0.12 * rnd()), [x + s * a * (1 - f), y + h * f + lift, p], [x + s * a * (1 - f), y + h * f + lift, q], [x + s * a * (1 - g), y + h * g, q], [x + s * a * (1 - g), y + h * g, p]));
        }
      }
      end != null && be.forEach((s) => K.poly(end, [x - w / 2, y, z + s * d / 2], [x + w / 2, y, z + s * d / 2], [x, y + h, z + s * d / 2]));
      K.beam([x, y + h + 0.04, z - b], [x, y + h + 0.04, z + b], 0.12, D);
      for (const s of be) for (const e of be) K.beam([x + s * a, y + 0.03, z + e * b], [x, y + h + 0.05, z + e * b], 0.09, wkBeam);
    };
    // Square or eight-sided roof skirt with lifted corners.
    K.skirt = (x, y, z, r1, r2, h, c, m = 4, lift = 0.2, trim = wkGold) => {
      const off = m === 4 ? 0.5 : 0, k = m === 4 ? Math.SQRT2 : 1, p = (r, i, up) => [x + r * k * Math.sin((i + off) * di / m), y + up, z + r * k * Math.cos((i + off) * di / m)];
      const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), rows = 3, parts = m === 4 ? 6 : 3;
      for (let i = 0; i < m; i++) {
        const at = (s, f) => { const e = mix(p(r1 + (r2 - r1) * f, i, 0), p(r1 + (r2 - r1) * f, i + 1, 0), s), edge = (2 * s - 1) ** 2; return [e[0], y + h * (1 - (1 - f) ** 1.35) + lift * edge * (1 - f) ** 2, e[2]]; };
        for (let r = 0; r < rows; r++) for (let s = 0; s < parts; s++) roofed(c, () => K.poly(tint(c, 0.94 + 0.12 * rnd()), at(s / parts, r / rows), at((s + 1) / parts, r / rows), at((s + 1) / parts, (r + 1) / rows), at(s / parts, (r + 1) / rows)));
        for (let s = 0; s < parts; s++) K.beam(at(s / parts, 0), at((s + 1) / parts, 0), 0.08, trim, 0.11);
        for (let r = 0; r < rows; r++) K.beam(at(0, r / rows), at(0, (r + 1) / rows), 0.09, trim);
      }
    };
    K.window = (x, y, z, w, h, glass, frame) => {
      const arch = (a, b, e) => [[x - a, y - e, z], [x + a, y - e, z], [x + a, y + b * 0.62, z], [x + a * 0.6, y + b * 0.88, z], [x, y + b + e * 0.6, z], [x - a * 0.6, y + b * 0.88, z], [x - a, y + b * 0.62, z]];
      K.poly(frame, ...arch(w / 2 + 0.055, h, 0.05).map((p) => [p[0], p[1], p[2] + 0.012])), as(glass === wkInk ? 0 : glass === wkGlow ? 50 : say === 1 ? 0 : 40, () => K.poly(glass, ...arch(w / 2, h, 0).map((p) => [p[0], p[1], p[2] + 0.028])));
      K.box(x, y, z + 0.03, 0.03, h * 0.86, 0.02, frame);
    };
    K.door = (x, y, z, w, h, wood, frame) => {
      as(1, () => { K.window(x, y, z, w * 1.22, h * 1.12, frame, wkGold), K.window(x, y, z + 0.03, w, h, wood, wkInk); });
      for (const s of be) K.disc(x + s * w * 0.12, y + h * 0.42, z + 0.085, 0.045, wkGold, 6);
    };
    K.sigil = (realm, place, c = wkGold) => { for (const shape of wkSigils[realm]()) K.poly(c, ...shape.map(([a, b]) => place(a, b))); };
    // A shield of arms hung on a wall. With glass behind it: a round window in a stone frame, the arms are its tracery.
    K.crest = (realm, x, y, z, r, back = D) => {
      if (r < 0.01) return;
      if (back === D) {
        const heater = (k, e) => [[-0.86, 0.95], [0.86, 0.95], [0.86, 0.1], [0.66, -0.45], [0, -1.12], [-0.66, -0.45], [-0.86, 0.1]].map(([a, b]) => [x + a * r * k, y + b * r * k, z + e]).reverse();
        K.poly(wkBeam, ...heater(1.12, 0.03)), K.poly(back, ...heater(1, 0.045)), K.sigil(realm, (a, b) => [x + a * r * 0.66, y + 0.1 * r + b * r * 0.66, z + 0.06], wkGold);
        return;
      }
      K.disc(x, y, z, r * 1.16, 0xd8ccb4, 18), as(40, () => K.disc(x, y, z + 0.015, r, back, 18)), K.sigil(realm, (a, b) => [x + a * r * 0.86, y + b * r * 0.86, z + 0.035], 0xd8ccb4);
    };
    // Hanging banner with fringe.
    K.banner = (realm, x, y, z, w, h) => {
      K.box(x, y, z, w + 0.18, 0.07, 0.07, wkGold);
      K.fabric(() => K.poly(D, [x - w / 2, y, z + 0.03], [x + w / 2, y, z + 0.03], [x + w / 2, y - h * 0.84, z + 0.05], [x, y - h, z + 0.05], [x - w / 2, y - h * 0.84, z + 0.05]));
      for (const s of be) K.beam([x + s * w * 0.46, y, z + 0.05], [x + s * w * 0.46, y - h * 0.84, z + 0.07], 0.035, wkGold);
      const r = Math.min(w * 0.36, h * 0.28);
      K.sigil(realm, (a, b) => [x + a * r, y - h * 0.42 + b * r, z + 0.07]);
    };
    // Flag on a pole, cloth streaming along local x.
    K.flag = (x, y, z, h, w, t, angle = 0.3, realm = null) => {
      K.cyl(x, y, z, 0.035, h, wkGold, 0.022, 5), K.cyl(x, y + h, z, 0.06, 0.12, wkGold, 0, 5);
      K.at(x, z, angle, () => K.cloth(() => {
        const m = 6, up = (i) => y + h - 0.05 - 0.05 * Math.sin(i * 1.2);
        for (let i = 0; i < m; i++) {
          const a = i * w / m, b = (i + 1) * w / m, cut = (u) => t * (1 - 0.35 * u / w);
          K.poly(D, [a, up(i), 0], [b, up(i + 1), 0], [b, up(i + 1) - cut(b), 0], [a, up(i) - cut(a), 0]);
          K.poly(wkGold, [a, up(i) - cut(a) + 0.05, 0.006], [b, up(i + 1) - cut(b) + 0.05, 0.006], [b, up(i + 1) - cut(b), 0.006], [a, up(i) - cut(a), 0.006]);
        }
        if (realm) { const r = t * 0.3; for (const s of be) K.sigil(realm, (a, b) => [w * 0.36 + a * r, y + h - t * 0.48 + b * r, s * 0.02]); }
      }));
    };
    K.wheel = (x, y, z, r, c, m = 12, thick = 0.16) => {
      const p = (q, i) => [x, y + q * Math.cos(i * di / m), z + q * Math.sin(i * di / m)];
      for (let i = 0; i < m; i++) K.beam(p(r, i), p(r, i + 1), thick, c, 0.16), K.beam(p(r * 1.07, i), p(r * 1.07, i + 1), thick * 0.8, wkIron, 0.05), i % 2 === 0 && K.beam([x, y, z], p(r, i), 0.1, c);
      for (const s of be) K.at(x + s * thick * 0.7, z, Mt, () => K.disc(0, y, 0, r * 0.2, wkIron, 8));
    };
    // Three broad steps, a paved top and a stair with the realm's carpet.
    K.plinth = (p, w = 6.8, steps = 3, h = 0.26) => {
      for (let i = 0; i < steps; i++) {
        const s = w - i * 0.5;
        K.wall(0, i * h, 0, s, s, h, i % 2 ? p.rock : p.stone, h, 0.7), K.box(0, (i + 1) * h - 0.05, 0, s + 0.06, 0.06, s + 0.06, p.stone);
      }
      const top = steps * h, half = w / 2;
      for (let i = 0; i < steps * 2; i++) {
        const z = half + 0.05 - i * 0.19, y = i * h / 2;
        K.box(0, 0, z, 2.1, y + h / 2, 0.2, p.stone), K.fabric(() => K.box(0, y + h / 2, z, 1.05, 0.015, 0.2, D));
      }
      return top;
    };
    K.build = () => {
      if (!pos.length) return null;
      tri.sort((a, b) => a[0] - b[0]);
      const g = new li(), index = [];
      for (const t of tri) index.push(t[1], t[2], t[3]);
      g.setAttribute("position", new qt(pos, 3));
      g.setAttribute("color", new Xr(Uint8Array.from(col, (v) => Math.round(Math.sqrt(Math.min(v * 0.5, 1)) * 255)), 3, true));
      g.setAttribute("flutter", new Ar(Int8Array.from(flu, (v) => Math.round(v)), 4, true)), g.setIndex(index), g.computeVertexNormals();
      g.setAttribute("normal", new Ar(Int8Array.from(g.attributes.normal.array, (v) => Math.round(v * 127)), 3, true)), g.computeBoundingBox(), g.computeBoundingSphere();
      g.userData.tops = Float32Array.from(tri, (t) => t[0]);
      return g;
    };
    return K;
  }

  // ----- The eight Crowns. Each fills K (the building) and returns { top, frames, fires }. front is +z. -----
  // frames are the scaffolds: [x, z, width, depth, from, to]. low and mid are the heights at the end of stages one and two.
  var wkCrowns = {
    // One white spire with a golden sun, the tallest thing in the Vale.
    vale(K, p) {
      const { D } = K, y = K.plinth(p), nave = 3.3;
      K.wall(0, y, -0.1, 2.5, 5, nave, p.wall), K.wall(0, y, -0.3, 5.2, 2.1, nave, p.wall);
      for (const s of be) for (let i = 0; i < 4; i++) {
        const z = [-2.2, -1.55, 1.05, 1.85][i];
        K.box(s * 1.5, y, z, 0.55, nave * 0.72, 0.24, p.stone, 0.24, 0.22), K.cyl(s * 1.55, y + nave * 0.72, z, 0.1, 0.55, p.stone, 0.08, 6), K.cyl(s * 1.55, y + nave * 0.72 + 0.55, z, 0.12, 0.4, D, 0, 6);
      }
      for (const s of be) {
        K.at(s * 1.25, 0, s * Mt, () => { for (const z of [-1.9, 1.45]) K.window(-s * z, y + 0.75, 0, 0.34, 1.75, p.glass, wkGold); });
        K.at(s * 2.6, -0.3, s * Mt, () => { K.window(0, y + 0.7, 0, 0.75, 2.1, p.glass, wkGold); for (const e of be) K.box(e * 0.98, y, 0.1, 0.24, nave + 0.4, 0.34, p.stone), K.cyl(e * 0.98, y + nave + 0.4, 0.1, 0.17, 0.7, D, 0, 6); });
      }
      K.gable(0, y + nave, -0.1, 2.5, 5, 1.75, D, p.wall);
      K.at(0, -0.3, Mt, () => K.gable(0, y + nave, 0, 2.1, 5.2, 1.55, D, p.wall));
      // Front: portal, rose window and two turrets.
      K.door(0, y, 2.42, 0.95, 1.55, p.wood, p.stone), K.crest("vale", 0, y + 2.55, 2.44, 0.62, p.glass), K.box(0, y + 1.82, 2.45, 2.4, 0.1, 0.12, wkGold);
      for (const s of be) K.at(s * 1.55, 2.35, 0, () => {
        K.wall(0, y, 0, 0.92, 0.92, 4.5, p.wall, 0.42, 0.46), K.box(0, y + 4.5, 0, 1.08, 0.14, 1.08, wkGold);
        K.four(() => { K.window(0, y + 2.9, 0.46, 0.26, 1.15, wkInk, p.stone), K.window(0, y + 0.8, 0.46, 0.2, 0.8, p.glass, p.stone); });
        for (const a of be) for (const b of be) K.cyl(a * 0.44, y + 4.6, b * 0.44, 0.08, 0.45, p.stone, 0, 5);
        K.cyl(0, y + 4.64, 0, 0.5, 2.1, D, 0, 8), K.cyl(0, y + 6.65, 0, 0.09, 0.3, wkGold, 0, 6);
      });
      // Crossing tower, lantern and the spire.
      const b = y + 3.3;
      K.at(0, -0.3, 0, () => {
        K.wall(0, b, 0, 2, 2, 3.4, p.wall, 0.42, 0.5), K.box(0, b + 3.4, 0, 2.24, 0.18, 2.24, wkGold);
        K.four(() => { for (const s of be) K.window(s * 0.42, b + 1.5, 1, 0.34, 1.6, p.glass, wkGold); K.box(0, b + 1.2, 1.02, 1.9, 0.1, 0.1, p.stone); });
        for (const s of be) for (const e of be) K.wall(s * 1, b - 0.6, e * 1, 0.42, 0.42, 4.5, p.stone, 0.42, 0.42), K.cyl(s * 1, b + 3.9, e * 1, 0.28, 1.35, D, 0, 8), K.cyl(s * 1, b + 5.2, e * 1, 0.07, 0.24, wkGold, 0, 5);
        K.cyl(0, b + 3.58, 0, 0.95, 1.35, p.wall, 0.9, 8), K.cyl(0, b + 4.93, 0, 1.06, 0.14, wkGold, 1.06, 8);
        for (let i = 0; i < 8; i++) K.at(0, 0, i * di / 8 + di / 16, () => { K.window(0, b + 3.75, 0.85, 0.34, 1, wkGlow, wkGold), K.beam([0, b + 4.4, 1.35], [0, b + 5.4, 0.72], 0.09, p.stone); });
        K.lathe(0, b + 5.05, 0, [[0.94, 0], [0.62, 1.5], [0.36, 3], [0.14, 4.6], [0.05, 5.3]], D, 8, 8);
        for (const h of [1.5, 3]) K.cyl(0, b + 5.02 + h, 0, h === 3 ? 0.42 : 0.7, 0.1, wkGold, h === 3 ? 0.42 : 0.7, 8);
        const sun = b + 11.05;
        K.cyl(0, sun - 0.75, 0, 0.12, 0.3, wkGold, 0.06, 6);
        for (const s of be) K.disc(0, sun, s * 0.05, 0.42, wkGold, 16), K.disc(0, sun, s * 0.07, 0.3, wkPale, 14);
        for (let i = 0; i < 16; i++) { const a = i * di / 16, r = i % 2 ? 0.66 : 0.98, w = 0.12; K.poly(wkGold, [Math.sin(a - w) * 0.4, sun + Math.cos(a - w) * 0.4, 0], [Math.sin(a) * r, sun + Math.cos(a) * r, 0], [Math.sin(a + w) * 0.4, sun + Math.cos(a + w) * 0.4, 0]); }
      });
      return { top: b + 12, low: y + 1.2, mid: b + 2.2, frames: [[0, -0.1, 3.7, 5.4, 0, b + 0.2], [0, -0.3, 2.8, 2.8, b - 0.4, b + 11.2], [0, 2.35, 4.6, 1.5, 0, y + 6.3]], crane: [2.6, 2.2, -1.5, -0.3], heart: [0, y + 2, 2.6] };
    },
    // A mountain of dark timber roofs with nine great fires.
    fjord(K, p) {
      const { D } = K, y = 0.95, fires = [];
      K.wall(0, 0, 0, 6.7, 6.7, 0.5, p.rock, 0.5, 0.8), K.wall(0, 0.5, 0, 6.1, 6.1, 0.45, p.stone, 0.45, 0.75);
      for (let i = 0; i < 6; i++) K.box(0, 0, 3.4 - i * 0.18, 1.9, 0.16 * (i + 1), 0.2, p.wood);
      const roof = 0x4a4f57, tiers = [[4.7, 1.25, 1.15], [3.5, 1.2, 1.1], [2.5, 1.2, 1.05], [1.6, 1.15, 0.95]];
      let h = y;
      tiers.forEach(([w, up, slope], k) => {
        K.box(0, h, 0, w - 0.12, up, w - 0.12, p.wood);
        K.four((i) => {
          const m = Math.round(w / 0.36);
          for (let j = 0; j < m; j++) K.box((j + 0.5) * w / m - w / 2, h, w / 2 - 0.03, w / m - 0.05, up, 0.09, K.tint(p.wall, 0.8 + 0.4 * K.rnd()));
          for (const s of be) K.cyl(s * w * 0.5, h, w * 0.5, 0.15, up + 0.12, p.dark, 0.13, 7), K.cyl(s * w * 0.5, h + up * 0.55, w * 0.5, 0.18, 0.12, wkGold, 0.18, 7);
          K.box(0, h + up - 0.16, w / 2 + 0.03, w, 0.14, 0.1, D);
          if (!(k === 0 && i === 0)) for (const s of k > 2 ? [0] : [-1, 1]) K.window(s * w * 0.28, h + 0.32, w / 2 + 0.04, 0.24, 0.56, p.glass, p.dark);
        });
        K.skirt(0, h + up, 0, w / 2 + 0.55, (tiers[k + 1]?.[0] ?? 0.9) / 2, slope, roof, 4, 0.12, k % 2 ? wkGold : D);
        // Gables with dragon heads on every face.
        K.four((i) => {
          if (k > 2) return;
          const z = w / 2 + 0.34, g = w * 0.36, b = h + up + 0.02;
          K.poly(p.wall, [-g * 0.8, b, z - 0.05], [g * 0.8, b, z - 0.05], [0, b + 1.05, z - 0.05]);
          for (const s of be) K.poly(roof, [s * g, b - 0.1, z], [0, b + 1.2, z], [0, b + 1.2, w / 2 - 0.75], [s * g, b - 0.1, w / 2 - 0.2]), K.beam([s * g, b - 0.1, z + 0.03], [-s * 0.12, b + 1.33, z + 0.03], 0.11, wkGold);
          if (k < 2) {
            K.beam([0, b + 1.15, z - 0.1], [0, b + 1.5, z + 0.35], 0.16, p.dark), K.beam([0, b + 1.5, z + 0.35], [0, b + 1.62, z + 0.72], 0.17, wkGold), K.beam([0, b + 1.44, z + 0.42], [0, b + 1.36, z + 0.7], 0.09, wkGold);
            for (const s of be) K.beam([s * 0.06, b + 1.6, z + 0.36], [s * 0.2, b + 1.9, z + 0.16], 0.06, wkPale);
          }
          K.crest("fjord", 0, b + 0.36, z - 0.03, 0.25);
        });
        h += up + slope;
      });
      K.door(0, y, 2.4, 0.95, 1.1, p.dark, p.wood);
      for (const s of be) K.banner("fjord", s * 1.5, y + 1.12, 2.4, 0.5, 0.95);
      // The ninth fire burns in an iron crown over the last roof.
      K.cyl(0, h - 0.1, 0, 0.44, 0.7, p.dark, 0.32, 8), K.cyl(0, h + 0.5, 0, 0.4, 0.5, wkIron, 0.78, 10), K.cyl(0, h + 0.96, 0, 0.83, 0.1, wkGold, 0.83, 10);
      for (let i = 0; i < 8; i++) { const a = i * di / 8; K.beam([Math.sin(a) * 0.8, h + 0.98, Math.cos(a) * 0.8], [Math.sin(a) * 0.98, h + 1.5, Math.cos(a) * 0.98], 0.09, wkGold); }
      K.lathe(0, h + 0.95, 0, [[0.6, 0], [0.5, 0.45], [0.24, 0.95], [0.02, 1.5]], 0xff9a2e, 7, 0), fires.push([0, h + 1.5, 0, 1.5]);
      for (let i = 0; i < 8; i++) {
        const a = i * di / 8 + di / 16, r = 3.05 / Math.max(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))) * 0.98, x = Math.sin(a) * r, z = Math.cos(a) * r;
        K.box(x, 0, z, 0.5, 1.15, 0.5, p.rock, 0.36, 0.36), K.box(x, 1.12, z, 0.46, 0.1, 0.46, p.stone), K.cyl(x, 1.2, z, 0.16, 0.26, wkIron, 0.34, 8), K.lathe(x, 1.44, z, [[0.25, 0], [0.18, 0.2], [0.02, 0.55]], 0xffa63a, 6), fires.push([x, 1.8, z, 0.75]);
      }
      return { top: h + 2.4, low: y + 1.3, mid: y + 5.1, frames: [[0, 0, 5.4, 5.4, 0, y + 3], [0, 0, 3.5, 3.5, y + 2.6, y + 6.6], [0, 0, 2.2, 2.2, y + 6.2, h + 1.2]], crane: [2.7, -2.6, -1.1, 1.1], heart: [0, 1.6, 2.6], fires };
    },
    // A great ribbed dome between four minarets hung with lamps.
    dune(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 2, 0.3), fires = [];
      K.wall(0, y, -0.2, 4.7, 4.5, 2.5, p.wall, 0.42, 0.55), K.box(0, y + 2.5, -0.2, 5, 0.2, 4.8, wkGold), K.box(0, y + 2.7, -0.2, 4.7, 0.3, 4.5, p.stone);
      K.at(0, -0.2, 0, () => K.four((i) => {
        const w = i % 2 ? 4.5 : 4.7, z = (i % 2 ? 4.7 : 4.5) / 2;
        K.box(0, y + 1.95, z + 0.02, w, 0.36, 0.05, D);
        for (let j = 0; j < 9; j++) K.poly(wkGold, ...[[0, 0.13], [0.13, 0], [0, -0.13], [-0.13, 0]].map(([a, b]) => [(j - 4) * w / 9 + a, y + 2.13 + b, z + 0.06]));
        for (let j = 0; j < 5; j++) if (i || j !== 2) K.window((j - 2) * w / 5.2, y + 0.12, z, 0.56, 1.62, i ? K.tint(p.glass, 0.55) : wkInk, p.stone), K.box((j - 2) * w / 5.2, y + 1.25, z + 0.06, 0.1, 0.16, 0.1, wkGlow);
        for (let j = 0; j < 9; j++) K.box((j - 4) * w / 9.2, y + 3, z - 0.05, 0.3, 0.32, 0.16, p.stone, 0.06);
      }));
      // Iwan: the high pointed gate.
      K.box(0, y, 2.2, 2.05, 3.55, 0.5, p.wall), K.box(0, y + 3.55, 2.2, 2.2, 0.16, 0.6, wkGold), K.window(0, y + 0.08, 2.46, 1.5, 3, D, wkGold), K.window(0, y + 0.08, 2.5, 1.02, 2.3, wkInk, wkGold), K.door(0, y, 2.54, 0.7, 1.35, p.wood, p.stone);
      // Drum, dome and crescent.
      const b = y + 3;
      K.cyl(0, b, -0.2, 2.02, 0.3, p.stone, 2.02, 20), K.cyl(0, b + 0.3, -0.2, 1.82, 1.05, p.wall, 1.82, 20), K.cyl(0, b + 1.35, -0.2, 1.98, 0.16, wkGold, 1.98, 20);
      for (let i = 0; i < 16; i++) K.at(0, -0.2, i * di / 16, () => K.window(0, b + 0.42, 1.82, 0.34, 0.8, wkGlow, wkGold));
      K.lathe(0, b + 1.5, -0.2, [[1.86, 0], [2.12, 0.5], [2.2, 1.05], [2.04, 1.75], [1.6, 2.5], [0.98, 3.15], [0.42, 3.62], [0.12, 4.05]], D, 20, 10);
      for (const [r, h] of [[2.23, 1.02], [1.64, 2.48]]) K.cyl(0, b + 1.48 + h, -0.2, r, 0.07, wkGold, r, 20, false);
      const moon = (x, h, z, r) => { K.cyl(x, h, z, r * 0.24, r * 0.5, wkGold, r * 0.1, 6), K.cyl(x, h + r * 0.45, z, r * 0.3, r * 0.3, wkGold, r * 0.1, 6); K.sigil("dune", (a, c) => [x + c * r * 0.9 - 0, h + r * 1.75 + a * -r * 0.9, z]); };
      moon(0, b + 5.5, -0.2, 0.62);
      for (const s of be) for (const e of be) {
        K.lathe(s * 1.85, b, e * 1.75 - 0.2, [[0.4, 0], [0.42, 0.3], [0.5, 0.5], [0.44, 0.8], [0.2, 1.1], [0.03, 1.35]], D, 10, 5);
        const x = s * 2.92, z = e * 2.92;
        K.wall(x, 0, z, 0.86, 0.86, 1.3, p.stone, 0.42, 0.43);
        for (let j = 0; j < 14; j++) K.cyl(x, 1.3 + j * 0.44, z, 0.33 - j * 0.006, 0.44, j % 4 === 3 ? D : p.wall, 0.33 - (j + 1) * 0.006, 10, false);
        for (const h of [4.1, 6.9]) K.cyl(x, h, z, 0.3, 0.22, p.stone, 0.56, 10), K.cyl(x, h + 0.22, z, 0.56, 0.2, wkGold, 0.56, 10);
        K.cyl(x, 7.3, z, 0.26, 0.75, p.wall, 0.24, 8), K.four((i) => K.at(x, z, 0, () => K.window(0, 7.35, 0.25, 0.16, 0.55, wkGlow, wkGold)));
        K.lathe(x, 8, z, [[0.3, 0], [0.42, 0.24], [0.4, 0.5], [0.2, 0.84], [0.03, 1.12]], D, 10, 5), moon(x, 9.05, z, 0.24), fires.push([x, 7.5, z, 0.2]);
      }
      // Lamp strings from minaret to minaret.
      K.four(() => { for (const h of [4.2, 7]) { let old = null; for (let j = 0; j <= 10; j++) { const t = j / 10, q = [-2.6 + 5.2 * t, h - 1.05 * Math.sin(t * Math.PI), 2.92]; old && K.beam(old, q, 0.025, p.dark), j % 10 && (K.box(q[0], q[1] - 0.24, q[2], 0.12, 0.17, 0.12, wkGlow), K.box(q[0], q[1] - 0.08, q[2], 0.15, 0.05, 0.15, wkGold)), old = q; } } });
      return { top: b + 7.2, low: y + 1.1, mid: b + 1.3, frames: [[0, -0.2, 5.3, 5.1, 0, b + 0.3], [0, -0.2, 4.4, 4.4, b, b + 4], [0, -0.2, 2, 2, b + 3.8, b + 6]], crane: [0, -2.75, 0.4, 0], heart: [0, y + 1.6, 2.6], fires };
    },
    // Nine curling roofs over red pillars.
    jade(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 3, 0.28), roof = D;
      K.four((i) => { for (let j = 0; j < 9; j++) (i || Math.abs(j - 4) > 1) && K.box((j - 4) * 0.62, y, 2.72, 0.1, 0.42, 0.1, p.stone); if (i) K.box(0, y + 0.3, 2.72, 5.2, 0.08, 0.1, p.stone); else for (const s of be) K.box(s * 1.85, y + 0.3, 2.72, 1.5, 0.08, 0.1, p.stone); });
      let h = y;
      for (let k = 0; k < 9; k++) {
        const r = 2.15 - k * 0.185, up = 0.94 - k * 0.045, slope = 0.4 - k * 0.012;
        K.cyl(0, h, 0, r * 0.86, up, K.tint(p.wall, 0.72), r * 0.86, 8), K.cyl(0, h, 0, r + 0.02, 0.1, p.stone, r + 0.02, 8);
        for (let i = 0; i < 8; i++) K.at(0, 0, (i + 0.5) * di / 8, () => {
          K.cyl(0, h + 0.06, r * 0.97, 0.085, up - 0.02, 0xc8382d, 0.085, 7);
        });
        for (let i = 0; i < 8; i++) K.at(0, 0, i * di / 8, () => {
          const z = r * 0.86 * Math.cos(Math.PI / 8), w = r * 0.5;
          k === 0 && i === 0 ? K.door(0, h + 0.08, z, 0.7, up * 0.76, p.dark, wkGold) : (K.window(0, h + 0.24, z, w * 0.62, up * 0.52, p.glass, wkGold));
          K.box(0, h + up - 0.14, r * 0.9, w * 1.45, 0.12, 0.1, k % 2 ? 0x2f8f7a : 0x2e6fae);
          K.box(0, h + 0.3, r * 0.93, w * 1.4, 0.05, 0.05, wkGold);
        });
        K.skirt(0, h + up, 0, r + 0.72 - k * 0.03, r - 0.22, slope, roof, 8, 0.3);
        for (let i = 0; i < 8; i++) if (k < 7) { const a = i * di / 8, q = r + 0.7 - k * 0.03; K.box(Math.sin(a) * q, h + up + 0.06, Math.cos(a) * q, 0.09, 0.14, 0.09, wkGold, 0.04, 0.04); }
        h += up + slope;
      }
      // Finial: nine rings and a pearl.
      K.cyl(0, h - 0.05, 0, 0.34, 0.22, wkGold, 0.2, 8);
      for (let i = 0; i < 6; i++) K.cyl(0, h + 0.2 + i * 0.22, 0, 0.3 - i * 0.035, 0.09, wkGold, 0.3 - i * 0.035, 10);
      K.cyl(0, h + 0.1, 0, 0.05, 1.9, wkGold, 0.03, 6), K.lathe(0, h + 1.6, 0, [[0.02, 0], [0.19, 0.14], [0.2, 0.3], [0.02, 0.62]], wkPale, 10);
      // Guardian lions and lotus bowls at the stair.
      for (const s of be) {
        K.box(s * 1.45, 0, 3.05, 0.6, 0.62, 0.62, p.stone), K.box(s * 1.45, 0.62, 3.02, 0.36, 0.42, 0.5, wkGold, 0.3, 0.34), K.box(s * 1.45, 0.95, 3.2, 0.36, 0.34, 0.32, wkGold, 0.24, 0.24);
        K.banner("jade", s * 2.35, y + 2.35, 2.62, 0.46, 1.5), K.cyl(s * 2.35, y, 2.6, 0.05, 2.5, wkGold, 0.04, 6);
      }
      return { top: h + 2.3, low: y + 1.5, mid: y + 6.4, frames: [[0, 0, 5.6, 5.6, 0, y + 2.8], [0, 0, 4.6, 4.6, y + 2.6, y + 7], [0, 0, 3.4, 3.4, y + 6.8, h + 0.6]], crane: [2.6, -2.6, -1.4, 1.4], heart: [0, y + 1, 2.6] };
    },
    // A white castle in five roofs with golden cranes.
    japan(K, p) {
      const { D } = K;
      let h = 0;
      for (let i = 0; i < 5; i++) { const w = 6.7 - i * 0.3 + 0.05 * (4 - i) ** 1.6 * 0.4; K.wall(0, h, 0, w, w, 0.44, i % 2 ? p.stone : p.rock, 0.44, 0.62), h += 0.44; }
      const y = h;
      for (let i = 0; i < 10; i++) K.box(0, 0, 3.55 - i * 0.12, 1.5, 0.22 * (i + 1), 0.14, p.stone);
      K.box(0, y - 0.02, 0, 5.4, 0.08, 5.4, p.stone);
      const crane = (x, yy, z, s, a) => K.at(x, z, a, () => {
        const c = wkGold;
        K.beam([0, yy, 0], [0, yy + 0.38 * s, 0.05 * s], 0.05 * s, c), K.box(0, yy + 0.32 * s, 0, 0.2 * s, 0.2 * s, 0.46 * s, wkPale, 0.12 * s, 0.3 * s), K.beam([0, yy + 0.46 * s, 0.18 * s], [0, yy + 0.92 * s, 0.38 * s], 0.07 * s, wkPale), K.beam([0, yy + 0.92 * s, 0.36 * s], [0, yy + 0.88 * s, 0.68 * s], 0.05 * s, c);
        for (const e of be) K.poly(c, [0, yy + 0.5 * s, 0.16 * s], [e * 0.5 * s, yy + 0.95 * s, 0.08 * s], [e * 0.98 * s, yy + 1.12 * s, -0.14 * s], [e * 0.62 * s, yy + 0.66 * s, -0.22 * s], [0, yy + 0.42 * s, -0.16 * s]);
      });
      const tiers = [[4.7, 1.2], [3.9, 1.05], [3.1, 1], [2.35, 0.95], [1.65, 0.95]];
      tiers.forEach(([w, up], k) => {
        const d = w * 0.94, last = k === 4;
        K.box(0, h, 0, w, 0.34, d, p.wood), K.box(0, h + 0.34, 0, w - 0.04, up - 0.34, d - 0.04, p.wall);
        K.four((i) => {
          const a = i % 2 ? d : w, z = (i % 2 ? w : d) / 2;
          for (let j = 0; j < Math.round(a / 0.62); j++) { const m = Math.round(a / 0.62), x = (j + 0.5) * a / m - a / 2; !(k === 0 && i === 0 && Math.abs(x) < 0.7) && K.box(x, h + 0.5, z - 0.01, 0.22, 0.3, 0.05, K.rnd() > 0.45 ? wkGlow : wkInk); }
          K.box(0, h + up - 0.1, z - 0.02, a + 0.08, 0.1, 0.1, p.wood);
          for (const s of be) K.box(s * a * 0.49, h, z - 0.03, 0.1, up, 0.1, p.wood);
        });
        k === 0 && K.door(0, h, d / 2, 0.85, 0.92, p.dark, p.wood);
        if (!last) {
          K.skirt(0, h + up, 0, w / 2 + 0.52, tiers[k + 1][0] / 2 - 0.02, 0.58, D, 4, 0.24, wkPale);
          // Curved gables, front and back on one floor, left and right on the next.
          for (const s of k % 2 ? [Mt, -Mt] : [0, Math.PI]) K.at(0, 0, s, () => {
            const z = w / 2 + 0.3, g = w * 0.25, b = h + up + 0.1;
            K.poly(p.wall, [-g * 0.72, b, z - 0.06], [g * 0.72, b, z - 0.06], [0, b + 0.62, z - 0.06]);
            for (const e of be) K.poly(D, [e * g, b - 0.02, z], [e * g * 0.45, b + 0.36, z], [0, b + 0.76, z], [0, b + 0.76, z - 0.75], [e * g * 0.45, b + 0.36, z - 0.6], [e * g, b - 0.02, z - 0.3]), K.beam([e * g, b, z + 0.03], [0, b + 0.78, z + 0.03], 0.09, wkGold);
            K.crest("japan", 0, b + 0.24, z - 0.04, 0.16);
          });
          h += up + 0.5;
        } else {
          h += up, K.skirt(0, h, 0, w / 2 + 0.5, w / 2 - 0.2, 0.36, D, 4, 0.24, wkPale), K.gable(0, h + 0.36, 0, w * 0.76, w * 0.98, 0.72, D, p.wall, 0.12);
          for (const s of be) crane(0, h + 1.1, s * w * 0.46, 0.85, s > 0 ? 0 : Math.PI);
          crane(0, h + 1.15, 0, 1.75, 0);
        }
      });
      // Corner watch houses on the stone base.
      for (const s of be) K.at(s * 2.62, 2.5, 0, () => { K.box(0, y, 0, 0.95, 0.9, 0.95, p.wall), K.box(0, y, 0, 1, 0.26, 1, p.wood), K.box(0, y + 0.45, 0.47, 0.4, 0.2, 0.05, wkGlow), K.skirt(0, y + 0.9, 0, 0.74, 0.3, 0.42, D, 4, 0.14, wkPale), K.cyl(0, y + 1.3, 0, 0.09, 0.3, wkGold, 0, 6), K.flag(s * 0.3, y + 1.1, -0.45, 1.9, 0.5, 1.25, s > 0 ? 0.2 : Math.PI - 0.2, "japan"); });
      return { top: h + 3.1, low: 2.2, mid: y + 3.7, frames: [[0, 0, 5.2, 5, 1.8, y + 2.2], [0, 0, 4.1, 3.9, y + 1.8, y + 5.2], [0, 0, 2.7, 2.7, y + 4.8, h + 1.4]], crane: [2.55, -2.55, -1.3, 1.3], heart: [0, y + 0.6, 2.7] };
    },
    // Two square towers, a rose window and a needle over a forest of buttresses.
    france(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 3, 0.24), nave = 4.2;
      const lily = (x, yy, z, s) => { K.cyl(x, yy, z, 0.05 * s, 0.25 * s, wkGold, 0.04 * s, 5); for (const a of [0, Mt]) K.at(x, z, a, () => K.sigil("france", (u, v) => [u * 0.42 * s, yy + 0.62 * s + v * 0.42 * s, 0])); };
      K.wall(0, y, -0.55, 2.7, 4.3, nave, p.wall), K.gable(0, y + nave, -0.55, 2.7, 4.3, 2.3, D, p.wall);
      K.lathe(0, y, -2.7, [[1.25, 0], [1.25, nave * 0.8]], p.wall, 12), K.cyl(0, y + nave * 0.8, -2.7, 1.38, 1.3, D, 0, 12);
      // Flying buttresses: outer piers with pinnacles, two arcs each.
      for (const s of be) for (let i = 0; i < 4; i++) {
        const z = -2.4 + i * 0.98;
        K.wall(s * 2.75, 0, z, 0.42, 0.3, y + 2.9, p.stone, 0.42, 0.42), K.cyl(s * 2.75, y + 2.9, z, 0.2, 0.9, p.stone, 0, 6), K.cyl(s * 2.75, y + 3.7, z, 0.06, 0.18, wkGold, 0, 5);
        for (const [a, b] of [[2.75, 3.7], [1.75, 2.7]]) K.beam([s * 2.65, y + a, z], [s * 2, y + (a + b) / 2 + 0.24, z], 0.16, p.stone), K.beam([s * 2, y + (a + b) / 2 + 0.24, z], [s * 1.34, y + b + 0.05, z], 0.16, p.stone);
        i < 3 && K.at(s * 1.35, z + 0.49, s * Mt, () => { K.window(0, y + 0.55, 0, 0.44, 1.1, p.glass, wkGold), K.window(0, y + 2.1, 0, 0.5, 1.7, p.glass, wkGold); });
      }
      // Front with three gates, a gallery, the rose and a lily gable.
      K.wall(0, y, 1.95, 1.9, 0.9, 4.9, p.wall, 0.42, 0.5), K.box(0, y + 1.95, 2.44, 4.7, 0.12, 0.14, wkGold);
      for (let i = 0; i < 9; i++) K.box((i - 4) * 0.2, y + 2.1, 2.42, 0.12, 0.42, 0.1, p.stone, 0.08);
      K.door(0, y, 2.42, 0.95, 1.6, p.wood, p.stone), K.crest("france", 0, y + 3.5, 2.42, 0.74, p.glass);
      K.poly(p.wall, [-0.95, y + 4.9, 2.38], [0.95, y + 4.9, 2.38], [0, y + 6, 2.38]), K.poly(p.wall, [-0.95, y + 4.9, 1.6], [0.95, y + 4.9, 1.6], [0, y + 6, 1.6]);
      for (const s of be) K.beam([s * 1, y + 4.85, 2.4], [0, y + 6.05, 2.4], 0.12, wkGold);
      for (const s of be) K.at(s * 1.72, 1.95, 0, () => {
        const H = 7.4;
        K.wall(0, y, 0, 1.55, 1.55, H, p.wall, 0.42, 0.5);
        for (const a of be) for (const b of be) K.box(a * 0.74, y, b * 0.74, 0.28, H + 0.1, 0.28, p.stone, 0.24, 0.24), K.cyl(a * 0.74, y + H + 0.3, b * 0.74, 0.17, 1.15, D, 0, 6), K.cyl(a * 0.74, y + H + 1.4, b * 0.74, 0.05, 0.2, wkGold, 0, 5);
        K.four((i) => { for (const e of be) K.window(e * 0.32, y + 4.95, 0.78, 0.34, 2, wkInk, p.stone); K.box(0, y + 4.6, 0.79, 1.6, 0.12, 0.12, wkGold), K.box(0, y + H, 0.76, 1.7, 0.24, 0.16, p.stone); for (let j = 0; j < 4; j++) K.box((j - 1.5) * 0.36, y + H + 0.24, 0.77, 0.18, 0.24, 0.12, p.stone); i || (K.door(0, y, 0.78, 0.62, 1.25, p.wood, p.stone), K.banner("france", 0, y + 4.3, 0.8, 0.62, 1.75)); });
        K.cyl(0, y + H, 0, 0.62, 1.9, D, 0, 8), lily(0, y + H + 1.75, 0, 0.8);
      });
      // The needle.
      const f = y + nave + 1.9;
      K.at(0, -1.1, 0, () => { K.cyl(0, f, 0, 0.42, 1.3, p.stone, 0.38, 8), K.cyl(0, f + 1.3, 0, 0.5, 0.12, wkGold, 0.5, 8); for (let i = 0; i < 8; i++) K.at(0, 0, i * di / 8, () => { i % 2 || K.window(0, f + 0.35, 0.38, 0.17, 0.75, wkInk, wkGold), K.cyl(0, f + 1.35, 0.46, 0.05, 0.5, wkGold, 0, 4); }); K.lathe(0, f + 1.4, 0, [[0.38, 0], [0.24, 1.4], [0.1, 3], [0.03, 4.1]], D, 8, 4), lily(0, f + 5.4, 0, 1.15); });
      return { top: f + 6.6, low: y + 1.3, mid: y + 4.4, frames: [[0, -0.55, 3.2, 4.8, 0, y + 5], [0, 1.95, 5.3, 1.95, 0, y + 7.6], [0, -1.1, 1.3, 1.3, y + 5.6, f + 5]], crane: [-1.72, 1.95, 0.9, -2.4], heart: [0, y + 1.2, 2.6] };
    },
    // Two bell towers and a striped dome.
    spain(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 3, 0.25), tile = 0xc9603a;
      K.wall(0, y, -0.5, 4.3, 4.6, 3, p.wall), K.box(0, y + 3, -0.5, 4.6, 0.18, 4.9, wkGold), K.at(0, -0.5, 0, () => K.gable(0, y + 3.15, 0, 4.3, 4.6, 0.95, tile, p.wall, 0.12));
      for (const s of be) K.at(s * 2.15, -0.9, s * Mt, () => { for (const x of [-1.2, 0, 1.2]) K.window(x, y + 0.9, 0, 0.5, 1.35, p.glass, wkGold), K.box(x, y + 0.68, 0.06, 0.8, 0.12, 0.16, p.stone); for (const x of [-1.8, -0.6, 0.6, 1.8]) K.box(x, y, 0.08, 0.26, 2.9, 0.24, p.stone, 0.2, 0.16); });
      // Baroque front: paired columns, a niche with the realm's arms and curling shoulders.
      K.wall(0, y, 2.05, 2.5, 0.7, 3.5, p.stone, 0.42, 0.5), K.door(0, y, 2.42, 0.95, 1.55, p.wood, wkGold);
      for (const s of be) for (const x of [0.72, 1.06]) K.cyl(s * x, y, 2.52, 0.11, 2, p.wall, 0.1, 8), K.box(s * x, y + 2, 2.52, 0.3, 0.14, 0.28, wkGold);
      K.box(0, y + 2.14, 2.48, 2.6, 0.18, 0.3, p.wall), K.box(0, y + 3.5, 2.05, 2.7, 0.16, 0.85, wkGold);
      K.poly(p.wall, [-1.25, y + 3.62, 2.35], [1.25, y + 3.62, 2.35], [1.1, y + 4, 2.35], [0.78, y + 4.15, 2.35], [0.68, y + 4.75, 2.35], [0.4, y + 5.2, 2.35], [0, y + 5.35, 2.35], [-0.4, y + 5.2, 2.35], [-0.68, y + 4.75, 2.35], [-0.78, y + 4.15, 2.35], [-1.1, y + 4, 2.35]);
      const curve = [[1.25, 3.64], [1.1, 4], [0.78, 4.15], [0.68, 4.75], [0.4, 5.2], [0, 5.36]];
      for (const s of be) for (let i = 1; i < curve.length; i++) K.beam([s * curve[i - 1][0], y + curve[i - 1][1], 2.36], [s * curve[i][0], y + curve[i][1], 2.36], 0.12, wkGold);
      K.crest("spain", 0, y + 4.42, 2.4, 0.42), K.window(0, y + 2.45, 2.42, 0.55, 0.85, p.glass, wkGold);
      const star = (x, yy, z, r) => { K.cyl(x, yy - 0.05, z, 0.06, r * 0.7, wkGold, 0.04, 5); for (const a of [0, Mt]) K.at(x, z, a, () => { for (let i = 0; i < 8; i++) { const t = i * di / 8, q = i % 2 ? r * 0.55 : r, w = 0.36; K.poly(wkGold, [0, yy + r * 1.4, 0], [Math.sin(t - w) * r * 0.32, yy + r * 1.4 + Math.cos(t - w) * r * 0.32, 0], [Math.sin(t) * q, yy + r * 1.4 + Math.cos(t) * q, 0], [Math.sin(t + w) * r * 0.32, yy + r * 1.4 + Math.cos(t + w) * r * 0.32, 0]); } }); };
      for (const s of be) K.at(s * 2.05, 1.95, 0, () => {
        const H = 5;
        K.wall(0, y, 0, 1.45, 1.45, H, p.wall, 0.42, 0.5), K.box(0, y + 2.9, 0, 1.6, 0.14, 1.6, wkGold), K.box(0, y + H, 0, 1.75, 0.2, 1.75, wkGold);
        K.four((i) => { K.window(0, y + 3.35, 0.73, 0.42, 1.1, p.glass, p.stone), i || K.banner("spain", 0, y + 2.7, 0.76, 0.6, 1.8); for (const e of be) K.box(e * 0.66, y, 0.69, 0.2, H, 0.16, p.stone); });
        // Open belfry with a bell you can see from the plain.
        const b = y + H + 0.2;
        for (const a of be) for (const c of be) K.box(a * 0.58, b, c * 0.58, 0.32, 1.75, 0.32, p.stone);
        K.four(() => { K.box(0, b, 0.6, 1, 0.3, 0.12, p.stone), K.beam([-0.42, b + 1.45, 0.58], [0, b + 1.72, 0.58], 0.16, p.stone), K.beam([0.42, b + 1.45, 0.58], [0, b + 1.72, 0.58], 0.16, p.stone); });
        K.lathe(0, b + 0.5, 0, [[0.5, 0], [0.42, 0.14], [0.32, 0.5], [0.24, 0.74], [0.02, 0.86]], wkGold, 12), K.box(0, b + 1.34, 0, 1.1, 0.12, 0.14, p.wood);
        K.box(0, b + 1.75, 0, 1.62, 0.2, 1.62, wkGold), K.cyl(0, b + 1.95, 0, 0.55, 0.65, p.wall, 0.52, 8), K.lathe(0, b + 2.6, 0, [[0.6, 0], [0.62, 0.22], [0.5, 0.55], [0.24, 0.85], [0.08, 1.05]], D, 12, 6, wkGold, p.wall), star(0, b + 3.6, 0, 0.32);
      });
      const b = y + 3.9;
      K.at(0, -0.9, 0, () => { K.cyl(0, b - 0.5, 0, 1.55, 1.5, p.wall, 1.55, 16), K.cyl(0, b + 1, 0, 1.7, 0.16, wkGold, 1.7, 16); for (let i = 0; i < 8; i++) K.at(0, 0, i * di / 8, () => K.window(0, b - 0.05, 1.52, 0.42, 0.85, wkGlow, wkGold)); K.lathe(0, b + 1.15, 0, [[1.56, 0], [1.54, 0.45], [1.34, 1], [0.95, 1.5], [0.42, 1.85]], D, 16, 8, wkGold, p.wall), K.cyl(0, b + 2.95, 0, 0.36, 0.7, p.wall, 0.34, 8), K.cyl(0, b + 3.65, 0, 0.46, 0.55, D, 0, 8), star(0, b + 4.15, 0, 0.5); });
      return { top: b + 5.4, low: y + 1.3, mid: y + 4, frames: [[0, -0.5, 4.9, 5.1, 0, y + 3.6], [0, 1.95, 6, 1.9, 0, y + 8], [0, -0.9, 3.7, 3.7, y + 3.2, b + 4]], crane: [2.05, 1.95, -1.8, -0.9], heart: [0, y + 1.2, 2.6] };
    },
    // Columns, a drum and one enormous dome under a golden eagle.
    rome(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 4, 0.22);
      const column = (x, z, yy, h, r) => { K.box(x, yy, z, r * 2.7, 0.1, r * 2.7, p.stone), K.cyl(x, yy + 0.1, z, r, h - 0.3, p.wall, r * 0.86, 10, false), K.cyl(x, yy + h - 0.2, z, r * 0.9, 0.1, wkGold, r * 1.25, 10), K.box(x, yy + h - 0.1, z, r * 2.7, 0.1, r * 2.7, p.stone); };
      K.at(0, -0.55, 0, () => {
        for (let r = 0; r < 7; r++) K.cyl(0, y + r * 0.42, 0, 2.42, 0.42, r % 3 === 2 ? p.stone : p.wall, 2.42, 24, r === 6);
        for (let i = 0; i < 14; i++) K.at(0, 0, (i + 0.5) * di / 14, () => { K.box(0, y, 2.42, 0.24, 2.9, 0.16, p.stone), i > 0 && i < 13 && K.at(0, 0, di / 28, () => K.window(0, y + 0.8, 2.4, 0.42, 1.2, i % 2 ? wkInk : D, wkGold)); });
        K.cyl(0, y + 2.94, 0, 2.66, 0.24, p.stone, 2.66, 24), K.cyl(0, y + 3.18, 0, 2.6, 0.08, wkGold, 2.6, 24);
      });
      // Portico.
      for (let i = 0; i < 6; i++) column((i - 2.5) * 0.76, 2.55, y, 2.7, 0.17), i % 5 === 0 && column((i - 2.5) * 0.76, 1.85, y, 2.7, 0.17);
      K.box(0, y + 2.7, 2.15, 4.3, 0.34, 1.15, p.stone), K.box(0, y + 2.78, 2.74, 4.1, 0.16, 0.02, D), K.at(0, 2.1, 0, () => K.gable(0, y + 3.04, 0, 4.3, 1.1, 1.05, D, p.wall, 0.1)), K.crest("rome", 0, y + 3.42, 2.68, 0.3);
      K.door(0, y, 1.78, 0.95, 1.7, p.wood, p.stone);
      const b = y + 3.26;
      K.at(0, -0.55, 0, () => {
        K.cyl(0, b, 0, 1.78, 1.75, p.wall, 1.78, 20);
        for (let i = 0; i < 16; i++) K.at(0, 0, i * di / 16, () => { K.cyl(0, b, 2.08, 0.11, 1.5, p.stone, 0.095, 8), K.box(0, b + 1.5, 2.08, 0.3, 0.1, 0.3, wkGold), K.at(0, 0, di / 32, () => K.window(0, b + 0.35, 1.78, 0.36, 0.95, wkGlow, wkGold)); });
        K.cyl(0, b + 1.6, 0, 2.28, 0.22, p.stone, 2.28, 20), K.cyl(0, b + 1.82, 0, 2.16, 0.14, wkGold, 2.1, 20);
        K.lathe(0, b + 1.94, 0, [[2.06, 0], [2.02, 0.5], [1.82, 1.02], [1.46, 1.5], [0.96, 1.86], [0.5, 2.04]], D, 20, 10), K.cyl(0, b + 3.92, 0, 0.6, 0.16, wkGold, 0.6, 12);
        for (const [r, h] of [[1.85, 1], [1, 1.86]]) K.cyl(0, b + 1.92 + h, 0, r, 0.07, wkGold, r, 20, false);
        // The eagle on its globe.
        const e = b + 4.08;
        K.cyl(0, e, 0, 0.4, 0.55, p.stone, 0.32, 8), K.lathe(0, e + 0.5, 0, [[0.05, 0], [0.32, 0.14], [0.36, 0.32], [0.24, 0.55], [0.04, 0.66]], wkGold, 10);
        const w = e + 1.1;
        K.box(0, w, 0, 0.36, 0.8, 0.34, wkGold, 0.28, 0.24), K.box(0, w + 0.76, 0.08, 0.2, 0.26, 0.26, wkPale, 0.14, 0.14), K.beam([0, w + 0.88, 0.2], [0, w + 0.8, 0.36], 0.08, wkGold);
        for (const s of be) for (let j = 0; j < 5; j++) { const t = 0.25 + j * 0.27; K.poly(j % 2 ? wkPale : wkGold, [s * 0.12, w + 0.3 + j * 0.09, 0], [s * 0.18, w + 0.5 + j * 0.08, 0], [s * (0.9 + 0.1 * j), w + 0.75 + t * 0.75, -0.08], [s * (1.12 - 0.02 * j), w + 0.35 + t * 0.75, -0.1]); }
      });
      // Four victory columns at the corners.
      for (const s of be) for (const e of be) { K.box(s * 2.95, 0, e * 2.95, 0.66, 0.9, 0.66, p.stone), column(s * 2.95, e * 2.95, 0.9, 3.6, 0.21), K.cyl(s * 2.95, 4.5, e * 2.95, 0.2, 0.2, wkGold, 0.34, 8), K.lathe(s * 2.95, 4.7, e * 2.95, [[0.25, 0], [0.16, 0.24], [0.02, 0.58]], 0xffa63a, 6); }
      return { top: b + 6.8, low: y + 1.3, mid: b + 0.6, frames: [[0, -0.55, 5.6, 5.6, 0, y + 3.2], [0, -0.55, 4.6, 4.6, y + 3, b + 3.2], [0, -0.55, 1.8, 1.8, b + 3, b + 5.6]], crane: [2.2, 1.9, -1.6, -0.8], heart: [0, y + 1.2, 2.6], fires: be.flatMap((s) => be.map((e) => [s * 2.95, 5.1, e * 2.95, 0.7])) };
    },
  };

  // ----- War works. G is a second kit for the part that turns towards the target; its origin is the middle of the site. -----
  // Barrel along an axis that rises from +z. pts = [[distance along the axis, radius], ...].
  function wkBarrel(K, x, y, z, pitch, pts, c, m = 14, bands = [], bandColour = wkGold) {
    const s = Math.sin(pitch), k = Math.cos(pitch), at = (d, r, a) => [x + r * Math.sin(a), y + d * s + r * Math.cos(a) * k, z + d * k - r * Math.cos(a) * s];
    const ring = (d, r) => Array.from({ length: m }, (_, i) => at(d, r, (i + 0.5) * di / m));
    const tube = (d1, r1, d2, r2, col) => { const a = ring(d1, r1), b = ring(d2, r2); for (let i = 0; i < m; i++) K.poly(K.tint(col, 0.9 + 0.2 * K.rnd()), a[i], a[(i + 1) % m], b[(i + 1) % m], b[i]); };
    for (let i = 1; i < pts.length; i++) tube(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], c);
    const [d0, r0] = pts[0], [d1, r1] = pts.at(-1);
    K.poly(c, ...ring(d0, r0).reverse()), K.poly(wkInk, ...ring(d1 - 0.12, r1 * 0.74)), tube(d1, r1, d1 + 0.02, r1 * 0.74, bandColour), tube(d1 + 0.02, r1 * 0.74, d1 - 0.12, r1 * 0.74, wkInk);
    for (const [d, r, w = 0.2] of bands) tube(d, r + 0.02, d, r + 0.09, bandColour), tube(d, r + 0.09, d + w, r + 0.09, bandColour), tube(d + w, r + 0.09, d + w, r + 0.02, bandColour);
    return at;
  }
  function wkFort(K, p, realm) {
    // A round gun platform with a parapet, powder, shot and flags. Every Great Gun stands on one.
    const { D } = K;
    for (let i = 0; i < 3; i++) K.cyl(0, i * 0.4, 0, 3.45 - i * 0.1, 0.4, i % 2 ? p.stone : p.rock, 3.4 - i * 0.1, 18);
    K.cyl(0, 1.2, 0, 3.3, 0.1, p.stone, 3.3, 18);
    for (let i = 0; i < 18; i++) i % 9 !== 4 && K.at(0, 0, i * di / 18, () => { K.box(0, 1.28, 3.08, 0.72, 0.52, 0.34, p.wall), i % 3 === 0 && K.crest(realm, 0, 1, 3.33, 0.26); });
    K.cyl(0, 1.3, 0, 2.3, 0.14, p.wood, 2.3, 18), K.cyl(0, 1.44, 0, 2.16, 0.05, p.dark, 2.16, 18), K.cyl(0, 1.3, 0, 2.42, 0.1, wkIron, 2.42, 18);
    for (let i = 0; i < 6; i++) K.box(0, 0, -3.55 + i * 0.13 + 0.05, 1.3, 0.2 * (i + 1), 0.16, p.stone);
    for (const s of be) {
      for (let i = 0; i < 6; i++) { const r = [[0, 0], [0.34, 0], [0.17, 0.3], [0.17, 0.1], [0.51, 0.3], [0.34, 0.6]][i]; K.lathe(s * (1.5 + r[0] * 0.9), 1.3 + (i > 4 ? 0.28 : 0), -2.45 + r[1] * 0.7, [[0.02, 0], [0.19, 0.1], [0.2, 0.22], [0.02, 0.38]], 0x8f8b85, 7); }
      for (let i = 0; i < 3; i++) K.cyl(s * 2.6, 1.3 + (i > 1 ? 0.42 : 0), -1.2 + (i % 2) * 0.42 + (i > 1 ? 0.2 : 0), 0.2, 0.42, p.wood, 0.2, 8), K.cyl(s * 2.6, 1.44 + (i > 1 ? 0.42 : 0), -1.2 + (i % 2) * 0.42 + (i > 1 ? 0.2 : 0), 0.21, 0.06, wkIron, 0.21, 8);
      K.flag(s * 2.75, 1.3, 0.9, 3.6, 1.2, 0.75, s > 0 ? 0.3 : Math.PI - 0.3, realm);
    }
    return 1.5;
  }
  function wkCheeks(G, y, len, h, c, w = 1.02) {
    for (const s of be) {
      G.poly(c, [s * w, y, -len * 0.6], [s * w, y, len * 0.5], [s * w, y + h, len * 0.24], [s * w, y + h * 0.95, -len * 0.05], [s * w, y + h * 0.35, -len * 0.55]);
      G.poly(c, [s * (w - 0.24), y, -len * 0.6], [s * (w - 0.24), y, len * 0.5], [s * (w - 0.24), y + h, len * 0.24], [s * (w - 0.24), y + h * 0.95, -len * 0.05], [s * (w - 0.24), y + h * 0.35, -len * 0.55]);
      const pts = [[y, len * 0.5], [y + h, len * 0.24], [y + h * 0.95, -len * 0.05], [y + h * 0.35, -len * 0.55], [y, -len * 0.6]];
      for (let i = 1; i < pts.length; i++) G.beam([s * (w - 0.12), pts[i - 1][0], pts[i - 1][1]], [s * (w - 0.12), pts[i][0], pts[i][1]], 0.3, wkGold, 0.08);
    }
    for (const z of [-0.45, 0.3]) G.beam([-w, y + 0.25, len * z], [w, y + 0.25, len * z], 0.22, c);
  }
  var wkWars = {
    vale(K, p, G) {
      const y = wkFort(K, p, "vale"), D = G.D, at = wkBarrel(G, 0, y + 1.55, -1.7, 0.5, [[0, 0.5], [0.12, 0.86], [1.4, 0.8], [2.1, 0.66], [4.4, 0.55], [5.5, 0.66], [5.75, 0.72]], 0xd39a3e, 16, [[0.3, 0.86], [1.35, 0.8, 0.26], [2.6, 0.63], [3.8, 0.58], [4.9, 0.6]]);
      // Rays of a rising sun around the mouth.
      for (let i = 0; i < 14; i++) { const a = i * di / 14, r = i % 2 ? 1.08 : 1.4, w = 0.14; G.poly(i % 2 ? wkPale : wkGold, at(5.55, 0.68, a - w), at(5.75, r, a), at(5.55, 0.68, a + w)); }
      wkCheeks(G, y, 3.6, 1.75, D);
      for (const s of be) G.wheel(s * 1.3, y + 0.95, -0.1, 0.98, p.wood, 12, 0.2), G.crest("vale", 0, 0, 0, 0.001);
      return { top: 6.4, low: 1.35, mid: 1.7, pivot: at(5.8, 0, 0), frames: [[0, 0, 5.4, 5.4, 1.2, 5.4]], crane: [-2.2, -2.2, 2.1, 1.9], heart: [0, 2, 0] };
    },
    jade(K, p, G) {
      const y = wkFort(K, p, "jade"), D = G.D, at = wkBarrel(G, 0, y + 1.45, -1.9, 0.46, [[0, 0.42], [0.15, 0.74], [1.6, 0.76], [3.2, 0.62], [4.9, 0.56], [5.2, 0.6]], D, 14, [[0.35, 0.75], [1.55, 0.76], [2.8, 0.66], [4, 0.6]]);
      // Scales, spine, then the open jaws of the dragon.
      for (let j = 0; j < 9; j++) G.poly(wkGold, at(0.5 + j * 0.5, 0.62, -0.07), at(0.72 + j * 0.5, 1.12, 0), at(0.98 + j * 0.5, 0.6, 0.07));
      const jaw = (a, c) => { for (const s of be) G.poly(c, at(4.7, 0.72, a + s * 0.95), at(5.5, 0.86, a + s * 0.62), at(6.7, 0.98, a + s * 0.2), at(6.7, 0.98, a), at(5.4, 1.16, a), at(4.6, 1, a)); };
      jaw(0, D), jaw(Math.PI, D);
      for (const s of be) {
        G.beam(at(4.7, 0.95, s * 0.42), at(3.6, 1.75, s * 0.52), 0.16, wkPale), G.beam(at(3.6, 1.75, s * 0.52), at(3.1, 1.75, s * 0.7), 0.1, wkPale);
        G.beam(at(5.3, 1.02, s * 0.5), at(5.6, 1.06, s * 0.5), 0.3, 0xff5a2a), G.beam(at(6.4, 0.95, s * 0.35), at(5.4, 1.9, s * 1.3), 0.05, wkGold);
        for (let j = 0; j < 4; j++) for (const a of [0, Math.PI]) G.poly(wkPale, at(5.5 + j * 0.3, 0.86, a + s * (0.6 - j * 0.12)), at(5.62 + j * 0.3, 0.52, a + s * (0.5 - j * 0.1)), at(5.74 + j * 0.3, 0.88, a + s * (0.54 - j * 0.12)));
        // Clawed feet hold the carriage.
        G.beam([s * 0.6, y + 1.7, 0.7], [s * 1.35, y + 0.9, 1.1], 0.36, D), G.beam([s * 1.35, y + 0.9, 1.1], [s * 1.25, y + 0.05, 1.7], 0.3, D);
        for (const q of [-0.18, 0, 0.18]) G.beam([s * 1.25 + q, y + 0.12, 1.75], [s * 1.25 + q * 1.4, y + 0.04, 2.1], 0.09, wkPale);
      }
      // Tail curling up behind.
      let old = at(0, 0.3, Math.PI);
      for (let j = 1; j <= 7; j++) { const q = [0.5 * Math.sin(j * 0.9), y + 0.9 + Math.max(0, j - 2) * 0.34, -2 - Math.sin(j * 0.52) * 0.75]; G.beam(old, q, 0.44 - j * 0.045, j % 2 ? D : wkGold), old = q; }
      wkCheeks(G, y, 3.4, 1.35, p.wood);
      return { top: 6.4, low: 1.35, mid: 1.7, pivot: at(6.2, 0, 0), frames: [[0, 0, 5.4, 5.4, 1.2, 5.2]], crane: [-2.2, -2.2, 2.1, 1.9], heart: [0, 2, 0] };
    },
    spain(K, p, G) {
      const y = wkFort(K, p, "spain"), D = G.D;
      let mouth;
      for (const s of [-1, 0, 1]) {
        G.at(0, 0, s * 0.1, () => {
          const at = wkBarrel(G, s * 0.98, y + 1.6 + (s ? 0 : 0.42), -1.6, 0.52, [[0, 0.34], [0.12, 0.6], [1.2, 0.56], [4, 0.42], [s ? 4.5 : 5.1, 0.48], [s ? 4.7 : 5.3, 0.55]], s ? wkIron : 0xc58b35, 12, [[0.25, 0.6], [1.2, 0.56], [2.2, 0.51], [3.2, 0.46], [4.1, 0.44]]);
          s || (mouth = at(5.4, 0, 0));
        });
        // Wicker baskets filled with earth shelter the crew.
      }
      for (let i = 0; i < 9; i++) K.at(0, 0, (i - 4) * 0.3, () => { K.cyl(0, 1.3, 2.62, 0.3, 0.72, wkRope, 0.33, 9), K.cyl(0, 1.98, 2.62, 0.27, 0.08, 0x6e5034, 0.2, 9); });
      wkCheeks(G, y, 3.4, 1.4, D, 1.75), G.box(0, y + 0.5, -0.3, 3, 0.34, 0.5, p.wood), G.box(0, y + 0.9, 0.35, 3.1, 0.3, 0.4, p.wood);
      for (const s of be) G.wheel(s * 2.02, y + 0.92, -0.1, 0.95, p.wood, 12, 0.2);
      return { top: 6, low: 1.35, mid: 1.7, pivot: mouth, frames: [[0, 0, 5.4, 5.4, 1.2, 5]], crane: [-2.2, -2.2, 2.1, 1.9], heart: [0, 2, 0] };
    },
    rome(K, p, G) {
      const y = wkFort(K, p, "rome"), D = G.D, at = wkBarrel(G, 0, y + 1.5, -0.85, 0.86, [[-0.5, 0.5], [-0.2, 1.05], [0.7, 1.18], [1.5, 1.12], [2.9, 1.18], [3.5, 1.42], [3.8, 1.5]], 0x9a6a3c, 18, [[0, 1.12], [1.1, 1.16, 0.3], [2.4, 1.14], [3.3, 1.36]]);
      // Two stone pylons with the trunnions between them, wings on the front.
      for (const s of be) {
        G.wall(s * 1.72, y, -0.3, 0.7, 1.7, 2.9, p.wall, 0.42, 0.42), G.box(s * 1.72, y + 2.9, -0.3, 0.92, 0.2, 1.95, wkGold), G.box(s * 1.72, y + 3.1, -0.3, 0.62, 0.36, 1.3, p.stone, 0.5, 1);
        G.at(s * 2.08, -0.3, s * Mt, () => G.crest("rome", 0, y + 1.6, 0, 0.5)), G.cyl(s * 1.72, y + 3.46, -0.3, 0.2, 0.2, wkGold, 0.4, 8), G.lathe(s * 1.72, y + 3.64, -0.3, [[0.3, 0], [0.2, 0.3], [0.02, 0.7]], 0xffa63a, 6);
        for (let j = 0; j < 5; j++) G.poly(j % 2 ? wkPale : wkGold, at(1.5 + j * 0.1, 1.24, s * 1.5), at(1.8 + j * 0.12, 1.24, s * 1.3), at(3 + j * 0.24, 2.35 - j * 0.12, s * (1.05 - j * 0.03)), at(2.6 + j * 0.16, 2.5 - j * 0.1, s * (1.2 - j * 0.02)));
      }
      G.box(0, y, -0.3, 3.2, 0.5, 2.3, p.stone), G.box(0, y + 0.5, 0.9, 2.6, 0.6, 0.2, D);
      return { top: 6.6, low: 1.35, mid: 1.7, pivot: at(3.8, 0, 0), frames: [[0, 0, 5.4, 5.4, 1.2, 5.4]], crane: [-2.2, -2.2, 2.1, 1.9], heart: [0, 2, 0], fires: be.map((s) => [s * 1.72, 5.8, -0.3, 0.6, 1]) };
    },
    // The raven over a ring of rune stones.
    fjord(K, p) {
      const { D } = K, fires = [];
      K.cyl(0, 0, 0, 3.45, 0.35, p.rock, 3.3, 14), K.cyl(0, 0.35, 0, 2.6, 0.35, p.stone, 2.4, 12), K.cyl(0, 0.7, 0, 1.5, 0.7, p.rock, 1.1, 9);
      for (let i = 0; i < 9; i++) K.at(0, 0, i * di / 9 + 0.35, () => { const h = 1.5 + 0.5 * K.rnd(); K.box(0, 0.3, 2.95, 0.62, h, 0.3, p.stone, 0.4, 0.2), K.sigil("fjord", (a, b) => [a * 0.24, 0.3 + h * 0.55 + b * 0.4, 3.12], i % 3 ? 0xffb24a : D); });
      for (let i = 0; i < 8; i++) K.at(0, 0, i * di / 8, () => { K.disc(0, 0.95, 1.72, 0.36, wkGold, 12), K.disc(0, 0.95, 1.74, 0.31, i % 2 ? D : p.wall, 12), K.disc(0, 0.95, 1.77, 0.1, wkIron, 7); });
      // Carved mast, crossbeam, two great banners.
      const H = 8.4;
      for (let j = 0; j < 12; j++) K.cyl(0, 1.3 + j * 0.6, 0, 0.36 - j * 0.013, 0.6, j % 4 === 3 ? wkGold : p.wood, 0.36 - (j + 1) * 0.013, 8, false);
      K.beam([-2.5, 7.1, 0], [2.5, 7.1, 0], 0.26, p.dark), K.beam([-2.1, 7.1, 0], [0, 5.6, 0], 0.14, p.wood), K.beam([2.1, 7.1, 0], [0, 5.6, 0], 0.14, p.wood);
      for (const s of be) { K.beam([s * 2.5, 7.1, 0], [s * 2.95, 7.55, 0], 0.22, wkGold); for (const f of [0, Math.PI]) K.at(0, 0, f, () => K.banner("fjord", s * 1.45, 6.9, 0.06, 1.75, 4.2)); }
      const at = (x, yy, z) => [x, H + yy, z], black = 0x23252d, blue = 0x3b4256;
      K.beam(at(0, 0.1, -0.55), at(0, 0.75, 0.35), 0.72, black), K.beam(at(0, 0.75, 0.35), at(0, 1.28, 0.72), 0.5, black), K.beam(at(0, 1.3, 0.62), at(0, 1.18, 1.35), 0.2, wkGold);
      for (const s of be) {
        K.beam(at(s * 0.2, 1.38, 0.86), at(s * 0.24, 1.38, 0.96), 0.12, 0xffc23a), K.beam(at(s * 0.22, 0.2, 0.1), at(s * 0.24, -0.35, 0.2), 0.12, wkGold);
        for (let j = 0; j < 8; j++) { const a = j / 7, tip = [s * (3.1 - a * 1.7), 2.35 - a * 2.1, -0.35 - a * 0.65]; K.poly(j % 2 ? black : blue, at(s * 0.2, 0.75 - a * 0.25, 0.2 - a * 0.5), at(s * (1.35 - a * 0.4), 1.75 - a * 1, 0.05 - a * 0.4), at(...tip), at(s * (1.2 - a * 0.55), 1.35 - a * 1.1, -0.15 - a * 0.5)); }
        for (let j = 0; j < 3; j++) K.poly(j % 2 ? blue : black, at(s * 0.05, 0.25, -0.5), at(s * (0.15 + j * 0.16), -0.15, -1.55), at(s * (0.3 + j * 0.16), 0, -1.5), at(s * 0.24, 0.35, -0.45));
      }
      for (const s of be) for (const e of be) { K.cyl(s * 2.3, 0.3, e * 2.3, 0.07, 1.5, wkIron, 0.07, 6), K.cyl(s * 2.3, 1.75, e * 2.3, 0.14, 0.24, wkIron, 0.32, 8), K.lathe(s * 2.3, 1.95, e * 2.3, [[0.24, 0], [0.16, 0.2], [0.02, 0.55]], 0xffa63a, 6), fires.push([s * 2.3, 2.3, e * 2.3, 0.7]); }
      return { top: H + 2.6, low: 1.3, mid: 4.6, frames: [[0, 0, 2.4, 2.4, 0.4, H + 1]], crane: [2, -2, -1, 1], heart: [0, 2, 0], fires };
    },
    // A palace of silk under a crescent mast.
    dune(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 2, 0.22), stripe = 0xfff0cf;
      const tent = (x, z, r, h, m) => {
        for (let i = 0; i < m; i++) {
          const a = i * di / m, b = (i + 1) * di / m, c = i % 2 ? D : stripe, q = (rr, yy, t) => [x + Math.sin(t) * rr, yy, z + Math.cos(t) * rr];
          K.fabric(() => {
          K.poly(c, q(r, y, a), q(r, y, b), q(r, y + h * 0.36, b), q(r, y + h * 0.36, a));
          const rows = [[r * 1.1, 0.35], [r * 0.72, 0.52], [r * 0.4, 0.72], [r * 0.1, 1]];
          for (let k = 1; k < 4; k++) K.poly(K.tint(c, 0.94 + 0.1 * K.rnd()), q(rows[k - 1][0], y + h * rows[k - 1][1], a), q(rows[k - 1][0], y + h * rows[k - 1][1], b), q(rows[k][0], y + h * rows[k][1], b), q(rows[k][0], y + h * rows[k][1], a));
          });
          K.poly(wkGold, q(r * 1.1, y + h * 0.35, a), q(r * 1.1, y + h * 0.35, b), q(r * 1.1, y + h * 0.27, (a + b) / 2));
          K.cyl(...q(r * 1.02, y, a), 0.05, h * 0.38, wkGold, 0.05, 5);
        }
        K.cyl(x, y + h * 0.96, z, r * 0.14, h * 0.1, wkGold, r * 0.05, 8);
      };
      tent(0, -0.5, 2.25, 4.2, 16);
      for (const s of be) tent(s * 2.25, 1.85, 0.95, 2.1, 10), tent(s * 2.45, -2.35, 0.8, 1.8, 10);
      K.box(0, y, 1.85, 1.1, 1.7, 0.7, D), K.window(0, y, 2.22, 0.8, 1.5, wkInk, wkGold), K.fabric(() => K.poly(stripe, [-0.75, y + 1.75, 2.9], [0.75, y + 1.75, 2.9], [0.75, y + 2.1, 1.7], [-0.75, y + 2.1, 1.7]));
      for (const s of be) K.cyl(s * 0.72, y, 2.88, 0.05, 1.8, wkGold, 0.05, 6);
      K.fabric(() => K.poly(D, [-0.5, y + 0.02, 3.2], [0.5, y + 0.02, 3.2], [0.5, y + 0.02, 1.9], [-0.5, y + 0.02, 1.9]));
      // Mast with horse tails, a great banner and the moon.
      const b = y + 4.4;
      for (let j = 0; j < 9; j++) K.cyl(0, b + j * 0.5, -0.5, 0.15, 0.5, j % 3 === 2 ? wkGold : p.wood, 0.14, 8, false);
      K.at(0, -0.5, 0, () => { for (const s of be) K.at(0, 0, s > 0 ? 0 : Math.PI, () => K.cloth(() => { for (let i = 0; i < 7; i++) { const a = i * 0.36, c = a + 0.36, f = (u) => 1.75 * (1 - 0.13 * u); K.poly(i % 2 ? stripe : D, [a, b + 3.9 - a * 0.1, 0], [c, b + 3.9 - c * 0.1, 0], [c, b + 3.9 - c * 0.1 - f(c), 0], [a, b + 3.9 - a * 0.1 - f(a), 0]); } })); for (const s of be) for (const h of [2.1, 1.6]) K.beam([0, b + h, s * 0.1], [0, b + h - 0.95, s * 0.36], 0.14, h > 2 ? 0x3a2a24 : D); });
      K.cyl(0, b + 4.4, -0.5, 0.3, 0.3, wkGold, 0.12, 8), K.sigil("dune", (a, c) => [c * 0.95, b + 5.55 - a * 0.95, -0.5]), K.sigil("dune", (a, c) => [c * 0.95, b + 5.55 - a * 0.95, -0.44]);
      for (const s of be) for (const e of be) K.flag(s * 3.05, 0.2, e * 3.05, 3.7, 1, 0.8, s > 0 ? 0.2 : Math.PI - 0.2);
      return { top: b + 6.5, low: y + 0.7, mid: y + 2.6, frames: [[0, -0.5, 4.9, 4.9, 0, y + 3], [0, -0.5, 1.4, 1.4, y + 2.8, b + 4.6]], crane: [2.6, 0.2, -2, -1.9], heart: [0, 1.4, 2.4] };
    },
    // A drum tower in a forest of tall banners.
    japan(K, p) {
      const { D } = K;
      K.wall(0, 0, 0, 6.6, 6.6, 0.45, p.rock, 0.45, 0.7), K.wall(0, 0.45, 0, 6.2, 6.2, 0.35, p.stone, 0.35, 0.6);
      for (let i = 0; i < 5; i++) K.box(0, 0, 3.45 - i * 0.16, 1.5, 0.17 * (i + 1), 0.18, p.stone);
      const y = 0.8, H = 5.4;
      for (const s of be) for (const e of be) K.beam([s * 1.35, y, e * 1.35], [s * 0.92, y + H, e * 0.92], 0.26, 0xb23a2c);
      for (const h of [0.28, 0.62]) { const w = 1.35 - 0.43 * h; K.four(() => { K.beam([-w, y + H * h, w], [w, y + H * h, w], 0.18, 0xb23a2c); }); }
      K.four(() => { K.beam([-1.3, y + 0.3, 1.32], [1.12, y + H * 0.6, 1.1], 0.1, p.wood), K.beam([1.3, y + 0.3, 1.32], [-1.12, y + H * 0.6, 1.1], 0.1, p.wood); });
      K.box(0, y + H, 0, 2.9, 0.2, 2.9, p.wood), K.four(() => { for (let j = 0; j < 7; j++) K.box((j - 3) * 0.44, y + H + 0.2, 1.36, 0.09, 0.42, 0.09, p.wood); K.box(0, y + H + 0.58, 1.36, 2.9, 0.09, 0.12, wkGold); for (const s of be) K.box(s * 1.1, y + H + 0.2, 1.1, 0.18, 1.75, 0.18, 0xb23a2c); });
      // The great drum.
      K.at(0, 0, 0, () => { wkBarrel(K, 0, y + H + 1.05, -0.72, 0, [[0, 0.62], [0.35, 0.78], [1.1, 0.78], [1.44, 0.62]], 0x9b2f26, 16, [[0.06, 0.64, 0.1], [1.28, 0.64, 0.1]]); for (const s of be) { K.disc(0, y + H + 1.05, s * 0.75, 0.6, wkPale, 16); K.sigil("japan", (a, b) => [a * 0.42, y + H + 1.05 + b * 0.42, s * 0.77], wkInk); } });
      K.skirt(0, y + H + 1.95, 0, 1.95, 0.7, 0.8, D, 4, 0.32, wkGold), K.gable(0, y + H + 2.7, 0, 1.4, 1.9, 0.62, D, p.wall, 0.14);
      for (const s of be) K.beam([0, y + H + 3.3, s * 1], [0, y + H + 3.95, s * 1.35], 0.16, wkGold);
      // Banners in ranks. Tall ones nearest the tower.
      for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
        const x = (i - 3) * 0.95, z = (j - 3) * 0.95, r = Math.max(Math.abs(i - 3), Math.abs(j - 3));
        if (r < 2 || Math.abs(i - 3) < 1 && j > 3 || (i + j) % 2) continue;
        const h = r === 2 ? 5.6 : 4.1 + 0.5 * K.rnd(), w = 0.62, t = h * 0.62, c = (i * 3 + j) % 4 === 0 ? wkPale : D;
        K.cyl(x, y, z, 0.045, h, p.dark, 0.035, 5), K.beam([x, y + h - 0.1, z], [x + w, y + h - 0.1, z], 0.05, p.dark), K.cyl(x, y + h, z, 0.07, 0.16, wkGold, 0, 5);
        K.at(x, z, 0, () => K.cloth(() => { for (let k = 0; k < 5; k++) { const a = y + h - 0.12 - k * t / 5, b = a - t / 5; K.poly(k === 0 || k === 4 ? wkGold : c, [0.03, a, 0], [w, a, 0], [w, b, 0], [0.03, b, 0]); } }));
        K.disc(x + w * 0.52, y + h - 0.12 - t * 0.38, z + 0.015, 0.2, c.dyed ? wkPale : D, 10), K.disc(x + w * 0.52, y + h - 0.12 - t * 0.38, z - 0.015, 0.2, c.dyed ? wkPale : D, 10);
      }
      return { top: y + H + 4.1, low: y + 0.9, mid: y + 3.2, frames: [[0, 0, 3.5, 3.5, 0.8, y + H + 2.4]], crane: [2.3, -2.3, -1.4, 1.2], heart: [0, 1.6, 2.4] };
    },
    // The golden war cart: a white plinth, a mast and one flaming banner.
    france(K, p) {
      const { D } = K, y = K.plinth(p, 6.8, 3, 0.24);
      K.wall(0, y, 0, 3.6, 3.6, 1.2, p.wall), K.box(0, y + 1.2, 0, 3.9, 0.18, 3.9, wkGold);
      K.four((i) => { K.crest("france", 0, y + 0.62, 1.82, 0.42); for (const s of be) K.box(s * 1.72, y, 1.72, 0.36, 1.9, 0.36, p.stone), K.cyl(s * 1.72, y + 1.9, 1.72, 0.26, 0.7, D, 0, 6), K.window(s * 1.1, y + 0.2, 1.81, 0.42, 0.8, D, wkGold); });
      K.box(0, y + 1.38, 0, 3, 0.7, 3, p.stone, 2.3, 2.3), K.four(() => { for (const s of be) K.box(s * 0.75, y + 2.05, 0.92, 0.12, 0.5, 0.12, wkGold); K.box(0, y + 2.5, 0.92, 1.9, 0.08, 0.12, wkGold); });
      const b = y + 2.05;
      for (let j = 0; j < 13; j++) K.cyl(0, b + j * 0.6, 0, 0.27 - j * 0.01, 0.6, j % 3 === 2 ? wkGold : D, 0.27 - (j + 1) * 0.01, 10, false);
      const H = b + 7.8;
      K.lathe(0, H, 0, [[0.1, 0], [0.34, 0.18], [0.34, 0.36], [0.08, 0.6]], wkGold, 10);
      for (const a of [0, Mt]) K.at(0, 0, a, () => K.sigil("france", (u, v) => [u * 0.8, H + 1.35 + v * 0.85, 0]));
      // Three tongues of cloth of gold, dyed at the heart.
      K.at(0, 0, 0.35, () => K.cloth(() => {
        const m = 9, W = 4.6, top = (x) => H - 0.2 - 0.12 * Math.sin(x * 1.5), T = 3.3;
        for (let k = 0; k < 3; k++) for (let i = 0; i < m; i++) {
          const a = i * W / m, c = a + W / m, v = (x, e) => { const f = Math.max(0, x / W - 0.42) / 0.58, mid = (k + 0.5) / 3, q = (k + e) / 3; return top(x) - T * (mid + (q - mid) * (1 - f) + 0.02 * k); };
          K.poly(k === 1 ? D : wkGold, [a, v(a, 0), 0], [c, v(c, 0), 0], [c, v(c, 1), 0], [a, v(a, 1), 0]);
        }
        for (const s of be) for (let j = 0; j < 2; j++) K.sigil("france", (u, v) => [0.75 + j * 1.05 + u * 0.4, H - 0.3 - T * 0.5 + v * 0.42, s * 0.03]);
      }));
      for (let i = 0; i < 4; i++) K.at(0, 0, i * Mt + Mt / 2, () => { K.beam([0, H - 0.6, 0.1], [0, y + 1.95, 2.35], 0.045, wkRope); });
      for (const s of be) K.flag(s * 2.7, y, 2.55, 3, 1.05, 0.72, s > 0 ? 0.2 : Math.PI - 0.2, "france"), K.flag(s * 2.7, y, -2.55, 3, 1.05, 0.72, s > 0 ? 0.2 : Math.PI - 0.2);
      return { top: H + 2.4, low: y + 1.1, mid: b + 1.2, frames: [[0, 0, 4.3, 4.3, 0, b + 0.6], [0, 0, 1.4, 1.4, b, H]], crane: [2.3, -2.2, -0.6, 0.6], heart: [0, 1.8, 2] };
    },
  };
  function wkBatteryModel(K, p, G, realm) {
    const { D } = K, y = 0.34;
    K.cyl(0, 0, 0, 1.98, 0.2, 0x7a5d3e, 1.9, 14), K.cyl(0, 0.2, 0, 1.6, 0.14, p.wood, 1.6, 14);
    // A horseshoe of earth baskets, open to the rear.
    for (let i = 0; i < 9; i++) K.at(0, 0, (i - 4) * 0.42, () => { K.cyl(0, 0.14, 1.66, 0.29, 0.66, wkRope, 0.32, 9), K.cyl(0, 0.78, 1.66, 0.28, 0.09, 0x6e5034, 0.2, 9), i % 2 && K.box(0, 0.9, 1.66, 0.62, 0.16, 0.3, p.wood); });
    for (let i = 0; i < 5; i++) K.lathe(-1.05 + (i % 3) * 0.27 + (i > 2 ? 0.13 : 0), 0.3 + (i > 2 ? 0.2 : 0), -1.42, [[0.02, 0], [0.14, 0.08], [0.02, 0.28]], 0x99958e, 7);
    for (let i = 0; i < 3; i++) K.cyl(0.85 + (i % 2) * 0.36, 0.3 + (i > 1 ? 0.36 : 0), -1.4 + (i > 1 ? 0.05 : 0), 0.17, 0.36, p.wood, 0.17, 8), K.cyl(0.85 + (i % 2) * 0.36, 0.42 + (i > 1 ? 0.36 : 0), -1.4 + (i > 1 ? 0.05 : 0), 0.18, 0.05, wkIron, 0.18, 8);
    K.flag(-1.6, 0.1, -0.9, 2.7, 0.95, 0.62, Math.PI - 0.4, realm);
    const c = { vale: 0xc58f3d, fjord: wkIron, dune: 0xc79a4a, jade: 0xb07a34, japan: 0x4b4f58, france: 0xc2933f, spain: wkIron, rome: 0xb27c3c }[realm];
    const at = wkBarrel(G, 0, y + 0.72, -0.72, 0.62, [[0, 0.2], [0.08, 0.4], [0.8, 0.36], [1.9, 0.29], [2.1, 0.36], [2.25, 0.4]], c, 12, [[0.14, 0.4, 0.12], [0.78, 0.36, 0.14], [1.5, 0.31, 0.12]]);
    for (const s of be) {
      G.poly(D, [s * 0.46, y, -1.15], [s * 0.46, y, 0.7], [s * 0.46, y + 0.95, 0.24], [s * 0.46, y + 0.75, -0.4]), G.poly(D, [s * 0.58, y, -1.15], [s * 0.58, y, 0.7], [s * 0.58, y + 0.95, 0.24], [s * 0.58, y + 0.75, -0.4]);
      G.beam([s * 0.52, y + 0.02, 0.7], [s * 0.52, y + 0.96, 0.24], 0.15, wkGold, 0.06), G.beam([s * 0.52, y + 0.96, 0.24], [s * 0.52, y + 0.76, -0.4], 0.15, wkGold, 0.06), G.beam([s * 0.52, y + 0.76, -0.4], [s * 0.52, y + 0.02, -1.15], 0.15, wkGold, 0.06);
      G.wheel(s * 0.74, y + 0.42, 0, 0.44, p.wood, 10, 0.12);
    }
    return { top: 2.9, low: 0.5, mid: 1, pivot: at(2.3, 0, 0), frames: [[0, 0, 3.4, 3.4, 0, 1.5]], crane: null };
  }

  // Scaffolds: poles, planks and braces round each frame, in two storeys to the tile.
  function wkScaffold(K, frames) {
    for (const [x, z, w, d, from, to] of frames) {
      const nx = Math.max(1, Math.round(w / 1.25)), nz = Math.max(1, Math.round(d / 1.25)), step = 0.95, floors = Math.max(1, Math.round((to - from) / step));
      K.at(x, z, 0, () => {
        for (let f = 0; f < floors; f++) {
          const y = from + f * step, up = y + step;
          for (let s = 0; s < 4; s++) K.at(0, 0, s * Mt, () => {
            const a = s % 2 ? d : w, b = (s % 2 ? w : d) / 2, m = s % 2 ? nz : nx;
            for (let i = 0; i < m; i++) {
              const p = -a / 2 + i * a / m, q = p + a / m;
              K.beam([p, y, b], [p, up, b], 0.075, wkPlank), K.beam([p, up, b], [q, up, b], 0.06, wkPlank), K.box((p + q) / 2, up + 0.02, b - 0.13, a / m, 0.035, 0.3, 0xd2a86e);
              (i + f + s) % 3 === 0 && K.beam([p, y, b + 0.02], [q, up, b + 0.02], 0.05, 0x9c7040);
              i === (f + s) % m && s % 2 === 0 && (K.beam([p + 0.2, y, b + 0.05], [p + 0.36, up, b + 0.05], 0.04, 0x7a5230), K.beam([p + 0.42, y, b + 0.05], [p + 0.58, up, b + 0.05], 0.04, 0x7a5230));
            }
          });
        }
      });
    }
    // Stores on the ground: cut stone and timber.
    for (let i = 0; i < 7; i++) K.box(-2.9 + (i % 3) * 0.52, i > 4 ? 0.32 : 0, 3.15 - (i > 2 && i < 5 ? 0.4 : 0), 0.46, 0.32, 0.36, 0xd9d2c4);
    for (let i = 0; i < 6; i++) K.beam([1.4, 0.12 + (i > 3 ? 0.18 : 0), 3.3 - (i % 4) * 0.19], [3.1, 0.12 + (i > 3 ? 0.18 : 0), 3.3 - (i % 4) * 0.19], 0.17, 0xa8713f);
  }
  // A treadwheel crane with a block on the rope. Stands on y = 0 of its own mesh.
  function wkCraneMesh(K) {
    K.beam([0, 0, 0], [0, 2.4, 0], 0.17, 0x8a5a34);
    for (const s of be) K.beam([s * 0.55, 0, 0], [0, 1.25, 0], 0.1, 0x8a5a34), K.beam([0, 0, s * 0.55], [0, 1.25, 0], 0.1, 0x8a5a34);
    K.beam([0, 2.1, -0.75], [0, 3.05, 2.05], 0.14, wkPlank), K.beam([0, 1.3, 0], [0, 2.65, 0.95], 0.1, wkPlank), K.beam([0, 2.45, 0], [0, 3.02, 1.95], 0.035, wkRope);
    K.wheel(0.16, 1.15, -0.42, 0.5, 0xa8713f, 10, 0.2);
    K.beam([0, 3, 2], [0, 1.3, 2], 0.03, wkRope), K.box(0, 0.98, 2, 0.46, 0.32, 0.34, 0xe2dac9), K.beam([-0.23, 1.3, 2], [0, 1.6, 2], 0.03, wkRope), K.beam([0.23, 1.3, 2], [0, 1.6, 2], 0.03, wkRope);
  }

  // One set of meshes per kind and realm, shared by every copy.
  function wkParts(kind, realm) {
    const key = kind + "/" + (Me[kind].wk.type === "battery" ? realm : "");
    if (wkMeshes.has(key)) return wkMeshes.get(key);
    const drawn = twDWork(kind, Me[kind].wk.realm || realm);
    if (drawn) return wkMeshes.set(key, drawn), drawn;
    const d = Me[kind].wk, r = d.realm || realm, p = wkLook[r] || wkLook.vale, K = wkKit(r.length * 31 + kind.length), G = wkKit(r.length * 17 + 3);
    const info = d.type === "crown" ? wkCrowns[r](K, p) : d.type === "battery" ? wkBatteryModel(K, p, G, r) : wkWars[r](K, p, G);
    const S = wkKit(9), c = wkKit(4);
    wkScaffold(S, info.frames), wkCraneMesh(c);
    const suit = (geo) => geo && twDress(geo, r, 4), parts = { info, body: suit(K.build()), turn: suit(G.build()), scaffold: suit(S.build()), crane: suit(c.build()) };
    wkMeshes.set(key, parts);
    return parts;
  }
  function wkModel(kind, realm, dye = "#2871c4") {
    const parts = wkParts(kind, realm), { info, body, turn, scaffold, crane } = parts, g = new zn(), mat = twPaint(dye), add = (geo, name) => {
      const m = new ci(geo, mat);
      return m.name = name, m.castShadow = m.receiveShadow = true, g.add(m), m;
    };
    // Each copy needs its own draw range, so the geometry object is a light shell around shared buffers.
    const own = (geo) => { const n = new li(); for (const k in geo.attributes) n.setAttribute(k, geo.attributes[k]); return n.setIndex(geo.index), n.boundingBox = geo.boundingBox, n.boundingSphere = geo.boundingSphere, n.userData.tops = geo.userData.tops, n; };
    add(own(body), "wkBody"), turn && add(own(turn), "wkTurn");
    g.userData = { wk: info, height: info.top, smoke: [], dye, scorch: 0, pivot: info.pivot, make: { own, add, scaffold, crane, parts } };
    return g;
  }
  function wkCut(geo, y) {
    const t = geo.userData.tops;
    let a = 0, b = t.length;
    while (a < b) { const m = a + b >> 1; t[m] <= y ? a = m + 1 : b = m; }
    return a;
  }
  // Height of the masonry for a given progress: three clear shapes, rising steadily inside each stage.
  function wkRise(info, progress) {
    const s = Math.min(2, Math.floor(progress * 3 + 1e-6)), f = progress * 3 - s, marks = [0.12, info.low, info.mid, info.top];
    return marks[s] + (marks[s + 1] - marks[s]) * f;
  }
  // Called by the building loop every frame.
  function wkPose(model, b, time, dt) {
    twDFine(model);
    const u = model.userData, info = u.wk, body = model.children[0], turn = model.children[1]?.name === "wkTurn" ? model.children[1] : null;
    if (turn) {
      // The barrel swings slowly to the target and kicks when it fires.
      const want = (b.aim ?? (model.rotation.y + (b.id % 7 - 3) * 0.12)) - model.rotation.y, now = u.yaw ?? want, turnBy = Math.atan2(Math.sin(want - now), Math.cos(want - now));
      u.yaw = now + Ie(turnBy, -dt * 0.9, dt * 0.9), turn.rotation.y = u.yaw;
      const since = u.fired != null ? time - u.fired : 99, kick = since < 1.6 ? Math.exp(-since * 2.6) * Math.min(1, since * 24) * (Me[b.kind].size > 4 ? 0.55 : 0.24) : 0;
      turn.position.set(-Math.sin(u.yaw) * kick, 0, -Math.cos(u.yaw) * kick);
    }
    if (b.done) {
      if (u.site) { for (const m of u.site) m.removeFromParent(); u.site = null; body.geometry.setDrawRange(0, Infinity), turn && (turn.visible = true); }
      return;
    }
    if (Me[b.kind].size < 7) {
      // Batteries are small. They rise like other buildings, only without the squash.
      if (!u.site) u.site = [u.make.add(u.make.own(u.make.scaffold), "wkFrame")], u.site[0].scale.setScalar(0.62);
      body.geometry.setDrawRange(0, 3 * wkCut(body.geometry, 0.15 + info.top * b.progress)), turn && (turn.visible = b.progress > 0.72);
      return;
    }
    if (!u.site) {
      u.site = [u.make.add(u.make.own(u.make.scaffold), "wkFrame"), u.make.add(u.make.crane, "wkCrane"), u.make.add(u.make.crane, "wkCrane")];
      for (const m of u.site) m.material = body.material;
    }
    const y = wkRise(info, b.progress), s = Math.min(2, Math.floor(b.progress * 3 + 1e-6)), [frame, one, two] = u.site, c = info.crane, g = frame.geometry;
    body.geometry.setDrawRange(0, 3 * wkCut(body.geometry, y));
    if (turn) {
      // The gun itself is the last stage: it lies on its bed and is raised piece by piece.
      turn.visible = b.progress > 2 / 3 - 0.02, turn.geometry.setDrawRange(0, turn.visible ? 3 * wkCut(turn.geometry, info.mid + (info.top + 1 - info.mid) * Ie(b.progress * 3 - 2, 0, 1)) : 0);
    }
    const lo = s === 2 ? wkCut(g, Math.max(0.8, y - 4.5)) : 0, ground = wkCut(g, 0.7), hi = wkCut(g, Math.max(2.2, y + 1.15));
    g.setDrawRange(3 * (s === 2 ? Math.max(ground, lo) : 0), 3 * Math.max(0, hi - (s === 2 ? Math.max(ground, lo) : 0)));
    const swing = Math.sin(time * 0.35 + b.id) * 1.1, top = Math.max(0.5, Math.min(y, info.top - 2.5));
    one.position.set(c[0], s === 0 ? 0.3 : Math.min(top, info.mid), c[1]), one.rotation.y = swing + 2.4 + (c[0] > 0 ? 0 : 2.4);
    two.visible = s > 0, two.position.set(c[2], top, c[3]), two.rotation.y = 1.7 - swing * 0.8, two.scale.setScalar(0.85);
  }
