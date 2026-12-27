// All limb decorations use the stave's own weights. The string, upper limb
// and lower limb can flex independently and the bindings follow the bend.
function studioStave(p, T, at, give, kind) {
  const plain = kind === 'longbow'
  const limb = (y) => at(y, y < 0 ? T.d : T.u)
  const size = (y) => 1.0 - (Math.abs(y) / (y < 0 ? T.d : T.u)) * 0.51
  const bind = (y) => T.r * (size(y) + 0.104)
  p.on((x, y) => [22, 23, give(y)])
  p.use('wood', plain ? 0x976035 : 0x703c21)
  const ys = studioPath(74, (t) => knMix(-T.d, T.u, t))
  p.tube(
    ys.map(limb),
    ys.map((y) => [size(y) * 1.56, size(y) * 1.84]),
    { seg: 16 },
  )
  // The sapwood and horn layers taper together at the nocks.
  for (const k of xe) {
    p.use(plain ? 'wood' : 'bone', plain ? 0xc28e54 : 0xd9b476)
    p.grid(
      7,
      68,
      (s, t, o) => {
        const y = knMix(-T.d + 0.3, T.u - 0.3, t),
          a = knMix(0.21, 1.22, s)
        o.x = k * Math.sin(a) * size(y) * 1.59
        o.y = y
        o.z = limb(y)[2] + Math.cos(a) * size(y) * 1.87
      },
      { flip: k < 0 },
    )
    const len = k === 1 ? T.u : T.d
    const y = k * (len - 6)
    const point = (q) => limb(k * (len - 8.3 + 8.3 * q))
    p.use('bone', plain ? 0x544032 : 0xd1ac77)
    p.tube(studioPath(9, point), [1.02, 1.11, 1.1, 0.93, 0.95, 0.89, 0.93, 0.99, 0.76, 0.32], { seg: 14 })
    for (const q of plain ? [0.306, 0.84] : [0.21, 0.27, 0.7, 0.82]) {
      const z = k * (len * q)
      p.use(plain ? 'linen' : 'lacquer', plain ? 0x593726 : 0x60251d)
      p.tube(
        studioPath(8, (t) => limb(z + (t - 0.5) * 3.9)),
        bind(z),
        { seg: 14 },
      )
      for (const u of [-1.88, -1.4, 1.4, 1.88]) {
        const v = z + u
        p.use('brass', plain ? 0xb39263 : 0xc9a45a)
        p.tube([limb(v - 0.126), limb(v + 0.126)], bind(z) + 0.035, { seg: 16 })
      }
    }
    studioSeam(
      p,
      (t) => [
        1.083 * Math.sin(12 * Math.PI * t),
        y + (t - 0.5) * 2,
        limb(y + (t - 0.5) * 2)[2] + 1.05 * Math.cos(12 * Math.PI * t),
      ],
      82,
      0.124,
      'linen',
      0xcdb78a,
    )
  }
  p.at(0, 0, 1.94, 0, 0, 0, () => {
    studioBind(p, -8.37, 8.2, 1.79, 1.97, 0x342116, plain ? 0x59301f : 0x422a20, 17)
    for (const k of xe) {
      studioFitting(p, k * 8.32, 1.08, 2, 2.09, 0xb28a42)
      studioFitting(p, k * 9.57, 0.66, 1.79, 1.892, 0x8e7046)
    }
  })
}
// Individual vanes and the binding thread share one local shaft.
function studioFletch(p, y, r, n, colour, dye, hero) {
  for (let j = 0; j < n; j++)
    p.at(0, y, 0, 0, (j * knTau) / n, 0, () => {
      p.use('linen', colour, dye)
      const height = hero ? 2.08 : 1.63,
        len = hero ? 13 : 9.68
      const at = (s, t) => {
        const cut = Math.sin(Math.PI * knSmooth(0.0, 0.31, t)) * 0.053
        const tip = knSmooth(0.0, 0.235, t) * (1 - knSmooth(0.77, 0.997, t))
        const nick = (t > 0.36 && t < 0.388 ? 0.354 : 0) + (t > 0.64 && t < 0.68 ? 0.18 : 0)
        return [
          r * 0.88 + s * (height * (1 - t * 0.42) * tip * (1 - nick) + cut),
          len * t,
          0.16 * s * s - 0.08 * Math.sin(t * 8),
        ]
      }
      p.grid(
        3,
        31,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = at(s, t)
          o.shade =
            0.92 -
            0.11 * Math.cos((t - s * 0.15) * 68) -
            0.32 * knSmooth(0.567, 0.58, t) * (1 - knSmooth(0.62, 0.645, t))
        },
        { thick: 0.072 },
      )
      if (hero)
        for (let i = 0; i < 19; i++)
          studioSeam(
            p,
            (t) => {
              const a = at(0.1 + 0.867 * t, 0.076 + 0.0368 * i + 0.094 * t)
              a[2] += 0.008
              return a
            },
            4,
            0.025,
            'linen',
            0xd2be99,
          )
    })
  for (const f of [-0.15, 0.33, hero ? 12.92 : 9.42])
    studioFitting(p, y + f, 0.365, r + 0.12, r + 0.12, 0x513425, 'linen', 0, 9)
}
function studioArrow(p, len, feathers, dye, heavy) {
  p.on(24)
  p.at(0, 0, 0, Math.PI / 2, 0, 0, () => {
    p.use('wood', 0xaf7844).tube(
      [
        [0, 0, 0],
        [0, 4, 0],
        [0, len, 0],
      ],
      [0.39, 0.466, 0.426],
      { seg: 12 },
    )
    studioFletch(p, 2.45, 0.449, 3, feathers, dye, true)
    studioFitting(p, 1, 1.61, 0.507, 0.507, 0xd4bd86, 'bone')
    for (const k of xe)
      p.use('bone', 0xbbaa83).tube(
        [
          [0, 0.47, k * 0.264],
          [0, -0.55, k * 0.33],
        ],
        0.185,
        { seg: 8 },
      )
    studioFitting(p, len - 1.23, 3.36, 0.616, 0.626, 0x4b4542, 'steel')
    studioBlade(p, len - 1, 8.87, heavy ? 2 : 1.53, (t) => {
      const r = 1.15 * (1 - knSmooth(0.15, 0.245, t) * t)
      return [Math.max(0.01, r), 0, 0.52 * (1 - 0.98 * t)]
    })
    for (const k of xe)
      p.use('steel', 0x6b6f6f).tube(
        [
          [0, len + 1.2, k * 0.54],
          [0, len + 0.6, k * 1.21],
          [0, len - 1.66, k * 1.74],
        ],
        [0.46, 0.4, 0.056],
        { seg: 6 },
      )
  })
}
function studioBundle(p, n, L, quiver) {
  const { sin, cos } = Math
  if (quiver) {
    p.use('leather', 0x6a3c26)
    p.loft(
      [
        [-23.6, 3.89, 3.89],
        [-21.9, 4.16, 4.16],
        [10, 5.41, 5.41],
        [21, 5.77, 5.77],
        [23, 5.94, 5.94],
      ],
      { thick: 0.51, seg: 26, cap: 'b' },
    )
    for (const [y, r, h] of [
      [-21.42, 4.53, 3.4],
      [4.48, 5.63, 2.41],
      [18.9, 6.12, 6.6],
    ]) {
      p.use('wool', 0.84, 1)
      p.loft(
        [
          [y - h / 2, r - 0.07, r - 0.07],
          [y + h / 2, r + 0.09, r + 0.09],
        ],
        { seg: 28, thick: 0.46 },
      )
      for (const k of xe) {
        studioSeam(
          p,
          (t) => [r * 1.02 * sin(t * knTau), y + k * h * 0.487, r * 1.02 * cos(t * knTau)],
          28,
          0.142,
          'brass',
          0xb58e43,
        )
        studioStitch(
          p,
          (t) => [(r + 0.124) * sin(t * knTau), y + k * (h * 0.5 - 0.47), (r + 0.124) * cos(t * knTau)],
          28,
          0.065,
        )
      }
    }
    for (const k of xe) {
      studioSeam(p, (t) => [k * (4.23 + 1.36 * t), knMix(-19.9, 15.5, t), 0], 15, 0.183, 'leather', 0x462e1b)
      studioRosette(p, k, 6.04, 19.1, 0, 1.84, 0xc0a064, 8)
    }
    // A belt hanger closes the gap between hip and tube.
    p.use('leather', 0x412614)
    for (const k of xe)
      p.tube(
        [
          [4.09, 3, k * 2.93],
          [6.01, 11, k * 2.98],
          [5.96, 19, k * 2.87],
          [4.71, 19.5, k * 2.45],
          [4.86, 13, k * 2.57],
        ],
        [[1.02, 0.36]],
        { up: [1, 0, 0], seg: 8 },
      )
  } else {
    p.use('leather', 0x5b3625)
    p.loft(
      [
        [-5.8, 4.45, 3.4],
        [1, 4.5, 3.55],
        [3.06, 4.66, 3.74],
      ],
      { seg: 20, thick: 0.45 },
    )
    for (const y of [-5.43, -4.8, 1.98, 2.7]) {
      studioSeam(p, (t) => [4.653 * sin(t * knTau), y, 3.661 * cos(t * knTau)], 24, 0.144, 'linen', 0xa47845)
    }
    for (const k of xe) studioRosette(p, k, 4.495, -1.36, 0, 1.64, 0xab874c, 8)
  }
  for (let i = 0; i < n; i++) {
    const a = i * 2.39996,
      q = Math.sqrt((i + 0.5) / n)
    const ex = cos(a) * q * (quiver ? 4.38 : 3.44),
      ez = sin(a) * q * (quiver ? 4.38 : 2.64),
      h = (quiver ? 39.6 : L * 0.52) + ((i * 7) % 6)
    const tipX = ex * (quiver ? 1.29 : 1.89),
      tipZ = ez * (quiver ? 1.31 : 1.83)
    const y0 = quiver ? 11 : -L * 0.52
    const x0 = ex * (quiver ? 0.88 : 0.43),
      z0 = ez * (quiver ? 0.88 : 0.47)
    p.use('wood', i % 2 ? 0xbb874c : 0x956334)
    p.tube(
      [
        [x0, y0, z0],
        [tipX, h, tipZ],
      ],
      0.423,
      { seg: 8 },
    )
    p.at(tipX, h, tipZ, Math.atan2(tipZ - z0, h - y0), 0, -Math.atan2(tipX - x0, h - y0), () => {
      studioFletch(p, -10.68, 0.435, 3, i % 4 === 1 ? 0.87 : 0xd3c9a9, i % 4 === 1 ? 1 : 0, false)
      studioFitting(p, -0.46, 0.88, 0.51, 0.51, 0xcab687, 'bone', 0, 8)
    })
    if (!quiver)
      p.use('steel', 0x565b5c).tube(
        [
          [x0, y0 + 1.34, z0],
          [x0, y0 - 0.59, z0],
          [x0, y0 - 4.78, z0],
        ],
        [0.55, 0.721, 0.058],
        { seg: 6 },
      )
  }
}
