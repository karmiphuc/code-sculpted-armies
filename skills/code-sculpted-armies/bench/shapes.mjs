// A fingerprint and the triangles of every soldier and building of a kit, without a browser: node bench/shapes.mjs KIT
// Prints JSON. Two kits side by side show exactly which soldiers and buildings somebody changed.
import crypto from 'node:crypto'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const kit = path.resolve(process.argv[2])
const { loadFull } = await import(pathToFileURL(path.join(kit, 'tools/check.mjs')).href)
const X = loadFull('src')
const [realms, makeMan, look, cut, engines] = ['Ht', 'sT', 'knLook', 'knCut', 'J4'].map(X)
const [buildings, makeBuilding, nearShapes, makeNear] = ['Me', 'Zl', 'twKeep', 'twNearly'].map(X)

const triangles = (g) => g.index.count / 3
function add(hash, geometry) {
  for (const name of Object.keys(geometry.attributes).sort()) {
    const { array } = geometry.attributes[name]
    hash.update(name).update(new Uint8Array(array.buffer, array.byteOffset, array.byteLength))
  }
}
const result = {}

const pieces = new Map()
function piece(p) {
  if (!pieces.has(p.key)) {
    const far = cut(p, 0)
    const close = cut(p, 2)
    const hash = crypto.createHash('sha256')
    add(hash, far)
    add(hash, close)
    pieces.set(p.key, { far: triangles(far), close: triangles(close), print: hash.digest('hex') })
  }
  return pieces.get(p.key)
}
for (const [realm, { roster }] of Object.entries(realms))
  for (const kind of roster) {
    if (engines.has(kind)) continue
    const hash = crypto.createHash('sha256')
    const sum = { far: 0, near: 0 }
    let men = 0
    for (let variant = 0; variant < 4; variant++)
      for (const rank of [0, 1, 3])
        for (let seed = 0; seed < 14; seed++) {
          const man = makeMan(kind, realm, '#326ee4', 1, variant, rank)
          man.female = kind === 'villager' && seed % 2 === 0
          for (const p of look(man, seed * 37 + variant * 11 + rank).list) {
            const { far, close, print } = piece(p)
            sum.far += far
            sum.near += close
            hash.update(p.key + print)
          }
          men++
        }
    result[`${realm} ${kind}`] = {
      print: hash.digest('hex').slice(0, 16),
      far: Math.round(sum.far / men),
      near: Math.round(sum.near / men),
    }
  }

for (const realm of Object.keys(realms))
  for (const kind of Object.keys(buildings)) {
    if (buildings[kind].wk || buildings[kind].lcModel) continue
    const hash = crypto.createHash('sha256')
    let far = 0
    let near = 0
    for (const age of [1, 2, 3, 4])
      for (const sort of kind === 'house' ? [0, 1, 2] : [0]) {
        far = near = 0
        makeBuilding(kind, realm, age, '#326ee4', 0, sort).traverse((part) => {
          if (part.geometry?.index) {
            far += triangles(part.geometry)
            add(hash, part.geometry)
          }
          const shape = part.userData?.tw && nearShapes.get(part.userData.tw)
          if (!shape || part.userData.part) return
          makeNear(shape)
          for (const g of shape.near.geo) {
            near += triangles(g)
            add(hash, g)
          }
        })
      }
    result[`${realm} ${kind}`] = { print: hash.digest('hex').slice(0, 16), far, near }
  }

console.log(JSON.stringify(result))
