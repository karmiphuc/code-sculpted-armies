// Inspection-only material tag. Restrict the fine-grained finish to hard
// housings so cloth bags, straps and tapes retain the textile shader.
function studioPolymer(p, first) {
  for (let i = first; i < p.P.length / 3; i++) if (p.K[4 * i + 3] === knMat.bone) p.U[2 * i] = -340 + (p.U[2 * i] % 60)
}
function studioHexBolt(p, k, x, y, z, r = 0.39) {
  p.at(k * x, y, z, 0, (k * Math.PI) / 2, 0.23 * Math.sin(y), () => {
    p.use('steel', 0x2a2f30).tube(
      [
        [0, 0, -0.127],
        [0, 0, 0.102],
      ],
      [r * 1.184, r * 1.112],
      { seg: 12 },
    )
    p.use('steel', 0x929893).tube(
      [
        [0, 0, 0.078],
        [0, 0, 0.17],
        [0, 0, 0.236],
      ],
      [r, r, r * 0.84],
      { seg: 12 },
    )
    p.use('steel', 0x24272a).tube(
      [
        [0, 0, 0.235],
        [0, 0, 0.241],
      ],
      r * 0.463,
      { seg: 6 },
    )
  })
}
function studioGrip(p, lo, hi, y0, y1, x, b) {
  for (let i = 0; i < 11; i++) {
    const t = i / 10,
      z = knMix(lo, hi, t),
      y = knMix(y0, y1, t)
    const d = 1 + 0.109 * (t - 0.53) ** 2 * 4
    p.use('bone', i % 3 ? 0x353b3e : 0x404446)
    p.tube(
      [
        [0, y, z - 0.173],
        [0, y, z + 0.173],
      ],
      [[x * d, b * d]],
      { seg: 16, up: [0, 1, 0], cap: 'bt' },
    )
  }
}
function studioRail(p, a, b, z, w) {
  for (const k of xe) {
    p.use('steel', 0x35393e)
    p.tube(
      [
        [k * w * 0.463, a, z + 0.517],
        [k * w * 0.463, b, z + 0.517],
      ],
      0.164,
      { seg: 7 },
    )
    for (let j = 0, n = Math.round((b - a) / 1.5); j < n; j++) {
      p.use('steel', j % 6 === 1 ? 0x9b9f9e : 0x727575)
      p.box(k * w * 0.49, a + ((j + 0.53) * (b - a)) / n, z + 1.17, 0.076, 0.792, 0.161)
    }
  }
}
function studioMagazine(p, at, w, d) {
  for (const k of xe) {
    for (let j = 0; j < 3; j++) {
      studioSeam(
        p,
        (t) => {
          const a = at(0.243 + 0.72 * t)
          return [k * (w + 0.041), a[1] + d * (-0.614 + j * 0.581), a[2]]
        },
        14,
        0.11,
        'bone',
        0x303335,
      )
    }
    const [_, y, z] = at(0.926)
    p.use('linen', 0x978760).box(k * (w + 0.093), y, z, 0.08, d * 1.79, 0.731)
    for (let i = 0; i < 5; i++)
      p.use('bone', 0x433e34).box(k * (w + 0.149), y + d * (i - 2) * 0.107, z, 0.039, i % 2 ? 0.086 : 0.174, 0.461)
  }
}
function studioObjective(p, y, z, r, front, amber = false) {
  const k = front ? 1 : -1
  p.use('lacquer', 0x35484c)
  p.grid(
    36,
    8,
    (s, t, o) => {
      const a = s * knTau,
        u = Math.sin(a) * t,
        v = Math.cos(a) * t
      o.x = u * r
      o.z = z + r * v
      o.y = y + k * 0.078 * (1 - t * t)
      o.u = (amber ? -180 : -190) + 0.5 + 0.5 * u
      o.v = 0.5 + 0.5 * v
    },
    { flip: front },
  )
  const at = (t) => [Math.sin(t * knTau) * r, y, z + Math.cos(t * knTau) * r]
  studioSeam(p, at, 44, 0.128, 'steel', 0x636a69)
}
function studioLensRing(p, y, z, r, w, ticks = 20, body = 0x3e4548) {
  studioFitting(p, y, w, r, r, body, 'steel', z, 32)
  for (let j = 0; j < ticks; j++) {
    const a = (knTau * (j + 0.5)) / ticks
    p.at(r * Math.sin(a), y, z + r * Math.cos(a), 0, a, 0, () => {
      p.use('bone', 0x292c2d).box(0, 0, 0, 0.148, w * 0.745, 0.112)
      if (j % 5 === 0) p.use('bone', 0xbabaa6).box(0, 0.18 * w, 0.062, 0.074, w * 0.442, 0.034)
    })
  }
}
function studioGlass(p, a, b, z, r) {
  studioObjective(p, b - 0.158, z, r * 0.86, true, true)
  studioObjective(p, a + 0.154, z, r * 0.803, false)
  studioLensRing(p, a + 1.351, z, r * 1.177, 1.632)
  studioLensRing(p, b - 1.541, z, r * 1.247, 1.683)
  const m = (a + b) * 0.5
  for (const y of [m - 2.3, m + 2.3]) {
    studioFitting(p, y, 1.437, r * 0.957, r * 0.957, 0x31383d, 'steel', z)
    for (const k of xe) {
      p.use('steel', 0x525a59).box(k * 1.455, y, z - 2.542, 0.56, 1.327, 2.65)
      studioHexBolt(p, k, 1.887, y, z - 2.931, 0.296)
    }
  }
  p.at(0, m, z + r * 1.27, Math.PI / 2, 0, 0, () => studioLensRing(p, 0.031, 0, 1.141, 0.98, 14))
  p.at(r * 1.239, m, z, 0, 0, -Math.PI / 2, () => studioLensRing(p, 0, 0, 1.109, 0.953, 14))
}
function studioMarksman(p) {
  p.on(21)
  // The original raised cap has no hinge. Model the pivot and both leaves
  // on the parent socket so a turn never separates the lid from the optic.
  p.use('steel', 0x555b5d)
  p.tube(
    [
      [-1.46, 22.976, 20.163],
      [1.46, 22.976, 20.163],
    ],
    0.475,
    { seg: 14 },
  )
  for (const k of xe) {
    p.use('steel', 0x353a3e)
    p.tube(
      [
        [k * 0.81, 21.74, 19.259],
        [k * 0.81, 22.846, 20.193],
        [k * 0.81, 23.385, 20.789],
      ],
      [[0.367, 0.416]],
      { seg: 8 },
    )
    studioHexBolt(p, k, 1.449, 22.982, 20.165, 0.324)
    p.use('steel', 0x282d30)
    p.tube(
      [
        [0, 23.7 + 0.381 * k, 22.68],
        [0, 23.7 + 0.474 * k, 22.68],
      ],
      2.52,
      { seg: 32 },
    )
    studioSeam(
      p,
      (t) => [2.384 * Math.sin(t * knTau), 23.72 + 0.493 * k, 22.683 + 2.384 * Math.cos(t * knTau)],
      35,
      0.118,
      'bone',
      0x4b5052,
    )
  }
  studioObjective(p, 22.779, 17, 2.479, true)
  studioObjective(p, -8.927, 17, 1.849, false)
  studioLensRing(p, 20.684, 17, 3.104, 2.47, 32)
  studioLensRing(p, 16.735, 17, 3.044, 0.942, 24)
  studioLensRing(p, -7.15, 17, 2.501, 2.611, 22)
  for (const y of [-1.4, 9.2]) {
    studioFitting(p, y, 2.28, 2.174, 2.297, 0x353d41, 'steel', 17)
    for (const k of xe) {
      p.use('steel', 0x737d80).box(k * 2.04, y, 17.12, 0.51, 2.37, 0.64)
      for (const z of [14.9, 17.1]) studioHexBolt(p, k, 2.199, y, z, 0.373)
    }
  }
  p.at(0, 3.8, 20.519, Math.PI / 2, 0, 0, () => studioLensRing(p, 0, 0, 1.606, 1.146, 22))
  p.at(3.321, 3.8, 17, 0, 0, -Math.PI / 2, () => studioLensRing(p, 0, 0, 1.497, 1.167, 22))
  for (const k of xe) {
    for (const y of [-27.4, -20.4]) studioHexBolt(p, k, k > 0 ? 2.61 : 1.831, y, 7.8, 0.676)
    for (const [y, z] of [
      [-9.931, 7.814],
      [0.316, 7.664],
      [12.31, 4.3],
      [19.27, 7.11],
      [45.52, 7.24],
    ])
      studioHexBolt(p, k, y > 17 ? 2.443 : 2.067, y, z, 0.364)
    p.use('bone', 0x303434).box(2.016 * k, 10.02, 3.93, 0.302, 5.96, 1.853)
    for (let i = 0; i < 16; i++)
      p.use('steel', i % 5 ? 0x8f8f81 : 0xb2b1a0).box(
        k * 2.179,
        8.31 + i * 0.226,
        3.91,
        0.086,
        0.046 * ((i % 3) + 1),
        0.971,
      )
    studioSeam(p, (t) => [k * 2.176, 18.76 + 26.12 * t, 9.542], 22, 0.126, 'bone', 0x8e8d66)
  }
  studioGrip(p, -5.28, 2.75, -1.23, 0.636, 1.529, 2.149)
  for (let i = 0; i < 9; i++) {
    const y = -34.94 + i * 0.21
    p.use('bone', 0x303235).box(0, y, 3.73, 3.938, 0.097, 12.58)
  }
  // Short, overlapping wraps on the worn barrel shroud.
  for (let i = 0; i < 8; i++) {
    p.at(0, 56.338 + i * 1.205, 8, 0, 0, i % 2 ? 0.088 : -0.052, () =>
      studioFitting(p, 0, 1.483, 1.682, 1.682, i % 3 === 2 ? 0x706241 : 0xa4875a, 'linen'),
    )
  }
  studioLensRing(p, 70.979, 8, 1.918, 1.93, 20, 0x41474a)
}
function studioCarbine(p, K, n) {
  p.on(21)
  studioGrip(p, -5.27, 2.82, -1.243, 0.697, 1.526, 2.151)
  if (K.glass === 'tube') studioGlass(p, -5, 9, 17, 2.1)
  else {
    for (const k of xe) {
      p.use('lacquer', 0x394850).grid(
        8,
        7,
        (s, t, o) => {
          o.x = (s - 0.5) * 3.54
          o.y = 5.51 + k * 0.237
          o.z = 15.7 + 3.138 * t
          o.u = (k < 0 ? -190 : -180) + s
          o.v = t
        },
        { flip: k > 0 },
      )
      p.use('steel', 0x484c4d)
      p.box(k * 2.234, 5.41, 17.15, 0.248, 3.51, 2.716)
      p.use('bone', 0x242728).box(k * 2.378, 5.43, 17.137, 0.078, 3.16, 2.41)
      for (const y of [4.613, 6.234]) studioHexBolt(p, k, 2.469, y, 17.369, 0.34)
      studioHexBolt(p, k, 2.222, 1.99, 14.31, 0.463)
    }
    p.use('steel', 0x595d60).tube(
      [
        [0, 0.533, 12.35],
        [0, 8.29, 12.35],
      ],
      [[1.458, 0.313]],
      { seg: 9 },
    )
  }
  const band = K.can ? 0x90754f : 0x494f51
  studioLensRing(p, K.can ? 36.72 : 41.87, 9, K.can ? 2.057 : 1.515, 2.01, 21, band)
  if (K.can) for (const y of [39.6, 42.16, 44.788]) studioFitting(p, y, 0.31, 2.019, 2.019, 0x473f31, 'steel', 9)
  for (const k of xe) {
    for (const [y, z] of [
      [-22.3, 8.8],
      [-9.47, 2.56],
      [-5.7, 5.31],
      [6.93, 5.05],
      [10.56, 7.15],
      [29.43, 8.33],
    ])
      studioHexBolt(p, k, y >= 10 ? 2.36 : 2.162, y, z, 0.407)
    p.use('bone', 0x2c3032)
    p.box(2.09 * k, -15.11, 6.46, 0.28, 7.432, 2.411)
    // A worn paint stripe and inspection stamp inlaid in the stock.
    p.use('bone', 0xb5a879).box(k * 2.25, -17.73, 6.458, 0.112, 1.721, 1.74)
    for (let i = 0; i < 14; i++) {
      p.use('bone', 0x999888).box(k * 2.26, -16.21 + i * 0.307, 6.49, 0.062, 0.072 * (1 + (i % 3)), 1.294)
    }
    p.use('bone', 0x373937)
    for (let i = 0; i < 8; i++) p.box(k * 2.074, -30.72, -1.27 + i * 1.51, 0.112, 1.046, 0.427)
    for (const y of [12.2, 16.94, 21.8, 26.5]) {
      p.use('steel', n === 1 ? 0x999577 : 0x596265).box(k * 2.326, y, 8.367, 0.09, 3.04, 0.114)
      p.use('steel', 0x45484b).box(k * 2.326, y, 7.027, 0.1, 2.994, 0.149)
    }
    p.use('steel', 0x363637).box(1.33 * k, 24.496, 12.5, 1.028, 6.41, 0.391)
    for (const y of [22.943, 25.92]) studioHexBolt(p, k, 1.985, y, 13.89, 0.277)
  }
  if (K.lamp) {
    p.at(3.3, 25.6, 8.2, 0, 0, 0, () => {
      studioLensRing(p, 3.352, 0, 1.543, 1.128, 21)
      studioObjective(p, 4.351, 0, 1.113, true)
      for (const y of [-2.1, 0.4]) studioFitting(p, y, 0.442, 1.236, 1.235, 0x595857, 'steel')
    })
  }
}

function studioSupport(p) {
  p.on(21)
  studioGlass(p, -4, 7, 16.5, 2.0)
  studioGrip(p, -5.23, 2.78, -1.279, 0.684, 1.496, 2.124)
  studioLensRing(p, 60.104, 8, 1.81, 1.78)
  for (const k of xe) {
    for (const [y, z] of [
      [-29.46, 5.53],
      [-21.75, 7.65],
      [-12.4, 7.72],
      [-8, 6.33],
      [0.6, 6.94],
      [12.1, 6.812],
      [16.82, 6.89],
      [20.91, 5.7],
      [34.109, 6.411],
    ])
      studioHexBolt(p, k, y < -10 ? 2.016 : y > 19 ? 2.698 : 2.51, y, z, 0.441)
    p.use('steel', 0x383c3d).box(k * 2.702, 27.472, 5.94, 0.25, 12.126, 0.911)
    for (let j = 0; j < 12; j++) p.use('steel', 0x767978).box(k * 2.831, 22.076 + j * 1.015, 5.94, 0.373, 0.534, 0.713)
    p.use('bone', 0x6b634f).box(k * 2.036, -19.62, 7.648, 0.117, 10.912, 1.419)
    for (const y of [-23.37, -20.95, -18.54, -16.11]) {
      p.use('bone', 0x363732).box(k * 2.124, y, 7.711, 0.131, 1.222, 0.821)
    }
  }
  for (let i = 0; i < 10; i++) {
    p.use('bone', 0x414444).box(0, -32.11, -2.32 + i * 1.139, 4.381, 0.981, 0.581)
  }
  // Stitches and piping on the soft bag travel with the separate box bone.
  p.on(23)
  for (const k of xe) {
    for (const z of [-4.52, -3.56, 3.53, 4.48])
      studioStitch(p, (t) => [k * 5.796, -6.487 + 11.442 * t, z], 18, 0.057, 0xdebc88)
    for (const y of [-6.401, 4.84])
      studioSeam(
        p,
        (t) => [k * (5.39 + 0.207 * Math.sin(t * Math.PI)), y, -4.31 + 8.62 * t],
        12,
        0.166,
        'linen',
        0x453e2a,
      )
    p.at(k * 6.036, -0.314, -0.35, 0, (k * Math.PI) / 2, 0, () => {
      studioFrame(p, 1.293, 1.444, 0.175, 0x363d3d, 'bone', false)
      for (const j of xe) studioStitch(p, (t) => [0.631 * j, -4.33 + 8.98 * t, -0.029], 12, 0.064, 0xc7b38a)
      p.use('bone', 0x4e524f).box(0, -0.142, 0.15, 1.614, 1.674, 0.474)
      p.use('bone', 0x303634).box(0, -0.142, 0.409, 1.414, 0.369, 0.082)
    })
  }
}
function studioSidearm(p) {
  p.on(22)
  for (const k of xe) {
    p.at(k * 1.391, -0.835, -0.684, 0.231, (k * Math.PI) / 2, 0, () => {
      const panel = [
        [-3.628, -1.42],
        [-2.95, -1.844],
        [2.88, -1.724],
        [3.494, -1.252],
        [3.127, 1.528],
        [2.516, 1.79],
        [-2.562, 1.774],
        [-3.69, 1.313],
      ]
      p.use('bone', 0x493f31).slab(panel, 0.025, 0.231)
      p.use('bone', 0x7d6c4f).slab(panel, 0.176, 0.146, { scale: 0.917 })
      for (const direction of xe)
        for (let i = -12; i <= 12; i++) {
          const t = i * 0.349,
            l = Math.max(-1.296, -2.83 - t),
            h = Math.min(1.296, 2.833 - t)
          if (h - l < 0.098) continue
          p.use('bone', direction < 0 ? 0xa1895f : 0x544735)
          p.tube(
            [
              [t + l, direction * l, 0.251],
              [t + h, direction * h, 0.251],
            ],
            0.048,
            { seg: 4, cap: '' },
          )
        }
      p.use('bone', 0x3a3a34).ball(0, 0, 0.261, 0.986, 0.97, 0.094, 24, 6)
      for (const z of [0.401, 0.005, -0.391])
        p.use('bone', 0xc3ac78).box(0.071, z, 0.367, 1.08 - Math.abs(z), 0.142, 0.053)
    })
    p.use('steel', 0x343639).box(k * 1.381, 6.228, 5.284, 0.044, 15.64, 0.193)
    for (const [y, z] of [
      [-0.852, 4.02],
      [1.631, 4.24],
      [6.73, 4.411],
      [9.926, 4.208],
    ])
      studioHexBolt(p, k, 1.217, y, z, 0.178)
    for (let i = 0; i < 8; i++) {
      const y = i < 5 ? -3.18 + i * 0.85 : 10 + (i - 5) * 0.85
      p.use('steel', 0x6b7073).box(k * 1.46, y + 0.11, 6.644, 0.073, 0.072, 2.11)
    }
    p.use('steel', 0x353b3f).box(k * 1.146, 9.331, 3.776, 0.356, 6.284, 0.55)
    for (const y of [7.05, 8.39, 9.73, 11.07]) p.use('bone', 0x2c2c29).box(k * 1.326, y, 3.774, 0.134, 0.394, 0.382)
  }
  p.at(0, 9.4, 2.4, 0, 0, 0, () => {
    studioLensRing(p, 3.441, 0, 1.464, 1.421, 24)
    studioObjective(p, 4.363, 0, 1.104, true)
    for (const y of [-2.6, -2.128, -1.658, 0.464, 0.936]) studioFitting(p, y, 0.183, 1.124, 1.124, 0x535756, 'steel')
  })
  studioFitting(p, 14.774, 0.351, 0.797, 0.797, 0x656b6d, 'steel', 6.412)
}
function studioGrenade(p) {
  p.on(22)
  for (const [z, r] of [
    [-1.112, 3.014],
    [-0.578, 3.317],
    [1.902, 2.776],
    [2.84, 1.501],
    [3.2, 1.201],
    [3.608, 1.201],
    [4.025, 0.921],
  ]) {
    const color = z < 2 ? 0x746539 : 0x515550
    studioSeam(
      p,
      (t) => [r * Math.cos(t * knTau), r * Math.sin(t * knTau), z],
      41,
      z < 2 ? 0.052 : 0.117,
      'steel',
      color,
    )
  }
  // A small unit recognition stripe and a stencilled chevron on the paint.
  for (let j = 0; j < 6; j++) {
    const at = (a, t) => {
      const v = (knTau * j) / 6 + t * 0.173
      return [3.393 * Math.sin(v), 3.393 * Math.cos(v), a]
    }
    for (const k of xe) studioSeam(p, (t) => at(0.763 - 0.536 * t, t * k), 6, 0.088, 'bone', 0x5c512c)
    for (const h of [0.056, 0.941]) studioSeam(p, (t) => at(h, t - 0.5), 5, 0.04, 'bone', 0x5c512c)
  }
  for (const k of xe) {
    studioHexBolt(p, k, 1.286, 0, 4.737, 0.203)
    p.use('steel', 0x6c7170).tube(
      [
        [0.576 * k, -0.768, 5.57],
        [0.576 * k, 0.688, 5.638],
        [0.576 * k, 2.449, 5.223],
        [0.576 * k, 3.82, 3.081],
        [0.576 * k, 4.06, 0.26],
      ],
      [0.105, 0.146, 0.159, 0.141, 0.082],
      { seg: 7 },
    )
  }
}
function studioLauncher(p, spent) {
  p.on(22)
  for (const [y, r, w] of [
    [-57.419, 6.361, 0.804],
    [-53.63, 5.33, 0.328],
    [-42.615, 4.72, 0.215],
    [-41.12, 4.725, 0.204],
    [-33.66, 4.87, 0.571],
    [26.14, 4.707, 0.213],
    [30.21, 4.705, 0.227],
    [39.092, 5.048, 0.462],
    [41.61, 5.057, 0.721],
  ]) {
    // A hollow band preserves the silhouette from either end.
    const at = (s, t) => [
      (r + 0.069 * Math.sin(t * Math.PI)) * Math.sin(s * knTau),
      y + (t - 0.5) * w,
      12 + (r + 0.069 * Math.sin(t * Math.PI)) * Math.cos(s * knTau),
    ]
    p.use('bone', 0x40443f)
    p.grid(
      34,
      3,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(s, t)
      },
      { thick: 0.233 },
    )
  }
  for (const k of xe) {
    for (const y of [-30.69, -10.11, 12.32, 22.51]) {
      p.use('steel', 0x424647).box(k * 4.88, y, 12.1, 0.53, 2.288, 1.847)
      studioHexBolt(p, k, 5.262, y, 12.069, 0.58)
    }
    p.use('bone', spent ? 0x4a4846 : 0xb19e68).box(k * 4.539, -18.166, 12.18, 0.144, 10.71, 2.717)
    for (let j = 0; j < 19; j++)
      p.use('bone', 0x3a3931).box(k * 4.629, -22.76 + j * 0.318, 12.13, 0.073, 0.061 * (1 + (j % 3)), 1.846)
    p.use('bone', 0x524d39).box(k * 4.629, -15.782, 12.16, 0.076, 0.136, 2.19)
    for (let j = 0; j < 3; j++) p.use('bone', 0x514c36).box(k * 4.618, -14.651, 11.592 + 0.51 * j, 0.092, 1.527, 0.209)
    for (const y of [-4.19, 2.074, 7.63]) studioHexBolt(p, k, 1.744, y, 5.466, 0.387)
    const pad = (a, t) => {
      const r = 5.915 + 0.35 * Math.sin(t * Math.PI)
      return [k * r * Math.sin(a), -29 + t * 13, 12 - r * Math.cos(a)]
    }
    for (const v of [0.123, 0.875]) studioStitch(p, (t) => pad(0.04 + t * 0.798, v), 7, 0.07, 0xd1b27e)
    studioStitch(p, (t) => pad(0.875, 0.07 + 0.862 * t), 16, 0.07, 0xdaba88)
  }
  studioGrip(p, -4.454, 3.299, -0.978, 0.581, 1.567, 2.065)
  studioGrip(p, -1.58, 4.037, 17.37, 16.714, 1.472, 1.712)
  const strap = (t) =>
    studioFollow(
      [
        [0.53, 34.87, 6.973],
        [1.62, 24, 2.622],
        [1.791, 13.012, 3.4],
      ],
      t,
    )
  for (const k of xe)
    studioStitch(
      p,
      (t) => {
        const [x, y, z] = strap(t)
        return [x + k * 0.865, y, z - 0.201]
      },
      32,
      0.047,
      0xcbab74,
    )
  p.at(1.61, 24, 2.57, Math.PI * 0.5, 0, 0, () => studioFrame(p, 1.275, 1.423, 0.151, 0x737675, 'steel', false))
}
