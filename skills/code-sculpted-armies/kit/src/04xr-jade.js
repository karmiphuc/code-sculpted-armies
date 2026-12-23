  // ===== Tools of the two wardrobes of the East (used by 04xr-jade.js and 04xr-japan.js) =====
  // A place on the body: th is the angle from the breast towards the left hand, y the height, off the distance from the skin.
  // Below the belt it follows a skirt that widens by flare down to hem, so a badge or a cord lies on the cloth under it.
  var knEastW = [0, 0, 0, 0];
  function knEastOn(th, y, off, { hem = 60, flare = 0 } = {}) {
    const w = knEastW, sn = Math.sin(th), cs = Math.cos(th), S = y > 104 ? (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.89) : (v) => v;
    const r = off + (y < 106 ? flare * Math.pow((106 - y) / Math.max(1, 106 - hem), 0.9) * (1 + 0.18 * Math.abs(sn)) : 0);
    knWaist(knClamp(y, 98, 157.5), w);
    return [(w[0] + r) * S(sn), y, w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs)];
  }
  // A place on a limb: t runs 0 shoulder or hip, 1 elbow or knee, 2 wrist or ankle; th from the front towards +x
  function knEastLimb(k, leg, t, th, off) { return knLimbPoint(k, leg, t, th, off); }
  // A sleeve, a trouser leg or a guard round a limb. Its hem is turned in, so it has a thickness where the eye sees one; the
  // rest needs no lining. A guard that is open at the side keeps its whole back.
  function knEastTube(p, k, leg, t0, t1, off, { thick = 0, ...q } = {}) {
    if (q.arc || !thick) return knLimb(p, k, leg, t0, t1, off, { ...q, thick: p.far ? 0 : thick });
    knLimb(p, k, leg, t0, t1, off, q);
    if (p.far) return;
    const O = typeof off === "function" ? off : () => off, a = Math.max(0, t0, t1 - 0.12);
    knLimb(p, k, leg, a, t1, (t, th) => O(t, th) - thick * Math.min(1, (t1 - t) / 0.035), { ...q, bag: 0, folds: 0, step: 0.1, arc: [Math.PI, -Math.PI], shade: () => 0.6 });
  }
  // One small plate, a little domed: a fan of triangles from its middle to its outline
  function knEastScale(p, shape, s, rise = 0.55) { const n = shape.length; p.grid(n, 1, (u, t, o, i) => { const q = shape[i % n]; t ? (o.x = q[0] * s * 0.08, o.y = q[1] * s * 0.08, o.z = rise) : (o.x = q[0] * s, o.y = q[1] * s, o.z = -0.15), o.u = o.x, o.v = o.y; }, { flip: true }); }
  // A plate, a row of scales or a band: the sheet f with a true edge below and at its sides, but no back, for nobody sees it
  function knEastSlat(p, nu, nv, f, thick = 0.7, sides = 1) {
    p.grid(nu, nv, f);
    if (p.far || !thick) return;
    const get = (s, t) => { const o = { x: 0, y: 0, z: 0 }; return f(s, t, o), o; }, e = 0.02, rim = (o, s, t, up) => {
      const q = get(s, t); if (up) return void (o.x = q.x, o.y = q.y, o.z = q.z);
      const a = get(s - e, t), b = get(s + e, t), c = get(s, t - e), d = get(s, t + e), ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = d.x - c.x, vy = d.y - c.y, vz = d.z - c.z, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = thick / (Math.hypot(x, y, z) || 1);
      o.x = q.x - x * l, o.y = q.y - y * l, o.z = q.z - z * l, o.ao = 0.7;
    };
    p.grid(nu, 1, (s, t, o) => rim(o, s, 0, t));
    if (sides) p.grid(nv, 1, (s, t, o) => rim(o, 1, s, t)), p.grid(nv, 1, (s, t, o) => rim(o, 0, s, t), { flip: true });
  }
  // A smooth line through [a, b] points
  function knEastCurve(P) {
    const L = P.length - 1;
    return (t) => { const u = knClamp(t) * L, i = Math.min(L - 1, Math.floor(u)), s = u - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(L, i + 2)]; return b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * s + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * s * s + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * s * s * s)); };
  }
  // A strip of cloth, leather or cord that lies on the body along [angle, height] points
  function knEastStrip(p, path, { wide = 2, off = 2, side = 0, thick = 0.5, n = 10, m = 1, bone = knSkirtBone, skirt = {}, round = 0, shade = null, lay = 0 /* on the coat under it, whatever its folds do */ } = {}) {
    const at = knEastCurve(path), R = 15, far = typeof off === "function" ? off : () => off, W = typeof wide === "function" ? wide : () => wide, swell = typeof round === "function" ? round : () => round;
    p.on(bone).grid(m, p.far ? Math.max(3, Math.round(n * 0.7)) : n, (s, t, o) => {
      const a = at(t), b = at(t + 0.02), c = at(t - 0.02), dx = (b[0] - c[0]) * R, dy = b[1] - c[1], l = Math.hypot(dx, dy) || 1, e = (s - 0.5) * W(t) + side;
      [o.x, o.y, o.z] = knEastOn(a[0] + dy / l * e / R, a[1] - dx / l * e, (lay ? Math.max(far(t), knWorn(p, a[0] + dy / l * e / R, a[1] - dx / l * e) + 0.6) : far(t)) + swell(t) * (1 - (2 * s - 1) ** 2), skirt);
      shade && (o.shade = shade(t, s));
    }, { thick });
  }
  // A plate bent round the body between two heights and two angles
  function knEastPlate(p, y0, y1, a0, a1, off, { seg = 10, rows = 1, lip = 0.4, thick = 0.7, skirt = {}, bone = knTorsoBone, edge = null, shade = null } = {}) {
    knEastSlat(p.on(bone), p.seg(seg, 3), rows, (s, t, o) => { const th = knMix(a0, a1, s); [o.x, o.y, o.z] = knEastOn(th, knMix(y0, y1, t) + (edge ? edge(s * 2 - 1, t) : 0), off + lip * (1 - t), skirt); shade && (o.shade = shade(s, t)); }, thick, a1 - a0 < 6);
  }
  // A round badge of the realm on the body. picture 1 is the plain badge on the dyed field.
  function knEastMon(p, { y = 125, th = 0, R = 8, off = 3.6, row = 0, zoom = 0.33, ring = 0, tint = 1, bone = knTorsoBone, skirt = {} } = {}) {
    p.on(bone).with({ mat: knMat.arms, col: [tint, tint, tint], dye: 1 }, () => p.grid(p.far ? 10 : 18, p.far ? 1 : 2, (s, t, o) => { const a = -s * knTau, q = t * R, x = Math.cos(a), z = Math.sin(a); [o.x, o.y, o.z] = knEastOn(th + x * q / 15, y + z * q, off, skirt); o.u = (1.5 + x * t * zoom) / 4, o.v = (row + 0.5 - z * t * zoom) / 8; }));
    ring && (p.use("gild", ring), p.grid(p.far ? 10 : 18, 1, (s, t, o) => { const a = -s * knTau, q = R - 0.3 + 1.1 * t; [o.x, o.y, o.z] = knEastOn(th + Math.cos(a) * q / 15, y + Math.sin(a) * q, off + 0.35, skirt); }, { thick: p.far ? 0 : 0.5 }));
  }
  // The crossed collar of a wrapped coat, left over right, and what shows in the opening
  function knEastCollar(p, { off = 2, wide = 4, hex = knPot.cream, dye = 0, mat = "linen", end = 106, skin = null, low = 132, second = null, snug = 0 } = {}) {
    if (skin !== null) p.use("skin", skin), p.on(knCoatBone).grid(p.far ? 2 : 4, p.far ? 1 : 3, (s, t, o) => { const y = knMix(snug ? 141 : low, 151.8, t); [o.x, o.y, o.z] = knEastOn((s * 2 - 1) * knMix(0.05, snug ? 0.86 : 0.95, t), y, off - 0.35 + 0.3 * t); });
    const way = (k, d) => snug ? [[k * 3.24, 153.4 - d], [k * 2.2, 153 - d], [k * 1.42, 151.6 - d], [k * 0.86, 148.6 - d], [k * 0.40, 143.6 - d], [k * 0.0, 137 - d], [-k * 0.34, 124], [-k * 0.56, end]] : [[k * 3.24, 153.2 - d], [k * 2.2, 152.8 - d], [k * 1.35, 150.6 - d], [k * 0.84, 145.4 - d], [k * 0.42, 137 - d], [k * 0.02, 126 - d], [-k * 0.44, 114], [-k * 0.70, end]];
    if (second && !p.far) for (const k of [-1, 1]) p.use(...second), knEastStrip(p, way(k, -1.6).map(([a, y]) => [a * 0.94, y]).slice(0, 6), { wide: 2.2, off: off - 0.1 + (k > 0 ? 0.3 : 0), n: 10, thick: p.far ? 0 : 0.4, bone: knCoatBone });
    p.use(mat, hex, dye);
    for (const k of [-1, 1]) knEastStrip(p, k > 0 ? way(k, 0) : way(k, 0).slice(0, 6), { wide, off: (t) => off + (k > 0 ? 0.7 : 0.1) - 0.4 * t, n: 14, thick: p.far ? 0 : 0.6, bone: knCoatBone });
  }
  // Trousers gathered below the knee: they swell over the cord and fall over it
  function knEastBreeches(p, mat, hex, dye, { to = 1.26, full = 5, base = 1.2, knee = 1.03, folds = 5, from = 0.02 } = {}) {
    p.use(mat, hex, dye);
    if (knSeated) full = Math.min(full, 3.2), base = Math.min(base, 1.0), folds = 3;
    const swell = (t) => (t < knee ? Math.pow(knStep(knSeated ? 0.55 : 0.05, knee, t), 0.8) : Math.sqrt(Math.max(0, 1 - ((t - knee) / (to - knee)) ** 2)));
    for (const k of xe) {
      const pleat = (t, th) => p.far ? 0 : Math.sin(th * folds + k + 0.9 * Math.sin(t * 5 + k)) * (0.35 + 0.65 * knStep(0.1, 0.9, t));
      knEastTube(p, k, true, from, to, (t, th) => base + full * swell(t) + pleat(t, th) * 0.95, { seg: p.far ? 12 : 15, step: knSeated ? 0.10 : 0.18, shade: (t, th) => (1 + pleat(t, th) * 0.17) * (t > knee ? 1 - 0.35 * (t - knee) / (to - knee) : 1) });
    }
    knRump(p, base);
  }
  // Bands wound round the shin, tied below the knee
  function knEastGaiters(p, hex, dye = 0, { from = 1.20, to = 1.86, off = 0.7, mat = "wool", tie = null, wound = 1 } = {}) {
    for (const k of xe) {
      p.use(mat, hex, dye), knEastTube(p, k, true, from, to, (t, th) => off + 0.35 * (p.far || !wound ? 0 : ((t * 9 + th * 0.16) % 1 + 1) % 1), { seg: 10, step: wound ? 0.075 : 0.2, shade: wound ? (t, th) => 0.80 + 0.24 * (((t * 9 + th * 0.16) % 1 + 1) % 1) : null });
      if (tie !== null) p.use("linen", ...[].concat(tie)), [from + 0.05, to - 0.06].forEach((t) => knEastTube(p, k, true, t - 0.022, t + 0.022, off + 0.8, { seg: 9 }));
    }
  }
  // A tassel hanging from a point: a knot and a skirt of threads
  function knEastTassel(p, x, y, z, len = 9, hex = 1, dye = 1, r = 1.7) { p.use("plume", hex, dye), p.with({ flutter: 0.04 }, () => p.loft([[y - len, r, r, r, z, x], [y - len * 0.45, r * 0.86, r * 0.86, r * 0.86, z, x], [y - 1.4, r * 0.5, r * 0.5, r * 0.5, z, x], [y, r * 0.72, r * 0.72, r * 0.72, z, x], [y + 1.2, 0.3, 0.3, 0.3, z, x]], { seg: 7 })); }
  // A bottle gourd for water or powder, hung at the belt
  function knEastGourd(p, th, { y = 97, off = 8, s = 1, hex = 0xa8743a, cord = [1, 1], skirt = {} } = {}) {
    const [x, , z] = knEastOn(th, y, off, skirt), b = p.far ? 0.5 : 0.35;
    p.on(knB.hips, x > 0 ? knB.thighL : knB.thighR, b), p.at(x, y, z, 0, 0, x > 0 ? 0.12 : -0.12, () => p.scaled(s, s, s, () => {
      p.use("lacquer", hex), p.loft([[-13, 1.2, 1.2], [-12, 3.6, 3.6], [-8, 5.0, 5.0], [-4, 3.9, 3.9], [-1.6, 1.9, 1.9], [1, 2.8, 2.8], [3.6, 2.5, 2.5], [5.6, 1.1, 1.1], [7.6, 0.9, 0.9]], { seg: 10, smooth: 2, cap: "bt" });
      p.use("linen", ...cord), p.loft([[-2.6, 2.6, 2.6], [-0.8, 2.6, 2.6]], { seg: 8, thick: p.far ? 0 : 0.5 }), p.use("leather", 0x3a281c), p.loft([[7.2, 1.3, 1.3], [9.4, 1.2, 1.2]], { seg: 6, cap: "t" });
      p.far || (p.use("linen", ...cord), p.tube([[2.2, -1.6, 1], [2.6, 5, 0.4], [0.4, 12, -1.4]], 0.4, { seg: 4 }), knEastTassel(p, 2.7, -2.4, 1.6, 6, ...cord, 1.0));
    }));
  }
  // Short javelins in a leather case, close on the back: the sign of the men who throw. Points stand over the right shoulder.
  function knEastDarts(p, { hex = 0x4a2f20, n = 5, len = 86, dye = 1, fletch = 0 } = {}) {
    p.on(knB.chest), p.at(3.5, 122, -16.8, 0.10, 0, fletch ? -0.60 : -0.55, () => {
      p.use("leather", hex), p.loft([[-34, 4.2, 3.2], [-31, 5.2, 4], [-6, 6.2, 4.6], [10, 6.8, 5.0]], { seg: 10, thick: p.far ? 0 : 0.7, cap: "b" }), p.use("wool", 1, dye), p.loft([[4, 7.3, 5.5], [10.6, 7.5, 5.7]], { seg: 10, thick: p.far ? 0 : 0.4 }), p.loft([[-27, 5.9, 4.6], [-22, 6.1, 4.8]], { seg: 10, thick: p.far ? 0 : 0.4 });
      knDartFan(p, { n, from: 8, high: len * 0.42 + 24, step: fletch ? 4 : 5.4, fletch });
    });
    knStrap(p, 1, { hex: knPot.dark });
  }
  // A blanket or cloak rolled up and tied across the back
  function knEastRoll(p, { hex = 1, dye = 1, mat = "wool", y = 116, r = 4.6, wide = 17, z = -17.5, tie = [knPot.rope, 0] } = {}) {
    p.on(knB.belly, knB.chest, 0.5).use(mat, hex, dye), p.tube([[-wide, y - 1.4, z + 2.6], [-wide * 0.5, y, z], [wide * 0.5, y, z], [wide, y - 1.4, z + 2.6]], r, { seg: 10 });
    p.use("linen", ...tie); for (const k of xe) p.tube([[k * wide * 0.52 - 0.9, y, z], [k * wide * 0.52 + 0.9, y, z]], r + 0.7, { seg: 10, cap: "" });
  }
  // How far a hanging sleeve stands from the arm: the slack is on the under side
  function knEastSleeve(wide, to) { if (to > 0.86 && to < 1.45) wide *= 0.62; return (t, th = 0) => 0.9 + wide * knStep(to > 1.4 ? 1.04 : 0.30, to, t) * (0.30 + 0.95 * Math.max(0, -Math.cos(th))); }
  // The wrapped coat with short wide sleeves. bare 1: the right arm is out of its sleeve.
  function knEastCoat(p, { cloth = [1, 1], mat = "wool", snug = 0, hem = 86, off = 1.2, flare = 3.4, folds = 0.9, sleeve = 1.34, wide = 3.0, collar = [knPot.cream, 0], seed = 1, skin, bare = 0, tied = 0, blouse = 1.4 } = {}) {
    const S = knEastSleeve(wide, sleeve), arm = (k) => knEastTube(p, k, false, -0.14, sleeve, (t, th) => S(t, th) + 0.8 * knSmooth(0.3, -0.1, t), { seg: wide > 4 ? 13 : 10, folds: 0.6, bag: 0.4, seed: k * 3 + 1, thick: p.far ? 0 : 0.6 });
    p.use(mat, ...cloth);
    if (bare) {
      // The bare side: skin of the chest, and the coat folded down across it from the left shoulder
      const rim = (th) => 121 + 30 * knStep(-0.45, 0.62, Math.sin(th));
      arm(1), knCoat(p, { hem, top: 112, off, flare, folds, seed }), p.use(mat, ...cloth);
      p.on(knCoatBone).grid(p.seg(24, 9), p.far ? 3 : 6, (s, t, o) => { const th = Math.PI + s * knTau, y = knMix(104, rim(th), t), k = knDrape(th, y, { belt: 106, hem, folds: folds * 0.8, seed }); [o.x, o.y, o.z] = knEastOn(th, y, off + 0.4 + k + 1.8 * Math.sin(Math.min(1, t * 1.5) * Math.PI) * (1 - t)), o.shade = knFoldShade(k); }, { thick: p.far ? 0 : 0.6 });
      p.use("skin", skin), knCoat(p, { hem: 100, top: 151, off: 0.1, flare: 0, folds: 0.01, seed: 1, seg: 16 }), p.on((x, y) => [2, 3, knStep(149, 157, y)]).grid(p.seg(16, 9), p.far ? 1 : 3, (s, t, o) => { [o.x, o.y, o.z] = knEastOn(Math.PI + s * knTau, 150.6 + 6.6 * t, 0.1 + 0.3 * t); }), knEastTube(p, -1, false, -0.14, 2.05, 0, { seg: 9 }), p.use("skin", skin), knEastTube(p, 1, false, sleeve - 0.2, 2.05, 0, { seg: 8 });
      p.use("linen", ...collar), knEastStrip(p, Array.from({ length: 13 }, (_, i) => { const th = -Math.PI + i / 12 * knTau; return [th, rim(th) - 1]; }), { wide: 3.4, off: off + 1.5, n: 24, thick: p.far ? 0 : 0.6, bone: knCoatBone });
      return;
    }
    knCoat(p, { hem, off, flare, folds, blouse, seed }), xe.forEach(arm), knSkinArms(p, { skin }, sleeve - 0.2);
    knEastCollar(p, { off: off + (snug ? 1.0 : 2.0), hex: collar[0], dye: collar[1], skin, snug, second: collar[2] ? ["linen", collar[2], 0] : null });
    // The edge of the upper fold below the belt
    hem < 84 && !p.far && (p.use(mat, cloth[0] === 1 ? 0.72 : cloth[0], cloth[1]), knEastStrip(p, [[-0.66, 103], [-0.62, 96], [-0.56, (hem + 100) / 2 - 4], [-0.52, hem + 1]], { wide: 1.3, off: off + 1.6, n: 8, thick: p.far ? 0 : 0.5, skirt: { hem, flare } }));
    // Cords that hold the sleeves back when there is work to do
    if (tied) p.use("linen", ...tied), [[[2.5, 146], [3.14, 134], [3.78, 120]], [[-2.5, 146], [-3.14, 134], [-3.78, 120]]].forEach((w) => knEastStrip(p, w, { wide: 1.7, off: off + 1.7, lay: 1, n: 9, thick: p.far ? 0 : 0.5, bone: knCoatBone })), xe.forEach((k) => knEastTube(p, k, false, 0.19, 0.26, (t) => 2.8 - 1.2 * Math.abs(t - 0.225) / 0.035, { seg: 10, step: 0.035 }));
  }
  // The hide of a beast over back and shoulders, tied across the breast by its paws
  function knEastHide(p, hex = 0x5a4636, { low = 122, rag = 1, stripes = 0 } = {}) {
    const A = 0.74, n = p.seg(34, 13), m = p.far ? 4 : 7;
    p.use("fur", hex).on((x, y, z) => { const a = Math.abs(x); return a > 14 && y > 118 ? [2, x > 0 ? 5 : 8, knStep(13, 25, a) * 0.55] : y < 124 ? [1, 2, knStep(108, 124, y)] : [2, 3, knStep(150, 157, y)]; });
    const put = (s, t, o, up) => {
      const th = A + s * (knTau - 2 * A), c = Math.cos(th), S = Math.sin(th), q = knClamp(t / 0.62), v = knClamp((t - 0.62) / 0.38), jag = p.far ? 0 : (2.6 * Math.sin(th * 5 + 1) + 1.8 * Math.sin(th * 13) + 1.1 * Math.sin(th * 23)) * rag * (1 - q);
      const down = low + 13 * Math.pow(Math.abs(S), 3) - 5 * Math.max(0, -c) + jag, y = t < 0.62 ? knMix(down, 146.6, q) : 146.6 + 8.4 * Math.sin(v * Math.PI / 2), e = Math.pow(Math.cos(v * Math.PI / 2), 0.8), w = p.far ? 0 : Math.sin(th * 9 + t * 4) * 0.7;
      o.x = S * (11.0 + 14.6 * e + w - 1.6 * (1 - q)), o.z = c * ((c > 0 ? 10.6 : 12.0) + (c > 0 ? 5.2 : 6.6) * e + w) - 1.2, o.y = y, o.shade = 0.84 + 0.10 * Math.sin(th * 7 + t * 9) + 0.14 * t, o.x += S * up, o.z += c * up, o.y += up * 0.5;
    };
    p.grid(n, m, (s, t, o) => put(s, t, o, 0), { thick: p.far ? 0 : 1.4 });
    // Stripes of a tiger: dark tongues that run in from the back and from the edges
    if (stripes) { p.use("fur", 0x2c1d14); const N = p.far ? 5 : 8; for (let i = 0; i < N; i++) for (const [a, b] of i % 2 ? [[0.03, 0.30], [0.40, 0.60], [0.70, 0.97]] : [[0.02, 0.20], [0.27, 0.47], [0.53, 0.73], [0.80, 0.98]]) p.grid(p.far ? 3 : 6, 1, (s, t, o) => put(knMix(a, b, s), knClamp(0.06 + 0.86 * (i + 0.5) / N + 0.03 * Math.sin(s * 5 + i * 2) + (t - 0.5) * (p.far ? 0.10 : 0.075) * Math.sin(s * Math.PI) ** 0.7), o, 0.9)); }
    p.on(knB.chest); for (const k of xe) p.tube([[k * 12.6, 146, 12.4], [k * 8.6, 141, 15.0], [k * 3.0, 137.6, 16.2]], [[3.6, 1.5], [2.7, 1.4], [1.9, 1.2]], { seg: 6 });
    p.use("leather", 0x7a5230), p.ball(0, 137.8, 16.6, 2.2, 1.9, 1.5, 7, 5), p.far || xe.forEach((k) => p.tube([[k * 0.6, 137, 17], [k * 2.4, 131, 17.6]], 0.5, { seg: 4 }));
  }
  // Beads of a monk round the neck
  function knEastBeads(p, off = 5.4, hex = 0x4a2a18) { p.use("lacquer", hex).on(knB.chest); const n = p.far ? 12 : 24, r = p.far ? 2.1 : 1.5; for (let i = 0; i < n; i++) { const a = i / n * knTau, c = Math.cos(a), th = Math.sin(a) * (c > 0 ? 0.62 : 1.9) + (c < 0 ? Math.sign(Math.sin(a)) * 0.6 : 0); p.ball(...knEastOn(th, c > 0 ? 146 - 22 * c : 149 + 2 * -c, off + (c > 0 ? 0 : -1)), r, r, r, 5, p.far ? 4 : 3); } }
  // The patched mantle of a priest over the left shoulder: fields of the army's colour framed in pale bands
  function knEastMantle(p, rich = 0, lift = 0) {
    const low = 58, put = (s, t, o, up = 0) => { const th = -1.05 + s * (knTau - 0.9), top = 112 + 31 * knStep(-0.70, 0.60, Math.sin(th - 0.05)), y = knMix(low + 6 * Math.sin(th * 2), top, t), k = knDrape(th, y, { belt: 112, hem: low, folds: 0.7, seed: 2 }); [o.x, o.y, o.z] = knEastOn(th, y, 5.2 + k + up, { hem: 14, flare: 9 }), o.shade = knFoldShade(k); }, n = p.seg(30, 11), m = p.far ? 5 : 9;
    p.use(rich ? "damask" : "wool", 1, 1).on(knSkirtBone), p.hang(1, () => p.grid(n, m, (s, t, o) => put(s, t, o))), p.use(rich ? "gild" : "linen", rich ? knPot.gold : knPot.cream);
    for (const t of p.far ? [0.02, 0.975] : [0.02, 0.34, 0.66, 0.975]) knEastSlat(p, n, 1, (s, u, o) => put(s, t + (u - 0.5) * 0.05, o, 0.9), t < 0.1 ? 1.2 : 0.4, 0);
    if (!p.far || rich) for (const s of p.far ? [0.02, 0.98] : [0.02, 0.18, 0.34, 0.50, 0.66, 0.82, 0.98]) p.grid(1, m, (u, t, o) => put(s + (u - 0.5) * 0.018, t, o, 0.8));
    const over = [[0.66, 130], [0.84, 141], [1.3, 148.4], [1.9, 148.4], [2.32, 142], [2.50, 130]], sink = (q) => (t) => 6.0 + lift * Math.sin(t * Math.PI) + q - 5.0 * Math.pow(Math.abs(t * 2 - 1), 5);
    p.use(rich ? "damask" : "wool", 1, 1), knEastStrip(p, over, { wide: 9.5, off: sink(0), n: 14, m: 2, thick: p.far ? 0 : 0.6, bone: knTorsoBone }), p.use(rich ? "gild" : "linen", rich ? knPot.gold : knPot.cream); for (const k of p.far ? [] : xe) knEastStrip(p, over, { wide: 1.5, side: k * 4.2, off: sink(0.6), n: 14, thick: p.far ? 0 : 0.5, bone: knTorsoBone });
    const c = knEastOn(0.62, 137, 8.0); p.on(knB.chest).use(rich ? "gild" : "wood", rich ? knPot.gold : 0x5a3a20), p.at(...c, 0, 0.6, 0, () => p.tube(Array.from({ length: 13 }, (_, i) => [Math.cos(i / 12 * knTau) * 3.8, Math.sin(i / 12 * knTau) * 3.8, 0]), 0.9, { seg: 5, cap: "" }));
  }

  // A sheath at the left hip with gilded mounts and a tassel. (The clip gauge knows scabbards by the start of this name.)
  function knScabbardEast(p, { hex = 0x4e3524, len = 66 } = {}) { p.on(knB.hips, knB.thighL, 0.4).at(20.6, 101.6, -1, 0.72, 0, 0.12, () => { p.use("leather", hex), p.tube([[0, 5, 0], [0, -len * 0.5, 1.2], [0, -len, 5.4]], [[1.2, 2.9], [1.1, 3.0], [0.8, 2.6]], { seg: 6 }), p.use("brass", knPot.brass), p.tube([[0, 5.6, 0], [0, 1.6, 0]], [[1.7, 3.5]], { seg: 6 }), p.far || p.tube([[0, -len * 0.42, 1.0], [0, -len * 0.42 - 2.6, 1.1]], [[1.6, 3.5]], { seg: 6 }), p.tube([[0, -len + 8, 4.4], [0, -len - 1, 5.6]], [[1.3, 3.0], [0.7, 1.8]], { seg: 6 }); }), knEastTassel(p, 22.4, 96, 3.4, 11, 1, 1, 1.6); }

  // ===== Imperial China: long coats of purple cloth over iron plates, broad borders of ochre and cream, red tufts, mirrors and beasts of gilded bronze =====
  {
    const P = knPot, ochre = 0xa8874a, cream = P.cream, umber = 0x4e3524, earth = 0x7a5f42, sand = 0x9a8660, clay = 0x6b4632, ash = 0x59524a, iron = 0x8a8782, steel = 0xa9abac, plate = 0x4a464c, bronze = 0x7a5c30, gilt = P.gilt, row = 3, tuft = 0x8a2a1c, black = 0x2b2522;

    // ----- Legs -----
    // hose: ["wide", hex, dye, full], ["rolled", hex, dye]. shin: [hex, dye, tie] for wound bands. boot: colour of high boots, or 0
    function legs(p, { hose = ["wide", ash, 0], shin = null, boot = 0, shoe = 0x4a3728, skin = 0xcf9c70 } = {}) {
      const [kind, hex = ash, dye = 0, full = 3.6, mat = "wool"] = hose;
      if (kind === "rolled") p.use("skin", skin), xe.forEach((k) => knEastTube(p, k, true, 0.9, 1.9, 0.1, { seg: 9 })), p.use(mat, hex, dye), xe.forEach((k) => (knEastTube(p, k, true, 0.02, 1.16, (t) => 1.2 + 2.4 * knStep(0.1, 1, t), { seg: 12, folds: 0.9, seed: k }), knEastTube(p, k, true, 1.08, 1.20, 4.2, { seg: 11, step: 0.1 }))), knRump(p, 1.2);
      else knEastBreeches(p, mat, hex, dye, { full, to: boot ? 1.24 : 1.30, knee: 1.05, folds: 4 });
      shin && knEastGaiters(p, shin[0], shin[1], { from: 1.22, tie: shin[2] ?? [umber, 0] });
      kind !== "rolled" && !shin && !boot && (p.use("skin", skin), xe.forEach((k) => knEastTube(p, k, true, 1.12, 1.9, 0.1, { seg: 9 })));
      boot ? (knFeet(p, boot, { high: 1.20 }), p.use("wool", cream), xe.forEach((k) => knEastTube(p, k, true, 1.17, 1.23, 1.9, { seg: 9, step: 0.1 }))) : knFeet(p, shoe, { high: 1.80 });
    }

    // ----- Cloth -----
    // A band of another cloth round the hem, and one round each cuff
    function hemBand(p, cloth, { hem, off, flare, wide = 5, mat = "wool", folds = 0.6, seed = 1, n = 7 }) { p.use(mat, ...cloth), knGirdle(p, hem - 0.6, hem + wide, off + (p.far ? 0.9 : 0.7), { hem, flare, seg: 24, n: p.far ? 1 : 2, drape: { hem, folds, seed, n } }), p.on(knSkirtBone); }
    function cuffs(p, cloth, at, off, mat = "wool") { p.use(mat, ...cloth), xe.forEach((k) => knEastTube(p, k, false, at - 0.12, at + 0.015, off, { seg: 10, step: 0.1, thick: p.far ? 0 : 0.5 })); }
    // The common crossed jacket. border: cloth of collar, cuffs and hem
    function jacket(p, { cloth = [1, 1], mat = "wool", border = [cream, 0], hem = 78, off = 1.3, flare = 4, sleeve = 1.8, wide = 2.2, folds = 0.9, snug = 1, seed = 1, skin, tied = 0, band = 1, bare = 0 } = {}) {
      knEastCoat(p, { cloth, mat, hem, off, flare, folds, sleeve, wide, collar: border, snug, seed, skin, tied, bare, blouse: 1.1 });
      band && hemBand(p, border, { hem, off, flare, wide: 3.6, folds, seed }), band && !bare && sleeve > 1.2 && cuffs(p, border, sleeve, (t, th) => knEastSleeve(wide, sleeve)(t, th) + 0.7);
    }
    // The sash: broad cloth, knotted, two long ends
    function sash(p, { cloth = [1, 1], off = 3.4, mat = "wool", y = 103.5, wide = 6, ends = 26, side = 3.4 } = {}) {
      p.use(mat, ...cloth), knGirdle(p, y - wide / 2, y + wide / 2, off, { folds: 0.4 });
      ends && (p.on(knB.front), p.ball(side, y, 11.4 + off, 2.8, 2.5, 1.8, 7, 5), p.with({ flutter: 0.04 }, () => { for (const [x, l, d] of [[1.4, ends, 0], [-1.6, ends * 0.72, 1]]) p.tube([[side, y, 12 + off], [side + x, y - l * 0.35, 13.6 + off - d], [side + x * 1.6, y - l, 16.2 + off - d]], [[1.6, 0.6], [2.4, 0.45], [2.9, 0.35]], { seg: 5 }); }));
    }
    // The soldier's waistcoat in the army's colour with a broad border and the round badge before and behind
    function vest(p, { cloth = [1, 1], border = [cream, 0], hem = 76, off = 3.4, flare = 4.6, R = 8.6, seed = 2, mat = "wool", ring = 0, slit = 1 } = {}) {
      p.use(mat, ...cloth), knCoat(p, { hem, top: 149.6, off, flare, folds: 0.6, seed }), hemBand(p, border, { hem, off, flare, wide: 4.2, mat, folds: 0.6, seed });
      for (const k of xe) p.use(mat, ...cloth), knEastTube(p, k, false, -0.10, 0.10, 3.0, { seg: 12, step: 0.09, thick: p.far ? 0 : 0.6 }), p.use(mat, ...border), knEastTube(p, k, false, 0.07, 0.16, 3.5, { seg: 12, step: 0.09, thick: p.far ? 0 : 0.6 }), slit && !p.far && knEastStrip(p, [[k * 1.57, hem + 1], [k * 1.57, 98]], { wide: 2.6, off: off + 0.9, n: 5, thick: p.far ? 0 : 0.4, skirt: { hem, flare } });
      p.on(knTorsoBone).loft([[147.2, 14.4, 11.9, 12.6, -1], [150.4, 12.0, 11.2, 11.4, -0.6], [153.2, 9.8, 10.2, 10.0, -0.2]], { seg: 16, thick: p.far ? 0 : 0.6 });
      knEastMon(p, { y: 127, R, off: off + 1.0, row, ring }), knEastMon(p, { y: 127, th: Math.PI, R, off: off + 1.0, row, ring });
    }
    // A cloth round the neck
    function scarf(p, cloth = [1, 1]) { p.use("wool", ...cloth).on((x, y) => [2, 3, knStep(147, 156, y)]), p.loft([[146.4, 15, 12.8, 14.4, -1], [150, 12.6, 11.8, 12.8, -0.5], [154.4, 9.8, 10.2, 10.6, 0.1], [155.6, 8.8, 9.0, 9.8, 0.2]], { seg: 18, smooth: 2, fold: (th, t) => Math.sin(th * 3 + t * 5) * 0.7 }), p.on(knB.chest).with({ flutter: 0.03 }, () => p.tube([[2, 148, 12.6], [4, 141, 15], [4.6, 132, 15.6]], [[1.8, 0.8], [2.6, 0.6], [2.9, 0.4]], { seg: 5 })); }

    // ----- Armour -----
    // The long studded coat: cloth without, iron plates within, closed down the front with toggles
    function studded(p, { cloth = [1, 1], trim = [ochre, 0], hem = 58, off = 3.0, flare = 6, flaps = 1, toggles = 1, seed = 1, wide = 5.4, tmat = "wool" } = {}) {
      p.use("brig", ...cloth), knCoat(p, { hem, top: 150, off, flare, folds: 0.35, square: 2.35, seed }), hemBand(p, trim, { hem, off, flare, wide, mat: tmat, folds: 0.35, seed }), p.use(tmat, ...trim);
      for (const k of xe) knEastStrip(p, [[k * 0.085, hem + 1], [k * 0.095, 84], [k * 0.105, 106], [k * 0.105, 128], [k * 0.12, 149]], { wide: 2.4, off: off + 1.0, n: 12, thick: p.far ? 0 : 0.5, skirt: { hem, flare } }), p.far || knEastStrip(p, [[k * 1.57, hem + 1], [k * 1.57, 98]], { wide: 3, off: off + 1.0, n: 5, thick: p.far ? 0 : 0.4, skirt: { hem, flare } });
      p.on(knTorsoBone).loft([[148.4, 12.2, 10.6, 11.2, -0.8], [151.2, 10.2, 9.6, 10.2, -0.4], [154.0, 9.0, 8.8, 9.6, 0]], { seg: 16, thick: p.far ? 0 : 0.7 });
      if (toggles && !p.far) p.use("brass", P.gold), [112, 120, 128, 136, 144].forEach((y) => { const [x, yy, z] = knEastOn(0, y, off + 1.9); p.on(knTorsoBone).tube([[-2.6, yy, z - 0.2], [2.6, yy, z - 0.2]], 0.55, { seg: 5 }), p.ball(0, yy, z + 0.3, 0.9, 0.9, 0.7, 6, 4); });
      if (flaps) for (const k of xe) p.use("brig", ...cloth), knEastTube(p, k, false, -0.12, 0.76, (t) => 3.4 + 0.8 * t, { seg: 10, thick: p.far ? 0 : 0.7, flat: 1 }), p.use(tmat, ...trim), knEastTube(p, k, false, 0.70, 0.84, 4.6, { seg: 10, step: 0.1 });
    }
    // Lamellar of small plates laced with purple cord: breast and back, broad guards on the arms, two long skirts split before and behind
    function lamellar(p, { hex = plate, dye = 1, trim = [ochre, 0], tmat = "wool", off = 3.2, hem = 62, arms = 1, flare = 6.4, metal = P.brass, mat = "kozane", lace = 1 } = {}) {
      const n = p.far ? 2 : 5, U = 1.0;
      p.use(mat, hex, dye * lace); for (let i = 0; i < n; i++) knEastPlate(p, knMix(104, 133, i / n), knMix(104, 133, (i + 1.08) / n), Math.PI, 3 * Math.PI, off + (n - i) * 0.12, { seg: 22, lip: 0.5 });
      for (const c of [0, Math.PI]) p.use(mat, hex, dye * lace), knEastPlate(p, 132.4, 145.4, c - U, c + U, off + 0.1, { seg: 10, rows: 2, lip: 0.4 }), p.use(tmat, ...trim), knEastStrip(p, [[c - 1.06, 133], [c - 1.0, 143.6], [c - 0.5, 146.4], [c, 146.2], [c + 0.5, 146.4], [c + 1.0, 143.6], [c + 1.06, 133]], { wide: 2.6, off: off + 0.8, n: 14, thick: p.far ? 0 : 0.7, bone: knTorsoBone });
      p.use("leather", umber); for (const k of xe) p.on(knB.chest).tube([[k * 9.8, 143.6, 11.6], [k * 11.4, 149.4, 6.6], [k * 11.8, 151.8, -1], [k * 11.4, 149.4, -9.4], [k * 10.2, 143.6, -13.2]], [[3.0, 0.9]], { seg: 5, up: [0, 1, 0] }), p.far || (p.use("brass", metal), p.on(knB.chest).ball(k * 10.2, 145.2, 12.6, 1.5, 1.5, 0.9, 7, 4), p.use("leather", umber));
      skirts(p, { hex, dye: dye * lace, trim, tmat, hem, off: off + 0.6, flare, mat });
      if (arms) for (const k of xe) guard(p, k, { hex, dye: dye * lace, trim, tmat, mat });
    }
    function guard(p, k, { hex = plate, dye = 1, trim = [ochre, 0], tmat = "wool", mat = "kozane", to = 0.76, off = 3.7 } = {}) {
      const n = p.far ? 1 : 4; p.use(mat, hex, dye); for (let i = 0; i < n; i++) knEastTube(p, k, false, knMix(-0.12, to, i / n), knMix(-0.12, to, (i + 1.12) / n), off + 0.35 * i, { seg: 10, thick: p.far ? 0 : 0.7, step: 0.14, flat: 1 });
      p.use(tmat, ...trim), knEastTube(p, k, false, to - 0.06, to + 0.07, off + 1.5, { seg: 11, step: 0.1, thick: p.far ? 0 : 0.5 });
    }
    function skirts(p, { hex = plate, dye = 1, trim = [ochre, 0], tmat = "wool", hem = 62, off = 3.8, flare = 6.4, mat = "kozane", gap = 0.10 } = {}) {
      const n = p.far ? 2 : 5, S = { hem, flare }, top = 104;
      for (const k of xe) {
        const a0 = k > 0 ? gap : Math.PI + gap, a1 = k > 0 ? Math.PI - gap : knTau - gap, low = (s) => hem + 5 * Math.pow(Math.abs(s * 2 - 1), 4);
        p.use(mat, hex, dye); for (let i = 0; i < n; i++) knEastSlat(p.on(knSkirtBone), p.seg(10, 4), 1, (s, t, o) => { const y = knMix(knMix(top, low(s), (i + 1.10) / n), knMix(top, low(s), i / n), t), th = knMix(a0, a1, s); [o.x, o.y, o.z] = knEastOn(th, y, off + 0.5 * (1 - t) + 0.12 * i, S); }, 0.7, 0);
        p.use(tmat, ...trim), p.grid(p.seg(12, 5), 1, (s, t, o) => { const th = knMix(a0, a1, s); [o.x, o.y, o.z] = knEastOn(th, low(s) - 1.2 + 4.6 * t, off + 1.5, S); }, { thick: p.far ? 0 : 0.6 });
        for (const a of p.far ? [] : [a0, a1]) knEastStrip(p, [[a, hem + 5], [a, 84], [a, top]], { wide: 2.6, off: off + 1.6, n: 7, thick: p.far ? 0 : 0.6, skirt: S });
      }
    }
    // Mountain pattern: small three-pointed plates locked into one another, gold on dyed leather
    const point3 = [0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3, r = i % 2 ? 0.34 : 1; return [Math.sin(a) * r, Math.cos(a) * r]; });
    function mountain(p, { y0, y1, a0, a1, off = 4, hex = 0xc99a3c, mat = "brass", size = 3.1, skirt = {}, bone = knTorsoBone } = {}) {
      if (p.far && p.mass) return; const s = p.far ? size * 2.5 : size * 1.14, R = 15.4, dx = s * 1.62 / R, dy = s * 1.42; let r = 0;
      p.use(mat, hex);
      for (let y = y0 + s * 0.6; y < y1; y += dy, r++) for (let a = a0 + (r % 2 ? dx / 2 : 0) + dx * 0.3; a < a1; a += dx) { const [x, yy, z] = knEastOn(a, y, off, skirt); p.on(...[].concat(bone(x, yy, z))), p.at(x, yy, z, y > 134 ? -0.10 : y < 104 ? -0.12 : 0, a, r % 2 ? Math.PI : 0, () => knEastScale(p, point3, s)); }
    }
    // Round mirrors of polished bronze on breast and back
    function mirrors(p, { off = 5.0, hex = P.gold, R = 5.2, two = 1, back = 1, face = 0xc9b27a } = {}) {
      for (const [th, y, r] of [...(two ? xe.map((k) => [k * 0.56, 131, R]) : [[0, 128, R * 1.35]]), ...(back ? [[Math.PI, 128, R * 1.35]] : [])]) { const [x, yy, z] = knEastOn(th, y, off); p.on(knB.chest).at(x, yy, z, -0.08, th, 0, () => { p.use("brass", hex), p.tube(Array.from({ length: 13 }, (_, i) => [Math.cos(i / 12 * knTau) * r, Math.sin(i / 12 * knTau) * r, 0.3]), 0.85, { seg: p.far ? 5 : 4, cap: "" }), p.use("steel", face), p.ball(0, 0, -0.2, r * 0.96, r * 0.96, 1.5, 12, 4), p.use("brass", hex), p.ball(0, 0, 1.0, 1.4, 1.4, 0.9, 7, 4); }); }
      if (two && !p.far) p.use("leather", umber), p.on(knB.chest), xe.forEach((k) => p.tube([knEastOn(k * 0.56, 136, off + 0.4), knEastOn(k * 0.66, 146, off + 0.2)], [[1.0, 0.4]], { seg: 4 })), p.tube([knEastOn(-0.24, 131, off + 0.6), knEastOn(0.24, 131, off + 0.6)], [[0.4, 0.9]], { seg: 4 });
    }
    // The face of a beast in gilded bronze, on the belt or biting the shoulder
    function beast(p, { hex = P.gold, ring = 0 } = {}) {
      p.use("brass", hex), p.ball(0, 0, 0, 5.4, 4.8, 2.8, p.far ? 9 : 11, p.far ? 4 : 5);
      if (p.far) return;
      for (const k of xe) p.tube([[k * 0.5, 1.4, 2.9], [k * 2.6, 2.9, 2.6], [k * 5.0, 1.6, 1.2]], [1.0, 1.15, 0.5], { seg: 5 }), p.tube([[k * 3.2, 3.6, 0.8], [k * 5.0, 6.4, 0.2], [k * 3.8, 7.8, -0.4]], [1.1, 0.8, 0.15], { seg: 5 }), p.ball(k * 3.6, -1.4, 1.9, 1.7, 1.4, 1.2, 7, 4);
      p.ball(0, -0.4, 2.9, 1.7, 1.2, 1.3, 7, 5);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.62 + i / 6 * 0.76); p.ball(Math.sin(a) * 5.0, Math.cos(a) * 4.6, 0.2, 1.5, 1.5, 1.2, 5, 3); }
      p.use("lacquer", 0x1c1512), xe.forEach((k) => p.ball(k * 2.1, 0.9, 2.5, 0.85, 0.75, 0.6, 6, 4)), p.ball(0, -2.7, 2.2, 2.7, 0.9, 0.9, 8, 4), p.use("bone", P.bone), xe.forEach((k) => p.tube([[k * 1.6, -2.2, 3.0], [k * 1.7, -3.8, 3.0]], [0.5, 0.1], { seg: 4 }));
      ring && (p.use("brass", hex), p.tube(Array.from({ length: 11 }, (_, i) => [Math.sin(i / 10 * knTau) * 2.6, -5.4 + Math.cos(i / 10 * knTau) * 2.6, 2.4]), 0.55, { seg: 5, cap: "" }));
    }
    function belt(p, { off = 5.0, hex = umber, metal = P.gold, face = 1, wide = 4.6, y = 103, plaques = 1 } = {}) {
      p.use("leather", hex), knGirdle(p, y - wide / 2, y + wide / 2, off, { folds: 0 }), p.use("brass", metal);
      if (plaques && !p.far) for (const a of [0.55, 0.95, 1.35, 2.2, 2.7, Math.PI, -0.55, -0.95, -1.35, -2.2, -2.7]) { const [x, yy, z] = knEastOn(a, y, off + 0.8); p.on(knB.hips, knB.belly, 0.5).at(x, yy, z, 0, a, 0, () => p.slab([[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]], 0, 0.6)); }
      const [x, yy, z] = knEastOn(0, y - 0.6, off + 0.8); face ? (p.on(knB.belly).at(x, yy, z, 0, 0, 0, () => p.scaled(face, face, face, () => beast(p, { hex: metal, ring: 1 })))) : p.on(knB.belly).ball(x, yy, z, 3.6, 3.0, 1.0, 9, 4);
    }
    function beastShoulders(p, { hex = P.gold, s = 1.15 } = {}) { for (const k of xe) { const [x, y, z] = knEastLimb(k, false, 0.12, 0.35 * k, 5.4); p.on(knArmBone(k)).at(x + (k > 0 ? 0.6 : -4.6), y + (k > 0 ? 6.0 : 3.6), z - (k > 0 ? 6.4 : 4.4), k > 0 ? -0.85 : -0.40, k * (k > 0 ? 1.7 : 1.32), 0, () => { const m = k > 0 ? s * 0.74 : s; p.scaled(m, m, m, () => beast(p, { hex })); }); } }
    // The cloud collar: four lobes of brocade over breast, back and shoulders, edged with gold
    function cloudCollar(p, { cloth = [1, 1], edge = P.gold, off = 0, big = 1, back = 1 } = {}) {
      const L = (th) => (16.4 + 8.2 * Math.pow(Math.abs(Math.cos(2 * th)), 0.8) + (p.far ? 0 : 1.1 * Math.cos(12 * th))) * big * (1 - (1 - back) * knStep(0.25, 0.75, -Math.cos(th))), put = (th, u, o, up = 0) => {
        const S = Math.sin(th), c = Math.cos(th), E = 13.4 * S * S + 4.6 * c * c, s = u * L(th), a = Math.min(s, E), d = Math.max(0, s - E), y = 154.6 - a * 0.20 - d * 0.96;
        o.x = S * (9.4 + a + d * 0.18 + off + up), o.z = c * ((c > 0 ? 8.6 : 9.8) + a + d * (c > 0 ? 0.22 : 0.16) + off + up) - 0.8, o.y = y + up * 0.6;
      }, bone = (x, y) => { const a = Math.abs(x); return a > 15 ? [2, x > 0 ? 5 : 8, knStep(14, 26, a) * 0.45] : [2, 3, knStep(151, 156, y) * 0.6]; };
      p.use("damask", ...cloth).on(bone).grid(p.seg(48, 14), p.far ? 2 : 5, (s, t, o) => put(Math.PI + s * knTau, 1 - t, o));
      p.use("gild", edge), knEastSlat(p, p.seg(48, 14), 1, (s, t, o) => put(Math.PI + s * knTau, 1.03 - 0.13 * t, o, 0.8), 1.0, 0);
      if (!p.far) for (const c of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) p.grid(14, 1, (s, t, o) => { const a = -s * knTau, r = 0.115 + 0.05 * t; put(c + Math.cos(a) * r * 1.1, 0.70 + Math.sin(-a) * r * 1.0, o, 0.8); });
    }
    // Quilted cotton: a thick coat in wide seams with small nails, as poor men's armour
    function padded(p, { cloth = [1, 1], trim = [cream, 0], hem = 70, off = 2.8, flare = 5.4, sleeve = 0.82, seed = 1 } = {}) {
      p.use("quilt", ...cloth), knCoat(p, { hem, top: 150, off, flare, folds: 0.4, seed }), xe.forEach((k) => knEastTube(p, k, false, -0.12, sleeve, (t) => 3.0 + 0.6 * t, { seg: 11, thick: p.far ? 0 : 0.8 })), hemBand(p, trim, { hem, off, flare, wide: 3.4, folds: 0.4, seed }), cuffs(p, trim, sleeve, 4.4), knEastCollar(p, { off: off + 1.2, wide: 3.8, hex: trim[0], dye: trim[1], snug: 1, end: 104 });
    }
    // Guards on the forearms: leather, or gilded plates
    function bracers(p, { hex = clay, mat = "leather", trim = [ochre, 0], from = 1.24 } = {}) { for (const k of xe) p.use(mat, hex), knEastTube(p, k, false, from, 1.88, 2.3, { seg: 10, thick: p.far ? 0 : 0.6 }), p.use("wool", ...trim), knEastTube(p, k, false, from - 0.02, from + 0.06, 3.0, { seg: 10, step: 0.1 }), knEastTube(p, k, false, 1.82, 1.90, 2.9, { seg: 10, step: 0.1 }); }

    // ----- Heads -----
    // A tuft of dyed horse hair that spills from a gilded cup in loose locks
    function topTuft(p, y, { hex = tuft, dye = 0, len = 13, r = 8, rod = 0 } = {}) {
      const top = y + rod; rod && (p.on(4).use("brass", P.gold), p.tube([[0, y - 1, 0], [0, top + 1, 0]], [1.1, 0.8], { seg: 6 }));
      p.on(knB.crest).use("plume", hex, dye);
      if (p.far) p.with({ flutter: 0.05 }, () => p.loft([[top - len, r * 0.94, r * 0.94, r * 1.1, -1], [top - len * 0.5, r * 0.80, r * 0.80, r * 0.9], [top + 1, 1.3, 1.3]], { seg: 9 }));
      else {
        p.loft([[top - len * 0.52, r * 0.50, r * 0.50, r * 0.5], [top + 0.6, 1.2, 1.2]], { seg: 9 });
        for (let i = 0; i < 9; i++) { const a = i / 9 * knTau + 0.3, q = 0.82 + 0.30 * Math.sin(i * 2.7 + 1), S = Math.sin(a), c = Math.cos(a), w = r * (0.92 + 0.14 * Math.sin(i * 4.1)); p.with({ flutter: 0.05 }, () => p.tube([[S * 0.6, top + 0.4, c * 0.6], [S * w * 0.62, top - len * 0.10, c * w * 0.62 - 0.4], [S * w * 0.98, top - len * 0.46 * q, c * w * 0.98 - 1.0], [S * w * 1.04, top - len * q, c * w * 1.04 - 1.8]], [[1.1, 0.9], [2.4, 1.4], [2.5, 1.3], [0.4, 0.25]], { seg: 5 })); }
      }
      p.on(4).use("brass", P.gold), p.ball(0, top + 1.6, 0, 1.7, 2.2, 1.7, 7, 5);
    }
    // Neck and cheek flaps of studded cloth with a broad border
    function neckFlaps(p, { cloth = [1, 1], trim = [ochre, 0], mat = "brig", low = 143 } = {}) {
      const L = [[low, 18.6, 12.4, 18.4, -1.6], [152, 15.4, 11.6, 16, -1], [160, 12.0, 11, 13.6, -0.3], [168.4, 11.0, 10.8, 12.6, 0]], A = 0.92;
      p.on(knNeckBone).use(mat, ...cloth), p.loft(L, { arc: [A, knTau - A], seg: 18, smooth: 2 }), p.use("wool", ...trim), p.loft([[low - 0.6, 19.2, 13, 19, -1.6], [low + 3, 18.2, 12.8, 18, -1.5]], { arc: [A, knTau - A], seg: 18, thick: p.far ? 0 : 0.5 });
      p.far || xe.forEach((k) => p.tube([[low + 1, 18.8, 12.6], [152, 15.7, 11.8], [160, 12.4, 11.2], [167, 11.2, 11]].map(([y, w, f]) => [k * Math.sin(A) * w, y, Math.cos(A) * f - 0.6]), [[0.7, 1.4]], { seg: 5 }));
      p.use("wool", ...trim), p.tube([[8.8, 156, 6.4], [5, 151.6, 8.8], [0, 150.2, 9.8], [-5, 151.6, 8.8], [-8.8, 156, 6.4]], 0.7, { seg: 5, cap: "" });
    }
    // The iron cap of the soldiers. wing: gilded phoenix wings; rod: how high the tuft stands; flag: a small pennon on the point
    function helmet(p, { hex = steel, trim = P.brass, cloth = [1, 1], border = [ochre, 0], brim = 0, wing = 0, rod = 6, hair = {}, pheasant = 0, flaps = "brig", ribs = 8, low = 143, eyes = 0 } = {}) {
      p.on(4).use("steel", hex), p.loft([[167.4, 10.7, 11.7, 12.2, 0], [173, 10.6, 11.6, 12.0, 0], [178.6, 8.6, 9.4, 9.8, 0], [183.4, 4.8, 5.2, 5.6, 0], [186.6, 1.8, 1.8, 1.8, 0]], { seg: p.far ? 18 : 24, smooth: 2, cap: "t", fold: p.far ? null : (th) => 0.5 * Math.pow(Math.abs(Math.cos(th * ribs / 2)), 12) });
      p.use("brass", trim), p.loft([[166.6, 11.2, 12.3, 12.7, 0], [170.2, 11.3, 12.3, 12.7, 0]], { seg: 20, thick: p.far ? 0 : 0.6 }), p.loft([[184.4, 4.2, 4.2, 4.4, 0], [187.6, 2.2, 2.2, 2.2, 0], [189.4, 1.6, 1.6, 1.6, 0]], { seg: 10, cap: "t" });
      brim ? (p.use("steel", hex), p.loft([[164.6, 17.2, 18.2, 18.2, 0], [167.8, 11.6, 12.6, 12.9, 0]], { seg: 24, thick: p.far ? 0 : 0.6 }), p.use("brass", trim), p.loft([[164.2, 17.4, 18.4, 18.4, 0], [165.4, 17.2, 18.2, 18.2, 0]], { seg: 24, thick: p.far ? 0 : 0.5 })) : (p.grid(p.seg(11, 5), 1, (s, t, o) => { const a = (s - 0.5) * 2.0, r = 1 + (1 - t) * 0.26; o.x = Math.sin(a) * 11.6 * r, o.z = Math.cos(a) * 12.5 * r, o.y = 166.0 + t * 1.8; }, { thick: p.far ? 0 : 0.6 }));
      p.far || (p.use("brass", trim), p.slab([[-2.6, 169], [2.6, 169], [3.4, 174], [0, 180.6], [-3.4, 174]], 12.4, 0.9), p.ball(0, 173.2, 13.2, 1.4, 1.8, 0.9, 7, 4));
      eyes && (p.use("brass", P.gold), xe.forEach((k) => p.ball(k * 5.6, 175, 10.4, 2.2, 1.9, 1.2, 8, 4)));
      if (wing) { p.use("brass", P.gold); for (const k of xe) p.at(k * 11.2, 168.6, 1.4, 0, Math.PI / 2 - k * 0.34, 0, () => p.scaled(wing, wing, 1, () => { p.slab([[-3, -2], [5, -3], [12, 0], [19, 7], [25, 18], [18.4, 12.6], [21, 22], [14.4, 14.4], [15.4, 23.6], [9.6, 14.4], [9.0, 21], [4.6, 11], [0, 9]], 0, 1.2), p.far || (p.use("lacquer", 0x3a1f2a), p.slab([[0, 0.6], [5, 0.2], [11, 3], [16, 8.6], [9, 6.4], [3.6, 6]], 0, 1.7), p.use("brass", P.gold)); })); }
      flaps && neckFlaps(p, { cloth, trim: border, mat: flaps, low });
      hair && topTuft(p, 189, { rod, ...hair });
      pheasant && plumes(p);
    }
    // Two long feathers of the pheasant that sway behind a commander
    function plumes(p) {
      p.on(4).use("brass", P.gold); for (const k of xe) p.tube([[k * 6.4, 176, -6], [k * 8.2, 184, -8]], [1.7, 1.3], { seg: 7 });
      for (const k of xe) { const at = (t) => [k * (8.2 + 15 * t + 7 * Math.sin(t * 2.6)), 184 + 58 * Math.sin(t * 2.0) - 14 * t * t, -8 - 54 * Math.pow(t, 1.5)], n = p.far ? 3 : 9; for (let i = 0; i < n; i++) p.on(knB.crest).use("plume", [0x8a4f22, 0xcaa15c, 0x3a241a][i % 3]), p.with({ flutter: 0.10 }, () => p.tube([at(i / n), at((i + 0.5) / n), at((i + 1.04) / n)], [[0.5, 2.6 - 1.7 * i / n], [0.5, 2.5 - 1.7 * i / n], [0.5, 2.4 - 1.7 * (i + 1) / n]], { seg: 4, cap: "" })); }
    }
    // The broad felt hat of the garrisons, its brim a little rolled, with a red tuft
    function feltHat(p, { hex = 0x4e3b2c, band = [1, 1], hair = {}, R = 17.6 } = {}) {
      p.on(4).use("wool", hex), p.loft([[168.6, R, R, R, 0], [166.8, R - 2.6, R - 2.6, R - 2.6, 0], [167.6, 12.4, 13, 13.6, 0], [169, 10.6, 11.6, 12.2, 0], [175, 10.0, 10.8, 11.4, 0], [180, 7.4, 8, 8.4, 0], [182.6, 1.4, 1.4, 1.4, 0]], { seg: 24, smooth: 2, cap: "t", thick: p.far ? 0 : 0.8, tilt: 0.05, fold: (th, t) => t < 0.4 ? Math.sin(th * 3 + 0.6) * 0.5 : 0 });
      p.use("wool", ...band), p.loft([[169.2, 11.2, 12.1, 12.8, 0], [172.8, 10.9, 11.8, 12.4, 0]], { seg: 18, thick: p.far ? 0 : 0.5, tilt: 0.05 }), hair && topTuft(p, 183, { len: 10, r: 6.4, ...hair });
      p.use("wool", ...band), p.tube([[9.4, 166, 2], [7.7, 158, 5], [0, 151.8, 7.6], [-7.7, 158, 5], [-9.4, 166, 2]], 0.6, { seg: 5, cap: "" });
    }
    // The bamboo hat: a tall cone
    function coneHat(p, { hex = 0xb39450, band = 1 } = {}) {
      p.on(4).use("straw", hex), p.loft([[164.8, 19.4, 19.4, 19.4, 0], [165.6, 19.6, 19.6, 19.6, 0], [171.4, 13.4, 13.4, 13.4, 0], [177.6, 7.2, 7.2, 7.2, 0], [183.6, 2.0, 2.0, 2.0, 0], [185.6, 0.6, 0.6, 0.6, 0]], { seg: 24, cap: "t", thick: p.far ? 0 : 0.7, tilt: 0.10, back: ["straw", 0x6d5530, 0], shade: (th, t) => 0.90 + 0.14 * Math.sin(th * 12 + t * 26) }), p.use("wool", 1, 1);
      band && p.loft([[173.6, 11.8, 11.8, 11.8, 0], [176.4, 9.0, 9.0, 9.0, 0]], { seg: 18, thick: p.far ? 0 : 0.4, tilt: 0.10 }), p.tube([[9.4, 166, 2], [7.7, 158, 5], [0, 151.8, 7.6], [-7.7, 158, 5], [-9.4, 166, 2]], 0.6, { seg: 5, cap: "" });
    }
    // The soldier's head cloth: wound slantwise round the brow, drawn back over the hair and knotted low behind
    function headWrap(p, { cloth = [1, 1], knot = 1, band = null } = {}) {
      const ply = (th, y) => Math.pow(Math.abs(Math.sin(y * (p.far ? 0.42 : 0.62) + Math.sin(th + 0.5) * 1.9 + 0.4)), p.far ? 1 : 0.6), fold = (th, t, y) => 1.1 * ply(th, y) - 0.5, shade = (th, t, y) => p.far ? 0.60 + 0.46 * ply(th, y) : 0.72 + 0.32 * ply(th, y);
      p.on(4).use("wool", ...cloth), p.loft([[165.8, 10.4, 11.0, 12.4, 0], [169.4, 11.0, 11.9, 13.2, 0], [173.2, 10.7, 11.0, 13.2, -0.2], [176.2, 9.4, 9.4, 11.8, -0.4], [178.4, 6.8, 6.4, 8.8, -1.0], [179.6, 3.4, 2.8, 5.2, -1.8], [179.8, 0.8, 0.4, 2.2, -2.2]], { seg: 24, smooth: 2, cap: "t", fold, shade });
      // The second step of the soft cap: over the knot of hair, higher behind than before, with a crease where the cord runs
      const edge = (th) => -0.7 * Math.cos(th * 4);
      p.on(4).loft([[172.6, 8.8, 4.0, 7.6, -5.0], [177.4, 8.2, 4.4, 7.0, -5.4], [182.2, 7.6, 4.6, 6.0, -6.2], [185.4, 6.4, 3.8, 4.8, -7.0], [186.2, 0.6, 0.6, 0.6, -7.2]], { seg: 16, smooth: 2, cap: "t", fold: (th, t) => edge(th) * Math.min(1, (1 - t) * 4) + (p.far ? 0 : 0.35 * Math.sin(th * 7 + t * 5)), shade: (th, t) => 0.80 + 0.26 * t });
      if (band) p.use("wool", ...band), p.loft([[166.2, 11.2, 12.0, 13.2, 0], [169.8, 11.9, 12.8, 14.0, 0]], { seg: 20, thick: p.far ? 0 : 0.5, tilt: 0.05 }), p.use("wool", ...cloth);
      // Ends: in front two short ears over the brow, or two long tails down the back
      if (knot === 1) p.with({ flutter: 0.05 }, () => { for (const k of xe) p.tube([[k * 0.6, 171.6, 12.6], [k * 3.4, 175.0, 14.4], [k * 7.0, 176.8, 13.6]], [[1.2, 0.9], [2.4, 0.8], [1.3, 0.4]], { seg: 6 }); }), p.ball(0, 171.4, 13.2, 2.6, 2.2, 1.8, 8, 5);
      p.with({ flutter: 0.06 }, () => { for (const k of xe) p.tube([[k * 0.8, 169, -13.4], [k * 3.4, 162, -16.8], [k * 5.4, knot ? 155 : 146, -18.4]], [[1.7, 0.6], [2.9, 0.5], [2.6, 0.35]], { seg: 5 }); }), p.ball(0, 169.4, -13.8, 2.7, 2.2, 1.8, 8, 5);
    }
    // His own hair drawn up, the knot wrapped in a cloth of the army's colour with hanging ends, a band across the brow
    function topKnot(p, { cloth = [1, 1], band = [1, 1], pin = 1 } = {}) {
      const comb = (th, t, y) => p.far ? 0 : Math.sin(th * 13 + y * 0.12) * 0.28;
      p.on(4).use("hair", 0x1a1512), p.loft([[159, 8.9, 5, 10.8, -0.2], [164, 9.5, 7, 11.4, 0.1], [169, 9.7, 9.4, 11.4, 0.2]], { arc: [1.0, knTau - 1.0], seg: 18, smooth: 2, fold: comb }), p.loft([[168.6, 9.6, 10.0, 11.3, 0.2], [173.4, 8.8, 9.4, 10.6, 0], [178, 5.8, 6.2, 7.2, -0.8], [180.8, 2.8, 2.8, 3.4, -2.0]], { seg: 20, smooth: 2, cap: "t", fold: comb });
      p.at(0, 179.6, -2.4, -0.24, 0, 0, () => {
        p.use("wool", ...cloth), p.loft([[-0.6, 3.6, 3.6], [1.6, 4.6, 4.6], [5.4, 5.0, 5.0], [8.6, 3.8, 3.8], [10.0, 1.0, 1.0]], { seg: 12, smooth: 2, cap: "t", fold: (th) => p.far ? 0 : Math.sin(th * 5) * 0.5 }), p.use("wool", ...(cloth[1] ? [cream, 0] : [1, 1])), p.loft([[0.2, 4.4, 4.4], [1.8, 4.9, 4.9]], { seg: 11, thick: p.far ? 0 : 0.4 });
        p.use("wool", ...cloth), p.with({ flutter: 0.06 }, () => { for (const k of xe) p.tube([[k * 1.2, 1, -3.8], [k * 3.6, -5, -8.6], [k * 5.0, -17 - 3 * k, -12.0]], [[1.1, 0.5], [2.1, 0.4], [2.2, 0.3]], { seg: 5 }); });
        pin && (p.use("brass", P.gold), p.tube([[-8.2, 4.2, 0], [8.2, 5.0, 0]], 0.6, { seg: 5 }), p.ball(8.4, 5.0, 0, 1.1, 1.1, 1.1, 6, 4));
      });
      p.use("wool", ...band), p.loft([[166.8, 10.1, 10.9, 12.0, 0.1], [169.0, 10.6, 11.4, 12.5, 0.1], [171.0, 10.2, 11.0, 12.0, 0]], { seg: 18, smooth: 2, thick: p.far ? 0 : 0.4, tilt: 0.05 }), p.with({ flutter: 0.05 }, () => { for (const k of xe) p.tube([[k * 0.8, 169, -12], [k * 2.6, 163, -15], [k * 3.6, 153, -16]], [[1.2, 0.4], [1.7, 0.35], [1.6, 0.3]], { seg: 4 }); });
    }
    // The fur cap of the northern horsemen, flaps over the ears
    function furCap(p, { cloth = [1, 1], fur = 0x6a5038, hair = {} } = {}) {
      p.on(4).use("wool", ...cloth), p.loft([[170, 10.6, 11.4, 12.4, 0], [176, 9.4, 10, 11, 0], [181.6, 5.8, 6.2, 6.8, 0], [185.4, 1.4, 1.4, 1.6, 0]], { seg: 16, smooth: 2, cap: "t" });
      p.use("fur", fur), p.loft([[166.4, 10.8, 11.6, 12.8, 0], [168.4, 12.8, 13.6, 14.6, 0], [172.4, 12.6, 13.4, 14.4, 0], [174, 10.6, 11.6, 12.4, 0]], { seg: 20, smooth: 2, fold: (th) => Math.sin(th * 15) * 0.4 }), p.on(knNeckBone), p.loft([[152, 11.6, 9, 14, -0.6], [160, 11.6, 9.4, 13.4, -0.2], [168, 11.4, 10, 13, 0]], { arc: [1.12, knTau - 1.12], seg: 14, thick: p.far ? 0 : 1.0, fold: (th) => Math.sin(th * 9) * 0.4 });
      hair && topTuft(p, 185, { len: 8, r: 4.6, ...hair });
    }
    // The crown of an abbot: five petals of gold round a purple cap
    function lotusCrown(p) {
      p.on(4).use("damask", 1, 1), p.loft([[166.8, 10.3, 11, 12.2, 0], [173, 10.8, 11.6, 12.4, 0], [180, 9.0, 9.6, 10.4, 0], [185.6, 3.6, 3.8, 4.2, 0], [187, 1, 1, 1, 0]], { seg: 18, smooth: 2, cap: "t" }), p.use("gild", P.gold), p.loft([[166.2, 10.9, 11.7, 12.8, 0], [169.4, 11.1, 12, 13, 0]], { seg: 20, thick: p.far ? 0 : 0.5 }), p.ball(0, 188, 0, 1.8, 2.2, 1.8, 7, 5);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.62; p.use("gild", P.gold), p.at(Math.sin(a) * 11.6, 169, Math.cos(a) * 12.6, 0.16, a, 0, () => { p.slab([[-3.4, 0], [3.4, 0], [4.2, 5.4], [2.4, 10.6], [0, 14.6], [-2.4, 10.6], [-4.2, 5.4]], 0, 0.8), p.far || (p.use("arms", 1, 1), p.slab([[-2.3, 1.4], [2.3, 1.4], [2.8, 5.4], [0, 10.8], [-2.8, 5.4]], 0.5, 0.4, { map: () => [1.06 / 4, (row + 0.06) / 8] })); }); }
      p.use("damask", 1, 1).on(knNeckBone), p.with({ flutter: 0.04 }, () => xe.forEach((k) => p.tube([[k * 10.4, 167, 1], [k * 12.4, 154, 5], [k * 12.8, 138, 13.6]], [[2.0, 0.6], [2.5, 0.5], [2.6, 0.4]], { seg: 5 })));
    }

    // ----- Small things -----
    // The hood of the tiger men: a round head with ears, brow stripes, fangs over the eyes of the man
    function tigerHood(p) {
      const hex = 0xb27a34, dark = 0x2c1d14;
      p.on(4).use("fur", hex), p.loft([[166.4, 10.9, 11.6, 13, 0], [171, 11.6, 12.8, 13.6, 0], [177.4, 10.6, 11.6, 12, 0], [182.0, 7.0, 7.6, 8.2, 0], [184.2, 1, 1, 1.4, 0]], { seg: 20, smooth: 2, cap: "t" });
      for (const k of xe) p.use("fur", hex), p.at(k * 8.0, 181.2, 1.0, 0, k * 0.4, -k * 0.5, () => { p.ball(0, 2.2, 0, 3.2, 3.8, 1.5, 9, 5), p.use("fur", dark), p.ball(0, 2.4, 0.9, 1.9, 2.4, 1.0, 8, 4); });
      p.use("fur", 0xcdb890), p.ball(0, 171.4, 13.4, 4.4, 2.8, 2.8, 9, 5), xe.forEach((k) => p.ball(k * 4.4, 176.8, 11.0, 2.2, 1.2, 1.0, 7, 4)), p.use("lacquer", 0x1c1512), xe.forEach((k) => p.ball(k * 4.2, 175.0, 12.2, 1.4, 1.1, 0.8, 7, 4)), p.ball(0, 173.0, 15.9, 1.8, 1.1, 0.8, 7, 4), p.use("bone", P.bone), xe.forEach((k) => p.tube([[k * 2.8, 169.8, 14.4], [k * 2.9, 165.4, 14.6]], [0.9, 0.1], { seg: 5 }));
      p.use("fur", dark); for (const [y, r, a] of [[179.6, 9.4, 0.34], [181.6, 7.6, 0.26]]) p.far || p.tube([-1, -0.4, 0.4, 1].map((q) => [Math.sin(q * a) * r, y + 0.5 - Math.abs(q), Math.cos(q * a) * r + 0.6]), [[0.7, 0.4]], { seg: 4 });
      for (const k of xe) for (const [y, z] of [[176.6, -1], [173.4, 1.4], [170.2, -0.6]]) p.tube([[k * 9.6, y + 1, z + 6.6], [k * 11.8, y, z], [k * 9.8, y - 0.8, z - 8]], [[0.3, 0.3], [0.7, 1.1], [0.2, 0.3]], { seg: 4 });
      p.on(knNeckBone).use("fur", hex), p.loft([[145, 15.6, 10, 17, -1], [156, 12, 10, 14.2, -0.4], [168, 11.4, 10.4, 13, 0]], { arc: [1.0, knTau - 1.0], seg: 16, thick: p.far ? 0 : 1 });
    }
    function tigerLegs(p) { p.use("fur", 0x2c1d14); for (const k of xe) [0.34, 0.52, 0.70, 0.88, 1.04].forEach((t, i) => knEastTube(p, k, true, t, t + 0.055, (u) => 1.8 + 3.4 * Math.pow(knStep(0.05, 1.05, u), 0.8), { seg: 8, step: 0.06, arc: i % 2 ? [-1.2, 1.4] : [1.0, 3.6] })); }
    // Small wooden bottles of measured powder on a strap
    function bottles(p) { knStrap(p, 1, { hex: umber, off: 5.0, wide: 1.7 }); if (p.mass) return; for (let i = 0; i < (p.far ? 4 : 7); i++) { const t = i / (p.far ? 3 : 6), [x, y, z] = knEastOn(knMix(0.60, -0.76, t), knMix(138, 113, t), 6.2); p.on(knTorsoBone).use("lacquer", 0x8a4a2a), p.loft([[y - 5, 1.4, 1.4, 1.4, z, x], [y + 0.6, 1.8, 1.8, 1.8, z, x], [y + 2.6, 0.9, 0.9, 0.9, z, x]], { seg: 6, cap: "bt" }), p.far || (p.use("wool", 1, 1), p.ball(x, y + 3.2, z, 1.1, 0.9, 1.1, 6, 4)); } }
    // A tally of wood with a tassel that names his company
    function tally(p, th = 0.9, off = 6) { if (p.far) return; const [x, y, z] = knEastOn(th, 96, off); p.on(knB.hips, x > 0 ? knB.thighL : knB.thighR, 0.4).at(x, y, z, 0, th, 0, () => { p.use("lacquer", 0x9a6236), p.slab([[-1.8, -4.4], [1.8, -4.4], [2.1, 1.6], [0, 3.2], [-2.1, 1.6]], 0, 0.8), p.use("brass", P.gold), p.ball(0, 0.4, 0.5, 1.1, 1.1, 0.4, 7, 4), knEastTassel(p, 0, -6, 0, 7, 1, 1, 1.2); }); }
    // The curved sabre in its sheath at the left hip; the blade itself is in his hand

    // ----- Whole suits -----
    // The man of the line. inner: the jacket; then vest, padded coat, studded coat or lamellar over it
    knSuit.jadeFoot = function (p, a) {
      const skin = a.skin, over = a.vest || a.studded || a.lamellar || a.padded;
      if (knSeated) { const up = (q, low) => q && { ...q, hem: Math.max(q.hem ?? 60, low), flare: 4.4 }; a = { ...a, inner: { ...up(a.inner || {}, over ? 95 : 86), band: over ? 0 : 1 }, vest: up(a.vest, 82), studded: up(a.studded, 80), lamellar: up(a.lamellar, 80), padded: up(a.padded, 82) }; }
      // Under a long armoured coat the breeches are narrow, so that no thigh comes through the skirts in a lunge
      const long = !knSeated && Math.min(a.studded?.hem ?? 99, a.lamellar?.hem ?? 99) < 62;
      legs(p, { hose: a.hose || (long ? ["wide", ash, 0, 0.8] : undefined), shin: a.shin, boot: a.boot, shoe: a.shoe, skin });
      jacket(p, { cloth: [sand, 0], hem: over ? 70 : 78, folds: over ? 0.5 : 0.9, off: over ? 0.9 : 1.3, band: over ? 0 : 1, seed: a.v + 1, ...a.inner, skin });
      // A veteran's borders are gilded (the roster hands him a trim)
      const old = typeof a.trim === "number" ? { trim: [a.trim, 0], tmat: "gild", ring: a.trim } : {};
      a.padded && padded(p, { seed: a.v + 2, ...a.padded }), a.lamellar && lamellar(p, { ...a.lamellar, ...old }), a.studded && studded(p, { seed: a.v + 2, ...a.studded, ...old }), a.vest && vest(p, { seed: a.v + 3, ...a.vest, ...old });
      a.bracers && bracers(p, a.bracers === 1 ? {} : a.bracers), a.sash && sash(p, a.sash), a.belt && belt(p, a.belt);
    };
    // The robe of priests and officers with great sleeves and a coloured border
    knSuit.jadeRobe = function (p, a) {
      const { cloth = [cream, 0], mat = "wool", border = [1, 1], hem = 12, wide = 8, sleeve = 1.84, under = [cream, 0] } = a;
      knHose(p, "wool", ash, 0, 0.8, { to: 1.7 }), knFeet(p, 0x3a2c22, { high: 1.6 }), p.use("wool", ...under), knCoat(p, { hem: hem - 7, top: 108, off: 0.6, flare: 7.6, folds: 1, n: 8, under: hem + 6, seed: a.v + 2 }), knSleeves(p, "wool", ...under, 0.8, { from: 0.9, to: 1.94, folds: 0.4 });
      jacket(p, { cloth, mat, border, hem, off: 1.6, flare: 9.6, folds: 1.1, sleeve, wide, snug: 1, seed: a.v + 1, skin: a.skin }), a.sash && sash(p, a.sash);
    };
    // Gilded harness of a commander
    knSuit.jadeHarness = function (p, a) {
      const { cloth = [1, 1], hex = gilt, rim = [1, 1] } = a, hem = knSeated ? 80 : a.hem || 60, S = { hem, flare: knSeated ? 4.4 : 6.4 };
      legs(p, { hose: ["wide", 0.72, 1, knSeated ? 3.4 : 1.4, "damask"], boot: 0x3a2a20, skin: a.skin }), jacket(p, { cloth, mat: "damask", border: [ochre, 0], hem: knSeated ? 93 : hem - 12, off: 0.9, flare: S.flare + 0.6, folds: 0.8, sleeve: 1.66, wide: 4.6, seed: a.v + 1, skin: a.skin, band: knSeated ? 0 : 1 });
      // Breast, back and skirts of mountain plates on leather, framed in brocade
      p.use("lames", 0x9a7432), knEastPlate(p, 104, 133.4, Math.PI, 3 * Math.PI, 3.3, { seg: 24, rows: 2, lip: 0.4 }), [0, Math.PI].forEach((c) => knEastPlate(p, 132.6, 146, c - 1.0, c + 1.0, 3.4, { seg: 10, rows: 2, lip: 0.3 })), skirts(p, { hex: 0x9a7432, dye: 0, mat: "lames", trim: rim, tmat: "damask", hem, off: 3.8, flare: S.flare });
      mountain(p, { y0: 105, y1: 134, a0: -1.45, a1: 1.45, off: 4.1, hex }), mountain(p, { y0: 105, y1: 134, a0: Math.PI - 1.45, a1: Math.PI + 1.45, off: 4.1, hex });
      for (const k of xe) p.far || mountain(p, { y0: hem + 12, y1: 98, a0: k > 0 ? 0.24 : -1.5, a1: k > 0 ? 1.5 : -0.24, off: 5.6, hex, skirt: S, bone: knSkirtBone, size: 3.6 }), guard(p, k, { hex: 0xb58a3c, dye: 0, mat: "lames", trim: rim, tmat: "damask", to: 0.76, off: k > 0 ? 2.5 : 3.7 });
      // A long front panel of brocade with the badge
      p.use("damask", ...cloth), knEastPlate(p, hem - 6, 104, -0.30, 0.30, 6.4, { seg: 5, rows: 5, skirt: S, bone: knSkirtBone, lip: 0.2 }), p.use("gild", P.gold), knEastStrip(p, [[-0.30, 103], [-0.30, 80], [-0.30, hem - 4], [-0.2, hem - 6], [0, hem - 6.4], [0.2, hem - 6], [0.30, hem - 4], [0.30, 80], [0.30, 103]], { wide: 1.8, off: 7.0, n: 20, thick: p.far ? 0 : 0.6, skirt: S }), knEastMon(p, { y: 80, R: 4.6, off: 7.0, row, bone: knSkirtBone, skirt: S, ring: P.gold });
      bracers(p, { mat: "brass", hex: 0xb58a3c, trim: [1, 1] }), xe.forEach((k) => (p.use("brass", 0xb58a3c), knEastTube(p, k, true, 1.16, 1.72, 2.6, { seg: 11, arc: [-1.8, 1.8], thick: p.far ? 0 : 0.7 }), p.use("damask", 1, 1), knEastTube(p, k, true, 1.13, 1.20, 3.3, { seg: 10, step: 0.1 })));
    };

    // ----- The book -----
    const H = {
      bare: () => knHat(null, "all"), felt: (q) => knHat((p) => feltHat(p, q), "rim", { plume: 1 }), cone: (q) => knHat((p) => coneHat(p, q), "rim"), wrap: (q) => knHat((p) => headWrap(p, q), "rim"), knot: (q) => knHat((p) => topKnot(p, q), "none", { plume: 1 }), fur: (q) => knHat((p) => furCap(p, q), "rim", { plume: 1 }),
      helm: (q) => knHat((p) => helmet(p, q), "none", { plume: 1 }), tiger: () => knHat((p) => tigerHood(p), "none"),
    };
    const steed = { cloth: 1, seat: 2, tassels: 1, breed: "steppe" }, hoses = [ash, earth, sand, clay], purple = [[1, 1], [0.84, 1], [1.12, 1], [0.92, 1]], red = [tuft, 0];
    knDress("jade", {
      people: { skin: 0xcf9c70, hair: [0x17120f, 0x1f1713, 0x2a2220], beard: [0, 1, 5, 0, 2], cut: [3, 3, 0, 3] }, breed: "steppe",
      worker(p, c, o) {
        const v = c.variant, skin = o.skin;
        if (c.female) { legs(p, { hose: ["wide", v % 2 ? sand : ash, 0, 0.6], shoe: 0x5a3a2a, skin }), jacket(p, { cloth: v % 2 ? [sand, 0] : [1, 1], border: v % 2 ? [1, 1] : [cream, 0], hem: 95, band: 0, sleeve: 1.66, wide: 4.4, seed: v + 1, skin }), p.use("wool", v % 2 ? 1 : [cream, 0, earth][v], v % 2 ? 1 : 0), knCoat(p, { hem: 26, top: 107, off: 3.0, flare: 8.6, folds: 1, n: 9, seed: v + 2 }), v % 2 || hemBand(p, [1, 1], { hem: 26, off: 3.0, flare: 8.6, wide: 6, folds: 1, seed: v + 2, n: 9 }), sash(p, { cloth: v % 2 ? [cream, 0] : [1, 1], off: 4.4, ends: 26 }); return; }
        legs(p, { hose: [["rolled", ash], ["wide", earth, 0, 3.2], ["rolled", sand], ["wide", ash, 0, 3.2]][v], shin: v === 1 ? [cream, 0] : null, shoe: 0x7a5f3a, skin }), jacket(p, { cloth: [[1, 1], [sand, 0], [0.86, 1], [earth, 0]][v], border: v % 2 ? [1, 1] : [cream, 0], hem: 80, sleeve: [1.06, 1.7, 1.1, 1.66][v], wide: 2.6, seed: v + 1, skin, snug: v % 2, band: v % 2 }), sash(p, { cloth: v % 2 ? [1, 1] : [cream, 0], ends: v ? 18 : 0, off: 3.6 }), v === 3 && vest(p, { hem: 82, R: 6 }), v === 2 && knEastGourd(p, -1.2, { off: 6, cord: [cream, 0] });
      },
      workerHair: () => "rim", workerHat(p, c, v) { v % 2 ? headWrap(p, { cloth: c.female ? [cream, 0] : [1, 1], knot: c.female ? 0 : 1 }) : coneHat(p, { hex: v ? 0x98793e : 0xb39450 }); },
      shields: { round: (p, c, r) => knShield.round(p, c, r, { R: 33, rim: "straw", rimHex: 0x9a7a44, boss: 1, hex: knPot.brass }), kite: (p, c, r) => knShield.jade(p, c, r), heater: (p, c, r) => knShield.jade(p, c, r), tower: (p, c, r) => { knShieldPlate(p, { h: 104, up: 42, width: (t) => 26 * (0.9 + 0.1 * Math.sin(t * Math.PI)), curve: 0.008, realm: r, rim: "brass", rimHex: knPot.brass }), knBoss(p, 6, 7, knPot.brass); } },
      weapons: {
        // The ringed staff of the monks
        staff: (p, c) => knWeapon.staff(p, c, { ring: 1 }),
        // The broad falling blade of the infantry with a red cloth at the grip
        saber: (p, c) => { p.on(21).use("steel", knPot.bright), p.blade([[5, 1.9, 0.7, 0], [30, 2.6, 0.6, -1], [54, 3.6, 0.5, -3.6], [66, 3.2, 0.4, -6.4], [76, 0.2, 0.1, -10]]), p.use("brass", knPot.brass), p.tube([[0, 4, 0], [0, 5.4, 0]], [[3.6, 4.4]], { seg: 9 }), p.use("leather", 0x2a1c18), p.tube([[0, 4, 0], [0, -9, 0.6]], [[1.2, 1.6]], { seg: 6 }), p.use("wool", 0x8a2418), p.with({ flutter: 0.05 }, () => p.tube([[0, -9, 0.6], [1, -15, 2], [2, -24, 1]], [[1.6, 0.5], [2, 0.4], [2.4, 0.3]], { seg: 4 })); },
        spear: (p, c, o) => { knWeapon.spear(p, c), o.far && knPennon(p, 98, o.far, row), p.on(21).use("plume", 0x8a2418), p.loft([[99, 4.4, 4.4], [104, 3.8, 3.8], [109, 1.8, 1.8]], { seg: 8, fold: (th) => Math.sin(th * 7) * 0.5 }); },
      },
      kit: {
        villager: { suit: () => ["tunic", {}] },
        // Farmers called to arms: a short jacket, trousers rolled up, a sash of the army's cloth
        militia: { looks: 4, suit: (v) => ["jadeFoot", { inner: { cloth: [[1, 1], [sand, 0], [0.86, 1], [earth, 0]][v], border: v % 2 ? [1, 1] : [cream, 0], hem: 80, sleeve: [1.08, 1.7, 1.04, 1.66][v], wide: 2.6, snug: v % 2, band: v % 2 }, hose: [["rolled", ash], ["wide", clay], ["rolled", sand], ["wide", ash]][v], shin: v % 2 ? [cream, 0] : null, shoe: 0x7a5f3a, sash: { cloth: v % 2 ? [1, 1] : [ochre, 0] } }], over: (p, o) => { o.v === 0 ? knEastGourd(p, -1.2, { off: 6.4, cord: [cream, 0] }) : o.v === 1 ? scarf(p) : o.v === 2 ? knEastRoll(p, { hex: earth, dye: 0, r: 4 }) : vest(p, { hem: 84, R: 7 }); }, hats: [H.cone(), H.wrap(), H.knot({ band: [cream, 0], pin: 0 }), H.cone({ hex: 0x98793e, band: 0 })] },
        // A scout who knows the roads: earth colours, a rolled blanket, scarf and head cloth of the army
        pathfinder: { suit: (v) => ["jadeFoot", { inner: { cloth: [[clay, 0], [0.74, 1], [ash, 0]][v], border: [1, 1], hem: 74, wide: 1.4 }, hose: ["wide", [ash, earth, clay][v], 0], shin: [cream, 0], bracers: 1, sash: { cloth: [1, 1], ends: 18 } }], over: (p, o) => { scarf(p, o.v === 1 ? [cream, 0] : [1, 1]), knEastRoll(p, { hex: [sand, earth, sand][o.v], dye: 0, tie: [1, 1] }), knDagger(p); }, hats: [H.wrap({ knot: 0 }), H.cone({ hex: 0x7a5f38 }), H.knot({ pin: 0 })] },
        // The spears of the line: one waistcoat with the lotus, a broad hat with a red tuft
        spearman: { looks: 4, suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [0.72, 1], [earth, 0], [sand, 0]][v], border: [cream, 0], sleeve: 1.84, wide: 1.6 }, vest: { cloth: purple[v], hem: 72 }, hose: ["wide", hoses[v], 0], shin: v === 2 ? null : [cream, 0], boot: v === 2 ? 0x3a2c22 : 0, sash: { cloth: [ochre, 0], off: 5.6, ends: 16 }, bracers: v % 2 }], over: (p, o) => { knScabbardEast(p, { len: 52 }), o.v % 2 ? tally(p, -1.0, 7) : knEastGourd(p, -1.3, { off: 7.8, s: 0.9 }); }, hats: [H.felt(), H.helm({ rod: 0, hair: { len: 9, r: 5.6 } }), H.felt({ hex: 0x6a543c }), H.wrap({ band: [cream, 0] })] },
        // Swords for pay: thick quilted cotton with small nails, sleeves tied, a head cloth
        swordsman: { looks: 4, suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [cream, 0], [0.72, 1], [earth, 0]][v], sleeve: 1.84, wide: 1.4 }, padded: { cloth: [[1, 1], [0.84, 1], [sand, 0], [1.1, 1]][v], trim: [[cream, 0], [ochre, 0], [1, 1], [umber, 0]][v], hem: [70, 78, 72, 80][v] }, hose: ["wide", hoses[(v + 1) % 4], 0], shin: v % 2 ? [umber, 0, [cream, 0]] : [cream, 0], bracers: 1, sash: { cloth: v === 2 ? [1, 1] : [ochre, 0], off: 4.8, ends: 20 } }], over: (p, o) => { knScabbardEast(p), o.v === 2 && scarf(p), o.v === 3 && knEastRoll(p, { hex: earth, dye: 0, r: 4 }); }, hats: [H.knot({ band: red }), H.felt({ hair: 0 }), H.knot(), H.helm({ rod: 0, brim: 1, flaps: 0, hair: 0 })] },
        // The palace guard: a long coat of plates, a beast on the belt, the tufted helmet with its flaps
        guard: { suit: (v) => ["jadeFoot", { inner: { cloth: [[ochre, 0], [cream, 0], [0.72, 1]][v], sleeve: 1.84, wide: 2.0, hem: 44, mat: "damask" }, studded: { cloth: purple[v], trim: [[ochre, 0], [cream, 0], [ochre, 0]][v], hem: 54, tmat: "damask" }, boot: 0x3a2c22, bracers: { mat: "brass", hex: 0xa8874a }, belt: { off: 5.2 } }], over: (p, o) => { mirrors(p, { two: o.v !== 1, back: 0, off: 4.9 }), knScabbardEast(p); }, back: (p, o) => knCape(p, { hem: 58, wide: 22, realm: o.r, border: 1 }), hats: [H.helm({ rod: 10 }), H.helm({ rod: 10, brim: 1, border: [cream, 0] }), H.helm({ rod: 8, hex: 0x9a7a44 })] },
        // The champion: gilded mountain plates, beasts on the shoulders, wings on the helmet
        champion: { suit: (v) => ["jadeHarness", { hex: v ? steel : gilt }], over: (p, o) => { cloudCollar(p, { back: 0.5 }), beastShoulders(p), mirrors(p, { off: 5.4 }), belt(p, { off: 6.0, face: 1.15 }), knScabbardEast(p); }, back: (p, o) => knCape(p, { hem: 34, wide: 25, mat: "damask", realm: o.r, border: 1 }), hats: [H.helm({ hex: 0xb58a3c, trim: P.gold, wing: 1, rod: 14, hair: { hex: 1, dye: 1, len: 17, r: 9 }, eyes: 1 }), H.helm({ hex: steel, trim: P.gold, wing: 0.92, rod: 14, hair: { len: 17, r: 9 } })] },
        // Woodsmen with the long axe: a breast of leather scales, forearms free
        axeman: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], border: [cream, 0], sleeve: 1.02, wide: 2.0, hem: 72, band: 1 }, lamellar: { hex: [0x4e3222, 0x5a3e24, 0x3e2a1e][v], trim: [umber, 0], hem: 82, arms: 0, flare: 4 }, hose: ["wide", [earth, ash, sand][v], 0], shin: [umber, 0, [cream, 0]], sash: { cloth: [1, 1], off: 5.2, ends: 24 } }], over: (p, o) => { bracers(p, { trim: [1, 1] }), o.v === 1 ? knEastHide(p, 0x6a5038, { low: 128 }) : knEastGourd(p, -1.2, { off: 8 }); }, hats: [H.knot({ band: [cream, 0] }), H.wrap({ knot: 0 }), H.helm({ rod: 0, hex: 0x7a6a54, hair: { len: 9, r: 5.6 } })] },
        // The tiger men: striped hides, hoods with ears, an axe in each hand
        raider: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], border: [umber, 0], sleeve: 0.7, wide: 1.6, hem: 74 }, hose: ["wide", 0xb27a34, 0, 3.4, "fur"], shin: [umber, 0, [cream, 0]], sash: { cloth: [1, 1], off: 3.6, ends: 24, wide: 8 } }], over: (p, o) => { knEastHide(p, 0xb27a34, { low: 122, rag: 1.2, stripes: 1 }), bracers(p, { trim: [1, 1] }), tigerLegs(p); }, hats: [H.tiger(), H.knot({ band: red }), H.tiger()] },
        slinger: { suit: (v) => ["jadeFoot", { inner: { cloth: [[1, 1], [sand, 0], [0.86, 1]][v], border: v === 1 ? [1, 1] : [cream, 0], sleeve: 0.96, wide: 2.4, hem: 78, bare: v === 2 ? 1 : 0, snug: v === 1 ? 1 : 0 }, hose: ["rolled", [ash, clay, sand][v], 0], shoe: 0x7a5f3a, sash: { cloth: v === 1 ? [1, 1] : [ochre, 0], ends: 16, wide: 7 } }], over: (p, o) => { knStones(p, { hex: 0x8a7a5a }), o.v === 1 ? vest(p, { hem: 88, R: 7 }) : knEastGourd(p, 1.4, { off: 6.6, s: 0.86 }); }, hats: [H.knot({ pin: 0 }), H.cone(), H.wrap({ cloth: [sand, 0], band: [1, 1] })] },
        // Archers: a long crossed coat, one arm in a guard, the quiver at the hip
        archer: { looks: 4, suit: (v) => ["jadeFoot", { inner: { cloth: [[1, 1], [sand, 0], [0.86, 1], [1.1, 1]][v], border: [[cream, 0], [1, 1], [ochre, 0], [cream, 0]][v], hem: 60, flare: 6, sleeve: 1.84, wide: 1.8 }, hose: ["wide", hoses[v], 0], boot: v % 2 ? 0 : 0x3a2c22, shin: v % 2 ? [umber, 0, [cream, 0]] : null, vest: v === 1 ? { hem: 74 } : null, sash: { cloth: v === 1 ? [cream, 0] : [ochre, 0], off: v === 1 ? 5.6 : 3.6, ends: 20 } }], over: (p, o) => { p.use("leather", clay), knEastTube(p, 1, false, 1.20, 1.88, 3.0, { seg: 10, thick: p.far ? 0 : 0.6 }), p.use("wool", 1, 1), knEastTube(p, 1, false, 1.20, 1.27, 3.8, { seg: 10, step: 0.1 }), knEastTube(p, 1, false, 1.80, 1.87, 3.8, { seg: 10, step: 0.1 }), o.v === 2 && scarf(p, [ochre, 0]), tally(p, -0.8, 5); }, quiver: { hip: 1, hex: 0x5a3824 }, hats: [H.felt(), H.knot(), H.felt({ hex: 0x6a543c }), H.wrap({ knot: 0 })] },
        // Long pikes in studded coats, all of one cut
        pikeman: { suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [sand, 0], [cream, 0]][v], sleeve: 1.84, wide: 1.8, hem: 66 }, studded: { cloth: purple[v], trim: [cream, 0], hem: 74, flare: 5, wide: 4 }, hose: ["wide", hoses[v], 0], shin: [umber, 0, [cream, 0]], bracers: 1, sash: { cloth: [ochre, 0], off: 5.0, ends: 16 } }], hats: [H.helm({ rod: 5, border: [cream, 0] }), H.helm({ rod: 5, border: [cream, 0], hex: iron }), H.felt()] },
        skirmisher: { suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [cream, 0], [0.72, 1]][v], sleeve: 0.8, wide: 1.8, hem: 76, border: [1, 1] }, vest: { cloth: purple[v], border: [[umber, 0], [ochre, 0], [cream, 0]][v], hem: 82 }, hose: [["rolled", ash], ["wide", clay], ["rolled", earth]][v], shin: v === 1 ? [cream, 0] : null, shoe: 0x7a5f3a, sash: { cloth: [cream, 0], off: 5.4, ends: 18 } }], over: (p) => bracers(p, { trim: [1, 1] }), back: (p) => knEastDarts(p, { hex: 0x5a3824 }), hats: [H.knot({ pin: 0 }), H.cone(), H.wrap({ knot: 0, cloth: [0xb3a27c, 0], band: [1, 1] })] },
        // Riders of the steppe in the emperor's pay
        outrider: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], border: [[ochre, 0], [cream, 0], [ochre, 0]][v], hem: 62, flare: 6, sleeve: 1.86, wide: 1.6, mat: v === 1 ? "damask" : "wool" }, hose: ["wide", hoses[v + 1], 0], boot: 0x4a3222, sash: { cloth: [ochre, 0], ends: 18 } }], over: (p, o) => { bracers(p), o.v === 2 && knEastHide(p, 0x6a5038, { low: 130 }); }, quiver: { hip: 1, hex: 0x5a3824 }, hats: [H.fur(), H.fur({ fur: 0x8a6a48 }), H.felt()], horse: steed },
        // Crossbows of the garrison: waistcoats with the lotus and a case of bolts
        crossbow: { suit: (v) => ["jadeFoot", { inner: { cloth: [[earth, 0], [sand, 0], [0.72, 1]][v], sleeve: 1.84, wide: 1.6, hem: 62, flare: 5.4 }, vest: { cloth: purple[v], border: [[ochre, 0], [cream, 0], [ochre, 0]][v], hem: 78 }, hose: ["wide", hoses[v], 0], shin: [cream, 0], bracers: 1, belt: { face: 0, off: 5.4, plaques: 0 } }], over: (p) => knScabbardEast(p, { len: 48 }), quiver: { bolts: 1, hip: 1 }, hats: [H.felt(), H.felt({ hex: 0x6a543c }), H.wrap({ band: [ochre, 0] })] },
        // Heavy crossbows in laced plates
        arbalest: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], sleeve: 1.84, wide: 2, hem: 56, flare: 6 }, lamellar: { hex: [plate, bronze, plate][v], hem: 70, trim: [[ochre, 0], [cream, 0], [umber, 0]][v] }, boot: 0x3a2c22, bracers: 1, belt: { face: 0, off: 5.2 } }], quiver: { bolts: 1, hip: 1 }, hats: [H.helm({ rod: 4, brim: 1 }), H.helm({ rod: 4 }), H.helm({ rod: 4, hex: iron })] },
        // Chu ko nu: short studded coats, sleeves tied up, a box of bolts on each hip
        repeater: { suit: (v) => ["jadeFoot", { inner: { cloth: [[cream, 0], [sand, 0], [0.72, 1]][v], sleeve: 1.1, wide: 3.0, hem: 62, flare: 5.4 }, studded: { cloth: purple[v], trim: [[ochre, 0], [umber, 0], [cream, 0]][v], hem: 78, flare: 4.4, wide: 4, flaps: 0 }, hose: ["wide", hoses[v], 0], shin: [cream, 0], bracers: { trim: [1, 1] }, sash: { cloth: [cream, 0], off: 5.0, ends: 0 } }], over: (p) => { for (const k of xe) { const [x, y, z] = knEastOn(k * 1.0, 97, 8.6); p.on(knB.hips, k > 0 ? knB.thighL : knB.thighR, 0.4).at(x, y, z, 0, k * 1.0, 0, () => { p.use("lacquer", 0x5a3020), p.box(0, 0, 0, 9, 13, 5.4), p.use("brass", P.gold), p.box(0, 3.4, 0.2, 9.6, 1.2, 5.8), p.use("wood", P.ash), p.far || [-3, -1, 1, 3].forEach((i) => p.tube([[i, 5, 0], [i, 9.6, 0]], 0.6, { seg: 4 })); }); } mirrors(p, { two: 0, back: 1, off: 4.6 }); }, hats: [H.helm({ rod: 5, flaps: 0, brim: 1 }), H.knot({ band: red }), H.felt()] },
        pavise: { suit: (v) => ["jadeFoot", { inner: { cloth: [[ochre, 0], [sand, 0], [cream, 0]][v], sleeve: 1.84, wide: 1.8, hem: 50, flare: 6 }, studded: { cloth: purple[v], trim: [[cream, 0], [ochre, 0], [umber, 0]][v], hem: 62 }, boot: 0x3a2c22, bracers: 1, belt: { face: 0.8, off: 5.2 } }], quiver: { bolts: 1, hip: 1 }, hats: [H.helm({ rod: 5, brim: 1 }), H.helm({ rod: 5, border: [cream, 0] })] },
        // Fire lances and hand guns: bottles of powder on a strap, gourds at the belt
        handgunner: { looks: 4, suit: (v) => ["jadeFoot", { inner: { cloth: [[0.72, 1], [earth, 0], [sand, 0], [1, 1]][v], sleeve: 1.84, wide: 1.8, hem: 62, flare: 5.6 }, padded: v % 2 ? { cloth: purple[v], trim: [ochre, 0], hem: 74 } : null, studded: v % 2 ? null : { cloth: purple[v], trim: [ochre, 0], hem: 72, flaps: 1 }, hose: ["wide", hoses[v], 0], shin: [umber, 0, [cream, 0]], belt: { face: 0, off: 5.2, plaques: 0 } }], over: (p) => { bottles(p), knEastGourd(p, -1.2, { off: 9, hex: 0x8a4a2a }), knEastGourd(p, 1.25, { off: 8.6, s: 0.8, hex: 0x6a3a22 }); }, hats: [H.felt(), H.wrap({ band: red }), H.helm({ rod: 5 }), H.felt({ hex: 0x6a543c })] },
        // The men of the great halberds: the heaviest armour of the foot, from the neck to the shin
        halberdier: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], sleeve: 1.84, wide: 2.4, hem: 36, flare: 8.6, border: [ochre, 0], mat: "damask", band: 1 }, lamellar: { hex: [plate, bronze, 0x3c3a3c][v], hem: 48, trim: [[ochre, 0], [ochre, 0], [cream, 0]][v], tmat: "damask", flare: 9 }, boot: 0x3a2c22, bracers: { mat: "brass", hex: 0xa8874a }, belt: { off: 5.4 } }], over: (p, o) => { mirrors(p, { off: 4.8 }), scarf(p, [cream, 0]); }, hats: [H.helm({ rod: 8, low: 141 }), H.helm({ rod: 8, brim: 1, hex: 0x9a7a44 }), H.helm({ rod: 8, border: [cream, 0] })] },
        // Shaven head, bare arms, the mantle over one shoulder, beads, an iron mace
        ironmonk: { suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [0x8a7348, 0], [ash, 0]][v], border: [umber, 0], sleeve: 0.9, wide: 2.6, hem: 58, flare: 6, bare: v === 1 ? 1 : 0, band: v !== 1 }, hose: ["wide", [earth, sand, clay][v], 0, 4], shin: [cream, 0, [1, 1]], shoe: 0x5a4028, sash: { cloth: [1, 1], wide: 8, ends: 34 } }], over: (p) => { knEastMantle(p), knEastBeads(p, 6.2, 0x4a2a18), bracers(p, { from: 1.4, trim: [1, 1] }); }, hats: [knHat(null, "none"), knHat(null, "none"), H.wrap({ band: [ochre, 0] })] },
        scout: { suit: (v) => ["jadeFoot", { inner: { cloth: [[sand, 0], [0.8, 1], [earth, 0]][v], border: v === 1 ? [cream, 0] : [1, 1], sleeve: 1.86, wide: 1.4, hem: 64, flare: 5 }, vest: { cloth: purple[v], border: [[cream, 0], [ochre, 0], [umber, 0]][v], hem: 80 }, hose: ["wide", hoses[v], 0], boot: 0x4a3222, sash: { cloth: [ochre, 0], off: 5.4, ends: 16 } }], over: (p) => knScabbardEast(p, { len: 60 }), back: (p) => knCape(p, { hem: 78, wide: 18 }), hats: [H.felt(), H.fur(), H.knot()], horse: steed },
        rider: { suit: (v) => ["jadeFoot", { inner: { cloth: [[cream, 0], [sand, 0], [ochre, 0]][v], sleeve: 1.86, wide: 1.6, hem: 62, flare: 5 }, studded: { cloth: purple[v], trim: [[ochre, 0], [cream, 0], [umber, 0]][v], hem: 70 }, boot: 0x3a2c22, bracers: { mat: "brass", hex: 0xa8874a }, belt: { face: 0.8, off: 5.2 } }], over: (p, o) => { knScabbardEast(p), o.v === 1 && scarf(p, [ochre, 0]); }, back: (p, o) => o.v === 1 ? 0 : knCape(p, { hem: 74, wide: 20, realm: o.r, border: 1 }), hats: [H.helm({ rod: 9 }), H.felt(), H.helm({ rod: 9, border: [cream, 0] })], horse: { ...steed, long: 1 } },
        // Horse and man in laced plates, a tail of plumes on the croup
        lancer: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], mat: "damask", sleeve: 1.86, wide: 2.0, hem: 58, flare: 6 }, lamellar: { hex: [plate, bronze, 0x3c3a3c][v], hem: 66, trim: [[ochre, 0], [ochre, 0], [cream, 0]][v], tmat: "damask" }, boot: 0x3a2c22, bracers: { mat: "brass", hex: 0xa8874a }, belt: { off: 5.4, face: 0.9 } }], over: (p) => mirrors(p, { off: 4.8 }), back: (p, o) => knCape(p, { hem: 72, wide: 21, realm: o.r, border: 1 }), hats: [H.helm({ rod: 12, hair: { hex: 1, dye: 1, len: 15 } }), H.helm({ rod: 12, wing: 0.7, hex: 0x9a7a44 }), H.helm({ rod: 12 })], horse: { ...steed, long: 1, tassels: 0, dress: (p, q, at) => barding(p, at) } },
        horsebow: { suit: (v) => ["jadeFoot", { inner: { cloth: purple[v], sleeve: 1.86, wide: 1.8, hem: 60, flare: 6, border: [ochre, 0] }, lamellar: { hex: [plate, 0x4e3222, plate][v], hem: 80, flare: 4.4, trim: [[ochre, 0], [cream, 0], [ochre, 0]][v], arms: v ? 1 : 0 }, hose: ["wide", hoses[v], 0], boot: 0x4a3222, sash: { cloth: [ochre, 0], off: 5.2, ends: 16 } }], over: (p) => bracers(p), quiver: { hip: 1, hex: 0x5a3824 }, hats: [H.helm({ rod: 8 }), H.fur(), H.felt()], horse: steed },
        // Healers: a plain robe, the mantle of his order, a gourd of medicine
        monk: { suit: (v) => ["jadeRobe", { cloth: [[sand, 0], [0x8a7a5e, 0], [cream, 0]][v], border: [umber, 0], sash: { cloth: [ochre, 0], ends: 0 } }], over: (p) => { knEastMantle(p), knEastBeads(p, 6.4), knEastGourd(p, -1.2, { off: 9, s: 1.15 }); }, back: (p) => knEastRoll(p, { hex: earth, dye: 0, tie: [1, 1] }), hats: [knHat(null, "none"), H.cone({ band: 0 }), knHat(null, "none")] },
        herald: { suit: (v) => ["jadeRobe", { cloth: [1, 1], mat: "damask", border: [ochre, 0], hem: 44, wide: 6, sash: { cloth: [cream, 0], ends: 24, mat: "damask" } }], over: (p) => { cloudCollar(p, { cloth: [cream, 0], big: 0.94 }), belt(p, { off: 5.0, face: 0.9 }), tally(p, 0.8, 7); }, hats: [H.helm({ rod: 12, wing: 0.7, hair: { hex: 1, dye: 1 } }), H.felt({ hex: 0x3a2c26 })] },
        abbot: { suit: () => ["jadeRobe", { cloth: [ochre, 0], mat: "damask", border: [1, 1], wide: 10, sash: null }], over: (p) => { knEastMantle(p, 1), cloudCollar(p, { big: 0.8 }), knEastBeads(p, 7.4, 0x8a5a34); }, hats: [knHat((p) => lotusCrown(p))] },
        // The marshal: all of the champion's gold, pheasant feathers, a mantle of brocade, a horse in gilded plates
        marshal: { suit: (v) => ["jadeHarness", { hex: gilt, hem: 62 }], over: (p, o) => { cloudCollar(p, { back: 0.5 }), beastShoulders(p), mirrors(p, { off: 5.4, hex: P.gold, face: P.bright }), belt(p, { off: 6.0, face: 1.1 }); }, back: (p, o) => knCape(p, { hem: 48, wide: 26, mat: "damask", realm: o.r, border: 1 }), hats: [H.helm({ hex: 0xb58a3c, trim: P.gold, wing: 1.05, rod: 16, hair: { len: 18, r: 9 }, pheasant: 1, eyes: 1 })], horse: { ...steed, long: 1, tassels: 0, dress: (p, q, at) => barding(p, at, bronze) } },
      },
    });
    // Laced plates over neck, breast and quarters of a horse, bordered with brocade, and a tuft on the croup
    function barding(p, { breed }, hex = plate) {
      knBard(p, { breed, hex, trim: P.gold, japan: 1, neck: 1, chest: 0, face: 1 }), knHorsePen(p, breed);
      const B = knBody(breed, p.far).f, f = B.trunk;
      // The curtain on the breast, cut away over the forelegs
      const at = (a, t, off) => { const S = Math.sin(a), y = knMix(101 + 18 * S * S, 138, t), r = knSurf(B, 0, y, 45, S, 0, Math.cos(a), 46) + knMix(6.6, 3.0, t) + 2.8 * Math.pow(S, 4) + 3.4 * Math.exp(-(((Math.abs(a) - 0.60) / 0.42) ** 2)) + off + 0.5 * (1 - (t * 3 % 1)); return [S * r, y, 45 + Math.cos(a) * r]; };
      p.on((x, y, z) => { const b = knSkinBone(x, Math.max(y, 104), z); return b[1] >= knH.FL ? [b[0], b[1], b[2] * 0.4] : b; }).use("kozane", hex, 1), knFacing(p, B, () => p.grid(p.seg(18, 8), p.far ? 2 : 6, (s, t, o) => { [o.x, o.y, o.z] = at((s * 2 - 1) * 1.42, t, 0); }, { thick: p.far ? 0 : 0.7 }));
      for (const t of p.far ? [0] : [0, 1]) p.use(t ? "damask" : "gild", t ? 1 : P.gold, t), p.tube(Array.from({ length: p.far ? 7 : 15 }, (_, i, n = p.far ? 3 : 7) => at((i / n - 1) * 1.42, t, 0.6)), t ? [[1.0, 1.6]] : 0.8, { seg: 5, up: [0, 1, 0] });
      const q = at(0, 0.62, 0.2); p.on(knH.fore).use("gild", P.gold), p.ball(...q, 4.6, 4.6, 1.9, 10, 4);
      const L = 1.95, lay = (s, t, off, o) => (knOver(f, knMix(-66, -31, t), knMix(-L, L, s), off, o), o);
      p.on(knSkinBone).use("kozane", hex, 1), knFacing(p, B, () => { const n = p.far ? 1 : 3; for (let i = 0; i < n; i++) p.grid(p.seg(20, 10), p.far ? 2 : 2, (s, t, o) => lay(s, (i + t * 1.08) / n, 2.2 + 0.4 * t, o), { thick: p.far ? 0 : 0.7 }); });
      p.use("damask", 1, 1); for (const e of [0, 1]) p.tube(Array.from({ length: p.far ? 3 : 7 }, (_, i) => { const o = lay(e, i / (p.far ? 2 : 6), 2.8, {}); return [o.x, o.y, o.z]; }), [[1.2, 3.0]], { seg: 4, cap: "", up: [1, 0, 0] });
// Bosses down the croup, the last with a tassel over the dock of the tail
      const n = p.far ? 1 : 3; for (let i = 0; i < n; i++) { const o = knOver(f, -62 + i * 9, 0, 3.0, {}); p.use("gild", P.gold), p.ball(0, o.y, o.z, 3.0, 1.8, 3.0, 8, 4); }
      const o = knOver(f, -65, 0, 2.6, {}); p.use("plume", tuft), p.with({ flutter: 0.05 }, () => { for (const k of xe) p.tube([[k * 1.0, o.y + 1, o.z + 1], [k * 6.4, o.y - 1, o.z - 2.4], [k * 9.4, o.y - 9, o.z - 3.6], [k * 9.8, o.y - 19, o.z - 3.4]], [[1.4, 1.0], [2.4, 1.6], [2.8, 1.8], [0.6, 0.4]], { seg: 6 }); });
    }
  }
