// Grip the same shaft as the small mesh. In the local frame the finger
// joints curl in x/y, while the staff runs along z. Keep the host's wrist.
function studioHands(p, c, gloves) {
  const { cos, sin, PI, abs, pow, max } = Math
  const skin = knCol(c.skin)
  let glove
  const pigment = (shade = 1, flush = 0) => skin.map((v, j) => v * shade * (1 + flush * [0.086, -0.058, -0.094][j]))
  const use = (shade = 1, flush = 0) => (glove ? p.use(...glove) : p.use('skin', pigment(shade, flush)))
  const signed = (v) => Math.sign(v) * pow(abs(v), 0.833)
  for (const k of xe) {
    glove = c.perch && k > 0 ? ['leather', 0x684026] : gloves
    const g = glove ? 1.07 : 1
    const [x, y, z] = knLimbAt(k, false, 2),
      free = c.open === k
    p.at(x + 0.242 * k * 5.6, y - 0.97 * 5.6, z, 0, 0, k * 0.245, () => {
      const hand = k > 0 ? knB.handL : knB.handR
      const rows = [
        [-0.93, 2.64, 1.2, 3.74],
        [0.2, 2.27, 1.61, 4.12],
        [1.57, 1.49, 2.08, 4.31],
        [2.86, 0.95, 2.31, 4.13],
        [4, 0.55, 2.52, 3.78],
        [5.06, 0.29, 2.39, 3.2],
        [6.14, 0.14, 2.28, 2.79],
        [7.21, 0.08, 2.38, 2.89],
        [8.84, 0, 2.53, 3.04],
        [10.56, 0, 2.61, 3.04],
      ]
      const back = (a, t, r = 0) => {
        const [h, u, w, b] = studioFollow(rows, t)
        const flap = 0.1 * sin(a * 4 + t * 3) + 0.11 * sin(a * 8 - t * 4)
        return [k * (u + signed(sin(a)) * (w * g + r + flap)), h, signed(cos(a)) * (b * g + r + flap)]
      }
      p.on(knArmBone(k))
      use()
      p.grid(
        29,
        rows.length - 1,
        (s, t, q) => {
          const a = s * knTau
          ;[q.x, q.y, q.z] = back(a, t)
          q.shade = 0.81 + 0.18 * sin(PI * t) + 0.061 * sin(a * 3 + t * 3)
        },
        { flip: k < 0 },
      )
      if (glove) {
        for (const t of [0.45, 0.59]) {
          studioSeam(p, (s) => back(knTau * s, t, 0.12), 28, 0.19, 'leather', 0x35261d)
          studioStitch(p, (s) => back(knTau * s, t + 0.039, 0.22), 22, 0.06, 0xa18a67)
        }
      } else {
        for (const a of [0.79, 1.27, 1.8, 2.33]) {
          use(0.984, 0.49)
          p.tube(
            studioPath(8, (t) => back(a + (1.57 - a) * t * 0.54, 0.137 + 0.397 * t, -0.072)),
            [0.056, 0.102, 0.126, 0.131, 0.122, 0.107, 0.089, 0.083, 0.031],
            { seg: 5, cap: '' },
          )
        }
      }
      // Blend the knuckle swell into the back. Flatten the inside of each
      // finger against the shaft, keeping a little space at the fingertips.
      p.on(hand)
      const sizes = [
        [3.089, 0.99, 0.933],
        [1.026, 1.054, 1.015],
        [-1.059, 0.986, 0.946],
        [-2.954, 0.846, 0.804],
      ]
      for (const [i, [across, r, long]] of sizes.entries()) {
        const size = r * g
        const fan = free ? 0.24 - 0.144 * i : 0.081 - 0.054 * i
        const loop = free
          ? [
              [2.59, 1.01],
              [3.15, -0.57],
              [3.09, -2.63],
              [2.28, -4.42],
              [0.46, -5.95],
              [-1.19, -6.02],
              [-1.99, -5.55],
            ]
          : [
              [2.58, 1.11],
              [3.06, -0.42],
              [2.72, -2.7],
              [1.92, -3.26],
              [-0.29, -3.56],
              [-2.31, -2.4],
              [-2.84, -0.65],
              [-2.69, 0.38],
            ]
        const points = loop.map(([u, v], j) => {
          const s = j / (loop.length - 1)
          const arc = sin(Math.PI * s)
          const bend = [0.18, -0.14, -0.021, 0.19][i]
          const reach = [0.062, 0.156, -0.014, -0.303][i]
          return [
            k * (u * (1 - (i === 3 ? 0.066 : 0)) + reach * (1 - s)),
            v * long + bend + 0.346 * (i === 3),
            across * (1 - 0.128 * s) + fan * s + arc * (0.19 - 0.106 * i),
          ]
        })
        use(1 - 0.011 * i, 0.56)
        const radii = points.map(
          (_, j) => size * (j === 0 ? 0.97 : j === 1 ? 1.12 : j === 2 ? 1.035 : j === points.length - 1 ? 0.49 : 0.93),
        )
        p.tube(points, radii, { seg: 10, smooth: 3, up: [0, 0, 1] })
        p.ball(...points[1], size * 1.13, size * 1.19, size * 1.03, 11, 8)
        p.ball(...points[2], size * 1.03, size, size * 0.94, 11, 7)
        p.ball(...points.at(-1), size * 0.672, size * 0.631, size * 0.63, 9, 6)
        if (!glove) {
          for (const j of [1, 2]) {
            const [x, y, z] = points[j]
            for (const dy of [-0.113, 0.087]) {
              use(0.66, 0.44)
              p.tube(
                studioPath(6, (t) => {
                  const d = (t - 0.5) * 1.2
                  return [
                    x + k * size * ((j === 1 ? 1.11 : 1.02) * Math.sqrt(max(0.04, 1 - d * d))),
                    y + dy + 0.18 * d * d + 0.117 * d * cos(1.25 * i) - 0.012 * i,
                    z + d * size,
                  ]
                }),
                [0.004, 0.021, 0.025, 0.028, 0.026, 0.021, 0.006],
                { seg: 3, cap: '' },
              )
            }
          }
        } else {
          p.use('leather', 0x453228)
          p.at(...points[1], 0, 0, -k * 0.14, () => p.ball(k * size, 0.02, 0, 0.33, 0.86, 0.69, 10, 6))
        }
      }
      use(0.96, 0.47)
      const thumb = free
        ? [
            [-0.11, 4.46, 2.16],
            [-1.67, 2.37, 3.44],
            [-2.37, 0.31, 3.79],
            [-2.62, -1.81, 3.42],
            [-2.05, -3.48, 2.74],
          ]
        : [
            [-0.16, 4.2, 2.04],
            [-1.81, 2.42, 3.53],
            [-3.38, 0.36, 4.07],
            [-3.96, -1.47, 2.72],
            [-3.83, -2.29, 1.37],
          ]
      const path = thumb.map(([a, b, c]) => [a * k, b, c])
      p.tube(
        path,
        [1.83, 1.59, 1.32, 1.15, 0.92].map((r) => r * g),
        { seg: 11, smooth: 3 },
      )
      p.ball(...path.at(-1), 0.91 * g, 0.88 * g, 0.88 * g, 10, 6)
      if (!glove) {
        p.use('skin', pigment(1.25, 0.27))
        p.at(...path.at(-1), -0.42, k * -0.16, -0.21, () => p.ball(-k * 0.819, 0.34, 0.34, 0.17, 0.57, 0.674, 11, 7))
      }
    })
  }
}

// Return the edge under the leather to its padded lining. The host's flat
// bindings otherwise expose the hollow tube when the hand bends inward.
function studioBracers(p, from, mat, hex, trim) {
  const { sin, cos } = Math
  for (const k of xe) {
    const at = (u, t, r) => knLimbPoint(k, false, u, t * knTau, r)
    const rim = (u, r) => (s) => at(u, s, r)
    p.on(knArmBone(k))
    const panel = (a, b, r1, r2, colour, kind = 'leather') => {
      p.use(kind, ...colour)
      p.grid(
        39,
        3,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = at(knMix(a, b, t), s, knMix(r1, r2, t) + 0.072 * sin(t * Math.PI))
          q.shade = 0.76 + 0.22 * sin(Math.PI * t) + 0.076 * cos(s * knTau * 9)
          q.u = s * 36
          q.v = t * 3
        },
        { flip: b > a },
      )
    }
    panel(from, 1.88, 2.27, 2.1, [hex], mat)
    panel(from - 0.016, from, 0.0, 2.27, [0x35271e])
    panel(1.88, 1.999, 2.1, 0.32, [0x41302a])
    panel(1.91, 1.996, 1.47, 0.43, [0xc9ae81], 'linen')
    panel(1.967, 2.01, 0.845, 0.37, [0xb3926b], 'linen')
    for (const [a, b] of [
      [from - 0.017, from + 0.053],
      [1.818, 1.897],
    ]) {
      panel(a, b, 2.49, 2.52, trim, 'wool')
      for (const u of [a + 0.009, b - 0.009]) studioSeam(p, rim(u, 2.526), 39, 0.099, 'brass', 0x996e3d)
      studioStitch(p, rim((a + b) * 0.5, 2.61), 52, 0.061, 0xe3ba79)
    }
    // Braided lacing on the outside of the forearm, anchored in eyelets.
    const point = (s, u, r) => at(knMix(from + 0.076, 1.792, u), k * (0.24 + s * 0.042), r)
    for (const d of xe) {
      studioSeam(p, (t) => point(d * 1.23, t, 2.32), 16, 0.166, 'leather', 0x36251e)
      for (let i = 0; i < 5; i++) {
        const spot = point(d, i / 4, 2.31)
        p.use('brass', 0x90683d)
        p.ball(...spot, 0.274, 0.27, 0.258, 8, 5)
        if (i < 4)
          studioSeam(
            p,
            (t) => point(d * (1 - 2 * t), (i + t) / 4, 2.42 + (0.29 + 0.099 * d) * sin(t * Math.PI)),
            7,
            0.126,
            'linen',
            0xaa784b,
          )
      }
    }
    for (let i = 0; i < 9; i++) {
      const s = (i / 9 + 0.48) * k
      if (Math.abs((s % 1) - k * 0.24) < 0.08) continue
      studioSeam(p, (t) => at(knMix(from + 0.033, 1.84, t), s, 2.19 - 0.06 * t), 11, 0.102, 'leather', 0x54412f)
    }
  }
}
