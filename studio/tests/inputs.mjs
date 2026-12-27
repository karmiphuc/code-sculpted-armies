// The source checkout must be able to build without any portrait pixels.
import assert from 'node:assert/strict'
import path from 'node:path'
import { platePath, proofDir, referenceDir, referencePath } from '../fit/inputs.mjs'
import { loadSkin } from '../fit/dermis.mjs'
import { studioGrain } from '../fit/grain.mjs'
import { readings } from '../fit/readings.mjs'
import { root } from '../paths.mjs'

for (const bad of ['../sitter', 'sitter.jpg', 'file/name', '', 'sitter2/../sitter']) {
  assert.throws(() => platePath(bad), /Invalid sitter/)
}
assert.equal(proofDir, path.join(root, 'out', 'clay'))
if (!referenceDir) {
  assert.throws(() => referencePath('archer'), /STUDIO_REFERENCES/)
  assert.equal(platePath('archer'), path.join(root, 'out', 'clay', 'archer.jpg'))
  assert.equal(loadSkin(root, readings, true).fields, null)
} else {
  assert.equal(platePath('archer'), path.join(referenceDir, 'archer.jpg'))
}
const { width, height } = loadSkin(root, {}, true)
const render = (key) => studioGrain(width, height, key, readings[key])
const sample = render('rifle')
assert.equal(sample.length, width * height * 2)
assert.deepEqual(sample, render('rifle'))
assert.notDeepEqual(sample, render('archer'))
assert.ok(new Set(sample).size > 64)
assert.ok(!sample.includes(0) && !sample.includes(255), 'grain clipped at the limits')
console.log('PASS explicit image source, valid sitter names and repeatable procedural relief')
