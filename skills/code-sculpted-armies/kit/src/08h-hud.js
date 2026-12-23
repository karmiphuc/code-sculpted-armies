  // ===== Command HUD: selection cards, war feed, tooltips, interface size, realm reports =====
  // Methods of the HUD class are wrapped here, so 08-ui.js only carries two one-line calls: huSelection() and huRealm().
  var huOrder = ["foot", "spear", "shock", "bow", "horse", "siege", "support", "worker"];
  var huShort = { foot: "Infantry", spear: "Spears", shock: "Shock", bow: "Archers", horse: "Cavalry", siege: "Siege", support: "Support", worker: "Villagers" };
  // Same outlines as the marks under the soldiers, in a 40x40 box.
  var huShapes = {
    disc: "M20 1.8a18.2 18.2 0 1 0 0 36.4a18.2 18.2 0 1 0 0 -36.4Z",
    diamond: "M17.6 1.6Q20 -0.4 22.4 1.6L38.4 17.6Q40.4 20 38.4 22.4L22.4 38.4Q20 40.4 17.6 38.4L1.6 22.4Q-0.4 20 1.6 17.6Z",
    arrow: "M18.2 1.4Q20 0 21.8 1.4L37 13.8Q38.6 15.2 38.2 17.2L34.2 36Q33.8 38 31.6 38H8.4Q6.2 38 5.8 36L1.8 17.2Q1.4 15.2 3 13.8Z",
    square: "M6.4 2.4H33.6Q37.6 2.4 37.6 6.4V33.6Q37.6 37.6 33.6 37.6H6.4Q2.4 37.6 2.4 33.6V6.4Q2.4 2.4 6.4 2.4Z",
    dot: "M20 5a15 15 0 1 0 0 30a15 15 0 1 0 0 -30Z",
  };
  var huChips = {};
  // One bold symbol on a chip shaped like the role's mark on the ground, in the army colour.
  function huChip(role, team = 0, size = 30, cls = "") {
    return huChips[role + team + "/" + size + cls] ??= (() => {
      const r = gwRoles[role] || gwRoles.foot, k = r.mark === "dot" ? 0.72 : r.mark === "diamond" ? 0.84 : 0.92, o = 20 - 12 * k, down = r.mark === "arrow" ? 1.6 : 0;
      return `<svg class="huChip ${cls}" viewBox="-1 -1 42 42" width="${size}" height="${size}" style="--team:${Ui[team] || "#8b9a9d"}" aria-hidden="true"><path class="huPlate" d="${huShapes[r.mark]}"/><g transform="translate(${o} ${o + down}) scale(${k})"><path d="${r.glyph}"/></g></svg>`;
    })();
  }
  var huAgo = (s) => s < 12 ? "now" : s < 90 ? Math.round(s / 5) * 5 + "s ago" : Math.round(s / 60) + " min ago";
  var huPlural = (name) => /(militia|cavalry|infantry|samurai|support)$/i.test(name) ? name : /^Man-/.test(name) ? "Men" + name.slice(3) : /man$/.test(name) ? name.slice(0, -2) + "en" : /[^aeiou]y$/.test(name) ? name.slice(0, -1) + "ies" : /s$/.test(name) ? name : name + "s";
  var huNamed = (n, name) => n + " " + (n === 1 ? name : huPlural(name));
  var huMany = (n, one, more = one + "s") => n + " " + (n === 1 ? one : more);

  // ----- What a soldier is doing, in one symbol and one word. The most urgent state wins. -----
  var huStates = {
    rout: { icon: "Flag", word: "routing" }, fight: { icon: "Swords", word: "fighting" }, hungry: { icon: "Wheat", word: "hungry" },
    move: { icon: "MoveRight", word: "moving" }, guard: { icon: "Castle", word: "on guard" },
  };
  function huState(g, u) {
    if (u.rout > g.time) return "rout";
    if (g.time - (u.lastSwing ?? -99) < 3 || g.time - (u.hit ?? -99) < 2.4) return "fight";
    if (u.hungry > 45) return "hungry";
    if (u.post) return "guard";
    return (u.x - u.px) ** 2 + (u.z - u.pz) ** 2 > 2e-5 ? "move" : "";
  }
  function huTally(g, units) {
    const n = {};
    for (const u of units) { const s = huState(g, u); s && (n[s] = (n[s] || 0) + 1); }
    return Object.keys(huStates).filter((s) => n[s]).map((s) => [s, n[s]]);
  }
  var huMark = (state, n = "", word = false) => `<span class="huState ${state}">${De(huStates[state].icon, 13)}${n}${word ? " " + huStates[state].word : ""}</span>`;
  var huStars = (r) => r ? `<span class="huStars">${"★".repeat(r)}</span>` : "";
  var huLife = (units) => { let a = 0, b = 0; for (const u of units) a += u.hp, b += u.max; return b ? a / b : 0; };
  var huLine = (f) => Br(f, f < 0.34 ? "low" : f < 0.67 ? "half" : "");

  // ----- Strong and weak against: the game's own words, with the symbols of the roles they mean. -----
  var huFoes = [[/cavalry|riders|mounted/i, "horse"], [/ranged|archer|missile|bow|skirmish|javelin/i, "bow"], [/swordsm|infantry|foot|champion|melee troops/i, "foot"], [/spear|pike|polearm/i, "spear"], [/shock|mauler/i, "shock"], [/\bsiege\b|engine/i, "siege"], [/building|fortif/i, "tower"]];
  function huAgainst(text, good) {
    const marks = huFoes.filter(([re]) => re.test(text)).slice(0, 2).map(([, r]) => gwGlyph(r, 15)).join("") || De(/armour/i.test(text) ? "Shield" : "Users", 15);
    return `<span class="huVs ${good ? "good" : "bad"}"><small>${good ? "Strong against" : "Weak against"}</small><b>${marks}<span>${text}</span></b></span>`;
  }
  function huMatch(kind) {
    const d = te[kind];
    if (!d || d.role === "Worker") return "";
    const strong = _b(d), weak = Qa(d), about = strong ? "" : xu(d).split(" · ").pop();
    return `<div class="huMatch">${strong ? huAgainst(strong, true) : about ? `<span class="huVs good"><small>${d.damage ? "Fights with" : "Duty"}</small><b><span>${about}</span></b></span>` : ""}${weak ? huAgainst(weak, false) : ""}</div>`;
  }

  // ----- Room for the selection block, measured only when a panel changes size. -----
  var huRoom = { wide: 900, shift: 0, low: false, rows: 4 };
  function huMeasure() {
    const hud = Bt("hud"), z = huZoom(), box = (id) => { const r = Bt(id)?.getBoundingClientRect(); return r?.width ? r : null; };
    const w = hud.clientWidth, map = box("mapbox"), cmd = box("commands"), drawer = box("drawer"), steward = box("steward");
    const left = (map ? map.right / z : 160) + 10, right = drawer ? drawer.left / z - 10 : (cmd ? cmd.left / z : w - 200) - 10;
    huRoom.wide = drawer ? Math.max(300, right - left) : 2 * Math.min(w / 2 - left, right - w / 2), huRoom.shift = drawer ? (left + right) / 2 - w / 2 : 0, huRoom.low = innerHeight / z < 780;
    // The first hints of the front page (#frHint) stand under the Steward; the feed goes below them.
    const hint = huRoom.hint?.isConnected && !drawer ? huRoom.hint.getBoundingClientRect() : null;
    const s = hud.style, top = hint ? hint.bottom / z + 10 : steward ? steward.bottom / z + 10 : drawer ? drawer.top / z + (w < 1700 ? 80 : 0) : 0;
    s.setProperty("--huTop", top ? Math.round(top) + "px" : "calc(var(--head) + var(--gap) + 13px)");
    // The feed never reaches the command panel, nor the roster where the screen is narrow. Rows that do not fit are left out whole.
    const tall = Math.max(58, (cmd ? cmd.top / z : innerHeight / z - 150) - (w < 1500 || drawer ? 66 : 10) - (top || 90));
    huRoom.rows = Ie(Math.floor((tall + 6) / 58), 1, huRoom.low ? 3 : 4), s.setProperty("--huTall", Math.round(tall) + "px");
    s.setProperty("--mine", Ui[0]), s.setProperty("--huSide", drawer && !steward ? Math.round(w - drawer.left / z + 10) + "px" : "var(--gap)");
  }

  // ----- Roster of a company: every role a card, every troop type a line. It folds up when there is no room. -----
  function huStrip(hud, company, chosen, extra) {
    const g = hud.g, team = company[0].team, picked = new Set(chosen.map((u) => u.id)), roles = new Map();
    for (const u of company) {
      const r = gwRole(u.kind);
      roles.has(r) || roles.set(r, { role: r, units: [], kinds: new Map(), on: 0 });
      const q = roles.get(r);
      q.units.push(u), picked.has(u.id) && q.on++, q.kinds.has(u.kind) ? q.kinds.get(u.kind).push(u) : q.kinds.set(u.kind, [u]);
    }
    const list = [...roles.values()].sort((a, b) => huOrder.indexOf(a.role) - huOrder.indexOf(b.role)), faction = g.teams[team].faction;
    for (const q of list) {
      q.rows = [...q.kinds].map(([kind, units]) => ({ kind, units, name: troopLabel(faction, kind) })).sort((a, b) => b.units.length - a.units.length || (a.name < b.name ? -1 : 1));
      q.need = 50;
      for (let i = 0; i < q.rows.length; i += 2) q.need += Math.max(...q.rows.slice(i, i + 2).map((r) => 51 + 6.7 * r.name.length + (r.units.some((u) => u.vrk) ? 17 : 0)));
    }
    const room = huRoom.wide - (extra ? 190 : 0), lone = list.filter((q) => q.on), solo = company.length > chosen.length && lone.length === 1 && list.length > 1;
    const open = list.reduce((n, q) => n + q.need + 6, 0) <= room ? list : solo && lone[0].need + (list.length - 1) * 66 <= room ? lone : [];
    const wide = Math.min(152, room / list.length - 6), slim = !open.length && wide < 109, tight = wide < 132;
    const cards = list.map((q) => {
      const r = gwRoles[q.role], on = q.on > 0, n = q.units.length, tip = `${r.name} · ${n}|${q.rows.map((k) => huNamed(k.units.length, k.name)).join(", ")}. Click to command only them. Shift-click adds or removes a role.`;
      const chip = (size) => huChip(q.role, team, size);
      if (!open.includes(q)) {
        const tally = huTally(g, q.units).filter(([s]) => s !== "move" && s !== "guard").slice(0, 2), head = `<button class="huCard${slim || open.length ? " slim" : tight ? " tight" : ""}" data-act="huRole:${q.role}" data-tip="${tip}" aria-pressed="${on}">`, life = huLine(huLife(q.units));
        if (slim || open.length) return head + chip(27) + `<b>${n}</b>${life}</button>`;
        const names = q.rows.map((k) => k.name).join(", "), calm = names.length * 6.2 < wide - 54 ? names : q.rows.length + " types";
        return head + chip(tight ? 25 : 32) + `<span class="huInfo"><span class="huTop"><em>${huShort[q.role]}</em><b>${n}</b></span>${life}<span class="huSub">${tally.length ? tally.map(([s, k]) => huMark(s, k, tally.length === 1 && !tight)).join("") : calm}</span></span></button>`;
      }
      const lines = q.rows.map((k) => {
        const tally = huTally(g, k.units), state = tally[0], best = Math.max(0, ...k.units.map((u) => u.vrk || 0)), part = k.units.filter((u) => picked.has(u.id)).length;
        const more = [Math.round(huLife(k.units) * 100) + "% health", best && huMany(k.units.filter((u) => u.vrk).length, "veteran"), ...tally.map(([s, c]) => c + " " + huStates[s].word)].filter(Boolean).join(", ");
        return `<button class="huKind" data-act="subgroup:${k.kind}" data-tip="${huNamed(k.units.length, k.name)}|${more}. Click to command only them." aria-pressed="${part > 0}"><span class="huName">${k.name}</span>${huStars(best)}${state ? huMark(state[0]) : ""}<b>${k.units.length}</b>${huLine(huLife(k.units))}</button>`;
      });
      return `<div class="huGroup${on ? "" : " off"}"><button class="huRole" data-act="huRole:${q.role}" data-tip="${tip}" aria-pressed="${on}">${chip(32)}</button><div class="huKinds">${lines.join("")}</div></div>`;
    });
    return `<div class="ranks huStrip" style="--w:${Math.round(huRoom.wide)}px;--dx:${Math.round(huRoom.shift)}px;--card:${Math.floor(wide)}px">${cards.join("")}${extra}</div>`;
  }
  // Trebuchets must be set up before they fire.
  function huBattery(units) {
    const e = units.filter((u) => u.kind === "trebuchet" && !u.post);
    if (!e.length) return "";
    const up = e.filter((u) => u.setup === 1).length, busy = e.find((u) => u.setting), say = busy ? Qf(busy) : e.length === 1 ? Qf(e[0]) : up + " of " + e.length + " ready";
    return `<div class="huBattery"><span>${say}</span><div>${$e("battery:open", De("Crosshair", 15) + "Deploy", "Deploy · " + rc + "s|Hold here and fire at buildings. Citadels take priority. Movement orders pack up first.", up === e.length ? "chosen" : "")}${$e("battery:pack", "Pack", "Pack · " + oc + "s|Stop firing and prepare to travel.", e.every((u) => u.battery === -1) ? "chosen" : "")}</div></div>`;
  }
  var huDots = { block: [4, 4, 4], line: [6, 6], wedge: [1, 3, 5], loose: [3, 2, 3], column: [2, 2, 2, 2], turtle: [3, 2, 3] };
  // Shapes and tactics share one small square beside the summary.
  function huOrders(app, units) {
    const posted = units.some((u) => u.post), plansOnly = units.length === 1 || posted, plans = app.tactics || plansOnly, now = app.mode || ac(units);
    const tabs = plansOnly ? `<span class="huTab" aria-pressed="true">Tactics</span>` :
      `<button class="huTab" data-act="${plans ? "tactics" : "shape"}" aria-pressed="${!plans}" data-tip="${plans ? "Formation · L|Back to the formation shapes." : ts[app.shape].name + " formation · Z|Z cycles the shapes. Right-drag sets the facing, the wheel sets the width."}">${plans ? "Shape" : ts[app.shape].name}<kbd>${plans ? "L" : "Z"}</kbd></button><button class="huTab" data-act="${plans ? "huStay" : "tactics"}" aria-pressed="${plans}" data-tip="Tactical orders · L|Flank with riders, focus the archers or direct the siege engines.">Tactics${plans ? "" : "<kbd>L</kbd>"}</button>`;
    const body = plans ? Tt(Object.keys(As), (k) => {
      const p = As[k], n = units.filter((u) => Ya(u, k)).length;
      return posted && !n ? "" : `<button data-act="order:${k}" class="huPlan ${n ? "" : "unready"}" data-tip="${p.name} · ${n} ready|${p.hint}" aria-pressed="${now === k}">${De(p.icon, 16)}<span>${p.name}</span><b>${n}</b></button>`;
    }) + (plansOnly ? "" : `<button data-act="shape:turtle" class="huPlan" data-tip="Turtle|${ts.turtle.tip}" aria-pressed="${app.shape === "turtle"}">${De("ShieldHalf", 16)}<span>Turtle</span></button>`) :
      Tt(qa, (k) => {
        const p = ts[k], A = huDots[k];
        const dots = A.map((n, w) => { const y = k === "loose" ? 10 : k === "line" ? 4.4 : 5.5, h = k === "loose" ? 7 : k === "column" ? 4.7 : 5.5; return Array.from({ length: n }, (_, v) => `<circle cx="${13 + (v - (n - 1) / 2) * y}" cy="${9 + (w - (A.length - 1) / 2) * h}" r="1.9"/>`).join(""); }).join("");
        return `<button class="huShape" data-act="shape:${k}" data-tip="${p.name} formation · Z to cycle|${p.tip} Right-drag to set facing." aria-pressed="${k === app.shape}" aria-label="${p.name} formation"><svg width="28" height="20" viewBox="0 0 26 18" fill="currentColor">${k === "turtle" ? '<g fill="none" stroke="currentColor" stroke-width="2.2"><ellipse cx="13" cy="9" rx="10" ry="7" stroke-dasharray="3 1.4"/><path d="M10,9h2m2,0h2"/></g>' : dots}</svg></button>`;
      });
    return `<div class="huOrders ${plans ? "plans" : "shapes"}" role="group" aria-label="${plans ? "Tactical orders" : "Formation"}"><div class="huTabs">${tabs}</div><div class="huGrid">${body}</div></div>`;
  }
  // Crews and training queues: chips instead of thumbnails nobody can make out.
  function huSlots(g, lead, html) {
    return html.replace(/<button data-act="(pick|cancelTrain):(\d+)"([^>]*)><img[^>]*>/g, (all, act, id, rest) => {
      const u = act === "pick" ? g.get(Number(id)) : lead.queue?.[id];
      return u && te[u.kind] ? `<button data-act="${act}:${id}"${rest}>${huChip(gwRole(u.kind), lead.team, 28)}${act === "pick" ? huLine(u.hp / u.max) : ""}` : all;
    });
  }
  // The whole selection block. p holds the parts selection() has already worked out.
  function huSelection(hud, p) {
    const g = hud.g, app = hud.app, units = p.list, lead = p.lead, S = p.slots && lead ? huSlots(g, lead, p.slots) : p.slots;
    const actions = `<div class="divider"></div><div class="actions">${p.acts}</div>`, focus = (html, tip, cls) => $e("focus", html, tip, cls);
    const soldiers = lead?.type === "unit" && lead.team === 0 && units.every((u) => u.team === 0 && u.type === "unit");
    const company = soldiers && app.company ? app.companyUnits : units, kinds = new Set(company.map((u) => u.kind)), battery = soldiers ? huBattery(units) : "";
    const strip = soldiers && kinds.size > 1 ? huStrip(hud, company, units, battery) : battery ? `<div class="ranks huStrip" style="--w:${Math.round(huRoom.wide)}px;--dx:${Math.round(huRoom.shift)}px">${battery}</div>` : p.fort ? X6(hud, lead, S) : S && !p.many ? '<div class="lineup">' + S + "</div>" : "";
    if (!p.many) {
      const unit = lead?.type === "unit" && te[lead.kind], state = unit && huState(g, lead), role = unit && gwRole(lead.kind);
      const face = unit ? focus(`<span class="huFace">${p.art}</span>` + huChip(role, lead.team, 26, "badge"), "unit|" + lead.kind, "portrait huUnit") : p.face;
      return `${strip}${face}<div class="description"><h2>${p.title}</h2>${p.vitals}<div class="status">${state && state !== "guard" ? huMark(state, "", true).replace(huStates[state].word, (w) => w[0].toUpperCase() + w.slice(1)) + " · " : ""}${p.status.replace(/ (\/|XP)/g, "\u00a0$1").replace(/\/ /g, "/\u00a0").split(" · ").filter((t) => t.toLowerCase() !== huStates[state]?.word).join(" · ")}</div></div>${unit ? huMatch(lead.kind) : ""}${p.strips ? huOrders(app, units) : ""}${actions}`;
    }
    const mixed = new Set(units.map((u) => u.kind)).size > 1, roles = {};
    for (const u of units) { const r = gwRole(u.kind); roles[r] = (roles[r] || 0) + 1; }
    const order = huOrder.filter((r) => roles[r]), tally = soldiers ? huTally(g, units).filter(([s]) => s !== "guard" && s !== "move").slice(0, 2) : [];
    // Villagers: what they are busy with says more than anything else.
    const work = {};
    p.workers && units.forEach((u) => { u.kind === "villager" && (u.order === "gather" && u.resource ? work[u.resource] = (work[u.resource] || 0) + 1 : u.order === "idle" && (work.idle = (work.idle || 0) + 1)); });
    const jobs = p.workers ? Object.keys(work).map((k) => k === "idle" ? `<span>${work[k]} idle</span>` : `<span>${Ir(k, 16)}${work[k]}</span>`).join("") : "";
    const bar = order.length > 1 ? `<span class="huMix">${order.map((r, i) => `<i class="${i % 2 ? "alt" : ""}" style="flex-grow:${roles[r]}">${roles[r] / units.length > 0.11 ? gwGlyph(r, 11) : ""}</i>`).join("")}</span>` : "";
    // "5 direct orders" in plain words.
    const free = /^(\d+) direct orders$/.exec(p.status)?.[1], said = free == null || g.trial ? p.status : free === "0" ? "Led by the Steward" : Number(free) === units.length ? "Under your orders" : free + " under your orders";
    const status = tally.length ? tally.map(([s, n]) => huMark(s, n, true)).join("") : jobs || said;
    const chip = order.length === 1 ? huChip(order[0], lead.team, 46) : "", name = mixed ? order.length === 1 ? units.length + " " + gwRoles[order[0]].name : p.title : huNamed(units.length, p.title.replace(/ × \d+$/, ""));
    return `${strip}${focus(`${chip}<span class="huSum"><h2>${name}</h2>${bar}${p.vitals}<span class="status">${status}</span></span>`, "Go to these troops|Centre the view on them.", "huCompany")}${!mixed && soldiers ? huMatch(lead.kind) : ""}${p.strips ? huOrders(app, units) : ""}${actions}`;
  }

  // ----- Council: what is known about a rival, never more. -----
  function huWorth(units) {
    let n = 0;
    for (const u of units) { const c = te[u.kind].cost; n += (c.food + c.wood + c.gold + c.stone) * u.hp / u.max * (1 + 0.15 * (u.vrk || 0)); }
    return n;
  }
  function huReport(g, id) {
    const intel = gwIntel(g, 0), seen = intel.t[id], hosts = intel.h.filter((h) => h.team === id), roles = {};
    let n = 0, value = 0, at = -1;
    for (const h of hosts) n += h.n, value += h.value, at = Math.max(at, h.at), roles[h.role] = (roles[h.role] || 0) + h.n;
    const works = {};
    for (const k in intel.b) { const b = intel.b[k]; b.team === id && ["keep", "tower", "barracks", "range", "stable", "workshop"].includes(b.kind) && (works[b.kind] = (works[b.kind] || 0) + 1); }
    return { age: seen?.age, seenAt: seen?.at, n, value, at, roles: Object.keys(roles).sort((a, b) => roles[b] - roles[a]), works, towns: g.sites.filter((s) => s.owner === id) };
  }
  function huRealm(hud, t, marked, flag) {
    const g = hud.g, r = huReport(g, t.id), own = huWorth(g.armies[0]), k = r.value / Math.max(1, own);
    const force = k < 0.4 ? "Much weaker than your army" : k < 0.8 ? "Weaker than your army" : k < 1.25 ? "About as strong as your army" : k < 2.2 ? "Stronger than your army" : "Far stronger than your army";
    const works = Object.keys(r.works).map((b) => (r.works[b] > 1 ? r.works[b] + " " : "") + (r.works[b] > 1 ? (b === "barracks" ? "barracks" : Me[b].name.toLowerCase() + "s") : Me[b].name.toLowerCase())).join(", ");
    const row = (mark, text, note) => `<span class="huFact">${mark}<span>${text}${note ? ` <small>· ${note}</small>` : ""}</span></span>`;
    return `<div class="commander huRival ${marked ? "marked" : ""}" style="--team:${Ui[t.id]}">
      ${$e("locate:" + t.id, `<span class="realmNo" style="--team:${Ui[t.id]}">${t.id + 1}</span><span class="flex"><b>${Ht[t.faction].short} <em>Rival</em></b>${typeof rvLord === "function" ? `<small class="huLord">${rvLord(t).name}, ${rvLord(t).title}</small>` : ""}
      ${row(De("Crown", 14), r.age ? Ti[r.age] : "Age not known", r.age ? "seen " + huAgo(g.time - r.seenAt) : "send a scout")}
      ${r.n ? row(r.roles.slice(0, 1).map((x) => gwGlyph(x, 14)).join(""), "At least " + huMany(r.n, "soldier"), "seen " + huAgo(g.time - r.at)) + (own ? `<span class="huForce"><i style="width:${Math.round(100 * k / (1 + k))}%"></i></span><small class="huSay">${force}</small>` : "") : row(De("Eye", 14), "No army seen lately")}
      ${r.towns.length ? row(gwGlyph("town", 14), r.towns.length > 2 ? "Holds " + r.towns.length + " towns" : "Holds " + r.towns.map((s) => s.name).join(" and ")) : ""}
      ${works ? row(gwGlyph("tower", 14), "Known: " + works) : ""}</span>`, "Go to the capital of " + Ht[t.faction].name + "|Its place is known to everyone. What stands there now is not.", "locate")}${flag}</div>`;
  }

  // ----- The war feed: what happens elsewhere, with a place to jump to. Answers to the player's own orders stay in #news. -----
  var huFeed = { rows: [], past: [], next: 1, step: -1, stepAt: 0, wars: [], mute: "", muteAt: 0, newAt: 0 };
  function huPlace(g, x, z) {
    let best = "", near = 26;
    const far = (p) => Math.hypot(p.x - x, p.z - z);
    for (const s of g.sites) { const d = far(s); d < near && (near = d, best = (d < 9 ? "at " : "near ") + s.name); }
    for (const t of g.teams) if (!t.out) { const d = far(t.home) - 4; d < near && (near = d, best = t.id === 0 ? (d < 9 ? "at our Hall" : "near our Hall") : "near the " + Ht[t.faction].short + " Hall"); }
    if (g.camps) for (const s of g.camps) { const d = far(s) + 3; d < near && (near = d, best = "near " + rdName(s)); }
    if (best || g.trial) return best || "at the ford";
    const s = rn(g.sites, { x, z });
    return s && far(s) < 60 ? "on the way to " + s.name : "in open country";
  }
  function huTell(hud, e) {
    const now = performance.now(), rows = huFeed.rows, same = rows.find((r) => r.key === e.key && !r.gone);
    e.rank ??= 1, e.life ??= e.rank > 2 ? 14e3 : e.rank ? 12e3 : 8e3;
    if (same) {
      Object.assign(same, { title: e.title, note: e.note, role: e.role, place: e.place, icon: e.icon, x: e.x, z: e.z, at: e.at, red: e.red, heed: e.heed, redAt: undefined }), same.count++, same.left = Math.max(same.left, e.life);
      const past = huFeed.past.find((q) => q.id === same.id);
      past && Object.assign(past, { title: e.title, x: e.x, z: e.z, at: e.at });
      return huPaint(same), huTone(same), same.el.classList.remove("again"), void requestAnimationFrame(() => same.el.classList.add("again"));
    }
    e.id = huFeed.next++, e.count = 1, e.left = e.life, e.x != null && e.rank > 0 && (huFeed.past.unshift(e), huFeed.past.length > 24 && huFeed.past.pop(), huFeed.step >= 0 && huFeed.step++);
    if (e.quiet) return;
    huFeed.newAt = now, huShow(e);
  }
  function huShow(e) {
    const box = Bt("huFeed"), rows = huFeed.rows, most = Math.max(1, huRoom.rows - (moV.shown ? 1 : 0));
    if (!box) return;
    e.el = document.createElement("button"), e.el.className = "huRow" + (e.reply ? " reply" + (e.warn ? " warn" : "") : "") + (e.calm && e.rank > 2 ? " great" : "") + (e.from >= 0 ? " word" : ""), e.gone = false, huTone(e);
    e.x == null ? e.el.disabled = true : e.el.dataset.act = "huGo:" + e.id;
    huPaint(e), box.prepend(e.el), rows.unshift(e);
    // The least important row leaves first, the oldest of its kind.
    for (let live = rows.filter((r) => !r.gone); live.length > most; live = rows.filter((r) => !r.gone)) {
      let out = live[live.length - 1];
      for (const r of live) r !== e && r.rank < out.rank && (out = r);
      out === e && (out = live[live.length - 1]), huLeave(out);
    }
  }
  function huTone(e) {
    e.el.classList.toggle("alarm", !!e.red), e.el.classList.toggle("heed", !!e.heed && !e.red);
  }
  function huPaint(e) {
    const badge = e.age ? `<span class="ageArt age${e.age} huAge"></span>` : e.from >= 0 ? `<span class="huCrest">${nr(e.faction)}</span>` : e.role ? huChip(e.role, 0, 30) : `<span class="huIcon">${e.place ? gwGlyph(e.place, 18) : De(e.icon, 18)}</span>`;
    e.el.innerHTML = badge + `<span class="huText"><b></b><small></small></span>${e.count > 1 ? `<span class="huTimes">×${e.count}</span>` : ""}`;
    const [b, s] = e.el.querySelector(".huText").children;
    b.textContent = e.title, s.textContent = e.note || "", s.hidden = !e.note, e.from >= 0 && e.el.style.setProperty("--team", Ui[e.from]);
  }
  function huLeave(e) {
    e.gone || (e.gone = true, e.el.classList.add("out"), setTimeout(() => { e.el.remove(), huFeed.rows = huFeed.rows.filter((r) => r !== e); }, huStill() ? 0 : 240));
  }
  function huClear() {
    for (const r of huFeed.rows) r.el.remove();
    Object.assign(huFeed, { rows: [], past: [], step: -1 }), huFeed.wars.length = 0;
  }
  function huGo(app, e) {
    app.view.focus(e), app.view.ping(e, e.red ? "#ff9b7d" : "#ffd991");
    for (const r of huFeed.rows) r.el.classList.toggle("here", r.id === e.id);
  }
  // N: the newest alert first, then back through older ones.
  function huJump(app) {
    const past = huFeed.past, now = performance.now();
    if (!past.length) return app.hud.notice("No alerts yet.", "Flag");
    huFeed.step = now - huFeed.stepAt < 9e3 ? (huFeed.step + 1) % past.length : 0, huFeed.stepAt = now;
    const e = past[huFeed.step];
    if (!huFeed.rows.includes(e) || e.gone) e.left = 6e3, huShow(e);
    huGo(app, e), app.audio.play("order");
  }
  // Attacks on the player's own people, gathered into battles: all that is struck within 30 tiles of the same fight is one battle
  // and one row, kept up to date where it stands. Red is for what is about to be lost: the Hall, a town, a marshal, a building.
  // Any other fight is a plain row, and a fight the player is looking at gets none: the balance above the feed tells of it.
  function huHurt(g, e) {
    let w = null, near = 900;
    for (const q of huFeed.wars) { const d = (q.x - e.x) ** 2 + (q.z - e.z) ** 2; d < near && g.time - q.at < 30 && (near = d, w = q); }
    w || huFeed.wars.push(w = { id: huFeed.next++, x: e.x, z: e.z, from: g.time, at: g.time, fresh: g.time, roles: {}, lost: 0, told: -99 });
    g.time - w.at > 12 && (w.roles = {}, w.lost = 0, w.from = g.time), w.at = g.time, w.x += (e.x - w.x) * 0.1, w.z += (e.z - w.z) * 0.1;
    if (e.type === "building") {
      const site = e.site != null && g.get(e.site), low = e.hp < e.max * 0.45;
      e.kind === "hall" ? w.hall = g.time : site ? (w.town = g.time, w.name = site.name) : low ? (w.falls = g.time, w.b = e.kind) : (w.b = e.kind, w.hit = g.time);
    } else {
      const role = gwRole(e.kind);
      w.roles[role] = (w.roles[role] || 0) + 1, e.hp <= 0 && w.lost++, e.star && (e.hp <= 0 ? w.star = -99 : e.hp < e.max * 0.6 && (w.star = g.time, w.who = lgOne(g, e.army)?.name || ""));
    }
    return w;
  }
  function huBattle(hud, w) {
    const g = hud.g, now = (t) => g.time - (t ?? -99) < 8, place = huPlace(g, w.x, w.z), up = (t) => t[0].toUpperCase() + t.slice(1);
    const top = Object.keys(w.roles).filter((k) => k !== "worker").sort((a, b) => w.roles[b] - w.roles[a]), work = !top.length && w.roles.worker, men = top.slice(0, 2).map((k, i) => i ? huShort[k].toLowerCase() : huShort[k]).join(top.length > 2 ? ", " : " and ") + (top.length > 2 && !w.lost ? " and more" : "");
    const red = now(w.hall) ? "Our Hall is under attack" : now(w.town) ? w.name + " is under attack" : now(w.star) ? "Marshal " + (w.who || "") + " is in danger" : now(w.falls) ? Me[w.b].name + " is about to fall" : "";
    const title = red || (work ? "Villagers under attack" : !top.length && w.b ? Me[w.b].name + " under attack" : w.army ? w.army + " in battle" : "Fighting " + place), fallen = w.lost ? w.lost + " fallen" : "";
    const note = [title.includes(place.replace(/^(at|near) /, "")) ? men : up(place), fallen].filter(Boolean).join(" · ");
    return { key: "war" + w.id, title, note, red: !!red, heed: !red && (!!work || !top.length), role: red || top.length > 1 || !top.length && !work ? "" : work ? "worker" : top[0], place: now(w.hall) ? "hall" : now(w.town) || now(w.falls) || !top.length && w.b ? "town" : "", icon: "Swords", x: w.x, z: w.z, at: g.time, rank: now(w.hall) ? 4 : red ? 3.5 : work ? 3 : 2.2, life: 9e3 };
  }
  function huOnScreen(hud, p) {
    const q = hud.view.project(p);
    return q.x > 40 && q.x < innerWidth - 40 && q.y > 90 && q.y < innerHeight - 150;
  }
  function huWatch(hud) {
    const g = hud.g;
    if (g.winner !== null || g.me.out || performance.now() < (huFeed.nextWatch || 0)) return;
    huFeed.nextWatch = performance.now() + 900;
    huFeed.wars = huFeed.wars.filter((w) => g.time >= w.at && g.time - w.at < 40);
    // What has been lost is told in red for a few seconds; after that the row is history like any other.
    for (const r of huFeed.rows) r.red && !/^war/.test(r.key) && (r.redAt ??= performance.now(), performance.now() - r.redAt > 7e3) && (r.red = false, huTone(r));
    for (const w of huFeed.wars) {
      const key = "war" + w.id, row = huFeed.rows.find((r) => r.key === key && !r.gone), live = g.time - w.at < 2.5, seen = huOnScreen(hud, w);
      if (!live) { row?.red && g.time - w.at > 5 && (row.red = false, huTone(row)); continue; }
      if (row) {
        // The row stays while the battle lasts, and steps back when the player looks at it.
        const e = huBattle(hud, w), left = seen ? Math.min(row.left, 2500) : Math.max(row.left, 7e3);
        seen && (e.red = false), (e.title !== row.title || e.note !== row.note || e.red !== row.red) && (Object.assign(row, e), huPaint(row), huTone(row)), row.left = left, row.x = w.x, row.z = w.z;
      } else if (!seen && g.time - w.from > (w.b || w.hall ? 0.3 : 1.2)) {
        const e = huBattle(hud, w);
        // Not again within half a minute, unless something is about to be lost.
        const plain = huFeed.rows.filter((r) => !r.gone && !r.red && /^war/.test(r.key)).length; // two far fights are news enough
        if (g.time - w.told > 30 && (plain < 2 || e.heed) || e.red && !w.red) huTell(hud, e), w.told = g.time, w.red = e.red;
      }
    }
  }
  // What is worth a red row: a loss that cannot be taken back, or one about to happen.
  var huGrave = /^(Our |The |Your )?(Town )?Hall\b|lost to|stormed|court|Incoming|\bfell\b|is down/;
  var huNews = { alarm: [3, "Swords"], collapse: [3, "TriangleAlert"], complete: [0, "Hammer"], tech: [0, "BookOpen"], coin: [0, "Coins"], build: [0, "Hammer"], train: [0, "Users"] };

  // ----- Interface size: CSS zoom on the HUD. Breakpoints and vw/vh lengths follow the size that is left. -----
  var huSize = { set: 0, z: 1 };
  var huZoom = () => huSize.z;
  function huAuto() {
    return Ie(Math.round((1 + (Math.min(innerHeight, innerWidth * 0.5625) - 1080) / 1800) * 20) / 20, 1, 1.4);
  }
  function huSheets(z) {
    const walk = (rules) => {
      for (const r of rules) {
        if (r.media) {
          const was = r.huMedia ??= r.media.mediaText;
          /(width|height)\s*:\s*[\d.]+px/.test(was) && (r.media.mediaText = z === 1 ? was : was.replace(/([\d.]+)px/g, (_, n) => Math.round(n * z * 100) / 100 + "px"));
        }
        if (r.style && !r.huUnits) {
          r.huUnits = true;
          // No text under 12 px anywhere, whichever part of the game brings the style.
          const f = r.style.fontSize; /px$/.test(f) && parseFloat(f) > 5 && parseFloat(f) < 12 && r.style.setProperty("font-size", "12px", r.style.getPropertyPriority("font-size"));
          for (const name of [...r.style]) {
            const v = r.style.getPropertyValue(name);
            v.length < 400 && /[\d.]v[wh]\b/.test(v) && !v.includes("--huv") && r.style.setProperty(name, v.replace(/(-?[\d.]+)(vw|vh)\b/g, "calc($1 * var(--hu$2, 1$2))"), r.style.getPropertyPriority(name));
          }
        }
        r.cssRules && !(r instanceof CSSKeyframesRule) && walk(r.cssRules);
      }
    };
    for (const s of document.styleSheets) try { walk(s.cssRules); } catch { /* a sheet of the browser itself */ }
  }
  function huResize() {
    const most = Math.max(0.9, Math.floor(Math.min(innerWidth / 1024, innerHeight / 600) * 20) / 20), z = Math.min(huSize.set || huAuto(), most), root = document.documentElement.style;
    (z !== huSize.z || huSize.sheets !== document.styleSheets.length) && (huSize.sheets = document.styleSheets.length, huSheets(z));
    huSize.most = most, huSize.z = z;
    root.setProperty("--huZ", z), root.setProperty("--huvw", innerWidth / 100 / z + "px"), root.setProperty("--huvh", innerHeight / 100 / z + "px");
    huMeasure();
  }
  function huSizePick() {
    const pct = (n) => Math.round(n * 100) + "%", list = { 0: "Automatic · " + pct(Math.min(huAuto(), huSize.most || 1)) };
    for (const n of [90, 100, 110, 120, 130, 140]) list["s" + n] = n + "%" + (n / 100 > huSize.most ? " · fits " + pct(huSize.most) : "");
    return `<select id="huSize" aria-label="Interface size">${sr(list, huSize.set ? "s" + Math.round(huSize.set * 100) : "0")}</select>`;
  }
  var huSizeRow = () => `<label class="between huSizeRow">${De("Focus", 17)}<span class="flex">Interface size</span>${huSizePick()}</label>`;

  // ----- Motion: numbers and bars glide to their new value. -----
  var huQuiet = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var huStill = () => !!huQuiet?.matches;
  var huGlide = { bars: new Map(), who: "", num: {}, busy: false };
  function huBars(hud) {
    const who = hud.app.selected.length + "/" + hud.app.selected[0], last = huGlide.who === who ? huGlide.bars : new Map(), now = new Map(), seen = {};
    huGlide.who = who, huGlide.bars = now;
    if (huStill()) return;
    for (const el of document.querySelectorAll("#selection .bar > i, #commands .bar > i")) {
      const act = el.closest("[data-act]")?.dataset.act || "", n = seen[act] = (seen[act] || 0) + 1, key = act + n, f = parseFloat(el.style.width) || 0, was = last.get(key);
      now.set(key, f);
      if (was == null || was === f || f <= 0 || Math.abs(was - f) > 60) continue;
      el.style.transformOrigin = "0 50%", el.animate([{ transform: `scaleX(${was / f})` }, { transform: "none" }], { duration: 240, easing: "linear" });
    }
  }
  // Supplies count up and down instead of jumping.
  function huCount(hud, dt) {
    const g = hud.g, box = Bt("stock"), N = huGlide.num;
    if (g.trial || huStill()) return;
    // Twenty steps a second look smooth and spare the browser a repaint on every frame.
    if ((N.wait = (N.wait || 0) + dt) < 0.048) return;
    dt = N.wait, N.wait = 0;
    if (N.game !== g) Object.assign(N, { game: g, html: null, show: { ...hud.t.res } });
    if (box._html !== N.html) N.html = box._html, N.el = Object.fromEntries(ai.map((k) => [k, box.querySelector(`[data-act="resource:${k}"] strong`)?.firstChild])), N.text = {};
    for (const k of ai) {
      const to = hud.t.res[k], gap = to - N.show[k];
      N.show[k] = Math.abs(gap) < 1 ? to : N.show[k] + gap * (1 - Math.exp(-dt * 10));
      const text = RA(N.show[k]);
      text !== N.text[k] && N.el[k] && (N.text[k] = text, N.el[k].nodeValue = text);
    }
  }

  // ----- Tooltips: a quarter of a second of patience, then beside the panel, never over it. -----
  var huTip = { wait: 0, want: "", at: 0, x: 0, y: 0 };
  function huPlaceTip(hud, el) {
    const tip = Bt("tip"), z = huZoom(), r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight, gap = 10 * z;
    tip.innerHTML = hud.tooltip(...el.dataset.tip.split("|")), tip.hidden = false;
    const t = tip.getBoundingClientRect(), panel = el.closest("#selection, #commands, #drawer, #steward, #mapbox, #huFeed, #mission, header .panel, #hud > .panel, #hud > section:not(#modal)");
    let b = panel ? panel.getBoundingClientRect() : r, x, y;
    const strip = panel?.querySelector?.(".ranks, .lineup")?.getBoundingClientRect();
    strip?.height && (b = { left: Math.min(b.left, strip.left), right: Math.max(b.right, strip.right), top: Math.min(b.top, strip.top), bottom: b.bottom });
    if (b.left > W * 0.6 && b.left - t.width - gap > 8 && b.right - b.left < W * 0.4 && !el.closest("header")) x = b.left - t.width - gap, y = r.top - 6 * z;
    else if (b.right < W * 0.4 && b.right + t.width + gap < W && !el.closest("header, #mission")) x = b.right + gap, y = r.top - 6 * z;
    else x = r.left + r.width / 2 - t.width / 2, y = b.top - t.height - gap > 8 ? b.top - t.height - gap : b.bottom + gap;
    tip.style.left = Ie(x, 8, Math.max(8, W - t.width - 8)) / z + "px", tip.style.top = Ie(y, 8, Math.max(8, H - t.height - 8)) / z + "px";
  }

  (() => {
    const P = X0.prototype, wrap = (name, make) => { const old = P[name]; P[name] = make(old); };
    P.inspect = function (e) {
      if (e.pointerType === "touch") return;
      const el = e.target.closest?.("[data-tip]"), T = huTip;
      if (!el || !el.dataset.tip) return this.hideTip();
      T.x = e.clientX, T.y = e.clientY;
      const text = el.dataset.tip;
      if (this.tip === text || T.want === text) return;
      const warm = this.tip || performance.now() - T.at < 350;
      clearTimeout(T.wait), T.want = text;
      const show = () => {
        // The block under the pointer may have been drawn again in the meantime.
        const now = document.elementFromPoint(T.x, T.y)?.closest("[data-tip]");
        T.want = "";
        if (now?.dataset.tip !== text) return;
        this.tip = text, huPlaceTip(this, now);
      };
      warm ? show() : T.wait = setTimeout(show, 250);
    };
    P.hideTip = function () {
      this.tip && (huTip.at = performance.now()), clearTimeout(huTip.wait), huTip.want = "", this.tip = "", Bt("tip").hidden = true;
    };
    // Answers to the player's own actions: one slim line in the feed, the newest instead of the last. The middle of the screen stays free.
    P.notice = function (text, icon = "Check", alert = false) {
      if (text === huFeed.mute && performance.now() - huFeed.muteAt < 60) { huFeed.mute = ""; return; }
      if (!document.body.classList.contains("frOn") && !this.modal && Bt("huFeed")) {
        const old = huFeed.rows.find((r) => r.reply && !r.gone && r.key !== text), life = alert ? 5200 : 3600;
        old && huLeave(old);
        return huTell(this, { key: text, title: text, icon, reply: true, warn: alert, rank: 0.5, life });
      }
      const news = Bt("news"), old = [...news.children].find((d) => d.huText === text && !d.classList.contains("out"));
      if (old) { old.huLeft = alert ? 5200 : 3400; return; }
      const d = document.createElement("div");
      d.className = alert ? "alert" : "", d.innerHTML = De(icon, 16), d.append(document.createTextNode(text)), d.huText = text, d.huLeft = alert ? 5200 : 3400;
      news.append(d), news.children.length > 1 && news.firstElementChild.remove();
    };
    // A new age is news like any other: first in the feed, with its own picture. Nothing stands in front of the field.
    P.ageArrival = function () {
      const age = this.t.age;
      huTell(this, { key: "age" + age, title: Ti[age], note: this.ageText(age), icon: "Crown", age, rank: 2.5, calm: true, life: 13e3 });
    };
    wrap("reset", (old) => function () {
      old.call(this), huClear(), huTip.at = 0;
    });
    wrap("tile", (old) => function (e, t, n, s, r, o, a) {
      const html = old.call(this, e, t, n, s, r, o, a);
      return a && te[n] ? html.replace('<span class="title">', huChip(gwRole(n), 0, 21, "badge") + '<span class="title">') : html;
    });
    wrap("entry", (old) => function (p) {
      const [act, kind] = p.act.split(":");
      if (!te[kind] || act !== "train" && act !== "alltype") return old.call(this, p);
      const strong = _b(te[kind]);
      return old.call(this, { ...p, name: huChip(gwRole(kind), 0, 19) + p.name, extra: (strong && act === "train" ? `<span class="huEdge">Strong against ${strong.toLowerCase()}</span>` : "") + (p.extra || "") });
    });
    wrap("dialog", (old) => function (e, t) {
      const out = old.call(this, e, t), box = e === "menu" && Bt("modal").querySelector(".options");
      box && !Bt("huSize") && box.insertAdjacentHTML("beforeend", huSizeRow());
      return out;
    });
    wrap("change", (old) => function (el) {
      if (el.id !== "huSize") return old.call(this, el);
      huSize.set = el.value === "0" ? 0 : Number(el.value.slice(1)) / 100, huResize(), this.app.soundSettings(), el.blur(), this.update();
    });
    wrap("update", (old) => function () {
      old.call(this), huBars(this), huWatch(this), huTopRow(this);
    });
  })();

  // ----- Landmarks and Frontier: two quiet buttons in the top row instead of floating ones. -----
  function huTopRow(hud) {
    const app = hud.app, box = Bt("huTop");
    if (!box) return;
    const g = hud.g, lc = app.lcButton, rd = app.rdOpen, short = innerWidth / huZoom() < 1500;
    let html = "";
    if (lc && !(lc.hidden && !app.lcDialog.open)) {
      const age = lcNext(g), b = lcSite(g, g.me, age), text = b ? b.done ? "Landmarks" : Math.floor(b.progress * 100) + "%" : age <= g.me.age ? "Rebuild" : "Landmarks";
      html += $e("huLandmarks", De("Landmark", 18) + (short && !(b && !b.done) ? "" : `<span>${text}</span>`) + (b && !b.done ? Br(b.progress, "gold") : ""), `Landmarks · Alt+L|${b ? b.done ? "See your landmarks and what they give." : Me[b.kind].name + " is " + Math.floor(b.progress * 100) + "% built." : age <= g.me.age ? "A landmark was lost. Build it again." : "Choose the building that brings you to the " + Ti[age] + "."}`, b && !b.done || age <= g.me.age && !b ? "lit" : "");
    }
    if (rd && !(rd.hidden && !app.rdDialog.open)) {
      const raid = /Raided/.test(rd.textContent);
      html += $e("huFrontier", De("MapPin", 18) + (short ? "" : `<span>${raid ? "Raided" : "Frontier"}</span>`), "Frontier|" + (raid ? "One of your posts is under attack." : "Mines, camps and guild posts on the roads."), raid ? "raid" : "");
    }
    box.hidden = !html, Yi("huTop", html);
  }

  gwOn("hud", {
    install(app) {
      const hud = Bt("hud"), style = document.createElement("style"), feed = document.createElement("section"), top = document.createElement("section");
      style.textContent = huStyle, document.head.append(style);
      feed.id = "huFeed", feed.setAttribute("aria-live", "polite"), Bt("news").before(feed);
      top.id = "huTop", top.className = "panel", top.hidden = true, Bt("clock").before(top);
      // Read news before the spine turns a "word" into a plain toast.
      const news = gwHooks.news, mine = news.findIndex((m) => m.key === "hud");
      news.unshift(...news.splice(mine, 1));
      const save = app.soundSettings;
      app.soundSettings = () => { save.call(app), huSize.set && Tb("settings", { ...j0("settings"), size: huSize.set }); };
      const kept = j0("settings")?.size;
      huSize.set = kept >= 0.9 && kept <= 1.4 ? kept : 0;
      huResize(), addEventListener("resize", huResize);
      const eye = new ResizeObserver(() => huMeasure());
      for (const id of ["hud", "steward", "drawer", "mapbox", "commands"]) eye.observe(Bt(id));
      feed.addEventListener("pointerenter", () => { huFeed.hold = true; }), feed.addEventListener("pointerleave", () => { huFeed.hold = false; });
      app.hud.update();
    },
    hurt(g, e, dmg, by) {
      e.team === 0 && dmg > 0 && by !== 0 && g === huFeed.game && huHurt(g, e);
    },
    news(app, e) {
      const hud = app.hud, g = app.game;
      // A warlord may send his words under a name of his own (the rival branch does); the feed shows them all.
      if (e.name === "word" || e.from >= 0 && e.text && g.teams[e.from]) {
        const t = g.teams[e.from], said = e.from >= 0 && /“/.test(e.text), dot = said ? -1 : e.text.indexOf(" · ", 12), cut = dot > 0 ? dot : e.text.indexOf(said ? ": “" : ". "), at = cut > 0 && cut < 78 ? cut : -1;
        huTell(hud, { key: e.text, title: at < 0 ? e.text : e.text.slice(0, at), note: at < 0 ? "" : e.text.slice(at + (dot > 0 ? 3 : 2)), icon: e.icon, from: t ? e.from : -1, faction: t?.faction, x: e.x, z: e.z, at: g.time, rank: e.alert ? 3 : t ? 2 : 1, red: e.alert && huGrave.test(e.text), heed: e.alert });
        return true;
      }
      if (e.team !== 0 || !e.text || e.name === "error" || e.name === "age" || g.trial) return;
      huFeed.mute = e.text, huFeed.muteAt = performance.now();
      if (e.name === "alarm" && / is under attack|under attack!$/.test(e.text)) {
        // The simulation speaks once in 19 seconds for the whole realm: here it only gives the battle its name.
        const w = huFeed.wars.find((q) => (q.x - e.x) ** 2 + (q.z - e.z) ** 2 < 900) || (e.x != null ? huHurt(g, { x: e.x, z: e.z, kind: e.kind || "swordsman", hp: 1, max: 1, type: Me[e.kind] && !te[e.kind] ? "building" : "unit" }) : null), army = e.text.match(/^(Marshal )?(.+?) is under attack/);
        w && army && (w.army = army[1] ? army[2] + "’s army" : army[2]);
        return;
      }
      const [rank, icon] = /^Hall lost/.test(e.text) ? [4, "TriangleAlert"] : huNews[e.name] || [1, "Flag"], red = rank > 3 || rank > 2 && huGrave.test(e.text), far = e.x != null && rank < 3 && !/town|Hall|near|population/.test(e.text);
      const cut = e.text.indexOf(". "), text = e.text.replace(/\.$/, "");
      huTell(hud, { key: text, title: cut > 0 ? text.slice(0, cut) : text, note: cut > 0 ? text.slice(cut + 2) : far ? huPlace(g, e.x, e.z).replace(/^./, (c) => c.toUpperCase()) : "", icon, x: e.x, z: e.z, at: g.time, rank, red, heed: rank > 2 && !red });
    },
    frame(app, dt) {
      const hud = app.hud;
      huFeed.game = app.game, huCount(hud, dt);
      // Parts of the game that load after this one bring their own styles: they follow the interface size too.
      document.styleSheets.length !== huSize.sheets && huResize();
      const hint = Bt("frHint");
      hint !== (huRoom.hint || null) && (huRoom.hint = hint, huMeasure());
      if (hud.modal || huFeed.hold && huFeed.rows.length) return;
      const ms = dt * 1e3;
      for (const r of huFeed.rows) r.gone || (r.left -= ms) < 0 && huLeave(r);
      for (const d of Bt("news").children) d.huLeft != null && (d.huLeft -= ms) < 0 && (d.huLeft = null, d.classList.add("out"), setTimeout(() => d.remove(), 200));
    },
    // The settings page of the title screen asks every part of the game for its rows.
    settings: (app, row) => row("Interface size", huSizePick(), "Text, buttons and panels. Automatic follows your screen."),
    act(app, name, a, b, event) {
      if (name === "huGo") {
        const e = huFeed.rows.find((r) => r.id === Number(a)) || huFeed.past.find((r) => r.id === Number(a));
        return e && (huFeed.step = Math.max(0, huFeed.past.indexOf(e)), huFeed.stepAt = performance.now(), huGo(app, e)), true;
      }
      if (name === "huLandmarks") return app.lcButton.click(), true;
      if (name === "huFrontier") return app.rdOpen.click(), true;
      if (name === "huStay") return true;
      if (name !== "huRole" && name !== "subgroup") return;
      // One role or one type out of a company. The company is remembered, so a second click brings everybody back.
      const all = app.companyUnits, fits = (u) => name === "huRole" ? gwRole(u.kind) === a : u.kind === a, part = all.filter(fits), was = app.troops, plans = app.tactics;
      if (!part.length) return;
      let next = part;
      if (was.length === part.length && was.every(fits)) next = all;
      else if (event?.shiftKey) {
        const on = new Set(was.map((u) => u.id)), out = part.some((u) => on.has(u.id));
        next = all.filter((u) => fits(u) ? !out : on.has(u.id)), next.length || (next = all);
      }
      app.cancel(false), app.select(next, false, false, all.map((u) => u.id)), app.tactics = plans, app.hud.selection();
      return true;
    },
    key(app, code) {
      if (code !== "KeyN") return;
      return huJump(app), true;
    },
  });

  // ----- Look. Same panels, lines and letters as the rest of the game. -----
  var huStyle = `
#hud,#lcCard,#rdCard{zoom:var(--huZ,1)}
.huChip{display:block;flex:none;overflow:visible;filter:drop-shadow(0 1px 2px #0009)}
.huChip .huPlate{fill:var(--team);stroke:#f0d9a6;stroke-width:1.7}
.huChip g path{fill:#fff8e2;stroke:#0b161ccc;stroke-width:2.2;paint-order:stroke;stroke-linejoin:round}
.huChip.badge{position:absolute;left:3px;top:3px}
.gwGlyph{flex:none}.gwGlyph path{fill:currentColor}
#selection{min-width:0;max-width:calc(100% - 2*clamp(187px,14.6vw,240px) - var(--gap)*3);gap:14px;padding:11px 13px}
#selection .divider{height:78%}
#selection .actions{gap:6px;flex:0 1 auto}
#selection .tile{position:relative;width:67px;height:calc(var(--tray) - 24px);padding:7px 3px 6px;gap:4px}
#selection .tile .title{font-size:12px;min-height:29px}
#selection .tile>svg.icon{margin:2px 0}
#selection .tile img{width:44px;height:44px;filter:brightness(1.35) saturate(1.05) drop-shadow(0 1px 1px #0008);transform:scale(1.2)}
#selection .tile .huChip.badge{left:4px;top:4px}
#selection .tile kbd,.tile kbd{font-size:12px;color:#c3c9b8;top:2px;right:3px}
#selection .description{min-width:158px;max-width:226px;gap:5px}
#selection .description h2,.huSum h2{font-size:17px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#selection .description .readout,.huCompany .readout{font-size:12.5px;gap:9px;display:flex;align-items:center;white-space:nowrap;color:#eceadb;font-weight:560}
#selection .description .status,.huCompany .status{font-size:12px;line-height:1.3;color:#c3cdc8}
#selection .description .status{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
#selection .bar{height:6px}
.bar.half>i{background:linear-gradient(90deg,#c08b3c,#f3cf7a)}
.bar.low>i{background:linear-gradient(90deg,#b8442f,#f08a66)}
#selection .portrait{width:calc(var(--tray) - 22px);height:calc(var(--tray) - 22px);padding:0;background:radial-gradient(ellipse at 50% 38%,#cdbf97,#8b9384 46%,#3c4e53 88%);border-color:#d9bb7c;box-shadow:inset 0 0 16px #0b151a8c,inset 0 0 0 1px #fff3cf30}
#selection .portrait .crest{filter:drop-shadow(0 2px 3px #0007)}
#selection .portrait.huUnit{overflow:hidden}
#selection .portrait .huFace,#selection .portrait .huFace img{width:100%;height:100%;display:block}
#selection .portrait.huUnit img{object-fit:contain;transform:scale(1.42) translateY(2%);filter:brightness(1.5) contrast(1.04) saturate(1.08) drop-shadow(0 2px 2px #0006)}
#selection .portrait .huChip.badge{left:4px;top:4px}
.huMatch{display:flex;flex-direction:column;gap:8px;justify-content:center;width:150px;flex:0 1 150px;min-width:112px}
.huVs{display:block;text-align:left}
.huVs small{display:block;font-size:12px;color:#aebab6;line-height:1.25}
.huVs b{display:flex;gap:5px;align-items:center;font-size:13px;font-weight:600;line-height:1.2;margin-top:1px}
.huVs.good b{color:#a3e8c6}.huVs.bad b{color:#ffb59b}
.huVs b svg{flex:none}
.huCompany{display:flex;align-items:center;gap:12px;text-align:left;padding:0;border-radius:6px;min-width:0;flex:0 1 auto}
.huSum{display:flex;flex-direction:column;gap:6px;width:212px;min-width:0}
.huCompany:hover h2{color:#ffe6ae}
.huCompany .status{display:flex;gap:10px;white-space:nowrap;overflow:hidden;min-height:16px}
.huCompany .status>span{display:inline-flex;align-items:center;gap:4px}
.huMix{display:flex;gap:2px;height:15px;width:100%}
.huMix i{display:grid;place-items:center;flex:1 1 0;min-width:4px;background:color-mix(in srgb,var(--mine,#326ee4) 82%,#fff);color:#fffbe8;box-shadow:inset 0 1px #ffffff38}
.huMix i.alt{background:color-mix(in srgb,var(--mine,#326ee4) 84%,#04121f)}
.huMix i:first-child{border-radius:4px 0 0 4px}.huMix i:last-child{border-radius:0 4px 4px 0}
.huState{display:inline-flex;align-items:center;gap:3px;color:#d8ddcf;font-weight:600;white-space:nowrap}
.huState.fight{color:#ffb08d}.huState.rout{color:#ff8f78}.huState.hungry{color:#f6cf7a}.huState.guard{color:#9fd4ea}.huState.move{color:#c5d4c2}
.huStars{color:#ffd36f;font-size:12px;letter-spacing:-1.5px;line-height:1;margin-right:1px}
.huOrders{display:flex;flex-direction:column;gap:5px;width:150px;flex:none}
.huTabs{display:flex;gap:4px;justify-content:space-between}
.huTab{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:#b8c4bf;padding:1px 3px 3px;border-bottom:2px solid transparent}
.huTab[aria-pressed=true]{color:#ffe2a4;border-color:#dcb266}
.huTab kbd{font-size:12px;min-width:17px;padding:0 3px}
.huGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;flex:1}
.plans .huGrid{grid-template-columns:repeat(2,1fr)}
.huShape,.huPlan{border:1px solid #7f94945e;border-radius:5px;background:linear-gradient(160deg,#33464bb0,#1d2b31b0);color:#c9d4cf;height:33px;display:flex;align-items:center;justify-content:center;padding:0 5px;gap:5px}
.huPlan{justify-content:flex-start;font-size:12px;font-weight:580;line-height:1.1;text-align:left}
.huPlan b{margin-left:auto;color:#ffe2a4}.huPlan svg{flex:none;color:#d8c08c}
.huPlan.unready{opacity:.5}
.huShape:hover,.huPlan:hover{border-color:#e2c17d;color:#fff}
.huShape[aria-pressed=true],.huPlan[aria-pressed=true]{color:#ffe6ae;border-color:#eec27e;background:linear-gradient(180deg,#866238c4,#4b392add)}
.ranks.huStrip{display:flex;gap:6px;left:calc(50% + var(--dx,0px))!important;right:auto!important;transform:translateX(-50%);width:max-content;max-width:var(--w,900px);bottom:calc(100% + 7px);align-items:stretch;justify-content:center}
.huCard,.huGroup{background:linear-gradient(150deg,#26373df7,#131e24f7);border:1px solid #b99c6494;border-radius:8px;box-shadow:0 2px 9px #060e1377;height:50px;pointer-events:auto;min-width:0}
.huCard{display:flex;align-items:center;gap:7px;padding:0 9px 0 6px;text-align:left;flex:0 0 var(--card,152px)}
.huCard.tight{padding:0 6px 0 4px;gap:5px}.huCard.tight .huTop{gap:3px}.huCard.tight .huTop em{font-size:12.5px;letter-spacing:-.1px}
.huCard.slim{position:relative;flex:0 0 60px;gap:5px;padding:0 7px 4px 6px;justify-content:space-between}
.huCard.slim .bar{position:absolute;left:6px;right:6px;bottom:4px;height:3px}
.huInfo{display:flex;flex-direction:column;gap:3px;flex:1;min-width:0}
.huTop{display:flex;justify-content:space-between;align-items:baseline;gap:6px;line-height:1}
.huTop b{flex:none}.huTop em{min-width:0;overflow:hidden;white-space:nowrap;font-style:normal;font-size:13px;font-weight:600;color:#f1ead6}
.huTop b,.huKind>b,.huCard>b{font-size:14px;font-weight:700;color:#ffe2a4;font-variant-numeric:tabular-nums}
.huCard .bar{height:4px}
.huSub{font-size:12px;line-height:14px;height:14px;color:#aebbb6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.huSub .huState{margin-right:8px}
.huGroup{display:flex;padding:2px;flex:0 0 auto}
.huRole{padding:0 6px 0 5px;display:grid;place-items:center}
.huKinds{display:grid;grid-auto-flow:column;grid-template-rows:1fr 1fr;gap:2px;align-items:stretch}
.huKind{position:relative;display:flex;align-items:center;gap:5px;height:auto;min-height:21px;min-width:92px;padding:0 6px 2px;border-radius:4px;background:#ffffff0b;text-align:left}
.huKind:only-child{grid-row:span 2}
.huKind .huName{font-size:12.5px;font-weight:570;color:#eee9d8;flex:1;white-space:nowrap;padding-right:5px}
.huKind .bar{position:absolute;left:5px;right:5px;bottom:1px;height:3px!important;box-shadow:none}
.huKind .huState svg{width:12px;height:12px}
.huCard:hover,.huKind:hover,.huRole:hover{background-color:#8a6a3350;border-color:#eccb87}
.huCard[aria-pressed=false],.huGroup.off{border-color:#8f8c7360}
.huCard[aria-pressed=false]>*,.huKind[aria-pressed=false]>*,.huRole[aria-pressed=false]>*{opacity:.48}
.huCard[aria-pressed=false]:hover>*,.huKind[aria-pressed=false]:hover>*,.huRole[aria-pressed=false]:hover>*{opacity:1}
.huBattery{display:flex;flex-direction:column;gap:3px;justify-content:center;padding:3px 7px;flex:none;width:176px;height:50px;background:linear-gradient(150deg,#26373df7,#131e24f7);border:1px solid #b99c6494;border-radius:8px;box-shadow:0 2px 9px #060e1377;pointer-events:auto}
.huBattery>span{font-size:12px;color:#d9dccd;line-height:1.1}
.huBattery>div{display:flex;gap:4px}
.huBattery button{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;height:24px;font-size:12.5px;font-weight:600;border:1px solid #a88d5b8a;border-radius:4px;background:#33464bb0}
.huBattery button:hover{border-color:#f0cb82}.huBattery button.chosen{background:linear-gradient(180deg,#866238c4,#4b392add);border-color:#eec27e;color:#ffe6ae}
#hud:has(.huStrip) #prompt:not(.above){bottom:calc(var(--tray) + var(--gap) + 68px)}
.lineup .slot,.fortStrip .slot{height:42px;gap:6px;padding:3px 8px 4px 5px;font-size:12.5px;position:relative;background:linear-gradient(150deg,#26373df7,#131e24f7);border-color:#b99c6494}
.fortStrip .roster{flex-wrap:nowrap;overflow-x:auto;gap:4px}
.lineup .slot.mini,.fortStrip .slot.mini{padding:3px 5px 6px}
.lineup .slot .bar,.fortStrip .slot .bar{left:4px;right:4px;bottom:2px;height:3px}
.lineup .slot .auto{font-size:12px}
.entry .thumb{position:relative;background:radial-gradient(ellipse at 50% 38%,#b9b08f,#76827a 50%,#33454b 92%)}
.entry .thumb img{filter:brightness(1.4) saturate(1.05) drop-shadow(0 1px 2px #0006);transform:scale(1.18)}
.entry .thumb:has(.ageArt),.entry .thumb:has(>svg.icon:only-child){background:radial-gradient(ellipse at 47% 65%,#596060,#26363d 68%,#172329)}
.entry .name:has(.huChip){display:flex;align-items:center;gap:6px}
.huEdge{display:block;font-size:12px;color:#a3e8c6;margin-bottom:3px}
#news{z-index:4;top:calc(var(--head) + var(--gap) + 12px);margin-top:0!important;max-width:min(46%,560px)}
body.wkOn #news{margin-top:var(--wkH,0px)!important}
#news>div{font-size:13px;padding:7px 14px;transition:opacity .18s}
#news>div.out{opacity:0}
#epoch{top:calc(var(--gap) + var(--head) + 12px)}
body.wkOn #epoch{margin-top:var(--wkH,0px)}
#epoch:not([hidden])~#news{top:calc(var(--gap) + var(--head) + 22px + var(--huEpoch,130px))}
#epoch small{font-size:12.5px;line-height:1.4}
#huFeed{right:var(--huSide,var(--gap));top:var(--huTop,300px);width:270px;display:flex;flex-flow:column wrap;align-content:flex-start;max-height:var(--huTall,240px);clip-path:inset(-9px -5px -9px -9px);gap:6px;z-index:3}
.huRow{position:relative;display:flex;align-items:center;gap:10px;text-align:left;white-space:normal;width:100%;padding:7px 11px 8px 8px;min-height:44px;border:1px solid #bb9e6699;border-radius:8px;background:linear-gradient(115deg,#24343af2,#131d23f2);box-shadow:0 3px 12px #050c1180;color:var(--pale);animation:huIn .22s ease-out;transition:opacity .22s,transform .22s}
.huRow:disabled{cursor:default;opacity:1;filter:none}
.huRow.great{border-color:#e6c987}.huRow.great .huText b{color:#ffe9b8}
.huRow:not(:disabled):hover,.huRow.here{border-color:#f3d18c;background:linear-gradient(115deg,#34464bf7,#1b282ff7)}
.huRow.out{opacity:0;transform:translateX(14px);pointer-events:none!important}
.huRow.alarm{border-color:#e4825f;background:linear-gradient(115deg,#5b2c25f4,#2b1a1af4)}
.huRow.heed .huIcon{color:#ffc78e;border-color:#e4a35f8c}.huRow.heed .huText b{color:#ffe0bd}
.huRow.alarm:hover,.huRow.alarm.here{border-color:#ffb28f;background:linear-gradient(115deg,#70382ef7,#38211ff7)}
.huRow.alarm:before{content:'';position:absolute;left:-1px;top:7px;bottom:7px;width:3px;border-radius:2px;background:#ff9068}
.huRow.again{animation:huAgain .5s ease-out}
.huRow.reply{min-height:32px;padding:4px 10px 4px 7px;gap:8px;border-color:#bb9e6640;background:linear-gradient(115deg,#24343ad0,#131d23d0)}
.huRow.reply .huIcon{width:22px;height:22px;border:0;background:none}.huRow.reply .huText b{font-weight:560;color:#e9e4d3}
.huRow.reply.warn{border-color:#e4a35f8c}.huRow.reply.warn .huIcon{color:#ffbd8a}.huRow.reply.warn .huText b{color:#ffdcc0}
.huAge{width:58px;height:44px;flex:none;border-radius:5px;align-self:center}
.huIcon{width:30px;height:30px;flex:none;display:grid;place-items:center;border-radius:50%;border:1px solid #cdb07a8c;color:#f0cd8d;background:#0d181d8c}
.huRow.alarm .huIcon{color:#ffc0a4;border-color:#f0987a}
.huCrest{width:30px;flex:none}.huCrest .crest{width:30px;height:34px;display:block}
.huText{flex:1;min-width:0;display:block}
.huText b{display:block;font-size:13px;font-weight:620;line-height:1.28;color:#fdf3da}
.huText small{display:block;font-size:12.5px;line-height:1.32;color:#c6d0ca;margin-top:1px}
.huRow.alarm .huText b{color:#ffe3d2}.huRow.alarm .huText small{color:#f3c8b6}
.huRow.word .huText b{color:color-mix(in srgb,var(--team) 52%,#fff)}
.huRow.word{border-color:color-mix(in srgb,var(--team) 60%,#d9bd84)}
.huRow.word .huText small{color:#ece7d6}
.huTimes{font-size:13px;font-weight:700;color:#ffe2a4;flex:none}
@keyframes huIn{from{opacity:0;transform:translateX(16px)}}
@keyframes huAgain{30%{filter:brightness(1.35)}}
#tip{max-width:300px;padding:11px 14px 12px;font-size:12.5px;background:linear-gradient(123deg,#24343afb,#141f24fb 55%,#111b20fc);border-color:#c9a86c;border-radius:9px;box-shadow:inset 0 1px 0 #ffffff10,0 6px 22px #050b11a8}
#tip h3{font:650 14px/1.3 Inter,Arial,sans-serif;color:#ffe2ac;margin-bottom:3px}
#tip p{font-size:12.5px;line-height:1.45;color:#d3dbd4}
#tip small,#tip .kitStrip~small{font-size:12px}
#tip .kitStrip span{background:radial-gradient(ellipse at 50% 38%,#b9b08f,#76827a 50%,#33454b 92%)}
#tip .kitStrip img{filter:brightness(1.4);transform:scale(1.15)}
#tip .kitStrip b{font-size:12px;color:#fff1cf}
#lcOpen,#rdOpen{display:none!important}
#huTop{grid-column:3;grid-row:1;justify-self:start;display:flex;gap:2px;padding:4px 5px;height:calc(100% - 8px);align-items:center;margin-left:-6px}
#clock{grid-column:3;grid-row:1}
#huTop button{position:relative;display:flex;align-items:center;gap:7px;height:36px;min-width:34px;justify-content:center;padding:0 8px;border-radius:6px;font-size:13px;font-weight:600;color:#eee6cf}
#huTop button svg.icon{color:#e3c287}
#huTop button:hover{background:#b08c4433;color:#ffe6ae}
#huTop button.lit{color:#ffe2a4}
#huTop button.raid{color:#ffc1a6}#huTop button.raid svg.icon{color:#ff9c79}
#huTop .bar{position:absolute;left:7px;right:7px;bottom:2px;height:3px}
.huRival .locate{align-items:flex-start!important;padding:9px 8px 10px!important;gap:10px!important}
.huRival .locate>.flex{display:block}
.huRival .locate b{font-size:14px;margin-bottom:3px}
.commander em{font-size:12px}.commander small{font-size:12px}.commander b{font-size:13.5px}
.huFact{display:flex;gap:7px;align-items:flex-start;font-size:12.5px;line-height:1.4;color:#e6e6d8;font-weight:520;margin-top:2px;white-space:normal}
.huFact>svg{color:#dcbd82;margin-top:2px;flex:none}
.huFact small{display:inline!important;font-size:12px!important;color:#a9b7b2;white-space:normal!important}
.huLord{display:block;color:#e2bf83;margin:1px 0 3px}
.huForce{display:block;position:relative;height:5px;border-radius:3px;margin:5px 0 2px 21px;background:#3f8f6c;overflow:hidden}
.huForce i{position:absolute;right:0;top:0;bottom:0;background:var(--team);box-shadow:-2px 0 #0d171b}
.huSay{margin-left:21px;color:#c3cec7;white-space:normal!important}
.window:has(.huSizeRow){width:min(660px,98vw)}
.window:has(.huSizeRow) .options{grid-template-columns:1fr 1fr;gap:10px 26px;align-items:center}
.window:has(.huSizeRow) .options .between{min-height:34px}
.window:has(.huSizeRow) .options input[type=range]{width:130px;min-width:0}
.window:has(.huSizeRow) .options select{padding-block:7px;width:150px;padding-inline:9px}
@media(max-width:700px){.window:has(.huSizeRow) .options{grid-template-columns:1fr}}
@media(min-width:1780px){#selection .tile{width:80px}.huSum{width:236px}#huFeed{width:304px}#selection .description h2,.huSum h2{font-size:20px}.huMatch{width:178px;flex-basis:178px}.huOrders{width:176px}.huShape,.huPlan{height:45px}.huPlan{font-size:13px}.huRow{min-height:48px}.huText b{font-size:14px}.huText small{font-size:13px}#selection .tile .title{font-size:13px}.huCompany .status,#selection .description .status{font-size:13px}}
@media(max-height:680px),(max-width:1170px){.huOrders{width:132px}.huSum{width:176px}.huShape,.huPlan{height:28px}#selection .tile{width:58px}.huMatch{width:120px;flex-basis:120px}#huFeed{width:240px}}
@media(max-width:1400px){#huFeed,#hud>#frHint{width:250px}}
@media(prefers-reduced-motion:reduce){#hud *,#lcCard,#rdCard{animation-duration:.01ms!important;transition-duration:.01ms!important}#epoch{animation:none!important}}
#lcCard{background:linear-gradient(123deg,#223238,#141f24 55%,#111b20);color:var(--pale);border:1px solid var(--edge);border-radius:14px;box-shadow:inset 0 1px 0 #ffffff10,0 0 0 2px #121c20c9,0 12px 60px #050b11c0;font:500 13.5px/1.45 Inter,Arial,sans-serif;width:min(720px,94vw)}
#lcCard::backdrop,#rdCard::backdrop{background:#07121995;backdrop-filter:blur(4px)}
#lcCard .lcHeader{background:none;padding:22px 24px 14px}
#lcCard .lcHeader:after{background:linear-gradient(90deg,#1c2a30 34%,transparent 100%),linear-gradient(0deg,#1a272d,transparent 60%)}
#lcCard .lcHeader>small{font-size:12px;letter-spacing:1.2px;color:var(--gold)}
#lcCard h2{font:650 26px var(--serif);color:var(--pale)}
#lcCard .lcBody{padding:0 24px 20px}
#lcOptions button{background:linear-gradient(160deg,#37494dcc,#213139dd);color:#e2e6da;border:1px solid #8192936b;border-radius:9px;padding:14px 15px;font:500 13.5px/1.45 Inter,Arial,sans-serif;box-shadow:inset 0 1px #ffffff0d}
#lcOptions button:hover{border-color:#d7bb7c;filter:none;background:linear-gradient(160deg,#42565be0,#293b43e6)}
#lcOptions button[aria-pressed=true]{background:linear-gradient(160deg,#6f5b35d9,#38332bee);border-color:#f0cb82;box-shadow:inset 0 0 0 1px #f0cb82}
#lcOptions b{font:650 18px var(--serif);color:#ffe6b4}
#lcOptions small{color:#a9d9c4;font-size:12px;letter-spacing:.4px;text-transform:none;font-weight:600}
#lcOptions .lcThumb{width:74px;height:64px;filter:brightness(1.25) drop-shadow(0 2px 3px #0007)}
#lcCard .lcText{color:#c5cfca;font-size:13px}
#lcAges{gap:6px}
#lcAges button{font:600 12.5px Inter,Arial,sans-serif;background:#1c2b31;border-color:#6479796e;color:#cfd8d2;border-radius:6px}
#lcAges button[aria-current=true]{background:linear-gradient(180deg,#866238ad,#4b392ad9);border-color:#eec27e;color:#ffe6ae}
#lcLater,#rdCard button{background:#344145;border:1px solid #dcc28c77;border-radius:6px;color:var(--pale);font:600 13px Inter,Arial,sans-serif}
#lcLater{padding:10px 16px!important;background:#344145!important;border-color:#dcc28c77!important}
#lcCard #lcConfirm{padding:10px 18px;background:linear-gradient(#ffe0a3,#d5a555);color:#241d16;border-color:#ffe3ad;box-shadow:inset 0 -2px #a67634,0 3px 8px #0003;font-weight:650}
#lcCard button:focus-visible,#rdCard button:focus-visible{outline:2px solid #f0cb82;outline-offset:2px}
#rdCard{background:linear-gradient(123deg,#223238,#141f24 55%,#111b20);color:var(--pale);border:1px solid var(--edge);border-radius:14px;box-shadow:inset 0 1px 0 #ffffff10,0 0 0 2px #121c20c9,0 12px 60px #050b11c0;font:500 13.5px/1.5 Inter,Arial,sans-serif;padding:22px 24px;scrollbar-width:thin;scrollbar-color:#907b50 #151f24}
#rdCard h2{font:650 24px var(--serif);color:var(--pale)}#rdCard h3{font:650 17px var(--serif);color:#ffe2ac}
#rdCard section{border-color:#dcc9973c}#rdCard p{color:#c5cfca}#rdCard small{font-size:12px}
#rdCard select{background:#1c2b31;border:1px solid #dcc28c77;border-radius:6px;font:600 13px Inter,Arial,sans-serif}
#rdCard button:hover{background:#485151;border-color:var(--gold)}#rdCard button.active{background:linear-gradient(180deg,#866238ad,#4b392ad9);border-color:#eec27e;color:#ffe6ae}
#rdAtlas{border-color:#b99c6466;background:linear-gradient(177deg,#22363a 36%,#31525b 43%,#31525b 56%,#22363a 63%)}
#rdAtlas button{background:#14242be8;border-color:#8192936b;font-size:12.5px}#rdAtlas button span{font-size:12px;letter-spacing:.3px;text-transform:none}#rdAtlas button small{font-size:12px}
#rdAtlas button[aria-pressed=true]{background:linear-gradient(180deg,#866238c4,#4b392ae6);border-color:#f0cb82;box-shadow:inset 0 0 0 1px #f0cb82}
`;
