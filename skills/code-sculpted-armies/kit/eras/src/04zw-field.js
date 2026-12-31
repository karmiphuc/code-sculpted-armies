  // ===== Eras: the battlefield round them =====
  // Cover for one man, or two side by side. Same pen as the men, all on bone 0, in cm: ground at y = 0, long side along x, the man on the side of negative z.
  // His face of it lies at z = 0. Everything goes a hand deep into the ground, for the field is never quite flat (and a man stands 3.7 cm above it).
  var rfEarthy = ["wool", 0x6f5a3e], rfMoss = [0x5a6a30, 0x6b7738, 0x4c5c2c];
  // Earth trodden up against the foot: a low bank on both sides, x from a to b, front and back so far out
  function rfBank(p, a, b, front, back, high, seed, feet = [3, 30]) {
    const n = p.far ? 8 : 26, m = p.far ? 3 : 6; for (const [z0, out] of [[feet[0] + 3, -front * 1.9], [feet[1] - 3, back * 1.9]]) { p.use("soil", 0x7d684a); const from = p.P.length / 3, keep = []; p.grid(n, m, (s, t, o) => {
      const x = a + (b - a) * s, e = Math.sin(Math.PI * knClamp(s, 0.02, 0.98)) ** 0.5, w = 0.78 + 0.22 * Math.sin(x * 0.11 + seed) + 0.12 * Math.sin(x * 0.29 + seed * 3); o.x = x + (s - 0.5) * 30 * t, o.z = z0 + out * t * w * (0.5 + 0.5 * e), o.y = high * w * e * (1 - t) ** 1.7 - 0.6 * t + (p.far ? 0 : 0.7 * Math.sin(x * 0.6 + t * 9) * (1 - t)), o.shade = 0.88 + 0.20 * Math.sin(x * 0.47 + t * 5) * Math.sin(x * 0.17 + seed); keep.push(0.98 * (1 - t ** 1.6) * Math.min(1, Math.min(s, 1 - s) * 9)); }, { flip: out > 0 });
      keep.forEach((k, v) => { p.C[(from + v) * 4 + 3] = k; }); }
  }
  function rfClod(p, x, y, z, r, hex, R, mat = "wool") { const q = R() * 9, k = 0.55 + 0.3 * R(); p.use(mat, hex), p.at(x, y, z, 0, q, 0, () => p.grid(p.far ? 5 : 8, p.far ? 3 : 5, (s, t, o) => { const a = s * knTau, b = (t - 0.5) * Math.PI, c = Math.pow(Math.cos(b), 0.7) * r * (1 + 0.16 * Math.sin(a * 3 + q) + 0.10 * Math.sin(a * 5 + b * 4)); o.x = c * Math.sin(a), o.y = r * k * Math.sin(b), o.z = c * Math.cos(a) * 0.85; })); }

  // ----- Sandbags -----
  // One bag, its long side along x, middle at zero. o: long, deep, high, torn, tone
  function rfBag(p, R, { L = 45, D = 34, H = 19, hex = 0xa89a72, torn = 0, sag = 1.4 } = {}) {
    const q = R() * 9, q2 = R() * 9, fat = 0.92 + 0.11 * R(), lean = (R() - 0.5) * 2.2, pw = 2 / 2.7, S = (v) => Math.sign(v) * Math.pow(Math.abs(v), pw), nu = p.far ? 7 : 22, nv = p.far ? 4 : 16, q3 = R() * 9, press = 0.7 + 0.8 * R();
    const at = (a, u, o, more = 0) => { // a: round it, 0 is the top; u: -1..1 along it
      const e = Math.abs(u), h = (H / 2 * Math.pow(Math.max(0, 1 - e ** 4.4), 0.55) + 1.0) * fat, d = D / 2 * 0.97 * (1 - 0.17 * e ** 5), c = S(Math.cos(a)), s = S(Math.sin(a)), lump = 1 + 0.045 * Math.sin(u * 5 + q + a) + 0.035 * Math.sin(a * 3 + q2 + u * 3);
      // the cloth is drawn together before the seam at each end
      const fold = (v) => 1 - 2 * Math.sqrt(Math.abs(Math.sin(v))); /* (a crease is narrow, what lies between two is wide) */ const pull = p.far ? 0 : -0.03 - 0.03 * knSmooth(0.42, 0.92, e) /* (creases go in, nothing stands out further than a full bag) */ - 0.075 * knSmooth(0.42, 0.92, e) * fold(a * 2.5 + q + 0.6 * Math.sin(u * 3 + q3)) * (0.6 + 0.4 * Math.sin(a * 2 + q2)) - 0.022 * press * fold(u * 3.1 + 0.9 * Math.sin(a * 1.5 + q3) + q2) * (1 - 0.6 * e);
      // earth inside is no air: it has slid, there is a hollow where somebody stood or an elbow lay
      const hollow = p.far ? 0 : 0.17 * press * Math.exp(-(((u - 0.35 * Math.sin(q3)) / 0.42) ** 2)) * Math.max(0, c) ** 2 * (0.6 + 0.4 * Math.sin(s * 3 + q));
      o.x = u * L / 2 * (1 - 0.03 * c * c), o.y = c * (h * (lump + pull - hollow) + more) - sag * u * u * 1.6 + lean * u, o.z = s * (d * (lump + pull * 0.6) + more) + 0.8 * Math.sin(u * 2 + q2);
      o.shade = (1 - 0.30 * knSmooth(0.80, 1, e)) * (1 + 0.10 * Math.sin(u * 4 + q2) * Math.sin(a * 2 + q)) * (1 + pull * 4.2) * (1 - 0.5 * hollow) * (0.70 + 0.30 * knSmooth(-0.9, 0.35, c)); return o;
    };
    const from = p.P.length / 3; p.use("linen", hex), p.grid(nu, nv, (s, t, o) => { const u = t * 2 - 1; at(s * knTau, Math.sign(u) * Math.pow(Math.abs(u), 0.72), o); });
    // Dust lies on what looks up, rain has run down and left its edge; no two are equally old
    if (!p.far) { const old = R(); rsPaint(p, from, (x, y, z) => { const n = Math.sin(x * 0.19 + q * 3) + Math.sin(z * 0.23 + x * 0.07 + q2 * 2) + 0.7 * Math.sin((x - z) * 0.41 + y * 0.3 + q3); return n > 0.95 ? [0.20 + 0.25 * old, 0xc4b48c, 1] : n < -1.0 ? [0.26 + 0.24 * (1 - old), 0x5f5338, 1] : null; }); }
    if (p.far) return;
    // The long seam on its side, sewn with a coarse thread
    { const d = Math.PI / 2 + 0.25 * Math.sin(q), k = q2 > 4.5 ? 1 : -1, o = {}; p.use("linen", rsShadeOf(hex, 0.80)), p.tube(Array.from({ length: 13 }, (_, i) => { at(k * d, -0.86 + 1.72 * i / 12, o, -0.15); return [o.x, o.y, o.z]; }), 0.42, { seg: 4 }); }
    // The seam at the end stands off as a flat ear
    for (const k of xe) p.grid(3, 1, (s, t, o) => { const z = (s - 0.5) * D * 0.72; o.x = k * (L / 2 - 0.8 + t * 3.0), o.y = 0.9 * Math.sin(z * 0.5 + q) * t - sag * 1.6 + lean * k - t * 0.9, o.z = z * (1 + 0.05 * t), o.shade = 0.9 - 0.16 * t; }, { thick: 0.7, flip: k > 0 });
    // A tear: its lips turned out, earth in it and below it
    if (torn) { const a0 = -Math.PI / 2 - 0.1, lip = (off, w, l) => (s, t, o) => { const g = Math.sin(Math.PI * s); at(a0 + (t - 0.5) * w * g + 0.10 * Math.sin(s * 9 + q), torn * 0.25 + (s - 0.5) * l, o, off); o.shade = 1; };
      p.use("linen", 0xb9ab82), p.grid(6, 2, lip(0.5, 0.95, 0.66), {}), p.use(...rfEarthy), p.grid(6, 2, lip(1.0, 0.62, 0.54), {}); }
  }
  function rfBags(p) { rfBareEarth(p, 0, -34, 165, 105, 1);
    const R = knRand(41), H = 17.2, tones = [0xa99b72, 0x9c8e66, 0x94896a, 0xb0a27a, 0x8d8160, 0xa39570];
    // Four stretchers to a course; in every second one two of them make room for headers at the ends, so that no joint lies over a joint
    for (let c = 0; c < 5; c++) {
      const odd = c % 2, row = odd ? [[-73.5, 1], [-41.5, 0], [0.5, 0], [42.5, 0], [74.5, 1]] : [[-63, 0], [-21, 0], [21.5, 0], [63.5, 0]], y = 8.4 + c * H - (c > 2 ? 0.6 : 0);
      row.forEach(([x, head], i) => {
        if (c === 4 && i === 0) return; // the top course does not reach to the left end
        const L = (head ? 36 : 44.5) + R() * 2, hex = new et(tones[R() * tones.length | 0]).multiplyScalar(c ? 1 : 0.84).getHex(), torn = c === 2 && i === 1 ? 1 : c === 3 && i === 3 ? -1 : 0, slip = c === 4 ? 1.8 : 1;
        p.on(0).at(x + (R() - 0.5) * 1.6, y + (R() - 0.5) * 0.8, 17.5 + (R() - 0.5) * 2.2 * slip + (c === 4 && i === 3 ? 3 : 0), (R() - 0.5) * 0.05, (head ? Math.PI / 2 : 0) + (R() - 0.5) * 0.10 * slip, (R() - 0.5) * 0.05 * slip + (c === 4 && i === 3 ? -0.07 : 0), () => rfBag(p, R, { L, D: head ? 25 : 33.5, H: 19.6, hex, torn: head ? 0 : torn, sag: 0.6 + R() * 1.1 }));
      });
    }
    // Earth has run out of the torn one: a thin run down the bags, a small heap at the foot
    p.on(0); if (!p.far) p.use(...rfEarthy), p.grid(4, 6, (s, t, o) => { const w = (s - 0.5) * (4.5 + 5 * t * t + 1.6 * Math.sin(t * 11)), e = Math.abs(s - 0.5) * 2; o.x = -20.5 + w + 1.6 * Math.sin(t * 5), o.y = 39 - 35 * t, o.z = 1.4 + 2.6 * e * e + 1.5 * Math.cos((o.y - 8.4) / 17.2 * knTau) * -1 - 0.6 * t, o.shade = 0.95 + 0.14 * Math.sin(s * 11 + t * 17); }, { flip: false }), p.grid(11, 4, (s, t, o) => { const a = s * knTau, r = 17 * t * (1 + 0.13 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 7)); o.x = -20 + Math.sin(a) * r, o.z = -1 + Math.cos(a) * r * 0.62, o.y = 13 * (1 - t) ** 1.2 - 2 * t + 0.6 * Math.sin(a * 5 + t * 8) * t * (1 - t) * 4, o.shade = 1.02 + 0.12 * Math.sin(a * 4 + t * 7); }, { flip: true });
    rfBank(p, -88, 88, 13, 17, 9, 2);
    for (let i = 0; i < (p.far ? 0 : 7); i++) rfClod(p, (R() - 0.5) * 170, 0.6, i % 2 ? 44 + R() * 8 : -7 - R() * 7, 1.6 + R() * 2.2, 0x5c4a34, R);
  }

  // ----- A wall of field stones, half fallen down -----
  // One stone: a block with some corners knocked off, its edges blunt with weather. Every direction goes as far as the nearest of its planes. w wide, h high, d deep
  function rfStone(p, R, w, h, d, hex) {
    const q = R() * 9, F = [];
    for (const k of xe) F.push([k, (R() - 0.5) * 0.36, (R() - 0.5) * 0.3, 1], [(R() - 0.5) * 0.16, k, (R() - 0.5) * 0.16, 1], [(R() - 0.5) * 0.16, (R() - 0.5) * 0.22, k, 1]);
    for (let i = 0; i < 5; i++) { const a = (i + R()) * 1.257, y = R() < 0.6 ? 0.75 : -0.75; F.push([Math.sin(a) * 0.8, y, Math.cos(a) * 0.7, 1.12 + R() * 0.3]); }
    p.use("leather", hex);
    // Six faces, each a sheet of its own, so its edges catch the light
    for (let e = 0; e < 3; e++) for (const k of xe) { const n = p.far ? 1 : e === 2 ? 3 : 2; p.grid(n, n, (s, t, o) => {
      const v = [0, 0, 0]; v[e] = k, v[(e + 1) % 3] = (s * 2 - 1) * k, v[(e + 2) % 3] = t * 2 - 1; const l = Math.hypot(...v), x = v[0] / l, y = v[1] / l, z = v[2] / l; let m = 0; for (const f of F) { const c = (f[0] * x + f[1] * y + f[2] * z) / f[3]; c > 0 && (m += c ** 14); }
      const r = m ** (-1 / 14) * (1 + (p.far ? 0 : 0.03 * Math.sin(x * 7 + q + y * 5) * Math.sin(z * 6 + q))); o.x = x * r * w / 2, o.y = y * r * h / 2, o.z = z * r * d / 2, o.shade = 0.94 + 0.10 * y * r + (p.far ? 0 : 0.10 * Math.sin(x * 6 + q + z * 4) + 0.05 * Math.sin(y * 9 + x * 11 + q * 2));
    }); }
  }
  function rfWall(p) { rfBareEarth(p, 0, -34, 165, 105, 2);
    const R = knRand(97), tones = [0xada698, 0x938d81, 0xbdb4a2, 0x7f7b72, 0xa8987a, 0xb3aa99, 0x8f9076, 0x9d8f78], top = (x) => x < 34 ? 90 - 0.13 * (x + 100) - 5 * Math.sin(x * 0.07 + 1) - 3 * Math.sin(x * 0.19) : 71 - 0.98 * (x - 34) + 5 * Math.sin(x * 0.31), pick = () => tones[R() * tones.length | 0];
    let y = 0, c = 0; const caps = [];
    // The core: earth and small stuff, seen as the dark between the stones
    p.on(0).use("wool", 0x5b4d3b), p.grid(p.far ? 6 : 12, 4, (s, t, o) => { const x = -96 + 188 * s, h = Math.max(4, Math.min(top(x - 9), top(x), top(x + 9)) - 26), a = [[5.5, -6], [6.5, h], [17, h + 2], [28.5, h], [29.5, -6]][Math.round(t * 4)]; o.x = x, o.y = a[1], o.z = a[0], o.shade = 0.7; });
    while (y < 86) {
      const h = [17, 15, 16, 13.5, 14.5, 12.5][c] || 12; let x = -101 + R() * 3 + (c % 2 ? 3 : 0);
      while (x < 98) {
        const w = Math.min(18 + R() * 17 - c * 0.8, 103 - x), m = x + w / 2, hh = h * (0.92 + R() * 0.14), free = top(m) - y;
        if (w > 8 && free > h * 0.45) {
          const last = top(m) - (y + h) < 6, hex = pick();
          // where the wall has given way the stones have slid
          const loose = knSmooth(30, 70, m) * (last ? 1 : 0.3);
          p.at(m + loose * (R() - 0.3) * 5, y + hh / 2 - 0.8 + 1.2 * Math.sin(m * 0.05 + c), 17.5 + (R() - 0.5) * 3 + loose * (R() - 0.5) * 6, (R() - 0.5) * 0.10 + loose * (R() - 0.5) * 0.3, (R() - 0.5) * 0.12 + loose * (R() - 0.5) * 0.7, (R() - 0.5) * 0.09 - loose * 0.22 * R(), () => rfStone(p, R, w + 0.8, hh + 1.6, 33 + R() * 4, hex)), last && caps.push([m, y + hh, w]);
        }
        x += w - 0.4;
      }
      y += h, c++;
    }
    // Small stones wedged in the joints of his side, fallen ones at the broken end
    if (!p.far) for (let i = 0; i < 11; i++) { const x = -90 + i * 13 + R() * 6, t = top(x) - 16; p.at(x, 6 + R() * Math.max(4, t - 6), 2.4, 0, 0, R(), () => rfStone(p, R, 6 + R() * 3, 4.5 + R() * 2, 7, pick())); }
    const fallen = [[86, 7, 2, 25, 15, 22, 0.5], [104, 5, 20, 22, 13, 18, 1.1], [96, 6, 40, 27, 14, 20, 2.1], [118, 4, 34, 17, 10, 14, 0.2], [72, 5, -8, 16, 11, 14, 0.9], [112, 3.5, 5, 13, 9, 12, 2.4]]; for (const [x, y, z, w, h, d, a] of p.far ? fallen.slice(0, 4) : fallen) p.at(x, y - 1, z, (R() - 0.5) * 0.4, a, (R() - 0.5) * 0.5, () => rfStone(p, R, w, h, d, pick()));
    // Moss lies on the crown, where the rain stays
    caps.forEach(([x, y, w], i) => { if (i % 3 === 1 || p.far && i % 3) return; const q = R() * 9; p.use("wool", rfMoss[i % 3]), p.at(x + (R() - 0.5) * 5, y - 0.6, 12 + R() * 12, 0, R() * 3, 0, () => p.grid(p.far ? 6 : 10, p.far ? 1 : 3, (s, t, o) => { const a = s * knTau, r = w * 0.40 * t * (1 + 0.22 * Math.sin(a * 3 + q) + 0.14 * Math.sin(a * 5 + q)); o.x = Math.sin(a) * r, o.z = Math.cos(a) * r * 0.8, o.y = 1.7 * (1 - t ** 2.2) - 1.3 * t ** 3 + (p.far ? 0 : 0.35 * Math.sin(a * 4 + t * 9)), o.shade = 0.9 + 0.2 * Math.sin(a * 3 + t * 6 + q); }, { flip: true })); });
    p.on(0), rfBank(p, -102, 96, 9, 12, 7, 5);
  }

  // ----- A fallen trunk -----
  function rfLog(p) { rfBareEarth(p, 0, -34, 165, 105, 3);
    const R = knRand(23), X = 110, mid = (x) => [27 + 1.6 * Math.sin(x * 0.021 + 0.6), 23.5 + 1.8 * Math.sin(x * 0.017)], rad = (x) => 23.4 - 0.020 * (x + X) + 3.6 * Math.exp(-(((x + X) / 24) ** 2)) + 1.0 * Math.sin(x * 0.045 + 1);
    // Bark: long plates with furrows between them that part and meet again
    const furrow = (a, x) => { const u = a * 13 + 1.5 * Math.sin(x * 0.055 + a * 2) + 0.9 * Math.sin(x * 0.13 + a * 3), v = Math.sin(x * 0.16 + Math.floor(u / Math.PI) * 2.4); return Math.min(1, Math.abs(Math.sin(u)) * 1.6) * (0.72 + 0.28 * Math.min(1, Math.abs(v) * 2.2)); };
    const skin = (a, x, o, more = 0) => { const [cy, cz] = mid(x), f = p.far ? 1 : furrow(a, x), r = rad(x) - 1.7 * (1 - f) + 0.7 * Math.sin(a * 2 + x * 0.03) + more; o.x = x, o.y = cy + Math.cos(a) * r, o.z = cz + Math.sin(a) * r, o.shade = more ? 1 : knMix(0.50, 1.06, f) * (0.93 + 0.12 * Math.sin(x * 0.07 + a * 3)); return o; };
    const ragged = (a, e) => e < 0 ? -X + 1.2 * Math.sin(a + 1) + 0.4 * Math.sin(a * 8) : X - 3 + 5 * Math.sin(a * 2 + 2) + 3.4 * Math.sin(a * 7 + 1) + 2 * Math.sin(a * 13);
    const nu = p.far ? 9 : 46, nv = p.far ? 4 : 26;
    p.on(0).use("wood", 0x7d6a52), p.grid(nu, nv, (s, t, o) => { const a = s * knTau; skin(a, knMix(ragged(a, -1), ragged(a, 1), t), o); });
    // The ends: sawn on the left, with its rings; torn off on the right, long splinters round a hollow
    p.use("wood", 0xb59a70), p.grid(p.far ? 9 : 23, p.far ? 1 : 6, (s, t, o, i, j) => { const a = s * knTau, k = p.far ? 1 - t : [0.985, 0.90, 0.88, 0.62, 0.59, 0.30, 0][j]; skin(a, ragged(a, -1), o); const [cy, cz] = mid(-X); o.x = -X + 1.2 * k * Math.sin(a + 1) + (j ? 0 : 0.3), o.y = cy + (o.y - cy) * k, o.z = cz + (o.z - cz) * k, o.shade = p.far ? 0.9 : [0.50, 0.66, 1.04, 1.0, 0.84, 0.98, 0.72][j] * (1 + 0.05 * Math.sin(a * 9)); });
    p.use("wood", 0x9a7b50), p.grid(p.far ? 9 : 23, p.far ? 1 : 4, (s, t, o) => { const a = s * knTau; skin(a, ragged(a, 1), o); const [cy, cz] = mid(X), k = 1 - t; o.x += p.far ? -6 * t : [0, 2.6 * Math.sin(a * 9), -7 + 3 * Math.sin(a * 5), -13, -17][Math.round(t * 4)], o.y = cy + (o.y - cy) * k * 0.985, o.z = cz + (o.z - cz) * k * 0.985, o.shade = [0.75, 1.1, 0.8, 0.5, 0.34][Math.round(t * 4)]; }, { flip: true });
    if (!p.far) for (let i = 0; i < 9; i++) { const a = i * 0.7 + R() * 0.4, [cy, cz] = mid(X), r = 9 + R() * 11, x = X - 10; p.tube([[x, cy + Math.cos(a) * r, cz + Math.sin(a) * r], [x + 9 + R() * 11, cy + Math.cos(a) * (r + 1), cz + Math.sin(a) * (r + 1)]], [[1.9, 1.1], [0.25, 0.2]], { seg: 4 }); }
    // Stubs of branches, each with a collar of bark and a pale break
    for (const [x, a, l, r, tilt] of [[-52, -0.55, 15, 5.4, 0.35], [18, 0.75, 21, 4.6, 0.5], [70, 2.0, 24, 5.0, -0.2], [52, -0.95, 8, 3.6, 0.2]]) {
      const [cy, cz] = mid(x), at = (d, off = 0) => [x + tilt * d + off, cy + Math.cos(a) * (rad(x) - 3 + d), cz + Math.sin(a) * (rad(x) - 3 + d)];
      p.use("wood", 0x74624c), p.tube([at(0), at(3), at(l * 0.55), at(l)], [r * 1.7, r * 1.15, r, r * 0.86], { seg: 9, cap: "" }), p.use("wood", 0xbfa273), p.tube([at(l - 0.6), at(l + 0.5), at(l + 2.6, 0.8)], [r * 0.84, r * 0.72, r * 0.2], { seg: p.far ? 5 : 8 });
    }
    // Moss along the top and down the side away from him, and three brackets of fungus
    const moss = p.far ? [[-20, 0.5, 40, 0.8]] : [[-74, 0.45, 26, 0.75], [-22, 0.25, 34, 0.62], [40, 0.62, 30, 0.85], [84, 0.1, 15, 0.45]];
    moss.forEach(([x, a, l, w], i) => { p.use("wool", rfMoss[i % 3]), p.grid(p.far ? 4 : 12, p.far ? 2 : 6, (s, t, o) => { const th = (s - 0.5) * 2, d = t * 2 - 1, edge = 1 + 0.20 * Math.sin(th * 7 + i * 2) + 0.13 * Math.sin(th * 15 + d * 3), m = Math.sqrt(Math.max(0, 1 - th * th * 0.96)); skin(a + d * w * m * edge, x + th * l, o, 1.5 * Math.pow(Math.max(0, 1 - Math.max(Math.abs(th), Math.abs(d)) ** 3), 0.5) - 0.7 + (p.far ? 0 : 0.35 * Math.sin(th * 21 + d * 13))); o.shade = 0.92 + 0.20 * Math.sin(th * 9 + d * 5 + i); }, { flip: true }); });
    if (!p.far) for (const [x, a, r] of [[-8, -1.35, 5.4], [-2, -1.62, 4.2], [-14, -1.70, 3.4]]) { const o = skin(a, x, {}, -0.6); p.use("skin", 0xc7a876), p.at(o.x, o.y, o.z, 0, 0, 0, () => p.grid(8, 2, (s, t, q) => { const b = (s - 0.5) * Math.PI; q.x = Math.sin(b) * r * t, q.z = -Math.cos(b) * r * 0.8 * t, q.y = 1.2 * (1 - t), q.shade = 0.7 + 0.35 * t; }, { thick: 1.1, flip: false })); }
    rfBank(p, -108, 106, 19, 21, 8, 7, [14, 33]);
    if (!p.far) { p.on(0).use("wood", 0x6a5946), p.tube([[-60, 2.6, 60], [-28, 4, 54], [6, 2.4, 57], [24, 3.6, 62]], [2.6, 2.3, 1.7, 0.7], { seg: 6 }), p.tube([[-28, 4, 54], [-16, 7, 64], [-2, 6, 72]], [1.5, 1.1, 0.4], { seg: 5 }); }
  }

  // ===== Effects, written against the pool of the land (view.ln.air, class LnAir in 05l-land.js) =====
  // THE SCALE: d.cm = knScaleFoot = 0.00655 tiles to a cm, so one tile is 152.7 cm, 0.1 tile is 15 cm, 1 m is 0.655 tiles. All places here are in tiles of the world.
  // How the kinds of puff move there: 0 smoke rises in a straight line, slows, leans with the wind and goes grey; 1 dust comes to rest after v / 1.6 tiles; 3 is a
  // glowing spot; 5 a sheet that lies along its flight, breaks into drops, comes to rest after v / 7 tiles and falls by 1.5 t^2; 6 a glint. Seeded, never Math.random.
  function rfSoil(air) { const l = typeof lnLooks === "object" && lnLooks[air.view?.game?.options?.map] || {}; const grey = (hex, to, k) => new et(hex).lerp(new et(to), k).getHex(); return [grey(l.mud ?? 0x54432f, 0x4c5048, 0.55), grey(l.dust ?? 0xb09a78, 0xa9adad, 0.55)]; } // (the light of the pool is warm: brown as painted comes out red there, so earth and dust are told greyer)
  // A grenade bursts at x, y, z (y a little above the ground): one flash of 0.06 s, a dark fan of earth and smoke, clods that fall back. Nothing of it lives 2 s. 44 puffs
  function rfBurst_(air, x, y, z, seed = 1) {
    const R = knRand(seed * 131 + 7), [mud, dust] = rfSoil(air), dark = new et(mud).lerp(new et(0x2a2d30), 0.45).getHex(), brown = new et(mud).multiplyScalar(0.75).getHex(), around = (i, n) => (i + R() * 0.8) / n * knTau;
    for (const [k, h, a, b] of [[3, 0.30, 1.7, 1.3], [3, 0.24, 0.9, 0.8], [6, 0.30, 1.6, 2.1], [6, 0.26, 0.9, 1.2]]) air.puff(k, x, y + h, z, 0, 0, 0, 0.07, a, b, 0xffffff, 1);
    // The fan: dark smoke shot upwards, streaks of earth in it, steep in the middle and flat outside
    for (let i = 0; i < 14; i++) { const a = around(i * 5 % 14, 14), k = (i + 0.5) / 14, up = 2.9 * (1 - k * k * 0.75) * (0.8 + 0.4 * R()), v = 0.25 + 1.15 * k; air.puff(1, x + Math.sin(a) * 0.08, y + 0.08 + 0.10 * R(), z + Math.cos(a) * 0.08, Math.sin(a) * v, up, Math.cos(a) * v, 0.9 + 0.8 * R(), 0.24, 0.62 + 0.36 * R(), i % 3 ? dark : 0x45484a, 0.80, 0.03); }
    for (let i = 0; i < 14; i++) { const a = around(i, 14), up = (i % 2 ? 6.4 : 3.8) * (0.8 + 0.4 * R()), v = up * (i % 2 ? 0.3 + 0.3 * R() : 0.9); air.puff(5, x + Math.sin(a) * 0.05, y + 0.05, z + Math.cos(a) * 0.05, Math.sin(a) * v, up, Math.cos(a) * v, 0.34 + 0.2 * R(), 0.12, 0.26 + 0.14 * R(), i % 3 ? dark : brown, 0.8, 0.035); }
    // What stays for a moment and drifts off
    for (let i = 0; i < 9; i++) { const a = around(i * 4 % 9, 9), v = 0.10 + 0.16 * R(); air.puff(i % 3 ? 1 : 0, x + Math.sin(a) * 0.16, y + 0.20 + 0.06 * i, z + Math.cos(a) * 0.16, 0.18 + Math.sin(a) * v, 0.22 + 0.22 * R(), Math.cos(a) * v, 1.9 + 0.8 * R(), 0.40, 1.15 + 0.35 * R(), i % 2 ? dust : 0x6d6c66, 0.42, 0.05); }
    for (let i = 0; i < 6; i++) { const a = around(i, 6), v = 1.3 + 0.8 * R(); air.puff(1, x + Math.sin(a) * 0.12, y + 0.18, z + Math.cos(a) * 0.12, Math.sin(a) * v, 0.12, Math.cos(a) * v, 0.8 + 0.6 * R(), 0.18, 0.66, dust, 0.6, 0.04); }
    for (let i = 0; i < 8; i++) { const a = around(i, 8), v = 2.4 + 3.6 * R(); air.puff(5, x, y + 0.08, z, Math.sin(a) * v, 6.0 + 4.0 * R(), Math.cos(a) * v, 0.95 + 0.25 * R(), 0.06 + 0.04 * R(), 0.07, i % 2 ? dark : brown, 1, 0.04); }
  }
  // In dry sand it stands up like a stalk, half a metre to a metre high, widest at the top, a thick shaded core in paler dust, or nobody sees it on pale ground; the wind takes it away while it falls. 16 puffs
  function rfSandJet(air, x, y, z, seed) {
    const R = knRand(seed * 71 + 3), sand = rfLand === "oasis" ? 0xdecfb2 : 0xbfae92, core = rfLand === "oasis" ? 0x857152 : 0x645644, high = 0.75 + 0.5 * R(), a = R() * knTau, X = Math.sin(a) * 0.16, Z = Math.cos(a) * 0.16;
    air.puff(5, x, y + 0.03, z, X, 2.2 * high, Z, 0.44, 0.09, 0.20, core, 0.95);
    for (let i = 0; i < 12; i++) { const u = (i + 0.6 * R()) / 12, in_ = i % 3 !== 2, w = 0.10 + 0.16 * u; /* (many small ones close together, each with a place and pace of its own: seven big ones in a row looked like beads) */ air.puff(1, x + (R() - 0.5) * 0.05, y + 0.08 + 0.16 * u, z + (R() - 0.5) * 0.05, X * (0.5 + 1.2 * u) + (R() - 0.5) * 0.22 * u, (0.25 + 1.30 * u) * high * (0.9 + 0.2 * R()), Z * (0.5 + 1.2 * u) + (R() - 0.5) * 0.22 * u, 0.55 + 0.35 * R() + 0.35 * u, w * 0.7, w * (1.5 + 0.8 * R()), in_ ? core : sand, (in_ ? 0.80 : 0.75) - 0.2 * u, 0.006 * i); }
    for (let i = 0; i < 2; i++) { const b = a + 2 + i * 2.4; air.puff(5, x, y + 0.03, z, Math.sin(b) * 0.55, 1.5 * high, Math.cos(b) * 0.55, 0.40, 0.025, 0.03, core, 0.9); }
    air.puff(1, x, y + 0.14, z, 0.10, 0.10, 0.05, 1.4 + 0.5 * R(), 0.20, 0.62, core, 0.30, 0.06); // (what hangs in the air)
  }
  // A round strikes the ground: a jet of earth 25 to 45 cm high and a breath of dust. 6 puffs
  function rfDirt(air, x, y, z, seed = 1) {
    if (rfLand === "oasis" || rfLand === "caldera") return rfSandJet(air, x, y, z, seed);
    const R = knRand(seed * 71 + 3), [mud, dust] = rfSoil(air), high = 0.8 + 0.5 * R(), a = R() * knTau, dark = new et(mud).multiplyScalar(0.9).getHex(), pale = new et(mud).lerp(new et(dust), 0.45).getHex();
    air.puff(5, x, y + 0.04, z, Math.sin(a) * 0.25, 1.35 * high, Math.cos(a) * 0.25, 0.36, 0.11, 0.26 * high, dark, 0.95), air.puff(5, x, y + 0.03, z, Math.sin(a + 2) * 0.6, 0.95 * high, Math.cos(a + 2) * 0.6, 0.32, 0.08, 0.20, dark, 0.9);
    for (let i = 0; i < 2; i++) { const b = a + 1.7 + i * 2.6; air.puff(5, x, y + 0.03, z, Math.sin(b) * 0.7, 2.2 * high, Math.cos(b) * 0.7, 0.46, 0.035, 0.04, dark, 1); }
    // (the pool lets dust fade where it comes near the ground, so it is born 28 cm up)
    air.puff(1, x, y + 0.18, z, 0, 0.35 * high, 0, 0.55, 0.14, 0.32, pale, 1, 0.02), air.puff(1, x, y + 0.20, z, Math.sin(a) * 0.15, 0.22, Math.cos(a) * 0.15, 0.8 + 0.25 * R(), 0.12, 0.44, dust, 0.8, 0.05);
  }
  // Back blast at the rear end of the launcher. dx, dz: the way it blows (length 1, away from the man's back), y the height of the tube. 15 puffs
  function rfBack(air, x, y, z, dx, dz, seed = 1) {
    const R = knRand(seed * 53 + 11), dust = rfSoil(air)[1];
    air.puff(6, x + dx * 0.12, y, z + dz * 0.12, 0, 0, 0, 0.06, 0.55, 0.9, 0xffffff, 1); for (let i = 0; i < 2; i++) air.puff(3, x + dx * (0.10 + 0.22 * i), y, z + dz * (0.10 + 0.22 * i), dx * 2, 0, dz * 2, 0.07, 0.46 - 0.12 * i, 0.2, 0xffffff, 1);
    for (let i = 0; i < 8; i++) { const v = 0.8 + 0.62 * i, s = (R() - 0.5) * 0.12 * v; air.puff(1, x + dx * 0.08, y, z + dz * 0.08, dx * v - dz * s, 0.16 * (R() - 0.2), dz * v + dx * s, 0.85 + 0.55 * R(), 0.13, 0.42 + 0.08 * i, 0xc9d0da, 0.80 - 0.04 * i, 0.004 * i); }
    for (let i = 0; i < 4; i++) { const v = 1.2 + 0.7 * i, s = (R() - 0.5) * 0.9; air.puff(1, x + dx * (0.25 + 0.22 * i), y - 0.62, z + dz * (0.25 + 0.22 * i), dx * v - dz * s, 0.10, dz * v + dx * s, 1.0 + 0.4 * R(), 0.16, 0.66, dust, 0.42, 0.05 + 0.03 * i); }
  }
  // Thin smoke along the way the rocket has gone since the last picture, from a to b (tiles of the world); the glow of the motor at b
  function rfTrail(air, ax, ay, az, bx, by, bz, seed = 1) {
    const R = knRand(seed * 17 + 5), l = Math.hypot(bx - ax, by - ay, bz - az), n = Math.max(1, Math.min(14, Math.round(l / 0.085)));
    for (let i = 0; i < n; i++) { const t = (i + R()) / n; air.puff(1, knMix(ax, bx, t), knMix(ay, by, t), knMix(az, bz, t), (R() - 0.5) * 0.10, 0.05 + 0.06 * R(), (R() - 0.5) * 0.10, 0.8 + 0.5 * R(), 0.12, 0.25 + 0.08 * R(), 0xd2d8e0, 0.42); }
    air.puff(3, bx, by, bz, 0, 0, 0, 0.035, 0.24, 0.16, 0xffffff, 1);
  }
  // A man is hit. x, y, z: the middle of the part of him that is hit; dx, dz: the way the round flies (length 1). Dust is knocked out of the cloth on the side
  // where it came from, 32 cm before his middle (nearer, vest and arms hide it), and a small dark mist is gone in a fifth of a second. (Kinds 0 and 1 are thinned by the pool over soldiers, 5 is not.) 5 puffs
  function rfHit(air, x, y, z, dx, dz) {
    const R = knRand(Math.round((x * 97 + z * 61) * 100)), X = x - dx * 0.21, Z = z - dz * 0.21, pale = 0xb7ab93;
    air.puff(5, X, y + 0.05, Z, -dx * 1.2, 0.9, -dz * 1.2, 0.28, 0.18, 0.44, pale, 0.9), air.puff(5, x + dx * 0.24, y + 0.06, z + dz * 0.24, dx * 1.2, 0.7, dz * 1.2, 0.26, 0.14, 0.34, pale, 0.8);
    air.puff(1, X, y + 0.16, Z, -dx * 0.35, 0.45, -dz * 0.35, 0.55 + 0.15 * R(), 0.16, 0.46, 0xc4bdae, 0.9);
    air.puff(5, X, y, Z, -dx * 1.0 - dz * 0.4, 0.35, -dz * 1.0 + dx * 0.4, 0.18, 0.08, 0.17, 0x40201c, 0.75), air.puff(5, X, y - 0.01, Z, -dx * 0.6 + dz * 0.5, 0.1, -dz * 0.6 - dx * 0.5, 0.20, 0.05, 0.11, 0x40201c, 0.6);
  }
  // ----- What a fight leaves on the ground -----
  // A shell hole: two fifths of its radius deep, scorched at the bottom, a torn rim, earth thrown out in tongues. big: its radius in cm.
  // The land is cut open under it (rfHoles, 04zw3-ruins.js), or its bottom would lie under the grass
  function rfCraterOf(p, big, seed) {
    const near = !p.far, na = near ? 72 : 30, nr = near ? 15 : 8, R = knRand(seed), ph = Array.from({ length: 6 }, () => R() * 9), dirt = p.dirt, from = p.P.length / 3, keep = [];
    p.dirt = 0.1, p.on(0).use("soil", 0x7a6240), p.grid(na, nr, (s, t, o) => { const a = s * knTau, rim = big * (1 + 0.035 * Math.sin(a * 2 + ph[4]) + 0.030 * Math.sin(a * 5 + ph[1]) + 0.022 * Math.sin(a * 13 + ph[3]) + 0.018 * Math.sin(a * 21 + ph[0])), far = 2.15 + 0.35 * Math.sin(a * 3 + ph[2]) + 0.45 * Math.max(0, Math.sin(a * 7 + ph[0])) ** 3, k = t < 0.6 ? Math.pow(t / 0.6, 0.85) : 1 + (far - 1) * (t - 0.6) / 0.4, r = rim * k, lump = near ? Math.sin(a * 9 + r * 0.21 + ph[5]) * Math.sin(r * 0.33 + a * 4) : 0;
      o.x = Math.sin(a) * r, o.z = Math.cos(a) * r, o.y = (k < 1 ? big * (-0.40 + 0.62 * k ** 2.3) : 0.35 + (big * 0.22 - 0.35) * Math.exp(-(k - 1) * 4.2) * (1 - knSmooth(1.4, far, k))) + lump * (k < 1 ? 1.6 * k : 2.2 * Math.exp(-(k - 1) * 2)) + (near ? 1.3 * Math.sin(a * 23 + r * 0.5) * Math.exp(-(((k - 1) / 0.25) ** 2)) : 0);
      o.shade = (k < 1 ? knMix(0.26, 0.74, k ** 1.6) : knMix(1.12, 0.70, knSmooth(1, 1.7, k))) * (1 + 0.15 * lump); keep.push(k < 1.05 ? 1 : Math.max(0, 1 - Math.pow((k - 1.05) / (far - 1.05), 0.8) * 1.05)); }, { flip: true });
    for (let v = 0; v < keep.length; v++) p.C[(from + v) * 4 + 3] = keep[v]; p.dirt = dirt;
    if (near) for (let i = 0; i < 30; i++) { const a = R() * knTau, r = big * (1.05 + 1.5 * R() ** 1.4); rfClod(p, Math.sin(a) * r, 0, Math.cos(a) * r, 1.1 + R() * 3.6, [0x5c4a34, 0x6f5a3e, 0x4a3b29][R() * 3 | 0], R); }
  }
  // Grass trodden down to the earth, x and z the middle of it, a and b half its length and breadth
  function rfBareEarth(p, x, z, a, b, seed, hex = 0x8a7650, most = 0.74) {
    const na = p.far ? 16 : 28, nr = p.far ? 4 : 7, from = p.P.length / 3, keep = [], dirt = p.dirt; p.dirt = 0.1; p.on(0).use("soil", hex), p.grid(na, nr, (s, t, o) => { const e = s * knTau, w = 1 + 0.16 * Math.sin(e * 3 + seed) + 0.10 * Math.sin(e * 5 + seed * 2); o.x = x + Math.sin(e) * a * t * w, o.z = z + Math.cos(e) * b * t * w, o.y = 0.55 - 0.4 * t * t, o.shade = 0.85 + 0.12 * Math.sin(e * 2 + t * 5); keep.push(most * (1 - t ** 2.2)); }, { flip: true });
    for (let v = 0; v < keep.length; v++) p.C[(from + v) * 4 + 3] = keep[v]; p.dirt = dirt;
  }
  function rfTrodden(p) { rfBareEarth(p, 0, 0, 190, 120, 3); }
  function rfPath(p) { rfBareEarth(p, 0, 0, 62, 330, 7, 0x8a7650, 0.66); }
  function rfCrater(p) { rfCraterOf(p, 70, 5); }
  function rfCraterBig(p) { rfCraterOf(p, 96, 17); }
  function rfCraterSmall(p) { rfCraterOf(p, 38, 29); }
  // Three beams of angle iron, bolted crosswise: no vehicle goes over it
  function rfHedgehog(p) {
    const near = !p.far, L = 74, c = [0, 46, 0]; for (const [i, d] of [[0.80, 0.55, 0.24], [-0.62, 0.56, 0.55], [-0.12, 0.60, -0.79]].entries()) { const q = (t) => c.map((v, j) => v + d[j] * t); p.on(0).use("steel", 0x5a4a3d); p.tube([q(-L), q(L)], near ? [[5.6, 1.1]] : [[6.4, 2.6]], { seg: 4, cap: "bt", up: [0.3, 0, 1] }), near && (p.use("steel", 0x6e5442), p.tube([q(-L), q(L)], [[1.1, 5.6]], { seg: 4, cap: "bt", up: [0.3, 0, 1] })); }
    p.use("steel", 0x4a3f38), p.box(0, 46, 0, 17, 17, 3.2); if (near) { p.use("steel", 0x8b7a68); for (const x of [-5, 5]) for (const y of [41, 51]) p.ball(x, y, 2.4, 1.3, 1.3, 0.9, 6, 4); } rfBareEarth(p, 0, 0, 44, 40, 6);
  }
  // Boxes of ammunition: wood with rope handles, one open, a steel can beside them
  function rfCrates(p) {
    const near = !p.far, box = (w, h, d, hex, lid = 1) => { p.use("wood", hex), p.box(0, h / 2, 0, w, h, d); if (!near) return; p.use("wood", 0x6f6a45); for (const k of xe) p.box(k * w * 0.36, h / 2, 0, 5, h + 0.8, d + 1.6); p.use("steel", 0x8d9499); for (const k of xe) p.box(k * w * 0.18, h * 0.72, d / 2 + 0.5, 2.6, 4.4, 0.7); p.use("linen", 0xb39a62); for (const k of xe) p.tube([[k * (w / 2), h * 0.62, -6], [k * (w / 2 + 3), h * 0.42, -4], [k * (w / 2 + 3), h * 0.42, 4], [k * (w / 2), h * 0.62, 6]], 0.9, { seg: 5, cap: "" }); p.use("bone", 0xd8cfa8), p.box(-w * 0.02, h * 0.42, d / 2 + 0.15, w * 0.24, 2.0, 0.2), p.box(-w * 0.05, h * 0.26, d / 2 + 0.15, w * 0.16, 1.4, 0.2); };
    p.on(0).at(0, -1, 0, 0, 0.06, 0, () => box(82, 25, 36, 0x77774f)), p.at(-4, 24, 1, 0, -0.10, 0, () => box(78, 23, 34, 0x6c6e48)), p.at(70, -1, 9, 0, 0.7, 0, () => { p.use("steel", 0x565c3c), p.box(0, 9, 0, 28, 18, 14), p.box(0, 18.6, 0, 29, 1.8, 15); if (near) p.use("steel", 0x9b9d94), p.tube([[-6, 19.4, 0], [-6, 22, 0], [6, 22, 0], [6, 19.4, 0]], 0.7, { seg: 5, cap: "" }), p.use("bone", 0xe0c23a), p.box(0, 10, 7.2, 15, 2.2, 0.3); });
  }
  // Spent brass and an empty magazine where a man has lain and fired
  function rfBrass(p) { if (p.mass) return p.use("wool", 0x6b5539).on(0).box(0, -4, 0, 1, 1, 1); const R = knRand(61), n = p.far ? 14 : 46; for (let i = 0; i < n; i++) { const a = R() * knTau, r = 4 + 44 * R() ** 0.7, turn = R() * 7; p.on(0).at(Math.sin(a) * r, 0.9, Math.cos(a) * r, 0, turn, 0, () => { p.use("brass", R() < 0.5 ? 0xc79a3c : 0xa87f35), p.tube([[-2.2, 0, 0], [1.3, 0, 0], [2.0, 0, 0]], [0.62, 0.62, 0.42], { seg: p.far ? 4 : 6, cap: "bt" }); }); } p.use("bone", 0x33373a), p.at(18, 1.4, -12, 0, 0.8, 0, () => p.box(0, 0, 0, 15, 2.6, 6)); }
