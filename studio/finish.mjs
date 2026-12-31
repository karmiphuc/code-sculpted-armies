// Small attachment points keep kit-specific assumptions visible. Everything below
// edits the build output exclusively. A changed host signature fails prepare().
export function finish(patch, once, local) {
  const hook = (file, needle, call) => patch(file, (s) => once(s, needle, call + '\n' + needle))
  const gear = 'eras/src/04zs1-gear.js',
    service = 'eras/src/04zs-service.js'
  patch('src/03z-clarity.js', (s) => {
    // Loose troop vertices have already moved with their bones. Restore
    // the face chart's frame for sampling only, never for gl_Position.
    s = once(s, 'uniform float knOpen;', 'uniform mat4 studioToHead; uniform float knOpen;')
    s = once(
      s,
      'vObj=position;',
      `vObj=position;studioSlope=abs(normal.x);
        if(studioToHead[3].w>.5 && uv.x< -260. && mod(skin.w,32.)==7.){
          vObj=(studioToHead*vec4(position,1.)).xyz;
          studioSlope=abs((mat3(studioToHead)*normal).x);
        }`,
    )
    const varying = 'varying vec3 vObj;'
    if (s.split(varying).length !== 3) throw Error('Expected bind coordinates in both shaders')
    s = s.replaceAll(varying, varying + ' varying float studioSlope;')
    s = once(
      s,
      '  var Y4 =',
      '  var studioToHead = {value: new Float32Array(16)}, studioCast = { value: 0 }, studioInk = { value: 1 }, studioUseRelief = {value: 0}, studioRelief = { value: null }, studioStrands = {value: null}, studioTip = {value: new Float32Array(4)}, studioAlar = {value: new Float32Array(4)}, studioRim = {value: new Float32Array(3)}, studioCorneaLight = {value: new Float32Array(4)}, studioWhite = {value: new Float32Array(2)}, studioEarAnchor = {value: new Float32Array(4)}, studioTissue = {value: new Float32Array(4)};\n  var Y4 =',
    )
    s = once(
      s,
      '{ knBones, knPivots, knNow, knBolden, knCalm, knPix,',
      '{ studioToHead, studioCast, studioInk, studioRelief, studioStrands, studioUseRelief, studioTip, studioAlar, studioRim, studioEarAnchor, studioTissue, studioCorneaLight, studioWhite, knBones, knPivots, knNow, knBolden, knCalm, knPix,',
    )
    s = once(
      s,
      'uniform sampler2DArray knSquares;',
      'uniform float studioCast; uniform float studioInk; uniform float studioUseRelief; uniform vec4 studioTip; uniform vec4 studioAlar; uniform vec3 studioRim; uniform vec4 studioTissue; uniform vec4 studioEarAnchor; uniform vec4 studioCorneaLight; uniform vec2 studioWhite; uniform sampler2DArray studioRelief; uniform sampler2DArray studioStrands; uniform sampler2DArray knSquares;',
    )
    s = once(
      s,
      '        vec4 kT;\n        // Rings',
      local('sculpt/grain.glsl') + '\n        vec4 kT;\n        // Rings',
    )
    s = once(
      s,
      '        kC*=mix(kShade,1.,.5*vCalm);',
      '        if(studioInk>.5 && kM==20) kShade=mix(kShade,.92,studioScale*.65);\n        kC*=mix(kShade,1.,.5*vCalm);',
    )
    // The uncovered hair chart stores coverage in the kit's road-dust channel.
    s = once(
      s,
      '}else kC=mix(kC,vec3(.25,.20,.13)',
      '}else if(!(studioInk>.5 && kM==8 && vKn.x>75.)) kC=mix(kC,vec3(.25,.20,.13)',
    )
    return once(s, '        diffuseColor.rgb=kC;', local('sculpt/surfaces.glsl') + '\n        diffuseColor.rgb=kC;')
  })
  // Keep the roll on the bag and steer its straps around the base of
  // the skull. The large fur tippet should sit on the shoulder plates.
  patch('src/04wz-gear.js', (s) => {
    const anchor = '  function knTrail(p) {'
    const start = '    p.use("wool", 1, 1), p.tube([[-25, 144.6, -23]'
    const stop = '    p.use("steel", knPot.iron), p.at(0, 122, -34.6,'
    s = once(
      s,
      anchor,
      '  function knTrail(p,realm) { if (studioUse(p) && studioCut.portrait) return studioPack(p,realm);',
    )
    s = once(s, start, '    if (studioUse(p)) studioRoll(p,realm); else {\n' + start)
    return once(s, stop, '    }\n' + stop)
  })
  patch('src/04v-kit.js', (s) => {
    const fur =
      '[[139, 22.4, 17.4, 17.6, -2], [144, 23.4, 17.6, 18.6, -2], [149, 19.4, 15, 17.8, -2], [153, 12, 10.6, 13.6, -1.4]]'
    const fitted =
      '[[139, 22.4, 17.4, 17.6, -2], [144, 21.45, 17.6, 18.6, -2], [146.85, 18.5, 15, 17.8, -2], [149, 12, 10.6, 13.6, -1.4]]'
    s = once(s, fur, 'studioUse(p) ? ' + fitted + ' : ' + fur)
    s = once(
      s,
      'if (fur) p.use("fur", fur), p.on(knCoatBone)',
      'if (fur) p.use("fur", fur), p.on(studioUse(p) ? studioCapeBone : knCoatBone)',
    )
    const gorget = 'function knGorget(p, { hex = knPot.steel, mat = "steel", hi = 158, trim = null } = {}) {'
    return once(s, gorget, gorget + ' if (studioUse(p)) hi=Math.min(hi,151.85);')
  })
  patch('src/04w-arms.js', (s) =>
    once(
      s,
      '[156, 5.8, 5.4, 6.2, 0]',
      '[156, 5.8, 5.4, 6.2, 0], ...(studioUse(p)?[[159,5.9,5.5,6.6,.2],[161,5.4,5.1,6.1,.3]]:[])',
    ),
  )
  patch(service, (s) =>
    once(s, 'function rsChin(p) {', 'function rsChin(p) { if(studioUse(p)) return studioHarness(p);'),
  )
  patch(service, (s) => {
    // Route only the studio sitter through our sculpt. In particular, do not
    // paint a second set of shadows and stubble onto the custom skin.
    // A gaiter or glasses attached to the face piece itself cannot be
    // hidden by dropping the helmet mesh. Uncover the original as well.
    const face = '  function rsFace(p, o) {'
    s = once(s, face, face + ' if (studioCut.uncover || studioCut.study) o={...o, mask:0};')
    const head = 'if (!p.far) rsHeadNear(p, o);'
    s = once(s, head, 'const sitter = studioUse(p); if (!sitter && !p.far) rsHeadNear(p, o);')
    const end = 'if (p.far) return rsStubble(p, from, faced, o);'
    return once(s, end, 'if (sitter) return; ' + end)
  })
  hook(
    gear,
    '    if (more === 2) rsShades(p); rsChin(p);',
    '    if (studioUse(p)) studioHelmet(p, kind, more, at, near, lo, high);',
  )
  hook(gear, '    if (k > 0 && !p.far) p.use("bone", 0x1f2221)', '    if (studioUse(p)) studioHeadset(p, k);')
  hook(
    service,
    '    p.use("bone", 0x26292a), p.box(-9.8, 172.4, -1.4, 1.8, 3.0, 2.6)',
    '    if (studioUse(p)) studioCap(p, at);',
  )
  hook(
    service,
    '    // The big shape\n    if (role === "radio")',
    '    if (studioUse(p)) studioFieldDress(p, look, role, rolled, scarf);',
  )
  hook(
    'src/04xr-japan.js',
    '      plate && (p.use("steel", P.steel), p.grid(p.far ? 4 : 9',
    '      if (plate && studioUse(p)) studioBrowPlate(p);',
  )
  patch('src/04w-arms.js', (s) => {
    const sallet = 'function knSallet(p, { hex = knPot.steel, visor = 1, bevor = 1, plume = 0, trim = null } = {}) {'
    return once(s, sallet, sallet + ' if (studioUse(p)) return studioSallet(p,hex,visor,bevor,plume,trim);')
  })
  patch('src/04xr-spain.js', (s) => {
    const collar = 'function frill(p, big = 0) {'
    const doublet =
      'p.on(knTorsoBone), p.loft([[148.4, 11.4, 7.8, 9.1, -1.5], [152.6, 9.1, 8.2, 9.2, -1.0], [156, 8.4, 8.4, 9.0, -0.4]], { seg: 13, thick: 0.6 })'
    s = once(
      s,
      doublet,
      '(studioUse(p)? p.on(knTorsoBone).loft([[146.4,12.5,8.7,9.8,-1.5],[149.1,9.4,8.6,9.2,-1],[151.4,8.3,8,8.9,-.53]], {seg:20,thick:.46,tilt:-.14}) : (' +
        doublet +
        '))',
    )
    return once(s, collar, collar + ' if (studioUse(p)) return studioRuff(p,big,P.cream);')
  })
  patch('src/04xr-spain.js', (s) => {
    // The original morion body stays available for the game and the left side of the wipe.
    const a = '      p.grid(p.seg(20, 10), p.far ? 2 : 4, (s, t, o) => brim(s, t, o), { thick: 0.6 });'
    const b =
      '      const crest = (a, h) => [0, 172 + Math.sin(a) * (12.4 + 7.4 * h * comb), Math.cos(a) * (11.6 + 1.8 * h)];'
    const c = '      plume && knOstrich(p, { at: [4.5, 178.6, -8],'
    s = once(s, b, '')
    s = once(
      s,
      a,
      b + '\n      if (studioUse(p) && studioCut.portrait) studioMorion(p,brim,crest,hex,trim,comb); else {\n' + a,
    )
    return once(s, c, '      }\n' + c)
  })
  patch('src/04xr-rome.js', (s) => {
    const a = 'function knBristle(p, { cross = 0, h = 9.6, hex = knSun, dye = 1, tail = 1 } = {}) {'
    const b = '      p.on((x, y) => [3, 4, 0.55 + 0.45 * knStep(152, 163, y)]).use(metal, hex)'
    s = once(s, a, a + ' if (studioUse(p) && studioCut.portrait) return studioCrest(p,cross,h,hex,dye,tail);')
    s = once(
      s,
      b,
      '      if (studioUse(p) && studioCut.portrait) { studioRomanCheek(p,plate,k,trim,metal,hex); continue; }\n' + b,
    )
    // Wrap the two scale and mail crossbow kits over their cloak pins.
    // Keep the roll below the helmet and slope it back over the shoulder.
    const scarf = 'function knFocale(p, { hex = 1, dye = 1, off = 0'
    s = once(s, scarf, scarf + ', padded = false')
    for (const [off, next] of [
      [1.8, 'knSash'],
      [1.4, 'knWaistband'],
    ]) {
      const wear = `knFocale(p, { hex: sun, off: ${off} }), ${next}`
      s = once(s, wear, wear.replace('hex: sun', 'hex: sun, padded: studioUse(p)'))
    }
    const collar = '[147.6, 12.4 + off, 13.4 + off, 13.2, -0.6], [152.6, 11.0, 11.4, 12.6, -0.4], '
    const rim = '[156.4, 9.0, 9.4, 10.6, 0]'
    const rolled = '[147.6,13.6+off,14.55+off,14.1,-.6],[151.65,13.45,12.9,13.6,-.3],[152.2,8.6,8.4,10.6,-.14]'
    const plain = collar + 'studioUse(p) ? [152.0,7.9,8.1,10.3,-.14] : ' + rim
    s = once(s, collar + rim, `...(padded ? [${rolled}] : [${plain}])`)
    return once(s, '[164.8, 10.9, 11.9, 12.9, 0]', '[studioUse(p)?165.53:164.8, 10.9, 11.9, 12.9, 0]')
  })
  const east = 'src/04xr-jade.js'
  const portrait = 'studioUse(p) && studioCut.portrait'
  patch(east, (s) => {
    const bracers = 'function bracers(p, { hex = clay, mat = "leather", trim = [ochre, 0], from = 1.24 } = {}) {'
    s = once(s, bracers, bracers + ' if (' + portrait + ') return studioBracers(p,from,mat,hex,trim);')
    const beads = 'function knEastBeads(p, off = 5.4, hex = 0x4a2a18) {'
    s = once(s, beads, beads + ' if (studioUse(p)) return studioRosary(p,off,hex);')
    return once(
      s,
      '    if (knot === 1) p.with({ flutter: 0.05 }',
      '    if (' + portrait + ') studioHeaddress(p,cloth,knot,band); else if (knot === 1) p.with({ flutter: 0.05 }',
    )
  })
  patch('src/04xr-fjord.js', (s) => {
    const band = 'paint(p), rings(p, P.bronze, [0.72])'
    s = once(s, band, '(' + portrait + ' ? studioTorque(p,P.bronze) : (' + band + '))')
    // Seat the mail behind the spectacle rims. The eye apertures remain
    // free as the camera passes across the face in either direction.
    s = once(s, 'open: q?.open ?? 0.66', 'open: (' + portrait + ') ? Math.max(q?.open || 0, 1.22) : q?.open ?? 0.66')
    s = once(
      s,
      'mailed(p, q), spect(p, q)',
      'mailed(p, q), (' + portrait + ') && studioMailBinding(p,Math.max(q?.open || 0,1.22)), spect(p, q)',
    )
    const wing = 'const wings = (p, s = 1) => {'
    s = once(s, wing, wing + ' if (' + portrait + ') return studioWings(p,s,171.4,false);')
    s = once(
      s,
      'length: p.far ? 7 : 11 }, (_, i, L) => { const a = i / (p.far ? 6 : 10) * knTau, x = 4.4',
      'length: (' +
        portrait +
        ') ? 49 : p.far ? 7 : 11 }, (_, i) => { const a = i / ((' +
        portrait +
        ') ? 48 : p.far ? 6 : 10) * knTau, x = 4.4',
    )
    s = once(
      s,
      '[[0.8, 0.7]], { seg: 5, cap: "", up: [0, 0, 1] }',
      '[[0.8, 0.7]], { seg: (' + portrait + ') ? 10 : 5, cap: "", up: [0, 0, 1] }',
    )
    const shag =
      'function knShag(p, hex = 0x8a6a48, { low = 134, open = 0.62, over = 0, paws = 0, rag = 3.6, flat = 0 } = {}) {'
    return once(
      s,
      shag,
      shag + ' if (' + portrait + ' && open === .86 && over === 1 && !paws) return studioMantle(p,hex);',
    )
  })
  patch('src/04xr-fjord.js', (s) =>
    once(
      s,
      '    // Brow, muzzle and jaw of the beast stand out',
      '    if (' + portrait + ') return studioPelt(p,hex,bear);\n    // Brow, muzzle and jaw of the beast stand out',
    ),
  )
  patch(gear, (s) => {
    const waist = 'knBelt(p, { hex: rsPot.dark, off, y: 103, metal: 0x3a3f3a, tail: 0, h: 5.0 });'
    s = once(s, waist, 'if (' + portrait + ') studioWaist(p,off); else ' + waist)
    // A frame with the previous "up" parallel to its path collapsed into two slivers.
    const tab =
      'p.tube([[k * 10.4, 154.5, 3.0], [k * 10.4, 154.5, -3.8]], [[1.2, 0.25]], { seg: 4, up: [0, 0, 1], cap: "bt" })'
    s = once(s, tab, '(' + portrait + ' ? p.box(k*10.4,154.55,-.4,2.38,.38,6.8) : ' + tab + ')')
    const visor = 'function rsShades(p) {'
    return once(s, visor, visor + ' if (' + portrait + ') return studioVisor(p);')
  })
  patch(service, (s) => {
    s = once(
      s,
      '    if (!p.far && !rsPot.shoe) { p.use("linen", 0x2b2620); for (const k of xe)',
      '    if (!p.far && !rsPot.shoe && !(' + portrait + ')) { p.use("linen", 0x2b2620); for (const k of xe)',
    )
    const brim = '    p.use("linen", ...(tp ? [rsPot.hat || rsCam(98)] : [0.80, 0.95])), p.grid(p.seg(12, 6), 3,'
    s = once(s, brim, '    if (!(' + portrait + ')) ' + brim.trimStart())
    // In 3.6 rsBareArms in the hand rig owns the exposed forearm.
    // This cape is part of the torso mesh. Handle it like the other
    // removable gear when the user requests an uncovered face on both sides.
    s = once(s, 'function rsCape(p) {', 'function rsCape(p) { if (studioCut.uncover) return;')
    const rag = 'function rsRag(p, x, y, z, nx, ny, nz, len, w, turn, hex) {'
    return once(s, rag, rag + ' if (' + portrait + ') return studioScrim(p,x,y,z,nx,ny,nz,len,w,turn,hex);')
  })
  patch(east, (s) =>
    once(
      s,
      'if (skin !== null) p.use("skin", skin), p.on(knCoatBone)',
      'if (skin !== null) (studioUse(p) ? p.use("linen", 0x45403a) : p.use("skin", skin)), p.on(knCoatBone)',
    ),
  )
  hook(
    east,
    '    if (second && !p.far) for (const k of [-1, 1])',
    '    if (skin !== null && studioUse(p)) studioCollar(p, off, snug, hex, dye);',
  )
  hook(
    'src/04xr-fjord.js',
    '      if (boar) p.use("gild", P.gold)',
    '      if (studioUse(p) && studioCut.portrait) studioSpectacle(p, trim, metal, eyes, keel);',
  )
  const unprotected = '  function knSkinArms(p, c, from = 0.4) {'
  patch('src/04v-kit.js', (s) =>
    once(s, unprotected, unprotected + ' if (' + portrait + ') return studioArms(p, c, from);'),
  )
  patch('src/04x-roster.js', (s) => {
    // The bare suit shares its field recipe and skirt with tunic wearers.
    const start = 'Math.min(1.5, long - 0.2)'
    s = once(s, start, '(' + portrait + ' && mat === "skin") ? 0 : ' + start)
    s = once(
      s,
      '      const s = sleeve || [mat, hex, dye];',
      '      if (' +
        portrait +
        ' && mat === "skin") return studioBareTorso(p, hex, o.v);\n      const s = sleeve || [mat, hex, dye];',
    )
    const a = '      knHands(p, { skin: man.skin, open:'
    return once(
      s,
      a,
      '      if (studioUse(p)) studioHistoric(p, realm, kind, o);\n      ;(' +
        portrait +
        ' ? studioHands : knHands)(p, { skin: man.skin, perch: kind==="falconer", open:',
    )
  })
}
