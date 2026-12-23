  // ===== Battle rules: morale, rout and rally, friends who come to help, cavalry that charges twice, spears that set in time =====
  // u.morale  0..100, undefined = 100. u.rout  time until which a broken soldier runs, negative while his company re-forms.
  // g.war.morale = { r: {unitId: run}, s: {unitId: shaken until}, dry: {teamId: seconds without food} }. Everything else lives in g.mo and is rebuilt.
  // One set of rules for every side. What soldiers react to is limited to what their own side sees.
  var moT = {
    wound: 24, fall: 8, kill: 3, flee: 5, charge: 15, chargeNear: 5, rear: 7, rearNear: 2.5, repel: 14, stone: 7, star: 28, caught: 14,
    press: 4, pressFrom: 0.9, pressMax: 7, loss: 80, lossFrom: 0.15, lossMin: 5, lossRatio: 0.6,
    line: 28, spread: 16, rally: 55, back: 60, rest: 8, shoot: 6,
    // Home ground: what walls weigh in the balance of strength, and how far their reach goes.
    hall: 16, keep: 13, tower: 8, ground: 15, homeSafe: 10, lastMen: 6,
    // Of a hundred men who break under enemy walls, so many never come back.
    scatter: 80,
    // Men who broke away from home lose heart more easily for a minute.
    shaken: 60, shakenCap: 62,
   
    help: 9.5, helpIdle: 9.5, leash: 10, ride: 5, rideRest: 7,
  };
  var moKinds = Object.create(null);
  function moKind(kind) {
    return moKinds[kind] ??= (() => {
      const d = te[kind], fight = !!d && d.damage > 0 && d.role !== "Worker" && d.role !== "Siege" && kind !== "guildCart";
      return {
        fight, lead: !!d && !!(d.aura || d.heal), worth: fight ? vCost(kind) / 100 : 0, horse: !!d && ou(kind),
        soft: !!d && (d.range > 2 || !!d.heal || d.role === "Siege") && !d.large,
        // Later ages and heavier armour make steadier men.
        nerve: d ? Ie(1.24 - 0.07 * d.age - 0.028 * d.armor, 0.7, 1.2) : 1,
      };
    })();
  }
  function moOf(g) {
    const w = Math.ceil(roadW / 4), h = Math.ceil(g.height / 4), n = g.teams.reduce((a, t) => Math.max(a, t.alliance + 1), 1);
    if (g.mo?.w !== w || g.mo.h !== h || g.mo.own.length !== n) g.mo = {
      w, h, own: Array.from({ length: n }, () => new Float32Array(w * h)), lost: Array.from({ length: n }, () => new Float32Array(w * h)), all: new Float32Array(w * h), heart: Array.from({ length: n }, () => []), safe: [], riders: [],
      act: new Map(), home: new Map(), rest: new Map(), calls: new Map(), refuge: new Map(), at: -1, slots: new Map(), booked: new Map(), told: [{ from: -9, n: 0, next: 0 }, { from: -9, n: 0, next: 0 }],
    };
    return g.mo;
  }

  // ----- Who stands where: strength per alliance on a coarse grid, rebuilt twice a second -----
  function moCount(g) {
    const m = moOf(g);
    m.at = g.ticks, m.all.fill(0), m.riders.length = 0;
    for (const p of m.own) p.fill(0);
    // The fallen are remembered for about half a minute.
    for (const p of m.lost) for (let i = 0; i < p.length; i++) p[i] && (p[i] = p[i] < 0.02 ? 0 : p[i] * 0.985);
    for (const l of m.heart) l.length = 0;
    for (const u of g.units) {
      const t = g.teams[u.team], k = moKind(u.kind);
      if (!t || u.hp <= 0 || u.post) continue;
      const side = t.alliance;
      side >= 0 && (te[u.kind].aura || u.star) && m.heart[side].push(u);
      if (!k.fight) continue;
      const c = Math.min(m.w - 1, Math.max(0, u.x >> 2)) + Math.min(m.h - 1, Math.max(0, u.z >> 2)) * m.w;
      // A running man frightens nobody and protects nobody.
      const v = k.worth * (0.35 + 0.65 * u.hp / u.max) * (u.rout > 0 ? 0.12 : 1);
      m.all[c] += v;
      // The neutral folk of the frontier are a threat to others, but have no realm to lose heart for.
      if (side >= 0) m.own[side][c] += v, k.horse && !u.rout && m.riders.push(u);
    }
    if (g.ticks % 50 === 0 || !m.safe.length) {
      m.safe = g.teams.map(() => []);
      for (const b of g.buildings) if (b.hp > 0 && b.done && g.teams[b.team] && (b.kind === "hall" || b.kind === "keep" || b.kind === "tower")) m.safe[g.teams[b.team].alliance]?.push(b);
    }
    // Walls give heart to those they shelter and weigh on those who stand before them.
    for (let side = 0; side < m.own.length; side++) {
      for (const b of m.safe[side] || []) {
        if (b.hp <= 0) continue;
        const cell = Math.min(m.w - 1, b.x >> 2) + Math.min(m.h - 1, b.z >> 2) * m.w;
        const weight = moT[b.kind] * b.hp / b.max;
        m.own[side][cell] += weight;
        m.all[cell] += weight;
      }
    }
    return m;
  }
  // Strength within about seven tiles of a point, fading at the edge.
  function moNear(m, grid, x, z) {
    const gx = x / 4 - 0.5, gz = z / 4 - 0.5, i0 = Math.max(0, Math.floor(gx) - 1), j0 = Math.max(0, Math.floor(gz) - 1), i1 = Math.min(m.w - 1, Math.floor(gx) + 2), j1 = Math.min(m.h - 1, Math.floor(gz) + 2);
    let s = 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const v = grid[i + j * m.w];
      v && (s += v * Ie(2.25 - Math.sqrt((i - gx) * (i - gx) + (j - gz) * (j - gz)), 0, 1));
    }
    return s;
  }
  function moHeart(m, side, u) {
    for (const h of m.heart[side]) if (h !== u && h.hp > 0 && $(h, u) <= (h.star || h.kind === "marshal" ? 49 : 25)) return true;
    return false;
  }
  function moShelter(m, side, u, r = 11) {
    for (const b of m.safe[side] || []) if (b.hp > 0 && $(b, u) < (r + b.size / 2) ** 2) return b;
    return null;
  }
  // How much of a shock a soldier takes. Lower is steadier.
  function moNerve(g, u) {
    const t = g.teams[u.team], m = g.mo;
    return moKind(u.kind).nerve * (1 - 0.13 * (u.vrk || 0)) * (jo(t, u.kind) ? 0.86 : 1) * (u.steady >= 8 || u.order === "hold" ? 0.72 : 1) * (u.star ? 0.35 : m && moHeart(m, t.alliance, u) ? 0.78 : 1);
  }
  function moDrop(g, u, amount) {
    if (!(g.teams[u.team]?.alliance >= 0)) return;
    u.morale = Math.max(0, Math.round(10 * ((u.morale ?? 100) - (amount > 0 ? amount * moNerve(g, u) : amount))) / 10);
    u.morale >= 100 && (u.morale = undefined);
  }
  // Shared: shake the soldiers of one alliance (or of everyone, side = -1) around a point. A negative amount heartens them.
  function moShock(g, x, z, radius, amount, side = -1) {
    let n = 0;
    g.nearby({ x, z }, radius, (u) => {
      const t = g.teams[u.team];
      if (!t || !moKind(u.kind).fight || side >= 0 && t.alliance !== side) return;
      moDrop(g, u, amount * (1 - 0.6 * Math.sqrt((u.x - x) ** 2 + (u.z - z) ** 2) / radius)), n++;
    });
    return n;
  }
  // Shared: 0..1, how firm a group stands. Without units: the whole army of the team.
  function moSpirit(g, team, units = g.armies[team]) {
    let s = 0, n = 0;
    for (const u of units || []) {
      const k = moKind(u.kind);
      k.fight && u.hp > 0 && (n += k.worth, s += k.worth * (u.rout > 0 ? 0 : (u.morale ?? 100) / 100));
    }
    return n ? s / n : 1;
  }
  var moLine = (u) => moT.line + u.id * 7919 % moT.spread;

  // ----- Twice a second per soldier -----
  function moFeel(g, m, u) {
    const k = moKind(u.kind), t = g.teams[u.team];
    if (!k.fight || !(t?.alliance >= 0)) return;
    if (u.post || u.climb) {
      u.morale !== undefined && moDrop(g, u, -6), u.rout && moClear(g, u);
      return;
    }
    const fresh = g.time - u.hit < 5, has = u.morale ?? 100, dry = g.war.morale.dry[u.team] || 0, cap = 100 - Math.min(35, dry * 0.5) - Math.min(40, (u.hungry || 0) * 0.3) - (g.war.morale.s[u.id] > g.time ? 100 - moT.shakenCap : 0);
    if (has >= cap && has >= 100 && !fresh && !u.focus && !u.rout) return;
    const side = t.alliance, own = moNear(m, m.own[side], u.x, u.z), foe = Math.max(0, moNear(m, m.all, u.x, u.z) - own), ratio = foe / (own + 0.3), heart = moHeart(m, side, u);
    if (u.rout > 0) return moRunning(g, m, u, foe, heart);
    let d;
    if (foe > 0.25 && (fresh || u.focus)) {
      // Outnumbered, and worse when half the company already lies on the ground.
      const lost = moNear(m, m.lost[side], u.x, u.z), gone = lost > moT.lossMin ? Math.max(0, lost / (lost + own) - moT.lossFrom) * moT.loss * Ie((ratio - moT.lossRatio) * 2.2, 0, 1.6) : 0;
      const press = (Ie((ratio - moT.pressFrom) * moT.press, 0, moT.pressMax) + gone) * (fresh ? 1 : 0.5) * (u.order === "move" ? 0.4 : 1);
      d = (ratio < 0.7 ? 1.8 : ratio < 1.05 ? 0.7 : 0) + (heart ? 1.3 : 0) + 0.3 * (u.vrk || 0) + (u.steady >= 8 ? 0.6 : 0) + (moShelter(m, side, u) ? 1.2 : 0) - press * moNerve(g, u);
    } else d = foe > 0.25 ? 1.5 : fresh ? 3 : 6 + (heart ? 3 : 0) + (moShelter(m, side, u) ? 3 : 0);
    const now = Math.max(0, Math.min(Math.max(cap, has - 1), has + d * 0.5));
    u.morale = now >= 100 ? undefined : Math.round(now * 10) / 10;
    if (u.rout < 0) {
      // Re-forming ends at once when the enemy is here again.
      foe > 0.4 && fresh ? moClear(g, u) : g.time >= -u.rout && moResume(g, m, u);
      return;
    }
    if (now < moLine(u) && fresh && foe > 0.25 && moMayBreak(g, m, u, k, side)) moBreak(g, m, u, side);
  }
  function moMayBreak(g, m, u, k, side) {
    if (k.lead || u.star || g.trial || u.order === "post" || sbHost(g, u) || u.gallery || m.rest.get(u.id) > g.time) return false;
    // The last men before their own Hall have nowhere to go. While others still hold it, a broken man may fall back to its walls.
    for (const b of m.safe[side]) {
      if (b.kind !== "hall" || b.hp <= 0) continue;
      const far = Math.sqrt($(b, u));
      if (far < moT.homeSafe) return false;
      if (far < 24 && moNear(m, m.own[side], b.x, b.z) - moT.hall * b.hp / b.max < moT.lastMen) return false;
    }
    return true;
  }
  // Clear what a soldier was doing this instant, but keep his order: he returns to it.
  function moLoose(g, u) {
    u.focus = 0, u.route = u.detour = u.evade = u.approach = null, u.again = u.stuck = u.delay = u.jam = u.breach = u.momentum = u.steady = 0;
    u.swing && !u.swing.spent && (u.swing = null), u.rxRelief && rlClear(g, u), u.soTurn && (u.soTurn = undefined), u.rxStep && (u.rxStep = undefined), u.rxUntil && (u.rxUntil = undefined, u.rxRider = undefined);
  }
  function moBreak(g, m, u, side) {
    const goal = moRefuge(g, m, u, side);
    if (!goal) return false;
    moLoose(g, u);
    g.war.morale.r[u.id] = { x: goal.x, z: goal.z, fx: Math.round(u.x * 10) / 10, fz: Math.round(u.z * 10) / 10, at: g.time, foe: Math.round(10 * Math.max(0, moNear(m, m.all, u.x, u.z) - moNear(m, m.own[side], u.x, u.z))) / 10, deep: moDeep(g, m, u, side) ? 1 : 0, pace: u.pace || 0, was: u.order + u.band };
    u.pace = 0, u.rout = g.time + 14, m.act.delete(u.id);
    const totals = g.teams[u.team].totals;
    totals.routed = (totals.routed || 0) + 1;
    // Men who see their neighbours run think twice.
    g.nearby(u, 4.5, (v) => g.friendly(v.team, u.team) && moKind(v.kind).fight && !v.rout && moDrop(g, v, moT.flee));
    g.event("rout", u, "", u.team);
    moTell(g, m, u, side);
    return true;
  }
  // One line of news when a company breaks, not one per man.
  function moTell(g, m, u, side) {
    const ours = u.team === 0, foe = g.hostile(0, u.team) && gwSees(g, g.me.alliance, u);
    if (!ours && !foe) return;
    const w = m.told[ours ? 0 : 1];
    g.time - w.from > 6 && (w.from = g.time, w.n = 0);
    if (++w.n < (ours ? 5 : 7) || g.time < w.next) return;
    w.next = g.time + 60, gwSay(g, ours ? "Our men are running. Give them time to rally." : "The enemy line is breaking.", { icon: "Flag", x: u.x, z: u.z, alert: ours });
  }
  function moRefuge(g, m, u, side) {
    // Neighbours run together, so they share the search and the place.
    const key = side + "/" + (u.x >> 3) + "/" + (u.z >> 3) + "/" + u.team, old = m.refuge.get(key);
    let p = old?.at > g.ticks - 25 ? old : null;
    if (!p) {
      let ax = 0, az = 0, n = 0;
      const own = m.own[side], ci = u.x >> 2, cj = u.z >> 2;
      for (let j = Math.max(0, cj - 3); j <= Math.min(m.h - 1, cj + 3); j++) for (let i = Math.max(0, ci - 3); i <= Math.min(m.w - 1, ci + 3); i++) {
        const v = m.all[i + j * m.w] - own[i + j * m.w];
        v > 0.05 && (ax += v * (i * 4 + 2), az += v * (j * 4 + 2), n += v);
      }
      if (!n) return null;
      ax = u.x - ax / n, az = u.z - az / n;
      const L = Math.hypot(ax, az) || 1, home = g.teams[u.team].home, hl = Math.hypot(home.x - u.x, home.z - u.z) || 1;
      ax /= L, az /= L;
      let best = 1 / 0, q = null;
      for (const b of m.safe[side]) {
        const d = Math.sqrt($(b, u)), dot = ((b.x - u.x) * ax + (b.z - u.z) * az) / (d || 1);
        if (d > 48 || d < 5 || dot < -0.1) continue;
        const foes = moNear(m, m.all, b.x, b.z) - moNear(m, own, b.x, b.z), score = d * (1.3 - 0.6 * dot);
        foes < 1.2 && score < best && (best = score, q = { x: b.x - (b.x - u.x) / d * (b.size / 2 + 2.6), z: b.z - (b.z - u.z) / d * (b.size / 2 + 2.6) });
      }
      // No fort near: away from the enemy, bending towards home.
      const bx = ax + 0.8 * (home.x - u.x) / hl, bz = az + 0.8 * (home.z - u.z) / hl, bl = Math.hypot(bx, bz) || 1;
      const land = g.nav.region(u, u.team), spot = (x, z) => g.nav.open({ x: Ie(x, 2, roadW - 2), z: Ie(z, 2, g.height - 2) }, u.team, 7, (c) => g.nav.region(c, u.team) === land && g.nav.fits(c.x, c.z, u.team, 0.44));
      p = q && spot(q.x, q.z);
      for (const turn of [0, 0.7, -0.7, 1.4, -1.4]) {
        if (p) break;
        const c = Math.cos(turn), s = Math.sin(turn);
        p = spot(u.x + 17 * (bx * c - bz * s) / bl, u.z + 17 * (bz * c + bx * s) / bl), p && $(p, u) < 64 && (p = null);
      }
      if (!p) return null;
      p = { x: p.x, z: p.z, at: g.ticks }, m.refuge.set(key, p);
    }
    const q = { x: p.x + (u.id % 5 - 2) * 0.85, z: p.z + (Math.floor(u.id / 5) % 5 - 2) * 0.85 };
    return g.nav.pass(q.x, q.z, u.team) && g.nav.fits(q.x, q.z, u.team, Nt(u.kind)) ? q : { x: p.x, z: p.z };
  }
  function moRunning(g, m, u, foe, heart) {
    const run = g.war.morale.r[u.id];
    if (!run) return moClear(g, u);
    const has = u.morale ?? 100, safe = foe < 0.3 || g.time - u.hit > 4 && foe < 1, side = g.teams[u.team].alliance;
    u.morale = Math.min(100, Math.round(10 * (has + (moShelter(m, side, u, 20) ? (safe ? 11 : 3) : safe ? 4.5 + (heart ? 3 : 0) : 0.4))) / 10);
    const ran = g.time - run.at;
    foe > (run.foe || 0) && (run.foe = Math.round(foe * 10) / 10);
    if (safe && ran > 3.5 && u.morale >= moT.rally || ran > 45) return moRally(g, m, u, run);
    if (g.time + 1 > u.rout) {
      u.rout = g.time + 8;
      const p = !safe && moRefuge(g, m, u, side);
      p && (run.x = p.x, run.z = p.z, run.there = 0);
    }
    // Foot soldiers let a running man go. Riders chase a little longer.
    let near = null, gap = 3;
    const deep = g.teams.some((t) => t.alliance !== side && moShelter(m, t.alliance, u, moT.ground));
    g.nearby(u, 9, (v) => {
      if (!g.hostile(v.team, u.team)) return;
      const d = $(u, v), c = te[v.kind];
      c.range < 2 && c.damage && d < gap && (gap = d, near = v);
      if (v.focus !== u.id || c.range > 2 || v.manual && v.order === "attack" && v.target === u.id) return;
      (c.mounted ? d > 36 || (u.x - run.fx) ** 2 + (u.z - run.fz) ** 2 > 14 ** 2 : d > (deep ? 25 : (Dn(v, u, c.range) + 0.25) ** 2)) && (v.focus = 0, v.route = v.detour = null);
    });
    // Cornered men turn and fight for a moment.
    near && Math.hypot(u.vx || 0, u.vz || 0) < 0.05 && (u.delay >= 3 || u.stuck) && (run.turn = Math.round(10 * (g.time + 2)) / 10, u.focus = near.id);
  }
  // Called for every running soldier on every tick.
  function moFlee(g, u) {
    const run = g.war.morale.r[u.id];
    if (!run || u.post || u.climb) return moClear(g, u), false;
    if (u.rout < 0) {
      if (u.focus) return false;
      u.angle = Math.atan2(run.fx - u.x, run.fz - u.z);
      return true;
    }
    if (run.turn > g.time) return false;
    u.focus = 0, u.swing && (u.swing = null);
    if (!run.there && g.move(u, run, 0.5)) run.there = 1;
    if (u.stuck >= 2) {
      const p = moRefuge(g, moOf(g), u, g.teams[u.team].alliance);
      u.stuck = 0, p ? (run.x = p.x, run.z = p.z) : run.there = 1;
    }
    return true;
  }
  function moClear(g, u) {
    const run = g.war.morale.r[u.id];
    if (run) {
      run.pace && !u.pace && u.order + u.band === run.was && (u.pace = run.pace);
      delete g.war.morale.r[u.id];
    }
    u.rout = undefined, u.route = u.detour = null, u.stuck = u.again = u.delay = 0;
  }
  // Broken under the enemy's walls, with no friendly walls near.
  function moDeep(g, m, u, side) {
    return !moShelter(m, side, u, 24) && g.teams.some((t) => t.alliance !== side && moShelter(m, t.alliance, u, 24));
  }
  function moScatter(g, u) {
    const totals = g.teams[u.team].totals;
    totals.scattered = (totals.scattered || 0) + 1;
    g.event("scatter", u, "", u.team);
    if (u.team === 0) {
      const m = moOf(g);
      m.gone = { n: (m.gone?.n || 0) + 1, at: g.time, x: u.x, z: u.z };
    }
    delete g.war.morale.r[u.id];
    u.hp = 0, g.objects.delete(u.id), g.dirty = true;
  }
  function moRally(g, m, u, run) {
    if (run.deep && (u.id * 37 + Math.round(run.at * 10)) % 100 < moT.scatter) return moScatter(g, u);
    u.morale = Math.max(u.morale ?? 100, moT.back), u.route = u.detour = null, u.stuck = u.again = u.delay = 0;
    // Broken far from home, he is easier to break again for a while.
    if (!moShelter(m, g.teams[u.team].alliance, u, 20)) g.war.morale.s[u.id] = Math.round(g.time + moT.shaken);
    // A negative time marks a company that re-forms before it goes back.
    u.rout = -(g.time + 4 + u.id % 3), run.there = 1, m.rest.set(u.id, g.time + moT.rest);
    const totals = g.teams[u.team].totals;
    totals.rallied = (totals.rallied || 0) + 1;
    g.nearby(u, 5, (v) => g.friendly(v.team, u.team) && moKind(v.kind).fight && moDrop(g, v, -3));
    g.event("rally", u, "", u.team);
  }
  // Back to the old order. Soldiers under a commander stay out of a fight that their side knows is lost: he decides again.
  function moResume(g, m, u) {
    const run = g.war.morale.r[u.id], t = g.teams[u.team];
    moClear(g, u);
    if (!run || u.manual || !["march", "attack", "guard", "move"].includes(u.order)) return;
    let foe = 0;
    // What he ran from, or what his side has seen since.
    for (const h of gwIntel(g, t.alliance).h) ((h.x - run.fx) ** 2 + (h.z - run.fz) ** 2 < 15 ** 2 || (h.x - u.x) ** 2 + (h.z - u.z) ** 2 < 12 ** 2) && (foe += h.value / 100);
    const own = moNear(m, m.own[t.alliance], u.x, u.z) + ((u.x - run.fx) ** 2 + (u.z - run.fz) ** 2 > 81 ? moNear(m, m.own[t.alliance], run.fx, run.fz) : 0);
    foe = Math.max(foe, run.foe || 0);
    // An attack that broke under enemy walls is over for the men who ran: they do not drift back in twos and threes.
    if (!run.deep && foe <= own * 1.05) return;
    // The field is lost: back to the nearest own walls, where the commander picks him up again.
    let best = 1 / 0, b = null;
    for (const s of m.safe[t.alliance]) if (s.team === u.team && s.hp > 0 && $(s, u) < best) best = $(s, u), b = s;
    const d = Math.sqrt(best) || 1, p = b && d > b.size / 2 + 4 ? g.nav.open({ x: b.x + (u.x - b.x) / d * (b.size / 2 + 3), z: b.z + (u.z - b.z) / d * (b.size / 2 + 3) }, u.team, 6) : null;
    g.idle(u), g.command(u, p ? "move" : "guard", p || { x: u.x, z: u.z }, false);
  }

  // ----- Helping friends: idle soldiers near a fight join it, then walk back to their post -----
  function moCall(g, u, shot) {
    const foe = g.get(shot?.from);
    if (!foe || foe.type !== "unit" || !(g.teams[u.team].alliance >= 0) || foe.post || foe.climb || !g.hostile(u.team, foe.team)) return;
    const m = moOf(g), key = g.teams[u.team].alliance + "/" + (u.x >> 2) + "/" + (u.z >> 2), old = m.calls.get(key);
    old && g.ticks - old.at < 10 || m.calls.set(key, { at: g.ticks, foe: foe.id, x: u.x, z: u.z, band: u.band, team: u.team, open: true });
  }
  function moFit(g, m, v, d) {
    const k = moKind(v.kind);
    if (!k.fight || k.lead || v.post || v.climb || v.rout || v.focus || v.swing || v.regroup || v.sentry != null || v.rd || v.breach || v.hp < v.max * 0.35 || (v.morale ?? 100) < 40 || m.act.has(v.id) || cgPosts.has(v) || huntOrders.has(v)) return false;
    // Only men with nothing to do. Guards and marching bands pick their own enemies: calling them away
    // from their posts cost the defender dearly (tools/battle/steward.mjs).
    return v.order === "idle" && d < (v.manual ? moT.helpIdle : moT.help);
  }
  function moAnswer(g, m, call) {
    const foe = g.get(call.foe), side = g.teams[call.team].alliance, free = [];
    call.open = false;
    if (!foe || foe.hp <= 0 || foe.rout > 0 || !gwSees(g, side, foe)) return;
    let need = moKind(foe.kind).worth;
    g.nearby(call, moT.help, (v) => {
      const k = moKind(v.kind);
      if (!k.fight) return;
      if (g.hostile(call.team, v.team)) v !== foe && !v.rout && gwSees(g, side, v) && (need += k.worth);
      else if (g.friendly(call.team, v.team)) {
        const d = Math.sqrt($(v, call));
        moFit(g, m, v, d) ? free.push([d - (moKind(foe.kind).horse && canBrace(v.kind, g.teams[v.team]) ? 4 : 0), v]) : (v.focus || v.swing) && (need -= k.worth * 0.35);
      }
    });
    // As many as the threat asks for, nearest first, spears first against horse: one scout does not empty the camp.
    free.sort((a, b) => a[0] - b[0] || a[1].id - b[1].id);
    for (const [, v] of free) {
      if (need <= 0) break;
      need -= moKind(v.kind).worth * 0.35;
      m.act.set(v.id, { t: "help", foe: foe.id, order: v.order, manual: v.manual, x: v.x, z: v.z, until: g.time + 7 });
      v.order === "idle" && !m.home.has(v.id) && m.home.set(v.id, { x: v.x, z: v.z, a: v.angle });
    }
  }
  function moActs(g, m, u, a) {
    const foe = a.foe ? g.get(a.foe) : null, d = foe ? Math.sqrt($(u, foe)) : 0;
    if (g.time > a.until || u.order !== a.order || u.manual !== a.manual || u.post || u.climb || a.foe && (!foe || foe.hp <= 0 || foe.post || foe.climb)) return m.act.delete(u.id), false;
    // A man on his way still fights the enemy he meets.
    if ((a.t === "help" || a.t === "back") && !u.focus && (u.id + g.ticks) % 4 === 0) {
      const met = g.findTarget(u, Math.max(2.8, g.stats(u).range), false);
      if (met?.type === "unit" && met.id !== a.foe) return m.act.delete(u.id), u.route = u.detour = null, u.focus = met.id, false;
    }
    if (a.t === "help") {
      const reach = Math.max(3.9, te[u.kind].range - 0.2);
      if (u.focus || foe.rout > 0 || $(u, a) > moT.leash ** 2 || d <= reach) {
        m.act.delete(u.id), u.route = u.detour = null;
        d <= reach && !u.focus && !(foe.rout > 0) && (u.focus = foe.id);
        return false;
      }
      return g.move(u, foe, reach - 0.3), true;
    }
    if (a.t === "back") return u.focus || g.time - u.hit < 1 || g.move(u, a, 0.15) ? (m.act.delete(u.id), u.focus || (u.angle = a.a), false) : true;
    // Riders: out to a clear spot, then back at full gallop.
    if (a.t === "out") {
      if (u.hp < u.max * 0.25) return m.act.delete(u.id), false;
      const q = (u.x - a.x) ** 2 + (u.z - a.z) ** 2;
      a.jam = Math.hypot(u.vx || 0, u.vz || 0) < 0.09 ? (a.jam || 0) + 1 : 0;
      if (a.jam > 5) return m.act.delete(u.id), false;
      if (q > 0.3 && g.time < a.turn) return u.focus = 0, moRide(g, u, a), true;
      a.jam = -4;
      if (a.next) return a.x = a.next.x, a.z = a.next.z, a.next = null, a.turn = g.time + 3, true;
      const prey = moPick(g, u, foe, 8.5);
      if (!prey) return m.act.delete(u.id), false;
      a.t = "run", a.foe = prey.id, a.until = g.time + 3.5, u.route = u.detour = null;
      return moGallop(g, m, u, a, prey);
    }
    return moGallop(g, m, u, a, foe);
  }
  function moRide(g, u, p) {
    const dx = p.x - u.x, dz = p.z - u.z, d = Math.hypot(dx, dz) || 1;
    if (!g.nav.wide(u, p, u.team, Nt(u.kind))) return g.move(u, p, 0.4);
    u.route = u.detour = null, u.action = "walk", u.angle = Math.atan2(dx, dz);
    g.crowd.steer(u, dx / d, dz / d, Math.min(d, Wt * g.stats(u).speed), d, p);
  }
  function moGallop(g, m, u, a, foe) {
    const reach = Dn(u, foe, te[u.kind].range);
    if (foe.rout > 0 && $(u, foe) > 30 || u.focus && u.focus !== foe.id) return m.act.delete(u.id), false;
    if (Vt(u, foe) <= reach + 0.05) return m.act.delete(u.id), u.focus = foe.id, false;
    // The lane closed: fight from here.
    a.jam = Math.hypot(u.vx || 0, u.vz || 0) < 0.11 ? (a.jam || 0) + 1 : 0;
    if (a.jam > 4) return m.act.delete(u.id), false;
    return moRide(g, u, foe), u.focus = foe.id, true;
  }

  // ----- Cavalry: ride out of a stuck melee and charge again; swing round a spear front to reach the soft side -----
  function moFacing(v) { return v.steady ? v.front : v.angle; }
  // The best body to ride at: shooters and turned backs first, a set spear wall last.
  function moPick(g, u, foe, r) {
    let best = 1 / 0, pick = null;
    const side = g.teams[u.team].alliance;
    g.nearby(u, r, (v) => {
      if (!g.hostile(u.team, v.team) || v.kind === "villager" || v.rout > 0 || !gwSees(g, side, v)) return;
      const d = Math.sqrt($(u, v)), k = te[v.kind], seen = YA(v, u, moFacing(v));
      const s = Math.abs(d - 5) * 0.55 - (moKind(v.kind).soft ? 3.2 : 0) + (canBrace(v.kind, g.teams[v.team]) ? seen > 0.35 ? 7 : 1.5 : 0) + 1.7 * seen + (k.mounted ? 1.2 : 0) + (v === foe ? -0.6 : 0) + (d < 2.6 ? 3 : 0);
      s < best && (best = s, pick = v);
    });
    return pick;
  }
  function moMayRide(g, m, u) {
    return !u.post && !u.climb && !u.rout && !u.regroup && u.hp > u.max * 0.3 && (u.morale ?? 100) > 35 && !m.act.has(u.id) && !(m.rest.get(u.id) > g.time) && u.sentry == null && !u.raidUntil && u.tactic !== "escort" && u.tactic !== "patrol" &&
      !cgPosts.has(u) && !huntOrders.has(u) && (u.order === "march" || u.order === "idle" || !u.manual && (u.order === "guard" && !u.escort || u.order === "attack" && u.target !== u.focus));
  }
  function moWing(g, m, u) {
    const foe = g.get(u.focus);
    if (!moMayRide(g, m, u)) return;
    if (foe?.type === "unit" && foe.hp > 0 && Vt(u, foe) <= te[u.kind].range + 0.95) {
      // Stuck in a melee and the horse has its breath back.
      if (g.time < (u.recover || 0) || u.momentum > 0.5 || !(g.time - u.lastSwing < 2.5) || u.cd < 0.3 || u.swing && !u.swing.spent || te[foe.kind].mounted || foe.rout > 0 || foe.hp < foe.max * 0.3 && !ps(foe, g)) return;
      const own = moNear(m, m.own[g.teams[u.team].alliance], u.x, u.z), all = moNear(m, m.all, u.x, u.z);
      if (all - own > own * 2.6) return;
      const f = moFacing(foe), th = Math.atan2(u.x - foe.x, u.z - foe.z), wall = canBrace(foe.kind, g.teams[foe.team]);
      let best = wall ? 0.6 : 1.1, exit = null;
      const crowd = [];
      g.nearby(u, 6, (v) => { crowd.push(v); });
      for (const a of [0, 0.7, -0.7, 1.35, -1.35]) {
        const p = { x: foe.x + 5.2 * Math.sin(th + a), z: foe.z + 5.2 * Math.cos(th + a) };
        if (!gi(p.x, p.z, g.height) || !rxReach(g, u, p)) continue;
        const s = 3 - 0.5 * Math.abs(a) - 1.1 * Math.cos(th + a - f) - soLane(u, p, crowd) - crowd.reduce((n, v) => $(v, p) < 2.9 ? n + (g.hostile(v.team, u.team) ? 2.2 : 0.55) : n, 0);
        s > best && (best = s, exit = p);
      }
      if (!exit) return void m.rest.set(u.id, g.time + 2);
      const dx = exit.x - u.x, dz = exit.z - u.z;
      // Mates in the same melee ride with him, side by side.
      g.nearby(u, 4.2, (v) => {
        if (v.team !== u.team || !moKind(v.kind).horse || !v.focus || !moMayRide(g, m, v) || g.time < (v.recover || 0) || v.swing && !v.swing.spent) return;
        const p = { x: v.x + dx, z: v.z + dz };
        gi(p.x, p.z, g.height) && rxReach(g, v, p) && moSend(g, m, v, p, foe);
      });
      return moSend(g, m, u, exit, foe);
    }
    // First contact, soldiers under a commander only: a mounted wing of a marching force does not ride into a spear front.
    if (u.manual || u.order !== "march" || g.ticks % 10 !== u.id % 10 && u.focus) return;
    moSwing(g, m, u);
  }
  function moSend(g, m, u, p, foe, next = null) {
    m.act.set(u.id, { t: "out", x: p.x, z: p.z, foe: foe.id, next, order: u.order, manual: u.manual, turn: g.time + (next ? 4 : 2.4), until: g.time + 12 });
    m.rest.set(u.id, g.time + moT.rideRest + u.id % 4), u.route = u.detour = null, u.soTurn && (u.soTurn = undefined);
  }
  function moSwing(g, m, u) {
    const side = g.teams[u.team].alliance, foes = [], mates = [u];
    g.nearby(u, 13, (v) => {
      if (g.hostile(u.team, v.team)) v.kind !== "villager" && !(v.rout > 0) && gwSees(g, side, v) && foes.push(v);
      else v.team === u.team && moKind(v.kind).horse && $(u, v) < 36 && moMayRide(g, m, v) && v.order === "march" && !v.manual && mates.push(v);
    });
    if (foes.length < 5 || mates.length < 2) return;
    const c = Mi(foes), o = Mi(mates), L = Math.hypot(c.x - o.x, c.z - o.z), fx = (c.x - o.x) / L, fz = (c.z - o.z) / L;
    if (L < 5) return;
    let spears = 0, soft = 0, lo = 0, hi = 0;
    for (const v of foes) {
      const w = (v.x - c.x) * fz - (v.z - c.z) * fx;
      canBrace(v.kind, g.teams[v.team]) && spears++, moKind(v.kind).soft && soft++, lo = Math.min(lo, w), hi = Math.max(hi, w);
    }
    // Worth the ride only when there is a front to avoid and a soft side to reach, and still room to turn.
    if (spears + soft < 2 || spears > foes.length * 0.75 || foes.some((v) => $(v, o) < 30)) return;
    let own = 0;
    g.nearby(o, 9, (v) => { v.team === u.team && !te[v.kind].mounted && (own += (v.x - o.x) * fz - (v.z - o.z) * fx); });
    // Ride on the side that is open: away from our own foot.
    for (const s of own > 0 ? [-1, 1] : [1, -1]) {
      const w = s > 0 ? hi + 3.6 : lo - 3.6, at = (depth) => ({ x: c.x + fx * depth + fz * w, z: c.z + fz * depth - fx * w }), p = at(-3), q = at(1.6);
      if (![p, q].every((e) => gi(e.x, e.z, g.height) && g.nav.fits(e.x, e.z, u.team, 0.44)) || !g.nav.wide(o, p, u.team, 0.44) || !g.nav.wide(p, q, u.team, 0.44)) continue;
      if (moNear(m, m.all, q.x, q.z) - moNear(m, m.own[side], q.x, q.z) > 0.9 * moNear(m, m.all, c.x, c.z)) continue;
      mates.forEach((v, i) => {
        const a = (i % 3 - 1) * 0.95, b = Math.floor(i / 3) * 1.1, t = (e) => ({ x: e.x + fz * a - fx * b, z: e.z - fx * a - fz * b });
        moSend(g, m, v, t(p), foes[0], t(q));
      });
      return;
    }
    m.rest.set(u.id, g.time + 2);
  }

  // ----- Spears face horse in time: the whole company, not only the man who is the target -----
  function moSet(g, m) {
    for (const r of m.riders) {
      if (!(r.momentum >= 0.9) || r.hp <= 0 || !Number.isFinite(r.runAngle) || Math.hypot(r.vx || 0, r.vz || 0) < 0.13) continue;
      const sx = Math.sin(r.runAngle), sz = Math.cos(r.runAngle);
      g.nearby({ x: r.x + sx * 3.4, z: r.z + sz * 3.4, team: r.team }, 3.3, (v) => {
        if (!g.hostile(r.team, v.team) || v.rout || v.swing && !v.swing.spent || v.rxUntil > g.time || !canBrace(v.kind, g.teams[v.team])) return;
        const still = v.order === "hold" || v.deploy && v.atSlot || v.guard && v.onWatch;
        if (!still && !rxFree(v) || YA(r, v, r.runAngle) < 0.72) return;
        const angle = Math.atan2(r.x - v.x, r.z - v.z);
        // Set and already facing them, or busy with a man at arm's length.
        if (v.steady >= 8 && Math.cos(v.front - angle) > 0.5) return;
        const f = v.focus && g.get(v.focus);
        if (f && f.id !== r.id && f.type === "unit" && Vt(v, f) <= Dn(v, f, te[v.kind].range)) return;
        if (!gwSees(g, g.teams[v.team].alliance, r)) return;
        v.steady && Math.cos(v.front - angle) < 0.8 && (v.steady = 0);
        v.rxUntil = g.time + 1.65, v.rxRider = r.id, v.front = angle, m.act.delete(v.id);
      }, false, false, true);
    }
  }
  function moBraced(g, u) {
    const r = g.get(u.rxRider), f = u.focus && g.get(u.focus);
    if (!r || !canBrace(u.kind, g.teams[u.team]) || u.post || u.climb || u.order === "move" || u.order === "post") return false;
    const reach = te[u.kind].range;
    if (f && f.hp > 0 && Vt(u, f) <= Dn(u, f, reach)) return false;
    if (r.hp > 0 && Vt(u, r) <= Dn(u, r, reach)) return u.focus = r.id, false;
    if (r.hp <= 0 || $(u, r) > 49 || r.rout > 0) return u.rxUntil = undefined, u.rxRider = undefined, u.steady = 0, false;
    return u.angle = u.front, true;
  }

  // Called where the blow is struck (02-sim.js, QA): what a charge, a braced front and a blow from behind do to spirits.
  function moBlow(g, a, t, what) {
    if (what === "charge") {
      moDrop(g, t, moT.charge), g.nearby(t, 2.8, (v) => { g.friendly(v.team, t.team) && moKind(v.kind).fight && moDrop(g, v, moT.chargeNear); });
    } else if (what === "brace") moDrop(g, a, moT.repel), moDrop(g, t, -6);
    else if (what === "flank" && !(t.moRear > g.time)) moDrop(g, t, moT.rear), g.nearby(t, 2.2, (v) => { g.friendly(v.team, t.team) && moKind(v.kind).fight && moDrop(g, v, moT.rearNear); });
  }
  // Running men are the last to be shot at and are not chased across the map.
  function moPrey(g, e, c, k) {
    if (!(c.rout > 0) || e.manual && e.order === "attack" && e.target === c.id) return 0;
    // Walls and the men on them shoot at whatever is in reach.
    if (!k || e.type === "building" || e.post) return 5;
    const d = $(e, c);
    // On their own ground men give no quarter: an attack that breaks under the walls is shot down as it runs.
    const home = g.mo && moShelter(g.mo, g.teams[e.team]?.alliance, c, moT.ground);
    if (k.range > 2) return home ? 9 : d < moT.shoot ** 2 ? 14 : 1 / 0;
    return d <= Dn(e, c, k.range) ** 2 ? 8 : d < (k.mounted ? 42 : home ? 20 : 0) ? 8 : 1 / 0;
  }
  function moStatus(u, time) {
    return u.rout > 0 ? "Running" : u.rout < 0 ? "Re-forming" : u.morale < 40 ? "Wavering" : "";
  }

  // ----- Big battles: a fair queue for path searches -----
  // At most 100 path searches per tick. When a whole army is ordered at once, the rest are booked for the next ticks, in turn.
  function moQueue(g, u) {
    const m = moOf(g), now = g.ticks, mine = m.booked.get(u.id);
    if (mine !== undefined && (m.booked.delete(u.id), mine >= now - 3 && mine <= now)) return false;
    let t = now;
    while ((m.slots.get(t) || 0) >= 100) t++;
    m.slots.set(t, (m.slots.get(t) || 0) + 1);
    if (t === now) return false;
    m.booked.set(u.id, t), u.again = g.time + (t - now - 0.5) * Wt;
    return true;
  }

  gwOn("morale", {
    init(g, saved) {
      const r = {}, dry = {}, s = {};
      for (const [id, until] of Object.entries(saved?.s || {})) {
        if (Number.isFinite(until) && g.get(Number(id))?.type === "unit") s[id] = until;
      }
      for (const [id, s] of Object.entries(saved?.r || {})) {
        const u = g.get(Number(id));
        u?.type === "unit" && u.rout && s && Number.isFinite(s.x + s.z + s.fx + s.fz + s.at) && gi(s.x, s.z, g.height) && (r[id] = { ...s });
      }
      for (const t of g.teams) dry[t.id] = Ie(Number(saved?.dry?.[t.id]) || 0, 0, 70);
      for (const u of g.units) {
        u.morale !== undefined && (u.morale = Number.isFinite(u.morale) ? Ie(u.morale, 0, 100) : undefined);
        u.rout !== undefined && !r[u.id] && (u.rout = undefined);
      }
      g.war.morale = { r, dry, s }, g.mo = null;
    },
    tick(g) {
      const m = g.ticks % 5 === 0 || !g.mo ? moCount(g) : moOf(g);
      if (g.trial) return;
      for (const u of g.units) (u.id + g.ticks) % 5 === 0 && u.hp > 0 && moFeel(g, m, u);
      g.ticks % 2 === 0 && m.riders.length && moSet(g, m);
      for (const u of m.riders) (u.id + g.ticks) % 5 === 0 && u.hp > 0 && moWing(g, m, u);
      if (m.calls.size && g.ticks % 3 === 0) for (const [key, c] of m.calls) c.open ? moAnswer(g, m, c) : g.ticks - c.at > 10 && m.calls.delete(key);
    },
    second(g) {
      const m = moOf(g), dry = g.war.morale.dry;
      for (const t of g.teams) t.out || (dry[t.id] = Ie((dry[t.id] || 0) + (t.res.food < 1 && t.age > 1 && g.armies[t.id].length > 5 ? 1 : -3), 0, 70));
      // Men who helped walk back to where they stood.
      for (const [id, p] of m.home) {
        const u = g.get(id);
        if (!u || u.hp <= 0 || u.order !== "idle" || u.post || u.rout) { m.home.delete(id); continue; }
        if (u.focus || m.act.has(id) || g.time - u.hit < 3) continue;
        m.home.delete(id), $(u, p) > 2 && m.act.set(id, { t: "back", foe: 0, x: p.x, z: p.z, a: p.a, order: "idle", manual: u.manual, until: g.time + 12 });
      }
      for (const [id, at] of m.rest) at < g.time && m.rest.delete(id);
      for (const id in g.war.morale.r) g.objects.has(Number(id)) || delete g.war.morale.r[id];
      for (const id in g.war.morale.s) {
        if (g.war.morale.s[id] < g.time || !g.objects.has(Number(id))) delete g.war.morale.s[id];
      }
      m.refuge.size > 40 && m.refuge.clear();
      // Say it once, when the last of them is gone.
      if (m.gone && g.time - m.gone.at > 4) {
        const lost = m.gone;
        m.gone = null;
        if (lost.n > 2) gwSay(g, lost.n + " of our men fled from the enemy walls and won’t come back.", { icon: "Flag", x: lost.x, z: lost.z });
      }
      for (const t of m.slots.keys()) t < g.ticks && m.slots.delete(t);
      for (const [id, t] of m.booked) t < g.ticks - 3 && m.booked.delete(id);
    },
    unit(g, u) {
      if (u.rout) return moFlee(g, u);
      const m = g.mo;
      if (!m) return false;
      if (m.act.size) {
        const a = m.act.get(u.id);
        if (a) return moActs(g, m, u, a);
      }
      return u.rxUntil > g.time && moBraced(g, u);
    },
    hurt(g, e, amount, byTeam, shot) {
      if (e.type !== "unit" || g.trial || !g.teams[e.team]) return;
      const k = moKind(e.kind), from = k.fight && amount > 0 ? g.get(shot?.from) : null, far = !from || (te[from.kind]?.range ?? 9) > 2;
      // Arrows wear men down slowly. A shooter with an enemy at his throat loses heart fast.
      k.fight && amount > 0 && moDrop(g, e, moT.wound * amount / e.max * (far ? 0.6 : 1) + (!far && te[e.kind].range > 2 && !te[e.kind].mounted ? moT.caught : 0));
      if (shot?.big && !shot.moDone) shot.moDone = 1, moShock(g, e.x, e.z, (shot.splash || 1) + 2, moT.stone, g.teams[e.team].alliance);
      amount > 0 && moCall(g, e, shot);
    },
    death(g, e, byTeam) {
      const t = g.teams[e.team];
      if (e.type !== "unit" || !t) return;
      delete g.war.morale.r[e.id];
      const k = moKind(e.kind);
      if (byTeam === null || g.trial || !k.fight) return;
      const w = Ie(0.6 + k.worth * 0.35, 0.7, 1.5), m = moOf(g);
      if (t.alliance >= 0) m.lost[t.alliance][Math.min(m.w - 1, Math.max(0, e.x >> 2)) + Math.min(m.h - 1, Math.max(0, e.z >> 2)) * m.w] += k.worth;
      g.nearby(e, 6, (v) => {
        const f = 1 - Math.sqrt($(v, e)) / 9;
        if (v.rout > 0 || !moKind(v.kind).fight) return;
        g.friendly(v.team, e.team) ? moDrop(g, v, moT.fall * w * f * (e.rout > 0 ? 0.5 : 1)) : g.hostile(v.team, e.team) && moDrop(g, v, -moT.kill * w * f);
      });
      e.star && moShock(g, e.x, e.z, 13, moT.star, t.alliance);
    },
  });
