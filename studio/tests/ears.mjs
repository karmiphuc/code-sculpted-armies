// Front-view calipers on the finished triangle edges. The contour
// comes from both plate margins, from the upper helix to the lobe.
// Hair and shadow hide eight of 364 stations. Skip those in the fit.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { root } from '../build.mjs'
import { readings } from '../fit/readings.mjs'
import { gates } from '../fit/gates.mjs'
import { calipers } from './calipers.mjs'

const archived = process.argv[2]
const { X, head } = calipers(archived)
const stations = [0.09, 0.223, 0.38, 0.54, 0.692, 0.821, 0.914]
const rows = []
for (const [key, D] of Object.entries(readings)) {
  const geo = head(key)
  const { position, uv } = geo.attributes
  const G = gates(D)[0]
  const range = G.height / (2 * Math.tan((G.fov * Math.PI) / 360))
  const [cx, , , , , unit] = D.frame
  const [top, bottom] = D.ear
  const levels = stations.map((t) => top + t * (bottom - top))
  const edge = [stations.map(() => 0), stations.map(() => 0)]
  const xy = []
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i)
    if (u < 70 || u > 83) continue
    const scale = ((2240 / 3 / G.height) * range) / (range + 1 - position.getZ(i))
    const x = (280 - cx + (position.getX(i) - G.offset) * scale) * unit * 10
    const y = 1120 / 3 - (position.getY(i) - 164.2 - G.pan) * scale
    assert.ok(Number.isFinite(x + y), key + ' nonfinite ear')
    xy[i] = [x, y]
  }
  const ix = geo.index.array
  let faces = 0
  for (let m = 0; m < ix.length; m += 3) {
    const a = ix[m],
      b = ix[m + 1],
      c = ix[m + 2]
    if (!xy[a] || !xy[b] || !xy[c]) continue
    faces++
    for (let j = 0; j < 3; j++) {
      const [ax, ay] = xy[ix[m + j]],
        [bx, by] = xy[ix[m + ((j + 1) % 3)]]
      if (ay >= by) continue
      const rim = edge[+(ax > 0)]
      for (let n = 0; n < levels.length; n++) {
        const h = (levels[n] - ay) / (by - ay)
        if (h >= 0 && h <= 1) rim[n] = Math.max(rim[n], Math.abs(ax + h * (bx - ax)))
      }
    }
  }
  assert.ok(faces > 9000, key + ' missing cartilage')
  for (const [side, targets] of D.earEdge.entries())
    for (const [i, mm] of targets.entries()) {
      if (mm === null) continue
      const measured = edge[side][i]
      const delta = measured - mm
      assert.ok(measured > 50 && measured < 130, key + ' invalid rim width')
      rows.push({
        key,
        side,
        height: stations[i],
        target: mm,
        measured: +measured.toFixed(3),
        delta: +delta.toFixed(3),
      })
    }
}
const sorted = rows.map((p) => Math.abs(p.delta)).sort((x, y) => x - y)
const summary = {
  measurements: sorted.length,
  rmsMm: +(Math.hypot(...sorted) / Math.sqrt(sorted.length)).toFixed(3),
  p90Mm: sorted[Math.floor(0.9 * sorted.length)],
  maxMm: sorted.at(-1),
}
console.log(summary)
const logs = path.join(root, 'out/logs')
fs.mkdirSync(logs, { recursive: true })
fs.writeFileSync(path.join(logs, archived ? 'ears-before.json' : 'ears.json'), JSON.stringify({ summary, rows }) + '\n')
assert.deepEqual(X('knFaults'), [])
assert.equal(sorted.length, 356)
if (!archived) {
  assert.ok(summary.rmsMm < 0.45 && summary.maxMm < 1.42, 'Ear margin moved')
  console.log('PASS ear margins on both sides of 26 clay heads')
}

// Variants inherit a measured ear but have a new skull. Verify both roots
// on every wearer, including their final deformation into world scale.
if (!archived) {
  const describe = X(`plate=>{
 const p=new KnPen(2)
 Object.assign(studioCut,{on:true,bind:false,portrait:true,effort:0,study:true,uncover:true})
 p.studioFace={plate,sitter:11}
 studioHead(p,{skin:0xb59a84,hair:0x614982,style:0})
 return {P:p.P,I:p.I,U:p.U}
}`)
  const keys = Object.keys(X('studioReadings'))
  assert.equal(keys.length, 80)
  const insets = []
  for (const key of keys) {
    const { P, I, U } = describe(key)
    const anchors = [[], []]
    for (let j = 0; j < U.length; j += 2) if (U[j] > 70 && U[j] < 83) anchors[+(P[(3 * j) / 2] > 0)].push(j / 2)
    assert.ok(
      anchors.every((side) => side.length === 67 * 38),
      key + ' missing ear rings',
    )
    // The last ring turns back into the head. Leave out the shared seam vertex.
    const roots = anchors.map((a) => a.slice(-67, -1).map((i) => [P[3 * i], P[3 * i + 1], P[3 * i + 2], 0])).flat()
    for (let i = 0; i < I.length; i += 3) {
      const a = I[i],
        b = I[i + 1],
        c = I[i + 2]
      if (U[a * 2] > -260 || U[b * 2] > -260 || U[c * 2] > -260) continue
      const x = P[3 * a],
        y = P[3 * a + 1],
        z = P[3 * a + 2]
      if (Math.abs(x) < 2 || z > 5 || z < -12 || y > 170 || y < 149) continue
      const y1 = P[3 * b + 1],
        z1 = P[3 * b + 2],
        y2 = P[3 * c + 1],
        z2 = P[3 * c + 2]
      const low = Math.min(y, y1, y2),
        high = Math.max(y, y1, y2)
      const rear = Math.min(z, z1, z2),
        fore = Math.max(z, z1, z2)
      const d = (y1 - y) * (z2 - z) - (y2 - y) * (z1 - z)
      if (Math.abs(d) < 1e-10) continue
      // Intersect each lateral ray with the actual skin triangles.
      for (const point of roots) {
        if (x * point[0] <= 0 || point[1] < low || point[1] > high || point[2] < rear || point[2] > fore) continue
        const u = ((point[1] - y) * (z2 - z) - (point[2] - z) * (y2 - y)) / d,
          v = ((y1 - y) * (point[2] - z) - (z1 - z) * (point[1] - y)) / d
        if (u >= -1e-6 && v >= -1e-6 && u + v <= 1.000001)
          point[3] = Math.max(point[3], Math.abs(x + (P[3 * b] - x) * u + (P[3 * c] - x) * v))
      }
    }
    for (const [x, , , surface] of roots) {
      const mm = 10 * (surface - Math.abs(x))
      assert.ok(mm > 0.5 && mm < 10, key + ' exposed or over-deep attachment, ' + mm + ' mm')
      insets.push(mm)
    }
  }
  assert.equal(insets.length, 80 * 2 * 66)
  console.log(
    'PASS',
    insets.length,
    'ear roots under skin, range',
    Math.min(...insets).toFixed(2),
    'to',
    Math.max(...insets).toFixed(2),
    'mm',
  )
}
