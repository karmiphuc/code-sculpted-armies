// the owner's wishes for the way weapons are held (docs/OWNER.md), as numbers that can fail. No browser, about ten seconds.
// node tools/look/arms.mjs [REALMS] [KINDS] [--src DIR] [--all 1] [--top 12]        ends with an error when a limit is broken
//   Two hands on one weapon: no crossed arms. All is told from the man's own chest, however he has turned it.
//     reach    how far the left fist is from the left shoulder towards his right side. 17 is the middle of the chest
//     flat     how much of the left forearm runs sideways across the chest: 1 all of it, 0 none
//     apart    between the fists       elbows  the smaller of the two angles, 180 is a stiff arm
//     front    the same reach as the enemy sees it. A man who stands side-on shows 20 to 28 with both arms on their own side
//   Bows lie level at rest, the D of bow and string open to the sky; riders lay them across the thighs. Crossbows point down.
//   A champion never carries a flag: sixty of them in each realm are looked at.
//   Javelins hang level at the hip. Before the throw the elbow is as high as the shoulder and bent at a right angle.
// The limits are a judgement from drill books and photographs. They do not prove that a man looks natural: look at stance.mjs.
import { openGame } from './gauge.mjs'
const words = [], o = { src: 'src', top: 14, all: 0 }
for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[++i]; else words.push(a[i])
const list = (s) => (!s || s === '-' ? null : s.split(',')), [realms, kinds] = words.map(list), game = openGame(o.src), { G, T } = game, bn = T.B, J = T.J, CM = 175 / 178, N = 12
const carry = (B, i, p) => { const k = i * 12; return [0, 1, 2].map((r) => B[k + r * 4] * p[0] + B[k + r * 4 + 1] * p[1] + B[k + r * 4 + 2] * p[2] + B[k + r * 4 + 3]) }, axis = (B, i, c) => { const v = [B[i * 12 + c], B[i * 12 + 4 + c], B[i * 12 + 8 + c]], l = Math.hypot(...v); return v.map((q) => q / l) }
const local = (B, i, q) => { const k = i * 12, d = [0, 1, 2].map((r) => q[r] - B[k + r * 4 + 3]); return [0, 1, 2].map((c) => B[k + c] * d[0] + B[k + 4 + c] * d[1] + B[k + 8 + c] * d[2]) }
const sub = (a, b) => a.map((v, i) => v - b[i]), len = (a) => Math.hypot(...a), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), bend = (a, e, h) => { const u = sub(a, e), v = sub(h, e); return Math.acos(Math.max(-1, Math.min(1, dot(u, v) / len(u) / len(v)))) * 180 / Math.PI }, deg = (v) => Math.asin(Math.max(-1, Math.min(1, v))) * 180 / Math.PI
const cut = (a, b, c, d) => { const f = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return f(a, b, c) * f(a, b, d) < 0 && f(c, d, a) * f(c, d, b) < 0 }
const long = ['pole', 'pike'], rest = (act) => /^(stand|walk|run|trot|gallop|carry|turn|halt)/.test(act), rows = [], bad = new Map()
const fault = (r, what, by, limit) => { const k = `${r.style} ${r.act}: ${what}`, e = bad.get(k) || bad.set(k, { n: 0, by, limit, r }).get(k); e.n++; if (Math.abs(by - limit) > Math.abs(e.by - limit)) e.by = by, e.r = r }
let men = 0; const hasFlag = game.X('knHasFlag')
for (const realm of realms || game.realms) for (const kind of G.kinds(realm)) {
  if (kinds && !kinds.includes(kind)) continue; men++
  if (kind === 'champion') for (let id = 100; id < 160; id++) hasFlag(G.rig(G.make(realm, kind, id))) && fault({ style: 'any', realm, kind, act: 'champion', phase: id }, 'carries a flag', 1, 0)
  const style = G.rig(G.make(realm, kind, 7)).style, base = style.replace('r-', '')
  for (const act of G.acts(G.rig(G.make(realm, kind, 7)))) {
    if (/^fall|^hit/.test(act)) continue
    const actor = G.make(realm, kind, 7), d = G.rig(actor)
    G.play(actor, act, N, (phase) => {
      const { B, F } = d, at = (b, p = J[b]) => carry(B, b, p), W = { SL: at(bn.armL), EL: at(bn.foreL), HL: at(bn.handL), SR: at(bn.armR), ER: at(bn.foreR), HR: at(bn.handR), head: at(bn.head, [0, 168, 0]) }, C = Object.fromEntries(Object.entries(W).map(([k, v]) => [k, local(B, bn.chest, v)]))
      const row = { style, realm, kind, act, phase }, D = axis(B, 21, 1)
      if (F[36] > 0.9 && !d.guard) {
        const f = sub(C.HL, C.EL)
        Object.assign(row, { both: 1, reach: (C.SL[0] - C.HL[0]) * CM, flat: Math.max(0, -f[0] / len(f)), apart: len(sub(C.HL, C.HR)) * CM, elbow: Math.min(bend(W.SL, W.EL, W.HL), bend(W.SR, W.ER, W.HR)), stiff: Math.max(bend(W.SL, W.EL, W.HL), bend(W.SR, W.ER, W.HR)), front: (W.SL[0] - W.HL[0]) * CM, cross: cut(C.EL, C.HL, C.ER, C.HR) ? 1 : 0 }), rows.push(row)
        // a rider who shoots behind him must reach farther, and in a blow with a short grip both hands end before the belly
        const most = rest(act) ? 18 : act === 'rideshoot' ? 27 : 20, wide = !rest(act) && /two|tool/.test(base) ? 0.9 : 0.8; row.reach > most && fault(row, 'left fist too far across the chest, cm', row.reach, most)
        long.includes(base) && row.apart < 30 && fault(row, 'fists too close on the shaft, cm', row.apart, 30)
        row.flat > wide && fault(row, 'left forearm flat across the chest', row.flat, wide), row.cross && fault(row, 'forearms cross', 1, 0)
      }
      if (!rest(act)) {
        if (base === 'throw' && /^attack/.test(act) && phase === 1 || base === 'throw' && act === 'ready') { const y = W.ER[1] - W.SR[1], a = bend(W.SR, W.ER, W.HR), t = Math.abs(deg(D[1])), e = len(sub(W.HR, W.head)); Math.abs(y) > 8 && fault(row, 'elbow against the shoulder before the throw, cm', y, 8), (a < 72 || a > 108) && fault(row, 'elbow before the throw, degrees', a, 90), t > 14 && fault(row, 'shaft not level before the throw, degrees', t, 14); (o.show ||= []).push([realm, kind, act, phase, y, a, t, e]) }
        return
      }
      if (d.bow) {
        const U = axis(B, 22, 1), Q = axis(B, 22, 0), tilt = Math.abs(deg(U[1])), sky = Math.abs(Q[1]); tilt > 26 && fault(row, 'bow not level at rest, degrees', tilt, 26), sky < 0.80 && fault(row, 'D of the bow not open to the sky', sky, 0.80)
        if (d.spec && !d.spec.trunk) { const S = d.bowTips || [57, -56], seat = carry(B, 0, [0, 100, 0])[0], x = (Math.max(...S.map((y) => carry(B, 22, [0, y, -8])[0])) - seat) * CM; x > 50 && fault(row, 'bow sticks out to the left, cm from his middle', x, 50) }
      }
      if (d.xbow) { const y = deg(D[1]); y > -28 && fault(row, 'crossbow does not point down, degrees', y, -28) }
      if (base === 'throw') { const y = Math.abs(deg(D[1])), h = W.HR[1]; y > 20 && fault(row, 'javelin not level at rest, degrees', y, 20), h > 112 && fault(row, 'javelin carried too high, cm', h, 112), D[2] < 0.8 && fault(row, 'javelin does not point forward', D[2], 0.8) }
    }, null)
  }
}
const by = {}, mid = (a) => a.sort((x, y) => x - y)[a.length >> 1], n = (v, w, q = 0) => v.toFixed(q).padStart(w); for (const r of rows) (by[`${r.style.padEnd(8)}${r.act.padEnd(10)}`] ??= []).push(r)
console.log(`${men} soldiers. Both hands on one weapon: middle and worst\n${''.padEnd(18)} poses   reach       flat         apart     elbow  stiffest   front`)
for (const k of Object.keys(by).sort()) { const a = by[k], v = (f, m) => [mid(a.map((r) => r[f])), m(...a.map((r) => r[f]))], [r0, r1] = v('reach', Math.max), [f0, f1] = v('flat', Math.max), [a0, a1] = v('apart', Math.min), [e0, e1] = v('elbow', Math.min), [s0, s1] = v('stiff', Math.max), [x0, x1] = v('front', Math.max); console.log(k, n(a.length, 5), n(r0, 6), n(r1, 4), n(f0, 7, 2), n(f1, 5, 2), n(a0, 7), n(a1, 4), n(e1, 7), n(s1, 7), n(x0, 8), n(x1, 4)) }
if (o.show) console.log('\nBefore the throw: elbow over shoulder cm, elbow angle, shaft tilt, wrist to ear cm\n' + o.show.filter((r) => o.all || r[3] % 6 === 1).map((r) => `${r[0]} ${r[1]} ${r[2]} ${r[3]}`.padEnd(34) + r.slice(4).map((v) => n(v, 6)).join('')).slice(0, 40).join('\n'))
console.log(bad.size ? `\nBROKEN LIMITS: ${bad.size}\n` + [...bad].sort((a, b) => b[1].n - a[1].n).slice(0, o.all ? 1e9 : 40).map(([k, e]) => `  ${k}: ${e.by.toFixed(2)}, limit ${e.limit}   (${e.n} poses, worst ${e.r.realm} ${e.r.kind} phase ${e.r.phase})`).join('\n') : '\nNo limit broken.')
process.exitCode = bad.size ? 1 : 0
