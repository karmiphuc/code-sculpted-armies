// Native buttons and selects keep the controls operable without a pointing device.
;(() => {
  const node = (id) => document.getElementById(id)
  const $all = (q) => Array.from(document.querySelectorAll(q))
  const { cards, state } = field
  const study = (q) => q === 'model' || q === 'clay'
  const canvas = node('stage'),
    split = node('divider'),
    handle = node('handle')
  const count = node('count'),
    index = node('roll'),
    gallery = node('gallery'),
    guide = node('guide')
  const poses = node('pose'),
    quality = node('detail')
  const form = new Intl.NumberFormat('en')
  const { sin, cos, abs, PI, min, max } = Math
  const clamp = (x, lo, hi) => min(hi, max(lo, x))
  const pad = (n) => String(n).padStart(2, '0')
  const phone = () =>
    matchMedia('(max-width:760px),(max-aspect-ratio:10/11)').matches &&
    !matchMedia('(orientation:landscape) and (max-height:565px)').matches
  const instruments = {
    rifle: 'Follow the chin strap from the webbing buckle to the edge of the jaw.',
    leader: 'Turn the cap into the light to inspect the stitching, brow and headset.',
    radio: 'Check the night optics, helmet band and close-cut hair at the temples.',
    marksman: 'Follow the light under the hood, from the brow to the lower eyelid.',
    gunner: 'Turn past the glasses to inspect the earpieces, straps and jawline.',
    rocket: 'Look beneath the helmet at the layered moustache and short beard.',
    huscarl: 'Look for interlaced wire on the brow band and the taper of the beard.',
    swordsman: 'The three roundels on the brow repeat the crest of the cuirass.',
    legionary: 'Inspect the cheek guards and how they frame the eyes in profile.',
    longbow: 'Turn the head to study the cheekbone, eye socket and bridge of the nose.',
    ironmonk: 'Trace the contour from the temple to the cheek and jaw.',
    falconer: 'Study the face in profile, then pull back to see the bird on the wrist.',
    halberdier: 'Turn the helmet to follow the light across the steel and its edges.',
    handgunner: 'Inspect the transition from the upper lip to the beard and chin.',
    berserker: 'The bear skin casts a long shadow over the brow and beard.',
    samurai: 'Follow the overlapping plates from the helmet to the shoulder guards.',
    pathfinder: 'Turn to the back to inspect the buckled blanket, cooking pan and coiled rope.',
    champion: 'Check the eyes through the visor, then follow the brass edging around the helm.',
    archer: 'Turn the head to follow the slanting folds and stitched borders of the turban.',
    villager: 'Look for the binding on the linen veil. Hide it to see the plaits behind the ears.',
  }
  const outfit = {
    rifle: 'Check the sling under the shoulder straps and the rolled sleeves above the gloves.',
    leader: 'Look for the wristwatch, sleeve patch and the attachment points on the vest.',
    radio: 'Watch the headset cable as it descends to the plate carrier.',
    gunner: 'The ammunition bag hangs under the receiver, close to the front pouches.',
    marksman: 'Look along the line of the hood and the covered shoulders.',
    rocket: 'Trace the webbing around the shoulder. Turn to see how the launcher sits.',
    huscarl: 'Bound mail, a fur mantle and a gilt clasp sit above the sword belt.',
    swordsman: 'The fasteners on the cuirass carry the weight of the overlapping plates.',
    legionary: 'Inspect the gaps between iron bands, leather strips and shoulder plates.',
    samurai: 'Turn to see the overlap of the shoulder guards above the laced cuirass.',
    ironmonk: 'Follow the prayer beads and their tassel past the two-handed grip.',
    halberdier: 'The bevor overlaps the breastplate above the strap. Check the elbow cups in profile.',
    handgunner: 'The powder charges and baldric lie across the fitted doublet.',
    longbow: 'The padded coat bears a sun badge. Look for the guard on the bow arm and the buckler at the belt.',
    archer: 'See how the scarf sits on the tunic and the bracer wraps the bow arm.',
    berserker: 'The fur falls from the animal hood over the shoulders and around the axe haft.',
    champion: 'Compare the bright shoulder plates with the mail below them.',
    pathfinder: 'Check where the leather straps pass over the scarf and the roll.',
    falconer: 'The hunting glove extends up the arm. Follow the feet and leg straps on the perch.',
    villager: 'The bodice laces under the linen veil. Rolled sleeves leave both wrists free.',
  }
  let home,
    stats,
    spin = false,
    last = 0,
    token = null
  const msg = (label) => {
    const el = node('statusMessage')
    el.textContent = label
    el.hidden = false
    clearTimeout(msg.timer)
    msg.timer = setTimeout(() => (el.hidden = true), 2400)
  }
  function preset(focus = state.focus, i = state.index, uncover = state.uncover) {
    const narrow = phone()
    const ar = canvas.clientWidth / canvas.clientHeight
    // Keep the face clear of the mobile toolbar and allow room for tall crests.
    const [yaw, frame, delta] = studioViews[i]
    const size = uncover ? 44 : frame
    const height = [size, 109, 240, 55, 94, 132][focus] * max(1, (focus === 2 ? 0.5 : 0.66) / ar)
    const pan = focus === 0 ? (uncover ? -0.52 : delta) : focus === 3 ? 3 : 0
    const angle =
      focus === 0
        ? uncover
          ? ({ 3: -0.42, 13: 0.19, 14: 0.08, 15: -0.2 }[i] ?? yaw)
          : yaw
        : focus === 1
          ? -0.64
          : focus === 3
            ? -0.72
            : -0.33
    return {
      focus,
      pan,
      offset: 0,
      yaw:
        focus === 4
          ? -0.19
          : focus === 5
            ? ({ 3: 2.46, 11: -0.97, 15: -2.66, 16: -2.91, 17: 2.42, 18: -2.63 }[i] ?? 2.74)
            : focus === 1
              ? ({ 3: 1.03, 17: 0.89, 11: 0.53, 1: 0.11 }[i] ?? angle)
              : angle,
      roll: narrow ? Math.min(1.27, Math.max(0.49, Math.atan(1.18 / ar))) : 0.19,
      pitch: [0.033, 0.087, 0.083, 0.289, 0.159, 0.13][focus],
      height,
      shift: narrow ? -0.021 : ar > 1.85 ? 0.085 : 0.105,
      lift: narrow ? -0.046 : -0.026,
    }
  }
  function setSplit(value, draw = true) {
    const v = clamp(value, 0, 1)
    const px = v * canvas.clientWidth
    split.style.left = px + 'px'
    handle.style.left = clamp(px, 23, canvas.clientWidth - 23) - px + 'px'
    split.querySelector('.sideNames').style.left = clamp(px, 83, canvas.clientWidth - 83) - px + 'px'
    handle.setAttribute('aria-valuenow', Math.round(v * 100))
    if (draw) paint({ wipe: v })
    else state.wipe = v
  }
  function paint(overrides = {}) {
    const s = field.render(overrides)
    if (stats !== s) stats = s
    return s
  }
  function labels() {
    const [realm, name, , , kind] = cards[state.index]
    node('serial').textContent = pad(state.index + 1) + ' / ' + pad(cards.length)
    node('realm').textContent = realm
    node('name').textContent = name
    node('annotation').textContent =
      state.quality === 'clay'
        ? 'Neutral light and bare heads. Press V to compare the jaws, eye sockets and nose profiles.'
        : state.quality === 'model'
          ? 'Head in a fixed pose. Turn to compare the profile. Press S for clay and U to return to skin.'
          : state.uncover
            ? 'Headgear and equipment hidden. Turn the model to check the brow, jaw and hairline.'
            : state.focus === 4
              ? stats[0].rack.map((q) => q.label).join(' · ')
              : state.focus === 5
                ? fieldRack.notes[kind]
                : state.focus === 1
                  ? outfit[kind]
                  : state.focus === 3
                    ? 'Check the toe, heel and ties as the stance changes.'
                    : state.focus === 2
                      ? fieldRack.notes[kind]
                      : instruments[kind]
    const rack = stats[0].rack,
      piece = node('piece'),
      showing = state.focus === 4
    poses.closest('label').hidden = showing || study(state.quality)
    piece.closest('label').hidden = !showing
    if (showing) {
      const id = state.slot < rack.length ? state.slot : 0
      if (piece.dataset.signature !== rack.map((x) => x.label).join(',')) {
        piece.replaceChildren(...rack.map((q, i) => new Option(q.label, i)))
        piece.dataset.signature = rack.map((x) => x.label).join(',')
      }
      piece.value = id
      node('itemName').textContent = rack[id].label
      node('itemName').title = id + 1 + ' of ' + rack.length + ' · Change piece with [ and ]'
    }
    const description = 'Next face (V) · ' + (state.variant + 1) + ' of ' + (studioFaces[kind].length + 1)
    $all('#variant i').forEach((el, i) => el.classList.toggle('active', i === state.variant))
    node('variant').title = description
    node('variant').setAttribute('aria-label', description)
    node('uncover').setAttribute('aria-pressed', state.uncover)
    node('uncover').title = state.uncover ? 'Restore equipment (H)' : 'Inspect without headgear (H)'
    node('uncover').setAttribute('aria-label', node('uncover').title)
    $all('[data-mode]').forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.mode === state.mode))
    $all('[data-focus]').forEach((btn) => btn.setAttribute('aria-pressed', Number(btn.dataset.focus) === state.focus))
    quality.value = state.quality
    poses.value = state.pose
    node('meshName').textContent = quality.selectedOptions[0].text
    node('poseName').textContent = poses.selectedOptions[0].text
    node('light').setAttribute('aria-pressed', !!state.light)
    node('compareSkin').hidden = !field.hasSkinDetail || !['portrait', 'model'].includes(state.quality)
    node('finish').textContent = state.skinDetail ? 'Show earlier skin' : 'Show detailed skin'
    split.hidden = state.mode !== 'split'
    const [a, b] = stats.map((m) => form.format(m.triangles))
    count.textContent = state.mode === 'split' ? a + ' → ' + b + ' tris' : (state.mode === 'old' ? a : b) + ' triangles'
    canvas.setAttribute('aria-label', name + ' · ' + realm + '. Drag to rotate, scroll to zoom, Shift + drag to pan.')
    document.title = name + ' · Fieldbook'
  }
  function frame(update = {}, reset = true) {
    if (study(update.quality)) Object.assign(update, { focus: 0, uncover: false })
    else if (study(state.quality) && ('focus' in update || 'uncover' in update)) update.quality ??= 'portrait'
    const focus = update.focus ?? state.focus
    if (focus !== 4 || ('index' in update && !('slot' in update))) update.slot = 0
    if (reset) {
      if (focus !== 0) update.uncover = false
      home = preset(focus, update.index ?? state.index, update.uncover ?? state.uncover)
      if (study(update.quality ?? state.quality)) {
        Object.assign(home, {
          height: 39 * max(1, 0.729 / (canvas.clientWidth / canvas.clientHeight)),
          pitch: 0.016,
          yaw: -0.18,
          pan: -0.34,
        })
      }
      update = { ...home, ...update }
      if (state.mode === 'split' || update.mode === 'split') setSplit(0.5 + home.shift, false)
    }
    const s = paint(update)
    if (reset && (focus === 2 || focus === 4)) {
      const box = s[0].fit
      const aspect = canvas.clientWidth / canvas.clientHeight
      const height =
        max(
          box.height / (phone() ? 0.79 : 0.715),
          box.width / (aspect * (phone() ? 0.756 : focus === 4 ? 0.553 : 0.52)),
        ) +
        box.depth * 0.15
      home.height = height
      if (height !== state.height) paint({ height })
    }
    document.documentElement.style.setProperty('--center', Math.round((0.5 + state.shift) * 100) + '%')
    labels()
  }
  const seen = new Map()
  const select = (index) => {
    const id = (index + cards.length) % cards.length
    frame({ index: id, variant: seen.get(id) ?? 0 }, !study(state.quality))
  }
  function changeFace(dir = 1) {
    const n = studioFaces[cards[state.index][4]].length + 1
    const variant = (state.variant + dir + n) % n
    seen.set(state.index, variant)
    frame({ variant }, state.focus === 2 || state.focus === 4)
    node('variant').querySelector('b').textContent = cards[state.index][1] + ' · Face ' + (variant + 1) + ' of ' + n
  }
  const mode = (mode) => {
    if (mode === 'split') setSplit(0.5 + state.shift, false)
    frame({ mode }, false)
  }
  const zoom = (factor) =>
    paint({ height: clamp(state.height * factor, state.focus === 4 ? 5 : 21, max(home.height, 440)) })
  const uncover = () => frame({ focus: 0, uncover: !state.uncover })
  function light() {
    frame({ light: 1 - state.light }, false)
  }
  function loop(time) {
    if (!spin) return
    if (last) paint({ yaw: state.yaw + min(0.06, (time - last) * 0.001) * 0.39 })
    last = time
    token = requestAnimationFrame(loop)
  }
  function rotate(value) {
    if (value === spin) return
    spin = value
    last = 0
    node('turn').setAttribute('aria-pressed', spin)
    node('turn')
      .querySelector('use')
      .setAttribute('href', spin ? '#stop' : '#spin')
    if (spin) token = requestAnimationFrame(loop)
    else if (token !== null) cancelAnimationFrame(token)
  }
  $all('[data-mode]').forEach((btn) => btn.addEventListener('click', () => mode(btn.dataset.mode)))
  $all('[data-focus]').forEach((btn) => btn.addEventListener('click', () => frame({ focus: +btn.dataset.focus })))
  const changeItem = (n) => frame({ focus: 4, slot: (n + stats[0].rack.length) % stats[0].rack.length })
  node('piece').onchange = () => changeItem(+node('piece').value)
  poses.onchange = () => frame({ pose: poses.value })
  const chooseQuality = (value) => frame({ quality: value }, study(value) !== study(state.quality))
  quality.onchange = () => chooseQuality(quality.value)
  node('prev').onclick = () => select(state.index - 1)
  node('next').onclick = () => select(state.index + 1)
  node('closer').onclick = () => zoom(0.82)
  node('farther').onclick = () => zoom(1 / 0.82)
  node('turn').onclick = () => rotate(!spin)
  node('variant').onclick = (e) => changeFace(e.shiftKey ? -1 : 1)
  node('light').onclick = light
  node('uncover').onclick = uncover
  node('fit').onclick = () => {
    rotate(false)
    frame()
  }
  for (const [i, [realm, title]] of cards.entries()) {
    const btn = document.createElement('button')
    if (studioThumbs[i]) {
      const thumb = document.createElement('img')
      thumb.src = studioThumbs[i]
      thumb.alt = ''
      thumb.loading = 'lazy'
      btn.append(thumb)
    }
    const label = document.createElement('strong')
    label.textContent = title
    const army = document.createElement('small')
    army.textContent = pad(i + 1) + '  /  ' + realm
    btn.append(label, army)
    btn.onclick = () => {
      gallery.close()
      select(i)
    }
    index.append(btn)
  }
  const open = (panel) => {
    rotate(false)
    panel.showModal()
  }
  node('browse').onclick = () => {
    for (const [i, btn] of [...index.children].entries()) btn.setAttribute('aria-current', String(i === state.index))
    open(gallery)
    index.children[state.index].focus()
  }
  node('help').onclick = () => open(guide)
  const toggleSkin = () => {
    if (!node('compareSkin').hidden) frame({ skinDetail: !state.skinDetail }, false)
  }
  node('finish').onclick = () => {
    guide.close()
    toggleSkin()
  }
  for (const panel of [gallery, guide]) {
    panel.querySelector('.dismiss').onclick = () => panel.close()
    panel.addEventListener('click', (e) => {
      if (e.target === panel && e.clientX !== 0) {
        const r = panel.getBoundingClientRect()
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) panel.close()
      }
    })
  }
  window.addEventListener('keydown', (e) => {
    if (guide.open || gallery.open || e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'SELECT') return
    if (e.target === handle && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      setSplit(
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? 1
            : state.wipe + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 0.1 : 0.02),
      )
      e.preventDefault()
      return
    }
    if (e.code === 'Space' && e.target.closest('button')) return
    const keys = {
      ArrowLeft: () => select(state.index - 1),
      ArrowRight: () => select(state.index + 1),
      1: () => frame({ focus: 0 }),
      2: () => frame({ focus: 1 }),
      3: () => frame({ focus: 2 }),
      4: () => frame({ focus: 3 }),
      w: () => frame({ focus: 4, slot: 0 }),
      k: () => frame({ focus: 5 }),
      '[': () => changeItem(state.slot - 1),
      ']': () => changeItem(state.focus === 4 ? state.slot + 1 : 0),
      c: () => mode({ new: 'split', split: 'old', old: 'new' }[state.mode]),
      m: () => chooseQuality(state.quality === 'portrait' ? 'near' : 'portrait'),
      s: () => chooseQuality(state.quality === 'clay' ? 'portrait' : 'clay'),
      u: () => chooseQuality(state.quality === 'model' ? 'portrait' : 'model'),
      r: () => node('fit').click(),
      l: light,
      d: toggleSkin,
      h: uncover,
      v: () => changeFace(e.shiftKey ? -1 : 1),
      ' ': () => rotate(!spin),
      '=': () => zoom(0.84),
      '+': () => zoom(0.84),
      '-': () => zoom(1 / 0.84),
      '?': () => open(guide),
    }
    const action = keys[e.key] || keys[e.key.toLowerCase()]
    if (action) {
      e.preventDefault()
      action()
    }
  })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 16 : 1) * 0.00117, -0.28, 0.28)))
    },
    { passive: false },
  )
  canvas.addEventListener('dblclick', () => node('fit').click())
  canvas.oncontextmenu = (e) => e.preventDefault()
  const pointers = new Map()
  const moves = () => {
    const [a, b] = pointers.values()
    return b ? [(a.x + b.x) / 2, (a.y + b.y) / 2, Math.hypot(a.x - b.x, a.y - b.y)] : [a.x, a.y, 0]
  }
  const pointer = (e) => ({ x: e.clientX, y: e.clientY })
  canvas.onpointerdown = (e) => {
    rotate(false)
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, pointer(e))
  }
  canvas.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return
    const [x, y, len] = moves()
    pointers.set(e.pointerId, pointer(e))
    const [u, v, next] = moves(),
      dx = u - x,
      dy = v - y
    const size = state.height / canvas.clientHeight
    if (e.shiftKey || e.buttons === 2 || pointers.size > 1) {
      paint({
        pan: clamp(state.pan + dy * size, -238, 238),
        offset: clamp(state.offset - dx * size, -132, 132),
        height:
          next > 2 && len > 2
            ? clamp((state.height * len) / next, state.focus === 4 ? 5 : 21, max(home.height, 440))
            : state.height,
      })
    } else {
      paint({
        yaw: state.yaw - (dx * 4.12) / min(canvas.clientWidth, canvas.clientHeight * 1.4),
        pitch: clamp(state.pitch + (dy * 2.45) / canvas.clientHeight, -1.24, 1.24),
      })
    }
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId)
  split.onpointerdown = (e) => {
    split.setPointerCapture(e.pointerId)
    setSplit((e.clientX - canvas.getBoundingClientRect().x) / canvas.clientWidth)
    e.preventDefault()
    handle.focus({ preventScroll: true })
  }
  split.onpointermove = (e) => {
    if (split.hasPointerCapture(e.pointerId))
      setSplit((e.clientX - canvas.getBoundingClientRect().x) / canvas.clientWidth)
  }
  node('snapshot').onclick = () => {
    const image = document.createElement('canvas')
    const w = (image.width = canvas.width),
      h = (image.height = canvas.height)
    const context = image.getContext('2d')
    const bg = context.createRadialGradient(
      w * (0.5 + state.shift),
      h * 0.43,
      0,
      w * (0.5 + state.shift),
      h * 0.43,
      max(w, h) * 0.65,
    )
    bg.addColorStop(0, '#536062')
    bg.addColorStop(0.58, '#24343a')
    bg.addColorStop(1, '#111a1f')
    context.fillStyle = bg
    context.fillRect(0, 0, w, h)
    context.drawImage(canvas, 0, 0)
    if (state.mode === 'split') {
      context.fillStyle = '#f7e8ce'
      context.fillRect(Math.round(w * state.wipe), 0, 2, h)
    }
    image.toBlob((blob) => {
      if (!blob) {
        msg('Could not save this frame')
        return
      }
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download =
        'fieldbook-' +
        cards[state.index][4] +
        (state.focus === 4
          ? '-' + stats[0].rack[state.slot].label.toLowerCase().replaceAll(' ', '-')
          : state.focus === 5
            ? '-kit'
            : '') +
        (state.variant ? '-face' + (state.variant + 1) : '') +
        '-' +
        state.mode +
        '-' +
        state.quality +
        '.png'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 12000)
    }, 'image/png')
  }
  let resize
  window.addEventListener('resize', () => {
    if (document.body.classList.contains('bare')) return
    cancelAnimationFrame(resize)
    resize = requestAnimationFrame(() => {
      field.resize()
      frame()
    })
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) rotate(false)
  })
  canvas.addEventListener('webglcontextlost', () => msg('Graphics context lost. Reload the fieldbook to resume.'))
  frame()
})()
