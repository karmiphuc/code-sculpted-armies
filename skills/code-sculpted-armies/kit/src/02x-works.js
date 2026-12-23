  // ===== Great Works and long guns: rules and planner =====
  // A Great Work is one 7x7 building that rises in three paid stages. Its own state sits on the building as b.wk, so it dies
  // with the building. Shells, wrecked sites, reveals, the Steward's proposal and the ending live in g.war.works.
  // Everybody knows every Work (wkList). What a side may shoot at is only what gwSees allows.
  var wkStage = ["", "Foundation", "Rising", "Crowning", "Finished"];
  var wkPrices = [Se(600, 600, 400, 400), Se(900, 900, 600, 600), Se(1200, 1000, 1000, 800)];
  var wkHold = 240, wkRing = 12, wkStageTime = 400, wkQuick = 95, wkRest = 120, wkHealth = 5200, wkKeep = 0.6, wkFar = 20;
  var wkGun = { min: 20, range: 90, reload: 40, flight: 9, damage: 440, radius: 2.6, cost: Se(0, 0, 40, 60), burn: 36 };
  var wkBat = { min: 12, range: 34, reload: 10, damage: 95, troops: 45, radius: 1.7, stone: 12, spot: 10, near: 0.5, wide: 2.2, show: 6 };
  var wkHost = { room: 60, time: 300, rest: 420, march: 1.15 };
  var wkNames = {
    vale: ["The Sunspire", "gun", "The Daybreaker"],
    fjord: ["Hall of Nine Fires", "host", "The Raven Standard"],
    dune: ["Dome of a Thousand Lamps", "host", "The Crescent Pavilion"],
    jade: ["Pagoda of Nine Heavens", "gun", "The Sleeping Dragon"],
    japan: ["The White Crane Keep", "host", "The Thousand Banners"],
    france: ["Cathedral of Lilies", "host", "The Golden Oriflamme"],
    spain: ["Basilica of the Twin Bells", "gun", "La Tronada"],
    rome: ["The Eternal Dome", "gun", "The Fist of Vulcan"],
  };
  for (const realm in wkNames) {
    const [crown, type, war] = wkNames[realm];
    dn("wkCrown_" + realm, crown, "Works", 7, 4, 3 * wkStageTime, wkHealth, wkPrices[0], "Raise it in three stages, then hold it for 4 minutes and your side wins the war. The clock stops while enemy soldiers stand within 12 tiles.", { wk: { type: "crown", realm }, vision: 14 });
    dn("wkWar_" + realm, war, "Works", 7, 4, 3 * wkStageTime, wkHealth, wkPrices[0], type === "gun"
      ? "A gun for the ages. Reaches 90 tiles, only at ground your side can see. 60 stone and 40 gold a shot, one shot every 40 seconds. A Town Hall falls in 8 to 11 hits."
      : "Room for 60 more troops while it stands. Each call brings 5 minutes of twice as fast training and 15% faster marches.", { wk: { type, realm }, vision: 14 });
  }
  dn("battery", "Siege Battery", "Army", 4, 3, 40, 900, Se(0, 180, 140, 120), "Shells targets 12 to 34 tiles away, 12 stone a shot. Accurate only with a scout, soldier or lookout near the target. Each shot gives its place away. Needs a Siege Works.", { wk: { type: "battery" }, vision: 9 });

  // ----- Lookups -----
  function wkTime(s) {
    return s = Math.max(0, Math.ceil(s)), Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function wkDef(b) {
    return b && b.type === "building" ? Me[b.kind].wk : null;
  }
  function wkAll(g) {
    const c = g.wkCache;
    if (c && c.v === g.version && c.n === g.buildings.length) return c.list;
    const list = g.buildings.filter((b) => Me[b.kind].wk);
    for (const b of list) b.wk ||= { paid: Me[b.kind].wk.type === "battery" ? 3 : Ie(Math.ceil(b.progress * 3 - 1e-6), 1, 3), held: 0, cd: 0 };
    return g.wkCache = { v: g.version, n: g.buildings.length, list }, list;
  }
  function wkWorks(g, t = null) {
    return wkAll(g).filter((b) => b.hp > 0 && Me[b.kind].wk.type !== "battery" && (!t || b.team === t.id));
  }
  function wkBatteries(g, t = null) {
    return wkAll(g).filter((b) => b.hp > 0 && Me[b.kind].wk.type === "battery" && (!t || b.team === t.id));
  }
  var wkStep = (b) => b.done ? 4 : b.wk?.paid || 1;
  // The one public list. stage 1 Foundation, 2 Rising, 3 Crowning, 4 finished. until is the second at which a Crown wins or a Host ends.
  function wkList(g) {
    return wkWorks(g).map((b) => {
      const d = Me[b.kind].wk, w = b.wk;
      return {
        id: b.id, team: b.team, kind: b.kind, type: d.type, name: Me[b.kind].name, stage: wkStep(b), progress: b.progress, x: b.x, z: b.z, hp: b.hp / b.max,
        until: b.done ? d.type === "crown" ? g.time + wkHold - w.held : d.type === "host" ? w.until || 0 : 0 : 0,
        held: w.held || 0, stopped: !!w.stop, waiting: !b.done && b.progress >= w.paid / 3 - 1e-6, ready: w.cd || 0,
      };
    });
  }
  // Rival Works a side should worry about, worst first. urgency runs from 0 to 1.
  function wkThreat(g, side) {
    const out = [];
    for (const r of wkList(g)) {
      if (g.teams[r.team].alliance === side) continue;
      const u = r.type === "crown" ? r.stage === 4 ? 0.85 + 0.15 * r.held / wkHold : [0, 0.35, 0.5, 0.68][r.stage] : r.type === "gun" ? [0, 0.3, 0.45, 0.6, 0.72][r.stage] : [0, 0.25, 0.35, 0.45, 0.4][r.stage];
      out.push({ ...r, urgency: Math.min(1, u) });
    }
    return out.sort((a, b) => b.urgency - a.urgency);
  }
  function wkTowns(g, t) {
    return g.sites.filter((s) => s.owner >= 0 && g.friendly(t.id, s.owner)).length;
  }
  // Two towns, or one where the map does not have two for every side.
  var wkNeed = (g) => Ie(Math.floor(g.sites.length / g.options.alliances), Math.min(1, g.sites.length), 2);
  function wkPrice(g, t, kind) {
    const d = Me[kind].wk;
    return d.type === "battery" ? Me[kind].cost : wkPrices[wkLost(g, t, kind)?.stage || 0];
  }
  function wkLost(g, t, kind) {
    return g.war?.works?.lost.find((l) => l.team === t.id && l.kind === kind);
  }
  // Why a realm cannot raise this here and now. Called by placeIssue. A Great Work stands in open country, not behind the Hall.
  function wkIssue(g, t, kind, x = null, z = 0) {
    const d = Me[kind].wk;
    if (g.trial) return "Unavailable";
    if (d.type === "battery") return g.has(t, "workshop") ? "" : "Build a Siege Works first";
    if (d.realm !== t.faction) return "Another realm\u2019s work";
    if (x !== null && $({ x, z }, t.home) < wkFar ** 2) return "Too close to your Hall \xB7 " + wkFar + " tiles";
    if (!g.has(t, "keep")) return "Build a Citadel first";
    const need = wkNeed(g), towns = wkTowns(g, t);
    if (towns < need) return "Hold " + (need > 1 ? need + " towns" : "a town") + " first";
    const own = wkWorks(g, t);
    if (own.some((b) => b.kind === kind)) return "Already standing";
    // A finished gun or standard may be followed by the crown. Never two sites at once.
    if (own.some((b) => !b.done || Me[b.kind].wk.type === "crown")) return "One Great Work at a time";
    const lost = wkLost(g, t, kind);
    return lost && lost.again > g.time ? "Clearing the wreck \xB7 " + wkTime(lost.again - g.time) : "";
  }
  // big: the screen shows a herald for this one (05x-works.js), so it only goes to the log.
  function wkTell(g, b, own, other, alert = false, big = false) {
    const mine = g.friendly(0, b.team);
    if (big) return void g.log(gwText(mine ? own : other), Me[b.kind].wk.type === "crown" ? "Crown" : "Flag", b.x, b.z);
    gwSay(g, mine ? own : other, { icon: Me[b.kind].wk.type === "crown" ? "Crown" : "Flag", x: b.x, z: b.z, from: b.team, alert });
  }
  // Inside a sentence: "the Pagoda of Nine Heavens", but "The Sunspire" and "La Tronada" as they are.
  var wkThe = (b, start = false) => { const n = Me[b.kind].name; return /^(The|La) /.test(n) ? n : (start ? "The " : "the ") + n; };
  function wkEvent(g, name, x, z, more) {
    g.events.length < 128 && g.events.push({ name, x, z, team: 0, ...more });
  }

  // ----- Raising the site. Replaces the plain construction code for Works. -----
  // Up to five builders help, each a little less. A stage never takes under wkQuick seconds, however many tools a realm has.
  function wkRaise(g, u, t, b, speed) {
    wkAll(g);
    const w = b.wk, edge = w.paid / 3;
    if (b.progress >= edge - 1e-9 && w.paid < 3) return void (u.action = "idle");
    b.workTick !== g.ticks && (b.workTick = g.ticks, b.builders = 0, b.wkLeft = Wt / (3 * wkQuick));
    const r = [1, 0.6, 0.5, 0.5, 0.4][b.builders++] || 0;
    const add = Math.min(edge - b.progress, b.wkLeft, speed * r * wkHelp(g, t) / (3 * wkStageTime));
    b.wkLeft -= add, b.progress += add;
    // Every stage leaves a site as strong as that stage can be, less what the enemy knocked off.
    const base = b.max / [0.5, 0.75, 1][w.paid - 1], gain = w.paid === 1 ? 0.44 : 0.25;
    b.hp = Math.min(b.max, b.hp + add * 3 * base * gain);
    if (b.progress >= 1 - 1e-6) wkFinish(g, t, b);
    else if (b.progress >= edge - 1e-6) b.progress = edge;
  }
  // Wagons on the road from linked towns bring stone and timber: 8% faster for each, three at most.
  function wkHelp(g, t) {
    if (typeof wrWagons !== "function") return 1;
    const memo = g.wkLinks;
    if (memo && g.ticks - memo.tick < 20 && memo.tick <= g.ticks && memo[t.id]) return memo[t.id];
    const list = wrWagons(g), from = new Set();
    if (Array.isArray(list)) for (const c of list) c && g.friendly(t.id, c.team) && from.add(c.site ?? c.from ?? c.id);
    const m = memo && g.ticks - memo.tick < 20 ? memo : g.wkLinks = { tick: g.ticks };
    return m[t.id] = 1 + 0.08 * Math.min(3, from.size);
  }
  // What is left on the clock of a Crown, in words. A Crown that is raised again keeps part of its old clock.
  function wkFor(held = 0) {
    return held > 0 ? wkTime(wkHold - held) : "4 minutes";
  }
  function wkFinish(g, t, b) {
    const d = Me[b.kind].wk, held = Math.min(wkHold - 60, wkLost(g, t, b.kind)?.held || 0);
    b.progress = 1, b.done = true, t.totals.built++, g.version++, g.refresh();
    b.wk.held = held, b.wk.cd = 0, t.wkRest = Math.round(g.time + 60);
    if (t.id === 0) g.war.works.ask = Math.max(g.war.works.ask, t.wkRest);
    g.war.works.lost = g.war.works.lost.filter((l) => l.team !== t.id || l.kind !== b.kind);
    wkEvent(g, "wkRise", b.x, b.z, { id: b.id, side: b.team, stage: 4 });
    if (d.type === "crown") wkTell(g, b, wkThe(b, true) + " is finished. Hold it for " + wkFor(held) + " and the war is won.", $t(t) + " finished " + wkThe(b) + ". Break it within " + wkFor(held) + " or the war is lost.", true, true);
    else if (d.type === "gun") wkTell(g, b, wkThe(b, true) + " is ready to fire.", $t(t) + " finished " + wkThe(b) + ". Blind it, or storm it.", true, true);
    else wkCall(g, b), wkTell(g, b, wkThe(b, true) + " is raised. Our host gathers.", $t(t) + " raised " + wkThe(b) + ". A host is gathering.", true, true);
  }
  // Pays for the next stage as soon as the treasury can. The owner can hold it back.
  function wkPay(g, t, b) {
    const w = b.wk, cost = wkPrices[w.paid];
    if (b.done || w.wait || w.paid >= 3 || b.progress < w.paid / 3 - 1e-6 || !Ac(t, cost)) return;
    Ws(t, cost), w.paid++;
    const old = b.max;
    b.max = g.stats(b).hp, b.hp = Math.min(b.max, Math.max(b.hp, b.hp * (1 + 0.25 * (b.max / old - 1))));
    g.version++;
    const text = w.paid === 2 ? "the walls are rising." : "the crown is being set.";
    wkEvent(g, "wkRise", b.x, b.z, { id: b.id, side: b.team, stage: w.paid });
    wkTell(g, b, Me[b.kind].name + ": " + text, $t(t) + " \xB7 " + Me[b.kind].name + ": " + text);
  }
  // Losing a site costs its last finished stage and two minutes, not everything. A Crown keeps 6 tenths of the time it was held.
  function wkWreck(g, b, by) {
    const s = g.war.works, t = g.teams[b.team], w = b.wk || { paid: 1 }, got = b.done ? 3 : Math.floor(b.progress * 3 + 1e-6), stage = Math.max(0, got - 1), old = wkLost(g, t, b.kind);
    s.lost = s.lost.filter((l) => l.team !== b.team || l.kind !== b.kind);
    s.lost.push({ team: b.team, kind: b.kind, stage, held: Math.max(old?.held || 0, Math.floor((w.held || 0) * wkKeep)), again: Math.round(g.time + (by == null ? 10 : wkRest)) });
    // Timber and stone that were not yet used are carted home. raze() already pays back a first stage.
    if (!b.done && by != null) Ws(t, lr(wkPrices[w.paid - 1], Ie(w.paid - b.progress * 3, 0, 1)), 1);
    s.turn = g.time;
    if (t.out || by == null) return;
    wkEvent(g, "wkFall", b.x, b.z, { id: b.id, side: b.team });
    wkTell(g, b, wkThe(b, true) + " has fallen. " + (stage ? "One stage of work is lost." : "We must start again."), $t(t) + " lost " + wkThe(b) + ".", true, true);
  }

  // ----- The clock of a finished Crown, and the Royal Host -----
  function wkClock(g, b) {
    const w = b.wk, left = wkHold - w.held;
    let foe = false;
    g.nearby(b, wkRing, (u) => {
      foe ||= u.type === "unit" && u.kind !== "villager" && u.kind !== "guildCart" && g.hostile(b.team, u.team);
    }, false, true, true);
    if (!!w.stop !== foe) {
      w.stop = foe ? 1 : 0;
      foe && !(w.said > g.time - 30) && (w.said = Math.round(g.time), wkTell(g, b, "Enemies at " + wkThe(b) + ". The clock has stopped.", "The clock of " + wkThe(b) + " has stopped. Keep fighting there.", true));
    }
    if (foe) return;
    w.held = Math.min(wkHold, w.held + 1);
    const now = left - 1;
    if (now === 120 || now === 60 || now === 30) wkTell(g, b, Me[b.kind].name + ": " + (now === 120 ? "2 minutes" : now + " seconds") + " to victory.", Me[b.kind].name + " wins the war in " + (now === 120 ? "2 minutes" : now + " seconds") + ".", now < 120);
    if (now <= 60 && now > 0 && (now % 10 === 0 || now <= 10)) wkEvent(g, "wkBell", b.x, b.z, { id: b.id, side: b.team, left: now });
    if (now <= 0) wkWin(g, b);
  }
  function wkWin(g, b) {
    const t = g.teams[b.team];
    g.war.works.end = { team: b.team, kind: b.kind, at: Math.round(g.time) };
    g.winner = t.alliance;
    g.log(wkThe(b, true) + " crowned " + $t(t) + ". The war is over.", "Crown", b.x, b.z);
    g.event(g.winner ? "defeat" : "victory", { x: b.x, z: b.z });
  }
  function wkCall(g, b) {
    const w = b.wk;
    if (!b.done || Me[b.kind].wk.type !== "host" || w.cd > g.time) return false;
    w.until = Math.round(g.time + wkHost.time), w.cd = w.until + wkHost.rest;
    wkEvent(g, "wkRise", b.x, b.z, { id: b.id, side: b.team, stage: 5 });
    return true;
  }
  // Called at the end of the population count for every realm.
  function wkRoom(g, t) {
    if (!g.war?.works || !wkAll(g).length) return;
    if (wkWorks(g, t).some((b) => b.done && Me[b.kind].wk.type === "host")) t.limit += wkHost.room, t.cap += wkHost.room;
  }

  // ----- Shells of the Great Gun and of batteries -----
  // The visible point of a target for one side, or nothing. Only this may be shot at.
  function wkSight(g, a, e) {
    const mask = gwMask(g, a), h = e.type === "building" ? Math.max(0, e.size / 2 - 0.5) : 0;
    for (const [i, j] of [[0, 0], [0, h], [h, 0], [0, -h], [-h, 0], [h, h], [-h, h], [h, -h], [-h, -h]]) {
      const x = e.x + i, z = e.z + j;
      if (gi(x, z, g.height) && mask[Le(x, z)]) return { x, z };
      if (!h) break;
    }
    return null;
  }
  function wkSpotter(g, t, p) {
    let found = false;
    g.nearby(p, wkBat.spot, (u) => {
      found ||= g.friendly(t.id, u.team) && (u.type === "unit" ? u.kind !== "villager" && u.kind !== "guildCart" : u.done && (u.kind === "lookout" || !!u.site));
    }, true, true);
    if (!found) for (const b of g.buildings) if (b.kind === "lookout" && b.done && b.hp > 0 && g.friendly(t.id, b.team) && $(b, p) < lcWatch(g.teams[b.team]) ** 2) return true;
    return found;
  }
  function wkReveal(g, b, a, seconds) {
    const s = g.war.works, old = s.seen.find((r) => r.id === b.id && r.a === a);
    if (old) old.until = Math.round(g.time + seconds);
    else s.seen.push({ id: b.id, a, until: Math.round(g.time + seconds) });
  }
  function wkFire(g, b, p, note = 0) {
    const t = g.teams[b.team], gun = Me[b.kind].wk.type === "gun", spec = gun ? wkGun : wkBat, s = g.war.works, d = Math.sqrt($(b, p));
    if (gun) Ws(t, wkGun.cost);
    else t.res.stone -= wkBat.stone;
    let x = p.x, z = p.z;
    const id = s.next = (s.next || 0) + 1;
    if (!gun) {
      const r = (wkSpotter(g, t, p) ? wkBat.near : wkBat.wide) * Math.sqrt(qu(id, b.id)), angle = qu(b.id + 7, id) * Math.PI * 2;
      x = Ie(x + Math.cos(angle) * r, 0.5, roadW - 0.5), z = Ie(z + Math.sin(angle) * r, 0.5, g.height - 0.5), b.wk.wide = r > wkBat.near ? 1 : 0;
    }
    const flight = gun ? wkGun.flight : 1.4 + d / 17, round = (v) => Math.round(v * 100) / 100;
    b.aim = Math.atan2(x - b.x, z - b.z), b.wk.cd = round(g.time + spec.reload), b.wk.shot = round(g.time), b.wk.shots = (b.wk.shots || 0) + 1;
    s.shells.push({ id, gun: gun ? 1 : 0, team: b.team, from: b.id, x0: b.x, z0: b.z, x: round(x), z: round(z), t0: round(g.time), at: round(g.time + flight) });
    s.shells.length > 60 && s.shells.shift();
    // The flash gives a battery away to the side it shoots at. Everybody hears a Great Gun.
    for (let a = 0; a < g.options.alliances; a++) if (a !== t.alliance && (gun || note === a || note < 0)) wkReveal(g, b, a, wkBat.show);
    wkEvent(g, "wkFire", b.x, b.z, { id: b.id, side: b.team, gun, tx: x, tz: z, fast: flight });
    if (gun && !g.friendly(0, b.team) && !(s.warned > g.time - 90)) {
      const near = rn(g.buildings, { x, z }, (e) => e.hp > 0 && g.friendly(0, e.team));
      near && $(near, { x, z }) < 81 && (s.warned = Math.round(g.time), gwSay(g, "Incoming! " + wkThe(b, true) + " fires. Clear the circle.", { icon: "Swords", x, z, from: b.team, alert: true }));
    }
  }
  function wkBurst(g, s) {
    const spec = s.gun ? wkGun : wkBat, p = { x: s.x, z: s.z, team: s.team }, shot = { from: s.from, id: s.id, team: s.team, x: s.x0, z: s.z0, tx: s.x, tz: s.z, big: true };
    const hit = [];
    g.nearby(p, spec.radius, (e) => {
      if (e.hp <= 0 || !g.hostile(s.team, e.team)) return;
      const d = e.type === "building" ? Vt(p, e) : Math.sqrt($(p, e));
      d <= spec.radius && hit.push([e, d]);
    }, true, true);
    // One building takes the full blow, its neighbours a lesser one. Troops at the edge get off lightly.
    hit.sort((a, b) => a[1] - b[1]);
    let first = true;
    for (const [e, d] of hit) {
      if (e.hp <= 0) continue;
      const wall = e.type === "building", full = s.gun ? wkGun.damage : wall ? wkBat.damage : wkBat.troops;
      const n = full * (wall && first ? 1 : 1 - (wall ? 0.65 : 0.55) * d / spec.radius) * (wall && !first ? 0.5 : 1);
      wall && (first = false), wall && s.gun && (e.wkBurn = Math.round(g.time + wkGun.burn));
      g.hurt(e, n, s.team, shot);
    }
    const w = g.get(s.from)?.wk;
    w && (w.hits = (w.hits || 0) + (hit.length ? 1 : 0));
    wkEvent(g, "wkBlast", s.x, s.z, { gun: !!s.gun, side: s.team, hits: hit.length });
  }
  // Troops under automatic orders run from the circle of a Great Gun. The player's own direct orders are left alone.
  function wkDodge(g, s) {
    const p = { x: s.x, z: s.z, team: s.team }, r = wkGun.radius + 0.7, late = s.at - g.time;
    g.nearby(p, r, (u) => {
      if (u.type !== "unit" || !g.hostile(s.team, u.team) || u.evade || u.team === 0 && u.manual || u.order === "hold" || te[u.kind].role === "Siege" && u.setup > 0) return;
      const d = Math.sqrt($(u, p)), base = d > 0.1 ? Math.atan2(u.x - p.x, u.z - p.z) : qu(u.id, s.id) * 6.28, need = r + 0.4;
      if ((need - d) / Math.max(0.3, g.stats(u).speed) > late) return;
      for (const turn of [0, 0.6, -0.6, 1.2, -1.2]) {
        const q = { x: p.x + Math.sin(base + turn) * need, z: p.z + Math.cos(base + turn) * need };
        if (!gi(q.x, q.z, g.height) || !g.nav.wide(u, q, u.team, Nt(u.kind))) continue;
        u.evade = { x: q.x, z: q.z, start: g.time, until: s.at + 0.2, shot: 0 };
        break;
      }
    }, false, false);
  }

  // ----- Choosing targets. Everything here goes through gwSees or gwIntel. -----
  function wkValue(g, e, gun) {
    const d = Me[e.kind].wk;
    if (d) return d.type === "crown" ? e.done ? 9 : 5 + wkStep(e) * 0.5 : d.type === "gun" ? 7 : d.type === "battery" ? gun ? 2.4 : 5.5 : 4.4;
    if (e.site) return 0;
    if (e.outpost != null) return 1;
    return { hall: gun ? 6.5 : 2.6, keep: gun ? 4.6 : 4, tower: 3.4, workshop: 2.6, barracks: 2, range: 2, stable: 2, smith: 1.4, abbey: 1.8, market: 1.6, house: 1.1, lookout: 1.9, mill: 1.1, camp: 1.1, mine: 1.2, farm: 0.5 }[e.kind] ?? 0.2;
  }
  function wkPick(g, b) {
    const t = g.teams[b.team], gun = Me[b.kind].wk.type === "gun", spec = gun ? wkGun : wkBat, a = t.alliance, last = b.wk.last;
    let best = null, top = 0.45;
    for (const e of g.buildings) {
      if (e.hp <= 0 || !g.hostile(b.team, e.team)) continue;
      const d2 = $(b, e);
      if (d2 > spec.range ** 2 || d2 < spec.min ** 2) continue;
      const v = wkValue(g, e, gun) * (e.id === last ? 1.6 : 1) * (1 + 0.5 * (1 - e.hp / e.max)) - Math.sqrt(d2) * 0.004;
      if (v > top && gwSees(g, a, e)) {
        const p = wkSight(g, a, e);
        p && (top = v, best = { ...p, id: e.id, side: e.team });
      }
    }
    if (gun) return best;
    // Engines and thick groups of troops that stand still are worth a battery's stone too.
    let tries = 0;
    const seen = new Set();
    for (const u of g.units) {
      if (u.hp <= 0 || u.post || !g.hostile(b.team, u.team) || u.kind === "villager") continue;
      const d2 = $(b, u), cell = (u.x >> 2) + (u.z >> 2) * 999;
      if (d2 > spec.range ** 2 || d2 < spec.min ** 2 || seen.has(cell) || !gwSees(g, a, u)) continue;
      seen.add(cell);
      if (++tries > 24) break;
      let v = 0, own = 0;
      const lead = Math.min(2.5, 1.4 + Math.sqrt(d2) / 17) * 0.8, p = { x: Ie(u.x + (u.vx || 0) * 10 * lead, 1, roadW - 1), z: Ie(u.z + (u.vz || 0) * 10 * lead, 1, g.height - 1), team: b.team };
      g.nearby(u, 1.7, (q) => { g.hostile(b.team, q.team) ? v += te[q.kind].role === "Siege" ? 2.4 : 0.55 : own++; });
      v += te[u.kind].role === "Siege" ? 2.4 : 0.55, v -= own * 0.2;
      v > top && gwMask(g, a)[Le(p.x, p.z)] && (top = v, best = { x: p.x, z: p.z, id: 0, side: u.team });
    }
    return best;
  }
  // Player orders: aim at a building or a point. Stays in force until the target is gone or the order is cleared.
  function wkAimAt(g, b, target, point) {
    const spec = Me[b.kind].wk.type === "gun" ? wkGun : wkBat, p = target?.type === "building" ? target : point, d = Math.sqrt($(b, p));
    if (d > spec.range) return "Out of reach";
    if (d < spec.min) return "Too close";
    b.wk.aim = { x: Math.round(p.x * 100) / 100, z: Math.round(p.z * 100) / 100, id: target?.type === "building" ? target.id : 0 };
    return "";
  }
  // The barrel swings round before a shot, about 50 degrees a second. False while it is still turning.
  function wkLay(g, b, p) {
    const want = Math.atan2(p.x - b.x, p.z - b.z), now = b.aim ?? b.rot * Mt, turn = Math.abs(Math.atan2(Math.sin(want - now), Math.cos(want - now))), w = b.wk;
    if (turn < 0.14 || w.laid) return w.laid = 0, true;
    return b.aim = want, w.laid = 1, w.cd = Math.round((g.time + 0.4 + turn / 0.9) * 10) / 10, w.note = "Turning", false;
  }
  function wkShoot(g, b) {
    const w = b.wk, t = g.teams[b.team], gun = Me[b.kind].wk.type === "gun", a = t.alliance;
    b.wk.note = "";
    if (w.cd > g.time) return;
    const paid = gun ? t.res.stone >= wkGun.cost.stone && t.res.gold >= wkGun.cost.gold : t.res.stone >= wkBat.stone;
    if (!paid) return void (w.note = gun ? "Needs 60 stone and 40 gold" : "Needs 12 stone");
    if (w.aim) {
      const e = w.aim.id ? g.get(w.aim.id) : null;
      if (w.aim.id && (!e || e.hp <= 0 || !g.hostile(b.team, e.team))) w.aim = null;
      else {
        const p = e ? wkSight(g, a, e) : gwMask(g, a)[Le(w.aim.x, w.aim.z)] ? w.aim : null;
        if (p) wkLay(g, b, p) && wkFire(g, b, { x: p.x, z: p.z }, e ? g.teams[e.team].alliance : -1);
        else w.note = "Waiting for a scout to see the target";
        return;
      }
    }
    if (w.hold) return void (w.note = "Holding fire");
    // Left to itself, a gun keeps a small reserve for the realm's other needs.
    if (t.res.stone < (gun ? 160 : 90) + (t.bank.stone || 0) * 0.5) return void (w.note = "Saving stone");
    const p = wkPick(g, b);
    if (p) w.last = p.id, wkLay(g, b, p) && wkFire(g, b, p, g.teams[p.side].alliance);
    else w.note = "No target in sight";
  }

  // ----- War aims: a rival Work draws the campaign to it. Used by targetFor and assemble. -----
  // Seconds until a Crown's clock starts, judged from its public progress, and the time a column needs to get there.
  function wkSoon(r) {
    return r.stage === 4 ? 0 : (1 - r.progress) * 3 * (wkQuick + 6);
  }
  function wkMarch(t, r) {
    return 12 + Math.sqrt($(t.home, r)) / 1.55;
  }
  // Returns the rival with its Work in place of its Hall, or nothing. Works are announced, so their place is known.
  function wkAim(g, t) {
    if (!g.war?.works || !wkAll(g).length || t.out) return null;
    const memo = g.wkAims ??= [], old = memo[t.id];
    if (old && g.ticks - old.tick < 10 && old.tick <= g.ticks && old.v === g.version) return old.aim;
    let aim = null;
    const list = wkThreat(g, t.alliance).filter((r) => r.urgency >= 0.5);
    if (list.length) {
      const r = list.reduce((a, b) => b.urgency - Math.sqrt($(t.home, b)) / 900 > a.urgency - Math.sqrt($(t.home, a)) / 900 ? b : a), foe = g.teams[r.team];
      foe.out || (aim = { ...foe, hall: r.id, home: { x: r.x, z: r.z, sign: foe.home.sign }, wkNow: r.type === "crown" ? wkSoon(r) <= wkMarch(t, r) : r.urgency >= 0.6, wkUrgency: r.urgency });
    }
    memo[t.id] = { tick: g.ticks, v: g.version, aim };
    return aim;
  }
  // Columns that are already on the march turn towards the Work once, when the strike is due.
  function wkTurn(g, t, aim) {
    const memo = g.wkTurned ??= [];
    if (memo[t.id] === aim.hall || !t.orders.army || t.policy.army !== "campaign") return;
    memo[t.id] = aim.hall;
    const list = g.armies[t.id].filter((u) => u.hp > 0 && !u.manual && !u.post && !u.climb && !u.raidUntil && (svMarch(u) || u.mission && u.mission !== aim.hall && u.order === "march"));
    list.length >= 4 && g.assault(t, list, false, aim);
  }
  // While our own Crown clock runs the army stays with it, unless a rival's clock is further on.
  function wkGuard(g, t) {
    if (!g.war?.works) return "";
    let own = null;
    for (const b of wkWorks(g)) if (b.done && Me[b.kind].wk.type === "crown" && g.friendly(t.id, b.team) && (!own || b.wk.held > own.wk.held)) own = b;
    const foe = wkThreat(g, t.alliance)[0];
    // A rival Crown will soon be finished: gather everybody first, then arrive when its clock starts. Not longer than two minutes.
    const early = !own && foe?.type === "crown" && foe.stage < 4 ? wkSoon(foe) - wkMarch(t, foe) : 0;
    if (early > 0 && early < 75) {
      const wait = (g.wkMuster ??= [])[t.id];
      if (!wait || wait.id !== foe.id) g.wkMuster[t.id] = { id: foe.id, at: g.time };
      if (g.time - g.wkMuster[t.id].at < 120) return "Gathering for the assault on " + wkThe(foe);
    }
    if (!own || $(own, t.home) > 60 ** 2) return "";
    return foe && foe.type === "crown" && foe.stage === 4 && foe.held > own.wk.held ? "" : "Guarding " + wkThe(own);
  }

  // ----- Planner. Rivals, allies and the Royal Steward all use it. -----
  function wkBankOf(t) {
    return t.res.food + t.res.wood + t.res.gold + t.res.stone;
  }
  function wkAuto(t) {
    return t.orders.economy && t.orders.research;
  }
  function wkSite(g, t, kind, anchor = null, inner = 7, outer = 24) {
    const size = Me[kind].size, half = size / 2, nav = g.nav, h = t.home, c = anchor || h, door = nav.open({ x: h.x, z: h.z + 3.55 * h.sign }, t.id, 5), region = door && nav.region(door, t.id);
    if (!region) return null;
    const foe = rn(g.opponents(t), c, null, (a, b) => $(a, b.home))?.home || { x: Na, z: g.height / 2 }, away = Math.atan2(c.x - foe.x, c.z - foe.z), spots = [];
    for (let i = -outer; i <= outer; i += 1) for (let j = -outer; j <= outer; j += 1) {
      const r = Math.hypot(i, j);
      if (r < inner || r > outer) continue;
      const x = tn(c.x + i, size), z = tn(c.z + j, size), back = Math.cos(Math.atan2(i, j) - away);
      // A Great Work takes the nearest open ground outside the town. A battery belongs in front of what it covers.
      spots.push({ x, z, s: r * 0.5 - back * (anchor || kind === "battery" ? -5 : 0) + qu(x + z * 311, t.id) });
    }
    spots.sort((a, b) => a.s - b.s);
    let tests = 0;
    for (const pad of [1, 0]) for (const p of spots) {
      if (nav.occ[Le(p.x, p.z)] || g.grid[Le(p.x, p.z)] !== 0 || Math.abs(door.x - p.x) < half + 1 && Math.abs(door.z - p.z) < half + 1 || g.placeIssue(t, kind, p.x, p.z, pad, true)) continue;
      if (++tests > 60) return null;
      if (!t.id && Math.max(Math.abs(p.x - h.x), Math.abs(p.z - h.z)) < stTownRange - 3 && !stCitySafe(g, t, [{ x: p.x, z: p.z }], kind)) continue;
      const site = { x: p.x, z: p.z, rot: h.sign === 1 ? 0 : 2, team: t.id, kind, size, type: "building" };
      if (!nav.accessible(site, t.id, region)) continue;
      nav.mark(site);
      try {
        const r = nav.region(door, t.id);
        if (r && nav.accessible(site, t.id, r) && g.workers[t.id].every((u) => u.post || u.climb || nav.region(u, t.id) !== region || Math.abs(u.x - p.x) < half && Math.abs(u.z - p.z) < half || nav.region(u, t.id) === r)) return { x: p.x, z: p.z, rot: site.rot };
      } finally {
        nav.mark(site, true);
      }
    }
    return null;
  }
  // How much a realm wants to start now. 1 or more means go. Uses its own books, the clock and public facts only.
  function wkWish(g, t) {
    if (g.time < 840 || t.age < 4 || t.danger > 3 || !g.get(t.hall)?.done || !g.has(t, "keep") || wkTowns(g, t) < wkNeed(g)) return 0;
    const rich = Ie((wkBankOf(t) - 2400) / 6200, 0, 1.4), still = Ie((g.time - g.war.works.turn) / 600, 0, 1), late = Ie((g.time - 1080) / 1500, -0.3, 1);
    // A rival Crown is answered with our own, if the treasury allows.
    const race = wkWorks(g).some((b) => g.hostile(t.id, b.team) && Me[b.kind].wk.type === "crown") ? 0.45 : 0;
    return rich * 0.75 + still * 0.3 + late * 0.4 + race - (t.alliance !== 0 && g.options.mode === "easy" ? 0.2 : 0);
  }
  function wkChoice(g, t) {
    const own = wkWorks(g, t), crown = "wkCrown_" + t.faction, war = "wkWar_" + t.faction, type = Me[war].wk.type;
    if (g.options.mode === "peace" && t.alliance !== 0) return null;
    if (own.some((b) => !b.done || Me[b.kind].wk.type === "crown")) return null;
    const lost = g.war.works.lost.find((l) => l.team === t.id && l.stage > 0);
    if (lost) return lost.again > g.time ? null : lost.kind;
    if (own.length) return crown;
    if (wkWorks(g).some((b) => g.friendly(t.id, b.team) && Me[b.kind].wk.type === "crown")) return war;
    // A gun needs a rival Hall within reach. Halls start where everybody knows.
    if (type === "gun" && (t.wkShort || !g.opponents(t).some((r) => $(r.home, t.home) < (wkGun.range + 14) ** 2))) return crown;
    const lead = t.totals.kills - t.totals.lost;
    return qu(t.id * 17 + Math.round(t.home.x), g.height + Math.round(t.home.z)) < (lead > 60 ? 0.2 : 0.42) ? war : crown;
  }
  // Where automation would raise it, or why it cannot.
  function wkPlace(g, t, kind) {
    let site = null;
    if (Me[kind].wk.type === "gun") {
      // Near enough to reach the closest rival Hall, and no nearer to it than that takes.
      const foe = rn(g.opponents(t), t.home, null, (a, b) => $(a, b.home))?.home, far = foe && Math.sqrt($(foe, t.home)), go = far - wkGun.range + 6;
      if (go > 8) site = wkSite(g, t, kind, { x: t.home.x + (foe.x - t.home.x) / far * go, z: t.home.z + (foe.z - t.home.z) / far * go }, 0, 13);
      if (site && $(site, foe) > (wkGun.range - 1) ** 2) site = null;
      if (go > 8 && !site) return t.wkShort = 1, "No open ground within reach of a rival";
    }
    if (site || (site = wkSite(g, t, kind, null, wkFar, wkFar + 13))) return site;
    // Next best: beside a town we hold.
    for (const w of g.sites.filter((w) => w.owner >= 0 && g.friendly(t.id, w.owner) && !w.contested && $(w, t.home) < 66 ** 2).sort((a, b) => $(a, t.home) - $(b, t.home)).slice(0, 3)) if (site = wkSite(g, t, kind, w, 7, 14)) return site;
    return "No open ground near home";
  }
  function wkStart(g, t, kind) {
    const site = wkPlace(g, t, kind);
    if (typeof site === "string") return site;
    const why = g.build(t, kind, [site], [], true);
    if (why) return why;
    const b = g.buildings.at(-1);
    wkBegun(g, b);
    return "";
  }
  // First sight of a new site, whoever placed it.
  function wkBegun(g, b) {
    wkAll(g);
    const t = g.teams[b.team], w = b.wk, lost = wkLost(g, t, b.kind);
    if (w.known) return;
    w.known = 1, w.since = Math.round(g.time);
    if (lost?.stage) w.paid = lost.stage + 1, b.progress = lost.stage / 3 + 1e-4, b.max = g.stats(b).hp, b.hp = b.max * 0.4, g.version++;
    wkEvent(g, "wkRise", b.x, b.z, { id: b.id, side: b.team, stage: 1 });
    const again = lost?.stage ? "Work goes on at " : "Work begins on ";
    wkTell(g, b, again + wkThe(b) + ".", $t(t) + (lost?.stage ? " goes on with " : " begins a Great Work: ") + (lost?.stage ? wkThe(b) : Me[b.kind].name) + ".", true, true);
  }
  // Builders: three for a small town, five for a large one. Never takes people under direct orders.
  function wkHands(g, t, b, want) {
    let have = 0;
    const free = [];
    for (const u of g.workers[t.id]) {
      if (u.hp <= 0) continue;
      if (u.order === "build" && u.target === b.id) have++;
      else if (!u.manual && !u.post && !u.rd && !u.load && (u.order === "gather" || u.order === "idle") && !(u.safeUntil > g.time)) free.push(u);
    }
    if (have >= want) return have;
    free.sort((x, y) => $(x, b) - $(y, b));
    for (const u of free.slice(0, Math.min(2, want - have))) g.command(u, "build", b, false) && have++;
    return have;
  }
  // Swap what is plentiful for what the next stage lacks.
  function wkTrade(g, t, cost) {
    if (!t.orders.economy || !g.has(t, "market")) return;
    const lack = ai.filter((k) => t.res[k] < cost[k]).sort((a, b) => t.res[a] / cost[a] - t.res[b] / cost[b])[0];
    if (!lack) return;
    const spare = ai.filter((k) => k !== lack && t.res[k] > cost[k] + 260).sort((a, b) => t.res[b] / cost[b] - t.res[a] / cost[a])[0];
    if (spare) for (let i = 0; i < 2; i++) t.res[spare] > cost[spare] + 200 && g.trade(t, spare, lack, i > 0 || t.id > 0) ;
  }
  function wkTend(g, t, b) {
    const w = b.wk, auto = t.orders.economy, waiting = b.progress >= w.paid / 3 - 1e-6 && w.paid < 3;
    if (!auto || (g.ticks + t.id * 3) % 20 !== 0) return;
    let foe = 0;
    g.nearby(b, 11, (u) => { foe += u.kind !== "villager" && g.hostile(b.team, u.team) && gwSees(g, t.alliance, u) ? 1 : 0; }, false, true, true);
    if (waiting) {
      wkTrade(g, t, wkPrices[w.paid]);
      for (const u of g.workers[t.id]) u.order === "build" && u.target === b.id && !u.manual && !Ac(t, wkPrices[w.paid]) && g.idle(u);
    } else if (foe < 4) wkHands(g, t, b, Ie(Math.floor(g.workers[t.id].length / 6), 2, 5));
  }
  function wkPlan(g, t) {
    const s = g.war.works, mine = wkWorks(g, t), open = mine.find((b) => !b.done);
    if (open) return wkTend(g, t, open);
    if (t.id === 0) return wkPropose(g, t, mine);
    if (!wkAuto(t) || (g.ticks + t.id * 3) % 50 !== 0 || (t.wkRest || 0) > g.time) return;
    const wish = wkWish(g, t);
    if (wish < 1) return;
    const kind = wkChoice(g, t);
    if (!kind) return;
    const price = wkPrice(g, t, kind);
    if (!Ac(t, price)) return wkTrade(g, t, price);
    const why = wkStart(g, t, kind);
    why && (t.wkRest = Math.round(g.time + 25));
  }
  // The Steward asks first. With Economy and Research in his care he starts by himself after a minute without an answer.
  function wkPropose(g, t, mine) {
    const s = g.war.works, o = s.offer;
    if (o) {
      const why = wkIssue(g, t, o.kind);
      if (why || g.time - o.at > 150) return void (s.offer = null, s.ask = Math.round(g.time + (why ? 30 : 240)));
      if (!wkAuto(t) || g.time - o.at < 60 || g.ticks % 20 !== 0) return;
      return void wkAccept(g);
    }
    if (g.ticks % 50 !== 0 || (s.ask || 0) > g.time || wkWish(g, t) < 1) return;
    const kind = wkChoice(g, t);
    if (!kind) return;
    const price = wkPrice(g, t, kind);
    if (!Ac(t, price)) return wkAuto(t) && wkTrade(g, t, price);
    if (wkIssue(g, t, kind)) return;
    if (typeof wkPlace(g, t, kind) === "string") return void (s.ask = Math.round(g.time + 25));
    s.offer = { kind, at: Math.round(g.time) };
    wkEvent(g, "wkOffer", t.home.x, t.home.z, { kind });
  }
  function wkAccept(g) {
    const s = g.war.works, o = s.offer;
    if (!o) return "";
    const why = wkStart(g, g.me, o.kind);
    s.offer = null, why && (s.ask = Math.round(g.time + 25));
    return why;
  }
  // Batteries: one to hold the front of the town against engines and guns, one beside a held town that faces known enemy walls.
  function wkGunner(g, t) {
    if (t.age < 3 || !t.orders.army || !t.orders.economy || t.policy.army === "muster" || (g.ticks + t.id * 3) % 150 !== 0 || t.danger > 5 || !g.has(t, "workshop") || g.time < 480) return;
    if (t.res.stone < 330 + (t.bank.stone || 0) || t.res.wood < 330 + (t.bank.wood || 0) || t.res.gold < 260 + (t.bank.gold || 0) || (t.wkGunRest || 0) > g.time) return;
    const own = wkBatteries(g, t);
    if (own.length >= (t.age === 4 ? 2 : 1) || own.some((b) => !b.done)) return;
    const intel = gwIntel(g, t.alliance).b, goals = [];
    for (const id in intel) {
      const r = intel[id];
      if (["hall", "keep", "tower", "battery"].includes(r.kind) || /^wk/.test(r.kind)) goals.push(r);
    }
    for (const w of g.sites) w.owner >= 0 && g.hostile(t.id, w.owner) && goals.push({ x: w.x, z: w.z, kind: "town" });
    const covered = (p) => own.some((b) => $(b, p) < 18 ** 2);
    let anchor = null, best = 0, goal = null;
    for (const p of [t.home, ...g.sites.filter((s) => s.owner >= 0 && g.friendly(t.id, s.owner) && !s.contested)]) {
      if (covered(p)) continue;
      let v = 0, top = null;
      for (const q of goals) {
        const d = Math.sqrt($(p, q));
        d > 17 && d < 33 && (v += q.kind === "keep" || q.kind === "hall" ? 2 : 1.4, top ||= q);
      }
      if (p === t.home) v += t.siegeAlarm > g.time ? 1.6 : g.time > 1000 && own.length === 0 ? 1.1 : 0;
      v > best && (best = v, anchor = p, goal = top);
    }
    if (best < 1) return;
    const site = wkSite(g, t, "battery", anchor, anchor === t.home ? 9 : 5, anchor === t.home ? 18 : 12);
    if (!site || goal && $(site, goal) > 34 ** 2 || g.build(t, "battery", [site], [], true)) t.wkGunRest = Math.round(g.time + 60);
    else t.id || g.log("Steward placed a siege battery.", "Hammer", site.x, site.z);
  }

  // ----- Saved state -----
  function wkClean(g, saved) {
    const num = (v, d = 0) => Number.isFinite(v) ? v : d, list = (v) => Array.isArray(v) ? v : [], s = saved && typeof saved === "object" ? saved : {};
    const team = (v) => Number.isInteger(v) && !!g.teams[v], work = (k) => typeof k === "string" && Object.hasOwn(Me, k) && !!Me[k].wk;
    return {
      lost: list(s.lost).filter((l) => l && team(l.team) && work(l.kind)).slice(-24).map((l) => ({ team: l.team, kind: l.kind, stage: Ie(Math.floor(num(l.stage)), 0, 2), held: Ie(num(l.held), 0, wkHold), again: num(l.again) })),
      shells: list(s.shells).filter((l) => l && team(l.team) && [l.x, l.z, l.x0, l.z0, l.t0, l.at, l.id, l.from].every(Number.isFinite) && gi(l.x, l.z, g.height) && l.at < g.time + 20).slice(-60).map((l) => ({ id: l.id, gun: l.gun ? 1 : 0, team: l.team, from: l.from, x0: l.x0, z0: l.z0, x: l.x, z: l.z, t0: l.t0, at: l.at })),
      seen: list(s.seen).filter((l) => l && Number.isFinite(l.id) && Number.isInteger(l.a) && l.a >= 0 && l.a < g.options.alliances && Number.isFinite(l.until)).slice(-40).map((l) => ({ id: l.id, a: l.a, until: l.until })),
      next: num(s.next), turn: Math.min(g.time, num(s.turn)), ask: num(s.ask), warned: num(s.warned, -999), own: list(s.own).map((v) => num(v, -1)),
      offer: s.offer && work(s.offer.kind) ? { kind: s.offer.kind, at: num(s.offer.at) } : null,
      end: s.end && team(s.end.team) && work(s.end.kind) ? { team: s.end.team, kind: s.end.kind, at: num(s.end.at) } : null,
    };
  }
  gwOn("works", {
    init(g, saved) {
      g.war.works = wkClean(g, saved), g.wkCache = null, g.wkAims = [], g.wkMuster = null, g.wkTurned = null, g.wkFast = null, g.wkLinks = null;
      const num = (v) => Number.isFinite(v) ? v : 0;
      for (const b of g.buildings) if (Me[b.kind].wk) {
        const w = b.wk && typeof b.wk === "object" ? b.wk : {}, gun = Me[b.kind].wk.type;
        b.wk = { paid: gun === "battery" ? 3 : Ie(Math.max(Math.floor(num(w.paid)), Math.ceil(b.progress * 3 - 0.01)), 1, 3), held: Ie(num(w.held), 0, wkHold), cd: num(w.cd), known: 1, since: num(w.since), ...w.hold ? { hold: 1 } : {}, ...w.wait ? { wait: 1 } : {}, ...w.until ? { until: num(w.until) } : {}, ...w.shot ? { shot: num(w.shot) } : {}, shots: num(w.shots), hits: num(w.hits), ...w.last ? { last: num(w.last) } : {}, ...w.aim && Number.isFinite(w.aim.x + w.aim.z) && gi(w.aim.x, w.aim.z, g.height) ? { aim: { x: w.aim.x, z: w.aim.z, id: num(w.aim.id) } } : {} };
        b.max = g.stats(b).hp, b.hp = Math.min(b.hp, b.max);
      }
    },
    tick(g) {
      const s = g.war.works;
      if (s.shells.length) {
        let keep = 0;
        for (const l of s.shells) {
          if (l.at <= g.time + 1e-6) { wkBurst(g, l); continue; }
          l.gun && g.ticks % 5 === 0 && l.at - g.time < 6 && wkDodge(g, l), s.shells[keep++] = l;
        }
        s.shells.length = keep;
      }
      if (s.seen.length) {
        s.seen = s.seen.filter((r) => r.until > g.time && g.get(r.id)?.hp > 0);
        for (const r of s.seen) {
          const b = g.get(r.id), mask = gwMask(g, r.a), h = b.size / 2;
          for (let z = Math.floor(b.z - h); z < b.z + h; z++) for (let x = Math.floor(b.x - h); x < b.x + h; x++) gi(x, z, g.height) && (mask[Le(x, z)] = 1, r.a === 0 && (g.explored[Le(x, z)] = 1));
        }
      }
      // A mustered Host trains twice as fast: the same clock runs a second time.
      if (g.wkFast) for (const t of g.teams) if (g.wkFast[t.id]) for (const b of g.towns[t.id]) {
        const q = b.queue[0];
        q && b.done && b.hp > 0 && q.left > Wt && t.pop + te[q.kind].pop <= t.cap && (q.left -= Wt);
      }
    },
    second(g) {
      const s = g.war.works, own = g.sites.map((w) => w.owner);
      if (g.trial) return;
      own.some((o, i) => o !== s.own[i]) && (s.own.length && (s.turn = g.time), s.own = own);
      if (!wkAll(g).length) return void (g.wkFast = null);
      let fast = null;
      for (const b of wkAll(g)) {
        if (b.hp <= 0) continue;
        const d = Me[b.kind].wk, t = g.teams[b.team];
        if (d.type === "battery") { b.done && wkShoot(g, b); continue; }
        b.wk.known || wkBegun(g, b);
        if (!b.done) { wkPay(g, t, b); continue; }
        if (d.type === "gun") wkShoot(g, b);
        else if (d.type === "crown") { wkClock(g, b); if (g.winner !== null) return; }
        else {
          b.wk.until > g.time && ((fast ||= [])[t.id] = 1);
          t.orders.army && !(b.wk.cd > g.time) && wkCall(g, b) && wkTell(g, b, "Our host gathers at " + wkThe(b) + ".", $t(t) + " calls a host to " + wkThe(b) + ".");
        }
      }
      g.wkFast = fast;
    },
    plan(g, t, first) {
      if (first || g.trial || g.winner !== null) return;
      wkGunner(g, t), wkPlan(g, t);
      // A rival Crown on the clock is an emergency. Everyone marches as soon as troops can form up.
      const aim = wkAim(g, t);
      aim?.wkNow && t.orders.army && t.age >= 2 && t.nextWave > g.time + 14 && (t.nextWave = g.time + 6);
      aim?.wkNow && wkTurn(g, t, aim);
      aim?.wkNow && t.nextRaid < g.time + 40 && (t.nextRaid = g.time + 60);
      aim?.wkNow && t.expedition && t.expedition.deadline > g.time + 10 && (t.expedition.deadline = g.time + 10);
      // Enemies at our own site count as a threat to the town, wherever the site stands.
      const site = wkWorks(g, t)[0];
      if (site && !t.threat && (g.ticks + t.id * 3) % 20 === 0) {
        let near = null, n = 0;
        g.nearby(site, 13, (u) => { u.kind !== "villager" && g.hostile(t.id, u.team) && gwSees(g, t.alliance, u) && (n++, near ||= u); }, false, true, true);
        near && (t.threat = near.id, t.danger = Math.max(t.danger, n), t.alarmAt = g.time);
      }
    },
    think(g, t) {
      if (!t.orders.economy) return;
      const open = wkWorks(g, t).find((b) => !b.done);
      // Keep most of the next stage aside. The army still gets what is left over.
      if (open && open.wk.paid < 3 && !open.wk.wait) {
        const c = wkPrices[open.wk.paid], part = t.danger > 4 ? 0.3 : 0.8;
        t.bank = Se(...ai.map((k) => Math.max(t.bank[k] || 0, Math.round(c[k] * part))));
      }
    },
    stats(g, e, s) {
      if (e.type === "unit") return g.wkFast && g.wkFast[e.team] ? { ...s, speed: s.speed * wkHost.march } : undefined;
      const d = Me[e.kind].wk;
      if (d && d.type !== "battery" && !e.done) return { ...s, hp: Math.round(s.hp * [0.5, 0.75, 1][(e.wk?.paid || 1) - 1]) };
    },
    death(g, e, by) {
      if (e.type !== "building") return;
      if (e.kind === "hall") g.war.works.turn = g.time;
      const d = Me[e.kind].wk;
      d && d.type !== "battery" && g.winner === null && wkWreck(g, e, by);
    },
    captured(g) {
      g.war.works.turn = g.time;
    },
  });
