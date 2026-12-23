  function mb() {
    let i = new Bs({ lcClassic:true, players: 8, alliances: 2, map: "bloom", mode: "normal", realms: ["vale", "fjord", "france", "jade", "japan", "dune", "rome", "spain"] }), e = i.me, t = (w, y, g, T = g) => {
      for (let v of i.nodes) v.amount && Math.abs(v.x - w) < g / 2 + 0.48 && Math.abs(v.z - y) < T / 2 + 0.48 && (i.nav.mark(v, true), i.objects.delete(v.id), v.amount = 0);
    };
    function n(w, y, g, T) {
      let v = Me[y].size, { x: S, z: I, sign: P } = w.home, k = tn(S + P * g, v), L = tn(I + P * T, v);
      return t(k, L, v), i.structure(w, y, k, L, P < 0 ? 2 : 0, true);
    }
    function s(w, y, g, T) {
      let v = i.nav.open({ x: g, z: T }, w.id, 12, (S) => i.nav.fits(S.x, S.z, w.id, Nt(y)) && !i.units.some((I) => !I.post && $(I, S) < (ht[y] + ht[I.kind] + 0.16) ** 2));
      return i.spawn(w, y, v.x, v.z);
    }
    function r(w, y, g, T, v, S, I = true, P) {
      let k = v.flatMap(([F, D]) => Array.from({ length: D }, () => s(w, F, g, T))), L = Nr(i.nav, k, { x: g, z: T }, "move", y, S, i.units, P);
      for (let F of L.slots) {
        let D = i.get(F.id);
        i.command(D, "hold", null, I), D.x = D.px = F.x, D.z = D.pz = F.z, D.angle = D.front = S + (F.face || 0), D.shape = y, D.steady = 10;
      }
      return k;
    }
    for (let w of i.teams) {
      w.age = 3, w.tech = ["baskets", "axes", "drill", "plow", "quarry", "leather", "steel", "fletch", "masonry", "mail", "carts"].filter((y) => es(w.faction, y)), w.orders = { economy: true, research: true, army: true }, w.policy.army = w.id ? "campaign" : "guard", w.res = Se(990, 1280, 710, 430), w.nextWave = 85 + w.id * 6, w.nextRaid = 50 + w.id * 4;
      for (let y of i.folk[w.id]) i.idle(y);
      for (let y of i.towns[w.id]) {
        for (; y.queue.length; ) i.cancelTrain(y, 0);
        y.max = i.stats(y).hp, y.hp = y.max;
      }
      n(w, "range", 6, 8), n(w, "stable", 0, 10), n(w, "workshop", -7, 10), n(w, "barracks", 6, 14), n(w, "smith", 12.5, 7.5), n(w, "market", -11, 5);
      for (let [y, g] of [[-11.5, -5.5], [-11.5, -10.5], [-6.5, -11.5], [-1.5, -11.5], [4.5, -11.5], [10.5, -11.5], [12.5, 12.5], [0.5, 15.5]]) n(w, "house", y, g);
      for (let y = 0; y < 11; y++) s(w, "villager", w.home.x + (y % 6 - 3) * 1.08, w.home.z + w.home.sign * (5.5 + Math.floor(y / 6)));
      for (let y of zf(w)) s(w, y, w.home.x + 5, w.home.z - 6 * w.home.sign);
    }
    let o = i.teams[1], a = i.teams[5], f = {}, c = i.sites.find((w) => w.name === "Kingsford");
    t(59, 152, 11, 21), t(68, 139, 26, 14), t(49, 155, 8, 15), t(66, 161, 8, 6), i.prune();
    let d = r(e, "line", 59.5, 155, [["pikeman", 6], ["halberdier", 4], ["guard", 4], ["billman", 2]], Math.PI, true, 2), u = r(e, "line", 58, 159.2, [["crossbow", 5], ["yeoman", 5], ["pavise", 2]], Math.PI, true, 2), l = r(e, "wedge", 50.8, 155.6, [["knight", 3], ["sunlance", 4]], 2.94), h = r(e, "line", 57.7, 162.4, [["ballista", 1], ["mangonel", 1]], Math.PI), p = r(e, "line", 67.35, 160.8, [["outrider", 2], ["scout", 2]], Math.PI), A = r(o, "wedge", 60.2, 143.2, [["knight", 6], ["lancer", 5]], 0, false), m = r(o, "block", 65.4, 137.3, [["huscarl", 6], ["guard", 4], ["berserker", 4], ["javelineer", 4], ["crossbow", 4]], 0.08, false), x = r(o, "line", 65.4, 133.7, [["ram", 1], ["mangonel", 1], ["ballista", 1]], 0, false), b = r(a, "wedge", 46.3, 138.8, [["camel", 4], ["windbow", 4], ["horsebow", 3]], 0.18, false);
    for (let [w, y] of [d, u, l, h, p, [...d, ...u, ...l, ...h]].entries()) f[1 + w] = y.map((g) => g.id);
    i.refresh(), i.sight();
    for (let w of i.teams) ia(i, w);
    for (let w = 0; w < 20; w++) i.step();
    return i.formation(A, { x: 59, z: 159.3 }, "march", false, { shape: "wedge", mission: e.hall }), i.formation(m, { x: 64, z: 157.5 }, "march", false, { shape: "block", mission: e.hall }), i.formation(x, { x: 65.5, z: 157.5 }, "march", false, { shape: "line", mission: e.hall }), i.formation(b, { x: 53.5, z: 158.5 }, "march", false, { shape: "wedge", mission: e.hall }), i.refresh(), i.sight(), i.events = [], i.logs = [], i.log("Groups 1 to 5 command spears, bows, cavalry, siege and scouts. Group 6 selects your field army.", "Flag", c.x, c.z), i.log("Kingsford \xB7 Hold the pikes against the charge. Keep your scouts near the castle to claim its gold.", "Swords", 59.5, 155), { game: i, view: { x: 61.3, z: 154, span: 21.7, angle: 0.19, pitch: 0.86 }, groups: f, speed: 1 };
  }
  function Ab() {
    let i = new Bs({ lcClassic:true, players: 8, alliances: 2, map: "woods", mode: "normal", realms: ["vale", "fjord", "france", "jade", "japan", "dune", "rome", "spain"] }), e = i.me, t = i.teams[1], n = i.sites.find((P) => P.name === "Goldmere"), s = (P, k) => ({ x: n.x + P, z: n.z + k }), r = (P, k, L = k) => {
      for (let F of i.nodes) F.amount && Math.abs(F.x - P.x) < k / 2 + 0.45 && Math.abs(F.z - P.z) < L / 2 + 0.45 && (F.amount = 0, i.nav.mark(F, true), i.objects.delete(F.id));
    }, o = (P, k, L, F = 0) => {
      let D = Me[k].size, U = tn(L.x, D), H = tn(L.z, D);
      r({ x: U, z: H }, D);
      for (let q = 0; q < D; q++) for (let Y = 0; Y < D; Y++) {
        let X = Le(U - D / 2 + q, H - D / 2 + Y);
        if (k === "house" && i.grid[X]) return;
        if (i.grid[X] || i.nav.occ[X]) throw new Error(k + " at " + U + "," + H + " occupied");
      }
      return i.structure(P, k, U, H, F, true);
    }, a = (P, k, L) => {
      let F = i.nav.open(L, P.id, 12, (D) => i.nav.fits(D.x, D.z, P.id, Nt(k)) && i.units.every((U) => U.post || $(U, D) > (ht[k] + ht[U.kind] + 0.12) ** 2));
      return i.spawn(P, k, F.x, F.z);
    }, f = (P, k, L, F, D = Math.PI, U = 2) => {
      let H = F.flatMap(([Y, X]) => Array.from({ length: X }, () => a(P, Y, L))), q = Nr(i.nav, H, L, "move", k, D, i.units, U);
      for (let Y of q.slots) {
        let X = i.get(Y.id);
        i.command(X, "hold", null, P.id === 0), X.x = X.px = Y.x, X.z = X.pz = Y.z, X.angle = X.front = D + (Y.face || 0), X.shape = k, X.steady = 10;
      }
      return H;
    };
    for (let P of i.teams) {
      P.age = 4, P.tech = ["baskets", "axes", "drill", "plow", "quarry", "leather", "steel", "fletch", "masonry", "mail", "carts", "barding", "siegecraft"].filter((L) => es(P.faction, L)), P.orders = { economy: true, research: true, army: true }, P.policy.army = P === e ? "guard" : "campaign", P.res = Se(970, 1200, 765, 540), P.nextWave = 62 + 9 * P.id, P.nextRaid = 42 + 5 * P.id;
      for (let L of i.folk[P.id]) i.idle(L);
      for (let L of i.towns[P.id]) {
        for (; L.queue.length; ) i.cancelTrain(L, 0);
        L.hp = L.max = i.stats(L).hp;
      }
      let k = (L, F) => ({ x: P.home.x + L * P.home.sign, z: P.home.z + F * P.home.sign });
      for (let [L, F, D] of [["range", 6, 8], ["stable", 0, 10], ["workshop", -7, 10], ["barracks", 6, 14], ["smith", 12.5, 7.5], ["market", -11, 5]]) o(P, L, k(F, D), P.home.sign < 0 ? 2 : 0);
      for (let [L, F] of [[-11.5, -5.5], [-11.5, -10.5], [-6.5, -11.5], [-1.5, -11.5], [4.5, -11.5], [10.5, -11.5], [12.5, 12.5], [0.5, 15.5], [4.5, 18.5], [-5.5, 15.5]]) o(P, "house", k(L, F));
      for (let L = 0; L < 13; L++) a(P, "villager", k(L % 6 - 3, 5.5 + (L / 6 | 0)));
      for (let L of zf(P)) a(P, L, k(5, -6));
    }
    r(s(-9, 1), 31, 23), r(s(-1, 10), 17, 9), i.prune();
    let c = o(e, "keep", s(-20, 5));
    c.upgrade = "ballista";
    let d = o(e, "tower", s(-8, 5));
    o(e, "lookout", s(-12.5, 9.5));
    for (let P = -17; P <= -10; P++) o(e, P === -13 || P === -12 ? "gate" : "wall", s(P, 5));
    let u = o(e, "tower", s(-25, 5));
    u.upgrade = "arrows", o(e, "wall", s(-23, 5));
    for (let P = -5; P <= 4; P++) o(t, "palisade", s(P, -6));
    let l = i.structure(t, n.kind, n.x, n.z, 0, true);
    l.site = n.id, l.upgrade = "catapult", Object.assign(n, { owner: t.id, fort: l.id, guarded: true });
    let h = (P, k) => {
      let L = a(i.teams[P.team], k, P);
      L.manual = true, Wf(i, P, L, [P.id]);
    };
    for (let P of ["archer", "crossbow", "yeoman", "archer", "ballista", "mangonel", "guard", "swordsman"]) h(c, P);
    for (let P of ["archer", "archer", "crossbow", "guard"]) h(l, P);
    h(d, "guard"), h(u, "archer");
    let p = f(t, "block", s(-14.7, -9), [["swordsman", 6], ["berserker", 4], ["crossbow", 4]], 0, 3), A = f(e, "wedge", s(-16.5, -1.95), [["knight", 6], ["sunlance", 4]], Math.PI - 0.26, 3), m = f(e, "line", s(0.5, 11.7), [["champion", 6], ["guard", 4], ["swordsman", 4]]), x = f(e, "line", s(-5.35, 10.4), [["trebuchet", 2]], Math.PI - 0.38, 1);
    jf(i, x, false);
    let b = f(e, "line", s(-10.5, 1.05), [["crossbow", 4], ["yeoman", 4]], Math.PI + 0.28), w = f(e, "line", s(-18.5, 9.4), [["archer", 5], ["guard", 3], ["onager", 1]]), y = i.sites.find((P) => P.name === "Timberwick"), g = i.structure(t, y.kind, y.x, y.z, 0, true);
    g.site = y.id, Object.assign(y, { owner: t.id, fort: g.id }), i.destroy(g, e.id), i.prune();
    let T = f(e, "line", Hs(y), [["scout", 3]], Math.PI, 1), v = f(t, "line", s(-8, -9.2), [["ram", 2], ["onager", 2]], 0, 1);
    i.refresh(), i.sight();
    for (let P of i.teams) ia(i, P);
    i.formation(p, s(-12, 7), "march", false, { shape: "block", mission: e.hall }), i.formation(v, s(-14, 6), "march", false, { shape: "line", mission: e.hall }), i.refresh(), i.sight();
    let S = {};
    for (let [P, k] of [m, x, A, b, w, T, [...A, ...b]].entries()) S[P + 1] = k.map((L) => L.id);
    i.events = [], i.logs = [], i.log("The scouts at Timberwick can rebuild the ruins now. Open the Towns tab in C.", "Hammer", y.x, y.z), i.log("Defend the gate with group 3 and send group 4 to the ramparts. Group 5 is your reserve.", "Shield", d.x, d.z), i.log("Goldmere \xB7 Send group 1 to storm the red Citadel, or deploy group 2 to bring it down.", "Flag", n.x, n.z);
    let I = { x: n.x - 10.8, z: n.z + 3, span: 26.2, angle: 0.026, pitch: 0.87 };
    return { game: i, view: I, groups: S, speed: 1 };
  }
  var L0 = 90, Sf = [{ at: 0, name: "Northern riders", hint: "Set the pikes in a line across the near end of the bridge. Face them toward the riders." }, { at: 28, name: "Siege column", hint: "Send the cavalry past the escort to reach the siege engines. Pull back before the western attack." }, { at: 57, name: "Two fronts", hint: "Riders are coming from the west. Cover the tower while the rest of the army guards the bridge." }], Om = { x: 52, z: 64.85, angle: 0.22, pitch: 0.84, span: 23.4 };
  function zm(i, e, t, n, s, r, o) {
    let a = o.flatMap(([c, d]) => Array.from({ length: d }, () => i.spawn(i.teams[e], c, t, n))), f = Nr(i.nav, a, { x: t, z: n }, "move", s, r);
    for (let c of f.slots) {
      let d = i.get(c.id);
      i.command(d, "hold"), d.x = d.px = c.x, d.z = d.pz = c.z, d.angle = d.front = r, d.steady = 8, d.shape = s;
    }
    return a;
  }
  function gb(i, e) {
    let t = i.get(i.trial.tower), n = (s, r, o, a, f = false) => {
      let c = zm(i, 1, s, r, o, Math.atan2(t.x - s, t.z - r), a);
      f ? i.attackGroup(c, t, o) : i.formation(c, t, "march", true, { shape: o });
    };
    if (e === 0) {
      let s = zm(i, 1, 53, 54.7, "wedge", 0, [["camel", 6], ["lancer", 4]]);
      i.trial.riders = s.map((r) => r.id);
    } else e === 1 ? (n(53, 55.4, "block", [["guard", 3], ["swordsman", 3], ["crossbow", 4]]), n(53, 51.3, "line", [["onager", 1], ["ram", 1]], true)) : (n(53, 55.3, "block", [["mauler", 3], ["guard", 3], ["archer", 4]]), n(53, 51.4, "line", [["ram", 2]], true), n(37.7, 73.3, "wedge", [["rider", 4], ["camel", 3]], true));
    i.refresh(), i.trial.wave = e, i.log(Sf[e].name, "Swords", t.x, t.z), e && i.event("horn", t);
  }
  function H6(i) {
    let e = i.trial, t = i.get(e.tower);
    if (!t || i.time >= L0) {
      i.winner = t ? 0 : 1, i.event(t ? "victory" : "defeat", t || i.me.home);
      return;
    }
    i.ticks === 40 && i.attackGroup(e.riders.map((s) => i.get(s)).filter(Boolean), t, "wedge");
    let n = e.wave + 1;
    Sf[n]?.at <= i.time && gb(i, n);
  }
  function xb() {
    let i = new Bs({lcClassic:true, sites: false, map: "river", faction: "vale", enemy: "dune", mode: "peace" });
    for (let s of i.teams) s.orders = { economy: false, army: false, research: false }, s.age = 3, s.res = { food: 0, wood: 0, gold: 0, stone: 0 }, s.study = null, s.backlog = [];
    for (let s of i.units) i.objects.delete(s.id);
    i.units = [];
    for (let s of i.buildings) i.nav.mark(s, true), i.objects.delete(s.id);
    i.buildings = [], i.byRes.food = i.byRes.food.filter((s) => s.type === "node"), i.refresh(), i.events = [], i.logs = [];
    let e = i.structure(i.me, "tower", 53.5, 72.5, 0, true);
    i.me.hall = e.id, i.me.tech = ["leather", "mail", "steel", "fletch"], i.trial = { tower: e.id, wave: 0, update: H6 };
    let t = {}, n = (s, r, o, a, f, c) => {
      let d = zm(i, 0, r, o, a, Math.PI, [[f, c]]);
      t[s] = d.map((u) => u.id);
    };
    return n(1, 48.5, 69.2, "block", "pikeman", 12), n(2, 53.5, 69.5, "line", "longbow", 8), n(3, 58, 68.1, "wedge", "knight", 7), gb(i, 0), i.sight(), { game: i, groups: t };
  }