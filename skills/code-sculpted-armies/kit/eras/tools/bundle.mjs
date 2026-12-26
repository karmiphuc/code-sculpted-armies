// The game's own source plus eras/src, in out/eras-src. The game itself is not changed.
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
export function bundle() {
  const out = path.resolve(root, 'out/eras-src'), want = new Map(); fs.mkdirSync(out, { recursive: true })
  for (const dir of ['src', 'eras/src']) for (const f of fs.readdirSync(path.resolve(root, dir))) want.set(f, fs.readFileSync(path.resolve(root, dir, f)))
  // One program: a second function or variable of the same name silently replaces the first. It happened three times, so it is refused here
  const seen = new Map(), clash = []; for (const f of fs.readdirSync(path.resolve(root, 'eras/src'))) for (const m of want.get(f).toString('utf8').matchAll(/^  (?:function|var) (\w+)/gm)) seen.has(m[1]) ? clash.push(`${m[1]} (${seen.get(m[1])}, ${f})`) : seen.set(m[1], f)
  for (const f of fs.readdirSync(path.resolve(root, 'src'))) for (const m of want.get(f).toString('utf8').matchAll(/^  (?:function|var) (\w+)/gm)) if (seen.has(m[1])) clash.push(`${m[1]} (${f}, ${seen.get(m[1])})`)
  if (clash.length) throw Error('two things of one name: ' + clash.join('; '))
  const act = '04yz-act.js', t = want.get(act).toString('utf8'), hook = 'knQuick = quick, knSolve(d, F), knQuick = 1'
  if (t.split(hook).length !== 2) throw Error('the hook in 04yz-act.js has moved')
  want.set(act, Buffer.from(t.replace(hook, 'knQuick = quick, d.rf ? rfSolve(d, F) : knSolve(d, F), knQuick = 1')))
  // Only what differs is written: a film and a gauge may read the folder at the same time
  for (const f of fs.readdirSync(out)) want.has(f) || fs.rmSync(path.join(out, f))
  for (const [f, b] of want) { const p = path.join(out, f); fs.existsSync(p) && fs.readFileSync(p).equals(b) || fs.writeFileSync(p, b) }
  return 'out/eras-src'
}
