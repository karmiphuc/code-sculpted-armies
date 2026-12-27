// Additional non-browser release checks. A print-only diagnostic is not
// automatically a pass, even when the original script exits successfully.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { candidate, source, root } from '../build.mjs'

const dir = path.join(root, 'out/logs/verify')
fs.mkdirSync(dir, { recursive: true })
function run(name, cwd, args) {
  console.log('Checking', name)
  const result = spawnSync(process.execPath, args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  if (result.error) throw result.error
  const text = (result.stdout || '') + (result.stderr || '')
  fs.writeFileSync(path.join(dir, name + '.log'), text)
  assert.equal(result.status, 0, name + ' failed\n' + text.slice(-1250))
  assert.doesNotMatch(text, /\b(NaN|Infinity|OVER|WRONG|FAIL)\b/)
  return text
}

const pairs = [
  ['vale', 'fjord', 31415],
  ['jade', 'japan', 7601],
  ['rome', 'dune', 1513],
  ['spain', 'france', 24011],
]
for (const [faction, enemy, seed] of pairs) {
  const game = ['tools/check.mjs', 'src', '300', JSON.stringify({ faction, enemy, seed })]
  const signature = (cwd, tag) => {
    const r = run(tag + '-' + faction, cwd, game)
    assert.match(r, /^ok .* t300 .* save [\d.]+MB/m)
    return r.match(/ hash ([0-9a-f]{10}) /)[1]
  }
  const before = signature(source, 'stock')
  assert.equal(signature(candidate, 'study'), before, 'simulation changed for ' + faction)
  console.log('PASS', faction, enemy, '300 seconds, save and resume, matching unit hash', before)
}

const together = run('combined-kit', candidate, ['eras/tools/same.mjs'])
assert.match(together, /^455 kinds of men compared, 0 differ/m)
console.log(together.trim())
const spoil = run('fault-injection', candidate, ['eras/tools/rifle.mjs', 'spoil'])
assert.equal(spoil.match(/^right\s/gm)?.length, 17)
console.log('PASS 17 positive and negative checks')
const motion = run('anatomy', candidate, ['tools/look/anatomy.mjs'])
assert.match(motion, /186 soldiers on foot, 797319 poses\.\s+No limit broken\./)
console.log(motion.trim())
const roles = run('roles', root, ['studio/tests/squad.mjs', 'verify', '--wide'])
assert.match(roles, /^49 plans checked, 0 violations$/m)
console.log(roles.trim().split('\n').at(-1))
console.log(run('face-contact', root, ['studio/tests/contact.mjs']).trim())
console.log(run('shirt-seams', root, ['studio/tests/yoke.mjs']).trim())
console.log('PASS motion, service roles, contacts, sleeve coverage and simulation parity')
