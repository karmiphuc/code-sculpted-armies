// Keep one source of truth for rig sockets. The sabres, bows, and offhand
// pieces are cut in their existing bone space and still use their existing poses.
export function weapons(patch, once) {
  const hero = 'studioUse(p) && studioCut.portrait'
  patch('src/04w-arms.js', (s) => {
    function cut(prefix, call) {
      const line = s.split('\n').filter((row) => row.startsWith(prefix))
      if (line.length !== 1) throw Error('Expected one definition ' + prefix)
      const end = line[0].indexOf(') {') + 3
      if (end === 2) throw Error('Expected named piece ' + prefix)
      const anchor = line[0].slice(0, end)
      s = once(s, anchor, anchor + ' if (' + hero + ') return ' + call + ';')
    }
    cut('  function knBoss(', 'studioRondel(p,z,R,hex)')
    cut('    sword(p,', 'studioLongsword(p,len,w,guard,two,trim)')
    cut('    shortsword(p,', 'studioGladius(p)')
    cut('    katana(p,', 'studioKatana(p,len,long)')
    cut('    axe(p,', 'studioAxe(p,haft,big,beard)')
    cut('    greataxe(p,', 'studioAxe(p,1,1,1,true)')
    cut('    halberd(p,', 'studioPole(p)')
    cut('    maul(p,', 'studioMaul(p,iron)')
    const glaive = s.split('\n').find((line) => line.startsWith('    glaive(p,'))
    s = once(s, glaive, glaive + ' if(' + hero + ' && japan) return studioNaginata(p,long);')
    const tool = '    tool(p, c, v) {'
    s = once(s, tool, tool + ' if(' + hero + ' && v===3) return studioHoe(p);')
    cut('  function knGun(', 'studioArquebus(p,short,japan)')
    cut('  function knArrow(', 'studioArrow(p,len,feathers,dye,heavy)')
    const stave = '    p.use(kind === "yumi" ? "lacquer" : "wood", T.hex)'
    const end = '    // String: ends ride the stave, middle rides the nock'
    s = once(s, stave, '    if (' + hero + ') studioStave(p,T,at,give,kind); else {\n' + stave)
    s = once(s, end, '    }\n' + end)
    s = once(s, 'w = 0.38 + 1.25 * (p.bold || 0)', 'w = (' + hero + ' ? .135 : .38) + 1.25 * (p.bold || 0)')
    return s
  })
  patch('src/04wz-gear.js', (s) => {
    const round = '    const n = p.far ? 12 : 22, disc = '
    const shape = '    const nu = p.far ? 4 : 8, nv = p.far ? 5 : 10, W = '
    const rim = '    if (!rim) return;'
    s = once(s, round, '    const n = (' + hero + ')?80:p.far ? 12 : 22, disc = ')
    s = once(
      s,
      'p.grid(n, p.far ? 2 : 4, (s, t, o) => { const [a, q] = disc',
      'p.grid(n, (' + hero + ')?15:p.far ? 2 : 4, (s, t, o) => { const [a, q] = disc',
    )
    const segments = '(' + hero + ' ? 80 : p.far ? 12 : 24)'
    s = once(
      s,
      'p.far ? 13 : 25 }, (_, i) => { const q = i / (p.far ? 12 : 24) * knTau;',
      segments + ' + 1 }, (_, i) => { const q = i / ' + segments + ' * knTau;',
    )
    s = once(s, '    boss && knBoss(p, 9,', '    if (' + hero + ') studioRoundRim(p,R); boss && knBoss(p, 9,')
    s = once(s, shape, '    const nu = (' + hero + ')?34:p.far ? 4 : 8, nv = (' + hero + ')?39:p.far ? 5 : 10, W = ')
    s = once(s, rim, rim + ' if(' + hero + ')studioShieldFittings(p,spot,width,h,rimHex,h===104&&z===10);')
    const corners = '    p.tube(line, [[1.35, 1.5]], { seg: 5, up: [0, 0, 1], cap: "" });'
    return once(
      s,
      corners,
      '    if(' +
        hero +
        '){line.length=0; for(let i=0;i<=40;i++) put(1,i/40);for(let i=1;i<=25;i++)put(1-i/25,1);for(let i=1;i<=40;i++)put(0,1-i/40);for(let i=1;i<=25;i++)put(i/25,0);p.use(rim,rimHex||knPot.rawhide);p.tube(line,[[1.23,1.42]],{seg:10,up:[0,0,1],cap:""});return;} ' +
        corners,
    )
  })
  patch('src/04xr-france.js', (s) => {
    const row = '          bag && (p.use("linen", bag), p.loft([[-34, 3.2, 3.2]'
    return once(s, row, '          if (' + hero + ' && !bag) return studioBundle(p,n,long,false);\n' + row)
  })
  patch('src/04xr-spain.js', (s) => {
    const begin = '    function rest(p) { p.on(knB.chest), p.at(2, 104, -17.4, -0.05, 0, 0.42, () => {'
    return once(s, begin, begin + ' if(' + hero + ') return studioStand(p);')
  })
  patch('src/04x-roster.js', (s) => {
    const bird = '  function knHawk(p) {',
      glove = '  function knHawkGlove(p) {'
    s = once(s, bird, bird + ' if(' + hero + ')return studioHawk(p);')
    return once(s, glove, glove + ' if(' + hero + ')return studioHawkGlove(p);')
  })
  patch('src/04v-kit.js', (s) => {
    const flasks = 'p.tube([[x, y - 1, z], [x, y - 2.4, z + 0.3]'
    s = once(s, flasks, 'if(' + hero + '){studioFlask(p,x,y,z,i);continue;} ' + flasks)
    const row = '      const L = bolts ? 26 : 46;'
    return once(s, row, row + ' if (' + hero + ' && !bolts && hip) return studioBundle(p,9,L,true);')
  })
}
