// Isolate each service-role plan. Upstream prints OVER/WRONG yet exits zero.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { root, source, candidate } from '../build.mjs'
const dest = process.argv[2] || 'after'
if (!/^[a-zA-Z0-9_-]+$/.test(dest)) throw Error('Choose a short run name')
const cwd = dest === 'before' ? source : candidate
const expanded = process.argv.includes('--wide')
const dir = path.join(root, 'out/logs', dest + (expanded ? '-wide' : '') + '-squad')
fs.mkdirSync(dir, { recursive: true })
const roles = ['leader', 'rifle', 'gunner', 'marksman', 'radio', 'rocket']
const tests = [
  ['grey', 'rifle', 7],
  ...roles.flatMap((role, i) =>
    (expanded ? [7, 11, 15, 19, 23, 27, 31, 34] : [7 + i * 4]).map((seed) => [role, role, seed]),
  ),
]
let bad = 0
for (const [role, plan, seed] of tests) {
  const JS = role === 'grey' ? '' : 'rsLook="mix";rsRoleOf=()=>' + JSON.stringify(role)
  const r = spawnSync(process.execPath, ['eras/tools/rifle.mjs', 'gauge'], {
    cwd,
    env: { ...process.env, JS, PLAN: plan, SEED: String(seed) },
    encoding: 'utf8',
  })
  const report = (r.stdout || '') + (r.stderr || '')
  fs.writeFileSync(path.join(dir, role + '-' + seed + '.txt'), report)
  if (
    r.status !== 0 ||
    !/^ok   /m.test(report) ||
    /NaN|Infinity/.test(report) ||
    !report.includes('deepest point of the gun')
  )
    throw Error(role + ': ' + report.slice(-400))
  const findings = report.split('\n').filter((row) => /^OVER |^WRONG |^NO ANSWER/.test(row))
  // The shipped gauge tests a moving limit but only prints the first one.
  // Also demand the tighter peaks through the entire launcher hand-off.
  if (role === 'rocket' && dest !== 'before') {
    for (const [label, cap] of [
      ['right wrist bent, degrees', 55],
      ['right elbow jumps round him', 5],
      ['right fist jumps', 9],
    ]) {
      const row = report.split('\n').find((row) => row.slice(5).trimStart().startsWith(label))
      const peak = Number(row?.split(label)[1]?.trimStart().split(/\s+/)[0])
      if (!Number.isFinite(peak) || peak > cap) findings.push('OVER ' + label + ' peak ' + peak + ' cap ' + cap)
    }
  }
  console.log(role, seed, findings.length, 'limits exceeded')
  for (const row of findings) console.log(row)
  bad += findings.length
}
console.log(tests.length + ' plans checked, ' + bad + ' violations')
if (bad) process.exitCode = 1
