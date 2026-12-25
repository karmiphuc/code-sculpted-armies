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
    if (!d?.kn || g.post || g.climb) { user.room && (user.room = null); d?.gvM && (d.gvM = 0); return null; } // (up there nobody is in the way of his weapon: 04zy-berth.js)
    const back = d.cx && !d.cx[cxRest] ? cxBehind(d, g, x, z) : 0; if (back) x -= d.cx[cxX] * back, z -= d.cx[cxZ] * back; // (04yza-clash.js)
    const c = knCrowd, W = c.was, S = user.room ??= { x: 0, z: 0, back: 0 }, kind = d.roomKind ??= !d.spec ? 0 : d.spec.trunk ? 3 : d.spec.horse ? 1 : 2, a = actor.rotation.y, sn = Math.sin(a), cs = Math.cos(a), X = x + S.x, Z = z + S.z, i0 = Math.floor(X / 1.6), j0 = Math.floor(Z / 1.6);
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
      // Weapon's length between two who fight (knWatch)
      const wx = kind ? 0 : d.wantX || 0, wz = kind ? 0 : d.wantZ || 0;
      if (deep || S.x || S.z || wx || wz) {
        // The push of many discs is not stronger than that of the deepest one
        const l = Math.sqrt(px * px + pz * pz), rate = Math.min(1, c.dt * 9), most = 0.6 * c.dt; let mx = 0, mz = 0;
        if (!deep) { const q = Math.min(1, c.dt * (wx || wz ? 5 : 1.6)); mx = (wx - S.x) * q, mz = (wz - S.z) * q; } else if (l > 1e-4) mx = px / l * deep * rate, mz = pz / l * deep * rate;
        const m = Math.sqrt(mx * mx + mz * mz), k = m > most ? most / m : 1;
        S.x += mx * k, S.z += mz * k;
        const far = Math.sqrt(S.x * S.x + S.z * S.z); far > 0.55 ? (S.x *= 0.55 / far, S.z *= 0.55 / far) : !deep && far < 0.002 && !wx && !wz && (S.x = S.z = 0);
      }
      if (!kind && d.bar && !d.xbow && !d.gun) gvLook(d, g, W, X, Z, i0, j0, game);
      if (!kind) d.long ? knPoint(d, g, W, X, Z, sn, cs, i0, j0, game) : d.cx && d.cx[cxTake] > 0 && (knPoint(d, g, W, X, Z, sn, cs, i0, j0, game), d.behind = d.stop = 0), (c.tick + g.id) % 14 && d.alarm != null || knWatch(d, g, W, X, Z, S, i0, j0, game), d.alert = (d.alert || 0) + ((d.alarm || 0) - (d.alert || 0)) * Math.min(1, c.dt * 2.2);
    }
    const N = c.now, n = N.n;
    if (n < 2048) {
      const l = kind ? N.mounts : N.men, q = N.pos, o = n * 4, cell = knCell(Math.floor((x + S.x) / 1.6), Math.floor((z + S.z) / 1.6));
      N.id[n] = g.id, N.team[n] = g.team, N.kind[n] = kind, q[o] = x + S.x, q[o + 1] = z + S.z, q[o + 2] = sn, q[o + 3] = cs, N.next[n] = l[cell], l[cell] = n, N.n = n + 1, kind && N.on++;
    }
    return back ? cxPlace(S, d.cx, back) : S;
  }
  // Who stands before the point of a long weapon? A comrade: over his shoulder (d.behind, d.beside). An enemy: there it stops
  // (d.foe, d.stop; d.foeX: how far beside his nose). It is enough to look six times a second, and when a blow begins: then it is the man it is meant for.
  function knPoint(d, g, W, X, Z, sn, cs, i0, j0, game) {
    const dt = knCrowd.dt;
    if ((d.war || 0) < 0.05) { d.behind = d.stop = d.close = 0; return; }
    const w = g.swing, aim = w && !w.spent ? w.to : 0; if ((knCrowd.tick + g.id) % 10 === 0 || d.ahead == null || aim && d.foeAt !== w.at) {
      if (aim) d.foeAt = w.at; let ahead = 0, side = 0, foe = 0, off = 0, sure = false, of = 0, tail = 9; const P = W.pos;
      for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (let men = 1; men >= 0; men--) for (let e = (men ? W.men : W.mounts)[knCell(i, j)]; e >= 0; e = W.next[e]) {
        const ex = P[e * 4] - X, ez = P[e * 4 + 1] - Z, f = ex * sn + ez * cs, l = ex * cs - ez * sn, m = Math.abs(l);
        if (aim && W.id[e] === aim) { foe = Math.max(0.2, Math.sqrt(ex * ex + ez * ez) - (men ? 0 : 0.2)), off = m < 0.5 ? l : 0 /* (he is still turning to him) */, sure = true, of = aim; continue; }
        if (f < -0.2 && f > -1.2 && m < 0.36 && men && -f < tail && (W.team[e] === g.team || game.friendly(W.team[e], g.team))) tail = -f; // (who stands close behind him: so far he can give ground, knGives)
        if (f < 0.2 || f > 2.1 || m > 0.42) continue;
        if (W.team[e] === g.team || game.friendly(W.team[e], g.team)) { if (men && f > 0.25 && f < 1.7) { const w = knStep(1.7, 1.3, f) * knStep(0.42, 0.28, m); w > ahead && (ahead = w, side = l); } }
        else if (!sure) { const q = f - (men ? 0 : 0.2); q > 0.2 && q < 1.9 && m < 0.36 && (!foe || q < foe) && (foe = q, off = l, of = W.id[e]); }
      }
      d.ahead = ahead, ahead && (d.beside = side / d.cm), d.mark = foe / d.cm, d.markOf = of, d.tail = tail / d.cm, d.markX = off / d.cm;
    }
    const q = Math.min(1, dt * 5), u = Math.min(1, dt * (d.mark ? 13 : 5));
    d.behind = (d.behind || 0) + (d.ahead - (d.behind || 0)) * q, d.stop = (d.stop || 0) + ((d.mark ? 1 : 0) - (d.stop || 0)) * u;
    if (d.fight?.arm) d.close += knClamp((d.mark > 0 && d.mark < d.fight.arm + (d.close > 0.5 ? 12 : 0) && !(d.cx != null && d.cx[cxRest] === 0) ? 1 : 0) - d.close, -dt * 2.6, dt * 2.6); // (at arm's length: the shaft goes up. Not in a charge)
    if (d.mark) d.stop < 0.05 || !d.foe ? (d.foe = d.mark, d.foeX = d.markX) : (d.foe += (d.mark - d.foe) * u, d.foeX += (d.markX - d.foeX) * u);
  }
  // The feet of a man who is shoved aside or turns on the spot stay where they are until he lifts them
  function knShove(d, actor) {
    const p = actor.position, a = actor.rotation.y, s = d.slip ??= { x: 0, z: 0, a: 0, px: p.x, pz: p.z, pa: a };
    let dx = p.x - s.px, dz = p.z - s.pz, da = a - s.pa; da -= Math.round(da / knTau) * knTau;
    if (dx * dx + dz * dz > 0.25) dx = dz = da = 0;
    const q = 1 / (d.cm * d.big * d.wide), c = Math.cos(a), n = Math.sin(a);
    s.x += (dx * c - dz * n) * q, s.z += (dx * n + dz * c) * q, s.a += da, s.px = p.x, s.pz = p.z, s.pa = a;
  }
  // The same for the kept places of both feet (knTread). Numbers i, i + 1: place, i + 2: turn, as the man himself sees them.
  function knKeepFeet(d) {
    const s = d.slip, t = d.tread;
    if (!s || !t) return;
    const c = Math.cos(s.a), n = Math.sin(s.a);
    if (s.x || s.z || s.a) for (let i = 0; i < 13; i += 12) { const x = t[i], z = t[i + 1]; t[i] = x * c - z * n - s.x, t[i + 1] = x * n + z * c - s.z, t[i + 2] -= s.a; }
    s.x = s.z = s.a = 0;
  }
  // Where the dead lie: head and knees in tiles, the time of death, how broad. Nobody who stands or fights puts his feet on them while they are to be seen
  var knDead = new Float32Array(96 * 6), knDeadN = 0, knDeadHit = [0, 0, 0];
  function knLies(actor, x, z, at) {
    const d = l0.get(actor); if (!d?.kn || !d.B) return;
    const o = knDeadN++ % 96 * 6, B = d.B, q = d.cm * d.big * d.wide, a = actor.rotation.y, c = Math.cos(a) * q, s = Math.sin(a) * q, spot = (b, i) => { const j = knJoint[b], k = b * 12, X = B[k] * j[0] + B[k + 1] * j[1] + B[k + 2] * j[2] + B[k + 3], Z = B[k + 8] * j[0] + B[k + 9] * j[1] + B[k + 10] * j[2] + B[k + 11]; knDead[o + i] = x + X * c + Z * s, knDead[o + i + 1] = z - X * s + Z * c; };
    if (d.spec) knDead[o] = knDead[o + 2] = x, knDead[o + 1] = knDead[o + 3] = z; else spot(4, 0), spot(12, 2);
    knDead[o + 4] = at, knDead[o + 5] = d.spec ? 0.42 : 0.23;
  }
  function knStepOff(d, x, z, wx, wz, now) { // x, z: where the simulation has him, wx, wz: where he would like to stand from there
    const n = Math.min(96, knDeadN), H = knDeadHit;
    for (let turn = 0; turn < 2 && n; turn++) {
      H[0] = 0;
      for (let i = 0; i < n; i++) {
        const o = i * 6, age = now - knDead[o + 4], ax = knDead[o] - x - wx, az = knDead[o + 1] - z - wz; if (age < 0 || age > 11 || ax * ax + az * az > 2.6) continue;
        const ex = knDead[o + 2] - knDead[o], ez = knDead[o + 3] - knDead[o + 1], l2 = ex * ex + ez * ez, t = l2 > 1e-6 ? knClamp(-(ax * ex + az * ez) / l2) : 0, dx = -ax - ex * t, dz = -az - ez * t, l = Math.sqrt(dx * dx + dz * dz), deep = knDead[o + 5] - l;
        if (deep > H[0]) l > 0.02 ? (H[0] = deep, H[1] = dx / l, H[2] = dz / l) : (H[0] = deep, H[1] = ez / Math.sqrt(l2 || 1), H[2] = -ex / Math.sqrt(l2 || 1));
      }
      if (H[0] < 0.01) break; wx += H[1] * H[0], wz += H[2] * H[0];
    }
    const far = Math.sqrt(wx * wx + wz * wz), k = far > 0.36 ? 0.36 / far : 1; d.wantX = wx * k, d.wantZ = wz * k;
  }
  // A man on foot looks round four times a second. Is an enemy near (d.alarm)? The simulation lets men who fight stand breast to breast; here they keep
  // the length of their weapons, each gives half of the way, and the comrades behind make room (d.wantX, d.wantZ: tiles, in the picture only).
  var knKeeps = { sword: 152, saber: 148, shortsword: 135, axe: 142, mace: 137, greatsword: 163, greataxe: 167, maul: 163, zweihander: 176, tool: 132, staff: 166, crozier: 166, spear: 206, glaive: 194, samurai: 208, halberd: 192, bill: 192, pike: 262, javelin: 126, dart: 126 };
  function knWatch(d, g, W, X, Z, S, i0, j0, game) {
    const P = W.pos, busy = (d.war || 0) > 0.2 && g.action !== "walk", reach = d.alert > 0.02 || (knCrowd.tick >> 4) + g.id & 1 ? 2 : 1; let best = 3.4, x = 0, z = 0, bx = 0, bz = 0, crowd = 0;
    for (let i = i0 - reach; i <= i0 + reach; i++) for (let j = j0 - reach; j <= j0 + reach; j++) for (let men = 1; men >= 0; men--) for (let e = (men ? W.men : W.mounts)[knCell(i, j)]; e >= 0; e = W.next[e]) {
      const ex = P[e * 4] - X, ez = P[e * 4 + 1] - Z, l2 = ex * ex + ez * ez;
      if (l2 > best * best && l2 > 0.2 || W.id[e] === g.id) continue;
      const l = Math.sqrt(l2) || 0.01;
      if (W.team[e] !== g.team && !game.friendly(W.team[e], g.team)) l < best && (best = l, x = ex / l, z = ez / l);
      else if (men && l < 0.42) { const w = (0.42 - l) * 0.6; bx -= ex / l * w, bz -= ez / l * w, crowd = 1; }
    }
    d.alarm = best < 3.4 ? Math.min(1, (3.4 - best) * 1.6) : 0;
    d.nearX = x, d.nearZ = z, d.near = best / d.cm;
    if (g.action === "walk" || g.action === "carry") { d.wantX = d.wantZ = 0; return; }
    let wx = 0, wz = 0;
    if (!d.alarm) { knStepOff(d, X - S.x, Z - S.z, 0, 0, game.time); return; }
    if (busy && best < (d.style === "pike" ? 1.72 : 1.3)) { const more = ((knKeeps[d.c.kind] || knKeeps[d.c.prop] || 110) * d.cm - best) * 0.5; wx = S.x - x * more, wz = S.z - z * more; const a = wx * x + wz * z; a > 0 && (wx -= x * a, wz -= z * a); }
    if (crowd) wx = (wx || S.x * 0.8) + bx, wz = (wz || S.z * 0.8) + bz;
    const far = Math.hypot(wx, wz), k = far > 0.25 ? 0.25 / far : 1; knStepOff(d, X - S.x, Z - S.z, wx * k, wz * k, game.time);
  }
