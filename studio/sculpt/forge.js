// Common fittings are built around the same hand axis as the original piece.
// All of these cuts belong to the inspection mesh. No distant cost or alternate grip.
function studioFitting(p, y, h, rx, rz, hex, mat = 'brass', z = 0, n = 24) {
  const lip = Math.min(h * 0.24, 0.18)
  p.use(mat, hex)
  p.tube(
    [
      [0, y - h * 0.5, z],
      [0, y - h * 0.5 + lip, z],
      [0, y + h * 0.5 - lip, z],
      [0, y + h * 0.5, z],
    ],
    [
      [rx * 0.91, rz * 0.91],
      [rx, rz],
      [rx, rz],
      [rx * 0.91, rz * 0.91],
    ],
    { seg: n },
  )
}
function studioBind(p, y0, y1, x, z, hex = 0x513426, seam = 0x896345, count = 13, center = () => 0) {
  const at = (t) => [0, knMix(y0, y1, t), center(t)]
  p.use('leather', hex)
  p.tube(studioPath(12, at), [[x, z]], { seg: 20 })
  for (let i = 0; i < count; i++) {
    p.use('leather', i % 4 === 2 ? hex : seam)
    p.grid(22, 3, (s, t, o) => {
      const a = s * knTau,
        f = (i + 0.246 * s + 0.806 * t) / count,
        b = 0.015 + 0.075 * Math.sin(t * Math.PI)
      o.x = (x + b) * Math.sin(a)
      o.z = (z + b) * Math.cos(a) + center(f)
      o.y = knMix(y0, y1, f)
      o.shade = 0.63 + 0.34 * Math.sin(Math.PI * t)
    })
  }
}
function studioRosette(p, k, x, y, z, r, hex = 0xb99a58, n = 6) {
  p.at(k * x, y, z, 0, (k * Math.PI) / 2, 0, () => {
    p.use('steel', 0x393530).tube(
      [
        [0, 0, -0.14],
        [0, 0, 0.09],
      ],
      [r, r * 0.9],
      { seg: 24 },
    )
    p.use('brass', hex)
    const arc = (r, h) => studioPath(28, (t) => [r * Math.sin(t * knTau), r * Math.cos(t * knTau), h])
    p.tube(arc(r * 0.86, 0.092), 0.057 * r, { seg: 6, cap: '' })
    for (let j = 0; j < n; j++) {
      const a = (j * knTau) / n
      p.at(0, 0, 0.12, 0, 0, a, () =>
        p.slab(
          [
            [0, 0.12 * r],
            [-0.125 * r, 0.41 * r],
            [0, 0.72 * r],
            [0.125 * r, 0.41 * r],
          ],
          0,
          0.08,
        ),
      )
    }
    p.ball(0, 0, 0.13, 0.195 * r, 0.195 * r, 0.165 * r, 12, 6)
  })
}
// Give each bevel a separate normal. The shallow channel fades out before
// the point and the polish line follows the curvature of the cutting edge.
function studioBlade(p, base, len, width, shape, kind = 'fuller') {
  const single = kind === 'sweep',
    n = 64
  const stops = single
    ? [-1, -0.933, -0.67, -0.515, 0.32, 0.446, 0.804, 0.965, 1]
    : [-1, -0.924, -0.694, -0.39, -0.325, -0.202, 0, 0.202, 0.325, 0.39, 0.694, 0.924, 1]
  const levels = single
    ? [0.5, 0.75, 1.02, 0.982, 0.61, 0.52, 0.203, 0.066, 0.018]
    : [0.032, 0.21, 0.56, 0.936, 1, 0.69, 0.54, 0.69, 1, 0.936, 0.56, 0.21, 0.032]
  const colours = single
    ? [0x6a747b, 0x454e55, 0x9ba3a6, 0x8c9498, 0xb0b9be, 0xd2d8d9, 0xe7e3dc, 0xf6f1e4]
    : [
        0xeae6de, 0xd7dbdb, 0xa3afb2, 0x8d9699, 0x565e66, 0x677177, 0x677177, 0x565e66, 0x8d9699, 0xa3afb2, 0xd7dbdb,
        0xeae6de,
      ]
  const sample = (t, j, k) => {
    const [w, c, h] = shape(t),
      tip = knSmooth(0.63, 0.88, t)
    const q = stops[j],
      face = single ? levels[j] : knMix(levels[j], 1.03 - Math.abs(q), tip)
    const polish = single && j === 5 ? 0.026 * Math.sin(t * 138) + 0.043 * Math.sin(t * 61) : 0
    return [k * h * face, base + len * t, c + width * w * (q + polish)]
  }
  for (const k of xe)
    for (let j = 0; j < stops.length - 1; j++) {
      p.use('steel', colours[j])
      p.grid(
        1,
        n,
        (s, t, o, i) => {
          ;[o.x, o.y, o.z] = sample(t, j + i, k)
          o.u = -240 + width * stops[j + i]
          o.v = t * len
          o.shade = 0.98 + 0.02 * Math.sin(36 * t + j * 0.3)
        },
        { flip: k === 1 },
      )
    }
  for (const j of [0, stops.length - 1]) {
    p.use('steel', j ? 0xe1dcd3 : 0x6b747b)
    p.grid(
      1,
      n,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = sample(t, j, 2 * s - 1)
      },
      { flip: j === 0 },
    )
  }
  for (const top of [0, 1]) {
    p.grid(
      1,
      stops.length - 1,
      (s, t, o, i, j) => {
        ;[o.x, o.y, o.z] = sample(top, j, 2 * s - 1)
      },
      { flip: !!top },
    )
  }
}
// A woven grip. The over-under path swaps on the two broad sides.
function studioBraid(p, y0, y1, rx, rz, turns, center, ink = 0x1e3336) {
  p.use('linen', 0xccba91)
  p.tube(
    studioPath(12, (t) => [0, knMix(y0, y1, t), center(t)]),
    [[rx, rz]],
    { seg: 20 },
  )
  for (let j = 0; j < turns; j++)
    for (const k of xe) {
      p.use('linen', k === 1 ? ink : 0x232329)
      p.grid(36, 4, (s, t, o) => {
        const a = knTau * s,
          f = (j + 0.5 + 0.316 * (2 * t - 1) + k * 0.5 * Math.cos(a)) / turns
        const dr = 0.045 + 0.131 * Math.sin(Math.PI * t) + 0.118 * (1 + k * Math.sin(a) * (j % 2 ? -1 : 1)) * 0.5
        o.x = (rx + dr) * Math.sin(a)
        o.z = (rz + dr) * Math.cos(a) + center(f)
        o.y = knMix(y0, y1, f)
        o.shade = 0.64 + 0.37 * Math.sin(t * Math.PI)
        o.u = a * rx
        o.v = t
      })
    }
}
function studioTsuba(p, y, scale = 1) {
  p.at(0, y, 0, 0, 0, 0, () =>
    p.scaled(scale, 1, scale, () => {
      p.use('steel', 0x3c3732)
      const ring = (radius, h) => studioPath(64, (t) => [Math.sin(t * knTau) * radius, h, Math.cos(t * knTau) * radius])
      for (const r of [2.17, 3.92]) {
        p.use('steel', 0x463f35).tube(ring(r, 0), [[0.28, 0.42]], { seg: 9, cap: '', up: [0, 1, 0] })
        for (const k of xe) p.use('brass', 0xa07a3f).tube(ring(r, k * 0.355), 0.068, { seg: 6, cap: '' })
      }
      studioFitting(p, 0, 0.88, 2.02, 2.12, 0x373739, 'steel')
      for (let i = 0; i < 12; i++)
        p.at(0, 0, 0, 0, (i * Math.PI) / 6, 0, () => {
          p.use('steel', 0x413f38).tube(
            [
              [0.16, 0, 2.1],
              [0.32, 0, 2.75],
              [0.1, 0, 3.45],
              [-0.13, 0, 3.92],
            ],
            [0.22, 0.3, 0.19, 0.26],
            { seg: 8 },
          )
          p.use('brass', 0xc09042).ball(0.28, 0, 2.78, 0.21, 0.334, 0.24, 10, 6)
        })
    }),
  )
}
function studioKatana(p, L, long) {
  p.on(21)
  const g = long ? 9 : 5,
    bow = L * 0.055,
    base = -15 - 1.7 * long
  studioBlade(
    p,
    g,
    L,
    1.84,
    (t) => {
      const tip = knSmooth(0.903, 1, t)
      return [
        (1 - 0.251 * t) * (1 - 0.993 * tip),
        -bow * (1.09 * t + 1.91 * t * t) - 1.28 * tip,
        (0.643 - 0.211 * t) * (1 - 0.974 * tip),
      ]
    },
    'sweep',
  )
  const center = (t) => 1.04 * (1 - t) ** 2
  studioBraid(p, base, g - 1.6, 1.036, 1.404, long ? 19 : 10, center)
  for (const y of [base - 0.26, base + 0.23, g - 1.41, g + 0.58])
    studioFitting(p, y, 0.76, 1.52, 1.82, 0x957042, 'brass', center((y - base) / (g - 1.6 - base)))
  studioFitting(p, base - 1.14, 1.62, 1.59, 1.89, 0x332a22, 'lacquer', 1.14)
  studioTsuba(p, g - 0.32)
  p.use('brass', 0xb08a43)
  p.loft(
    [
      [g + 0.14, 1.12, 2.11, 2.11, -0.02],
      [g + 1.66, 0.88, 2, 2, -0.15],
      [g + 2.3, 0.76, 1.88, 1.88, -0.18],
    ],
    { seg: 16, square: 3.8, cap: 'bt' },
  )
  for (const k of xe) {
    studioRosette(p, k, 1.48, base - 1.14, 1.1, 0.617)
    const t = k === 1 ? 0.29 : 0.68
    studioRosette(p, k, 1.28, knMix(base, g - 1.6, t), center(t), 0.48, 0xceaa62)
  }
}
function studioGladius(p) {
  p.on(21)
  studioBlade(p, 5.25, 51.8, 3.14, (t) => {
    const f = t < 0.694 ? 1 : Math.max(0.006, 1 - ((t - 0.694) / 0.306) ** 1.24)
    return [(1 - 0.134 * Math.sin(5.26 * t)) * f, 0, (0.78 - 0.28 * t) * Math.sqrt(f)]
  })
  p.use('wood', 0x713a24)
  p.loft(
    [
      [-11.06, 0.96, 1.06],
      [-10.56, 1.61, 1.8],
      [-9.51, 2.47, 2.69],
      [-8.36, 2.5, 2.89],
      [-7.63, 1.99, 2.49],
      [-7.15, 1.68, 2.01],
    ],
    { seg: 28, smooth: 2, cap: 'bt' },
  )
  p.loft(
    [
      [3.19, 1.68, 2.05],
      [3.65, 1.96, 3.26],
      [4.63, 2.06, 4.38],
      [5.29, 1.87, 4.57],
    ],
    { seg: 26, smooth: 2, square: 2.33, cap: 'bt' },
  )
  for (const [y, a, b, h] of [
    [-11.11, 1.02, 1.37, 0.41],
    [-8.95, 2.61, 2.94, 0.36],
    [-7.21, 1.9, 2.23, 0.77],
    [3.19, 1.67, 2.17, 0.515],
    [5.4, 2.03, 4.69, 0.53],
  ])
    studioFitting(p, y, h, a, b, 0xb09355)
  p.use('bone', 0xd1b886)
  p.loft(
    studioPath(48, (t) => {
      const r = 1.212 + 0.065 * Math.sin(Math.PI * t) + 0.169 * Math.cos(8 * Math.PI * t)
      return [knMix(-7.13, 3.27, t), r, r * 1.155]
    }),
    { seg: 20, cap: 'bt' },
  )
  for (const k of xe) {
    studioRosette(p, k, 2.48, -9, 0, 1.13)
    studioRosette(p, k, 1.99, 4.37, 0, 0.842)
    for (const d of xe) p.use('brass', 0xd0ac63).ball(k * 1.84, 4.61, 2.61 * d, 0.23, 0.25, 0.26, 9, 6)
  }
}
function studioLongsword(p, len, w, guard, two, trim) {
  p.on(21)
  studioBlade(p, 6, len, w * 1.078, (t) => {
    const taper = t < 0.835 ? 1 : Math.max(0.009, 1 - ((t - 0.835) / 0.165) ** 1.19)
    return [(1 - 0.33 * t - 0.024 * Math.sin(7 * t)) * taper, 0, (0.864 - 0.36 * t) * Math.sqrt(taper)]
  })
  const y0 = -7 - two
  studioBind(p, y0, 4.2, 1.21, 1.45, 0x2c1d1c, 0x563429, Math.round((11 + two) / 1.12))
  for (const y of [y0, 3.84]) studioFitting(p, y, 0.98, 1.55, 1.97, 0xb48c43)
  p.use('steel', 0x45494d)
  const bar = studioPath(26, (t) => {
    const a = 2 * t - 1
    return [0, 5.47 + 0.26 * a * a - 1.62 * a ** 4, a * guard * 0.5]
  })
  p.tube(
    bar,
    bar.map((e, i) => {
      const r = Math.abs(i / 13 - 1)
      return [1.431 - 0.92 * r + 1.01 * r ** 6, 1.82 - 1.47 * r + 1.3 * r ** 7]
    }),
    { up: [0, 1, 0], seg: 12 },
  )
  for (const k of xe) {
    for (const side of xe)
      studioSeam(
        p,
        (t) => [k * (1.442 - 0.93 * t + t ** 6), 5.47 + 0.26 * t * t - 1.62 * t ** 4, side * t * guard * 0.5],
        19,
        0.11,
        'brass',
        0xcda657,
      )
    p.use('brass', trim).ball(0, 4.21, k * guard * 0.49, 1.68, 1.84, 0.845, 16, 10)
    studioRosette(p, k, 1.49, 5.47, 0, 1.713)
  }
  p.use('steel', 0x747d81)
  p.tube(
    [
      [-1.49, y0 - 2.98, 0],
      [-0.91, y0 - 2.98, 0],
      [0.91, y0 - 2.98, 0],
      [1.49, y0 - 2.98, 0],
    ],
    [2.57, 3.13, 3.13, 2.57],
    { seg: 32 },
  )
  for (const k of xe) studioRosette(p, k, 1.49, y0 - 2.98, 0, 2.58, 0xd6b669, 8)
  p.use('brass', 0xc69e57).ball(0, y0 - 6.1, 0, 0.74, 0.51, 0.74, 12, 6)
}
