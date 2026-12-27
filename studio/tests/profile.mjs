// Evaluate the bare head at every visible source scanline. Use the
// side-view camera of the review plates, not an artist's list of depths.
// The fitted rows are included. This measures fit, not recognition.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { root } from '../build.mjs'
import { gates } from '../fit/gates.mjs'
import { trace, bridgeStations } from '../fit/profile.mjs'
import { readings } from '../fit/readings.mjs'
import { calipers } from './calipers.mjs'

const archive = process.argv[2]
const { X, head } = calipers(archive)
// Project each bare triangle through the same narrow lens as the
// turntable. For every row retain the rightmost edge on the head.
function project(geo, D, scan) {
  const { position, uv } = geo.attributes
  const G = gates(D)[2]
  const range = G.height / (2 * Math.tan((Math.PI * G.fov) / 360))
  const factor = ((2240 / 3) * scan.unit) / G.height
  const [eyeX, eyeY] = D.side
  const x0 = (840 - eyeX) * scan.unit,
    y0 = (1120 / 3 - eyeY) * scan.unit
  const xy = []
  for (let i = 0; i < position.count; i++) {
    if (uv.getX(i) > -260) continue
    const scale = (factor * range) / (range + position.getX(i))
    const x = x0 + (position.getZ(i) - 1 - G.offset) * scale
    const y = y0 - (position.getY(i) - 164.2 - G.pan) * scale
    xy[i] = [x, y]
  }
  const { rows, pixel } = scan
  const right = new Float64Array(rows.length).fill(-Infinity)
  const index = geo.index.array
  for (let i = 0; i < index.length; i += 3) {
    for (let j = 0; j < 3; j++) {
      const a = xy[index[i + j]],
        b = xy[index[i + ((j + 1) % 3)]]
      if (!a || !b || a[1] >= b[1]) continue
      const start = Math.max(0, Math.ceil((a[1] - rows[0].down) / pixel))
      const end = Math.min(rows.length, Math.ceil((b[1] - rows[0].down) / pixel))
      const slope = (b[0] - a[0]) / (b[1] - a[1])
      for (let l = start; l < end; l++) {
        right[l] = Math.max(right[l], a[0] + (rows[l].down - a[1]) * slope)
      }
    }
  }
  return right
}
const round = (n) => +n.toFixed(3)
function stats(errors) {
  const list = errors.map(Math.abs).sort((a, b) => a - b)
  const n = list.length
  assert.ok(n && list.every(Number.isFinite))
  return {
    n,
    median: round(list[n >> 1]),
    p90: round(list[Math.floor(n * 0.9)]),
    peak: round(list.at(-1)),
    rms: round(Math.sqrt(list.reduce((v, x) => v + x * x, 0) / n)),
    bias: round(errors.reduce((a, b) => a + b) / n),
  }
}
const points = {},
  summary = {},
  regions = { all: [], radix: [], forehead: [], nose: [], lower: [] }
for (const [name, D] of Object.entries(readings)) {
  const scan = trace(name, D)
  const right = project(head(name), D, scan)
  const base = (D.side[3] - D.side[1]) * scan.unit
  points[name] = []
  const bridge = []
  for (const [i, { down, depth }] of scan.rows.entries()) {
    if (down < -25) continue
    const d = right[i] - depth
    assert.ok(Number.isFinite(d), name + ' missing surface at ' + down)
    points[name].push([round(down), round(depth), round(right[i]), round(d)])
    const part = down < -10 ? 'forehead' : down < 20 ? 'radix' : down < base ? 'nose' : 'lower'
    regions[part].push(d)
    if (part === 'radix') bridge.push(d)
    regions.all.push(d)
  }
  summary[name] = { full: stats(points[name].map((p) => p[3])), radix: stats(bridge) }
  if (!archive)
    assert.deepEqual(
      { contour: D.contour.slice(4, 8), radix: D.radix },
      bridgeStations(name, D, scan),
      name + ' stale profile readings',
    )
}
assert.deepEqual(X('knFaults'), [])
const metrics = Object.fromEntries(Object.entries(regions).map(([k, list]) => [k, stats(list)]))
const logs = path.join(root, 'out/logs')
fs.mkdirSync(logs, { recursive: true })
fs.writeFileSync(
  path.join(logs, archive ? 'profile-before.json' : 'profile.json'),
  JSON.stringify({ metrics, summary, points }) + '\n',
)
console.log('Clay outlines in mm,', Object.keys(summary).length, 'profiles', metrics)
if (!archive) {
  assert.equal(Object.keys(summary).length, 26)
  assert.equal(metrics.all.n, 8687)
  assert.equal(metrics.radix.n, 2179)
  assert.ok(metrics.all.rms < 1.25 && metrics.all.p90 < 1.93, 'Whole profile changed')
  assert.ok(metrics.radix.rms < 0.5 && metrics.radix.p90 < 0.7, 'Nasal root changed')
  assert.ok(metrics.forehead.rms < 0.76 && metrics.nose.rms < 0.71, 'Bridge junction changed')
  for (const [id, record] of Object.entries(summary)) assert.ok(record.radix.rms < 1, id + ' nasal root')
  console.log('PASS projected clay meshes against paired side views')
}
