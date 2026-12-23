  // ===== Great Works and siege batteries: effects, sound, screen =====
  // Everything here reads the game and never changes it, apart from the buttons at the end.
  // A Work is announced to all, so its place, stage and clock may be shown. Shells and flashes need sight.
  Object.assign(gwPlaces, {
    wkCrown: "M11.2 0.8H12.8L13.5 7.2L17 10.6V13H20.6V22.4H14.2V17.6A2.2 2.2 0 0 0 9.8 17.6V22.4H3.4V13H7V10.6L10.5 7.2Z",
    wkGun: "M2.1 14.6L15.4 4.6L18.6 3.9L22 8.6L20.5 11.4L9 19.6A4.9 4.9 0 1 1 2.1 14.6ZM11 21H21.6V23H11Z",
    wkHost: "M4 1.4H6.4V3H21.4L17.6 8L21.4 13H6.4V22.6H4Z",
  });
  var wkMark = { crown: "wkCrown", gun: "wkGun", host: "wkHost", battery: "siege" };
  var wkFx = { bursts: [], flashes: [], waves: [], scars: [], shake: 0, view: null, scene: null, shafts: [] };

  // ----- Sound. Built from the game's own voices. -----
  function wkSound(app, name, p, gain = 1) {
    const a = app.audio, ctx = a?.ctx;
    if (!ctx || !a.master || ctx.state !== "running" || app.frozen && name !== "bell") return;
    const q = p ? app.view.project(p) : { x: innerWidth / 2, y: innerHeight / 2 }, pan = Ie((q.x / innerWidth - 0.5) * 1.8, -1, 1);
    const far = p && (q.x < -80 || q.y < -80 || q.x > innerWidth + 80 || q.y > innerHeight + 80), v = gain * (far ? 0.42 : 1), t = ctx.currentTime + 0.01, out = a.effects;
    const tone = (at, len, vol, f, g = f, wave = "sine", rise = 0.004) => a.tone(out, pan, t + at, len, vol * v, f, g, wave, rise), noise = (at, len, vol, f, q = 0.8, rise = 0.004) => a.rustle(out, pan, t + at, len, vol * v, f, q, rise);
    if (name === "cannon") tone(0, 1.9, 0.5, 74, 27), tone(0, 0.5, 0.34, 128, 46), noise(0, 0.28, 0.75, 1500, 0.4), noise(0.02, 1.5, 0.62, 170, 0.5), noise(0.35, 2.6, 0.2, 90, 0.6, 0.3);
    else if (name === "battery") tone(0, 0.7, 0.28, 96, 40), noise(0, 0.16, 0.4, 1300, 0.5), noise(0.01, 0.7, 0.3, 240, 0.6);
    else if (name === "whistle") tone(0, 2.1, 0.085, 1500, 380, "sine", 0.7), tone(0, 2.1, 0.05, 1530, 372, "triangle", 0.9), noise(0.3, 1.8, 0.06, 900, 3, 1.1);
    else if (name === "blast") tone(0, 1.5, 0.52, 88, 30), noise(0, 0.5, 0.75, 700, 0.4), noise(0.04, 1.9, 0.5, 130, 0.5), noise(0.25, 1.4, 0.16, 2600, 0.9, 0.1);
    else if (name === "thud") tone(0, 0.55, 0.26, 92, 44), noise(0, 0.45, 0.38, 420, 0.5);
    else if (name === "bell") for (const [r, w, d] of [[0.5, 0.5, 3.2], [1, 1, 2.8], [1.19, 0.45, 2], [1.56, 0.3, 1.5], [2, 0.42, 1.6], [2.66, 0.2, 0.9], [3.01, 0.16, 0.7]]) tone(0, d, 0.16 * w, 196 * r), tone(0, d * 0.9, 0.05 * w, 196.9 * r);
    else if (name === "horn") for (const [at, f, len] of [[0, 146.8, 0.62], [0.6, 220, 0.62], [1.2, 293.7, 1.9]]) tone(at, len, 0.13, f * 0.97, f, "horn", 0.07), tone(at, len, 0.07, f * 0.485, f * 0.5, "horn", 0.09);
    else if (name === "begin") a.drum(out, pan, t, 0.3 * v, 62), a.drum(out, pan, t + 0.42, 0.3 * v, 62), tone(0.8, 2.4, 0.12, 106, 110, "horn", 0.12), tone(0.8, 2.4, 0.08, 160, 164.8, "horn", 0.16);
    else if (name === "done") [0, 4, 7, 12, 16].forEach((n, i) => a.lute(out, pan, t + i * 0.13, 57 + n, 0.16 * v)), tone(0.7, 2.6, 0.12, 214, 220, "horn", 0.1), tone(0.7, 2.6, 0.09, 323, 329.6, "horn", 0.12), tone(0.7, 2.6, 0.08, 434, 440, "horn", 0.14);
    else if (name === "fall") a.drum(out, pan, t, 0.3 * v, 48), noise(0, 2.6, 0.5, 130, 0.5, 0.1), noise(0.5, 2, 0.25, 500, 0.5, 0.3), tone(0.3, 2.2, 0.11, 164.8, 146.8, "horn", 0.1), tone(1.2, 2.4, 0.11, 130.8, 110, "horn", 0.1);
  }

  // ----- Drawing in the world -----
  // Where a barrel ends, in map tiles.
  function wkMouth(g, id, x, z, yaw) {
    const m = wkFx.view?.models.get(id), p = m?.userData.pivot || [0, 2.4, 2], s = Math.sin(yaw), c = Math.cos(yaw);
    return { x: x + p[0] * c + p[2] * s, y: p[1], z: z + p[2] * c - p[0] * s };
  }
  function wkArc(g, s, p) {
    const from = wkMouth(g, s.from, s.x0, s.z0, Math.atan2(s.x - s.x0, s.z - s.z0)), d = Math.hypot(s.x - s.x0, s.z - s.z0), h = s.gun ? 10 + d * 0.17 : 2.4 + d * 0.17;
    return { x: from.x + (s.x - from.x) * p, y: Math.max(0.05, from.y * (1 - p) + Math.sin(p * Math.PI) * h), z: from.z + (s.z - from.z) * p };
  }
  // A shaft of light over a finished Crown whose clock is running and over a Host while it is called. Seen from any distance.
  function wkShaft(view, i) {
    if (wkFx.shafts[i]) return wkFx.shafts[i];
    // A flat sheet that always faces the camera. Bright in the middle, nothing at its edges and at its foot, which stands on the tip of the building:
    // begun lower it cut the building in two and washed out the half behind it.
    const g = new li(), pos = [], col = [], idx = [], n = 12, rows = [[0.3, 0, 0], [0.7, 1.6, 0.55], [1.1, 5, 0.8], [1.5, 14, 0.42], [2.2, 28, 0.13], [2.8, 44, 0]];
    for (const [r, y, c] of rows) for (let k = 0; k <= n; k++) { const a = k / n * 2 - 1, v = c * ((1 - a * a) ** 2 * 0.55 + Math.max(0, 1 - Math.abs(a) * 4.5) * 0.45); pos.push(a * r * 1.9, y, 0), col.push(v, v, v); }
    for (let r = 0; r < rows.length - 1; r++) for (let k = 0; k < n; k++) { const a = r * (n + 1) + k, b = a + n + 1; idx.push(a, a + 1, b + 1, a, b + 1, b); }
    g.setAttribute("position", new qt(pos, 3)), g.setAttribute("color", new qt(col, 3)), g.setIndex(idx);
    const m = new ci(g, new ln({ vertexColors: true, transparent: true, blending: 2, depthWrite: false, side: 2, opacity: 0.5, toneMapped: false }));
    return m.frustumCulled = false, m.renderOrder = 5, view.scene.add(m), wkFx.shafts[i] = m;
  }
  function wkPuff(tools, x, y, z, size, colour) {
    size > 0.02 && tools.smoke(x, y, z, size, colour);
  }
  function wkScene(view, app, tools, time, dt) {
    const g = view.game, f = wkFx, works = g.war?.works;
    if (f.scene !== view.scene) f.view = view, f.scene = view.scene, f.bursts = [], f.flashes = [], f.waves = [], f.scars = [], f.shafts = [], f.whistled = 0;
    if (!works) return;
    let shafts = 0;
    for (const b of wkAll(g)) {
      const d = Me[b.kind].wk, near = view.inFrame(b, 9), model = view.models.get(b.id), seen = model?.visible && gwSees(g, 0, b), info = model?.userData.wk;
      if (d.type === "crown" && b.done || d.type === "host" && b.done && b.wk.until > g.time) {
        if (view.inFrame(b, 30)) {
          const m = wkShaft(view, shafts++), beat = 1 + 0.12 * Math.sin(time * 1.7), left = wkHold - b.wk.held;
          m.visible = true, m.position.set(b.x, seen ? (info?.top || 10) - 0.7 : 0, b.z), m.scale.set(beat, 1, 1), m.rotation.y = view.view.angle;
          m.material.color.set(b.wk.stop ? 0xff5a3c : d.type === "host" ? Ui[b.team] : 0xffd27a), m.material.opacity = (d.type === "host" ? 0.42 : left < 60 ? 0.62 + 0.3 * Math.sin(time * 6) : 0.52) * (b.wk.stop ? 0.5 + 0.4 * Math.sin(time * 9) : 1);
        }
      }
      if (!near || !seen || !info) continue;
      const turn = b.rot * Mt, s = Math.sin(turn), c = Math.cos(turn), at = (x, z) => [b.x + x * c + z * s, b.z + z * c - x * s];
      if (b.done && info.fires) for (const [k, [x, y, z, size, turns]] of info.fires.entries()) {
        const yaw = turns ? turn + (model.userData.yaw || 0) : turn, px = b.x + x * Math.cos(yaw) + z * Math.sin(yaw), pz = b.z + z * Math.cos(yaw) - x * Math.sin(yaw);
        for (let i = 0; i < 5; i++) {
          const a = (time * 1.3 + i * 0.2 + k * 0.37) % 1, w = Math.sin(time * 9 + i * 2 + k) * 0.05 * size;
          tools.spark(px + w, y + a * 0.8 * size, pz + Math.cos(time * 7 + i + k) * 0.05 * size, 0.17 * size * (1 - a) + 0.02, a < 0.35 ? 0xfff0b0 : a < 0.7 ? 0xffb43c : 0xf26a22, 1.7);
        }
        const a = (time * 0.35 + k * 0.29) % 1;
        size > 0.5 && wkPuff(tools, px + a * 0.5, y + 0.8 * size + a * 1.9, pz, size * 0.7 * Math.sin(a * Math.PI), 0x6f6a68);
      }
      // Dust and chips where masons are at work.
      if (!b.done && b.workTick > g.ticks - 6 && d.type !== "battery") {
        const y = wkRise(info, b.progress), fr = info.frames[0];
        for (let i = 0; i < 7; i++) {
          const a = (time * 0.6 + i * 0.143) % 1, n = Math.floor(time * 0.6 + i * 0.143) + i * 13, [x, z] = at((qu(n, b.id) - 0.5) * fr[2], (qu(b.id, n) - 0.5) * fr[3]);
          wkPuff(tools, x, y + 0.1 + a * 0.7, z, 0.6 * Math.sin(a * Math.PI), 0xcfc3ab), i < 3 && tools.spark(x + a * 0.4, Math.max(0.05, y + 0.6 * a - 2.6 * a * a), z + a * 0.3, 0.06 * (1 - a), 0xffe0a0);
        }
      }
    }
    for (let i = shafts; i < f.shafts.length; i++) f.shafts[i].visible = false;
    // Shells in the air. One is drawn where the player can see the ground below it, or when it is his own.
    for (const s of works.shells) {
      const p = Ie((time - s.t0) / (s.at - s.t0), 0, 1), q = wkArc(g, s, p), own = g.friendly(0, s.team);
      if (!own && !g.visible[Le(Ie(q.x, 0, roadW - 0.1), Ie(q.z, 0, g.height - 0.1))]) continue;
      const big = s.gun ? 0.42 : 0.2;
      for (let i = 0; i < 3; i++) tools.spark(q.x, q.y, q.z, big * (1 - i * 0.12), i ? 0x2b2622 : 0x3a332e);
      for (let i = 1; i <= (s.gun ? 14 : 8); i++) {
        const e = wkArc(g, s, Math.max(0, p - i * (s.gun ? 0.006 : 0.013)));
        i < 5 && tools.spark(e.x, e.y, e.z, big * (0.8 - i * 0.14), i < 3 ? 0xffd070 : 0xff7a2c), wkPuff(tools, e.x, e.y, e.z, big * (0.9 + i * 0.16) * (1 - i / 16), i < 4 ? 0xd8b48c : 0x9a948e);
      }
      tools.shade(q.x, q.z, big * 3 + 0.5, 0.03);
      if (s.gun && s.id > (f.whistled || 0) && s.at - time < 2.2 && view.inFrame(s, 12) && app.audio) f.whistled = s.id, wkSound(app, "whistle", s, 1);
    }
    // Muzzle flash, smoke and impact.
    f.flashes = f.flashes.filter((e) => time - e.at < 3.6 && time >= e.at - 1);
    for (const e of f.flashes) {
      const a = Math.max(0, time - e.at), sx = Math.sin(e.yaw), sz = Math.cos(e.yaw), k = e.gun ? 1 : 0.42;
      if (a < 0.34) for (let i = 0; i < 44; i++) { const n = i / 44, r = (0.15 + n * 4.2) * k * (0.55 + a * 4), w = Math.sin(i * 2.4) * 0.2 * r, h = Math.cos(i * 3.7) * 0.16 * r; tools.spark(e.x + sx * r + sz * w, e.y + r * 0.4 + h, e.z + sz * r - sx * w, Math.sqrt(k) * (0.075 - n * 0.03) * (1 - a * 2.6), n < 0.3 ? 0xfffbe0 : n < 0.7 ? 0xffc04a : 0xff7a26, 1.6); }
      for (let i = 0; i < 18; i++) {
        const life = 1.5 + (i % 5) * 0.45, t = a / life;
        if (t >= 1) continue;
        const r = k * (0.7 + (i % 6) * 0.7) * (1 - Math.exp(-a * 3.4)), side = Math.sin(i * 2.4) * k * (0.35 + a * 0.75);
        wkPuff(tools, e.x + sx * r + sz * side, e.y + r * 0.36 + a * 0.5 * k + Math.cos(i * 1.7) * 0.3 * k, e.z + sz * r - sx * side, k * 2.3 * Math.sin(Math.PI * Math.min(1, 0.22 + t * 0.78)), a < 0.3 && i < 8 ? 0xffd9a0 : i % 3 ? 0xd9d4cb : 0xb9b2a8);
      }
    }
    f.bursts = f.bursts.filter((e) => time - e.at < 3 && time >= e.at - 1);
    for (const e of f.bursts) {
      const a = Math.max(0, time - e.at), k = e.gun ? 1 : 0.45;
      if (a < 0.42) for (let i = 0; i < 40; i++) { const w = i * 2.399, up = (i % 9) / 8, r = k * (0.25 + a * (8.5 - up * 5) * (0.5 + (i * 7 % 10) * 0.06)); tools.spark(e.x + Math.cos(w) * r, 0.15 + k * up * (0.6 + a * 9), e.z + Math.sin(w) * r, Math.sqrt(k) * 0.07 * (1 - a * 2.1), i % 3 ? 0xffb04a : 0xfff3cc, 1.9); }
      for (let i = 0; i < (e.gun ? 34 : 16); i++) {
        const w = i * 2.399, v = k * (1.4 + (i * 7 % 10) * 0.32), up = k * (5.5 + (i * 3 % 7) * 0.9), y = 0.2 + up * a - 6.2 * a * a;
        y > 0.02 && tools.spark(e.x + Math.cos(w) * v * a, y, e.z + Math.sin(w) * v * a, Math.sqrt(k) * (0.05 + (i % 4) * 0.028), i % 3 ? 0x4c3c2e : 0x6f5c46);
      }
      for (let i = 0; i < (e.gun ? 26 : 13); i++) {
        const w = i * 2.399, ring = i % 2, life = 1.3 + (i % 5) * 0.34, t = a / life, r = k * (ring ? 3.4 * (1 - Math.exp(-a * 3.2)) : 0.7 + a * 0.5), y = ring ? 0.25 + a * 0.2 : k * (0.5 + (i % 6) * 0.62) * (1 - Math.exp(-a * 4.5)) + a * 0.25;
        t < 1 && wkPuff(tools, e.x + Math.cos(w) * r, y, e.z + Math.sin(w) * r, k * (ring ? 1.7 : 2.3) * Math.sin(Math.PI * Math.min(1, 0.25 + t * 0.75)), ring ? 0xb39a78 : a < 0.35 ? 0x8f6e4e : 0x7d6c5c);
      }
    }
    f.scars = f.scars.filter((e) => time - e.at < 40 && time >= e.at - 1);
    for (const e of f.scars) view.inFrame(e, 3) && tools.shade(e.x, e.z, (e.gun ? 5.6 : 2.6) * (1 - ((time - e.at) / 40) ** 2), 0.018);
    // The Crown is won: fireworks over it until the player leaves.
    if (works.end) {
      const b = g.buildings.find((e) => e.kind === works.end.kind && e.team === works.end.team);
      if (b && view.inFrame(b, 24)) for (let i = 0; i < 6; i++) {
        const clock = time / 1.5 + i / 6, n = Math.floor(clock) * 7 + i, a = clock % 1, x = b.x + (qu(n, 3) - 0.5) * 24, z = b.z + (qu(5, n) - 0.5) * 24, y = 6 + qu(n, 11) * 6, colour = [0xffd36a, Ui[b.team], 0xfff4d2][n % 3];
        if (a < 0.25) tools.spark(x, y * a * 4, z, 0.06, 0xffe3a0, 2.6);
        else for (let k = 0; k < 56; k++) { const u = (a - 0.25) / 0.75 - (k % 2) * 0.05, w = (k >> 1) * 2.399, h = 1 - 2 * ((k >> 1) + 0.5) / 28; if (u < 0) continue; const r = 3.4 * (1 - (1 - u) ** 3), q = Math.sqrt(1 - h * h); tools.spark(x + Math.cos(w) * q * r, y + h * r - u * u * 1.6, z + Math.sin(w) * q * r, (k % 2 ? 0.045 : 0.065) * (1 - u), colour, 1.6); }
      }
    }
  }

  // ----- Rings on the ground -----
  // The circle of a crown, the fall of a shell and the reach of a gun: thin lines on the ground (05q-quiet.js).
  function wkGround(view, app, tools) {
    const g = view.game, works = g.war?.works;
    if (!works || !app.selected) return;
    const time = view.time;
    for (const b of wkAll(g)) {
      if (Me[b.kind].wk.type !== "crown" || !b.done || !view.inFrame(b, wkRing + 2)) continue;
      const side = qtSide(g, b.team), k = b.wk.stop ? 1 : qtV.picked.has(b.id) || qtV.over === b.id ? 0.75 : qtV.hold;
      k > 0.02 && (qtRim(b, wkRing, b.wk.stop ? "foe" : side, 0.55 * k, 1.3), qtArc(b, wkRing, b.wk.held / wkHold, side, 0.9 * k, 2.4));
    }
    for (const s of works.shells) {
      const own = g.friendly(0, s.team);
      if (!own && !g.visible[Le(s.x, s.z)] || !view.inFrame(s, 4)) continue;
      const r = (s.gun ? wkGun : wkBat).radius, left = Ie((s.at - time) / (s.at - s.t0), 0, 1), side = own ? "own" : "foe";
      // The shadow of the falling shot grows under it; a great gun also gives a line to run from, closing as the shot comes down.
      tools.shade(s.x, s.z, r * (0.5 + 1.1 * (1 - left)) * (s.gun ? 1.1 : 0.8), 0.03), qtRim(s, r, side, s.gun ? 0.85 : 0.4, s.gun ? 1.6 : 1.1), s.gun && qtRim(s, r * (1 + left * 1.4), side, 0.5 * (1 - left * 0.6), 1.2);
    }
    for (const e of wkFx.waves) { const a = (time - e.at) / 2.4; a > 0 && a < 1 && qtRim(e, 3 + a * 17, "own", 0.6 * (1 - a) ** 1.5, 1.6); }
    wkFx.waves = wkFx.waves.filter((e) => time - e.at < 2.4 && time >= e.at - 1);
    const place = app.preview?.points?.[0];
    if (place && Me[app.building]?.wk) wkReach(app.building, place, g, 0.6);
    const b = app.selected.length === 1 ? g.get(app.selected[0]) : null, d = wkDef(b), k = app.mode === "wkAim" ? 1 : Math.max(qtV.hold, qtShow());
    if (!d || b.team !== 0 || !b.done || d.type !== "gun" && d.type !== "battery" || k < 0.02) return;
    wkReach(b.kind, b, g, 0.6 * k);
    const aim = b.wk.aim, r = (d.type === "gun" ? wkGun : wkBat).radius;
    aim && (qtTrail([b, aim], "war", 0.55 * k, b.size * 0.6), qtRim(aim, r, "war", 0.8 * k, 1.5), qtRim(aim, 0.12, "war", 0.8 * k, 1.6));
    if (app.mode === "wkAim" && app.cursor) { const p = view.at(app.cursor.x, app.cursor.y); gi(p.x, p.z, g.height) && qtRim(p, r, "war", 0.8, 1.5); }
  }
  function wkReach(kind, p, g, alpha = 0) {
    const d = Me[kind].wk, spec = d.type === "gun" ? wkGun : d.type === "battery" ? wkBat : null;
    if (d.type === "crown") return alpha && qtRim(p, wkRing, "own", alpha, 1.3), "Enemy soldiers in this ring stop the clock";
    if (!spec) return "60 more troops \xB7 5 minutes of fast training and marching per call";
    alpha && (qtRim(p, spec.range, "own", alpha, 1.2), qtRim(p, spec.min, "foe", alpha * 0.7, 1.1));
    if (d.type === "battery") return "Range 34 \xB7 Needs a scout near the target";
    const halls = g.opponents(g.me).filter((t) => $(t.home, p) < (spec.range - 1) ** 2).length;
    return halls ? "Reaches " + (halls > 1 ? halls + " rival capitals" : "a rival capital") : "No rival capital in reach";
  }
  function wkFlare(n, q, r, k, rgb, a) {
    const c = n.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
    c.addColorStop(0, "rgba(" + rgb + "," + a * k + ")"), c.addColorStop(0.45, "rgba(" + rgb + "," + a * 0.42 * k + ")"), c.addColorStop(1, "rgba(" + rgb + ",0)");
    n.save(), n.globalCompositeOperation = "lighter", n.fillStyle = c, n.fillRect(q.x - r, q.y - r, r * 2, r * 2), n.restore();
  }
  function wkOver(view, app, n, time) {
    const g = view.game, works = g.war?.works;
    if (!works || !app.selected) return;
    // Flashes that carry across the whole field.
    for (const e of wkFx.flashes) {
      const a = time - e.at;
      if (a < 0 || a > 0.42) continue;
      // Tongues of flame along the barrel, then the glare around the muzzle.
      const jet = Ie(1 - a / 0.3, 0, 1), long = (e.gun ? 6 : 2.6) * (0.45 + a * 2.6);
      if (jet > 0) for (let i = 0; i < 7; i++) {
        const s = i / 6 * long, h = view.project({ x: e.x + Math.sin(e.yaw) * s, z: e.z + Math.cos(e.yaw) * s }, e.y + s * 0.4), w = (e.gun ? 1.5 : 0.62) * (0.5 + 0.9 * Math.sin(Math.PI * (0.18 + 0.72 * i / 6))) * view.heightPx;
        wkFlare(n, h, w, jet, i < 2 ? "255,250,225" : i < 5 ? "255,205,105" : "255,132,46", 0.8);
      }
      const q = view.project(e, e.y), r = (e.gun ? Math.max(150, 7 * view.heightPx) : Math.max(56, 2.6 * view.heightPx)) * (0.7 + a), k = (1 - a / 0.42) ** 1.6;
      const c = n.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
      c.addColorStop(0, "rgba(255,246,214," + 0.95 * k + ")"), c.addColorStop(0.18, "rgba(255,205,110," + 0.62 * k + ")"), c.addColorStop(1, "rgba(255,120,40,0)");
      n.save(), n.globalCompositeOperation = "lighter", n.fillStyle = c, n.fillRect(q.x - r, q.y - r, r * 2, r * 2), n.restore();
    }
    for (const e of wkFx.bursts) {
      const a = time - e.at;
      if (a < 0 || a > 0.34) continue;
      for (let i = 0; i < 5; i++) { const u = i * 1.257 + e.x, d = (e.gun ? 1.5 : 0.6) * (0.4 + a * 3); wkFlare(n, view.project({ x: e.x + Math.cos(u) * d, z: e.z + Math.sin(u) * d }, (e.gun ? 1.2 : 0.4) * (0.6 + a * 4)), (e.gun ? 1.9 : 0.8) * view.heightPx, 1 - a / 0.34, i % 2 ? "255,190,90" : "255,232,180", 0.75); }
      const q = view.project(e, 0.6), r = (e.gun ? 6.5 : 2.4) * view.heightPx * (0.6 + a * 1.6), k = (1 - a / 0.34) ** 1.5, c = n.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
      c.addColorStop(0, "rgba(255,236,190," + 0.9 * k + ")"), c.addColorStop(0.25, "rgba(255,170,80," + 0.5 * k + ")"), c.addColorStop(1, "rgba(255,90,30,0)");
      n.save(), n.globalCompositeOperation = "lighter", n.fillStyle = c, n.fillRect(q.x - r, q.y - r, r * 2, r * 2), n.restore();
    }
    const kind = app.building, place = app.preview?.points?.[0];
    if (kind && Me[kind]?.wk && place) {
      const q = view.project(place, 0);
      qtWord(n, app.preview.issue || wkReach(kind, place, g), q.x, q.y + Me[kind].size * 0.5 * view.heightPx + 26, { ink: app.preview.issue ? "#f2b59a" : "#f6ecd2" });
    }
  }

  // ----- The strip and the Steward's proposal -----
  function wkStyle() {
    const css = document.createElement("style");
    css.textContent = `
#wkTop{position:absolute;top:calc(var(--head) + var(--gap) + 9px);left:50%;transform:translateX(-50%);z-index:4;display:flex;flex-direction:column;align-items:center;gap:7px;pointer-events:none;max-width:min(860px,54vw)}
#wkTop>*{pointer-events:auto}
#wkStrip{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
#wkStrip button{--c:#e8c080;position:relative;display:flex;align-items:center;gap:9px;min-width:176px;height:42px;padding:4px 12px 5px 6px;border-radius:8px;text-align:left;color:var(--pale);background:linear-gradient(100deg,color-mix(in srgb,var(--c) 34%,#14201f) -8%,#152126f5 46%,#111b20f7);border:1px solid color-mix(in srgb,var(--c) 55%,#c9a868);box-shadow:0 0 0 2px #121c20b8,0 4px 14px #050b1180;overflow:hidden}
#wkStrip button:hover{filter:brightness(1.16)}
#wkStrip .mark{display:grid;place-items:center;width:31px;height:31px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1.5px #fff5d9a0,0 1px 4px #0007;flex:none}
#wkStrip .gwGlyph path{fill:#fffaf0}
#wkStrip .txt{display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1}
#wkStrip b{font:700 12.5px var(--serif);letter-spacing:.2px;white-space:nowrap}
#wkStrip small{font-size:11px;color:#c6d0ca;font-weight:560;white-space:nowrap}
#wkStrip .clock{font-size:19px;font-weight:720;font-variant-numeric:tabular-nums;color:#ffe3a4;margin-left:6px}
#wkStrip .bar{position:absolute;left:0;right:0;bottom:0;height:4px;display:flex;gap:2px;background:#0b1316}
#wkStrip .bar i{flex:1;background:#33433f;position:relative;overflow:hidden}
#wkStrip .bar i:after{content:'';position:absolute;inset:0;width:var(--w);background:linear-gradient(90deg,var(--c),color-mix(in srgb,var(--c) 40%,#ffe9b0))}
#wkStrip .hot{border-color:#ffd27a}
#wkStrip .hot .clock{animation:wkBeat 1s ease-in-out infinite}
#wkStrip .foe .clock{color:#ffb098}
#wkStrip .stop{border-color:#ff7f5c}
#wkStrip .stop small{color:#ffb39a}
@keyframes wkBeat{50%{color:#fff;text-shadow:0 0 14px #ffcf73}}
#selection h2:has(.wkName){white-space:normal;font-size:15px;line-height:1.12;letter-spacing:0}
#wkOffer{display:grid;grid-template-columns:76px 1fr;gap:4px 14px;align-items:center;padding:11px 15px 12px 11px;width:min(500px,54vw);position:relative}
#wkOffer img{width:76px;height:76px;object-fit:contain;grid-row:span 2}
#wkOffer small{font-size:11px;letter-spacing:.9px;text-transform:uppercase;font-weight:700;color:#f0cd8b}
#wkOffer h3{font:700 17px var(--serif);margin:1px 0 2px}
#wkOffer p{margin:0;font-size:12.5px;line-height:1.42;color:#cfd9d3}
#wkOffer .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#wkOffer small i{font-style:normal;color:#b9c8c2;letter-spacing:.2px;text-transform:none;font-variant-numeric:tabular-nums}
#wkOffer .prime,#wkOffer .second{min-height:33px;padding:6px 14px}
#wkOffer .cost{margin-right:auto}
body.wkOn #news{margin-top:var(--wkH,0px)}
body.wkOn #lcOpen{margin-top:var(--wkH,0px)}
body.wkOn:has(#lcOpen:not([hidden])) #news{margin-top:calc(var(--wkH,0px) + 39px)}
@media(max-width:1180px){#wkStrip button{min-width:0;height:38px}#wkStrip b{max-width:128px;overflow:hidden;text-overflow:ellipsis}}
@media(max-width:1300px){#hud:has(#drawer:not([hidden])) #wkCard{visibility:hidden}#drawer{z-index:6}}
@media(max-width:790px){#wkTop{max-width:96vw;top:calc(var(--head) + var(--gap) + 4px)}#wkOffer{width:min(500px,92vw)}#wkStrip .txt small{display:none}}
@media(prefers-reduced-motion:reduce){#wkStrip .hot .clock{animation:none}}
`;
    document.head.append(css);
  }
  function wkInstall(app) {
    wkStyle();
    const top = document.createElement("section");
    top.id = "wkTop", top.setAttribute("aria-label", "Great Works"), top.innerHTML = '<div id="wkStrip"></div><div id="wkCard" hidden></div>';
    Bt("hud").append(top);
  }
  function wkStageText(r, over = false) {
    if (r.stage === 4) return r.type === "crown" ? r.held >= wkHold ? "Crowned" : over ? "Finished" : r.stopped ? "Clock stopped" : "to win the war" : r.type === "gun" ? r.ready > 0 ? "Loading" : "Ready to fire" : r.until > 0 ? "Host gathered" : "Standing";
    return wkStage[r.stage] + (r.waiting ? " \xB7 Waiting" : " \xB7 " + Math.floor(Ie(r.progress * 3 - r.stage + 1, 0, 1) * 100) + "%");
  }
  function wkHud(hud, app) {
    const g = hud.g, works = g.war?.works;
    if (!works || !Bt("wkTop")) return;
    const list = wkList(g).sort((a, b) => (b.stage === 4 && b.type === "crown") - (a.stage === 4 && a.type === "crown") || (a.team !== 0) - (b.team !== 0) || b.stage - a.stage).slice(0, 5);
    const html = Tt(list, (r) => {
      const crown = r.stage === 4 && r.type === "crown", foe = !g.friendly(0, r.team), left = g.winner !== null ? 0 : crown ? r.until - g.time : r.stage === 4 && r.type === "host" ? r.until - g.time : 0, bars = r.stage === 4 ? crown ? [r.held / wkHold] : [1] : [0, 1, 2].map((i) => Ie(r.progress * 3 - i, 0, 1));
      const who = r.team === 0 ? "Yours" : $t(g.teams[r.team]);
      return `<button data-act="wkLook:${r.id}" class="${crown ? "hot " : ""}${foe ? "foe " : ""}${r.stopped ? "stop" : ""}" style="--c:${Ui[r.team]}" data-tip="${r.name}|${who}. ${crown ? foe ? "Send soldiers within 12 tiles to stop the clock, or wreck it." : "Keep enemy soldiers 12 tiles away until the clock runs out." : "Click to look."}"><span class="mark">${gwGlyph(wkMark[r.type], 19)}</span><span class="txt"><b>${r.name}</b><small>${r.team === 0 ? "" : who + " \xB7 "}${wkStageText(r, g.winner !== null)}</small></span>${left > 0 ? `<span class="clock">${wkTime(left)}</span>` : ""}<span class="bar">${Tt(bars, (v) => `<i style="--w:${Math.round(v * 100)}%"></i>`)}</span></button>`;
    });
    Yi("wkStrip", html);
    const o = works.offer, card = Bt("wkCard"), t = g.me;
    let body = "";
    if (o && !hud.modal && g.winner === null && !t.out) {
      const d = Me[o.kind], price = wkPrice(g, t, o.kind), auto = wkAuto(t), left = 60 - (g.time - o.at);
      body = `<div id="wkOffer" class="panel">${hud.portrait(o.kind, t)}<div><small>The Steward proposes a Great Work${auto ? " \xB7 <i>begins in " + Math.max(0, Math.ceil(left)) + "s</i>" : ""}</small><h3>${d.name}</h3><p>${d.wk.type === "crown" ? "Three stages, then hold it for 4 minutes and the war is won. Everyone will know." : d.wk.type === "gun" ? "Three stages. It reaches 90 tiles and brings down a Town Hall in 8 to 11 hits." : "Three stages. Room for 60 more troops, and 5 minutes of fast training and marching per call."}</p></div><div class="row">${hud.cost(price)}${$e("wkNo", "Not now", "", "second")}${$e("wkYes", De("Hammer", 15) + " Begin", "", "prime")}</div></div>`;
    }
    card.hidden = !body, Yi("wkCard", body);
    const on = !!(list.length || body), high = on ? Bt("wkTop").offsetHeight + 11 : 0;
    document.body.classList.toggle("wkOn", on), high !== wkFx.high && (wkFx.high = high, document.body.style.setProperty("--wkH", high + "px"));
  }
  // Great Works speak through the feed like all other news; the place is one click away.
  function wkHerald(app, b, top, text, bad = false, seconds = 6.5) {
    huTell(app.hud, { key: "wk" + b.id + top, title: top, note: Me[b.kind].name + ". " + text, place: gwPlaces[wkMark[Me[b.kind].wk.type]] ? wkMark[Me[b.kind].wk.type] : "", icon: "Landmark", x: b.x, z: b.z, at: app.game.time, rank: bad ? 3.5 : 2.6, calm: !bad, life: (seconds + 7) * 1e3 });
  }

  // ----- Events -----
  function wkNews(app, e) {
    const g = app.game, f = wkFx, view = app.view, now = view.time || g.time, b = e.id && g.get(e.id);
    if ((e.name === "victory" || e.name === "defeat") && g.war.works.end) {
      // The war ends at the Crown, so that is where the last look goes.
      const last = g.buildings.find((q) => q.kind === g.war.works.end.kind && q.team === g.war.works.end.team);
      last && (view.view.span = Math.max(26, view.view.span), view.focus({ x: last.x, z: last.z - 3 }));
      return;
    }
    if (!e.name.startsWith?.("wk")) return;
    const own = e.side === 0, mine = e.side != null && g.friendly(0, e.side), who = e.side != null ? $t(g.teams[e.side]) : "";
    if (e.name === "wkRise" && b) {
      const d = Me[b.kind].wk;
      if (e.stage === 1) wkHerald(app, b, own ? "Our Great Work" : who + " begins a Great Work", d.type === "crown" ? mine ? "Finish it and hold it for 4 minutes to win the war." : "Finished and held for 4 minutes, it wins the war." : d.type === "gun" ? mine ? "The longest gun in the world." : "A gun that can reach your town. Break it early." : mine ? "A standard to gather a great host." : "A great host will gather under it.", !mine), wkSound(app, "begin", null, 0.9);
      else if (e.stage === 4) wkHerald(app, b, own ? "Our Great Work is finished" : who + " finished a Great Work", d.type === "crown" ? mine ? "Hold it for " + wkFor(b.wk.held) + " and the war is won." : "Break it within " + wkFor(b.wk.held) + ", or lose the war." : d.type === "gun" ? mine ? "Point it at anything your side can see." : "It fires only where they can see. Blind them, or storm it." : mine ? "The host gathers." : "Their host gathers.", !mine, 8), wkSound(app, "done", null, 1), f.waves.push({ x: b.x, z: b.z, at: now, colour: Ui[b.team] });
      else if (e.stage === 5) wkSound(app, "horn", null, mine ? 1 : 0.6), f.waves.push({ x: b.x, z: b.z, at: now, colour: Ui[b.team] });
      else wkSound(app, "begin", b, 0.7);
    } else if (e.name === "wkFall") {
      const lost = g.war.works.lost.filter((l) => l.team === e.side).at(-1);
      if (lost) wkHerald(app, { id: e.id, kind: lost.kind, team: e.side, x: e.x, z: e.z }, own ? "Our Great Work has fallen" : "A Great Work has fallen", (own ? "" : who + " lost it. ") + (lost.stage ? "One stage of work is gone. The rest can be rebuilt." : "It must be started again."), mine, 7);
      f.bursts.push({ x: e.x, z: e.z, at: now, gun: 1 }), wkSound(app, "fall", null, 1);
    } else if (e.name === "wkBell") {
      wkSound(app, "bell", null, (mine ? 0.8 : 1) * (e.left <= 10 ? 1 : 0.7));
    } else if (e.name === "wkFire") {
      const seen = mine || g.visible[Le(e.x, e.z)] || g.war.works.seen.some((r) => r.a === 0 && r.id === e.id), yaw = Math.atan2(e.tx - e.x, e.tz - e.z);
      if (seen) {
        f.view = view;
        const m = wkMouth(g, e.id, e.x, e.z, yaw), model = view.models.get(e.id);
        model && (model.userData.fired = now), f.flashes.push({ ...m, yaw, gun: e.gun, at: now });
      }
      if (e.gun) wkSound(app, "cannon", e, seen ? 1 : 0.55), view.inFrame(e, 6) && (f.shake = Math.max(f.shake, 0.6));
      else seen && view.inFrame(e, 8) && wkSound(app, "battery", e, 0.8);
    } else if (e.name === "wkBlast") {
      if (g.visible[Le(e.x, e.z)] || mine) {
        f.bursts.push({ x: e.x, z: e.z, at: now, gun: e.gun }), f.scars.push({ x: e.x, z: e.z, at: now, gun: e.gun }), f.scars.length > 40 && f.scars.shift();
        const near = view.inFrame(e, 4);
        near && wkSound(app, e.gun ? "blast" : "thud", e, 1), near && (f.shake = Math.max(f.shake, e.gun ? 1 : 0.18));
      }
    } else if (e.name === "wkOffer") app.audio.play("complete");
    return true;
  }
  function wkShake(app, dt) {
    const f = wkFx, v = app.view;
    if (!f.shake && !f.moved) return;
    f.shake = f.shake > 0.02 ? f.shake * Math.exp(-dt * 5) : 0;
    const calm = f.calm ??= matchMedia("(prefers-reduced-motion:reduce)").matches, t = performance.now() / 1e3, a = calm ? 0 : f.shake * 8;
    const move = a ? "translate(" + (Math.sin(t * 61) * a).toFixed(1) + "px," + (Math.cos(t * 47) * a).toFixed(1) + "px)" : "";
    v.canvas.style.transform = v.overlay.style.transform = move, f.moved = !!move;
  }

  // ----- Orders -----
  function wkGuns(app) {
    const list = app.selected.map((id) => app.game.get(id)).filter(Boolean), guns = list.filter((b) => b.team === 0 && b.done && ["gun", "battery"].includes(wkDef(b)?.type));
    return guns.length && guns.length === list.length ? guns : null;
  }
  function wkOrder(app, p, target, { order = "" } = {}) {
    if (order || app.mode && app.mode !== "wkAim") return;
    const g = app.game, guns = wkGuns(app);
    if (!guns) return app.mode === "wkAim" ? (app.cancel(), true) : undefined;
    const e = target?.type === "building" && g.hostile(0, target.team) ? target : null, notes = guns.map((b) => wkAimAt(g, b, e, p)), why = notes.every(Boolean) && notes[0];
    if (why) return app.warn(why + " \xB7 " + (Me[guns[0].kind].wk.type === "gun" ? "20 to 90 tiles" : "12 to 34 tiles")), true;
    app.mode = "", app.view.canvas.style.cursor = "default", app.view.ping(e || p, "#ffb36a"), app.audio.play("order"), app.hud.message(), app.hud.selection();
    return true;
  }
  function wkAct(app, name, a) {
    if (!name.startsWith("wk")) return;
    const g = app.game, works = g.war?.works, b = g.get(app.selected[0]), w = wkDef(b) && b.team === 0 ? b.wk : null;
    if (!works) return true;
    if (name === "wkLook") {
      const e = g.get(+a);
      if (e) app.view.focus(e), app.view.view.span < 24 && (app.view.view.span = 24, app.view.syncCamera()), gwSees(g, 0, e) && app.select([e]);
    } else if (name === "wkYes") {
      const why = wkAccept(g);
      why ? app.warn(why) : app.audio.play("build");
    } else if (name === "wkNo") works.offer = null, works.ask = Math.round(g.time + 300), app.audio.play("click");
    else if (!w) return true;
    else if (name === "wkAim") app.cancel(), app.mode = "wkAim", app.view.canvas.style.cursor = "crosshair", app.hud.message();
    else if (name === "wkHold") w.hold = w.hold ? 0 : 1;
    else if (name === "wkFree") w.aim = null, w.hold = 0;
    else if (name === "wkWait") w.wait = w.wait ? 0 : 1;
    else if (name === "wkCallHost") wkCall(g, b) || app.warn("The host needs time to gather again");
    return true;
  }
  // The selection card of a Work or a battery.
  function wkSelect(hud, g, b, tile) {
    const d = Me[b.kind].wk, w = b.wk || {}, t = g.teams[b.team], own = b.team === 0, r = { bar: "", slots: "", tiles: "" }, remove = tile("demolish", "Remove", "Trash2", b.done ? "Remove building|Requires confirmation." : "Cancel site|Refund the unbuilt portion."), build = tile("drawer:build", "Build", "Hammer", "Construction \xB7 B|Place buildings and drag walls.", "B");
    if (!b.done) {
      const stage = w.paid || 1, part = Ie(b.progress * 3 - stage + 1, 0, 1), due = d.type !== "battery" && b.progress >= stage / 3 - 1e-6 && stage < 3, price = wkPrices[stage], lack = due && ai.find((k) => t.res[k] < price[k]);
      r.bar = Br(d.type === "battery" ? b.progress : part, "gold");
      r.status = d.type === "battery" ? "Building \xB7 " + Math.round(b.progress * 100) + "%" : due ? w.wait ? "Work is paused" : lack ? "Next stage needs more " + lack : "Next stage starting" : "Stage " + stage + " of 3 \xB7 " + wkStage[stage] + " \xB7 " + Math.floor(part * 100) + "%";
      due && (r.slots = `<div class="slot">Next stage ${hud.cost(price)}</div>`);
      r.tiles = tile("helpBuild", "Add builder", "UserRoundPlus", "Send the nearest available builder.|Up to five builders speed up a Great Work.") + (d.type === "battery" ? "" : tile("wkWait", w.wait ? "Go on" : "Pause", w.wait ? "Play" : "Pause", w.wait ? "Pay for the next stage as soon as you can" : "Do not pay for the next stage yet")) + remove;
      return r;
    }
    if (d.type === "crown") {
      const left = wkHold - w.held;
      r.bar = Br(w.held / wkHold, own || g.friendly(0, b.team) ? "gold" : "enemy"), r.status = left <= 0 ? "The war is won" : w.stop ? "Clock stopped at " + wkTime(left) : wkTime(left) + " until the war is won";
      r.tiles = tile("towns", "Towns", "Flag", "View landmark ownership") + build + remove;
    } else if (d.type === "host") {
      const live = w.until > g.time, wait = Math.max(0, w.cd - g.time);
      r.status = live ? "Host gathered \xB7 " + wkTime(w.until - g.time) : wait ? "Next call in " + wkTime(wait) : "Ready to call the host";
      r.bar = Br(live ? (w.until - g.time) / wkHost.time : 1 - wait / wkHost.rest, "gold");
      r.tiles = tile("wkCallHost", "Call the host", "Flag", "Call the host|5 minutes of twice as fast training and 15% faster marches. The Steward calls it by himself while Military is on.", "", wait ? "locked" : "hot") + build + remove;
    } else {
      const spec = d.type === "gun" ? wkGun : wkBat, wait = Math.max(0, w.cd - g.time);
      r.status = wait > 0 ? "Loading \xB7 " + Math.ceil(wait) + "s" : w.note || "Ready";
      r.bar = Br(1 - wait / spec.reload, "gold");
      own && w.shots && (r.slots = `<div class="slot">${w.shots} ${w.shots > 1 ? "shots" : "shot"} \xB7 ${w.hits || 0} on target</div>`);
      r.tiles = tile("wkAim", "Aim", "Crosshair", "Aim|Click a building or a place between " + spec.min + " and " + spec.range + " tiles away. " + (d.type === "gun" ? "It fires only while your side can see the target." : "Keep a scout near the target or the shells fall wide.") + " Right-click works too.", "", "hot") + tile("wkFree", "Choose freely", "Focus", "Clear the target|The crew picks its own targets.", "", w.aim ? "" : "locked") + tile("wkHold", w.hold ? "Open fire" : "Hold fire", w.hold ? "Play" : "Hand", w.hold ? "Let the crew fire again" : "Save stone and stay hidden") + remove;
    }
    return r;
  }
  function wkEnding(g) {
    const e = g.war?.works?.end;
    if (!e || g.winner === null) return "";
    const t = g.teams[e.team], name = wkThe(e);
    return g.winner === 0 ? (e.team === 0 ? "Your people" : $t(t)) + " held " + name + " for 4 minutes. The realms bow to its Crown, and the war is over." : $t(t) + " held " + name + " for 4 minutes and claimed the Crown. The war is over.";
  }

  typeof document === "undefined" || gwOn("worksView", {
    pack() {},
    install: wkInstall,
    loaded(app) {
      wkFx.shake = 0, wkFx.scene = null;
      Bt("wkTop") && (Yi("wkStrip", ""), Yi("wkCard", ""), Bt("wkCard").hidden = true);
    },
    frame: wkShake,
    news: wkNews,
    scene(view, app, tools, time, dt) { wkScene(view, app, tools, time, dt), wkGround(view, app, tools); },
    overlay: (view, app, ctx, time) => wkOver(view, app, ctx, time),
    hud: wkHud,
    act: wkAct,
    order: wkOrder,
    icons(view, app, add) {
      const g = view.game;
      for (const r of wkList(g)) add({ x: r.x, z: r.z, glyph: wkMark[r.type], team: r.team, size: 36, label: r.name, pulse: r.type === "crown" && r.stage === 4, priority: 9 });
      for (const b of wkBatteries(g)) gwSees(g, 0, b) && add({ x: b.x, z: b.z, glyph: "siege", team: b.team, size: 19, label: "Siege Battery", priority: 4 });
    },
    minimap(hud, n, scale, now) {
      const g = hud.g;
      for (const r of wkList(g)) {
        const x = r.x * scale, z = r.z * scale, hot = r.stage === 4, beat = hot ? now / 900 % 1 : 0;
        hot && (n.beginPath(), n.arc(x, z, 9 + beat * 13, 0, di), n.strokeStyle = r.type === "crown" ? "rgba(255,220,130," + (1 - beat) + ")" : "rgba(255,160,110," + (1 - beat) + ")", n.lineWidth = 2.4, n.stroke());
        n.save(), n.translate(x, z), n.beginPath(), n.arc(0, 0, 10, 0, di), n.fillStyle = Ui[r.team], n.fill(), n.strokeStyle = "#fff6dc", n.lineWidth = 1.8, n.stroke(), n.scale(0.62, 0.62), n.translate(-12, -12), n.fillStyle = "#fffaf0", n.fill(wkPath(wkMark[r.type])), n.restore();
      }
      for (const s of g.war?.works?.shells || []) if (s.gun && (g.friendly(0, s.team) || g.visible[Le(s.x, s.z)])) n.beginPath(), n.arc(s.x * scale, s.z * scale, 5 + 3 * Math.sin(now / 90), 0, di), n.strokeStyle = "#ff6a42", n.lineWidth = 2.4, n.stroke();
    },
  });
  function wkPath(name) {
    return (wkFx.paths ??= {})[name] ??= new Path2D(gwPlaces[name]);
  }
