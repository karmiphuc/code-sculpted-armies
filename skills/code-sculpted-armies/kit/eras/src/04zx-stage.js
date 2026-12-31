  // ===== Eras: the stage =====
  // Who stands where in a scene, when, and in which pose: worked out here and nowhere else. The film draws it, the checks measure it, dry.mjs writes it down.
  // Before this each of them did it for himself, and they drifted apart: other men, other places, poses left out.
  // Everything is in cm of the scene: x to the side, y up, z ahead, from its middle. A scene is what eras/tools/stage.mjs makes of an entry in scenes.mjs (placed): men and props as plain data
  var rfCM = 0.00655; // a man's centimetre in tiles of the land
  var rfNumber = (i) => 7 + i * 4; // the number of man i: his face, gait and gear follow from it
  var rfFirst = { look: rsLook, role: rsRoleOf, army: rsArmyOf, post: rsPostOf, field: [...rsField.value] }; // how the program begins: a tool that plays one scene after the other goes back to it (rfCurtain)
  function rfCurtain() { rsLook = rfFirst.look, rsRoleOf = rfFirst.role, rsArmyOf = rfFirst.army, rsPostOf = rfFirst.post, rsField.value = [...rfFirst.field]; }
  // Before anybody is dressed, and after the scene's own js: whose men they are and what each does. What the scene does not say stays as its js left it. more: other men, for the checks that try many
  function rfCast(c, more = 0) {
    const Q = c.men.map((m) => m[4] || {}), of = (L, else_) => (s) => L[(s - 7) / 4 - more] || else_, army = Q.map((q) => q.army || c.armies?.[q.team || 0]);
    if (Q.some((q) => q.role)) rsRoleOf = of(Q.map((q) => q.role), "rifle"); if (Q.some((q) => q.post)) rsPostOf = of(Q.map((q) => q.post), null); if (army.some(Boolean)) rsArmyOf = of(army, "west"); if (c.prints) rsField.value = [0, ...c.prints, 0, 0, 0, 0, 0, 0].slice(0, 9);
  }
  // What he does: a name in rfPlans, a list written out as text, or what his role does when nothing is said
  function rfPlanFor(d, q) { return q.plan ? rfPlans[q.plan] || eval("[" + q.plan + "]") : rfPlans[d.rf.plan || "rifle"]; }
  var rfPlaced = (p, a, at) => { const s = Math.sin(a), c = Math.cos(a); return [at[0] + p[0] * c + p[2] * s, (at[1] || 0) + p[1], at[2] + p[2] * c - p[0] * s]; };
  // rfStage(scene, dressed men, { until: play no longer than this second of the scene, seen: called after every pose with (man, its number) })
  // gives { men, things }. A man: { q, d, P, lag, at, a, B: his bones pose by pose, way: [x, z, turn] of each pose from his start, raw: the same as his player tells it }. A thing: { n, at, a, by, own }
  function rfStage(c, dressed, { until = Infinity, seen = null } = {}) {
    // Whoever may lay his gun on something plays twice: first to see how high he holds it over what stands there, then with his gun on it (04zw8-rest.js)
    const covers = c.props.some(([n]) => rfCoverSize[n] || n === "rfTrench"), twice = c.men.map((m) => (covers || m[4]?.cover) && !(m[4]?.ride && !c.props[m[4].ride.prop]?.[0].startsWith("rfTrench"))), again = [];
    const play = (m, i, beds, look) => {
      const q = m[4] || {}, d = dressed[i], r = d.rf; r.S.fill(0), r.home = r.pure = null; // (his first plan finds a man who has never stood)
      if (q.ride?.hands) r.restAt = q.ride.hands; const P = rfPlayer(d, rfPlanFor(d, q)); if (q.ride?.hands) r.hand = r.handR = "rest", r.handAt = r.handRAt = 1; /* (who sits in a hatch has had his hands on its rim all along) */ if (q.far) P.throwTo = q.far;
      const M = { i, q, d, P, lag: m[0], at: [m[1] / rfCM, 0, m[2] / rfCM], a: m[3] * Math.PI / 180, B: [], way: [], raw: [], gun: [], aims: [], beds: beds || [] }; P.walls = () => rfCoverOf(P, q, M.way);
      const end = Math.min(P.end, until - M.lag);
      while (P.t < end) {
        if (beds) { const f = M.B.length, on = beds.find((b) => f >= b[0] - 14 && f < b[1] - 17 /* (he lifts it off before he ducks) */); r.bedTo = on ? rfBedAt(on, f) : null, r.bowTo = on ? on[4] : 0, r.fwdTo = on ? on[5] : 0, r.legsTo = on ? on[6] : null; }
        P.tick(1 / 60); const B = Float32Array.from(d.B); let w = [P.x, P.z, P.yaw]; M.raw.push(w), M.gun.push(rfAimsNow(d)), M.aims.push(rfHolds1(r));
        if (r.dead) { const x = B[1] * 94 + B[3], z = B[9] * 94 + B[11], g = P.world([x, 0, z]); w = [g[0], g[2], P.yaw]; for (let b = 0; b < 26; b++) B[b * 12 + 3] -= x, B[b * 12 + 11] -= z; } // (a fallen man's place goes with his body, or his shadow stays where he was hit)
        M.B.push(B), M.way.push(w), look && look(M, M.B.length - 1);
      }
      return M;
    };
    const men = c.men.map((m, i) => { if (!twice[i]) return play(m, i, null, seen); again[i] = rfAsBefore(dressed[i]); return play(m, i, null, null); });
    const at = (M, s) => M.way[Math.max(0, Math.min(Math.round(s * 60), M.way.length - 1))];
    // Who must be at his place at a second starts where that brings him there
    for (const M of men) if (M.q.be) { const w = at(M, M.q.be), p = rfPlaced([w[0], 0, w[1]], M.a, [0, 0, 0]); M.at = rfAdd(M.at, p, -1); }
    const things = c.props.map(([n, x, z, turn, by]) => ({ n, at: [x / rfCM, 0, z / rfCM], a: turn * Math.PI / 180, by: by ?? null, own: null }));
    // Who is carried goes with a thing (a hatch) or with the first of his bearers
    for (const M of men) { const q = M.q.ride; if (!q) continue;
      if (q.prop != null) { const g = things[q.prop], up = (B) => { for (let b = 0; b < 26; b++) B[b * 12 + 7] += q.at[1]; }; M.at = g.at, M.a = g.a, M.lift = q.at[1], M.B.forEach(up), M.way = M.way.map((w) => { const p = rfPlaced([w[0], 0, w[1]], q.turn || 0, [q.at[0], 0, q.at[2]]); return [p[0], p[2], w[2] + (q.turn || 0)]; }), M.raw = M.way; }
      else { const h = men[q.on]; M.at = h.at, M.a = h.a, M.lag = h.lag, M.lift = q.y || 0, M.B = h.B.map((_, i) => { const B = Float32Array.from(M.B[Math.min(i, M.B.length - 1)]); for (let b = 0; b < 26; b++) B[b * 12 + 7] += M.lift; return B; }), M.way = h.way.map((w, i) => { if (q.till != null) w = h.way[Math.min(i, Math.max(0, Math.round((q.till - h.lag) * 60)))]; /* (till then he is held; from there on he lies where he was laid) */ const s = Math.sin(w[2]), c = Math.cos(w[2]), aside = q.aside || 0; return [w[0] + s * q.ahead + c * aside, w[1] + c * q.ahead - s * aside, w[2] + (q.turn || 0)]; }), M.raw = M.way; } }
    // A cover stands before the man who uses it, where he is at that second
    for (const M of men) if (M.q.cover) { const w = at(M, M.q.at), o = M.q.ahead ?? 44; things.push({ n: M.q.cover, at: rfPlaced([w[0] + Math.sin(w[2]) * o, 0, w[1] + Math.cos(w[2]) * o], M.a, M.at), a: M.a + w[2], by: null, own: M.i }); }
    for (const M of men) if (twice[M.i]) { let beds = rfBeds(M, things); if (!beds.length && !seen) continue; for (let n = 0; n < 3 && beds.some((b) => b[4] || b[5]); n++) { again[M.i](); const T = play(c.men[M.i], M.i, beds, null); T.at = M.at, T.a = M.a, T.lift = M.lift, T.B = M.lift ? T.B.map((B) => { for (let b = 0; b < 26; b++) B[b * 12 + 7] += M.lift; return B; }) : T.B, beds = rfBedsAgain(T, things); if (!T.moved) break; } again[M.i](); const N = play(c.men[M.i], M.i, beds, seen); for (const k in N) /^(at|a|lift|lag|way|raw)$/.test(k) || (M[k] = N[k]); /* (what the checks have written down of him too) */ if (M.lift) for (const B of M.B) for (let b = 0; b < 26; b++) B[b * 12 + 7] += M.lift; }
    return { men, things };
  }
  // Which pose man M shows at second T of the scene. Before his plan begins it is his first, after its end his last
  function rfPoseAt(M, T) { return Math.max(0, Math.min(Math.round((T - M.lag) * 60) - 1, M.B.length - 1)); }
  // A point of his body (his own cm, as d.B has it while he plays) in the scene; f: which pose
  function rfInScene(M, f, p) { const w = M.raw[f]; return rfPlaced(rfPlaced([p[0], p[1] + (M.lift || 0), p[2]], w[2], [w[0], 0, w[1]]), M.a, M.at); }
  // Where man M is drawn in pose f
  function rfManAt(M, f) { const w = M.way[f], p = rfPlaced([w[0], 0, w[1]], M.a, M.at); return { x: p[0], z: p[2], a: M.a + w[2], B: M.B[f] }; }
  // When a thing fires (each is fired by one man), and its bones at second T
  function rfShotsOf(S, g) { const M = g.by == null ? null : S.men[g.by]; return M ? M.P.fx.filter((f) => f.kind === "boom").map((f) => f.t + M.lag) : []; }
  function rfThingBones(S, g, T) { return rfBonesOf(g.n, T, g.shots ??= rfShotsOf(S, g)); }
  // One moment in numbers, in cm of the scene: place, turn and joints of every man, place, turn and parts of every thing
  function rfMoment(men, things) {
    const out = [], J = knJoint; for (const q of men) { out.push(q.x, q.z, q.a * 100); for (let b = 0; b < 17; b++) for (const r of [0, 4, 8]) out.push(q.B[b * 12 + r] * J[b][0] + q.B[b * 12 + r + 1] * J[b][1] + q.B[b * 12 + r + 2] * J[b][2] + q.B[b * 12 + r + 3]); }
    for (const q of things) { out.push(q.x, q.z, q.a * 100); for (let b = 0; b < 5; b++) for (const r of [3, 7, 11]) out.push(q.B[b * 12 + r]); } return out.map((v) => Math.round(v * 1000) / 1000);
  }
  // What the checks see of a scene at so many moments. The film reads the same from its actors (print in 05zz-reel.js) and compares before it draws
  var rfMoments = (from, secs, n = 24) => Array.from({ length: n + 1 }, (_, i) => from + secs * i / n);
  var rfPrint = (S, from, secs) => rfMoments(from, secs).map((T) => rfMoment(S.men.map((M) => rfManAt(M, rfPoseAt(M, T))), S.things.map((g) => ({ x: g.at[0], z: g.at[2], a: g.a, B: rfThingBones(S, g, T) }))));
