  // ===== Ride with your men, part 2: the camera at a man's shoulder =====
  // R, or the button by the selection, brings the view down behind one soldier. Escape or R gives back the exact view the player left.
  //
  // The ride owns no part of the normal view. rideSwap lays its own functions and values over the running objects and
  // rideUnswap takes every one of them away again, in reverse order. When nobody rides, one hook asks one question a frame.
  var ride = { phase: "", k: 0, keys: new Set(), swaps: [], rise: 0.12 };
  var rideTan0 = Math.tan(2.6 * Math.PI / 180), rideFov = 56;
  var rideEase = (t) => t * t * t * (t * (t * 6 - 15) + 10), rideTurn = (a) => Math.atan2(Math.sin(a), Math.cos(a)), rideLerp = (a, b, t) => a + (b - a) * t;
  var rideA = new ie(), rideB = new ie(), rideC = new ie();

  function rideSwap(o, key, value, getter) {
    const own = Object.getOwnPropertyDescriptor(o, key);
    ride.swaps.push([o, key, own]);
    if (getter) Object.defineProperty(o, key, { get: getter, configurable: true });
    else if (own?.get) Object.defineProperty(o, key, { value, writable: true, configurable: true, enumerable: true });
    else o[key] = value;
  }
  function rideUnswap() {
    while (ride.swaps.length) {
      const [o, key, own] = ride.swaps.pop();
      if (own) Object.defineProperty(o, key, own);
      else delete o[key];
    }
  }

  // ----- Who -----
  function rideFit(g, u) {
    return !!u && u.type === "unit" && u.hp > 0 && u.team === 0 && !wrCart(u.kind) && !sbHost(g, u) && !(u.kind === "villager" && u.post);
  }
  function rideKeen(g, u) {
    return rideFit(g, u) && u.kind !== "villager";
  }
  // The company around a man: what the player has selected, else his legion, else his band, else whoever stands near.
  function rideBand(app, u) {
    const g = app.game, own = g.units.filter((v) => rideKeen(g, v));
    let list = ride.picked?.has(u.id) && ride.picked.size > 1 ? own.filter((v) => ride.picked.has(v.id)) : [];
    if (list.length < 2 && u.army) list = own.filter((v) => v.army === u.army);
    if (list.length < 2 && u.band) list = own.filter((v) => v.band === u.band);
    if (list.length < 2) list = own.filter((v) => $(v, u) < 81);
    return list.includes(u) ? list : [u, ...list];
  }
  function rideChoose(app) {
    const g = app.game, near = (list, p) => list.reduce((a, b) => !a || $(b, p) < $(a, p) ? b : a, null), own = g.units.filter((u) => rideKeen(g, u));
    const chosen = app.selected.map((id) => g.get(id)).filter((u) => rideFit(g, u));
    if (chosen.length) {
      const star = chosen.find((u) => u.star);
      return star || near(chosen, Mi(chosen));
    }
    const legion = app.lgPick && lgOne(g, app.lgPick), star = legion && lgMarshal(g, legion);
    if (star && rideFit(g, star)) return star;
    if (!own.length) return null;
    const v = app.view.view, stars = own.filter((u) => u.star), marshal = near(stars, v);
    if (marshal && $(marshal, v) < 70 * 70) return marshal;
    // The busiest fight: the man of ours with the most steel around him.
    const foes = g.units.filter((u) => g.hostile(0, u.team) && u.hp > 0 && u.kind !== "villager" && g.seen(u));
    let best = null, most = 2;
    for (const u of own) {
      let n = 0;
      for (const f of foes) $(u, f) < 64 && n++;
      n && (n += own.length > 400 ? 0 : 0.2 * own.filter((o) => $(o, u) < 25).length) > most && (most = n, best = u);
    }
    return best || marshal || near(own, v);
  }
  function rideName(g, u) {
    const l = u.star && u.army && lgOne(g, u.army);
    if (l) return lgName(l);
    const [first, last] = lgNames[g.teams[u.team].faction].map((s, i) => s.split(i ? "," : " ")), a = first[(u.id * 7 + g.options.seed) % first.length], b = last[(u.id * 13 + (u.id >> 3) + g.options.seed) % last.length];
    return ["jade", "japan"].includes(g.teams[u.team].faction) ? b + " " + a : a + " " + b;
  }
  function rideRank(g, u) {
    const l = u.army && lgOne(g, u.army), kind = g.label?.(u) || te[u.kind].name;
    return l ? (u.star ? "Marshal of the " : kind + " of the ") + lgHost(l) : kind + (u.post ? " on watch" : " of " + Ht[g.teams[u.team].faction].short);
  }
  // How the camera sits behind this kind of man: height of his head, room behind him, step to the side.
  function rideSeat(u) {
    const d = te[u.kind];
    if (typeof knScaleFoot === "number") return d.role === "Siege" ? [1.5, 4.8, 0.5] : d.large ? [2.3, 5.4, 0.62] : d.mounted ? [1.68, 3.1, 0.50] : [1.16, 2.25, 0.36];
    return d.role === "Siege" ? [1.5, 4.6, 0.5] : d.large ? [1.95, 4.6, 0.55] : d.mounted ? [1.50, 2.6, 0.44] : [0.93, 1.9, 0.30];
  }

  // ----- The pose: where the man is, and where the camera wants to be -----
  function rideMan(view, u, alpha) {
    const c = u.climb, y = k0.prototype.elevation.call(view, u);
    return { x: u.px + (u.x - u.px) * alpha, z: u.pz + (u.z - u.pz) * alpha, y: c ? dc(mxDeck(view.game.get(c.fort)) || 0, c.rise + ((c.prev ?? c.rise) - c.rise) * (1 - alpha)) : y };
  }
  // Which way he looked when the camera came to him: along his march, at his enemy, or out over the wall he guards.
  function rideFront(g, u) {
    const vx = u.x - u.px, vz = u.z - u.pz;
    if (Math.hypot(vx, vz) > 0.02 && !u.swing) return Math.atan2(vx, vz);
    if (u.post && !u.swing && !u.focus) {
      const b = g.get(u.post), home = g.teams[u.team].home;
      if (b && $(u, home) > 9) return Math.atan2(u.x - home.x, u.z - home.z);
    }
    return u.angle;
  }
  function rideStep(app, dt) {
    const view = app.view, g = app.game, R = ride;
    let u = R.unit;
    const live = u && g.get(u.id) === u && u.hp > 0;
    if (!live && !R.fell) R.fell = 0.001, R.rest = { ...R.man };
    if (R.fell && R.phase !== "out") {
      R.fell += dt;
      // Stay with the field for a moment. Then the nearest comrade; with nobody near the view stays, and the player decides.
      if (R.fell > 2.4 && !R.alone) {
        const next = rideHeir(app, u, R.rest);
        if (next && $(next, R.rest) < 24 * 24) rideTo(app, next), u = R.unit;
        else if (next) R.alone = true, R.hint = 0, rideSay("None of yours stand near. Press E to join the next man.", true);
        else return rideLeave(app, "None of your men stand here any more.");
      }
      if (R.fell > 14 && R.alone) return rideLeave(app);
    }
    // Swallowed by a ram or a tower where nobody can follow: go on with a comrade.
    R.away = !R.fell && live && !rideFit(g, u) ? (R.away || 0) + dt : 0;
    if (R.away > 0.8 && R.phase === "on") {
      const next = rideHeir(app, u, R.man);
      if (!next) return rideLeave(app);
      rideTo(app, next), u = R.unit;
    }
    // Turning: keys, then the held mouse. Left alone while he marches, the view swings back behind him.
    const on = (...k) => Number(k.some((q) => R.keys.has(q))), spin = on("KeyA", "ArrowLeft") - on("KeyD", "ArrowRight"), nod = on("ArrowUp", "KeyW") - on("ArrowDown", "KeyS");
    R.spin = rideLerp(R.spin || 0, spin, 1 - Math.exp(-dt * 11)), R.look += R.spin * 1.9 * dt;
    nod && (R.zoom = Ie(R.zoom - nod * dt * 0.9, 0, 1));
    R.idle = spin || R.drag ? 0 : R.idle + dt;
    if (!R.fell) rideHeading(app, dt);
    R.zoomNow = rideLerp(R.zoomNow ?? R.zoom, R.zoom, 1 - Math.exp(-dt * 9));
    R.hop && (R.hop.t += dt / R.hop.long) >= 1 && (R.hop = null);
  }
  function rideHeir(app, u, at) {
    const g = app.game, own = g.units.filter((v) => rideKeen(g, v)), near = (list, r) => { let b = null, m = r * r; for (const v of list) { const d = $(v, at); d < m && (m = d, b = v); } return b; };
    return near(own.filter((v) => u && (u.army && v.army === u.army || u.band && v.band === u.band)), 30) || near(own, 40) || own.find((v) => v.star) || near(own, 1e4);
  }
  // The finished pose of the ride: what the camera looks at, from which side, how far, how steep.
  function ridePose(view, alpha, dt) {
    const R = ride, g = view.game, u = R.unit, [head, back, side] = rideSeat(u), mounted = te[u.kind].mounted;
    if (!R.fell) {
      const m = rideMan(view, u, alpha), k = R.man && $(R.man, m) < 36 ? 1 - Math.exp(-dt * 16) : 1;
      R.man ??= { ...m }, R.man.x += (m.x - R.man.x) * k, R.man.z += (m.z - R.man.z) * k, R.man.y += (m.y - R.man.y) * Math.min(1, k * 0.7);
      const pace = Math.hypot(u.x - u.px, u.z - u.pz);
      R.stride = (R.stride || 0) + (view.game === g && !R.app.frozen ? pace * dt * 10 * (te[u.kind].mounted ? 2.6 : 4.4) : 0), R.gait = rideLerp(R.gait || 0, Math.min(1, pace / 0.2), 1 - Math.exp(-dt * 5));
      if (u.hit && u.hit !== R.hurt) R.hurt = u.hit, g.time - u.hit < 0.5 && (R.jolt = 1);
    }
    R.jolt = (R.jolt || 0) * Math.exp(-dt * 6);
    const z = R.zoomNow, up = z * z * (3 - 2 * z), sink = R.fell ? Math.min(1, R.fell / 1.4) : 0, yaw = R.front + R.look + Math.PI, pitch = Ie(rideLerp(0.15, 0.46, up) + R.tilt + sink * 0.16, -0.12, 1.15);
    const long = back * rideLerp(1, 3.1, up) * (1 + 0.35 * sink), bob = R.calm ? 0 : R.gait * (te[u.kind].mounted ? 0.022 : 0.010) * (1 - up);
    // With no room behind him the lens rises over his head, and he steps out of the picture (see ridePeople).
    const near = R.arm === undefined ? 0 : 1 - Ie((R.arm - 0.6) / (mounted ? 1.3 : 0.75), 0, 1), tight = R.tight = R.arm === undefined ? 0 : rideLerp(R.tight || 0, near, 1 - Math.exp(-dt * (near > R.tight ? 7 : 2.8))), eye = R.man.y + head * rideLerp(1, 0.86, up) + tight * 0.28 * head - 0.42 * sink * head;
    // Over his shoulder, unless the shoulder is in the wall.
    const walls = rideWalls(view, R.man, long + 2.5), step = side * (1 - 0.75 * up) * (1 - tight), room = step > 0.02 ? Math.max(0, rideFree(view, walls, R.man.x, eye, R.man.z, Math.cos(yaw), 0, -Math.sin(yaw), step + 0.15) - 0.15) : 0;
    R.side = R.side === undefined ? Math.min(step, room) : Math.min(room + 0.09, rideLerp(R.side, Math.min(step, room), 1 - Math.exp(-dt * 6)));
    const f = { x: R.man.x + Math.cos(yaw) * R.side, z: R.man.z - Math.sin(yaw) * R.side, y: eye + Math.abs(Math.sin(R.stride)) * bob + Math.sin(R.stride * 9) * R.jolt * 0.012 };
    const steep = rideArm(view, f, yaw, pitch, long, dt);
    let p = { x: f.x, y: f.y, z: f.z, yaw, pitch: steep, long: Math.max(0.12, R.arm) };
    if (R.hop) {
      const h = R.hop, t = rideEase(Math.min(1, h.t)), arc = Math.sin(Math.PI * t) * Math.min(1, Math.hypot(p.x - h.from.x, p.z - h.from.z) / 14);
      p = { x: rideLerp(h.from.x, p.x, t), y: rideLerp(h.from.y, p.y, t) + arc * 1.2, z: rideLerp(h.from.z, p.z, t), yaw: h.from.yaw + rideTurn(p.yaw - h.from.yaw) * t, pitch: rideLerp(h.from.pitch, p.pitch, t) + arc * 0.25, long: rideLerp(h.from.long, p.long, t) + arc * 5 };
    }
    return R.pose = p;
  }
  // The flight. The play camera is a very long lens far away; the ride is a wide lens close by. One formula covers both ends,
  // so the first and the last frame of the flight are the play view itself.
  function rideCamera(view, alpha, dt) {
    const R = ride, p = ridePose(view, alpha, dt), home = R.home, cam = R.camera, e = rideEase(R.k), tan1 = Math.tan((rideFov + (R.calm || !te[R.unit.kind].mounted ? 0 : 5 * (R.gait || 0))) * Math.PI / 360), tan = Math.exp(rideLerp(Math.log(rideTan0), Math.log(tan1), e));
    const h0 = home.span / 2, h1 = p.long * tan1, half = Math.exp(rideLerp(Math.log(h0), Math.log(h1), e)), go = e >= 1 ? 1 : Math.abs(h0 - h1) < 0.01 ? e : Ie((h0 - half) / (h0 - h1), 0, 1);
    const yaw = home.angle + rideTurn(p.yaw - home.angle) * e, pitch = rideLerp(home.pitch, p.pitch, e ** 1.5), long = half / tan, fx = rideLerp(home.x, p.x, go), fy = rideLerp(0, p.y, go), fz = rideLerp(home.z, p.z, go), c = Math.cos(pitch);
    cam.fov = Math.atan(tan) * 360 / Math.PI, cam.aspect = view.width / view.height;
    cam.near = 0.11 + Math.max(0, long - 10) * 0.10, cam.far = long + Math.max(roadW, view.game.height) + 360;
    cam.position.set(fx + Math.sin(yaw) * c * long, Math.max(0.16, fy + Math.sin(pitch) * long), fz + Math.cos(yaw) * c * long);
    cam.up.set(0, 1, 0), cam.lookAt(fx, fy, fz), cam.updateProjectionMatrix(), cam.updateMatrixWorld(true);
    R.half = half, R.tan = tan, R.e = e, R.far = Math.max(150, long + 110);
    // The apparent span lets symbols and names fade on the way down; it stays wide enough that new houses are built a few a frame.
    const v = view.view, floor = 31 / Ie(900 / view.height, 0.8, 1.2);
    v.span = Math.max(floor, half * 2), v.angle = yaw, v.pitch = Ie(pitch, 0.52, 1.27);
    // Shadows reach from a little behind the rider to well ahead of him.
    const wide = Math.max(11, Math.hypot(h0 * view.width / view.height, h0 / Math.sin(home.pitch)) + 2), reach = rideLerp(Math.min(60, wide), R.sharp ? 27 : 22, e), ahead = rideLerp(0, reach * 0.66, e);
    v.x = fx - Math.sin(yaw) * ahead, v.z = fz - Math.cos(yaw) * ahead, R.shade = reach;
    return cam;
  }
  // ----- Light -----
  // The sun keeps its way across the sky but sinks lower at the ends of the day. Shadows, sky and water all take it from here.
  function rideHour(view, time, e) {
    const sun = view.sun, u = rideU(), turn = time * Math.PI * 2 / 405, dusk = (1 - Math.cos(turn)) / 2, look = rideLooks[view.game.options.map] || rideLooks.river;
    const d = rideA.set(sun.position.x - view.view.x, sun.position.y, sun.position.z - view.view.z), flat = Math.hypot(d.x, d.z), low = rideLerp(Math.atan2(d.y, flat), 0.235, Ie(dusk * 1.08 - 0.08, 0, 1) * e);
    d.set(d.x / flat * Math.cos(low), Math.sin(low), d.z / flat * Math.cos(low)).normalize();
    u.rideSun.value.copy(d), u.rideSunTint.value.copy(sun.color).lerp(lnTmp.setHex(0xff8d46), dusk * 0.42 * e), u.rideDusk.value = dusk, u.rideDawn.value = Math.sin(turn) < 0 ? Ie(dusk * 1.5 - 0.35, 0, 1) : 0;
    u.rideTop.value.setHex(look.top), u.rideLow.value.setHex(look.low), u.rideHill.value.setHex(look.hill), u.rideHigh.value = Ie(look.high / 30, 0.35, 1.2), u.rideHaze.value = look.haze, u.rideClock.value = time;
    return dusk;
  }
  function rideLight(view, time) {
    const R = ride, sun = view.sun, cam = sun.shadow.camera, f = R.shade, dusk = rideHour(view, time, R.e), d = rideA;
    // The shadow picture moves in whole dots, so edges stand still while the camera travels.
    const right = rideB.set(d.z, 0, -d.x).normalize(), up = rideC.crossVectors(d, right), dot = 2 * f / sun.shadow.mapSize.width, a = view.view.x * right.x + view.view.z * right.z, b = view.view.x * up.x + view.view.z * up.z, da = Math.round(a / dot) * dot - a, db = Math.round(b / dot) * dot - b;
    sun.target.position.set(view.view.x, 0, view.view.z).addScaledVector(right, da).addScaledVector(up, db);
    sun.position.copy(sun.target.position).addScaledVector(d, 80), sun.updateMatrixWorld(), sun.target.updateMatrixWorld();
    cam.left = cam.bottom = -f, cam.right = cam.top = f, cam.far = 165, cam.updateProjectionMatrix(), sun.shadow.normalBias = 0.018, view.gl.shadowMap.autoUpdate = true;
    sun.color.copy(rideU().rideSunTint.value), view.sky.intensity *= 1 - 0.14 * dusk * R.e, sun.intensity *= 1 + 0.42 * dusk * R.e;
    if (view.land.surface) { const w = view.land.surface.material.uniforms; w.sunDir.value.copy(d), w.sunTint.value.copy(sun.color); }
  }
  function rideUniforms(view) {
    const u = rideU(), cam = ride.camera, m = cam.matrixWorld;
    u.rideEye.value.setFromMatrixPosition(m), u.rideRight.value.setFromMatrixColumn(m, 0), u.rideUp.value.setFromMatrixColumn(m, 1), u.rideAhead.value.setFromMatrixColumn(m, 2).negate();
    u.rideLens.value.set(cam.near, cam.far, ride.tan, cam.aspect), u.rideK.value = ride.e, u.ridePixel.value = 2 * ride.tan / view.height;
    u.rideLand.value.set(roadW, view.game.height), u.rideWay.value.set(ride.pose.x, ride.pose.y - 0.2, ride.pose.z);
    const reach = u.rideReach.value, a = u.rideAhead.value, l = Math.hypot(a.x, a.z) || 1;
    u.rideCentre.value.set(u.rideEye.value.x + a.x / l * reach * 0.72, u.rideEye.value.z + a.z / l * reach * 0.72);
  }

  // ----- What the view asks of the camera, answered for a wide lens -----
  var rideMet = new WeakSet();
  function rideInFrame(e, pad = 2) {
    const n = ride.camera, s = n.matrixWorldInverse.elements, deep = -(e.x * s[2] + e.z * s[10] + s[14]), tan = ride.tan;
    if (deep < -pad - 6 || deep > ride.far + pad) return false;
    const x = e.x * s[0] + e.z * s[8] + s[12], y = e.x * s[1] + e.z * s[9] + s[13], d = Math.max(0, deep), near = deep < 9 ? 6 : 0;
    if (Math.abs(x) >= d * tan * n.aspect * 1.04 + pad * 1.5 + near || Math.abs(y) >= d * tan + pad * 1.5 + near + 4) return false;
    // Far off stand the rival houses the player only remembers. Their models are made on first sight: one a frame, not a town at once.
    if (e.at !== undefined && e.hp === undefined && Me[e.kind] && !rideMet.has(e)) {
      if (performance.now() < (ride.metDue || 0)) return false;
      rideMet.add(e), ride.metDue = performance.now() + 12;
    }
    return true;
  }
  function rideProject(e, y = 0) {
    const v = ride.app.view;
    if (ride.ear) return rideHear(v, e);
    rideA.set(e.x, y, e.z).applyMatrix4(ride.camera.matrixWorldInverse);
    if (rideA.z > -ride.camera.near) return { x: -9999, y: -9999 };
    const k = -1 / (rideA.z * ride.tan);
    return { x: (rideA.x * k / ride.camera.aspect + 1) * v.width / 2, y: (1 - rideA.y * k) * v.height / 2 };
  }
  // The ear is beside the man. What happens within earshot is heard from its own side, seen or not, louder the closer it is.
  function rideHear(v, e) {
    const dx = e.x - ride.man.x, dz = e.z - ride.man.z, d = Math.hypot(dx, dz), c = ride.camera.matrixWorld.elements;
    ride.gap = d;
    if (d > 21) return { x: -9999, y: -9999 };
    return { x: v.width * (0.5 + 0.40 * (dx * c[0] + dz * c[2]) / Math.max(2.4, d)), y: v.height / 2 };
  }
  function rideAt(x, y) {
    const v = ride.app.view, c = ride.camera, m = c.matrixWorld.elements, a = (x / v.width * 2 - 1) * ride.tan * c.aspect, b = (1 - y / v.height * 2) * ride.tan;
    const dx = m[0] * a + m[4] * b - m[8], dy = m[1] * a + m[5] * b - m[9], dz = m[2] * a + m[6] * b - m[10], t = dy < -0.004 ? Math.min(140, c.position.y / -dy) : 140;
    return { x: c.position.x + dx * t, z: c.position.z + dz * t };
  }

  // ----- Trees, ore, bushes: chosen by distance, for a cone instead of a box -----
  function rideTrees(land) {
    if (land.woods) return rideGroves(land);
    const view = ride.app.view, g = land.game, e = ride.camera.position, m = ride.camera.matrixWorldInverse.elements, a = ride.camera.aspect * ride.tan;
    land.groups.length && !land.groups[0].clump && tfFarWood(land);
    // Distance counts as apparent size, so the flight down sees the same level as the play view.
    const lens = ride.tan / Math.tan(rideFov * Math.PI / 360), first = (land.quality === 2 ? 26 : land.quality === 0 ? 13 : 20) / lens, second = (land.quality === 2 ? 80 : land.quality === 0 ? 36 : 58) / lens;
    let shade = 0;
    land.version = g.version, land.tfAll = false;
    for (const o of land.groups) {
      const [near, far] = o.meshes, clump = o.clump, wood = o.items[0].node.kind === "wood", high = wood ? 2.69 : 2.12;
      let i = 0, j = 0, k = 0;
      for (const { node: q, scale: d, angle: turn, at } of o.items) {
        if (!q.amount || !g.explored[Le(q.x, q.z)]) continue;
        const deep = -(q.x * m[2] + q.z * m[10] + m[14]), x = Math.abs(q.x * m[0] + q.z * m[8] + m[12]);
        if (deep < -14 || deep > ride.far + 60 || x > Math.max(0, deep) * a * 1.12 + 11) continue;
        const gap = Math.hypot(q.x - e.x, q.z - e.z, e.y);
        gn.makeRotationY(turn), gn.scale(xn.set(d, d, d)), gn.setPosition(q.x, 0, q.z);
        gap > second * at ? clump.setMatrixAt(k++, gn) : gap > first * at ? far.setMatrixAt(j++, gn) : near.setMatrixAt(i++, gn);
        gn.makeScale(high * d, 1, high * d), gn.setPosition(q.x, 8e-3, q.z), land.nodeShade.setMatrixAt(shade++, gn);
      }
      for (const [mesh, n] of [[near, i], [far, j], [clump, k]]) mesh.visible = n > 0, mesh.count = n, n && (mesh.instanceMatrix.needsUpdate = true), mesh.boundingSphere = null;
    }
    land.nodeShade.count = shade, land.nodeShade.instanceMatrix.needsUpdate = true, land.nodeShade.boundingSphere = null;
    ride.trees = { x: e.x, y: e.y, z: e.z, yaw: view.view.angle, half: ride.half };
  }
  // Each level of a leafy tree is drawn for one zoom of the map. Down here all three stand in one picture, so each keeps its own.
  // On land nobody has walked the map draws outlines instead of leaves. The ride hides that land itself and wants no outlines.
  function rideLeaves(land, zoom) {
    return rideTwin(land.woods.paint, "leaf", (s) => {
      rideMelt(s), s.uniforms.woZoom = { value: new Oi(zoom, 13, 37, 0) };
      s.vertexShader = s.vertexShader.replace(/float woKnown=[^;]*;/, "float woKnown=1.;");
    });
  }
  function rideLeafDyes(land, kit) {
    const W = land.woods, paints = [kit.wood, ...kit.leaves], dye = (m, k) => (m?.material === W.rock ? [[m, kit.lode]] : m?.material === W.paint ? [[m, paints[k]]] : []);
    return [...land.groups.flatMap((o) => [...o.meshes, o.clump].flatMap(dye)), ...(W.edges || []).flatMap((set) => set.flatMap(dye))];
  }
  // The same for the leafy woods of 04g-woods.js: several trees to a tile, felled ones, lodes that shrink, three levels of each.
  function rideGroves(land) {
    const W = land.woods, g = land.game, e = ride.camera.position, m = ride.camera.matrixWorldInverse.elements, a = ride.camera.aspect * ride.tan, lens = ride.tan / Math.tan(rideFov * Math.PI / 360);
    const first = (land.quality === 2 ? 24 : land.quality === 0 ? 11 : 17) / lens, down = [0, 0, 0];
    const put = (k, q) => { if (W.down && down[k] < W.down[k].instanceMatrix.count) q.elements[4] += 1e-4, W.down[k].setMatrixAt(down[k]++, q); };
    let shade = 0;
    land.version = g.version, land.tfAll = false, W.dirty = false;
    // The leaves ask how far the map view is zoomed out. Down here every one of them is close.
    const zoom = woU().woZoom.value; zoom.x = 6, zoom.y = 13, zoom.z = 37, tfGrass.value = 1;
    const rim = Math.min(e.x, e.z, roadW - e.x, g.height - e.z);
    for (const set of W.edges || []) for (let k = 0; k < 3; k++) set[k].visible = k === (rim < 16 ? 0 : 1);
    for (const o of land.groups) {
      // The third level is a crown seen from above, without a trunk. Eyes on the ground get the second to the horizon.
      const [near, far] = o.meshes, high = o.wood ? 2.5 : 2.12;
      let i = 0, j = 0;
      for (const it of o.items) {
        const q = it.node, x = q.x + (it.dx || 0), z = q.z + (it.dz || 0);
        if ((o.wood ? !q.amount && !W.down : !(it.left ?? q.amount)) || !g.explored[Le(q.x, q.z)]) continue;
        const deep = -(x * m[2] + z * m[10] + m[14]), side = Math.abs(x * m[0] + z * m[8] + m[12]);
        if (deep < -14 || deep > ride.far + 60 || side > Math.max(0, deep) * a * 1.12 + 11) continue;
        let d = it.scale;
        if (o.wood) { if (!woStand(it, x, z, land, put)) continue; }
        else d *= 0.52 + 0.48 * (it.left ?? 1), gn.makeRotationY(it.angle), gn.scale(xn.set(d, d, d)), gn.setPosition(x, 0, z);
        if (!(it.state >= 1)) gn.elements[4] = o.wood ? 1e-4 : -1e-4;
        const gap = Math.hypot(x - e.x, z - e.z, e.y), at = it.at || 1;
        gap > first * at ? far.setMatrixAt(j++, gn) : near.setMatrixAt(i++, gn);
        gn.makeScale(high * d, 1, high * d), gn.setPosition(x, 8e-3, z), land.nodeShade.setMatrixAt(shade++, gn);
      }
      o.clump && (o.clump.visible = false);
      for (const [mesh, n] of [[near, i], [far, j]]) mesh.visible = n > 0, mesh.count = n, n && (mesh.instanceMatrix.needsUpdate = true), mesh.boundingSphere = null;
    }
    W.down?.forEach((q, k) => { q.count = down[k], q.visible = down[k] > 0, down[k] && (q.instanceMatrix.needsUpdate = true); });
    land.nodeShade.count = shade, land.nodeShade.instanceMatrix.needsUpdate = true, land.nodeShade.boundingSphere = null;
    ride.trees = { x: e.x, y: e.y, z: e.z, yaw: ride.app.view.view.angle, half: ride.half };
  }
  function rideStale() {
    const t = ride.trees, e = ride.camera.position;
    return !t || Math.hypot(e.x - t.x, e.y - t.y, e.z - t.z) > (ride.e < 1 ? Math.max(3, ride.half * 0.4) : 2.2) || Math.abs(rideTurn(ride.app.view.view.angle - t.yaw)) > 0.10 || Math.abs(Math.log(ride.half / t.half)) > 0.35;
  }

  // ----- Soldiers: full detail beside the camera, plainer with distance. This is the one place the ride picks a level. -----
  // view.elevation(u) is the first thing the unit loop asks about each man, before he is posed and drawn.
  function rideLevel(u) {
    const e = ride.camera.position, d = Math.hypot(u.x - e.x, u.z - e.z, e.y) * ride.tan / 0.53, half = ride.app.view.quality === 0 ? 0.6 : 1;
    return u === ride.unit ? 0 : d < 15 * half ? 0 : d < 40 * half ? 1 : 2;
  }

  // The same question as the realistic soldiers ask it: how many pixels is one tile where he stands.
  function rideTall(u) {
    const view = ride.app.view, e = ride.camera.position, d = Math.hypot(u.x - e.x, u.z - e.z, e.y);
    return u === ride.unit ? 999 : view.gl.getContext().drawingBufferHeight / (2 * ride.tan * Math.max(0.3, d)) * (view.quality === 0 ? 0.6 : 1);
  }

  // ----- The things only a ride needs, built once a match -----
  function rideKit(view) {
    let k = ride.kit;
    if (k?.scene === view.scene) return k;
    const map = view.game.options.map, look = rideLooks[map] || rideLooks.river, land = view.land, u = rideU();
    rideDrop();
    land.groups.length && !land.groups[0].clump && tfFarWood(land);
    k = ride.kit = { scene: view.scene, group: new zn(), ground: rideGround(land), water: land.surface && rideWater(land), wood: land.woods ? rideLeaves(land, 6) : rideWood(land), leaves: land.woods && [rideLeaves(land, 17), rideLeaves(land, 60)], lode: land.woods && rideTwin(land.woods.rock, "lode", rideMelt), rock: land.foundations && rideRock(land), cloth: rideCloth(), clouds: rideCloudMaker(view) };
    k.lawn = new ns(new Uint8Array(roadW * view.game.height), roadW, view.game.height, No, On), k.lawn.minFilter = k.lawn.magFilter = Ji;
    u.rideLawn.value = k.lawn, u.rideSoil.value = land.ground.material.map;
    const [a, b, way] = Wl[map];
    u.rideTurfA.value.setRGB(...a.map((c) => c / 255), Sn), u.rideTurfB.value.setRGB(...b.map((c) => c / 255), Sn), u.ridePath.value.setRGB(...way.map((c) => c / 255), Sn);
    k.grass = rideGrass(view, look), k.land = rideCountry(view, look, k.leaves?.[0] || k.wood), k.country = k.land.group, k.verge = k.land.verge, k.rise = k.land.rise, k.crag = k.land.crag, k.group.add(k.grass, k.country, k.verge), k.group.visible = false, view.scene.add(k.group);
    return k;
  }
  function rideAirPaint(view, kit) {
    const air = view.ln?.air;
    if (!air?.paint) return null;
    if (kit.air !== air) kit.air = air, kit.smoke = rideSmoke(air);
    return kit.smoke;
  }
  function rideDrop() {
    const k = ride.kit;
    if (!k) return;
    ride.kit = null, k.group.removeFromParent(), k.smoke?.dispose(), k.lawn.dispose(), k.land.riseMap.dispose(), k.ground.dispose(), k.water?.dispose(), k.wood.dispose(), k.leaves?.forEach((m) => m.dispose()), k.lode?.dispose(), k.rock?.dispose(), k.cloth.dispose(), rideCloudsGone(k.clouds);
    k.group.traverse((o) => { o.isMesh && (o.isInstancedMesh ? o.dispose() : o.geometry.dispose(), o.material !== k.wood && !k.leaves?.includes(o.material) && o.material.dispose()); });
  }
  // The trees on the strip just past the border. Its four flat slopes make room for finer ones (see rideCountry).
  function rideBorder(view, kit) {
    if (view.land.woods) return [];
    return view.scene.children.filter((m) => m.name === "border" && !m.geometry.parameters).map((m) => [m, kit.wood]);
  }
  function rideStone(view, kit) {
    const paint = view.land.foundations?.material;
    return paint && kit.rock ? view.scene.children.filter((m) => m.material === paint && !m.isInstancedMesh && m.name !== "border").map((m) => [m, kit.rock]) : [];
  }
  function rideScreen(view) {
    const pipe = view.pipeline;
    if (ride.pass?.pipe === pipe) return ride.pass;
    ride.pass && (ride.pass.mesh.geometry.dispose(), ride.pass.mesh.material.dispose());
    const old = pipe.uniforms, uniforms = { image: { value: null }, depthField: { value: null }, sunDepth: { value: null }, weather: { value: m0 }, shadow: { value: new St() }, toClip: { value: new St() }, texel: { value: new Pt() }, light: { value: null }, fireA: old.fireA, fireB: old.fireB, clock: { value: 0 }, ...lnU(), ...rideU() };
    const shape = new li();
    shape.setAttribute("position", new qt([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const mesh = new ci(shape, new Qn({ uniforms, defines: {}, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 uvScreen;\nvoid main(){uvScreen=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: ridePass() }));
    mesh.frustumCulled = false;
    return ride.pass = { pipe, mesh, uniforms };
  }
  function rideLevelOfPass(view, pass) {
    const shade = view.gl.shadowMap.enabled, high = view.quality === 2, want = (shade ? 1 : 0) + (high ? 2 : 0) + (view.quality ? 4 : 0), material = pass.mesh.material;
    if (pass.want !== want) pass.want = want, material.defines = { ...(shade ? { SHADE: 1 } : {}), ...(high ? { HIGH: 1 } : {}), ...(view.quality ? { CAVITY: 1 } : {}) }, material.needsUpdate = true;
  }
  // Performance mode draws straight to the window. A ride needs the depth of the picture, so it brings its own canvas.
  function rideTarget(view) {
    const pipe = view.pipeline, gl = view.gl, buffer = gl.getContext(), w = buffer.drawingBufferWidth, h = buffer.drawingBufferHeight;
    if (pipe.target && pipe.target !== ride.target) return true;
    if (!pipe.available || !(w > 0 && h > 0)) return false;
    if (ride.target?.width !== w || ride.target.height !== h) ride.target?.dispose(), ride.target = new Rn(w, h, { type: Ts, samples: 0, depthTexture: new Qs(w, h, rs) });
    pipe.target = ride.target;
    return true;
  }
  function rideRender(view) {
    const gl = view.gl, cam = ride.camera, pass = rideScreen(view), u = pass.uniforms, target = view.pipeline.target, sun = view.sun;
    rideUniforms(view), rideSkyStep(view, ride.kit.clouds, 1);
    const was = gl.getRenderTarget(), reset = gl.info.autoReset, shade = gl.shadowMap.enabled;
    try {
      gl.setRenderTarget(target), gl.render(view.scene, cam), gl.setRenderTarget(was);
      rideLevelOfPass(view, pass);
      u.image.value = target.texture, u.depthField.value = target.depthTexture, u.texel.value.set(1 / target.width, 1 / target.height), u.clock.value = view.time;
      shade && (u.sunDepth.value = sun.shadow.map.depthTexture, u.shadow.value = sun.shadow.matrix), u.light.value = sun.color;
      u.toClip.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      gl.info.autoReset = false, gl.render(pass.mesh, view.pipeline.camera);
    } finally { gl.info.autoReset = reset, gl.getRenderTarget() !== was && gl.setRenderTarget(was); }
  }

  // ----- Down, along, and up again -----
  function rideStart(app, unit) {
    const view = app.view, g = app.game;
    if (ride.phase || app.hud.modal || app.lcDialog?.open || app.rdDialog?.open || view.lost || g.frScene || document.body.classList.contains("frOn")) return;
    if (g.winner !== null) return app.warn("The war is over.");
    const u = unit || rideChoose(app);
    if (!u) return app.warn("You have no soldiers in the field to ride with.");
    if (!view.pipeline.available) return app.warn("This graphics card cannot show the ride.");
    app.cancel(), app.audio.play("select");
    Object.assign(ride, { app, unit: u, phase: "warm", k: 0, look: 0, tilt: 0, zoom: ride.keepZoom ?? 0, zoomNow: ride.keepZoom ?? 0, idle: 9, fell: 0, man: null, arm: undefined, climb: 0, side: undefined, asked: 0, tight: 0, alone: false, war: 0, foe: null, turnV: 0, vx: 0, vz: 0, walls: null, shown: null, numbers: null, fading: [], grove: null, ahead: null, towns: null, hop: null, drag: null, trees: null, hurt: u.hit, spin: 0, jolt: 0, front: rideFront(g, u), calm: matchMedia("(prefers-reduced-motion: reduce)").matches });
    ride.picked = new Set(app.selected), ride.camera ??= new bs(50, 1.7, 0.1, 500), ride.home = { ...view.view };
    ride.keys.clear();
    // Everything new is compiled while the player still sees the map; the flight starts when it is ready.
    const kit = rideKit(view), turn = ride.turn = (ride.turn || 0) + 1, began = performance.now(), go = () => {
      if (ride.turn !== turn || ride.phase !== "warm") return;
      // The first clouds need a few frames.
      if (!(kit.clouds.whole && ride.ahead && !ride.ahead.list.length) && performance.now() - began < 3000) return void setTimeout(go, 30);
      rideGo(app);
    };
    rideShow("riding"), rideCard(app, true), ride.hint = 0;
    if (kit.warm) return go();
    // A new paint costs a few milliseconds when it is first used, even when it is ready. Paid here two at a time, not all in the first frame.
    const first = () => {
      if (ride.turn !== turn || ride.phase !== "warm") return;
      const fresh = view.gl.info.programs.filter((p) => !p.rideMet).slice(0, 2);
      for (const p of fresh) p.rideMet = true, p.getUniforms(), p.getAttributes();
      fresh.length ? requestAnimationFrame(first) : go();
    };
    rideWarm(view, kit).then(first, go), setTimeout(go, 2600);
  }
  // What wears another paint during a ride.
  function rideDyes(view, kit) {
    const { ground, surface, groups } = view.land, smoke = rideAirPaint(view, kit);
    return [[ground, kit.ground], ...(surface ? [[surface, kit.water]] : []), ...(view.land.woods ? rideLeafDyes(view.land, kit) : groups.flatMap((o) => o.meshes.map((m) => [m, kit.wood]))), ...rideBorder(view, kit), ...rideStone(view, kit), ...(smoke ? [[view.ln.air.mesh, smoke]] : [])];
  }
  function rideWarm(view, kit) {
    const gl = view.gl, was = gl.getRenderTarget(), dyes = rideDyes(view, kit), old = dyes.map(([m]) => m.material), pass = rideScreen(view), wait = [];
    kit.warm = true, rideLevelOfPass(view, pass);
    try {
      rideWear(view, kit), dyes.forEach(([m, paint]) => { m.material = paint; }), kit.group.visible = kit.grass.visible = kit.country.visible = true;
      gl.setRenderTarget(view.pipeline.target || null), wait.push(gl.compileAsync(view.scene, ride.camera));
      gl.setRenderTarget(null), wait.push(gl.compileAsync(pass.mesh, view.pipeline.camera));
      view.ln?.air && wait.push(gl.compileAsync(view.ln.air.scene, ride.camera));
      gl.setRenderTarget(kit.clouds.back), wait.push(gl.compileAsync(kit.clouds.mesh, kit.clouds.eye).then(() => { kit.clouds.ready = true; }));
    } finally {
      rideStrip(view), dyes.forEach(([m], i) => { m.material = old[i]; }), kit.group.visible = false, gl.setRenderTarget(was);
    }
    return Promise.all(wait);
  }
  // Men seen from closer or farther than before need shapes that are cut on first use. That is done ahead of time, a little a frame.
  function rideShapesAhead(view, ms) {
    const R = ride, now = performance.now(), at = R.man || R.home;
    if (typeof trShape !== "function") R.ahead = { list: [], t: now };
    if (typeof trShape !== "function" || !at) return true;
    if (!R.ahead || !R.ahead.list.length && now - R.ahead.t > 1500) {
      const list = [], seen = new Set();
      for (const u of view.game.units) {
        const m = $(u, at) < 3600 && view.models.get(u.id);
        m && m.traverse((o) => { o.isMesh && !seen.has(o.geometry) && (seen.add(o.geometry), typeof fieldCoarse.get(o.geometry) === "function" && list.push(o)); });
      }
      R.ahead = { list, t: now };
    }
    while (R.ahead.list.length && performance.now() - now < ms) trShape(R.ahead.list.pop(), 1);
    return !R.ahead.list.length;
  }
  // The same for the remembered houses of rivals, nearest first, one a frame while the ride is made ready. The game keeps the models.
  function rideTownsAhead(view) {
    const R = ride, g = view.game;
    if (!R.towns) {
      const seen = gwIntel(g, 0).b, kinds = new Set();
      R.towns = Object.entries(seen).filter(([id, b]) => !view.ln?.ghosts.has(id) && g.teams[b.team] && $(b, R.home) < 110 ** 2).sort((a, b) => $(a[1], R.home) - $(b[1], R.home))
        .filter(([, b]) => { const k = b.team + b.kind; return b.kind !== "wall" && b.kind !== "palisade" && !kinds.has(k) && kinds.add(k); }).reverse();
    }
    const [id, b] = R.towns.pop() || [];
    if (!b) return;
    const team = g.teams[b.team], look = view.ln.looks.get(id) || { tier: 0, upgrade: "", model: b.kind };
    Zl(look.model, team.faction, Ie(gwIntel(g, 0).t[b.team]?.age || 1, 1, 4), E0(team), Number(id), look.tier, look.upgrade);
  }
  function rideGo(app) {
    const view = app.view, land = view.land, pipe = view.pipeline, kit = rideKit(view), audio = app.audio, sun = view.sun;
    if (view.lost || app.game.winner !== null || !rideTarget(view)) return rideStop();
    ride.phase = "in", ride.k = 0, ride.long = Ie(1.2 + 0.22 * Math.log2(Math.max(1, ride.home.span / 24)), 1.2, 2), ride.home = { ...view.view };
    ride.sharp = view.quality > 0 && view.gl.capabilities.maxTextureSize >= 8192;
    const draw = k0.prototype.draw;
    rideSwap(view, "view", { ...view.view }), rideSwap(view, "camera", ride.camera), rideSwap(view, "heightPx", 0, () => 90);
    rideSwap(view, "inFrame", rideInFrame), rideSwap(view, "project", rideProject), rideSwap(view, "at", rideAt);
    rideSwap(view, "syncCamera", () => {}), rideSwap(view, "zoom", () => {}), rideSwap(view, "pan", () => {});
    // Whoever asks for another place gets it by the same glide, only that it ends there.
    rideSwap(view, "focus", (p) => { p && Number.isFinite(p.x + p.z) && (ride.home = { ...ride.home, x: Ie(p.x, 0, roadW), z: Ie(p.z, 0, view.game.height) }, rideLeave(app)); });
    rideSwap(view, "elevation", (e) => {
      if (e.type === "unit" && view.actors && !ride.asking) view.actors.level = rideLevel(e), view.actors.small = view.actors.level > 0, view.actors.px = rideTall(e);
      return k0.prototype.elevation.call(view, e);
    });
    rideSwap(view, "draw", (time, alpha, dt) => {
      ride.ear = false;
      try {
        if (!rideTarget(view)) throw Error("No depth buffer for the ride");
        rideCamera(view, alpha, ride.dt), (rideStale() || land.version !== view.game.version) && (land.cameraChanged = true);
        view.actors && (view.actors.level = 1), draw.call(view, time, alpha, dt, {});
      } catch (error) {
        // Whatever goes wrong down here, the player gets his map back and the match goes on.
        rideStop(), view.lost || rideFail(error);
      }
    });
    rideSwap(view, "drawOverlay", () => rideOverlay(view));
    view.actors && rideOwner(view.actors);
    rideSwap(pipe, "render", rideRender);
    rideSwap(land, "refresh", () => rideTrees(land)), kit.smoke && rideSwap(view.ln.air, "paint", kit.smoke);
    const air = view.ln?.air, puff = air?.puff;
    air && rideSwap(air, "puff", (kind, x, y, z, ...rest) => {
      const p = kind === 2 && y > 0.3 ? rideFlame(view, x, y, z) : null;
      puff.call(air, kind, p ? p.x : x, p ? p.y - 0.1 : y, p ? p.z : z, ...rest);
    });
    for (const [m, paint] of rideDyes(view, kit)) rideSwap(m, "material", paint);
    for (const m of view.scene.children) m.name === "border" && m.geometry.parameters && rideSwap(m, "visible", false);
    // A finer shadow picture for as long as the ride lasts.
    if (ride.sharp && view.gl.shadowMap.enabled) rideShadow(sun, 4096);
    rideSwap(app, "moveCamera", () => {});
    const { saveData, processEvents } = app, { play, footfalls, update } = audio;
    rideSwap(app, "saveData", () => ({ ...saveData.call(app), view: { ...ride.home } }));
    rideSwap(app, "processEvents", () => { rideNews(app), ride.ear = !!ride.man; try { processEvents.call(app); } finally { ride.ear = false; } });
    // The crowd, the fires and the clash of steel are placed between this call and the next picture.
    rideSwap(audio, "update", (...now) => { update.apply(audio, now), ride.ear = !!ride.man; });
    rideSwap(audio, "play", (name, pan, much = 1) => play.call(audio, name, pan, ride.ear ? much * rideLoud(ride.gap) : much));
    rideSwap(audio, "footfalls", (steps) => footfalls.call(audio, steps, 9));
    audio.effects?.gain.setTargetAtTime(1.45, audio.ctx.currentTime, 0.5);
    view.tfStill = 0, view.sunK = 1, kit.version = -1, land.cameraChanged = true, ride.dt = 0, rideCamera(view, 1, 0);
    for (const o of land.grass) o.isPoints || (o.visible = false);
    rideShow("riding"), app.hud.hideTip(), app.hover = null, rideCard(app, true), ride.hint = 0;
  }
  // What the page shows: the quiet words of the ride, or the panels of the game. Never both, never a jump between them.
  function rideShow(state) {
    const c = document.body.classList;
    clearTimeout(ride.fading), c.toggle("riding", state === "riding"), c.toggle("rideOut", state === "rideOut");
    if (state) c.add("rideFade");
    else ride.fading = setTimeout(() => c.remove("rideFade"), 600);
  }
  function rideFail(error) {
    if (window.X) throw error;
    console.error("Crownvale ride", error), ride.app.warn("The ride ended early.");
  }
  function rideShadow(sun, dots) {
    sun.shadow.mapSize.set(dots, dots), sun.shadow.map?.depthTexture?.dispose(), sun.shadow.map?.dispose(), sun.shadow.map = null;
  }
  function rideLoud(d) {
    return Ie(1.5 - (d || 0) * 0.055, 0.12, 1.5);
  }
  function rideLeave(app, why) {
    if (!ride.phase) return;
    if (ride.phase === "warm") return rideStop();
    ride.phase = "out", ride.drag = null, ride.keys.clear(), why && app.hud.notice(why, "Flag"), app.audio.play("select");
    rideShow("rideOut");
  }
  // The view goes back to the player. Called at the end of the flight, and at once when a match is left or the graphics are lost.
  function rideStop() {
    const { app, phase } = ride;
    if (!phase) return;
    const view = app.view, land = view.land, sun = view.sun;
    ride.phase = "", ride.turn++, rideShow(""), document.body.classList.remove("rideMenu"), ride.keys.clear(), ride.drag = null, ride.ear = false;
    if (phase === "warm") return;
    rideStrip(view), rideUnswap(), ride.kit && (ride.kit.group.visible = false);
    if (view.pipeline.target && view.pipeline.target === ride.target) view.pipeline.target = null;
    ride.target?.dispose(), ride.target = null;
    if (ride.sharp && sun.shadow.mapSize.width !== 2048) rideShadow(sun, 2048);
    app.audio.effects?.gain.setTargetAtTime(1, app.audio.ctx.currentTime, 0.4), ride.keepZoom = ride.zoom;
    clGhostPaint.visible = !app.cvClean && !document.body.classList.contains("frOn"), view.trMarks && (view.trMarks.mesh.visible = true);
    land.tfAll = false, land.cameraChanged = true, view.tfStill = 0, view.sunK = 1;
    view.lost || view.syncCamera(), app.keys.clear(), app.pendingHover = true, app.lastHUD = 0;
    ride.unit = ride.man = ride.picked = null;
  }
  function rideTo(app, u) {
    const from = ride.pose, far = Math.hypot(u.x - from.x, u.z - from.z);
    Object.assign(ride, { unit: u, fell: 0, man: null, arm: undefined, climb: 0, side: undefined, tight: 0, alone: false, war: 0, foe: null, turnV: 0, vx: 0, vz: 0, walls: null, idle: 9, hurt: u.hit, look: 0, tilt: 0, front: rideFront(app.game, u), hop: { t: 0, long: Ie(0.55 + far * 0.022, 0.6, 1.7), from: { ...from } } });
    rideCard(app, true);
  }
  function rideNext(app, way) {
    if (ride.phase !== "on" && ride.phase !== "in") return;
    const u = ride.unit;
    if (ride.fell) { const heir = rideHeir(app, u, ride.rest || ride.man); return heir ? (rideTo(app, heir), app.audio.play("click")) : void 0; }
    const list = rideBand(app, u).sort((a, b) => a.id - b.id), i = list.indexOf(u), next = list[(i + way + list.length) % list.length];
    if (!next || next === u) return rideSay("He stands alone here.");
    rideTo(app, next), app.audio.play("click");
  }
  // Orders given from the saddle go to the men around him, whatever was selected before.
  function rideOrders(app, act) {
    const keep = app.selected, legion = app.lgPick, men = rideBand(app, ride.unit);
    if (ride.fell || !men.length) return;
    app.selected = men.map((u) => u.id);
    try { act(men); } finally { app.selected = keep.filter((id) => app.game.get(id)), app.lgPick = legion, app.hud.selection(); }
  }
  function ridePoint(app, x, y) {
    ride.asking = true;
    let target = null;
    try { target = app.view.pick(x, y, true, true); } finally { ride.asking = false; }
    const p = target || rideAt(x, y);
    if (!gi(p.x, p.z, app.game.height)) return rideSay("That lies beyond the border.");
    if (target?.type === "unit" && target.team === 0) target = null;
    rideOrders(app, (men) => {
      app.issue({ x: p.x, z: p.z }, target);
      ride.mark = { x: p.x, z: p.z, t: 0, foe: !!target && app.game.hostile(0, target.team) };
      rideSay((men.length > 1 ? men.length + " men " : "He ") + (ride.mark.foe ? men.length > 1 ? "attack." : "attacks." : men.length > 1 ? "march." : "marches."));
    });
  }

  // ----- The quiet interface -----
  function rideCard(app, fresh) {
    const el = ride.el, u = ride.unit, g = app.game;
    if (!el || !u) return;
    if (fresh) el.name.textContent = rideName(g, u), el.rank.textContent = rideRank(g, u), el.card.classList.remove("rideFresh"), void el.card.offsetWidth, el.card.classList.add("rideFresh");
    const life = Ie(u.hp / u.max, 0, 1);
    el.life.style.transform = "scaleX(" + life.toFixed(3) + ")", el.card.classList.toggle("rideHurt", life < 0.4), el.card.classList.toggle("rideFell", !!ride.fell);
    if (app.speed !== ride.pace) ride.pace = app.speed, ride.paceTill = performance.now() + 1500;
    el.state.textContent = ride.fell ? "has fallen" : app.paused ? "Paused" : ride.paceTill > performance.now() ? app.speed + "x" : "";
  }
  function rideSay(text, long) {
    const el = ride.el;
    el.say.textContent = text, el.say.classList.remove("rideSaid", "rideLong"), void el.say.offsetWidth, el.say.classList.add(long ? "rideLong" : "rideSaid");
  }
  // One short line at the top edge for what the realm must know. Never about the fight he stands in.
  function rideWord(text) {
    const el = ride.el.word, now = performance.now();
    if (text === ride.word && now - ride.wordAt < 40000 || now - (ride.wordAt || 0) < 6000) return;
    ride.word = text, ride.wordAt = now, el.textContent = text.replace(/[.!]$/, ""), el.classList.remove("rideTold"), void el.offsetWidth, el.classList.add("rideTold");
  }
  function rideNews(app) {
    for (const e of app.game.events) if (e.team === 0 && e.text && (e.name === "word" ? e.alert : e.name === "alarm" && !/^Our troops/.test(e.text))) {
      const k = e.text.indexOf(". ");
      return rideWord(k > 12 ? e.text.slice(0, k) : e.text);
    }
  }
  function rideOverlay(view) {
    const c = view.ctx, m = ride.mark;
    c.clearRect(0, 0, view.width, view.height);
    if (!m) return;
    if ((m.t += ride.dt) > 1.1) return void (ride.mark = null);
    // A short, soft pennant of light where the order points.
    const a = rideProject(m, 0.02), b = rideProject(m, 0.9), k = Math.min(1, m.t * 6) * (1 - Ie((m.t - 0.5) / 0.6, 0, 1));
    if (a.x < -99) return;
    const line = c.createLinearGradient(a.x, a.y, b.x, b.y), rgb = m.foe ? "255,150,120" : "255,232,180";
    line.addColorStop(0, "rgba(" + rgb + "," + 0.9 * k + ")"), line.addColorStop(1, "rgba(" + rgb + ",0)");
    c.strokeStyle = line, c.lineWidth = 2, c.lineCap = "round", c.beginPath(), c.moveTo(a.x, a.y), c.lineTo(b.x, b.y), c.stroke();
  }
  function rideButton(app) {
    const el = ride.el?.button;
    if (!el) return;
    const g = app.game, men = app.troops, legion = app.lgPick && lgOne(g, app.lgPick), can = !ride.phase && (men.some((u) => rideKeen(g, u)) || legion && rideFit(g, lgMarshal(g, legion))) && g.winner === null && !app.hud.modal, box = can && Bt("selection").getBoundingClientRect();
    if (el.hidden === !!(can && box.width)) el.hidden = !(can && box.width);
    if (el.hidden) return;
    // The strip of roles may stand above the panel: then the button goes above the strip
    const strip = Bt("selection").querySelector(".huStrip")?.getBoundingClientRect(), top = strip?.height ? Math.min(box.top, strip.top) : box.top;
    const at = Math.round(box.right) + "," + Math.round(top);
    if (el.at !== at) el.at = at, el.style.right = Math.round(innerWidth - box.right) + "px", el.style.bottom = Math.round(innerHeight - top + 8) + "px";
  }
  function rideBuild(app) {
    const css = document.createElement("style");
    css.textContent = `
#rideOn{position:fixed;z-index:6;display:flex;align-items:center;gap:8px;height:30px;padding:0 11px;border:1px solid #d3b67b45;border-radius:8px;background:#10191dcc;color:#f3e7c8;font:500 13px/1 Inter,sans-serif;cursor:pointer;pointer-events:auto}
#rideOn[hidden]{display:none}#rideOn:hover{background:#1b282dee;border-color:#d3b67b90}#rideOn kbd{font:600 11px/1 Inter,sans-serif;color:#c9b88e;border:1px solid #d3b67b40;border-radius:4px;padding:3px 5px}
#hud.hide #rideOn{display:none}
#ride{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s .5s;color:#f6efdc;text-shadow:0 1px 2px #0a1013b0,0 0 14px #0a101380}
body.riding #ride{opacity:1;visibility:visible;transition:opacity .7s ease .35s}body.rideOut #ride{opacity:0;transition:opacity .3s ease,visibility 0s .3s}
body.riding.cvClean #ride,body.riding.rideMenu #ride{opacity:0;transition:opacity .15s ease}
body.rideFade #hud>*:not(#modal),body.rideFade #lcOpen,body.rideFade #rdOpen,body.rideFade #shade{transition:opacity .45s ease!important}
:is(body.riding,body.rideOut) :is(#hud>*:not(#modal),#lcOpen,#rdOpen,#shade){opacity:0!important}
:is(body.riding,body.rideOut) :is(#hud>*:not(#modal),#hud>*:not(#modal) *,#lcOpen,#rdOpen){pointer-events:none!important}
body.riding #hud{pointer-events:none}body.riding #modal{pointer-events:auto}
#rideCard{position:absolute;left:34px;bottom:30px;width:252px}
#rideCard b{display:block;font:500 21px/1.15 var(--serif);letter-spacing:.02em}
#rideCard span{display:block;margin-top:5px;font:400 13.5px/1.3 Inter,sans-serif;color:#e6dfcb}
#rideCard i{display:block;margin-top:11px;height:2px;background:#f6efdc38;overflow:hidden}
#rideCard i:after{content:none}#rideCard i u{display:block;height:100%;background:#f1e3bd;transform-origin:0 50%;transition:transform .25s ease}
#rideCard.rideHurt i u{background:#e39a7c}#rideCard em{position:absolute;right:0;bottom:12px;font:400 12.5px/1.3 Inter,sans-serif;font-style:normal;color:#e6dfcb}
#rideCard.rideFell{opacity:.8}#rideCard.rideFresh b,#rideCard.rideFresh span{animation:rideIn .8s ease both}
@keyframes rideIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
#rideHelp{position:absolute;right:34px;bottom:30px;text-align:right;font:400 13px/1.75 Inter,sans-serif;color:#eee6d2;transition:opacity 1.2s ease}
#rideHelp span{display:block}#rideHelp.rideQuiet span{opacity:0}#rideHelp button{padding:0;border:0;background:none;font:inherit;color:inherit;text-shadow:inherit;cursor:pointer}body.riding #rideHelp button{pointer-events:auto}#rideHelp button:hover{color:#fff}#rideHelp span{transition:opacity 1.2s ease}
#rideHelp kbd{font:600 11px/1 Inter,sans-serif;color:#f6efdc;border:1px solid #f6efdc55;border-radius:4px;padding:2px 5px;margin-left:7px;text-shadow:none}
#rideSay{position:absolute;left:0;right:0;bottom:15%;text-align:center;font:500 16px/1.3 Inter,sans-serif;opacity:0}#rideSay.rideSaid{animation:rideSaid 2.4s ease both}#rideSay.rideLong{animation:rideSaid 9s ease both}
#rideWord{position:absolute;left:0;right:0;top:26px;text-align:center;font:400 14.5px/1.3 Inter,sans-serif;color:#f1e8d2;opacity:0}#rideWord.rideTold{animation:rideSaid 5.5s ease both}
@keyframes rideSaid{0%{opacity:0}12%{opacity:1}65%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){#rideCard.rideFresh b,#rideCard.rideFresh span{animation:none}}`;
    document.head.append(css);
    const root = document.createElement("section");
    root.id = "ride";
    root.innerHTML = `<div id="rideCard"><b></b><span></span><i><u></u></i><em></em></div><div id="rideSay" aria-live="polite"></div><div id="rideWord" aria-live="polite"></div><div id="rideHelp"><span>Look around<kbd>Drag</kbd></span><span>Closer or higher<kbd>Wheel</kbd></span><span>Turn<kbd>A</kbd><kbd>D</kbd></span><span>Next man<kbd>E</kbd></span><span>Send them<kbd>Right-click</kbd></span><button type="button">Rise again<kbd>Esc</kbd></button></div>`;
    document.body.append(root), root.querySelector("button").addEventListener("click", (e) => { e.currentTarget.blur(), rideFlip(app); });
    const button = document.createElement("button");
    button.id = "rideOn", button.type = "button", button.hidden = true, button.dataset.act = "ride", button.innerHTML = "Ride along<kbd>R</kbd>", Bt("hud").append(button);
    const card = Bt("rideCard");
    ride.el = { root, card, button, name: card.querySelector("b"), rank: card.querySelector("span"), life: card.querySelector("u"), state: card.querySelector("em"), say: Bt("rideSay"), word: Bt("rideWord"), help: Bt("rideHelp") };
    rideInput(app);
  }
  // The ride listens first. When nobody rides every listener returns at its first line.
  function rideInput(app) {
    const canvas = app.view.canvas, mine = (e) => ride.phase && ride.phase !== "warm" && !app.hud.modal && e.target === canvas, stop = (e) => { e.stopImmediatePropagation(), e.preventDefault(); }, first = { capture: true, passive: false };
    window.addEventListener("pointerdown", (e) => {
      if (!mine(e)) return;
      stop(e), app.audio.unlock(), ride.hint = 0;
      ride.drag = { x: e.clientX, y: e.clientY, far: 0, order: e.button === 2, id: e.pointerId };
      try { canvas.setPointerCapture(e.pointerId); } catch { /* a pointer that is already gone */ }
    }, first);
    window.addEventListener("pointermove", (e) => {
      if (!ride.phase || ride.phase === "warm") return;
      const d = ride.drag;
      if (!d || d.id !== e.pointerId) return void (mine(e) && e.stopImmediatePropagation());
      stop(e);
      const x = e.clientX - d.x, y = e.clientY - d.y;
      d.x = e.clientX, d.y = e.clientY, d.far += Math.abs(x) + Math.abs(y);
      if (d.order && d.far < 8) return;
      ride.look -= x * 0.0042, ride.tilt = Ie(ride.tilt + y * 0.0030, -0.30, 0.75);
    }, first);
    for (const name of ["pointerup", "pointercancel"]) window.addEventListener(name, (e) => {
      const d = ride.drag;
      if (!ride.phase || !d || d.id !== e.pointerId) return;
      stop(e), ride.drag = null, canvas.hasPointerCapture(e.pointerId) && canvas.releasePointerCapture(e.pointerId);
      if (name === "pointerup" && d.order && d.far < 8 && ride.phase === "on") ridePoint(app, e.clientX, e.clientY);
    }, first);
    window.addEventListener("wheel", (e) => {
      if (!mine(e)) return;
      stop(e), ride.zoom = Ie(ride.zoom + (e.deltaMode ? e.deltaY * 0.03 : e.deltaY * 0.0011), 0, 1);
    }, first);
    window.addEventListener("keydown", (e) => {
      if (!ride.phase || e.ctrlKey || e.metaKey || e.altKey || app.hud.modal || e.target.matches?.("input,select,textarea")) return;
      const c = e.code;
      if (["Space", "Tab", "F8", "F5", "F11", "F12"].includes(c)) return;
      stop(e);
      if (c === "Escape" && app.hide) return app.hide = false, void Bt("hud").classList.remove("hide");
      if (c === "Escape" || c === "KeyR") return void (e.repeat || rideFlip(app));
      if (["KeyA", "KeyD", "KeyW", "KeyS", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(c)) return void ride.keys.add(c);
      if (e.repeat) return;
      if (c === "KeyE" || c === "KeyQ") rideNext(app, c === "KeyE" ? 1 : -1);
      if (c === "KeyG" && ride.phase === "on") rideOrders(app, (men) => { app.act("hold"), rideSay(men.length > 1 ? "Stand your ground." : "He stands his ground."); });
    }, first);
    window.addEventListener("keyup", (e) => { ride.keys.delete(e.code); });
    window.addEventListener("blur", () => { ride.keys.clear(), ride.drag = null; });
  }
  function rideFlip(app) {
    if (!ride.phase) return rideStart(app);
    // Pressed again on the way up: turn round and come back down.
    if (ride.phase === "out" && !ride.fell && rideFit(app.game, ride.unit)) return ride.phase = "in", void rideShow("riding");
    rideLeave(app);
  }

  typeof document === "undefined" || gwOn("ride", {
    install(app) {
      ride.app = app, rideBuild(app);
      // The choice of a landmark opens a window over everything. During a ride it waits, and one line says so.
      const panel = lcPanel;
      lcPanel = (a) => {
        if (!ride.phase || ride.phase === "warm") return panel(a);
        a.game.lcPrompt && ride.asked !== a.game.lcPrompt && (ride.asked = a.game.lcPrompt, rideWord("A new age waits for your choice of a landmark"));
      };
    },
    leaving() { rideStop(), rideDrop(); },
    key(app, code) { return code === "KeyR" && !app.building && (rideStart(app), true); },
    act(app, name) { return name === "ride" && (rideFlip(app), true); },
    hud(hud) { rideButton(ride.app || hud.app); },
    frame(app, dt) {
      if (!ride.phase || ride.phase === "warm") return;
      if (app.view.lost || app.game.frScene) return rideStop();
      ride.dt = Math.min(dt, 0.1), app.pendingHover = false;
      // The end of the war is seen from above, as the player left it.
      document.body.classList.toggle("rideMenu", !!app.hud.modal);
      if (app.game.winner !== null && ride.phase !== "out" && app.finalMotion > 0.35) ride.long = Math.min(ride.long, 1.3), rideLeave(app);
      if (app.game.winner !== null && app.finalMotion >= 1.8) return rideStop();
      const way = ride.phase === "out" ? -1 : 1;
      ride.k = Ie(ride.k + way * ride.dt / ride.long, 0, 1);
      if (ride.phase === "out" && ride.k <= 0) return rideStop();
      if (ride.phase === "in" && ride.k >= 1) ride.phase = "on";
      // The panels come back in the second half of the climb, when the words of the ride are gone.
      if (ride.phase === "out" && ride.k < 0.42 && document.body.classList.contains("rideOut")) document.body.classList.remove("rideOut");
      rideStep(app, ride.dt);
      if (!ride.phase) return;
      ride.hint = (ride.hint || 0) + dt, ride.el.help.classList.toggle("rideQuiet", ride.hint > 9);
      (ride.beat = (ride.beat || 0) + dt) > 0.12 && (ride.beat = 0, rideCard(app));
    },
    scene(view, ui, tools, time) {
      if (!ride.phase) return;
      rideShapesAhead(view, ride.phase === "warm" ? 7 : 1), ride.phase === "warm" && view.ln && rideTownsAhead(view);
      if (ride.phase === "warm") return void (ride.kit && ride.kit.scene === view.scene && ride.kit.clouds.ready && !ride.kit.clouds.whole && (rideHour(view, time, 1), rideSkyStep(view, ride.kit.clouds, 8)));
      const u = lnU(), kit = ride.kit, g = view.game;
      rideLight(view, time), rideWear(view, kit), ridePeople(view, ride.dt), rideGrove(view, ride.dt), rideStandards(view);
      u.lnMode.value = 1, u.lnPatchBox.value.w = 0, u.lnEye.value.set(0, 1, 0), u.lnNear.value = 1, u.lnPixel.value = Ie(ride.half * 2 / view.height, 0.004, 0.2);
      if (kit.version !== g.version) kit.version = g.version, rideLawnMap(view, kit.lawn);
      kit.group.visible = true, kit.country.visible = ride.e > 0.03, kit.grass.visible = ride.e > 0.6;
      view.trMarks && (view.trMarks.mesh.visible = false);
      for (const s of view.trShells || []) s.visible = false;
      clGhostPaint.visible = false;
      for (const o of view.land.grass) o.isPoints || (o.visible = false);
    },
  });
