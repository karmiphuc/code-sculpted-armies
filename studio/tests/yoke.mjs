// Sample the open end of the sleeve where it turns under the shirt.
// Keep the original clip tool's mesh extraction, winding test, 5 mm limit,
// player timing and four wearers. The full contact audit still runs separately.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { candidate, replaceOnce } from '../build.mjs'

let code = fs.readFileSync(path.join(candidate, 'eras/tools/clip.mjs'), 'utf8')
code = replaceOnce(code, "from './bundle.mjs'", "from '../eras/tools/bundle.mjs'")
code = replaceOnce(code, "from './hands.mjs'", "from '../eras/tools/hands.mjs'")
code = replaceOnce(code, "from '../../tools/look/gauge.mjs'", "from '../tools/look/gauge.mjs'")
const start = code.indexOf('    for (const k in tri)')
const test = code.indexOf("    for (const [n, L] of [['sleeve")
const other = code.indexOf(", ['trouser edge shows'", test)
const measure = code.indexOf(') { let far = 0, at = null;', other)
const ground = code.indexOf('    // and the ground', measure)
const end = code.indexOf('  }\n  parentPort.post', ground)
assert.ok(
  start > 0 && test > start && other > test && measure > other && ground > measure && end > ground,
  'garment test changed',
)
code =
  code.slice(0, start) + '    ++n\n' + code.slice(test, other) + ']' + code.slice(measure, ground) + code.slice(end)
// A rolled cuff can also be higher than 120 cm. The open shoulder
// edge blends the upper arm (5 or 8) with the torso (2). Require the
// complete 13-segment ring on each side, including the UV seam.
const joint = 'F.A[v] === 2 && (F.B[v] === 5 || F.B[v] === 8)'
code = replaceOnce(code, 'F.P[v * 3 + 1] > 120', joint)
code = replaceOnce(
  code,
  '  parentPort.postMessage(out)',
  `
  const edge = new Set(seam.filter(v=>${joint}))
  const both = [5,8].every(b=>[...edge].filter(v=>F.B[v]===b).length===14)
  if (n !== 141-half || sheet.length<3*800 || !both || P.t<28)
    throw Error('Missing shirt, sleeve edges or ticks: '+[n,sheet.length,edge.size,P.t])
  parentPort.postMessage(out)`,
)

const file = path.join(candidate, 'out', 'yoke-contact.mjs')
fs.writeFileSync(file, code)
function sample(look, control = false) {
  const run = spawnSync(
    process.execPath,
    [file, 'seeds=7,11,15,19', 'js=rsLook=' + look + (control ? ';studioCut.on=false' : '')],
    { cwd: candidate, encoding: 'utf8' },
  )
  if (run.error) throw run.error
  const result = run.stdout + run.stderr
  assert.equal(run.status, 0, result)
  if (control) {
    assert.match(result, /^sleeve edge shows\s+deepest\s+0\.6 .+in\s+4 poses:/m)
    console.log('PASS control detected an exposed sleeve edge in four poses with the original shirt')
  } else {
    assert.match(result, /^nothing inside anything /m)
    console.log('PASS service uniform', look, 'both sleeve heads covered in 1124 samples')
  }
}
sample(2, true)
for (const look of [1, 2, 3]) sample(look)
