// A continuous, adjustable chin strap. The host shares each helmet between
// faces, so its inner edge clears the widest of the squad's lower jaws.
function studioHarness(p) {
  const H = studioCut.portrait
  p.on(4)
  const c = 0x514634
  for (const k of xe) {
    const knots = [
      [k * 9.95, 167, 1.04],
      [k * 8.72, 162.18, 3.47],
      [k * 8.11, 158.82, 4.36],
      [k * 7.21, 156.1, 5.38],
      [k * 4.59, 154.04, 7.5],
      [k * 2.16, 152.85, 8.52],
      [0, 152.68, 8.54],
    ]
    const point = (s, u, b = 0) => {
      const [x, y, z] = studioFollow(knots, s),
        a = (1 - s) * 1.12
      return [x + k * (u * Math.cos(a) + b * Math.sin(a)), y + 0.71 * s * u, z - u * Math.sin(a) + b * Math.cos(a)]
    }
    p.use('linen', c)
    p.grid(
      H ? 24 : 6,
      H ? 4 : 1,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = point(s, (t - 0.5) * 1.44, 0.11 * Math.sin(t * Math.PI))
        q.shade = 0.63 + 0.35 * Math.sin(t * Math.PI)
        q.u = s * 21
        q.v = t * 1.46
      },
      { flip: k < 0, thick: H ? 0.33 : 0.23 },
    )
    p.use('leather', 0x3b362d)
    p.tube(
      [
        [k * 9.4, 167, -4.02],
        [k * 8.57, 161.54, -3.48],
        [k * 8.13, 157.43, -0.43],
        [k * 7.06, 155.77, 5.27],
      ],
      [[0.58, 0.29]],
      { seg: H ? 7 : 4 },
    )
    if (H) {
      for (const d of xe) {
        studioStitch(p, (s) => point(0.97 * s, 0.47 * d, 0.12), 32, 0.046, 0x9f916a)
      }
      p.at(k * 8.27, 158.74, 4.65, -0.17, k * 0.95, -k * 0.29, () => {
        p.use('bone', 0x262620)
        p.box(0, 0, 0, 1.78, 2.12, 0.63)
        p.use('linen', 0x63573d)
        p.box(0, 0, 0.34, 1.28, 1.27, 0.18)
        p.use('steel', 0x65665f)
        for (const d of xe) p.box(0, 0.78 * d, 0.34, 1.82, 0.22, 0.21)
      })
    }
  }
  if (H) {
    p.use('leather', 0x3e3326)
    p.tube(
      [
        [-3.48, 153.33, 8.12],
        [-1.41, 152.93, 8.83],
        [0, 152.84, 9.02],
        [1.41, 152.93, 8.83],
        [3.48, 153.33, 8.12],
      ],
      [
        [0.53, 0.54],
        [0.8, 0.44],
        [0.8, 0.46],
        [0.8, 0.44],
        [0.53, 0.54],
      ],
      { seg: 9, smooth: 2, up: [0, 1, 0] },
    )
  }
}

function studioFieldDress(p, look, role, rolled, scarf) {
  if (!studioCut.portrait) return
  if (look === 3 || scarf) studioKeffiyeh(p, look, role, scarf)
  for (const k of xe) {
    studioWebbing(p, k)
    studioSleeve(p, k, look, role, rolled)
    studioGlove(p, k)
    studioBoot(p, k)
  }
  if (rolled) studioWatch(p)
}
function studioKeffiyeh(p, look, role, scarf) {
  const dyer = look === 3 && role !== 'leader'
  const c = dyer ? 0.92 : role === 'leader' ? 0xb29663 : scarf
  const { sin, cos, PI } = Math
  p.on((x, y) => (y > 150 ? [2, 3, knSmooth(150, 157, y) * 0.8] : knTorsoBone(x, y)))
  // A long spiral fold with tension across the chest, broken by smaller pulls
  // at the back where the cloth is tucked under the webbing.
  const lay = (a, u, b = 0) => {
    const v = u * (1 - u)
    const fold =
      0.86 * sin(a * 1.6 + u * PI * 4.1 + 0.52 * cos(a * 2 - u * 3)) +
      0.32 * sin(a * 3.6 + u * PI * 8.5 + 2 * sin(a)) +
      0.19 * sin(a * 8 + u * PI * 3)
    const drag = Math.max(cos(a), 0)
    const y = 142.99 + 11.28 * u + (0.55 + 2 * v) * sin(a * 2 + 0.3 + u * 2.43) - 1.59 * drag * drag * (1 - u)
    const R = 8.33 + 7.03 * (1 - u ** 1.56) + 0.4 * sin(3 * a + 1.4) + fold * (0.54 + 1.45 * v) + b
    return [sin(a) * R, y, cos(a) * (R - 1.1 * Math.max(0, -cos(a))) - 0.47]
  }
  p.use('wool', c, dyer ? 0.92 : 0)
  p.grid(
    72,
    30,
    (s, u, q) => {
      const a = (s - 0.5) * knTau
      ;[q.x, q.y, q.z] = lay(a, u)
      const d = 0.014,
        h0 = lay(a, u - d),
        h1 = lay(a, u + d)
      q.shade = 0.9 + 0.26 * knClamp(((h0[0] - h1[0]) * sin(a) + (h0[2] - h1[2]) * cos(a)) * 2.4, -1, 1) - 0.1 * (1 - u)
      q.u = s * 81
      q.v = u * 15
    },
    { thick: 0.34 },
  )
  for (const u of [0.91, 0.981]) {
    studioSeam(p, (s) => lay((s - 0.5) * knTau, u, 0.085), 86, 0.095, 'linen', dyer ? 0.61 : 0x716249, dyer ? 0.9 : 0)
    studioStitch(p, (s) => lay((s - 0.5) * knTau, u - 0.017, 0.071), 136, 0.047, dyer ? 0xa9acb8 : 0xc8ae7f)
  }
  // Two or three faded tracer stitches, sewn into the weave.
  for (const u of [0.22, 0.3, 0.33]) {
    studioSeam(p, (s) => lay((s - 0.5) * knTau, u, 0.038), 80, 0.057, 'linen', dyer ? 1.06 : 0xc4ae80, dyer ? 0.83 : 0)
  }
}

function studioWebbing(p, k) {
  p.on(rsStrap)
  const knots = [
    [9.89, 150.48, 9.38],
    [10.4, 154.47, 3.43],
    [10.4, 154.47, -4.42],
    [10.01, 150.74, -11.06],
  ]
  const strap = (s, d) => {
    const [x, y, z] = studioFollow(knots, s)
    return [x * k + d, y, z]
  }
  for (const d of xe) {
    studioSeam(p, (s) => strap(s, 2.71 * d), 18, 0.127, 'leather', rsPot.dark)
    studioStitch(p, (s) => strap(s, 2.42 * d), 28, 0.068, 0xb2a581)
  }
  // Webbing returns through a metal keeper with a short tab below it.
  p.at(k * 9.56, 147.35, 12.34, -0.62, 0, -k * 0.047, () => {
    const dark = 0x292c27
    p.use('linen', rsPot.web)
    p.box(0, 0, 0.12, 4.84, 5.2, 0.78)
    for (const d of xe) {
      studioStitch(p, (s) => [1.95 * d, (s - 0.5) * 4.66, 0.555], 7, 0.066, 0xb0a278)
      studioSeam(p, (s) => [d * 2.54, (s - 0.5) * 2.87, 0.72], 4, 0.268, 'bone', dark)
      studioSeam(p, (s) => [(s - 0.5) * 5.06, d * 1.37, 0.72], 6, 0.295, 'bone', dark)
    }
    p.use('bone', dark)
    p.box(0, 0.1, 0.91, 5.49, 0.48, 0.49)
    p.use('steel', 0x928769)
    p.box(0, 0.25, 1.163, 3.61, 0.069, 0.03)
    p.use('linen', rsPot.edge)
    p.tube(
      [
        [0, 0.41, 0.54],
        [0, 0.17, 1.21],
        [0, -1.23, 1.34],
        [0, -2.27, 1.27],
      ],
      [[1.73, 0.23]],
      { seg: 8, up: [0, 0, 1] },
    )
    for (const u of [-1, 1]) studioStitch(p, (s) => [(s - 0.5) * 2.73, -1.72 + s * 0.64 * u, 1.578], 7, 0.058, 0x554b35)
  })
}
function studioSleeve(p, k, look, role, rolled) {
  p.on(knArmBone(k))
  const side = (k * Math.PI) / 2
  const offset = look === 3 ? 3.5 : 2.06
  const pt = (a, t, r = 0) => knLimbPoint(k, false, t, side + a, offset + r)
  // A shaped embroidered shield, with an inlaid chevron and a contrasting
  // double border. It is bound to the same shoulder blend as the sleeve.
  const badge = (u, v, z) => {
    const a = (u - 0.5) * 0.961 * (1 - 0.66 * knSmooth(0.63, 1, v))
    return pt(
      a,
      0.23 + 0.278 * v + 0.036 * (1 - Math.abs(2 * u - 1)) * knSmooth(0.47, 1, v),
      0.494 + z + 0.51 * knSmooth(0.399, 0.448, 0.23 + 0.278 * v) * (look === 3 ? 0 : 1),
    )
  }
  const ink = 0x2c302c,
    gold = 0xc4a871
  p.use('linen', ink)
  p.grid(
    14,
    12,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = badge(s, t, 0)
      q.shade = 0.71 + 0.27 * t + 0.11 * Math.sin(16 * s)
    },
    { flip: true, thick: 0.74 },
  )
  for (const a of [0, 1]) {
    studioSeam(p, (s) => badge(a, s, 0.025), 18, 0.136, 'linen', 0x847451)
    studioSeam(p, (s) => badge(s, a, 0.025), 16, 0.136, 'linen', 0x847451)
    studioStitch(p, (s) => badge(a ? 0.955 : 0.045, s, 0.073), 16, 0.046, gold)
  }
  const chevrons = role === 'leader' ? 3 : role === 'radio' ? 1 : 2
  for (let i = 0; i < chevrons; i++) {
    p.use('linen', i === 1 ? 0xaa905d : gold)
    p.grid(
      14,
      2,
      (u, v, q) => {
        const t = 0.164 + 0.184 * i + 0.202 * Math.abs(u - 0.5) * 2 + 0.102 * v
        ;[q.x, q.y, q.z] = badge(0.172 + 0.656 * u, t, 0.11)
        q.u = u * 5
        q.v = v
      },
      { flip: true, thick: 0.065 },
    )
  }
  if (role === 'radio') {
    for (const d of [-1, 0, 1])
      studioSeam(
        p,
        (s) => badge(0.5 + d * 0.16, 0.63 + (s - 0.5) * (0.36 - 0.13 * Math.abs(d)), 0.121),
        7,
        0.27,
        'linen',
        gold,
      )
  }
  if (look === 3) {
    for (const f of [0.558, 0.613]) {
      studioSeam(p, (s) => pt((s - 0.5) * knTau, f, 0.13), 36, 0.179, 'linen', 0.65, 0.97)
      studioStitch(p, (s) => pt((s - 0.5) * knTau, f - 0.014, 0.13), 66, 0.058, 0xb1aca2)
    }
  }
  if (rolled) {
    // Close the underside of the folded cloth over the elbow, down to skin.
    const band = [
      [1.739, -0.12],
      [1.732, 0.78],
      [1.74, 1.52],
      [1.757, 1.63],
      [1.85, 1.59],
      [1.888, 1.32],
      [1.907, 0.65],
      [1.95, 0.21],
      [2.002, 0.16],
    ]
    p.use('leather', 0x6e5133)
    p.grid(
      34,
      band.length - 1,
      (s, t, q) => {
        const [u, r] = band[Math.round(t * (band.length - 1))]
        ;[q.x, q.y, q.z] = knLimbPoint(k, false, u, s * knTau, r)
        q.shade = 0.7 + 0.26 * Math.sin(t * Math.PI)
      },
      { flip: true },
    )
    for (const [u, r] of [
      [1.745, 1.59],
      [1.872, 1.48],
    ]) {
      const at = (s, u, r) => knLimbPoint(k, false, u, s * knTau, r)
      studioSeam(p, (s) => at(s, u, r), 34, 0.099, 'leather', 0x433227)
      studioStitch(p, (s) => at(s, u + (u < 1.8 ? 0.011 : -0.011), r + 0.095), 41, 0.045, 0xbf9965)
    }
    const tab = (s, t, r = 0) => knLimbPoint(k, false, 1.765 + 0.081 * t, side + 1.233 * (s - 0.5), 1.763 + r)
    p.use('linen', rsPot.pouch)
    p.grid(
      11,
      3,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = tab(s, t)
      },
      { flip: true, thick: 0.25 },
    )
    for (const d of xe)
      studioStitch(p, (s) => tab(0.066 + 0.868 * s, 0.5 + d * 0.726 * (s - 0.5), 0.038), 9, 0.058, 0xbf9d70)
    const fold = [
      [0.979, 3.88],
      [1.001, 3.24],
      [1.015, 2.66],
      [1.018, 1.71],
      [1.011, 0.47],
      [0.996, -0.17],
    ]
    p.use('linen', look === 3 ? rsPot.cloth : 0.86, look === 3 ? 0 : 0.93)
    p.grid(
      36,
      fold.length - 1,
      (s, t, q) => {
        const [u, r] = fold[Math.round(t * (fold.length - 1))]
        ;[q.x, q.y, q.z] = knLimbPoint(k, false, u, s * knTau, r + (1 - t) * 0.231 * Math.sin(knTau * s * 3 + k))
        q.shade = 0.97 - 0.47 * t + 0.063 * Math.sin(s * knTau * 5)
        q.u = s * 54
        q.v = t * 4
      },
      { flip: true },
    )
    for (const t of [0.87, 0.96]) {
      const rim = (s, r) =>
        knLimbPoint(
          k,
          false,
          t,
          knTau * s,
          2.78 + 1.5 * Math.sin((Math.PI * (t - 0.85)) / 0.16) + 0.25 * Math.sin(knTau * s * 3 + k) + r,
        )
      studioSeam(p, (s) => rim(s, 0), 35, 0.159, 'linen', rsPot.edge)
      studioStitch(p, (s) => rim(s, 0.118), 56, 0.061, 0xc5ac83)
    }
  } else {
    studioStitch(p, (s) => knLimbPoint(k, false, 1.885, s * knTau, 2.02), 50, 0.056, 0xa98e62)
    const q = knLimbPoint(k, false, 1.85, side * 0.82, 2.2)
    studioPin(p, q, side * 0.82, 0.55, 0x695b43)
  }
}

function studioGlove(p, k) {
  const [x, y, z] = knLimbAt(k, false, 2),
    dark = 0x3b362b
  p.on(k > 0 ? knB.handL : knB.handR)
  p.at(x + 0.242 * k * 5.6, y - 0.97 * 5.6, z, 0, 0, k * 0.245, () => {
    const pad = (u, v, r) => {
      const d = (u - 0.5) * 7.63,
        h = v * 4.75 - 0.47
      return [k * (4.09 - 0.2 * h - 0.62 * (d / 3.84) ** 2 + r), h, d * (1 - v * 0.21)]
    }
    p.use('leather', dark)
    p.grid(
      15,
      8,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = pad(s, t, 0.056)
      },
      { flip: k > 0, thick: 0.21 },
    )
    for (const t of [0.066, 0.916]) {
      studioSeam(p, (s) => pad(s, t, 0.11), 16, 0.078, 'linen', 0x776444)
      studioStitch(p, (s) => pad(s, t, 0.18), 12, 0.045, 0xb59661)
    }
    for (let j = 0; j < 4; j++) {
      const d = [-3.01, -1, 1.09, 3.15][j]
      // Split the protective pad at every joint so the bends remain visible.
      p.use('bone', 0x494434)
      p.at(k * (4.06 - 0.055 * d * d), 0.31, d, 0.02, -k * d * 0.083, 0.124 * k, () => {
        p.ball(0, 0, 0, 0.64, 1.04, 0.872, 13, 8)
        p.use('leather', 0x282820)
        for (const a of [-0.33, 0, 0.33]) p.box(k * (0.61 - 0.21 * Math.abs(a)), a, 0, 0.04, 0.095, 0.82)
      })
      p.use('leather', 0x574b36)
      p.tube(
        [
          [k * 3.7, -1.13, d],
          [k * 3.24, -2.48, d * 0.98],
          [k * 2.62, -3.2, d * 0.96],
        ],
        [
          [0.44, 0.7],
          [0.49, 0.74],
          [0.36, 0.65],
        ],
        { seg: 8, up: [0, 0, 1] },
      )
      if (j !== 3) studioSeam(p, (s) => pad(0.25 * (j + 1), 0.31 + 0.55 * s, 0.114), 7, 0.082, 'linen', rsPot.glove)
    }
    p.use('leather', 0x625138)
    p.tube(
      [
        [-k * 2.28, 2.01, 5.13],
        [-k * 3.72, 0.22, 5.21],
        [-k * 4.54, -1.12, 3.7],
      ],
      [0.41, 0.43, 0.24],
      { seg: 8 },
    )
  })
}
// The snake of the laces lives in two frames. The ankle turns with the shin
// and the toe box rolls with the foot. No rigid lace spans that hinge.
function studioBoot(p, k) {
  const shin = k > 0 ? 12 : 15,
    foot = k > 0 ? knB.footL : knB.footR
  const { cos, sin, PI } = Math
  const boot = rsPot.boot,
    rubber = 0x2b261e,
    cord = 0x51432c
  const lace = (rows) => {
    for (let i = 0; i < rows.length; i++) {
      const [w, y, z] = rows[i]
      for (const d of xe) {
        p.use('leather', rubber)
        p.ball(w * d, y, z, 0.54, 0.49, 0.42, 9, 5)
        p.use('brass', 0x907141)
        p.tube(
          [
            [w * d, y, z + 0.22],
            [w * d, y + 0.04, z + 0.43],
          ],
          0.34,
          { seg: 10 },
        )
        if (i === 0) continue
        const [v, h, r] = rows[i - 1]
        p.use('linen', cord)
        p.tube(
          [
            [w * d, y, z + 0.44],
            [d * w * 0.57, y + (h - y) * 0.19, z + 0.76],
            [0, (y + h) * 0.5 + 0.17, (r + z) * 0.5 + 1.09 + 0.17 * d],
            [-v * d, h, r + 0.48],
          ],
          [0.179, 0.197, 0.193, 0.185],
          { seg: 6, smooth: 2, cap: '' },
        )
      }
    }
  }
  p.on(shin).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => {
    // Bellows tongue, two bound side panels and five sets of brass hooks.
    const front = (t) => 5.92 + 1.55 * t - 0.47 * Math.sin(3.4 * t)
    p.use('leather', 0x403324)
    p.grid(
      14,
      9,
      (s, t, q) => {
        q.x = (s - 0.5) * 6.8
        q.y = 10.3 + 16 * t
        q.z = front(t) + 0.49 - 0.063 * q.x * q.x
        q.shade = 0.8 + 0.13 * Math.sin(t * 21)
      },
      { thick: 0.5 },
    )
    for (const d of xe) {
      const panel = (s, t) => {
        const a = 0.33 + 1.36 * s,
          R = front(t) + 0.32 + 0.24 * Math.sin(4 * s)
        return [d * R * Math.sin(a), 10.32 + 15.92 * t - 0.49 * Math.sin(3 * s), R * cos(a)]
      }
      p.use('leather', boot)
      p.grid(
        11,
        12,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = panel(s, t)
          q.shade = 0.94 - 0.14 * Math.sin(s * 12 + t * 19)
        },
        { thick: 0.304, flip: d < 0 },
      )
      studioSeam(p, (s) => panel(s, 0.99), 15, 0.17, 'leather', rubber)
      studioSeam(p, (t) => panel(0.02, t), 15, 0.14, 'leather', rubber)
      studioStitch(p, (t) => panel(0.17, t), 22, 0.066, 0xae895b)
      studioStitch(p, (t) => panel(0.87, t), 24, 0.062, 0x8c704e)
    }
    lace([0, 1, 2, 3, 4].map((j) => [2.43 - 0.105 * j, 21.52 - 2.36 * j, front(0.702 - 0.148 * j) + 0.12]))
  })
  p.on(foot).at(k * 10.2, 0, 0, 0, k * 0.1, 0, () => {
    const sq = (v) => Math.sign(v) * Math.abs(v) ** 0.664
    const sole = (t, y, r = 0) => {
      const s = sq(sin(knTau * t)),
        c = sq(cos(knTau * t))
      return [(5.59 + r + 0.16 * c) * s, y, 5.4 + (15.79 + r) * c]
    }
    // Stacked sole, welt, raised tread, heel counter and overlapping toe cap.
    p.use('leather', rubber)
    p.grid(42, 6, (s, t, q, i, j) => {
      const [y, r, h] = [
        [0.042, -0.21, 0.63],
        [0.51, 0.03, 0.81],
        [1.21, 0.11, 1.11],
        [1.45, 0.021, 0.59],
        [2.38, 0.11, 0.93],
        [2.7, 0.01, 1.12],
        [2.81, -0.16, 0.89],
      ][j]
      ;[q.x, q.y, q.z] = sole(s, y, r)
      q.shade = h
    })
    studioSeam(p, (s) => sole(s, 2.78, 0.02), 42, 0.172, 'leather', 0x614c32)
    studioStitch(p, (s) => sole(s, 2.66, 0.147), 89, 0.063, 0xa58658)
    for (let j = 0; j < 32; j++) {
      const a = (knTau * j) / 32
      p.at(...sole(j / 32, 0.69, 0.058), 0, Math.atan2(Math.sin(a) * 2.38, cos(a)), 0, () =>
        p.use('bone', 0x211e18).box(0, 0, 0, 1.18, 1.26, 0.39),
      )
    }
    const toe = (a, t, extra = 0) => {
      const r = cos(t * 1.49)
      return [(5.63 + extra) * r * sin(a), 2.4 + (4.92 + extra) * sin(t * 1.49), 14.01 + (6.72 + extra) * r * cos(a)]
    }
    p.use('leather', boot)
    p.grid(32, 12, (s, t, q) => {
      ;[q.x, q.y, q.z] = toe((s - 0.5) * knTau, t)
      q.shade = 0.67 + 0.44 * t + 0.095 * sin(14 * s + 2 * t)
    })
    for (const t of [0.32, 0.39]) {
      studioSeam(p, (s) => toe((s - 0.5) * 4.77, t, 0.04), 32, 0.131, 'leather', 0x433320)
      studioStitch(p, (s) => toe((s - 0.5) * 4.77, t, 0.14), 42, 0.048, 0xad8756)
    }
    p.use('leather', boot)
    p.grid(
      16,
      10,
      (s, t, q) => {
        const a = (s - 0.5) * PI
        q.x = 5.38 * sin(a)
        q.y = 2.56 + 4.58 * cos(a) + 2.73 * (1 - t)
        q.z = 3.95 + 9.81 * t
        q.shade = 0.9 + 0.071 * cos(t * 10.2)
      },
      { flip: true, thick: 0.39 },
    )
    // The lacing starts up on the instep and flattens into the tongue.
    for (const d of xe) {
      const rim = (s, t) => {
        const a = (0.39 + 0.93 * s) * d
        return [5.52 * sin(a), 2.58 + 4.66 * cos(a) + 2.77 * (1 - t) + 0.235, 4.33 + 8.52 * t]
      }
      p.use('leather', boot)
      p.grid(
        8,
        7,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = rim(s, t)
        },
        { flip: d > 0, thick: 0.32 },
      )
      studioSeam(p, (t) => rim(0, t), 12, 0.123, 'leather', rubber)
      studioStitch(p, (t) => rim(0.21, t), 13, 0.06, 0xb59968)
    }
    for (let j = 0; j < 4; j++) {
      const y = 10.02 - 0.59 * j,
        z = 5.66 + 1.96 * j
      for (const d of xe) {
        p.use('brass', 0x756442)
        p.tube(
          [
            [d * 2.51, y - 0.79, z],
            [d * 2.51, y - 0.27, z],
          ],
          0.365,
          { seg: 9 },
        )
        if (j === 0) continue
        p.use('linen', cord)
        p.tube(
          [
            [d * 2.51, y - 0.22, z],
            [d * 1.38, y + 0.44, z - 0.51],
            [0, y + 0.63 + 0.118 * d, z - 0.99],
            [-1.37 * d, y + 0.68, z - 1.42],
            [-2.51 * d, y + 0.36, z - 1.96],
          ],
          0.171,
          { seg: 6, smooth: 2, cap: '' },
        )
      }
    }
  })
}
function studioWatch(p) {
  const at = knLimbPoint(1, false, 1.65, 1.4, 1.42)
  p.on(6).at(...at, 0, 1.41, 0.24, () => {
    for (const [z0, z1, r, c] of [
      [-0.68, 0.07, 2.29, 0x323530],
      [0.07, 0.43, 2.03, 0x91825e],
      [0.43, 0.49, 1.82, 0x141e1f],
    ]) {
      p.use('steel', c)
      p.tube(
        [
          [0, 0, z0],
          [0, 0, z1],
        ],
        r,
        { seg: 30 },
      )
    }
    p.use('bone', 0xc6c397)
    for (let i = 0; i < 12; i++) {
      const a = (knTau * i) / 12
      p.at(1.48 * Math.sin(a), 1.48 * Math.cos(a), 0.526, 0, 0, -a, () =>
        p.box(0, 0, 0, 0.106, i % 3 ? 0.23 : 0.38, 0.056),
      )
    }
    for (const [a, h] of [
      [0.84, 1.39],
      [-1.07, 1.02],
    ])
      p.tube(
        [
          [0, 0, 0.55],
          [h * Math.sin(a), h * Math.cos(a), 0.55],
        ],
        0.079,
        { seg: 5 },
      )
    p.use('brass', 0xb4905e)
    p.ball(0, 0, 0.61, 0.171, 0.171, 0.112, 7, 4)
  })
}

// Wrap a compressible pad all the way back to the tunic. The top and bottom
// returns close the gap where a single strip of webbing crossed the waist.
function studioWaist(p, off) {
  const at = (s, y, r) => rsOnBody(s * knTau, y, r)
  const edge = off + 0.38
  p.on(knTorsoBone)
  const pad = [
    [100.63, 0.36],
    [100.31, edge - 1.09],
    [100.46, edge - 0.18],
    [100.89, edge],
    [103, edge + 0.021],
    [105.1, edge],
    [105.51, edge - 0.12],
    [105.61, edge - 0.69],
    [105.42, 0.48],
  ]
  p.use('linen', rsPot.dark)
  p.grid(68, pad.length - 1, (s, t, q) => {
    const [y, r] = pad[Math.round(t * (pad.length - 1))]
    ;[q.x, q.y, q.z] = at(s, y, r)
    q.shade = 0.67 + 0.38 * Math.sin(Math.PI * t) + 0.039 * Math.sin(knTau * s * 36)
    q.u = s * 108
    q.v = t * 9
  })
  for (const y of [100.72, 105.26]) {
    studioSeam(p, (s) => at(s, y, edge - 0.097), 68, 0.167, 'leather', rsPot.pouch)
    studioStitch(p, (s) => at(s, y + (y < 103 ? 0.33 : -0.33), edge + 0.047), 114, 0.05, 0x968458)
  }
  // Woven keepers turn over the edge and are tacked once at each end.
  for (const d of [-0.421, -0.285, -0.16, -0.052, 0.052, 0.16, 0.285, 0.421]) {
    const path = (s, t, r = 0) =>
      at(d + (s - 0.5) * 0.018, 100.44 + 5.24 * t, edge + 0.11 + 0.78 * Math.sin(Math.PI * t) + r)
    p.use('linen', rsPot.pouch)
    p.grid(
      4,
      8,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = path(s, t)
        q.shade = 0.88 + 0.14 * Math.sin(Math.PI * s)
      },
      { thick: 0.26 },
    )
    for (const u of [0.145, 0.85]) studioStitch(p, (s) => path(0.1 + 0.8 * s, u, 0.069), 4, 0.072, 0xbc9b70)
  }
  const [, y, z] = at(0, 103, off + 1.19)
  p.at(0, y, z, 0, 0, 0, () => {
    p.use('bone', 0x292a21)
    p.box(0, 0, 0, 6.85, 4.54, 0.89)
    for (const d of xe) {
      p.use('steel', 0x756955)
      p.box(2.36 * d, 0, 0.479, 0.34, 3.69, 0.21)
      p.use('brass', 0x8c703f)
      p.box(d * 1.16, -1.92, 0.76, 1.26, 0.51, 0.46)
    }
  })
}
