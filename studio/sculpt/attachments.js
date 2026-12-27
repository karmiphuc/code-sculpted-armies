// A necklace is one thread with beads on it. Sample the path by length,
// not angle, so the beads do not bunch at the collar or float off the chest.
function studioRosary(p, off, hex) {
  const H = studioCut.portrait
  const points = studioPath(112, (t) => {
    const a = t * knTau,
      b = Math.min(a, knTau - a),
      k = a < Math.PI ? 1 : -1
    const y = 131 + 14.48 * knSmooth(0, 1.37, b) + 4.4 * knSmooth(1.32, 1.98, b) + 0.47 * Math.sin(5 * a)
    const theta = b < 1.4 ? 0.607 * Math.sin(b * 1.122) : knMix(0.607, Math.PI, knSmooth(1.39, Math.PI, b))
    // The mantle crosses the left shoulder. On the exposed side the
    // thread lies under the diagonal hammer, against the inner robe.
    const side = knSmooth(0.02, 0.58, -Math.sin(a)) * knSmooth(1.61, 1.27, b)
    // A high abbot's collar already offsets the strand. Ease it back into
    // the folds of the vestment so a backward fall rests on cloth.
    const r =
      off -
      1.9 * knSmooth(6.5, 7.4, off) +
      0.82 -
      3.17 * knSmooth(133, 149, y) +
      1.87 * knSmooth(0, 0.68, Math.sin(a)) -
      2.76 * side
    return knEastOn(theta * k * (1 - 0.46 * side), y, r)
  })
  const d = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]))
  const sums = [0]
  for (let i = 1; i < points.length; i++) sums.push(sums.at(-1) + d(points[i - 1], points[i]))
  const at = (t) => {
    const s = t * sums.at(-1)
    let i = 0
    while (i < points.length - 2 && sums[i + 1] <= s) i++
    return studioFollow([points[i], points[i + 1]], (s - sums[i]) / (sums[i + 1] - sums[i]))
  }
  p.on(knB.chest)
  const n = H ? Math.round(sums.at(-1) / 3.24) : 24
  studioSeam(p, at, n, H ? 0.25 : 0.31, 'linen', 0x9a6b38)
  for (let j = 0; j < n; j++) {
    const q = at(j / n)
    const large = j % 6 === 0
    const r = large ? 1.598 : 1.32
    p.use('lacquer', large ? 0x674524 : hex)
    p.ball(...q, r, r, r, H ? 12 : 5, H ? 8 : 3)
    if (!H) continue
    const t = at((j + 0.5) / n)
    p.use('brass', 0x966328)
    p.ball(...t, 0.51, 0.51, 0.51, 7, 5)
  }
  if (H) {
    const [x, y, z] = at(0)
    p.use('brass', 0xd0a75c)
    p.tube(
      [
        [x, y - 1.05, z],
        [x, y - 2.61, z + 0.21],
      ],
      [0.64, 0.92],
      { seg: 11 },
    )
    for (let j = 0; j < 10; j++) {
      const a = (j * knTau) / 10
      p.use('linen', j % 3 ? 0x9a6431 : 0xc59048)
      p.tube(
        [
          [x + 0.66 * Math.cos(a), y - 2.33, z + 0.33 + 0.66 * Math.sin(a)],
          [x + 0.55 + 0.76 * Math.cos(a), y - 5.5, z + 0.92 + 0.77 * Math.sin(a)],
          [x + 1.15 + 1.07 * Math.cos(a), y - 8.4 + 0.44 * Math.sin(3 * a), z + 1.27 + 1.12 * Math.sin(a)],
        ],
        [0.17, 0.24, 0.18],
        { seg: 4, cap: '' },
      )
    }
  }
}

function studioHeaddress(p, cloth, knot, band) {
  p.on(4)
  const { sin, cos, PI } = Math
  if (band) {
    const at = (s, t, h = 0) => {
      const a = (s - 0.5) * knTau
      const r = 11.16 + 0.7 * t + h,
        front = 12 + 0.8 * t
      return [r * sin(a), 166.2 + 3.6 * t + 0.05 * front * cos(a), (front + (cos(a) > 0 ? 0 : 1.2) + h - 0.04) * cos(a)]
    }
    for (const t of [0.124, 0.875]) {
      studioSeam(p, (s) => at(s, t, 0.08), 72, 0.146, 'linen', 0x533621)
      studioStitch(p, (s) => at(s, t, 0.188), 100, 0.051, 0xd6bc8b)
    }
    for (let j = 0; j < 24; j++) {
      const q = (s, t) => at((j + 0.5 + 0.29 * s) / 24, 0.5 + 0.23 * t, 0.055)
      studioSeam(p, (t) => q(Math.sin(knTau * t), Math.cos(knTau * t)), 10, 0.064, 'linen', 0x866039)
    }
  }
  if (knot !== 1) return
  // Folded tails at the front are gathered under a bound knot.
  for (const k of xe) {
    const at = (s, t) => {
      const f = sin(PI * s),
        d = t - 0.5
      return [
        k * (0.61 + 6.52 * s - 0.35 * d + f * 0.42),
        171.21 + 3.94 * s + f * 1.21 + d * (0.88 + 2.43 * f + 0.95 * s),
        12.71 + 1.7 * s + 1.43 * f + 0.38 * sin(t * 6.3 + s * 2),
      ]
    }
    p.use('wool', ...cloth)
    p.grid(
      22,
      8,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = at(s, t)
        q.shade = 0.69 + 0.25 * t + 0.12 * Math.sin(9 * t + 3 * s)
      },
      { flip: k < 0, thick: 0.39 },
    )
    for (const t of [0.065, 0.915]) studioSeam(p, (s) => at(s, t), 21, 0.089, 'linen', 0.64, 0.94)
  }
  p.use('wool', ...cloth)
  p.ball(0, 171.44, 13.37, 2.26, 1.99, 1.69, 19, 11)
  for (const d of [-1, 0, 1]) {
    studioSeam(
      p,
      (t) => {
        const a = (t - 0.5) * PI
        return [2.19 * sin(a), 171.45 + d * 0.56 - 0.73 * sin(a), 13.49 + 1.62 * cos(a)]
      },
      19,
      0.255,
      'wool',
      0.75 + 0.18 * d,
      0.95,
    )
  }
}

// Bias the root of the scrim into its net. Each fragment has a folded ridge,
// a scalloped edge and a few fibres hanging from its torn end.
function studioScrim(p, x, y, z, nx, ny, nz, len, w, turn, hex) {
  const { cos, sin, PI } = Math
  const l = Math.hypot(nx, nz) || 1
  const a = [-nz / l, 0, nx / l],
    b = [ny * a[2], nz * a[0] - nx * a[2], -ny * a[0]],
    normal = [nx, ny, nz]
  const d = a.map((v, i) => v * cos(turn) + b[i] * sin(turn))
  const e = a.map((v, i) => -v * sin(turn) + b[i] * cos(turn))
  const amp = cos(3 * x + y + 7 * z)
  const base = y > 164 ? 0.95 : y > 144 ? 1.42 : 2.51
  const path = (s, t) => {
    const side =
      (s - 0.5) * w * (0.651 + 0.095 * sin(PI * t) - 0.31 * t + 0.05 * sin(16 * t + amp)) + 0.16 * sin(5 * t + amp)
    const tear = 0.109 * cos(s * 17 + amp) + 0.045 * sin(31 * s + 4 * amp)
    const f = t * (0.754 + tear * t * t)
    const twist = 0.082 * sin(6 * s + t * 6) + 0.139 * cos(11 * s + amp) * sin(3 * t)
    const bulge =
      -base * (1 - knStep(0, 0.44, t)) + 0.206 + 0.081 * len * sin(t * 3.47) + twist + 0.146 * sin(t * 7 + amp)
    const fall = len * (0.273 + 0.102 * amp + 0.23 * Math.max(0, d[1])) * t * t
    return [x, y, z].map((v, i) => v + e[i] * side + d[i] * len * f + normal[i] * bulge - (i === 1 ? fall : 0))
  }
  p.use('linen', hex)
  p.hang(4, () =>
    p.grid(
      9,
      7,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = path(s, t)
        q.shade = 0.71 + 0.29 * t + 0.14 * sin(11 * s + 4 * t)
        q.u = s * w
        q.v = t * len
      },
      { flip: true },
    ),
  )
  if (amp > -0.12) {
    for (const s of [0.04, 0.26, 0.75, 0.96]) {
      p.use('linen', 0x91835a)
      p.tube([path(s, 0.81), path(s, 1), path(s, 1.09 + 0.12 * sin(9 * s + amp))], [0.053, 0.027, 0.007], {
        seg: 3,
        cap: '',
      })
    }
  }
}
function studioGoggles(p, at, lo) {
  p.on(4)
  for (const k of xe) {
    const lens = (s, t, r = 0.0) => {
      const a = k * (0.105 + 0.694 * s),
        y = lo(0) + 5.09 + t * 3.38
      const q = at(a, y, 2.87 + 0.33 * Math.sin(s * Math.PI) * Math.sin(t * Math.PI) + r)
      return [q.x, q.y, q.z]
    }
    p.use('lacquer', 0x895026)
    p.grid(
      22,
      10,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = lens(s, t)
        q.u = -180 + s
        q.v = t
      },
      { flip: k < 0 },
    )
    for (const d of [0, 1]) {
      studioSeam(p, (s) => lens(s, d, 0.15), 24, 0.231, 'bone', 0x272922)
      studioSeam(p, (t) => lens(d, t, 0.15), 12, 0.214, 'bone', 0x272922)
      studioSeam(p, (s) => lens(s, d, 0.33), 24, 0.073, 'steel', 0x666357)
    }
    studioPin(p, lens(0.983, 0.5, 0.41), k * 0.77, 0.229, 0x8a805a)
  }
}
function studioVisor(p) {
  p.on(4)
  const glass = (s, t, q = 0) => {
    const a = (s - 0.5) * 2.25,
      b = Math.abs(a)
    const c = Math.cos(a)
    const bottom = 162.04 + 1.59 * Math.exp(-((b / 0.191) ** 2)) + 0.43 * b ** 3
    return [Math.sin(a) * (8.92 + q), knMix(bottom, 165.99, t) - 0.35 * b ** 2, 0.89 + c * (10.89 + q)]
  }
  p.use('lacquer', 0x223235)
  p.grid(
    44,
    8,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = glass(s, t)
      q.u = -190 + s
      q.v = t
    },
    { thick: 0.22 },
  )
  studioSeam(p, (s) => glass(s, 0.981, 0.127), 38, 0.396, 'bone', 0x242927)
  studioSeam(p, (s) => glass(s, 0.008), 44, 0.138, 'bone', 0x232524)
  studioSeam(p, (s) => glass(0.434 + 0.132 * s, 0.08, 0.089), 14, 0.269, 'bone', 0x191e1d)
  for (const d of [0, 1]) {
    const k = 2 * d - 1
    studioSeam(p, (t) => glass(d, t), 6, 0.211, 'bone', 0x171819)
    p.use('bone', 0x353835)
    p.tube([glass(d, 0.917), [k * 8.82, 165.54, 3.6], [k * 9.11, 165.03, -1.62]], [[0.56, 0.29]], { seg: 7, cap: '' })
    studioPin(p, glass(d, 0.89, 0.24), k * 1.04, 0.242, 0x797155)
  }
}
function studioOpticMount(p) {
  p.on(4)
  p.at(0, 177.16, 13.16, -0.25, 0, 0, () => {
    p.use('bone', 0x262923)
    p.box(0, 0, 0, 3.88, 4.87, 2.44)
    p.use('steel', 0x303031)
    for (const k of xe) {
      p.box(k * 1.81, 0.23, 1.04, 0.51, 3.88, 0.72)
      studioPin(p, [k * 1.72, 0.86, 1.46], 0, 0.315, 0x857b63)
    }
    p.use('leather', 0x282822)
    p.box(0, 0.07, 1.29, 2.33, 3.86, 0.36)
    p.use('bone', 0x4c4d42)
    for (let j = -3; j <= 3; j++) p.box(0, j * 0.4, 1.56, 1.74, 0.15, 0.17)
  })
}
