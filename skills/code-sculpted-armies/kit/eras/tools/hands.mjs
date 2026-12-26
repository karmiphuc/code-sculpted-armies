// Arms and hands of everyone, close up, without a browser. Look first, then measure.
// node eras/tools/hands.mjs look OUT "ROLE|ARMY|PLAN|SECOND[|SEED]" ... [turns=20/80/-50] [cm=92] [on=L|R] [cell=300x300] [legs=1]   writes out/look/sketch/OUT.png, a row for each turn
//   upper arms blue, forearms green, hands orange (left light, right dark), what is held dark, the rest as it is
//   PLAN: a name in rfPlans, a hold ("low", "aim" ...): he stands and holds it so, or "hand:halt", "right:nade": what one hand does. legs=1: his left leg red, orange, yellow from thigh to foot, the right one blue, light blue, green
// node eras/tools/hands.mjs measure [roles=rifle,gunner] [show=30]   every role in every plan it plays: how far wrist, forearm and elbow are bent against what a man can do, and whether the glove still meets the cuff
// node eras/tools/hands.mjs whole      every man of every scene from his first instant: does a limb shrink to nothing? 40 s
//   wrist: back (towards the back of the hand) 60, in 55, thumb side 22, little finger side 38, roll of the hand against the elbow's hinge 95 either way; elbow: at least 28 degrees open. It ends with an error when one is broken for longer than a blink
import { bundle } from './bundle.mjs'
import { openGame, fit, skin } from '../../tools/look/gauge.mjs'
import { isMainThread } from 'node:worker_threads'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const [what, out, ...rest] = process.argv.slice(2), o = Object.fromEntries(rest.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), men = rest.filter((a) => a.includes('|')), main = process.argv[1]?.endsWith('hands.mjs') && isMainThread, g = main ? openGame(process.env.SRC || bundle()) : null
export function man(g, role, army, plan, seed = 7, before = null) {
  { const duty = g.X('rfPlans')[plan]?.find((q) => q[1] === 'duty')?.[2]; g.X(`rsPostOf=()=>${JSON.stringify(duty || null)}`) } // (his stand gives his hands their shape)
  g.X(`rsLook="mix";rsHem=0;rsArmyOf=()=>${JSON.stringify(army || 'west')};rsRoleOf=()=>${JSON.stringify(role)}`)
  // The very man of the film: film.mjs gives knRig the man's number itself, the tools of the kit give it a number made from that one. Other number, other gait, kneel and gear:
  // for half a day these tools looked at other men than the films showed, and the medic stood 116 cm from where he was measured
  if (!g.sameMan) { g.sameMan = g.G.rig; g.X('globalThis.eraRig=(a,s)=>{const c=Object.assign(Object.create(Object.getPrototypeOf(l0.get(a).c)),l0.get(a).c,{faction:"vale"});knRig(a,c,s);return l0.get(a)}') }
  g.G.rig = (a) => (g.sameMan(a), g.X('eraRig')(a, +seed)); let F; try { F = fit(g, 'vale', 'militia', { seed: +seed }) } finally { g.G.rig = g.sameMan } F.d.rf.S.fill(0), F.d.rf.home = F.d.rf.pure = null /* as in a film: his first plan finds a man who has never stood */; before && before(F.d); const plans = g.X('rfPlans'), P = g.X('rfPlayer')(F.d, plans[plan] || g.X(plan.startsWith('[') ? `[${plan}]` : /^(hand|right):/.test(plan) ? `[[0,"hold","low"],[0.5,"${plan.split(":")[0]}","${plan.split(":")[1]}"],[60,"end"]]` : `[[0,"hold",${JSON.stringify(plan)}],[60,"end"]]`)); return { F, P }
}
if (main && what === 'look') {
  const S = 3, [w, h] = (o.cell || '300x300').split('x').map(Number), turns = (o.turns || '20/80/-50').split('/').map(Number), cm = +(o.cm || 92), W = w * men.length, H = h * turns.length, img = Buffer.alloc(W * H * 3)
  men.forEach((spec, col) => {
    const [role, army, plan, at, seed] = spec.split('|'), { F, P } = man(g, role, army, plan, seed || 7); while (P.t < +at) P.tick(1 / 60); const V = F.V; skin(F, F.d.B, V)
    const bone = (v) => (F.W[v] > 0.5 ? F.B[v] : F.A[v]), hand = (i) => { const k = i * 12, s = i === 7 ? 1 : -1, q = [32 * s, 84.2, -1]; return [0, 4, 8].map((r) => F.d.B[k + r] * q[0] + F.d.B[k + r + 1] * q[1] + F.d.B[k + r + 2] * q[2] + F.d.B[k + r + 3]) }, a = hand(7), b = hand(10), chest = [0, 1, 2].map((c) => F.d.B[24 + c * 4 + 1] * 128 + F.d.B[24 + c * 4 + 3]), mid = o.on === 'L' ? a : o.on === 'R' ? b : o.at ? o.at.split(',').map(Number) : [0, 1, 2].map((c) => (a[c] + b[c] + chest[c]) / 3)
    const tint = (v) => { const n = bone(v); return n === 5 ? [0.16, 0.30, 0.85] : n === 8 ? [0.08, 0.16, 0.55] : n === 6 ? [0.20, 0.62, 0.22] : n === 9 ? [0.08, 0.36, 0.10] : n === 7 ? [0.95, 0.45, 0.10] : n === 10 ? [0.62, 0.20, 0.03] : o.legs && n >= 11 && n <= 16 ? [[0.85, 0.20, 0.20], [0.95, 0.55, 0.15], [0.95, 0.85, 0.20], [0.15, 0.30, 0.85], [0.15, 0.70, 0.85], [0.35, 0.85, 0.45]][n - 11] : n >= 17 && n <= 24 && n !== 19 && n !== 20 ? [0.11, 0.11, 0.13] : [0.50, 0.50, 0.45] }
    turns.forEach((turn, row) => {
      const A = turn * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), t = +(o.pitch || 0.25), ct = Math.cos(t), st = Math.sin(t), k = w * S / cm, D = new Float32Array(w * h * S * S).fill(-1e9), B = new Float32Array(w * h * S * S * 3).fill(0.30), X = new Float64Array(F.total * 3)
      for (let v = 0; v < F.total; v++) { const x = V[v * 3] - mid[0], y = V[v * 3 + 1] - mid[1], z = V[v * 3 + 2] - mid[2], x1 = x * ca - z * sa, z1 = x * sa + z * ca; X[v * 3] = w * S / 2 + x1 * k, X[v * 3 + 1] = h * S / 2 - (y * ct - z1 * st) * k, X[v * 3 + 2] = y * st + z1 * ct }
      for (let q = 0; q < F.tris.length; q += 3) {
        const [i, j, l] = [F.tris[q], F.tris[q + 1], F.tris[q + 2]], x0 = X[i * 3], y0 = X[i * 3 + 1], x1 = X[j * 3], y1 = X[j * 3 + 1], x2 = X[l * 3], y2 = X[l * 3 + 1], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (ar >= -1e-6) continue
        const u = [0, 1, 2].map((c) => (X[j * 3 + c] - X[i * 3 + c]) * (c > 1 ? k : 1)), m = [0, 1, 2].map((c) => (X[l * 3 + c] - X[i * 3 + c]) * (c > 1 ? k : 1)), n = [u[1] * m[2] - u[2] * m[1], u[2] * m[0] - u[0] * m[2], u[0] * m[1] - u[1] * m[0]], M = Math.hypot(...n) || 1, lit = 0.30 + 1.0 * Math.max(0, -(n[0] * -0.50 + n[1] * -0.62 + n[2] * 0.60) / M), c = tint(i)
        for (let y = Math.max(0, Math.ceil(Math.min(y0, y1, y2))); y <= Math.min(h * S - 1, Math.max(y0, y1, y2)); y++) for (let x = Math.max(0, Math.ceil(Math.min(x0, x1, x2))); x <= Math.min(w * S - 1, Math.max(x0, x1, x2)); x++) { const f1 = ((x - x0) * (y2 - y0) - (x2 - x0) * (y - y0)) / ar, f2 = ((x1 - x0) * (y - y0) - (x - x0) * (y1 - y0)) / ar, f0 = 1 - f1 - f2; if (f0 < 0 || f1 < 0 || f2 < 0) continue; const z = X[i * 3 + 2] * f0 + X[j * 3 + 2] * f1 + X[l * 3 + 2] * f2, p = y * w * S + x; if (z <= D[p]) continue; D[p] = z; for (let e = 0; e < 3; e++) B[p * 3 + e] = c[e] * lit }
      }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let e = 0; e < 3; e++) { let s = 0; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) s += B[((y * S + j) * w * S + x * S + i) * 3 + e]; img[((row * h + y) * W + col * w + x) * 3 + e] = x === 0 || y === 0 ? 255 : Math.min(255, 255 * Math.pow(s / S / S, 1 / 2.2)) }
    })
  })
  const dir = path.resolve(root, 'out/look/sketch'); fs.mkdirSync(dir, { recursive: true }); const f = path.join(dir, out + '.ppm'); fs.writeFileSync(f, Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`), img])), spawnSync('python3', ['-c', `from PIL import Image;Image.open('${f}').save('${f.replace('.ppm', '.png')}')`]), fs.rmSync(f), console.log(f.replace('.ppm', '.png'))
}

// Who plays what
export const ACTS = [['rifle', 'west', 'rifle cover dive drop pinned cover2 toss lob pistol back dieBack dieSink dieSpin dieRun dieKneel dieProne dieKnock dieBlast low port aim work crawl'], ['rifle', 'east', 'rifle low port aim'], ['rifle', 'rebel', 'rifle low port aim'], ['rifle', 'hired', 'rifle low port aim'], ['gunner', 'west', 'gunner low carry aim'], ['gunner', 'east', 'gunner carry'], ['marksman', 'west', 'marksman low aim'], ['marksman', 'east', 'marksman'], ['radio', 'west', 'radio'], ['leader', 'west', 'leader'], ['grenadier', 'west', 'grenadier'], ['rocket', 'west', 'rocket'], ['rocket', 'east', 'rocket'], ['medic', 'west', 'aid'], ['officer', 'west', 'command free'], ['tanker', 'west', 'free'], ['pilot', 'west', 'free'], ['loader', 'west', 'howRam howNext howLay howCord howWord free'], ['mortar', 'west', 'mortarServe mortarGive mortarLay free'], ['sapper', 'west', 'sweep'], ['bearer', 'west', 'bear'], ['drone', 'west', 'free'], ['flyer', 'west', 'free'], ['radio', 'west', '[0,"post","kneel"],[1,"hold","aim"],[4,"end"]'], ['rocket', 'east', '[0,"post","kneel"],[4,"end"]'], ['rifle', 'west', '[0,"post","down"],[4,"end"]']].flatMap(([r, a, p]) => p.split(' ').map((q) => [r, a, q]))
// A bone that is no true turn any more (a joint without a direction): its limb shrinks to nothing and cannot be seen. A kneeling man lost his leg so
export const shrunk = (B) => { for (let b = 0; b < 17; b++) { const o = b * 12, det = B[o] * (B[o + 5] * B[o + 10] - B[o + 6] * B[o + 9]) - B[o + 1] * (B[o + 4] * B[o + 10] - B[o + 6] * B[o + 8]) + B[o + 2] * (B[o + 4] * B[o + 9] - B[o + 5] * B[o + 8]); if (!(det > 0.9 && det < 1.1)) return b } return -1 }
export const LIMIT = { back: 60, in: 55, thumb: 22, little: 38, roll: 95, shut: 28 }
export function joints(g, d) {
  const B = d.B, J = g.T.J, at = (i) => [0, 4, 8].map((r) => B[i * 12 + r] * J[i][0] + B[i * 12 + r + 1] * J[i][1] + B[i * 12 + r + 2] * J[i][2] + B[i * 12 + r + 3]), dir = (i, v) => [0, 4, 8].map((r) => B[i * 12 + r] * v[0] + B[i * 12 + r + 1] * v[1] + B[i * 12 + r + 2] * v[2]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => { const v = [0, 1, 2].map((c) => a[c] - b[c]), l = Math.hypot(...v) || 1; return v.map((c) => c / l) }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], deg = 180 / Math.PI
  return [[1, 5], [-1, 8]].map(([k, i]) => {
    const S = at(i), E = at(i + 1), T = at(i + 2), up = [-0.242 * k, 0.970, 0], Y = dir(i + 2, up), Z = dir(i + 2, [0, 0, 1]), X = dir(i + 2, [0.970 * k, 0.242, 0]), F = sub(E, T), U = sub(S, E), H = x(F, U).map((c) => c * k), l = Math.hypot(...H) || 1 // (Z the thumb, X the back of the hand, H the hinge: to the outer side)
    const out = Math.atan2(dot(F, X), dot(F, Y)) * deg, side = Math.asin(Math.max(-1, Math.min(1, dot(F, Z)))) * deg, open = Math.acos(Math.max(-1, Math.min(1, -dot(F, U)))) * deg
    // the thumb against the hinge, seen down the forearm: a hammer held before the belly has its thumb up, across the hinge
    const flat = (v) => { const q = dot(v, F), w = v.map((c, n) => c - F[n] * q), m = Math.hypot(...w) || 1; return w.map((c) => c / m) }, hinge = flat(H.map((c) => c / l)), thumb = flat(Z), roll = Math.atan2(dot(x(hinge, thumb), F) * k, dot(hinge, thumb)) * deg, turn = ((roll + 90 + 540) % 360) - 180 // (0: the thumb up; + turns the palm up, - down)
    return { out, side, open, roll: turn, S, E, T }
  })
}
if (main && what === 'measure') {
  const all = [out, ...rest].join(' '), want = /roles=(\S+)/.exec(all)?.[1].split(','), broken = new Set(), show = +(/show=(\d+)/.exec(all)?.[1] || 30), rows = []
  for (const [role, army, plan] of ACTS) {
    if (want && !want.includes(role)) continue; const { F, P } = man(g, role, army, plan), d = F.d, held = !g.X('rfPlans')[plan] && !plan.startsWith('['), end = held ? 3 : Math.min(P.end, 28), most = {}; let n = 0
    while (P.t < end) { P.tick(1 / 60); if (n++ % 3) continue; { const bad = shrunk(d.B); if (bad >= 0) { broken.add(`${role} ${army} ${plan}: bone ${bad} has lost its size at ${P.t.toFixed(2)} s, that limb cannot be seen`); continue } } joints(g, d).forEach((q, i) => { const side = i ? 'R' : 'L', set = (k, v) => { const m = most[side + ' ' + k] ??= { v: 0, t: 0, n: 0 }; if (v > LIMIT[k]) m.n++; if (v > m.v) m.v = v, m.t = P.t }; set('back', q.out), set('in', -q.out), set('thumb', q.side), set('little', -q.side), q.open < 160 && set('roll', Math.abs(q.roll)), set('shut', 0); if (q.open < LIMIT.shut) { const m = most[side + ' shut']; m.n++; m.v = Math.max(m.v, LIMIT.shut + LIMIT.shut - q.open), m.t = P.t } }) }
    for (const [k, m] of Object.entries(most)) if (m.n * 0.05 > 0.15) rows.push([role, army, plan, k, m.v, m.t, m.n * 0.05])
  }
  rows.sort((a, b) => b[6] * (b[4] - LIMIT[b[3].slice(2)]) - a[6] * (a[4] - LIMIT[a[3].slice(2)])); for (const r of rows.slice(0, show)) console.log(`${r[0]} ${r[1]} ${r[2]}`.padEnd(28), r[3].padEnd(9), `${r[4].toFixed(0)} degrees, limit ${LIMIT[r[3].slice(2)]}`.padEnd(26), `worst at ${r[5].toFixed(1)} s, over it for ${r[6].toFixed(1)} s`)
  console.log(rows.length ? `${rows.length} joints bent further than a man can` : 'every joint within what a man can do'), [...broken].slice(0, 20).forEach((b) => console.log('GONE', b)), process.exitCode = rows.length || broken.size ? 1 : 0
}

// Every man of every scene, from his first instant: has he all his limbs?
if (main && what === 'whole') {
  const { scenes } = await import('./scenes.mjs'); let n = 0, gone = 0
  const { placed } = await import('./stage.mjs'), posts = JSON.parse(g.X('rfPosts()'))
  for (const [name, c] of Object.entries(scenes)) for (const m of placed(c, posts).men) {
    const q = m[4] || {}, { F, P } = man(g, q.role || 'rifle', q.army || c.armies?.[q.team || 0] || 'west', q.plan ? (g.X('rfPlans')[q.plan] ? q.plan : q.plan.startsWith('[') ? q.plan : `[0,"sink"],${q.plan}`) : 'rifle'); let bad = -1; n++
    while (P.t < Math.min(P.end, 24) && bad < 0) P.tick(1 / 60), bad = shrunk(F.d.B); if (bad >= 0) gone++, console.log('GONE', name, q.role || 'rifle', `bone ${bad} at ${P.t.toFixed(2)} s`)
  }
  console.log(`${n} men in all scenes, ${gone} lose a limb`), process.exitCode = gone ? 1 : 0
}
