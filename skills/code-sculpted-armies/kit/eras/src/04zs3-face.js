  // ===== Eras: a head sculpted in one piece =====
  // Near, the face is one skin: brow, sockets, nose, lips and chin are pushed out of it, nothing is stuck on. Eyes lie in their sockets, the lids run into the skin.
  // From the game's height the common head (knFace) does. Five men, five heads: rsHeads by the number of the face.
  var rsHeads = [ // nose: how far, how broad, hump on its back; jaw breadth, brow, cheekbone, lips, chin
    { nose: 1.0, wide: 1.0, hump: 0.10, jaw: 1.00, brow: 1.0, cheek: 1.0, lip: 0.9, chin: 1.0 }, { nose: 0.94, wide: 1.28, hump: 0.0, jaw: 1.04, brow: 1.1, cheek: 1.2, lip: 1.35, chin: 0.9 }, { nose: 1.14, wide: 0.92, hump: 0.45, jaw: 0.96, brow: 0.9, cheek: 1.1, lip: 0.75, chin: 1.2 },
    { nose: 1.08, wide: 1.08, hump: 0.28, jaw: 1.06, brow: 1.35, cheek: 0.8, lip: 0.95, chin: 1.1 }, { nose: 0.90, wide: 1.36, hump: 0.0, jaw: 0.98, brow: 0.95, cheek: 1.3, lip: 1.5, chin: 0.85 }];
  var rsBell = (v, at, w) => Math.exp(-(((v - at) / w) ** 2));
  // How far the skin stands off the plain egg of the skull, straight ahead, at x and y
  function rsRelief(x, y, H) {
    const a = Math.abs(x), g = rsBell, line = (L) => { if (y >= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (y >= L[i][0]) return knMix(L[i][1], L[i - 1][1], knSmooth(L[i][0], L[i - 1][0], y)); return L.at(-1)[1]; };
    const ridge = line([[168.4, 0], [166.4, 0.62], [164.8, 0.95], [163.2, 1.75], [161.6, 2.65], [160.7, 2.95], [160.1, 2.55], [159.5, 0.9], [159.1, 0]]) * H.nose + H.hump * g(y, 163.6, 0.9), half = line([[168, 1.0], [165.4, 0.78], [163.2, 1.0], [161.2, 1.22], [160.3, 1.35], [159, 1.2]]) * (y < 163 ? knMix(1, H.wide, 0.7) : 1);
    let d = ridge * Math.exp(-Math.pow(a / half, 2.5)) + 0.95 * g(a, 1.62 * H.wide, 0.52) * g(y, 160.45, 0.62); // the nose and its wings
    d += 0.72 * H.brow * g(y, 167.2, 0.95) * knSmooth(6.6, 4.4, a) * (0.72 + 0.28 * knSmooth(0, 1.6, a)) - 1.55 * g(a, 3.15, 1.72) * g(y, 164.75, 1.30) - 0.45 * g(a, 1.75, 0.55) * g(y, 164.9, 1.1); // brow, sockets, the inner corner
    d += 0.62 * H.cheek * g(a, 5.1, 1.5) * g(y, 162.0, 1.35) - 0.55 * H.cheek * g(a, 5.3, 1.45) * g(y, 158.4, 1.7) - 0.40 * g(a, 6.9, 1.2) * g(y, 168, 2.2) - 0.22 * g(a, 3.4, 0.9) * g(y, 162.75, 0.45); // cheekbone, the hollow under it, temples, the bag under the eye
    d += 0.70 * g(a, 0, 2.9) * g(y, 157.8, 2.3) - 0.20 * g(a, 0, 0.36) * g(y, 159.0, 0.55); // the mouth stands out on its arch of teeth, a furrow under the nose
    { const e = Math.exp(-Math.pow(a / 2.35, 4)); d += e * (0.42 * H.lip * g(y, 158.22 + 0.16 * g(a, 0.7, 0.5) - 0.12 * a, 0.36) + 0.52 * H.lip * g(y, 157.12, 0.42) - 0.42 * g(y, 157.70 - 0.02 * a, 0.17)) - 0.42 * g(a, 0, 1.9) * g(y, 156.1, 0.48) + 0.75 * H.chin * g(a, 0, 1.9) * g(y, 154.35, 1.05) - 0.16 * g(a, 2.7, 0.4) * g(y, 157.6, 0.6); }
    { const f = 1.95 + (160.4 - y) * 0.50; d -= 0.30 * Math.exp(-(((a - f) / 0.38) ** 2)) * knSmooth(156.6, 157.8, y) * knSmooth(161.2, 160.2, y); } // the fold from nose to mouth
    return d + 0.35 * H.jaw * g(a, 6.1, 1.3) * g(y, 156.6, 1.7);
  }
  function rsSkinAt(th, y, H, more = 0, q = {}) {
    const w = rsSkinAt.w ??= [0, 0, 0, 0]; knSkullAt(y, w); const s = Math.sin(th), c = Math.cos(th), j = 1 + (H.jaw - 1) * knSmooth(162, 157, y), x = w[0] * j * s, d = c > 0 ? rsRelief(x, y, H) * knSmooth(0.02, 0.38, c) : 0;
    q.x = x + more * s, q.y = y, q.z = w[3] + (c > 0 ? w[1] : w[2]) * c + d + more * c; return q;
  }
  // The skin at a place of the face seen from the front
  function rsSkinZ(x, y, H) { const w = [0, 0, 0, 0]; knSkullAt(y, w); return rsSkinAt(Math.asin(knClamp(x / (w[0] * (1 + (H.jaw - 1) * knSmooth(162, 157, y))), -0.99, 0.99)), y, H).z; }
  function rsHeadNear(p, o) {
    const H = rsHeads[o.face % rsHeads.length], skin = rsSkins[o.face], hair = rsHairs[o.face], g = rsBell;
    p.on((x, y) => y < 152 ? [2, 3, knStep(146, 151, y)] : [3, 4, knStep(151, 156, y)]).use("skin", skin);
    // The neck: two cords from behind the ears to the pit between the collar bones, the apple between them
    p.loft([[144, 7.5, 6.4, 7.4, -0.8], [150, 5.9, 5.6, 6.5, -0.4], [156, 5.6, 5.3, 6.5, 0]], { seg: 20, smooth: 3, fold: (th, t, y) => { const x = Math.sin(th) * 6, f = Math.cos(th) > 0; return f ? 0.55 * Math.exp(-(((Math.abs(x) - knMix(1.5, 5.4, knClamp((y - 145) / 11))) / 0.8) ** 2)) + 0.50 * Math.exp(-((x / 0.85) ** 2) - (((y - 151.4) / 1.2) ** 2)) : 0.25 * Math.exp(-((x / 1.4) ** 2)); } });
    p.on(4); const T = []; for (let i = -24; i <= 24; i++) { const a = Math.abs(i), t = a <= 17 ? a * 0.072 : 1.224 + (a - 17) * (Math.PI - 1.224) / 7; T.push(Math.sign(i) * t + knTau); }
    const Y = [152.4, 153, 153.6, 154.2, 154.8, 155.4, 155.9, 156.3, 156.7, 157.1, 157.45, 157.7, 157.95, 158.3, 158.7, 159.1, 159.45, 159.8, 160.15, 160.5, 160.9, 161.4, 162, 162.6, 163.1, 163.6, 164.1, 164.6, 165.1, 165.6, 166.1, 166.7, 167.3, 168, 169, 170.6, 172.6, 175, 177, 178.4, 179.2], from = p.P.length / 3;
    p.grid(T.length - 1, Y.length - 1, (s, t, q, i, j) => {
      const th = T[i], y = Y[j]; rsSkinAt(th, y, H, 0, q); if (Math.cos(th) <= 0) return; const a = Math.abs(q.x);
      q.shade = (1 - 0.42 * g(a, 3.1, 1.9) * g(y, 165.6, 0.9)) * (1 - 0.34 * g(a, 1.7, 0.5) * g(y, 163.8, 1.6)) * (1 - 0.55 * Math.exp(-((a / 2.1) ** 4)) * g(y, 157.70, 0.20)) * (1 - 0.42 * g(a, 0, 1.7) * g(y, 159.45, 0.34)) * (1 - 0.5 * g(a, 0.85, 0.42) * g(y, 159.8, 0.30)) * (1 - 0.22 * g(a, 0, 1.6) * g(y, 156.1, 0.5)) * (y < 154 ? 0.80 : 1) * (1 + 0.07 * g(a, 5.0, 1.4) * g(y, 162.3, 1.2)) * (1 + 0.06 * g(a, 0, 0.8) * g(y, 161.8, 1.6)) * (1 - 0.16 * g(a, 3.2, 1.2) * g(y, 162.9, 0.5));
    });
    // Lips: a darker red in the skin
    for (let v = from, n = p.P.length / 3; v < n; v++) { const x = p.P[v * 3], y = p.P[v * 3 + 1], z = p.P[v * 3 + 2]; if (z < 6) continue; const a = Math.abs(x), k = 0.62 * knSmooth(2.5, 1.8, a) * Math.max(knSmooth(156.5, 156.85, y) * knSmooth(157.8, 157.6, y), 0.85 * knSmooth(157.6, 157.8, y) * knSmooth(158.75 - 0.14 * a, 158.45 - 0.14 * a, y)); if (k > 0) p.C[v * 4] *= 1 - 0.14 * k, p.C[v * 4 + 1] *= 1 - 0.46 * k, p.C[v * 4 + 2] *= 1 - 0.42 * k; }
    // Ears: a dish with its rim turned over
    for (const k of xe) p.use("skin", skin), p.grid(16, 5, (s, t, q) => { const a = s * knTau, up = Math.sin(a), b = Math.cos(a), r = t; q.y = 163.3 + up * 3.0 * r - (up < 0 ? 0 : 0), q.z = -0.9 + b * (up > 0 ? 1.95 : 1.45) * r - 0.35 * up * r, q.x = k * (7.85 + 0.15 * t + 0.42 * g(t, 0.84, 0.13) - 0.30 * g(t, 0.45, 0.22) + 0.34 * (0.4 - b) * r), q.shade = 0.62 + 0.42 * t + (t > 0.95 ? -0.1 : 0); }, { thick: 0.35, flip: k < 0 });
    // Eyes: the ball deep under the brow, the iris half under the lid
    for (const k of xe) {
      const X = k * 3.12, Yc = 164.45, Z = 6.12, R = 1.30; p.use("skin", 0xb7aa9c), p.ball(X, Yc, Z, R, R, R, 14, 9); const iris = [0x3a2a1a, 0x20140d, 0x46525a, 0x33241a, 0x1b110b][o.face]; p.use("skin", iris), p.ball(X - k * 0.06, Yc + 0.02, Z + 0.93, 0.60, 0.60, 0.42, 14, 6), p.use("skin", 0x070605), p.ball(X - k * 0.06, Yc + 0.02, Z + 1.13, 0.27, 0.27, 0.24, 10, 5), p.use("bone", 0xf4f1ea), p.ball(X - k * 0.06 + 0.22, Yc + 0.24, Z + 1.31, 0.075, 0.075, 0.05, 5, 3);
      const lid = (dir) => { p.use("skin", skin); p.grid(12, 5, (s, t, q) => { const u = s * 2 - 1, e = 1 - u * u, y0 = Yc + (dir > 0 ? 0.44 * Math.pow(e, 0.7) + 0.08 * u * k : -0.52 * Math.pow(e, 0.8) + 0.08 * u * k), y1 = Yc + (dir > 0 ? 1.75 : -1.45), x = X + (u * k < 0 ? 1.34 : 1.60) * u, y = knMix(y0, y1, t), dx = x - X, dy = y - Yc, rr = (R + 0.17) ** 2 - dx * dx - dy * dy, on = Z + Math.sqrt(Math.max(0, rr)), skinZ = rsSkinZ(x, y, H) + 0.07, w = Math.max(knSmooth(0.38, 1, t), Math.abs(u) ** 5, rr < 0.1 ? 1 : 0); q.x = x, q.y = y, q.z = Math.max(knMix(on, skinZ, w), w > 0.98 ? skinZ : -99), q.shade = dir > 0 ? knMix(0.80, 0.66, g(t, 0.42, 0.2)) + 0.2 * t : 0.94 - 0.16 * g(t, 0.5, 0.25); }, { flip: dir < 0 }); };
      lid(1), lid(-1);
      p.use("skin", 0x1a100b), p.tube(Array.from({ length: 7 }, (_, i) => { const u = i / 3 - 1, e = Math.max(0, 1 - u * u), x = X + (u * k < 0 ? 1.34 : 1.60) * u, y = Yc + 0.44 * Math.pow(e, 0.7) + 0.08 * u * k, r = (R + 0.2) ** 2 - (x - X) ** 2 - (y - Yc) ** 2; return [x, y, Math.max(Z + Math.sqrt(Math.max(0, r)), rsSkinZ(x, y, H))]; }), 0.075, { seg: 4, cap: "" }); // lashes
      // The brow: hair that lies on the bone
      p.use("hair", hair), p.grid(12, 2, (s, t, q) => { const a = 1.25 + s * 4.1, y = 166.45 + 0.75 * Math.sin(Math.min(1, s * 1.15) * Math.PI * 0.60) - 0.60 * s * s + (t - 0.5) * (0.95 * (1 - 0.72 * s) * knSmooth(-0.12, 0.14, s)); q.x = k * a, q.y = y, q.z = rsSkinZ(k * a, y, H) + 0.05 + 0.13 * Math.sin(t * Math.PI), q.shade = 0.85 + 0.25 * Math.sin(s * 40 + t * 4); }, { flip: k < 0 });
    }
    if (o.beard >= 2) { // it lies close on cheek and jaw and stands off a little at the chin
      const big = o.beard >= 3 ? 1 : 0, thick = big ? 0.95 : 0.42, long = big ? 2.6 : 0.5; p.use("hair", hair);
      p.grid(34, 9, (s, t, q) => { const th = (s * 2 - 1) * 1.66, a = Math.abs(th), hi = a < 0.24 ? 156.35 : a < 0.46 ? knMix(156.35, 159.0, knSmooth(0.24, 0.46, a)) : a < 1.15 ? knMix(159.0, 160.6, knSmooth(0.46, 1.15, a)) : knMix(160.6, 165.2, knSmooth(1.15, 1.62, a)), lo = knMix(152.5 - long * Math.exp(-((a / 0.62) ** 2)), 157.0, knSmooth(0.7, 1.6, a)), y = knMix(lo, hi + 0.06 * Math.sin(th * 31), t), yy = Math.max(y, 153.1), under = yy - y; rsSkinAt(th, yy, H, 0.06 + thick * Math.pow(Math.sin(Math.PI * knClamp(0.12 + 0.88 * (1 - t), 0, 0.5)), 0.8) * (0.65 + 0.35 * Math.cos(Math.min(1.5, a))) + 0.07 * Math.sin(th * 41 + t * 9), q); q.y = y, q.z -= under * 0.12, q.x *= 1 - 0.07 * under, q.shade = 0.88 + 0.16 * Math.sin(th * 41 + t * 9) - 0.12 * t; }, { thick: big ? 0.3 : 0 });
      p.grid(18, 3, (s, t, q) => { const u = s * 2 - 1, x = u * 3.25, y = 158.72 + t * (0.95 - 0.35 * Math.abs(u)) - 1.25 * Math.abs(u) ** 2.4 - 0.12 * g(u, 0, 0.12); q.x = x, q.y = y, q.z = rsSkinZ(x, y, H) + 0.05 + (big ? 0.5 : 0.26) * Math.sin(Math.PI * knClamp(t * 0.8 + 0.1)) * (1 - Math.abs(u) ** 5), q.shade = 0.9 + 0.16 * Math.sin(u * 30 + t * 5); });
    }
    if ((o.style ?? 9) === 9) return;
    // Hair: cropped, or grown over the ears. It rises out of the skin at its edge
    const L = o.style === 1 ? 1 : 0, deep = L ? 1.9 : 0.95; p.use("hair", hair), p.grid(68, 11, (s, t, q) => {
      const th = Math.PI + s * knTau, a = Math.abs(Math.atan2(Math.sin(th), Math.cos(th))), front = 172.6 + 0.9 * g(a, 0.62, 0.2) + 0.14 * Math.sin(a * 13 + o.face), side = L ? 159.6 : 163.2, nape = L ? 154.4 : 158.8, edge = a < 1.22 ? knMix(front, side + 3.4, knSmooth(0.74, 1.22, a)) : a < 1.42 ? knMix(side + 3.4, side, knSmooth(1.22, 1.36, a)) : a < 2.0 ? knMix(L ? side : 167.0, nape + 1.2, knSmooth(1.75, 2.0, a)) : nape, u = Math.sin(t * Math.PI / 2), y = knMix(edge + 0.12 * Math.sin(th * 23), 179.24, u), lock = Math.sin(th * 19 + y * 0.6) * 0.5 + Math.sin(th * 37 - y * 0.9) * 0.3;
      rsSkinAt(th, y, H, 0.05 + deep * knSmooth(0, 0.34, t) * (1 + 0.14 * lock), q); q.shade = 0.88 + 0.16 * lock; if (y > 172) { const v = {}, sn = Math.min(1, (y - 172) / 7.25), c = Math.sqrt(1 - sn * sn); rsSkinAt(th, 172, H, 0.05 + deep * knSmooth(0, 0.34, t) * (1 + 0.14 * lock), v); const m = 1; q.x = knMix(q.x, v.x * c, m), q.z = knMix(q.z, 0.2 + (v.z - 0.2) * c, m), q.y = 172 + (7.1 + deep) * sn; } }, { thick: L ? 0.4 : 0 });
  }
