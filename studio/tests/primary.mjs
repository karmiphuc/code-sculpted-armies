// Exercise the material loader without using any real portrait pixels.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { cards } from '../catalog.mjs'
import { studioComplexion } from '../fit/complexion.mjs'
import { loadSkin } from '../fit/dermis.mjs'
import { studioGrain } from '../fit/grain.mjs'
import { loadPrimary, loadSkinPack } from '../fit/primary.mjs'
import { readings } from '../fit/readings.mjs'
import { root } from '../paths.mjs'

const dir = path.join(root, 'out/test-primary')
fs.mkdirSync(dir, { recursive: true })
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const dimensions = { width: 8, height: 4 }
const size = 2 * dimensions.width * dimensions.height
const input = {}
const faces = {}
const save = (manifest) => fs.writeFileSync(path.join(dir, 'skin.json'), JSON.stringify(manifest))
const put = (id, body) => fs.writeFileSync(path.join(dir, id + '.skin.gz'), gzipSync(body))
const test = () => loadPrimary(dir, dimensions)
for (const [i, [, , , , id]] of cards.entries()) {
  const pixels = Buffer.alloc(size, 67 + i)
  input[id] = pixels
  faces[id] = { sha256: hash(pixels), landmarks: hash(JSON.stringify(readings[id])) }
  put(id, pixels)
}
const correct = { ...dimensions, faces }
save(correct)
const original = test()
assert.equal(Object.keys(original).length, 20)
for (const [id, pixels] of Object.entries(input)) assert.deepEqual(Buffer.from(original[id], 'base64'), pixels)
save({ ...correct, height: 2 })
assert.throws(test, /dimensions/)
const { rifle, ...rest } = faces
save({ ...dimensions, faces: rest })
assert.throws(test, /primary wearer/)
save({ ...dimensions, faces: { ...rest, villager2: rifle } })
assert.throws(test, /primary wearer/)
save({ ...dimensions, faces: { ...rest, rifle: faces.samurai } })
assert.throws(test, /landmarks changed for rifle/)
save(correct)
put('rifle', input.samurai)
assert.throws(test, /Wrong skin data for rifle/)
put('rifle', input.rifle.subarray(1))
assert.throws(test, /Wrong skin data for rifle/)
put('rifle', Buffer.alloc(size + 1))
assert.throws(test, { code: 'ERR_BUFFER_TOO_LARGE' })
put('rifle', input.rifle)
assert.deepEqual(test(), original)
console.log('PASS 20 primary material bindings and seven invalid pack cases')

// The original pack remains valid. In the extended format a missing chart
// must fail, even if all of the original twenty are still present.
const full = { ...correct, format: 'cast-v1', faces: { ...faces } }
const pack = () => loadSkinPack(dir, dimensions)
assert.deepEqual(pack(), { primary: original })
save(full)
assert.throws(pack, /26 registered/)
for (const id of Object.keys(readings)) {
  if (id in faces) continue
  const pixels = Buffer.alloc(size, 133 + Object.keys(full.faces).length)
  put(id, pixels)
  full.faces[id] = { sha256: hash(pixels), landmarks: hash(JSON.stringify(readings[id])) }
}
save(full)
const { primary, secondary } = pack()
assert.deepEqual(primary, original)
assert.equal(Object.keys(secondary).length, 6)
assert.deepEqual(test(), original)
for (const [id, encoded] of Object.entries(secondary))
  assert.equal(hash(Buffer.from(encoded, 'base64')), full.faces[id].sha256)
save({ ...full, format: 'unknown' })
assert.throws(pack, /format/)
save({ ...full, faces: { ...full.faces, rifle3: faces.rifle } })
assert.throws(pack, /26 registered/)
save({ ...full, faces: { ...full.faces, legionary2: faces.rifle } })
assert.throws(pack, /landmarks changed for legionary2/)
save({ ...full, faces: { ...full.faces, legionary2: null } })
assert.throws(pack, /Invalid skin entry/)
save(full)
put('legionary2', input.rifle)
assert.throws(pack, /Wrong skin data for legionary2/)
save(correct)
console.log('PASS 26 measured bindings, legacy pack and six invalid cast cases')

// The same grain also feeds the secondary wearers. A detailed primary
// must leave the shared bytes and the separate ear and neck chart intact.
const { width, height } = loadSkin(root, {}, true)
const lower = 2 * width * (height - 196)
const finishes = new Set()
for (const id of Object.keys(faces)) {
  const face = readings[id]
  const grain = studioGrain(width, height, id, face)
  const donor = hash(grain)
  const make = () => studioComplexion(width, height, face, grain)
  const skin = make()
  assert.notEqual(skin.buffer, grain.buffer)
  assert.equal(skin.length, grain.length)
  assert.equal(hash(grain), donor, 'overwrote donor for ' + id)
  assert.deepEqual(skin.subarray(lower), grain.subarray(lower))
  const finish = hash(skin)
  assert.notEqual(finish, donor)
  assert.ok(!skin.includes(0) && !skin.includes(255), 'clipped or invalid skin for ' + id)
  if (id === 'rifle') assert.equal(hash(make()), finish)
  finishes.add(finish)
}
assert.equal(finishes.size, 20)
console.log('PASS 20 distinct procedural finishes, donor data and ear and neck charts preserved')
