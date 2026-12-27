// Geometry, shared-state and appearance regression tests. Same seeds, real
// kit cutters, original packed vertex buffers, no screenshots or mock renderer.
import assert from 'node:assert/strict'
import { hash, digest } from './mesh.mjs'
import fs from 'node:fs'
import path from 'node:path'
import { bundle } from '../../skills/code-sculpted-armies/kit/eras/tools/bundle.mjs'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { cards } from '../catalog.mjs'
import { source, candidate, root, replaceOnce } from '../build.mjs'

const levels = [0, 1, 3, 2]
const report = path.join(root, 'out/logs')
fs.mkdirSync(report, { recursive: true })
const scale = 1 / Math.tan((18 * Math.PI) / 360)
function evaluate(dir, study) {
  const { X, G } = openGame(dir)
  const cut = X('knCut'),
    units = [],
    cache = new Map()
  const lens = () => X('new bs(18,1,2,1500).projectionMatrix.elements[5]')
  assert.equal(lens(), scale)
  assert.equal(X('typeof dyed'), 'undefined')
  const ksort = cards.slice().sort(([a], [b]) => +(a === 'Service') - +(b === 'Service'))
  for (const [realm, label, seed, , kind] of ksort) {
    const modern = realm === 'Service'
    if (modern) X('rsLook="mix";rsRoleOf=()=>' + JSON.stringify(kind))
    const d = G.rig(
      kind === 'villager'
        ? X('(realm,seed)=>ya("villager", realm, Ui[0], 2, seed & 3, 0, true, seed)')(realm.toLowerCase(), seed)
        : G.make(modern ? 'vale' : realm.toLowerCase(), modern ? 'militia' : kind, seed),
    )
    assert.equal(modern ? d.role : d.c.kind, kind, label)
    const sums = [],
      digests = []
    const pieces = d.pieces.map((q) => q.piece)
    for (const l of levels) {
      const h = hash()
      let tris = 0
      for (const piece of pieces) {
        const key = piece.key + '.' + l
        if (!cache.has(key)) {
          const g = cut(piece, l)
          cache.set(key, [g.index.count / 3, digest(g, key)])
        }
        const [t, s] = cache.get(key)
        tris += t
        h.update(key).update(s)
      }
      sums.push(tris)
      digests.push(h.digest('hex'))
    }
    units.push({ label, seed, sums, digests, projection: lens() })
    if (study) {
      assert.equal(lens(), scale, label + ' corrupted lens')
      assert.equal(X('typeof dyed'), 'undefined')
    }
  }
  assert.deepEqual(X('knFaults'), [])
  return units
}

function masks(dir) {
  const { X } = openGame(dir)
  const face = X(`(on,uncover,mask)=>{
    Object.assign(studioCut,{on,uncover,portrait:true,study:false})
    const p=new KnLevelPen(2)
    rsFace(p,{face:0,beard:0,style:9,mask})
    return p.I.length
  }`)
  for (const on of [false, true]) {
    const bare = face(on, true, 0)
    for (const mask of [1, 2, 3]) {
      assert.equal(face(on, true, mask), bare, 'accessory survived the uncover switch')
      assert.ok(face(on, false, mask) > face(on, false, 0), 'accessory absent from dressed head')
    }
  }
  console.log('PASS both sides remove face-mounted glasses and gaiters')
}

function profiles(dir) {
  const { X } = openGame(dir)
  const build = X(`(o,hero)=>{
    studioCut.portrait=hero
    const p=new KnLevelPen(2)
    knFace(p,o)
    return p
  }`)
  const shapes = new Set(),
    skin = X('knMat.skin')
  const cuts = []
  for (let tone = 0; tone < 5; tone++)
    for (let beard = 0; beard < 3; beard++) {
      const o = X('({style:9,skin:rsSkins[' + tone + '],hair:rsHairs[' + tone + '],beard:' + beard + '})')
      const identity = X('studioTraits')(o)
      const low = build(o, false)
      const high = build(o, true)
      assert.ok(high.P.length > low.P.length * 3, 'inspection should have more detail than close')
      let area
      for (const p of [low, high]) {
        for (const a of [p.P, p.C, p.K, p.U, p.I]) assert.ok(a.every(Number.isFinite), 'non-finite attribute')
        assert.ok(p.I.every((i) => i >= 0 && i < p.P.length / 3))
        const sides = [[], []]
        for (let i = 0; i < p.K.length / 4; i++) {
          if (p.K[i * 4 + 3] === skin && Math.abs(p.U[i * 2] + 100) < 4) {
            const [x, y, z] = p.P.slice(3 * i, 3 * i + 3)
            assert.equal(p.K[i * 4], 4, 'eye must ride on the skull')
            assert.ok(z > 6 && z < 9 && Math.abs(x) > 1.05 && Math.abs(x) < 5.6 && y > 163.1 && y < 165.6)
            sides[+(x > 0)].push([x, y, z])
          }
        }
        const spans = sides.map((points) => {
          assert.ok(points.length >= 24)
          const span = (i) => Math.max(...points.map((p) => p[i])) - Math.min(...points.map((p) => p[i]))
          const width = span(0),
            height = span(1)
          assert.ok(width > 2.73 && width < 3.53)
          assert.ok(height > 0.5 && height < 1.46)
          return width * height
        })
        if (area) assert.ok(Math.abs(spans[0] - area) / area < 0.075, 'eye size drifts between versions')
        area = spans[0]
      }
      const key = (p) => hash().update(Float32Array.from(p.P)).update(Float32Array.from(p.C)).digest('hex')
      assert.equal(key(high), key(build(o, true)), 'unstable portrait')
      X('studioCut.effort=1')
      const braced = build(o, true)
      assert.notEqual(key(high), key(braced), 'action should show effort')
      assert.equal(braced.P.length, high.P.length)
      assert.ok(braced.P.every(Number.isFinite))
      assert.equal(key(low), key(build(o, false)), 'inspection expression leaked to game')
      X('studioCut.effort=0')
      assert.equal(key(low), key(build(o, false)), 'unstable close detail')
      shapes.add(hash().update(Float32Array.from(low.P)).digest('hex'))
      cuts.push({ tone, beard, close: low.I.length / 3, inspection: high.I.length / 3, eyes: +identity.eye.toFixed(3) })
    }
  assert.equal(shapes.size, 15, 'two service heads share geometry')
  for (const woman of [false, true])
    for (const beard of [0, 1, 2, 3, 4, 5])
      for (const style of [0, 1, 2, 3, 4, 8, 9]) {
        const p = build({ woman, style, beard, hair: 0x432514, skin: 0xaf8962 }, true)
        assert.ok(p.P.every(Number.isFinite))
        assert.ok(p.I.every((n) => Number.isInteger(n) && n >= 0 && n < p.P.length / 3))
      }
  return cuts
}
// Transform every wooden bead from the chest into the maul's frame.
// Use the full thickness of the haft, including its end binding.
function necklace(dir) {
  const { G, X } = openGame(dir)
  const get = X(`()=>{
    studioCut.portrait=true
    const p=new KnPen(), balls=[]
    p.ball=(x,y,z,r)=>{if(r>1) balls.push([x,y,z,r])}
    knEastBeads(p,6.2)
    return [balls,knB.chest*12,knB.main*12]
  }`)
  const [beads, chest, shaft] = get()
  assert.equal(beads.length, 39)
  assert.ok([chest, shaft].every(Number.isFinite))
  const actor = G.make('jade', 'ironmonk', 11),
    d = G.rig(actor)
  let nearest = Infinity,
    frames = 0
  for (const pose of ['stand1', 'walk', 'ready1', 'attack1']) {
    G.play(actor, pose, 12, () => {
      frames++
      const b = d.B
      for (const [x, y, z, r] of beads) {
        const p = [0, 4, 8].map(
          (k) => x * b[chest + k] + y * b[chest + k + 1] + z * b[chest + k + 2] + b[chest + k + 3] - b[shaft + k + 3],
        )
        const [a, t, c] = [0, 1, 2].map((k) => p[0] * b[shaft + k] + p[1] * b[shaft + k + 4] + p[2] * b[shaft + k + 8])
        assert.ok([a, t, c].every(Number.isFinite))
        const gap = Math.hypot(a, c, Math.max(0, t - 110, -42 - t)) - 1.94 - r
        nearest = Math.min(nearest, gap)
      }
    })
  }
  assert.equal(frames, 48)
  assert.ok(nearest > 0.4 && nearest < 10, 'check bead clearance ' + nearest)
  console.log('PASS', beads.length, 'beads over', frames, 'frames, minimum haft clearance', nearest.toFixed(2), 'cm')
}
assert.throws(() => replaceOnce('changed', 'expected', 'after'))
assert.throws(() => replaceOnce('test test', 'test', 'after'))
const input = path.join(source, bundle())
const output = path.join(candidate, 'out/eras-src')
const before = evaluate(input, false)
// The stock script leaks its local pigment flag into globalThis on this Node process.
assert.equal(typeof globalThis.dyed, 'boolean', 'expected the legacy pigment leak')
Reflect.deleteProperty(globalThis, 'dyed')
const after = evaluate(output, true)
// The leaked gain depends on the final painted vertex. It can shrink the
// field of view or flip it. A positive matrix entry can still be wrong.
assert.ok(
  before.some((u) => u.projection !== scale),
  'stock service paint left the camera intact, retire the local fix',
)
masks(output)
const variants = profiles(output)
necklace(output)
for (const [i, a] of after.entries()) {
  const b = before[i]
  assert.equal(a.label, b.label)
  assert.deepEqual(a.sums.slice(0, 3), b.sums.slice(0, 3), a.label + ' lower LOD counts')
  assert.deepEqual(a.digests.slice(0, 3), b.digests.slice(0, 3), a.label + ' lower LOD buffers')
  assert.notEqual(a.digests[3], b.digests[3], a.label + ' no change at close range')
  console.log(
    a.label.padEnd(20),
    'close',
    b.sums[3],
    'to',
    a.sums[3],
    'lens',
    b.projection.toFixed(5),
    'to',
    a.projection.toFixed(5),
  )
}
fs.writeFileSync(
  path.join(report, 'geometry.json'),
  JSON.stringify({ levels, before, after, variants }, null, 2) + '\n',
)
console.log('PASS', cards.length * 3, 'byte-identical lower LOD assemblies,', cards.length, 'changed close assemblies')
console.log('PASS 15 distinct deterministic service heads and 84 historical face/style combinations')
console.log('PASS camera projection stable throughout the candidate roster, zero cutter faults')
