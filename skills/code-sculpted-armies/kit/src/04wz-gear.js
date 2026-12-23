  // ===== Gear from the wardrobe's side =====
  // New versions of a few builders of 04w-arms.js and 04wh-horse.js: shafts of one size in all levels, ostrich plumes, shields
  // with planks behind them, breast plates of horses with an edge. They keep their names and options, so the books do not change.

  // How thick gear is drawn is decided in 04z (knGrown) and is the same in all levels, so a shaft has one size here
  knHaft = function (p, a, b, r = 1.35, hex = knPot.ash, n = 2) { r *= 1.15, p.use("wood", hex), p.tube(Array.from({ length: n + 1 }, (_, i) => [0, knMix(a, b, i / n), 0]), [[r * 0.92, r * 1.1]], { seg: 6 }); };
  knSocket = function (p, a, b, r = 1.7, hex = knPot.iron) { r *= 1.12, p.use("steel", hex), p.tube([[0, a, 0], [0, b, 0]], [r, r * 0.8], { seg: 6 }); };

  // ----- Ostrich plumes -----
  // One soft body that rises, turns over and falls behind the head. Flat barbs stand off it everywhere, so its edge is ragged and
  // light shines on their ends. at: where it is fixed, len: its length, wide: half its breadth, tip: the colour of some of the ends.
  function knOstrich(p, { at = [0, 184, -2], len = 21, wide = 6, hex = 1, dye = 1, tip = null, flutter = 0.05, rise = 1 } = {}) {
    // A pale feather lies behind and under the dyed one
    if (tip !== null) knOstrich(p, { at: [at[0] - wide * 0.28, at[1] - 0.6, at[2] - 1.6], len: len * 0.92, wide: wide * 0.82, hex: tip, dye: 0, flutter, rise: rise * 0.70 }), at = [at[0] + wide * 0.22, at[1], at[2]];
    const S = [[0, 0], [0.30, -0.02], [0.54 * rise, -0.18], [0.60 * rise, -0.46], [0.44 * rise, -0.74], [0.17, -0.94], [-0.14, -1.04]].map(([y, z]) => [y * len * 1.12, z * len * 1.12]), n = S.length - 1, r = knRand(Math.round(len * 13 + wide * 7));
    // Its middle line (Catmull-Rom), the way it goes and the way up from it
    const line = (t) => { const x = knClamp(t) * n, k = Math.min(n - 1, x | 0), u = x - k, a = S[Math.max(0, k - 1)], b = S[k], c = S[k + 1], d = S[Math.min(n, k + 2)], f = (i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * u + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * u * u + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * u * u * u); return [f(0), f(1)]; };
    const way = (t) => { const a = line(t - 0.03), b = line(t + 0.03), y = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(y, z) || 1; return [y / l, z / l]; };
    const fat = (t) => knMix(0.22, 1, knStep(0.02, 0.36, t)) * (1 - 0.50 * knStep(0.72, 1.02, t)), rip = (a, t) => 0.10 * Math.sin(a * 5 + t * 8) + 0.07 * Math.sin(a * 9 - t * 15 + 1);
    const spot = (a, t, k, o) => { const [y, z] = line(t), [ty, tz] = way(t), w = wide * fat(t) * k * (1 + rip(a, t)), h = w * 0.58, c = Math.cos(a) * h; o.x = at[0] + Math.sin(a) * w, o.y = at[1] + y - tz * c, o.z = at[2] + z + ty * c; return o; };
    p.use("plume", hex, dye), p.with({ flutter }, () => p.grid(p.seg(11, 7), p.far ? 6 : 10, (s, t, o) => { const a = s * knTau + Math.PI; spot(a, t, t > 0.99 ? 0.25 : 0.92, o), o.shade = (0.72 + 0.26 * t) * (1 + 0.9 * rip(a, t)) * (0.88 + 0.12 * Math.cos(a)); }));
    const N = p.level === 0 ? 8 : p.far ? 26 : 110, q = {};
    p.hang(4, () => p.with({ flutter }, () => {
      for (let i = 0; i < N; i++) {
        const t = 0.06 + 0.94 * Math.pow((i + r()) / N, 0.85), a = i * 2.39996 + r(), [ty, tz] = way(t), l = len * (0.10 + 0.12 * r()) * (p.far ? 1.2 : 1), w = (p.far ? 1.9 : 0.85) * (0.7 + 0.5 * r()) * Math.min(1.3, len / 22);
        spot(a, t, 0.84, q);
        // Out from the body, along the plume, and down with their own weight
        const sn = Math.sin(a), cs = Math.cos(a), ux = sn * 0.66, uy = -tz * cs * 0.5 + ty * 0.75, uz = ty * cs * 0.5 + tz * 0.75, X = [cs, tz * sn, -ty * sn], m = Math.hypot(...X) || 1;
        p.grid(1, p.far ? 2 : 3, (s, v, o) => { const f = (s - 0.5) * 2 * w * (1 - v ** 1.8) + (s - 0.5) * 0.08; o.x = q.x + ux * l * v + X[0] / m * f, o.y = q.y + uy * l * v - l * (0.16 + 0.42 * t) * v * v + X[1] / m * f, o.z = q.z + uz * l * v + X[2] / m * f, o.shade = (0.80 + 0.18 * t) * (0.92 + 0.42 * v); });
      }
    }));
  }
  knPlume = function (p, y = 184, z = -2, { hex = 1, dye = 1, len = 21, wide = 6, tip = null } = {}) { p.on(25), knOstrich(p, { at: [0, y, z], len, wide: wide * (0.66 + len / 50), hex, dye, tip }); };

  // ----- Shields: a painted face, boards behind it, a pale rim of rawhide that draws the outline -----
  Object.assign(knPot, { rawhide: 0xb59a6c, board: 0x7a5c38 });
  // The back: boards side by side and two battens across. spot(s, t, o) gives the face, down how far behind it the back lies
  function knBoards(p, spot, nu, nv, down = 1.5, bars = [0.30, 0.72]) {
    // Hide is glued over the boards and painted in the plain colour of the realm, worn pale where the arm rubs: from behind too he has a side
    p.on(22).use("leather", 1, 1), p.grid(nu, nv, (s, t, o) => { spot(s, t, o), o.z -= down, o.u = o.x, o.v = o.y, o.shade = 0.66 + 0.24 * Math.exp(-(((s - 0.5) / 0.22) ** 2) - (((t - 0.55) / 0.25) ** 2)); }, { flip: true });
    const at = (s, t) => { const o = {}; spot(s, t, o); return [o.x, o.y, o.z - down]; };
    if (!p.far) p.use("leather", 0.42, 1), [0.27, 0.5, 0.73].forEach((s) => p.tube([0.03, 0.25, 0.5, 0.75, 0.97].map((t) => at(s, t)), [[0.32, 0.2]], { seg: 4, cap: "", up: [0, 0, 1] }));
    p.use("wood", knPot.oak), bars.forEach((t) => p.tube((p.far ? [0.05, 0.5, 0.95] : [0.05, 0.25, 0.5, 0.75, 0.95]).map((s) => at(s, t)), [[1.7, 0.9]], { seg: 4, up: [0, 0, 1] }));
  }
  knShieldPlate = function (p, { h, up, width, curve = 0.012, realm = 0, picture = 0, rim = "leather", rimHex = 0, keep = 1, z = 6 }) {
    const nu = p.far ? 4 : 8, nv = p.far ? 5 : 10, W = Math.max(...Array.from({ length: 20 }, (_, i) => width(i / 19))), spot = (s, t, o) => { const w = width(t), x = (s * 2 - 1) * w; o.x = x, o.y = up - h * (1 - t), o.z = z - curve * x * x; };
    p.on(22).with({ mat: knMat.painted, col: [keep, keep, keep], dye: 1 }, () => p.grid(nu, nv, (s, t, o) => { spot(s, t, o), o.u = (picture + 0.5 + o.x / W * 0.47) / 4, o.v = (realm + 0.98 - 0.96 * t) / 8; }));
    knBoards(p, spot, nu, nv);
    if (!rim) return;
    p.use(rim, rimHex === knPot.dark || !rimHex ? knPot.rawhide : rimHex === knPot.iron ? knPot.bright : rimHex);
    const line = [], o = {}, put = (s, t) => (spot(s, t, o), line.push([o.x, o.y, o.z - 0.7]));
    for (let i = 0; i <= 8; i++) put(1, i / 8);
    for (let i = 1; i < 6; i++) put(1 - i / 6, 1);
    for (let i = 8; i >= 0; i--) put(0, i / 8);
    // A shield with a broad foot has its rim there too, from corner to corner
    if (width(0) > 4) for (let i = 1, n = p.far ? 2 : 6; i <= n; i++) put(i / n, 0); else line.push([0, up - h, z - 0.7]);
    p.tube(line, [[1.35, 1.5]], { seg: 5, up: [0, 0, 1], cap: "" });
  };
  knShield.round = function (p, c, r, { R = 33, boss = 1, hex = knPot.iron, rim = 0, rimHex = 0 } = {}) {
    const n = p.far ? 12 : 22, disc = (s, t, o) => { const a = -s * knTau, q = 0.02 + 0.98 * (1 - t); o.x = Math.cos(a) * R * q, o.y = Math.sin(a) * R * q, o.z = 9.5 - 5 * q * q; return [a, q]; };
    p.on(22).with({ mat: knMat.painted, col: [1, 1, 1], dye: 1 }, () => p.grid(n, p.far ? 2 : 4, (s, t, o) => { const [a, q] = disc(s, t, o); o.u = (0.5 + Math.cos(a) * q * 0.48) / 4, o.v = (r + 0.5 - Math.sin(a) * q * 0.48) / 8; }, { flip: true }));
    // Behind: upright boards, two battens, the rim turned over the edge
    p.use("leather", 1, 1), p.grid(n, p.far ? 1 : 2, (s, t, o) => { const [, q] = disc(s, t, o); o.z -= 1.4, o.u = o.x, o.v = o.y, o.shade = 0.66 + 0.24 * Math.exp(-((q / 0.4) ** 2)); });
    const back = (x, y) => [x, y, 9.5 - 5 * (x * x + y * y) / R / R - 1.6];
    if (!p.far) p.use("leather", 0.42, 1), [-0.62, -0.31, 0, 0.31, 0.62].forEach((x) => { const e = Math.sqrt(1 - x * x) * R * 0.96; p.tube([-1, -0.5, 0, 0.5, 1].map((y) => back(x * R, y * e)), [[0.32, 0.25]], { seg: 4, cap: "", up: [0, 0, 1] }); });
    p.use("wood", knPot.oak); for (const y of [-0.5, 0.5]) { const e = Math.sqrt(1 - y * y) * R * 0.94; p.tube((p.far ? [-1, 0, 1] : [-1, -0.5, 0, 0.5, 1]).map((x) => back(x * e, y * R)), [[1.7, 0.9]], { seg: 4, up: [0, 0, 1] }); }
    p.use(rim || "leather", rimHex || knPot.rawhide), p.tube(Array.from({ length: p.far ? 13 : 25 }, (_, i) => { const q = i / (p.far ? 12 : 24) * knTau; return [Math.cos(q) * R, Math.sin(q) * R, 4]; }), [[1.4, 1.7]], { seg: 5, cap: "", up: [0, 0, 1] });
    boss && knBoss(p, 9, R > 30 ? 8.5 : 5.6, hex);
    if (!p.far) p.use("steel", knPot.iron), Array.from({ length: 10 }, (_, i) => { const a = i / 10 * knTau; p.ball(Math.cos(a) * R * 0.86, Math.sin(a) * R * 0.86, 6.2, 0.9, 0.9, 0.7, 5, 3); });
  };

  // ----- Horses -----
  {
    const bard = knBard;
    knBard = function (p, q = {}) {
      bard(p, { ...q, chest: 0, plume: 0 });
      (q.chest ?? 1) && knBreastPlate(p, q); // knTack says false under a full cloth
      if (q.plume) { const [y, z] = knHeadAt(-2, 9); p.on(knH.head), knOstrich(p, { at: [0, y - 1, z], len: 24, wide: 5, tip: q.tip ?? knPot.white }); }
    };
  }
  // The plate before a horse's breast: hung from the withers, its ends rounded and buckled to a strap that runs back to the saddle
  function knBreastPlate(p, { breed = "destrier", hex = knPot.steel, trim = knPot.brass, japan = 0 } = {}) {
    knHorsePen(p, breed);
    const B = knBody(breed, p.far).f, f = B, A = 1.62, bone = (x, y) => [knH.fore, x > 0 ? knH.clothFL : knH.clothFR, knStep(112, 98, y)], steel = japan ? "kozane" : "steel";
    const tall = (a, t) => { const e = Math.pow(knClamp(Math.abs(a) / A), 3.4), low = knMix(96 + 5 * Math.abs(Math.sin(a)), 114, e), top = knMix(137 - 2 * Math.abs(Math.sin(a)), 126, e); return knMix(low, top, t); };
    const at = (a, t, off) => { const y = tall(a, t), r = knSurf(f, 0, y, 45, Math.sin(a), 0, Math.cos(a), 46) + knMix(5.4, 3.4, t) - 1.6 * Math.pow(Math.abs(a) / A, 6) + 2.8 * Math.sin(a) ** 4 + 2.6 * Math.exp(-(((Math.abs(a) - 0.62) / 0.34) ** 2)) + off + 1.4 * Math.exp(-((a / 0.10) ** 2)); return [Math.sin(a) * r, y, 45 + Math.cos(a) * r]; };
    p.on(bone).use(steel, hex, japan), p.grid(p.seg(18, 9), p.far ? 2 : 5, (s, t, o) => { [o.x, o.y, o.z] = at((s * 2 - 1) * A, t, 0); }, { thick: 1.3 });
    // A rolled edge of leather, and a line of brass inside it
    const m = p.far ? 5 : 9, ring = (off, k = 1) => { const L = []; for (let i = -m; i <= m; i++) L.push(at(i / m * A, 0.5 - 0.5 * k, off)); L.push(at(A, 0.5, off)); for (let i = m; i >= -m; i--) L.push(at(i / m * A, 0.5 + 0.5 * k, off)); L.push(at(-A, 0.5, off), at(-A, 0.5 - 0.5 * k, off)); return L; };
    p.use(japan ? "gild" : "leather", japan ? trim : knPot.leather), p.tube(ring(0.1), [[1.5, 1.2]], { seg: 5, cap: "" });
    if (!p.far && !japan) p.use("brass", trim), p.tube(ring(0.5, 0.84), 0.5, { seg: 4, cap: "" });
    // Straps back to the saddle
    for (const k of xe) { const L = [0.98, 1.15, 1.34, 1.5, 1.6].map((c) => { const a = k * c * A, past = Math.max(0, Math.abs(a) - Math.PI / 2), b = k * Math.min(Math.PI / 2, Math.abs(a)), y = 120 + past * 12, r = knSurf(B, 0, y, 45, Math.sin(b), 0, Math.cos(b), 50) + 2.2; return [Math.sin(b) * r, y, 45 + Math.cos(b) * r - past * 40]; }); p.on(knSkinBone).use("leather", knPot.dark), p.tube(L, [[0.6, 1.9]], { seg: 4, cap: "", up: [0, 1, 0] }), p.use("brass", trim), p.far || p.box(...at(k * A * 0.985, 0.5, 1.2), 2.2, 4.4, 4.4); }
    const q = at(0, 0.5, -1); p.on(knH.fore).use(japan ? "gild" : "brass", trim), p.ball(...q, 4.4, 4.4, 1.9, 10, 4);
  }
  // Away from the camera a sheet has one face, and it must look outwards: a face seen from behind is dark. The builders of
  // tack count on two faces, so the pen of the coarse levels turns their sheets by the slope of the body they lie on (04z).
  function knFacing(p, field, fn) { const old = p.outward; p.outward = field; try { return fn(); } finally { p.outward = old; } }
  {
    const saddle = knSaddle, bard = knBard, bridle = knBridle, tassels = knTassels, trapper = knTrapper, camel = knCamel, plate = knBreastPlate;
    const on = (p, breed, fn) => knFacing(p, knBody(breed, p.far).f, fn);
    knSaddle = (p, q = {}) => on(p, q.breed || "courser", () => { saddle(p, q), p.level === 1 && q.cloth !== 0 && q.trim !== 0 && !q.fur && knClothRim(p, q); });
    knBard = (p, q = {}) => on(p, q.breed || "destrier", () => bard(p, q));
    knBridle = (p, f, q) => knFacing(p, f, () => bridle(p, f, q));
    knTassels = (p, q = {}) => on(p, q.breed || "steppe", () => tassels(p, q));
    knTrapper = (p, q = {}) => on(p, q.breed || "destrier", () => { trapper(p, q), p.level === 1 && q.neck !== 0 && knNeckRim(p, q), p.level && q.neck !== 0 && knNeckBadge(p, q); });
    knCamel = (p, q) => knFacing(p, knCamelBody(p.far).f, () => camel(p, q));
  }
  // The light borders of the saddle cloth and of the hood of the neck, in the level of play too: they are what makes the cloth rich
  function knClothRim(p, { breed = "courser", long = 0, realm = 0 }) {
    const skin = knBody(breed, p.far).f, L = long ? 2.75 : 1.95, z0 = long ? -40 : -36, z1 = 23, V = (o, q, t) => (o.u = (3 + 0.03 + 0.94 * ((q * 1.99) % 1)) / 4, o.v = (realm + 0.42 + 0.16 * t) / 8), lay = (s, t, o) => knOver(skin, knMix(z0, z1, t), knMix(-L, L, s), 2.6, o);
    p.on(knClothBone).use("arms", 1, 1);
    for (const e of [0, 1]) p.grid(4, 1, (s, t, o) => { lay(e ? 1 - 0.055 * (1 - t) : 0.055 * (1 - t), e ? 1 - s : s, o), V(o, s, t); }, { flip: true });
    for (const [a, b] of [[0, 0.36], [0.64, 1]]) p.grid(5, 1, (s, t, o) => { lay(knMix(a, b, s), t * 0.12, o), V(o, s, t); }, { flip: true });
  }
  function knNeckRim(p, { breed = "destrier", realm = 0, hex = 1 }) {
    const f = knBody(breed, p.far).f, R = [[155, 24, 104, 82, 9.0], [160, 33, 116, 82, 9.6]], nc = 14;
    const at = (s, j, o, more) => {
      const [a, b, c, d, off] = R[j], h = Math.hypot(a - c, b - d) / 2, uy = (a - c) / 2 / h, uz = (b - d) / 2 / h, w = (s * 2 - 1) * Math.PI, cs = Math.cos(w), sn = Math.sin(w), hang = knStep(-0.2, -1, cs) * (1 - j / 8) * (3 + 2 * Math.sin(j * 2.4));
      const oy = (a + c) / 2, oz = (b + d) / 2, l = Math.hypot(cs * h, sn * h * 0.62), r = knSurf(f, 0, oy, oz, sn * 0.62 * h / l, uy * cs * h / l, uz * cs * h / l, 52) + off + hang + more + 5.2 * knStep(0.8, -0.2, cs) * knStep(5 / 8, 1 / 8, j / 8) + 1.2 * Math.max(0, cs) ** 4 + 0.5 * Math.abs(sn);
      o.x = sn * 0.62 * h / l * r, o.y = oy + uy * cs * h / l * r, o.z = oz + uz * cs * h / l * r;
    };
    p.on((x, y, z) => z > 40 && y < knHem ? [knH.clothFR, knH.clothFL, knStep(-9, 9, x)] : knMountNeck(x, y - 16 * knStep(50, 74, z) * knStep(152, 124, y), z)).use("arms", hex, 1);
    p.grid(nc, 1, (s, t, o) => { const a = {}, b = {}; at(s, 0, a, 1.1), at(s, 1, b, 1.1); const e = t * 0.75 - 0.08; o.x = knMix(a.x, b.x, e), o.y = knMix(a.y, b.y, e), o.z = knMix(a.z, b.z, e), o.u = (3 + 0.03 + 0.94 * ((s * 4.99) % 1)) / 4, o.v = (realm + 0.58 - 0.16 * t) / 8; }, { flip: true });
  }
  // The arms of the realm on both sides of the hood, turned a little to the front, so a knight who comes at you is not a plain sheet
  function knNeckBadge(p, { breed = "destrier", realm = 0, hex = 1 }) {
    const f = knBody(breed, p.far).f, R = [[160, 33, 116, 82, 9.6], [165, 42, 126, 82, 8.0], [172.5, 50, 136, 84.5, 4.8], [181, 59, 147, 88, 3.5], [190, 68, 157, 91.5, 3.2]], N = 4;
    const ring = (w, j, more) => {
      const [a, b, c, d, off] = R[j], h = Math.hypot(a - c, b - d) / 2, uy = (a - c) / 2 / h, uz = (b - d) / 2 / h, cs = Math.cos(w), sn = Math.sin(w), t = (j + 1) / 8, hang = knStep(-0.2, -1, cs) * (1 - t) * (3 + 2 * Math.sin((j + 1) * 2.4));
      const oy = (a + c) / 2, oz = (b + d) / 2, l = Math.hypot(cs * h, sn * h * 0.62), r = knSurf(f, 0, oy, oz, sn * 0.62 * h / l, uy * cs * h / l, uz * cs * h / l, 52) + off + hang + more + 5.2 * knStep(0.8, -0.2, cs) * knStep(5 / 8, 1 / 8, t) + 1.2 * Math.max(0, cs) ** 4 + (0.9 * (1 - t) + 0.5) * Math.abs(sn);
      return [sn * 0.62 * h / l * r, oy + uy * cs * h / l * r, oz + uz * cs * h / l * r];
    };
    p.on(knMountNeck).use("arms", hex, 1);
    for (const k of xe) p.hang(2, () => p.grid(p.far ? 3 : 8, p.far ? 3 : 8, (s, t, o) => {
      const w = k * 1.42 + (s - 0.5) * 1.30, j = knMix(0.5, 3.7, t), i = Math.min(N - 1, Math.floor(j)), a = ring(w, i, 1.0), b = ring(w, i + 1, 1.0), e = j - i, U = (s - 0.5) * 0.76 + k * (t - 0.5) * 0.65, V = (t - 0.5) * 0.76 - k * (s - 0.5) * 0.65; // upright to the ground, not to the neck
      [o.x, o.y, o.z] = a.map((q, m) => knMix(q, b[m], e)), o.u = (6.5 + U * 0.46) / 4, o.v = (realm + 0.266 - V * 0.35) / 8;
    }, { flip: true }));
  }

  // Cut short and tied in tufts, as on the horses of the East
  function knTufts(p, f, c, breed) {
    const crest = (s) => { const y = knMix(133, 197, s), z = knMix(43, 96, s), r = knSurf(f, 0, y, z, 0, 0.604, -0.797, 46); return [y + 0.604 * r, z - 0.797 * r]; }, n = p.far ? 8 : 26;
    p.use("hair", c.mane, 0).on(knMountNeck);
    for (const k of xe) p.grid(n, 2, (s, t, o, i) => { const [y, z] = crest(0.10 + 0.88 * s), h = (5.6 + 1.5 * (i % 2) + 0.8 * Math.sin(s * 47)) * (0.45 + 0.55 * knStep(0, 0.12, s)) * (1 - 0.3 * knStep(0.9, 1, s)); o.x = k * (t === 1 ? 0 : t ? 1.2 : 2.1), o.y = y - 1.2 + h * t * 0.72, o.z = z + 0.8 - h * t * 0.66, o.shade = 0.75 + 0.35 * t; }, { flip: k < 0 });
  }
  // A mane as before; the forelock falls between the eyes as one slim lock to one side. kind + 10: none, a face plate covers it.
  {
    const mane = knMane, lock = knLock;
    let quiet = false;
    knLock = (p, ...a) => quiet && p.bone?.[0] === knH.head ? p : lock(p, ...a);
    knMane = (p, f, c, kind, breed) => {
      if (kind % 10 === 2) return knTufts(p, f, c, breed);
      quiet = true;
      try { mane(p, f, c, kind % 10, breed); } finally { quiet = false; }
      if (kind > 9) return;
      p.on(knH.head).use("hair", c.mane, 0);
      const [y, z] = knHeadAt(-1, 9), n = p.far ? 1 : 5;
      for (let i = 0; i < n; i++) { const e = p.far ? 0 : i / 4 - 0.5, len = p.far ? 17 : [12, 17, 19, 15, 10][i]; knLock(p, f, [e * 3.4, y, z], (t) => [0.16 + e * 0.12 + 0.06 * Math.sin(t * 5 + i), -0.77, 0.64], len, p.far ? 1.7 : 1.05 - Math.abs(e) * 0.5, { off: 0.5 + (i % 2) * 0.25, n: p.far ? 2 : 5, across: [1, 0, 0], flutter: 0.03, lift: 0.7, shade: 0.92 + 0.12 * (i % 2) }); }
    };
  }

  // ----- The elephant's great cloth: one woven sheet a side, badge and border in the weave, falling in folds -----
  knElephantTack = function (p, f, tower, realm) {
    const g = f.trunk, z0 = -80, z1 = 52, L = 2.5, D = 62, nz = p.far ? 11 : 30, na = p.far ? 7 : 14;
    // How far the cloth swings out at z when it hangs free: soft folds, deeper towards the hem
    const fold = (z, k) => 2.6 * Math.sin(z * 0.30 + k) + 1.5 * Math.sin(z * 0.53 + 2 * k + 1), lay = (z, a, k, o, more = 0) => { const d = knStep(1.05, L, a), e = fold(z, k) * d; knOver(g, z, k * a, 2.6 + more + 1.2 * d, o, 172, D); o.x += k * e, o.y -= 2.2 * d * d * Math.sin(z * 0.16 + k), o.z += 1.4 * d * Math.cos(z * 0.30 + k); return e; };
    p.on(knTrunkBone).use("arms", 1, 1);
    for (const k of xe) knFacing(p, f, () => p.grid(nz, na + 1, (s, t, o, i, j) => {
      // The last row is the hem, turned in: it shows how thick the cloth is
      const hem = j > na, a = hem ? L : j / na * L, z = knMix(z0, z1, s), e = lay(z, a, k, o);
      hem && (o.x -= k * 2.6, o.y += 0.8), o.shade = hem ? 0.55 : (1 + knClamp(e * 0.055, -0.20, 0.12)), o.flutter = 0.05 * Math.max(0, a - 1.5);
      // A window of the picture of the horse's flank: the badge on the quarter, the net round it, the border at the hem
      const down = a < 1.62 ? a * 46 : 74.5 + (a - 1.62) * D, all = 74.5 + (L - 1.62) * D;
      o.u = (7 + knClamp((158 + (s - 0.5) * 104) / 212, 0.004, 0.996)) / 4, o.v = (realm + knClamp(0.985 - (all - down) / 1.12 / 137, 0.01, 0.985)) / 8;
    }, { flip: k < 0 }));
    // Cords along the front and the hind edge, tassels at the hem
    p.use("gild", knPot.gold);
    for (const z of [z0, z1]) p.tube(Array.from({ length: p.far ? 9 : 25 }, (_, i, q) => { const a = (i / (p.far ? 8 : 24) * 2 - 1) * L, o = {}; lay(z, Math.abs(a), Math.sign(a) || 1, o, 0.3); return [o.x, o.y, o.z]; }), [[1.3, 1.1]], { seg: 5, cap: "", up: [0, 0, 1] });
    p.use("plume", knPot.gold);
    for (const k of xe) for (let i = 0; i < (p.far ? 5 : 10); i++) { const o = {}; lay(knMix(z0 + 5, z1 - 5, i / (p.far ? 4 : 9)), L, k, o); p.with({ flutter: 0.06 }, () => p.loft([[o.y - 13, 2.8, 2.8, 2.8, o.z, o.x], [o.y - 4, 2.1, 2.1, 2.1, o.z, o.x], [o.y + 1, 0.9, 0.9, 0.9, o.z, o.x]], { seg: 6 })); }
    // Brow cloth and browband
    p.on(knH.head).use("arms", 1, 1), knFacing(p, f, () => p.grid(p.far ? 4 : 8, p.far ? 3 : 7, (s, t, o) => { const y = knMix(190, 236, t), a = (s - 0.5) * 1.5 * (0.55 + 0.45 * t), r = knSurf(f, 0, y, 100, Math.sin(a), 0, Math.cos(a), 60) + 1.6; o.x = Math.sin(a) * r, o.y = y, o.z = 100 + Math.cos(a) * r, o.u = (0.05 + 0.9 * s) / 4, o.v = (realm + 0.95 - 0.9 * t) / 8; }, { flip: false }));
    p.use("gild", knPot.gold); { const y = 236; p.tube(Array.from({ length: 13 }, (_, i) => { const a = (i / 6 - 1) * 1.7, r = knSurf(f, 0, y - Math.abs(a) * 6, 100, Math.sin(a), 0, Math.cos(a), 60) + 1.4; return [Math.sin(a) * r, y - Math.abs(a) * 6, 100 + Math.cos(a) * r]; }), [[1.0, 1.8]], { seg: 5, up: [0, 1, 0] }); }
    // Girths round the belly
    p.use("leather", knPot.dark); for (const z of [30, -52]) p.on(z > 0 ? knH.fore : knH.hind), p.tube(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * knTau, r = knSurf(g, 0, 172, z, Math.sin(a), Math.cos(a), 0, 90) + (Math.cos(a) > -0.3 ? 1.0 : 1.4); return [Math.sin(a) * r, 172 + Math.cos(a) * r, z]; }), [[1.0, 3]], { seg: 4, cap: "" });
    if (tower) knHowdah(p, realm);
    else p.on(knH.fore).use("wool", 1, 0.9), p.at(0, 226, 50, 0.05, 0, 0, () => p.ball(0, 0, 0, 25, 5.5, 22, 12, 6));
  };

  // ----- Signs of the classes -----
  // The great crescent of the vanguard: a blade as long as an arm, held to the haft at two places
  knWeapon.bardiche = function (p) {
    p.on(21), knHaft(p, -38, 90, 1.7), knButt(p, -38), knSocket(p, 45, 51, 2.3), knSocket(p, 82, 90, 2.3);
    p.at(0, 70, 0, 0, -Math.PI / 2, 0, () => {
      p.use("steel", knPot.steel), p.slab([[-2.4, -24], [2, -24], [4.4, -31], [10, -35], [17.5, -24], [21, -8], [21, 9], [17, 24], [9, 34], [1, 40], [5, 28], [7.4, 19], [3, 18], [-2.4, 18], [-2.4, 13], [4.6, 11], [6.4, 0], [5, -15], [2, -19], [-2.4, -19]], 0, 1.7);
      p.use("steel", knPot.edge), p.slab([[10, -35], [18.8, -25.4], [22.8, -8.6], [22.8, 9.4], [18.4, 25.2], [9.4, 35.6], [1, 41], [8.6, 31], [15.6, 21.6], [18.6, 8], [18.6, -7], [15.4, -21.4]], 0, 0.9);
    });
    p.use("leather", knPot.dark), p.tube([[0, -20, 0], [0, 12, 0]], [[1.95, 2.1]], { seg: 6 }), knTassel(p, 43);
  };
  // Axes are read by their heads
  {
    const axe = knWeapon.axe;
    knWeapon.axe = (p, c, q = {}) => axe(p, c, { ...q, big: (q.big || 1) * 1.26 });
  }
  // The pack of a pathfinder: a blanket in the army's colour rolled up on a sack, with his pan and a coil of rope
  function knTrail(p) {
    p.on(knB.chest).use("leather", 0x7a5a38), p.loft([[106, 10, 8, 4, -24], [109, 13, 9.4, 5.4, -24], [124, 13.6, 9.6, 6, -24], [137, 12, 8, 5.4, -24], [140, 7, 4, 3, -24]], { seg: 12, cap: "tb", fold: (th) => Math.sin(th * 5) * 0.4 });
    p.use("wool", 1, 1), p.tube([[-25, 144.6, -23], [-12, 146, -24], [12, 146, -24], [25, 144.6, -23]], [[6.6, 6.6], [7.2, 7.2], [7.2, 7.2], [6.6, 6.6]], { seg: 9 });
    p.use("leather", knPot.dark); for (const k of xe) p.tube([[k * 9 - 1.4, 146, -24], [k * 9 + 1.4, 146, -24]], 7.7, { seg: 9, cap: "" }), p.tube([[k * 9, 150, -17], [k * 10, 152.4, -4], [k * 11.6, 143, 12.6], [k * 14.6, 126, 14.4], [k * 17, 114, 3], [k * 13, 109, -16]], [[2, 0.6]], { seg: 4, up: [0, 0, 1] });
    p.use("steel", knPot.iron), p.at(0, 122, -34.6, Math.PI / 2, 0, 0, () => p.loft([[-1.4, 8.6, 8.6], [1, 7.4, 7.4]], { seg: 11, cap: "tb" }));
    p.use("linen", knPot.rope); for (const r of [6.4, 4.8]) p.tube(Array.from({ length: 11 }, (_, i) => [15 + 0.3 * r, 120 + Math.cos(i / 10 * knTau) * r, -24 + Math.sin(i / 10 * knTau) * r]), 1.2, { seg: 4, cap: "" });
  }
  // The spare javelins of all realms: they stand out of the case like the fingers of a hand, broad heads clear of the shoulder. This is
  // what tells a thrower from a spearman at play distance, so they are drawn larger than life. from: the mouth of the case, high: where the
  // heads begin, foot and step: how far apart they are below and above
  function knDartFan(p, { n = 5, from = 6, high = 56, foot = 2.2, step = 5.4, wood = knPot.ash, steel = knPot.bright, fletch = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const k = i - (n - 1) / 2, z = i % 2 ? 1.5 : -1.3, x = k * step, y = high - Math.abs(k) * 2.4 + (i * 5) % 7, lean = -Math.atan2(x - k * foot, y - from);
      p.use("wood", wood), p.tube([[k * foot, from, z], [x, y, z]], 1.15, { seg: 4, cap: "" });
      if (fletch) p.use("plume", i % 2 ? 1 : knPot.white, i % 2 ? 1 : 0), [0, 1].forEach((b) => p.at(x, y - 6, z, 0, b * 1.57 + 0.4, lean, () => p.slab([[0, -9], [4, -5.6], [4, 5.6], [0, 9], [-4, 5.6], [-4, -5.6]], 0, 0.4)));
      else p.use("steel", steel), p.at(x, y, z, 0, Math.PI / 2 + k * 0.22, lean, () => p.blade([[-2, 1.3, 1.1], [6, 4.3, 1.1], [23, 0.1, 0.1]]));
    }
  }
  // Spare javelins stand in a long case of hide that lies flat on the back, their heads over the left shoulder
  knBundle = function (p, { n = 5, hex = knPot.tan, dye = 1 } = {}) {
    n = Math.min(n, p.far ? 4 : 5), p.on(knB.chest), p.at(0.5, 121, -18.6, -0.07, 0, -0.46, () => {
      p.use("leather", hex), p.loft([[-31, 3.4, 2.6], [-28, 4.4, 3.2], [-6, 5.0, 3.7], [15, 5.6, 4.1]], { seg: 9, thick: 0.6, cap: "b", fold: (th) => Math.sin(th * 4 + 1) * 0.2 }), p.use("wool", 1, dye), p.loft([[8, 6.0, 4.5], [15.6, 6.3, 4.8]], { seg: 9, thick: 0.5 });
      p.use("leather", knPot.dark); for (const y of [-22, -4]) p.loft([[y - 1.1, 5.0 + y * 0.012, 3.9], [y + 1.1, 5.1 + y * 0.012, 4.0]], { seg: 9 });
      knDartFan(p, { n, from: 14, high: 56 });
    });
    knStrap(p, 1, { hex: knPot.dark });
  };
  // What is sewn on a coat must follow its folds, or cloth shows through cloth. The pen remembers the coats of its piece, and
  // knSewn gives the very facets of the one with this hem: at(turn, height, how far out) is a point on it, lift() draws there.
  {
    const coat = knCoat;
    knCoat = (p, o) => { coat(p, o), (p.coats ??= []).push({ ...o, lie: p.worn.at(-1).lie }); };
  }
  function knSewn(p, hem) {
    const c = p.coats?.findLast((o) => Math.abs((o.hem ?? 60) - hem) < 4); if (!c) return null;
    const { top = 151, folds = 1, n = 7, arc = null, seg = 20, seed = 1, square = 2.25, belt = 106, wide = 0 } = c, low = c.hem ?? 60;
    const cols = p.seg(p.far ? seg : folds > 0.3 ? seg * 1.4 : seg, 7), down = Math.max(1, Math.round((belt - low) / (p.far ? 13 : 6.5))), up = Math.max(2, Math.round((top - belt) / (p.far ? 10 : 5.5))), Y = [], A = arc || [Math.PI, 3 * Math.PI], w = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 2 / square), known = new Map();
    for (let i = 0; i < down; i++) Y.push(low + (belt - low) * i / down);
    for (let i = 0; i <= up; i++) Y.push(belt + (top - belt) * i / up);
    const corner = (i, j) => {
      const id = i * 64 + j; if (known.has(id)) return known.get(id);
      const y = Y[j], th = A[0] + (A[1] - A[0]) * i / cols, sn = Math.sin(th), cs = Math.cos(th), d = Math.max(0, belt - y) / Math.max(1, belt - low), f = d > 0 ? Math.pow(d, 0.9) : 0, k = knDrape(th, y, { belt, hem: low, folds, n, seed }), sq = y > belt ? S : (v) => v;
      knWaist(Math.max(y, 98), w);
      const r = c.lie(th, y);
      const q = [(w[0] + r + wide * f) * sq(sn), y + (y < belt - 2 ? Math.sin(th * 3 + seed) * folds * 0.9 * f : 0), w[3] + ((cs > 0 ? w[1] : w[2]) + r) * sq(cs), knFoldShade(k / Math.max(0.6, folds))];
      return known.set(id, q), q;
    };
    const at = (th, y, out, o) => {
      const u = knClamp((((th - A[0]) % knTau + knTau) % knTau) / (A[1] - A[0])) * cols, i = Math.min(cols - 1, Math.floor(u)), a = u - i; let j = 0; while (j < Y.length - 2 && Y[j + 1] <= y) j++;
      const b = knClamp((y - Y[j]) / (Y[j + 1] - Y[j])), P = corner(i, j), Q = corner(i + 1, j), R = corner(i, j + 1), T = corner(i + 1, j + 1), m = (n) => (P[n] * (1 - a) + Q[n] * a) * (1 - b) + (R[n] * (1 - a) + T[n] * a) * b;
      return o.x = m(0) + Math.sin(th) * out, o.y = m(1), o.z = m(2) + Math.cos(th) * out, o.shade = m(3), o;
    };
    return { cols, Y, A, at, lift: (fn) => p.hang(folds > 0.3 ? 1 : 0, fn) };
  }
  // A band of dyed cloth sewn along the hem of a coat (hem, off and flare are the coat's own), and one at each wrist
  function knHemBand(p, hem, off, { flare = 6, wide = 7, mat = "wool", hex = 1, dye = 1, cuffs = 0 } = {}) {
    const s = knSewn(p, hem);
    p.use(mat, hex, dye);
    if (s) p.on(knSkirtBone), s.lift(() => p.grid(s.cols, p.far ? 1 : 2, (q, t, o) => s.at(s.A[0] + (s.A[1] - s.A[0]) * (q === 1 ? 0.99999 : q), knMix(s.Y[0], s.Y[0] + wide, t), t === 1 && !p.far ? 0.35 : 0.8, o)));
    else knGirdle(p, hem + 0.4, hem + wide, off + 0.9, { hem, flare, folds: 0.3 });
    if (cuffs) for (const k of xe) knLimb(p, k, false, cuffs - 0.16, cuffs, 2.6, { seg: 8 });
  }
  // The gugel once more: over: how much more room its shoulders need when a jerkin lies under it
  {
    const mantle = knMantle;
    knMantle = (p, mat, hex, dye, q = {}) => {
      if (!q.over) return mantle(p, mat, hex, dye, q);
      const loft = p.loft;
      p.loft = function (rows, o) { return loft.call(p, rows.map(([y, w, a, b, ...z]) => { const e = q.over * knStep(155, 146, y), top = knStep(134, 141, y) * knStep(156, 146, y); return [y + e * 0.35 + 1.6 * top, w + e * 1.5 + 1.8 * top, a + e, b + e, ...z]; }), o); };
      try { return mantle(p, mat, hex, dye, q); } finally { delete p.loft; }
    };
  }
  // A maul of cast iron is dull and dark: polished, its flat faces show the sky like a mirror
  {
    const maul = knWeapon.maul;
    knWeapon.maul = (p, c, q = {}) => {
      if (!q.iron) return maul(p, c, q);
      const use = p.use;
      p.use = function (mat, hex, dye) { return mat === "steel" && hex === knPot.iron ? use.call(p, "wood", 0x35322f, 0) : use.call(p, mat, hex, dye); };
      try { return maul(p, c, q); } finally { delete p.use; }
    };
  }
  // Shoes tell the realm. A heel, a waist, a broad ball and a toe on a sole of its own; p.foot is the row of the realm (04x).
  // len, point (a longer toe), curl (a toe that rises), sole [thickness, colour], tall (the instep), and what is worn on it.
  var knCobbler = [
    { len: 26, point: 1.2, curl: 0.6, sole: [1.3, 0x241a12], turn: 1 },                       // Vale: ankle boots with a turned edge
    { len: 25.4, point: 0, curl: 0, sole: [0.9, 0x2a1d13], lace: 1, fur: 1 },                 // Fjord: turnshoes laced over the leg, fur at the top
    { len: 25.4, point: 3.4, curl: 6.2, sole: [1.2, 0x3a281c], trim: 0xb98a44, hex: 0x8a4a28 }, // Dune: slippers with curled toes
    { len: 25.6, point: 1.4, curl: 2.8, sole: [2.3, 0xc9bca0], hex: 0x2b2a2c },               // Jade: black cloth boots on thick white soles
    { len: 25.4, point: 0, curl: 0, sole: [1.2, 0x9a8456] },
    { len: 26, point: 5.4, curl: 1.2, sole: [1.0, 0x241a12], turn: 1 },                       // France: long pointed toes
    { len: 26.6, point: 0.6, curl: 0, sole: [1.8, 0x1f1610], strap: 1, heel: 1 },             // Spain: riding boots with a heel and a strap
    { len: 25.6, point: 0, curl: 0, sole: [1.4, 0x3a281c], bars: 1, hex: 0x8d5f35 },          // Rome: open-work boots of tan leather
  ];
  knFeet = function (p, hex = knPot.boot, { high = 1.45, mat = "leather", cuff = 0, dye = 0, point = 0 } = {}) {
    const s = knCobbler[p.foot ?? 0] || knCobbler[0], L = s.len, tip = Math.max(point, s.point), own = hex === knPot.boot || s.hex && p.foot !== 3 || p.foot === 3 ? s.hex || hex : hex, base = s.sole[0], W = [[0, 3.1], [0.10, 3.9], [0.36, 3.9], [0.66, 5.1], [0.82, 4.5], [0.93, 3.0], [1, 0.5]];
    const wide = (t) => { let i = 0; while (i < W.length - 2 && W[i + 1][0] < t) i++; return knMix(W[i][1], W[i + 1][1], knSmooth(W[i][0], W[i + 1][0], t)) * (tip > 2 && t > 0.7 ? 1 - 0.32 * knStep(0.7, 0.92, t) : 1); };
    const rise = (t) => s.curl * knClamp((t - 0.62) / 0.38) ** 2.4, tall = (t) => knMix(knMix(10.4, 5.2, knStep(0.24, 0.70, t)), 2.3, knStep(0.72, 1, t)), long = (t) => -8.0 + L * t + tip * knClamp((t - 0.6) / 0.4) ** 1.5;
    for (const k of xe) {
      const f = k > 0 ? knB.footL : knB.footR, x = k * 10.2;
      p.use(mat, own, dye), knLimb(p, k, true, high, 2.06, (t) => 1.1 + 0.6 * knSmooth(1.7, 1.45, t), { seg: 8, step: 0.16, folds: 0.4, seed: k });
      p.use(mat, own, dye), p.on(f), p.at(x, 0, 0, 0, k * 0.12, 0, () => {
        p.grid(p.seg(10, 6), p.far ? 4 : 9, (q, t, o) => {
          const a = q * knTau, w = wide(t), h = tall(t), sn = Math.sin(a), cs = Math.cos(a), mid = Math.min(2.4, h * 0.42);
          o.x = -sn * w * (cs > 0 ? 1 - 0.30 * cs * cs : 1) + k * 0.9 * knStep(0.45, 0.95, t) * -0.8, o.y = base * 0.6 + rise(t) + (cs > 0 ? mid + cs * (h - mid) : mid * (1 + cs * 0.98)), o.z = long(t), o.shade = p.far && cs < -0.2 ? 0.5 : 1;
        });
        p.ball(0, 5.0, -7.2, 3.6, 4.6, 2.2, 7, 4);
        if (p.far) return;
        // The sole looks out all round as a thin dark edge, and lifts with the toe
        p.use("leather", s.sole[1]), p.grid(2, 9, (q, t, o) => { const e = q * 2 - 1, w = wide(t) + 0.55; o.x = -e * w + k * 0.9 * knStep(0.45, 0.95, t) * -0.8, o.y = base + rise(t) * 0.96, o.z = long(t) * 1.02; }, { thick: base });
        s.heel && p.box(0, 0.9, -5.6, 7.6, 1.8, 5.4);
        if (s.bars) { p.use("leather", 0x5a3a20); for (const t of [0.34, 0.50, 0.64]) p.tube([-1, -0.55, 0, 0.55, 1].map((e) => { const c = Math.cos(e * 1.45), n = Math.sin(e * 1.45), w = wide(t) + 0.3, h = tall(t); return [n * w * (1 - 0.30 * c * c), base * 0.6 + Math.min(2.4, h * 0.42) + c * (h - Math.min(2.4, h * 0.42)) + 0.3, long(t)]; }), [[0.45, 1.1]], { seg: 4, cap: "", up: [0, 0, 1] }); }
        if (s.trim) p.use("brass", s.trim), p.ball(0, base * 0.6 + rise(1) + 1.6, long(1) - 0.2, 0.9, 0.9, 0.9, 6, 4);
      });
      // What is worn at the ankle or below the knee
      const top = high;
      if (cuff || s.turn) p.use(mat, cuff || 0x8a6a42), knLimb(p, k, true, top - 0.05, top + 0.09, 2.2, { seg: 8, step: 0.1 });
      if (s.fur && !cuff) p.use("fur", 0x6f5b43), knLimb(p, k, true, top - 0.05, top + 0.11, 2.5, { seg: 9, step: 0.1 });
      if (s.strap) p.use("leather", 0x2a1c12), knLimb(p, k, true, 1.86, 1.91, 2.3, { seg: 8, step: 0.1 });
      if (s.trim) p.use("damask", s.trim), knLimb(p, k, true, top - 0.01, top + 0.05, 1.8, { seg: 8, step: 0.1 });
      if (s.lace && !p.far) { p.use("leather", 0x32241a); for (const d of xe) p.on(knLegBone(k)).tube(Array.from({ length: 9 }, (_, i) => { const t = knMix(1.84, top + 0.12, i / 8), a = d * i / 8 * 4.6, q = knLimbAt(k, true, t), r = knAlong(knLegR, t) + 2.0; return [q[0] + Math.sin(a) * r, q[1], q[2] + Math.cos(a) * r]; }), 0.45, { seg: 4, cap: "" }); }
    }
  };
  // The plates of a horse's neck are not one smooth sheet but scales or laces on cloth, open at the throat, with a hem of dyed cloth
  function knCrinet(p, { breed = "destrier", hex = knPot.steel, japan = 0, over = 0, mat = japan ? "kozane" : "lames", edge = ["damask", 1, 1] } = {}) {
    knHorsePen(p, breed);
    const g = knBody(breed, p.far).f, neck = (s, t, off, o) => { const y = knMix(136, 191, t), z = knMix(46, 89, t), a = (s * 2 - 1) * knMix(2.25, 1.95, t), sn = Math.sin(a), c = Math.cos(a), r = knSurf(g, 0, y, z, sn, c * 0.604, -c * 0.797, 40) + off + over + 1.6 * (1 - t); o.x = sn * r, o.y = y + c * 0.604 * r, o.z = z - c * 0.797 * r; return o; };
    knFacing(p, g, () => { p.on(knMountNeck).use(mat, hex, japan), p.grid(p.seg(14, 8), p.far ? 3 : 7, (s, t, o) => neck(s, t, 1.7, o), { thick: p.far ? 0 : 0.6 }); });
    p.use(...edge);
    const m = p.far ? 4 : 9, hem = (fn) => p.tube(Array.from({ length: m + 1 }, (_, i) => { const o = fn(i / m, {}); return [o.x, o.y, o.z]; }), [[1.0, 2.0]], { seg: 4, cap: "" });
    for (const e of [0, 1]) hem((q, o) => neck(e, q, 2.0, o));
    hem((q, o) => neck(q, 1, 2.0, o));
  }
  {
    const bard = knBard;
    knBard = (p, q = {}) => { bard(p, { ...q, neck: 0 }), (q.neck ?? 1) && knCrinet(p, q); }; // knTack says false when a cloth lies on the neck
  }
