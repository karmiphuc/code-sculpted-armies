// Keep the host's hanging hide. Give the headdress a shaped muzzle and
// eyebrows, recessed eyes, canine roots and fur that follows the cheek.
function studioPelt(p, hex, bear) {
  const { cos, sin, PI, abs, max } = Math
  const hair = knCol(hex)
  const colour = (f) => hair.map((v, i) => v * f * (i === 0 ? 1.04 : 0.96))
  const w = bear ? 1.11 : 0.97
  const scale = bear ? 0.96 : 1.088
  const rng = knRand(hex)
  const edge = (a, u) => {
    const b = cos(a),
      z = b > 0 ? b * 12.76 : b * 10.4
    const width = (1 + 0.082 * sin(u * PI)) * Math.sqrt(max(0, 1 - u ** 3.4))
    return [
      w * width * 9.17 * sin(a),
      169.11 + 15.62 * u + 0.86 * cos(4 * a) * (1 - u) ** 3,
      -0.89 + z * width + 1.98 * Math.exp(-(((u - 0.4) / 0.26) ** 2)) * b,
    ]
  }
  p.on(4).use('fur', colour(0.92))
  p.grid(
    64,
    20,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = edge((s - 0.5) * knTau, t)
      q.shade = 0.64 + 0.42 * t + 0.14 * sin(17 * s + t * 7)
    },
    { thick: 0.57 },
  )
  const snout = (s, t, delta = 0) => {
    const a = (s - 0.5) * knTau
    const xr = 7.9 * w - 5.4 * t ** 1.34 + 1.08 * Math.sin(PI * t * 2.1)
    const yr = 4.23 + 0.65 * sin(PI * t) - 1.65 * t
    const y = 177.5 - 3.22 * t + 0.63 * sin(PI * t)
    return [(xr + delta) * sin(a), y + (yr + delta) * cos(a), 7.4 + 15.25 * t * scale - 0.41 * cos(a)]
  }
  p.use('fur', colour(1.12))
  p.grid(
    44,
    21,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = snout(s, t)
      q.shade = 0.85 + 0.29 * t - 0.15 * Math.sin(s * 11) + 0.052 * cos(31 * t + s * 7)
      q.u = s * 37
      q.v = t * 18
    },
    { flip: true },
  )
  const end = 7.4 + 15.25 * scale
  // Lay curved clumps along the hide. Roots enter the cloth, tips follow
  // its silhouette instead of pointing away from the head like spines.
  p.ball(0, 174.31, end - 0.33, 3.59 * w, 2.47, 0.85, 21, 12)
  const makeLock = (start, finish, r, f, n = [0, 0, 1]) => {
    const mid = start.map((v, i) => knMix(v, finish[i], 0.52) + n[i] * 0.32)
    p.use('fur', colour(f))
    p.tube([start, mid, finish], [r * 1.29, r, 0.009], { seg: 4, smooth: 2, cap: '' })
  }
  for (const k of xe) {
    if (bear) {
      p.use('fur', colour(0.89))
      p.at(k * 7.6, 183.91, -0.64, 0.16, k * 0.32, -k * 0.39, () => {
        p.ball(0, 0, 0, 3.77, 4.29, 1.71, 19, 10)
        p.use('leather', 0x2f2119)
        p.ball(0, 0.06, 0.82, 2.67, 3.03, 1.04, 18, 11)
        studioSeam(p, (t) => [2.84 * sin(t * knTau), 0.27 + 3.21 * cos(t * knTau), 1.14], 32, 0.53, 'fur', colour(1.29))
      })
    } else {
      p.use('fur', hex)
      p.tube(
        [
          [k * 6.65, 180, -1],
          [k * 8.31, 188, -1.47],
          [k * 9.1, 193.8, -2.2],
        ],
        [
          [3.03, 1.66],
          [2.29, 1.17],
          [0.15, 0.12],
        ],
        { seg: 12, smooth: 2 },
      )
    }
    const eyeX = k * 5.69 * w
    p.at(eyeX, 179.04, 11.57, -0.11, k * 0.46, k * 0.19, () => {
      p.use('leather', 0x291f18)
      p.ball(0, 0.02, 0, 2.3, 1.79, 1.28, 19, 11)
      p.use('lacquer', 0x513113)
      p.ball(0, 0, 0.81, 1.21, 1.08, 0.91, 18, 11)
      p.use('lacquer', 0x19100c)
      p.ball(0, 0.02, 1.31, 0.76, 0.722, 0.51, 16, 11)
      p.use('bone', 0xc9ac78)
      p.ball(-0.22, 0.32, 1.78, 0.145, 0.121, 0.052, 8, 5)
      for (const d of xe) {
        const lid = (t) => [
          k * (t - 0.5) * 4.31,
          d * (0.23 + 0.75 * sin(PI * t)) + 0.31 * (t - 0.5),
          0.88 + 0.61 * sin(PI * t),
        ]
        p.use('fur', colour(d > 0 ? 0.89 : 0.55))
        p.tube(
          studioPath(12, lid),
          studioPath(12, (t) => 0.19 + (d > 0 ? 0.65 : 0.35) * Math.sin(t * PI)),
          { seg: 7 },
        )
      }
      for (let j = 0; j < 25; j++) {
        const x = rng() * 3 - 1.5,
          h = rng()
        makeLock(
          [k * x, 1.0 + h * 0.35, 0.66],
          [k * (x + 0.61 + rng()), 1.51 + h * 0.63, 1.28],
          0.149 + rng() * 0.08,
          0.75 + 0.68 * rng(),
        )
      }
    })
    p.use('fur', colour(1.32))
    p.ball(k * 2.4 * w, 173.77, end - 1.33, 2.62 * w, 2.28, 2.02, 17, 11)
    for (let i = 0; i < 14; i++) {
      const y = rng() * 1.85 + 173.32,
        x = k * (2.54 + rng() * 1.64)
      p.use('leather', 0x35271c)
      p.ball(x, y, end + 0.38 - 0.16 * abs(x), 0.146, 0.122, 0.289, 6, 4)
    }
    p.use('leather', 0x322322)
    p.tube(
      [
        [k * 5.27 * w, 172.71, 11.36],
        [k * 4.43 * w, 172.04, 15.16],
        [k * 3.39 * w, 172.01, end - 2.03],
        [k * 1.38 * w, 172.07, end - 0.91],
      ],
      [
        [1.36, 0.8],
        [0.93, 0.66],
        [0.77, 0.57],
        [0.55, 0.43],
      ],
      { seg: 9, smooth: 3 },
    )
    // Canines are thick at the gum, then curve back and taper.
    for (const [z, l, x, r] of [
      [end - 2.26, 4.83, 3.11, 1.02],
      [end - 5.0, 2.66, 3.72, 0.65],
      [end - 7.3, 2.44, 4.38, 0.69],
    ]) {
      p.use('bone', 0xcdb998)
      const line = (t) => [
        k * (x * w + 0.29 * sin(PI * t)),
        172.49 - t * l * 1.08,
        z + 0.3 * sin(PI * t) - 0.59 * t * t,
      ]
      p.tube(
        studioPath(7, line),
        studioPath(7, (t) => r * (1 - t ** 1.32) + 0.038),
        { seg: 10 },
      )
      p.use('leather', 0x4e3725)
      p.tube([line(0.03), line(0.2)], [r * 1.23, r * 1.03], { seg: 10 })
    }
    // Tufts extend from the actual surface of the pelt and muzzle.
    p.on((x, y) => [3, 4, knStep(148, 158, y)])
    const hide = (a, y, d) => {
      const width = 11.6 + 0.18 * max(0, 160 - y) - 0.122 * max(0, y - 168) - 0.31 * max(0, y - 175)
      const height = 11.2 - 0.188 * max(0, 168 - y) - 0.4 * max(0, y - 175)
      return [k * (width + d) * sin(a), y, (height + d + (cos(a) < 0 ? 2.5 : 0)) * cos(a) - 0.64]
    }
    for (let i = 0; i < 327; i++) {
      const a = 0.76 + rng() * 1.14,
        y = 154 + 27 * rng()
      const b = a + 0.023 + 0.044 * sin(a * 7 + y * 0.44) + 0.066 * (rng() - 0.5),
        dy = 2.74 + 2.12 * rng()
      const off = 0.04 + 0.32 * sin(15 * a + y * 0.46)
      makeLock(
        hide(a, y, off - 0.56),
        hide(b, y - dy, off + 0.52 + rng() * 0.3),
        0.112 + rng() * 0.153,
        0.77 + rng() * 0.46,
        [k * sin(a), 0, cos(a)],
      )
    }
    p.on(4)
    for (let i = 0; i < 126; i++) {
      const s = 0.5 + k * (0.113 + rng() * 0.209),
        t = 0.19 + 0.7 * rng()
      const a = (s - 0.5) * knTau
      makeLock(
        snout(s, t, -0.31),
        snout(s + k * (0.024 + rng() * 0.043), t - 0.061 - rng() * 0.086, 0.19),
        0.102 + rng() * 0.11,
        0.81 + rng() * 0.43,
        [sin(a), cos(a), 0],
      )
    }
  }
  p.use('leather', 0x201b18)
  p.ball(0, 175.38, end - 0.11, 2.42 * w, 1.72, 1.21, 23, 15)
  for (const k of xe) {
    p.use('leather', 0x100f0e)
    p.at(k * 1.14, 175.66, end + 0.84, 0.22, k * 0.3, k * -0.64, () => p.ball(0, 0, 0, 0.64, 0.37, 0.23, 11, 6))
  }
  studioSeam(p, (t) => [0, 172.29 + t * 2.11, end + 0.26 * t], 10, 0.124, 'leather', 0x211914)
}

// The berserker's mantle turns back under the pile where the edge meets
// his skin. The shoulder line follows the upper arm and the throat follows
// the neck. Vary the tufts in length and value to separate the layers.
function studioMantle(p, hex) {
  const { sin, cos, PI, abs } = Math
  const base = knCol(hex),
    rng = knRand(hex + 381)
  const warmth = (f) => base.map((v, i) => v * f * (i === 0 ? 1.05 : 0.95))
  const levels = [
    [132.9, 24.8, 13.65, 17.9, -1.23],
    [137.6, 26.94, 14.36, 18.9, -1.21],
    [142.11, 27.27, 14.02, 18.72, -1.42],
    [146.55, 24.34, 13.14, 17.43, -1.49],
    [150.13, 19.39, 11.84, 15.34, -1.38],
    [152.93, 14.62, 10.25, 13.1, -1.17],
    [155.38, 9.87, 8.33, 10.64, -0.77],
  ]
  const hide = (s, u, r = 0) => {
    const a = 0.335 + (knTau - 0.67) * s,
      sn = sin(a),
      cs = cos(a),
      tip = 1 - u
    const [y, w, f, b, z] = studioFollow(levels, u)
    const wave = 0.29 * cos(a * 13 - 2.12 * u) + 0.16 * sin(a * 24 + u * 8)
    const curl = knStep(0.045, 0, Math.min(s, 1 - s)) + 0.4 * knStep(0.13, 0, u)
    const drape = 1.9 * abs(sin(a * 14.8 + sin(a * 4.3))) + 0.79 * cos(a * 9)
    const d = wave + r - 0.98 * curl
    return [(w + d) * sn, y + 2.92 * sn * sn * tip - drape * tip ** 3 - 1.26 * curl, z + ((cs > 0 ? f : b) + d) * cs]
  }
  p.on(knYoke).use('fur', warmth(0.72))
  p.grid(
    78,
    16,
    (s, t, q) => {
      ;[q.x, q.y, q.z] = hide(s, t)
      q.shade = 0.81 + 0.24 * t + 0.087 * cos(s * 101 + t * 8)
      q.u = s * 128
      q.v = t * 24
    },
    { thick: 2.31 },
  )
  const fringe = (s, t, w, l, f) => {
    const bend = (s < 0.5 ? 1 : -1) * (0.009 + 0.014 * rng()) * (0.78 + 0.42 * cos(43 * s + 7 * t))
    const flare = 0.27 + 0.61 * rng()
    p.use('fur', warmth(f))
    p.grid(
      2,
      t < 0.14 ? 4 : 3,
      (a, b, q) => {
        const u = t - b * l
        const k = s + b * bend + (a - 0.5) * w * (1 - 0.98 * b ** 1.65)
        const point = hide(k, Math.max(0, u), -0.51 + 1.03 * sin(PI * 0.67 * b) + flare * b + 0.11 * sin(a * 4.1))
        q.x = point[0]
        q.y = point[1] + Math.min(0, u) * 22
        q.z = point[2]
        q.shade = 0.74 + 0.29 * b + 0.16 * sin(PI * a)
        q.u = a * w * 95
        q.v = b * l * 24
      },
      { flip: true },
    )
  }
  for (let row = 0; row < 12; row++) {
    const n = 117 - row * 5
    for (let j = 0; j < n; j++) {
      const s = (j + 0.99 * rng()) / n
      const u = 0.017 + 0.074 * row + 0.086 * rng()
      fringe(s, u, (0.005 + 0.009 * rng()) * (1 + 0.57 * u), 0.106 + 0.108 * rng(), 0.69 + 0.69 * rng())
    }
  }
  // A short leather tie and turned bronze mounts hold the hide at the throat.
  p.on(2)
  const tether = (t) => [(t - 0.5) * 21.82, 142.24 - 3.93 * sin(PI * t), 11.56 + 3.06 * sin(PI * t)]
  for (const d of xe)
    studioSeam(p, (t) => tether(t).map((q, i) => (i === 1 ? q + 0.526 * d : q)), 26, 0.393, 'leather', 0x503122)
  for (const k of xe) {
    p.at(10.85 * k, 142.21, 11.89, -0.024, k * 0.312, 0, () => {
      p.use('brass', 0x906436)
      p.ball(0, 0, 0, 2.38, 2.38, 0.743, 22, 11)
      const loop = (t, r) => [r * sin(t * knTau), r * cos(t * knTau), 0.723]
      studioSeam(p, (t) => loop(t, 1.91), 27, 0.154, 'brass', 0xd0a25c)
      p.use('brass', 0xd5a060)
      for (let i = 0; i < 12; i++) p.ball(...loop(i / 12, 1.39), 0.168, 0.168, 0.221, 7, 4)
      p.use('lacquer', 0x59362a)
      p.ball(0, 0, 0.681, 1.11, 1.11, 0.6, 15, 7)
    })
  }
}
