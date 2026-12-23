  // ===== Horses =====
  // A mount adds its own bones after the man's: trunk, neck, ears, tail, four legs of four, reins and the cloth it wears.
  var knH = {};
  ["fore", "hind", "neck", "neck2", "neck3", "head", "earL", "earR", "tail", "tail2", "brush", "FL", "FL2", "FL3", "FL4", "FR", "FR2", "FR3", "FR4", "HL", "HL2", "HL3", "HL4", "HR", "HR2", "HR3", "HR4", "reinL", "reinL2", "reinR", "reinR2", "clothFL", "clothFR", "clothHL", "clothHR", "skirt", "stirL", "stirR"].forEach((n, i) => knH[n] = knBones1 + i);
  var knBones2 = knBones1 + 38, knLegOf = (front, k) => front ? k > 0 ? knH.FL : knH.FR : k > 0 ? knH.HL : knH.HR;

  // ----- One smooth body -----
  // The body is a field: rounded bones and muscles that melt into each other. Every ring of skin is found by going out from
  // the middle until the field ends, so neck, shoulder, haunch and legs share one surface and one light.
  // Bones of the field: [flatten, radius a, x y z, radius b, x y z, melt] and eggs [rx ry rz, x y z, turn, melt], left side only.
  var knHeadAt = (t, n) => [200 - 0.77 * t + 0.64 * n, 99 + 0.64 * t + 0.77 * n];
  function knField(draw) {
    const L = [], egg = (rx, ry, rz, x, y, z, turn = 0, k = 8) => L.push([1, x, y, z, 1 / rx, 1 / ry, 1 / rz, Math.cos(turn), Math.sin(turn), k, Math.max(rx, ry, rz)]), bar = (s, a, x0, y0, z0, b, x1, y1, z1, k = 8) => { const dx = (x1 - x0) / s, dy = y1 - y0, dz = z1 - z0; L.push([0, x0 / s, y0, z0, dx, dy, dz, 1 / (dx * dx + dy * dy + dz * dz), a, b, k, 1 / s, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, dy, dz) / 2 + Math.max(a, b)]); };
    // draw gives the trunk first, calls limbs(0) before shoulder and haunch and limbs(1) before the legs
    let body = 0, girdle = 0; draw(egg, bar, (k) => k ? body = L.length : girdle = L.length);
    const S = new Float64Array(L.length * 17); L.forEach((q, i) => S.set(q, i * 17));
    const N = L.length;
    const field = (N, from = 0) => (x, y, z) => {
      x = Math.abs(x);
      let d = 60;
      for (let i = from, o = from * 17; i < N; i++, o += 17) {
        let q; const k = S[o + 9 + (S[o] ? 0 : 1)];
        if (S[o]) {
          const a = x - S[o + 1], b = y - S[o + 2], c = z - S[o + 3], m = S[o + 10] + d + k;
          if (a * a + b * b + c * c > m * m && m > 0) continue;
          const u = a * S[o + 4], v = (b * S[o + 7] - c * S[o + 8]) * S[o + 5], w = (c * S[o + 7] + b * S[o + 8]) * S[o + 6], e = Math.sqrt(u * u + v * v + w * w) + 1e-6, g = u * S[o + 4], h = v * S[o + 5], j = w * S[o + 6];
          q = e * (e - 1) / (Math.sqrt(g * g + h * h + j * j) + 1e-6);
        } else {
          const a = x - S[o + 12], b = y - S[o + 13], c = z - S[o + 14], m = S[o + 15] + d + k;
          if (a * a + b * b + c * c > m * m && m > 0) continue;
          const X = x * S[o + 11] - S[o + 1], Y = y - S[o + 2], Z = z - S[o + 3], dx = S[o + 4], dy = S[o + 5], dz = S[o + 6];
          let t = (X * dx + Y * dy + Z * dz) * S[o + 7]; t = t < 0 ? 0 : t > 1 ? 1 : t;
          const e = X - dx * t, f = Y - dy * t, g = Z - dz * t; q = Math.sqrt(e * e + f * f + g * g) - S[o + 8] - (S[o + 9] - S[o + 8]) * t;
        }
        const h = k - Math.abs(d - q);
        d = (d < q ? d : q) - (h > 0 ? h * h / (4 * k) : 0);
      }
      return d;
    }, f = field(N);
    return f.trunk = field(body), f.limb = field(N, girdle), f;
  }
  var knFlesh = ({ wide = 1, leg = 1, neck = 1, head = 1, deep = 1 } = {}) => knField((egg, bar, limbs) => {
    const w = wide, A = -0.877, h = (t, n) => knHeadAt(t, n);
    // Trunk: deep behind the elbow, tucked up at the flank
    egg(25 * w, 37 * deep, 43, 0, 113, 15, 0.05, 10), egg(27 * w, 33 * deep, 40, 0, 115, -14, 0.10, 12), egg(23.5 * w, 27, 34, 0, 122.6, -50, -0.08, 12);
    egg(19.5 * w, 27, 25, 0, 112, 51, 0.2, 10), egg(10 * w, 14, 12, 8.8 * w, 104, 65, 0.3, 7);
    bar(1.5, 7.5, 0, 137, -4, 8.5, 0, 141.4, -44, 9), bar(0.72, 6.4, 0, 148.6, 26, 5, 0, 141.4, -2, 9);
    // Neck: deep and flat, with a thick crest
    const n = neck;
    bar(0.50 * n, 28, 0, 133, 51, 23.4, 0, 154, 66.4, 10), bar(0.46 * n, 23.4, 0, 154, 66.4, 19.4, 0, 172, 78.4, 8), bar(0.48 * n, 19.4, 0, 172, 78.4, 14.6, 0, 188, 89.6, 8), bar(0.56 * n, 14.6, 0, 188, 89.6, 11.8, 0, 196, 98.6, 7);
    bar(0.95, 4.4 * n, 0, 168, 44, 4.6 * n, 0, 190.5, 61, 6), bar(0.95, 4.6 * n, 0, 190.5, 61, 3.8, 0, 205.4, 82.6, 6);
    bar(0.5, 9, 4.6, 134, 74, 5.4, 4.4, 168, 91, 6);
    // Head: brow, cheek, long nose, muzzle
    const e = (rx, rn, rt, x, t, q, k) => egg(rx * head, rn, rt, x, ...h(t, q), A, k);
    e(8.0, 10, 13, 0, 8, 0.6, 6), e(8.8, 7.6, 13, 0, 15, 2.8, 6), e(4.7, 12.2, 12.8, 3.9, 16.5, -6.8, 3.5), bar(0.70, 8.6, 0, ...h(19, 2.6), 6.0, 0, ...h(46, 0.6), 5), bar(0.9, 3.0, 0, ...h(18, 7.6), 2.4, 0, ...h(50, 4.4), 5);
    e(5.5, 6.6, 8.4, 0, 50.5, -0.2, 4), e(2.3, 2.9, 3.6, 3.7, 54.4, 2.2, 2.5), e(3.7, 2.8, 4.4, 0, 51.5, -6.2, 3), e(2.0, 2.3, 4.4, 7.3, 13.4, 5.6, 2.5), bar(0.8, 2.6, 6.2, ...h(18, 0.6), 1.3, 5.0, ...h(33, -0.4), 3);
    limbs(0);
    // Shoulder and haunch
    bar(0.62, 13, 10.5 * w, 139, 30, 14, 16.8 * w, 113, 58, 6.5), egg(6.5 * w, 9, 9.5, 18.4 * w, 109, 62, 0, 6), egg(8.4 * w, 15, 14.5, 17 * w, 100, 40, 0.35, 6);
    egg(14 * w, 15.5, 25, 11.8 * w, 131.6, -51, -0.12, 8), bar(0.58, 21, 13.6 * w, 122, -59, 15, 16.6 * w, 98, -49, 7), bar(0.80, 11.5, 9.6 * w, 122, -75, 8, 13.4 * w, 90, -67, 6), egg(7 * w, 10, 10, 17.4 * w, 96, -37, 0.4, 6);
    limbs(1);
    // Fore leg
    bar(0.74, 12 * leg, 13, 92, 42, 6.6 * leg, 12.6, 66, 44, 6), bar(0.8, 6.6 * leg, 12.6, 66, 44, 4.7 * leg, 12.5, 52, 44.4, 4), egg(5.2 * leg, 6.0, 5.7 * leg, 12.5, 48.6, 45.2, 0, 2.5);
    bar(0.82, 3.5 * leg, 12.5, 45, 44.6, 3.2 * leg, 12.5, 22, 43.8, 3), bar(0.75, 2.3 * leg, 12.5, 43, 40.6, 2.3 * leg, 12.5, 21, 39.6, 1.6), egg(4.5 * leg, 4.7, 5.4 * leg, 12.5, 18.4, 42.2, 0, 2.5), bar(0.95, 3.8 * leg, 12.5, 16.5, 43.4, 4.5 * leg, 12.5, 7.6, 48.6, 2.5);
    // Hind leg
    bar(0.62, 15 * leg, 14.8, 94, -41, 6.6 * leg, 12.7, 66, -65.4, 6), egg(5.0 * leg, 8, 6.6 * leg, 12.5, 60.6, -67, 0, 3.5), egg(2.9 * leg, 3.8, 3.4, 12.5, 67, -74, 0, 2.5), bar(0.8, 3.2 * leg, 13, 85, -64.5, 2.2, 12.5, 68, -73.5, 2.5);
    bar(0.82, 3.9 * leg, 12.5, 57, -67, 3.5 * leg, 12.5, 25, -61.4, 3), bar(0.75, 2.4 * leg, 12.5, 55, -71.2, 2.3 * leg, 12.5, 23, -65.6, 1.6), egg(4.6 * leg, 4.9, 5.5 * leg, 12.5, 19.6, -61.8, 0, 2.5), bar(0.95, 3.9 * leg, 12.5, 17.5, -60.4, 4.5 * leg, 12.5, 7.8, -54.8, 2.5);
  });
  // From (ox, oy, oz) outward along d: how far to the skin plus off. Beyond far it gives up and returns -1.
  function knSurf(f, ox, oy, oz, dx, dy, dz, far, off = 0, near = 0) {
    let r = near, v = f(ox + dx * r, oy + dy * r, oz + dz * r) - off;
    if (v > 0) return r;
    for (let i = 0; i < 40; i++) {
      const s = r + Math.max(0.5, -v * 0.62), u = f(ox + dx * s, oy + dy * s, oz + dz * s) - off;
      if (u >= 0) { let a = r, b = s, va = v, vb = u; for (let j = 0; j < 4; j++) { const m = a + (b - a) * knClamp(va / (va - vb), 0.1, 0.9), w = f(ox + dx * m, oy + dy * m, oz + dz * m) - off; w > 0 ? (b = m, vb = w) : (a = m, va = w); } r = (a + b) / 2; return r > far ? -1 : r; }
      r = s, v = u;
      if (r > far) return -1;
    }
    return -1;
  }
  function knSlope(f, x, y, z, e = 0.8) {
    const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e), n = [a - b - c + d, -a - b + c + d, -a + b - c + d], l = Math.hypot(...n) || 1;
    return [n[0] / l, n[1] / l, n[2] / l];
  }

  // ----- Breeds. All grow from one drawing: legs may be shorter, the trunk wider, the neck stouter. -----
  // Joints of the drawing, in the order of knH. Left legs only; the right ones are mirrored.
  var knHorseJoints = [[0, 118, 20], [0, 134, -30], [0, 134, 46], [0, 158, 64], [0, 180, 80], [0, 201, 97], [4.6, 207, 100], [-4.6, 207, 100], [0, 140, -80], [0, 121, -92], [0, 94, -95], [13.4, 112, 62], [13.4, 88, 40], [12.5, 49, 44], [12.5, 18.4, 42.6], 0, 0, 0, 0, [12, 121, -57], [15.4, 95, -37], [12.5, 61, -68], [12.5, 19.6, -61.4]];
  var knBreeds = {
    // low: how much of the leg's length remains; toe: where the hoof turns when the heel lifts
    courser: { wide: 1, leg: 1, neck: 1, head: 1, low: 1 },
    destrier: { wide: 1.09, leg: 1.16, neck: 1.14, head: 1.04, low: 1 },
    palfrey: { wide: 0.93, leg: 0.93, neck: 0.92, head: 0.96, low: 1.02, deep: 0.97 },
    steppe: { wide: 1.05, leg: 1.08, neck: 1.12, head: 1.10, low: 0.87 },
  };
  var knBeast = {};
  var knSink = (b) => { const s = (1 - b.low) * 84; return (y) => y < 84 ? y * b.low : y - s; };
  function knMirror(J) { for (const [a, b] of [[knH.FL, knH.FR], [knH.HL, knH.HR]]) for (let i = 0; i < 4; i++) { const q = J[a - knBones1 + i]; J[b - knBones1 + i] = [-q[0], q[1], q[2]]; } for (let i = 0; i < knBones2 - knBones1; i++) J[i] ??= [0, 118, 20]; return J; }
  for (const [name, b] of Object.entries(knBreeds)) {
    const Y = b.sink = knSink(b), J = knMirror(knHorseJoints.map((q) => q && [q[0], Y(q[1]), q[2]]));
    knBeast[name] = { key: name, horse: 1, seat: [0, Y(162.9), -8], foot: [34 * (0.5 + 0.5 * b.wide), Y(96), 8], joint: J, toe: [[12.5, 0, 57], [12.5, 0, -46]], breed: b, proud: { destrier: 1, courser: 0.45, palfrey: 0.3, steppe: 0.15 }[name], rein: [[5.6, ...knHeadAt(48, -3.4)], [18.6 * b.neck, Y(158), 52], [7, Y(163), 26]] };
  }
  // Tools that find the skin of a field
  function knSheets(f) {
    const put = (x, y, z, list) => { const n = knSlope(f, x, y, z), a = knClamp(f(x + n[0] * 6, y + n[1] * 6, z + n[2] * 6) / 6, 0, 1); list.push([x, y, z, n[0], n[1], n[2], 0.62 + 0.38 * a]); };
    // A sheet of rings. ring: [oy, oz, uy, uz, up, side, limit, ox]; cols points from the top over the left side to the bottom (half) or all round.
    const sheet = (rings, cols, whole, g = f) => {
      const V = [], W = cols + 1;
      rings.forEach(([oy, oz, uy, uz, up, side, limit = 60, ox = 0], row) => { for (let i = 0; i <= cols; i++) {
        const a = i / cols * (whole ? knTau : Math.PI), c = Math.cos(a) * up, s = Math.sin(a) * side, l = Math.hypot(c, s) || 1, dx = s / l, dy = uy * c / l, dz = uz * c / l;
        if (up === 0) { V.push(V[V.length - 1]); continue; }
        let r = knSurf(g, ox, oy, oz, dx, dy, dz, limit, whole && !row ? -1.6 : 0);
        r < 0 && (r = limit), whole && dx < -0.01 && (r = Math.min(r, (ox - 0.2) / -dx));
        let x = ox + dx * r, y = oy + dy * r, z = oz + dz * r;
        // Where a limb grows out of the trunk both sheets lie on the common skin
        if (g !== f) { const e = -f(x, y, z), n = knSlope(f, x, y, z), m = (e - 0.12) * knStep(6, 3, e); m > 0 && (x += n[0] * m, y += n[1] * m, z += n[2] * m); }
        put(x, y, z, V);
      } });
      return { V, W, H: rings.length, whole };
    };
    return { put, sheet };
  }
  // Skin and field of a breed, made once for near and once for far
  function knBody(name, far) {
    const b = knBreeds[name], key = far ? "far" : "near";
    b.f ??= knFlesh(b);
    if (b[key]) return b[key];
    const f = b.f, { put, sheet } = knSheets(f);
    // Trunk and neck: planes that turn from the croup to the poll. [top y z, bottom y z, half width]
    const T = [[134, -83, 103, -83, 13], [141, -74, 96, -74, 20], [147, -63, 92, -65, 24], [150, -50, 90, -51, 25], [149, -37, 89, -36, 25], [146, -25, 86.5, -24, 26], [144.4, -13, 83, -11, 27], [144.6, -2, 80, 2, 26.5], [147, 9, 77.4, 14, 26], [152, 20, 76.6, 28, 25], [155.4, 28.5, 79, 43, 24], [158, 35.5, 84, 58, 22], [162, 41.5, 92, 70, 20], [168, 47.5, 105, 77, 17], [175.6, 54, 121, 80, 15], [184, 62, 136, 83.6, 12], [193, 71, 150, 89, 10], [201, 81, 163, 95, 9], [206, 90, 173, 100, 8.4], [208, 97, 181, 104, 8]];
    const pick = far ? T.filter((_, i) => i % 2 === 0 || i === T.length - 1) : T, rings = pick.map(([a, b2, c, d, w]) => { const h = Math.hypot(a - c, b2 - d) / 2; return [(a + c) / 2, (b2 + d) / 2, (a - c) / 2 / h, (b2 - d) / 2 / h, h, w * 1.1 + 3, 44]; });
    const cols = far ? 7 : 13, tail = sheet([[118, -70, 0, -1, 1, 0.0001, 40]], cols).V[0];
    const trunk = sheet(rings, cols, false, f.trunk); trunk.V.unshift(...Array(cols + 1).fill(tail)), trunk.H++;
    // Head
    const Hd = far ? [[-5, -2, 12, 8, 15], [6, -2.6, 13, 9, 18], [15, -3.4, 14, 10, 20], [26, -1.6, 11, 8, 18], [38, 0.4, 8, 6, 14], [50, -0.6, 8, 6, 12], [56.5, -0.6, 6, 5, 10]] : [[-7, -2, 12, 8, 14], [0, -2.2, 12, 8, 16], [5, -2.6, 13, 9, 18], [10, -3.2, 14, 9, 20], [15, -3.6, 14, 10, 20], [20, -3.2, 14, 9, 20], [25, -1.8, 11, 8, 18], [30, -0.6, 10, 7, 16], [35.5, 0.2, 9, 6, 14], [41, 0.4, 8, 6, 12], [46, 0, 8, 6, 12], [50, -0.5, 8, 6, 12], [53.5, -0.6, 7, 6, 11], [56.6, -0.6, 6, 5, 10]];
    const skull = sheet(Hd.map(([t, n, a, w, l]) => { const [y, z] = knHeadAt(t, n); return [y, z, 0.64, 0.77, a, w, l]; }), far ? 6 : 10), [ny, nz] = knHeadAt(54, -0.6), nose = knSurf(f, 0, ny, nz, 0, -0.77, 0.64, 20), tip = []; put(0, ny - 0.77 * nose, nz + 0.64 * nose, tip), skull.V.push(...Array(skull.W).fill(tip[0])), skull.H++;
    // Legs, all round. [y, z, turn of the plane, limit]
    const ring = ([y, z, a, l], x) => [y, z, Math.sin(a), Math.cos(a), 1, 0.8, l, x];
    const F = far ? [[116, 58, 0, 15], [103, 50, 0, 16], [91, 43, 0, 15], [76, 43, 0, 12], [61, 44, 0, 9], [51, 44.7, 0, 8], [44, 44, 0, 7], [30, 42.6, 0, 6], [20.5, 42.6, 0, 7], [15, 44.4, 0, 7], [8, 48.4, 0, 7]] : [[118, 60, 0, 15], [109, 55, 0, 16], [101, 49, 0, 16], [94, 44.6, 0, 16], [86.5, 42.8, 0, 14], [79, 42.8, 0, 13], [71, 43.3, 0, 12], [63, 43.8, 0, 9], [56.5, 44.3, 0, 8], [52, 44.7, 0, 8], [48, 44.8, 0, 8], [44, 44, 0, 7], [39, 43, 0, 6], [31, 42.6, 0, 6], [24.5, 42.3, 0, 6], [20.6, 42.4, 0, 7], [17, 43, 0, 7], [13.4, 45, 0, 7], [10, 47.3, 0, 7], [7.6, 48.6, 0, 7]];
    const R = far ? [[121, -62, 0, 17], [106, -56, -0.2, 18], [92, -50, -0.5, 18], [79, -56.6, -0.62, 13], [68, -65.4, -0.4, 11], [60, -67.4, -0.1, 9], [52, -67, 0.1, 8], [36, -64, 0.1, 7], [22, -61.8, 0.05, 7], [16, -59.6, 0, 7], [8.4, -55, 0, 7]] : [[124, -63, 0, 17], [114, -59, -0.1, 18], [104, -54.6, -0.25, 19], [95.5, -50.6, -0.45, 19], [87.5, -51, -0.6, 16], [80.5, -55.4, -0.66, 13], [74, -60.6, -0.6, 12], [68.6, -65, -0.42, 11], [64.4, -67.4, -0.25, 10], [60, -67.6, -0.1, 9], [55.6, -67.8, 0.05, 8], [50, -66.8, 0.1, 7], [42, -65.4, 0.12, 7], [33, -63.8, 0.12, 7], [26, -62.4, 0.1, 7], [21.8, -61.6, 0.05, 7], [18, -60.8, 0, 7], [14.2, -58.4, 0, 7], [10.6, -56, 0, 7], [7.8, -54.6, 0, 7]];
    const q = far ? 7 : 11;
    return b[key] = { f, trunk, skull, fore: sheet(F.map((r) => ring(r, 12.8)), q, true), back: sheet(R.map((r) => ring(r, 12.9)), q, true), F, R };
  }

  // ----- Which bones carry the skin. One rule for every sheet, so overlapping sheets move as one. -----
  function knMountNeck(x, y, z) {
    // Along the neck, from the line between withers and breast
    const q = (y - 134) * 0.797 + (z - 46) * 0.604, m = (y - 207) * 0.128 + (z - 99) * 0.992;
    if (q > 46 && m > -8) return [knH.neck3, knH.head, knStep(-8, 5, m)];
    return q < 15 ? [knH.fore, knH.neck, knStep(-13, 15, q)] : q < 44 ? [knH.neck, knH.neck2, knStep(16, 43, q)] : [knH.neck2, knH.neck3, knStep(45, 69, q)];
  }
  function knTrunkBone(x, y, z) { return [knH.fore, knH.hind, knStep(14, -34, z)]; }
  // What lies on a leg or on the muscles that drive it goes with the leg, more and more from the spine down to the elbow;
  // the breast between the legs and the belly behind them stay with the trunk.
  var knLimbs = null;
  function knSkinBone(x, y, z, limb) {
    const q = (y - 134) * 0.797 + (z - 46) * 0.604;
    if (z > 20 && q > -13 && y > 118) return knMountNeck(x, y, z);
    // The trunk's own skin only leans towards a leg; below the elbow and the stifle the leg's skin goes over to the next bone
    let near = y > 142 ? 0 : knStep(z > 5 ? knMix(25, 13, knStep(18, 50, z)) : 13, -0.5, knLimbs(x, y, z)) * knStep(0, 13, Math.abs(x)); limb && (near = Math.max(near, knStep(108, 93, y)));
    if (z > 5) {
      const b = knLegOf(1, x), w = near * knStep(138, 97, y) * (limb ? 1 : knMix(.4, 1, knStep(12, 54, z)));
      if (limb && y < 93) return y > 70 ? [b, b + 1, knStep(93, 78, y)] : y > 32 ? [b + 1, b + 2, knStep(55, 43, y)] : [b + 2, b + 3, knStep(22, 14, y)];
      return w > 0.004 ? [knH.fore, b, w] : q > -13 && y > 100 ? knMountNeck(x, y, z) : knTrunkBone(x, y, z);
    }
    const b = knLegOf(0, x), w = near * knStep(144, 95, y) * (limb ? 1 : knMix(0.6, 1, knStep(4, -30, z)));
    if (w < 0.004) return knTrunkBone(x, y, z);
    if (!limb || y > 93) return [knH.hind, b, w];
    if (y > 72) return [b, b + 1, Math.max(knStep(-3, 15, (y - 94) * -0.696 + (z + 37) * -0.718), knStep(91, 73, y)) * knStep(93, 80, y)];
    return y > 33 ? [b + 1, b + 2, knStep(-7, 5, (61 - y) * 0.9 - (z + 67.6) * 0.45)] : [b + 2, b + 3, knStep(23, 15.5, y)];
  }

  var knLimbBone = (x, y, z) => knSkinBone(x, y, z, 1);
  // Cloth on the back gives a little with shoulder and haunch and else keeps with the trunk
  var knClothBone = (x, y, z) => { const q = knSkinBone(x, y, z); return q[1] < knH.FL ? knTrunkBone(x, y, z) : [q[0], q[1], q[2] * 0.5]; };

  // ----- Coats -----
  // hex body, low legs and muzzle (how dark), mane, dapple, pale: light belly and inside of the legs
  var knCoats = [
    { hex: 0x6e3d20, low: 0x17100d, mane: 0x15100d }, { hex: 0x4a2817, low: 0x120d0b, mane: 0x110d0b, dapple: 0.25 }, { hex: 0x8a4c25, low: 0x7a4424, mane: 0x8d5a2c }, { hex: 0x2b211c, low: 0x15100e, mane: 0x0f0c0b },
    { hex: 0x928d84, low: 0x3d3b39, mane: 0x4b4845, dapple: 1 }, { hex: 0x9d7849, low: 0x2a1d14, mane: 0x21170f, eel: 1 }, { hex: 0x7a4726, low: 0x24160f, mane: 0x1b120d }, { hex: 0xb9b2a4, low: 0x8f887c, mane: 0xa39c8d, dapple: 0.45 },
  ];
  // The horse as a pen: overrides that keep the field's own light and sink the legs of small breeds
  function knHorsePen(p, name) {
    knLimbs = knBody(name, p.far).f.limb;
    if (p.own) return p;
    const sink = knBreeds[name].sink, vert = p.plain = p.vert, normals = p.normals, own = new Map();
    p.vert = function (x, y, z, u, v, shade = 1, ao = 1, flutter = null) {
      const F = this.frame, bone = this.bone;
      if (F) { const e = F.elements, a = x, b = y, c = z; x = e[0] * a + e[4] * b + e[8] * c + e[12], y = e[1] * a + e[5] * b + e[9] * c + e[13], z = e[2] * a + e[6] * b + e[10] * c + e[14]; }
      this.frame = null, this.bone = typeof bone === "function" ? bone(x, y, z) : bone;
      const n = vert.call(this, x, sink(y), z, u, v, shade, ao, flutter);
      return this.frame = F, this.bone = bone, n;
    };
    p.normals = function () { const N = normals.call(this); for (const [v, n] of own) N[v * 3] = n[0], N[v * 3 + 1] = n[1], N[v * 3 + 2] = n[2]; return N; };
    p.own = own;
    return p;
  }
  // Lay a sheet of the body down. paint(v): colour factor list [r, g, b] for this place.
  function knLay(p, S, paint, k = 1, from = 0, to = S.H - 1) {
    p.group++;
    const base = p.P.length / 3, W = S.W, old = p.col, dye = p.dye;
    for (let i = from * W; i < (to + 1) * W; i++) {
      const v = S.V[i], x = v[0] * k; paint && (p.col = paint(x, v[1], v[2], v));
      p.own.set(p.vert(x, v[1], v[2], v[1] + Math.abs(x) * 0.5, v[2] - v[1] * 0.2, v[6]), [v[3] * k, v[4], v[5]]);
    }
    p.col = old, p.dye = dye;
    for (let j = 0; j < to - from; j++) for (let i = 0; i < W - 1; i++) { const a = base + j * W + i, b = a + 1, c = a + W, d = c + 1; k < 0 ? p.I.push(a, b, d, a, d, c) : p.I.push(a, d, b, a, c, d); }
  }
  function knHorse(p, { breed = "courser", coat = 0, blaze = 0, socks = 0, japan = 0, feather = 0, mane = 1, tail = 1, tack = 1 } = {}) {
    const c = knCoats[coat % 8], B = knBody(breed, p.far), f = B.f, main = knCol(c.hex), low = knCol(c.low), dark = [0.012, 0.009, 0.008];
    knHorsePen(p, breed);
    const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const paint = (x, y, z, n) => {
      const t = (200 - y) * 0.77 + (z - 99) * 0.64, head = z > 96 && y > 140;
      let k = head ? knStep(40, 54, t) * 0.8 : Math.max(knStep(72, 48, y) * (y < 95 ? 1 : 0), 0);
      let q = mixc(main, low, k);
      const under = knClamp(-n[4]) * (y > 74 ? 1 : 0) * (head ? 0.4 : 1); // belly and flanks are paler, the back is darker
      p.dye = head ? 0 : (c.dapple || 0) * knStep(76, 100, y) * knStep(100, 72, z) * (1 - 0.6 * knStep(150, 185, y));
      const s = 1 + 0.22 * under - 0.12 * knStep(0.6, 1, n[4]) + (z < -40 && y > 80 ? 0.05 : 0);
      return [q[0] * s, q[1] * s, q[2] * s];
    };
    p.on(knSkinBone).use("coat", main, 0);
    for (const k of xe) knLay(p, B.trunk, paint, k), knLay(p, B.skull, paint, k);
    const white = [0.47, 0.42, 0.34], cut = p.far ? [7, 7] : [12, 12];
    p.on(knLimbBone);
    for (const [S, front, R] of [[B.fore, 1, B.F], [B.back, 0, B.R]]) for (const k of xe) {
      const high = socks && (socks > 2 || !front || k > 0 && socks > 1) ? cut[front] + (k > 0 ? 0 : p.far ? 0 : 2) : 0;
      if (high) knLay(p, S, paint, k, 0, high), knLay(p, S, () => white, k, high); else knLay(p, S, paint, k);
      // Hooves
      const b = knLegOf(front, k) + 3, z = front ? 50.6 : -52.8, h = p.far ? 1 : 1;
      p.on(b).use("bone", high ? 0x7d6a52 : 0x352a24, 0), p.loft([[0, 6.5, 8.0, 5.6, z, 12.5 * k], [0.8, 6.5, 7.9, 5.6, z, 12.5 * k], [8.6, 5.0, 5.0, 4.9, z - 1.6, 12.5 * k], [9.6, 4.3, 4.3, 4.3, z - 1.8, 12.5 * k]].slice(0, p.far ? 3 : 4).map((r) => r.map((v, i) => (i && i < 4 ? v * (0.6 + 0.4 * knBreeds[breed].leg) : v))), { seg: 10, cap: "b" });
      if (feather) p.use("hair", high ? 0xb9ae9c : c.low), p.on(b, b - 1, 0.3), p.loft([[5, 6.6, 6.4, 8.4, z - 1.4, 12.5 * k], [13, 5.6, 5.4, 8.2, z - 5.4, 12.5 * k], [22, 4.0, 4.0, 5.6, z - 7.8, 12.5 * k], [28, 3.0, 3.0, 3.4, z - 7.6, 12.5 * k]], { seg: 9, fold: (th, t) => Math.sin(th * 7) * 0.5 * (1 - t) });
      p.on(knLimbBone).use("coat", main, 0);
    }
    knFace4(p, f, c, blaze, main);
    mane && knMane(p, f, c, japan ? 2 : mane, breed);
    tail && knTail(p, c, japan ? 1 : 0);
    tack && knBridle(p, f, { japan });
  }
  // Eyes, nostrils, ears, forelock, blaze
  function knFace4(p, f, c, blaze, main) {
    const side = (t, n) => { const [y, z] = knHeadAt(t, n); return [knSurf(f, 0, y, z, 1, 0, 0, 16), y, z]; };
    p.on(knH.head);
    for (const k of xe) {
      const [x, y, z] = side(14.6, 3.4);
      // A large, dark, soft eye: round, with a light in it, lids of the colour of the coat that arch over it and no frown
      p.use("lacquer", 0x1c0f09), p.at(k * (x - 0.95), y, z, 0.876, k * 0.12, 0, () => p.ball(0, 0, 0, 1.95, 1.95, 2.55, 9, 6));
      if (!p.far) {
        p.use("bone", 0xe6e2da), p.ball(k * (x + 0.72), ...knHeadAt(14.0, 4.5), 0.42, 0.42, 0.42, 5, 3);
        p.use("coat", main.map((v) => v * 0.80)), p.tube([[k * (x - 0.9), ...knHeadAt(11.2, 2.9)], [k * (x + 0.2), ...knHeadAt(12.6, 5.0)], [k * (x + 0.5), ...knHeadAt(14.6, 5.75)], [k * (x + 0.2), ...knHeadAt(16.7, 5.0)], [k * (x - 0.8), ...knHeadAt(18.4, 2.7)]], [[0.3, 0.3], [0.6, 0.55], [0.7, 0.6], [0.6, 0.55], [0.3, 0.3]], { seg: 5 });
        p.tube([[k * (x - 0.9), ...knHeadAt(11.2, 2.9)], [k * (x + 0.1), ...knHeadAt(13.4, 1.3)], [k * (x + 0.1), ...knHeadAt(16.0, 1.2)], [k * (x - 0.8), ...knHeadAt(18.4, 2.7)]], [0.3, 0.45, 0.45, 0.3], { seg: 5 });
      }
      const [nx, ny, nz] = side(55.0, 2.5);
      p.use("skin", 0x0c0807), p.at(k * (nx - 0.35), ny, nz, 0.45, k * 0.5, 0, () => p.ball(0, 0, 0, 1.0, 2.1, 1.35, 7, 5));
    }
    // Ears: rolled leaves, open to the front
    for (const k of xe) p.on(k > 0 ? knH.earL : knH.earR), p.at(k * 4.7, 205.4, 98.6, 0.34, k * 0.45, -k * 0.20, () => {
      const leaf = (r) => (s, t, o) => { const a = (s - 0.5) * 4.0 + Math.PI, w = (2.5 + 1.5 * Math.sin(Math.PI * Math.min(1, t * 1.25))) * Math.pow(1 - t, 0.55) + 0.08, l = 13.6 * t; o.x = Math.sin(a) * w * r, o.y = l, o.z = Math.cos(a) * w * 0.85 * r + 1.6 * t * t * 2, o.shade = 1 - 0.35 * knStep(0.75, 1, t); };
      p.use("coat", main), p.grid(p.far ? 4 : 8, p.far ? 2 : 5, leaf(1), { thick: p.far ? 0 : 0.35, flip: true, back: ["coat", main.map((v) => v * 0.62), 0] }); // seen from above dark ears are the brows of an angry beast
    });
    // White on the face: 1 star and strip, 2 broad blaze
    if (blaze) {
      const W = blaze > 1 ? [0.6, 3.6, 3.2, 2.7, 3.4, 4.2, 3.2] : [0.3, 2.6, 1.2, 0.9, 1.2, 2.0, 0.8], N = p.far ? 3 : 6;
      p.on(knH.head).use("coat", 0xc9c0b0, 0), p.group++;
      const b = p.P.length / 3, row = p.far ? 3 : 5;
      for (let j = 0; j <= N; j++) for (let i = 0; i < row; i++) { const t = knMix(9, 55, j / N), w = W[Math.round(j / N * 6)], x = (i / (row - 1) * 2 - 1) * w * (1 + 0.15 * Math.sin(j * 5 + i)), [y, z] = knHeadAt(t, 0), r = knSurf(f, x, y, z, 0, 0.64, 0.77, 20, p.far ? 0.5 : 0.34), q = [x, y + 0.64 * r, z + 0.77 * r]; p.own.set(p.vert(...q, x, t), knSlope(f, ...q)); }
      for (let j = 0; j < N; j++) for (let i = 0; i < row - 1; i++) { const a = b + j * row + i; p.I.push(a, a + row, a + row + 1, a, a + row + 1, a + 1); }
    }
  }
  // A lock of hair that lies on the body: from a point it falls along the skin. push: how far it stands off.
  function knLock(p, f, at, fall, len, wide, { off = 0.6, n = 4, across = null, flutter = 0.05, lift = 0, shade = 1 } = {}) {
    const P = [], q = at.slice();
    for (let j = 0; j <= n; j++) {
      const g = knSlope(f, ...q), d = f(...q), t = j / n, o = off + lift * t;
      for (let i = 0; i < 3; i++) q[i] += g[i] * (o - d);
      const v = fall(t), m = v[0] * g[0] + v[1] * g[1] + v[2] * g[2], u = [v[0] - g[0] * m, v[1] - g[1] * m, v[2] - g[2] * m], l = Math.hypot(...u) || 1;
      P.push([q.slice(), g, across || [g[1] * u[2] / l - g[2] * u[1] / l, g[2] * u[0] / l - g[0] * u[2] / l, g[0] * u[1] / l - g[1] * u[0] / l]]);
      for (let i = 0; i < 3; i++) q[i] += u[i] / l * len / n;
    }
    p.grid(2, n, (s, t, o, i, j) => {
      const [c, g, a] = P[j], w = wide * [0.95, 1, 0.98, 0.86, 0.60, 0.14][Math.round(t * 5)] * (s * 2 - 1), h = i === 1 ? 0.9 * (1 - t * 0.6) : -0.25;
      o.x = c[0] + a[0] * w + g[0] * h, o.y = c[1] + a[1] * w + g[1] * h, o.z = c[2] + a[2] * w + g[2] * h, o.u = s * wide * 2, o.v = t * len, o.flutter = flutter * t * t, o.shade = shade * (0.78 + 0.34 * t);
    }, { flip: true });
  }
  function knMane(p, f, c, kind, breed) {
    const crest = (s) => { const y = knMix(133, 197, s), z = knMix(43, 96, s), u = [0, 0.604, -0.797], r = knSurf(f, 0, y, z, 0, u[1], u[2], 46); return [0, y + u[1] * r, z + u[2] * r]; }, r = knRand(kind * 77 + breed.length);
    p.use("hair", c.mane, 0).on(knMountNeck);
    if (kind === 2) {
      // Cut short and tied in tufts, as on the horses of the East
      const n = p.far ? 7 : 15;
      p.grid(n, 2, (s, t, o) => { const q = crest(0.10 + 0.88 * s), h = (5.2 + 1.2 * Math.sin(s * 47)) * (0.5 + 0.5 * knStep(0, 0.12, s)); o.x = (t === 1 ? 0 : t ? 0.9 : 2.0) * 1, o.y = q[1] - 1.2 + h * t * 0.72, o.z = q[2] + 0.8 - h * t * 0.66, o.shade = 0.8 + 0.3 * t; }), p.grid(n, 2, (s, t, o) => { const q = crest(0.10 + 0.88 * s), h = (5.2 + 1.2 * Math.sin(s * 47)) * (0.5 + 0.5 * knStep(0, 0.12, s)); o.x = -(t === 1 ? 0 : t ? 0.9 : 2.0), o.y = q[1] - 1.2 + h * t * 0.72, o.z = q[2] + 0.8 - h * t * 0.66, o.shade = 0.8 + 0.3 * t; }, { flip: true });
      return;
    }
    // One sheet of hair from the far side of the crest down the near side of the neck, ragged below; locks lie on it
    p.grid(p.far ? 5 : 22, p.far ? 2 : 5, (s, t, o) => {
      const e = 0.09 + 0.90 * s, y = knMix(133, 197, e), z = knMix(43, 96, e), long = (0.55 + 0.45 * Math.sin(Math.PI * knClamp(e * 0.9 + 0.08))) * (0.92 + (p.far ? 0 : 0.16 * Math.sin(s * 61) + 0.10 * Math.sin(s * 23))), a = knMix(0.42, -long, t), sn = Math.sin(a), cs = Math.cos(a), g = knSurf(f, 0, y, z, sn, cs * 0.604, -cs * 0.797, 46) + (t < 0.01 ? 0.1 : 1.9) + (p.far ? 0 : 0.35 * Math.sin(s * 90 + t * 3));
      o.x = sn * g, o.y = y + cs * 0.604 * g, o.z = z - cs * 0.797 * g, o.shade = (0.82 + 0.2 * t) * (p.far ? 1 : 1 + 0.10 * Math.sin(s * 90 + t * 4)), o.flutter = 0.02 * t;
    }, { flip: true });
    const n = p.far ? 6 : 19, along = [0, 0.77, 0.64];
    for (let i = 0; i < n; i++) {
      const s = 0.12 + 0.87 * (i + 0.5) / n, q = crest(s), g = r(), len = (p.far ? 26 : 23 + 7 * g) * (0.60 + 0.40 * Math.sin(Math.PI * knClamp(s * 0.9 + 0.08)));
      knLock(p, f, [1.7, q[1], q[2]], (t) => t < 0.12 ? [-1, 0.0, 0] : [-0.25, -1, -0.14 + 0.18 * (g - 0.5)], len, p.far ? 6.6 : 4.2 + g, { off: 0.7 + (i % 3) * 0.5, n: p.far ? 3 : 5, across: along, flutter: 0.06, lift: 1.1, shade: 0.9 + 0.25 * g });
    }
    // Forelock between the ears
    p.on(knH.head);
    for (let i = 0; i < (p.far ? 1 : 3); i++) { const [y, z] = knHeadAt(0, 9); knLock(p, f, [(i - 1) * (p.far ? 0 : 1.6), y, z], () => [(i - 1) * 0.10 - 0.06, -0.77, 0.64], 15 + 3 * i % 4, p.far ? 3.4 : 1.8, { off: 0.7, n: p.far ? 2 : 4, across: [1, 0, 0], flutter: 0.02, lift: 0.5 }); }
  }
  var knTailBone = (x, y, z) => y > 128 ? [knH.hind, knH.tail, knStep(-73, -81, z)] : y > 104 ? [knH.tail, knH.tail2, knStep(126, 110, y)] : [knH.tail2, knH.brush, knStep(102, 80, y)];
  function knTail(p, c, braid) {
    p.on(knTailBone).use("hair", c.mane, 0);
    if (braid) return void (p.tube([[0, 142, -72], [0, 140, -81], [0, 130, -88.5], [0, 114, -92], [0, 99, -94], [0, 90, -94]], [[2.4, 2.4], [3.6, 3.4], [4.2, 4.0], [4.0, 3.8], [3.0, 2.8], [0.6, 0.6]], { seg: 8 }), p.use("wool", 1, 1), p.tube([[0, 122, -90.4], [0, 116, -91.6]], [[4.8, 4.6]], { seg: 8, cap: "" }));
    p.tube([[0, 143, -72], [0, 141, -80], [0, 131, -88], [0, 110, -92], [0, 86, -94], [0, 64, -94]], [[2.6, 2.6], [3.9, 3.6], [5.0, 4.4], [6.2, 4.8], [5.2, 4.0], [1.4, 1.2]], { seg: 7 });
    // Locks of different length round the core
    const r = knRand(91), n = p.far ? 3 : 9;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * knTau + 0.4, x = Math.sin(a), z = Math.cos(a), e = r(), end = p.far ? 46 + i * 5 : 38 + 26 * e, g = 0.6 + 0.4 * r();
      p.with({ flutter: 0 }, () => p.tube([[x * 1.6, 139, -82 + z * 1.4], [x * 3.6, 125, -90 + z * 3], [x * 6.2, 104, -93 + z * 4.4], [x * 7.0, 80, -94.4 + z * 4.8], [x * 5.4, knMix(end, 80, 0.35), -94.6 + z * 3.6], [x * 3.6 * g, end, -93 + z * 2]], [[1.2, 1.2], [2.6, 1.7], [3.2, 2.0], [3.0, 1.9], [2.0, 1.3], [0.15, 0.15]].map((q) => q.map((v) => v * (p.far ? 1.5 : 1))), { seg: 5, cap: "", up: [x, 0, z] }));
    }
  }
  // ----- Tack -----
  // A band that lies on the skin: pts are guides near the body, wide its breadth, off how far it stands off
  function knSkinBand(p, f, pts, wide, off = 0.5, { thick = 0.45, mid = 0, reach = 14 } = {}) {
    const L = pts.map((q) => { let [x, y, z] = q; for (let i = 0; i < 4; i++) { const d = f(x, y, z) - off; if (Math.abs(d) < 0.05 || d > reach) break; const n = knSlope(f, x, y, z); x -= n[0] * d, y -= n[1] * d, z -= n[2] * d; } return [x, y, z, knSlope(f, x, y, z)]; }), n = L.length - 1;
    p.grid(1 + mid, n, (s, t, o, i, j) => {
      const a = L[Math.max(0, j - 1)], b = L[Math.min(n, j + 1)], c = L[j], N = c[3], t0 = b[0] - a[0], t1 = b[1] - a[1], t2 = b[2] - a[2], l = Math.hypot(t0, t1, t2) || 1, w = (s - 0.5) * (typeof wide === "function" ? wide(t) : wide);
      o.x = c[0] + (N[1] * t2 - N[2] * t1) / l * w, o.y = c[1] + (N[2] * t0 - N[0] * t2) / l * w, o.z = c[2] + (N[0] * t1 - N[1] * t0) / l * w;
    }, { thick: p.far ? 0 : thick });
    return L;
  }
  function knBridle(p, f, { japan = 0, hex = null } = {}) {
    const c = hex ?? (japan ? 0.8 : knPot.dark), dye = japan && hex == null ? 1 : 0, n = p.far ? 6 : 14, ring = (t, n0, arc = Math.PI, off = 0.5) => { const [y, z] = knHeadAt(t, n0); return Array.from({ length: n + 1 }, (_, i) => { const a = (i / n * 2 - 1) * arc, x = Math.sin(a), q = Math.cos(a), r = knSurf(f, 0, y, z, x, q * 0.64, q * 0.77, 26, off); return [x * r, y + q * 0.64 * r, z + q * 0.77 * r]; }); };
    p.on(knH.head).use(japan ? "wool" : "leather", c, dye);
    knSkinBand(p, f, ring(36, 0.4), 2.2), knSkinBand(p, f, ring(7, -2.4, 1.75), 2.0);
    for (const k of xe) {
      const side = (t, m) => { const [y, z] = knHeadAt(t, m); return [k * knSurf(f, 0, y, z, 1, 0, 0, 16, 0.5), y, z]; }, bit = side(48, -3.4);
      knSkinBand(p, f, [side(4, 0), side(12, -1.4), side(20, -2.6), side(28, -2.8), side(36, -2.8), bit], 1.7);
      p.use("steel", japan ? knPot.black : knPot.iron), p.at(bit[0] + k * 0.5, bit[1], bit[2], 0, Math.PI / 2, 0, () => p.tube(Array.from({ length: p.far ? 5 : 9 }, (_, i, q) => { const a = i / (p.far ? 4 : 8) * knTau; return [Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0]; }), 0.42, { seg: 4, cap: "" }));
      p.use(japan ? "wool" : "leather", c, dye);
    }
    knHorseless(p, () => knReinParts(p));
  }
  // Without the shortening of the legs
  function knHorseless(p, fn) { const v = p.vert; p.vert = p.plain || v, fn(), p.vert = v; }
  // Points on the back: a the angle from the spine to the left, off the height above the skin. Below the widest place cloth falls straight.
  function knOver(f, z, a, off, o, y0 = 120, drop = 30) {
    const s = Math.sign(a), q = Math.abs(a), e = Math.min(q, 1.62), r = knSurf(f, 0, y0, z, Math.sin(e), Math.cos(e), 0, 80, off);
    o.x = s * Math.sin(e) * r, o.y = y0 + Math.cos(e) * r, o.z = z; if (q > e) o.y -= (q - e) * drop, o.x += s * (q - e) * drop * 0.08; return o;
  }
  // kind 0: riding saddle, 1: war saddle with high steel-shod bows, 2: eastern saddle, 3: Japanese kura
  function knSaddle(p, { breed = "courser", kind = 0, hex = knPot.leather, cloth = 1, long = 0, realm = 0, trim = 1, fur = 0, crupper = 1, over = 0 } = {}) {
    knHorsePen(p, breed);
    const F = knBreeds[breed], skin = knBody(breed, p.far).f, f = skin.trunk, dark = knPot.dark, strap = kind === 3 ? "wool" : "leather", W = 0.4 + 0.6 * F.wide, top = 150, war = kind === 1, lie = over ? 2.4 : 0;
    if (cloth) {
      const L = long ? 2.75 : 1.95, z0 = long ? -40 : -36, z1 = 23, rim = (s, t) => knClamp(Math.min(s, 1 - s) * 2 * L / 0.16);
      p.on(knClothBone).use(fur ? "fur" : kind === 2 ? "damask" : "wool", fur || 1, fur ? 0 : 1), p.grid(p.seg(18, 9), p.far ? 2 : 6, (s, t, o) => { knOver(skin, knMix(z0, z1, t), knMix(-L, L, s), 0.9 + 0.3 * Math.sin(s * 34), o), o.flutter = long ? 0.03 * Math.abs(s * 2 - 1) ** 3 : 0; }, { thick: p.far ? 0 : 0.8 });
      if (trim && !fur && !p.far) {
        // A border woven in the realm's pattern along the lower and the hind edge
        p.use("arms", 1, 1);
        const N = p.seg(18, 9), rib = (s) => { const x = s * N, i = Math.min(N - 1, Math.floor(x)), g = x - i; return [i / N, (i + 1) / N, g]; }, lay = (s, t, o) => { const [a, b, g] = rib(s), A = knOver(skin, knMix(z0, z1, t), knMix(-L, L, a), 2.2 + 0.3 * Math.sin(a * 34), {}), C = knOver(skin, knMix(z0, z1, t), knMix(-L, L, b), 2.2 + 0.3 * Math.sin(b * 34), {}); o.x = knMix(A.x, C.x, g), o.y = knMix(A.y, C.y, g), o.z = A.z, o.flutter = long ? 0.03 * knMix(Math.abs(a * 2 - 1) ** 3, Math.abs(b * 2 - 1) ** 3, g) : 0; }, V = (o, q, t) => (o.u = (3 + 0.03 + 0.94 * ((q * 1.99) % 1)) / 4, o.v = (realm + 0.42 + 0.16 * t) / 8), w = 0.042;
        for (const e of [0, 1]) p.grid(6, 1, (s, t, o) => { lay(e ? 1 - w * (1 - t) : w * (1 - t), e ? 1 - s : s, o), V(o, s, t); }, { flip: true });
        for (const [a, b] of [[0, 0.36], [0.64, 1]]) p.grid(7, 1, (s, t, o) => { lay(knMix(a, b, s), t * 0.085, o), V(o, s, t); }, { flip: true });
      }
    }
    // The seat: a hollow between the bows, narrow where the thighs close
    p.on(knH.fore, knH.hind, 0.5).use(kind === 3 ? "lacquer" : "leather", hex);
    const wide = (t) => W * (11.2 + 5.8 * (1 - t) ** 1.5 - 2.4 * Math.sin(Math.PI * t)), Z = (t) => knMix(-27, 17.5, t), hollow = (t) => top - 2.2 + 7 * Math.pow(Math.abs(t * 2 - 0.86), 3.2) * (war ? 1 : 0.8);
    p.grid(p.seg(12, 6), p.far ? 4 : 8, (s, t, o) => { const u = s * 2 - 1, q = Math.abs(u), w = wide(t); o.x = u * w, o.z = Z(t); const r = knSurf(f, 0, 118, o.z, u * w / 34, 1, 0, 60, 1.8 + lie); o.y = Math.max(118 + r, hollow(t) - q ** 3 * 9 - q * 0.6); }, { thick: p.far ? 0 : 1.6, flip: true });
    // Flaps under the knee
    for (const k of xe) p.grid(p.far ? 2 : 5, p.far ? 2 : 5, (s, t, o) => { const a = k * (0.40 + t * (kind === 3 ? 0.92 : 1.12)), z = 2 + 3 * t + (k > 0 ? 1 - 2 * s : 2 * s - 1) * 15 * Math.sqrt(1 - 0.55 * t ** 4); knOver(f, z, a, 1.9 + lie * 0.7 + 0.5 * Math.sin(Math.PI * s), o); }, { thick: p.far ? 0 : 0.6, flip: true });
    // Bows before and behind the rider
    const H = [[9, 9], [20, 21], [14, 9], [13, 12]][kind], bow = (z, w, h, dir, bend) => p.grid(p.seg(14, 7), p.far ? 1 : 3, (s, t, o) => { const a = (s * 2 - 1) * 1.45, c = Math.cos(a), e = Math.pow(c, war ? 0.42 : 0.55); o.x = Math.sin(a) * w * (1 - 0.06 * t), o.z = z + dir * (c * bend + t * 2.6 * c); const r = knSurf(f, 0, 118, z, o.x / 32, 1, 0, 60, 1.4 + lie * 0.6); o.y = Math.min(118 + r, top + 1 + lie * 0.4) + (t * h + 0.5) * e; }, { thick: war ? 2.0 : 1.6, flip: dir < 0 });
    bow(15.5, 14 * W, H[0], 1, 3), bow(-24.5, 17.5 * W, H[1], -1, 4.5);
    if (war && !p.far) p.use("brass", knPot.brass), [[18.5, 13 * W, H[0], 1, 3], [-24.5, 16.4 * W, H[1], -1, 4.5]].forEach(([z, w, h, dir, bend]) => p.tube(Array.from({ length: 11 }, (_, i) => { const a = (i / 5 - 1) * 1.40, c = Math.cos(a); return [Math.sin(a) * w, top + 0.5 + (h + 0.6) * Math.pow(c, 0.42), z + dir * (c * bend + 2.6 * c + (dir > 0 ? -2.0 : 1.0))]; }), 0.75, { seg: 5 }));
    else if (kind === 2 || kind === 3) p.use(kind === 3 ? "gild" : "brass", knPot.gold), p.ball(0, top + H[0] + 0.8, 21, 2, 1.8, 2, 7, 5);
    // Girth, breast strap, crupper
    const n = p.far ? 9 : 19, girth = (z) => Array.from({ length: n }, (_, i) => { const a = knMix(-1.2, -2 * Math.PI + 1.2, i / (n - 1)); return [Math.sin(a) * 27, 113 + Math.cos(a) * 34, z + 2 * Math.cos(a)]; });
    p.on(knH.fore).use(strap, kind === 3 ? 0.8 : dark, kind === 3 ? 1 : 0), over || knSkinBand(p, f, girth(10), 5.5, 0.7);
    p.on(knSkinBone), over || knSkinBand(p, skin, Array.from({ length: n }, (_, i) => { const a = (i / (n - 1) * 2 - 1) * 2.25, q = Math.abs(a); return [Math.sin(a) * 26, 116 + 24 * Math.pow(q / 2.25, 2.2), 44 + Math.cos(a) * 36]; }), 3.0, 1.7);
    if (crupper && !over) knSkinBand(p, f, Array.from({ length: p.far ? 4 : 8 }, (_, i) => [0.1, 152, knMix(-29, -72, i / (p.far ? 3 : 7))]), 2.4, 0.6);
    // Stirrup leathers and irons. The irons go with the rider's feet until he is thrown.
    for (const k of xe) {
      const b = k > 0 ? knH.stirL : knH.stirR, J = knJoint[k > 0 ? knB.footL : knB.footR], o = knOver(f, 3, k * 0.95, 2.2, {});
      p.on((x, y) => y > 60 ? [knH.fore, knH.hind, 0.5] : [b, b, 0]).use("leather", dark), knHorseless(p, () => p.tube([[o.x, F.sink(o.y), 3], [J[0] + k * 0.5, 14, 6]], [[0.45, 1.4]], { seg: 4, cap: "", up: [1, 0, 0] }));
      p.on(b).use("steel", kind === 3 ? knPot.black : knPot.iron), knHorseless(p, () => kind === 3 ? p.tube([[J[0], -1.4, -7], [J[0], -1.6, 9], [J[0], 3, 20], [J[0], 12, 17]], [[5.2, 0.7], [5.8, 0.7], [4.8, 0.7], [1.4, 0.6]], { seg: 6, up: [0, 1, 0] }) : p.tube([[-5.8, -1, 0], [-6.6, 6, 0], [-3.6, 12.6, 0], [0, 15, 0], [3.6, 12.6, 0], [6.6, 6, 0], [5.8, -1, 0], [-5.8, -1, 0]].map(([x, y]) => [J[0] + x, y, 6]), [[0.7, 1.7]], { seg: 4, cap: "" }));
    }
  }
  // ----- The caparison -----
  // Two halves hang from the back: columns run round the horse from the middle of the breast to the tail. Down to the
  // widest place the cloth lies on the horse, below it falls straight, clear of the legs. There the cloth bones carry it.
  var knHem = 118;
  function knColumn(f, c, k, { off = 4.5, hem = 44, front = 1, up = 5, down = 6, flare = 4 } = {}) {
    // c: 0..1 round the breast, 1..2 along the flank, 2..3 round the quarters
    const round1 = c < 1, back = c > 2, z = round1 ? 45 : back ? -52 : knMix(45, -52, c - 1), th = round1 ? c * Math.PI / 2 : back ? Math.PI / 2 * (c - 1) : Math.PI / 2, dx = Math.sin(th), dz = Math.cos(th), seat = Math.exp(-(((z - 0) / 24) ** 4)), O = off * (1 - 0.62 * seat);
    let wide = 0; for (const y of [118, 111, 104, 97, 91]) { const r = knSurf(f, 0, y, z, dx, 0, dz, 46); r > wide && (wide = r); }
    wide += O;
    const a0 = round1 ? knMix(1.18, 0.52, knStep(0, 1, c)) : back ? 0 : 0.52 * knStep(28, 45, z), L = [];
    let far = 0;
    for (let i = 0; i <= up; i++) {
      const t = i / up, a = knMix(a0, Math.PI / 2, t), sn = Math.sin(a), r = knSurf(f, 0, 118, z, sn * dx, Math.cos(a), sn * dz, 60) + knMix(1.3, O, knStep(0.1, 0.8, t) * (1 - seat));
      let h = r * sn; h = far = Math.max(far, knMix(h, Math.max(h, wide), knStep(0.35, 1, t))), L.push([h, i === up ? knHem : 118 + r * Math.cos(a)]);
    }
    const low = hem + 7 * Math.exp(-(((z - 4) / 26) ** 2)) * (round1 || back ? 0 : 1);
    for (let i = 1; i <= down; i++) { const t = i / down; L.push([wide + flare * (1 - seat) * t + 0.01, knMix(knHem, low, t), t]); }
    // From the profile to the horse. e pushes the cloth out: folds
    const s = c * 40, fold = (1 - 0.8 * seat) * (2.0 * Math.sin(s * 0.62 + k) + 1.1 * Math.sin(s * 1.13 + 2.2 * k));
    return L.map(([h, y, t = 0]) => { const e = h + fold * t ** 1.4; return [k * dx * e, y, z + dz * e, t, fold]; });
  }
  function knTrapper(p, { breed = "destrier", realm = 0, front = 1, hem = 44, mat = "wool", neck = 1, hex = 1 } = {}) {
    knHorsePen(p, breed);
    const f = knBody(breed, p.far).f, up = p.far ? 3 : 5, down = p.far ? 3 : 6, C = [];
    // Where the columns stand: closer round breast and quarters
    const n1 = p.far ? 3 : 8, n2 = p.far ? 5 : 12, n3 = p.far ? 3 : 8, from = front ? -0.06 : 1.74;
    for (let i = 0; i <= n1 + n2 + n3; i++) { const c = i < n1 ? i / n1 : i <= n1 + n2 ? 1 + (i - n1) / n2 : 2 + (i - n1 - n2) / n3; c === 0 ? C.push(from) : c > from && C.push(c); } front || C.unshift(from);
    C[C.length - 1] = 3.05;
    for (const k of xe) {
      const cols = C.map((c) => knColumn(f, c, k, { hem, up, down })), rows = up + down, run = [0];
      for (let i = 1; i < cols.length; i++) { const a = cols[i][up + 1], b = cols[i - 1][up + 1]; run.push(run[i - 1] + Math.hypot(a[0] - b[0], a[2] - b[2])); }
      const all = run[run.length - 1], n = cols.length - 1, tall = cols.map((q) => { const l = [0]; for (let j = rows; j > 0; j--) l.push(l[l.length - 1] + Math.hypot(q[j][0] - q[j - 1][0], q[j][1] - q[j - 1][1], q[j][2] - q[j - 1][2])); return l.reverse(); });
      // The picture is 212 wide. Its rows of badges are cut in the middle of a badge or between two, at the breast and at the tail
      const wide = 212, scale = front ? 202 / all : 1, off = front ? 4.9 : 206.9 - all;
      p.on((x, y, z) => { const q = front ? knClamp((36 - z) / 84) : 1; return y > knHem - 1 ? [knH.fore, knH.hind, q] : [k > 0 ? knH.clothFL : knH.clothFR, k > 0 ? knH.clothHL : knH.clothHR, q]; }).use("arms", hex, 1);
      p.hang(3, () => p.grid(n, rows + (p.far ? 0 : 1), (s, t, o, i, j) => {
        const q = cols[i][Math.min(j, rows)], h = tall[i][Math.min(j, rows)], d = q[3];
        o.x = q[0], o.y = q[1], o.z = q[2], o.shade = 1 + knClamp(q[4] * 0.05 * d, -0.14, 0.10), o.flutter = 0.10 * d * d;
        // The hem is turned in: it shows how thick the cloth is
        if (j > rows) { const c = C[i], th = c < 1 ? c * Math.PI / 2 : c > 2 ? (c - 1) * Math.PI / 2 : Math.PI / 2, e = 2.0; o.y += 0.8, o.x -= k * Math.sin(th) * e, o.z -= Math.cos(th) * e, o.shade = 0.6; }
        o.u = (7 + knClamp((run[i] * scale + off) / wide, 0.004, 0.996)) / 4, o.v = (realm + (j > rows ? 0.9 : knClamp(0.988 - h / 137, 0.01, 0.988))) / 8;
      }, { flip: k > 0 }));
    }
    if (neck) {
      // Hood of the neck, from behind the ears to over the shoulders
      const R = [[155, 24, 104, 82, 9.0], [160, 33, 116, 82, 9.6], [165, 42, 126, 82, 8.0], [172.5, 50, 136, 84.5, 4.8], [181, 59, 147, 88, 3.5], [190, 68, 157, 91.5, 3.2], [199, 78, 166, 96, 3.0], [205, 87, 173, 100, 2.7], [207.4, 93, 179, 102.5, 2.0]].filter((_, i) => !p.far || i % 2 === 0), nc = p.seg(20, 10), n = R.length - 1;
      const at = (s, j, o, more = 0) => {
        const [a, b, c, d, off] = R[j], h = Math.hypot(a - c, b - d) / 2, uy = (a - c) / 2 / h, uz = (b - d) / 2 / h, w = (s * 2 - 1) * Math.PI, cs = Math.cos(w), sn = Math.sin(w), hang = knStep(-0.2, -1, cs) * (1 - j / n) * (3 + 2 * Math.sin(j * 2.4));
        const oy = (a + c) / 2, oz = (b + d) / 2, l = Math.hypot(cs * h, sn * h * 0.62), r = knSurf(f, 0, oy, oz, sn * 0.62 * h / l, uy * cs * h / l, uz * cs * h / l, 52) + off + hang + more + 5.2 * knStep(0.8, -0.2, cs) * knStep(5 / 8, 1 / 8, j / n) + 1.2 * Math.max(0, cs) ** 4 + (0.9 * Math.sin(s * 44 + j) * (1 - j / n) + 0.5) * (Math.abs(sn));
        o.x = sn * 0.62 * h / l * r, o.y = oy + uy * cs * h / l * r, o.z = oz + uz * cs * h / l * r;
      };
      const rim = (x, y, z) => z > 40 && y < knHem ? [knH.clothFR, knH.clothFL, knStep(-9, 9, x)] : knMountNeck(x, y - 16 * knStep(50, 74, z) * knStep(152, 124, y), z); // its lower rim moves with the cloth it lies on
      p.on(rim).use(mat, hex, 1), p.hang(2, () => p.grid(nc, n, (s, t, o, i, j) => { at(s, j, o), o.shade = 0.94 + 0.10 * Math.sin(s * 44 + j) * (1 - t); }, { flip: true }));
      // Its edge: a woven border turned in below
      if (!p.far) p.use("arms", hex, 1), p.grid(nc, 1, (s, t, o) => { const a = {}, b = {}; at(s, 0, a, 0.7), at(s, 1, b, 0.7); const e = t * 0.62 - 0.06; o.x = knMix(a.x, b.x, e), o.y = knMix(a.y, b.y, e), o.z = knMix(a.z, b.z, e), o.u = (3 + 0.03 + 0.94 * ((s * 4.99) % 1)) / 4, o.v = (realm + 0.58 - 0.16 * t) / 8; }, { flip: true }), p.use("arms", hex, 1), p.grid(nc, 1, (s, t, o) => { at(s, 0, o, t ? -1.2 : 0.7), o.u = 3.05 / 4, o.v = (realm + 0.1) / 8, o.shade = 0.6; });
    }
  }
  // ----- Armour of the horse -----
  function knBard(p, { breed = "destrier", hex = knPot.steel, trim = knPot.brass, face = 1, neck = 1, chest = 1, horn = 0, plume = 0, japan = 0, over = 0 } = {}) {
    knHorsePen(p, breed);
    const f = knBody(breed, p.far).f, steel = japan ? "kozane" : "steel";
    if (face) {
      // A champron on the skin of the head: ridged, cut out round the eyes, wider over the nostrils
      const E = [[-3, 1.25], [4, 1.45], [9, 1.30], [13, 0.86], [17, 0.90], [22, 1.36], [32, 1.34], [42, 1.16], [51, 1.02]], edge = (t) => { let i = 0; while (i < E.length - 2 && E[i + 1][0] < t) i++; return knMix(E[i][1], E[i + 1][1], knClamp((t - E[i][0]) / (E[i + 1][0] - E[i][0]))); };
      const at = (t, a, off) => { const [y, z] = knHeadAt(t, -1), x = Math.sin(a), c = Math.cos(a), ridge = 1.5 * Math.exp(-((a / 0.20) ** 2)) * knStep(4, 14, t), r = knSurf(f, 0, y, z, x, c * 0.64, c * 0.77, 24) + 1.15 + off + ridge; return [x * r, y + c * 0.64 * r, z + c * 0.77 * r]; };
      p.on(knH.head).use(steel, hex, japan), p.grid(p.seg(14, 8), p.far ? 5 : 11, (s, t, o) => { const q = knMix(-3, 51, t), [x, y, z] = at(q, (s * 2 - 1) * edge(q), 0); o.x = x, o.y = y, o.z = z; }, { thick: p.far ? 0 : 0.7, flip: true });
      if (!p.far) {
        p.use("brass", trim);
        for (const k of xe) p.tube(Array.from({ length: 13 }, (_, i) => { const t = knMix(-3, 51, i / 12); return at(t, k * edge(t), 0.15); }), 0.55, { seg: 5 });
        p.tube(Array.from({ length: 7 }, (_, i) => at(51, (i / 3 - 1) * edge(51), 0.15)), 0.55, { seg: 5 });
        // Holes for the breath and a boss on the brow
        p.use("coat", 0x0c0807); for (const k of xe) for (let i = 0; i < 3; i++) { const q = at(36 + i * 3.4, k * (0.72 + i * 0.05), -0.05); p.ball(...q, 0.75, 0.75, 0.75, 5, 4); }
      }
      const q = at(8, 0, -0.4); p.use(japan ? "gild" : "brass", trim), p.at(...q, 0.69, 0, 0, () => p.ball(0, 0, 0, 3.3, 3.3, 1.5, 9, 4));
      if (horn) p.use("steel", hex), p.tube([at(8, 0, 0), at(8, 0, 12)], [1.6, 0.2], { seg: 6 });
    }
    if (neck) {
      const crest = p.far ? 3 : 7;
      p.on(knMountNeck).use(steel, hex, japan);
      for (let i = 0; i < crest; i++) p.grid(p.seg(10, 6), 1, (s, t, o) => { const q = (i + (t ? 1.2 : 0)) / crest, y = knMix(140, 193, q), z = knMix(49, 90, q), a = (s * 2 - 1) * 1.95, sn = Math.sin(a), c = Math.cos(a), r = knSurf(f, 0, y, z, sn, c * 0.604, -c * 0.797, 40) + over + (t ? 1.4 : 2.4); o.x = sn * r, o.y = y + c * 0.604 * r, o.z = z - c * 0.797 * r; }, { thick: p.far ? 0 : 0.6, flip: false });
    }
    if (chest) {
      // Breast plate: it hangs from the withers and gives way to the forelegs
      const at = (a, t, off) => { const y = knMix(97, 137, t) + 5 * Math.abs(Math.sin(a)) * (1 - t), r = knSurf(f, 0, y, 45, Math.sin(a), 0, Math.cos(a), 46) + knMix(5.4, 3.4, t) + 2.8 * Math.sin(a) ** 4 + 2.6 * Math.exp(-(((Math.abs(a) - 0.62) / 0.34) ** 2)) + off + 1.4 * Math.exp(-((a / 0.10) ** 2)); return [Math.sin(a) * r, y, 45 + Math.cos(a) * r]; }, bone = (x, y) => [knH.fore, x > 0 ? knH.clothFL : knH.clothFR, knStep(112, 98, y)];
      p.on(bone).use(steel, hex, japan), p.grid(p.seg(16, 8), p.far ? 2 : 5, (s, t, o) => { [o.x, o.y, o.z] = at((s * 2 - 1) * 1.65, t, 0); }, { thick: p.far ? 0 : 0.8 });
      if (!p.far) p.use(japan ? "gild" : "brass", trim), p.tube(Array.from({ length: 17 }, (_, i) => at((i / 8 - 1) * 1.65, 0, 0.3)), 0.6, { seg: 5 }), p.tube(Array.from({ length: 17 }, (_, i) => at((i / 8 - 1) * 1.65, 1, 0.3)), 0.5, { seg: 5 });
      const q = at(0, 0.5, -1); p.on(knH.fore).use(japan ? "gild" : "brass", trim), p.ball(...q, 4.4, 4.4, 1.9, 10, 4);
    }
    plume && p.with({ flutter: 0.05 }, () => { p.on(knH.head).use("plume", 1, 1); const [y, z] = knHeadAt(-2, 9); for (let i = 0; i < 5; i++) p.tube([[(i - 2) * 0.6, y, z], [(i - 2) * 1.8, y + 15, z - 2 - i % 2 * 3], [(i - 2) * 3.4, y + 15, z - 14 - i % 2 * 3], [(i - 2) * 4.2, y + 4, z - 22]], [[1, 1], [2.6, 2], [2.4, 1.8], [0.5, 0.4]], { seg: 5, cap: "" }); });
  }
  // Straps with tassels over breast and quarters
  function knTassels(p, { breed = "steppe", hex = 1, dye = 1, front = 1, rear = 1 } = {}) {
    knHorsePen(p, breed);
    const f = knBody(breed, p.far).f, strap = (z0, dir, y, dip) => {
      const at = (a, off = 1.0) => {
        // Round breast or quarters, then straight back along the side to the saddle
        const past = Math.max(0, Math.abs(a) - Math.PI / 2), b = knClamp(a, -Math.PI / 2, Math.PI / 2), h = y - dip * Math.cos(b) + past * (dir > 0 ? 20 : 8), z = z0 - dir * past * 42, dx = Math.sin(b), dz = Math.cos(b) * dir, r = knSurf(f, 0, h, z, dx, 0, dz, 50) + off; return [dx * r, h, z + dz * r];
      }, n = p.far ? 8 : 18;
      p.on(knSkinBone).use("wool", hex, dye), p.tube(Array.from({ length: n + 1 }, (_, i) => at((i / n * 2 - 1) * (dir > 0 ? 2.15 : 1.9), 1.3)), [[0.8, 1.7]], { seg: 4, up: [0, 1, 0], cap: "" });
      for (const a of p.far ? [-1.3, -0.6, 0.6, 1.3] : [-1.6, -1.15, -0.7, -0.28, 0.28, 0.7, 1.15, 1.6]) {
        const [x, h, z] = at(a, dir > 0 ? 3.0 + 1.4 * Math.min(1, Math.abs(a)) : 3.4), b = knSkinBone(x, h - 6, z);
        p.on(b[0], b[1], b[1] >= knH.FL ? Math.min(1, b[2] * 1.5) : b[2]).use("plume", hex, dye), p.with({ flutter: 0.05 }, () => p.loft([[h - 11, 3.0, 3.0, 3.0, z, x], [h - 5, 2.6, 2.6, 2.6, z, x], [h, 1.1, 1.1, 1.1, z, x]], { seg: 6, fold: (th) => Math.sin(th * 6) * 0.4 }));
      }
    };
    front && strap(45, 1, 126, 8), rear && strap(-50, -1, 124, 0);
  }
  // ----- Camel -----
  knBeast.camel = {
    key: "camel", pace: 1, seat: [0, 200, -10], foot: [30, 150, 34], toe: [[12, 0, 56], [12, 0, -46]], rein: [[4.6, 199, 130], [10.4, 196, 97], [9, 190, 22], knH.neck3, 9],
    joint: knMirror([[0, 146, 20], [0, 150, -30], [0, 146, 48], [0, 141, 74], [0, 170, 95], [0, 205, 104], [5, 214, 101], [-5, 214, 101], [0, 152, -74], [0, 134, -81], [0, 116, -84], [13, 142, 50], [13, 114, 38], [12, 64, 45], [12, 16, 43], 0, 0, 0, 0, [13, 150, -54], [13.6, 113, -42], [12, 72, -66], [12, 16, -58.6]]),
  };
  // The body of a beast: lazily grown sheets. trunk and head are rings, legs go all round.
  function knGrow(s, far, draw, plan) {
    const key = far ? "far" : "near";
    if (s[key]) return s[key];
    const f = s.f ??= knField(draw), { put, sheet } = knSheets(f), q = plan(far), thin = (R) => far ? R.filter((_, i) => i % 2 === 0 || i === R.length - 1) : R;
    const band = (R, cols, closeA, closeB, g) => { const S = sheet(thin(R).map(([a, b, c, d, w]) => { const h = Math.hypot(a - c, b - d) / 2; return [(a + c) / 2, (b + d) / 2, (a - c) / 2 / h, (b - d) / 2 / h, h, w, 90]; }), cols, false, g); const cap = (c, end) => { const [y, z, uy, uz] = c, l = [], r = knSurf(f, 0, y, z, 0, uy, uz, 60); put(0, y + uy * r, z + uz * r, l); const v = Array(S.W).fill(l[0]); end ? S.V.push(...v) : S.V.unshift(...v), S.H++; }; closeA && cap(closeA, 0), closeB && cap(closeB, 1); return S; };
    const legs = (R) => sheet(thin(R).map(([y, z, a, l, x]) => [y, z, Math.sin(a), Math.cos(a), 1, 0.85, l, x]), q.round, true);
    return s[key] = { f, trunk: band(q.trunk, q.cols, q.rump, 0, f.trunk), skull: band(q.head, q.cols, 0, q.nose), fore: legs(q.fore), back: legs(q.back) };
  }
  function knCamelBone(x, y, z, limb) {
    const s = Math.abs(x);
    if (y > 150 && z > 74 || z > 84) return y > 186 ? [knH.neck3, knH.head, knStep(196, 212, y - (z - 104) * 0.35 + (z > 112 ? 40 : 0))] : [knH.neck2, knH.neck3, knStep(152, 184, y + (92 - z) * 0.3)];
    if (z > 58) return [knH.neck, knH.neck2, knStep(62, 84, z)];
    if (z > 5) {
      const b = knLegOf(1, x);
      if (limb && y < 122) return y > 90 ? [b, b + 1, knStep(122, 104, y)] : y > 42 ? [b + 1, b + 2, knStep(70, 58, y)] : [b + 2, b + 3, knStep(21, 13, y)];
      const w = Math.max(knStep(158, 122, y) * knStep(8, 28, z) * knStep(3, 12, s) * (limb ? 1 : knStep(100, 122, y)), limb ? knStep(142, 122, y) : 0);
      return w > 0.004 ? [knH.fore, b, w] : [knH.fore, knH.neck, knStep(34, 60, z)];
    }
    const b = knLegOf(0, x), side = limb ? 1 : knStep(1, 10, s), w = Math.max(knStep(164, 124, y) * knStep(-14, -40, z) * side, limb ? knStep(128, 106, y) : 0);
    if (!limb || y > 106) return w < 0.004 ? knTrunkBone(x, y, z) : [knH.hind, b, w];
    if (y > 90) return [b, b + 1, knStep(106, 92, y)];
    return y > 42 ? [b + 1, b + 2, knStep(-7, 5, (72 - y) * 0.9 - (z + 66) * 0.45)] : [b + 2, b + 3, knStep(21, 13, y)];
  }
  function knCamelBody(far) {
    return knGrow(knBeast.camel, far, (egg, bar, limbs) => {
      egg(21, 31, 36, 0, 139, 22, 0.05, 10), egg(22, 28, 36, 0, 141, -12, 0.08, 12), egg(16.5, 20, 26, 0, 149, -47, -0.15, 10), egg(11, 25, 25, 0, 163, -12, 0, 10), egg(7, 6, 8, 0, 108, 27, 0, 6);
      bar(0.62, 20, 0, 147, 42, 13.6, 0, 137, 68, 10), bar(0.66, 13.6, 0, 137, 68, 10.8, 0, 148, 87, 7), bar(0.72, 10.8, 0, 148, 87, 8.8, 0, 176, 98, 6), bar(0.76, 8.8, 0, 176, 98, 7.6, 0, 204, 104, 5);
      egg(6.8, 7.2, 11, 0, 210, 111, 0.10, 5), bar(0.85, 6.2, 0, 208, 117, 4.4, 0, 201, 134, 4), egg(4.6, 4.0, 5.2, 0, 199.5, 138, 0.2, 3), egg(3.0, 2.0, 3.6, 0, 196.4, 134, 0, 2.5), egg(2.6, 2.0, 4.4, 4.8, 213.6, 113.5, 0, 2.5);
      limbs(0), bar(0.6, 11, 11, 153, 32, 12, 14, 130, 48, 7), egg(13, 20, 21, 9.6, 142, -54, 0, 8), bar(0.6, 17, 12, 139, -60, 12, 14.4, 112, -48, 7);
      limbs(1);
      bar(0.78, 10, 12.8, 118, 43, 5.4, 12, 68, 45, 6), egg(5.4, 6.4, 6.2, 12, 63, 46.4, 0, 2.5), bar(0.85, 3.8, 12, 58, 45, 3.3, 12, 22, 43.4, 3), egg(4.4, 4.8, 5.2, 12, 17, 43, 0, 2.5), bar(1, 3.9, 12, 14, 44, 5, 12, 4, 47, 2.5);
      bar(0.64, 13, 14, 118, -44, 5.8, 12.4, 76, -64, 7), egg(4.8, 7.5, 6.4, 12, 71, -66, 0, 3.5), egg(2.8, 3.4, 3.2, 12, 77, -72, 0, 2.5), bar(0.85, 3.9, 12, 66, -66, 3.4, 12, 22, -59, 3), egg(4.4, 4.8, 5.2, 12, 16.6, -58.6, 0, 2.5), bar(1, 3.9, 12, 13, -58, 5, 12, 4, -55, 2.5);
    }, (far) => ({
      cols: far ? 7 : 12, round: far ? 7 : 10, rump: [148, -66, 0.1, -1], nose: [199.6, 134, -0.26, 0.966],
      trunk: [[164, -72, 128, -72, 18], [169, -62, 119, -62, 23], [171, -48, 113, -48, 25], [174, -36, 112, -33, 26], [184, -26, 111.6, -20, 27], [188, -13, 109, -8, 27], [184, 0, 107, 6, 27], [172, 13, 106, 20, 26], [168, 26, 106, 33, 25], [166, 38, 109, 45, 22], [161, 49, 115, 56, 18], [153, 60, 121, 65, 15], [150, 69, 125, 75, 13], [152.6, 77, 130, 87, 12], [160, 82, 141, 97, 11], [172, 86, 155, 103, 10], [186, 91, 172, 108, 9], [200, 95, 188, 112, 8.4], [209, 100, 196, 113, 8]],
      head: [[219, 98, 199, 104, 9], [220, 104, 200, 109, 10], [221, 110, 199, 115, 10], [219, 116, 197, 120, 9], [216, 122, 195, 126, 8], [212, 128, 193, 131, 8], [208, 133, 192, 136, 7], [205, 137.6, 193, 140, 6]],
      fore: [[142, 48, 0, 15, 12.8], [132, 47, 0, 16, 12.8], [122, 44, 0, 16, 12.8], [112, 43, 0, 14, 12.6], [100, 43.4, 0, 12, 12.4], [88, 44, 0, 10, 12.2], [77, 44.6, 0, 9, 12], [70, 45.4, 0, 8, 12], [63, 46, 0, 8, 12], [57, 45.4, 0, 8, 12], [49, 44.6, 0, 7, 12], [37, 44, 0, 7, 12], [25, 43.4, 0, 7, 12], [19, 43.2, 0, 7, 12], [13, 44, 0, 7, 12], [6, 46.6, 0, 8, 12]],
      back: [[148, -55, 0, 9, 11], [135, -56, -0.1, 18, 13], [124, -52, -0.25, 19, 13.4], [113, -49, -0.45, 18, 13.6], [102, -51, -0.55, 14, 13.4], [92, -56, -0.55, 12, 13], [83, -60.6, -0.45, 10, 12.6], [77, -64.4, -0.3, 10, 12.4], [71, -66.4, -0.1, 9, 12], [65, -66, 0.05, 8, 12], [56, -64.4, 0.1, 7, 12], [42, -62.4, 0.1, 7, 12], [27, -60, 0.1, 7, 12], [19, -58.8, 0, 7, 12], [13, -57.6, 0, 7, 12], [6, -55.4, 0, 8, 12]],
    }));
  }
  var knPlainPen = (p) => { if (!p.own) { const normals = p.normals, own = p.own = new Map(); p.normals = function () { const N = normals.call(this); for (const [v, n] of own) N[v * 3] = n[0], N[v * 3 + 1] = n[1], N[v * 3 + 2] = n[2]; return N; }; } return p; };
  // Cloth over a back: a grid by angle. y0: the height of the axis, wide: the angle where it ends, drop: cm for each radian past the side
  function knRug(p, f, y0, z0, z1, L, off, drop, nu, nv, { thick = 0.8, wave = 0.5, flutter = 0.03, map = null, from = 0, to = 1 } = {}) {
    p.grid(nu, nv, (s, t, o) => { const u = knMix(from, to, s), z = knMix(z0, z1, t), a = knMix(-L, L, u); knOver(f, z, a, off + wave * Math.sin(z * 0.33 + a * 2) * knClamp(Math.abs(a) - 0.7), o, y0, drop), o.flutter = flutter * Math.max(0, Math.abs(a) - 1.5) * 1.2, map && map(o, u, t); }, { thick: p.far ? 0 : thick, flip: !!map });
  }
  function knCamel(p, { hex = 0xa9814f, realm = 2 } = {}) {
    knPlainPen(p);
    const B = knCamelBody(p.far), f = B.f, main = knCol(hex), paint = (x, y, z, n) => { const k = 1 + 0.20 * knClamp(-n[4]) - 0.10 * knStep(0.5, 1, n[4]) * (y > 172 && z < 20 ? 2 : 1) - (y > 188 && z > 120 ? 0.10 : 0) - knStep(30, 8, y) * 0.16; return [main[0] * k, main[1] * k, main[2] * k]; }, dark = main.map((v) => v * 0.55);
    p.on(knCamelBone).use("coat", main, 0);
    for (const k of xe) knLay(p, B.trunk, paint, k), knLay(p, B.skull, paint, k);
    p.on((x, y, z) => knCamelBone(x, y, z, 1)); for (const S of [B.fore, B.back]) for (const k of xe) knLay(p, S, paint, k);
    // Broad soft feet
    for (const front of [1, 0]) for (const k of xe) p.on(knLegOf(front, k) + 3).use("coat", main.map((v) => v * 0.8)), p.loft([[0, 7.2, 9.4, 6.8, front ? 48 : -54, 12 * k], [2.4, 7.4, 9.4, 6.8, front ? 47.6 : -54.4, 12 * k], [6.4, 5.6, 6.6, 5.4, front ? 46.4 : -55.6, 12 * k], [9, 4.4, 4.6, 4.4, front ? 45.6 : -56.4, 12 * k]], { seg: p.far ? 7 : 11, cap: "b" });
    // Face, ears, tail, the long hair of throat and hump
    p.on(knH.head).use("lacquer", 0x0d0805); for (const k of xe) p.ball(k * 5.7, 211.4, 114.6, 1.3, 1.5, 1.9, 7, 5), p.use("coat", dark), p.tube([[k * 5.4, 211.4, 111.6], [k * 6.9, 213.5, 113.4], [k * 6.7, 213.4, 115.8], [k * 6.0, 211.4, 117.6]], [0.3, 0.6, 0.6, 0.3], { seg: 5 }), p.use("skin", 0x1a100b), p.at(k * 2.4, 202.4, 141.0, 0.3, k * 0.6, 0, () => p.ball(0, 0, 0, 0.7, 1.4, 0.6, 6, 4)), p.use("lacquer", 0x0d0805);
    for (const k of xe) p.on(k > 0 ? knH.earL : knH.earR).use("coat", dark), p.at(k * 4.6, 214, 101, -0.5, k * 0.7, -k * 0.5, () => p.grid(5, 3, (s, t, o) => { const a = (s - 0.5) * 3.8 + Math.PI, w = 2.0 * Math.sqrt(1 - t) * (0.8 + 0.5 * t) + 0.1; o.x = Math.sin(a) * w, o.y = 7.5 * t, o.z = Math.cos(a) * w * 0.8; }, { thick: 0.3, flip: true }));
    p.on((x, y) => y > 138 ? [knH.hind, knH.tail, knStep(154, 140, y)] : [knH.tail, knH.tail2, knStep(136, 116, y)]).use("coat", main), p.tube([[0, 154, -70], [0, 148, -78], [0, 132, -83], [0, 112, -85]], [[2.4, 2.4], [2.4, 2], [1.7, 1.5], [1.2, 1.2]], { seg: 6 }), p.use("hair", 0x3a2616).on(knH.brush), p.tube([[0, 117, -84], [0, 106, -86], [0, 92, -86]], [[1.2, 1.2], [2.6, 2.2], [0.2, 0.2]], { seg: 6 });
    const hair = knRand(5); p.use("hair", 0x4a3018).on(knCamelBone); if (!p.far) for (let i = 0; i < 9; i++) { const t = knMix(0.16, 1, i / 8), y = knMix(132, 190, t), z = knMix(70, 111, Math.sqrt(t)), r = knSurf(f, 0, y, z - 8, 0, -0.5, 0.86, 40); knLock(p, f, [0.4, y - 0.5 * r, z - 8 + 0.86 * r], () => [0, -1, -0.1], 13 + hair() * 5, 3.2, { off: 0.2, n: 3, across: [-1, 0, 0], lift: 2.4, flutter: 0.05 }); }
    knCamelTack(p, f, realm);
  }
  function knCamelTack(p, f, realm) {
    // Rug, frame saddle with two posts, cushion, saddle bags, headstall
    const g = f.trunk; p.on(knTrunkBone).use("damask", 1, 1), knRug(p, g, 146, -44, 26, 2.35, 1.4, 34, p.seg(18, 10), p.far ? 3 : 7);
    if (!p.far) for (const e of [0, 1]) p.use("arms", 1, 1), knRug(p, g, 146, -44, 26, 2.35, 2.8, 34, 1, 7, { thick: 0, from: e ? 17 / 18 : 0, to: e ? 1 : 1 / 18, map: (o, u, t) => { o.u = (3 + 0.03 + 0.94 * ((t * 1.99) % 1)) / 4, o.v = (realm + 0.42 + 0.16 * (e ? (1 - u) * 18 : u * 18)) / 8; } });
    p.use("leather", knPot.leather).on(knH.fore, knH.hind, 0.5), p.grid(p.seg(12, 6), p.far ? 3 : 6, (s, t, o) => { const u = s * 2 - 1, a = u * 0.86, z = knMix(-30, 18, t); knOver(g, z, a, 3.4, o, 146, 34); const q = Math.abs(u); q < 0.55 && (o.y = Math.max(o.y, 187 + 5 * (t * 2 - 1) ** 4 - 8 * q * q)); }, { thick: 1.4 });
    p.use("wood", knPot.oak); for (const [z, h] of [[19, 13], [-31, 12]]) p.tube([[0, 184, z], [0, 192, z + Math.sign(z) * 1], [0, 190 + h, z + Math.sign(z) * 2.4]], [[2.6, 2], [1.7, 1.5], [1.1, 1.1]], { seg: 7 }), p.use("brass", knPot.gold), p.ball(0, 191 + h, z + Math.sign(z) * 2.4, 2.2, 2.2, 2.2, 7, 5), p.use("wood", knPot.oak);
    for (const k of xe) p.use("damask", 0x7a3527, 0.0), p.at(0, 0, 0, 0, 0, 0, () => p.grid(9, 8, (s, t, o) => { const a = knMix(1.35, 2.25, t), z = -26 + (s - 0.5) * 25 * (0.80 + 0.20 * Math.sqrt(Math.sin(Math.PI * knClamp(t, 0.03, 0.97)))); o.shade = Math.min(s, 1 - s) < 0.05 || t > 0.95 ? 0.6 : t < 0.22 ? 0.72 : 1; knOver(g, z, k * a, 2.6 + 7.5 * Math.sqrt(Math.sin(Math.PI * knClamp(s, 0.02, 0.98)) * Math.sin(Math.PI * knClamp(t, 0.02, 0.98))), o, 146, 34); }, { flip: k < 0 })), p.use("plume", 1, 1), [-36, -26, -16].forEach((z) => { const o = knOver(g, z, k * 2.2, 3.4, {}, 146, 34); p.with({ flutter: 0.04 }, () => p.loft([[o.y - 11, 2.4, 2.4, 2.4, z, o.x], [o.y - 3, 1.8, 1.8, 1.8, z, o.x], [o.y + 1, 0.8, 0.8, 0.8, z, o.x]], { seg: 5 })); });
    p.on(knH.head).use("wool", 1, 1); const ring = (y, z, uy, uz, w) => knSkinBand(p, f, Array.from({ length: p.far ? 7 : 13 }, (_, i, q) => { const a = i / (p.far ? 6 : 12) * knTau, c = Math.cos(a), s = Math.sin(a), r = knSurf(f, 0, y, z, s, c * uy, c * uz, 30, 0.5); return [s * r, y + c * uy * r, z + c * uz * r]; }), w, 0.5);
    ring(203, 127, 0.9, 0.42, 1.8), ring(209, 104, 0.95, 0.3, 1.8); for (const k of xe) knSkinBand(p, f, [[k * 7, 209, 104], [k * 8, 206, 112], [k * 7, 203.6, 120], [k * 5, 202, 127]], 1.6, 0.5), p.use("steel", knPot.iron), p.ball(k * 5.2, 200.4, 129, 0.8, 1.4, 1.4, 6, 4), p.use("wool", 1, 1);
    p.use("wool", 1, 1), knReinParts(p);
  }
  // The reins are drawn as one hanging curve; the bones stretch it from bit to hand
  function knReinParts(p) { for (const k of xe) for (const b of [0, 1]) p.on((k > 0 ? knH.reinL : knH.reinR) + b), p.tube(Array.from({ length: p.far ? 3 : 7 }, (_, i) => { const s = i / (p.far ? 2 : 6); return [0, -40 * s * (1 - s), s * 100]; }), [[0.4, 1.6]], { seg: 4, cap: "", up: [0, 1, 0] }); }

  // ----- Elephant -----
  knBeast.elephant = {
    key: "elephant", trunk: 1, seat: [0, 240, 55], foot: [41, 182, 76], toe: [[31, 0, 66], [31, 0, -48]],
    joint: knMirror([[0, 170, 36], [0, 172, -44], [0, 192, 70], [0, 196, 80], [0, 198, 88], [0, 200, 96], [30, 212, 104], [-30, 212, 104], [0, 178, 138], [0, 136, 150], [0, 92, 156], [32, 152, 54], [32, 106, 46], [31, 52, 52], [31, 14, 50], 0, 0, 0, 0, [32, 152, -62], [32, 94, -50], [31, 42, -66], [31, 14, -62]]),
  };
  function knElephantBone(x, y, z, limb) {
    const s = Math.abs(x);
    if (z > 62 && y > 138 && !limb) return z > 96 ? [knH.head, knH.head, 0] : [knH.neck, knH.head, knStep(76, 100, z)];
    if (z > 0) {
      const b = knLegOf(1, x);
      if (limb && y < 122) return y > 80 ? [b, b + 1, knStep(122, 96, y)] : y > 34 ? [b + 1, b + 2, knStep(62, 43, y)] : [b + 2, b + 3, knStep(22, 9, y)];
      const w = Math.max(knStep(182, 112, y) * knStep(-4, 34, z) * knStep(2, 28, s) * (limb ? 1 : knStep(92, 126, y)), limb ? knStep(158, 118, y) : 0);
      return w > 0.004 ? [knH.fore, b, w] : [knH.fore, knH.neck, knStep(48, 78, z)];
    }
    const b = knLegOf(0, x), w = Math.max(knStep(172, 118, y) * knStep(-14, -40, z) * (limb ? 1 : knStep(4, 24, s)), limb ? knStep(134, 108, y) : 0);
    if (!limb || y > 108) return w < 0.004 ? knTrunkBone(x, y, z) : [knH.hind, b, w];
    if (y > 72) return [b, b + 1, knStep(108, 80, y)];
    return y > 30 ? [b + 1, b + 2, knStep(54, 32, y)] : [b + 2, b + 3, knStep(22, 9, y)];
  }
  function knElephantBody(far) {
    return knGrow(knBeast.elephant, far, (egg, bar, limbs) => {
      egg(50, 56, 48, 0, 170, 30, 0, 16), egg(56, 59, 58, 0, 168, -16, 0, 16), egg(46, 50, 42, 0, 174, -62, 0, 14), bar(0.5, 30, 0, 200, -50, 26, 0, 200, 30, 12);
      bar(0.9, 42, 0, 184, 56, 33, 0, 196, 92, 14), egg(28, 35, 30, 0, 202, 108, 0, 10), egg(14, 16, 18, 10, 228, 100, 0, 9), egg(12, 20, 18, 17, 184, 119, 0, 8), bar(1, 18, 0, 200, 122, 13.6, 0, 168, 142, 10), egg(9, 8, 16, 0, 163, 122, 0.3, 6), egg(7, 12, 9, 14, 173, 134, 0.3, 5);
      limbs(0);
      egg(20, 40, 26, 29, 156, 46, 0, 12), egg(20, 46, 32, 27, 156, -64, 0, 12);
      limbs(1);
      bar(0.9, 21, 30.6, 148, 50, 15.6, 31.4, 96, 48, 10), bar(1, 15.6, 31.4, 96, 48, 13, 31, 40, 50, 6), bar(1, 13, 31, 40, 50, 15.4, 31, 4, 50, 5), bar(0.85, 25, 29, 142, -60, 16.4, 31.6, 94, -53, 10), bar(0.95, 16, 31.6, 94, -53, 12.6, 31, 44, -62, 6), bar(1, 12.6, 31, 42, -62, 15.2, 31, 4, -60, 5);
    }, (far) => ({
      cols: far ? 8 : 14, round: far ? 8 : 12, rump: [178, -90, 0, -1], nose: [186, 128, 0, 1],
      trunk: [[214, -98, 138, -98, 38], [222, -86, 122, -86, 46], [227, -70, 113, -69, 54], [230, -52, 110, -50, 58], [231, -32, 109, -30, 60], [231, -12, 109, -10, 60], [230, 8, 110, 10, 60], [228, 26, 111, 30, 58], [226, 42, 115, 48, 54], [224, 56, 124, 62, 48], [224, 68, 138, 76, 42], [226, 78, 152, 88, 38]],
      head: [[230, 76, 158, 84, 40], [238, 86, 152, 96, 38], [243, 98, 148, 108, 36], [241, 109, 148, 118, 34], [233, 119, 148, 128, 31], [222, 128, 150, 136, 27], [210, 134, 160, 144, 22]],
      fore: [[154, 50, 0, 30, 29], [142, 50, 0, 28, 30], [128, 49, 0, 26, 31], [114, 48, 0, 24, 31.4], [101, 48, 0, 21, 31.4], [88, 48, 0, 20, 31.4], [74, 48.6, 0, 18, 31.2], [60, 49.4, 0, 17, 31], [46, 50, 0, 17, 31], [32, 50, 0, 17, 31], [20, 50, 0, 18, 31], [10, 50, 0, 18, 31], [3, 50, 0, 18, 31]],
      back: [[152, -62, 0, 32, 28], [138, -60, 0, 31, 29], [124, -58, -0.05, 28, 30.4], [110, -56, -0.1, 25, 31.2], [97, -54, -0.1, 22, 31.6], [84, -54.6, -0.05, 21, 31.6], [70, -57, 0, 19, 31.3], [56, -60, 0, 18, 31], [44, -61.6, 0, 17, 31], [32, -61.6, 0, 17, 31], [20, -61, 0, 18, 31], [10, -60.4, 0, 18, 31], [3, -60, 0, 18, 31]],
    }));
  }
  function knElephant(p, { tower = 0, realm = 2 } = {}) {
    knPlainPen(p);
    const B = knElephantBody(p.far), f = B.f, g = f.trunk, skin = 0x6d655c, main = knCol(skin), pink = knCol(0x8a7164);
    // Folds and wrinkles: rings on trunk and legs, a mesh of cracks on the sides
    const paint = (x, y, z, n) => { const s = Math.abs(x), w = 1 + 0.10 * Math.sin(y * 0.55 + Math.sin(z * 0.22 + s * 0.2) * 1.8) * Math.sin(z * 0.31 + y * 0.13) + 0.05 * Math.sin(z * 1.1 + y * 0.4) - 0.14 * knClamp(-n[4]), q = z > 116 ? knStep(0.2, 1, n[5]) * 0.45 : 0; return [knMix(main[0], pink[0], q) * w, knMix(main[1], pink[1], q) * w, knMix(main[2], pink[2], q) * w]; };
    p.on(knElephantBone).use("leather", skin);
    for (const k of xe) knLay(p, B.trunk, paint, k), knLay(p, B.skull, paint, k);
    p.on((x, y, z) => knElephantBone(x, y, z, 1)); for (const S of [B.fore, B.back]) for (const k of xe) knLay(p, S, paint, k);
    for (const front of [1, 0]) for (const k of xe) { const z = front ? 50 : -60, b = knLegOf(front, k); p.on(b + 3, b + 2, 0.3).use("leather", skin), p.loft([[0, 16.6, 17.4, 16.2, z, 31 * k], [5, 16.4, 17, 16, z, 31 * k], [12, 14.8, 15, 14.8, z, 31 * k]], { seg: p.far ? 8 : 13, cap: "b" }), p.on(b + 3).use("bone", 0x9c9076); for (const q of p.far ? [-0.45, 0.45] : [-0.9, -0.3, 0.3, 0.9]) p.ball(k * 31 + Math.sin(q) * 14.6, 3.6, z + Math.cos(q) * 15.4, 3.6, 3.8, 2.6, 6, 4); }
    // The trunk: rings of folds, two lips at the tip
    p.on((x, y) => y > 158 ? [knH.head, knH.tail, knStep(190, 164, y)] : y > 114 ? [knH.tail, knH.tail2, knStep(150, 124, y)] : [knH.tail2, knH.brush, knStep(106, 80, y)]).use("leather", main);
    { const path = [[196, 126, 16], [178, 137, 14.6], [160, 144.6, 12.8], [140, 149.6, 11.2], [120, 152.6, 9.8], [100, 155, 8.6], [82, 158.4, 7.4], [67, 163.4, 6.4], [55, 170.6, 5.4], [48.6, 179, 4.6]], n = p.far ? 9 : 34;
      p.tube(Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 9, k = Math.min(8, t | 0), u = t - k; return [0, knMix(path[k][0], path[k + 1][0], u), knMix(path[k][1], path[k + 1][1], u)]; }), Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 9, k = Math.min(8, t | 0), r = knMix(path[k][2], path[k + 1][2], t - k) * (p.far ? 1 : 1 + 0.035 * (i & 1 ? 1 : -1)); return [r, r * 0.96]; }), { seg: p.far ? 7 : 12, up: [0, 0, 1] }); }
    p.use("skin", 0x5a4038).on(knH.brush), p.ball(0, 47.4, 181.4, 3.2, 2.8, 1.6, 7, 4);
    // Tusks with golden rings, eyes, ears
    p.on(knH.head); for (const k of xe) { p.use("bone", 0xcfc4a6), p.tube([[k * 15, 178, 128], [k * 18.6, 160, 146], [k * 20.6, 148, 166], [k * 20, 146, 186], [k * 16, 152, 202]], [4.8, 4.8, 4.2, 3.0, 0.4], { seg: p.far ? 6 : 9 }), p.use("brass", knPot.gold), p.tube([[k * 19.6, 154, 156], [k * 20.4, 149.6, 163]], [5.2, 4.9], { seg: 9, cap: "" }); const r = knSurf(f, 0, 201, 121, 1, 0, 0, 50); p.use("lacquer", 0x120b07), p.ball(k * (r - 0.8), 201, 121, 1.6, 2.2, 2.6, 7, 5), p.use("leather", main.map((v) => v * 0.7)), p.tube([[k * r, 201, 117], [k * (r + 0.9), 204, 120.4], [k * (r + 0.6), 202.4, 125]], [0.6, 1.1, 0.5], { seg: 5 }); }
    for (const k of xe) p.on(k > 0 ? knH.earL : knH.earR, knH.head, 0).use("leather", main), p.grid(p.far ? 5 : 11, p.far ? 3 : 6, (s, t, o) => {
      // Outline of the ear, from its upper edge round to the lobe
      const a = knMix(1.95, -1.5, s), R = 40 + 12 * Math.sin(s * Math.PI) + 6 * s * s + (t > 0.9 ? 1.6 * Math.sin(s * 21) : 0), e = t * R; o.x = k * (30 + 17 * Math.sin(t * 1.9) * (1 - 0.35 * s) + 2.4 * Math.sin(s * 9) * t), o.y = 208 + Math.sin(a) * e * 0.98 + (s < 0.3 ? 0 : -4 * t) - 10 * (1 - t) * (s - 0.3), o.z = 104 - Math.cos(a) * e * 0.80 - 4 * t, o.shade = 1 - 0.12 * t + 0.06 * Math.sin(s * 30) * t;
    }, { thick: p.far ? 0 : 1.2, flip: k > 0, back: ["leather", main.map((v) => v * 0.8), 0] });
    // Tail
    const TL = knElephantTail; p.on(TL).use("leather", main), p.tube([[0, 208, -98], [0, 190, -108], [0, 150, -114], [0, 118, -114]], [[4.4, 4.4], [3.4, 3.4], [2.2, 2.2], [1.4, 1.4]], { seg: 6 }), p.use("hair", 0x1c1714), p.tube([[0, 122, -114], [0, 108, -114.6], [0, 92, -114]], [[1.4, 1.4], [2.8, 2.4], [0.2, 0.2]], { seg: 6 });
    knElephantTack(p, f, tower, realm);
  }
  function knElephantTack(p, f, tower, realm) {
    const g = f.trunk;
    // Great cloth with borders, badge on each side
    p.on(knTrunkBone).use("damask", 1, 1); const z0 = -78, z1 = 50, L = 2.45, D = 62; knRug(p, g, 172, z0, z1, L, 2.4, D, p.seg(24, 12), p.far ? 4 : 10, { thick: 1.4, wave: 1.6, flutter: 0.05 });
    const edge = (o, q, t) => (o.u = (3 + 0.03 + 0.94 * ((q * 2.99) % 1)) / 4, o.v = (realm + 0.42 + 0.16 * t) / 8);
    const nu = p.seg(24, 12), nv = p.far ? 4 : 10, look = { thick: 0, wave: 1.6, flutter: 0.05 }, hi = Math.round(0.91 * nu), lo = Math.round(0.70 * nu), za = knMix(z0, z1, p.far ? 0.25 : 0.2), zb = knMix(z0, z1, p.far ? 0.75 : 0.7);
    p.use("arms", 1, 1); for (const e of [0, 1]) knRug(p, g, 172, z0, z1, L, 5.6, D, 1, nv, { ...look, from: e ? 1 - 1 / nu : 0, to: e ? 1 : 1 / nu, map: (o, u, t) => edge(o, t, (e ? 1 - u : u) * nu) });
    for (const k of xe) knRug(p, g, 172, za, zb, L, 5.8, D, hi - lo, p.far ? 2 : 5, { ...look, from: k > 0 ? lo / nu : 1 - hi / nu, to: k > 0 ? hi / nu : 1 - lo / nu, map: (o, u, t) => { const v = (hi - (k > 0 ? u : 1 - u) * nu) / (hi - lo); o.u = (0.03 + 0.94 * (k > 0 ? 1 - t : t)) / 4, o.v = (realm + 0.03 + 0.94 * (1 - v)) / 8; } });
    p.use("plume", 1, 1); if (!p.far) for (const k of xe) for (let i = 0; i < 8; i++) { const z = knMix(z0 + 4, z1 - 4, i / 7), o = knOver(g, z, k * L, 3, {}, 172, D); p.with({ flutter: 0.06 }, () => p.loft([[o.y - 12, 2.6, 2.6, 2.6, z, o.x], [o.y - 3, 2, 2, 2, z, o.x], [o.y + 1, 0.8, 0.8, 0.8, z, o.x]], { seg: 5 })); }
    // Brow cloth and browband
    p.on(knH.head).use("arms", 1, 1), p.grid(p.far ? 4 : 8, p.far ? 3 : 7, (s, t, o) => { const y = knMix(190, 236, t), a = (s - 0.5) * 1.5 * (0.55 + 0.45 * t), r = knSurf(f, 0, y, 100, Math.sin(a), 0, Math.cos(a), 60) + 1.6; o.x = Math.sin(a) * r, o.y = y, o.z = 100 + Math.cos(a) * r, o.u = (0.05 + 0.9 * s) / 4, o.v = (realm + 0.95 - 0.9 * t) / 8; }, { flip: false });
    p.use("brass", knPot.gold); { const y = 236; p.tube(Array.from({ length: 13 }, (_, i) => { const a = (i / 6 - 1) * 1.7, r = knSurf(f, 0, y - Math.abs(a) * 6, 100, Math.sin(a), 0, Math.cos(a), 60) + 1.4; return [Math.sin(a) * r, y - Math.abs(a) * 6, 100 + Math.cos(a) * r]; }), [[1.0, 1.8]], { seg: 5, up: [0, 1, 0] }); }
    // Girths round the belly
    p.use("leather", knPot.dark); for (const z of [30, -52]) p.on(z > 0 ? knH.fore : knH.hind), p.tube(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * knTau, r = knSurf(g, 0, 172, z, Math.sin(a), Math.cos(a), 0, 90) + (Math.cos(a) > -0.6 ? 4.4 : 1.2); return [Math.sin(a) * r, 172 + Math.cos(a) * r, z]; }), [[1.0, 3]], { seg: 4, cap: "" });
    if (tower) knHowdah(p, realm);
    else p.on(knH.fore).use("wool", 1, 0.9), p.at(0, 226, 50, 0.05, 0, 0, () => p.ball(0, 0, 0, 25, 5.5, 22, 12, 6));
  }
  // The archer in the tower: he stands behind the boards with bent knees
  knBeast.tower = { ...knBeast.elephant, key: "tower", stand: 1, seat: [0, 316, -16], foot: [13, 246, -14] };
  var knElephantTail = (x, y) => [knH.hind, knH.hind, 0];
  function knHowdah(p, realm) {
    // A box of oak on a cushioned frame, lashed to the girths; boards painted with the arms of the realm
    const Y = 236, Z = -14, W = 37, D = 44, pole = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    p.on(knH.fore, knH.hind, 0.5).use("wool", 1, 0.85); for (const x of [-26, 26]) p.tube([[x, Y - 5, Z - D - 4], [x, Y - 4, Z], [x, Y - 5, Z + D + 4]], [[9, 6]], { seg: 8, up: [0, 1, 0] });
    p.use("wood", knPot.oak), p.box(0, Y + 2, Z, W * 2 + 4, 5, D * 2 + 4); for (const [x, z] of pole) p.box(x * W, Y + 24, Z + z * D, 5, 44, 5);
    for (const x of [-1, 1]) p.box(x * W, Y + 44, Z, 5.4, 4, D * 2 + 6); for (const z of [-1, 1]) p.box(0, Y + 44, Z + z * D, W * 2 + 6, 4, 5.4);
    p.use("painted", 1, 1); for (const x of [-1, 1]) p.at(x * (W + 0.6), Y + 23, Z, 0, x * Math.PI / 2, 0, () => p.slab([[-D + 2, -19], [D - 2, -19], [D - 2, 19], [-D + 2, 19]], 0, 2.4, { map: (a, b) => [knClamp(a / (D * 2) + 0.5) / 4, (realm + knClamp(0.5 - b / 44)) / 8] })); for (const z of [-1, 1]) p.at(0, Y + 23, Z + z * (D + 0.6), 0, z < 0 ? Math.PI : 0, 0, () => p.slab([[-W + 2, -19], [W - 2, -19], [W - 2, 19], [-W + 2, 19]], 0, 2.4, { map: (a, b) => [knClamp(a / (W * 2) + 0.5) / 4, (realm + knClamp(0.5 - b / 44)) / 8] }));
    if (!p.far) { p.use("brass", knPot.gold); for (const [x, z] of pole) p.ball(x * W, Y + 49, Z + z * D, 3, 3.6, 3, 7, 5); p.use("linen", knPot.rope); for (const k of xe) for (const z of [30, -52]) p.tube([[k * W, Y + 2, z], [k * 47, Y - 18, z]], 1.1, { seg: 4, cap: "" }); }
    knMahout(p);
  }
  // The driver on the neck of a tower elephant: he is part of the beast
  function knMahout(p) {
    p.on(knH.fore, knH.neck, 0.5);
    const y = 226, z = 62;
    p.use("linen", 1, 1), p.loft([[y - 2, 15, 13, 14, z], [y + 8, 15.5, 11, 13, z], [y + 22, 13.5, 9.6, 10.6, z - 1], [y + 38, 16.4, 10.4, 11, z - 2], [y + 50, 17.6, 10, 10, z - 2], [y + 56, 12, 7.4, 8, z - 2], [y + 60, 6, 5.6, 6, z - 1.5]], { seg: p.seg(14, 8), cap: "t" });
    for (const k of xe) p.use("linen", 1, 1), p.tube([[k * 11, y + 4, z + 4], [k * 27, y - 3, z + 6], [k * 38, y - 17, z + 3]], [[8.4, 8.4], [7.6, 7.6], [6.0, 6.0]], { seg: 7 }), p.use("skin", 0x7a4c30), p.tube([[k * 38, y - 15, z + 3], [k * 41, y - 38, z - 4], [k * 42, y - 50, z - 6]], [[5, 5], [4.2, 4.2], [3, 3]], { seg: 7 }), p.tube([[k * 42, y - 51, z - 10], [k * 43, y - 53, z + 5]], [[3.4, 3], [2.8, 1.6]], { seg: 6 }), p.use("linen", 1, 1), p.tube([[k * 17, y + 52, z - 2], [k * 23, y + 34, z + 2], [k * 20, y + 25, z + 15]], [[6.2, 6.2], [5.2, 5.2], [4.4, 4.4]], { seg: 7 }), p.use("skin", 0x7a4c30), p.tube([[k * 20, y + 25, z + 14], [k * 12, y + 23, z + 28]], [[3.6, 3.6], [2.8, 2.8]], { seg: 6 }), p.ball(k * 10.6, y + 23, z + 31, 3.6, 3.8, 3.8, 6, 5);
    p.tube([[0, y + 58, z - 1.5], [0, y + 66, z]], [5, 4.8], { seg: 8, cap: "" }), p.ball(0, y + 73, z + 1.4, 7.4, 10, 8.8, 12, 9), p.use("linen", 0xb8ab90), p.ball(0, y + 80, z, 10, 6.4, 11, 12, 7, (a, t) => 1 + 0.05 * Math.sin(a * 3 + t * 12)), p.use("hair", 0x15100d), p.ball(0, y + 66.4, z + 7, 4.6, 4.4, 3.4, 8, 5);
    p.use("wood", knPot.ash), p.tube([[-10.6, y + 12, z + 33], [-10.6, y + 48, z + 29]], 1.1, { seg: 5 }), p.use("steel", knPot.iron), p.tube([[-10.6, y + 47, z + 29], [-10.6, y + 56, z + 28]], [1.6, 0.2], { seg: 5 }), p.tube([[-10.6, y + 48, z + 29], [-10.6, y + 52, z + 34], [-10.6, y + 48, z + 37]], [1.0, 0.9, 0.2], { seg: 5 });
  }
