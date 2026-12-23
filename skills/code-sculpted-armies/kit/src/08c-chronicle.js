  // ===== The end of a war: the chronicle page =====
  // A living campaign map that replays land, towns and battles, the days that decided it, and army strength over time.
  var chState = null;
  var chCss = `
  .chronicle.window{width:min(1120px,97vw);padding:22px 24px 18px}
  .chronicle .lead{font-size:14px;color:#d5ddd4;margin:-10px 0 16px 65px;max-width:760px}
  .chGrid{display:grid;grid-template-columns:auto minmax(330px,1fr);gap:22px;align-items:start}
  .chMap{position:relative;border:1px solid var(--edge);border-radius:8px;overflow:hidden;background:#0d1a1f;box-shadow:inset 0 0 0 3px #0c1519,0 6px 22px #0007}
  .chMap canvas{display:block}
  .chNow{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 9px;background:linear-gradient(#0a141800,#0a1418e8);font:600 13px/1.35 var(--serif);color:var(--pale);min-height:18px;text-shadow:0 1px 3px #000;pointer-events:none}
  .chNow time{font:600 11px Inter,sans-serif;color:var(--gold);margin-right:8px;font-variant-numeric:tabular-nums}
  .chBar{display:flex;align-items:center;gap:10px;margin-top:10px}
  .chBar .second{padding:7px 9px;min-width:0}
  .chTrack{position:relative;flex:1;height:26px}
  .chTrack input{position:absolute;inset:0;width:100%;margin:0;background:none;accent-color:#e8c080;cursor:pointer}
  .chTrack i{position:absolute;top:-3px;width:2px;height:6px;border-radius:1px;background:#e8c08099;pointer-events:none}
  .chTrack i.turn{height:8px;top:-5px;width:4px;background:#ffdf9b}
  .chClock{font:600 12px Inter,sans-serif;color:var(--muted);font-variant-numeric:tabular-nums;width:42px;text-align:right}
  .chronicle h3.chHead{font:600 12px var(--serif);letter-spacing:.05em;color:var(--gold);margin:0 0 8px}
  .chTurns{display:grid;gap:7px;margin-bottom:18px}
  .chTurns button{display:grid;grid-template-columns:44px 1fr auto;gap:3px 10px;align-items:center;text-align:left;padding:9px 12px;border-radius:7px;border:1px solid #d3b67b33;background:linear-gradient(90deg,#24353a,#1a282c);color:var(--pale);cursor:pointer;width:100%}
  .chTurns button:hover{border-color:#e8c080aa;background:linear-gradient(90deg,#2c4147,#1e2f34)}
  .chTurns time{font:600 12px Inter,sans-serif;color:var(--gold);font-variant-numeric:tabular-nums}
  .chTurns b{font:600 13.5px/1.25 var(--serif)}
  .chTurns small{grid-column:2/4;color:var(--muted);font-size:12px}
  .chTurns em{font:600 11px Inter,sans-serif;font-style:normal;padding:3px 7px;border-radius:9px}
  .chTurns em.up{color:#bff2d5;background:#2a5a4577}.chTurns em.down{color:#ffc0ae;background:#74322a77}
  .chGraph{position:relative;margin-bottom:16px}.chGraph canvas{display:block;width:100%;height:132px}
  .chTable{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums}
  .chTable th{font:500 11px Inter,sans-serif;color:var(--muted);text-align:right;padding:4px 8px;border-bottom:1px solid #d3b67b33}
  .chTable th:first-child,.chTable td:first-child{text-align:left;padding-left:2px}
  .chTable td{text-align:right;padding:5px 8px;color:#e8ece2;border-bottom:1px solid #d3b67b18}
  .chTable td i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:8px;vertical-align:-1px;box-shadow:0 0 0 1px #0006}
  .chTable tr.gone td{color:#93a09b}.chTable td small{color:var(--muted);font-size:11px;margin-left:5px}
  @media(max-width:900px),(max-height:640px){.chGrid{grid-template-columns:1fr}.chMap{justify-self:center}}
  `;

  function chSize(g) {
    // Tall worlds get a tall map; both fit beside the report.
    const k = roadW / g.height, h = Math.min(470, innerHeight - 300), w = h * k;
    return w > 470 ? { w: 470, h: 470 / k } : { w: Math.max(200, Math.round(w)), h: Math.max(200, Math.round(h)) };
  }
  function chLead(g) {
    const said = gwAsk("ending", g);
    if (said) return said;
    const time = Math.max(1, Math.round(g.time / 60)), land = g.options.road ? roadTitle(g.options) : Wn[g.options.map].name;
    return g.winner === 0 ? "After " + time + " minutes the last rival banner came down. " + land + " is yours." : "After " + time + " minutes your alliance lost the war for " + land + ".";
  }
  function chPage(hud) {
    const g = hud.g, st = g.war.story, me = g.me, won = g.winner === 0, turns = stTurns(g, st), size = chSize(g), end = Math.max(1, g.time);
    chState = { g, turns, size, at: end, playing: false, layers: null };
    const cost = (m) => {
      if (!m.lost) return m.kind === "fall" ? "A realm left the war." : m.kind === "town" ? "The town changed hands." : "A stronghold was lost.";
      const ours = Ps(g.teams, (t) => t.alliance === 0 ? m.lost[t.id] : 0), theirs = m.size - ours;
      return ours ? ours + " of ours fell, " + theirs + " of theirs." : theirs + " rival soldiers fell.";
    };
    const marks = st.moments.filter((m) => m.size >= 30 && m.kind !== "age").map((m) => `<i style="left:calc(8px + (100% - 16px)*${(m.t / end).toFixed(4)})"></i>`).join("") + turns.map((q) => `<i class="turn" style="left:calc(7px + (100% - 16px)*${(q.m.t / end).toFixed(4)})"></i>`).join("");
    const peak = (t) => st.samples.reduce((n, s) => Math.max(n, s.towns.filter((o) => o === t.id).length), 0);
    const button = (act, icon, text, cls = "second") => $e(act, De(icon, 17) + text, "", cls);
    return `<section class="window panel chronicle" role="dialog" aria-modal="true" aria-label="Chronicle of the war">
      <div class="top">${nr(me.faction)}${Pr("Chronicle \u00b7 " + (g.options.road ? roadTitle(g.options) : Wn[g.options.map].name), won ? "Victory" : "Defeat")}${En("close", "X", "Return \u00b7 Esc", 20)}</div>
      <p class="lead">${gwText(chLead(g))}</p>
      <div class="chGrid"><div>
        <div class="chMap" style="width:${size.w}px"><canvas id="chMap" width="${Math.round(size.w * 2)}" height="${Math.round(size.h * 2)}" style="width:${size.w}px;height:${size.h}px"></canvas><div class="chNow" id="chNow"></div></div>
        <div class="chBar" style="width:${size.w}px">${$e("chronicle:play", De("Play", 16), "Replay the war", "second")}<div class="chTrack">${marks}<input type="range" id="chAt" min="0" max="${Math.ceil(end)}" step="1" value="${Math.ceil(end)}" aria-label="Moment in the war"></div><span class="chClock" id="chClock">${Go(end)}</span></div>
      </div><div>
        ${turns.length ? `<h3 class="chHead">${turns.length > 1 ? "The days that decided it" : "The day that decided it"}</h3><div class="chTurns">${turns.map((q) => `<button data-act="chronicle:at:${q.m.t}"><time>${Go(q.m.t)}</time><b>${q.m.text}</b><em class="${q.swing > 0 ? "up" : "down"}">${q.swing > 0 ? "In our favour" : "Against us"}</em><small>${cost(q.m)}</small></button>`).join("")}</div>` : ""}
        <h3 class="chHead">Army strength</h3><div class="chGraph"><canvas id="chGraph"></canvas></div>
        <table class="chTable"><thead><tr><th>Realm</th><th>Slain</th><th>Lost</th><th>Trained</th><th>Most towns</th><th>Gathered</th></tr></thead><tbody>${g.teams.map((t) => `<tr class="${t.out ? "gone" : ""}"><td><i style="background:${Ui[t.id]}"></i>${Ht[t.faction].name}${t.id ? "" : "<small>you</small>"}${t.out ? "<small>fell " + Go(t.fallenAt || 0) + "</small>" : ""}</td><td>${t.totals.kills}</td><td>${t.totals.lost}</td><td>${t.totals.trained}</td><td>${peak(t)}</td><td>${RA(t.totals.gathered)}</td></tr>`).join("")}</tbody></table>
      </div></div>
      <footer>${button("close", "Eye", "Look at the field")}${button("drawer:battle", "Flag", "Team results")}${button("loads", "History", "Load game")}${button("new", "Flag", "New war", "prime")}</footer></section>`;
  }

  // Land as soft shapes: each pixel belongs to the side with the most weight from the coarse record, with a bright seam between rivals.
  function chLand(c, st, t) {
    const { g } = c, W = Math.ceil(roadW / 16), H = Math.ceil(g.height / 16), n = g.options.alliances, px = 132, py = Math.round(px * g.height / roadW);
    const i = stAt(st, t), a = st.samples[i], b = st.samples[Math.min(i + 1, st.samples.length - 1)], mix = b.t > a.t ? Ie((t - a.t) / (b.t - a.t), 0, 1) : 0;
    c.land ??= document.createElement("canvas"), c.land.width = px, c.land.height = py;
    const x = c.land.getContext("2d"), img = x.createImageData(px, py), own = new Int8Array(px * py);
    c.hues ??= Array.from({ length: n }, (_, s) => { const h = parseInt(Ui[g.teams.find((q) => q.alliance === s).id].slice(1), 16); return [h >> 16, h >> 8 & 255, h & 255]; });
    const w = new Float32Array(n);
    for (let y = 0; y < py; y++) for (let k = 0; k < px; k++) {
      const u = Ie((k + 0.5) / px * W - 0.5, 0, W - 1), v = Ie((y + 0.5) / py * H - 0.5, 0, H - 1), i0 = Math.floor(u), j0 = Math.floor(v), fu = u - i0, fv = v - j0;
      w.fill(0);
      // A wide round kernel turns square cells into natural borders.
      let sum = 0;
      for (let dj = -1; dj <= 2; dj++) for (let di = -1; di <= 2; di++) {
        const q = Math.max(0, 1 - ((di - fu) ** 2 + (dj - fv) ** 2) / 3.4) ** 2;
        if (!q) continue;
        const cell = Ie(i0 + di, 0, W - 1) + Ie(j0 + dj, 0, H - 1) * W, p = a.land[cell], r = b.land[cell];
        sum += q, p !== "." && (w[p] += q * (1 - mix)), r !== "." && (w[r] += q * mix);
      }
      let top = -1, best = 0.4 * sum;
      for (let s = 0; s < n; s++) w[s] > best && (best = w[s], top = s);
      own[k + y * px] = top;
    }
    for (let y = 0; y < py; y++) for (let k = 0; k < px; k++) {
      const p = k + y * px, o = own[p], d = p * 4;
      if (o < 0) continue;
      let seam = false, edge = false;
      for (const q of [k > 0 ? p - 1 : p, k < px - 1 ? p + 1 : p, y > 0 ? p - px : p, y < py - 1 ? p + px : p]) own[q] !== o && (edge = true, own[q] >= 0 && (seam = true));
      const [r, gr, bl] = seam ? [255, 226, 158] : c.hues[o];
      img.data[d] = r, img.data[d + 1] = gr, img.data[d + 2] = bl, img.data[d + 3] = seam ? 245 : edge ? 190 : 92;
    }
    x.putImageData(img, 0, 0);
  }
  function chDraw(c, app) {
    const { g } = c, st = g.war.story, m = Bt("chMap");
    if (!m || !st.samples.length) return;
    const x = m.getContext("2d"), w = m.width, h = m.height, k = w / roadW, t = c.at, s = st.samples[stAt(st, t)];
    if (!c.base) {
      c.base = document.createElement("canvas"), c.base.width = w, c.base.height = h;
      const y = c.base.getContext("2d");
      y.filter = "saturate(.55) brightness(.8) contrast(.92)", y.drawImage(app.view.land.map, 0, 0, w, h), y.filter = "none";
      y.fillStyle = "#c9a96a22", y.fillRect(0, 0, w, h);
      const v = y.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56);
      v.addColorStop(0, "#0a141800"), v.addColorStop(1, "#0a1418a8"), y.fillStyle = v, y.fillRect(0, 0, w, h);
    }
    x.drawImage(c.base, 0, 0), chLand(c, st, t), x.imageSmoothingEnabled = true, x.imageSmoothingQuality = "high", x.drawImage(c.land, 0, 0, w, h);
    const glyph = (d, px, pz, size, fill, rim = "#0b1417") => {
      x.save(), x.translate(px - size / 2, pz - size / 2), x.scale(size / 24, size / 24);
      const p = c.paths ??= new Map(), q = p.get(d) || (p.set(d, new Path2D(d)), p.get(d));
      x.lineJoin = "round", x.lineWidth = 5, x.strokeStyle = rim, x.stroke(q), x.fillStyle = fill, x.fill(q), x.restore();
    };
    g.sites.forEach((q, i) => {
      const o = s.towns[i];
      glyph(gwPlaces.town, q.x * k, q.z * k, 31, o >= 0 ? "#fff4d6" : "#a9aa9b", o >= 0 ? Ui[o] : "#0b1417");
    });
    for (const q of g.teams) {
      const alive = !q.out || (q.fallenAt || 0) > t;
      x.beginPath(), x.arc(q.home.x * k, q.home.z * k, 24, 0, 7), x.fillStyle = alive ? Ui[q.id] : "#3a4243", x.fill(), x.lineWidth = 5, x.strokeStyle = "#0b1417cc", x.stroke(), x.lineWidth = 2.4, x.strokeStyle = alive ? "#fff0c2" : "#7d8683", x.stroke();
      glyph(gwPlaces.hall, q.home.x * k, q.home.z * k, 26, alive ? "#fff4d6" : "#9aa39f", "#0b141788");
    }
    let now = null;
    for (const q of st.moments) {
      if (q.x == null || q.kind === "age" || q.t > t + 1) continue;
      const age = Math.max(0, t - (q.end || q.t)), span = Math.max(40, g.time / 22);
      if (q.kind === "battle") {
        // Old fields stay as faint scars, live ones burn.
        const live = age < span ? 1 - age / span : 0, r = 9 + 2.3 * Math.sqrt(q.size);
        x.save(), x.translate(q.x * k, q.z * k), x.globalAlpha = 0.28 + 0.72 * live;
        if (live) x.beginPath(), x.arc(0, 0, r * (1.3 + 0.5 * (1 - live)), 0, 7), x.fillStyle = "#ff8a4a" + Math.round(live * 90).toString(16).padStart(2, "0"), x.fill();
        x.lineCap = "round";
        for (const [lw, color] of [[8, "#1a0c08"], [4, live ? "#ffe6b0" : "#c9a98a"]]) x.lineWidth = lw, x.strokeStyle = color, x.beginPath(), x.moveTo(-r * 0.6, -r * 0.6), x.lineTo(r * 0.6, r * 0.6), x.moveTo(r * 0.6, -r * 0.6), x.lineTo(-r * 0.6, r * 0.6), x.stroke();
        x.restore();
      }
      age < span && (!now || (q.size || 0) >= (now.size || 0) * (1 - (t - q.t) / (4 * span))) && (now = q);
    }
    c.pin && (now = c.pin);
    const text = now ? `<time>${Go(now.t)}</time>${now.text}` : "";
    c.text !== text && (Bt("chNow").innerHTML = c.text = text), Bt("chClock").textContent = Go(t);
    const at = Bt("chAt");
    document.activeElement !== at && (at.value = t), c.drawn = t, chGraph(c, app);
  }
  function chGraph(c) {
    const e = Bt("chGraph"), { g } = c, st = g.war.story;
    if (!e) return;
    const r = Math.min(2, devicePixelRatio || 1), W = e.clientWidth, H = 132;
    (e.width !== Math.round(W * r)) && (e.width = Math.round(W * r), e.height = H * r);
    const x = e.getContext("2d"), end = Math.max(1, g.time), top = Math.max(1, ...st.samples.flatMap((s) => s.army)), left = 4, bottom = H - 18;
    x.setTransform(r, 0, 0, r, 0, 0), x.clearRect(0, 0, W, H);
    const X = (t) => left + (W - left - 6) * t / end, Y = (v) => bottom - (bottom - 10) * v / top;
    x.strokeStyle = "#d3b67b26", x.lineWidth = 1, x.fillStyle = "#93a09b", x.font = "11px Inter, sans-serif", x.textBaseline = "alphabetic";
    const step = [60, 120, 300, 600, 1200, 1800].find((q) => end / q <= 7) || 3600;
    for (let t = 0; t <= end; t += step) x.beginPath(), x.moveTo(Math.round(X(t)) + 0.5, 8), x.lineTo(Math.round(X(t)) + 0.5, bottom), x.stroke(), x.textAlign = t ? "center" : "left", X(t) < W - 14 && x.fillText(t ? t / 60 + " min" : "Start", X(t), H - 4);
    x.beginPath(), x.moveTo(left, bottom + 0.5), x.lineTo(W - 6, bottom + 0.5), x.strokeStyle = "#d3b67b55", x.stroke();
    for (const t of [...g.teams].reverse()) {
      x.beginPath();
      st.samples.forEach((s, i) => { i ? x.lineTo(X(s.t), Y(s.army[t.id])) : x.moveTo(X(s.t), Y(s.army[t.id])); });
      x.lineJoin = "round", x.lineWidth = t.id ? 1.7 : 2.6, x.strokeStyle = Ui[t.id], x.globalAlpha = t.id ? 0.85 : 1, x.stroke(), x.globalAlpha = 1;
    }
    const s = st.samples[stAt(st, c.at)];
    x.beginPath(), x.moveTo(X(c.at), 6), x.lineTo(X(c.at), bottom), x.lineWidth = 1.3, x.strokeStyle = "#ffe9b8", x.stroke();
    for (const t of g.teams) t.out && (t.fallenAt || 0) < c.at || (x.beginPath(), x.arc(X(s.t), Y(s.army[t.id]), 3.4, 0, 7), x.fillStyle = Ui[t.id], x.fill(), x.lineWidth = 1.4, x.strokeStyle = "#0f1b1f", x.stroke());
  }

  gwOn("chronicle", {
    install(app) {
      const css = document.createElement("style");
      css.textContent = chCss, document.head.append(css);
      Bt("modal").addEventListener("input", (e) => {
        e.target.id === "chAt" && chState && (chState.playing = false, chState.pin = null, chState.at = Number(e.target.value), e.stopPropagation());
      });
    },
    leaving() { chState = null; },
    dialog(hud, name) {
      if (name !== "end" || hud.g.trial || hud.g.winner === null || !(hud.g.war.story?.samples.length > 1)) return;
      stFinish(hud.g);
      const html = chPage(hud);
      // The war replays once by itself, then rests on the last day.
      chState && !matchMedia("(prefers-reduced-motion: reduce)").matches && (chState.at = 0, chState.playing = true);
      return html;
    },
    act(app, name, what, value) {
      if (name !== "chronicle" || !chState) return;
      what === "play" ? (chState.pin = null, chState.playing = !chState.playing, chState.playing && chState.at >= chState.g.time - 1 && (chState.at = 0)) : what === "at" && (chState.playing = false, chState.pin = chState.turns.find((q) => q.m.t === Number(value))?.m, chState.at = Math.min(chState.g.time, (chState.pin?.end || Number(value)) + 4));
      document.activeElement?.blur?.();
      return true;
    },
    frame(app, dt) {
      const c = chState;
      if (!c || app.hud.modal !== "end" || !Bt("chMap")) return;
      c.playing && (c.at += dt * c.g.time / Ie(c.g.time / 90, 9, 20), c.at >= c.g.time && (c.at = c.g.time, c.playing = false));
      const b = Bt("modal").querySelector('[data-act="chronicle:play"]'), icon = c.playing ? "Pause" : c.at >= c.g.time - 1 ? "RotateCcw" : "Play";
      b && c.icon !== icon && (c.icon = icon, b.innerHTML = De(icon, 16)), c.drawn !== c.at && chDraw(c, app);
    },
  });
