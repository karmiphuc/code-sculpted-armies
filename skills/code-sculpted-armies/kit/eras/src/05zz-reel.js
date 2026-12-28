  // ===== Eras: the film of a staged scene =====
  // rfStage (04zx-stage.js) says who is where and how; here it is drawn: actors of the game stand in for men and things, smoke and dust go with what they do, a camera looks on.
  // It works only in the page: eras/tools/film.mjs calls rfReel and then asks for one picture after the other
  var rfBuilderOf = (n) => rfObjects[n]?.build || eval(n);
  // How wide the grass gives way round a thing, in cm; what is not named here clears what it covers
  var rfBareRound = { rfCraterBig: 96, rfCrater: 70, rfCraterSmall: 38, rfMortar: 34, rfBombCrate: 36, rfHowitzer: 70, rfPallet: 60, rfMapTable: 50, rfTank: 250, rfHouse: 290, rfYard: 120, rfRubble: 90, rfRuts: 150, rfWreck: 150 };
  function rfBare(n) { if (n in rfBareRound) return rfBareRound[n]; const c = rfObjects[n]; if (!c || c.touch === "underfoot") return 0; const p = new KnPen(1); c.build(p); let r = 0; for (let i = 0; i < p.P.length; i += 3) if (p.P[i + 1] < 40) r = Math.max(r, Math.hypot(p.P[i], p.P[i + 2])); return rfBareRound[n] = r / 1.35; }
  // app: the page's game. c: the scene as placed() gave it. origin: the middle of the scene on the land. size: [width, height] of the picture
  function rfReel(app, c, origin, size) {
    knSeldom = knCoarse = false, knSharp = true; // (every pose of every man is worked out, however small the picture)
    const g = app.game, V = app.view, A = 0.53, sA = Math.sin(A), cA = Math.cos(A), near = c.pitch < 0.7, units = g.units.map((u) => ({ u, T: V.models.get(u.id) })), actors = units.slice(0, c.men.length);
    const dressed = actors.map(({ T }, i) => { const look = Object.assign(Object.create(Object.getPrototypeOf(l0.get(T).c)), l0.get(T).c, { faction: "vale" }); knRig(T, look, rfNumber(i)); return l0.get(T); });
    const S = rfStage(c, dressed), k = S.men[0].P.k, land = (p) => { const x = origin.x + (p[0] * cA + p[2] * sA) * k, z = origin.z + (p[2] * cA - p[0] * sA) * k; return [x, V.elevation({ x, z }) + 0.024 + p[1] * k, z]; };
    const cut = (d) => { d.gaFixed = true; for (const q of d.pieces) q.piece.near || knCut(q.piece, near); };
    const reel = S.men.map((M, i) => { cut(M.d); const o = land(M.at); return { M, u: actors[i].u, T: actors[i].T, d: M.d, P: M.P, B: M.B, way: M.way, lag: M.lag, log: M.P.log, m: M.q, k, x: o[0], z: o[2], a: A + M.a }; });
    // a place seen from where a man began, in his cm, on the land
    const atLand = (r, p) => land(rfPlaced(p, r.M.a, r.M.at));
    const field = S.things.map((g, i) => {
      const { u, T } = units[c.men.length + i], o = land(g.at); knRig(T, l0.get(T).c, 901 + i); const d = l0.get(T); d.B.fill(0); for (let b = 0; b < 26; b++) for (const e of [0, 5, 10]) d.B[b * 12 + e] = 1;
      d.pieces = [{ piece: { key: "cover/" + g.n, build: rfSnowed(rfBuilderOf(g.n)), body: 3 }, shot: false, hand: false }], d.gaFixed = true; for (const q of d.pieces) knCut(q.piece, near); u.x = u.px = o[0], u.z = u.pz = o[2], u.angle = T.rotation.y = A + g.a; return { g, u, T, d, a: A + g.a, moves: !!rfPropMoves[g.n] };
    });
    // No tuft stands in a crater: what grows there goes under the ground (each scene has a land of its own)
    rfDig(field.map((q) => [q.g.n, q.u.x, q.u.z, q.u.angle]), k);
    // The kit lays a round soft shade under every body, the size of a man. Under a thing it is a dark blot in the wrong place (between scattered bricks, on tracks that are pressed into the land itself): only men have one, things have their real shadows
    { const set = V.shade.setMatrixAt; V.shade.setMatrixAt = function (n, m) { const e = m.elements; if (field.some(({ u }) => Math.hypot(u.x - e[12], u.z - e[14]) < 0.02)) { const was = [e[0], e[10]]; e[0] = e[10] = 0, set.call(this, n, m), [e[0], e[10]] = was; } else set.call(this, n, m); }; }
    { const holes = field.filter((q) => q.g.own == null).flatMap((q) => { const s = Math.sin(q.a), c = Math.cos(q.a); return rfBareOf(q.g.n).map(([x, z, r]) => [q.u.x + (x * c + z * s) * k, q.u.z + (z * c - x * s) * k, (r * k) ** 2]); });
      // The tufts of the kit are pale and minty, made for a high camera: near, over short grass, they take its colours, every one a little its own
      if (!rfLand) for (const o of V.land.grass) { const c = o.isMesh && o.geometry.attributes.color, P = c && o.geometry.attributes.position; if (!c || c.toned) continue; c.toned = true; for (let i = 0; i < c.count; i++) { const l = c.getX(i) * 0.3 + c.getY(i) * 0.6 + c.getZ(i) * 0.1, own = 0.5 + 0.5 * Math.sin(Math.floor(P.getX(i) * 1.4) * 12.9 + Math.floor(P.getZ(i) * 1.4) * 78.2); c.setXYZ(i, l * knMix(0.52, 0.78, own), l * knMix(0.62, 0.66, own), l * knMix(0.20, 0.32, own)); } c.needsUpdate = true; }
      if (holes.length) for (const o of V.land.grass) { const a = o.isMesh && o.geometry.attributes, P = a && a.tuft && a.position; if (!P) continue; o.updateMatrixWorld(); const e = o.matrixWorld.elements; let n = 0; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), X = e[0] * x + e[4] * y + e[8] * z + e[12], Z = e[2] * x + e[6] * y + e[10] * z + e[14]; if (holes.some((q) => (q[0] - X) ** 2 + (q[1] - Z) ** 2 < q[2])) P.setY(i, y - 3), n++; } n && (P.needsUpdate = true); } }
    const aimed = c.men.some((m) => m[4]?.hits); // (a round that was fought says of every shot where it went)
    // The land remembers who has walked, knelt and fallen on it, and where the shots have struck
    const dice = (r, n) => (Math.sin(n * 127.1 + r.x * 31.7) * 43758.5453 % 1 + 1) % 1, strike = (r, t) => { const n = Math.round(t * 100), w = r.way[Math.min(Math.round(t * 60), r.B.length - 1)], f = r.m.cover ? 60 + 20 * dice(r, n) : 25 + 90 * dice(r, n + 1), x = (dice(r, n + 2) < 0.5 ? -1 : 1) * (38 + 45 * dice(r, n + 3)), s = Math.sin(w[2]), e = Math.cos(w[2]); return [w[0] + x * e + f * s, 0, w[1] + f * e - x * s]; };
    if (near || c.span > 4) rfTrampled(S, { turn: A, mid: [origin.x / k, origin.z / k], look: c.still ? c.still.map((v) => v / k) : [0, 2].map((i) => reel.reduce((q, r) => q + r.M.at[i], 0) / reel.length), wide: Math.max(700, c.span * 380), secs: (c.from || 0) + c.secs + 1, struck: reel.flatMap((r) => r.m.hits ? r.m.hits.filter((h) => h[4] === "dirt").map((h) => { const p = rfPlaced([h[1], 0, h[3]], r.M.a, r.M.at); return [p[0], p[2], h[0] + r.lag + 0.05]; }) : aimed ? [] : r.log.filter((q) => q[1] === "snap").map(([t]) => { const p = rfPlaced(strike(r, t), r.M.a, r.M.at); return [p[0], p[2], t + r.lag]; })).concat(reel.flatMap((r) => r.P.fx.filter((f) => f.kind === "burst").map((f) => { const p = rfPlaced(f.at, r.M.a, r.M.at); return [p[0], p[2], f.t + r.lag, 1]; }))) });
    // Every shot from its muzzle to where it strikes: said by the round that was fought (hits), or along the barrel till something is in the way
    const gunfire = rfGunfire(V, k, reel.flatMap((r) => r.log.filter((q) => /^(fire|dmr|pistol)$/.test(q[1])).map(([t, e]) => {
      const f = Math.min(Math.round(t * 60), r.B.length - 1), b = e === "pistol" ? 22 : 21, m = b === 22 ? [0, 15, 7] : r.d.rf.gun.muzzle, w = r.way[f], B = r.B[f], o = b * 12, at = (q) => { const v = [0, 4, 8].map((n) => B[o + n] * q[0] + B[o + n + 1] * q[1] + B[o + n + 2] * q[2] + B[o + n + 3]), s = Math.sin(w[2]), n = Math.cos(w[2]); return rfPlaced([w[0] + v[0] * n + v[2] * s, v[1], w[1] + v[2] * n - v[0] * s], r.M.a, r.M.at); }, p = at(m), up = at([m[0], m[1] + 20, m[2]]), d = rfNorm(rfAdd(up, p, -1)), hit = r.m.hits?.reduce((best, h) => (Math.abs(h[0] - t) < Math.abs((best?.[0] ?? 99) - t) ? h : best), null);
      let q, what; if (hit && Math.abs(hit[0] - t) < 0.06) q = rfPlaced([hit[1], hit[2], hit[3]], r.M.a, r.M.at), what = hit[4]; else { let l = 60; const flat = Math.hypot(d[0], d[2]) || 1, y = Math.max(-0.12, Math.min(0.0, d[1])) - 0.02; for (what = "air"; l < 2600 && what === "air"; l += 12) { q = [p[0] + d[0] / flat * l, p[1] + y * l, p[2] + d[2] / flat * l]; if (q[1] < 2) what = "dirt"; else if (l > 150) for (const g of S.things) { const z = rfCoverSize[g.n]; if (!z || q[1] > z[3]) continue; const v = rfPlaced([q[0] - g.at[0], 0, q[2] - g.at[2]], -g.a, [0, 0, 0]); if (Math.abs(v[0]) < z[0] && v[2] > z[1] && v[2] < z[2]) what = g.n; } } }
      return { t: t + r.lag, p: land(p), q: land(q), d, what, big: e === "dmr" ? 1.25 : e === "pistol" ? 0.6 : 1, mg: r.d.role === "gunner", east: /east|rebel/.test(c.armies?.[r.m.team || 0] || ""), out: b === 21 ? land(at([m[0] - 3, m[1] - (r.d.rf.gun.muzzle[1] - (r.d.rf.gun.mag?.[1] ?? 0)), m[2]])) : null };
    })), A);
    function stand(t) { for (const q of field) { q.u.angle = q.T.rotation.y = q.a; if (q.moves) q.d.B.set(rfThingBones(S, q.g, t)); } }
    function pose(r, t) { const q = rfManAt(r.M, rfPoseAt(r.M, t)), p = land([q.x, 0, q.z]); r.d.B.set(q.B), r.u.angle = r.T.rotation.y = A + q.a, r.u.x = r.u.px = p[0], r.u.z = r.u.pz = p[2]; }
    // What is seen of shots, strikes and bursts between two pictures
    function flash(r, t0, t1) {
      const v = V, air = v.ln.air, at = (i, b, q) => { const B = r.B[i], o = b * 12, w = r.way[i], p = [0, 4, 8].map((e) => B[o + e] * q[0] + B[o + e + 1] * q[1] + B[o + e + 2] * q[2] + B[o + e + 3]), s = Math.sin(w[2]), c = Math.cos(w[2]); return atLand(r, [w[0] + p[0] * c + p[2] * s, p[1], w[1] + p[2] * c - p[0] * s]); }, dice_ = (n) => dice(r, n);
      for (const [t, e] of r.log) {
        if (t + r.lag <= t0 || t + r.lag > t1) continue; const i = Math.min(Math.round(t * 60), r.B.length - 1), a = r.a + r.way[i][2], n = Math.round(t * 100);
        if (e === "fire" || e === "dmr" || e === "pistol" || e === "forty") {
          const b = e === "pistol" || e === "forty" ? 22 : 21, m = b === 22 ? [0, e === "forty" ? 25 : 15, 7] : r.d.rf.gun.muzzle, p = at(i, b, m), q = at(i, b, [m[0], m[1] + 20, m[2]]), l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]), X = (q[0] - p[0]) / l, Y = (q[1] - p[1]) / l, Z = (q[2] - p[2]) / l, h = e === "pistol" ? 0.6 : e === "dmr" ? 1.2 : 1;
          for (let i = 0; i < 2; i++) air.puff(0, p[0] + X * 0.08, p[1], p[2] + Z * 0.08, X * 0.25 + (i - 0.5) * 0.05, 0.10, Z * 0.25, 0.7, 0.05, 0.24 * h, 0xdad6ce, 0.34, 0.02 * i); // (flash, bullet, case and strike: 04zw6-shots.js)
        }
        if ((e === "fire" || e === "dmr") && r.B[i][2 * 12 + 5] < 0.55 && n % 2) { const m = r.d.rf.gun.muzzle, p = at(i, 21, [m[0], m[1] + 26, m[2]]), y = v.elevation({ x: p[0], z: p[2] }); for (let j = 0; j < 2; j++) air.puff(1, p[0] + (dice_(n + j) - 0.5) * 0.10, y + 0.05, p[2] + (dice_(n + j + 5) - 0.5) * 0.10, Math.sin(a) * 0.22, 0.10 + 0.08 * j, Math.cos(a) * 0.22, 0.9 + 0.3 * j, 0.07, 0.34 + 0.10 * j, rfSoil(air)[1], 0.26, 0.03 * j); } // a gun low over the ground blows up the dust before it
        else if (e === "snap") { const p = atLand(r, strike(r, t)); aimed || rfDirt(air, ...p, n); }
        else if (e === "post slide") { for (let j = 0; j < 7; j++) { const w = r.way[Math.min(i + 6 + j * 5, r.way.length - 1)], s = Math.sin(w[2]), c = Math.cos(w[2]), p = atLand(r, [w[0] + (j % 2 ? 9 : -9) * c + 8 * s, 0, w[1] + 8 * c]); air.puff(1, p[0], p[1] + 0.16, p[2], -s * 0.1 + (j % 2 ? 0.12 : -0.12) * c, 0.16, -c * 0.1, 0.7 + 0.08 * j, 0.16, 0.55, rfSoil(air)[1], 0.55, 0.10 + 0.083 * j); } }
        else if (e === "hit") { const p = at(i, 2, [0, 132, 0]); r.log.some((q) => q[1] === "post blown") || rfHit(air, ...p, -Math.sin(a), -Math.cos(a)); }
      }
      // the grenade draws a thin pale line behind it, gone in a third of a second
      { const T = r.log.find((q) => q[1] === "throw"), Z = r.log.find((q) => q[1] === "burst"); if (T && Z && 2 * t0 - t1 > T[0] + r.lag + 0.02 && t1 < Math.min(Z[0], T[0] + 1.3) + r.lag) { const p = at(Math.min(Math.round((t0 - r.lag) * 60), r.B.length - 1), 18, rfHigh), q = at(Math.max(0, Math.round((2 * t0 - t1 - r.lag) * 60)), 18, rfHigh); for (let j = 0; j < 4; j++) air.puff(0, ...p.map((v, e) => v + (q[e] - v) * j / 4), 0, 0, 0, 0.30, 0.085, 0.05, 0xf2eee2, 0.55); } }
      for (const f of r.P.fx) {
        const t = f.t + r.lag;
        if (f.kind === "boom" && t > t0 && t <= t1) { const g = r.m.gun != null ? field[r.m.gun] : null, big = f.big; let p, w, s; if (g) { s = Math.sin(g.a); const c0 = Math.cos(g.a), M = rfHowMouth; p = [g.u.x + M[2] * s * k, V.elevation(g.u) + M[1] * k, g.u.z + M[2] * c0 * k], w = [f.way[2] * s, f.way[1], f.way[2] * c0]; } else { p = atLand(r, f.at); const y = r.a + f.yaw, S = Math.sin(y), C = Math.cos(y); w = [f.way[0] * C + f.way[2] * S, f.way[1], f.way[2] * C - f.way[0] * S]; } const G = g ? [g.u.x + w[0] * 0.8, 0, g.u.z + w[2] * 0.8] : [p[0], 0, p[2]]; G[1] = V.elevation({ x: G[0], z: G[2] }), rfReport(air, p[0], p[1], p[2], w, big, G); }
        if (f.kind === "burst" && t > t0 && t <= t1) { const p = atLand(r, f.at); rfBurst_(air, p[0], p[1] + 0.02, p[2], Math.round(f.t * 50)); }
        if (f.kind === "launch") {
          const a = r.a + f.dir, X = Math.sin(a), Z = Math.cos(a), p = atLand(r, f.at), far = (r.m.to || 2600) * k, fast = 34, q = (t_) => { const s = Math.min(far, Math.max(0, (t_ - t) * fast)); return [p[0] + X * s, p[1] - (p[1] - V.elevation({ x: p[0] + X * s, z: p[2] + Z * s }) - 0.2) * (s / far) ** 2, p[2] + Z * s]; };
          if (t > t0 && t <= t1) rfBack(air, p[0] - X * 100 * k, p[1], p[2] - Z * 100 * k, -X, -Z, 2), air.puff(6, p[0] + X * 0.05, p[1], p[2] + Z * 0.05, 0, 0, 0, 0.05, 0.12, 0.28, 0xffffff, 0.9);
          if (t1 > t && t0 < t + far / fast) rfTrail(air, ...q(t0), ...q(t1), Math.round(t0 * 60)); if (r.m.to && t + far / fast > t0 && t + far / fast <= t1) { const e = q(t1); rfBurst_(air, e[0], e[1] - 0.1, e[2], 7), rfBurst_(air, e[0] - X * 0.12, e[1] + 0.22, e[2] - Z * 0.12, 9), air.puff(6, e[0], e[1] + 0.35, e[2], 0, 0, 0, 0.09, 2.0, 2.9, 0xffffff, 1); }
        }
      }
    }
    // One picture at second t of the scene; dt: how long it lasts (0 for a still). It comes back as a jpeg in base64
    let eye = null, both = null; const [W, H] = size, jpeg = (e) => e.toDataURL("image/jpeg", 0.96).slice(23);
    // close: { on: a thing by its name, or a man by role and number ("mortar2"), turn: degrees round it, span: tiles across, up, pitch }: a look at it from one side, without the grass, and without the houses of the land that stand before it
    function frame(t, dt, close) {
      if (close) {
        stand(t); for (const r of reel) pose(r, t); const q = field.find((f) => f.g.n === close.on) || reel.find((r) => r.d.role + r.M.i === close.on), on = q && (close.with ? [q, ...reel.filter((r) => r.m.post?.startsWith(close.on + "."))] : [q]).map((e) => e.u); if (!on) throw Error(`close: there is no ${close.on}; there are ${[...field.map((f) => f.g.n), ...reel.map((r) => r.d.role + r.M.i)].join(", ")}`);
        const x = on.reduce((s, u) => s + u.x / on.length, 0), z = on.reduce((s, u) => s + u.z / on.length, 0), v = V, seen = []; for (const o of v.land.grass) o.visible && (seen.push(o), o.visible = false); Object.assign(v.view, { x, z, lift: close.up + v.elevation({ x, z }), span: close.span, pitch: close.pitch, near: 58.3, angle: A + close.turn * Math.PI / 180 }), v.syncCamera(), rfTracksNow.value = t, v.draw(20 + t, 1, 1 / 60, app); const out = jpeg(v.gl.domElement); for (const o of seen) o.visible = true; v.view.near = 0; return out;
      }
      const v = V, follow = c.follow; if (follow) for (const o of v.land.grass) for (const m of [o.material].flat()) m && (m.visible = false); stand(t); for (const r of reel) pose(r, t), dt && flash(r, t, t + dt); let x = 0, z = 0, n = 0; for (const r of reel) x += r.u.x, z += r.u.z, n++; x /= n, z /= n;
      if (follow) { const r = reel[0]; eye = { x: x + Math.sin(r.a) * 0.19, z: z + Math.cos(r.a) * 0.19 }; }
      const cut = c.cuts?.findLast((q) => q[0] <= t), s = cut ? [cut[1], cut[2]] : c.still; /* (cuts: [from second, x, z, how much is seen, how steep]: the film goes near where something happens, and creeps nearer while it looks) */ if (s) eye = { x: origin.x + s[0] * cA + s[1] * sA, z: origin.z - s[0] * sA + s[1] * cA }; const y = s ? v.elevation(eye) : v.elevation({ x, z }); eye ??= { x, z }; if (!follow && !s) { const e = 1 - Math.exp(-(dt || 9) * (c.quick || 1.6)); eye.x += (x - eye.x) * e, eye.z += (z - eye.z) * e; }
      Object.assign(v.view, { x: eye.x, z: eye.z, lift: c.up + y, span: cut ? cut[3] * (1 - 0.012 * Math.min(6, t - cut[0])) : c.span, pitch: cut?.[4] || c.pitch, angle: A }), v.syncCamera(), rfTracksNow.value = t, gunfire(t, dt || 1 / 30, !!dt), v.draw(20 + t, 1, dt || 1 / 60, app); if (!follow) return jpeg(v.gl.domElement);
      // The same moment from both sides
      both ??= Object.assign(document.createElement("canvas"), { width: W, height: H }); const X = both.getContext("2d"), G = v.gl.domElement, gw = G.width, gh = G.height; X.imageSmoothingQuality = "high", X.drawImage(G, gw / 4, 0, gw / 2, gh, 0, 0, W / 2, H), v.view.angle = A + (c.other || 2.1), v.syncCamera(), v.draw(20 + t, 1, 0, app), X.drawImage(G, gw / 4, 0, gw / 2, gh, W / 2, 0, W / 2, H), X.fillStyle = "#111", X.fillRect(W / 2 - 3, 0, 6, H); return jpeg(both);
    }
    // A still of a moment in full swing: what was fired and thrown up in the second before it hangs in the air
    function live(t, back = 0.7) { for (let u = t - back; u < t - 0.03; u += 1 / 12) frame(u, 1 / 12); return frame(t, 1 / 30); }
    // What the actors really show, read back from them in the cm of the scene; last: once more after a picture has been drawn
    const back = (u, d) => { const x = u.x - origin.x, z = u.z - origin.z; return { x: (x * cA - z * sA) / k, z: (x * sA + z * cA) / k, a: u.angle - A, B: d.B }; }, shown = () => rfMoment(reel.map((r) => back(r.u, r.d)), field.map((q) => back(q.u, q.d)));
    function print(from, secs) { const out = rfMoments(from, secs).map((T) => { stand(T); for (const r of reel) pose(r, T); return shown(); }); frame(from, 0), out.push(shown()), eye = null; return out; }
    return { S, reel, field, frame, live, stand, pose, print,
      // What is heard, and when: [second of the scene, event] of each man
      heard: reel.map((r) => [...r.log, ...r.P.fx.filter((f) => f.kind === "launch" && r.m.to).map((f) => [f.t + r.m.to * k / 34, "burst"])].map(([t, e]) => [t + r.lag, e])), guns: reel.map((r, i) => ({ role: r.d.role, skin: rfSkinOf(rfNumber(i)) })) };
  }
