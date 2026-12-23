// Finds closed shapes (sleeves, hands, shafts, balls) whose faces look inwards: they come out dark, because the shelter thinks they lie inside a body.
// node tools/look/inside.mjs [src] [realm] [kind]      no browser, about a minute for everything
import { loadFull } from '../check.mjs'
const args = process.argv.slice(2), src = args[0] || 'src', X = loadFull(src), Pen = X('KnPen'), Ht = X('Ht'), sT = X('sT'), look = X('knLook'), cut = X('knCut'), engines = X('J4'), grid = Pen.prototype.grid, found = new Map(), seen = new Set()
let now = '', shapes = 0
Pen.prototype.grid = function (nu, nv, f, o = {}) {
  const base = this.P.length / 3, i0 = this.I.length, out = grid.call(this, nu, nv, f, o), P = this.P, W = nu + 1, far = (a, b) => Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2])
  // closed: the first and the last column are the same points
  let gap = 0, wide = 0
  for (let j = 0; j <= nv; j++) { gap = Math.max(gap, far(base + j * W, base + j * W + nu)); for (let i = 1; i <= nu; i++) wide = Math.max(wide, far(base + j * W, base + j * W + i)) }
  if (nu < 3 || gap > 0.02 || wide < 0.3) return out
  shapes++
  const n = W * (nv + 1), rows = []
  // The middle of each ring; the volume is measured from there
  for (let j = 0; j <= nv; j++) { const c = [0, 0, 0]; for (let i = 0; i < nu; i++) for (let k = 0; k < 3; k++) c[k] += P[(base + j * W + i) * 3 + k] / nu; rows.push(c) }
  let good = 0, bad = 0, most = 0 // most: as if every face looked straight out. A disc or a shield face does not, so it is left alone
  for (let q = i0; q < this.I.length; q += 3) {
    const t = [this.I[q], this.I[q + 1], this.I[q + 2]]; if (t.some((v) => v < base || v >= base + n)) continue
    const p = t.map((v) => [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]]), u = p[1].map((v, k) => v - p[0][k]), w = p[2].map((v, k) => v - p[0][k]), m = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], c = [0, 1, 2].map((k) => t.reduce((s, v) => s + rows[(v - base) / W | 0][k], 0) / 3), d = [0, 1, 2].reduce((s, k) => s + m[k] * ((p[0][k] + p[1][k] + p[2][k]) / 3 - c[k]), 0)
    d > 0 ? good += d : bad -= d, most += Math.hypot(...m) * Math.hypot(...[0, 1, 2].map((k) => (p[0][k] + p[1][k] + p[2][k]) / 3 - c[k]))
  }
  if (bad > good * 1.5 && bad > most * 0.45) { const who = new Error().stack.split('\n').slice(2, 9).map((l) => /at (?:Object\.|KnPen\.|Array\.)?([\w.<>]+)/.exec(l)?.[1]).filter((v) => v && !/^(anonymous|<anonymous>|forEach|map|with|at|on|hang|scaled|vm|evalmachine)/.test(v)).slice(0, 4).join(' < '), r = found.get(who) || { n: 0, size: 0, in: new Set() }; r.n++, r.size = Math.max(r.size, bad), r.in.add(now), found.set(who, r) }
  return out
}
for (const realm of args[1] ? [args[1]] : Object.keys(Ht)) for (const kind of args[2] ? [args[2]] : [...Ht[realm].roster]) {
  if (engines.has(kind)) continue
  for (let v = 0; v < 4; v++) for (const rank of [0, 1, 3]) for (let s = 0; s < 14; s++) {
    const c = sT(kind, realm, '#326ee4', 1, v, rank); c.female = kind === 'villager' && s % 2 === 0
    for (const p of look(c, s * 37 + v * 11 + rank).list) { if (seen.has(p.key)) continue; seen.add(p.key), now = p.key, cut(p, 2) }
  }
}
if (!args[2]) for (const kind of Object.keys(X('engParts'))) for (const realm of args[1] ? [args[1]] : Object.keys(Ht)) for (const [name, , , , , build] of X('engParts')[kind]()) { const p = X('engPiece')(['engine', kind, realm, name].join('/'), realm, build); now = p.key, cut(p, 2) }
console.log(shapes, 'closed shapes in', seen.size, 'pieces')
for (const [who, r] of [...found].sort((a, b) => b[1].size - a[1].size)) console.log(String(r.n).padStart(5), r.size.toFixed(1).padStart(9), who, ' ', [...r.in].slice(0, 3).join(', '))
console.log(found.size ? found.size + ' builders make shapes that are inside out' : 'nothing is inside out')
