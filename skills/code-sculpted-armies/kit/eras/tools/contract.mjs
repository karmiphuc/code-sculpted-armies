// Is every contract kept, and would we notice if it were not?
// node eras/tools/contract.mjs          the contract of each thing against its real mesh; seconds. The build refuses the rest by itself: rfObject throws when something is missing
// node eras/tools/contract.mjs spoil    faults planted on purpose, one at a time: every one must be caught, and the good state must stay clean; a minute
// node eras/tools/contract.mjs twice    the crew scenes played twice in two processes: every bone of every pose must be the same to the last bit
// node eras/tools/contract.mjs vary [scenes=mortar]     the same crew from every army, of other men, turned and moved: the contract must hold for all of them; a minute
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { scenes } from './scenes.mjs'
import { placed } from './stage.mjs'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import { apart, verdict } from './ready.mjs'
import { loose, taken } from './shape.mjs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const OWED = 24 // things from before the contracts. This number only goes down
const src = process.env.SRC || bundle(), touch = path.resolve(root, 'eras/tools/touch.mjs'), what = process.argv[2] || 'check', asked = process.argv.find((q) => q.startsWith('scenes='))?.slice(7).split(','), crews = Object.entries(scenes).filter(([n, c]) => c.crew && (!asked || asked.includes(n))).map(([n]) => n)
if (asked && crews.length !== asked.length) { console.error(`no crew scene of that name: ${asked.filter((n) => !crews.includes(n))}`); process.exit(1) }
const run = (args) => new Promise((ok) => { let t = ''; const p = spawn(process.execPath, [touch, ...args], { env: { ...process.env, SRC: src } }); p.stdout.on('data', (c) => (t += c)), p.stderr.on('data', (c) => (t += c)), p.on('close', (code) => ok({ code, t })) })
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k) => a.map((v, i) => v + b[i] * k)
// How near the nearest of these faces is. One whose box lies farther than the best so far is not asked
const nearest = (p, L) => { let d = 1e9; for (const t of L) { const b = (t.box ??= [0, 1, 2].map((k) => [Math.min(t.T[0][k], t.T[1][k], t.T[2][k]), Math.max(t.T[0][k], t.T[1][k], t.T[2][k])])); if (Math.hypot(...b.map(([l, h], k) => Math.max(0, l - p[k], p[k] - h))) < d) d = Math.min(d, toTri(p, t.T)) } return d }
// Is any face nearer than G? The first that is, is answer enough
const touches = (p, L, G) => { for (const t of L) { const b = (t.box ??= [0, 1, 2].map((k) => [Math.min(t.T[0][k], t.T[1][k], t.T[2][k]), Math.max(t.T[0][k], t.T[1][k], t.T[2][k])])); if (b.some(([l, h], k) => p[k] < l - G || p[k] > h + G)) continue; if (toTri(p, t.T) <= G) return true } return false }
function toTri(p, [a, b, c]) { // the way from a point to a triangle
  const seg = (u, v) => { const e = sub(v, u), t = Math.max(0, Math.min(1, dot(sub(p, u), e) / (dot(e, e) || 1e-9))); return Math.hypot(...sub(p, add(u, e, t))) }, e = sub(b, a), f = sub(c, a), w = sub(p, a), ee = dot(e, e), ef = dot(e, f), ff = dot(f, f), D = ee * ff - ef * ef, u = (dot(w, e) * ff - dot(w, f) * ef) / D, v = (dot(w, f) * ee - dot(w, e) * ef) / D
  return D > 1e-9 && u >= 0 && v >= 0 && u + v <= 1 ? Math.hypot(...sub(p, add(add(a, e, u), f, v))) : Math.min(seg(a, b), seg(b, c), seg(c, a))
}
// What is wrong with the contracts as the program now has them
export function faults(g) {
  const bad = [], X = g.X, things = X('rfObjects'), say = (n, t) => bad.push(`${n}: ${t}`); let posts; try { posts = JSON.parse(X('rfPosts()')) } catch (e) { return [e.message] }
  if (posts.owed.length > OWED) say('rfOwed', `${posts.owed.length} things without a contract, there were ${OWED}: a new thing needs one`)
  for (const [name, c] of Object.entries(things)) {
    const p = X('new KnPen(1)'); c.build(p); const M = X('rfMarks')(name), far = X('new KnPen(0.55)'); c.build(far); const tris = [], bones = new Set(); for (let i = 0; i < p.I.length; i += 3) { const v = [0, 1, 2].map((k) => p.I[i + k]); bones.add(p.K[v[0] * 4]), tris.push({ b: p.K[v[0] * 4], T: v.map((k) => [p.P[k * 3], p.P[k * 3 + 1], p.P[k * 3 + 2]]) }) }
    if (p.P.some((v) => !Number.isFinite(v))) say(name, 'a corner is no number')
    // Who holds a grip needs that hand free: his role says what he has in it
    for (const [n, s] of Object.entries(c.stands === 'none' ? {} : c.stands)) { if (!s.left && !s.right) continue; const R = X('rsRoles')[s.role], held = R?.crew?.held; if (!R?.crew) say(name, `stand ${n}: a man of the role "${s.role}" has his weapon in both hands. Take "mortar" (rifle on his back)`); else if (held && held !== 'gone') say(name, `stand ${n}: a man of the role "${s.role}" comes with a ${R.crew.thing} in his arms. Take "mortar"`) }
    // What is carried has a contract of its own, one kind for each stand; only the last of it is set down
    for (const [n, s] of Object.entries(c.stands === 'none' ? {} : c.stands)) { const ways = [X('rfPlans')[s.plan] || []].flat().find((q) => q[1] === 'duty')?.[3] || []; for (const [i, w] of ways.entries()) { const Q = X('rfObjects')[w.thing]; if (!Q) say(name, `stand ${n}: he carries ${w.thing}, which has no contract`); else if (Q.rests !== 'hands') say(name, `stand ${n}: he carries ${w.thing}: its contract must say rests: "hands"`); if (w.thing !== ways[0].thing) say(name, `stand ${n}: he carries a ${ways[0].thing} and then a ${w.thing}: one man, one kind of thing`); if (w.down != null && i < ways.length - 1) say(name, `stand ${n}: way ${i} is set down before the next one begins: only the last thing can stay where it is`) } if ((s.does?.L === 'carries' || s.does?.R === 'carries') && !ways.length && !X('rsRoles')[s.role]?.crew?.thing) say(name, `stand ${n}: his hand carries, but his plan names no way of a thing`) }
    // Rows are read from the first to the last: one that comes too early in time is skipped, or takes his hands off. The plan of a stand and the tables of its hands go up in time
    for (const [n, s] of Object.entries(c.stands === 'none' ? {} : c.stands)) { const P = X('rfPlans')[s.plan], up = (L, what) => { if (Array.isArray(L)) L.forEach((q, i) => { if (i && q[0] < L[i - 1][0] - 1e-9) say(name, `stand ${n}: ${what} is not in order of time: ${L[i - 1][0]} s stands before ${q[0]} s`) }) }
      if (Array.isArray(P)) { up(P, `plan ${s.plan}`); for (const q of P) if (q[1] === 'hand' || q[1] === 'right') up(X(q[1] === 'hand' ? 'rfHandTables' : 'rfRightTables')[q[2]], `the ${q[1] === 'hand' ? 'left' : 'right'} hand of "${q[2]}"`) } }
    // It stands on the ground, and nothing of it hangs in the air (its parts where they are at the first second)
    { const B = X('rfBonesOf')(name, 0, []), own = tris.map(({ b, T }) => ({ T: T.map((v) => [0, 4, 8].map((r) => B[b * 12 + r] * v[0] + B[b * 12 + r + 1] * v[1] + B[b * 12 + r + 2] * v[2] + B[b * 12 + r + 3])) })).filter(({ T }) => T[0][1] > -300) /* (what lies 3 m under the ground is hidden on purpose: it appears later) */, low = Math.min(...own.map((q) => Math.min(q.T[0][1], q.T[1][1], q.T[2][1])))
      if (c.touch !== 'underfoot' && c.rests !== 'hands') { if (low > 1) say(name, `it hovers: its lowest corner is ${low.toFixed(1)} cm above the ground`); if (low < -Math.max(5, c.digs || 0) - 0.5) say(name, `it stands ${(-low).toFixed(1)} cm in the ground: say digs: ${Math.ceil(-low)} if it shall`) }
      if (c.touch !== 'underfoot') { const G = loose(own, c.loose ?? 1).filter((q) => c.rests === 'hands' || q.lo[1] > Math.max(1, c.loose ?? 1)); for (const q of G.slice(c.rests === 'hands' ? 1 : 0, 4)) say(name, `a part hangs in the air, more than ${c.loose ?? 1} cm from the rest: from ${q.lo.map((v) => v.toFixed(0))} to ${q.hi.map((v) => v.toFixed(0))}`) } }
    // What moves: it does not jump from place to place, does not shake, and stays joined where it was joined at the first second
    if (c.moves !== 'none') { let shots = [], end = 0; for (const s of Object.values(c.stands === 'none' ? {} : c.stands)) for (const q of [X('rfPlans')[s.plan] || []].flat()) { if (q[1] === 'duty' && q[4]?.length) shots = q[4]; if (q[1] === 'end') end = Math.max(end, q[0]) }
      const put = (B, b, v) => [0, 4, 8].map((r) => B[b * 12 + r] * v[0] + B[b * 12 + r + 1] * v[1] + B[b * 12 + r + 2] * v[2] + B[b * 12 + r + 3]), B0 = X('rfBonesOf')(name, 0, []), far3 = (a, b) => Math.hypot(...sub(a, b)); end = Math.min(end || 8, 20)
      for (const b of new Set(tris.map((t) => t.b))) { const own = tris.filter((t) => t.b === b), corners = own.flatMap((t) => t.T), ends = [0, 1, 2].flatMap((k) => [corners.reduce((m, v) => (v[k] > m[k] ? v : m)), corners.reduce((m, v) => (v[k] < m[k] ? v : m))]), at = (t) => { const B = X('rfBonesOf')(name, t, shots); return ends.map((v) => put(B, b, v)) }, way = (p, q) => Math.max(...p.map((v, i) => far3(v, q[i])))
        let was = at(0), travel = 0, dir = null, jump = null, wild = [0, 0]; const turns = [], start = was; for (let t = 1 / 60; t <= end; t += 1 / 60) { const now = at(t), d = way(now, was); travel = Math.max(travel, way(now, start))
          if (d > 1.5 && now[0][1] > -300 && was[0][1] > -300 && !jump) { let q = was, most = 0; for (let i = 1; i <= 32; i++) { const r = at(t - 1 / 60 + i / 1920); most = Math.max(most, way(r, q)), q = r } if (most > d / 2 && most > 1.5) jump = [t, most] } // (in ever shorter times a real movement gets ever shorter, a jump does not)
          if (d > 0.02) { const i = now.findIndex((v, k) => far3(v, was[k]) === d), w = sub(now[i], was[i]); if (dir && dir.i === i && dot(w, dir.w) < 0) { turns.push(t); const n = turns.filter((x) => x > t - 1).length; if (n > wild[0]) wild = [n, t] } dir = { i, w } } was = now }
        // A handle that somebody holds does not whirl: his arm goes round with it. Turns a second, over a third of a second
        let whirl = [0, 0]; if (tris.some((t) => t.b === b) && Object.keys(c.grips === 'none' ? {} : c.grips).some((k) => M[k].bone === b)) { const turned = (t) => { const p = X('rfBonesOf')(name, t, shots).slice(b * 12, b * 12 + 12), q = X('rfBonesOf')(name, t + 1 / 60, shots).slice(b * 12, b * 12 + 12); let tr = 0; for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) tr += p[i * 4 + k] * q[i * 4 + k]; return Math.acos(Math.max(-1, Math.min(1, (tr - 1) / 2))) / (2 * Math.PI) * 60 }; const V = []; for (let t = 0; t < end; t += 1 / 60) { V.push(turned(t)); const L = V.slice(-20), a = L.length === 20 ? L.reduce((x, y) => x + y) / 20 : 0; if (a > whirl[0]) whirl = [a, t] } }
        const m = Object.entries(c.moves).find(([, v]) => v.bone === b)?.[0] || `bone ${b}`; if (whirl[0] > 2.5) say(name, `${m} whirls round ${whirl[0].toFixed(1)} times a second at ${whirl[1].toFixed(1)} s, with a hand on it`); if (jump) say(name, `${m} jumps ${jump[1].toFixed(1)} cm in no time, at ${jump[0].toFixed(2)} s`); if (wild[0] > 6) say(name, `${m} shakes: ${wild[0]} times there and back in the second before ${wild[1].toFixed(1)} s`)
        if (b === 0 || travel < 1) continue
        // Its corners that touch the rest at the first second. Later at least one of them still does: a lever stays on its pin, a plunger in its hole
        const slack = c.loose ?? 1, rest = tris.filter((t) => t.b !== b), stood = rest.map(({ b: k, T }) => ({ b: k, T: T.map((v) => put(B0, k, v)) })), box = [0, 1, 2].map((k) => [Math.min(...ends.map((v) => put(B0, b, v)[k])) - slack, Math.max(...ends.map((v) => put(B0, b, v)[k])) + slack]), close = stood.filter(({ T }) => box.every(([l, h], k) => Math.max(T[0][k], T[1][k], T[2][k]) >= l && Math.min(T[0][k], T[1][k], T[2][k]) <= h)), spots = [...new Map(corners.map((v) => [v.map((x) => x.toFixed(1)).join(), v])).values()].filter((v) => touches(put(B0, b, v), close, slack)); if (!spots.length) continue
        let off = null; for (let i = 1; i <= 24 && !off; i++) { const t = end * i / 24.5, B = X('rfBonesOf')(name, t, shots), moved = new Set([...new Set(rest.map((q) => q.b))].filter((k) => [...Array(12).keys()].some((e) => Math.abs(B[k * 12 + e] - B0[k * 12 + e]) > 1e-6))), here = rest.map((q, j) => (moved.has(q.b) ? { T: q.T.map((v) => put(B, q.b, v)) } : stood[j])); if (put(B, b, spots[0])[1] < -300) continue; if (!spots.some((v) => touches(put(B, b, v), here, slack + 0.5))) off = [t, Math.min(...spots.map((v) => nearest(put(B, b, v), here)))] }
        if (off) say(name, `${m} has come off: at ${off[0].toFixed(1)} s the place where it was joined is ${off[1].toFixed(1)} cm from the rest. About which point does it turn?`) } }
    // Two fists on one thing need room, a fist has nothing else running through it, and a hand on a bar is closed
    for (const [n, s] of Object.entries(c.stands === 'none' ? {} : c.stands)) { const a = s.left && M[s.left], b = s.right && M[s.right]; if (a && b && Math.hypot(...sub(a.at, b.at)) < 9.5) say(name, `stand ${n}: his two fists are ${Math.hypot(...sub(a.at, b.at)).toFixed(1)} cm apart, they need 9.5`)
      for (const [side, h] of [['left', 0], ['right', 1]]) { const m = s[side] && M[s[side]], hand = s.hands?.[h]; if (m && hand && hand !== 'grip' && hand !== 'trigger' && m.r <= (hand === 'cup' ? 2.2 : 3)) say(name, `stand ${n}: his ${side} hand is "${hand}" on a bar of ${m.r} cm, it does not close round it`) } }
    // A grip is on the thing: the surface of its own part lies as far from the middle of the fist as the bar is thick; and a fist has room along the bar
    for (const n of Object.keys(c.grips === 'none' ? {} : c.grips)) { const m = M[n], part = tris.filter((q) => q.b === m.bone), u = Math.abs(m.bar[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], x = add(u, m.bar, -dot(u, m.bar)), l = Math.hypot(...x), y = [m.bar[1] * x[2] - m.bar[2] * x[1], m.bar[2] * x[0] - m.bar[0] * x[2], m.bar[0] * x[1] - m.bar[1] * x[0]]
      const d = Math.max(...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * Math.PI / 4, q = add(add(m.at, x, Math.cos(a) * m.r / l), y, Math.sin(a) * m.r / l); return nearest(q, part) })); if (d > 0.6) { const on = [...new Set(tris.map((q) => q.b))].find((b) => b !== m.bone && [0, 2, 4, 6].every((k) => { const a = k * Math.PI / 4; return nearest(add(add(m.at, x, Math.cos(a) * m.r / l), y, Math.sin(a) * m.r / l), tris.filter((q) => q.b === b)) <= 0.6 })); say(name, `grip ${n}: ${on != null ? `its mark hangs on bone ${m.bone}, the bar on bone ${on}: make the mark while p.on(${on}) is on` : `there is no bar of ${m.r} cm round that place, its surface is ${d.toFixed(1)} cm off`}`); continue } { const k = taken(tris, m); if (k > 0.02) say(name, `grip ${n}: something else runs through the fist (${Math.round(k * 100)} % of its room)`) } if (!m.from && c.stands !== 'none') say(name, `grip ${n}: from which side does the hand come?`)
      for (const e of [-3, 3]) { const q = add(m.at, m.bar, e), l = nearest(q, part); if (l > m.r + 1.2) say(name, `grip ${n}: the bar ends ${Math.abs(e)} cm from the middle of the fist`) } }
    // A hole is open: nothing crosses it as deep as the contract says, and what goes in is thinner
    for (const [n, w] of Object.entries(c.openings === 'none' ? {} : c.openings)) { const m = M[n], in_ = w.takes === 'man' ? 20 : (() => { const q = X('new KnPen(1)'); things[w.takes].build(q); let r = 0; for (let i = 0; i < q.P.length; i += 3) r = Math.max(r, Math.hypot(q.P[i], q.P[i + 2])); return r })(); if (in_ >= m.r) say(name, `opening ${n} is ${m.r} cm wide, what goes in ${in_.toFixed(1)}`)
      let shut = 0; for (let d = 0.5; d < w.deep; d += 0.5) { const q = add(m.at, m.bar, d); if (nearest(q, tris) < in_ * 0.985) { shut = d; break } } if (shut) say(name, `opening ${n} is blocked ${shut} cm down`) }
    // Moving parts have corners of their own, and really move
    for (const [n, m] of Object.entries(c.moves === 'none' ? {} : c.moves)) { if (!bones.has(m.bone)) say(name, `moving part ${n}: nothing hangs on bone ${m.bone}`); const at = (t) => [...X('rfBonesOf')(name, t, [5]).slice(m.bone * 12, m.bone * 12 + 12)].join(), was = at(0); let went = false; for (let t = 0; t < 20 && !went; t += 0.05) went = at(t) !== was; if (!went && !m.still) say(name, `moving part ${n} never moves`) }
    if (bones.size > 1 && c.moves === 'none') say(name, `it has ${bones.size} parts, but the contract says nothing moves`)
    // Nobody stands in it
    for (const [n, s] of Object.entries(c.stands === 'none' ? {} : c.stands)) { let d = 1e9; for (const y of [30, 60, 90, 120]) d = Math.min(d, nearest([s.at[0], y, s.at[1]], tris)); if (d < 12) say(name, `stand ${n} is in the thing: ${d.toFixed(0)} cm from the middle of the man`) ; if (!X('rfPlans')[s.plan]) say(name, `stand ${n}: there is no plan ${s.plan}`) }
  }
  // The sixth place of a hand's row is an event, a word that is heard: a number there broke the sound of a film
  for (const [t, T] of [['left', X('rfHandTables')], ['right', X('rfRightTables')]]) for (const [n, L] of Object.entries(T)) for (const k of L) if (k[5] != null && typeof k[5] !== 'string') say('hands', `${t} "${n}" at ${k[0].toFixed(2)} s: the event is no word`)
  for (const n of Object.keys(scenes)) try { placed(scenes[n], posts) } catch (e) { say('scene ' + n, e.message) }
  return bad
}
// docs/ADD-AN-OBJECT.md quotes the mortar and the exploder: every line of code there must still stand in the source
function quotes() {
  const flat = (t) => t.replace(/\s+/g, ' '), page = fs.readFileSync(path.resolve(root, 'docs/ADD-AN-OBJECT.md'), 'utf8'), dir = path.resolve(root, 'eras/src'), all = flat([...fs.readdirSync(dir).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')), ...['scenes.mjs', 'contract.mjs', 'faults/exploder.js', 'faults/dynamo.js'].map((f) => fs.readFileSync(path.resolve(root, 'eras/tools', f), 'utf8'))].join('\n'))
  return [...page.matchAll(/```js\n([\s\S]*?)```/g)].flatMap((m) => m[1].split('\n')).map((l) => flat(l).trim()).filter((l) => l && !all.includes(l)).map((l) => `docs/ADD-AN-OBJECT.md quotes what the source no longer says: ${l.slice(0, 120)}`)
}
if (what === 'check') {
  let g; try { g = openGame(src) } catch (e) { console.log('REFUSED', e.message), process.exit(1) } // (rfObject itself says no)
  const bad = [...faults(g), ...quotes()], n = Object.keys(g.X('rfObjects')); bad.forEach((b) => console.log('REFUSED', b)); console.log(bad.length ? `${bad.length} times a contract is broken` : `${n.length} contracts kept (${n.join(', ')}), ${g.X('rfOwed').length} things still without one`); process.exitCode = bad.length ? 1 : 0
}
if (what === 'twice') {
  let bad = 0; for (const n of crews) { const [a, b] = await Promise.all([0, 1].map(() => run([`scenes=${n}`, 'hash=1']))), h = (q) => /played: (\w+)/.exec(q.t)?.[1]; const same = h(a) && h(a) === h(b); bad += !same; console.log(same ? 'same' : 'DIFFERENT', n, h(a), h(b)) } process.exitCode = bad ? 1 : 0
}
if (what === 'vary') {
  const jobs = crews.flatMap((n) => [['army=east'], ['army=rebel'], ['army=hired'], ['turn=137'], ['turn=-81', 'army=rebel', 'men=2'], ...[1, 2, 3, 4, 5, 6, 7].map((k) => [`men=${k}`])].map((v) => [n, v])), all = jobs.length; let bad = 0
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) { const [n, v] = jobs.shift(), r = await run([`scenes=${n}`, 'secs=8.6', ...v]); bad += !!r.code; console.log(r.code ? 'BROKEN' : 'kept  ', n, v.join(' '), r.code ? '\n' + r.t : '') } })); console.log(bad ? `${bad} of ${all} variations break the contract` : `the contract holds in all ${all} variations`), process.exitCode = bad ? 1 : 0
}
if (what === 'spoil') {
  const M = 'rfObjects.rfMortar', wrap = (body) => `const b=${M}.build;${M}.build=(p)=>{b(p);${body}}`, table = (T, fn) => `${T}=${T}.map(${fn})`
  // [what is wrong, how it is done, who must see it: the program itself (load), the mesh check (mesh), or the played scene (touch), a word of the answer]
  const all = [
    ['nothing', '1', 'good', ''],
    ['no word about grips', "rfObject('rfX',{build:rfMortar,touch:'solid',stands:'none',openings:'none',moves:'none'})", 'load', 'grips is missing'],
    ['solid or soft not said', "rfObject('rfX',{build:rfMortar,grips:'none',stands:'none',openings:'none',moves:'none'})", 'load', 'touch must be'],
    ['a stand without a direction', "rfObject('rfX',{build:rfMortar,touch:'solid',grips:'none',stands:{a:{at:[0,0],role:'mortar',plan:'mortarLay'}},openings:'none',moves:'none'})", 'load', 'which way does he face'],
    ['a stand works at a grip that is not there', "rfObject('rfX',{build:rfMortar,touch:'solid',grips:{wheel:{hand:'L'}},stands:{a:{at:[0,0],faces:0,role:'mortar',plan:'mortarLay',left:'wheel',right:'sight'}},openings:'none',moves:'none'})", 'load', 'there is no grip'],
    ['nobody says what a hand does', "rfObject('rfX',{build:rfMortar,touch:'solid',grips:'none',stands:{a:{at:[0,0],faces:0,role:'mortar',plan:'mortarLay',left:'free'}},openings:'none',moves:'none'})", 'load', 'what does his right hand do'],
    ['a new thing without a contract', "rfOwed.push('rfCart')", 'mesh', 'a new thing needs one'],
    ['a grip the builder does not mark', `${M}.grips.crank={hand:'L'}`, 'mesh', 'is not marked in its builder'],
    ['a mark nobody declared', wrap("rfMark(p,'odd',[0,50,20],{bar:[0,1,0],r:1})"), 'mesh', 'does not stand in it'],
    ['a grip beside the thing', wrap('p.marks.sight.at[0]+=4'), 'mesh', 'grip sight'],
    ['the mouth is shut', wrap("p.on(1).tube([[0,90,37],[0,91,37]],4.4,{seg:12,cap:'bt'})"), 'mesh', 'is blocked'],
    ['the hole is too narrow', wrap('p.marks.mouth.r=3.5'), 'mesh', 'what goes in'],
    ['the wheel does not turn', 'rfWheelTurn=()=>0', 'mesh', 'never moves'],
    ['a number where an event stands', 'rfRightTables.give[1][5]=15', 'mesh', 'the event is no word'],
    ['a man stands in the tube', `${M}.stands.layer.at=[4,40]`, 'mesh', 'is in the thing'],
    ['the layer stands 8 cm too far', `${M}.stands.layer.at=[57,37]`, 'touch', 'is not on rfMortar.wheel'],
    ['the wheel turns without the hand', 'const s=rfSpot;rfSpot=(k,c)=>{const q=s(k,c);if(k[1]===8&&k[2]==="wheel"){const g=rfMarkAt("rfMortar","wheel",0,[]);return [rfIntoMan(c.r,g.at),q[1],q[2]]}return q}', 'touch', 'is not on rfMortar.wheel'],
    ['the layer never takes the sight', 'rfRightTables.lay=[rfFrom(1),[0.5,7,1],[1,7,1]]', 'touch', 'never has his right hand'],
    ['a hand from the wrong side', wrap('p.marks.sight.from=[-1,0,0]') + ';const s=rfSpot;rfSpot=(k,c)=>{const q=s(k,c);return k[1]===8&&k[2]==="sight"?[q[0],q[1],q[2].map((v)=>-v)]:q}', 'touch', 'from the wrong side'],
    ['nobody holds the bomb', table('rfHandTables.serve', '(k)=>k[1]===10?[k[0],7,0]:k') + ';' + table('rfRightTables.serve', '(k)=>k[1]===10?[k[0],7,1]:k'), 'touch', 'hangs in the air'],
    ['the bomb goes in beside the mouth', "for(const w of rfPlans.mortarServe[0][3])for(const k of w.keys.slice(3))k[1]=rfAdd(k[1],[3,0,0])", 'touch', 'goes through rfMortar'],
    ['the bomb goes in aslant', "for(const w of rfPlans.mortarServe[0][3])for(const k of w.keys.slice(3))k[2]=rfNorm(rfAdd(k[2],[0.2,0,0]))", 'touch', 'rfMortar'],
    ['the feeder kneels in the crate', `${M}.beside.crate.at=[-62,-50]`, 'touch', 'in rfBombCrate'],
    ['the crate was moved, the plan was not', `${M}.beside.crate.at=[-130,-28]`, 'touch', 'out of nowhere'],
    ['two men in one place', `${M}.stands.leader.at=[-60,45]`, 'touch', 'in officer3'],
    ["a hand in another man's hand", "rfHandTables.give=[rfFrom(0),[0.5,2,[14,101,62],[0,1,0],[0,0,1]],[1,2,[14,101,62],[0,1,0],[0,0,1]]]", 'touch', 'hand L in mortar1 hand L'],
    ['the layer ducks into the loader', 'rfMoves.layDuck=()=>[[0.3,{hy:60,hz:14,hp:0.5,sp:0.7}],[1.2,{hy:60}]]', 'touch', 'in mortar2 helmet'],
    ['the bomb is drawn with spikes', 'rfHigh[1]=0;rfThingBuild.bomb=Object.assign((p)=>{p.on(18),rfBomb(p)},{of:rfBomb});knPieces.clear()', 'touch', 'out of shape'],
    ['the same with a thing that only its way names', 'rfHigh[1]=0;rfThingBuild.bomb.of=0;rfThing.rfBomb={...rfThing.bomb};rfThingBuild.rfBomb=Object.assign((p)=>{p.on(18),rfBomb(p)},{of:rfBomb});knPieces.clear()', 'touch', 'out of shape'],
['a wrist bent too far', "const o=rfSolve;rfSolve=(d,F)=>{o(d,F);const B=d.B,k=84,J=knJoint[7],p=[0,4,8].map((r)=>B[k+r]*J[0]+B[k+r+1]*J[1]+B[k+r+2]*J[2]+B[k+r+3]),c=Math.cos(1.2),q=Math.sin(1.2);for(let j=0;j<4;j++){const x=B[k+j]-(j>2?p[0]:0),z=B[k+8+j]-(j>2?p[2]:0);B[k+j]=x*c+z*q+(j>2?p[0]:0),B[k+8+j]=z*c-x*q+(j>2?p[2]:0)}}", 'touch', 'wrist L bent'],
    ['the layer lets go of the wheels too soon', "for(const T of [rfHandTables,rfRightTables]){const n=T.layHow.length;T.layHow=[...T.layHow.slice(0,n-1),[1.6,7,0],[2,7,0]]}", 'touch', 'takes his', 'howitzer'],
    ['the shot comes from the wrong man', "rfPlans.howWord=rfPlans.howWord.filter((k)=>k[1]!=='boom');rfPlans.howLay=rfPlans.howLay.concat([[8.2,'boom',{at:[0,0,0],way:[0,0,1],big:1}]]).sort((a,b)=>a[0]-b[0])", 'touch', 'do not reach', 'howitzer'],
    ['the grenade hangs beside the fist', "const o=rfTickMore,p=rfPlaceItems;rfPlaceItems=(d,C)=>{p(d,C);if(d.rf.nade==='fist')d.B[18*12+7]+=60}", 'touch', 'does not hold his grenade', 'fight'],
    ['a shell carried through the man beside him', "rfThing.shell.chest[0][0]+=10;rfThing.shell.chest[0][2]-=12", 'touch', 'shell of loader3 in mortar4', 'crew'],
    ['the bomb is gone before it is in the tube', "for(const w of rfPlans.mortarServe[0][3])w.to-=0.5", 'touch', 'is gone'],
  ]
  const answer = async ([, js, who, , where]) => {
    if (who === 'touch' || who === 'good') { const r = await run([`scenes=${where || 'mortar'}`, ...(where ? ['step=0.1'] : ['secs=5.6']), `js=${js}`]); if (who === 'touch') return r.t; const g = openGame(src), m = faults(g); return m.length || r.code ? m.join('; ') + r.t : '' }
    const g = openGame(src); try { g.X(`(()=>{${js};rfMarked.clear();return 1})()`) } catch (e) { return e.message } return who === 'load' ? '' : faults(g).join('; ')
  }
  // What lets a film be drawn (ready.mjs) must say no as well
  const film = [['a check dies without a word', !verdict('weight', { code: 1, t: '' }).length], ['a check is killed', !verdict('weight', { code: null, t: '== near: clean' }).length], ['a number in the film is none', apart([[1, null]], [[1, 0]]) <= 0.1], ['a number in the check is none', apart([[1, 2]], [[1, NaN]]) <= 0.1], ['a man is missing in the film', apart([[1]], [[1, 2]]) <= 0.1], ['the film is 1 cm off', apart([[1, 2]], [[1, 3]]) <= 0.1]], through = film.filter(([, drawn]) => drawn); for (const [n, drawn] of film) console.log(drawn ? 'MISSED' : 'right ', 'the film:', n)
  if (apart([[1, 2]], [[1, 2]]) !== 0 || verdict('weight', { code: 0, t: 'all well' }).length) through.push('the good state'), console.log('MISSED the film refuses what is good')
  let missed = through.length; const line = [...all]; await Promise.all(Array.from({ length: 4 }, async () => { while (line.length) { const q = line.shift(), t = await answer(q), ok = q[2] === 'good' ? t === '' : t.includes(q[3]) && !/^\s+at |SyntaxError/m.test(t); missed += !ok; console.log(ok ? 'right ' : 'MISSED', q[0].padEnd(44), ok ? (q[2] === 'good' ? 'clean' : t.split(/\n|; /).find((l) => l.includes(q[3])).trim().slice(0, 110)) : '-> ' + t.slice(0, 700)) } }))
  console.log(missed ? `${missed} of ${all.length + film.length} not as they should be` : `all ${all.length - 1 + film.length} planted faults caught, the good state clean`), process.exitCode = missed ? 1 : 0
}
