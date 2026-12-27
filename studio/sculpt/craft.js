// Small items matter at arm's length. These stay on their original body
// or limb socket, including when the same piece is inspected separately.
function studioJambiya(p, off) {
  const rich = off > 6,
    gilt = rich ? 0xd1a95b : 0xb58845
  // A continuous curved welt down both edges of a fitted sheath.
  const point = (t, s = 0, d = 0) => {
    const x = 8.22 * t ** 3.876,
      y = 3.34 - 18.28 * t - 4.27 * t * t * (1 - t),
      z = 0.32 * Math.sin(3.7 * t) - 0.66 * t ** 3
    const a = Math.atan2(31.861 * t ** 2.876, 18.28 + 8.54 * t - 12.81 * t * t)
    const width = 2.26 - 1.129 * t ** 1.49
    return [x + s * width * Math.cos(a), y + s * width * Math.sin(a), z + d]
  }
  const shell = (t, s, h = 0.0) => point(t, Math.sin(s) * (1 + h * 0.071), Math.cos(s) * (1.141 - 0.47 * t + h))
  p.use('leather', rich ? 0x522719 : 0x603321)
  p.grid(
    30,
    32,
    (s, t, o) => {
      const a = knTau * s
      ;[o.x, o.y, o.z] = shell(t, a)
      o.shade = 0.88 + 0.09 * Math.cos(a * 6)
    },
    { flip: true },
  )
  for (const k of xe) {
    studioSeam(p, (t) => shell(t, k * 1.443, 0.05), 32, 0.145, 'leather', 0x432219)
    studioStitch(p, (t) => shell(0.066 + t * 0.762, k * 1.131, 0.067), 23, 0.074, 0xc3975d)
    studioSeam(p, (t) => shell(0.047 + t * 0.821, k * 0.294, 0.067), 28, 0.061, 'brass', gilt)
    for (let i = 0; i < 7; i++) {
      studioSeam(
        p,
        (t) => shell(0.131 + i * 0.089 + 0.081 * t, 0.206 * k * Math.sin(t * Math.PI), 0.089),
        8,
        0.067,
        'brass',
        gilt,
      )
    }
  }
  for (const [a, b] of [
    [0.031, 0.098],
    [0.751, 0.807],
    [0.884, 1],
  ]) {
    p.use('brass', gilt)
    p.grid(
      25,
      4,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = shell(knMix(a, b, t), knTau * s, 0.179 + 0.115 * Math.sin(Math.PI * t))
      },
      { flip: true, thick: 0.147 },
    )
    for (const u of [a, b]) studioSeam(p, (t) => shell(u, knTau * t, 0.206), 32, 0.112, 'brass', gilt)
  }
  p.use('brass', gilt).ball(...point(1), 0.621, 1.342, 0.84, 16, 9)
  p.use('bone', rich ? 0x403225 : 0x90613c)
  p.loft(
    [
      [3, 2.72, 1.314],
      [4.979, 2.36, 1.24],
      [6.63, 1.308, 1.084, 0.994, 0.16],
      [9.732, 1.148, 0.934, 0.92, 0.248],
      [11.63, 2.446, 1.259, 1.331, 0.42],
      [12.666, 3.04, 1.43, 1.461, 0.407],
      [13.393, 2.726, 1.394, 1.439, 0.458],
    ],
    { seg: 24, cap: 'bt', smooth: 3 },
  )
  for (const [y, w, r, d] of [
    [3.746, 2.834, 1.513, 0],
    [4.716, 2.689, 1.412, 0.03],
    [6.614, 1.421, 1.16, 0.17],
    [10.66, 1.824, 1.153, 0.393],
    [12.74, 3.172, 1.479, 0.414],
  ]) {
    studioFitting(p, y, 0.554, w, r, gilt, 'brass', d)
  }
  for (const k of xe) {
    p.at(0, 0, 0, 0, k < 0 ? Math.PI : 0, 0, () => {
      studioRivet(p, [0, 8.392, k > 0 ? 1.229 : 0.764], 0.411, gilt)
      for (const j of xe) studioRivet(p, [j * 1.37, 11.944, k > 0 ? 1.544 : 0.702], 0.307, gilt)
      studioRivet(p, [0, 4.191, 1.536], 0.656, gilt)
      p.use('lacquer', rich ? 0x316953 : 0x7a2416).ball(0, 4.197, 2.002, 0.439, 0.411, 0.391, 14, 8)
    })
  }
}
function studioArcheryGuard(p) {
  const at = (s, t, d = 0) => {
    const a = knTau * s,
      u = 1.284 + 0.592 * t
    return knLimbPoint(1, false, u, a, 2.161 - 0.276 * t + 0.09 * Math.sin(3 * a) + d)
  }
  p.on(knArmBone(1))
  p.use('leather', 0x78482a)
  p.grid(
    39,
    10,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = at(s, t)
      o.shade = 0.667 + 0.19 * Math.sin(t * Math.PI) + 0.171 * Math.sin(s * knTau) ** 2
    },
    { flip: true, thick: 0.49 },
  )
  for (const t of [0.118, 0.84]) {
    p.use('leather', 0x432b1c)
    p.grid(
      35,
      3,
      (s, u, o) => {
        ;[o.x, o.y, o.z] = at(s, t + (u - 0.5) * 0.125, 0.263)
      },
      { flip: true, thick: 0.216 },
    )
    for (const k of xe) studioStitch(p, (s) => at(s, t + k * 0.044, 0.289), 42, 0.065, 0xb28f5c)
    p.at(...at(0.25, t, 0.49), 0, Math.PI * 0.5, 0.247, () => studioFrame(p, 1.66, 1.162, 0.203, 0xae874e))
    for (const u of [0.118, 0.376]) studioRivet(p, at(u, t, 0.364), 0.247, 0xac8549)
  }
  for (const t of [0.008, 0.991]) studioSeam(p, (s) => at(s, t, 0.021), 42, 0.173, 'leather', 0x38251e)
  for (const j of xe) {
    const path = (t) => at(0.165 + j * 0.046, 0.239 + 0.486 * t, 0.129)
    studioSeam(p, path, 15, 0.148, 'leather', 0x4f2d1c)
    for (let i = 0; i < 5; i++) {
      const u = 0.233 + 0.121 * i
      studioRivet(p, at(0.165 + j * 0.046, u, 0.134), 0.255, 0xb08444)
      if (i < 4)
        studioSeam(
          p,
          (t) => at(0.165 + j * (t - 0.5) * 0.092, u + 0.121 * t, 0.236 + 0.088 * j * Math.sin(t * Math.PI)),
          7,
          0.116,
          'linen',
          0xc09763,
        )
    }
  }
}
function studioBuckler(p, hex) {
  const at = (r, a, d = 0) => [13.4 * r * Math.sin(a), 13.4 * r * Math.cos(a), 4.4 - 3.2 * r * r + d]
  p.use('steel', hex)
  p.grid(
    52,
    11,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = at(0.017 + t * 0.983, s * knTau)
    },
    { thick: 0.693 },
  )
  p.use('wool', 1, 1)
  p.grid(52, 4, (s, t, o) => {
    ;[o.x, o.y, o.z] = at(0.627 + 0.234 * t, s * knTau, 0.125)
  })
  for (const r of [0.461, 0.626, 0.857, 0.983]) {
    studioSeam(
      p,
      (s) => at(r, s * knTau, 0.136),
      60,
      r > 0.94 ? 0.439 : 0.125,
      r === 0.461 ? 'brass' : 'steel',
      r === 0.461 ? 0xb08953 : 0x676762,
    )
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * knTau) / 12
    studioRivet(p, at(0.925, a, 0.085), 0.308, 0xb99a61)
    if (i % 2 === 1) studioRivet(p, at(0.403, a, 0.137), 0.439, 0xc79d5c)
  }
  p.use('steel', 0x65666b).ball(0, 0, 4.217, 4.646, 4.656, 3.338, 26, 13)
  studioSeam(p, (t) => at(0.343, knTau * t, 0.419), 42, 0.159, 'brass', 0xb29253)
  p.use('leather', 0x41291c).tube(
    [
      [-6.681, 1.303, 2.38],
      [-4.751, 1.018, 0.147],
      [4.719, 0.924, 0.124],
      [6.411, 0.993, 2.558],
    ],
    0.673,
    { seg: 10, smooth: 3 },
  )
}
function studioGorget(p, hi, hex, trim, mat) {
  p.on((x, y) => [2, 3, knSmooth(150, 158, y)])
  const rows = [
    [142.5, 14.5, 13.6, 12.5, -0.6],
    [146.5, 11.4, 11, 11, -0.6],
    [150, 9.4, 9.6, 9.6, -0.4],
    [hi, 8.6, 9.6, 9, 0.2],
  ]
  p.use(mat, hex)
  p.loft(rows, { seg: 40, smooth: 4, thick: 0.54 })
  const at = (a, t, d = 0) => {
    const [y, x, f, b, z] = studioFollow(rows, t)
    return [(x + d) * Math.sin(a), y, z + ((Math.cos(a) > 0 ? f : b) + d) * Math.cos(a)]
  }
  for (const t of [0.031, 0.127, 0.587, 0.948])
    studioSeam(
      p,
      (s) => at(knTau * s, t, 0.091),
      46,
      t === 0.031 ? 0.366 : 0.153,
      trim ? 'brass' : 'steel',
      trim || 0x858482,
    )
  for (let i = 0; i < 14; i++) studioRivet(p, at(((i + 0.5) * knTau) / 14, 0.242, 0.106), 0.264, trim || 0x908467)
  for (const k of xe) studioSeam(p, (t) => at(k * 1.152, 0.041 + 0.919 * t, 0.18), 18, 0.179, 'steel', 0x736d5b)
}
function studioHorn(p, off, trim) {
  p.on(knB.hips, knB.thighR, 0.4)
  const x = off * 0.8
  const path = [
    [-16.8 - x, 98.2, 4.56],
    [-18.4 - x, 94.6, 5.82],
    [-20 - x, 89, 9],
    [-18.74 - x, 82, 13.4],
    [-15.3 - x, 78.44, 16.31],
    [-13 - x * 0.75, 77, 18],
  ]
  const r = [2.937, 2.824, 2.487, 1.826, 1.07, 0.442]
  p.use('bone', 0xd8c69d).tube(path, r, { seg: 20, smooth: 4 })
  for (const [a, b, r] of [
    [0, 0.081, 3.21],
    [0.096, 0.132, 3.15],
    [0.312, 0.356, 2.928],
    [0.751, 0.788, 1.56],
    [0.906, 1, 0.974],
  ]) {
    const f = (t) => studioFollow(path, t)
    p.use('brass', trim)
    p.tube([f(a), f(b)], [r, r * (b === 1 ? 0.63 : 0.973)], { seg: 28 })
    p.use('leather', 0x654124).tube([f(knMix(a, b, 0.46)), f(knMix(a, b, 0.62))], r * (b === 1 ? 0.861 : 1.014), {
      seg: 28,
    })
  }
  p.use('leather', 0x432b1c).tube(
    [
      path[1],
      [-17.6 - x, 100, 5.058],
      [-16.12 - x, 105.78, 4.4],
      [-14.664 - x, 106.08, 4.991],
      [-15.887 - x, 99.561, 8.834],
      path[2],
    ],
    [[1.023, 0.333]],
    { seg: 9, smooth: 3 },
  )
}

// The worker's apron is gathered at the top and mended at the knee. The
// pocket, darning and folded hem follow the very same folds as the linen.
function studioApron(p, hex) {
  const at = (s, t, d = 0) => {
    const a = (s - 0.5) * 1.5,
      u = 1 - t,
      fold = 0.723 * Math.sin(28 * s + 1.746 * t) + 0.518 * Math.cos(49 * s + 2.913 * t) + 0.165 * Math.sin(71 * s)
    const lift = d + fold * (0.47 + 1.083 * u)
    return [
      Math.sin(a) * (18.624 + 13.554 * u + lift),
      30 + t * 72 + u * (0.832 * Math.sin(s * 10) + 0.591 * Math.cos(19 * s)),
      Math.cos(a) * (15.494 + 14.121 * u + lift) + 1.461,
    ]
  }
  p.on(knB.front).use('linen', hex)
  p.grid(
    58,
    29,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = at(s, t)
      o.shade = 0.861 + 0.133 * knStep(0.032, 0.524, t) + 0.044 * Math.sin(33 * s + t * 3.443)
    },
    { thick: 0.42 },
  )
  for (const t of [0.008, 0.027, 0.963]) {
    studioSeam(p, (s) => at(s, t, 0.071), 47, t > 0.128 ? 0.171 : 0.145, 'linen', 0x9f815c)
    studioStitch(p, (s) => at(s, t + 0.008, 0.087), 74, 0.069, 0xdfc9a0)
  }
  for (const s of [0.008, 0.993]) {
    studioSeam(p, (t) => at(s, t, 0.06), 37, 0.156, 'linen', 0xa18967)
    studioStitch(p, (t) => at(s < 0.5 ? s + 0.017 : s - 0.018, t, 0.081), 83, 0.063, 0xd9c296)
  }
  function patch(a, h, w, b, pocket) {
    const point = (s, t, r = 0) =>
      at(
        a + s * w + 0.013 * t,
        h + t * b - 0.003 * Math.cos(12 * s),
        0.154 + r + (pocket ? 0.61 * t + 0.442 * t * Math.sin(s * Math.PI) : 0),
      )
    p.use('linen', pocket ? 0x977757 : 0xab9572)
    p.grid(
      18,
      9,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = point(s, t)
        o.shade = 0.837 + 0.183 * t
      },
      { thick: 0.199 },
    )
    for (const x of [0.028, 0.964]) {
      studioStitch(p, (s) => point(s, x, 0.077), 14, 0.062, 0x775a39)
      studioStitch(p, (t) => point(x, t, 0.074), 14, 0.062, 0x866848)
    }
    if (pocket) {
      studioSeam(p, (s) => point(s, 0.993, 0.126), 18, 0.172, 'linen', 0xd1b68c)
      studioSeam(p, (s) => point(0.725, s, 0.084), 15, 0.096, 'linen', 0x756446)
    } else
      for (let i = 0; i < 6; i++)
        studioSeam(
          p,
          (t) => point(0.074 + 0.052 * i + 0.008 * t, 0.032 * t - 0.027, 0.112),
          3,
          0.059,
          'linen',
          0x6b5636,
        )
  }
  patch(0.113, 0.625, 0.361, 0.176, true)
  patch(0.642, 0.247, 0.208, 0.132, false)
}
function studioBagClasp(p, hex) {
  p.use('leather', hex)
  p.loft(
    [
      [-13.43, 2.44, 1.22, 0.821],
      [-12, 4.576, 2.49, 1.237],
      [-7.3, 5.29, 3.111, 1.234],
      [-2.18, 4.117, 2.196, 1.061],
      [1.6, 3.24, 1.462, 0.857],
    ],
    { seg: 28, smooth: 3, cap: 'bt', fold: (a) => Math.sin(a * 6) * 0.16 },
  )
  const at = (s, t, d = 0) => {
    const a = s * 1.138
    return [
      4.832 * Math.sin(a),
      1.56 - t * (9.721 - s * s * 2.343),
      1.754 + 2.334 * Math.sin(1.294 * t) - s * s * 0.81 + d,
    ]
  }
  p.use('leather', 0x4e3020)
  p.grid(
    24,
    14,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = at(s * 2 - 1, t)
    },
    { flip: true, thick: 0.427 },
  )
  for (const k of xe) {
    studioStitch(p, (u) => at(k * 0.875, 0.078 + 0.869 * u, 0.068), 12, 0.076, 0xd3ad71)
    p.use('leather', 0x603c28).tube(
      [
        [k * 1.52, 0.641, 1.296],
        [k * 1.52, 3.443, 0.912],
        [k * 1.59, 3.963, -0.963],
        [k * 1.593, -0.768, -2.207],
      ],
      [[0.687, 0.248]],
      { seg: 9, smooth: 3 },
    )
  }
  studioSeam(p, (u) => at(2 * u - 1, 0.976, 0.031), 31, 0.153, 'leather', 0x301f1a)
  studioStitch(p, (u) => at(1.86 * u - 0.93, 0.917, 0.062), 17, 0.073, 0xc3935c)
  p.use('leather', 0x744826).tube(
    [
      [0, -4.267, 3.674],
      [0, -7.416, 4.133],
      [0, -9.761, 3.162],
      [0, -11.611, 2.966],
    ],
    [[0.991, 0.269]],
    { seg: 11, smooth: 2 },
  )
  p.at(0, -7.072, 4.296, 0, 0, 0, () => studioFrame(p, 1.281, 1.603, 0.216, 0xa6844b))
  studioRivet(p, [0, -4.337, 3.983], 0.359, 0xa47f48)
}
