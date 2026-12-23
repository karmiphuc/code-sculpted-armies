// The player: puts one soldier through one movement, frame by frame, with the game's own functions (knMove, knFall).
// The same text runs in Node (clip.mjs) and in Chrome (strip.mjs), so a phase means the same thing in both.
export const playSource = `(()=>{
  const G = globalThis.knGa = {};
  G.kinds = (realm) => [...Ht[realm].roster].filter((k) => te[k].role !== "Siege");
  G.make = (realm, kind, seed = 7) => ya(kind, realm, Ui[0], kind === "villager" ? 2 : 1, seed & 3, 0, false, seed);
  G.rig = (actor) => l0.get(actor);
  // Every movement this soldier has
  G.acts = (d) => {
    const M = knMoves[d.style], c = d.c, role = te[c.kind].role, out = M.stand.map((_, i) => "stand" + (i + 1)), melee = M.moves.map((_, i) => "attack" + (i + 1));
    if (c.kind === "villager") return [...out, "walk", "carry", "work", ...melee, "hit", "fall1", "fall2", "fall3"];
    out.push("ready", "walk", d.spec ? "trot" : "run");
    if (d.spec) out.push("gallop", "turn", "halt", ...(d.spec.horse && !M.aim ? ["rear"] : [])); if (d.spec || M.charge) out.push("charge");
    if (M.aim) { out.push("shoot"); d.spec && out.push("rideshoot"); }
    out.push(...melee);
    if (M.brace && role === "Infantry") out.push("brace");
    if (c.shield && c.shield !== "axe" && /^(r-)?(one|spear)$/.test(d.style)) out.push("guard");
    if (M.heal) out.push("heal");
    return [...out, "hit", "fall1", "fall2", ...(d.spec ? [] : ["fall3"])];
  };
  // onPhase(i, p) at the middle of each of N phases, onFrame(dt, gone) on every frame in between (gone: ground covered, in tiles)
  G.play = (actor, act, N, onPhase, onFrame) => {
    const d = l0.get(actor), M = knMoves[d.style], kind = te[d.c.kind], name = act.replace(/\\d+$/, ""), num = +(act.match(/\\d+$/) || [1])[0] - 1;
    const f = { attack: null, locomotion: 0, hit: 0, guard: 0, aimYaw: 0, climbing: false }, st = { action: "idle", brace: false, charge: false, v: 0 };
    let t = 20, dist = 0, live = false, way = 0, veer = 0;
    const tick = (dt) => { t += dt, dist += st.v * dt, f.locomotion = st.v > 0 ? 1 : 0, d.carry = st.action === "carry", way += veer * dt, d.cosA = Math.cos(way), d.sinA = Math.sin(way), knMove(d, st.action, t, dist, 0, st.brace, st.charge, 0, f), live && onFrame && onFrame(dt, st.v * dt); };
    const warm = (s) => { for (let i = 0, n = Math.ceil(s * 40); i < n; i++) tick(1 / 40); };
    const run = (T, set, hz = 60) => { live = true; const k = Math.max(1, Math.round(T * hz / N)); for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) { const p = (i * k + j + 0.5) / (N * k); set && set(p), tick(T / (N * k)), j === k >> 1 && onPhase(i, (i + 0.5) / N); } };
    const speed = { walk: d.spec ? 0.95 : 1.55, carry: 1.5, run: 2.5, trot: 2.2, gallop: 3.6, charge: d.spec ? 3.6 : 2.5, rideshoot: 2.6 }[name] || 0;
    if (name === "stand") { d.seed += num - d.seed % M.stand.length, warm(1.5), run(19, null, 12); }
    else if (name === "shift") { d.seed += num - d.seed % M.stand.length, warm(1.5); while (d.stood < knLong(d) - 2) tick(1 / 20); run(2.2); } // from one way to stand to the next; not in the list of clip.mjs
    else if (name === "alarm" || name === "calm") { const on = name === "alarm"; st.action = on ? "idle" : "attack", warm(1.6), run(1.6, (p) => { p > 0.06 && (st.action = on ? "attack" : "idle"); }); } // a fight begins, a fight ends; not in the list of clip.mjs either
    else if (name === "ready" || name === "brace") st.action = name === "ready" ? "attack" : "idle", st.brace = name === "brace", warm(1.6), run(3.7, null, 15);
    else if (["walk", "run", "trot", "gallop", "charge", "carry"].includes(name)) { st.action = name === "carry" ? "carry" : "walk", st.v = speed, st.charge = name === "charge", warm(2.2); const from = d.phase; for (let i = 0; i < 90 && (d.phase % 1 + 1) % 1 > 0.02; i++) tick(1 / 120); run(d.step / st.v); }
    else if (name === "turn") st.action = "walk", st.v = 3.0, warm(1.6), veer = 2.2, warm(0.8), run(1.0);
    else if (name === "halt") st.action = "walk", st.v = 3.4, warm(2), run(1.1, (p) => { p > 0.1 && (st.v = Math.max(0, 3.4 * (1 - (p - 0.1) / 0.45))), st.v || (st.action = "idle"); });
    else if (name === "rear") {
      st.action = "attack", warm(1.4); let B = 0; while (knHash(d.seed * 3 + (B + 1) * 29) >= 0.22 && B < 400) B++;
      d.blow = B, run(ja(d.c.kind) / zi, (p) => { f.attack = Math.min(0.999, p); }), f.attack = null;
    }
    else if (name === "attack") {
      st.action = "attack", warm(1.4); let B = 0; while (Math.floor(knHash(d.seed + (B + 1) * 17) * M.moves.length) !== num && B < 400) B++;
      d.blow = B, run(ja(d.c.kind) / zi, (p) => { f.attack = Math.min(0.999, p); }), f.attack = null;
    }
    else if (name === "shoot" || name === "rideshoot") {
      const len = kind.interval, blow = ja(d.c.kind) / zi, set = (p) => { const s = p * len; f.attack = s < blow ? Math.min(0.999, s / blow) : null; };
      st.action = "attack", st.v = speed, f.aimYaw = name === "rideshoot" ? (d.seed & 1 ? 1.15 : -0.7) : 0, warm(0.6), set(0.01); for (let i = 0; i < 60; i++) set((i + 0.5) / 60), tick(len / 60); run(len, set);
    }
    else if (name === "guard") st.action = "attack", warm(1.2), run(0.5, (p) => { f.guard = Math.sin(Math.PI * p); });
    else if (name === "hit") warm(1.2), run(0.4, (p) => { f.hit = Math.sin(Math.PI * p); });
    else if (name === "heal") st.action = "heal", warm(1.6), run(3.7, null, 15);
    else if (name === "work") st.action = "build", warm(2.0), run(1 / 1.04);
    else if (name === "climb") f.climbing = true, st.action = "walk", st.v = 0.5, warm(1), run(Math.PI * 2 / 6.5 / st.v);
    else if (name === "fall") {
      if (d.spec) d.seed = d.seed & ~4 | num * 4; let v = 0; while ((d.seed + v) % 3 !== num && v < 3) v++;
      st.action = "attack", warm(1.2), live = true; const k = 6; for (let i = 0; i < N; i++) for (let j = 0; j < k; j++) { const p = (i * k + j + 1) / (N * k); knFall(d, p, d.spec ? 0 : v), onFrame && onFrame(1.3 / (N * k), 0), j === k - 1 && onPhase(i, p); }
    } else throw new Error("no such movement: " + act);
    return d;
  };
  return 1;
})()`
