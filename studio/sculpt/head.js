// Surface in the same centimetres and bones as knFace. The game's reusable
// geometry is a pure function of the existing piece key. Only the isolated
// portrait cutter knows which wearer is sitting for the study.
var studioCut = { on: true, portrait: false, effort: 0 }
function studioUse(p) {
  return studioCut.on && !p.far && !p.mid
}

function studioTraits({ skin, hair, beard = 0, woman = 0 }) {
  const seed = (Math.imul(hair, 173) ^ Math.imul(skin, 7919) ^ Math.imul(beard + 3, 373) ^ +woman) >>> 0
  const r = knRand(seed)
  const profile = knRand(seed ^ 0x173cc5)
  return {
    seed,
    jaw: woman ? -1.51 + profile() * 0.77 : r() * 1.39 - 0.47,
    width: woman ? -0.52 + profile() * 0.64 : r() * 1.17 - 0.54,
    chin: woman ? -0.48 + profile() * 0.56 : r() * 1.19 - 0.49,
    nose: (woman ? 0.75 : 0.84) + r() * (woman ? 0.34 : 0.5),
    tip: (woman ? 0.51 : 0.61) + r() * (woman ? 0.52 : 0.72),
    bridge: (woman ? 0.43 : 0.57) + r() * (woman ? 0.59 : 0.76),
    eye: 3.25 + r() * 0.54 - 0.27,
    aperture: (woman ? 1.03 : 0.72) + r() * 0.325,
    tilt: -0.11 + r() * 0.3,
    mood: r(),
    age: r() * (woman ? 0.56 : 1),
    lip: (woman ? 2.34 : 2.51) + 0.87 * r(),
    skew: r() - 0.5,
    brow: r(),
    iris: r(),
    dimple: r(),
    cant: r(),
    widthEye: r(),
    rugged: woman ? 0 : 0.15 + 0.85 * r(),
    scar: r(),
    heightMouth: r(),
    nostril: r(),
    fullness: r(),
    furrow: r(),
    slope: r(),
    shape: r(),
    ageSpot: r(),
    mark: r(),
    split: r(),
    expression: r(),
    cheek: r(),
    jawline: r(),
    beard,
    woman,
    skin: knCol(skin),
    hair: knCol(hair),
  }
}

// A kit has a finite palette. Two people with the same colouring can have
// different profile, age and expression when the camera comes in close.
function studioLikeness(A, sitter) {
  const own = (A.seed ^ sitter) >>> 0
  const rng = knRand(own)
  const shift = (n) => n * (2 * rng() - 1)
  const shape = shift(1),
    broad = shift(1)
  A.seed = own
  A.jaw += broad * (A.woman ? 0.32 : 0.55)
  A.width += broad * 0.24 + shift(0.16)
  A.cheek = knClamp(A.cheek + shift(0.51))
  A.chin += shape * 0.37
  A.nose = knClamp(A.nose + shift(0.16), 0.66, 1.4)
  A.bridge = knClamp(A.bridge + shape * 0.28, 0.32, 1.49)
  A.tip = knClamp(A.tip + shift(0.26), 0.48, 1.41)
  A.aperture = knClamp(A.aperture + shift(0.101), 0.72, 1.24)
  A.eye += shift(0.14)
  A.tilt += shift(0.127)
  A.lip += shift(0.23)
  A.mood = knClamp(A.mood + shift(0.275))
  A.brow = knClamp(A.brow + shift(0.44))
  A.age = knClamp(A.age + shift(0.41))
  // Keep resting brows shallow. Let the expression, rather than the
  // two corners of the eyebrow, do most of the work in a braced pose.
  A.furrow = 0.17 + 0.25 * A.furrow + 0.21 * rng()
  A.skew = shift(0.47)
  A.split = rng()
  A.shape = rng()
  A.scar = rng()
  A.mark = rng()
  A.expression = 0.6 * A.expression + 0.35 * rng()
  A.slope = rng()
}

function studioHead(p, o) {
  const A = studioTraits(o.source ?? o),
    hero = studioCut.portrait
  const { sitter, character } = p.studioFace ?? {}
  if (sitter !== undefined) studioLikeness(A, sitter)
  studioCharacter(A, character)
  const F = studioAnatomy(A, character)
  const D = studioReadings[p.studioFace?.plate]
  if (D) studioFromLife(A, F, D)
  if (studioCut.study) {
    Object.assign(A, {
      skin: knCol(o.skin),
      hair: knCol(o.hair),
      iris: 0.43,
      beard: 0,
      tint: 0,
      rough: 0,
      nick: 0,
      trace: 0,
      scar: 0,
      look: 0,
      mood: 0.36,
      expression: 0.5,
    })
  }
  if (F.life && !A.woman && [1, 2, 3, 4].includes(o.style)) o = { ...o, style: A.cut === 'queue' ? 3 : 0 }
  if (hero && F.life) studioNeck(p, A, F)
  else if (hero) studioThroat(p, A, F)
  else if (!F.life && ((!A.woman && [1, 2].includes(o.style)) || o.style === 4)) studioFitScalp(F)
  const start = p.P.length
  A.form = F
  const done = studioFaceSurface(p, o, A, hero, F)
  studioProjectHead(p, start, F)
  if (hero && F.life) {
    if (!studioCut.study && !A.woman) {
      if (F.life.shave) studioBristles(p, A)
      else if (F.life.crop) studioCropHair(p, A)
    }
    studioMeldThroat(p, start / 3, F)
  }
  return done
}
function studioFaceSurface(p, o, A, hero, F) {
  // The inspection stage can brace a face for the selected action. Keep this
  // entirely out of the shared game mesh cache. Effort follows a posed head.
  const effort = hero ? studioCut.effort : 0
  const { min, max, sqrt, abs, exp, sin, cos, pow, PI } = Math
  const S = knStep,
    L = knMix
  const bell = (x, s) => exp(-(x * x) / (s * s))
  const fade = (y, a, b, c, d) => S(a, b, y) * S(d, c, y)
  const row = F.row
  const planes = F.life ? F.living(effort) : studioPlanes(A, F, effort)
  const lipAt = planes.lip ?? studioLip(A, F, effort)
  const glaze = F.life?.glaze
  if (hero && F.life?.groom && o.style !== 8 && o.style !== 9 && !studioCut.study) {
    F.scalp = studioHairline(F, knRand(A.seed + 718713)() * knTau)
  }
  // Broad local pigment measured independently of small surface detail.
  // The crown, brow, cheek, bridge, tip, chin and lips have their own
  // swatches. Blend the lid rolls around each real aperture. Normalize
  // overlapping weights at the corner so the tints cannot compound.
  const tint = (x, y, z, lip, i, upperLip) => {
    const a = abs(x)
    const top = S(166.76, 169.842, y)
    const side = S(1.46, 3.851, a) * S(8.326, 5.589, a)
    const cheek = side * bell(y - 161.26, 2.057)
    const nose = bell(a, 1.641)
    const ridge = nose * bell(y - 164.32, 1.759)
    const tip = nose * bell(y - 161.44, 0.988)
    const jaw = bell(a, 3.727) * bell(y - 154.723, 1.651)
    const t = F.life.brows[+(x > 0)]
    const distance = (x - F.toX(t[0])) / (F.toX(t[4]) - F.toX(t[0]))
    const detour = S(-0.195, 0.146, distance) * S(1.147, 0.869, distance)
    const level = F.raw(L(t[1], t[5], distance) + (t[3] - 0.5 * (t[1] + t[5])) * sin(distance * PI))
    const edge = detour * bell(y - level, 0.159 + t[6] * F.s * 0.472)
    const shade =
      glaze[0][i] * top +
      glaze[1][i] * edge +
      glaze[2][i] * cheek +
      glaze[3][i] * ridge +
      glaze[4][i] * tip +
      glaze[5][i] * jaw +
      lip * knMix(glaze[7][i], glaze[6][i], upperLip)
    const E = F.eyes[+(x > 0)]
    const unit = abs(E.pupil)
    const rel = a - unit
    const lid = bell(rel, 1.184)
    const u = lid * bell(y - E.top - 0.319, 0.549)
    const l = lid * bell(y - E.bottom + 0.291, 0.392)
    const corner = bell(a - E.outer, 0.801) * bell(y - E.lateral, 0.877)
    const duct = bell(a - E.inner, 0.633) * bell(y - E.nasal, 0.647)
    const trough = bell(rel, 1.288) * bell(y - E.bottom + 0.931 - 0.084 * rel * rel, 0.648)
    const orbit =
      (u * glaze[8][i] + l * glaze[9][i] + duct * glaze[10][i] + corner * glaze[11][i] + trough * glaze[12][i]) /
      max(1, u + l + corner + duct + trough)
    const temple = bell(a - 6.104, 1.591) * bell(y - 167.828, 2.879)
    const filter = bell(a - 0.659, 1.527) * bell(y - 159.63, 0.752) * (1 - lip)
    const mass = bell(a - 4.195, 1.682) * bell(y - 157.712, 2.17)
    const wing = bell(a - 1.586, 0.661) * bell(y - 160.85, 0.527)
    return Math.exp(
      0.01 *
        (shade + orbit + temple * glaze[13][i] + filter * glaze[14][i] + mass * glaze[16][i] + wing * glaze[17][i]),
    )
  }
  const relief = planes.surface
  function skullAt(x, y, R = row(y)) {
    const r = min(1, abs(x) / R.w)
    const f = fade(y, 152, 155, 164, 170)
    const e = 2 + f * (F.box - 2)
    const z = pow(max(0, 1 - pow(r, e)), 1 / e)
    return R.cz + R.front * z + relief(x, y) * S(1, 0.84, r)
  }
  // Carry each measured corner into the surrounding skin. This
  // deformation is part of the orbit, so brow and temple also follow
  // its change in depth without a step at either end of the opening.
  function frontAt(x, y, R = row(y)) {
    const z = skullAt(x, y, R)
    if (F.life && y < 160.391) return planes.oral(x, y, z)
    return F.life && y > 160.51 && y < 171.39 ? planes.socket(x, y, z, R, skullAt) : z
  }
  function skin(x, y, z, front, lip = 0, rim = 0, upperLip = 0) {
    const a = abs(x),
      f = (xx, yy, u, v) => bell(a - xx, u) * bell(y - yy, v)
    const flush = 0.64 * f(4.65, 161.8, 1.94, 1.75) + 0.9 * f(0, 161.2, 1.52, 0.91) + 0.27 * f(1.7, 162.3, 1.7, 2.7)
    const socket = f(A.eye, 164.97, 2.24, 1.63),
      tear = f(2.62, 163, 0.99, 0.62)
    const dark = min(0.977, planes.nostrils(x, y))
    const beardEdge = 156.8 + min(7, max(0, a - 1.55) * 0.86) + 2.6 * S(5.6, 7.9, a)
    const stubble = A.woman ? 0 : S(beardEdge + 0.6, beardEdge - 0.65, y) + 0.74 * f(0, 159.21, 2.17, 0.79)
    const mask =
      F.life && A.beard === 2
        ? S(-0.516, 1.101, z) *
          S(6.34, 1.719, z) *
          S(F.life.length > 0.89 ? 163.719 : 162.691, 159.03, y) *
          S(3.31, 6.226, a)
        : 0
    const mottling =
      sin(3 * x + 0.8 * y) * cos(1.77 * y - x) * 0.024 + sin(0.7 * x - 3 * y) * cos(3.8 * x + 1.3 * y) * 0.019
    const beard = F.life?.beardShape
    const moustache = F.life?.moustache
    // Soft transitions wherever the first hairs break through the skin.
    // Keep the corners below the lip clear even on very full beards.
    const start = beard?.style === 'round' ? f(0.041, 156.26, 1.936, 0.743) * 0.472 : 0
    const shadow = moustache ? 0.357 * moustache.cover * f(0, 159.13, 2.491, 0.571) : 0
    const shade =
      1 -
      start -
      shadow +
      0.06 * flush -
      (F.life ? 0.203 : 0.39) * socket -
      0.112 * tear -
      dark -
      0.1 * f(5, 158.43, 1.8, 1.76) -
      (F.life ? 0.061 : 0.22) * f(A.lip, 157.66, 0.36, 0.35) -
      (F.life ? 0.093 : 0.23) * f(0, 156.21, 1.92, 0.433) -
      0.08 * bell(a - (1.9 + (160.4 - y) * 0.46), 0.28) * bell(y - 159.7, 1.14)
    const s =
      (1 + 0.04 * bell(y - 166, 5)) *
      (1 + front * (shade - 1 + mottling)) *
      (0.68 + 0.32 * S(152, 154.5, y)) *
      (1 - 0.25 * rim) *
      (1 - (F.life?.length > 0.89 ? 0.676 : 0.278) * mask)
    const h = front * min(1, stubble) * (hero ? (F.life ? 0.311 : 0.3) * A.rough : A.beard ? 0.44 : 0.063)
    return A.skin.map(
      (v, i) =>
        v *
        s *
        (glaze && front > 0 ? L(1, tint(x, y, z, lip, i, upperLip), front) : 1) *
        (1 + h * [-1.0, -0.71, -0.38][i]) *
        (1 +
          front * ([0.105, -0.135, -0.158][i] * flush * (hero ? A.tint : 1) + [0.03, -0.09, -0.08][i] * socket) +
          lip * (F.life ? [-0.043, -0.243, -0.137] : A.woman ? [-0.12, -0.56, -0.49] : [-0.16, -0.42, -0.37])[i]),
    )
  }
  const size = F.span
  function eyelid(side, t) {
    if (F.life) return planes.eyelid(side, t)
    const b = pow(max(0, 1 - t * t), 0.563 + 0.247 * A.shape + 0.098 * F.hood),
      x = side * (A.eye + size * t)
    const a =
      A.aperture * (1 + side * 0.107 * A.skew) * (0.84 + 0.245 * A.expression) * (1 - effort * (0.223 + side * 0.067))
    const y =
      164.35 +
      t * A.tilt +
      0.16 * side * A.skew +
      0.116 * A.mood * t * t +
      0.159 * (0.5 - A.expression) * t +
      effort * (0.092 * t + 0.024)
    const corner = (0.19 * F.angle - 0.062 * F.hood) * t + 0.072 * t * t * (1 - F.hood)
    const open = knClamp(a, 0.64, 1.028) * (1 - 0.41 * (F.rise(164.86) - F.rise(163.86) - 1))
    // The lid peaks slightly inside the pupil. At its nasal end a short
    // shelf rolls down to the lacrimal lake. The lower arc is flatter.
    const base = y + corner
    const duct = bell(t + 0.844, 0.112) * b
    const flick = bell(t - 0.693, 0.31) * b
    const upper = (0.542 + 0.116 * A.cant - 0.073 * F.hood) * b * (1 - t * (0.224 + 0.152 * A.shape))
    const lower = (0.299 + 0.097 * A.cant + 0.083 * F.hood) * b * (1 + 0.157 * t)
    const top = base + open * upper - 0.064 * b * (1 - t) - 0.058 * duct + 0.016 * flick
    const bot = base - open * lower + 0.086 * duct - 0.019 * flick
    return { x, y: base, top, bot, b }
  }
  function dome(x, y) {
    if (F.life) return planes.dome(x, y)
    const dx = abs(x) - A.eye,
      dy = y - 164.36
    return 8.351 - F.depth - 0.329 * dx - 0.288 * dx * dx - 0.318 * dy * dy + 0.117 * bell(dx, 0.668) * bell(dy, 0.65)
  }
  // The edges of the aperture are shared by lids and cornea. No eye sphere or
  // lip sphere can escape the surface, even at a grazing angle.
  const cols = [],
    e = hero ? 22 : 6
  const inner = A.eye - size,
    outer = A.eye + size
  const stops = hero ? Array.from({ length: 15 }, (_, j) => (inner * j) / 15) : [0, 0.52, 0.98]
  for (const a of stops) if (a < inner - 0.075) cols.push({ theta: Math.asin(a / 8) })
  for (let i = 0; i <= e; i++) cols.push({ theta: Math.asin((inner + (2 * size * i) / e) / 8), lid: (i * 2) / e - 1 })
  const span = Math.asin(outer / 8)
  for (let i = 1; i <= (hero ? 12 : 3); i++) {
    const u = i / (hero ? 12 : 3)
    cols.push({ theta: L(span, PI / 2, hero && F.life ? u * (0.399 + 0.601 * u) : u) })
  }
  for (let i = 1; i <= (hero ? 16 : 4); i++) cols.push({ theta: L(PI / 2, PI, i / (hero ? 16 : 4)) })
  const left = cols
    .slice(1)
    .reverse()
    .map((c) => ({ ...c, side: -1 }))
  const around = [...left, ...cols.map((c) => ({ ...c, side: 1 }))]
  const rows = [
    ...(hero
      ? [152.32, 152.47, 152.82, 153.22, 153.66, 154.08, 154.57, 155.04, 155.51, 155.92, 156.26, 156.59]
      : [152.32, 152.87, 153.66, 154.6, 155.56, 156.26]
    ).map((y) => ({ y })),
    ...(hero
      ? [
          -1, -0.932, -0.8, -0.632, -0.43, -0.246, -0.108, -0.039, 0, 0.043, 0.117, 0.265, 0.432, 0.57, 0.734, 0.859,
          0.95, 1,
        ]
      : F.life
        ? [-1, -0.57, -0.43, -0.14, 0, 0.265, 0.432, 0.75, 1]
        : [-1, -0.61, -0.14, 0, 0.3, 0.75, 1]
    ).map((m) => ({ m })),
    ...(hero
      ? [
          158.93,
          159.16,
          159.39,
          159.62,
          159.84,
          160.02,
          160.19,
          160.31,
          160.421,
          ...(F.life
            ? [
                160.5, 160.564, 160.611, 160.66, 160.702, 160.741, 160.783, 160.82, 160.863, 160.899, 160.94, 160.981,
                161.032, 161.09, 161.174, 161.271,
              ]
            : [160.52, 160.631, 160.74, 160.86, 160.99, 161.12, 161.27]),
          161.41,
          161.61,
          161.78,
          161.94,
          162.11,
          162.31,
          162.56,
        ]
      : F.life
        ? [159.54, 160.09, 160.45, 160.86, 161.12, 161.41, 161.78, 162.36]
        : [159.54, 160.09, 160.45, 160.97, 161.53, 162.36]
    ).map((y) => ({ y })),
    ...(hero
      ? [
          -1, -0.831, -0.665, -0.544, -0.414, -0.297, -0.193, -0.113, -0.057, -0.028, -0, +0, 0.031, 0.071, 0.129,
          0.221, 0.299, 0.377, 0.453, 0.535, 0.648, 0.768, 0.89, 1,
        ]
      : [-1, -0.56, -0.21, -0, +0, 0.07, 0.35, 0.62, 1]
    ).map((d) => ({ d })),
    ...(hero
      ? [
          166.86,
          167.18,
          167.53,
          168.05,
          168.54,
          169.24,
          ...(F.life && (o.style !== 9 || studioCut.study)
            ? [
                169.76, 170.24, 170.92, 171.42, 172.05, 172.62, 173.16, 173.8, 174.43, 175, 175.53, 176.12, 176.62,
                177.1, 177.56, 177.97,
              ]
            : [170.24, 171.42, 172.62, 173.8, 175, 176.12, 177.1, 177.97]),
          178.34,
          178.68,
          178.95,
          179.1,
          179.18,
          179.2,
        ]
      : [167.42, 168.69, 170.63, 173.65, 175.94, 178.05, 179.2]
    ).map((y) => ({ y })),
  ]
  if (hero && F.life?.furrows) {
    const first = rows.findIndex((row) => row.y === 166.86)
    const end = rows.findIndex((row) => row.y >= 175.53)
    const extra = studioFurrows(F, effort)
    rows.splice(first, end - first, ...extra)
    if (rows[first + extra.length].y > 175.53) rows.splice(first + extra.length, 0, { y: 175.53 })
  }
  if (hero && F.life) {
    const malar = rows.filter(({ y }) => y >= 158.93 && y <= 162.56)
    malar.forEach((row, i) => {
      row.station = (i + 1) / (malar.length + 1)
    })
  }
  p.on(4).use('skin', o.skin)
  p.group++
  // A loose actor has one renderer-wide seed. Encode appearance on this chart
  // so age, sun spots and nicks stay with the individual even on the turntable.
  const shadow = A.woman ? 0 : hero ? (A.rough > 0.67 ? 2 : A.rough > 0.15 ? 1 : 0) : A.beard ? 2 : 1
  const skinU = -300 - 64 * (shadow + 3 * A.trace)
  const mark = A.trace ? (A.traceSide === 1 ? 1 : 2) : 0
  const skinV =
    32 *
    (Math.round(A.age * 7) +
      8 * mark +
      24 * Math.floor(A.ageSpot * 4) +
      (hero ? 96 * (1 + Math.round(A.rough * 3)) : 0))
  const data = []
  // The remaining stubble on the shaved heads changes height from
  // forehead to temple, above the ear and then down into the nape.
  const shorn = F.life?.shorn
  const shaveLine =
    shorn && studioSection([0, 0.26, 0.55, 0.74, 0.94, 1.1, 1.24, 1.42, 1.68, 1.91, 2.08, 2.37, 2.68, PI], shorn)
  for (const spec of rows) {
    const verts = []
    const upper = spec.d >= 0 && !Object.is(spec.d, -0)
    const lip = spec.m !== undefined
    const eye = spec.d !== undefined
    const fromEye = eye && upper && spec.d === 0
    const rho = eye ? abs(spec.d) : 0
    for (const { theta, side, lid } of around) {
      const k = side,
        s = sin(theta),
        c = cos(theta)
      let y = spec.y ?? (lip ? 157.86 + spec.m * 0.91 : L(164.36, upper ? 166.49 : 162.81, rho))
      if (spec.station && c > 0) y = L(y, planes.latitude(y, theta, spec.station), S(0, 0.452, c))
      const zone = c < 0 ? 0 : S(0, 0.54, c)
      let a = s * row(y).w,
        x = k * a,
        val = 0,
        lipTone = 0,
        dark = 0,
        rim = 0,
        damp = 0,
        plump = 0
      if (spec.track) {
        ;[y, plump] = spec.track(7.074 * k * s, zone)
      }
      if (lip && c > 0) {
        const tissue = lipAt(x, spec.m, y)
        y = tissue.y
        dark = tissue.shade
        val = tissue.color
        plump = tissue.z
      }
      if (eye && lid !== undefined) {
        const q = eyelid(k, lid)
        a = abs(q.x)
        y =
          F.life && hero
            ? planes.lidStation(q, lid, rho, upper)
            : L(upper ? q.top : q.bot, upper ? 166.49 : 162.81, rho)
      }
      if (F.life && eye && c > 0 && lid === undefined) {
        // The same polar grid continues into the temple and nasal root.
        // Change the latitude before evaluating depth on the new section.
        const stop = 8 * s < inner ? -1 : 1
        const d = stop < 0 ? inner - 8 * s : 8 * s - outer
        const q = eyelid(k, stop)
        y = L(y, L(q.top, upper ? 166.49 : 162.81, rho), S(1.931, 0, d))
      }
      const R = row(y)
      const u = s * R.w
      x = k * u
      // The inner lid and cornea share their exact rim. Fade that remapping
      // to zero before the temple, where a flat clamp would crease the skull.
      if (eye && c > 0) {
        const E = F.eyes?.[+(k > 0)]
        const projected = !E
          ? 8 * k * s
          : lid !== undefined
            ? eyelid(k, lid).x
            : 8 * s < inner
              ? (k * 8 * s * E.inner) / inner
              : k * (8 * s + (E.outer - outer) * S(PI * 0.45, span, theta))
        // A low fold concentrates several rings into the first millimetre.
        // Move those rings across the socket with anatomical distance,
        // independently of the number compressed by the fold.
        let phase = rho
        if (F.life && hero && lid !== undefined) {
          const q = eyelid(k, lid)
          const edge = upper ? q.top : q.bot
          phase = (y - edge) / ((upper ? 166.49 : 162.81) - edge)
        }
        x = L(x, projected, S(1, 0, phase) * S(PI * 0.469, span, theta))
      }
      const above = c < 0 ? R.cz + R.back * c : frontAt(x, y, R)
      let z = above + plump
      if (F.life && c > 0 && abs(x) < 5.418 && y > 155.91 && y < 159.73) {
        const q = planes.vermilion(x, y)
        val = q.color
        lipTone = q.top
        dark = q.shade
        damp = q.moisture
      }
      if (eye && lid !== undefined && F.life) {
        const q = planes.roll(eyelid(k, lid), lid, rho, upper, y, above)
        z = q.z
        rim = q.rim
        dark = q.dark
        damp = q.humid
      } else if (eye && lid !== undefined) {
        const q = eyelid(k, lid),
          edge = upper ? q.top : q.bot
        const base = dome(q.x, edge)
        // Give the exposed edge its thickness before folding back into
        // the socket. The orbital fat pad overhangs a deep or hooded lid.
        const fold = knClamp(
          0.386 + 0.075 * A.cant - 0.191 * F.hood - 0.045 * lid * lid + 0.033 * k * A.skew,
          0.196,
          0.485,
        )
        const canthus = S(1, 0.68, abs(lid))
        const rimPad = 0.5
        const weight = knClamp(0.9 - 0.48 * F.hood + 0.368 * F.depth, 0.217, 1)
        const top =
          0.154 * bell(rho - 0.165, 0.193) +
          0.071 * bell(rho - 0.044, 0.079) -
          (0.081 + 0.093 * A.age) * weight * bell(rho - fold, 0.061 + 0.033 * A.age) +
          (0.081 + 0.157 * F.hood) * bell(rho - fold - 0.173 - 0.011 * lid, 0.246)
        const bottom =
          0.048 * bell(rho - 0.116, 0.089) +
          (0.061 + 0.085 * rimPad) * bell(rho - 0.177, 0.151) -
          (0.031 + 0.043 * rimPad) * bell(rho - 0.342 + 0.061 * lid, 0.103) +
          (0.087 + 0.169 * rimPad) * bell(rho - 0.551, 0.291)
        const lacrimal = 0.069 * bell(lid + 0.866, 0.11) * bell(rho - 0.087, 0.197)
        const volume = (upper ? top : bottom) * (0.127 + 0.873 * knMix(canthus, q.b, 0.237)) + lacrimal
        const round = base - 0.197 * rho * rho + (upper ? 0.098 : 0.046) * knStep(0, 0.237, rho)
        z = L(round + volume * S(0, 0.058, rho), above, S(0.068, (upper ? 0.846 : 0.693) - 0.259 * abs(lid), rho))
        rim = upper
          ? 0.84 * bell(rho, 0.213) + weight * 0.516 * bell(rho - fold, 0.099)
          : 0.26 * bell(rho, 0.12) + 0.32 * bell(rho - 0.41 + 0.07 * lid, 0.17)
        dark = upper ? 0.938 * bell(rho, 0.084) + 0.261 * weight * bell(rho - fold, 0.079) : 0.187 * bell(rho, 0.076)
      }
      if (eye && F.life && c > 0) {
        // Continue the lateral crease over the temple and the inner
        // fold onto the root of the nose. Both canthi occlude the sclera.
        const E = F.eyes[+(k > 0)]
        const lateral = abs(x) - E.outer
        const medial = abs(x) - E.inner
        const crease =
          E.lateral + (0.15 + 0.22 * A.age) * lateral + (0.063 + 0.092 * F.hood) * Math.sin(3.086 * lateral)
        const inner = E.nasal + 0.45 * medial + 0.58 * medial * medial
        const temple =
          bell(y - crease, 0.103 + 0.046 * F.hood) *
          bell(lateral - 0.083, 0.62 + 0.391 * A.age) *
          S(-0.391, 0.05, lateral)
        const duct = bell(y - inner, 0.119) * bell(medial, 0.357) * S(0.31, 0.014, medial)
        const corner =
          bell(medial, 0.415) * bell(y - E.nasal, 0.387) + bell(lateral, 0.472) * bell(y - E.lateral, 0.513)
        z -= (0.037 + 0.052 * A.age) * temple * S(0.0, 0.23, lateral) + 0.08 * duct * S(0, -0.247, medial)
        dark = 1 - (1 - dark) * (1 - (0.128 + 0.212 * A.age) * temple) * (1 - 0.378 * duct) * (1 - 0.29 * corner)
      }
      const color = skin(x, y, z, zone, val, rim, lipTone)
      let whiskers = 0
      if (hero && F.life && !studioCut.study && (A.cut === 'shadow' || A.cut === 'shaven' || F.life.tonsure)) {
        const edge = shaveLine
          ? F.raw(shaveLine(theta))
          : L(F.hairline, 169.531, S(0.49, 1.47, theta)) - 7.492 * S(1.26, 2.489, theta)
        const amount = F.life.tonsure ?? (A.cut === 'shaven' ? 0.036 : 0.111)
        const contour = 0.174 * sin(5.26 * theta * k) + 0.091 * cos(15.94 * theta) + 0.056 * sin(26.12 * theta * k)
        const rear = S(1.41, 2.97, theta)
        const weight =
          amount *
          S(-1.21 - 1.476 * rear, 1.67 + 1.693 * rear, y - edge + contour) *
          (1 - 0.495 * rear * S(166.564, 161.507, y))
        whiskers = weight * S(162.633, 164.861 + 1.672 * rear, y)
        const fade = weight * (0.304 + 0.016 * rear)
        for (let i = 0; i < 3; i++)
          color[i] = L(color[i], A.hair[i] * 0.465 + color[i] * [0.071, 0.231, 0.308][i], fade)
      } else if (!studioCut.study && (A.cut === 'shaven' || A.cut === 'shadow' || F.life?.tonsure)) {
        const hairline = L(172.69 + 0.47 * sin(theta * 6.84), 166.61, S(0.49, 1.37, theta)) - 7.4 * S(1.62, 2.44, theta)
        const shade =
          (F.life?.tonsure ?? (A.cut === 'shaven' ? 0.17 : 0.65)) *
          (F.life?.tonsure ? S(F.hairline - 0.48, F.hairline + 2.53, y) : S(hairline - 0.6, hairline + 2.27, y))
        for (let i = 0; i < 3; i++) color[i] = L(color[i], A.hair[i] + color[i] * 0.17, shade)
      }
      if (F.scalp && y > 155.5) {
        const pigment = F.scalp.roots(k * theta, y)
        // Share the cropped ends with the shaven-scalp shader between
        // short guard hairs where the underlayer gives way to skin.
        if (F.life.groom.fade || F.life.groom.form === 'coil') whiskers = max(whiskers, pigment)
        for (let i = 0; i < 3; i++) color[i] = L(color[i], min(A.hair[i] * 0.681, color[i] * 0.539), pigment)
      }
      p.col = color.map((v) => Math.max(0.0001, v * (1 - dark)))
      const angleLift =
        F.lift * S(158.79, 152.42, y) * (F.life ? S(-0.161, -0.971, c) : S(0.84, -0.25, c)) +
        (F.life ? 0.037 : 0.16) * S(153.21, 152.32, y) * s * s +
        (F.life ? F.life.underjaw[8] * S(1.627, 5.897, F.chinDepth - z) * S(154.481, 152.32, y) : 0)
      const drop = c > 0 ? planes.overhang(x, y) : 0
      const chart = F.life
        ? 8 * k * (c <= 0 ? theta : Math.asin(min(1, abs(x) / R.w)))
        : L(theta * k * 8, 8 * Math.asin(knClamp(x / 8, -1, 1)), S(0.29, 0.65, c))
      const spread = F.life && c > 0 ? planes.flare(x, y) : 0
      const idx = p.vert(
        x + spread,
        y + angleLift + drop,
        z,
        chart + spread * 0.848 + skinU,
        y + drop - 152 + skinV,
        1,
        1,
      )
      if (F.life && hero) {
        // The boot-mud channel is free on the face. Its use is local
        // to each height band, for lip sheen, nostrils or the tear rim.
        const occlusion = c > 0 ? knClamp(planes.nostrils(x, y)) : 0
        p.X[idx * 3 + 2] = 1 - max(damp, 0.942 * occlusion)
        if (whiskers > 0) p.C[idx * 4 + 3] = whiskers
      }
      verts.push(idx)
    }
    // Ground the eye openings in actual topology.
    if (data.length && !fromEye) {
      const prev = data.at(-1)
      for (let i = 1; i < verts.length; i++)
        p.I.push(prev[i - 1], prev[i], verts[i], prev[i - 1], verts[i], verts[i - 1])
    }
    data.push(verts)
  }
  if (hero && F.life) {
    F.rows = data
    // Seat any later whiskers against the finished skin.
    studioRoundAla(p.P, p.U, F)
  }
  // Close the bottom of the mandible. The old cut could show a hollow shelf above the neck.
  const crown = data.at(-1),
    top = p.vert(0, 179.216, row(179.2).cz, skinU, skinV + 27, 0.83, 1)
  for (let i = 1; i < crown.length; i++) p.I.push(top, crown[i - 1], crown[i])
  if (hero && F.life && !studioCut.study) p.C[top * 4 + 3] = p.C[crown[0] * 4 + 3]
  const root = data[0],
    center = p.vert(0, 152.31 + 0.23 * F.lift, 3.7, skinU, skinV + 0.1, 0.6, 1)
  for (let i = 1; i < root.length; i++) p.I.push(center, root[i], root[i - 1])
  if (hero && F.life) F.underChin = center
  for (const side of [-1, 1]) {
    const n = hero ? 10 : 3
    const irisStart = p.C.length
    p.use('skin', F.life ? 1 : 0xbba58e)
    p.grid(
      e,
      n,
      (s, t, q) => {
        const E = eyelid(side, s * 2 - 1)
        q.x = E.x
        q.y = L(E.bot, E.top, t)
        q.z = dome(E.x, q.y)
        if (F.life) {
          // A small lacrimal papilla rises next to the inner fold. The
          // rounded meniscus returns exactly to the shared edge vertices.
          const duct = 0.058 * bell(s - 0.089, 0.065) * bell(t - 0.445, 0.321)
          const fold = 0.029 * bell(s - 0.156 + 0.061 * t, 0.029)
          const wet = 0.029 * bell(t - 0.096, 0.091) + 0.017 * bell(t - 0.91, 0.079)
          q.z += (duct + fold + wet) * S(0, 0.052, s) * S(1, 0.866, s) * S(0, 0.096, t) * S(1, 0.914, t)
        }
        q.u = -100 + E.x - side * (A.eye - 0.039) - 0.096 * A.skew - A.look * (1 - 0.86 * effort)
        q.v =
          (q.y - 164.457 - 0.139 * side * A.skew) * knClamp(F.rise(164.86) - F.rise(163.86), 0.911, 1.16) +
          4 * (Math.min(7, Math.floor(8 * A.iris)) + (side < 0 ? 8 : 0))
        if (F.life) {
          const aim = F.eyes[+(side > 0)]
          const unit = 1.256 / (F.life.iris * F.s)
          // The exposed arc of the iris locates its centre more
          // reliably than the midpoint between the upper and lower lids.
          const offset = side > 0 ? 2 : 0
          const dx = F.life.gaze[offset] * F.s,
            dy = F.life.gaze[offset + 1] * F.s
          q.u = -100 + (E.x - aim.pupil - dx) * unit
          q.v =
            (F.rise(q.y) - F.rise(aim.level) + dy) * unit +
            4 * (Math.min(7, Math.floor(8 * A.iris)) + (side < 0 ? 8 : 0) + 16 * (1 + Math.round(F.hood * 7)))
        }
        // Relay the actual position between the moving lids for lash shadow.
        q.shade = F.life ? 0.108 + 0.881 * t : 0.86 - 0.37 * t * t
        q.ao =
          (0.981 - 0.519 * t * t * t - 0.122 * (1 - t) ** 7) *
          (0.649 + 0.351 * knStep(0, 0.281, s) * knStep(1, 0.846, s))
      },
      { flip: side < 0 },
    )
    // Four channels travel with the curved aperture. The first holds
    // the distance between lids, the other three the sitter's pigment.
    if (F.life) {
      const rgb = knCol(F.life.limbus)
      for (let j = irisStart; j < p.C.length; j += 4) {
        p.C[j + 1] = rgb[0]
        p.C[j + 2] = rgb[1]
        p.C[j + 3] = Math.sqrt(rgb[2])
        p.X[3 * (j / 4) + 2] = (((j - irisStart) / 4) % (e + 1)) / e
      }
      if (hero && !studioCut.study) studioCilia(p, A, side, eyelid, dome)
    }
    // Brow and the glabella are one gesture, high at the temple, weighted at the nose.
    const mature = S(0.5, 0.96, A.age)
    const brow = (s, t) => {
      if (F.life) return planes.brow(side, s, t, frontAt)
      const a =
          0.993 + 0.25 * (A.eye - 3.25) + 0.31 * (A.split - 0.49) + s * (4.174 + 0.46 * F.span + 0.31 * A.jawline),
        x = side * a
      const f = 0.049 + 0.951 * pow(max(0, sin(PI * pow(s, 0.62 + 0.262 * A.dimple))), 0.523 + 0.17 * A.furrow)
      const y =
        (A.woman ? 165.93 : 165.636) +
        0.516 * A.brow +
        0.22 * (A.expression - 0.5) +
        (0.167 + 0.733 * A.furrow) * sin(PI * (s - 0.102 - 0.116 * A.shape)) -
        0.34 * s +
        (F.angle * (s - 0.39) * 1.7 +
          0.141 * F.hood -
          (0.149 + 0.263 * mature) * S(0.62, 1, s) +
          0.067 * (A.jawline - 0.44) * sin(26 * s + (A.seed % 9)) +
          0.021 * cos(42 * s + 3 * t) * f) +
        0.05 * side * t +
        0.34 * A.skew * side +
        A.arch * side * sin(PI * s) * (1 - 0.62 * effort) +
        0.86 * (A.cant - 0.5) * (s - 0.5) -
        effort * (0.62 - 0.72 * s + 0.112 * side) +
        (t - 0.5) * f * (A.woman ? 0.373 : 0.482 + 0.211 * A.age) * (0.64 + 0.515 * A.furrow + 0.303 * A.split)
      const cut = hero && side === A.nick ? 0.37 * bell(s - 0.661 + 0.037 * (t - 0.5), 0.034) : 0
      return [x, y, frontAt(x, y) - 0.013 + f * 0.121 * sin(t * PI * 0.88 + 0.12) - cut]
    }
    if (F.life)
      p.use(
        'skin',
        A.skin.map((v, i) => v * (0.973 - 0.251 * F.life.orbit[4]) + 0.133 * A.hair[i]),
      )
    else
      p.use(
        'hair',
        A.hair.map((v, i) => v * 0.696 + A.skin[i] * (0.158 + 0.142 * mature)),
      )
    if (!F.life || !hero)
      p.grid(
        hero ? 37 : 7,
        hero ? 5 : 2,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = brow(s, t)
          q.u = (F.life ? 76 : 0) + s * 5
          q.v = t * 1.5 - s * 5
          q.shade = F.life
            ? 1.19 - 0.802 * sin(PI * t) * sin(PI * s) ** 0.425 + 0.119 * sin(49 * s + 2.92 * t)
            : 0.715 + 0.416 * t + 0.16 * sin(s * 55 + t)
        },
        { flip: side < 0 },
      )
    if (hero && !studioCut.study && F.life) studioBrowTufts(p, A, side, brow)
    else if (hero && !studioCut.study) {
      const rand = knRand(A.seed + side)
      for (let i = 0; i < 68; i++) {
        const s = rand() * 0.93,
          a = 0.03 + rand() * 0.5,
          l = 0.06 + rand() * 0.13
        const path = [brow(s, a), brow(s + l * 0.6, a + 0.4), brow(min(1.02, s + l), 0.75 + rand() * 0.46)]
        if (side === A.nick && s < 0.679 && s + l > 0.637) {
          // Stop the longer guard hairs either side of the break in the brow.
          if (s > 0.61) continue
          for (let j = 1; j <= 2; j++) path[j] = brow(s + ((0.621 - s) * j) / 2, a + 0.24 * j)
        }
        path.forEach((v, j) => (v[2] += j === 2 ? 0.039 : 0.041))
        p.use(
          'hair',
          A.hair.map(
            (v, j) =>
              v * (i % 5 ? 0.66 : 1.75) + (i % 5 === 1 || i % 11 === 2 ? 0.133 : 0.004) * mature * [1, 0.924, 0.831][j],
          ),
        )
        p.tube(path, [0.026, 0.035, 0.005], { seg: 3, cap: '' })
      }
    }
    if (hero && !studioCut.study && !F.life) studioExpression(p, A, o, side, frontAt, eyelid, dome, row)
    if (hero && F.life) studioAuricle(p, A, side, row, !studioCut.uncover && !studioCut.study && o.style === 9)
    else if (hero) studioPinna(p, A, side, row)
    else studioEar(p, A, side)
  }
  if (studioCut.study) return true
  if (hero && F.life && !A.woman) {
    if (F.life.beardShape) studioLongBeard(p, A, frontAt, row)
    if (F.life.moustache) studioBrush(p, A, frontAt)
  } else if (A.beard >= 2 && !A.woman) studioBeard(p, A, hero, frontAt, row)
  if (F.scalp) {
    studioCoiffure(p, A, row, frontAt)
    return true
  }
  if (A.woman && [0, 1, 2, 8, 9].includes(o.style ?? 0)) {
    studioCrown(p, A, o.style ?? 0, row, frontAt)
    return true
  }
  if (!A.woman && (A.cut === 'shaven' || A.cut === 'shadow')) return true
  if (!A.woman && [0, 3, 8, 9].includes(o.style ?? 0)) {
    if (hero || o.style !== 9) studioCrop(p, A, o.style ?? 0, row, frontAt)
    return true
  }
}

function studioEar(p, A, k) {
  // The game close-up keeps a light shell.
  const { sin, cos, PI } = Math
  const rings = [
    [0.02, 0, 0.56],
    [0.58, 0.17, 0.81],
    [0.82, 0.08, 0.77],
    [0.96, 0.33, 0.98],
    [1, -0.27, 0.76],
    [0.2, -0.92, 0.58],
  ]
  const c = A.skin.map((v, i) => v * [1.04, 0.81, 0.73][i])
  p.use('skin', c)
  p.grid(
    7,
    rings.length - 1,
    (s, t, q, i, j) => {
      const [r, h, shade] = rings[j],
        th = s * 2 * PI
      const u = sin(th) * r * (1 + 0.21 * r * cos(th)),
        v = cos(th) * r
      q.x = k * (A.form.row(163).w + 0.31 + 0.67 * u + 0.24 * v + 0.88 * h)
      q.y = 163.29 + v * 2.84
      q.z = (A.form.ear.z ?? -0.41) - u * 1.28 - 0.71 * v + 0.37 * h
      q.shade = shade
    },
    { flip: k < 0 },
  )
}

// Sculpt the outer rim, the Y of the antihelix, the tragus and the soft
// lobe on a single surface. The root is fitted to this individual's skull.
function studioPinna(p, A, k, row) {
  const { sin, cos, exp, min, max } = Math
  const bell = (q, w) => exp(-((q / w) ** 2))
  const warm = A.skin.map((v, i) => v * [1.036, 0.86, 0.81][i])
  const ear = A.form.ear
  const a0 = 163.13 + 0.226 * A.skew * k + ear.offset
  const height = ear.height,
    width = ear.breadth
  const at = (a, r, returning) => {
    const v = cos(a) * r,
      u = sin(a) * r
    const h = v * height,
      z = u * width * (1 + 0.173 * v - 0.21 * v * v)
    const y = h + a0 + 0.173 * u
    const root = row(a0).w + 0.28 * (row(y).w - row(a0).w)
    const lobe = bell(h + 2.23, 0.72) * bell(z - 0.09, 0.91)
    const fitted = !!A.form.life
    const sweep = fitted
      ? 0.55 + ear.flare + 0.271 * v + 0.47 * u + 0.097 * A.age + 0.065 * v * u
      : 0.55 + ear.flare + 0.36 * v + 0.28 * u + 0.141 * A.age + 0.147 * v * u
    const front = knStep(-0.84, -0.09, u)
    const helix = bell(r - 0.868, 0.112) * (0.12 + 0.28 * front) * knStep(-0.81, -0.36, v)
    const scapha = bell(r - 0.685, 0.093) * knStep(-0.69, -0.26, v) * front
    const bowl = bell(z + 0.04, 0.63) * bell(h + 0.315, 0.91)
    const canal = bell(z + 0.329, 0.302) * bell(h + 0.266, 0.344)
    const ridge = (a, b, c, d, w) => {
      const e = c - a,
        f = d - b,
        t = min(1, max(0, ((z - a) * e + (h - b) * f) / (e * e + f * f)))
      return exp(-(((z - a - t * e) ** 2 + (h - b - t * f) ** 2) / (w * w)))
    }
    const bend = ridge(0.39, -1.18, 0.88, -0.36, 0.277)
    const fork = max(
      ridge(0.88, -0.36, 0.61, 0.83, 0.241),
      ridge(0.61, 0.83, -0.068, 1.87, 0.225),
      ridge(0.61, 0.83, 0.87, 1.42, 0.193),
    )
    const rootFold = ridge(-1.17, 0.92, -0.12, 0.54, 0.217)
    const tragus = bell(z + 0.925, 0.29) * bell(h + 0.32, 0.515)
    const base = 0.167 * sweep + 0.738 * sweep * knStep(-0.99, -0.36, u)
    const lift =
      0.119 +
      0.24 * lobe +
      0.287 * max(fork, bend) +
      0.416 * tragus +
      0.292 * rootFold +
      helix -
      0.108 * scapha -
      0.248 * bowl -
      0.147 * canal
    const attach = knStep(-0.47, -0.92, u) * knStep(-0.15, -0.94, v) + 0.53 * knStep(-0.73, -0.99, u)
    const e = base + lift - 0.542 * knStep(0.938, 1.022, r) - returning - 0.41 * attach + 0.096 * knStep(-0.8, -0.96, v)
    const shade =
      (0.85 +
        0.206 * helix +
        0.149 * max(fork, bend) +
        0.14 * lobe +
        0.21 * tragus +
        0.115 * rootFold -
        0.238 * bowl -
        0.473 * canal -
        0.17 * scapha) *
      (0.83 + 0.17 * knStep(0.99, 0.88, r))
    const hang = fitted ? knStep(-0.18, -0.93, v) : 0
    const tilt = fitted ? 0.443 * knStep(0.6, -0.8, u) + 0.237 * hang : 0
    const outward = fitted ? 0.227 * hang - 0.148 * knStep(0.71, 0.952, v) - 0.176 * knStep(-0.72, -0.89, u) : 0
    return [k * (root + e + outward), y, (ear.z ?? -0.385) - z - ear.slant * h + 0.17 * e + tilt, shade]
  }
  p.use('skin', warm)
  // Radius increases past the rim and then folds under the helix, into the hair.
  p.grid(
    62,
    35,
    (s, t, q, i, j) => {
      const r = j <= 31 ? 0.0001 + (0.9999 * j) / 31 : 1 - (j - 31) * 0.146
      ;[q.x, q.y, q.z, q.shade] = at(knTau * s, r, j <= 31 ? 0 : 0.235 + 0.265 * (j - 31))
      q.u = s * 15
      q.v = t * 5
    },
    { flip: k < 0 },
  )
}

function studioBeard(p, A, hero, frontAt, row) {
  const { abs, cos, sin, min, max } = Math
  const S = knStep,
    L = knMix
  const length = A.beard === 4 ? 7.1 : A.beard === 3 ? 3 : 0.58
  const long = hero ? length * (0.83 + 0.34 * A.mark) : length
  // Shape the beard on this particular jaw before dressing it with strands.
  // The short hairs fade into the cheek. The two sides hang independently.
  const fullness = hero ? 0.91 + 0.41 * A.dimple : 1
  const curl = hero ? 0.28 + A.brow : 0
  const at = (s, t) => {
    const th = (s - 0.5) * 3.28,
      a = abs(th)
    const top = 156.36 + 3 * S(0.23, 0.56, a) + 4.95 * S(0.79, 1.62, a) + 0.22 * cos(th * 13 + A.age * 8)
    const bottom =
      L(152.36 - long * (0.54 + 0.46 * cos(min(a, 1.1) * 1.4)), 157.78, S(0.64, 1.54, a)) -
      (0.25 + 0.061 * long) * abs(sin(th * 10 + A.age))
    const cheek = hero
      ? 0.61 * sin(4.4 * th + A.brow) * S(0.2, 0.78, a) - 0.22 * cos(th * 30) + 0.14 * sin(th * 47 + A.brow)
      : 0
    const point = hero
      ? long * (0.16 * cos(5.71 * th + A.skew) * A.cant - 0.17 * sin(3.79 * th + A.shape) * A.split) * S(1.37, 0.25, a)
      : 0
    const y = L(bottom + point + (hero ? 1.47 * knSmooth(1.27, 1.63, a) : 0), top + cheek, t),
      R = row(max(153.88, y)),
      x = sin(th) * R.w
    const depth = max(0, 153.88 - y),
      grain = 0.11 * sin(21 * th + y * 0.58) + 0.09 * sin(12 * th - y * 0.32)
    const taper = hero ? knSmooth(1.618, 1.19, a) : 1
    const body = S(1, 0.62, t) * taper
    const bend = curl * body * (0.18 * sin(12 * t + 5 * th) + 0.11 * cos(th * 11 - 8 * t))
    // By the ear, sweep the hair forward and fold it back into the skin.
    // The cheek function only describes the front hemisphere of the skull.
    const angle = hero ? th * (0.884 + 0.046 * S(0.79, 0.14, t)) : th
    const side = hero ? sin(angle) * R.w : x
    const off = 0.046 + (0.72 + grain + 0.082 * long) * body * fullness + bend - 0.32 * (1 - taper)
    return [
      side * (1 - 0.047 * depth) + sin(angle) * off + bend,
      y,
      frontAt(side, max(y, 153.88)) + cos(angle) * off + 0.152 * depth,
    ]
  }
  p.use(
    'hair',
    A.hair.map((v) => v * 0.64),
  )
  if (A.beard !== 5) {
    p.grid(hero ? 64 : 22, hero ? 16 : 6, (s, t, q) => {
      ;[q.x, q.y, q.z] = at(s, t)
      q.shade = 0.74 + 0.2 * sin(s * 94 + t * 2) + 0.14 * cos(s * 43 - t * 2.1)
      q.u = s * 25
      q.v = t * (6 + long)
    })
    if (hero) {
      // Return towards the neck under the jaw to close the silhouette.
      p.grid(
        64,
        7,
        (s, t, q) => {
          const [x, y, z] = at(s, 0)
          const edge = S(0.21, 0.47, abs(s - 0.5))
          const r = (0.16 * sin(s * 92 + t * 4) + 0.097 * cos(s * 135 - t * 6)) * sin(Math.PI * t)
          q.x = x * (1 - (0.56 - 0.29 * edge) * t * t)
          q.y = y + (154.67 + 3.37 * edge - y) * t * t + 0.18 * t + r
          q.z = L(z, 3.28 - 1.49 * edge, t)
          q.u = s * 26
          q.v = t * 7
          q.shade = 0.56 + r * 0.51 - 0.31 * t
        },
        { flip: true },
      )
      studioLocks(p, A, at, long)
      if (A.whisker === 'split' && long >= 4) studioPlaits(p, A, at)
    }
  }
  for (const k of [-1, 1]) {
    const moustache = studioMoustache(A, k, frontAt)
    p.use(
      'hair',
      A.hair.map((v, i) => v * 0.6 + (hero ? knStep(0.64, 0.941, A.age) * [0.041, 0.036, 0.029][i] : 0)),
    )
    p.grid(
      hero ? 20 : 7,
      hero ? 6 : 3,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = moustache(s, t)
        q.u = (s + 0.37 * t) * 5
        q.v = t * 2
        q.shade = 0.65 + 0.27 * t + 0.12 * sin(31 * s + t * 7)
      },
      { flip: k < 0 },
    )
    if (hero) studioWhiskers(p, A, k, moustache)
  }
}
