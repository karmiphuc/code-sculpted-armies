import assert from 'node:assert/strict'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { studioSkullSections, studioSection } from '../fit/section.mjs'
import { skinProbe } from './surface.mjs'

let faces = 0,
  tests = 0,
  turned = 0,
  min = Infinity
const errors = []
const lights = []
for (const [id, D] of Object.entries({ ...readings, ...variants().faces })) {
  for (const [field, n] of [
    ['ridge', 5],
    ['trough', 10],
    ['folds', 8],
  ]) {
    assert.equal(D[field].length, n, id + ' ' + field)
    assert.ok(D[field].every(Number.isFinite), id + ' ' + field)
  }
  assert.ok(D.trough.every((n) => n > 0) && D.folds.slice(0, 7).every((n) => n > 0), id + ' relief')
  for (const [effort, portrait] of [
    [0, true],
    [1, true],
    [0, false],
  ]) {
    const shade = !!readings[id] && portrait && !effort
    const check = skinProbe(id, { effort, portrait, shade })
    faces += check.faces
    tests++
    min = Math.min(min, check.minimum)
    turned += check.turned
    assert.equal(check.turned, 0, id + ' reversed skin faces at effort ' + effort + ' portrait ' + portrait)
    assert.ok(check.faces > (portrait ? 11500 : 1000), id + ' lost skin patch')
    if (!shade) continue
    lights.push([check.low, check.high, check.contact / check.samples])
    const F = studioSkullSections(D)
    for (const [i, h, m, z, o, end] of D.brows) {
      const curve = studioSection([0, (m - i) / (o - i), 1], [h, z, end])
      // The inside and tail stations intentionally melt into the nose
      // and temple. Test the three central stations on each brow.
      for (const j of [1, 2, 3]) {
        const t = j / 4
        const pos = F.toX(i + (o - i) * t)
        const y = F.rise(F.raw(curve(t)))
        const dz = 10 * (check.at(pos, y) - F.cornealZ) - D.ridge[j]
        errors.push(dz)
        assert.ok(Number.isFinite(dz) && Math.abs(dz) < 1.1, id + ' ridge ' + j + ' drifted by ' + dz + ' mm')
      }
    }
  }
}
const rms = Math.sqrt(errors.reduce((s, d) => s + d * d, 0) / errors.length)
const peak = Math.max(...errors.map(Math.abs))
assert.equal(tests, 240)
assert.equal(errors.length, 156)
assert.ok(rms < 0.45)
assert.equal(lights.length, 26)
for (const [dark, lit, fraction] of lights) {
  assert.ok(dark > 0.1 && dark < 0.432 && lit > 0.983 && lit <= 1, 'missing horizon or out-of-range shade')
  assert.ok(fraction > 0.11 && fraction < 0.545, 'flat or saturated cheek and nose')
}
assert.ok(min > 0.036, 'surface turned edge on')
console.log(
  'PASS',
  tests,
  'heads,',
  turned,
  'inverted of',
  faces,
  'front-facing triangles,',
  lights.length,
  'light fields,',
  errors.length,
  'brow depths, RMS',
  rms.toFixed(3),
  'mm, peak',
  peak.toFixed(3),
  'mm',
)
