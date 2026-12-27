// Extend the existing service equipment in place. Only the inspection
// build gets the raised hardware and fine stippling, never the small LODs.
export function serviceFinish(patch, once) {
  const fine = '(studioUse(p)&&studioCut.portrait)'
  const before = (s, line, code) => once(s, line, '    if(' + fine + ') ' + code + ';\n' + line)
  const after = (s, line, code) => once(s, line, line + ' if(' + fine + ') ' + code + ';')
  // One equipment builder per socket. Tag its polymer surfaces separately
  // from the kit's horn, linen and skin materials.
  function gear(s, name, extra = '') {
    const prefix = '  function ' + name + '('
    const row = s.split('\n').filter((r) => r.startsWith(prefix))
    if (row.length !== 1 || !row[0].endsWith(' {')) throw Error('Expected ' + prefix)
    const a = s.indexOf(row[0]),
      b = s.indexOf('\n  }', a)
    if (b < 0) throw Error('Missing end of ' + name)
    const body = s.slice(a, b)
    return once(
      s,
      body,
      body.replace(row[0], row[0] + ' const firstPart=p.P.length/3;') +
        '\n    if(' +
        fine +
        '){' +
        extra +
        ' studioPolymer(p,firstPart);}',
    )
  }
  patch('eras/src/04zs1-gear.js', (s) => {
    s = after(s, '  function rsBuckle(p, w = 2.4, h = 3) {', 'return studioWebClip(p,w,h)')
    s = after(
      s,
      '  function rsPouchIn(p, w, h, d, kind) {',
      'p.with({mat:p.mat,dye:p.dye,col:p.col},()=>studioPouch(p,w,h,d,kind))',
    )
    s = after(s, '  function rsPack(p, y0, y1, w, d, z, flap) {', 'studioFieldPack(p,y0,y1,w,d,z,flap)')
    s = after(s, '  function rsCarrier(p, look, gear, role, carries, smock) {', 'studioCarrier(p,role)')
    s = once(s, 'seg = far ? 8 : 12, body =', 'seg = ' + fine + '?24:far ? 8 : 12, body =')
    s = once(s, 'sq = { seg: far ? 10 : 18,', 'sq = { seg: ' + fine + '?32:far ? 10 : 18,')
    return s
  })
  patch('eras/src/04zs-service.js', (s) => {
    // Fold the very first ring under the shoulder. Fade it out above
    // the arm, keeping the 3.6 cuff, elbow and lower LODs unchanged.
    const crown = '1.15 * (1 - 0.42 * knSmooth(1.10, 1.80, t))'
    s = once(s, crown, crown + ' - (studioUse(p) ? 0.42 * knSmooth(0.108,0,t) : 0)')
    s = after(s, '  function rsSet(p) {', 'studioRadio(p,rfClip)')
    s = after(s, '  function rsHolster(p) {', 'studioHolster(p)')
    s = after(s, '  function rsLeaderGear(p) {', 'studioGlasses(p)')
    s = after(s, '  function rsBarrelBag(p) {', 'return studioBag(p)')
    const rounds = '() => p.box(0, 0, 0, p.far ? 3 : 1.05, 6.2, 1.3)'
    s = once(s, rounds, '() => ' + fine + '?studioLink(p):p.box(0, 0, 0, p.far ? 3 : 1.05, 6.2, 1.3)')
    const pocket = 'p.at(q[0], q[1], q[2] + 0.9, 0, turn, 0.95, () => {'
    s = after(s, pocket, 'return studioBeltPocket(p)')
    return s
  })
  patch('eras/src/04zq2-arms.js', (s) => {
    for (const name of ['rfDMRifle', 'rfPistol', 'rfTubeOf', 'rfGrenadeOf'])
      s = gear(s, name, name === 'rfPistol' ? 'studioSidearm(p);' : name === 'rfGrenadeOf' ? 'studioGrenade(p);' : '')
    s = once(s, 'seg = p.far ? 7 : n, f = (r)', 'seg = ' + fine + '? Math.max(24,n*2) : p.far ? 7 : n, f = (r)')
    s = before(s, '    // Magazine (origin: the fist round it) and legs', 'studioMarksman(p)')
    s = before(s, '    // The sight stands up on the left:', 'studioLauncher(p,spent)')
    s = once(s, '[0, 24.0, 22.8]], 2.9, { seg: 10,', '[0, 24.0, 22.8]], 2.9, { seg: ' + fine + '?36:10,')
    s = once(
      s,
      'p.grid(near ? 12 : 8, near ? 7 : 5,',
      'p.grid(' + fine + '?40:near ? 12 : 8, ' + fine + '?25:near ? 7 : 5,',
    )
    s = once(s, '[-0.8, 3.3]], near ? 12 : 8);', '[-0.8, 3.3]], ' + fine + '?40:near ? 12 : 8);')
    s = once(
      s,
      'length: 9 }, (_, i) => { const a = i / 8 * knTau; return [-1.5',
      'length: ' + fine + '?33:9 }, (_, i) => { const a = i / (' + fine + '?32:8) * knTau; return [-1.5',
    )
    s = once(s, '0.2, { seg: 4, cap: "", up: [1, 0, 0] });', '0.2, { seg: ' + fine + '?9:4, cap: "", up: [1, 0, 0] });')
    return s
  })
  patch('eras/src/04zq3-guns.js', (s) => {
    s = gear(s, 'rfRifleOf')
    s = gear(s, 'rfMGun')
    s = before(s, '    rfMagazine(p, K.mag, K.foot,', 'studioCarbine(p,K,n)')
    s = before(s, '    p.on(23).use("linen", 0x8d7c52),', 'studioSupport(p)')
    s = after(
      s,
      '    p.use("bone", foot), p.box(0, e[1] + 0.1, e[2] - 0.3, w * 2.3 * f, d * 2.25, 1.3); if (p.far) return;',
      'studioMagazine(p,at,w,d)',
    )
    s = after(
      s,
      '    p.use("steel", 0x33373b), p.box(0, y - 0.6, z0 - 0.7, 3.4, 4.6, 0.9), p.box(0, y + 0.45, z1 - 0.1, 3.5, 4.0, 0.6);',
      'studioGrip(p,z1+.4,z0-1.13,y+.37,y-.51,1.439,1.699)',
    )
    s = before(s, '    const n = Math.round((y1 - y0) / 1.5);', 'studioRail(p,y0,y1,z,w)')
    return s
  })
}
