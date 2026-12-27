// Arc for a strip laid against a host made from straight spans. Interpolating
// the same knots avoids a floating chord at a sharp shoulder or helmet bend.
function studioFollow(points, t) {
  const v = knClamp(t) * (points.length - 1),
    i = Math.min(Math.floor(v), points.length - 2)
  return points[i].map((q, j) => knMix(q, points[i + 1][j], v - i))
}
// The open coat used to end in a flat, floating triangle of skin. Tuck it
// under a fitted undershirt and put the crossing folds on the same neck bones.
function studioCollar(p, off, snug, hex, dye) {
  const H = studioCut.portrait
  const dark = 0x282d2c
  p.on(knNeckBone).use('linen', dark)
  p.loft(
    [
      [146, 12.8, 11.86, 9.7, -0.9],
      [149.7, 11.36, 10.66, 9.6, -0.79],
      [152.5, 9.07, 8.72, 9.12, -0.7],
      [154.5, 7.1, 6.47, 7.66, -0.63],
    ],
    { seg: H ? 30 : 10, fold: (th, t) => 0.24 * Math.sin(2 * th + 3.42 * t), smooth: H ? 2 : 1 },
  )
  if (!H) return
  for (const k of xe) {
    // The V of the lining is a little narrower than the two lapels.
    const point = (u, t, r) => {
      const a = k * (1.77 - 1.86 * u)
      const y = 151.51 + 1.42 * Math.sin(Math.PI * u) - 6.86 * u * u + 3.34 * t - (k === 1 ? 0.31 : 1.19)
      const R = Math.min(12.42, 7.68 + 0.61 * (154.2 - y)) + r + 0.38 * Math.sin(Math.PI * t)
      return [Math.sin(a) * (R + 0.41), y, Math.cos(a) * R - 0.36 + k * 0.19]
    }
    p.use('linen', 0x423b34)
    p.grid(
      32,
      6,
      (u, t, q) => {
        ;[q.x, q.y, q.z] = point(u, t, 0.27)
        q.shade = 0.59 + 0.44 * t + 0.23 * Math.sin(3.8 * t)
        q.u = u * 18
        q.v = t * 4
      },
      { flip: k > 0, thick: 0.24 },
    )
    studioSeam(p, (s) => point(s, 0.96, 0.3), 32, 0.137, 'linen', 0xb49b71)
    studioSeam(p, (s) => point(s, 0.27, 0.32), 32, 0.084, 'linen', hex, dye)
    studioStitch(p, (s) => point(s, 0.81, 0.304), 36, 0.049, 0xba9c68)
  }
}

function studioHistoric(p, realm, kind, o) {
  if (!studioCut.portrait) return
  if (realm === 'fjord' && kind === 'huscarl') studioHuscarl(p)
}
function studioSamuraiStraps(p) {
  p.on(knB.chest)
  const edge = 0x967448,
    gold = 0xc49a57,
    silk = 0x956343,
    steel = 0x242324
  for (const k of xe) {
    const path = (t, f = 0) => {
      return studioFollow(
        [
          [k * 10.4 + f, 142.9, 11.94],
          [k * 11.8 + f, 149.28, 7.57],
          [k * 12.2 + f, 152.02, -1],
          [k * 11.8 + f, 149.16, -10.16],
          [k * 10.6 + f, 142.66, -14.28],
        ],
        t,
      )
    }
    for (const d of [-1.56, 1.56]) {
      studioSeam(p, (t) => path(t * 0.89 + 0.03, d), 27, 0.131, 'leather', edge)
      studioStitch(p, (t) => path(t * 0.89 + 0.03, d * 0.83), 36, 0.069, 0xab8556)
    }
    p.at(k * 10.48, 145.6, 12.12, -0.59, k * 0.24, k * 0.14, () => {
      p.use('leather', 0x38291f)
      p.box(0, 0, 0, 4.23, 4.83, 0.87)
      // Bound toggle and silk loops.
      for (const j of xe) {
        studioSeam(p, (s) => [1.61 * j, 4.33 * (s - 0.5), 0.53], 6, 0.137, 'brass', gold)
        for (const i of xe) studioPin(p, [1.53 * j, 1.78 * i, 0.51], 0, 0.314, edge)
      }
      for (const i of [-1, 0, 1]) {
        p.use('linen', i === 0 ? 0x603624 : silk)
        p.tube(
          [
            [-1.52, 1.21 + 0.34 * i, 0.63],
            [-0.62, 0.63 + 0.34 * i, 1.71],
            [0, 0.25 + 0.34 * i, 1.93],
            [0.62, -0.29 + 0.34 * i, 1.71],
            [1.52, -1.02 + 0.34 * i, 0.65],
          ],
          0.153,
          { seg: 5, smooth: 2, cap: '' },
        )
      }
    })
  }
  p.on(knTorsoBone)
  for (const a of [-0.66, -0.38, -0.2, 0, 0.2, 0.38, 0.66]) {
    const pt = (t, r = 4.74) => knEastOn(a, t, r)
    p.use('leather', 0x473426)
    p.tube([pt(140.32), pt(141.78, 5.12), pt(143.84, 5.16), pt(144.6, 4.22)], 0.28, { seg: 7 })
    studioPin(p, pt(140.19, 4.89), a, 0.29, gold)
  }
  for (const h of [134.5, 139.65, 144.57]) {
    studioSeam(p, (t) => knEastOn((t - 0.5) * 1.6, h, 4.17), 24, 0.105, 'brass', edge)
    studioSeam(p, (t) => knEastOn((t - 0.5) * 1.6, h + 0.38, 4.12), 24, 0.124, 'lacquer', steel)
  }
}
// The cut edge of the aventail shares the neck and head weights of the mail.
function studioMailBinding(p, opening) {
  p.on((x, y) => [knB.neck, knB.head, knStep(151, 159, y)])
  for (const k of xe) {
    const at = (t, d = 0) => {
      const [y, w, z] = studioFollow(
        [
          [155, 9.4, 9.2],
          [161, 9.5, 9.4],
          [168.6, 9.7, 10.4],
        ],
        t,
      )
      return [k * (w + d) * Math.sin(opening), y, (z + d) * Math.cos(opening)]
    }
    studioSeam(p, (t) => at(t), 22, 0.27, 'leather', 0x503620)
    studioSeam(p, (t) => at(t, 0.249), 22, 0.059, 'linen', 0xbfa77f)
    p.use('brass', 0xb48b46)
    for (const t of [0.044, 0.21, 0.38, 0.55, 0.72, 0.85]) p.ball(...at(t, 0.27), 0.16, 0.15, 0.16, 7, 4)
  }
}

// Rolled brow band and pierced tracery on the four-plate spectacle helmet.
function studioSpectacle(p, trim, metal, eyes, keel) {
  const { sin, cos, PI } = Math
  const dark = 0x443221,
    rim = 0xc39245
  const pt = (a, y, r = 0.0) => [sin(a) * (10.74 + r), y, cos(a) * ((cos(a) > 0 ? 11.84 : 12.34) + r)]
  p.on(4)
  for (const h of [166.34, 169.29]) {
    studioSeam(p, (t) => pt(t * knTau, h, 0.02), 72, 0.165, metal, trim)
    studioSeam(p, (t) => pt(t * knTau, h + (h < 167 ? 0.28 : -0.28)), 72, 0.059, 'leather', dark)
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6
    // Alternating over and under so the band reads as interlace.
    for (const k of xe) {
      studioSeam(
        p,
        (t) => pt(a + (t - 0.5) * 0.43, 167.8 + k * 0.63 * sin(t * knTau), 0.09 + 0.065 * k * cos(t * knTau)),
        22,
        0.114,
        'lacquer',
        dark,
      )
      studioSeam(
        p,
        (t) => pt(a + (t - 0.5) * 0.43, 167.8 + k * 0.63 * sin(t * knTau) - 0.119, 0.14 + 0.065 * k * cos(t * knTau)),
        22,
        0.041,
        metal,
        trim,
      )
    }
  }
  if (keel) {
    // The edges follow the existing ribs from the brow to the crown.
    for (let i = 0; i < 4; i++) {
      const a = PI * i * 0.5
      p.at(0, 0, 0, 0, a, 0, () => {
        const line = (t, d) => {
          const e = i % 2 ? 9.9 : 11.4,
            b = i % 2 ? 0.32 : 0.54
          return studioFollow(
            [
              [d, 169, e + b],
              [d, 172, e * 0.985 + b],
              [d, 176.8, e * 0.87 + b],
              [d, 181.5 + b * 0.5, e * 0.58 + b * 0.58],
              [d, 184.5 + b, 0],
            ],
            t,
          )
        }
        for (const k of xe) studioSeam(p, (t) => line(t * 0.79, 0.67 * k), 24, 0.095, 'brass', rim)
        for (const t of [0.12, 0.285, 0.47, 0.65]) {
          p.use(metal, trim)
          const [x, y, z] = line(t, 0)
          p.ball(x, y, z, 0.419, 0.43, 0.412, 11, 6)
        }
      })
    }
  }
  if (eyes)
    for (const k of xe) {
      for (const j of [0, 1]) {
        const rimPt = (t) => {
          const a = t * knTau,
            x = 4.4 + 4 * cos(a)
          return [k * x, 163.8 + 3 * sin(a), 13.15 - 0.056 * x * x + 0.055 * j]
        }
        if (!j) studioSeam(p, rimPt, 48, 0.114, 'leather', dark)
        else studioSeam(p, rimPt, 48, 0.063, metal, trim)
      }
      studioPin(p, [k * 8.24, 163.78, 9.31], k * 0.77, 0.31, rim)
    }
  const tip = eyes ? 160.6 : 158.8
  for (const k of xe) {
    const pt = (t) => [k * (0.82 + 0.26 * t), tip + (168.6 - tip) * t, 14.22 - 1.14 * t * t]
    studioSeam(p, pt, 14, 0.115, 'brass', rim)
  }
  studioPin(p, [0, 167.85, 13.43], 0, 0.53, rim)
  for (const h of [161.71, 163.62, 165.52]) {
    studioSeam(
      p,
      (t) => [0.57 * sin(t * knTau), h + 0.87 * cos(t * knTau), 14.11 - 0.088 * (h - 162)],
      20,
      0.09,
      'lacquer',
      dark,
    )
  }
}

// A fan of primaries and shorter coverts. Fold each vane around its own
// curved shaft and cut a few small gaps in the trailing edge. The distal
// tips sweep away from the face, leaving the direction of the gaze clear.
function studioWings(p, size, y, vale) {
  const { sin, cos, PI, abs, exp } = Math
  p.on(knB.head)
  const gold = knPot.gold
  for (const k of xe) {
    for (const small of [false, true]) {
      const n = small ? 5 : 6
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1)
        const angle = 0.15 + (vale ? 0.13 : 0) + u * 1.07 + (small ? 0.064 : 0)
        const length = (23.8 - 10.2 * u) * size * (small ? 0.55 : 1)
        const phase = 3.4 * i + (small ? 2.15 : 0) + 0.72 * k
        const vane = (a, t, h = 0) => {
          const tip = sin(PI * (0.079 + 0.92 * t))
          const notch =
            exp(-(((t - (0.63 + 0.114 * cos(phase))) / 0.021) ** 2)) +
            0.53 * exp(-(((t - 0.843 + 0.052 * sin(phase)) / 0.014) ** 2))
          const breadth = tip ** 0.64 * size * (small ? 1.82 : 2.48) * (a < 0 ? 1.14 : 0.89)
          const edge = 1 + 0.039 * sin(102 * t + phase) - 0.38 * notch * (a < 0 ? 1 : 0.29)
          const across = a * breadth * edge
          const tilt = 0.64 + 0.125 * u + 0.23 * t
          const camber = (0.28 * (1 - a * a) + 0.083 * sin(2.1 * phase + 7 * t) + h) * tip
          const sweep = t * (4.46 + 2.48 * u) - 1.98 * t * t + 0.66 * sin(PI * t)
          const x = 10.48 + (small ? 0.94 : 0) + size * sweep + 0.43 * u + camber - across * sin(tilt)
          const along = t * length + abs(across) * 0.58
          return [
            k * x,
            y - 0.87 * u + cos(angle) * along + sin(angle) * across,
            -0.75 - 3.47 * u - sin(angle) * along - 5.2 * t * t * size + cos(angle) * cos(tilt) * across,
          ]
        }
        p.use('linen', small ? (i % 2 ? 0xc2b39b : 0xd7cbb2) : i % 2 ? 0xdbd5c4 : 0xf0e8d2)
        p.grid(
          8,
          32,
          (s, t, q) => {
            const a = s * 2 - 1
            ;[q.x, q.y, q.z] = vane(a, t)
            const strand = 91 * t - abs(a) * 4.21 + phase
            q.shade =
              0.62 +
              0.36 * knStep(0.06, 0.71, t) +
              0.093 * cos(strand) +
              0.048 * cos(strand * 1.93) +
              0.086 * (1 - abs(a))
            q.u = 3.6 * a
            q.v = t * length - 1.42 * abs(a)
          },
          { thick: 0.062, flip: k > 0 },
        )
        const stem = studioPath(19, (t) => vane(0, t * 0.985, 0.027))
        p.use('bone', 0xc0ae8b)
        p.tube(
          stem,
          stem.map((_, j) => 0.135 * (1 - j / 19) + 0.022),
          { seg: 5, cap: '' },
        )
        // Uneven fine barbs lie diagonally across both halves of the vane.
        for (const side of xe)
          for (let j = 0; j < (small ? 9 : 16); j++) {
            const t0 = 0.12 + j * (small ? 0.082 : 0.047)
            const hair = studioPath(4, (t) => vane(side * (0.038 + 0.948 * t), t0 + 0.059 * t, 0.058))
            p.use('linen', j % 3 ? 0xece4cf : 0xc7bfab)
            p.tube(hair, [0.016, 0.024, 0.023, 0.019, 0.004], { seg: 3, cap: '' })
          }
      }
    }
    // The feather stems disappear into a metal socket riveted to the helm.
    p.use('brass', gold)
    p.ball(k * 10.91, y - 0.63, -1.97, 1.76, 3.28, 4.63, 22, 12)
    for (const r of [0.66, 0.87]) {
      const socket = (t) => [
        k * (10.96 + 1.75 * Math.sqrt(1 - r * r)),
        y - 0.63 + 3.28 * r * sin(t * knTau),
        -1.97 + 4.63 * r * cos(t * knTau),
      ]
      studioSeam(p, socket, 42, 0.134, 'leather', 0x513617)
    }
    studioPin(p, [k * 12.73, y - 0.63, -1.97], (k * PI) / 2, 1.02, gold)
  }
}
