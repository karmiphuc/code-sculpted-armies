// Give the ends of the fur collar a little more of the shoulder's motion.
// This clears the pressing arm without pulling the front through the chest.
function studioCapeBone(x, y) {
  const b = knCoatBone(x, y)
  if (b[1] === knB.armL || b[1] === knB.armR) return [b[0], b[1], Math.min(1, b[2] * 1.29)]
  return b
}

// Pathfinders carry a wool blanket, leather pack, cooking pan and coil of
// rope. The bedroll and the shoulder straps share their attachment points
// in the game and portrait versions. Measurements are in the chest frame.
function studioRoll(p) {
  const hero = studioCut.portrait
  const { sin, cos } = Math
  const ends = [
    [-25, 141.3, -23],
    [-12, 142.7, -24],
    [12, 142.7, -24],
    [25, 141.3, -23],
  ]
  p.on(knB.chest).use('wool', 1, 1)
  p.tube(
    ends,
    [
      [6.6, 6.6],
      [7.2, 7.2],
      [7.2, 7.2],
      [6.6, 6.6],
    ],
    { seg: hero ? 32 : 9 },
  )
  for (const k of xe) {
    p.use('leather', knPot.dark)
    p.tube(
      [
        [k * 9 - 1.4, 142.7, -24],
        [k * 9 + 1.4, 142.7, -24],
      ],
      7.7,
      { seg: hero ? 32 : 9, cap: '' },
    )
    const path = [
      [k * 9, 146.7, -17],
      [k * 13.5, 149.5, -4],
      [k * 11.6, 143, 12.6],
      [k * 13.1, 126, 14.4],
      [k * 17, 114, 3],
      [k * 13, 109, -16],
    ]
    p.tube(path, [[2, 0.6]], { seg: hero ? 8 : 4, up: [0, 0, 1] })
    if (!hero) continue
    // The ends follow the slope of the blanket, including the spiral fold.
    const end = (a, r, lift = 0) => {
      const y = cos(a) * r,
        z = sin(a) * r
      return [k * (25 + 0.106 * y - 0.076 * z + lift), 141.3 + y, -23 + z]
    }
    studioSeam(p, (t) => end(knTau * t, 6.51), 45, 0.16, 'wool', 0.86, 1)
    studioSeam(p, (t) => end(t * knTau * 3.75, 0.2 + 6.28 * t, 0.06), 114, 0.15, 'wool', 0.59, 1)
    studioSeam(p, (t) => end(t * knTau * 3.75, 0.47 + 6.05 * t, 0.095), 114, 0.094, 'wool', 1.18, 1)
    for (const x of [-1, 1]) {
      const ring = (t) => [9 * k + x * 1.05, 142.7 + cos(t * knTau) * 7.72, -24 + sin(t * knTau) * 7.72]
      studioSeam(p, ring, 44, 0.105, 'leather', 0x856041)
      studioStitch(p, (t) => [9 * k + x * 0.8, 142.7 + cos(t * knTau) * 7.71, -24 + sin(t * knTau) * 7.71], 35, 0.064)
    }
    // Narrow brass buckles sewn to the back of each strap.
    p.at(k * 9, 142.45, -31.78, 0, 0, 0, () => {
      p.use('brass', 0xa87939)
      for (const j of xe) {
        p.box(0, j * 1.94, 0, 3.72, 0.34, 0.49)
        p.box(j * 1.76, 0, 0, 0.33, 3.94, 0.49)
      }
      p.box(0, 0, -0.19, 0.27, 3.81, 0.36)
    })
    for (let i = 0; i < 3; i++)
      p.use('leather', 0x261d19).ball(
        k * 9,
        145.4 + i * 0.83,
        -24 - Math.sqrt(7.7 ** 2 - (2.7 + i * 0.83) ** 2),
        0.18,
        0.2,
        0.14,
        7,
        5,
      )
  }
}

function studioPack(p) {
  const { sin, cos } = Math
  const raw = 0x825631,
    piping = 0x4c3522
  p.on(knB.chest).use('leather', raw)
  p.loft(
    [
      [105.8, 9, 7, 3.9, -24],
      [107.1, 12, 8, 5, -24],
      [110, 13.4, 9.3, 5.7, -24],
      [124, 13.5, 9.6, 6.2, -24],
      [136, 12.2, 8.1, 5.5, -24],
      [139, 8, 5, 3, -24],
    ],
    { seg: 30, cap: 'tb', fold: (a, t) => sin(a * 5 + t * 2.3) * 0.36 },
  )
  studioRoll(p)
  p.use('leather', 0x704327)
  const flap = (s, t, out = 0) => {
    const a = 2.5 * (s - 0.5)
    return [13.94 * sin(a), 126.8 + 10.1 * t + 3.7 * a * a * (1 - t), -24 - (7.26 + out) * cos(a)]
  }
  p.grid(
    22,
    7,
    (s, t, o) => {
      ;[o.x, o.y, o.z] = flap(s, t)
    },
    { thick: 0.29, flip: true },
  )
  studioSeam(p, (t) => flap(t, 0, 0.26), 39, 0.2, 'leather', piping)
  studioStitch(p, (t) => flap(t, 0.09, 0.35), 42, 0.069)
  for (const k of xe) {
    const lock = flap(0.5 + k * 0.305, 0.2, 0.55)
    p.at(...lock, 0, -k * 0.48, 0, () => {
      p.use('leather', piping).box(0, -2.92, -0.03, 2.6, 8.26, 0.58)
      p.use('brass', 0xb08849)
      p.ball(0, 0.42, -0.37, 0.49, 0.49, 0.22, 12, 6)
      for (const d of xe) {
        p.box(d * 1.49, -2.74, -0.39, 0.28, 3.25, 0.32)
        p.box(0, -2.74 + d * 1.61, -0.39, 3.14, 0.28, 0.32)
      }
      p.box(0, -2.74, -0.62, 0.3, 3.28, 0.29)
    })
  }
  // The pan hangs by its handle against the back, with a rolled lip
  // and a turned base. Leave room beneath the flap for the strap.
  p.use('leather', piping).box(0, 129.25, -32.14, 2.87, 8.6, 1.6)
  p.use('steel', 0x484947)
  p.at(0, 119.1, -32.6, Math.PI / 2, 0, 0, () =>
    p.loft(
      [
        [-1.4, 8.7, 8.7],
        [0.26, 8.26, 8.26],
        [1.75, 7.02, 7.02],
        [2.24, 6.35, 6.35],
      ],
      { seg: 36, cap: 'tb' },
    ),
  )
  for (const [r, z, c] of [
    [8.62, -31.21, 0x9b9384],
    [6.22, -34.79, 0x877e6d],
    [4.6, -34.88, 0x47433c],
  ]) {
    studioSeam(p, (t) => [r * cos(t * knTau), 119.1 + r * sin(t * knTau), z], 42, 0.24, 'steel', c)
  }
  p.use('brass', 0xa27242).box(0, 129.1, -33.25, 3.35, 4.96, 0.74)
  for (const k of xe) p.use('steel', 0x584734).ball(k * 0.81, 130.04, -33.72, 0.37, 0.37, 0.24, 10, 6)
  // Fibres go round each coil rather than pointing along the chest.
  for (let j = 0; j < 3; j++) {
    const r = 6.91 - 1.64 * j
    for (let strand = 0; strand < 3; strand++) {
      studioSeam(
        p,
        (t) => {
          const a = knTau * t,
            w = a * (20 - j * 4) + (knTau * strand) / 3
          return [
            15 + 0.164 * r + 0.36 * sin(w),
            119.8 + cos(a) * (r + 0.36 * cos(w)),
            -24 + sin(a) * (r + 0.36 * cos(w)),
          ]
        },
        105,
        0.47,
        'linen',
        [0xad864e, 0x8a673e, 0xd6ad74][strand],
      )
    }
  }
  p.use('leather', piping).box(16.17, 125.48, -24, 3.31, 5.8, 1.71)
}
