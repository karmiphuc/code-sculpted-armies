// Exercise the assembled scalp and the actual fibre atlas separately.
// A repeated border should look like an ordinary row or column in the tile.
import assert from 'node:assert/strict'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import { readings } from '../fit/readings.mjs'
import { variants } from '../fit/variants.mjs'
import { fibres } from '../fit/growth.mjs'
const { X } = openGame(path.join(candidate, 'out/eras-src'))
const section = X('d=>studioHairline(studioFromLife({}, {}, d),.73)')
const W = 512,
  field = fibres()
assert.deepEqual(field, fibres())
assert.equal(field.length, W * W * 4)
for (let k = 0; k < 4; k++) {
  let sq = 0,
    avg = 0
  for (let i = k; i < field.length; i += 4) {
    avg += field[i]
    sq += field[i] ** 2
  }
  const sd = Math.sqrt(sq / (W * W) - (avg / (W * W)) ** 2)
  assert.ok(sd > 31 && sd < 61, 'Lost strand contrast on chart ' + k)
  for (const axis of [1, W]) {
    let across = 0,
      inside = 0
    for (let y = 0; y < W; y++)
      for (let x = 0; x < W; x++) {
        const i = axis === 1 ? y * W + x : x * W + y
        const prev = x ? i - axis : i + axis * (W - 1)
        const diff = Math.abs(field[4 * prev + k] - field[4 * i + k])
        if (x === 0) across += diff
        else inside += diff
      }
    assert.ok(across * (W - 1) < 1.8 * inside, 'Material seam on chart ' + k + ' axis ' + axis)
  }
}
console.log('PASS four deterministic periodic strand patterns')
let samples = 0,
  total = 0
for (const [key, d] of Object.entries({ ...readings, ...variants().faces })) {
  if (!d.groom) continue
  const { line, high, depthAt, aMin, roots, chart } = section(d)
  for (let j = 0; j <= 320; j++) {
    const a = (j > 160 ? -1 : 1) * (aMin + (Math.PI - aMin) * ((j % 161) / 160))
    const lo = line(a),
      hi = high(a)
    // A combed bank can close to a point. All interior samples must
    // have a finite distance and agree at the wrap behind the skull.
    if (lo <= hi) continue
    for (let l = 0; l <= 20; l++) {
      const t = l / 20,
        h = hi + t * (lo - hi)
      const distance = depthAt(a, h, lo, hi)
      assert.ok(Number.isFinite(distance) && distance >= -1e-7, key + ' negative coverage')
      assert.ok(distance <= 9.71 * (lo - h) + 1e-7, key + ' outside margin')
      assert.ok(Math.abs(distance - depthAt(a + 2 * Math.PI, h, lo, hi)) < 1e-5, key + ' scalp seam')
      const { u, v } = chart(a, h, {})
      if (['coil', 'curl'].includes(d.groom.form)) {
        assert.ok(
          u > 133 && u < 189 && v < 97 && (d.groom.form === 'coil' ? v > 32 : v < 32),
          key + ' crossed a hair chart',
        )
      } else assert.ok(d.groom.fade ? u > 248 && u < 290 : u > 290 && u < 335, key + ' hair chart')
      const density = roots(a, 156 + 23 * t)
      assert.ok(density >= 0 && density <= 1, key + ' invalid pigment')
      samples++
    }
  }
  total++
}
console.log('PASS', samples, 'scalp samples on', total, 'haircuts')

// Exercise the same pen and guides used by a portrait. A zero span in
// the curve parameter can still emit valid indices and finite vertices.
// Require every tapered strip to follow the measured path end to end.
const waves = X(`d=>{
  const p=new KnPen()
  const F=studioFromLife({}, {}, d)
  studioSideWaves(p,F,d.groom,knRand(3249),()=>[1,1,1],studioWaveDepth(p,0))
  return p
}`)
let strandCount = 0
for (const [key, d] of Object.entries({ ...readings, ...variants().faces })) {
  if (!d.groom?.waves) continue
  const { P, G, U } = waves(d)
  assert.ok(G.length, key + ' missing waves')
  for (let root = 0; root < G.length;) {
    let end = root + 1
    while (end < G.length && G[end] === G[root]) end++
    const stride = U[2 * root] > 100 ? 3 : 2
    const points = (end - root) / stride
    assert.ok(Number.isInteger(points) && points > 4, key + ' invalid strip')
    let total = 0,
      span = 0
    const pt = (i) => [0, 1, 2].map((c) => 0.5 * (P[3 * i + c] + P[3 * (i + stride - 1) + c]))
    const delta = (u, v) => Math.hypot(...u.map((q, c) => q - v[c]))
    const first = pt(root)
    for (let i = root + stride; i < end; i += stride) {
      total += delta(pt(i - stride), pt(i))
      span = Math.max(span, delta(first, pt(i)))
    }
    assert.ok(span > 2.37 && total < 44, key + ' invalid wave ' + span + ' / ' + total)
    strandCount++
    root = end
  }
}
assert.ok(strandCount > 2000)
console.log('PASS', strandCount, 'long hair strips traced from root to tip')
