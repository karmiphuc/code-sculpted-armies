// Keep the articulation of a pauldron and the profile of a torso as the
// source for their decoration. Draw the close-up trim on those very surfaces.
export function platework(patch, once) {
  const H = '(studioUse(p) && studioCut.portrait)'
  patch('src/04v-kit.js', (s) => {
    const replace = (a, b) => (s = once(s, a, b))
    replace(
      'sheet = (arc, r) => p.on(knTorsoBone).grid(p.seg(12, 6), p.far ? 4 : 8, (s, t, o) => {',
      'sheet = (arc, r) => { const inspect=' + H + ', shape=(s,t,o)=>{',
    )
    replace(
      '    }, { thick: 0.8 });\n    p.use(mat, hex, dye), sheet([-1.62',
      '    }; p.on(knTorsoBone).grid(inspect?44:p.seg(12,6),inspect?21:p.far?4:8,shape,{thick:.8}); if(inspect) p.with({mat:p.mat,col:p.col,dye:p.dye},()=>studioCuirass(p,shape,arc[0]>0,lo,hi,trim,mat)); };\n    p.use(mat, hex, dye), sheet([-1.62',
    )
    // Replace the five-point front edge with a rolled edge following the neck.
    replace(
      '    if (trim) p.use("brass", trim), p.on(knTorsoBone), knGirdle(p, lo - 0.6,',
      '    if (trim && !' + H + ') p.use("brass", trim), p.on(knTorsoBone), knGirdle(p, lo - 0.6,',
    )
    replace(
      'const cols = p.seg(rows > 2 ? 14 : 10, 6), shape =',
      'const inspect=' + H + ', cols = inspect ? (rows>2?32:22) : p.seg(rows > 2 ? 14 : 10, 6), shape =',
    )
    replace(
      'p.grid(cols, p.far ? Math.ceil(rows / 2) : rows, (q, t, o)',
      'p.grid(cols, inspect ? rows*2 : p.far ? Math.ceil(rows / 2) : rows, (q, t, o)',
    )
    replace(
      '    };\n    for (let i = lames - 1; i >= 0; i--) plate(',
      '      if(inspect)studioPauldron(p,shape,rows,trim,u0);\n    };\n    for (let i = lames - 1; i >= 0; i--) plate(',
    )
    for (const r of ['6.4', '5.2']) {
      const row = 'p.grid(6, 2, (s, t, o) => { const a = s * 2 * Math.PI, r = t * ' + r + ';'
      replace(row, row.replace('6, 2,', H + '?28:6, ' + H + '?5:2,'))
    }
    replace('6.6, 6.6, 7.2, 9, 5)', '6.6, 6.6, 7.2, ' + H + '?22:9,' + H + '?10:5)')
    replace('7.6, 7.3, 7.3, 10, 6)', '7.6, 7.3, 7.3, ' + H + '?22:10,' + H + '?10:6)')
    replace(
      '    if (hand) p.use(mat, hex, dye), p.at(',
      '    if(elbow&&' + H + ') studioHub(p,k,x+k*5.4,y,z+.6,trim,false);\n    if (hand) p.use(mat, hex, dye), p.at(',
    )
    replace(
      '    if (foot) p.use(mat, hex, dye), p.on(b + 2)',
      '    if(knee&&' +
        H +
        ') { p.on(b,b+1,.5); studioHub(p,k,x+k*6.2,y-.6,z,trim,true); }\n    if (foot) p.use(mat, hex, dye), p.on(b + 2)',
    )
    replace(
      '[9.4, 6.5, 6.7]], { seg: 10, thick: 0.6 }), p.on(b + 2);',
      '[9.4, 6.5, 6.7]], { seg: ' +
        H +
        '?28:10, thick: 0.6 }), p.on(b + 2);\n      if(' +
        H +
        ')return studioGauntlet(p,k,b,mat,hex,dye,trim);',
    )
    const buckle = 'p.box(0, y, 11.4 + off, 5, h + 1.4, 1.2);'
    replace(buckle, H + '&& y!==103 ? studioBuckle(p,y,off,h,hex,metal,tail) : ' + buckle)
    replace(
      '    if (tail) p.use("leather", hex), p.on(knB.front),',
      '    if (tail && !(' + H + '&& y!==103)) p.use("leather", hex), p.on(knB.front),',
    )
    replace(
      '    if (pouch) p.use("leather", knPot.tan), p.on(knB.hips, knB.thighR, 0.4),',
      '    if (pouch && ' +
        H +
        ')studioPurse(p,y,off,metal); else if (pouch) p.use("leather", knPot.tan), p.on(knB.hips, knB.thighR, 0.4),',
    )
    replace(
      '      p.use("leather", hex), p.tube([[0, 4, 0], [0, -len, 0]],',
      '      if(' +
        H +
        ') return studioScabbard(p,len,hex,hilt); p.use("leather", hex), p.tube([[0, 4, 0], [0, -len, 0]],',
    )
    replace(
      '    for (const f of [1, 0]) { const L = Array.from({ length: N + 1 },',
      '    if(' +
        H +
        ') return studioBaldric(p,k,on,wide,hex);\n    for (const f of [1, 0]) { const L = Array.from({ length: N + 1 },',
    )
    const throat = 'if (studioUse(p)) hi=Math.min(hi,151.85);'
    replace(throat, throat + ' if(' + H + ')return studioGorget(p,hi,hex,trim,mat);')
    const pin = 'p.ball(0, 146.6, 12.4, 2.2, 2.2, 1.2, 7, 4);'
    replace(pin, H + '?studioFibula(p):' + pin)
    const under = '    upper && knLimb(p, k, false, 0.30, 0.84,'
    replace(
      under,
      '    if(' +
        H +
        ') p.with({mat:p.mat,col:p.col,dye:p.dye},()=>studioGussets(p,k,upper,elbow,under,trim));\n' +
        under,
    )
    return s
  })
  patch('src/04xr-dune.js', (s) => {
    const turn = 'p.at(3.4, 104, 12.6 + off, 0, 0, -0.30, () => {'
    return once(s, turn, turn + ' if(' + H + ')return studioJambiya(p,off);')
  })
  patch('src/04xr-fjord.js', (s) => {
    const horn = '    if (horn) p.use("bone", 0xd8c8a0)'
    return once(s, horn, '    if(horn&&' + H + ')studioHorn(p,off,metal);else if(horn)p.use("bone",0xd8c8a0)')
  })
  patch('src/04xr-france.js', (s) => {
    const rim = 'T.hip(p, th, y, off + 1, () => { p.use("steel", P.steel)'
    s = once(
      s,
      rim,
      'T.hip(p, th, y, off + 1, () => { if(' + H + ')return studioBuckler(p,P.steel); p.use("steel", P.steel)',
    )
    const purse = 'purse(p, th = -0.75, off = 5, hex = P.tan) { T.hip(p, th, 103, off, () => {'
    s = once(s, purse, purse + ' if(' + H + ')return studioBagClasp(p,hex);')
    const hoop = '          for (let i = 0; i < L; i++) p.on(knPlateBone(k, 0.30 + 0.58 * i / L))'
    const disc = 'p.at(k * 16.4, 137.4, 12.4, 0.10, k * 0.42, 0, () => {'
    s = once(s, hoop, '          if(' + H + ')return studioSpaulder(p,k,hoop,L,hex,trim);\n' + hoop)
    return once(s, disc, disc + ' if(' + H + ')return studioBesagew(p,hex,trim,k);')
  })
  patch('src/04x-roster.js', (s) => {
    const bracer = '  function knBracer(p) {',
      apron = '  function knApronLong(p, hex) {'
    s = once(s, bracer, bracer + ' if(' + H + ')return studioArcheryGuard(p);')
    s = once(s, apron, apron + ' if(' + H + ')return studioApron(p,hex);')
    const start =
      '    p.use(mat, hex, dye).on(knTorsoBone), p.grid(n, 2, (s, t, o) => {\n      const th = s * knTau, sn = Math.sin(th), cs = Math.cos(th), y = 124 + 21'
    const end = '    });\n    tail && p.with({ flutter: 0.05 }'
    s = once(
      s,
      start,
      start
        .replace('p.use(mat, hex, dye).on(knTorsoBone), p.grid(n, 2,', 'const sash=')
        .replace('const sash= (s,', 'const sash=(s,'),
    )
    s = once(
      s,
      end,
      '    }; p.use(mat,hex,dye).on(knTorsoBone).grid(' +
        H +
        '?82:n, ' +
        H +
        '?8:2, sash); if(' +
        H +
        ') studioSash(p,sash,wide,mat,hex,dye);\n    tail && p.with({ flutter: 0.05 }',
    )
    return s
  })
  patch('src/04xr-japan.js', (s) => {
    const insert = (anchor, body) => (s = once(s, anchor, 'if(' + H + ') ' + body + '; ' + anchor))
    insert('const way = (t) => [0, 8 - (len + 8) * t, 6.4 * t * t]', 'return studioDaisho(p,len,hilt,i,rich)')
    insert(
      'p.use(fur && !i ? "fur" : "lacquer", fur && !i ? fur : i ? 0x3a1f14 : hex)',
      'return studioDaisho(p,len, i?11:22,i,0,hex,drawn&&!i,fur&&!i?fur:0)',
    )
    insert(
      'const sheet = (y0, y1, z) => knEastSlat(p, p.far ? 2 : 6, 1,',
      'return studioSode(p,W,H,bend,n,laces[lace],hex,trim,studs)',
    )
    insert('mon && mon < 3 && knEastMon(p, { y: 126,', 'studioSamuraiStraps(p)')
    insert('p.at(x + lean, top - 1.6, -33, 0.10, Math.PI, 0,', 'studioStandard(p,x,lean,top,w,h)')
    insert(
      'const n = make === "plain" ? 1 : p.far ? 2 : 5, lo = 104.6,',
      'studioKozane(p,make,off,trim,mon,laces[lace])',
    )
    insert('trim && (p.use("gild", trim), sheet(top - H - 1.5,', 'studioKusazuri(p,put,a0,a1,top,rows,step,trim)')
    insert('if (trim) p.use("gild", trim), knEastTube(p, k, false, 1.20,', 'studioKote(p,k,trim,lie)')
    return s
  })
  patch('src/04xr-rome.js', (s) => {
    const row = '    for (let i = 0; i < n; i++) { const y0 = 96.4 + i * 5.7;'
    return once(s, row, '    if(' + H + ') return studioLorica(p,n,hex,trim);\n' + row)
  })
}
