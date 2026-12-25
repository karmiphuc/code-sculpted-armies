  // ===== The wardrobe: shared suits, small pieces, and the list of what one soldier wears =====
  // Eight realm books (04xr-*.js) say who wears what. knLook(c, seed) turns a book entry into a list of pieces. Every piece has a
  // key; all soldiers with the same key share one shape, which is cut when it is first seen. The shader adds the army's dye,
  // the tone of the skin and the age of the cloth, so a book needs few shapes. How to add things: docs/WARDROBE.md.
  // Colours of this file on top of knPot: gilt scales, cloth of gold, the purple of emperors, English madder
  Object.assign(knPot, { gilt: 0xe0ae4c, latten: 0xc79a48, purple: 0x54285e, madder: 0x842a1c });
  var knBooks = {}, knFaults = [];
  // A mistake in the wardrobe is said once and kept in a list. node tools/look/wardrobe.mjs cuts every piece and fails on the list.
  function knFault(text, error) { knFaults.includes(text) || (knFaults.push(text), console.error("wardrobe: " + text, error || "")); }
  function knDress(realm, book) {
    knBooks[realm] = book;
    for (const kind of Ht[realm]?.roster || []) J4.has(kind) || book.kit[kind] || knFault(realm + " has no entry for " + kind);
    for (const kind in book.kit) te[kind] || knFault(realm + " dresses an unknown " + kind), typeof book.kit[kind].suit === "function" || knFault(realm + "/" + kind + " has no suit");
  }
  // A guest from another land wears what his own kind wears there
  function knEntry(realm, kind) {
    const own = knBooks[realm]?.kit[kind];
    if (own) return own;
    for (const k in knBooks) if (knBooks[k].kit[kind]) return knBooks[k].kit[kind];
    return knFault("nobody dresses " + kind), knBooks.vale.kit.militia;
  }
  var knPick = (i, ...list) => list[i % list.length];

  // ----- People: skin, hair and beard of a land. The shader varies the tone from man to man. -----
  function knPeople(c, r) {
    const q = knBooks[c.faction]?.people || knBooks.vale.people, hair = q.hair[Math.floor(r() * q.hair.length)], beard = q.beard[Math.floor(r() * q.beard.length)];
    return { skin: q.skin, hair, beard, tone: hair.toString(36) + beard };
  }

  // ----- Hats. A hat is a builder and what it leaves of the hair: "all" (a bare head), "rim" (hair below the rim) or "none". -----
  // by: "v" when the builder reads o.v. plume: 1 when it has a crest of its own, so rank adds none.
  function knHat(build, hair = "none", { by = "", plume = 0 } = {}) { return { build, hair, by, plume }; }
  var knHats = {
    bare: () => knHat(null, "all"),
    hood: (mat, hex, dye, q) => knHat((p) => knHood(p, mat, hex, dye, q)),
    cap: (mat, hex, dye, q) => knHat((p) => knCap(p, mat, hex, dye, q), "rim", { plume: q?.feather ? 1 : 0 }),
    straw: (q) => knHat((p) => knStrawHat(p, q), "rim"),
    kettle: (q) => knHat((p) => knKettle(p, q), "rim"),
    kettleMail: (q) => knHat((p) => (knCoif(p, q?.mail), knKettle(p, q))),
    coif: (hex) => knHat((p) => knCoif(p, hex)),
    nasal: (q) => knHat((p) => knNasal(p, q), "rim", { plume: q?.wings ? 1 : 0 }),
    nasalMail: (q) => knHat((p) => (knCoif(p, q?.mail), knNasal(p, q)), "none", { plume: q?.wings ? 1 : 0 }),
    sallet: (q) => knHat((p) => knSallet(p, q), "none", { plume: q?.plume ? 1 : 0 }),
    bascinet: (q) => knHat((p) => knBascinet(p, q), "none", { plume: q?.plume ? 1 : 0 }),
    great: (q) => knHat((p) => knGreatHelm(p, q), "none", { plume: 1 }),
  };

  // ----- Suits. The first layer of a man: suit: (v, o) => [name, options]. -----
  // Off: how far each layer stands from the body. Layers must not meet.
  // Plates press the cloth beneath them flat: how thick a sleeve is that goes under them, below the elbow or all the way
  var knPressed = (off, all) => (t) => knMix(off, 1.1, all ? knSmooth(0.05, 0.3, t) : knSmooth(0.85, 1.15, t)) - 1.6 * knSmooth(0.34, 0.14, t); // thinnest under the shoulder plate
  var knSuit = {
    // A plain man in shirt, hose and tunic
    tunic(p, o) {
      const { mat = "wool", hex = 1, dye = 1, hem = 66, sleeve = null, hose = knPot.brown, boot = knPot.boot, belt = knPot.leather, wraps = 0, pouch = 1, high = 1.5, flare = 6, long = 1.88 } = o;
      knHose(p, "wool", hose, hose === 1 ? 1 : 0), wraps && knWraps(p, wraps), knFeet(p, boot, { high }), knSkinArms(p, { skin: o.skin }, Math.min(1.5, long - 0.2));
      const s = sleeve || [mat, hex, dye];
      p.use(...s), knSleeves(p, ...s, 1.0, { to: long, folds: 0.6, bag: 0.7, cuff: sleeve ? null : ["linen", knPot.cream, 0] });
      p.use(mat, hex, dye), knCoat(p, { hem, off: 1.4, flare, folds: 1, blouse: 1.4, seed: o.v }), belt && knBelt(p, { hex: belt, off: 2.4, pouch });
    },
    gambeson(p, o) {
      const { hex = knPot.linen, dye = 0, hem = 64, arm = null, hose = knPot.brown, boot = knPot.boot, belt = knPot.leather, tabard = 0, knees = 0 } = o;
      knHose(p, "wool", hose), knFeet(p, boot, { high: 1.36 }), knees && xe.forEach((k) => knGreaves(p, k, { thigh: 0, shin: knees > 1, foot: 0 }));
      const s = arm || ["quilt", hex, dye];
      p.use(...s), knSleeves(p, ...s, 2.0, { to: 1.92, folds: 0.35, bag: 0.4 });
      p.use("quilt", hex, dye), knCoat(p, { hem, off: 2.0, flare: tabard ? 4 : 5, folds: tabard ? 0.1 : 0.4, blouse: 0.8, seed: o.v }), p.loft([[148, 11.8, 8.2, 9.4, -1.4], [153, 9.0, 8.8, 9.4, -0.8], [156.4, 8.6, 8.6, 9.2, -0.4]], { seg: 13, thick: 0.7 });
      tabard && knTabard(p, o, tabard), belt && knBelt(p, { hex: belt, off: tabard ? 4.4 : 3.2, pouch: o.v !== 1 });
    },
    mail(p, o) {
      const { hex = knPot.mail, hem = 66, hose = knPot.brown, boot = knPot.boot, surcoat = 1, sleeves = 1.9, plate = 0, trim = null, under = knPot.leather, udye = under === 1 ? 1 : 0, skirt = 0 } = o;
      knHose(p, o.chausses ? "mail" : "wool", o.chausses ? knPot.mail : hose, 0, 0.8, { folds: 0.2 }), knFeet(p, boot, { high: 1.55 });
      skirt && (p.use("wool", under, udye), knCoat(p, { hem: hem - skirt, top: 126, off: 0.4, flare: 5.4, under: hem, folds: 0.8, seed: o.v }));
      p.use("quilt", under, udye), knSleeves(p, "quilt", under, udye, 0.9, { from: 0.9, to: 1.93, folds: 0.3 }), p.use("mail", hex), knSleeves(p, "mail", hex, 0, plate ? knPressed(2.2, plate > 1) : (t) => 2.0 + 0.7 * t * (sleeves < 1.5 ? 1 : 0), { to: sleeves, folds: plate ? 0.15 : 0.3, bag: plate ? 0 : 0.5 });
      p.use("mail", hex), knCoat(p, { hem, off: 1.7, flare: surcoat ? 3.6 : 5, folds: surcoat ? 0.12 : 0.6, blouse: 1.2, seed: o.v });
      plate && xe.forEach((k) => { knArmour(p, k, { upper: plate > 1, hand: plate > 0, trim }), knGreaves(p, k, { thigh: plate > 1, foot: plate > 1, trim }); });
      surcoat && knTabard(p, o, surcoat), knBelt(p, { off: surcoat ? 4.4 : 2.9, pouch: 0, metal: trim || knPot.brass });
    },
    brig(p, o) {
      const { hem = 82, dye = 1, hex = 1, trim = null, mail = 1 } = o;
      knHose(p, "wool", o.hose || knPot.slate), knFeet(p, o.boot || knPot.boot, { high: 1.5 });
      mail && (p.use("mail", knPot.mail), knCoat(p, { hem: 62, top: 112, off: 1.7, flare: 4.6, folds: 0.6, seed: o.v, under: hem }));
      knSleeves(p, mail ? "mail" : "quilt", mail ? knPot.mail : knPot.linen, 0, 1.8, { to: mail ? 1.3 : 1.92, folds: 0.3 }), mail && knSleeves(p, "quilt", knPot.leather, 0, 1.2, { from: 1.1, to: 1.93 });
      p.use("brig", hex, dye), knCoat(p, { hem, off: 3.2, flare: 2.6, folds: 0.16, square: 2.4, seed: o.v }), knGirdle(p, hem - 0.6, hem + 1.6, 6.3, { hem, belt: 106 });
      xe.forEach((k) => { knArmour(p, k, { upper: 0, trim }), knPauldron(p, k, { s: 0.94, lames: 2, trim }), knGreaves(p, k, { trim, foot: 0 }); });
      o.surcoat && knTabard(p, o, o.surcoat), knBelt(p, { off: o.surcoat ? 5.4 : 4.0, pouch: 0, metal: trim || knPot.brass });
    },
    // Half armour: breastplate over a dyed coat
    half(p, o) {
      const { coat = ["quilt", 1, 1], hem = 66, trim = null, legs = 1, arms = 1, hex = knPot.steel, lames = 3, tassets = 1 } = o;
      knHose(p, "wool", o.hose || knPot.brown), knFeet(p, o.boot || knPot.boot, { high: 1.45 });
      p.use(...coat), arms ? knSleeves(p, ...coat, knPressed(2.1, arms > 1), { to: 1.92, folds: 0.25 }) : knSleeves(p, ...coat, 1.8, { to: 1.92, folds: 0.4, bag: 0.6 }), p.use(...coat), knCoat(p, { hem, off: 1.6, flare: 6, folds: 0.7, seed: o.v });
      knCuirass(p, { hex, off: 3.0, trim }), knFaulds(p, { hex, n: 2, off: 3.0, trim }), xe.forEach((k) => { legs && knGreaves(p, k, { hex, trim, thigh: legs > 1, foot: legs > 1 }), arms && (knArmour(p, k, { hex, trim, upper: arms > 1, hand: arms > 1 }), knPauldron(p, k, { hex, s: 0.96, lames, trim })); });
      tassets && knTassets(p, { hex, trim, y: 93, len: 17 }), knGorget(p, { hex, trim }), knBelt(p, { off: 3.6, pouch: 0, y: 104, h: 3 });
    },
    // White harness from throat to toe, with a short dyed coat over it
    plate(p, o) {
      const { trim = null, jupon = 1, hex = knPot.steel } = o;
      p.use("mail", knPot.darkmail), knHose(p, "mail", knPot.darkmail, 0, 0.7), p.use("mail", knPot.mail), knCoat(p, { hem: 74, top: 130, off: 1.4, flare: 3, folds: 0.5, seed: o.v }), knSleeves(p, "mail", knPot.mail, 0, 1.0, { from: 0, to: 1.9, folds: 0.2 });
      if (jupon) p.use("arms", 1, 1), knCoat(p, { hem: jupon > 1 ? 64 : 76, off: 4.0, flare: 4.4, folds: 0.7, square: 2.35, top: 149, seed: o.v, picture: o.cut ?? [6, 4, 6][o.v % 3], realm: o.r });
      else knCuirass(p, { hex, off: 2.8, trim, ridge: 1.8 }), knFaulds(p, { hex, n: 3, off: 2.8, trim }), knTassets(p, { hex, trim, y: 90 });
      xe.forEach((k) => { knArmour(p, k, { hex, trim }), knPauldron(p, k, { hex, trim, s: 1.06, lames: 3 }), knGreaves(p, k, { hex, trim }); }), knGorget(p, { hex, trim });
      p.use("leather", knPot.dark), jupon ? knBelt(p, { off: 5.8, y: 100, metal: knPot.gold, pouch: 0, h: 4.4 }) : knBelt(p, { off: 3.6, y: 104, metal: knPot.gold, pouch: 0, h: 3 });
    },
    robe(p, o) {
      const { mat = "wool", hex = knPot.brown, dye = 0, hem = 7, sash = ["wool", 1, 1], stole = 0, wide = 3.4 } = o;
      knHose(p, "wool", knPot.brown), knFeet(p, knPot.boot, { high: 1.6 }), knSkinArms(p, { skin: o.skin }, 1.6), p.use(mat, hex, dye);
      knSleeves(p, mat, hex, dye, (t) => 1.6 + wide * knStep(0.9, 1.9, t), { to: 1.86, folds: 0.7, bag: 0.6 }), knCoat(p, { hem, off: 1.8, flare: 9, folds: 1.3, n: 9, blouse: 1.8, seed: o.v }), p.use(...sash), knGirdle(p, 101, 108, 4.0, { folds: 0.3 }), p.on(knB.front).tube([[4, 104, 15.4], [6, 90, 17], [5.6, 66, 19]], [[2.2, 0.6]], { seg: 4 });
      if (stole) for (const k of xe) p.use("arms", 1, 1), p.on((x, y) => y > 104 ? knTorsoBone(x, y) : [knB.front, knB.front, 0]), p.grid(1, p.far ? 5 : 10, (s, t, o2) => { const y = knMix(40, 147, t), w = knWaist(Math.max(98, y)); o2.x = k * (5.2 + (s - 0.5) * 6 * k), o2.y = y, o2.z = w[3] + w[1] + 3.6 + (y < 104 ? (104 - y) * 0.115 + 1.4 : 0) - (y > 138 ? (y - 138) * 0.4 : 0); o2.u = (3 + 0.05 + 0.9 * ((t * 1.99) % 1)) / 4, o2.v = (o.r + 0.41 + 0.18 * s) / 8; }, { flip: false });
    },
    // Scale or lamellar coat of the north, the steppe and the east
    lamellar(p, o) {
      const { hex = knPot.steel, mat = "lames", dye = 0, hem = 72, under = ["wool", 1, 1], uhem = 56, trim = null, arms = 1, hose = knPot.brown, boot = knPot.boot, fur = 0 } = o;
      knHose(p, "wool", hose, 0, 0.6, { bag: o.baggy || 0 }), knFeet(p, boot, { high: 1.42 });
      p.use(...under), knSleeves(p, ...under, 1.6, { to: 1.9, folds: 0.6, bag: 0.9 }), p.use(...under), knCoat(p, { hem: uhem, top: 126, off: 0.4, flare: 5.0, under: hem, folds: 0.6, seed: o.v });
      p.use(mat, hex, dye), knCoat(p, { hem, off: 3.8, flare: 5.4, folds: 0.12, square: 2.3, seed: o.v }), xe.forEach((k) => { const S = knJoint[k > 0 ? 5 : 8]; p.use(mat, hex, dye), p.on(k > 0 ? 5 : 8), p.ball(S[0], S[1] + 0.6, S[2], 8.6, 7.4, 8.8, 9, 5); for (let i = 0; i < 3; i++) p.use(mat, hex, dye), knLimb(p, k, false, -0.02 + i * 0.26, 0.30 + i * 0.26, 3.2 - i * 0.3, { seg: 9, step: 0.16, thick: 0.6 }); arms && (p.use("steel", hex), knLimb(p, k, false, 1.2, 1.92, 3.5, { seg: 10, thick: 0.6 }), trim && (p.use("brass", trim), knLimb(p, k, false, 1.84, 1.93, 4.0, { seg: 10 }))), o.legs && knGreaves(p, k, { hex, trim, thigh: 0, foot: 0 }); });
      trim && (p.use("brass", trim), knGirdle(p, hem - 0.4, hem + 2, 4.6, { hem, flare: 5.8 })), knBelt(p, { off: 4.2, metal: trim || knPot.brass, pouch: 0, h: 4.4 });
      fur && (p.use("fur", fur).on((x, y) => [2, 3, knStep(150, 157, y)]), p.loft([[136, 22, 14.6, 15.6, -1.4], [142, 22, 14.4, 16.6, -1.6], [148, 17.4, 12, 13.8, -1.6], [153, 10.4, 9.8, 10.6, -1]], { seg: 16, fold: (th) => Math.sin(th * 9) * 0.7 }));
    },
  };
  // Suits with bare hands and forearms. The others wear gloves: [material, colour].
  var knGloves = { brig: ["steel", knPot.steel], plate: ["steel", knPot.steel], half: ["steel", knPot.steel], mail: ["leather", knPot.tan] };
  function knTabard(p, o, kind) {
    // 1 long surcoat, 2 short livery, 3 the realm's great pattern, 4 plain with the badge. Men of one company share a cut, not a tailor.
    const hem = kind === 2 ? 74 : kind === 3 ? 58 : 55, picture = kind === 3 ? 4 : kind === 4 ? 6 : kind === 2 ? [5, 4, 6][o.v % 3] : [4, 6, 5][o.v % 3];
    p.use("arms", 1, 1), knCoat(p, { hem, off: kind === 2 ? 3.6 : 3.4, flare: 8.8, folds: 0.95, blouse: 1.6, seed: o.v + 3, picture, realm: o.r });
  }

  // ----- Small shared pieces -----
  function knBracer(p) { p.use("leather", knPot.leather), knLimb(p, 1, false, 1.28, 1.86, 1.7, { seg: 8, thick: 0.5 }); }
  // A collar of mail over the shoulders
  function knTippet(p, { low = 134, hex = knPot.mail, mat = "mail", dye = 0 } = {}) {
    p.use(mat, hex, dye).on((x, y) => [2, 3, knStep(149, 157, y)]), p.loft([[low, 23, 15, 16, -0.8], [low + 6, 22.4, 14.6, 15.8, -1], [146, 18.6, 13.4, 14.9, -1.1], [152, 11.8, 11.2, 12.2, -0.8]], { seg: 16, thick: 0.5 });
  }
  // A pelt over the shoulders: ragged below, thick at the neck
  function knPelt(p, hex = 0x5a4636, { low = 132, rag = 1.3 } = {}) {
    // It rides up with a lifted arm (knCowlBone), and lies clear of the coat at the neck
    p.use("fur", hex).on(knCowlBone);
    p.loft([[low, 23.4, 17.2, 18, -1.8], [low + 7, 24, 17.5, 18.9, -1.8], [146, 20.9, 15.3, 17.2, -1.8], [151, 15.0, 12.5, 14.2, -1.5], [155.4, 9.6, 9.4, 10.6, -0.8]], { seg: 18, fold: (th, t) => Math.sin(th * 9 + 1) * 0.8 + (t < 0.1 ? Math.sin(th * 13) * rag : 0) });
  }
  // A broad band of cloth from the left shoulder to the right hip, tied there: a bold sign of the army on undyed clothes
  function knSash(p, { mat = "wool", hex = 1, dye = 1, off = 3, wide = 4.2, tail = 1 } = {}) {
    const w = [0, 0, 0, 0], n = p.far ? 14 : 26;
    p.use(mat, hex, dye).on(knTorsoBone), p.grid(n, 2, (s, t, o) => {
      const th = s * knTau, sn = Math.sin(th), cs = Math.cos(th), y = 124 + 21 * Math.sin(th + (cs > 0 ? 0 : 0)) + (t - 0.5) * wide * 2, S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.89);
      const in_ = p.shoulders ? knSmooth(0.45, 0.85, sn) * 4.4 : 0; // it goes under the plate on the shoulder, not through it
      knWaist(knClamp(y, 98, 147), w), o.x = (w[0] + off - in_) * S(sn) * (y > 143 ? 0.9 : 1), o.y = y + (sn > 0.7 ? 2 : 0) - in_ * 0.7, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + off - in_ + 0.5 * Math.sin(t * 3.1)) * S(cs), o.shade = 0.9 + 0.1 * Math.sin(t * 9);
    });
    tail && p.with({ flutter: 0.05 }, () => { p.on(knB.front); for (const d of [0, 3.6]) p.tube([[-15 - off - d * 0.3, 104, 5], [-17 - off, 92, 6 + d], [-18.4 - off, 80 - d, 6.4 + d]], [[2.2, 0.5], [2.6, 0.4], [2.9, 0.3]], { seg: 4, up: [1, 0, 0] }); });
  }
  // A sash round the waist with two hanging ends
  function knWaistband(p, { mat = "wool", hex = 1, dye = 1, off = 4.4, y0 = 98, y1 = 106, tail = 1, apron = 0 } = {}) {
    p.use(mat, hex, dye), knGirdle(p, y0, y1, off, { folds: 0.35, flare: 5, apron }), off += apron, tail && (p.on(knB.front), p.with({ flutter: 0.04 }, () => { for (const d of [0, 1]) p.tube([[7 + d * 3, 102, 14 + off], [8.4 + d * 4, 90, 16 + off], [8 + d * 5, 76 + d * 5, 18 + off]], [[2.4, 0.6], [2.6, 0.5], [2.9, 0.4]], { seg: 4 }); }));
  }
  // A sleeveless coat, open in front
  function knOpenCoat(p, { mat = "wool", hex = 1, dye = 1, hem = 72, off = 4.2, gap = 0.45, seed = 1, border = 0, realm = 0, flare = 6 } = {}) {
    p.use(mat, hex, dye), knCoat(p, { hem, off, flare, folds: 0.8, arc: [gap, knTau - gap], thick: 0.7, seed });
  }
  // A smith's apron: bib, belt and skirt in one hide, over everything else he wears
  function knApron(p, { hex = knPot.tan, low = 56, mat = "leather", off = 5.2, flare = 6, belt = 1 } = {}) {
    const w = [0, 0, 0, 0], S = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.89);
    p.use(mat, hex).on((x, y) => y > 103 ? knTorsoBone(x, y) : knSkirtBone(x, y, 9)), p.grid(p.seg(10, 5), p.far ? 6 : 12, (s, t, o) => {
      const y = knMix(low, 134, t), d = Math.max(0, 106 - y) / (106 - low), th = (s - 0.5) * 2 * (y > 106 ? knMix(0.86, 0.50, (y - 106) / 28) : knMix(0.90, 1.02, d)), sn = Math.sin(th), cs = Math.cos(th);
      knWaist(Math.max(y, 98), w); const r = off + flare * Math.pow(d, 0.9) + 0.5 * Math.sin(th * 7) * d;
      o.x = (w[0] + r) * (y > 98 ? S(sn) : sn), o.y = y + (1 - t) * (1 - t) * 3 * Math.abs(s - 0.5), o.z = w[3] + (w[1] + r) * (y > 98 ? S(cs) : cs), o.shade = 0.94 + 0.06 * Math.sin(th * 7);
    }, { thick: 0.8 });
    p.use("leather", knPot.dark);
    // Its string goes over the hide in front and close to the body behind
    belt && p.on(knSkirtBone).grid(p.seg(18, 7), 1, (s, t, o) => {
      const y = 102.4 + 4 * t, th = Math.PI + knTau * s, cs = Math.cos(th), r = knMix(Math.max(off - 1.6, knWorn(p, th, y) + 0.8), off + 1.7, knSmooth(0.15, 0.62, cs));
      knWaist(y, w), o.x = (w[0] + r) * S(Math.sin(th)), o.y = y, o.z = w[3] + ((cs > 0 ? w[1] : w[2]) + r) * S(cs);
    }, { thick: p.far ? 0 : 0.5 });
    // The straps lie on what he wears under it, over the shoulder and round the nape, where they meet
    p.on((x, y) => y > 149 ? [2, 3, 0.4 * knStep(149, 157, y)] : knTorsoBone(x, y));
    const lie = (x, y, r) => { knWaist(y, w); const q = Math.min(1, (x / (w[0] + r)) ** (1 / 0.89)); return w[3] + (w[1] + r) * Math.sqrt(1 - q * q) ** 0.89; };
    for (const k of xe) p.tube([[k * 8.6, 131, lie(8.6, 131, off + 0.7)], [k * 9, 137, lie(9, 137, off * 0.84 + 0.7)], [k * 9.4, 142, lie(9.4, 142, off * 0.70 + 0.7)], [k * 9.4, 146.6, lie(9.4, 146.6, off * 0.62 + 0.7)], [k * 9.6, 151.6, 4.4], [k * 9.2, 152.8, -2], [k * 6.6, 150.6, -10.2 - off * 0.3], [0, 148.2, -11.6 - off * 0.55]], [[1.6, 0.45]], { seg: 4, up: [0, 0, 1] });
  }
  // A blanket rolled up and worn across the back
  function knRoll(p, { hex = 1, dye = 1 } = {}) {
    p.on(knB.chest).use("wool", hex, dye), p.tube([[-17, 112, -13], [-6, 124, -17.6], [6, 136, -17.4], [15, 147, -11]], [4.6, 5.2, 5.2, 4.6], { seg: 8 }), p.use("leather", knPot.dark), knStrap(p, 1, { hex: knPot.dark });
    for (const t of [0.22, 0.72]) { const x = knMix(-17, 15, t), y = knMix(112, 147, t); p.tube([[x - 1.2, y - 1, -16.4], [x + 1.2, y + 1.4, -16.8]], 5.7, { seg: 8, cap: "" }); }
  }
  // Spare javelins in a sling on the back, points up over the shoulder: the sign of the men who throw
  function knBundle(p, { n = 5, hex = knPot.tan, len = 104, dye = 1 } = {}) {
    p.on(knB.chest), p.at(-3, 126, -18.5, -0.04, 0, -0.40, () => {
      p.use("leather", hex), p.loft([[-30, 4.4, 3.6], [-12, 5.4, 4.4], [6, 5.8, 4.8]], { seg: 9, thick: 0.6 }), p.use("wool", 1, dye), p.loft([[0, 6.1, 5.1], [5, 6.2, 5.2]], { seg: 9 });
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 3.0, z = i % 2 ? 1.4 : -1.2, y = 6 + (i * 5) % 11; p.use("wood", knPot.ash), p.tube([[x * 0.4, -36, z], [x * 2.7, len * 0.5 + y, z]], 1.05, { seg: 4 }), p.use("steel", knPot.bright), p.at(x * 2.7, len * 0.5 + y, z, 0, Math.PI / 2, 0, () => p.blade([[-1, 1.0, 0.8], [6, 3.3, 0.7], [21, 0.1, 0.1]])); }
    });
    knStrap(p, 1, { hex: knPot.dark });
  }
  // An open bag of round stones at the hip: the sign of a slinger
  function knStones(p, { hex = 0xb9a884 } = {}) {
    p.on(knB.hips, knB.thighR, 0.3), p.at(-22.5, 90, 4, 0, -0.95, 0.05, () => p.scaled(1.32, 1.3, 1.3, () => {
      p.use("linen", hex), p.loft([[-10, 4, 3], [-6, 8.6, 6.6], [1, 9.6, 7.4], [7, 8.4, 6.4]], { seg: 10, cap: "b", fold: (th) => Math.sin(th * 5) * 0.5 }), p.use("bone", 0x9c978c);
      for (const [x, y, z, r] of [[-4, 7, 1, 3.4], [2.6, 7.6, -1.4, 3.6], [4.4, 6.4, 2.8, 3], [-0.6, 9.6, 1.6, 3.2]]) p.ball(x, y, z, r, r * 0.86, r, 7, 5);
    }));
    p.use("leather", knPot.tan).on(knB.chest), p.tube([[12, 146, 3], [4, 132, 14.4], [-10, 112, 13.6], [-18, 98, 7]], [[2.3, 0.6]], { seg: 4, up: [0, 0, 1] });
  }
  // A broad hat of plaited straw with a band
  function knStrawHat(p, { hex = knPot.straw, band = 1, dye = 1, wide = 19 } = {}) {
    p.on(4).use("straw", hex), p.loft([[167.4, wide, wide + 0.8, wide + 0.8, 0], [169.4, 10.8, 11.4, 12.4, 0], [169.4, 10.2, 10.8, 11.8, 0], [178.4, 9.2, 9.8, 10.6, 0], [182.4, 7.0, 7.6, 8.4, -0.3], [184.2, 1, 1, 1, -0.6]], { seg: 17, cap: "t", thick: 0.6, fold: (th, t) => t < 0.1 ? Math.sin(th * 3) * 0.7 : 0 }), band && (p.use("wool", band, dye), p.loft([[169.2, 11, 11.6, 12.6, 0], [172.6, 10.4, 11, 12, 0]], { seg: 14, thick: 0.4 }));
  }
  // A great bird on the glove, half open wings: the falconer is known by it from afar
  function knHawk(p) {
    const wing = 0x5b4a3a, pale = 0xb9a37c, dark = 0x3a2e26, fat = 1 + 0.45 * (p.bold || 0);
    p.on(22), p.at(0, 1, 0, 0, 0, 0, () => p.scaled(1.5, 1.5, 1.5, () => {
      p.use("plume", pale), p.loft([[0, 2.6, 2.4, 3.4, -2], [5, 4.6, 4.8, 5, -1], [12, 4.9, 4.8, 4.8, 0], [17, 3, 3.2, 3.2, 0.8]], { seg: 9, smooth: 2 }), p.use("plume", dark), p.ball(0, 19.6, 1.4, 3, 3, 3.4, 8, 5), p.use("plume", wing), p.tube([[0, 4, -4], [0, -7, -8], [0, -14, -10]], [[2.4, 0.7], [3.6, 0.5], [3.8, 0.4]], { seg: 4 });
      p.use("bone", 0xc99b3a), p.tube([[0, 19.2, 4.4], [0, 17.6, 6.6]], [1, 0.2], { seg: 4 }), xe.forEach((k) => p.tube([[k * 1.6, 1, 0], [k * 1.8, -4, 0.6]], 0.8, { seg: 4 })), p.use("plume", 0x120d0a), xe.forEach((k) => p.ball(k * 2.2, 20.2, 3, 0.7, 0.7, 0.6, 5, 3));
      for (const k of xe) {
        // The arm of the wing, then the long feathers hanging from it
        p.use("plume", wing), p.tube([[k * 3, 15.4, -0.6], [k * 11, 22, -3.4], [k * 19, 21, -6]], [[1.6, 2.2], [1.5, 2.2], [0.8, 1.2]], { seg: 5 });
        const n = p.far ? 4 : 7;
        for (let i = 0; i < n; i++) { const t = i / (n - 1), x = k * knMix(4, 20, t), y = 15 + 7.4 * Math.sin(Math.min(1, t * 1.4) * 1.5), L = knMix(10, 19, t), out = k * knMix(0.5, 5.4, t); p.use("plume", i % 2 ? wing : 0x6d5a45), p.tube([[x, y, -1.4 - t * 4], [x + out * 0.6, y - L * 0.55, -3 - t * 4.4], [x + out, y - L, -4.4 - t * 4]], [[knMix(1.5, 2.1, t) * fat, 0.4], [knMix(1.7, 2.2, t) * fat, 0.35], [0.5, 0.2]], { seg: 4, up: [0, 0, 1], cap: "" }); }
        p.use("plume", pale), p.tube([[k * 4, 14, -0.2], [k * 11, 19.4, -2.6]], [[0.6, 1.8], [0.5, 1.6]], { seg: 4 });
      }
    }));
  }
  // The heavy glove of a falconer
  function knHawkGlove(p) { p.use("leather", knPot.tan), knLimb(p, 1, false, 1.06, 1.98, 2.6, { seg: 9, thick: 0.6 }), p.use("wool", 1, 1), knLimb(p, 1, false, 1.04, 1.14, 3.2, { seg: 9 }); }
  function knMitre(p) {
    // Two horns, before and behind, bent round the head and leaning towards each other, with soft cloth between them
    const horn = (k, q, t, e, o) => { const th = q * 1.5, h = 9 + 15 * Math.pow(1 - Math.abs(q), 0.85), y = t * h, l = Math.pow(y / 24, 1.4); return o.x = Math.sin(th) * (10.7 + e) * (1 - 0.12 * l), o.y = 169.4 + y, o.z = k * Math.cos(th) * ((k > 0 ? 11.3 : 12.1) * (1 - 0.62 * l) + e), o; };
    p.on(4).use("damask", knPot.cream), xe.forEach((k) => p.grid(p.seg(10, 4), p.far ? 2 : 4, (s, t, o) => horn(k, s * 2 - 1, t, 0, o), { thick: 0.7, flip: k < 0 })), p.loft([[172, 9.6, 9.8, 10.8, 0], [178, 9.0, 7.6, 8.4, 0], [184, 5.4, 2.4, 2.8, 0]], { seg: 11, cap: "t" }), p.use("gild", knPot.gold), p.loft([[168.4, 11.1, 12.0, 12.8, 0], [171.6, 11.0, 11.9, 12.7, 0]], { seg: 15, thick: 0.5 }), xe.forEach((k) => p.grid(1, p.far ? 2 : 4, (s, t, o) => horn(k, (s - 0.5) * 0.17, 0.1 + 0.86 * t, 0.7, o), { thick: 0.4, flip: k < 0 }));
  }
  function knCrown(p) { p.on(4).use("gild", knPot.gold), p.loft([[171, 11.6, 12.8, 13.6, 0], [174.4, 11.6, 12.8, 13.6, 0]], { seg: 15, thick: 0.6 }); for (let i = 0; i < 8; i++) { const a = i / 8 * knTau; p.at(Math.sin(a) * 11.7, 174, Math.cos(a) * 13, 0, a, 0, () => p.slab([[-2, 0], [2, 0], [1.2, 3], [2.4, 4.6], [0, 7], [-2.4, 4.6], [-1.2, 3]], 0, 0.7)); } }

  // ----- Plain folk -----
  function knWorker(p, c, o) {
    const v = c.variant;
    if (c.female) knFeet(p, knPot.boot, { high: 1.7 }), p.use("linen", knPot.cream), knSleeves(p, "linen", knPot.cream, 0, 1.0, { to: 1.7, folds: 0.6, bag: 0.8 }), knSkinArms(p, { skin: o.skin }, 1.6), p.use("linen", knPot.linen), knCoat(p, { hem: 8, top: 60, off: 0.8, flare: 9.4, folds: 1.0, n: 8, seed: v + 1 }), p.use("wool", 1, 1), knCoat(p, { hem: 20, off: 2.0, flare: 12, folds: 1.4, n: 8, seed: v + 1, arc: null }), knApronLong(p, [0x9b8f78, 0xb7aa8c, 0x8a7d62, 0xc2b799][v]), p.use("linen", knPot.cream), knGirdle(p, 101, 106, 3.6);
    else knSuit.tunic(p, { ...o, hex: [1, 0x8a7350, 0.9, 0x6f6a4a][v], dye: v % 2 ? 0 : 1, hem: 72, hose: [knPot.brown, knPot.moss, knPot.slate, knPot.russet][v], sleeve: ["linen", [knPot.cream, knPot.linen, knPot.hemp, knPot.cream][v], 0], long: 1.25, wraps: v % 2 ? knPot.hemp : 0, pouch: v === 2 }), v === 1 && knApron(p, { low: 58 }), v % 2 && knMantle(p, "wool", 1, 1, { low: 138 });
  }
  function knApronLong(p, hex) { p.use("linen", hex).on(knB.front), p.grid(p.seg(8, 5), 5, (s, t, q) => { const a = (s - 0.5) * 1.5; q.x = Math.sin(a) * (18.6 + (1 - t) * 13.5), q.y = 30 + t * 72, q.z = Math.cos(a) * (15.2 + (1 - t) * 14) + 1.4 + Math.sin(s * 19) * 0.4; }, { thick: 0.6 }); }
  // What a working hat leaves of the hair, and the hat. v: 0..3
  var knWorkerHair = (woman, v) => woman ? v % 3 === 0 ? "rim" : "all" : v !== 3 ? "rim" : "all";
  function knKerchief(p, v) { v % 3 === 0 ? knHood(p, "linen", knPot.cream, 0, { peak: 0 }) : v % 3 === 1 && (p.on(4).use("linen", 1, 1), p.loft([[167.4, 11.3, 11.7, 13.0, 0], [173, 11.0, 11.7, 12.8, 0], [177.6, 8.6, 9.2, 10.2, -0.2], [180.8, 5.0, 5.4, 6.2, -0.4], [182.4, 1, 1, 1.4, -0.5]], { seg: 14, cap: "t", smooth: 2, fold: (th, t) => 0.22 * Math.sin(th * 6) * (1 - t) })); }
  function knWorkerHat(p, c, v) { c.female ? knKerchief(p, v) : v === 0 ? knStrawHat(p) : v === 1 ? knHood(p, "wool", knPot.brown, 0) : v === 2 && knCap(p, "linen", knPot.cream, 0); }

  // ----- Styles of fighting -----
  function knStyle(c) {
    const s = c.prop;
    if (c.crew) return "push"; if (s === "banner") return "banner"; if (c.priest) return "staff"; if (s === "tool" || !s) return "tool";
    if (["bow", "longbow", "recurve", "yumi"].includes(s)) return "bow"; if (["crossbow", "arbalest", "repeater"].includes(s)) return "xbow"; if (s === "handgun" || s === "dragoon") return "gun";
    if (s === "sling" || s === "falcon") return s; if (s === "javelin" || s === "dart") return "throw"; if (s === "lance" || s === "sunlance") return "lance";
    if (s === "pike") return c.horse ? "lance" : "pike"; if (["spear"].includes(s)) return c.shield || c.horse ? "spear" : "pole"; if (["halberd", "bill", "glaive"].includes(s)) return "pole";
    if (["maul", "greataxe", "zweihander", "odachi"].includes(s) && !c.horse) return "two"; if (c.shield === "axe") return "dual";
    return s === "baton" ? "baton" : "one";
  }

  // What the eye needs and the rules of the game do not mind. A man of the vanguard carries a great crescent axe on his shoulder,
  // so nobody takes him for a halberdier; men who throw have a small shield, so their darts and stones are seen.
  var knArming = { vanguard: { prop: "greataxe", look: "bardiche", shield: "" }, slinger: { shield: "buckler" }, skirmisher: { shield: "buckler" }, javelineer: { shield: "buckler" } };
  var knArmed = (c) => knArming[c.kind] ? { ...c, ...knArming[c.kind] } : c;
  // One thing on the back that names the class, when the book has none: the pack of a pathfinder, the cloak of a healer
  var knClassBack = { pathfinder: (p) => knTrail(p), monk: (p) => knCape(p, { hem: 38, wide: 20 }) };

  // ----- The pieces of one soldier -----
  // How he sits: the rule of the horses (knSeatOf), and a book may name another breed
  function knSeating(c, realm, kit, jp) { const w = knSeatOf(c, realm, kit, jp), b = kit.horse?.breed; return b && b !== w.mount && knBeast[w.mount].horse ? { ...w, mount: b, ridden: b === "steppe" ? 1 : w.ridden } : w; }
  // Builders get o: v (0..looks-1, the man's version of the entry), s (0..11), r (row of the realm in the painted arms), skin, c.
  // A builder may read only what its key names. o.s is not in any key, so reading it is a fault.
  function knPlain(o, where) { return Object.defineProperty({ ...o }, "s", { get() { return knFault(where + " reads o.s, which its key does not name"), 0; }, enumerable: false }); }
  // Horses of a company: [coat, blaze, white feet]. Few and good, so the graphics card holds few.
  var knHorses = [[0, 0, 0], [1, 1, 2], [2, 0, 1], [3, 0, 0], [4, 2, 3], [5, 0, 0], [6, 1, 1], [0, 2, 3], [1, 0, 0], [7, 0, 0]];
  function knLook(c, seed) {
    const r = knRand(seed * 7919 + 13), man = knPeople(c, r), realm = c.faction, row = knArmsRow[realm] ?? 0, book = knBooks[realm] || knBooks.vale, kit = knEntry(realm, c.kind), kind = c.kind, list = [], rank = Math.min(2, c.rank || 0), jp = realm === "japan", style = knStyle(c), worker = kind === "villager";
    // Each piece knows by itself whether its man sits, whatever was cut before it. The archer of a tower elephant stands, but his quiver hangs as a rider's
    const wears = c.horse ? knSeating(c, realm, kit, jp) : null, seat = kind === "towerElephant" ? null : wears;
    const add = (key, build, body = 1, more = {}) => list.push({ key, build: (p) => { knSeated = seat || key.startsWith("back/") && c.horse ? 1 : 0; try { build(p); } finally { knSeated = 0; } }, body, ...more });
    const v = Math.floor(r() * (kit.looks || 3)), hats = kit.hats || [], h = hats.length ? Math.floor(r() * hats.length) : -1, hat = h < 0 ? null : hats[h], o = knPlain({ v, r: row, skin: man.skin, c }, realm + "/" + kind);
    // Face. Hair: under a helmet none, under a cap only the rim, else the cut of the land
    const woman = worker && c.female, wh = Math.floor(r() * 4), cut = kind === "monk" ? 4 : (book.people.cut || [0, 1, 0, 2])[Math.floor(r() * 4)], left = worker ? (book.workerHair || knWorkerHair)(woman, wh) : hat ? hat.hair : "all", hair = left === "none" ? 9 : left === "rim" ? woman ? 9 : 8 : woman ? 2 : cut, beard = kind === "abbot" ? 4 : man.beard;
    add(["face", realm, man.tone, beard, hair, woman ? 1 : 0].join("/"), (p) => knFace(p, { ...man, beard, style: hair, woman }), 2, { face: 1 });
    if (worker) add(["whead", realm, woman ? 1 : 0, wh].join("/"), (p) => (book.workerHat || knWorkerHat)(p, c, wh), 2);
    else if (hat?.build || rank > 1) add(["head", realm, kind, h, hat?.by === "v" ? v : 0, rank > 1 ? 2 : 0, c.elite ? 1 : 0].join("/"), (p) => { hat?.build?.(p, o), rank > 1 && !hat?.plume && !jp && knPlume(p, 183, -4, { len: 22, tip: knPot.white }); }, 2);
    // Body
    const [suit, more] = worker ? ["tunic", {}] : kit.suit(v, o), gloves = kit.gloves !== undefined ? kit.gloves : worker ? null : knGloves[suit] || null;
    knSuit[suit] || knFault(realm + "/" + kind + " wants the unknown suit " + suit);
    add(worker ? ["worker", realm, c.variant, woman ? 1 : 0].join("/") : ["body", realm, kind, v, rank > 1 ? 1 : 0, seat ? 1 : 0, c.elite ? 1 : 0].join("/"), (p) => {
      p.foot = row;
      if (worker) (book.worker || knWorker)(p, c, o);
      else (knSuit[suit] || knSuit.tunic)(p, { ...o, ...more, ...(rank > 1 && !more.trim ? { trim: knPot.brass } : 0) }), kit.over?.(p, { ...o, ...more });
      knHands(p, { skin: man.skin, open: style === "bow" ? -1 : 0 }, gloves), seat && knSeatSkirt(p, seat);
    }, 1);
    // Promoted soldiers wear a sash over everything: one piece for all
    rank && !worker && add("sash/" + (seat ? 1 : 0), (p) => knSash(p, { mat: "damask", off: 5, tail: 0 }), 1);
    const cape = rank > 1 && (c.rank || 0) > 2 && !kit.back && !c.bow && !c.gun;
    const sign = !c.horse && knClassBack[kind];
    if (kit.back || cape || kit.quiver || sign) add(["back", realm, kind, v, cape ? 1 : 0].join("/"), (p) => { cape ? knCape(p, { hem: 58, wide: 20, realm: row, border: 1 }) : kit.back?.(p, o), sign && (kind !== "monk" || !kit.back) && sign(p), kit.quiver && knQuiver(p, kit.quiver); }, 1);
    // In his hands
    // Every rider shoots a short recurved bow: a long one would strike the horse
    const S = c.horse && !c.elephant && /^(bow|longbow)$/.test(c.prop) ? "recurve" : c.prop, bearer = !c.horse && !worker && !!c.shield && c.shield !== "axe" && style === "one" && seed % 17 === 5 && ["swordsman", "guard", "manatarms", "legionary", "huscarl"].includes(kind);
    if (style === "bow") add("bow/" + S, (p) => knBow(p, S), 0), add("arrow/" + (S === "yumi" ? 1 : 0), (p) => knArrow(p, S === "yumi" ? 86 : 76, S === "yumi" ? 0x4a3a2e : knPot.white), 0, { shot: 1 });
    else if (style === "xbow") add("xbow/" + S, (p) => knCrossbow(p, { heavy: S === "arbalest", repeater: S === "repeater" }), 0), add("bolt", (p) => knBolt(p), 0, { shot: 1 });
    else if (style === "gun") add(["gun", S, jp ? 1 : 0].join("/"), (p) => knGun(p, { short: S === "dragoon", japan: jp }), 0);
    else if (style === "sling") add("sling", (p) => knSling(p), 0);
    else if (style === "falcon") add("falcon", (p) => { const k = 1.22 + 0.19 * (p.bold || 0); p.scaled(k, k, k, () => knHawk(p)); }, 0, { bird: 1 });
    else if (style === "banner") add("banner/" + realm, (p) => (book.standard || knStandard)(p, 21, row, jp), 0);
    else if (!c.crew) { const w = knWield(c, book, kit, realm, row, seed); add(w.key, w.build, 0, style === "throw" ? { shot: 1 } : {}); }
    const pole = S === "spear" && !jp && seed % 5 === 0;
    // Shield, second axe, the company's flag
    // (whoever swings one great axe with both hands has no second one on his back: it stood through his head)
    const back = c.shield && c.shield !== "axe" && (style === "pole" || style === "two" || style === "banner" || style === "xbow" || style === "lance" && jp);
    if (bearer) add("standard/" + realm, (p) => knGuidon(p, 22, row, jp), 0);
    else if (c.shield === "axe") style === "dual" && add("axe2/" + realm, (p) => { const q = p.on; p.on = (...b) => q.call(p, ...(b[0] === 21 ? [22] : b)), (book.weapons?.axe2 || ((p) => knWeapon.axe(p, c, { haft: 0.92, big: 1.12, beard: 1 })))(p, c, o); }, 0);
    else if (c.shield && !(jp && (style !== "one" || c.shield !== "tower"))) {
      const arm = back && c.horse /* (small, on the shoulder: a great one on his back stood in the horse) */, sk = arm ? "buckler" : kind === "pavise" ? "pavise" : c.shield, make = kit.shield || book.shields?.[sk] || knShield[sk] || knShield.round, on = arm ? 0 : knStrapped(c, sk);
      add(["shield", realm, kit.shield ? kind : sk, back ? 1 : 0, on].join("/"), (p) => { sk !== "buckler" && knHolds(p, on), on ? p.at(knStrapAt[0], knStrapAt[1] - (knStrapLow[sk] || 0), knStrapAt[2], 0, 0, 0, () => make(p, c, row)) : make(p, c, row); }, 0);
    }
    // Mount
    let mount = null;
    if (c.horse) {
      mount = c.elephant ? "elephant" : kind === "camel" ? "camel" : "horse";
      const one = Math.floor(r() * knHorses.length);
      if (mount === "elephant") add(["elephant", realm, kind].join("/"), (p) => (book.elephant || knElephant)(p, { tower: kind === "towerElephant", realm: row }), 0, { beast: 1 });
      else if (mount === "camel") add(["camel", realm, one % 3].join("/"), (p) => knCamel(p, { hex: [0xa9814f, 0x8f6a40, 0xb99a68][one % 3], realm: row }), 0, { beast: 1 });
      else {
        const q = kit.horse || { cloth: 1 }, [coat, blaze, socks] = knHorses[one], bald = q.trapper && !q.half ? 1 : q.bard || q.half ? 2 : 0; // 1: his neck is covered, 2: his face is
        const breed = mount = wears.mount;
        add(["horse", breed, one, jp ? 1 : 0, bald].join("/"), (p) => knHorse(p, { breed, coat, blaze, socks, japan: jp, feather: breed === "destrier" ? 1 : 0, mane: bald === 1 ? 0 : (breed === "steppe" ? 2 : 1) + (bald ? 10 : 0) }), 0, { beast: 1 });
        add(["tack", breed, realm, q.dress ? kind : "", JSON.stringify(q)].join("/"), (p) => knTack(p, q, { breed, row, jp, realm }), 0, { beast: 1 });
      }
    }
    return { list, style, mount, wears, bearer, hip: kit.quiver?.hip && !jp ? 1 : 0, back, man, jp, big: 0.965 + r() * 0.07, wide: 0.97 + r() * 0.07, sway: r(), side: r(), pennon: S === "lance" || S === "sunlance" || pole };
  }
  // The weapon in the right hand. A realm book may bring its own: weapons.sword(p, c, o); an entry may bring weapon(p, c, o).
  function knWield(c, book, kit, realm, row, seed) {
    const S = c.look || c.prop, far = S === "spear" && realm !== "japan" && seed % 5 === 0 ? 1 : 0, iron = S === "maul" ? seed % 2 : 0, own = kit.weapon || book.weapons?.[S], o = { r: row, far, iron, c };
    const key = ["arm", own ? realm : "", kit.weapon ? c.kind : "", S === "tool" ? S + c.variant : S, far, iron, c.horse ? 1 : 0, !own && (far || ["lance", "sunlance"].includes(S)) ? realm : "", S === "axe" && c.kind === "raider" ? 1 : 0].join("/");
    const build = own ? (p) => own(p, c, o) : (p) => {
      if (S === "greatsword") knWeapon.sword(p, c, { len: 94, w: 3.0, guard: 25, two: 7, trim: knPot.gold });
      else if (S === "zweihander") {
        // The two-hander is a sign by itself: a broad blade as long as a man, with a bound root and two hooks
        knWeapon.sword(p, c, { len: 128, w: 4.7, guard: 40, two: 26, trim: knPot.brass });
        p.on(21).use("leather", 0x4a2a1a), p.tube([[0, 7, 0], [0, 25, 0]], [[1.5, 3.9]], { seg: 6 }), p.use("steel", knPot.bright);
        for (const k of xe) p.at(0, 27, 0, 0, Math.PI / 2, 0, () => p.slab([[k * 3, -3], [k * 10, 5], [k * 4, 2.6]], 0, 1));
      }
      else if (S === "sacred") knWeapon.sword(p, c, { len: 86, w: 3.0, guard: 22, trim: knPot.gold });
      else if (S === "odachi") knWeapon.katana(p, c, { len: 100, long: 9 });
      else if (S === "spear") knWeapon.spear(p, c, { pennon: far, realm: row });
      else if (S === "lance") knWeapon.lance(p, c, { realm: row });
      else if (S === "crozier") knWeapon.staff(p, c, { crook: 1, b: 74 });
      else if (S === "staff") knWeapon.staff(p, c, { cross: 1 });
      else if (S === "tool") knWeapon.tool(p, c, c.variant);
      else if (S === "axe") knWeapon.axe(p, c, { haft: c.horse ? 1.15 : 1, beard: c.kind === "raider" });
      else if (S === "maul") knWeapon.maul(p, c, { iron });
      else (knWeapon[S] || knWeapon.sword)(p, c);
    };
    return { key, build };
  }
  // Saddle, cloth and armour of a horse. q: cloth, long, trapper, half, bard (1 steel, 2 gilded, 3 lacquer), mat, tassels, seat (0 plain,
  // 1 war saddle, 2 eastern, 3 Japanese), breed, dress(p, q, at): extra pieces.
  function knTack(p, q, at) {
    const { breed, row, jp } = at, full = q.trapper && !q.half;
    knSaddle(p, { breed, kind: q.seat ?? (jp ? 3 : q.trapper || q.bard ? 1 : 0), cloth: q.trapper ? 0 : 1, over: q.trapper ? 1 : 0, long: q.long, realm: row, hex: jp ? 0x2a1512 : q.bard ? knPot.dark : knPot.leather });
    q.trapper && knTrapper(p, { breed, realm: row, front: q.half ? 0 : 1, hem: q.half ? 62 : 44, mat: q.mat || "wool", neck: q.half ? 0 : 1 }), q.half && (knBard(p, { breed, face: 1, neck: 0, chest: 0, trim: knPot.brass }), knTassels(p, { breed, rear: 0 }));
    q.bard && knBard(p, { breed, face: 1, neck: q.neck ?? (q.bard === 2 && !full), chest: !full, trim: q.bard > 1 ? knPot.gold : knPot.brass, plume: q.bard === 2, horn: 0, japan: q.bard === 3 ? 1 : 0, hex: q.bard === 3 ? knPot.urushi : q.bardHex || knPot.steel }), q.tassels && knTassels(p, { breed, front: q.bard && !full ? 0 : 1 });
    q.dress?.(p, q, at);
  }
  // A herald's standard: tall pole, broad cloth on its own bone, a gilded point
  function knStandard(p, bone, realm, jp) {
    p.on(bone).use(jp ? "lacquer" : "wood", jp ? 0x1a1512 : knPot.oak), p.tube([[0, -98, 0], [0, 60, 0], [0, 222, 0]], [2.0, 1.9, 1.6], { seg: 6 });
    if (jp) p.on(24).tube([[0, 217, 0], [0, 217, -52]], 1.2, { seg: 5 }), p.at(0, 216, 0, 0, Math.PI / 2, 0, () => p.with({ bone: [24, 24, 0] }, () => knBanner(p, 50, 160, { picture: 2, realm, wave: 0.34 })));
    else p.use("gild", knPot.gold), p.ball(0, 225, 0, 3.2, 3.8, 3.2, 8, 5), p.blade([[226, 1.4, 1.1], [235, 4.2, 0.9], [251, 0.1, 0.1]]), p.use("wool", knPot.cream), p.on(24), p.with({ flutter: 0.10 }, () => { for (const k of xe) p.tube([[k * 1.5, 219, -1], [k * 3, 204, -6], [k * 2.4, 184, -7]], [[1.3, 0.4], [1.5, 0.3], [1.6, 0.3]], { seg: 4 }); }), p.at(0, 216, 0, 0, Math.PI / 2, 0, () => p.with({ bone: [24, 24, 0] }, () => knBanner(p, 116, 92, { picture: 2, realm, wave: 0.62, tail: 28, n: 12 })));
  }
  // The small flag of a company: a spear with a long tail of cloth. Never as big as the herald's.
  function knGuidon(p, bone, realm, jp) {
    p.on(bone).use(jp ? "lacquer" : "wood", jp ? 0x1a1512 : knPot.ash), p.tube([[0, -92, 0], [0, 60, 0], [0, 150, 0]], [1.6, 1.5, 1.3], { seg: 6 }), p.use("steel", knPot.bright), p.blade([[149, 1.2, 0.8], [156, 3, 0.7], [172, 0.1, 0.1]]);
    p.at(0, 146, 0, 0, Math.PI / 2, 0, () => p.with({ bone: [24, 24, 0] }, () => knBanner(p, jp ? 30 : 62, jp ? 84 : 32, { picture: 2, realm, wave: 0.5, tail: jp ? 0 : 20 })));
  }
