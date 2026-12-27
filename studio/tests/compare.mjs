// A pooled clip run may send an actor to a different worker. A serial pass
// fixes the preceding actors too. The kit stores each 12-phase sum to
// 0.1 cm. Compare those sums before rounding the per-pose averages.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { root, source, candidate } from '../build.mjs'

const dir = path.join(root, 'out/logs')
fs.mkdirSync(dir, { recursive: true })
const groups = ['joints', 'grips', 'clipping', 'riders', 'ground']
function collect(cwd, name) {
  const file = path.join(dir, name + '-serial.json')
  const output = path.join(dir, name + '-serial.log')
  const args = ['tools/look/clip.mjs', '-', '-', '-', '--jobs', '1', '--out', file]
  return new Promise((resolve, reject) => {
    const fd = fs.openSync(output, 'w')
    const child = spawn(process.execPath, args, { cwd, stdio: ['ignore', fd, fd] })
    fs.closeSync(fd)
    child.once('error', reject)
    child.once('close', (code) => {
      if (code !== 0) return reject(Error('Check ' + output + ', exit ' + code))
      try {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'))
        assert.equal(data.soldiers, 245)
        assert.equal(data.phases, 12)
        assert.equal(Object.keys(data.sums).length, 5485)
        for (const key of groups) assert.ok(Number.isFinite(data.totals[key]) && data.totals[key] > 0)
        resolve(data)
      } catch (e) {
        reject(e)
      }
    })
  })
}
const [a, b] = await Promise.all([collect(source, 'control'), collect(candidate, 'portrait')])
const acts = Object.keys(a.sums)
assert.deepEqual(acts.sort(), Object.keys(b.sums).sort())
const poses = acts.length * a.phases
const summary = { soldiers: a.soldiers, movements: acts.length, phases: a.phases, poses }
const groupBy = ({ found, totals }) =>
  Object.fromEntries(
    groups.map((key) => {
      const rows = found.filter((r) => r.cat === key)
      return [
        key,
        {
          cm: +totals[key].toFixed(1),
          cmPerPose: +(totals[key] / poses).toFixed(6),
          findings: rows.length,
          above10cm: rows.filter((r) => r.cm > 10).length,
        },
      ]
    }),
  )
summary.original = groupBy(a)
summary.studio = groupBy(b)
summary.clippingDrop = +(100 * (1 - b.totals.clipping / a.totals.clipping)).toFixed(2)
summary.changes = Object.fromEntries(
  groups.map((key) => {
    const delta = acts.map((k) => [k, +(b.sums[k][key] - a.sums[k][key]).toFixed(2)]).filter(([, v]) => v !== 0)
    const better = delta.filter(([, v]) => v < 0)
    const worse = delta.filter(([, v]) => v > 0)
    return [
      key,
      {
        improved: better.length,
        increased: worse.length,
        unchanged: acts.length - delta.length,
        biggestDrops: better.sort((a, b) => a[1] - b[1]).slice(0, 6),
        increases: worse.sort((a, b) => b[1] - a[1]),
      },
    ]
  }),
)
fs.writeFileSync(path.join(dir, 'comparison.json'), JSON.stringify(summary, null, 2) + '\n')
console.log(summary.soldiers, 'wearers,', poses, 'poses')
for (const key of groups) {
  console.log(
    key,
    summary.original[key].cm,
    'to',
    summary.studio[key].cm,
    'cm across all poses,',
    summary.changes[key].increased,
    'motions with an increase',
  )
  assert.deepEqual(summary.changes[key].increases, [], 'see out/logs/comparison.json for increased ' + key + ' motions')
  assert.ok(b.totals[key] <= a.totals[key] + 0.001, 'increased total for ' + key)
}
assert.equal(summary.changes.grips.unchanged, acts.length)
assert.ok(summary.clippingDrop > 0)
console.log('PASS', summary.clippingDrop + '% less measured clipping, all grip totals matched by movement')
