  // ===== Shots leave the weapon =====
  // The rules shoot from the middle of a man, 0.62 tiles above the ground: his belt. The picture must not. The first time a shot is seen its way is laid down
  // once: from the muzzle, the groove, the bow hand, the throwing hand or the arm of the engine, as they stand in this very picture, first along the weapon,
  // then on one even curve to the place where the rules let it end. The rules keep their own start, path and time.
  // Way: x y z the start, bx by bz the bend. A point of it is start + (end - start) t + bend t (1 - t).
  var mzWays = new WeakMap(), mzO = new Float64Array(6) /* place and direction of a weapon */, mzAtP = new Float64Array(3), mzFlat = false /* a crossbow shoots flatter than a bow */, mzSort = { big: false, stone: false, volley: false, flight: "" };
  // How high a shot of this sort rises over the straight line when it flies L tiles
  function mzRise(s, L) {
    const k = Ie(L / 6, 0.09, 1.42);
    return s.big ? s.flight === "bolt" ? 0.10 * k : s.volley ? 0.16 * k : 2.4 * Ie(L / 6, 0.35, 1.1) : s.stone ? 0.30 * k : s.volley ? 0.05 * k : s.flight === "sling" ? 0.60 * k : s.flight === "dart" ? 0.45 * k : (mzFlat ? 0.36 : 0.70) * k;
  }
  // Before he is posed a shooter hears where his mark is: how far up or down (aimUp) and how far aside (aimOff) his weapon has to point so that the shot starts along it
  function mzAim(view, actor, g, I) {
    const k = te[g.kind], s = g.swing;
    if (!s || s.spent || !(k.range > 2) || k.role === "Siege" || actor.userData.stoneCrew) return;
    const d = l0.get(actor), r = view.game, t = s.to ? r.get(s.to) : g.barrage;
    if (!d?.kn || !t || !d.B) return;
    const p = actor.position, vx = t.vx || 0, vz = t.vz || 0, c = Math.hypot(vx, vz), left = Math.max(0, s.at + s.delay - view.time) / Wt;
    let x = t.x + (vx - (g.vx || 0)) * left - p.x, z = t.z + (vz - (g.vz || 0)) * left - p.z, L = Math.max(0.3, Math.hypot(x, z)), y = 0.69;
    if (t.type === "building") y = Math.min(1.75, t.size * 0.69), L = Math.max(0.3, L * (1 - Math.min(0.82, (t.size * 0.5 + 0.04) / Math.max(0.01, Math.abs(x), Math.abs(z)))));
    else {
      // He leads a man who runs as far as the rules do (Zu)
      const lead = (r.teams[g.team].tech.includes("ballistics") ? 1 : 0.22 + 0.24 * Ie((0.29 - c) / 0.1, 0, 1)) * Math.min(1, 0.47 / (c || 1)) * Math.max(2, Math.ceil(L / (k.volley ? 31 : 15.5) / Wt));
      x += vx * lead, z += vz * lead, L = Math.max(0.3, Math.hypot(x, z));
      const m = te[t.kind]; m?.mounted && (y = m.large ? 1.19 : 0.86), t.climb && (y = dc(mxDeck(r.get(t.climb.fort)), t.climb.rise) + 0.44);
    }
    mzFlat = !!d.xbow, mzSort.volley = !!k.volley, mzSort.flight = d.style === "throw" ? "dart" : d.style === "sling" || d.style === "falcon" ? "sling" : "";
    // From his shoulder first, then from where the weapon ends when it points there
    const size = d.cm * d.big, high = p.y + (124 * d.B[29] - d.B[30] + d.B[31] + 26) * size /* a span over the joint of his chest */, far = size * (d.gun ? 125 : d.xbow ? 88 : d.bow ? 70 : 60), a = Math.atan2(y - high + 4 * mzRise(mzSort, L), L), M = Math.max(0.3, L - far * Math.cos(a));
    I.aimUp = Ie(Math.atan2(y - high - far * Math.sin(a) + 4 * mzRise(mzSort, M), M), -0.85, 0.85);
    const o = Math.atan2(x, z) - actor.rotation.y - I.aimYaw;
    I.aimOff = Ie(Math.atan2(Math.sin(o), Math.cos(o)), -0.25, 0.25);
  }
  // Where the weapon of this shooter ends in this picture, and where it points: 2 both, 1 the place only (a hand, a sling, the arm of an engine), 0 he is not drawn
  function mzMuzzle(view, s, o) {
    const actor = view.models.get(s.from), d = actor?.visible ? l0.get(actor) : null;
    mzFlat = d ? !!d.xbow : false;
    if (!d) return actor?.visible ? mzRoof(view.game.get(s.from), actor, s, o) : 0;
    if (d.engine) return mzEngine(d, o);
    if (!d.kn || d.fall || Math.abs(d.last - view.time - s.from * 1.6) > 0.06) return 0;
    const B = d.B, h = d.cm * d.big, w = h * d.wide, p = actor.position, c = Math.cos(actor.rotation.y), q = Math.sin(actor.rotation.y);
    let i = 21, x = 0, y = 0, z = 0, a = 1, known = 2;
    if (d.guard) y = 15, z = 12, known = 1;
    else if (d.gun) y = d.c.prop === "dragoon" ? 55 : d.c.faction === "japan" ? 89 : 83, z = 2.4;
    else if (d.xbow) y = 44, z = 1.6;
    else if (d.bow) i = 22, y = knArrowRest, a = 2;
    else if (d.hawk) i = 22, y = 10, z = 2, known = 1;
    else if (d.style === "sling") y = -42, known = 1;
    else i = 10, x = knJoint[10][0] - 1.4, y = knJoint[10][1] - 5.4, z = knJoint[10][2];
    let k = i * 12, X = (B[k] * x + B[k + 1] * y + B[k + 2] * z + B[k + 3]) * w, Z = (B[k + 8] * x + B[k + 9] * y + B[k + 10] * z + B[k + 11]) * w;
    o[0] = p.x + X * c + Z * q, o[1] = p.y + (B[k + 4] * x + B[k + 5] * y + B[k + 6] * z + B[k + 7]) * h, o[2] = p.z + Z * c - X * q;
    if (i === 10) k = 252; // (the hand holds the dart, the dart points)
    X = B[k + a] * w, Z = B[k + 8 + a] * w, o[3] = X * c + Z * q, o[4] = B[k + 4 + a] * h, o[5] = Z * c - X * q;
    return known;
  }
  // [part, its own point, how far it points up; nothing: the arm throws]
  var mzEngines = { ballista: ["engine", 0, 3.6, 53, 0], scorpion: ["engine", 0, 3.6, 42.6, 0], bombard: ["engine", 0, 10.7, 42, 0.25], organCart: ["engine", 0, 6.4, 37.5, 0.17], mangonel: ["engine", 0, 8.6, -34], onager: ["engine", 0, 11, -60], trebuchet: ["basket", 0, -10.4, 0] };
  function mzEngine(d, o) {
    const t = mzEngines[d.c.kind], m = t && d[t[0]]; if (!m) return 0;
    m.updateWorldMatrix(true, false);
    const e = m.matrixWorld.elements, x = t[1], y = t[2], z = t[3];
    for (let i = 0; i < 3; i++) o[i] = e[i] * x + e[4 + i] * y + e[8 + i] * z + e[12 + i];
    if (t[4] == null) return 1;
    for (let i = 0, c = Math.cos(t[4]), s = Math.sin(t[4]); i < 3; i++) o[3 + i] = e[4 + i] * s + e[8 + i] * c;
    return 2;
  }
  // The engines that turn on towers and citadels; without one the arrows come over the breastwork on the side of the enemy
  var mzCrowns = { bombard: [1.506, 0.564, 0.10], arrows: [1.50, 0.69, 0.09], ballista: [1.87, 1.23, 0.07], catapult: [2.40, -0.62] };
  function mzRoof(b, actor, s, o) {
    if (b?.type !== "building") return 0;
    const m = actor.children[1], t = m?.name === "crown" && (s.big || b.upgrade === "arrows") ? mzCrowns[b.upgrade] : null;
    if (t) {
      const a = actor.rotation.y, c = Math.cos(a), q = Math.sin(a), yaw = a + m.rotation.y, C = Math.cos(yaw), S = Math.sin(yaw), x = b.upgrade === "arrows" ? (s.id % 3 - 1) * 0.165 : 0, p = m.position, u = t[2] || 0;
      o[0] = actor.position.x + p.x * c + p.z * q + x * C + t[1] * S, o[1] = actor.position.y + p.y + t[0], o[2] = actor.position.z + p.z * c - p.x * q + t[1] * C - x * S;
      o[3] = S * Math.cos(u), o[4] = Math.sin(u), o[5] = C * Math.cos(u);
      return t[2] == null ? 1 : 2;
    }
    const x = s.tx - b.x, z = s.tz - b.z, L = Math.hypot(x, z) || 1, deck = mxDeck(b), far = b.size * (Math.abs(s.x - b.x) > 0.01 ? 0.10 : 0.42);
    o[0] = s.x + x / L * far, o[1] = s.high + (deck ? 0.75 : 0), o[2] = s.z + z / L * far;
    return 1;
  }
  // A shooter outside the picture has no pose: how far before him and how high the weapon ends, in tiles
  var mzTable = { bow: [0.49, 1.07], gun: [0.86, 1.03], xbow: [0.60, 1.04], hand: [0.60, 1.06], sling: [0.30, 1.40], hawk: [1.30, 1.45], seat: [0.41, 1.33], shot: [0.60, 1.37], tower: [0.38, 2.62], arm: [0.10, 1.05], beam: [0, 3.0], trough: [0.90, 0.58], barrel: [0.70, 0.72] };
  var mzHolds = { crossbow: "xbow", arbalest: "xbow", repeater: "xbow", pavise: "xbow", handgunner: "gun", skirmisher: "hand", javelineer: "hand", slinger: "sling", falconer: "hawk", horsebow: "seat", windbow: "seat", outrider: "seat", dragoon: "shot", conquistador: "shot", towerElephant: "tower", mangonel: "arm", onager: "arm", trebuchet: "beam", ballista: "trough", scorpion: "trough", bombard: "barrel", organCart: "barrel" };
  function mzGuess(view, s, o) {
    const g = view.game.get(s.from), k = te[g?.kind], x = s.tx - s.x, z = s.tz - s.z, L = Math.hypot(x, z) || 1;
    if (g?.type === "building") return o[0] = s.x + x / L * g.size * 0.42, o[1] = s.high + 0.5, o[2] = s.z + z / L * g.size * 0.42, 1;
    mzFlat = mzHolds[g?.kind] === "xbow";
    const t = mzTable[s.stone ? "hand" : mzHolds[g?.kind] || "bow"], base = g?.kind === "trebuchet" ? 0 : s.high - 0.62 - (k?.mounted ? k.large ? 0.93 : 0.48 : 0);
    return o[0] = s.x + x / L * t[0], o[1] = Math.max(0, base) + t[1], o[2] = s.z + z / L * t[0], 1;
  }
  // The way of a shot, laid down when it is first seen. e: the shot of the rules, s: the same with the end that is drawn (Hu), t: how much of its way is behind it
  function mzWay(view, e, s, t) {
    let w = mzWays.get(e); if (w) return w;
    const o = mzO, known = mzMuzzle(view, s, o) || mzGuess(view, s, o), dx = s.tx - o[0], dy = s.ty - o[1], dz = s.tz - o[2], L = Math.max(0.2, Math.hypot(dx, dz)), X = dx / L, Z = dz / L;
    mzWays.set(e, w = { x: o[0], y: o[1], z: o[2], bx: 0, by: 4 * mzRise(s, L), bz: 0 });
    if (known === 2) {
      // First along the weapon, as long as that is not far from the way to the mark: a man who is jostled while he shoots does not shoot round a corner
      s.big && (w.by = 0.1 * L); // (the barrel or the trough decides how high it rises)
      const f = o[3] * X + o[5] * Z, n = (dy + w.by) / L, free = s.big ? 0.4 : 0.21;
      if (f > 0.2 * Math.hypot(o[3], o[4], o[5])) {
        const a = Ie((o[3] * Z - o[5] * X) / f, -0.21, 0.21) * L;
        w.by = Math.max(0.02 * L, Ie(o[4] / f, n - free, n + free) * L - dy), w.bx = a * Z, w.bz = -a * X;
      }
    }
    if (known === 1) o[3] = dx, o[4] = dy + w.by, o[5] = dz;
    if ((s.volley || s.big) && t * s.duration < 0.14) {
      const f = view.game.get(s.from), gun = f?.kind === "bombard" || f?.type === "building" && f.upgrade === "bombard"; // (they throw a stone, but powder drives it)
      (s.volley || gun) && mzFire(view, w, o[3], o[4], o[5], s.big ? f?.kind === "organCart" ? 1.6 : 2.6 : 1);
    }
    return w;
  }
  function mzAt(w, s, t) { const k = t * (1 - t), o = mzAtP; o[0] = w.x + (s.tx - w.x) * t + w.bx * k, o[1] = w.y + (s.ty - w.y) * t + w.by * k, o[2] = w.z + (s.tz - w.z) * t + w.bz * k; return o; }
  // Powder: a flash before the muzzle, a tongue of fire and the smoke that is blown out along the barrel. k: 1 a hand gun
  function mzFire(view, w, x, y, z, k) {
    const air = view.ln?.air, r = view.game; if (!air || !gi(w.x, w.z, r.height) || !r.visible[Le(w.x, w.z)]) return;
    const l = Math.hypot(x, y, z) || 1, close = view.heightPx > 26 || k > 1; x /= l, y /= l, z /= l;
    air.puff(6, w.x + x * 0.05 * k, w.y + y * 0.05 * k, w.z + z * 0.05 * k, 0, 0, 0, 0.09 + 0.02 * k, 0.20 * k, 0.44 * k, 0xffffff, 0.95);
    for (let i = 0; i < (close ? 3 : 1); i++) { const a = (0.05 + 0.11 * i) * k; air.puff(3, w.x + x * a, w.y + y * a, w.z + z * a, x * 1.6 * k, y * 1.6 * k, z * 1.6 * k, 0.11 + 0.02 * k, (0.17 - 0.035 * i) * k, 0.05 * k, 0xffffff, 1); }
    for (let i = 0, n = close ? k > 1 ? 7 : 4 : 2; i < n; i++) {
      const a = (0.02 + 0.30 * i / n) * k, v = (0.10 + 0.75 * i / n) * k * 0.6, j = 0.10 * k;
      air.puff(0, w.x + x * a, w.y + y * a, w.z + z * a, x * v + (Math.random() - 0.5) * j, y * v + 0.10 + 0.08 * Math.random(), z * v + (Math.random() - 0.5) * j, (1.0 + 0.9 * Math.random()) * (0.7 + 0.3 * k), 0.13 * k, (0.44 + 0.22 * Math.random()) * k, 0xdad6ce, 0.56, 0.02 * i);
    }
  }
