  // ===== Rivals (key: rival) =====
  // How computer commanders think. They gather, build, train and fight by the player's own rules and know only what
  // their side has seen (gwSees, gwIntel). Difficulty lives in the one table below and changes thinking, never resources.

  // ----- Judging a fight -----
  // Lanchester's square law on what both sides bring: damage per second times health, with counters and armour.
  // near: how much of a unit's paper damage lands in a real melee, measured with tools/rival/arena.mjs.
  var rvNear = { foot: 0.6, bow: 0.9, horse: 0.62, siege: 0.5, support: 0 }, rvOrs = Object.create(null), rvCache = new WeakMap();
  // A company that is remembered but out of sight is counted as ordinary troops of its role and age.
  var rvTypical = { foot: ["", "militia", "swordsman", "guard", "champion"], spear: ["", "spearman", "pikeman", "halberdier", "halberdier"], shock: ["", "axeman", "raider", "mauler", "vanguard"], bow: ["", "archer", "crossbow", "longbow", "arbalest"], horse: ["", "scout", "rider", "knight", "cataphract"], siege: ["", "scorpion", "scorpion", "mangonel", "trebuchet"], support: ["", "monk", "monk", "monk", "abbot"], worker: ["", "villager", "villager", "villager", "villager"] };
  function rvCount(a, b) {
    const k = a + ">" + b;
    return rvOrs[k] ??= Or(te[a], te[b]);
  }
  // force: { hp, kinds: { kind: { n, hp, damage, armor, missile, interval, range } }, fire: flat damage per second from walls }
  function rvForce() {
    return { hp: 0, n: 0, fire: 0, kinds: Object.create(null) };
  }
  function rvEnlist(g, f, u) {
    const s = g.stats(u), k = f.kinds[u.kind] ??= { n: 0, hp: 0, damage: s.damage, armor: s.armor, missile: s.missile, interval: s.interval, range: s.range, speed: s.speed };
    k.n++, k.hp += u.hp, f.hp += u.hp, f.n++;
    return f;
  }
  function rvRecall(f, role, n, age) {
    const kind = rvTypical[role]?.[Math.max(1, Math.min(4, age || 1))] || "militia", d = te[kind], k = f.kinds[kind] ??= { n: 0, hp: 0, damage: d.damage, armor: d.armor, missile: Ag(d), interval: d.interval, range: d.range, speed: d.speed };
    k.n += n, k.hp += n * d.hp, f.hp += n * d.hp, f.n += n;
    return f;
  }
  function rvFort(g, f, b) {
    const s = g.stats(b), seats = b.seats?.length || 0;
    f.fire += (s.arrows * s.damage + seats * 11) / s.interval * 0.8 + (b.upgrade && hn[b.upgrade].range ? hn[b.upgrade].damage / hn[b.upgrade].interval * 1.4 : 0);
    return f;
  }
  function rvDamage(a, b) {
    let sum = a.fire;
    for (const x in a.kinds) {
      const u = a.kinds[x], d = te[x], w = rvNear[gwRole(x) === "bow" ? "bow" : gwRole(x) === "spear" || gwRole(x) === "shock" ? "foot" : gwRole(x)] ?? 0;
      if (!w || !u.damage) continue;
      let hit = 0;
      if (b.hp > 0) for (const y in b.kinds) {
        const v = b.kinds[y], far = u.range > 2, arm = (far ? v.missile : v.armor) * (d.role === "Siege" ? 0 : d.pierce ? 0.3 : 1);
        hit += Math.max(1, u.damage * rvCount(x, y) - arm) * v.hp / b.hp * (d.splash ? 1.8 : 1);
      } else hit = u.damage;
      sum += u.n * w * hit / u.interval;
    }
    return sum;
  }
  // How a and b compare: above 1 means a should win, with about sqrt(1 - 1/odds^2) of it left standing.
  function rvOdds(a, b) {
    if (a.hp <= 0) return 0;
    if (b.hp <= 0 && b.fire <= 0) return 9;
    const ab = rvDamage(a, b) * a.hp, ba = rvDamage(b, a) * Math.max(b.hp, b.fire * 26);
    return Math.min(9, Math.sqrt(ab / Math.max(1, ba)));
  }

  // ----- Difficulty: one table, thinking only -----
  // plan: seconds between decisions. react: seconds before a change in the field sinks in. scout: seconds between scouting
  // rides. fresh: age in seconds at which a report stops being trusted. error: how far a strength estimate can be off.
  // bold: strength needed, in its own estimate, to march. leave: odds at which it breaks off a fight. stall: share of a column
  // that must still stand for an attack to go on. fronts: columns at once.
  // raid: seconds between raids, raiders: riders in one. adapt: how fully training answers what was seen.
  // workers, field (companies of six), mass (smallest main army): by age. sites: most buildings of one troop type.
  var rvSkill = {
    peace: { plan: 12, react: 6, scout: 1e9, fresh: 200, error: 0.4, bold: 9, leave: 0.8, stall: 0.7, fronts: 0, raid: 1e9, raiders: 0, adapt: 0.3, workers: [0, 14, 18, 24, 28], field: [0, 0, 1, 2, 3], mass: [0, 99, 99, 99, 99], sites: 1, open: 1e9, rest: 120 },
    easy: { plan: 14, react: 7, scout: 200, fresh: 240, error: 0.45, bold: 0.9, leave: 0.45, stall: 0.3, fronts: 1, raid: 230, raiders: 3, adapt: 0.25, workers: [0, 15, 19, 24, 29], field: [0, 1, 2, 3, 5], mass: [0, 8, 8, 11, 15], sites: 1, open: 400, rest: 130 },
    normal: { plan: 6, react: 2, scout: 90, fresh: 110, error: 0.2, bold: 1.08, leave: 0.62, stall: 0.5, fronts: 1, raid: 130, raiders: 4, adapt: 0.8, workers: [0, 18, 25, 33, 43], field: [0, 1, 3, 5, 10], mass: [0, 10, 11, 17, 26], sites: 3, open: 250, rest: 75 },
    hard: { plan: 3, react: 1, scout: 60, fresh: 80, error: 0.08, bold: 1.15, leave: 0.68, stall: 0.58, fronts: 2, raid: 90, raiders: 6, adapt: 1, workers: [0, 21, 28, 34, 52], field: [0, 1, 3, 6, 14], mass: [0, 10, 12, 18, 28], sites: 4, open: 200, rest: 55 },
  };
  // The Steward always thinks at the highest level. The player's allies get the match's own level, never less than normal.
  function rvLevel(t, mode) {
    return !t.id ? "hard" : t.alliance === 0 && mode !== "hard" ? "normal" : Object.hasOwn(rvSkill, mode) ? mode : "normal";
  }
  function rvOf(g, t) {
    return rvSkill[rvLevel(t, g.options.mode)];
  }

  // ----- Economy and army size, the same rule for every commander -----
  // Bigger land feeds a bigger realm.
  function rvLand(g) {
    return g.options.worldSize === "grand" ? 1.3 : g.options.worldSize ? 1.18 : 1;
  }
  function rvWorkers(g, t) {
    return Math.floor(rvOf(g, t).workers[t.age] * rvLand(g));
  }
  function rvSpare(t, k) {
    return t.res[k] - (t.bank?.[k] || 0);
  }
  // Companies grow while the stores are full and keep their number through a shortage, so stock becomes soldiers.
  function rvQuota(g, t, counts) {
    if (g.trial || t.policy.army === "muster" || g.options.road && t.age >= 3) return counts;
    const s = rvOf(g, t), campaign = t.policy.army === "campaign", most = Math.min(rdMax(g.options, "field"), Math.ceil(s.field[t.age] * rvLand(g) * (campaign ? 1 : 0.6)));
    if (most <= counts.field) return t.id ? (counts.field = Math.min(counts.field, Math.max(1, most)), counts) : counts;
    let n = 0;
    for (const u of g.armies[t.id]) u.squad?.startsWith("field") && n++;
    const full = rvSpare(t, "food") > 150 && rvSpare(t, "wood") + rvSpare(t, "gold") > 260;
    counts.field = Math.max(counts.field, Math.min(most, Math.ceil(n / 6) + (full ? 2 : 0)));
    return counts;
  }
  // A second, third and fourth training building once the first ones are busy and there is wood and work for more.
  function rvSites(g, t, kind, base, jobs) {
    if (g.trial || g.options.road && t.age >= 3 || t.age < 2 || jobs < 5 || t.danger > 3 || !["barracks", "range", "stable", "workshop"].includes(kind)) return base;
    const own = g.towns[t.id].filter((b) => b.kind === kind && b.hp > 0);
    if (!own.length || own.some((b) => !b.done || !b.queue.length) || rvSpare(t, "wood") < 210 || rvSpare(t, "food") < 120) return base;
    return Math.max(base, Math.min(rvOf(g, t).sites, kind === "workshop" ? 2 : [0, 1, 1, 2, 4][t.age], own.length + 1));
  }
  // Is he putting stores aside for the next age right now?
  function rvSaving(t) {
    return t.age < 4 && (t.bank?.food || 0) > 300 && (t.bank.gold || 0) > 50;
  }
  // Raid savings for more troops only when the men at home cannot deal with what is seen near the walls.
  var rvPressing = new WeakMap();
  function rvPressed(g, t) {
    if (t.danger < 5 && !(t.guns?.length > 1)) return false;
    if (g.trial) return true;
    let c = rvPressing.get(t);
    if (!c || g.time - c.at > 1.5 || c.at > g.time) {
      const l = rvLocal(g, t.alliance, t.home, 24);
      rvPressing.set(t, c = { at: g.time, on: l.odds < 1.5 || (g.get(t.hall)?.hp || 0) < (g.get(t.hall)?.max || 1) * 0.6 });
    }
    return c.on;
  }
  // The player is asked to choose a landmark: its price stays aside for a minute, so the Steward does not spend it meanwhile.
  var rvAskedAge = new WeakMap();
  function rvHoldPrice(g, t) {
    let c = rvAskedAge.get(t);
    c && c.age === t.age && c.at <= g.time || rvAskedAge.set(t, c = { age: t.age, at: g.time });
    return g.time - c.at < 60;
  }
  // On the planned lot, or on any safe free ground near the Hall when the town has no lot for it. The same search for every side.
  function rvKeepNow(g, t) {
    if (g.time < (t.sleep.keep || 0) || g.time < t.canBuildAt || !il(t, lcCosts(g, t, "keep").each, 0)) return false;
    return ld(g, t, "keep", 0, py(g, t, "keep") || (t.lc ? lcFindSpace(g, t, "keep") : null));
  }
  // The last age needs a Citadel. One claimed far away can be taken again, so a careful commander starts his own in time:
  // as soon as the claimed one is contested or lost, or when there is stone to spare.
  function rvOwnKeep(g, t) {
    if (g.trial || g.options.road || t.age !== 3 || !t.orders.economy) return;
    const list = g.towns[t.id].filter((b) => b.kind === "keep" && b.hp > 0);
    if (list.some((b) => $(b, t.home) < 34 ** 2)) return;
    const far = list.map((b) => g.sites.find((p) => p.fort === b.id)).find(Boolean);
    (!far || far.contested || far.claimant >= 0 || t.res.stone > 400) && rvKeepNow(g, t);
  }
  // Without any Citadel there is no last age. Its price is put aside before more research and more soldiers eat it.
  function rvKeepFirst(g, t) {
    if (g.trial || g.options.road || t.age !== 3 || !t.orders.economy || t.tech.length < 4 || g.towns[t.id].some((b) => b.kind === "keep" && b.hp > 0)) return false;
    if (rvKeepNow(g, t)) return true;
    return t.bank = { ...Se(), ...lcCosts(g, t, "keep").each }, t.report.research = "Saving for a Citadel", true;
  }
  // Houses wait while the wood is promised to the next age.
  function rvRoom(g, t) {
    if (t.age > 1 && rvSaving(t) && rvSpare(t, "wood") < 55) return -1;
    return t.age >= 4 ? 16 : t.age === 3 ? 12 : t.age === 2 ? 8 : 5;
  }
  // Go up as soon as it is paid for, unless the home is under attack or a clearly larger army was seen a moment ago.
  function rvAdvance(g, t) {
    const m = rvMind(g, t), n = g.armies[t.id].length;
    if (t.danger >= 5) return false;
    for (const f of g.opponents(t)) {
      const k = m.know[f.id];
      if (k && g.time - k.at < 45 && k.n > 10 && k.n > n * 1.7) return g.time - (m.held ??= g.time) > 90;
    }
    return m.held = undefined, true;
  }

  // ----- Warlords -----
  // mix: what this commander likes to field. eager: how soon it marches. raids: how much it rides out. wide: how far it
  // swings around known towers. landmarks: first or second choice in Feudal, Castle and Imperial.
  var rvLords = {
    vale: { name: "Isolde Hartmoor", title: "Warden of the Long Yew", mix: { bow: 1.5, spear: 1.2, foot: 0.9, horse: 0.7, shock: 0.5 }, eager: 0.95, raids: 0.8, wide: 1.2, landmarks: [0, 0, 1], creed: "Long bows, patient lines" },
    fjord: { name: "Ragna Ironwake", title: "Jarl of the Grey Oars", mix: { shock: 1.6, foot: 1.3, bow: 0.6, horse: 0.6, spear: 0.7 }, eager: 1.12, raids: 1.2, wide: 0.7, landmarks: [1, 1, 0], creed: "Axes first, talk later" },
    dune: { name: "Safiya al-Rihan", title: "Mistress of the Nine Wells", mix: { horse: 1.9, bow: 1, spear: 0.6, foot: 0.6, shock: 0.5 }, eager: 1.05, raids: 1.5, wide: 1.4, landmarks: [1, 1, 1], creed: "Strike where the wells are" },
    jade: { name: "Wen Guozhi", title: "Keeper of the Ninth Gate", mix: { bow: 1.2, foot: 0.9, shock: 1, spear: 1, horse: 0.6 }, eager: 0.92, raids: 0.7, wide: 1, landmarks: [0, 1, 0], creed: "Engines settle arguments" },
    japan: { name: "Takeda Shiori", title: "Blade of the Autumn Court", mix: { shock: 1.4, spear: 1.1, bow: 1.2, foot: 0.7, horse: 0.6 }, eager: 1.05, raids: 1, wide: 1, landmarks: [1, 0, 0], creed: "One clean stroke" },
    france: { name: "Aldric de Montferre", title: "Constable of the White Lilies", mix: { horse: 1.9, foot: 1, spear: 0.6, bow: 0.8, shock: 0.4 }, eager: 1.08, raids: 1.3, wide: 1.1, landmarks: [0, 0, 1], creed: "The charge decides" },
    spain: { name: "Beatriz Valcárcel", title: "Captain-General of the Coast", mix: { bow: 1.3, foot: 1.2, horse: 0.9, spear: 0.7, shock: 0.6 }, eager: 1, raids: 1, wide: 1, landmarks: [1, 1, 0], creed: "Powder and drill" },
    rome: { name: "Leontia Drakos", title: "Strategos of the Chain", mix: { foot: 1.5, spear: 1.1, bow: 0.9, horse: 0.8, shock: 0.4 }, eager: 0.95, raids: 0.7, wide: 1.2, landmarks: [1, 1, 1], creed: "Hold, then advance" },
  };
  function rvLord(t) {
    return rvLords[t?.faction] || rvLords.vale;
  }
  // The landmark a warlord builds in each age: a choice of character instead of a dice roll.
  function rvRoll(faction) {
    return (rvLords[faction] || rvLords.vale).landmarks.reduce((n, b, i) => n | b << i, 0);
  }

  // ----- The right troops -----
  // What the enemies of t are known to field, by role: seen lately, plus whatever did the most damage to t's own men.
  function rvFaced(g, t) {
    const m = rvMind(g, t), out = {};
    let sum = 0;
    for (const f of g.opponents(t)) {
      const k = m.know[f.id];
      if (!k) continue;
      const w = f.id === m.target ? 1 : 0.4;
      for (const r in k.roles) out[r] = (out[r] || 0) + k.roles[r] * w, sum += k.roles[r] * w;
      let hurt = 0;
      for (const r in k.hurt) hurt += k.hurt[r];
      if (hurt > 60) for (const r in k.hurt) out[r] = (out[r] || 0) + k.hurt[r] / hurt * 8 * w, sum += k.hurt[r] / hurt * 8 * w;
    }
    return { roles: out, sum };
  }
  var rvPlain = { foot: 3, spear: 2, shock: 1.5, bow: 3, horse: 2 };
  // Every troop type this realm can train now, best first: worth against what was seen, for its price, in this lord's taste.
  function rvRank(g, t) {
    let c = rvCache.get(t);
    if (c && g.time - c.at < 6 && c.at <= g.time && c.age === t.age && c.g === g) return c;
    const s = rvOf(g, t), faced = rvFaced(g, t), sure = Math.min(1, faced.sum / 8) * s.adapt, mix = rvLord(t).mix, foe = rvForce(), list = [];
    for (const r in rvPlain) {
      const n = rvPlain[r] / 11.5 * (1 - sure) * 20 + (faced.sum ? (faced.roles[r] || 0) / faced.sum : 0) * sure * 20;
      n > 0 && rvRecall(foe, r, n, t.age);
    }
    for (const kind in te) {
      const d = te[kind], role = gwRole(kind);
      if (!d.damage || ["worker", "siege", "support"].includes(role) || kind === "guildCart" || lcRequired(t, d) > t.age || !lcAllows(t, d) || d.vision >= 13 && !d.mounted) continue;
      const own = rvRecallKind(rvForce(), kind, 20), out = rvDamage(own, foe), back = rvDamage(foe, own), cost = g.unitCost(t, kind), price = cost.food + cost.wood * 0.95 + cost.gold * 1.2 + cost.stone;
      list.push({ kind, role, site: d.site, worth: Math.sqrt(out * own.hp / Math.max(1, back)) / Math.sqrt(price + 25 * d.pop) * (0.62 + 0.38 * (mix[role] || 1)) * (Ht[t.faction].unique.includes(kind) ? 1.12 : 1) * (lcPrefer(t).includes(kind) ? 1.12 : 1) });
    }
    list.sort((a, b) => b.worth - a.worth);
    const best = {}, want = {};
    let sum = 0;
    for (const x of list) best[x.role] ??= x.worth;
    const top = list[0]?.worth || 1;
    // The better a role answers what was seen, the larger its share. No role ever takes the whole army.
    for (const r in best) want[r] = (mix[r] || 0.5) * (best[r] / top) ** (1.5 + 2.5 * s.adapt), sum += want[r];
    for (const r in want) want[r] = Math.min(0.55, want[r] / sum);
    c = { at: g.time, age: t.age, g, list, want };
    return rvCache.set(t, c), c;
  }
  function rvRecallKind(f, kind, n) {
    const d = te[kind];
    f.kinds[kind] = { n, hp: n * d.hp, damage: d.damage, armor: d.armor, missile: Ag(d), interval: d.interval, range: d.range, speed: d.speed }, f.hp += n * d.hp, f.n += n;
    return f;
  }
  // Troop types in the order this commander wants the next recruit, the most missing role first.
  function rvRecruits(g, t) {
    const { list, want } = rvRank(g, t), have = {}, out = [];
    let n = 1;
    for (const u of g.armies[t.id]) have[gwRole(u.kind)] = (have[gwRole(u.kind)] || 0) + 1, n++;
    for (const b of g.towns[t.id]) for (const q of b.queue) q.kind !== "villager" && (have[gwRole(q.kind)] = (have[gwRole(q.kind)] || 0) + 1, n++);
    const gap = {};
    for (const r in want) gap[r] = want[r] - (have[r] || 0) / n;
    const roles = Object.keys(gap).sort((a, b) => gap[b] - gap[a]);
    // Two good types per role keep the ranks varied without diluting them.
    for (const r of roles) out.push(...list.filter((x) => x.role === r).slice(0, 2 + t.planIndex % 2).map((x) => x.kind));
    return out;
  }

  // ----- What a commander remembers: g.war.rival, plain JSON -----
  // t[id] = { stance, since, target, next, ops, know: { enemy: { n, roles, hurt, at } }, eco, lost, ... }
  function rvFresh(t) {
    return { stance: "build", since: 0, target: -1, next: 0, op: 0, ops: [], know: {}, eco: [], lost: [], rest: 0, raidAt: 0, rideAt: 0, mainAt: 0, ridden: 0, back: null, stat: { main: 0, second: 0, raid: 0, prey: 0, scout: 0, relief: 0, withdrawn: 0, returned: 0, sent: 0, fell: 0, won: 0 } };
  }
  function rvMind(g, t) {
    const w = g.war.rival ??= { t: {}, side: [], said: -99, words: {} };
    return w.t[t.id] ??= rvFresh(t);
  }
  var rvDuty = new WeakMap();
  function rvOn(u) {
    return rvDuty.has(u);
  }
  function rvTake(op, u) {
    rvDuty.set(u, op.id), op.ids.includes(u.id) || op.ids.push(u.id);
  }
  function rvFree(g, u, stay = false) {
    if (!rvDuty.has(u)) return;
    rvDuty.delete(u), stay || u.manual || u.post || u.climb || g.idle(u);
  }
  function rvTroops(g, t, op) {
    const us = [];
    for (const id of op.ids) {
      const u = g.get(id);
      u && u.hp > 0 && u.team === t.id && !u.manual && !u.post && rvDuty.get(u) === op.id ? us.push(u) : u && rvDuty.get(u) === op.id && rvDuty.delete(u);
    }
    op.ids.length !== us.length && (op.ids = us.map((u) => u.id));
    return us;
  }
  var rvFlat = (a, b) => Math.sqrt($(a, b)), rvEco = ["farm", "mill", "camp", "mine", "market", "house"], rvWalls = ["tower", "keep", "hall"];
  function rvLearn(g, t, m, s) {
    const a = t.alliance, intel = gwIntel(g, a), now = g.time;
    for (const f of g.teams) {
      if (f.alliance === a || f.id < 0) continue;
      if (f.out) { delete m.know[f.id]; continue; }
      const k = m.know[f.id] ??= { n: 0, roles: {}, hurt: {}, at: -999 };
      let n = 0;
      const roles = {};
      for (const h of intel.h) if (h.team === f.id && now - h.at <= 30) n += h.n, roles[h.role] = (roles[h.role] || 0) + h.n, k.at = Math.max(k.at, h.at);
      k.n = Math.max(n, k.n * 0.996);
      for (const r in k.roles) k.roles[r] *= 0.992, k.roles[r] < 0.2 && delete k.roles[r];
      for (const r in roles) k.roles[r] = Math.max(k.roles[r] || 0, roles[r]);
      for (const r in k.hurt) k.hurt[r] *= 0.997, k.hurt[r] < 4 && delete k.hurt[r];
    }
    m.lost = m.lost.filter((l) => now - l.at < 300).slice(-8);
    // Working villagers and outlying buildings that were seen: the places a raid can hurt.
    if (Math.floor(now) % 3 === t.id % 3) {
      const mask = gwMask(g, a);
      m.eco = m.eco.filter((e) => now - e.at < 260 && !mask[Le(e.x, e.z)] && !g.teams[e.team]?.out);
      for (const f of g.opponents(t)) for (const w of g.workers[f.id]) {
        if (w.hp <= 0 || w.post || w.order !== "gather" && w.order !== "build" || !mask[Le(w.x, w.z)]) continue;
        const e = m.eco.find((e) => e.team === f.id && $(e, w) < 36);
        e ? e.at === Math.floor(now) ? e.n++ : (e.n = 1, e.at = Math.floor(now), e.x = Math.round(w.x), e.z = Math.round(w.z)) : m.eco.length < 24 && m.eco.push({ x: Math.round(w.x), z: Math.round(w.z), n: 1, team: f.id, at: Math.floor(now) });
      }
    }
  }
  // Walls that can shoot at p, from memory. Damage is read from the building only while it is in sight.
  function rvGuns(g, a, p, foe, extra = 2.5) {
    const intel = gwIntel(g, a);
    let n = 0;
    for (const id in intel.b) {
      const r = intel.b[id];
      if (!rvWalls.includes(r.kind) || g.teams[r.team]?.out) continue;
      const reach = (Me[r.kind].range || 6) + r.size / 2 + extra + 2;
      if ($(r, p) > reach * reach) continue;
      const b = g.get(Number(id));
      n++, foe && (b && gwSees(g, a, b) ? b.done && rvFort(g, foe, b) : foe.fire += (r.kind === "keep" ? 4 * 11 : Me[r.kind].damage) / 1.8 * 0.8);
    }
    return n;
  }
  function rvAge(g, a, team) {
    return gwIntel(g, a).t[team]?.age || Math.max(1, Math.min(4, 1 + Math.floor(g.time / 300)));
  }
  // Both sides near a point as alliance a sees it: everything of its own, enemies in view, and reports not yet stale.
  function rvLocal(g, a, p, r, fresh = 25, own = null) {
    const us = rvForce(), foe = rvForce(), mask = gwMask(g, a), mounted = [0];
    g.nearby({ x: p.x, z: p.z, team: -9 }, r, (e) => {
      if (e.kind === "villager" || e.kind === "guildCart" || e.hp <= 0) return;
      if (g.teams[e.team]?.alliance === a) return e.type === "building" ? e.done && Me[e.kind].damage && $(e, p) < (g.stats(e).range + 4) ** 2 && rvFort(g, us, e) : own || rvEnlist(g, us, e);
      e.type === "unit" && mask[Le(e.x, e.z)] && (rvEnlist(g, foe, e), te[e.kind].mounted && mounted[0]++);
    }, true, true);
    if (own) for (const u of own) rvEnlist(g, us, u);
    const seen = foe.n;
    for (const h of gwIntel(g, a).h) g.time - h.at > 1 && g.time - h.at < fresh && $(h, p) < (r + 5) ** 2 && !mask[Le(h.x, h.z)] && rvRecall(foe, h.role, h.n, rvAge(g, a, h.team));
    const guns = rvGuns(g, a, p, foe);
    return { us, foe, seen, guns, riders: mounted[0] / Math.max(1, seen), odds: rvOdds(us, foe) };
  }
  // For other systems: what alliance `side` believes about strength around a point. odds > 1 means it is the stronger.
  function rvPower(g, side, x, z, r = 14) {
    const l = rvLocal(g, side, { x, z }, r), own = Math.sqrt(rvDamage(l.us, l.foe) * l.us.hp), foe = Math.sqrt(rvDamage(l.foe, l.us) * l.foe.hp);
    return { own, foe, odds: l.odds, men: l.us.n, seen: l.foe.n };
  }
  // An estimate is never exact. The slip changes slowly, so a commander is wrong for a while instead of trembling.
  function rvSlip(g, t, s, salt) {
    return 1 + s.error * (qu(t.id * 71 + salt, Math.floor(g.time / 20)) * 2 - 1);
  }

  // ----- Columns in the field -----
  // op = { id, kind: main second feint raid scout relief heal, phase: march hold strike back regroup, ids, team, aim: { what, x, z, b },
  //        stage, rally, at, go, bad, round }
  function rvOpen(g, t, p, unit, reach = 9) {
    const r = g.nav.region(unit, t.id);
    return g.nav.open({ x: Ie(p.x, 2, roadW - 2), z: Ie(p.z, 2, g.height - 2) }, t.id, reach, (q) => g.nav.region(q, t.id) === r && g.nav.fits(q.x, q.z, t.id, 0.44));
  }
  // Known towers and Citadels as danger circles for the route search, except those at the goal itself.
  // Riders on a raid also keep clear of halls and of companies seen lately.
  function rvHazards(g, t, goal, near = 13, shy = false) {
    const out = {}, intel = gwIntel(g, t.alliance), b = intel.b;
    if (shy) {
      for (const f of g.opponents(t)) $(f.home, goal) > 100 && (out["h" + f.id] = { x: f.home.x, z: f.home.z, radius: Math.min(15, rvFlat(f.home, goal) - 4), at: g.time, team: f.id });
      for (const [i, h] of intel.h.entries()) g.time - h.at < 25 && h.n > 2 && $(h, goal) > 81 && (out["c" + i] = { x: h.x, z: h.z, radius: 10, at: g.time, team: h.team });
    }
    for (const id in b) {
      const r = b[id];
      if ((r.kind === "tower" || r.kind === "keep") && !g.teams[r.team]?.out && $(r, goal) > near * near) out[id] = { x: r.x, z: r.z, radius: r.kind === "keep" ? 13 : 11, at: g.time, team: r.team };
    }
    return out;
  }
  // The road to a staging point in legs of about twenty tiles. At each stop the column closes up again.
  function rvLegs(g, t, us, p, shy = false) {
    const from = Mi(us), u = rn(us, from), risk = rvHazards(g, t, p, 13, shy), path = g.nav.route(u, p, 0.9, t.id, false, Object.keys(risk).length ? risk : null, 0.44, true) || [], out = [];
    let way = 0, last = u, left = 0;
    for (const q of path) left += rvFlat(last, q), last = q;
    last = u;
    for (const q of path) if (way += rvFlat(last, q), left -= rvFlat(last, q), last = q, way > (shy ? 12 : 20) && left > 11) out.push({ x: q.x, z: q.z }), way = 0;
    return out.push({ x: p.x, z: p.z }), out;
  }
  // Riders, foot and engines go as their own blocks. Big blocks are split, so bridges stay passable.
  function rvWalk(g, t, us, p, how = "march", opt = {}) {
    const engines = us.filter((u) => te[u.kind].role === "Siege"), riders = us.filter((u) => te[u.kind].mounted && !te[u.kind].large), rest = us.filter((u) => !engines.includes(u) && !riders.includes(u)), from = Mi(us), dx = p.x - from.x, dz = p.z - from.z, len = Math.hypot(dx, dz) || 1;
    const risk = len > 14 ? rvHazards(g, t, p) : {}, forts = Object.keys(risk).length ? risk : null;
    let any = false;
    const send = (list, back, side, shape) => {
      for (let i = 0, n = Math.ceil(list.length / 30); i < n; i++) {
        const part = list.filter((_, j) => j % n === i), off = side + (i - (n - 1) / 2) * 7, q = rvOpen(g, t, { x: p.x - dx / len * back - dz / len * off, z: p.z - dz / len * back + dx / len * off }, part[0]) || rvOpen(g, t, p, part[0], 14);
        q && g.formation(part, q, how, false, { shape: list.length > 2 ? shape : void 0, tactic: opt.tactic || "", mission: opt.mission || 0, ...how !== "guard" && forts ? { forts } : {}, ...how === "guard" ? { angle: opt.angle } : {} }) && (any = true);
      }
    };
    send(rest, 0, 0, how === "guard" ? "line" : "block"), send(riders, rest.length ? 1 : 0, rest.length ? 6 : 0, "wedge"), send(engines, 5, 0, "loose");
    // Riders keep the pace of the foot, or they would arrive first and die alone.
    if (rest.length && how !== "move" && !opt.fast) for (const u of riders) u.pace = 1.9;
    return any;
  }
  // A way in: a point on a ring around the aim that avoids known walls, places where men were lost and seen companies.
  function rvApproach(g, t, m, aim, us, ring, avoid = null) {
    const a = t.alliance, intel = gwIntel(g, a), from = Mi(us), base = Math.atan2(from.z - aim.z, from.x - aim.x), wide = rvLord(t).wide;
    let best = null, low = 1 / 0;
    for (let i = 0; i < 13; i++) {
      const turn = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * Math.PI / 9, w = base + turn, p = rvOpen(g, t, { x: aim.x + Math.cos(w) * ring, z: aim.z + Math.sin(w) * ring }, us[0], 4);
      if (!p || $(p, aim) < (ring * 0.72) ** 2) continue;
      let cost = Math.abs(turn) * 9 / wide;
      for (const id in intel.b) {
        const b = intel.b[id];
        if (!rvWalls.includes(b.kind) || b.kind === "hall") continue;
        const d = rvFlat(b, p), reach = (Me[b.kind].range || 6) + 5;
        d < reach && (cost += 40 * wide), cost += Math.max(0, reach + 2 - rvOff(p, aim, b)) * 2.4 * wide;
      }
      for (const l of m.lost) cost += Math.max(0, 15 - rvFlat(l, p)) * 1.6;
      for (const h of intel.h) g.time - h.at < 40 && (cost += Math.max(0, 14 - rvFlat(h, p)) * h.n * 0.12);
      if (avoid) cost += Math.max(0, 1.25 - Math.abs(Math.atan2(Math.sin(w - avoid), Math.cos(w - avoid)))) * 40;
      cost < low && (low = cost, best = p);
    }
    return best;
  }
  // Distance of b from the straight line p to q.
  function rvOff(p, q, b) {
    const dx = q.x - p.x, dz = q.z - p.z, k = Ie(((b.x - p.x) * dx + (b.z - p.z) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    return Math.hypot(b.x - p.x - dx * k, b.z - p.z - dz * k);
  }
  function rvPace(g, us) {
    let v = 9;
    for (const u of us) v = Math.min(v, g.stats(u).speed);
    return Math.max(0.9, v) * 0.84;
  }
  // A building a commander may give orders about: in view now, or remembered and not known to be gone.
  function rvKnown(g, t, id) {
    const b = id && g.get(id);
    return b && b.type === "building" && b.hp > 0 && g.hostile(t.id, b.team) && (gwSees(g, t.alliance, b) || gwIntel(g, t.alliance).b[id]) ? b : null;
  }
  function rvSend(g, t, m, kind, us, aim, stage, go = 0) {
    const op = { id: ++m.op, kind, phase: "march", ids: [], team: aim.team, aim, stage, rally: null, at: g.time, born: g.time, go, bad: 0, n0: us.length, round: 0, tries: 0, took: 0, gave: 0, allTook: 0, allGave: 0, eta: rvFlat(Mi(us), stage || aim) * 1.25 / rvPace(g, us) + 6 };
    for (const u of us) g.idle(u), rvTake(op, u);
    if ((kind === "main" || kind === "second") && stage) op.legs = rvLegs(g, t, us, stage), op.leg = g.time;
    if (kind === "raid" || kind === "feint") op.legs = rvLegs(g, t, us, stage || aim, true), op.leg = g.time;
    if (!rvWalk(g, t, us, op.legs?.[0] || stage || aim, kind === "scout" || kind === "raid" || kind === "feint" ? "move" : "march")) {
      for (const u of us) rvFree(g, u);
      return null;
    }
    return m.ops.push(op), m.stat[kind] = (m.stat[kind] || 0) + 1, m.stat.sent += us.length, op;
  }
  // Where a beaten column gathers: the nearest own stronghold on the way home, or the home front.
  function rvRally(g, t, us) {
    const c = Mi(us), foes = gwIntel(g, t.alliance).h.filter((h) => g.time - h.at < 20);
    let best = null, low = 1 / 0;
    for (const p of g.teams) if (!p.out && p.alliance === t.alliance) for (const b of g.towns[p.id]) {
      if (!b.done || !["hall", "keep", "tower", "abbey"].includes(b.kind) || b.kind !== "abbey" && !Me[b.kind].damage || p !== t && b.kind !== "hall") continue;
      const d = rvFlat(b, c);
      if (d < 7 || foes.some((h) => $(h, b) < 15 ** 2) || rvFlat(b, t.home) > rvFlat(c, t.home) + 4) continue;
      const cost = d - (b.kind === "abbey" ? 14 : 0) - (b.kind === "keep" ? 5 : 0);
      cost < low && (low = cost, best = b);
    }
    best ||= { ...t.home, size: 6 };
    const dx = c.x - best.x, dz = c.z - best.z, len = Math.hypot(dx, dz) || 1, r = best.size / 2 + (best.kind === "abbey" ? 2.4 : 3.5);
    return rvOpen(g, t, { x: best.x + dx / len * r, z: best.z + dz / len * r }, us[0]) || { x: t.home.x, z: t.home.z + 4 * t.home.sign };
  }
  // Break off: engines first, a rear guard buys the time, everybody else walks. Nobody is left behind to die for nothing.
  function rvBack(g, t, m, s, op, us, why, w) {
    op.phase = "back", op.at = g.time, op.why = why, op.bad = 0, op.rear = [];
    const c = w?.c || Mi(us), engines = us.filter((u) => te[u.kind].role === "Siege");
    op.rally = rvRally(g, t, us);
    if (why !== "home") {
      m.lost.push({ x: Math.round(c.x), z: Math.round(c.z), at: Math.round(g.time) });
      ["main", "second"].includes(op.kind) && (m.rest = g.time + s.rest);
    }
    let go = us;
    if (w && w.seen > 2 && us.length > 7 && w.near) {
      const horse = us.filter((u) => te[u.kind].mounted && te[u.kind].range < 2 && u.hp > u.max * 0.5 && $(u, c) < 144), foot = us.filter((u) => ["foot", "spear", "shock"].includes(gwRole(u.kind)) && u.hp > u.max * 0.6 && $(u, c) < 144);
      const pool = w.riders < 0.4 && horse.length > 2 ? horse : foot, rear = pool.sort((a, b) => b.hp - a.hp).slice(0, Math.min(8, Math.ceil(us.length * (engines.length ? 0.26 : 0.18))));
      if (rear.length > 1) {
        op.rear = rear.map((u) => u.id), op.until = g.time + (engines.length ? 9 : 5), go = us.filter((u) => !rear.includes(u));
        const dx = op.rally.x - c.x, dz = op.rally.z - c.z, len = Math.hypot(dx, dz) || 1, q = rvOpen(g, t, { x: c.x + dx / len * 2.5, z: c.z + dz / len * 2.5 }, rear[0], 4);
        q && g.formation(rear, q, "guard", false, { shape: "line", angle: Math.atan2(-dx, -dz) });
      }
    }
    // Several short blocks leave faster than one large one that first has to turn around.
    for (const u of go) u.mission = 0;
    rvWalk(g, t, go, op.rally, why === "home" ? "march" : "move", { fast: true });
    if (why !== "home" && why !== "done") m.stat.withdrawn++, op.kind !== "raid" && op.kind !== "scout" && op.kind !== "feint" && (m.back = { at: g.time, team: op.team, by: w?.guns && !w?.seen ? "wall" : w?.by || "", arms: op.arms || {}, n: us.length, sent: op.n0, round: op.round + 1, x: Math.round(c.x), z: Math.round(c.z) });
  }
  function rvEnd(g, t, m, op) {
    for (const u of rvTroops(g, t, op)) rvFree(g, u);
    op.phase = "over";
  }
  // The state of a column: who is with the body, who stands against it, and whether steel has crossed.
  function rvWeigh(g, t, s, op, us) {
    let c = Mi(us);
    // The body is where most of them are, not the average of two halves.
    const core = us.filter((u) => $(u, c) < 14 ** 2);
    core.length > us.length * 0.35 ? c = Mi(core) : c = rn(us, op.aim) || c;
    const near = us.filter((u) => $(u, c) < 15 ** 2), l = rvLocal(g, t.alliance, c, 16.5, Math.min(18, s.fresh / 5));
    let close = 1 / 0, hot = 0;
    for (const u of near) (g.time - u.hit < 3 || g.time - (u.lastSwing ?? -9) < 2.5 || u.action === "attack") && hot++;
    g.nearby({ x: c.x, z: c.z, team: t.id }, 16.5, (e) => { e.type === "unit" && e.kind !== "villager" && g.hostile(t.id, e.team) && gwSees(g, t.alliance, e) && (close = Math.min(close, $(e, c))); }, false, true, true);
    let by = "", top = 0;
    const roles = {};
    for (const k in l.foe.kinds) roles[gwRole(k)] = (roles[gwRole(k)] || 0) + l.foe.kinds[k].hp;
    for (const r in roles) roles[r] > top && (top = roles[r], by = r);
    // Men known to exist but not in view here will come running, the more so close to their own town.
    const f = g.teams[op.team], k = rvMind(g, t).know[op.team], gap = f && rvFlat(c, f.home);
    let odds = l.odds;
    if (k && gap < 44 && op.phase !== "back") {
      const more = (k.n * Ie(1 - (g.time - k.at) / (s.fresh * 2), 0.3, 1) - l.foe.n) * (gap < 32 ? 0.45 : 0.25);
      if (more > 1) {
        const all = rvForce();
        all.hp = l.foe.hp, all.n = l.foe.n, all.fire = l.foe.fire, all.kinds = { ...l.foe.kinds };
        let sum = 0;
        const mix = Object.keys(k.roles).length ? k.roles : rvPlain;
        for (const r in mix) r !== "worker" && (sum += mix[r]);
        for (const r in mix) r !== "worker" && rvRecall(all, r, more * mix[r] / sum, rvAge(g, t.alliance, op.team));
        odds = rvOdds(l.us, all);
      }
    }
    return { c, near: near.length, all: near, hot, close: Math.sqrt(close), odds: odds * rvSlip(g, t, s, op.id), true: l.odds, now: odds, seen: l.seen, foe: l.foe, us: l.us, guns: l.guns, riders: l.riders, by };
  }
  // A town as this commander knows it: who owns it is public, who stands in it only when somebody looks.
  function rvTown(g, t, p) {
    return !p || g.friendly(p.owner, t.id) || gwMask(g, t.alliance)[Le(Hs(p).x, Hs(p).z)] || gwMask(g, t.alliance)[Le(p.x, p.z)] ? p : { ...p, contested: false, guarded: false, claimant: -1 };
  }
  // How long the men around b need to bring it down.
  function rvRaze(g, b, us) {
    let d = 0;
    const st = g.stats(b);
    for (const u of us) if ($(u, b) < 13 ** 2 || te[u.kind].range > 8) {
      const x = g.stats(u), k = te[u.kind];
      d += Math.max(1, (x.damage * (k.siege || (x.range > 2 ? 0.55 : 1)) - (x.range > 2 ? st.missile : st.armor)) * (1 - st.protection / 100)) / x.interval * 0.7;
    }
    return b.hp / Math.max(0.1, d);
  }
  // ----- The assault -----
  function rvStrike(g, t, m, s, op, us) {
    op.phase === "strike" || (op.at = g.time, op.best = 1e9, op.n1 = us.length), op.phase = "strike", op.quiet = op.gain = g.time;
    const hall = op.aim.what === "hall" && rvKnown(g, t, g.teams[op.team]?.hall);
    if (op.kind === "raid" || op.kind === "feint") {
      for (const u of us) u.raidUntil = g.time + 70;
      return;
    }
    // The column closes in line. Riders swing wide round the flank, engines set up behind the line.
    if (hall && op.kind !== "relief") return void g.assault(t, us, false, g.teams[op.team]);
    rvWalk(g, t, us, op.aim, "march", { tactic: "screen" });
    rvGunners(g, t, op, us);
  }
  // Engines take on the strongholds that were seen, nearest first, and never fire at a rumour.
  function rvGunners(g, t, op, us) {
    const b = gwIntel(g, t.alliance).b;
    for (const u of us) {
      if (te[u.kind].role !== "Siege" || !(te[u.kind].siege >= 1.4)) continue;
      const old = g.get(u.target);
      if (u.order === "attack" && old?.hp > 0 && rvKnown(g, t, old.id) && ["tower", "keep", "hall"].includes(old.kind)) continue;
      let best = null, low = 1 / 0;
      for (const id in b) {
        const r = b[id], d = rvFlat(r, u) + (r.kind === "keep" ? -6 : r.kind === "tower" ? -4 : r.kind === "hall" ? -8 : 10);
        d < low && $(r, op.aim) < 30 ** 2 && !["farm", "wall", "palisade", "gate"].includes(r.kind) && rvKnown(g, t, Number(id)) && (low = d, best = g.get(Number(id)));
      }
      best && (u.order !== "attack" || u.target !== best.id) && g.command(u, "attack", best, false) && (u.tactic = "breach", u.mission = best.id);
    }
  }
  // A column that no longer gains ground: a wall, a gate or a tower holds it. Break that, or go round by another side.
  // Returns true while it is busy breaching.
  function rvBreach(g, t, m, s, op, us, w) {
    const d = rvFlat(w.c, op.aim);
    if (!(op.best <= d + 1.5) || d < 11) op.best = Math.min(op.best ?? 1e9, d), op.gain = g.time;
    if (g.time - op.gain < 15 + s.react || op.kind === "relief") return false;
    const head = rn(us.filter((u) => te[u.kind].role !== "Siege"), op.aim) || us[0], list = gwIntel(g, t.alliance).b;
    let best = null, low = 15;
    for (const id in list) {
      const r = list[id];
      if (r.team !== op.team || !["wall", "gate", "palisade", "tower", "keep"].includes(r.kind)) continue;
      const d = rvFlat(r, head) + rvOff(head, op.aim, r) * 0.7 - (r.kind === "gate" ? 1.5 : 0);
      d < low && rvKnown(g, t, Number(id)) && (low = d, best = g.get(Number(id)));
    }
    const long = g.time - op.gain;
    if (!best || long > 75 || (op.breach = best.id) && rvRaze(g, best, us) > 70) {
      if (long > 32 && !w.hot || long > 48) rvBack(g, t, m, s, op, us, "blocked", { ...w, near: w.close < 12 }), rvTell(g, t, "withdraw", w, op);
      return false;
    }
    const front = Mi([best, best, head]), dx = w.c.x - front.x, dz = w.c.z - front.z, len = Math.hypot(dx, dz) || 1;
    // Men who can hurt the wall go for it. The others wait behind them instead of wandering round the lake.
    const crew = us.filter((u) => te[u.kind].role === "Siege" || !te[u.kind].mounted && te[u.kind].range < 2 && te[u.kind].damage), wait = us.filter((u) => !crew.includes(u) && !u.focus);
    for (const u of crew) (u.order !== "attack" || u.target !== best.id) && g.command(u, "attack", best, false) && (u.mission = best.id, u.tactic = "breach");
    if (op.hold !== best.id && wait.length) {
      const q = rvOpen(g, t, { x: front.x + dx / len * 6.5, z: front.z + dz / len * 6.5 }, wait[0], 5);
      q && g.formation(wait, q, "guard", false, { shape: "line", angle: Math.atan2(-dx, -dz) }), op.hold = best.id;
    }
    return true;
  }
  // Contact: everybody within reach joins in at his own pace, instead of filing up behind the engines one by one.
  function rvEngage(g, t, us, w, reach = 11) {
    if (w.seen < 3 || w.hot > w.near * 0.75) return false;
    const foes = [];
    g.nearby({ x: w.c.x, z: w.c.z, team: t.id }, 20, (e) => { e.type === "unit" && e.kind !== "villager" && !e.climb && g.hostile(t.id, e.team) && gwSees(g, t.alliance, e) && foes.push(e); }, false, false, true);
    if (!foes.length) return false;
    let n = 0;
    for (const u of us) {
      if (u.focus || u.swing || te[u.kind].role === "Siege" || te[u.kind].role === "Support" || !te[u.kind].damage) continue;
      const old = u.order === "attack" && g.get(u.target);
      if (old && old.hp > 0 && old.type === "unit" && $(old, u) < 169 && gwSees(g, t.alliance, old)) continue;
      let best = null, low = reach + te[u.kind].range * 0.6;
      for (const e of foes) { const d = rvFlat(e, u) - (te[e.kind].role === "Siege" ? 2.5 : 0); d < low && (low = d, best = e); }
      best && g.command(u, "attack", best, false) && n++;
    }
    return n > 0;
  }
  // Once a second in the fight: men without work close with the nearest foe, or tear down what keeps the enemy alive.
  function rvPress(g, t, m, s, op, us, w) {
    rvEngage(g, t, us, w) && (op.quiet = g.time);
    if (rvBreach(g, t, m, s, op, us, w) || op.phase !== "strike") return;
    // The way is open again: everybody forward.
    if (op.hold) return op.hold = 0, op.best = 1e9, void rvStrike(g, t, m, s, op, us);
    rvGunners(g, t, op, us);
    const a = t.alliance, foe = g.teams[op.team], idle = us.filter((u) => te[u.kind].role !== "Siege" && !u.focus && !u.swing && (u.order === "idle" || u.order === "attack" && (g.get(u.target)?.type === "building" ? g.get(u.target).kind !== "hall" : !(g.get(u.target)?.hp > 0))));
    let enemy = null, low = 19 ** 2;
    g.nearby({ x: w.c.x, z: w.c.z, team: t.id }, 19, (e) => {
      const d = $(e, w.c);
      e.type === "unit" && e.kind !== "villager" && d < low && g.hostile(t.id, e.team) && gwSees(g, a, e) && !rvGuns(g, a, e, null, 0) && (low = d, enemy = e);
    }, false, false, true);
    if (enemy || w.seen || w.hot) op.quiet = g.time;
    if (!idle.length) return;
    if (enemy && op.step !== Math.floor(g.time / 3)) return op.step = Math.floor(g.time / 3), void rvWalk(g, t, idle, enemy, "march", { fast: true });
    if (enemy) return;
    const hall = rvKnown(g, t, foe?.hall), strong = w.odds > 1.1 || op.aim.what === "hall";
    let best = hall && strong && $(hall, w.c) < 34 ** 2 ? hall : null, cheap = 1 / 0;
    const list = gwIntel(g, a).b;
    if (!best) for (const id in list) {
      const r = list[id], d = rvFlat(r, w.c);
      if (d > 26 || ["wall", "palisade", "gate"].includes(r.kind) || rvWalls.includes(r.kind) && !strong) continue;
      if (!strong && rvGuns(g, a, r, null, 0)) continue;
      const cost = d - (lcProducers.includes(r.kind) ? 9 : r.kind === "tower" || r.kind === "keep" ? 6 : r.kind === "farm" ? -3 : 2);
      cost < cheap && rvKnown(g, t, Number(id)) && (cheap = cost, best = g.get(Number(id)));
    }
    if (best) for (const u of idle) u.target === best.id && u.order === "attack" || g.command(u, "attack", best, false) && (u.mission = best.id);
    else if ($(w.c, op.aim) > 49 && op.step !== Math.floor(g.time / 6)) op.step = Math.floor(g.time / 6), rvWalk(g, t, idle, op.aim, "march");
  }
  // Riders among the workers: nearest villager in view that no wall covers, then the next field.
  function rvHarry(g, t, m, s, op, us, w) {
    const a = t.alliance, prey = [], load = new Map();
    for (const u of us) if (u.order === "attack" && g.get(u.target)?.hp > 0) load.set(g.get(u.target), (load.get(g.get(u.target)) || 0) + 1);
    g.nearby({ x: w.c.x, z: w.c.z, team: t.id }, 15, (e) => { e.kind === "villager" && !e.post && g.hostile(t.id, e.team) && gwSees(g, a, e) && !rvGuns(g, a, e, null, -0.5) && prey.push(e); }, false, false, true);
    for (const u of us) {
      const old = g.get(u.target);
      if (u.order === "attack" && old?.hp > 0 && (old.type === "building" || gwSees(g, a, old)) && !rvGuns(g, a, old, null, -0.5)) continue;
      // Three riders to a villager: a quick kill counts for more than many scratches.
      const p = rn(prey, u, (e) => (load.get(e) || 0) < 3) || rn(prey, u);
      if (p) {
        g.command(u, "attack", p, false), u.raidUntil = g.time + 40, load.set(p, (load.get(p) || 0) + 1);
      } else if (u.order === "attack") g.idle(u);
    }
    if (prey.length) op.quiet = g.time;
    // Wagons on the road are worth more than a field hand.
    if (typeof wrWagons === "function" && !prey.length) {
      const v = (wrWagons(g) || []).filter((v) => g.hostile(t.id, v.team) && Number.isFinite(v.x + v.z) && gwMask(g, a)[Le(v.x, v.z)]), c = rn(v, w.c), e = c && g.get(c.id ?? c.unit);
      if (c && $(c, w.c) < 22 ** 2) for (const u of us) e?.hp > 0 && gwSees(g, a, e) ? g.command(u, "attack", e, false) && (u.raidUntil = g.time + 40) : u.order === "idle" && g.command(u, "march", c, false), op.quiet = g.time;
    }
    if (g.time - op.quiet > 5) {
      const next = m.eco.filter((e) => e.team === op.team && g.time - e.at < 200 && $(e, w.c) > 25 && $(e, w.c) < 34 ** 2 && !rvGuns(g, a, e, null, 0)).sort((x, y) => $(x, w.c) - $(y, w.c))[0];
      if (next && op.hops !== 3) return op.hops = (op.hops || 0) + 1, op.quiet = g.time + 6, op.aim = { ...op.aim, x: next.x, z: next.z }, void rvWalk(g, t, us, next, "move", { fast: true });
      const r = gwIntel(g, a).b, farm = Object.keys(r).filter((id) => r[id].team === op.team && ["farm", "mill", "camp", "mine", "house"].includes(r[id].kind) && $(r[id], w.c) < 15 ** 2 && !rvGuns(g, a, r[id], null, 0) && rvKnown(g, t, Number(id)))[0];
      if (farm && g.time - op.quiet < 24) for (const u of us) u.order === "idle" && g.command(u, "attack", g.get(Number(farm)), false) && (u.raidUntil = g.time + 30);
    }
  }

  // Fresh troops for an attack that is going well: they gather in companies and walk to the same place.
  function rvJoin(g, t, op, men) {
    for (const u of men) rvFree(g, u), g.idle(u), rvTake(op, u);
    op.n0 += men.length, op.n1 && (op.n1 += men.length), op.more = (op.more || 0) + men.length;
    rvWalk(g, t, men, op.stage || op.aim, "march");
  }
  function rvFeed(g, t, m, s, op, w) {
    if (op.kind !== "main" || op.aim.what === "town" || g.time < (op.feed || 0) || op.bad > 0 || w.odds < 1.1 || m.alarm > g.time - 12) return;
    op.feed = Math.round(g.time) + 10;
    const men = rvPool(g, t, m, s).filter((u) => te[u.kind].role !== "Support" && u.hp > u.max * 0.7 && !rvOn(u)), stay = Math.ceil(g.armies[t.id].length / 9), n = men.length - stay;
    if (n < Math.max(6, op.ids.length * 0.15)) return;
    // Engines first, then whoever stands closest to the road.
    men.sort((a, b) => (te[b.kind].role === "Siege") - (te[a.kind].role === "Siege") || $(a, op.aim) - $(b, op.aim));
    rvJoin(g, t, op, men.slice(0, n)), m.stat.fed = (m.stat.fed || 0) + n;
  }
  function rvDrive(g, t, m, s, op) {
    const us = rvTroops(g, t, op), now = g.time;
    if (!us.length) return op.phase = "over", ["main", "second"].includes(op.kind) && (m.rest = now + s.rest * 1.4, m.stat.fell++);
    const age = now - op.at, small = op.kind === "raid" || op.kind === "feint" || op.kind === "scout", w = rvWeigh(g, t, s, op, us);
    if (op.phase === "march" || op.phase === "hold" || op.phase === "strike") {
      // Leave when clearly outclassed, and only after the danger has had time to sink in.
      op.took *= 0.94, op.gave *= 0.94;
      // Well ahead, with the enemy paying at least as much, is no moment to go home.
      const good = op.phase === "strike" && !small && w.odds > 1.6 && op.allGave > op.allTook * 0.8;
      const run = w.riders > 0.55 && w.close < 9 && !small ? 0.16 : 0, bar = (w.hot > 2 ? s.leave : s.leave + 0.14) - run, b = rvKnown(g, t, g.teams[op.team]?.hall);
      const doomed = op.phase === "strike" && !small && b && $(b, w.c) < 13 ** 2 && gwSees(g, t.alliance, b) && rvRaze(g, b, us) < (w.odds > 0.4 ? 13 : 6);
      op.near = w.close < 13 || w.guns > 0;
      if (small ? op.kind === "scout" ? w.close < 7 && w.true < 1 : w.true < (op.phase === "strike" ? 0.42 : 0.6) && w.close < 9 || w.guns && op.took > w.us.hp * 0.3 || op.took > w.us.hp * 0.55 : (w.seen > 1 || w.guns) && w.odds < bar) op.bad++;
      else op.bad = Math.max(0, op.bad - 1);
      // What happens to the men counts more than what can be seen: engines beyond sight and walls kill without showing.
      if (!small && op.took > w.us.hp * 0.28 && op.took > op.gave * ((good ? 2.2 : 1.35) + s.error)) op.bad += 1.5;
      // A stalled attack: too many lost and nothing about to fall. Leaving while still ahead saves the rest.
      if (!small && op.phase === "strike" && us.length < (op.n1 || op.n0) * s.stall * (good ? 0.55 : 1) && w.hot && w.odds < 2.2) op.bad += 2;
      if (op.bad >= (small ? Math.max(2, s.react) : s.react + 1) && !doomed) return w.near = w.close < 12, rvBack(g, t, m, s, op, us, "outclassed", { ...w, near: w.close < 12 }), void rvTell(g, t, small ? "" : "withdraw", w, op);
    }
    if (!small && (op.phase === "march" || op.phase === "hold")) rvEngage(g, t, us, w, 9);
    if (op.phase === "march") {
      const p = op.legs?.[0] || op.stage || op.aim, there = us.filter((u) => $(u, p) < 81).length, slow = now - (op.leg ?? op.at);
      if (op.legs?.length > 1) {
        // A stop on the road: wait for the tail, unless there is a fight.
        if (small ? there >= us.length * 0.5 || slow > 20 : there >= us.length * 0.7 || there >= us.length * 0.4 && slow > 26 || slow > 45) return op.legs.shift(), op.leg = now, void rvWalk(g, t, us, op.legs[0], small ? "move" : "march");
      } else if (there >= us.length * 0.65 || $(w.c, p) < 30 && slow > 8 || age > op.eta * 1.3 + 20) {
        if (op.kind === "scout") return rvBack(g, t, m, s, op, us, "done", null);
        return op.phase = "hold", op.at = now, void 0;
      }
      // Men who lost the way are called on; a column that cannot get through at all goes home.
      const lost = us.filter((u) => u.order === "idle" && !u.focus && $(u, p) > 81);
      if (lost.length && Math.floor(now) % 4 === 0) {
        if (lost.length > us.length * 0.6 && !w.hot && ++op.tries > 6) return rvBack(g, t, m, s, op, us, "done", null);
        rvWalk(g, t, lost, p, small ? "move" : "march");
      }
    }
    if (op.phase === "hold") {
      // Wait for the others, but not for ever, and look at what stands ahead before going in.
      const engines = us.filter((u) => te[u.kind].role === "Siege"), late = engines.filter((u) => $(u, op.stage || op.aim) > 144).length;
      if (now < op.go && now - op.at < 28 || late && now - op.at < 15 || !small && now - op.at < 2.5) return;
      if (!small && op.aim.what !== "relief") {
        const ahead = rvAhead(g, t, m, s, op.aim, op.team, true), own = rvForce();
        for (const u of us) rvEnlist(g, own, u);
        const odds = rvOdds(own, ahead) * rvSlip(g, t, s, op.id);
        if (odds < s.bold * 0.66) return rvBack(g, t, m, s, op, us, "outclassed", { ...w, near: w.close < 12 }), void rvTell(g, t, "withdraw", w, op);
      }
      rvStrike(g, t, m, s, op, us);
      rvTell(g, t, small ? "" : op.round ? "return" : "attack", w, op);
      return;
    }
    if (op.phase === "strike") {
      if (small) {
        rvHarry(g, t, m, s, op, us, w);
        if (now - op.quiet > 12 || age > 75) rvBack(g, t, m, s, op, us, "done", null);
        return;
      }
      if (op.kind === "relief") {
        const ally = g.teams[op.ally];
        if (!ally || ally.out || !ally.danger && now - op.quiet > 7 || age > 90) return rvBack(g, t, m, s, op, us, "done", null);
      }
      rvPress(g, t, m, s, op, us, w), rvFeed(g, t, m, s, op, w);
      if (g.teams[op.team]?.out) return m.stat.won++, rvBack(g, t, m, s, op, us, "done", null);
      if (op.aim.what === "town") {
        const site = g.get(op.aim.site);
        const main = op.kind === "second" && m.ops.find((o) => o.kind === "main" && (o.phase === "strike" || o.phase === "hold"));
        // The town is taken and the main blow still goes on: march to the sound of the guns.
        if (main && site?.owner === t.id && us.length > 4) return rvJoin(g, t, main, us), op.phase = "over", void (m.stat.joined = (m.stat.joined || 0) + 1);
        if (!site || site.owner === t.id || site.rebuild > now || age > 110) return rvBack(g, t, m, s, op, us, "done", null);
      }
      // Nobody left to fight: look for the next thing worth burning, then go home.
      now - op.quiet > (op.aim.what === "hall" ? 45 : 18) && age > 20 && rvBack(g, t, m, s, op, us, "done", null);
      return;
    }
    if (op.phase === "back") {
      const rear = op.rear?.length ? us.filter((u) => op.rear.includes(u.id)) : [];
      if (rear.length && (now > op.until || w.close > 13 || rear.some((u) => u.hp < u.max * 0.4))) op.rear = [], rvWalk(g, t, rear, op.rally, "move", { fast: true });
      const lost = us.filter((u) => u.order === "idle" && $(u, op.rally) > 90 && !op.rear.includes(u.id));
      lost.length && Math.floor(now) % 3 === 0 && rvWalk(g, t, lost, op.rally, "move", { fast: true });
      if (us.filter((u) => $(u, op.rally) < 81).length >= us.length * 0.75 || age > 70) {
        op.phase = "regroup", op.at = now;
        const d = Math.atan2((g.teams[op.team]?.home.x ?? 0) - op.rally.x, (g.teams[op.team]?.home.z ?? 0) - op.rally.z);
        rvWalk(g, t, us, op.rally, "guard", { angle: d });
      }
      return;
    }
    if (op.phase === "regroup") {
      // Close to home the men fall back in with the town. Further out they hold the stronghold until help or orders come.
      const home = $(op.rally, t.home) < 26 ** 2;
      if (op.kind === "heal" ? us.every((u) => u.hp > u.max * 0.88) || age > 45 : home || age > 40 || w.odds < 0.8 && w.seen > 1) return rvEnd(g, t, m, op);
    }
  }
  // What probably waits at the aim: companies seen near it, the share of the known army that can come, and the walls.
  function rvAhead(g, t, m, s, aim, team, at = false) {
    const a = t.alliance, foe = rvForce(), k = m.know[team], intel = gwIntel(g, a), f = g.teams[team], mask = gwMask(g, a), home = f && $(f.home, aim) < 30 ** 2;
    let near = 0;
    const roles = {};
    for (const h of intel.h) if (g.time - h.at < s.fresh && $(h, aim) < 24 ** 2) near += h.n, roles[h.role] = (roles[h.role] || 0) + h.n;
    // An army known to exist but not seen here can still arrive. Without any fresh report assume an equal opponent.
    const stale = Ie((g.time - (k?.at ?? -999) - 20) / s.fresh, 0, 1), guess = Math.max(4, g.armies[t.id].length * 0.72), total = k ? Math.max(k.n * (1 - stale) + guess * stale, k.n * 0.5) : guess, come = Math.max(near, total * (home ? 0.85 : 0.5) * (at ? 0.8 : 1)), mix = k && Object.keys(k.roles).length ? k.roles : near ? roles : rvPlain;
    let sum = 0;
    for (const r in mix) sum += mix[r];
    for (const r in mix) r !== "worker" && rvRecall(foe, r, come * mix[r] / sum, rvAge(g, a, team));
    rvGuns(g, a, aim, foe, 1);
    return foe;
  }

  // ----- Decisions -----
  // The player asks his allies for a joint assault: they stop resting and march as soon as it makes any sense.
  function rvAsked(g, t, target) {
    Object.assign(g.war.rival.side[t.alliance] ??= {}, { asked: target, until: Math.round(g.time) + 190, gone: [] });
    for (const p of g.partners(t)) if (p.id) { const m = rvMind(g, p); m.rest = 0, m.next = 0; }
  }
  function rvBusy(m, ...kinds) {
    return m.ops.some((o) => kinds.includes(o.kind) && o.phase !== "over");
  }
  // Troops free to march: field, siege and spare relief companies near home. Watch, patrol and garrisons always stay.
  function rvPool(g, t, m, s) {
    const abbey = g.has(t, "abbey");
    return g.armies[t.id].filter((u) => {
      const q = t.squads?.[u.squad], away = q?.site && q.deadline >= g.time;
      return u.hp > u.max * (abbey ? 0.55 : 0.35) && !u.manual && !u.post && !u.climb && !u.rd && !u.forward && !u.gallery && !u.homeGuard && !u.escort && !u.cvFlag && !u.rxRelief && !huntOrders.has(u) && !cgPosts.has(u) && !fbDuty.has(u) && u.order !== "post" && !rvOn(u) && !away && !(u.aidUntil > g.time) && !u.rout && (!u.squad || /^(field|siege|relief)/.test(u.squad)) && !(g.time - u.hit < 2);
    });
  }
  function rvAims(g, t) {
    const a = t.alliance, out = [], intel = gwIntel(g, a);
    for (const f of g.opponents(t)) {
      out.push({ what: "hall", x: f.home.x, z: f.home.z, b: 0, team: f.id, gain: 60 });
      // Buildings beyond the reach of the walls: worth a march before the town itself can be taken.
      let best = null, low = 1 / 0;
      for (const id in intel.b) {
        const r = intel.b[id];
        if (r.team !== f.id || !["farm", "mill", "camp", "mine", "market", "barracks", "range", "stable", "workshop"].includes(r.kind)) continue;
        const d = rvFlat(r, t.home) - (lcProducers.includes(r.kind) ? 6 : 0);
        d < low && !rvGuns(g, a, r, null, -1) && (low = d, best = { what: "land", x: r.x, z: r.z, b: Number(id), team: f.id, gain: 30 });
      }
      best && out.push(best);
    }
    // Who holds a town is public. How it is defended is not.
    for (const p of g.sites) if (p.owner >= 0 && g.hostile(t.id, p.owner) && !g.teams[p.owner].out) out.push({ what: "town", x: Hs(p).x, z: Hs(p).z, b: 0, site: p.id, team: p.owner, gain: p.kind === "keep" ? 44 : 38 });
    if (typeof wkList === "function") for (const k of wkList(g) || []) k && Number.isFinite(k.x + k.z) && g.teams[k.team] && g.hostile(t.id, k.team) && !g.teams[k.team].out && out.push({ what: "work", x: k.x, z: k.z, b: 0, team: k.team, gain: 85 });
    return out;
  }
  function rvWant(g, t, m, s) {
    // Eagerness grows while the army waits and stores are full, so nobody sits behind walls for ever.
    const wait = g.time - Math.max(m.mainAt, s.open), full = t.pop + t.reserved > t.cap - 4 && t.cap >= t.limit - 8;
    return (s.bold - Ie(wait / 900, 0, 0.3) - (full ? 0.12 : 0)) / rvLord(t).eager;
  }
  function rvDecide(g, t, m, s) {
    const a = t.alliance, now = g.time, pool = rvPool(g, t, m, s), side = g.war.rival.side[a] ??= {}, foes = g.opponents(t);
    if (!foes.length || !s.fronts) return;
    const alarm = m.alarm > now - 6, force = rvForce();
    for (const u of pool) rvEnlist(g, force, u);

    // Eyes first. A ride past the enemy town whenever the last good look is too old.
    const stale = foes.filter((f) => now - (m.know[f.id]?.at ?? -999) > s.scout).sort((x, y) => $(x.home, t.home) - $(y.home, t.home))[0];
    if (stale && !alarm && now > Math.max(m.rideAt, 100) && !rvBusy(m, "scout")) {
      // Riders out claiming a town stay on that job: a town is worth more than a look.
      const eye = g.armies[t.id].filter((u) => !u.manual && !u.post && !rvOn(u) && !(u.squad?.startsWith("survey") && now < 240) && !(t.squads?.[u.squad]?.site && t.squads[u.squad].deadline >= now) && u.hp > u.max * 0.6 && (te[u.kind].vision >= 13 || te[u.kind].mounted && te[u.kind].speed > 2.6)).sort((x, y) => te[y.kind].speed - te[x.kind].speed)[0];
      if (eye) {
        const p = rvApproach(g, t, { ...m, lost: m.lost }, { ...stale.home }, [eye], 15.5 + (m.ridden % 3) * 2, m.ridden % 2 ? Math.atan2(t.home.z - stale.home.z, t.home.x - stale.home.x) : null);
        p && rvSend(g, t, m, "scout", [eye], { what: "look", x: p.x, z: p.z, b: 0, team: stale.id }, p), m.ridden++;
      }
      m.rideAt = now + Math.max(25, s.scout * 0.5);
    }

    // The wounded walk to the abbey.
    const abbey = g.towns[t.id].find((b) => b.kind === "abbey" && b.done);
    if (abbey && !alarm && !rvBusy(m, "heal")) {
      const hurt = g.armies[t.id].filter((u) => u.hp < u.max * 0.55 && !u.manual && !u.post && !u.climb && !rvOn(u) && !u.focus && te[u.kind].role !== "Siege" && $(u, t.home) < 32 ** 2).slice(0, 12);
      if (hurt.length > 1) {
        const p = rvOpen(g, t, { x: abbey.x, z: abbey.z + 3.6 * t.home.sign }, hurt[0]), op = p && rvSend(g, t, m, "heal", hurt, { what: "heal", x: p.x, z: p.z, b: 0, team: foes[0].id }, p);
        op && (op.phase = "regroup", op.rally = p);
      }
    }

    // An ally in trouble comes before plans of conquest.
    const ally = g.partners(t).find((p) => p.id === t.rallyFor && t.rallyUntil > now) || g.partners(t).filter((p) => p.danger >= 5 || now - (g.get(p.hall)?.hit ?? -99) < 5).sort((x, y) => y.danger - x.danger)[0];
    if (ally && !alarm && !rvBusy(m, "relief") && t.reliefUntil !== now) {
      const seen = rvLocal(g, a, ally.home, 24), men = pool.filter((u) => te[u.kind].role !== "Siege").sort((x, y) => te[y.kind].speed - te[x.kind].speed), both = rvForce(), sent = [];
      Object.assign(both, seen.us);
      for (const u of men) { if (sent.length >= 6 && rvOdds(both, seen.foe) > 1.5) break; rvEnlist(g, both, u), sent.push(u); }
      if (sent.length >= (t.rallyFor === ally.id ? 3 : 6) && rvOdds(both, seen.foe) > 0.75) {
        const at = g.get(ally.threat) || ally.home, op = rvSend(g, t, m, "relief", sent, { what: "relief", x: at.x, z: at.z, b: 0, team: g.get(ally.threat)?.team ?? foes[0].id }, rvOpen(g, t, at, sent[0]));
        if (op) return op.ally = ally.id, t.rallyUntil = 0, t.sentRelief = (t.sentRelief || 0) + 1, ally.id === 0 && gwSay(g, $t(t) + " is sending " + sent.length + " troops to help.", { icon: "Shield", x: at.x, z: at.z }), void 0;
      }
    }
    if (alarm || t.age < 2) return;

    // The main thrust.
    const called = side.hit > now && side.by !== t.id && !(m.joined === side.hit), marked = t.focusUntil > now ? t.target : -1, asked = side.until > now && !g.teams[side.asked]?.out && !side.gone?.includes(t.id) ? side.asked : -1;
    const mass = s.mass[t.age], men = pool.filter((u) => te[u.kind].role !== "Support").length;
    if (!rvBusy(m, "main") && now > s.open / rvLord(t).eager && now > m.rest && men >= mass * (called || asked >= 0 ? 0.6 : 1)) {
      const need = rvWant(g, t, m, s) * (called || asked >= 0 ? 0.82 : 1);
      let best = null, top = 0;
      for (const aim of rvAims(g, t)) {
        if (marked >= 0 && aim.team !== marked) continue;
        const k = m.know[aim.team], blind = now - (k?.at ?? -999) > s.fresh * 1.6;
        // Never march on a rumour: without a fresh look the riders go first. After three failed rides, go in force.
        if (blind && m.ridden < 3 + (m.blind || 0)) continue;
        const ahead = rvAhead(g, t, m, s, aim, aim.team), odds = rvOdds(force, ahead) * rvSlip(g, t, s, aim.team + 5), way = rvFlat(t.home, aim) / roadW * 128;
        if (odds < need) continue;
        const kill = aim.what === "hall" ? (odds > 1.5 ? 45 : odds > 1.25 ? 20 : 0) + (pool.some((u) => te[u.kind].siege >= 2) ? 14 : 0) : 0, score = aim.gain + kill + Math.min(1.6, odds - need) * 22 - way * 0.28 + (aim.team === marked ? 60 : 0) + (called && aim.team === side.target ? 30 : 0) + (asked === aim.team ? 35 : 0) + (aim.team === m.target ? 6 : 0);
        score > top && (top = score, best = { aim, odds });
      }
      if (best) return rvLaunch(g, t, m, s, best.aim, best.odds, pool, side, called);
    }

    // Riders against the workers, while the army gathers or as a diversion.
    // The best hour is when the enemy army is busy: in a fight with the main column, or seen far from its own town.
    const lured = rvLured(g, t, m);
    if (s.raiders && now > s.open * 0.62 && (now > m.raidAt || lured >= 0 && now > m.raidAt - s.raid * 0.65) && !rvBusy(m, "raid", "feint")) {
      const team = rvRiders(pool, s);
      m.raidAt = now + s.raid / rvLord(t).raids * (team ? 1 : 0.2);
      if (team) {
        const spot = rvPrey(g, t, m, s, team, lured);
        spot && rvSend(g, t, m, "raid", team, spot.aim, spot.stage);
      }
    }
  }
  // The enemy whose army is known to be away from home, or -1.
  function rvLured(g, t, m) {
    const op = m.ops.find((o) => o.kind === "main" && (o.phase === "strike" || o.phase === "hold"));
    if (op) return op.team;
    for (const f of g.opponents(t)) {
      let away = 0;
      for (const h of gwIntel(g, t.alliance).h) h.team === f.id && g.time - h.at < 20 && $(h, f.home) > 34 ** 2 && (away += h.n);
      if (away >= 8 && away > (m.know[f.id]?.n || 0) * 0.4) return f.id;
    }
    return -1;
  }
  function rvRiders(pool, s) {
    const team = pool.filter((u) => te[u.kind].speed > 2.15 && te[u.kind].role !== "Support" && te[u.kind].role !== "Siege" && !(te[u.kind].vision >= 13 && te[u.kind].damage < 6) && u.hp > u.max * 0.6).sort((x, y) => te[y.kind].speed - te[x.kind].speed);
    team.length = Math.min(team.length, s.raiders + (s.raiders > 3 ? Math.floor(pool.length / 14) : 0));
    return team.length >= Math.min(3, s.raiders) ? team : null;
  }
  // The softest known place: workers or fields in no wall's reach, no company near, not where the last riders died.
  function rvPrey(g, t, m, s, team, foe = -1) {
    const a = t.alliance, intel = gwIntel(g, a), list = [];
    const weigh = (x, z, id, worth) => {
      if (foe >= 0 && id !== foe || rvGuns(g, a, { x, z }, null, 1)) return;
      let cost = rvFlat({ x, z }, t.home) * 0.22 + rvFlat({ x, z }, g.teams[id].home) * -0.25;
      for (const l of m.lost) cost += Math.max(0, 14 - rvFlat(l, { x, z })) * 1.5;
      for (const h of intel.h) g.time - h.at < 50 && $(h, { x, z }) < 15 ** 2 && (cost += h.n * 3);
      list.push({ x, z, team: id, score: worth - cost });
    };
    for (const e of m.eco) weigh(e.x, e.z, e.team, 14 + 4 * Math.min(5, e.n) - (g.time - e.at) * 0.04);
    for (const id in intel.b) { const r = intel.b[id]; rvEco.includes(r.kind) && !g.teams[r.team].out && weigh(r.x, r.z, r.team, r.kind === "farm" ? 12 : r.kind === "house" ? 2 : 9); }
    if (typeof wrWagons === "function") for (const v of wrWagons(g) || []) v && g.teams[v.team] && g.hostile(t.id, v.team) && Number.isFinite(v.x + v.z) && gwMask(g, a)[Le(v.x, v.z)] && weigh(v.x, v.z, v.team, 26);
    let best = list.sort((x, y) => y.score - x.score)[0];
    if (!best) {
      // Nothing known yet: ride round the edge of the town and look for work.
      const f = g.teams[foe] || g.opponents(t).sort((x, y) => $(x.home, t.home) - $(y.home, t.home))[0], w = Math.atan2(t.home.z - f.home.z, t.home.x - f.home.x) + (m.ridden++ % 2 ? 1.25 : -1.25);
      best = { x: f.home.x + Math.cos(w) * 15.5, z: f.home.z + Math.sin(w) * 15.5, team: f.id };
    }
    const aim = { what: "workers", x: best.x, z: best.z, b: 0, team: best.team }, stage = rvApproach(g, t, m, aim, team, 9) || rvOpen(g, t, aim, team[0]);
    return stage && { aim, stage };
  }
  function rvLaunch(g, t, m, s, aim, odds, pool, side, called) {
    const now = g.time, a = t.alliance, foe = g.teams[aim.team], engines = pool.filter((u) => te[u.kind].role === "Siege"), rest = pool.filter((u) => te[u.kind].role !== "Siege").sort((x, y) => y.hp / y.max - x.hp / x.max);
    // Everyone who can be spared marches; a sixth stays unless the odds are overwhelming.
    // Strong enough for two blows at once: a third of the men go for something else worth having at the same hour.
    let other = null;
    if (s.fronts > 1 && t.age >= 3 && rest.length >= s.mass[t.age] * 2 && odds > 2) {
      const part = rvForce();
      for (const u of rest.filter((_, i) => i % 3 === 2)) rvEnlist(g, part, u);
      other = rvAims(g, t).filter((o) => o.what !== "hall" && ($(o, aim) > 22 ** 2 || o.team !== aim.team)).map((o) => ({ o, odds: rvOdds(part, rvAhead(g, t, m, s, { ...o, x: g.teams[o.team].home.x, z: g.teams[o.team].home.z }, o.team)) })).filter((x) => x.odds > s.bold * 0.8).sort((x, y) => y.o.gain + y.odds * 6 - rvFlat(y.o, t.home) * 0.2 - x.o.gain - x.odds * 6 + rvFlat(x.o, t.home) * 0.2)[0]?.o;
    }
    // A few fast riders stay out of the big column: they go for the fields while the defenders look the other way.
    const keep = !other && s.fronts > 1 && rest.length > 15 ? rvRiders(rest, { ...s, raiders: Math.min(s.raiders, Math.ceil(rest.length / 9)) }) || [] : [];
    const men = (other ? rest.filter((_, i) => i % 3 !== 2) : rest.filter((u) => !keep.includes(u))).slice(0, Math.max(6, Math.ceil(rest.length * (odds > 1.8 ? 0.95 : 0.84)))), ring = aim.what === "hall" ? 30 : 17, stage = rvApproach(g, t, m, aim, men, ring) || rvOpen(g, t, aim, men[0]), us = aim.what === "land" ? men : [...men, ...engines];
    if (!stage) return void (m.rest = now + 15);
    const way = (h, p) => rvFlat(h, p) * 1.3 / rvPace(g, us) + 6;
    // Allies that can come arrive together: the hour is set by the one with the longest road.
    let hit = now + way(Mi(us), stage);
    if (called && side.target === aim.team) hit = Math.max(hit, Math.min(side.hit, hit + 30)), m.joined = side.hit;
    else {
      for (const p of g.partners(t)) {
        const q = p.id && g.war.rival.t[p.id];
        q && !rvBusy(q, "main") && q.rest < now + 10 && g.armies[p.id].length > s.mass[p.age] * 0.8 && (hit = Math.max(hit, Math.min(now + 100, now + 8 + rvFlat(p.home, aim) * 1.2)), q.next = Math.min(q.next, now + 1));
      }
      Object.assign(side, { target: aim.team, hit: Math.round(hit), by: t.id });
      const plan = g.sidePlans[a];
      plan.launch > now - 12 || Object.assign(plan, { target: aim.team, expires: now + 70, launch: now });
    }
    const op = rvSend(g, t, m, "main", us, aim, stage, hit);
    if (!op) return void (m.rest = now + 12);
    op.arms = rvShare(us), op.odds = Math.round(odds * 100) / 100, op.late = hit - now > way(Mi(us), stage) + 4, m.mainAt = now, m.target = aim.team, t.waves++, t.lastWave = now, m.blind = m.ridden;
    if (m.back && now - m.back.at < 260 && m.back.team === aim.team) op.round = m.back.round, op.by = m.back.by, op.grew = rvGrew(m.back.arms, op.arms), m.stat.returned++, op.grew && op.by && (m.stat.changed = (m.stat.changed || 0) + 1);
    side.until > now && side.asked === aim.team && (side.gone ??= []).push(t.id);
    m.back = null, rvReportAlly(g, t, op);
    // A second column where it hurts, or a few riders to draw the defenders to the wrong side.
    if (s.fronts < 2) return;
    const main = Math.atan2(stage.z - aim.z, stage.x - aim.x), left = rest.filter((u) => !rvOn(u));
    if (other) {
      const p = rvApproach(g, t, m, other, left, 14) || rvOpen(g, t, other, left[0]);
      if (p) return void rvSend(g, t, m, "second", left, other, p, hit);
    }
    const riders = rvRiders(left, s);
    if (riders && !rvBusy(m, "raid")) {
      const spot = rvPrey(g, t, m, s, riders, aim.team);
      // Shown twelve seconds before the main blow, on another side of the town.
      const p = rvApproach(g, t, m, foe.home, riders, 17, main) || spot?.stage;
      spot && p && rvSend(g, t, m, "feint", riders, spot.aim, p, hit - 12);
    }
  }

  // The Steward leads campaigns the same way as every other commander. A forward base, a chosen push tempo or any other
  // army policy means the player has taken over the plan, and the Steward follows that instead.
  function rvLeads(g, t) {
    return !g.trial && (!!t.id || t.orders.army && t.policy.army === "campaign" && !t.fob && !t.pushHall && !t.campaignTempo);
  }

  // ----- Every second -----
  function rvThink(g, t) {
    const m = rvMind(g, t), s = rvOf(g, t), now = g.time;
    rvLearn(g, t, m, s);
    if (!rvLeads(g, t)) {
      for (const op of m.ops) rvEnd(g, t, m, op);
      return void (m.ops.length = 0);
    }
    const foe = g.get(t.threat), hall = g.get(t.hall), hot = foe && ($(t.home, foe) < 14 ** 2 || t.danger >= 4 && $(t.home, foe) < 20 ** 2 || g.get(t.siegeThreat) && $(t.home, g.get(t.siegeThreat)) < 19 ** 2) || now - (hall?.hit ?? -100) < 5;
    m.fear = hot ? (m.fear || 0) + 1 : 0;
    if (m.fear > s.react) m.alarm = now;
    const at = m.alarm > now - 6;
    if (at && m.fear % 4 === 1 || at && m.fear > 2 && m.ops.some((o) => o.phase === "march")) {
      // Is the town strong enough on its own? If not, the columns turn round, unless they are about to win.
      const l = rvLocal(g, t.alliance, t.home, 24);
      if (l.odds < 1.1) for (const op of m.ops) {
        if (!["main", "second", "relief"].includes(op.kind) || op.phase === "back" || op.phase === "over") continue;
        const us = rvTroops(g, t, op), b = rvKnown(g, t, g.teams[op.team]?.hall);
        if (!us.length || op.phase === "strike" && b && gwSees(g, t.alliance, b) && rvRaze(g, b, us) < 20) continue;
        if (op.phase === "regroup") { rvEnd(g, t, m, op); continue; }
        rvBack(g, t, m, s, op, us, "home", null);
      }
    }
    for (const op of m.ops) op.phase !== "over" && rvDrive(g, t, m, s, op);
    m.ops = m.ops.filter((o) => o.phase !== "over");
    const free = t.orders.army && t.policy.army === "campaign";
    if (free && now >= m.next) m.next = now + s.plan * (0.8 + 0.4 * qu(t.id + 3, Math.floor(now))), rvDecide(g, t, m, s);
    const big = m.ops.find((o) => o.kind === "main" && o.phase !== "regroup"), stance = at ? "defend" : big && big.phase === "back" || now < m.rest ? "recover" : big ? big.aim.what === "hall" ? "siege" : "press" : rvBusy(m, "raid", "feint", "second") ? "raid" : "build";
    stance !== m.stance && (m.stance = stance, m.since = Math.round(now));
  }
  // For other systems: what this commander is doing. target is a team id. Rivals' plans must not be shown to the player.
  function rvPlan(g, team) {
    const m = g.war.rival?.t[team];
    return m ? { stance: m.stance, target: m.target, since: m.since } : { stance: "build", target: -1, since: 0 };
  }
  function rvReport(g, t, m = rvMind(g, t)) {
    const op = m.ops.find((o) => o.kind === "main") || m.ops[0], n = op?.ids.length;
    return !op ? "Gathering the army" : op.kind === "heal" ? "Tending the wounded" : op.kind === "scout" ? "Scouting" : op.kind === "relief" ? "Marching to help an ally" : op.phase === "back" ? n + " falling back" : op.phase === "regroup" ? n + " regrouping" : op.kind === "raid" || op.kind === "feint" ? n + " riders out" : n + " marching on " + $t(g.teams[op.team]);
  }
  // ----- Words -----
  // What a warlord says, in the player's hearing: only about what the player can see for himself, or what everybody knows.
  // {foe} is the player's arm that turned the column back, {mine} the arm that leads the new one.
  var rvArms = { foot: "footmen", spear: "spears", shock: "shock troops", bow: "archers", horse: "riders", siege: "engines", support: "banners", wall: "walls" };
  var rvLines = {
    vale: {
      contact: "I had hoped for a quiet border. String your bows, neighbour. Mine are strung.",
      attack: "No horns, no speeches. Just the arrows.",
      withdraw: ["Enough. A yew bends so that it need not break.", "Bring the wounded home first. This wall will wait."],
      changed: "Your {foe} taught us something. We walked home, we thought, and here are {mine}.",
      again: "You held once. Hold again, if you can.",
      town: "Keep {town} warm. I mean to have it back.",
      defeat: "The yew falls. Plant another where it stood.",
    },
    fjord: {
      contact: "Smoke from your chimneys! Good. I was getting bored of the rain.",
      attack: "Axes up. Knock loudly.",
      withdraw: ["Ha! You bite. Back to the boats, all of you.", "A dead crew rows nowhere. We are leaving."],
      changed: "Your {foe} hit hard. I like that. Now meet my {mine}.",
      again: "Did you think one cold morning would keep me home?",
      town: "Enjoy {town}. The roof leaks, and I know every door.",
      defeat: "A good fight! Tell it properly. Make me taller.",
    },
    dune: {
      contact: "You drink from a deep well. I should like to see how well you guard it.",
      attack: "Now, while the dust still hides us.",
      withdraw: ["The wind turns, and so do we.", "Only a fool waters sand with good riders."],
      changed: "Your {foe} closed one road. My {mine} have found another.",
      again: "The desert tries every door twice.",
      town: "You hold {town}. Do you also hold the road to it?",
      defeat: "The ninth well is dry. You counted better than I did.",
    },
    jade: {
      contact: "I have drawn your walls from memory. Forgive me if the scale is off.",
      attack: "The sums are done. Begin.",
      withdraw: ["The figures no longer agree. We withdraw and count again.", "An error, and it is mine. Save the engines."],
      changed: "Your {foe} were the error in my sums. My {mine} are the correction.",
      again: "The same question, asked with more care.",
      town: "{town} is yours. I have marked it on the map in pencil.",
      defeat: "The last gate is open. Mind the step.",
    },
    japan: {
      contact: "So this is your banner. It hangs very straight.",
      attack: "One stroke. Do not look away.",
      withdraw: ["The stroke missed. Sheathe, and step back.", "Not today. Even the maple lets go in time."],
      changed: "Your {foe} read my first stroke. My {mine} are the second.",
      again: "A blade is drawn twice for the same knot.",
      town: "{town} was only the scabbard.",
      defeat: "Clean work. I could not have asked for a better opponent.",
    },
    france: {
      contact: "A new neighbour, and no invitation? Then I shall simply ride over.",
      attack: "Lances down! Mind the flower beds.",
      withdraw: ["Turn the horses. Gallantly, if you please.", "A charge that cannot win is only a loud funeral. Back!"],
      changed: "Your {foe} were most unkind. Allow me to present my {mine}.",
      again: "We were not finished, you and I.",
      town: "Take {town}, then. The wine there was never good.",
      defeat: "The lilies bow. Do see that somebody feeds the horses.",
    },
    spain: {
      contact: "Good powder, dry matches and a neighbour in range. A fine morning.",
      attack: "By ranks. Slowly. They cannot hurry us.",
      withdraw: ["Rear rank, face about. Nobody runs.", "Cold barrels win nothing. Back to the coast road."],
      changed: "Your {foe} spoiled my drill. The {mine} have practised since.",
      again: "Drill is only doing it again until it works.",
      town: "Note the hour that {town} was lost. I will want it for the report.",
      defeat: "Strike the colours, and count the men twice. It is over.",
    },
    rome: {
      contact: "Our records mention you. Briefly. That can change.",
      attack: "Shields together. Step, and step.",
      withdraw: ["We have lost ground, not order. Fall back by files.", "The chain gives a link and keeps its length."],
      changed: "Your {foe} have a chapter in my manual now. The next one is about my {mine}.",
      again: "The empire has walked this road before. It walks it again.",
      town: "{town} has changed hands before. It will again.",
      defeat: "Every wall falls once. Write down that ours was the last.",
    },
  };
  function rvSay(g, t, key, { x = null, z = null, gap = 60, alert = false, fill = {} } = {}) {
    const w = g.war.rival, book = rvLines[t.faction] || rvLines.vale;
    if (!t.id || g.trial || g.winner !== null || g.time - w.said < gap) return false;
    let line = book[key];
    const spoken = w.words[t.id] ??= {};
    if (Array.isArray(line)) line = line[(spoken[key] || 0) % line.length];
    // Nobody repeats himself: every line is spoken once, only the one about new troops twice, with other names in it.
    if (!line || (spoken[key] || 0) >= (key === "withdraw" || key === "changed" ? 2 : 1)) return false;
    spoken[key] = (spoken[key] || 0) + 1, w.said = Math.round(g.time);
    for (const k in fill) line = line.replace("{" + k + "}", fill[k]);
    return rvVoice(g, t, line, { icon: "Crown", x, z, alert }), true;
  }
  // Goes into the log like every other report. On screen it gets the speaker's own card instead of a plain toast.
  function rvVoice(g, t, line, opt) {
    gwSay(g, rvLord(t).name + ": “" + line + "”", { ...opt, from: t.id });
    const e = g.events.at(-1);
    e?.name === "word" && e.from === t.id && (e.name = "rvWord", e.line = gwText(line));
  }
  // Which part of a column each arm makes up, and which arm has grown since the last one was beaten.
  function rvShare(us) {
    const n = {};
    for (const u of us) { const r = gwRole(u.kind); n[r] = (n[r] || 0) + 1; }
    for (const r in n) n[r] = Math.round(n[r] / us.length * 100) / 100;
    return n;
  }
  function rvGrew(old, now) {
    let best = "", top = 0.08;
    if (old && Object.keys(old).length) for (const r in now) r !== "support" && r !== "worker" && now[r] >= 0.15 && now[r] - (old[r] || 0) > top && (top = now[r] - (old[r] || 0), best = r);
    return best;
  }
  // Can the player see this column right now? Then its commander may speak to him about it.
  function rvInView(g, us) {
    let n = 0;
    for (const u of us) gwSees(g, 0, u) && n++;
    return n >= Math.min(3, us.length);
  }
  function rvTell(g, t, key, w, op) {
    if (!key || !t.id || t.alliance === 0 || op.team !== 0 && g.teams[op.team]?.alliance !== 0) return;
    const us = op.ids.map((id) => g.get(id)).filter((u) => u?.hp > 0);
    if (!us.length || !rvInView(g, us)) return;
    const at = { x: w.c.x, z: w.c.z };
    if (key === "withdraw") (g.war.rival.met ??= {})[t.id] = (g.war.rival.met[t.id] || 0) + 1;
    if (key === "return") {
      const mine = rvArms[op.grew], foe = rvArms[op.by];
      return void (foe && mine && foe !== mine ? rvSay(g, t, "changed", { ...at, gap: 30, fill: { foe, mine } }) : rvSay(g, t, "again", at));
    }
    rvSay(g, t, key, at);
  }
  // An ally tells the player where he is going and when he will be there.
  function rvReportAlly(g, t, op) {
    const w = g.war.rival;
    if (!t.id || t.alliance !== 0 || g.trial || g.time - w.said < 60) return;
    const s = Math.max(5, Math.round((Math.max(op.go, op.at + op.eta) - g.time) / 5) * 5), site = op.aim.site != null && g.get(op.aim.site);
    w.said = Math.round(g.time), rvVoice(g, t, "I march on " + (site ? site.name : $t(g.teams[op.team])) + " with " + op.ids.length + " troops. We arrive in about " + s + " seconds.", { icon: "Flag", x: op.aim.x, z: op.aim.z });
  }

  gwOn("rival", {
    init(g, saved) {
      const w = g.war.rival = { t: {}, side: [], said: -99, words: {} }, num = (v, d = 0) => Number.isFinite(v) ? v : d;
      if (!saved || typeof saved !== "object") return;
      w.said = num(saved.said, -99), w.words = saved.words && typeof saved.words === "object" ? { ...saved.words } : {}, w.met = { ...saved.met }, w.side = Array.isArray(saved.side) ? saved.side.slice(0, g.options.alliances).map((s) => s && typeof s === "object" ? { ...s } : {}) : [];
      for (const t of g.teams) {
        const old = saved.t?.[t.id];
        if (!old || typeof old !== "object") continue;
        const m = w.t[t.id] = Object.assign(rvFresh(t), old);
        m.stat = { ...rvFresh(t).stat, ...old.stat };
        for (const k of ["since", "next", "op", "rest", "raidAt", "rideAt", "mainAt", "ridden"]) m[k] = num(m[k]);
        for (const k of ["eco", "lost"]) m[k] = Array.isArray(m[k]) ? m[k].filter((e) => e && Number.isFinite(e.x + e.z + e.at)) : [];
        const know = {};
        for (const f of g.teams) { const k = m.know?.[f.id]; k && (know[f.id] = { n: num(k.n), at: num(k.at, -999), roles: { ...k.roles }, hurt: { ...k.hurt } }); }
        m.know = know;
        m.ops = (Array.isArray(m.ops) ? m.ops : []).filter((o) => o && Number.isInteger(o.id) && Array.isArray(o.ids) && o.aim && Number.isFinite(o.aim.x + o.aim.z + o.at + o.n0 + o.took + o.gave) && g.teams[o.team] && ["march", "hold", "strike", "back", "regroup"].includes(o.phase) && (o.phase !== "back" && o.phase !== "regroup" || Number.isFinite(o.rally?.x + o.rally?.z)));
        for (const o of m.ops) for (const id of o.ids) { const u = g.get(id); u?.type === "unit" && u.team === t.id && rvDuty.set(u, o.id); }
      }
    },
    plan(g, t, first) {
      first || g.trial || rvThink(g, t);
    },
    // Remember which arms did the damage. Being hit tells a commander what is hitting him.
    hurt(g, e, amount, by, shot) {
      const t = g.teams[e.team];
      if (!t || by == null || !g.teams[by] || by === e.team) return;
      const a = shot?.from != null ? g.get(shot.from) : shot?.type === "unit" ? shot : null, w = g.war.rival.t;
      if (a && rvDuty.has(a)) { const op = w[a.team]?.ops.find((o) => o.id === rvDuty.get(a)); op && (op.gave += e.type === "unit" ? amount : amount * 0.35, op.allGave = (op.allGave || 0) + (e.type === "unit" ? amount : amount * 0.35)); }
      if (e.type !== "unit") return;
      const m = w[e.team], k = m?.know[by];
      if (m && rvDuty.has(e)) { const op = m.ops.find((o) => o.id === rvDuty.get(e)); op && (op.took += amount, op.phase === "strike" && (op.allTook = (op.allTook || 0) + amount)); }
      if (!k) return;
      const r = a ? a.type === "unit" ? gwRole(a.kind) : "wall" : "";
      r && r !== "wall" && (k.hurt[r] = (k.hurt[r] || 0) + amount);
    },
    // The first time the player lays eyes on a warlord's soldier away from home.
    second(g) {
      const w = g.war.rival;
      if (g.trial || g.time < 20 || Math.floor(g.time) % 2) return;
      for (const t of g.teams) {
        if (!t.id || t.alliance === 0 || t.out || w.words[t.id]?.contact) continue;
        const u = g.armies[t.id].find((u) => gwSees(g, 0, u));
        if (u && rvSay(g, t, "contact", { x: u.x, z: u.z, gap: 25 })) break;
      }
    },
    captured(g, site, to, from) {
      const t = g.teams[from];
      t && t.alliance !== 0 && g.teams[to]?.alliance === 0 && rvSay(g, t, "town", { x: Hs(site).x, z: Hs(site).z, gap: 30, fill: { town: site.name } });
    },
    falls(g, team) {
      const t = typeof team === "object" ? team : g.teams[team];
      t && t.id && t.alliance !== 0 && (g.war.rival.last = t.id, rvSay(g, t, "defeat", { gap: 0 }));
    },
    death(g, e, by) {
      if (e.kind === "villager" && by != null && g.war.rival.t[by]?.ops.some((o) => (o.kind === "raid" || o.kind === "feint") && o.phase === "strike" && $(o.aim, e) < 18 ** 2)) g.war.rival.t[by].stat.prey++;
      if (e.type !== "unit" || e.team < 0 || e.kind === "villager" || by == null || !g.teams[by]) return;
      const k = g.war.rival.t[by]?.know[e.team];
      k && (k.n = Math.max(0, k.n - 1));
    },
  });

  // Recruiting order for one training slot. A healer and a banner join any army large enough to use them.
  function rvOrder(g, t, turn, urgent) {
    const army = g.armies[t.id], out = [];
    if (t.age >= 3 && army.length >= 14 && turn % 5 === 0 && !urgent) army.some((u) => te[u.kind].heal) || out.push("abbot", "monk"), army.some((u) => te[u.kind].aura) || out.push("marshal", "herald");
    return out.push(...rvRecruits(g, t), "pikeman", "crossbow", "spearman", "archer", "militia"), out;
  }
  function rvRoles(g, t, D) {
    const list = rvRank(g, t).list;
    for (const job of ["bow", "horse", "line"]) D[job] = [...list.filter((x) => wo(job, x.kind)).slice(0, 2).map((x) => x.kind), ...D[job]];
  }

  // ----- On screen -----
  function rvAgo(s) {
    return s < 8 ? "now" : s < 90 ? Math.round(s / 5) * 5 + " s ago" : Math.round(s / 60) + " min ago";
  }
  // The age of a rival as far as the player's side has seen it.
  function rvKnownAge(g, t) {
    const a = gwIntel(g, 0).t[t.id]?.age;
    return a ? Ti[a] : "Age not known yet";
  }
  // One warlord in the Battle council: who he is and what your own scouts know about him. Nothing here is guessed.
  function rvCard(g, t) {
    if (!t.id || t.out || g.trial) return "";
    const lord = rvLord(t), k = g.war.rival?.t[0]?.know[t.id], n = k ? Math.round(k.n) : 0, top = k && Object.keys(k.roles).filter((r) => rvArms[r]).sort((a, b) => k.roles[b] - k.roles[a]), beaten = g.war.rival?.met?.[t.id];
    const seen = t.alliance === 0 ? "" : !k || k.at < 0 ? "Army not seen yet" : n < 1 ? "No troops in the field that you know of" : "About " + n + (n === 1 ? " soldier, " : " soldiers, ") + (g.time - k.at < 8 ? "in sight now" : "last seen " + rvAgo(g.time - k.at)) + (top.length && n > 2 ? ", mostly " + rvArms[top[0]] : "");
    return `<small class="rvName">${lord.name}, ${lord.title}</small>${seen ? `<small class="rvSeen">${seen}</small>` : ""}${beaten ? `<small class="rvSeen">You turned ${beaten === 1 ? "one attack" : beaten + " attacks"} back</small>` : ""}`;
  }
  gwOn("rivalView", {
    install(app) {
      const css = document.createElement("style");
      css.textContent = `
.commander .rvName{color:var(--gold);font-size:11.5px;margin-top:3px}
.commander .rvSeen{color:#f3e6c8;margin-top:2px}
.commander .locate:has(.rvName){align-items:flex-start}
.rvCrest{display:grid;justify-items:center;gap:4px;flex:none}
.rvCrest .crest{width:34px;height:39px;filter:drop-shadow(0 2px 3px #0008)}
.rvCrest::after{content:"";width:26px;height:4px;border-radius:2px;background:var(--team);box-shadow:0 0 0 1px #ffe9b83d}
#rvVoice{position:absolute;z-index:5;top:calc(var(--head) + var(--gap) + 14px);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:14px;width:max-content;max-width:min(560px,46vw);padding:12px 20px 12px 14px;border:1px solid #cfa866a6;border-radius:9px;background:linear-gradient(180deg,#16252af2,#101b1ff2);box-shadow:0 8px 26px #050c0e88,inset 0 1px 0 #ffe9b81f;color:var(--pale);text-align:left;cursor:pointer;font-family:inherit;animation:rvIn .28s ease-out}
#rvVoice[hidden]{display:none}
#rvVoice .rvCrest .crest{width:44px;height:50px}
#rvVoice .rvCrest::after{width:34px}
#rvVoice b{font:600 14.5px var(--serif);color:var(--gold)}
#rvVoice em{font-style:normal;font-size:11.5px;color:#aebbb4;margin-left:8px}
#rvVoice p{max-width:330px;margin:4px 0 0;font-size:14.5px;line-height:1.42;color:#fcf3d9;text-wrap:balance}
#rvVoice.out{opacity:0;transition:opacity .35s}
#rvVoice:not([hidden])~#news{margin-top:92px}
body:has(#lcOpen:not([hidden])) #rvVoice{margin-top:39px}
body:has(#lcOpen:not([hidden])) #rvVoice:not([hidden])~#news{margin-top:131px}
@keyframes rvIn{from{opacity:0;translate:0 -8px}}
@media (max-width:900px){#rvVoice{max-width:72vw}}
@media (prefers-reduced-motion:reduce){#rvVoice{animation:none}}`;
      document.head.append(css);
      const card = document.createElement("button"), news = document.getElementById("news");
      card.id = "rvVoice", card.type = "button", card.hidden = true, news.before(card);
      card.addEventListener("click", () => {
        const e = app.rvSpoke;
        card.hidden = true, e && Number.isFinite(e.x) && e.x !== null && (app.view.focus({ x: e.x, z: e.z }), app.view.ping({ x: e.x, z: e.z }, Ui[e.from]));
      });
    },
    news(app, e) {
      if (e.name !== "rvWord") return;
      const card = document.getElementById("rvVoice"), t = app.game?.teams[e.from];
      if (!card || !t) return true;
      const lord = rvLord(t);
      app.rvSpoke = e, card.className = "", card.hidden = false;
      card.innerHTML = `<span class="rvCrest" style="--team:${Ui[t.id]}">${nr(t.faction)}</span><span><b>${lord.name}</b><em>${lord.title}</em><p>“${e.line}”</p></span>`;
      card.style.animation = "none", card.offsetWidth, card.style.animation = "";
      clearTimeout(app.rvTimer), app.rvTimer = setTimeout(() => { card.className = "out", app.rvTimer = setTimeout(() => card.hidden = true, 360); }, 4200 + e.line.length * 45);
      return true;
    },
  });
