// A sallet needs an open line of sight at the pupil, with the bevor behind
// the lower lip of the visor even when the soldier turns on his neck.
function studioSallet(p, hex, visor, bevor, plume, trim) {
  const H = studioCut.portrait
  const { sin, cos, PI, exp } = Math
  const brass = trim || knPot.brass,
    edge = 0x485055
  const n = H ? 46 : 16
  const ridge = (a) => 0.63 * exp(-((sin(a) / 0.112) ** 2))
  p.on(4).use('steel', hex)
  p.loft(
    [
      // Shorten the tail so it can turn above the pauldron and the cloak.
      [159.5, 11, 9.6, 17.2, 0],
      [161.03, 10.98, 10, 16.22, 0],
      [162.4, 10.83, 10.4, 15.48, 0],
      [166.74, 10.74, 11.63, 12.97, 0],
    ],
    { arc: [0.68, knTau - 0.68], seg: H ? 33 : 14, thick: 0.49, smooth: H ? 2 : 1 },
  )
  p.loft(
    [
      [166.3, 10.84, 11.88, 13.36, 0],
      [171.6, 10.37, 11.64, 12.27, 0],
      [177, 8.8, 9.8, 10.4, -0.2],
      [181.6, 5.4, 6, 6.6, -0.4],
      [183.8, 0.63, 0.8, 0.9, -0.6],
    ],
    { seg: n, smooth: H ? 4 : 2, cap: 't', fold: ridge },
  )
  if (bevor) {
    p.on((x, y) => [2, 3, knStep(146, 154, y)]).use('steel', hex)
    const face = (a, y, d = 0) => {
      const height = knStep(144, 153, y)
      const r = 9.71 + 3.8 * (1 - height) ** 2 + 0.26 * knStep(151, 161, y)
      return [
        (r + ridge(a) + d) * sin(a),
        y,
        0.6 - 0.9 * (1 - height) + (12.26 + 1.22 * (1 - height) ** 2 + ridge(a) + d) * cos(a),
      ]
    }
    p.grid(
      H ? 66 : 14,
      // Support the neck blend through a charge without long stretching faces.
      H ? 10 : 8,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = face((s - 0.5) * 3.5, 143.6 + t * 18)
      },
      { thick: 0.51 },
    )
    if (H) {
      for (const y of [147, 151.3, 155.6]) {
        const point = (a, d = 0) => face(a, y + 1.28 * (1 - cos(a)), d)
        studioSeam(p, (t) => point((t - 0.5) * 3.36, 0.05), 44, 0.112, 'steel', edge)
        studioSeam(
          p,
          (t) => point((t - 0.5) * 3.36, 0.09).map((v, i) => v + (i === 1 ? 0.24 : 0)),
          44,
          0.151,
          'steel',
          hex,
        )
        for (const k of xe) studioPin(p, point(k * 1.03, 0.25), k * 1.03, 0.393, brass)
      }
    }
  }
  p.on(4)
  if (visor) {
    const strip = (a, t, upper, d = 0) => {
      const c = cos(a),
        s = sin(a),
        bend = 1 - c
      const y = upper ? 166.08 + t * 6.28 + 0.48 * bend : 159.34 + 3.68 * t + 1.12 * bend
      const width = upper ? 11.74 - 0.83 * t : 11.06 + 0.36 * t
      const nose = upper ? 13.69 - 1.79 * t : 12.85 + 1.3 * t
      const r = 0.61 * exp(-((a / 0.21) ** 2)) + 0.23 * cos(PI * t) + d
      return [s * (width + r), y, 0.61 + c * (nose + r)]
    }
    for (const upper of [false, true]) {
      const at = (s, t, d) => strip(2.94 * (s - 0.5), t, upper, d)
      p.use('steel', hex)
      p.grid(
        H ? 52 : 14,
        H ? 6 : 2,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = at(s, t, 0)
          q.shade = 0.89 + 0.11 * t - 0.08 * cos(s * 9 + t * 0.6)
        },
        { thick: 0.51 },
      )
      const border = upper ? 0 : 1
      studioSeam(p, (t) => at(t, border, 0.02), H ? 40 : 12, 0.17, 'steel', edge)
      if (H) {
        studioSeam(p, (t) => at(t, upper ? 0.037 : 0.947, 0.089), 44, 0.089, 'steel', hex)
        for (const k of xe) {
          for (let i = 0; i < 4; i++) {
            const a = k * (0.6 + 0.24 * i)
            studioPin(p, strip(a, upper ? 0.84 : 0.26, upper, 0.12), a, 0.216, brass)
          }
        }
      }
    }
    for (const k of xe) {
      p.use('steel', hex)
      p.grid(
        H ? 14 : 5,
        3,
        (s, t, q) => {
          const a = k * (0.708 + s * 0.76)
          const lo = strip(a, 0.88, false, 0.12),
            hi = strip(a, 0.09, true, 0.12)
          ;[q.x, q.y, q.z] = lo.map((v, i) => knMix(v, hi[i], t))
        },
        { flip: k < 0, thick: 0.45 },
      )
      p.use('brass', brass)
      p.ball(k * 11.55, 168.38, 3.72, 0.72, 1.36, 1.36, H ? 20 : 7, H ? 14 : 4)
      if (H) {
        studioPin(p, [k * 12.17, 168.38, 3.72], (k * PI) / 2, 0.667, hex)
        // Dark, recessed ventilation holes with a rolled metal lip.
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < 4; i++) {
            const a = k * (0.175 + 0.109 * i + j * 0.045),
              t = 0.32 + j * 0.262
            const q = strip(a, t, false, 0.069)
            p.at(...q, -0.28, a, 0.03, () => {
              p.use('steel', 0x11171c)
              p.ball(0, 0, 0.025, 0.329, 0.339, 0.082, 10, 5)
              studioSeam(
                p,
                (t) => [0.363 * sin(t * knTau), 0.363 * cos(t * knTau), 0.043],
                12,
                0.062,
                'steel',
                0x758089,
              )
            })
          }
      }
    }
  }
  if (trim) {
    const band = (a, t, d = 0) => {
      const r = 10.75 - 0.48 * t + 0.61 * exp(-((sin(a) / 0.18) ** 2)) + d
      return [r * sin(a), 172.27 + t * 2.14, (r + (cos(a) > 0 ? 1.32 : 1.94)) * cos(a) - 0.04 - 0.02 * t]
    }
    p.use('brass', trim)
    p.grid(
      H ? 96 : 24,
      2,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = band(s * knTau, t)
      },
      { thick: 0.45 },
    )
    if (H) {
      for (const t of [0.16, 0.81]) studioSeam(p, (s) => band(s * knTau, t, 0.045), 96, 0.082, 'brass', 0xe3be77)
      for (let i = 0; i < 20; i++) {
        const a = (i * knTau) / 20
        studioPin(p, band(a, 0.5, 0.04), a, 0.208, 0xbf9047)
      }
    }
  }
  if (H) {
    p.on(4)
    studioSeam(
      p,
      (s) => {
        const a = 0.68 + (knTau - 1.36) * s
        return [11 * sin(a), 159.56, (cos(a) > 0 ? 9.6 : 17.2) * cos(a)]
      },
      40,
      0.29,
      'brass',
      brass,
    )
  }
  if (plume) knPlume(p, 182, -6, { len: plume, hex: 1, dye: 1 })
}
// A linen ruff is a strip folded back and forth under the jaw; one
// continuous hem runs from the collar around each loop and back again.
function studioRuff(p, big, cream) {
  const H = studioCut.portrait
  const { sin, cos, PI } = Math
  const folds = H ? 28 : 15
  const cloth = (s, t, q = 0) => {
    const a = s * knTau,
      c = cos(a),
      b = a * folds
    const wave = sin(b + 0.12 * cos(3 * a)),
      radius = 6.65 + (5.16 + big) * t + 0.26 * cos(2 * b) * t
    const y = 152.27 - 1.93 * c + 0.37 * t + 0.16 * sin(3 * a) + (0.24 + 0.99 * t) * wave
    const tang = -0.104 * sin(2 * b) * t
    return [(radius + q) * sin(a) + tang * c, y, (radius + 0.64 + q) * c - tang * sin(a) - 0.5]
  }
  p.on(knNeckBone)
  p.use('linen', cream)
  p.loft(
    [
      [148, 8.8, 8.2, 8.8, -1],
      [150.6, 8.5, 8.3, 8.4, -0.7],
      [152.78, 7.82, 8, 8.3, -0.5],
    ],
    { seg: H ? 38 : 14, tilt: -0.19, thick: 0.33 },
  )
  p.grid(
    folds * (H ? 10 : 4),
    H ? 4 : 1,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = cloth(s, t)
      q.shade = 0.49 + 0.49 * t + 0.14 * cos(knTau * folds * s)
      q.u = 75 * s
      q.v = t * 4
    },
    { flip: true, thick: H ? 0.161 : 0 },
  )
  if (H) {
    studioSeam(p, (s) => cloth(s, 1, 0.052), folds * 10, 0.119, 'linen', 0xf4e3bf)
    studioStitch(p, (s) => cloth(s, 0.975, 0.184), folds * 6, 0.041, 0xc3a577)
  }
}

// Lay the crest along the horsehair rather than using the feather tile,
// which puts a repeating chevron across the whole brush at portrait scale.
function studioCrest(p, cross, h, hex, dye, tail) {
  const { sin, cos, PI } = Math,
    roll = knRand(3126)
  const at = (s, t, x) => {
    const a = cross ? knMix(0.12, PI - 0.12, s) : knMix(0.62, 3.4, s)
    const length = h * (cross ? 0.84 + 0.2 * sin(PI * s) : 0.7 + 0.38 * sin(PI * Math.min(1, s * 1.05)))
    const r = length * t * (0.98 + 0.02 * sin(39 * s) + 0.018 * sin(171 * s))
    return [
      x * (1.18 + 0.85 * t * t) * (0.85 + 0.25 * sin(PI * s)),
      169.8 + sin(a) * (14.4 + r),
      cos(a) * ((cross ? 11.2 : 12.6) + r) - 0.3,
    ]
  }
  const lay = () => {
    p.use('hair', hex, dye)
    const profile = [
      [-0.97, 0],
      [-1, 0.3],
      [-1, 0.89],
      [-0.79, 0.992],
      [-0.39, 1],
      [0.34, 1],
      [0.8, 0.987],
      [1, 0.91],
      [1, 0.39],
      [0.98, 0],
    ]
    p.grid(96, profile.length - 1, (s, t, q, i, j) => {
      const [x, y] = profile[j]
      ;[q.x, q.y, q.z] = at(s, y, x)
      q.u = s * 72
      q.v = h * y + x * 0.55
      q.shade = 0.43 + 0.77 * y + 0.12 * cos(s * 170) + 0.135 * sin(s * 235)
    })
    for (const k of xe)
      for (let j = 0; j < 230; j++) {
        const s = (j + roll()) / 230
        const t = 0.22 + 0.52 * roll(),
          u = 0.968 + 0.103 * roll(),
          v = k * (0.81 + 0.14 * roll())
        const line = [at(s, t, v), at(s + 0.003, 0.54 * (t + u), v * 1.24), at(s + 0.008 * roll(), u, v * 1.19)]
        p.use('hair', hex, dye)
        p.tube(line, [0.115, 0.102, 0.016], { seg: 3, cap: '' })
      }
    p.on(4)
    studioSeam(p, (s) => at(s, 0, 0), 38, 1.47, 'brass', knPot.brass)
    for (const k of xe) {
      studioSeam(p, (s) => at(s, 0.16, 1.04 * k), 38, 0.272, 'brass', 0xa0763e)
      for (let i = 0; i < 12; i++) {
        const position = at((i + 0.5) / 12, 0.054, 1.23 * k)
        p.use('brass', 0xc7a35a)
        p.ball(...position, 0.31, 0.28, 0.28, 8, 5)
      }
    }
  }
  p.on(25)
  if (cross) p.at(0, 0, 0, 0, PI / 2, 0, lay)
  else {
    lay()
    if (tail) {
      p.on(25).use('hair', hex, dye)
      for (let i = 0; i < 36; i++) {
        const a = (i * knTau) / 36,
          r = roll()
        p.tube(
          [
            [cos(a) * 0.81, 168, -13.97 + sin(a)],
            [cos(a) * 1.72, 160, -18.76 + sin(a) * 1.77],
            [cos(a) * 2.13, 151, -20.47 + sin(a) * 2.18],
            [0.17 + cos(a) * 1.43, 140.8 - r * 3.66, -20 + sin(a) * 1.24],
          ],
          [0.43, 0.53, 0.5, 0.055],
          { seg: 4, smooth: 2 },
        )
      }
    }
  }
  p.on(4)
}
function studioRomanCheek(p, plate, k, trim, metal, hex) {
  const point = (s, t, r = 0.14) => {
    const pt = {}
    plate(s, t, pt, r)
    return [pt.x, pt.y, pt.z]
  }
  p.on((x, y) => [3, 4, 0.55 + 0.45 * knStep(152, 163, y)]).use(metal, hex)
  p.grid(14, 31, platePoint, { thick: 0.46, flip: k < 0 })
  function platePoint(s, t, q) {
    plate(s, t, q)
  }
  for (const u of [0, 1]) {
    studioSeam(p, (t) => point(u, t), 35, 0.284, 'brass', trim)
    studioSeam(p, (s) => point(s, u), 16, 0.264, 'brass', trim)
  }
  for (const t of [0.12, 0.45, 0.72, 0.95])
    for (const s of [0.17, 0.88]) {
      studioPin(p, point(s, t, 0.16), k * (0.5 + s * 0.89), 0.235, trim)
    }
  const rx = 0.31,
    ry = 0.132
  const line = (t, g) => point(0.48 + rx * g * Math.sin(t * knTau), 0.455 + ry * g * Math.cos(t * knTau), 0.19)
  for (const g of [0.65, 1]) studioSeam(p, (t) => line(t, g), 24, 0.123, 'brass', trim)
  studioPin(p, point(0.48, 0.455, 0.17), k * 0.79, 0.65, trim)
}
function studioMorion(p, brim, crest, hex, trim, comb) {
  const { sin, cos, PI } = Math,
    brass = trim || knPot.brass
  const at = (s, t, d = 0) => {
    const q = brim(s, t, {}, d)
    return [q.x, q.y, q.z]
  }
  p.on(4).use('steel', hex)
  p.grid(68, 10, (s, t, q) => brim(s, t, q), { thick: 0.48 })
  p.loft(
    [
      [168.8, 10.3, 12.4, 12.4, 0],
      [174, 10.1, 11.9, 11.9, 0],
      [180, 7.9, 9.2, 9.2, 0],
      [184.6, 3.2, 4.4, 4.4, 0],
      [185.6, 0.8, 1.2, 1.2, 0],
    ],
    { seg: 48, smooth: 4, cap: 't' },
  )
  p.grid(
    48,
    6,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = crest(s * PI, t)
      q.x = 0.61
    },
    { thick: 1.22 },
  )
  if (trim) {
    p.use('gild', trim)
    p.loft(
      [
        [169.4, 10.82, 12.92, 12.92, 0],
        [172, 10.65, 12.75, 12.75, 0],
      ],
      { seg: 52, thick: 0.43 },
    )
    for (const k of xe) {
      studioSeam(
        p,
        (s) => {
          const [, y, z] = crest(s * PI, 0.8)
          return [k * 0.68, y, z]
        },
        42,
        0.128,
        'brass',
        trim,
      )
    }
    studioSeam(p, (s) => crest(s * PI, 1), 48, 0.737, 'gild', trim)
    studioSeam(p, (s) => at(s, 0, 0.07), 68, 0.388, 'brass', trim)
    studioSeam(p, (s) => at(s, 0.125, 0.06), 68, 0.144, 'brass', trim)
    for (let i = 0; i < 18; i++) {
      const a = ((i + 0.5) * knTau) / 18
      studioPin(p, [10.81 * sin(a), 170.56, 12.87 * cos(a)], a, 0.673, 0xc99852)
    }
  }
  for (const k of xe) {
    const web = [
      [k * 9.7, 169, 3.14],
      [k * 8.46, 163.45, 4.36],
      [k * 7.74, 158.43, 5.57],
      [k * 6.48, 155.48, 6.79],
      [k * 3.81, 153.46, 8.19],
      [k * 1.96, 152.64, 8.56],
      [0, 152.38, 8.61],
    ]
    const band = (t, b, d) => {
      const [x, y, z] = studioFollow(web, t),
        a = (1 - t) * 1.06
      return [x + k * (d * sin(a) + b * (1 - t) * 0.53), y + b * t, z + d * cos(a) - b * (1 - t)]
    }
    p.use('leather', 0x493124)
    p.grid(
      24,
      4,
      (s, t, q) => {
        ;[q.x, q.y, q.z] = band(s, (t - 0.5) * 1.43, 0.098 * sin(t * PI))
      },
      { flip: k < 0, thick: 0.32 },
    )
    for (const u of [-0.56, 0.56]) studioStitch(p, (t) => band(t, u, 0.13), 28, 0.04, 0xab8556)
    studioPin(p, band(0.23, 0, 0.18), k * 0.89, 0.38, brass)
  }
}
