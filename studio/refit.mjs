// Narrow hooks in the generated copy only. Run after the outfit and weapon
// passes so all fittings move with their parent piece. Each anchor must
// occur exactly once in the 3.6 source.
export function refit(patch, once) {
  patch('src/04yz-act.js', (s) => {
    // Keep the nocking ease through the first frame of release. A draw
    // that ends between two samples can otherwise snap the hand back.
    s = once(
      s,
      'knStep(0.3, 0.9, held)',
      "knStep(studioCut.on && d.c.faction !== 'dune' && studioArcher(d) ? studioNockEase(d, F) : 0.3, 0.9, held)",
    )
    const bar = '    // No point and no butt'
    const shoulder = '    knShoulder(SL, 1, p2, R2, F[36] > 0.5 ? G : C);'
    s = once(
      s,
      bar,
      `    if (studioCut.on && !d.fall && !d.grip && !d.mainBack) {
      studioHighGrip(d, G, p4, R4);
      studioPackGrip(d, G, p2, R2);
    }
${bar}`,
    )
    // Keep one copy of the two-handed solver. On a close turn, run it
    // again with the fitted shaft, leaving the normal wrist history intact.
    s = once(
      s,
      'let at = F[37];',
      `const turn = studioCut.on && both >= 0.999 && !d.fall && !d.grip && !d.mainBack &&
        studioPoleTurn(d, G, D, slid, p2, R2);
      for (let pass = 0; pass <= (turn ? 1 : 0); pass++) {
        if (pass) {
          G.set(turn.grip);
          D.set(turn.axis);
          knShoulder(SL, 1, p2, R2, G);
          knShoulder(SR, -1, p2, R2, G);
          knMemo = turn.memo;
        }
        let at = F[37] + (pass ? turn.slide : 0);`,
    )
    s = once(
      s,
      'knSame(knHy_, p3);\n    } else knEdgeAt',
      'knSame(knHy_, p3);\n      }\n      if (turn) knMemo = d.memo;\n    } else knEdgeAt',
    )
    s = once(s, shoulder, '    const shot = studioCut.on && bow && studioBeginDraw(d, F, G, C, R4);\n' + shoulder)
    const arrow = '    // In the hand the arrow'
    return once(s, arrow, '    if (shot) studioBowFollow(d, F, shot, back, held);\n' + arrow)
  })

  patch('src/04x-roster.js', (s) => {
    s = once(
      s,
      'return { list, style, mount,',
      'return { list, style, mount, studioBrim: worker ? !!book.workerBrim?.(wh) : !!hat?.wideReed,',
    )
    s = once(s, 'pathfinder: (p) => knTrail(p)', 'pathfinder: (p, realm) => knTrail(p, realm)')
    s = once(s, '&& sign(p), kit.quiver', '&& sign(p, realm), kit.quiver')
    s = once(
      s,
      'try { build(p); } finally { knSeated = 0;',
      'try { build(p); if (!body && studioUse(p)) studioFitGear(p, key); } finally { knSeated = 0;',
    )
    return once(s, 'knQuiver(p, kit.quiver);', 'studioQuiver(p, realm, kind, kit.quiver);')
  })
  patch('src/04z-troops.js', (s) =>
    once(s, 'hipQuiver: look.hip,', 'studioBrim: look.studioBrim, hipQuiver: look.hip,'),
  )
  // The upper arm crosses the front strap as the bow comes back to rest.
  patch('src/04v-kit.js', (s) => {
    s = once(s, 'team = 1, feathers = knPot.white }', 'team = 1, feathers = knPot.white, drawSide = false }')
    s = once(
      s,
      'hip || knStrap(p, -1, { hex: knPot.dark });',
      'hip || knStrap(p, -1, { hex: knPot.dark, drawSide, off: drawSide ? 4.6 : 3.8 });',
    )
    s = once(s, 'off = 3.8, wide = 1.7 }', 'off = 3.8, wide = 1.7, drawSide = false }')
    // The portrait strap has a thick rolled shoulder and a raised buckle.
    // Set its shoulder farther in, keeping the tube joined to the webbing.
    s = once(s, 'studioBaldric(p,k,on,wide,hex)', 'studioBaldric(p,k,on,wide,hex,tuck)')
    s = once(s, 'return [x, y, w[3] + (f ? 1 : -1)', 'return [x, y, w[3] + roll + (f ? 1 : -1)')
    const seat = 'on = (x, y, f) => { knWaist(y, w);'
    return once(
      s,
      seat,
      `tuck = drawSide && studioCut.portrait ? 1.25 : 0, ${seat}
      if (drawSide) {
        x -= k * tuck * knStep(135, 146, y);
        if (f) x += k * (tuck ? 0.75 : 1.5) * knStep(tuck ? 147 : 146, 137, y) * knStep(114, 131, y);
      }
      const roll = f && tuck ? knStep(138, 143, y) * knStep(148, 143, y) : 0;
      x -= k * roll; y += roll;`,
    )
  })
  // On the mounted archer's short kaftan the padded hem ended right
  // on the elbow hinge. Take 4 mm out of the quilt and stop the hem
  // just above the bend. The full-length undershirt stays in place.
  patch('src/04xr-dune.js', (s) => {
    const hat = '...W.poor, a: team, b: pale, wide: 0.9 }, { use: team, veil: 1'
    s = once(s, hat, hat + ', trail: true')
    const cowl = 'function cowl(p, { use = team, veil = 0, low = 139 } = {}) {'
    s = once(
      s,
      cowl,
      cowl.replace('low = 139', 'low = 139, trail = false') +
        ' if (trail && studioUse(p)) return studioTrailVeil(p,use,low);',
    )
    // The crossed trim on the coat passes under both leather straps.
    const start = 'p.use(...use), knCoat(p, { hem, off, flare, folds: quilt ?'
    s = once(s, start, 'const panel = p.P.length; ' + start)
    const seam = 'edge && S.seam(p, hem, ROW, edge, turn, 149.6, hem + 0.6, { wide: p.far ? 5.4 : 4.6 });'
    s = once(s, seam, seam + '\n      if (studioUse(p) && o.c.kind === "pathfinder") studioTrailPanel(p.P,panel);')
    s = once(
      s,
      'const quilt = use[0] === "quilt", s = arm === "long" ? 1.2 : 2.0;',
      'const mounted = arm === "half" && studioUse(p) && o.c.kind === "horsebow";\n' +
        '      const quilt = use[0] === "quilt", s = arm === "long" ? 1.2 : mounted ? 1.6 : 2.0;',
    )
    return once(
      s,
      'to: arm === "long" ? 1.86 : 1.0, folds: quilt',
      'to: arm === "long" ? 1.86 : mounted ? 0.98 : 1.0, folds: quilt',
    )
  })

  // Seat the arbalester's raised stitching against the scale coat. A
  // shorter shared stock would miss the resting hand on six loadouts.
  patch('src/04xr-rome.js', (s) =>
    once(
      s,
      'off: 5.2, tail: 0, hex: sun, wide: 3',
      'off: studioUse(p) && studioCut.portrait ? 4.45 : 5.2, tail: 0, hex: sun, wide: 3',
    ),
  )

  // Rotate only the unfletched darts about the mouth of the case. The case
  // and baldric still sit against the back, even with a wide straw hat.
  patch('src/04xr-jade.js', (s) => {
    // Select the hat and the corresponding tool stroke together. Workers
    // in close wraps need the original reach to avoid pulling the sleeve.
    s = once(s, 'workerHat(p, c, v) { v % 2 ? headWrap', 'workerBrim, workerHat(p, c, v) { !workerBrim(v) ? headWrap')
    // A narrower work brim leaves space for the fingers on the tool.
    s = once(
      s,
      'coneHat(p, { hex: v ? 0x98793e : 0xb39450 })',
      'coneHat(p, { hex: v ? 0x98793e : 0xb39450, work: studioUse(p) })',
    )
    s = once(
      s,
      'function coneHat(p, { hex = 0xb39450, band = 1 } = {}) {',
      'function workerBrim(v) { return v % 2 === 0; }\n' +
        '    function coneHat(p, { hex = 0xb39450, band = 1, work = false } = {}) { const rim = work ? 17.1 : 19.6, hem = work ? 16.9 : 19.4;',
    )
    s = once(
      s,
      '[164.8, 19.4, 19.4, 19.4, 0], [165.6, 19.6, 19.6, 19.6, 0]',
      '[164.8, hem, hem, hem, 0], [165.6, rim, rim, rim, 0]',
    )
    const fan = 'knDartFan(p, { n, from: 8, high: len * 0.42 + 24, step: fletch ? 4 : 5.4, fletch });'
    return once(
      s,
      fan,
      `const fan = () => { ${fan} };
      if (studioUse(p) && !fletch) p.at(0, 8, 0, -0.295, 0, 0, () => p.at(0, -8, 0, 0, 0, 0, fan));
      else fan();`,
    )
  })
  fitFjord(patch, once)
  fitGuard(patch, once)
  fitReeds(patch, once)

  // Turn up the felt on the string side of the archer's hat. Keep the
  // feather, crown and headband on their original mounting circle.
  patch('src/04xr-spain.js', (s) => {
    // Inlay the gilded bands on the halberdier's breastplate. Even the
    // thin strip between the steel and the shaft matters during a turn.
    s = once(s, 'off = 3.0, bands = 1 }', 'off = 3.0, bands = 1, relief = 0.9 }')
    s = once(s, 'gorget = 1, bands = 1 }', 'gorget = 1, bands = 1, relief = 0.9 }')
    s = once(s, 'breast(p, { hex, off, trim, bands })', 'breast(p, { hex, off, trim, bands, relief })')
    s = once(s, 'knMix(t0, t1, t), o, f, 0.9)', 'knMix(t0, t1, t), o, f, relief)')
    const plate = 'cuirass(p, { hex: v === 1 ? P.bright : P.steel })'
    s = once(s, plate, plate.replace('P.steel', 'P.steel, relief: studioUse(p) ? 0.2 : 0.9'))
    // Keep the leather just inside the archer's returning bow.
    s = once(s, 'hem: 88 }), knBracer(p)', 'hem: 88, off: studioUse(p) ? 3.3 : 3.6 }), knBracer(p)')
    // The coarser slashed sleeve has a long flat facet at the shoulder.
    // Take 2 mm out of the puff and its lining as the string passes it.
    const sleeve =
      'ruff: 0, lace: null, foot: "text" }), jerkin(p, { use: ["leather", [buff, 0x7a5430, 0x8a6a40][v], 0], hem: 88, off:'
    s = once(s, sleeve, 'puff: studioUse(p) && !studioCut.portrait ? 2.2 : 2.4, ' + sleeve)
    // The returning shaft travels just over the bands of the paned hose.
    // Reduce the fullness of both layers, retaining the lace at the knee.
    const hose = 'under: gold, puff: 6 }), doublet(p, o, { hem: 90'
    // Ease the armhole over the shoulder joint. Keep the full roll at
    // the crown of the portrait sleeve, where it supports the pauldron.
    const fullness = 'off + 0.7 + puff * Math.sin'
    s = once(s, fullness, 'off + 0.7 + (typeof puff === "function" ? puff(t) : puff) * Math.sin')
    const pad = 'studioCut.portrait ? (t) => 2.15 + 0.25 * knStep(0, 0.12, t) * knStep(0.3, 0.12, t) : 2.15'
    s = once(
      s,
      hose,
      hose.replace('puff: 6', 'puff: studioUse(p) ? 4.6 : 6') + ', puff: studioUse(p) ? ' + pad + ' : 2.4',
    )
    const hat = 'wide: 0.94, pl: 1 }), H.bonnet({ under: dark })'
    s = once(s, hat, hat.replace('pl: 1', 'pl: 1, bowSide: true'))
    s = once(s, 'pl = side } = {}) {', 'pl = side, bowSide = false } = {}) {')
    const rim = 'b = brim(th, t), r = knMix(10.4, 20.4 * wide, t) - b * 0.62'
    return once(
      s,
      rim,
      `
        turnUp = bowSide && studioUse(p) ? 7.6 * t * knStep(1.53, 0.61, Math.abs(Math.atan2(Math.sin(th + 0.59), Math.cos(th + 0.59)))) : 0,
        b = brim(th, t) + turnUp, r = knMix(10.4, 20.4 * wide, t) - b * 0.62 - turnUp * 0.16`,
    )
  })
}

// Keep the broad plaited hats on both militia outfits. Turn the weave
// before adding the band and chin ties. The headband and wrap use the
// closer cut, so carry the brim choice with the wearer into the arm solve.
function fitReeds(patch, once) {
  patch('src/04xr-japan.js', (s) => {
    const hats = 'H.band(), H.reed(), H.wrap(), H.reed({ hex: 0x96753c, band: 0 })'
    s = once(
      s,
      hats,
      'H.band(), H.reed({ wideReed: true }), H.wrap(), H.reed({ hex: 0x96753c, band: 0, wideReed: true })',
    )
    const reed = 'knHat((p) => reedHat(p, q), "rim")'
    s = once(s, reed, '({ ...' + reed + ', wideReed: q?.wideReed })')
    s = once(
      s,
      'hex = straw, shape = 0, band = 1, dye = 1 }',
      'hex = straw, shape = 0, band = 1, dye = 1, wideReed = false }',
    )
    const shell = 'p.on(4).use("straw", hex)'
    s = once(s, shell, 'const start = p.P.length; ' + shell)
    const band = 'band && (p.use("linen", band, dye)'
    return once(s, band, 'if (wideReed && studioUse(p)) studioReedBrim(p.P, start);\n      ' + band)
  })
}

function fitFjord(patch, once) {
  patch('src/04xr-fjord.js', (s) => {
    // On the two-handed sword kit, bring the horns closer to the temples.
    // The same helmet mould is used with other weapons.
    s = once(
      s,
      'H.spectMail({ trim: P.bronze, horns: 1 })',
      'H.spectMail({ trim: P.bronze, horns: 1, shortHorns: true })',
    )
    const cap = 'spect(p, q), q?.horns && horns(p, q.horns), q?.wings && wings(p, q.wings); }, "none"'
    s = once(
      s,
      cap,
      cap.replace(
        'horns(p, q.horns)',
        '(q.shortHorns && studioUse(p) ? studioSweptHorns(p, P.bronze) : horns(p, q.horns))',
      ),
    )

    // Open the front of the swordsman's mantle at the chin. Keep the
    // original shoulder folds and the fabric around the pin.
    s = once(s, 'knPinned(p, { hem: 60, over: 2.2', 'knPinned(p, { openNeck: studioUse(p), hem: 60, over: 2.2')
    s = once(
      s,
      'pin = knPot.gold, edge = null, fold = 1 }',
      'pin = knPot.gold, edge = null, fold = 1, openNeck = false }',
    )
    s = once(
      s,
      'y = knMix(down(a), up(a), t), sn',
      `raw = knMix(down(a), up(a), t), y = openNeck ? studioMantleRim(a, raw) : raw, sn`,
    )

    // Lower the archer's wool roll and the cloth beneath it together.
    const arch = 'knGugel(p, { low: 126 }), knBelt(p, { off: 3, pouch: 1 })'
    s = once(s, arch, arch.replace('low: 126', 'low: 126, drawn: studioUse(p)'))
    s = once(s, 'dag = 0, roll = 1 } = {}) {', 'dag = 0, roll = 1, drawn = false } = {}) {')
    s = once(s, '[146, 20.6 + out * 0.8, 14.0', '[drawn ? 143 : 146, 20.6 + out * 0.8, 14.0')
    s = once(s, '[151, 14.2 + out * 0.4, 11.8', '[drawn ? 146 : 151, 14.2 + out * 0.4, 11.8')
    s = once(s, '[155.4, 9.2, 10.2, 10.4, -0.5]', '[drawn ? 149 : 155.4, 9.2, 10.2, 10.4, -0.5]')
    const roll =
      '[[151.4, 10.6, 11.8, 12.4, -0.6], [153.6, 12.0, 13.4, 13.6, -0.6], [156.6, 11.4, 12.4, 13.2, -0.4], [158, 9.6, 9.8, 11.4, -0.2]]'
    const low = '[[143,15,13,15,-0.6],[145.2,15.8,14.7,15.1,-0.6],[148.3,13.2,12.9,14,-0.5],[150,10.6,10.1,11.5,-0.5]]'
    return once(s, roll, 'drawn ? ' + low + ' : ' + roll)
  })
}

// Tuck the guard's padded collar under the helmet and drop the clasp
// below the visor. The stud, chain and portrait brooch share the new seat.
function fitGuard(patch, once) {
  patch('src/04v-kit.js', (s) => {
    s = once(s, '?studioFibula(p):', '?studioFibula(p, lowClasp):')
    const chain = '[[-12.4, 151, 0], [-9.4, 150, 7.4], [0, 146.5, 11.2], [9.4, 150, 7.4], [12.4, 151, 0]]'
    const drop = '[[-12.4,147.8,0],[-11.6,142.5,9.5],[0,141,15],[11.6,142.5,9.5],[12.4,147.8,0]]'
    s = once(
      s,
      'realm = 0, fur = 0, border = 0 } = {}) {',
      'realm = 0, fur = 0, border = 0, lowClasp = false } = {}) {',
    )
    s = once(s, chain, 'lowClasp ? ' + drop + ' : ' + chain)
    return once(s, 'p.ball(0, 146.6, 12.4, 2.2', 'p.ball(0, lowClasp ? 141.1 : 146.6, lowClasp ? 16.1 : 12.4, 2.2')
  })
  patch('src/04xr-france.js', (s) => {
    s = once(s, 'knCape(p, { hem: 58, wide: 19,', 'knCape(p, { lowClasp: studioUse(p), hem: 58, wide: 19,')
    const hats =
      '[bacinet({ visor: 1, plume: 16, ...clothed }), bacinet({ visor: 1, ...clothed }), bacinet({ plume: 16, ...clothed })]'
    s = once(s, hats, hats.replaceAll('...clothed', '...clothed, caped: true'))
    s = once(s, 'wreath = 0, low = 0 /* 1: the collar', 'wreath = 0, caped = false, low = 0 /* 1: the collar')
    s = once(s, 'const up = (y) => 168.6', 'const tucked = caped && studioUse(p), up = (y) => 168.6')
    s = once(
      s,
      '...(low ? [] : [lie(138.6',
      '...(tucked ? [[152.5,11.2,10.4,12.0,-1],[153.55,11.7,10.8,12.3,-0.8]] : low ? [] : [lie(138.6',
    )
    const edging = '[lie(138.0, 23.4, 15.4, 16.2, 6.4), lie(140.2, 23.0, 15.3, 16.1, 6.4)]'
    return once(s, edging, 'tucked ? [[152.5,11.6,10.8,12.4,-1],[153.75,11.98,11.15,12.65,-0.8]] : ' + edging)
  })
}
