// At inspection distance the light should catch an eyelid and the hairs at
// the temple. All these small pieces follow the head in its own bind space.
function studioExpression(p, A, o, k, frontAt, eyelid, dome, row) {
  const random = knRand(A.seed + 31 * k)
  const { sin, cos, PI, min, max } = Math
  const lid = (s, high, extra = 0) => {
    const E = eyelid(k, s * 2 - 1)
    const y = high ? E.top : E.bot
    return [E.x, y, dome(E.x, y) + extra]
  }
  p.on(4)
  const lip = studioPath(25, (t) => lid(t, 0, 0.015))
  const upper = studioPath(25, (t) => lid(t, 1, 0.024))
  p.use(
    'skin',
    A.skin.map((v, i) => v * [0.94, 0.56, 0.58][i]),
  )
  p.tube(
    lip,
    lip.map((_, j) => 0.016 + 0.022 * sin((PI * j) / 25)),
    { seg: 4, cap: '' },
  )
  const duct = lid(0.046, false, 0.021)
  p.ball(...duct, 0.165, 0.091, 0.047, 8, 5)
  p.use(
    'hair',
    A.hair.map((v) => v * 0.46),
  )
  p.tube(
    upper,
    upper.map((_, j) => 0.008 + 0.054 * sin((PI * j) / 25) ** 0.607),
    { seg: 4, cap: '' },
  )
  for (let j = 0; j < 24; j++) {
    const t = 0.16 + (0.8 * (j + random() * 0.45)) / 24
    const [x, y, z] = lid(t, 1, 0.02)
    const d = 0.08 * (0.4 + random() + t)
    p.tube(
      [
        [x, y, z],
        [x + k * d * 0.45, y - 0.014, z + 0.06],
        [x + k * d, y + d * 0.38, z + 0.12],
      ],
      [0.014, 0.017, 0.003],
      { seg: 3, cap: '' },
    )
  }
  if (o.style === 4 || (!A.woman && [0, 8, 9].includes(o.style ?? 0))) return
  const root = (u, v) => {
    const a = 1.09 + 0.39 * u + 0.094 * (1 - v)
    const y0 = 160.65 + A.iris * 1.6 + 1.34 * u + 1.4 * u * u
    const y = y0 + (170.65 - y0) * v
    const R = row(y),
      x = k * R.w * sin(a),
      z = frontAt(x, y)
    const d = 0.026 + 0.26 * knStep(0.04, 0.47, v) + 0.1 * sin(34 * u + v * 2)
    return [x + k * d * sin(a), y, z + d * cos(a) + 0.06]
  }
  p.use(
    'hair',
    A.hair.map((v) => v * 0.78),
  )
  p.grid(
    12,
    9,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = root(s, t)
      q.shade = 0.62 + 0.27 * sin(s * 54 + t * 2) + 0.1 * cos(s * 36 - t * 3)
      q.u = 4 * s
      q.v = 8 * t
    },
    { flip: k < 0 },
  )
  for (let j = 0; j < 26; j++) {
    const a = random() * 0.84 + 0.06,
      lo = random() * 0.4 - 0.085
    p.use(
      'hair',
      A.hair.map((v) => v * (0.7 + random() * 0.68)),
    )
    const line = studioPath(5, (t) => {
      const pt = root(a + (t - 0.5) * 0.115, lo + 0.58 * t)
      return [pt[0] + 0.064 * k, pt[1], pt[2] + 0.033]
    })
    p.tube(line, [0.006, 0.034, 0.05, 0.045, 0.046, 0.019], { seg: 3, cap: '' })
  }
}
// Locks are clumps swept along a field on the cheek. A second, finer pass
// breaks the outline, tapers the ends and introduces a few lighter guard hairs.
function studioLocks(p, A, at, long) {
  const rand = knRand(A.seed + 751),
    { cos, sin, PI } = Math
  const little = long < 1,
    n = little ? 29 : 36
  const salt = knSmooth(0.61, 0.94, A.age)
  const tone = (v, grey = 0) => A.hair.map((b, i) => b * v + grey * [0.214, 0.206, 0.176][i])
  const wave = 0.009 + 0.019 * A.cant + 0.01 * A.shape
  // Fade the line of the cheek with short curved hairs grown across it.
  // Put the roots in the cheek and follow the beard at the far end.
  for (let j = 0; j < 210; j++) {
    const u = (j + rand()) / 210
    const a = (u - 0.5) * 3.28
    const rise = (0.11 + rand() * 0.51) * (0.33 + 0.67 * knStep(0.18, 0.57, Math.abs(a)))
    const forward = (0.48 - u) * (0.016 + rand() * 0.049)
    const size = 0.019 + 0.022 * rand()
    const curl = 0.003 * (rand() * 2 - 1)
    const h = 0.108 + rand() * 0.085
    const line = studioPath(4, (t) => {
      const pt = at(u + forward * t + curl * sin(4 * t), 1 - 0.2 * t)
      const r = -0.046 + h * sin(t * PI) + 0.11 * t
      pt[0] += r * sin(a)
      pt[1] += rise * (1 - t)
      pt[2] += r * cos(a)
      return pt
    })
    p.use('hair', tone(0.49 + rand() * 0.78, rand() > 0.86 ? salt * rand() : 0))
    p.tube(line, [0.003, size * 0.78, size, size * 0.9, 0.005], { seg: 3, cap: '' })
  }
  for (let i = 0; i < n; i++) {
    const u = (i + 0.4 + rand() * 0.2) / n
    const sway = rand() * 6.28
    const end = -(0.028 + rand() * (little ? 0.055 : 0.114))
    const near = 0.86 + rand() * 0.18
    const wide = (0.61 + 0.31 * rand()) * (little ? 0.71 : 1.0)
    const main = (t, h = 0, high = 0) => {
      const v = knMix(near, end, t)
      const s = knClamp(u + (0.51 - u) * 0.12 * t * t + wave * sin(sway + 9.6 * t) * (0.39 + 0.6 * t) + h, 0.003, 0.997)
      const theta = (s - 0.5) * 2.8
      const pt = at(s, v)
      const r =
        (0.048 + 0.26 * sin(PI * t) + 0.19 * cos(sway + t * 9) + high) *
        (little ? 0.56 : 1) *
        knSmooth(1.39, 1, Math.abs(theta))
      pt[0] += sin(theta) * r
      pt[2] += cos(theta) * r
      return pt
    }
    const mul = 0.51 + rand() * 0.54
    const grey = rand() > 0.77 ? salt * (0.22 + 0.47 * rand()) : 0
    p.use('hair', tone(mul, grey))
    p.grid(
      6,
      little ? 6 : 11,
      (s, t, q) => {
        const edge = (s - 0.5) * 2,
          width = (0.58 + 0.65 * sin(PI * t)) * (1 - t ** 5)
        const line = main(t, edge * wide * width * 0.025, width * 0.42 * (1 - edge * edge))
        ;[q.x, q.y, q.z] = line
        q.shade = (0.86 - 0.19 * edge * edge + 0.11 * cos(8 * edge + 3 * t)) * (1 - 0.3 * t ** 6)
        q.u = s * 1.3
        q.v = t * (long + 6)
      },
      { flip: true },
    )
    for (let j = 0; j < 4; j++) {
      const w = (rand() - 0.5) * 0.032,
        l = 0.8 + rand() * 0.24
      const path = studioPath(7, (t) => main(t * l, w * (1 - t ** 4), (0.38 + 0.19 * cos(w * 82)) * sin(PI * t)))
      const r = 0.046 * (0.57 + rand())
      p.use('hair', tone(mul * (0.62 + rand() * 1.17), grey + (rand() > 0.81 ? salt * 0.75 : 0)))
      p.tube(
        path,
        path.map((_, j) => 0.006 + r * sin((PI * j) / 7) ** 0.52),
        { seg: 3, cap: '' },
      )
    }
  }
}
function studioWhiskers(p, A, k, at) {
  const rand = knRand(A.seed + 758 + 5 * k)
  for (let j = 0; j < (A.whisker === 'imperial' ? 129 : 58); j++) {
    const bristle = ['brush', 'sparse', 'imperial'].includes(A.whisker)
    const s0 = rand() * (bristle ? 0.891 : 0.745)
    const l = bristle ? 0.066 + rand() * 0.19 : 0.231 + rand() * 0.43,
      t0 = (bristle ? 0.63 : 0.38) + 0.61 * rand()
    const pts = studioPath(6, (t) => {
      const s = s0 + t * l
      const pt = at(s, t0 - (bristle ? 0.84 : 0.46) * t)
      if (A.whisker === 'imperial') pt[1] += 0.28 - 0.573 * t
      pt[2] += 0.063 + 0.056 * Math.sin(Math.PI * t)
      return pt
    })
    const r = 0.023 + 0.022 * rand()
    p.use(
      'hair',
      A.hair.map(
        (v, i) =>
          v * (0.52 + rand() * 0.64) +
          (j % 4 === 1 ? 0.77 : 0.093) * knStep(0.621, 0.949, A.age) * [0.259, 0.231, 0.211][i],
      ),
    )
    p.tube(pts, [0.011, r, r, r, r, r * 0.68, 0.005], { seg: 3, cap: '' })
  }
}

// The hairline follows the same skull as the cheek. Draw the flow from
// temple to crown in angle-height space so that it stays attached in profile.
function studioCrop(p, A, style, row, frontAt) {
  const { sin, cos, PI, abs, exp, min, max, pow } = Math
  const cap = style === 8 || style === 9
  const rng = knRand(A.seed + 4173)
  const sweep = A.split > 0.5 ? 1 : -1
  const crown = cap ? 171.23 : 179.2
  const poleZ = row(crown).cz
  const cropped = !cap && !A.woman
  const light = !studioCut.portrait
  const cut = A.cut
  const knot = style === 3 || (cropped && cut === 'queue')
  const military = ['crew', 'close', 'thinning'].includes(cut)
  const dense = cut === 'curl' || cut === 'curly'
  const fringe = cut === 'fringe' || cut === 'caesar'
  const greySide = ['thinning', 'temples', 'receding', 'widow'].includes(cut)
  const shavedSide = military || cut === 'undercut'
  const close = knot || military || (!cut && A.shape < 0.33)
  const coil = !knot && cropped && !military && (dense || cut === 'caesar')
  const parting = !knot && cropped && ['part', 'swept', 'receding', 'temples', 'widow'].includes(cut)
  const tousled = !knot && cropped && ['waves', 'fringe', 'undercut'].includes(cut)
  const grey = knSmooth(0.57, 0.95, A.age) * (greySide ? 1 : 0.57)
  const volume =
    cut === 'close'
      ? 0.128
      : cut === 'crew'
        ? 0.366
        : cut === 'thinning'
          ? 0.28
          : cut === 'caesar'
            ? 0.49
            : cut === 'receding'
              ? 0.55
              : cut === 'curl'
                ? 0.682
                : !cropped
                  ? close
                    ? 0.54
                    : 0.94 + 0.59 * A.slope
                  : close
                    ? 0.21 + 0.14 * A.slope
                    : coil
                      ? 0.71 + 0.39 * A.slope
                      : 0.63 + 0.46 * A.slope
  const g = (d, w) => exp(-((d / w) ** 2))
  const baseline = (a) => {
    const u = abs(a)
    const cut = knMix(
      172.16 + 0.85 * A.age + 0.56 * g(u - 0.67, 0.2) + 0.52 * sin(a * 3.8 + A.dimple * 4),
      168.63 + 0.25 * cos(a * 18),
      knSmooth(0.5, 0.98, u),
    )
    const ear = 166.24 - 0.21 * cos(a * 5)
    const peak = !cropped
      ? 0
      : ((1.42 * knSmooth(0.57, 1, A.age) - 0.68) * g(u - 0.57, 0.28) -
          (A.iris * 1.34 - 0.52) * g(a + sweep * 0.08, 0.32) +
          (A.mark - 0.61) * 1.77 -
          (coil ? 0.33 : 0) -
          (tousled ? 1.12 : 0)) *
        knSmooth(1.15, 0.64, u)
    const temple = knMix(cut + peak, ear, knSmooth(1, 1.43, u)) - (3.4 + 1.98 * A.mark) * g(u - 1.276, 0.142)
    const nape = 158.32 + 1.53 * A.iris + 1.83 * cos(1.71 * a)
    const line = knMix(temple, nape, knSmooth(1.66, 2.22, u)) + 0.083 * sin(34 * a) + 0.066 * sin(a * 57)
    const shaved = knot ? knMix(178.698 + 0.069 * cos(5 * a), line, knSmooth(0.836, 1.22, u)) : line
    let edge = shaved
    if (greySide) {
      const peak = g(u - 0.64, 0.293)
      if (A.cut === 'thinning') edge = knMix(178.43 + 0.37 * cos(3 * a), line, knStep(0.65, 1.17, u))
      if (A.cut === 'receding') edge += g(u, 0.97) * 1.67 + peak * 2.33
      if (A.cut === 'widow') edge += 2.13 * peak - 1.43 * g(a, 0.22)
      if (A.cut === 'temples') edge += 1.72 * peak + 0.51 * g(a, 0.45)
    }
    if (shavedSide) edge += 2.29 * g(u - 1.34, 0.274) + 1.77 * knStep(1.42, 2.16, u)
    if (A.cut === 'crew' || A.cut === 'close')
      edge = knMix(171.71 + 0.37 * g(u - 0.6, 0.19) + 0.15 * cos(4 * a), edge, knStep(0.62, 1.12, u))
    if (A.cut === 'caesar') edge = knMix(170.97 + 0.12 * cos(26 * a) + 0.17 * cos(7 * a), edge, knStep(0.63, 1.18, u))
    if (A.cut === 'fringe') edge -= g(u, 0.924) * (0.72 + 0.49 * sin(6 * a))
    return min(crown - 0.29, edge)
  }
  const measured = A.form.life
  const fringeShift =
    measured && !knot && !cap && cut !== 'thinning' ? knClamp(A.form.hairline, 168.81, 177.52) - baseline(0) : 0
  const start = (a) => {
    if (!measured) return baseline(a)
    const u = abs(a)
    const shift = knClamp(-A.form.ear.z * 0.074, -0.04, 0.296)
    const phi = u - shift * knStep(0.64, 1.343, u) * knStep(2.93, 1.91, u)
    let line = baseline(Math.sign(a) * phi) + fringeShift * knStep(1.29, 0.48, u)
    if (knot) line = knMix(178.945, line, knStep(0.65, 1.14, u))
    return min(crown - 0.26, line + 0.093 * sin(84 * a + 1.68) + 0.156 * sin(9 * a) * knStep(1.37, 0.62, u))
  }
  const root = (a, t, lift = 0) => {
    const y0 = start(a),
      u = abs(a)
    const q = knClamp(t)
    const f = knStep(0.058, 0.38, q) * knStep(1, 0.62, q)
    const edge = knStep(0.19, 2.62, crown - y0)
    const comb = parting
      ? -sweep * 0.43 * g(a - 0.2 * sweep, 0.92)
      : tousled
        ? 0.1 * sin(a * 5 + q * 10)
        : coil
          ? 0.059 * sin(13.68 * q + 2.5 * a)
          : 0
    const flow = knot
      ? a + 0.51 * sin(a) * knSmooth(0.12, 0.86, q)
      : a + (cap ? 0.068 : 0.225) * f * (sweep * 0.55 + sin(a + 1.24)) * (1 - 0.5 * knStep(1, 1.7, u)) + comb * f
    const phase = flow * 22 + 0.76 * sin(8 * q + 4 * a) + A.brow * 5
    const wave = military
      ? 0.042 * cos(38 * a + q * 14)
      : dense
        ? 0.17 * sin(38 * flow + q * 18) * cos(17 * flow - q * 27)
        : 0.14 * sin(phase) + 0.073 * sin(phase * 1.68 - 1.25) + 0.026 * cos(63 * a + 4 * q)
    const y = knMix(y0, crown, t)
    const l = knStep(y0 - 0.02, y0 + 1.2, y)
    const h = knStep(171, 177, y)
    const fade = knStep(crown, crown - (cap ? 1.05 : 1.3), y)
    const fore = g(u, 0.93),
      part = g(a - sweep * 0.54 - 0.18 * sin(q * 3), 0.075)
    const pompadour = g(a + sweep * 0.31, 0.73) * knSmooth(0.09, 0.51, q) * knSmooth(0.972, 0.78, q)
    const sweepUp = parting ? (greySide ? 0.23 : 0.64) * pompadour : tousled ? 0.54 * pompadour : 0
    const fadeSide = shavedSide ? knMix(0.23, 1, knStep(170, 173.2, y)) : 1
    const thickness =
      fadeSide *
      (knMix(close && !cap ? 0.128 : 0.34, volume * (1 + 0.51 * fore - (parting ? 0.68 : 0.35) * part), h) + sweepUp)
    const support = light
      ? (0.196 + 0.377 * g(u - 1.137, 0.382) + 0.132 * knStep(1.656, 2.442, u)) * knStep(-0.035, 0.143, q) * fade
      : 0
    const r =
      support +
      (-0.078 + 0.18 * l + (thickness + wave * (close ? 0.39 : 0.94)) * l + lift) * edge * fade -
      (cap ? 0.21 * (1 - fade) : 0)
    const R = row(max(158, min(crown, y))),
      x = sin(flow) * R.w
    const z = cos(flow) < 0 ? R.cz + R.back * cos(flow) : frontAt(x, max(158, y), R)
    // Collapse only the last ring, at the individual's cranial pole.
    // A short buzz cut needs enough room for the scalp under the whorl.
    const tip = cap ? 1 : knStep(crown, crown - 0.143, y) ** 0.41
    const guard = knStep(175.44, 178.71, y) * (close ? 0.327 : 0.094)
    return [
      (x + r * sin(flow)) * tip + sweep * 0.083 * h * (1 - tip),
      y + (cap ? 0 : h * (volume * 0.72 + guard + tip * (thickness * 0.37 + wave * 0.51 + lift)) + sweepUp),
      knMix(poleZ, z + r * cos(flow), tip),
    ]
  }
  p.on(4)
  const col = (f, white = 0) =>
    A.hair.map((v, i) => v * f + A.skin[i] * 0.012 + (white + grey * 0.19) * [0.28, 0.265, 0.23][i])
  p.use('hair', col(0.79))
  // Spend the low-detail columns on the steep transitions from a shaved
  // crown to the sideburns. Uniform steps here cut through the temples.
  const temples = knot
    ? [0, 0.58, 0.842, 0.914, 0.968, 1.024, 1.083, 1.138, 1.207, 1.294, 1.411, 1.62, 1.815, 2.038, 2.319, 2.733, PI]
    : cut === 'thinning'
      ? [0, 0.51, 0.683, 0.764, 0.839, 0.926, 1.006, 1.083, 1.177, 1.277, 1.431, 1.62, 1.839, 2.047, 2.362, 2.747, PI]
      : [0, 0.27, 0.528, 0.701, 0.918, 1.076, 1.193, 1.292, 1.411, 1.62, 1.83, 2.017, 2.201, 2.518, 2.84, PI]
  const half = temples.length - 1
  p.grid(light ? 2 * half : cap ? 96 : 160, light ? 8 : cap ? 12 : 24, (s, t, q, i) => {
    const a = light ? Math.sign(i - half) * temples[abs(i - half)] : (s - 0.5) * knTau
    const level = light && !cap ? 1 - (1 - t) ** 1.41 : t
    // Opposite sides of the UV seam must share positions. The waves
    // inside a curl do not necessarily make an integer number of turns.
    ;[q.x, q.y, q.z] = root(s === 1 ? -PI : a, level)
    q.u = a * 8
    q.v = t * 14
    q.shade = 0.88 + 0.14 * sin(a * 39 + t * 4) + 0.085 * sin(a * 74 - t * 9) + 0.12 * t
  })
  if (light) {
    if (knot)
      p.tube(
        [
          [0, 175.2, -6.3],
          [0, 179.3, -6.24],
          [0, 180.71, -4.29],
          [0, 179.81, 0.41],
        ],
        [1.21, 0.99, 1.29, 0.736],
        { seg: 7 },
      )
    return
  }
  // Staggered ribbons shape the locks. Each contains fine hairs which start
  // inside the scalp, stand proud over the turn and taper back into the next lock.
  const n = cap ? 62 : 88
  for (let j = 0; j < n; j++) {
    const a = ((j + 0.66 * rng()) * knTau) / n - PI
    const lo = start(a),
      front = abs(a) < 1.1
    if (crown - lo < 1.25) continue
    const width = (0.043 + 0.039 * rng()) * (front ? 1.25 : 0.92)
    const tall = (cap ? 0.37 : 0.55) + rng() * (cap ? 0.55 : 0.41)
    const offset = (0.01 + rng() * 0.088) / (1 + 0.18 * (crown - lo))
    const depth = (0.028 + rng() * 0.114) * (close ? 0.48 : 1) * (front ? 1.49 : 0.88)
    const hue = 0.65 + 0.49 * rng()
    const at = (u, t, more = 0) => {
      const w = width * (0.17 + sin(t * PI) ** 0.62)
      const angle = a + u * w + (front ? sweep * 0.114 : 0.054) * sin(PI * t)
      const height = t * tall - offset * (1 - t)
      return root(angle, height, depth * (0.84 - u * u) * sin(t * PI) + more)
    }
    const temple = grey * g(abs(a) - 1.2, 0.59)
    p.use('hair', col(hue, temple * 0.33))
    p.grid(3, 8, (s, t, q) => {
      ;[q.x, q.y, q.z] = at(s * 2 - 1, t)
      q.u = s * 1.07
      q.v = t * 9
      q.shade = 0.73 + 0.26 * sin(s * PI) + 0.09 * sin(t * PI)
    })
    for (let l = 0; l < (front ? 6 : 3); l++) {
      const u = rng() * 1.79 - 0.9
      const h = 0.57 + rng() * 0.43
      const r = 0.022 + 0.026 * rng()
      p.use('hair', col(hue * (0.64 + 0.95 * rng()), (temple + grey * 0.16) * (l % 3 === 0 ? 0.94 : 0.17)))
      const pts = studioPath(7, (t) => at(u + 0.18 * sin(t * 6 + u), t * h, 0.046 + 0.054 * sin(t * PI)))
      p.tube(pts, [0.005, r * 0.73, r, r, r * 0.9, r * 0.7, r * 0.45, 0.005], { seg: 3, cap: '' })
    }
  }
  if (knot) studioKnot(p, A)
  if (fringe && cropped) studioFringe(p, A, row, frontAt, root, col, sweep)
  if (dense && cropped) return studioRinglets(p, A, root, col)
  if (close || !cropped) return
  // Let a lock sweep across its neighbours. In the curlier cuts a staggered
  // succession of shorter, overlapping arcs catches the light in small groups.
  const count = dense ? 31 : coil ? 48 : parting ? 32 : fringe ? 38 : 63
  for (let n = 0; n < count; n++) {
    const base = (((n * 0.61803399) % 1) - 0.5) * (coil ? knTau : 4.25)
    const front = g(base, 1.32)
    const start = (coil ? ((n * 0.4127 + rng() * 0.38) % 1) * 0.72 : rng() * 0.34) - 0.01
    const dur = Math.min(0.953 - start, (coil ? 0.32 : 0.43) + rng() * (coil ? 0.18 : 0.28))
    const turn = (rng() - 0.5) * (tousled ? 0.36 : 0.16)
    const angle = (parting ? -0.24 * sweep : coil ? 0.07 : 0) * front + turn
    const curl = (coil ? 0.057 : 0.031) * (0.63 + 0.73 * rng())
    const width = (coil ? 0.081 : 0.071) * (0.72 + 0.79 * rng())
    const height = (coil ? 0.28 : tousled ? 0.53 : 0.19) * (0.54 + 0.63 * rng())
    const edge = start < 0.11 && front > 0.49 ? (tousled ? 0.21 : 0.112) * front : 0.032
    const pigment = 0.68 + 0.49 * rng()
    const polar = (s, t, m = 0) => {
      const wave = sin(PI * t)
      const span = wave ** 0.53 * (0.78 + 0.18 * cos(t * 5))
      const a = base + angle * t + curl * sin(t * PI * 1.82) + s * span * width
      const u = start + dur * t - edge * wave * (1 - t)
      const lift = -0.11 + (0.17 + height * (1 - 0.59 * s * s) + m) * wave
      const pt = root(a, u, lift)
      pt[1] += height * wave * (0.3 + 0.35 * start)
      if (front > 0.56) pt[2] += edge * wave
      return pt
    }
    const shade = grey * g(abs(base) - 1.2, 0.52)
    p.use('hair', col(pigment, shade * 0.26))
    p.grid(4, 8, (s, t, o) => {
      ;[o.x, o.y, o.z] = polar(s * 2 - 1, t)
      o.u = s * 1.4
      o.v = t * 7.6
      o.shade = 0.69 + 0.37 * sin(PI * s) + 0.12 * cos(t * 6.5 + s * 17)
    })
    for (let j = 0; j < 3; j++) {
      const s = rng() * 1.77 - 0.88
      const strand = studioPath(8, (t) => polar(s + 0.08 * sin(t * 6.4), t, 0.088))
      const r = 0.023 + 0.029 * rng()
      p.use('hair', col(pigment * (0.8 + rng() * 0.99), shade * (j === 1 ? 0.74 : 0.28)))
      p.tube(strand, [0.004, r * 0.8, r, r, r, r, r * 0.75, r * 0.61, 0.003], { seg: 3, cap: '' })
    }
  }
}

// A folded queue. The bundle leaves the nape, is bound twice and rests
// against the shaved crown. Strands fan out from the tie toward the tip.
function studioKnot(p, A) {
  const { sin, cos, PI } = Math
  const hair = (v) => A.hair.map((c, i) => v * c + 0.013 * A.skin[i])
  const sitter = A.form.life
  const rear = sitter?.knot === 'back'
  const path = rear
    ? [
        [0, 175.54, -6.514],
        [0, 177.113, -6.75],
        [0, 178.442, -6.666],
        [0, 178.939, -5.519],
        [0, 179.41, -4.121],
        [0, 179.75, -3.124],
        [0, 179.94, -2.599],
      ]
    : sitter
      ? [
          [0, 175.19, -6.12],
          [0, 177.91, -6.221],
          [0, 179.58, -5.64],
          [0, 180.97, -4.862],
          [0.07, 181.29, -3.421],
          [0.13, 181.365, -2.236],
          [0.03, 181.334, -1.287],
        ]
      : [
          [0, 175, -6.12],
          [0, 177.81, -6.37],
          [0, 179.26, -6.43],
          [0, 180.71, -5.7],
          [0, 180.9, -3.27],
          [0, 180.48, -1.38],
          [0, 179.65, 0.614],
        ]
  const radii = rear
    ? [1.63, 1.95, 1.742, 1.037, 1.224, 1.122, 0.74]
    : sitter
      ? [1.58, 1.74, 1.61, 1.332, 1.377, 1.177, 0.898]
      : [1.73, 1.41, 0.91, 1.08, 1.06, 0.883, 0.736]
  p.on(4).use('hair', hair(0.65))
  p.tube(path, radii, { seg: 22, smooth: 5 })
  for (let j = 0; j < 30; j++) {
    const phi = (knTau * j) / 30
    const lock = path.map(([x, y, z], i) => {
      const u = phi + 0.126 * sin(0.81 * i + phi)
      const a = knSmooth(1, 4, i) * 1.87
      const r = radii[i] * 1.01
      return [
        x + cos(u) * r * (1 + (sitter ? 0.522 : 0.114) * knSmooth(3, 6, i)),
        y + r * sin(a) * sin(u),
        z - r * cos(a) * sin(u),
      ]
    })
    p.use('hair', hair(0.74 + 0.32 * sin(j * 4.457))).tube(lock, [0.08, 0.117, 0.083, 0.14, 0.116, 0.128, 0.026], {
      seg: 4,
      smooth: 4,
      cap: '',
    })
  }
  if (sitter) {
    // A gathered fan folds over the binding. The younger swordsman wears
    // his parallel to the occiput, the older officer high above his crown.
    for (let j = 0; j < 7; j++) {
      const y = rear ? 178.656 + 0.151 * j : 179.274 + 0.211 * j
      const z = rear ? -5.229 : -5.793 + 0.157 * j
      const r = rear ? 1.32 : 1.741
      p.use('linen', rear ? (j % 2 ? 0x252128 : 0x141413) : j % 2 ? 0x69533e : 0x574334)
      p.tube(
        studioPath(26, (t) => [
          r * cos(knTau * t),
          y + (rear ? 1.11 : -0.43) * sin(knTau * t),
          z + (rear ? 0.426 : 1.201) * sin(knTau * t),
        ]),
        rear ? 0.095 : 0.134,
        { seg: 5, cap: '' },
      )
    }
    return
  }
  p.use('linen', 0x373835)
  p.tube(
    [
      [0, 178.239, -6.432],
      [0, 178.89, -6.521],
      [0, 179.54, -6.37],
    ],
    [1.391, 1.247, 1.139],
    { seg: 19, smooth: 3 },
  )
  for (let j = 0; j < 4; j++)
    studioSeam(
      p,
      (t) => {
        const u = knTau * t,
          r = 1.471 - 0.093 * j
        return [r * sin(u), 178.279 + 0.391 * j + 0.051 * cos(u), -6.488 + r * cos(u)]
      },
      25,
      0.11,
      'linen',
      j % 2 ? 0x877963 : 0xb6a489,
    )
  p.use('linen', 0xa69a7e).ball(0.25, 178.981, -7.715, 0.48, 0.424, 0.422, 9, 5)
  for (const side of [-1, 1]) {
    p.tube(
      [
        [0.25, 178.932, -7.732],
        [side * 0.61, 178.56, -7.95],
        [side * 0.68, 177.49, -7.809],
        [side * 0.92, 176.94, -7.93],
      ],
      [0.141, 0.135, 0.109, 0.063],
      { seg: 6, smooth: 3 },
    )
  }
}

// The short cut ends above the brow. Longer forelocks are swept across the
// other clumps, changing their depth as they cross the forehead.
function studioFringe(p, A, row, frontAt, root, col, sweep) {
  const { sin, cos, PI } = Math,
    rand = knRand(A.seed + 6429),
    crop = A.cut === 'caesar'
  for (let i = 0; i < 19; i++) {
    const base = -0.848 + (i + rand() * 0.41) * 0.092
    const span = 0.066 + 0.083 * rand()
    const y0 = root(base, 0.44 + 0.19 * rand())[1]
    const y1 = (crop ? 170.84 : 169.28) + 0.76 * rand() + 0.89 * cos(base * 8 + A.iris * 5) * (crop ? 0.28 : 1)
    const curve = (crop ? 0.038 : 0.34) * (rand() + 0.33)
    const tone = 0.58 + 0.49 * rand()
    const at = (s, t, d = 0) => {
      const a = base + sweep * curve * (sin(t * 3.27) * 0.84 + 0.21 * t) + s * span * (1 - t * t)
      const y = knMix(y0, y1, t),
        R = row(y),
        x = sin(a) * R.w
      const r = 0.146 + (crop ? 0.991 : 1.59) * sin(PI * t) ** 0.62 * (1 - 0.236 * s * s) + d
      return [x + r * sin(a), y + 0.31 * s * sin(4 * t), frontAt(x, y, R) + r * cos(a)]
    }
    p.use('hair', col(tone))
    p.grid(
      5,
      10,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = at(2 * s - 1, t)
        q.shade = 0.64 + 0.31 * sin(s * PI) + 0.098 * cos(s * 19 + t * 3)
        q.u = 2 * s
        q.v = 8 * t
      },
      { flip: true },
    )
    for (let j = 0; j < 7; j++) {
      const a = rand() * 1.93 - 0.965
      p.use('hair', col(tone * (0.71 + 0.87 * rand())))
      p.tube(
        studioPath(9, (t) => at(a + 0.074 * cos(t * 8), t, 0.03 + 0.01 * j)),
        [0.006, 0.035, 0.046, 0.054, 0.051, 0.046, 0.04, 0.031, 0.02, 0.003],
        { cap: '', seg: 3 },
      )
    }
  }
}

function studioRinglets(p, A, root, col) {
  const { sin, cos, PI, abs, pow } = Math,
    rand = knRand(A.seed + 617)
  const tight = A.cut === 'curly',
    n = tight ? 293 : 254
  // The winding lives on a tangent frame. A small change in height in a
  // texture chart would otherwise drag the curl across the whole temple.
  for (let j = 0; j < n; j++) {
    const edge = j < 60
    const a = edge ? (j / 60 - 0.5) * 3.78 : (((j * 0.61803398) % 1) - 0.5) * knTau
    const level = edge ? 0.071 + rand() * 0.062 : 0.027 + rand() * 0.942
    const origin = root(a, level)
    const elev = knStep(167.8, 179.3, origin[1]) * 1.452
    const ca = cos(a),
      sa = sin(a),
      ce = cos(elev),
      se = sin(elev)
    const angle = rand() * knTau,
      spin = (rand() < 0.5 ? -1 : 1) * (0.703 + 0.527 * rand())
    const size = (tight ? 0.77 : 1) * (0.373 + 0.487 * rand())
    const cascade = (edge ? 0.49 : 0.31) + rand() * (edge ? 0.82 : 0.64)
    const hue = 0.52 + 0.781 * rand()
    const skew = rand() - 0.42
    const high = 0.353 + rand() * 0.42
    const width = 0.092 + rand() * 0.101
    const path = (t, lift, f) => {
      const phi = angle + spin * knTau * t + f * 0.45
      const bulge = pow(sin(PI * t), 0.718)
      const r = size * (0.72 + 0.29 * bulge - 0.31 * t + f * 0.21)
      const x = r * cos(phi) + t * skew * 0.791
      const u = r * sin(phi) * 0.81 + cascade * (0.343 - t) + f * 0.142
      const v = -0.27 + (high + lift) * bulge + 0.189 * sin(phi + 1.48) + 0.221 * t
      const z = ce * v - se * u
      return [origin[0] + ca * x + sa * z, origin[1] + se * v + ce * u, origin[2] - sa * x + ca * z]
    }
    // A mass, a split at its tip and fine outer strands catch highlights
    // at slightly different angles. Raise the front locks off the brow.
    const strands = edge || abs(a) < 1.16 ? 4 : 2
    for (let k = 0; k < strands; k++) {
      const h = k ? 0.101 + 0.083 * rand() : 0
      const f = k ? rand() * 2 - 1 : 0
      const r = k ? 0.024 + 0.036 * rand() : width
      const line = studioPath(10, (t) => path(t, h, f))
      p.use('hair', col(hue * (k ? 0.72 + 1.23 * rand() : 0.726)))
      p.tube(
        line,
        line.map((_, i) => r * (0.052 + 0.958 * pow(sin((PI * i) / 10), 0.675))),
        { seg: k ? 3 : 4, cap: '' },
      )
    }
  }
}

// Each half starts in the philtrum. The outer lock changes direction with
// the corner of the mouth. The ring of the curled tip has its own depth.
function studioMoustache(A, k, frontAt) {
  const { sin, cos, PI } = Math
  const spec = {
    down: [0.113, 3.63, 0.853, 1.474, 0.223, 0.159],
    shoe: [0.074, 3.912, 1.419, 3.917, 0.571, 0.416],
    imperial: [0.05, 3.932, 1.573, 1.322, 0.481, 0.44],
    taper: [0.072, 4.17, 1.14, 2.039, 0.76, 0.25],
    pencil: [0.21, 3.19, 0.586, 1.081, 0.22, 0.15],
    curl: [0.055, 4.619, 0.91, 0.882, 0.629, 0.68],
    split: [0.28, 4.16, 1.034, 1.029, 0.729, 0.39],
    brush: [0.031, 2.889, 1.161, 0.515, 0.53, 0.69],
    silver: [0.076, 3.939, 0.911, 1.512, 0.64, 0.43],
    sparse: [0.17, 3.177, 0.776, 1.297, 0.334, 0.49],
    wild: [0.092, 4.069, 1.188, 1.489, 0.667, 0.64],
  }[A.whisker]
  const [start, reach, thick, drop, depth, round] = spec
  return (s, t) => {
    s = knClamp(s, 0, 1.046)
    const curl = A.whisker === 'curl' ? knStep(0.58, 1, s) : 0
    const brush = A.whisker === 'brush' || A.whisker === 'imperial'
    const split = A.whisker === 'split'
    const taper = brush ? 1 - 0.52 * knStep(0.79, 1.04, s) : 1 - 0.84 * knStep(0.55, 1.027, s)
    const wave = sin(PI * s)
    const x = k * (start + (reach - start) * s - 0.38 * curl * curl + 0.041 * (t - 0.5))
    const arc = 0.13 * sin(3.99 * s) + 0.107 * A.skew * k + 0.098 * s * k * A.look
    const y =
      (A.whisker === 'imperial' ? 159.211 : brush ? 158.847 : 159.064) +
      arc -
      drop * s ** (1.57 + round) +
      (t - 0.5) * thick * (0.85 + 0.28 * wave) * taper +
      (split ? 0.23 * cos(6 * s) : 0) +
      1.071 * curl * curl +
      0.048 * sin(19 * s + 3 * t + A.brow)
    const root = frontAt(x, y)
    const r = 0.037 + depth * (0.72 + 0.26 * wave) * sin(2.71 * t + 0.215) * (0.63 + 0.37 * taper)
    const out = knStep(0.43, 0.91, s) * (brush ? 0.11 : 0.268) + curl * 0.712
    return [x, y, root + r + out]
  }
}

// The two braided locks begin at the sides of the mouth, hang against the
// existing beard and are drawn into short, wrapped bronze sleeves.
function studioPlaits(p, A, at) {
  const { sin, cos, PI } = Math
  for (const k of [-1, 1]) {
    const strand = (t, w = 0, d = 0) => {
      const u = 0.5 + k * (0.184 - 0.045 * t)
      const [x, y, z] = at(u, 0.963 - t * 0.931)
      const a = t * 23.52 + w
      const radius = (0.467 - 0.122 * t) * (1 - 0.68 * knStep(0.68, 0.871, t))
      const emerge = knStep(0, 0.188, t) * (1 - 0.68 * knStep(0.833, 1, t))
      return [
        x + radius * sin(a),
        y,
        z - 0.243 + emerge * (0.933 + 0.21 * sin(t * 4.12)) + radius * 0.786 * cos(a * 2) + d,
      ]
    }
    for (let j = 0; j < 3; j++) {
      const w = (j * knTau) / 3
      const path = studioPath(36, (t) => strand(t, w))
      p.use(
        'hair',
        A.hair.map((c) => c * (0.72 + 0.127 * j)),
      )
      p.tube(
        path,
        path.map((q, i) => 0.387 - 0.137 * knStep(25, 31, i) - 0.21 * knStep(32, 36, i)),
        { seg: 7, cap: '' },
      )
      p.use(
        'hair',
        A.hair.map((c) => c * (1.31 + 0.069 * j)),
      )
      p.tube(
        studioPath(35, (t) => strand(t, w, 0.294 - 0.155 * knStep(0.68, 0.871, t))),
        0.046,
        { seg: 3, cap: '' },
      )
    }
    const axis = (t) => {
      const a = strand(t, 0, 0.064),
        b = strand(t, PI / 2, 0.064),
        c = strand(t, PI, 0.064)
      return [(a[0] + c[0]) / 2, a[1], (a[2] + b[2]) / 2]
    }
    p.use('brass', 0xb69356).tube([axis(0.727), axis(0.774), axis(0.829)], [0.789, 0.746, 0.677], { seg: 16 })
    for (const t of [0.727, 0.772, 0.822])
      p.use('brass', t === 0.772 ? 0x715037 : 0xe0bc74).tube(
        [axis(t - 0.008), axis(t + 0.008)],
        t === 0.727 ? 0.837 : t === 0.772 ? 0.78 : 0.731,
        { seg: 14 },
      )
  }
}
