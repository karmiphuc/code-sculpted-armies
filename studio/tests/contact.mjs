// Reuse the shipped vertex and edge contact test at each tick of the player.
// Select the rifle or launcher and the head here. The full contact audit is a
// separate run of the original clip tool, including garment and ground checks.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { candidate, replaceOnce, root } from '../build.mjs'

const dir = path.join(candidate, 'out')
fs.mkdirSync(dir, { recursive: true })
const original = path.join(candidate, 'eras/tools/clip.mjs')
let code = fs.readFileSync(original, 'utf8')
code = replaceOnce(code, "from './bundle.mjs'", "from '../eras/tools/bundle.mjs'")
code = replaceOnce(code, "from './hands.mjs'", "from '../eras/tools/hands.mjs'")
code = replaceOnce(code, "from '../../tools/look/gauge.mjs'", "from '../tools/look/gauge.mjs'")
// Bone 22 carries the launcher. Include subdivided long edges on it too.
code = replaceOnce(code, "'rifle', '', 'magazine'", "'rifle', 'launcher', 'magazine'")
code = replaceOnce(
  code,
  "if (n === 'rifle' || n === 'magazine')",
  "if (n === 'rifle' || n === 'launcher' || n === 'magazine')",
)
const first = code.indexOf("    for (const [n, L] of [['sleeve")
const end = code.indexOf('  }\n  parentPort.post')
const decision = code.indexOf('deep >= min && out.push')
assert.ok(decision > 0 && first > decision && end > first, 'contact tool changed')
// Demand real vertices, faces and advancing time in each worker.
code = code.slice(0, first) + code.slice(end)
// Give odd/even ticks to the two workers without floating-point drift
// duplicating the first tick or skipping one when the two clocks diverge.
code = replaceOnce(code, 'let next = +from + half * step, n = 0', 'let frame=0, sampled=0')
const log = path.join(root, 'out/logs')
fs.mkdirSync(log, { recursive: true })
function inspect(bone, firstTick, lastTick, seeds, js) {
  const count = lastTick - firstTick
  assert.equal(count % 2, 0)
  const file = path.join(dir, bone + '-contact.mjs')
  let pass = replaceOnce(code, 'for (const [a, solids] of PAIRS)', `for (const [a, solids] of [["${bone}", ["head"]]])`)
  pass = replaceOnce(
    pass,
    'P.tick(1 / 60); if (P.t < next) continue; next += step * 2; skin(F, d.B, V)',
    `P.tick(1 / 60); ++frame; if(frame<=${firstTick} || frame>${lastTick} || (frame-1)%2 !== half) continue; ++sampled; skin(F, d.B, V)`,
  )
  pass = replaceOnce(
    pass,
    '  parentPort.postMessage(out)',
    `  if(!pts.${bone}?.length || !tri.head?.length || P.t < ${lastTick / 60 - 0.01} || sampled !== ${count / 2})throw Error("missing ${bone}, face or frames")
    parentPort.postMessage(out)`,
  )
  fs.writeFileSync(file, pass)
  const run = spawnSync(
    process.execPath,
    [file, 'js=' + js, 'step=' + 1 / 60, 'to=' + lastTick / 60, 'seeds=' + seeds.join(',')],
    { cwd: candidate, encoding: 'utf8' },
  )
  const output = (run.stdout || '') + (run.stderr || '')
  console.log(output.trimEnd())
  fs.writeFileSync(path.join(log, bone + '-contact-' + seeds[0] + '.log'), output)
  assert.equal(run.status, 0)
  assert.match(output, /^nothing inside anything /m)
  console.log(
    'PASS',
    bone,
    'to head,',
    count * seeds.length,
    'distinct poses at 60 Hz, 1.5 cm limit, seeds',
    seeds.join(','),
  )
}

for (const seeds of [
  [7, 11, 15, 19],
  [23, 27, 31, 34],
]) {
  inspect('launcher', 204, 324, seeds, 'rsLook="mix";rsRoleOf=()=>"rocket"')
}
inspect('rifle', 0, 1680, [7, 11, 15, 19], 'rsLook=2')
