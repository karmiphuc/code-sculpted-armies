// This stage runs in the kit's own scope. Its bundled Three.js uses short local names.
const field = (() => {
  const THREE = { Scene: Po, WebGLRenderer: t0, HemisphereLight: da, DirectionalLight: Ks, PerspectiveCamera: bs }
  const canvas = document.querySelector('#stage')
  const gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true })
  gl.setClearColor(0, 0)
  gl.shadowMap.enabled = true
  gl.shadowMap.type = 1
  gl.shadowMap.autoUpdate = false
  const scene = new THREE.Scene()
  const cam = new THREE.PerspectiveCamera(18, 1, 2, 1500)
  const sky = new THREE.HemisphereLight(0xe0ecff, 0xe3bd9f, 0.81)
  const key = new THREE.DirectionalLight(0xffe7cf, 2.24)
  const rim = new THREE.DirectionalLight(0xb5dcff, 2.96)
  const fill = new THREE.DirectionalLight(0xc7d5e3, 0.34)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -63, right: 63, bottom: -63, top: 63, near: 10, far: 640 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias = -0.00018
  key.shadow.normalBias = 0.11
  key.shadow.radius = 3
  scene.add(sky, key, key.target, rim, fill)
  rim.position.set(140, 65, -174)
  fill.position.set(60, 33, 90)
  const cards = studioCatalog
  // A translucent contact plane is evaluated in world space. It follows each
  // foot as it lifts, so a lifted boot never stamps a solid oval on the floor.
  const ink = new Qn({
    transparent: true,
    depthWrite: false,
    uniforms: { left: { value: [10, 0, 2] }, right: { value: [-10, 0, 2] }, side: { value: 1 } },
    vertexShader: `varying vec2 floorXZ;
      void main(){
        floorXZ=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `varying vec2 floorXZ;
      uniform vec3 left,right;
      uniform float side;
      float foot(vec3 q) {
        float up=max(q.y,0.);
        vec2 p=(floorXZ-q.xz)/vec2(8.5+up*.52,15.8+up*.48);
        return .74*exp(-dot(p,p)-.098*up);
      }
      void main(){
        vec2 dir=vec2(side*.74,-.66);
        vec2 spot=floorXZ-dir*16.;
        vec2 u=vec2(dot(spot,dir)/44.,dot(spot,vec2(-dir.y,dir.x))/25.);
        float a=.45*exp(-dot(u,u))+.18*exp(-dot(floorXZ,floorXZ)*.00026);
        gl_FragColor=vec4(.018,.026,.026,min(.96,a+foot(left)+foot(right)));
      }`,
  })
  const floor = new ci(new jn(500, 500), ink)
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.035
  floor.frustumCulled = false
  floor.renderOrder = -1
  scene.add(floor)
  const state = {
    index: 0,
    variant: 0,
    uncover: false,
    mode: 'new',
    height: 61,
    yaw: -0.28,
    pitch: 0.05,
    shift: 0,
    focus: 0,
    slot: 0,
    roll: 0.235,
    pan: 0,
    offset: 0,
    wipe: 0.5,
    quality: 'portrait',
    skinDetail: true,
    pose: 'rest',
    light: 0,
  }
  let models = [],
    w = 0,
    h = 0,
    dirty = true
  const dispose = () => {
    for (const { actor, d } of models) {
      actor.removeFromParent()
      for (const m of d.loose) {
        m.geometry.dispose()
        m.knSrc.dispose()
      }
    }
    knPieces.clear()
    knWaiting.clear()
    models = []
  }
  function assemble(after) {
    studioCut.on = after
    const bind = state.quality === 'model' || state.quality === 'clay'
    studioCut.bind = bind
    studioCut.uncover = state.uncover || state.quality === 'model'
    studioCut.study = state.quality === 'clay'
    studioCut.portrait = state.quality === 'portrait' || bind
    const itemView = state.focus === 4,
      pose = itemView || bind ? 'rest' : state.pose
    studioCut.effort = pose === 'ready' ? 0.58 : pose === 'action' ? 1 : 0
    knPieces.clear()
    const [home, title, serial, army, kind] = cards[state.index]
    const service = home === 'Service',
      seed = state.seed ?? (state.variant ? studioFaces[kind][state.variant - 1] : serial)
    rsRoleOf = () => kind
    rsLook = 'mix'
    const actor = ya(
      service ? 'militia' : kind,
      service ? 'vale' : home.toLowerCase(),
      Ui[army - 1],
      kind === 'villager' ? 2 : 1,
      seed & 3,
      0,
      kind === 'villager',
      seed,
    )
    const d = l0.get(actor)
    if (service) {
      const plan =
        pose === 'rest'
          ? [
              [0, 'hold', 'low'],
              [8, 'end'],
            ]
          : pose === 'ready'
            ? [
                [0, 'hold', 'aim'],
                [8, 'end'],
              ]
            : pose === 'stride'
              ? rfPlans.rifle
              : rfPlans[kind]
      const player = rfPlayer(d, plan)
      const stop =
        pose === 'rest' || pose === 'ready'
          ? 2
          : pose === 'stride'
            ? 2.4
            : { rifle: 13.32, leader: 17.48, gunner: 12.4, radio: 11.61, marksman: 16.47, rocket: 5.4 }[kind]
      while (player.t < stop - 1e-5) player.tick(1 / 60)
    } else {
      const acts = knGa.acts(d)
      const act =
        pose === 'rest'
          ? 'stand1'
          : pose === 'stride'
            ? 'walk'
            : pose === 'ready'
              ? kind === 'villager'
                ? 'carry'
                : acts.find((a) => a.startsWith('ready'))
              : kind === 'villager'
                ? 'work'
                : acts.find((a) => a.startsWith('attack')) || 'shoot'
      let sample
      knGa.play(actor, act ?? 'stand1', 12, (i) => {
        if (i === 4) sample = d.B.slice()
      })
      d.B.set(sample)
    }
    knLoosen(actor, army)
    actor.scale.setScalar(1 / (d.cm * d.big))
    for (const m of d.loose) {
      if (state.uncover && !/^(body|face|bare|worker)\//.test(m.name)) m.visible = false
      m.castShadow = m.receiveShadow = true
      m.frustumCulled = false
    }
    const rack = fieldRack.list(d, kind)
    if (bind) {
      actor.children.find((c) => c.name === 'man').scale.setScalar(d.cm * d.big)
      const head = d.loose.find((m) => m.name.startsWith('face/'))
      fieldRack.mount(d, { key: head.name, form: 'front', axis: 0 }, 0)
    } else if (itemView) {
      actor.children.find((c) => c.name === 'man').scale.setScalar(d.cm * d.big)
      if (!Number.isInteger(state.slot) || !rack[state.slot]) state.slot = 0
      fieldRack.mount(d, rack[state.slot], state.roll)
    }
    const pos = (x, y, z, j = 4) =>
      [0, 4, 8].map((i) => {
        const off = 12 * j + i,
          b = d.B
        return (x * b[off] + y * b[off + 1] + z * b[off + 2] + b[off + 3]) * (i === 4 ? 1 : d.wide)
      })
    const anchor = bind ? [0, 164.2, 1] : pos(0, 164.2, 1)
    let low = Infinity,
      high = -Infinity
    for (const mesh of d.loose)
      if (mesh.visible) {
        const P = mesh.geometry.attributes.position.array
        for (let i = 1; i < P.length; i += 3) {
          low = Math.min(low, P[i])
          high = Math.max(high, P[i])
        }
      }
    scene.add(actor)
    // Bone four is the head. The loose portrait is posed on the CPU,
    // while the mounted head study is already in its original coordinates.
    const toHead = cam.matrixWorld
      .clone()
      .set(...d.B.slice(48, 60), 0, 0, 0, 1)
      .invert()
    return { actor, d, anchor, after, pos, low, high, rack, toHead }
  }
  const procedural = new Map()
  // Reuse two GPU textures across the entire roll. A comparison can flip
  // between its two maps without rebuilding geometry or uploading again.
  const baseSkin = {},
    detailedSkin = {}
  let activeRelief,
    localSkin = false,
    canCompareSkin = false
  function selectRelief() {
    const [, , serial, , kind] = cards[state.index]
    const seed = state.seed ?? (state.variant ? studioFaces[kind][state.variant - 1] : serial)
    const id = studioCasting[cards[state.index][0].toLowerCase() + '/' + kind]?.[seed]
    const { width, height, fields, primary, secondary } = studioSurfaceAtlas
    const sources = studioReadings[id]?.source
    studioUseRelief.value =
      (fields ? fields[id] || sources : studioReadings[id]) &&
      (state.quality === 'portrait' || state.quality === 'model')
        ? 1
        : 0
    // The seed decides the actor even if the visible variant disagrees.
    // Reference-fitting mode keeps its original, single calibrated material.
    canCompareSkin = !fields && !!studioReadings[id]
    const finish = canCompareSkin && state.skinDetail
    localSkin = finish && id !== kind
    const slot = finish ? detailedSkin : baseSkin
    if (!studioUseRelief.value || (activeRelief === slot && slot.id === id)) return
    const decode = (source) =>
      typeof Uint8Array.fromBase64 === 'function'
        ? Uint8Array.fromBase64(source)
        : Uint8Array.from(atob(source), (v) => v.charCodeAt(0))
    const read = (key) => {
      if (fields) return decode(fields[key])
      if (!procedural.has(key)) procedural.set(key, studioGrain(width, height, key, studioReadings[key]))
      return procedural.get(key)
    }
    if (!studioStrands.value) {
      const brush = new Dc(decode(studioGrowthMap), 512, 512, 1)
      brush.magFilter = Ji
      brush.minFilter = Ss
      brush.wrapS = brush.wrapT = Io
      brush.generateMipmaps = true
      brush.anisotropy = 4
      brush.needsUpdate = true
      studioStrands.value = brush
    }
    const D = studioReadings[id]
    const { C, rise, toX, toZ, sz } = studioSkullSections(D)
    studioTip.value.set([C[8], rise(161.39), 0.5 * (D.nose[3] - D.nose[2]) * D.frame[5], toX(D.nose[0])])
    // Register the rim under the wing at the same tip used by the
    // relief sampler. The two cameras have independent vertical scales.
    const [front, inside, crown, high, rear, outside] = D.alar
    const correction = rise(161.39) - rise(164.35) + (D.side[2] - D.side[1]) * sz
    const diameter = 0.5 * D.frame[5] * (D.nares[0][3] + D.nares[1][3] - D.nares[0][6] - D.nares[1][6])
    studioAlar.value.set([front, crown, rear, diameter])
    studioRim.value.set([inside + correction, high + correction, outside + correction])
    studioTissue.value.set([D.tissue[0], D.throat[3], D.tissue[2], rise(152.32)])
    const [topZ, top, , , lobeZ, lobe, root] = D.shell
    studioEarAnchor.value.set([
      toZ(lobeZ),
      rise(152.32) + (D.side[5] - lobe) * sz,
      toZ((topZ + root) * 0.5),
      (lobe - top) * sz,
    ])
    // The iris shader uses units of 1.256 per iris diameter.
    const [pupil, w, h, light, temple, nose] = D.light
    const lens = 0.0628 / (D.frame[5] * D.iris)
    studioCorneaLight.value.set([pupil * lens, w * lens, h * lens, light / 160])
    studioWhite.value.set([temple * 0.01, nose * 0.01])
    activeRelief = slot
    if (slot.id === id) {
      studioRelief.value = slot.texture
      return
    }
    let data
    if (!finish) data = sources ? studioBlendRelief(sources, width, height, read) : read(id)
    else if (primary?.[id]) data = decode(primary[id])
    else if (secondary?.[id]) data = decode(secondary[id])
    else {
      // Mixed sitters need their own fine grain. Only the 26 reusable donor
      // layers belong in the shared cache. Never write to a donor's bytes.
      const grain = sources ? studioGrain(width, height, id, D) : read(id)
      const measured = (key) => decode(primary[key] ?? secondary[key])
      data =
        sources && secondary
          ? studioCastFinish(width, height, D, studioReadings, measured, grain)
          : studioComplexion(width, height, D, grain)
    }
    if (!slot.texture) {
      const tex = new Dc(new Uint8Array(width * height * 4), width, height, 1)
      tex.magFilter = Ji
      tex.minFilter = Ss
      tex.generateMipmaps = true
      tex.anisotropy = 4
      slot.texture = tex
    }
    const tex = slot.texture,
      bytes = tex.image.data
    for (let i = 0; i < data.length; i += 2) {
      const at = i * 2
      bytes[at] = data[i]
      bytes[at + 1] = data[i + 1]
      const gx = (data[i + 2] ?? 128) - (data[i - 2] ?? 128)
      const gy = (data[i + width * 2] ?? 128) - (data[i - width * 2] ?? 128)
      bytes[at + 2] = 128 - Math.round(gx * 0.46)
      bytes[at + 3] = 128 - Math.round(gy * 0.46)
    }
    slot.id = id
    studioRelief.value = tex
    tex.needsUpdate = true
  }
  function choose() {
    selectRelief()
    dispose()
    for (const after of [false, true]) models.push(assemble(after))
    if (knFaults.length) throw Error('Kit fault: ' + knFaults.join(', '))
    fit = frameBounds()
    dirty = true
  }
  // Use the projected extents of both actual poses. A prone gunner, a
  // longbow and a banner each need a different centre and amount of air.
  let fit
  function frameBounds() {
    const { sin, cos, min, max } = Math
    const a = state.yaw,
      b = state.pitch,
      right = [cos(a), 0, -sin(a)]
    const up = [-sin(a) * sin(b), cos(b), -cos(a) * sin(b)]
    const depth = [sin(a) * cos(b), sin(b), cos(a) * cos(b)]
    const lo = [Infinity, Infinity, Infinity],
      hi = lo.map((n) => -n)
    const basis = [right, up, depth]
    for (const { d } of models)
      for (const m of d.loose)
        if (m.visible) {
          const P = m.geometry.attributes.position.array
          for (let j = 0; j < 3; j++) {
            const [x, y, z] = basis[j]
            for (let i = 0; i < P.length; i += 3) {
              const q = P[i] * x + P[i + 1] * y + P[i + 2] * z
              lo[j] = min(lo[j], q)
              hi[j] = max(hi[j], q)
            }
          }
        }
    const center = right.map((_, j) => basis.reduce((sum, row, i) => sum + row[j] * (hi[i] + lo[i]) * 0.5, 0))
    return { center, width: hi[0] - lo[0], height: hi[1] - lo[1], depth: hi[2] - lo[2] }
  }
  function resize() {
    const scale = Math.min(2, window.devicePixelRatio || 1)
    w = canvas.clientWidth
    h = canvas.clientHeight
    gl.setPixelRatio(scale)
    gl.setSize(w, h, false)
    cam.aspect = w / h
    cam.updateProjectionMatrix()
    dirty = true
  }
  function render(options = {}) {
    const changed =
      (state.focus === 4) !== ((options.focus ?? state.focus) === 4) ||
      ['index', 'variant', 'seed', 'pose', 'quality', 'uncover', 'slot', 'roll'].some(
        (k) => k in options && state[k] !== options[k],
      )
    const lightChanged = 'light' in options && options.light !== state.light
    const finishChanged = 'skinDetail' in options && options.skinDetail !== state.skinDetail
    Object.assign(state, options)
    if (!models.length || changed) choose()
    else {
      if (finishChanged) selectRelief()
      if ((options.focus === 2 || options.focus === 4) && 'yaw' in options) fit = frameBounds()
    }
    if (w !== canvas.clientWidth || h !== canvas.clientHeight) resize()
    const { anchor, pos, low, high } = models[0],
      { height, yaw, pitch, mode, focus, shift } = state
    const [x, y, z] = anchor
    const v =
      focus === 1
        ? pos(0, 122, 2, 2)
        : focus === 2 || focus === 4
          ? fit.center
          : focus === 5
            ? pos(0, 119, -4, 2)
            : focus === 3
              ? pos(10.2, 15, 3, 13)
              : anchor
    floor.visible = focus !== 4 && (focus === 2 || focus === 3 || height >= 175)
    ink.uniforms.left.value = pos(10.2, 1.05, 6, 13)
    ink.uniforms.right.value = pos(-10.2, 1.05, 6, 16)
    ink.uniforms.side.value = state.light ? -1 : 1
    const target = v.slice()
    target[1] += state.pan || 0
    target[0] += Math.cos(yaw) * state.offset
    target[2] -= Math.sin(yaw) * state.offset
    // The two source views are registered in parallel projection. Use
    // a long lens here and keep the depth buffer tight around the head.
    // The freely posed Fieldbook camera has its own shorter lens.
    cam.fov = studioCut.bind ? (state.fov ?? 6) : 18
    const range = height / (2 * Math.tan((cam.fov * Math.PI) / 360))
    cam.near = studioCut.bind ? Math.max(1, range - 49) : 2
    cam.far = studioCut.bind ? range + 49 : 1500
    cam.position.set(...target)
    cam.position.x += range * Math.sin(yaw) * Math.cos(pitch)
    cam.position.y += range * Math.sin(pitch)
    cam.position.z += range * Math.cos(yaw) * Math.cos(pitch)
    cam.lookAt(...target)
    cam.setViewOffset(w, h, -shift * w, (state.lift || 0) * h, w, h)
    if (dirty || lightChanged) {
      const extent =
        focus === 4
          ? Math.max(19, 0.68 * Math.hypot(fit.width, fit.height, fit.depth))
          : Math.max(studioCut.bind ? 24 : 54, Math.min(204, (high - low) * 0.72))
      const shadow = key.shadow.camera
      Object.assign(shadow, { left: -extent, right: extent, top: extent, bottom: -extent })
      shadow.updateProjectionMatrix()
    }
    const [lx, ly, lz] = focus === 4 ? fit.center : studioCut.bind ? [0, 163.91, 1] : [x, (low + high) * 0.5, z]
    key.target.position.set(lx, ly, lz)
    const chalk = state.quality === 'clay'
    const sitting = state.quality === 'model'
    key.position.set(
      lx + (state.light ? 184 : -194) * (sitting ? 0.694 : 1),
      ly + (sitting ? 224 : chalk ? 299 : 182),
      lz + (chalk ? 159 : 208),
    )
    rim.position.set(state.light ? -140 : 140, 65, -174)
    rim.intensity = sitting ? 1.041 : chalk ? 1.39 : 2.96
    sky.intensity = sitting ? 1.04 : chalk ? 0.692 : 0.81
    fill.intensity = sitting ? 0.556 : chalk ? 0.514 : 0.34
    key.intensity = sitting ? 2.14 : chalk ? 2.723 : 2.24
    // The isolated head passes shadow texels per cm to the softbox.
    key.shadow.radius = studioCut.bind ? key.shadow.mapSize.x / (2 * key.shadow.camera.right) : 3
    knPix.value = height / gl.domElement.height
    knNow.value = 2
    // Each side gets an independent shadow map. Nothing from one cut can shadow the other.
    gl.setScissorTest(mode === 'split')
    for (const item of models) {
      if (mode !== 'split' && item.after !== (mode === 'new')) continue
      for (const m of models) m.actor.visible = item === m
      const edge = Math.round(state.wipe * w)
      gl.setScissor(item.after ? edge : 0, 0, item.after ? w - edge : edge, h)
      gl.shadowMap.needsUpdate = dirty || lightChanged || mode === 'split' || last !== item
      studioCast.value = state.quality === 'clay' ? 1 : 0
      studioInk.value = item.after ? 1 : 0
      if (localSkin && item.after && state.quality === 'portrait' && focus !== 4)
        studioToHead.value.set(item.toHead.elements)
      else studioToHead.value.fill(0)
      gl.render(scene, cam)
      last = item
    }
    gl.setScissorTest(false)
    dirty = false
    return models.map(({ d, anchor, low, high, rack }) => ({
      rack,
      anchor,
      low,
      high,
      fit,
      triangles: d.loose.filter((m) => m.visible).reduce((a, m) => a + m.geometry.index.count / 3, 0),
      parts: d.loose.map((m) => m.name),
    }))
  }
  let last
  return {
    render,
    cards,
    state,
    resize,
    gl,
    cam,
    scene,
    models: () => models,
    get hasSkinDetail() {
      return canCompareSkin && state.mode !== 'old' && state.focus !== 4
    },
  }
})()
window.field = field
