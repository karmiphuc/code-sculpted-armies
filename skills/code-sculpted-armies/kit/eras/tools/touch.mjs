// Men against things and against each other. Every limb and weapon is a rod with a thickness, every thing on the field its real mesh; each scene is played
// as the film plays it. It fails when anybody goes through anything, or when a hand is not on what it works at.
// node eras/tools/touch.mjs [scenes=mortar,howitzer] [step=0.1] [min=2.5] [all=1: every span of time]
// place=1: for every thing that stands in somebody's way the nearest free place, written as it stands in scenes.mjs
// A new thing needs nothing: it is solid from the start. What may be walked on stands in SOFT. A hand that must be on a thing stands in HANDS.
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { man } from './hands.mjs'
import { scenes } from './scenes.mjs'
export const SOFT = new Set(['rfTrodden', 'rfPath', 'rfCrater', 'rfCraterBig', 'rfCraterSmall', 'rfBrass', 'rfRuts', 'rfPrints', 'rfDebris', 'rfLane', 'rfDrone', 'rfRubble'])
// plan => [hand, what: a thing of the scene | 'litter' | 'held', from, to in his plan, how far the middle of the fist may be from its surface]
export const HANDS = {
  bear: [['L', 'litter', 0.5, 20, 3.2], ['R', 'litter', 0.5, 20, 3.2]],
  mortarLay: [['L', 'rfMortar', 0.8, 1.9, 5], ['R', 'rfMortar', 0.8, 1.9, 5]],
  howLay: [['L', 'rfHowitzer', 1.0, 6.8, 5], ['R', 'rfHowitzer', 1.0, 6.8, 5]],
}
// Holes in the ground, their half width: nothing stands over them. What lies about counts where it is higher than 12 cm
const PIT = { rfCraterBig: 90, rfCrater: 62, rfCraterSmall: 32 }, LIES = new Set(['rfDebris', 'rfRubble'])
const CM = 0.00655, o = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), step = +(o.step || 0.1), min = +(o.min || 2.5), g = openGame(bundle()), X = g.X, J = g.T.J
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cl = (v) => Math.max(0, Math.min(1, v))
const turned = (p, a, at) => { const s = Math.sin(a), c = Math.cos(a); return [at[0] + p[0] * c + p[2] * s, p[1] + (at[1] || 0), at[2] + p[2] * c - p[0] * s] }
// ----- geometry -----
function segSeg(a, b, c, e) { const u = sub(b, a), v = sub(e, c), w = sub(a, c), A = dot(u, u) || 1e-9, E = dot(v, v) || 1e-9, f = dot(v, w), q = dot(u, w), m = dot(u, v), D = A * E - m * m; let s = D > 1e-6 ? cl((m * f - q * E) / D) : 0, t = (m * s + f) / E; if (t < 0) t = 0, s = cl(-q / A); else if (t > 1) t = 1, s = cl((m - q) / A); return [Math.hypot(...sub(add(a, u, s), add(c, v, t))), add(a, u, s)] }
function ptTri(p, a, b, c) { const e = sub(b, a), f = sub(c, a), w = sub(p, a), ee = dot(e, e), ef = dot(e, f), ff = dot(f, f), we = dot(w, e), wf = dot(w, f), D = ee * ff - ef * ef; if (D > 1e-9) { const u = (we * ff - wf * ef) / D, v = (wf * ee - we * ef) / D; if (u >= 0 && v >= 0 && u + v <= 1) return Math.hypot(...sub(p, add(add(a, e, u), f, v))) } return Math.min(segSeg(p, p, a, b)[0], segSeg(p, p, b, c)[0], segSeg(p, p, c, a)[0]) }
function hits(a, b, t0, t1, t2) { const d = sub(b, a), e = sub(t1, t0), f = sub(t2, t0), h = [d[1] * f[2] - d[2] * f[1], d[2] * f[0] - d[0] * f[2], d[0] * f[1] - d[1] * f[0]], k = dot(e, h); if (Math.abs(k) < 1e-9) return false; const s = sub(a, t0), u = dot(s, h) / k; if (u < 0 || u > 1) return false; const q = [s[1] * e[2] - s[2] * e[1], s[2] * e[0] - s[0] * e[2], s[0] * e[1] - s[1] * e[0]], v = dot(d, q) / k; if (v < 0 || u + v > 1) return false; const t = dot(f, q) / k; return t >= 0 && t <= 1 }
function segTri(a, b, t0, t1, t2) { if (hits(a, b, t0, t1, t2)) return 0; return Math.min(ptTri(a, t0, t1, t2), ptTri(b, t0, t1, t2), segSeg(a, b, t0, t1)[0], segSeg(a, b, t1, t2)[0], segSeg(a, b, t2, t0)[0]) }
// ----- the mesh of a thing, by its bones; cells of 25 cm so that only near faces are asked -----
const meshes = new Map(), CELL = 25
function mesh(name) {
  if (meshes.has(name)) return meshes.get(name); const m = g.G.piece({ key: 'thing/' + name, build: (p) => X(name)(p), body: 0 }, true), bones = new Map(), bone = (v) => (m.W[v] > 0.5 ? m.B[v] : m.A[v])
  for (let i = 0; i < m.I.length; i += 3) { if (m.M[m.I[i]] === X('knMat').soil) continue; const b = bone(m.I[i]), T = [0, 1, 2].map((c) => { const v = m.I[i + c] * 3; return [m.P[v], m.P[v + 1], m.P[v + 2]] }); let q = bones.get(b); q || bones.set(b, (q = { tris: [], cells: new Map() })); const n = q.tris.push(T) - 1, lo = [0, 1, 2].map((c) => Math.floor(Math.min(T[0][c], T[1][c], T[2][c]) / CELL)), hi = [0, 1, 2].map((c) => Math.floor(Math.max(T[0][c], T[1][c], T[2][c]) / CELL)); for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = x + ',' + y + ',' + z; q.cells.get(k)?.push(n) ?? q.cells.set(k, [n]) } }
  meshes.set(name, bones); return bones
}
// How far a rod a-b lies from the faces of a thing; -1 when it is quite inside
function away(q, a, b, r) {
  const seen = new Set(), lo = [0, 1, 2].map((c) => Math.floor((Math.min(a[c], b[c]) - r) / CELL)), hi = [0, 1, 2].map((c) => Math.floor((Math.max(a[c], b[c]) + r) / CELL)); let d = 1e9
  for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) for (const n of q.cells.get(x + ',' + y + ',' + z) || []) { if (seen.has(n)) continue; seen.add(n); d = Math.min(d, segTri(a, b, ...q.tris[n])); if (!d) return 0 }
  return d
}
// A hole in a thing (the hatches of the tank) may hold a man: what of the rod lies in it is not asked
function holes(n, a, b) { if (n !== 'rfTank') return [[a, b]]; const H = X('rfHatches'), out = []; for (let i = 0; i < 8; i++) { const p = add(a, sub(b, a), i / 8), q = add(a, sub(b, a), (i + 1) / 8), m = add(p, sub(q, p), 0.5); H.some(([x, z, r]) => Math.hypot(m[0] - x, m[2] - z) < r - 2 && m[1] < 222) || out.push([p, q]) } return out }
// What he holds, against his own hands, arms and breast. In the fist it lies on the palm (4.6 cm from the middle), in the arms it rests on both forearms
const HELD = { bomb: 'rfBomb', shell: 'rfShell', glass: 'rfGlass' }
function holding(d) {
  const r = d.rf, h = r.heldNow, how = r.held; if (!h || !HELD[r.thing] || (r.heldT ?? 9) < 0.45) return []; const M = mesh(HELD[r.thing]), [W, at] = h, to = (p) => { const v = sub(p, at); return [W[0] * v[0] + W[1] * v[1] + W[2] * v[2], W[3] * v[0] + W[4] * v[1] + W[5] * v[2], W[6] * v[0] + W[7] * v[1] + W[8] * v[2]] }
  const [L, H] = rods(d), near = (a, b, rad) => Math.min(...[...M].map(([, q]) => away(q, to(a), to(b), rad))), out = [], hands = how === 'both' ? ['L', 'R'] : how === 'L' || how === 'R' ? [how] : how === 'chest' && r.thing === 'shell' ? ['L', 'R'] : []
  if (how === 'chest' && r.thing === 'glass') return out // (it hangs)
  for (const k of hands) { const g = near(H[k], H[k], 30); if (g > (r.thing === 'shell' ? 5.5 : 4.6)) out.push([`hand ${k} does not hold his ${r.thing}, cm away:`, g > 1e8 ? 30 : g]) }
  for (const [n, a, b, rad] of L) { if (/thigh|shin|foot|rifle/.test(n)) continue; const e = /forearm/.test(n) ? 0.8 : 1, g = near(a, add(a, sub(b, a), e), rad); if (rad - g > min) out.push([`${n} in his own ${r.thing}`, rad - g]) }
  return out
}
// ----- a man as rods: [name, from, to, radius] -----
function rods(d) {
  const B = d.B, at = (i, q = J[i]) => [0, 4, 8].map((r) => B[i * 12 + r] * q[0] + B[i * 12 + r + 1] * q[1] + B[i * 12 + r + 2] * q[2] + B[i * 12 + r + 3]), L = [['trunk', at(0), at(3), 12], ['head', at(4, [0, 168, 0]), at(4, [0, 172, 0]), 10]]
  for (const [s, k, a, l] of [['L', 1, 5, 11], ['R', -1, 8, 14]]) L.push(['upper arm ' + s, at(a), at(a + 1), 4.4], ['forearm ' + s, at(a + 1), at(a + 2), 3.6], ['thigh ' + s, at(l), at(l + 1), 7], ['shin ' + s, at(l + 1), at(l + 2), 5], ['foot ' + s, at(l + 2, [k * 10, 5, -3]), at(l + 2, [k * 10.6, 4, 14]), 3.6])
  const r = d.rf, W = r.out?.W, G = r.out?.G; if (W && G && r.gun.low?.length && !(r.crew && !r.stow)) { const p = (q) => [0, 1, 2].map((c) => G[c] + W[c] * q[0] + W[3 + c] * q[1] + W[6 + c] * q[2]); L.push(['rifle', p([0, r.gun.butt[1], 5]), p(r.gun.muzzle), 2]) }
  return [L, { L: at(7, [0.242 * 5.6 + J[7][0], J[7][1] - 5.43, J[7][2]]), R: at(10, [J[10][0] - 0.242 * 5.6, J[10][1] - 5.43, J[10][2]]) }]
}
// How deep thing p at `at` stands in thing q (cm of its edges behind the faces of the other, 0: free)
function meets(p, at, q) {
  const reach = (t) => (t.reach ??= PIT[t.n] || Math.max(0, ...[...t.mesh].flatMap(([, m]) => m.tris.flat().map((v) => Math.hypot(v[0], v[2]))))), far = Math.hypot(p.at === at ? p.at[0] - q.at[0] : at[0] - q.at[0], at[2] - q.at[2]); if (far > reach(p) + reach(q)) return 0
  const to = (v, a, w) => turned(sub(v, w), -a, [0, 0, 0]), low = (t) => (LIES.has(t.n) ? 12 : 3)
  if (PIT[q.n]) { let n = 0; for (const [, m] of p.mesh) for (const t of m.tris) for (const v of t) if (v[1] < 12) { const w = to(turned(v, p.a, at), q.a, q.at); if (Math.hypot(w[0], w[2]) < PIT[q.n]) n++ } return n > 6 ? 9 : 0 }
  if (PIT[p.n]) return meets(q, q.at, { ...p, at })
  let n = 0; for (const [, m] of p.mesh) for (const t of m.tris) { if (Math.max(t[0][1], t[1][1], t[2][1]) < low(p)) continue; const T = t.map((v) => to(turned(v, p.a, at), q.a, q.at)); for (const [, u] of q.mesh) { const c = new Set(); for (const v of T) for (const k of u.cells.get(v.map((x) => Math.floor(x / CELL)).join()) || []) c.add(k); for (const k of c) { const f = u.tris[k]; if (Math.max(f[0][1], f[1][1], f[2][1]) < low(q)) continue; if (hits(T[0], T[1], ...f) || hits(T[1], T[2], ...f) || hits(T[2], T[0], ...f)) { if (++n > 3) return 9; break } } } } return 0
}
let bad = 0, scenesSeen = 0
for (const [name, c] of Object.entries(scenes)) {
  if (o.scenes ? !o.scenes.split(',').includes(name) : !(c.props || (c.men || []).some((m) => m[4]?.ride))) continue; scenesSeen++; X(c.js || '1')
  const props = (c.props || []).map(([n, x, z, turn, gun]) => ({ n, at: [x / CM, 0, z / CM], a: turn * Math.PI / 180, gun, soft: SOFT.has(n) }))
  const men = (c.men || []).map((m, i) => { const q = m[4] || {}, plan = q.plan ? q.plan : 'rifle', { F, P } = man(g, q.role || 'rifle', q.army || c.armies?.[q.team || 0] || 'west', X('rfPlans')[plan] ? plan : plan.startsWith('[') ? plan : `[0,"sink"],${plan}`, 7 + i * 4, (d) => { if (q.ride?.hands) d.rf.restAt = q.ride.hands }); return { i, q, plan, d: F.d, P, lag: m[0], at: [m[1] / CM, 0, m[2] / CM], a: m[3] * Math.PI / 180, L: [], way: [] } })
  // A cover stands where the man who uses it is at that second
  for (const m of men) { const end = Math.min(m.P.end, (c.from || 0) + c.secs + 0.2 - m.lag); while (m.P.t < end) { m.P.tick(1 / 60); m.way.push([m.P.x, m.P.z, m.P.yaw]); const n = m.way.length; if (n % Math.round(step * 60) === 0) m.L.push([m.P.t, ...rods(m.d), m.d.rf.dead ? 1 : 0, holding(m.d)]) } }
  for (const m of men) if (m.q.be) { const w = m.way[Math.min(Math.round(m.q.be * 60), m.way.length - 1)], p = turned([w[0], 0, w[1]], m.a, [0, 0, 0]); m.at = sub(m.at, p) }
  for (const m of men) if (m.q.cover && m.way.length) { const w = m.way[Math.min(Math.round(m.q.at * 60), m.way.length - 1)], y = w[2]; props.push({ n: m.q.cover, at: turned([w[0] + Math.sin(y) * (m.q.ahead ?? 44), 0, w[1] + Math.cos(y) * (m.q.ahead ?? 44)], m.a, m.at), a: m.a + y, own: m.i }) }
  const place = (m, k, p) => { const w = m.way[Math.min(Math.round((m.L[k][0]) * 60) - 1, m.way.length - 1)]; let base = m; if (m.q.ride?.prop != null) { const g_ = props[m.q.ride.prop], r = m.q.ride.at; return turned(add(p, r), g_.a, g_.at) } if (m.q.ride) { base = men[m.q.ride.on]; const v = base.way[Math.min(Math.round(m.L[k][0] * 60) - 1, base.way.length - 1)], y = 0; return turned(turned(add(p, [0, m.q.ride.y || 0, 0]), v[2], [v[0], 0, v[1] + 0]).map((q, i) => q + (i === 1 ? y : 0) + [Math.sin(v[2]) * m.q.ride.ahead, 0, Math.cos(v[2]) * m.q.ride.ahead][i]), base.a, base.at) } return turned(turned(p, w[2], [w[0], 0, w[1]]), m.a, m.at) }
  const found = new Map(), note = (key, t, deep) => { const r = found.get(key) || found.set(key, []).get(key); r.push([t, deep]) }
  const things = props.filter((p) => !p.soft).map((p) => ({ ...p, mesh: mesh(p.n) })), carried = men.find((m) => m.q.role === 'casualty'), who = (m) => `${m.q.role || 'rifle'}${m.i}`
  const fired = men.flatMap((m) => m.P.fx.filter((f) => f.kind === 'boom').map((f) => f.t + m.lag)), B = new Float32Array(26 * 12), inv = (p, a, at) => turned(sub(p, at), -a, [0, 0, 0])
  for (let T = c.from || 0; T < (c.from || 0) + c.secs; T += step) {
    const now = men.map((m) => { const k = Math.min(Math.round((T - m.lag) / step) - 1, m.L.length - 1); if (k < 0) return null; /* (when his plan has ended he stays as he is, in the film too) */ const [t, L, H, dead] = m.L[k]; return { m, t, k, dead, L: L.map(([n, a, b, r]) => [n, place(m, k, a), place(m, k, b), r]), H: { L: place(m, k, H.L), R: place(m, k, H.R) } } }).filter(Boolean)
    const solids = things.map((p) => { const parts = []; B.fill(0); for (let b = 0; b < 26; b++) B[b * 12] = B[b * 12 + 5] = B[b * 12 + 10] = 1; X('rfPropMoves')[p.n]?.(B, T, fired); for (const [b, q] of p.mesh) parts.push([q, [B[b * 12 + 3], B[b * 12 + 7], B[b * 12 + 11]]]); return { n: p.n, own: p.own, to: (v) => inv(v, p.a, p.at), parts } })
    if (carried) { const u = now.find((q) => q.m === carried); if (u) { const M = mesh('rfLitter'), b0 = men[carried.q.ride.on], v = b0.way[Math.min(Math.round(u.t * 60) - 1, b0.way.length - 1)], o0 = place(carried, u.k, [0, 0, 0]); solids.push({ n: 'litter', to: (p) => inv(p, b0.a + v[2], o0), parts: [...M].map(([, q]) => [q, [0, 0, 0]]) }) } }
    for (const u of now) for (const [n, w] of u.m.L[u.k][4]) note(`${who(u.m)} ${n}`, T, w)
    for (const u of now) for (const s of solids) {
      if (s.n === 'litter' && u.m === carried) continue; const works = [...(HANDS[u.m.plan] || []), ...(u.m.q.touch || [])].filter((h) => h[1] === s.n)
      for (const [n, a, b, r] of u.L) { if (s.own === u.m.i && /forearm|rifle|upper/.test(n)) continue; const A = s.to(a), Z = s.to(b); for (const [q, m] of s.parts) { const p0 = sub(A, m), p1 = sub(Z, m), l = Math.hypot(...sub(p1, p0)), e = /forearm/.test(n) && works.length ? 0.72 : 1; const d = holes(s.n, p0, add(p0, sub(p1, p0), e), m).reduce((w, [x, y]) => Math.min(w, away(q, x, y, r)), 1e9); if (r - d > min && d < 1e8) note(`${who(u.m)} ${n} in ${s.n}`, T, r - d) } }
      for (const [h, , t0, t1, far] of works) if (u.t >= t0 && u.t <= t1) { const p = s.to(u.H[h]); let d = 1e9; for (const [q, m] of s.parts) { const v = sub(p, m); d = Math.min(d, away(q, v, v, 30)) } if (d > far) note(`${who(u.m)} hand ${h} is not on ${s.n}, cm away:`, T, d > 1e8 ? 30 : d) }
    }
    for (let i = 0; i < now.length; i++) for (let j = i + 1; j < now.length; j++) { const a = now[i], b = now[j]; if (Math.hypot(...sub(a.L[0][1], b.L[0][1])) > 220) continue; for (const p of a.L) for (const q of b.L) { if (p[0] === 'rifle' && q[0] === 'rifle') continue; const d = segSeg(p[1], p[2], q[1], q[2])[0], deep = p[3] + q[3] - d; if (deep > min) note(`${who(a.m)} ${p[0]} in ${who(b.m)} ${q[0]}`, T, deep) } }
  }
  const lying = props.filter((p) => p.soft && (PIT[p.n] || LIES.has(p.n))).map((p) => ({ ...p, mesh: mesh(p.n) })), field = [...things, ...lying]
  for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) { const a = field[i], b = field[j]; if (a.soft && b.soft && (PIT[a.n] || PIT[b.n])) continue; if (meets(a, a.at, b)) for (let t = 0; t < 0.3; t += step) note(`${a.n} stands in ${b.n} (${(b.at[0] * CM).toFixed(2)}, ${(b.at[2] * CM).toFixed(2)})`, (c.from || 0) + t, 9) }
  if (o.place) {
    const all = men.flatMap((m) => m.L.map((q, i) => [m, i, q])).filter(([m, , q]) => q[0] + m.lag <= (c.from || 0) + c.secs).flatMap(([m, k, q]) => q[1].filter(([n]) => !/forearm|upper|head/.test(n)).map(([n, a, b, r]) => [place(m, k, a), place(m, k, b), r]))
    const size = (p) => { let r = 0; for (const [, q] of p.mesh) for (const t of q.tris) for (const v of t) r = Math.max(r, Math.hypot(v[0], v[2])); return r }, free = (p, at) => { const R = size(p); for (const q of field) if (q !== p && meets(p, at, q)) return false; for (const [a, b, r] of all) { const m = add(a, sub(b, a), 0.5); if (Math.hypot(m[0] - at[0], m[2] - at[2]) > R + 60) continue; const A = inv(a, p.a, at), Z = inv(b, p.a, at); for (const [, q] of p.mesh) if (away(q, A, Z, r + 6) < r + 6) return false } return true }
    for (const p of things) { if (p.own != null || ![...found.keys()].some((k) => k.endsWith(' in ' + p.n) || k.startsWith(p.n + ' ')) || free(p, p.at)) continue; let hit = null; for (let r = 12; r < 420 && !hit; r += 12) for (let i = 0; i < 16 && !hit; i++) { const at = [p.at[0] + Math.sin(i * Math.PI / 8) * r, 0, p.at[2] + Math.cos(i * Math.PI / 8) * r]; if (free(p, at)) hit = at } console.log(`   ${p.n} at ${(p.at[0] * CM).toFixed(2)}, ${(p.at[2] * CM).toFixed(2)} -> ${hit ? (hit[0] * CM).toFixed(2) + ', ' + (hit[2] * CM).toFixed(2) : 'no room within 4 m'}`); hit && (p.at = hit) }
  }
  const rows = [...found].map(([k, L]) => [k, L, Math.max(...L.map((q) => q[1]))]).filter(([, L]) => L.length * step >= 0.15).sort((a, b) => b[2] * b[1].length - a[2] * a[1].length); bad += rows.length
  console.log(`== ${name}: ${rows.length ? rows.length + ' faults' : 'clean'}`); for (const [k, L, w] of rows.slice(0, +(o.show || 40))) { const s = []; for (const [t] of L) s.at(-1) && t - s.at(-1)[1] < step * 1.6 ? (s.at(-1)[1] = t) : s.push([t, t]); console.log('  ', k.padEnd(52), w.toFixed(1).padStart(5), 'cm ', s.slice(0, o.all ? 99 : 5).map(([a, b]) => `${a.toFixed(1)}-${b.toFixed(1)}`).join(' ')) }
}
console.log(bad ? `${bad} times somebody goes through something or misses his grip` : `${scenesSeen} scenes, nobody goes through anything`); process.exitCode = bad ? 1 : 0
