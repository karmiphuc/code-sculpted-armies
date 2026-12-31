// The left half of a diptych is the front view, the right is the profile.
// Give the WebGL camera and the source crop identical 2D zoom and pan.
;(() => {
  const el = (id) => document.getElementById(id)
  const { min, max, hypot } = Math
  const clamp = (v, a, b) => min(b, max(a, v))
  const pressed = (button, on) => button.setAttribute('aria-pressed', String(on))
  const pair = el('pairing'),
    live = el('live'),
    picture = el('portrait'),
    strip = el('roll'),
    grip = el('grip')
  const n = studioPlates.length,
    format = new Intl.NumberFormat('en'),
    pad = (i) => String(i).padStart(2, '0')
  const buttons = [...document.querySelectorAll('[data-view]')]
  const countKey = (k) => studioPlates.filter((item) => item.index === k).length
  const names = studioPlates.map(
    ({ index, variant }) => field.cards[index][1] + (countKey(index) === 1 ? '' : variant ? ' II' : ' I'),
  )
  let current = -1,
    view = 0,
    material = 'model',
    detail = true,
    wipe = false,
    divider = 0.5,
    light = 0
  let yaw = 0,
    pitch = 0,
    scale = 1,
    dx = 0,
    dy = 0,
    request = 0
  const orbit = () => Math.abs(yaw) > 1e-5 || Math.abs(pitch) > 1e-5
  function draw() {
    if (request) cancelAnimationFrame(request)
    request = 0
    const { index, variant, stops } = studioPlates[current]
    const frame = stops[view]
    const w = live.clientWidth,
      h = live.clientHeight
    if (!w || !h) return
    const side = view === 2
    const userTilt = clamp(frame.pitch + pitch, -1.32, 1.32)
    const stats = field.render({
      ...frame,
      index,
      variant,
      mode: 'new',
      pose: 'rest',
      focus: 0,
      uncover: true,
      yaw: frame.yaw + yaw,
      pitch: userTilt,
      height: frame.height / scale,
      shift: dx,
      lift: -dy,
      light,
      quality: material,
      skinDetail: detail,
    })
    const x = (0.5 * (1 - scale) + dx - (side ? scale : 0)) * w
    const y = (0.5 * (1 - scale) + dy) * h
    picture.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'
    for (const b of buttons) pressed(b, Number(b.dataset.view) === view && !orbit())
    el('viewName').textContent = side ? 'Profile' : 'Front'
    el('meter').textContent = format.format(stats[1].triangles) + ' triangles'
    el('renderName').textContent =
      (material === 'clay' ? 'Clay' : 'Sculpt') +
      (wipe ? '' : orbit() ? '  /  Orbit' : view === 1 ? '  /  ¾' : side ? '  /  Profile' : '  /  Front')
    const compare = field.hasSkinDetail
    el('base').hidden = !compare
    el('skin').textContent = compare ? 'After' : 'Skin'
    el('skin').title = compare ? 'Show the detailed skin on this sculpt (D)' : 'Show surface and hair (S)'
    pressed(el('base'), material === 'model' && compare && !detail)
    pressed(el('skin'), material === 'model' && (!compare || detail))
    pressed(el('cast'), material === 'clay')
    pressed(el('light'), !!light)
    for (const hint of document.querySelectorAll('.gesture'))
      hint.textContent = wipe ? 'Drag the divider' : 'Drag to turn'
    pressed(el('one'), wipe)
    pressed(el('two'), !wipe)
  }
  function requestDraw() {
    if (!request) request = requestAnimationFrame(draw)
  }
  const position = (x, y) => {
    const limit = (scale - 1) / 2
    dx = clamp(x, -limit, limit)
    dy = clamp(y, -limit, limit)
  }
  const zoom = (ratio, x = 0, y = 0) => {
    const before = scale
    scale = clamp(scale * ratio, 1, 4.5)
    position(x + ((dx - x) * scale) / before, y + ((dy - y) * scale) / before)
    requestDraw()
  }
  const center = () => {
    yaw = pitch = dx = dy = 0
    scale = 1
    setDivider(0.5)
    draw()
  }
  function setDivider(x) {
    divider = clamp(x, 0, 1)
    pair.style.setProperty('--wipe', 100 * divider + '%')
    const px = divider * live.clientWidth
    grip.style.left = clamp(px, 20, live.clientWidth - 20) - px + 'px'
    grip.setAttribute('aria-valuenow', Math.round(divider * 100))
  }
  function join(enable) {
    wipe = enable
    document.body.classList.toggle('wipe', wipe)
    el('bar').hidden = !wipe
    if (wipe && view === 1) view = 0
    center()
  }
  function turn(angle) {
    if (wipe && angle === 1) {
      wipe = false
      document.body.classList.remove('wipe')
      el('bar').hidden = true
    }
    view = angle
    center()
  }
  function pick(i) {
    const next = (i + n) % n
    if (current === next) return
    const { file, index, source } = studioPlates[next]
    const name = names[next],
      origin = field.cards[index][0]
    el('title').textContent = name
    el('origin').textContent = origin
    el('number').textContent = pad(next + 1) + ' / ' + pad(n)
    document.title = name + ' · Face studies'
    picture.src = source
    picture.alt = studioPlates[next].label + ' for ' + origin + ' ' + name
    if (current >= 0) strip.children[current].removeAttribute('aria-current')
    current = next
    const tile = strip.children[current]
    tile.setAttribute('aria-current', 'true')
    if (strip.scrollWidth > strip.clientWidth) {
      const box = tile.getBoundingClientRect(),
        track = strip.getBoundingClientRect()
      strip.scrollLeft += box.left - track.left + (box.width - track.width) * 0.5
    }
    if (location.hash !== '#' + file) history.replaceState(null, '', '#' + file)
    draw()
  }
  for (const [i, { index, source }] of studioPlates.entries()) {
    const tile = document.createElement('button'),
      thumb = new Image()
    tile.title = pad(i + 1) + ' · ' + field.cards[index][0] + ' / ' + names[i]
    tile.setAttribute('aria-label', tile.title)
    thumb.decoding = 'async'
    thumb.alt = ''
    thumb.src = source
    thumb.draggable = false
    tile.append(thumb)
    tile.onclick = () => pick(i)
    strip.append(tile)
  }
  const actions = {
    prev: () => pick(current - 1),
    next: () => pick(current + 1),
    one: () => join(true),
    two: () => join(false),
    base: () => {
      detail = false
      material = 'model'
      draw()
    },
    skin: () => {
      if (field.hasSkinDetail) detail = true
      material = 'model'
      draw()
    },
    cast: () => {
      material = 'clay'
      draw()
    },
    light: () => {
      light = 1 - light
      draw()
    },
    reset: center,
    minus: () => zoom(1 / 1.28),
    plus: () => zoom(1.28),
  }
  for (const [id, fn] of Object.entries(actions)) el(id).onclick = fn
  for (const b of buttons) b.onclick = () => turn(Number(b.dataset.view))
  window.addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return
    const key = e.key.toLowerCase()
    if (e.target === grip) {
      const move = { arrowleft: divider - 0.025, arrowright: divider + 0.025, home: 0, end: 1 }
      if (Object.hasOwn(move, key)) {
        e.preventDefault()
        setDivider(move[key])
        return
      }
    }
    const todo = {
      arrowleft: actions.prev,
      arrowright: actions.next,
      1: () => turn(0),
      2: () => turn(1),
      3: () => turn(2),
      s: material === 'clay' ? (field.hasSkinDetail && !detail ? actions.base : actions.skin) : actions.cast,
      d: () => {
        if (field.hasSkinDetail && material === 'model') (detail ? actions.base : actions.skin)()
      },
      w: () => join(!wipe),
      '+': actions.plus,
      '=': actions.plus,
      '-': actions.minus,
      l: actions.light,
      r: actions.reset,
      0: actions.reset,
    }
    if (Object.hasOwn(todo, key)) {
      e.preventDefault()
      todo[key]()
    }
  })
  const touches = new Map()
  let sliding = false
  const localXY = (e) => {
    const box = (e.target.closest('figure') || live).getBoundingClientRect()
    return [(e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5]
  }
  const slideTo = (e) => setDivider((e.clientX - live.getBoundingClientRect().left) / live.clientWidth)
  const vector = () => {
    const [a, b = a] = [...touches.values()]
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, hypot(a[0] - b[0], a[1] - b[1])]
  }
  pair.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || touches.size > 1) return
    if (!touches.size) sliding = !!e.target.closest('#bar')
    pair.setPointerCapture(e.pointerId)
    touches.set(e.pointerId, [e.clientX, e.clientY])
    if (sliding) slideTo(e)
  })
  pair.addEventListener('pointermove', (e) => {
    if (!touches.has(e.pointerId)) return
    if (sliding) {
      slideTo(e)
      return
    }
    const [u, v, r] = vector()
    touches.set(e.pointerId, [e.clientX, e.clientY])
    const [a, b, s] = vector()
    const x = (a - u) / live.clientWidth,
      y = (b - v) / live.clientHeight
    if (touches.size === 2 || e.shiftKey || wipe || (e.pointerType === 'touch' && scale > 1)) {
      if (r > 1 && s > 1) {
        const box = live.getBoundingClientRect(),
          offset = !wipe && u < box.left ? el('reference').getBoundingClientRect().left : box.left
        zoom(s / r, (u - offset) / box.width - 0.5, (v - box.top) / box.height - 0.5)
      }
      position(dx + x, dy + y)
    } else {
      yaw -= x * 3.7
      pitch = clamp(pitch + y * 2.74, -1.32, 1.32)
    }
    requestDraw()
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    pair.addEventListener(type, (e) => touches.delete(e.pointerId))
  pair.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      const [x, y] = localXY(e)
      zoom(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), -150, 150) * 0.0022), x, y)
    },
    { passive: false },
  )
  pair.addEventListener('dblclick', center)
  function hash() {
    pick(
      max(
        0,
        studioPlates.findIndex((t) => '#' + t.file === location.hash),
      ),
    )
  }
  window.addEventListener('hashchange', hash)
  if (window.matchMedia('(max-width: 600px) and (orientation: portrait)').matches) {
    wipe = true
    document.body.classList.add('wipe')
    el('bar').hidden = false
  }
  hash()
  new ResizeObserver(() => {
    setDivider(divider)
    requestDraw()
  }).observe(live)
})()
