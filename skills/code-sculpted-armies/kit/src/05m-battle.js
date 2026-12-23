  // ===== Battle on screen: posture, thrown turf and dust, horns, and the balance of the fight in the feed =====
  // Nothing is drawn over the men. A charge is hooves, dust and flying turf; a braced line is planted spears; a flank blow is
  // men who stagger and turn; a rally is a raised standard (05q-standard.js), a cheer and a horn.
  // Reads the rules in 02m-morale.js. Shows only soldiers the player can see right now.
  var moV = { game: null, cheer: new Map(), struck: new Map(), set: new Map(), at: -1, fight: null, ribbon: null, word: "", wordAt: -9, rush: 0, rushAt: -1e9 };

  // ----- Posture: wavering men lean back and look round, broken men run bent, a rallied company cheers -----
  if (typeof S0 === "function") {
    const pose = S0.prototype.pose;
    S0.prototype.pose = function (actor, id) {
      pose.call(this, actor, id);
      const g = moV.game, u = g?.objects.get(id);
      u && (u.rout || u.morale < 45 || moV.cheer.size || moV.struck.size) && moPose(actor, u, g.time);
    };
  }
  // How hard a man flinches right now, 0..1, and from where: struck in the flank, or beside one who was. Any soldier model may use it.
  function qtFlinch(u, time) {
    const q = moV.struck.get(u.id), t = q ? (time - q.at) / 0.62 : 1;
    return t >= 0 && t < 1 ? { k: q.k * Math.sin(Math.PI * Math.min(1, t * 1.5 + 0.12)) * (1 - t * 0.4), angle: q.angle } : null;
  }
  function moPose(actor, u, time) {
    const r = l0.get(actor);
    if (!r || r.engine || r.fall || u.kind === "villager") return;
    const hurt = moV.struck.size && qtFlinch(u, time);
    if (hurt) actor.position.x += Math.sin(hurt.angle) * 0.12 * hurt.k, actor.position.z += Math.cos(hurt.angle) * 0.12 * hurt.k;
    // A soldier with other bones reads these on his next pose: flinch 0..1, flee 0..1, cheer 0..1.
    if (!r.body) { const q = moV.cheer.get(u.id); r.mood = { at: time, flinch: hurt ? hurt.k : 0, flee: u.rout > 0 ? 1 : Ie(1 - (u.morale ?? 100) / 45, 0, 0.6), cheer: q > time ? Math.min(1, (q - time) * 2) : 0 }; return; }
    if (hurt) {
      const turn = hurt.angle - actor.rotation.y, k = hurt.k;
      r.body.rotation.x += 0.34 * k * Math.cos(turn), r.body.rotation.z -= 0.34 * k * Math.sin(turn);
      r.head && (r.head.rotation.y += Math.atan2(-Math.sin(turn), -Math.cos(turn)) * 0.45 * k);
    }
    const cheer = moV.cheer.get(u.id), w = u.id * 2.1;
    if (u.rout > 0) {
      r.body.rotation.x += r.mount ? 0.42 : 0.34;
      r.head && (r.head.rotation.y += Math.sin(time * 1.6 + w) > 0.55 ? 1.05 : 0);
      r.left && (r.left.rotation.x -= 0.75 + 0.3 * Math.sin(time * 11 + w));
    } else if (cheer > time) {
      const k = Math.min(1, (cheer - time) * 2.5);
      r.right && (r.right.rotation.x -= k * (2.35 + 0.3 * Math.sin(time * 12 + w)));
      r.body.rotation.x -= 0.09 * k, r.mount || (actor.position.y += 0.07 * k * Math.abs(Math.sin(time * 7 + w)));
    } else if (u.rout < 0 || u.morale < 45) {
      const k = u.rout < 0 ? 0.6 : Ie((45 - u.morale) / 25, 0.35, 1);
      r.head && (r.head.rotation.y += k * 0.95 * Math.sin(time * 1.9 + w), r.head.rotation.x += 0.12 * k);
      if (u.swing && !u.swing.spent) return;
      r.body.rotation.x -= 0.17 * k;
      // A half step back and forward again.
      const b = 0.13 * k * Math.max(0, Math.sin(time * 1.35 + w));
      actor.position.x -= Math.sin(actor.rotation.y) * b, actor.position.z -= Math.cos(actor.rotation.y) * b;
    }
  }

  // ----- Charge: dust behind and clods of turf thrown up by the hooves. Brace: a little dust where the butts strike the ground -----
  function moSteel(view, tools, time) {
    const g = view.game, air = view.air, look = lnLooks[g.options.map] || lnLooks.river, dust = g.options.map === "fjord" ? 0xdfe6e8 : g.options.map === "oasis" ? 0xe6c48e : 0xc9ae86, clod = g.options.map === "fjord" ? 0xd7dde0 : look.mud, near = view.view.span < 40;
    let own = 0, foe = 0;
    for (const u of g.units) {
      const k = te[u.kind], rush = k.mounted && u.momentum >= 1.3 && ou(u.kind) && !u.rout, set = !rush && u.rxUntil > g.time && u.steady >= 2;
      if (!rush && !set) { moV.set.size && !(u.rxUntil > g.time) && moV.set.delete(u.id); continue; }
      const a = view.models.get(u.id);
      if (!a?.visible || !g.seen(u)) continue;
      const x = a.position.x, y = a.position.y, z = a.position.z;
      if (rush) {
        g.friendly(0, u.team) ? own++ : foe++;
        const s = Math.sin(u.runAngle), o = Math.cos(u.runAngle), f = Ie((u.momentum - 1.3) / 1, 0, 1), n = view.quality ? 5 : 3;
        for (let i = 0; i < n; i++) {
          const q = (time * 1.7 + i / n + u.id * 0.37) % 1, back = 0.35 + q * 1.9, side = 0.32 * Math.sin(u.id * 1.7 + i * 2.6) * (0.4 + q);
          air.puff(x - s * back + o * side, 0.12 + 0.42 * q, z - o * back - s * side, 0.4 + 0.95 * q, 0.32 + 0.7 * q, i + u.id, dust, f * 0.46 * (1 - q) * Math.min(1, q * 6));
        }
        // Each hoof throws its clod: up, back and a little to the side.
        if (near) for (let i = 0; i < (view.quality ? 5 : 2); i++) {
          const beat = time * 2.3 + i * 0.27 + u.id * 0.61, q = beat % 1, w = Math.floor(beat) * 7.31 + i * 3.7 + u.id, r = qu(w, i), side = (r - 0.5) * 0.9, back = 0.2 + q * (1.1 + 0.9 * qu(i, w));
          const high = y + 0.05 + q * (1.5 + 1.1 * r) - q * q * (1.9 + 1.2 * r);
          high > 0.02 && tools.spark(x - s * back + o * side * (0.3 + q), high, z - o * back - s * side * (0.3 + q), (0.026 + 0.035 * qu(w, 3)) * (0.5 + 0.5 * f), i % 3 ? clod : 0x6f7a45, 0.7);
        }
      } else {
        const at = moV.set.get(u.id) ?? (moV.set.set(u.id, time), time), q = (time - at) / 0.7;
        if (q >= 0 && q < 1 && near) for (const e of [-0.2, 0.2]) {
          const s = Math.sin(u.front), o = Math.cos(u.front);
          air.puff(x - s * 0.18 + o * e * (1 + q), y + 0.05 + 0.16 * q, z - o * 0.18 - s * e * (1 + q), 0.2 + 0.4 * q, 0.14 + 0.24 * q, u.id, dust, 0.34 * (1 - q));
        }
      }
    }
    // A horn when a wing of horse sets off: ours close by, theirs far away.
    const now = performance.now(), n = Math.max(own, foe);
    n >= 5 && moV.rush < 2 && now - moV.rushAt > 16e3 && (moV.rushAt = now, view.game && moV.play?.("horn", 0, own >= foe ? 0.4 : 0.22)), n ? moV.rush = n : moV.rush > 0 && (moV.rush -= 0.05);
  }

  // ----- The balance of the biggest fight on screen, first in the feed: both sides' men and spirit, and one word -----
  function moFight(view) {
    const g = view.game, side = g.me.alliance, spots = [];
    for (const u of g.units) {
      if (u.hp <= 0 || u.post || !moKind(u.kind).fight || !g.seen(u)) continue;
      const hot = g.time - u.hit < 3 || u.focus && g.time - (u.lastSwing || -9) < 3;
      if (!hot) continue;
      const s = spots.find((s) => (s.x - u.x) ** 2 + (s.z - u.z) ** 2 < 90);
      s ? (s.n++, s.x += (u.x - s.x) / s.n, s.z += (u.z - s.z) / s.n) : spots.push({ x: u.x, z: u.z, n: 1 });
    }
    let best = null, top = 0;
    for (const s of spots) {
      if (!view.inFrame(s, -1)) continue;
      const f = { x: s.x, z: s.z, us: { n: 0, v: 0, m: 0, run: 0, team: -1, by: {} }, foe: { n: 0, v: 0, m: 0, run: 0, team: -1, by: {} } };
      g.nearby(s, 11, (u) => {
        const t = g.teams[u.team], k = moKind(u.kind);
        if (!t || !k.fight || !g.seen(u) || u.post && !(g.time - u.hit < 3)) return;
        const q = t.alliance === side ? f.us : f.foe, v = k.worth * (0.35 + 0.65 * u.hp / u.max);
        q.by[u.team] = (q.by[u.team] || 0) + 1;
        u.rout > 0 ? q.run++ : (q.n++, q.v += v, q.m += v * (u.morale ?? 100) / 100);
      });
      const size = Math.min(f.us.n + f.us.run, f.foe.n + f.foe.run) * 2 + s.n;
      // The fight already shown keeps its place unless another is clearly bigger.
      const w = size * (moV.fight && $(moV.fight, s) < 60 ? 1.4 : 1);
      f.us.n + f.us.run >= 4 && f.foe.n + f.foe.run >= 4 && size >= 12 && w > top && (top = w, best = f);
    }
    if (best) for (const q of [best.us, best.foe]) q.team = Number(Object.entries(q.by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0), q.spirit = q.v ? q.m / q.v * (1 - q.run / (q.n + q.run)) : 0;
    return best;
  }
  function moWord(f) {
    const a = f.us, b = f.foe, bad = a.run / (a.n + a.run || 1), good = b.run / (b.n + b.run || 1);
    if (bad > 0.34 && bad >= good || a.spirit < 0.36 && b.spirit > a.spirit) return "Breaking";
    if (good > 0.25 || b.spirit < 0.42 && a.spirit > b.spirit + 0.1 || a.v > b.v * 1.8 && a.spirit > 0.6) return "Winning";
    if (a.spirit < 0.62 || a.v < b.v * 0.6) return "Wavering";
    return "Holding";
  }
  function moRibbon(view, app) {
    const el = moV.ribbon, box = Bt("huFeed");
    if (!el || !box) return;
    el.parentNode === box || box.append(el);
    const g = view.game, now = performance.now();
    if (!(now - moV.at < 330)) {
      moV.at = now;
      const f = app?.hud?.modal || g.winner !== null || g.trial ? null : moFight(view);
      if (f) {
        moV.fight ? (Object.assign(moV.fight, { us: f.us, foe: f.foe }), moV.fight.to = f) : (moV.fight = f, f.to = f), moV.last = now;
        const word = moWord(f);
        (word === moV.word || now - moV.wordAt > 1100) && (word !== moV.word && (moV.wordAt = now), moV.word = word);
        const part = (q) => `<b>${q.n + q.run}</b><i style="--c:${Ui[q.team]}"><u style="transform:scaleX(${Math.max(0.03, q.spirit).toFixed(2)})"></u></i>`;
        const html = `<div class="moUs">${part(f.us)}</div><strong class="mo${moV.word}">${moV.word}</strong><div class="moFoe">${part(f.foe)}</div><em style="--p:${(100 * f.us.v / (f.us.v + f.foe.v || 1)).toFixed(0)}%;--a:${Ui[f.us.team]};--b:${Ui[f.foe.team]}"></em>`;
        html !== moV.html && (el.innerHTML = moV.html = html);
      } else now - (moV.last || 0) > 1600 && (moV.fight = null);
    }
    const f = moV.fight, on = !!f && !!app?.hud;
    on !== moV.shown && el.classList.toggle("on", moV.shown = on);
  }

  if (typeof document !== "undefined") gwOn("battle", {
    install(app) {
      const s = document.createElement("style");
      s.textContent = `
#huFeed > #moRibbon{order:-1;position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:0 10px;width:100%;padding:7px 11px 10px;border:1px solid #bb9e6655;border-radius:8px;background:linear-gradient(115deg,#24343ae0,#131d23e0);pointer-events:none}
#huFeed > #moRibbon:not(.on){display:none}
#moRibbon strong{font:600 14px/1.1 var(--serif);letter-spacing:.02em;color:var(--gold);min-width:64px;text-align:center}
#moRibbon .moBreaking{color:var(--red)}#moRibbon .moWinning{color:var(--mint)}#moRibbon .moWavering{color:#ffc56e}
#moRibbon div{display:flex;align-items:center;gap:7px}#moRibbon .moFoe{flex-direction:row-reverse}
#moRibbon b{font:600 15px/1 Inter,Arial,sans-serif;font-variant-numeric:tabular-nums;color:var(--pale);min-width:18px;text-align:center}
#moRibbon i{flex:1;height:8px;border-radius:4px;background:#0b1114;box-shadow:inset 0 0 0 1px #ffffff1f;overflow:hidden}
#moRibbon u{display:block;height:100%;background:var(--c);transform-origin:left;transition:transform .4s;box-shadow:inset 0 1px 0 #ffffff66}
#moRibbon .moFoe u{transform-origin:right}
#moRibbon em{position:absolute;left:10px;right:10px;bottom:4px;height:2px;border-radius:1px;background:linear-gradient(90deg,var(--a) var(--p),#0b1114 var(--p),#0b1114 calc(var(--p) + 1.5%),var(--b) calc(var(--p) + 1.5%))}`;
      document.head.append(s);
      const el = moV.ribbon = document.createElement("div");
      el.id = "moRibbon", el.setAttribute("aria-hidden", "true"), moV.play = (...a) => app.audio.play(...a);
    },
    leaving() { moV.cheer.clear(), moV.struck.clear(), moV.set.clear(), moV.fight = null; },
    frame(app) { moV.game = app.game; },
    effect(view, e) {
      const g = view.game;
      if (e.name === "scatter") return true;
      if (e.name !== "rout" && e.name !== "rally" && e.name !== "flank" && e.name !== "brace") return;
      if (!g.visible[Le(e.x, e.z)] || !view.inFrame(e, 1)) return true;
      const u = g.objects.get(e.id);
      if (e.name === "flank" && u && !u.rout) {
        // The man who is struck staggers; those beside him flinch away.
        const from = u.steady ? u.front : u.angle;
        g.nearby(u, 1.7, (v) => { v.team === u.team && v.hp > 0 && !v.post && moV.struck.set(v.id, { at: g.time + (v === u ? 0 : 0.05 + 0.12 * qu(v.id, 5)), k: v === u ? 1 : 0.55, angle: from }); });
      }
      if (e.name === "rout") u && qwDrop(view, u, 0.25);
      if (e.name === "rally") {
        qtCheer(view, e), g.nearby(e, 5, (v) => { v.team === e.team && !(v.rout > 0) && moV.cheer.set(v.id, g.time + 1.9); });
        moV.cheer.set(e.id, g.time + 1.9);
      }
      return true;
    },
    scene(view, app, tools, time) {
      const g = moV.game = view.game;
      for (const [id, t] of moV.cheer) t < g.time && moV.cheer.delete(id);
      for (const [id, q] of moV.struck) (g.time - q.at > 0.7 || q.at > g.time + 1) && moV.struck.delete(id);
      moSteel(view, tools, time);
    },
    news(app, e) {
      if (e.name !== "rally" || e.team !== 0 || !app.view.inFrame(e, 0) || performance.now() - (moV.horn || -1e5) < 9e3) return;
      moV.horn = performance.now(), app.audio.play("horn", 0, 0.45);
    },
    overlay(view, app) { moRibbon(view, app); },
  });
