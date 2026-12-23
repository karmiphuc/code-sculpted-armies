// Cut every piece of every wardrobe in every level, without a browser. node tools/look/wardrobe.mjs [src] [realm] [kind] [--list]
// Ends with an error when a book has a mistake: an unknown suit, a builder that throws, a point that is not a number, a missing kind.
import { loadFull } from '../check.mjs'
import fs from 'node:fs'
// All files share one scope, so a name used in two files silently replaces the first one. That is the easiest mistake to make.
function twice(src) {
  const at = new Map(), out = []
  for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.js')).sort()) for (const line of fs.readFileSync(src + '/' + f, 'utf8').split('\n')) {
    const names = /^  (?:async )?function (kn\w+)/.exec(line)?.slice(1) || (/^  var /.test(line) ? [...line.matchAll(/(?:^  var |, )(kn\w+) = /g)].map((m) => m[1]) : [])
    for (const n of names) at.has(n) && at.get(n) !== f ? out.push(n + ' is made in ' + at.get(n) + ' and again in ' + f) : at.set(n, f)
  }
  return out
}
const args = process.argv.slice(2).filter((a) => !a.startsWith('--')), list = process.argv.includes('--list'), src = args[0] || 'src', X = loadFull(src)
const Ht = X('Ht'), te = X('te'), sT = X('sT'), look = X('knLook'), cut = X('knCut'), faults = X('knFaults'), engines = X('J4'), seen = new Map(), tri = (g) => g.index.count / 3
const men = { foot: [], horse: [] }, warm = performance.now()
for (const realm of args[1] ? [args[1]] : Object.keys(Ht)) for (const kind of args[2] ? [args[2]] : [...Ht[realm].roster]) {
  if (engines.has(kind)) continue
  const rows = new Set(), per = [0, 0, 0, 0]
  let n = 0
  for (let variant = 0; variant < 4; variant++) for (const rank of [0, 1, 3]) for (let s = 0; s < 14; s++) {
    const c = sT(kind, realm, '#326ee4', 1, variant, rank); c.female = kind === 'villager' && s % 2 === 0
    const l = look(c, s * 37 + variant * 11 + rank), sum = [0, 0, 0, 0]
    for (const p of l.list) {
      if (!seen.has(p.key)) { const t = [], g = [0, 1, 3, 2].map((q) => { const a = performance.now(), h = cut(p, q); t.push(performance.now() - a); return tri(h) }); seen.set(p.key, { g, t, realm, kind }) }
      seen.get(p.key).g.forEach((v, i) => sum[i] += v); rows.add(p.key)
    }
    sum.forEach((v, i) => per[i] += v); n++
  }
  men[te[kind].mounted ? 'horse' : 'foot'].push(per.map((v) => v / n))
  if (list) console.log(realm.padEnd(7), kind.padEnd(13), per.map((v) => String(Math.round(v / n)).padStart(6)).join(' '), ' pieces', rows.size)
}
// The engines: every part of every realm in every level, wheels split for the wreck included. One line for each kind, triangles of the whole engine
if (!args[2] || engines.has(args[2])) {
  const parts = X('engParts'), piece = X('engPiece'), wheel = X('engWheel')
  for (const kind of args[2] ? [args[2]] : Object.keys(parts)) {
    const per = [0, 0, 0, 0], ms = [0, 0, 0, 0], realms = args[1] ? [args[1]] : Object.keys(Ht)
    let parted = 0
    for (const realm of realms) {
      const list = parts[kind]().map(([name, , , , , build, shared]) => piece(['engine', kind, realm, shared || name].join('/'), realm, build)), both = piece('engine/wheels/' + realm, realm, (p) => { wheel(p, -1), wheel(p, 1) }); list.push(both, both), parted = list.length
      for (const q of list) [0, 1, 3, 2].forEach((l, i) => { const a = performance.now(), g = cut(q, l), at = g.attributes.position.array; ms[i] += performance.now() - a; per[i] += tri(g); if (!g.index.count) faults.push(q.key + ' is empty at level ' + l); for (let n = 0; n < at.length; n++) if (!Number.isFinite(at[n])) { faults.push(q.key + ' has a point that is not a number at level ' + l); break } })
    }
    console.log('engine', kind.padEnd(11), 'triangles far', ...per.flatMap((v, i) => [['', 'play', 'middle', 'close'][i], Math.round(v / realms.length)]).slice(1), ' parts', parted, ' cutting ms', ms.map((v) => (v / realms.length).toFixed(1)).join(' '))
  }
}
const mean = (a, i) => a.length ? Math.round(a.reduce((s, r) => s + r[i], 0) / a.length) : 0, all = [...seen.values()]
console.log('pieces', seen.size, ' cut in', Math.round(performance.now() - warm), 'ms')
console.log('triangles of a man on foot  far', mean(men.foot, 0), ' play', mean(men.foot, 1), ' middle', mean(men.foot, 2), ' close', mean(men.foot, 3))
console.log('triangles of a rider        far', mean(men.horse, 0), ' play', mean(men.horse, 1), ' middle', mean(men.horse, 2), ' close', mean(men.horse, 3))
for (const q of [0, 1, 2, 3]) { const t = all.map((p) => p.t[q]).sort((a, b) => a - b); console.log(['far  ', 'play ', 'middle', 'close'][q], 'cutting ms: median', t[t.length >> 1].toFixed(2), ' slowest tenth', t[t.length * 0.9 | 0].toFixed(1), ' worst', t.at(-1).toFixed(1)) }
console.log('heaviest at play distance:', [...seen].sort((a, b) => b[1].g[1] - a[1].g[1]).slice(0, 8).map(([k, v]) => k + ' ' + v.g[1]).join(', '))
faults.push(...twice(src))
console.log(faults.length ? 'FAULTS ' + faults.length + '\n  ' + faults.join('\n  ') : 'no faults')
process.exit(faults.length ? 1 : 0)
