  // ===== Legions: armies led by a named marshal, with orders that last =====
  // g.war.legion = { n: last id, l: [legion], seen: { legionId: what the player last saw of a rival marshal } }
  // legion = { id, team, no, dev, pat, name, trait, star: unit id, o: {k, x, z, id, foe, by, at}, run, ph, pt, size, rec, full, r: record, log, past, away, next, ... }
  //   o.by  0 the Steward or a rival commander, 1 the player
  //   run   true: this file moves the troops. false: the campaign planner does, and o only describes what they are doing
  // Soldiers carry u.army (legion id), u.star (the marshal) and u.lg (legion id while they follow a standing order).
  // A soldier under a standing order is "manual" to every other planner. Any order the player gives clears u.lg, so it always wins.

  var lgTraits = {
    drill: { name: "Drillmaster", about: "While the army rests, one recruit near the marshal becomes a veteran every 45 seconds." },
    raider: { name: "Raider", about: "The army takes 12 gold from every villager, wagon and work building it brings down." },
    siege: { name: "Siegemaster", about: "Siege engines near the marshal reload a fifth faster." },
    mender: { name: "Quartermaster", about: "The wounded of this army slowly recover wherever they rest." },
    storm: { name: "Stormleader", about: "Soldiers near the marshal strike a tenth harder." },
    iron: { name: "Ironwall", about: "Soldiers near the marshal lose a tenth less health." },
  };
  var lgOrders = {
    hold: { name: "Hold", about: "Stand at a town or a stretch of ground. Meet anyone who comes close, then return." },
    advance: { name: "Advance", about: "March in formation and take a town or a rival Hall." },
    raid: { name: "Raid", about: "Strike villagers, wagons and farms. Keep away from forts and stronger armies." },
    siege: { name: "Besiege", about: "Break a fort, a Hall or a Great Work. Engines fire from behind the line." },
    reserve: { name: "Reserve", about: "Wait near a depot and march to whoever is hard pressed." },
  };
  // Every legion keeps its sign for life, whoever leads it. 24x24 solid shapes.
  var lgSigns = [
    ["Sun", "M12 1L13.9 5.4L17.5 2.5L17.2 7.1L21.5 6.5L18.6 10.1L23 12L18.6 13.9L21.5 17.5L17.2 16.9L17.5 21.5L13.9 18.6L12 23L10.1 18.6L6.5 21.5L6.8 16.9L2.5 17.5L5.4 13.9L1 12L5.4 10.1L2.5 6.5L6.8 7.1L6.5 2.5L10.1 5.4Z"],
    ["Tower", "M5 2.2H8.2V4.8H10.4V2.2H13.6V4.8H15.8V2.2H19V8.4L17 10.4V21.8H7V10.4L5 8.4Z"],
    ["Thunder", "M14.6 1.2L4.4 13.8H10.8L8.4 22.8L19.8 9.4H13.2Z"],
    ["Moon", "M16.6 2A10.4 10.4 0 1 0 21.8 15.6A8.3 8.3 0 1 1 16.6 2Z"],
    ["Hammer", "M3.6 3.2H20.4V10.6H14.4V22H9.6V10.6H3.6Z"],
    ["Star", "M12 1.4L14.7 8.6L22.4 8.9L16.4 13.7L18.5 21.1L12 16.8L5.5 21.1L7.6 13.7L1.6 8.9L9.3 8.6Z"],
    ["Flame", "M12.6 1.2C13.4 5.6 19.6 8.4 19.6 15C19.6 19.6 16.2 22.8 12 22.8C7.8 22.8 4.4 19.6 4.4 15.4C4.4 11.8 6.4 9.8 7.4 7.4C8.8 8.8 9.4 10 9.6 11.4C11.6 8.8 12.8 5.4 12.6 1.2Z"],
    ["Arrow", "M12 1.2L20 15.6L14.3 12.8V22.6H9.7V12.8L4 15.6Z"],
    ["Mountain", "M1 20.8L8.8 4.6L12.8 12.4L15.4 8.2L23 20.8Z"],
    ["Oak", "M12 1.2C14.4 1.8 15.8 3.4 15.8 5.4C18.4 5.4 20.2 7.4 19.4 9.8C21.6 11 21.8 14 19.6 15.4C19 17.6 16 18.4 13.4 17.4V22.8H10.6V17.4C8 18.4 5 17.6 4.4 15.4C2.2 14 2.4 11 4.6 9.8C3.8 7.4 5.6 5.4 8.2 5.4C8.2 3.4 9.6 1.8 12 1.2Z"],
    ["Wave", "M1.4 5.2C4.8 1.8 8.2 1.8 12 5C15.2 7.6 18.6 7.6 22.6 4.4V9.2C18.8 12.4 15 12.2 11.6 9.6C8.4 7 5 7.2 1.4 10.4ZM1.4 14.4C4.8 11 8.2 11 12 14.2C15.2 16.8 18.6 16.8 22.6 13.6V18.4C18.8 21.6 15 21.4 11.6 18.8C8.4 16.2 5 16.4 1.4 19.6Z"],
    ["Anchor", "M12 1.2A3.4 3.4 0 0 0 10.4 7.6V9.4H6.4V12.4H10.4V18.6C7.8 18.2 5.8 16.6 5 14.2L7.2 14.4L4.4 10.2L1.4 14.4L3 14.2C3.8 18.8 7.4 22 12 22.8C16.6 22 20.2 18.8 21 14.2L22.6 14.4L19.6 10.2L16.8 14.4L19 14.2C18.2 16.6 16.2 18.2 13.6 18.6V12.4H17.6V9.4H13.6V7.6A3.4 3.4 0 0 0 12 1.2Z"],
  ];
  // Given names, then family names. Jade and Japan put the family first.
  var lgNames = {
    vale: ["Edda Rowan Aldith Corwin Maud Garrick Tamsin Osric Wystan Isemay Hale Brenna", "Voss,Thorne,Hartwell,Ashdown,Fenwick,Blackmere,Holloway,Wexcombe,Quill,Carrow,Marrow,Strand"],
    fjord: ["Ragna Halvar Sigrun Eskil Ylva Kettil Runa Bjarke Gudrid Torben Solveig Arnkel", "Stormhand,Grayoar,Frostholm,Wolfsund,Skarde,Hailbrow,Seamark,Stonefell,Oakenkeel,Ashvik,Ravnsund,Coldwater"],
    dune: ["Samira Idris Zahra Khalil Nadira Farid Soraya Yusra Hamdan Rashad Leyan Munir", "al-Nasim,al-Qadim,al-Badir,al-Zuhri,al-Sabbar,al-Marwan,al-Tahir,al-Wadi,al-Najm,al-Sahar,al-Rimal,al-Ghazir"],
    jade: ["Ruolan Bolin Zhenya Yuming Daiyun Kesong Lianhua Wenbo Jiarui Shuren Qingyan Haoran", "Shen,Lu,Han,Qiao,Tao,Fang,Bai,Luo,Xue,Gao,Meng,Yan"],
    japan: ["Renjiro Chiyo Masato Kaede Haruto Shizuka Genta Naoki Asuka Tetsuya Hanae Sorao", "Hayase,Tsukino,Morikage,Arakida,Shiraishi,Kanzaki,Hoshikawa,Narumi,Takamori,Fujishiro,Iwakura,Aomine"],
    france: ["Aveline Thibault Solange Gaston Eloise Renard Clemence Lucien Ysabeau Armand Odile Perrin", "de Montclair,de Valombre,Rochefontaine,Lamarque,Duchesne,de Brisac,Fontrevault,de Sauveterre,Malaval,de Corbigny,Hautecoeur,Tournemine"],
    spain: ["Ines Alonso Catalina Esteban Beatriz Mateo Lucia Gonzalo Elvira Tomas Leonor Bastian", "de Valmora,Quintero,Montalvo,del Rio,Arriaga,de Olmedo,Barranco,Castellar,de Sotomar,Villalba,Peralta,del Encinar"],
    rome: ["Livia Cassian Sabina Quintus Marcia Aulus Flavia Decimus Drusa Lucan Aelia Septimus", "Corvinus,Varinius,Stellatus,Aquilanus,Severan,Falconius,Tiburtan,Nerullus,Montanus,Calvinian,Ostiensis,Ferratus"],
  };
  var lgSizes = [12, 24, 40], lgFresh = () => ({ b: 0, w: 0, t: 0, k: 0, l: 0, wo: 0, rt: 0, d: 0 });
  var lgTallies = new WeakMap();
  var lgCampaign = (u) => !!u.squad && (u.squad.startsWith("field") || u.squad.startsWith("siege"));
  // The Steward, an ally or a rival is leading its own campaign.
  var lgLed = (t) => t.orders.army && t.policy.army !== "muster";
  var lgWorth = (u) => { const c = te[u.kind].cost; return (c.food + c.wood + c.gold + c.stone) * u.hp / u.max * (1 + 0.15 * (u.vrk || 0)); };
  var lgFar = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  var lgTile = (g, p) => ({ x: Ie(p.x, 1, roadW - 1), z: Ie(p.z, 1, g.height - 1) });

  function lgOne(g, id) {
    return g.war.legion.l.find((l) => l.id === id) || null;
  }
  function lgMarshal(g, l) {
    const u = l.star && g.get(l.star);
    return u && u.hp > 0 && u.team === l.team ? u : null;
  }
  function lgName(l) {
    return l.name || lgHost(l);
  }
  function lgHost(l) {
    return lgSigns[l.dev][0] + " Legion";
  }
  function lgSlots(g, t) {
    return t.age < 2 ? 0 : Math.min(t.age - 1, 3) + (t.age === 4 && g.options.worldSize === "grand" ? 1 : 0);
  }
  // Where is this, in words the player knows. Towns and capitals are public knowledge.
  function lgPlace(g, p) {
    let best = null, near = 26;
    for (const s of g.sites) { const d = lgFar(s, p); d < near && (near = d, best = "near " + s.name); }
    for (const t of g.teams) if (!t.out) { const d = lgFar(t.home, p) - 4; d < near && (near = d, best = t.id === 0 ? (lgFar(t.home, p) < 13 ? "at our Hall" : "near our Hall") : "near the " + Ht[t.faction].short + " Hall"); }
    if (best) return best;
    const s = rn(g.sites, p);
    return s && lgFar(s, p) < 60 ? "on the road to " + s.name : "in open country";
  }
  // The same in a word or two, for the narrow card.
  function lgNear(g, p) {
    let best = "", near = 26;
    for (const s of g.sites) { const d = lgFar(s, p); d < near && (near = d, best = s.name); }
    for (const t of g.teams) if (!t.out) { const d = lgFar(t.home, p) - 4; d < near && (near = d, best = t.id === 0 ? "home" : Ht[t.faction].short); }
    return best;
  }
  function lgWrite(g, l, text) {
    l.log.push({ t: Math.round(g.time), s: gwText(text) }), l.log.length > 6 && l.log.shift();
  }

  // ----- Head count, once a second. Nothing here is saved. -----
  function lgTally(g, l) {
    let map = lgTallies.get(g);
    map || lgTallies.set(g, map = new Map());
    let c = map.get(l.id);
    c && c.l === l || map.set(l.id, c = { l, m: [], duty: [], body: [], tail: [], own: 0, x: 0, z: 0, s: 0, hp: 1, roles: {}, worth: 0, foe: { n: 0, x: 0, z: 0, v: 0 }, hungry: 0, morale: 100, at: -1 });
    return c;
  }
  function lgCount(g) {
    const W = g.war.legion, tallies = new Map();
    W.l.some((l) => g.teams[l.team].out) && (W.l = W.l.filter((l) => !g.teams[l.team].out));
    for (const l of W.l) { const c = lgTally(g, l); c.m.length = 0, tallies.set(l.id, c); }
    for (const t of g.teams) if (!t.out) for (const u of g.armies[t.id]) if (u.army) {
      const c = tallies.get(u.army);
      if (!c || c.l.team !== u.team) u.army = 0, u.star = false, u.lg = 0;
      else if (u.hp > 0) {
        // A garrison is no longer part of a marching army. The marshal and hand-picked legions keep their own.
        u.post && !u.star && !c.l.run && !u.manual ? u.army = 0 : c.m.push(u);
      }
    }
    for (const c of tallies.values()) lgSum(g, c);
  }
  function lgSum(g, c) {
    const l = c.l, star = lgMarshal(g, l);
    c.duty.length = c.body.length = c.tail.length = c.own = c.s = c.worth = c.hungry = 0, c.roles = {}, c.at = g.ticks;
    let hp = 0, morale = 0;
    for (const u of c.m) {
      const away = u.post || u.climb || u.gallery || u.manual && u.lg !== l.id, role = gwRole(u.kind);
      c.roles[role] = (c.roles[role] || 0) + 1, hp += u.hp / u.max, morale += u.morale ?? 100, u.hungry > 0 && c.hungry++;
      u.manual && u.lg !== l.id && !u.post && c.own++;
      away || (c.duty.push(u), c.s += u.hp / u.max, c.worth += lgWorth(u));
    }
    const n = c.m.length;
    c.hp = n ? hp / n : 0, c.morale = n ? Math.round(morale / n) : 100;
    if (!n) return void (c.x = g.teams[l.team].home.x, c.z = g.teams[l.team].home.z);
    // The army stands where most of it stands: the densest of a dozen soldiers, or the marshal when his men are with him.
    const list = c.duty.length ? c.duty : c.m, step = Math.max(1, Math.floor(list.length / 12));
    let seat = null, most = -1;
    const crowd = (p) => { let k = 0; for (const u of list) $(u, p) < 121 && k++; return k; };
    for (let i = 0; i < list.length; i += step) { const k = crowd(list[i]) + (list[i] === star ? list.length * 0.25 : 0); k > most && (most = k, seat = list[i]); }
    let x = 0, z = 0, k = 0;
    for (const u of list) $(u, seat) < 196 && (x += u.x, z += u.z, k++);
    c.x = x / k, c.z = z / k;
    for (const u of c.duty) ($(u, c) < 28 ** 2 ? c.body : c.tail).push(u);
  }
  // Rival soldiers this side can see near a point.
  function lgFoe(g, team, p, r) {
    const side = g.teams[team].alliance, f = { n: 0, x: 0, z: 0, v: 0 };
    g.nearby({ x: p.x, z: p.z, team }, r, (u) => {
      if (u.type !== "unit" || !g.hostile(team, u.team) || gwRole(u.kind) === "worker" || !gwSees(g, side, u)) return;
      f.n++, f.x += u.x, f.z += u.z, f.v += lgWorth(u);
    }, false, false, true);
    return f.n && (f.x /= f.n, f.z /= f.n), f;
  }

  // ----- Raising legions and filling their ranks -----
  function lgCreate(g, t) {
    const W = g.war.legion, mine = W.l.filter((l) => l.team === t.id), no = [1, 2, 3, 4].find((n) => !mine.some((l) => l.no === n));
    if (!no || mine.length >= lgSlots(g, t)) return null;
    let dev = (g.options.seed * 7 + t.id * 5 + no * 3) % lgSigns.length;
    while (W.l.some((l) => l.dev === dev && (l.team === t.id || W.l.length < lgSigns.length))) dev = (dev + 1) % lgSigns.length;
    const l = { id: ++W.n, team: t.id, no, dev, pat: (g.options.seed + t.id + no) % 4, name: "", trait: "", star: 0, o: { k: "", x: 0, z: 0, id: 0, foe: -1, by: 0, at: g.time }, run: false, ph: "stand", pt: g.time, size: 24, rec: true, full: 0, r: lgFresh(), log: [], past: [], away: null, next: 0, hot: -100, bat: null, sent: 0, px: 0, pz: 0, said: -100, tr: 0 };
    return W.l.push(l), W.l.sort((a, b) => a.team - b.team || a.no - b.no), l;
  }
  function lgDrop(g, l) {
    for (const u of g.units) if (u.army === l.id) lgFree(g, u), u.army = 0, u.star = false;
    g.war.legion.l = g.war.legion.l.filter((q) => q !== l);
  }
  // Back to the other planners. Never touches a soldier under the player's own order.
  function lgFree(g, u) {
    u.lg && u.manual && !u.post && g.command(u, "release", null, true), u.lg = 0;
  }
  function lgFill(g, t) {
    const W = g.war.legion, led = lgLed(t), troops = g.armies[t.id], mine = W.l.filter((l) => l.team === t.id);
    if (!led && !mine.some((l) => l.run && l.rec)) return;
    const open = (u) => u.hp > 0 && !u.manual && !u.post && !u.climb && u.sentry == null && u.order !== "post" && (led ? lgCampaign(u) : !(te[u.kind].vision >= 13));
    const free = troops.filter((u) => !u.army && open(u));
    if (led) {
      const host = mine.filter((l) => !l.run), n = free.length + host.reduce((s, l) => s + lgTally(g, l).m.length, 0), slots = lgSlots(g, t);
      const want = Math.min(slots - mine.length + host.length, n >= 44 ? 4 : n >= 32 ? 3 : n >= 20 ? 2 : n >= 8 ? 1 : 0);
      if (host.length < want) {
        const l = lgCreate(g, t), share = Math.floor(n / want);
        if (l) {
          const big = host.map((h) => lgTally(g, h)).sort((a, b) => b.m.length - a.m.length)[0];
          for (const u of free.splice(0, share)) u.army = l.id;
          // A second army is split from the largest one, whole companies at a time.
          let left = share - troops.filter((u) => u.army === l.id).length;
          if (big && left > 0) for (const u of big.m.filter((u) => !u.star && !u.manual && !u.post).sort((a, b) => (b.squad || "").localeCompare(a.squad || "") || a.id - b.id).slice(0, Math.min(left, big.m.length >> 1))) u.army = l.id;
          l.size = share;
        }
      }
      for (const l of host) l.size = Math.max(8, Math.ceil(n / Math.max(1, host.length)));
    }
    if (!free.length) return;
    const list = W.l.filter((l) => l.team === t.id && (!l.run || l.rec)).map((l) => {
      const squads = {};
      let n = 0;
      for (const u of troops) u.army === l.id && (n++, u.squad && (squads[u.squad] = (squads[u.squad] || 0) + 1));
      return { l, n, squads, roles: { ...lgTally(g, l).roles } };
    });
    for (const u of free) {
      const role = gwRole(u.kind);
      let best = null, top = 0;
      for (const q of list) {
        if (q.l.run && (q.n >= q.l.size || u.mission || u.raidUntil > g.time)) continue;
        // A role the army is short of counts for more than bare numbers.
        const need = (q.l.size - q.n) / q.l.size + 1.2 * Math.max(0, lgShare(q.l, role) - (q.roles[role] || 0) / Math.max(4, q.n)) + (q.l.run ? 0.05 : 0.02) + (!q.l.run && q.squads[u.squad] ? 0.7 : 0);
        // Squads of the campaign march together, so they belong to one army.
        need > top && (top = need, best = q);
      }
      best && (u.army = best.l.id, best.n++, best.roles[role] = (best.roles[role] || 0) + 1, u.squad && (best.squads[u.squad] = (best.squads[u.squad] || 0) + 1));
    }
  }
  function lgShare(l, role) {
    const k = l.o.k;
    return ({ foot: 0.24, spear: 0.18, shock: 0.12, bow: 0.24, horse: k === "raid" ? 0.6 : 0.16, siege: k === "siege" ? 0.25 : k === "raid" ? 0 : 0.08, support: 0.06 })[role] || 0;
  }

  // ----- The marshal -----
  function lgBaptize(g, l) {
    const t = g.teams[l.team], [first, last] = lgNames[t.faction].map((s, i) => s.split(i ? "," : " ")), used = new Set(g.war.legion.l.flatMap((q) => [q.name, ...q.past.map((p) => p.n)]).flatMap((n) => n.split(" ")));
    const seed = g.options.seed * 31 + l.id * 17 + l.r.d * 7 + l.team;
    const pick = (list, salt) => { for (let i = 0; i < list.length; i++) { const n = list[(Math.floor(qu(seed, salt) * 997) + i) % list.length]; if (!n.split(" ").some((w) => w.length > 2 && used.has(w))) return n; } return list[seed % list.length]; };
    const a = pick(first, 11), b = pick(last, 23);
    l.name = t.faction === "jade" || t.faction === "japan" ? b + " " + a : a + " " + b;
    const u = lgMarshal(g, l), role = u ? gwRole(u.kind) : "foot", keys = Object.keys(lgTraits);
    // A rider is likelier to be a raider, a shield bearer a wall. Any marshal can turn out any way.
    const luck = keys.map((k, i) => qu(seed, 101 + i * 13) + ({ horse: { raider: 0.35, storm: 0.15 }, shock: { storm: 0.35 }, foot: { iron: 0.3, drill: 0.1 }, spear: { iron: 0.25, drill: 0.15 }, bow: { mender: 0.2, siege: 0.15 } }[role]?.[k] || 0) - (g.war.legion.l.some((q) => q !== l && q.team === l.team && q.trait === k) ? 0.6 : 0));
    l.trait = keys[luck.indexOf(Math.max(...luck))];
  }
  function lgRaise(g, l, c) {
    if (lgMarshal(g, l) || l.away || c.m.length < 5 || g.time < l.next) return;
    let best = null, top = -1;
    for (const u of c.m) {
      const d = te[u.kind];
      if (u.post || u.climb || !d.damage || d.role === "Siege" || d.heal || d.vision >= 13 || d.large) continue;
      const v = (u.vrk || 0) * 900 + (u.xp || 0) + u.max * 0.25 + (d.aura ? 250 : 0);
      v > top && (top = v, best = u);
    }
    if (!best) return;
    // Wait a little for someone to make a name in battle.
    if (!(best.xp > 0) && !l.past.length && g.time - l.o.at < 45 && l.r.b === 0) return;
    const past = l.past.at(-1);
    best.star = true, l.star = best.id, lgBaptize(g, l), l.tr = g.time;
    lgWrite(g, l, l.name + " raised from the ranks as marshal");
    if (l.team === 0) gwSay(g, past ? l.name + " takes up the banner of " + past.n + "." : l.name + " now leads the " + lgHost(l) + ". " + lgTraits[l.trait].name + ".", { icon: "Flag", x: best.x, z: best.z });
  }
  // A marshal with friends near is carried from the field the first time, and with luck after that. Alone, he dies.
  function lgFall(g, l, u, by) {
    const t = g.teams[l.team], place = lgPlace(g, u);
    let near = 0;
    g.nearby(u, 8, (q) => { q.type === "unit" && q !== u && g.friendly(q.team, u.team) && gwRole(q.kind) !== "worker" && near++; });
    const saved = near >= 1 && qu(u.id + l.r.wo * 7 + l.r.d * 3, g.ticks) < (l.r.wo ? near >= 4 ? 0.65 : 0.4 : 1), seen = l.team !== 0 && !!g.visible[Le(u.x, u.z)] && !!g.war.legion.seen[l.id];
    l.star = 0;
    const foe = by != null && by >= 0 && g.teams[by] ? " by " + Ht[g.teams[by].faction].short : "";
    if (saved) {
      l.r.wo++, l.away = { kind: u.kind, variant: u.variant, vrk: u.vrk || 0, xp: Math.round(u.xp || 0), until: Math.round(g.time + 70 + 40 * Math.min(2, l.r.wo - 1)) };
      lgWrite(g, l, l.name + " wounded" + foe + " " + place);
      l.team === 0 ? gwSay(g, l.name + " is down " + place + ", but the guard carried the marshal off alive.", { icon: "Heart", x: u.x, z: u.z, alert: true })
        : seen && gwSay(g, l.name + " of " + Ht[t.faction].short + " was wounded " + place + " and carried off.", { icon: "Flag", x: u.x, z: u.z });
    } else {
      l.r.d++, l.past.push({ n: l.name, t: Math.round(g.time), s: place, b: l.r.b }), l.past.length > 4 && l.past.shift(), l.next = Math.round(g.time + 20);
      lgWrite(g, l, l.name + " fell" + foe + " " + place);
      l.team === 0 ? gwSay(g, l.name + " fell " + place + ". The " + lgHost(l) + " will remember.", { icon: "Heart", x: u.x, z: u.z, alert: true })
        : seen && gwSay(g, l.name + " of " + Ht[t.faction].short + " has fallen " + place + ".", { icon: "Flag", x: u.x, z: u.z });
      const s = g.war.legion.seen[l.id];
      s && seen && (s.fell = Math.round(g.time));
    }
  }
  // He comes back at the price of a soldier of his kind and needs a place among the living, so nobody gets a free man.
  function lgReturn(g, l) {
    const a = l.away, t = g.teams[l.team];
    if (!a || g.time < a.until) return;
    const d = te[a.kind], cost = g.unitCost(t, a.kind), at = d && lgDepot(g, t, t.home);
    if (d && at && Ac(t, cost) && t.pop + t.reserved + d.pop <= t.cap) {
      const u = g.spawn(t, a.kind, at.x, at.z);
      if (u) {
        Ws(t, cost), u.variant = a.variant, u.vrk = a.vrk || undefined, u.xp = a.xp, u.max = g.stats(u).hp, u.hp = u.max;
        u.army = l.id, u.star = true, l.star = u.id, l.away = null, l.tr = g.time, g.refresh();
        lgWrite(g, l, l.name + " back in the saddle");
        l.team === 0 && gwSay(g, l.name + " has recovered and rejoins the " + lgHost(l) + ".", { icon: "Flag", x: u.x, z: u.z });
        return;
      }
    }
    if (g.time > a.until + 200) l.away = null, l.past.push({ n: l.name, t: Math.round(g.time), s: "", b: l.r.b }), l.past.length > 4 && l.past.shift(), l.r.d++, lgWrite(g, l, l.name + " never returned from the sickbed");
  }

  // ----- Traits. The same for every side, felt only near the marshal. -----
  function lgAura(g, l, c) {
    const star = lgMarshal(g, l);
    if (!star) return;
    if (l.trait === "siege") for (const u of c.m) te[u.kind].role === "Siege" && u.cd > 0 && $(u, star) < 196 && (u.cd = Math.max(0, u.cd - 0.22));
    if (l.trait === "mender") for (const u of c.m) u.hp < u.max && g.time - u.hit > 8 && (u.hp = Math.min(u.max, u.hp + 0.7));
    if (l.trait === "drill" && g.time - l.hot > 15 && g.time - l.tr >= 45) {
      const u = c.m.filter((u) => !u.vrk && vEl(u.kind) && $(u, star) < 196).sort((a, b) => (b.xp || 0) - (a.xp || 0) || a.id - b.id)[0];
      if (u) {
        const part = u.hp / u.max;
        l.tr = Math.round(g.time), u.xp = Math.max(u.xp || 0, vNext(u.kind, 0)), u.vrk = 1, u.max = g.stats(u).hp, u.hp = u.max * part, g.version++;
      }
    }
  }

  // ----- Depots: a Hall or a held town. -----
  function lgDepot(g, t, from) {
    const hall = g.get(t.hall), list = [];
    hall?.done && hall.hp > 0 && list.push({ x: t.home.x, z: t.home.z, hall: true });
    for (const s of g.sites) s.owner === t.id && !s.contested && list.push({ x: s.x, z: s.z, site: s.id });
    const d = rn(list, from);
    if (!d) return null;
    const mid = { x: roadW / 2, z: g.height / 2 }, a = Math.atan2(mid.x - d.x, mid.z - d.z), r = d.hall ? 10 : 4.6, p = g.nav.open(lgTile(g, { x: d.x + Math.sin(a) * r, z: d.z + Math.cos(a) * r }), t.id, 8);
    return p && { ...d, x: p.x, z: p.z };
  }

  // ----- Standing orders -----
  // kind: hold advance raid siege reserve, or "" to hand the army back to the Steward.
  function lgOrder(g, l, kind, p = {}, by = 1) {
    if (!kind) {
      for (const u of g.units) u.army === l.id && lgFree(g, u);
      l.run = false, l.o = { k: "", x: 0, z: 0, id: 0, foe: -1, by: 0, at: g.time }, l.ph = "stand", l.sent = 0;
      return true;
    }
    if (!Object.hasOwn(lgOrders, kind)) return false;
    const t = g.teams[l.team], q = lgTile(g, Number.isFinite(p.x + p.z) ? p : lgDepot(g, t, lgTally(g, l)) || t.home);
    l.o = { k: kind, x: Math.round(q.x * 10) / 10, z: Math.round(q.z * 10) / 10, id: p.id || 0, foe: p.foe ?? -1, by, at: g.time }, Number.isFinite(p.a) && (l.o.a = p.a);
    l.run || (l.size = lgSizes.find((n) => n >= lgTally(g, l).m.length) || 40);
    l.run = true, l.full = 0, lgPhase(g, l, "march"), l.help = 0, l.near = 0, l.tries = 0;
    return true;
  }
  function lgPhase(g, l, ph) {
    l.ph = ph, l.pt = Math.round(g.time * 10) / 10, l.sent = 0;
  }
  // The order that fits what was pointed at, as the player sees it.
  function lgFit(g, l, target, point) {
    const t = g.teams[l.team], b = target?.type === "site" ? target : target?.site ? g.get(target.site) : null, side = t.alliance;
    if (b) return { k: b.owner >= 0 && g.friendly(b.owner, l.team) ? "hold" : "advance", x: b.x, z: b.z, id: b.id };
    if (target && g.hostile(l.team, target.team) && gwSees(g, side, target)) {
      if (target.type === "unit") return gwRole(target.kind) === "worker" ? { k: "raid", x: target.x, z: target.z } : { k: "hold", x: target.x, z: target.z };
      if (target.kind === "hall") return { k: "advance", x: target.x, z: target.z, id: target.id, foe: target.team };
      if (Me[target.kind].seats || Me[target.kind].range || target.lcIndex != null || Me[target.kind].size >= 5 || Me[target.kind].line) return { k: "siege", x: target.x, z: target.z, id: target.id, foe: target.team };
      return { k: "raid", x: target.x, z: target.z, id: target.id, foe: target.team };
    }
    const p = target || point, foe = g.teams.find((q) => !q.out && g.hostile(l.team, q.id) && lgFar(q.home, p) < 6);
    if (foe) return { k: "advance", x: foe.home.x, z: foe.home.z, id: foe.hall, foe: foe.id };
    const work = typeof wkList === "function" && wkList(g).find((w) => lgFar(w, p) < 6 && g.hostile(l.team, w.team));
    if (work) return { k: "siege", x: work.x, z: work.z, id: work.id, foe: work.team };
    const site = rn(g.sites, p, (s) => lgFar(s, p) < 5.5);
    if (site) return lgFit(g, l, site, p);
    if (lgFar(t.home, p) < 9) return { k: "reserve", x: p.x, z: p.z };
    return { k: "hold", x: p.x, z: p.z };
  }
  // A sensible target for an order given by button, from what this side knows.
  function lgGuess(g, l, kind) {
    const t = g.teams[l.team], c = lgTally(g, l), from = c.m.length ? c : t.home, intel = gwIntel(g, t.alliance), foes = g.opponents(t), at = (p, id = 0, foe = -1) => p && { x: p.x, z: p.z, id, foe };
    if (kind === "hold") {
      const own = g.sites.filter((s) => s.owner >= 0 && g.friendly(s.owner, t.id)), risk = (s) => lgFar(s, from) + 0.6 * Math.min(...foes.map((f) => lgFar(s, f.home)), 999) - (s.contested ? 60 : 0);
      const s = own.sort((a, b) => risk(a) - risk(b))[0];
      return s ? at(s, s.id) : at(from);
    }
    if (kind === "advance") {
      const s = rn(g.sites.filter((s) => (s.owner < 0 || g.hostile(t.id, s.owner)) && !(s.rebuild > g.time)), from), f = g.targetFor(t);
      return s && (!f || lgFar(s, from) < lgFar(f.home, from) * 0.8) ? at(s, s.id) : f ? at(f.home, f.hall, f.id) : null;
    }
    if (kind === "raid") {
      let best = null, top = Infinity;
      for (const id in intel.b) {
        const b = intel.b[id];
        if (!lgSoft(b.kind) || g.teams[b.team].out || lgGuarded(g, t, b)) continue;
        const d = lgRisk(g, t, b) + lgFar(b, from);
        d < top && (top = d, best = at(b, Number(id), b.team));
      }
      if (best) return best;
      const f = g.targetFor(t);
      return f ? at(lgTile(g, { x: f.home.x + (from.x - f.home.x) * 0.22, z: f.home.z + (from.z - f.home.z) * 0.22 }), 0, f.id) : null;
    }
    if (kind === "siege") {
      let best = null, top = Infinity;
      for (const id in intel.b) {
        const b = intel.b[id];
        if (b.kind !== "tower" && b.kind !== "keep" || g.teams[b.team].out) continue;
        const d = lgFar(b, from) - (b.kind === "keep" ? 10 : 0);
        d < top && (top = d, best = at(b, Number(id), b.team));
      }
      const f = g.targetFor(t);
      return best || (f ? at(f.home, f.hall, f.id) : null);
    }
    return at(lgDepot(g, t, from) || t.home);
  }
  // How well watched a spot is, from this side's own reports: rival armies seen near it lately, and how close its Hall is.
  function lgRisk(g, t, b) {
    let v = -0.7 * Math.min(26, lgFar(b, g.teams[b.team].home));
    for (const h of gwIntel(g, t.alliance).h) g.time - h.at < 60 && lgFar(h, b) < 13 && (v += h.n * 1.2);
    return v;
  }
  var lgSoftKinds = new Set(["farm", "mill", "camp", "mine", "house", "market"]);
  var lgSoft = (kind) => lgSoftKinds.has(kind);
  // Known towers and Citadels near a point, from this side's own reports.
  function lgGuarded(g, t, p, pad = 0) {
    for (const f of Object.values(g.sidePlans[t.alliance].forts || {})) if (lgFar(f, p) < f.radius + pad && !g.teams[f.team].out) return f;
    return null;
  }

  function lgOurs(g, l, u) {
    return u.hp > 0 && !(u.rout > g.time) && u.army === l.id && !u.post && !u.climb && !u.gallery && (!u.manual || u.lg === l.id);
  }
  // Issue an order and mark who follows it. Only soldiers that are free or already ours are ever passed in.
  function lgSend(g, l, units, p, order, opt = {}) {
    const list = units.filter((u) => lgOurs(g, l, u));
    if (!list.length) return 0;
    const t = g.teams[l.team], at = g.nav.open(lgTile(g, p), t.id, 9);
    if (!at) return 0;
    const band = g.formation(list, at, order, true, { forts: g.sidePlans[t.alliance].forts, ...opt });
    return lgMark(l, list), band ? band.slots.length : 0;
  }
  function lgMark(l, list) {
    for (const u of list) u.manual && (u.lg = l.id);
  }
  // Turn towards the likeliest trouble: the nearest rival capital.
  function lgFacing(g, l, p) {
    if (l.o.a != null) return l.o.a;
    const f = rn(g.opponents(g.teams[l.team]).map((t) => t.home), p);
    return f ? Math.atan2(f.x - p.x, f.z - p.z) : 0;
  }
  function lgPost(g, l, s) {
    const a = lgFacing(g, l, s), r = s.size / 2 + 2.4;
    return { x: s.x + Math.sin(a) * r, z: s.z + Math.cos(a) * r };
  }

  function lgRun(g, l, c) {
    const t = g.teams[l.team], o = l.o;
    // The head count is up to a second old. Anyone the player has spoken to since then is no longer ours to move.
    for (const k of ["duty", "body", "tail"]) c[k] = c[k].filter((u) => lgOurs(g, l, u));
    if (!c.duty.length) return void (l.sent = 0);
    const body = c.body, age = g.time - l.pt, busy = g.time - l.hot < 4;
    // ----- what does the order point at now -----
    let site = o.id < 0 ? g.get(o.id) : null, b = o.id > 0 ? g.get(o.id) : null, aim = { x: o.x, z: o.z };
    if (o.foe >= 0 && g.teams[o.foe]?.out || o.k === "siege" && l.near && !b && !lgKnownThere(g, t, o)) return lgDone(g, l, c);
    if (site) {
      const ours = site.owner >= 0 && g.friendly(site.owner, l.team);
      if (o.k === "advance" && ours) {
        lgWrite(g, l, "Took " + site.name), l.o = { ...o, k: "hold", at: g.time }, lgPhase(g, l, "stand");
        return;
      }
      aim = lgPost(g, l, site);
    } else if (o.k === "advance" && o.foe >= 0) aim = g.teams[o.foe].home;
    if (o.k === "hold" || o.k === "reserve") aim = g.nav.open(aim, t.id, 9) || aim;

    // ----- badly hurt: break off, refit, come back -----
    if (l.ph !== "refit") l.full = Math.max(l.full, c.s);
    const depot = lgDepot(g, t, c), safe = depot ? lgFar(depot, c) : 999, floor = o.k === "hold" ? 0.3 : 0.45;
    c.foe = lgFoe(g, l.team, o.k === "hold" && l.ph !== "march" ? aim : c, 15);
    if (l.ph !== "refit" && depot && l.full >= 5 && c.s < l.full * floor && safe > 13) {
      lgPhase(g, l, "refit"), l.back = 0;
      l.team === 0 && gwSay(g, lgName(l) + " falls back " + (depot.site ? "to " + g.get(depot.site).name : "to the Hall") + " to refit. " + c.duty.length + " still standing.", { icon: "Shield", x: c.x, z: c.z, alert: true });
    }
    if (l.ph === "refit") return lgRefit(g, l, c, depot, safe);
    // The wounded marshal leaves the line before his army does.
    const star = lgMarshal(g, l);
    if (star && star.lg === l.id && star.hp < star.max * 0.33 && g.time - star.hit < 3 && depot && lgFar(star, depot) > 14) g.command(star, "move", depot, true) && (star.lg = l.id);

    // ----- stragglers and recruits -----
    if (c.tail.length && g.ticks % 60 < 10) {
      const wait = c.tail.filter((u) => !u.focus && (u.order === "idle" || !u.manual || u.order === "guard" && u.onWatch));
      const go = l.ph === "stand" || wait.length >= 4 || lgFar(c, depot || c) < 45;
      if (wait.length) go ? lgSend(g, l, wait, l.ph === "stand" ? aim : c, "guard", { shape: "column" }) : depot && wait.some((u) => u.order === "idle" || !u.manual) && lgSend(g, l, wait, depot, "guard", { shape: "block" });
    }

    // Recruits and soldiers the player has just released fall in at once.
    const fresh = body.filter((u) => !u.manual && !u.focus);
    if (fresh.length) l.ph === "fight" && c.foe.n ? lgSend(g, l, fresh, c.foe, "march", { shape: "line" }) : lgSend(g, l, fresh, l.ph === "stand" || l.ph === "march" ? aim : c, "guard", { shape: "line" });

    // ----- someone is in the way -----
    const leash = o.k === "hold" ? 15 : o.k === "reserve" ? 17 : 99, meet = c.foe.n && (l.ph === "stand" ? lgFar(c.foe, aim) < leash : busy || lgFar(c.foe, c) < 11);
    if (o.k === "raid") return lgRaid(g, l, c, aim, depot);
    if (l.ph === "storm") return lgStorm(g, l, c, site, b, aim);
    if (l.ph !== "fight" && meet) l.was = l.ph, lgPhase(g, l, "fight"), l.quiet = 0;
    if (l.ph === "fight") {
      if (meet || c.foe.n && busy) {
        l.quiet = 0;
        if (g.time - l.sent > 2.4) {
          const line = body.filter((u) => te[u.kind].role !== "Siege" && !u.focus && u.action !== "attack" && !(u.order === "march" && u.destination && lgFar(u.destination, c.foe) < 7) && !(u.star && u.hp < u.max * 0.33));
          line.length && lgSend(g, l, line, c.foe, "march", { shape: "line", angle: Math.atan2(c.foe.x - c.x, c.foe.z - c.z) }), l.sent = g.time;
        }
        return;
      }
      l.quiet = (l.quiet || 0) + 1;
      if (l.quiet < 3) return;
      lgPhase(g, l, l.was === "stand" && lgFar(c, aim) < 30 ? "stand" : "march");
    }

    // ----- a call for help -----
    if (o.k === "reserve") {
      const call = lgCall(g, l, c, aim);
      if (call) l.help = 1, l.hx = call.x, l.hz = call.z, l.hu = g.time + 9;
      else if (l.help && g.time > l.hu) l.help = 0, lgPhase(g, l, "march");
      if (l.help) aim = g.nav.open({ x: l.hx, z: l.hz }, t.id, 9) || aim;
    }

    // ----- march in formation, then stand -----
    const gap = lgFar(c, aim), n = body.length, room = 3.2 + Math.sqrt(n) * 0.75;
    if (l.ph === "march") {
      const near = o.k === "advance" && !site && o.foe >= 0 ? 30 : o.k === "siege" ? 21 : o.k === "advance" && site && g.hostile(l.team, site.owner) ? 13 : 0;
      if (near && gap < near) return lgPhase(g, l, "storm"), l.near = 1, lgStorm(g, l, c, site, b, aim);
      const moved = Math.hypot(l.px - aim.x, l.pz - aim.z) > 3.5, idle = body.filter((u) => u.order === "idle" || !u.manual).length;
      if (!l.sent || moved || idle > n * 0.3 && g.time - l.sent > 6 || g.time - l.sent > 75) {
        const far = gap > 26;
        lgSend(g, l, body, aim, "guard", { shape: far ? "block" : "line", angle: far ? undefined : lgFacing(g, l, aim) });
        l.sent = g.time, l.px = aim.x, l.pz = aim.z;
      }
      if (body.filter((u) => u.onWatch || lgFar(u, aim) < room).length > n * 0.7) lgPhase(g, l, "stand");
      return;
    }
    if (gap > room + 14) return lgPhase(g, l, "march");
    const loose = body.filter((u) => !u.focus && (u.order !== "guard" || !u.guard || lgFar(u.guard, aim) > room + 9));
    if (loose.length && g.time - l.sent > 3.5) {
      const all = loose.length > n * 0.45 || !l.sent;
      lgSend(g, l, all ? body.filter((u) => !u.focus) : loose, aim, "guard", { shape: "line", angle: lgFacing(g, l, aim) }), l.sent = g.time, l.px = aim.x, l.pz = aim.z;
    }
  }
  function lgKnownThere(g, t, o) {
    return !!gwIntel(g, t.alliance).b[o.id];
  }
  // The thing they were sent against is gone. Halls lead on to the next rival, anything else becomes ground to hold.
  function lgDone(g, l, c) {
    const t = g.teams[l.team], next = l.o.k === "advance" && l.o.foe >= 0 ? rn(g.opponents(t), c, null, (a, q) => $(a, q.home)) : null;
    l.near = 0;
    if (next) lgOrder(g, l, "advance", { x: next.home.x, z: next.home.z, id: next.hall, foe: next.id }, l.o.by);
    else lgOrder(g, l, "hold", { x: c.x, z: c.z }, l.o.by), lgPhase(g, l, "stand");
    lgWrite(g, l, "Finished the work " + lgPlace(g, c));
  }
  function lgRefit(g, l, c, depot, safe) {
    if (!depot) return lgPhase(g, l, "march");
    const n = c.duty.length, home = c.duty.filter((u) => lgFar(u, depot) < 12), foe = lgFoe(g, l.team, depot, 13);
    if (home.length > n * 0.6 && !l.back) {
      l.back = 1, l.pt = g.time, l.sent = 0;
      if (n >= 3) l.r.rt++, lgWrite(g, l, "Brought " + n + " men back alive");
    }
    const fresh = c.duty.filter((u) => !u.manual && !u.focus);
    if (fresh.length) lgSend(g, l, fresh, depot, "guard", { shape: "block" });
    if (l.back && foe.n) {
      const line = home.filter((u) => !u.focus && u.action !== "attack" && te[u.kind].role !== "Siege");
      line.length && g.time - l.sent > 2.4 && (lgSend(g, l, line, foe, "march", { shape: "line" }), l.sent = g.time);
      return;
    }
    const lost = c.duty.filter((u) => lgFar(u, depot) >= 12 && (u.order === "idle" || !u.manual || u.order === "march" || u.order === "attack" || u.order === "guard" && lgFar(u.guard || u, depot) > 12));
    if (lost.length && g.time - l.sent > 2.5) lgSend(g, l, lost, depot, "move", { shape: "column" }), l.sent = g.time;
    else if (l.back && g.time - l.sent > 5) {
      const loose = home.filter((u) => u.order !== "guard");
      loose.length && (lgSend(g, l, loose, depot, "guard", { shape: "block", angle: lgFacing(g, l, depot) }), l.sent = g.time);
    }
    const want = Math.min(l.size, Math.max(8, l.full)), wait = g.time - l.pt;
    if (l.back && (c.s >= want * 0.75 || wait > 70 && c.hp > 0.6 && n >= 6 || wait > 160 && n >= 4)) {
      l.full = c.s, lgPhase(g, l, "march");
      l.team === 0 && l.o.by === 1 && gwSay(g, lgName(l) + " is ready again and marches with " + n + ".", { icon: "Flag", x: c.x, z: c.z });
    }
  }
  function lgStorm(g, l, c, site, b, aim) {
    const o = l.o, t = g.teams[l.team], body = c.body, side = t.alliance;
    if (lgFar(c, aim) > 44) return lgPhase(g, l, "march");
    if (g.time - l.sent < 5) return;
    const idle = body.filter((u) => !u.focus && u.action !== "attack" && !u.swing && !(u.star && u.hp < u.max * 0.33));
    if (site) {
      const fort = g.get(site.fort), hostile = fort && g.hostile(l.team, fort.team);
      if (!hostile) return lgPhase(g, l, "march");
      const storm = idle.filter((u) => ms(u) && Jt(u.kind) && u.target !== fort.id), rest = idle.filter((u) => !(ms(u) && Jt(u.kind)) && (u.order === "idle" || lgFar(u, site) > 9 && u.order !== "march"));
      l.sent = g.time;
      storm.length && (g.attackGroup(storm, fort, "block", true), lgMark(l, storm));
      rest.length && lgSend(g, l, rest, Hs(site), "march", { shape: "line" });
      return;
    }
    if (o.k === "advance") {
      const rival = g.teams[o.foe], go = body.filter((u) => u.mission !== rival.hall || u.order === "idle").filter((u) => !(u.star && u.hp < u.max * 0.33));
      l.sent = g.time;
      go.length && (g.assault(t, go, true, rival), lgMark(l, go));
      return;
    }
    // Siege: engines at their range behind a screen, or everyone at the walls when there are no engines.
    const target = b && gwSees(g, side, b) ? b : null;
    l.sent = g.time;
    if (!target) return void lgSend(g, l, idle.filter((u) => u.order !== "march"), aim, "march", { shape: "line" });
    const guns = body.filter((u) => te[u.kind].role === "Siege" && te[u.kind].damage);
    if (guns.length) {
      if (guns.some((u) => u.target !== target.id && !u.focus) || body.some((u) => u.order === "idle")) pg(g, body, "breach", target, target), lgMark(l, body);
    } else {
      const go = idle.filter((u) => u.target !== target.id);
      go.length && (g.attackGroup(go, target, "block", true), lgMark(l, go));
    }
  }
  function lgRaid(g, l, c, aim, depot) {
    const t = g.teams[l.team], body = c.body, side = t.alliance, strong = c.foe.v > c.worth * 0.7;
    if (l.ph === "away") {
      if (g.time - l.pt > 14 && !strong) lgPhase(g, l, "march"), l.tries = (l.tries || 0) + 1;
      return;
    }
    if (strong && (g.time - l.hot < 5 || lgFar(c.foe, c) < 13)) {
      // Too many of them. Out the way we came, then try somewhere else.
      const d = lgFar(t.home, c) || 1, q = { x: c.x + (t.home.x - c.x) * Math.min(1, 26 / d), z: c.z + (t.home.z - c.z) * Math.min(1, 26 / d) };
      lgPhase(g, l, "away"), lgSend(g, l, body, q, "move", { shape: "column" }), l.sent = g.time;
      return;
    }
    // After a repulse, look for another weak spot among the buildings this side knows.
    if (l.ph === "march" && !l.sent && (l.tries || 0) % 3) {
      const list = Object.entries(gwIntel(g, side).b).filter(([, b]) => lgSoft(b.kind) && !g.teams[b.team].out && lgFar(b, l.o) < 48 && !lgGuarded(g, t, b)).sort((a, b) => lgRisk(g, t, a[1]) + lgFar(a[1], c) * 0.5 - lgRisk(g, t, b[1]) - lgFar(b[1], c) * 0.5);
      const pick = list[(l.tries * 2) % Math.max(1, list.length)]?.[1];
      pick ? (l.hx = pick.x, l.hz = pick.z, l.help = 1) : l.help = 0;
    }
    const at = l.help ? { x: l.hx, z: l.hz } : aim;
    const prey = [];
    g.nearby({ x: c.x, z: c.z, team: l.team }, 17, (e) => {
      if (!g.hostile(l.team, e.team) || !gwSees(g, side, e)) return;
      const worker = e.type === "unit" && gwRole(e.kind) === "worker";
      if (!worker && !(e.type === "building" && lgSoft(e.kind)) || lgGuarded(g, t, e, -3)) return;
      prey.push({ e, w: lgFar(e, c) - (worker ? 14 : 0) + (e.kind === "house" ? 6 : 0) });
    }, true, false, true);
    if (prey.length && (l.ph === "raid" || lgFar(c, at) < 40)) {
      l.ph !== "raid" && lgPhase(g, l, "raid"), l.quiet = 0;
      if (g.time - l.sent < 2.4) return;
      l.sent = g.time, prey.sort((a, b) => a.w - b.w);
      const men = prey.filter((p) => p.e.type === "unit"), soft = prey.find((p) => p.e.type === "building")?.e, idle = body.filter((u) => u.action !== "attack" && g.get(u.target)?.hp > 0 !== true && !u.focus && te[u.kind].damage);
      if (men.length) for (const [i, u] of idle.entries()) g.command(u, "attack", men[i % Math.min(men.length, Math.max(1, Math.ceil(idle.length / 2)))].e, true), u.raidUntil = 0;
      else soft && idle.length && g.attackGroup(idle, soft, "loose", true);
      lgMark(l, idle);
      return;
    }
    if (l.ph === "raid") {
      l.quiet = (l.quiet || 0) + 1;
      if (l.quiet > 5) l.tries = (l.tries || 0) + 1, lgPhase(g, l, "march");
      return;
    }
    if (l.ph !== "march") return lgPhase(g, l, "march");
    if (!l.sent || g.time - l.sent > 60 || body.filter((u) => u.order === "idle").length > body.length * 0.4 && g.time - l.sent > 6) lgSend(g, l, body, at, "guard", { shape: "column" }), l.sent = g.time;
    if (lgFar(c, at) < 9 && g.time - l.pt > 6) l.tries = (l.tries || 0) + 1, lgPhase(g, l, "march");
    // Riders caught on the road by a small band simply ride it down.
    if (c.foe.n && !strong && g.time - l.hot < 3) lgSend(g, l, body.filter((u) => !u.focus), c.foe, "march", { shape: "wedge" });
  }
  // Who needs the reserve most: our Hall, a town under attack, an army in trouble, an ally.
  function lgCall(g, l, c, aim) {
    const t = g.teams[l.team];
    let best = null, top = Infinity;
    const cry = (p, weight) => { const d = lgFar(p, c) - weight; lgFar(p, aim) < 90 && d < top && (top = d, best = { x: p.x, z: p.z }); };
    for (const q of g.teams) if (!q.out && q.alliance === t.alliance) {
      const threat = g.get(q.threat);
      threat && q.danger >= (q === t ? 2 : 5) && gwSees(g, t.alliance, threat) && cry(threat, q === t ? 40 : 0);
      for (const s of g.sites) if (s.owner === q.id) { const f = g.get(s.fort); (s.contested || f && g.time - f.hit < 5) && cry(s, 20); }
    }
    for (const q of g.war.legion.l) if (q !== l && g.friendly(q.team, l.team) && q.bat && g.time - q.hot < 4) { const k = lgTally(g, q); k.m.length && k.foe.n >= k.duty.length * 0.7 && cry(k, 10); }
    return best;
  }

  // ----- What an army led by the campaign planner is doing, read from its soldiers -----
  function lgRead(g, l, c) {
    const t = g.teams[l.team], n = c.m.length;
    if (!n) return;
    let march = 0, raid = 0, hall = 0, claim = 0, site = 0;
    for (const u of c.m) {
      if (u.manual) continue;
      if (u.raidUntil > g.time) raid++;
      else if (u.mission || u.tactic === "scoutedMarch" || u.regroup) march++, hall = u.mission || hall;
      else { const q = t.squads?.[u.squad]; q?.site && (q.task === "relieve" || q.task === "claim") && (claim++, site = q.site); }
    }
    const set = (k, p, id = 0, foe = -1) => {
      if (l.o.k === k && l.o.id === id && l.o.foe === foe && lgFar(l.o, p) < 4) return;
      l.o = { k, x: Math.round(p.x), z: Math.round(p.z), id, foe, by: 0, at: g.time }, l.ph = k === "advance" || k === "raid" ? "march" : "stand";
    };
    if (!lgLed(t)) return set("", c);
    const target = g.get(hall), foe = target?.team ?? g.sidePlans[t.alliance].target;
    if (raid > n * 0.3) { const f = g.teams[foe] || g.targetFor(t); return f && set("raid", f.home, 0, f.id); }
    if (march > n * 0.3) { const f = g.teams[foe] || g.targetFor(t); return f && set("advance", f.home, f.hall, f.id); }
    if (t.danger >= 3 && lgFar(c, t.home) < 30) return set("hold", t.home);
    if (claim > n * 0.2 && g.get(site)) { const s = g.get(site); return set("hold", s, s.id); }
    set("reserve", lgDepot(g, t, c) || t.home);
  }

  // ----- Battles, for the record -----
  function lgBattle(g, l, foe, x, z) {
    l.hot = Math.round(g.time * 10) / 10;
    l.bat ??= { at: Math.round(g.time), k: 0, n: 0, foe, x: Math.round(x), z: Math.round(z) };
  }
  function lgClose(g, l) {
    const b = l.bat;
    if (!b || g.time - l.hot < 9) return;
    l.bat = null;
    if (b.k + b.n < 4) return;
    const won = b.k >= b.n && l.ph !== "refit", place = lgPlace(g, b), who = g.teams[b.foe] ? Ht[g.teams[b.foe].faction].short : "the enemy";
    l.r.b++, won && l.r.w++;
    lgWrite(g, l, (won ? "Beat " : "Lost to ") + who + " " + place + ". " + b.k + " of theirs, " + b.n + " of ours.");
    l.team === 0 && b.k + b.n >= 10 && g.log(lgName(l) + (won ? " beat " : " was beaten by ") + who + " " + place + ". " + b.k + " of theirs, " + b.n + " of ours.", won ? "Swords" : "Shield", b.x, b.z);
  }

  // ----- Rival marshals, as the player's side has seen them -----
  function lgWatch(g) {
    const seen = g.war.legion.seen;
    for (const l of g.war.legion.l) {
      if (!g.hostile(0, l.team) || !l.name) continue;
      const u = lgMarshal(g, l), s = seen[l.id];
      if (!u || !gwSees(g, 0, u)) continue;
      const c = lgTally(g, l);
      let n = 0;
      for (const m of c.m) $(m, u) < 400 && gwSees(g, 0, m) && n++;
      if (!s || s.name !== l.name) {
        seen[l.id] = { name: l.name, trait: l.trait, team: l.team, dev: l.dev, pat: l.pat, at: 0, x: 0, z: 0, n: 0, fell: 0, first: Math.round(g.time) };
        gwSay(g, l.name + " of " + Ht[g.teams[l.team].faction].short + " is in the field " + lgPlace(g, u) + ". " + lgTraits[l.trait].name + ".", { icon: "Eye", x: u.x, z: u.z, from: l.team });
      }
      Object.assign(seen[l.id], { at: Math.round(g.time), x: Math.round(u.x), z: Math.round(u.z), n });
    }
  }
  // Rival marshals worth showing: [{id, name, trait, team, x, z, n, at, fell}], latest first.
  function lgFoes(g) {
    return Object.entries(g.war.legion.seen).map(([id, s]) => ({ id: Number(id), ...s })).filter((s) => g.teams[s.team] && !g.teams[s.team].out).sort((a, b) => b.at - a.at);
  }

  // ----- For other modules and the screen -----
  function lgView(g, l) {
    const c = lgTally(g, l), o = l.o;
    return {
      id: l.id, team: l.team, no: l.no, name: lgName(l), host: lgHost(l), trait: l.trait, lead: lgMarshal(g, l)?.id || 0, order: o.k, by: o.by, phase: l.ph,
      target: o.k ? { x: o.x, z: o.z, id: o.id, foe: o.foe } : null, size: c.m.length, want: l.size, strength: Math.round(c.hp * 100) / 100, x: c.x, z: c.z, fighting: g.time - l.hot < 4,
    };
  }
  function lgList(g, team) {
    return g.war?.legion ? g.war.legion.l.filter((l) => l.team === team).map((l) => lgView(g, l)) : [];
  }
  function lgOf(g, u) {
    const l = u?.army && g.war?.legion ? lgOne(g, u.army) : null;
    return l ? lgView(g, l) : null;
  }
  // What it is doing now, in a few plain words.
  function lgDoing(g, l) {
    const c = lgTally(g, l), o = l.o, site = o.id < 0 ? g.get(o.id) : null, foe = g.teams[o.foe], there = site ? site.name : foe ? Ht[foe.faction].short : "";
    if (!c.m.length) return "Waiting for recruits";
    if (l.ph === "refit") return l.back ? "Refitting" : "Falling back";
    if (g.time - l.hot < 4) { const at = lgNear(g, c); return at === "home" ? "Fighting at home" : at ? "Fighting near " + at : "Fighting"; }
    if (o.k === "hold" && !site && lgFar(o, g.teams[l.team].home) < 12) return "Defending home";
    if (o.k === "hold") return l.ph === "march" ? "Off to " + (there || "its post") : "Holding " + (there || "the field");
    if (o.k === "advance") return (l.ph === "storm" ? "Storming " : "Off to ") + (there || "the enemy");
    if (o.k === "raid") return l.ph === "away" ? "Slipping away" : "Raiding" + (there ? " " + there : "");
    if (o.k === "siege") return "Besieging" + (there ? " " + there : "");
    if (o.k === "reserve") return l.help ? "Marching to help" : lgNear(g, o) === "home" ? "In reserve at home" : "In reserve" + (lgNear(g, o) ? " near " + lgNear(g, o) : "");
    return "Awaiting orders";
  }

  gwOn("legion", {
    init(g, saved) {
      const num = (v, d = 0) => Number.isFinite(v) ? v : d, W = g.war.legion = { n: 0, l: [], seen: {} };
      if (saved && Array.isArray(saved.l)) for (const q of saved.l) {
        const t = g.teams[q?.team];
        if (!t || t.out || !Number.isSafeInteger(q.id) || q.id <= 0 || W.l.some((l) => l.id === q.id) || !lgSigns[q.dev]) continue;
        const o = q.o || {}, u = g.get(num(q.star)), words = (list, keys) => (Array.isArray(list) ? list : []).filter((e) => e && typeof e === "object").map((e) => Object.fromEntries(keys.map((k) => [k, k === "t" || k === "b" ? num(e[k]) : gwText(e[k] ?? "")])));
        const l = { ...q, no: Ie(num(q.no, 1) | 0, 1, 4), pat: num(q.pat) & 3, name: gwText(q.name || ""), trait: Object.hasOwn(lgTraits, q.trait) ? q.trait : q.name ? "drill" : "", star: u?.type === "unit" && u.team === q.team && u.star ? u.id : 0,
          o: { k: Object.hasOwn(lgOrders, o.k) ? o.k : "", x: Ie(num(o.x), 0, roadW - 0.1), z: Ie(num(o.z), 0, g.height - 0.1), id: num(o.id) | 0, foe: g.teams[o.foe] ? o.foe : -1, by: o.by === 1 ? 1 : 0, at: num(o.at), ...(Number.isFinite(o.a) ? { a: o.a } : {}) },
          run: !!q.run && Object.hasOwn(lgOrders, o.k), ph: ["march", "stand", "fight", "storm", "raid", "away", "refit"].includes(q.ph) ? q.ph : "stand", pt: num(q.pt), size: Ie(num(q.size, 24), 4, 60), rec: q.rec !== false, full: num(q.full), r: lgFresh(), log: words(q.log, ["t", "s"]).slice(-6), past: words(q.past, ["n", "t", "s", "b"]).slice(-4), away: null,
          next: num(q.next), hot: num(q.hot, -100), bat: null, sent: num(q.sent), px: num(q.px), pz: num(q.pz), said: num(q.said, -100), tr: num(q.tr) };
        for (const k in l.r) l.r[k] = Math.max(0, num(q.r?.[k]) | 0);
        if (q.away && Object.hasOwn(te, q.away.kind)) l.away = { kind: q.away.kind, variant: num(q.away.variant) & 3, vrk: Ie(num(q.away.vrk) | 0, 0, 3), xp: num(q.away.xp), until: num(q.away.until) };
        if (q.bat) l.bat = { at: num(q.bat.at), k: num(q.bat.k), n: num(q.bat.n), foe: num(q.bat.foe, -1), x: num(q.bat.x), z: num(q.bat.z) };
        for (const k of ["quiet", "tries", "help", "hx", "hz", "hu", "back", "near"]) k in l && (l[k] = num(l[k]));
        W.l.push(l), W.n = Math.max(W.n, l.id);
      }
      W.n = Math.max(W.n, num(saved?.n) | 0);
      for (const [id, s] of Object.entries(saved?.seen || {})) if (s && g.teams[s.team] && lgSigns[s.dev] && Object.hasOwn(lgTraits, s.trait)) W.seen[id] = { name: gwText(s.name || ""), trait: s.trait, team: s.team, dev: s.dev, pat: num(s.pat) & 3, at: num(s.at), x: num(s.x), z: num(s.z), n: num(s.n), fell: num(s.fell), first: num(s.first) };
      const known = new Map(W.l.map((l) => [l.id, l]));
      for (const u of g.units) if (u.army || u.star || u.lg) {
        const l = known.get(u.army);
        if (!l || l.team !== u.team) u.army = 0, u.star = false, u.lg && g.command(u, "release", null, true), u.lg = 0;
        else u.star = l.star === u.id, u.lg = u.lg === l.id && u.manual ? l.id : 0;
      }
      W.l.length && lgCount(g);
    },
    tick(g) {
      if (g.trial || g.winner !== null) return;
      const k = g.ticks % 10, W = g.war.legion;
      if (k === 1) lgCount(g);
      if (k === 2) { for (const t of g.teams) if (!t.out && t.age >= 2) lgFill(g, t); lgWatch(g); }
      // Armies think one after another, so the cost never lands on one tick.
      if (k > 2) for (const l of W.l) l.id % 7 === k - 3 && lgTurn(g, l);
    },
    hurt(g, e, amount, by, shot) {
      const from = shot?.from != null ? g.get(shot.from) : null, a = from?.army ? lgOne(g, from.army) : null, d = e.army ? lgOne(g, e.army) : null;
      if (!a && !d) return;
      if (a && e.team >= 0) {
        const star = lgMarshal(g, a);
        a.trait === "storm" && star && e.hp > 0 && $(from, star) < 121 && (e.hp -= amount * 0.1);
        e.type === "unit" && lgBattle(g, a, e.team, e.x, e.z);
      }
      if (d) {
        const star = lgMarshal(g, d);
        if (star) e === star ? e.hp += amount * 0.25 : d.trait === "iron" && $(e, star) < 121 && (e.hp += amount * 0.1);
        by >= 0 && lgBattle(g, d, by, e.x, e.z);
        lgTally(g, d).hurt = g.time;
        const t = g.teams[e.team];
        // The army names itself in the alarm. The plain alarm stays quiet for the next 19 seconds.
        if (e.team === 0 && g.time - t.lastAlert > 19 && !g.trial) t.lastAlert = g.time, g.attackPing = { x: e.x, z: e.z, at: performance.now() }, d.said = Math.round(g.time), g.event("alarm", e, (d.name && star ? "Marshal " + d.name : "The " + lgHost(d)) + " is under attack " + lgPlace(g, e) + ".");
      }
      if (a && e.hp <= 0) {
        a.r.k++, a.bat && a.bat.k++;
        const t = g.teams[a.team];
        a.trait === "raider" && t && lgMarshal(g, a) && (e.type === "unit" ? gwRole(e.kind) === "worker" : lgSoft(e.kind)) && g.credit(t, "gold", 12);
      }
    },
    death(g, e, by) {
      if (!e.army || e.type !== "unit") return;
      const l = lgOne(g, e.army);
      if (!l) return;
      l.r.l++, l.bat && l.bat.n++, (e.star || l.star === e.id) && lgFall(g, l, e, by);
    },
    captured(g, site, to) {
      let best = null, top = 0;
      for (const l of g.war.legion.l) if (l.team === to) { let n = 0; for (const u of lgTally(g, l).m) $(u, site) < 81 && n++; n > top && (top = n, best = l); }
      best && (best.r.t++, best.o.k !== "advance" && lgWrite(g, best, "Took " + site.name));
    },
  });
  function lgTurn(g, l) {
    const t = g.teams[l.team], c = lgTally(g, l);
    if (t.out) return;
    lgClose(g, l), lgReturn(g, l), lgRaise(g, l, c), lgAura(g, l, c);
    const star = lgMarshal(g, l);
    if (l.run && l.o.by === 0 && !lgLed(t)) lgOrder(g, l, "");
    if (l.run) lgRun(g, l, c);
    else {
      lgRead(g, l, c);
      // A marshal badly hurt leaves the line to be healed. His men fight on.
      if (star && !star.manual && !star.post && !star.climb && star.hp < star.max * 0.33 && g.time - star.hit < 3 && star.order !== "move" && lgFar(star, t.home) > 14) g.command(star, "move", t.home, false);
    }
  }
