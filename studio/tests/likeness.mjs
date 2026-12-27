// Independent calipers on the triangles of the finished head. No hair,
// lighting, skin maps, or barycentric predictions from the fitter. These
// errors quantify correspondence to the chosen landmarks, not likeness.
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import { root } from '../build.mjs'
import { cards } from '../catalog.mjs'
import { readings } from '../fit/readings.mjs'
import { digest } from './mesh.mjs'
import { calipers } from './calipers.mjs'

const archive = process.argv[2]
const { X, head } = calipers(archive)
const measured = [
  ...cards.map((c) => c[4]),
  ...'legionary2 longbow2 falconer2 ironmonk2 halberdier2 villager2'.split(' '),
]
assert.deepEqual(Object.keys(readings).sort(), measured.sort())
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length
const mm = (cm) => Math.round(cm * 1000) / 100
const rms = (xs) => Math.sqrt(avg(xs.map((x) => x * x)))
const all = {}
const summary = {}
const aperture = {}
const nasalSection = {}
// Intersect both rims with a vertical plane through the measured pupil.
// The eyes are strips with constant x from lower to upper lid. Linear
// interpolation between the neighbouring strips samples the actual mesh.
function opening(points, x) {
  const rims = new Map()
  for (const p of points) {
    const span = rims.get(p.x) ?? [Infinity, -Infinity]
    rims.set(p.x, [Math.min(span[0], p.y), Math.max(span[1], p.y)])
  }
  const columns = [...rims].sort(([a], [b]) => a - b)
  const j = columns.findIndex(([u]) => u >= x)
  assert(j > 0 && j < columns.length - 1, 'Pupil outside opening')
  const [a, [lo, hi]] = columns[j - 1],
    [b, [l, h]] = columns[j]
  const t = (x - a) / (b - a)
  return (1 - t) * (hi - lo) + t * (h - l)
}
const fingerprints = new Set()
function triangles(geometry, D) {
  const { position, uv } = geometry.attributes
  const eyes = [[], []],
    skin = [],
    points = []
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i),
      v = uv.getY(i)
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    if (Math.abs(u + 100) < 4) {
      // Register at the original orbital line. Moving the gaze in
      // the eye shader must not change where we measure the skull.
      const j = x > 0 ? 2 : 0,
        unit = archive ? 0 : 1.256 / D.iris
      const du = u + 100 + D.gaze[j] * unit,
        dv = v - 4 * Math.round(v / 4) - D.gaze[j + 1] * unit
      eyes[+(x > 0)].push({ x, y, z, d: du * du + dv * dv })
    }
    if (u >= -260) continue
    points[i] = { x, y, z }
    skin.push(points[i])
  }
  assert(skin.length > 8000)
  const eyeCenter = eyes.map((list) => list.reduce((a, b) => (a.d < b.d ? a : b)))
  const eyeY = avg(eyeCenter.map((q) => q.y)),
    eyeZ = avg(eyeCenter.map((q) => q.z))
  const edge = []
  const arr = geometry.index.array
  for (let i = 0; i < arr.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = points[arr[i + j]],
        b = points[arr[i + ((j + 1) % 3)]]
      if (a && b && a.y < b.y) edge.push([a, b])
    }
  }
  function sample(offset) {
    const y = eyeY + offset
    let width = 0,
      depth = -Infinity
    for (const [p, q] of edge) {
      if (y < p.y || y > q.y) continue
      const w = (y - p.y) / (q.y - p.y)
      width = Math.max(width, Math.abs(p.x + w * (q.x - p.x)))
      depth = Math.max(depth, p.z + w * (q.z - p.z) - eyeZ)
    }
    assert.ok(width > 0 && Number.isFinite(depth), 'Off head at ' + y)
    return { width, depth }
  }
  return { eyes, skin, eyeY, eyeZ, sample }
}

for (const name of measured) {
  const D = readings[name]
  const [cx, apex, , eye, chin, s] = D.frame
  const [cornea, pupil, , , , base] = D.side
  const scale = (s * (chin - eye)) / (base - pupil)
  const height = (v) => (eye - v) * s
  const yTip = D.nose[1],
    yMouth = D.mouth[3]
  for (const [key, n] of Object.entries({
    outline: 15,
    frame: 6,
    gaze: 4,
    side: 6,
    nose: 7,
    mouth: 9,
    contour: 18,
    vault: 5,
    ear: 5,
    shell: 12,
    pinna: D.pinna[4] === undefined ? 4 : 5,
    opening: 6,
    neckband: 5,
    trapezius: 2,
    underjaw: 9,
    orbit: 5,
    nasal: 5,
    alar: 8,
    dorsum: 22,
    labial: 3,
    seal: 7,
    tissue: 8,
  })) {
    assert.equal(D[key].length, n, name + ' ' + key)
    assert(D[key].every(Number.isFinite))
  }
  assert.equal(D.throat.length, 4)
  assert.equal(D.throat[1].length, 9)
  assert.ok(D.throat.flat().every(Number.isFinite), name + ' neck')
  assert.ok((D.pinna[4] ?? 0) >= 0 && (D.pinna[4] ?? 0) <= 1, name + ' pinna thickening')
  assert.ok(apex < eye && eye < yTip && yTip < D.nose[4] && D.nose[4] < yMouth && yMouth < chin)
  for (const [key, length, width] of [
    ['eyes', 2, 8],
    ['nares', 2, 7],
    ['brows', 2, 7],
    ['lids', 2, 14],
    ['glaze', 18, 3],
  ]) {
    assert.equal(D[key].length, length, name + ' ' + key)
    for (const line of D[key]) {
      assert.equal(line.length, width)
      assert.ok(line.every(Number.isFinite), name + ' ' + key)
    }
  }
  assert.ok(D.alar[0] < D.alar[2] && D.alar[2] < D.alar[4] && D.alar[4] < D.alar[6], name + ' alar span')
  assert.ok(D.shell[1] < D.shell[3] && D.shell[3] < D.shell[5], name + ' posterior helix')
  assert.ok(D.shell[1] < D.shell[9] && D.shell[9] < D.shell[7] && D.shell[7] < D.shell[5], name + ' tragus')
  assert.ok(D.shell[11] > 0 && D.shell[10] < D.shell[6])
  assert.ok(D.iris > 0 && Number.isInteger(D.limbus) && D.limbus >= 0 && D.limbus <= 0xffffff)
  for (const pair of D.lids) for (let i = 0; i < 7; i++) assert.ok(pair[i] < pair[i + 7], name + ' closed lid ' + i)
  assert.ok(D.collar.slice(0, 3).every(Number.isFinite))
  assert.ok(['service', 'crew', 'gather', 'wrap', 'split', 'stand', 'raw'].includes(D.collar[3]))
  assert.ok(D.collar[0] > D.frame[4] && D.opening[0] > 0)
  if (D.crop) {
    assert.equal(D.crop.edge.length, 8)
    for (const [width, y, z, upper] of D.crop.edge) {
      assert.ok(y > upper && width >= 0 && z > 560 && z < 1120, name + ' beard boundary')
    }
  }
  const cast = head(name)
  const key = digest(cast, name)
  assert(!fingerprints.has(key), name + ' repeats clay')
  fingerprints.add(key)
  const { eyes, skin, sample, eyeY } = triangles(cast, D)
  if (!archive) {
    const other = triangles(head(name, false), D)
    assert.deepEqual(other.skin, skin, name + ' changed sculpture under colour')
  }
  if (!archive) {
    aperture[name] = D.eyes.map((E, i) => {
      const actual = opening(eyes[i], (E[2] - cx) * s)
      const reference = (E[7] - E[6]) * s
      assert(actual > 0 && reference > 0, name + ' closed aperture')
      return { targetMm: mm(reference), measuredMm: mm(actual), errorMm: mm(actual - reference) }
    })
  }
  const corners = []
  for (let i = 0; i < 2; i++) {
    const E = D.eyes[i]
    eyes[i].sort((a, b) => Math.abs(a.x) - Math.abs(b.x))
    for (const [q, j] of [
      [eyes[i][0], 0],
      [eyes[i].at(-1), 4],
    ]) {
      corners.push(q.x - (E[j] - cx) * s, q.y - eyeY - height(E[j + 1]))
    }
  }
  const arc = [0.14, 0.25, 0.4, 0.56, 0.74, 0.9, 1, 1.17, 1.34, 1.55]
  const chinY = Math.min(...skin.map((q) => q.y)) - eyeY
  const crownY = Math.max(...skin.map((q) => q.y)) - eyeY
  const vertical = [chinY - height(chin), crownY - height(apex)]
  // Compare half widths at equal fractions of the two vertical spans.
  const widths = arc.map((u, i) => sample((u - 1) * (u <= 1 ? -chinY : crownY)).width - D.outline[i + 2] * s)
  const high = (D.brows[0][3] + D.brows[1][3]) / 2
  const points = [
    [0.5 * (eye + apex), 2],
    [high, 4],
    [eye, 5],
    [eye + (yTip - eye) / 3, 6],
    [yTip, 8],
    [(D.mouth[6] + yMouth) * 0.5, 12],
    [(D.mouth[7] + yMouth) * 0.5, 14],
    [chin + 0.432 * (D.mouth[7] - chin), 16],
  ]
  const profile = points.map(
    ([v, i]) =>
      sample(height(v) * (v > eye ? chinY / height(chin) : crownY / height(apex))).depth -
      (D.contour[i] - cornea) * scale,
  )
  const calipers = { corners, vertical, widths, profile }
  // Profile from 14 mm above the tip to 1.5 mm above the subnasale.
  // Avoid the last transition into hair and the soft upper lip.
  if (!archive) {
    nasalSection[name] = D.dorsum.flatMap((v, j) => {
      const down = 0.2 * j - 1.8
      if (down < -1.401 || down > (D.nose[4] - yTip) * s - 0.15) return []
      const depth = sample(height(yTip) - down).depth
      return [mm(depth - (D.contour[8] - cornea) * scale + v * 0.1)]
    })
  }
  all[name] = {}
  for (const [group, errors] of Object.entries(calipers)) {
    all[name][group] = errors.map(mm)
    ;(summary[group] ??= []).push(...errors)
  }
  all[name].rms = mm(rms(Object.values(calipers).flat()))
}
assert.deepEqual(X('knFaults'), [])
const sizes = Object.fromEntries(Object.entries(summary).map(([k, v]) => [k, mm(rms(v))]))
const report = {
  sitters: measured.length,
  distances: Object.values(summary).flat().length,
  rmsMm: sizes,
  pooledRmsMm: mm(rms(Object.values(summary).flat())),
  ...(!archive ? { aperture, nasalSection } : {}),
  all,
}
fs.mkdirSync(path.join(root, 'out/logs'), { recursive: true })
fs.writeFileSync(
  path.join(root, 'out/logs', archive ? 'likeness-before.json' : 'likeness.json'),
  JSON.stringify(report, null, 2) + '\n',
)
console.log(
  'Measured',
  report.sitters,
  'clay heads,',
  report.distances,
  'distances (mm RMS)',
  sizes,
  report.pooledRmsMm,
)
if (!archive) {
  assert.ok(sizes.corners < 1.1 && sizes.vertical < 1 && sizes.widths < 1 && sizes.profile < 3)
  const errors = Object.values(aperture)
    .flat()
    .map((x) => x.errorMm)
  const max = Math.max(...errors.map(Math.abs))
  console.log('Lid openings at', errors.length, 'pupils (mm)', { rms: +rms(errors).toFixed(2), max })
  assert.equal(errors.length, 2 * measured.length)
  assert(rms(errors) < 0.35 && max < 0.75, 'Lids across pupil line')
  const shape = Object.values(nasalSection).flat()
  const worst = Math.max(...shape.map(Math.abs))
  console.log('Nasal profiles at', shape.length, 'stations (mm)', { rms: +rms(shape).toFixed(2), max: worst })
  assert(shape.length >= 360 && rms(shape) < 0.84 && worst < 4, 'Nasal section drift')
  console.log('PASS same facial vertices in colour and clay')
}
