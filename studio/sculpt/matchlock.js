// A visual silhouette in the original hand socket. The decorated side faces
// the same direction as the old lock plate. Units and poses come from the kit.
function studioArquebus(p, short, japan) {
  const a = short ? 52 : japan ? 86 : 80,
    oak = japan ? 0x4c271c : 0x78452c,
    gold = 0xb68947,
    iron = 0x49494c
  const heel = japan ? -20 : -38
  p.on(21)
  const sections = japan
    ? [
        [-20, 1.77, 3.32, -6],
        [-18, 1.89, 3.51, -5.7],
        [-13, 2.02, 2.4, -2.6],
        [-7, 1.86, 2.29, -1.1],
      ]
    : [
        [-38, 2.32, 5.22, -7],
        [-36, 2.44, 5.31, -6.71],
        [-27, 2.45, 4.68, -4.88],
        [-22, 2.25, 4.24, -3.93],
        [-18.18, 2.05, 3.66, -3.03],
        [-15.2, 1.89, 2.42, -2.65],
        [-11.57, 1.77, 2.05, -2.09],
        [-6, 1.96, 2.158, -0.616],
      ]
  sections.push(
    [-2, 2.04, 2.72, 0.032],
    [5, 2.15, 2.87, 0.253],
    [9, 1.97, 2.4, 0.24],
    [18, 1.92, 2.05, 0.204],
    [a * 0.72, 1.72, 1.727, 0.28],
    [a * 0.856, 1.645, 1.674, 0.299],
  )
  p.use('wood', oak)
  p.tube(
    sections.map(([y, x, z, b]) => [0, y, b]),
    sections.map(([y, x, z]) => [x, z]),
    { up: [0, 0, 1], seg: 24, smooth: 3 },
  )
  const [, rx, rz, c] = sections[0]
  p.at(0, heel, c, japan ? 0.28 : 0.168, 0, 0, () => {
    studioFitting(p, 0.083, 1.58, rx + 0.234, rz + 0.17, iron, 'steel')
    studioFitting(p, 0.89, 0.325, rx + 0.171, rz + 0.156, gold)
  })
  if (!japan) {
    for (const k of xe) {
      // A curled branch in light horn and a sunburst set into the cheek.
      const cheek = (v, s) => [k * (2.51 - 0.004 * (v + 28) ** 2 - 0.061 * s * s), v, -5.08 + 0.197 * (v + 28) + s]
      for (const s of xe) {
        studioSeam(p, (t) => cheek(-36 + 16.72 * t, s * (1.79 - 0.531 * t)), 24, 0.092, 'bone', 0xd8ba87)
      }
      for (let j = 0; j < 3; j++) {
        const y = -33 + j * 4.66
        studioSeam(
          p,
          (t) => cheek(y + 1.42 * Math.sin(knTau * t), 1.39 * Math.cos(knTau * t)),
          26,
          0.112,
          'brass',
          gold,
        )
        for (const s of xe) {
          studioSeam(
            p,
            (t) => cheek(y - 1.38 + 2.76 * t, s * 0.701 * Math.sin(Math.PI * t)),
            14,
            0.116,
            'bone',
            0xdbc89e,
          )
        }
        p.use('brass', gold).ball(...cheek(y, 0), 0.165, 0.318, 0.318, 8, 5)
      }
      for (const s of xe)
        studioSeam(p, (t) => cheek(-35.83 + 20.2 * t, s * (2.61 - 1.26 * t * t)), 22, 0.091, 'leather', 0x41271b)
    }
  }
  p.use('steel', 0x35363a)
  p.tube(
    [
      [0, -2.23, 2.48],
      [0, -1.8, 2.48],
      [0, 16.6, 2.48],
      [0, 27.6, 2.48],
      [0, a - 6.76, 2.48],
      [0, a, 2.48],
    ],
    [2.01, 2.159, 2.01, 1.887, 1.564, 1.73],
    { seg: 12 },
  )
  for (const [y, h, r, hex] of [
    [-1.621, 0.66, 2.274, gold],
    [8.6, 0.531, 2.157, iron],
    [26.16, 0.34, 1.99, gold],
    [a - 3.13, 0.62, 1.871, iron],
    [a - 0.217, 0.86, 2.002, iron],
    [a + 1.42, 2.764, 1.913, 0x48484a],
    [a + 2.738, 0.443, 1.985, 0x7a776d],
  ]) {
    studioFitting(p, y, h, r, r, hex, hex === gold ? 'brass' : 'steel', 2.48)
  }
  p.use('steel', 0x151517).tube(
    [
      [0, a + 2.71, 2.48],
      [0, a + 3.012, 2.48],
    ],
    1.349,
    { seg: 28 },
  )
  p.use('wood', 0x50301f)
  p.tube(
    [
      [0, 11, -1.87],
      [0, a * 0.825, -1.477],
      [0, a * 0.892, -1.43],
    ],
    0.455,
    { seg: 13 },
  )
  studioFitting(p, a * 0.882, 1.985, 0.576, 0.572, gold, 'brass', -1.42, 12)
  for (const y of [12, a * 0.45, a * 0.8]) {
    const f = y / a
    studioFitting(p, y, 2.18, 2.33 - f * 0.421, 3.57 - 0.265 * f, gold, 'brass', 1.139)
    studioFitting(p, y, 0.664, 2.34 - f * 0.421, 3.589 - 0.265 * f, 0x61441f, 'brass', 1.139)
    for (const k of xe) {
      studioFitting(p, y + k * 0.847, 0.184, 2.39 - f * 0.421, 3.64 - 0.265 * f, 0xdab776, 'brass', 1.139)
      studioRivet(p, [k * (2.418 - f * 0.414), y, 1.182], 0.253, gold)
    }
  }
  // Open loop below the grip. Its ends roll back into the furniture.
  p.use('brass', 0x956732)
  p.tube(
    [
      [0, -7.69, -2.77],
      [0, -5.33, -2.6],
      [0, -4.94, -4.99],
      [0, -3.38, -5.794],
      [0, 2.74, -5.551],
      [0, 4.85, -4.89],
      [0, 5.89, -2.59],
      [0, 7.64, -2.27],
    ],
    [[0.733, 0.299]],
    { seg: 9, smooth: 4, up: [1, 0, 0] },
  )
  p.use('steel', 0x666264).tube(
    [
      [0, 1.47, -2.18],
      [0, 0.89, -3.72],
      [0, -0.17, -4.08],
      [0, -1.222, -3.88],
    ],
    [0.477, 0.32, 0.294, 0.11],
    { smooth: 4, seg: 9 },
  )
  for (const k of xe)
    p.at(k * 2.018, 0.43, 0.381, 0, k * Math.PI * 0.5, 0, () => {
      const metal = k > 0 ? 0x766442 : 0x946731
      p.use('brass', metal)
      p.slab(
        [
          [-1.89, -4.32],
          [-0.44, -7.11],
          [1.57, -4.12],
          [1.67, 5.76],
          [0.88, 8.321],
          [0, 9.47],
          [-0.72, 8.79],
          [-1.46, 5.59],
        ],
        0.024,
        0.537,
      )
      for (const pos of [-3.66, 6.18]) studioPin(p, [0.04, pos, 0.272], 0, 0.473, 0xbca169)
      for (const j of xe) {
        studioSeam(p, (t) => [1.264 * j * (1 - t * t * 0.38), -3.693 + t * 10.632, 0.32], 12, 0.071, 'brass', 0xe2bc6e)
      }
      if (k < 0) return
      p.use('steel', 0x534f43)
      p.tube(
        [
          [-0.45, -1.2, 0.49],
          [-2.899, -2.53, 0.78],
          [-5.23, -1.96, 0.84],
          [-6.649, 0.71, 0.97],
          [-6.32, 2.27, 0.83],
          [-5.485, 2.911, 0.82],
        ],
        [0.81, 0.45, 0.63, 0.46, 0.58, 0.623],
        { seg: 11, smooth: 3 },
      )
      studioPin(p, [-0.45, -1.19, 0.931], 0, 0.779, gold)
      p.use('linen', 0xbc9e63)
      p.tube(
        [
          [-8.082, 0.727, 0.91],
          [-7.78, 2.404, 0.905],
          [-6.429, 3.04, 0.852],
          [-4.33, 4.87, 0.796],
        ],
        0.281,
        { seg: 8, smooth: 4 },
      )
      p.use('brass', 0xa7793d).ball(-3.147, 5.66, 0.42, 1.01, 1.716, 0.974, 16, 7)
    })
}
function studioStand(p) {
  const steel = 0x777675,
    gold = 0xb98a46
  p.use('wood', 0x845533)
  p.tube(
    [
      [0, -58, 0],
      [0, -36, 0],
      [0, 28, 0],
      [0, 49, 0],
    ],
    [1.04, 1.2, 1.322, 1.429],
    { seg: 18 },
  )
  p.use('steel', steel).tube(
    [
      [0, -66, 0],
      [0, -58.4, 0],
      [0, -57.4, 0],
      [0, -54, 0],
    ],
    [0.102, 1.346, 1.571, 1.393],
    { seg: 12 },
  )
  studioBind(p, -11, 8, 1.489, 1.492, 0x42251b, 0x684128, 16)
  p.use('steel', steel)
  p.tube(
    [
      [-6.6, 62.96, 0],
      [-6.42, 61.05, 0],
      [-5.96, 56.4, 0],
      [-4.91, 53.773, 0],
      [-2.6, 51.91, 0],
      [0, 51.262, 0],
      [2.6, 51.91, 0],
      [4.91, 53.773, 0],
      [5.96, 56.4, 0],
      [6.42, 61.05, 0],
      [6.6, 62.96, 0],
    ],
    [0.703, 0.857, 0.93, 1.162, 1.457, 1.853, 1.457, 1.162, 0.93, 0.857, 0.703],
    { seg: 12, smooth: 3 },
  )
  for (const k of xe) {
    p.at(6.46 * k, 60.2, 0, 0, 0, -k * 0.14, () => {
      studioFitting(p, 1.36, 4.094, 0.979, 1.002, 0x69452e, 'leather')
      studioFitting(p, 3.39, 0.69, 1.023, 1.03, gold)
    })
  }
  studioFitting(p, 47.52, 7.84, 1.8, 1.808, 0x625953, 'steel')
  for (const y of [-54, -11.3, 8.43, 43.85, 49.87])
    studioFitting(p, y, 1.04, y < 10 ? 1.61 : 1.96, y < 10 ? 1.61 : 1.96, gold)
  studioPin(p, [0, 47.99, -1.794], Math.PI, 0.612, 0xb48a4c)
  for (const k of xe) {
    p.use('linen', k < 0 ? 0xc6965c : 1, k < 0 ? 0 : 1)
    p.tube(
      [
        [0, 42.1, -1.6],
        [2.4 * k, 39.9, -1.86],
        [2.49 * k, 34.86, -1.431],
        [k * 3.574, 29.14, -2.211],
      ],
      [[1.117, 0.326]],
      { seg: 9, smooth: 3, cap: 'bt' },
    )
  }
  studioFitting(p, 42.149, 1.84, 1.689, 1.894, 0x573526, 'leather')
}
function studioFlask(p, x, y, z, i) {
  p.at(x, y, z, 0, 0.073 * (3 - i), 0.074 * Math.sin(i * 4.91), () => {
    const wood = i % 2 === 0 ? 0x915f35 : 0x805334
    for (const k of xe) {
      p.use('leather', 0x472b1a)
      p.tube(
        [
          [0.391 * k, 0.748, -0.61],
          [1.15 * k, 0.26, 0.431],
          [1.325 * k, -2.177, 0.756],
          [1.442 * k, -3.915, 0.517],
        ],
        0.145,
        { seg: 6, smooth: 2 },
      )
    }
    p.use('wood', wood).loft(
      [
        [-8.84, 0.917, 0.918, 0.92, 0.562],
        [-8.512, 1.32, 1.319, 1.318, 0.55],
        [-7.775, 1.5, 1.49, 1.49, 0.557],
        [-3.85, 1.4, 1.394, 1.394, 0.546],
        [-2.72, 0.992, 0.99, 0.99, 0.48],
      ],
      { seg: 14, cap: 'bt' },
    )
    studioFitting(p, -2.35, 1.247, 1.269, 1.265, 0x3c2d20, 'wood', 0.487, 14)
    for (const [u, r] of [
      [-2.47, 1.346],
      [-4.04, 1.445],
      [-7.739, 1.538],
    ])
      studioFitting(p, u, 0.319, r, r, 0xb78d51, 'brass', 0.555, 14)
    studioRivet(p, [0, -0.35, 0.184], 0.319, 0x91632c)
  })
}
