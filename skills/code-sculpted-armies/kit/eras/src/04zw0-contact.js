  // ===== Eras: the contract of a thing =====
  // Whoever touches a thing asks the thing where. A builder marks a grip in the line that draws it (rfMark), so the place moves with the shape. The contract
  // (rfObject) says the rest: solid or soft, who stands where and works at what, openings, moving parts. Without one a thing cannot be put into a scene.
  // Everything is in the thing's own cm. Plans name places; nobody writes a number that belongs to a thing a second time.
  var rfObjects = {}, rfMarked = new Map();
  // Things from before the contract. This list only gets shorter: a name leaves it when its contract is written, and no new one may enter (eras/tools/contract.mjs counts)
  var rfOwed = ["rfPrints", "rfHouse", "rfYard", "rfRubble", "rfRuts", "rfDebris", "rfPole", "rfDrone", "rfMapTable", "rfLane", "rfTrodden", "rfPath", "rfCrater", "rfCraterBig", "rfCraterSmall", "rfHedgehog", "rfCrates", "rfBrass", "rfBags", "rfWall", "rfLog", "rfGlass", "rfMapPad", "rfSticks"];
  // rfObject("rfMortar", { build, touch, grips, stands, openings, moves, beside })
  //   touch     "solid" | { soft: cm it gives way } | "underfoot" (ruts, brass: one walks on it)
  //   grips     { name: { hand: "L" | "R" | "both" } }: each must be marked in the builder, and each mark must stand here
  //   stands    { name: { at: [x, z], faces: degrees, role, plan, left, right: what each hand does: a grip, "carries" (what he brings) or "free" (nothing of this thing), hands: shapes (rsShape), be: second at which he has come there, gives: "fire" (the thing kicks at his seconds; far: false when the smoke rises where he says and not at its mouth), works: [from, to] seconds during which both hands must stay on their grips,
  //               idle: in words, why a hand of his may hang in the air beside the thing; high: in words, why he works with his hands as high as his shoulders } }
  //   openings  { name: { takes: "rfBomb" | "man", deep: cm that must be free } }: marked in the builder as well
  //   moves     { name: { bone, how: in words, still: why it does not move yet } }: what rfPropMoves turns or shifts
  //   beside    { name: { thing, at: [x, z], faces } }: what always stands with it
  //   rests     "hands" when it is made to be carried and never stands by itself. Everything else stands on the ground: its lowest corner between 1 cm above and 5 below;
  //   digs      cm it goes deeper into the ground (spades, sandbags); loose: cm a part may hang from the rest (1 when nothing is said: a gap one sees is a fault)
  //   places    { name: in words }: a point that belongs to it, where two hands meet or something stands; marked in the builder
  // What there is none of is said: "none". Silence is refused
  function rfObject(name, c) {
    const bad = (why) => { throw Error(`the contract of ${name}: ${why}`); }, num = (v, n) => Array.isArray(v) && v.length === n && v.every(Number.isFinite);
    if (rfObjects[name]) bad("there are two"); if (rfOwed.includes(name)) bad("it still stands in rfOwed");
    if (typeof c.build !== "function") bad("no builder");
    if (!(c.touch === "solid" || c.touch === "underfoot" || c.touch && Number.isFinite(c.touch.soft))) bad('touch must be "solid", "underfoot" or { soft: cm }');
    for (const k of ["grips", "stands", "openings", "moves"]) if (!(c[k] === "none" || c[k] && typeof c[k] === "object" && Object.keys(c[k]).length)) bad(`${k} is missing: say "none" if it has none`);
    const known = ["build", "touch", "grips", "stands", "openings", "moves", "places", "beside", "rests", "digs", "loose"]; for (const k in c) known.includes(k) || bad(`nobody knows what "${k}" means`);
    for (const [n, g] of Object.entries(c.grips === "none" ? {} : c.grips)) /^(L|R|both)$/.test(g.hand) || bad(`grip ${n}: which hand, "L", "R" or "both"?`);
    for (const [n, s] of Object.entries(c.stands === "none" ? {} : c.stands)) {
      num(s.at, 2) || bad(`stand ${n}: at must be [x, z]`), Number.isFinite(s.faces) || bad(`stand ${n}: which way does he face?`), s.idle == null || typeof s.idle === "string" && s.idle.length > 12 || bad(`stand ${n}: idle says in words why a hand hangs in the air`), s.role || bad(`stand ${n}: no role`), s.plan || bad(`stand ${n}: no plan`);
      s.does = {}; for (const [side, hand] of [["left", "L"], ["right", "R"]]) { s[side] || bad(`stand ${n}: what does his ${side} hand do? A grip, "carries" or "free"`); if (s[side] === "carries" || s[side] === "free") s.does[hand] = s[side], delete s[side]; }
      for (const [side, hand] of [["left", "L"], ["right", "R"]]) if (s[side]) { const g = c.grips[s[side]]; g || bad(`stand ${n}: there is no grip "${s[side]}"`), g.hand === "both" || g.hand === hand || bad(`stand ${n}: grip "${s[side]}" is not for the ${side} hand`); }
    }
    if (c.stands !== "none") for (const n in c.grips === "none" ? {} : c.grips) Object.values(c.stands).some((s) => s.left === n || s.right === n) || bad(`grip ${n}: nobody at any stand holds it`);
    for (const [n, w] of Object.entries(c.openings === "none" ? {} : c.openings)) w.takes && w.deep > 0 || bad(`opening ${n}: what does it take, and how deep?`);
    for (const [n, m] of Object.entries(c.moves === "none" ? {} : c.moves)) Number.isInteger(m.bone) && m.how || bad(`moving part ${n}: which bone, and how?`);
    for (const [n, b] of Object.entries(c.beside || {})) b.thing && num(b.at, 2) && Number.isFinite(b.faces) || bad(`beside ${n}: thing, at and faces`);
    return rfObjects[name] = c;
  }
  // In a builder: here a hand holds it, or here is a hole. at: the middle of the fist, or of the hole's rim; bar: the way of the thumb, or the way in; from: where the arm comes from;
  // r: how thick the bar is there, or how wide the hole
  function rfMark(p, name, at, { bar, from = null, r }) {
    const e = p.frame?.elements, go = (v) => e ? [0, 1, 2].map((i) => e[i] * v[0] + e[4 + i] * v[1] + e[8 + i] * v[2] + e[12 + i]) : [...v], way = (v) => v && rfNorm(rfAdd(go(v), go([0, 0, 0]), -1)), M = p.marks ??= {};
    if (M[name]) throw Error("two marks of one name: " + name); const q = go(at); M[name] = { at: q, bar: way(bar), from: way(from), r, bone: typeof p.bone === "function" ? p.bone(...q)[0] : p.bone[0] };
  }
  // The marks of a thing, from its near shape
  function rfMarks(name) {
    let M = rfMarked.get(name); if (M) return M; const c = rfObjects[name]; if (!c) throw Error(`${name} has no contract`); const p = new KnPen(1); c.build(p), M = p.marks || {};
    const want = [...Object.keys(c.grips === "none" ? {} : c.grips), ...Object.keys(c.openings === "none" ? {} : c.openings), ...Object.keys(c.places || {})]; for (const n of want) if (!M[n]) throw Error(`the contract of ${name}: "${n}" is not marked in its builder`); for (const n in M) if (!want.includes(n)) throw Error(`the contract of ${name}: the mark "${n}" does not stand in it`);
    return rfMarked.set(name, M), M;
  }
  // A thing's bones at second t. shots: when it fires
  function rfBonesOf(name, t, shots = []) { const B = new Float32Array(26 * 12); for (let b = 0; b < 26; b++) B[b * 12] = B[b * 12 + 5] = B[b * 12 + 10] = 1; rfPropMoves[name]?.(B, t, shots); return B; }
  function rfMarkAt(name, mark, t, shots) { const m = rfMarks(name)[mark], o = m.bone * 12, B = rfBonesOf(name, t, shots), v = (q, w) => [0, 4, 8].map((r) => B[o + r] * q[0] + B[o + r + 1] * q[1] + B[o + r + 2] * q[2] + w * B[o + r + 3]); return { at: v(m.at, 1), bar: v(m.bar, 0), from: m.from /* (the side he comes from does not turn with a wheel) */, r: m.r }; }
  // A mark of what stands beside it, in the cm of the thing itself
  function rfBesideAt(name, who, mark) { const b = rfObjects[name].beside[who], q = rfMarks(b.thing)[mark].at, a = b.faces * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return [b.at[0] + q[0] * c + q[2] * s, q[1], b.at[1] + q[2] * c - q[0] * s]; }
  // ----- A man at his stand. The first line of his plan says where: [0, "duty", "rfMortar.loader", the ways of what he carries] -----
  var rfStandOf = (duty) => { const [n, s] = duty.split("."), S = rfObjects[n]?.stands?.[s]; if (!S) throw Error("there is no stand " + duty); return S; };
  // From the thing's cm to his own, where he is now
  function rfFromStand(S, q) { const a = S.faces * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), x = q[0] - S.at[0], z = q[2] - S.at[1]; return [x * c - z * s, q[1], x * s + z * c]; }
  // (who comes walking stands at his place from second `be` on: every man walks a little otherwise, so where he has got to is asked then)
  function rfIntoMan(r, q) { const D = r.duty, v = rfFromStand(D.S, q); if (D.S.be) { if (!D.off && r.P.t > D.S.be + 0.01) D.off = [r.P.x, 0, r.P.z]; if (D.off) return r.P.man(rfAdd(v, D.off)); } return r.P.man(v); }
  function rfWayIntoMan(r, v) { return rfAdd(rfIntoMan(r, v), rfIntoMan(r, [0, 0, 0]), -1); }
  // down: second from which it lies where its last key puts it, and nobody holds it any more. Only for the last thing a man carries
  // The way of a thing that is carried: { thing, from, to, keys: [second, place, way of its long side, rests there?] }. It leads and the hands follow. Smooth through its keys; where it rests it
  // stands still, and between two rests it goes in a straight line. drop: second at which it is let go, it slides on along its own long side
  function rfWayAt(w, t) {
    const K = w.keys, n = K.length; let i = 0; while (i < n - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], x = knClamp((t - a[0]) / h);
    const slope = (j, c, e) => j === 0 || j === n - 1 || K[j][3] ? 0 : (K[j + 1][c][e] - K[j - 1][c][e]) / (K[j + 1][0] - K[j - 1][0]) * h, go = (c) => [0, 1, 2].map((e) => a[c][e] * (2 * x ** 3 - 3 * x * x + 1) + slope(i, c, e) * (x ** 3 - 2 * x * x + x) + b[c][e] * (3 * x * x - 2 * x ** 3) + slope(i + 1, c, e) * (x ** 3 - x * x));
    const y = rfNorm(go(2)); let at = go(1); if (w.drop != null && t > w.drop) at = rfAdd(at, y, -490.5 * Math.max(0.2, y[1]) * (t - w.drop) ** 2); return { at, y };
  }
  // Two more spaces for the tables of the hands: 8 a grip of the thing he serves (or so many cm before it, on the side he comes from), 10 a grip of what he carries on its way i. [second, 8, grip, cm], [second, 10, grip, i or { i, above: cm, off: beside it in his own cm, thumb: its way when it does not close round the thing }, where the knuckles look]
  { const spot = rfSpot; rfSpot = function (k, c) {
    if (k[1] === 8) { const r = c.r, g = rfMarkAt(r.duty.thing, k[2], r.P.t, r.duty.shots); return [rfIntoMan(r, rfAdd(g.at, g.from, k[3] || 0)), rfNorm(rfWayIntoMan(r, g.bar)), rfNorm(rfWayIntoMan(r, g.from).map((v) => -v))]; }
    if (k[1] === 10) { const r = c.r, w = r.duty.ways[k[3].i ?? k[3]], q = rfWayAt(w, r.P.t), m = rfMarks(w.thing)[k[2]]; const at = rfIntoMan(r, rfAdd(q.at, q.y, m.at[1] + (k[3].above || 0))); return [k[3].off ? rfAdd(at, k[3].off) : at, rfNorm(k[3].thumb || rfWayIntoMan(r, q.y)), rfNorm(k[4])]; }
    return spot(k, c);
  }; }
  // What his hands say they hold just now: [left, right], each null or { on: "duty" | "carried", grip, i }. The checks ask this and then look whether it is true
  function rfClaims(r) { return [[r.hand, rfHandTables, r.handAt], [r.handR, rfRightTables, r.handRAt]].map(([n, T, at]) => { if (!r.duty || !n) return null; const [P, Q] = rfRowAt(T[n], at); return (P[1] === 8 || P[1] === 10) && P[1] === Q[1] && P[2] === Q[2] && (P[3]?.i ?? P[3]) === (Q[3]?.i ?? Q[3]) && !(P[1] === 8 ? P[3] || Q[3] : P[3]?.above || Q[3]?.above || P[3]?.off || Q[3]?.off) ? { on: P[1] === 8 ? "duty" : "carried", grip: P[2], i: P[3]?.i ?? P[3] } : null; }); }
  // The grips a hand comes from or goes to, in his own cm: there it may be close to a thing, for it is opening or closing
  function rfGoals(r) { return [[r.hand, rfHandTables, r.handAt], [r.handR, rfRightTables, r.handRAt]].map(([n, T, at]) => !r.duty || !n ? [] : rfRowAt(T[n], at).slice(0, 2).filter((k) => k[1] === 8 || k[1] === 10).map((k) => rfSpot(k[1] === 8 ? [0, 8, k[2]] : [0, 10, k[2], k[3], k[4]], r.C)[0])); }
  { const play = rfPlayer; rfPlayer = function (d, plan) {
    const r = d.rf, q = plan.find((k) => k[1] === "duty"); r.duty = null; if (!q) return play(d, plan);
    const S = rfStandOf(q[2]); r.duty = { name: q[2], thing: q[2].split(".")[0], S, ways: (q[3] || []).map((w) => (w.down == null ? w : { ...w, to: 1e9 })), shots: q[4] || [] }; const P = play(d, plan.map((k) => k[1] === "duty" ? [k[0], "sink"] : k)); r.P = P; return P;
  }; }
  // What he carries is where its way says, not where a fist happens to be
  { const place = rfPlaceItems; rfPlaceItems = function (d, C) {
    place(d, C); const r = d.rf; if (!r.duty?.ways.length) return; const t = r.P.t, w = r.duty.ways.find((v) => t >= v.from - 1e-4 && t < v.to - 1e-4), B = d.B; r.carries = w || null; const D = r.duty; if (!w && t < D.ways[0].from && r.held) return void (D.arms = r.heldNow && r.heldNow[1]); // (till then it lies in his arms)
    if (!w) return void (B.set(rfHidden, 18 * 12), B[18 * 12 + 7] = -500); const q = rfWayAt(w, t), y = rfNorm(rfWayIntoMan(r, q.y)); let at = rfIntoMan(r, q.at); if (D.arms) D.slip ??= rfAdd(D.arms, at, -1), at = rfAdd(at, D.slip, 1 - knSmooth(0, 0.3, t - D.ways[0].from)); // (from where his arms had it)
    knPut(B, 18, rfBasis(y, Math.abs(y[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]), at, rfHigh);
  }; }
  // For the tools: stands and neighbours of every thing, as plain data; and which things may be used at all
  var rfPosts = () => { for (const n in rfObjects) rfMarks(n); return JSON.stringify({ owed: rfOwed, things: Object.fromEntries(Object.entries(rfObjects).map(([n, c]) => [n, { touch: c.touch, stands: c.stands === "none" ? {} : c.stands, beside: c.beside || {} }])) }); };
  // Hands shaped for their work: rsPostOf says at which stand a man is (his number => "rfMortar.layer")
  var rsPostOf = () => null, rsPostHands = (seed) => { const d = rsPostOf(seed); return d ? rfStandOf(d).hands || null : null; };
