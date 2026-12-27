// Small fittings for the plate carrier and the packs. These are also
// visible on the isolated rig, so close the sides and return the webbing.
function studioWebClip(p, w, h) {
  p.use('bone', 0x24292a)
  p.box(0, 0.061 * h, 0, w * 0.91, h * 0.69, 0.741)
  for (const k of xe) {
    p.box(0, k * h * 0.41, 0.043, w * 0.89, h * 0.133, 0.541)
    p.box(k * w * 0.48, 0, 0.04, w * 0.099, h * 0.824, 0.596)
    p.use('bone', 0x4c5251)
    p.box(k * w * 0.419, h * 0.061, 0.361, 0.172 * w, 0.322 * h, 0.269)
    p.use('bone', 0x24292a)
    p.box(k * w * 0.31, h * 0.045, 0.348, 0.072 * w, 0.374 * h, 0.175)
  }
  p.use('bone', 0x494e4c)
  p.box(0, 0.075 * h, 0.44, 0.427 * w, 0.361 * h, 0.245)
  for (const i of [-1, 0, 1])
    p.use('bone', 0x2a3030).box(0, 0.103 * h * i + 0.065 * h, 0.583, 0.301 * w, 0.044 * h, 0.068)
}
function studioPouch(p, w, h, d, kind) {
  const seam = 0xb1a076
  if (kind === 'mag') {
    for (const t of [-0.3, -0.06]) {
      for (const k of xe)
        studioStitch(p, (u) => [w * 0.93 * (u - 0.5), h * (t + k * 0.047), d * 0.55 + 0.273], 10, 0.052, seam)
    }
    p.use('linen', 0x665b3f).box(0, h * 0.384, d * 0.56, w * 0.232, h * 0.22, 0.31)
    for (const i of [-1, 0, 1])
      p.use('linen', 0x9a8a61).box(0, h * (0.393 + 0.044 * i), d * 0.56 + 0.172, w * 0.174, 0.153, 0.062)
    return
  }
  if (kind === 'bag') {
    for (const k of xe)
      studioSeam(
        p,
        (t) => [w * k * (0.406 + 0.044 * Math.sin(t * Math.PI)), h * (t - 0.5) * 0.82, d * 0.394],
        16,
        0.112,
        'linen',
        0x5a533d,
      )
    return
  }
  const flap = (s, t) => [w * 0.52 * s, h * (0.125 + 0.264 * t), d * (0.605 - 0.033 * t - 0.063 * s ** 6)]
  for (const k of xe) {
    studioStitch(p, (s) => flap(0.91 - 1.82 * s, k < 0 ? 0 : 1), 13, 0.049, seam)
    studioSeam(p, (t) => flap(0.934 * k, t), 9, 0.096, 'linen', 0x514b38)
    studioStitch(p, (t) => [w * 0.382 * k, h * (-0.413 + 0.462 * t), d * 0.504], 9, 0.047, seam)
  }
  if (kind !== 'med')
    for (const k of xe)
      studioStitch(p, (t) => [0.065 * w * k, h * (t * 0.35 - 0.311), d * 0.6 + 0.252], 10, 0.058, 0xc6b07c)
}
function studioCarrier(p, role) {
  if (role === 'rocket') studioCradle(p)
  p.on(knTorsoBone)
  const edge = 0x867959
  // Top and bottom seams, edge binding and box tacks at the row ends.
  for (const front of [true, false]) {
    const a = front ? 0 : Math.PI
    const place = (s, y, r = 4.637) => rsOnBody(a + (front ? 0.81 : 0.887) * s, y, r)
    for (const k of xe) {
      studioSeam(p, (t) => place(k, 110 + 21 * t), 26, 0.164, 'linen', 0x514930)
      studioStitch(p, (t) => place(0.953 * k, 110 + 21 * t), 30, 0.067, edge)
    }
    const Y = front ? [124, 127.99, 132] : [112.52, 117.07, 121.69, 126.34, 130.932]
    for (const y of Y) {
      for (const k of xe) studioStitch(p, (t) => place((2 * t - 1) * 0.866, y + 0.632 * k, 5.152), 34, 0.05, 0xb0a076)
      for (let j = 0; j < 8; j++)
        studioSeam(p, (t) => place((j - 3.5) * 0.229, y + (t - 0.5) * 1.782, 5.116), 3, 0.066, 'linen', 0x564d3a)
    }
  }
  // Small individual issue marks. These follow the curved chest panel,
  // with distinct thread designs for the six equipment configurations.
  const rank = (s, t, d = 0.0) => rsOnBody(0.285 * s, 137.11 + 1.19 * t, 5.544 + d)
  for (const k of xe) studioStitch(p, (t) => rank(2 * t - 1, k), 17, 0.054, 0xc7b587)
  p.use('linen', 0xcab781)
  if (role === 'radio') {
    p.at(...rank(0, 0, 0.16), 0, 0, 0, () =>
      p.slab(
        [
          [0.39, 1.01],
          [-0.772, 0.12],
          [-0.164, 0.07],
          [-0.524, -0.982],
          [0.82, 0.187],
          [0.103, 0.141],
        ],
        0,
        0.131,
      ),
    )
  } else {
    const count = { leader: 3, rifle: 1, gunner: 2, marksman: 4, rocket: 2 }[role] || 1
    for (let j = 0; j < count; j++) {
      const a = (j - 0.5 * (count - 1)) * 0.379
      if (role === 'leader' || role === 'rifle')
        for (const k of xe)
          studioSeam(p, (t) => rank(a + 0.141 * t * k, 0.57 - t * 0.849, 0.145), 4, 0.164, 'linen', 0xd5c496)
      else
        studioSeam(
          p,
          (t) => rank(a + (role === 'rocket' ? 0.103 * t : 0), -0.476 + 1.027 * t, 0.109),
          5,
          0.157,
          'linen',
          0xd2b883,
        )
    }
  }
}
function studioFieldPack(p, y0, y1, w, d, z, flap) {
  const h = y1 - y0,
    back = z - d,
    band = y1 - h * (flap ? 0.36 : 0.24)
  p.on(2)
  for (const k of xe) {
    // Stitch the vertical compression straps and turn a pair of ends out.
    for (const side of xe)
      studioStitch(
        p,
        (t) => [k * w * 0.5 + side * 0.729, y0 + h * (0.427 + 0.412 * t), back - 1.899],
        22,
        0.064,
        0xd8c796,
      )
    p.at(k * w * 0.5, band - 2.04, back - 2.45, 0, Math.PI, -k * 0.08, () => {
      p.use('linen', rsPot.web).box(0, -1.73, 0, 1.773, 4.181, 0.376)
      for (const j of xe) studioStitch(p, (u) => [j * 0.69, -1.21 - u * 2.271, 0.201], 5, 0.053, 0xb4a577)
      p.use('linen', rsPot.dark).box(0, -3.483, 0.101, 1.768, 0.49, 0.396)
    })
    for (const t of [0.3, 0.64]) {
      const path = (q) => [k * (w + 0.514), y0 + t * h + 0.646, z + d * (q - 0.5) * 1.552]
      studioStitch(p, path, 15, 0.066, 0xafa17d)
    }
  }
  // Bound, softly bowed lower edge of the lid.
  const lower = (s, v) => {
    const x = (s - 0.5) * 1.898
    const b = Math.pow(1 - Math.abs(x) ** 3.6, 1 / 3.6)
    return [x * (w + 0.73), band + 0.841 * v, z - (d + 1.56) * b + 0.121 * v]
  }
  studioSeam(p, (s) => lower(s, 0.145), 38, 0.144, 'linen', 0x383c30)
  studioStitch(p, (s) => lower(s, 0.652), 41, 0.071, 0xb5a780)
  const zip = (u, q = 0) => {
    const v = Math.sin(u * Math.PI)
    return [w * (u - 0.5) * 1.23, y0 + h * (0.351 + 0.085 * (1 - (u * 2 - 1) ** 6)) + q, back - 3.897 - 0.582 * v]
  }
  studioSeam(p, (u) => zip(u), 39, 0.307, 'bone', 0x262821)
  for (const k of xe) studioStitch(p, (u) => zip(u, 0.545 * k), 32, 0.069, 0xb8a579)
  for (let j = 0; j < 32; j++) {
    p.use('steel', j % 2 ? 0x5b5c4e : 0x7a7769)
    const [x, y, b] = zip(j / 32)
    p.box(x, y, b - 0.298, 0.194, 0.337, 0.118)
  }
  const a = zip(0.346)
  p.at(...a, 0, Math.PI, -0.304, () => {
    p.use('steel', 0x898574).box(0, 0, 0.549, 1.272, 0.914, 0.513)
    studioSeam(
      p,
      (t) => [0.371 * Math.sin(t * knTau), -1.271 + 1.116 * Math.cos(t * knTau), 0.886],
      21,
      0.108,
      'steel',
      0x8a876f,
    )
    p.use('linen', 0x473f2e).tube(
      [
        [0, -1.994, 0.882],
        [0.43, -2.64, 0.949],
        [0.417, -4.036, 1.037],
      ],
      [[0.289, 0.192]],
      { seg: 6 },
    )
  })
  for (const t of [0.18, 0.29]) {
    for (const k of xe)
      studioStitch(p, (u) => [w * 1.22 * (u - 0.5), y0 + h * t + 0.801 + k * 0.593, back - 4.813], 27, 0.058, 0xc6b68a)
    for (let j = 1; j < 4; j++)
      p.use('linen', 0x534c39).box((j - 2) * w * 0.304, y0 + h * t + 0.835, back - 4.721, 0.17, 1.718, 0.15)
  }
  // The canteen and its tether are seated in the side pocket.
  const mid = w + 1.6
  p.at(mid, y0 + h * 0.5, z, 0, 0, 0, () => {
    studioFitting(p, 0.35, 1.346, 1.52, 1.52, 0x323934, 'bone')
    for (let j = 0; j < 16; j++) {
      const a = (knTau * j) / 16
      p.use('bone', 0x4d5145).box(1.471 * Math.sin(a), 0.35, 1.471 * Math.cos(a), 0.157, 0.948, 0.164)
    }
    studioSeam(
      p,
      (t) => [1.37 + 1.152 * Math.sin(t * Math.PI), 0.544 - 4.111 * t, -0.812],
      12,
      0.121,
      'linen',
      0x6d6b56,
    )
  })
  const base = y1 - h * 0.135
  p.at(0, base, back - (flap ? 1.303 : 1.427), 0, Math.PI, 0, () => {
    p.use('linen', 0x3f4036).box(0, 0, 0, 6.619, 3.153, 0.297)
    p.use('wool', 0.802, 0.9).box(0, 0, 0.191, 5.973, 2.717, 0.122)
    for (const k of xe) {
      studioStitch(p, (t) => [(t - 0.5) * 5.634, k * 1.211, 0.294], 13, 0.048, 0xb3a37e)
      studioSeam(p, (t) => [k * (0.76 + t * 1.267), -0.527 + t * 1.07, 0.283], 5, 0.184, 'linen', 0xceb783)
    }
    if (flap) p.use('linen', 0xceb783).box(0, 0, 0.31, 0.413, 1.461, 0.259)
  })
}
function studioRadio(p, c) {
  p.on(2)
  for (const k of xe) {
    for (const side of xe)
      studioStitch(p, (t) => [k * 9.5 + side * 0.887, 103.51 + 24.15 * t, -31.559], 32, 0.074, 0xb2aa7f)
    for (const side of xe)
      studioStitch(
        p,
        (t) => [k * 9.5 + 0.801 * side, 129.3 + 17.855 * t, -32.672 - 0.687 * Math.sin(t * Math.PI)],
        24,
        0.057,
        0xb4a77c,
      )
    for (const y of [105.68, 115.57, 126.51]) {
      p.use('steel', 0x444d45).box(k * 15.173, y, -29.043, 2.64, 1.244, 2.016)
      studioRivet(p, [k * 15.22, y, -30.122], 0.397, 0x797c6c, 'steel')
    }
  }
  for (const [x, r] of [
    [-7.4, 1.81],
    [-2.6, 1.41],
    [2.6, 1.33],
    [8.55, 1.568],
  ]) {
    p.at(x, 152.69, -21.25, 0, 0, 0, () => {
      studioLensRing(p, 0, 0, r, 2.151, 15, 0x444941)
      studioFitting(p, -1.132, 0.372, r + 0.161, r + 0.156, 0x71756d, 'steel')
      if (x < 0) p.use('bone', 0xd9c48f).box(0, 1.569, -0.152, 0.158, 0.149, 1.421)
    })
  }
  p.at(0, 130.915, -30.721, 0, Math.PI, 0, () => {
    p.use('bone', 0x333832).box(0, 0, 0, 12.394, 6.688, 1.491)
    p.use('steel', 0x626354).box(0, 0, 0.718, 11.995, 6.08, 0.286)
    for (const k of xe) for (const j of xe) studioRivet(p, [k * 5.451, j * 2.411, 0.891], 0.222, 0xb4ab88, 'steel')
    // Cooling grille with a stamped, weathered inventory patch alongside.
    for (let j = 0; j < 6; j++) {
      p.use('bone', 0x22251e).box(-2.067, 1.873 - j * 0.714, 1, 5.641, 0.401, 0.228)
      p.use('steel', 0x888775).box(-2.067, 2.014 - j * 0.714, 1.127, 5.891, 0.124, 0.172)
    }
    p.use('bone', 0x30352e).box(3.038, 0, 0.974, 3.664, 4.21, 0.321)
    p.use('linen', 0xc7bd94).box(3.041, 0, 1.174, 3.111, 3.41, 0.157)
    for (let j = 0; j < 8; j++)
      p.use('bone', 0x403f35).box(1.91 + j * 0.317, 0.42, 1.26, 0.071 * (1 + (j % 3)), 1.746, 0.073)
    for (const k of xe) p.use('bone', 0x545346).box(3.018, -1.012 + 0.203 * k, 1.247, 2.442, 0.147, 0.094)
  })
  const coil = (t) => [
    8.54 + 0.111 * t + 1.186 * Math.cos(knTau * t * 7),
    156.26 + 7.591 * t,
    -21.41 - 0.423 * t + 1.186 * Math.sin(knTau * t * 7),
  ]
  studioSeam(p, coil, 88, 0.154, 'bone', 0x484c42)
  p.on(24)
  for (const y of [-7.6, 8.4]) {
    p.at(c[0], c[1] + y, c[2] + 2.562, 0, 0, 0, () => {
      for (let i = -2; i <= 2; i++) p.use('bone', 0x494e4d).box(0, 0.476 * i, 0.106, 2.888, 0.223, 0.214)
      p.use('bone', 0x737666).box(0, 1.471, 0.141, 2.15, 0.175, 0.064)
    })
  }
}

function studioHolster(p) {
  p.on(14)
  p.at(-20.5, 77, 4.4, 0, 0.3, 0.02, () => {
    const at = (q, t, d = 0) => {
      const a = q * (1.43 - 0.22 * (1 - t))
      const s = (v) => Math.sign(v) * Math.abs(v) ** 0.625
      return [
        -(1.772 + 0.337 * t + d) * s(Math.cos(a)),
        knMix(-8.574, 8.63, t),
        (2.49 + 0.84 * t + d) * s(Math.sin(a)) + 0.261 * (1 - t),
      ]
    }
    for (const k of xe) {
      studioSeam(p, (u) => at(k, u, 0.054), 21, 0.145, 'leather', 0x2c2116)
      studioStitch(p, (u) => at(k * 0.818, u, 0.087), 24, 0.064, 0xa58a65)
      for (const t of [0.125, 0.55, 0.889]) studioRivet(p, at(k * 0.627, t, 0.086), 0.319, 0x7f735d, 'steel')
    }
    for (const t of [0.073, 0.986]) studioSeam(p, (u) => at(2 * u - 1, t, 0.053), 23, 0.157, 'leather', 0x7f6542)
    p.at(-1.986, -0.39, 0.105, 0, -Math.PI / 2, 0.056, () => {
      p.use('leather', 0x3b2c20).box(0, 0.75, 0, 2.731, 9.376, 0.733)
      for (const k of xe) studioStitch(p, (t) => [0.909 * k, t * 7.729 - 3.161, 0.407], 12, 0.063, 0xb6986a)
      p.at(0, 1.147, 0.481, 0, 0, 0, () => studioWebClip(p, 3.036, 3.622))
    })
  })
  p.on((x, y) => [0, 14, knSmooth(rfSkin.hem[0], rfSkin.hem[1], y)])
  for (const k of xe)
    studioStitch(p, (t) => [-19.023 - t * 1.815, 101 - t * 16.54, 3.42 + t + k * 1.456], 24, 0.067, 0xa19167)
}
function studioGlasses(p) {
  p.on(2)
  for (const k of xe) {
    p.at(k * 3.2, 128.6, 20.643, -0.112, 0, 0.063 * k, () => {
      studioLensRing(p, 0.864, 0, 2.793, 1.41, 20)
      studioLensRing(p, 7.82, 0, 1.978, 1.711, 17)
      studioObjective(p, -0.104, 0, 2.071, false)
    })
    for (const j of xe)
      studioStitch(
        p,
        (t) => [k * (3.352 + 3.068 * t) + 0.493 * j, 137.26 + 8.644 * t, 19.319 - 4.36 * t],
        13,
        0.064,
        0xc3a77d,
      )
  }
  p.use('steel', 0x50534e).tube(
    [
      [0, 131.849, 20.493],
      [0, 137.11, 20.32],
    ],
    1.05,
    { seg: 16 },
  )
  studioLensRing(p, 136, 20.373, 1.282, 1.821, 16)
}
function studioLink(p) {
  p.use('brass', 0xbb964f)
  p.tube(
    [
      [0, -3.23, 0],
      [0, -2.992, 0],
      [0, 1.25, 0],
      [0, 1.71, 0],
      [0, 1.996, 0],
    ],
    [0.548, 0.699, 0.645, 0.45, 0.45],
    { seg: 12 },
  )
  p.use('brass', 0x965534).tube(
    [
      [0, 1.884, 0],
      [0, 2.446, 0],
      [0, 3.7, 0],
    ],
    [0.425, 0.381, 0.058],
    { seg: 11 },
  )
  studioFitting(p, -2.829, 0.259, 0.72, 0.72, 0x87653a, 'brass', 0, 12)
  for (const y of [-1.34, 0.84]) studioFitting(p, y, 0.651, 0.774, 0.774, 0x393a36, 'steel', 0, 12)
  p.use('steel', 0x4e5253).box(-0.393, -0.254, -0.426, 1.473, 2.732, 0.476)
}
function studioBeltPocket(p) {
  p.use('linen', 0x978351)
  p.loft(
    [
      [-3.314, 2.313, 0.934],
      [-2.635, 2.773, 1.32],
      [2.449, 2.741, 1.274],
      [3.171, 2.261, 1.027],
    ],
    { seg: 18, square: 4, cap: 'bt' },
  )
  p.use('linen', 0xb69d6a)
  p.loft(
    [
      [0.093, 2.618, 1.514],
      [0.651, 2.837, 1.592],
      [2.972, 2.781, 1.574],
      [3.413, 2.369, 1.004],
    ],
    { seg: 18, square: 4, cap: 'bt' },
  )
  studioStitch(p, (t) => [4.993 * (t - 0.5), 0.448, 1.591 - 0.282 * (2 * t - 1) ** 4], 10, 0.064, 0xf0d9a1)
  p.use('linen', 0x665b42).box(0.024, 0.115, 1.592, 1.336, 3.67, 0.252)
  studioRivet(p, [0, 0.53, 1.787], 0.46, 0x636057, 'steel')
  for (const k of xe) studioStitch(p, (t) => [k * 2.137, -2.664 + 2.514 * t, 1.313], 6, 0.071, 0xc3a873)
}

function studioBag(p) {
  // Sit outside the compact pack. Its bottom buckle must stay above
  // the zip. Put the handle, straps and fasteners on one cylinder.
  p.on(2)
  p.at(0.7, 122, -32.683, 0.011, 0, -0.584, () => {
    p.use('linen', 0xa69868)
    p.loft(
      [
        [-38.3, 2.9],
        [-37.6, 3.92],
        [-35.62, 4.411],
        [-16, 4.34],
        [1, 4.53],
        [24.1, 4.31],
        [34.74, 4.026],
        [36.78, 2.4],
      ],
      { seg: 29, cap: 'bt', smooth: 2, fold: (a, t) => 0.102 * Math.sin(a * 5 + 12 * t) },
    )
    studioFitting(p, 32.176, 8.63, 4.631, 4.638, 0x4e4833, 'leather')
    p.use('leather', 0x403822)
    p.loft(
      [
        [35.91, 4.64],
        [37.312, 3.779],
        [37.876, 2.699],
      ],
      { cap: 't', seg: 24, smooth: 2 },
    )
    const at = (a, y, r) => [r * Math.sin(a), y, -r * Math.cos(a)]
    for (const y of [-33, -22, 1.3, 23.04, 28.1]) {
      studioFitting(p, y, 2.503, 4.719, 4.72, 0x413723, 'leather')
      for (const j of xe) studioStitch(p, (t) => at(t * knTau, y + j * 0.858, 4.762), 31, 0.058, 0xb6996b)
      if (y < -30 || y > 26) continue
      p.at(...at(0.673, y, 4.901), 0, Math.PI - 0.673, Math.PI * 0.5, () => studioWebClip(p, 2.92, 3.291))
    }
    const lift = (t) => 0.27 * Math.sin(t * Math.PI) + 4.497
    studioSeam(p, (t) => at(-0.41, knMix(-32, 28, t), lift(t)), 47, 0.19, 'linen', 0x3b3527)
    for (const j of xe) studioStitch(p, (t) => at(-0.41 + j * 0.133, knMix(-32, 28, t), lift(t)), 59, 0.068, 0xc5b48a)
    p.use('linen', 0x473e2b).tube(
      [
        [0, -12.47, -4.534],
        [0, -10.47, -6.057],
        [0, -7.73, -6.564],
        [0, 5.61, -6.324],
        [0, 7.541, -4.471],
      ],
      [[1.065, 0.413]],
      { seg: 10, smooth: 3 },
    )
    for (const k of xe) {
      studioStitch(p, (t) => [k * 0.744, -8.015 + 13.46 * t, -6.967 + 0.19 * t], 16, 0.067, 0xbca475)
      const y = k === -1 ? -7.4 : 10.1
      const strap = (s, t) => {
        const a = (s - 0.5) * Math.PI * 1.148
        return [4.796 * Math.sin(a), y + 2.14 * (t - 0.5), -4.796 * Math.cos(a) + 5.313 * Math.abs(2 * s - 1) ** 12]
      }
      p.use('linen', 0x55513b).grid(
        28,
        2,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = strap(s, t)
        },
        { thick: 0.316, flip: true },
      )
      for (const h of [0.16, 0.83]) studioStitch(p, (s) => strap(s, h), 24, 0.063, 0xc2aa74)
    }
  })
}
// The folded tube is held clear of the spine by a padded cradle. Both
// saddles remain on the carrier when the wearer lifts it off the back.
function studioCradle(p) {
  p.on(2)
  p.at(-1.5, 124, -25, 0, 0, -0.643501, () => {
    p.use('linen', 0x444537)
    p.box(0, 0, 7.564, 8.19, 30.913, 3.774)
    for (const j of xe) {
      const y = 10.19 * j
      p.use('linen', 0x686343)
      p.box(0, y, 5.017, 9.63, 4.43, 1.942)
      const path = (t) => [
        (5.31 + 0.52 * Math.sin(Math.PI * t)) * Math.sin((2 * t - 1) * 1.602),
        y,
        (5.33 + 0.41 * Math.sin(Math.PI * t)) * Math.cos((2 * t - 1) * 1.602),
      ]
      p.use('linen', 0x575136).tube(studioPath(19, path), [[2.09, 0.416]], { up: [0, 0, 1], seg: 10, cap: 'bt' })
      for (const k of xe) {
        p.at(k * 5.43, y, 0.311, 0, k * 1.57, 0.024, () => studioWebClip(p, 2.662, 3.928))
      }
    }
  })
}
