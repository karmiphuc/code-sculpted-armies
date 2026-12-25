// Does the edge lead the cut, are the hands where they belong on the shaft, is no hand empty, does every shot leave the weapon? All soldiers, all guards and blows, no browser, about half a minute.
// node tools/look/edge.mjs [REALMS] [KINDS] [--src DIR] [--all 1] [--json FILE]        ends with an error when a limit is broken. MAN=3 takes one man of each kind instead of three
//   EDGE   the way the middle of the blade goes, taken across the shaft, against the side on which the iron is sharp. At the hit (zi) at most 12 degrees, while it goes
//          fast before it (more than half of its greatest speed) at most 25. A thrust: the point goes along the shaft within 10. Which side is sharp is read from the
//          vertices of the weapon: one edge (all of them lie at +z of bone 21), two edges or faces (straight sword, maul), none (club, mace, staff, a spear)
//          In a guard the edge looks at the enemy as far as the way the weapon points allows it (down, when it is levelled at him): at most 40 degrees off
//   GRIP   where the hands hold, read from the drawn hands. rear: the hand nearer the butt, in hundredths of the whole length from the butt. front: how far before it, in cm
//          (in a thrust the shaft runs through the front hand: there 50 cm are enough). A spear beside a shield is held at 27 to 34 hundredths
//   FORCE  a thrust with both hands on a long shaft: the way of the point from the end of the wind-up to the hit over the ground he stands on, at least 75 cm (45 in a
//          clash, where he runs with it, 36 in the saddle); at the hit the front elbow is lower than the shoulder (upper arm 8 degrees or more below the level: no
//          wings) and the front arm not folded (bent by 85 at most)
//          The whole man behind it, at the hit, on foot (STANCE; once in the air and once with a foe before him at the distance at which this weapon is used, because the
//          picture holds the point back before its man and must not hold back the body with it): both upper arms hang by the trunk (at most 60 degrees out from it to the
//          side, 90 is a wing; the front one at least 25 below the level), the breast looks at him within 38 degrees and the hips within 18, the trunk leans at least 10
//          along the thrust, and the rear hand has come through to the hip (at most 10 cm behind it)
//   LANDING  the cut of a polearm, an axe, a mace at a man who holds a shield before him, near and at the usual distance: at the hit the weapon may bite into the wood, up to 12 cm of it
//          (from the hand to the middle of the iron) behind it, no shaft goes through a shield; the middle of the iron is at most 24 cm from the wood or the man (so thick is the head of a maul; a polearm at arm's length, under 125 cm, stands steep: up to 40 above it); and the rear elbow is
//          at least 10 cm before the middle of the breast with a polearm, at most 10 behind it with an axe (a wing says that he has pulled his arms in because the other one stands too near)
//          A polearm wants long arms: the front hand is at least 28 cm before the breast, 20 when the other one is nearer than 140 (folded before the belly it was 13: "the haft runs through
//          his own skirt"). With a comrade 75 cm behind him he can give little ground: there 0.6 of it. And the haft behind the rear hand passes his hip in the open: at most 6 cm of it are walled in
//          by his own skirt, coat or legs (drawn vertices, a man with a sword and shield before him)
//   HANDS  a man on foot without shield or second weapon, an archer, a falconer: is his other hand on the weapon, busy (belt, scabbard, before the breast) or hanging empty beside him?
//          In a fight a fist out in the air beside a blade counts as empty too: it has to be on the weapon or within a hand's breadth of the body
//   MUZZLES  does every shot begin at the weapon and fly off along it: muzzle.mjs, in real fights by the rules (--muzzles 0 leaves it out)
import fs from 'node:fs'
import { muzzles, tell } from './muzzle.mjs'
import { fit, openGame, skin } from './gauge.mjs'
const words = [], o = { src: 'src', all: 0 }
for (let a = process.argv.slice(2), i = 0; i < a.length; i++) if (a[i].startsWith('--')) o[a[i].slice(2)] = a[++i]; else words.push(a[i])
const list = (s) => (!s || s === '-' ? null : s.split(',')), [realms, kinds] = words.map(list), game = openGame(o.src), { G, T, X } = game, J = T.J, CM = 175 / 178, zi = X('zi'), bars = X('knBars'), men = process.env.MAN ? [+process.env.MAN] : [7, 2, 4]
const { hypot, abs, max, min, acos, asin, atan2, PI, sqrt } = Math, deg = 180 / PI, clamp = (x, a = -1, b = 1) => max(a, min(b, x)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a) => hypot(a[0], a[1], a[2]), unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, less = (v, D) => { const q = dot(v, D); return [v[0] - D[0] * q, v[1] - D[1] * q, v[2] - D[2] * q] }
const carry = (B, i, x, y, z) => { const k = i * 12; return [B[k] * x + B[k + 1] * y + B[k + 2] * z + B[k + 3], B[k + 4] * x + B[k + 5] * y + B[k + 6] * z + B[k + 7], B[k + 8] * x + B[k + 9] * y + B[k + 10] * z + B[k + 11]] }, axis = (B, i, c) => unit([B[i * 12 + c], B[i * 12 + 4 + c], B[i * 12 + 8 + c]])
const palm = (B, k) => { const i = k > 0 ? 7 : 10; return carry(B, i, J[i][0] + 0.242 * k * 5.6, J[i][1] - 0.970 * 5.6, J[i][2]) }
// The weapon by its own vertices: how many edges, and where along it the middle of the iron is
const irons = new Map(), iron = (d) => {
  const q = d.pieces.find((q) => /^arm/.test(q.piece.key)); if (!q) return null; if (irons.has(q.piece.key)) return irons.get(q.piece.key)
  const p = X('(q)=>{const p=new KnPen(1);q.build(p);return p}')(q.piece), P = p.P, n = P.length / 3; let top = -1e9, low = 1e9; for (let i = 0; i < n; i++) top = max(top, P[i * 3 + 1]), low = min(low, P[i * 3 + 1])
  let zl = 0, zh = 0, x = 0, at = 0, sum = 0; for (let i = 0; i < n; i++) if (P[i * 3 + 1] > top * 0.42) { const z = P[i * 3 + 2]; x = max(x, abs(P[i * 3])), zl = min(zl, z), zh = max(zh, z); if (z > 5) at += P[i * 3 + 1] * z, sum += z }
  const name = q.piece.key.split('/')[3], long = /spear|yari|javelin|dart|pike|lance|staff|crozier|banner|goad|baton/.test(name), r = { name, edges: long || x > 0.62 * max(zh, -zl) ? 0 : abs(zh + zl) < 1.2 ? 2 : 1, at: zh > 9 && sum ? at / sum : top * 0.66, top, low }
  irons.set(q.piece.key, r); return r
}
const LONG = ['pole', 'pike'], bad = new Map(), cuts = new Map(), guards = new Map(), grips = new Map(), hands = new Map(), force = new Map(), out = { cuts: {}, guards: {}, grips: {}, hands: {}, force: {}, stances: {}, lands: {} }
const fault = (key, by, limit, who) => { const e = bad.get(key) || bad.set(key, { n: 0, by, limit, who }).get(key); e.n++; if (abs(by - limit) > abs(e.by - limit)) e.by = by, e.who = who }
const note = (m, key, v) => { const e = m.get(key) || m.set(key, []).get(key); e.push(v) }
// The thrusts: told by the game, or (older sources) by their place in the list
const old = { sword: [1], wall: [0, 1, 2, 3], spear: [0, 1], pike: [0, 1], halberd: [1], glaive: [2], staff: [2] }, sets = X('knFights'), nameOf = (d) => Object.keys(sets).find((k) => sets[k] === d.fight) || d.style, told = Object.values(sets).some((s) => s?.blows?.some?.((b) => b.point))
// How the whole man stands behind his thrust: how far each upper arm stands out from the trunk to its side and how high, where breast and hips look, how the trunk leans, where the rear hand is
const stance = (B, L, R) => {
  const X = axis(B, 2, 0), Y = axis(B, 2, 1), Z = axis(B, 2, 2), H = axis(B, 0, 2), hip = carry(B, 0, ...J[0]), up = sub(carry(B, 3, ...J[3]), hip), arm = (i, k) => { const u = unit(sub(carry(B, i + 1, ...J[i + 1]), carry(B, i, ...J[i]))); return [atan2(dot(u, X) * k, max(0.05, -dot(u, Y))) * deg, asin(clamp(u[1])) * deg] }, l = arm(5, 1), r = arm(8, -1)
  return [r[0], l[0], l[1], abs(atan2(Z[0], Z[2])) * deg, abs(atan2(H[0], H[2])) * deg, atan2(up[2], up[1]) * deg, (min(L[2], R[2]) - hip[2]) * CM]
}, STANCE = [[60, 1, 'the rear elbow stands out from the trunk, degrees'], [60, 1, 'the front elbow stands out from the trunk, degrees'], [-25, 1, 'the front upper arm is lifted, degrees'], [38, 1, 'the breast is turned away from the enemy, degrees'], [18, 1, 'the hips are turned away from the enemy, degrees'], [10, -1, 'the trunk does not lean into the thrust, degrees'], [-10, -1, 'the rear hand has stayed behind the hip, cm']], usual = { pike: [260, 250], spear: [185, 160] }, stances = new Map()
// Two men: how his cut lands on a shield. The foe stands in his guard, turned to him
const lands = new Map(), foes = [['vale', 'swordsman'], ['rome', 'swordsman']].map(([r, k]) => { const a = G.make(r, k, 7), d = G.rig(a), q = d.pieces.find((q) => /^shield/.test(q.piece.key)); X('knKnow')(d), G.play(a, 'ready1', 1, () => {}); if (!q) return null
  const p = X('(q)=>{const p=new KnPen(.55);q.build(p);return p}')(q.piece), b = [99, -99, 99, -99, 0]; for (let i = 0; i < p.P.length / 3; i++) if (p.K[i * 4] === 22) { const [x, y, z] = p.P.slice(i * 3, i * 3 + 3); b[0] = min(b[0], x), b[1] = max(b[1], x), b[2] = min(b[2], y), b[3] = max(b[3], y), b[4] = max(b[4], z) } return { d, b } }).filter(Boolean)
// The haft behind the rear hand in his own clothes: how many cm of it are walled in by drawn cloth or leg to (nearly) all sides
const dressed = new Map(), cloth = (realm, kind, seed, d, B) => {
  const key = realm + kind + seed; if (!dressed.has(key)) { dressed.clear(); const F = fit(game, realm, kind, { seed }), own = []; for (let i = 0; i < F.tris.length; i += 3) if (/^(skirt|coat|leg)$/.test(F.part[F.tris[i]])) own.push(F.tris[i] * 3, F.tris[i + 1] * 3, F.tris[i + 2] * 3); dressed.set(key, { F, own }) }
  const { F, own } = dressed.get(key), V = F.V; skin(F, B, V); const O = carry(B, 21, 0, 0, 0), D = axis(B, 21, 1), rows = Array.from({ length: 90 }, () => []); let inside = 0 /* (the triangles by their height, in rows of 3) */; for (let t = 0; t < own.length; t += 3) { const a = V[own[t] + 1], b = V[own[t + 1] + 1], c = V[own[t + 2] + 1]; for (let r = max(0, min(a, b, c) / 3 | 0), e = min(89, max(a, b, c) / 3 | 0); r <= e; r++) rows[r].push(t) }
  for (let y = min(0, dot(sub(palm(B, 1), O), D)) - 8; y > d.bar[0]; y -= 3) {
    const px = O[0] + D[0] * y, py = O[1] + D[1] * y, pz = O[2] + D[2] * y, lines = []; for (const t of rows[clamp(py / 3 | 0, 0, 89)]) { const up = V[own[t] + 1] > py, u2 = V[own[t + 1] + 1] > py, u3 = V[own[t + 2] + 1] > py; if (up === u2 && up === u3) continue; const at = []; for (const [i, j, x] of [[own[t], own[t + 1], up !== u2], [own[t + 1], own[t + 2], u2 !== u3], [own[t + 2], own[t], u3 !== up]]) if (x) { const m = (py - V[i + 1]) / (V[j + 1] - V[i + 1]); at.push(V[i] + (V[j] - V[i]) * m - px, V[i + 2] + (V[j + 2] - V[i + 2]) * m - pz) } lines.push(at) }
    let walls = 0; for (let q = 0; q < 12; q++) { const x = Math.sin(q * PI / 6 + 0.1), z = Math.cos(q * PI / 6 + 0.1); if (lines.some((l) => { const a = l[0] * z - l[1] * x, b = l[2] * z - l[3] * x; if (a * b > 0) return false; const m = a / (a - b || 1); return (l[0] + (l[2] - l[0]) * m) * x + (l[1] + (l[3] - l[1]) * m) * z > 0 })) walls++ }
    walls >= 11 && (inside += 3)
  }
  return inside
}
const landing = (actor, d, act, far, foe, w, falls, tail, who) => {
  const f = foe.d, b = foe.b, r = f.cm * f.big * f.wide / (d.cm * d.big * d.wide), S = []; if ('tail' in d) d.tail = tail; if ('his' in d) d.his = f, f.atX = f.atY = 0, f.atZ = far * d.cm * d.big * d.wide, f.cosA = -1, f.sinA = 0, f.who = 1, d.atX = d.atY = d.atZ = 0
  G.play(actor, `${act}@${far}`, 12, () => {}, () => S.push({ b: d.lastB, O: carry(d.B, 21, 0, 0, 0), D: axis(d.B, 21, 1), E: carry(d.B, 9, ...J[9]), C: carry(d.B, 2, ...J[2]), H: max(palm(d.B, 1)[2], palm(d.B, -1)[2]), B: who && Float32Array.from(d.B) })); if ('his' in d) d.his = null
  const h = S.reduce((h, s) => abs(s.b - falls) < abs(h.b - falls) ? s : h, S[0]), B = f.B, own = (y) => { const p = [0, 1, 2].map((c) => h.O[c] + h.D[c] * y), v = [-p[0] / r - B[267], p[1] - B[271], (far - p[2]) / r - B[275]]; return [0, 1, 2].map((c) => B[264 + c] * v[0] + B[268 + c] * v[1] + B[272 + c] * v[2]) }
  let deep = 0, was = own(0); const mid = b[4] * 0.5, in3 = (q) => hypot(max(0, b[0] - q[0], q[0] - b[1]), max(0, b[2] - q[1], q[1] - b[3]), max(0, abs(q[2] - mid) - mid)); for (let y = 1; y <= w.at; y++) { const q = own(y); if (was[2] > mid && q[2] <= mid && q[0] > b[0] * 0.8 && q[0] < b[1] * 0.8 && q[1] > b[2] * 0.75 && q[1] < b[3] * 0.85) { deep = w.at - y; break } was = q }
  const tip = [0, 1, 2].map((c) => h.O[c] + h.D[c] * w.at), body = hypot(max(0, abs(tip[0]) - 22), max(0, abs(tip[2] - far) - 14)); return [deep * CM, min(in3(own(w.at)), body) * CM, (h.C[2] - h.E[2]) * CM, (h.C[2] - h.H) * CM, who ? cloth(...who, d, h.B) * CM : 0]
}, LAND = [[12, 'of the weapon goes through the shield, cm'], [24, 'the iron is not at the wood nor at the man, cm'], [10, 'the rear elbow goes behind him, cm'], [1e9, 'the hands are folded before the belly, not reaching out (cm before the breast, with a minus)'], [6, 'of the haft runs through his own clothes, cm']], HEWS = /halberd|glaive|naginata|bill|axe|mace|club|maul|hammer/
let soldiers = 0
// How near the hand is to the trunk: 1 on the skin of the breast, 1.5 a hand's breadth before it (the breast is an ellipse of 24.6 by 19.6)
const close = (B, q) => { const k = 24, v = [q[0] - B[k + 3], q[1] - B[k + 7], q[2] - B[k + 11]], a = (c) => B[k + c] * v[0] + B[k + 4 + c] * v[1] + B[k + 8 + c] * v[2], y = a(1); return y > 88 && y < 146 ? hypot(a(0) / 24.6, (a(2) + 1) / 19.6) : 9 }
for (const realm of realms || game.realms) for (const kind of G.kinds(realm)) {
  if (kinds && !kinds.includes(kind)) continue; soldiers++
  for (const man of men) {
    const about = (seed) => { const d = G.rig(G.make(realm, kind, seed)); X('knKnow')(d); const w = iron(d); return { w, bar: d.bar || bars[d.c.prop], base: d.style.replace('r-', ''), set: nameOf(d), prop: w?.name || d.c.prop, side: d.bow || d.hawk ? -1 : 1, free: !d.spec && (!d.offItem || d.slung || d.bow || d.hawk), d } }
    const who = `${realm} ${kind}`, first = about(man), acts = G.acts(first.d)
    for (const act of acts) {
      if (/^fall|^hit|^rideshoot|^gallop|^trot|^halt|^turn|^rear|^guard|^carry|^work/.test(act)) continue
      const rest = /^stand/.test(act), march = /^(walk|jog|run)$/.test(act), ready = /^ready|^brace|^take|^press|^rush/.test(act), blow = /^attack|^clash|^near/.test(act), of = (d) => !blow ? 0 : act[0] === 'n' ? d.fight.near(act === 'near1' ? 130 : 195) : act[0] === 'c' ? d.fight.clash[+act.slice(5) - 1] : +act.slice(6) - 1, tries = march ? [man, man + 1, man + 2] : [man]
      for (const seed of tries) {
        const { w, bar, base, set, prop, side, free } = seed === man ? first : about(seed), actor = G.make(realm, kind, seed), d = G.rig(actor), S = []; X('knKnow')(d); if (!G.acts(d).includes(act)) continue; const num = of(d), falls = blow && d.fight?.blows[num]?.iron || zi /* (behind a shield that strikes first the iron falls later) */
        const thrust = blow && (told ? !!d.fight?.blows[num]?.point : (old[set] || []).includes(num)) || /lance/.test(d.style), main = set === 'dual' && num === 1 ? 22 : 21, at = main === 22 ? /axe/.test(d.c.kind) || d.c.kind === 'berserker' ? 46 : 50 : w?.at
        const see = () => { const B = d.B, D = axis(B, main, 1), Z = axis(B, main, 2), O = carry(B, main, 0, 0, 0), R = palm(B, -1), L = palm(B, 1), yr = dot(sub(R, O), D), yl = dot(sub(L, O), D), off = len(less(sub(L, O), D)); return { b: d.lastB, body: thrust && stance(B, L, R), D, Z, O, R, L, yr, yl, off, on: off < 8.5 && bar && yl > min(bar[0], w ? w.low : 0) - 3 && yl < bar[1] ? 1 : 0, hip: carry(B, 0, ...J[0]), near: close(B, side > 0 ? L : R), arm: [carry(B, 5, ...J[5]), carry(B, 6, ...J[6]), carry(B, 7, ...J[7])], M: w && carry(B, main, 0, at, 0), P: (bar || w) && carry(B, main, 0, bar?.[1] ?? w.top, 0) } }
        if (blow) { let t = 0, way = 0; G.play(actor, act, 12, () => {}, (dt, gone) => { t += dt; const s = see(); if (act[0] === 'c') way += gone / (d.cm * d.big * d.wide); s.t = t, s.way = way; S.push(s) }) } else G.play(actor, act, 12, () => S.push(see()))
        // ----- the edge -----
        if (blow && w && !d.xbow && !d.gun) {
          const V = S.map((s, i) => { const a = S[max(0, i - 1)], b = S[min(S.length - 1, i + 1)], k = 1 / (b.t - a.t || 1), q = thrust ? 'P' : 'M'; return a[q] ? sub(b[q], a[q]).map((x) => x * k) : [0, 0, 0] }), run = S.map((s, i) => { const a = S[max(0, i - 1)], b = S[min(S.length - 1, i + 1)]; return (b.way - a.way) / (b.t - a.t || 1) }) /* in a clash he flies at the enemy: the ground he covers belongs to the way of the iron */, hit = S.reduce((h, s, i) => abs(s.b - falls) < abs(S[h].b - falls) ? i : h, 0), upto = S.map((s, i) => i <= hit && s.b > 0.12 ? i : -1).filter((i) => i >= 0)
          const speed = V.map((v, i) => thrust ? len(v) : len(less(v, S[i].D))), peak = upto.slice(-14).reduce((p, i) => speed[i] > speed[p] ? i : p, hit), most = speed[peak], top = upto.findLast((i) => i < peak && speed[i] < most * 0.4) ?? 0 /* the top of the swing: what comes before it is the wind-up */, fast = upto.filter((i) => i > top && speed[i] > most * 0.5), off = (i) => { const v = run[i] ? [V[i][0], V[i][1], V[i][2] + run[i]] : V[i]; if (thrust) return acos(clamp(abs(dot(unit(v), S[i].D)))) * deg; const c = dot(unit(less(v, S[i].D)), S[i].Z); return acos(clamp(w.edges === 2 ? abs(c) : c)) * deg }
          if (thrust || w.edges) {
            const at = off(hit), before = max(...fast.map(off)), key = `${set} ${prop} ${act}${thrust ? ' thrust' : ''}`; note(cuts, key, [at, before, who, speed[hit] * CM / 100])
            thrust ? before > 10 && fault(`${key}: the point leaves the line of the shaft, degrees`, before, 10, who) : (at > 12 && fault(`${key}: the edge at the hit, degrees off its way`, at, 12, who), before > 25 && fault(`${key}: the edge before the hit, degrees off its way`, before, 25, who))
          }
        }
        if (/^attack/.test(act) && !thrust && w && !d.spec && main === 21 && d.fight?.keen && !d.fight.blows[num].left && HEWS.test(d.c.prop)) for (const far of LONG.includes(base) ? [112, 135, 155, 185] : [110, 125, 145]) for (const tail of LONG.includes(base) ? [999, 75] : [999]) for (const foe of foes) { const v = landing(actor, d, act, far, foe, w, falls, tail, LONG.includes(base) && foe === foes[0] && [realm, kind, seed]), key = `${set} ${d.c.prop} ${act}, foe at ${far}${tail < 99 ? ', a comrade behind' : ''}`; note(lands, key, v); LAND.forEach(([most, what], i) => { const lim = !LONG.includes(base) ? most : i === 3 ? (tail < 99 ? 0.6 : 1) * (far < 140 ? -20 : -28) : i === 2 ? -10 : i === 1 && far < 125 ? 40 : most; v[i] > lim && fault(`${key}: ${what}`, v[i], lim, who) }) }
        // ----- the force of a thrust -----
        if (blow && thrust && LONG.includes(base) && bar) {
          const hit = S.reduce((h, s, i) => abs(s.b - falls) < abs(S[h].b - falls) ? i : h, 0), H = S[hit], way = (H.P[2] - min(...S.filter((s, i) => i <= hit && s.b >= 0).map((s) => s.P[2]))) * CM, [a, e, h] = H.arm, up = asin(clamp((e[1] - a[1]) / len(sub(e, a)))) * deg, bent = acos(clamp(dot(unit(sub(e, a)), unit(sub(h, e))))) * deg, key = `${set} ${prop} ${act}`, least = act[0] === 'c' ? 45 : base === d.style ? 75 : 36
          note(force, key, [way, up, bent]); way < least && fault(`${key}: way of the point in a thrust, cm`, way, least, who); up > -8 && fault(`${key}: the front elbow stands out like a wing at the hit, degrees`, up, -8, who); bent > 85 && fault(`${key}: the front arm is bent at the hit, degrees`, bent, 85, who)
        }
        if (blow && thrust && LONG.includes(base) && base === d.style && bar) {
          const at = (S) => S.reduce((h, s) => abs(s.b - falls) < abs(h.b - falls) ? s : h, S[0]).body, key = `${set} ${prop} ${act}`, tell = (key, v) => { note(stances, key, v); STANCE.forEach(([lim, k, what], i) => (v[i] - lim) * k > 0 && fault(`${key}: ${what}`, v[i], lim, who)) }
          tell(key, at(S)); if (act[0] === 'a') for (const foe of usual[d.c.prop] || [170, 150]) { const F = []; G.play(actor, `${act}@${foe}`, 12, () => {}, () => F.push(see())), tell(`${key}, foe at ${foe}`, at(F)) }
        }
        if (ready && w?.edges) for (const s of S) { // where the edge of a guard can look at best
          const level = clamp((s.D[2] - 0.75) / 0.2, 0, 1), best = unit(less([0, -level, 1 - level * 0.9], s.D)), c = dot(best, s.Z), a = acos(clamp(w.edges === 2 ? abs(c) : c)) * deg, key = `${set} ${prop} ${act}`; note(guards, key, [a, who]); a > 40 && fault(`${key}: the edge does not look at the enemy, degrees`, a, 40, who)
        }
        // ----- the grip -----
        const cls = rest ? 'stands' : march ? 'marches' : act.startsWith('ready') ? 'guard' : /^(brace|take|press)/.test(act) ? 'brace' : blow ? thrust ? 'thrust' : 'cut' : act, whole = bar && bar[1] - bar[0]
        if (bar && !d.spec && !d.bow && !d.xbow && !d.gun && !/heal|shoot/.test(act)) for (const s of S) {
          const part = (y) => (y - bar[0]) / whole * 100, two = s.on, rear = two ? min(s.yr, s.yl) : s.yr, front = two ? abs(s.yr - s.yl) * CM : 0; note(grips, `${LONG.includes(base) ? base + ' ' + d.c.prop : base + ' ' + d.c.prop} ${cls}`, [part(rear), front, two])
          // Standing too: only the fight was measured here, and halberds were still held round the middle at rest
          if (rest && LONG.includes(base) && !/^(pike|spear)$/.test(d.c.prop) && (part(rear) > 30 || part(rear) < 10)) fault(`${base} ${d.c.prop} stands: rear hand on the shaft, hundredths from the butt`, part(rear), part(rear) > 30 ? 30 : 10, who)
          if (rest && LONG.includes(base) && !/^(pike|spear)$/.test(d.c.prop) && front < 50) fault(`${base} ${d.c.prop} stands: front hand before the rear one, cm`, front, 50, who)
          if (/guard|brace|thrust|cut/.test(cls) && !(blow && (s.b < 0 || s.b > falls + 0.15))) {
            const spear = LONG.includes(base) && /^(pike|spear)$/.test(d.c.prop), pole = LONG.includes(base) && !spear, k = `${base} ${d.c.prop} ${cls}`
            if (spear && cls !== 'cut') (part(rear) > 18 || part(rear) < 5) && fault(`${k}: rear hand on the shaft, hundredths from the butt`, part(rear), part(rear) > 18 ? 18 : 5, who), (front < (blow ? 50 : 58) || front > 92) && fault(`${k}: front hand before the rear one, cm`, front, front < 60 ? blow ? 50 : 60 : 90, who)
            if (pole) (part(rear) > 28 || part(rear) < 10) && fault(`${k}: rear hand on the shaft, hundredths from the butt`, part(rear), part(rear) > 28 ? 28 : 10, who)
            if (base === 'spear') (part(s.yr) > 34 || part(s.yr) < 27) && fault(`${k}: hand on the shaft, hundredths from the butt`, part(s.yr), part(s.yr) > 34 ? 34 : 27, who)
          }
          if (LONG.includes(base) && S.filter((s) => !s.on).length > S.length * (act === 'rock' ? 0.25 : 0.12) /* (from one side of the shaft to the other a hand has to let go for a moment; after a shock he goes from the brace to his guard in a second) */ && !/heal/.test(act)) fault(`${base} ${d.c.prop} ${cls}: one hand only on the long shaft`, 1, 2, who)
        }
        // ----- the other hand -----
        if (free) for (const s of S) {
          const q = side > 0 ? s.L : s.R, h = sub(q, s.hip), x = h[0] * side, z = h[2], y = q[1], what = s.on && side > 0 || d.bow && d.F[39] > 0.3 || d.xbow && /shoot/.test(act) && hypot(x, z) < 52 && x < 20 /* (he spans it: both hands on the string) */ ? 'on' : !rest && !march && /^(one|tool|baton)$/.test(base) ? s.near < 1.5 ? 'busy' : 'empty' : y > 104 && (z > 15 && x < 34 || z > 28) || y > 118 ? 'busy' : y > 92 && y <= 112 && z > 2 && x < 24.5 ? 'busy' : 'empty', k = rest || march ? 'at rest' : 'fighting'
          note(hands, `${base} ${d.c.prop}|${realm} ${kind}|${k}`, what)
        }
      }
    }
  }
}
const n = (v, w, q = 0) => (isFinite(v) ? v.toFixed(q) : '-').padStart(w), mid = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]
console.log(`${soldiers} soldiers on foot and mounted, ${men.length} men of each\n\nEDGE in a blow, degrees off       at the hit      fast before it   speed at the hit\n${''.padEnd(34)}middle worst   middle worst       m/s`)
for (const k of [...cuts.keys()].sort()) { const a = cuts.get(k), h = a.map((r) => r[0]), b = a.map((r) => r[1]); out.cuts[k] = [mid(h), max(...h), mid(b), max(...b)]; console.log(k.padEnd(34) + n(mid(h), 6) + n(max(...h), 6) + n(mid(b), 9) + n(max(...b), 6) + n(mid(a.map((r) => r[3])), 10, 1)) }
console.log(`\nEDGE in a guard, degrees off      middle worst`); for (const k of [...guards.keys()].sort()) { const a = guards.get(k).map((r) => r[0]); out.guards[k] = [mid(a), max(...a)]; console.log(k.padEnd(34) + n(mid(a), 6) + n(max(...a), 6)) }
console.log(`\nGRIP                              rear hand, hundredths    front hand before it, cm   both hands on it\n${''.padEnd(34)}least middle most       least middle most       share`)
for (const k of [...grips.keys()].sort()) { const a = grips.get(k), r = a.map((x) => x[0]), f = a.filter((x) => x[2]).map((x) => x[1]); out.grips[k] = [min(...r), mid(r), max(...r), f.length ? min(...f) : 0, f.length ? mid(f) : 0, f.length ? max(...f) : 0, f.length / a.length]; console.log(k.padEnd(34) + n(min(...r), 5) + n(mid(r), 7) + n(max(...r), 5) + (f.length ? n(min(...f), 12) + n(mid(f), 7) + n(max(...f), 5) : ''.padStart(24)) + n(f.length / a.length * 100, 12) + ' %') }
console.log(`\nFORCE of a thrust with both hands  way of the point, cm    front upper arm, degrees    front arm bent, degrees\n${''.padEnd(34)}least middle            middle highest              middle most`)
for (const k of [...force.keys()].sort()) { const a = force.get(k), c = (i) => a.map((r) => r[i]); out.force[k] = [min(...c(0)), mid(c(0)), mid(c(1)), max(...c(1)), mid(c(2)), max(...c(2))]; console.log(k.padEnd(34) + n(min(...c(0)), 5) + n(mid(c(0)), 7) + n(mid(c(1)), 18) + n(max(...c(1)), 8) + n(mid(c(2)), 20) + n(max(...c(2)), 5)) }
console.log(`\nSTANCE at the hit of a thrust       elbows out, degrees   front arm   breast   hips   trunk   rear hand\n${'(the worst man of each)'.padEnd(34)}  rear   front         lifted     turned away    leans   before the hip, cm`)
for (const k of [...stances.keys()].sort()) { const a = stances.get(k), v = out.stances[k] = STANCE.map((s, i) => (s[1] > 0 ? max : min)(...a.map((r) => r[i]))); console.log(k.padEnd(34) + n(v[0], 6) + n(v[1], 8) + n(v[2], 14) + n(v[3], 10) + n(v[4], 7) + n(v[5], 8) + n(v[6], 12)) }
console.log(`\nLANDING of a cut on a shield, cm    through the wood      iron from the mark      rear elbow behind the breast   front hand before it  haft in his clothes\n${''.padEnd(55)}middle worst         middle worst            middle worst        middle least        worst`)
for (const k of [...lands.keys()].sort()) { const a = lands.get(k), v = out.lands[k] = [0, 1, 2, 3, 4].flatMap((i) => [mid(a.map((r) => r[i])), max(...a.map((r) => r[i]))]); console.log(k.padEnd(55) + n(v[0], 6) + n(v[1], 6) + n(v[2], 15) + n(v[3], 6) + n(v[4], 18) + n(v[5], 6) + n(-v[6], 14) + n(-v[7], 7) + n(v[9], 12)) }
// A trade in a realm counts as empty-handed when a tenth of its poses shows it
const lists = { 'at rest': new Map(), fighting: new Map() }; let all = new Set()
for (const [k, a] of hands) { const [trade, who, when] = k.split('|'), e = a.filter((x) => x === 'empty').length / a.length; all.add(who); if (e > 0.1) (lists[when].get(trade) || lists[when].set(trade, []).get(trade)).push([who, e]) }
console.log(`\nHANDS     ${all.size} of ${soldiers} soldiers have nothing in the other hand. Share of the poses with it empty beside them (trades above a tenth)`)
for (const when of ['at rest', 'fighting']) { const m = lists[when], c = [...m.values()].reduce((s, a) => s + a.length, 0); out.hands[when] = [c, ...[...m].map(([t, a]) => [t, a.length, a.map((r) => r[0]).join(', ')])]; console.log(` ${when}: ${c} soldiers`); for (const [t, a] of [...m].sort()) console.log(`   ${t.padEnd(20)}${String(a.length).padStart(3)}  ${n(max(...a.map((r) => r[1])) * 100, 3)} %   ${[...new Set(a.map((r) => r[0]))].join(', ').slice(0, o.all ? 1e9 : 150)}`); for (const [t, a] of m) for (const r of a) fault(`${t}: his other hand hangs empty ${when}, share of the poses`, r[1], 0.1, r[0]) }
let off = []
if (o.muzzles !== '0' && !realms) { const m = muzzles({ src: o.src, kinds }); out.muzzles = m.out, off = m.bad, Object.keys(m.out).length && tell(m.out) }
o.json && fs.writeFileSync(o.json, JSON.stringify(out))
off.length && console.log(`\nBROKEN LIMITS OF THE MUZZLES: ${off.length}\n  ` + off.join('\n  '))
console.log(bad.size ? `\nBROKEN LIMITS: ${bad.size}\n` + [...bad].sort((a, b) => b[1].n - a[1].n).slice(0, o.all ? 1e9 : 60).map(([k, e]) => `  ${k}: ${e.by.toFixed(2)}, limit ${e.limit}   (${e.n} times, worst ${e.who})`).join('\n') : '\nNo limit broken.')
process.exitCode = bad.size || off.length ? 1 : 0
