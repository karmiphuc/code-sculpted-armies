  function Hl(i, e, t, n, s, r) {
    let o = new ci(t, Y4);
    return o.name = e, o.position.set(n, s, r), i.add(o), o;
  }
  const fieldCoarse=new WeakMap()
  function lowField(geo){
    let item=fieldCoarse.get(geo)
    if(typeof item==="function"){item=item();fieldCoarse.set(geo,item)}
    return item||geo
  }
  function d3(i, e) {
    let t = i3.get(i);
    if (!t) {
      let n = new vr();
      n.noInk = /^(head|torso|arm|leg|thigh|pony|hoof|haunch)\//.test(i);
      const troop=n.noInk,bake=g=>{
        g.noInk=troop
        e(g)
        return g.geometry()
      }
      t=bake(n)
      if(n.noInk)fieldCoarse.set(t,()=>{let g=new vr();g.small=true;return bake(g)})
      i3.set(i,t);
    }
    return t;
  }
  function cn(i, e, t, n, s, r, o) {
    return Hl(i, e, d3(r, o), t, n, s);
  }
  var Q4 = /* @__PURE__ */ new Set(["scout", "rider", "lancer", "knight", "cataphract", "sergeant", "gendarme", "conquistador", "horsebow", "dragoon", "sunlance", "camel", "windbow", "hussar", "outrider", "elephant", "towerElephant", "paladin", "marshal"]), J4 = /* @__PURE__ */ new Set(["ram", "ballista", "mangonel", "trebuchet", "bombard", "onager", "scorpion", "siegeTower", "organCart"]), K4 = /* @__PURE__ */ new Set(["longbow", "bow", "recurve", "yumi"]), _4 = /* @__PURE__ */ new Set(["crossbow", "arbalest", "repeater", "dragoon", "handgun"]), wm = /* @__PURE__ */ new Set(["spear", "pike", "halberd", "glaive", "lance", "sunlance", "javelin", "bill", "dart", "goad"]), h3 = /* @__PURE__ */ new Set(["sword", "greatsword", "saber", "zweihander", "shortsword", "knife", "sacred", "odachi"]), it = 16773585, Zi = 14864303, Af = 2180920, xf = 7744806, er = 3352627, wi = 12006178, Sr = 14844455, Tr = 7356460, Ri = 2105658, wr = 7022169, ls = 13776672, Oo = 2126440, $4 = /* @__PURE__ */ new Set(["paladin", "champion", "marshal", "legionary", "cataphract", "sunlance", "vanguard", "samurai", "gendarme"]), eT = /* @__PURE__ */ new Set(["archer", "slinger", "militia", "scout", "pathfinder", "falconer", "outrider", "yeoman", "yumi", "windbow"]), tT = /* @__PURE__ */ new Set(["axeman", "mauler", "berserker", "raider", "vanguard", "ironmonk", "zweihander", "samurai"]), iT = /* @__PURE__ */ new Set(["guard", "mauler", "champion", "legionary", "huscarl", "berserker", "vanguard", "ironmonk", "samurai"]), u3 = { scorpion: 1.49, organCart: 1.48, bombard: 1.49, mangonel: 1.48, onager: 1.44, ballista: 1.41, ram: 1.42, trebuchet: 1.36, siegeTower: 1.35 }, nT = { militia: ["axe", "mace", "shortsword"], swordsman: ["shortsword", "saber", "sword"], guard: ["mace", "sword", "shortsword"], axeman: ["axe", "greataxe", "axe"], raider: ["axe", "greataxe", "saber"], archer: ["bow", "recurve", "bow"], scout: ["shortsword", "saber", "sword"], rider: ["saber", "sword", "mace"], knight: ["mace", "greatsword", "sword"], horsebow: ["recurve", "bow", "longbow"], huscarl: ["axe", "greataxe", "greataxe"], berserker: ["axe", "greataxe", "axe"], pathfinder: ["shortsword", "knife", "axe"], manatarms: ["mace", "sword", "axe"], outrider: ["recurve", "bow", "recurve"], paladin: ["sacred", "greatsword", "sacred"], sergeant: ["sword", "mace", "axe"], rodelero: ["shortsword", "sword", "saber"] };
  function sT(i, e, t, n, s, vk = 0) {
    let [r, o, a, f] = td[i] ?? [], c = e === "japan" && i === "samurai" ? "glaive" : nT[i]?.[s - 1] || r, d = e === "fjord", u = e === "jade", l = e === "dune", h = e === "japan", p = e === "france", A = e === "spain", m = e === "rome", x = s0(t).clone().multiplyScalar(0.32).getHex(), b = s0(t).clone().lerp(s0(16777215), 0.24).getHex(), w = d ? bt : u ? 16758586 : h ? 14460505 : Te, y = u ? 6891828 : l ? 11233338 : d ? 5593707 : h ? Ri : m ? xi : Ke, g = l ? 12151875 : u || h ? 15047786 : d ? 16101511 : 15309412, T = d ? [12014370, 7946016, 14724193, 6824985][s] : l || u || h || m || A ? [3285033, 2430752, 5253914, 6705995][s] : [6565920, 4268060, 12087604, 9134665][s];
    return { kind: i, age: n, rank: vk, noble: $4.has(i) || vk >= 3, light: eT.has(i), shock: tT.has(i), priest: i === "monk" || i === "abbot", veil: l ? it : d ? Zi : u ? wi : bt, lining: l ? Sr : d ? Tr : u ? er : 15259575, variant: s, banner: t + "/" + e, elephant: i === "elephant" || i === "towerElephant", faction: e, prop: c, tier: Math.min(3, o + (vk >= 1 ? 1 : 0) + (vk >= 2 && Q4.has(i) ? 1 : 0)), shield: i === "spearman" && s % 2 === 1 ? "" : a === "kite" && s === 1 ? "round" : a === "round" && s === 2 ? "heater" : a === "buckler" && s === 3 ? "round" : a, hat: s === 1 && f === "cap" ? "hood" : s === 1 && f === "hood" ? "kettle" : s === 2 && f === "hood" ? "feather" : s === 3 && !f && o === 1 && i !== "lancer" ? "kettle" : f, fjord: d, jade: u, dune: l, japan: h, france: p, spain: A, rome: m, team: t, shade: x, braid: b, trim: w, mail: y, skin: g, hair: T, horse: Q4.has(i), bow: K4.has(c), gun: _4.has(c) };
  }
  var p3 = [[0, 13], [2.6, 6], [8, 9], [6, 3], [13, 0], [6, -2.7], [8, -9], [2.5, -6], [0, -13], [-2.5, -6], [-8, -9], [-6, -2.7], [-13, 0], [-6, 3], [-8, 9], [-2.6, 6]], rT = [[0, 13], [8, 5], [4, 1], [11, -6], [8, -9], [0, -1], [-8, -9], [-11, -6], [-4, 1], [-8, 5]], m3 = [[5, 12], [-1, 11], [-7, 8], [-11, 3], [-11, -4], [-7, -10], [0, -13], [6, -11], [11, -5], [6, -7], [-1, -7], [-5, -3], [-5, 3], [-2, 8]], A3 = [[0, -10], [-9, -6], [-13, 4], [-5, 0], [-7, 10], [-2, 6], [0, 14], [3, 6], [8, 10], [6, 0], [13, 4], [9, -6]], Sm = [[0, 15], [5, 7], [2, -2], [6, 5], [11, 6], [14, 2], [10, -4], [9, 1], [5, -1], [4, -5], [9, -8], [5, -9], [2, -7], [0, -13], [-2, -7], [-5, -9], [-9, -8], [-4, -5], [-5, -1], [-9, 1], [-10, -4], [-14, 2], [-11, 6], [-6, 5], [-2, -2], [-5, 7]], g3 = [[-12, -11], [-10, 1], [-12, 3], [-12, 9], [-9, 9], [-9, 6], [-6, 6], [-6, 9], [-4, 9], [-4, 13], [-1, 13], [-1, 10], [1, 10], [1, 13], [4, 13], [4, 9], [6, 9], [6, 6], [9, 6], [9, 9], [12, 9], [12, 3], [10, 1], [12, -11], [4, -11], [3, -4], [0, -2], [-3, -4], [-4, -11]], x3 = [[0, 4], [2, 10], [6, 10], [8, 7], [5, 7], [5, 3], [14, 9], [12, 0], [8, -1], [13, -3], [12, -6], [4, -3], [9, -10], [4, -9], [0, -13], [-4, -9], [-9, -10], [-4, -3], [-12, -6], [-13, -3], [-8, -1], [-12, 0], [-14, 9], [-5, 3], [-5, 7], [-8, 7], [-6, 10], [-2, 10]], n3 = Array.from({ length: 10 }, (i, e) => [5.7 * Math.sin(e * eo / 10), 5.7 * Math.cos(e * eo / 10)]), Tm = [[0, 0], [3, 11], [18, 28], [15, 17], [20, 19], [15, 10], [20, 11], [10, 1]];
  function Cm(i, e, t, n) {
    for (let s of xe) i.at(s * 10, t, -1, 0, s > 0 ? 0.47 : ut - 0.47, 0, () => {
      i.scale(n, n, n, () => {
        i.panel(e.trim, Tm, 1, 3), i.panel(it, [[3, 3], [4, 10], [16, 24], [11, 11]], 1.3), i.panel(Ii, [[5, 2], [12, 11], [16, 15], [11, 4]], 1.3);
      });
    });
  }
  function $r(i, e, t, n, s, r = 32, o = e.team, a = 13) {
    i.at(t, n, s, 0, ut / 2, 0, () => {
      i.panel(o, [[0, -2], [-4, 4], [0, a - 3], [r * 0.32, a + 1], [r * 0.73, a - 2], [r, a - 10], [r * 0.76, a - 8], [r * 0.9, a - 16], [r * 0.5, a - 11], [r * 0.52, a - 15], [r * 0.27, a - 8], [3, 1]], 3, 6), i.rod(it, [0, 1, 1], [r * 0.35, a - 2, 1], 1.7, 1);
    }), i.rod(e.trim, [t, n - 4, s], [t, n + 2, s], 4);
  }
  function c0(i, e, t, n) {
    for (let s of xe) i.rod(xi, [s * 9, t, -1], [s * 16, t + 1, -2], 5), i.rod(Zi, [s * 14, t, -2], [s * (14 + n * 0.67), t + 4, -3], 4.6, 3.4), i.rod(bt, [s * (14 + n * 0.67), t + 4, -3], [s * (15 + n), t + n * 0.97, -2], 3.5, 0.1);
  }
  function b3(i, e, t, n, s) {
    i.shape(s, 0, 0, 0, [[9, t], [11, t, t, e.shade], [13, t - 4, t - 4, e.trim], [n - 2, 5, 5, s], [n, 3, 3, e.team]], 12);
    for (let r of xe) i.rod(ft, [r * 8, 10, 4], [r * 7, -1, 6], 0.87);
  }
  function oT(i, e) {
    let { kind: t, team: n, shade: s } = e, r = e.tier >= 2 && !e.priest, o = e.shock ? e.braid : it, a = r ? 28 : 22;
    if (i.shape(o, 0, 0, -6, [[-9, 14, 7, o, -6], [4, 14, 8], [16, 12, 7]]), i.shape(r ? xi : n, 0, 0, 0, [[10, 14], [16, 15], [a, 9, 9, r ? Te : it], [a + (r ? 8 : 3), 0, 0, r ? Ii : it]]), i.at(0, 0, 0, 0, 0, 0.24, () => {
      i.shape(o, 0, 0, 0, [[10, 15], [13, 17, 17, o], [17, 16, 16, o], [19, 14, 14, n]], 10);
    }), i.at(0, 0, 1, -0.09, 0, -0.23, () => i.shape(bt, 0, 0, 0, [[10, 16], [13, 18], [16, 17, 17, n]], 10)), i.gem(Te, 0, 15, 17, 4, 6, 2.5), i.gem(s, 0, 15, 19, 2.5, 3, 1), t !== "villager" && !e.priest && (i.shape(r ? Te : s, 0, 0, 3, [[-4, 10, 10], [2, 12, 11, r ? xi : s], [5, 12, 11, r ? Te : n]]), i.rod(it, [-10, 12, -5], [-13, 4, -24], 5, 3), i.rod(it, [-13, 4, -24], [-7, -4, -37], 3, 0)), e.noble || t === "lancer" || t === "windbow") for (let f of xe) i.rod(f === 1 ? n : Ii, [0, 19, 11], [f * 12, a + 14, -8], 5, 0);
  }
  function y3(i, e) {
    let { kind: t, team: n, tier: s } = e;
    if (e.light || t === "villager" || e.shock || e.priest) {
      i.shape(oi, 0, 0, -3, [[5, 13, 12], [12, 16, 14], [18, 15, 14, e.shade], [24, 8, 10, e.team]]), i.shape(12289619, 0, 0, 0, [[9, 15], [15, 17], [18, 13, 13, Zi]]);
      for (let o of xe) i.gem(oi, o * 10, 20, -1, 6, 8, 5);
      if (e.shock || t === "pathfinder") {
        i.gem(9001016, 0, 14, 12, 11, 7, 10), i.gem(Kn, 0, 14, 20, 5, 3, 4);
        for (let o of xe) i.gem(Te, o * 7, 17, 14, 2.6, 1.4, 2);
      }
    } else {
      i.shape(Ke, 0, 0, 0, [[10, 14], [14, 15, 15, xi], [17, 14, 14, n], [23, 10, 10, tt], [30, 0, 0, Ke]]), i.box(tt, 0, 9, 12.5, 3, 12, 2);
      for (let o of xe) i.rod(Ke, [o * 10, 12, 8], [o * 11, 0, 8], 4, 2.2);
    }
    (s >= 2 || e.shock || t === "huscarl" || t === "rider") && c0(i, e, 15, e.noble || t === "berserker" ? 18 : 13), e.priest && i.gem(bt, 0, 18, 12, 5, 10, 4);
  }
  function v3(i, e) {
    let { kind: t, team: n, tier: s } = e;
    if ((t === "villager" || e.light || t === "longbow" || t === "billman" || t === "pavise") && t !== "slinger") b3(i, e, t === "longbow" ? 27 : 24, t === "villager" ? 26 : 22, t === "villager" ? 14264144 : n);
    else if (e.priest || t === "ironmonk" || t === "slinger") i.shape(e.skin, 0, 0, 0, [[9, 12], [15, 11], [20, 6]]), t === "slinger" && (i.gem(Kn, 0, 24, -5, 6, 8, 6), i.rod(Te, [0, 19, -4], [0, 22, -4], 6)), i.shape(n, 0, 0, 0, [[10, 12.5], [14, 12.5, 12.5, t === "ironmonk" ? [Sr, wi, it, n][e.variant] : n]]), i.gem(Te, 0, 12, 12, 3.2, 3.2, 1.5);
    else {
      let o = t === "repeater" || e.variant === 1 ? 23 : 19;
      i.shape(wi, 0, 0, -6, [[-5, 16, 10, n, -4], [-3, 16, 10, Te, -4], [12, 14, 11, wi]]), i.shape(er, 0, 0, 0, [[10, o], [12, o, o, Te], [15, 15, 15, wi], [18, 14, 14, n], [25, 11, 11, t === "repeater" ? Oo : er], [30, 5, 5, xi], [34, 3.5, 3.5, Te]]);
      for (let c of xe) i.rod(n, [c * 11, 11, 4], [c * 12, -3, 6], 4, 3, 4), i.rod(Te, [c * 9, 15, 10], [c * 4, 29, 3], 1.45, 1, 4);
      i.gem(Te, 0, 18, 14, 4.5, 6, 2), i.gem(Oo, 0, 18, 16, 2.7, 3.6, 1);
      let a = s >= 2 ? -31 : -22, f = e.variant === 2 ? it : ls;
      if (i.rod(f, [0, 33, 0], [0, 38, -7], 4, 6), i.rod(f, [0, 38, -7], [0, 32, a + 3], 6, 5), i.rod(e.variant === 2 ? Te : wi, [0, 32, a + 3], [0, 14, a], 5, 1), e.noble) for (let c of xe) i.rod(er, [c * 6, 21, 7], [c * 19, 46, -15], 2.4), i.rod(Oo, [c * 19, 46, -15], [c * 25, 39, -43], 4, 0.3);
    }
  }
  function aT(i, e) {
    let { team: t, tier: n, kind: s } = e;
    if (s === "villager" || e.priest || e.light && e.variant === 1) {
      i.shape(e.hair, 0, 0, 0, [[10, 13], [18, 11], [22, 6, 7, e.hair, -3]]), i.rod(e.hair, [0, 20, -5], [0, 26, -1], 4, 5), i.rod(t, [0, 21, -4], [0, 23, -3], 5), i.shape(it, 0, 0, 0, [[10, 14], [14, 14, 14, t]]);
      for (let a of xe) i.rod(t, [7, 11, -8], [10 + a * 7, a * 6 + 4, -29], 3, 1, 4);
      return;
    }
    if (n < 2 && !e.shock) {
      b3(i, e, s === "yumi" ? 26 : 23, e.variant === 2 ? 28 : 23, Ri), i.at(0, 16, 16.5, -1.17, 0, 0, () => Et(i, e, 1.3, 5));
      return;
    }
    let r = s === "samurai", o = r ? [Ri, tt, Ri, xf][e.variant] : Ri;
    i.shape(o, 0, 0, 0, [[10, 17], [13, 18, 17, t], [20, 14], [25, 8], [27, 4, 4, Te]]), i.box(Ri, 0, 11, 14, 25, 3, 9);
    for (let a of xe) i.at(a * 14, 6, -3, 0, a * 0.23, a * 0.42, () => {
      for (let f = 0; f < 3; f++) i.box(Ri, 0, 2 - 5 * f, 0, 6, 5, 23), i.box(t, 0, 0.5 - 5 * f, 0, 7, 2, 24);
      i.box(Te, a * 3, 6, 8, 4, 10, 9);
    }), i.at(0, 13, 17, 0, a < 0 ? ut : 0, 0, () => {
      let f = r ? [1, 0.68, 1.1, 0.84][e.variant] : 0.69;
      i.scale(r && e.variant === 3 ? 1.15 : f, f, 1, () => i.panel(Te, [[0, 0], [8, 10], [22, 24], [30, 34], [26, 19], [14, 5], [5, 0]], 2, 4));
    });
    if (i.gem(r ? Ii : Te, 0, 17, 18, 6, r ? 12 : 7, 3), r) {
      e.variant === 1 && i.rod(Ii, [0, 26, 19], [0, 26, 22], 10, 10, 12), e.variant === 2 && i.rod(it, [0, 26, -2], [0, 38, -26], 7, 1), e.variant === 3 && i.gem(Te, 0, 30, 17, 4, 14, 2), i.shape(Kn, 0, 0, 4, [[-4, 7, 9], [0, 12, 11], [5, 12, 10, er]]);
      for (let a of xe) i.gem(it, a * 5, 1, 14, 1.8, 3.1, 1, 4);
    }
  }
  function lT(i, e) {
    let { kind: t, team: n, shade: s, tier: r } = e;
    if (e.priest) return f0(i, e);
    if (e.light || t === "villager" || t === "herald") {
      i.shape(s, 0, 0, -4, [[-5, 15, 12], [13, 15, 11], [17, 12, 11]]), i.at(0, 14, 0, 0, 0, 0.16, () => {
        i.shape(n, 0, 0, 0, [[-4, 15], [0, 19, 17, s], [5, 18, 16], [7, 14, 14, it], [13, 13, 12, n, -5, -5], [16, 5, 7, n, -9, -9]]), i.rod(n, [-10, 12, -7], [-16, 5, -14], 7, 5), i.rod(n, [-16, 5, -14], [-19, -17, -20], 5, 2), i.gem(Te, 7, 1, 15, 3.4);
      });
      return;
    }
    let a = r >= 2, f = t === "gendarme";
    if (i.shape(Ke, 0, 0, -5, [[-6, 14, 11], [8, 14, 11], [14, 13, 11]]), i.shape(tt, 0, 0, -1, [[10, 15], [14, 15, 15, hi], [22, 12, 12, tt, -2], [30, 3, 5, hi, -7]]), a) {
      i.shape(tt, 0, 0, 4, [[-3, 9, 10], [0, 13, 11, Te], [5, 14, 17], [7, 14, 16, hi], [10, 13, 13, Kn], [12, 15, 16, tt], [15, 12, 13, hi]]);
      for (let c of xe) i.gem(Te, c * 14, 10, 4, 2.5);
    } else {
      i.shape(Ke, 0, 0, 0, [[9, 19], [11, 20, 20, hi], [15, 15, 15, tt]]);
      for (let c of xe) i.rod(Ke, [c * 11, 10, 7], [c * 10, -4, 7], 4, 3);
    }
    if (i.at(0, 16, -1, -0.14, 0, -0.12, () => i.shape(n, 0, 0, 0, [[0, 15], [3, 16, 16, it], [6, 14, 14, n]])), i.gem(Te, 0, 18, 14, 3.7, 4.6, 2), f || r >= 3) for (let c of xe) i.at(0, 24, -5, 0, -c * 0.58, c * 0.61, () => $r(i, e, 0, 0, 0, 32, e.variant === 2 ? Ii : it, 20));
    (a || e.horse || t === "swordsman") && $r(i, e, 0, 28, -6, f ? 43 : 26, n, f ? 29 : 13);
  }
  function cT(i, e) {
    let { kind: t, team: n, tier: s } = e;
    if (e.priest) return f0(i, e);
    if (t === "villager" || !s && !e.horse) {
      i.at(0, 1, 0, 0, 0, -0.17, () => {
        i.shape(oi, 0, 0, 0, [[10, 20], [12, 21, 21, Te], [14, 14, 14, Kn], [19, 13, 13, n], [24, 11, 11, oi]]), i.rod(ls, [-11, 14, 7], [-22, 26, -10], 4, 0);
      });
      return;
    }
    i.shape(tt, 0, 0, 0, [[9, 15], [13, 16, 17, n], [20, 13, 15], [26, 7, 9, hi]]), i.at(0, 0, 0, 0, ut / 2, 0, () => {
      i.panel(tt, [[-16, 14], [-10, 28], [1, 35], [12, 31], [17, 14]], 2.5, 5), i.panel(hi, [[-11, 23], [-10, 28], [1, 35], [12, 31], [14, 24], [4, 30]], 2.7, 5.4);
    }), i.shape(Ke, 0, 0, 0, [[8, 18, 16], [10, 19, 17, Te], [13, 14, 16, tt]]);
    for (let r of xe) i.at(0, 13, r * 16, -r * 0.53, 0, 0, () => i.shape(tt, 0, 0, 0, [[-1, 15, 10], [1, 15, 10, hi]])), i.rod(Ke, [r * 11, 9, 6], [r * 9, -1, 6], 3.5, 2);
    (t === "conquistador" || t === "rodelero" || s === 3) && ($r(i, e, -8, 19, -8, t === "conquistador" ? 40 : 29, [ls, it, Sr, ls][e.variant], 21), i.rod(Ii, [-9, 18, -7], [-20, 35, -25], 4, 0.3));
  }
  function fT(i, e) {
    let { kind: t, team: n, tier: s } = e;
    if (e.priest) return f0(i, e);
    if (!s && !e.horse) {
      i.shape(wr, 0, 0, 0, [[10, 14], [13, 15, 15, Te], [20, 13, 14, n], [26, 10, 10, n, 3], [27, 7, 7, wr, 7]]), i.gem(Te, 0, 16, 14, 3, 4, 2);
      return;
    }
    let r = s >= 2;
    i.shape(Ke, 0, 0, -4, [[-6, 15, 11], [-3, 15, 11, Te], [13, 15, 12]]), i.shape(xi, 0, 0, 0, [[10, 15], [13, 16, 16, Te], [16, 15, 15, n], [22, 12, 12, r ? Te : tt], [27, 5, 6, r ? xi : Ke]]), i.box(Te, 0, 8, 12, 3, 11, 3);
    for (let o of xe) i.rod(r ? Te : tt, [o * 11, 11, 7], [o * 9, -4, 9], 4.5, 3, 5), i.rod(Ii, [o * 13, 16, 4], [o * 3, 26, 1], 1.6, 1.1, 4);
    t !== "legionary" && t !== "cataphract" && $r(i, e, 0, 27, 0, r ? 32 : 20, r ? wr : n, r ? 17 : 10);
  }
// Vale field kit. All dimensions are in existing rig space.
function fieldKit(c){
 return c.faction==="vale" && (c.kind==="knight" || c.kind==="pikeman" || c.kind==="longbow" || c.kind==="archer")
}
function fieldHelm(g,c){
 const {team:blue,shade:dark,trim:brass,braid:light}=c
 if(c.kind==="knight"){
  g.shape(Ke,0,0,0,[[-4,9,10],[-2,12,13,brass],[3,14,14,forgeIron],[11,14,14,forgeBlue],[14,15,15,tt],[15.6,15.1,15.1,blue],[16.3,15,15,brass],[21,13.8,14,tt,-1],[25,10,11,tt,-2],[27,5,6,tt,-2],[28,2,3,brass,-2]],16)
  const visor=(x,y,r)=>{
   const a=(x-.5)*2.86
   return [15.15*Math.sin(a),y+Math.abs(a)*1.1,Math.cos(a)*r+1]}
  armourStrip(g,[[-2,13],[.4,17,forgeIron],[1,18,forgeGold],[5.8,20,forgeBlue],[6.65,20.5,forgeEdge],[7.35,16,forgeIron],[10.8,16,Kn],[11.25,19.8,forgeGold],[12,20,forgeGold],[14,16,tt],[15,13,forgeEdge]],g.small?8:16,visor)
  for(const d of xe){
   g.gem(brass,d*14.8,11,3.5,2.2,2.2,2.2,7)
   for(let j=1;j<5;j+=g.small?2:1){
    const a=j*.067
    armourStrip(g,[[1.72,18.68],[5.49,20.37,armourShadow]],1,(x,y,r)=>visor(.5+d*(a+(x-.5)*.034),y,r))
   }
  }
  g.rod(brass,[0,.2,17.6],[0,7,21],1,1.28,5)
  g.rod(brass,[0,7,21],[0,10.9,20],1.24,1.62,5)
  g.rod(brass,[0,10.9,20],[0,22,13],1.62,1,5)
  g.rod(brass,[0,22,13],[0,28,-2],1,1,5)
  if(!g.small)g.shape(forgeGold,0,26,-2,[[-1,5.8,6.1],[1.1,6.2,6],[2.1,5.4,5.6,forgeIron],[4.1,4.4,4.9,brass]],8)
  for(let j=g.small?1:0;j<(g.small?2:3);j++)g.at(0,26,-2,0,(j-1)*.26,(j-1)*.22,()=>{
   const dye=[dark,blue,light][j],h=j===1?1:.78
   g.shape(dye,0,0,0,[[0,2],[7*h,4,5,dye,-2],[13*h,4,8,dye,-9],[16*h,2,7,dye,-15],[17*h,0,0,dye,-17]],8)
   g.rod(dye,[0,14*h,-17],[0,10*h,-24],4.2,3.3)
   g.rod(dye,[0,10*h,-24],[0,1,-30],3.3,.2)
  })
  return
 }
 if(valeBow(c)&&c.hat==="hood"){
  g.shape(dark,0,0,-5,[[-4,15,9],[-2,15.4,10,blue],[8,14,10],[16,15,15,blue,1],[21,12,13,blue,-1],[25,8,10,blue,-5],[29,4,7,blue,-11],[30,1,2,dark,-17]],16)
  g.shape(blue,0,0,0,[[10,14,15],[11.5,15,16,brass],[15,15,16,blue],[20,12,11,blue,-1]],12)
  for(const d of xe){
   g.shape(blue,d*11.7,0,6,[[-4,3.7,5],[-2,4.2,6],[4,3.3,5], [9,3.2,6],[14,4.1,5]],10)
   if(!g.small)g.rod(dark,[d*9,-2,10],[d*8.3,11,10.6],.73,.62,5)
  }
  return
 }
 // Rolled sallet brim with an undercut and a raised comb.
 g.shape(Ke,0,0,-2,[[0,13,10],[9,14,11],[11,14,11]],12)
 g.shape(Ke,0,0,0,[[9,13,14],[10,21,21,Ke],[11.4,21.6,21.6,hi],[12,20,20,tt],[14,16,16,tt],[15,15,15,Ke],[17.6,14.7,14.7,blue],[18.4,14.4,14.4,brass],[22,12.5,13,tt],[25,9,10,tt],[27,4,5,tt],[27.6,1,2,hi]],16)
 for(const d of xe){
  g.rod(Ke,[d*11,10,5],[d*9,-3,7],3.3,2.3,7)
  g.gem(brass,d*11,7,8,1.6)
 }
 g.rod(hi,[0,19,14],[0,26,9],1.2,1.6,5)
 g.rod(hi,[0,26,9],[0,28,0],1.6,1.4,5)
 g.rod(hi,[0,28,0],[0,20,-13],1.4,.8,5)
}
// All circlets, seams and studs use the parent's articulated frame.
const forgeBlue=0x727e88,forgeIron=0x303943,forgeEdge=0xc3ccd4,forgeGold=0xc59144
function temperedShoulder(g,c,d){
 const plate=c.kind==="knight",light=valeBow(c),rim=plate?forgeGold:c.trim
 if(light){
  g.scale(.93,.74,.86,()=>g.shape(c.shade,0,0,0,[[-8,6.8,7],[-7,7.4,8,ft],[-5,7,8,ki],[-4,8,9,oi],[0,9,10,ft],[1,9,10,ki],[4,7,8,c.team],[6,4,5,c.team],[7,0]],10))
  return
 }
 g.at(d*1.45,0,0,0,0,d*.16,()=>{
  if(plate){
    const rows=[[-10.7,6.9,7.9],[-10,7.7,8.4,forgeGold],[-8.1,7.4,8,forgeBlue],[-7.6,7.3,8,forgeIron],[-7.1,8.7,9.6,forgeEdge],[-5.2,8.5,9.4,forgeBlue],[-4.6,8.4,9.2,forgeIron],[-4,9.8,10.8,forgeGold],[-2.2,9.6,10.4,forgeBlue],[-1.8,9.4,10.3,forgeIron],[-1.2,11,11.8,forgeGold],[.1,11.4,12,forgeGold],[1.66,11.56,12,c.shade],[4.8,11.16,11.38,forgeBlue],[7.6,8.3,8.5,tt],[9.2,5.5,6,forgeEdge],[9.85,2,2.5,forgeGold],[10,0,0]]
    g.shape(forgeIron,0,0,0,rows.map(([y,x,z,t])=>[y,x,z,t,0,d*(2.2-y*.06)]),g.small?8:16)
    for(const q of [-1,0,1]){
      const a=[d*(q?7:9),q?4:5.6,q*6.35],b=[d*(q?15.85:22),q?14:21,q*14.4]
      const p=t=>a.map((v,i)=>v+t*(b[i]-v))
      if(!g.small)g.rod(forgeIron,a,p(.16),3.64,3.54,8)
      g.rod(forgeGold,g.small?a:p(.15),p(.25),3.85,3.02,g.small?5:8)
      g.rod(forgeEdge,p(.24),b,2.88,0,6)
      if(!g.small){
       g.gem(forgeGold,d*(13.61-q*q*.63),.93,q*3.75,.87,.86,.85,5)
       g.gem(forgeGold,d*(9.9+q*.93),-6+q*2.95,3.95,.78,.78,.79,5)
      }
    }
    return
  }
  let s=.82
  g.scale(s,s,s,()=>{
   // Three shingled lames, everted brass lips, domed shell.
   for(let j=0;j<3;j+=g.small?2:1){
    let w=8.2+j*1.15
    g.shape(forgeIron,0,-11+3.15*j,0,[[0,w,w+1],[.72,w+.4,w+1.35,j===0?rim:forgeEdge],[g.small?5.5:2.6,w-.1,w+.8,forgeBlue],[g.small?6.5:4,w-1,w,forgeIron]],12)
    if(!g.small)for(const z of xe)g.gem(rim,d*w*.78,3.15*j-9.2,z*w*.67,.83)
   }
   g.shape(forgeIron,0,0,0,[[-2.7,11.4,12],[-2,12.3,12.8,rim],[-1.25,12.4,13,forgeGold],[.4,12,12.8,plate?forgeIron:c.shade],[3.6,11.6,12,plate?forgeBlue:c.team],[6.6,9.6,10,plate?forgeBlue:c.team],[8.6,6.6,7,plate?forgeEdge:c.team],[9.3,3.5,4,rim],[9.6,0]],16)
  })
 })
}
function temperedCoat(g,c){
 const mounted=c.horse,bow=c.bow,rim=c.trim,cloth=c.team
 const hem=mounted?-5:-11
 g.shape(c.shade,0,0,0,[[hem,15,10],[hem+1,15.4,10.4,rim],[hem+3,15,10,cloth],[1,12,8,cloth],[7,11,8],[17,15,10,cloth],[23,13,9,cloth],[25,8,7,ft]],14)
 if(!bow){
  g.shape(forgeIron,0,0,1,[[3,11,8],[6,11.4,8.7,forgeBlue],[9,11,9,Ke],[12,13,10,forgeBlue,1],[17,15.8,12,forgeBlue,1],[20,15,11,forgeBlue],[23,12,9,forgeIron],[25,8,7,forgeEdge]],16)
  for(let d of xe){
   g.rod(rim,[0,11,12],[d*10,20,10],.6,.85,5)
   if(!g.small)g.rod(forgeEdge,[d*3,10,11],[d*10,16,11],.52,.35,4)
   if(!mounted&&!g.small)g.at(d*9,-3,8,-.06,d*.37,d*.25,()=>{
    for(let j=0;j<3;j++)g.shape(Ke,0,-j*3,0,[[-2.2,5,2.7],[-1.5,5,2.8,j===2?rim:forgeEdge],[1.6,4.6,2.3,forgeBlue]],8)
   })
  }
  g.shape(forgeIron,0,0,0,[[21,13,11],[23,14,12,forgeEdge],[25,10,10,forgeBlue],[27,8,8,rim],[29,7,7,forgeIron]],12)
  g.at(0,16,14,0,0,0,()=>Et(g,c,0,5.3))
 }else{
  g.scale(.87,.91,.87,()=>fieldCowl(g,c))
  if(!g.small)for(let j=0;j<3;j++)g.rod(ki,[5-j*2,7+j*2.6,12],[8-j*2,9+j*2.6,12],.7,.7,4)
  g.rod(oi,[11,6,-6],[-10,18,-18],2.4,2.3)
  g.rod(ft,[-9,22,-9],[-14,21,-19],2.2,2.6)
  g.rod(ft,[-6,6,-8],[-7,6,-19],2.1)
  g.at(-9,13,-19,0,0,.47,()=>{
   g.shape(oi,0,0,0,[[-15,4],[-13,5,5,ft],[11,5,5,ft],[13,5.5,5.5,rim],[14,4]])
   for(let j=-2;j<=2;j+=g.small?2:1){
    let y=25+Math.abs(j)*2
    g.rod(0x845732,[j*1.6,12,0],[j*2.3,y,0],.65,.58,5)
    g.rod(bt,[j*2.2,y-5,0],[j*2.3,y,0],1.43,.83,4)
   }
  })
  g.box(oi,10,2,7,6.5,7,5);g.box(ft,10,3.6,8,7,3.6,5.4);g.gem(rim,10,2,11,1.2)
 }
 if(!mounted)fieldSkirt(g,c)
 g.shape(oi,0,0,0,[[.1,13.8,11],[1,14.4,11.4,ki],[4.5,14,11.6,ft],[5,13.5,11,oi]],12)
 g.box(rim,0,2.7,12,5,4,1.3);g.box(oi,0,2.7,12.6,3.2,2.4,1)
 // Pleated mantle. Both sides taper into the gorget.
 if(!bow){
  let last
  for(let j=0;j<=4;j++){
   const row=[]
   for(let k=-6;k<=6;k++){
    let t=k/6,y=24-j*(mounted?7:10)+t*t*(j-1.5)
    row.push(g.point(t*(13+j*1.7),y,-10-j*(mounted?3.8:2.4)+3*t*t+Math.cos(k*2.5)*(1+j*.35)))
   }
   if(last)for(let k=0;k<12;k++){
    let col=k===0||k===11?c.shade:cloth
    g.tri(col,last[k],row[k+1],row[k]);g.tri(col,last[k],last[k+1],row[k+1])
   }
   last=row
  }
  g.at(0,7,mounted?-22:-18,0,ut,0,()=>Et(g,c,1,6))
 }
 if(c.variant===1&&!mounted&&!bow)g.rod(cvWool,[-14,19,-15],[14,19,-15],4.6)
 if(c.variant===3&&!plainBack(c)){
  g.rod(oi,[7,6,-6],[12,4,-13],2);g.rod(ft,[8,17,-6],[13,17,-15],2);g.rod(ft,[12,4,-13],[15,52,-20],1)
  g.at(15,51,-20,0,.1,-.1,()=>g.panel(cloth,[[0,0],[20,-1],[15,-6],[22,-11],[0,-10]],0,1))
 }
}
function temperedShield(g,c){
 const edge=[[0,19],[11,17],[16.4,13],[15.3,2],[12,-8],[6.8,-16],[0,-23],[-6.8,-16],[-12,-8],[-15.3,2],[-16.4,13],[-11,17]]
 const loop=(s,z)=>edge.map(([x,y])=>g.point(x*s,y*s,z-Math.max(0,Math.abs(x*s)-6)*.37))
 let last=loop(1,-.1)
 const back=g.point(0,0,-.1)
 for(let j=0;j<12;j++)g.tri(ft,back,last[j],last[(j+1)%12])
 for(const [s,z,color] of [[1,2,forgeIron],...g.small?[]:[[.955,2.7,forgeEdge]],[.88,2.85,c.trim],[.838,2.52,forgeIron],...g.small?[]:[[.52,2.96,c.team]],[0,3.37,c.team]]){
  const row=loop(s,z)
  for(let j=0;j<12;j++){
   const k=(j+1)%12,paint=s<=.52&&j>=6?c.shade:color
   g.tri(paint,last[j],row[j],last[k]);if(s)g.tri(paint,row[j],row[k],last[k])
  }
  last=row
 }
 if(!g.small)for(const [x,y] of edge)g.gem(forgeGold,x*.92,y*.92,2.85-Math.max(0,Math.abs(x*.92)-6)*.37,.79,.81,.62,5)
 g.at(0,2,0,0,0,0,()=>Et(g,c,3.45,10.65))
 g.rod(forgeGold,[0,2,3.7],[0,2,5.35],3.52,3,8)
 g.gem(hi,0,2,5.5,2.55,2.55,1.6,6)

}
function temperedLeg(g,c,d){
 const mounted=c.horse
 g.shape(c.shade,0,0,0,[[15,4,4],[20,5.2,5.6],[24,5.7,6],...(mounted?[[40,7.6,7.4]]:[])],10)
 g.shape(oi,0,0,0,[[0,4.6,8,Kn,3],[1.6,4.7,8,Kn,3],[3.4,4.5,7.8,oi,3],[5.3,4,5,oi,1],[8,3.9,4.3],[13,4.9,5.4,mounted?forgeBlue:ft],[16,5.2,5.4,mounted?forgeIron:oi],[17,5.6,5.6,mounted?forgeGold:ki],[18,5,5,oi]],10)
 if(!c.bow){
  g.shape(Ke,0,20,4,[[-4,2,2],[-2,5,2.6,forgeBlue],[1,5.4,3.5,forgeEdge],[4,2,1.6,forgeBlue]],9)
  g.rod(Ke,[0,17,4],[0,6,5],1.6,.8)
 }
 if(mounted){
  // Hinged knee and thigh share the seated rider frame.
  g.shape(forgeIron,d*1.1,0,0,g.small?[[19,5.4,6],[23,6.6,6.9,forgeGold],[33,7.64,7.4,forgeBlue],[36,7.24,7.16,c.shade]]:[[19,5.3,5.7],[21,6.25,6.38,forgeGold],[25,6.81,6.9,forgeBlue],[26.3,7.1,7.14,forgeEdge],[33,7.62,7.26,forgeBlue],[34,7.7,7.44,forgeGold],[36,7.26,7.13,c.shade]],g.small?7:10)
  if(!g.small)g.gem(forgeEdge,d*6.1,20,1,2.51,4.64,4.55,6)
  g.box(c.trim,d*4,2,2,2,3,12);g.rod(ft,[d*4,3,2],[d*4,22,2],1.25)}
}

function courser(g,c){
 const hide=gf(c),gold=c.rank>=2?cvTrim(c):c.trim
 // Barrel, croup, shoulder and arch of the neck.
 g.shape(hide,0,0,-2,[[-9,6,18],[-6,13,35],[3,16,39],[12,16,39],[17,13,33],[19,7,30],[20,0]],14)
 for(const d of xe){
  g.shape(hide,0,0,d*24,[[-5,11,11],[1,14,14],[10,16,16],[17,13.5,14],[20,8,9],[21,0]],12)
 }
 g.shape(hide,0,0,0,[[3,14,16,hide,23],[16,14,18,hide,25],[26,11,16,hide,29],[37,8,13,hide,34],[44,7,9,hide,40],[47,4,6,hide,42]],14)
 g.shape(oi,0,0,0,[[16,1,6,oi,11],[26,3,7,oi,16],[38,3,7,oi,23],[46,3,8,oi,32],[48,1,6,oi,38]],9)
 g.at(0,39,43,.56,0,0,()=>g.scale(.86,.94,1.02,()=>fieldBarding(g,c)))
 g.shape(oi,0,0,-41,[[-27,1,2,oi,-13],[-15,4,4,oi,-11],[-2,5,5,oi,-9],[9,4,5,oi,-5],[16,3,3]],9)
 // Curved crinet and padded peytral share a single contour.
 const rows=[[-8,17,19,forgeIron,23],[-6,18,20,gold,23],[2,19,21,c.shade,23],[11,19.4,21,c.team,23]]
 for(let j=0;j<6;j++){
  const w=[19.4,18.6,16.5,15,13.6,12][j],z=24+j*3,y=12+j*5
  rows.push([y,w+.75,w+2.8,j%2?forgeEdge:gold,z],[y+1.1,w+.7,w+2.7,forgeIron,z],[y+4,w-1,w+1.9,forgeBlue,z+1.7])
 }
 armourStrip(g,rows.map(([h,w,r,col,z])=>[h,[w,r,z],col]),g.small?10:20,(x,h,[w,r,z])=>{
   const a=x*eo,front=Math.cos(a),turn=Math.max(0,(h-13)/28)
   return [(w-turn*.95)*Math.sin(a),h-turn*(3+7.1*front),z+r*front-turn*(3+4.45*front)]
 })
 g.shape(c.shade,0,0,-6,[[-9,20,35],[-7.5,20.2,35,gold],[11,19.5,35,c.team],[18,16,29,c.team],[21,12,21,c.shade]],14)
 g.shape(c.shade,0,0,-24,[[-10,21.4,19],[-8.6,21.6,19.5,gold],[-6.7,21.4,19.5,c.shade],[11,21,20,c.team],[17,18.4,18.2,c.team],[20,14,15,c.team],[21,13,13.4,gold],[23,8,8,c.team],[24,0]],g.small?10:16)
 g.shape(c.shade,0,0,-4,[[14,19,19],[19,17,18,c.team],[21,15,15,oi],[24,13,14,ft]],12)
 for(let d of xe){
  g.rod(oi,[d*11,26,6],[d*9,27,57],.9)
  g.rod(gold,[d*14,14,17],[d*9,2,40],1.35)
  g.at(d*21.17,4,-24,0,d*ut/2,0,()=>{
   Et(g,c,.15,8)
   if(!g.small)for(const z of xe)g.gem(gold,6*z,10,-2.02,1.14)
  })
  for(let j=0;j<3;j+=g.small?2:1)g.at(d*(17.9-j*1.15),8+j*3.7,24+j*2,0,d*1.46,d*.13,()=>{
   g.shape(Ke,0,0,0,[[-6,8,2.5],[-5,10,3.2,gold],[1,10,3.9,forgeBlue],[4,8,3,forgeIron]],10)
  })
 }
 g.at(0,4,44.3,0,0,0,()=>{
  g.panel(gold,[[-12,8],[12,8],[9,-5],[0,-15],[-9,-5]],1,2)
  g.panel(c.team,[[-10,7],[10,7],[8,-4],[0,-13],[-8,-4]],1.4);Et(g,c,2,6)
 })
 if(c.variant===1)g.rod(cvWool,[-12,21,-17],[12,21,-17],3.5)
 if(c.variant===2)g.rod(c.team,[0,50,39],[0,62,29],4.8,.6)
 if(c.variant===3)for(let d of xe)g.at(d*17,13,-13,0,d*1.57,0,()=>{
  g.shape(oi,0,0,0,[[-6,5,2],[-4,7,4],[3,7,4,ft],[6,6,3,ki]],8)
  g.rod(oi,[0,5,4],[0,-3,4],1.2);g.gem(gold,0,0,5,1.5)
 })
}
function fetlock(g,front,c){
 const hide=gf(c),z=front?3:-5
 g.shape(hide,0,0,0,[[0,4.2,6,Kn,1],[2,4.3,5.8,Kn,1],[4.6,3.6,4,oi],[6.6,3.7,4,bt,-1],[9,3.2,3.3,hide,-1],[14,2.8,3.1,hide,z*.55],[20,3.8,4,hide,z],[22,4.1,4.5,hide,z],[25,3.6,4,hide,z]],9)
}

function fieldCowl(g,c){
 const blue=c.team
 g.shape(c.shade,0,0,-2,[[16,19,15],[17.5,20,15,c.trim],[19,19.5,15.5,c.shade],[22,20,16,blue],[23,19,15,c.shade],[25,19,16,blue],[27,17,15,c.kind==="longbow"?c.braid:ft],[28,11,11,c.shade]],16)
 g.gem(c.trim,-10,21,12,3.5,3.5,2)
 g.rod(ft,[-10,22,14],[11,6,13],2,2,6)
 g.gem(c.trim,2,13,15,3,3,.9,4)
}
function fieldBarding(g,c){
 const gold=c.trim
 const bay=gf(c)
 g.shape(bay,0,0,0,[[-10,5,10,bay,6],[-7,8,14,bay,5],[0,10,16,bay,3],[6,10,14,bay,1],[11,7,9,bay,-2],[12,3,4,bay,-3]],12)
 g.rod(bay,[0,1,8],[0,-4,22],9,6.4,10)
 g.at(0,-4,22,1.86,0,0,()=>{
  g.shape(oi,0,0,0,[[-5,6,6],[-3,7.5,6.7,ft],[-2,7.5,6.7,gold],[2,7,6.4,oi],[5,6,5.4,oi],[6,3,3,oi]],10)
 })
 for(const d of xe){
  g.rod(bay,[d*5,8,-4],[d*8,20,-5],3,.3)
  g.rod(ft,[d*9,6,-4],[d*8,-4,19],1.2,1.1,5)
  g.gem(Kn,d*9.55,3.68,10.67,1.94,1.67,2.12)
  g.gem(hi,d*10.98,4.25,11.48,.59)
  g.gem(Kn,d*4,-3,26.8,1.4,1.3,1)
  g.gem(gold,d*7.5,-4,19,1.8)
 }
 // One domed ridge narrows between the eyes and turns out over the cheeks.
 const face=(x,z,section)=>{
  const [y,w,drop]=section,t=x*2-1
  return [w*t,y-drop*t*t-.74*Math.abs(t),z-.67*t*t]
 }
 const rows=[[20,[4.3,3,1.15]],[18.6,[5.9,5.5,2.4],gold],[14,[8.8,6.2,3.1],forgeBlue],[10,[11.2,6.15,2.62],tt],[6,[12.6,10.2,5.2],forgeEdge],[4.1,[13.2,10.9,5.27],gold],[.6,[13.5,10.3,4.5],c.team],[-1.3,[12.6,8.75,3.2],gold],[-3,[11.5,6.3,2.3],Ke]]
 armourStrip(g,rows,g.small?4:10,face)
 const line=rows.map(([z,s])=>[z,[s[0]+.34,.69,.04],forgeGold])
 armourStrip(g,line,2,face)
 for(const d of xe){
  g.rod(forgeIron,[d*9.1,5.8,3],[d*8.5,-3,15],1.4,1.2,5)
  g.rod(gold,[d*8.5,-3,15],[d*7.5,-4,19],1.27,1.1,6)
  g.rod(gold,[d*9.7,6.3,5],[d*6.32,8.6,11],.83,.72,5)
 }
 g.at(0,13.2,4,-.96,0,0,()=>{g.gem(gold,0,0,.6,3.45,4.8,1.45,4);g.gem(c.team,0,0,1.35,2.42,3.55,1.1,4)})
 g.rod(c.team,[0,12,-1],[0,19,-8],3.8,4.5)
 g.rod(c.team,[0,19,-8],[0,16,-19],4.5,.2)
}
function fieldFace(g,c){
 if(c.kind==="knight")return
 const skin=c.skin,hair=c.hair
 if(g.small){
  g.shape(skin,0,0,1,[[-3,6,7,c.variant%2===0?hair:skin],[2,10,10,c.variant%2===0?hair:skin],[10,11,11],[16,9,9]],8)
  g.shape(hair,0,0,-4,[[-2,8,7],[10,12,9],[15,10,9]],6)
  g.box(0x543527,0,7.2,11,11,1.5,1)
  return
 }
 g.shape(skin,0,0,1,[[-3,5,6],[0,8,9],[4,10,10],[7,10.5,10.5],[12,11,10],[16,9,8]],12)
 g.shape(hair,0,0,-4,[[-2,9,7],[8,12,9],[16,10,10]],10)
 for(const d of xe){
  g.at(d*4.1,7,10.6,0,d*.34,d*.15,()=>{
   g.rod(hair,[-3,.96,0],[3,.96,0],.74,.71,5)
   g.gem(0x351d15,0,-.6,.38,1.55,.83,.7)
  })
  g.rod(hair,[d*10,9,3],[d*8,0,6],1.6,1.2,5)
 }
 g.shape(skin,0,0,11,[[3.4,.82,1],[4.6,1.62,2.14],[8.5,1,1]],8)
 if(c.variant%2===0){
  g.shape(hair,0,0,5,[[-5,2,2,hair,3],[-2,7,6,hair,1],[2,9,6.5]],10)
  for(const d of xe)g.rod(hair,[0,3,11.6],[d*6,1.4,10],1.05,1.4,5)
 }else g.rod(0x84462e,[-3,1.8,10],[3,1.8,10],.65,.65,5)
}
function fieldSkirt(g,c){
 let prev
 for(const [y,trim] of [[3,0],[-5,0],[-12,0],[-13.5,1]]){
  const row=[]
  for(let j=-4;j<=4;j++){
   const x=j/4,fold=Math.cos(2.25*j)
   row.push(g.point(x*(11.4-.12*y),y+3.6*Math.abs(x),14-6*x*x-.16*y+fold*(.75-.04*y)))
  }
  if(prev)for(let j=0;j<8;j++){
   const dye=trim?c.trim:j<4?it:c.team
   g.tri(dye,prev[j],row[j],row[j+1]);g.tri(dye,prev[j],row[j+1],prev[j+1])
  }
  prev=row
 }
 g.gem(c.trim,0,-5,16,3.5,4.5,1,4)
}
function valeBow(c){return c.faction==="vale"&&(c.kind==="longbow"||c.kind==="archer")}
function staveLength(c,d=1){return c.prop==="yumi"?(d>0?65:32):c.prop==="longbow"?(c.horse?36:44):c.prop==="recurve"?29:33}
function yew(g,c){
 const long=c.prop==="longbow",oak=c.prop==="yumi"?Ri:long?0x594027:0x905433
 g.at(0,0,0,0,0,0,()=>{
  for(let d of xe){
   const len=staveLength(c,d)
   const stave=[[0,0,2.25,oi],[5,-.22,2.4,ft],[7,-.47,2.7,c.trim],[.42*len,-1.7,2.4,c.variant===2?c.team:oak],[.65*len,-5.6,2.1,oak],[.70*len,-6.7,2,c.trim],[.85*len,-10.5,1.82,oak],[len,-14,1.14,bt]]
   g.at(0,0,0,0,0,d===1?0:ut,()=>g.shape(oak,0,0,0,(g.small?[stave[0],stave[2],stave[3],stave[5],stave[7]]:stave).map(([y,z,w,m])=>[y,w*.81,w,m,z]),g.small?4:8))
   if(c.prop==="recurve"||c.prop==="yumi")g.rod(c.team,[0,d*len,-14],[0,d*(len+5),-11],1.3,.6)
   if(!g.small)g.rod(ki,[0,d*7,1.71],[0,d*.42*len,.43],.47,.41,4)
  }
  g.missileAt=g.vertices.length/3
  g.rod(0xc59555,[0,7,-19],[-7.2,7,16],.76,.62,6)
  g.rod(forgeEdge,[-7.2,7,16],[-8.15,7,20.5],1.85,0,5)
  if(!g.small)g.rod(Ke,[-6.8,7,14],[-7.2,7,16],1.05,1.12,5)
  if(!g.small)for(let d of xe)g.rod(bt,[-.3,7+d,-17.5],[-1.52,7+d*.55,-11.5],.85,.56,4)
 })
}
function plainBack(c){return c.rank>=3||c.kind==="champion"}
function usesCarry(c){return c.bow||c.prop==="crossbow"||c.prop==="arbalest"||c.prop==="repeater"}
function carryShoulders(g,c){
 for(const d of xe)g.at(d*16,18,0,0,0,d*.14,()=>{
  if(valeBow(c))temperedShoulder(g,c,d)
  else{
   const steel=!c.bow&&c.tier>0
   g.shape(c.shade,0,0,0,[[-7,7,8],[-5,8.6,9,steel?forgeGold:ft],[-3,9,9.4,steel?forgeIron:c.shade],[1,9.5,10,steel?forgeBlue:c.team],[4,8.5,9,steel?forgeEdge:c.team],[6,6,6,c.shade],[7,0]],12)
   if(cvOriginal(c))vT(g,c,d);else dressSleeve(g,c,d)
  }
 })
}
function upperSleeve(g,c){
 if(g.small)return g.shape(c.shade,0,0,0,[[-20,4,4,oi],[-15,5.5,5.6,c.trim],[-5,6.5,6.5,c.team],[0,5,5,c.team]],6)
 g.shape(c.shade,0,0,0,[[-21,2.5,3,oi],[-19,5,5.2,oi],[-16,5.3,5.5,ft],[-15,5.6,5.8,c.trim],[-13,5.5,5.8,c.shade],[-5,6.4,6.6,c.team],[0,5,5,c.team]],9)
}
function lowerSleeve(g,c,d){
 const plate=!c.bow&&c.tier>=1
 if(g.small){
  g.shape(oi,0,0,0,[[-20,3.8,4],[-16,4.3,4.6,ki],[-7,5,5,plate?forgeBlue:ft],[-5,5,5,plate?forgeEdge:ki],[0,5,5,oi]],6)
  g.shape(oi,0,-23,0,[[-5,3],[-1,5],[4,4]],6)
  return
 }
 g.shape(oi,0,0,0,[[-21,3.5,3.5],[-19,3.8,4.1],[-17,4,4.2,plate?forgeGold:ki],[-16,4.3,4.6,oi],[-8,4.9,5.2,plate?forgeBlue:ft],[-6,5,5.2,plate?forgeEdge:ki],[-4.5,5.1,5,plate?forgeIron:ft],[0,4.9,4.9,oi]],9)
 g.rod(plate?forgeEdge:0x815037,[0,-6,5],[0,-17,4.3],.52,.46,5)
 g.at(0,-23,0,0,0,0,()=>fieldGlove(g,c,d))
}
const downJoint=new ie(0,-1,0),reachLine=new ie(),bendAxis=new ie(),wristTip=new ie(),carryQ=new Cn(),carryEuler=new Ei()
function equipCarry(d,c){
 for(const side of xe){
  let n=side>0?"left":"right"
  d[n+"Wrist"]=cn(d[n],n+"Wrist",0,-18,0,["arm/wrist",c.bow,c.horse,c.tier,side].join("/"),g=>lowerSleeve(g,c,side))
 }
 const key=["arm/held",c.banner,c.kind,c.variant,c.rank].join("/")
 const shape=d3(key,g=>{
   if(c.rank>=2&&vEl(c.kind))g.cvMetal=cvMetal[c.rank]
   if(c.bow)yew(g,c);else mT(g,c)
 })
 const [weapon,bolt]=a0(shape)
 d.carried=Hl(c.bow?d.leftWrist:d.rightWrist,"carried",weapon,0,-23,0)
 d.missile=Hl(d.carried,"missile",bolt,0,0,0)
 if(c.bow)d.cord=cn(d.carried,"cord",0,0,-14,"arm/cord4/"+c.prop+"/"+c.horse,g=>{
   for(const j of xe)g.rod(0xe0c9a5,[0,j*staveLength(c,j),0],[0,7,-5],.44,.44,4)
 })
}
// Fixed 18 and 23 unit segments. The elbow bends away from the ribs.
function reach(upper,fore,side,x,y,z,drop=.82){
 upper.position.set(side*16.8,18,.6)
 const line=reachLine.set(x,y,z).sub(upper.position)
 const dist=Math.max(.01,Math.min(40.99,line.length()))
 line.normalize()
 const proj=(dist*dist+18*18-23*23)/(2*dist)
 const elbow=bendAxis.set(side*.92,-drop,.35)
 elbow.addScaledVector(line,-elbow.dot(line)).normalize().multiplyScalar(Math.sqrt(Math.max(0,324-proj*proj))).addScaledVector(line,proj)
 upper.quaternion.setFromUnitVectors(downJoint,elbow.multiplyScalar(1/18))
 line.multiplyScalar(dist).addScaledVector(elbow,-18).normalize()
 fore.quaternion.setFromUnitVectors(downJoint,line).premultiply(carryQ.copy(upper.quaternion).invert())
}
function poseCarry(d,b,kick,stride,breath,hit){
 const c=d.c,l=d.left,p=d.right,s=d.carried
 const ready=b<0?0:fi(.005,.29,b)*(1-fi(.57,.94,b)),low=1-ready
 const sway=low*(.78*stride+.32*breath),flinch=hit*.085
 if(c.bow){
  if(c.elephant){
  const roll=c.horse?.19:c.prop==="yumi"?-.16:c.prop==="longbow"?-.23:-.28
  if(c.horse)d.body.rotation.y+=.84
  const side=c.horse?ready*ready:ready
  const arc=c.horse?48*low*ready:0
  const x=c.horse?Ut(33,17,side):Ut(8,16,ready),y=Ut(c.horse?25:1,c.horse?24:21,ready)+sway+arc-1.2*hit,z=c.horse?Ut(35,40,side)-.55*arc:Ut(36,40.5,ready)
  reach(l,d.leftWrist,1,x,y,z)
  const yaw=c.horse?.14+.17*ready+ready*low:Ut(.14,.47,ready)
  s.quaternion.setFromEuler(carryEuler.set(.81*low-.078*ready+flinch+.018*stride,yaw,Ut(-ut/2,roll,ready),"YXZ"))
  const pull=b<0?0:fi(.16,zi,b)*(1-fi(zi,zi+.078,b))
  d.cord.scale.z=.16+.84*ready+.95*pull-.86*kick
  d.missile.position.z=5*(1-d.cord.scale.z)
  d.missile.visible=b>=.23&&b<zi
  wristTip.set(0,7,-14-5*d.cord.scale.z).applyQuaternion(s.quaternion)
  const release=fi(zi,zi+.07,b)*(1-fi(.66,.81,b)),touch=fi(0,.23,b)*(1-fi(.55,.84,b))
  const restY=c.horse?1:-8
  reach(p,d.rightWrist,-1,Ut(-21,x+wristTip.x-2.6-7*release,touch),Ut(restY-sway,y+wristTip.y-1.7-2*release,touch),Ut(14+stride*3,z+wristTip.z-9*release,touch)+6*touch*(1-touch))
  }else{
  const horse=c.horse
  const roll=horse?.33:c.prop==="yumi"?-.16:c.prop==="longbow"?-.23:-.28
  if(horse)d.body.rotation.y+=.2+.24*ready
  const x=horse?Ut(25,17,ready):Ut(14,16,ready),y=Ut(horse?15:9,horse?25:21,ready)+sway-1.2*hit,z=horse?Ut(27,c.kind==="windbow"?39.9:39.6,ready):Ut(36,40.5,ready)
  reach(l,d.leftWrist,1,x,y,z,horse?.82-.76*ready:.82)
  const yaw=horse?.26*ready:Ut(.14,.47,ready)
  s.quaternion.setFromEuler(carryEuler.set((horse?.12:.2)*low-.078*ready+flinch+.018*stride,yaw,Ut(horse?-.3:-.42,roll,ready),"YXZ"))

  const pull=b<0?0:fi(.16,zi,b)*(1-fi(zi,zi+.078,b))
  d.cord.scale.z=.16+.84*ready+(c.kind==="windbow"?.72:.95)*pull-.86*kick
  d.missile.position.z=5*(1-d.cord.scale.z)
  d.missile.visible=b>=.23&&b<zi
  wristTip.set(0,7,-14-5*d.cord.scale.z).applyQuaternion(s.quaternion)
  const release=fi(zi,zi+.07,b)*(1-fi(.66,.81,b)),touch=fi(0,.23,b)*(1-fi(.55,.84,b))
  const restY=c.horse?12:-8
  reach(p,d.rightWrist,-1,Ut(c.horse?-12:-21,x+wristTip.x-2.6-7*release,touch),Ut(restY-sway,y+wristTip.y-1.7-2*release,touch),Ut(c.horse?18:14+stride*3,z+wristTip.z-9*release,touch)+6*touch*(1-touch))
  }
  carryQ.multiplyQuaternions(l.quaternion,d.leftWrist.quaternion)
 }else{
  const x=Ut(-2,-3,ready),y=Ut(6,19,ready)+sway-1.2*hit,z=Ut(32,38,ready)-kick
  s.quaternion.setFromEuler(carryEuler.set(.73*low-.05*ready+flinch+.025*low*stride,.86*low+.12*ready,-.06*low,"YXZ"))
  wristTip.set(0,-4,-10).applyQuaternion(s.quaternion)
  reach(p,d.rightWrist,-1,x+wristTip.x,y+wristTip.y,z+wristTip.z)
  wristTip.set(1,-5,0).applyQuaternion(s.quaternion)
  reach(l,d.leftWrist,1,x+wristTip.x,y+wristTip.y,z+wristTip.z)
  wristTip.set(0,4,10)
  carryQ.multiplyQuaternions(p.quaternion,d.rightWrist.quaternion)
 }
 s.quaternion.premultiply(carryQ.invert())
 s.position.set(0,-23,0)
 if(!c.bow)s.position.add(wristTip.applyQuaternion(s.quaternion))
}
function climbCarry(d,n){
 const phase=Math.sin(n*6.5),s=d.carried,bow=d.c.bow
 reach(d.left,d.leftWrist,1,15,24+17*phase,31)
 reach(d.right,d.rightWrist,-1,-15,24-17*phase,31)
 const fore=s.parent,arm=fore.parent
 carryQ.multiplyQuaternions(arm.quaternion,fore.quaternion).invert()
 s.position.set(0,bow?-4:2,bow?-18:-22).sub(arm.position).sub(wristTip.copy(fore.position).applyQuaternion(arm.quaternion)).applyQuaternion(carryQ)
 s.quaternion.setFromEuler(carryEuler.set(bow?0:-ut/2,0,bow?-ut/2:0,"YXZ")).premultiply(carryQ)
 d.missile.visible=false
 if(bow)d.cord.scale.z=.16
}
function poseShaft(d){
 const c=d.c,p=d.right,g=d.grip
 if(wm.has(c.prop)){
  carryQ.copy(p.quaternion).invert()
  g.quaternion.setFromEuler(carryEuler.set(-.1,0,.18,"YXZ")).multiply(rackInverse(c)).premultiply(carryQ)
  g.position.set(-11,1,-16.5).sub(p.position).applyQuaternion(carryQ).sub(wristTip.copy(lacquered(c)?lacquerPivot:D3).applyQuaternion(g.quaternion))
 }
}
function isThrower(c){return c.prop==="dart"||c.prop==="javelin"}
function throwSleeve(g,c){
 g.shape(c.team,0,0,0,[[-18,4,4,c.tier?oi:c.skin],[-13,5.1,5.1,c.shade],[-11,5.7,5.6,c.trim],[-9,6,6,c.team],[-2,6.8,7,c.team],[3,5,5,c.shade]],g.small?5:9)
 if(c.variant===2||c.dune)g.shape(c.team,0,0,0,[[-5,8,8,c.trim],[-3,8.5,8.6,c.variant===2?forgeBlue:c.team],[2,8,8,c.variant===2?forgeEdge:c.veil],[5,4,5,c.trim],[6,0]],9)
}
function equipThrow(d,c){
 const key=[c.banner,c.kind,c.tier].join("/")
 const fore=d.rightWrist=cn(d.right,"rightWrist",0,-16,0,"arm/cast/"+key,g=>{
  const hide=c.tier?oi:c.skin
  g.shape(hide,0,0,0,[[-16,2.8,2.8],[-13,3.6,3.5,ki],[-12,3.8,3.7,ft],[-6,4.9,4.8,c.tier>1?forgeBlue:ft],[-4,5,5,ki],[-2,5.2,5.2,hide],[1,4.8,4.8],[3,2,2]],g.small?5:9)
 })
 d.palm=cn(fore,"palm",0,-19,0,"arm/palm/"+key,g=>{
  const hide=c.tier?oi:c.skin
  g.shape(hide,0,-1,0,[[-3,3,3],[-1,4.6,5],[1,4.4,5],[3,3,4]],g.small?5:9)
  if(!g.small){
   for(const z of [-3,-1,1,3])g.rod(hide,[-3.1,-1,z],[-2.4,3.4,z],1.26,1.05,6)
   g.rod(hide,[3,-1,2.6],[1.6,3.2,2],1.8,1.45,6)
  }
 })
 d.grip=cn(d.palm,"grip",0,2,0,"arm/castshaft/"+key+"/"+c.variant+"/"+c.rank,g=>{
  const grade=cvHand(c,-1)
  if(grade)g.cvMetal=cvMetal[grade]
  r3(g,grade?{...c,trim:cvTrim(c)}:c,c.prop)
 })
}
// Phase, upper arm and forearm directions, torso turn, elevation, hand roll.
// The elbow advances before the hand. The tip stays on the target line.
const castKeys=[
 [0,    -4,-15,-3, -5,-8,15,  0, .09, .2],
 [.09,  -7,-14,-3, -6,5,16, -.10,.16,.58],
 [.17,  -12,-2,-8, -1,17,2, -.27,.12,1.56],
 [.22,  -13,0,-10,  0,18,0, -.37,.08,2.23],
 [.28,  -12,0,-11,  0,18,0, -.46,.065,2.7],
 [.35,  -11,0,-12,  0,18,0, -.47,.075,2.93],
 [.39,  -16,0,-3,   0,18,0, -.26,.095,3.02],
 [.41,  -13,2,8,    0,18,-3,-.11,.11,3.08],
 [.43,  -8,7,12,    2,16,7,  .04,.12,3.14],
 [.45,  -5,8,13,    3,10,15, .21,.08,3.31],
 [.50,  0,2,16,    10,-5,14, .33,-.24,3.7],
 [.58,  -1,-7,14,   12,-12,7,.29,-.47,4.1],
 [.69,  -7,-13,6,    6,-15,7,.10,-.3,4.95],
 [.79,  -5,-15,-1,  -3,-15,9,0, .04,6.12],
 [.91,  -4,-15,-3,  -5,-8,15,0, .09,6.48],
 [1,    -4,-15,-3,  -5,-8,15,0, .09,6.48]
]
const castPose=new Float64Array(10),castAxis=new ie(),castInv=new Cn(),castRot=new Cn()
function sampleCast(b){
 if(b<=0||b>=.91)return castKeys[0]
 let i=1
 while(castKeys[i][0]<b)i++
 const a=castKeys[i-1],c=castKeys[i],prev=castKeys[Math.max(0,i-2)],next=castKeys[i+1],dt=c[0]-a[0],u=(b-a[0])/dt
 for(let j=1;j<10;j++){
  const da=(c[j]-prev[j])*dt/(c[0]-prev[0]),dc=(next[j]-a[j])*dt/(next[0]-a[0])
  castPose[j]=a[j]+u*(da+u*(3*(c[j]-a[j])-2*da-dc+u*(2*(a[j]-c[j])+da+dc)))
 }
 return castPose
}
function throwMotion(d,b,stride,breath,hit,climb){
 const up=d.right,fore=d.rightWrist,hand=d.palm,g=d.grip,c=d.c
 const k=sampleCast(b),idle=1-fi(0,.18,b)+fi(.73,.92,b)
 const swing=stride*idle,turn=k[7]+.045*swing+.08*hit
 up.position.set(-16,18,0)
 if(climb!==null){
  hand.position.set(0,-18,0)
  reach(up,fore,-1,-16,24-17*Math.sin(climb*6.5),31)
  fore.position.y=-16
  hand.quaternion.identity()
  castInv.multiplyQuaternions(up.quaternion,fore.quaternion).invert()
  g.position.set(-10,1,-20).sub(up.position).applyQuaternion(castInv).sub(castAxis.copy(fore.position).applyQuaternion(castRot.copy(fore.quaternion).invert())).sub(hand.position)
  g.quaternion.setFromEuler(carryEuler.set(-.15,0,.12,'YXZ')).multiply(rackInverse(c)).premultiply(castInv)
  g.visible=true
  return
 }
 const raised=fi(.09,.22,b)*(1-fi(.39,.45,b))
 up.position.y+=3.8*raised
 d.body.rotation.y=turn
 d.body.rotation.x+=.15*os(b,.4,.54,.73)-.095*os(b,.06,.32,.42)
 if(d.head)d.head.rotation.y=-.84*turn
 d.left.rotation.y-=turn*.35
 d.left.rotation.x-=.22*os(b,.02,.32,.48)
 castInv.copy(d.body.quaternion).invert()
 // Compensate for the torso scale while the upper arm is level.
 castAxis.set(k[1],k[2]*(1-raised),k[3]+2.1*swing).normalize().applyQuaternion(castInv)
 if(raised)castAxis.lerp(wristTip.copy(castAxis).divide(d.body.scale).normalize(),raised).normalize()
 up.quaternion.setFromUnitVectors(downJoint,castAxis)
 castAxis.set(k[4]*(1-raised),k[5]+.85*swing+.35*breath*idle,k[6]*(1-raised)).normalize().applyQuaternion(castInv)
 if(raised)castAxis.lerp(wristTip.copy(castAxis).divide(d.body.scale).normalize(),raised).normalize()
 castRot.setFromUnitVectors(downJoint,castAxis)
 fore.quaternion.copy(castRot).premultiply(carryQ.copy(up.quaternion).invert())
 const roll=k[9]<3.4?.95+.32*k[9]:2.038-1.088*(k[9]-3.4)/3.08
 hand.position.set(-3.5*(1-raised),0,0).applyQuaternion(castInv).applyQuaternion(carryQ.copy(castRot).invert())
 hand.position.y=-18.5-.6*raised
 hand.quaternion.setFromEuler(carryEuler.set(-k[8]-.022*swing,.015,Ut(roll,1.46,raised),"YXZ")).premultiply(castInv).premultiply(carryQ.copy(castRot).invert())
 g.quaternion.setFromEuler(carryEuler.set(ut/2,0,0,"YXZ")).multiply(rackInverse(c))
 g.position.set(0,2.6,0)
 g.visible=b<zi||b>=.79
}

const shaftOffsets=new Map()
function rackInverse(c){
 const key=c.prop+(c.horse?"/mounted":"/foot")
 let q=shaftOffsets.get(key)
 if(!q){q=new Cn().setFromEuler(new Ei(...k3(c,c.prop),"YXZ")).invert();shaftOffsets.set(key,q)}
 return q
}

function fieldGlove(g,c,d){
 const leather=c.horse?forgeBlue:0x513629
 g.shape(oi,0,0,0,[[-5,3,3],[-3,4.6,4.6],[3,4.7,4.5],[5,3,3]],8)
 if(!g.small)for(const y of [-3,-1,1,3])g.rod(leather,[d*3,y,2],[-d*2,y,3.8],1.45,1.18,5)
 if(!g.small)g.rod(ft,[-d*3,4,1],[-d*3,.7,4],1.7,1.2,6)
}

  function f0(i, e) {
    if(e.faction==="vale" && (e.kind==="pikeman" || e.kind==="knight" || valeBow(e) && (e.hat==="hood" || e.hat==="kettle")))return fieldHelm(i,e)
    let { kind: t, hat: n, shade: s, team: r, tier: o, trim: a } = e;
    if (t === "villager") e.age <= 2 ? i.shape(14395226, 0, 0, 0, [[10, 21], [12, 21, 21, 16107376], [14, 13, 13, 15711086], [18, 12, 12, r], [23, 10, 10, e.age === 1 ? 15315543 : s]], 10) : i.shape(r, 0, 0, 0, [[10, 16], [13, 17, 17, s], [21, 14, 13, r, -2], [25, 8, 9, s, -8]]);
    else if (n === "cowl" || n === "hood" || t === "slinger") {
      let f = e.priest ? bt : t === "pathfinder" ? Af : r;
      i.shape(f, 0, 0, -4, [[-6, 16, 13], [8, 15, 14], [17, 14, 14, f, 2], [24, 5, 7, f, -3], [t === "longbow" ? 32 : 26, 0, 0, f, t === "longbow" ? -13 : -7]]), i.shape(f, 0, 0, 0, [[10, 13, 15], [13, 15, 16, s], [19, 12, 12]]);
      for (let c of xe) i.rod(f, [c * 11, -1, 7], [c * 10, 13, 7], 4.6, 3.4);
    } else if (n === "cap" || n === "slashed" || n === "feather" || n === "furcap" || t === "windbow") {
      let f = n === "slashed" ? 19 : 15;
      i.at(0, 0, 0, -0.08, 0, 0.12, () => i.shape(r, 0, 0, 0, [[10, f], [13, f + 1, f, s], [16, 13, 13, a], [22, 15, 14, r, -4, 4], [n === "furcap" ? 30 : 24, 8, 9, s, -7, 4]])), i.rod(n === "feather" ? Te : it, [-10, 13, 2], [-17, n === "feather" ? 32 : 25, -14], 4, 0);
    } else if (n === "mitre") i.shape(bt, 0, 0, 0, [[10, 14, 14], [13, 15, 14, Te], [21, 14, 12], [31, 10, 9, r], [41, 0, 0, bt]]), i.box(Te, 0, 19, 11, 4, 17, 3), i.gem(r, 0, 16, 13, 4, 6, 3);
    else if (n === "fur") y3(i, e);
    else if (n === "beads") v3(i, e);
    else {
      if (o >= 2 || t === "manatarms") {
        i.shape(tt, 0, 0, 1, [[-2, 9, 10], [0, 12, 13, a], [5, 13, 15, tt], [6, 14, 15, hi], [10, 14, 14, Kn], [12, 15, 14, tt], [15, 14, 14, r], [22, 13, 13, tt], [26, 6, 7, hi]]);
        for (let c of xe) i.box(Ke, c * 4, 3, 14, 1.6, 3, 1.3), i.gem(a, c * 13, 11, 4, 2.5);
        i.box(a, 0, 9, 14, 2.8, 11, 2.5);
      } else i.shape(tt, 0, 0, -1, [[10, 14], [13, 15, 15, Ke], [16, 14, 14, r], [21, 11, 11, tt], [25, 3, 4, hi]]), i.box(Ke, 0, 9, 12, 2.7, 10, 2);
      (n === "kettle" || t === "pikeman" || t === "crossbow" || t === "spearman") && i.shape(Ke, 0, 0, 0, [[9, 20], [10.5, 21, 21, hi], [15, 14, 14, tt], [17, 13, 13, r]]), e.noble && t !== "legionary" && Cm(i, e, 12, 0.86), (e.noble && t !== "legionary" && t !== "cataphract" || t === "knight" || t === "lancer" || t === "halberdier") && $r(i, e, 0, 27, 0, e.noble ? 39 : 29, r, 14);
    }
  }
  function dT(i, e) {
    let { kind: t, team: n, trim: s, shade: r } = e, o = e.dune && e.tier >= 2 ? 31 : 23;
    if (t === "legionary" || t === "cataphract") {
      i.shape(n, 0, 0, 0, [[o - 4, 7, 4], [o + 3, 15, 5, Te], [o + 15, 26, 6], [o + 19, 22, 5, e.rome ? [Te, it, wr, e.braid][e.variant] : e.braid]]);
      for (let a of xe) i.rod(n, [a * 22, o + 13, 0], [a * 27, o - 3, 0], 4, 1.5);
    } else if (t === "longbow" || t === "yeoman" || t === "falconer" || t === "windbow") {
      let a = t === "yeoman" ? Af : t === "falconer" ? Te : n;
      i.at(valeBow(e)?11:8, 14, valeBow(e)?0:-4, 0, 1.13, -0.35, () => {
        i.panel(it, [[0, 0], [-3, 11], [4, 24], [17, 36], [15, 21], [10, 16], [14, 15], [9, 10], [4, 11]], 1, 3), i.panel(a, [[0, 0], [7, 14], [16, 22], [24, 25], [17, 13], [8, 7]], 2, 3), i.rod(Te, [1, 1, 2], [13, 29, 2], 1, 0.5, 4);
      });
    } else if (t === "handgunner" || t === "zweihander" || t === "dragoon") {
      let a = t === "handgunner" ? it : t === "dragoon" ? Sr : n;
      $r(i, e, 8, o - 2, 3, 34, a, 16), i.rod(s, [8, o - 3, 2], [22, o + 16, -19], 5, 0.1);
    } else if (t === "abbot" || t === "monk") t === "abbot" ? (i.shape(Te, 0, 0, 0, [[14, 15], [18, 16, 16, n], [21, 16, 16, Te], [32, 12, 11, it], [46, 3, 3, bt]]), i.gem(s, 0, 46, 0, 4, 6, 4), i.at(0, 26, 13, -0.38, 0, 0, () => i.gem(3529397, 0, 0, 0, 5, 8, 3))) : i.shape(it, 0, 0, -5, [[8, 14], [16, 15], [23, 11, 11, bt], [29, 3, 4, it]]);
    else if (t === "guard" || t === "manatarms" || t === "arbalest") {
      if (i.gem(s, 0, o - 1, 0, 6, 11, 6), t === "guard" && i.shape(n, 0, 0, 0, [[o - 4, 9], [o + 1, 11, 11, s], [o + 8, 13, 13, n], [o + 17, 3, 4, r, -10]]), t === "arbalest") for (let a of xe) i.rod(a === 1 ? bt : n, [0, o - 3, -1], [a * 10, o + 21, -8], 6, 0.4, 5);
    } else if (t === "huscarl" || t === "berserker") !e.fjord && e.hat !== "fur" && c0(i, e, 14, 15);
    else if (t === "sunlance" || t === "paladin") {
      i.shape(Te, 0, 0, 0, [[15, 16], [19, 17], [21, 17, 17, Ii]]);
      for (let a = 0; a < 7; a++) {
        let f = (a - 3) * 0.895;
        i.rod(a === 3 ? Ii : Te, [14 * Math.sin(f), 19, 14 * Math.cos(f)], [18 * Math.sin(f), a === 3 ? 39 : 32, 18 * Math.cos(f)], 4, 0.2, 4);
      }
    } else if (t === "vanguard") for (let a of xe) i.rod(e.trim, [a * 10, 15, 0], [a * 23, 33, -25], 5, 0);
    else t === "mauler" ? (i.shape(Ke, 0, 0, 0, [[13, 17], [16, 18, 18, tt], [20, 16, 16, Ke], [o + 3, 8, 9, Ke]]), i.gem(tt, 0, o + 3, 0, 6, 12, 6, 4)) : t === "raider" ? (i.rod(n, [0, 15, -12], [0, 25, -24], 6, 4), i.rod(n, [0, 25, -24], [0, 5, -38], 4, 0)) : (t === "slinger" || t === "militia") && i.rod(bt, [0, 14, -12], [10, 8, -24], 4, 1);
  }
  // Sculpted in the existing character's local coordinates. +Y is up, +Z faces
// forward. All pieces bake into the head, torso or articulated sleeve.
const cvInk=0x202337,cvLacquer=0x32364a,cvCord=0xb83828,cvRice=0xe6bb72,
 cvSteel=0x77859a,cvMail=0x4a5061,cvWool=0x80543b,cvIvory=0xffefd0
function dressHat(g,c,rise=24,radius=23,edge=cvRice){
 g.shape(c,0,0,0,[[10,radius-2],[11,radius,radius,edge],[13,radius-2,radius-2,c],[rise-3,7],[rise,3,3,edge]],12)
 for(const k of xe)g.rod(oi,[9*k,11,5],[6*k,-1,7],.9,.7,4)
}
// The lamellae share folded edges. Draw lacing on the same curved surface.
function lacquered(c){return c.japan&&c.kind==="samurai"}
function armourStrip(g,layers,columns,point){
 let prev
 for(const [y,depth,colour] of layers){
  const row=[]
  for(let j=0;j<=columns;j++){
   const p=point(j/columns,y,depth)
   row.push(g.point(...p))
   if(prev&&j){g.tri(colour,prev[j-1],prev[j],row[j]);g.tri(colour,prev[j-1],row[j],row[j-1])}
  }
  prev=row
 }
}
const armourShadow=0x101627,armourRust=0xa4231a
function laced(g,c,point,count,width,spacing,full){
 const iron=c.variant===2?0x64202a:0x232d42,rows=[[0,-1.4],[0,.1,armourShadow],[.83,.55,cvCord]]
 for(let j=0;j<count;j++){
  const y=1+j*spacing
  if(full&&!g.small)rows.push([y+.53,.25,iron],[y+1,.28,c.team])
  rows.push([y+spacing*.68,0,j===count-1?c.team:iron])
  if(!g.small)rows.push([y+spacing*.72,-.35,armourShadow])
  rows.push([y+spacing,.45,j===count-1?forgeGold:c.team])
 }
 rows.push([1+count*spacing,-2,armourShadow])
 armourStrip(g,rows,g.small?full?4:width>4?7:1:width,point)
 if(g.small)return
 for(const x of full?[.12,.19,.45,.55,.81,.88]:[.2,.8]){
  for(let j=0;j<count;j++){
   const y=1+j*spacing
   const dx=full?.021:.029,shift=(x<.5?1:-1)*dx
   armourStrip(g,[[y,.64],[y+spacing*.7,.42,full?cvRice:c.braid]],1,(u,v,z)=>point(x+dx*(u*2-1)+(v>y?shift:0),v,z))
  }
 }
}
function lacquerCoat(g,c){
 const ink=c.variant===2?0x742224:0x1d2539,r=c.rank>=2?cvTrim(c):forgeGold
 g.shape(c.shade,0,0,0,[[-11,16,13],[-8,17,13],[0,13,10],[6,13,10],[20,14,10],[24,12,9],[27,8,8,armourShadow]],g.small?8:12)
 const rx=y=>14.5+2.4*Math.sin((y-4)*.15),rz=y=>11+2.65*Math.sin((y-4)*.15)
 const ring=(a,y,z)=>[Math.sin(a)*(rx(y)+z),y,Math.cos(a)*(rz(y)+z)]
 armourStrip(g,[[4,0],[5,.5,cvRice],[8,0,ink],[9,.45,c.team],[12,0,ink],[13,.5,c.team],[16,0,ink],[17,.55,c.team],[21,0,ink],[22,.45,r],[24,-1,c.shade],[25,-3,ink]],g.small?8:20,(x,y,z)=>ring(x*eo,y,z))
 for(const d of xe){
  g.rod(c.team,[d*10,20,9.5],[d*10,25,-5],2.6,2.3,7)
  g.gem(r,d*9,20.1,11.3,1.65,1.7,1.1,6)
  if(!g.small)for(const a of [.58,.73,1.24,2.46])for(let j=0;j<3;j++){
   const y=5+j*4
   armourStrip(g,[[y,.72],[y+3,.4,a===.58?cvRice:c.braid]],1,(u,v,z)=>ring(d*(a+(u-.5)*.056-(v-y)*.018),v,z))
  }
 }
 if(c.rank){
  const dye=c.rank===1?cvIvory:cvTrim(c)
  armourStrip(g,[[0,0],[.19,0,forgeGold],[.81,0,dye],[1,0,forgeGold]],g.small?4:10,(x,y)=>ring(-.74+1.48*x,6.5+14*x+2.5*y,1.16))
 }
 g.shape(armourShadow,0,0,0,[[-1,16,12.7],[.3,16.4,13.5,ink],[2.8,16.3,13.3,armourRust],[4.5,16,13,cvCord],[5.1,15.4,12,ink]],g.small?9:14)
 g.box(forgeGold,0,2.2,13.4,5,3,1.6)
 for(let j=0;j<8;j++){
  const a=j*ut/4
  const skirt=(x,y,z)=>{
   const q=a+(x-.5)*(.71+.034*y/16),f=1-y/16
   return [Math.sin(q)*(16.6+f*4.6+z),y-16.5+2.3*Math.abs(Math.sin(a)),Math.cos(q)*(14.3+f*5.6+z)]}
  laced(g,c,skirt,3,2,5,false)
 }
 if(!plainBack(c))I3(g,c)
}
function lacquerArm(g,c,d){
 const o=[0,0,0],a=[d*4,-12.7,2],hand=[d*4,-12,16]
 g.rod(c.shade,o,a,6.3,4.4,8)
 g.rod(armourShadow,a,hand,4.85,3.55,g.small?6:9)
 if(!g.small)g.rod(c.team,[d*4,-12.3,7],[d*4,-12,11],4.62,4.05,8)
 g.rod(forgeGold,[d*4,-12.25,10],[d*4,-12,11.3],4.41,4.18,g.small?6:9)
 g.shape(c.shade,d*1.6,0,0,[[-6,6,7],[1,7,8],[4,6,8,c.team],[6,5.8,7,cvLacquer],[7,3.7,4,forgeGold]],10)
 const shell=(x,y,z)=>{
  const f=(x-.5)*2,bend=f*f,flare=1-y/21
  return [d*(7.2+flare*6.6-5.45*bend+z),y-14.3-1.65*bend,-.85-d*f*(10.7+1.7*flare+z*.65)]}
 laced(g,c,shell,4,6,5,true)
 if(!g.small){
  // Reinforced lining and bound ends are visible as the arms rise.
  armourStrip(g,[[0,-1.48],[5,-1.38,c.shade],[6,-1.44,cvCord],[15,-1.38,c.shade],[16,-1.44,oi],[21,-1.45,c.shade]],6,(x,y,z)=>shell(1-x,y,z))
  for(const side of [0,1])armourStrip(g,[[0,0],[1,0,cvCord]],4,(x,y)=>shell(side,x*21,y*2-1.5))
 }
 for(const x of [.13,.87])g.gem(forgeGold,...shell(x,18.8,.52),1.12,1.13,1.13,5)
 g.at(...hand,0,0,0,()=>{
  g.shape(armourShadow,0,0,0,[[-4.7,3],[-3,4.7],[2,4.8],[4.6,3.1,3.1,cvLacquer]],8)
  if(!g.small)for(let y=-2.5;y<4;y+=2.25)g.rod(0x553831,[-d*3,y,3.6],[d*2,y,4.2],1.16,1.09,6)
  if(d>0)return
  g.splitAt=g.vertices.length/3
  const grade=cvHand(c,d)
  if(grade)g.cvMetal=cvMetal[grade]
  naginata(g,grade?{...c,trim:cvTrim(c)}:c)
  g.cvMetal=null
 })
}
const lacquerPivot=new ie(-4,-12,16)

function dressJapan(g,c){
 const hero=c.kind==="samurai",heavy=hero||c.horse||c.tier>=2||c.kind==="marshal", l=c.variant===2?0x76271e:cvInk
 if(c.priest){
  g.shape(c.skin,0,0,0,[[9,13,13],[16,12,12],[20,7,8],[21,2,3]],10)
  if(c.kind==="abbot")dressHat(g,cvRice,28,24,oi)
  return
 }
 if(c.kind==="villager"){dressHat(g,cvRice,24,23,ki);return}
 if(!heavy){
  dressHat(g,c.variant===3?0x772720:cvLacquer,c.bow?29:25,c.bow?24:22,cvInk)
  g.shape(c.team,0,0,0,[[11,c.bow?24:22],[13,c.bow?23:21]],12)
  g.at(0,16,15,-1.03,0,0,()=>Et(g,c,1.6,5.8))
  return
 }
 if(hero){
  // Flared open neck guard with a rolled edge. Leave the face clear.
  const guard=(x,y,z)=>{
    const a=1.03+x*(eo-2.06),f=1-y/16
    return [Math.sin(a)*(16+f*6+z),y-6+Math.cos(a)*2,Math.cos(a)*(15.7+f*5+z)-2]
  }
  laced(g,c,guard,3,14,5,false)
  g.shape(l,0,0,-1,[[10,17,17],[11,19.4,18,forgeGold],[13,19,18,c.team],[17,17.9,17.2],[22,15.6,15.1],[26,12.4,11.6],[29,7,7],[29.9,5,5,Te],[30.7,2,2,forgeGold]],16)
  g.shape(armourShadow,0,0,-2,[[6,16,15],[11,17,16]],14)
  if(!g.small)for(let j=0;j<8;j++){
    armourStrip(g,[[12,19.15],[17,18.18,cvSteel],[22,15.92,cvSteel],[26,12.64,cvSteel],[29,7.29,cvSteel]],1,(x,y,r)=>{
     const a=j*ut/4+(x-.5)*.87/r
     return [Math.sin(a)*r,y,Math.cos(a)*(r-(y===12?1:y===17?.7:y===22?.5:y===26?.8:0))-1]})
  }
  armourStrip(g,[[0,20],[1,20,forgeGold],[2,19,l],[3,16,l]],g.small?5:10,(x,y,r)=>{
    const a=(x-.5)*2.28
    return [r*Math.sin(a),y+10-1.25*Math.cos(a),r*Math.cos(a)+.6]})
  for(const d of xe)g.at(d*15,11,10,-.22,d*.51,-d*.22,()=>{
    g.panel(l,[[-4,-4],[3,-5],[5,3],[3,6],[-4,5]],2,4)
    g.rod(Te,[-4,4,2.2],[4,4,2.2],.6,.7,5)
    g.gem(Te,0,0,2.3,2.3,2.3,1.1)
  })
  g.shape(armourShadow,0,0,6,[[-5,7,9],[-3,10,11,armourRust],[0,11,11,cvCord],[3,11,10,armourRust],[4,11,9,forgeIron]],12)
  g.gem(armourRust,0,3.5,15,3.3,2.2,3)
  if(!g.small)for(let j=-2;j<=2;j++)g.box(armourShadow,j*1.7,-.55,16.7-.11*j*j,.85,1.55,.7)
 }else{
 // Broad laced neck skirt and turned-back side tabs. Keep the face clear.
 for(let k=0;k<3;k++){
  const y=9-5*k,w=16+k*2.8
  g.shape(l,0,0,-10,[[y-6,w,10+k*1.4],[y-4,w,10+k*1.4,k===2?cvCord:c.team],[y+1,w-2,9+k*1.4]],10)
  for(const d of xe)g.at(d*(w-3),y-2,-1,0,-d*.16,d*.32,()=>{
   g.box(l,0,0,0,6,6,21);g.box(k===2?cvCord:c.team,0,-2,0,6.8,1.8,21.6)
  })
 }
 g.shape(l,0,0,0,[[10,17,17],[13,19,18,c.team],[18,17,17],[25,13,13],[29,6,6],[30,4,4,Te]],12)
 for(let a=0;a<8;a++){
  const x=Math.sin(a*ut/4),z=Math.cos(a*ut/4)
  g.rod(a%2?cvSteel:cvLacquer,[15*x,18,15*z],[5*x,29,5*z],1.6,1,4)
 }
 g.box(l,0,12,16,29,3.5,10)
 for(const d of xe){
  g.at(d*16,12,10,-.3,d*.38,-d*.22,()=>{
   g.box(l,0,0,0,9,11,4);g.box(Te,0,4,0,9.4,1.6,4.5);g.gem(Te,0,0,2.3,2.7,2.7,1)
  })
 }
 }
 if(hero||c.kind==="marshal"){
  if(!hero)g.shape(Kn,0,0,5,[[-5,9,9],[0,12,11],[4,12,11,cvCord]],8)
  for(const d of xe)g.at(0,15,18,0,d<0?ut:0,0,()=>{
   const shape=c.variant===2?[[0,1],[12,4],[22,12],[29,24],[27,10],[19,2],[6,-2]]:[[0,1],[13,10],[30,31],[30,14],[20,4],[7,-1]]
   g.panel(Te,shape,2,4)
   if(hero&&!g.small){
    const y=c.variant===2?12:19
    g.panel(forgeGold,[[4,0],[15,6],[28,y],[30,c.variant===2?10:14],[20,4],[7,-1]],2.12,.08)
   }
   g.rod(Ii,[7,5,2.2],[20,c.variant===2?10:18,2.2],1.4,.8,4)
  })
  g.rod(c.variant===1?cvCord:Te,[0,21,18],[0,21,22],6.5,6.5,10)
  g.gem(Ii,0,21,23,3.5,3.5,1)
 }else g.gem(Te,0,18,18,5,9,3,4)
}
function dressNord(g,c){
 if(c.kind==="villager"||c.priest||c.light&&!c.horse&&!c.shock){
  const wool=c.priest?cvIvory:c.variant%2?cvWool:c.shade
  g.shape(wool,0,0,-2,[[8,14],[12,16,16,c.team],[16,15],[22,10,11,wool,-3],[23,5,5,wool,-4]],10)
  return
 }
 g.shape(cvMail,0,0,-5,[[-4,14,10],[0,15,11],[12,14,11]],8)
 g.shape(cvSteel,0,0,0,[[10,15],[13,16,16,cvInk],[16,16,16,tt],[23,12,12],[27,5,5]],10)
 for(let k=0;k<4;k++)g.at(0,0,0,0,k*ut/2,0,()=>{
  g.rod(cvMail,[0,14,16],[0,26,7],2,1.6,4);g.rod(cvMail,[0,26,7],[0,28,0],1.8,1.5,4)
 })
 g.box(Ke,0,7,13,3.7,15,3)
 for(const d of xe){
  g.rod(Ke,[0,10,13],[d*8,13,13],2.1,2.5,5)
  g.rod(Ke,[d*8,13,13],[d*13,7,9],2.5,2,5)
  g.rod(Ke,[d*13,7,9],[d*7,3,12],2,1.5,5)
  g.rod(Ke,[d*7,3,12],[0,5,13],1.5,1.3,5)
 }
 g.gem(c.team,0,28,0,4,2,4)
}
function dressEastRome(g,c){
 if(c.priest){g.shape(cvInk,0,0,-4,[[-9,14,10],[10,15],[15,15,15,wr],[24,14],[25,15,15,cvInk]]);return}
 if(c.kind==="villager")return fT(g,{...c,tier:0})
 const bronze=0xad7440
 g.shape(cvMail,0,0,-6,[[-8,17,12],[-5,17,12,bronze],[10,15,12]])
 g.shape(cvSteel,0,0,0,[[10,16],[13,17,17,bronze],[16,16,16,Te],[25,10,10],[33,3,3,Ke]],10)
 for(const d of xe){
  g.rod(Te,[d*14,14,5],[d*2,32,1],1.6,1,4)
  g.rod(bronze,[d*12,10,7],[d*10,-5,7],4.5,3.2,5)
 }
 g.box(Te,0,8,13,3,13,2)
 g.gem(c.team,0,32,0,5,4,5)
 if(c.horse||c.tier>=2||c.kind==="legionary"){
  g.rod(wr,[0,34,0],[0,39,-8],3,5);g.rod(wr,[0,39,-8],[0,21,-23],5,2)
 }
}
function dressSaffron(g,c){
 if(!c.priest&&c.kind!=="villager"&&(c.tier>=2||c.horse)){
  g.shape(cvMail,0,0,-6,[[-9,15,11],[-6,16,11,Te],[11,14,12]])
  g.shape(cvSteel,0,0,0,[[9,16],[12,17,17,Te],[16,18,18],[23,16,16],[28,10,10],[35,3,3,Te],[39,1]],12)
  for(let k=0;k<10;k++)g.at(0,0,0,0,.2*k*ut,0,()=>g.rod(k%2?tt:Ke,[0,15,18],[0,30,8],1.7,1,4))
  g.box(Te,0,11,17,3,21,2);g.gem(c.team,0,16,18,3.5,4,1.7)
 }else{
  oT(g,c)
  g.at(0,0,0,0,0,.19,()=>g.shape(cvIvory,0,0,0,[[14,18,18],[18,19,19],[21,17,17,c.priest?0x33765e:c.team]],12))
  g.rod(cvIvory,[12,16,-8],[15,-6,-15],4.7,3,5)
 }
}
function dressVale(g,c){
 if(c.kind==="villager"||c.priest)return f0(g,c)
 if(c.light||c.bow){
  g.shape(0x304934,0,0,-4,[[-7,15,11],[9,15,12],[17,15,14],[24,9,11,0x4a7046,-6],[25,1,2,0x304934,-20]],9)
  for(const d of xe)g.rod(0x496641,[d*11,13,7],[d*11,-3,8],4.7,4)
  return
 }
 if(c.horse&&c.tier>=2||c.noble){
  g.shape(cvSteel,0,0,1,[[-3,12,14],[0,14,16,Te],[6,15,17],[9,15,17,Kn],[12,16,17,hi],[23,15,16,tt],[26,14,14,Te],[27,13,13,Ke]],10)
  g.box(Te,0,12,17,3.8,28,3)
  for(const d of xe)for(let x=1;x<3;x++)g.box(Kn,d*x*4,3,16.3,1.8,4,2)
  if(c.noble||c.kind==="sunlance")$r(g,c,0,26,0,24,c.team,15)
 }else{
  g.shape(cvMail,0,0,-4,[[-7,14,10],[9,14,11],[13,13,10]])
  g.shape(tt,0,0,0,[[8,23,22],[10,24,23,hi],[15,15,15,cvSteel],[18,14,14,c.team],[24,10,10,tt],[26,5,5,hi]],12)
 }
}
function dressHead(g,c){
 const civilian=c.kind==="villager"||c.priest
 if(c.japan)return dressJapan(g,c)
 if(c.fjord)return dressNord(g,c)
 if(c.rome)return dressEastRome(g,c)
 if(c.dune)return dressSaffron(g,c)
 if(c.jade){
  if(c.kind==="ironmonk"||civilian)return v3(g,c)
  if(c.light&&!c.horse&&!c.tier&&c.variant!==1)return dressHat(g,0x972c24,27,23,cvInk)
  v3(g,{...c,light:false,variant:c.variant})
  if(c.kind==="longbow"||c.kind==="billman"||c.kind==="pavise"||c.kind==="slinger")return
  g.shape(cvInk,0,0,-7,[[-6,16,10],[-3,17,10,wi],[9,16,11]],9)
  g.rod(Te,[0,28,0],[0,36,0],3.3,2.6)
  return
 }
 if(c.spain){
  if(civilian)return c.priest?(f0(g,c),dT(g,c)):cT(g,c)
  if(c.light&&c.tier===0&&c.variant===3)return cT(g,c)
  cT(g,{...c,tier:Math.max(1,c.tier)})
  g.at(0,0,0,0,ut/2,0,()=>{
   g.panel(cvSteel,[[-19,13],[-13,30],[-4,38],[6,39],[15,30],[19,13],[7,21],[-5,22]],1.9,3.8)
   g.rod(hi,[-11,31,0],[1,38,0],2,1.5,4)
  })
  return
 }
 if(c.france){
  if(civilian||c.light||c.kind==="herald"){
   lT(g,c);if(c.priest)dT(g,c)
   else g.rod(cvIvory,[-10,13,8],[-13,-5,-10],3,2.3,5)
   return
  }
  lT(g,c)
  g.shape(cvMail,0,0,-5,[[-9,20,13],[-6,19,13,tt],[1,15,12],[9,14,11]],10)
  if(c.tier>=2){
   g.shape(cvSteel,0,0,7,[[-3,7,10],[2,13,17],[5,14,17,tt],[7,13,14,hi],[8,11,12,Kn]],8)
   for(const d of xe)g.box(Ke,d*5,3,22,1.4,4,2)
  }
  return
 }
 dressVale(g,c)
 if(c.priest)dT(g,c)
}
function dressStandard(c){
 return c.kind==="marshal"||c.japan&&(c.kind==="samurai"||(c.horse||c.tier>=2)&&!c.gun&&!c.bow&&c.variant!==3)
}
// Equipment fits only the named lines. Leave marksmen's moving grips alone.
const armourLines={
 japan:new Set(["spearman","pikeman","archer","yumi","halberdier","guard"]),
 france:new Set(["knight","gendarme","sergeant","guard","champion","halberdier","manatarms","vanguard"]),
 spain:new Set(["knight","paladin","guard","champion","halberdier","rodelero"]),
 rome:new Set(["legionary","cataphract","champion","guard","halberdier","vanguard"]),
 fjord:new Set(["knight","huscarl","champion","guard","halberdier"])
}
function fitted(c){return armourLines[c.faction]?.has(c.kind)}
function rankBand(g,c,point){
 if(!c.rank)return
 const gold=c.rank>=2?forgeGold:forgeEdge
 armourStrip(g,[[0,0],[.23,0,oi],[.82,0,gold],[1,0,oi]],g.small?5:10,(t,h)=>point(t,h))
}
function ashigaru(g,c){
 const light=c.kind==="archer"||c.kind==="spearman",ink=c.variant===2?0x73222a:cvInk
 const profile=(a,y,z)=>{
  const f=Math.sin((y-5)*.151)
  return [Math.sin(a)*(15+2.87*f+z),y,Math.cos(a)*(11.8+2.44*f+z)]}
 g.shape(c.shade,0,0,0,[[-11,15.7,12.4],[-5,15,11.4],[4,13,10],[22,14,10],[26,9,8]],10)
 const rows=[[4,0],[5,.35,cvCord]]
 for(let j=0;j<3;j++){
  const y=j*5.5+5
  rows.push([y+3.93,0,light&&j===0?c.shade:ink],[y+4.42,-.36,armourShadow],[y+5.5,.47,c.team])
 }
 rows.push([23,0,ink],[24,-1,light?cvCord:forgeGold],[25,-3,c.shade])
 armourStrip(g,rows,g.small?9:14,(x,y,z)=>profile(x*eo,y,z))
 for(const d of xe){
  armourStrip(g,[[5,0],[11,0,oi],[18,0,oi],[23,0,oi]],1,(t,y)=>profile(d*(.54+t*.132),y,1.01))
  if(!g.small)for(let y of [8,13.5,19])g.gem(light?cvCord:forgeGold,...profile(d*.61,y,1.12),.93,1,.83,5)
 }
 rankBand(g,c,(x,h)=>profile(1.48*x-.74,6+14*x+2.58*h,1.65))
 g.shape(oi,0,0,0,[[-.5,16.5,13],[.69,16.65,13.35,cvCord],[3.7,16.55,13.3,c.team],[5,15.96,12.71,ink]],g.small?9:12)
 for(let j=0;j<6;j++){
  const point=(x,y,z)=>{
   const f=1-y/15,a=j*eo/6+(x-.5)*(.98+.03*f)
   return [Math.sin(a)*(16.35+f*3.74+z),y-14.8+1.8*Math.abs(Math.sin(a)),Math.cos(a)*(13+5.23*f+z)]}
  const bands=[[0,-.72],[.87,.25,cvCord],[4,0,ink],[5,.35,c.team],[9,0,ink],[10,.35,c.team],[14,0,ink],[15,.28,c.team]]
  armourStrip(g,bands,g.small?1:2,point)
 }
 if(dressStandard(c))I3(g,c)
}
function ashigaruShoulder(g,c,d){
 // Shorter, more upright bow-side plates clear the draw.
 const bow=c.kind==="yumi",h=bow?15:18
 if(!bow)g.shape(c.shade,d*2,0,0,[[-5,5,6],[1,7.6,8.8],[4,6.4,7.9,c.team],[6.2,4.8,5.6,cvLacquer]],9)
 else g.rod(c.shade,[d*4,3,0],[d*9,4,0],4.5,2.8,6)
 const edge=(u,y,z)=>{
  const f=1-y/(h+1),v=(u-.5)*2
  return [d*(9.35+f*(bow?4.8:5.6)-4.7*v*v+z),y-h+6.3-1.6*v*v,-.9-d*v*(10.8+f+z*.44)]}
 laced(g,c,edge,3,5,h/3,true)
 if(!g.small)armourStrip(g,[[0,-1.4],[h,-1.5,c.shade]],5,(x,y,z)=>edge(1-x,y,z))
}
function plateFront(g,c){
 const french=c.france,spanish=c.spain,roman=c.rome
 const point=(a,y,d)=>{
  const arch=Math.sin((y-4)*.146)
  return [Math.sin(a)*(14.85+3*arch+d),y,Math.cos(a)*(11.57+3.22*arch+d)]}
 const band=(rows,steps=g.small?8:14)=>armourStrip(g,rows,steps,(t,y,z)=>point(eo*t,y,z))
 const h=c.horse?-4:-12
 g.shape(c.shade,0,0,0,[[h,16,12],[h+1.3,16,12,c.trim],[2,14,11,c.team],[21,14,10],[26,8,8]],10)
 if(roman){
  const rows=[[4,0]]
  for(let j=0;j<4;j++){
   const y=4+j*4.46
   rows.push([y+.81,.74,Te],[y+3.78,.1,j%2?bronzeTone:xi],[y+4.46,-.13,oi])
  }
  rows.push([24,-1,wr],[26,-3,Te])
  band(rows)
  for(const d of xe){
   armourStrip(g,[[5,0],[11,0,oi],[17,0,oi],[22,0,oi]],1,(x,y)=>point(d*(.39+.14*x),y,1.17))
   if(!g.small)for(let j=0;j<4;j++)g.gem(Te,...point(d*.46,6+j*4.45,1.33),1.21,1,.86,5)
  }
  g.shape(wr,0,0,0,[[h-3,17.8,13.25],[h,18.2,13.9,Te],[3,15,12,c.team]],12)
  if(!c.horse)for(let j=-3;j<=3;j++){
   const a=j*.365
   armourStrip(g,[[h-4,.5],[h-2,1,Te],[h,1,oi],[2,0,j%2?ft:oi]],g.small?1:2,(u,y,z)=>{
    const v=a+.315*(u-.5),w=1-y/16
    return [Math.sin(v)*(15.6+w*2.5+z),y+1.8*Math.abs(j)/3,Math.cos(v)*(12.36+w*2.34+z)]})
  }
  g.gem(Ii,-10,21,13,3.7,3.7,2.6)
 }else{
  band(g.small?[[3,0],[8,.56,forgeIron],[16,.2,forgeBlue],[22,.47,tt],[26,-3,c.trim]]:[[3,0],[5,.4,forgeIron],[7,0,forgeBlue],[8,.56,forgeEdge],[10,.08,forgeIron],[15,.27,forgeBlue],[20,.1,tt],[22,.23,forgeEdge],[24,-.6,forgeIron],[26,-3,c.trim]])
  if(french){
   const bottom=c.horse?4:c.kind==="guard"?-16:-14
   const tabard=(t,y,z)=>{
    const a=(t-.5)*(1.62+.19*Math.cos(y*.26))
    return y>=4?point(a,y,z+1.07):[Math.sin(a)*(16-y*.13),y+Math.abs(a)*Math.max(0,-y)*.15,Math.cos(a)*(13.2+z-y*.1)]}
   const rows=[[bottom,.15],[bottom+1.1,.28,c.trim],[6,.14,c.team],[11,.3,c.team],[16,.14,c.team],[21,.12,c.team],[22,.12,c.trim]]
   armourStrip(g,rows,g.small?5:10,tabard)
   armourStrip(g,rows.map(([y,z])=>[y,z+.37,cvIvory]),2,(t,y,z)=>tabard(.128+t*.145,y,z))
   g.at(1.05,14,16.47,0,0,0,()=>Et(g,c,0,5.92))
  }
  if(spanish){
   armourStrip(g,[[0,0],[.17,0,Te],[.89,0,ls],[1,0,Te]],g.small?6:11,(x,y)=>point(-.92+1.8*x,3.5+15*x+5.6*y,1.08))
   for(const d of xe)g.rod(d>0?ls:Te,[-11,3,8],[-15+d*2,-10,3+d*3],2.5,1.3,5)
  }
 }
 const rim=c.rank>=2?Te:c.rank?forgeEdge:ft
 g.shape(oi,0,0,0,[[.25,16,13.52],[1.11,16.25,13.52,rim],[4,16.25,13.45,spanish?ls:ft],[5,16.01,13.25,rim]],g.small?9:14)
 g.box(c.trim,0,2.6,13.68,5,3.16,1.4)
 if(c.rank)for(const d of xe)g.gem(rim,...point(d*.67,20.24,1.33),1.89,1.88,1.15,5)

}
function westernBell(g,c,d){
 const rim=c.france?forgeEdge:Te,body=c.france?forgeBlue:cvSteel
 const rows=[[-10,7.4,8.4],[-8.88,8.05,8.8,rim],[-6.37,7.9,8.6,body],[-5.86,8,8.69,forgeIron],[-5.1,9.57,10.2,rim],[-2.36,9.4,9.95,body],[-1.65,9.38,9.97,forgeIron],[-.56,10.58,11.2,c.trim],[1.45,10.53,11.2,c.team],[5,9,9.78,body],[7.2,6.16,6.84,tt],[8,3,3,rim]]
 g.shape(forgeIron,0,0,0,(g.small?rows.filter((r,j)=>![2,4,6,10].includes(j)):rows).map(([y,x,z,col])=>[y,x,z,col,0,d*(2.29-.084*y)]),g.small?7:11)
 if(c.spain)for(const a of g.small?[0]:[-1,0,1])g.gem(a?it:ls,d*(a?10:12.55),.17,a*6.14,1.63,4.3,1.76,5)
 if(c.france&&!g.small)for(const q of [-1,1])g.gem(c.trim,d*10.8,.65,q*6.33,1.18,1.25,1.14,5)
}

function dressCoat(g,c){
 const vill=c.kind==="villager",holy=c.priest||c.kind==="ironmonk"
 if(vill||holy){
  if(c.japan||c.jade){
   const dye=holy?(c.jade?Sr:0x4c423e):c.shade
   g.shape(dye,0,0,0,[[-19,19,15],[-16,19,15,c.team],[4,16,12],[22,18,13],[25,13,11]])
   g.rod(cvIvory,[12,24,11],[-8,6,14],2,2.2,4)
   g.rod(holy?cvRice:c.team,[-12,24,11],[12,5,14],3.4,3,4)
   g.shape(c.team,0,0,0,[[1,17,14],[6,17,14]],8)
   if(holy)for(let j=-3;j<=3;j++)g.gem(cvWool,j*3.6,14+Math.abs(j)*2,15,2.2,2.4,2,4)
   return
  }
  gT(g,c);return
 }
 if(c.japan){
  const heavy=c.horse||c.tier>=2||c.kind==="samurai",dye=c.variant===2?0x76271e:cvInk
  g.shape(dye,0,0,0,[[0,16,13],[6,16,13,c.team],[18,19,14],[23,17,14],[24,16,14,cvCord]],8)
  for(let j=0;j<3;j++){
   const y=8+5*j
   g.box(j===2?dye:cvLacquer,0,y+2,13,27+j,5,3)
   g.box(j===0?cvCord:c.team,0,y,15,27+j,1.7,1.8)
  }
  for(const d of xe)g.rod(heavy?Te:cvCord,[d*10,22,15],[d*9,7,15],1.1,1,4)
  g.shape(cvCord,0,0,0,[[1,17,14],[4,17,14],[6,17,14,c.team]],8)
  if(!c.horse)for(const k of [-1,0,1])g.at(k*14,-1,k?10:15,-.21,k*.82,k*.17,()=>{
   g.box(dye,0,-7,0,14,18,3)
   for(let j=0;j<3;j++)g.box(j===2?cvCord:c.team,0,-3-5*j,2,14,1.8,1.8)
  })
  if(c.kind!=="marshal"&&dressStandard(c))I3(g,c)
  return
 }
 gT(g,c)
 if(c.jade){
  g.shape(wi,0,0,0,[[4,17,14],[6,17,14,cvInk],[21,19,15],[24,15,13,c.team]],8)
  for(let j=0;j<3;j++)for(let k=-2;k<=2;k++)g.gem(Te,5*k,8+5*j,14.5-Math.abs(k),1.5,1.5,1.2,4)
  g.box(cvInk,0,16,15,2,16,1)
 }else if(c.rome){
  for(let j=0;j<3;j++){
   g.box(j===1?bronzeTone:cvSteel,0,9+j*5,14,26,4.8,2)
   g.box(Te,0,7+j*5,15.4,26,1.5,1)
   for(let k=-2;k<=2;k++)g.box(oi,k*5+(j%2?1:-1),9+j*5,15.3,1,3.3,1)
  }
 }else if(c.fjord){
  g.shape(c.tier||c.shock?cvMail:c.team,0,0,0,[[4,17,14],[7,17,14,cvWool],[18,19,15]],9)
  g.rod(cvWool,[13,22,14],[-11,6,15],2.8,2.3,4);g.gem(Te,10,20,16,3.8)
 }else if(c.france){
  g.panel(c.team,[[-13,23],[13,23],[11,2],[-11,2]],15,1.6)
  g.box(cvIvory,-7,13,16,4.8,21,1.8);Et(g,c,17,7)
 }else if(c.spain){
  g.shape(cvSteel,0,0,0,[[4,15,12],[9,17,14],[17,19,15],[23,15,13,tt]],9)
  g.rod(ls,[14,24,12],[-12,4,15],4.5,3.4,5)
 }else if(!c.dune){
  g.panel(c.team,[[-13,22],[13,22],[10,2],[-10,2]],14,1.5)
  g.box(cvIvory,0,13,15,4.6,21,1.4);g.box(cvIvory,0,15,15,25,4,1.5)
  g.gem(Te,0,15,16,4.2,4.2,1.6,6)
 }
}
const bronzeTone=0xb8783e
function wearsOsode(c){
 return c.japan && !c.horse && (c.kind==="pikeman" || c.kind==="samurai" || c.kind==="yumi")
}
function dressSleeve(g,c,side){
 if(c.priest||c.kind==="villager"){
  g.shape(c.team,0,0,0,[[-10,8,8],[-7,9,10,c.japan||c.jade?cvRice:c.braid],[2,10,10],[6,6,7]],7)
  return
 }
 if(c.japan){
  if(!wearsOsode(c))return
  if(fitted(c))return ashigaruShoulder(g,c,side)
  const n=c.tier>=2?4:c.tier||c.bow?3:2
  g.at(side*7,5,-1,0,0,side*.29,()=>{
   for(let j=0;j<n;j++){
    g.box(j===0?c.team:cvInk,0,-6*j,0,9,6,26)
    g.box(j===n-1?cvCord:c.team,0,-6*j-2,0,10,2,27)
   }
   for(const d of xe)g.box(n===4?Te:cvCord,side*5,-(n-1)*3,d*8,1.6,6*n,2.2)
  })
  return
 }
 if(c.fjord){
  g.shape(c.shock?cvWool:cvMail,0,0,0,[[-9,9,10],[-6,10,10,c.team],[1,11,12],[5,8,9,cvSteel]],8)
  return
 }
 vT(g,c,side)
}

  function cvOriginal(c){return c.fjord||c.dune||c.rome||c.faction==="vale"}
function north(c){return c.fjord&&(c.kind==="knight"||c.kind==="huscarl")}
function west(c){return c.spain&&(c.kind==="knight"||c.kind==="paladin")}
function east(c){return c.jade&&(c.kind==="guard"||c.kind==="champion")}
function south(c){return c.dune&&(c.kind==="guard"||c.kind==="vanguard")}
function circlet(g,c){
 const nord=north(c),sun=south(c),jade=east(c),gold=c.rank>=2?honey:gilt
 const riding=c.horse
 const ink=jade?0x192b35:nord?0x242831:gunmetal
 const rim=nord?forgeEdge:gold
 const dark=c.variant===2?oxblood:ink
 g.shape(c.skin,0,0,1,[[-2,7,7],[0,10,10],[7,11.6,11.4],[15,11,11],[18,8,7]],10)
 for(const d of xe)g.rod(Kn,[d*1.56,7.41,12.13],[d*8.54,7.8,10.62],1.24,1.71,6)
 g.gem(c.skin,0,5.2,12.01,2.12,2.84,2.6,6)
 if(nord){
  // Forged spectacle mask over the beard. Horns follow the bowl before lifting.
  g.shape(c.hair,0,0,9,[[-9,1.5,2,c.hair,3.6],[-4,7,4,c.hair,2.9],[1,10.5,5.3,c.hair,1],[4,9.7,4.3]],10)
  g.shape(ink,0,0,-2,[[9,15,16],[10.67,17,18,rim],[13.5,16.7,17.7,dark],[14.63,16.4,17.8,gilt],[18,15,16,forgeBlue],[23,12,12,forgeBlue],[26,6,7,tt],[28,2,2,rim]],g.small?10:16)
  for(const d of xe){
   g.at(d*11.45,3,6,0,d*.58,-d*.17,()=>g.shape(forgeIron,0,0,0,[[-9,1.2,1],[-5,4.6,2.7,rim],[4,5.57,3,forgeBlue],[8,5,3,oi]],7))
   g.rod(forgeIron,[0,9,15.4],[d*10,10.15,12.4],2,2.35,6)
   g.rod(rim,[d*2,6.8,14],[d*7,3.4,13.44],.95,.83,5)
   g.rod(rim,[d*7,3.4,13.44],[d*11.48,8.9,11.5],.88,1.22,5)
   g.rod(gilt,[d*13,14,0],[d*18,15,0],5.3,5.2,8)
   g.rod(linen,[d*17.5,15,0],[d*23,19,-1.55],4.9,3.47,7)
   g.rod(linen,[d*23,19,-1.55],[d*26,25,-3.4],3.55,1.98,7)
   g.rod(0xfff7db,[d*26,25,-3.4],[d*25.2,31,-6.5],2,0,6)
   if(!g.small)for(let j=0;j<3;j++)g.gem(rim,d*(5+3.7*j),12,14.97-j*2.32,.97)
  }
  g.rod(gilt,[0,2,15],[0,13,16.6],1.64,2.29,6)
  g.rod(gilt,[0,13,16.6],[0,23,10.7],2.29,1.21,6)
  g.rod(gilt,[0,23,10.7],[0,28,0],1.21,1.09,5)
  g.gem(c.team,0,13.25,17.9,2.1,2.7,1.63,5)
  return
 }
 if(sun){
  // Wrapped cream layers frame the eyes and fold over the mail veil.
  g.shape(c.shade,0,0,0,[[-7,10,10],[-4,14,13,c.team],[1,14.7,15,c.shade],[5,14.5,15.2,c.team],[6,13,14,gold]],12)
  for(const d of xe)g.rod(linen,[d*12,12,4],[d*14,-6,-2],3.8,4,7)
  g.shape(ink,0,0,0,[[10,13,14],[12,17,18,gilt],[16,18,18,c.shade],[22,16,16,c.team],[28,10,10,bronzeTone],[32,4,4,honey],[35,0,0]],12)
  for(let j=0;j<3;j++)g.at(0,14+3.6*j,-1,(j-1)*.19,0,(j%2?1:-1)*.19,()=>g.shape(linen,0,0,0,[[-2.7,15,16],[-1.4,18.5-j*.62,19.24-j*.46,0xb89b79],[1.8,18.05-j*.61,19-j*.46,linen],[3.3,16,16,cvIvory]],g.small?10:14))
  const captain=c.kind==="vanguard"
  for(const d of xe)g.rod(gilt,[d*14,19,-4],[d*(captain?27:21),captain?35:29,-8],captain?4.5:3.2,.14,6)
  if(captain)g.shape(gilt,0,0,0,[[23,12,12],[26,11,11,honey],[28,9,9,c.team],[32,6,6,honey],[43,0,0,gilt]],10)
  g.at(0,17,19.4,0,0,0,()=>{g.gem(gilt,0,0,0,5.35,7.4,2.56,6);g.gem(c.team,0,0,1.48,3.36,4.85,2.26,5)})
  g.rod(c.team,[8,16,-11],[16,0,-21],4.2,4.4,5)
  return
 }
 if(jade){
  // Split neck lames leave the front open below the flared brim.
  armourStrip(g,[[-8,19],[-7,19.84,gold],[-3,18.92,dark],[-2,19.12,enamel],[2,18,ink],[3,18.32,gold],[7,16,ink],[11,14.3,enamel]],g.small?8:14,(x,y,r)=>{
   const a=.88+x*(eo-1.76)
   return [Math.sin(a)*r,y+Math.cos(a)*3,Math.cos(a)*r-2]})
  g.shape(ink,0,0,-1,[[9,16,16],[10,21.56,21.56,gold],[11,22,22,honey],[12.45,20.4,20.4,enamel],[14,16.8,17.3,ink],[16,16,16,gilt],[21,14.86,15.1,dark],[25,11.1,11.5,gunmetal],[28,5.14,5.3,bronzeTone],[31,3,3,honey]],g.small?12:18)
  g.gem(gilt,0,16,15.7,4.1,6.43,1.77,4);g.gem(c.team,0,16,16.8,2.38,3.8,1.32,4)
  for(const d of xe){
   g.rod(gilt,[d*12.45,13,10.46],[d*9,23,8],1,.67,5)
   g.rod(gilt,[d*9,23,8],[0,29,0],.83,.78,5)}
  const tuft=c.kind==="champion"?c.team:enamel
  g.shape(tuft,0,0,0,[[28,3,3],[33,6,5,tuft,-1],[37,5,9,tuft,-5],[38.5,2,5,tuft,-7]],8)
  g.rod(tuft,[0,35,-8],[0,28,-19],5.1,4.46,7)
  g.rod(tuft,[0,28,-19],[0,16,-24],4.47,1.2,7)
  return
 }
 // Swept morion with a rolled edge rising at both points.
 const brim=(x,y,w)=>{
  const a=x*eo,q=Math.cos(a)
  return [w*Math.sin(a),y+6.5*q*q,1.19*q*w]}
 armourStrip(g,[[6,14],[7,21,forgeIron],[8.41,21.7,honey],[9.74,20.5,tt],[10.59,15,forgeBlue]],g.small?12:20,brim)
 g.shape(gunmetal,0,0,-1,[[7,14,14],[13,15.56,16,forgeBlue],[17,15.1,16,tt],[19,14.2,14.5,c.team],[23,11,12,tt],[26,5.2,6,forgeEdge],[27,0]],14)
 for(let d of xe){
  g.rod(oi,[d*12,11,3],[d*7,-.5,11],2.16,1.51,6)
  g.rod(forgeBlue,[d*13,10,3],[d*11,-2,7.4],3.26,2.64,6)
 }
 g.at(0,0,0,0,ut/2,0,()=>{g.panel(gilt,[[-16,14],[-13,24],[-8,30],[3,33],[13,27],[18,15],[8,19],[-3,21]],1.7,3.4)
  for(let d of xe)g.at(0,0,0,0,d<0?ut:0,0,()=>g.panel(forgeEdge,[[-12,18],[-10,24],[1,31],[9,28],[14,19],[0,23]],1.83))})
 const plume=c.kind==="paladin"?linen:0xb61b20
 g.at(-9,17,-8,.06,.26,.31,()=>{
  g.shape(plume,0,0,0,[[0,1,2],[8,3.64,4.4],[16,3.73,7,plume,-3],[20,2,6,plume,-6],[22,0,2,plume,-8]],7)
  g.rod(plume,[0,17,-7],[0,10,-18],4.2,.1,7)})
 g.rod(c.hair,[-4,2,12],[4,2,12],1.21,1.2,5)
}
function roundel(g,c){
 const nord=north(c),desert=south(c)
 const radius=nord?c.horse?18.66:21.7:desert?17.9:17.12,n=g.small?10:16
 const ring=(z,w,col)=>[z,w*radius,col]
 armourStrip(g,[ring(-2,.92),ring(-1.34,1,oi),ring(.75,1,nord?forgeBlue:gilt),ring(1.33,.955,nord?forgeEdge:honey),ring(1.36,.89,gunmetal),ring(1.68,.85,c.shade),ring(2.91,.52,c.team),ring(3.37,0,c.team)],n,(x,z,w)=>[w*Math.sin(-x*eo),w*Math.cos(x*eo),z])
 g.rod(oi,[0,0,-2],[0,0,-1.45],radius*.924,radius*.92,n)
 if(nord){
  for(let k=0;k<4;k++){
   const a=k*ut/2+.77
   const point=(u,y,r)=>[Math.cos(a+u)*r,Math.sin(a+u)*r,y]
   armourStrip(g,[[3.6,.24*radius],[3.36,.54*radius,linen],[2.43,.8*radius,linen]],g.small?1:2,(t,z,r)=>point((.5-t)*(r<.6*radius?.51:.07),z,r))
  }
  g.rod(gilt,[0,0,3.17],[0,0,4.44],7.18,7.36,12)
  g.gem(forgeBlue,0,0,4.3,6.33,6.33,4.61,9)
  g.gem(forgeEdge,0,0,7.43,4,4,1.87,7)
 }else{
  g.rod(nord?oi:forgeIron,[0,0,3],[0,0,3.72],radius*.76,radius*.73,n)
  g.rod(desert?c.team:enamel,[0,0,3.72],[0,0,4.4],radius*.66,radius*.63,n)
  Et(g,c,4.42,radius*.51)
 }
 if(!g.small)for(let j=0;j<10;j++)g.gem(gilt,Math.cos(.2+j*eo/10)*radius*.906,Math.sin(.2+j*eo/10)*radius*.906,1.4,.95,.95,.81,5)
}

function regalia(c){
 return north(c)||west(c)||east(c)||south(c)||c.rome&&(c.kind==="cataphract"||c.kind==="legionary")||
 c.france&&(c.kind==="knight"||c.kind==="gendarme"||c.kind==="sergeant")
}
const enamel=0x8e1821,oxblood=0x471527,gilt=0xc88630,honey=0xf0bf64,linen=0xffedcc,gunmetal=0x253346
function newHelm(g,c){
 if(north(c)||east(c)||west(c)||south(c))return circlet(g,c)
 const high=c.kind!=="sergeant",metal=c.rank>=2?honey:gilt
 if(c.rome){
  // An open galea. The cheek pieces follow the jaw below the brim.
  g.shape(c.skin,0,0,1,[[-3,7,8],[1,10,10],[8,11,11],[14,11,10]],10)
  g.shape(gunmetal,0,0,-4,[[-4,13,9],[-2,14,11,metal],[7,14,12,forgeBlue],[12,14,12]],10)
  g.shape(forgeIron,0,0,0,[[9,14,15],[10,18,18,metal],[11.9,18.4,18.6,honey],[13,15.6,16,bronzeTone],[16,15.2,15.7,forgeBlue],[21,12.8,14,tt],[24.6,8.6,9.8,forgeEdge],[26.1,4.4,5.4,gilt]],g.small?8:13)
  for(const d of xe){
   g.rod(Kn,[d*1.3,7.3,11.52],[d*8.3,7.75,9.6],1.34,1.65,5)
   g.at(d*9.9,3,8,.1,d*.78,d*.09,()=>{g.panel(metal,[[-4,6],[5,7],[5,-4],[2,-8],[-4,-6]],2.4,2.4)
    g.panel(forgeBlue,[[-3,5],[3.8,5],[3,-4],[1,-6],[-3,-5]],2.64)})
   if(!g.small)g.gem(honey,d*14,9,4,2.55)
   if(!g.small)g.rod(gilt,[d*2,12.6,16.25],[d*11,16.5,11.7],1.32,.87,5)
  }
  g.gem(c.skin,0,4.8,11.68,2.1,2.5,2.92)
  g.rod(oi,[-3,1.4,11],[3,1.4,11],.64,.63,4)
  g.shape(gilt,0,0,-1,[[23,6.4,7],[26,7,6,bronzeTone],[28,9,5.4],[30,10,5,honey]],10)
  const cross=c.kind==="legionary"
  g.at(0,14.4,-1,0,cross?0:ut/2+.09,0,()=>{
   const pin=(u,y,r)=>{const a=(u-.5)*2.56;return [Math.sin(a)*r*(cross?.97:1.14),Math.cos(a)*r,y*(cross?1.12:1.47)]}
   const n=g.small?6:14
   for(const d of xe)armourStrip(g,[[d*2.5,12],[d*3.8,15,gilt],[d*4.1,16.3,honey],[d*5.4,21,oxblood],[d*5.2,29,enamel]],n,(u,y,r)=>pin(d<0?1-u:u,y,r))
   armourStrip(g,[[-5.2,29],[0,30,0xd93625],[5.2,29,enamel]],n,(u,y,r)=>pin(1-u,y,r))
   for(const u of [0,1])g.rod(oxblood,pin(u,0,16),pin(u,0,28),3.7,5.1,5)
   if(!g.small)for(let j=0;j<=10;j++){
    const u=j/10
    g.rod(j%2?0xc82a23:0x98101b,pin(u,5,19),pin(u,5.2,29.6+(j%3)*.51),.6,1.09,4)
   }
  })
  return
 }
 // Narrow ocular beneath a peaked brow. Lower visor sweeps forward.
 g.shape(forgeIron,0,0,-1,[[-5,11.5,11],[0,14,14,forgeBlue],[8,15,15,gunmetal],[14,15.25,16,Kn],[19,14.7,15.3,tt],[24,12,13,tt],[28,7,8,forgeEdge],[29,3,4,metal]],g.small?12:16)
 const face=(t,y,r)=>{
  const a=(t-.5)*3.04,q=Math.cos(a)
  return [15.62*Math.sin(a),y+(1-q)*2.4,q*r+Math.pow(q,5)*(r-14)*.52+1]}
 armourStrip(g,[[-4,12],[-2,15,forgeIron],[.3,16.6,metal],[6.5,20,forgeBlue],[7.5,19.86,forgeEdge],[8,16,gunmetal],[11.3,16,Kn],[11.7,19.1,gilt],[13.1,19.6,honey],[16,16,tt],[18,14,forgeEdge]],g.small?6:10,face)
 for(const d of xe){
  g.gem(metal,d*15.12,12,2,2.7,2.9,2.7,6)
  for(let j=1;j<5;j+=g.small?2:1)armourStrip(g,[[1,17.5],[6,20.32,Kn]],1,(u,y,r)=>face(.5+d*(j+.25)*.069+(u-.5)*.031,y,r))
 }
 g.rod(metal,[0,7,24],[0,13,23],.91,1.31,5)
 g.rod(metal,[0,13,23],[0,21,14],1.49,1.26,5)
 g.rod(metal,[0,21,14],[0,29,2],1.36,1.12,5)
 g.shape(c.shade,0,0,0,[[16,15,16],[17,15.2,16.3,metal],[20.6,14.6,15.4,c.team],[21.7,14,15,metal]],12)
 if(!high)return
 g.shape(metal,0,0,-1,[[27,4,5],[31,4,5],[33,6,6,honey]],8)
 const dye=c.kind==="gendarme"?c.team:linen
 for(let j=g.small?0:-1;j<=(g.small?0:1);j++)g.at(j*2.8,28,0,.05,j*.29,j*.245,()=>{
  const col=j?j>0?c.team:linen:dye
  g.shape(col,0,0,0,[[0,2.9,3],[6,4.5,6,col,-1],[12,5,10,col,-6],[15,3.8,12,col,-12],[17,1,8,col,-16]],g.small?6:8)
  g.rod(col,[0,12,-15],[0,8,-27],5.2,3.85,6)
  g.rod(col,[0,8,-27],[0,-5,-35],3.85,.3,6)
 })
}
function warShield(g,c){
 if(north(c)||west(c)||south(c))return roundel(g,c)
 const foot=c.kind==="legionary"||east(c),w=foot?17.6:c.rome?16:15.5,h=foot?23:c.rome?17.9:20.5
 const face=(x,y,z)=>[x*w,y*h,z+5-5.54*x*x]
 const rows=east(c)?[[-1,.14],[-.74,.86],[.7,1],[.96,.8],[.99,.24]]:foot?[[-1,.8],[-.95,.956],[-.83,1],[.84,1],[.96,.94],[1,.8]]:c.rome?[[-1,.27],[-.77,.73],[-.36,.95],[0,1],[.51,.87],[.88,.56],[1,.3]]:[[-1.12,.01],[-.64,.6],[-.17,.93],[.68,1],[.91,.86],[1,.11]]
 const N=g.small?4:6
 function coat(scale,z,color,back=false){
  armourStrip(g,rows.map(([y,x])=>[y,[x],color]),N,(t,y,[r])=>face((back?1-2*t:2*t-1)*r*scale,y*scale,z))}
 coat(1,-2.5,oi,true)

 const half=rows.map(([y,x])=>[x,y])
 const bridge=(s)=>Array.from({length:N-1},(_,j)=>[(1-(j+1)*2/N)*s*rows[s===1?rows.length-1:0][1],rows[s===1?rows.length-1:0][0]])
 const rim=[...half,...bridge(1),...half.slice().reverse().map(([x,y])=>[-x,y]),...bridge(-1),half[0]]
 const rings=g.small?[[.19,1],[1.24,.86,honey]]:[[.19,1],[.76,.93,honey],[1.24,.862,c.shade]]
 armourStrip(g,rings,rim.length-1,(u,z,r)=>{
  const [x,y]=rim[Math.round(u*(rim.length-1))]
  return face(x*r,y*r,z)})
 coat(g.small?.86:.862,1.24,c.team)
 for(let j=1;j<rim.length;j++){
  const pt=(i,z)=>g.point(...face(...rim[i],z))
  g.tri(gilt,pt(j-1,-2.5),pt(j,-2.5),pt(j,.19))
  g.tri(gilt,pt(j-1,-2.5),pt(j,.19),pt(j-1,.19))
 }
 const leaf=(pts,color,z)=>{
  const v=pts.map(([x,y])=>g.point(...face(x,y,z)))
  for(let j=2;j<v.length;j++){
   const [a,b,d]=[pts[0],pts[j-1],pts[j]]
   if((b[0]-a[0])*(d[1]-a[1])>(d[0]-a[0])*(b[1]-a[1]))g.tri(color,v[0],v[j-1],v[j])
   else g.tri(color,v[0],v[j],v[j-1])
  }
 }
 for(const d of xe){
  if(c.rome){
   for(const v of xe){
    for(let j=0;j<3;j++){
     const b=.086+j*.12
     leaf([[d*.13,v*b],[d*.32,v*(b+.033)],[d*(.82-j*.1),v*(b+.25)],[d*.51,v*(b-.001)],[d*.28,v*(b-.094)]],j===1?gilt:honey,2.3)
    }
    leaf([[.036*d,v*.21],[.21*d,v*.55],[.084*d,v*.46],[.11*d,v*.79],[-.01*d,v*.58]],linen,2.2)
   }
  }else if(!east(c))leaf([[.83*d,.77],[.82*d,.54],[.52*d,-.29],[.34*d,-.47]],linen,1.87)
 }
 if(!g.small)for(const d of xe)for(const y of [-.63,0,.64]){
  const x=d*(east(c)?.81:foot?.903:c.rome?y>.5?.63:y<0?.72:.88:y<0?.46:.805)
  g.gem(forgeEdge,...face(x,y,1.37),.76,.76,.81,5)
 }
 if(east(c)){
  for(let d of xe){
   armourStrip(g,[[-.86,0],[.86,0,enamel]],1,(x,y)=>face(d*.62+.085*(2*x-1),y,1.88))
   if(!g.small)for(let y of [-.63,.63])g.gem(honey,...face(d*.66,y,2.1),1.5,2.3,1.24,4)
  }
  Et(g,c,6.58,10)
 }else if(c.rome){
  g.rod(gilt,[0,0,6.3],[0,0,7.9],6.24,6.45,10)
  g.gem(forgeEdge,0,0,8,4.82,4.82,4.22,8)
 }else g.at(0,2,6.4,0,0,0,()=>Et(g,c,0,9.78))
}

function highMantle(g,c,d){
 if(north(c)){
  g.shape(forgeIron,d*2,0,0,[[-9,7.9,8.8],[-7,9,9,gilt],[-2,9.9,10.3,forgeBlue],[2,11.6,11,oi],[6,9,8,cvWool],[8,3,4,linen]],g.small?7:10)
  for(let j=-1;j<=1;j++)g.rod(j?0xab9279:0xe1d0ae,[d*7,4,5*j],[d*(j?11:13),-9+2*j,8*j],5.4,.3,5)
  g.gem(gilt,d*8,1.9,8.2,3.3,3.23,2.81,6)
  return
 }
 const bronze=c.rome,cloth=bronze?oxblood:c.shade
 const rows=[[-11,6.7,7],[-10,7.6,8,honey],[-7,7.5,8,cloth],[-6,8.61,9.34,bronze?gilt:forgeEdge],[-3,8.74,9.1,bronze?bronzeTone:forgeBlue],[-2,10.22,11,honey],[.4,11.3,12.27,cloth],[1.54,11.82,12.19,gilt],[5,11.6,11.78,bronze?bronzeTone:tt],[8.6,9.3,9.8,bronze?gilt:forgeEdge],[9.8,6,6.1,honey],[10,1,1]]
 g.shape(forgeIron,0,0,0,rows.filter((_,j)=>!g.small||[0,2,5,8,9,11].includes(j)).map(([y,x,z,col])=>[y,x,z,col,0,d*(2.9-y*.14)]),g.small?6:9)
 if(g.small)return
 if(bronze){
  for(let k=-1;k<=1;k++)g.rod(oi,[9.4*d,-5,k*4.2],[10.6*d,-14,k*5.4],2.25,1.86,5)
 }else g.at(d*11.6,4,1,0,d*ut/2,.08,()=>{
  g.panel(gilt,[[-7,0],[-4,7],[-2,12],[3,8],[8,3],[6,-2],[0,-4]],.6,1.2)
  g.panel(forgeBlue,[[-6,0],[-2,9],[7,3],[5,-1],[0,-3]],1)})
}

function harness(g,c){
 const hide=gf(c),rome=c.rome,alloy=rome?bronzeTone:forgeBlue,trim=c.rank>=2?honey:gilt
 // Narrow the hidden part of the barrel so the saddle cloth owns the silhouette.
 if(!g.small)g.shape(hide,0,0,-2,[[-8,8,16],[-4,14,34],[7,16,39],[15,14,35],[19,10,27],[20,0]],12)
 g.shape(oi,0,0,-39,[[-25,0,0,oi,-15],[-15,4,5,oi,-12],[0,5,6,oi,-9],[13,4,6,oi,-4],[18,2,3]],8)
 g.shape(ft,0,0,-3,[[16,17,22],[21,17,17,oi],[24,14,14,ft]],10)
 const mantle=[[ -15,22,43,c.shade],[-13.2,22.1,43.2,trim],[-10.2,22,43.1,west(c)?enamel:c.shade],[4,21.8,43.4,c.team],[13,21.4,43,c.team],[18,18.3,39,c.team],[21,13.7,33,c.shade],[22,0,0,c.team]]
 const surface=(x,y,sec)=>{
  const a=x*eo,s=Math.sin(a),q=Math.cos(a),f=Math.max(0,(14-y)/27),fold=Math.cos(a*18)
  return [(Math.sign(s)*Math.abs(s)**.69)*(sec[0]+fold*f*(rome?.46:1.3)),y+f*f*(fold*.91+9.5*(1-Math.abs(q))**3-3*q*q-(rome?0:3.3*Math.sin(a*6))),Math.sign(q)*Math.abs(q)**.73*(sec[1]+f*fold*.86)-2]}
 armourStrip(g,mantle.filter((_,j)=>!g.small||j!==3&&j!==6).map(([y,w,z,col])=>[y,[w,z],col]),g.small?12:30,surface)
 if(rome){
  const rows=[]
  for(let j=0;j<5;j+=g.small?2:1){
   const y=-9+5.6*j,x=23.37-.35*j,z=44.8-.38*j
   rows.push([y,[x,z],forgeIron],[y+1.13,[x+.15,z+.12],j===0?trim:forgeEdge],[y+(g.small&&j!==4?10.7:5.12),[x-.42,z-.47],j%2?forgeBlue:gunmetal])
  }
  armourStrip(g,rows,g.small?10:18,surface)
  if(!g.small)for(let j=0;j<5;j++){
   const y=-9+5.6*j,r=24.12-.35*j
   for(const d of xe)for(let k=0;k<8;k++){
    const mid=.25*d+(k-3.5+j%2*.5)*.032
    const pt=(s,v,add)=>g.point(...surface(mid+s*.032,y+v,[r+add,r+21.78+add]))
    const a=pt(-.49,5.1,0),b=pt(.49,5.1,0),l=pt(-.46,1,.38),q=pt(.46,1,.38),tip=pt(0,-.89,.62)
    const tint=j%2?forgeBlue:cvSteel
    g.tri(tint,l,q,b);g.tri(tint,l,b,a);g.tri(j%2?forgeEdge:gilt,l,tip,q)
   }
  }
 }
 for(let d of xe){
  g.at(d*(rome?24.65:22.7),3,-24,0,d*ut/2,0,()=>{
   if(rome){
    g.rod(gilt,[0,0,-1.5],[0,0,.5],8.8,8.2,12)
    g.rod(c.team,[0,0,.5],[0,0,1],7.36,7.36,12)
    Et(g,c,1.17,5.84)
   }else{
    const rim=[[-11,12],[10,12],[10,-6],[6,-11],[0,-15],[-7,-12],[-11,-7]]
    g.panel(trim,rim,.04,2.68)
    g.scale(.92,.92,1,()=>g.panel(west(c)?enamel:c.team,rim,.35))
    Et(g,c,.51,8.18)
   }
  })
  if(north(c)){
   g.at(d*19,14,-22,0,d*ut/2,0,()=>{
    g.shape(oi,0,0,0,[[-5,15,4],[-2,17,5,cvWool],[3,14,6,0xc5af99],[6,10,4,linen]],8)
    for(let j=-2;j<=2;j++)g.rod(j%2?0xb19b84:0xe2c59a,[j*6,1,2],[j*7,-8-(j%2)*3,4],4.68,.17,5)
   })
  }else if(!rome){
   for(const q of [-1,1])armourStrip(g,[[-11,0],[-8,0,honey],[6,0,west(c)?enamel:linen],[15,0,west(c)?enamel:linen],[18,0,c.shade]],g.small?2:4,(t,y)=>{
    const a=d*(.25+q*.099+(t-.5)*.064)
    return surface(a,y,[y>16?19.3:22.72,44])})
  }
  g.rod(oi,[d*10,23,4],[d*9,26,54],.92,.9,5)
 }
 const neck=[[7,[19,20,24]],[10,[19.6,21.5,24],trim]]
 for(let j=0;j<5;j+=g.small?2:1){
  const w=19.15-j*1.96,z=25+j*3.47,y=11+j*5.92
  neck.push([y,[w,w+2.37,z],gunmetal],[y+1.21,[w+.14,w+2.64,z+.24],j%2?forgeEdge:trim],[y+(g.small&&j!==4?11.26:5.41),[w-1.26,w+1.4,z+2.6],rome?alloy:j===3?c.team:north(c)?forgeIron:west(c)?tt:forgeBlue])
 }
 armourStrip(g,neck,g.small?8:12,(u,y,[w,r,z])=>{
   const a=eo*u,f=Math.max(0,(y-10)/30),q=Math.cos(a)
   return [w*Math.sin(a),y-f*(3.1+6.88*q),z+r*q-f*(3.7+4*q)]})
 g.at(0,37.4,42,.55,0,0,()=>{
  g.shape(hide,0,0,0,[[-10,5,9,hide,6],[-7,8,14,hide,4],[0,10,16,hide,3],[6,10,14,hide,1],[11,7,9,hide,-2],[12,3,4,hide,-3]],10)
  g.rod(hide,[0,1,8],[0,-4,22],9,6.4,10)
  g.at(0,-4,22,1.86,0,0,()=>g.shape(oi,0,0,0,[[-5,6,6],[-3,7.5,6.7,ft],[-2,7.5,6.7,trim],[2,7,6.4,oi],[5,6,5.4,oi],[6,3,3,oi]],9))
  const rows=[[20.3,[4.28,2.52],trim],[17.5,[6.71,6.63],trim],[11,[10.72,6.31],north(c)?forgeIron:west(c)?forgeEdge:alloy],[6.5,[12.92,10.25],forgeEdge],[4.9,[13.29,11.3],trim],[1,[13.64,10.5],c.team],[-2,[12.3,8.42],trim],[-5,[10.1,7.28],alloy]]
  armourStrip(g,rows,g.small?4:8,(t,z,[h,w])=>{
   const x=2*t-1
   return [x*w,h-w*.46*x*x-Math.abs(x),z-.66*x*x]})
  g.rod(trim,[0,4.3,20],[0,13.61,6],.84,1.18,5)
  for(const d of xe){
   g.rod(hide,[d*5,8,-4],[d*8,19,-5],3,.3,6)
   g.gem(Kn,d*9.55,3.68,10.67,1.94,1.67,2.12,6)
   if(!g.small)g.gem(linen,d*10.98,4.25,11.48,.59)
   g.rod(ft,[d*9,6.5,1],[d*8.3,-4,19],1.46,1.16,5)
   if(!g.small)g.gem(gilt,d*7.43,-4,19,1.54)
   if(!g.small)g.gem(Kn,d*4,-3,26.76,1.4,1.3,1)
  }
  if(!g.small)g.gem(trim,0,13.1,3,3.47,2.55,4.25,5)
  if(rome)g.at(0,13,-1,-.52,0,0,()=>g.shape(enamel,0,0,0,[[0,2,3],[8,3,7,enamel,-2],[11,2,9,0xd83d2b,-5],[12,0,3,oxblood,-9]],7))
  else if(west(c)){
   g.rod(enamel,[0,13,-2],[0,21,-6],3.11,4.3,7)
   g.rod(enamel,[0,21,-6],[0,19,-15],4.3,1.8,7)
  }else if(!north(c))g.rod(linen,[0,13,-2],[0,21,-12],3.51,.4,6)
 })
 g.at(0,3,43.5,0,0,0,()=>{
  g.panel(trim,[[-11,9],[11,9],[9,-5],[0,-14],[-9,-5]],1.5,2)
  g.panel(c.team,[[-10,7],[10,7],[8,-4],[0,-12],[-8,-4]],1.83)
  Et(g,c,2,6.6)
 })
 if(c.variant===1)g.rod(ft,[-12,22,-20],[12,22,-20],3.4,3.4,7)
 if(c.variant===3)for(const d of xe)g.at(d*17,15,-18,0,d*1.57,0,()=>g.shape(oi,0,0,0,[[-4,6,4],[-1,7,4,ft],[4,6,4,ki]],7))
}

  function s3(i, e) {
    let { kind: t, team: n, fjord: s, jade: r, dune: o, tier: a, skin: f, hair: c } = e, d = e.noble ? 0.9 : 0.85;
    i.scale(d, .91, d, () => {
      if(regalia(e))return newHelm(i,e)
      if(fieldKit(e))fieldFace(i,e);else{
      i.shape(f, 0, 0, 1, [[-3, 6, 7], [2, 10, 10], [12, 11, 10], [17, 7, 8]]), i.shape(r && (t === "ironmonk" || e.priest) ? f : c, 0, 0, -4, [[0, 9, 7], [9, 12, 9], [16, 11, 10]]);
      for (let l of xe) i.box(Kn, l * 4, 7.1, 10.6, 2.8, 1.8, 1.5), i.at(l * 4, 9, 10.5, 0, l * 0.22, l * 0.16, () => i.box(c, 0, 0, 0, 5.6, 1.35, 1.4)), i.box(f, l * 10, 6, 0, 2.6, 4.5, 4);
      if (i.gem(f, 0, 5.5, 10.4, 2.2, 3.1, 3.2), e.priest || s || t === "ironmonk" || t === "marshal" || t === "villager") {
        let l = e.priest ? 13022627 : c;
        i.shape(l, 0, 0, 7, [[-(s ? 12 : 7), 2, 2, l, 5], [0, 9, 6, l, 2], [4, 9, 5]]);
        for (let h of xe) i.rod(c, [0, 4.1, 12], [h * 8, 1, 10], 1.9, 1);
      } else i.box(8733487, 0, 2, 10, 6, 1.5, 1.2);
      }
      if(valeBow(e)){
 f0(i,e);if(e.kind==="longbow")dT(i,e)
}else if(cvOriginal(e)){
if (s ? y3(i, e) : r ? v3(i, e) : o ? oT(i, e) : e.japan ? aT(i, e) : e.france ? lT(i, e) : e.spain ? cT(i, e) : e.rome ? fT(i, e) : f0(i, e), (r || e.japan) && e.priest || dT(i, e), r || e.japan || e.rome || e.france || e.spain) e.variant === 1 ? i.shape(e.shade, 0, 0, -6, [[-5, 15, 10], [1, 15, 11, n], [9, 13, 11]]) : e.variant === 2 && t !== "ironmonk" ? i.rod(e.japan ? n : bt, [11, 12, -1], [17, 26, -19], 4, 0) : e.variant === 3 && i.gem(e.trim, 0, 13, 15, 3, 5, 2);
      else if (e.variant === 1) {
        let l = o ? it : s ? Tr : e.shade;
        i.shape(l, 0, 0, -7, [[-6, 18, 14], [7, 17, 14], [14, 16, 12], [20, 14, 10]]), o ? i.at(0, 6, 0, 0, 0, -0.17, () => i.shape(it, 0, 0, 0, [[9, 18], [13, 20, 20, it], [17, 18, 18, it], [20, 13, 13, Te]])) : s && (i.shape(oi, 0, 0, 0, [[11, 16], [15, 18], [21, 14, 14, Tr], [24, 8, 7, Zi]]), i.rod(Zi, [0, 18, -3], [-4, 32, -17], 6, 1));
        for (let h of xe) i.rod(l, [h * 14, 12, 4], [h * 13, -6, 8], 4.2, 5);
      } else e.variant === 2 ? (i.gem(e.trim, 11, 13, 7, 4), i.rod(bt, [11, 15, 6], [21, 34, -1], 5.4, 4), i.rod(bt, [21, 34, -1], [18, 42, -16], 4.1, 0), i.rod(n, [11, 15, 6], [26, 31, -10], 4.8, 0)) : e.variant === 3 && i.gem(e.trim, 0, 13, 15, 3, 5, 2);
      t === "villager" && e.age >= 3 && (i.shape(n, 0, 0, 0, [[10, 16], [13, 17, 17, e.age === 4 ? Te : ft], [16, 14, 14, n]]), e.age === 4 && i.rod(Ii, [-11, 12, 4], [-14, 27, -7], 3.5, 0));
}else{
dressHead(i,e);
      t === "villager" && !e.japan && !e.jade && !e.fjord && e.age >= 3 && (i.shape(n, 0, 0, 0, [[10, 16], [13, 17, 17, e.age === 4 ? Te : ft], [16, 14, 14, n]]), e.age === 4 && i.rod(Ii, [-11, 12, 4], [-14, 27, -7], 3.5, 0));
}
    });
  }
  function Et(i, e, t, n) {
    let s = n / 12;
    i.at(0, 0, t + 0.35, 0, 0, 0, () => i.scale(s, s, 1, () => {
      if (e.fjord) i.panel(it, rT), i.panel(e.shade, [[0, 9], [3, 5], [0, 2], [-3, 5]], 0.2), i.panel(Zi, [[0, -3], [4, -8], [0, -13], [-4, -8]], 0.1);
      else if (e.dune) i.panel(Ii, m3), i.panel(it, [[4, 8], [6, 4], [10, 2], [6, 0], [4, -4], [2, 0], [-2, 2], [2, 4]], 0.1);
      else if (e.jade) i.panel(Ii, A3), i.panel(wi, [[0, 6], [3, 0], [0, -6], [-3, 0]], 0.1);
      else if (e.japan) {
        i.at(0, 6.8, 0, 0, 0, 0, () => i.panel(Ii, n3));
        for (let r of xe) i.at(r * 6.2, -4, 0, 0, 0, 0, () => i.panel(Ii, n3));
      } else if (e.france) i.panel(16765265, Sm), i.panel(it, [[-6, -2], [6, -2], [6, -4.5], [-6, -4.5]], 0.15);
      else if (e.spain) {
        i.panel(16765265, g3);
        for (let r of xe) i.at(r * 7, 0, 0.15, 0, 0, 0, () => i.panel(xf, [[-1, -2], [-1, 2], [1, 2], [1, -2]]));
      } else e.rome ? (i.panel(16765265, x3), i.panel(Ii, [[0, 16], [3, 13], [0, 10], [-3, 13]], 0.1)) : (i.panel(Te, p3), i.panel(it, [[0, 6], [5, 0], [0, -6], [-5, 0]], 0.1));
    }));
  }
  var pf = [[0, -26], [-13, -9], [-16, 12], [-9, 19], [9, 19], [16, 12], [13, -9]], Mr = [[0, -21], [-11, -13], [-17, -3], [-18, 15], [18, 15], [17, -3], [11, -13]], M3 = [[-15, -28], [-19, -20], [-19, 17], [-13, 23], [13, 23], [19, 17], [19, -20], [15, -28]], ym = [[0, -24], [-10, -18], [-17, -8], [-18, 6], [-12, 16], [-5, 19], [0, 26], [5, 19], [12, 16], [18, 6], [17, -8], [10, -18]], w3 = [[-19, 17], [-13, 14], [0, 20], [13, 14], [19, 17], [16, -17], [0, -23], [-16, -17]], S3 = [[-18, 17], [-12, 24], [12, 24], [18, 17], [20, -15], [13, -23], [0, -28], [-13, -23], [-20, -15]], hT = [[-21, 24], [-10, 20], [0, 24], [10, 20], [21, 24], [17, -20], [0, -25], [-17, -20]], vm = Array.from({ length: 14 }, (i, e) => [20 * Math.sin(e * eo / 14), 27 * Math.cos(e * eo / 14)]), mf = [[-16, 21], [16, 21], [16, -19], [13, -22], [-13, -22], [-16, -19]], T3 = { japan: { field: Ri, shield: mf, dye: 4469819 }, france: { field: it, shield: Mr, badge: Sm, dye: 9986624 }, spain: { field: ls, shield: M3, badge: g3, dye: 11231792 }, rome: { field: wr, shield: vm, badge: x3, dye: 6897709 } };
  function uT(i, e) {
    let { shield: t, trim: n, team: s, shade: r, kind: o } = e, a = t === "buckler", f = t === "tower" || t === "scutum", c = (e.fjord || e.spain) && !f || !e.jade && !e.dune && a;
    if(regalia(e))return i.at(3.1,-.6,3.8,-.1,.43,-.06,()=>warShield(i,e))
    i.at(2, 0, 3, -0.1, 0.47, -0.1, () => {
      if (c) {
        let d = (a ? 12 : o === "huscarl" ? 22 : 18) + (e.fjord || t === "rodela" ? 2 : 0);
        if (i.rod(oi, [0, 0, -2], [0, 0, 1], d, d, 12), i.rod(e.fjord ? tt : Te, [0, 0, 1], [0, 0, 2], d, d, 12), i.rod(s, [0, 0, 2], [0, 0, 3], d - 2, d - 2, 12), e.fjord) {
          for (let u of xe) i.panel(r, [[0, 0], [0, u * (d - 2)], [u * (d - 2) * 0.68, u * (d - 2) * 0.68], [u * (d - 2), 0]], 3.25), i.at(0, 0, 3.6, 0, 0, u * ut / 4, () => i.box(bt, 0, 0, 0, 2.5, 1.76 * d, 1));
          i.rod(Ke, [0, 0, 4], [0, 0, 5], 7), i.gem(tt, 0, 0, 5, 6, 6, 5);
        } else e.spain ? (i.rod(tt, [0, 0, 3], [0, 0, 4], d * 0.76, d * 0.74, 12), i.rod(xf, [0, 0, 4], [0, 0, 5], d * 0.62, d * 0.59, 10), Et(i, e, 5, d * 0.45)) : (Et(i, e, 3.25, d * 0.68), e.dune || i.gem(tt, 0, 0, 4, 4, 4, 2));
        if (!a) for (let u = 0; u < 8; u++) i.gem(n, (d - 3.5) * Math.cos(u * ut / 4), (d - 3.5) * Math.sin(u * ut / 4), 3.8, 1.4, 1.4, 1.2, 4);
      } else {
        let d = e.rome ? vm : e.japan ? mf : e.dune ? ym : e.fjord ? S3 : e.jade ? f ? hT : w3 : f ? M3 : t === "heater" || t === "round" ? Mr : pf, u = a ? 0.66 : t === "scutum" ? 1.09 : t === "round" ? 0.84 : 1;
        i.scale(u, u, 1, () => {
          if(fieldKit(e)&&e.horse)return i.at(.5,0,.1,.045,.15,.13,()=>temperedShield(i,e))
          if (i.panel(e.fjord ? tt : n, d, 2, 4), i.scale(0.89, 0.9, 1, () => i.panel(s, d, 2.3)), e.dune) {
            i.panel(r, [[0, -21], [-8, -10], [-8, 9], [0, 22], [8, 9], [8, -10]], 2.6);
            for (let l of xe) i.gem(Te, 0, l * 17, 3, 2.7, 3.6, 1.7, 4);
          } else if (e.jade) {
            i.box(er, 0, 0, 2.6, 8, 35, 0.5);
            for (let l of xe) {
              i.box(wi, l * 12, 1, 2.7, 3, f ? 37 : 30, 0.5);
              for (let h of [-11, 12]) i.gem(n, l * 12, h, 3, 2, 2, 2, 4);
            }
            i.box(n, 0, f ? 18 : 12, 2.8, 34, 2.5, 1);
          } else if (e.rome) {
            i.scale(0.69, 0.76, 1, () => i.panel(wr, vm, 2.6));
            for (let l of xe) i.gem(Ii, 0, l * 20, 3, 3, 4, 1.8);
          } else if (e.japan) {
            i.box(Ri, 0, 0, 2.7, 22, 32, 0.6);
            for (let l of xe) i.box(oi, 0, l * 15, 3, 31, 3.5, 1.1);
          } else if (e.france) {
            i.scale(0.69, 0.73, 1, () => i.panel(r, d, 2.6));
            for (let l of xe) i.gem(it, l * 9, 11, 3, 2.5, 4, 1);
          } else if (f) {
            for (let l of xe) {
              i.box(r, l * 12, -2, 2.6, 5, 40, 0.4);
              for (let h of [-19, 16]) i.gem(n, l * 12, h, 3, 2.2, 2.2, 1.7, 4);
            }
            i.box(r, 0, -3, 2.8, 9, 42, 0.5);
          } else {
            i.box(r, 0, -1, 2.65, 6, 30, 0.5);
            for (let l of xe) i.gem(n, l * 11, 10, 3, 1.8, 1.8, 1, 4);
          }
          if (Et(i, e, 3.2, 11), t === "scutum" && !e.rome) for (let l of xe) i.rod(n, [0, -12, 4], [l * 10, -17, 4], 1.3), i.rod(n, [0, -16, 4], [l * 9, -21, 4], 1.3);
        });
      }
    });
  }
  var C3 = [0, 0.33, -0.33], E3 = (i) => valeBow(i)?[0,.48,i.kind==="longbow"?-.43:-.64]:i.prop === "yumi" ? C3 : [0, 0.23, i.prop === "longbow" ? -0.52 : -0.83], o0 = (i) => [0.28, -0.32, i === "zweihander" ? 0.49 : 0.33], k3 = (i, e) => [i.horse ? 0.36 : 0.17, 0, e === "pike" ? 0.085 : 0.225], R3 = 0.75;
  function uf(i, e, t) {
    if(plainBack(e)&&e.kind!=="herald")return
    let n = t ? 68 : 49, s = t ? 40 : 32, r = t ? 43 : 16;
    i.at(0, n, 0, 0, t ? R3 : 1.14, 0, () => {
      if (i.box(e.trim, -s / 2, 0, 0, s + 5, 2, 2), !t) {
        if (i.panel(e.team, [[0, 0], [-s, 0], [-s * 0.67, -r * 0.52], [-s, -r], [0, -r]], 1, 2), i.box(e.trim, -5, -r * 0.5, 0, 3, r, 2.2), e.france) for (let o of xe) i.at(-14, -8, 0, 0, o > 0 ? 0 : ut, 0, () => Et(i, e, 1, 6));
        return;
      }
      i.box(e.team, -s / 2, -r / 2, 0, s, r, 1.5), i.box(e.trim, -s / 2, -r + 1, 0, s, 2, 1.7);
      for (let o of xe) i.at(-s / 2, -r * 0.49, 0, 0, o > 0 ? 0 : ut, 0, () => Et(i, e, 1, 15)), i.gem(e.team, -s / 2 + o * 10, -r - 1, 0, 12, 12, 1), i.box(e.dune ? it : e.jade ? wi : e.fjord ? Zi : Te, -s / 2 + o * 18, -r / 2, 0, 3, r, 2);
    });
  }
  // Use the glaive rig and pivot. The curved blade replaces its axe head.
  function naginata(g, c) {
    g.at(0,0,0,...k3(c,"glaive"),()=>{
      g.rod(cvLacquer,[0,-28,0],[0,62,0],2.25,1.86,7)
      g.rod(Ke,[0,-29,0],[0,-24,0],2.6,2.4,6)
      for(const y of [-22,13,47,51,55])g.rod(y===13?c.team:c.trim,[0,y,0],[0,y+1.8,0],2.34,2.34,6)
      g.rod(oi,[0,56,0],[0,63,0],2.4,2.4,7)
      g.rod(c.trim,[0,62,0],[0,63.5,0],4.5,4.5,8)
      g.at(0,63,0,0,.96,0,()=>{
        g.panel(hi,[[2,0],[-2,0],[-3.5,13],[-6,24],[-10,34],[-4,29],[0,21],[2,10]],1.4,2.8)
        g.panel(tt,[[.4,0],[-2,0],[-3.5,13],[-6,24],[-9.7,33.5],[-5.3,28],[-1.5,19],[.4,9]],1.55,3.1)
      })
    })
  }
  function r3(i, e, t) {
    if (e.japan && e.kind === "samurai" && t === "glaive") return naginata(i,e);
    let { trim: n, team: s, tier: r } = e;
    if (wm.has(t)) {
      let a = t === "pike" ? 127 : t === "sunlance" ? 105 : t === "javelin" || t === "goad" ? 38 : t === "dart" ? 46 : t === "lance" ? 95 : t === "spear" ? 72 : 68;
      i.at(0, 0, 0, ...k3(e, t), () => {
        i.rod(e.horse ? s : ui, [0, -25, 0], [0, a, 0], e.horse ? 3.5 : 2, 1.45), i.rod(n, [0, a - 5, 0], [0, a, 0], 2.5), (t==="javelin"||t==="dart"?i.gem(hi,0,a+5,0,3.5,10,4,5):i.gem(hi,0,a+6,0,5.6,15,7.5,4)), t === "pike" || t === "halberd" ? (i.at(0, a - 53, 0, 0, 0, 0, () => uf(i, e, false)), i.rod(Ke, [0, a - 24, 0], [0, a - 18, 0], 2.7)) : e.variant === 2 && !e.horse && (a >= 50 ? uf(i, e, false) : i.rod(e.team, [0, 8, 0], [0, 21, 0], 2.5)), t === "bill" && (i.rod(tt, [0, a - 11, 0], [0, a + 4, 10], 4.8, 4), i.rod(hi, [0, a + 4, 10], [0, a - 6, 18], 4, 0), i.rod(Ke, [0, a - 6, 0], [0, a - 8, -9], 3, 0)), t === "dart" && (i.gem(s, 0, a - 8, -5, 2, 5, 10), i.rod(bt, [0, a - 6, 0], [0, a - 8, 0], 2.6)), (t === "halberd" || t === "glaive") && i.at(0, a - 2, 0, 0, 0.9, 0, () => {
          let f = t === "halberd" ? [[0, -6], [-7, -8], [-20, -16], [-18, -8], [-18, 8], [-20, 16], [-7, 8], [0, 7]] : [[2, -6], [-5, -8], [-13, -5], [-18, 7], [-15, 27], [-5, 12], [2, 11]];
          i.panel(hi, f, 2.5, 5), i.scale(0.77, 0.87, 1, () => i.panel(tt, f, 3, 6)), i.gem(Ke, 5, 1, 0, 11, 5, 4, 4);
        }), e.horse && !e.elephant && (i.rod(n, [0, 1, 0], [0, 9, 0], 3, 6), i.at(0, a - 55, 0, 0, 0, 0, () => uf(i, e, false)), t === "sunlance" && i.gem(Ii, 0, a, 0, 8, 8, 8));
      });
    } else if (t === "staff" || t === "banner" || t === "crozier") {
      let o = t === "banner" ? 73 : t === "crozier" ? 59 : 50;
      if (i.rod(ui, [0, -31, 0], [0, o, 0], 1.8), i.rod(n, [0, o - 6, 0], [0, o, 0], 3), i.gem(Te, 0, o + 4, 0, 5, 9, 5), t === "banner") uf(i, e, true);
      else if (t === "crozier") i.at(0, o + 9, 0, 0, 0.7, 0, () => {
        for (let a = 0; a < 10; a++) {
          let f = a * eo / 10, c = (a + 1) * eo / 10;
          i.rod(Te, [9 * Math.cos(f), 9 * Math.sin(f), 0], [9 * Math.cos(c), 9 * Math.sin(c), 0], 1.65, 1.65, 4);
        }
        i.gem(7531208, 0, 0, 0, 5, 8, 5), i.gem(Ii, 0, 10, 0, 3, 6, 3);
      });
      else {
        i.gem(5832656, 0, o + 7, 0, 5, 8, 5);
        for (let a of xe) i.rod(Te, [0, o, 0], [a * 9, o + 10, 0], 3, 0.7);
      }
      if (e.variant === 2) for (let a of xe) i.rod(s, [0, o - 7, 0], [a * 4, o - 26, -6], 2.7, 0.7);
    } else if (t === "sling") {
      for (let o of xe) i.rod(ft, [0, 2, 0], [o * 4 - 17, 29, 2], 1.3);
      i.gem(tt, -17, 31, 2, 7, 6, 6);
    } else if (t === "mace" || t === "baton") {
      let o = t === "baton";
      i.at(0, 0, 0, 0.43, -0.12, 0.28, () => {
        if (i.rod(o ? s : ft, [0, -9, 0], [0, 30, 0], 2.4), i.gem(n, 0, -9, 0, 3.7), i.shape(o ? n : Ke, 0, 0, 0, [[19, 3], [22, 6, 6, n], [31, 7], [35, 3, 3, n]]), o) {
          i.gem(Ii, 0, 36, 0, 5, 8, 5);
          for (let a of xe) i.rod(Te, [0, 29, 0], [0, 37, a * 10], 4, 1);
        } else for (let a of xe) i.gem(tt, 0, 27, a * 6, 3, 9, 5);
      });
    } else if (t === "odachi") i.at(0, 0, 0, ...o0(t), () => {
      i.rod(Ri, [0, -17, 0], [0, 6, 0], 2.6);
      for (let o of [-17, -7, 4]) i.rod(Te, [0, o, 0], [0, o + 2, 0], 3);
      i.rod(xi, [0, 6, 0], [0, 8, 0], 8), i.shape(hi, 0, 0, 0, [[8, 3, 6], [33, 2.9, 6, hi, -1], [56, 2.7, 5, hi, -5], [71, 2, 4, hi, -10], [79, 0, 0, hi, -15]], 4), i.rod(tt, [0, 9, -4], [0, 43, -6], 1.8, 1.5, 4), i.rod(tt, [0, 43, -6], [0, 74, -14], 1.5, 0.7, 4);
    });
    else if (h3.has(t)) {
      let o = t === "saber", a = { greatsword: 55, zweihander: 67, shortsword: 31, knife: 23, sacred: 57 }[t] || 42;
      i.at(0, 0, 0, ...o0(t), () => {
        if(fieldKit(e)&&e.horse){
          i.rod(oi,[0,-9,0],[0,6,0],1.95);i.gem(n,0,-10,0,2.8)
          for(const d of xe)i.rod(n,[0,5,0],[0,7,d*10],2.4,1.2)
          i.shape(hi,0,0,0,[[6,1.9,4.8],[11,2.1,5],[a-5,1.5,3.1],[a+6,0,0]],4)
          for(const d of xe)i.rod(tt,[d*1.6,9,0],[d*1.1,a-6,0],.66,.44,4)
          return
        }
        if (i.rod(oi, [0, -10, 0], [0, 6, 0], 2), i.gem(Te, 0, -10, 0, 3), i.box(n, 0, 6, 0, 5, 4, t === "knife" ? 11 : r === 3 || t === "zweihander" ? 23 : 18), i.shape(hi, 0, 0, 0, [[7, 3.8, 7.5], [a - 5, 2.7, 6, hi, o ? -6 : 0], [a + 5, 0, 0, hi, o ? -14 : 0]], 4), i.rod(tt, [2.7, 8, 0], [2, a - 6, o ? -6 : 0], 1, 0.6, 4), t === "zweihander" || t === "sacred") {
          for (let f of xe) i.rod(n, [0, 6, f * 10], [0, 11, f * 14], 2, 1), i.rod(t === "sacred" ? Te : Ke, [0, 14, f * 2], [0, 21, f * 9], 2.4, 0.5);
          i.gem(s, 3, 7, 0, 2.5, 4, 4);
        }
      });
    } else {
      let o = t === "maul", a = o || t === "greataxe", f = a ? 42 : t === "tool" ? 23 : 30;
      i.at(0, 0, 0, t === "tool" ? 0.92 : 0.44, 0.13, 0.23, () => {
        if (i.rod(ui, [0, -11, 0], [0, f + 3, 0], 2, 2.6), t === "club") i.rod(e.rank>=2?e.trim:ft, [0, 8, 0], [0, 27, 0], 3, 6);
        else if (t === "tool" && e.variant === 1) i.box(Ke, 0, f, 0, 9, 9, 17), i.box(tt, 0, f, 8, 10, 10, 3);
        else if (t === "tool" && e.variant === 2) for (let c of xe) i.rod(tt, [0, f, 0], [0, f - 5, c * 15], 4.3, 0);
        else if (t === "tool" && e.variant === 3) i.box(Ke, 0, f, 5, 11, 6, 16), i.box(tt, 0, f - 6, 12, 13, 14, 3);
        else if (o && e.variant === 2) {
          i.shape(Ke, 0, f, 0, [[-12, 6], [-7, 12, 12, n], [7, 12, 12, tt], [12, 6, 6, n]]);
          for (let c of xe) i.gem(n, 0, f, c * 10, 6, 6, 8);
        } else if (o) {
          i.box(Em(e), 0, f, 0, 13, 15, 26);
          for (let c of xe) i.box(n, 0, f, c * 11, 15, 17, 4);
          i.gem(Te, 0, f, 0, 10, 6, 6);
        } else {
          i.box(Ke, 0, f, 0, 7, 8, 12);
          let c = a ? 1.15 : t === "tool" ? 0.74 : 0.95;
          for (let d of a ? xe : [1]) i.at(0, f, 0, 0, d > 0 ? 1.29 : 1.29 - ut, 0, () => {
            i.scale(c, c, c, () => {
              let u = [[0, 4], [-10, 6], [-16, 12], [-20, 1], [-18, -7], [-12, -15], [-9, -6], [0, -3]];
              i.panel(hi, u, 2, 4), i.scale(0.8, 0.8, 1, () => i.panel(tt, u, 2.4, 4.8)), i.gem(e.trim, -6, 0, 0, 4, 4, 4);
            });
          });
        }
      });
    }
  }
  function Em(i) {
    return i.jade ? 11743014 : i.mail;
  }
  function pT(i, e) {
    if(valeBow(e))return yew(i,e)
    let t = e.prop === "yumi";
    i.at(0, 0, 0, ...E3(e), () => {
      for (let n of xe) {
        let s = t ? n > 0 ? 65 : 32 : e.prop === "longbow" ? 44 : e.prop === "recurve" ? 27 : 31;
        i.rod(e.variant === 2 ? e.team : t ? Ri : e.prop === "longbow" ? Af : ui, [0, 0, 0], [0, n * s * 0.62, -4], 3.3, 2.8), i.rod(e.trim, [0, n * s * 0.62, -4], [0, n * s, -14], 2.6, 1.4), i.rod(bt, [0, n * s * 0.52, -3], [0, n * s * 0.64, -4], 2.8, 2.7), i.rod(bt, [0, n * s, -14], [0, 0, -19], 0.52, 0.52, 4), e.prop === "recurve" && i.rod(e.team, [0, n * s, -14], [0, n * (s + 5), -9], 2.1, 1), t && i.rod(Ri, [0, n * s, -14], [0, n * (s + 6), -12], 2.1, 1.4);
      }
      i.missileAt = i.vertices.length / 3, i.rod(tt, [0, 0, -20], [0, 0, 16], 1), i.gem(hi, 0, 0, 16, 2, 2, 4);
    });
  }
  function mT(i, e) {
    let { prop: t, trim: n } = e, s = t === "arbalest" ? 32 : 22;
    if (i.box(ui,0,0,usesCarry(e)?3:0,6,7,usesCarry(e)?38:44), i.box(ft,0,-2,usesCarry(e)?-13:-17,7,8,usesCarry(e)?10:14), e.variant === 2 && (i.box(Ke, 0, 1, -3, 9, 8, 13), i.box(e.team,0,0,usesCarry(e)?-14:-18,9,11,8), i.gem(n,5,0,usesCarry(e)?-13:-17,2)), t === "dragoon" || t === "handgun") i.rod(Ke, [0, 3, -2], [0, 3, 35], 3), i.rod(n, [0, 3, 31], [0, 3, 35], 4), t === "handgun" && (i.rod(tt, [0, 3, 35], [0, 3, 43], 3.4, 4.3), i.rod(Kn, [0, 3, 43], [0, 3, 43.5], 2.8), i.box(xi, 0, 3, -4, 8, 6, 8));
    else {
      if (t === "repeater") {
        i.box(Em(e), 0, 8, 4, 12, 17, 26), i.box(n, 0, 17, 4, 13, 3, 28);
        for (let r of xe) i.box(Oo, r * 6, 11, 4, 1.4, 7, 22), i.at(r * 7, 11, 4, 0, r * ut / 2, 0, () => Et(i, e, 0, 3.5));
      }
      for (let r of xe) i.rod(Ke, [0, 0, 17], [r * s, 0, 10], 3, 2), i.rod(bt, [r * s, 0, 10], [0, 1, -4], 0.7), i.box(n, 0, 1, r * 11, 7, 8, 2);
      i.missileAt = i.vertices.length / 3, i.rod(tt, [0, 4, -4], [0, 4, 26], 1), i.gem(hi, 0, 4, 26, 2, 2, 4);
    }
  }
  var AT = [[-15, 16], [-5, 20], [10, 18], [16, 14], [17, -4], [11, 1], [10, -11], [6, -6], [0, -17], [-5, -7], [-10, -11], [-10, 2], [-17, -5]];
  function I3(i, e) {
    if(plainBack(e))return
    let t = e.kind === "samurai", n = t ? 82 : 62;
    i.box(Ri, 9, 11, -13, 7, 18, 15), i.at(11, 0, -15, -0.16, 0.28, -0.13, () => {
      i.rod(Ri, [0, 0, 0], [0, n + 3, 0], 1.6), i.gem(Te, 0, n + 4, 0, 2.7), i.at(11, n - 22, 0, 0, 0, 0, () => {
        i.box(Ri, 0, 22, 0, 29, 2.5, 2.5), i.box(e.team, 0, -1, 0, 22, 44, 1.6), i.box(t && e.variant === 3 ? xf : Ri, 0, 7, 0, 22, 23, 1.9);
        for (let s of xe) i.at(0, 7, 0, 0, s > 0 ? 0 : ut, 0, () => Et(i, e, 1.1, 9)), i.box(t && e.variant === 2 ? Te : it, 0, -15 + s * 3, 0, 22, 2.3, 2);
      });
    });
  }
  function gT(i, e) {
    let { kind: t, team: n, shade: s, tier: r, horse: o, trim: a } = e, f = r > 0, c = e.noble || e.priest || t === "herald";
    if (e.fjord) {
      if(fitted(e)&&e.rank){
       const grade=e.rank>=2?Te:hi
       i.shape(oi,0,0,0,[[2,16,12],[3,16.4,12.3,grade],[6,16,12,ft],[7,15.8,12,grade]],10)
       i.gem(grade,0,4.5,12.5,3.4,3.4,1.2)
      }
      let d = e.shock ? 7096368 : e.priest || e.noble ? 15919831 : 12621159, u = e.shock ? 25 : 22;
      if(fitted(e))u=e.shock?21:19;
      i.shape(d, 0, 0, -3, [[14, u, 14], [20, u + 2, 16], [25, u - 1, 15, Zi], [28, 10, 10, d]]);
      for (let l of xe) {
        for (let h = 0; h < 3; h++) {
          let p = l * (8 + (fitted(e)?4:6) * h);
          i.gem(h % 2 ? d : Zi, p, 17 - h, 10 - h * 3, 5, 6 + h * 2, 5, 4);
        }
        i.gem(e.trim, 9 * l, 20, 10, 4);
      }
      if (t !== "villager" && i.at(0, 6, -20, -0.28, ut, 0, () => {
        i.panel(d, AT, 0.3, 1.5), i.panel(oi, [[-8, 17], [9, 17], [2, 0], [-1, -9]], 1), Et(i, e, 1.3, 7);
      }), !o) {
        i.shape(n, 0, 0, 0, [[-17, 17, 14], [-15, 18, 14, ft], [-11, 18, 14, n], [-9, 17, 14, Zi], [0, 15, 12, n]]);
        for (let l of xe) i.rod(Zi, [l * 10, 0, 10], [l * 13, -16, 10], 1.6);
      }
    } else if (e.dune) {
      let d = o ? -7 : e.priest ? -28 : e.light ? -17 : -24;
      i.shape(it, 0, 0, 0, [[d, 18, 16], [d + 2, 19, 16, Te], [d + 7, 18, 15, n], [1, 15, 12, bt]]), i.shape(n, 0, 0, 0, [[1, 16, 13], [4, 16, 13, s], [8, 16, 13, n]]), i.box(Te, 1, 4, 13, 7, 5, 3);
      for (let u of xe) i.rod(n, [u * 6, 4, 11], [u * 12, d + 1, 13], 3, 4, 4), i.rod(Te, [u * 5, 5, 13], [u * 9, d + 3, 14], 0.9, 0.9, 4);
      i.shape(it, 0, 0, 0, [[16, 17, 14], [20, 21, 15, bt], [25, 17, 14, it], [27, 11, 10, n]]), i.at(1, 8, -17, -0.41, ut, 0, () => {
        i.panel(it, [[-13, 17], [13, 17], [18, -9], [9, -21], [0, -9], [-7, -26], [-18, -17]], 0, 2), i.panel(n, [[-8, 15], [9, 15], [12, -7], [3, -3], [-5, -17], [-13, -11]], 0.35), Et(i, e, 0.5, 8);
      });
    } else if (e.jade) {
      let d = e.priest || t === "ironmonk", u = d ? Sr : f ? wi : it, l = d ? -30 : f ? -17 : -13;
      if (o || (i.shape(n, 0, 0, 0, [[l, 20, 16], [l + 2, 20, 16, a], [l + 6, 19, 15, u], [3, 16, 13]]), i.panel(u, [[-10, 3], [7, 3], [12, l + 2], [-3, l + 4]], 15, 2), i.rod(a, [-10, 3, 15], [-3, l + 4, 15], 1.2, 1, 4)), i.rod(u, [-10, 24, 10], [9, 6, 13], d ? 7 : 4, d ? 6 : 3, 4), i.rod(u, [10, 24, 10], [0, 14, 12], 3.2, 2.5, 4), i.rod(a, [-12, 22, 14], [7, 6, 16], 1.1, 1, 4), i.shape(er, 0, 0, 0, [[1, 17, 14], [3, 17, 14, Te], [8, 17, 14, d ? wi : Oo]]), i.gem(Te, 0, 5, 15, 6, 5, 3), i.gem(Oo, 0, 5, 17, 3), t === "repeater") {
        i.box(wi, 0, 10, -14, 23, 23, 10), i.box(Oo, 0, 12, -19, 20, 16, 2), i.at(0, 12, -20, 0, ut, 0, () => Et(i, e, 0, 7));
        for (let h of xe) i.box(Te, 0, 10 + h * 10, -14, 24, 2, 12);
      }
    } else if (e.japan) {
      let d = t === "samurai";
      if (f) {
        for (let u = 0; u < 3; u++) i.box(Ri, 0, 10 + u * 5, 11, 23 + u * 2, 5, 4), i.box(n, 0, 8 + u * 5, 13, 24 + u * 2, 1.6, 1);
        e.gun || i.at(0, 15, 14, 0, 0, 0, () => Et(i, e, 0, 5.8));
      } else for (let u of xe) i.rod(Ri, [u * 10, 24, 9], [-u * 6, 6, 13], 2.6, 2.2, 4);
      if (i.shape(Ri, 0, 0, 0, [[1, 16, 14], [3, 16, 14, n], [7, 16, 14, it]]), !o && (i.shape(Ri, 0, 0, 0, [[-17, 18, 14], [-14, 18, 14, s], [1, 14, 11]]), f)) for (let u of [-1, 0, 1]) i.at(u * 13, -3, u ? 9 : 14, -0.16, u * 0.78, u * 0.14, () => {
        i.box(Ri, 0, -7, 0, 13, 16, 3);
        for (let l = 0; l < 3; l++) i.box(l === 2 ? a : n, 0, -3 - l * 5, 2, 13, 2, 1.4);
      });
      (d || f && !e.bow && !e.gun && e.variant !== 3 && t !== "marshal") && I3(i, e);
    } else if (e.rome) {
      let d = o ? -6 : f ? -20 : -14;
      if (i.shape(wr, 0, 0, 0, [[d, 18, 14], [d + 3, 18, 14, Te], [3, 15, 12, n]]), f) {
        for (let u = 0; u < 3; u++) {
          let l = 8 + u * 5;
          i.box(u === 1 ? xi : Te, 0, l, 12, 25, 5, 3), i.box(Ii, 0, l - 2, 14, 25, 1.3, 1);
        }
        if (!o) for (let u = -2; u <= 2; u++) i.rod(oi, [u * 5.8, 3, 12], [u * 7, d + 6, 13], 3.4, 4, 4), i.gem(Te, u * 7, d + 7, 16, 2, 2, 1, 4);
      }
      i.shape(wr, 0, 0, -1, [[17, 20, 15], [20, 21, 16, Te], [24, 18, 15], [27, 9, 10]]), i.gem(Ii, -10, 21, 13, 5, 5, 3);
    } else if (e.spain) {
      i.shape(oi, 0, 0, 0, [[-2, 17, 13], [1, 17, 13, Te], [6, 16, 13, ls]]), i.rod(ls, [13, 23, 10], [-12, 4, 13], 4.8, 3.7, 4), i.rod(Te, [10, 24, 14], [-12, 7, 16], 1, 0.8, 4);
      for (let d of xe) i.rod(d > 0 ? ls : Te, [-12, 3, 8], [-17 + d * 3, -15, 2 + d * 4], 3.3, 1.7, 4), o || i.rod(oi, [d * 8, 0, 8], [d * 10, -9, 10], 6, 7, 4);
    } else {
      let d = e.light || e.priest || t === "villager";
      if (!o) {
        let u = c ? -21 : e.light ? -10 : e.france ? -20 : -14;
        i.panel(d ? it : n, [[-11, 3], [11, 3], [12, u], [0, u - 3], [-12, u]], 13, 2), i.panel(d ? n : it, [[-11, 3], [0, 3], [0, u - 3], [-12, u]], 13.4), e.france ? (i.box(s, 0, -5, 14, 12, 12, 1), Et(i, e, 14.6, 5), i.rod(it, [-12, 21, 10], [11, 5, 13], 2.3, 2.3, 4)) : (f || c) && (i.box(s, 0, -5, 14, 10, 10, 1), Et(i, e, 14.6, 4.4));
      }
      if (f && !e.shock) for (let u of xe) i.rod(r >= 2 ? tt : bt, [u * 13, 22, 6], [u * 8, 7, 10], 4, 2.5, 4), i.gem(a, u * 10, 19, 10, 3);
    }
  }
  function xT(i, e) {
    let { kind: t, team: n, shade: s } = e;
    switch (t) {
      case "villager":
        if (e.fjord) {
          for (let r = 0; r < 3; r++) i.rod(r === 1 ? ki : ui, [-22, 12 + r * 5, -19], [20, 12 + r * 5, -19], 3.4);
          for (let r of xe) i.box(ft, r * 11, 17, -19, 3, 18, 8);
        } else if (e.jade) {
          i.rod(ki, [-27, 22, -10], [27, 22, -10], 1.8);
          for (let r of xe) i.rod(ft, [r * 25, 22, -10], [r * 25, 4, -10], 1.1), i.shape(ki, 25 * r, 0, -10, [[-6, 6], [2, 8], [4, 8.5, 6, n]], 6);
        } else if (e.dune) {
          i.shape(ki, 0, 0, -18, [[0, 9], [10, 13], [14, 13, 13, xi], [22, 15], [24, 15, 15, Te]]);
          for (let r of [-1, 0, 1]) i.gem(r ? 12861997 : Af, r * 6, 25, -18, 5, 5, 5);
        } else i.rod(ki, [-11, -2, -17], [13, 25, -17], 1.65), i.box(Ke, 13, 25, -17, 12, 5, 4);
        break;
      case "monk":
      case "abbot":
        if(e.japan||e.jade)break;
        i.box(oi, 18, 8, 8, 13, 17, 7), i.box(bt, 18, 8, 10, 11, 15, 5), i.box(xf, 18, 8, 13, 13, 17, 1.8), i.box(Te, 18, 8, 14, 2.5, 14, 1), i.box(Te, 18, 10, 14, 9, 2, 1);
        break;
      case "herald":
      case "marshal":
        i.at(18, 7, -1, -0.33, 0.42, -0.32, () => {
          i.rod(xi, [0, 0, 0], [0, 17, 0], 3, 5), i.rod(Te, [0, 17, 0], [0, 23, 0], 5, 10), i.rod(ft, [0, 23, 0], [0, 23.5, 0], 8), i.box(n, 0, 8, 2, 9, 6, 7);
        });
        break;
      case "mauler":
      case "guard":
        i.shape(Ke, 0, 0, 0, [[16, 19, 13], [22, 20, 15], [25, 17, 15, tt], [27, 15, 13, e.trim]]), i.gem(n, 0, 22, 14, 7, 9, 3);
        break;
      case "ironmonk":
        for (let r = 0; r < 12; r++) {
          let o = r * eo / 12;
          i.gem(r % 4 === 0 ? Te : oi, 17 * Math.sin(o), 21 - 6 * Math.cos(o), 20 * Math.cos(o), 5.2);
        }
        break;
      case "pathfinder":
        i.rod(ft, [-16, 2, -14], [15, 19, -15], 5.6), i.rod(xi, [10, 16, -15], [17, 20, -15], 6), i.gem(9826016, 17, 20, -15, 4);
        break;
      case "slinger":
        i.at(-15, 3, 0, 0, -0.4, 0.36, () => {
          i.rod(ft, [0, -12, 0], [0, 18, 0], 7, 5), i.rod(e.trim, [0, 6, 0], [0, 9, 0], 7);
        });
        break;
      case "skirmisher":
        i.shape(ft, 14, -2, 5, [[-8, 5], [-3, 9], [7, 7, 7, ui], [9, 7, 7, bt]]), i.gem(tt, 14, 8, 5, 6);
        break;
      case "arbalest":
      case "handgunner":
      case "dragoon":
      case "conquistador":
        i.rod(oi, [-11, 22, 13], [10, 4, 13], 3.5);
        for (let r = 0; r < 4; r++) i.rod(xi, [-11 + r * 5, 18 - r * 4, 14], [-7 + r * 5, 23 - r * 4, 14], 1.8);
        break;
      case "longbow":
      case "yeoman":
        i.at(13, 15, -15, 0, 0, -0.3, () => {
          i.rod(Af, [0, -16, 0], [0, 13, 0], 5.5);
          for (let r of xe) i.rod(bt, [r * 3, 9, 0], [r * 7, 32, 0], 1.9, 1);
          i.rod(Te, [0, 9, 0], [0, 13, 0], 6.2);
        });
        break;
      case "javelineer":
        i.at(12, 19, -12, 0, 0, -0.45, () => {
          for (let r of xe) i.rod(ft, [r * 3, -20, 0], [r * 5, 38, 0], 1.5), i.gem(n, r * 5, 35, 0, 3, 7, 5), i.gem(tt, r * 5, 44, 0, 4, 10, 4);
        });
        break;
      case "pikeman":
        i.at(-14, 5, -10, 0, -0.84, 0, () => {
          i.scale(0.8, 0.72, 1, () => {
            i.panel(e.trim, Mr, 3, 2), i.scale(0.88, 0.89, 1, () => i.panel(n, Mr, 3.4)), Et(i, e, 4, 10);
          });
        });
        break;
      case "swordsman":
        i.rod(n, [-10, 20, -11], [0, 18, -24], 5, 6), i.rod(it, [0, 18, -24], [14, 19, -34], 5, 2);
        break;
      case "horsebow":
      case "outrider":
        i.at(13, 13, -14, 0, 0, -0.53, () => {
          i.rod(ft, [0, -15, 0], [0, 17, 0], 6.7), i.rod(e.trim, [0, 10, 0], [0, 14, 0], 7);
          for (let r of xe) i.rod(it, [r * 2, 14, 0], [r * 5, 33, 0], 2, 1);
        });
        break;
      case "vanguard":
      case "champion":
        i.at(0, 5, -23, -0.24, ut, 0, () => {
          i.panel(e.trim, Mr, 1, 3), i.scale(0.85, 0.85, 1, () => i.panel(s, Mr, 1.4)), Et(i, e, 1.7, 11);
        });
        break;
    }
  }
  function bT(i, e) {
    let { team: t, shade: n, tier: s, trim: r, mail: o, hat: a, horse: f } = e, c = a === "cowl" || a === "beads" || a === "mitre", d = c ? -29 : f ? -4 : -11, u = e.kind === "pathfinder" || e.kind === "falconer", l = a === "straw", h = l && e.age < 3 ? 8409140 : c ? bt : s ? o : n;
    if(lacquered(e))return lacquerCoat(i,e)
    if(fieldKit(e))return i.scale(e.horse?1.04:1.08,1,1.04,()=>temperedCoat(i,e))
    if(!fitted(e)||e.fjord){
    if (i.shape(t, 0, 0, 0, [[d, 17, 13, h], [d + 2, 17, 13, l || u ? ft : r], [d + 5, 16, 12, n], [6, 13, 10, e.variant === 1 ? ft : e.variant === 2 ? n : t], [17, 17, 12, s >= 2 ? o : t], [25, 13, 10, s >= 2 ? tt : t]]), c) for (let p of xe) i.rod(a === "mitre" ? Te : bt, [p * 7, 22, 9], [p * 6, -25, 12], 1.75), i.gem(r, p * 6, -21, 13, 2.8, 5, 1.4);
    if (i.shape(ft, 0, 0, 0, [[2, 15, 11], [7, 15, 11]]), i.box(r, 0, 4, 11, 6, 5, 2), i.box(ft, 0, 4, 12, 3, 2, 1), i.box(l ? e.age > 2 ? ft : bt : t, 0, 15, 11, 12, 16, 2), l || u || e.bow || e.gun ? (i.rod(ft, [-12, 22, 9], [10, 5, 10], 2.1, 2.1, 4), i.box(xi, 1, 12, 11, 5, 5, 2), i.box(ft, 11, 2, 9, 8, 8, 5), i.box(ki, 11, 4, 11, 8, 3, 2)) : i.at(0, 15, 12, 0, 0, 0, () => Et(i, e, 0, 5)), s >= 2 || e.kind === "manatarms") for (let p of xe) i.rod(Ke, [p * 6, 6, 9], [p * 9, -8, 10], 4.2, 5.5, 4), i.rod(s >= 3 ? r : tt, [p * 9, -6, 10], [p * 9, -8, 10], 5.8, 5.8, 4);
    if (a === "slashed" || a === "furcap") for (let p = 0; p < 3; p++) i.rod(r, [-9, 10 + p * 4, 11], [9, 10 + p * 4, 11], 0.9, 0.9, 4);
    if (i.shape(n, 0, 0, 0, [[20, 18, 13], [24, 17, 12, t], [26, 11, 11, r]]), !e.fjord && a === "fur") for (let p of xe) i.gem(bt, p * 12, 23, -1, 11, 7, 13);
    }
    if (!e.fjord && !e.dune && !e.jade && !e.japan && (s >= 2 || c || e.kind === "herald" || e.kind === "yeoman") || u || e.variant === 1 && !e.japan) {
      let p = f ? -4 : u ? -24 : -19;
      i.shape(t, 0, 0, 0, [[p, 22, 4, t, -20], [p + 2, 22, 4, u ? ft : r, -19.6], [p + 4, 21.5, 4, n, -19], [22, 15, 5, u ? n : t, -10]]);
      for (let A of xe) i.rod(n, [A * 8, 22, -13], [A * 13, p + 2, -22], 1.2, 2.8, 4), i.gem(r, A * 11, 22, 9, 3.5);
      i.at(0, 6, f ? -21 : -19.5, f ? -0.36 : -0.24, ut, 0, () => Et(i, e, 0, 7));
    }
    if ((e.bow || e.prop === "javelin" || e.prop === "dart") && i.at(-8, 14, -14, 0, 0, 0.36, () => {
      i.rod(ft, [0, -12, 0], [0, 14, 0], 5, 6), i.rod(r, [0, 10, 0], [0, 14, 0], 6.5);
      for (let p of [-1, 0, 1]) {
        let A = (e.prop === "dart" ? 40 : 27) + p * 4;
        if(fieldKit(e) && e.kind==="longbow"){
          i.rod(ki,[p*3,13,0],[p*5,A,0],.85,.75,5)
          i.rod(bt,[p*5,A-5,0],[p*5,A+1,0],1.6,.8,4)
          continue
        }
        i.rod(ki, [p * 3, 13, 0], [p * 5, A, 0], 1), i.gem(e.prop === "dart" ? hi : bt, p * 5, A, 0, 2, 6, 3);
      }
    }), a === "straw" && (i.box(ft, 0, 10, -12, 20, 17, 10), i.box(ki, 0, 14, -17, 21, 8, 3), i.box(bt, 0, 12, -19, 3, 7, 2), e.age > 1 && i.rod(e.age === 4 ? t : bt, [-13, 20, -16], [13, 20, -16], 4.5), e.age === 4)) {
      for (let p of xe) i.box(r, p * 8, 20, -16, 2, 9, 9);
      i.box(ft, 0, -3, 11, 15, 10, 2), i.box(Te, 0, -7, 12, 15, 1.5, 1), i.gem(r, 0, -1, 12, 3, 3, 1.5);
    }
    if (e.kind === "pavise" && i.at(18, 13, -18, -0.22, ut - 0.38, 0.16, () => {
      i.shape(r, 0, 0, 0, [[-34, 26, 3], [30, 30, 4], [41, 23, 3]], 4), i.shape(t, 0, 0, 2, [[-32, 24, 3], [29, 28, 4], [39, 20, 3]], 4), i.box(n, 0, 0, 5, 7, 57, 2), Et(i, e, 6, 12), i.at(0, 10, -4, 0, ut, 0, () => {
        i.box(t, 0, 0, 0, 33, 50, 1), i.box(n, 0, 0, 0.6, 26, 38, 1), Et(i, e, 1.1, 11);
      });
      for (let p of xe) i.box(r, p * 12, 0, 5, 1.5, 48, 1);
    }), e.kind === "hussar") for (let p of xe) {
      i.rod(xi, [p * 14, 0, -12], [p * 19, 55, -35], 2);
      for (let A = 0; A < 8; A++) {
        let m = p * (15 + 0.6 * A), x = 12 + 5.7 * A, b = -17 - A * 2.4;
        i.rod(A % 3 === 0 ? e.braid : bt, [m, x, b], [m + p * 9, x + 11, b - 16], 3.7, 0, 4);
      }
    }
    if(fitted(e)&&!e.fjord){
      if(e.japan)ashigaru(i,e)
      else plateFront(i,e)
      if(e.kind!=="guard")xT(i,e)
      else {
       i.shape(Ke,0,0,0,[[19,17.6,14],[21,18.2,14.65,forgeBlue],[22,18,14.53,e.trim],[26,12.2,11,tt],[27,11,9,e.trim]],i.small?8:12)
       i.gem(e.team,0,22,14.65,4.5,5.5,1.86)
      }
      if(e.rome&&e.variant===1){
       i.rod(13150845,[-21,19,-17],[21,19,-17],6)
       for(const d of xe)i.rod(ft,[d*14,19,-17],[d*17,19,-17],6.29)
      }
      if(e.rome&&e.variant===3&&!plainBack(e)){
      let p = 13;
      i.at(p, 3, -14, -0.06, 0, -0.19, () => {
        i.rod(ui, [0, -10, 0], [0, 58, 0], 1.2), i.gem(r, 0, 59, 0, 2, 4, 2), i.at(0, 50, 0, 0, 0.13, 0, () => {
          i.box(t, 10, 0, 0, 21, 13, 1.4), i.box(r, 10, -6, 0, 21, 2, 1.7);
          for (let A of xe) i.gem(t, 21, A * 4, 0, 7, 4, 1.2);
        });
      }), i.rod(ft, [12, 22, 12], [-9, 5, 13], 2.6, 2.6, 4), i.box(ft, -9, 3, 10, 10, 9, 5), i.box(r, -9, 4, 13, 3, 3, 1);

      }
      return
    }
    if(cvOriginal(e)){
if (e.kind === "marshal" && !plainBack(e) && i.at(-15, 4, -18, -0.15, 0.45, 0.14, () => {
      i.rod(ft, [0, -8, 0], [0, 73, 0], 1.9), uf(i, e, true), i.gem(r, 0, 76, 0, 4, 9, 4);
    }), gT(i, e), xT(i, e), e.variant === 1) {
      i.shape(8807239, 0, 0, -2, [[17, 20, 14], [22, 22, 15], [27, 15, 11, 14203018]]), i.rod(13150845, [-24, 19, -17], [24, 19, -17], 7);
      for (let p of xe) i.rod(ft, [p * 14, 19, -17], [p * 17, 19, -17], 7.3);
      i.gem(r, 0, 21, 12, 3.4);
    } else if (e.variant === 2) {
      for (let p of xe) i.rod(r, [p * 9, 18, 11], [0, 11, 12], 1.2), i.gem(tt, p * 12, 2, 8, 5, 8, 4);
      i.gem(r, 0, 11, 13, 3, 4, 2), f || (i.shape(t, 0, -4, 10, [[-10, 1, 2], [-5, 10, 2, r], [6, 10, 2, t]], 4), i.gem(r, 0, -6, 12, 2.6, 4, 1.5));
    } else if (e.variant === 3 && e.kind !== "samurai" && !plainBack(e)) {
      let p = e.kind === "marshal" ? 16 : 13;
      i.at(p, 3, -14, -0.06, 0, -0.19, () => {
        i.rod(ui, [0, -10, 0], [0, 58, 0], 1.2), i.gem(r, 0, 59, 0, 2, 4, 2), i.at(0, 50, 0, 0, 0.13, 0, () => {
          i.box(t, 10, 0, 0, 21, 13, 1.4), i.box(r, 10, -6, 0, 21, 2, 1.7);
          for (let A of xe) i.gem(t, 21, A * 4, 0, 7, 4, 1.2);
        });
      }), i.rod(ft, [12, 22, 10], [-9, 5, 10], 2.6, 2.6, 4), i.box(ft, -9, 3, 10, 10, 9, 5), i.box(r, -9, 4, 13, 3, 3, 1);
    }
}else{
if (e.kind === "marshal"&&!plainBack(e)) i.at(-15, 4, -18, -0.15, 0.45, 0.14, () => {
      i.rod(ft, [0, -8, 0], [0, 73, 0], 1.9), uf(i, e, true), i.gem(r, 0, 76, 0, 4, 9, 4);
    }); dressCoat(i,e); xT(i,e);
}
  }
  function yT(i) {
    let e = new vr(), t = new vr();
    e.shape(ft, 0, 0, 0, [[0, 3, 4], [5, 6, 8], [11, 5, 6, bt, 2], [15, 3, 3, oi, 5]]), e.gem(oi, 0, 13, 5, 5, 5, 6), e.rod(ki, [0, 13, 8], [0, 12, 14], 2.7, 0), e.rod(oi, [0, 5, -4], [0, 0, -17], 4.5, 2.5, 4);
    for (let s of xe) {
      e.gem(Ii, s * 3, 14, 8, 1.2), e.rod(Te, [s * 2, 1, 0], [s * 2, -2, 2], 1.1), t.rod(ui, [s * 3, 0, 0], [s * 15, 7, -3], 5.2, 4, 5);
      for (let r = 0; r < 4; r++) t.rod(r % 2 ? oi : ft, [s * 11, 6, 1 - r * 2], [s * (26 - r * 2), 12 - r, -2 - r * 4], 3.7, 0.3, 4);
    }
    let n = e.mesh(i, "falcon", 2, 6, 18);
    n.scale.setScalar(1.55), t.mesh(n, "wings", 0, 7, 0);
  }
  function vT(i, e, t) {
    let { tier: n, team: s, shade: r, trim: o } = e;
    if (e.jade) {
      let a = e.priest || e.kind === "ironmonk";
      i.shape(s, t * 2, -1, 0, [[-10, 8, 10], [-8, 9, 11, o], [-4, 10, 11, a ? Sr : n ? wi : it], [1, 11, 12], [5, 9, 10, a ? Sr : n ? Oo : s], [7, 4, 6, o]]), n && !a && (i.gem(Te, t * 12, 0, 0, 3, 6, 6), i.gem(wi, t * 14, 0, 0, 2, 3.6, 3.6));
    } else if (e.japan && n && wearsOsode(e)) i.at(t * 7, 4, -1, 0, 0, t * 0.36, () => {
      let a = n >= 2 ? 4 : 3;
      for (let f = 0; f < a; f++) {
        let c = -f * 5, d = f === 0 ? 10 : 7;
        i.box(f === 0 ? s : Ri, 0, c, 0, d, 5, 23), i.box(f === a - 1 ? o : s, 0, c - 1.6, 0, d + 0.7, 1.8, 24);
      }
      for (let f of xe) i.box(Te, t * 4.2, -5, f * 7, 1.1, 14, 1.5);
    });
    else if (e.spain) {
      i.shape(s, t * 2, 0, 0, [[-11, 7, 7], [-8, 8, 9, o], [-2, 10, 11], [3, 9, 10], [6, 5, 7, n > 1 ? tt : it]]);
      for (let a of [-1, 0, 1]) i.gem(a ? it : ls, t * (a ? 9 : 11), -2, a * 6, 2, 7, 2.3, 4);
    } else if (e.rome && n) {
      i.shape(xi, 0, 0, 0, [[-11, 9, 11], [-9, 10, 11, Te], [-6, 9, 10, s], [-4, 11, 12, Te], [1, 11, 11, xi], [5, 9, 10, Te], [7, 5, 6, Ii]]);
      for (let a of xe) i.rod(oi, [t * 8, -8, a * 4], [t * 11, -16, a * 5], 3.3, 2.6, 4);
    } else if (e.dune) i.shape(it, 0, 0, 0, [[-8, 7, 7], [-4, 10, 11, o], [1, 10.5, 11, n >= 2 ? xi : it], [4, 9, 9, s], [6, 6, 6, Te]], 8), i.rod(Te, [0, 0, 7], [t * 7, -9, 6], 1.3), i.gem(s, t * 8, -10, 6, 2.6, 5, 3);
    else if (e.fjord) {
      i.shape(Tr, 0, 0, 0, [[-6, 10, 9], [-3, 11, 10, e.shade], [2, 12, 11, 12161638], [7, 6, 6, Zi]], 6);
      for (let a of xe) i.gem(Zi, t * 7, -3, a * 4, 4, 7, 4, 4);
    } else n >= 2 || e.shock ? (i.shape(Ke, 0, 0, 0, [[-7, 9, 11], [-5, 10, 11, o], [-2, 11, 12, s], [0, 11, 12, Ke], [5, 8, 10, tt], [7, 5, 6, hi]], 8), n === 3 && !e.france && i.at(t * 5, 3, 0, 0, t === 1 ? 0.5 : ut - 0.5, 0, () => i.scale(0.62, 0.5, 0.7, () => i.panel(Te, Tm, 0, 3)))) : (e.light || e.priest || e.kind === "villager") && i.shape(bt, 0, 0, 0, [[-7, 7, 7], [-4, 8, 8, s], [2, 8, 8, bt], [5, 5, 6, s]], 6);
    if(cvOriginal(e))if (e.shock && !e.japan && !e.jade && (t < 0 || n >= 2)) for (let a of xe) i.rod(n > 1 ? tt : bt, [t * 7, 1, a * 4], [t * 15, 12, a * 6], 3.4, 0.1, 4);
  }
  var d0 = new ie(11, -8, 23), km = new ie(-14, -11, 22), P3 = new ie(25, 1, 12), MT = new ie(0, 0, -19).applyEuler(new Ei(...C3, "YXZ")).add(new ie(3, 1, 30)), wT = km.clone().normalize(), ST = new ie(0, -11, 0).applyEuler(new Ei(...o0("odachi"), "YXZ")).add(d0);
  const cvSilver=0xcce8ff, cvGold=0xffbd32
  const cvMetal=[null,null,
    new Map([[Ke,0x7494b7],[tt,0xb2d4f4],[hi,0xedfcff],[Te,cvSilver],[cvSilver,cvSilver]]),
    new Map([[Ke,0xb76716],[tt,0xf59b1b],[hi,0xffce49],[Te,cvGold],[cvGold,cvGold]])]
  function cvTrim(e){return e.rank>=3?cvGold:cvSilver}
  function cvHand(e,side){
    if(e.rank<2||!vEl(e.kind))return 0
    return (e.bow?side>0:side<0||e.shield==="axe")?e.rank:0
  }
  function B3(i, e, t, n = false) {
    if(!n&&lacquered(e))return lacquerArm(i,e,t)
    if(!n&&usesCarry(e))return upperSleeve(i,e)
    if(!n&&t<0&&isThrower(e))return throwSleeve(i,e)
    let { tier: s, team: r, trim: o, skin: a, shield: f, prop: c, bow: d, gun: u } = e, l = t * 4, h = n ? [t, -5, 29] : c === "falcon" && t > 0 ? [8, 0, 18] : d ? t > 0 ? [3, 1, 30] : [22, 1, 11] : u ? t > 0 ? [e.horse ? 1 : -10, -6, 25] : [e.horse ? 20 : 12, -6, 9] : [l, -12, f && t > 0 ? 15 : 12], p = c === "odachi" && !n;
    if(regalia(e)&&t>0&&e.shield)h=[6.8,-13.6,18.2]
    if(fieldKit(e)&&e.kind==="knight"&&t>0)h=[7.25,-14.6,17.6]
    if(valeBow(e))h=t>0?[3,-2,40]:[24,5,19]
    p && (t < 0 ? d0 : km).toArray(h), c === "yumi" && t < 0 && P3.toArray(h);
    let A = n ? [t * 5, -10, 12] : p ? [l, -13, 10] : d && t > 0 ? [4, -3, 15] : [l, -13, 2];
    if(valeBow(e)){
      A=t>0?[6,-4,20]:[-2,-6,15]
      i.gem(oi,...A,5.5,5.4,5.6,9)
      if(!i.small)for(const q of [.18,.58]){
        const at=x=>A.map((v,j)=>v+(h[j]-v)*x)
        i.rod(0x90613c,at(q),at(q+.075),5.27-.93*q,5.26-.93*q,10)
      }
    }
    if(valeBow(e)){
      const at=q=>A.map(x=>q*x)
      i.rod(r,[0,0,0],at(.79),6.2,5.2,9)
      i.rod(e.kind==="archer"?ft:e.shade,at(.7),A,5.6,4.95,9)
      if(!i.small)i.rod(e.kind==="archer"?ki:o,at(.71),at(.77),5.78,5.75,10)
    }else i.rod(e.shock ? a : r, [0, 0, 0], A, e.shock ? 7.9 : 6.7, e.shock ? 6 : 4.5); i.rod(s||valeBow(e) ? ft : a, A, h, 4.6, 3.3);
    let m = A.map((x, b) => x + (h[b] - x) * 0.68);
    if(fitted(e)&&(e.france||e.spain||e.fjord||e.rome)){
      i.rod(s>=2?tt:ft,A,m,5,4)
      i.rod(s>=2?o:ki,m,m.map((x,b)=>x+(h[b]-x)*.33),4.3)
      if(west(e))westernBell(i,e,t)
      else if(regalia(e))highMantle(i,e,t)
      else if(e.france||e.spain)westernBell(i,e,t)
      else vT(i,e,t)
    }else if(fieldKit(e)){
      const plate=e.horse||!e.bow
      i.rod(plate?forgeBlue:0x54321f,A,m,5.1,4,valeBow(e)&&!i.small?10:6)
      i.rod(plate?forgeGold:0x885732,m,m.map((x,b)=>x+(h[b]-x)*.26),4.3)
      temperedShoulder(i,e,t)
    }else if(cvOriginal(e)){
i.rod(s >= 2 ? tt : ft, A, m, 5, 4), i.rod(s >= 2 ? o : ki, m, m.map((x, b) => x + (h[b] - x) * 0.33), 4.3), !e.spain && !e.rome && !e.jade && !e.dune && !e.fjord && s === 1 && !e.light && !e.shock && i.shape(s ? Em(e) : r, 0, 0, 0, [[-6, 8.5, 9], [-4, 8.5, 9, s ? o : e.shade], [1, 8.3, 8.5, s >= 2 ? tt : r], [5, 5, 6, s >= 2 ? r : e.braid]], 6), e.variant === 2 && (i.shape(Ke, 0, 0, 0, [[-7, 10, 10], [-4, 11, 11, o], [2, 10, 10, tt], [7, 6, 7, r]], 8), i.gem(o, t * 9, -1, 0, 2, 3, 4)), vT(i, e, t)
}else{
i.rod(s >= 2 ? tt : ft, A, m, 5, 4), i.rod(s >= 2 ? o : ki, m, m.map((x, b) => x + (h[b] - x) * 0.33), 4.3), !e.japan && !e.spain && !e.rome && !e.jade && !e.dune && !e.fjord && s === 1 && !e.light && !e.shock && i.shape(s ? Em(e) : r, 0, 0, 0, [[-6, 8.5, 9], [-4, 8.5, 9, s ? o : e.shade], [1, 8.3, 8.5, s >= 2 ? tt : r], [5, 5, 6, s >= 2 ? r : e.braid]], 6), (e.france||e.faction==="vale")&&e.variant === 2 && (i.shape(Ke, 0, 0, 0, [[-7, 10, 10], [-4, 11, 11, o], [2, 10, 10, tt], [7, 6, 7, r]], 8), i.gem(o, t * 9, -1, 0, 2, 3, 4)), dressSleeve(i, e, t)
} i.at(...h, 0, 0, 0, () => {
      if (fieldKit(e)?fieldGlove(i,e,t):i.shape(s ? oi : a, 0, 0, 0, [[-5, 4], [-2, 5], [3, 5], [5, 3]], 6), n) return;
      let x = i.vertices.length / 3;
      const grade=cvHand(e,t)
      if(grade){i.cvMetal=cvMetal[grade];e={...e,trim:cvTrim(e)}}
      d && t > 0 ? pT(i, e) : u && t < 0 ? i.at(4, 2, 8, e.horse ? -0.15 : 0, e.horse ? 0.3 : 0, 0, () => mT(i, e)) : t < 0 && !d && !u ? r3(i, e, c === "falcon" ? "sling" : c) : t > 0 && f === "axe" ? r3(i, e, f) : t > 0 && f && uT(i, e), i.vertices.length / 3 !== x && (i.splitAt = x); i.cvMetal=null;
    });
  }
  function o3(i, e, t) {
    if(lacquered(e)){
     i.shape(armourShadow,0,0,0,[[0,4.6,7.5,Kn,2.8],[1.4,4.8,8,oi,2.8],[3.6,4.7,7.5,armourShadow,2.6],[5,4.25,5,armourShadow,1],[7,4,4,cvCord],[9,4.4,4.6],[15,5.2,5.4],[16,5.3,5.5,e.team],[18,5.1,5.2],[19,5.2,5.2,cvCord],[25,5.6,5.5,e.shade]],i.small?8:10)
     if(!i.small)for(let a of [-.73,0,.73])i.rod(cvLacquer,[4.4*Math.sin(a),7,4.4*Math.cos(a)],[5*Math.sin(a),15,5.2*Math.cos(a)],.85,1.1,5)
     return
    }
    if(regalia(e)&&e.horse&&!i.small)return temperedLeg(i,e,t)
    if(fieldKit(e))return temperedLeg(i,e,t)
    i.shape(e.shade, 0, 0, 0, [[12, 4.5, 5], [19, 5.3, 6, e.shade, 1], [23, 6, 7], ...e.horse ? [[40, 7, 7]] : []], 6), i.shape(e.tier >= 2 ? Ke : oi, 0, 0, 0, [[0, 5.7, 9, Kn, 2.5], [2, 5.7, 9, Kn, 2.5], [5, 5.5, 8.5, oi, 2], [7, 4.5, 5], [15, 5, 5.5], [17, 6, 6, e.tier >= 2 ? tt : ft], [18, 6, 6, e.tier >= 2 ? Ke : ki]], 6), e.tier >= 2 && i.gem(tt, 0, 20, 6, 5.5, 5.5, 3), e.horse && (i.box(e.trim, t * 5, 3, 2, 2, 5, 12), i.rod(ft, [t * 5, 4, 2], [t * 4, 22, 2], 1.3));
  }
  function gf(i) {
    if (i.kind === "scout") return [0xd9cdb6, 0xc9b28c, 0xb9b4ac, 0xe0d3bd][i.variant];
    return i.kind === "camel" ? [14192716, 9920577, 15910535, 11958863][i.variant] : i.kind === "sunlance" || i.kind === "paladin" || i.kind === "gendarme" ? [16772047, 11901048, 15262681, 9602944][i.variant] : i.variant === 1 ? i.tier > 1 ? 10703150 : 5845542 : i.variant === 2 ? i.fjord ? 8878961 : 13748150 : i.variant === 3 ? i.kind === "marshal" ? 7158316 : 3154987 : i.kind === "hussar" ? 12549451 : i.kind === "outrider" ? 7829377 : i.kind === "marshal" ? 2696760 : i.dune ? 15320475 : i.jade ? 3088419 : i.japan ? 7026724 : i.spain ? 13013592 : i.rome ? 3548729 : i.fjord ? i.tier > 1 ? 7758686 : 14267785 : i.tier > 1 ? 5321530 : 10833960;
  }
  var hf = [[-23, 12], [15, 14], [17, -12], [10, -12], [9, -17], [2, -17], [1, -12], [-9, -12], [-10, -17], [-17, -16]], ba = [[-22, 10], [16, 13], [19, -5], [12, -14], [0, -19], [-13, -13]];
  function TT(i, e, t) {
    let { team: n, shade: s, trim: r, kind: o } = e, a = e.tier === 0 || o === "horsebow" || o === "windbow", f = e.tier === 3, c = o === "cataphract" || o === "paladin";
    if (i.at(t * 17, 6, -22, -0.13, t * 1.95, -t * 0.07, () => {
      let d = a ? 0.66 : f ? 1.13 : 0.91;
      i.scale(d, d, d, () => {
        if (e.fjord) {
          i.rod(oi, [0, 1, -2], [0, 1, 1], 17, 17, 10), i.rod(tt, [0, 1, 1], [0, 1, 3], 17, 17, 10), i.rod(n, [0, 1, 3], [0, 1, 4], 15, 15, 10);
          for (let u of xe) i.at(0, 1, 4, 0, 0, u * 0.76, () => i.box(Zi, 0, 0, 0, 3, 30, 2));
          i.gem(Ke, 0, 0, 5, 7, 7, 5), i.gem(tt, 0, 0, 7, 4), i.gem(Zi, 0, 13, 2, 16, 6, 6);
        } else if (e.jade) {
          for (let u = 0; u < (f ? 5 : 4); u++) i.box(u === 0 || u === 4 ? wi : n, 0, 12 - u * 6, 1 + u * 0.6, 34 + u * 2, 6.8, 4), i.box(er, 0, 9 - u * 6, 1 + u * 0.6, 34 + u * 2, 1.8, 5);
          for (let u of xe) i.box(Te, u * 12, f ? 0 : 3, 4, 2, f ? 29 : 23, 2);
          Et(i, e, 6, 9);
        } else if (e.dune) {
          i.panel(Te, ba, 2, 3), i.scale(0.9, 0.87, 1, () => i.panel(it, ba, 2.5)), i.scale(0.72, 0.71, 1, () => i.panel(n, ba, 3)), Et(i, e, 3, 8);
          for (let u of [-12, 0, 12]) i.gem(Te, u, -18 + Math.abs(u) * 0.4, 2, 3), i.gem(n, u, -22 + Math.abs(u) * 0.4, 2, 3.4, 6, 3);
        } else if (e.france) {
          let u = o === "gendarme" ? 1.32 : 1;
          i.scale(1, u, 1, () => {
            i.panel(Te, hf, 2, 3), i.scale(0.92, 0.91, 1, () => i.panel(n, hf, 2.6)), i.box(it, 0, 2, 3, 8, 20, 0.5);
            for (let l of xe) i.box(it, l * 10, 1, 3, 10, 5, 0.5);
            i.scale(0.55, 0.55, 1, () => i.panel(s, Mr, 3.5)), Et(i, e, 3.6, 7);
          });
        } else if (e.japan) {
          i.panel(n, mf, 2, 3), i.scale(0.84, 0.75, 1, () => i.panel(Ri, mf, 2.8)), Et(i, e, 3, 10);
          for (let u of xe) i.box(it, 0, u * 15, 3, 31, 2, 1);
        } else if (e.rome) {
          i.panel(Te, ba, 2, 3), i.scale(0.91, 0.87, 1, () => i.panel(wr, ba, 2.6)), Et(i, e, 3, 10);
          for (let u of [-1, 0, 1]) i.gem(u ? n : Te, u * 11, -20 + Math.abs(u) * 5, 1, 4, 8, 3, 4);
        } else e.spain ? (i.panel(ls, ba, 2, 3), i.scale(0.87, 0.82, 1, () => i.panel(n, ba, 2.6)), Et(i, e, 3, 9), i.rod(Ii, [-17, 8, 3], [14, 10, 3], 1.7, 1.7, 4)) : (i.panel(r, hf, 2, 3), i.scale(0.9, 0.86, 1, () => i.panel(n, hf, 2.6)), i.box(s, 0, 1, 3, 23, 20, 0.4), i.box(it, -t * 14, 0, 3, 4, 22, 0.4), Et(i, e, 3.5, 10));
      });
    }), e.fjord) for (let d = 0; d < 4; d++) i.gem(d % 2 ? Zi : Tr, t * (12 - d), 23 + d * 4, 19 + d * 4, 6, 10, 7);
    else if (!a) if (e.jade || f) for (let d = 0; d < (f ? 4 : 3); d++) i.at(t * (15 - d * 1.1), 11 + d * 6, 27 + d * 3, 0, 0, t * 0.18, () => {
      let u = e.jade ? wi : e.japan ? Ri : e.rome ? d % 2 ? xi : Te : c ? tt : n;
      i.box(u, 0, 0, 0, 5, 7, 22 - d), i.box(r, 0, -2.7, 0, 6, 1.5, 23 - d);
    });
    else i.rod(e.dune || e.france ? it : e.spain ? ls : n, [t * 12, -3, 34], [t * 18, 16, 10], 5, 4), i.gem(r, t * 15, 4, 29, 4);
    f && i.at(t * 16, 2, 19, 0, t * 1.33, 0, () => {
      if (e.rome) {
        i.panel(xi, Mr, 2, 3);
        for (let d = 0; d < 5; d++) {
          let u = 34 - Math.max(0, d - 1) * 6;
          i.box(d % 2 ? xi : Te, 0, 12 - d * 6, 3, u, 6, 3), i.box(Ii, 0, 10 - d * 6, 5, u, 1.5, 1);
        }
      } else {
        let d = e.france ? hf : e.japan ? mf : pf, u = e.jade ? wi : e.spain ? ls : e.france ? it : s;
        i.panel(u, d, 2, 3), i.scale(0.88, 0.9, 1, () => i.panel(n, d, 2.6)), Et(i, e, 3, 10);
      }
    });
  }
  function CT(i, e) {
    let { team: t, trim: n } = e, s = e.tier >= 2, r = e.jade ? wi : e.dune || e.rome ? Te : e.japan ? Ri : e.fjord ? Ke : tt;
    if (i.shape(r, 0, 0, 0, [[6, 11, 14], [8, 12, 16, n], [13, 9, 10, s ? r : t]]), i.gem(t, 0, 7, 13, 5, 4, 10, 4), e.fjord) s && c0(i, e, 10, 10), i.gem(Zi, 0, 13, 1, 12, 7, 13), i.gem(Ke, 0, 14, 6, 5, 4, 7);
    else if (e.dune) {
      i.gem(it, 0, 13, 1, 11, 6, 11), i.gem(t, 0, 14, 6, 6, 6, 5);
      for (let o of xe) i.gem(Te, o * 10, 6, 12, 3), i.gem(t, o * 12, -1, 10, 4, 8, 3);
      s && $r(i, e, 0, 16, -1, 23, Sr, 10);
    } else if (e.jade) {
      i.gem(Te, 0, 12, 7, 5, 7, 5);
      for (let o of xe) i.rod(n, [o * 3, 12, 7], [o * 12, 18, 6], 2.7, 2.1, 4), i.rod(n, [o * 12, 18, 6], [o * 16, s ? 29 : 21, 5], 2.1, 0.1, 4);
    } else if (e.france && s) $r(i, e, 0, 15, 0, 22, it, 16), i.gem(t, 0, 17, 7, 5, 10, 5);
    else if (e.rome) i.gem(Te, 0, 8, 15, 8, 6, 13), i.rod(wr, [0, 12, 1], [0, s ? 31 : 22, 3], 6, 2);
    else if (e.japan) {
      i.gem(Te, 0, 11, 11, 4, 7, 2);
      for (let o of xe) i.rod(t, [o * 11, 7, 1], [o * 14, -6, 3], 4, 1);
    } else if (e.spain) {
      i.shape(ls, 0, 0, 0, [[8, 13, 16], [11, 11, 14], [13, 10, 10, Te]]);
      for (let o of xe) i.gem(ls, o * 10, 3, 10, 3, 8, 3);
    } else s && (i.gem(t, 0, 14, 1, 6, 8, 6), e.kind === "paladin" || e.kind === "sunlance" ? Cm(i, e, 10, 0.65) : $r(i, e, 0, 17, -1, 21, t, 11));
  }
  function vG(r, i) {
    let c = i.rank >= 2 ? Te : hi;
    if(fieldKit(i)&&i.kind==="knight"){
      for(const d of xe)r.gem(c,d*9,21,9,2.2,2.4,1.6,7)
      r.shape(c,0,0,0,[[4,13.2,10.5],[5.65,13.1,10.5]],14)
      return
    }
    r.rod(c, [11, 25, 12.5], [-10, 7, 13.5], 2.5, 2.5, 5);
    if(!i.japan&&!i.jade)for (let o of xe) r.at(o * 15.5, 29, 0, 0, 0, o * 0.45, () => {
      r.shape(c, 0, 0, 0, [[-2.5, 7.5, 7], [1.5, 7.8, 7.2], [4, 4.5, 4.6, c]], 8), i.rank >= 2 && r.gem(Ii, 0, 5.5, 0, 2, 2.4, 2, 5);
    });
  }
  function vB(i, e) {
    for (let o of xe) i.box(e.team, o * 21, 4, 2, 2.5, 20, 62), i.box(Te, o * 21.6, -6.5, 2, 2.8, 2.6, 62), i.gem(Te, o * 22.4, 6, 14, 3, 4.5, 1.6);
  }
  function ET(i, e) {
    if(regalia(e)&&e.horse)return harness(i,e)
    if(fieldKit(e))return courser(i,e)
    e.rank >= 2 && e.kind !== "camel" && vB(i, e);
    let t = e.kind === "camel", n = gf(e), s = t ? ui : e.kind === "sunlance" ? 13412200 : e.kind === "paladin" ? tt : oi, r = t ? 14 : 0;
    if (i.shape(n, 0, 0, 0, [[-8, 13, 30], [1, 20, 42], [12, 19, 42], [19, 14, 34]]), i.shape(n, 0, 0, 0, [[4, 15, 19, n, 23], [18, 14, 16, n, t ? 34 : 28], [29 + r, 10, 12, n, t ? 39 : 33], [37 + r, 8, 10, n, t ? 42 : 38]]), !t) {
      i.rod(s, [0, 15, 16], [0, 38 + r, 30], 6, 4);
      for (let o = 0; o < 4; o++) i.rod(s, [0, 23 + 5 * o, 22 + 3 * o], [0, 18 + 5 * o, 11 + 3 * o], 4.5, 0.5);
    }
    i.rod(s, [0, 11, -32], [0, -2, -45], 6, 5), i.rod(s, [0, -2, -45], [0, -20, -49], 5, 2), i.at(0, 32 + r, 39, t ? 0.1 : 0.52, 0, 0, () => {
      i.shape(n, 0, 0, 0, [[-10, 6, 15, n, 7], [-5, 10, 19, n, 6], [7, 11, 16, n, 3], [11, 8, 10]]), i.rod(t ? ft : s, [0, -3, 15], [0, -4, 26], 8, 6.5, 8), i.box(e.team, 0, -2, 16, 18, 15, 4);
      for (let o of xe) i.gem(Kn, o * 9.6, 3, 8, 2.3, 2.4, 2.5), i.gem(Kn, o * 3, -2, 26, 1.5), i.rod(n, [o * 5, 8, -4], [o * 8, t ? 14 : 18, -7], 3, 0.3), i.rod(ft, [o * 9, 7, -3], [o * 8, -3, 17], 1.3), i.gem(e.trim, o * 9, -2, 15, 2.5);
      e.tier > 0 ? CT(i, e) : i.gem(bt, 0, 7, 13, 2, 4, 8);
    }), i.shape(e.team, 0, 0, -5, [[e.tier >= 2 ? -10 : -2, 21, 31], [e.tier >= 2 ? -7 : 1, 21, 31, e.trim], [16, 19, 29], [22, 14, 20, e.shade]]), t && i.gem(n, 0, 18, -27, 17, 19, 17), i.box(ft, 0, 21, -3, 36, 6, 27);
    for (let o of xe) TT(i, e, o), (e.kind === "outrider" || e.kind === "dragoon") && (i.box(ft, o * 17, 13, -22, 8, 15, 16), i.box(ki, o * 18, 16, -22, 9, 7, 17), i.box(e.trim, o * 23, 15, -22, 2, 4, 4)), i.rod(oi, [o * 13, 25, 6], [o * 10, 24 + r, 53], 1.2), i.rod(e.trim, [o * 15, 16, 20], [o * 10, 4, 36], 2);
    if (i.gem(e.team, 0, 5, 38, 13, 15, 7), i.gem(e.trim, 0, 5, 43, 7, 7, 3), e.tier >= 2 && (i.shape(e.fjord ? Zi : e.dune ? it : e.jade ? wi : bt, 0, 0, -27, [[-4, 11, 15], [-1, 14, 16, e.trim], [14, 16, 16, e.team], [20, 12, 11]]), i.at(0, 6, -42, 0, ut, 0, () => Et(i, e, 2, 7))), e.variant === 1) {
      i.rod(bt, [-22, 23, -25], [22, 23, -25], 6);
      for (let o of xe) i.rod(ui, [o * 12, 23, -25], [o * 15, 23, -25], 6.4);
    } else if (e.variant === 2) i.rod(e.team, [0, 42 + r, 35], [0, 57 + r, 26], 5, 1.5), i.gem(e.trim, 0, 45 + r, 34, 5);
    else if (e.variant === 3) for (let o of xe) i.box(ft, o * 18, 6, -24, 10, 14, 15);
  }
  function kT(i, e, t) {
    if(fieldKit(t)||regalia(t))return fetlock(i,e,t)
    let n = gf(t), s = e ? 3 : -5;
    i.shape(oi, 0, 0, 0, [[0, 5, 7, oi, 1], [5, 5, 6], [8, 4, 4, bt], [18, 4, 4, oi, s], [22, 5, 6, n, s], [24, 5.5, 6, n, s]], 6);
  }
  var as = 8092546, Vl = 6707290;
  function RT(i, e) {
    let { team: t, shade: n, trim: s } = e, r = e.kind === "towerElephant";
    i.shape(as, 0, 0, 0, [[-19, 21, 36], [-5, 34, 52], [18, 34, 50], [32, 27, 40], [39, 17, 28]], 10), i.rod(Vl, [0, 17, -45], [0, -18, -54], 2.2, 1), i.gem(oi, 0, -20, -54, 3, 8, 3), i.shape(t, 0, 0, -7, [[-12, 36, 36], [-9, 36, 36, s], [-6, 36, 36, n], [24, 34, 33], [36, 30, 29, t], [41, 24, 23, s]], 10);
    for (let o of xe) i.at(o * 35, 6, -7, 0, o * ut / 2, 0, () => {
      i.box(t, 0, 0, 0, 37, 39, 2), i.box(n, 0, 0, 2, 29, 32, 1), Et(i, e, 3, 13);
      for (let a of xe) i.box(e.veil, a * 16, 0, 1, 4, 37, 2);
      i.box(s, 0, -19, 1, 40, 3, 3);
      for (let a of [-14, 0, 14]) i.gem(Te, a, -23, 0, 4, 7, 3);
    }), i.rod(ft, [o * 21, 22, 26], [o * 28, -9, 25], 3.3), i.gem(s, o * 29, 1, 26, 4.5);
    i.shape(as, 0, 18, 45, [[-23, 17, 17], [-15, 23, 22], [6, 26, 25], [18, 21, 22], [25, 13, 14]], 10);
    for (let o of xe) i.at(o * 25, 20, 42, 0.13, o * 0.53, o * 0.23, () => {
      i.shape(Vl, 0, 0, 0, [[-21, 6, 3, Vl, 0, -o * 3], [-6, 15, 5], [13, 18, 5], [19, 7, 3]], 8), i.gem(9791843, 3 * o, 0, 4, 11, 16, 3), i.gem(s, 5 * o, -15, 4, 2.4, 5, 2.4);
    }), i.gem(Kn, o * 16, 19, 63, 2.8, 2.1, 3), i.rod(bt, [o * 12, 6, 60], [o * 16, 0, 74], 4.2, 3), i.rod(bt, [o * 16, 0, 74], [o * 19, 1, 85], 3, 1.8), i.rod(bt, [o * 19, 1, 85], [o * 19, 8, 91], 1.8, 0), i.rod(s, [o * 12, 7, 59], [o * 13, 4, 65], 5), i.rod(t, [o * 23, 22, 56], [o * 8, 31, 65], 3.6);
    if (i.at(0, 30, 63, -0.5, 0, 0, () => {
      i.gem(s, 0, 0, 0, 17, 21, 5, 4), i.gem(t, 0, 0, 2, 14, 17, 5, 4), Et(i, e, 7, 10);
    }), i.shape(e.jade ? wi : e.fjord ? Tr : e.dune ? it : tt, 0, 28, 43, [[2, 25, 21], [5, 26, 22, s], [12, 21, 19, t], [16, 15, 14], [18, 10, 10, e.trim]]), e.fjord) i.at(0, 45, 43, 0, 0, 0, () => i.scale(1.3, 1.2, 1.3, () => c0(i, e, 0, 13))), i.gem(Zi, 0, 45, 45, 16, 7, 12);
    else if (e.dune) {
      i.shape(it, 0, 41, 44, [[0, 14], [7, 14, 14, it], [11, 10, 10, Te], [16, 6, 6, t], [24, 0, 0, Te]]);
      for (let o of xe) i.rod(Te, [o * 12, 43, 47], [o * 27, 34, 50], 2.2), i.gem(t, o * 27, 27, 50, 4, 10, 4);
    } else if (e.jade) {
      i.at(0, 43, 56, -0.28, 0, 0, () => i.panel(Te, A3, 2, 4));
      for (let o of xe) for (let a = 0; a < 3; a++) i.at(o * (22 + a * 4), 36 - a * 6, 45, 0, o * 0.6, o * 0.18, () => {
        i.box(a === 1 ? t : wi, 0, 0, 0, 11, 7, 14), i.box(Te, 0, -2.5, 0, 12, 1.8, 15);
      });
    } else i.at(0, 42, 47, 0, 0, 0, () => Cm(i, e, 0, 0.93)), i.gem(t, 0, 48, 46, 7, 11, 7);
    if (i.box(ft, 0, 41, -6, 52, 6, 42), e.variant === 1) for (let o of xe) i.box(ft, o * 27, 21, -27, 16, 19, 16), i.rod(bt, [o * 34, 35, -10], [o * 34, 35, -42], 8.5), i.rod(ft, [o * 34, 35, -23], [o * 34, 35, -28], 9), i.box(ui, o * 27, 29, -27, 15, 17, 4);
    else if (e.variant === 2) {
      i.gem(s, 0, 39, 53, 12, 11, 12);
      for (let o of xe) i.rod(t, [o * 7, 41, 48], [o * 14, 60, 42], 5.3, 1), i.rod(Te, [o * 14, 3, 66], [o * 17, 1, 77], 4.7, 3.7);
    } else if (e.variant === 3) for (let o of xe) i.rod(ft, [o * 25, 38, -23], [o * 25, 110, -23], 2.1), i.box(t, o * 25, 100, -33, 3, 18, 20), i.box(s, o * 25, 92, -33, 3.3, 3, 21), i.gem(s, o * 25, 110, -23, 4, 6, 4), i.gem(Te, o * 16, 1, 72, 5, 6, 10);
    if (r) {
      for (let o of xe) e.variant !== 3 && i.at(o * 27, 51, -23, 0, o * 0.43, -o * 0.12, () => {
        i.rod(ui, [0, 0, 0], [0, 52, 0], 2), i.rod(s, [0, 52, 0], [o * 17, 52, 0], 1.3), i.box(t, o * 9, 37, 0, 18, 29, 2), i.box(e.veil, o * 9, 25, 0, 19, 4, 2.4), i.gem(Te, 0, 55, 0, 4, 6, 4), i.at(o * 9, 38, 1, 0, 0, 0, () => Et(i, e, 0.3, 7));
      });
      i.box(ui, 0, 48, -6, 56, 9, 46);
      for (let o = 0; o < 4; o++) i.at(0, 51, -6, 0, o * ut / 2, 0, () => {
        let a = o % 2 ? 46 : 56, f = o % 2 ? 27 : 22;
        i.box(t, 0, 5, f, a, 14, 3), i.box(s, 0, 12, f, a, 2, 4);
        for (let c of xe) i.box(ui, c * (a * 0.5 - 3), 8, f, 6, 19, 5), i.gem(Te, c * (a * 0.5 - 3), 19, f, 4, 6, 4);
        i.at(0, 5, f + 1.5, 0, 0, 0, () => Et(i, e, 1, 5));
      });
    }
  }
  function IT(i) {
    let e = new vr();
    e.shape(as, 0, 0, 0, [[-43, 5, 5, as, 15], [-37, 5, 6, as, 6], [-22, 6, 6, as, 2], [-11, 7, 7, as, 3], [1, 9, 9], [8, 8, 8]]), e.rod(as, [0, -41, 13], [0, -34, 22], 5, 3.5), e.rod(Vl, [0, -35, 21], [0, -33, 23], 3.5), e.mesh(i, "trunk", 0, 11, 65);
  }
  function PT(i, e) {
    i.shape(as, 0, 0, 0, [[0, 10, 12, Vl, 1], [5, 11, 12], [9, 10, 11, Vl], [12, 10, 11, Te], [22, 9, 10, as, e * 2], [29, 10, 11, as, e * 2]]);
    for (let t = -1; t <= 1; t++) i.gem(12562848, t * 5, 3, 11 - Math.abs(t), 2.3, 3, 1.6, 4);
  }
  function a3(i, e, t) {
    i.at(t * 28, 0, 0, 0, 0, -ut / 2, () => {
      i.shape(Ke, 0, 0, 0, [[-4, 15], [4, 15]], 12), i.shape(ui, 0, 0, 0, [[-4.5, 12], [4.5, 12]], 12);
      for (let n = 0; n < 4; n++) i.at(0, 0, 0, 0, n * ut / 4, 0, () => i.box(ki, 0, 0, 0, 3, 10, 25));
      i.rod(e.trim, [0, 0, 0], [0, t * 7, 0], 5), i.gem(Ke, 0, t * 7, 0, 3);
      for (let n = 0; n < 4; n++) i.gem(xi, 9 * Math.cos(n * ut / 2), t * 5, 9 * Math.sin(n * ut / 2), 1.7, 1.4, 1.7, 4);
    });
  }
  function BT(i, e, t) {
    for (let n of xe) {
      for (let s of xe) i.rod(ft, [n * 24, 19, 31 * s], [n * 21, 126, 24 * s], 5.5, 4.4, 4), i.box(Ke, n * 24, 31, 31 * s, 8, 9, 9);
      i.at(n * 23, 0, 0, 0, n * ut / 2, 0, () => {
        for (let s = 0; s < 3; s++) {
          let r = 34 + s * 31, o = 60 - s * 4;
          i.box(ui, 0, r, -2, o, 27, 4), i.box(ki, 0, r + 13, 1, o + 2, 4, 5), i.rod(ft, [-o / 2, r - 12, 2], [o / 2, r + 12, 2], 3, 3, 4), i.rod(ft, [o / 2, r - 12, 2], [-o / 2, r + 12, 2], 3, 3, 4);
        }
        i.box(t.team, 0, 97, 5, 26, 44, 2), i.box(t.trim, 0, 76, 5, 27, 3, 3), i.at(0, 97, 6, 0, 0, 0, () => Et(i, t, 1, 10));
      }), i.box(ui, 0, 67, n * 27, 44, 93, 4);
      for (let s = 0; s < 11; s++) i.box(s % 3 ? ki : ft, 0, 29 + s * 8, n * 30, 43, 1.4, 2);
      i.box(ft, n * 9, 69, -34, 3, 95, 3);
    }
    for (let n = 0; n < 10; n++) i.box(ki, 0, 27 + n * 9, -35, 21, 2, 3);
    i.box(ui, 0, 118, 0, 60, 6, 66);
    for (let n = 0; n < 4; n++) i.at(0, 0, 0, 0, n * ut / 2, 0, () => {
      i.box(t.team, 0, 126, 29, 59, 14, 4), i.box(t.trim, 0, 120, 30, 60, 3, 5);
      for (let s of [-23, -8, 8, 23]) i.box(ui, s, 135, 29, 9, 9, 5);
      t.variant === 3 && (i.rod(Ke, [0, 125, 31], [0, 125, 35], 13, 13, 10), i.rod(t.trim, [0, 125, 35], [0, 125, 36], 10, 10, 10), i.gem(t.team, 0, 125, 36, 8, 8, 4));
    });
    if (t.variant === 1) for (let n of xe) i.at(n * 16, 133, 0, 0, 0, -n * 0.31, () => {
      i.box(t.team, 0, 0, 0, 34, 5, 68);
      for (let s of [-30, 0, 30]) i.box(t.trim, 0, 1, s, 35, 5, 3);
    });
    i.rod(ft, [0, 120, 0], [0, 169, 0], 2), i.gem(t.trim, 0, 169, 0, 4, 6, 4), e.box(t.team, -16, 0, 0, 32, 21, 2), e.box(t.trim, -16, -10, 0, 32, 2, 3);
    for (let n of xe) e.at(-16, 0, 0, 0, n > 0 ? 0 : ut, 0, () => Et(e, t, 1.4, 7));
  }
  var LT = [[-10, -5], [-7, 10], [-13, 23], [-2, 19], [-1, 30], [6, 24], [17, 21], [23, 14], [20, 9], [13, 13], [6, 12], [4, 1], [10, -9]], DT = [[-5, -11], [-7, 3], [-10, 10], [8, 4], [24, 6], [30, 11], [26, 0], [14, -6]];
  function l3(i, e) {
    i.panel(e.fjord ? Tr : wi, LT, 3, 6), i.panel(e.fjord ? Zi : Te, [[5, 21], [15, 19], [21, 13], [10, 16], [4, 15]], 3.3), i.gem(e.fjord ? Sr : it, 9, 19, 3.4, 2), i.rod(e.fjord ? Zi : Te, [1, 23, 0], [-10, 34, 0], 3.5, 0.1), i.rod(e.fjord ? ui : Te, [7, 9, 0], [20, 5, 0], 3, 1.5);
  }
  function FT(i, e, t) {
    let { kind: n, trim: s, team: r, shade: o } = e, a = T3[e.faction], f = n === "siegeTower", c = n === "ram", d = f || c || n === "trebuchet", u = f ? 125 : c ? 52 : n === "trebuchet" ? 40 : 34, l = n === "ballista" || n === "scorpion", h = n === "trebuchet" || n === "onager", p = t + (d ? 8 : 3);
    for (let A of xe) {
      let m = f ? 30 : c ? 28 : 25;
      if (i.box(e.jade ? wi : e.dune ? ki : e.fjord ? Tr : a?.field ?? Ke, A * m, u, 0, 6, 6, p * 2), i.box(s, A * m, u + 3, 0, 6.5, 1.5, p * 2), !f && !c) for (let x of xe) i.rod(e.fjord ? oi : ui, [A * 19, 20, x * t], [A * m, u, x * t], 4, 4, 4);
      if (e.fjord) {
        i.at(A * m, u, l ? -t + 4 : p - 4, 0, l ? ut / 2 : -ut / 2, 0, () => l3(i, e));
        for (let x of d ? [-18, 6] : [0]) i.at(A * (m + 4), u - 2, x, 0, A * ut / 2, 0, () => {
          i.rod(tt, [0, 0, -1], [0, 0, 2], 12, 12, 10), i.rod(r, [0, 0, 2], [0, 0, 3], 10.5, 10.5, 10);
          for (let b of xe) i.at(0, 0, 3, 0, 0, b * 0.785, () => i.box(Zi, 0, 0, 0, 2, 20, 1));
          i.gem(Ke, 0, 0, 4, 4, 4, 4);
        });
      } else if (e.dune) {
        let x = u + (f ? 24 : c ? 12 : 15);
        for (let b of [-p, p]) i.rod(xi, [A * m, u, b], [A * m, x, b], 2.4), i.gem(Te, A * m, x + 1, b, 4, 7, 4);
        i.at(A * m, x - 3, 0, 0, A * ut / 2, 0, () => {
          i.panel(it, [[-p, 2], [0, -1], [p, 2], [p, -7], [0, -13], [-p, -7]], 1, 2), i.panel(Te, [[-p, -6], [0, -12], [p, -6], [p, -9], [0, -16], [-p, -9]], 1.2, 1.2), i.gem(r, 0, -6, 2, 7, 6, 3, 4);
          for (let b of xe) i.gem(Sr, b * p * 0.66, -13, 0, 3, 6, 3);
        }), i.at(A * m, u, 0, 0, A * ut / 2, 0, () => {
          i.scale(0.61, 0.65, 1, () => i.panel(r, ym, 5, 3)), Et(i, e, 5, 7);
        });
      } else if (e.jade) i.at(A * m, u, 0, 0, A * ut / 2, 0, () => {
        for (let x of xe) i.at(x * (p - 12), 1, 0, 0, x > 0 ? 0 : ut, 0, () => {
          i.panel(wi, DT, 4, 8), i.rod(Te, [-3, 5, 0], [22, 6, 0], 1.8), i.rod(Te, [22, 6, 0], [30, 12, 0], 1.8, 0.2), i.gem(r, 23, -5, 0, 3, 9, 3);
        });
        i.box(er, 0, 0, 3, 24, 15, 3), i.box(r, 0, 0, 5, 22, 12, 2), Et(i, e, 6, 6);
      }), (f || c || h) && i.at(A * (m - 4), u + 5, -p + 4, n === "trebuchet" ? 0.76 : 0, 0.65, 0, () => {
        i.rod(er, [0, -5, 0], [0, 38, 0], 1.5), i.box(r, 8, 22, 0, 16, 27, 2), i.box(s, 8, 35, 0, 19, 2, 2.5), i.at(8, 24, 1.2, 0, 0, 0, () => Et(i, e, 1, 6));
      });
      else if (a) i.at(A * m, u, 0, 0, A * ut / 2, 0, () => {
        i.box(a.field, 0, -3, 2, 2 * p, 14, 3), i.box(r, 0, -2, 4, 2 * p, 7, 2);
        for (let x of xe) i.box(Te, x * (p - 4), -2, 4, 4, 18, 3), e.rome && i.gem(Te, x * (p - 6), 10, 0, 5, 9, 4), e.spain && i.box(Ke, x * (p - 4), 9, 0, 9, 11, 8);
        i.scale(0.78, 0.69, 1, () => i.panel(s, a.shield, 6, 3)), i.scale(0.69, 0.61, 1, () => i.panel(o, a.shield, 6.5)), Et(i, e, 6.6, 9);
      }), e.japan && (c || f) && i.at(A * m - 8, u, -p + 13, 0, 0, 0, () => {
        i.scale(0.75, 0.68, 0.8, () => I3(i, e));
      }), e.france && i.at(A * m, u + 14, l ? -t : t, 0, A * 0.84, 0, () => i.panel(Te, Sm, 2, 4));
      else {
        i.at(A * m, u, 0, 0, A * ut / 2, 0, () => {
          i.panel(s, [[0, -11], [-p, -4], [-p, 6], [p, 6], [p, -4]], 3.2, 5), i.box(r, 0, 0, 3.6, p * 2, 9, 1);
          for (let b of xe) i.box(it, b * p * 0.53, 1, 4, 6, 10, 1), i.box(tt, b * (p - 4), 7, 0, 8, 11, 7);
          i.scale(0.66, 0.65, 1, () => i.panel(s, pf, 5.5, 2)), i.scale(0.59, 0.58, 1, () => i.panel(o, pf, 6)), Et(i, e, 6, 7);
        });
        let x = l ? -p + 4 : p - 4;
        i.at(A * m, u + 11, x, 0, A === 1 ? 0.65 : ut - 0.65, 0, () => {
          i.scale(d ? 0.92 : 0.62, d ? 0.95 : 0.66, 0.95, () => i.panel(Te, Tm, 2, 4));
        });
      }
    }
    if (c) {
      for (let A of xe) i.at(A * 13, 62, 0, 0, 0, -A * 0.48, () => {
        i.box(e.jade ? wi : e.dune ? it : e.fjord ? Tr : a?.field ?? bt, 0, 1, 0, 30, 1.5, 29), i.box(o, 0, 2, 0, 26, 1, 25), i.at(0, 3, 0, -ut / 2, 0, 0, () => Et(i, e, 0.4, 10));
      });
      e.jade || e.fjord ? i.at(0, 70, 40, 0, -ut / 2, 0, () => l3(i, e)) : e.japan ? i.at(0, 68, 39, 0, 0, 0, () => {
        i.box(Ri, 0, 0, 0, 27, 22, 3), Et(i, e, 2, 9);
      }) : i.at(0, 69, 39, 0, 0, 0, () => i.panel(Te, e.dune ? m3 : a?.badge ?? p3, 2, 4));
    }
    if (f) {
      for (let A of xe) A > 0 && i.at(0, 74, 33, 0, 0, 0, () => {
        i.scale(1.1, 1.46, 1, () => {
          let m = e.jade ? w3 : e.dune ? ym : e.fjord ? S3 : a?.shield ?? pf;
          i.panel(s, m, 2, 2), i.scale(0.89, 0.92, 1, () => i.panel(r, m, 3)), Et(i, e, 3, 12);
        });
      }), i.box(e.jade ? wi : e.fjord ? oi : e.dune ? Te : tt, A * 20, 66, 33, 4, 88, 4);
      if (e.jade || e.dune) {
        i.shape(e.dune ? it : wi, 0, 139, 0, [[0, 51, 52], [3, 52, 53, Te], [9, 29, 30, e.dune ? it : er], [11, 26, 27, r]], 4);
        for (let A of xe) for (let m of xe) i.gem(Te, A * 36, 144, m * 36, 4, 8, 4);
      }
    }
  }
  var Cs = { base: 23, half: 32, lower: 24, upper: 44, travel: 43, raised: 82, basket: 77, weight: 38 };
  function NT(i, e, t) {
    let n = cn(e, "basket", 0, 0, -Cs.basket, "basket/" + t.trim, (s) => {
      s.shape(ft, 0, 0, 0, [[0, 8], [8, 16], [12, 16, 16, t.trim], [12, 13, 13, t.trim], [6, 8, 8, oi]]);
    });
    cn(n, "basketLoad", 0, 14, 0, "basketLoad", (s) => {
      s.shape(Ke, 0, 0, 0, [[-7, 7], [-2, 13], [6, 11, 10, 6318972, 1], [10, 6, 6, 8424342, 0, -1]], 7);
    }), cn(e, "counterweight", 0, 0, Cs.weight, "weight/" + t.banner, (s) => {
      s.box(t.team, 0, 0, 0, 23, 26, 22);
      for (let r of xe) s.box(t.trim, r * 8, 0, 0, 4, 28, 24), s.box(Ke, 0, r * 12, 0, 24, 3, 23), s.at(r * 11.5, 0, 0, 0, r * ut / 2, 0, () => s.gem(t.trim, 0, 0, 0, 5, 7, 2.5, 4));
      s.gem(t.trim, 0, 0, 11, 4, 6, 2, 4);
    });
    for (let s of xe) cn(i, s > 0 ? "rightBrace" : "leftBrace", s * 33, 15, 0, "wheelBrace", (o) => {
      for (let a of [-Cs.half, Cs.half]) {
        o.rod(Ke, [0, 0, a], [14, -11, a], 4, 6, 4), o.rod(Te, [3, 0, a], [14, -9, a], 2.8, 3.8, 4), o.box(Ke, 15, -11.5, a, 16, 5, 22), o.box(ki, 15, -8, a, 15, 4, 21);
        for (let f of xe) o.box(tt, 15, -12, a + f * 7, 16.5, 6, 3), o.box(Te, 15, -8.5, a + f * 7, 17, 5.5, 3.2);
      }
    }).rotation.set(0, s > 0 ? 0 : ut, 0, "YXZ");
  }
  function UT(i, e, t, n) {
    let { base: s, half: r, lower: o, upper: a, raised: f } = Cs, { trim: c, team: d } = t;
    e.mesh(i, "crown", 0, f);
    for (let u of xe) cn(i, u > 0 ? "frontPost" : "rearPost", 0, s, u * r, "post/" + n + "/" + c, (l) => {
      for (let h of xe) l.box(n, h * 16, o / 2, 0, 8, o, 8), l.box(Ke, h * 16, 5, 0, 9, 4, 9), l.rod(Ke, [h * 11, o, 0], [h * 21, o, 0], 6, 6, 8), l.rod(c, [h * 21, o, 0], [h * 23, o, 0], 4, 3, 8);
    }), cn(i, u > 0 ? "frontArch" : "rearArch", 0, f, 0, "arch/" + t.banner, (l) => {
      for (let h of xe) {
        l.box(n, h * 16, a / 2, 0, 8, a, 8), l.box(d, h * 20, a / 2, 0, 1.2, a - 3, 6);
        for (let p of [8, a - 9]) l.box(c, h * 16, p, 0, 10, 3, 9);
      }
    });
  }
  function zT(i, e, t, n) {
    let { team: s, trim: r } = t;
    i.at(0, 34, 29, -0.19, 0, 0, () => {
      let o = [[-32, -7], [-27, 9], [-14, 13], [0, 10], [14, 13], [27, 9], [32, -7], [18, -14], [-18, -14]];
      i.panel(r, o, 2, 6), i.scale(0.92, 0.79, 1, () => i.panel(s, o, 2.5));
      for (let a of xe) i.rod(bt, [a * 11, 7, 3], [a * 23, -7, 3], 1.6), i.gem(Ke, a * 25, 2, 3, 2);
      i.at(0, 0, 3, 0, 0, 0, () => Et(i, t, 0, 10));
    }), i.rod(Ke, [-33, 34, 0], [33, 34, 0], 5.5);
    for (let o of xe) {
      i.box(n, o * 19, 30, 2, 9, 19, 19), i.rod(n, [o * 21, 31, -18], [o * 23, 52, 16], 4, 5, 5), i.rod(s, [o * 22, 35, 22], [o * 23, 52, 16], 5.5), i.rod(r, [o * 23, 49, 16], [o * 23, 56, 16], 6, 5), i.rod(Ke, [o * 24, 34, 0], [o * 32, 34, 0], 11, 11, 10), i.rod(r, [o * 32, 34, 0], [o * 34, 34, 0], 8, 8, 10);
      for (let a = 0; a < 4; a++) {
        let f = o * (7 + a * 3);
        i.rod(a % 2 ? bt : it, [f, 34, 0], [f + o * 2.85, 34, 0], 7.5);
      }
      e.rod(n, [o * 3, 0, 4], [o * 12, 0, -26], 3.4, 4, 5), e.rod(r, [o * 8, 0, -18], [o * 10, 0, -21], 4.8);
    }
    e.shape(ft, 0, 0, -31, [[0, 12, 8], [7, 20, 13], [11, 20, 13, r], [12, 17, 11, s]]);
    for (let o of xe) e.gem(Ke, o * 8, 14, -31, 8, 8, 9, 7);
    e.gem(tt, 0, 18, -31, 9, 9, 9, 7);
  }
  function OT(i, e) {
    if(e.rank>=2&&vEl(e.kind))e={...e,trim:cvTrim(e)}
    let { kind: t, team: n, trim: s } = e, r = e.fjord ? 6896933 : e.dune ? 12749392 : e.jade ? 7615789 : T3[e.faction]?.dye ?? ui, o = e.fjord ? 7815715 : e.dune ? 14001249 : e.jade ? 10176048 : r, a = new vr(), f = new vr(), c = t === "trebuchet", d = c ? new vr() : a, u = c && e.variant === 2 ? new vr() : null, l = c ? Cs.half : t === "ram" || t === "siegeTower" ? 32 : t === "scorpion" ? 18 : 24;
    if(e.rank>=2&&vEl(e.kind))a.cvMetal=f.cvMetal=d.cvMetal=cvMetal[e.rank]
    for (let m of xe) {
      cn(i, m > 0 ? "front" : "back", 0, 15, m * l, "wheels/" + s, (x) => {
        a3(x, e, -1), x.splitAt = x.vertices.length / 3, a3(x, e, 1);
      }), a.box(Ke, 0, 15, m * l, 56, 6, 6), a.box(ft, m * 19, 17, 0, 9, 10, l * 2 + 27), a.box(n, m * 19, 22, 0, 8, 2, l * 2 + 27);
      for (let x of xe) a.box(s, m * 19, 18, x * (l + 8), 10, 11, 4);
    }
    for (let m = -l - 6; m <= l + 7; m += 10) a.box(o, 0, 20, m, 34, 5, 9.6);
    let h = 35;
    if (t === "siegeTower") h = 154, BT(a, f, e);
    else if (t === "ram") {
      h = 39;
      for (let m of xe) {
        for (let x of xe) a.rod(ui, [x * 20, 20, m * 26], [x * 11, 60, m * 26], 4), a.rod(Ke, [x * 10, 59, m * 26], [x * 7, 33, m * 26], 1.5);
        a.at(m * 13, 60, 0, 0, 0, -m * 0.48, () => {
          a.box(n, 0, 0, 0, 32, 5, 92);
          for (let x of xe) a.box(s, 0, 0, x * 42, 33, 6, 4);
          for (let x = -3; x <= 3; x++) a.box(e.shade, 0, 3, x * 11, 32, 1, 1.6);
        });
      }
      a.box(s, 0, 68, 0, 5, 5, 95), f.rod(ui, [0, 0, -45], [0, 0, 55], 10);
      for (let m of [-39, -10, 26, 46]) f.rod(Ke, [0, 0, m], [0, 0, m + 4], 11);
      f.rod(tt, [0, 0, 51], [0, 0, 66], 13, 8, 8);
      for (let m of xe) f.rod(s, [m * 8, 6, 57], [m * 17, 14, 51], 5, 0);
    } else if (t === "scorpion") {
      a.shape(n, 0, 0, 0, [[21, 16], [28, 16], [30, 16, 16, s]]), a.box(ft, 0, 31, 0, 9, 7, 68);
      for (let m of xe) a.rod(ui, [0, 34, 26], [m * 28, 34, 22], 4, 3.5), a.rod(s, [m * 28, 34, 22], [m * 36, 34, 31], 3.5, 2), a.rod(bt, [m * 32, 34, 26], [0, 34, -10], 0.85), a.box(n, m * 16, 27, -10, 5, 12, 22), a.box(s, m * 16, 33, -10, 6, 2, 23);
      f.rod(ki, [0, 2, -21], [0, 2, 37], 1.8), f.gem(hi, 0, 2, 38, 5, 5, 9);
    } else if (t === "ballista") {
      a.shape(n, 0, 0, 0, [[22, 18], [30, 16], [32, 16, 16, s]]), a.box(ui, 0, 32, 0, 12, 9, 82);
      for (let m of xe) a.rod(ki, [0, 35, 34], [m * 34, 35, 30], 5, 4), a.rod(Ke, [m * 34, 35, 30], [m * 53, 35, 12], 4, 2), a.rod(bt, [m * 53, 35, 12], [0, 37, -21], 1), f.box(n, m * 4, 5, -20, 3, 7, 15);
      f.rod(ki, [0, 5, -28], [0, 5, 40], 2), f.gem(hi, 0, 5, 44, 6, 6, 12);
    } else if (t === "organCart") {
      h = 38, a.box(ft, 0, 28, 0, 50, 9, 49);
      for (let m of xe) a.box(n, m * 23, 34, 0, 7, 16, 50), a.box(s, m * 23, 43, 0, 7, 2, 50), a.rod(s, [m * 16, 33, 0], [m * 29, 33, 0], 6);
      f.at(0, 0, 0, -0.17, 0, 0, () => {
        for (let m = -2; m <= 2; m++) {
          let x = 37 - Math.abs(m) * 3;
          f.rod(Ke, [m * 8, 0, -19], [m * 8, 0, x], 4), f.rod(xi, [m * 8, 0, x - 5], [m * 8, 0, x], 4.8), f.rod(Kn, [m * 8, 0, x], [m * 8, 0, x + 0.5], 3);
        }
        f.box(s, 0, 4, 17, 40, 3, 4), f.box(n, 0, 4, -11, 40, 4, 10);
      });
    } else if (t === "bombard") {
      h = 37;
      for (let m of xe) a.box(n, m * 17, 30, 0, 8, 20, 36), a.rod(s, [0, 36, 0], [m * 23, 36, 0], 6);
      f.at(0, 0, 0, -0.25, 0, 0, () => {
        f.rod(Ke, [0, 0, -28], [0, 0, 42], 16, 12, 10);
        for (let m of [-26, -9, 23, 36]) f.rod(s, [0, 0, m], [0, 0, m + 5], m < 0 ? 17 : 15, m < 0 ? 17 : 15, 10);
        f.rod(Kn, [0, 0, 42], [0, 0, 42.5], 9, 9, 10), f.gem(xi, 0, 0, -28, 12, 12, 10);
      });
    } else if (t === "mangonel") h = 34, zT(a, f, e, r);
    else {
      let m = t === "onager";
      h = c ? Cs.raised : m ? 53 : 41;
      let x = c ? 0 : h, b = c ? Cs.basket : m ? 60 : 48, w = c ? Cs.weight : 18;
      for (let y of xe) {
        if (!c) for (let g of xe) a.rod(r, [y * 19, 20, g * l], [y * 14, h, 0], 5, 4);
        d.box(n, y * 16, x - 8, 0, 9, 21, 13), d.rod(s, [0, x, 0], [y * 23, x, 0], 6), d.gem(s, y * 21, x - 10, 0, 4, 7, 5), m && (a.rod(ft, [y * 18, 22, 24], [y * 18, 65, 20], 4.5, 4.5, 4), a.rod(ui, [y * 18, 22, -20], [y * 18, 62, 19], 4.5), a.box(n, y * 18, 49, 20, 10, 13, 10));
      }
      if (m) {
        a.box(Ke, 0, 62, 20, 48, 10, 10);
        for (let y of xe) a.box(s, y * 15, 62, 20, 5, 11, 11);
      }
      if (f.box(e.dune ? it : e.jade ? wi : e.fjord ? Tr : ki, 0, 0, (w - b) / 2, 8, 8, b + w), e.variant === 3) {
        for (let y of [-b + 8, -b * 0.5, 0]) f.box(Ke, 0, 0, y, 11, 11, 11), f.box(s, 0, 0, y, 12, 12, 3);
        for (let y of xe) d.at(y * 17, x - 4, 0, 0, y * ut / 2, 0, () => {
          d.panel(s, Mr, 9, 4), d.scale(0.88, 0.88, 1, () => d.panel(n, Mr, 9.5)), Et(d, e, 10, 12);
        });
      }
      if (f.rod(Ke, [0, 0, -b - 4], [0, 0, -b + 4], 7), !c) if (f.shape(ft, 0, 0, -b, [[0, 8], [9, 16], [12, 16, 16, s]]), m) for (let y of [-1, 0, 1]) f.gem(Ke, y * 8, y ? 13 : 20, -b, 9, 10, 10);
      else f.gem(Ke, 0, 14, -b, 14, 13, 14, 8);
    }
    if (e.variant === 1) {
      for (let x of xe) a.box(ft, x * 24, 31, -l + 5, 17, 16, 17), a.box(ki, x * 24, 36, -l + 5, 18, 4, 18), a.box(Ke, x * 24, 33, -l + 5, 3, 17, 19);
      let m = c ? 30 : 43;
      a.rod(bt, [-27, m, -l], [27, m, -l], 6);
      for (let x of xe) a.box(ki, x * 19, 24, l + 10, 18, 20, 6), a.box(Ke, x * 19, 30, l + 13, 20, 4, 3), a.box(s, x * 19, 24, l + 14, 4, 19, 2), a.gem(xi, x * 19, 30, l + 16, 3);
      a.rod(ft, [-11, 15, l + 11], [11, 15, l + 11], 3.2);
    } else if (e.variant === 2) {
      let m = t === "siegeTower" ? 158 : c ? 104 : t === "ram" ? 88 : 74, x = u || a;
      x.at(c ? 0 : 24, m - (c ? 77 : 60), c ? 0 : -l, 0, t === "siegeTower" ? 1.16 : 0.45, -0.055, () => {
        x.rod(ui, [0, 77 - m, 0], [0, 66, 0], 2), x.box(n, 15, 49, 0, 31, 29, 2), x.box(s, 15, 36, 0, 31, 3, 2.2), x.gem(s, 0, 69, 0, 4, 8, 4), x.at(15, 50, 1.2, 0, 0, 0, () => Et(x, e, 1, 11));
      });
    } else if (e.variant === 3) for (let m of xe) a.at(m * 30, 31, 0, 0, m * ut / 2, 0, () => {
      a.rod(ft, [0, -12, -8], [0, 6, -1], 4), a.rod(s, [0, 0, -1], [0, 0, 2], 16, 16, 12), a.rod(n, [0, 0, 2], [0, 0, 3], 14, 14, 12), Et(a, e, 4, 10), a.gem(tt, 0, 0, 6, 5, 5, 3);
    });
    if (t === "ram" && e.variant === 3) for (let m of xe) a.at(m * 13, 63, 0, 0, 0, -m * 0.48, () => {
      for (let x of [-34, 34]) a.box(tt, 0, 0.8, x, 32, 4, 13);
    }), a.box(Ke, 0, 73, m * 34, 10, 12, 16), a.gem(s, 0, 80, m * 34, 7, 10, 7);
    if (t === "siegeTower" && e.variant === 2) for (let m of xe) a.box(n, m * 20, 89, 36, 13, 58, 2), a.box(s, m * 20, 61, 36, 14, 4, 3), a.gem(s, m * 20, 92, 38, 6, 11, 3, 4);
    FT(a, e, l);
    let p = a.mesh(i, "frame");
    c && UT(p, d, e, r), u && u.mesh(p, "standard", 24, 17, -l);
    let A = f.mesh(i, "engine", 0, h, 0);
    c && NT(i, A, e);
  }
  function c3(i, e, t) {
    if (e.elephant) i.shape(as, 0, 0, 0, [[22, 9, 10, as, t * 2], [33, 11, 12, as, t * 3], [56, 13, 14]]);
    else if (e.horse) {
      let n = gf(e);
      i.shape(n, 0, 0, 0, [[18, 4.5, 5, n, t > 0 ? 3 : -5], [30, 6.5, 7.5], [44, 8, 9, n, t > 0 ? -2 : 3]], 6);
    } else i.shape(e.shade, 0, 0, 0, [[17, 5.3, 6, e.shade, 1], [25, 6, 7], [41, 7, 7]], 6);
  }
  function workerFemale(seed,id){
 let x=(seed|0)^Math.imul(id,0x9e3779b1)
 x=Math.imul(x^(x>>>16),0x7feb352d)
 x=Math.imul(x^(x>>>15),0x846ca68b)
 return ((x^(x>>>16))&1)===1
}
// A dedicated worker silhouette. The base rig, grip pivot, work cycle and
// carried-load signal match the existing animation controller.
function workerClothes(c){
 const v=c.variant,skin=c.dune?[0xb77649,0xc58458,0xa76b42,0xcd9362][v]:
  c.japan||c.jade?[0xd69966,0xe6b383,0xc78f61,0xe3aa76][v]:
  c.rome||c.spain?[0xca865a,0xe6a36d,0xd99764,0xe8b27c][v]:
  [0xeab07a,0xf2bd89,0xd69263,0xe7a16d][v]
 const hair=c.japan||c.jade||c.dune?[0x2e211b,0x221b1a,0x38251e,0x19181b][v]:
 c.fjord?[0xaa572c,0xe0af62,0x85452a,0xc38346][v]:
 c.spain||c.rome?[0x422a21,0x332620,0x573529,0x261d1c][v]:
 [0x613721,0x9d6134,0x4c3024,0x643925][v]
 const linen=[0xf1e0b7,0xffebc6,0xe1c799,0xeed7ad][v]
 const cloth=c.fjord?[0x985637,0x846344,0x8c4936,0x936335][v]:
 c.spain?0xaf5436:c.jade?0x73929b:c.rome?0xffefd0:c.japan?0xe2d3af:linen
 const pants=c.dune?linen:c.rome?skin:c.japan||c.jade?0x3e5262:c.fjord?0x543d34:0x6d5038
 return {...c,skin,hair,linen,cloth,pants}
}
function workerHead(g,c){
 const {skin,hair,female,team,variant:v}=c
 g.shape(skin,0,0,1,[[-2,5.5,6],[2,9,9],[10,10.8,10],[16,9,9]],8)
 for(const k of xe){
  g.box(0x30241d,k*4.1,7.6,10.1,2.6,1.7,1.6)
  g.gem(skin,10*k,6,0,2,3,1.8,4)
 }
 g.gem(skin,0,5.3,10,1.9,2.6,2.4,4)
 g.box(0x904f3c,0,2.4,9.4,3.3,1,1)
 // Loose hairline on the forehead, swept back at the nape.
 g.shape(hair,0,0,-1,[[10,11.2,11],[14,12,12],[19,9.8,10,hair,-1],[21,5,6,hair,-1]],8)
 g.shape(hair,0,0,-6,[[female?0:3,8,5],[10,12,7],[16,10,6]],7)
 if(female){
  g.gem(hair,0,c.jade?9:20,-11,8,8,7.8,7)
  if(!c.japan){
   g.rod(hair,[0,12,-11],[10,4,-10],4.9,4,6)
   g.rod(hair,[10,4,-10],[12,-8,3],4.2,3,6)
  }
 }else{
  if(!c.japan&&!c.jade&&v!==2)g.shape(hair,0,0,5,[[-5,3,4,hair,2],[-1,8,6],[2,9,6]],7)
  if(c.japan)g.gem(hair,0,19,-9,4,6,4,6)
 }
 if(c.japan){
  g.shape(team,0,0,0,[[9.5,12.8,12.6],[14.5,13,13],[15.8,12,12,cvIvory]],10)
  for(const k of xe)g.rod(team,[5,12,-11],[9+k*6,5+k*4,-22],2.8,1.5,4)
 }else if(c.jade){
  const r=female?18:22
  g.shape(0xc39350,0,0,0,[[10,r-1],[12,r,r,0x916132],[22,9,9,female?0xf3cc85:0xe5bb72],[female?29:25,3,3]],10)
 }else if(c.france&&female){
  g.shape(c.linen,0,0,-4,[[7,12,10],[15,13,14],[21,10,10],[23,5,6]],8)
 }else if(c.spain){
  g.shape(0x8d3929,0,0,-1,[[11,12,12],[15,13,13],[19,10,10],[22,6,6]],8)
 }
}
function workerBody(g,c){
 const {skin,team,female,linen,cloth}=c
 const w=female?11.5:13.3
 const shirt=c.dune&&!female?skin:cloth
 g.shape(shirt,0,0,0,[[-2,11,8.7],[6,10,8.3],[16,w,9.7],[21,w,9],[24,7,7]],8)
 g.shape(skin,0,0,0,[[22,5,5],[28,5,5]],7)
 if(c.dune){
  // Bare arms and loose linen trousers. No armour, jewellery or headdress.
  g.shape(team,0,0,0,[[-3,13,10],[3,12,10],[5,11,9,c.shade]],8)
  g.rod(team,[10,2,4],[13,-10,4],2.6,1.8,5)
  return
 }
 if(c.rome){
  g.shape(cloth,0,0,0,[[female?-21:-15,16,13],[-10,15,12],[2,12,10],[10,12,10]],9)
  g.shape(team,0,0,0,[[-2,13,11],[3,13,11]],8)
  for(const d of xe){
   g.rod(0xddc9a4,[-12,21,5*d],[11,1,10*d],6,5,6)
   g.rod(0xfff4d9,[-12,23,6*d],[12,4,11*d],5.1,4.3,6)
   g.rod(team,[-12,23,10*d],[-3,15,13*d],1.7,1.6,4)
  }
  g.gem(cloth,-12,21,0,7,6,11,7)
  return
 }
 const end=c.japan?-9:c.fjord?-14:c.jade?-12:c.france&&female?-18:-10
 g.shape(cloth,0,0,0,[[end,15,12],[end+2,15,12,team],[1,12,10],[4,11,9]],8)
 g.shape(team,0,0,0,[[0,12.7,10.5],[4.8,12.6,10.5]],8)
 if(c.japan||c.jade){
  g.rod(c.shade,[9,22,6],[-6,7,10],1.9,1.6,4)
  g.rod(team,[-9,22,6],[7,5,10],2.4,2,4)
 }else{
  for(const k of xe)g.rod(team,[k*7,23,6],[0,16,10],2,1.5,4)
  if(c.france||c.spain)g.panel(linen,[[-8,1],[8,1],[10,end+1],[-10,end+1]],12.2,1)
 }
}
function workerArm(g,c,side){
 const bare=c.dune||c.rome, elbow=[side*2,-12.5,2],hand=[side*4,-12,12]
 g.rod(bare?c.skin:c.cloth,[0,0,0],elbow,bare?4.6:5.5,3.6,6)
 if(!bare)g.rod(c.team,[side*1.1,-6,1],[side*1.5,-9,1.4],5.2,4.9,6)
 g.rod(c.skin,elbow,hand,3.5,2.6,6)
 g.at(...hand,0,0,0,()=>{
  g.gem(c.skin,0,0,0,3.8,4,4,6)
  if(side>0)return
  g.splitAt=g.vertices.length/3
  g.at(0,0,0,.39,.12,.21,()=>{
   const wood=0x906037,iron=0x666c70
   g.rod(wood,[0,-11,0],[0,23,0],1.8,1.7,6)
   if(c.variant===0){
    g.rod(iron,[0,19,0],[0,24,0],2.3,2.4,5)
    g.at(0,0,0,0,ut/2,0,()=>g.panel(cvSteel,[[-6,23],[6,23],[5.4,30],[0,34],[-5.4,30]],1.3,2.6))
   }else if(c.variant===1){
    g.box(0x744328,0,22,0,7,8,15);g.box(0xb1814e,0,22,7,7,8,2)
   }else if(c.variant===2){
    g.box(wood,0,23,0,4,4,22)
    for(const k of [-1,0,1])g.rod(iron,[0,23,9*k],[0,30,9*k],1.5,1.2,4)
   }else{
    g.box(iron,0,23,4,8,3,12);g.box(cvSteel,0,19,9,9,8,2)
   }
  })
 })
}
function workerModel(data){
 const c=workerClothes(data),root=new zn(),key=['worker',c.banner,c.variant].join('/'),profile=key+'/'+(c.female?'f':'m')
 root.scale.setScalar(.0112)
 for(const side of xe){
  cn(root,'leg'+side,side*5.8,0,side*2,key+'/leg',g=>{
   const sandal=c.dune||c.rome||c.japan
   g.shape(c.pants,0,0,0,[[5,3.4,4],[11,4,4.5],[15,c.dune?6.5:4.5,c.dune?7:5],[23,4.7,5.4]],7)
   g.shape(sandal?c.skin:0x68402c,0,0,0,[[0,4.7,7.4,oi,2],[1.8,4.7,7.4,oi,2],[4,4.4,6.5,sandal?c.skin:ft,1.6],[sandal?6:10,3.8,4.3]],6)
   if(sandal)g.box(ft,0,3.9,5,8.4,1.6,2.7)
  })
  cn(root,'upperleg'+side,0,0,0,key+'/thigh',g=>g.shape(c.pants,0,0,0,[[17,4.5,5,c.pants,1],[25,c.dune?6.3:5.1,6],[41,5.7,6.5]],7))
 }
 const body=cn(root,'body',0,0,0,profile+'/body',g=>workerBody(g,c))
 body.scale.set(.88,.94,.92)
 cn(body,'head',0,26,0,profile+'/head',g=>workerHead(g,c))
 for(const side of xe)cn(body,side>0?'left':'right',side*14,20,0,key+'/arm/'+side,g=>workerArm(g,c,side))
 cn(body,'pack',0,10,-12,'worker/bundle',g=>{
  g.shape(0xb08b55,0,0,0,[[-11,7,5],[-7,11,7],[4,10,6],[10,4,4],[12,3,3,ft],[15,5,4]],8)
 })
 return root
}

  function GT(i) {
    if(i.kind==="villager")return workerModel(i)
    let e = new zn();
    if (e.scale.setScalar(i.horse ? 0.0106 : 0.0112), J4.has(i.kind)) return e.scale.setScalar(0.01 * u3[i.kind] * (i.kind==="ram"||i.kind==="siegeTower"?1.12:1)), OT(e, i), e;
    let t = e;
    if (i.horse) {
      let r = [i.banner, i.kind, i.variant].join("/");
      t = i.elephant ? cn(e, "mount", 0, 55, 0, "elephant/" + i.banner + i.kind + i.variant, (o) => RT(o, i)) : cn(e, "mount", 0, 42, 0, "pony/" + r + "/" + i.tier + "/" + i.rank, (o) => ET(o, i)), i.elephant && IT(t);
      for (let o of xe) for (let a of xe) {
        let f = "hoof" + o + "_" + a;
        i.elephant ? cn(e, f, o * 20, 0, a * 30, "pillar/" + a, (d) => PT(d, a)) : cn(e, f, o * 12, 0, a * 23, "hoof/" + gf(i) + "/" + a + "/" + (fieldKit(i)||regalia(i)), (d) => kT(d, a > 0, i));
        let c = i.elephant ? "elephant" : gf(i);
        cn(e, "upper" + f, 0, 0, 0, "haunch/" + c + "/" + a, (d) => c3(d, i, a));
      }
    } else for (let r of xe) cn(e, "leg" + r, r * 6.5, 0, r * 2, "leg/" + i.team + "/" + (i.tier >= 2) + "/" + (fieldKit(i)||lacquered(i)?i.kind:""), (o) => o3(o, i, r)), cn(e, "upperleg" + r, 0, 0, 0, "thigh/" + i.shade, (o) => c3(o, i, 0));
    let n = ["torso", i.banner, i.age, i.variant, i.kind, i.rank].join("/"), s = cn(t, "body", 0, 0, i.horse ? -5 : 0, n, (r) => {
      if (bT(r, i), i.rank && !lacquered(i) && !fitted(i) && vG(r, i), usesCarry(i)&&carryShoulders(r,i), i.horse) {
        r.at(0,26,0,0,i.bow&&i.elephant?-.48:0,0,()=>s3(r,i));
        for (let o of xe) {
          let a = i.elephant ? 28 : regalia(i)?i.rome?31.5:30:22;
          r.at(0,0,0,0,i.bow&&i.elephant?-.84:0,0,()=>r.at(o*a,-27,4,-.14,0,o*(regalia(i)?.345:.21),()=>r.scale(1,.8,1,()=>o3(r,i,o))));
        }
      }
    });
    if (i.horse) s.scale.set(.87,.93,.89);
    else {
      let r = iT.has(i.kind);
      s.scale.set((r ? 1.02 : i.light ? 0.82 : 0.89) * (i.fjord ? 1.05 : 1), r ? 1.08 : i.kind === "villager" ? 0.93 : 1, r ? 1.05 : 0.96);
      let o = ["head", i.banner, i.kind, i.age, i.variant, i.rank].join("/");
      cn(s, "head", 0, 26, 0, o, (a) => s3(a, i));
    }
    for (let r of xe) {
      let o = r < 0 || i.bow || i.gun || i.prop === "falcon" || i.prop === "odachi" ? i.prop : i.shield, a = r < 0 && i.prop === "tool" ? i.variant : i.variant === 2, f = ["arm", r, i.banner, i.horse, i.elephant, o, i.tier, a, i.shock, i.light, ...(cvOriginal(i)?[i.priest || i.kind === "villager"]:[i.priest,i.kind==="villager"]), i.kind === "ironmonk", i.shield === "round" && i.kind === "huscarl",cvHand(i,r),plainBack(i)&&wm.has(i.prop),fieldKit(i)||usesCarry(i)||isThrower(i)||wearsOsode(i)||fitted(i)||regalia(i)?i.kind:""].join("/"), c = cn(s, r > 0 ? "left" : "right", r * (lacquered(i)?16.7:fieldKit(i)&&!i.bow?16:14), 20, 0, f, (d) => B3(d, i, r));
      i.kind === "falconer" && r > 0 && yT(c);
    }
    return i.kind === "villager" && cn(s, "pack", 0, 21, -20, "pack", (r) => {
      for (let [o, a] of [[0, 0], [0, -9], [8, -5]]) {
        r.rod(ui, [-17, o, a], [17, o, a], 5);
        for (let f of xe) r.rod(ki, [f * 17, o, a], [f * 18, o, a], 4);
      }
      for (let o of xe) r.box(ft, o * 9, 3, -4, 3, 19, 17);
    }), e;
  }
  function ya(i, e, t, n = 1, s = 0, vk = 0, female = (s&1)===1, seed = (s & 3) * 2 + 1) {
    i !== "villager" && (n = 1), s &= 3;
    if (!J4.has(i)) {
      const key = [i, e, n, s, vk, +female].join("/"), actor = new zn();
      let c = knCostumes.get(key);
      c || (c = sT(i, e, t, n, s, vk % 10), c.elite = vk >= 10 ? 1 : 0, i === "villager" && (c.female = female), knCostumes.set(key, c)), actor.name = i, knRig(actor, c, seed);
      return to(actor, "idle", 0, 0, 0), actor;
    }
    let r = i==="villager"?["workers",e,t,s,+female].join("/"):[i,e,t,n,s,vk].join("/"), o = t3.get(r);
    if (!o) {
      let h = sT(i, e, t, n, s, vk); if(i==="villager")h.female=female;
      o = { c: h, model: GT(h) }, t3.set(r, o);
    }
    let a = new zn();
    a.name = i, a.add(o.model.clone());
    let f = o.c, d = (f.elephant ? 1.01 : f.horse ? f.kind === "camel" ? 1.31 : 1.42 : f.light ? 0.86 : 0.8) * (1 + (f.variant - 1.5) * 0.018), u = { c: f, stride: d, steps: [], model: a.children[0] };
    a.traverse((h) => {
      if (h.isMesh && (u[h.name] = h, /^(hoof|leg)/.test(h.name))) {
        let { x: p, z: A } = h.position;
        h.matrixAutoUpdate = false;
        let m = a.getObjectByName("upper" + h.name);
        m.matrixAutoUpdate = false, u.steps.push({ o: h, upper: m, x: p, z: A, offset: (p < 0 ? 0.5 : 0) + (f.horse && A < 0 ? f.elephant ? 0.26 : f.kind === "camel" ? 0.12 : 0.54 : 0) });
      }
    }), l0.set(a, u);
    let l = f.bow ? u.left : u.right;
    if (l?.geometry.userData.missileAt) {
      let [h, p] = a0(l.geometry);
      l.geometry = h, u.missile = Hl(l, "missile", p, 0, 0, 0);
    }
    if(usesCarry(f))equipCarry(u,f)
    if(isThrower(f))equipThrow(u,f)
    if (u.right?.geometry.userData.splitAt && !f.gun && !f.priest && f.prop !== "banner") {
      let [h, p] = a0(u.right.geometry);
      u.right.geometry = h, u.grip = Hl(u.right, "grip", p, 0, 0, 0);
    }
    return to(a, "idle", 0, 0, 0), a;
  }
  function VT(i) {
    i.shape(6841193, 0, 0, 0, [[-12, 9, 7, 5459796, -2, 1], [-6, 15, 13, 6578020, 0, 1], [3, 16, 14, 9012359, 1, -0.5], [10, 11, 9, 11315105, 1, -2], [13, 6, 5, 13748408, 2, -1]], 7), i.at(3, 4, 12.3, -0.43, -0.12, 0.36, () => {
      i.panel(5985878, [[-6, 5], [0, 2], [-2, 0], [4, -5], [1, 0], [3, 2]], 0.2);
    });
  }
  function bf(i, e) {
    let t = l0.get(i);
    if (t?.kn) return !t.fall && !!t.guard != !!e ? knGuard(t, !!e) : void 0;
    if (!t || t.fall || !!t.guard == !!e) return;
    let { c: n, body: s, right: r, left: o } = t;
    if (e) {
      let a = te[n.kind]?.role;
      if (a !== "Infantry" && a !== "Shock") return;
      let f = cn(s, "stone", 0, 0, 0, "towerStone", VT);
      f.castShadow = s.castShadow, f.receiveShadow = s.receiveShadow, t.guard = { stone: f, right: r.geometry, left: o.geometry }, t.grip?.removeFromParent();
      for (let c of xe) {
        let d = ["porter", c, n.banner, n.tier, n.shock, n.light, n.variant === 2, n.kind === "ironmonk",fieldKit(n)||wearsOsode(n)?n.kind:""].join("/"), u = c > 0 ? o : r;
        u.geometry = d3(d, (l) => B3(l, n, c, true));
      }
    } else t.guard.stone.removeFromParent(), r.geometry = t.guard.right, o.geometry = t.guard.left, delete t.guard, t.grip && r.add(t.grip);
    to(i, "idle", 0);
  }
  function HT(i, e, t, n, s) {
    let { body: r, left: o, right: a, head: f, guard: c } = i, d = e ? t : 0.54, u = 1 - fi(0.04, 0.33, d), l = fi(0, 0.26, d) - fi(0.29, 0.54, d), h = fi(0.58, 0.84, d), p = fi(0.84, 1, d), A = h - p, m = u + p, x = l * (i.c.kind === "ironmonk" ? 3 : 7) + m * 2;
    r.position.set(0, 39 - x + n * 0.4, 0), L3(i, 0, 0), r.rotation.set(0.04 + 0.33 * l - 0.18 * A + 0.12 * m - s * 0.32, 0.13 * A - 0.06 * m, 0), f.rotation.set(0.13 * A - 0.12 * l + 0.07, -r.rotation.y, 0);
    let b = 0.06 + 0.96 * A + 0.59 * m - 0.76 * l + n * 0.018, w = 19 + 5 * A + 2 * m, y = 2 + 6 * A + 5 * m;
    o.position.set(14, w, y), a.position.set(-14, w, y), o.rotation.set(-b - Math.atan2(5, 29), 0, 0), a.rotation.copy(o.rotation);
    let { stone: g } = c;
    g.visible = d >= 0.27, g.scale.setScalar(0.85 + 0.15 * fi(0.27, 0.34, d));
    let T = Math.hypot(5, 29);
    g.position.set(0, w + T * Math.sin(b) + 3, y + T * Math.cos(b)), g.rotation.set(-b * 0.65, 0.24, 0.07);
  }
  function L3(i, e, t) {
    let { c: n, stride: s, mount: r, body: o } = i, a = !!r, f = n.elephant, c = a ? r : o, d = Math.max(0, t) / s, u = f ? 0.63 : a ? 0.47 : 0.52, l = f ? 26 : a ? 21 : 20, h = f ? 55 : a ? 42 : 39;
    for (let { o: p, upper: A, x: m, z: x, offset: b } of i.steps) {
      let w = (d + b) % 1, y = w > u ? (w - u) / (1 - u) : 0, g = y * y * y * (10 + y * (6 * y - 15)), T = 16 * y * y * (1 - y) * (1 - y), v = (u * 0.5 - w + g) * s * 100 * e, S = (f ? 6 : a ? 11 : 7.5) * T * e, I = (a ? x : x * (2.35 - 2.35 * e)) + v, P = c.position.z + (a ? x : 0), k = c.position.y + (a ? m * c.rotation.z - x * c.rotation.x : 0), L = k - S, F = P - I, D = h * h - L * L - F * F, U = Math.sqrt(5 + (D + Math.sqrt(D * D + 1e3)) * 0.125) * (a ? x > 0 ? 0.61 : -0.57 : 0.96), H = S + L * 0.5 - F * U / h, q = I + F * 0.5 + L * U / h, Y = m + c.position.x * 0.43, X = (f ? 0.1 : a ? 0.22 : 0.28) * T * (1 - 2 * y) * e;
      p.matrix.set(1, (Y - m) / l, 0, m, 0, (H - S) / l, -X, S, 0, (q - I) / l, 1, I, 0, 0, 0, 1);
      let le = (c.position.x + m - Y) / (h - l), ye = (k - H) / (h - l), Pe = (P - q) / (h - l), _ = 1 / Math.sqrt(ye * ye + Pe * Pe);
      A.matrix.set(1, le, 0, Y - le * l, 0, ye, -Pe * _, H - ye * l, 0, Pe, ye * _, q - Pe * l, 0, 0, 0, 1), p.matrixWorldNeedsUpdate = A.matrixWorldNeedsUpdate = true;
    }
  }
  function os(i, e, t, n) {
    return i < t ? fi(e, t, i) : 1 - fi(t, n, i);
  }
  var D3 = new ie(-4, -12, 12);
  function Mm(i, e, t, n, s = D3) {
    i.rotation.set(e, t, n, "YXZ"), i.position.copy(s).negate().applyQuaternion(i.quaternion).add(s);
  }
  function WT(i, e, t, n, s, r, o) {
    let { left: a, right: f, grip: c } = i;
    f.position.set(-14, 20 + 2 * t + n, 3.5 * t + 4 * n + 3 * s), f.rotation.set(e - 0.56 * t - 0.31 * n + 0.09 * s + 0.13 * r - 0.19 * o, -0.07 * t + 0.1 * n + 0.17 * s, 0.02 * t - 0.03 * n), Mm(c, 0.56 * t + 1.29 * n + 0.49 * s, 0.16 * n, 0.79 * t - 0.56 * n - 0.16 * s, d0), $s.copy(ST).applyQuaternion(c.quaternion).add(c.position).applyQuaternion(f.quaternion).add(f.position), a.position.set(14, 20, 0), a.quaternion.setFromUnitVectors(wT, r0.subVectors($s, a.position).normalize()), a.position.copy($s).sub(r0.copy(km).applyQuaternion(a.quaternion));
  }
  function F3(i, e) {
    let { base: t, half: n, lower: s, upper: r } = Cs, o = e - t, a = Math.hypot(o, n), c = Math.acos((a * a + s * s - r * r) / (2 * a * s)) - Math.atan2(n, o), d = Math.atan2(n + s * Math.sin(c), s * Math.cos(c) - o);
    i.crown.position.y = i.frontArch.position.y = i.rearArch.position.y = e, i.frontPost.rotation.x = c, i.rearPost.rotation.x = -c, i.frontArch.rotation.x = d, i.rearArch.rotation.x = -d;
  }
  function qT(i, e, t, n, s, r, o) {
    let { c: a, frame: f, engine: c, front: d, back: u } = i, l = a.kind, h = e / (0.15 * u3[l]);
    d.rotation.x = u.rotation.x = h;
    let p = os(n, 0, 0.26, zi), A = os(n, 0.2, zi, 0.84), m = os(n, 0.51, 0.69, 1), x = os(n, zi, 0.51, 0.83);
    if (f.rotation.z = s * 9e-3 * Math.sin(h * 2.5) + r * 0.021, f.position.y = s * 0.22 * (1 - Math.cos(h * 5)), c.position.z = 0, l === "ram") c.position.z = -11 * p + 18 * A - 3 * m, c.rotation.x = -0.025 * p + 0.028 * A;
    else if (l === "scorpion" || l === "ballista") c.visible = n < zi || n > 0.73, c.position.z = -3 * p + 12 * A - 12 * os(n, 0.57, 0.73, 1);
    else if (l === "bombard" || l === "organCart") c.position.z = -9 * x + 1.15 * m, c.rotation.x = -0.052 * x + 0.012 * m;
    else if (l === "siegeTower") c.rotation.y = 0.68 + 0.18 * Math.sin(t * 2.5) + 0.037 * Math.sin(t * 4.3);
    else {
      let b = os(n, 0.25, 0.48, 0.94), w = -0.12 * p + 1.12 * b - 0.09 * m;
      if (i.crown) {
        let y = Ut(Cs.travel, Cs.raised, fi(0, 0.8, o));
        F3(i, y), i.standard && (i.standard.rotation.x = 1.09 * (1 - fi(0.06, 0.72, o))), c.position.x = -y * Math.sin(f.rotation.z), c.position.y = y * Math.cos(f.rotation.z) + f.position.y;
        let g = 2.28 * (1 - fi(0, 0.24, o));
        i.leftBrace.rotation.z = i.rightBrace.rotation.z = g;
        let T = fi(0.94, 1, o) * b;
        c.rotation.x = Ut(-0.065, -0.83, fi(0.24, 1, o)) + 2.44 * T, i.basket.rotation.x = -c.rotation.x * (1 - T), i.basketLoad.visible = o < 0.94 || n < zi - 1e-8 || n > 0.91;
      } else l === "mangonel" ? c.rotation.x = 0.085 - 0.16 * p + 1.57 * b - 0.085 * m : c.rotation.x = 0.4 + w;
    }
  }
  function to(i, e, t, n = 0, s = 0, r = false, o = false, a = 0, f = null, c = e === "walk" ? 0 : 1) {
    let d = l0.get(i);
    if (d?.kn) {
      // A walker who gets no new pose in this picture stays where the last one was drawn: his planted foot must not go with him
      const p = i.position, q = i.rotation; d.owed && (q.y += d.owed, d.owed = 0), d.slip && !d.spec && knShove(d, i);
      knMove(d, e, t, n, s, r, o, a, f) === 1 && Math.abs(p.x - d.drawnX) + Math.abs(p.z - d.drawnZ) < 0.15 ? (d.owed = q.y - d.drawnA, p.x = d.drawnX, p.z = d.drawnZ, q.y = d.drawnA) : (d.drawnX = p.x, d.drawnZ = p.z, d.drawnA = q.y); return;
    }
    if (!d || d.fall) return;
    let { c: u, body: l, left: h, right: p, head: A, mount: m, grip: x } = d, b = f ? f.attack ?? -1 : e === "attack" ? (s + zi) % 1 : -1, w = f?.locomotion ?? (e === "walk" || e === "carry" ? 1 : 0), y = f?.hit ?? a, g = f?.guard ?? 0;
    if (d.engine) return qT(d, n, t, b, w, y, c);
    let T = Math.sin(t * 2.42);
    if (d.guard) {
      let Q = f ? b < zi ? b + 1 - zi : b - zi : s;
      return HT(d, b >= 0, Q, T, y);
    }
    let v = e === "build" || e === "gather", S = e === "heal", I = t - (d.lastTime ?? t), P = f && d.lastTime != null && I >= 0 && I < 0.4 ? 1 - Math.exp(-I * 15) : 1;
    d.lastTime = t;
    let k = d.stance = Ut(d.stance ?? 0, r ? 1 : o ? 0.72 : 0, P), L = d.labor = Ut(d.labor ?? 0, v ? 1 : 0, P), F = d.casting = Ut(d.casting ?? 0, S ? 1 : 0, P);
    if (f) {
      let Q = n - d.distance;
      d.distance = n, d.stepPhase = Q >= 0 && Q < 1 ? d.stepPhase + Q / Math.max(0.42, (w + d.paceAmount) * 0.5) : n, d.paceAmount = w, n = d.stepPhase;
      let zt = Math.floor(n * 2 / d.stride);
      f.landed = zt > f.lastFoot && w > 0.34 && Q > 0 && Q < 1, f.lastFoot = zt;
    }
    let D = Math.max(0, n) / d.stride % 1 * eo, U = Math.cos(D) * w, H = Math.sin(D) * w, q = Math.cos(D * 2) * w, Y = Math.sin(D * 2) * w, X = u.prop === "maul" || u.prop === "greataxe" || u.prop === "zweihander" || u.prop === "greatsword" || u.prop === "odachi", se = wm.has(u.prop), le = u.gun || u.bow, ye = u.prop === "javelin" || u.prop === "dart" || u.prop === "sling" || u.prop === "falcon", Pe = se && !ye, _ = os(b, 0, X ? 0.26 : 0.22, zi), re = os(b, X ? 0.235 : 0.195, zi, 0.76), Ce = os(b, 0.422, 0.567, 1), me = re + 0.37 * Ce, Ae = _ * 0.64 + os(b, 0.245, 0.475, 0.91), ne = fi(0.01, 0.34, b) - fi(0.52, 0.96, b), Oe = os(b, zi, 0.51, 0.76), pe = (t * 1.04 % 1 + 1) % 1, pt = L * os(pe, 0, 0.29, 0.53), nt = L * os(pe, 0.28, 0.575, 0.99), B = F * (0.78 + 0.22 * Math.sin(t * 4.35)), de = g * 0.16 + y * 0.105, oe = le ? 0.17 : m ? 0.53 : 1, st = oe * (me * (Pe ? 6.2 : 4.6) - 2.1 * _), gt = oe * (Ae * (X ? 3.25 : 1.88) + g * 1.74 + y * 1.22 + k * 1.35), Qt = 0.015 * H + 0.013 * T + 0.036 * y, Ft = m && le ? (f?.aimYaw || 0) * ne : 0, pi = le ? Ft - 0.13 * ne : (Pe ? -0.15 : -0.27) * _ + (Pe ? 0.17 : 0.27) * re + 0.2 * Ce;
    if (m) {
      let Q = u.elephant, zt = Q ? -0.68 * q + 0.25 * Y : -1.38 * q + 0.57 * Y;
      m.position.set((Q ? 1.27 : 0.57) * H, (Q ? 55 : 42) + zt + 0.32 * T - y * 1.3, 0), m.rotation.set((Q ? 0.014 : 0.026) * Y + 6e-3 * T - 0.045 * y + 0.034 * me, 0.012 * H, 0.019 * H);
      let Ot = Q ? u.kind === "towerElephant" ? 61 : 45 : 26;
      l.position.set(0.32 * H - 2.3 * me, Ot - zt * 0.51 + 0.25 * T - gt, -5 + st), d.trunk && d.trunk.rotation.set(-0.09 + 0.09 * Math.sin(t * 1.7) + 0.12 * U + 0.18 * _ - 0.53 * re - 0.14 * Ce, 0, 0.09 * Math.cos(t * 1.65) + 0.14 * H);
    } else {
      let Q = -1.65 * w - 1.35 * q - 0.27 * Y;
      l.position.set(1.16 * H + 0.24 * T + 1.22 * g - y, 39 + Q + 0.24 * T - gt - 10.5 * nt, st + k * 2.3 + 2.3 * nt - 1.2 * y);
    }
    if (l.rotation.set(0.018 + 0.058 * w + 0.093 * k + oe * (-0.077 * _ + 0.135 * re + 0.098 * Ce) + nt * 0.31 - 0.04 * pt - 0.042 * B - 0.156 * y + 0.071 * g - (le ? 0.048 * Oe : 0), (u.bow ? -0.2 : 0) + (m ? 0.027 : 0.092) * U + pi + de - 0.097 * pt + 0.092 * nt, Qt + (m ? 0.01 : 0.021) * H - 0.045 * _ + 0.031 * re), A) {
      let Q = 0.079 * Math.sin(t * 1.21) * (1 - w) * (1 - ne);
      A.rotation.set(-0.075 + 0.012 * T - 0.48 * l.rotation.x - 0.052 * y + 0.13 * nt - 0.11 * B, -0.72 * l.rotation.y + Q, -0.62 * l.rotation.z);
    }
    L3(d, w, n), d.pack && (d.pack.visible = e === "carry");
    let xt = (m ? 0.055 : le ? 0.052 : Pe ? 0.105 : 0.19) * U, si = T * 0.013;
    const shoulder=lacquered(u)?16.7:fieldKit(u)&&!u.bow?16:14
    if (p.position.set(-shoulder, 20, 0), h.position.set(shoulder, 20, 0), p.rotation.set(-xt + si, 0, 0), h.rotation.set(xt + si, 0, 0), le) {
      d.missile && (d.missile.visible = b < zi || b >= 0.86);
      if(!d.carried){
        let zt = u.prop === "handgun" || u.prop === "dragoon", Ot = (zt ? 4.4 : 2.2) * Oe;
        p.position.z = h.position.z = 1.4 * ne - Ot, p.position.y = h.position.y = 20 + 3.3 * ne, p.rotation.x = h.rotation.x = si + 0.091 * (1 - ne) - 0.075 * ne - (zt ? 0.113 : 0.051) * Oe + 0.079 * Ce;
      }
    } else if (u.priest || u.prop === "banner") p.rotation.x += -0.27 * B - 0.17 * _ + 0.19 * re, h.rotation.x += -0.91 * B - 0.19 * ne, h.rotation.z = 0.23 * B;
    else {
      if (u.prop === "odachi" && !f?.climbing) return WT(d, si - 0.33 * xt, _, re, Ce, y, g);
      {
        let zt = Pe ? 0.14 : ye ? 0.73 : X ? 0.54 : 0.38;
        if (p.position.y += 2.25 * _ + 1.65 * re - 0.84 * Ce, p.position.z += Pe ? (m ? -3.5 * _ + 8 * re + 0.8 * Ce : -5.5 * _ + 12 * re + Ce) + 2.21 * k : -2.7 * _ + 4.35 * re + 1.69 * Ce + 2.21 * k, p.rotation.x += Pe ? -0.24 * _ - 0.26 * re - 0.12 * Ce - 0.22 * k : -zt * _ - 0.39 * re - 0.04 * Ce - 0.22 * k, p.rotation.y += -0.14 * _ + 0.23 * re + 0.16 * Ce, p.rotation.z += -0.18 * _ + 0.037 * re + 0.13 * Ce, m && (p.rotation.y -= 0.52 * re + 0.35 * Ce + 0.18 * k, p.position.x -= 3.2 * re + 1.3 * Ce + k, p.rotation.z -= 0.19 * re + 0.08 * Ce), x) {
          let Ot = Pe ? m ? 1.39 : 1.48 : ye ? 1.31 : u.prop === "tool" ? 0.66 : 1.18, Lt = Pe ? 0.92 * k : 0, Ne = Pe ? 0.051 : X ? 0.235 : 0.29;
          Mm(x, Pe ? Lt + (Ot - Lt) * Math.min(1, _ * 1.4 + re + Ce * 1.1) : Lt + (Ot - Lt) * re - 0.18 * _ + 0.51 * Ce, (m ? -0.046 : Pe ? 0.034 : 0.11) * re + 0.058 * Ce, -0.064 * _ - Ne * re - (Pe ? 0.035 : 0.27) * Ce, u.prop === "odachi" ? d0 : lacquered(u)?lacquerPivot:D3), (u.prop === "dart" || u.prop === "javelin") && (x.visible = b < zi || b >= 0.78);
        }
        u.shield === "axe" ? (h.rotation.x += -0.29 * re + 0.18 * Ce, h.rotation.y -= 0.22 * re) : (h.rotation.x -= 0.172 * _ + 0.116 * k, h.position.z += 2.5 * _ - 1.67 * re, h.rotation.y -= 0.16 * _);
      }
    }
    if (f?.climbing) {
      let Q = Math.sin(n * 6.5);
      l.rotation.x = 0.22, A.rotation.x = -0.36, h.rotation.x = -1.42 + Q * 0.38, p.rotation.x = -1.43 - Q * 0.38, h.position.y += Q * 4, p.position.y -= Q * 4;
    }
    if (d.falcon) {
      let Q = os(b, 0.39, 0.64, 1);
      d.falcon.position.set(11 + Q * 9, 7 + Q * 22, 18 + Q * 42), d.falcon.rotation.y = 0.5 + 0.13 * Math.sin(t * 1.9) - 0.37 * Q, d.wings.scale.set(0.91 + 0.19 * Q, 0.38 + (0.06 + 0.28 * Q) * Math.sin(t * 19), 1);
    }
    d.pack && (p.rotation.x += -0.86 * pt + 0.61 * nt, p.position.y -= nt * X4[u.variant], p.position.z += 3 * nt, h.rotation.x += -0.26 * pt + 0.12 * nt, L > 0 && x && Mm(x, -0.43 * pt + 0.37 * nt, 0, -0.2 * nt)), h.rotation.x -= 0.39 * g - 0.106 * y, h.rotation.y -= 0.41 * g, h.position.y += 2.26 * g, h.position.z += 3.21 * g - 1.35 * y, p.rotation.x += 0.135 * y - 0.1 * g, p.rotation.z -= 0.071 * y;
    if (d.palm) throwMotion(d,b,U,T,y,f?.climbing ? n : null);
    else if (d.carried) {
      if (f?.climbing) climbCarry(d,n);
      else poseCarry(d,b,Oe,U,T,y);
    } else if (x && f?.climbing) poseShaft(d);
  }
  var bm = /* @__PURE__ */ new WeakMap(), Fs = new St(), $s = new ie(), Ut = zl.lerp, fi = (i, e, t) => zl.smoothstep(t, i, e);
  function a0(i) {
    if (bm.has(i)) return bm.get(i);
    let e = i.userData.missileAt ?? i.userData.splitAt;
    function t(s, r) {
      let o = new li();
      for (let [a, f] of Object.entries(i.attributes)) {
        let k = f.itemSize, c = f.array.subarray(s * k, r * k);
        o.setAttribute(a, new un(c, k, f.normalized));
      }
      return o.setIndex(new un(Uint32Array.from({ length: r - s }, (_, d) => d), 1)), o.computeBoundingSphere(), o;
    }
    let n = [t(0, e), t(e, i.attributes.position.count)];
    if(fieldCoarse.has(i))n.forEach((part,j)=>fieldCoarse.set(part,()=>a0(lowField(i))[j]))
    return i.userData.missileAt && (n[0].userData.splitAt = i.userData.splitAt), bm.set(i, n), n;
  }
  function f3(i, e, t, n) {
    let carried=i.carried&&n===(i.c.bow?1:-1),s = carried?i.carried:n < 0 && i.grip;
    if (!s && !t.geometry.userData.splitAt) return;
    let r, o;
    if (s) {
      r=s;r.updateMatrix();o=r.matrix.clone()
      if(carried||i.palm&&s===i.grip){for(let link=r.parent;link!==t;link=link.parent){link.updateMatrix();o.premultiply(link.matrix)}}
      r.name="dropped";i.model.add(r)
    }
    else {
      let [p, A] = a0(t.geometry);
      t.geometry = p, r = Hl(i.model, "dropped", A, 0, 0, 0);
    }
    if(carried&&i.cord)i.cord.scale.z=.08
    r.castShadow = t.castShadow, r.receiveShadow = t.receiveShadow, r.material = t.material;
    let { c: a } = i, f = n > 0 && a.shield && a.shield !== "axe", c = new Cn().setFromAxisAngle(new ie(0, 1, 0), (f ? 0.48 : a.gun ? 0.52 : 1.21) * n + e.yaw), d = (p, A, m) => new Cn().setFromEuler(new Ei(p, A, m, "YXZ"));
    f ? c.multiply(d(-ut / 2, 0, 0)).multiply(d(-0.1, 0.47, -0.1).invert()) : a.bow ? c.multiply(d(0, 0, ut / 2)) : a.gun ? c.multiply(d(a.horse ? -0.15 : 0, a.horse ? 0.3 : 0, 0).invert()) : (c.multiply(d(0, 0, n * ut / 2)), h3.has(a.prop) ? c.multiply(d(...o0(a.prop)).invert()) : wm.has(a.prop) ? c.multiply(d(...k3(a, a.prop)).invert()) : a.prop === "banner" && c.multiply(d(0, R3, 0).invert()));
    let u = new an(), l = r.geometry.attributes.position;
    for (let p = 0; p < l.count; p++) $s.fromBufferAttribute(l, p).multiply(i.body.scale).applyQuaternion(c), u.expandByPoint($s);
    let h = u.getCenter(new ie()).negate();
    h.x += n * (a.elephant ? 62 : a.horse ? 51 : 33), h.y = 0.6 - u.min.y, h.z += n * e.direction * 13, a.horse && (h.z += n * 38), e.drops.push({ item: r, arm: t, flat: c, end: h, s: n, gripPose: o });
  }
  function ZT(i, e) {
    let t = e & 3, n = { direction: t % 2 ? -1 : 1, yaw: [-0.28, 0.44, 0.22, -0.5][t], stagger: t > 1 ? 1 : -1, drops: [] };
    for (let [s, r] of Object.entries(i)) r.isMesh && (n[s] = { p: r.position.clone(), r: r.rotation.clone() });
    i.mount && n.mount.r.reorder("YZX");
    for (let s of i.steps) s.start = s.o.matrix.clone(), s.upperStart = s.upper.matrix.clone();
    if (i.falcon && (i.body.updateMatrix(), i.left.updateMatrix(), n.perch = i.falcon.position.clone().applyMatrix4(i.left.matrix).applyMatrix4(i.body.matrix)), i.engine) {
      n.wheels = [];
      for (let r of [i.front, i.back]) {
        let [o, a] = a0(r.geometry), f = Hl(i.model, r.name + "R", a, 0, 0, 0);
        f.castShadow = r.castShadow, f.receiveShadow = r.receiveShadow, f.material = r.material, r.geometry = o;
        for (let c of [r, f]) n.wheels.push({ o: c, x: c === r ? -28 : 28, start: n[r.name] });
      }
      let s = cn(i.model, "debris", 0, 0, 0, "debris/" + i.c.team, (r) => {
        for (let o = 0; o < 8; o++) {
          let a = o * 2.4;
          r.at(Math.sin(a) * 36, 1.7, Math.cos(a) * 42, 0, a * 0.8, 0, () => {
            r.box([ui, ki, i.c.team, Ke][o % 4], 0, 0, 0, 3 + o % 3, 3, 20 + o * 2), r.box(Ke, 0, 1, 5, 3 + o % 3, 2, 3);
          });
        }
      });
      s.castShadow = i.frame.castShadow, s.receiveShadow = i.frame.receiveShadow, s.material = i.frame.material, n.scrap = s;
    } else i.missile && (i.missile.visible = false), f3(i, n, i.left, 1), f3(i, n, i.right, -1);
    return i.fall = n, n;
  }
  function YT(i, e, t) {
    i.body.updateMatrix(), i.mount && i.mount.updateMatrix();
    for (let { item: n, arm: s, flat: r, end: o, s: a, gripPose: f } of e.drops) {
      s.updateMatrix(), Fs.multiplyMatrices(i.body.matrix, s.matrix), f && Fs.multiply(f), i.mount && Fs.premultiply(i.mount.matrix), Fs.decompose(n.position, n.quaternion, n.scale);
      let c = fi(0.21, a > 0 ? 0.78 : 0.87, t);
      n.position.lerp(o, c), n.position.y += Math.sin(ut * c) * (a > 0 ? 15 : 25), n.quaternion.normalize().slerp(r, c), n.scale.lerp(i.body.scale, c);
    }
  }
  function XT(i, e, t) {
    let { engine: n, frame: s, c: r } = i, o = r.kind === "siegeTower", a = fi(0.11, 0.85, t), f = Math.sin(ut * fi(0.79, 0.98, t)), c = e.direction, d = fi(0.24, 0.89, t), u = Math.sin(ut * a);
    s.scale.y = 1 - (o ? 0.13 : 0.37) * fi(0.34, 0.91, t), o && (s.scale.x = 1 - 0.11 * fi(0.68, 0.91, t)), s.rotation.set(o ? -0.075 * a : -0.044 * a - 0.088 * u, e.yaw * 0.4 * a, e.frame.r.z * (1 - a) + c * ((o ? 1.566 : 0.122) * a + (o ? 0 : 0.26 * u) - 0.08 * f), "YXZ"), s.position.set(c * (o ? 37 : 0) * a, Ut(e.frame.p.y, o ? 35 : -3, a) + (o ? 0 : 10 * u) + 3 * f, 0);
    for (let { o: A, x: m, start: x } of e.wheels) {
      let b = Math.sign(x.p.z), w = Math.sign(m), y = c * d * (w * b === c ? 1.52 : 0.49);
      A.rotation.set(x.r.x + b * d * 2.8, b * d * 0.58, y, "YZX"), $s.set(m, 0, 0).applyQuaternion(A.quaternion);
      let g = 15 * Math.cos(y) + (5 + 4 * fi(0.9, 1.52, Math.abs(y))) * Math.abs(Math.sin(y));
      A.position.set(m + w * d * 13, g + 6 * Math.sin(ut * d), x.p.z + b * d * 15).sub($s);
    }
    let l = fi(0.17, 0.77, t);
    if (i.crown) {
      F3(i, Ut(e.crown.p.y, Cs.travel, l)), i.basket.rotation.x = Ut(e.basket.r.x, 0, l);
      for (let A of [i.leftBrace, i.rightBrace]) A.rotation.z = Ut(e[A.name].r.z, 0, d), A.scale.y = 1 - 0.7 * d, A.position.y = 15 * A.scale.y;
      i.standard && (i.standard.rotation.x = Ut(e.standard.r.x, 1.41, l));
    }
    let h = ["mangonel", "onager", "trebuchet"].includes(r.kind), p = { siegeTower: 3, ram: 20, ballista: 4, scorpion: 4, bombard: 24, organCart: 22, trebuchet: 18 }[r.kind] || 9;
    n.position.set(Ut(e.engine.p.x, c * (o ? -101 : 36), l), Ut(e.engine.p.y, p, l) + f * 4, Ut(e.engine.p.z, -18, l)), n.rotation.set(Ut(e.engine.r.x, o ? ut / 2 : h ? 0.03 : -0.17, l), Ut(e.engine.r.y, c * 0.83, l), l * (o ? 0 : c * 0.66), "YXZ"), e.scrap.visible = t > 0.38, e.scrap.scale.setScalar(0.12 + 0.88 * fi(0.38, 0.88, t)), e.scrap.rotation.y = e.yaw * d, e.scrap.position.y = 16 * Math.sin(ut * fi(0.38, 0.88, t));
  }
  function jT(i, e, t) {
    let n = i.c.horse, s = fi(0.11, 0.83, t), r = e.direction, o = e.yaw, a = i.body.position, f = i.c.elephant, c = n ? f ? 52 : 42 : 38;
    for (let { o: d, upper: u, x: l, z: h, start: p, upperStart: A } of i.steps) {
      let m = Math.sign(l), x = Math.sign(h), b = m === r ? 1 : 0, w = n ? -r * 4 : a.x + l, y = n ? (f ? 29 : 17) - m * r * (f ? 13 : 8) : a.y, g = n ? h : a.z, T = n ? -r * (c + 3 - m * r * 5) : w + m * (7 + b * 10) + o * 7, v = n ? (f ? 10 : 5) + b * 10 : 8.4, S = g + (n ? x * (5 + m * 10) : -r * (37 - b * 7)), I = (w - T) / c, P = (y - v) / c, k = (g - S) / c, L = Math.sin(ut * s);
      n ? Fs.set(0, I, 0, T, -r, P, 0, v, 0, k, 1, S, 0, 0, 0, 1) : Fs.set(1, I, 0, T, 0, P, -r, v, 0, k, 0.12, S, 0, 0, 0, 1);
      for (let F = 0; F < 16; F++) d.matrix.elements[F] = Ut(p.elements[F], Fs.elements[F], s), u.matrix.elements[F] = Ut(A.elements[F], Fs.elements[F], s);
      d.matrix.elements[5] -= L * 0.12, d.matrix.elements[13] += L * 4, u.matrix.elements[5] -= L * 0.12, u.matrix.elements[13] += L * 4, d.matrixWorldNeedsUpdate = u.matrixWorldNeedsUpdate = true;
    }
  }
  function h0(i, e, t = 0) {
    let n = l0.get(i);
    if (n?.kn) return knFall(n, e, t);
    if (!n) return;
    n.guard && bf(i, false);
    let s = n.fall || ZT(n, t), r = zl.clamp(e, 0, 1), o = fi(0.08, 0.82, r), a = Math.sin(ut * fi(0.78, 1, r)), f = Math.sin(ut * fi(0, 0.34, r)), { c, model: d, mount: u, head: l, body: h, left: p, right: A } = n, m = s.direction;
    if (d.rotation.y = s.yaw * o, n.engine) {
      XT(n, s, r);
      return;
    }
    if (u) {
      let x = c.elephant ? 36 : 22;
      u.position.set(Ut(s.mount.p.x, -m * 8, o), Ut(s.mount.p.y, x, o) + a * 3, 0), u.rotation.set(Ut(s.mount.r.x, 0, o) + 0.26 * Math.sin(ut * o), Ut(s.mount.r.y, s.yaw * 0.35, o), Ut(s.mount.r.z, -m * 1.5, o) + m * 0.07 * a, "YZX"), h.position.set(Ut(s.body.p.x, m * (x - 8), o), s.body.p.y + o * 8, s.body.p.z - 11 * o), h.rotation.set(Ut(s.body.r.x, -0.57, o) + f * 0.25, Ut(s.body.r.y, 0.33 * m, o), Ut(s.body.r.z, 0.08 * m, o));
      let b = fi(0.35, 0.93, r);
      u.updateMatrix(), Fs.copy(u.matrix).invert(), $s.set(m * (c.elephant ? 76 : 57), 14 + a * 3, -19).applyMatrix4(Fs), h.position.lerp($s, b);
      let w = c.kind === "hussar" || c.kind === "marshal" ? 1.51 : -1.49, y = s.riderQ ??= new Cn().setFromEuler(new Ei(w, m * Math.sign(w) * 0.37, 0.05 * m, "YXZ")), g = s.relative ??= new Cn();
      h.quaternion.slerp(g.copy(u.quaternion).invert().multiply(y), b), n.trunk && n.trunk.rotation.set(Ut(s.trunk.r.x, -0.42, o), 0, Ut(s.trunk.r.z, 0.89 * m, o));
    } else {
      let x = m < 0 ? c.kind === "pavise" ? 20 : 16 : 11;
      h.position.set(Ut(s.body.p.x, s.yaw * 18, o), Ut(s.body.p.y, x, o) - 6 * Math.sin(ut * o) + a * 2.4, Ut(s.body.p.z, -5 * m, o)), h.rotation.set(Ut(s.body.r.x, m * 1.53, o) - m * (0.18 * f + 0.08 * a), Ut(s.body.r.y, c.kind === "pavise" && m < 0 ? -0.32 : 0.08 * s.stagger, o), Ut(s.body.r.z, s.yaw * 0.25, o)), l.rotation.set(Ut(s.head.r.x, -0.14 * m, o) - f * 0.28, Ut(s.head.r.y, s.stagger * 0.67, o), Ut(s.head.r.z, 0.12, o));
    }
    for (let x of [p, A]) {
      let b = s[x.name], w = x === p ? 1 : -1, y = fi(0.05, 0.76 + w * 0.08, r), g = w > 0 && (c.bow || c.prop === "falcon") ? 1.55 : c.gun ? 1.18 : 0.74;
      x.rotation.set(Ut(b.r.x, g, y) - 0.85 * f, Ut(b.r.y, w * 0.17, y), Ut(b.r.z, w * (0.82 + w * s.yaw), y) + w * f * 0.6), x.position.set(b.p.x, Ut(b.p.y, 20, o), Ut(b.p.z, 0, o));
    }
    n.falcon && (n.falcon.visible = r < 0.64, n.falcon.visible || n.falcon.position.set(0, 0, 0)), n.falcon?.visible && (h.updateMatrix(), p.updateMatrix(), Fs.multiplyMatrices(h.matrix, p.matrix).invert(), $s.set(72 * r, 140 * r, 90 * r).add(s.perch), n.falcon.position.copy($s).applyMatrix4(Fs), n.falcon.quaternion.multiplyQuaternions(h.quaternion, p.quaternion).invert(), n.falcon.rotateY(s.falcon.r.y), n.wings.scale.y = 0.26 + Math.sin(r * 39)), jT(n, s, r), YT(n, s, r);
  }
  function U3(i, e = false) {
    let t = i[0].index !== null, n = new Set(Object.keys(i[0].attributes)), s = new Set(Object.keys(i[0].morphAttributes)), r = {}, o = {}, a = i[0].morphTargetsRelative, f = new li();
    f.morphTargetsRelative = a;
    let c = 0;
    for (let d = 0; d < i.length; ++d) {
      let u = i[d], l = 0, h = 0;
      if (t !== (u.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
      for (let p in u.attributes) {
        if (!n.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + '. All geometries must have compatible attributes; make sure "' + p + '" attribute exists among all geometries, or in none of them.'), null;
        r[p] === void 0 && (r[p] = []), r[p].push(u.attributes[p]), l++;
      }
      if (l !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ". Make sure all geometries have the same number of attributes."), null;
      if (a !== u.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
      for (let p in u.morphAttributes) {
        if (!s.has(p)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ".  .morphAttributes must be consistent throughout all geometries."), null;
        if (u.morphAttributes[p].length !== i[0].morphAttributes[p].length) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + '. All geometries must have the same number of morph targets for the "' + p + '" morph attribute.'), null;
        o[p] === void 0 && (o[p] = []), o[p].push(u.morphAttributes[p]), h++;
      }
      if (h !== s.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ". Make sure all geometries have the same number of morph attributes."), null;
      if (e) {
        let p;
        if (t) p = u.index.count;
        else if (u.attributes.position !== void 0) p = u.attributes.position.count;
        else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + d + ". The geometry must have either an index or a position attribute"), null;
        f.addGroup(c, p, d), c += p;
      }
    }
    if (t) {
      let d = 0, u = [];
      for (let l = 0; l < i.length; ++l) {
        let h = i[l].index;
        for (let p = 0; p < h.count; ++p) u.push(h.getX(p) + d);
        d += i[l].attributes.position.count;
      }
      f.setIndex(u);
    }
    for (let d in r) {
      let u = N3(r[d]);
      if (!u) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + d + " attribute."), null;
      f.setAttribute(d, u);
    }
    for (let d in o) {
      let u = o[d][0].length;
      if (u !== 0) {
        f.morphAttributes = f.morphAttributes || {}, f.morphAttributes[d] = [];
        for (let l = 0; l < u; ++l) {
          let h = [];
          for (let A = 0; A < o[d].length; ++A) h.push(o[d][A][l]);
          let p = N3(h);
          if (!p) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + d + " morphAttribute."), null;
          f.morphAttributes[d].push(p);
        }
      }
    }
    return f;
  }
  function N3(i) {
    let e, t, n, s = -1, r = 0;
    for (let c = 0; c < i.length; ++c) {
      let d = i[c];
      if (e === void 0 && (e = d.array.constructor), e !== d.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
      if (t === void 0 && (t = d.itemSize), t !== d.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
      if (n === void 0 && (n = d.normalized), n !== d.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
      if (s === -1 && (s = d.gpuType), s !== d.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
      r += d.count * t;
    }
    let o = new e(r), a = new un(o, t, n), f = 0;
    for (let c = 0; c < i.length; ++c) {
      let d = i[c];
      if (d.isInterleavedBufferAttribute) {
        let u = f / t;
        for (let l = 0, h = d.count; l < h; l++) for (let p = 0; p < t; p++) {
          let A = d.getComponent(l, p);
          a.setComponent(l + u, p, A);
        }
      } else o.set(d.array, f);
      f += d.count * t;
    }
    return s !== void 0 && (a.gpuType = s), a;
  }
  var QT = new fa({ color: 12958123, vertexColors: true, shininess: 5 });
  function JT(i) {
    i.updateMatrixWorld(true);
    let e = i.matrixWorld.clone().invert(), t = new St(), n = [];
    i.traverseVisible((r) => {
      r.isMesh && n.push(r.geometry.clone().applyMatrix4(t.multiplyMatrices(e, r.matrixWorld)));
    });
    let s = new ci(U3(n), QT);
    return s.name = "Fallen " + i.name, s.receiveShadow = true, s.position.copy(i.position), s.rotation.copy(i.rotation), i.removeFromParent(), s;
  }
  var Rm = (i, e) => (i.large || i.role === "Siege" ? 1.5 : i.mounted ? 1.25 : 1.03) + 0.065 * e, u0 = class {
    constructor(e) {
      this.view = e, this.entries = /* @__PURE__ */ new Map(), this.collapsing = /* @__PURE__ */ new Map(), this.live = /* @__PURE__ */ new Set();
    }
    remove(e, t) {
      t.actor.removeFromParent(), t.baked && t.actor.geometry.dispose(), this.entries.delete(e);
    }
    reset() {
      for (let [e, t] of this.entries) this.remove(e, t);
      for (let e of this.collapsing.values()) e.model.removeFromParent();
      this.collapsing.clear();
    }
    collapses(e, t, n) {
      let { game: s, models: r } = this.view;
      for (let o of s.ruins) {
        let a = r.get(o.id);
        !a?.visible || e - o.at > 1.12 || (r.delete(o.id), this.collapsing.set(o.id, { model: a, ruin: o, scale: a.scale.y }));
      }
      for (let [o, a] of this.collapsing) {
        let { ruin: f, model: c, scale: d } = a, u = Math.max(0, (e - f.at) / 1.12), l = f.kind === "tower" || f.kind === "keep" || !!Me[f.kind]?.wk;
        if (u >= (l ? 1.72 : 1) || l && !s.ruins.includes(f) || !s.visible[Le(f.x, f.z)]) {
          c.removeFromParent(), this.collapsing.delete(o);
          continue;
        }
        let h = u * u;
        if (l) {
          let p = (c.userData.height || 5) * d;
          c.visible = u < 1, c.scale.y = d * Math.max(0, 1 - h * 0.36), c.position.y = 0.012 - h * p * 0.82, c.rotation.z = Math.sin(o) * h * 0.22 + 0.015 * Math.sin(u * 37);
          for (let A = 0; A < 23; A++) {
            let m = A * 2.39 + o, x = u - A % 5 * 0.061, b = Math.cos(m), w = Math.sin(m);
            if (x <= 0) continue;
            let y = Math.sin(Math.PI * Math.min(1, x / 1.43)), g = f.size * (0.26 + x * 0.33);
            t(f.x + b * g, 0.29 + x * (0.72 + A % 4 * 0.28), f.z + w * g, f.size * y * (0.49 + A % 4 * 0.13), A % 2 ? 12428406 : 8548966);
            let T = p * (0.62 - A % 4 * 0.07) + x * 1.85 - 6 * x * x;
            T > 0.02 && n && n(f.x + b * (g + 0.42 * x), T, f.z + w * (g + 0.42 * x), 0.075 + A % 4 * 0.032, A % 3 ? 7693400 : 5194809);
          }
          continue;
        }
        c.scale.y = d * (1 - h), c.position.y = 0.012 - h * f.size * 0.49, c.rotation.z = (Math.sin(f.id) * 0.19 + Math.cos(29 * u) * 0.086) * h;
        for (let p = 0; p < 7; p++) {
          let A = f.size * (0.17 + u * 0.42);
          t(f.x + Math.cos(p * 2.7) * A, 0.08 + u * 0.54, f.z + Math.sin(p * 2.7) * A, f.size * 0.69 * Math.sin(u * Math.PI), p % 2 ? 10257512 : 6642773);
        }
      }
    }
    update(e, t, n, s) {
      let { game: r, models: o, scene: a, land: f } = this.view;
      if (this.collapses(e, n, s), !(!r.fallen.length && !this.entries.size)) {
        this.live.clear();
        for (let c of r.fallen) {
          if(e-c.at>=13)continue;
          let { x: d, z: u, id: l, kind: h, team: p, age: A, variant: m } = c, x = this.entries.get(l), b = o.get(l), w = r.seen(c) && this.view.inFrame(c, 2.7);
          if (this.live.add(l), !x && (w || b)) {
            let F = b || ya(h, r.teams[p].faction, Ui[p], A, m, c.rank || 0,h==="villager"&&workerFemale(r.options.seed,l), l);
            this.view.actors || knLoosen(F, 1 + p);
            b ? o.delete(l) : (F.rotation.y = c.angle, h === "trebuchet" && to(F, "idle", 0, 0, 0, false, false, 0, null, c.setup ?? 1)), F.userData.stoneCrew && bf(F, false), this.view.actors || F.parent || a.add(F), x = { actor: F, baked: false }, this.entries.set(l, x);
          }
          if (!x) continue;
          let y = x.actor;
          y.userData.room && (d += y.userData.room.x, u += y.userData.room.z);
          if (y.visible = w, !w) continue;
          let g = Math.max(0, e - c.at), T = te[h], v = T.large || T.role === "Siege", S = f.water && Fa(d, u, r.height), I = S ? 0.134 + 0.115 * Math.cos((u - Hn(S, r.height)) * 0.51) : 0.017, P = Ie((g-3)/10,0,1), k = (v ? 1.65 : T.mounted ? 1.1 : 0.61) * P * P, L = (c.above || 0) * Math.max(0, 1 - (g / 0.86) ** 2);
          if (this.view.actors ? trFallen(x, d, I - k + L, u) : y.position.set(d, I - k + L, u), !x.baked && !x.still) {
            let F = Rm(T, m), D = Ie(g / F, 0, 1);
            if (h0(y, D, m), T.role === "Siege" && plainDraw(this.view,c,y,e,0,null,S,D), D > 0.59 && D < 1) {
              let U = (D - 0.59) / 0.41;
              for (let H = 0; H < 3; H++) n(d + Math.sin(H * 2.1) * U * 0.41, I + 0.03 + U * 0.29, u + Math.cos(H * 2.1) * U * 0.41, (v ? 1.25 : 0.7) * Math.sin(Math.PI * U), 11703399);
            }
            D >= 1 && (this.view.actors || l0.get(y)?.kn ? (x.still = trStill(y), knLies(y, d, u, c.at)) : (x.actor = JT(y), x.baked = true, a.add(x.actor)));
          }
          this.view.actors && trBury(this.view, x, p, P);
          if(x.baked&&P>0)soShade(x.actor,P);P < 0.98 && t(d, u, (v ? 2.1 : T.mounted ? 1.52 : 1.17) * (1 - P), I + 0.01);
        }
        for (let [c, d] of this.entries) this.live.has(c) || this.remove(c, d);
      }
    }
  };
  var p0 = Math.PI * 2, Im = Math.PI * (3 - Math.sqrt(5)), io = (i, e, t) => i + (e - i) * t, Pm = new et("#6c6555"), KT = new et("#423c34"), _T = new et("#8f8b78"), $T = [["#31452e", "#566b3b", "#869757"], ["#3f4c2e", "#687345", "#a1a269"], ["#4a492a", "#747648", "#a1965c"]], e6 = ["#243c34", "#38564a", "#62816a"].map((i) => new et(i));
  function z3(i, e = false) {
    let t = ji((i + 11) * 23717 + 381), n = [], s = [], r = i % 4 === 0, o = (b, w, y, g) => b.clone().lerp(w, Math.min(1, g * 1.65)).lerp(y, Math.max(0, g * 1.65 - 0.65));
    function a(b, w, y, g, T = g, v = g) {
      n.push(...b, ...w, ...y), s.push(g.r, g.g, g.b, T.r, T.g, T.b, v.r, v.g, v.b);
    }
    function f(b, w, y, g, T = Pm, v = e ? 5 : 7) {
      let S = w[0] - b[0], I = w[1] - b[1], P = w[2] - b[2], k = Math.hypot(S, I, P);
      if (!k) return;
      let L = new ie(S / k, I / k, P / k), F = new ie().crossVectors(L, Math.abs(L.y) > 0.85 ? new ie(1, 0, 0) : new ie(0, 1, 0)).normalize(), D = new ie().crossVectors(F, L), U = (H, q, Y) => {
        let X = Y * p0 / v, se = 1 + 0.1 * Math.sin(Y * 2.81 + H[1] * 2.8);
        return [H[0] + q * se * (F.x * Math.cos(X) + D.x * Math.sin(X)), H[1] + q * se * (F.y * Math.cos(X) + D.y * Math.sin(X)), H[2] + q * se * (F.z * Math.cos(X) + D.z * Math.sin(X))];
      };
      for (let H = 0; H < v; H++) {
        let q = U(b, y, H), Y = U(b, y, H + 1), X = U(w, g, H), se = U(w, g, H + 1), le = T.clone().lerp(KT, 0.09 + 0.43 * (0.5 + 0.5 * Math.sin(H * 1.91 + b[1] * 0.7))), ye = le.clone().lerp(T, 0.18);
        a(q, X, Y, le, ye, le), a(Y, X, se, le, ye, ye);
      }
    }
    function c(b, w, y, g, T, v, S = false) {
      let [I, P, k] = b, L = Math.cos(w), F = Math.sin(w), D = -F, U = L, H = [I + L * g, P + T, k + F * g], q = [I + L * g * 0.2 + D * y, P + T * 0.26, k + F * g * 0.2 + U * y], Y = [I + L * g * 0.36, P + T * 0.51 + 0.025, k + F * g * 0.36], X = [I + L * g * 0.25 - D * y, P + T * 0.28, k + F * g * 0.25 - U * y], se = v.clone().multiplyScalar(1.08), le = v.clone().multiplyScalar(0.77);
      if(!r&&!e){
        const root=v.clone().multiplyScalar(.52)
        const l=[I+L*g*.53+D*y,P+T*.48,k+F*g*.53+U*y],right=[I+L*g*.53-D*y,P+T*.52,k+F*g*.53-U*y]
        a(b,l,Y,root,v,se);a(l,H,Y,v,se,se);a(b,Y,right,root,se,le);a(right,Y,H,le,se,v)
        return
      }
      S ? (a(q, Y, H, v, se, v), a(X, H, Y, le, v, se)) : (a(b, q, Y, le, v, se), a(q, H, Y, v, v, se), a(b, Y, X, le, se, le), a(X, Y, H, le, se, v));
    }
    let d = (r ? 2.91 : 2.52) * (0.9 + t() * 0.18), u = (t() - 0.5) * 0.43, l = (t() - 0.5) * 0.34, h = (b) => [u * b * b, d * b, l * b * b], p = r ? Pm : i % 3 === 1 ? _T : Pm, A = e ? 5 : 9, m = h(0);
    for (let b = 0; b < A; b++) {
      let w = b / A, y = (b + 1) / A;
      f(h(w), h(y), 0.112 * (1 - w) ** 1.4 + 8e-3, 0.112 * (1 - y) ** 1.4 + 8e-3, p);
    }
    if (!e) for (let b = 0; b < 5; b++) {
      let w = (b + t() * 0.47) * p0 / 5, y = 0.15 + t() * 0.12;
      f([0, 0.075, 0], [y * Math.cos(w), 8e-3, y * Math.sin(w)], 0.047, 0.013, p, 5);
    }
    if (r) for (let w = 0; w < 8; w++) {
      let y = io(0.29, 0.95, w / 7), g = h(y), T = w * Im + t() * 0.35, v = w > 5 ? 5 : 7, S = (0.89 * (1 - y) ** 0.9 + 0.05) * (w === 0 ? 0.76 : 1);
      for (let I = 0; I < v; I++) {
        let P = T + (I + t() * 0.23) * p0 / v, k = Math.cos(P), L = Math.sin(P), F = S * (0.79 + t() * 0.34), D = -0.14 * (1 - y) + t() * 0.075, U = [g[0] + k * F, g[1] + D, g[2] + L * F], H = [io(g[0], U[0], 0.6), g[1] + D - 0.09, io(g[2], U[2], 0.6)];
        e || (f(g, H, 0.021 * (1 - y) + 6e-3, 9e-3, p, 4), f(H, U, 0.01, 2e-3, p, 3));
        let q = e?10:8;
        for (let Y = 0; Y < q; Y++) {
          let X = 0.2 + 0.78 * Y / q, se = F * (0.49 - 0.27 * X) * (1 - 0.48 * X ** 4), le = [io(g[0], U[0], X), io(g[1], U[1], X) - 0.056 * Math.sin(X * Math.PI), io(g[2], U[2], X)];
          for (let ye of [-1, 1]) {
            let Pe = P + ye * (1.02 + t() * 0.48), _ = o(...e6, 0.19 + 0.38 * y + 0.28 * X + t() * 0.22), re = se * (0.97 + t() * 0.3), Ce = -0.061 + t() * 0.113;
            (!e || Y % 2 === 1 && (I % 3 !== 2 || w > 5)) && c(le, Pe, se * (e ? 0.69 : 0.41), re * (e ? 1.25 : 1.1), Ce, _, true), !e && Y % 3 === 0 && c([le[0] - L * ye * 0.031, le[1] + 0.042, le[2] + k * ye * 0.031], P + ye * 0.63, se * 0.2, se * 0.74, 0.04, _, true);
          }
        }
      }
    }
    else {
      let b = $T[i % 3].map((g) => new et(g)), w = 11, y = t() * p0;
      for (let g = 0; g < w; g++) {
        let T = g / (w - 1), v = y + g * Im + t() * 0.32, S = h(0.46 + 0.32 * T), I = Math.cos(v), P = Math.sin(v), k = (0.95 - 0.82 * T ** 1.3) * (0.82 + t() * 0.31), L = [S[0] + I * k * 0.59, S[1] + (0.16 + 0.18 * t()), S[2] + P * k * 0.59], F = [S[0] + I * k, Math.min(d * 1.04, S[1] + 0.51 + 0.17 * t()), S[2] + P * k];
        f(S, L, (0.04 - 0.021 * T) * (1 + t() * 0.21), 0.021, p), f(L, F, 0.021, 6e-3 + 4e-3 * t(), p);
        let D = 5;
        for (let U = 0; U < D; U++) {
          let H = v + (U % 2 ? -1 : 1) * (0.48 + 0.5 * t()), q = Math.cos(H), Y = Math.sin(H), X = 0.43 + 0.55 * U / (D - 1), se = [io(S[0], F[0], X), io(S[1], F[1], X), io(S[2], F[2], X)], le = (0.15 + 0.24 * t()) * (1 - 0.16 * T), ye = [se[0] + q * le, se[1] + (0.08 + t() * 0.11), se[2] + Y * le];
          e || f(se, ye, 0.012, 3e-3, p, 4);
          let Pe = e?13:11;
          for (let _ = 0; _ < Pe; _++) {
            let re = _ * Im + t() * 0.5, Ce = Math.sqrt(t()) * (0.16 + 0.15 * (1 - T)), me = ye[0] + Math.cos(re) * Ce, Ae = ye[1] + (t() - 0.5) * 0.14, ne = ye[2] + Math.sin(re) * Ce, Oe = o(...b, 0.15 + 0.45 * t() + 0.23 * T), pe = 0.037 + t() * 0.042, pt = 0.116 + t() * 0.115, nt = re + (t() - 0.5) * 0.85, B = -0.068 + t() * 0.13;
            (!e || _ % 3 === 0 && U % 4 !== 2) && c([me, Ae, ne], nt, pe * (e ? 1.81 : 1.2), pt * (e ? 1.48 : 1.1), B, Oe, e || _ % 2 !== 0);
          }
        }
      }
    }
    let x = new li();
    return x.setAttribute("position", new qt(n, 3)), x.setAttribute("color", new qt(s, 3)), x.computeVertexNormals(), x.computeBoundingSphere(), x;
  }
  function t6() {
    let e = ji(731), t = new Uint8Array(256 * 256 * 4), n = (u, l) => {
      let h = Float32Array.from({ length: u * l }, e), p = (A, m) => h[m % l * u + A % u];
      return (A, m) => {
        A = A * u / 256, m = m * l / 256;
        let x = Math.floor(A), b = Math.floor(m), w = A - x, y = m - b, g = w * w * (3 - 2 * w), T = y * y * (3 - 2 * y);
        return (1 - T) * (p(x, b) * (1 - g) + p(x + 1, b) * g) + T * (p(x, b + 1) * (1 - g) + p(x + 1, b + 1) * g);
      };
    }, s = n(6, 6), r = n(14, 12), o = n(39, 82), a = n(91, 121), f = (u, l) => r(u, l) + 0.57 * o(u, l) + 0.124 * a(u, l), c = (u) => Math.min(255, Math.max(0, u));
    for (let u = 0; u < 256; u++) for (let l = 0; l < 256; l++) {
      let h = (l + u * 256) * 4;
      t[h] = c(128 + (f(l + 1, u) - f(l + 256 - 1, u)) * 520), t[h + 1] = c(128 + (f(l, u + 1) - f(l, u + 256 - 1)) * 353), t[h + 2] = (s(l, u) * 0.65 + r(l, u) * 0.29 + o(l, u) * 0.06) * 255, t[h + 3] = (o(l, u) * 0.46 + a(l, u) * 0.36 + e() * 0.18) * 255;
    }
    let d = new ns(t, 256, 256);
    return d.wrapS = d.wrapT = Io, d.magFilter = Ji, d.minFilter = Ss, d.generateMipmaps = d.needsUpdate = true, d;
  }
  var m0 = t6(), O3 = new et(0xffdba8), i6 = new et(0xffae6c), G3 = new et(0x94bcff), n6 = new et(0x899ce8);
  function V3(i) {
    let e = new da(G3, 0x8d8290, 1.27), t = new Ks(O3, 3.22), n = new Ks(0x93cfff, 1.57);
    return n.position.set(4, 3, -9), t.back = n, i.add(e, t, t.target, n), t.castShadow = true, t.shadow.mapSize.set(2048, 2048), t.shadow.normalBias = 0.018, t.shadow.bias = -18e-5, t.shadow.radius = 1.58, t.shadow.camera.near = 0.5, t.shadow.camera.far = 165, { sky: e, sun: t };
  }
  function H3({ view: i, sun: e, sky: t, land: n }, s) {
    let r = s * Math.PI * 2 / 405, o = (1 - Math.cos(r)) * 0.5;
    if (e.position.set(i.x - 46 + 10 * Math.sin(r), 34 - 9 * o, i.z + 6 + 14 * o), e.color.copy(O3).lerp(i6, o * 0.83), e.intensity = 2.34 + 0.15 * o, t.color.copy(G3).lerp(n6, o), t.intensity = 1.66 - 0.11 * o, lnSun(n.game.options.map, e, t, o), n.surface) {
      let a = n.surface.material.uniforms;
      a.sunDir.value.subVectors(e.position, e.target.position).normalize(), a.sunTint.value.copy(e.color);
    }
  }
  var s6 = `
  varying vec2 uvScreen;
  uniform sampler2D image,depthField,weather,vision;
  uniform highp sampler2DShadow sunDepth;
  uniform mat4 fromClip,shadow;
  uniform vec3 toEye,light;
  uniform vec3 fireA,fireB;
  uniform vec2 texel;
  uniform float worldPixel,range,clock;

  float elevation(vec2 offset,float d) {
    return (d-texture2D(depthField,uvScreen+offset*texel).r)*range;
  }
  float slope(vec2 axis,float d) {
    float a=elevation(axis,d),b=-elevation(-axis,d);
    return abs(a)<abs(b)?a:b;
  }
  float horizon(vec2 offset,vec3 normal,float d) {
    vec3 delta=vec3(offset*worldPixel,elevation(offset,d));
    float dist2=dot(delta,delta);
    float rise=dot(normal,delta)-max(.008,worldPixel*.31);
    return max(0.,rise)*inversesqrt(dist2+.0008)*(1.-smoothstep(.025,1.32,dist2));
  }
  vec3 illuminate(float d,vec3 base) {
    vec3 normal=normalize(vec3(-slope(vec2(1,0),d),-slope(vec2(0,1),d),worldPixel));
    float cavity=0.;
    vec3 bounce=vec3(0.);
    float r=clamp(.17/worldPixel,1.8,10.);
    vec2 spoke=vec2(1,0);
    const mat2 rotate45=mat2(.7071,.7071,-.7071,.7071);
    for(int i=0;i<8;i++){
      vec2 offset=round(spoke*r*(i%2==0?.67:1.47));
      float block=horizon(offset,normal,d);
      cavity+=block;
      #ifdef HIGH
        cavity+=horizon(round(spoke*r*(i%2==0?2.36:.5)),normal,d);
      #endif
      if(i%2==1) bounce+=block*min(vec3(1.),texture2D(image,uvScreen+offset*texel).rgb);
      spoke=rotate45*spoke;
    }
    #ifdef HIGH
      cavity*=.5;
    #endif
    return base*(1.-vec3(.86,.84,.79)*min(.61,cavity*.147)+bounce*.061);
  }

  // March a short column of air through the same directional shadow used
  // by the scene, stopping at the first opaque surface or the canopy top.
  float scattering(vec3 p) {
    float column=clamp((5.2-p.y)/toEye.y,0.,9.);
    vec3 a=(shadow*vec4(p,1.)).xyz;
    vec3 b=mat3(shadow)*(toEye*column);
    float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float exposure=0.;
    #ifdef HIGH
      const int steps=9;
    #else
      const int steps=4;
    #endif
    for(int i=0;i<steps;i++){
      vec3 s=a+b*((float(i)+jitter)/float(steps));
      exposure+=texture(sunDepth,s);
    }
    return (column/7.)*(exposure/float(steps));
  }
  // For a level orthographic horizon a reflected ray advances straight up
  // the image. Sample the already-visible scene, never the hidden game state.
  vec3 reflection(vec3 base,float d,float wave,float visible) {
    float rise=2.*toEye.y*sqrt(max(.0,1.-toEye.y*toEye.y));
    float travel=1.-2.*toEye.y*toEye.y;
    vec2 direction=vec2(wave*.065,rise+wave*.21)*texel/worldPixel;
    #ifdef HIGH
      const int steps=14;
    #else
      const int steps=8;
    #endif
    for(int i=0;i<steps;i++){
      float t=(float(i)+1.)/float(steps);
      float distance=.071+3.2*t*t;
      vec2 point=uvScreen+direction*distance;
      if(point.y>=1.) break;
      float gap=(d-texture2D(depthField,point).r)*range+travel*distance;
      if(gap>.003) {
        float strength=(1.-smoothstep(.28,.9,gap))*(1.-t*t)*visible;
        float horizon=clamp((1.-point.y)*30.,0.,1.);
        vec3 hit=texture2D(image,point).rgb*vec3(.57,.78,.97);
        return mix(base,hit,strength*horizon*(.66-.30*toEye.y));
      }
    }
    return base;
  }
  ${clOutlineCode}
  ${qtShadeCode}
  uniform vec4 lnFires[8];
  uniform int lnFireCount;
  ${lnCommon()}
  void main() {
    vec4 sampleColor=texture2D(image,uvScreen);
    vec3 c=sampleColor.rgb;
    // cover: how much of this pixel is a soldier.
    float d=texture2D(depthField,uvScreen).r,cover;
    clArmy(sampleColor.a,cover);
    ${lnScreen()}
    c=qtShadeOver(c,sampleColor.a);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }`, yf = class {
    constructor(e) {
      this.renderer = e;
      let t = e.getContext();
      if (this.available = e.extensions.has("EXT_color_buffer_float"), this.samples = [], this.available) {
        let r = t.getInternalformatParameter(t.RENDERBUFFER, t.DEPTH_COMPONENT24, t.SAMPLES);
        this.samples = Array.from(t.getInternalformatParameter(t.RENDERBUFFER, t.RGBA16F, t.SAMPLES)).filter((o) => o > 1 && r.includes(o)).sort((o, a) => o - a);
      }
      this.uniforms = { fireA:{value:new ie()},fireB:{value:new ie()},image: { value: null }, depthField: { value: null }, sunDepth: { value: null }, weather: { value: m0 }, fromClip: { value: new St() }, shadow: { value: null }, texel: { value: new Pt() }, toEye: { value: new ie() }, light: { value: null }, vision: { value: null }, clock: { value: 0 }, worldPixel: { value: 1 }, range: { value: 1 }, teamTint: { value: clTints }, qtTint: qtShade.tint, qtPix: qtShade.pix, qtWarm: qtShade.warm, ...lnU() };
      let n = new li();
      n.setAttribute("position", new qt([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
      let s = new Qn({ uniforms: this.uniforms, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: `
        varying vec2 uvScreen;
        void main(){uvScreen=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}
      `, fragmentShader: s6 });
      this.screen = new ci(n, s), this.screen.frustumCulled = false, this.camera = new ha();
    }
    resize(e) {
      let t = this.renderer, n = t.getContext(), s = n.drawingBufferWidth, r = n.drawingBufferHeight, o = e === 2, a = this.samples.filter((h) => s * r * (h + 1) * 12 < 320 * 1024 * 1024), f = a.find((h) => h >= (o ? 4 : 2)) || a[0], c = e > 0 && this.available && f && s > 0 && r > 0;
      if (c && this.target?.width === s && this.target.height === r && this.high === o) return;
      this.target?.dispose(), this.target = null;
      let d = this.uniforms;
      if (d.image.value = d.depthField.value = d.sunDepth.value = d.vision.value = null, this.mode = "direct", !c) return;
      let u = new Rn(s, r, { type: Ts, samples: f, depthTexture: new Qs(s, r, rs) }), l = t.getRenderTarget();
      try {
        if (t.setRenderTarget(u), n.checkFramebufferStatus(n.FRAMEBUFFER) !== n.FRAMEBUFFER_COMPLETE) throw Error("Incomplete HDR buffer");
      } catch {
        u.dispose(), this.available = false;
        return;
      } finally {
        t.setRenderTarget(l);
      }
      this.target = u, this.mode = o ? "hdr-high" : "hdr", this.high !== o && (this.high = o, this.screen.material.defines = o ? { HIGH: 1 } : {}, this.screen.material.needsUpdate = true), d.texel.value.set(1 / s, 1 / r), d.image.value = u.texture, d.depthField.value = u.depthTexture;
    }
    render({ scene: e, camera: t, land: n, sun: s, time: r }) {
      let o = this.renderer, a = this.target;
      if (!a) return o.render(e, t);
      let f = o.getRenderTarget(), c = o.info.autoReset;
      try {
        o.setRenderTarget(a), clSeal(o, true), o.render(e, t), clSeal(o, false), o.setRenderTarget(f);
        let d = this.uniforms;
        d.sunDepth.value = s.shadow.map.depthTexture, d.shadow.value = s.shadow.matrix, d.light.value = s.color, d.vision.value = n.shroud, d.clock.value = r, d.range.value = t.far - t.near, d.worldPixel.value = (t.top - t.bottom) / a.height, d.fromClip.value.multiplyMatrices(t.matrixWorld, t.projectionMatrixInverse), d.toEye.value.setFromMatrixColumn(t.matrixWorld, 2), o.info.autoReset = false, o.render(this.screen, this.camera);
      } finally {
        o.info.autoReset = c, o.getRenderTarget() !== f && o.setRenderTarget(f);
      }
    }
  };
  var ks = 2 * Math.PI, Cr = 16, xn = new ie(), gn = new St(), W3 = new Cn(), r6 = new ie(0, 1, 0), bn = (i) => new et(i), ti = (i, e, t) => i + (e - i) * t, cs = (i) => i * i * (3 - 2 * i);
  function Z3(i) {
    let e = ji(i), t = Float32Array.from({ length: 256 * 256 }, () => e()), n = (s, r) => t[((r & 255) << 8) + (s & 255)];
    return (s, r) => {
      let o = Math.floor(s), a = Math.floor(r), f = cs(s - o), c = cs(r - a);
      return ti(ti(n(o, a), n(o + 1, a), f), ti(n(o, a + 1), n(o + 1, a + 1), f), c);
    };
  }
  function vf(i, e = i) {
    let t = document.createElement("canvas");
    return t.width = i, t.height = e, [t, t.getContext("2d", { willReadFrequently: true })];
  }
  var Wl = { river: [[66, 103, 66], [143, 153, 97], [174, 146, 106], 9276792, [8497721, 12044117], [16575677, 16436533, 11181295], [6324295, 5338695, 7572297, 6586458, 8818767, 10523217]], woods: [[101, 106, 53], [195, 160, 72], [196, 147, 87], 9008472, [12095536, 13877089], [16761925, 15036721, 16773302], [13395498, 15112483, 11944486, 14255402, 13018673, 10115121]], ridge: [[76, 105, 92], [159, 164, 122], [175, 149, 115], 7829879, [8559980, 13090949], [14474466, 15709488, 8942800], [6722139, 8033860, 10396761, 4289349]], mere: [[42, 102, 74], [149, 177, 87], [187, 159, 119], 7831417, [7054146, 10337624], [15260654, 9548793, 16765517], [7381568, 5346382, 9747265, 4886087, 8557363]], oasis: [[180, 124, 66], [246, 207, 133], [170, 108, 60], 11035451, [11637314, 14069836], [15693366, 15549088, 16246461], [9414715, 8954676, 12164400, 6783543]], fjord: [[117, 143, 144], [224, 232, 228], [157, 144, 130], 6452100, [8162953, 13023366], [14741237, 12160236, 15067895], [6522482, 7244146, 6914694, 6519160]], bloom: [[69, 128, 73], [179, 192, 91], [199, 161, 111], 10327930, [8957506, 13093977], [16775148, 15360112, 10717171], [15506345, 16307395, 13066884, 9286977, 7840561, 15309209]], caldera: [[72, 84, 67], [165, 139, 77], [177, 121, 80], 5458250, [9083192, 13604921], [16747576, 13711141, 16237905], [11951653, 7573552, 9922603, 8557112, 14258982]] };
  function Y3(i, e) {
    if (!i.includes(e)) return null;
    let t = new Float32Array(i.length).fill(10), n = i.length / roadW;
    for (let s of [1, -1]) for (let r = 0; r < i.length; r++) {
      let o = s === 1 ? r : i.length - 1 - r;
      for (let a of [o - s, o - s * roadW]) a < 0 || a >= i.length || Math.abs(o % roadW - a % roadW) > 1 || (i[o] === e != (i[a] === e) ? t[o] = 0.5 : t[o] = Math.min(t[o], t[a] + 1));
    }
    for (let s = 0; s < i.length; s++) i[s] === e && (t[s] *= -1);
    return (s, r) => {
      let o = Ie(s - 0.5, 0, roadW - 1.001), a = Ie(r - 0.5, 0, n - 1.001), f = Le(o, a), c = o % 1, d = a % 1;
      return ti(ti(t[f], t[f + 1], c), ti(t[f + roadW], t[f + roadW + 1], c), d);
    };
  }
  function o6(i,e,t,n) {
    // Feather the mortar/worn dirt under the stone court into its approaches.
    const p=Hs(e),x=p.x*Cr,z=p.z*Cr;
    i.save();
    const g=i.createRadialGradient(x,z,Cr*.43,x,z,Cr*1.70);
    g.addColorStop(0,"rgba(103,88,69,.47)");
    g.addColorStop(.64,"rgba(112,95,72,.26)");
    g.addColorStop(1,"rgba(106,90,68,0)");
    i.fillStyle=g;i.fillRect(x-Cr*1.75,z-Cr*1.75,Cr*3.5,Cr*3.5);i.restore();
  }
  function a6(i, e) {
    let { map: t, seed: n } = i.options, { height: s = roadW } = i, r = roadW * Cr, o = s * Cr, a = 8, f = roadW * a, [c, d] = vf(r, o), [, u] = vf(f, s * a), l = d.createImageData(r, o), h = l.data, p = Z3(n), A = ji(n + 222), [m, x, b] = Wl[t], [w, y] = vf(40), g = y.createRadialGradient(20, 20, 1, 20, 20, 20);
    g.addColorStop(0, "rgba(255,255,255,.73)"), g.addColorStop(0.44, "rgba(255,255,255,.32)"), g.addColorStop(1, "rgba(255,255,255,0)"), y.fillStyle = g, y.fillRect(0, 0, 40, 40), u.fillStyle = "#000", u.fillRect(0, 0, f, s * a);
    for (let q of K0(t, i.teams.map((Y) => Y.home), i.grid, i.sites)) {
      let Y = q.radius * a * 1.34;
      u.drawImage(w, q.x * a - Y, q.z * a - Y, 2 * Y, 2 * Y);
    }
    u.shadowColor = "white", u.shadowBlur = a * 0.6, u.fillStyle = "#dfdfdf";
    let T = (q) => {
      let Y = q.size * 0.5 * a;
      u.fillRect(q.x * a - Y, q.z * a - Y, 2 * Y, 2 * Y);
    };
    for (let q of i.buildings) q.original && q.kind !== "farm" && T(q);
    for (let q of i.sites || []) {
      T(q);
      const Y=Hs(q),w=q.size/2+2;
      const trail=(line,width)=>{
        u.lineWidth=width*a;u.beginPath();
        for(const [j,[x,z]] of line.entries()) (j?u.lineTo.bind(u):u.moveTo.bind(u))((q.x+x)*a,(q.z+z)*a);
        u.stroke();
      };
      u.save();u.lineJoin="round";u.lineCap="round";
      u.beginPath();u.arc(Y.x*a,Y.z*a,1.63*a,0,ks);u.fill();
      u.strokeStyle="#acacac";
      trail([[0,q.size/2+.12],[.07,Y.z-q.z],[.07,5.36],[.33,6.43]],1.15);
      trail([[-w-.14,3.11],[-2.35,2.72],[-.65,Y.z-q.z]],.96);
      trail([[.83,Y.z-q.z],[1.84,3.38],[w-.77,3.46],[w-.78,1.22],[w,-.49]],1.22);
      trail([[w,-.49],[w-.55,-1.66],[w-1.0,-w]],.86);
      trail([[-w,1.5],[-w-.45,.33],[-w-.66,-2.03]],.76);
      for(const X of q.lots||[])T(X);
      for(const [x,z,w0,h0] of [[-w-.2,2.87,1.44,1.4],[-w-.61,-2.16,1.23,.85],[w-.63,3.29,1.75,1.8]]) {
        u.beginPath();u.ellipse((q.x+x)*a,(q.z+z)*a,w0*a,h0*a,.21,0,ks);u.fill();
      }
      u.restore();
    }
    let v = u.getImageData(0, 0, f, s * a).data, S = (q, Y) => v[4 * (Math.floor(q * a) + Math.floor(Y * a) * f)] / 255, I = t === "fjord", P = t === "ridge", k = t === "oasis", L = new Float32Array(r * 3), F = new Float32Array(r * 3);
    function D(q, Y) {
      let X = p(0, Y * 0.123), se = p(Y * 0.17, Y * 0.84), le = e ? e(0, Y) : 10;
      for (let ye = 0; ye < r; ye += 4) {
        let Pe = (ye + 4) / Cr, _ = p(Pe * 0.123, Y * 0.123), re = p(Pe * 0.63 + Y * 0.17, Y * 0.84), Ce = e ? e(Pe, Y) : 10;
        for (let me = 0; me < 4; me++) q[ye + me] = ti(X, _, me * 0.25), q[r + ye + me] = ti(se, re, me * 0.25), q[r * 2 + ye + me] = ti(le, Ce, me * 0.25);
        X = _, se = re, le = Ce;
      }
    }
    D(F, 0);
    for (let q = 0; q < o; q++) {
      let Y = q / Cr, X = q % 4 * 0.25;
      if (X === 0) {
        let se = L;
        L = F, F = se, D(F, (q + 4) / Cr);
      }
      for (let se = 0; se < r; se++) {
        let le = se / Cr, ye = (se + q * r) * 4, Pe = ti(L[se], F[se], X), _ = ti(L[r + se], F[r + se], X), re = p(le * 2.7, Y * 3.8 - le * 1.1), Ce = A() - 0.5, me = Pe * 0.57 + _ * 0.29 + re * 0.14, Ae = Ie((me - 0.22) * 1.94, 0, 1);
        I && (Ae = 0.13 + 0.87 * cs(Ie((me - 0.23) * 3.5, 0, 1)));
        let ne = ti(L[r * 2 + se], F[r * 2 + se], X) + 0.21 * (_ - 0.5) + 0.17 * (re - 0.5), Oe = ti(m[0], x[0], Ae), pe = ti(m[1], x[1], Ae), pt = ti(m[2], x[2], Ae);
        if (P || I) {
          let de = cs(Ie((me - (I ? 0.43 : 0.71)) * 8 + Ce * 0.35, 0, 1));
          Oe = ti(Oe, 219, de), pe = ti(pe, 228, de), pt = ti(pt, 229, de);
        }
        if (k) {
          let de = cs(Ie((4 - ne + _ * 3) * 0.22, 0, 1));
          Oe = ti(Oe, 95, de), pe = ti(pe, 158, de), pt = ti(pt, 72, de);
        }
        if (t === "river") {
          let de = 1 - cs(Ie((ne + 0.02) / (0.64 + _ * 0.58), 0, 1)), oe = cs(Ie((ne + 0.24) / 0.5, 0, 1)) * (1 - cs(Ie((ne - 0.22) / (0.79 + Pe * 0.44), 0, 1))), st = (1 - cs(Ie((ne - 0.72) / 0.92, 0, 1))) * (1 - de) * (1 - oe), gt = 10 * (re + Ce);
          Oe = ti(ti(ti(Oe, 87, st * 0.33), 73 + gt, de * 0.9), 132 + gt, oe * 0.67), pe = ti(ti(ti(pe, 110, st * 0.33), 75 + gt, de * 0.9), 127 + gt, oe * 0.67), pt = ti(ti(ti(pt, 65, st * 0.33), 67 + gt, de * 0.9), 108 + gt, oe * 0.67);
        } else if (ne < 1.2) {
          let de = Ie(1.35 - ne * 2.3, 0, 1), oe = Ie((1.2 - ne) * 2.1, 0, 1) - de;
          Oe = ti(Oe, I ? 154 : 206, de) - 28 * oe, pe = ti(pe, I ? 174 : 177, de) - 18 * oe, pt = ti(pt, I ? 190 : 121, de) - 9 * oe;
        }
        let nt = S(le, Y);
        if (nt > 0) {
          let de = cs(Ie(nt * 1.28 + (re - 0.5) * 0.43 + Ce * 0.42 + (_ - 0.5) * 0.22, 0, 1)) * Math.min(1, nt * 4), oe = Math.max(0, 1 - 6.3 * Math.abs(nt - 0.66 + (re - 0.5) * 0.12)), st = (_ - 0.5) * 24 + (re - 0.5) * 22 - oe * (17 - 12 * _);
          Oe = ti(Oe, b[0] + st, de), pe = ti(pe, b[1] + st, de), pt = ti(pt, b[2] + st, de);
        }
        let B = Ce * 16 + (re - 0.5) * 22;
        h[ye] = Oe + B, h[ye + 1] = pe + B, h[ye + 2] = pt + B * 0.74, h[ye + 3] = 255;
      }
    }
    d.putImageData(l, 0, 0);
    let U = t === "woods" ? ["#fcab3d88", "#a6542880"] : t === "bloom" ? ["#fff8edc0", "#ffc4d09f"] : ["#fff2b656", "#475c373f"];
    for (let q = 0; q < 8700 * s / 128; q++) {
      let Y = A() * roadW, X = A() * s, se = S(Y, X) > 0.23, le = A() * 0.74 + (k ? 0.02 : -0.95);
      d.fillStyle = se ? A() < 0.5 ? "#fff3bd62" : "#5b472943" : U[A() < 0.48 ? 0 : 1], d.beginPath();
      for (let ye = 0; ye < 6; ye++) {
        let Pe = se ? A() * 1.4 + 0.7 : A() * 1.26 + 0.55, _ = (Y + A() * 0.74) * Cr, re = (X + A() * 0.53) * Cr;
        d.moveTo(_, re), d.ellipse(_, re, Pe, Pe * (0.3 + A() * 0.45), le + A() * 0.6, 0, ks);
      }
      d.fill();
    }
    woLitter(d, i);
    for (let q of i.sites || []) o6(d, q, b, A);
    let H = new la(c);
    return H.colorSpace = Sn, H.anisotropy = 8, { tex: H, path: S, base: c };
  }
  function Ma(i) {
    let e = i.index ? i.toNonIndexed() : i;
    return e !== i && i.dispose(), e;
  }
  var Ns = Ma(new Js()), Es = Ma(new qc(1, 0)), Vn = Ma(new Jr(1, 0)), q3 = Ma(new Jr(1, 1)), tr = Ma(new Qr(0.77, 1, 1, 7)), va = Ma(new Qr(0.48, 1, 1, 5)), A0 = Ma(new Wc(1, 1, 7)), Er = class {
    constructor(e) {
      this.xyz = [], this.rgb = [], this.rand = e;
    }
    mesh(e, t, n, s, r, o, a, f, c = 0, d = 0, u = 0, l = 0.08, h = 0) {
      let p = e.attributes.position, A = bn(f);
      gn.compose(new ie(t, n, s), W3.setFromEuler(new Ei(c, d, u, "YXZ")), new ie(r, o, a));
      let m = 1;
      for (let x = 0; x < p.count; x++) {
        xn.fromBufferAttribute(p, x), x % 3 === 0 && (m = 1 + l * (this.rand() - 0.5));
        let b = xn.y;
        if (h) {
          let y = h * Math.sin(xn.x * 14 + xn.z * 3.8 + xn.y * 9.3 + t + s);
          xn.multiplyScalar(1 + y), xn.y += y * 0.4;
        }
        xn.applyMatrix4(gn), this.xyz.push(xn.x, xn.y, xn.z);
        let w = m * (h ? 1 + b * 0.29 : 1);
        this.rgb.push(A.r * w, A.g * w, A.b * w);
      }
    }
    line(e, t, n, s, r = va) {
      let o = new ie(...e), a = new ie(...t), f = a.clone().sub(o), c = o.lerp(a, 0.5), d = f.length(), u = new Ei().setFromQuaternion(W3.setFromUnitVectors(r6, f.normalize()), "YXZ");
      this.mesh(r, c.x, c.y, c.z, n, d, n, s, u.x, u.y, u.z);
    }
    tri(e, t, n, s, r = 1) {
      let o = bn(s);
      this.xyz.push(...e, ...t, ...n), this.rgb.push(o.r * 0.48, o.g * 0.48, o.b * 0.48, o.r * 0.6, o.g * 0.6, o.b * 0.6, o.r * r, o.g * r, o.b * r);
    }
    geometry(e = false) {
      let t = new li();
      if (t.setAttribute("position", new qt(this.xyz, 3)), t.computeVertexNormals(), e) {
        let n = new Xr(this.rgb.length, 3, true), s = new Ar(this.rgb.length, 3, true), r = t.attributes.normal.array;
        for (let o = 0; o < r.length; o++) n.array[o] = Math.round(this.rgb[o] * 127.5), s.array[o] = Math.round(r[o] * 127);
        t.setAttribute("color", n), t.setAttribute("normal", s);
      } else t.setAttribute("color", new qt(this.rgb, 3));
      return t;
    }
  };
  function l6(i, e, t) {
    let n = ji(i * 900 + 900), s = new Er(n), r = e === "fjord", o = e === "ridge", a = r || e !== "oasis" && (o ? i % 5 !== 1 : e === "woods" ? i % 7 === 0 : i % 4 === 0), f = Wl[e][6], c = bn(f[i % f.length]), d = i % 5 === 2 && (e === "woods" || e === "mere"), u = d ? 13352348 : 6832938;
    if (e === "oasis" && i % 4 !== 0) {
      let l = 0.18 + n() * 0.21, h = 1.77 + n() * 0.44;
      if (s.line([0, 0, 0], [l, h, 0], 0.121, 9658934, tr), !t) for (let p = 0; p < 8; p++) {
        let A = p * 0.118;
        s.mesh(va, l * A, h * A + 0.042, 0, 0.139, 0.14, 0.144, p % 2 ? 10842688 : 7619623, 0, A, -0.13);
      }
      for (let p = 0; p < (t ? 9 : 13); p++) {
        let A = p * 2.4, m = Math.cos(A), x = Math.sin(A), b = 0.74 + n() * 0.51, w = p % 3 === 0 ? 0.42 : p % 3 === 1 ? 0.12 : -0.31, y = c.clone().multiplyScalar(0.86 + w + n() * 0.31), g = (v, S, I) => [l + m * v * b + x * S, h + 0.32 * Math.sin(v * Math.PI) + v * w + I, x * v * b - m * S], T = t ? 2 : 5;
        for (let v = 0; v < T; v++) {
          let S = v / T, I = (v + 1) / T, P = 0.08 + 0.14 * Math.sin(I * Math.PI);
          for (let k of [-1, 1]) s.tri(g(S, 0, 0), g(I + 0.06, P * k, -0.095), g(I, 0, 0), y, 1.67), t || s.tri(g(S, 0, 0), g(S + 0.07, P * 0.68 * k, -0.09), g(I + 0.064, P * k, -0.092), y, 1.28);
        }
      }
      if (!t) for (let p = 0; p < 3; p++) s.mesh(Vn, l + 0.12 * Math.cos(p * 2), h - 0.08, 0.12 * Math.sin(p * 2), 0.094, 0.123, 0.088, 13399079);
    } else if (a) {
      let l = bn([2646854, 2385749, 3766085, 5473333][i % 4]);
      (r || o) && l.lerp(bn(4417133), 0.46), s.mesh(tr, 0, 0.81, 0, 0.109, 1.65, 0.109, u);
      for (let h = 0; h < 4; h++) {
        let p = 0.76 + h * 0.427, A = 0.718 - h * 0.115, m = l.clone().multiplyScalar(0.61 + h * 0.23);
        if (s.mesh(A0, 0, p + 0.09, 0, A, 1.07 - h * 0.062, A, m, 0, h * 1.5, 0, 0.17, 0.081), r || o && i % 3 && h >= 2) {
          let x = bn(13689572).multiplyScalar(0.67 + h * 0.093);
          s.mesh(A0, 0, p + 0.23, 0, A * 0.9, 0.95 - h * 0.055, A * 0.9, x, 0, h * 1.52, 0.031, 0.16, 0.11);
        }
        if (!t) for (let x = 0; x < 7; x++) {
          let b = x * ks / 7 + h * 1.3, w = Math.cos(b), y = Math.sin(b), g = p - 0.26 + n() * 0.08, T = (0.92 + n() * 0.28) * A, v = m.clone().multiplyScalar(0.84 + n() * 0.35), S = [w * T, g - 0.11, y * T], I = [w * A * 0.67, g + 0.14, y * A * 0.67];
          for (let P of [-1, 1]) {
            let k = [w * A * 0.56 + P * y * A * 0.39, g - 0.06, y * A * 0.56 - P * w * A * 0.39];
            s.tri(k, S, I, v, 1.8), s.tri(k, I, [0, p + 0.56, 0], v, 1.6), r && s.tri([w * A * 0.55, g + 0.17, y * A * 0.55], k, S, 14477808, 1.12);
          }
        }
      }
    } else {
      let l = e === "oasis" || e === "bloom", h = 0.98 + n() * 0.23, p = false;
      if (s.mesh(tr, 0, h * 0.54, 0, 0.134, h * 1.09, 0.137, u, 0.06, 0.12, 0.076), !t) {
        s.mesh(va, 0, 0.19, 0, 0.222, 0.38, 0.214, u);
        for (let A = 0; A < 4; A++) {
          let m = A * 1.57;
          s.line([0, 0.22, 0], [Math.cos(m) * 0.33, 0.016, Math.sin(m) * 0.33], 0.056, u);
        }
        if (d) for (let A = 0; A < 5; A++) s.mesh(tr, -A * 0.013, 0.22 + A * 0.149, A * 9e-3, 0.143, 0.047, 0.141, 6903625);
      }
      for (let A = 0; A < 7; A++) {
        let m = 2.399 * A + i, x = A === 6 ? 0.07 : (0.38 + n() * 0.19) * (l ? 1.28 : 1), b = Math.cos(m) * x, w = Math.sin(m) * x, y = h + (A === 6 ? 0.82 : 0.19 + n() * 0.49) + (p ? 0.13 : 0), g = A === 6 ? 0.65 : 0.425 + n() * 0.194, T = c.clone().multiplyScalar(0.65 + (y - h) * 0.54 + n() * 0.19);
        if (!t && A < 6 && s.line([0, 0.45 + n() * 0.18, 0], [b, y, w], 0.073, u), s.mesh(p ? q3 : Vn, b, y, w, g * (p ? 0.96 : 1.13), g * (l ? 0.84 : 1), g * (p ? 0.86 : 1), T, n(), m, n() * 0.55, 0.15, 0.116), t) continue;
        let v = T.clone().multiplyScalar(1.18 + n() * 0.21), S = b * (p ? 1.33 : 1.43) - 0.07, I = y + g * 0.43, P = w * 1.43 + 0.04;
        s.mesh(p ? q3 : Vn, S, I, P, g * 0.71, g * 0.56, g * 0.66, v, n(), m, 0, 0.27, 0.178);
        for (let k = 0; k < 9; k++) {
          let L = 2.4 * k, F = Math.sin(L), D = Math.cos(L), U = 0.12 + n() * 0.11, H = S + F * g * 0.56, q = P + D * g * 0.52, Y = I + g * (n() * 0.42 - 0.09);
          s.tri([H - D * 0.083, Y, q + F * 0.083], [H + D * 0.085, Y + 0.03, q - F * 0.083], [H + F * U, Y + 0.078 + n() * 0.08, q + D * U], v, 1.71);
        }
      }
    }
    return s.geometry();
  }
// Seeded, seamless ground microrelief. RG encodes slopes, B the turf, A mineral grain.
function meadowWeave(){
 const r=ji(731214),N=512,mask=N-1,at=(x,y)=>(x&mask)+N*(y&mask)
 const a=new Float32Array(N*N),b=new Float32Array(N*N),bytes=new Uint8Array(N*N*4)
 for(let i=0;i<a.length;i++){a[i]=.15+r()*.22;b[i]=r()*.44+.23}
 // Tufts grow in small fans with a shadow and a narrow lit tip.
 for(let i=0;i<4600;i++){
  let x=r()*N,y=r()*N,dir=r()*6.28,exposure=r()*.4
  for(let j=0;j<9;j++){
   const theta=dir+(r()-.5)*2.8,dx=Math.cos(theta),dy=Math.sin(theta),len=4+r()*12
   const sx=x+r()*8,sy=y+r()*8
   for(let k=0;k<len;k+=.68){
    const u=sx+dx*k,v=sy+dy*k+.021*k*k,f=k/len
    a[at(u+1,v+1)]*=.8
    a[at(u,v)]=.23+exposure+.39*f
   }
  }
 }
 for(let i=0;i<3700;i++){
  let x=r()*N,y=r()*N,sz=.7+4*r()**3,c=r()*.44+.34
  for(let u=-5;u<=5;u++)for(let v=-5;v<=5;v++){
   let d=(u*u+v*v*1.6)/sz**2
   if(d<1){b[at(x+u+1,y+v+1)]*=.63;b[at(x+u,y+v)]=c-.17*(u+v)/sz}
  }
 }
 const byte=v=>Math.max(0,Math.min(255,v*255))
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let k=at(x,y)
  bytes[k*4]=byte(.5+.88*(a[at(x-1,y)]-a[at(x+1,y)]))
  bytes[k*4+1]=byte(.5+.88*(a[at(x,y-1)]-a[at(x,y+1)]))
  bytes[k*4+2]=byte(a[k]);bytes[k*4+3]=byte(b[k])
 }
 let tex=new ns(bytes,N,N)
 tex.wrapS=tex.wrapT=Io;tex.magFilter=Ji;tex.minFilter=Ss;tex.generateMipmaps=tex.needsUpdate=true
 return tex
}
const meadowRelief=meadowWeave()

function outcrop(type,seed){
 const r=ji(157+seed*9503),mesh=new Er(r),gold=type==="gold"
 const rgb=gold?[0x493c33,0x645346,0x756457,0x3d3734]:[0x88867d,0xa4a7a2,0x767d80,0x626568]
 function facet(a,b,c,dye,light){
  mesh.xyz.push(...a,...b,...c)
  const col=bn(dye)
  for(const v of [a,b,c]){
   const s=light*(.58+.6*Math.min(1,v[1]*2.2))
   mesh.rgb.push(col.r*s,col.g*s,col.b*s)
  }
 }
 function ridge(x,z,w,h,idx){
  const n=7,phi=r()*6,radii=Array.from({length:n},()=>.79+r()*.31),dy=r()*.2+.08
  let prev,first
  const tint=rgb[idx%4]
  for(const [y,f,base] of [[-.15,1,tint],[.32,1.04,tint],[.48,.94,tint],[.55,.94,gold?0xe0a124:0xb3b3a4],[.71,.9,tint],[.93,.68,tint],[1,.48,tint]]){
   const row=[]
   for(let i=0;i<n;i++){
    let a=phi+i*ks/n,R=radii[i]*f*w
    row.push([x+Math.cos(a)*R+.22*y*w,h*(y+Math.sin(a)*dy*f+(r()-.5)*.09),z+Math.sin(a)*R*.83])
   }
   if(prev)for(let j=0;j<n;j++){
    let k=(j+1)%n,tone=.84+r()*.32
    const dye=base===tint&&r()<.08?rgb[(idx+1)%4]:base
    facet(prev[j],row[j],row[k],dye,tone);facet(prev[j],row[k],prev[k],dye,tone*.95)
    if(gold&&y>.65&&(j===1||j===4)){
     let l=prev[j],p=prev[k],u=row[j],v=row[k]
     const edge=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t+(i===1?.004:.008*(n-(i===0?x:z))))
     let f=.19+.3*y
     let a=edge(l,p,f),b=edge(l,p,f+.18),c=edge(u,v,f+.08),d=edge(u,v,f+.28)
     facet(a,c,d,0xeeb840,1.05);facet(a,d,b,0xb87715,.93)
    }
   }
   if(y===.71)first=row
   prev=row
  }
  for(let j=1;j<n-1;j++)facet(prev[0],prev[j+1],prev[j],gold&&idx%2===0?0xf2b430:tint,1.14)
  if(gold){
   for(let j=0;j<6;j++){
    const [a,b,c]=first[(j+idx)%n],v=w*(.11+r()*.14)
    mesh.mesh(Vn,a,b,c,v*1.21,v*.76,v*.91,j%2?0xebac31:0xbf811c,.32,j,r(),.21,.15)
   }
  }
 }
 ridge(-.12,0,.53,.71+seed*.056,0)
 for(let j=0;j<5;j++){
  let a=j*ks/5+seed*.78,w=.19+r()*.17
  ridge(.42*Math.cos(a),.41*Math.sin(a),w,w*(.74+r()*.79),j+1)
 }
 for(let j=0;j<13;j++){
  let a=r()*ks,v=.04+.085*r(),w=.52+.23*r()
  mesh.mesh(Vn,Math.cos(a)*w,.016,Math.sin(a)*w,v*1.16,v*.67,v,gold&&j%4===1?0xd5a136:rgb[j%4],r(),r(),0,.22,.12)
 }
 return mesh.geometry()
}
function bramble(seed){
 const r=ji(8315+seed*798),g=new Er(r),berries=[]
 for(let j=0;j<12;j++){
  const theta=j*2.4,spread=.48*Math.sqrt(j/12),x=Math.cos(theta)*spread,z=Math.sin(theta)*spread,y=.69-.38*spread+r()*.08
  g.line([x*.26,.01,z*.26],[x,y,z],.023,0x64412c)
  g.mesh(Vn,x*.8,y*.52,z*.8,.21,y*.43,.2,j%2?0x29491d:0x35551f,r(),theta,0,.14,.15)
  for(let i=0;i<16;i++){
   let a=i*2.398+theta,v=Math.cos(a),u=Math.sin(a),k=(i+1)/16,s=.085+r()*.092
   let X=x*(1.16-.16*k)+v*.12,Y=y*(.18+.82*k),Z=z*(1.16-.16*k)+u*.12
   let base=[X-v*.085,Y-.028,Z-u*.085],tip=[X+v*s,Y+(r()-.34)*.16,Z+u*s],mid=[X+v*.046,Y+.046,Z+u*.046]
   let dye=[0x557629,0x6f9231,0x44682a,0x809f42][i%4]
   for(let d of xe){
    let side=[X+v*.037+d*u*.069,Y+.019,Z+u*.037-d*v*.069]
    g.tri(base,side,mid,dye,1.25);g.tri(side,tip,mid,dye,1.48)
   }
  }
  for(let i=0;i<4;i++){
   const X=x+.085*Math.cos(theta+i*1.6),Z=z+.085*Math.sin(theta+i*1.6),Y=y-.102+.103*r()
   berries.push([g.xyz.length,X,Y,Z])
   g.mesh(Vn,X,Y,Z,.053,.056,.053,[0xe22c3f,0xb91435,0xc71e31,0x98132c][i],0,theta,0,.02)
  }
 }
 const geo=g.geometry(),normal=geo.attributes.normal.array
 for(const [start,x,y,z] of berries)for(let j=start;j<start+Vn.attributes.position.count*3;j+=3){
  normal[j]=(g.xyz[j]-x)/.053;normal[j+1]=(g.xyz[j+1]-y)/.056;normal[j+2]=(g.xyz[j+2]-z)/.053
 }
 return geo
}

  function c6(i, e, t, n = false) {
    if(!t){
      if(i==="food")return bramble(e)
      if(i==="stone"||i==="gold")return outcrop(i,e)
    }
    let s = ji(e * 7953 + 322), r = new Er(s);
    if (i === "food") for (let o = 0; o < (t ? 3 : 5); o++) {
      let a = Math.cos(2.5 * o) * 0.28, f = Math.sin(2.5 * o) * 0.28;
      r.mesh(Vn, a, 0.22, f, 0.36, 0.36, 0.365, o % 2 ? 4354606 : 6394418, 0, o, 0, 0.12, 0.15);
      for (let c = 0; c < (t ? 2 : 5); c++) r.mesh(Vn, a + (s() - 0.5) * 0.4, 0.48 + s() * 0.08, f + (s() - 0.5) * 0.41, t ? 0.116 : 0.077, t ? 0.108 : 0.076, t ? 0.106 : 0.071, c % 3 ? 12462906 : 9709109);
    }
    else if (i === "stone" && n) {
      let o = 0.62 + 0.18 * e;
      if (r.mesh(Es, -0.17, 0.03, 0.04, 0.69, 0.86, 0.54, 9606283, 0.07, o, 0.19, 0.1, 0.07), r.mesh(Es, 0.19, 0.29, 0.03, 0.51, 0.46, 0.42, 11710112, 0.09, o, 0.19, 0.11, 0.1), r.mesh(Es, -0.34, -5e-3, 0.22, 0.46, 0.38, 0.39, 7830133, 0.12, o + 0.2, 0.17, 0.1, 0.08), r.mesh(Es, 0.27, 0.012, -0.26, 0.36, 0.41, 0.38, 10131853, 0.04, o - 0.14, 0.17, 0.1, 0.09), !t) for (let a = 0; a < 4; a++) {
        let f = o + a * 1.43, c = 0.38 + s() * 0.14, d = 0.09 + s() * 0.08;
        r.mesh(Vn, Math.cos(f) * c, 0.017, Math.sin(f) * c, d * 1.3, d * 0.68, d, a % 2 ? 8750972 : 7830647, 0.1, o);
      }
    } else for (let o = 0; o < (t ? 4 : 7); o++) {
      let a = o ? (s() - 0.5) * 0.96 : 0, f = o ? (s() - 0.5) * 0.9 : 0, c = o ? 0.2 + s() * 0.21 : 0.63, d = i === "gold" ? [6444099, 8546633, 5851193] : [9737094, 8094338, 10263952];
      r.mesh(t ? Vn : Es, a, 0.04, f, c, c * (0.9 + s() * 0.59), c * 0.86, d[o % 3], s(), s(), 0, 0.2, 0.15), i === "gold" && r.mesh(Vn, a, c * 0.89, f, c * 0.57, c * 0.54, c * 0.45, o % 2 ? 14785055 : 16764226, s(), s(), s(), 0.24, 0.2);
    }
    return r.geometry();
  }
  function ql() {
    let [i, e] = vf(96), t = e.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (let [n, s] of [[0, 1], [0.36, 0.72], [0.66, 0.31], [0.9, 0.05], [1, 0]]) t.addColorStop(n, "rgba(255,255,255," + s + ")");
    return e.fillStyle = t, e.fillRect(0, 0, 96, 96), new la(i);
  }
  function f6() {
    let i = ji(2591), e = new Er(i);
    for (let t = 0; t < 37; t++) {
      let n = i() * ks, s = Math.sqrt(i()) * 0.46, r = 0.034 + i() * 0.048, o = Math.cos(n) * s, a = Math.sin(n) * s, f = [0x979081, 0x67635a, 0xb0a690, 0x747069, 0x544a40][t % 5];
      e.mesh(t % 3 ? Es : Ns, o, 0.015 + i() * (0.46 - s) * 0.12, a, r * 1.2, r * 0.74, r * 0.81, f, i() * 0.36, n, i(), 0.22, 0.1);
    }
    for (let t = 0; t < 9; t++) {
      let n = i() * ks, s = 0.14 + i() * 0.18;
      e.mesh(Ns, Math.cos(n) * s, 0.027 + i() * 0.036, Math.sin(n) * s, 0.035, 0.029, 0.14 + i() * 0.41, t % 2 ? 0x453f38 : 0x2c2926, i() * 0.35, i() * ks, 0.21);
    }
    return e.geometry();
  }
  function d6() {
    let i = ji(934), e = new Er(i), t = [0x767167, 0x8a8478, 0x9e9582, 0x78726a, 0x565350], n = () => t[Math.floor(i() * t.length)];
    e.mesh(Ns, 0, 0.01, 0, 0.968, 0.018, 0.968, 4538169);
    for (let r = 0; r < 66; r++) {
      let o = i() * ks, a = Math.sqrt(i()) * 0.4, f = 0.027 + i() * 0.05;
      e.mesh(Es, Math.cos(o) * a, 0.021 + i() * 0.044, Math.sin(o) * a, f, f * 0.65, f * 0.87, n(), o, i() * ks, i(), 0.3, 0.14);
    }
    let s = [[5, 5, 4, 3, 1, 0, 1, 2, 1], [1, 1, 0, 0, 0, 1, 3, 4, 3], [3, 2, 1, 1, 0, 0, 1, 1, 1], [1, 1, 2, 1, 1, 0, 2, 3, 5]];
    for (let r = 0; r < 4; r++) {
      let o = r * Math.PI / 2, a = Math.cos(o), f = Math.sin(o);
      for (let c = 0; c < 9; c++) for (let d = 0; d < s[r][c]; d++) {
        let u = (c - 4.5) * 0.097 + d % 2 * 0.03, h = d === s[r][c] - 1 ? (i() - 0.5) * 0.34 : 0;
        e.mesh(Ns, a * u - f * 0.435, 0.041 + d * 0.066, -f * u - a * 0.435, 0.092, 0.062, 0.091, n(), h, o, h * 0.75, 0.16, 0.024);
      }
    }
    for (let r = 0; r < 4; r++) {
      let o = r & 1 ? 0.39 : -0.39, a = r & 2 ? 0.39 : -0.39;
      if (r !== 2) for (let f = 0; f < [8, 3, 0, 5][r]; f++) e.mesh(Ns, o, 0.036 + f * 0.063, a, f % 2 ? 0.153 : 0.142, 0.059, f % 2 ? 0.149 : 0.155, n(), 0, i() * 0.05, 0, 0.14, 0.019), r === 0 && f > 2 && e.mesh(Ns, o + 0.055, 0.043 + f * 0.063, a + 0.078, 0.036, 0.068, 0.019, 3617069);
    }
    return e.line([-0.29, 0.031, 0.24], [-0.37, 0.412, -0.36], 0.037, 0x3d3933, Ns), e.line([-0.39, 0.29, -0.32], [0.13, 0.034, -0.08], 0.03, 0x2e2b27, Ns), e.line([0.35, 0.28, 0.39], [0.07, 0.02, 0.01], 0.029, 0x413b34, Ns), e.geometry();
  }
  function h6(i) {
    let [e, t] = vf(128), n = t.createImageData(128, 128), s = n.data, [r, o, a] = Wl[i][2], f = Z3(271), c = ji(143);
    for (let u = 0; u < 128; u++) for (let l = 0; l < 128; l++) {
      let h = (l + u * 128) * 4, p = (l - 64) / 64, A = (u - 64) / 64, m = (p ** 4 + A ** 4) ** 0.25, x = f(l * 0.1, u * 0.1) - 0.5, b = c() - 0.5, w = x * 46 + b * 34;
      s[h] = r + w, s[h + 1] = o + w, s[h + 2] = a + w, s[h + 3] = 180 * cs(Ie((0.92 - m + x * 0.23 + b * 0.07) * 4.1, 0, 1));
    }
    t.putImageData(n, 0, 0);
    let d = new la(e);
    return d.colorSpace = Sn, d;
  }
  function u6(i, e, t, a) {
    let { height: n = roadW } = e, { seed: s, map: r } = e.options, o = ji(s + 631), f = r === "fjord" || r === "ridge", c = r === "oasis", d = bn(1650745), u = bn(2380391), l = lnBorderSoil(r), leaves = Wl[r][6], h = 16, p = (x, b) => Math.max(-x, x - roadW, -b, b - n), A = (x, b) => t ? cs(Ie(t(x, b) + 0.1, 0, 1)) : 1, m = (x, b) => ((1.07 + _n(x, b) * 0.73 + _n(2.1 * x, 2.1 * b) * 0.29) * Math.min(1, p(x, b) * 0.18) + 0.08) * A(x, b) - 0.08;
    for (let x = 0; x < 4; x++) {
      let b = x < 2, w = b ? n : roadW + h * 2, y = b ? roadW : n, g = (k) => x % 2 ? y + k : -k, T = b ? h : w, v = b ? w : h, S = new jn(T, v, T, v).rotateX(-Math.PI / 2);
      S.translate(b ? g(h / 2) : roadW / 2, 0, b ? n / 2 : g(h / 2));
      let I = S.attributes.position, P = new qt(new Float32Array(I.count * 3), 3);
      for (let k = 0; k < I.count; k++) {
        let L = I.getX(k), F = I.getZ(k), D = m(L, F), U = p(L, F);
        I.setY(k, D);
        let H = l.clone().multiplyScalar(0.62 + 0.36 * D + 0.15 * _n(L * 3, F * 3));
        H.lerp(u, 1 - A(L, F)).lerp(d, .35 * cs(U / h)), P.setXYZ(k, H.r, H.g, H.b);
      }
      S.setAttribute("color", P), lnBorderAdd(i, S, a);
      for (let k = 0; k < w; k += 32) {
        let L = new Er(o);
        for (let F = 0; F < 125; F++) {
          let D = 1.8 + o() * 11.2, U = k + o() * 32 - (b ? 0 : h), H = b ? g(D) : U, q = b ? U : g(D);
          if (A(H, q) < 0.98) continue;
          let Y = m(H, q), X = .35 * cs(Ie(p(H, q) / h, 0, 1)), se = 0.48 + o() * 0.87;
          let rock = c || o() < 0.19;
          if (woEdge(H, Y, q, se, rock)) continue;
          if (rock) {
            let le = l.clone().multiplyScalar(1.13).lerp(d, X);
            L.mesh(Es, H, Y, q, se, se * 1.34, se, le, 0.2, o(), 0, 0.12, 0.15);
          } else if (!f && o() < .62) {
            lnBorderCrown(L, H, Y, q, se, bn(leaves[Math.floor(o() * leaves.length)]).lerp(d, X), o);
          } else {
            let le = bn(f ? 3690070 : 2704957).lerp(d, X), ye = f ? bn(7967650).lerp(d, X) : le.clone().multiplyScalar(1.17);
            L.mesh(A0, H, Y + 0.57 * se, q, se * 0.67, 1.94 * se, se * 0.67, le, 0, o()), L.mesh(A0, H, Y + 1.37 * se, q, se * 0.5, 1.49 * se, se * 0.5, ye, 0, o());
          }
        }
        L.xyz.length && lnBorderAdd(i, L.geometry(), a);
      }
    }
  }
  function p6(i, e, t) {
    let { grid: n, height: s = roadW } = i, r = new Uint8Array(n.length);
    for (let h = 0; h < s; h++) for (let p = 0; p < roadW; p++) {
      let A = n[Le(p, h)];
      if (!(A !== 1 && A !== 2)) for (let m = Math.max(0, h - 1); m <= Math.min(h + 1, s - 1); m++) r.fill(1, m * roadW + Math.max(0, p - 1), m * roadW + Math.min(roadW, p + 2));
    }
    let o = [], a = [], f = [];
    for (let h = 0; h < s; h++) for (let p = 0; p < roadW; ) {
      if (!r[Le(p, h)]) {
        p++;
        continue;
      }
      let A = p + 1;
      for (; A < roadW && r[Le(A, h)]; ) A++;
      let m = (A - p) * 3 + 1;
      for (let x = 0; x <= 3; x++) for (let b = 0; b < m; b++) {
        let w = p + b / 3, y = h + x / 3, g = a.length;
        o.push(w, -0.08, y), a.push(-e(w, y)), b + 1 < m && x < 3 && f.push(g, g + m, g + 1, g + m, g + m + 1, g + 1);
      }
      p = A;
    }
    let c = new li();
    c.setAttribute("position", new qt(o, 3)), c.setAttribute("shoreDepth", new qt(a, 1)), c.setIndex(f);
    let d = lnLooks[i.options.map].water || lnLooks.mere.water, u = new Qn({ lights: true, uniforms: { ...Kh.clone(Je.lights), ...lnU(), ripples: { value: m0 }, clock: { value: 0 }, mist: { value: t }, sunDir: { value: new ie(-0.6, 0.8, 0.2).normalize() }, sunTint: { value: new et(16772047) }, deep: { value: bn(d[0]) }, clearWater: { value: bn(d[1]) } }, vertexShader: `
      #include <common>
      #include <shadowmap_pars_vertex>
      attribute float shoreDepth;
      varying float depth; varying vec2 world;
      void main(){
        vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        vec4 worldPosition=modelMatrix*vec4(position,1.);
        vec4 mvPosition=viewMatrix*worldPosition;
        #include <shadowmap_vertex>
        depth=shoreDepth; world=position.xz;
        gl_Position=projectionMatrix*mvPosition;
      }`, fragmentShader: `
      #include <common>
      #include <shadowmap_pars_fragment>
      uniform float clock;
      uniform sampler2D mist,ripples;
      uniform vec3 deep,clearWater,sunDir,sunTint;
      varying float depth; varying vec2 world;
      ${lnCommon()}
      // GGX facets, Schlick's view-dependent reflectance and Smith masking.
      float specularWater(vec3 n,vec3 v) {
        vec3 h=normalize(v+sunDir);
        float nh=max(dot(n,h),0.),nv=max(dot(n,v),.01),nl=max(dot(n,sunDir),0.);
        float a2=.0074;
        float a=nh*nh*(a2-1.)+1.;
        float distribution=a2/(PI*a*a);
        float visibility=.25/((nv*.942+.058)*(nl*.942+.058));
        float fresnel=.021+.979*pow(1.-clamp(dot(v,h),0.,1.),5.);
        return 4.5*distribution*fresnel*visibility*nl;
      }
${lnWater()}
        #include <colorspace_fragment>
      }` }), l = new ci(c, u);
    return l.receiveShadow = true, l;
  }
  function m6(i, e, t, n) {
    let s = [9527869, 10975051, 9987383, 8803636];
    for (let r = 0; r < 22; r++) {
      let o = r - 10.5, a = 0.051 + 0.115 * Math.cos(o * 0.144);
      i.mesh(Ns, e, a, t + o * 0.283, 3.97 + n() * 0.11, 0.139, 0.273, s[r % 4], 0, n() * 0.011, 0);
      for (let f of [-1, 1]) {
        i.mesh(tr, e + f * 1.65, a + 0.072, t + o * 0.283, 0.036, 0.022, 0.036, 5260603);
        let c = n() * 0.99 + 0.38;
        i.mesh(Ns, e + f * c, a + 0.071, t + o * 0.283 + n() * 0.16 - 0.08, 0.41 + n() * 0.61, 6e-3, 0.018, n() > 0.56 ? 7816483 : 12091977, 0, n() * 0.03);
      }
    }
    for (let r of [-1, 1]) {
      i.mesh(Ns, e + r * 1.77, 0.022, t, 0.25, 0.188, 6.21, 5784374);
      for (let o = -2; o <= 2; o++) {
        let a = e + r * 1.9;
        i.mesh(tr, a, 0.21, t + o * 1.43, 0.124, 1.04, 0.124, 6504743), i.mesh(tr, a, 0.728, t + o * 1.43, 0.128, 0.047, 0.128, 14265189), i.mesh(tr, a, 0.648, t + o * 1.43, 0.145, 0.079, 0.145, 5194806), o < 2 && (i.line([a, 0.56, t + o * 1.43], [a, 0.56, t + (o + 1) * 1.43], 0.066, 7885877, tr), i.line([a, 0.27, t + o * 1.43], [a, 0.55, t + (o + 1) * 1.43], 0.048, 10118197, va));
      }
    }
  }
  function A6(i, e, t, n, s, r) {
    let o = s === "fjord", a = r();
    if (a < 0.34 || o) {
      let f = 0.063 + r() ** 2 * (o ? 0.44 : 0.31);
      i.mesh(Vn, e, -0.046, t, f, f * 0.83, f * 0.85, o ? 10006456 : s === "oasis" ? 10973764 : 7502184, r() * 0.46, r(), 0, 0.21, 0.19), o && f > 0.23 && i.mesh(Vn, e, f * 0.51, t, f * 0.85, f * 0.217, f * 0.76, 14083303, 0.08, r(), 0.05, 0.113, 0.11);
    } else if (n > -0.15) {
      let f = a > 0.68;
      for (let c = 0; c < 6; c++) {
        let d = e + r() * 0.19, u = t + r() * 0.2, l = 0.15 + r() * 0.39, h = (r() - 0.5) * 0.39;
        i.tri([d - 0.035, -0.086, u], [d + 0.036, -0.075, u + 0.035], [d + h, l, u + 0.05], c % 2 ? 10396473 : 6526775, 1.41);
      }
      f && (i.mesh(va, e, 0.22, t, 0.017, 0.62, 0.018, 7114039), i.mesh(va, e, 0.55, t, 0.034, 0.143, 0.032, 9063204));
    } else if (a < 0.71 && s !== "river") {
      for (let f = 0; f < 3; f++) i.mesh(va, e + r() * 0.32, -0.065, t + r() * 0.31, 0.084 + r() * 0.094, 0.014, 0.129, f ? 5805366 : 8694849, 0, f, 0);
      a > 0.57 && i.mesh(Vn, e + 0.12, -0.012, t + 0.14, 0.078, 0.058, 0.081, 16099770);
    }
  }
  function g6(i, e, t, n, s) {
    let r = bn(6644578), o = bn(8685702), a = bn(13754603), f = [];
    for (let d = -1; d <= 1; d++) for (let u = -1; u <= 1; u++) {
      let l = e + 0.5 * u, h = t + 0.5 * d, p = Math.max(0, -s(l, h)), A = 1 + 0.34 * _n(l, h) + 0.119 * _n(l * 3.5, h * 3.5), m = Math.min(5, Math.sqrt(p) * 1.85 * A), x = 0.154 * Math.min(1, p * 3);
      f.push([l + x * Math.sin(18 * l + 7 * h), m - 0.027, h + x * Math.sin(13 * h - 4 * l)]);
    }
    function c(d, u, l) {
      let h = (d[1] + u[1] + l[1]) / 3, p = 0.86 + n() * 0.28, A = r.clone().lerp(o, Math.min(1, h * 0.52)), m = Ie((h - 2.39) * 2.3 + n() * 0.37, 0, 1);
      for (let x of [d, u, l]) {
        let b = A.clone().lerp(a, Ie(m + (x[1] - h) * 0.32, 0, 1));
        i.xyz.push(...x), i.rgb.push(b.r * p, b.g * p, b.b * p);
      }
    }
    for (let d of [0, 1, 3, 4]) c(f[d], f[d + 3], f[d + 1]), c(f[d + 1], f[d + 3], f[d + 4]);
    if (f[4][1] < 1.51) {
      let d = 0.28 + n() * 0.36;
      i.mesh(Vn, e + n() * 0.51 - 0.25, 0.08, t + n() * 0.51 - 0.25, d, d * 0.91, d * 0.96, 7895416, n(), n(), 0, 0.14, 0.17);
    }
  }
  function x6(i, e, t, n, s, r) {
    let o = Math.min(e, t, roadW - e, r - t) < 3, a = s === "fjord" || s === "ridge", f = s === "caldera", c = s === "oasis", d = bn(Wl[s][3]).multiplyScalar(0.84 + n() * 0.26), l = (1 + _n(e * 0.52, t * 0.52) * 0.49 + n() * 0.48) * (o ? 0.9 : a ? 1.7 : 1.31);
    if (s === "river") {
      let h = _n(e * 0.9, t * 0.85) * 0.27 + 0.2, p = d.clone().lerp(bn(7566702), 0.31);
      i.mesh(Es, e - 0.03, -0.09, t, 0.96, l * 0.95, 0.77, p, 0.11, h, 0.2, 0.12, 0.15), i.mesh(Es, e + 0.25, l * 0.18, t + 0.2, 0.68, l * 0.24, 0.51, p.clone().multiplyScalar(0.77), 0.1, h, 0.2, 0.12, 0.13), i.mesh(Es, e + 0.29, -0.025, t - 0.22, 0.52, l * 0.28, 0.43, 7960172, 0.08, h + 0.23, 0.16);
      return;
    }
    if (f || c) {
      let h = c ? 13730116 : 3157558;
      i.mesh(tr, e, l * 0.4, t, 0.857, l, 0.757, h, 0.09, n(), -0.07, 0.24, 0.072), i.mesh(tr, e, l * 0.85, t, 0.69, l * 0.36, 0.64, d, -0.06, n(), 0.05, 0.18, 0.127), i.mesh(Vn, e + 0.39, 0.14, t - 0.29, 0.53, l * 0.46, 0.57, d, 0.05, n(), 0, 0.19, 0.15);
    } else i.mesh(Es, e, -0.15, t, 0.92, l, 0.89, d, n() * 0.27, n(), 0, 0.17, 0.139), i.mesh(Vn, e + 0.37, 0.02, t - 0.22, 0.71, l * 0.74, 0.86, d.clone().multiplyScalar(0.82), 0.13, n(), 0.22, 0.15, 0.17), a && l > 1.7 && i.mesh(Vn, e, l * 0.744, t, 0.579, l * 0.26, 0.62, 14674920, 0.06, n(), 0.08, 0.11, 0.16);
  }
  function b6(i, e, t, n, s, r) {
    let { map: o, seed: a } = i.options, { height: f = roadW } = i, c = ji(a + 888), [, , , , d, u] = Wl[o], l = [], h = o === "fjord", p = o === "oasis", A = o === "bloom", m = o === "ridge" ? Y3(i.grid, 3) : null, x = 16, W = woField(i, e, t);
    for (let b = 0; b < roadW; b += x) for (let w = 0; w < f; w += x) {
      let y = new Er(c), g = new Er(c), T = W ? 0 : p ? 510 : h ? 455 : 1150;
      for (let v = 0; v < T; v++) {
        let S = b + c() * x, I = w + c() * x, P = Le(S, I);
        if (i.grid[P] || i.nav.occ[P]?.type === "building") continue;
        let k = e(S, I), L = c();
        if (k > 0.39 || k > 0.2 && L > 0.16) continue;
        let F = _n(S * 0.83, I * 0.83);
        if (F < -0.21 && c() > 0.17) continue;
        if (L < 0.072) {
          let X = L < 0.015 ? 0.093 + c() * 0.081 : 0.038 + c() * 0.05;
          y.mesh(Vn, S, 0.015, I, X, 0.68 * X, X * 0.81, Wl[o][3], c(), c(), 0, 0.22, 0.17);
          continue;
        }
        let D = F > 0.04 && L > (A ? 0.73 : 0.852), U = d[L < 0.51 ? 0 : 1], H = u[Math.floor(c() * u.length)], q = D ? 6 : 3, Y = 0.07 + F * 0.15;
        for (let X = 0; X < q; X++) {
          let se = c() * ks, le = 0.007 + c() * 0.013, ye = Math.cos(se) * le, Pe = Math.sin(se) * le, _ = S + (c() - 0.5) * 0.37, re = I + (c() - 0.5) * 0.36, Ce = _ + 3 * Pe + Y*.76, me = re - 3 * ye, Ae = 0.062 + c() * (D ? 0.23 : 0.155);
          if(X===0||D){
            for(let j of [-1,1]){
              const x0=_+j*Pe*1.5,z0=re-j*ye*1.5
              y.tri([x0-ye,.003,z0-Pe],[x0+ye,.003,z0+Pe],[Ce+j*Pe*5,Ae*(1+j*.22),me-j*ye*5],U,1.2)
            }
          }
          if (y.tri([_ - ye, 3e-3, re - Pe], [_ + ye, 3e-3, re + Pe], [Ce, Ae, me], U, 1.47), D && X % 2 === 0) {
            let ne = 0.025 + c() * 0.024;
            y.tri([Ce - ne, Ae, me - 0.024], [Ce + ne, Ae + 0.024, me + 0.024], [Ce, Ae + 0.043, me - 0.027], H, 1.79), y.tri([Ce - ne * 0.76, Ae + 0.029, me + 0.019], [Ce + ne, Ae, me - 0.031], [Ce, Ae + 0.068, me + 0.067], H, 1.63), y.tri([Ce - 0.028, Ae + 0.037, me], [Ce + 0.033, Ae + 0.052, me], [Ce, Ae + 0.07, me + 0.043], 16761150, 2);
          }
        }
      }
      for (let v = b + 0.5; v < b + x; v++) for (let S = w + 0.5; S < w + x; S++) {
        let I = i.grid[Le(v, S)];
        if (I === 3) {
          if (woCrag(v, S, m && S > 6 && S < f - 6 && v > 2 && v < 126 ? m : null)) continue;
          m && S > 6 && S < f - 6 && v > 2 && v < 126 ? g6(g, v, S, c, m) : x6(g, v, S, c, o, f);
          continue;
        }
        if (!t || I === 2 || Math.abs(t(v, S)) > 1.52) continue;
        let P = o === "river" && Math.abs(S - f / 2) < 14;
        if (!(P && Da.some((k) => Math.abs(v - k) < 2.15))) for (let k = 0; k < 5; k++) {
          let L = v + c() - 0.5, F = S + c() - 0.5, D = t(L, F);
          if (!(D < -0.63 || D > 0.48 || e(L, F) > 0.33) && (woShore(g, L, F, D, o === "river" && !P ? "mere" : o, c), P && D > -0.11 && D < 0.46 && !i.nav.occ[Le(L, F)] && _n(L * 0.33, F * 0.53) > 0.04)) {
            if (W) { woPebble(L, F, D); continue; }
            let U = ji(a + v * 497 + S * 3131 + k * 7027), H = 0.048 + U() ** 2 * 0.15, q = [7106673, 8749169, 10261376][U() * 3 | 0], Y = g.rand;
            g.rand = U, g.mesh(Es, L, -0.015, F, H * 1.58, H * 0.6, H, q, 0.11, U() * ks, 0.1), g.rand = Y;
          }
        }
      }
      for (let v of [g, y]) {
        if (!v.xyz.length) continue;
        let S = new ci(v.geometry(v === y), v === y ? r : s);
        S.receiveShadow = true, S.castShadow = v === g, v === y && l.push(S), n.add(S);
      }
    }
    if (o === "river") {
      let b = new Er(c);
      for (let y of Da) m6(b, y, Hn(y, f), c);
      let w = new ci(b.geometry(), s);
      w.castShadow = w.receiveShadow = true, n.add(w);
    }
    return l;
  }
  function y6(i, e, t) {
    let { map: n, seed: s } = i.options, { height: r = 128 } = i, o = ji(s + 6473), a = n === "fjord" || n === "ridge", f = n === "woods" || n === "bloom", c = n === "woods" ? 16756033 : n === "bloom" ? 16765663 : a ? 15858175 : 16771505, d = (a ? 2800 : f ? 1520 : 560) * r / 128, u = new li(), l = [];
    for (let p = 0; p < d; p++) l.push(o() * roadW, o(), o() * r);
    u.setAttribute("position", new qt(l, 3));
    let h = new Qn({ transparent: true, depthWrite: false, uniforms: { clock: e, mist: { value: t }, tint: { value: bn(c) }, leaf: { value: f ? 1 : 0 } }, vertexShader: `
      uniform float clock,leaf;
      uniform sampler2D mist;
      varying float visibility,angle;
      void main(){
        float phase=position.y*37.;
        float cycle=fract(position.y+clock*(.092+.03*sin(phase)));
        vec3 p=position;
        p.x+=cycle*3.+sin(clock*1.6+phase)*.28;
        p.z+=cos(clock*1.2+phase)*.31;
        p.y=4.*(1.-cycle)+.11*sin(phase+clock*3.);
        angle=phase+clock*2.3;
        visibility=texture2D(mist,p.xz/vec2(textureSize(mist,0))).r*sin(cycle*3.14159);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp((27.+leaf*12.+7.*sin(phase))*projectionMatrix[1][1],1.,6.);
      }`, fragmentShader: `
      uniform vec3 tint;uniform float leaf;
      varying float visibility,angle;
      void main(){
        vec2 p=gl_PointCoord-.5;
        p.x*=1.+leaf*abs(sin(angle))*1.18;
        float alpha=(1.-smoothstep(.21,.49,length(p)))*visibility*visibility;
        gl_FragColor=vec4(tint,alpha*.81);
        #include <colorspace_fragment>
      }` });
    return new Oc(u, h);
  }
  function v6(i) {
    let { widthSegments: e, heightSegments: t } = i.parameters, n = e + 1, s = i.attributes.normal, r = [], o = (a) => s.getY(a) === 1 && s.getY(a + n) === 1;
    for (let a = 0; a < t; a++) {
      let f = a * n + e;
      for (let c = a * n; c < f; ) {
        let d = c + 1;
        if (o(c)) for (; d < f && o(d) && o(d + 1); ) d++;
        r.push(c, c + n, d, c + n, d + n, d), c = d;
      }
    }
    i.setIndex(r);
  }
  var g0 = class {
    constructor(e, t) {
      this.game = e, this.scene = t, this.groups = [], this.wind = { value: 0 };
      let { height: n = roadW } = e, s = Y3(e.grid, 1), r = e.options.map === "river" ? (y, g) => Math.abs(g - n / 2) < 14 ? Math.abs(g - Hn(y, n)) - 1.62 : s?.(y, g) ?? 10 : s, { tex: o, path: a, base: f } = a6(e, r);
      this.map = f, this.shroud = new ns(new Uint8Array(roadW * n), roadW, n, No, On), this.blur = new Uint8Array(roadW * n), this.shroud.minFilter = this.shroud.magFilter = Ji, this.fog(true);
      let c = this.tint(new Ms({ vertexColors: true, side: pn })), d = new jn(roadW, n, r ? roadW*2 : 1, r ? n * 2 : 1);
      if (d.rotateX(-Math.PI / 2), d.translate(roadW / 2, 0, n / 2), r) {
        let y = d.attributes.position;
        for (let g = 0; g < y.count; g++) {
          let T = y.getX(g), v = y.getZ(g), S = r(T, v);
          y.setY(g, -0.43 * Ie((0.108 - S) / 0.58, 0, 1));
        }
        d.computeVertexNormals(), v6(d), this.surface = p6(e, r, this.shroud), e.options.map === "river" && (this.water = this.surface), t.add(this.surface);
      }
      let u = new ci(d, this.tint(new Ms({ map: o })));
      u.material.defines = { TERRAIN: 1 }, e.options.map === "oasis" && (u.material.defines.SAND = 1), u.receiveShadow = true, t.add(u), this.ground = u;
      let l = new Ki(f6(), c, bc);
      l.castShadow = l.receiveShadow = true, l.frustumCulled = false, l.count = 0;
      let h = new Ki(new jn(1, 1).rotateX(-Math.PI / 2), this.tint(new Ms({ map: h6(e.options.map), transparent: true, depthWrite: false })), 950);
      h.frustumCulled = false, h.receiveShadow = true, h.count = 0, h.renderOrder = 0;
      let p = this.foundations = new Ki(d6(), c, Math.max(1, e.sites?.length || 0));
      p.castShadow = p.receiveShadow = true, p.frustumCulled = false, p.count = 0, t.add(p), this.rubble = l, this.yards = h, t.add(l, h);
      let A = this.tint(new Ms({ vertexColors: true, side: pn }));
      A.color.setRGB(.94, 1.24, 1.41), A.defines = { WIND_GRASS: 1 }, this.grass = b6(e, a, r, t, c, A);
      let m = y6(e, this.wind, this.shroud);
      t.add(m), this.grass.push(m), u6(t, e, r, c);
      let x = /* @__PURE__ */ new Map(), b = ql(), w = this.tint(new ln({ map: b, color: 2170893, depthWrite: false, transparent: true, opacity: 0.54 }));
      for (let y of woPlant(this, e, t) || e.nodes) {
        let g = ji(y.id * 467 + e.options.seed + 87), T = y.kind === "wood" ? y.id % 17 : y.id % 3, v = y.kind + T;
        if (!x.has(v)) {
          let I = (P) => y.kind === "wood" ? l6(T, e.options.map, P) : c6(y.kind, T, P, e.options.map === "river");
          x.set(v, { items: [], near: I(false), far: I(true) });
        }
        let S = y.kind === "wood" ? 0.77 + g() * 0.46 : 0.82 + g() * 0.29;
        x.get(v).items.push({ node: y, scale: S, angle: g() * ks });
      }
      for (let y of x.values()) {
        let g = [y.near, y.far].map((T, i) => new Ki(T, lnTreePaint(this, c, i), y.items.length));
        for (let T of g) T.castShadow = T.receiveShadow = true, t.add(T);
        this.groups.push({ items: y.items, meshes: g });
      }
      this.nodeShade = new Ki(new jn(1, 1).rotateX(-Math.PI / 2), w, e.nodes.length), this.nodeShade.renderOrder = 1, t.add(this.nodeShade), this.refresh();
    }
    tint(e) {
      let t = this.shroud, n = this.wind;
      return e.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, lnU()), s.uniforms.meadow = {value:meadowRelief}, s.uniforms.mapVision = { value: t }, s.uniforms.groveTime = n, s.uniforms.lnFade = e.lnFade ??= { value: 0 }, s.uniforms.fieldTexture = { value: m0 }, s.vertexShader = `uniform sampler2D lnScar; varying vec2 mapXZ; varying float elevation,lnTree,lnShy; uniform float groveTime,lnBlade; uniform sampler2D lnPatch,lnVeil; uniform vec4 lnPatchBox; uniform vec3 lnEye;
` + s.vertexShader.replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n#ifdef WIND_GRASS\nobjectNormal=normalize(objectNormal*.22+vec3(0.,1.,0.));\n#endif").replace("#include <project_vertex>", `
        lnTree=lnShy=0.;
        #ifdef USE_INSTANCING
          lnTree=1.;
          ${lnTreeShy()}
          // Gusts cross the map as slow waves.
          float stemHeight=max(0.,transformed.y-.62);
          float gust=.55+.75*(.5+.5*sin(groveTime*.55-instanceMatrix[3].x*.085+instanceMatrix[3].z*.05))*(.5+.5*sin(groveTime*.23+instanceMatrix[3].z*.061));
          float sway=sin(groveTime*1.52+instanceMatrix[3].x*.46+instanceMatrix[3].z*.73)*.6+.5+.25*sin(groveTime*3.7+transformed.y*2.+instanceMatrix[3].x);
          transformed.xz+=vec2(sway*.036,.016*cos(groveTime*2.12+instanceMatrix[3].x))*stemHeight*gust;
        #endif
        #ifdef WIND_GRASS
          // Trodden grass lies flat.
          transformed.y*=lnBlade*(1.-.86*smoothstep(.10,.42,texture2D(lnScar,transformed.xz/vec2(textureSize(lnVeil,0))).g));
          transformed.x+=.217*transformed.y*sin(groveTime*2.2+transformed.x*1.16+transformed.z*.64);
        #endif
        vec4 wp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          wp=instanceMatrix*wp;
        #endif
        mapXZ=(modelMatrix*wp).xz;
        elevation=wp.y;
        #include <project_vertex>
${lnHidden()}
      `), s.fragmentShader = `varying vec2 mapXZ; varying float elevation,lnTree,lnShy; uniform sampler2D mapVision,fieldTexture,meadow,lnScar; uniform vec3 lnMud; uniform float lnFade; uniform sampler2D lnPatch; uniform vec4 lnPatchBox; float lnGlow=0.;
${lnCommon()}
` + s.fragmentShader.replace("#include <normal_fragment_maps>", `
          #include <normal_fragment_maps>
${lnTurf()}          `).replace("#include <opaque_fragment>", `
        #if defined(LAMBERT) && defined(USE_COLOR) && !defined(WIND_GRASS)
          vec3 pigment=diffuseColor.rgb;
          vec4 fleck=texture2D(fieldTexture,(mapXZ+elevation*vec2(.73,1.19))*.09);
          float leaf=smoothstep(.37,1.1,elevation)*smoothstep(-.05,.09,pigment.g-pigment.b);
          float rimLight=pow(max(0.,1.-abs(normal.z)),2.);
          vec2 rockUV=mapXZ+elevation*vec2(.48,.61);
          vec4 grit=texture2D(meadow,rockUV*.45);
          float strata=dot(mapXZ,vec2(7.,-8.))+elevation*46.+fleck.b*17.+grit.a*3.;
          float seam=smoothstep(.64,.97,sin(strata))*(1.-smoothstep(.6,3.,fwidth(strata)));
          float mineral=1.-smoothstep(.012,.07,pigment.g-pigment.r);
          float ore=smoothstep(.4,.76,pigment.r)*smoothstep(.13,.35,pigment.g-pigment.b);
          outgoingLight*=.98+.31*(fleck.a-.5)+.23*(fleck.b-.5)+mix((grit.b-.45)*.46,(grit.a-.5)*1.62-seam*.17,mineral);
          outgoingLight+=ore*vec3(1.,.67,.18)*(.18+.73*pow(max(0.,dot(normal,vec3(-.32,.58,.74))),12.));
          outgoingLight+=pigment*(.08+.27*rimLight)*leaf*vec3(1.,.75,.43);
          outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.25,.65,.10))),.13*leaf);
          outgoingLight*=mix(vec3(.66,.73,.79),vec3(1.),smoothstep(.01,.52,elevation));
        #endif
${lnFinish()}
        #include <opaque_fragment>
      `);
      }, e;
    }
    fog(e = false) {
      let t = this.game;
      if (!e && this.lastVision === Math.floor(t.ticks / 5)) return;
      this.lastVision = Math.floor(t.ticks / 5);
      let n = this.shroud.image.data;
      for (let s = 0; s < n.length; s++) n[s] = t.visible[s] ? 255 : t.explored[s] ? 82 : 20;
      for (let s = 0; s < 3; s++) {
        let r = this.blur;
        r.set(n);
        for (let o = (roadW+1); o < n.length - roadW - 1; o++) o % roadW === 0 || o % roadW === (roadW-1) || (n[o] = 4 * r[o] + r[o - 1] + r[o + 1] + r[o + roadW] + r[o - roadW] >> 3);
      }
      this.shroud.needsUpdate = true, lnFogStep(this, e);
    }
    refresh(e) {
      if (e) return tfRefresh(this, e);
      let t = 0, n = e ? new St().multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse) : null, s = e ? 3.5 / e.top : 0, r = e && e.top > (this.quality === 0 ? 5.8 : this.quality === 2 ? 17 : 13) ? 1 : 0;
      r = lnLevel(this, e, r);
      for (let o of this.groups) {
        let far=r
        let a = o.meshes[far];
        a.visible = true, o.meshes[1 - far].visible = false;
        let f = 0;
        for (let { node: c, scale: d, angle: u } of o.items) {
          if (!c.amount || n && (xn.set(c.x, 1, c.z).applyMatrix4(n), Math.abs(xn.x) > 1 + s || Math.abs(xn.y) > 1 + s)) continue;
          gn.makeRotationY(u), gn.scale(xn.set(d, d, d)), gn.setPosition(c.x, 0, c.z), gn.elements[4] = c.kind === "wood" ? 1e-4 : -1e-4, a.setMatrixAt(f++, gn);
          let l = c.kind === "wood" ? 2.69 : 2.12;
          gn.makeScale(l * d, 1, l * d), gn.setPosition(c.x, 8e-3, c.z), this.nodeShade.setMatrixAt(t++, gn);
        }
        a.count = f, a.instanceMatrix.needsUpdate = true, a.boundingSphere = null, lnTwin(this, o, far, f);
      }
      this.nodeShade.count = t, this.nodeShade.instanceMatrix.needsUpdate = true, this.nodeShade.boundingSphere = null, this.version = this.game.version;
    }
    towns(e, t) {
      let { game: n, yards: s, rubble: r } = this, o = (d) => n.seen(d) ? (xn.set(d.x, 0, d.z).applyMatrix4(t.matrixWorldInverse), Math.abs(xn.x) < t.right + 6 && Math.abs(xn.y) < t.top + 6) : false, a = 0, f = 0;
      for (let d of n.buildings) {
        if (d.original || d.size < 2 || d.kind === "farm" || a >= s.instanceMatrix.count || !o(d)) continue;
        let u = d.size + 2.43;
        gn.makeScale(u, 1, u), gn.setPosition(d.x, 6e-3, d.z), s.setMatrixAt(a++, gn);
      }
      for (let d of n.ruins) {
        if (!o(d)) continue;
        let u = Math.max(0, e - d.at), l = Math.min(1, u * 1.58, (xc - u) / 13);
        l <= 0 || (gn.makeRotationY(d.id * 1.28), gn.scale(xn.set(d.size, d.size * l, d.size)), gn.setPosition(d.x, 4e-3, d.z), r.setMatrixAt(f++, gn));
      }
      let c = this.foundations;
      c.count = 0;
      for (let d of n.sites || []) {
        if (d.rebuild <= e) continue;
        let u = Ie((e - d.rebuild + Za - 0.44) * 1.9, 0, 1);
        u && (gn.makeScale(d.size, d.size * u, d.size), gn.setPosition(d.x, 9e-3, d.z), c.setMatrixAt(c.count++, gn));
      }
      c.count && (c.instanceMatrix.needsUpdate = true), s.count = a, r.count = f, a && (s.instanceMatrix.needsUpdate = true), f && (r.instanceMatrix.needsUpdate = true);
    }
    update(e, t, n = 1) {
      this.quality !== n && (this.quality = n, this.cameraChanged = true), t && this.towns(e, t), this.wind.value = e, this.fog(), lnFrame(this, t, e), (this.game.version !== this.version || this.cameraChanged) && (this.refresh(t), this.cameraChanged = false), this.surface && (this.surface.material.uniforms.clock.value = e);
    }
  };
  var Mf = class {
    constructor(e, t = e) {
      this.target = new Rn(e, t, { samples: 4 }), this.target.texture.colorSpace = Sn, this.canvas = document.createElement("canvas"), this.canvas.width = e, this.canvas.height = t, this.ctx = this.canvas.getContext("2d"), this.data = this.ctx.createImageData(e, t), this.bytes = new Uint8Array(e * t * 4);
    }
    render(e, t, n) {
      let s = e.getRenderTarget(), r = e.getClearColor(new et()), o = e.getClearAlpha(), { width: a, height: f } = this.target;
      e.setRenderTarget(this.target), e.setClearColor(0, 0), e.render(t, n), e.readRenderTargetPixels(this.target, 0, 0, a, f, this.bytes), e.setRenderTarget(s), e.setClearColor(r, o);
      let c = a * 4;
      for (let d = 0; d < f; d++) this.data.data.set(this.bytes.subarray(c * d, c * (d + 1)), c * (f - d - 1));
      return this.ctx.putImageData(this.data, 0, 0), this.canvas;
    }
  }, x0 = class {
    constructor(e) {
      this.surface = new Mf(1320, 462), this.scene = new Po(), this.camera = new gr(-4, 4, 1.4, -1.4, 0.1, 60);
      let t = e(this.scene, 1.09);
      t.castShadow = true, Object.assign(t.shadow.camera, { top: 4, bottom: -4, left: -4.5, right: 4.5 }), t.shadow.mapSize.set(1024, 1024), t.shadow.radius = 2, t.shadow.normalBias = 9e-3, t.shadow.bias = -9e-5;
      let n = new Ks(16765069, 2.26);
      n.position.set(1, 6, -6), this.scene.add(n);
      let s = new zn(), r = (f, c, d, u) => {
        let l = new ci(new Qr(f, f, c, 64), new Qc({ color: u, roughness: 0.86 }));
        l.position.y = d, l.receiveShadow = true, s.add(l);
      };
      r(0.921, 0.088, -0.12, 3425092), r(0.919, 0.019, -0.07, 12622156), r(0.909, 0.06, -0.035, 3753031), r(0.89, 0.011, -9e-3, 12755562), r(0.881, 0.012, -7e-3, 6449508), r(0.816, 9e-3, -4e-3, 7502188);
      let o = new ci(new jn(1.68, 1.57), new ln({ map: ql(), transparent: true, color: 1511177, opacity: 0.62, depthWrite: false }));
      o.rotation.x = -Math.PI / 2, o.position.y = 4e-3, s.add(o);
      for (let f = 0; f < 4; f++) {
        let c = s.clone();
        c.position.x = 2 * f - 3, this.scene.add(c);
      }
      this.models = [];
      let a = this.surface.canvas;
      a.setAttribute("aria-label", "Four field kits. Drag to turn and tilt the models."), a.onpointerdown = (f) => {
        a.setPointerCapture(f.pointerId), this.drag = { x: f.clientX, y: f.clientY, angle: this.angle, pitch: this.pitch };
      }, a.onpointermove = (f) => {
        this.drag && (this.angle = this.drag.angle + 12 * (f.clientX - this.drag.x) / a.clientWidth, this.pitch = Ie(this.drag.pitch + 3 * (f.clientY - this.drag.y) / a.clientHeight, 0.09, 1.22), this.moved = true);
      }, a.onlostpointercapture = () => {
        this.drag = null;
      };
    }
    mount(e, t, n, s = false) {
      this.compare = s, this.surface.canvas.setAttribute("aria-label", s ? "Four of eight realms. Drag to rotate the models." : "Four field kits. Drag to rotate the models."), this.kind = t, this.team = n, this.angle = -0.82, this.pitch = 0.32, this.drag = null, this.mode = "", this.play("idle"), e.appendChild(this.surface.canvas);
    }
    spawn() {
      for (let s of this.models) this.scene.remove(s);
      this.models = [];
      let e = new ie(), t = this.team, n = this.compare && Of(this.kind, this.compare);
      for (let s = 0; s < 4; s++) {
        let r = n ? n[s].realm : t.faction, o = n ? n[s].kind : this.kind, a = knLoosen(ya(o, r, Ui[t.id], t.age, this.compare ? 0 : s), 1 + t.id);
        a.userData.unitKind = o, a.userData.motion = { locomotion: 0, attack: null, hit: 0, guard: 0, distance: this.compare ? 0 : s * 0.118, pause: this.compare ? 0 : s * 0.055 }, a.traverse((c) => {
          c.isMesh && (c.castShadow = c.receiveShadow = true);
        });
        let f = new an().setFromObject(a, true);
        e.max(f.getSize(new ie())), this.models.push(a), a.position.x = s * 2 - 3, this.scene.add(a);
      }
      this.height = e.y, this.scale = Math.min(1.99 / e.y, 1.73 / e.z, 1.83 / e.x, te[this.kind].mounted ? 1.42 : 2.42);
    }
    play(e) {
      (!this.mode || this.mode === "fall") && (this.spawn(), this.elapsed = 0), this.mode = e, this.clock = 0, this.moved = true, this.last = -1;
    }
    draw(e, t) {
      this.clock += t, this.elapsed += t;
      let n = this.clock, s = this.mode === "fall";
      if (!this.moved && (n - this.last < 1 / 65 || s && this.last > 2.3)) return;
      let r = Math.min(0.1, this.last < 0 ? n : n - this.last);
      this.last = n, this.moved = false;
      let o = s ? Math.min(1, n * 1.22) : 0, a = o * o * (3 - 2 * o), f = Ie(this.pitch + 0.28 * a, 0.09, 1.3), c = this.scale * (1 - 0.22 * a), d = this.height * c * (0.48 - 0.29 * a) * Math.cos(f);
      this.camera.position.set(0, 10 * Math.sin(f) + d, 10 * Math.cos(f)), this.camera.lookAt(0, d, 0);
      for (let [u, l] of this.models.entries()) {
        l.rotation.y = this.angle, l.scale.setScalar(c);
        let h = te[l.userData.unitKind];
        if (s) h0(l, Math.max(0, n - u * 0.1) / Rm(h, this.compare ? 0 : u), this.compare ? 0 : u);
        else {
          let p = l.userData.motion, A = this.mode === "walk" ? 1 : 0;
          p.locomotion += (A - p.locomotion) * (1 - Math.exp(-r * 13)), p.distance += p.locomotion * r * Math.min(h.speed * 0.79, h.mounted ? 2.55 : 1.62);
          let m = ja(h.key) / zi;
          p.attack != null ? (p.attack += r / m, p.attack >= 1 && (p.pause = h.interval - p.attack * m, p.attack = null)) : this.mode === "attack" ? (p.pause -= r, p.pause <= 0 && (p.attack = Math.min(1, -p.pause / m))) : p.pause = this.compare ? 0 : u * 0.055, to(l, this.mode, this.elapsed + u * 0.59, p.distance, 0, false, false, 0, p);
        }
      }
      this.surface.render(e, this.scene, this.camera);
    }
  };