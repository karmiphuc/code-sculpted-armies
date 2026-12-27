// Preserve the original painted device and place all mounting hardware on
// the shield bone. The rivets follow the curved board, including its back.
function studioRondel(p, z, R, hex) {
  const gold = hex === knPot.brass
  const side = gold ? 0x96602c : 0x474d54
  const rim = gold ? 0xdab16a : 0xa69576
  const height = z + 0.65
  p.on(22)
  p.at(0, 0, height, -Math.PI / 2, 0, 0, () => {
    // Local +y goes into the board. The flange laps over its painted face.
    p.use('steel', 0x2f2722)
    p.tube(
      [
        [0, -0.12, 0],
        [0, 1.47, 0],
      ],
      [R * 1.36, R * 1.4],
      { seg: 56 },
    )
    p.use(gold ? 'brass' : 'steel', side)
    p.loft(
      [
        [-0.607 * R, 0.1, 0.1],
        [-0.58 * R, 0.31 * R, 0.31 * R],
        [-0.43 * R, 0.655 * R, 0.655 * R],
        [-0.26 * R, 0.79 * R, 0.79 * R],
        [-0.08 * R, 0.86 * R, 0.86 * R],
        [-0.58, 0.99 * R, 0.99 * R],
        [-0.42, 1.337 * R, 1.337 * R],
        [0.34, 1.39 * R, 1.39 * R],
      ],
      { seg: 48, cap: 'bt', smooth: 2, fold: (a, t) => 0.063 * Math.cos(a * 16) * Math.sin(t * Math.PI) },
    )
    for (const [w, h, r] of [
      [1.316, -0.417, 0.143],
      [0.944, -0.53, 0.206],
      [0.788, -0.26 * R, 0.087],
    ]) {
      studioSeam(p, (t) => [Math.sin(t * knTau) * R * w, h, Math.cos(t * knTau) * R * w], 64, r, 'brass', rim)
    }
    const n = gold ? 12 : 8
    for (let i = 0; i < n; i++) {
      const t = (i * knTau) / n
      p.use('brass', rim).ball(R * 1.126 * Math.sin(t), -0.485, R * 1.126 * Math.cos(t), 0.54, 0.396, 0.54, 9, 5)
    }
  })
}
function studioRoundRim(p, R) {
  p.on(22)
  const { cos, sin } = Math
  const point = (r, t, depth = 0.11) => [r * cos(t * knTau), r * sin(t * knTau), 9.5 - 5 * (r / R) ** 2 + depth]
  // Individually stitched lengths of rawhide, held by dark iron clips.
  studioSeam(p, (t) => point(R - 1.71, t), 104, 0.27, 'leather', 0x523725)
  studioStitch(p, (t) => point(R - 2.26, t, 0.21), 96, 0.131, 0xb69261)
  for (let j = 0; j < 8; j++) {
    const a = j / 8
    p.use('steel', 0x55585a)
    p.grid(
      4,
      17,
      (s, t, q) => {
        const b = knTau * (0.68 * t - 0.31)
        ;[q.x, q.y, q.z] = point(R + 1.693 * cos(b), a + (s - 0.5) * 0.019, -0.43 + 1.89 * sin(b))
      },
      { thick: 0.19 },
    )
    for (const k of xe) {
      const q = point(R - 3.43, a + 0.004 * k, 0.207)
      p.use('brass', 0xa57c47).ball(...q, 0.43, 0.427, 0.345, 9, 5)
    }
    for (let i = 0; i < 3; i++) {
      const arc = a + 0.016 + i * 0.0085
      studioSeam(
        p,
        (t) => {
          const b = (t - 0.5) * 3.84
          return point(R + 1.615 * cos(b), arc + 0.00254 * t, -0.51 + 1.788 * sin(b))
        },
        14,
        0.172,
        'linen',
        0x624632,
      )
    }
  }
}
function studioShieldFittings(p, spot, width, h, trim, roman) {
  p.on(22)
  const edge = roman ? 0x926032 : 0x5b3a24
  const color = roman ? 0xe3bb76 : 0xbf9859
  const surface = (s, t, bump = 0) => {
    const o = {}
    spot(s, t, o)
    return [o.x, o.y, o.z + bump]
  }
  const side = (k, t, mm, z = 0.157) => surface(0.5 + k * (0.5 - mm / Math.max(2 * width(t), 7)), t, z)
  for (const k of xe) {
    const start = roman ? 0.009 : 0.068
    const at = (t, w, d) => side(k, knMix(start, 0.991, t), w, d)
    p.use(roman ? 'brass' : 'leather', edge)
    p.grid(
      4,
      42,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at(t, 0.22 + 3.03 * s)
        o.shade = 1 - 0.31 * s - 0.12 * Math.cos(6.28 * s)
      },
      { thick: 0.34 },
    )
    studioSeam(p, (t) => at(t, 3.23, 0.279), 55, 0.187, 'brass', color)
    studioSeam(p, (t) => at(t, 4.19, 0.201), 55, 0.074, 'brass', color)
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) / 12
      const pos = at(t, 2.09, 0.371)
      studioPin(p, pos, k * (roman ? 0.697 : 0.344), 0.57, color)
      const tail = at(t, 2.09, -1.61)
      p.use('steel', 0x645444).ball(...tail, 0.73, 0.73, 0.351, 9, 4)
    }
    if (!roman) {
      studioStitch(p, (t) => at(t, 2.73, 0.45), 58, 0.089, 0xc4ac7f)
    }
  }
  for (const k of roman ? [1, -1] : [1]) {
    const border = (r, t, up = 0.24) => surface(0.053 + 0.894 * t, k === 1 ? 1 - r / h : r / h, up)
    p.use(roman ? 'brass' : 'leather', edge)
    p.grid(
      34,
      2,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = border(3 * t + 0.24, s, 0.247)
      },
      { flip: k > 0, thick: 0.205 },
    )
    studioSeam(p, (t) => border(3.26, t, 0.28), 38, 0.192, 'brass', color)
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8
      studioPin(p, border(1.999, t, 0.386), 0.99 * (t - 0.5), 0.477, color)
    }
    if (roman)
      for (const d of xe) {
        const x = d > 0 ? 0.871 : 0.025
        p.use('brass', 0xa77737)
        p.grid(
          7,
          7,
          (s, t, o) => {
            const q = (0.107 - 0.085 * t) * s
            ;[o.x, o.y, o.z] = surface(
              x + q + (d > 0 ? 0.085 * t : 0),
              k === 1 ? 0.991 - 0.105 * t : 0.009 + 0.105 * t,
              0.404,
            )
          },
          { thick: 0.28, flip: k > 0 },
        )
        studioPin(p, surface(d > 0 ? 0.947 : 0.053, k > 0 ? 0.953 : 0.047, 0.63), d * 0.588, 0.92, color)
      }
  }
  if (!roman && width(0) < 5) {
    p.use('steel', 0x564237)
    p.grid(
      12,
      7,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = surface(s, 0.083 * t, 0.33)
      },
      { thick: 0.42 },
    )
    studioSeam(p, (t) => surface(t, 0.083, 0.415), 15, 0.205, 'brass', color)
    studioPin(p, surface(0.5, 0.057, 0.39), 0, 0.751, color)
  }
  // The iron backing follows the cylindrical face of the scutum.
  if (roman) {
    const at = (x, y, h) => [x, y - 8, 10 - 0.0135 * x * x + h]
    p.use('steel', 0x554239)
    p.grid(
      32,
      12,
      (s, t, o) => {
        ;[o.x, o.y, o.z] = at((s - 0.5) * 31, (t - 0.5) * 27, 0.23)
      },
      { thick: 0.3 },
    )
    for (const k of xe) {
      studioSeam(p, (t) => at(-15 + 30 * t, k * 13.2, 0.41), 23, 0.249, 'brass', color)
      studioSeam(p, (t) => at(k * 15, -13 + 26 * t, 0.41), 6, 0.249, 'brass', color)
      for (const a of [-1, 1]) studioPin(p, at(k * 13.71, a * 11.93, 0.52), k * 0.34, 0.86, color)
    }
  }
}
