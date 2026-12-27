// The 39 motion increases from the 3.6 portrait checkpoint (e09a01a).
// A reduction elsewhere in the motion must never hide the original pair.
import assert from 'node:assert/strict'
import path from 'node:path'
import { openGame, fit, form, measure, skin } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'

const cases = [
  ['dune', 'horsebow', [['string', 'head', ['shoot']]]],
  ['dune', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  ['fjord', 'archer', [['arrow', 'head', ['shoot']]]],
  ['fjord', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  ['fjord', 'rider', [['shield', 'head', ['guard']]]],
  ['fjord', 'swordsman', [['back gear', 'head', ['attack4']]]],
  ['fjord', 'zweihander', [['weapon', 'head', ['attack3', 'clash1']]]],
  ['france', 'crossbow', [['weapon', 'head', ['shoot']]]],
  ['france', 'guard', [['cloak', 'head', ['hit']]]],
  ['france', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  ['france', 'villager', [['right wrist', 'own head', ['attack1']]]],
  ['france', 'zweihander', [['weapon', 'head', ['attack3']]]],
  ['jade', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  ['jade', 'pavise', [['weapon', 'head', ['shoot']]]],
  ['jade', 'villager', [['right hand', 'own head', ['work']]]],
  ['japan', 'militia', [['weapon', 'head', ['attack2']]]],
  ['japan', 'skirmisher', [['back gear', 'head', ['attack1', 'attack2']]]],
  ['rome', 'arbalest', [['weapon', 'chest', ['shoot']]]],
  ['rome', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  ['rome', 'pavise', [['weapon', 'chest', ['hit', 'ready', 'shoot']]]],
  ['spain', 'archer', [['bow', 'chest', ['shoot']]]],
  ['spain', 'conquistador', [['weapon', 'chest', ['hit', 'ready', 'rideshoot', 'shoot']]]],
  ['spain', 'halberdier', [['weapon', 'chest', ['clash1']]]],
  ['spain', 'handgunner', [['weapon', 'chest', ['hit', 'ready', 'shoot']]]],
  ['spain', 'mauler', [['right hand', 'own head', ['rush1']]]],
  ['spain', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
  [
    'spain',
    'zweihander',
    [
      ['weapon', 'chest', ['ready1', 'take2']],
      ['weapon', 'head', ['attack3']],
    ],
  ],
  ['vale', 'pathfinder', [['back gear', 'right upper arm', ['take1']]]],
]
// Exercise the same cut with the other three weapons, and the mantle
// with the alternate helmet. Keep these separate from the reported 39.
const variants = [
  ['japan', 'militia', 8, 'club'],
  ['japan', 'militia', 9, 'axe'],
  ['japan', 'militia', 10, 'mace'],
  ['fjord', 'swordsman', 10, 'saber'],
]

// A movement total can hide a new collision on the way back to rest.
// Each of these two wearers has just one movement in this study.
// The original portrait checkpoint is clear at the samples below.
function checkRecovery(realm, kind, seed, phase, { cat, what, against }) {
  const where = [realm, kind, seed, phase, what, against].join('/')
  if (realm === 'spain' && kind === 'halberdier' && (seed === 7 || seed === 10) && phase === 33 && what === 'weapon')
    assert.notEqual(against, 'left upper arm', where)
  if (seed !== 8 && seed !== 9) return
  if (realm === 'france' && kind === 'villager' && phase === 13 && cat === 'joints')
    assert.notEqual(what, 'coat to sleeve stretched', where)
  if (realm === 'spain' && kind === 'halberdier' && phase === 33 && cat === 'joints')
    assert.notEqual(what, 'coat stretched', where)
}

// The hand goes into the fletching to take the next arrow. The last
// contact is one phase later on the portrait cut. Preserve both the
// timing and depth of every contact at e09a01a, including clear phases.
// Rows contain the first phase followed by consecutive depths in cm.
function checkReach(portrait, seed, hand) {
  const normal = [
    [23, 3.09695334, 3.15382189, 3.07648386, 3.07985876, 3.20562787],
    [23, 3.17627346, 3.63776426, 3.70043938, 3.6970448, 3.81032577],
    [23, 2.75763501, 3.02825155, 3.41133288, 3.41587907, 3.37136458],
    [23, 2.72434595, 3.08076729, 3.33333595, 3.35032927, 3.31175424],
  ]
  const large = [
    [24, 3.5049561, 3.65302981, 3.62478341, 3.78688222, 3.00045777],
    [23, 2.63714693, 3.35948049, 3.00328393, 3.01818242, 2.9664709, 2.99535089],
    [24, 3.65681913, 3.40616623, 3.44784565, 3.51977747, 3.12717152],
    [24, 3.68216952, 3.37213881, 3.37481027, 3.53798756, 3.10366258],
  ]
  const [first, ...cm] = (portrait ? large : normal)[seed - 7]
  assert.deepEqual(
    [...hand.keys()],
    cm.map((_, i) => first + i),
  )
  for (const [i, depth] of cm.entries()) {
    const where = ['dune/horsebow', seed, first + i, 'quiver/right hand'].join('/')
    assert.ok(Math.abs(hand.get(first + i) - depth) < 1e-7, where)
  }
}

function openFittingGame(portrait, stagger) {
  const game = openGame(path.join(candidate, 'src'))
  const { X } = game
  X('studioCut.portrait=' + portrait)
  if (stagger) {
    // gvKnow staggers the check against the wearer's own clothing by
    // creation order. Visit both schedules without changing the solver.
    const turns = X('gvTurns')
    game.G.make('vale', 'pathfinder', 7)
    assert.equal(X('gvTurns'), turns + 1)
  }
  return game
}

function check(portrait, seeds, phases, { quick = false, stagger = false } = {}) {
  const game = openFittingGame(portrait, stagger)
  const { X } = game
  const hits = []
  const tested = new Set()
  let absent = 0
  for (const seed of seeds)
    for (const [realm, kind, pairs] of cases) {
      const variant = variants.find(([r, k, n]) => r === realm && k === kind && n === seed)
      if (quick && seed !== 7 && !variant) continue
      const unit = [realm, kind, seed].join('/')
      const f = fit(game, realm, kind, { seed, near: true })
      assert.equal(f.d.c.kind, kind, unit)
      if (variant) assert.equal(f.d.c.prop, variant[3], unit)
      form(f)
      const acts = pairs.flatMap(([, , a]) => a).sort()
      if (realm === 'fjord' && kind === 'swordsman' && (seed === 8 || seed === 9)) {
        // These two outfits have an empty back slot. Never count a missing
        // mantle as a successful fit, or silently lose coverage of another.
        assert.equal(f.pieces.find((p) => p.key.startsWith('back/'))?.g.I.length, 0, unit)
        assert.ok(!f.sets.some((s) => s.name === 'back gear'), unit)
        absent++
        continue
      }
      const rider = phases === 48 && realm === 'dune' && kind === 'horsebow'
      const hand = new Map()
      let forearm = 0
      const each =
        phases === 48 && acts.length === 1
          ? (i, h) => {
              checkRecovery(realm, kind, seed, i, h)
              if (i === 35 && h.what === 'weapon' && h.against === 'left forearm') forearm = Math.max(forearm, h.cm)
              if (rider && h.what === 'quiver' && h.against === 'right hand')
                hand.set(i, Math.max(hand.get(i) ?? 0, h.cm))
            }
          : null
      const { found, sums } = measure(f, { acts, phases, each })
      if (rider) checkReach(portrait, seed, hand)
      if (phases === 48 && realm === 'spain' && kind === 'halberdier') {
        // Preserve the phase 35 reading at e09a01a. Even seed 9
        // touches the shaft on the portrait cut, but not at standard detail.
        const previous = portrait
          ? [4.6084353093350865, 0, 1.329969773801525, 4.147351658746098]
          : [3.3478181348757796, 0, 0, 3.067431557044554]
        assert.ok(Math.abs(forearm - previous[seed - 7]) < 1e-7, unit + ' shaft at left forearm, phase 35')
      }
      assert.deepEqual(Object.keys(sums).sort(), acts, unit + ' missing motion')
      for (const [what, against, moves] of pairs) {
        // Hand clearance is measured from the skeleton. For the mesh
        // tests check the surface and body both participate in the gauge.
        if (against !== 'own head') {
          const set = f.sets.find((s) => s.name === what)
          assert.ok(
            set?.n > 0 && set.bodies.some((b) => b.name === against),
            unit + ' missing ' + what + ' vs ' + against,
          )
        } else assert.ok(f.part.includes('hand') && f.body.head, unit + ' incomplete hands or head')
        for (const a of moves) tested.add(unit + '/' + a)
        for (const h of found) {
          if (moves.includes(h.act) && h.cat === 'clipping' && h.what === what && h.against === against)
            hits.push([unit, h.act, h.phase, what, against, h.cm])
        }
      }
    }
  assert.equal(absent, !quick && seeds.length === 4 ? 2 : 0)
  assert.equal(tested.size, quick ? 39 + variants.length : 39 * seeds.length - absent)
  assert.deepEqual(X('knFaults'), [])
  assert.deepEqual(hits, [])
  console.log(
    'PASS',
    portrait ? 'portrait' : 'near',
    stagger ? 'alternate' : 'normal',
    cases.length,
    'roles,',
    tested.size,
    'motion and kit combinations at',
    phases,
    'phases,',
    tested.size * phases,
    'poses, all listed contacts clear',
  )
}

// These pairs were clear at the portrait checkpoint. A stock curved
// too far out catches another wearer's coat during a fall. A quillon
// angled too far back clears the chest but catches the sword arm.
function checkSharedGear(portrait, stagger) {
  const game = openFittingGame(portrait, stagger)
  for (const [realm, kind, seed, act, what, against] of [
    ['france', 'pavise', 8, 'fall6', 'weapon', 'chest'],
    ['spain', 'zweihander', 7, 'attack2', 'weapon', 'right forearm'],
    ['spain', 'zweihander', 10, 'hit', 'weapon', 'right forearm'],
    ['dune', 'horsebow', 7, 'halt', 'quiver', 'right hand'],
  ]) {
    const f = fit(game, realm, kind, { seed, near: true })
    form(f)
    const pair = f.sets.find((s) => s.name === what)
    assert.ok(pair?.n > 0 && pair.bodies.some((b) => b.name === against))
    // In the fourth idle pose the right hand rests near the very end of
    // the stock. Shortening it too much leaves a visible gap at the palm.
    const acts = kind === 'pavise' ? [act, 'stand4'] : [act]
    const { found, sums } = measure(f, { acts, phases: 12 })
    assert.deepEqual(Object.keys(sums).sort(), acts)
    if (kind === 'pavise') assert.equal(sums.stand4.grips ?? 0, 0, 'pavise grip at rest')
    assert.deepEqual(
      found.filter((h) => h.act === act && h.cat === 'clipping' && h.what === what && h.against === against),
      [],
      [realm, kind, seed, act, against].join('/'),
    )
  }
  // The rider shares a shield with the man-at-arms. Compare the right
  // hand separately so removing a forearm hit cannot mask a worse rim.
  // These are unrounded hand contacts at phase 4 of 12 in e09a01a.
  const hand = portrait
    ? [3.8096038143286544, 3.4559026862798112, 3.7538608473338435, 3.921559252096026]
    : [3.8096038143286544, 3.592132617918293, 3.7538608473338435, 3.798131092210834]
  for (const [i, previous] of hand.entries()) {
    const seed = i + 7
    const f = fit(game, 'fjord', 'manatarms', { seed, near: true })
    form(f)
    const shield = f.sets.find((s) => s.name === 'shield')
    assert.ok(shield?.n > 0 && shield.bodies.some((b) => b.name === 'right hand'))
    const { found, sums } = measure(f, { acts: ['attack4'], phases: 12 })
    assert.deepEqual(Object.keys(sums), ['attack4'])
    const label = 'fjord/manatarms/' + seed + '/attack4'
    for (const h of found.filter((h) => h.cat === 'clipping')) {
      assert.deepEqual([h.what, h.against, h.phase], ['shield', 'right hand', 4], label)
    }
    assert.ok((sums.attack4.clipping ?? 0) < previous, label + ' shield rim')
  }
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS', portrait ? 'portrait' : 'near', 'stock, guard, quiver and shield checks on eight outfits')
}

// The full beard and stitched veil can have tens of thousands of edges.
// Index triangles by the cells touched by their bounds. An edge still
// gets an exact test against every triangle that could intersect it.
function triangleIndex(surface) {
  const cells = new Map()
  function visit(a, b, c, fn) {
    const first = (x, y, z) => Math.floor(Math.min(x, y, z) / 2)
    const last = (x, y, z) => Math.floor(Math.max(x, y, z) / 2)
    const endX = last(a.x, b.x, c.x),
      endY = last(a.y, b.y, c.y),
      endZ = last(a.z, b.z, c.z)
    for (let x = first(a.x, b.x, c.x); x <= endX; x++)
      for (let y = first(a.y, b.y, c.y); y <= endY; y++)
        for (let z = first(a.z, b.z, c.z); z <= endZ; z++) fn(x + '/' + y + '/' + z)
  }
  for (const tri of surface)
    visit(...tri, (key) => {
      if (!cells.has(key)) cells.set(key, [])
      cells.get(key).push(tri)
    })
  const nearby = new Set()
  return (a, b) => {
    nearby.clear()
    visit(a, b, b, (key) => {
      const bin = cells.get(key)
      if (bin) for (const t of bin) nearby.add(t)
    })
    return nearby
  }
}

// Trace finite edges through a second mesh. The padded gauge can miss
// a thin, sloping brim. Test the actual skinned triangles at each tick.
function traceEdges(f, source, target, label, minLength) {
  const check = traceTriangles(f, source, target, label, minLength)
  return (B, tick) => {
    skin(f, B, f.V)
    check(f.V, tick)
  }
}

function traceTriangles({ game, tris, tpart }, source, target, label, minLength) {
  const ray = game.X('new Tl()') // THREE.Ray from the bundled renderer
  const hit = ray.origin.clone()
  const vertices = new Map()
  const point = (i) => {
    if (!vertices.has(i)) vertices.set(i, ray.origin.clone())
    return vertices.get(i)
  }
  const surface = []
  const segments = new Map()
  for (let i = 0; i < tpart.length; i++) {
    const k = 3 * i
    const part = tpart[i]
    if (source(part, tris[k])) {
      for (let j = 0; j < 3; j++) {
        const a = tris[k + j],
          b = tris[k + ((j + 1) % 3)]
        if (a !== b) segments.set(Math.min(a, b) + '/' + Math.max(a, b), [point(a), point(b)])
      }
    } else if (target(part, tris[k])) surface.push([point(tris[k]), point(tris[k + 1]), point(tris[k + 2])])
  }
  assert.ok(surface.length && segments.size, label)
  const low = hit.clone(),
    high = hit.clone()
  return (V, tick) => {
    for (const [i, v] of vertices) v.fromArray(V, 3 * i)
    low.set(Infinity, Infinity, Infinity)
    high.set(-Infinity, -Infinity, -Infinity)
    for (const tri of surface)
      for (const v of tri) {
        low.min(v)
        high.max(v)
      }
    const nearby = surface.length * segments.size > 10000000 ? triangleIndex(surface) : () => surface
    let edges = 0
    for (const [start, end] of segments.values()) {
      ray.direction.subVectors(end, start)
      const length = ray.direction.length()
      if (length < minLength) continue
      edges++
      if (
        (start.x < low.x && end.x < low.x) ||
        (start.x > high.x && end.x > high.x) ||
        (start.y < low.y && end.y < low.y) ||
        (start.y > high.y && end.y > high.y) ||
        (start.z < low.z && end.z < low.z) ||
        (start.z > high.z && end.z > high.z)
      )
        continue
      ray.origin.copy(start)
      ray.direction.normalize()
      for (const [a, b, c] of nearby(start, end)) {
        if (ray.intersectTriangle(a, b, c, false, hit))
          assert.ok(hit.distanceTo(start) >= length, label + ' crossing on tick ' + tick)
      }
    }
    assert.ok(edges > 0, 'missing ' + label)
  }
}

// A string can thread the raised sleeve, or a stock can graze the sash,
// between gauge samples. Trace their long edges through the return stroke.
function checkShotReturn({ realm, kind, seed, portrait, partName, minLength, label, rest = false }) {
  const game = openFittingGame(portrait, false)
  const f = fit(game, realm, kind, { seed, near: true })
  const trace = traceEdges(
    f,
    (part) => part === partName,
    (part, i) =>
      rest ? part === 'quiver' : part === 'coat' && f.A[i] <= 3 && (kind !== 'arbalest' || f.who[i] === 'knSash'),
    label,
    minLength,
  )
  const actor = game.G.make(realm, kind, seed)
  const d = game.G.rig(actor)
  let returning = rest
  let checked = 0
  game.G.play(
    actor,
    rest ? 'stand2' : 'shoot',
    12,
    (phase) => {
      if (phase === 10) returning = true
    },
    () => {
      if (!returning) return
      trace(d.B, checked)
      checked++
    },
  )
  assert.equal(checked, rest ? 228 : 13)
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS', label, 'through all', checked, rest ? 'idle ticks' : 'return ticks')
}

// The first four seeds have only a headband or wrap on this wearer.
// Exercise both reed hats with each weapon. A slash can miss the hat
// with its edge and still put the knuckles through the plaited straw.
function checkHeadwear(portrait, stagger, extended) {
  const game = openFittingGame(portrait, stagger)
  const outfits = [
    [3, 1, 'shortsword'],
    [23, 3, 'shortsword'],
    [12, 1, 'club'],
    [24, 3, 'club'],
    [25, 1, 'axe'],
    [5, 3, 'axe'],
    [6, 1, 'mace'],
    [2, 3, 'mace'],
  ]
  let checked = 0
  for (const [seed, hat, weapon] of extended ? outfits : outfits.slice(0, 2)) {
    const f = fit(game, 'japan', 'militia', { seed, near: true })
    assert.equal(f.d.c.prop, weapon)
    assert.ok(f.pieces.some((p) => p.key.startsWith('head/japan/militia/' + hat + '/')))
    const helmet = (part) => part === 'headgear'
    const blade = traceEdges(
      f,
      (part) => part === 'weapon',
      helmet,
      'Militia ' + weapon + ' against brim ' + seed,
      0.001,
    )
    const hand = traceEdges(
      f,
      (part, i) => f.A[i] === 10 || (f.A[i] === 9 && part === 'hand'),
      helmet,
      'Militia hand against brim ' + seed,
      0.001,
    )
    const actor = game.G.make('japan', 'militia', seed)
    const d = game.G.rig(actor)
    let n = 0
    game.G.play(
      actor,
      'attack2',
      12,
      () => {},
      () => {
        blade(d.B, n)
        hand(d.B, n++)
      },
    )
    assert.equal(n, 36)
    checked += n
    // Taking the entire detour with the arm pulls this sleeve taut.
    // The 12-phase joint total at e09a01a was the same in both cuts.
    if (seed === 12) {
      form(f)
      const { sums } = measure(f, {
        acts: ['rush1'],
        phases: 12,
        each: (phase, h) => {
          if (phase === 0 && h.cat === 'joints') assert.notEqual(h.what, 'coat to sleeve stretched')
        },
      })
      assert.ok((sums.rush1.joints ?? 0) <= 92.50895638070364 + 1e-7, 'militia rush, sleeve tension')
      assert.equal(sums.rush1.clipping ?? 0, 0, 'militia rush, reed brim')
    }
  }
  // The chain crosses the visor during the first part of a hit.
  // The head envelope includes the helmet and its padded collar.
  for (const seed of extended ? [3, 13, 16, 40, 48] : [16]) {
    const f = fit(game, 'france', 'guard', { seed, near: true })
    form(f)
    const cloak = f.sets.find((s) => s.name === 'cloak')
    assert.ok(cloak?.n > 0 && cloak.bodies.some((b) => b.name === 'head'))
    const { found, sums } = measure(f, { acts: ['hit'], phases: extended ? 48 : 12 })
    assert.deepEqual(Object.keys(sums), ['hit'])
    assert.deepEqual(
      found.filter((h) => h.cat === 'clipping' && h.what === 'cloak' && h.against === 'head'),
      [],
      'guard chain ' + seed,
    )
  }
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS', portrait ? 'portrait' : 'near', 'guard chain and', checked, 'ticks against reed hats')
}

// The first four outfits all have long sleeves. The short quilt hangs
// over a separate shirt. Check the elbow at rest and in the saddle.
function checkSleeves(portrait, stagger, extended) {
  const game = openFittingGame(portrait, stagger)
  const seeds = extended ? [1, 14, 23, 27, 44, 56] : [1, 23]
  for (const seed of seeds) {
    const f = fit(game, 'dune', 'horsebow', { seed, near: true })
    const who = 'Dune short kaftan ' + seed
    assert.ok(
      f.pieces.some((p) => p.key.startsWith('body/dune/horsebow/1/')),
      who,
    )
    form(f)
    const { sums } = measure(f, {
      acts: ['shoot', 'rideshoot'],
      phases: 12,
      each: (phase, { cat, what, against }) => {
        if (cat === 'joints') {
          assert.notEqual(what, 'sleeve stretched', who)
          if ((seed === 1 || seed === 27 || seed === 56) && phase === 0) {
            assert.notEqual(what, 'coat stretched', who)
            assert.notEqual(what, 'coat to sleeve stretched', who)
          }
        }
        if (cat === 'clipping' && what === 'string') assert.notEqual(against, 'head', who)
      },
    })
    assert.deepEqual(Object.keys(sums), ['shoot', 'rideshoot'])
  }
  const f = fit(game, 'france', 'villager', { seed: 24, near: true })
  form(f)
  const { sums } = measure(f, {
    acts: ['attack1'],
    phases: 12,
    each: (phase, { cat, what, against }) => {
      if (cat === 'joints' && phase === 3)
        assert.notEqual(what, 'coat to sleeve stretched', 'French tool at top of stroke')
      if (cat === 'clipping' && what === 'right wrist') assert.notEqual(against, 'own head')
    },
  })
  assert.deepEqual(Object.keys(sums), ['attack1'])
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS short sleeves on', seeds.length, 'riders and the French work shirt')
}

// The conical hat needs a wider swing. Both cloth wraps should keep
// the original movement, including the sleeve as the elbow folds.
function checkWorkWraps() {
  const stock = openGame()
  const fitted = openFittingGame(false, false)
  function capture({ G }, seed, hat) {
    const actor = G.make('jade', 'villager', seed)
    const d = G.rig(actor)
    assert.ok(d.pieces.some(({ piece }) => piece.key === 'whead/jade/0/' + hat))
    const frames = []
    G.play(actor, 'work', 12, () => frames.push([...d.B.slice(0, 25 * 12)]))
    assert.equal(frames.length, 12)
    return frames
  }
  for (const [seed, hat] of [
    [28, 1],
    [2, 3],
  ]) {
    const original = capture(stock, seed, hat)
    assert.deepEqual(capture(fitted, seed, hat), original, 'Jade work wrap ' + hat)
  }
  console.log('PASS both Jade work wraps retain the original stroke')
}

// A change to the draw can leak through the wrist's dampener and into
// the next arrow. Compare both arms, the bow, string and arrow with the
// original motion from the first reach back to the end of the replay.
function checkMountedRelease() {
  function capture({ G }, act) {
    const actor = G.make('dune', 'horsebow', 8)
    const { B } = G.rig(actor)
    const frames = []
    G.play(actor, act, 12, () => frames.push([...B.subarray(60, 132), ...B.subarray(264, 300)]))
    assert.equal(frames.length, 12)
    return frames
  }
  const stock = openGame()
  const fitted = openFittingGame(false, false)
  for (const act of ['shoot', 'rideshoot']) {
    const a = capture(stock, act)
    const b = capture(fitted, act)
    assert.notDeepEqual(b[1], a[1], act + ' at full draw')
    assert.deepEqual(b.slice(4), a.slice(4), act + ' on the way to the quiver')
  }
  console.log('PASS mounted draw and release in both shooting motions')
}

// The swing should yield to the normal arm movement as soon as the
// tail clears the armour. Compare both arms and the shaft end to end.
function checkPoleReturn() {
  const stock = openGame()
  const fitted = openFittingGame(false, false)
  function capture({ G }, seed, phases) {
    const actor = G.make('spain', 'halberdier', seed)
    const d = G.rig(actor)
    const frames = []
    G.play(actor, 'clash1', phases, () => frames.push([...d.B.slice(60, 132), ...d.B.slice(252, 264)]))
    assert.equal(frames.length, phases)
    return frames
  }
  for (const n of [12, 48]) {
    const begin = n === 12 ? 7 : 29
    const end = n === 12 ? 9 : 36
    for (const seed of [4, 7, 51, 58, 60]) {
      const before = capture(stock, seed, n)
      const after = capture(fitted, seed, n)
      const label = 'Halberd ' + seed + ' in ' + n + ' phases'
      assert.deepEqual(after.slice(0, begin), before.slice(0, begin), label + ' approach')
      assert.notDeepEqual(after[begin + 1], before[begin + 1], label + ' turn')
      assert.deepEqual(after.slice(end), before.slice(end), label + ' return')
    }
  }
  console.log('PASS halberd approach and recovery at 12 and 48 phases')
}

// The steel sits on the roll of the slashed sleeve. Thinning the entire
// sleeve lowers the pauldron, even if every bone follows the old pose.
// Preserve the occupied phases and depths from e09a01a for both timings.
function checkShoulderSeat(stagger) {
  const game = openFittingGame(true, stagger)
  for (const [seed, start, depths] of [
    [9, 0, [[4.30438579], [4.30483818]]],
    [10, 1, [[4.25227626], [4.25206061]]],
    [
      12,
      1,
      [
        [5.70175795, 5.67973042],
        [5.70162387, 5.67939101],
      ],
    ],
  ]) {
    const f = fit(game, 'spain', 'halberdier', { seed, near: true })
    form(f)
    const prior = depths[game.X('gvTurns') % 2]
    const hits = []
    const { sums } = measure(f, {
      acts: ['hit'],
      phases: 12,
      each: (phase, { what, against, cm }) => {
        if (what === 'pauldron' && against === 'head') hits.push([phase, cm])
      },
    })
    const who = 'Pauldron on halberdier ' + seed
    assert.ok(sums.hit, who)
    assert.equal(hits.length, prior.length, who)
    for (const [i, [phase, cm]] of hits.entries()) {
      assert.equal(phase, i + start, who)
      assert.ok(Math.abs(cm - prior[i]) < 1e-7, who + ' at phase ' + phase)
    }
  }
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS shoulder plates against the helmet through recoil')
}

function checkPoleAndPack(portrait, stagger, extended) {
  const game = openFittingGame(portrait, stagger)
  for (const seed of extended ? [4, 21, 48, 51, 55, 56, 58] : [4, 58]) {
    const f = fit(game, 'spain', 'halberdier', { seed, near: true })
    form(f)
    const who = 'Halberd ' + seed
    assert.ok(
      f.sets.some((s) => s.name === 'weapon' && s.n > 0),
      who,
    )
    const { sums } = measure(f, {
      acts: ['clash1'],
      phases: 48,
      each: (phase, { cat, what, against }) => {
        if (cat === 'joints') {
          if (phase === 29 || phase === 33) assert.notEqual(what, 'coat stretched', who)
          if (phase === 36 && [4, 21, 48].includes(seed)) assert.notEqual(what, 'left wrist broken', who)
        }
        if (what !== 'weapon') return
        assert.notEqual(against, 'chest', who)
        if (phase === 33) assert.notEqual(against, 'left upper arm', who)
        if (phase === 34 || (!portrait && phase === 35 && (seed === 51 || seed === 58)))
          assert.notEqual(against, 'left forearm', who)
      },
    })
    assert.ok(sums.clash1)
  }
  // A longer reach on the pole can snap the elbow between two samples.
  const early = fit(game, 'spain', 'halberdier', { seed: 55, near: true })
  form(early)
  const { found } = measure(early, { acts: ['clash1'], phases: 12 })
  assert.ok(!found.some((h) => h.what === 'left elbow jumps'), 'Halberd 55 elbow')
  for (const seed of extended ? [3, 23, 27, 51, 54, 59] : [23, 54]) {
    const f = fit(game, 'dune', 'pathfinder', { seed, near: true })
    form(f)
    const who = 'Dune pack ' + seed
    assert.ok(
      f.sets.some((s) => s.name === 'back gear' && s.n > 0),
      who,
    )
    const acts =
      seed === 3
        ? ['rush1', 'rush2', 'hit']
        : seed === 54
          ? ['take1']
          : seed === 27 || seed === 51
            ? ['rock']
            : ['hit', 'rock']
    const { sums } = measure(f, {
      acts,
      phases: 12,
      each: (phase, { what, against }) => {
        if (seed === 3) {
          if (what === 'back gear') assert.notEqual(against, 'left upper arm', who)
          if (what === 'left wrist') assert.notEqual(against, 'own trunk', who)
        }
        if (((seed === 27 && phase === 1) || (seed === 51 && phase === 2)) && what === 'back gear')
          assert.notEqual(against, 'left forearm', who)
        if (seed === 54 && what === 'back gear') assert.notEqual(against, 'head', who)
        if ((seed === 23 || seed === 59) && phase === 1 && what === 'back gear')
          assert.notEqual(against, 'right upper arm', who)
      },
    })
    assert.deepEqual(Object.keys(sums).sort(), acts.sort(), who)
  }
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS halberd sleeves and pack straps')
}

// The kit's shared palette head has no individual beard. The renderer
// builds the wearer's actual face in knLoosen. Check the dressed mesh
// in both directions, including stitches on the flexible part of the hood.
function checkWornVeil(game, seed, who) {
  const { G, X, realms } = game
  const actor = G.make('dune', 'pathfinder', seed)
  const d = G.rig(actor)
  const poses = []
  G.play(actor, 'take1', 12, (i) => {
    if (i === 0 || i === 6) poses.push([i, d.B.slice()])
  })
  assert.equal(poses.length, 2, who)
  X('knLoosen')(actor, realms.indexOf('dune') + 1)
  const hood = d.loose.find((m) => m.name.startsWith('head/dune/pathfinder/0/'))
  const head = d.loose.find((m) => m.name.startsWith('face/'))
  assert.ok(hood && head, who)
  const mesh = { game, tris: [], tpart: [] }
  const bones = hood.knSrc.attributes.skin.array
  const cloth = hood.geometry.attributes.position.array
  const face = head.geometry.attributes.position.array
  const points = new Float32Array(cloth.length + face.length)
  for (const part of [hood, head]) {
    const indices = part.geometry.index.array
    const offset = part === hood ? 0 : cloth.length / 3
    for (let j = 0; j < indices.length; j += 3) {
      if (part === hood && bones[indices[j] * 4] === game.T.B.head) continue
      mesh.tris.push(indices[j] + offset, indices[j + 1] + offset, indices[j + 2] + offset)
      mesh.tpart.push(part)
    }
  }
  const veil = (p) => p === hood,
    skinPart = (p) => p === head
  const forward = traceTriangles(mesh, veil, skinPart, who, 0.00001)
  const reverse = traceTriangles(mesh, skinPart, veil, who, 0.00001)
  for (const [i, pose] of poses) {
    d.B.set(pose)
    X('knShed')(d)
    assert.ok(hood.visible && head.visible, who)
    points.set(cloth)
    points.set(face, cloth.length)
    forward(points, i)
    reverse(points, i)
  }
}

// The veil shares a piece with the rigid turban. Exercise the flexible
// part when the head turns away from the shoulders on the backswing.
function checkVeil(portrait, stagger) {
  const game = openFittingGame(portrait, stagger)
  for (const [seed, acts] of [
    [3, ['rush2', 'rush3']],
    [12, ['take3', 'rush1']],
  ]) {
    const f = fit(game, 'dune', 'pathfinder', { seed, near: true })
    const who = 'Dune veil ' + seed
    assert.ok(
      f.pieces.some((p) => p.key.startsWith('head/dune/pathfinder/0/')),
      who,
    )
    const veil = (part, i) => part === 'headgear' && f.A[i] === game.T.B.neck && f.B[i] === game.T.B.head
    assert.ok(f.part.some(veil), who)
    form(f)
    checkWornVeil(game, seed, who)
    const { sums, found } = measure(f, { acts, phases: 12 })
    assert.deepEqual(Object.keys(sums).sort(), acts.sort(), who)
    assert.ok(!found.some((h) => h.cat === 'joints' && h.what === 'headgear stretched'), who)
  }
  assert.deepEqual(game.X('knFaults'), [])
  console.log('PASS veil attachment across two beards and four head turns')
}

const extended = process.argv.includes('--extended')
for (const portrait of [false, true]) {
  for (const stagger of extended ? [false, true] : [false]) {
    check(portrait, [7, 8, 9, 10], 12, { quick: !extended, stagger })
    checkHeadwear(portrait, stagger, extended)
    checkSleeves(portrait, stagger, extended)
    checkPoleAndPack(portrait, stagger, extended)
    if (portrait) checkShoulderSeat(stagger)
    if (extended) {
      checkVeil(portrait, stagger)
      check(portrait, [7, 8, 9, 10], 48, { stagger })
      checkSharedGear(portrait, stagger)
    }
  }
}
checkPoleReturn()
checkWorkWraps()
checkMountedRelease()
checkShotReturn({
  realm: 'dune',
  kind: 'horsebow',
  seed: 7,
  portrait: false,
  partName: 'string',
  minLength: 40,
  label: 'Resting bowstring against quiver',
  rest: true,
})
checkShotReturn({
  realm: 'spain',
  kind: 'archer',
  seed: 7,
  portrait: false,
  partName: 'bow',
  minLength: 40,
  label: 'Spanish bowstring against coat',
})
checkShotReturn({
  realm: 'rome',
  kind: 'arbalest',
  seed: 8,
  portrait: true,
  partName: 'weapon',
  minLength: 15,
  label: 'Roman stock against sash',
})
