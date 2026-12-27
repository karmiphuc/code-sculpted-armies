// The bare Fjord suit uses the tunic block on the field. On the sitter
// give the chest its own surface between the same belt and mantle sockets.
// The scapula, latissimus and ribs travel on the existing coat weights.
function studioBareTorso(p, hex, seed) {
  const { abs, exp, cos, sin, PI } = Math
  const g = (x, w) => exp(-((x / w) ** 2))
  const S = knStep
  const skin = knCol(hex)
  const at = (a, y, q = {}) => {
    const [width, front, back, center] = knWaist(y)
    const s = sin(a),
      c = cos(a),
      u = abs(a)
    const flank = g(u - 1.42, 0.42)
    const taper = S(145, 154, y)
    const belt = S(98, 107.4, y)
    const fill = (1.02 + 0.61 * g(y - 111, 5) + 0.17 * g(y - 127, 7) + 2.66 * g(y - 105.8, 7.64)) * (1 - taper)
    const x = (width + fill) * s
    const ax = abs(x)
    const h = y + 0.287 * s + 0.19 * sin(x * 0.24)
    const pit = h - 128.91 - 0.024 * (ax - 5.1) ** 2
    const breast = S(-2.11, 0.78, pit) * S(145.5, 133.63, h) * S(0.194, 3.88, ax) * S(19.2, 12.3, ax)
    const crease = g(pit + 0.62, 0.791) * g(ax - 8.2, 7.06)
    const sternum = g(x, 0.946) * g(h - 136.4, 6.69)
    const collar = g(h - 145.54 - 0.13 * ax, 0.83) * g(ax - 7, 6.21)
    const clavicle = g(x, 2.86) * g(h - 145.31, 1.32)
    const notch = g(h - 129.56 + 0.59 * ax, 1.53) * g(ax - 7.812, 3.343)
    const side = g(ax - 7.753 + 0.019 * (h - 117.33) ** 2, 1.21) * g(h - 116, 7.52)
    const muscle = g(ax - 3.84, 3.38) * g(h - 118, 10.4)
    const hollow = g(x, 1.174) * g(h - 119.5, 9.124)
    const fold = g(h - 119.914 + 0.097 * ax, 0.94) + 0.847 * g(h - 114.17 - 0.089 * ax, 0.71)
    const navel = g(x + 0.334, 0.718) * g(y - 110.471, 0.618)
    const pec = 1.24 * breast - 0.306 * crease - 0.261 * sternum + 0.293 * collar - 0.428 * clavicle
    const belly = 0.33 * muscle - 0.189 * hollow - 0.17 * side - 0.267 * fold * muscle - 0.456 * navel - 0.202 * notch
    const ribs = 0.138 * cos((h - 0.368 * ax) * 1.71) * g(ax - 12.916, 3.236) * g(h - 124.163, 4.662)
    const shoulder = 0.597 * g(ax - 8.646, 6.496) * g(h - 135.43, 9.494) - 0.701 * g(ax, 1.341)
    const r =
      (c > 0 ? (pec + belly + ribs + 0.39 * g(h - 112.5, 6.753)) * S(0.03, 0.654, c) : shoulder * c * c) *
      belt *
      (1 - taper)
    q.x = x + flank * s * (0.677 * g(y - 130, 7.88) - 0.411 * g(y - 117.94, 6.421))
    q.z = center + ((c > 0 ? front : back) + fill + r) * c
    q.y = y
    q.v = y
    q.u = 312 + 17 * a
    q.shade =
      (0.995 - 0.169 * taper - 0.146 * S(110, 106.94, h)) *
      (1 -
        S(0.073, 0.664, c) *
          (0.307 * crease +
            0.152 * sternum +
            0.127 * clavicle +
            0.101 * hollow +
            0.055 * side +
            0.532 * navel +
            0.08 * fold * muscle))
    return q
  }
  // Concentrate the sampling around the visible chest. The mantle covers the back.
  const nx = 60
  const ny = 45
  const start = p.P.length / 3
  p.on(knCoatBone).use('skin', skin)
  p.grid(nx, ny, (s, t, q) => {
    const a = PI * (2 * s - 1)
    at(a - 0.541 * sin(a), 98 + 56 * t, q)
  })
  // A cooler shadow below the fur. Keep the spine clear of the cloak.
  for (let i = start; i < p.P.length / 3; i++) {
    const k = i * 3,
      j = i * 4
    const x = p.P[k],
      y = p.P[k + 1],
      z = p.P[k + 2]
    const tan = g(y - 139.594, 5.38) * g(abs(x) - 10, 6.9) * S(2, 7, z)
    const graze = g(y - 118.37 + 0.887 * x, 0.386) * g(x + 9, 3.389) * S(4, 9, z)
    p.C[j] *= 1 + 0.041 * tan + 0.096 * graze
    p.C[j + 1] *= 1 - 0.106 * tan - 0.138 * graze
    p.C[j + 2] *= 1 - 0.133 * tan - 0.176 * graze
  }
  // A few broken, curved hairs follow the form and radiate from the
  // sternum. Position the roots on the sculpt, even where the skin dips.
  const rand = knRand(4153 + seed)
  for (let strand = 0; strand < 482; strand++) {
    const a = (rand() + rand() - 1) * 1.17,
      k = a < 0 ? -1 : 1
    const y = 108 + 36 * rand()
    if (y < 127 && abs(a) > 0.144 + rand() * 0.207) continue
    const r = 0.013 + 0.023 * rand()
    const length = 0.45 + 1.08 * rand()
    const wind = k * (0.008 + rand() * 0.041 + 0.034 * g(y - 137, 6))
    const dark = 0.208 + rand() * 0.285
    p.use(
      'skin',
      skin.map((v, j) => v * dark * (j ? 0.84 : 1)),
    )
    p.grid(
      1,
      2,
      (s, t, q) => {
        const b = a + wind * t + 0.012 * k * sin(t * PI) + ((s - 0.5) * r * (1.78 - 1.66 * t)) / 15
        at(b, y - t * length, q)
        q.z += 0.072 + 0.109 * sin(t * PI)
      },
      { flip: true },
    )
  }
}

// Over the elbow the skin compresses on the inside. Keep the insertion of
// the two forearm muscles just shy of the cuff and the existing wrist.
function studioArms(p, c, from) {
  const { abs, exp, cos, sin, PI } = Math
  const g = (x, w) => exp(-((x / w) ** 2))
  p.use('skin', c.skin)
  for (const k of xe) {
    p.on(knArmBone(k))
    p.grid(
      20,
      Math.ceil(18.19 * (2.067 - from)),
      (s, t, q) => {
        const u = knMix(from, 2.064, t),
          a = (2 * s - 1) * PI
        const f = cos(a),
          side = k * sin(a)
        const fore = g(u - 1.34, 0.311)
        const crease = g(u - 0.993 + 0.047 * side, 0.023) * knStep(0.44, 0.963, f)
        const tendon = g(side - 0.46 + 0.32 * (u - 1), 0.181) * g(u - 1.611, 0.556) * knStep(0.2, 0.831, f)
        const vein =
          g(side + 0.18 + 0.32 * sin(4.31 * u) + 0.04 * sin(37.14 * u), 0.087) *
          g(u - 1.482, 0.312) *
          knStep(0.34, 0.898, f)
        const radius =
          0.139 +
          0.285 * fore * side +
          0.152 * tendon -
          0.214 * crease +
          0.083 * vein +
          0.293 * g(u - 0.56, 0.316) * f * f -
          0.164 * g(u - 1.922, 0.088)
        ;[q.x, q.y, q.z] = knLimbPoint(k, false, u, a, radius, 1)
        q.shade = 1 - 0.259 * crease - 0.087 * vein - 0.096 * g(u - 1.91, 0.13) - 0.124 * g(u - 1, 0.11) * abs(side)
        q.u = (s - 0.5) * 31
        q.v = u * 28
      },
      { flip: true },
    )
  }
}

// Worn pigment hugs the deltoid. The torque and rolled borders all use
// the same arm cross-section so they stay concentric during a swing.
function studioTorque(p, hex) {
  const { cos, sin, PI } = Math
  for (const k of xe) {
    p.on(knArmBone(k))
    const at = (u, s, r) => knLimbPoint(k, false, u, (s * 2 - 1) * PI, r, 1)
    for (const [a, b] of [
      [0.405, 0.49],
      [0.556, 0.596],
    ]) {
      p.use('skin', 0.76, 1)
      p.grid(
        32,
        2,
        (s, t, q) => {
          const x = s * knTau
          const u = knMix(a, b, t) + 0.011 * sin(x * 4) + 0.006 * cos(x * 9 + t * 2) + 0.004 * sin(x * 29 + t)
          const r = 0.153 + 0.287 * cos(x) ** 2
          ;[q.x, q.y, q.z] = at(u, s, r)
          q.shade = 0.818 + 0.113 * cos(x * 21 + t * 2) + 0.066 * cos(x * 39)
        },
        { flip: true },
      )
    }
    const band = (a, b, r, shade) => {
      p.use('brass', shade)
      p.grid(
        24,
        2,
        (s, t, q) => {
          ;[q.x, q.y, q.z] = at(knMix(a, b, t), s, r + 0.082 * sin(t * PI) + 0.237 * cos(s * knTau) ** 2)
        },
        { flip: true, thick: shade === hex ? 0.276 : 0 },
      )
    }
    band(0.71, 0.785, 0.384, hex)
    band(0.71, 0.723, 0.463, 0xc89549)
    band(0.772, 0.785, 0.463, 0xc89549)
    p.use('brass', 0xe9bf66)
    for (let i = 0; i < 18; i++) {
      const s = i / 18
      p.ball(...at(0.748, s, 0.494 + 0.237 * cos(knTau * s) ** 2), 0.153, 0.181, 0.153, 4, 3)
    }
  }
}
