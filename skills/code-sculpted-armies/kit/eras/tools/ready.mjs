// May this scene be filmed? Every check that knows scenes is asked: contracts, contact, weight, limbs, body. film.mjs asks here before it draws and refuses when one says no.
// node eras/tools/ready.mjs mortar,howitzer [span=0-40: over these seconds too]      ends with an error and the faults when one is not ready
import { spawn } from 'node:child_process'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const running = new Set(), tool = (name, ...args) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [path.resolve(root, 'eras/tools', name), ...args], { cwd: root }); running.add(p), p.stdout.on('data', (d) => (t += d)), p.stderr.on('data', (d) => (t += d)), p.on('close', (code) => (running.delete(p), ok({ code: code ?? 1, t }))) })
// The faults of these scenes, line by line; none when all is well. A check that breaks down counts as a fault: silence is no answer
// first: one refusal is enough, the others need not finish (faults.mjs plants forty faults)
export async function faults(names, span, first = false) {
  const which = [`scenes=${names}`, ...(span ? [`span=${span}`] : [])]
  const asked = [['contract', ['contract.mjs']], ['contact', ['touch.mjs', ...which]], ['weight', ['weight.mjs', ...which]], ['limbs', ['hands.mjs', 'whole', ...which]], ['body', ['body.mjs', ...which]]]
  // The contracts first: when one is broken, what the others see is only its consequence
  const [head, ...rest] = asked, one = [head[0], await tool(...head[1])]; if (one[1].code !== 0) return verdict(...one)
  if (first) return new Promise((ok) => { let left = rest.length; for (const [what, args] of rest) tool(...args).then((r) => { const bad = verdict(what, r); if (bad.length) ok(bad), [...running].forEach((p) => p.kill()); else if (!--left) ok([]) }) })
  const said = await Promise.all(rest.map(async ([what, args]) => [what, await tool(...args)]))
  return said.flatMap(([what, r]) => verdict(what, r))
}
export function verdict(what, { code, t }) {
  if (code === 0) return []; const L = t.split('\n').filter((l) => l.trim() && !/^== .*: clean$/.test(l)).slice(0, 25)
  return (L.length ? L : ['the check broke down without a word']).map((l) => `${what}: ${l}`)
}
// How far the film (mine) is from what the checks saw (theirs), in cm. Another number of men, or one number that is none, is as far as can be
export function apart(mine, theirs) {
  if (mine.length !== theirs.length || mine.some((m, i) => m.length !== theirs[i].length) || ![...mine, ...theirs].flat().every(Number.isFinite)) return Infinity
  return Math.max(0, ...mine.map((m, i) => m.reduce((w, v, j) => Math.max(w, Math.abs(v - theirs[i][j])), 0)))
}
if (process.argv[1]?.endsWith('ready.mjs')) { const names = process.argv[2]; if (!names) { console.error('Which scene?'); process.exit(1) } const bad = await faults(names, process.argv.find((a) => a.startsWith('span='))?.slice(5), process.argv.includes('first=1')); console.log(bad.length ? bad.join('\n') + `\nnot ready: ${names}` : `ready: ${names} (with these men. For other men and armies: contract.mjs vary scenes=${names})`); process.exitCode = bad.length ? 1 : 0 }
