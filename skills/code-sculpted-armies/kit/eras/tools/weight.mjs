// Does he stand, kneel or lie on something? Every man of every scene: who does not move must be carried by what touches the ground under him.
// The middle of his weight has to lie over the ground he touches (soles, knees, hands, seat), and something must touch it at all: a kneeling man whose knee hangs in the air sits on nothing.
// node eras/tools/weight.mjs [scenes=mortar,howitzer] [show=20] [step=0.1]     ends with an error when somebody is not carried for longer than 0.8 s (a man who shifts from one knee to both is not in balance for a moment)
import { bundle } from './bundle.mjs'
import { openGame, skin } from '../../tools/look/gauge.mjs'
import { man } from './hands.mjs'
import { scenes } from './scenes.mjs'
import { placed } from './stage.mjs'
const o = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), g = openGame(process.env.SRC || bundle()), posts = JSON.parse(g.X('rfPosts()')), step = +(o.step || 0.1), LOW = 2.2, OUT = 7, LONG = 0.8
// where the weight of a man lies: bone, a point in it, its share
const MASS = [[1, [0, 100, 0], 0.16], [2, [0, 125, 0], 0.30], [4, [0, 166, 0], 0.09], [5, [18, 128, 0], 0.03], [8, [-18, 128, 0], 0.03], [6, [24, 105, 0], 0.03], [9, [-24, 105, 0], 0.03], [11, [10, 72, 0], 0.11], [14, [-10, 72, 0], 0.11], [12, [11, 30, 0], 0.055], [15, [-11, 30, 0], 0.055]], sum = MASS.reduce((a, m) => a + m[2], 0)
const hull = (P) => { P = P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = (L) => { const h = []; for (const p of L) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(p) } return h.slice(0, -1) }; return [...half(P), ...half([...P].reverse())] }
const outside = (H, p) => { if (H.length < 3) return H.length ? Math.min(...H.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]))) : 99; let far = -1e9, near = 1e9; for (let i = 0; i < H.length; i++) { const a = H[i], b = H[(i + 1) % H.length], e = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...e) || 1, w = [p[0] - a[0], p[1] - a[1]], t = Math.max(0, Math.min(1, (w[0] * e[0] + w[1] * e[1]) / l / l)); far = Math.max(far, (w[0] * e[1] - w[1] * e[0]) / l); near = Math.min(near, Math.hypot(w[0] - e[0] * t, w[1] - e[1] * t)) } return far > 0 ? near : -near }
let bad = 0, men = 0; for (const n of o.scenes ? o.scenes.split(',') : Object.keys(scenes)) {
  const c = placed(scenes[n], posts); let i = -1; for (const m of c.men) {
    i++; const more = m[4] || {}, armies = c.armies || ['west', 'west']; if (more.ride) continue; men++; let q; try { q = man(g, more.role || 'rifle', more.army || armies[more.team || 0], !more.plan ? 'rifle' : g.X('rfPlans')[more.plan] || more.plan.startsWith('[') ? more.plan : `[0,"sink"],${more.plan}`, 7 + i * 4) } catch (e) { console.log(n, i, e.message); bad++; continue }
    const { F, P } = q, runs = []; let last = null, open = null, next = 0, still = 0
    for (; P.t < Math.min(P.end, (c.from || 0) + c.secs);) {
      P.tick(1 / 60); const at = [P.x, P.z, P.yaw]; still = last && Math.hypot(at[0] - last[0], at[1] - last[1]) < 0.02 && Math.abs(at[2] - last[2]) < 0.002 ? still + 1 / 60 : 0; last = at; if (P.t < next) continue; next = P.t + step; if (still < 0.5 || F.d.rf.dead || F.d.rf.from || P.t < 0.6) { open = null; continue }
      skin(F, F.d.B, F.V); const T = [], low = {}; for (let v = 0; v < F.total; v++) { const y = F.V[v * 3 + 1], b = F.W[v] > 0.5 ? F.B[v] : F.A[v]; if (b < 17 && y < LOW) T.push([F.V[v * 3], F.V[v * 3 + 2]]); if (b < 17 && !(y >= low[b])) low[b] = y }
      const w = [0, 0, 0]; for (const [b, p, s] of MASS) for (let r = 0; r < 3; r++) w[r] += (F.d.B[b * 12 + r * 4] * p[0] + F.d.B[b * 12 + r * 4 + 1] * p[1] + F.d.B[b * 12 + r * 4 + 2] * p[2] + F.d.B[b * 12 + r * 4 + 3]) * s / sum
      // Hips lower than the knee of one who stands, and neither knee, thigh, hand nor back on the ground: he squats in the air
      const hips = F.d.B[7] + F.d.B[4] * 0 + F.d.B[5] * 94 + F.d.B[6] * 0, flat = (low[13] ?? 9) < 0.6 && (low[16] ?? 9) < 0.6 && low[12] > 6 && low[15] > 6 /* (he squats on both soles) */, air = hips < 74 && !flat && !Object.entries(low).some(([b, y]) => +b !== 13 && +b !== 16 && y < 3.2), d = !T.length ? 99 : air ? 98 : outside(hull(T), [w[0], w[2]]); if (d > OUT) { open ? (open.to = P.t, d > open.d && (open.d = d, open.low = { ...low })) : runs.push(open = { from: P.t, to: P.t, d, low: { ...low } }) } else open = null
    }
    for (const r of runs.filter((r) => r.to - r.from > LONG)) { bad++; const L = r.low, k = (b) => L[b]?.toFixed(0); console.log(`${n}: ${more.role || 'rifle'}${i} (${String(more.post || more.plan || '').slice(0, 24)}) is not carried ${r.from.toFixed(1)}-${r.to.toFixed(1)} s, his weight ${r.d === 99 ? 'touches nothing' : r.d === 98 ? 'rests on no knee' : r.d.toFixed(0) + ' cm outside'}; feet ${k(13)} ${k(16)}, shins ${k(12)} ${k(15)}, thighs ${k(11)} ${k(14)} cm high`) }
  }
}
console.log(bad ? `${bad} times somebody stands or sits on nothing` : `${men} men, everybody is carried by the ground`); process.exitCode = bad ? 1 : 0
