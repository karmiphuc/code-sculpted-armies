// Keep game variants on their existing bones. A head covering can move
// with the skull while its longer apron fades down onto the chest.
export function drape(patch, once) {
  const hero = 'studioUse(p) && studioCut.portrait'
  patch('src/04xr-france.js', (s) => {
    const at = 'wimple(p, hex = P.cream) {'
    return once(s, at, at + ' if (studioUse(p)) return studioWimple(p,hex);')
  })
  patch('src/04xr-japan.js', (s) => {
    const at = 'function headCloth(p, { hex = 1, dye = 1, plate = 0, crown = 0 } = {}) {'
    const fold = 'p.use("linen", 1, 1).on((x, y) => [2, 3, knStep(147, 156, y)]), p.loft([[146, 15, 13.4, 14.4, -1]'
    s = once(s, at, at + ' if (crown && ' + hero + ') return studioHeadTie(p,hex,dye);')
    s = once(s, fold, '(' + hero + ' ? studioScarf(p,["linen",1,1],true) : (' + fold)
    s = once(
      s,
      '[155.6, 9.6, 10.6, 10.6, 0.2], [157, 8.6, 9.4, 9.8, 0.2]',
      '[studioUse(p)?151.7:155.6, 9.6, 10.6, 10.6, 0.2], [studioUse(p)?153:157, 8.6, 9.4, 9.8, 0.2]',
    )
    return once(s, '* 0.7 }); }, hats: [H.wrap(), H.reed', '* 0.7 }))); }, hats: [H.wrap(), H.reed')
  })
  patch('src/04xr-dune.js', (s) => {
    const at = 'function cowl(p, { use = team, veil = 0, low = 139 } = {}) {'
    s = once(s, at, at + ' if (!veil && ' + hero + ') return studioScarf(p,use,false,low);')
    s = once(
      s,
      '[154.6, 10.9, 11.6, 12.4, -0.1], ...(veil',
      '[!veil && studioUse(p)?152.3:154.6, 10.9, 11.6, 12.4, -0.1], ...(veil',
    )
    // Fold the archer's standing collar down inside the overlapping scarf.
    const neck = '[[148.6, 11.4, 7.8, 9.1, -1.5], [152.6, 9.1, 8.1, 9.2, -1.0], [155.8, 8.3, 8.2, 8.8, -0.4]]'
    s = once(
      s,
      neck,
      '(' +
        hero +
        ' && o.c.kind==="archer"? [[145,11.4,8.6,10.1,-1.5],[148.6,9.2,8,8.7,-1],[150,7.8,7.3,8.5,-.5]] : ' +
        neck +
        ')',
    )
    const band = '      // The turns lie one over the other, each on its own slant'
    s = once(s, band, band + '\n      if (' + hero + ') studioTurban(p,a,b,y0,low,high,turns,R); else ')
    return s
  })
  patch('src/04w-arms.js', (s) => {
    const body = '    p.on(4).use("steel", hex);\n    const keel = (th) => 0.9 * Math.exp'
    const top = '    wings && knWings(p, wings, knPot.white, 172);'
    const wings = 'function knWings(p, size = 1, hex = knPot.white, y = 171) {'
    s = once(s, wings, wings + ' if (' + hero + ') return studioWings(p,size,y,true);')
    s = once(s, body, '    if (' + hero + ') studioGreatHelm(p,hex,trim); else {\n' + body)
    return once(s, top, '    }\n' + top)
  })
}
