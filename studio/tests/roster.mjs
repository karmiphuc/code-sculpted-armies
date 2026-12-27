// A role that does not exist in a faction is not a positive test case.
// Follow G.kinds, which enumerates the actual wearers, including riders.
// Engine chassis use the kit's separate wardrobe and battlefield tests.
import assert from 'node:assert/strict'
import path from 'node:path'
import fs from 'node:fs'
import { openGame } from '../../skills/code-sculpted-armies/kit/tools/look/gauge.mjs'
import { root, source, candidate } from '../build.mjs'
import { hash, digest } from './mesh.mjs'

function roster(dir) {
  const { G, X, realms } = openGame(path.join(dir, 'src'))
  const cut = X('knCut'),
    cache = new Map(),
    assemblies = {}
  for (const realm of realms) {
    const units = G.kinds(realm)
    for (const kind of units) {
      for (const seed of [7, 8, 9, 10]) {
        const d = G.rig(G.make(realm, kind, seed))
        assert.equal(d.c.kind, kind)
        assert.ok(d.pieces.length > 0)
        for (const l of [0, 1, 3]) {
          const key = [realm, kind, seed, l].join('/')
          const parts = hash()
          for (const { piece } of d.pieces) {
            const name = piece.key + '.' + l
            if (!cache.has(name)) cache.set(name, digest(cut(piece, l), name))
            parts.update(name).update(cache.get(name))
          }
          assemblies[key] = parts.digest('hex')
        }
      }
    }
    console.log(realm, units.length, 'wearers,', cache.size, 'unique pieces and detail levels so far')
  }
  assert.deepEqual(X('knFaults'), [])
  return assemblies
}
const old = roster(source),
  next = roster(candidate)
assert.equal(Object.keys(old).length, 245 * 4 * 3)
assert.equal(Object.keys(next).length, Object.keys(old).length)
const failures = Object.keys(old).filter((k) => old[k] !== next[k])
const record = {
  assemblies: Object.keys(old).length,
  old: hash().update(JSON.stringify(old)).digest('hex'),
  next: hash().update(JSON.stringify(next)).digest('hex'),
  failures,
}
fs.mkdirSync(path.join(root, 'out/logs'), { recursive: true })
fs.writeFileSync(path.join(root, 'out/logs/roster.json'), JSON.stringify(record, null, 2) + '\n')
assert.deepEqual(failures, [])
console.log(
  'PASS',
  record.assemblies,
  'byte-identical far, play and middle assemblies for 245 roster entries across four seeds',
)
