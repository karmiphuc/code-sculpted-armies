  // ===== The wardrobe =====
  // Everything a man can wear or carry, cut to one body of 178 cm. See 04w-roster.js for who wears what.
  var knB = { hips: 0, belly: 1, chest: 2, neck: 3, head: 4, armL: 5, foreL: 6, handL: 7, armR: 8, foreR: 9, handR: 10, thighL: 11, shinL: 12, footL: 13, thighR: 14, shinR: 15, footR: 16, front: 17, back: 18, cape: 19, hem: 20, main: 21, off: 22, nock: 23, flag: 24, crest: 25 };
  var knBones1 = 26;
  // Joints of the bind pose
  var knJoint = [[0, 94, 0], [0, 106, 0], [0, 124, -1], [0, 150, -1], [0, 157, 0], [17.4, 142.4, -1], [24.3, 114.8, -1], [30.6, 89.6, -1], [-17.4, 142.4, -1], [-24.3, 114.8, -1], [-30.6, 89.6, -1], [9, 92, 0], [9.6, 50, 0.5], [10, 8.5, -1], [-9, 92, 0], [-9.6, 50, 0.5], [-10, 8.5, -1], [0, 93, 0], [0, 93, 0], [0, 147, -8], [0, 104, -14], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 178, -2]];
  knPivots.value = new Float32Array(knJoint.flat());
  // Paint pots: worn natural colours
  var knPot = { steel: 0xbdc1c6, bright: 0xd0d4d8, edge: 0xe6e9ec, iron: 0x85898e, black: 0x3d4046, mail: 0xa2a5a9, darkmail: 0x74777c, brass: 0xb68a42, gold: 0xc99a3c, bronze: 0x9a6c38, leather: 0x6a4529, tan: 0x96703f, dark: 0x3a281c, boot: 0x4a3322, linen: 0xb5a582, cream: 0xc9bc98, hemp: 0x9a8a68, grey: 0x7b766a, brown: 0x65492f, russet: 0x7c4227, moss: 0x5d5b38, slate: 0x4a5058, ash: 0xb58c57, oak: 0x7c5633, horn: 0xc2b189, bone: 0xcfc3a4, urushi: 0x1d1a1e, cinnabar: 0x74201a, straw: 0xbd9a55, rope: 0x8d7850, white: 0xcfc8b6, flint: 0x6d6a66 };
  var knSmooth = (a, b, x) => knStep(a, b, x);

  // ----- Bones by place -----
  var knTorsoBone = (x, y) => y < 112 ? [0, 1, knSmooth(98, 111, y)] : y < 134 ? [1, 2, knSmooth(113, 131, y)] : y < 160 ? [2, 3, knSmooth(149, 156, y)] : [3, 4, knSmooth(157, 162, y)];
  // The corner of a coat over the shoulder rides up with the arm
  var knCoatBone = (x, y) => { const w = y > 132 && y < 153 ? knSmooth(10.5, 19, Math.abs(x)) * knSmooth(132, 143, y) * 0.38 : 0; return w > 0.02 ? [2, x > 0 ? knB.armL : knB.armR, w] : knTorsoBone(x, y); };
  // Skirts hang from the hips on two flaps, before and behind, that swing with the leading and the trailing leg. On foot the
  // sides share the swing of both; in the saddle they lie on the thighs. All of these turn about one line, so nothing tears.
  var knSeated = 0;
  var knSkirtBone = (x, y, z) => {
    if (y > 103) return knCoatBone(x, y);
    const s = Math.abs(Math.atan2(x, z)) / Math.PI, flap = s < 0.5 ? knB.front : knB.back, side = knClamp(((s < 0.5 ? s : 1 - s) - (knSeated ? 0.06 : 0.13)) / (knSeated ? 0.42 : 0.37));
    if (!knSeated) {
      const back = knClamp((s - 0.08) / 0.84);
      return y > 91 ? [knB.hips, flap, knSmooth(103, 92, y) * (s < 0.5 ? 1 - back : back)] : [knB.front, knB.back, back];
    }
    if (y > 92) return [knB.hips, flap, knSmooth(103, 92, y)];
    return [flap, x > 0 ? knB.thighL : knB.thighR, side * 0.96 * knSmooth(92, 80, y)];
  };
  var knArmBone = (k) => { const a = k > 0 ? 5 : 8, S = knJoint[a], d = [0.242 * k, -0.970]; return (x, y) => { const s = ((x - S[0]) * d[0] + (y - S[1]) * d[1]) / 28.45; return s < 0.34 ? [2, a, knSmooth(-10.4, 9.6, (x * k - 17.4) * 0.75 - (y - 142.4) * 0.66)] : s < 1.4 ? [a, a + 1, knSmooth(0.80, 1.20, s)] : [a + 1, a + 2, knSmooth(1.76, 2.04, s)]; }; };
  // Plate on the shoulder goes with the sleeve under it, so a lifted arm does not come through it: each corner takes the share of the
  // cloth that lies `lay` cm deeper. stiff: how far it keeps to one share instead, as a plate that does not bend
  var knPlateBone = (k, share = 0.4, stiff = 0.25, lay = 3.6) => {
    const a = k > 0 ? 5 : 8, S = knJoint[a], f = knArmBone(k);
    return (x, y) => { const dx = x - S[0], dy = y - S[1], q = Math.max(0, 1 - lay / Math.max(1, Math.hypot(dx, dy))), b = f(S[0] + dx * q, S[1] + dy * q); return b[0] === 2 ? [2, a, knMix(b[2], share, stiff)] : [2, a, knMix(1, share, stiff * 0.5)]; };
  };
  var knLegBone = (k) => { const a = k > 0 ? 11 : 14; return (x, y) => y > 70 ? [0, a, knSmooth(101, 84, y)] : y > 30 ? [a, a + 1, knSmooth(58, 42, y)] : [a + 1, a + 2, knSmooth(14, 6, y)]; };

  // ----- The body under the clothes -----
  var knTorso = [[82, 14.5, 9.5, 10.5, 0], [90, 16.8, 10.4, 12.4, -0.4], [98, 16.4, 10.4, 11.8, -0.4], [106, 14.9, 10.2, 9.8, 0], [115, 15.4, 11.0, 9.8, 0], [125, 17.2, 12.1, 10.6, 0], [134, 18.4, 12.5, 11.6, -0.4], [141, 17.5, 11.3, 11.6, -0.8], [146, 14.4, 9.2, 10.5, -1.2], [150, 10.6, 7.5, 8.7, -1.6], [153.5, 7.4, 6.4, 7.2, -1.2], [158, 6.2, 6.0, 6.4, -0.4]];
  function knWaist(y, o = [0, 0, 0, 0]) {
    const T = knTorso;
    let i = 0;
    while (i < T.length - 2 && T[i + 1][0] < y) i++;
    const a = T[Math.max(0, i - 1)], b = T[i], c = T[i + 1], d = T[Math.min(T.length - 1, i + 2)], t = knClamp((y - b[0]) / (c[0] - b[0]));
    for (let k = 0; k < 4; k++) { const p = b[k + 1], q = c[k + 1], m = (q - a[k + 1]) * 0.5, n = (d[k + 1] - p) * 0.5; o[k] = p + (m) * t + (3 * (q - p) - 2 * m - n) * t * t + (m + n - 2 * (q - p)) * t * t * t; }
    return o;
  }
  var knArmR = [[0, 5.9], [0.25, 5.5], [0.55, 5.0], [0.85, 4.3], [1, 4.15], [1.22, 4.5], [1.6, 3.6], [1.9, 2.95], [2.3, 2.9]], knLegR = [[0, 9.2], [0.3, 8.6], [0.7, 6.9], [0.92, 5.7], [1.08, 5.5], [1.3, 5.5], [1.7, 4.2], [1.95, 3.6], [2.2, 3.6]];
  // Flesh on the bar of a limb, in cm: at t along it and th round it (0 is the front), k the side. A thigh is full in front, a calf
  // behind and high, the knee has a cap; the shoulder muscle lies outside, the forearm is thick below the elbow and flat at the wrist.
  function knBrawn(leg, k, t, th) {
    const f = Math.cos(th), o = Math.sin(th) * k, hill = (at, w) => Math.exp(-(((t - at) / w) ** 2)), pos = (v) => v > 0 ? v : 0;
    return leg ? 1.0 * hill(0.42, 0.30) * pos(f) + 0.8 * hill(0.45, 0.28) * pos(-f) + 0.7 * hill(0.22, 0.26) * pos(o) + 0.9 * hill(1.0, 0.085) * pos(f) ** 2 - 0.5 * hill(1.0, 0.12) * pos(-f) + 1.7 * hill(1.30, 0.19) * pos(-f) ** 1.5 + 0.5 * hill(1.26, 0.2) * Math.abs(o) - 0.5 * hill(1.4, 0.3) * pos(f)
      : 0.9 * hill(0.24, 0.17) * pos(o) + 0.7 * hill(0.56, 0.2) * pos(f) + 0.6 * hill(0.42, 0.24) * pos(-f) + 0.5 * hill(1.0, 0.09) * pos(-f) ** 2 + 0.7 * hill(1.24, 0.2) * pos(o) + 0.45 * knSmooth(1.55, 1.95, t) * f * f - 0.45 * knSmooth(1.6, 1.95, t) * o * o;
  }
  function knAlong(T, t) { let i = 0; while (i < T.length - 2 && T[i + 1][0] < t) i++; const a = T[i], b = T[i + 1], s = knClamp((t - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * s; }
  function knLimbAt(k, leg, t) {
    const a = leg ? k > 0 ? 11 : 14 : k > 0 ? 5 : 8, i = t < 1 ? 0 : 1, p = knJoint[a + i], q = knJoint[a + i + 1], s = t - i;
    return [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, p[2] + (q[2] - p[2]) * s];
  }
  // The head of a sleeve: the way its middle goes from the armhole (q 0) over the shoulder into the arm (q 1, t = 0.3), as seen on
  // the left side: x, y, and the way outwards across it. So a shoulder slopes from the neck and runs into the arm; it is no ball.
  var knHead0 = [11.6, 138.8], knHead1 = [17.7, 141.6], knHead2 = [19.47, 134.1];
  function knSleeveHead(q) {
    const a = (1 - q) * (1 - q), b = 2 * q * (1 - q), c = q * q, X = (i) => knHead0[i] * a + knHead1[i] * b + knHead2[i] * c, D = (i) => (knHead1[i] - knHead0[i]) * (1 - q) + (knHead2[i] - knHead1[i]) * q, dx = D(0), dy = D(1), l = Math.hypot(dx, dy);
    return [X(0), X(1), -dy / l, dx / l];
  }
  // A point on a limb with its flesh, as knLimb draws it: for cords, splints and straps that lie on it
  function knLimbPoint(k, leg, t, th, off, full = 0.9) {
    const sn = Math.sin(th), cs = Math.cos(th), r = knAlong(leg ? knLegR : knArmR, t) + knBrawn(leg, k, t, th) * full + off;
    if (!leg && t < 0.3) { const h = Math.max(0, t / 0.3), [x, y, ax, ay] = knSleeveHead(h), up = sn * k < 0 ? r * knMix(0.30, 1, h) : r + 1.7 * (1 - h) * (1 - h); return [k * (x + ax * up * sn * k), y + ay * up * sn * k, -1 + cs * (r + 1.5 * (1 - h) * (1 - h))]; }
    const [x, y, z] = knLimbAt(k, leg, t); return [x + sn * r * (leg ? 1 : 0.970), y + (leg ? 0 : sn * r * 0.242 * k), z + cs * r];
  }
  // A sleeve, a trouser leg or a tube of plate from t0 to t1 (0 shoulder or hip, 1 elbow or knee, 2 wrist or ankle).
  // An arm that begins at 0 or above it gets the head of a sleeve. bag: how much wider the cloth is than the limb. flesh: how much of the limb it shows
  function knLimb(p, k, leg, t0, t1, off, { seg = 9, step = 0.2, folds = 0, bag = 0, thick = 0, flat = 1, arc = null, seed = 0, shade = null, flesh = null, hip = 0 } = {}) {
    // One that also ends above 0.35 is a cap: a wing, a lame or a short sleeve that lies on the shoulder, and nothing but the head of a sleeve
    const T = [], cap = !leg && t0 < 0 && t1 <= 0.35, head = !leg && t0 < 0.05 && t1 > 0.35;
    if (head) { for (const q of p.far ? [0, 0.42, 0.76] : [0, 0.18, 0.36, 0.52, 0.68, 0.84]) T.push(q - 1); t0 = 0.3; }
    if (cap) { const e = Math.min(0.999, Math.max(0.3, t1 / 0.3)); for (const q of p.far ? [0, 0.5, 1] : [0, 0.22, 0.44, 0.64, 0.82, 1]) T.push(q * e - 1); t1 > 0.31 && T.push(t1); }
    // hip: rings this close where wide breeches bend over the seat, in the close cut
    const from = hip && leg && !p.far && t1 > 0.5 ? 0.44 : t0; for (let i = 0, m = Math.round((from - t0) / hip) || 0; i < m; i++) T.push(t0 + (from - t0) * i / m);
    // Rings stand close together at the elbow and the knee, so a bent limb is round
    const hinge = (p.far ? [0.84, 1, 1.16] : [0.80, 0.86, 0.92, 0.97, 1.03, 1.08, 1.14, 1.20]).filter((t) => t > from + 0.05 && t < t1 - 0.05), run = (a, b, first) => { const m = Math.max(1, Math.round((b - a) / (p.far ? step * 1.9 : step))); for (let i = first ? 0 : 1; i <= m; i++) T.push(a + (b - a) * i / m); };
    if (cap); else if (hinge.length > 1) run(from, hinge[0], 1), T.push(...hinge.slice(1)), run(hinge.at(-1), t1, 0);
    else { const m = Math.max(2, Math.round((t1 - from) / (p.far ? step * 1.9 : step))); for (let i = 0; i <= m; i++) T.push(from + (t1 - from) * i / m); }
    const n = T.length - 1, R = leg ? knLegR : knArmR, o2 = typeof off === "function" ? off : () => off, A = arc || [-Math.PI, Math.PI], full = flesh ?? knClamp(1 - bag * 0.22, 0.25, 1);
    p.on(leg ? knLegBone(k) : knArmBone(k));
    const cols = p.seg(seg + (bag > 1.2 ? 3 : 0), 5), W = cols + 1, far = new Float32Array(W * (n + 1));
    const draw = () => p.grid(cols, n, (s, q, o, i, j) => {
      const h = leg ? -1 : T[j] < 0 ? T[j] + 1 : T[j] < 0.3 ? T[j] / 0.3 /* a ring this high lies on the head of the sleeve too */ : -1, t = h < 0 ? T[j] : h * 0.3, th = A[0] + (A[1] - A[0]) * s, e = knSmooth(0.2, 0, Math.abs(t - 1)), sn = Math.sin(th), cs = Math.cos(th), u = knClamp((t - t0) / (t1 - t0));
      // Loose cloth is widest above its lower end, where it hangs over the band that holds it
      let r = knAlong(R, t) + knBrawn(leg, k, t, th) * full + o2(t, th) + bag * (leg ? Math.pow(Math.sin(Math.PI * Math.pow(u, 1.35)), 0.8) * (1 + 0.16 * Math.sin(th * 4 + seed * 2.3 + u * 2)) : Math.sin(Math.PI * u) * (1 - 0.35 * Math.max(0, cs)));
      if (folds) {
        const w = Math.sin(t * 17 + th * 1.0 + seed) * 0.6 + Math.sin(t * 29 - th * 2 + seed * 2) * 0.4; r += w * folds * (0.4 + e), o.shade = 1 + w * folds * 0.05;
        // drawn in at the armhole, and a crease where the arm meets the breast
        if (h >= 0) { const g = Math.sin(th * 6 + seed) * folds * 0.45 * (1 - h) * (1 - h); r += g, o.shade += g * 0.10; }
      }
      shade && (o.shade *= shade(t, th));
      if (h >= 0) {
        const [x, y, ax, ay] = knSleeveHead(h), up = sn * k < 0 ? r * knMix(0.30, 1, h) /* the pit of the arm lies near the joint, so a raised arm does not drag it along */ : r + 1.7 * (1 - h) * (1 - h), side = r + 1.5 * (1 - h) * (1 - h);
        o.x = k * (x + ax * up * sn * k), o.y = y + ay * up * sn * k, o.z = -1 + cs * side * flat;
        return;
      }
      const [x, y, z] = knLimbAt(k, leg, t), sx = sn * r;
      far[j * W + i] = r;
      o.x = x + sx * (leg ? 1 : 0.970), o.y = y + (leg ? 0 : sx * 0.242 * k), o.z = z + cs * r * flat;
    }, { thick, flip: true });
    // Cloth on a limb has its folds from the light
    thick || arc || step < 0.1 || t1 - T[0] < 0.35 ? draw() : p.hang(leg ? 6 : 5, draw);
    return p.frame || p.sheet.H < 2 || knTuck(p, k, leg, T, A, W, far, flat, thick), p;
  }
  // Draw one corner of a tube on a limb in, to r cm from its middle
  function knDrawIn(p, q, i, j, r) {
    const v = j * q.W + i, e = q.r[v] - r, th = q.th[i], at = [q.base + v]; if (e <= 0) return;
    q.r[v] = r;
    // Its lining and its edges go with it, in the order in which grid (04u) makes them
    if (q.lined) { const n = q.W * q.H, b = q.base + 2 * n; at.push(q.base + n + v), j || at.push(b + 2 * i, b + 2 * i + 1), j === q.H - 1 && at.push(b + 2 * (q.W + i), b + 2 * (q.W + i) + 1), i || at.push(b + 4 * q.W + 2 * j, b + 4 * q.W + 2 * j + 1), i === q.W - 1 && at.push(b + 4 * q.W + 2 * (q.H + j), b + 4 * q.W + 2 * (q.H + j) + 1); }
    for (const a of at) p.P[a * 3] -= Math.sin(th) * e * (q.leg ? 1 : 0.970), q.leg || (p.P[a * 3 + 1] -= Math.sin(th) * e * 0.242 * q.k), p.P[a * 3 + 2] -= Math.cos(th) * e * q.flat;
  }
  // A dome of plate over the elbow or the knee: the cloth under it is drawn in, plates are not, so its edge is whole and no cloth comes through it
  function knDome(p, k, leg, x, y, z, a, b, c, nu, nv) {
    p.ball(x, y, z, a, b, c, nu, nv);
    for (const q of p.limbs || []) if (q.k === k && q.leg === leg && !q.stiff) for (let j = 0; j < q.H; j++) {
      const [X, Y, Z] = knLimbAt(k, leg, q.T[j]), dx = (X - x) / a, dz = (Z - z) / c, m = 1 - ((Y - y) / b) ** 2; if (q.T[j] < 0.5 || m <= 0) continue;
      for (let i = 0; i < q.W; i++) { const u = Math.sin(q.th[i]) / a, w = Math.cos(q.th[i]) / c, A = u * u + w * w, B = u * dx + w * dz, D = B * B - A * (dx * dx + dz * dz - m), r = D > 0 ? (Math.sqrt(D) - B) / A : 0; r > knAlong(leg ? knLegR : knArmR, 1) && q.r[j * q.W + i] < r + 3.4 && knDrawIn(p, q, i, j, r * 0.90 - 0.6); } // under its flat faces too
    }
  }
  // Layers on one limb lie on each other. Two tubes with different corners come through each other in patches that flicker as he
  // moves, so the one that lies below (hose in a boot, a sleeve in a bracer) is pressed under the other. Only corners move, none is added
  function knTuck(p, k, leg, T0, A, W0, far, flat, thick) {
    // The corners that this level kept: th round the limb, T along it, r from its middle
    const { base, W, H, lined } = p.sheet, I = p.sheet.I || Array.from({ length: W }, (_, i) => i), J = p.sheet.J || Array.from({ length: H }, (_, j) => j), L = p.limbs ??= [], low = leg ? -1 : 0.3, tau = Math.PI * 2;
    const N = { k, leg, flat, base, W, H, lined, way: Math.sign(A[1] - A[0]), wide: Math.abs(A[1] - A[0]) > 2.2, thick: lined ? thick : 0, stiff: thick > 0, th: I.map((i) => A[0] + (A[1] - A[0]) * i / (W0 - 1)), T: J.map((j) => T0[j]), r: J.flatMap((j) => I.map((i) => far[j * W0 + i])) };
    // How far the sheet q stands from the middle of the limb at t and th, on its flat faces. 0: it is not there
    const reach = (q, t, th) => {
      const { T, W } = q, m = T.length - 1; if (t < T[0] || t > T[m]) return 0;
      const s = (((th - q.th[0]) * q.way % tau) + tau) % tau; if (s > Math.abs(q.th[W - 1] - q.th[0]) + 1e-6) return 0;
      let j = 0, c = 0; while (j < m - 1 && T[j + 1] < t) j++; if (T[j] < low) return 0;
      while (c < W - 2 && Math.abs(q.th[c + 1] - q.th[0]) < s) c++;
      const f = s - Math.abs(q.th[c] - q.th[0]), d = Math.abs(q.th[c + 1] - q.th[c]), chord = (j) => { const a = q.r[j * W + c], b = q.r[j * W + c + 1]; return a * b * Math.sin(d) / Math.max(1e-3, a * Math.sin(f) + b * Math.sin(d - f)); }, a = chord(j);
      return Math.max(0, a + (chord(j + 1) - a) * knClamp((t - T[j]) / Math.max(1e-6, T[j + 1] - T[j])));
    }, each = (q, over, fn) => { for (let j = 0; j < q.H; j++) if (q.T[j] >= low) for (let i = 0; i < q.W; i++) { const R = reach(over, q.T[j], q.th[i]); R && fn(i, j, R); } };
    const press = (q, over) => each(q, over, (i, j, R) => knDrawIn(p, q, i, j, R - over.thick - 0.3));
    for (const O of L) {
      if (O.k !== k || O.leg !== leg || !O.wide && !N.wide) continue;
      let under = 0, all = 0; N.wide ? each(O, N, (i, j, R) => { all++, O.r[j * O.W + i] < R && under++; }) : each(N, O, (i, j, R) => { all++, N.r[j * W + i] > R && under++; });
      if (all) under * 5 >= all ? N.wide && press(O, N) : O.wide && press(N, O); // what he puts on later lies on top, unless it is clearly below
    }
    L.push(N);
  }

  // How cloth falls: gathered under the belt, deeper towards the hem, soft creases over the chest. Returns the push outward in cm.
  function knDrape(th, y, { belt = 106, hem = 60, folds = 1, n = 7, seed = 1, calm = 1 } = {}) {
    const sn = Math.sin(th), cs = Math.cos(th), f = y < belt ? Math.pow((belt - y) / Math.max(1, belt - hem), 0.9) : 0;
    const a = Math.sin(th * n + seed + y * 0.02 + Math.sin(th * 2 + seed) * 0.8), b = Math.sin(th * (n * 1.7 | 0) + seed * 3.1 - y * 0.035), wave = (a > 0 ? a : a * 0.8) * 0.66 + b * 0.34;
    if (y < belt) return (wave + 0.42) * folds * (0.5 + 2.6 * f);
    const up = y - belt;
    return (wave * (0.35 + 1.1 * Math.exp(-(((up - 5) / 8) ** 2))) + (Math.sin(y * 0.36 + Math.sin(th * 2 + seed) * 2.2 + cs * 1.4) * 0.45 + Math.sin(y * 0.19 - Math.abs(sn) * 6 + seed) * 0.55) * 0.75) * folds * calm;
  }
  // The trunk under the cloth, in cm: a furrow down the spine between two shoulder blades, the breast above, a hollow at the small of the back
  function knForm(th, y) {
    if (y < 96 || y > 150) return 0;
    const sn = Math.sin(th), cs = Math.cos(th), hill = (v, at, w) => Math.exp(-(((v - at) / w) ** 2)), a = Math.abs(sn);
    return cs < 0 ? 0.8 * hill(a, 0.52, 0.26) * hill(y, 134, 9) - 1.1 * hill(a, 0, 0.17) * hill(y, 124, 16) - 0.5 * hill(y, 112, 8) * (1 - a) : 0.6 * hill(a, 0.46, 0.28) * hill(y, 133, 8) - 0.45 * hill(a, 0, 0.15) * hill(y, 132, 10);
  }
  var knFoldShade = (k) => 1 + knClamp((k - 0.4) * 0.17, -0.45, 0.14);

  // ----- Coats. One sheet from the neck or shoulder down to the hem. -----
  // off: how far it stands from the body. flare: how much the skirt widens. slit: opening in front. map: heraldry over the front.
  function knCoat(p, o) { p.hang((o.folds ?? 1) > 0.3 ? 1 : 0, () => knCoat1(p, o)); }
  function knCoat1(p, { top = 151, hem = 60, off = 1.2, flare = 6, folds = 1, n = 7, arc = null, seg = 20, seed = 1, blouse = 0, picture = null, realm = 0, thick = 0, square = 2.25, belt = 106, tight = 0, wide = 0, under = 0 } = {}) {
    seg = p.far ? seg : folds > 0.3 ? seg * 1.4 : seg;
    const step = p.far ? 13 : 6.5, down = Math.max(1, Math.round((belt - hem) / step)), up = Math.max(2, Math.round((top - belt) / (p.far ? 10 : 5.5))), Y = [];
    for (let i = 0; i < down; i++) Y.push(hem + (belt - hem) * i / down);
    for (let i = 0; i <= up; i++) Y.push(belt + (top - belt) * i / up);
    // The neckline closes round the neck
    const neck = top > 148 && top < 153 ? Y.push(top + 1.9) - 1 : -1;
    const A = arc || [Math.PI, 3 * Math.PI], w = [0, 0, 0, 0], pw = 2 / square, S = (v) => Math.sign(v) * Math.pow(Math.abs(v), pw);
    // How far it stands off the body. A coat worn over another lies on the folds of that one: nothing of the inner comes through
    let k = 0;
    const own = (th, y) => {
      const d = Math.max(0, belt - y) / Math.max(1, belt - hem), f = d > 0 ? Math.pow(d, 0.9) : 0;
      let r = off + flare * f * (1 + 0.18 * Math.abs(Math.sin(th)));
      if (y > belt) r += blouse * Math.exp(-(((y - belt - 7) / 6) ** 2));
      k = knDrape(th, y, { belt, hem, folds, n, seed });
      return r + k + knForm(th, y) - (under ? 2.4 * knSmooth(under - 14, under - 1, y) : 0);
    }, inner = (p.worn ??= []).filter((c) => c.off < off - 0.3), lie = (th, y) => { let r = own(th, y); const e = k; for (const c of inner) y >= c.hem - 0.5 && y <= c.top && ((th - c.A[0]) % knTau + knTau) % knTau <= c.A[1] - c.A[0] + 1e-6 && (r = Math.max(r, c.lie(th, y) + 0.8 + thick)); k = e; return r; };
    p.worn.push({ off, hem, top, A, lie });
    p.on(knSkirtBone);
    return p.grid(p.seg(seg, 7), Y.length - 1, (s, t, o, i, j) => {
      const y = Y[j], th = A[0] + (A[1] - A[0]) * s, sn = Math.sin(th), cs = Math.cos(th);
      if (j === neck) { const e = off * 0.32; o.x = (6.05 + e) * sn, o.z = -0.5 + (cs > 0 ? 5.9 + e : 6.35 + e) * cs, o.y = y - (cs > 0 ? 1.5 * cs : 0), o.shade = 0.8; }
      else {
      knWaist(Math.max(y, 98), w);
      const d = Math.max(0, belt - y) / Math.max(1, belt - hem), f = d > 0 ? Math.pow(d, 0.9) : 0;
      const r = lie(th, y); o.shade = knFoldShade(k / Math.max(0.6, folds));
      const sq = y > belt ? S : (v) => v;
      o.x = (w[0] + r + wide * f) * sq(sn), o.y = y + (y < belt - 2 ? Math.sin(th * 3 + seed) * folds * 0.9 * f : 0), o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * sq(cs);
      }
      if (picture > 3) { const q = ((th / Math.PI + 2.5) % 1 + 1) % 1; o.u = (picture + 0.008 + 0.984 * (i === 0 || i === (p.seg(seg, 7)) ? 0.5 : q)) / 4, o.v = (realm + 0.99 - 0.98 * knClamp((y - hem) / (top - hem))) / 8; }
      else if (picture != null) { const u = knClamp(o.x / 44 + 0.5, 0.01, 0.99), v = knClamp((y - hem) / (top - hem), 0.01, 0.99); o.u = (picture + u) / 4, o.v = (realm + 1 - v) / 8; }
    }, { thick });
  }
  // How far the coats he already wears stand off the body at this angle and height: what is laid over them asks here
  function knWorn(p, th, y) { let r = 0; for (const c of p.worn || []) y >= c.hem - 0.5 && y <= c.top && ((th - c.A[0]) % knTau + knTau) % knTau <= c.A[1] - c.A[0] + 1e-6 && (r = Math.max(r, c.lie(th, y))); return r; }
  // A band round a coat: belts, hems, sashes. y0..y1 with the coat's own shape.
  function knGirdle(p, y0, y1, off, { seg = 18, n = 1, folds = 0, seed = 0, flare = 0, hem = 60, belt = 106, wide = 0, picture = null, realm = 0, repeat = 4, drape = null, apron = 0 /* so much further out in front, where an apron hangs */ } = {}) {
    const w = [0, 0, 0, 0];
    p.on(knSkirtBone);
    return p.grid(p.seg(drape && !p.far ? 34 : seg, 7), n + 0, (s, t, o) => {
      const y = y0 + (y1 - y0) * t, th = Math.PI + 2 * Math.PI * s, sn = Math.sin(th), cs = Math.cos(th);
      knWaist(Math.max(y, 98), w);
      const d = Math.max(0, belt - y) / Math.max(1, belt - hem); let r = off + flare * Math.pow(d, 0.9) * (1 + 0.18 * Math.abs(sn)) + folds * Math.sin(th * 7 + seed) + (drape ? knDrape(th, y, drape) : 0) + (apron ? apron * knSmooth(0.15, 0.62, cs) : 0);
      p.far || drape || y < belt - 10 || (r = Math.max(r, Math.min(r + 4, Math.max(knWorn(p, th, y), knWorn(p, th, y + 2.4)) + 0.6))); // a belt lies on the folds, they do not come through it
      drape && (o.shade = knFoldShade(knDrape(th, y, drape)));
      const S = (v) => y > belt - 8 ? Math.sign(v) * Math.pow(Math.abs(v), 0.89) : v;
      o.x = (w[0] + r + wide * d) * S(sn), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs);
      if (picture != null) o.u = (picture + 0.02 + 0.96 * ((s * repeat) % 1.0001)) / 4, o.v = (realm + 0.40 + 0.2 * (1 - t)) / 8;
    }, { thick: p.far ? 0 : 0.6 });
  }
  // A picture sewn on the chest or the back
  function knBadge(p, { y0 = 112, y1 = 140, off = 2, half = 0.62, back = false, picture = 1, realm = 0, keep = 1 } = {}) {
    const w = [0, 0, 0, 0];
    p.on(knTorsoBone);
    p.with({ mat: knMat.arms, col: [keep, keep, keep], dye: 1 }, () => p.grid(p.seg(6, 3), p.seg(4, 2), (s, t, o) => {
      const y = y0 + (y1 - y0) * t, th = (back ? Math.PI : 0) - half + 2 * half * s, sn = Math.sin(th), cs = Math.cos(th), S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.89);
      knWaist(y, w), o.x = (w[0] + off) * S(sn), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + off) * S(cs), o.u = (picture + 0.02 + 0.96 * s) / 4, o.v = (realm + 0.98 - 0.96 * t) / 8;
    }));
  }
  function knBelt(p, { hex = knPot.leather, off = 2.2, y = 105, metal = knPot.brass, pouch = 0, tail = 1, h = 3.6 } = {}) {
    p.use("leather", hex), knGirdle(p, y - h / 2, y + h / 2, off + 0.5);
    p.use("brass", metal), p.on(knB.hips, knB.belly, 0.5), p.box(0, y, 11.4 + off, 5, h + 1.4, 1.2);
    if (tail) p.use("leather", hex), p.on(knB.front), p.tube([[2.5, y, 11.8 + off], [4.6, y - 6, 12.4 + off], [4.2, y - 17, 13 + off]], [[1.7, 0.4], [1.7, 0.4], [1.4, 0.3]], { seg: 4 });
    if (pouch) p.use("leather", knPot.tan), p.on(knB.hips, knB.thighR, 0.4), p.at(-13.4 - off, y - 7, 7, 0, -0.75, 0, () => { p.box(0, 0, 0, 9, 10, 5), p.use("leather", knPot.dark), p.box(0, 2.6, 0.5, 9.6, 5, 5.4), p.use("brass", metal), p.box(0, 0, 3.4, 1.8, 2, 0.6); });
  }
  // A scabbard at the left hip
  function knScabbard(p, len = 78, hex = knPot.dark, hilt = false) {
    p.on(knB.hips, knB.thighL, 0.45), p.at(21.4, 102, -0.5, 0.62, 0, 0.14, () => {
      p.use("leather", hex), p.tube([[0, 4, 0], [0, -len, 0]], [[1.1, 3.0], [0.7, 1.7]], { seg: 5 }), p.use("brass", knPot.brass), p.tube([[0, -len + 7, 0], [0, -len - 2, 0]], [[1.2, 2.3], [0.5, 0.9]], { seg: 5 }), p.tube([[0, 4.6, 0], [0, 0, 0]], [[1.5, 3.4], [1.4, 3.2]], { seg: 5 });
      hilt && (p.use("steel", knPot.steel), p.box(0, 6, 0, 1.6, 1.8, 17), p.use("leather", knPot.dark), p.tube([[0, 6, 0], [0, 17, 0]], 1.4, { seg: 5 }), p.use("steel", knPot.steel), p.ball(0, 19, 0, 1.4, 2.6, 2.6, 6, 4));
    });
  }
  // A strap round the chest from the shoulder on side k to the other hip, lying on whatever is worn
  function knStrap(p, k = 1, { hex = knPot.leather, off = 3.8, wide = 1.7 } = {}) {
    const w = [0, 0, 0, 0], P = [], N = p.far ? 5 : 9, on = (x, y, f) => { knWaist(y, w); const q = knClamp(x / (w[0] + off), -0.98, 0.98); return [x, y, w[3] + (f ? 1 : -1) * ((f ? w[1] : w[2]) + off) * Math.pow(1 - Math.pow(Math.abs(q), 2.25), 1 / 2.25)]; };
    p.use("leather", hex).on(knTorsoBone);
    for (const f of [1, 0]) { const L = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return on(k * knMix(12.6, -16.6, t), knMix(146.5, 106, t), f); }); p.tube([[k * 12.6, 150, -1], ...L], [[wide, 0.55]], { seg: 4, cap: "", up: [0, 0, f ? 1 : -1] }); }
  }
  // Wooden bottles, each with the powder for one shot, on the strap of a gunner
  function knCharges(p, off = 6.6) {
    if (p.mass) return;
    const w = [0, 0, 0, 0]; p.use("leather", 0xa06a3a).on(knTorsoBone);
    for (let i = 1; i < 7; i++) { const t = i / 7.4, x = knMix(12.6, -16.6, t), y = knMix(146.5, 106, t); knWaist(y, w); const q = knClamp(x / (w[0] + off), -0.98, 0.98), z = w[3] + (w[1] + off) * Math.pow(1 - Math.pow(Math.abs(q), 2.25), 1 / 2.25); p.tube([[x, y - 1, z], [x, y - 2.4, z + 0.3], [x, y - 8, z + 0.5], [x, y - 8.8, z + 0.4]], [0.7, 1.5, 1.5, 0.8], { seg: p.far ? 4 : 6 }); }
  }
  function knDagger(p, k = -1) {
    p.on(knB.hips, k > 0 ? knB.thighL : knB.thighR, 0.5), p.at(k * 17.6, 102, 5, 0.2, 0, -k * 0.12, () => { p.use("leather", knPot.dark), p.tube([[0, 2, 0], [0, -24, 0]], [[0.9, 1.9], [0.5, 0.8]], { seg: 4 }), p.use("leather", knPot.boot), p.tube([[0, 3, 0], [0, 12, 0]], 1.3, { seg: 5 }), p.use("steel", knPot.iron), p.box(0, 3, 0, 2, 1.6, 6), p.ball(0, 13, 0, 1.8, 1.6, 1.8, 5, 3); });
  }

  // ----- Legs and feet -----
  // The seat of every pair of trousers. Its waist is drawn in under the belt: a shirt that blouses there would show it through its folds
  function knRump(p, off) { p.on(knTorsoBone), p.loft(knTorso.slice(0, 4).map((r, i) => { const q = i > 2 ? Math.min(off, -0.7) : off; return [r[0], r[1] + q, r[2] + q, r[3] + q, r[4]]; }), { seg: 14, cap: "b" }); }
  function knHose(p, mat, hex, dye = 0, off = 0.5, { folds = 0.35, bag = 0, to = 1.95 } = {}) {
    p.use(mat, hex, dye);
    for (const k of xe) knLimb(p, k, true, 0.02, to, off, { seg: 10, folds, bag, seed: k * 2 });
    knRump(p, off);
  }
  function knFeet(p, hex = knPot.boot, { high = 1.45, mat = "leather", cuff = 0, dye = 0, point = 0 } = {}) {
    for (const k of xe) {
      const f = k > 0 ? knB.footL : knB.footR, x = k * 10.2;
      p.use(mat, hex, dye), knLimb(p, k, true, high, 2.06, (t) => 1.1 + 0.5 * knSmooth(1.7, 1.45, t), { seg: 8, step: 0.16, folds: 0.3, seed: k });
      cuff && (p.use(mat, cuff), knLimb(p, k, true, high - 0.04, high + 0.14, 2.1, { seg: 8 }));
      p.use(mat, hex, dye), p.on(f), p.at(x, 0, 0, 0, k * 0.1, 0, () => p.grid(p.seg(8, 6), p.far ? 3 : 6, (s, t, o) => {
        const z = -8.4 + (28.5 + point) * t, a = s * 2 * Math.PI, wd = 4.3 + 1.2 * Math.sin(Math.PI * knClamp(t * 1.05)) - (t > 0.8 ? (t - 0.8) * 13 : 0), top = knMix(9.6, 4.6, knSmooth(0.22, 0.74, t)) - (t > 0.86 ? (t - 0.86) * 12 : 0), sn = Math.sin(a), cs = Math.cos(a);
        o.x = -sn * wd, o.y = Math.max(0, top / 2 + cs * top / 2 + (cs < 0 ? 0 : 0)), o.z = z + (t < 0.05 ? 0.8 : 0), o.shade = o.y < 1.2 ? 0.55 : 1;
      }, { flip: false })), p.ball(x + k * 0.9, 2.5, 17.2 + point * 0.6, 3.7, 2.3, 3.3, 7, 4), p.ball(x, 4.6, -7.4, 4.0, 4.4, 2.6, 7, 4);
    }
  }
  function knWraps(p, hex) { p.use("linen", hex); for (const k of xe) knLimb(p, k, true, 1.12, 1.84, (t) => 0.95 + 0.35 * (((t * 11) % 1) < 0.5 ? 1 : 0), { seg: 8, step: 0.065 }); }

  // ----- Arms and hands -----
  function knSleeves(p, mat, hex, dye, off, { from = -0.14, to = 1.9, folds = 0.5, bag = 0, cuff = null, seg = 9, only = 0 } = {}) {
    // What is under the plates of the arm: knArmour closes round the thickest of it
    (p.sleeves ??= []).push((t) => t < from || t > to ? 0 : (typeof off === "function" ? off(t) : off * (1 - 0.42 * knSmooth(1.35, 1.88, t))) + bag * Math.sin(Math.PI * knClamp((t - Math.max(from, 0)) / (to - Math.max(from, 0)))) + folds * 0.55);
    for (const k of xe) {
      if (only && only !== k) continue;
      p.use(mat, hex, dye), knLimb(p, k, false, from, to, (t) => typeof off === "function" ? off(t) : off * (1 - 0.42 * knSmooth(1.35, 1.88, t)) /* narrow at the wrist */, { seg, folds, bag, seed: k * 3 + 1 });
      cuff && (p.use(...cuff), knLimb(p, k, false, to - 0.16, to + 0.03, (typeof off === "function" ? off(to) : off * (1 - 0.42 * knSmooth(1.35, 1.88, to))) + 0.55, { seg, step: 0.1 }));
    }
  }
  function knSkinArms(p, c, from = 0.4) { p.use("skin", c.skin); for (const k of xe) knLimb(p, k, false, from, 2.05, 0, { seg: 8 }); }
  // Closed fists, thumbs towards the point: a shaft of 1.4 runs through them along z. u points away from the body, y to the
  // elbow. The back of the hand comes from inside the cuff, four fingers go round the shaft and the thumb closes over them.
  var knHold = [[3.0, -0.6], [2.5, -2.9], [0.2, -3.6], [-2.2, -2.7], [-2.9, -0.5], [-2.3, 1.0]];
  // open: the hand on that side never holds a shaft (the drawing hand of an archer): its fingers are half open.
  var knHook = [[2.8, -0.6], [3.0, -3.0], [1.9, -5.0], [0.1, -5.9], [-1.4, -5.5]];
  function knHands(p, c, glove = null) {
    const g = glove ? 1.08 : 1;
    for (const k of xe) {
      const [x, y, z] = knLimbAt(k, false, 2), d = [0.242 * k, -0.970];
      p.use(...(glove || ["skin", c.skin])), p.at(x + d[0] * 5.6, y + d[1] * 5.6, z, 0, 0, k * 0.245, () => {
        p.on(knArmBone(k));
        // wrist and back of the hand: [y, middle, half width across the shaft, half length along it]
        const palm = [[10.5, 0, 2.7, 3.0], [6.6, 0.2, 2.35, 2.9], [4.2, 0.6, 2.35, 3.7], [1.8, 1.5, 1.9, 4.3], [-0.6, 2.5, 1.35, 4.2]], n = p.seg(9, 6);
        p.grid(n, p.far ? 3 : 4, (s, t, o, i, j) => { const r = palm[p.far ? [0, 1, 3, 4][j] : j], a = -s * 2 * Math.PI * k, q = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.8); o.x = k * r[1] + q(Math.sin(a)) * r[2] * g, o.y = r[0], o.z = q(Math.cos(a)) * r[3] * g; }, { flip: k < 0 });
        p.on(k > 0 ? knB.handL : knB.handR);
        const free = c.open === k, way = free ? knHook : knHold.filter((_, i) => !p.far || i !== 3);
        if (p.far) p.tube(way.map(([u, v]) => [k * u, v, 0.1]), [[1.15 * g, 4.0]], { seg: 6, up: [0, 0, 1] });
        else for (const [w, r, e] of [[3.15, 1.02, 0.90], [1.05, 1.08, 1], [-1.1, 1.03, 0.97], [-3.1, 0.9, 0.80]]) p.tube(way.map(([u, v], i) => [k * u * (free ? 1 - 0.12 * (3.15 - w) / 6 : 1), free ? v * e : v, w * (1 - 0.03 * i)]), [r * 1.1, r * 1.12, r, r * 1.02, r * 0.95, r * 0.6].slice(6 - way.length).map((v) => v * g), { seg: 6, up: [0, 0, 1] });
        // The hollow of a fist is closed: a shaft hides this, an empty hand shows no hole
        free || p.tube([[0, -1.0, -3.1], [0, -1.0, 3.2]], [[1.9, 1.8]], { seg: p.far ? 5 : 6, up: [0, 1, 0] });
        p.far || p.tube(free ? [[-k * 0.2, 4.4, 2.2], [-k * 1.7, 2.2, 3.7], [-k * 2.4, -0.2, 4.0], [-k * 2.4, -2.4, 3.4], [-k * 2.0, -3.6, 2.9]] : [[-k * 0.2, 4.4, 2.2], [-k * 1.9, 2.4, 3.9], [-k * 3.5, 0.2, 4.2], [-k * 4.0, -1.6, 2.6], [-k * 3.7, -2.6, 1.2]], [1.9, 1.7, 1.3, 1.2, 0.8].map((v) => v * g), { seg: 6 });
      });
    }
  }

  // ----- Plate -----
  var knSteel = (c) => c.fine ? knPot.bright : knPot.steel;
  function knCuirass(p, { hex = knPot.steel, mat = "steel", off = 2.4, lo = 104, hi = 146, ridge = 1.3, trim = null, dye = 0, back = true } = {}) {
    const w = [0, 0, 0, 0], sheet = (arc, r) => p.on(knTorsoBone).grid(p.seg(12, 6), p.far ? 4 : 8, (s, t, o) => {
      const y = lo + (hi - lo) * t, th = arc[0] + (arc[1] - arc[0]) * s, sn = Math.sin(th), cs = Math.cos(th), S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.9), bulge = Math.sin(Math.PI * knClamp((y - lo) / (hi - lo) * 0.9 + 0.05));
      knWaist(y, w);
      const scoop = r > 0 ? 5 * knSmooth(0.86, 1, t) * Math.exp(-((th / 0.42) ** 2)) : 0;
      o.x = (w[0] + off) * S(sn) * (y > 138 ? 1 - (y - 138) * 0.012 : 1), o.y = y - scoop, o.z = w[3] + ((cs > 0 ? w[1] + bulge * 1.9 : w[2]) + off + r * Math.exp(-((sn / 0.10) ** 2)) * bulge) * S(cs);
    }, { thick: 0.8 });
    p.use(mat, hex, dye), sheet([-1.62, 1.62], ridge), back && sheet([Math.PI - 1.62, Math.PI + 1.62], 0);
    if (trim) p.use("brass", trim), p.on(knTorsoBone), knGirdle(p, lo - 0.6, lo + 1.4, off + 0.8), p.tube([[-13.6, 143, 5.6], [-7, 140.5, 12.6], [0, 139.4, 14.2 + ridge], [7, 140.5, 12.6], [13.6, 143, 5.6]].map(([x, y, z]) => [x, y, z + off * 0.6]), [[0.9, 0.7]], { seg: 5 });
  }
  function knFaulds(p, { hex = knPot.steel, mat = "steel", n = 3, off = 2.4, y = 104, step = 5.2, flare = 1.5, dye = 0, trim = null } = {}) {
    for (let i = 0; i < n; i++) p.use(mat, hex, dye), knGirdle(p, y - (i + 1) * step - 0.8, y - i * step + 0.6, off + i * flare + 1.2), trim && (p.use("brass", trim), knGirdle(p, y - (i + 1) * step - 1.1, y - (i + 1) * step + 0.2, off + i * flare + 1.6));
  }
  function knTassets(p, { hex = knPot.steel, mat = "steel", y = 90, len = 19, dye = 0, trim = null } = {}) {
    for (const k of xe) p.use(mat, hex, dye), p.on(knB.front, k > 0 ? knB.thighL : knB.thighR, 0.8), p.grid(4, p.far ? 2 : 4, (s, t, o) => { const a = k * (0.62) + (s - 0.5) * 1.0, yy = y - len * (1 - t), r = 20.2 + (1 - t) * 3.4 + (t * 4 % 1) * 0.5; o.x = Math.sin(a) * (r + 2.2), o.y = yy - (s - 0.5) ** 2 * -5 * (1 - t) - (1 - t) * (1 - Math.abs(s - 0.5) * 2) * 3.4, o.z = Math.cos(a) * (r - 1.4); }, { thick: 0.8 });
  }
  // Shoulder of overlapping lames. k side, size, hex, trim
  // Roman shoulder guards: steel hoops from the breast over the shoulder to the back, overlapping outwards
  function knHoops(p, k, { hex = knPot.steel, n = 6 } = {}) {
    const S = knJoint[k > 0 ? 5 : 8], bone = k > 0 ? 5 : 8;
    p.on((x, y) => [2, bone, knSmooth(15, 28, Math.abs(x)) * 0.72]);
    for (let i = 0; i < n; i++) {
      const e = i / (n - 1), x0 = 9.6 + i * 3.1, top = S[1] + 6.6 - 5.6 * e * e * e - 1.5 * e, r = 11.6 - 0.6 * e, open = 1.38 - 0.16 * e;
      p.use("steel", hex), p.grid(p.seg(10, 6), 1, (u, t, o) => { const a = (u * 2 - 1) * open, w = (t - 0.5) * 3.9; o.x = k * (x0 + w * (1 - 0.5 * e)), o.y = top + 1.0 - r * (1 - Math.cos(a)) * 1.02 - (t > 0.5 ? 0.9 + 2.6 * e * e : 0) + 0.25 * i, o.z = S[2] + Math.sin(a) * r * 1.14; }, { thick: 0.6 });
      if (!p.far && i % 2 === 0) p.use("brass", knPot.brass), xe.forEach((s) => p.ball(k * x0, top - r * (1 - Math.cos(open * 0.84)) * 1.05 + 0.5, S[2] + s * Math.sin(open * 0.84) * r * 1.16, 0.9, 0.9, 0.7, 5, 3));
    }
  }
  // Each plate is stiff. The cap goes a third of the way with the arm, every lame below it a little further.
  function knPauldron(p, k, { hex = knPot.steel, mat = "steel", s = 1, lames = 3, trim = null, dye = 0, ridge = 0, high = 0 } = {}) {
    // A place on the shoulder: u runs from the armhole (0) over the shoulder to where the arm hangs free (1) and on down it,
    // a goes round it, 0 on top and outside, plus to the front
    const bone = k > 0 ? 5 : 8, A = [0, 0, 0], lift = Math.max(3.7 * s, 2.3 + (p.sleeves || []).reduce((m, f) => Math.max(m, f(0.12), f(0.4)), 0)) /* clear of the sleeve under it */, on = (o, u, a, out) => {
      const c = Math.cos(a), t = 0.3 * Math.max(0, Math.min(u, 1)) + 0.4 * Math.max(0, u - 1), r = knAlong(knArmR, t) + 0.9 * Math.max(0, c) + lift + out;
      if (u < 1) { const [x, y, ax, ay] = knSleeveHead(u), up = r + 1.5 * (1 - u) * (1 - u); A[0] = k * (x + ax * up * c), A[1] = y + ay * up * c; }
      else { const [x, y] = knLimbAt(k, false, t); A[0] = x + k * c * r * 0.97, A[1] = y + c * r * 0.242; }
      return o.x = A[0], o.y = A[1], o.z = -1 + Math.sin(a) * r * 1.03, o;
    };
    p.shoulders = 1;
    // One plate from u0 to u1, wide w0 to w1 radians to either side, its lower edge rolled outwards and its corners drawn up
    const plate = (u0, u1, w0, w1, out, share, rows, keel = 0) => {
      const cols = p.seg(rows > 2 ? 14 : 10, 6), shape = (q, t, o, more) => {
        const v = q * 2 - 1, w = knMix(w0, w1, Math.sin(t * Math.PI / 2)), a = v * w, u = knMix(u0, u1, t) - (rows > 2 ? 0.16 : 0.10) * t * v * v, crest = keel * Math.exp(-((a / 0.20) ** 2)) * Math.sin(Math.PI * Math.min(1, t * 1.15) * 0.86);
        on(o, u, a, out + crest + more + 0.55 * knSmooth(0.80, 1, t) + 0.35 * knSmooth(0.16, 0, t) * (rows > 2 ? 1 : 0)), o.shade = 1 - 0.16 * knSmooth(0.8, 0.93, t) * (t < 0.99 ? 1 : 0);
      };
      p.on(knPlateBone(k, share)), p.use(mat, hex, dye), p.grid(cols, p.far ? Math.ceil(rows / 2) : rows, (q, t, o) => shape(q, t, o, 0), { thick: 0.6, flip: k < 0 });
      trim && u0 > 0 && !(p.far && rows < 3) && (p.use("brass", trim), p.grid(cols, 1, (q, t, o) => shape(q, knMix(rows > 2 ? 0.88 : 0.68, 1, t), o, 0.35), { thick: 0.35, flip: k < 0 }));
    };
    for (let i = lames - 1; i >= 0; i--) plate(0.86 + i * 0.30, 1.30 + i * 0.30, 1.72 - i * 0.08, 1.62 - i * 0.10, -0.45 - i * 0.35, 0.50 + 0.14 * i, p.far ? 1 : 2);
    p.far || plate(-0.10, 0.34, 0.95, 1.26, -1.3, 0.10, 2); // the plate towards the neck, under the big one
    plate(0.14, 1.02, 1.32, 1.86, 0, 0.36, 6, ridge ? 1.9 : 0.9);
    high && (p.use(mat, hex, dye).on(2, bone, 0.22), p.grid(p.seg(8, 4), 2, (q, t, o) => { const a = (q * 2 - 1) * 1.15; on(o, 0.16, a, 0.4), o.y += t * high * Math.cos(a * 1.1), o.x += k * t * 1.3; }, { thick: 0.7, flip: k < 0 }));
  }

  function knArmour(p, k, { hex = knPot.steel, upper = 1, elbow = 1, lower = 1, hand = 1, trim = null, mat = "steel", dye = 0 } = {}) {
    p.use(mat, hex, dye);
    const under = (t) => (p.sleeves || []).reduce((m, f) => Math.max(m, f(t)), 0) + 0.95;
    upper && knLimb(p, k, false, 0.30, 0.84, (t) => Math.max(2.3, under(t)), { seg: 12, step: 0.18, thick: 0.6 }), lower && knLimb(p, k, false, 1.18, 1.94, (t) => Math.max(2.6 - 0.8 * knSmooth(1.35, 1.85, t), under(t)), { seg: 12, step: 0.19, thick: 0.6 });
    const [x, y, z] = knLimbAt(k, false, 1), b = k > 0 ? 5 : 8;
    if (elbow) p.on(b, b + 1, 0.5), knDome(p, k, false, x + k * 0.8, y, z - 1.8, 6.6, 6.6, 7.2, 9, 5), p.at(x + k * 5.4, y, z + 0.6, 0, k * Math.PI / 2, 0, () => p.grid(6, 2, (s, t, o) => { const a = s * 2 * Math.PI, r = t * 6.4; o.x = Math.cos(a) * r, o.y = Math.sin(a) * r * 1.1, o.z = 1.4 - t * t * 2.2; }, { thick: 0.6, flip: true })), trim && (p.use("brass", trim), p.ball(x + k * 7, y, z + 0.6, 0.9, 1.5, 1.5, 6, 4));
    if (hand) p.use(mat, hex, dye), p.at(...knLimbAt(k, false, 2), 0, 0, k * 0.245, () => {
      p.on(knArmBone(k)), p.loft([[-1.6, 3.9, 4.4], [1.4, 4.1, 4.4], [5, 5.0, 5.2], [9.4, 6.5, 6.7]], { seg: 10, thick: 0.6 }), p.on(b + 2);
      // knuckle plate and three rows of finger plates, each over the next
      const plate = [[2.6, -1.4], [4.3, -4.8], [4.6, -7.0], [3.7, -9.0], [1.2, -10.0], [-1.6, -9.6]], row = (i, j, rise) => p.grid(p.seg(6, 4), 1, (s, t, o) => { const [u, v] = plate[t ? j : i], e = (s - 0.5) * 2, f = 1 - 0.16 * e * e; o.x = k * (u * f + (t ? 0 : rise)), o.y = v + (t ? 0 : 0.3), o.z = e * 4.9; }, { flip: k > 0, thick: 0.5 });
      if (p.far) row(0, 2, 0.2), row(2, 4, 0.4); else row(0, 2, 0.2), row(2, 3, 0.5), row(3, 4, 0.5), row(4, 5, 0.4);
    });
  }
  function knGreaves(p, k, { hex = knPot.steel, thigh = 1, knee = 1, shin = 1, foot = 1, trim = null, mat = "steel", dye = 0 } = {}) {
    p.use(mat, hex, dye);
    thigh && knLimb(p, k, true, 0.34, 0.88, 2.1, { seg: 9, step: 0.18, arc: [-2.0, 2.0], thick: 0.7 }), shin && knLimb(p, k, true, 1.12, 1.95, (t, th) => 2.5 - 1.2 * knSmooth(1.28, 1.12, t) - 0.8 * knSmooth(1.4, 1.85, t) + 1.0 * knSmooth(1.86, 1.95, t) + 0.9 * knSmooth(1.12, 1.34, t) * Math.exp(-((th / 0.22) ** 2)), { seg: 12, step: 0.14, thick: 0.6 }), p.far || (p.use("leather", knPot.dark), [1.3, 1.7].forEach((t) => knLimb(p, k, true, t, t + 0.05, 3.1, { seg: 9, arc: [1.2, 5.08] })));
    const [x, y, z] = knLimbAt(k, true, 1), b = k > 0 ? 11 : 14;
    if (knee) p.use(mat, hex, dye), p.on(b, b + 1, 0.5), knDome(p, k, true, x, y - 0.2, z + 2.7, 7.6, 7.3, 7.3, 10, 6), p.at(x + k * 6.2, y - 0.6, z, 0, k * Math.PI / 2, 0, () => p.grid(6, 2, (s, t, o) => { const a = s * 2 * Math.PI, r = t * 5.2; o.x = Math.cos(a) * r, o.y = Math.sin(a) * r, o.z = 1.6 - t * t * 2.4; }, { thick: 0.6, flip: true })), trim && (p.use("brass", trim), knLimb(p, k, true, 0.80, 0.86, 2.6, { seg: 9, arc: [-2, 2] }));
    if (foot) p.use(mat, hex, dye), p.on(b + 2), p.at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => { for (let i = 0; i < (p.far ? 1 : 4); i++) p.grid(6, 1, (s, t, o) => { const a = (s - 0.5) * Math.PI, q = p.far ? t : (i + t * 1.12) / 4, z = -2 + 26 * q, h = knMix(11.4, 6.0, knSmooth(0, 0.75, q)) - (q > 0.85 ? (q - 0.85) * 14 : 0), w = 5.3 + Math.sin(q * Math.PI) * 0.9 - (q > 0.85 ? (q - 0.85) * 14 : 0); o.x = Math.sin(a) * w, o.y = 0.6 + Math.cos(a) * h, o.z = z; }, { flip: true, thick: 0.5 }); });
  }
  function knGorget(p, { hex = knPot.steel, mat = "steel", hi = 158, trim = null } = {}) {
    p.use(mat, hex), p.on((x, y) => [2, 3, knSmooth(150, 158, y)]), p.loft([[142.5, 14.5, 13.6, 12.5, -0.6], [146.5, 11.4, 11.0, 11, -0.6], [150, 9.4, 9.6, 9.6, -0.4], [hi, 8.6, 9.6, 9, 0.2]], { seg: 14, thick: 0.6 }), trim && (p.use("brass", trim), p.loft([[142, 14.9, 14, 12.9, -0.6], [143.4, 14.5, 13.6, 12.6, -0.6]], { seg: 14, thick: 0.4 }));
  }

  // ----- Cloaks. Hung from the shoulders on two swinging bones. -----
  function knCape(p, { mat = "wool", hex = 1, dye = 1, hem = 46, wide = 24, folds = 1, picture = null, realm = 0, fur = 0, border = 0 } = {}) {
    const bone = (x, y) => y > 132 ? [2, knB.cape, knSmooth(149, 134, y)] : [knB.cape, knB.hem, knSmooth(118, 84, y)], N = p.far ? 5 : 11, M = p.seg(16, 7), W = [0, 0, 0, 0];
    p.on(bone).use(mat, hex, dye);
    const f = (s, t, o, out = 0) => {
      const a = (s - 0.5) * 2, y = knMix(hem, 150, t), d = 1 - t, th = Math.PI + a * knMix(1.02, 1.42, knSmooth(0.75, 1, t)), w = knMix(wide + 7, 17.6, Math.pow(t, 0.7)), k = Math.sin(a * 11 + 0.7) * 0.62 + Math.sin(a * 19 + 2.2) * 0.3, r = k * folds * (0.4 + 2.5 * d);
      o.x = Math.sin(th) * (w + r * 0.4) * -1, o.y = y - (t > 0.9 ? Math.abs(a) * 1.5 : 0), o.z = -5.4 + Math.cos(th) * (knMix(13.5, 9.8, t) + r + out) - d * 9, o.shade = 1 + knClamp(k * 0.13 * (0.3 + d), -0.24, 0.1), o.flutter = 0.12 * d * d;
      // Between the shoulder blades it lies on the coat, gathered inside the shoulders, and its corners come forward to the clasp
      const u = knSmooth(112, 134, y);
      if (u > 0) { knWaist(Math.min(y, 148), W); const x = Math.sin(th) * -(12 + (151 - y) * 0.21) / 0.99; o.x += (x - o.x) * u, o.z += (W[3] - (W[2] + 6.4) * Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(x) / (W[0] + 9), 2.3)), 0.435) - r * 0.5 - out - o.z) * u; }
      t > 0.93 && (o.z += a * a * 9, o.y += 0.6);
      if (picture != null) o.u = (picture + knClamp(0.5 - a * 0.62, 0.01, 0.99)) / 4, o.v = (realm + knClamp(1 - (t - 0.25) * 1.5, 0.01, 0.99)) / 8;
    };
    p.hang(2, () => p.grid(M, N, (s, t, o) => f(s, t, o), { flip: true })); // one sheet: a second would wave through it
    if (border) p.use("arms", 1, 1), p.grid(M, 1, (s, t, o) => { f(s, 0.01 + t * 0.075, o, 0.7), o.u = (3 + 0.02 + 0.96 * ((s * 3) % 1.0001)) / 4, o.v = (realm + 0.4 + 0.2 * (1 - t)) / 8; }, { flip: true });
    if (fur) p.use("fur", fur), p.on(knCoatBone), p.loft([[139, 22.4, 17.4, 17.6, -2], [144, 23.4, 17.6, 18.6, -2], [149, 19.4, 15, 17.8, -2], [153, 12, 10.6, 13.6, -1.4]], { seg: 16, fold: (th, t) => Math.sin(th * 9) * 0.6 });
    else p.use(mat, hex, dye), p.on(2), p.tube([[-12.4, 151, 0], [-9.4, 150, 7.4], [0, 146.5, 11.2], [9.4, 150, 7.4], [12.4, 151, 0]], [[1.8, 1.1]], { seg: 5, up: [0, 1, 0] }), p.use("brass", knPot.gold), p.ball(0, 146.6, 12.4, 2.2, 2.2, 1.2, 7, 4);
  }
  // What lies over both shoulders (a gugel, a pelt, a collar of mail) follows them out to the arms and rides up with them.
  // knShoulderAt: half the breadth of a clothed man at a height
  function knShoulderAt(y) { const T = [[126, 24.6], [133, 25.2], [138, 24.9], [142, 23.4], [145, 20.6], [147.5, 16.6], [150, 12.4], [153, 9], [158, 7.4]]; let i = 0; while (i < T.length - 2 && T[i + 1][0] < y) i++; const t = knClamp((y - T[i][0]) / (T[i + 1][0] - T[i][0])); return T[i][1] + (T[i + 1][1] - T[i][1]) * t; }
  // A cape over the shoulders lies on the sleeve and goes with it, so a high elbow does not break through its back; its middle stays on the breast
  var knCowlSide = [knPlateBone(1, 0.45, 0.2, 5), knPlateBone(-1, 0.45, 0.2, 5)], knCowlBone = (x, y) => { if (y > 148) return [2, 3, knSmooth(149, 157, y)]; const b = knCowlSide[x > 0 ? 0 : 1](x, y); return [2, b[1], b[2] * 0.80 * knSmooth(5, 21, Math.abs(x)) * knSmooth(152, 140, y)]; };
  // The gugel: a hood with a shoulder cape, worn up or thrown back
  function knMantle(p, mat, hex, dye, { low = 134, off = 3.4, dag = 0 } = {}) {
    const m = off - 3.4, u = 0.7 + 0.8 * Math.max(0, (p.sleeves || []).reduce((v, f) => Math.max(v, f(0.12)), 0) - 1) /* a sleeve of mail or a padded one under it */, row = (y, f, b, z, e = 0) => [y, knShoulderAt(y) + 2.3 + m * 0.5 + e + u, f + m * 0.6 + u * 0.7, b + m * 0.6 + u * 0.7, z];
    p.use(mat, hex, dye), p.on(knCowlBone), p.hang(2, () => p.loft([row(low, 15.8, 15.2, -0.9, 0.9), row(low + (143 - low) * 0.42, 16.5, 15.9, -0.9), row(143, 15.6, 15.8, -1.0), row(147, 13.8, 14.6, -1.1), [150.3, 13.0 + m * 0.9, 11.0 + m * 0.9, 12.6 + m * 0.9, -1.2], [153.2, 9.4 + m * 0.6, 8.8 + m * 0.6, 9.8 + m * 0.6, -0.8], [156, 8.2, 8.4, 8.8, -0.5], [156.4, 7.4, 7.6, 8.0, -0.5], [154.6, 5.9, 5.8, 6.3, -0.2]], { seg: 22, smooth: 2, square: 2.3, fold: (th, t) => (Math.sin(th * 8 + 1) * 0.55 + Math.sin(th * 13 + 2) * 0.35) * (1 - t) ** 1.5 + (dag && t < 0.05 ? Math.sin(th * 16) * dag : 0) }));
  }

  // ----- Things on the back -----
  function knQuiver(p, { hex = knPot.leather, bolts = 0, hip = 0, team = 1, feathers = knPot.white } = {}) {
    p.on(hip ? knB.hips : knB.chest), p.at(hip ? -20 : 3.5, hip ? 88 : 124, hip ? -10.5 : -17.6, hip ? -0.25 : 0.05, 0, hip ? -0.10 : 0.42, () => {
      const L = bolts ? 26 : 46;
      p.use("leather", hex), p.loft([[-L / 2, 3.8, 3.8], [L * 0.2, 5.0, 5.0], [L / 2, 5.6, 5.6]], { seg: 9, thick: 0.6 }), p.use(team ? "wool" : "leather", team ? 0.9 : knPot.dark, team), p.loft([[L / 2 - 6, 5.9, 5.9], [L / 2 - 1, 6.1, 6.1]], { seg: 9, thick: 0.4 });
      const n = p.far ? 5 : 9;
      for (let i = 0; i < n; i++) { const a = i * 2.4, r = i ? 3.4 : 0, x = Math.cos(a) * r, z = Math.sin(a) * r, h = (bolts ? 8 : 16) + (i * 7 % 5); p.use("wood", knPot.ash), p.tube([[x, L / 2 - 8, z], [x * 1.2, L / 2 + h, z * 1.2]], 0.55, { seg: 3, cap: "" }); p.use("plume", i % 3 ? feathers : 1, i % 3 ? 0 : 1); for (const b of [0, 1, 2]) p.at(x * 1.2, L / 2 + h - 4.4, z * 1.2, 0, b * 2.09, 0, () => p.slab([[0, -4.6], [2.2, -3.0], [2.2, 3.2], [0, 4.6]], 0, 0.35)); }
    });
    hip || knStrap(p, -1, { hex: knPot.dark });
  }
  function knBanner(p, w, h, { picture = 2, realm = 0, tail = 0, wave = 0.16, n = 8, hang = 0 } = {}) {
    // Cloth from the pole at x = 0 out to x = w, top at y = 0
    p.with({ mat: knMat.arms, col: [1, 1, 1], dye: 1, uvs: 1 }, () => p.hang(4, () => p.grid(p.far ? 7 : n * 2, p.far ? 3 : 6, (s, t, o) => {
      const y = -h * (1 - t); o.x = s * w * (1 + 0), o.y = tail && s > 0.5 ? knMix(y, -h / 2 + (y + h / 2) * (1 + 0), 1) + 0 : y, o.z = Math.sin(s * 5.2) * w * 0.035 * s, tail && (o.x -= (1 - Math.abs(t * 2 - 1)) * tail * Math.max(0, (s - 0.6) / 0.4));
      o.flutter = hang ? wave * (1 - t) : wave * s, o.u = (picture + 0.015 + 0.97 * s) / 4, o.v = (realm + 0.985 - 0.97 * t) / 8;
    })));
  }
