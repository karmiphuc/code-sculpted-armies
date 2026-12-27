// Relief measured perpendicular to the local facial plane. Work in neutral
// landmark space, then move the entire orbit, cheek and nose to their final
// levels together. The jaw is a closed surface, including beneath the chin.
function studioPlanes(A, F, effort) {
  const { abs, exp, sin, cos, min, max, sqrt } = Math,
    S = knStep
  const g = (a, w) => exp(-((a / w) ** 2))
  const age = A.age,
    lateral = F.flare,
    hood = F.hood,
    lip = A.lip
  const late = S(0.39, 0.97, age),
    senior = S(0.66, 0.981, age)
  const cheekHeight = 162.1 + 0.48 * (A.cheek - 0.5) - 0.39 * age
  const lipSide = 0.32 * A.skew,
    tip = 161.354 + 0.34 * F.turn + 0.114 * (A.slope - 0.5)
  const bulge = F.bridge - 0.99
  const ball = knClamp(0.38 + 0.713 * (A.nose - 1) + 0.37 * (F.flare - 1) + 0.42 * (A.tip - 0.9))
  const reach = 2.336 + 0.65 * bulge + 0.49 * (A.tip - 0.91)
  // The profile can be convex above the tip, straight, or dished. Rotation
  // of the tip changes the angle of the nostrils without moving the bridge.
  const dorsal = studioSection(
    [159.5, 159.9, 160.24, 160.478, tip - 0.426, tip - 0.223, tip, tip + 0.447, 162.88, 163.79, 164.95, 166.26, 167.64],
    [
      0.006,
      0.231,
      0.64 - 0.35 * F.turn,
      1.169 - 0.43 * F.turn,
      reach - 0.337 + 0.125 * ball,
      reach - 0.068 + 0.036 * ball,
      reach,
      reach - 0.167 + 0.094 * ball,
      1.708 + bulge + 0.64 * F.ridge,
      1.136 + bulge * 1.076 + 0.51 * F.ridge,
      0.62 + bulge * 0.62,
      0.321 + bulge * 0.214,
      0,
    ],
  )
  const base = 1.008 + 0.31 * (A.nose - 1) + 0.082 * A.nostril
  const tipWidth = base + 0.24 * (lateral - 1)
  const rootWidth = 0.776 + 0.281 * A.nose
  const wheel = (x, y) => {
    const side = Math.sign(x),
      d = side * A.skew
    const center = 0.13 * A.skew + 0.067 * A.skew * g(y - 161.19, 1.33) + A.crook * g(y - 163.49, 1.16)
    const dx = abs(x - center)
    const flare = 1.038 + 0.57 * (lateral - 1) + 0.067 * d
    const hole = dx / flare - 1.076
    const lipY = y - 160.587 - 0.29 * F.turn - 0.077 * d - 0.21 * hole - 0.17 * hole * hole
    return [dx, flare, hole, lipY]
  }
  function nasal(x, y) {
    if (y < 159.37 || y > 167.74 || abs(x) > 4.39) return 0
    const [a, w, slot, h] = wheel(x, y)
    const mid = tipWidth * 0.891 + 0.214 * g(y - tip, 0.602)
    const radius = knMix(0.576, mid, S(160.07, 161.04, y)) + (rootWidth - mid) * S(161.78, 164.89, y)
    const center = dorsal(y) * exp(-(Math.abs(a / radius) ** (2 + 0.45 * ball * g(y - tip, 0.737))))
    const sideWall = 0.32 * g(a - 0.911, 0.561) * g(y - 162.51, 1.63)
    const cleft = (0.044 + 0.038 * A.dimple) * g(a, 0.247) * g(y - tip + 0.098, 0.39)
    const wing =
      (0.979 + 0.24 * A.nostril + 0.12 * effort + 0.205 * ball) *
      g(a / w - 1.48, 0.508) *
      g(y - 161.074 - 0.18 * F.turn, 0.654)
    const curl = 0.158 * g(a / w - 1.56, 0.373) * g(h + 0.094, 0.224)
    const groove = 0.297 * g(a / w - 1.947 + 0.477 * (y - 160.935) ** 2, 0.184) * g(y - 161.27, 0.641)
    const nostril = 0.997 * g(slot, 0.338) * g(h, 0.211)
    const columella = 0.264 * g(a, 0.38) * g(y - 160.31 - 0.28 * F.turn, 0.491)
    const bulb = 0.176 * g(a - 0.469, 0.416) * g(y - tip + 0.069, 0.552)
    return center + bulb + wing + sideWall + curl + columella - cleft - groove - nostril
  }
  function nostrils(x, y) {
    const [a, w, slot, h] = wheel(x, y)
    return (
      0.23 * g(a, 1.78) * g(y - 160.29 - 0.27 * F.turn, 0.33) +
      0.968 * g(slot, 0.378) * g(h, 0.173) +
      0.16 * g(a / w - 1.94, 0.21) * g(y - 161.12, 0.58)
    )
  }
  function surface(x, y) {
    const a = abs(x),
      k = Math.sign(x),
      side = A.skew * k
    const b = (x0, y0, w, h) => g(a - x0, w) * g(y - y0, h)
    const zygoma = 4.66 + 0.48 * A.cheek + 0.17 * side
    const buccal = 0.061 + 0.33 * age + 0.22 * (1 - A.fullness)
    const jaw = 0.23 + 0.12 * F.scale
    const pad = 5.19 + 0.47 * A.jawline
    // Dental arch, chin pad and the groove above it. The philtrum narrows
    // toward the nose and breaks into the peaks of the upper lip.
    let depth = (0.68 + F.maxilla) * b(0, 158.12, 3.52, 1.93)
    depth += 0.18 * b(1.68, 159.12, 1.39, 1.08)
    depth += 0.136 * b(0.528 - 0.129 * (y - 159), 159.39, 0.286, 0.809) - 0.119 * b(0, 159.38, 0.371, 0.677)
    depth += (0.902 + 0.843 * F.advance) * b(0, 154.577, 2.691 + 0.32 * F.scale, 1.727)
    depth += 0.186 * b(1.39 + 0.21 * F.scale, 154.82, 1.1, 0.93)
    depth -= 0.261 * b(0, 156.325, 1.73, 0.489) + 0.15 * A.dimple * b(0, 154.62, 0.37, 0.676)
    depth += 0.224 * b(0, 153.25, 2.27, 0.79)
    depth -= 0.176 * b(lip, 157.741 + lipSide * k, 0.421, 0.36)
    depth += 0.124 * b(lip + 0.41, 157.23, 0.69, 1.14)
    depth += jaw * b(pad, 156.84, 1.78, 1.87)
    const crease = 1.74 + 0.41 * (lateral - 1) + (0.63 + 0.04 * side) * (160.74 - y) - 0.063 * (160.74 - y) ** 2
    depth -=
      (0.027 + 0.072 * age + 0.084 * A.rugged + 0.073 * effort) *
      g(a - crease, 0.276 + 0.13 * age) *
      g(y - 159.12, 1.97)
    depth += (0.046 + 0.123 * age) * g(a - crease - 0.44, 0.63) * g(y - 158.75, 1.71)
    // The cheek turns from a broad malar pad into a hollow, then into the
    // angle of the jaw. Keep the pad broad to avoid a shelf under the eye.
    depth += (0.27 + 0.41 * A.cheek + (A.woman ? 0.14 : 0)) * b(zygoma, cheekHeight + 0.19 * side, 2.05, 1.65)
    depth += (0.16 + 0.15 * A.fullness) * b(3.46, 161.28, 1.539, 1.284)
    depth -= buccal * b(5.27, 158.77, 1.62, 2.28)
    depth -= 0.173 * b(6.26, 165.62, 1.26, 1.94)
    depth += 0.111 * age * b(4.39, 156.37, 1.36, 1.29)
    if (late) {
      // The fat pads descend with age, leaving a broken groove from the
      // wing of the nose and a small hollow beneath each corner of the mouth.
      const bracket = lip + 0.087 + 0.22 * (157.65 - y) - 0.063 * (157.68 - y) ** 2 + 0.092 * side
      depth +=
        late *
        (0.22 * b(4.18, 157.06, 1.52, 1.69) -
          0.229 * b(4.668, 159.73, 1.52, 1.19) -
          0.112 * b(bracket, 156.87, 0.279, 1.123) +
          0.129 * b(bracket + 0.34, 156.51, 0.61, 1.02) -
          0.139 * b(crease - 0.082, 159.34, 0.237, 1.57) +
          0.122 * b(crease + 0.262, 159.51, 0.418, 1.61))
      depth += senior * (0.146 * b(3.747, 155.72, 1.069, 1.151) - 0.088 * b(2.56, 156.31, 0.527, 0.722))
    }
    // Orbital rim and bags sit outside the lid surface. The fat pad meets
    // the upper cheek below the tear trough on a different curve per sitter.
    const orbit = a - A.eye
    const shelf = 165.93 + 0.14 * orbit + F.angle * (0.7 * orbit) + 0.32 * side - 0.39 * effort * g(a - 1.57, 2.84)
    depth -= (1.12 + 0.38 * F.depth) * b(A.eye, 164.84, 1.94, 1.18) + 0.183 * b(1.83, 164.59, 0.86, 0.96)
    depth += ((A.woman ? 0.35 : 0.61) + 0.28 * hood + 0.17 * F.depth) * b(3.11, shelf, 2.58, 1.02)
    depth += 0.373 * b(0.53, 166.26, 1.13, 1.53)
    depth -= (0.057 + 0.157 * age + 0.117 * effort) * b(0.54 + 0.13 * (y - 166.7), 166.98, 0.219, 1.14)
    const bowl = 162.969 + 0.122 * orbit * orbit - 0.11 * orbit + 0.135 * side
    depth += (0.08 + 0.24 * age) * b(A.eye + 0.21, bowl + 0.25, 1.5, 0.487)
    depth -= (0.047 + 0.135 * age) * b(A.eye - 0.14, bowl - 0.273, 1.65, 0.256)
    if (late) {
      // Lower orbital pad, tear trough and upper hood meet at the temple.
      const trough = bowl - 0.233 + 0.096 * side
      depth +=
        late *
        (0.245 * b(A.eye + 0.05, trough + 0.276, 1.474, 0.372) -
          0.149 * b(A.eye + 0.14, trough - 0.19, 1.58, 0.201) +
          0.185 * b(4.76, 165.9 + 0.15 * side, 1.38, 0.67) -
          0.165 * b(5.81, 166.24, 1.43, 1.31))
      depth +=
        senior *
        (-0.094 * b(A.eye + 0.49, trough - 0.526, 1.55, 0.182) -
          0.085 * b(1.09 + 0.08 * (y - 167.6), 167.77, 0.243, 0.97))
    }
    depth += 0.18 * effort * b(5.6, 162.71, 1.97, 1.18) + 0.193 * effort * b(6, 157.2, 2.31, 2.53)
    // A healed cut pulls the bordering skin inwards. The centre of
    // the scar is deliberately finer in colour than in displacement.
    if (A.trace) {
      const [x0, y0, x1, y1, bend] = studioMarks[A.trace]
      const u = ((x1 - x0) * (x * A.traceSide - x0) + (y1 - y0) * (y - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)
      if (u > 0 && u < 1) {
        const distance = ((x * A.traceSide - x0) * (y1 - y0) - (y - y0) * (x1 - x0)) / Math.hypot(x1 - x0, y1 - y0)
        const r = abs(distance - 4 * bend * u * (1 - u))
        depth += sin(Math.PI * u) ** 0.65 * (0.046 * g(r - 0.182, 0.126) - 0.085 * g(r, 0.128))
      }
    }
    return depth + nasal(x, y)
  }
  function overhang(x, y) {
    if (y < 159.6 || y > 162.83 || abs(x) > 3) return 0
    const [a, w, slot, h] = wheel(x, y)
    // Roll the bottom of the dome forward over the septum. A short
    // return under each alar wing makes the nostril visible in profile.
    return (
      (-0.439 + 0.236 * F.turn) * g(a, 1.06) * g(y - tip + 0.412, 0.541) +
      0.141 * g(slot, 0.417) * g(h, 0.258) -
      0.148 * g(a / w - 1.547, 0.382) * g(y - 160.868, 0.401)
    )
  }
  return { surface, nostrils, overhang }
}

// The upper lip rolls under the lower one at the line of contact. Its
// central tubercle sits between two much softer mounds on the lower lip.
// This surface shares vertices with the face and is continuous at both ends.
function studioLip(A, F, effort) {
  const { abs, min, max, sin, exp } = Math,
    S = knStep
  const g = (x, r) => exp(-((x / r) ** 2))
  const wide = A.lip,
    pinch = knMix(0.98, 0.81, effort)
  const base = 157.754 + 0.322 * (A.heightMouth - 0.5)
  const c = A.woman ? 0.347 - 0.417 * A.mood : 0.319 - 0.706 * A.mood
  const high = 0.198 + 0.592 * F.upper,
    low = 0.254 + 0.654 * F.lower
  const heart = F.cupid
  const fold = knClamp((F.upper - 0.44) * 0.44 + (0.94 - A.age) * 0.42 + 0.52 * (A.fullness - 0.5))
  const cupid = 0.42 * heart + 0.35 * A.shape + 0.23 * A.cant
  return function (x, t, level) {
    const a = abs(x),
      u = a / wide,
      k = Math.sign(x)
    if (u >= 1.37) return { y: level, z: 0, color: 0, shade: 0 }
    const top = t >= 0
    const bow = (0.134 * g(a - 0.665, 0.394) - 0.061 * g(a, 0.33)) * heart
    const tubercle = g(a - 0.042 * A.skew, 0.575)
    const lobe = g(u - 0.323, 0.271)
    const line =
      base +
      (0.102 * cupid - 0.027) * (g(u - 0.382, 0.25) - 0.84 * tubercle) +
      c * (0.669 * u * u + 0.341 * g(u - 0.867, 0.287)) +
      0.363 * k * A.skew * u +
      (0.018 + 0.04 * (A.cant - 0.44)) * g(u - 0.76, 0.16) -
      (0.021 + 0.037 * A.brow) * g(u - 0.958, 0.149) +
      0.017 * sin(3.84 * x + A.skew) +
      effort * (-0.149 * u * u + 0.112 * u * k)
    const seam = knClamp(line, 157.06, 158.37)
    const extent = (top ? high + bow : low + 0.094 * lobe - 0.029 * tubercle) * pinch
    const height = min(
      extent * (1 - 0.265 * u * u) * (1 - 0.67 * S(0.51, 1.11, u)),
      top ? 158.861 - seam : seam - 156.657,
    )
    const fade = S(1.34, 0.76, u)
    const y = knMix(level, seam + t * max(0.129, height), fade)
    const upper = (0.142 + 0.238 * F.upper + 0.094 * tubercle + 0.033 * g(u - 0.546, 0.233)) * g(t - 0.312, 0.491)
    const lower = (0.151 + 0.298 * F.lower + 0.071 * lobe - 0.021 * tubercle) * g(t + 0.428, 0.486)
    const undercut = (0.084 + 0.081 * cupid + 0.049 * fold) * g(t, 0.107)
    const rim = 0.051 * g(t - 0.777, 0.155) * g(a - 0.59, 1.21)
    const body = S(1.112, 0.437 + 0.17 * fold, u)
    const corner = g(u - 0.961, 0.183) * g(t, 0.496)
    const roll = knMix(lower, upper, S(-0.167, 0.127, t)) + (0.101 + 0.069 * fold) * g(t, 0.541) - undercut + rim
    const z = body * roll * S(1, 0.643, abs(t)) - 0.084 * corner
    const color = (0.89 + 0.214 * fold - 0.193 * t) * S(1.061, 0.637, u) * S(0.941, 0.626, abs(t))
    const shade = S(1.087, 0.793, u) * (0.712 * g(t, 0.08) + 0.231 * g(t - 0.202, 0.324)) + 0.207 * corner
    return { y, z, color, shade: knClamp(shade, 0, 0.937) }
  }
}
