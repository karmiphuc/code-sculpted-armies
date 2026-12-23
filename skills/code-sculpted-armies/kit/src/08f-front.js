  // ===== The first three minutes: title, war room, settings, saves, how to play, first hints =====
  // Pages replace the old ones through the dialog hook. They draw into #modal by patching the DOM (frMorph), so focus,
  // transitions and painted maps survive every click. hud.newOpts stays the one description of the next war.
  // Other modules add rows to the settings page with gwOn("key", { settings(app, row) { return row({...}); } }), see frRow.
  var frUi = { on: false, app: null, busy: false, step: 0, tree: false, rules: false, battle: "kingsford", stage: null, clock: 0, warn: "", before: null, charts: new Map(), queue: [], hint: null, gap: 0, asked: 0 };
  var frWanted = () => typeof location !== "undefined" && !/notitle/.test(location.hash || "");

  // ----- 1. The battlefield behind the title -----
  // Goldmere with its walls and Citadel. Two alliances meet below it; whoever falls is replaced from outside the picture.
  // It is marked as a trial, so every system that plans, saves or reports stands down.
  var frLines = [
    [6, "legionary", 7, -5, 21, 0.6, 7.6], [0, "champion", 6, -1, 23, 3, 8.4], [4, "samurai", 5, 4, 23, 5.4, 8.6], [2, "gendarme", 4, -9, 17, -2, 7.4], [0, "sunlance", 3, 9, 22, 7.6, 9.6], [0, "yeoman", 6, -3, 24, 1.8, 12.4],
    [1, "huscarl", 8, 10, -7, 1.4, 5], [3, "ironmonk", 5, 13, -4, 4, 5.4], [7, "rodelero", 6, 14, -1, 6, 6.4], [5, "camel", 4, 16, 1, 8, 7.4], [1, "berserker", 5, 8, -9, 2.6, 4.6], [7, "crossbow", 4, 12, -8, 5, 3.4],
  ];
  function frStage() {
    const made = Ab(), g = made.game, s = g.sites.find((q) => q.name === "Goldmere"), far = (u) => Math.hypot(u.x - s.x, u.z - s.z) > 34;
    g.units = g.units.filter((u) => !far(u) || u.post || (g.objects.delete(u.id), false));
    for (const t of g.teams) t.orders = { economy: false, army: false, research: false }, t.study = null, t.backlog = [];
    g.options.mode = "peace", g.frScene = true, g.trial = { tower: 0, wave: 0, update: frBattle };
    // Trees that would stand between the camera and the fight are cleared.
    for (const n of g.nodes) if (n.kind === "wood" && Math.hypot((n.x - s.x - 5) / 13, (n.z - s.z - 9) / 7.5) < 1) n.amount = 0, g.nav.mark(n, true), g.objects.delete(n.id);
    const old = new Set(g.units.map((u) => u.id)), place = (x, z, team) => g.nav.open({ x: s.x + x, z: s.z + z }, team, 9) || { x: s.x + x, z: s.z + z };
    const lines = frLines.map(([team, kind, n, x, z, tx, tz]) => ({ team, kind, n, men: [], next: 0, from: place(x, z, team), to: place(tx, tz, team) }));
    g.frCast = { old, lines };
    for (const l of lines) for (let i = 0; i < l.n; i++) frEnter(g, l, l.to.x + (i - (l.n - 1) / 2) * 0.95, l.to.z + (l.team % 2 ? -1.6 : 1.6));
    g.refresh(), g.sight();
    for (let i = 0; i < 25; i++) g.step();
    g.events = [], g.logs = [];
    return { game: g, at: { x: s.x, z: s.z } };
  }
  function frEnter(g, l, x, z) {
    const u = g.spawn(g.teams[l.team], l.kind, x, z);
    if (u) l.men.push(u.id), g.command(u, "march", { x: l.to.x + (Math.random() - 0.5) * 3, z: l.to.z + (Math.random() - 0.5) * 1.6 }, true);
  }
  function frBattle(g) {
    if (g.ticks % 10) return;
    g.me.lastFight = -99;
    for (const b of g.buildings) b.hp > 0 && (b.hp = b.max);
    // The ranks in reserve hold their ground for as long as anyone is watching.
    for (const u of g.units) g.frCast.old.has(u.id) && u.hp > 0 && (u.hp = Math.min(u.max, u.hp + u.max * 0.12));
    for (const l of g.frCast.lines) {
      l.men = l.men.filter((id) => g.get(id)?.hp > 0);
      if (l.men.length < l.n && g.time >= l.next) frEnter(g, l, l.from.x + (Math.random() - 0.5) * 3, l.from.z), l.next = g.time + 1.4 + Math.random() * 2;
      if (g.ticks % 40 === 0) for (const id of l.men) {
        const u = g.get(id);
        u.order === "idle" && !u.focus && g.command(u, "march", { x: l.to.x + (Math.random() - 0.5) * 4, z: l.to.z + (l.team % 2 ? 1 : -1) * Math.random() * 2 }, true);
      }
    }
  }
  // A slow drift. The fight stays right of the middle, clear of the menu.
  function frDrift(app, dt) {
    const v = app.view, w = v.view, still = matchMedia("(prefers-reduced-motion: reduce)").matches, t = frUi.clock += still ? 0 : dt, wide = v.width / v.height;
    const a = 0.36 + 0.13 * Math.sin(t / 23), span = 16.6 + 1.1 * Math.sin(t / 31) + 6 * Math.exp(-t / 5.5), off = span * wide * 0.17;
    const x = frUi.spot.x + 3.2 + 1.1 * Math.sin(t / 29), z = frUi.spot.z + 5.6 + 0.8 * Math.cos(t / 21);
    w.x = x - off * Math.cos(a), w.z = z + off * Math.sin(a), w.angle = a, w.span = span, w.pitch = 0.6, v.syncCamera();
  }
  // Called by the app before anything else exists. Without a title (#notitle) the game opens as it always did.
  function frOpening() {
    if (!frWanted()) return null;
    try {
      document.documentElement.classList.add("frTitled"), frUi.stage = frStage();
      return frUi.stage.game;
    } catch (error) {
      console.error("Crownvale title", error);
      return null;
    }
  }
  function frTitle(app) {
    const s = frUi.stage || frStage();
    frUi.stage = null, frUi.spot = s.at, frUi.clock = 0, app.stowed = null;
    app.loadGame({ groups: {}, speed: 1, view: { x: s.at.x, z: s.at.z, span: 22, angle: 0.36, pitch: 0.6 } }, s.game);
    app.paused = false, app.selected = [];
  }

  // ----- 2. Saves -----
  // auto and manual are the app's own slots. earlier holds the war that a new one would have overwritten.
  var frSlots = { auto: "Autosave", manual: "Your save", earlier: "Earlier war" };
  function frSave(slot) {
    const s = j0(slot);
    try {
      const t = s.state.teams[0], o = s.state.options;
      return { slot, at: s.saved, faction: t.faction, age: t.age, time: s.state.ticks * Wt, land: frLand(o), war: !!o.war, sides: frVersus(o), over: s.state.winner != null || slot === "auto" && j0("ended") === s.saved };
    } catch {
      return null;
    }
  }
  var frVersus = (o) => o.alliances === o.players && o.players > 2 ? o.players + " realms, free for all" : qf(o.players, o.alliances);
  var frLand = (o) => o.road ? roadTitle(o) : Wn[o.map].name;
  function frRaw(slot) {
    try {
      return localStorage.getItem(Eb + slot);
    } catch {
      return null;
    }
  }
  function frAgo(at) {
    const s = (Date.now() - at) / 1000, d = new Date(at), day = new Date(), clock = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"), n = (v, w) => v + " " + w + (v === 1 ? "" : "s") + " ago";
    if (s < 60) return "just now";
    if (s < 3600) return n(Math.floor(s / 60), "minute");
    if (d.toDateString() === day.toDateString()) return n(Math.floor(s / 3600), "hour");
    day.setDate(day.getDate() - 1);
    return d.toDateString() === day.toDateString() ? "yesterday at " + clock : d.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + ", " + clock;
  }
  var frMinutes = (s) => s < 60 ? "just begun" : Math.floor(s / 60) + " minute" + (s < 120 ? "" : "s") + " in";
  // Before a new war takes the autosave's place, the old one moves to its own slot. False: there was no room for it.
  function frKeep(app) {
    const g = app.game, live = !g.trial && g.winner === null && g.time > 60;
    if (live && !app.saveGame("auto")) return false;
    const s = frSave("auto");
    if (!s || s.over || s.time < 60 || !live && !g.frScene) return true;
    // A battle never pushes out a war.
    if (!s.war && frSave("earlier")?.war) return true;
    try {
      localStorage.setItem(Eb + "earlier", frRaw("auto"));
      return true;
    } catch {
      return false;
    }
  }
  // Called when a save does not fit: the war being played matters more than the one before it.
  function frRetry(slot, data) {
    if (slot !== "auto" && slot !== "manual" || !frRaw("earlier")) return false;
    try {
      localStorage.removeItem(Eb + "earlier"), localStorage.setItem(Eb + slot, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }
  function frExport(slot) {
    const raw = frRaw(slot), s = frSave(slot);
    if (!raw || !s) return;
    const url = URL.createObjectURL(new Blob([raw], { type: "application/json" })), a = document.createElement("a");
    a.href = url, a.download = "Crownvale-II-" + s.faction + "-" + Math.floor(s.time) + "s.json", a.click(), setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ----- 3. The veil: a calm wait while a world is built -----
  function frFrames(n, fn) {
    if (n <= 0) return fn();
    let went = false;
    const next = () => { went || (went = true, frFrames(n - 1, fn)); };
    requestAnimationFrame(next), setTimeout(next, 300);
  }
  function frGo(app, text, run) {
    if (frUi.busy) return;
    const veil = Bt("veil");
    frUi.busy = true, veil.querySelector("div").textContent = text, veil.hidden = false, app.hud.hideTip();
    setTimeout(() => frFrames(1, () => {
      let failed = null;
      try {
        run();
      } catch (error) {
        console.error("Crownvale", error), failed = error;
      }
      frFrames(3, () => {
        veil.hidden = true, frUi.busy = false, app.last = 0;
        failed && frTell(app, "That did not work. Nothing was lost.");
      });
    }), 380);
  }

  // ----- 4. The title -----
  function frSaves() {
    return ["auto", "manual"].map(frSave).filter((s) => s && !s.over).sort((a, b) => b.at - a.at);
  }
  function frNav() {
    const s = frSaves()[0], row = (act, name, extra = "") => `<button data-act="${act}"${extra}><b>${name}</b></button>`;
    return (s ? `<button data-act="continue:${s.slot}" class="frOn">${nr(s.faction)}<span><b>Continue</b><small>${Ht[s.faction].name}, ${Ti[s.age]}, ${frMinutes(s.time)}</small><small>${s.land} \u00b7 saved ${frAgo(s.at)}</small></span></button>` : "") +
      row("new", "New war") + row("battles", "Battles") + row("loads", "Load") + row("settings", "Settings") + row("guide", "How to play");
  }
  function frShow(app) {
    frDress(app), frUi.on = true, app.hide = true, clGhostPaint.visible = false, document.body.classList.add("frOn");
    let el = Bt("frTitle");
    if (!el) {
      el = document.createElement("section"), el.id = "frTitle", el.setAttribute("aria-label", "Crownvale II, Grand War");
      el.innerHTML = `<header class="frName"><h1>Crownvale <b>II</b></h1><p>Grand War</p></header><nav id="frNav" aria-label="Main menu"></nav><div class="frCorner"></div>`;
      Bt("hud").append(el);
      el.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-act]");
        b && (e.stopPropagation(), app.act(b.dataset.act, e));
      });
      // One highlighted line, whether it was the mouse or the keyboard that chose it.
      el.addEventListener("pointerover", (e) => { e.target.closest("#frNav button")?.focus({ preventScroll: true }); });
      el.addEventListener("contextmenu", (e) => e.preventDefault());
    }
    frFace(app, true);
  }
  function frFace(app, focus) {
    const nav = Bt("frNav"), corner = Bt("frTitle").querySelector(".frCorner");
    nav.innerHTML = frNav();
    corner.innerHTML = `<button data-act="sound" aria-label="${app.muted ? "Turn sound on" : "Turn sound off"}">${De(app.muted ? "VolumeX" : "Volume2", 18)}</button><button data-act="full" aria-label="Full screen">${De("Fullscreen", 18)}</button>`;
    focus && nav.firstElementChild.focus({ preventScroll: true });
  }
  function frHide(app) {
    if (!frUi.on) return;
    const e = app.audio.effects;
    e?.frLow && (e.frLow = false, e.gain.setTargetAtTime(1, app.audio.ctx.currentTime, 0.1));
    frUi.on = false, app.hide = false, clGhostPaint.visible = true, document.body.classList.remove("frOn");
  }
  function frLoad(app, slot) {
    let save;
    try {
      save = BA(j0(slot));
    } catch {
      return frTell(app, "This save cannot be read.");
    }
    frGo(app, "Returning to " + frLand(save.state.options), () => {
      slot !== "auto" && frKeep(app), app.loadGame(save), app.hud.notice("Your war, as you left it. Press Space to go on.", "History");
    });
  }
  function frLeave(app) {
    const g = app.game;
    if (!g.trial && g.winner === null && g.time > 2 && !app.saveGame("auto")) return frUi.warn = "This browser has no room to keep your war. Save it to a file first.", app.hud.dialog("menu");
    frGo(app, "Back to the title", () => frTitle(app));
  }

  // ----- 5. Painted maps -----
  // The real land of the next war, drawn from the same generator the game uses, shaded and toned like a campaign chart.
  // land dark, land light, wood dark, wood light, shallow, deep, rock, shore
  var frTones = {
    river: ["#6f8449", "#a5ad67", "#33532f", "#6d8c45", "#7db9b4", "#235f78", "#938c7b", "#cdbf8c"],
    woods: ["#8d7a47", "#bba763", "#7d3f1f", "#d58a37", "#7db3b0", "#27617a", "#8d8272", "#cdb786"],
    ridge: ["#8a9a88", "#c3c9b8", "#365646", "#6e9077", "#8fc0c6", "#33708b", "#b4b7b4", "#d9d7c6"],
    mere: ["#69894a", "#a2b86d", "#33593a", "#6f9a50", "#7cc0c4", "#1d5f86", "#938f7c", "#d3c691"],
    oasis: ["#b9985b", "#dfc486", "#45733c", "#93b45c", "#7fcac0", "#1f7d8b", "#a88a5e", "#ecdca4"],
    fjord: ["#8aa1a2", "#c3cfcd", "#355b5b", "#7ea19f", "#8cbccb", "#28597a", "#a9b3b5", "#dfe2dc"],
    bloom: ["#7f9b4a", "#b5c472", "#a34d6b", "#eeb0bf", "#83c0bd", "#286a82", "#938f7c", "#d8cc97"],
    caldera: ["#6b5b45", "#a18b68", "#434026", "#827746", "#7ba6ad", "#2b5669", "#574840", "#b9a27c"],
  };
  function frNoise() {
    if (frUi.noise) return frUi.noise;
    const n = 256, a = new Float32Array(n * n), r = ji(4711);
    for (const [cell, amp] of [[64, 0.46], [32, 0.27], [16, 0.16], [8, 0.11]]) {
      const c = n / cell, v = Float32Array.from({ length: c * c }, r);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const i = x / cell | 0, j = y / cell | 0, fx = x / cell - i, fy = y / cell - j, u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy), i1 = (i + 1) % c, j1 = (j + 1) % c;
        a[x + y * n] += amp * ((v[i + j * c] * (1 - u) + v[i1 + j * c] * u) * (1 - w) + (v[i + j1 * c] * (1 - u) + v[i1 + j1 * c] * u) * w);
      }
    }
    return frUi.noise = a;
  }
  function frLandOf(m) {
    const W = roadWidth(m), H = m.road ? W : worldHeight(m), was = roadW, woods = [], gold = [];
    try {
      roadUse(W);
      const seats = mo(m), homes = seats.map((q) => q.home), grid = Xo(m.map, homes, H), sites = sc(homes, grid, 1);
      Nf(m.map, m.seed || 31415, grid, (x, z, kind) => { kind === "wood" ? woods.push([x, z]) : kind === "gold" && gold.push([x, z]); }, homes, sites);
      return { W, H, seats, grid, sites, woods, gold };
    } finally {
      roadUse(was);
    }
  }
  function frPaint(m, wide, full) {
    const { W, H, seats, grid, sites, woods, gold } = frLandOf(m), k = wide / W, w = wide, h = Math.round(H * k), big = W / 128, tone = frTones[m.map].map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
    const [dark, light, , , shallow, deep, rock, shore] = tone, noise = frNoise(), wet = new Float32Array(W * H), stone = new Float32Array(W * H);
    for (let i = 0; i < grid.length; i++) wet[i] = grid[i] === 1 || grid[i] === 2 ? 1 : 0, stone[i] = grid[i] === 3 ? 1 : 0;
    const round = Math.max(1, Math.round(big)), soft = (f, r) => {
      const o = new Float32Array(f.length), line = (src, to, start, stride, len) => {
        let sum = src[start] * (r + 1);
        for (let i = 1; i <= r; i++) sum += src[start + i * stride];
        for (let i = 0; i < len; i++) to[start + i * stride] = sum / (2 * r + 1), sum += src[start + Math.min(i + r + 1, len - 1) * stride] - src[start + Math.max(i - r, 0) * stride];
      };
      for (let z = 0; z < H; z++) line(f, o, z * W, 1, W);
      for (let x = 0; x < W; x++) line(o, f, x, W, H);
    };
    soft(wet, round), soft(stone, round), soft(stone, round);
    const c = document.createElement("canvas"), y = c.getContext("2d"), img = y.createImageData(w, h), px = img.data, high = new Float32Array(w * h), sea = new Float32Array(w * h), hard = new Float32Array(w * h);
    const at = (x, z) => {
      const i = x | 0, j = z | 0, u = x - i, v = z - j, a = i & 255, b = (j & 255) * 256, a1 = i + 1 & 255, b1 = (j + 1 & 255) * 256;
      return (noise[a + b] * (1 - u) + noise[a1 + b] * u) * (1 - v) + (noise[a + b1] * (1 - u) + noise[a1 + b1] * u) * v;
    }, step = (a, b, v) => { v = v < a ? 0 : v > b ? 1 : (v - a) / (b - a); return v * v * (3 - 2 * v); };
    const snow = m.map === "ridge" || m.map === "fjord", per = 1 / k;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const mx = i * per * 3.4, mz = j * per * 3.4, n1 = at(mx + 31, mz + 87), n2 = at(mx + 140, mz + 11);
      let u = (i + 0.5) / k - 0.5 + (n1 - 0.5) * 3 * big, v = (j + 0.5) / k - 0.5 + (n2 - 0.5) * 3 * big;
      u = u < 0 ? 0 : u > W - 1.001 ? W - 1.001 : u, v = v < 0 ? 0 : v > H - 1.001 ? H - 1.001 : v;
      const a = u | 0, b = v | 0, fu = u - a, fv = v - b, q = a + b * W, p = i + j * w;
      sea[p] = (wet[q] * (1 - fu) + wet[q + 1] * fu) * (1 - fv) + (wet[q + W] * (1 - fu) + wet[q + W + 1] * fu) * fv;
      const s = hard[p] = step(0.22, 0.62, (stone[q] * (1 - fu) + stone[q + 1] * fu) * (1 - fv) + (stone[q + W] * (1 - fu) + stone[q + W + 1] * fu) * fv);
      high[p] = 0.5 * at(mx * 0.62, mz * 0.62) + 0.16 * at(mx * 3, mz * 3) + s * (0.5 + 1.5 * (1 - Math.abs(2 * at(mx * 2.3 + 9, mz * 2.3 + 50) - 1)) * at(mx * 1.1, mz * 1.1));
    }
    const slope = 0.6 * k;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const p = i + j * w, wetness = sea[p], s = hard[p], l = i ? high[p - 1] : high[p], t = j ? high[p - w] : high[p], lift = (high[p] - l + high[p] - t) * slope, n = at(i * per * 1.5, j * per * 1.5), grain = 0.975 + 0.05 * at(i * 7, j * 7);
      let r = dark[0] + (light[0] - dark[0]) * n * 1.15, g = dark[1] + (light[1] - dark[1]) * n * 1.15, b = dark[2] + (light[2] - dark[2]) * n * 1.15, lit = 1 + lift;
      if (s > 0) {
        const cap = snow ? step(1.05, 1.5, high[p]) : 0, d = 1 - s * 0.94;
        r = r * d + (rock[0] + (246 - rock[0]) * cap) * (1 - d), g = g * d + (rock[1] + (248 - rock[1]) * cap) * (1 - d), b = b * d + (rock[2] + (246 - rock[2]) * cap) * (1 - d), lit = 1 + lift * (1 + 1.6 * s);
      }
      // A pale beach, then a dark line, then water that deepens.
      const beach = step(0.1, 0.34, wetness) * (1 - s);
      r += (shore[0] - r) * beach * 0.7, g += (shore[1] - g) * beach * 0.7, b += (shore[2] - b) * beach * 0.7;
      const w1 = step(0.4, 0.5, wetness);
      if (w1 > 0) {
        const d = step(0.5, 0.98, wetness), edge = 1 - 0.32 * step(0.4, 0.47, wetness) * (1 - step(0.5, 0.62, wetness)), glint = 0.96 + 0.09 * at(i * per * 9, j * per * 3);
        r += ((shallow[0] + (deep[0] - shallow[0]) * d) * edge * glint - r) * w1, g += ((shallow[1] + (deep[1] - shallow[1]) * d) * edge * glint - g) * w1, b += ((shallow[2] + (deep[2] - shallow[2]) * d) * edge * glint - b) * w1, lit += (1 - lit) * w1;
      }
      lit = (lit < 0.5 ? 0.5 : lit > 1.5 ? 1.5 : lit) * grain;
      const o = p * 4;
      px[o] = r * lit, px[o + 1] = g * lit, px[o + 2] = b * lit, px[o + 3] = 255;
    }
    c.width = w, c.height = h, y.putImageData(img, 0, 0);
    // Bridges, then woods as small round crowns with a shadow.
    y.lineCap = "round";
    for (let i = 0; i < grid.length; i++) if (grid[i] === 2) y.fillStyle = "#6b4526", y.fillRect((i % W) * k - 0.4, (i / W | 0) * k - 0.4, k + 0.8, k + 0.8);
    for (let i = 0; i < grid.length; i++) if (grid[i] === 2) y.fillStyle = (i / W | 0) % 2 ? "#c4935a" : "#a97a45", y.fillRect((i % W) * k + 0.3, (i / W | 0) * k, k - 0.6, k);
    const size = Math.max(1.5, 0.78 * k * Math.sqrt(big)), stamps = [0, 0.5, 1].map((v) => {
      const e = document.createElement("canvas"), d = e.width = e.height = Math.ceil(size * 4), z = e.getContext("2d"), mix = (a, b, f) => "rgb(" + a.map((q, i) => Math.round(q + (b[i] - q) * f)).join() + ")", ball = (x, q, r, f) => { z.fillStyle = f, z.beginPath(), z.arc(x, q, r, 0, 7), z.fill(); };
      ball(d / 2 + size * 0.42, d / 2 + size * 0.5, size, "#1218163d"), ball(d / 2, d / 2, size, mix(tone[2], tone[3], 0.1 + 0.3 * v)), ball(d / 2 - size * 0.24, d / 2 - size * 0.28, size * 0.62, mix(tone[2], tone[3], 0.55 + 0.4 * v));
      return e;
    });
    woods.sort((a, b) => a[1] - b[1]);
    for (const [x, z] of woods) {
      const e = stamps[(x * 7 + z * 13 | 0) % 3];
      y.drawImage(e, x * k - e.width / 2, z * k - e.width / 2);
    }
    for (const [x, z] of gold) y.fillStyle = "#4d3a16aa", y.fillRect(x * k - k * 0.5, z * k - k * 0.3, k * 1.1, k * 1.1), y.fillStyle = "#f3cb58", y.fillRect(x * k - k * 0.5, z * k - k * 0.5, k * 0.9, k * 0.9);
    // Light falls from the upper left; the rim is worn dark.
    const v = y.createRadialGradient(w * 0.46, h * 0.44, Math.min(w, h) * 0.34, w / 2, h / 2, Math.hypot(w, h) * 0.56);
    v.addColorStop(0, "#1a160a00"), v.addColorStop(1, "#120f0a80"), y.fillStyle = v, y.fillRect(0, 0, w, h);
    const unit = full ? Math.min(w, h * 1.4) / 26 : wide / 13, glyph = (d, x, z, s, fill, rim, line = 5) => {
      y.save(), y.translate(x * k - s / 2, z * k - s / 2), y.scale(s / 24, s / 24), y.lineJoin = "round", y.lineWidth = line, y.strokeStyle = rim;
      const path = new Path2D(d);
      y.stroke(path), y.fillStyle = fill, y.fill(path), y.restore();
    };
    if (full) for (const s of sites) glyph(gwPlaces.town, s.x, s.z, unit * 1.05, "#fff1cf", "#241a10");
    if (m.road && m.fronts !== false) for (const [x, z, kind] of m.crossings ? crossSites : [[32, 96, 0], [160, 96, 1], [96, 96, 2]]) {
      const r = unit * (full ? 0.5 : 0.62);
      y.beginPath(), y.arc(x * k, z * k, r + 2, 0, 7), y.fillStyle = "#1a140c", y.fill(), y.beginPath(), y.arc(x * k, z * k, r, 0, 7), y.fillStyle = frCamps[kind][1], y.fill();
    }
    if (full) for (const q of seats) {
      const r = unit * (q.id ? 0.82 : 1), x = q.home.x * k, z = q.home.z * k;
      y.beginPath(), y.arc(x, z, r + unit * 0.2, 0, 7), y.fillStyle = "#0d1518", y.fill(), y.beginPath(), y.arc(x, z, r + unit * 0.09, 0, 7), y.fillStyle = q.id ? q.alliance ? "#caa982" : "#a7f0d2" : "#ffe3a0", y.fill(), y.beginPath(), y.arc(x, z, r, 0, 7), y.fillStyle = q.color, y.fill();
      glyph(gwPlaces.hall, q.home.x, q.home.z, r * 1.15, "#fff6df", "#0d151877", 4);
    }
    return c;
  }
  var frCamps = [["Mines", "#ffd157"], ["For hire", "#ff9263"], ["Trade", "#7dffef"]];
  // Small pictures of a land show the ground only, so they never change while the war is being set up.
  function frThumb(land) {
    return land === "roads" ? { map: "river", players: 2, alliances: 2, road: 400, fronts: true } : land === "cross" ? { map: "river", players: 6, alliances: 2, road: 400, fronts: true, crossings: true } : { map: land, players: 2, alliances: 2 };
  }
  function frChart(key, m, wide, full) {
    const cache = frUi.charts;
    if (cache.has(key)) return cache.get(key);
    const c = frPaint(m, wide, full);
    cache.size > 40 && cache.delete([...cache.keys()].find((q) => q[0] === "f")), cache.set(key, c);
    return c;
  }
  // Fills every canvas[data-chart] on the page. New pictures are painted one per frame, so a click never waits for them.
  function frHang(app) {
    frUi.queue = [];
    for (const c of Bt("modal").querySelectorAll("canvas[data-chart]")) {
      const full = c.dataset.chart === "full", m = full ? { ...app.hud.newOpts } : frThumb(c.dataset.chart), z = frZoom() * Math.min(2, devicePixelRatio || 1), tall = full && !m.road && m.players >= 5;
      const wide = full ? Math.min(tall ? 460 : 900, Math.round((tall ? 236 : 462) * z)) : Math.round(130 * z), key = full ? ["f", wide, m.map, m.players, m.alliances, m.worldSize || "", m.road || "", m.crossings ? 1 : "", m.fronts === false ? 0 : 1, m.seed].join("/") : "t/" + wide + "/" + c.dataset.chart;
      if (c.frKey === key) continue;
      const job = () => {
        const from = frChart(key, m, wide, full);
        c.width = from.width, c.height = from.height, c.getContext("2d").drawImage(from, 0, 0), c.frKey = key, c.classList.add("frDone");
      };
      frUi.charts.has(key) ? job() : full ? frUi.queue.unshift(job) : frUi.queue.push(job);
    }
    // While the player reads about realms, the small maps of the next step are painted.
    if (app.hud.modal === "new" && !frUi.step) for (const k of [...Object.keys(Wn), "roads", "cross"]) {
      const wide = Math.round(130 * frZoom() * Math.min(2, devicePixelRatio || 1)), key = "t/" + wide + "/" + k;
      frUi.charts.has(key) || frUi.queue.push(() => frChart(key, frThumb(k), wide, false));
    }
  }

  // ----- 6. Pages: draw by patching, so nothing blinks and the keyboard keeps its place -----
  function frMorph(from, to) {
    const a = [...from.childNodes], b = [...to.childNodes];
    for (let i = 0; i < b.length; i++) {
      const o = a[i], n = b[i];
      if (!o) from.append(n);
      else if (o.nodeName !== n.nodeName || o.nodeType === 1 && o.dataset.k !== n.dataset.k) o.replaceWith(n);
      else if (o.nodeType !== 1) o.data !== n.data && (o.data = n.data);
      else if (!o.isEqualNode(n)) {
        const canvas = o.nodeName === "CANVAS";
        for (const q of [...o.attributes]) n.hasAttribute(q.name) || canvas && /width|height|class/.test(q.name) || o.removeAttribute(q.name);
        for (const q of n.attributes) o.getAttribute(q.name) !== q.value && !(canvas && q.name === "class") && o.setAttribute(q.name, q.value);
        canvas || frMorph(o, n);
        if (o.nodeName === "SELECT") o.value = n.value;
        else if (o.nodeName === "INPUT" && o.type !== "file" && o !== document.activeElement) o.value = n.value, o.checked = n.checked;
      }
    }
    for (let i = b.length; i < a.length; i++) a[i].remove();
  }
  // The size of the pages on screen. They fill a small window, grow with a large one and follow the interface size (--huZ, set by the HUD).
  var frWide = () => parseFloat(document.documentElement.style.getPropertyValue("--huZ")) || 1;
  var frZoom = () => {
    const w = innerWidth, h = innerHeight, fit = Math.min(w / 1200, h / 690);
    return fit < 1 ? Math.max(0.8, fit) : Math.min(fit, Math.max(1, frWide(), Math.min(1.65, w / 1560, h / 880)));
  };
  function frPage(app, name, el) {
    const page = frPages[name](app), t = document.createElement("template"), was = el.querySelector(".frWin")?.dataset.page;
    t.innerHTML = `<div class="window frWin" data-page="${page.page || name}" data-k="${page.page || name}" role="dialog" aria-modal="true" aria-label="${page.title}" style="--w:${page.w || 900};${page.h ? `height:min(${page.h}px,calc(96vh/var(--frZ,1)))` : ""}"><header class="frTop">${page.crest || ""}<div><h2>${page.title}</h2>${page.sub ? `<p>${page.sub}</p>` : ""}</div>${page.head || ""}<button class="frX" data-act="frBack" aria-label="Close" data-tip="Close \u00b7 Esc">${De("X", 20)}</button></header>${frUi.warn && frUi.warn !== "keep" ? `<p class="frWarn" role="alert">${De("TriangleAlert", 16)}${frUi.warn}</p>` : ""}${page.html}${page.foot ? `<footer class="frFoot">${page.foot}</footer>` : ""}</div>`;
    el._html = "", frMorph(el, t.content), app.hud.modal = name;
    frHang(app);
    if (was !== (page.page || name)) (el.querySelector("[data-first]") || el.querySelector(".prime:not(:disabled)") || el.querySelector("button"))?.focus({ preventScroll: true });
    return true;
  }
  // A warning belongs on the page the player is looking at.
  function frTell(app, text) {
    const page = Bt("modal").querySelector(".frWin");
    if (!page) return app.warn(text);
    frUi.warn = text, app.audio.play("error"), app.hud.dialog(app.hud.modal, true);
  }
  var frBtn = (act, icon, text, cls = "second", more = "") => `<button class="${cls}" data-act="${act}"${more}>${icon ? De(icon, 17) : ""}<span>${text}</span></button>`;

  // ----- 7. Input -----
  // The veil takes every key while a world is being built. The title and the pages take them before the battlefield can.
  function frKeys(app, e) {
    if (frUi.busy) return e.preventDefault(), e.stopImmediatePropagation();
    const modal = Bt("modal"), page = modal.hidden ? null : modal.querySelector(".frWin");
    if (!page && !frUi.on) return;
    if (e.ctrlKey || e.altKey || e.metaKey || /^F\d/.test(e.key)) return e.stopImmediatePropagation();
    app.audio.unlock();
    const at = document.activeElement, typing = at?.matches?.("select,input:not([type=button])");
    if (!page && !modal.hidden) {
      // An older page opened from the title: only Esc is ours.
      if (e.key === "Escape") e.preventDefault(), e.stopImmediatePropagation(), frBack(app);
      return;
    }
    e.stopImmediatePropagation();
    if (e.key === "Escape") return e.preventDefault(), page && frBack(app);
    if (typing && e.key !== "Enter") return;
    const way = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key] || !typing && { KeyS: [0, 1], KeyW: [0, -1], KeyA: [-1, 0], KeyD: [1, 0] }[e.code], root = page || Bt("frTitle");
    if (way) e.preventDefault(), frStep(root, at, way);
    else if (e.key === "Enter" && (typing || !root.contains(at))) e.preventDefault(), page && page.querySelector(".prime:not(:disabled)")?.click();
    else if (e.key === "Tab") {
      const all = frReach(root), i = all.indexOf(at);
      e.preventDefault(), all.length && all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
    }
  }
  var frReach = (root) => [...root.querySelectorAll("button:not(:disabled),select,input:not([type=file]),a[href]")].filter((b) => b.offsetWidth && b.tabIndex >= 0);
  // Arrow keys go to the nearest thing in that direction.
  function frStep(root, at, [dx, dy]) {
    const all = frReach(root);
    if (!root.contains(at) || at === root) return all[0]?.focus();
    const a = at.getBoundingClientRect(), ax = (a.left + a.right) / 2, ay = (a.top + a.bottom) / 2;
    let best = null, low = 1 / 0;
    for (const b of all) if (b !== at) {
      const r = b.getBoundingClientRect(), gx = Math.max(r.left - a.right, a.left - r.right, 0), gy = Math.max(r.top - a.bottom, a.top - r.bottom, 0), cx = (r.left + r.right) / 2 - ax, cy = (r.top + r.bottom) / 2 - ay;
      if (dx ? cx * dx <= 2 || gx === 0 : cy * dy <= 2 || gy === 0) continue;
      const score = dx ? gx + gy * 4 + Math.abs(cy) * 0.12 : gy + gx * 4 + Math.abs(cx) * 0.12;
      score < low && (low = score, best = b);
    }
    best?.focus();
  }
  function frListen(app) {
    const modal = Bt("modal");
    window.addEventListener("keydown", (e) => frKeys(app, e), true);
    window.addEventListener("resize", () => requestAnimationFrame(() => frScale(app)));
    const mine = (e) => e.target.closest?.(".frWin");
    modal.addEventListener("click", (e) => {
      const b = mine(e) && e.target.closest("button[data-act]");
      if (!mine(e)) return;
      e.stopPropagation(), b && !b.disabled && (app.hud.hideTip(), app.act(b.dataset.act, e));
    });
    const change = (e) => {
      if (!mine(e)) return;
      e.stopPropagation();
      const el = e.target;
      frChange(app, el, e.type) || e.type === "input" && el.type !== "range" || (app.hud.change(el), frScale(app));
      el.isConnected && el.type !== "file" && el.focus({ preventScroll: true });
    };
    modal.addEventListener("change", change), modal.addEventListener("input", (e) => { mine(e) && (e.target.type === "range" || e.target.id === "frSeed" ? change(e) : e.stopPropagation()); });
    // On the title, passing remarks stay quiet. Warnings and save messages still show.
    const note = app.hud.notice;
    app.hud.notice = function (text, icon, alert) {
      if (frUi.on && !["TriangleAlert", "Save", "Upload", "Download"].includes(icon)) return;
      return note.call(this, text, icon, alert);
    };
  }
  function frScale(app) {
    const z = frZoom();
    document.documentElement.style.setProperty("--frZ", z.toFixed(3));
    app.hud.modal && Bt("modal").querySelector(".frWin") && frHang(app);
  }
  // Pages remember where they were opened from, so Esc goes one step back.
  function frOpen(app, name) {
    const hud = app.hud, was = hud.modal;
    frUi.warn = "";
    frUi.on && !was && (frUi.last = document.activeElement?.dataset?.act);
    frUi.trail = was && was !== name ? [...(frUi.trail || []).filter((q) => q !== was && q !== name), was] : was ? frUi.trail : [];
    app.cancel(false), hud.dialog(name);
  }
  function frBack(app) {
    const to = (frUi.trail || []).pop() || "";
    frUi.warn = "", app.hud.dialog(to), to || frUi.on && frHome(app);
  }
  // The title takes the focus back where it was left.
  function frHome(app) {
    frFace(app, false), (Bt("frNav").querySelector(`[data-act="${frUi.last}"]`) || Bt("frNav").firstElementChild).focus({ preventScroll: true });
  }

  // ----- 8. Hooks -----
  var frPages = {};
  gwOn("front", {
    install(app) {
      frUi.app = app, frDress(app), frListen(app);
    },
    loaded(app) {
      frUi.trail = [], frUi.queue = [], frUi.ready = frUi.over = false, frUi.warn = "", frUi.gap = 4, frUi.asked = 0;
      frUi.hint && (frUi.hint.el.remove(), frUi.hint = null, Bt("steward").classList.remove("frAide"));
      app.game.frScene ? frShow(app) : frHide(app);
    },
    frame(app, dt) {
      frUi.on && (frDrift(app, dt), frHush(app));
      const job = frUi.queue.shift();
      job && job();
      frUi.on || (frHintTick(app, dt), app.game.winner === null || app.game.trial || frUi.over || (frUi.over = true, Tb("ended", j0("auto")?.saved || 0)));
    },
    news(app, e) {
      return app.game.frScene && (!!e.text || ["age", "alarm", "tech", "complete", "word", "victory", "defeat"].includes(e.name));
    },
    dialog(hud, name, el) {
      return Object.hasOwn(frPages, name) && frPage(hud.app, name, el);
    },
    act(app, name, a, b, event) {
      return frUi.busy || (Object.hasOwn(frActs, name) ? (["sound"].includes(name) || app.audio.play("click", 0, 0.49), frActs[name](app, a, b, event) !== false) : false);
    },
  });
  // The clash is heard from far away.
  function frHush(app) {
    const e = app.audio.effects;
    e && !e.frLow && (e.frLow = true, e.gain.setTargetAtTime(0.3, app.audio.ctx.currentTime, 0.1));
  }
  var frActs = {
    continue: (app, slot) => frLoad(app, slot),
    load: (app, slot) => frLoad(app, slot),
    settings: (app) => frOpen(app, "menu"),
    title: (app) => frLeave(app),
    close: (app) => { frUi.warn = "", app.hud.dialog(""), frUi.on && frHome(app); },
    frBack: (app) => frBack(app),
    sound(app) {
      if (!frUi.on) return false;
      app.muted = !app.muted, !app.muted && !app.master && (app.master = 0.65), app.soundSettings(), frFace(app, false);
    },
  };
  for (const name of ["new", "battles", "loads", "guide", "menu", "audioCredits"]) frActs[name] = (app) => app.game.trial && !app.game.frScene && name === "menu" ? frOpen(app, "ford") : frOpen(app, name);

  // ----- 9. New war -----
  var frRealms = {
    vale: "Patient builders with the longest bows.",
    fjord: "Shields that hold, axes that do not wait.",
    dune: "Fast riders, gone before the answer comes.",
    jade: "Scholars and engineers. New ideas arrive early.",
    japan: "Quick feet, quick blades, no patience for walls.",
    france: "The heaviest charge in the world.",
    spain: "Gunpowder, steady hands and the gold to pay for both.",
    rome: "Old, careful and very hard to break.",
  };
  var frLevels = {
    peace: ["Peaceful", "Rivals build and defend. They never march on you."],
    easy: ["Relaxed", "Rivals think slowly, scout little and send small armies."],
    normal: ["Standard", "Rivals scout, pick their fights and pull back when they must."],
    hard: ["Veteran", "Rivals think fast, raid your fields and return with the right troops."],
  };
  var frSizes = {
    classic: ["Classic", "Close neighbours", "About 30 minutes"],
    large: ["Large", "Three times the land", "45 minutes to an hour"],
    grand: ["Grand", "Five times the land", "An hour and more"],
  };
  var frPresets = {
    duel: ["Duel", "You against one rival, close by", 2, 2, "classic"],
    classic: ["Classic war", "Two against two on the classic map", 4, 2, "classic"],
    grand: ["Grand war", "Two against two over a wide country", 4, 2, "large"],
    kings: ["Eight kings", "Every realm for itself on the largest map", 8, 8, "grand"],
  };
  // Checks a remembered choice and fills the gaps. Without one: two against two on a large map.
  function frClean(o) {
    const has = (list, v) => typeof v === "string" && Object.hasOwn(list, v), n = o?.players, m = { faction: has(Ht, o?.faction) ? o.faction : "vale", map: has(Wn, o?.map) ? o.map : "river", mode: has(Ua, o?.mode) ? o.mode : "normal", war: 1 };
    m.players = Number.isInteger(n) && n >= 2 && n <= 8 ? n : 4;
    m.alliances = [2, 3, 4, m.players].includes(o?.alliances) && o.alliances <= m.players ? o.alliances : 2;
    if (o?.road === 400 || o?.road === 500) {
      m.map = "river", m.road = o.road, m.fronts = o.fronts !== false;
      if (o.crossings && [4, 5, 6].includes(m.players)) m.crossings = m.fronts = true, Object.hasOwn(crossTeams(m.players), m.alliances) || (m.alliances = 2);
      else m.players = m.alliances = 2;
    } else if (!o || has(worldSizes, o.worldSize)) m.worldSize = o?.worldSize || "large";
    m.enemy = has(Ht, o?.enemy) ? o.enemy : m.faction === "fjord" ? "vale" : "fjord";
    Array.isArray(o?.realms) && (m.realms = o.realms.slice(0, m.players).map((r) => has(Ht, r) ? r : "vale"), m.realms[0] = m.faction, m.realms.length > 1 && (m.enemy = m.realms[1]));
    m.seed = frDice();
    return m;
  }
  var frDice = () => 1 + Math.floor(Math.random() * 99999);
  var frSizeOf = (m) => m.worldSize || "classic";
  var frPresetOf = (m) => m.road ? "" : Object.keys(frPresets).find((k) => frPresets[k][2] === m.players && frPresets[k][3] === m.alliances && frPresets[k][4] === frSizeOf(m)) || "";
  function frFoes(m) {
    const seats = mo(m), allies = seats.filter((s) => s.id && !s.alliance).length, foes = seats.length - 1 - allies, n = (v, w) => ["no", "one", "two", "three", "four", "five", "six", "seven"][v] + " " + w + (v === 1 ? "" : "s");
    return m.alliances === m.players && m.players > 2 ? "You against " + n(foes, "rival") + ", every realm for itself" : "You" + (allies ? " and " + (allies === 1 ? "one ally" : ["two", "three"][allies - 2] + " allies") : "") + " against " + n(foes, "rival");
  }
  function frLength(m) {
    if (m.road) return m.crossings ? "A long war" : "A long duel";
    const base = frSizes[frSizeOf(m)][2];
    return m.players >= 5 ? (frSizeOf(m) === "classic" ? "Longer than 30 minutes" : frSizeOf(m) === "large" ? "An hour and more" : "Well over an hour") : base;
  }
  function frSetup(app) {
    const hud = app.hud;
    if (!frUi.ready) frUi.ready = true, hud.newOpts = frClean(j0("lastwar")), frUi.step = 0, frUi.tree = false, frUi.size = hud.newOpts.worldSize || "classic", frUi.warn = "";
    const m = hud.newOpts;
    m.war = 1, m.seed ??= frDice();
    return m;
  }
  frPages.new = (app) => {
    const m = frSetup(app), x = Ht[m.faction], step = frUi.step, on = frPresetOf(m), land = frLand(m), side = [["Your realm", x.name], ["Battlefield", land + (m.road ? ", " + m.road + " strong" : ", " + frSizes[frSizeOf(m)][0].toLowerCase())], ["Rivals", frVersus(m) + ", " + frLevels[m.mode][0].toLowerCase()]];
    const warn = frUi.warn === "keep" ? `<span class="frWarn">${De("TriangleAlert", 16)}This browser has no room to keep your last war as well. Save it to a file, or begin without it.</span>` : "";
    return {
      title: "New war", w: 1184, h: 668,
      head: `<div class="frChips" role="group" aria-label="Ready made wars">${Tt(Object.entries(frPresets), ([k, p]) => `<button data-act="frPreset:${k}" aria-pressed="${on === k}" data-tip="${p[0]}|${p[1]}. ${frLength({ players: p[2], worldSize: p[4] === "classic" ? void 0 : p[4] })}.">${p[0]}</button>`)}</div>`,
      html: `<nav class="frTabs" aria-label="Steps">${Tt(side, ([name, value]) => { const i = side.findIndex((q) => q[0] === name); return `<button data-act="frStep:${i}" aria-current="${step === i ? "step" : "false"}"><i>${["I", "II", "III"][i]}</i><span><small>${name}</small><b>${value}</b></span></button>`; })}</nav>
        <div class="frBody frStep${step}" data-k="${step}${frUi.tree && !step ? "t" : ""}">${[frStepRealm, frStepLand, frStepFoes][step](app, m)}</div>`,
      foot: `<p class="frSum">${warn || `<b>${frFoes(m)}</b><span>${land}. ${frLength(m)}.</span>`}</p>` + (frUi.warn === "keep" ? frBtn("frExport:auto", "Download", "Save to a file") + frBtn("frBegin:anyway", "Flag", "Begin anyway", "prime") : (step ? frBtn("frStep:" + (step - 1), "ArrowLeft", "Back") : "") + (step < 2 ? frBtn("frStep:" + (step + 1), "", "Next") : "") + frBtn("start", "Flag", "Begin war", "prime")),
    };
  };
  var frLines2 = (text) => text.split(/(?<=\.)\s+/).filter(Boolean);
  function frStepRealm(app, m) {
    const x = Ht[m.faction];
    const picks = `<div class="frPicks" role="group" aria-label="Realms">${Tt(Object.entries(Ht), ([k, v]) => `<button data-act="realm:${k}" aria-pressed="${k === m.faction}" aria-label="${v.name}" ${k === m.faction ? "data-first" : ""}><i class="headshot ${k}"></i><b>${v.short}</b></button>`)}</div>`;
    const plate = `<figure class="frPlate" style="--realm:${x.tint}"><i class="headshot ${m.faction}" data-k="${m.faction}"></i><figcaption>${nr(m.faction)}<div><h3>${x.name}</h3><p>${frRealms[m.faction]}</p></div></figcaption></figure>`;
    if (frUi.tree) return plate + `<div class="frRight">${frRoster(m.faction)}</div>`;
    return plate + `<div class="frRight">${picks}<div class="frStory">
        <section><h4>What they do better</h4><ul class="frList">${Tt(frLines2(x.perk), (p) => `<li>${p}</li>`)}</ul>
          <h4>From the Castle Age</h4><p class="frGift">${De("Crown", 16)}<span><b>${x.mastery}.</b> ${x.effect}</span></p>
          <p class="frLess">Never learns ${x.bannedTech.map((t) => Pi[t].name).join(", ").replace(/, ([^,]*)$/, " or $1")}.</p>
        </section>
        <section><h4>Only they can train</h4><div class="frPair">${Tt(x.unique, (k) => { const u = te[k]; return `<article>${app.hud.portrait(k, { id: 0, faction: m.faction, age: u.age })}<div><b>${troopLabel(m.faction, k)}</b><small>${gwGlyph(gwRole(k), 14)}${gwRoles[gwRole(k)].name}, ${Ti[u.age]}</small><p>${u.about}</p></div></article>`; })}</div>
          <button class="frLink" data-act="frTree">${De("BookOpen", 15)}All units and research</button></section>
      </div></div>`;
  }
  function frRoster(realm) {
    const x = Ht[realm];
    return `<div class="frRoster"><header><h4>${x.name}: units and research</h4><button class="frLink" data-act="frTree">${De("ArrowLeft", 15)}Back to the realms</button></header><div class="treeAges">${Tt([1, 2, 3, 4], (age) => {
      const units = Object.values(te).filter((u) => u.age === age && hs(u, realm)), techs = Object.values(Pi).filter((t) => t.age === age && es(realm, t.key));
      return `<div><h3>${Ti[age]}</h3>${Tt(["hall", "barracks", "range", "stable", "workshop", "abbey"], (site) => {
        const at = units.filter((u) => u.site === site);
        return at.length ? `<section><b>${Me[site].name}</b><p>${at.map((u) => u.faction ? "<strong>" + troopLabel(realm, u.key) + "</strong>" : troopLabel(realm, u.key)).join(", ")}</p></section>` : "";
      })}${age > 1 ? lcTree(realm, age) : ""}${techs.length ? `<section class="treeTech"><b>Research</b><p>${techs.map((t) => t.name).join(", ")}</p></section>` : ""}</div>`;
    })}</div></div>`;
  }
  function frStepLand(app, m) {
    const cur = m.road ? m.crossings ? "cross" : "roads" : m.map, tall = !m.road && m.players >= 5;
    const lands = [...Object.keys(Wn).map((k) => [k, Wn[k].name]), ["roads", "Two Roads"], ["cross", "Nine Crossings"]];
    const about = cur === "cross" ? "A river with nine crossings, gold mines and troops for hire. Four to six realms." : cur === "roads" ? "Two roads, seven crossings and two very large armies. A duel." : Wn[m.map].about;
    const card = (act, now, a, b, c = "") => `<button data-act="${act}" aria-pressed="${now}"><b>${a}</b><span>${b}</span>${c ? `<small>${c}</small>` : ""}</button>`;
    const sizes = m.road ? card("frRoad:400", m.road === 400, "400 strong", "For each realm, towns included") + card("frRoad:500", m.road === 500, "500 strong", "The largest armies in the game") + (m.crossings ? "" : card("frCamps", m.fronts, m.fronts ? "Camps on" : "Camps off", "Gold mine, hired soldiers, trading house")) : Tt(Object.entries(frSizes), ([k, s]) => card("frSize:" + k, frSizeOf(m) === k, s[0], s[1], frLength({ players: m.players, worldSize: k === "classic" ? void 0 : k })));
    const key = m.road && m.fronts ? `<span>${frCamps.map(([n, c]) => `<i style="--dot:${c}"></i>${n}`).join("</span><span>")}</span>` : "";
    const towns = m.road ? 8 : m.players >= 5 ? 8 : m.players === 3 ? 3 : 4;
    return `<div class="frMap${tall ? " tall" : ""}"><canvas data-chart="full" aria-label="${frLand(m)}"></canvas><p class="frKey"><span>${gwGlyph("hall", 14)}Capitals</span><span>${gwGlyph("town", 14)}${m.crossings || m.players >= 5 || !m.road ? towns + " towns" : "Towns"}</span>${key}</p></div>
      <div class="frRight"><div class="frLands" role="group" aria-label="Battlefields">${Tt(lands, ([k, name]) => `<button data-act="frLand:${k}" aria-pressed="${k === cur}" ${k === cur ? "data-first" : ""}><canvas data-chart="${k}" aria-hidden="true"></canvas><b>${name}</b></button>`)}</div>
      <p class="frAbout">${about}</p>
      <div class="frSizes" role="group" aria-label="${m.road ? "Armies" : "Size"}">${sizes}</div>
      <div class="frSeedRow"><label for="frSeed">Map seed</label><input id="frSeed" inputmode="numeric" maxlength="9" autocomplete="off" spellcheck="false" value="${m.seed}"><button class="second" data-act="frDice" aria-label="New random land" data-tip="A new random land">${De("RotateCw", 16)}</button><small>The same number always gives the same woods and gold.</small></div></div>`;
  }
  function frStepFoes(app, m) {
    const plans = m.crossings ? [[4, 2, "2 vs 2"], [5, 2, "3 vs 2"], [6, 2, "3 vs 3"], [6, 3, "Three pairs"], [m.players, m.players, "Free for all"]] : [[2, 2, "1 vs 1"], [4, 2, "2 vs 2"], [6, 2, "3 vs 3"], [8, 2, "4 vs 4"], [8, 4, "Four pairs"], [8, 8, "Free for all"]];
    const counts = m.crossings ? [4, 5, 6] : [2, 3, 4, 5, 6, 7, 8], sides = m.crossings ? Object.keys(crossTeams(m.players)).map(Number) : [...new Set([2, 3, 4, m.players])].filter((n) => n <= m.players);
    const seats = mo(m), free = m.alliances === m.players && m.players > 2;
    const most = Math.max(...Array.from({ length: m.alliances }, (_, a) => seats.filter((s) => s.alliance === a).length)), names = Object.fromEntries(Object.entries(Ht).map(([k, x]) => [k, m.alliances > 2 ? x.short : x.name]));
    const seat = (s) => `<label class="frSeat" style="--team:${s.color}"><i class="headshot ${s.faction}"></i><span>${gwGlyph("hall", 15)}${s.id ? `<select id="${s.id === 1 ? "enemy" : "seat-" + s.id}" aria-label="Realm of player ${s.id + 1}">${sr(names, s.faction)}</select>` : `<b>${names[s.faction]}</b>`}</span></label>`;
    const group = (a) => { const men = seats.filter((s) => s.alliance === a); return `<section class="${a ? "" : "mine"}"><h4>${free ? a ? "Rival" : "You" : a === 0 ? men.length > 1 ? "Your side" : "You" : m.alliances === 2 ? men.length > 1 ? "Rivals" : "Rival" : "Side " + (a + 1)}</h4>${Tt(men, seat)}</section>`; };
    return `<div class="frFoes"><h4>Who fights whom</h4><div class="frChips wide" role="group" aria-label="Sides">${Tt(plans, ([p, a, t]) => `<button data-act="layout:${p}x${a}" aria-pressed="${m.players === p && m.alliances === a}" ${m.players === p && m.alliances === a ? "data-first" : ""}>${t}</button>`)}</div>
        <div class="frOwn"><label>Realms<select id="players">${sr(Object.fromEntries(counts.map((n) => [n, n])), String(m.players))}</select></label><label>Sides<select id="alliances">${sr(Object.fromEntries(sides.map((n) => [n, n])), String(m.alliances))}</select></label><small>${m.road && !m.crossings ? "Two Roads is a duel. With more realms the war moves to Silverwater." : m.crossings ? "Nine Crossings is made for four to six realms." : "Allies share sight and never fight you."}</small></div>
        <div class="frSides s${Math.min(5, m.alliances)}" style="--seat:${m.alliances > 2 ? 62 : [0, 128, 104, 78, 58][most]}px">${group(0)}${m.alliances === 2 ? `<i class="frVs">${De("Swords", 22)}</i>` : ""}${Tt(Array.from({ length: m.alliances - 1 }, (_, a) => a + 1), group)}</div></div>
      <div class="frHow"><h4>How well rivals think</h4><div class="frLevels" role="group" aria-label="Difficulty">${Tt(Object.keys(frLevels), (k) => `<button data-act="frMode:${k}" aria-pressed="${m.mode === k}"><b>${frLevels[k][0]}</b><span>${frLevels[k][1]}</span></button>`)}</div>
        <p class="frFair">${De("ShieldCheck", 16)}<span>Rivals play by your rules at every level. The Royal Steward always serves you at full strength.</span></p></div>`;
  }
  function frBegin(app, anyway) {
    const hud = app.hud, m = { ...hud.newOpts, height: void 0, war: 1 };
    if (!anyway && !frKeep(app)) return frUi.warn = "keep", hud.dialog("new", true);
    frUi.warn = "", Tb("lastwar", { ...m, seed: 0 });
    frGo(app, "Raising the banners in " + frLand(m), () => {
      const g = new Bs(m);
      app.loadGame(null, g), app.audio.play("horn"), app.saveGame("auto"), hud.notice(Ht[m.faction].name + " \u00b7 " + frLand(m), "Crown");
    });
  }
  Object.assign(frActs, {
    start: (app) => app.hud.modal === "new" || app.hud.newOpts ? frBegin(app) : false,
    frBegin: (app) => frBegin(app, true),
    frStep: (app, i) => { frUi.step = +i, frUi.warn = "", app.hud.dialog("new", true), Bt("modal").querySelector(i === "2" ? ".prime" : "[data-first]")?.focus({ preventScroll: true }); },
    frTree: (app) => { frUi.tree = !frUi.tree, app.hud.dialog("new", true); },
    frPreset(app, k) {
      const m = app.hud.newOpts, p = frPresets[k];
      if (m.road) delete m.road, delete m.crossings, delete m.fronts;
      m.players !== p[2] && (m.realms = void 0), m.players = p[2], m.alliances = p[3], frSized(m, p[4]), app.hud.dialog("new", true);
    },
    frLand(app, k) {
      const m = app.hud.newOpts;
      if (k === "roads" || k === "cross") return m.road && !m.crossings === (k === "roads") ? void 0 : roadSetup(app.hud, (k === "cross" ? "c" : "") + (m.road || 400));
      if (m.road) delete m.road, delete m.crossings, delete m.fronts, frSized(m, frUi.size);
      m.map = k, app.hud.dialog("new", true);
    },
    frSize(app, k) { frSized(app.hud.newOpts, k), app.hud.dialog("new", true); },
    frRoad(app, n) { app.hud.newOpts.road = +n, app.hud.dialog("new", true); },
    frCamps(app) { app.hud.newOpts.fronts = !app.hud.newOpts.fronts, app.hud.dialog("new", true); },
    frMode(app, k) { app.hud.newOpts.mode = k, app.hud.dialog("new", true); },
    frDice(app) { app.hud.newOpts.seed = frDice(), app.hud.dialog("new", true); },
  });
  function frSized(m, k) {
    frUi.size = k, k === "classic" ? delete m.worldSize : m.worldSize = k, delete m.height;
  }
  function frChange(app, el, type) {
    const hud = app.hud;
    if (el.id === "frSeed") {
      const v = el.value.replace(/\D/g, "").slice(0, 9);
      el.value !== v && (el.value = v);
      clearTimeout(frUi.typing);
      const set = () => { hud.modal === "new" && (hud.newOpts.seed = +v || frDice(), type === "change" && (el.value = hud.newOpts.seed), hud.dialog("new", true)); };
      return type === "change" ? set() : v && (frUi.typing = setTimeout(set, 450)), true;
    }
    if (el.id === "savefile") return el.files[0] && frImport(app, el.files[0]), true;
    if (["master", "music"].includes(el.id)) return hud.change(el), el.closest(".frLine")?.style.setProperty("--v", el.value + "%"), el.closest(".frLine")?.querySelector("output")?.replaceChildren(el.value === "0" ? "Off" : el.value + "%"), true;
    return false;
  }

  // ----- 10. Menu and settings -----
  var frLine = (name, control, about = "", more = "") => `<div class="frLine" ${more}><span><b>${name}</b>${about ? `<small>${about}</small>` : ""}</span>${control}</div>`;
  var frSwitch = (act, on, name) => `<button class="switch ${on ? "on" : ""}" role="switch" aria-checked="${!!on}" aria-label="${name}" data-act="${act}"></button>`;
  // Rows from other modules: gwOn("key", { settings(app, row) { return row("Name", frSwitch("myAct", on, "Name"), "One plain sentence."); } })
  function frExtra(app) {
    let html = "";
    for (const m of gwHooks.settings || []) try { html += m.settings(app, frLine) || ""; } catch (error) { gwFail(error, m, "settings"); }
    if (typeof tmSettings === "function" && !(gwHooks.settings || []).some((m) => m.key === "theatre")) try { html += tmSettings(app) || ""; } catch {}
    return html;
  }
  var frStatus = (g) => Ti[g.me.age] + ", " + frMinutes(g.time).replace(" in", " into the war") + ". " + frLand(g.options) + ", " + frVersus(g.options) + ".";
  frPages.menu = (app) => {
    const g = app.game, title = frUi.on, v = app.view.quality, vol = (id, name, val) => frLine(name, `<input id="${id}" type="range" min="0" max="100" value="${val}" aria-label="${name}"><output>${val ? val + "%" : "Off"}</output>`, "", `style="--v:${val}%"`);
    const looks = [["0", "Light", "No shadows. For older computers."], ["1", "Balanced", "Shadows and a clear picture."], ["2", "Rich", "The sharpest picture. Wants a strong graphics card."]];
    const extra = frExtra(app);
    const set = `<div class="frSet"><section><h4>Sound</h4>${frLine("Sound", frSwitch("frSound", !app.muted, "Sound"))}${vol("master", "Volume", app.muted ? 0 : Math.round(app.master * 100))}${vol("music", "Music", Math.round(app.music * 100))}</section>
      <section><h4>Picture</h4><div class="frLooks" role="group" aria-label="Picture quality">${Tt(looks, ([k, n, t]) => `<button data-act="frLook:${k}" aria-pressed="${String(v) === k}"><b>${n}</b><span>${t}</span></button>`)}</div>${frLine("Full screen", frSwitch("frFull", !!document.fullscreenElement, "Full screen"))}</section>
      <section class="frMore"><h4>Help and view</h4>${frLine("First steps", frSwitch("frHints", !frTold().off, "First steps"), "Three short hints in your next war.")}${extra}</section></div>`;
    const row = (act, icon, name, about, cls = "") => `<button data-act="${act}" class="${cls}">${De(icon, 18)}<span><b>${name}</b><small>${about}</small></span></button>`;
    if (title) return { title: "Settings", w: 880, html: set, foot: `<p class="frSum"><button class="frLink" data-act="audioCredits">Sound credits</button></p>` + frBtn("frBack", "Check", "Done", "prime") };
    const last = frSave("manual");
    return {
      title: g.winner === null ? "The war is paused" : "The war is over", sub: frStatus(g), crest: nr(g.me.faction), w: 1080,
      html: `<div class="frMenu"><nav class="frActs">${g.winner === null ? row("close", "Play", "Return to the war", "Esc", "prime") : row("close", "Eye", "Look at the field", "Esc", "prime")}${g.winner === null ? row("save", "Save", "Save", last ? "Last saved " + frAgo(last.at) : "Keep this moment") : ""}${row("loads", "History", "Load", "Go back to a saved war")}${row("new", "Flag", "New war", g.winner === null ? "This one is kept as your earlier war" : "Choose your realm and your rivals")}${row("battles", "Swords", "Battles", "Kingsford, Goldmere and more")}${row("guide", "BookOpen", "How to play", "The war and the controls on one page")}</nav>${set}</div>`,
      foot: `<p class="frSum"><button class="frLink" data-act="audioCredits">Sound credits</button></p>` + frBtn("export", "Download", "Save to a file") + frBtn("title", "House", "Main menu"),
    };
  };
  Object.assign(frActs, {
    frSound(app) { app.muted = !app.muted, !app.muted && !app.master && (app.master = 0.65), app.soundSettings(), app.hud.dialog("menu", true); },
    frLook(app, q) { app.view.quality = +q, app.view.resize(), app.soundSettings(), app.hud.dialog("menu", true); },
    frFull(app) {
      const again = () => app.hud.modal === "menu" && app.hud.dialog("menu", true);
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).then(again, () => frTell(app, "Full screen is not available here."));
    },
    frHints(app) { const t = frTold(); Tb("hints", t.off ? {} : { off: 1 }), frUi.told = null, app.hud.dialog("menu", true); },
    save(app) {
      if (app.game.trial || app.hud.modal !== "menu") return false;
      app.saveGame("manual") && app.hud.dialog("");
    },
    frExport: (app, slot) => frExport(slot),
    frOpenFile: () => { Bt("savefile")?.click(); },
  });

  // ----- 11. Load -----
  frPages.loads = (app) => {
    const live = !frUi.on && !app.game.trial, all = Object.keys(frSlots).map((slot) => [slot, frSave(slot)]), best = all.filter(([, s]) => s && !s.over).sort((a, b) => b[1].at - a[1].at)[0]?.[0], empty = { auto: "The game saves itself every 45 seconds.", manual: "Press Save in the menu to keep a moment here.", earlier: "When you start a new war, the one before it waits here." };
    const card = ([slot, s]) => s ? `<article class="frSlot"><span class="frFlag">${nr(s.faction)}</span><div><small>${frSlots[slot]}${s.over ? ", the war is over" : ""}</small><b>${Ht[s.faction].name}</b><p>${Ti[s.age]}, ${frMinutes(s.time)}. ${s.land}, ${s.sides}.<br>Saved ${frAgo(s.at)}.</p></div>${frBtn("frExport:" + slot, "Download", "To a file")}${frBtn("load:" + slot, "Play", "Load", slot === best ? "prime" : "second")}</article>` : `<article class="frSlot none"><span class="frFlag">${De("History", 24)}</span><div><small>${frSlots[slot]}</small><p>${empty[slot]}</p></div></article>`;
    return {
      title: "Load", sub: live ? "Loading another war keeps this one as Earlier war." : "", w: 860, html: `<div class="frSlots">${Tt(all, card)}</div><input type="file" id="savefile" accept="application/json,.json" hidden>`,
      foot: `<p class="frSum"><span>Saves live in this browser. A file keeps them safe or moves them to another computer.</span></p>` + frBtn("frOpenFile", "Upload", "Open a file"),
    };
  };
  async function frImport(app, file) {
    let save;
    frUi.warn = "";
    try {
      if (file.size > kb) throw Error("too large");
      save = JSON.parse(await file.text());
      if (save?.state?.schema === 1) return frTell(app, "This save belongs to Crownvale I. Open it in the first game.");
      save = BA(save);
    } catch {
      return frTell(app, "This file is not a Crownvale II save, or it is damaged.");
    }
    frGo(app, "Opening your war in " + frLand(save.state.options), () => {
      frKeep(app), app.loadGame(save), app.hud.notice("Your war, as you left it. Press Space to go on.", "Upload");
    });
  }

  // ----- 12. Battles -----
  var frFields = {
    kingsford: { name: "Kingsford", tag: "Castle Age, 4 vs 4", art: "fordArt kingsfordArt", act: "startKingsford", text: "Your pikes are braced in the square and the riders are coming. Hold them, then take the town.", brief: [["1", "Pikes", "Stand and let the riders come to you."], ["2", "Archers", "Shoot the foot soldiers, not the horses."], ["3", "Cavalry", "Press L and take them in the flank."], ["4", "Engines", "Mount both on the citadel once it is yours."], ["5", "Scouts", "Stay in the circle until the banner turns blue."]] },
    goldmere: { name: "Goldmere", tag: "Imperial Age, 4 vs 4", art: "fordArt goldmereArt", act: "startGoldmere", text: "Hold your gate and take the red Citadel, by ladder or by stone.", brief: [["1", "Infantry", "Right-click the red Citadel to climb it."], ["2", "Trebuchets", "Choose Deploy to bring it down instead."], ["3", "Cavalry", "Press X and click behind the attackers."], ["4", "Archers", "Right-click the blue wall to man it."], ["5", "Reserve", "Send it to the gate or to the storm."], ["6", "Scouts", "Rebuild Timberwick, in Towns under C."]] },
    ford: { name: "Hold the Ford", tag: "A drill of 90 seconds", art: "ageArt age3", act: "enterFord", text: "Three waves, one tower. Keep it standing for 90 seconds.", brief: [["1", "Pikemen", "Choose Line. Right-drag at the bridge, towards the riders."], ["2", "Longbows", "Right-click the tower to post four of them."], ["3", "Knights", "Break the siege column, then turn west."]] },
    study: { name: "The armour study", tag: "Every realm at close range", art: "fordArt goldmereArt frClose", act: "armourStudy", text: "Knights, legionaries, samurai and huscarls meet below Goldmere. Turn the camera, look closely, then let them fight.", brief: [["Wheel", "Look", "Come close, turn with Q and E."], ["Space", "Begin", "The two lines meet."], ["8", "Knights", "Selects the riders of Aurelian Vale."]] },
  };
  var frBrief = (list) => `<ol class="frBrief">${Tt(list, ([k, n, t]) => `<li><kbd>${k}</kbd><b>${n}</b><span>${t}</span></li>`)}</ol>`;
  frPages.battles = (app) => {
    const f = frFields[frUi.battle], live = !frUi.on && !app.game.trial;
    return {
      title: "Battles", sub: "Armies in place, one clear task. You start paused.", w: 1080, h: 610,
      html: `<div class="frBody frWar"><nav class="frFields" aria-label="Battles">${Tt(Object.entries(frFields), ([k, q]) => `<button data-act="frField:${k}" aria-pressed="${k === frUi.battle}" ${k === frUi.battle ? "data-first" : ""}><i class="${q.art}"></i><span><b>${q.name}</b><small>${q.tag}</small></span></button>`)}</nav>
        <article data-k="${frUi.battle}">${frUi.battle === "study" ? `<div class="frArt frParade">${Tt(Object.keys(Ht), (k, i) => `<img src="${app.view.portraits.image(Ht[k].unique[1], { id: i, faction: k, age: 4 }, 0)}" alt="">`)}</div>` : `<i class="frArt ${f.art}"></i>`}<h3>${f.name}</h3><p>${f.text}</p>${frBrief(f.brief)}</article></div>`,
      foot: `<p class="frSum"><span>${live ? frUi.battle === "ford" ? "Your war waits. You return to it after the drill." : "The war you are playing moves to Earlier war." : ""}</span></p>` + frBtn(f.act, "Flag", "Take command", "prime"),
    };
  };
  frPages.kingsford = frPages.goldmere = (app) => (frUi.battle = app.hud.modal, { ...frPages.battles(app), page: "battles" });
  frPages.ford = (app) => {
    const g = app.game, t = g.trial;
    if (!t || g.frScene) return frUi.battle = "ford", { ...frPages.battles(app), page: "battles" };
    const over = g.winner !== null, won = g.winner === 0, stats = [["Your men still standing", g.armies[0].length], ["Enemies beaten", g.me.totals.kills], ["Health of the tower", Math.max(0, Math.ceil(g.get(t.tower)?.hp || 0))]];
    return {
      title: over ? won ? "The ford holds" : "The tower fell" : "Hold the Ford", sub: over ? "Held for " + Go(g.time) + "." : "Keep the tower standing for 90 seconds.", crest: nr("vale"), w: 640,
      html: over ? `<div class="frStats">${Tt(stats, ([n, v]) => `<div><b>${v}</b><span>${n}</span></div>`)}</div>` : frBrief(frFields.ford.brief),
      foot: (app.stowed ? frBtn("leaveFord", "Undo2", "Return to your war") : frBtn("title", "House", "Main menu")) + `<span class="flex"></span>` + frBtn("enterFord", "RotateCcw", "Try again", over ? "prime" : "second") + (over ? "" : frBtn("close", "Play", "Back to the ford", "prime")),
    };
  };
  function frScenario(app, name, words, run) {
    if ((!app.game.trial || app.game.frScene) && !frKeep(app)) return frTell(app, "This browser has no room to keep your war. Save it to a file first.");
    frGo(app, words, () => { run(), app.paused = true; });
  }
  Object.assign(frActs, {
    frField(app, k) { frUi.battle = k, app.hud.dialog("battles", true); },
    startKingsford: (app) => frScenario(app, "kingsford", "Marching to Kingsford", () => { const p = mb(); app.loadGame(p, p.game), app.select(p.groups[1].map((id) => p.game.get(id))), app.hud.notice("Your line is braced. Press Space to begin.", "Flag"); }),
    startGoldmere: (app) => frScenario(app, "goldmere", "Marching to Goldmere", () => { const p = Ab(); app.loadGame(p, p.game), app.select(p.groups[1].map((id) => p.game.get(id))), app.hud.notice("Right-click the red Citadel to storm it. Press Space to begin.", "Flag"); }),
    armourStudy: (app) => frScenario(app, "study", "Polishing the armour", () => { app.armourStudy(), Bt("news").replaceChildren(), app.hud.notice("Press Space when you are ready. 8 selects the Vale knights.", "Flag"); }),
    enterFord(app) {
      const scene = app.game.frScene, war = !app.game.trial && app.game.winner === null;
      war && app.saveGame("auto"), frGo(app, "To the ford", () => { app.enterFord(), scene && (app.stowed = null), app.paused = true; });
    },
    leaveFord: (app) => { frGo(app, "Back to your war", () => app.leaveFord()); },
  });

  // ----- 13. How to play -----
  frPages.guide = (app) => {
    if (frUi.rules) return null;
    const has = (key) => gwMods.some((m) => m.key === key), loop = [["land", "Land", "Every tile your people hold makes you richer and lets you build further out."], ["town", "Towns", "Hold a town with troops for a few seconds and it is yours, with its folk and its trade."], ["wagon", "Wagons", "Goods travel home on the road. Guard yours, catch theirs."], ["foot", "Legions", "Gather an army, give it one order, and follow it from the map."], ["work", "Great Work", "Raise one and hold it, and the war ends in your favour. Or take every capital."]];
    const keys = (title, rows) => `<section><h4>${title}</h4>${Tt(rows.filter(Boolean), ([w, ...k]) => `<div>${w}<span>${k.map((q) => `<kbd>${q}</kbd>`).join("")}</span></div>`)}</section>`;
    return {
      title: "How to play", sub: "The Steward runs your towns. You run the war.", w: 1120, h: 648,
      html: `<ol class="frLoop">${Tt(loop, ([g, n, t]) => `<li><i>${gwGlyph(g === "land" ? "camp" : g, 26)}</i><b>${n}</b><p>${t}</p></li>`)}</ol>
        <div class="frHelp"><section class="frAide"><h4>The Royal Steward</h4><p>He gathers, builds, researches and trains by your priorities. Your own orders always come first, and he never takes back what you command. Switch any of his duties off in his panel.</p><h4>Which troops win</h4><p class="frWins">${Tt([["spear", "Spears", "horse", "cavalry"], ["horse", "Cavalry", "bow", "archers"], ["bow", "Archers", "spear", "spears"], ["foot", "Swords", "spear", "spears"], ["siege", "Engines", "keep", "walls"]], ([a, x, b, y]) => `<span>${gwGlyph(a, 15)}${x} beat ${y}${gwGlyph(b, 15)}</span>`)}</p></section>
        ${keys("Look", [["Move", "W A S D"], ["From a soldier to the whole war", "Wheel"], ["Turn", "Q", "E"], ["Tilt", "Alt + drag"], ["Home", "H"], has("ride") && ["Ride beside a soldier", "R"], has("theatre") && ["Whole war and back", "Backspace"], ["Hide everything but the world", "F8"]])}
        ${keys("Command", [["Select, or drag a box", "Click"], ["Move, attack, gather", "Right-click"], ["Face your ranks", "Right-drag"], ["Attack on the way", "X"], ["Stand your ground", "G"], ["Shape of the ranks", "Z"], ["Give back to the Steward", "U"]])}
        ${keys("Realm", [["Build", "B"], ["Research", "T"], ["Army", "F"], has("legion") && ["Legions", "K"], ["Battle and towns", "C"], ["Latest report", "N"], ["Pause", "Space"], ["Speed", "Tab"]])}</div>`,
      foot: `<p class="frSum"><button class="frLink" data-act="frRules">${De("BookOpen", 15)}All rules in detail</button></p>` + frBtn("frBack", "Check", "Got it", "prime"),
    };
  };
  frActs.frRules = (app) => { frUi.rules = true, frUi.trail = [...(frUi.trail || []), "guide"], app.hud.dialog("guide"), frUi.rules = false; };

  // ----- 14. First contact: three short hints, once each, never in the way -----
  var frTold = () => frUi.told ??= j0("hints") || {};
  var frTips = {
    wheel: { icon: () => De("ZoomOut", 20), name: "One wheel, the whole war", text: "Roll it back to rise from a single soldier to the whole country. Roll it forward to come down again." },
    aide: { icon: () => De("Crown", 20), name: "Your Steward runs the realm", text: "He gathers, builds and researches on his own. You command, and any order you give comes first." },
    town: { icon: () => gwGlyph("town", 20), name: "Towns feed the war", text: "Send a few soldiers to a town and stay until the banner turns. From then on it pays you.", far: "The small map marks every town. Send a few soldiers to the nearest and stay until the banner turns. From then on it pays you." },
  };
  // A town on ground the player has seen. (g.seen is always true for a town: its place is on the map from the start.)
  var frTownSeen = (g) => g.sites.find((s) => s.owner !== 0 && !(g.teams[s.owner]?.alliance === 0) && g.explored[Le(s.x, s.z)]);
  function frHintTick(app, dt) {
    const g = app.game, told = frTold(), h = frUi.hint;
    if (told.off || g.trial || g.winner !== null || !frWanted() || told.wheel && told.aide && told.town && !h) return;
    const quiet = app.frozen || !Bt("drawer").hidden || app.hide;
    if (h) {
      h.el.hidden !== quiet && (h.el.hidden = quiet);
      if (quiet) return;
      h.left -= dt;
      const span = app.view.view.span;
      (h.left <= 0 || h.key === "wheel" && (span > h.span * 1.35 || span < h.span * 0.7)) && frHintEnd(h.key === "wheel" && h.left > 0 ? 0.6 : 0);
      return;
    }
    if (quiet) return;
    frUi.gap -= dt, frUi.asked += dt;
    if (frUi.gap > 0) return;
    const key = !told.wheel ? "wheel" : !told.aide ? "aide" : (frUi.look = (frUi.look || 0) - dt) <= 0 && (frUi.look = 1, frTownSeen(g) || frUi.asked > 150) ? "town" : "";
    key && frHintShow(app, key);
  }
  function frHintShow(app, key) {
    const t = frTips[key], near = key === "town" && frTownSeen(app.game), el = document.createElement("aside"), at = Bt("steward").getBoundingClientRect();
    el.id = "frHint", el.className = "panel", el.setAttribute("role", "status");
    el.innerHTML = `<i>${t.icon()}</i><div><b>${t.name}</b><p>${key === "town" && !near ? t.far : t.text}</p><footer>${near ? '<button data-act="frShowTown">Show me</button>' : ""}<button data-act="frGot">Got it</button><button data-act="frNoHints" class="muted">No more hints</button></footer></div>`;
    el.style.top = Math.round((at.height ? at.bottom : 156) / frWide() + 14) + "px";
    el.style.width = Math.max(252, Math.round(at.width / frWide())) + "px";
    Bt("hud").append(el), Bt("steward").classList.toggle("frAide", key === "aide");
    frUi.hint = { key, el, left: 32, span: app.view.view.span };
  }
  function frHintEnd(wait = 0) {
    const h = frUi.hint;
    if (!h) return;
    frUi.hint = null, frUi.gap = 9, Bt("steward").classList.remove("frAide");
    frTold()[h.key] = 1, Tb("hints", frTold());
    setTimeout(() => { h.el.classList.add("gone"), setTimeout(() => h.el.remove(), 300); }, wait * 1000);
  }
  Object.assign(frActs, {
    frGot: () => frHintEnd(),
    frNoHints: () => { frTold().off = 1, frHintEnd(); },
    frShowTown(app) {
      const s = frTownSeen(app.game);
      s && (app.view.focus(s), app.view.ping(s, "#ffd991")), frHintEnd();
    },
  });

  // ----- 15. Dress -----
  function frDress(app) {
    if (Bt("frStyle")) return;
    const s = document.createElement("style");
    s.id = "frStyle", s.textContent = frCss, document.head.append(s), frScale(app);
  }
  var frCss = `
body.frOn #hud>*:not(#frTitle,#modal,#news,#tip){display:none!important}
body.frOn #markers{visibility:hidden}
body.frOn>:not(canvas,#shade,#hud,#veil,dialog,script,style){display:none!important}
body.frOn #shade{background:linear-gradient(90deg,#081114f2 0,#081114db 15%,#0811148f 30%,#08111433 46%,#08111400 60%),radial-gradient(ellipse at 66% 46%,#08111400 36%,#08111466 74%,#081114cc 108%),linear-gradient(0deg,#081114b0 0,#08111400 24%)}
body.frOn #news{top:auto;bottom:9vh;left:50%}
#hud:has(#modal:not([hidden])>.frWin) #news{visibility:hidden}
body:not(.frOn) #frTitle{display:none}
#frTitle{inset:0;z-index:5;pointer-events:auto;transition:opacity .22s}
#hud:has(#modal:not([hidden])) #frTitle{opacity:0;visibility:hidden;transition:opacity .16s,visibility 0s .16s}
#frNav{position:absolute;left:calc(7vw - 1.5em);top:calc(13vh + clamp(46px,min(5.1vw,9.2vh),116px) + 11.5vh);display:grid;justify-items:start;font-size:clamp(17px,min(1.28vw,2.3vh),29px);gap:.12em}
#frNav button{position:relative;display:flex;justify-content:flex-start;gap:.8em;padding:.46em 4.4em .46em 1.5em;border-radius:0;background:none;color:#ece4cf;font:500 1em/1.3 var(--serif);letter-spacing:.03em;text-align:left;text-shadow:0 1px 5px #050b0ee6;transition:color .16s,transform .16s;outline:none}
#frNav button b{font-weight:500}
#frNav button:before{content:"";position:absolute;inset:0;z-index:-1;opacity:0;background:linear-gradient(90deg,#e8c08000,#e8c08030 12%,#e8c08014 55%,#e8c08000);border-block:1px solid;border-image:linear-gradient(90deg,#e8c08000,#e8c08099 14%,#e8c08000 86%) 1;transition:opacity .16s}
#frNav button:after{content:"";position:absolute;left:.42em;top:50%;width:.4em;height:.4em;margin-top:-.2em;rotate:45deg;background:#ffdf9f;box-shadow:0 0 .6em #ffcf7aa8;opacity:0;transition:opacity .16s}
#frNav button:focus{color:#fff0c8}
#frNav button:focus:before,#frNav button:focus:after{opacity:1}
#frNav button.frOn{margin-bottom:.62em;align-items:center}
#frNav button.frOn .crest{width:3.1em;height:3.1em;flex:none;filter:drop-shadow(0 2px 5px #050b0ea6)}
#frNav button.frOn span{display:grid;gap:.18em}
#frNav button.frOn b{font-size:1.24em}
#frNav small{font:450 max(13px,.6em)/1.42 Inter,sans-serif;letter-spacing:0;color:#cfd2c4}
.frCorner{position:absolute;right:26px;bottom:22px;display:flex;gap:6px}
.frCorner button{width:42px;height:42px;border-radius:50%;color:#e6dcc3;background:#0a1417a8;border:1px solid #d3b67b4d}
.frCorner button:hover{color:#ffe3ab;border-color:#e8c080b0}
#modal:has(>.frWin){padding:0;background:#0711177a;backdrop-filter:blur(3px)}
body.frOn #modal:has(>.frWin){background:radial-gradient(ellipse at 50% 50%,#07111766,#071117b8)}
/* Lengths in vw and vh are written small by the HUD to follow the interface size. Here they mean the real window, so the units are set back (capitals keep them out of that rewrite). */
#veil,#frTitle,.frWin.window{--huvw:1VW;--huvh:1VH}
#frTitle{zoom:calc(1/var(--huZ,1))}
.frWin.window{zoom:calc(var(--frZ,1)/var(--huZ,1));width:calc(var(--w)*1px);max-width:calc(97vw/var(--frZ,1));max-height:calc(96vh/var(--frZ,1));padding:20px 24px 16px;display:flex;flex-direction:column;color:#e9ebe0;font:450 13.5px/1.5 Inter,sans-serif;background:linear-gradient(158deg,#213138f8,#152126fb 44%,#101a1ffc);border:1px solid #d8b97e8a;border-radius:12px;box-shadow:inset 0 0 0 3px #0e181c,inset 0 0 0 4px #d8b97e24,0 22px 70px #03080be0}
.frWin :is(h2,h3,h4,p,ol,ul,figure){margin:0;padding:0}
.frWin :is(ol,ul){list-style:none}
.frWin h4{font:600 13px/1.3 var(--serif);letter-spacing:.045em;color:#ecc689;margin-bottom:9px}
.frWin small{font-size:12px;line-height:1.4;color:#aebab5}
.frWin b{font-weight:600}
.frWin button{color:#eee7d3;transition:background-color .14s,border-color .14s,color .14s,box-shadow .14s}
.frWin button:focus-visible,.frWin :is(select,input):focus-visible{outline:2px solid #ffdc98;outline-offset:2px}
.frWin .headshot{display:block;width:100%;height:auto;aspect-ratio:1;border-radius:0}
.frTop{display:flex;align-items:center;gap:14px;margin:0 0 14px;padding:0;height:auto;background:none;border:0;position:static}
.frTop>div:first-of-type{flex:1;min-width:0}
.frTop .crest{width:40px;height:46px;flex:none}
.frTop h2{font:600 24px/1.15 var(--serif);letter-spacing:.02em;color:#fbf0d8}
.frTop p{color:#b9c3bc;font-size:13.5px;margin-top:3px}
.frWin .frX{width:36px;height:36px;margin:-4px -8px -4px 0;border-radius:50%;color:#d5cfbd;flex:none}
.frWin .frX:hover{color:#ffe3ab}
.frFoot{display:flex;align-items:center;gap:10px;margin:16px 0 0;padding:14px 0 0;height:auto;background:none;border:0;border-top:1px solid #d3b67b33;position:static}
.frSum{flex:1;min-width:0;display:grid;gap:1px;justify-items:start}
.frSum b{font-size:14px;color:#f4ead0}
.frSum span{color:#aebab5;font-size:13px}
.frWin .frSum .frWarn,.frWarn{display:flex;align-items:center;gap:9px;color:#ffc1a6;font-size:13px;line-height:1.4}
p.frWarn{padding:9px 12px;margin:0 0 12px;border:1px solid #ff9b8255;border-radius:7px;background:#5a2a2247}
.frWarn svg{flex:none}
.frWin :is(.prime,.second){min-height:38px;padding:9px 17px;font-size:13.5px}
.frWin .prime{color:#261d12}
.frWin .second{background:#2b3b41;border-color:#d3b67b52}
.frWin .second:hover{background:#38494e;border-color:#e8c080b0;color:#fff0cf}
.frWin .frLink{color:#ecca92;font-size:13px;font-weight:550;gap:7px;padding:4px 6px;margin-left:-6px;border-radius:5px}
.frWin .frLink:hover{color:#ffe6b4}
.frWin select,#frSeed{height:34px;padding:0 10px;border:1px solid #d3b67b45;border-radius:6px;background:#0e191d;color:#f1ebd9;font:500 13px Inter,sans-serif}
.frWin select:hover,#frSeed:hover{border-color:#e8c08099}
.frChips{display:flex;gap:7px}
.frWin .frChips button{padding:8px 14px;border:1px solid #d3b67b3d;border-radius:6px;background:#0f1b1f8c;font:600 13px Inter,sans-serif;color:#d9d8c8}
.frWin .frChips button:hover{border-color:#e8c0808a;color:#fff0cf}
.frWin [aria-pressed=true]{border-color:#efc983!important;background-color:#e8c08024!important;box-shadow:inset 0 0 0 1px #efc98366;color:#ffe9bd!important}
.frTabs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 16px}
.frWin .frTabs button{justify-content:flex-start;gap:13px;padding:8px 14px 9px;text-align:left;border-radius:7px 7px 0 0;border-bottom:1px solid #d3b67b40;opacity:.8}
.frTabs i{font:600 15px/1 var(--serif);color:#c9ab74;width:20px;text-align:center}
.frTabs span{display:grid;min-width:0}
.frTabs b{font:600 14.5px/1.35 var(--serif);overflow:hidden;text-overflow:ellipsis}
.frWin .frTabs button:hover{opacity:1}
.frWin .frTabs [aria-current=step]{opacity:1;background:linear-gradient(0deg,#e8c0802e,#e8c08008);box-shadow:0 1px 0 #efc983;border-bottom-color:#efc983}
.frTabs [aria-current=step] :is(i,b){color:#ffe3ab}
.frBody{flex:1;min-height:0;display:grid;grid-template-rows:minmax(0,1fr);gap:22px;animation:frIn .2s ease-out}
@keyframes frIn{from{opacity:0;translate:0 5px}}
.frStep0{grid-template-columns:292px minmax(0,1fr)}
.frStep1{grid-template-columns:400px minmax(0,1fr)}
.frStep2{grid-template-columns:minmax(0,1fr) 392px;gap:28px}
.frRight{display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}
.frPlate{position:relative;overflow:hidden;border-radius:8px;border:1px solid #d8b97e66;background:linear-gradient(0deg,#0f191d 24%,var(--realm));display:flex;flex-direction:column}
.frPlate .headshot{width:124%;margin-left:-12%;animation:frIn .28s ease-out;mask-image:linear-gradient(#000 70%,#0000 98%)}
.frPlate figcaption{position:absolute;left:0;right:0;bottom:0;padding:44px 16px 16px;display:flex;gap:13px;align-items:center;background:linear-gradient(#0f191d00,#0f191df2 40%)}
.frPlate .crest{flex:none;width:48px;height:55px;filter:drop-shadow(0 3px 6px #0009)}
.frPlate h3{font:600 20px/1.2 var(--serif);color:#fff1d2}
.frPlate p{margin-top:5px;color:#d5dacd;font-size:14px;line-height:1.45}
.frPicks{display:grid;grid-template-columns:repeat(8,1fr);gap:8px}
.frWin .frPicks button{display:block;padding:0 0 5px;overflow:hidden;border:1px solid #d3b67b33;border-radius:7px;background:#0f1b1f;text-align:center}
.frPicks b{display:block;margin-top:5px;font-size:12.5px;line-height:1.3}
.frPicks .headshot{filter:saturate(.78) brightness(.8);transition:filter .16s}
.frPicks button:is(:hover,[aria-pressed=true]) .headshot{filter:none}
.frStory{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:26px;min-height:0}
.frList{display:grid;gap:5px;margin-bottom:14px!important}
.frList li{position:relative;padding-left:17px;line-height:1.42;color:#e4e6da}
.frList li:before{content:"";position:absolute;left:2px;top:.52em;width:5px;height:5px;rotate:45deg;background:#e8c080}
.frGift{display:flex;gap:10px;line-height:1.45}
.frGift svg{flex:none;color:#efc983;margin-top:1px}
.frGift b{color:#ffe9bd}
.frLess{margin-top:9px!important;color:#aebab5;font-size:13px}
.frPair{display:grid;gap:9px;margin-bottom:9px}
.frPair article{display:grid;grid-template-columns:88px 1fr;gap:14px;align-items:center;padding:7px 12px 7px 7px;border-radius:8px;border:1px solid #d3b67b2e;background:linear-gradient(100deg,#0c171b,#1a282d80)}
.frPair img{width:88px;height:88px;border-radius:6px;background:radial-gradient(circle at 50% 35%,#3b5057,#1a272c)}
.frPair b{font:600 15px/1.25 var(--serif);color:#fbeccb}
.frPair small{display:flex;align-items:center;gap:6px;color:#c2ccc4}
.frPair p{font-size:13px;line-height:1.4;color:#d7dbce;margin-top:2px}
.frWin .gwGlyph path{fill:currentColor}
.frWin .gwGlyph{flex:none;color:#e8c080}
.frRoster{display:flex;flex-direction:column;min-height:0;height:100%}
.frRoster header{display:flex;justify-content:space-between;align-items:center;margin:0 0 8px;padding:0;height:auto;background:none;border:0;position:static}
.frRoster .treeAges{flex:1;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#88774b #0000;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;font-size:12.5px;line-height:1.45;padding-right:4px}
.frRoster h3{font:600 14px/1.3 var(--serif);color:#ffe3ab;margin-bottom:7px;padding-bottom:5px;border-bottom:1px solid #d3b67b33}
.frRoster section{margin:0 0 8px}
.frRoster section b{color:#dcc79f;font-size:12px}
.frRoster p{color:#d7dbce;font-size:12.5px}
.frMap{display:flex;flex-direction:column;align-items:center;gap:9px;min-height:0}
.frMap canvas{width:400px;height:400px;border-radius:6px;box-shadow:0 0 0 1px #d8b97e99,0 0 0 5px #0e181c,0 0 0 6px #d8b97e38,0 10px 26px #0007;opacity:0;transition:opacity .22s}
.frMap.tall canvas{width:200px}
.frWin canvas.frDone{opacity:1}
.frKey{display:flex;justify-content:center;gap:4px 14px;white-space:nowrap;font-size:12.5px;color:#c6cec4}
.frKey span{display:flex;align-items:center;gap:6px}
.frKey i{width:9px;height:9px;border-radius:50%;background:var(--dot);box-shadow:0 0 0 1.5px #0b1316}
.frLands{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.frWin .frLands button{display:block;padding:0 0 5px;overflow:hidden;border:1px solid #d3b67b33;border-radius:7px;background:#0f1b1f}
.frLands canvas{display:block;width:100%;height:76px;object-fit:cover;opacity:0;transition:opacity .3s,filter .16s;filter:brightness(.86)}
.frLands button:is(:hover,[aria-pressed=true]) canvas{filter:none}
.frLands b{display:block;margin-top:5px;font-size:12.5px;line-height:1.3}
.frAbout{font-size:14px;color:#dfe2d5;min-height:21px}
.frSizes{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.frWin :is(.frSizes,.frLevels,.frLooks) button{display:grid;justify-content:start;justify-items:start;align-content:start;gap:2px;padding:10px 14px;text-align:left;white-space:normal;border:1px solid #d3b67b33;border-radius:7px;background:#0f1b1f8c}
.frWin :is(.frSizes,.frLevels,.frLooks) button:hover{border-color:#e8c0808a}
:is(.frSizes,.frLevels,.frLooks) b{font:600 15px/1.3 var(--serif);color:#fbeccb}
:is(.frSizes,.frLevels,.frLooks) span{font-size:13px;line-height:1.4;color:#ccd3c8}
.frWin .frSizes small{color:#ecc689;font-size:12.5px}
.frSeedRow{display:flex;align-items:center;gap:9px;margin-top:auto;font-size:13px}
.frSeedRow input{width:104px;font-variant-numeric:tabular-nums}
.frWin .frSeedRow .second{padding:0 10px;min-height:34px}
.frSeedRow small{margin-left:5px}
.frChips.wide{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr))}
.frWin .frChips.wide button{padding:9px 6px}
.frOwn{display:flex;align-items:center;gap:16px;margin:11px 0 15px;font-size:13px}
.frOwn label{display:flex;align-items:center;gap:8px}
.frOwn small{font-size:12.5px}
.frSides{display:grid;gap:14px;align-items:start}
.frSides.s2{grid-template-columns:1fr 34px 1fr;gap:0 10px}
.frSides.s3{grid-template-columns:repeat(3,1fr)}
.frSides:is(.s4,.s5){grid-template-columns:repeat(4,1fr);gap:12px}
.frSides section{display:grid;gap:8px;min-width:0}
.frSides h4{margin:0;font-size:12.5px;color:#d6d3c1}
.frSides .mine h4{color:#a7efd0}
.frVs{align-self:stretch;display:grid;place-items:center;color:#e8c080;background:linear-gradient(#e8c08000,#e8c08059 18%,#e8c08059 calc(50% - 20px),#e8c08000 calc(50% - 20px),#e8c08000 calc(50% + 20px),#e8c08059 calc(50% + 20px),#e8c08059 82%,#e8c08000) 50%/1px 100% no-repeat;margin-top:22px}
.frSeat{display:grid;grid-template-columns:var(--seat) minmax(0,1fr);height:var(--seat);border:1px solid #d3b67b38;border-left:4px solid color-mix(in srgb,var(--team) 88%,#fff);border-radius:7px;background:linear-gradient(90deg,color-mix(in srgb,var(--team) 30%,#0f1b1f),#0f1b1f 82%);overflow:hidden}
.frSeat span{display:flex;align-items:center;gap:0;padding-left:12px;min-width:0}
.frWin .frSeat .gwGlyph{color:color-mix(in srgb,var(--team) 60%,#fff)}
.frSeat b{padding:0 11px;font-size:13.5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.frWin .frSeat select{flex:1;min-width:0;height:100%;border:0;padding:0 8px;border-radius:0;background:#0000;text-overflow:ellipsis;font-weight:600;font-size:13.5px}
.frSides:is(.s3,.s4,.s5) .frSeat span{padding-left:7px}
.frSides:is(.s3,.s4,.s5) .frSeat :is(b,select){padding:0 4px 0 7px;font-size:13px}
.frSeat select option{background:#14222a}
.frSeat:focus-within{border-color:#efc983}
.frLevels{display:grid;gap:8px}
.frFair{display:flex;gap:10px;margin-top:13px!important;font-size:13px;line-height:1.45;color:#c9d6cd}
.frFair svg{flex:none;color:#9fe0c0;margin-top:1px}
.frMenu{display:grid;grid-template-columns:312px 1fr;gap:28px}
.frActs{display:grid;gap:7px;align-content:start}
.frWin .frActs button{justify-content:flex-start;gap:14px;padding:9px 15px;min-height:52px;text-align:left;border:1px solid #d3b67b33;border-radius:8px;background:#0f1b1f8c}
.frWin .frActs button:hover{border-color:#e8c080a0;background:#25353b}
.frActs svg{color:#e8c080;flex:none}
.frActs span{display:grid}
.frActs b{font:600 15px/1.3 var(--serif)}
.frWin .frActs .prime{background:linear-gradient(#fbdca0,#d5a555);border-color:#ffe3ad}
.frWin .frActs .prime:hover{background:linear-gradient(#ffe6b4,#ddb062)}
.frWin .frActs .prime :is(svg,b,small){color:#261d12}
.frSet{display:grid;grid-template-columns:1fr 1fr;gap:20px 30px;align-content:start}
.frSet section:nth-child(2){order:3;grid-column:1/-1}
.frLine,.frSet .between{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:42px;padding:4px 0;border-bottom:1px solid #ffffff12;font-size:13.5px}
.frLine>span{display:grid;flex:1;min-width:0}
.frLine b{font-weight:550}
.frLine output{width:38px;text-align:right;color:#c6cec4;font-size:12.5px;font-variant-numeric:tabular-nums}
.frLooks{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-bottom:6px}
.frWin input[type=range]{appearance:none;width:150px;height:20px;background:none;cursor:pointer;margin:0}
.frWin input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(90deg,#e8c080 var(--v),#3b4a4f var(--v))}
.frWin input[type=range]::-webkit-slider-thumb{appearance:none;width:15px;height:15px;margin-top:-5.5px;border-radius:50%;background:radial-gradient(circle at 40% 32%,#fff0ca,#dcae60);box-shadow:0 1px 4px #000a}
.frWin .switch{width:40px;height:22px;position:relative}
.frWin .switch:after{width:16px;height:16px;top:2px}
.frWin .switch.on:after{transform:translateX(18px)}
.frSet .between>svg{display:none}
.frSet .between .flex{font-weight:550}
.frWin .tmSwitch{width:40px;height:22px;border-radius:12px;margin:0}
.frWin .tmSwitch::after{width:16px;height:16px}
.frWin .tmSwitch:checked::after{left:20px}
.frSlots{display:grid;gap:10px}
.frSlot{display:grid;grid-template-columns:52px 1fr auto auto;gap:10px 16px;align-items:center;padding:13px 16px;border:1px solid #d3b67b38;border-radius:9px;background:linear-gradient(100deg,#0f1b1f,#1a282d80)}
.frSlot .crest{width:46px;height:52px}
.frSlot.none{opacity:.72}
.frFlag{display:grid;place-items:center;color:#8fa09c}
.frSlot b{display:block;font:600 17px/1.3 var(--serif);color:#fbeccb}
.frSlot small{color:#ecc689}
.frSlot p{color:#ccd3c8;font-size:13px}
.frWar{grid-template-columns:296px minmax(0,1fr)}
.frFields{display:grid;gap:9px;align-content:start}
.frWin .frFields button{justify-content:flex-start;gap:13px;padding:7px;text-align:left;border:1px solid #d3b67b33;border-radius:8px;background:#0f1b1f8c}
.frWin .frFields button:hover{border-color:#e8c0808a}
.frFields i{flex:none;width:92px;height:62px;border-radius:5px;margin:0;min-height:0;box-shadow:inset 0 0 0 1px #0006}
.frFields span{display:grid;white-space:normal}
.frFields b{font:600 15px/1.3 var(--serif)}
.frWin .frArt{display:block;width:100%;height:214px;min-height:0;margin:0 0 14px;border-radius:8px;box-shadow:0 0 0 1px #d8b97e66}
.frWin .frWar :is(.goldmereArt,.kingsfordArt){background-size:cover;background-position:50% 50%}
.frWin .frArt.ageArt{background-size:200% auto;background-position:0 86%}
.frWin .frClose{background-size:310% auto!important;background-position:52% 78%!important}
.frParade{display:flex!important;align-items:flex-end;justify-content:center;padding:0 6px 10px;overflow:hidden;background:radial-gradient(ellipse at 50% 88%,#4c5c4d 0,#2b3c40 34%,#16242a 78%)}
.frParade img{flex:none;width:168px;height:168px;margin:0 -39px -8px;filter:drop-shadow(0 6px 5px #0008)}
.frParade img:nth-child(even){translate:0 -30px;scale:.93}
.frWar article{animation:frIn .2s ease-out}
.frWar h3{font:600 21px/1.2 var(--serif);color:#fbeccb}
.frWar article>p{margin:5px 0 13px;font-size:14px;color:#dfe2d5}
.frBrief{display:grid;grid-template-columns:1fr 1fr;gap:9px 22px}
.frBrief li{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto 1fr;gap:0 11px;align-items:start;font-size:13px;line-height:1.42}
.frBrief kbd{grid-row:1/3;min-width:26px;text-align:center;margin-top:1px}
.frBrief b{color:#fbeccb;font-size:13.5px}
.frBrief span{color:#ccd3c8;grid-column:2}
.frStats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.frStats div{display:grid;justify-items:center;gap:3px;padding:16px 10px;border:1px solid #d3b67b33;border-radius:8px;background:#0f1b1f8c;text-align:center}
.frStats b{font:600 27px/1.1 var(--serif);color:#ffe3ab}
.frStats span{color:#ccd3c8;font-size:13px}
.frLoop{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin:4px 0 20px!important}
.frLoop li{position:relative;padding:0 14px;text-align:center}
.frLoop li:before{content:"";position:absolute;top:28px;left:0;right:0;height:1px;background:#d8b97e59}
.frLoop li:first-child:before{left:50%}
.frLoop li:last-child:before{right:50%}
.frLoop i{position:relative;display:grid;place-items:center;width:56px;height:56px;margin:0 auto 9px;border-radius:50%;background:radial-gradient(circle at 42% 34%,#30444b,#142126);box-shadow:0 0 0 1px #d8b97e,0 0 0 5px #15232a,0 5px 14px #0008}
.frLoop b{font:600 16px/1.25 var(--serif);color:#ffe9bd}
.frLoop p{margin-top:4px;font-size:13px;line-height:1.45;color:#d5dacd}
.frHelp{display:grid;grid-template-columns:1.12fr 1.2fr 1.06fr .86fr;gap:26px;padding-top:16px;border-top:1px solid #d3b67b33;flex:1}
.frHelp section>div{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:31px;font-size:13px;border-bottom:1px solid #ffffff0f}
.frHelp section>div span{display:flex;gap:4px;white-space:nowrap}
.frWin kbd{font:600 12px/1 Inter,sans-serif;padding:4px 7px;border-radius:4px;border:1px solid #d3b67b4d;border-bottom-width:2px;background:#0d181c;color:#f3e6c8;white-space:nowrap}
.frAide p{color:#d5dacd;font-size:13px;line-height:1.5;margin-bottom:14px!important}
.frWin .frWins{display:grid;gap:5px;margin:0!important}
.frWins span{display:flex;align-items:center;gap:8px;color:#d5dacd}
@media(max-width:1199px),(max-height:689px){.frWin.window{overflow:auto}}
#frHint{right:var(--gap);z-index:3;display:flex;gap:12px;padding:13px 15px 10px;pointer-events:auto;animation:frIn .35s ease-out;transition:opacity .28s}
#frHint.gone{opacity:0;pointer-events:none}
#frHint i{flex:none;color:#efc983;margin-top:1px}
#frHint .gwGlyph path{fill:currentColor}
#frHint b{font:600 14.5px/1.3 var(--serif);color:#ffe9bd}
#frHint p{margin:4px 0 7px;font-size:13px;line-height:1.45;color:#dfe2d5}
#frHint>div{flex:1;min-width:0}
#frHint footer{display:flex;gap:0;margin:0 -7px 0 -7px;padding:0;height:auto;border:0;background:none;position:static}
#frHint button{padding:5px 7px;white-space:nowrap;border-radius:5px;font-size:12.5px;font-weight:600;color:#efc983}
#frHint button.muted{color:#aebab5;font-weight:500;margin-left:auto}
#frHint footer:has([data-act=frShowTown]){margin-left:-39px}
#frHint button:hover{color:#ffe9bd}
#steward.frAide:after{content:"";position:absolute;inset:-4px;border:2px solid #ffdc98;border-radius:13px;pointer-events:none;animation:frPulse 1.6s ease-in-out 4 both}
@keyframes frPulse{from,to{opacity:0}50%{opacity:.9}}
`;
