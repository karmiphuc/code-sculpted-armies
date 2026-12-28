// The game's own source plus eras/src, in out/eras-src. The game itself is not changed.
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
export function bundle() {
  const out = path.resolve(root, 'out/eras-src'), want = new Map(); fs.mkdirSync(out, { recursive: true })
  for (const dir of ['src', 'eras/src']) for (const f of fs.readdirSync(path.resolve(root, dir))) want.set(f, fs.readFileSync(path.resolve(root, dir, f)))
  // One program: a second function or variable of the same name silently replaces the first. It happened three times, so it is refused here
  // (also when it stands second in a line: `var a = 1, b = 2`. A pose and a table of hands had one name so, and every man who leaned on a wall had a body of NaN)
  const names = (t) => t.split('\n').flatMap((l) => { const m = /^  (function|var) (\w+)/.exec(l); if (!m) return []; const L = [m[2]]; if (m[1] === 'var') for (let i = 0, d = 0, q = ''; i < l.length; i++) { const c = l[i]; if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue } if (c === '"' || c === "'" || c === '`') q = c; else if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (c === ';' && !d) break; else if (c === ',' && !d) { const n = /^,\s*(\w+)\s*=(?![=>])/.exec(l.slice(i)); n && L.push(n[1]) } } return L })
  const seen = new Map(), clash = []; for (const f of fs.readdirSync(path.resolve(root, 'eras/src'))) for (const m of names(want.get(f).toString('utf8'))) seen.has(m) ? clash.push(`${m} (${seen.get(m)}, ${f})`) : seen.set(m, f)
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
