// Shape each axe in section, from socket to bit. A thicker poll and drawn
// points change the silhouette as well as the highlight on the ground bevel.
function studioBit(p, y, style, scale = 1) {
  const broad = style === 'dane',
    hook = style === 'beard',
    pole = style === 'pole',
    plain = style === 'camp'
  const width = (broad ? 24.1 : pole ? 21.4 : hook ? 16.75 : 15.4) * scale
  const { sin, cos, PI, pow, abs, exp } = Math
  const sample = (k, s, t, emboss = 0) => {
    const v = 2 * t - 1,
      a = pow(s, 2.02),
      rise = sin(s * PI * 0.7),
      f = knSmooth(0.48, 1, s)
    const top = broad
      ? 3.34 + 14.12 * s ** 1.58
      : pole
        ? 7.5 + 7.36 * sin(s * 2.02) - 3.14 * s
        : hook
          ? 2.8 + 5.57 * s * s
          : 2.89 + 6.16 * s ** 1.42
    const bot = broad
      ? -3.18 - 14.44 * s * s * s
      : pole
        ? -7.4 - 0.72 * s - 7.8 * a * a
        : hook
          ? -2.92 - 10.94 * s ** 5
          : -2.86 - 6.67 * a
    const u = knMix(bot, top, t) * scale
    const notch = 0.32 * exp(-(((t - 0.723) / 0.012) ** 2)) + 0.212 * exp(-(((t - 0.184) / 0.019) ** 2))
    const cut = (broad ? 5.1 : pole ? 3.68 : 3.05) * v * v + notch
    const beard = hook ? knSmooth(0.47, 0.95, s) * 4.63 * (1 - t) ** 5 : 0
    const z = knMix(1.55, width, s) - s ** 1.7 * cut - beard + (pole ? 2.2 * v * s : 0)
    const half =
      (1.69 - 1.1 * rise + 0.22 * (1 - v * v) + 0.236 * exp(-(((s - 0.778) * 16) ** 2))) *
      (1 - 0.982 * knSmooth(0.774, 1, s))
    return [k * (half * scale + emboss), y + u, z]
  }
  const pieces = [
    [0, 0.667, broad ? 0x58616a : 0x626668, 16],
    [0.667, 0.78, 0x737f85, 6],
    [0.78, 0.92, 0xbfc6c7, 6],
    [0.92, 0.971, 0xd9dddb, 3],
    [0.971, 1, 0xeff0ed, 2],
  ]
  for (const k of xe)
    for (const [lo, hi, colour, steps] of pieces) {
      p.use('steel', colour)
      p.grid(
        steps,
        52,
        (s, t, o) => {
          const a = knMix(lo, hi, s)
          ;[o.x, o.y, o.z] = sample(k, a, t)
          if (lo >= 0.78) {
            o.u = -240 + (1 - a) * width
            o.v = o.y - y
          }
          o.shade = 0.91 + 0.085 * sin(t * PI) - 0.064 * sin(PI * a * 8) * sin(t * 9)
        },
        { flip: k > 0 },
      )
    }
  p.use('steel', 0x9da2a4)
  for (const edge of [0, 1]) {
    p.grid(
      2,
      38,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = sample(2 * s - 1, t, edge)
      },
      { flip: edge === 1 },
    )
    p.grid(
      2,
      52,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = sample(2 * s - 1, edge, t)
      },
      { flip: edge === 0 },
    )
  }
  for (const k of xe) {
    if (!plain) {
      // Two ribbons follow the leading curve, one set back and the other chased.
      for (const a of [0.633, 0.699])
        studioSeam(p, (t) => sample(k, a, 0.032 + 0.936 * t, 0.012), 42, 0.063, 'brass', 0x997345)
      for (const d of xe)
        studioSeam(
          p,
          (t) => {
            const w = sin(t * PI * (broad ? 6 : 4))
            return sample(
              k,
              0.527 + 0.087 * d * w,
              0.056 + 0.888 * t,
              0.041 + 0.036 * d * cos(t * PI * (broad ? 6 : 4)),
            )
          },
          65,
          0.078,
          'brass',
          0xb48e57,
        )
      const [x, Y, z] = sample(k, 0.302, 0.493, 0.038)
      studioRosette(p, k, Math.abs(x), Y, z, pole ? 2.18 : hook ? 1.24 : 1.88, 0xc1a261, pole ? 4 : 8)
    }
    for (const t of [0.074, 0.946])
      studioSeam(p, (a) => sample(k, knMix(0.072, 0.739, a), t, 0.023), 23, 0.047, 'steel', 0x939696)
  }
}
function studioShaft(p, base, tip, r, wood = 0x90623b) {
  const radius = (s) => r * (1 + 0.126 * knSmooth(0.78, 1, s) + 0.153 * knSmooth(0.12, 0, s))
  p.use('wood', wood)
  const at = (a, s, f = 0) => [
    (radius(s) + f) * Math.sin(a),
    knMix(base, tip, s),
    (radius(s) * 1.095 + f) * Math.cos(a),
  ]
  p.grid(21, 22, (s, t, o) => {
    ;[o.x, o.y, o.z] = at(knTau * s, t)
    o.shade = 0.864 + 0.102 * Math.sin(24 * s + t * 3) + 0.051 * Math.cos(s * 55 - t * 7)
    o.u = s * 13
    o.v = t * (tip - base) * 0.43
  })
  for (let j = 0; j < 9; j++) {
    const a = j * 2.3999
    studioSeam(
      p,
      (t) => at(a + 0.034 * Math.sin(t * 14 + a), t, -0.012),
      21,
      0.032,
      'wood',
      j % 2 ? 0x633c22 : 0xb17c45,
    )
  }
  studioFitting(p, base + 1.26, 2.6, 1.237 * r, 1.351 * r, 0x4a4742, 'steel')
  studioFitting(p, base + 2.68, 0.33, 1.247 * r, 1.368 * r, 0x9e7440)
}
function studioSocket(p, y, h, r, ornate = true) {
  p.use('steel', 0x4c5255)
  p.loft(
    [
      [-0.5, 1.02],
      [-0.444, 1.14],
      [-0.24, 0.94],
      [0.18, 0.97],
      [0.445, 1.084],
      [0.5, 0.99],
    ].map(([a, b]) => [y + h * a, b * r, 1.21 * b * r]),
    { square: 2.9, seg: 24, cap: 'bt' },
  )
  for (const k of xe) {
    studioFitting(
      p,
      y + k * h * 0.443,
      0.538,
      r * 1.153,
      r * 1.38,
      ornate ? 0xae864f : 0x939896,
      ornate ? 'brass' : 'steel',
    )
    if (ornate) studioRosette(p, k, r * 0.985, y, 0, r * 0.618, 0xbd9453)
    else studioPin(p, [k * r * 0.96, y, 0], k * 1.571, 0.51, 0x848b89)
  }
}
function studioAxe(p, haft, big, beard, great = false) {
  p.on(21)
  const y = great ? 86 : 47 * haft,
    low = great ? -38 : -15 * haft,
    r = great ? 1.74 : 1.54
  studioShaft(p, low, y + 3.9, r, great ? 0x814625 : beard ? 0x8d5837 : 0x92623a)
  studioBind(p, great ? -21 : low + 3, 9, r + 0.061, r * 1.12, 0x342720, 0x553728, great ? 25 : 14)
  const first = y - (great ? 23 : 16.4)
  studioBind(p, first, y - 4, r * 1.16, r * 1.23, 0x30221a, 0x4d3932, great ? 15 : 11)
  for (let i = 0; i < 2; i++) {
    const at = first + i * (y - first - 4)
    studioFitting(p, at, 0.76, r * 1.256, r * 1.345, 0xa2814b)
  }
  p.use('steel', 0x606469)
  p.loft(
    [
      [y - 4.2, 1.69, 1.8, 3.55, -0.33],
      [y - 2.74, 1.92, 2.6, 4.2, 0],
      [y + 2.21, 2.12, 2.9, 4.02, 0],
      [y + 3.89, 1.83, 2.36, 3.85, 0],
    ],
    { seg: 16, square: 4, cap: 'bt' },
  )
  studioBit(p, y, great ? 'dane' : beard ? 'beard' : 'camp', big)
  studioSocket(p, y, 8.54, great ? 2.49 : 2.26, !!(great || beard))
  if (great) {
    for (const k of xe) {
      p.use('steel', 0x575e61)
      p.tube(
        [
          [2.21 * k, y - 3, 0],
          [2.13 * k, y - 12, 0.02],
          [1.94 * k, y - 23, 0.08],
          [1.8 * k, y - 27, 0],
        ],
        [
          [0.25, 1.25],
          [0.22, 0.91],
          [0.24, 0.73],
          [0.12, 0.06],
        ],
        { seg: 8 },
      )
      for (const n of [8, 16, 23]) studioPin(p, [(2.54 - 0.014 * n) * k, y - n, 0], 1.571 * k, 0.36, 0xbf9458)
    }
  }
}
function studioPole(p) {
  p.on(21)
  studioShaft(p, -100, 104, 1.69, 0x69442a)
  p.use('steel', 0x686f71).tube(
    [
      [0, -106, 0],
      [0, -100, 0],
      [0, -95, 0],
    ],
    [0.073, 2.2, 1.98],
    { seg: 12 },
  )
  for (const [a, b] of [
    [-33, 1],
    [18, 38],
    [51, 64],
  ]) {
    studioBind(p, a, b, 1.78, 1.91, 0x311f1c, 0x56332b, Math.floor((b - a) * 0.77))
    for (const y of [a, b]) studioFitting(p, y, 0.638, 1.94, 2.12, 0xab854b)
  }
  studioSocket(p, 96.3, 18.4, 2.33)
  for (const k of xe) {
    p.use('steel', 0x535a60)
    p.tube(
      [
        [k * 1.71, 59, 0],
        [k * 1.86, 64, 0],
        [k * 1.9, 78, 0],
        [k * 2.09, 92, 0],
      ],
      [
        [0.069, 0.022],
        [0.239, 0.79],
        [0.24, 1.41],
        [0.26, 1.89],
      ],
      { seg: 8 },
    )
    for (const y of [64, 71, 81, 88]) studioPin(p, [k * (2.12 + 0.007 * (y - 64)), y, 0], k * 1.571, 0.4, 0xc39359)
  }
  studioBit(p, 98, 'pole')
  p.use('steel', 0x687178)
  p.tube(
    [
      [0, 98, 0],
      [0, 98, -6],
      [0, 97, -10],
      [0, 92, -17.2],
    ],
    [
      [1.8, 4],
      [1.65, 3.66],
      [1.31, 2.47],
      [0.08, 0.05],
    ],
    { seg: 6, up: [0, 1, 0] },
  )
  studioBlade(p, 104, 35, 2.14, (t) => [Math.max(0.018, 1 - 0.994 * t * t), 0, 1.19 * (1 - 0.985 * t ** 1.3)])
  studioFitting(p, 105, 2.01, 2.51, 2.91, 0x76634c)
  for (let i = 0; i < 9; i++) {
    const f = i / 8,
      a = f * Math.PI
    p.use('wool', 0.96 - 0.36 * (i % 2), 1)
    p.tube(
      [
        [1.8 * Math.sin(a), 86, -Math.cos(a) * 2.12],
        [2.97 * Math.sin(a), 82, -Math.cos(a) * 2.91],
        [3.2 * Math.sin(a), 77 - i * 0.35, -Math.cos(a) * 3.6],
      ],
      [
        [0.32, 0.59],
        [0.49, 0.67],
        [0.18, 0.5],
      ],
      { seg: 5 },
    )
  }
}

function studioNaginata(p, long) {
  p.on(21)
  const ext = 0.7 * long
  const bottom = -94 - long * 0.3
  p.use('lacquer', 0x3d1714)
  p.loft(
    [
      [bottom, 1.67, 1.77],
      [bottom + 6, 1.74, 1.85],
      [24, 1.46, 1.57],
      [73 + ext, 1.75, 1.93],
      [85 + ext, 1.92, 2.13],
    ],
    { seg: 22, cap: 'bt' },
  )
  p.use('steel', 0x767473)
  p.tube(
    [
      [0, bottom, 0],
      [0, bottom + 3.2, 0],
      [0, bottom + 9, 0],
    ],
    [0.43, 1.94, 1.91],
    { seg: 18 },
  )
  for (const h of [bottom + 9, bottom + 11, -49, 38, ext + 74, ext + 77, ext + 81])
    studioFitting(p, h, 0.91, 1.993, 2.11, 0x956832)
  p.at(0, ext, 0, 0, 0, 0, () => {
    studioBraid(p, 47.8, 72.4, 1.72, 1.95, 13, () => 0, 0x1d3131)
    studioTsuba(p, 85.45, 0.936)
    studioBlade(
      p,
      86,
      56,
      2.94,
      (t) => {
        const tip = 1 - 0.99 * knSmooth(0.767, 1, t)
        return [
          (0.748 + 0.245 * Math.sin(Math.PI * t)) * tip,
          -10.77 * t ** 2.64 + 1.16 * Math.sin(4 * t),
          (0.91 - 0.23 * t) * tip,
        ]
      },
      'sweep',
    )
    p.use('brass', 0xbf914b).loft(
      [
        [85.87, 1.46, 2.67],
        [88.78, 1.08, 2.56, 2.56, 0.25],
      ],
      { square: 3.2, seg: 16, cap: 'bt' },
    )
    for (const k of xe) studioRosette(p, k, 1.93, 82.98, 0, 1.29)
  })
}
function studioMaul(p, iron) {
  p.on(21)
  studioShaft(p, -42, 86, 1.85, 0x683b23)
  for (const [a, b] of [
    [-38, -25],
    [-19, 12],
    [52, 72],
  ]) {
    studioBind(p, a, b, 1.966, 2.19, 0x372323, 0x63322a, Math.round((b - a) * 0.79))
    for (const y of [a, b]) studioFitting(p, y, 0.714, 2.24, 2.42, 0xad7943)
  }
  p.at(0, 84, 0, Math.PI / 2, 0, 0, () => {
    p.use(iron ? 'steel' : 'wood', iron ? 0x535864 : 0x895832)
    p.loft(
      [
        [-14.16, 6.4, 6.4],
        [-12.4, 7.07, 7.07],
        [-6.94, 6.73, 6.73],
        [-4.92, 7.59, 7.59],
        [4.92, 7.59, 7.59],
        [6.94, 6.73, 6.73],
        [12.4, 7.07, 7.07],
        [14.16, 6.4, 6.4],
      ],
      { seg: 12, cap: 'bt', square: 2.92 },
    )
    for (const k of xe) {
      for (const z of [5.14, 10.77, 12])
        studioFitting(
          p,
          k * z,
          z === 12 ? 1.65 : 0.59,
          8.12,
          8.12,
          z === 12 ? 0x444957 : 0xb58844,
          z === 12 ? 'steel' : 'brass',
          0,
          12,
        )
      p.use('steel', 0xa5a5a0)
      p.tube(
        [
          [0, 12.94 * k, 0],
          [0, 14.34 * k, 0],
          [0, 14.67 * k, 0],
        ],
        [7.46, 7.16, 6.71],
        { seg: 12 },
      )
      // The face of the hammer has a sunken square field.
      for (let j = 0; j < 7; j++)
        for (let u = 0; u < 7; u++) {
          if ((u - 3) ** 2 + (j - 3) ** 2 > 10) continue
          p.use('steel', (u + j) % 4 === 3 ? 0x858688 : 0x95989a)
          p.loft(
            [
              [14.59 * k, 0.97, 0.97, 0.97, (j - 3) * 1.83, (u - 3) * 1.83],
              [14.96 * k, 0.62, 0.62, 0.62, (j - 3) * 1.83, (u - 3) * 1.83],
            ],
            { seg: 8, square: 6, cap: 'bt' },
          )
        }
      studioRosette(p, k, 7.57, 0, 0, 4.58, 0xd4a94c, 8)
      for (const a of [-9, 9]) studioPin(p, [k * 6.83, a, 0], k * Math.PI * 0.5, 0.89)
    }
  })
  studioFitting(p, 74.1, 3.7, 3.2, 3.2, 0x514432, 'steel')
  p.use('steel', 0x73787c).tube(
    [
      [0, 90.56, 0],
      [0, 93.3, 0],
      [0, 103, 0],
    ],
    [2.8, 2.38, 0.093],
    { seg: 10 },
  )
  studioFitting(p, 92.24, 0.605, 2.93, 2.93, 0xaf8046)
}
function studioHoe(p) {
  p.on(21)
  studioShaft(p, -30, 49, 1.48, 0xa27644)
  studioSocket(p, 47, 5.21, 1.95, false)
  p.use('steel', 0x656160)
  p.grid(
    20,
    20,
    (s, t, o) => {
      const w = 2 * s - 1
      o.x = w * (1.68 + 4.7 * knSmooth(0.1, 0.8, t))
      o.y = 48 - 0.74 * w * w - 7.78 * t ** 2.41
      o.z = 16 * t + 0.826
      o.shade = 0.79 + 0.175 * Math.sin(s * Math.PI) + 0.31 * knSmooth(0.82, 0.98, t)
    },
    { thick: 0.82, flip: true },
  )
  p.tube(
    [
      [0, 48.4, 1],
      [0, 47.91, 8],
      [0, 45.3, 13.1],
    ],
    [1.38, 1.14, 0.15],
    { seg: 12 },
  )
}
