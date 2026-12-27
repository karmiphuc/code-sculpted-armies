// Attachment details use the original surfaces as local coordinates. Curves follow
// the limb or plate instead of staying put in the world when the actor turns.
function studioPath(n, fn) {
  return Array.from({ length: n + 1 }, (_, i) => fn(i / n))
}
function studioSeam(p, fn, count, radius, mat, color, dye = 0) {
  p.use(mat, color, dye)
  p.tube(studioPath(count, fn), radius, { seg: studioCut.portrait ? 5 : 3, cap: '' })
}
function studioStitch(p, fn, count, radius = 0.058, color = 0xc4ac79) {
  if (!studioCut.portrait) return
  p.use('linen', color)
  for (let i = 0; i < count; i++) p.tube([fn((i + 0.12) / count), fn((i + 0.78) / count)], radius, { seg: 3, cap: '' })
}
// A rounded cap on a washer. The slot has ends rather than a line across the whole head.
function studioPin(p, point, theta, r, metal = 0xac8950) {
  p.at(...point, 0, theta, 0.47, () => {
    p.use('leather', 0x302922)
    p.tube(
      [
        [0, 0, -r * 0.28],
        [0, 0, 0.08],
      ],
      [r * 1.2, r * 1.12],
      { seg: studioCut.portrait ? 12 : 6 },
    )
    p.use('brass', metal)
    if (studioCut.portrait) {
      p.ball(0, 0, 0.073, r, r, r * 0.57, 12, 6)
      p.use('steel', 0x372f24)
      p.box(0, 0, r * 0.57 + 0.077, r * 1.26, r * 0.152, 0.044)
    } else p.ball(0, 0, 0.061, r, r, r * 0.66, 5, 3)
  })
}
function studioBrowPlate(p) {
  const H = studioCut.portrait
  p.on(4)
  const point = (a, t, w = 0) => [
    Math.sin(a) * (10.9 + w),
    167.8 + t * 4.4 + 0.6 * Math.cos(a * 1.6) * (2 * t - 1),
    Math.cos(a) * (11.6 + w) + 0.4,
  ]
  for (const t of [0.08, 0.92]) {
    studioSeam(p, (s) => point((s - 0.5) * 1.64, t, 0.03), H ? 32 : 8, H ? 0.085 : 0.092, 'brass', 0xbe9750)
    if (H) studioSeam(p, (s) => point((s - 0.5) * 1.64, t === 0.08 ? 0.133 : 0.867, 0.025), 32, 0.06, 'steel', 0x383536)
  }
  if (!H) return
  for (const k of xe) {
    for (const t of [0.27, 0.73]) studioPin(p, point(0.725 * k, t, 0.105), k * 0.725, 0.254)
    studioSeam(p, (t) => point(0.82 * k, 0.08 + t * 0.84, 0.045), 8, 0.08, 'brass', 0xc29a52)
    for (const b of [0.43, 0.57])
      studioSeam(p, (s) => point(k * (0.27 + 0.29 * s), b, 0.062), 10, 0.045, 'brass', 0xc99a4c)
    studioPin(p, point(0.495 * k, 0.5, 0.12), k * 0.48, 0.17, 0xd3b06c)
  }
  // Repeat the three-roundel badge already worked into his breastplate.
  p.use('steel', 0x292b2b).tube(
    [
      [0, 170, 11.8],
      [0, 170, 12.15],
    ],
    1.79,
    { seg: 30 },
  )
  for (const [r, col] of [
    [1.73, 0xd1ad65],
    [1.42, 0x8f754b],
  ]) {
    studioSeam(p, (s) => [r * Math.sin(knTau * s), 170 + r * Math.cos(knTau * s), 12.21], 36, 0.089, 'brass', col)
  }
  for (let i = 0; i < 3; i++) {
    const a = (i * knTau) / 3
    p.use('brass', 0xe1bf77).ball(0.704 * Math.sin(a), 170 + 0.704 * Math.cos(a), 12.18, 0.546, 0.546, 0.134, 14, 7)
  }
}
function studioHelmet(p, kind, more, at, near, lo, high) {
  const H = studioCut.portrait
  p.on(4)
  const pt = (a, up, out) => {
    const q = at(a, lo(near(a)) + up, out)
    return [q.x, q.y, q.z]
  }
  for (const up of [1.16, 3.68]) {
    studioSeam(p, (s) => pt((s - 0.5) * knTau, up, 0.517), H ? 80 : 30, 0.108, 'wool', 0.53, 0.96)
    studioStitch(p, (s) => pt((s - 0.5) * knTau, up + (up > 2 ? -0.21 : 0.21), 0.56), 110, 0.048, 0xa19d8a)
  }
  if (H) {
    // Edge binding, the Y-shaped webbing anchor, and a cord in two keepers.
    studioSeam(
      p,
      (s) => {
        const a = (s - 0.5) * knTau,
          r = high ? 0.73 : 2.07 - 1.3 * knSmooth(0.16, 0.36, near(a))
        return pt(a, 0.25 - r * (0.25 + 0.5 * near(a)), r)
      },
      84,
      0.21,
      'leather',
      0x383629,
    )
    for (const k of xe) {
      p.on(4)
      studioSeam(
        p,
        (s) => pt(k * (0.358 + 0.76 * s), 5.29 + 0.31 * Math.sin(s * Math.PI), 0.85),
        20,
        0.182,
        'leather',
        0x292b23,
      )
      for (const a of [0.433, 0.995]) {
        const [x, y, z] = pt(k * a, 5.26, 0.91)
        p.at(x, y, z, 0, k * a, 0, () => {
          p.use('bone', 0x464536)
          p.box(0, 0, 0, 0.58, 1.65, 0.47)
          p.use('steel', 0xaaa07e)
          p.ball(0, 0.43, 0.25, 0.16, 0.16, 0.09, 7, 4)
        })
      }
      if (kind !== 1) {
        const h = lo(near(0.9 * k)) + 6.4
        const patch = (s, t, r) => {
          const q = at(k * (0.62 + 0.56 * s), h + 4 * t, r)
          return [q.x, q.y, q.z]
        }
        for (const v of [0.093, 0.907]) {
          studioStitch(p, (s) => patch(0.05 + 0.9 * s, v, 0.39), 9, 0.064, 0x524a31)
          studioStitch(p, (t) => patch(v, 0.1 + 0.8 * t, 0.39), 6, 0.062, 0x524a31)
        }
        // Woven rank marks, angled over the ear.
        for (const v of [0.35, 0.54]) {
          p.use('linen', 0xb2a075)
          p.grid(
            10,
            1,
            (s, t, q) => {
              ;[q.x, q.y, q.z] = patch(0.235 + 0.53 * s, v + 0.175 * (1 - Math.abs(2 * s - 1)) + 0.095 * t, 0.436)
            },
            { flip: k < 0 },
          )
        }
      }
      const b = k * 0.23
      if (more) studioPin(p, pt(b, 5, 1.52), b, 0.29, 0x938869)
    }
  }
  if (H && kind !== 1 && !more) studioGoggles(p, at, lo)
  if (H && more === 1) studioOpticMount(p)
  if (more === 1)
    for (const k of xe) {
      // Recessed objective with a blue-green coated lens, rubber guard and focus ring.
      p.on(4).at(k * 2.75, 181.2, 11.6, -0.7, 0, 0, () => {
        const n = H ? 28 : 10
        p.use('bone', 0x222625)
        p.tube(
          [
            [0, 0, 5.28],
            [0, 0, 5.89],
            [0, 0, 6.19],
          ],
          [2.11, 2.13, 2.04],
          { seg: n, cap: '' },
        )
        p.use('bone', 0x181f20)
        p.grid(n, 4, (s, t, q, i, j) => {
          const a = knTau * s,
            r = [2.04, 1.95, 1.72, 1.58, 1.49][j]
          q.x = r * Math.cos(a)
          q.y = r * Math.sin(a)
          q.z = [6.19, 6.29, 6.29, 6.25, 5.99][j]
          q.shade = [0.7, 1.4, 1.1, 0.68, 0.48][j]
        })
        p.use('lacquer', 0x1c4545).ball(0, 0, 5.94, 1.54, 1.54, 0.16, n, H ? 8 : 4)
        if (!H) return
        p.use('steel', 0x637672)
        studioSeam(
          p,
          (s) => [1.59 * Math.sin(s * knTau), 1.59 * Math.cos(s * knTau), 6.21],
          32,
          0.048,
          'steel',
          0x66726e,
        )
        p.use('bone', 0x191d19)
        for (let j = 0; j < 24; j++) {
          const a = (knTau * j) / 24
          p.at(2.04 * Math.sin(a), 2.04 * Math.cos(a), 4.5, 0, 0, -a, () => p.box(0, 0, 0, 0.21, 0.16, 1.37))
        }
        studioSeam(
          p,
          (s) => [1.82 * Math.sin(s * knTau), 1.82 * Math.cos(s * knTau), 2.94],
          32,
          0.084,
          'brass',
          0x997343,
        )
        p.use('lacquer', 0x80b7ae)
        p.ball(-0.54, 0.6, 6.087, 0.27, 0.129, 0.018, 8, 4)
      })
    }
}
function studioHeadset(p, k) {
  if (!studioCut.portrait) return
  p.on(4)
  const head = (a, r = 1) => [k * 12.98, 0.16 + 163.61 + 2.56 * Math.cos(a) * r, -1 + 2.0 * Math.sin(a) * r]
  studioSeam(p, (t) => head(t * knTau, 1.15), 28, 0.18, 'leather', 0x312f21)
  p.use('bone', 0x3c3c30)
  p.at(k * 13.07, 163.88, -0.95, 0, (k * Math.PI) / 2, 0, () => {
    p.tube(
      [
        [0, 0, -0.25],
        [0, 0, 0.31],
      ],
      1.36,
      { seg: 15 },
    )
    p.use('bone', 0x171c1a)
    for (let i = -2; i <= 2; i++) p.box(0, i * 0.36, 0.34, 1.74 - 0.16 * Math.abs(i), 0.14, 0.13)
  })
  for (const j of [-1, 1]) {
    const x = k * 13.04
    p.use('bone', 0x202220)
    p.tube(
      [
        [x, 164, -1 + j * 2.42],
        [x, 166.7, -1 + j * 3.48],
        [k * 12.14, 169.74, -1 + j * 1.32],
        [k * 12.03, 171, -1],
      ],
      0.234,
      { seg: 7, smooth: 2 },
    )
    studioPin(p, [x, 164, -1 + j * 2.42], (k * Math.PI) / 2, 0.537, 0x898069)
  }
  if (k > 0) {
    p.use('bone', 0x191b1b)
    p.tube(
      [
        [11.64, 160.6, 1.6],
        [11.24, 159.14, 3.96],
      ],
      [0.72, 0.51],
      { seg: 12 },
    )
    p.at(3.66, 156.7, 12.86, 0.05, 0.48, 0, () => {
      p.use('wool', 0x252826)
      p.ball(0, 0, 0, 1.35, 0.87, 0.87, 18, 10)
      studioSeam(p, (s) => [0.71, 0.76 * Math.sin(s * knTau), 0.76 * Math.cos(s * knTau)], 18, 0.088, 'bone', 0x171a19)
    })
  }
}
function studioCap(p, at) {
  p.on(4)
  const H = studioCut.portrait
  const pt = (a, t, r) => {
    const q = at(a, t, r, {})
    return [q.x, q.y, q.z]
  }
  const visor = (s, t) => {
    const a = (s - 0.5) * (H ? 1.93 : 2.1),
      e = t * (H ? 6.28 : 7.8) * Math.pow(Math.cos(a * 0.72), H ? 1.32 : 0.8),
      q = pt(a, 0.04, 0.5 + e)
    q[1] -= H
      ? e * 0.17 + 1.57 * Math.sin(a) ** 2 * t + 0.19 * Math.sin(t * Math.PI) - 0.042
      : e * 0.3 + 0.6 * Math.abs(Math.sin(a)) * t - 0.046
    return q
  }
  if (H) {
    p.use('linen', 0.8, 0.97)
    p.grid(
      44,
      9,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = visor(s, t)
        q.shade = 0.78 + 0.24 * t
      },
      { flip: true, thick: 0.38 },
    )
  }
  studioSeam(p, (s) => visor(s, 1), H ? 36 : 12, 0.128, 'wool', 0.63, 0.95)
  for (const t of [0.57, 0.73, 0.89]) studioStitch(p, (s) => visor(s, t), 42, 0.048, 0xb9b499)
  for (const h of [0.065, 0.232]) studioStitch(p, (t) => pt((t - 0.5) * knTau, h, 0.56), 95, 0.065, 0x766442)
  if (!H) return
  for (const k of xe) {
    const a = k * 0.48
    studioPin(p, pt(a, 0.535, 0.254), a, 0.26, 0x9b8c6f)
    studioStitch(p, (t) => pt(k * (0.3 + 0.93 * t), 0.317, 0.26), 17, 0.067, 0x313842)
  }
  // Scalloped thread on a dark stitched badge.
  for (const t of [0.344, 0.555]) studioStitch(p, (s) => pt((s - 0.5) * 0.55, t, 0.828), 12, 0.05)
  for (const k of xe)
    studioSeam(p, (s) => pt(0.255 * k * s, 0.398 + 0.13 * (1 - s), 1.138), 8, 0.145, 'linen', 0xd6b774)
}
