// The shape of a thing by itself: does it stand on the ground, does any part hang loose, can a fist close round its grips? For contract.mjs
import { segSeg } from './rods.mjs'
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], K3 = [0, 1, 2]
export function toTri(p, [a, b, c]) { const e = sub(b, a), f = sub(c, a), w = sub(p, a), ee = dot(e, e), ef = dot(e, f), ff = dot(f, f), D = ee * ff - ef * ef, u = (dot(w, e) * ff - dot(w, f) * ef) / D, v = (dot(w, f) * ee - dot(w, e) * ef) / D; return D > 1e-9 && u >= 0 && v >= 0 && u + v <= 1 ? Math.hypot(...sub(p, add(add(a, e, u), f, v))) : Math.min(segSeg(p, p, a, b)[0], segSeg(p, p, b, c)[0], segSeg(p, p, c, a)[0]) }
function hits(a, b, [t0, t1, t2]) { const d = sub(b, a), e = sub(t1, t0), f = sub(t2, t0), h = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]], k = dot(e, h); if (Math.abs(k) < 1e-9) return false; const s = sub(a, t0), u = dot(s, h) / k; if (u < 0 || u > 1) return false; const q = [s[1] * e[2] - s[2] * e[1], s[2] * e[0] - s[0] * e[2], s[0] * e[1] - s[1] * e[0]], v = dot(d, q) / k; if (v < 0 || u + v > 1) return false; const t = dot(f, q) / k; return t >= 0 && t <= 1 }
const far = (lo, hi, l, h, G) => K3.some((k) => lo[k] > h[k] + G || hi[k] < l[k] - G), box = (t) => [K3.map((k) => Math.min(t[0][k], t[1][k], t[2][k])), K3.map((k) => Math.max(t[0][k], t[1][k], t[2][k]))]
// Do two pieces come nearer than G? The first pair of faces that does is answer enough
function near(a, b, G) { const B = b.t.map((u) => [u, ...box(u)]).filter(([, p, q]) => !far(a.lo, a.hi, p, q, G)); for (const t of a.t) { const [l, h] = box(t); if (far(l, h, b.lo, b.hi, G)) continue; for (const [u, p, q] of B) { if (far(l, h, p, q, G)) continue; for (const i of K3) { if (toTri(t[i], u) <= G || toTri(u[i], t) <= G || hits(t[i], t[(i + 1) % 3], u) || hits(u[i], u[(i + 1) % 3], t)) return true; for (const j of K3) if (segSeg(t[i], t[(i + 1) % 3], u[j], u[(j + 1) % 3])[0] <= G) return true } } } return false }
// tris: [{ T: three corners }]. The pieces of a mesh, joined where they touch or come nearer than `slack` cm, one with the ground: what is left hangs in the air
export function loose(tris, slack) {
  const key = new Map(), up = [], find = (a) => { while (up[a] !== a) a = up[a] = up[up[a]]; return a }, id = (v) => { const k = v.map((x) => Math.round(x * 20)).join(); if (!key.has(k)) key.set(k, up.push(up.length) - 1); return key.get(k) }
  const ids = tris.map(({ T }) => T.map(id)); for (const [a, b, c] of ids) up[find(b)] = find(a), up[find(c)] = find(a)
  const parts = new Map(); tris.forEach(({ T }, i) => { const r = find(ids[i][0]), q = parts.get(r) || parts.set(r, { t: [], lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9] }).get(r); q.t.push(T); for (const v of T) for (const k of K3) q.lo[k] = Math.min(q.lo[k], v[k]), q.hi[k] = Math.max(q.hi[k], v[k]) })
  const L = [...parts.values()], g = L.map((_, i) => i), f = (a) => { while (g[a] !== a) a = g[a] = g[g[a]]; return a }, within = (a, b) => K3.every((k) => a.lo[k] >= b.lo[k] - 0.1 && a.hi[k] <= b.hi[k] + 0.1)
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (f(i) !== f(j) && !far(L[i].lo, L[i].hi, L[j].lo, L[j].hi, slack) && (within(L[i], L[j]) || within(L[j], L[i]) || near(L[i], L[j], slack))) g[f(i)] = f(j)
  const groups = new Map(); L.forEach((q, i) => { const r = f(i), h = groups.get(r) || groups.set(r, { lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9] }).get(r); for (const k of K3) h.lo[k] = Math.min(h.lo[k], q.lo[k]), h.hi[k] = Math.max(h.hi[k], q.hi[k]) })
  return [...groups.values()]
}
// A fist is a ring round the bar, 7 cm long and as thick as fingers. How much of it is taken by something else?
export function taken(tris, m) {
  const u = Math.abs(m.bar[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], x0 = add(u, m.bar, -dot(u, m.bar)), l = Math.hypot(...x0), x = x0.map((v) => v / l), y = [m.bar[1] * x[2] - m.bar[2] * x[1], m.bar[2] * x[0] - m.bar[0] * x[2], m.bar[0] * x[1] - m.bar[1] * x[0]], near = tris.filter(({ T }) => { const [p, q] = box(T); return !far(m.at, m.at, p, q, m.r + 8) })
  let n = 0, all = 0; for (let s = -3.6; s < 3.7; s += 0.6) for (let a = 0; a < 12; a++, all++) { const q = add(add(add(m.at, m.bar, s), x, Math.cos(a * Math.PI / 6) * (m.r + 1.4)), y, Math.sin(a * Math.PI / 6) * (m.r + 1.4)); if (near.some(({ T }) => toTri(q, T) < 0.45)) n++ } return n / all
}
