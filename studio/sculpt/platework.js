// Plain peened rivets for armour and leatherwork. The washer is slightly
// wider than the head and darkens the join without a baked texture.
function studioRivet(p, pt, r, hex = 0x99825e, mat = 'brass') {
  p.use('leather', 0x3d3025).ball(...pt, r * 1.13, r * 1.13, r * 0.95, 8, 4)
  p.use(mat, hex).ball(...pt, r, r, r * 1.22, 9, 5)
}
function studioCuirass(p, shape, back, lo, hi, trim, mat) {
  const steel = mat === 'steel',
    rome = lo === 121,
    color = trim || (rome ? 0xbaa166 : 0xa9aeb3),
    metal = trim || rome ? 'brass' : 'steel',
    dark = steel ? 0x383d43 : 0x3d291d,
    at = (u, v, offset = 0.14) => {
      const q = {}
      shape(u, v, q)
      const a = (u - 0.5) * 3.24 + (back ? Math.PI : 0)
      return [q.x + offset * Math.sin(a), q.y, q.z + offset * Math.cos(a)]
    }
  // A rolled top lip curves round the neck opening. A second, finer cut
  // catches the reflected light even with the head turned into the collar.
  for (const h of [0, 1]) {
    studioSeam(p, (t) => at(t, h, 0.06), 58, trim ? 0.41 : 0.269, metal, color)
    studioSeam(p, (t) => at(t, h ? 0.967 : 0.03, 0.105), 56, 0.095, 'steel', dark)
    for (let i = 0; i < 10; i++) {
      const s = 0.05 + 0.1 * i
      if ((h && s > 0.32 && s < 0.68) || (!back && rome && !h)) continue
      studioRivet(p, at(s, h ? 0.923 : 0.073, 0.08), 0.281, trim || 0xa6916b)
    }
  }
  for (const k of xe) {
    const side = (q, h, d) => at(0.5 + k * q, h, d)
    for (const s of [0.472, 0.484])
      studioSeam(
        p,
        (t) => side(s, t, 0.1),
        23,
        s > 0.48 ? 0.192 : 0.074,
        s > 0.48 ? metal : 'steel',
        s > 0.48 ? color : dark,
      )
    if (!back && steel && !rome) {
      // Tapered fluting opening out of the low central point of the breast.
      for (let i = 0; i < 4; i++) {
        const line = (t) => [
          0.026 + 0.033 * i + (0.048 + 0.044 * i) * Math.pow(t, 1.55),
          0.128 + 0.034 * i + (0.72 - 0.087 * i) * t,
        ]
        const edge = (s, t) => {
          const [a, h] = line(t),
            v = Math.sin(t * Math.PI) ** 0.52
          return side(a + s * 0.011 * v, h, 0.084 + v * 0.42 * (1 - Math.abs(s)))
        }
        p.use('steel', 0xb3bac1)
        p.grid(
          4,
          19,
          (s, t, q) => {
            ;[q.x, q.y, q.z] = edge(2 * s - 1, t)
            q.shade = 0.72 + s * 0.29
          },
          { flip: k === -1 },
        )
        studioSeam(p, (t) => edge(-0.97, 0.05 + t * 0.9), 20, 0.067, 'steel', 0x50565a)
      }
    }
    // Hinge leaves and rivets sit on the actual side of the two plates.
    for (const h of [0.25, 0.68]) {
      p.use('leather', 0x453324)
      p.grid(
        10,
        3,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = side(0.396 + s * 0.098, h + (t - 0.5) * 0.088, 0.27)
          o.shade = 0.75 + 0.25 * t
        },
        { flip: k < 0, thick: 0.19 },
      )
      for (const s of [0.414, 0.459]) studioRivet(p, side(s, h, 0.39), 0.353, 0xb1965f)
      studioSeam(p, (t) => side(0.485, h + 0.084 * (t - 0.5), 0.47), 6, 0.42, 'brass', 0xa17e49)
    }
  }
  if (!back && steel && !rome) {
    studioSeam(p, (t) => at(0.5, 0.054 + 0.907 * t, 0.09), 32, 0.196, 'steel', 0xc8cfd0)
  }
}
function studioPauldron(p, shape, rows, trim, u0) {
  const cap = rows > 2,
    color = trim || 0xb2b8bc,
    part = trim ? 'brass' : 'steel'
  const at = (u, v, d = 0) => {
    const q = {}
    shape(u, v, q, d)
    return [q.x, q.y, q.z]
  }
  const edge = trim && u0 > 0 ? 0.47 : 0.1
  studioSeam(p, (s) => at(s, 0.991, edge), cap ? 36 : 24, cap ? 0.262 : 0.183, part, color)
  studioSeam(p, (s) => at(s, cap ? 0.865 : 0.665, 0.124), cap ? 36 : 24, 0.083, 'steel', 0x383a42)
  if (u0 < 0) return
  for (const s of cap ? [0.043, 0.18, 0.82, 0.957] : [0.07, 0.93]) {
    const v = cap ? 0.784 : 0.461
    studioRivet(p, at(s, v, 0.19), cap ? 0.405 : 0.332, trim || 0xa78653)
  }
  if (!cap) return
  for (const k of xe) {
    studioSeam(p, (t) => at(0.5 + k * 0.489, t, 0.035), 17, 0.187, part, color)
    for (let i = 0; i < 3; i++) {
      const line = (t, u) => at(0.5 + k * (0.062 + 0.088 * i + 0.128 * t * t + u), 0.12 + 0.697 * t, 0.12)
      studioSeam(p, (t) => line(t, 0), 17, 0.117, 'steel', 0x555856)
      studioSeam(p, (t) => line(t, 0.007), 17, 0.103, part, color)
    }
  }
}
function studioHub(p, k, x, y, z, trim, knee) {
  p.at(x, y, z, 0, (k * Math.PI) / 2, 0, () => {
    const at = (t, r, h = 0) => {
      const a = knTau * t,
        d = (knee ? 5.2 : 6.4) * r
      return [Math.cos(a) * d, Math.sin(a) * d * (knee ? 1 : 1.1), (knee ? 1.6 : 1.4) - r * r * (knee ? 2.4 : 2.2) + h]
    }
    studioSeam(p, (t) => at(t, 0.934, 0.085), 36, 0.21, trim ? 'brass' : 'steel', trim || 0xb6bcbf)
    studioSeam(p, (t) => at(t, 0.849, 0.115), 36, 0.083, 'steel', 0x464a4c)
    for (let i = 0; i < 6; i++) studioRivet(p, at(i / 6, 0.693, 0.092), 0.27, trim || 0xb4996e)
    if (!trim || knee) studioRivet(p, at(0, 0, 0.074), 0.826, trim || 0xafaa94)
  })
}
function studioGauntlet(p, k, b, mat, hex, dye, trim) {
  p.on(knArmBone(k))
  for (const [y, x, z] of [
    [8.93, 6.38, 6.59],
    [7.94, 6.02, 6.19],
    [0.85, 4.09, 4.43],
  ]) {
    studioSeam(
      p,
      (t) => [x * Math.sin(t * knTau), y, z * Math.cos(t * knTau)],
      36,
      y === 7.94 ? 0.094 : 0.23,
      y === 7.94 ? 'steel' : trim ? 'brass' : mat,
      y === 7.94 ? 0x454445 : trim || 0x999c9c,
    )
  }
  for (const a of [-1.25, -0.5, 0.5, 1.25]) {
    studioRivet(p, [k * 5.92 * Math.cos(a), 7.13, 6.15 * Math.sin(a)], 0.284, trim || 0xb4986a)
  }
  // Four staggered lames. Ribs continue over each row of the closed fist.
  p.on(b + 2)
  const plate = [
    [2.6, -1.4],
    [4.3, -4.8],
    [4.6, -7],
    [3.7, -9],
    [1.2, -10],
    [-1.6, -9.6],
  ]
  for (let j = 1; j < plate.length; j++) {
    const start = plate[j - 1],
      end = plate[j]
    const pt = (s, t, d = 0) => {
      const e = 2 * s - 1,
        r = 1 - 0.16 * e * e,
        n = Math.sin(4 * Math.PI * s) ** 2
      const x = knMix(start[0], end[0], t) * r + 0.37 * (1 - t)
      const l = knMix(start[1] + 0.37, end[1], t)
      const a = Math.atan2(start[0] - end[0], start[1] - end[1])
      const relief = n * (j === 1 ? 0.24 : 0.382) + d
      return [k * (x + Math.cos(a) * relief), l - Math.sin(a) * relief, 4.9 * e]
    }
    p.use(mat, hex, dye)
    p.grid(
      24,
      3,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = pt(s, t)
        o.shade = 0.69 + 0.23 * t + 0.08 * Math.sin(4 * Math.PI * s) ** 2
      },
      { flip: k > 0, thick: 0.405 },
    )
    studioSeam(p, (s) => pt(s, 1, 0.085), 24, 0.115, 'steel', 0xc0c5c5)
    if (j < 4) for (const s of [0.066, 0.934]) studioRivet(p, pt(s, 0.6, 0.16), 0.206, trim || 0xae925c)
  }
}

// Strap hardware is kept open. The strap passes through the frame, under
// the tongue and through a keeper before turning down towards the thigh.
function studioFrame(p, w, h, r, hex, mat = 'brass', bar = true) {
  const pos = (t) => {
    const a = t * knTau
    const corner = (v) => Math.sign(v) * Math.abs(v) ** 0.45
    return [corner(Math.sin(a)) * w, corner(Math.cos(a)) * h, 0.06]
  }
  p.use(mat, hex).tube(studioPath(32, pos), r, { seg: 8, cap: '' })
  if (bar)
    p.tube(
      [
        [-w, 0, 0.12],
        [-w * 0.63, 0, r + 0.09],
        [w * 0.77, 0, r + 0.11],
        [w * 0.98, 0, r * 0.66],
      ],
      [r, r * 0.69, r * 0.69, r * 0.86],
      { seg: 7 },
    )
}
function studioBuckle(p, y, off, h, hex, metal, tail) {
  const w = knWaist(y),
    face = w[1] + w[3] + off + 0.5
  const worn = Math.max(knWorn(p, 0, y), knWorn(p, 0, y + 2.4))
  const z = face + knClamp(worn + 0.1 - off, 0, 4) + 0.53
  p.on(knSkirtBone)
  const spot = (a, h, r) => {
    const v = y + h,
      b = knWaist(v),
      d = Math.max(knWorn(p, a, v), knWorn(p, a, v + 2.4)),
      gap = off + 0.5 + knClamp(d + 0.1 - off, 0, 4) + r
    const c = (t) => Math.sign(t) * Math.abs(t) ** 0.89
    return [(b[0] + gap) * c(Math.sin(a)), v, b[3] + (b[1] + gap) * c(Math.cos(a))]
  }
  for (const k of xe) {
    const edge = (t) => spot(k * (0.092 + t * 1.26), 0.41 * h, 0.018)
    const under = (t) => spot(k * (0.092 + t * 1.25), -0.41 * h, 0.018)
    for (const f of [edge, under]) {
      studioSeam(p, f, 32, 0.081, 'leather', 0x996443)
      studioStitch(p, f, 30, 0.049, 0xc7945a)
    }
    for (const theta of [0.394, 0.645, 0.889, 1.12]) {
      const q = spot(k * theta, 0, 0.09)
      p.at(...q, 0, k * theta, 0, () => {
        p.use('leather', 0x291d13).ball(0, 0, 0.03, 0.29, 0.295, 0.065, 8, 4)
        if (k < 0 || theta > 0.73) studioRivet(p, [0, 0, 0.06], 0.278, metal)
      })
    }
  }
  p.on(knB.hips, knB.belly, 0.5)
  p.at(0, y, z, 0, 0, 0.026, () => {
    p.use('leather', hex)
    p.box(0.47, 0, -0.5, 6.31, h * 0.88, 0.49)
    studioFrame(p, 2.57, h * 0.55, 0.337, metal)
    for (const k of xe) {
      p.use('brass', metal)
      p.tube(
        [
          [-2.58, k * 0.53, 0.07],
          [-2.58, k * h * 0.385, 0.07],
        ],
        0.459,
        { seg: 10 },
      )
      p.ball(2.55, k * (h * 0.55 - 0.19), 0.073, 0.401, 0.41, 0.416, 10, 5)
    }
    p.use('leather', 0x382015)
    p.box(-3.88, 0, -0.55, 1.01, h * 1.127, 1.06)
    for (const i of xe) studioRivet(p, [-3.87, h * 0.308 * i, 0.025], 0.217, metal)
  })
  if (!tail) return
  p.on(knB.front)
  const mid = (s, t, d = 0) => {
    const a = knStep(0, 0.19, t),
      b = knStep(0.58, 1, t),
      width = (1 - 0.2 * b) * h * 0.426
    return [
      2.52 + 1.61 * a + 0.38 * Math.sin(4.1 * t) + width * s,
      y + 0.14 - 16.44 * t + 1.244 * s * s * b,
      z - 0.72 + 1.26 * a + 0.74 * t - 0.245 * s * s + d,
    ]
  }
  p.use('leather', hex)
  p.grid(
    6,
    28,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = mid(s * 2 - 1, t)
      o.shade = 0.67 + 0.33 * knStep(0, 0.2, t)
    },
    { thick: 0.415, flip: true },
  )
  for (const k of xe) studioStitch(p, (t) => mid(0.82 * k, 0.124 + 0.75 * t, 0.06), 16, 0.057, 0xb08b5d)
  p.use('brass', metal)
  p.grid(
    8,
    3,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = mid(s * 2 - 1, 0.886 + 0.116 * t, 0.12)
    },
    { thick: 0.231, flip: true },
  )
  studioRivet(p, mid(0, 0.91, 0.15), 0.237, metal)
}
function studioPurse(p, y, off, metal) {
  p.on(knB.hips, knB.thighR, 0.4)
  p.at(-13.4 - off, y - 7, 7, 0, -0.75, -0.058, () => {
    for (const k of xe) {
      p.use('leather', 0x4b2e1d)
      p.tube(
        [
          [k * 2.64, 3.16, -1.6],
          [k * 2.73, 8.29, -2.25],
          [k * 2.75, 9.11, -3.21],
          [k * 2.75, 6.21, -3.81],
        ],
        [[0.885, 0.25]],
        { seg: 8 },
      )
    }
    p.use('leather', 0x915a39)
    p.loft(
      [
        [-5.53, 3.86, 2.19],
        [-4.74, 4.84, 2.53],
        [-2.74, 5.16, 2.82],
        [2.28, 4.9, 2.56],
        [4.23, 4.52, 2.13],
        [4.86, 4.17, 1.93],
      ],
      { square: 3.12, seg: 24, cap: 'bt', smooth: 2 },
    )
    const flap = (s, t, d = 0) => {
      const a = s * 1.26
      return [
        5.1 * Math.sin(a),
        5.16 - 6.31 * t + s * s * 1.595 * t,
        2.8 - 0.58 * s * s + 0.535 * t - 2.7 * Math.pow(1 - t, 7) + d,
      ]
    }
    p.use('leather', 0x523626)
    p.grid(
      24,
      10,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = flap(2 * s - 1, t)
        o.shade = 0.92 + 0.18 * Math.sin(t * 4)
      },
      { flip: true, thick: 0.315 },
    )
    studioSeam(p, (t) => flap(2 * t - 1, 1), 30, 0.152, 'leather', 0x6e4726)
    studioStitch(p, (t) => flap(1.91 * t - 0.955, 0.933, 0.028), 16, 0.061, 0xc49959)
    p.use('leather', 0x774429)
    p.tube(
      [
        [0, 2.8, 3.18],
        [0, 1.23, 3.62],
        [0, -1.29, 3.69],
        [0, -3.35, 3.17],
      ],
      [
        [1.038, 0.22],
        [0.97, 0.23],
        [0.94, 0.28],
        [0.68, 0.251],
      ],
      { seg: 12, up: [0, 0, 1] },
    )
    p.at(0, -1.55, 3.96, 0, 0, 0, () => studioFrame(p, 1.09, 1, 0.161, metal))
    studioRivet(p, [0, 1.79, 3.817], 0.314, metal)
  })
}
function studioBaldric(p, k, on, wide, hex, tuck = 0) {
  for (const front of [1, 0]) {
    const face = front ? 1 : -1
    const at = (v, t, d = 0) => {
      const x = k * knMix(12.6, -16.6, t) + 0.798 * wide * v,
        y = knMix(146.5, 106, t) - k * 0.58 * wide * v
      const q = on(x, y, front)
      return [q[0], q[1], q[2] + face * (0.26 + 0.11 * (1 - v * v) + d)]
    }
    p.use('leather', hex)
    p.grid(
      6,
      38,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(2 * s - 1, t)
        o.shade = 0.84 + 0.12 * Math.sin(s * Math.PI)
      },
      { thick: 0.51, flip: front === 1 },
    )
    const start = at(0, 0)
    p.tube([[k * (12.6 - tuck), 150.8, -0.98], [k * (12.75 - tuck), 150.31, 0.67 * start[2]], start], [[wide, 0.51]], {
      seg: 8,
      up: [0, 1, 0],
    })
    for (const s of xe) {
      studioSeam(p, (t) => at(s * 0.96, t), 44, 0.097, 'leather', 0x5a351d)
      studioStitch(p, (t) => at(s * 0.782, t, 0.043), 54, 0.063, 0xc3a579)
    }
    if (!front) continue
    const T = 0.261
    p.at(...at(0, T, 0.17), -0.147, 0.273 * k, -k * 0.623, () => {
      p.at(0, 0, 0.15, 0, 0, Math.PI / 2, () => studioFrame(p, 2.171, wide + 0.245, 0.255, 0xac8c54))
      for (const h of [3.49, -3.78]) p.use('leather', 0x41291a).box(0, h, 0.056, wide * 2 + 0.225, 0.761, 0.487)
    })
    for (const t of [0.142, 0.409, 0.451, 0.498, 0.543]) studioRivet(p, at(0, t, 0.094), 0.191, 0xb09055)
  }
}
function studioScabbard(p, len, hex, hilt) {
  const z = (t) => 3.02 - 1.38 * t,
    x = (t) => 1.14 - 0.47 * t
  p.use('leather', hex)
  p.loft(
    [
      [-len, 0.68, 1.67],
      [-len * 0.4, 0.95, 2.534],
      [0, 1.14, 3.02],
      [4, 1.14, 3.04],
    ],
    { square: 2.58, seg: 16, cap: 'bt' },
  )
  for (const k of xe) {
    const path = (t) => [k * (x(t) + 0.04), -t * len, z(t) * 0.35]
    studioSeam(p, path, 36, 0.141, 'leather', 0x4b3322)
    studioStitch(p, path, 46, 0.069, 0x997452)
  }
  p.use('brass', 0xac925a).loft(
    [
      [-len - 1.52, 0.53, 0.81],
      [-len + 0.83, 0.919, 1.97],
      [-len + 6.39, 1.01, 2.13],
    ],
    { seg: 18, cap: 'bt', smooth: 2 },
  )
  for (const y of [-len + 6.49, -7, 2.9, 4.16]) {
    const t = Math.max(0, -y / len)
    studioFitting(p, y, 1.06, x(t) + 0.414, z(t) + 0.39, 0xb59a61, 'brass', 0, 16)
  }
  if (!hilt) return
  studioFitting(p, 5.1, 1.42, 1.71, 8.39, 0x868787, 'steel')
  studioBind(p, 5.74, 17.94, 1.3, 1.66, 0x241a14, 0x502f1e, 10)
  studioFitting(p, 17.93, 0.773, 1.57, 1.93, 0x9c7945)
  p.use('steel', 0xb6b8b7).ball(0, 19.37, 0, 1.49, 2.18, 2.21, 18, 10)
}

// Corbridge-style lames. Plate edges, ties and pegs follow one waist
// profile, so the closures remain centred even as the soldier leans.
function studioLorica(p, n, hex, trim) {
  p.on(knTorsoBone)
  const curve = (v) => Math.sign(v) * Math.abs(v) ** 0.9
  for (let i = 0; i < n; i++) {
    const y0 = 96.4 + i * 5.7
    const at = (a, t, h = 0) => {
      const y = y0 + t * 6.41,
        w = knWaist(Math.max(98, y))
      const r = 2.71 + 1.02 * Math.sin(Math.PI * (0.3 + t * 0.7)) - 0.9 * t * t + h
      return [(w[0] + r) * curve(Math.sin(a)), y, w[3] + (w[Math.cos(a) > 0 ? 1 : 2] + r) * curve(Math.cos(a))]
    }
    for (const k of xe) {
      p.use('steel', hex)
      p.grid(
        36,
        8,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = at(k * knMix(0.018, Math.PI - 0.011, s), t)
          o.shade = 0.76 + 0.29 * Math.sin(0.45 + t * 3.15)
        },
        { flip: k < 0, thick: 0.33 },
      )
      studioSeam(p, (s) => at(k * (0.02 + s * 3.11), 0.02, 0.02), 36, 0.121, 'steel', 0xb0b5b4)
      for (const a of [0.56, 1.67, 2.76]) {
        studioRivet(p, at(k * a, 0.385, 0.038), 0.313, trim)
      }
      const eye = at(k * 0.1, 0.51, 0.19)
      p.at(...eye, -0.128, k * 0.125, 0, () => {
        p.use('brass', trim)
        p.slab(
          [
            [-1.36, -0.73],
            [0, -1.07],
            [1.36, -0.69],
            [1.36, 0.69],
            [0, 1.07],
            [-1.36, 0.73],
          ],
          -0.14,
          0.45,
        )
        studioSeam(
          p,
          (t) => [-k * 0.925, 1.75 * (t - 0.5), 0.23 + 0.934 * Math.sin(t * Math.PI)],
          12,
          0.215,
          'brass',
          trim,
        )
        studioRivet(p, [k * 0.751, 0, 0.38], 0.25, 0x726239)
      })
    }
    const d = at(0, 0.51, 0.77)
    p.at(...d, 0, 0, 0.135 * (i % 2 ? 1 : -1), () => {
      for (const k of xe)
        studioSeam(
          p,
          (t) => [-2.13 + t * 4.26, 0.25 * k + 0.209 * Math.sin(knTau * t), 0.32 * k * Math.cos(knTau * t)],
          22,
          0.175,
          'leather',
          0x6c4126,
        )
    })
  }
  // Paired hinges attach the top plates. The folded tabs throw short
  // shadows and the split runs up to the shallow neck cut.
  for (const k of xe) {
    for (const y of [128, 139.6]) {
      const w = knWaist(y),
        z = w[3] + (w[1] + 2.3 + 1.9 * Math.sin(Math.PI * (((y - 121) / 25) * 0.9 + 0.05))) * 0.93
      p.at(k * 8.4, y, z, y > 133 ? -0.2 : 0.1, k * 0.342, 0, () => {
        for (const j of xe) {
          p.at(0, j * 0.56, 0.11, 0, 0, j === 1 ? 0 : Math.PI, () => {
            p.use('brass', trim)
            p.slab(
              [
                [-1.17, -0.45],
                [1.17, -0.45],
                [1.5, 1.1],
                [0.84, 1.6],
                [0.47, 2.15],
                [0, 2.41],
                [-0.47, 2.15],
                [-0.84, 1.6],
                [-1.5, 1.1],
              ],
              0,
              0.35,
            )
            for (const u of xe) studioRivet(p, [0.83 * u, 0.76, 0.26], 0.236, 0x745229)
            studioRivet(p, [0, 1.62, 0.26], 0.281, trim)
          })
        }
        p.use('brass', 0xc5a464).tube(
          [
            [-1.65, 0, 0.31],
            [1.65, 0, 0.31],
          ],
          0.397,
          { seg: 10 },
        )
        for (const d of xe)
          p.use('steel', 0x484139).tube(
            [
              [d * 0.48, 0, 0.31],
              [d * 0.62, 0, 0.31],
            ],
            0.412,
            { seg: 10 },
          )
      })
    }
  }
  const middle = (t, d) => {
    const h = 0.11 + 0.882 * t,
      y = 121 + 25 * h,
      w = knWaist(y),
      z = w[3] + w[1] + 2.3 + 1.9 * Math.sin(Math.PI * (0.9 * h + 0.05))
    return [d, y, z + 0.103]
  }
  for (const d of [-0.32, 0, 0.32])
    studioSeam(p, (t) => middle(t, d), 26, d ? 0.094 : 0.184, 'steel', d ? 0xbcc0c0 : 0x4f5153)
  for (const k of xe) {
    const S = knJoint[k > 0 ? 5 : 8],
      bone = k > 0 ? 5 : 8
    p.on((x, y) => [2, bone, knSmooth(15, 28, Math.abs(x)) * 0.72])
    for (let j = 0; j < 6; j++) {
      const e = j / 5,
        x = 9.6 + 3.1 * j,
        top = S[1] + 7.7 - 5.6 * e ** 3 - 1.5 * e,
        r = 11.62 - 0.6 * e,
        open = 1.39 - 0.16 * e
      const at = (s, t, d = 0.035) => {
        const a = (2 * s - 1) * open
        return [
          k * (x + 4.01 * (t - 0.5) + 0.43 * d),
          top -
            r * (1 - Math.cos(a)) * 1.02 -
            (0.91 + 2.6 * e * e) * t +
            j * 0.25 +
            0.29 * Math.sin(t * Math.PI) +
            d * Math.cos(a),
          S[2] + Math.sin(a) * (r * 1.14 + d),
        ]
      }
      p.use('steel', hex)
      p.grid(
        24,
        5,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = at(s, t, 0)
          o.shade = 0.694 + 0.33 * knStep(0.02, 0.28, t)
        },
        { thick: 0.61, flip: k < 0 },
      )
      studioSeam(p, (t) => at(t, 0.996), 26, 0.152, 'steel', 0xb2b4b2)
      for (const s of [0.067, 0.933]) {
        studioRivet(p, at(s, 0.53, 0.16), 0.417, trim)
      }
    }
  }
}

function studioFibula(p, lowClasp) {
  const gold = 0xbb8a43
  p.at(0, lowClasp ? 141 : 146.28, lowClasp ? 16.1 : 12.62, -0.28, 0, 0.12, () => {
    p.use('brass', gold).tube(
      [
        [0, 0, -1.24],
        [0, 0, 0],
        [0, 0, 0.54],
      ],
      [2.41, 2.75, 2.54],
      { seg: 36 },
    )
    p.use('lacquer', 0x342922).tube(
      [
        [0, 0, 0.46],
        [0, 0, 0.578],
      ],
      2.353,
      { seg: 36 },
    )
    for (const k of xe) {
      studioSeam(
        p,
        (t) => {
          const a = t * knTau,
            r = 1.692 + 0.41 * k * Math.sin(a * 4)
          return [r * Math.cos(a), r * Math.sin(a), 0.661 + 0.081 * k * Math.cos(4 * a)]
        },
        64,
        0.124,
        'brass',
        0xd3ab65,
      )
    }
    studioSeam(p, (t) => [2.41 * Math.sin(t * knTau), 2.41 * Math.cos(t * knTau), 0.582], 40, 0.089, 'brass', 0xebc380)
    p.use('brass', gold).ball(0, 0, 0.613, 0.98, 0.98, 0.53, 20, 9)
    p.use('lacquer', 0x74271a).ball(0, 0, 0.872, 0.741, 0.741, 0.553, 22, 10)
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5
      studioRivet(p, [0.763 * Math.cos(a), 0.763 * Math.sin(a), 1], 0.155, 0xe0b765)
    }
  })
}
function studioHuscarl(p) {
  // Shield guige, sewn leather pouch and two rings binding each sleeve.
  knStrap(p, -1, { off: 4.65, wide: 2.22, hex: 0x5b3821 })
  studioPurse(p, 105, 4.36, 0xb5884a)
  for (const k of xe) {
    p.on(knArmBone(k))
    for (const t of [1.516, 1.62]) {
      for (const u of [t, t + 0.046]) {
        studioSeam(p, (a) => knLimbPoint(k, false, u, a * knTau, 2.682), 28, 0.106, 'brass', 0xbc8b4b)
      }
      studioSeam(
        p,
        (a) => knLimbPoint(k, false, t + 0.022 + Math.sin(a * knTau * 10) * 0.016, a * knTau, 2.664),
        66,
        0.073,
        'leather',
        0x5e361e,
      )
    }
    const ridge = (u, t) => knLimbPoint(k, false, 1.66 + 0.266 * t, k * (1.63 + u), 1.975 - 0.436 * t)
    for (const a of [-0.75, 0.74]) {
      studioSeam(p, (t) => ridge(a, t), 12, 0.183, 'leather', 0x694626)
      for (const t of [0.22, 0.68]) studioRivet(p, ridge(a, t), 0.25, 0xbc9258)
    }
  }
}
function studioSash(p, shape, wide, mat, hex, dye) {
  const at = (s, t, h) => {
    const o = {}
    shape(s, t, o)
    return [o.x + h * Math.sin(knTau * s), o.y, o.z + h * Math.cos(knTau * s)]
  }
  for (const k of xe) {
    const t = 0.5 + 0.473 * k
    studioSeam(p, (s) => at(s, t, 0.068), 88, 0.139, 'wool', 0x705131)
    studioSeam(p, (s) => at(s, t - 0.054 * k, 0.059), 88, 0.103, 'linen', 0xb88951)
    studioStitch(p, (s) => at(s, t - 0.107 * k, 0.081), 126, 0.054, 0xe4c583)
  }
  p.use(mat, hex, dye)
}
function studioGussets(p, k, upper, elbow, under, trim) {
  if (!upper) return
  p.use('mail', 0x777574)
  knLimb(p, k, false, 0.05, 0.345, (t) => Math.min(2.24, under(t) + 0.27), { seg: 19, step: 0.091 })
  if (elbow) knLimb(p, k, false, 0.806, 1.212, (t) => Math.min(2.26, under(t) + 0.32), { seg: 19, step: 0.1 })
  p.on(knArmBone(k))
  for (const t of [0.313, 0.818, 1.228]) {
    const d = t > 1 ? 2.67 : 2.37
    studioSeam(
      p,
      (s) => knLimbPoint(k, false, t, s * knTau, Math.max(d, under(t) + 0.075)),
      30,
      0.148,
      'steel',
      0x9ba0a1,
    )
  }
}
function studioSpaulder(p, k, hoop, L, hex, trim) {
  for (let i = 0; i < L; i++) {
    p.on(knPlateBone(k, 0.3 + (0.58 * i) / L)).use('steel', hex)
    const at = (s, t, d = 0) => {
      const o = {}
      hoop(i, s, t, o, d)
      return [o.x, o.y, o.z]
    }
    p.grid(
      28,
      4,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(s, t)
        o.shade = 0.97 - 0.23 * t
      },
      { thick: 0.64, flip: k < 0 },
    )
    if (trim) {
      p.use('brass', trim).grid(
        28,
        2,
        (s, t, o) => {
          ;[o.x, o.y, o.z] = at(s, t * 0.212, 0.251)
        },
        { thick: 0.27, flip: k < 0 },
      )
    }
    studioSeam(p, (s) => at(s, 0.006, 0.269), 28, 0.157, trim ? 'brass' : 'steel', trim || 0xb6b7b7)
    studioSeam(p, (s) => at(s, 0.294, 0.227), 28, 0.096, 'steel', 0x53525a)
    for (const s of [0.061, 0.939]) studioRivet(p, at(s, 0.38, 0.316), 0.325, trim || 0xbbaa7a)
  }
}
function studioBesagew(p, hex, trim, k) {
  const edge = trim || 0xab8a4f
  // Fold the suspension strap behind the armpit disc and under the lames.
  const strap = [
    [0, 1.43, 1.22],
    [0.39 * k, 3.89, 0.106],
    [0.93 * k, 5.48, -0.567],
    [1.51 * k, 6.89, -1.82],
    [1.96 * k, 7.98, -4.672],
    [1.24 * k, 8.87, -6.16],
  ]
  const at = (s, t, h = 0) => {
    const [x, y, z] = studioFollow(strap, t)
    return [x + 2.49 * (s - 0.5), y + h * t, z + h * (1 - t)]
  }
  p.use('leather', 0x563b2b).grid(
    4,
    15,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = at(s, t)
    },
    { thick: 0.46 },
  )
  for (const s of [0.112, 0.888]) studioStitch(p, (t) => at(s, t, 0.194), 12, 0.071, 0xcaad77)
  studioRivet(p, at(0.5, 0.52, 0.093), 0.409, edge)
  const polar = (t, d, h) => {
    const a = t * knTau
    return [5.25 * d * Math.cos(a), 5.25 * d * Math.sin(a), 1.67 - d * d * 1.527 + h]
  }
  p.use('steel', hex)
  p.grid(
    48,
    10,
    (u, t, o) => {
      ;[o.x, o.y, o.z] = polar(u, 0.026 + 0.974 * t, 0.084 * Math.cos(u * knTau * 8) * Math.sin(t * Math.PI))
    },
    { thick: 0.51, flip: true },
  )
  for (const r of [1, 0.852, 0.318]) {
    studioSeam(p, (t) => polar(t, r, 0.087), 50, r === 1 ? 0.295 : 0.126, 'brass', edge)
  }
  for (let j = 0; j < 8; j++) {
    for (const k of xe)
      studioSeam(
        p,
        (t) => polar(j / 8 + k * 0.041 * Math.sin(t * Math.PI), 0.32 + 0.5 * t, 0.092),
        12,
        0.084,
        'steel',
        0x6e7072,
      )
    studioRivet(p, polar((j + 0.5) / 8, 0.692, 0.07), 0.193, edge)
  }
  p.use('brass', edge).ball(0, 0, 1.67, 1.29, 1.29, 0.86, 22, 11)
}
