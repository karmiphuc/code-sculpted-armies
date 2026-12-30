  // ===== Eras: hands =====
  // One hand of the medieval kit is a fist round a shaft. Here each hand has the shape of its work, and wrist, glove and cuff are one tube that bends together.
  //   "trigger" round the pistol grip, forefinger along the guard   "grip" round an upright front grip   "cup" under a fore-end, the gun aslant across the palm   "loose" half open, for men whose hands are free
  // Built in the space of the fist: x away from the palm (times k), y up the forearm, z towards the thumb. The bar it holds lies aslant (rfSlant, rfCupSlant)
  var rsShape = { trigger: { r: 1.75, slant: 0.08, wrap: 1 }, grip: { r: 1.9, slant: 0.20, wrap: 1 }, cup: { r: 2.75, slant: 0.52, wrap: 0.94 }, loose: { r: 3.7, slant: 0.24, wrap: 0.72 } };
  // A finger is an arc round the bar: it starts at its knuckle on the back of the hand and goes under it. Long bones, thick at the joints
  function rsFinger(p, k, z, len, thick, S, g, near) {
    const R = S.r + thick * 0.96, all = len * S.wrap / R, n = near ? 9 : 4, pts = [], rad = []; for (let i = 0; i <= n; i++) { const t = i / n, a = 0.22 - t * all, joint = Math.exp(-(((t - 0.46) / 0.07) ** 2)) + 0.8 * Math.exp(-(((t - 0.77) / 0.06) ** 2)); pts.push([k * R * Math.cos(a), R * Math.sin(a) , z * (1 - 0.05 * t)]), rad.push(thick * g * (1.06 - 0.20 * t + 0.07 * joint - 0.55 * knSmooth(0.93, 1.02, t))); }
    p.tube(pts, rad, { seg: near ? 7 : 5, up: [0, 0, 1] });
  }
  function rsHand(p, k, shape, mat, g = 1) {
    const S = rsShape[shape], near = !p.far, [x, y, z] = knLimbAt(k, false, 2), d = [0.242 * k, -0.970], hand = k > 0 ? knB.handL : knB.handR; p.use(...mat);
    p.at(x + d[0] * 5.6, y + d[1] * 5.6, z, 0, 0, k * 0.245, () => {
      // Wrist, ball of the thumb and back: [y, middle, half through, half across, how far the thumb's side stands out]
      const rows = [[13.2, 0, 2.35, 2.75, 0], [10.2, 0, 2.25, 2.8, 0], [7.6, 0.05, 2.15, 2.85, 0], [5.6, 0.25, 2.1, 3.05, 0.2], [3.8, 0.75, 2.15, 3.7, 0.7], [2.0, 1.55 + 0.35 * (S.r - 1.8), 1.95, 4.15, 0.5], [0.4, 2.35 + 0.8 * (S.r - 1.8), 1.45, 4.2, 0.1], [-0.7, 2.75 + 0.95 * (S.r - 1.8), 0.95, 4.0, 0]];
      p.on(knArmBone(k)); p.grid(near ? 16 : 7, rows.length - 1, (s, t, o, i, j) => { const r = rows[j], a = -s * knTau * k, q = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e), sn = Math.sin(a), cs = Math.cos(a); o.x = k * r[1] + q(sn, 0.86) * r[2] * g - k * r[4] * Math.max(0, cs) * 0.8, o.y = r[0] - (j > 3 ? S.slant * 0.55 * cs * r[3] * (j - 3) / 4 : 0), o.z = q(cs, 0.86) * (r[3] + r[4] * Math.max(0, cs)) * g; }, { flip: k < 0 });
      p.on(hand).at(0, 0, 0, S.slant, 0, 0, () => {
        const L = [[3.05, 7.6, 0.98], [1.02, 8.7, 1.03], [-1.02, 8.1, 0.99], [-2.95, 6.4, 0.86]];
        L.forEach(([w, len, r], i) => { if (i === 0 && shape === "trigger") return void p.tube([[k * 2.75, 0.3, 3.0], [k * 2.75, -2.0, 3.25], [k * 2.45, -4.2, 3.45], [k * 1.9, -5.9, 3.5], [k * 1.35, -7.2, 3.45]], [1.0, 1.02, 0.94, 0.92, 0.55].map((v) => v * g), { seg: near ? 7 : 5, up: [0, 0, 1], smooth: near ? 2 : 1 }); rsFinger(p, k, w, len, r, S, g, near); });
        // A bar hides the hollow of a fist; an open hand shows its palm
        const T = shape === "cup" ? [[k * 0.4, 3.7, 2.0], [-k * 1.0, 3.9, 4.2], [-k * 2.2, 3.2, 5.6], [-k * 2.9, 2.5, 7.0], [-k * 3.1, 2.1, 7.7]] : shape === "loose" ? [[k * 0.4, 3.9, 2.4], [-k * 1.4, 3.0, 4.2], [-k * 3.0, 1.2, 5.0], [-k * 3.9, -0.8, 5.0], [-k * 4.2, -1.9, 4.8]] : [[k * 0.3, 3.7, 2.2], [-k * 1.5, 2.9, 3.9], [-k * 2.7, 1.0, 4.4], [-k * 3.05, -1.3, 4.0], [-k * 2.9, -2.5, 3.7]];
        p.tube(T, [1.9, 1.62, 1.22, 1.12, 0.62].map((v) => v * g), { seg: near ? 8 : 5, smooth: near ? 2 : 1 });
      });
    });
  }
  // Which shape each hand has: by his trade, and by what stands under the fore-end of his gun
  var rsHandsNow = ["grip", "trigger"], rsHandsOf = (role, gun) => ({ officer: ["loose", "loose"], tanker: ["loose", "loose"], pilot: ["loose", "loose"], flyer: ["loose", "loose"], loader: ["loose", "loose"], mortar: ["loose", "loose"], casualty: ["loose", "loose"], wounded: ["loose", "loose"], drone: ["loose", "loose"], bearer: ["grip", "grip"], sapper: ["loose", "grip"], medic: [gun?.cup ? "cup" : "grip", "trigger"] })[role] || [gun?.cup ? "cup" : "grip", "trigger"];
  // Gloves: a light back, a hard guard over the knuckles, dark palms; the band at the wrist lies close, under the sleeve
  function rsGloves(p) {
    const from = p.P.length / 3, near = !p.far, [sl, sr] = rsHandsNow; rsHand(p, 1, sl, ["suede", rsPot.glove], 1.05), rsHand(p, -1, sr, ["suede", rsPot.glove], 1.05);
    for (const k of xe) {
      const S = rsShape[k > 0 ? sl : sr], [x, y, z] = knLimbAt(k, false, 2), cx = x + 0.242 * k * 5.6, cy = y - 0.970 * 5.6, c = Math.cos(k * 0.245), s = Math.sin(k * 0.245); // the palm: what looks to the bar
      rsPaintIn(p, from, (vx, vy, vz) => { const qx = vx - cx, qy = vy - cy, u = (qx * c + qy * s) * k, v = -qx * s + qy * c; if (Math.abs(qx) > 14 || (vx > 0) !== (k > 0)) return null; const r = Math.hypot(u, v); return v > 4.6 ? null : u < 0.6 && v > 0 && r < 4 || r < S.r + 0.75 ? [0.80, rsPot.palm, 1] : null; });
      if (!near) continue; p.use("knit", rsPot.palm), knLimb(p, k, false, 1.84, 1.955, 0.42, { seg: 12, step: 0.04 });
      p.use("bone", 0x26282a), p.at(cx, cy, z, 0, 0, k * 0.245, () => { p.on(k > 0 ? knB.handL : knB.handR).at(0, 0, 0, S.slant, 0, 0, () => { for (const w of [3.05, 1.02, -1.02, -2.95]) p.ball(k * (S.r + 1.75), 0.55, w, 0.6, 1.0, 0.9, 7, 4); }); });
    }
  }
  function rsPaintIn(p, from, fn) { rsPaint(p, from, (x, y, z) => fn(x, y, z)); }
  // Bare hands and a bare forearm. The rolled sleeve ends above the elbow, the arm under it reaches well up into it: nothing of either is cut at the joint
  var rsRolledEnd = 0.74;
  function rsBareArms(p, face, sleeve = 1, hand = 0) {
    if (hand) rsHand(p, 1, rsHandsNow[0], ["skin", rsSkins[face]]), rsHand(p, -1, rsHandsNow[1], ["skin", rsSkins[face]]); if (!sleeve) return; p.use("skin", rsSkins[face]); const from = p.P.length / 3;
    for (const k of xe) knLimb(p, k, false, rsRolledEnd - 0.10, 1.955, (t) => 0.1 - 0.25 * knSmooth(1.75, 1.95, t), { seg: p.far ? 7 : 12, step: p.far ? 0.3 : 0.11 }); rsPaint(p, from, (x, y, z) => [0.22 * knSmooth(0.2, 0.9, Math.sin(y * 0.5 + z * 0.7)) + 0.12, 0x6b5136, y < 93 ? 0.9 : 1]);
  }
