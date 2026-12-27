// Test attachment after the final height mapping. The cutter anchors
// to triangles in the rest frame. Intersect the finished skin again
// here, independently, using the centre between the two strip edges.
import assert from 'node:assert/strict'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { skinProbe } from './surface.mjs'
let count = 0,
  total = 0,
  high = -Infinity,
  low = Infinity
for (const [id, D] of Object.entries({ ...readings, ...variants().faces })) {
  if (!D.moustache) continue
  assert.equal(D.comb.length, 8)
  assert.ok(D.comb.every(Number.isFinite))
  for (const effort of [0, 1]) {
    const { at, P, U } = skinProbe(id, { groom: true, effort })
    let contacts = 0,
      lost = 0,
      inside = 0,
      up = 0,
      peak = 0,
      tip = 0
    const origin = (i) => [0, 1, 2].map((j) => (P[3 * i + j] + P[3 * i + 3 + j]) * 0.5)
    for (let i = 0; i < U.length / 2; i++) {
      if (U[2 * i] !== 83 || U[2 * i + 1] !== 0 || Math.abs(U[2 * i + 2] - 83.031) > 0.0001) continue
      const [x, y, z] = origin(i)
      const delta = 10 * (z - at(x, y))
      const t = origin(i + 14)
      if (t[1] > y) up++
      if (!Number.isFinite(delta)) lost++
      else {
        high = Math.max(high, delta)
        low = Math.min(low, delta)
        assert.ok(delta < -0.28 && delta > -0.872, id + ' detached or buried root at ' + x + ', ' + y)
      }
      let lift = -Infinity
      for (let q = 0; q < 8; q++) {
        const [a, b, c] = origin(i + 2 * q)
        assert.ok(Number.isFinite(a + b + c), id + ' non-finite fibre')
        const u = at(a, b)
        if (Number.isFinite(u)) lift = Math.max(lift, 10 * (c - u))
        const C =
          D.eyeZ + ((D.contour[13] - D.side[0]) * D.frame[5] * (D.frame[4] - D.frame[3])) / (D.side[5] - D.side[1])
        if (Math.abs(a) < 1.65) tip = Math.max(tip, (c - C) * 10)
      }
      if (lift <= 0) inside++
      peak = Math.max(peak, lift)
      contacts++
      i += 15
    }
    assert.ok(contacts >= 160 && contacts <= 750, id + ' strip count ' + contacts)
    assert.equal(lost, 0, id + ' roots off skin')
    assert.equal(inside, 0, id + ' hairs hidden from root to end')
    assert.ok(up < 0.059 * contacts, id + ' reversed guides')
    assert.ok(peak < 33 && tip > 1.7 && tip < 23, id + ' excessive or missing volume ' + [peak, tip])
    count++
    total += contacts
  }
}
assert.equal(count, 60)
console.log(
  'PASS',
  total,
  'moustache roots on',
  count,
  'posed heads, embedded',
  (-high).toFixed(2),
  'to',
  (-low).toFixed(2),
  'mm, all tips or arcs visible above the skin',
)
