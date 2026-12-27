// Assemble the actual loose meshes with their shared pen cache alive.
// Verify material boundaries and compare the red, green and blue channels
// with the assigned sitter in linear light, before shader weathering.
import assert from 'node:assert/strict'
import path from 'node:path'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { candidate } from '../build.mjs'
import { cards, variations } from '../catalog.mjs'
import { hash, studioActor } from './mesh.mjs'

const { X } = openGame(path.join(candidate, 'out/eras-src'))
const loose = X('knLoosen'),
  actor = studioActor(X),
  plate = X('studioPlate')
const tone = X('(d)=>knCol(studioReadings[studioPlate(d)].paint[0])')
const mat = X('knMat.skin'),
  faults = X('knFaults')
const sig = (array) => hash().update(array).digest('hex')
const shared = new Map()
const tints = new Set()
let exposed = 0,
  vertices = 0,
  total = 0,
  untouched = 0,
  worst = 0
X('Object.assign(studioCut,{on:true,portrait:true,effort:0,study:false,uncover:false})')
for (const [home, label, first, army, kind] of cards) {
  let k = 0
  for (const seed of [first, ...variations[kind]]) {
    const { unit, d } = actor(home, kind, army, seed)
    const key = kind + (k ? k + 1 : '')
    assert.equal(plate(d), key)
    loose(unit, army)
    const paint = tone(d)
    let skin = 0
    for (const m of d.loose) {
      if (!/^(body|bare|worker)\//.test(m.name)) continue
      const src = m.knSrc.attributes
      const C = src.color.array,
        K = src.skin.array,
        tint = m.geometry.attributes.color.array
      assert.notEqual(tint, C)
      assert.notEqual(tint.buffer, C.buffer)
      if (!shared.has(C)) shared.set(C, sig(C))
      let changed = 0,
        count = 0
      const sum = [0, 0, 0]
      for (let i = 0; i < C.length; i += 4) {
        const bare = K[i + 3] % 32 === mat && !C[i + 3]
        if (tint[i + 3] !== C[i + 3]) assert.fail(key + ' changed dye')
        if (!bare) {
          untouched++
          if (C[i] !== tint[i] || C[i + 1] !== tint[i + 1] || C[i + 2] !== tint[i + 2])
            assert.fail(key + ' tinted equipment')
          continue
        }
        count++
        for (let j = 0; j < 3; j++) {
          if (C[i + j] !== tint[i + j]) changed++
          sum[j] += 1.6 * (tint[i + j] / 255) ** 2
        }
      }
      if (count) {
        assert.ok(changed > count, key + ' unchanged ' + m.name)
        const delta = Math.max(...[1, 2].map((j) => Math.abs(Math.log((sum[j] * paint[0]) / (sum[0] * paint[j])))))
        worst = Math.max(worst, delta)
        assert.ok(delta < 0.25, key + ' colour mismatch ' + delta)
        tints.add(sig(tint))
        skin += count
      }
    }
    if (kind === 'berserker') {
      // The painted upper arm and the elbows must remain under the rings.
      const body = d.loose.find((m) => m.name.startsWith('body/')).knSrc.attributes
      for (const b of [5, 8]) {
        const [sx, sy, sz] = X('knJoint')[b]
        const [ex, ey] = X('knJoint')[b + 1]
        const dx = ex - sx,
          dy = ey - sy,
          length = Math.hypot(dx, dy)
        // Check six complete cross sections beneath the fittings. The
        // coverage test is independent of the number of triangles.
        const rings = Array.from({ length: 6 }, () => new Set())
        for (let j = 0; j < body.skin.count; j++) {
          if (body.skin.getX(j) !== b || body.skin.getW(j) % 32 !== mat || body.color.getW(j) !== 0) continue
          const x = body.position.getX(j) - sx,
            y = body.position.getY(j) - sy,
            z = body.position.getZ(j) - sz
          const u = (x * dx + y * dy) / (length * length),
            v = (y * dx - x * dy) / length
          const ring = Math.floor((u - 0.341) / 0.092)
          if (!rings[ring]) continue
          const r = Math.hypot(v, z)
          assert.ok(r > 3.34 && r < 7.13, key + ' arm radius ' + r)
          rings[ring].add(Math.floor(8 + (4 * Math.atan2(v, z)) / Math.PI) % 8)
        }
        for (const [i, bins] of rings.entries())
          assert.equal(bins.size, 8, key + ' incomplete upper arm ' + b + ' section ' + i)
      }
    }
    if (skin) exposed++
    vertices += skin
    total++
    k++
  }
}
for (const [array, key] of shared) assert.equal(sig(array), key, 'a later inspection recoloured a shared piece')
assert.equal(total, 80)
assert.ok(exposed >= 44)
assert.ok(tints.size >= 44)
assert.deepEqual(faults, [])
console.log('PASS', {
  total,
  exposed,
  distinct: tints.size,
  vertices,
  untouched,
  shared: shared.size,
  worstLogRatio: +worst.toFixed(3),
})
