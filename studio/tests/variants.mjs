// Exercise all chart and relief combinations independently of the runtime.
// Geometry, colour, cache and draw tests use the assembled kit separately.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { root, candidate } from '../build.mjs'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { readings } from '../fit/readings.mjs'
import { cast } from '../fit/casting.mjs'
import { variants } from '../fit/variants.mjs'
import { cards, variations } from '../catalog.mjs'
import { studioGates, studioSkullSections } from '../fit/section.mjs'
import { studioBlendRelief } from '../fit/blend.mjs'
import { loadSkin } from '../fit/dermis.mjs'

const { X } = openGame(path.join(candidate, 'out/eras-src'))
const furrows = X('studioFurrows')
const anatomy = X('D=>studioFromLife({}, {}, D)')
let lidSegments = 0
let wingQuads = 0
// The overhang and flare change coordinates in both directions. Sample
// both triangles of each small quad. Neither may fold across the opening.
function testNose(form, key) {
  for (const effort of [0, 0.58, 1]) {
    const p = form.living(effort)
    let prior
    for (let i = 0; i <= 32; i++) {
      const y = 159.8 + i * 0.08
      const row = []
      for (let j = 0; j <= 48; j++) {
        const x = (j - 24) * 0.15
        const point = [x + p.flare(x, y), form.rise(y + p.overhang(x, y))]
        row.push(point)
        if (!i || !j) continue
        const area = ([a, b], [u, v], [s, t]) => (u - a) * (t - b) - (s - a) * (v - b)
        const min = Math.min(area(prior[j - 1], prior[j], row[j - 1]), area(point, row[j - 1], prior[j]))
        assert(min > 0.0005, key + ' folded nostril at ' + x + ', ' + y)
        wingQuads++
      }
      prior = row
    }
  }
}
let creaseRows = 0
const original = structuredClone({ readings, cast })
const group = variants()
assert.deepEqual(variants(), group)
assert.deepEqual({ readings, cast }, original)
const { faces, selections } = group
assert.equal(Object.keys(readings).length, 26)
assert.equal(Object.keys(faces).length, 54)
const all = { ...readings, ...faces }
const seen = new Set()
// Only these frontal stations disappear into hair or shadow. A new
// wearer's temples can move the rim but cannot reveal a missing reading.
const hiddenEarStations = { berserker: [0, 1, 2, 7, 8, 9], champion: [4], radio: [0] }
for (const [home, , first, , kind] of cards) {
  const choices = selections[home.toLowerCase() + '/' + kind]
  const seeds = [first, ...variations[kind]]
  assert.equal(new Set(seeds).size, 4)
  assert.equal(Object.keys(choices).length, seeds.length)
  for (const [i, seed] of seeds.entries()) {
    const key = choices[seed]
    assert.equal(key, kind + (i ? i + 1 : ''))
    assert.ok(Object.hasOwn(all, key) && !seen.has(key))
    seen.add(key)
    const donor = readings[key] ? key : cast[kind][i - (readings[kind + '2'] ? 2 : 1)][1]
    const hidden = hiddenEarStations[donor] ?? []
    const edges = all[key].earEdge
    assert.deepEqual(
      edges.map((side) => side.length),
      [7, 7],
      key + ' ear contours',
    )
    for (const [station, mm] of edges.flat().entries()) {
      if (hidden.includes(station)) assert.equal(mm, null, key + ' hidden ear margin')
      else assert.ok(Number.isFinite(mm) && mm > 55 && mm < 120, key + ' ear margin ' + station)
    }
    if (!readings[key]) {
      assert.deepEqual(all[key].collar.slice(1), readings[kind].collar.slice(1), key + ' collar')
      assert.ok(all[key].source.slice(0, 3).every((k) => !!readings[k]))
    }
  }
}
assert.deepEqual(seen, new Set(Object.keys(all)))
const { width, height, fields } = loadSkin(root, readings)
const data = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Buffer.from(v, 'base64')]))
const digests = new Set()
const fetchLayer = (k) => data[k]
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const snapshots = Object.values(data).map(hash)
const checkNumbers = (obj, key) => {
  if (typeof obj === 'string' || typeof obj === 'boolean') return
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) checkNumbers(v, key + '.' + k)
  } else assert.ok(Number.isFinite(obj), key + ' invalid')
}
for (const [key, d] of Object.entries(all)) {
  // Ear contours are checked against the source mask above.
  const { earEdge, ...required } = d
  checkNumbers(required, key)
  const {
    frame: [cx, , , , , scale],
    outline,
    eyes: [left, right],
  } = d
  const chinHeight = (d.frame[4] - d.mouth[3]) * scale
  assert.ok(chinHeight > 4.31 && chinHeight < 6.26, key + ' lip to chin length ' + chinHeight)
  const pd = (right[2] - left[2]) * scale
  const temple = (outline[7] - Math.max(cx - left[4], right[4] - cx)) * scale
  assert.ok(pd >= 5.72 && pd <= 7.81 && temple >= 1.395, key + ' eye spacing ' + pd + ' temple ' + temple)
  const { levels, stations } = studioGates(d)
  assert.ok(
    levels.slice(1).every((y, i) => y < levels[i]),
    key + ' reversed face band',
  )
  const { row, C, profile, rise, screen, raw } = studioSkullSections(d)
  // Check the same eyelid functions the modeller uses. Both edges of the
  // wet surface must touch at the corners and stay apart on the way across.
  const form = anatomy(d)
  assert.ok(d.radix.length === 34 && d.radix.every(Number.isFinite), key + ' bridge')
  const [inside, , peak, , outside, , groove] = d.alar
  assert.ok(inside > 0 && peak - inside > 0.15 && outside - peak > 0.15 && groove > outside, key + ' profile rim order')
  testNose(form, key)
  for (const [xi, yi, xm, ym, xo, yo, bed] of d.nares) {
    assert(0 < xi && xi < xm && xm < xo && ym >= yi && ym >= yo && bed < ym, key + ' naris')
  }
  for (const side of [-1, 1]) {
    let lastGap = Infinity
    for (const effort of [0, 0.58, 1]) {
      const { eyelid } = form.living(effort)
      let gap = 0,
        previousX = -Infinity
      for (let i = 0; i <= 88; i++) {
        const { x, top, bot } = eyelid(side, i / 44 - 1)
        assert(side * x > previousX, key + ' folded lid')
        previousX = side * x
        if (i === 0 || i === 88) assert(Math.abs(top - bot) < 1e-5, key + ' open corner')
        else {
          const distance = rise(top) - rise(bot)
          assert(distance > 0 && distance < 1.86, key + ' lid crossing or overextension')
          gap += distance
          lidSegments++
        }
      }
      assert(gap < lastGap, key + ' effort did not narrow the eye')
      lastGap = gap
    }
  }
  if (d.furrows)
    for (const effort of [0, 0.58, 1]) {
      const rings = furrows({ life: d, raw }, effort)
      for (let i = -90; i <= 90; i++) {
        const a = (i * Math.PI) / 180
        let previous = 166.49,
          depth = 0
        for (const ring of rings) {
          const [y, dz] = ring.track(7.074 * Math.sin(a), Math.cos(a))
          assert.ok(
            y > previous + 0.007 && y < 175.53 && Math.abs(dz) < 0.231,
            key + ' forehead ring at ' + i + ' degrees',
          )
          previous = y
          depth = Math.min(depth, dz)
          creaseRows++
        }
        if (i === 0) assert.ok(depth < -0.004, key + ' missing crease')
      }
    }
  assert.ok(C[8] - C[11] > 0.75 && C[8] - C[11] < 2.91, key + ' nose projection ' + (C[8] - C[11]))
  assert.ok(C[15] < C[14] && C[15] < C[16] + 0.24, key + ' fold on chin')
  for (const y of stations) assert.ok(Math.abs(raw(screen(y)) - y) < 0.0001, key + ' registration')
  let last = -Infinity
  for (let i = 0; i <= 256; i++) {
    const h = stations[0] + ((stations.at(-1) - stations[0]) * i) / 256
    const { w, front, back, cz } = row(h)
    assert.ok([w, front, back, cz, profile(h)].every(Number.isFinite) && w > 0 && front > 0 && back > 0, key + ' skull')
    assert.ok(rise(h) > last, key + ' folded ring')
    last = rise(h)
  }
  const field = d.source ? studioBlendRelief(d.source, width, height, fetchLayer) : data[key]
  assert.equal(field.length, 2 * width * height)
  const digest = hash(field)
  if (d.source) {
    assert.equal(hash(studioBlendRelief(d.source, width, height, fetchLayer)), digest)
    const clean = readings[d.source[8]]
    assert.ok(
      clean && !clean.crop && !clean.beardShape && !clean.shave && !clean.moustache,
      key + ' contaminated lip detail',
    )
    const bridge = data[d.source[4]]
    for (let y = height - 196; y < height; y += 11) {
      const end = (y + 1) * width * 2
      assert.equal(
        Buffer.compare(field.subarray(end - 336, end), bridge.subarray(end - 336, end)),
        0,
        key + ' profile registration',
      )
    }
  }
  assert.ok(!digests.has(digest), key + ' reused relief')
  digests.add(digest)
}
assert.deepEqual(Object.values(data).map(hash), snapshots)
// Deliberately exaggerate beard and fringe contrast on each of the
// three donor plates. The same assembly must still recover bare skin,
// even around the mouth corners of a narrow jaw. Also check an exposed
// site so that simply zeroing every sample would fail.
const slate = Buffer.alloc(2 * width * height, 128)
const marked = Buffer.alloc(slate.length, 228)
const donor = ['skin', 'orbit', 'lip']
const recipe = [
  ...donor,
  43,
  'profile',
  donor.map(() => [169.94, 2, 0.65]),
  0.46,
  'crown',
  'bare',
  [0.2, -1.9, 2.1],
  [-0.3, -2.2, 1.7],
]
const site = (x, y) =>
  2 * (Math.floor(((y - 152) * (height - 196)) / 27.6) * width + Math.floor(width * (0.5 + x / 35.2)))
// Mark two little strips halfway between each wing and the tip on a
// synthetic profile. Both must move with the new face and leave no echo.
const stripes = Buffer.from(slate)
for (const x of [-0.85, 1.15]) {
  for (const y of [160.67, 162.02]) {
    const center = site(x, y)
    stripes.fill(y < 161 ? 12 : 226, center - 4, center + 6)
  }
}
const mapped = studioBlendRelief(recipe, width, height, (key) => (key === 'profile' ? stripes : slate))
for (const x of [-1.25, 0.7]) {
  assert.ok(mapped[site(x, 162.02)] >= 216, 'lost nasal highlight')
  assert.ok(mapped[site(x, 160.67)] > 108 && mapped[site(x, 160.67)] < 122, 'uncontrolled shadow beneath ala')
}
for (const x of [-0.85, 1.15]) assert.equal(mapped[site(x, 162.02)], 128, 'duplicate highlight at donor coordinates')
console.log('PASS', 'independent registration and shadow limits on both nasal wings')
let tested = 0
for (const id of donor) {
  const field = studioBlendRelief(recipe, width, height, (key) => (key === id ? marked : slate))
  const sample = (x, y) => field[site(x, y)]
  for (const y of [154.1, 156.5, 157.85, 159.23, 170.41, 172.78]) {
    for (let x = -6.84; x <= 6.84; x += 0.12) {
      assert.equal(sample(x, y), 128, id + ' transferred hair to ' + x + ', ' + y)
      tested++
    }
  }
  assert.ok(sample(0, 162) === 128, id + ' displaced nasal detail')
  assert.ok(sample(1.37, 161) === 128, id + ' displaced nostril')
  assert.ok(sample(0, 164.19) > 136, id + ' lost exposed detail')
}
console.log('PASS', tested, 'beard and fringe exclusions across three skin sources')
console.log('PASS', wingQuads, 'ordered quads across nose in three expressions')
console.log('PASS', lidSegments, 'open lid samples, joined corners and narrowing under effort')
console.log('PASS', creaseRows, 'ordered forehead samples in three expressions')
console.log(
  'PASS',
  seen.size,
  'assignments, 26 measured and 54 composed heads,',
  digests.size,
  'distinct deterministic skin fields',
)
