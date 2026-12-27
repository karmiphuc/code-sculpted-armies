// Men against things and against each other. Every limb and weapon is a rod with a thickness, every thing on the field its real mesh; each scene is played
// as the film plays it. It fails when anybody goes through anything, or when a hand is not on what it works at.
// node eras/tools/touch.mjs [scenes=mortar,howitzer] [step=0.1: a scene with a crew is looked at in every one of its 60 poses a second] [min=2.5] [all=1: every span of time]
// place=1: for every thing that stands in somebody's way the nearest free place, written as it stands in scenes.mjs
// js=... changes the program first (contract.mjs plants its faults so); secs=6 plays only so much of a scene; army=east, men=5 (other men), turn=137 (the crew turned and moved) play it with others; hash=1 prints one number for all that was played: the same on every run
// Who has a stand at a thing (its contract, eras/src/04zw0-contact.js) is asked more: a hand is on the very grip it works at, within 2 cm and from the side the
// contract names; no joint is bent further than a man can; what he carries is held, goes through nobody and nothing, and into a hole only by its mouth.
// A thing from before the contracts needs nothing: it is solid from the start. What may be walked on stands in SOFT. A hand that must be on a thing stands in HANDS.
import { bundle } from './bundle.mjs'
import { openGame, skin } from '../../tools/look/gauge.mjs'
import { man, joints, LIMIT } from './hands.mjs'
import { scenes } from './scenes.mjs'
import { placed } from './stage.mjs'
import crypto from 'node:crypto'
export const SOFT = new Set(['rfTrodden', 'rfPath', 'rfCrater', 'rfCraterBig', 'rfCraterSmall', 'rfBrass', 'rfRuts', 'rfPrints', 'rfDebris', 'rfLane', 'rfDrone', 'rfRubble', 'rfStreet'])
// plan => [hand, what: a thing of the scene | 'litter' | 'held', from, to in his plan, how far the middle of the fist may be from its surface]
export const HANDS = {
  bear: [['L', 'litter', 0.5, 20, 3.2], ['R', 'litter', 0.5, 20, 3.2]],
}
// Holes in the ground, their half width: nothing stands over them. What lies about counts where it is higher than 12 cm
const PIT = { rfCraterBig: 90, rfCrater: 62, rfCraterSmall: 32 }, LIES = new Set(['rfDebris', 'rfRubble'])
const CM = 0.00655, o = Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), rough = +(o.step || 0.1), min = +(o.min || 2.5), g = openGame(process.env.SRC || bundle()), X = g.X, J = g.T.J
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
  const r = d.rf, h = r.heldNow, how = r.held; if (r.nade === 'fist') { const M = d.B.slice(18 * 12, 19 * 12), t = put(M, X('rfHigh')), H = rods(d)[1].R, l = Math.hypot(...sub(H, t)); return l > 4.5 ? [['hand R does not hold his grenade, cm away:', l]] : [] } if (!h || !HELD[r.thing] || (r.heldT ?? 9) < 0.45) return []; const M = mesh(HELD[r.thing]), [W, at] = h, to = (p) => { const v = sub(p, at); return [W[0] * v[0] + W[1] * v[1] + W[2] * v[2], W[3] * v[0] + W[4] * v[1] + W[5] * v[2], W[6] * v[0] + W[7] * v[1] + W[8] * v[2]] }
  const [L, H] = rods(d), near = (a, b, rad) => Math.min(...[...M].map(([, q]) => away(q, to(a), to(b), rad))), out = [], hands = how === 'both' ? ['L', 'R'] : how === 'L' || how === 'R' ? [how] : how === 'chest' && r.thing === 'shell' ? ['L', 'R'] : []
  if (how === 'chest' && r.thing === 'glass') return out // (it hangs)
  for (const k of hands) { const g = near(H[k], H[k], 30); if (g > (r.thing === 'shell' ? 5.5 : 4.6)) out.push([`hand ${k} does not hold his ${r.thing}, cm away:`, g > 1e8 ? 30 : g]) }
  for (const [n, a, b, rad] of L) { if (/thigh|shin|foot|rifle/.test(n)) continue; const e = /forearm/.test(n) ? 0.8 : 1, g = near(a, add(a, sub(b, a), e), rad); if (rad - g > min) out.push([`${n} in his own ${r.thing}`, rad - g]) }
  return out
}
// Bone 18 as if its thing were built at its own middle (it is built 300 cm up: rfHigh)
const heldAt = (B) => { const M = B.slice(18 * 12, 19 * 12), t = put(M, X('rfHigh')); M[3] = t[0], M[7] = t[1], M[11] = t[2]; return M }
// The kit moves corners about where cloth meets limbs. What is carried must be drawn as it was built: how far is any of its corners from where it belongs?
function outOfShape(m) { const F = m.F, B = m.d.B; F.V && skin(F, B, F.V); let far = 0; for (let v = 0; v < F.total; v++) { if (!/^gear\/(bomb|shell|glass|pad|sticks)/.test(F.who[v])) continue; const q = put(B.subarray(F.A[v] * 12, F.A[v] * 12 + 12), [F.P[v * 3], F.P[v * 3 + 1], F.P[v * 3 + 2]]); far = Math.max(far, Math.hypot(q[0] - F.V[v * 3], q[1] - F.V[v * 3 + 1], q[2] - F.V[v * 3 + 2])) } return far }
// ----- What a contract asks of a man at his stand -----
function contact(u, now, solids, T, shotsOf, note, place) {
  const { claims, joints: bent, item: it } = u.duty, me = `${u.m.q.role}${u.m.i}`, own = u.m.q.post?.split('.')[0], thing = solids.find((s) => s.n === own), deg = 180 / Math.PI, M = it && it.M, I = it && item(it.n), out = (p) => place(u.m, u.k, put(M, p)), ways = u.m.d.rf.duty.ways; let holds = 0
  claims.forEach((q, h) => {
    const H = u.H['LR'[h]], side = 'LR'[h]; if (!q) return; let at, from = null
    if (!thing) return void note(`${me} works at ${own}, which is not there`, T, 99)
    if (q.on === 'duty') { const w = X('rfMarkAt')(own, q.grip, T, shotsOf(thing.p)); at = turned(w.at, thing.p.a, thing.p.at), from = w.from && turned(w.from, thing.p.a, [0, 0, 0]) }
    else { const w = ways[q.i], y = X('rfWayAt')(w, u.t), mark = X('rfMarks')(w.thing)[q.grip]; at = it && it.i === q.i ? out(mark.at) : turned(add(y.at, y.y, mark.at[1]), thing.p.a, thing.p.at) }
    const l = Math.hypot(...sub(H, at)), name = q.on === 'duty' ? own + '.' + q.grip : ways[q.i].thing + '.' + q.grip
    if (l > GRIP) note(`${me} hand ${side} is not on ${name}, cm away:`, T, l); else if (it && q.on === 'carried' && it.i === q.i) holds++
    if (from) { const e = u.L.find((r) => r[0] === 'forearm ' + side), v = sub(e[1], e[2]), a = Math.acos(Math.max(-1, Math.min(1, dot(v, from) / Math.hypot(...v) / Math.hypot(...from)))) * deg; if (a > FROM) note(`${me} hand ${side} comes to ${name} from the wrong side, degrees:`, T, a) }
  })
  bent.forEach((q, h) => { for (const [k, v] of [['back', q.out], ['in', -q.out], ['thumb', q.side], ['little', -q.side], ['roll', q.open < 160 ? Math.abs(q.roll) : 0]]) if (v > LIMIT[k]) note(`${me} wrist ${'LR'[h]} bent (${k}, limit ${LIMIT[k]}), degrees:`, T, v); if (q.open < LIMIT.shut) note(`${me} elbow ${'LR'[h]} shut, degrees:`, T, q.open) })
  // The empty hand is as solid as the rest of him
  claims.forEach((q, h) => { if (q) return; const H = u.H['LR'[h]]; if (u.duty.goals[h].some((p) => Math.hypot(...sub(H, place(u.m, u.k, p))) < 9.5)) return; for (const s of solids) for (const [m, B] of s.parts) { const v = undo(B, s.to(H)), d = away(m, v, v, 3.5); if (3.5 - d > HAND) note(`${me} hand ${'LR'[h]} in ${s.n}`, T, 3.5 - d) } })
  // Hands and other men: two fists may lie one above the other on one bomb, nothing else
  for (const h of 'LR') for (const v of now) { if (v === u) continue; for (const [n, p, q, r] of v.L) { const deep = (n === 'head' ? HELMET : r) + 3.5 - segSeg(u.H[h], u.H[h], p, q)[0]; if (deep > min) note(`${me} hand ${h} in ${v.m.q.role || 'rifle'}${v.m.i} ${n}`, T, deep); if (n === 'head') for (const [m, c, e, w] of u.L) { if (!m.endsWith(h) || !/arm/.test(m)) continue; const into = HELMET + w - segSeg(c, e, p, q)[0]; if (into > min) note(`${me} ${m} in ${v.m.q.role || 'rifle'}${v.m.i} helmet`, T, into) } } for (const k of 'LR') { const deep = 6.4 - Math.hypot(...sub(u.H[h], v.H[k])); if (deep > 0 && v.m.i > u.m.i) note(`${me} hand ${h} in ${v.m.q.role || 'rifle'}${v.m.i} hand ${k}`, T, deep) } }
  if (!it) return false
  if (it.bent > 0.5) for (let i = 0; i < 3; i++) note(`${it.n} of ${me} is drawn out of shape:`, T + i / 60, it.bent)
  // What he carries: held by somebody, or on its way down a hole; through nothing; through nobody
  const pts = I.T.flat().map((v) => out(v)), a = out([0, I.ends[0] + I.r, 0]), z = out([0, I.ends[1] - I.r, 0]); let enters = false, gone = false
  for (const s of solids) {
    const C = s.p && X('rfObjects')[s.n]; if (C && C.openings !== 'none') for (const [n, w] of Object.entries(C.openings)) { if (w.takes !== it.n) continue; const g_ = X('rfMarkAt')(s.n, n, T, shotsOf(s.p)); let wide = 0, slim = 99, up = 0; for (const p0 of pts) { const p = sub(s.to(p0), g_.at), deep = dot(p, g_.bar); if (deep < 0.2) up++; if (deep < 0.2 || deep > w.deep) continue; const l = Math.hypot(...sub(p, g_.bar.map((c) => c * deep))); wide = Math.max(wide, l), slim = Math.min(slim, l) } if (wide && wide < g_.r) enters = true, gone = !up; else if (slim < g_.r) note(`${it.n} goes into ${s.n} aslant, cm from the middle of its ${n} (hole ${g_.r}):`, T, wide) }
    let n = 0; for (const [q, B] of s.parts) for (let i = 0; i < pts.length; i += 3) { const t = [0, 1, 2].map((c) => undo(B, s.to(pts[i + c]))), c = new Set(); for (const v of t) for (const k of q.cells.get(v.map((x) => Math.floor(x / CELL)).join()) || []) c.add(k); for (const k of c) { const f = q.tris[k]; if (hits(t[0], t[1], ...f) || hits(t[1], t[2], ...f) || hits(t[2], t[0], ...f)) { n++; break } } } n > 1 && note(`${it.n} of ${me} goes through ${s.n}, faces:`, T, n)
  }
  // (a heavy thing may lie on a palm that does not close round it: the hand is at its skin)
  if (!holds) for (const h of 'LR') { const l = segSeg(u.H[h], u.H[h], a, z)[0] - I.r; if (l > 1 && l < 6.5) holds++ }
  if (!holds && !enters) note(`${it.n} of ${me} hangs in the air`, T, 9)
  for (const v of now) for (const [n, p, q, r] of v.L) { if (/forearm/.test(n) || n === 'rifle' && v === u) continue; const deep = r + I.r - segSeg(a, z, p, q)[0]; if (deep > min) note(`${it.n} of ${me} in ${v === u ? 'his own' : `${v.m.q.role || 'rifle'}${v.m.i}`} ${n}`, T, deep) }
  return gone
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
o.js && X(`(()=>{${o.js};rfMarked.clear();return 1})()`)
const posts = JSON.parse(X('rfPosts()')), sum = crypto.createHash('sha1'), GRIP = 2, FROM = 75, HAND = 1, HELMET = 13.5
const undo = (M, v) => { const w = [v[0] - M[3], v[1] - M[7], v[2] - M[11]]; return [0, 1, 2].map((c) => M[c] * w[0] + M[4 + c] * w[1] + M[8 + c] * w[2]) }, put = (M, v) => [0, 4, 8].map((r) => M[r] * v[0] + M[r + 1] * v[1] + M[r + 2] * v[2] + M[r + 3])
const loose = new Map(), item = (n) => { if (!loose.has(n)) { const p = X('new KnPen(1)'), T = []; X(`rfObjects.${n}.build`)(p); for (let i = 0; i < p.I.length; i += 3) T.push([0, 1, 2].map((c) => [0, 1, 2].map((k) => p.P[p.I[i + c] * 3 + k]))); const ys = T.flat().map((v) => v[1]); loose.set(n, { T, r: Math.max(...T.flat().map((v) => Math.hypot(v[0], v[2]))), ends: [Math.min(...ys), Math.max(...ys)] }) } return loose.get(n) }
let bad = 0, scenesSeen = 0
for (const [name, said] of Object.entries(scenes)) {
  const c = placed({ ...said, ...(o.secs ? { secs: Math.min(said.secs, +o.secs) } : {}), ...(o.army ? { armies: [o.army, o.army] } : {}), ...(o.turn && said.crew ? { crew: [said.crew[0], said.crew[1] + o.turn / 90, said.crew[2] - o.turn / 70, said.crew[3] + +o.turn], props: [] } : {}) }, posts), step = (c.crews || (c.crew ? [c.crew] : [])).some(([n]) => posts.things[n].grips || Object.values(posts.things[n].stands).some((q) => q.left || q.gives)) ? 1 / 60 : rough; if (o.scenes ? !o.scenes.split(',').includes(name) : !(c.props || (c.men || []).some((m) => m[4]?.ride))) continue; scenesSeen++; X(c.js || '1')
  const props = (c.props || []).map(([n, x, z, turn, gun]) => ({ n, at: [x / CM, 0, z / CM], a: turn * Math.PI / 180, gun, soft: SOFT.has(n) }))
  const men = (c.men || []).map((m, i) => { const q = m[4] || {}, plan = q.plan ? q.plan : 'rifle', { F, P } = man(g, q.role || 'rifle', q.army || c.armies?.[q.team || 0] || 'west', X('rfPlans')[plan] ? plan : plan.startsWith('[') ? plan : `[0,"sink"],${plan}`, 7 + (i + +(o.men || 0)) * 4, (d) => { if (q.ride?.hands) d.rf.restAt = q.ride.hands }); return { i, q, plan, F, d: F.d, P, lag: m[0], at: [m[1] / CM, 0, m[2] / CM], a: m[3] * Math.PI / 180, L: [], way: [] } })
  // A cover stands where the man who uses it is at that second
  for (const m of men) { m.P.walls = () => X('rfCoverOf')(m.P, m.q, m.way); const end = Math.min(m.P.end, (c.from || 0) + c.secs + 0.2 - m.lag); while (m.P.t < end) { m.P.tick(1 / 60); m.way.push([m.P.x, m.P.z, m.P.yaw]); const n = m.way.length; if (n % Math.round(step * 60) === 0) { const r = m.d.rf, w = r.duty && r.carries; m.L.push([m.P.t, ...rods(m.d), r.dead ? 1 : 0, r.duty ? { claims: X('rfClaims')(r), goals: X('rfGoals')(r), joints: joints(g, m.d), arms: r.held === 'chest' && r.heldNow ? [...r.heldNow[1]] : null, item: w && { n: w.thing, i: r.duty.ways.indexOf(w), M: heldAt(m.d.B), bent: m.L.length % 15 ? 0 : outOfShape(m) } } : null, holding(m.d)]); o.hash && sum.update(Buffer.from(Float32Array.from(m.d.B).buffer)) } } }
  for (const m of men) if (m.q.be) { const w = m.way[Math.min(Math.round(m.q.be * 60), m.way.length - 1)], p = turned([w[0], 0, w[1]], m.a, [0, 0, 0]); m.at = sub(m.at, p) }
  for (const m of men) if (m.q.cover && m.way.length) { const w = m.way[Math.min(Math.round(m.q.at * 60), m.way.length - 1)], y = w[2]; props.push({ n: m.q.cover, at: turned([w[0] + Math.sin(y) * (m.q.ahead ?? 44), 0, w[1] + Math.cos(y) * (m.q.ahead ?? 44)], m.a, m.at), a: m.a + y, own: m.i }) }
  const place = (m, k, p) => { const w = m.way[Math.min(Math.round((m.L[k][0]) * 60) - 1, m.way.length - 1)]; let base = m; if (m.q.ride?.prop != null) { const g_ = props[m.q.ride.prop], r = m.q.ride.at; return turned(turned(turned(p, w[2], [w[0], 0, w[1]]), m.q.ride.turn || 0, r), g_.a, g_.at) } if (m.q.ride) { base = men[m.q.ride.on]; const v = base.way[Math.min(Math.round(m.L[k][0] * 60) - 1, base.way.length - 1)], y = 0; return turned(turned(add(p, [0, m.q.ride.y || 0, 0]), v[2], [v[0], 0, v[1] + 0]).map((q, i) => q + (i === 1 ? y : 0) + [Math.sin(v[2]) * m.q.ride.ahead, 0, Math.cos(v[2]) * m.q.ride.ahead][i]), base.a, base.at) } return turned(turned(p, w[2], [w[0], 0, w[1]]), m.a, m.at) }
  const found = new Map(), note = (key, t, deep) => { const r = found.get(key) || found.set(key, []).get(key); r.push([t, deep]) }
  const things = props.filter((p) => !p.soft).map((p) => ({ ...p, mesh: mesh(p.n) })), carried = men.find((m) => m.q.role === 'casualty'), who = (m) => `${m.q.role || 'rifle'}${m.i}`
  // A thing is fired by one man (props: his number), as in the film: when his shots do not reach it, it stands dead while others make the smoke
  const booms = (m) => (m ? m.P.fx.filter((f) => f.kind === 'boom').map((f) => f.t + m.lag) : []), shotsOf = (p) => (p.gun == null ? [] : booms(men[p.gun])); const crewed = c.crews || (c.crew ? [c.crew] : []); for (const [n] of crewed) { const own = men.filter((m) => m.q.post?.startsWith(n + '.')), it = props.find((p) => p.n === n); if (own.some((m) => booms(m).length) && !shotsOf(it).length) for (let t = 0; t < 0.3; t += step) note(`the shots of ${who(own.find((m) => booms(m).length))} do not reach ${n}`, (c.from || 0) + t, 99) }
  const B = new Float32Array(26 * 12), inv = (p, a, at) => turned(sub(p, at), -a, [0, 0, 0])
  // Nobody fires at his own: from the muzzle 45 m ahead no man of his side stands within a hand's breadth of the line
  for (const m of men) if (m.way.length && !(m.q.ride?.at?.[1] > 100)) /* (from a window he shoots over them) */ for (const [t, e] of m.P.log) { if (!/^(fire|launch|dmr)/.test(String(e))) continue; const T = t + m.lag; if (T < (c.from || 0) || T > (c.from || 0) + c.secs) continue; const w = m.way[Math.min(Math.round(t * 60) - 1, m.way.length - 1)]; if (!w) continue; const at = turned(turned([0, 0, 0], w[2], [w[0], 0, w[1]]), m.a, m.at), y = w[2] + m.a, d = [Math.sin(y), Math.cos(y)]
    for (const q of men) { if (q === m || (q.q.team || 0) !== (m.q.team || 0) || q.q.ride) continue; const v = q.way[Math.max(0, Math.min(Math.round((T - q.lag) * 60) - 1, q.way.length - 1))]; if (!v) continue; const p = turned(turned([0, 0, 0], v[2], [v[0], 0, v[1]]), q.a, q.at), x = p[0] - at[0], z = p[2] - at[2], on = x * d[0] + z * d[1], off = Math.abs(x * d[1] - z * d[0]); if (on > 60 && on < 4500 && off < 38 && !(q.L.at(-1)?.[3])) for (let i = 0; i < 3; i++) note(`${who(m)} fires at his own ${who(q)}, cm beside him:`, T + i * step, 38 - off) } }
  // Nor into a wall before his muzzle: the first 4 m of the barrel's line are free (his own cover he shoots over)
  for (const m of men) for (const [t, e] of m.P.log) { if (!/^(fire|dmr)/.test(String(e))) continue; const T = t + m.lag, k = Math.min(Math.round(t / step) - 1, m.L.length - 1); if (k < 0 || T < (c.from || 0) || T > (c.from || 0) + c.secs) continue; const R = m.L[k][1].find((r) => r[0] === 'rifle'); if (!R) continue; const a = place(m, k, R[1]), b = place(m, k, R[2]), l = Math.hypot(...sub(b, a)), z = add(b, sub(b, a), 400 / l)
    for (const p of things) { if (/Hedgehog|Pole|Wire/.test(p.n)) continue; const A = inv(b, p.a, p.at), Z = inv(z, p.a, p.at); let hit = 0; for (const [, q] of p.mesh) for (const f of q.tris) if (hits(A, Z, ...f)) { hit = 1; break } if (hit) for (let i = 0; i < 3; i++) note(`${who(m)} fires into ${p.n}, cm:`, T + i * step, 99) } }
  let had = null
  for (let T = c.from || 0; T < (c.from || 0) + c.secs; T += step) {
    const now = men.map((m) => { const k = Math.min(Math.round((T - m.lag) / step) - 1, m.L.length - 1); if (k < 0) return null; /* (when his plan has ended he stays as he is, in the film too) */ const [t, L, H, dead, duty] = m.L[k]; return { m, t, k, dead, duty, L: L.map(([n, a, b, r]) => [n, place(m, k, a), place(m, k, b), r]), H: { L: place(m, k, H.L), R: place(m, k, H.R) } } }).filter(Boolean)
    const solids = things.map((p) => { const parts = []; B.fill(0); for (let b = 0; b < 26; b++) B[b * 12] = B[b * 12 + 5] = B[b * 12 + 10] = 1; X('rfPropMoves')[p.n]?.(B, T, shotsOf(p)); for (const [b, q] of p.mesh) B[b * 12 + 7] > -400 && parts.push([q, B.slice(b * 12, b * 12 + 12)]); return { n: p.n, p, own: p.own, to: (v) => inv(v, p.a, p.at), parts } })
    if (carried) { const u = now.find((q) => q.m === carried); if (u) { const M = mesh('rfLitter'), b0 = men[carried.q.ride.on], v = b0.way[Math.min(Math.round(u.t * 60) - 1, b0.way.length - 1)], o0 = place(carried, u.k, [0, 0, 0]); solids.push({ n: 'litter', to: (p) => inv(p, b0.a + v[2], o0), parts: [...M].map(([, q]) => [q, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]]) }) } }
    for (const u of now) for (const [n, w] of u.m.L[u.k][5]) note(`${who(u.m)} ${n}`, T, w)
    for (const u of now) for (const s of solids) {
      if (s.n === 'litter' && u.m === carried) continue; const works = [...(HANDS[u.m.plan] || []), ...(u.m.q.touch || [])].filter((h) => h[1] === s.n)
      for (const [n, a, b, r] of u.L) { if (s.own === u.m.i && /forearm|rifle|upper/.test(n)) continue; const A = s.to(a), Z = s.to(b); for (const [q, m] of s.parts) { const p0 = undo(m, A), p1 = undo(m, Z), l = Math.hypot(...sub(p1, p0)), e = /forearm/.test(n) && (works.length || u.duty && u.m.q.post?.startsWith(s.n + '.')) ? 0.72 : 1; const d = holes(s.n, p0, add(p0, sub(p1, p0), e), m).reduce((w, [x, y]) => Math.min(w, away(q, x, y, r)), 1e9); if (r - d > min && d < 1e8) note(`${who(u.m)} ${n} in ${s.n}`, T, r - d) } }
      for (const [h, , t0, t1, far] of works) if (u.t >= t0 && u.t <= t1) { const p = s.to(u.H[h]); let d = 1e9; for (const [q, m] of s.parts) { const v = undo(m, p); d = Math.min(d, away(q, v, v, 30)) } if (d > far) note(`${who(u.m)} hand ${h} is not on ${s.n}, cm away:`, T, d > 1e8 ? 30 : d) }
    }
    // Nothing comes out of nowhere or goes into nothing: what a man begins to carry was a moment ago in another's hands or at a place its contract names, and what he no longer has is with another or down a hole
    if (crewed.length) { const has = new Map(now.filter((u) => u.duty?.item).map((u) => [u.m, { ...u.duty.item, at: place(u.m, u.k, put(u.duty.item.M, [0, 0, 0])) }])), by = (p, L) => L.some((q) => Math.hypot(...sub(p, q)) < 3), rest = things.flatMap((p) => { const C = X('rfObjects')[p.n]; return C?.places ? Object.keys(C.places).map((n) => turned(X('rfMarks')(p.n)[n].at, p.a, p.at)) : [] }).concat(now.flatMap((u) => { const q = u.m.L[u.k - 1]?.[4]?.arms; return q ? [place(u.m, u.k - 1, q)] : [] })) // (or it lay in his own arms)
      if (had) { for (const [m, q] of has) { const was = had.get(m); if (!(was && was.i === q.i) && !by(q.at, [...rest, ...[...had].filter(([o]) => o !== m).map(([, v]) => v.at)])) for (let i = 0; i < 3; i++) note(`${q.n} of ${who(m)} comes out of nowhere`, T + i * step, 99) }
        for (const [m, q] of had) { const is = has.get(m); if (is && is.i === q.i || q.deep || by(q.at, [...has].filter(([o]) => o !== m).map(([, v]) => v.at))) continue; for (let i = 0; i < 3; i++) note(`${q.n} of ${who(m)} is gone, and nobody has it`, T + i * step, 99) } }
      had = has }
    for (const u of now) if (u.duty) { const deep = contact(u, now, solids, T, shotsOf, note, place); if (deep && had?.has(u.m)) had.get(u.m).deep = 1 }
    for (let i = 0; i < now.length; i++) for (let j = i + 1; j < now.length; j++) { const a = now[i], b = now[j]; if (Math.hypot(...sub(a.L[0][1], b.L[0][1])) > 220) continue; for (const p of a.L) for (const q of b.L) { if (p[0] === 'rifle' && q[0] === 'rifle') continue; const d = segSeg(p[1], p[2], q[1], q[2])[0], deep = p[3] + q[3] - d; if (deep > min) note(`${who(a.m)} ${p[0]} in ${who(b.m)} ${q[0]}`, T, deep) } }
  }
  const lying = props.filter((p) => p.soft && (PIT[p.n] || LIES.has(p.n))).map((p) => ({ ...p, mesh: mesh(p.n) })), field = [...things, ...lying]
  for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) { const a = field[i], b = field[j]; if (a.soft && b.soft && (PIT[a.n] || PIT[b.n])) continue; if (meets(a, a.at, b)) for (let t = 0; t < 0.3; t += step) note(`${a.n} stands in ${b.n} (${(b.at[0] * CM).toFixed(2)}, ${(b.at[2] * CM).toFixed(2)})`, (c.from || 0) + t, 9) }
  if (o.place) {
    const all = men.flatMap((m) => m.L.map((q, i) => [m, i, q])).filter(([m, , q]) => q[0] + m.lag <= (c.from || 0) + c.secs).flatMap(([m, k, q]) => q[1].filter(([n]) => !/forearm|upper|head/.test(n)).map(([n, a, b, r]) => [place(m, k, a), place(m, k, b), r]))
    const size = (p) => { let r = 0; for (const [, q] of p.mesh) for (const t of q.tris) for (const v of t) r = Math.max(r, Math.hypot(v[0], v[2])); return r }, free = (p, at) => { const R = size(p); for (const q of field) if (q !== p && meets(p, at, q)) return false; for (const [a, b, r] of all) { const m = add(a, sub(b, a), 0.5); if (Math.hypot(m[0] - at[0], m[2] - at[2]) > R + 60) continue; const A = inv(a, p.a, at), Z = inv(b, p.a, at); for (const [, q] of p.mesh) if (away(q, A, Z, r + 6) < r + 6) return false } return true }
    for (const p of things) { if (p.own != null || ![...found.keys()].some((k) => k.endsWith(' in ' + p.n) || k.startsWith(p.n + ' ')) || free(p, p.at)) continue; let hit = null; for (let r = 12; r < 420 && !hit; r += 12) for (let i = 0; i < 16 && !hit; i++) { const at = [p.at[0] + Math.sin(i * Math.PI / 8) * r, 0, p.at[2] + Math.cos(i * Math.PI / 8) * r]; if (free(p, at)) hit = at } console.log(`   ${p.n} at ${(p.at[0] * CM).toFixed(2)}, ${(p.at[2] * CM).toFixed(2)} -> ${hit ? (hit[0] * CM).toFixed(2) + ', ' + (hit[2] * CM).toFixed(2) : 'no room within 4 m'}`); hit && (p.at = hit) }
  }
  // A grip that stands in the contract of a stand must be used
  for (const m of men) if (m.q.post) { const [n, st] = m.q.post.split('.'), S = posts.things[n].stands[st]; for (const [side, h] of [['left', 0], ['right', 1]]) if (S[side] && !m.L.some((q) => q[4]?.claims[h]?.grip === S[side])) for (let t = 0; t < 0.3; t += step) note(`${who(m)} never has his ${side} hand on ${n}.${S[side]}`, (c.from || 0) + t, 99)
    // (and all the while its contract says he works there: S.works, seconds from and to)
    else if (S[side] && S.works) for (const q of m.L) if (q[0] >= S.works[0] && q[0] <= Math.min(S.works[1], (c.from || 0) + c.secs) && q[4]?.claims[h]?.grip !== S[side]) note(`${who(m)} takes his ${side} hand off ${n}.${S[side]}`, q[0] + m.lag, 99) }
  const rows = [...found].map(([k, L]) => [k, L, Math.max(...L.map((q) => q[1]))]).filter(([k, L]) => L.length * step >= (/bent|shut|does not hold his/.test(k) || !crewed.length ? 0.15 : 0.03)).sort((a, b) => b[2] * b[1].length - a[2] * a[1].length); bad += rows.length
  console.log(`== ${name}: ${rows.length ? rows.length + ' faults' : 'clean'}`); for (const [k, L, w] of rows.slice(0, +(o.show || 40))) { const s = []; for (const [t] of L) s.at(-1) && t - s.at(-1)[1] < step * 1.6 ? (s.at(-1)[1] = t) : s.push([t, t]); console.log('  ', k.padEnd(52), w.toFixed(1).padStart(5), /degrees|faces|never/.test(k) ? '   ' : 'cm ', s.slice(0, o.all ? 99 : 5).map(([a, b]) => `${a.toFixed(1)}-${b.toFixed(1)}`).join(' ')) }
}
o.hash && console.log('played:', sum.digest('hex').slice(0, 16))
console.log(bad ? `${bad} times somebody goes through something or misses his grip` : `${scenesSeen} scenes, nobody goes through anything`); process.exitCode = bad ? 1 : 0
