// The player: puts one soldier through one movement, frame by frame, with the game's own functions (knMove, knFall).
// The same text runs in Node (clip.mjs) and in Chrome (strip.mjs), so a phase means the same thing in both.
export const playSource = `(()=>{
  const G = globalThis.knGa = {};
  G.kinds = (realm) => [...Ht[realm].roster].filter((k) => te[k].role !== "Siege");
  G.make = (realm, kind, seed = 7) => ya(kind, realm, Ui[0], kind === "villager" ? 2 : 1, seed & 3, G.elite ? 10 : 0, false, seed);
  G.rig = (actor) => l0.get(actor);
  // Every movement this soldier has
  // How long he waits for his next blow: what the game tells knMove, 0 to 1
  const every = (d) => te[d.c.kind].interval, long = (d) => ja(d.c.kind) / zi;
  // The number of the blow before the one that is asked for
  const before = (d, num) => { const M = knMoves[d.style]; let B = 0; while ((d.fight ? knBlowOf(d, B + 1) : Math.floor(knHash(d.seed + (B + 1) * 17) * M.moves.length)) !== num && B < 400) B++; return B; };
  G.acts = (d) => {
    const falls = typeof knFallNames === "object" ? knFallNames.map((_, i) => "fall" + (i + 1)) : ["fall1", "fall2", "fall3"];
    typeof knFights === "object" && !d.known && knKnow(d);
    const M = knMoves[d.style], c = d.c, role = te[c.kind].role, out = M.stand.map((_, i) => "stand" + (i + 1)), melee = (d.fight ? d.blows : [...M.moves.keys()]).map((i) => "attack" + (i + 1)), guards = d.fight ? d.guards.map((i) => "ready" + (i + 1)) : ["ready"];
    if (c.kind === "villager") return [...out, "walk", "jog", "carry", "work", ...melee, "hit", ...falls];
    out.push(...guards, "walk", ...(d.spec ? ["trot"] : ["jog", "run"]));
    if (d.spec) out.push("gallop", "turn", "halt", ...(d.spec.horse && !M.aim ? ["rear"] : [])); if (d.spec || M.charge) out.push("charge");
    if (M.aim) { out.push("shoot"); d.spec && out.push("rideshoot"); }
    out.push(...melee);
    if (d.fight?.near && d.fight.blows.some((b) => b.lay) && !d.spec) out.push("near1", "near2"); else if (d.fight?.near && d.fight === knFights.spear && !d.spec) out.push("near1"); // too near for the point: at arm's length, and one step further off
    if (M.brace && role === "Infantry") out.push("brace");
    // The clash (04yza-clash.js): the run at the enemy, the last stride with its blow, how he receives such a charge, and the shock of it
    if (typeof cxNew === "function" && !d.spec && d.fight?.clash) { const S = d.fight, own = S.clash.map((k, i) => [k, i]).filter(([k]) => cxMay(d, S.blows[k])).map(([, i]) => i + 1); out.push(...own.map((i) => "rush" + i), ...own.map((i) => "clash" + i), ...S.take.map((_, i) => "take" + (i + 1)), ...(S.press || []).map((_, i) => "press" + (i + 1)), "rock"); }
    if (c.shield && c.shield !== "axe" && /^(r-)?(one|spear)$/.test(d.style)) out.push("guard");
    if (M.heal) out.push("heal");
    return [...out, "hit", ...(d.spec ? ["fall1", "fall2"] : falls)];
  };
  // onPhase(i, p) at the middle of each of N phases, onFrame(dt, gone) on every frame in between (gone: ground covered, in tiles)
  G.play = (actor, act, N, onPhase, onFrame) => {
    const d = l0.get(actor); typeof knFights === "object" && !d.known && knKnow(d); const M = knMoves[d.style], kind = te[d.c.kind], name = act.split("@")[0].replace(/\\d+$/, ""), num = +(act.split("@")[0].match(/\\d+$/) || [1])[0] - 1;
    const f = { attack: null, locomotion: 0, hit: 0, guard: 0, aimYaw: 0, climbing: false }, st = { action: "idle", brace: false, charge: false, v: 0, s: 0 };
    let t = 20, dist = 0, live = false, way = 0, veer = 0;
    // As mzAim (05n-shots.js) tells him in a fight at the usual distance: a bow points up by 20 degrees (from the saddle 14), a crossbow and a dart by 8, a gun lies level
    if (M.aim || d.style === "throw") f.aimUp = d.gun ? -0.03 : d.bow ? d.spec ? 0.24 : 0.36 : 0.14, f.aimOff = 0;
    // As knShove (04zz-room.js) tells the feet of a man on foot how far he went over the ground
    const slide = (go, turn) => { const s = d.slip ??= { x: 0, z: 0, a: 0 }; s.z += go / (d.cm * d.big * d.wide), s.a += turn; };
    const tick = (dt) => { t += dt, dist += st.v * dt, f.locomotion = st.v > 0 && !(name === "clash" && st.action === "attack") ? 1 : 0, d.carry = st.action === "carry", way += veer * dt, d.cosA = Math.cos(way), d.sinA = Math.sin(way), d.spec || slide(st.v * dt, veer * dt), knMove(d, st.action, t, dist, st.s, st.brace, st.charge, 0, f), live && onFrame && onFrame(dt, st.v * dt); };
    const warm = (s) => { for (let i = 0, n = Math.ceil(s * 40); i < n; i++) tick(1 / 40); };
    const run = (T, set, hz = 60) => { live = true; const k = Math.max(1, Math.round(T * hz / N)); for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) { const p = (i * k + j + 0.5) / (N * k); set && set(p), tick(T / (N * k)), j === k >> 1 && onPhase(i, (i + 0.5) / N); } };
    // On foot, in tiles a second (a tile is 1.5 m): walk 1.8 m/s, jog 2.8 (what a swordsman of the game does), run 3.8. v= in the act, as walk@1.5, sets another speed
    const speed = +act.split("@")[1] || { rush: 2.5, clash: 2.5, walk: d.spec ? 0.95 : 1.2, carry: 1.5, jog: 1.84, run: 2.5, trot: 2.2, gallop: 3.6, charge: d.spec ? 3.6 : 2.5, rideshoot: 2.6 }[name] || 0;
    if (name === "stand") { d.seed += num - d.seed % M.stand.length, warm(1.5), run(19, null, 12); }
    else if (name === "shift") { d.seed += num - d.seed % M.stand.length, warm(1.5); while (d.stood < knLong(d) - 2) tick(1 / 20); run(2.2); } // from one way to stand to the next; not in the list of clip.mjs
    else if (name === "alarm" || name === "calm") { const on = name === "alarm"; st.action = on ? "idle" : "attack", warm(1.6), run(1.6, (p) => { p > 0.06 && (st.action = on ? "attack" : "idle"); }); } // a fight begins, a fight ends; not in the list of clip.mjs either
    else if (name === "rush") { const C = cxNew(d); C[cxBlow] = d.fight.clash[num], C[cxRush] = 1, st.action = "walk", st.v = speed, warm(2.2); for (let i = 0; i < 90 && (d.phase % 1 + 1) % 1 > 0.02; i++) tick(1 / 120); run(d.step / st.v); }
    else if (name === "clash") { // from the run into the last stride and the blow, till he stands again
      const C = cxNew(d), k = C[cxBlow] = d.fight.clash[num], way = cxWays[d.fight.blows[k].how], D = ja(d.c.kind), L = long(d), T = 0.4 + L; C[cxRush] = 1, C[cxPend] = 1, C[cxLag] = way[6], st.action = "walk", st.v = speed, warm(2.2 + 0.1 * (d.seed % 7)); let left = way[6] + speed * 0.1, was = 0;
      run(T, (p) => { const at = p * T - 0.4, dt = p * T - was; was = p * T; if (at < 0) return; st.action = "attack", C[cxRush] = Math.max(0, C[cxRush] - dt * 4), f.attack = Math.min(0.999, at / L); const end = D * way[0] - at, l = end > 0 ? 0.06 + (left - 0.06) * (1 - dt / (end + dt)) : left * Math.exp(-dt * 14); st.v = dt > 0 ? (left - l) / dt : 0, left = l, C[cxLag] = left; }); f.attack = null; }
    else if (name === "take" || name === "press" || name === "rock") { // he receives them: in the first rank, behind it, and the moment in which they are there
      const C = cxNew(d), S = d.fight; C[cxTake] = 1, C[cxWay] = num, d.ahead = name === "press" ? 1 : 0, st.action = "idle", warm(1.6); if (name === "rock") cxRock(d, C, 0.1, -1), st.action = "attack", run(1.2, (p) => { C[cxTake] = Math.max(0, C[cxTake] - 0.045); }); else run(2.4, null, 15); }
    else if (name === "ready" || name === "brace") d.fight && (name === "ready" && (d.onGuard = num), d.wasGuard = null, d.nextGuard = 1e9), st.action = name === "ready" ? "attack" : "idle", st.brace = name === "brace", warm(1.6), run(3.7, null, 15);
    else if (["walk", "jog", "run", "trot", "gallop", "charge", "carry"].includes(name)) { st.action = name === "carry" ? "carry" : "walk", st.v = speed, st.charge = name === "charge", warm(2.2); const from = d.phase; for (let i = 0; i < 90 && (d.phase % 1 + 1) % 1 > 0.02; i++) tick(1 / 120); run(d.step / st.v); }
    else if (name === "start") warm(2), run(1.6, (p) => { p > 0.08 && (st.action = "walk", st.v = +act.split("@")[1] || 1.84); }); // he sets off, he stops: not in the list of clip.mjs
    else if (name === "stop") st.action = "walk", st.v = +act.split("@")[1] || 1.84, warm(2), run(1.6, (p) => { p > 0.12 && (st.action = "idle", st.v = 0); });
    else if (name === "turn") st.action = "walk", st.v = d.spec ? 3.0 : 1.84, warm(1.6), veer = 2.2, warm(0.8), run(1.0);
    else if (name === "halt") st.action = "walk", st.v = 3.4, warm(2), run(1.1, (p) => { p > 0.1 && (st.v = Math.max(0, 3.4 * (1 - (p - 0.1) / 0.45))), st.v || (st.action = "idle"); });
    else if (name === "rear") {
      st.action = "attack", warm(1.4); let B = 0; while (knHash(d.seed * 3 + (B + 1) * 29) >= 0.22 && B < 400) B++;
      d.blow = B, run(ja(d.c.kind) / zi, (p) => { f.attack = Math.min(0.999, p); }), f.attack = null;
    }
    else if (name === "fight") { // three blows one after the other, with the time between them that the game takes; not in the list of clip.mjs
      const T = every(d), L = long(d), rest = T - L; st.action = "attack", warm(1.2);
      run(3 * T, (p) => { const at = p * 3 % 1 * T; at < rest ? (f.attack = null, st.s = 1 - (rest - at) / T) : (f.attack = Math.min(0.999, (at - rest) / L), st.s = 0); }), f.attack = null, st.s = 0;
    }
    else if (name === "attack" || name === "bout" || name === "near") { // attack: the blow itself (attack1@181: with a foe 181 cm before him, as in a fight. near1, near2: too near for the point). bout: from the end of one blow to the end of the next, as long as the game takes for it
      const T = every(d), L = long(d), rest = T - L; st.action = "attack", d.guards && (d.onGuard = d.guards[num % d.guards.length], d.wasGuard = null, d.nextGuard = 1e9) /* (he waits in the guard from which he strikes, as in the game) */; const near = name === "near", foe = near ? [130, 195][num] : (name === "attack" || name === "bout") && +act.split("@")[1] || 0;
      foe && (d.stop = 1, d.foe = d.mark = foe, d.foeX = 0, d.nearAt = d.givesAt = -1), warm(1.2), d.blow = before(d, near ? d.blows.find((k) => d.fight.blows[k].point) : num);
      const set = (p) => { const at = p * T; at < rest ? (f.attack = null, st.s = 1 - (rest - at) / T) : (f.attack = Math.min(0.999, (at - rest) / L), st.s = 0); };
      if (name === "bout") run(T, set); else { live = false; for (let i = 0, n = Math.ceil(rest * 60); i < n; i++) set((i + 0.5) / n * rest / T), tick(rest / n); run(L, (p) => { f.attack = Math.min(0.999, p); }); }
      f.attack = null, st.s = 0, foe && (d.stop = 0, d.foe = d.mark = 0, d.nearAt = d.givesAt = -1);
    }
    else if (name === "shoot" || name === "rideshoot") {
      const len = kind.interval, blow = ja(d.c.kind) / zi, set = (p) => { const s = p * len; f.attack = s < blow ? Math.min(0.999, s / blow) : null; };
      st.action = "attack", st.v = speed, f.aimYaw = name === "rideshoot" ? (d.seed & 1 ? 1.15 : -0.7) : 0, warm(0.6), set(0.01); for (let i = 0; i < 60; i++) set((i + 0.5) / 60), tick(len / 60); run(len, set);
    }
    else if (name === "guard") st.action = "attack", warm(1.2), run(0.5, (p) => { f.guard = Math.sin(Math.PI * p); });
    else if (name === "hit") { // 0 from before him, 2 from his left, 3 from behind
      typeof knJolt === "function" && (st.action = "attack"); warm(1.2); if (typeof knJolt === "function" && !d.spec) { const [x, z] = num === 1 ? [-0.95, -0.3] : num === 2 ? [0.2, 0.98] : [0, -1]; knJolt(d, x, z, 1), run(1.0); } else run(0.4, (p) => { f.hit = Math.sin(Math.PI * p); }); }
    else if (name === "parry") { st.action = "attack", warm(1.2); let hit = false; run(1.1, (p) => { const q = p * 1.1 / 0.67; d.threat = q < 1 ? q : -1, !hit && q > zi && (hit = true, knJolt(d, 0, -1, 0.5), d.offItem && (d.jolt[27] -= 60)); }); d.threat = -1; } // someone strikes at him and he meets the blow; not in the list of clip.mjs
    else if (name === "heal") st.action = "heal", warm(1.6), run(3.7, null, 15);
    else if (name === "work") st.action = "build", warm(2.0), run(1 / 1.04);
    else if (name === "climb") f.climbing = true, st.action = "walk", st.v = 0.5, warm(1), run(Math.PI * 2 / 6.5 / st.v);
    else if (name === "fall") {
      if (d.spec) d.seed = d.seed & ~4 | num * 4; let v = 0; if (typeof knFallNames !== "undefined") d.fallAs = d.spec ? null : knFallNames[num]; else while ((d.seed + v) % 3 !== num && v < 3) v++;
      st.action = "attack", warm(1.2), live = true; const k = 6; for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) { const p = (i * k + j + 1) / (N * k); knFall(d, p, d.spec ? 0 : v), onFrame && onFrame(1.3 / (N * k), 0), j === k - 1 && onPhase(i, p); }
    } else throw new Error("no such movement: " + act);
    return d;
  };
  return 1;
})()`
