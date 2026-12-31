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
import { joints, LIMIT } from './hands.mjs'
import { scenes } from './scenes.mjs'
import { over, placed, played } from './stage.mjs'
import { rodsOf, segSeg } from './rods.mjs'
import crypto from 'node:crypto'
export const SOFT = new Set(['rfTrodden', 'rfPath', 'rfCrater', 'rfCraterBig', 'rfCraterSmall', 'rfBrass', 'rfRuts', 'rfPrints', 'rfDebris', 'rfLane', 'rfDrone', 'rfRubble', 'rfStreet'])
// plan => [hand, what: a thing of the scene | 'litter' | 'held', from, to in his plan, how far the middle of the fist may be from its surface]
export const HANDS = {
  bear: [['L', 'litter', 0.5, 20, 3.2], ['R', 'litter', 0.5, 20, 3.2]],
}
// Holes in the ground, their half width: nothing stands over them. What lies about counts where it is higher than 12 cm
const PIT = { rfCraterBig: 90, rfCrater: 62, rfCraterSmall: 32 }, LIES = new Set(['rfDebris', 'rfRubble'])
const CM = 0.00655, o = Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), rough = +(o.step || 0.1), min = +(o.min || 2.5), g = openGame(process.env.SRC || bundle()), X = g.X, J = g.T.J, rods = rodsOf(J)
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cl = (v) => Math.max(0, Math.min(1, v))
const turned = (p, a, at) => { const s = Math.sin(a), c = Math.cos(a); return [at[0] + p[0] * c + p[2] * s, p[1] + (at[1] || 0), at[2] + p[2] * c - p[0] * s] }
// ----- geometry -----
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
function outOfShape(m) { const F = m.F, B = m.d.B; F.V && skin(F, B, F.V); let far = 0; for (let v = 0; v < F.total; v++) { if (!/^gear\/(bomb|shell|glass|pad|sticks|rf[A-Z]\w*)/.test(F.who[v])) continue; const q = put(B.subarray(F.A[v] * 12, F.A[v] * 12 + 12), [F.P[v * 3], F.P[v * 3 + 1], F.P[v * 3 + 2]]); far = Math.max(far, Math.hypot(q[0] - F.V[v * 3], q[1] - F.V[v * 3 + 1], q[2] - F.V[v * 3 + 2])) } return far }
// What hangs on the bone of his hands, by its builder
const drawn = (F) => { F.gear ??= F.who.find((k) => X('rfThingBuild')[/^gear\/(\w+)/.exec(k)?.[1]]); const k = /^gear\/(\w+)/.exec(F.gear || '')?.[1]; return k ? X('rfThingBuild')[k].of : null }
// ----- What a contract asks of a man at his stand -----
function contact(u, now, solids, T, shotsOf, note, place) {
  const { claims, joints: bent, item: it } = u.duty, me = `${u.m.q.role}${u.m.i}`, own = u.m.q.post?.split('.')[0], thing = solids.find((s) => s.n === own), deg = 180 / Math.PI, M = it && it.M, I = it && item(it.n), out = (p) => place(u.m, u.k, put(M, p)), ways = u.m.d.rf.duty.ways; let holds = 0
  claims.forEach((q, h) => {
    const H = u.H['LR'[h]], side = 'LR'[h]; if (!q) return; let at, from = null
    if (!thing) return void note(`${me} works at ${own}, which is not there`, T, 99)
    if (q.on === 'duty') { const w = X('rfMarkAt')(own, q.grip, T, shotsOf(thing.p)); at = turned(w.at, thing.p.a, thing.p.at), from = w.from && turned(w.from, thing.p.a, [0, 0, 0]) }
    else { const w = ways[q.i], y = X('rfWayAt')(w, u.t), mark = X('rfMarks')(w.thing)[q.grip]; at = it && it.i === q.i ? out(mark.at) : turned(add(y.at, y.y, mark.at[1]), thing.p.a, thing.p.at) }
    const l = Math.hypot(...sub(H, at)), name = q.on === 'duty' ? own + '.' + q.grip : ways[q.i].thing + '.' + q.grip
    if (l > GRIP) { const S = u.L.find((r) => r[0] === 'upper arm ' + side), A = u.L.find((r) => r[0] === 'forearm ' + side), arm = Math.hypot(...sub(S[1], S[2])) + Math.hypot(...sub(A[1], A[2])) + 6, d = Math.hypot(...sub(S[1], at)); note(`${me} hand ${side} is not on ${name}${d > arm + 1 ? ` (${d > arm + 12 ? 'far ' : ''}out of reach: his arm is ${arm.toFixed(0)} cm long; let him stand nearer, bow or turn)` : ' (he could reach it: see the row of his hand at that second, and where the arm comes from)'}, cm away:`, T, l) } else if (it && q.on === 'carried' && it.i === q.i) holds++
    if (from) { const e = u.L.find((r) => r[0] === 'forearm ' + side), v = sub(e[1], e[2]), a = Math.acos(Math.max(-1, Math.min(1, dot(v, from) / Math.hypot(...v) / Math.hypot(...from)))) * deg; if (a > FROM) note(`${me} hand ${side} comes to ${name} from the wrong side, degrees:`, T, a) }
  })
  bent.forEach((q, h) => { for (const [k, v] of [['back', q.out], ['in', -q.out], ['thumb', q.side], ['little', -q.side], ['roll', q.open < 160 ? Math.abs(q.roll) : 0]]) if (v > LIMIT[k]) note(`${me} wrist ${'LR'[h]} bent (${k}, limit ${LIMIT[k]}), degrees:`, T, v); if (q.open < LIMIT.shut) note(`${me} elbow ${'LR'[h]} shut, degrees:`, T, q.open) })
  // The empty hand is as solid as the rest of him
  claims.forEach((q, h) => { if (q) return; const H = u.H['LR'[h]]; if (u.duty.goals[h].some((p) => Math.hypot(...sub(H, place(u.m, u.k, p))) < 9.5)) return; for (const s of solids) for (const [m, B] of s.parts) { const v = undo(B, s.to(H)), d = away(m, v, v, 3.5); if (3.5 - d > HAND) note(`${me} hand ${'LR'[h]} in ${s.n}`, T, 3.5 - d) } })
  // Hands and other men: two fists may lie one above the other on one bomb, nothing else
  for (const h of 'LR') for (const v of now) { if (v === u) continue; for (const [n, p, q, r] of v.L) { const deep = (n === 'head' ? HELMET : r) + 3.5 - segSeg(u.H[h], u.H[h], p, q)[0]; if (deep > min) note(`${me} hand ${h} in ${v.m.q.role || 'rifle'}${v.m.i} ${n}`, T, deep); if (n === 'head') for (const [m, c, e, w] of u.L) { if (!m.endsWith(h) || !/arm/.test(m)) continue; const into = HELMET + w - segSeg(c, e, p, q)[0]; if (into > min) note(`${me} ${m} in ${v.m.q.role || 'rifle'}${v.m.i} helmet`, T, into) } } for (const k of 'LR') { const deep = 6.4 - Math.hypot(...sub(u.H[h], v.H[k])); if (deep > 0 && v.m.i > u.m.i) note(`${me} hand ${h} in ${v.m.q.role || 'rifle'}${v.m.i} hand ${k}`, T, deep) } }
  if (!it) return false
  if (it.drawn !== X('rfObjects')[it.n].build) note(`${me} carries ${it.n} by his plan, but something else is drawn in his hands`, T, 99)
  if (it.bent > 0.5) for (let i = 0; i < 3; i++) note(`${it.n} of ${me} is drawn out of shape:`, T + i / 60, it.bent)
  // What he carries: held by somebody, or on its way down a hole; through nothing; through nobody
  const pts = I.T.flat().map((v) => out(v)), a = out([0, I.ends[0] + I.r, 0]), z = out([0, I.ends[1] - I.r, 0]); let enters = false, gone = false
  for (const s of solids) {
    const C = s.p && X('rfObjects')[s.n]; if (C && C.openings !== 'none') for (const [n, w] of Object.entries(C.openings)) { if (w.takes !== it.n) continue; const g_ = X('rfMarkAt')(s.n, n, T, shotsOf(s.p)); let wide = 0, slim = 99, up = 0; for (const p0 of pts) { const p = sub(s.to(p0), g_.at), deep = dot(p, g_.bar); if (deep < 0.2) up++; if (deep < 0.2 || deep > w.deep) continue; const l = Math.hypot(...sub(p, g_.bar.map((c) => c * deep))); wide = Math.max(wide, l), slim = Math.min(slim, l) } if (wide && wide < g_.r) enters = true, gone = !up; else if (slim < g_.r) note(`${it.n} goes into ${s.n} aslant, cm from the middle of its ${n} (hole ${g_.r}):`, T, wide) }
    let n = 0; for (const [q, B] of s.parts) for (let i = 0; i < pts.length; i += 3) { const t = [0, 1, 2].map((c) => undo(B, s.to(add(pts[i + c], [0, 0.3, 0])))) /* (what stands on a board touches it) */, c = new Set(); for (const v of t) for (const k of q.cells.get(v.map((x) => Math.floor(x / CELL)).join()) || []) c.add(k); for (const k of c) { const f = q.tris[k]; if (hits(t[0], t[1], ...f) || hits(t[1], t[2], ...f) || hits(t[2], t[0], ...f)) { n++; break } } } n > 1 && note(`${it.n} of ${me} goes through ${s.n}, faces:`, T, n)
  }
  // (a heavy thing may lie on a palm that does not close round it: the hand is at its skin)
  if (!holds) for (const h of 'LR') { const l = segSeg(u.H[h], u.H[h], a, z)[0] - I.r; if (l > 1 && l < 6.5) holds++ }
  // Set down, it lies on something: its lowest corners are not more than 1 cm above a face, or above the ground
  if (it.down) { const low = Math.min(...pts.map((p) => p[1])), feet = [...new Map(pts.filter((p) => p[1] < low + 0.5).map((p) => [p.map((v) => v.toFixed(0)).join(), p])).values()].slice(0, 24), gap = Math.min(low, ...feet.map((p) => { let d = 9e9; for (const s of solids) for (const [m, B] of s.parts) { const v = undo(B, s.to(p)); d = Math.min(d, away(m, v, v, 12)) } return d })); if (gap > 1) note(`${it.n} of ${me} was set down on nothing, cm above what is next:`, T, Math.min(gap, 98)) }
  else if (!holds && !enters) note(`${it.n} of ${me} hangs in the air`, T, 99)
  for (const v of now) for (const [n, p, q, r] of v.L) { if (/forearm/.test(n) || n === 'rifle' && v === u) continue; const deep = r + I.r - segSeg(a, z, p, q)[0]; if (deep > min) note(`${it.n} of ${me} in ${v === u ? 'his own' : `${v.m.q.role || 'rifle'}${v.m.i}`} ${n}`, T, deep) }
  return gone
}
// How deep thing p at `at` stands in thing q (cm of its edges behind the faces of the other, 0: free)
function meets(p, at, q) {
  const reach = (t) => (t.reach ??= PIT[t.n] || [...t.mesh].reduce((l, [, m]) => m.tris.reduce((q, f) => f.reduce((r, v) => Math.max(r, Math.hypot(v[0], v[2])), q), l), 0)), far = Math.hypot(p.at === at ? p.at[0] - q.at[0] : at[0] - q.at[0], at[2] - q.at[2]); if (far > reach(p) + reach(q)) return 0
  const to = (v, a, w) => turned(sub(v, w), -a, [0, 0, 0]), low = (t) => (LIES.has(t.n) ? 12 : 3)
  if (PIT[q.n]) { let n = 0; for (const [, m] of p.mesh) for (const t of m.tris) for (const v of t) if (v[1] < 12) { const w = to(turned(v, p.a, at), q.a, q.at); if (Math.hypot(w[0], w[2]) < PIT[q.n]) n++ } return n > 6 ? 99 : 0 }
  if (PIT[p.n]) return meets(q, q.at, { ...p, at })
  let n = 0; for (const [, m] of p.mesh) for (const t of m.tris) { if (Math.max(t[0][1], t[1][1], t[2][1]) < low(p)) continue; const T = t.map((v) => to(turned(v, p.a, at), q.a, q.at)); for (const [, u] of q.mesh) { const c = new Set(); for (const v of T) for (const k of u.cells.get(v.map((x) => Math.floor(x / CELL)).join()) || []) c.add(k); for (const k of c) { const f = u.tris[k]; if (Math.max(f[0][1], f[1][1], f[2][1]) < low(q)) continue; if (hits(T[0], T[1], ...f) || hits(T[1], T[2], ...f) || hits(T[2], T[0], ...f)) { if (++n > 3) return 99; break } } } } return 0
}
o.js && X(`(()=>{${o.js};rfMarked.clear();return 1})()`)
const posts = JSON.parse(X('rfPosts()')), sum = crypto.createHash('sha1'), GRIP = 2, FROM = 75, HAND = 1, HELMET = 13.5
const undo = (M, v) => { const w = [v[0] - M[3], v[1] - M[7], v[2] - M[11]]; return [0, 1, 2].map((c) => M[c] * w[0] + M[4 + c] * w[1] + M[8 + c] * w[2]) }, put = (M, v) => [0, 4, 8].map((r) => M[r] * v[0] + M[r + 1] * v[1] + M[r + 2] * v[2] + M[r + 3])
// The edges of a thing in a man's hands, as it hangs on its bone
const hand = new Map(), inHand = (n) => { if (!hand.has(n)) { const p = X('new KnPen(1)'), E = new Map(); X('rfThingBuild')[n](p); const at = (i) => [0, 1, 2].map((k) => p.P[i * 3 + k]); for (let i = 0; i < p.I.length; i += 3) for (const [x, y] of [[0, 1], [1, 2], [2, 0]]) { const e = [at(p.I[i + x]), at(p.I[i + y])].sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]); E.set(e.flat().map((v) => v.toFixed(2)).join(), e) } hand.set(n, [...E.values()]) } return hand.get(n) }
const loose = new Map(), item = (n) => { if (!loose.has(n)) { const p = X('new KnPen(1)'), T = []; X(`rfObjects.${n}.build`)(p); for (let i = 0; i < p.I.length; i += 3) T.push([0, 1, 2].map((c) => [0, 1, 2].map((k) => p.P[p.I[i + c] * 3 + k]))); const ys = T.flat().map((v) => v[1]); loose.set(n, { T, r: Math.max(...T.flat().map((v) => Math.hypot(v[0], v[2]))), ends: [Math.min(...ys), Math.max(...ys)] }) } return loose.get(n) }
let bad = 0, scenesSeen = 0
for (const [name, said] of Object.entries(scenes)) {
  const c = placed({ ...over(said, o.span), ...(o.secs ? { secs: Math.min(said.secs, +o.secs) } : {}), ...(o.army ? { armies: [o.army, o.army] } : {}), ...(o.turn && said.crew ? { crew: [said.crew[0], said.crew[1] + o.turn / 90, said.crew[2] - o.turn / 70, said.crew[3] + +o.turn], props: [] } : {}) }, posts), crewed = c.crews || (c.crew ? [c.crew] : []), step = crewed.some(([n]) => posts.things[n].grips || Object.values(posts.things[n].stands).some((q) => q.left || q.gives)) ? 1 / 60 : rough; if (o.scenes ? !o.scenes.split(',').includes(name) : !(c.props || (c.men || []).some((m) => m[4]?.ride))) continue; scenesSeen++; X(c.js || '1')
  // The scene as the film plays it (eras/src/04zx-stage.js). What the checks ask of a man is noted at every pose they look at
  const end = (c.from || 0) + c.secs + 0.2, every = Math.round(step * 60), S = played(g, c, { until: end, more: +(o.men || 0), seen: (m, f, F) => {
    if ((f + 1) % every) return; const r = m.d.rf, w = r.duty && r.carries; (m.L ??= new Map()).set(f, [m.P.t, ...rods(m.d), r.dead ? 1 : 0, r.duty ? { claims: X('rfClaims')(r), goals: X('rfGoals')(r), joints: joints(g, m.d), arms: r.held === 'chest' && r.heldNow ? [...r.heldNow[1]] : null, item: w && { n: w.thing, drawn: drawn(F), down: w.down != null && m.P.t >= w.down, i: r.duty.ways.indexOf(w), M: heldAt(m.d.B), bent: m.L.size % 15 ? 0 : outOfShape({ F, d: m.d }) } } : null, holding(m.d), !r.duty && r.thing && r.heldNow ? { n: r.thing, M: m.d.B.slice(18 * 12, 19 * 12) } : null]); o.hash && sum.update(Buffer.from(Float32Array.from(m.d.B).buffer)) } })
  const men = S.men, props = S.things.map((p) => Object.assign(p, { soft: SOFT.has(p.n) })), place = X('rfInScene'); for (const m of men) m.last = Math.max(...m.L.keys()), m.first = Math.min(...m.L.keys())
  // Which of the poses he was looked at in is he in at second T? The same the film shows, to the nearest that was looked at
  const poseOf = (m, T) => { const f = X('rfPoseAt')(m, T), k = Math.round((f + 1) / every) * every - 1; return Math.max(m.first, Math.min(k, m.last)) }
  const found = new Map(), note = (key, t, deep) => { const r = found.get(key) || found.set(key, []).get(key); r.push([t, deep]) }
  const things = props.filter((p) => !p.soft).map((p) => Object.assign(p, { mesh: mesh(p.n) })), carried = men.find((m) => m.q.role === 'casualty'), who = (m) => `${m.d.role || 'rifle'}${m.i}`
  // A thing is fired by one man (props: his number): when his shots do not reach it, it stands dead while others make the smoke
  const booms = (m) => m.P.fx.filter((f) => f.kind === 'boom'), shotsOf = (p) => X('rfShotsOf')(S, p); for (const [n] of crewed) { const own = men.filter((m) => m.q.post?.startsWith(n + '.')), it = props.find((p) => p.n === n); if (own.some((m) => booms(m).length) && !shotsOf(it).length) for (let t = 0; t < 0.3; t += step) note(`the shots of ${who(own.find((m) => booms(m).length))} do not reach ${n}`, (c.from || 0) + t, 99) }
  const inv = (p, a, at) => turned(sub(p, at), -a, [0, 0, 0])
  // Nobody fires at his own: from the muzzle 45 m ahead no man of his side stands within a hand's breadth of the line (from a window he shoots over them)
  const shots = (m, what) => m.P.log.filter(([t, e]) => what.test(String(e)) && t + m.lag >= (c.from || 0) && t + m.lag <= (c.from || 0) + c.secs)
  for (const m of men) if (!(m.q.ride?.at?.[1] > 100)) for (const [t] of shots(m, /^(fire|launch|dmr)/)) { const T = t + m.lag, w = m.raw[X('rfPoseAt')(m, T)], at = place(m, X('rfPoseAt')(m, T), [0, 0, 0]), y = w[2] + m.a, d = [Math.sin(y), Math.cos(y)]
    for (const q of men) { if (q === m || (q.q.team || 0) !== (m.q.team || 0) || q.q.ride) continue; const p = place(q, X('rfPoseAt')(q, T), [0, 0, 0]), x = p[0] - at[0], z = p[2] - at[2], on = x * d[0] + z * d[1], off = Math.abs(x * d[1] - z * d[0]); if (on > 60 && on < 4500 && off < 38 && ![...q.L.values()].at(-1)[3]) for (let i = 0; i < 3; i++) note(`${who(m)} fires at his own ${who(q)}, cm beside him:`, T + i * step, 38 - off) } }
  // A gun laid on sandbags, concrete or the lip of a trench touches it (eras/src/04zw8-rest.js): in the middle of every such stretch no more than 1.5 cm of air, no more than 1 cm into it
  { const near = props.filter((p) => X('rfCoverSize')[p.n] || p.n === 'rfTrench').map((p) => [X('rfTopOf')(p.n), p]); for (const m of men) for (const [a, b] of m.beds || []) { if (b - a < 70) continue; const L = []; for (let f = a + 24; f < b - 24; f += 6) { const T = f / 60 + m.lag; if (T < (c.from || 0) || T > end) continue; const air = m.beds.find((q) => q[0] === a)[6] != null ? X('rfFeetGap')(m, f, near) : X('rfAirAt')(m, f, near); air != null && L.push(air) } if (L.length < 3) continue; const v = L.sort((x, y) => x - y)[L.length >> 1]; if (v > 1.5 || v < (m.beds.find((q) => q[0] === a)[6] != null ? -2 /* (feet press into earth) */ : -1)) for (let t = 0; t < 0.3; t += step) note(`${who(m)} rests his gun on ${v > 0 ? 'air' : 'nothing, it is sunk in'}`, (a + 24) / 60 + m.lag + t, Math.abs(v)) } }
  // Every shot of his goes clear over what his gun lies on: at least 1 cm above it, all the way to its far side
  { const near = props.filter((p) => X('rfCoverSize')[p.n] || p.n === 'rfTrench').map((p) => [X('rfTopOf')(p.n), p]); for (const m of men) for (const q of m.beds || []) { const [a, b] = q; if (b - a < 40) continue; let f = (a + b) >> 1; while (f < b && !m.gun[f]) f++; const T = f / 60 + m.lag; if (!m.gun[f] || T < (c.from || 0) || T > end) continue; const [far, least] = X('rfClears')(m, f, near); if (far > 0 && least < 1) for (let t = 0; t < 0.3; t += step) note(`${who(m)} fires into what his gun lies on, cm into it:`, T + t, 1 - least) } }
  // And who leans on a cover to fire over it (the postures rest, restLow) has his gun on it: more than 2 s of aiming, and free for more than half of it, is told
  for (const m of men) if (!m.lift && m.gun) for (let f = 0, a = null; f <= m.gun.length; f++) { if (m.gun[f]) { a ??= f; continue } if (a == null) continue; const from = a, T = a / 60 + m.lag; a = null; if (f - from < 120 /* (a swing past the end of it) */ || T < (c.from || 0) || T > end - 1.5) continue; const P = m.P.plan.filter((e) => e[0] <= (from + f) / 120 && e[1] === 'post').at(-1); if (P && /^rest(Low)?$/.test(P[2]) && (m.beds || []).reduce((n, q) => n + Math.max(0, Math.min(q[1], f) - Math.max(q[0], from)), 0) < (f - from) / 2) for (let t = 0; t < 0.3; t += step) note(`${who(m)} leans on cover, and his gun on nothing`, T + t, 99) }
  // Who is dead lies where he fell
  for (const m of men) { const e = !m.lift && m.raw && m.P.plan.find((q) => q[1] === 'die'), k = e ? Math.round(e[0] * 60) + 1 : 0, w = e && m.raw[k]; if (!w) continue; for (let i = k + 1; i < m.raw.length; i++) { const l = Math.hypot(m.raw[i][0] - w[0], m.raw[i][1] - w[1]), T = i / 60 + m.lag; if (l < 80 || T < (c.from || 0) || T > end) continue; for (let t = 0; t < 0.3; t += step) note(`${who(m)} is dead and moves on, cm:`, T + t, l); break } }
  // Nor into a wall before his muzzle: the first 4 m of the barrel's line are free
  for (const m of men) for (const [t] of shots(m, /^(fire|dmr)/)) { const T = t + m.lag, k = poseOf(m, T), G = m.L.get(k)[1].find((r) => r[0] === 'rifle'); if (!G) continue; const a = place(m, k, G[1]), b = place(m, k, G[2]), z = add(b, sub(b, a), 400 / Math.hypot(...sub(b, a)))
    for (const p of things) { if (/Hedgehog|Pole|Wire/.test(p.n)) continue; const A = inv(b, p.a, p.at), Z = inv(z, p.a, p.at); if ([...p.mesh].some(([, q]) => q.tris.some((f) => hits(A, Z, ...f)))) for (let i = 0; i < 3; i++) note(`${who(m)} fires into ${p.n}, cm:`, T + i * step, 99) } }
  let had = null
  for (let T = c.from || 0; T < (c.from || 0) + c.secs; T += step) {
    const now = men.map((m) => { const k = poseOf(m, T), [t, L, H, dead, duty] = m.L.get(k); return { m, t, k, dead, duty, L: L.map(([n, a, b, r]) => [n, place(m, k, a), place(m, k, b), r]), H: { L: place(m, k, H.L), R: place(m, k, H.R) } } })
    const solids = things.map((p) => { const parts = [], B = X('rfThingBones')(S, p, T); for (const [b, q] of p.mesh) B[b * 12 + 7] > -400 && parts.push([q, B.slice(b * 12, b * 12 + 12)]); return { n: p.n, p, own: p.own, to: (v) => inv(v, p.a, p.at), parts } })
    if (carried) { const u = now.find((q) => q.m === carried), w = carried.raw[u.k], o0 = place(carried, u.k, [0, 0, 0]); solids.push({ n: 'litter', to: (p) => inv(p, carried.a + w[2], o0), parts: [...mesh('rfLitter')].map(([, q]) => [q, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]]) }) }
    for (const u of now) for (const [n, w] of u.m.L.get(u.k)[5]) note(`${who(u.m)} ${n}`, T, w)
    // Who pulls a wounded man has both fists on the straps of his vest (eras/src/04zw9-rescue.js): no further off than a fist is thick
    for (const w of now) if (w.m.q.role === 'wounded' && w.m.q.ride && !(T > w.m.q.ride.till + 0.9 /* (laid down) */)) { const h = now.find((q) => q.m === men[w.m.q.ride.on]), B = w.m.B[w.k], [x, y, z] = X('rfVestStrap'); const mate = w.m.q.ride.with != null && now.find((q) => q.m === men[w.m.q.ride.with]); /* (two pull him, facing away: each has one hand on him) */ for (const [n, e, u] of mate ? [['R', -1, h], ['L', 1, mate]] : [['L', 1, h], ['R', -1, h]]) { if (!u) continue; const s = place(w.m, w.k, [0, 4, 8].map((r) => B[36 + r] * e * x + B[37 + r] * y + B[38 + r] * z + B[39 + r]).map((v, i) => (i === 1 ? v - (w.m.lift || 0) : v))), d = Math.hypot(...sub(u.H[n], s)); if (d > 6.5) note(`${who(u.m)} hand ${n} is not on the vest of ${who(w.m)}, cm away:`, T, d) } }
    for (const u of now) for (const s of solids) {
      if (s.n === 'litter' && u.m === carried) continue; const works = [...(HANDS[u.m.plan] || []), ...(u.m.q.touch || [])].filter((h) => h[1] === s.n)
      for (const [n, a, b, r] of u.L) { if (s.own === u.m.i && /forearm|rifle|upper/.test(n)) continue; const A = s.to(a), Z = s.to(b); for (const [q, m] of s.parts) { const p0 = undo(m, A), p1 = undo(m, Z), l = Math.hypot(...sub(p1, p0)), e = /forearm/.test(n) && (works.length || u.duty && u.m.q.post?.startsWith(s.n + '.')) ? 0.72 : 1; const d = holes(s.n, p0, add(p0, sub(p1, p0), e), m).reduce((w, [x, y]) => Math.min(w, away(q, x, y, r)), 1e9); if (r - d > (n === 'rifle' ? 1.7 : min) && d < 1e8) note(`${who(u.m)} ${n} in ${s.n}`, T, r - d) } /* (a rifle is a rod of 2 cm: asked for 2.5 like a limb it could go through any wall, and did) */ }
      for (const [h, , t0, t1, far] of works) if (u.t >= t0 && u.t <= t1) { const p = s.to(u.H[h]); let d = 1e9; for (const [q, m] of s.parts) { const v = undo(m, p); d = Math.min(d, away(q, v, v, 30)) } if (d > far) note(`${who(u.m)} hand ${h} is not on ${s.n}, cm away:`, T, d > 1e8 ? 30 : d) }
    }
    // Nothing comes out of nowhere or goes into nothing: what a man begins to carry was a moment ago in another's hands or at a place its contract names, and what he no longer has is with another or down a hole
    if (crewed.length) { const has = new Map(now.filter((u) => u.duty?.item).map((u) => [u.m, { ...u.duty.item, at: place(u.m, u.k, put(u.duty.item.M, [0, 0, 0])) }])), by = (p, L) => L.some((q) => Math.hypot(...sub(p, q)) < 3), rest = things.flatMap((p) => { const C = X('rfObjects')[p.n]; return C?.places ? Object.keys(C.places).map((n) => turned(X('rfMarks')(p.n)[n].at, p.a, p.at)) : [] }).concat(now.flatMap((u) => { const q = u.m.L.get(u.k - every)?.[4]?.arms; return q ? [place(u.m, u.k - every, q)] : [] })) // (or it lay in his own arms)
      if (had) { for (const [m, q] of has) { const was = had.get(m); if (!(was && was.i === q.i) && !by(q.at, [...rest, ...[...had].filter(([o]) => o !== m).map(([, v]) => v.at)])) for (let i = 0; i < 3; i++) note(`${q.n} of ${who(m)} comes out of nowhere`, T + i * step, 99) }
        for (const [m, q] of had) { const is = has.get(m); if (is && is.i === q.i || q.deep || by(q.at, [...has].filter(([o]) => o !== m).map(([, v]) => v.at))) continue; for (let i = 0; i < 3; i++) note(`${q.n} of ${who(m)} is gone, and nobody has it`, T + i * step, 99) } }
      had = has }
    for (const u of now) if (u.duty) { const deep = contact(u, now, solids, T, shotsOf, note, place); if (deep && had?.has(u.m)) had.get(u.m).deep = 1 }
    // What a man without a contract carries (a shell in his arms, a map, field glasses) goes through nobody beside him: its real edges against the others' bodies
    for (const u of now) { const h = u.m.L.get(u.k)[6]; if (!h) continue; let E = null; for (const v of now) { if (v === u || Math.hypot(...sub(u.L[0][1], v.L[0][1])) > 220) continue; E ??= inHand(h.n).map((e) => e.map((p) => place(u.m, u.k, put(h.M, p)))); for (const [n, p, q, r] of v.L) { let deep = -1e9; for (const [a, b] of E) deep = Math.max(deep, r - segSeg(a, b, p, q)[0]); if (deep > min) note(`${h.n} of ${who(u.m)} in ${who(v.m)} ${n}`, T, deep) } } }
    for (let i = 0; i < now.length; i++) for (let j = i + 1; j < now.length; j++) { const a = now[i], b = now[j]; if (Math.hypot(...sub(a.L[0][1], b.L[0][1])) > 220) continue; for (const p of a.L) for (const q of b.L) { if (p[0] === 'rifle' && q[0] === 'rifle') continue; const d = segSeg(p[1], p[2], q[1], q[2])[0], deep = p[3] + q[3] - d; if (deep > min) note(`${who(a.m)} ${p[0]} in ${who(b.m)} ${q[0]}`, T, deep) } }
  }
  const lying = props.filter((p) => p.soft && (PIT[p.n] || LIES.has(p.n))).map((p) => ({ ...p, mesh: mesh(p.n) })), field = [...things, ...lying]
  for (let i = 0; i < field.length; i++) for (let j = i + 1; j < field.length; j++) { const a = field[i], b = field[j]; if (a.soft && b.soft && (PIT[a.n] || PIT[b.n])) continue; if (meets(a, a.at, b)) for (let t = 0; t < 0.3; t += step) note(`${a.n} stands in ${b.n} (${(b.at[0] * CM).toFixed(2)}, ${(b.at[2] * CM).toFixed(2)})`, (c.from || 0) + t, 9) }
  if (o.place) {
    const all = men.flatMap((m) => [...m.L].map(([i, q]) => [m, i, q])).filter(([m, , q]) => q[0] + m.lag <= (c.from || 0) + c.secs).flatMap(([m, k, q]) => q[1].filter(([n]) => !/forearm|upper|head/.test(n)).map(([n, a, b, r]) => [place(m, k, a), place(m, k, b), r]))
    const size = (p) => { let r = 0; for (const [, q] of p.mesh) for (const t of q.tris) for (const v of t) r = Math.max(r, Math.hypot(v[0], v[2])); return r }, free = (p, at) => { const R = size(p); for (const q of field) if (q !== p && meets(p, at, q)) return false; for (const [a, b, r] of all) { const m = add(a, sub(b, a), 0.5); if (Math.hypot(m[0] - at[0], m[2] - at[2]) > R + 60) continue; const A = inv(a, p.a, at), Z = inv(b, p.a, at); for (const [, q] of p.mesh) if (away(q, A, Z, r + 6) < r + 6) return false } return true }
    for (const p of things) { if (p.own != null || ![...found.keys()].some((k) => k.endsWith(' in ' + p.n) || k.startsWith(p.n + ' ')) || free(p, p.at)) continue; let hit = null; for (let r = 12; r < 420 && !hit; r += 12) for (let i = 0; i < 16 && !hit; i++) { const at = [p.at[0] + Math.sin(i * Math.PI / 8) * r, 0, p.at[2] + Math.cos(i * Math.PI / 8) * r]; if (free(p, at)) hit = at } console.log(`   ${p.n} at ${(p.at[0] * CM).toFixed(2)}, ${(p.at[2] * CM).toFixed(2)} -> ${hit ? (hit[0] * CM).toFixed(2) + ', ' + (hit[2] * CM).toFixed(2) : 'no room within 4 m'}`); hit && (p.at = hit) }
  }
  // A grip that stands in the contract of a stand must be used
  for (const m of men) if (m.q.post) { const [n, st] = m.q.post.split('.'), S = posts.things[n].stands[st]; for (const [side, h] of [['left', 0], ['right', 1]]) if (S[side] && ![...m.L.values()].some((q) => q[4]?.claims[h]?.grip === S[side])) for (let t = 0; t < 0.3; t += step) note(`${who(m)} never has his ${side} hand on ${n}.${S[side]}`, (c.from || 0) + t, 99)
    // (and all the while its contract says he works there: S.works, seconds from and to)
    else if (S[side] && S.works) for (const q of m.L.values()) if (q[0] >= S.works[0] && q[0] <= Math.min(S.works[1], (c.from || 0) + c.secs) && q[4]?.claims[h]?.grip !== S[side]) note(`${who(m)} takes his ${side} hand off ${n}.${S[side]}`, q[0] + m.lag, 99) }
  const rows = [...found].map(([k, L]) => [k, L, Math.max(...L.map((q) => q[1]))]).filter(([k, L]) => L.length * step >= (/ rifle in rf/.test(k) ? 0.35 /* (a barrel that brushes an edge on its way up is let go for a third of a second) */ : /bent|shut|does not hold his/.test(k) || !crewed.length ? 0.15 : 0.03)).sort((a, b) => b[2] * b[1].length - a[2] * a[1].length); bad += rows.length
  console.log(`== ${name}: ${rows.length ? rows.length + ' faults' : 'clean'}`); for (const [k, L, w] of rows.slice(0, +(o.show || 40))) { const s = []; for (const [t] of L) s.at(-1) && t - s.at(-1)[1] < step * 1.6 ? (s.at(-1)[1] = t) : s.push([t, t]); console.log('  ', k.padEnd(52), (w === 99 ? '' : w.toFixed(1)).padStart(5), w === 99 || /degrees|faces|never/.test(k) ? '   ' : 'cm ', s.slice(0, o.all ? 99 : 5).map(([a, b]) => `${a.toFixed(1)}-${b.toFixed(1)}`).join(' ')) }
}
o.hash && console.log('played:', sum.digest('hex').slice(0, 16))
console.log(bad ? `${bad} times somebody goes through something or misses his grip` : `${scenesSeen} scenes, nobody goes through anything`); process.exitCode = bad ? 1 : 0
