  // ===== Chronicle: what this war will be remembered for =====
  // Samples the whole war (land, armies, towns) and names its battles. The full record opens only when the war is over;
  // while it runs the player hears about battles his own side fought.
  var stMaxSamples = 140, stMaxMoments = 90, stQuiet = 22, stReach = 17;
  var stOrdinal = ["", "", "Second ", "Third ", "Fourth ", "Fifth ", "Sixth ", "Seventh "];
  var stWorth = (u) => { const c = te[u.kind].cost; return (c.food + c.wood + c.gold + c.stone) * (1 + 0.15 * (u.vrk || 0)); };

  function stPlace(g, x, z) {
    let best = null, near = 26 ** 2;
    for (const s of g.sites) { const d = (s.x - x) ** 2 + (s.z - z) ** 2; d < near && (near = d, best = { key: "s" + s.id, name: "of " + s.name }); }
    for (const t of g.teams) {
      const d = (t.home.x - x) ** 2 + (t.home.z - z) ** 2;
      d < near * 0.8 && d < 30 ** 2 && (near = d, best = { key: "h" + t.id, name: "for the " + Ht[t.faction].short + " capital" });
    }
    if (best) return best;
    // Open country is named after the nearest town and the side of it the armies met on.
    const s = rn(g.sites, { x, z });
    if (!s) return { key: "f" + (x >> 5) + "/" + (z >> 5), name: "in the open field" };
    const dx = x - s.x, dz = z - s.z, side = Math.abs(dx) > Math.abs(dz) ? dx > 0 ? "east" : "west" : dz > 0 ? "south" : "north";
    return { key: "f" + s.id + side, name: side + " of " + s.name };
  }
  function stSample(g, st) {
    const f = gwFront(g), w = Math.ceil(f.w / 2), h = Math.ceil(f.h / 2);
    let land = "";
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const n = {};
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const v = f.own[Math.min(f.w - 1, i * 2 + a) + Math.min(f.h - 1, j * 2 + b) * f.w];
        n[v] = (n[v] || 0) + 1;
      }
      const top = Object.keys(n).sort((a, b) => n[b] - n[a] || b - a)[0];
      land += top < 0 ? "." : top;
    }
    st.samples.push({
      t: Math.round(g.time), land,
      army: g.teams.map((t) => t.out ? 0 : Math.round(Ps(g.armies[t.id], stWorth))),
      men: g.teams.map((t) => t.out ? 0 : g.armies[t.id].length),
      folk: g.teams.map((t) => t.out ? 0 : g.workers[t.id].length),
      towns: g.sites.map((s) => s.owner), halls: g.teams.map((t) => t.out ? 0 : 1), ages: g.teams.map((t) => t.age),
    });
    if (st.samples.length > stMaxSamples) st.samples = st.samples.filter((_, i) => i % 2 === 0), st.step *= 2;
  }
  function stNote(g, st, m) {
    st.moments.push({ t: Math.round(g.time), ...m, text: gwText(m.text) });
    if (st.moments.length <= stMaxMoments) return;
    // Keep the great days: the smallest skirmish goes first.
    let low = 0;
    for (let i = 1; i < st.moments.length; i++) (st.moments[i].size || 40) < (st.moments[low].size || 40) && (low = i);
    st.moments.splice(low, 1);
  }
  // The last battle is usually still burning when the war ends: write it down, and the state on the final day.
  function stFinish(g) {
    const st = g.war.story, open = st.open;
    st.open = [], open.forEach((b) => stClose(g, st, b, true));
    st.samples.length && g.time - st.samples.at(-1).t > 4 && stSample(g, st);
    st.moments.sort((a, b) => a.t - b.t);
  }
  function stClose(g, st, b, quiet) {
    const sides = {}, worth = {};
    for (const k in b.lost) { const a = g.teams[k].alliance; sides[a] = (sides[a] || 0) + b.lost[k], worth[a] = (worth[a] || 0) + b.worth[k]; }
    const total = Ps(Object.values(sides), (n) => n);
    if (total < 9 || b.sides.length < 2) return;
    // Whoever still stands there holds the field. With nobody left, the cheaper loss wins.
    const stand = {};
    g.nearby(b, 15, (u) => { u.type === "unit" && u.team >= 0 && gwRole(u.kind) !== "worker" && (stand[g.teams[u.team].alliance] = (stand[g.teams[u.team].alliance] || 0) + stWorth(u)); });
    const order = [...b.sides].sort((p, q) => (stand[q] || 0) - (stand[p] || 0) || (worth[p] || 0) - (worth[q] || 0));
    const clear = (stand[order[0]] || 0) > 1.6 * (stand[order[1]] || 0) || !stand[order[1]] && (worth[order[0]] || 0) < 0.75 * (worth[order[1]] || 0);
    const place = stPlace(g, b.x, b.z), n = st.fought[place.key] = (st.fought[place.key] || 0) + 1;
    const name = (stOrdinal[n] ?? "Another ") + "Battle " + place.name;
    const lost = g.teams.map((t) => b.lost[t.id] || 0);
    stNote(g, st, { t: Math.round(b.start), end: Math.round(b.last), kind: "battle", x: Math.round(b.x), z: Math.round(b.z), size: total, lost, won: clear ? order[0] : -1, text: name });
    if (quiet || !b.sides.includes(0) || g.me.out || total < 12) return;
    const ours = sides[0] || 0, theirs = total - ours;
    gwSay(g, name + (clear ? order[0] === 0 ? " won" : " lost" : " undecided") + " \u00b7 " + ours + " of ours fell, " + theirs + " of theirs", { icon: clear && order[0] === 0 ? "Flag" : "Swords", x: b.x, z: b.z });
  }

  gwOn("story", {
    init(g, saved) {
      const n = g.teams.length, ok = saved && Array.isArray(saved.samples) && Array.isArray(saved.moments), fine = (a, len) => Array.isArray(a) && a.length === len && a.every(Number.isFinite);
      const st = g.war.story = { step: ok && saved.step >= 20 && saved.step < 1e5 ? saved.step : 20, samples: [], moments: [], fought: {}, open: [], ages: g.teams.map((t) => t.age), out: g.teams.map((t) => !!t.out) };
      if (ok) {
        st.samples = saved.samples.filter((s) => s && Number.isFinite(s.t) && typeof s.land === "string" && /^[.0-7]*$/.test(s.land) && fine(s.army, n) && fine(s.men, n) && fine(s.folk, n) && fine(s.halls, n) && fine(s.ages, n) && fine(s.towns, g.sites.length));
        st.moments = saved.moments.filter((m) => m && Number.isFinite(m.t) && typeof m.text === "string" && typeof m.kind === "string");
        for (const k in saved.fought || {}) Number.isInteger(saved.fought[k]) && (st.fought[k] = saved.fought[k]);
        st.open = (Array.isArray(saved.open) ? saved.open : []).filter((b) => b && Number.isFinite(b.x + b.z + b.start + b.last) && Array.isArray(b.sides) && b.lost && b.worth && Object.keys(b.lost).every((k) => g.teams[k] && Number.isFinite(b.lost[k] + b.worth[k])));
        // Joining an old save half way: say when the record begins.
      } else if (g.time > 60) st.moments.push({ t: Math.round(g.time), kind: "start", text: "The chronicle begins here" });
    },
    second(g) {
      if (g.trial) return;
      const st = g.war.story;
      (!st.samples.length || g.time - st.samples.at(-1).t >= st.step) && stSample(g, st);
      for (const t of g.teams) {
        t.age > st.ages[t.id] && stNote(g, st, { kind: "age", team: t.id, x: Math.round(t.home.x), z: Math.round(t.home.z), size: 20 + t.age * 10, text: $t(t) + " entered the " + Ti[t.age] });
        st.ages[t.id] = t.age;
        if (t.out && !st.out[t.id]) st.out[t.id] = true, stNote(g, st, { kind: "fall", team: t.id, x: Math.round(t.home.x), z: Math.round(t.home.z), size: 200, text: $t(t) + " fell" });
      }
      if (st.open.length) {
        const done = st.open.filter((b) => g.time - b.last > stQuiet || g.time - b.start > 420);
        done.length && (st.open = st.open.filter((b) => !done.includes(b)), done.forEach((b) => stClose(g, st, b)));
      }
    },
    death(g, e, by) {
      if (g.trial || !(e.team >= 0)) return;
      const st = g.war.story;
      if (e.type === "building") {
        const d = Me[e.kind], great = e.kind === "hall" || e.kind === "keep" || d.lcIndex != null;
        if (!great || by === null || !g.hostile(by, e.team) || !e.done) return;
        for (const b of st.open) (b.x - e.x) ** 2 + (b.z - e.z) ** 2 < 24 ** 2 && (b.siege = true);
        stNote(g, st, { kind: "ruin", team: e.team, by, x: Math.round(e.x), z: Math.round(e.z), size: e.kind === "hall" ? 160 : 60, text: $t(g.teams[by]) + " brought down the " + (e.site ? "citadel at " + (g.get(e.site)?.name || "a town") : Ht[g.teams[e.team].faction].short + " " + (e.kind === "keep" ? "Citadel" : e.kind === "hall" ? "Town Hall" : d.name)) });
        return;
      }
      if (gwRole(e.kind) === "worker" || by === null || !g.teams[by] || !g.hostile(by, e.team)) return;
      let b = null, near = stReach ** 2;
      for (const o of st.open) { const d = (o.x - e.x) ** 2 + (o.z - e.z) ** 2; d < near && (near = d, b = o); }
      b || st.open.push(b = { x: e.x, z: e.z, start: g.time, last: g.time, n: 0, lost: {}, worth: {}, sides: [], siege: false });
      b.n++, b.x += (e.x - b.x) / Math.min(b.n, 14), b.z += (e.z - b.z) / Math.min(b.n, 14), b.last = g.time;
      b.lost[e.team] = (b.lost[e.team] || 0) + 1, b.worth[e.team] = (b.worth[e.team] || 0) + stWorth(e);
      for (const t of [e.team, by]) b.sides.includes(g.teams[t].alliance) || b.sides.push(g.teams[t].alliance);
    },
    captured(g, site, to, from) {
      if (g.trial) return;
      stNote(g, g.war.story, { kind: "town", team: to, from, x: Math.round(site.x), z: Math.round(site.z), size: from >= 0 ? 55 : 8, text: $t(g.teams[to]) + (from >= 0 ? " took " + site.name + " from " + $t(g.teams[from]) : " raised its banner at " + site.name) });
    },
  });

  // ----- Reading the record -----
  // How well side a stands at sample s: its share of all armies and all land held.
  function stStanding(g, s, a) {
    let mine = 0, all = 0, land = 0, held = 0;
    g.teams.forEach((t, i) => { all += s.army[i], t.alliance === a && (mine += s.army[i]); });
    for (const c of s.land) c !== "." && (held++, Number(c) === a && land++);
    return 0.6 * (all ? mine / all : 0.5) + 0.4 * (held ? land / held : 0.5);
  }
  function stAt(st, t) {
    let i = 0;
    while (i + 1 < st.samples.length && st.samples[i + 1].t <= t) i++;
    return i;
  }
  // The three days on which the war swung furthest for the player's side.
  function stTurns(g, st) {
    if (st.samples.length < 4) return [];
    const list = [], peak = Math.max(1, ...st.samples.map((s) => Ps(s.army, (v) => v)));
    for (const m of st.moments) {
      if (!["battle", "ruin", "fall", "work"].includes(m.kind) && !(m.kind === "town" && m.from >= 0)) continue;
      const before = st.samples[stAt(st, m.t - 15)], after = st.samples[Math.min(st.samples.length - 1, stAt(st, (m.end || m.t) + 75) + 1)];
      // Shares jump about while armies are small, so an early skirmish counts for less than a clash of full hosts.
      const swing = stStanding(g, after, 0) - stStanding(g, before, 0), weight = Math.sqrt(Ps(before.army, (v) => v) / peak);
      Math.abs(swing) * weight > 0.03 && list.push({ m, swing, score: Math.abs(swing) * weight * (m.kind === "battle" ? 1.15 : 1) });
    }
    list.sort((a, b) => b.score - a.score);
    const picked = [];
    for (const c of list) picked.length < 3 && picked.every((p) => Math.abs(p.m.t - c.m.t) > 100 && !(c.m.t > p.m.t && c.m.t < (p.m.end || 0) + 30) && !(p.m.t > c.m.t && p.m.t < (c.m.end || 0) + 30)) && picked.push(c);
    return picked.sort((a, b) => a.m.t - b.m.t);
  }
