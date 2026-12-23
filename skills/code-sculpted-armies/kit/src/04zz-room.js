  // ===== Elbow room =====
  // The simulation keeps everybody about half a tile from everybody else, as if a horse were as short as a man. Seen close,
  // men would stand in its breast and horses in each other. Here they give way a little, in the picture only: a mount is
  // three discs along its back, a man is one. Everyone sees where the others stood in the last picture.
  // Nothing is allocated per frame: the crowd lies in flat arrays, chained by cells of 1.6 tiles, mounts apart from men.
  var knDisc = [ // man, horse, camel, elephant: places along the back and their radius, in pairs
    [0, 0.19], [-0.40, 0.24, 0.06, 0.25, 0.52, 0.18], [-0.42, 0.26, 0.06, 0.27, 0.56, 0.18], [-0.62, 0.46, 0, 0.5, 0.78, 0.44]].map((l) => Float32Array.from(l));
  var knNewCrowd = () => ({ n: 0, on: 0, id: new Int32Array(2048), team: new Int8Array(2048), kind: new Int8Array(2048), pos: new Float32Array(8192), next: new Int32Array(2048), men: new Int32Array(1024).fill(-1), mounts: new Int32Array(1024).fill(-1) });
  var knCrowd = { was: knNewCrowd(), now: knNewCrowd(), at: 0, dt: 0, tick: 0 };
  var knCell = (i, j) => (i & 31) | (j & 31) << 5;
  function knRoomBegin(time) {
    const c = knCrowd, step = time - c.at, q = c.was;
    c.at = time, c.dt = step > 0 && step < 3 ? Math.min(step, 0.25) : 0, c.tick++, c.was = c.now, c.now = q, q.n = q.on = 0, q.men.fill(-1), q.mounts.fill(-1);
  }
  // Where this soldier stands in the picture. x, z: where the simulation has him. Gives the shift, or null for an engine or a man on a wall.
  function knRoom(actor, g, x, z, game) {
    const d = l0.get(actor), user = actor.userData;
    if (!d?.kn || g.post || g.climb) { user.room && (user.room = null); return null; }
    const c = knCrowd, W = c.was, S = user.room ??= { x: 0, z: 0 }, kind = d.roomKind ??= !d.spec ? 0 : d.spec.trunk ? 3 : d.spec.horse ? 1 : 2, a = actor.rotation.y, sn = Math.sin(a), cs = Math.cos(a), X = x + S.x, Z = z + S.z, i0 = Math.floor(X / 1.6), j0 = Math.floor(Z / 1.6);
    if (c.dt) {
      let px = 0, pz = 0, deep = 0;
      const reach = kind === 3 ? 2 : 1, mine = knDisc[kind], P = W.pos;
      if (kind || W.on) for (let i = i0 - reach; i <= i0 + reach; i++) for (let j = j0 - reach; j <= j0 + reach; j++) for (let men = kind ? 1 : 0; men >= 0; men--) for (let e = (men ? W.men : W.mounts)[knCell(i, j)]; e >= 0; e = W.next[e]) {
        const ex = P[e * 4] - X, ez = P[e * 4 + 1] - Z;
        if (ex * ex + ez * ez > (kind === 3 || W.kind[e] === 3 ? 5 : 2.2) || W.id[e] === g.id) continue;
        const k = W.kind[e], his = knDisc[k], es = P[e * 4 + 2], ec = P[e * 4 + 3], share = kind === k ? 0.5 : kind === 0 ? 0.85 : kind === 3 ? 0.1 : k === 0 ? 0.15 : 0.9;
        for (let u = 0; u < mine.length; u += 2) for (let v = 0; v < his.length; v += 2) {
          let bx = sn * mine[u] - ex - es * his[v], bz = cs * mine[u] - ez - ec * his[v]; const r = mine[u + 1] + his[v + 1], l2 = bx * bx + bz * bz;
          if (l2 >= r * r) continue;
          let l = Math.sqrt(l2); const w = (r - l) * share;
          l < 0.02 && (bx = g.id & 1 ? cs : -cs, bz = g.id & 1 ? -sn : sn, l = 1);
          px += bx / l * w, pz += bz / l * w, w > deep && (deep = w);
        }
      }
      if (deep || S.x || S.z) {
        // The push of many discs is not stronger than that of the deepest one
        const l = Math.sqrt(px * px + pz * pz), rate = Math.min(1, c.dt * 9), most = 0.6 * c.dt; let mx = 0, mz = 0;
        if (!deep) { const q = Math.min(1, c.dt * 1.2); mx = -S.x * q, mz = -S.z * q; } else if (l > 1e-4) mx = px / l * deep * rate, mz = pz / l * deep * rate;
        const m = Math.sqrt(mx * mx + mz * mz), k = m > most ? most / m : 1;
        S.x += mx * k, S.z += mz * k;
        const far = Math.sqrt(S.x * S.x + S.z * S.z); far > 0.55 ? (S.x *= 0.55 / far, S.z *= 0.55 / far) : !deep && far < 0.002 && (S.x = S.z = 0);
      }
      if (d.long && !kind) knPoint(d, g, W, X, Z, sn, cs, i0, j0, game);
    }
    const N = c.now, n = N.n;
    if (n < 2048) {
      const l = kind ? N.mounts : N.men, q = N.pos, o = n * 4, cell = knCell(Math.floor((x + S.x) / 1.6), Math.floor((z + S.z) / 1.6));
      N.id[n] = g.id, N.team[n] = g.team, N.kind[n] = kind, q[o] = x + S.x, q[o + 1] = z + S.z, q[o + 2] = sn, q[o + 3] = cs, N.next[n] = l[cell], l[cell] = n, N.n = n + 1, kind && N.on++;
    }
    return S;
  }
  // Who stands before the point of a long weapon? A comrade: over his shoulder (d.behind, d.beside). An enemy: there it stops
  // (d.foe, d.stop). It is enough to look six times a second.
  function knPoint(d, g, W, X, Z, sn, cs, i0, j0, game) {
    const dt = knCrowd.dt;
    if ((d.war || 0) < 0.05) { d.behind = d.stop = 0; return; }
    if ((knCrowd.tick + g.id) % 10 === 0 || d.ahead == null) {
      let ahead = 0, side = 0, foe = 0; const P = W.pos;
      for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (let men = 1; men >= 0; men--) for (let e = (men ? W.men : W.mounts)[knCell(i, j)]; e >= 0; e = W.next[e]) {
        const ex = P[e * 4] - X, ez = P[e * 4 + 1] - Z, f = ex * sn + ez * cs, l = ex * cs - ez * sn, m = Math.abs(l);
        if (f < 0.2 || f > 2.1 || m > 0.42) continue;
        if (W.team[e] === g.team || game.friendly(W.team[e], g.team)) { if (men && f > 0.25 && f < 1.7) { const w = knStep(1.7, 1.3, f) * knStep(0.42, 0.28, m); w > ahead && (ahead = w, side = l); } }
        else { const q = f - (men ? 0 : 0.2); q > 0.2 && q < 1.9 && m < 0.36 && (!foe || q < foe) && (foe = q); }
      }
      d.ahead = ahead, ahead && (d.beside = side / d.cm), d.mark = foe / d.cm;
    }
    const q = Math.min(1, dt * 5);
    d.behind = (d.behind || 0) + (d.ahead - (d.behind || 0)) * q, d.stop = (d.stop || 0) + ((d.mark ? 1 : 0) - (d.stop || 0)) * q;
    d.mark && (d.foe = d.stop < 0.05 || !d.foe ? d.mark : d.foe + (d.mark - d.foe) * q);
  }
  // The feet of a man who is shoved aside or turns on the spot stay where they are until he lifts them
  function knShove(d, actor) {
    const p = actor.position, a = actor.rotation.y, s = d.slip ??= { x: 0, z: 0, a: 0, px: p.x, pz: p.z, pa: a };
    let dx = p.x - s.px, dz = p.z - s.pz, da = a - s.pa; da -= Math.round(da / knTau) * knTau;
    if (dx * dx + dz * dz > 0.25) dx = dz = da = 0;
    const q = 1 / (d.cm * d.big), c = Math.cos(a), n = Math.sin(a);
    s.x += (dx * c - dz * n) * q, s.z += (dx * n + dz * c) * q, s.a += da, s.px = p.x, s.pz = p.z, s.pa = a;
  }
  // The same for the kept places of both feet (knTread). Numbers i, i + 1: place, i + 2: turn, as the man himself sees them.
  function knKeepFeet(d) {
    const s = d.slip, t = d.tread;
    if (!s || !t) return;
    const c = Math.cos(s.a), n = Math.sin(s.a);
    if (s.x || s.z || s.a) for (const i of [0, 4, 8, 12]) { const x = t[i] - s.x, z = t[i + 1] - s.z; t[i] = x * c - z * n, t[i + 1] = x * n + z * c, t[i + 2] -= s.a; }
    s.x = s.z = s.a = 0;
  }
