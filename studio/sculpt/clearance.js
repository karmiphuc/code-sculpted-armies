// Work in the object's bind frame (cm) after its fittings have been made.
// Both regular and bold cuts go through here before normals are computed.
function studioFitGear(p, key) {
  const [piece, model, kind, prop, strapped] = key.split('/')
  const P = p.P
  const heavy = model === 'arbalest'
  const bow = piece === 'xbow' && (heavy || model === 'crossbow')
  const gun = piece === 'gun' && kind === '0' && (model === 'handgun' || model === 'dragoon')
  if (bow || gun) {
    // Ease the toe of the butt up and in toward the elbow. The last 24 cm
    // start behind the trigger. Both grips, nut, prod and bore stay put.
    const shorten = gun ? 16.5 : heavy ? 12 : 9
    const lift = gun ? 4 : heavy ? 5.9 : 2.85
    for (let i = 0; i < P.length; i += 3) {
      if (p.K[(i / 3) * 4] !== knB.main || P[i + 1] >= -15) continue
      const t = (-15 - P[i + 1]) / 24
      if (gun || heavy) P[i] += (heavy ? 2.5 : 2) * t
      P[i + 1] += shorten * t
      P[i + 2] += lift * t
    }
  }
  if (piece === 'arm' && prop === 'zweihander') {
    // Leave the blade and the first 4 cm of each quillon alone. The
    // Spanish rear quillon turns toward the blade to miss both the
    // breastplate and the sword arm. The long chased cross needs a
    // slimmer tip to make room for its raised ornaments.
    const spanish = model === 'spain'
    const chased = !spanish && studioCut.portrait
    for (let i = 0; i < P.length; i += 3) {
      const z = P[i + 2]
      if (Math.abs(z) <= 4 || P[i + 1] >= 16 || P[i + 1] <= 1) continue
      const arm = z - Math.sign(z) * 4
      if (spanish) {
        P[i] += (z < 0 ? 0.36 : 0.12) * arm
        P[i + 1] += ((z < 0 ? 5 : -0.4) * Math.abs(arm)) / 13
        P[i + 2] -= ((z < 0 ? 7.5 : 5.95) * arm) / 13
        continue
      }
      if (chased) P[i] *= 1 - 0.4 * Math.min(1, Math.abs(arm) / 12)
      P[i + 1] += ((chased ? 4.5 : 3.5) * Math.abs(arm)) / 16
      P[i + 2] -= ((chased ? 7 : 7.5) * arm) / 16
    }
  }
  if (
    piece === 'shield' &&
    model === 'fjord' &&
    (kind === 'round' || kind === 'heater') &&
    prop === '0' &&
    strapped === '1'
  ) {
    // Flare the crown away from the beard. The taller heater needs
    // another centimetre for the sword hand on foot. Keep the lower
    // rim in place above the mount.
    const drop = kind === 'round' ? 4 : 5
    for (let i = 0; i < P.length; i += 3) {
      const t = knStep(10, 27, P[i + 1])
      P[i + 1] -= drop * t
      P[i + 2] += 2 * t
    }
  }
}

// Curve the horns back from their brass sockets. The quillon passes
// just in front of the root in the middle of the clash.
function studioSweptHorns(p, trim) {
  p.on(knB.head)
  for (const k of xe) {
    p.use('bone', 0xd8c9a2).tube(
      [
        [k * 9.4, 172.4, -1.5],
        [k * 11.9, 172.8, -1.9],
        [k * 15.8, 176.6, -2.1],
        [k * 17.6, 183.6, -2.5],
        [k * 16.6, 191.4, -3.1],
      ],
      [3, 2.8, 2.2, 1.4, 0.25],
      { seg: 7 },
    )
    p.use('brass', trim).tube(
      [
        [k * 8.6, 172.3, -1.5],
        [k * 11.6, 172.6, -2.3],
      ],
      3.5,
      { seg: 8 },
    )
  }
}

// Shape the roll first, then open only the centre for a long beard.
function studioMantleRim(a, y) {
  const rim = y - 0.7 * Math.max(0, y - 148) * knStep(-1, -0.2, a) * knStep(1.6, 0.6, a)
  return rim - 0.72 * Math.max(0, rim - 144) * knStep(-0.68, -0.42, a) * knStep(0.89, 0.41, a)
}

// Turn up the sword side of the reed brim by 1 cm. Leave the crown,
// far side and trailing edge in place. Move both plies of the straw.
function studioReedBrim(P, start) {
  for (let i = start; i < P.length; i += 3) {
    const x = P[i],
      z = P[i + 2]
    const side = -0.77 * x + 0.638 * z
    const turn = knStep(8.7, 20.5, Math.hypot(x, z)) * knStep(-2, 10, side)
    const width = 1 - (1 - 14.8 / 20.8) * turn
    P[i] *= width
    P[i + 1] += turn
    P[i + 2] *= width
  }
}

// Move the grip before the shoulder and both arm solves. Work in the
// head frame so a turn of the neck carries the clearance zone with it.
function studioHighGrip(d, G, p4, R) {
  const { prop, faction, kind } = d.c
  const tool = prop === 'tool' && (faction === 'france' || (faction === 'jade' && d.studioBrim))
  const maul = prop === 'maul' && faction === 'spain'
  // The same high cut carries a club, axe, mace or short sword.
  const militia = faction === 'japan' && kind === 'militia'
  if (!tool && !maul && !militia) return
  const reed = militia && d.studioBrim
  const a = G[0] - p4[0],
    b = G[1] - p4[1],
    c = G[2] - p4[2]
  const x = R[0] * a + R[1] * b + R[2] * c
  const y = R[3] * a + R[4] * b + R[5] * c + knJoint[knB.head][1]
  const z = R[6] * a + R[7] * b + R[8] * c
  const raised = knStep(tool ? 157 : maul ? 148 : reed ? 151 : 154, 162, y) * knStep(196, 183, y)
  const radius = Math.hypot(x, z)
  const near = tool ? knStep(24, 20, radius) : reed ? knStep(23, 16, radius) : knStep(20, 15, radius)
  const t = raised * near * knStep(reed ? 8 : 6, 0, x)
  const out = maul ? 6.1 : faction === 'jade' ? 4.8 : reed ? 8 : militia ? 4 : 3.2
  // Lift the French tool past the sleeve on the high cut. Keep its
  // lower working stroke on the original, shorter path.
  const forward = reed ? 4 : militia ? 0 : faction === 'france' ? 1.2 + 2.2 * knStep(168, 176, y) : 1.2
  if (t > 0) for (let i = 0; i < 3; i++) G[i] += (-R[i] * out + R[i + 6] * forward) * t
}

// In recoil the axe can fold across both shoulder straps. Carry it
// forward on the low part of the arc, with the same wrist and reach.
function studioPackGrip(d, G, p, R) {
  const { faction, kind, prop } = d.c
  if (faction !== 'dune' || kind !== 'pathfinder' || prop !== 'axe') return
  const a = G[0] - p[0],
    b = G[1] - p[1],
    c = G[2] - p[2]
  const x = R[0] * a + R[1] * b + R[2] * c
  const y = R[3] * a + R[4] * b + R[5] * c + knJoint[knB.chest][1]
  const z = R[6] * a + R[7] * b + R[8] * c
  const t = knStep(17, 26, x) * knStep(115, 105, y) * knStep(77, 84, y) * knStep(44, 32, z)
  if (t > 0) for (let i = 0; i < 3; i++) G[i] += t * 4.5 * R[i + 6]
}

// On foot, move the strap with the chest and leave room for the sleeve.
function studioQuiver(p, realm, kind, quiver) {
  if (studioUse(p) && (realm === 'fjord' || realm === 'spain') && kind === 'archer')
    return knQuiver(p, { ...quiver, drawSide: true })
  return knQuiver(p, quiver)
}

// Ease the string hand away from the hood or headwrap near full draw.
// Apply after the sight dampener, before the wrist, nock and arrow are set.
function studioArcher(d) {
  const { faction, kind } = d.c
  return (
    ((faction === 'fjord' || faction === 'spain') && kind === 'archer') || (faction === 'dune' && kind === 'horsebow')
  )
}
function studioNockEase(d, F) {
  return d.lastB >= 0 ? knMix(0.3, 0.6, knStep(0.08, 0.16, F[38])) : 0.3
}
function studioDraw(d, F, C, R) {
  const { faction } = d.c
  const draw = knStep(faction === 'fjord' ? 0.7 : faction === 'spain' ? 0.77 : 0.86, 1, F[38])
  const t = knStep(0.45, 0.94, F[39]) * draw
  const reach = faction === 'dune' ? 5 : faction === 'fjord' ? 4.4 : 5.85
  // Give the slashed sleeve half a centimetre at mid-draw and return
  // to the same sight line as the nock reaches the cheek.
  const dip = faction === 'spain' ? 2 * (1 - draw) : 0
  if (t > 0) for (let i = 0; i < 3; i++) C[i] -= (R[i] * reach + R[i + 3] * dip) * t
}

// A mounted bow lies across the lap between shots. Tilting the quiver
// to catch the returning hand puts its arrows through the resting string.
// Keep the normal reach to the belt and solve a second pair of arm poses
// just for the draw. The rider's usual elbow and nock history runs on.
function studioBeginDraw(d, F, G, C, R) {
  if (!studioArcher(d)) return
  // The ready stance also blends in part of a draw during a hit or fall.
  const shooting = !d.fall && (d.lastB >= 0 || d.since <= d.rest)
  if (d.c.faction !== 'dune') {
    if (shooting) studioDraw(d, F, C, R)
    return
  }
  const draw = shooting && F[38] > 0.86 && F[39] > 0.45
  const previous = d.studioShot
  if (!draw && (!shooting || !previous || !(d.dt > 0) || previous.time + d.dt >= 0.2)) {
    if (previous) {
      previous.draw = false
      previous.time = 0.2
    }
    return
  }
  const shot = (d.studioShot ??= {
    bow: new Float32Array(3),
    target: new Float32Array(3),
    elbow: new Float32Array(12),
    nock: new Float32Array(3),
  })
  if (draw) {
    if (!shot.draw || !d.dt) {
      shot.elbow.set(d.memo)
      if (d.nocked) shot.nock.set(d.nocked)
      else shot.nock.fill(0)
    }
    shot.time = 0
    shot.bow.set(C)
    studioDraw(d, F, shot.bow, R)
  } else shot.time += d.dt
  shot.draw = draw
  shot.target.set(G)
  return shot
}

// Run after the ordinary wrist solves and before placing the arrow.
// Reuse knSolve's shoulder, wrist and bow frames. The same reach limits
// apply to both poses, including the shortened draw across the saddle.
function studioBowFollow(d, F, shot, back, held) {
  const [, , R2, , , , T1] = knR
  const [, p1, p2, , , SL, SR, G, D, , X, C, N, U] = knKs_
  const B = d.B
  knMemo = shot.elbow
  try {
    if (shot.draw) {
      C.set(shot.bow)
      knShoulder(SL, 1, p2, R2, C)
      knArm(B, 1, SL, C, U, F[40], R2, knFist)
      knCross(X, U, N)
      knPut(B, 22, knCols(T1, X, U, N), C, knJoint[22])
      const up = knArrowRest * F[38]
      for (let i = 0; i < 3; i++) p1[i] = C[i] - N[i] * back + U[i] * up
      const bend = 1 - 0.36 * F[38]
      for (let i = 3; i < 6; i++) T1[i] *= bend
      knPut(B, 23, T1, p1, knJoint[23])
    }
    // Let the fingers follow through, then yield the wrist to the usual
    // reach before the fingers arrive at the fletching.
    const slow = d.dt > 0 ? Math.exp(-d.dt * 9) * (1 - knStep(studioNockEase(d, F), 0.9, held)) : 0
    const t = knStep(0.2, 0.07, shot.time)
    for (let i = 0; i < 3; i++) {
      shot.nock[i] += ((p1[i] - shot.target[i]) * held - shot.nock[i]) * (1 - slow)
      G[i] = shot.target[i] + knMix(d.nocked[i], shot.nock[i], t)
    }
    knShoulder(SR, -1, p2, R2, G)
    knArm(B, -1, SR, G, D, F[41], R2, knString)
  } finally {
    knMemo = d.memo
  }
}

// Follow the butt of the Spanish halberd relative to the ribs. Keep the
// original shaft length, primary grip and reach limits. The chest axes
// run across the body, up, then forward. Rise is the unit shaft's slope.
function studioPoleTurn(d, grip, axis, slide, p, R) {
  if (d.c.prop !== 'halberd' || d.c.faction !== 'spain') return
  const rise = R[3] * axis[0] + R[4] * axis[1] + R[5] * axis[2]
  if (rise <= -0.08) return
  const butt = 82
  const along = -butt - slide
  const a = grip[0] - p[0] + axis[0] * along,
    b = grip[1] - p[1] + axis[1] * along,
    c = grip[2] - p[2] + axis[2] * along
  const x = R[0] * a + R[1] * b + R[2] * c
  const y = R[3] * a + R[4] * b + R[5] * c + knJoint[knB.chest][1]
  const z = R[6] * a + R[7] * b + R[8] * c
  const radius = Math.hypot(x, z)
  // Lower the hand through the turn. As the shaft comes level, roll
  // the tail down and ease the grip back across the body to clear the arm.
  const dropping = knStep(0, 0.22, rise) * knStep(0.5, 0.24, rise)
  const flat = knStep(-0.08, 0.04, rise) * knStep(0.17, 0.06, rise)
  const beside = knStep(8, 16, x) * knStep(24.5, 22, radius)
  const swing = beside * knStep(109, 122, y) * knStep(150, 136, y) * knStep(1, 9, z)
  // Slide the other hand briefly along the wood as it passes the elbow.
  const level = knStep(0.26, 0.07, rise) * knStep(-0.025, -0.005, rise)
  const reach = knStep(24, 22, radius) * knStep(10, 17, x) * knStep(108, 120, y) * knStep(150, 135, y)
  const support = 5 * level * reach * knStep(1, 9, z)
  const high = knStep(0.2, 0.42, rise) * knStep(6, 12, x) * knStep(26, 16, radius)
  const t = high * knStep(103, 116, y) * knStep(157, 145, y) * knStep(-5, 4, z)
  if (!t && !support && !(swing && (dropping || flat))) return
  // Both solves start from the same previous pose. Only the unmodified
  // one is carried into the next frame, so the wrist clears the return.
  const turn = (d.studioPole ??= {
    grip: new Float32Array(3),
    axis: new Float32Array(3),
    memo: new Float32Array(12),
  })
  const G = turn.grip,
    D = turn.axis
  G.set(grip)
  D.set(axis)
  turn.slide = support
  turn.memo.set(d.memo)
  if (swing > 0) {
    for (let i = 0; i < 3; i++) {
      G[i] += swing * ((1.3 * dropping - 1.4 * flat) * R[i] - 3.3 * dropping * R[i + 3] + 0.8 * dropping * R[i + 6])
      D[i] += (swing * flat * 2 * R[i + 3]) / butt
    }
    if (flat > 0) knUnit(D)
  }
  // In a high cut the tail is closer to the breastplate. Turn the shaft
  // about the grip before the other wrist and the blade tip are solved.
  if (t > 0) {
    for (let i = 0; i < 3; i++) {
      G[i] += t * (2 * R[i] - R[i + 3] + R[i + 6])
      D[i] -= (t * (3 * R[i] + 4 * R[i + 3] + 8 * R[i + 6])) / butt
    }
    knUnit(D)
  }
  // The ordinary solver already lifted the weapon off the ground.
  if (d.bar && d.bar.some((end) => G[1] + D[1] * (end - slide) < 1.5)) return
  return turn
}
