// Sections for the twenty primary heads, measured in kit centimetres. The
// planes are independent of expression. Each entry describes, in order,
//
//   breadth  half-width at chin, chin body, jaw angle, cheek, temple, vault
//   levels   heights of chin, lip seam, nose base, pupils and vertex
//   profile  chin and maxilla offsets, forehead slope, jaw lift, face exponent, vault exponent
//   orbit    pupil distance from centre, half-length, recess, hood, brow angle
//   nose     bridge prominence, rotation, flare and dorsal hump
//   lips     half-length, upper volume, lower volume, Cupid's bow
//
// Front and side were composed together. The VAULT dimensions refer to the
// skull under the hair. The helmet and visor stay on their rig coordinates.
// prettier-ignore
const studioSkulls = {
  // Narrow temples, broad midface, slightly receding chin.
  rifle:      [[2.37,4.68,6.42,8.22,7.62,7.93],[152.84,158.38,161.36,164.15,178.74],[-.22, .22, .09,2.35,2.23,2.24],[3.31,1.61, .09,.24,-.06],[1.03, .18,1.14,-.12],[2.88,.76,1.18,.77]],
  // Broken broad nose, low vault and a wide, nearly square dental arch.
  huscarl:    [[3.49,6.01,7.95,8.44,8.24,8.44],[153.33,158.56,160.68,164.11,177.78],[ .58,-.16,-.98,1.12,2.84,2.68],[3.58,1.48, .43,.88,-.23],[1.05,-.19,1.49, .23],[3.23,.66,.87,.36]],
  // Diamond cheek, high temples, short upper lip.
  swordsman:  [[2.09,4.13,5.88,8.29,7.93,8.17],[152.14,157.54,159.93,164.82,178.95],[ .37, .11,-.06,3.12,2.47,2.26],[3.53,1.81, .07,.58, .16],[ .73, .19,1.00,-.04],[2.53,.92,.82,1.42]],
  // Dropped jaw, heavy brow ridge and convex nose.
  legionary:  [[2.94,5.28,7.38,7.55,7.42,7.62],[151.36,156.88,159.82,164.24,178.07],[ .67,-.48,-.71,1.31,2.40,2.08],[2.93,1.37, .56,.69, .15],[1.36,-.42,1.02, .52],[2.86,.51,.90,.83]],
  // High parietals, steep cheek planes, a long upper lip and heavy lids.
  leader:     [[2.78,4.96,6.87,7.81,7.45,8.04],[151.95,157.09,160.92,164.63,179.03],[ .13,-.41,-.45,2.04,2.14,2.54],[3.42,1.65, .45,.97,-.28],[1.29,-.23,1.12, .14],[3.46,.62,.77,.47]],
  // Full cheeks and a round crown, with a shallow bridge and soft lower jaw.
  radio:      [[2.24,4.92,6.85,8.16,8.02,8.23],[154.13,158.37,161.32,164.52,178.09],[-.54, .39, .12,2.73,2.05,2.12],[3.59,1.72,-.21,.04,-.14],[ .58, .38,1.32,-.17],[3.03,1.22,1.39,1.06]],
  // Long, lean face. The dorsal bump breaks the line of the nose in profile.
  marksman:   [[2.13,4.16,5.78,7.27,7.04,7.48],[150.82,156.53,159.32,164.63,179.12],[ .53,-.22,-.78,2.59,2.17,2.18],[2.89,1.34, .36,.86, .21],[1.46,-.39,.82, .34],[2.48,.52,.66,.87]],
  // Wide low-set jaw, small vault, projecting mouth.
  gunner:     [[3.59,6.08,7.93,8.06,7.76,7.64],[151.97,157.65,161.19,163.95,177.62],[ .43, .76,-.81,1.36,2.53,2.47],[3.18,1.61, .19,.25, .04],[ .67, .08,1.65,-.12],[3.62,1.11,1.34,.63]],
  // Taller arch, rounded chin and a short, broad nose.
  rocket:     [[2.05,4.66,6.32,7.76,7.93,8.21],[151.76,157.54,161.03,164.27,178.86],[-.32, .58,-.44,3.31,2.12,2.11],[3.72,1.55,-.11,.18, .26],[ .69, .30,1.37,-.11],[3.23,1.34,1.30,1.55]],
  // A slight jaw and a round, upright forehead with an upturned nose.
  longbow:    [[2.27,4.48,6.04,7.41,7.65,8.02],[153.66,158.27,161.52,164.53,178.71],[-.41, .14, .24,2.47,2.17,2.01],[3.17,1.69,-.23,.14, .26],[ .88, .46,.98,-.27],[2.76,.97,1.14,1.53]],
  // Low cheeks and fleshy jowls, domed cranium, set-in mouth.
  ironmonk:   [[2.35,5.18,7.52,8.21,7.94,8.19],[153.97,158.16,160.39,164.48,178.64],[-.65,-.52, .02,1.97,2.06,1.93],[3.21,1.66, .24,.93,-.32],[ .81,-.40,1.45,-.23],[2.44,.48,.79,.78]],
  // Deep-set eyes, arched nose and a tucked, narrow chin.
  falconer:   [[1.97,4.21,6.29,7.95,7.39,7.61],[152.45,157.27,159.69,164.84,178.41],[-.62, .18,-.67,3.31,2.46,2.40],[3.08,1.77, .51,.67, .12],[1.42,-.43,1.12, .47],[3.36,.85,1.06,1.05]],
  // Heavy chin, flared lower jaw and a close gaze.
  halberdier: [[3.41,5.87,7.41,7.64,7.28,7.92],[151.45,157.78,160.46,164.07,178.77],[ .83,-.03,-.06,1.78,2.64,2.43],[2.92,1.45, .16,.33, .23],[1.01, .21,.94,-.19],[2.55,.81,1.27,1.48]],
  // Forehead slopes back from a heavy brow. High arch on one side.
  handgunner: [[2.64,4.45,6.07,7.46,7.34,7.94],[152.47,157.61,160.36,164.42,177.81],[ .32,-.13,-1.0,2.55,2.25,2.37],[3.26,1.75, .33,.41,-.06],[1.33,-.05,.98, .40],[3.32,1.01,.83,.62]],
  // Low round skull, forward chin, broad root of nose.
  berserker:  [[3.17,5.57,7.04,8.62,8.05,8.13],[152.38,158.09,160.79,164.28,177.38],[ .84, .32,-.69,2.63,2.66,2.13],[3.53,1.68, .31,.54, .37],[ .82,-.09,1.54, .44],[3.05,.64,.92,.61]],
  // Tapered lower face, high malar shelf, straight brow.
  samurai:    [[2.55,5.23,7.06,8.19,7.66,7.67],[151.68,157.34,159.86,164.13,177.94],[ .17,-.39,-.31,1.47,2.64,2.57],[3.42,1.76, .08,.86,-.04],[ .86,-.35,1.08, .12],[3.07,.73,.64,.77]],
  // Short chin and narrow nose beneath a broad, smooth brow.
  pathfinder: [[1.82,4.04,5.48,7.54,7.84,8.14],[153.12,157.76,160.85,164.43,177.83],[-.26, .26,-.37,2.96,2.31,2.50],[3.34,1.58,-.11,.35, .02],[ .73, .27,.93,-.21],[2.64,1.07,1.08,.81]],
  // Slab jaw, square temples and a straight projecting bridge.
  champion:   [[3.56,5.68,7.34,8.19,7.99,8.15],[150.86,156.94,159.92,164.21,178.9],[ .64,-.14,-.32,1.69,2.66,2.67],[3.39,1.51, .33,.72, .22],[1.43,-.20,1.17,-.04],[3.36,.71,.81,.49]],
  // Strong maxilla and swept cheek, with widely spaced eyes.
  archer:     [[2.38,4.43,6.24,7.91,7.66,7.47],[152.19,157.79,160.86,164.59,178.49],[-.13, .62,-.54,3.07,2.22,2.06],[3.63,1.64,-.02,.32, .26],[1.21, .03,1.21, .03],[3.53,1.04,1.24,1.25]],
  // Slight chin and projecting cheek, rounded forehead.
  villager:   [[1.92,3.99,5.45,7.52,7.23,7.63],[153.65,158.44,160.98,164.27,178.47],[-.18, .24, .27,3.22,2.19,2.14],[3.34,1.77,-.08,.13, .12],[ .74, .31,.94,-.13],[2.67,1.13,1.34,1.61]],
}

function studioAnatomy(A, role) {
  const rand = knRand(A.seed ^ 0x41a315),
    d = (x) => x * (2 * rand() - 1)
  const names = Object.keys(studioSkulls).filter((name) => name !== 'villager')
  const source = role ?? (A.woman ? 'villager' : names[Math.floor(rand() * names.length)])
  const sections = studioSkulls[source].map((q) => q.slice())
  const [width, level, side, eyes, nose, mouth] = sections
  if (!role) {
    // A second sitter inherits a set of bone landmarks and an independently
    // chosen set of features. The skin and facial hair still come from the kit.
    const donor = studioSkulls[names[Math.floor(rand() * names.length)]]
    for (let i = 0; i < sections.length; i++) {
      const blend = i < 2 && A.woman ? 0.16 : 0.34 + 0.51 * rand()
      for (let j = 0; j < sections[i].length; j++) {
        sections[i][j] = knMix(sections[i][j], donor[i][j], blend)
      }
    }
    const mandible = d(0.87)
    width[0] += mandible * 0.63
    width[1] += mandible
    width[2] += 0.67 * mandible
    width[3] += d(0.39)
    level[0] += d(0.95)
    level[1] += d(0.37)
    level[2] += d(0.37)
    level[3] += d(0.24)
    eyes[0] += d(0.24)
    eyes[1] += d(0.13)
    side[0] += d(0.43)
    side[2] += d(0.41)
    mouth[0] += d(0.37)
    nose[0] += d(0.21)
    nose[2] += d(0.23)
  }
  // The eye is the reference point for the iris, lid and brow meshes.
  A.eye = knClamp(eyes[0], 2.83, 3.81)
  // Leave a nasal corner between lid and bridge, even on the least
  // favourable combination of a wide aperture and close-set eyes.
  eyes[1] = knClamp(1.57 + 0.86 * (eyes[1] - 1.57), 1.376, Math.min(1.751, A.eye - 1.13))
  A.lip = knClamp(mouth[0], 2.29, 3.78)
  const [advance, maxilla, rake, lift, box, vault] = side
  const [depth, hood, angle] = eyes.slice(2)
  const [bridge, turn, flare, ridge] = nose
  const [upper, lower, cupid] = mouth.slice(1)
  // Under the cheek a thin band of soft tissue bridges the hollow and
  // continues over the angle of the mandible. Keep this outline rounded.
  width[4] = Math.max(width[4], width[3] - 0.39)
  width[3] = knMix(width[3], width[4], 0.17)
  width[2] = knMix(width[2], (width[1] + width[3]) * 0.5, 0.18)
  width[1] = Math.max(width[1], width[2] - 0.471 * (width[2] - width[0]))
  const jawWidth = studioSection(
    [152.32, 153.08, 154.77, 157.91, 162.65, 166.15, 171.08],
    [width[0] * 0.756, knMix(width[0], width[1], 0.52), width[1], width[2], width[3], width[4], width[5]],
  )
  const h0 = level[0],
    h1 = level[1],
    h2 = level[2],
    h3 = level[3],
    h4 = level[4]
  const project = studioSection(
    [152.32, 157.78, 160.56, 164.35, 170.95, 179.2],
    [h0, h1, h2, h3, knMix(h3, h4, 0.46), h4],
  )
  const rise = (y) => (y <= 152.32 ? y + h0 - 152.32 : y >= 179.2 ? y + h4 - 179.2 : project(y))
  const scale = (width[2] - 6.65) * 0.55
  const ear = {
    height: 2.86 + d(0.234) + 0.47 * (A.age - 0.5),
    breadth: 1.57 + d(0.246),
    offset: d(0.42),
    flare: d(0.34),
    slant: 0.17 + d(0.127),
  }
  const crownShift = 0.36 + d(0.47)
  const row = (y) => {
    if (y >= 171.08) {
      // An elliptical vault has a horizontal tangent at the crown.
      const t = knClamp((y - 171.08) / 8.136)
      const r = Math.pow(Math.max(0.00001, 1 - Math.pow(t, vault)), 1 / vault)
      const center = 0.337 - t * (0.97 + crownShift)
      return { w: width[5] * r, front: (8.62 + rake) * r, back: (9.74 - 0.3 * rake) * r, cz: center }
    }
    const b = knSkullAt(y),
      f = knStep(166.73, 171.08, y)
    return {
      w: jawWidth(y),
      front: knMix(b[1], 8.62 + rake, f),
      back: knMix(b[2], 9.74 - 0.3 * rake, f),
      cz: knMix(b[3], 0.337, f),
    }
  }
  return {
    row,
    rise,
    lift,
    box,
    advance,
    maxilla,
    span: eyes[1],
    depth,
    hood,
    angle,
    ear,
    bridge,
    turn,
    flare,
    ridge,
    upper,
    lower,
    cupid,
    scale,
    source,
    level,
  }
}

// Height is applied to the completed head so the hair, ears, beard, lids,
// brows and skin remain attached even when the lower third changes length.
function studioProjectHead(p, start, F) {
  const c0 = F.level[0] - 152.32,
    top = F.level[4] - 179.2
  for (let i = start + 1; i < p.P.length; i += 3) {
    const z = p.P[i + 1],
      y = p.P[i]
    const skull = y + top * knStep(166, 179, y) + 0.71 * c0 * knStep(160, 152, y)
    const face = F.rise(y)
    p.P[i] = F.life ? face : knMix(skull, face, knStep(0.8, 6.68, z))
  }
}

// The kit's inexpensive scalp is a separate cutter on its original skull.
// Join those landmarks above the brow, keeping the face below unchanged.
function studioFitScalp(F) {
  const row = F.row,
    rise = F.rise
  F.row = (y) => {
    if (y <= 166.5) return row(y)
    const r = row(y),
      w = knSkullAt(y),
      f = knStep(166.5, 171.3, y)
    return {
      w: knMix(r.w, w[0], f),
      front: knMix(r.front, w[1], f),
      back: knMix(r.back, w[2], f),
      cz: knMix(r.cz, w[3], f),
    }
  }
  F.rise = (y) => knMix(rise(y), y, knStep(166.5, 171.3, y))
  F.level[4] = 179.2
}

// The jaw crosses the upper neck. The two sternocleidomastoids run up behind
// the ears while the larynx rises on the central plane above the clavicles.
function studioThroat(p, A, F) {
  const { sin, cos, exp, abs, PI } = Math,
    S = knStep
  const size = 0.966 + 0.114 * F.scale - (A.woman ? 0.067 : 0)
  const g = (x, w) => exp(-((x / w) ** 2))
  p.on((x, y) => (y < 152 ? [2, 3, S(146, 151, y)] : [3, 4, S(151, 156, y)])).use('skin', A.skin)
  const start = p.P.length / 3
  const n = 54
  p.grid(n, 24, (s, t, q) => {
    const a = (s - 0.5) * knTau,
      theta = abs(a),
      y = 144 + t * 18.89
    const trunk = knClamp(t * 1.31),
      join = S(155.21, 162.87, y)
    const left = Math.sign(a),
      m = 0.342 + 1.025 * trunk + 0.061 * A.skew * left
    const cord = g(theta - m, 0.219) * (0.82 + 0.18 * cos(PI * trunk))
    const dip = g(theta - m - 0.22, 0.193)
    const root = S(150, 144, y),
      nape = S(0.36, 1.22, theta)
    const slope = 1.51 * root * (0.79 + 0.48 * nape)
    const tendon = 0.59 * cord - 0.199 * dip
    const lump = (A.woman ? 0.117 : 0.553) * g(theta, 0.206) * g(y - 151.33 - 0.61 * F.scale, 1.304)
    const inset = 0.46 * g(theta, 0.281) * root
    const width = (5.72 - 0.54 * S(151.78, 158.11, y) + slope) * size - 1.91 * join
    const depth = knMix(5.94 - 0.77 * S(151, 158, y), 6.32, 0.5 - 0.5 * cos(a)) * size + 0.961 * root - 2.18 * join
    const taper = tendon + lump - inset
    q.x = sin(a) * (width + taper)
    q.y = y
    q.z = -0.71 - 0.541 * g(y - 150, 3.77) + (depth + taper) * cos(a)
    q.u = 5.88 * a
    q.v = t * 12
    q.shade = (0.89 + 0.096 * cord - 0.17 * dip - 0.19 * inset) * (1 - 0.19 * S(151.04, 157, y))
  })
  const center = p.vert(0, 144, -0.71, 0, 0, 0.62)
  for (let j = 1; j <= n; j++) p.I.push(center, start + j, start + j - 1)
}
