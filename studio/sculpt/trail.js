// Flatten the folded front and its sewn border under the straps.
// The belt and the hem beneath it remain on the original coat.
function studioTrailPanel(P, start) {
  for (let i = start; i < P.length; i += 3) {
    const y = P[i + 1]
    // Compress the padded shoulder directly under the leather.
    const weight =
      knStep(137, 144, y) *
      knStep(154, 149, y) *
      knStep(1, 9, Math.abs(P[i])) *
      knStep(18, 13, Math.abs(P[i])) *
      knStep(-4, 4, P[i + 2])
    P[i + 1] -= 1.08 * weight
    P[i + 2] -= 1.28 * weight * knStep(3, 9, P[i + 2])
    const t = knStep(106, 112, y) * knStep(146, 136, y)
    if (!t) continue
    const waist = t * knStep(124, 115, y)
    P[i] *= 1 - 0.088 * waist
    P[i + 2] -= 1.5 * t * knStep(6, 12, P[i + 2])
  }
}

// The front of the veil follows the chin, even on a long beard. The
// sides turn back above the shoulder straps as the wearer looks around.
function studioTrailVeil(p, use, low) {
  const { sin, cos, PI } = Math
  const hero = studioCut.portrait
  const at = (s, t, lift = 0, o = {}) => {
    const a = (s - 0.5) * knTau
    const x = sin(a),
      z = cos(a)
    const bib = knStep(0.26, 1, z)
    const bottom = knMix(144.2, low, bib) + 0.87 * sin(3 * a) + 0.6 * x
    const top = 162 + 0.51 * x + 0.32 * sin(2 * a)
    const y = knMix(bottom, top, t)
    // Set the diagonal folds on the bias. Soften each one before it
    // reaches the rolled edge, where the cloth is pulled tight.
    const folds = 0.64 * sin(0.97 * y + 2.82 * x + 0.8 * z) + 0.2 * sin(1.64 * y + 3.5 * x) + 0.24 * sin(6 * a - 2 * t)
    const gather = sin(PI * t)
    // Reserve space over both cheekbones under the high fold.
    const cheeks = knStep(153, 157.7, y) * knStep(162, 158.3, y) * knStep(0.18, 0.57, z) * knStep(0.98, 0.78, z)
    const r = folds * (0.15 + 0.92 * gather) + 0.94 * cheeks + lift
    const span = knMix(12.25, 10.68, t) + 0.81 * gather
    const depth = z > 0 ? knMix(14.75, 12.63, t) + 1.27 * gather : 11.75
    o.x = x * (span + r)
    o.y = y
    o.z = z * (depth + r)
    o.shade = 0.94 + 0.135 * folds
    return [o.x, o.y, o.z]
  }
  p.use(...use).on((x, y, z) => {
    const front = knStep(-0.56, 0.81, z / Math.hypot(x, z))
    const follow = front * (0.82 + 0.18 * knStep(low, 153, y))
    return [3, 4, knMix(knStep(143, 159, y), 1, follow)]
  })
  p.grid(hero ? 64 : 32, hero ? 30 : 18, (s, t, o) => at(s, t, 0, o))
  const edge = (t, lift) => (s) => at(s, t, lift)
  studioSeam(p, edge(1, 0.02), hero ? 76 : 42, 0.17, ...use)
  studioSeam(p, edge(0, 0.05), hero ? 76 : 42, 0.16, ...use)
  if (hero) {
    studioStitch(p, edge(0.965, 0.08), 108, 0.06, 0xc6ab6e)
    studioSeam(p, edge(0.052, 0.13), 88, 0.087, 'linen', 0xad8645)
    studioStitch(p, edge(0.09, 0.12), 128, 0.066, 0xdbc38a)
  }
}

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
function studioRoll(p, realm) {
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
    studioPackStrap(p, k, realm)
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

function studioPack(p, realm) {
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
  studioRoll(p, realm)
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

// An untwisted strap over the shoulder, around the chest and back into
// the side of the pack. The pen's transport frame for a round tube can
// turn a flat leather strap edge-on as it comes over the shoulder.
function studioPackStrap(p, k, realm) {
  const hero = studioCut.portrait
  // Keep the existing wide run around the Japanese straw rain cape.
  if (realm === 'japan') {
    const path = [
      [k * 9, 146.7, -17],
      [k * 13.5, 149.5, -4],
      [k * 11.6, 143, 12.6],
      [k * 13.1, 126, 14.4],
      [k * 17, 114, 3],
      [k * 13, 109, -16],
    ]
    p.tube(path, [[2, 0.6]], { seg: hero ? 8 : 4, up: [0, 0, 1] })
    return
  }
  const fur = realm === 'spain'
  const hood = realm === 'fjord' || realm === 'france' || realm === 'vale'
  const rows = [
    // distance from centre, height, depth, half width, outward normal
    [9, 142.7, -16.3, 1.4, 0, 0.7, -0.7],
    [12, 145.9, -10.5, 1.23, 0.14, 0.9, -0.5],
    [12.45, 149.4, -4, 1.23, 0.12, 1, 0],
    [11.75, 148.3, 5.2, 1.23, 0.2, 0.9, 0.4],
    [7.7, 143, 13.6, 1.6, 0.32, 0.48, 0.8],
    [2.42, 136, 15.5, 1.39, 0.2, 0.2, 1],
    [2.22, 124, 13, 1.39, 0.23, -0.11, 1],
    [10.6, 116, 11.4, 1.52, 0.68, 0, 0.75],
    [16.3, 114.7, 5.1, 1.66, 0.95, 0, 0.3],
    [16.7, 112, -6, 1.66, 0.93, 0, -0.32],
    [13.1, 109, -17.5, 1.55, 0.5, 0, -0.86],
  ]
  if (fur || hood || realm === 'jade') {
    // Feed the strap underneath the collar, between the mantle
    // and the shirt. The stitched ends come out below the shoulder.
    rows[1] = [11.8, 141, -10.5, 1.08, 0.14, 0.9, -0.5]
    rows[2] = [11.25, 144, -4, 1.08, 0.12, 1, 0]
    rows[3] = [10.9, 144.5, 6.5, 1.12, 0.2, 0.9, 0.4]
  }
  // On the open desert collar the forward turn of the strap sits
  // on the clavicle, under the chin as the head turns to the side.
  if (realm === 'dune') {
    rows[3][1] = 145.4
    rows[4] = [4.5, 144, 12.7, 1.33, 0.32, 0.48, 0.8]
    rows[5] = [2.42, 136, 13.8, 1.22, 0.2, 0.2, 1]
    // Lead the waist strap above the elbow on the backswing.
    rows[8] = [16, 115.5, 4, 1.45, 0.95, 0, 0.3]
    rows[9] = [14.8, 113.1, -6, 1.45, 0.93, 0, -0.32]
  }
  if (fur) {
    rows[4] = [8.8, 143.8, 14.8, 1.6, 0.32, 0.48, 0.8]
    rows[5][2] = 16.7
  } else if (hood) {
    rows[4][2] = 11.1
    rows[5][2] = 12.1
    rows[6][2] = 12
  } else if (realm === 'jade') {
    rows[0][1] = 139.4
    rows[1][1] = 138.8
    rows[2][1] = 141.2
    rows[5][1] = 132.2
    rows[5][2] = 14.9
  }
  const frames = rows.map(([x, y, z, w, nx, ny, nz], i) => {
    const a = rows[Math.max(i - 1, 0)],
      b = rows[Math.min(i + 1, rows.length - 1)]
    const d = new ie(k * (b[0] - a[0]), b[1] - a[1], b[2] - a[2]).normalize()
    const side = new ie().crossVectors(d, new ie(nx * k, ny, nz)).normalize()
    const normal = new ie().crossVectors(side, d)
    return { x: k * x, y, z, w, side, normal }
  })
  const point = (j, s, t) => {
    const { x, y, z, w, side, normal } = frames[j]
    return [x + w * side.x * s + normal.x * t, y + w * side.y * s + normal.y * t, z + w * side.z * s + normal.z * t]
  }
  const path = hero
    ? [
        [0, 0.39],
        [-0.87, 0.39],
        [-1, 0.27],
        [-1, -0.24],
        [-0.87, -0.36],
        [0, -0.36],
        [0.87, -0.36],
        [1, -0.24],
        [1, 0.27],
        [0.87, 0.39],
        [0, 0.39],
      ]
    : [
        [0, 0.46],
        [-1, 0],
        [0, -0.4],
        [1, 0],
        [0, 0.46],
      ]
  p.on(knB.chest).use('leather', 0x69432c)
  // Sample both the leather and the stitches on the same rounded turn.
  function strap(v, s, t) {
    const j = Math.min(rows.length - 2, Math.floor(v))
    const u = v - j
    const a = point(j, s, t),
      b = point(j + 1, s, t)
    if (!hero || u === 0 || u === 1) return u === 1 ? b : a
    const m = point(Math.max(j - 1, 0), s, t)
    const n = point(Math.min(j + 2, rows.length - 1), s, t)
    return a.map(
      (x, i) => knMix(x, b[i], u * u * (3 - 2 * u)) + 0.5 * u * (1 - u) * ((b[i] - m[i]) * (1 - u) - (n[i] - x) * u),
    )
  }
  const subdivisions = hero ? 4 : 1
  p.grid(
    path.length - 1,
    (rows.length - 1) * subdivisions,
    (s, t, o, i, j) => {
      ;[o.x, o.y, o.z] = strap(j / subdivisions, ...path[i])
    },
    { flip: true },
  )
  if (!hero) return
  for (const k of xe) {
    studioSeam(p, (t) => strap(2 + 7 * t, k * 0.82, 0.39), 44, 0.069, 'leather', 0x37251c)
    studioStitch(p, (t) => strap(2 + 7 * t, k * 0.7, 0.412), 58, 0.055, 0xaa8656)
    // Riveted brass slides on the breast.
    studioSeam(p, (t) => strap(5.22 + 0.36 * t, k * 1.02, 0.56), 5, 0.155, 'brass', 0xc09950)
    studioSeam(p, (t) => strap(5.4 + k * 0.18, 2.04 * t - 1.02, 0.56), 6, 0.155, 'brass', 0xc09950)
    p.use('brass', 0xb3894f).ball(...strap(5.07, k * 0.53, 0.43), 0.18, 0.18, 0.15, 7, 5)
  }
  studioSeam(p, (t) => strap(5.18 + 0.38 * t, 0, 0.59), 5, 0.105, 'brass', 0xc09950)
  if (fur) {
    // Bind the slit in the thick sheepskin where the leather comes through.
    const welt = (t) => strap(3.91, 2.72 * t - 1.36, 0.69 - 1.25 * (2 * t - 1) ** 4)
    studioSeam(p, welt, 16, 0.31, 'leather', 0x573420)
    for (const end of [0.09, 0.91]) studioPin(p, welt(end), 0, 0.32)
    const v = 4.15
    for (const k of xe) studioSeam(p, (t) => strap(v + k * 0.085, 2.04 * t - 1.02, 0.51), 6, 0.12, 'brass', 0xbc9553)
    p.use('brass', 0xb3894f).ball(...strap(v, 0, 0.51), 0.34, 0.28, 0.22, 10, 6)
  }
  for (const v of [5.74, 5.87, 6]) p.use('leather', 0x2e1e19).ball(...strap(v, 0, 0.416), 0.118, 0.134, 0.096, 6, 4)
}
