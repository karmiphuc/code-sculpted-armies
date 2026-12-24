// The owner's wishes for the way weapons are held (docs/OWNER.md), as numbers that can fail. No browser, about ten seconds.
// node tools/look/arms.mjs [REALMS] [KINDS] [--src DIR] [--all 1] [--top 12]        ends with an error when a limit is broken
//   Two hands on one weapon: no crossed arms. All is told from the man's own chest, however he has turned it.
//     reach    how far the left fist is from the left shoulder towards his right side. 17 is the middle of the chest
//     flat     how much of the left forearm runs sideways across the chest: 1 all of it, 0 none
//     apart    between the fists       elbows  the smaller of the two angles, 180 is a stiff arm
//     front    the same reach as the enemy sees it. A man who stands side-on shows 20 to 28 with both arms on their own side
//     lies     the same from a camera that stands before him, at eye height and at the height of the game's camera: how many centimetres of
//              the left forearm run level across him towards his right side, past the middle of his body. Level: it rises or falls less than
//              4 cm in 10. A forearm that hangs, stands or points at the viewer lies across nobody. A blow may pass such a place, it may not stay
//     right    the same for the right forearm towards his left side: what one sees when a cut ends at the left hip and the chest has not turned with it
//   Bows lie level at rest, the D of bow and string open to the sky; riders lay them across the thighs. Crossbows point down.
//   A champion never carries a flag: sixty of them in each realm are looked at.
//   Javelins hang level at the hip. Before the throw the elbow is as high as the shoulder and bent at a right angle.
//   MAN=2 node tools/look/arms.mjs   takes other men of the same kinds: look at 2 as well as 7, every second spearman has a shield.
// The limits are a judgement from drill books and photographs. They do not prove that a man looks natural: look at stance.mjs.
import { openGame, MAN } from './gauge.mjs'
const words = [], o = { src: 'src', top: 14, all: 0 }
for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[++i]; else words.push(a[i])
const list = (s) => (!s || s === '-' ? null : s.split(',')), [realms, kinds] = words.map(list), game = openGame(o.src), { G, T } = game, bn = T.B, J = T.J, CM = 175 / 178, N = 12
const carry = (B, i, p) => { const k = i * 12; return [0, 1, 2].map((r) => B[k + r * 4] * p[0] + B[k + r * 4 + 1] * p[1] + B[k + r * 4 + 2] * p[2] + B[k + r * 4 + 3]) }, axis = (B, i, c) => { const v = [B[i * 12 + c], B[i * 12 + 4 + c], B[i * 12 + 8 + c]], l = Math.hypot(...v); return v.map((q) => q / l) }
const local = (B, i, q) => { const k = i * 12, d = [0, 1, 2].map((r) => q[r] - B[k + r * 4 + 3]); return [0, 1, 2].map((c) => B[k + c] * d[0] + B[k + 4 + c] * d[1] + B[k + 8 + c] * d[2]) }
const sub = (a, b) => a.map((v, i) => v - b[i]), len = (a) => Math.hypot(...a), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), bend = (a, e, h) => { const u = sub(a, e), v = sub(h, e); return Math.acos(Math.max(-1, Math.min(1, dot(u, v) / len(u) / len(v)))) * 180 / Math.PI }, deg = (v) => Math.asin(Math.max(-1, Math.min(1, v))) * 180 / Math.PI
const cut = (a, b, c, d) => { const f = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return f(a, b, c) * f(a, b, d) < 0 && f(c, d, a) * f(c, d, b) < 0 }
// How much of the left forearm lies level across the man, seen from the front with the camera raised by the angle p
// The same for the right one, which comes over from the other side (a cut that ends at the left hip while the chest stays square)
const acrossR = (E, H, mid, p) => across([-E[0], E[1], E[2]], [-H[0], H[1], H[2]], -mid, p)
const across = (E, H, mid, p) => { const dx = E[0] - H[0], dy = (H[1] - E[1]) * Math.cos(p) - (H[2] - E[2]) * Math.sin(p), over = mid - H[0]; return over > 5 && dx > 0 && Math.abs(dy) / Math.hypot(dx, dy) < 0.4 ? Math.min(dx, over + 12) : 0 }
const long = ['pole', 'pike'], rest = (act) => /^(stand|walk|jog|run|trot|gallop|carry|turn|halt)/.test(act), rows = [], bad = new Map()
const fault = (r, what, by, limit) => { const k = `${r.style} ${r.act}: ${what}`, e = bad.get(k) || bad.set(k, { n: 0, by, limit, r }).get(k); e.n++; if (Math.abs(by - limit) > Math.abs(e.by - limit)) e.by = by, e.r = r }
let men = 0; const hasFlag = game.X('knHasFlag')
for (const realm of realms || game.realms) for (const kind of G.kinds(realm)) {
  if (kinds && !kinds.includes(kind)) continue; men++
  if (kind === 'champion') for (let id = 100; id < 160; id++) hasFlag(G.rig(G.make(realm, kind, id))) && fault({ style: 'any', realm, kind, act: 'champion', phase: id }, 'carries a flag', 1, 0)
  const style = G.rig(G.make(realm, kind, MAN)).style, base = style.replace('r-', '')
  for (const act of G.acts(G.rig(G.make(realm, kind, MAN)))) {
    if (/^fall|^hit|^rock/.test(act)) continue // (what a blow does to him he did not choose)
    const actor = G.make(realm, kind, MAN), d = G.rig(actor)
    G.play(actor, act, N, (phase) => {
      const { B, F } = d, at = (b, p = J[b]) => carry(B, b, p), W = { SL: at(bn.armL), EL: at(bn.foreL), HL: at(bn.handL), SR: at(bn.armR), ER: at(bn.foreR), HR: at(bn.handR), head: at(bn.head, [0, 168, 0]) }, C = Object.fromEntries(Object.entries(W).map(([k, v]) => [k, local(B, bn.chest, v)]))
      const row = { style, realm, kind, act, phase }, D = axis(B, 21, 1)
      if (F[36] > 0.9 && !d.guard) {
        const f = sub(C.HL, C.EL)
        Object.assign(row, { both: 1, reach: (C.SL[0] - C.HL[0]) * CM, flat: Math.max(0, -f[0] / len(f)), apart: len(sub(C.HL, C.HR)) * CM, elbow: Math.min(bend(W.SL, W.EL, W.HL), bend(W.SR, W.ER, W.HR)), stiff: Math.max(bend(W.SL, W.EL, W.HL), bend(W.SR, W.ER, W.HR)), front: (W.SL[0] - W.HL[0]) * CM, cross: cut(C.EL, C.HL, C.ER, C.HR) ? 1 : 0 }), rows.push(row)
        { const P0 = at(bn.hips), P3 = at(3), t0 = Math.max(0, Math.min(1, (W.HL[1] - P0[1]) / (P3[1] - P0[1]))); let mid = P0[0] + (P3[0] - P0[0]) * t0; let E = W.EL, H = W.HL, ER = W.ER, HR = W.HR; if (act === 'rideshoot') { const z = axis(B, bn.chest, 2), l = Math.hypot(z[0], z[2]), c = z[2] / l, s = z[0] / l, t = (p) => [c * p[0] - s * p[2], p[1], s * p[0] + c * p[2]]; E = t(E), H = t(H), ER = t(ER), HR = t(HR), mid = t([mid, 0, P0[2] + (P3[2] - P0[2]) * t0])[0] } // (who shoots over the crupper is seen from where he looks)
          row.lies = Math.max(across(E, H, mid, 0), across(E, H, mid, 0.765)) * CM, row.right = Math.max(acrossR(ER, HR, mid, 0), acrossR(ER, HR, mid, 0.765)) * CM
          const blow = /^attack|^bout|^clash|^near/.test(act), k = blow ? `${realm} ${kind} ${act}` : ''; if (blow) { const e = (o.lay ||= {})[k] ||= []; e.push([phase, row.lies, row, row.right]) } else row.lies > 13 && fault(row, 'left forearm lies across him, seen from the front, cm', row.lies, 13), row.right > 13 && fault(row, 'right forearm lies across him, seen from the front, cm', row.right, 13) }
        // a rider who shoots behind him must reach farther, and in a blow with a short grip both hands end before the belly
        const most = rest(act) ? 18 : act === 'rideshoot' ? 27 : 20, wide = !rest(act) && (/two|tool|one/.test(base) || F[37] < 0) ? 0.92 : 0.8; row.reach > most && fault(row, 'left fist too far across the chest, cm', row.reach, most)
        long.includes(base) && row.apart < 30 && fault(row, 'fists too close on the shaft, cm', row.apart, 30)
        row.flat > wide && fault(row, 'left forearm flat across the chest', row.flat, wide), row.cross && fault(row, 'forearms cross', 1, 0)
      }
      if (!rest(act)) {
        if (base === 'throw' && /^attack/.test(act) && phase === 1 || base === 'throw' && /^ready/.test(act)) { const y = W.ER[1] - W.SR[1], a = bend(W.SR, W.ER, W.HR), t = Math.abs(deg(D[1])), e = len(sub(W.HR, W.head)); Math.abs(y) > 8 && fault(row, 'elbow against the shoulder before the throw, cm', y, 8), (a < 72 || a > 108) && fault(row, 'elbow before the throw, degrees', a, 90), t > 14 && fault(row, 'shaft not level before the throw, degrees', t, 14); (o.show ||= []).push([realm, kind, act, phase, y, a, t, e]) }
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
// In a blow: more than a sixth of its time is staying
for (const list of Object.values(o.lay || {})) { const n = list.filter((r) => r[1] > 13); n.length > list.length / 6 && fault(n[0][2], 'left forearm lies across him in a blow, share of its time', n.length / list.length, 1 / 6); const m = list.filter((r) => r[3] > 13); m.length > list.length / 6 && fault(m[0][2], 'right forearm lies across him in a blow, share of its time', m.length / list.length, 1 / 6) }
const by = {}, mid = (a) => a.sort((x, y) => x - y)[a.length >> 1], n = (v, w, q = 0) => v.toFixed(q).padStart(w); for (const r of rows) (by[`${r.style.padEnd(8)}${r.act.padEnd(10)}`] ??= []).push(r)
console.log(`${men} soldiers. Both hands on one weapon: middle and worst\n${''.padEnd(18)} poses   reach       flat         apart     elbow  stiffest   front      lies     right`)
for (const k of Object.keys(by).sort()) { const a = by[k], v = (f, m) => [mid(a.map((r) => r[f])), m(...a.map((r) => r[f]))], [r0, r1] = v('reach', Math.max), [f0, f1] = v('flat', Math.max), [a0, a1] = v('apart', Math.min), [e0, e1] = v('elbow', Math.min), [s0, s1] = v('stiff', Math.max), [x0, x1] = v('front', Math.max), [l0, l1] = v('lies', Math.max), [q0, q1] = v('right', Math.max); console.log(k, n(a.length, 5), n(r0, 6), n(r1, 4), n(f0, 7, 2), n(f1, 5, 2), n(a0, 7), n(a1, 4), n(e1, 7), n(s1, 7), n(x0, 8), n(x1, 4), n(l0, 6), n(l1, 4), n(q0, 6), n(q1, 4)) }
if (o.show) console.log('\nBefore the throw: elbow over shoulder cm, elbow angle, shaft tilt, wrist to ear cm\n' + o.show.filter((r) => o.all || r[3] % 6 === 1).map((r) => `${r[0]} ${r[1]} ${r[2]} ${r[3]}`.padEnd(34) + r.slice(4).map((v) => n(v, 6)).join('')).slice(0, 40).join('\n'))
console.log(bad.size ? `\nBROKEN LIMITS: ${bad.size}\n` + [...bad].sort((a, b) => b[1].n - a[1].n).slice(0, o.all ? 1e9 : 40).map(([k, e]) => `  ${k}: ${e.by.toFixed(2)}, limit ${e.limit}   (${e.n} poses, worst ${e.r.realm} ${e.r.kind} phase ${e.r.phase})`).join('\n') : '\nNo limit broken.')
process.exitCode = bad.size ? 1 : 0
