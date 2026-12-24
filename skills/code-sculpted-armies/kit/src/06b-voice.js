  // ===== Sound of command and war =====
  // Every troop role answers in its own material: steel, wood, string, hooves, winch. The music has four levels of war.
  if (typeof B0 !== "undefined") {
    const measure = B0.prototype.measure;
    // kind: "select" or "order". n: how many answer. Built from the same synth voices as the other cues.
    B0.prototype.answer = function (role, kind, n = 1) {
      const x = this.ctx;
      if (!x || !this.master) return;
      const now = x.currentTime + 7e-3, key = "answer" + kind;
      if (now - (this.last.get(key) || 0) < 0.09) return;
      this.last.set(key, now);
      const o = this.effects, go = kind === "order", f = ni(0.94, 1.06), many = Math.min(1, 0.55 + 0.15 * Math.sqrt(n));
      const noise = (at, len, vol, hz, q = 0.9) => this.rustle(o, 0, now + at, len, vol * many, hz * f, q);
      const tone = (at, len, vol, a, b = a, w = "sine") => this.tone(o, 0, now + at, len, vol * many, a * f, b * f, w);
      const wood = (at, vol, hz) => { tone(at, 0.09, vol, hz, hz * 0.82), noise(at, 0.06, vol * 1.1, hz * 4.2); };
      const steel = (at, vol, hz) => { for (const [m, v, d] of [[1, 1, 0.42], [2.76, 0.5, 0.25], [5.4, 0.26, 0.14]]) tone(at, d, vol * v, hz * m, hz * m * 0.995); };
      switch (role) {
        case "foot": noise(0, 0.13, 0.05, 3600, 0.7), steel(0.03, 0.026, 830), go && (steel(0.15, 0.02, 990), wood(0.17, 0.06, 150)); break;
        case "spear": wood(0, 0.075, 235), wood(0.055, 0.05, 260), go && (wood(0.2, 0.09, 170), noise(0.2, 0.12, 0.05, 420)); break;
        case "shock": wood(0, 0.085, 140), noise(0.01, 0.16, 0.07, 520), go && (steel(0.12, 0.022, 540), wood(0.21, 0.1, 118)); break;
        case "bow": tone(0, 0.19, 0.055, 392, 205), noise(0.012, 0.1, 0.04, 2500), go && (tone(0.13, 0.17, 0.045, 440, 230), noise(0.14, 0.2, 0.045, 1700)); break;
        case "horse": noise(0, 0.2, 0.075, 900, 0.6), noise(0.05, 0.22, 0.05, 1500, 0.5), go && [0.16, 0.26, 0.33].forEach((t, i) => { wood(t, 0.06 - i * 0.008, 122), noise(t, 0.07, 0.05, 420); }); break;
        case "siege": [0, 0.07, 0.14].forEach((t) => wood(t, 0.05, 420)), go && ([0.21, 0.28, 0.35].forEach((t) => wood(t, 0.045, 380)), noise(0.2, 0.5, 0.075, 190)); break;
        case "support": steel(0, 0.03, 1180), go && steel(0.14, 0.024, 1570); break;
        default: wood(0, 0.06, 330), go && wood(0.1, 0.075, 250);
      }
      go && n >= 12 && this.drum(o, 0, now + 0.05, 0.07 + 0.002 * Math.min(40, n), 82);
    };
    // War level 0 calm, 1 skirmish (the old battle score), 2 battle, 3 the day everything hangs on.
    B0.prototype.measure = function (e, t, n, s) {
      const heat = s ? Math.max(1, this.heat || 1) : 0;
      measure.call(this, e, t, n, s);
      if (heat < 2) return;
      const { midi: r, scale: o, strains: a, pulse } = this.theme, c = pulse * 0.89, d = t % 6, u = Math.floor(t / 6) % 8, h = pb[Math.floor(t / 48) % pb.length], p = a[Math.max(0, h)][u];
      const note = (i) => r + o[(i - 1) % 7] + 12 * Math.floor((i - 1) / 7), m = +p[0], low = note(m) - (m < 4 ? 24 : 36);
      this.drum(this.score, 0.12, e + 0.01, (d % 2 === 0 ? 0.062 : 0.034) * (heat === 3 ? 1.35 : 1), d === 0 ? 62 : 78);
      this.tone(this.score, 0.05, e, c * 0.72, d % 3 === 0 ? 0.034 : 0.022, P0(low + 12) * 0.996, P0(low + 12), "viol", 0.03);
      if (heat < 3) return;
      d === 0 && (this.tone(this.score, -0.3, e, c * 5.4, 0.05, P0(low + 12) * 0.98, P0(low + 12), "horn", 0.12), this.tone(this.score, 0.3, e, c * 5.4, 0.034, P0(low + 19) * 0.98, P0(low + 19), "horn", 0.16));
      d === 5 && u % 2 && (this.drum(this.score, -0.2, e + c * 0.5, 0.07, 96), this.rustle(this.score, 0.3, e, 0.5, 0.035, 5200, 0.5, 0.01));
    };
    // A company runs at the enemy: some of them roar, an open A from rough throats. n: how many run. At most once in three seconds, and never loud
    B0.prototype.roar = function (pan, n, vol) {
      const x = this.ctx; if (!x || !this.master || x.state !== "running" || this.paused) return;
      const now = x.currentTime + 0.01; if (now - (this.last.get("roar") || -9) < 3 || this.field?.live.size > 15) return; this.last.set("roar", now);
      const many = Math.min(6, 2 + Math.round(n / 7)), long = ni(1.0, 1.3), out = this.voice(this.effects, pan, now, long, 0.25 * vol * Math.min(1, 0.45 + n / 40), 0.16, false), sum = x.createGain(); sum.gain.value = 0.9 / Math.sqrt(many);
      for (const [hz, q, g] of [[640, 4.5, 1], [1080, 6, 0.62], [2500, 5, 0.20], [240, 1.4, 0.30]]) { const f = x.createBiquadFilter(), a = x.createGain(); f.type = "bandpass", f.frequency.setValueAtTime(hz * 0.8, now), f.frequency.linearRampToValueAtTime(hz, now + 0.2), f.frequency.linearRampToValueAtTime(hz * 0.86, now + long), f.Q.value = q, a.gain.value = g, sum.connect(f).connect(a).connect(out); }
      for (let i = 0; i < many; i++) {
        const o = x.createOscillator(), w = x.createOscillator(), a = x.createGain(), g = x.createGain(), hz = ni(108, 176), t = now + ni(0, 0.22);
        o.type = "sawtooth", o.frequency.setValueAtTime(hz * 0.82, t), o.frequency.linearRampToValueAtTime(hz * ni(1.08, 1.25), t + 0.22), o.frequency.linearRampToValueAtTime(hz * 0.8, now + long);
        w.frequency.value = ni(24, 41), a.gain.value = hz * 0.07, w.connect(a).connect(o.frequency); // (a rough throat flutters some thirty times a second)
        g.gain.setValueAtTime(0, t), g.gain.linearRampToValueAtTime(ni(0.6, 1), t + 0.10), g.gain.linearRampToValueAtTime(0, now + long * ni(0.75, 1)), o.connect(g).connect(sum), o.start(t), w.start(t), o.stop(now + long), w.stop(now + long);
      }
      this.rustle(this.effects, pan, now, long, 0.035 * vol, 1500, 0.7, 0.2);
    };
    // Two lines meet: bodies and boards, then iron. n: how many blows fell in that moment. What comes soon after is only an echo of it
    B0.prototype.shock = function (pan, n, vol) {
      const x = this.ctx; if (!x || !this.master || x.state !== "running" || this.paused) return;
      const now = x.currentTime + 0.005, since = now - (this.last.get("shock") || -9); if (since < 0.32 || this.field?.live.size > 16) return; this.last.set("shock", now);
      const o = this.effects, v = vol * Math.min(1, 0.4 + n / 9) * (since < 2.5 ? 0.45 : 1), f = ni(0.92, 1.08);
      this.drum(o, pan, now, 0.23 * v, 58 * f), this.rustle(o, pan, now, 0.30, 0.20 * v, 210 * f, 0.7), this.rustle(o, pan, now + 0.015, 0.16, 0.10 * v, 1250 * f, 0.6);
      for (let i = 0, k = Math.min(5, 1 + n); i < k; i++) { const t = now + ni(0, 0.16), p = pan + ni(-0.25, 0.25), hz = ni(150, 270); this.tone(o, p, t, 0.10, 0.11 * v, hz, hz * 0.78), this.rustle(o, p, t, 0.05, 0.10 * v, hz * 5, 1.1); }
      for (let i = 0; i < 2; i++) { const t = now + ni(0.02, 0.18), hz = ni(620, 900); this.tone(o, pan + ni(-0.3, 0.3), t, 0.34, 0.020 * v, hz, hz * 0.995), this.tone(o, pan, t, 0.2, 0.012 * v, hz * 2.76, hz * 2.74); }
    };
    // Short phrases in the realm's own key.
    B0.prototype.sting = function (name) {
      if (!this.ctx || !this.master || !this.music) return;
      const now = this.ctx.currentTime + 0.03, k = this.theme.midi, o = this.score, horn = (m, at, len, v) => this.tone(o, 0, now + at, len, v, P0(k + m) * 0.96, P0(k + m), "horn", 0.07);
      if (now - (this.last.get("sting") || -9) < 6) return;
      this.last.set("sting", now);
      name === "won" ? (horn(-5, 0, 0.4, 0.09), horn(0, 0.34, 0.4, 0.1), horn(4, 0.68, 1.5, 0.09), horn(0, 0.68, 1.6, 0.06), this.drum(o, 0, now + 0.68, 0.14, 80)) :
      name === "lost" ? (horn(0, 0, 0.6, 0.08), horn(-2, 0.5, 0.6, 0.08), horn(-5, 1, 1.9, 0.085), this.drum(o, 0, now + 1, 0.15, 66)) :
      name === "word" && (this.lute(o, -0.1, now, k + 7, 0.09), this.lute(o, 0.1, now + 0.13, k + 12, 0.08));
    };
  }

  // How hot the war is where the player can see it.
  function voHeat(g) {
    if (g.time - g.me.lastFight >= 10) return 0;
    let n = 0, home = false;
    const hall = g.get(g.me.hall);
    for (const u of g.units) if (u.hp > 0 && g.time - u.hit < 5 && u.team >= 0 && gwRole(u.kind) !== "worker" && g.seen(u)) n++;
    if (hall && g.time - hall.hit < 8) home = true;
    const last = typeof wkList === "function" && wkList(g).some((w) => w.until && w.until - g.time < 60 && w.until > g.time);
    return home || last || n >= 34 ? 3 : n >= 12 ? 2 : 1;
  }

  gwOn("voice", {
    install(app) {
      const select = app.select.bind(app), ping = app.view.constructor.prototype.ping;
      // One answer for what was chosen, instead of the same knock for everyone.
      const play = app.audio.play.bind(app.audio);
      app.audio.play = (name, pan, gain) => {
        if ((name === "select" || name === "order") && app.troops.length) {
          const roles = {};
          for (const u of app.troops) { const r = gwRole(u.kind); roles[r] = (roles[r] || 0) + 1; }
          const role = Object.keys(roles).sort((a, b) => roles[b] - roles[a])[0];
          return app.audio.answer(role, name, app.troops.length);
        }
        return play(name, pan, gain);
      };
      // The marker on the ground (05q-quiet.js) says which order was understood.
      app.view.ping = function (point, color) {
        const said = app.gwOrder;
        ping.call(this, point, color);
        said && performance.now() - said.at < 80 && Object.assign(this.pings.at(-1), { say: said.kind, tx: said.x, tz: said.z, size: said.size });
      };
      app.select = select;
    },
    order(app, point, target, opt) {
      const g = app.game, mode = opt.order || app.mode, troops = app.troops;
      if (!troops.length) return;
      const foe = target && target.type !== "site" && g.hostile(0, target.team), works = troops.every((u) => u.kind === "villager");
      const kind = mode === "march" ? "march" : foe || ["attack", "focus", "breach", "flank"].includes(mode) ? "attack" : target?.type === "node" || target?.kind === "farm" && works ? "work" : works && target?.team === 0 ? "work" : target?.type === "site" ? "flag" : target?.team === 0 && Me[target.kind]?.seats ? "guard" : opt.fromMap && !works ? "march" : "move";
      app.gwOrder = { kind, at: performance.now(), x: target?.x ?? point.x, z: target?.z ?? point.z, size: target?.size || 0 };
    },
    captured(g, site, to, from) {
      const side = (t) => t >= 0 && g.teams[t].alliance === 0;
      g.voSting = side(to) ? from >= 0 ? "won" : null : side(from) ? "lost" : null;
    },
    frame(app, dt) {
      const g = app.game, a = app.audio;
      // Orders can be given while paused, so their markers must run on the wall clock.
      if (app.frozen) for (const p of app.view.pings) p.age += dt;
      if (g.voSting) a.sting?.(g.voSting), g.voSting = null;
      if (performance.now() < (app.voNext || 0)) return;
      app.voNext = performance.now() + 700;
      const heat = app.frozen ? 0 : voHeat(g);
      // Rise at once, calm down slowly.
      heat >= (a.heat || 0) ? (a.heat = heat, app.voCalm = 0) : (app.voCalm = (app.voCalm || 0) + 1) > 9 && (a.heat = heat, app.voCalm = 0);
    },
  });
