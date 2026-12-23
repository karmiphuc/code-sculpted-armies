  // ===== Grand War spine =====
  // New systems live in their own files and plug in here with gwOn("key", {hook(...) {...}}), so 02-sim.js, 05-view.js,
  // 08-ui.js and 09-main.js only carry one-line calls. Hooks run in file order. See docs/SPINE.md for the full list.
  var gwMods = [], gwHooks = Object.create(null);
  function gwOn(key, mod) {
    // The hook called "key" shares its name with the module's own name, so it is put aside first.
    typeof mod.key === "function" && (gwHooks.key ??= []).push({ key: mod.key });
    mod.key = key, gwMods.push(mod);
    for (const name of Object.keys(mod)) typeof mod[name] === "function" && (gwHooks[name] ??= []).push(mod);
    return mod;
  }
  // Tests see every error. For players a broken system switches itself off instead of freezing the match.
  function gwFail(error, mod, name) {
    if (typeof window === "undefined" || window.X) throw error;
    console.error("Crownvale " + mod.key + "." + name, error);
    gwHooks[name] = gwHooks[name].filter((m) => m !== mod);
  }
  function gwRun(name, a, b, c, d, e) {
    const list = gwHooks[name];
    if (list) for (const m of list) try { m[name](a, b, c, d, e); } catch (error) { gwFail(error, m, name); }
  }
  // First truthy answer wins.
  function gwAsk(name, a, b, c, d, e) {
    const list = gwHooks[name];
    if (list) for (const m of list) try { const r = m[name](a, b, c, d, e); if (r) return r; } catch (error) { gwFail(error, m, name); }
  }
  // Each module may replace the value.
  function gwPipe(name, g, x, value) {
    const list = gwHooks[name];
    if (list) for (const m of list) try { value = m[name](g, x, value) || value; } catch (error) { gwFail(error, m, name); }
    return value;
  }

  // ----- Saved state: game.war[key]. Plain JSON only. -----
  // The save check refuses quotes, ampersands and angle brackets anywhere, so text is made safe in one place.
  function gwText(s) {
    return String(s).replace(/['`]/g, "\u2019").replace(/["\\<>&]/g, "").slice(0, 240);
  }
  function gwPack(g) {
    const war = { v: 1 };
    for (const m of gwMods) {
      const data = m.pack ? m.pack(g) : g.war[m.key];
      data !== undefined && (war[m.key] = data);
    }
    return JSON.parse(JSON.stringify(war, (k, v) => typeof v === "string" ? gwText(v) : typeof v === "number" && !Number.isFinite(v) ? 0 : v));
  }
  function gwInit(g, saved) {
    const war = saved && saved.v === 1 ? saved : null;
    g.war = { v: 1 };
    for (const m of gwMods) if (m.init) try {
      m.init(g, war?.[m.key]);
    } catch (error) {
      // A damaged part of a save must not lose the whole match.
      if (!war?.[m.key]) throw error;
      console.error("Crownvale save " + m.key, error), delete g.war[m.key], m.init(g);
    }
  }

  // Tell the player something, with a place to jump to. icon is any name De() knows. from: a team id when a rival or ally speaks.
  function gwSay(g, text, { icon = "Flag", x = null, z = null, from = -1, alert = false } = {}) {
    text = gwText(text), g.log(text, icon, x, z);
    g.events.length < 128 && g.events.push({ name: "word", text, icon, x, z, from, alert, team: 0 });
  }

  // ----- One language for troop roles: ground marks, map icons, cards and training buttons all use it. -----
  // glyph: solid shape in a 24x24 box. mark: outline used on the ground and behind the glyph.
  var gwRoles = {
    foot: { name: "Infantry", mark: "disc", glyph: "M21.6 2.4L21 6.9L10.9 17L7 13.1L17.1 3ZM5.6 12.1L11.9 18.4L10.3 20L8.4 18.9L5.6 21.7L2.3 18.4L5.1 15.6L4 13.7Z" },
    spear: { name: "Spears", mark: "disc", glyph: "M22.2 1.8L20.7 9.3L17.6 8.6L4.4 21.8L2.2 19.6L15.4 6.4L14.7 3.3Z" },
    shock: { name: "Shock infantry", mark: "disc", glyph: "M2.6 19.4L12.6 9.4L9.8 6.6C11.2 3.2 14.8 1.4 18.4 1.8C16.6 3.6 16.8 5.4 17.7 6.3C18.6 7.2 20.4 7.4 22.2 5.6C22.6 9.2 20.8 12.8 17.4 14.2L14.6 11.4L4.6 21.4Z" },
    bow: { name: "Archers", mark: "diamond", glyph: "M4.6 1.8C14.6 3 21 9.4 22.2 19.4L19.4 19.8C18.2 11.4 12.6 5.8 4.2 4.6ZM3.6 3.5L4.7 2.4L21.6 19.3L20.5 20.4ZM1.8 20.3L3.7 22.2L13.4 12.5L11.5 10.6ZM21.8 2.2L20 8.6L15.4 4Z" },
    horse: { name: "Cavalry", mark: "arrow", glyph: "M6.6 21.8H19.6C20.2 14.4 20 8.8 15.9 5.8L15.6 1.8L12.6 4.4C9.4 4.8 7.6 6.6 6.6 9.2L2.7 13.3C2.1 14.7 3.2 16.7 5 16.5L8.2 14.6L11 14.2C10.7 17 7.2 18.2 6.6 21.8Z" },
    siege: { name: "Siege engines", mark: "square", glyph: "M2.6 13H21.4V16H2.6ZM3.4 19.2a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM14.6 19.2a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM4.6 11.6L16 4.4C15.8 2.4 17.6 1 19.4 1.4C21.4 1.8 22.4 4 21.4 5.8C20.6 7.2 18.8 7.6 17.4 6.8L9.4 12Z" },
    support: { name: "Support", mark: "disc", glyph: "M9.3 2.2H14.7V9.3H21.8V14.7H14.7V21.8H9.3V14.7H2.2V9.3H9.3Z" },
    worker: { name: "Villagers", mark: "dot", glyph: "M2.4 19.6L11.2 10.8L14 13.6L5.2 22.4ZM8.6 7.2L14.2 1.6C17.4 2.2 20.4 4.8 22.4 8.8L19.5 9L19.6 11L17.2 13.4Z" },
  };
  var gwPlaces = {
    hall: "M3 19.4H21V22H3ZM3 17.4L1.8 6.4L7.3 11L12 3L16.7 11L22.2 6.4L21 17.4Z",
    keep: "M1.8 7.6H4.6V10H6.8V7.6H9V2.6H10.9V4.8H13.1V2.6H15V7.6H17.2V10H19.4V7.6H22.2V21.8H14.6V17.4C14.6 13.8 9.4 13.8 9.4 17.4V21.8H1.8Z",
    tower: "M5 2.2H8.2V4.8H10.4V2.2H13.6V4.8H15.8V2.2H19V8.4L17 10.4V21.8H7V10.4L5 8.4Z",
    town: "M12 2.2L22.4 11.2H19.2V21.8H14.3V15.2H9.7V21.8H4.8V11.2H1.6Z",
    camp: "M12 3L22 20.6H14.2L12 14.4L9.8 20.6H2Z",
    wagon: "M2.4 6.4H17.4V8.2H22V14.6H2.4ZM4 18.4a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0ZM14 18.4a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0Z",
    work: "M12 1.2L15 8.2L22.6 8.9L16.8 13.9L18.6 21.4L12 17.4L5.4 21.4L7.2 13.9L1.4 8.9L9 8.2Z",
  };
  var gwRoleOf = Object.create(null);
  function gwRole(kind) {
    return gwRoleOf[kind] ??= (() => {
      const d = te[kind];
      if (!d) return "foot";
      if (d.role === "Worker" || kind === "guildCart") return "worker";
      if (d.role === "Siege") return "siege";
      if (d.role === "Support") return "support";
      if (d.mounted || d.role === "Cavalry") return "horse";
      if (d.range > 2) return "bow";
      if (d.counter === "Cavalry" || d.range > 0.9) return "spear";
      return d.role === "Shock" ? "shock" : "foot";
    })();
  }
  function gwGlyph(name, size = 18) {
    return `<svg class="gwGlyph" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${gwRoles[name]?.glyph || gwPlaces[name] || gwPlaces.work}"/></svg>`;
  }

  // ----- Fair knowledge. Every alliance, the player's included, sees and remembers by the same rules. -----
  // gwMask: what an alliance sees now. gwSees: test one thing. gwIntel: what it remembers, saved with the match.
  function gwMask(g, a) {
    if (a === 0 && !g.spectating) return g.visible;
    const masks = g.gwMasks ??= [], old = masks[a];
    if (old && g.ticks - old.tick < 10 && old.tick <= g.ticks) return old.mask;
    const mask = old?.mask || new Uint8Array(g.grid.length), paint = (p, r) => {
      for (let z = Math.max(0, Math.floor(p.z - r)), end = Math.min(g.height - 1, Math.floor(p.z + r)); z <= end; z++) {
        const d = Math.sqrt(Math.max(0, r * r - (z + 0.5 - p.z) ** 2));
        mask.fill(1, z * roadW + Math.max(0, Math.round(p.x - d)), z * roadW + Math.min(roadW, Math.round(p.x + d)));
      }
    };
    mask.fill(0), masks[a] = { mask, tick: g.ticks };
    for (const t of g.teams) if (t.alliance === a && !t.out) {
      for (const u of g.folk[t.id]) u.hp > 0 && paint(u, Math.max(te[u.kind].vision || 7.8, g.stats(u).range + 1.5) + lcSight(t, u));
      for (const b of g.towns[t.id]) b.hp > 0 && paint(b, !b.done ? 4 : b.kind === "lookout" ? lcWatch(t) : Me[b.kind].vision || (b.kind === "hall" ? 19 : Me[b.kind].range ? 13 : 8));
    }
    return mask;
  }
  function gwSees(g, a, e) {
    if (e.type === "site" || g.teams[e.team]?.alliance === a) return true;
    const mask = gwMask(g, a);
    if (e.type !== "building") return !sbHost(g, e) && !!mask[Le(e.x, e.z)];
    const h = Math.max(0, (e.size - 1) / 2);
    for (const x of [e.x, e.x - h, e.x + h]) for (const z of [e.z, e.z - h, e.z + h]) if (gi(x, z, g.height) && mask[Le(x, z)]) return true;
    return false;
  }
  // intel = { b: {buildingId: {kind, team, x, z, size, at}}, h: [{x, z, team, role, n, value, at}] hosts, t: {teamId: {age, at}} }
  // Start positions of rival capitals are common knowledge on both sides. Everything else must be seen.
  var gwForget = 120;
  function gwIntel(g, a) {
    const all = g.war.intel ??= [];
    return all[a] ??= { b: {}, h: [], t: {} };
  }
  function gwLook(g, a) {
    const intel = gwIntel(g, a), mask = gwMask(g, a), hosts = new Map();
    for (const b of g.buildings) if (b.hp > 0 && b.team >= 0 && g.teams[b.team].alliance !== a && gwSees(g, a, b))
      intel.b[b.id] = { kind: b.kind, team: b.team, x: b.x, z: b.z, size: b.size, at: Math.round(g.time) }, intel.t[b.team] = { age: g.teams[b.team].age, at: Math.round(g.time) };
    for (const id in intel.b) {
      const r = intel.b[id], b = g.objects.get(Number(id));
      // A remembered building is struck off only when someone looks at the empty ground, or it changed sides in view.
      (!b || b.hp <= 0 || g.teams[b.team]?.alliance === a) && (mask[Le(r.x, r.z)] || b && g.teams[b.team]?.alliance === a || g.teams[r.team]?.out) && delete intel.b[id];
    }
    intel.h = intel.h.filter((h) => g.time - h.at < gwForget && !mask[Le(h.x, h.z)] && !g.teams[h.team]?.out);
    for (const u of g.units) {
      if (u.hp <= 0 || u.team < 0 || g.teams[u.team].alliance === a || gwRole(u.kind) === "worker" || !gwSees(g, a, u)) continue;
      const key = u.team + "/" + (u.x >> 4) + "/" + (u.z >> 4), h = hosts.get(key) || { x: 0, z: 0, team: u.team, n: 0, value: 0, roles: {} }, c = te[u.kind].cost;
      h.x += u.x, h.z += u.z, h.n++, h.value += (c.food + c.wood + c.gold + c.stone) * u.hp / u.max * (1 + 0.15 * (u.vrk || 0));
      const role = gwRole(u.kind);
      h.roles[role] = (h.roles[role] || 0) + 1, hosts.set(key, h);
    }
    for (const h of hosts.values()) {
      const role = Object.keys(h.roles).sort((x, y) => h.roles[y] - h.roles[x])[0];
      // The same company seen again a few steps further on replaces its old report.
      intel.h = intel.h.filter((o) => o.team !== h.team || (o.x - h.x / h.n) ** 2 + (o.z - h.z / h.n) ** 2 > 24 ** 2 || o.at === Math.round(g.time));
      intel.h.push({ x: Math.round(h.x / h.n * 10) / 10, z: Math.round(h.z / h.n * 10) / 10, team: h.team, role, n: h.n, value: Math.round(h.value), at: Math.round(g.time) });
    }
    intel.h.length > 60 && intel.h.splice(0, intel.h.length - 60);
  }

  // ----- Land held. Influence on 8x8 tile cells, refreshed once a second. gwFront(g) is the truth for rules. -----
  // gwFront(g, a) is what alliance a believes: its own strength in full, rivals only from intel. Screens must use the second.
  var gwWeight = (kind, site) => kind === "hall" ? [10, 44] : site ? [7, 36] : kind === "keep" ? [6, 24] : kind === "tower" ? [3, 24] : null;
  function gwFront(g, a = -1) {
    const slots = g.gwFronts ??= {}, w = roadW / 8, h = g.height / 8, n = g.options.alliances;
    let f = slots[a];
    if (f && f.w === w && g.ticks - f.tick < 10 && f.tick <= g.ticks) return f;
    f = slots[a] = f?.w === w ? f : { w, h, size: 8, power: Array.from({ length: n }, () => new Float32Array(w * h)), own: new Int8Array(w * h) };
    f.tick = g.ticks;
    for (const p of f.power) p.fill(0);
    const put = (side, x, z, v, r) => {
      const p = f.power[side], i0 = Math.max(0, Math.floor((x - r) / 8)), i1 = Math.min(w - 1, Math.floor((x + r) / 8)), j1 = Math.min(h - 1, Math.floor((z + r) / 8));
      for (let j = Math.max(0, Math.floor((z - r) / 8)); j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const d = Math.hypot(i * 8 + 4 - x, j * 8 + 4 - z);
        d < r && (p[i + j * w] += v * (1 - d / r));
      }
    };
    for (const b of g.buildings) if (b.hp > 0 && b.done && b.team >= 0) {
      const side = g.teams[b.team].alliance, v = gwWeight(b.kind, b.site);
      v && (a < 0 || side === a) && put(side, b.x, b.z, ...v);
    }
    for (const u of g.units) if (u.hp > 0 && u.team >= 0 && gwRole(u.kind) !== "worker") {
      const side = g.teams[u.team].alliance;
      (a < 0 || side === a) && put(side, u.x, u.z, 0.5, 14);
    }
    if (a >= 0) {
      const intel = gwIntel(g, a);
      for (const t of g.teams) if (!t.out && t.alliance !== a) put(t.alliance, t.home.x, t.home.z, 10, 44);
      for (const id in intel.b) {
        const r = intel.b[id], v = gwWeight(r.kind, false);
        v && r.kind !== "hall" && !g.teams[r.team].out && put(g.teams[r.team].alliance, r.x, r.z, ...v);
      }
      for (const s of g.sites) s.owner >= 0 && g.teams[s.owner].alliance !== a && put(g.teams[s.owner].alliance, s.x, s.z, 7, 36);
      for (const r of intel.h) put(g.teams[r.team].alliance, r.x, r.z, 0.5 * r.n * Math.max(0, 1 - (g.time - r.at) / gwForget), 14);
    }
    for (let i = 0; i < f.own.length; i++) {
      let best = -1, top = 0.8;
      for (let s = 0; s < n; s++) f.power[s][i] > top && (top = f.power[s][i], best = s);
      f.own[i] = best;
    }
    return f;
  }
  function gwHeld(g, x, z) {
    const f = gwFront(g);
    return f.own[Math.min(f.w - 1, Math.max(0, x >> 3)) + Math.min(f.h - 1, Math.max(0, z >> 3)) * f.w];
  }

  gwOn("intel", {
    init(g, saved) {
      const n = g.options.alliances, ok = Array.isArray(saved) && saved.length <= n;
      g.war.intel = ok ? Array.from({ length: n }, (_, i) => ({ b: { ...saved[i]?.b }, h: Array.isArray(saved[i]?.h) ? saved[i].h.filter((h) => h && Number.isFinite(h.x + h.z + h.at + h.n) && g.teams[h.team]) : [], t: { ...saved[i]?.t } })) : [];
      for (const s of g.war.intel) for (const id in s.b) (!Object.hasOwn(Me, s.b[id]?.kind) || !g.teams[s.b[id].team] || !Number.isFinite(s.b[id].x + s.b[id].z)) && delete s.b[id];
    },
    // Alliances look around in turn, so the cost never lands on one tick.
    tick(g) {
      const a = g.ticks % 10;
      a < g.options.alliances && !g.trial && gwLook(g, a);
    },
  });

  gwOn("word", {
    news(app, e) {
      if (e.name !== "word") return;
      app.hud.notice(e.text, e.icon, e.alert);
      return true;
    },
  });
