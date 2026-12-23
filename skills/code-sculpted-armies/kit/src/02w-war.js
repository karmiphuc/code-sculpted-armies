  // ===== The land: living towns, wagons, supply and the last stand =====
  // Rules only. Pictures, labels and cards are in 05w-war.js. Saved state is g.war.war, plain JSON:
  // { t: [town state per site], led: [cargo books per realm], loss: [wagons lost], court: {realm: {s, at}}, used: [realms], fear: {realm: until} }
  // Runtime caches that are never saved live on g.wr.
  // Everything here is the same for the player, the Steward, allies and rivals. Town owners, levels and roads are common knowledge.

  // ----- More towns by land area -----
  ng.push("Ashenford", "Wrenmoor", "Hollowell", "Saltmarch", "Stagholt", "Embervale", "Coldbrook", "Fennmoor", "Harrowdale", "Larkmoor", "Dunmere", "Rookstead", "Thistledown", "Marlwick", "Copperhill", "Elderbeck", "Ashwold", "Fallowmere", "Quillon", "Brackenhurst", "Millrace", "Oxmere", "Sallowfield", "Wythe End");
  var wrTownArea = 7500, wrMaxTowns = 24;
  // Matches with options.war on the large and grand maps: about one town per 7,500 open tiles, placed in mirrored pairs so both sides get the same.
  function wrMoreTowns(homes, grid, n, put) {
    const H = grid.length / roadW, turn = homes.length !== 3, open = (x, z) => {
      for (let i = x - 6; i <= x + 6; i++) for (let j = z - 6; j <= z + 6; j++) if (!gi(i, j, H) || grid[Le(i, j)]) return false;
      return true;
    };
    let land = 0;
    for (let i = 0; i < grid.length; i++) grid[i] || land++;
    const want = Math.min(wrMaxTowns, 2 * Math.round(land / wrTownArea / 2)), goods = [["wood", "tower"], ["stone", "tower"], ["gold", "keep"], ["food", "tower"]];
    for (let k = 0; n.length < want && k < wrMaxTowns; k++) {
      let best = 0, at = null;
      for (let z = 15; z < H - 14; z += 5) for (let x = 15; x < roadW - 14; x += 5) {
        const mx = roadW - x, mz = turn ? H - z : z;
        if (turn ? z > H / 2 || z === H / 2 && x > roadW / 2 : x > roadW / 2) continue;
        if (Math.hypot(mx - x, mz - z) < 46 || !open(x + 0.5, z + 0.5) || !open(mx - 0.5, turn ? mz - 0.5 : mz + 0.5)) continue;
        let near = Math.min(x, z, H - z, roadW - x) * 2.6;
        for (const s of n) near = Math.min(near, Math.hypot(s.x - x, s.z - z), Math.hypot(s.x - mx, s.z - mz));
        for (const h of homes) near = Math.min(near, 0.94 * Math.hypot(h.x - x, h.z - z), 0.94 * Math.hypot(h.x - mx, h.z - mz));
        near > best + 0.01 && (best = near, at = [x, z, mx, mz]);
      }
      const names = ng.findIndex((name, i) => i % 2 === 0 && !n.some((s) => s.name === name || s.name === ng[i + 1]));
      if (!at || best < 34 || names < 0 || !ng[names + 1]) return;
      const size = n.length, [good, kind] = goods[k % 4];
      try {
        turn ? put(names, at[0], at[1], good, kind) : (put(names, at[0], at[1], good, kind, false), put(names + 1, at[2], at[3], good, kind, false));
      } catch {
        n.length = size;
        return;
      }
    }
  }

  // ----- Claims by automation -----
  // The old fixed range (66) stopped one step short of every rival town on the duel map and far short on the wide ones.
  function wrReach(g, field) {
    return g.options.road ? field ? 99 : 140 : (field ? 80 : 93) * roadW / 128;
  }
  function wrClaimers(t) {
    return t.age < 3 ? 1 : t.age === 3 ? 2 : 3;
  }
  // From the Castle Age field squads also settle free towns, not only contested ones.
  function wrSettles(t) {
    return t.age >= 3;
  }
  // Town value beyond distance: bigger towns, and the ones that would feed a siege of the rival we march on.
  function wrWorth(g, t, site, foe) {
    const w = wrState(g, site);
    if (!w) return 0;
    let v = 3 * (wrGuess(g, site, t.alliance) - 1);
    foe && site.owner !== t.id && $(site, foe.home) < (wrFeed.town + 10) ** 2 * wrScale() && !wrSupplied(g, t.id, foe.home.x, foe.home.z) && (v += 16);
    for (const id in g.war.war.court) g.hostile(t.id, +id) && g.war.war.court[id].s === -1 - site.id && (v += 24);
    return v;
  }

  // ----- Town state -----
  var wrRank = ["Hamlet", "Borough", "City"], wrGrowTime = [150, 240], wrBedStep = 5, wrAskTime = 24, wrBlock = 180, wrFearTime = 300;
  var wrFirst = ["Maud", "Osric", "Hild", "Bertram", "Wynn", "Tilda", "Corwin", "Agnes", "Piers", "Rosamund", "Garrick", "Edda", "Tobias", "Ysolde", "Hugh", "Merrin", "Alric", "Beatrix", "Colm", "Sunniva", "Roland", "Isolde", "Dunstan", "Freya", "Ivo", "Mabel", "Leofric", "Una", "Simon", "Gisela"];
  var wrLast = ["Fennick", "Harrow", "Tolliver", "Ashby", "Wainwright", "Cobb", "Thorne", "Millward", "Pell", "Garrow", "Hobday", "Larkin", "Stroud", "Quill", "Bexley", "Marsh", "Oakes", "Radley", "Coppard", "Winter"];
  function wrOf(g) {
    return g.war?.war;
  }
  function wrState(g, site) {
    return g.war?.war?.t[-1 - site.id];
  }
  // What one alliance knows of a town: its own and those in sight as they are, the rest as last seen. lv 0 means never seen.
  // Who holds a town is common knowledge in this game, and so is the rule that a taken town drops a level.
  function wrKnown(g, site, side = 0) {
    const w = wrState(g, site), fort = g.get(site.fort);
    if (!w) return { lv: 1, ok: 0, at: 0, live: true };
    if (side === 0 && g.spectating || site.owner >= 0 && g.teams[site.owner].alliance === side || gwMask(g, side)[Le(site.x, site.z)] || fort && gwSees(g, side, fort)) return { lv: w.lv, ok: w.ok, at: g.time, live: true };
    const k = w.k[side];
    if (!k) return { lv: 0, ok: 0, at: -1, live: false };
    const fell = w.h.findLast((e) => e[0] > k[2] && "tsry".includes(e[1]));
    return { lv: fell ? fell[1] === "s" ? 1 : Math.max(1, k[0] - 1) : k[0], ok: k[1], at: k[2], live: false };
  }
  // For planning, an unseen town is taken for a Borough once the same realm has held it long enough to grow one.
  function wrGuess(g, site, side) {
    const k = wrKnown(g, site, side), w = wrState(g, site);
    if (k.live || !w) return k.lv;
    const since = w.h.findLast((e) => "ftsry".includes(e[1]))?.[0] ?? g.time;
    return Math.max(k.lv, g.time - since > wrGrowTime[0] + 40 ? 2 : 1);
  }
  function wrRemember(g) {
    for (let a = 0; a < g.options.alliances; a++) if (a === 0 || (g.ticks / 10 + a) % 5 === 0)
      for (const site of g.sites) { const k = wrKnown(g, site, a); k.live && (wrState(g, site).k[a] = [k.lv, k.ok, Math.round(g.time)]); }
  }
  function wrHash(a, b) {
    let h = Math.imul(a ^ Math.imul(b + 11, 2654435769), 73244475);
    return h = Math.imul(h ^ h >>> 16, 73244475), (h ^ h >>> 16) >>> 0;
  }
  // The reeve follows from the match seed and the town, so nothing about the person needs saving but who follows whom.
  function wrReeve(g, site) {
    const h = wrHash(g.options.seed | 0, -site.id * 97 + (wrState(g, site)?.heir || 0) * 13);
    return wrFirst[h % wrFirst.length] + " " + wrLast[(h >>> 8) % wrLast.length];
  }
  // Short history lines are saved as [second, code, realm]. The words are made when the card is shown.
  function wrNote(g, w, code, team = -1) {
    w.h.push([Math.round(g.time), code, team]), w.h.length > 6 && w.h.shift();
  }
  function wrInit(g, saved) {
    const num = (v, a, b, d = 0) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d, team = (v) => Number.isInteger(v) && v >= 0 && v < g.teams.length;
    const same = saved && Array.isArray(saved.t) && saved.t.length === g.sites.length, ids = (o, ok) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k, v]) => team(+k) && ok(v)));
    g.wr = { sup: [], pops: [], runs: new WeakMap() };
    g.war.war = {
      t: g.sites.map((site, i) => {
        const s = same && saved.t[i] || {}, w = { lv: Math.round(num(s.lv, 1, 3, 1)), grow: num(s.grow, 0, 1e4), next: num(s.next, 0, 1e7), block: num(s.block, 0, 1e7), burn: num(s.burn, 0, 1e7), heir: Math.round(num(s.heir, 0, 999)), ok: 0, lots: [], h: [], ask: null, k: Array.from({ length: g.options.alliances }, (_, a) => { const k = s.k?.[a]; return Array.isArray(k) && k.length === 3 && k.every(Number.isFinite) ? [num(k[0], 1, 3, 1), num(k[1], 0, 5), num(k[2], 0, 1e7)] : null; }) };
        Array.isArray(s.h) && (w.h = s.h.filter((e) => Array.isArray(e) && Number.isFinite(e[0]) && Object.hasOwn(wrTold, e[1])).slice(-6).map((e) => [e[0], e[1], team(e[2]) ? e[2] : -1]));
        s.ask && Number.isFinite(s.ask.until) && s.ask.until < g.time + 60 && (w.ask = { until: s.ask.until, lv: Math.round(num(s.ask.lv, 2, 3, 2)) });
        if (Array.isArray(s.lots)) for (let k = 0; k + 2 < s.lots.length && k < 15; k += 3) {
          const [dx, dz, v] = [s.lots[k], s.lots[k + 1], s.lots[k + 2]];
          Number.isFinite(dx + dz + v) && Math.abs(dx) < 13 && Math.abs(dz) < 13 && Number.isInteger(site.x + dx) && Number.isInteger(site.z + dz) && wrFree(g, site.x + dx, site.z + dz, false) && (w.lots.push(dx, dz, v), wrMark(g, site, dx, dz));
        }
        return w.ok = Math.round(num(s.ok, 0, w.lots.length / 3)), w;
      }),
      led: g.teams.map((t, i) => { const s = saved?.led?.[i] || {}; return { sent: num(s.sent, 0, 1e9), got: num(s.got, 0, 1e9), loot: num(s.loot, 0, 1e9), lost: num(s.lost, 0, 1e9) }; }),
      loss: Array.isArray(saved?.loss) ? saved.loss.filter((l) => l && Number.isFinite(l.at + l.x + l.z + l.n) && gi(l.x, l.z, g.height) && team(l.team) && g.sites[l.s] && ai.includes(l.res)).slice(-8) : [],
      court: ids(saved?.court, (c) => c && Number.isInteger(c.s) && g.sites[c.s] && Number.isFinite(c.at)),
      used: Array.isArray(saved?.used) ? saved.used.filter(team) : [],
      fear: ids(saved?.fear, Number.isFinite),
      bare: ids(saved?.bare, Number.isFinite),
    };
    for (const u of [...g.units]) if (u.kind === "townWagon" && !(u.wagon && g.sites[u.wagon.s] && ai.includes(u.wagon.res) && u.wagon.n > 0 && u.wagon.n < 1e4)) u.hp = 0, g.objects.delete(u.id), g.dirty = true;
  }

  // ----- Houses that rise as a town grows -----
  // Each town has up to nine plots along its roads, five of which are ever used, chosen from the land alone, and mirrored for mirrored towns.
  var wrRoadMemo = new WeakMap();
  function wrRoads(g) {
    return wrRoadMemo.get(g.grid) || K0(g.options.map, g.teams.map((t) => t.home), g.grid, g.sites);
  }
  // Called by K0 when it has drawn the roads, so nobody has to route them twice.
  function wrKeepRoads(grid, stamps, legs) {
    return stamps.legs = legs, wrRoadMemo.set(grid, stamps), stamps;
  }
  function wrPlots(g, site) {
    const all = (g.wr.plots ??= []), i = -1 - site.id;
    if (all[i]) return all[i];
    const twin = g.sites[i ^ 1], pair = twin && Math.abs(site.x + twin.x - roadW) < 0.01 && Math.abs(site.z + twin.z - g.height) < 0.01;
    const both = pair ? [[site, 1], [twin, -1]] : [[site, 1]], roads = both.map(([s]) => wrRoads(g).filter((q) => Math.abs(q.x - s.x) < 15 && Math.abs(q.z - s.z) < 15)), found = [];
    // House corners sit on whole tiles, also where a town itself does not.
    for (let dx = Math.round(site.x) - 11 - site.x; dx <= 11; dx++) for (let dz = Math.round(site.z) - 11 - site.z; dz <= 11; dz++) {
      const far = Math.hypot(dx, dz);
      if (far < 5.6 || far > 10.8 || Math.max(Math.abs(dx), Math.abs(dz)) < site.size / 2 + 3) continue;
      let ok = true, by = 0;
      for (const [k, [s, sign]] of both.entries()) {
        const x = s.x + sign * dx, z = s.z + sign * dz, front = Hs(s);
        for (let a = x - 2; ok && a < x + 2; a++) for (let b = z - 2; b < z + 2; b++) if (!gi(a, b, g.height) || g.grid[Le(a, b)]) { ok = false; break; }
        if (!ok || Math.abs(x - front.x) < 3.3 && Math.abs(z - front.z) < 3.3 || s.lots.some((l) => Math.max(Math.abs(l.x - x), Math.abs(l.z - z)) < 3.6)) { ok = false; break; }
        let near = 9;
        for (const q of roads[k]) near = Math.min(near, Math.max(Math.abs(q.x - x), Math.abs(q.z - z)) - 1 - q.radius);
        if (near < 0.4) { ok = false; break; }
        by += near;
      }
      ok && found.push([dx, dz, -Math.abs(far - 7) * 1.1 - Math.min(5, by / both.length) * 0.9]);
    }
    const mine = [];
    while (mine.length < 9 && found.length) {
      let best = null, top = -1e9;
      for (const p of found) {
        if (mine.some((q) => Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])) < 4)) continue;
        let v = p[2];
        for (const q of mine) v -= 4 * Math.max(0, 1 - Math.hypot(q[0] - p[0], q[1] - p[1]) / 9);
        v > top && (top = v, best = p);
      }
      if (!best) break;
      mine.push([best[0], best[1]]);
    }
    all[i] = mine, pair && (all[i ^ 1] = mine.map(([x, z]) => [-x, -z]));
    return all[i];
  }
  function wrFree(g, x, z, room = true) {
    const m = room ? 2 : 1;
    for (let a = x - m; a < x + m; a++) for (let b = z - m; b < z + m; b++) if (!gi(a, b, g.height) || g.grid[Le(a, b)] || g.nav.occ[Le(a, b)]) return false;
    return true;
  }
  function wrMark(g, site, dx, dz) {
    g.nav.mark({ x: site.x + dx, z: site.z + dz, size: 2, type: "lot", id: site.id, variant: 3 });
  }
  function wrHouses(w) {
    return w.lv === 1 ? w.grow > 80 ? 1 : 0 : w.lv === 2 ? w.grow > 120 ? 3 : 2 : 5;
  }
  // One house at a time: burnt ones are repaired first, then a new one goes up if the ground is clear and nobody stands on it.
  function wrRaise(g, site, w) {
    if (w.ok >= wrHouses(w)) return;
    if (w.ok < w.lots.length / 3) return void w.ok++;
    for (const [n, [dx, dz]] of wrPlots(g, site).entries()) {
      let taken = false, busy = false;
      for (let k = 0; k < w.lots.length; k += 3) w.lots[k] === dx && w.lots[k + 1] === dz && (taken = true);
      const p = { x: site.x + dx, z: site.z + dz };
      if (taken || !wrFree(g, p.x, p.z)) continue;
      g.nearby(p, 2.4, () => { busy = true; });
      if (busy) continue;
      w.lots.push(dx, dz, wrHash(-site.id, n) % 3), w.ok++, wrMark(g, site, dx, dz), g.version++;
      return;
    }
  }
  function wrDrop(g, site, w, burn) {
    const old = w.ok;
    w.ok = burn ? 0 : Math.min(w.ok, Math.max(0, wrHouses(w))), (w.ok < old || burn) && (w.burn = Math.round(g.time));
  }

  // ----- Growing -----
  function wrLinked(g, site) {
    return site.owner >= 0 && !!g.wr.sup[g.teams[site.owner].alliance]?.d.find((d) => d.id === site.fort)?.on;
  }
  // Why a town is not growing, or "" when it is.
  function wrHalt(g, site, w) {
    const fort = g.get(site.fort);
    if (!fort) return "Nobody holds this town";
    if (site.contested || site.progress > 0) return "Fighting in the streets";
    if (g.time - fort.hit < 20) return "The fort was attacked";
    if (w.block > g.time) return "Rebuilding after the sack";
    if (!wrLinked(g, site)) return "Cut off from your Hall";
    return "";
  }
  function wrGrow(g) {
    const W = g.war.war;
    for (const [i, site] of g.sites.entries()) {
      const w = W.t[i];
      if (w.ask && (w.ask.until <= g.time || !site.fort || site.owner !== 0)) w.ask = null;
      if (site.owner < 0 || wrHalt(g, site, w)) continue;
      w.lv < 3 && w.grow++;
      if (w.lv < 3 && w.grow >= wrGrowTime[w.lv - 1]) {
        w.lv++, w.grow = 0, wrNote(g, w, w.lv === 2 ? "b" : "c", site.owner), w.next = Math.max(w.next, g.time + 8);
        if (site.owner === 0) gwSay(g, w.lv === 2 ? site.name + " is a Borough now. Its wagons will bring " + site.resource + " to your Hall." : site.name + " has grown into a City. Its wagons carry twice as much.", { icon: "Home", x: site.x, z: site.z });
        g.refresh();
      }
      (g.ticks / 10 + i) % 9 === 0 && wrRaise(g, site, w);
    }
  }
  function wrBeds(g, fort) {
    const w = fort.site && g.war?.war?.t[-1 - fort.site];
    return w ? wrBedStep * (w.lv - 1) : 0;
  }
  // Other towns hold out longer against a realm that has just sacked one.
  function wrGrip(g, site, team) {
    return (g.war?.war?.fear[team] || 0) > g.time ? 1 / 1.4 : 1;
  }

  // ----- Taken, spared or sacked -----
  function wrTaken(g, site, to, from) {
    const W = wrOf(g), w = wrState(g, site);
    if (!w) return;
    const old = w.lv;
    w.ask = null, w.next = Math.max(w.next, g.time + 40);
    if (from >= 0 && !g.friendly(to, from)) {
      w.lv = Math.max(1, old - 1), w.grow = old > 1 ? Math.min(60, w.grow) : 0, w.heir++, wrNote(g, w, "t", to), wrDrop(g, site, w, false);
      if (old > 1) to === 0 ? w.ask = { until: g.time + wrAskTime, lv: old } : wrWouldSack(g, g.teams[to], site, old) && wrSack(g, site, old);
    } else wrNote(g, w, "f", to);
    for (const id in W.court) W.court[id].s === -1 - site.id && !g.friendly(to, +id) && wrCourtLost(g, +id, to);
  }
  // Clans that live off the road burn what they cannot keep. Everyone else spares. The Steward always spares.
  function wrWouldSack(g, t, site, lv) {
    if (t.id === 0 || !["fjord", "dune"].includes(t.faction)) return false;
    let own = 0, foe = 0;
    for (const s of g.sites) s.owner >= 0 && (g.friendly(t.id, s.owner) ? own++ : foe++);
    return own <= foe && !wrSupplied(g, t.id, site.x, site.z);
  }
  function wrSpoils(site, lv) {
    const k = (lv > 2 ? 1.5 : 1) * (site.kind === "keep" ? 1.2 : 1);
    return { goods: Math.round(250 * k), gold: Math.round(150 * k) };
  }
  function wrSack(g, site, lv) {
    const W = wrOf(g), w = wrState(g, site), t = g.teams[site.owner];
    if (!w || !t) return false;
    const s = wrSpoils(site, lv);
    g.credit(t, site.resource, s.goods), g.credit(t, "gold", s.gold), w.ask = null, w.lv = 1, w.grow = 0, w.block = g.time + wrBlock, W.fear[t.id] = g.time + wrFearTime, wrNote(g, w, "s", t.id), wrDrop(g, site, w, true), g.refresh();
    const text = (t.id ? $t(t) + " sacked " : "You sacked ") + site.name + ". " + (t.id ? "The other towns will not forget it." : "+" + s.goods + " " + site.resource + ", +" + s.gold + " gold. Other towns will resist you longer.");
    t.id === 0 || g.teams[0].alliance === t.alliance || gwSees(g, 0, g.get(site.fort)) ? gwSay(g, text, { icon: "TriangleAlert", x: site.x, z: site.z, from: t.id }) : g.log(text, "Flag", site.x, site.z);
    return true;
  }
  function wrRazed(g, fort) {
    const site = g.get(fort.site), w = site && wrState(g, site);
    if (!w) return;
    w.lv = Math.max(1, w.lv - 1), w.grow = 0, w.ask = null, wrNote(g, w, "r"), wrDrop(g, site, w, true);
  }

  // ----- Wagons -----
  // A real unit nobody commands. It follows the drawn road to the nearest allied Hall, Market or forward base.
  Object.defineProperty(te, "townWagon", { value: { ...te.villager, key: "townWagon", name: "Town wagon", site: "townRoad", role: "Worker", pop: 0, hp: 140, speed: 1.9, range: 0, damage: 0, armor: 1, missile: 1, vision: 4 } });
  ht.townWagon = 0.4;
  var wrCartKinds = { guildCart: 1, townWagon: 1 }, wrLoad = [0, 150, 300], wrEvery = 60;
  // Carts and wagons: no orders, no population, no corpse, not part of any army or workforce.
  function wrCart(kind) {
    return wrCartKinds[kind] === 1;
  }
  function wrCargo(site, w) {
    return Math.round(wrLoad[w.lv - 1] * (site.kind === "keep" ? 1.5 : 1));
  }
  function wrForward(g, t, b) {
    if (b.forward) return Me[b.kind].seats || Me[b.kind].group === "Army";
    if (!(b.kind === "tower" || b.kind === "keep" || Me[b.kind].group === "Army") || b.site || b.outpost != null || $(b, t.home) < 26 ** 2) return false;
    const hall = g.get(t.hall);
    return !hall || $(b, hall) > 26 ** 2;
  }
  function wrDepotFor(g, t, from) {
    let best = null, top = 1 / 0;
    for (const o of g.teams) if (!o.out && o.alliance === t.alliance) for (const b of g.towns[o.id]) {
      if (!b.done || b.hp <= 0 || b.outpost != null || !(b.kind === "hall" || b.kind === "market" || wrForward(g, o, b))) continue;
      const d = Math.sqrt($(b, from)) + (o === t ? 0 : 12) + (b.kind === "hall" || b.kind === "market" ? 0 : 10);
      d < top && g.nav.accessible(b, t.id, g.nav.region(from, t.id)) && (top = d, best = b);
    }
    return best;
  }
  // The road network as a graph, from the legs K0 recorded while drawing it.
  function wrGraph(g) {
    if (g.wr.graph) return g.wr.graph;
    const nodes = [], at = new Map(), node = (p) => {
      const k = p.x.toFixed(2) + "," + p.z.toFixed(2);
      return at.has(k) || (at.set(k, nodes.length), nodes.push({ x: p.x, z: p.z, out: [] })), at.get(k);
    };
    for (const [a, b, pts] of wrRoads(g).legs || []) {
      const i = node(a), j = node(b);
      let len = 0;
      for (let k = 1; k < pts.length; k++) len += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].z - pts[k - 1].z);
      nodes[i].out.push([j, len, pts, 1]), nodes[j].out.push([i, len, pts, -1]);
    }
    return g.wr.graph = nodes;
  }
  function wrRoadBetween(g, from, to) {
    const nodes = wrGraph(g), pick = (p) => { let b = -1, d = 1 / 0; for (let i = 0; i < nodes.length; i++) { const e = $(nodes[i], p); e < d && (d = e, b = i); } return b; };
    const a = pick(from), z = pick(to);
    if (a < 0 || a === z) return null;
    const cost = nodes.map(() => 1 / 0), back = [], done = new Set();
    cost[a] = 0;
    for (;;) {
      let i = -1;
      for (let k = 0; k < nodes.length; k++) !done.has(k) && cost[k] < 1 / 0 && (i < 0 || cost[k] < cost[i]) && (i = k);
      if (i < 0) return null;
      if (i === z) break;
      done.add(i);
      for (const e of nodes[i].out) cost[i] + e[1] < cost[e[0]] && (cost[e[0]] = cost[i] + e[1], back[e[0]] = [i, e]);
    }
    const out = [];
    for (let i = z; i !== a; i = back[i][0]) { const [, , pts, way] = back[i][1]; out.unshift(way > 0 ? pts : pts.slice().reverse()); }
    return out.flat();
  }
  function wrThin(points, step = 1.9) {
    const out = [];
    for (const p of points) (!out.length || Math.hypot(p.x - out.at(-1).x, p.z - out.at(-1).z) >= step) && out.push({ x: p.x, z: p.z });
    return out;
  }
  // The way a wagon takes from a point to a building: the road when it is not a silly detour, else the shortest path.
  function wrWay(g, team, from, b, direct = false) {
    const home = g.teams[b.team].home, gate = b.kind === "hall" && $(b, home) < 9 ? { x: home.x + home.sign * 15.5, z: home.z - home.sign * 0.5 } : b, walk = g.nav.route(from, b, 0.9, team, false, null, 0.4, true);
    if (!walk) return null;
    const road = direct ? null : wrRoadBetween(g, from, gate);
    if (!road || !road.length || wrLength(from, road) + Math.sqrt($(road.at(-1), b)) > wrLength(from, walk) * 1.5 + 14) return wrThin(walk);
    return wrThin(gate === b ? road : road.concat(NA(gate.x, gate.z, home.x + home.sign * 3.6, home.z - home.sign * 0.5)));
  }
  function wrLength(from, p) {
    let n = 0, q = from;
    for (const r of p) n += Math.hypot(r.x - q.x, r.z - q.z), q = r;
    return n;
  }
  // The usual way of a town's wagons over the bare land, the same for every viewer: town to its owner's Hall.
  function wrTownRoad(g, site, team = site.owner) {
    const t = g.teams[team];
    if (!t) return null;
    const cache = g.wr.usual ??= new Map(), key = site.id + "/" + team, hall = { ...t.home };
    let r = cache.get(key);
    if (!r) {
      const gate = { x: hall.x + hall.sign * 15.5, z: hall.z - hall.sign * 0.5 }, start = { x: site.x, z: site.z + site.size / 2 + 2 };
      const walk = (g.wr.land ??= new La(g.grid)).route(start, { x: hall.x, z: hall.z, size: 6 }, 0.9, 0, false, null, 0.4, true) || NA(start.x, start.z, hall.x, hall.z), road = wrRoadBetween(g, start, gate);
      r = wrThin(road?.length && wrLength(start, road) + 12 <= wrLength(start, walk) * 1.5 + 14 ? road : walk, 2.5), cache.set(key, r);
    }
    return r;
  }
  function wrLaunch(g, site, w, i) {
    const t = g.teams[site.owner];
    if (w.lv < 2 || w.next > g.time || wrHalt(g, site, w)) return;
    if (g.wr.busy?.has(i)) return void (w.next = g.time + 4);
    const at = g.nav.open({ x: site.x, z: site.z + site.size / 2 + 2.25 }, t.id, 4), b = at && wrDepotFor(g, t, at), way = b && wrWay(g, t.id, at, b);
    if (!way) return void (w.next = g.time + 12, w.idle = "road");
    // The carter looks down the road first. After 25 seconds he takes his chances.
    if (wrDanger(g, t, way) && !(w.held && g.time - w.held > 25)) return void (w.held ||= g.time, w.next = g.time + 4, w.idle = "danger");
    const u = g.spawn(t, "townWagon", at.x, at.z);
    if (!u) return void (w.next = g.time + 5);
    const n = wrCargo(site, w);
    u.manual = true, u.wagon = { s: i, res: site.resource, n, to: b.id, at: Math.round(g.time) }, g.wr.runs.set(u, { to: b.id, p: way, i: 0, still: 0, x: u.x, z: u.z });
    g.war.war.led[t.id].sent += n, w.next = g.time + wrEvery, w.held = 0, w.idle = "", (g.wr.busy ??= new Set()).add(i);
  }
  // Enemy soldiers this realm can see close to the road ahead.
  function wrDanger(g, t, way) {
    const mask = gwMask(g, t.alliance);
    let bad = false;
    for (let k = 0; k < way.length && !bad; k += 4) g.nearby(way[k], 7, (u) => { !bad && u.team >= 0 && g.hostile(t.id, u.team) && gwRole(u.kind) !== "worker" && mask[Le(u.x, u.z)] && (bad = true); });
    return bad;
  }
  function wrDrive(g, u) {
    const w = u.wagon, t = g.teams[u.team], runs = g.wr.runs;
    u.action = "idle";
    let b = g.get(w.to), run = runs.get(u);
    if (!b?.done || b.hp <= 0 || !g.friendly(t.id, b.team) || b.type !== "building") {
      if ((w.again || 0) > g.time) return;
      b = wrDepotFor(g, t, u), run = null;
      // Nowhere left to bring the goods, as after a Hall falls: after ten seconds the load goes back into the town's barns.
      if (!b) return void (w.again = g.time + 2, (w.tries = (w.tries || 0) + 1) > 5 && wrUnload(g, u, null));
      w.to = b.id;
    }
    if (!run || run.to !== b.id) {
      if ((w.again || 0) > g.time) return;
      let p = wrWay(g, t.id, u, b, true);
      if (!p) return void (w.again = g.time + 3, w.to = 0, (w.tries = (w.tries || 0) + 1) > 5 && wrUnload(g, u, null));
      w.tries = 0;
      // After a load or a change of plan, join the usual road where it is nearest.
      const road = wrWay(g, t.id, u, b);
      road && road !== p && (p = road.slice(Math.max(0, road.reduce((m, q, k) => $(q, u) < $(road[m], u) ? k : m, 0)))), run = { to: b.id, p, i: 0, still: 0, x: u.x, z: u.z }, runs.set(u, run);
    }
    if (Vt(u, b) < 1.2) return wrUnload(g, u, b);
    let p = run.p[run.i];
    while (p && $(u, p) < 0.72) p = run.p[++run.i];
    while (p && !g.nav.fits(p.x, p.z, u.team, 0.4)) p = run.p[++run.i];
    if (run.push > 0) run.push--, wrNudge(g, u, p || b);
    else p ? g.move(u, p, 0.5, false, true) : g.move(u, b, 1);
    u.x !== u.px || u.z !== u.pz ? u.action = "walk" : 0;
    if ((g.ticks + u.id) % 10) return;
    // Never stand still for long: skip a blocked stretch, then find a way round, then push through the crowd.
    if (Math.hypot(u.x - run.x, u.z - run.z) > 0.45) run.still = 0;
    else {
      run.still++;
      if (run.still === 4) run.i = Math.min(run.p.length, run.i + 2), u.route = u.detour = null, u.stuck = u.again = 0;
      else if (run.still === 7) { const q = wrWay(g, t.id, u, b, true); q ? (run.p = q, run.i = 0) : w.to = 0; u.route = u.detour = null, u.stuck = u.again = 0; }
      else if (run.still >= 18) return wrUnload(g, u, null);
      else if (run.still >= 10 && run.still % 3 === 1) run.push = 14, u.route = u.detour = null, u.stuck = u.again = 0;
    }
    run.top = Math.max(run.top || 0, run.still), run.x = u.x, run.z = u.z;
  }
  function wrNudge(g, u, p) {
    const d = Math.hypot(p.x - u.x, p.z - u.z) || 1, s = te.townWagon.speed * Wt * 0.7, x = u.x + (p.x - u.x) / d * s, z = u.z + (p.z - u.z) / d * s;
    u.angle = Math.atan2(p.x - u.x, p.z - u.z);
    g.nav.fits(x, z, u.team, 0.36) ? (u.x = x, u.z = z) : g.nav.fits(x, u.z, u.team, 0.36) ? u.x = x : g.nav.fits(u.x, z, u.team, 0.36) && (u.z = z);
  }
  function wrRemove(g, u) {
    u.hp = 0, g.objects.delete(u.id), g.dirty = true;
  }
  // Home with the goods. b is null when no road was left at all: the load goes back into the town's barns and counts as delivered.
  function wrUnload(g, u, b) {
    const w = u.wagon, t = g.teams[u.team], book = g.war.war.led[t.id];
    book.got += w.n, g.credit(t, w.res, w.n), wrRemove(g, u), g.wr.busy?.delete(w.s);
    g.event("deposit", { x: u.x, z: u.z, id: u.id }, "", t.id);
    g.wr.pops.push({ x: u.x, z: u.z, team: t.id, text: "+" + w.n + " " + w.res, at: g.time }), g.wr.pops.length > 24 && g.wr.pops.shift();
  }
  function wrWrecked(g, u, by) {
    const W = wrOf(g), w = u.wagon, site = w && g.sites[w.s];
    if (!W || !site) return;
    const foe = by != null && by >= 0 && g.hostile(by, u.team) ? g.teams[by] : null, half = foe ? Math.round(w.n / 2) : 0;
    foe && (g.credit(foe, w.res, half), g.wr.pops.push({ x: u.x, z: u.z, team: foe.id, text: "+" + half + " " + w.res, at: g.time }));
    W.led[u.team].loot += half, W.led[u.team].lost += w.n - half, g.wr.busy?.delete(w.s);
    W.loss.push({ at: Math.round(g.time), x: Math.round(u.x * 10) / 10, z: Math.round(u.z * 10) / 10, s: w.s, team: u.team, by: foe ? foe.id : -1, n: half, res: w.res }), W.loss.length > 8 && W.loss.shift();
    if (u.team === 0) gwSay(g, "Wagon from " + site.name + " lost. " + (foe ? $t(foe) + " took " + half + " " + w.res + "." : ""), { icon: "Truck", x: u.x, z: u.z, alert: true });
    else if (foe?.id === 0) gwSay(g, "Your men took " + half + " " + w.res + " from a wagon bound out of " + site.name + ".", { icon: "Truck", x: u.x, z: u.z });
    else foe && g.friendly(0, u.team) && g.log($t(g.teams[u.team]) + " lost a wagon near " + site.name + ".", "Truck", u.x, u.z);
  }
  function wrWagons(g) {
    const out = [];
    for (const u of g.units) u.kind === "townWagon" && u.hp > 0 && u.wagon && out.push({ id: u.id, team: u.team, x: u.x, z: u.z, to: u.wagon.to, cargo: { res: u.wagon.res, n: u.wagon.n }, from: u.wagon.s });
    return out;
  }

  // ----- Raids, strikes and escorts by automation -----
  // One planner for rivals, allies and the Steward (on Campaign). It borrows a few free soldiers for one errand and sends them home after.
  // u.errand is "road" or "town"; u.aidUntil keeps every other planner off them until then. A manual order ends the errand at once.
  var wrBand = { road: { every: 95, most: [0, 3, 4, 5, 6], least: 2, stay: 80 }, town: { every: 150, most: [0, 6, 9, 14, 20], least: 5, stay: 62 } };
  function wrErrandName(g, members) {
    const u = members.find((m) => m.aidUntil > g.time && m.errand);
    return u ? u.errand === "road" ? "Raiding a road" : "Marching on a town" : "";
  }
  function wrFreeTroops(g, t) {
    return g.armies[t.id].filter((u) => ms(u) && u.hp > u.max * 0.6 && !u.manual && !u.mission && !u.forward && !u.rd && !u.homeGuard && !u.focus && !u.regroup && !u.gallery && !(u.raidUntil > g.time) && !(u.aidUntil > g.time) && !(u.hungry > 30) && u.order !== "post" && (!u.squad || /^(field|relief)/.test(u.squad)) && !svMarch(u) && !stKnownOwned(g, u) && !cgPosts.has(u));
  }
  function wrErrand(g, t, units, point, kind, face, site = null) {
    const at = g.nav.open(point, t.id, 6), region = at && g.nav.region(at, t.id), able = region ? units.filter((u) => g.nav.region(u, t.id) === region) : [];
    if (able.length < wrBand[kind].least) return 0;
    const middle = Mi(able), sent = g.formation(able, at, kind === "road" ? "move" : "guard", false, { shape: kind === "road" ? "wedge" : "line", angle: face, forts: wrShun(g, t) });
    if (!sent?.slots.length) return 0;
    const slow = Math.min(...able.map((u) => g.stats(u).speed)), until = g.time + Math.sqrt($(middle, at)) * 1.25 / slow + wrBand[kind].stay;
    for (const s of sent.slots) { const u = g.get(s.id); u.aidUntil = u.raidUntil = until, u.errand = kind; }
    site && (g.wr.sorties ??= []).push({ t: t.id, s: -1 - site.id, ids: sent.slots.map((s) => s.id), until });
    kind === "road" && (g.wr.trips ??= []).push({ ids: sent.slots.map((s) => s.id), at, until, face });
    return sent.slots.length;
  }
  // Places to ride around: known forts, enemy companies seen in the last half minute and rival Halls.
  function wrShun(g, t) {
    const out = { ...g.sidePlans[t.alliance].forts };
    for (const [i, h] of gwIntel(g, t.alliance).h.entries()) g.time - h.at < 30 && h.n > 1 && (out["h" + i] = { x: h.x, z: h.z, radius: 8 + Math.min(8, Math.sqrt(h.n) * 1.6) });
    for (const o of g.opponents(t)) out["r" + o.id] = { x: o.home.x, z: o.home.z, radius: 15 };
    return out;
  }
  // Raiders ride past trouble and only take up their post by the road once they are there, or when somebody catches them.
  // A band that melts on the way is called off. That town is left alone for a while, longer after each failure, and the next band is larger.
  function wrSorties(g) {
    const list = g.wr.sorties;
    if (list?.length) g.wr.sorties = list.filter((r) => {
      const site = g.sites[r.s], sour = (g.wr.sour ??= {}), key = r.t + "/" + r.s, alive = r.ids.map((id) => g.get(id)).filter((u) => u?.hp > 0), band = alive.filter((u) => u.errand === "town" && u.aidUntil === r.until && !u.manual);
      if (site.owner >= 0 && g.friendly(r.t, site.owner)) return delete sour[key], false;
      if (band.length < alive.length && !band.length) return false;
      const beaten = alive.length <= r.ids.length * 0.4;
      if (!beaten && r.until > g.time) return true;
      const n = Math.min(4, (sour[key]?.n || 0) + 1);
      sour[key] = { n, until: g.time + 130 * n, owner: site.owner };
      if (beaten) for (const u of band) u.aidUntil = u.raidUntil = 0;
      return false;
    });
  }
  function wrSour(g, t, site) {
    const e = g.wr.sour?.[t.id + "/" + (-1 - site.id)];
    return e && e.owner === site.owner ? e : null;
  }
  function wrTrips(g) {
    const trips = g.wr.trips;
    if (trips?.length) g.wr.trips = trips.filter((r) => {
      const party = r.ids.map((id) => g.get(id)).filter((u) => u?.hp > 0 && u.errand === "road" && u.aidUntil === r.until && !u.manual);
      if (!party.length || r.until < g.time) return false;
      if ($(Mi(party), r.at) > 64 && !party.some((u) => g.time - u.hit < 1.5)) return true;
      const there = $(Mi(party), r.at) <= 64;
      g.formation(party, there ? r.at : Mi(party), "guard", false, { shape: "line", angle: r.face });
      for (const u of party) u.aidUntil = u.raidUntil = r.until;
      return false;
    });
  }
  // The stretch of road that a rival Borough or City must use, away from its forts and Hall. Roads, owners and town levels are common knowledge.
  function wrRaid(g, t) {
    const W = wrOf(g);
    let best = null, top = -1e9;
    for (const [i, site] of g.sites.entries()) {
      const lv = site.owner < 0 || !g.hostile(t.id, site.owner) ? 0 : wrGuess(g, site, t.alliance);
      if (lv < 2) continue;
      const road = wrTownRoad(g, site), hall = g.teams[site.owner].home;
      if (!road) continue;
      for (let k = 2; k < road.length - 1; k += 2) {
        const p = road[k], a = Math.sqrt($(p, site)), b = Math.sqrt($(p, hall));
        if (a < 9 || b < 15 || g.sites.some((s) => s !== site && s.owner >= 0 && g.hostile(t.id, s.owner) && $(s, p) < 110)) continue;
        const v = lv * 14 - Math.sqrt($(p, t.home)) * 0.35 + Math.min(18, a) + Math.min(24, b) * 0.6 - (W.loss.some((l) => l.team === site.owner && g.time - l.at < 200 && $(l, p) < 196) ? 16 : 0);
        v > top && (top = v, best = p);
      }
    }
    return best && { point: best, face: Math.atan2(best.x - t.home.x, best.z - t.home.z) };
  }
  // The rival town most worth taking now: near, big, thinly held as far as we can see, and useful for the siege of the rival we march on.
  function wrStrike(g, t, foe) {
    let best = null, top = 1e9;
    const reach = wrReach(g, true) * 1.35;
    for (const site of g.sites) {
      if (site.owner < 0 || !g.hostile(t.id, site.owner) || site.rebuild > g.time) continue;
      const fort = g.get(site.fort), d = Math.sqrt($(site, t.home)), sour = wrSour(g, t, site);
      if (!fort || sour?.until > g.time || d > reach || $(site, g.teams[site.owner].home) < 17 ** 2) continue;
      let guards = 0;
      gwSees(g, t.alliance, fort) && (guards = fort.seats.length * 2, g.nearby(site, 11, (u) => { u.team >= 0 && g.hostile(t.id, u.team) && gwRole(u.kind) !== "worker" && gwSees(g, t.alliance, u) && guards++; }));
      // Close to a rival Hall every bell brings his whole army.
      const v = d * 0.7 + guards * 5 + Math.max(0, 50 - Math.sqrt($(site, g.teams[site.owner].home))) - wrWorth(g, t, site, foe) * 1.5;
      v < top && (top = v, best = { site, guards: guards + (sour ? 3 * sour.n : 0) });
    }
    return best;
  }
  // Two prongs: while a large wave draws the rival's army to his Hall, about a third of it turns aside for a town.
  function wrDetach(g, t, wave, foe) {
    if (g.trial || !g.wr || t.age < 3 || wave.length < 11 || el(t, g.options.mode) === "peace" || t.id === 0 && t.fob) return;
    const aim = wrStrike(g, t, foe);
    if (!aim) return;
    const at = Hs(aim.site), band = wave.filter((u) => ms(u) && u.hp > u.max * 0.6).sort((a, b) => $(a, at) - $(b, at)).slice(0, Math.min(wrBand.town.most[t.age], Math.max(5, Math.round(wave.length * 0.36))));
    if (band.length < aim.guards + 2) return;
    const n = wrErrand(g, t, band, at, "town", Math.atan2(aim.site.x - t.home.x, aim.site.z - t.home.z), aim.site);
    if (!n) return;
    for (let k = wave.length - 1; k >= 0; k--) wave[k].errand === "town" && wave[k].aidUntil > g.time && wave.splice(k, 1);
    ((g.wr.next ??= {})[t.id] ??= { road: g.time + 60 }).town = g.time + wrBand.town.every, t.id === 0 && g.log("Steward sent " + n + " troops to take " + aim.site.name + ".", "Flag", at.x, at.z);
  }
  function wrPlan(g, t) {
    const W = wrOf(g), next = (g.wr.next ??= {})[t.id] ??= { road: g.time + 20 + t.id * 7, town: g.time + 45 + t.id * 9 };
    if (t.age < 2 || t.danger > 1 || !g.sites.length || t.id === 0 && (t.policy.army !== "campaign" || t.fob) || el(t, g.options.mode) === "peace" || next.road > g.time && next.town > g.time) return;
    const mode = el(t, g.options.mode), pace = mode === "hard" ? 0.8 : mode === "easy" ? 1.6 : 1, foe = g.targetFor(t), free = wrFreeTroops(g, t);
    // Not in the last seconds before a wave. A wave held back for want of strength (the Steward waits, rivals do not) is no reason to leave towns alone.
    if (next.town <= g.time && t.age > 2 && (t.nextWave > g.time + 12 || t.nextWave < g.time - 20)) {
      next.town = g.time + 9;
      const aim = wrStrike(g, t, foe), most = Math.round(wrBand.town.most[t.age] * (mode === "easy" ? 0.7 : 1)), need = Math.max(wrBand.town.least, aim ? Math.min(most, aim.guards + 4) : 0);
      if (aim && free.length >= need + 2) {
        const at = Hs(aim.site), band = free.sort((a, b) => $(a, at) - $(b, at)).slice(0, Math.min(most, free.length - 2)), n = wrErrand(g, t, band, at, "town", Math.atan2(aim.site.x - t.home.x, aim.site.z - t.home.z), aim.site);
        if (n) {
          next.town = g.time + wrBand.town.every * pace, next.road = Math.max(next.road, g.time + 25);
          t.id === 0 && g.log("Steward sent " + n + " troops to take " + aim.site.name + ".", "Flag", at.x, at.z);
          return;
        }
      }
    }
    if (next.road <= g.time) {
      next.road = g.time + 8;
      const riders = free.filter((u) => g.stats(u).speed > 2.05 && te[u.kind].role !== "Support").sort((a, b) => g.stats(b).speed - g.stats(a).speed).slice(0, wrBand.road.most[t.age]);
      if (riders.length < wrBand.road.least || free.length - riders.length < 3) return;
      const aim = wrRaid(g, t), n = aim ? wrErrand(g, t, riders, aim.point, "road", aim.face) : 0;
      n && (next.road = g.time + wrBand.road.every * pace, t.id === 0 && g.log("Steward sent " + n + " raiders against a wagon road.", "Truck", aim.point.x, aim.point.z));
    }
  }
  // A road where a wagon was just lost is watched for two and a half minutes by the riders on call.
  function wrEscort(g, t, squad, units) {
    const W = wrOf(g);
    if (!W || squad.role !== "relief" || t.danger) return false;
    let l = null;
    for (const e of W.loss) g.time - e.at < 150 && g.friendly(t.id, e.team) && (e.team === t.id || squad.n > 1) && $(e, t.home) < (70 * roadW / 128) ** 2 && (l = e);
    if (!l) return false;
    const p = mc(g, t, l, units[0]);
    return p ? (pc(g, t, squad, units, p, "road", Math.atan2(p.x - t.home.x, p.z - t.home.z), "line", "guard", 4), true) : false;
  }

  // ----- Supply -----
  // Depots feed a circle around them, but only while a chain of own or empty land links them to a Hall.
  var wrFeed = { hall: 44, town: 36, base: 30, camp: 24 };
  function wrScale() {
    return roadW >= 224 ? 1.5 : 1;
  }
  function wrSupplyMap(g, a) {
    const f = gwFront(g), k = Math.sqrt(wrScale()), d = [], add = (b, r, kind, team, root = false) => d.push({ id: b.id, x: b.x, z: b.z, r: r * k, kind, team, root, on: root });
    for (const t of g.teams) if (!t.out && t.alliance === a) {
      const court = g.war.war.court[t.id];
      for (const b of g.towns[t.id]) if (b.hp > 0 && b.done) {
        if (b.kind === "hall") add(b, wrFeed.hall, "hall", t.id, true);
        else if (b.site) add(b, wrFeed.town, "town", t.id, !!court && court.s === -1 - b.site);
        else if (b.outpost != null) add(b, wrFeed.camp, "camp", t.id);
        else wrForward(g, t, b) && !d.some((o) => o.kind === "base" && $(o, b) < 100) && add(b, wrFeed.base, "base", t.id);
      }
    }
    const seen = new Uint8Array(f.w * f.h), list = [], cell = (p) => Math.min(f.w - 1, p.x >> 3) + Math.min(f.h - 1, p.z >> 3) * f.w;
    for (const o of d) o.root && !seen[cell(o)] && (seen[cell(o)] = 1, list.push(cell(o)));
    for (let i = 0; i < list.length; i++) {
      const c = list[i], x = c % f.w;
      for (const n of [x > 0 ? c - 1 : -1, x < f.w - 1 ? c + 1 : -1, c - f.w, c + f.w]) n >= 0 && n < seen.length && !seen[n] && (f.own[n] === a || f.own[n] < 0) && (seen[n] = 1, list.push(n));
    }
    for (const o of d) o.on = o.root || !!seen[cell(o)];
    return g.wr.sup[a] = { at: g.ticks, d };
  }
  function wrFedBy(g, team, x, z) {
    const s = g.wr?.sup[g.teams[team]?.alliance];
    if (s) for (const o of s.d) if (o.on && (o.x - x) ** 2 + (o.z - z) ** 2 < o.r * o.r) return o;
    return null;
  }
  // Before the first survey of a match everybody counts as fed.
  function wrSupplied(g, team, x, z) {
    return !g.wr?.sup[g.teams[team]?.alliance] || !!wrFedBy(g, team, x, z);
  }
  function wrMarches(u) {
    return u.team >= 0 && u.hp > 0 && gwRole(u.kind) !== "worker" && !wrCart(u.kind);
  }
  function wrFeedAll(g) {
    const turn = g.ticks % 10;
    for (const u of g.units) {
      if (u.id % 10 !== turn || !wrMarches(u)) continue;
      const fed = u.post > 0 || wrSupplied(g, u.team, u.x, u.z);
      if (!fed) { u.hungry = (u.hungry || 0) + 1; continue; }
      if (u.hungry) { u.hungry = u.hungry > 6 ? u.hungry - 6 : void 0; continue; }
      // Rest, bread and a barber: about two minutes from death's door to fit.
      u.hp < u.max && g.time - u.hit > 8 && u.action !== "attack" && te[u.kind].role !== "Siege" && (u.hp = Math.min(u.max, u.hp + Math.max(0.6, u.max * 0.008)));
    }
  }
  // One word to the player when a sizeable company goes hungry, at most every four minutes.
  function wrWarn(g) {
    if ((g.wr.warned || 0) > g.time || g.me.out || g.winner !== null) return;
    const cut = g.armies[0].filter((u) => u.hungry >= 45 && !u.post && u.hp > 0);
    if (cut.length < 6) return;
    const at = Mi(cut), near = g.sites.length ? rn(g.sites, at) : null;
    g.wr.warned = g.time + 240, gwSay(g, cut.length + " of your men" + (near && $(near, at) < 1600 ? " near " + near.name : "") + " are cut off from supply. Take a town or plant a forward base.", { icon: "Wheat", x: at.x, z: at.z });
  }
  // Attack speed while cut off. Never damage over time.
  function wrHunger(u) {
    return u.hungry >= 120 ? 0.8 : u.hungry >= 45 ? 0.9 : 1;
  }

  // ----- Last stand -----
  // A realm that loses its Hall but holds a town moves its court there, once per match, with a levy of two militia per town level.
  function wrArmy(g, t) {
    return Ps(g.armies[t.id], (u) => u.hp > 0 ? vCost(u.kind) * u.hp / u.max : 0);
  }
  function wrHeldTowns(g, t) {
    return g.sites.filter((s) => s.owner === t.id && g.get(s.fort)?.hp > 0);
  }
  function wrCourt(g, id) {
    const c = g.war?.war?.court[id], s = c && g.sites[c.s];
    return s && s.owner === id && g.get(s.fort)?.hp > 0 ? s : null;
  }
  // For the save check: a realm without Hall, villagers or barracks is still in the match while its court town stands.
  function wrCourtSaved(state, id) {
    const c = state.war?.war?.court?.[id];
    return !!c && state.sites?.[c.s]?.owner === id;
  }
  function wrMoveCourt(g, t) {
    const W = wrOf(g), towns = wrHeldTowns(g, t);
    if (!towns.length || W.used.includes(t.id)) return false;
    const foes = g.opponents(t), site = towns.reduce((a, b) => {
      const v = (s) => W.t[-1 - s.id].lv * 20 + (s.kind === "keep" ? 14 : 0) + Math.min(60, Math.min(...foes.map((f) => Math.sqrt($(f.home, s))))) * 0.5 - (s.contested ? 30 : 0);
      return v(b) > v(a) ? b : a;
    }), w = wrState(g, site), spot = Hs(site);
    W.used.push(t.id), W.court[t.id] = { s: -1 - site.id, at: Math.round(g.time) }, wrNote(g, w, "k", t.id);
    for (let k = g.workers[t.id].filter((u) => u.hp > 0).length; k < 3; k++) g.spawn(t, "villager", spot.x + k - 1, spot.z + 1.5);
    for (let k = 0; k < 2 * w.lv; k++) { const u = g.spawn(t, "militia", spot.x + k - w.lv + 0.5, spot.z); u && g.command(u, "guard", { x: u.x, z: u.z }, false); }
    g.refresh();
    gwSay(g, t.id ? "The court of " + $t(t) + " has fled to " + site.name + ". Take the town to finish the realm." : "Your court holds out at " + site.name + ". Rebuild the Town Hall there or at home (H).", { icon: "Crown", x: site.x, z: site.z, from: t.id, alert: !t.id });
    return true;
  }
  function wrCourtLost(g, id, by) {
    delete wrOf(g).court[id], g.wr.fell = { id, by };
  }
  // The realm is beaten. Its towns open their gates to the conqueror, one level lower, instead of burning.
  function wrYield(g, t, by) {
    const W = wrOf(g), foe = g.hostile(by, t.id) && !g.teams[by].out ? g.teams[by] : rn(g.opponents(t), t.home, null, (a, b) => wrArmy(g, b) - wrArmy(g, a));
    for (const u of g.units) u.team === t.id && u.kind === "townWagon" && u.hp > 0 && (W.led[t.id].lost += u.wagon.n, g.wr.busy?.delete(u.wagon.s), wrRemove(g, u));
    delete W.court[t.id];
    if (!foe) return;
    const names = [];
    for (const site of g.sites) {
      const fort = g.get(site.fort);
      if (site.owner !== t.id || !fort || fort.hp <= 0) continue;
      for (const id of [...fort.seats]) { const u = g.get(id); u && Jo(g, u, true); }
      fort.invaders?.length && Eu(g, fort);
      const share = fort.hp / fort.max, w = wrState(g, site);
      Object.assign(fort, { team: foe.id, install: null, postMode: "", blockPost: 0, rally: null, seats: [] }), fort.max = g.stats(fort).hp, fort.hp = Math.max(1, share * fort.max), g.nav.mark(fort);
      Object.assign(site, { owner: foe.id, claimant: -1, progress: 0, contested: false, guarded: false });
      w.lv = Math.max(1, w.lv - 1), w.grow = 0, w.heir++, w.ask = null, wrNote(g, w, "y", foe.id), wrDrop(g, site, w, false), names.push(site.name);
    }
    if (!names.length) return;
    g.towns[t.id] = g.towns[t.id].filter((b) => b.team === t.id), g.version++;
    const last = names.pop();
    gwSay(g, (names.length ? names.join(", ") + " and " + last + " open their gates to " : last + " opens its gates to ") + (foe.id ? $t(foe) : "you") + ".", { icon: "Flag", x: t.home.x, z: t.home.z, from: t.id });
  }
  // The seat to attack: normally the home, else the court or a Hall rebuilt elsewhere. Every move is announced to all, so this is no secret.
  function wrSeat(g, t) {
    if (!t || !wrOf(g)?.used.length) return t;
    const hall = g.get(t.hall), court = !hall && wrCourt(g, t.id), p = hall ? $(hall, t.home) > 400 ? hall : null : court ? Hs(court) : null;
    return p ? { ...t, home: { ...t.home, x: p.x, z: p.z } } : t;
  }
  function wrNearCourt(g, t, x, z) {
    const s = wrCourt(g, t.id);
    return !!s && $(s, { x, z }) < 400;
  }
  // With the enemy still camped at home the builders start again beside the court.
  function wrRebuild(g, t, free) {
    const court = wrCourt(g, t.id);
    if (!court) return false;
    let foes = 0;
    g.nearby(t.home, 22, (u) => { g.hostile(t.id, u.team) && gwRole(u.kind) !== "worker" && gwSees(g, t.alliance, u) && foes++; });
    const seenHome = gwMask(g, t.alliance)[Le(t.home.x, t.home.z)];
    if (seenHome && !foes) return false;
    const region = g.nav.region(free[0], t.id);
    for (let r = 7; r <= 17; r++) for (let k = 0; k < r * 6; k++) {
      const a = k / (r * 6) * Math.PI * 2, x = Math.round(court.x + Math.sin(a) * r), z = Math.round(court.z + Math.cos(a) * r);
      if (g.placeIssue(t, "hall", x, z, 1, true) || !g.nav.accessible({ x, z, size: 6 }, t.id, region)) continue;
      if (!g.build(t, "hall", [{ x, z, rot: 0 }], free.slice(0, 3), true)) return true;
    }
    return true;
  }
  function wrCourts(g) {
    const W = wrOf(g);
    for (const t of g.teams) {
      if (t.out) continue;
      const hall = g.get(t.hall)?.done || g.options.worldSize && satHall(g, t)?.done;
      if (hall) {
        delete W.bare[t.id];
        if (W.court[t.id]) delete W.court[t.id], t.id === 0 ? gwSay(g, "The court has a Hall again.", { icon: "Crown", x: g.get(t.hall)?.x ?? t.home.x, z: g.get(t.hall)?.z ?? t.home.z }) : g.log($t(t) + " has raised a new Hall.", "Crown");
        continue;
      }
      W.bare[t.id] ??= Math.round(g.time);
      if (W.court[t.id] && !wrCourt(g, t.id)) wrCourtLost(g, t.id, -1);
      if (W.court[t.id] || !W.used.includes(t.id) && wrMoveCourt(g, t)) {
        // A court with nobody left to build and no soldiers gives up after a while. The player decides for himself.
        if (t.id && g.time - W.bare[t.id] > 300 && !g.workers[t.id].length && g.armies[t.id].length < 4) { delete W.court[t.id], g.eliminate(t, wrStrongest(g, t)); if (g.winner !== null) return; }
        continue;
      }
      if (!svAlive(t, g.units, g.buildings)) { g.refresh(), g.eliminate(t, g.wr.fell?.id === t.id && g.wr.fell.by >= 0 ? g.wr.fell.by : wrStrongest(g, t)); if (g.winner !== null) return; }
      else if (t.id && g.time - W.bare[t.id] > 150) {
        const foe = wrStrongest(g, t);
        if (foe >= 0 && wrArmy(g, t) < 0.15 * wrArmy(g, g.teams[foe])) { g.refresh(), g.eliminate(t, foe); if (g.winner !== null) return; }
      }
    }
  }
  function wrStrongest(g, t) {
    return g.opponents(t).reduce((a, b) => a < 0 || wrArmy(g, b) > wrArmy(g, g.teams[a]) ? b.id : a, -1);
  }

  // ----- What the screen and other systems may ask -----
  var wrTold = {
    f: (n) => "Raised the banner of " + n, t: (n) => "Taken by " + n, b: () => "Became a Borough", c: () => "Became a City", s: (n) => "Sacked by " + n, r: () => "Fort burned down", k: (n) => "Took in the court of " + n, y: (n) => "Opened its gates to " + n,
  };
  function wrLine(g, site) {
    const w = wrState(g, site), h = wrHash(-site.id, g.options.seed | 0) >>> 5, one = (a) => a[(h + (g.time / 90 | 0)) % a.length], fort = g.get(site.fort), res = site.resource;
    if (!fort) return site.rebuild ? "The well is still good. We will build on that." : one(["We bar our own doors here. For now.", "Whoever comes, let them bring nails.", "No lord, no tax. No wall either."]);
    if (site.contested || site.progress > 0) return one(["Bar the doors. They are in the lane.", "Get the children into the cellar.", "Hold the square and we will feed you."]);
    if (wrCourt(g, site.owner) === site) return "The Crown sleeps above the bakery. Tell nobody.";
    if (w.block > g.time) return one(["We buried what they left. Give us time.", "Half the roofs are gone. We count again in spring."]);
    if (!wrLinked(g, site)) return one(["No wagon has come through in days. Send word.", "We are alone out here. The bread will not last."]);
    const lost = wrOf(g).loss.findLast((l) => l.s === -1 - site.id && l.team === site.owner && g.time - l.at < 120);
    if (lost) return one(["They took the wagon at the bend. My nephew drove it.", "Send riders. The next carter wants double pay."]);
    if (w.ask) return "New colours, same harvest. What do you want of us?";
    if (w.lv === 3) return one(["Strangers ask for rooms now. I charge them double.", "Three smiths and still a queue for horseshoes.", "We argue about paving. That is how I know we are well."]);
    if (w.lv === 2) return one({ food: ["Two mills would not grind what we cut this week."], wood: ["Good oak, straight as a promise."], gold: ["I weigh every purse twice. Then once more."], stone: ["We cut stone for your walls and our own doorsteps."] }[res].concat(["The wagons leave at dawn. Keep the road clear."]));
    return one(["Two more roofs and we have a street.", "Give us a quiet month and you will not know the place.", "The young ones stay now. That is new."]);
  }
  // A town has one wagon out at a time, so a long road means fewer loads.
  function wrPerMinute(g, site, w) {
    const road = site.owner >= 0 && wrTownRoad(g, site);
    return Math.round(wrCargo(site, w) * 60 / Math.max(wrEvery, road ? wrLength(site, road) / te.townWagon.speed + 6 : 0) / 5) * 5;
  }
  // side: whose knowledge to use, the player's by default. A rival's town never tells its growth, troubles or anything since it was last seen.
  function wrTown(g, site, side = 0) {
    const real = wrState(g, site) || { lv: 1, grow: 0, h: [], block: 0 }, known = wrKnown(g, site, side), own = site.owner < 0 || g.teams[site.owner].alliance === side || side === 0 && !!g.spectating;
    const w = known.live ? real : { ...real, lv: Math.max(1, known.lv), h: real.h.filter((e) => e[0] <= known.at) }, halt = !own ? "" : site.fort ? wrHalt(g, site, w) : "Nobody holds this town", vale = site.owner >= 0 && lcPerk(g.teams[site.owner], "vale", 4) ? 2 : 1;
    const base = xo(site) * vale, wagon = w.lv > 1 ? wrPerMinute(g, site, w) : 0;
    return {
      level: known.lv, name: known.lv ? wrRank[known.lv - 1] : "Unknown", live: known.live, seen: known.at, own, title: site.name, reeve: { name: wrReeve(g, site), line: wrLine(g, site) },
      history: w.h.map(([at, code, team]) => ({ at, text: wrTold[code](team === 0 ? "your realm" : team > 0 ? $t(g.teams[team]) : "nobody") })),
      income: { res: site.resource, base, wagon, total: base + wagon }, beds: zr(site) + wrBedStep * (w.lv - 1),
      grow: own && known.live && w.lv < 3 ? { now: w.grow, need: wrGrowTime[w.lv - 1], next: wrRank[w.lv] } : null, halt, ask: w.ask, spoils: wrSpoils(site, w.ask?.lv || w.lv), linked: own ? wrLinked(g, site) : null,
    };
  }
  // The player's answer on the town card. Doing nothing spares the town.
  function wrChoose(g, site, how) {
    const w = wrState(g, site);
    if (!w?.ask || site.owner !== 0) return false;
    const lv = w.ask.lv;
    return w.ask = null, how === "sack" ? wrSack(g, site, lv) : true;
  }

  gwOn("war", {
    init: wrInit,
    pack(g) {
      return g.war.war;
    },
    tick(g) {
      if (g.trial || !g.wr) return;
      const a = g.ticks % 10 - 5;
      a >= 0 && a < 5 && (() => { for (let k = a; k < g.options.alliances; k += 5) wrSupplyMap(g, k); })();
      wrFeedAll(g);
    },
    second(g) {
      if (g.trial || !g.wr) return;
      wrGrow(g), wrRemember(g);
      const W = g.war.war;
      if (!g.wr.busy) { g.wr.busy = new Set(); for (const u of g.units) u.wagon && u.hp > 0 && g.wr.busy.add(u.wagon.s); }
      for (let k = (g.ticks / 10) % 4; k < g.sites.length; k += 4) wrLaunch(g, g.sites[k], W.t[k], k);
      g.ticks % 50 === 0 && wrWarn(g), wrCourts(g), wrTrips(g), wrSorties(g);
    },
    think(g, t) {
      g.trial || !g.wr || (g.ticks + t.id * 3) % 30 || wrPlan(g, t);
    },
    unit(g, u) {
      if (u.wagon) return wrDrive(g, u), true;
    },
    stats(g, e, s) {
      return e.hungry >= 45 ? { ...s, interval: s.interval / wrHunger(e) } : s;
    },
    death(g, e, by) {
      if (g.trial) return;
      if (e.wagon) wrWrecked(g, e, by);
      else if (e.site && e.type === "building") wrRazed(g, e);
    },
    captured(g, site, to, from) {
      g.trial || wrTaken(g, site, to, from);
    },
    falls(g, t, by) {
      if (g.trial || !wrOf(g)) return false;
      if (wrCourt(g, t.id) || wrMoveCourt(g, t)) return true;
      wrYield(g, t, by);
      return false;
    },
  });
