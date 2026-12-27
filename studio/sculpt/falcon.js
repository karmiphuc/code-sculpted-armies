// A hunting bird settling onto the gauntlet. The wrist socket, secondary
// rotation and scale belong to the original pose rig. Keep the wing nearest
// the handler lower, with the far primaries banking up and away.
function studioHawk(p) {
  p.on(22)
  p.at(0, 1, 0, 0, 0.141, 0, () =>
    p.scaled(1.5, 1.5, 1.5, () => {
      const cream = 0xd6bb91,
        crown = 0x45362d
      const { sin, cos, PI } = Math
      const sections = [
        [0.03, 1.5, 1.66, 2.03, -2.66],
        [1.64, 2.91, 3.43, 3.622, -1.842],
        [4.87, 4.05, 4.347, 4.71, -1.086],
        [9.82, 4.88, 5.36, 4.62, -0.43],
        [12.65, 4.71, 5.083, 4.41, -0.22],
        [15.32, 3.41, 3.742, 3.54, 0.411],
        [17.43, 2.64, 3.125, 3.12, 1],
        [18.284, 2.3, 2.431, 2.88, 1.27],
      ]
      p.use('wool', cream)
      p.loft(sections, {
        seg: 36,
        smooth: 3,
        cap: 'bt',
        fold: (a, t) => 0.058 * sin(a * 14 + t * 13.71) + 0.066 * cos(t * 43 + a * 4),
      })
      p.use('wool', 0x634637)
      p.loft(
        sections.map(([y, x, f, b, z]) => [y, x + 0.082, f + 0.073, b + 0.133, z]),
        { arc: [1.111, knTau - 1.111], seg: 28, smooth: 3 },
      )
      // Broken russet bars on the breast. Each follows the curved front of
      // the body rather than projecting a continuous stripe across it.
      const front = (a, h, d = 0) => {
        let i = 0
        while (i < sections.length - 2 && sections[i + 1][0] < h) i++
        const [y, x, f, _, z] = studioFollow(
          [sections[i], sections[i + 1]],
          (h - sections[i][0]) / (sections[i + 1][0] - sections[i][0]),
        )
        return [(x + d) * sin(a), y, (f + d) * cos(a) + z]
      }
      for (let i = 0; i < 9; i++) {
        const n = i > 6 ? 7 : 9
        for (let j = 0; j < n; j++) {
          const a = (j / (n - 1) - 0.5) * 2.33 + 0.083 * (i % 2),
            y = 3.66 + i * 1.38 + 0.32 * cos(7.81 * a + i) + 0.68 * a * a
          const large = i < 4
          p.use('wool', (j + i) % 4 ? 0x805033 : 0x543c2d)
          p.grid(8, 3, (u, t, o) => {
            const q = 2 * u - 1,
              d = 0.224 - 0.124 * q * q
            ;[o.x, o.y, o.z] = front(
              a + q * (large ? 0.138 : 0.081),
              y + (0.438 * q * q + (t - 0.56) * d * 2.39) * (large ? 1 : 1.322),
              0.214 + 0.08 * (1 - q * q),
            )
            o.shade = 0.62 + 0.381 * t
          })
        }
      }
      for (const k of xe) {
        studioFlight(p, k)
        p.use('wool', k < 0 ? 0xac7447 : 0x9f6d42)
        p.ball(k * 2.314, 3.436, -0.322, 1.89, 3.116, 2.1, 15, 9)
        p.use('bone', 0xbf812a)
        p.tube(
          [
            [k * 1.965, 2.496, -0.036],
            [k * 2.202, 0.439, -0.04],
            [k * 2.04, -1.221, 0.363],
          ],
          [0.733, 0.452, 0.384],
          { seg: 11, smooth: 2 },
        )
        // Three curved toes over the glove, one shorter rear toe and dark tips.
        for (const j of [-1, 0, 1, 2]) {
          const rear = j === 2,
            dx = rear ? -0.24 : 0.791 * j
          const length = rear ? -1.44 : j === 0 ? 2.143 : 1.739
          const toe = (t) => [k * (2.04 + dx * t), -1.158 - 0.141 * t - 0.693 * t ** 3, 0.358 + length * t]
          const dd = toe(1)
          p.use('bone', 0xcc9035)
          p.tube(studioPath(8, toe), [0.397, 0.358, 0.303, 0.349, 0.321, 0.308, 0.31, 0.293, 0.241], { seg: 9 })
          p.use('bone', 0x37271e)
          p.tube(
            [dd, [dd[0], dd[1] - 0.385, dd[2] + 0.104 * length], [dd[0], dd[1] - 0.812, dd[2] - 0.137 * length]],
            [0.258, 0.181, 0.014],
            { smooth: 3, seg: 8, cap: '' },
          )
        }
        p.at(k * 2.111, -0.034, 0.088, 0, 0, 0, () => {
          studioFitting(p, 0.014, 0.737, 0.604, 0.611, 0x572c1e, 'leather', 0, 14)
          studioFitting(p, 0.149, 0.151, 0.643, 0.65, 0xd2a451, 'brass', 0, 14)
          p.use('leather', 0x653f2b)
          p.tube(
            [
              [k * 0.46, 0.027, 0.151],
              [k * 1.437, -1.283, 1.843],
              [k * 1.85, -4.746, 2.69],
              [k * 1.23, -7.51, 3.279],
              [k * 1.56, -9.91 + k * 0.67, 3.018],
            ],
            [[0.258, 0.118]],
            { seg: 8, smooth: 3, cap: '' },
          )
          studioRivet(p, [k * 1.517, -9.55 + k * 0.67, 3.09], 0.174, 0xab803f)
        })
      }
      // A tapered, fanned tail with distinct shafts and a pale terminal band.
      for (let j = -4; j <= 4; j++) {
        const u = j / 4
        const at = (s, t, d = 0) => [
          u * (1.294 + 3.98 * t) + s * 1.34 * Math.sin(PI * (0.11 + t * 0.889)) ** 0.36,
          3.08 - (16.151 - 1.72 * u * u) * t + 0.52 * s * s,
          -3.593 - 5.79 * t + 0.637 * Math.abs(u) + d,
        ]
        p.use('wool', j % 2 ? 0x745039 : 0x503b30)
        p.grid(
          6,
          14,
          (v, t, o) => {
            ;[o.x, o.y, o.z] = at(2 * v - 1, t)
            o.shade = t > 0.929 ? 1.528 : 0.68 + 0.18 * Math.cos(t * 31.4)
          },
          { thick: 0.137, flip: true },
        )
        studioSeam(p, (t) => at(0, t * 0.967, 0.061), 16, 0.059, 'bone', 0xad8461)
      }
      // The hood and pale cheek turn together with the hooked beak.
      p.at(0, 18.702, 1.625, 0.078, -0.753, 0.058, () => {
        p.use('wool', cream)
        p.loft(
          [
            [-3.09, 2.276, 2.63, 2.54],
            [-1.31, 3.143, 3.24, 3.493],
            [0.573, 2.974, 3.46, 3.653],
            [1.88, 2.023, 2.41, 2.33],
            [2.63, 0.78, 0.862, 0.91],
          ],
          { seg: 30, smooth: 3, cap: 'bt' },
        )
        p.use('wool', crown)
        p.loft(
          [
            [-0.26, 3.141, 3.581, 3.642],
            [0.67, 3.129, 3.56, 3.731],
            [1.681, 2.767, 2.87, 3.21],
            [2.546, 1.823, 2.13, 2.37],
            [2.98, 0.267, 0.54, 0.58],
          ],
          { seg: 32, smooth: 3, cap: 'bt', tilt: 0.068 },
        )
        for (const k of xe) {
          p.use('wool', 0x342724)
          p.tube(
            [
              [k * 2.836, 0.89, 1.11],
              [k * 2.599, -0.672, 1.888],
              [k * 2.513, -1.473, 2.073],
              [k * 2.21, -2.966, 1.54],
            ],
            [
              [0.814, 0.553],
              [0.95, 0.691],
              [0.722, 0.399],
              [0.152, 0.193],
            ],
            { smooth: 3, seg: 12, up: [k * 0.78, 0, 0.627] },
          )
          p.at(k * 1.952, 0.331, 2.365, 0, k * 0.787, 0, () => {
            p.use('wool', 0x332722).ball(0, 0.182, 0, 1.21, 1.027, 0.479, 18, 10)
            p.use('bone', 0xc58c36).ball(0, 0.013, 0.341, 0.716, 0.637, 0.241, 24, 12)
            p.use('lacquer', 0x271b15).ball(0, -0.017, 0.48, 0.614, 0.548, 0.309, 24, 13)
            p.use('lacquer', 0x110f0e).ball(0.042, -0.032, 0.615, 0.382, 0.394, 0.207, 18, 10)
            p.use('bone', 0xfff8e5).ball(-0.146, 0.158, 0.784, 0.094, 0.095, 0.078, 9, 6)
            studioSeam(
              p,
              (t) => [
                0.687 * Math.sin(t * knTau),
                0.578 * Math.cos(t * knTau),
                0.511 - 0.084 * Math.sin(t * knTau) ** 2,
              ],
              22,
              0.063,
              'bone',
              0xcda34e,
            )
            p.use('wool', 0x624332).tube(
              [
                [-1.311, 0.613 - 0.22 * k, 0.132],
                [-0.42, 0.517 - 0.11 * k, 0.548],
                [0.273, 0.535 + 0.072 * k, 0.654],
                [1.33, 0.65 + 0.237 * k, 0.081],
              ],
              [0.212, 0.255, 0.286, 0.087],
              { seg: 10, smooth: 3 },
            )
          })
        }
        p.use('bone', 0xe2a238)
        p.tube(
          [
            [0, -0.634, 2.819],
            [0, -0.339, 3.764],
            [0, -0.681, 4.372],
          ],
          [
            [1.317, 0.901],
            [1.122, 0.861],
            [0.84, 0.757],
          ],
          { seg: 19, up: [0, 1, 0], smooth: 3 },
        )
        for (const k of xe) p.use('bone', 0x674027).ball(k * 0.876, -0.118, 4.026, 0.167, 0.124, 0.257, 13, 6)
        p.use('bone', 0x473d31)
        p.tube(
          [
            [0, -0.656, 4.011],
            [0, -0.776, 4.562],
            [0, -1.283, 5.092],
            [0, -1.839, 5.138],
            [0, -2.387, 4.871],
          ],
          [
            [0.942, 0.715],
            [0.808, 0.629],
            [0.578, 0.525],
            [0.344, 0.327],
            [0.026, 0.024],
          ],
          { seg: 16, up: [1, 0, 0], smooth: 3, cap: '' },
        )
        p.use('bone', 0x816648).tube(
          [
            [0, -1.087, 3.101],
            [0, -1.398, 4.035],
            [0, -1.42, 4.663],
          ],
          [0.802, 0.544, 0.15],
          { seg: 14, smooth: 2 },
        )
      })
    }),
  )
}

function studioFlight(p, k) {
  const rise = k === 1 ? 1.03 : -0.28
  const root = (u) => [
    k * (3.04 + 16.118 * u),
    13.88 + (4.07 + rise * 4.62) * Math.sin(1.73 * u) + u * rise * 2.11,
    -0.628 - 4.25 * u + 1.71 * Math.sin(u * Math.PI),
  ]
  p.use('wool', 0x503c2c)
  p.tube(
    studioPath(15, root),
    studioPath(15, (t) => [1.43 - 0.57 * t, 1.42 - 0.721 * t]),
    { seg: 16, up: [0, 0, 1] },
  )
  for (let j = 0; j < 14; j++) {
    const u = (j + 0.06) / 14
    const [x, y, z] = root(u)
    const at = (s, t, d = 0) => {
      const breadth = (1.343 - 0.318 * u) * Math.sin(Math.PI * (0.087 + 0.911 * t)) ** 0.637
      return [
        x + k * (1.27 * t + s * breadth - 0.83),
        y + 1.39 - 3.45 * t + 0.368 * s * s,
        z + 1.18 + 0.642 * Math.sin(t * Math.PI) + 0.193 * u - 0.138 * s * s + d,
      ]
    }
    p.use('wool', j % 2 ? 0x6b4b37 : 0x815c3f)
    p.grid(
      6,
      9,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(s * 2 - 1, t)
        o.shade = 0.645 + 0.49 * t
      },
      { flip: k > 0, thick: 0.134 },
    )
    studioSeam(p, (t) => at(0, 0.01 + 0.934 * t, 0.045), 11, 0.056, 'bone', 0x966744)
  }
  for (let row = 0; row < 4; row++) {
    const n = [12, 13, 13, 11][row],
      main = row === 0
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1),
        phase = 6.27 * u + k * 0.92 + 0.625 * row
      const [x, y, z] = root(u * 0.966 + 0.013)
      const reach = main ? 1 : 0.74 - 0.177 * row
      const fanned = u * u * u
      const end = (6.67 + 7.78 * u + 2.73 * Math.sin(Math.PI * u) - 1.713 * fanned) * reach
      const out = (0.45 + 9.02 * fanned + 2.38 * u) * reach
      const quill = (a, t, d = 0) => {
        const tip = Math.sin(Math.PI * (0.098 + 0.9019 * t)) ** (main ? 0.59 : 0.43)
        const notch = 1 - 0.28 * Math.exp(-(((t - 0.71 - 0.147 * Math.sin(phase)) / 0.033) ** 2)) * (a > 0 ? 1 : 0.1)
        const width = tip * notch * (1.43 + (main ? 0.691 : 0.27) * u)
        const cross = a * width
        const q = x + k * (t * out + 0.64 * t * (1 - t) * Math.sin(phase) + cross)
        const h = y + 0.433 * row - end * t + 1.72 * Math.sin(Math.PI * t) + cross * (0.18 + 0.71 * fanned)
        const camber = 0.227 * (1 - a * a) + 0.15 * a
        return [q, h, z + 0.64 * row - 4.051 * t * reach + camber * tip + 0.074 * Math.sin(phase) + d]
      }
      const tones = [
        [0x493931, 0x574537],
        [0x846347, 0x907051],
        [0xa77746, 0x895832],
        [0x553b2a, 0x714a30],
      ]
      p.use('wool', tones[row][i % 2])
      p.grid(
        6,
        main ? 22 : 14,
        (v, t, o) => {
          const a = v * 2 - 1
          ;[o.x, o.y, o.z] = quill(a, t)
          const shaft = 1 - Math.abs(a)
          const band = Math.cos((main ? 5.26 : 3.18) * knTau * t + 1.11 * shaft + 0.43 * Math.sin(phase))
          o.shade = 0.62 + 0.351 * Math.sin(t * 2.43) + 0.142 * shaft + (main ? 0.33 : 0.16) * band
          if (t > (main ? 0.951 : 0.891)) o.shade = 1.65
          o.u = a * 3
          o.v = 17 * reach * t - Math.abs(a) * 0.573
        },
        { thick: 0.101, flip: k === 1 },
      )
      const line = studioPath(main ? 14 : 9, (t) => quill(0, t * 0.965, 0.025))
      p.use('bone', main ? 0x94765c : 0xb78c60).tube(
        line,
        line.map((_, i) => 0.108 - (0.096 * i) / (line.length - 1)),
        { seg: 4, cap: '' },
      )
    }
  }
}
function studioHawkGlove(p) {
  p.use('leather', 0x7f4e30)
  const off = (t) => 2.32 + 0.98 * (1 - knStep(1.04, 1.53, t))
  knLimb(p, 1, false, 1.045, 1.982, off, { seg: 27, step: 0.086, thick: 0.58 })
  p.on(knArmBone(1))
  const at = (a, t, r) => knLimbPoint(1, false, t, a, off(t) + r)
  for (const t of [1.093, 1.723, 1.93]) {
    p.use('leather', t === 1.093 ? 0x452618 : 0x543422)
    knLimb(p, 1, false, t - 0.05, t + 0.051, (u) => off(u) + 0.284, { seg: 26, step: 0.052 })
    for (const j of xe) studioStitch(p, (u) => at(knTau * u, t + 0.031 * j, 0.339), 42, 0.077, 0xc69c6e)
  }
  for (const k of xe) {
    studioSeam(p, (t) => at(0.41 + 0.164 * k, 1.12 + t * 0.76, 0.041), 17, 0.131, 'leather', 0x483122)
    for (let i = 0; i < 9; i++) {
      studioSeam(
        p,
        (t) => at(0.41 + 0.161 * k * (t * 2 - 1), 1.17 + 0.055 * i + 0.065 * t, 0.127),
        5,
        0.093,
        'linen',
        0xb89868,
      )
    }
  }
  p.at(...at(1.371, 1.728, 0.56), 0, 1.37, 0.057, () => studioFrame(p, 1.417, 1.344, 0.172, 0xab7843))
}
