// May this scene be filmed? Every check that knows scenes is asked: contracts, contact, weight, limbs. film.mjs asks here before it draws and refuses when one says no.
// node eras/tools/ready.mjs mortar,howitzer [span=0-40: over these seconds too]      ends with an error and the faults when one is not ready
import { spawn } from 'node:child_process'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const tool = (name, ...args) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [path.resolve(root, 'eras/tools', name), ...args], { cwd: root }); p.stdout.on('data', (d) => (t += d)), p.stderr.on('data', (d) => (t += d)), p.on('close', (code) => ok({ code, t: t.trim() })) })
// The faults of these scenes, line by line; none when all is well. A check that breaks down counts as a fault: silence is no answer
export async function faults(names, span) {
  const which = [`scenes=${names}`, ...(span ? [`span=${span}`] : [])]
  const asked = [['contract', ['contract.mjs']], ['contact', ['touch.mjs', ...which]], ['weight', ['weight.mjs', ...which]], ['limbs', ['hands.mjs', 'whole', ...which]]]
  const said = await Promise.all(asked.map(async ([what, args]) => [what, await tool(...args)]))
  return said.filter(([, r]) => r.code !== 0).flatMap(([what, r]) => r.t.split('\n').filter((l) => l.trim() && !/^== .*: clean$/.test(l)).slice(0, 25).map((l) => `${what}: ${l}`))
}
if (process.argv[1]?.endsWith('ready.mjs')) { const names = process.argv[2]; if (!names) { console.error('Which scene?'); process.exit(1) } const bad = await faults(names, process.argv[3]?.split('=')[1]); console.log(bad.length ? bad.join('\n') + `\nnot ready: ${names}` : `ready: ${names}`); process.exitCode = bad.length ? 1 : 0 }
