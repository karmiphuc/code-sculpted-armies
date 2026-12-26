// What is drawn against what is drawn: rifle, magazine, arms, head and legs of the grey man, every vertex against the real faces of every other part.
// rifle.mjs tests joints and round stand-in limbs and does not see a forearm in a thigh. This one does.
// node eras/tools/clip.mjs [seeds=7,11,15,19] [from=0] [to=28] [step=0.1] [min=1.5] [plan=dive]
// acts=all [roles=rifle,gunner]: the same for every role in its own dress, in every plan it plays (ACTS in hands.mjs)
// A point is inside when the faces of the other part close round it (winding number above a half). deep = cm to the nearest face.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'
import { bundle } from './bundle.mjs'
import { ACTS, man } from './hands.mjs'
import { openGame, fit, skin } from '../../tools/look/gauge.mjs'
const NAME = ['trunk', 'trunk', 'trunk', 'neck', 'head', 'upper arm L', 'forearm L', 'hand L', 'upper arm R', 'forearm R', 'hand R', 'thigh L', 'shin L', 'foot L', 'thigh R', 'shin R', 'foot R', 'trunk', 'trunk', 'trunk', 'trunk', 'rifle', '', 'magazine', '', 'head']
// What may never be inside what. The hands may touch the gun, neighbours in one limb may touch each other
const LEGS = ['thigh L', 'shin L', 'foot L', 'thigh R', 'shin R', 'foot R'], armL = ['upper arm L', 'forearm L', 'hand L'], armR = ['upper arm R', 'forearm R', 'hand R']
const PAIRS = [['rifle', ['trunk', 'neck', 'head', 'upper arm L', 'forearm L', 'upper arm R', 'forearm R', ...LEGS]], ['magazine', ['trunk', 'upper arm L', 'forearm L', 'upper arm R', 'forearm R', 'hand R', ...LEGS]],
  ...['forearm L', 'hand L', 'forearm R', 'hand R'].map((a) => [a, ['trunk', 'neck', 'head', ...LEGS, ...(a.endsWith('L') ? armR : armL)]]), ['upper arm L', ['trunk', 'head', ...LEGS]], ['upper arm R', ['trunk', 'head', ...LEGS]], ['head', ['trunk']],
  ['thigh L', ['trunk', 'thigh R', 'shin R', 'foot R']], ['thigh R', ['trunk', 'thigh L', 'shin L', 'foot L']], ['shin L', ['trunk', 'thigh L', 'shin R', 'foot R']], ['shin R', ['trunk', 'thigh R', 'shin L', 'foot L']], ['foot L', ['trunk', 'thigh L']], ['foot R', ['trunk', 'thigh R']]]
// Near the joint two neighbours share their skin: [part, solid, bone, reach in cm from its joint that does not count]
const JOINT = { 'upper arm L>trunk': [5, 15], 'upper arm R>trunk': [8, 15], 'thigh L>trunk': [11, 20], 'thigh R>trunk': [14, 20], 'shin L>thigh L': [12, 14], 'shin R>thigh R': [15, 14], 'thigh L>thigh R': [11, 22], 'thigh R>thigh L': [14, 22] }
if (isMainThread) {
  const o = { seeds: '7,11,15,19', from: 0, to: 28, step: 0.1, min: 1.5, ...Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, src = bundle(), rows = new Map(), seeds = o.seeds.split(','), T0 = performance.now()
  if (o.acts) { const jobs = ACTS.filter((a) => !o.roles || o.roles.split(',').includes(a[0])).flatMap((a) => [0, 1].map((half) => ({ act: a, half }))); await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) { const j = jobs.shift(); await new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { src, seed: 7, ...o, ...j } }); w.on('message', (L) => { for (const [k, t, deep, at] of L) { const n = j.act.join(' ') + ': ' + k, r = rows.get(n) || rows.set(n, []).get(n); r.push([t, deep, 7, at]) } ok() }), w.on('error', no) }) } })) }
  else await Promise.all(seeds.flatMap((seed) => [0, 1].map((half) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { src, seed: +seed, half, ...o } }); w.on('message', (L) => { for (const [k, t, deep, at] of L) { const r = rows.get(k) || rows.set(k, []).get(k); r.push([t, deep, +seed, at]) } ok() }), w.on('error', no) }))))
  const list = [...rows].map(([k, L]) => [k, L, L.reduce((a, b) => (b[1] > a[1] ? b : a)), L.reduce((n, q) => n + q[1], 0)]).sort((a, b) => b[3] - a[3])
  for (const [k, L, w] of list) { const ts = [...new Set(L.map((q) => q[0]))].sort((a, b) => a - b), spans = []; for (const t of ts) { const s = spans.at(-1); s && t - s[1] < +o.step * 1.6 ? (s[1] = t) : spans.push([t, t]) } console.log(k.padEnd(o.acts ? 56 : 28), 'deepest', w[1].toFixed(1).padStart(4), `at ${w[0].toFixed(2)} s, man ${w[2]} [${w[3]}]`.padEnd(38), 'in', String(L.length).padStart(4), 'poses:', spans.map((s) => s[0] === s[1] ? s[0].toFixed(1) : s[0].toFixed(1) + '-' + s[1].toFixed(1)).join(' ')) }
  console.log(list.length ? `${list.length} kinds of clipping` : 'nothing inside anything', `${((performance.now() - T0) / 1000).toFixed(0)} s`)
} else {
  const { src, seed, half, from, to, step, min } = workerData, g = openGame(src); g.X('rsHem=0'); workerData.js && g.X(workerData.js); const act = workerData.act, M = act && man(g, ...act, seed), F = M ? M.F : fit(g, 'vale', 'militia', { seed }), d = F.d, P = M ? M.P : g.X('rfPlayer')(d, g.X('rfPlans')[workerData.plan || d.rf.plan || 'rifle']), V = F.V, out = [], J = g.T.J
  const part = (v) => /knCoat|knRump|body\/grey/.test(F.who[v]) ? 'trunk' : NAME[F.W[v] > 0.5 ? F.B[v] : F.A[v]], pts = {}, tri = {}
  for (let v = 0; v < F.total; v++) part(v) === 'head' && F.P[v * 3 + 1] < 158 || (pts[part(v)] ??= []).push(v) // (the neck stands in the collar by right)
  // (the middle of long edges too, or a thin barrel slips through between its rings)
  const mids = {}; for (let t = 0; t < F.tris.length; t += 3) { const [a, b, c] = [F.tris[t], F.tris[t + 1], F.tris[t + 2]], n = part(a); if (part(b) === n || part(c) === n) (tri[n] ??= []).push(a, b, c); else (tri[part(b)] ??= []).push(a, b, c); if (n === 'rifle' || n === 'magazine') for (const [p, q] of [[a, b], [b, c], [c, a]]) if (p < q) { const l = Math.hypot(...[0, 1, 2].map((k) => F.P[p * 3 + k] - F.P[q * 3 + k])); for (let i = 1; i < l / 3; i++) (mids[n] ??= []).push([p, q, i / Math.ceil(l / 3)]) } }
  const box = {}, wind = (T, p) => { let s = 0; for (let i = 0; i < T.length; i += 3) { const a = T[i] * 3, b = T[i + 1] * 3, c = T[i + 2] * 3, ax = V[a] - p[0], ay = V[a + 1] - p[1], az = V[a + 2] - p[2], bx = V[b] - p[0], by = V[b + 1] - p[1], bz = V[b + 2] - p[2], cx = V[c] - p[0], cy = V[c + 1] - p[1], cz = V[c + 2] - p[2], A = Math.sqrt(ax * ax + ay * ay + az * az), B = Math.sqrt(bx * bx + by * by + bz * bz), C = Math.sqrt(cx * cx + cy * cy + cz * cz); s += Math.atan2(ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx), A * B * C + (ax * bx + ay * by + az * bz) * C + (bx * cx + by * cy + bz * cz) * A + (cx * ax + cy * ay + cz * az) * B) } return s / (2 * Math.PI) }
  const near = (T, p) => { let m = 1e9; for (let i = 0; i < T.length; i += 3) { const q = face(T[i] * 3, T[i + 1] * 3, T[i + 2] * 3, p); q < m && (m = q) } return Math.sqrt(m) }
  function face(a, b, c, p) { const ex = V[b] - V[a], ey = V[b + 1] - V[a + 1], ez = V[b + 2] - V[a + 2], fx = V[c] - V[a], fy = V[c + 1] - V[a + 1], fz = V[c + 2] - V[a + 2], px = p[0] - V[a], py = p[1] - V[a + 1], pz = p[2] - V[a + 2]
    const ee = ex * ex + ey * ey + ez * ez, ef = ex * fx + ey * fy + ez * fz, ff = fx * fx + fy * fy + fz * fz, pe = px * ex + py * ey + pz * ez, pf = px * fx + py * fy + pz * fz, det = ee * ff - ef * ef; let u = (pe * ff - pf * ef) / det, v = (pf * ee - pe * ef) / det
    const at = (u, v) => (px - ex * u - fx * v) ** 2 + (py - ey * u - fy * v) ** 2 + (pz - ez * u - fz * v) ** 2, cl = (x) => x < 0 ? 0 : x > 1 ? 1 : x; if (det > 1e-9 && u >= 0 && v >= 0 && u + v <= 1) return at(u, v)
    const w = cl((ff - ef - pf + pe) / (ee - 2 * ef + ff || 1)); return Math.min(at(cl(pe / (ee || 1)), 0), at(0, cl(pf / (ff || 1))), at(w, 1 - w)) }
  // Open edges: the top of a sleeve and of a trouser leg must stay hidden under the shirt
  const sheet = [], seam = []; { const at = new Map(), id = (v) => { const k = [0, 1, 2].map((c) => Math.round(F.P[v * 3 + c] * 40)).join(); return at.get(k) ?? (at.set(k, at.size), at.size - 1) }, many = new Map(); for (let t = 0; t < F.tris.length; t += 3) { const q = [F.tris[t], F.tris[t + 1], F.tris[t + 2]]; (/knCoat|knRump|body\/grey/.test(F.who[q[0]]) || /body\/service/.test(F.who[q[0]]) && q.every((v) => F.P[v * 3 + 1] > 80 && F.P[v * 3 + 1] < 106 && Math.abs(F.P[v * 3]) < 19 && F.B[v] < 17)) && sheet.push(...q); if (/knLimb/.test(F.who[q[0]])) for (let c = 0; c < 3; c++) { const a = id(q[c]), b = id(q[(c + 1) % 3]), k = a < b ? a + '_' + b : b + '_' + a, m = many.get(k); m ? m[0]++ : many.set(k, [1, q[c], q[(c + 1) % 3]]) } } for (const [n, a, b] of many.values()) if (n === 1) for (const v of [a, b]) F.P[v * 3 + 1] > 88 && Math.abs(F.P[v * 3]) < 24 && seam.push(v) }
  let next = +from + half * step, n = 0
  while (P.t < Math.min(P.end, act && !g.X('rfPlans')[act[2]] ? 3 : 99, +to)) {
    P.tick(1 / 60); if (P.t < next) continue; next += step * 2; skin(F, d.B, V)
    for (const k in tri) { const b = box[k] = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const v of tri[k]) for (let c = 0; c < 3; c++) { const q = V[v * 3 + c]; q < b[c] && (b[c] = q), q > b[c + 3] && (b[c + 3] = q) } }
    const hands = [7, 10].map((i) => { const k = i * 12, s = i === 7 ? 1 : -1, q = [30.6 * s + 0.242 * s * 5.6, 84.2, -1]; return [0, 4, 8].map((r) => d.B[k + r] * q[0] + d.B[k + r + 1] * q[1] + d.B[k + r + 2] * q[2] + d.B[k + r + 3]) })
    for (const [a, solids] of PAIRS) for (const s of solids) {
      if (a === 'magazine' && d.rf.mag === 'none' || !tri[s] || !pts[a]) continue
      const T = tri[s], b = box[s], ex = JOINT[a + '>' + s]; let deep = 0, at = null; const joint = ex && [0, 4, 8].map((r) => { const k = ex[0] * 12, j = J[ex[0]]; return d.B[k + r] * j[0] + d.B[k + r + 1] * j[1] + d.B[k + r + 2] * j[2] + d.B[k + r + 3] })
      const test = (p) => { for (let c = 0; c < 3; c++) if (p[c] < b[c] + min || p[c] > b[c + 3] - min) return; if (joint && Math.hypot(p[0] - joint[0], p[1] - joint[1], p[2] - joint[2]) < ex[1]) return
        if ((a === 'rifle' || a === 'magazine') && hands.some((h) => Math.hypot(p[0] - h[0], p[1] - h[1], p[2] - h[2]) < 8)) return; const l = near(T, p); if (l <= deep || l < min) return; if (wind(T, p) < 0.5) return; deep = l, at = p.map((x) => +x.toFixed(0)) }
      for (const v of pts[a]) test([V[v * 3], V[v * 3 + 1], V[v * 3 + 2]]); for (const [p, q, t] of mids[a] || []) test([0, 1, 2].map((c) => V[p * 3 + c] * (1 - t) + V[q * 3 + c] * t))
      deep >= min && out.push([a + ' in ' + s, +P.t.toFixed(2), deep, at])
    }
    for (const [n, L] of [['sleeve edge shows', seam.filter((v) => F.P[v * 3 + 1] > 120)], ['trouser edge shows', seam.filter((v) => F.P[v * 3 + 1] <= 120 && !(F.B[v] >= 5 && F.B[v] <= 10)) /* (on an arm it is the end of a bare forearm, inside the rolled sleeve) */]]) { let far = 0, at = null; for (const v of L) { const p = [V[v * 3], V[v * 3 + 1], V[v * 3 + 2]]; const l = near(sheet, p); l > Math.max(far, 0.5) && wind(sheet, p) < 0.5 && (far = l, at = p.map((x) => +x.toFixed(0))) } far && out.push([n, +P.t.toFixed(2), far, at]) }
    // and the ground, for everything
    for (const a in pts) { if (!a || a === 'magazine' && d.rf.mag === 'none') continue; let low = 0, at = null; for (const v of pts[a]) if (-V[v * 3 + 1] > low) low = -V[v * 3 + 1], at = v; low > min && low < 300 && out.push([a + ' in the ground', +P.t.toFixed(2), low, [V[at * 3] | 0, V[at * 3 + 1] | 0, V[at * 3 + 2] | 0]]) }
  }
  parentPort.postMessage(out)
}
