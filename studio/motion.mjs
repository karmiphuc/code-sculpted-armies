// The gauges and their limits are deliberately untouched. Retain each plan's
// event order and duration while letting the stop complete before weight shifts.
export function motion(patch, once) {
  patch('src/04yg-gait.js', (s) => {
    // Blend through the whole first partial step. Ending the blend at 85%
    // released the left knee too quickly, especially with a long gun or banner.
    s = once(s, 'knStep(0, 0.85, t), h = knStep(0, 0.62, t)', 'knStep(0, 1, t), h = knStep(0, 0.62, t)')
    // At low jog speeds the swinging heel overshoots just before landing.
    // Ease it toward the next plant as the foot comes down. The correction
    // fades away from 3.02 to 3.63 m/s, leaving runs and charges alone.
    return once(
      s,
      'f[0] - knRollZ(f[2]), T[i * 4 + 1]',
      'knMix(f[0] - knRollZ(f[2]), S * (c + 1 - p), jog ? 0.5 * knStep(3.63, 3.02, ms) * knStep(0.7, 0.98, (p - u) / (1 - u)) : 0), T[i * 4 + 1]',
    )
  })
  patch('eras/src/04zr-rifle.js', (s) => {
    // Re-seat the stock while prone. With both knees together, a little
    // more thoracic extension also brings the support elbow to the ground.
    s = once(s, 'rfLie = [2.5, 1, -0.42]', 'rfLie = [1.1, -1.2, -0.42]')
    s = once(s, 'sp: rfLie[2] }]]; // legs close together', 'sp: rfLie[2] - 0.03 }]]; // legs close together')
    // The packed service rifleman has a different shoulder pocket from
    // the grey test figure. Use one offset for the pose and its reported
    // contact point. Do not change the gauge or either elbow tolerance.
    const pocket = '    const duck = r.jolt || 0, S0 ='
    s = once(s, pocket, '    const seatOffset = d.role === "rifle" ? [2.9,-1.5] : rfLie;\n' + pocket)
    for (const start of ['S0[1] + rfPocket[1]', '[rfPocket[0], rfPocket[1]']) {
      const section =
        start +
        ' - rfLie[0] * prone, ' +
        (start.startsWith('S0') ? 'S0[2] + ' : '') +
        'rfPocket[2] + (r.pad || 0) + rfLie[1] * prone'
      s = once(s, section, section.replaceAll('rfLie', 'seatOffset'))
    }
    // Recover the low hold as the gunner comes off his elbows, while
    // the shoulder can still move to follow the weight of the weapon.
    s = once(s, '[22.3, "post", "up"], [23.6, "hold", "low"]', '[22.3, "post", "up"], [23.48, "hold", "low"]')
    // The kit originally lifted the rifle clear of the floor *after* fixing
    // the neck. Let the cheek follow this correction. Ease back along the
    // sight axis when upright, keeping the original head-to-neck distance.
    const floor =
      '    // No part of it goes into the ground\n    { let e = 0; for (const q of rfGun.low) e = Math.max(e, 1.2 - (G[1] + rfV(W, ...q)[1])); e > 0 && (G[1] += e, butt[1] += e); }'
    const chin = '    const chin = rfNorm(rfAdd(N, p3, -1)),'
    const seat = `    let floorLift = 0
    for (const q of rfGun.low) floorLift = Math.max(floorLift, 1.2 - (G[1] + rfV(W, ...q)[1]))
    G[1] += floorLift
    butt[1] += floorLift
    if (aim > .001) {
      const blend = aim * aim * (3 - 2 * aim)
      const transition = 4 * blend * (1 - blend)
      const draw = rfV(W, 0, -(3.8 + 1.7 * transition) * (1 - prone), 0)
      const adjustment = rfV(W, -1.25 * prone - 2.25 * transition, 0, .71 * prone + 2.2 * transition)
      adjustment[1] += Math.min(2.6, floorLift)
      N = rfAdd(p3, rfNorm(rfAdd(rfAdd(N, draw, blend), p3, -1)), neck)
      N = rfAdd(N, adjustment, blend)
      for (let axis = 0; axis < 3; axis++) p3[axis] += adjustment[axis] * blend
    }`
    s = once(s, floor, '')
    s = once(s, chin, seat + '\n' + chin)
    s = once(s, '[7.1, "post", "kneel"], [8.05, "hold", "crawl"]', '[7.34, "post", "kneel"], [8.05, "hold", "crawl"]')
    return once(s, '[7.2, "post", "kneel"], [8.5, "hand", "call"]', '[7.34, "post", "kneel"], [8.5, "hand", "call"]')
  })
  // A higher kneel swings the hanging rifle into the raised thigh while
  // the operator brings the launcher up. Use the existing seated stance.
  patch('eras/src/04zs-service.js', (s) =>
    once(s, 'kneel: role === "radio" ? "kneelLow"', 'kneel: role === "radio" || role === "rocket" ? "kneelLow"'),
  )
  patch('eras/src/04zt-battle.js', (s) => {
    // 3.6 moves the launcher on a spline. Let go with the support
    // hand before the carbine drops, then use the same knuckle angle
    // on the way up and down. This keeps the right wrist neutral.
    const pickup = 'tubeL: [[0, ...rfFore], [0.10, ...rfFore], [0.55, 1, [10, 120, 28]'
    s = once(s, pickup, pickup.replace('0.10,', '0.02,').replace('0.55,', '0.42,'))
    for (const time of ['1.36', '2.05', '0', '0.12', '0.70']) {
      const grip = '[' + time + ', 6, "grip", "tilt", [0, 1, 0]'
      const prefix = time === '0' ? 'tubeOff: [' : ''
      s = once(s, prefix + grip, prefix + grip.replace('[0, 1, 0]', '[0, 1, 0.12]'))
    }
    for (const name of ['marksman', 'rocket']) {
      const first = name + ': [...rfStand, [2.4, "post", "kneel"]'
      s = once(s, first, first.replace('2.4', '2.6'))
    }
    return once(s, '[21.6, "post", "rise"], [22.8, "go", 1.2]', '[21.6, "post", "rise"], [23.0, "go", 1.2]')
  })
}
