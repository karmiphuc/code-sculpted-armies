// Crossed silk lacing. A short arch lifts each loop clear of the row above.
// The two cords pass over and under one another in alternating directions.
function studioCrossLace(p, spot, tint, odd = 0, scale = 0.14) {
  for (const k of xe) {
    const line = studioPath(6, (t) => {
      const lift = Math.sin(t * Math.PI)
      return spot((2 * t - 1) * k, t, -0.13 + (0.404 + k * (odd ? 1 : -1) * 0.128) * lift)
    })
    p.use('linen', tint > 0.55 ? (k === 1 ? 1.03 : 0.88) : k === 1 ? 0xe4d4ae : 0xcbbc9e, tint > 0.55 ? 1 : 0)
    p.tube(line, scale, { seg: 4, cap: '' })
  }
}
function studioSode(p, W, H, bend, n, tone, hex, trim, studs) {
  const h = (H - 3) / n,
    gilt = trim || 0x967243
  // Each row bends around the shoulder but kicks away towards the elbow.
  for (let i = 0; i < n; i++) {
    const y1 = -3 - i * h,
      wide = y1 < -H * 0.5 ? 1.05 : 1
    const at = (s, t, d = 0) => {
      const a = 2 * s - 1
      return [a * W * wide, y1 - 1.12 * h * t, bend(a) + i * 0.28 - 0.5 + 0.52 * t + 0.17 * Math.sin(t * Math.PI) + d]
    }
    p.use('kozane', hex, tone(i / (n - 1)))
    p.grid(
      28,
      4,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(s, t)
        o.shade = 0.67 + 0.35 * knStep(0.1, 0.39, t)
      },
      { flip: true, thick: 0.46 },
    )
    studioSeam(p, (s) => at(s, 0.97, 0.049), 34, 0.128, 'lacquer', 0x201b1a)
    for (const side of [0, 1]) studioSeam(p, (t) => at(side, t), 8, 0.235, 'leather', 0x432a1b)
    // Two contrasting courses of knots, punctuated by the deep inner lacing.
    const c = Math.round(W * 0.57)
    for (let j = 0; j < c; j++) {
      const u = (j + 0.5) / c,
        dyed = tone(i / (n - 1))
      studioCrossLace(
        p,
        (s, t, d) => at(u + (0.423 * s) / W, 0.142 + 0.68 * t, 0.078 + d),
        i === 0 ? 0.1 : 1 - dyed,
        j % 2,
        0.149,
      )
    }
  }
  for (const [y, wide, z] of [
    [-1.61, 1, 0.632],
    [-H - 0.51, 1.05, n * 0.28 + 0.014],
  ]) {
    const top = y > -5
    const at = (s, t, d = 0) => [
      s * W * wide,
      y + (top ? 4.14 : 1.91) * (t - 0.5),
      bend(s) + z + d + 0.18 * Math.sin(t * Math.PI),
    ]
    p.use(trim ? 'brass' : 'lacquer', trim || hex)
    p.grid(
      26,
      4,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(2 * s - 1, t)
      },
      { thick: 0.52 },
    )
    for (const t of [0.109, 0.896]) studioSeam(p, (s) => at(2 * s - 1, t, 0.013), 34, 0.119, 'leather', 0x583821)
    for (let i = 0; i < 7; i++) {
      const u = (i - 3) * 0.305
      studioRivet(p, at(u, 0.5, 0.095), top ? 0.326 : 0.221, gilt)
    }
    if (top)
      for (const k of xe) {
        p.use('linen', 0xcbb891)
        p.tube(
          [
            [k * W * 0.621, -2.14, 2.2],
            [k * W * 0.58, 1.42, 0.65],
            [k * W * 0.32, 3.66, -3.44],
            [k * W * 0.2, 5.07, -8.63],
          ],
          0.611,
          { smooth: 3, seg: 9 },
        )
        for (const j of xe)
          studioSeam(
            p,
            (t) => [
              k * (W * 0.62 + 0.61 * Math.sin(knTau * t)),
              -1.03 + j * 0.253 + 0.71 * Math.cos(knTau * t),
              2.21 + 0.63 * Math.sin(knTau * t),
            ],
            16,
            0.217,
            'linen',
            0x874126,
          )
      }
  }
  if (studs) {
    p.at(0, -H * 0.27, bend(0) + 0.85, 0, 0, 0, () => {
      p.use('brass', gilt).ball(0, 0, 0, 3.62, 3.62, 0.85, 22, 7)
      for (const d of [1.85, 3.13])
        studioSeam(
          p,
          (t) => [d * Math.cos(t * knTau), d * Math.sin(t * knTau), d < 2 ? 0.741 : 0.428],
          24,
          0.124,
          'lacquer',
          0x62421f,
        )
      studioRivet(p, [0, 0, 0.84], 0.8, 0xebc776)
    })
  }
}
function studioKusazuri(p, put, a0, a1, top, n, step, trim) {
  p.on(knSkirtBone)
  for (let j = 0; j < n; j++) {
    const spot = (s, t, d = 0) => put(knMix(a0, a1, s), top - (j + t) * step, j * 0.35 + d)
    studioSeam(p, (s) => spot(s, 1.039, 0.043), 13, 0.156, 'lacquer', 0x201914)
    for (const side of [0.069, 0.932]) {
      studioSeam(p, (t) => spot(side, 0.082 + 0.927 * t, 0.039), 6, 0.122, 'leather', 0x713729)
    }
    if (j === n - 1 || j === 0)
      for (const s of [0.207, 0.5, 0.793])
        studioCrossLace(p, (u, t, d) => spot(s + 0.045 * u, 0.18 + 0.68 * t, d), j !== n - 1, j === 0, 0.147)
  }
  if (trim)
    for (const u of [0.19, 0.81]) studioRivet(p, put(knMix(a0, a1, u), top - step * n - 0.521, 1.017), 0.217, trim)
}
function studioKozane(p, make, off, trim, mon, tone) {
  if (make === 'plain') return
  p.on(knTorsoBone)
  const laced = make === 'laced'
  for (let i = 0; i < 5; i++) {
    const at = (a, t, d = 0) => knEastOn(a, 104.6 + (i + t) * 5.98, off + (5 - i) * 0.1 + 0.55 * (1 - t) + d)
    for (const k of xe) {
      const start = mon && i > 1 ? 0.519 : 0.028
      studioSeam(p, (t) => at(k * knMix(start, Math.PI, t), 0.028, 0.102), 38, 0.133, 'lacquer', 0x211913)
      studioSeam(p, (t) => at(k * knMix(start, Math.PI, t), 0.101, 0.073), 38, 0.064, 'leather', 0x925c38)
      const count = laced ? 9 : 4
      for (let j = 0; j < count; j++) {
        const a = ((j + 0.51) * Math.PI) / count
        if (a < start || (mon > 1 && i > 1 && a > Math.PI - start)) continue
        if (laced)
          studioCrossLace(
            p,
            (s, t, d) => at(k * (a + s * 0.037), 0.148 + 0.699 * t, 0.115 + d),
            1 - tone(0.217 * i),
            j % 2,
            0.156,
          )
        else studioRivet(p, at(a * k, 0.39, 0.086), 0.244, trim || 0x997249)
      }
    }
  }
}
function studioKote(p, k, trim, lie) {
  p.on(knArmBone(k))
  const point = (t, a, d) => knEastLimb(k, false, t, k * Math.PI * 0.5 + a, d)
  for (const a of [-1.27, -0.43, 0.43, 1.27]) {
    studioSeam(p, (t) => point(1.247 + 0.578 * t, a, 2.004), 15, 0.147, 'leather', 0x563427)
    for (const t of [1.31, 1.75]) studioRivet(p, point(t, a, 2.02), 0.214, trim || 0x97703e)
  }
  for (const a of [-1.54, 1.54]) {
    for (let i = 0; i < 5; i++) {
      studioCrossLace(p, (s, t, d) => point(1.218 + (i + t * 0.941) * 0.124, a + s * 0.117, 1.904 + d), i % 2, 1, 0.121)
    }
  }
  p.at(...point(1, 0, lie + 1.13), 0, k * Math.PI * 0.5, 0.247 * k, () => {
    for (const r of [1.97, 2.43])
      studioSeam(
        p,
        (t) => [r * Math.sin(t * knTau), r * Math.cos(t * knTau), 0.08],
        28,
        0.109,
        'brass',
        trim || 0x87745b,
      )
    studioRivet(p, [0, 0, 0.148], 0.486, trim || 0xa68256)
  })
}
function studioDaisho(p, len, hilt, i, rich, color = 1, empty = false, fur = 0) {
  const way = (t) => [0, 8 - (len + 8) * t, 6.4 * t * t]
  p.use(fur ? 'fur' : 'lacquer', fur || (i ? 0x7d2c1f : color), !fur && !i && color === 1 ? 1 : 0)
  const path = studioPath(23, way)
  p.tube(
    path,
    path.map((_, j) => [1.658 - 0.337 * (j / 23) ** 2, 2.482 - 0.55 * (j / 23) ** 2]),
    { seg: 18 },
  )
  const brass = 0xb88c47
  for (const t of rich ? [0.016, 0.235, 0.369, 0.71, 0.979] : [0.016, 0.224, 0.979]) {
    const [, y, z] = way(t),
      d = t > 0.9 ? 0.76 : 1
    studioFitting(p, y, t > 0.9 ? 3.25 : 1.593, 1.99 * d, 2.861 * d, brass, 'brass', z, 20)
    studioFitting(p, y, 0.277, 2.04 * d, 2.89 * d, 0x4c3321, 'lacquer', z, 20)
  }
  const [_, a, b] = way(0.151)
  studioBind(p, a - 2.2, a + 2.226, 1.91, 2.741, i ? 0x42251f : 0x251f1c, i ? 0x8a5039 : 0x655342, 6, () => b)
  for (const k of xe) {
    studioSeam(
      p,
      (t) => [k * (1.92 + 1.1 * Math.sin(t * Math.PI)), a + 0.261 - 7.13 * t, b + 0.89 * Math.sin(knTau * t)],
      19,
      0.234,
      'linen',
      0xc4a276,
    )
  }
  if (empty) {
    p.use('leather', 0x191412).tube(
      [
        [0, 7.955, 0],
        [0, 8.304, 0],
      ],
      [[1.367, 2.15]],
      { seg: 18 },
    )
    return
  }
  studioTsuba(p, 8.63, i ? 0.86 : 1.03)
  studioFitting(p, 9.56, 1.26, 1.972, 2.41, brass)
  studioBraid(p, 9.93, 9.1 + hilt, 1.45, 1.994, i ? 5 : 8, (t) => -1.6 * t, i ? 0x73261a : 0x243336)
  studioFitting(p, 9.62 + hilt, 1.52, 1.91, 2.39, brass, 'brass', -1.59)
  p.use('lacquer', 0x322521).ball(0, 10.23 + hilt, -1.61, 1.662, 0.732, 2.22, 20, 7)
}
function studioStandard(p, x, lean, top, w, h) {
  const pos = (t) => [knMix(x * 0.6, x + lean, t), knMix(150, top, t), knMix(-22, -33, t)]
  p.on(knB.chest)
  for (const y of [118, 124, 133, 143]) {
    const t = (y - 114) / 36
    p.at(x * (0.3 + 0.3 * t), y, -19.8 - 2.2 * t, -0.061, Math.PI, 0, () => {
      studioFitting(p, 0, 1.53, 1.47, 1.544, 0xae8744)
      if (y > 119 && y < 141)
        for (const k of xe) {
          studioRivet(p, [2.32 * k, 0, 0.461], 0.342, 0xac8a45)
        }
    })
  }
  for (let i = 0; i < 7; i++) {
    const t = 0.98 - (0.96 * i) / 6
    p.at(...pos(t), -0.124, 0, 0, () => {
      studioFitting(p, 0, 1.04, 1.291, 1.333, 0xc6aa6c)
      for (const k of xe) studioFitting(p, 1.21 * k, 0.68, 1.294, 1.343, 0xa45332, 'linen')
    })
  }
  p.at(x + lean, top - 1, -33, 0.1, Math.PI, 0, () => {
    for (let i = 0; i < 7; i++) {
      const u = (i + 0.39) / 7
      p.use('linen', i % 2 ? 0xd6bf84 : 0x9e533d)
      p.tube(
        [
          [w * u - 0.67, 0, 0],
          [w * u + 0.67, 0, 0],
        ],
        1.09,
        { seg: 12 },
      )
    }
  })
}
