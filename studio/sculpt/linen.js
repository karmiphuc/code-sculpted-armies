// Gather the hair into the tie at the nape. Hide the volume of that knot
// under a coif, but keep strands beside the ears inside the opening.
function studioCrown(p, A, style, row, frontAt) {
  const { sin, cos, PI } = Math,
    cap = style === 8 || style === 9
  const hair = (scale) => A.hair.map((v, i) => v * scale + 0.014 * A.skin[i])
  studioCrop(p, { ...A, shape: 0.69, slope: 0.62, age: A.age * 0.3 }, cap ? 8 : 0, row, frontAt)
  if (cap) return
  const fixed = () => p.on(4)
  fixed().use('hair', hair(0.72))
  if (!studioCut.portrait) {
    p.ball(0, 165.9, -12.47, 5.74, 5.22, 4.62, 9, 5)
    for (const k of xe) {
      const braid = studioPath(7, (t) => {
        const a = 1.13 + 1.86 * t
        return [k * 8.92 * sin(a), 169.54 - 7.14 * sin(t * PI * 0.692), 11.03 * cos(a) - 0.186]
      })
      p.tube(braid, [0.24, 0.71, 0.892, 0.984, 0.982, 0.86, 0.673, 0.52], { seg: 4, cap: '' })
    }
    return
  }
  p.ball(0, 165.9, -12.5, 5.46, 5.08, 4.18, 20, 10)
  for (let i = 0; i < 18; i++) {
    const a = (i * knTau) / 18
    const path = studioPath(14, (t) => {
      const d = t * PI,
        r = sin(d)
      const q = a + t * 1.84
      return [5.4 * r * sin(q), 165.9 + 5.03 * r * cos(q), -12.41 + 4 * cos(d)]
    })
    p.use('hair', hair(0.74 + 0.28 * cos(4 * a)))
    p.tube(
      path,
      path.map((_, j) => 0.093 + 0.82 * sin((j * PI) / 14)),
      { seg: 6, cap: '' },
    )
  }
  // Two plaits wind behind the ears and gather below the bun.
  for (const k of xe) {
    for (let j = 0; j < 3; j++) {
      const path = studioPath(60, (t) => {
        const a = 1.13 + 1.85 * t,
          w = 43 * t + (knTau * j) / 3,
          s = sin(a)
        const off = sin(w) * 0.43
        return [k * (8.8 + off) * s, 169.59 - 7.04 * sin(t * PI * 0.69) + cos(w) * 0.42, (10.91 + off) * cos(a) - 0.23]
      })
      p.use('hair', hair(0.74 + j * 0.19))
      p.tube(
        path,
        path.map((_, i) => 0.45 + 0.28 * sin((i * PI) / 60)),
        { seg: 6, cap: '' },
      )
    }
    for (let j = 0; j < 7; j++) {
      const path = studioPath(15, (t) => [
        k * (7.47 + 0.74 * t + 0.22 * sin(7 * t + j * 0.6)),
        168.64 - (8.4 + j * 0.62) * t,
        4.83 - j * 0.13 - 0.64 * t + 0.52 * sin(t * 8 + j * 0.3),
      ])
      p.tube(
        path,
        path.map((_, i) => 0.017 + 0.106 * (1 - i / 15)),
        { seg: 4, cap: '' },
      )
    }
  }
}

function studioWimple(p, hex) {
  const H = studioCut.portrait
  const { sin, cos, PI, abs, pow } = Math
  // One rounded edge runs under the jaw and rises beside the cheek.
  const drape = (a, t, extra = 0) => {
    const f = knSmooth(-0.36, 0.97, cos(a))
    const w = (0.14 + 0.64 * (1 - t)) * sin(8 * a + 3 * t) + 0.14 * sin(14 * a - 2 * t)
    const x = knMix(19.8, 10.5, knSmooth(0, 0.88, t)) + w + extra
    const z = knMix(19.14, 12.64, knSmooth(0, 0.95, t)) + w + extra
    const y0 = 138.5 + 0.78 * sin(7 * a) + 0.47 * sin(3 * a) - 1.6 * f
    const y1 = 157.32 - 4.75 * f + sin(a * 2.17) * 0.44
    return [x * sin(a), knMix(y0, y1, t), z * cos(a) - 1.05 + 0.7 * t]
  }
  p.use('linen', hex).on((x, y) => (y > 151 ? [3, 4, knStep(151, 156, y)] : [2, 3, knStep(143, 151, y)]))
  p.grid(
    H ? 72 : 16,
    H ? 12 : 4,
    (s, t, q) => {
      const a = (s - 0.5) * knTau
      ;[q.x, q.y, q.z] = drape(a, t)
      q.shade = 0.92 + 0.08 * sin(a * 8 + 3 * t)
    },
    { thick: 0.3 },
  )
  const side = (s, t, off = 0) => {
    const gap = 0.566 + 0.39 * pow(Math.max(0, sin(PI * t)), 0.73) - 0.11 * cos(PI * t)
    const a = knMix(gap, knTau - gap, s)
    const w = 0.13 * sin(a * 8 + 1.9 * t) + 0.16 * sin(11 * a - 3 * t)
    return [(10.59 + w + off) * sin(a), 151.6 + 18.82 * t - 0.18 * sin(a * 1.7), (12.94 + off + w) * cos(a) - 0.39]
  }
  p.on(4).use('linen', hex)
  p.grid(
    H ? 67 : 14,
    H ? 12 : 3,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = side(s, t)
      q.shade = 0.94 + 0.09 * sin(s * 52 + t * 3)
    },
    { thick: 0.31 },
  )
  const cap = (s, t, off = 0) => {
    const a = (s - 0.5) * knTau
    const b = (t * PI) / 2,
      r = cos(b)
    const w = (0.32 * sin(7 * a + 2 * t) + 0.22 * sin(10 * a - t) + 0.19 * cos(5 * a + 2 * t)) * r
    return [
      sin(a) * (11.16 + w + off) * r,
      168.77 + 12.51 * sin(b) + 0.4 * r * cos(a) + 0.72 * r * sin(a) + 0.62 * sin(3 * a - 0.84) * r,
      cos(a) * (13.42 + w + off) * r - 0.52,
    ]
  }
  p.grid(H ? 64 : 15, H ? 15 : 4, (s, t, o) => {
    ;[o.x, o.y, o.z] = cap(s, t)
  })
  if (!H) return
  // Blanket stitch along the edge. The inside binding stays in shade.
  const trim = 0x815837
  for (const k of xe) {
    const ribbon = (s, t, off = 0) => {
      const a = k * (0.4 + 2.7 * s)
      const u = 1 - t,
        gather = 0.68 * cos(a * 8 + t * 3) * u + 0.37 * sin(5 * a - t)
      const height = 169 + 11.91 * sin((t * PI) / 2) - 1.2 * (1 - cos(a)) - 0.57 * u * sin(2 * a)
      const r = cos((t * PI) / 2)
      return [sin(a) * (11.47 + off + gather) * r, height, cos(a) * (13.74 + gather + off) * r - 0.64]
    }
    p.use('linen', hex)
    p.grid(
      32,
      14,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = ribbon(s, t)
        q.shade = 0.89 + 0.105 * sin(s * 19.5 + t * 2.71)
      },
      { flip: k < 0, thick: 0.31 },
    )
    studioSeam(p, (t) => ribbon(t, 0, 0.18), 39, 0.171, 'linen', 0xe7c08a)
    studioStitch(p, (t) => ribbon(t, 0.035, 0.26), 46, 0.076, 0xcfb075)
  }
  studioSeam(p, (t) => cap(t, 0, 0.02), 80, 0.216, 'linen', 0xd6b686)
  studioSeam(p, (t) => cap(t, 0.057, 0.044), 80, 0.088, 'linen', trim)
  studioStitch(p, (t) => cap(t, 0.036, 0.094), 79, 0.074, 0xf7d7a3)
  for (const s of [0, 1]) {
    studioSeam(p, (t) => side(s, t, 0.11), 34, 0.18, 'linen', 0xcba16e)
    studioStitch(p, (t) => side(abs(s - 0.009), t, 0.14), 22, 0.078, 0xf7d7a3)
  }
  p.on((x, y) => (y > 151 ? [3, 4, knStep(151, 156, y)] : [2, 3, knStep(143, 151, y)]))
  studioSeam(p, (t) => drape((t - 0.5) * knTau, 1, 0.11), 70, 0.184, 'linen', 0xe8ca9e)
  studioSeam(p, (t) => drape((t - 0.5) * knTau, 0, 0.17), 84, 0.176, 'linen', trim)
  studioStitch(p, (t) => drape((t - 0.5) * knTau, 0.057, 0.24), 116, 0.1, 0xf1d5ab)
  for (let j = 0; j < 2; j++)
    studioSeam(p, (t) => drape((t - 0.5) * knTau, 0.12 + 0.037 * j, 0.195), 100, 0.075, 'linen', 0xb08455)
  const [x, y, z] = drape(0.43, 0.68, 0.14)
  p.use('brass', 0xac7c44).ball(x, y, z, 1.17, 1.22, 0.59, 16, 9)
  p.use('lacquer', 0x533218).ball(x + 0.27, y, z + 0.51, 0.66, 0.72, 0.36, 16, 8)
}

function studioScarf(p, use, short = false, low = 139) {
  const { sin, cos, PI, pow } = Math
  const bottom = short ? 143.7 : Math.min(140, low - 1.4)
  const radius = short ? 17.44 : 21.7
  const at = (a, t, lift = 0) => {
    const s = sin(a),
      c = cos(a),
      u = 1 - t
    const wave = sin(6 * a + 2 * t) * 0.37 + 0.26 * sin(9 * a - 0.7 * t)
    const drape = sin(a + PI * 0.37) * 1.1 + 0.3 * sin(3 * a)
    const low =
      bottom +
      1.72 * knSmooth(-0.4, 1, c) +
      0.37 * sin(4 * a) -
      2.09 * knSmooth(0.3, 1, c) * knSmooth(0.1, -0.4, s) +
      (short ? 2.29 : 8.63) * s * s
    const high = 154.15 - 3.46 * knSmooth(-0.34, 0.94, c) + 0.54 * s
    const pleat = sin(3.5 * knTau * t + 0.47 * s) * 0.67 + sin(1.7 * knTau * t + 0.52 * c) * 0.68
    const r = wave * (0.82 + 0.3 * u) + pleat * 0.79 + lift + 0.78
    return [
      s * (10.79 + (radius - 10.79) * pow(u, 1.12) + r),
      knMix(low, high, t) + drape * sin(PI * t),
      c * (11.49 + (short ? 5.88 : 7.85) * u + r) - 1.38 * u - 0.33,
    ]
  }
  p.use(...use).on((x, y) => (y < 151 ? [2, 3, knStep(144, 152, y)] : [3, 4, knStep(151, 159, y)]))
  p.grid(
    80,
    38,
    (s, t, q) => {
      const a = (s - 0.5) * knTau
      ;[q.x, q.y, q.z] = at(a, t)
      q.shade = 0.91 + 0.135 * sin(3.5 * knTau * t + 0.45 * sin(a)) + 0.039 * sin(6 * a + 2 * t)
      q.u = a * 13
      q.v = t * 14
    },
    { thick: 0.43 },
  )
  const border = short ? 0x96734c : 0xb17a39
  const ring = (v, h) => (t) => at((t - 0.5) * knTau, v, h)
  studioSeam(p, ring(1, 0.14), 94, 0.147, ...use)
  studioSeam(p, ring(0, 0.19), 94, 0.18, ...use)
  if (!short) {
    studioSeam(p, ring(0.035, 0.28), 96, 0.14, 'linen', border)
    studioSeam(p, ring(0.091, 0.21), 96, 0.108, 'linen', border)
  }
  studioStitch(p, ring(0.061, 0.245), 152, 0.09, short ? 0xcdb283 : 0xe4c493)
}

function studioHeadTie(p, hex, dye) {
  const { sin, cos } = Math
  p.on(4).use('wool', hex, dye)
  p.loft(
    [
      [166.3, 9.92, 10.65, 12, 0],
      [171.6, 10.2, 10.9, 12.2, 0],
      [175.8, 8.4, 9, 10.4, -0.2],
      [178.8, 4.8, 4.8, 6.6, -1.2],
      [179.8, 0.8, 0.8, 1.6, -2],
    ],
    { seg: 49, smooth: 4, cap: 't', fold: (a, t) => sin(a * 6 + t * 7) * 0.33 + sin(a * 9 - 3 * t) * 0.24 },
  )
  const at = (t, v, h = 0) => {
    const a = knTau * t,
      drift = 0.68 * sin(a) + 0.26 * cos(2 * a)
    const bulge = 0.29 * sin(v * 10 + 0.6 * sin(a * 3)) + 0.18 * sin(a * 5 + 0.7 * v) + h
    return [sin(a) * (10.87 + bulge), 166.63 + 5.16 * v + drift, cos(a) * (11.88 + bulge) - 0.59]
  }
  p.grid(
    68,
    17,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = at(s, t)
      q.shade = 0.91 + 0.116 * sin(t * 10 + 0.6 * sin(s * knTau * 3))
    },
    { thick: 0.42 },
  )
  for (const v of [0, 1]) studioSeam(p, (t) => at(t, v, 0.14), 76, 0.164, 'wool', hex, dye)
  studioStitch(p, (t) => at(t, 0.08, 0.18), 80, 0.058, 0xc7ad76)
  p.use('wool', hex, dye)
  for (const k of xe) {
    p.tube(
      [
        [k * 0.8, 169.4, -11.8],
        [k * 2, 167.85, -13.81],
        [k * 2.8, 165, -14.8],
        [k * 4.6, 156, -16],
      ],
      [
        [1.5, 0.4],
        [1.76, 0.42],
        [1.9, 0.35],
        [1.7, 0.3],
      ],
      { seg: 9 },
    )
  }
  p.ball(0, 169.4, -12.75, 2.14, 1.84, 1.66, 17, 10)
}

function studioTurban(p, a, b, y0, low, high, turns, R) {
  const { sin, cos, PI } = Math
  for (let j = 0; j < turns; j++) {
    const turn = [2.35, -2.35, 0.2, 1.4][j],
      lean = [3.3, 3.3, 2.2, 3.4][j] * high
    const mid = y0 + [5.8, 5.6, 9.4, 4.8][j] * high,
      w = [4.61, 4.73, 4.3, 3.4][j] * high
    const use = j % 2 ? a : b
    const arc = (s, t, h = 0) => {
      const q = knTau * s + PI
      const y = Math.min(y0 + 13.4 * high, mid + lean * cos(q - turn) + (t - 0.5) * w + 0.21 * sin(4 * q + 2 * t))
      const fold = 0.17 * sin(12.7 * t + sin(q * 3 + j)) + 0.12 * sin(6 * q + t * 2.3)
      const r = R(y + low) + 0.16 + 0.83 * sin(PI * t) + 0.77 * j + fold + h
      return [sin(q) * r, y, cos(q) * (r + 1.29) - 0.36]
    }
    p.on(4).use(...use)
    p.grid(
      90,
      16,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = arc(s, t)
        q.shade = 0.72 + 0.31 * sin(t * PI) + 0.079 * sin(12.7 * t + sin(s * knTau * 3 + j))
        q.u = s * 80
        q.v = t * 4.2
      },
      { thick: 0.4 },
    )
    studioSeam(p, (s) => arc(s, 0.08, 0.15), 94, 0.122, ...use)
    studioSeam(p, (s) => arc(s, 0.9, 0.18), 94, 0.082, 'linen', 0xc59d5a)
    studioStitch(p, (s) => arc(s, 0.82, 0.11), 102, 0.067, 0xe3cd96)
  }
}

// A plate either side of the sight. Lay the cross onto the helmet curve,
// including the brass washers and the dark bores of the breathing holes.
function studioGreatHelm(p, hex, trim) {
  const { cos, sin, exp } = Math
  p.on(4).use('steel', hex)
  const surface = (a, y, d = 0) => {
    const q = knSmooth(150, 170, y)
    const r = 10.92 - 0.24 * q + d
    const f = 13.69 - 1.29 * q + 0.83 * exp(-((sin(a) / 0.134) ** 2))
    return [sin(a) * r, y, cos(a) * (cos(a) > 0 ? f + d : 11.8 + d)]
  }
  const patch = (from, to, bottom, top, n, m, d, thick) => {
    p.grid(
      n,
      m,
      (s, t, q) => {
        const a = knMix(from, to, s)
        ;[q.x, q.y, q.z] = surface(a, knMix(bottom, top, t), d)
      },
      { thick },
    )
  }
  patch(-Math.PI, Math.PI, 150.83, 163.31, 72, 8, 0, 0.49)
  patch(-Math.PI, Math.PI, 165.8, 170.81, 72, 4, 0, 0.49)
  patch(0.84, knTau - 0.84, 163.29, 165.84, 52, 1, 0, 0.44)
  p.loft(
    [
      [170.51, 10.81, 12.57, 12.16, 0],
      [173.6, 10.06, 11.7, 11.38, -0.1],
      [176.6, 9.12, 10.2, 10.3, -0.2],
      [181, 5.9, 6.6, 6.8, -0.3],
      [183.4, 1.6, 1.8, 1.8, -0.4],
    ],
    { seg: 49, smooth: 4, cap: 't' },
  )
  p.use('brass', trim)
  patch(-Math.PI, Math.PI, 169.92, 171.61, 76, 2, 0.31, 0.38)
  patch(-0.092, 0.092, 150.47, 170.56, 10, 7, 0.38, 0.47)
  patch(-1.38, 1.38, 166.52, 167.79, 58, 2, 0.49, 0.47)
  const row = (v, r, limit, a = 0, mat = 'steel', clr = 0x45443c) => {
    studioSeam(p, (t) => surface((t * 2 - 1) * limit, v, a), 56, r, mat, clr)
  }
  row(151, 0.256, Math.PI, 0.21, 'brass', trim)
  row(163.2, 0.194, 0.856, 0.049)
  row(165.91, 0.18, 0.856, 0.055)
  row(171.66, 0.14, Math.PI, 0.26, 'steel', 0x7c6031)
  for (const k of xe) {
    for (const y of [151.91, 161.91, 168.64]) studioPin(p, surface(k * 1.24, y, 0.15), k * 1.24, 0.42, trim)
    for (const y of [150.8, 163.2, 165.87])
      studioSeam(p, (t) => surface(k * (0.11 + 0.73 * t), y, 0.065), 20, 0.084, 'steel', 0x9f9581)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3 + (i === 1 ? 1 : 0); j++) {
        const a = k * (0.29 + 0.2 * i),
          y = 159.51 - j * 2.21 + (i === 1 ? 1.12 : 0)
        p.at(...surface(a, y, 0.02), 0, 0.89 * a, 0, () => {
          p.use('steel', 0x605b4d).ball(0, 0, 0.015, 0.592, 0.646, 0.135, 12, 6)
          p.use('steel', 0x181c1e).ball(0, 0.054, 0.102, 0.461, 0.51, 0.098, 12, 6)
        })
      }
    studioSeam(p, (t) => surface(k * 0.086, 150.87 + 19.12 * t, 0.58), 26, 0.085, 'brass', 0xc09850)
  }
  for (const y of [152, 156.26, 160.42, 167.23]) studioPin(p, surface(0, y, 0.66), 0, y > 166 ? 0.68 : 0.39, trim)
  for (let j = 0; j < 28; j++) studioPin(p, surface((j * knTau) / 28, 170.71, 0.49), (j * knTau) / 28, 0.273, 0x75552c)
}
