  // ===== Ride with your men, part 3: the head of the man behind the lens =====
  // Two things only. Where the camera may stand: it feels its way back from the man through the real models, so a gate is open
  // under its arch and a house begins at its eaves. And which way it looks: that belongs to the player. The view turns by
  // itself only behind a man who marches, or slowly toward a fight that has moved out of sight.

  // ----- What stands in the way: every model as small cells, made once, kept with its shape -----
  var rideCell = 0.125, rideShapes = new WeakMap();
  function rideShape(geometry) {
    let s = rideShapes.get(geometry);
    if (s) return s;
    // The fine shape of a building feels like its plain one
    if (geometry.userData.far) return rideShapes.set(geometry, s = rideShape(geometry.userData.far)), s;
    const p = geometry.attributes.position, ix = geometry.index, n = ix ? ix.count : p.count, c = rideCell;
    geometry.boundingBox || geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox, x0 = min.x - 2 * c, y0 = min.y - 2 * c, z0 = min.z - 2 * c, W = Math.ceil((max.x - x0) / c) + 3, H = Math.ceil((max.y - y0) / c) + 3, D = Math.ceil((max.z - z0) / c) + 3;
    const thin = new Uint8Array(W * H * D), cells = new Uint8Array(W * H * D), at = (k) => (ix ? ix.getX(k) : k);
    for (let k = 0; k + 2 < n; k += 3) {
      const a = at(k), b = at(k + 1), d = at(k + 2), ax = p.getX(a), ay = p.getY(a), az = p.getZ(a), ux = p.getX(b) - ax, uy = p.getY(b) - ay, uz = p.getZ(b) - az, vx = p.getX(d) - ax, vy = p.getY(d) - ay, vz = p.getZ(d) - az;
      const m = Math.max(1, Math.ceil(Math.sqrt(Math.max(ux * ux + uy * uy + uz * uz, vx * vx + vy * vy + vz * vz, (ux - vx) ** 2 + (uy - vy) ** 2 + (uz - vz) ** 2)) / (c * 0.8)));
      for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) {
        const s = i / m, t = j / m;
        thin[((ax + ux * s + vx * t - x0) / c | 0) + W * (((ay + uy * s + vy * t - y0) / c | 0) + H * ((az + uz * s + vz * t - z0) / c | 0))] = 1;
      }
    }
    // One cell of room on every side, so the lens never scrapes along a wall.
    for (let z = 1; z < D - 1; z++) for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = x + W * (y + H * z);
      if (thin[i]) cells[i] = cells[i - 1] = cells[i + 1] = cells[i - W] = cells[i + W] = cells[i - W * H] = cells[i + W * H] = 1;
    }
    rideShapes.set(geometry, s = { cells, x0, y0, z0, W, H, D });
    return s;
  }
  // The models near the man. Gates that open and sails that turn are left out: one is open when a friend passes, the other moves on.
  function rideWalls(view, at, reach) {
    const g = view.game, R = ride, out = [], t = performance.now();
    if (R.walls && $(R.walls.at, at) < 0.6 && t - R.walls.t < 500) return R.walls.list;
    let made = 0;
    const add = (model, x, y, z, turn, wide, high, deep) => {
      const c = Math.cos(turn), n = Math.sin(turn);
      for (const m of model.children) {
        if (!m.visible || /^(grille|sails|cvVillageSquare)$/.test(m.name)) continue;
        const px = m.position.x * wide, pz = m.position.z * deep, a = x + px * c + pz * n, b = z + pz * c - px * n, h = y + m.position.y * high, way = turn + m.rotation.y, k = [wide * m.scale.x, high * m.scale.y, deep * m.scale.z];
        if (!m.isMesh) { m.children.length && add(m, a, h, b, way, ...k); continue; }
        if (!m.geometry.attributes.position) continue;
        // One new shape a frame during the ride; before the flight, as many as are needed.
        if (!rideShapes.has(m.geometry) && R.phase !== "warm" && made++ > 0) { R.walls = null; continue; }
        out.push({ s: rideShape(m.geometry), x: a, y: h, z: b, c: Math.cos(way), n: Math.sin(way), w: k[0], h: k[1], d: k[2] });
      }
    };
    for (const b of g.buildings) {
      const far = reach + b.size * 0.75, m = view.models.get(b.id);
      // Known to the player, not only in the last picture: what stands behind the lens is not drawn, and is there all the same.
      m && b.kind !== "farm" && $(b, at) < far * far && g.seen(b) && m.scale.y > 0 && add(m, b.x, 0.012, b.z, m.rotation.y, m.scale.x, m.scale.y, m.scale.z);
    }
    for (const s of g.sites || []) {
      const m = view.villages.get(s.id);
      m && m.visible && $(s, at) < (reach + 7) ** 2 && add(m, 0, 0, 0, 0, 1, 1, 1);
    }
    made > 0 && R.phase !== "warm" || (R.walls = { list: out, at: { x: at.x, z: at.z }, t });
    return out;
  }
  // From above a flame beside a roof looks as if it stood on it. From below it must really stand there: the nearest piece of
  // roof between the place it was meant for and the middle of the house.
  function rideFlame(view, x, y, z) {
    let near = null, least = 9;
    for (const b of view.game.buildings) { const d = (b.x - x) ** 2 + (b.z - z) ** 2; d < least && d < (b.size * 0.5 + 0.8) ** 2 && (least = d, near = b); }
    const m = near && view.models.get(near.id);
    if (!m) return null;
    const high = m.scale.y || 1, c = Math.cos(m.rotation.y), n = Math.sin(m.rotation.y), now = performance.now();
    let best = null;
    for (const o of m.children) {
      if (!o.isMesh || !o.visible || !o.geometry.attributes.position || o.name === "sails") continue;
      if (!rideShapes.has(o.geometry)) { if (now < (ride.shapeDue || 0)) return null; ride.shapeDue = now + 400; }
      const s = rideShape(o.geometry);
      for (let t = 0; t < 1.01; t += 0.125) {
        const px = (x - near.x) * (1 - t), pz = (z - near.z) * (1 - t), i = ((px * c - pz * n - o.position.x) / o.scale.x - s.x0) / rideCell | 0, k = ((px * n + pz * c - o.position.z) / o.scale.z - s.z0) / rideCell | 0;
        if (i < 0 || k < 0 || i >= s.W || k >= s.D) continue;
        let j = s.H - 1;
        while (j >= 0 && !s.cells[i + s.W * (j + s.H * k)]) j--;
        const top = ((s.y0 + (j - 0.5) * rideCell) * o.scale.y + o.position.y) * high;
        if (j < 0 || top < y - 0.6) continue;
        if (!best || t < best.t || t === best.t && top > best.y) best = { x: near.x + px, y: top, z: near.z + pz, t };
        break;
      }
    }
    return best;
  }
  // Rock in the open country, and the slopes past the border.
  function rideCrag(view, x, z) {
    const g = view.game, k = ride.kit;
    if (!gi(x, z, g.height)) return k?.rise ? k.rise(x, z) + 0.16 : 0;
    if (g.grid[Le(x, z)] !== 3) return 0;
    return k?.crag ? Math.min(5, Math.sqrt(Math.max(0, -k.crag(x, z))) * 2.2) + 0.2 : 1.6;
  }
  // Whether a point in the room beside a wall looks away from that wall: free cells around it say where the open side is.
  function rideAway(s, i, j, k, ux, uz) {
    let nx = 0, nz = 0;
    for (let q = 0; q < 8; q++) {
      const cx = Math.cos(q * Math.PI / 4), cz = Math.sin(q * Math.PI / 4);
      for (let r = 1; r < 5; r++) {
        const I = Math.round(i + cx * r), K = Math.round(k + cz * r);
        if (I < 0 || K < 0 || I >= s.W || K >= s.D || !s.cells[I + s.W * (j + s.H * K)]) { nx += cx / r, nz += cz / r; break; }
      }
    }
    return nx * ux + nz * uz > -0.12 * Math.hypot(nx, nz) * Math.hypot(ux, uz);
  }
  // How far one can go from a point along a line. The room beside a wall he leans on does not count, the wall itself does.
  function rideFree(view, walls, x, y, z, dx, dy, dz, long) {
    const c = rideCell, step = 0.085;
    let best = long;
    for (const w of walls) {
      // The line in the model's own space.
      const { s } = w, px = x - w.x, pz = z - w.z, ox = (px * w.c - pz * w.n) / w.w - s.x0, oy = (y - w.y) / w.h - s.y0, oz = (px * w.n + pz * w.c) / w.d - s.z0, ux = (dx * w.c - dz * w.n) / w.w, uy = dy / w.h, uz = (dx * w.n + dz * w.c) / w.d;
      let a = 0, b = best;
      for (const [o, u, m] of [[ox, ux, s.W * c], [oy, uy, s.H * c], [oz, uz, s.D * c]]) {
        if (Math.abs(u) < 1e-6) { if (o < 0 || o >= m) b = -1; continue; }
        const t1 = -o / u, t2 = (m - 1e-4 - o) / u;
        a = Math.max(a, Math.min(t1, t2)), b = Math.min(b, Math.max(t1, t2));
      }
      if (a > b) continue;
      let inside = a < 0.01;
      for (let t = Math.ceil(a / step) * step; t < b; t += step) {
        const i = (ox + ux * t) / c | 0, j = (oy + uy * t) / c | 0, k = (oz + uz * t) / c | 0, hit = i >= 0 && j >= 0 && k >= 0 && i < s.W && j < s.H && k < s.D && s.cells[i + s.W * (j + s.H * k)];
        if (!hit) inside = false;
        else if (!(inside && t < 0.5 && (inside === 2 || rideAway(s, i, j, k, ux, uz) && (inside = 2)))) {
          // Exactly where, not just within a step: the arm must not grow and shrink by a hand's breadth from frame to frame.
          let near = Math.max(a, t - step), far = t;
          for (let q = 0; q < 4; q++) {
            const m = (near + far) / 2, I = (ox + ux * m) / c | 0, J = (oy + uy * m) / c | 0, K = (oz + uz * m) / c | 0;
            I < s.W && J < s.H && K < s.D && s.cells[I + s.W * (J + s.H * K)] ? far = m : near = m;
          }
          best = Math.min(best, far); break;
        }
      }
    }
    for (let t = 0.3; t < best; t += 0.16) if (y + dy * t < rideCrag(view, x + dx * t, z + dz * t)) return Math.max(0, t - 0.1);
    return best;
  }
  // The arm: how far back, how much steeper. Never sideways. Feelers to both sides see a corner before the lens does.
  var rideClimbs = [0, 0.10, 0.22, 0.36, 0.52];
  function rideArm(view, f, yaw, pitch, long, dt) {
    const R = ride, walls = rideWalls(view, R.man, long + 2.5), room = (a, q, x = 0, z = 0) => { const c = Math.cos(q); return rideFree(view, walls, f.x + x, f.y, f.z + z, Math.sin(yaw + a) * c, Math.sin(q), Math.cos(yaw + a) * c, long); };
    // Worth climbing for: a clear view, but only a little, and not back and forth.
    let climb = 0, best = -9;
    for (const w of rideClimbs) {
      const worth = Math.min(1, room(0, Math.min(1.3, pitch + w)) / (long * 0.8)) - w * 0.75 + (w === R.climb ? 0.10 : 0);
      if (worth > best) best = worth, climb = w;
      if (!w && worth >= 1 && !R.climb) break;
    }
    R.climb = climb, R.steep = R.arm === undefined ? climb : rideLerp(R.steep, climb, 1 - Math.exp(-dt * 3.2));
    const q = Math.min(1.3, pitch + R.steep), hard = Math.max(0.05, room(0, q) - 0.10);
    let want = hard;
    for (const [a, much] of [[0.12, 0.75], [-0.12, 0.75], [0.27, 0.4], [-0.27, 0.4]]) want = Math.min(want, rideLerp(long, room(a, q), much));
    // Where he will be in a moment counts too, so the lens comes in while the wall is still beside it and not when it is between them.
    const pace = Math.hypot(R.vx || 0, R.vz || 0), haste = Math.max(1, R.app.speed || 1);
    if (pace > 0.02 && !R.fell) for (const k of [1.6, 3.2, 4.8]) { const s = Math.min(1.5, pace * k * haste) / pace; want = Math.min(want, Math.max(0.05, room(0, q, R.vx * s, R.vz * s) - 0.10)); }
    // The cells have corners, the walls do not: a hand's breadth over the limit is eased, never jumped. There is room for it.
    R.arm = Math.min(hard + 0.13, R.arm === undefined ? want : rideLerp(R.arm, want, 1 - Math.exp(-dt * (want < R.arm ? 11 : 3.6))));
    return q;
  }

  // ----- Which way he looks -----
  // The heading of the view is ride.front + ride.look. The hand moves the look; everything here moves the front, and only so
  // far as the heading itself is off. After the hand has spoken nothing turns for four seconds.
  function rideHeading(app, dt) {
    const R = ride, u = R.unit, g = app.game, now = g.time;
    if (app.frozen) return void (R.turnV = 0);
    // The pace of the last second, not of the last step: a man who shifts his feet in a fight goes nowhere.
    const k = 1 - Math.exp(-dt * Math.max(1, app.speed || 1) / 0.8);
    R.vx = rideLerp(R.vx || 0, u.x - u.px, k), R.vz = rideLerp(R.vz || 0, u.z - u.pz, k);
    const pace = Math.hypot(R.vx, R.vz), marching = !u.swing && pace > (te[u.kind].mounted ? 0.13 : 0.075);
    // A fight begins with the first blow or a foe within reach, and is not over until three seconds after the last.
    let sx = 0, sz = 0, sum = 0, close = false;
    if ((R.look4 = (R.look4 || 0) - dt) <= 0) {
      R.look4 = 0.2;
      for (const f of g.units) {
        if (f.hp <= 0 || !g.hostile(0, f.team) || f.kind === "villager") continue;
        const d = $(f, u);
        if (d > 64 || !g.seen(f)) continue;
        const w = 1 / (9 + d);
        sx += (f.x - u.x) * w, sz += (f.z - u.z) * w, sum += w, d < 9 && (close = true);
      }
      // Foes on all sides have no middle worth turning to.
      const all = sum && Math.hypot(sx, sz) / sum > 1.1 ? { x: sx / sum, z: sz / sum } : null;
      R.foe = all && R.foe ? { x: rideLerp(R.foe.x, all.x, 0.2), z: rideLerp(R.foe.z, all.z, 0.2) } : all;
      if (close || u.swing || now - (u.hit || -9) < 1.5) R.war = now + 3;
    }
    const war = (R.war || 0) > now;
    let to = null, dead = 0, cap = 0, quick = 0;
    if (R.idle > 4) {
      if (marching) to = Math.atan2(R.vx, R.vz), dead = war ? 0.40 : 0.20, cap = war ? 0.55 : 0.68, quick = war ? 0.7 : 1.1;
      else if (war) R.foe && (to = Math.atan2(R.foe.x, R.foe.z), dead = 0.48, cap = 0.68, quick = 0.7);
    }
    let want = 0;
    if (to !== null) {
      const gap = rideTurn(to - R.front - R.look), over = Math.abs(gap) - (R.turning ? dead * 0.55 : dead);
      R.turning = over > 0, want = over > 0 ? Math.sign(gap) * Math.min(cap, over * quick) : 0;
    } else R.turning = false;
    R.turnV = rideLerp(R.turnV || 0, want, 1 - Math.exp(-dt * 3.5)), Math.abs(R.turnV) < 1e-4 && (R.turnV = 0);
    R.front += R.turnV * dt;
    // While he marches the tilt of the head settles too.
    if (R.idle > 4 && !war && marching) R.tilt *= Math.exp(-dt * 0.6);
  }
