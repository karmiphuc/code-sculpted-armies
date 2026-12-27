// The visible midline can switch from one lobe to another. Probe a
// narrow strip across the real triangle surface in the same plane as
// the side image. These are construction checks on the fitted views.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../build.mjs'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { studioSkullSections } from '../fit/section.mjs'
import { skinProbe } from './surface.mjs'

const projected = []
const discrepancies = {}
const shapes = new Set()
const measured = new Set()
const fractions = [0.125, 0.25, 0.5, 0.75, 1, 1.32, 1.66]
const rms = (a) => Math.sqrt(a.reduce((s, d) => s + d * d, 0) / a.length)
const rounded = (d) => +d.toFixed(3)
for (const [id, D] of Object.entries({ ...readings, ...variants().faces })) {
  for (const [key, n] of [
    ['vermilion', 14],
    ['oralSide', 15],
    ['dental', 4],
    ['seal', 7],
  ]) {
    assert.equal(D[key].length, n, id + ' ' + key)
    assert.ok(D[key].every(Number.isFinite), id + ' ' + key)
  }
  assert.ok(D.vermilion.every((q) => q > 0 && q < 22) && D.dental[1] > 1, id + ' upper and lower borders')
  if (!readings[id]) continue
  measured.add(D.vermilion.join(','))
  const { at } = skinProbe(id)
  const F = studioSkullSections(D)
  const [left, , centre, line, right, , upper, lower] = D.mouth
  const s = D.frame[5]
  const x = F.toX(centre),
    y = F.rise(157.78),
    z = F.C[13]
  const height = (plateY) => y + (line - plateY) * s
  const depth = (u, v) => 10 * (at(u, v) - z)
  const contour = [depth(F.toX((left + right) / 2), height(line + D.seal[3]))]
  for (const end of [upper, lower])
    for (const q of fractions) {
      const v = height(line + (end - line) * q)
      let peak = -Infinity
      for (let i = -13; i <= 13; i++) peak = Math.max(peak, depth(x + i * 0.074, v))
      contour.push(peak)
    }
  shapes.add(contour.map((v) => Math.round(v * 2)).join(','))
  const errors = contour.map((v, i) => v - D.oralSide[i])
  assert.ok(errors.every(Number.isFinite), id + ' missing tessellation at lips')
  assert.ok(
    Math.max(...errors.map(Math.abs)) < 2.37 && rms(errors) < 1.05,
    id + ' profile slipped ' + errors.map(rounded),
  )
  discrepancies[id] = errors.map(rounded)
  projected.push(...errors)
}
const summary = {
  count: projected.length,
  rmsMm: rounded(rms(projected)),
  peakMm: rounded(Math.max(...projected.map(Math.abs))),
}
assert.equal(shapes.size, 26)
assert.equal(measured.size, 26)
assert.equal(projected.length, 390)
assert.ok(summary.rmsMm < 0.52)
const dir = path.join(root, 'out/logs')
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(path.join(dir, 'mouth.json'), JSON.stringify({ ...summary, errorsMm: discrepancies }, null, 2) + '\n')
console.log(
  'PASS',
  shapes.size,
  'lip profiles,',
  summary.count,
  'stations, RMS',
  summary.rmsMm,
  'mm, peak',
  summary.peakMm,
  'mm',
)
