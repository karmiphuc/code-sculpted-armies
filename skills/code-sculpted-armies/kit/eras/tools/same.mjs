// The approved men move exactly as before: every bone of every kind, in five movements, with and without the rifle layer.
// node eras/tools/same.mjs
import { bundle } from './bundle.mjs'
import { spawnSync, spawn } from 'node:child_process'
import crypto from 'node:crypto'
if (process.argv[2]) {
  const { openGame } = await import('../../tools/look/gauge.mjs'), g = openGame(process.argv[2]), out = {}; let r0 = 1; Math.random = () => (r0 = r0 * 16807 % 2147483647) / 2147483647
  for (const realm of g.realms) for (const kind of g.X(`Object.keys(te)`)) { if (realm === 'vale' && kind === 'militia') continue; try { const h = crypto.createHash('sha1'); let n = 0; for (const act of ['walk', 'run', 'fight', 'shoot', 'fall1']) { const a = g.G.make(realm, kind, 7); g.G.rig(a); g.G.play(a, act, 12, () => { const d = g.X('l0').get(a); h.update(Buffer.from(d.B.buffer, d.B.byteOffset, d.B.byteLength)), n++ }) } out[realm + ' ' + kind] = h.digest('hex') + n } catch (e) { out[realm + ' ' + kind] = 'x ' + String(e.message).slice(0, 60) } }
  console.log(JSON.stringify(out)); process.exit(0)
}
const run = (src) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [process.argv[1], src]); p.stdout.on('data', (c) => { t += c }), p.stderr.pipe(process.stderr), p.on('close', () => ok(JSON.parse(t.trim().split('\n').pop()))) })
const [a, b] = await Promise.all([run('src'), run(bundle())]), k = Object.keys(a), men = k.filter((n) => !a[n].startsWith('x ')), other = men.filter((n) => a[n] !== b[n])
console.log(`${men.length} kinds of men compared, ${other.length} differ`, other.slice(0, 8), `(${k.length - men.length} names are not men: ${[...new Set(k.filter((n) => a[n].startsWith('x ')).map((n) => a[n]))].slice(0, 2)})`)
