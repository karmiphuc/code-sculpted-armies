// A round that nobody has written: every man decides for himself, second by second, and what comes of it is the scene. Another number, another round, and perhaps another winner.
// node eras/tools/battle.mjs NAME [seed=1] [men=5] [land=oasis] [armies=west,rebel]    fights one round, writes eras/scenes/NAME.json
// node eras/tools/battle.mjs match NAME [rounds=5] ...                                  NAME1.json, NAME2.json ...: who loses a round thinks of something else for the next
// node eras/tools/battle.mjs stats [n=12] ...                                          fights and writes nothing: who wins how often, how long it takes
// The men are the very men of the film (rfPlayer), and the round is fought with their bodies: a shot leaves when the plan says "fire", a man is where his feet have brought him.
// All numbers of the fight (spread, fear, haste) are chosen for a good game, they are not measured on real weapons.
import { bundle } from './bundle.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { man } from './hands.mjs'
import { CM } from './stage.mjs'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
const words = process.argv.slice(2), o = Object.fromEntries(words.filter((a) => a.includes('=')).map((a) => a.split('='))), names = words.filter((a) => !a.includes('=')), g = openGame(bundle()), X = g.X, dir = path.resolve(root, 'eras/scenes'), rad = Math.PI / 180
const dice = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const n2 = (v) => +v.toFixed(2), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), turned = ([x, z], a) => { const s = Math.sin(a), c = Math.cos(a); return [x * c + z * s, z * c - x * s] }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), to = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1])
const A = 90 * rad, SIZE = X('rfCoverSize') // the attack goes along A; everything below in cm
// ----- The ground: no two alike. A man uses a cover from his own side -----
const boxOf = (n) => { const p = X('new KnPen(0.55)'), soil = X('knMat').soil; X(n)(p); let w = 0, d = 0, h = 0; for (let i = 0; i < p.P.length / 3; i++) if (p.K[i * 4 + 3] !== soil) w = Math.max(w, Math.abs(p.P[i * 3])), d = Math.max(d, Math.abs(p.P[i * 3 + 2])), h = Math.max(h, p.P[i * 3 + 1]); return [w, -d, d, h] }
function ground(r) {
  const things = [], kinds = ['rfBags', 'rfBags', 'rfWall', 'rfBarrier'], free = (v, u, m) => things.every((t) => Math.hypot(t.uv[0] - v, (t.uv[1] - u) * 1.35) > m + (t.tall ? 95 : 0)), lay = (n, v, u, a, tall = false) => { const [w, z0, z1, h] = SIZE[n] || boxOf(n); things.push({ n, uv: [v, u], at: turned([v, u], A), a, w, z0, z1, h, tall }) }
  // What bars the view, and stakes; then covers wherever there is room: nobody lined them up
  lay('rfWreck', (r() < 0.5 ? -1 : 1) * (330 + r() * 150), (r() - 0.5) * 260, A + (r() - 0.5) * 0.9, true); for (let k = 0, n = 0; k < 40 && n < 2; k++) { const v = (r() - 0.5) * 900, u = (r() - 0.5) * 700; if (free(v, u, 260)) lay('rfHedgehog', v, u, r() * 3), n++ }
  for (const [u0, u1, n] of [[-650, -420, 4], [420, 650, 4], [-400, -130, 3], [130, 400, 3], [-110, 110, 2]]) for (let k = 0, m = 0; k < 90 && m < n; k++) { const v = (r() - 0.5) * 1040, u = u0 + r() * (u1 - u0); if (free(v, u, 300 - k * 0.8)) lay(kinds[Math.floor(r() * 4)], v, u, A + (r() - 0.5) * 0.6), m++ }
  return things.map((t) => { const p = (x, z) => { const q = turned([x, z], t.a); return [t.at[0] + q[0], t.at[1] + q[1]] }; return { ...t, p, mid: p(0, (t.z0 + t.z1) / 2), box: (m) => [p(-t.w - m, t.z0 - m), p(t.w + m, t.z0 - m), p(t.w + m, t.z1 + m), p(-t.w - m, t.z1 + m)] } })
}
const cuts = (a, b, P) => { const side = (p, q, w) => (q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0]), inside = (w) => { const S = P.map((p, i) => Math.sign(side(p, P[(i + 1) % 4], w))); return S.every((s) => s >= 0) || S.every((s) => s <= 0) }; return inside(a) || inside(b) || P.some((p, i) => { const q = P[(i + 1) % 4]; return side(a, b, p) * side(a, b, q) < 0 && side(p, q, a) * side(p, q, b) < 0 }) }
const offLine = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), u = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / l; return [u, Math.abs((p[0] - a[0]) * d[1] - (p[1] - a[1]) * d[0]) / l] }
// ----- What a side is up to. The loser draws anew -----
export const tactics = (r) => ({ push: n2(0.5 + r() * 1.3), care: n2(0.4 + r() * 1.2), flank: n2(r() * 1.4), fire: n2(0.6 + r() * 0.9) })
const calls = (t) => `${t.push > 1.25 ? 'storms' : t.push > 0.85 ? 'presses on' : 'waits'}, ${t.flank > 0.8 ? 'goes round' : 'comes straight'}, ${t.care > 1.05 ? 'careful' : 'bold'}`
const ROLES = ['leader', 'rifle', 'gunner', 'rifle', 'marksman', 'grenadier', 'rifle', 'rifle'], AIM = { marksman: 0.95, gunner: 2.2, leader: 1.6, rifle: 1.45, grenadier: 1.5 }, MAG = { gunner: 60, marksman: 10 }
export function fight(seed, { armies = ['west', 'rebel'], men: each = 5, minds, most = 45 } = {}) {
  const r = dice(seed * 9176 + 77), side = minds || [tactics(r), tactics(r)], men = [], log = []; let T = 0
  const along = (p, team) => { const [, u] = turned(p, -A); return team ? -u : u }
  const spotsOf = (things) => things.flatMap((t, i) => (SIZE[t.n] ? [0, 1] : []).flatMap((team) => [-26, 26].map((x) => ({ i, team, at: team ? t.p(x, t.z1 + 69) : t.p(x, t.z0 - 69), face: t.a + (team ? Math.PI : 0) })))).filter((s) => things.every((t) => !cuts(s.at, s.at, t.box(60))))
  // Ground on which each side can reach enough covers in a straight run
  let things, spots; for (let k = 0; k < 400; k++) { things = ground(r), spots = spotsOf(things); if ([0, 1].every((team) => new Set(spots.filter((s) => { if (s.team !== team || along(s.at, team) > -110) return false; const [v] = turned(s.at, -A), from = turned([v, (team ? 1 : -1) * 960], A); return things.every((t) => !cuts(from, s.at, t.box(50))) }).map((s) => s.i)).size > each)) break }
  const put = (m, t, ...e) => { t = n2(t); let i = m.plan.length - 1; while (i > m.P.i && m.plan[i - 1][0] > t) i--; m.plan.splice(i, 0, [t, ...e]) }
  const where = (m) => { const q = turned([m.P.x, m.P.z], m.a); return [m.at[0] + q[0], m.at[1] + q[1]] }, faces = (m) => m.a + m.P.yaw
  const clear = (a, b, but) => things.every((t) => t === but || !cuts(a, b, t.box(37)))
  // The shortest way round what stands there, at most two corners
  const way = (a, b) => { const C = things.flatMap((t) => t.box(62)).filter((c) => clear(c, c)), L = []; if (clear(a, b)) return [b]; const A1 = C.filter((c) => clear(a, c)), B1 = C.filter((c) => clear(c, b)); for (const c of A1) if (B1.includes(c)) L.push([far(a, c) + far(c, b), [c, b]]); if (!L.length) for (const c of A1) for (const d of B1) if (far(c, d) > 40 && clear(c, d)) L.push([far(a, c) + far(c, d) + far(d, b), [c, d, b]]); return L.sort((p, q) => p[0] - q[0])[0]?.[1] }
  // A run, tried out beforehand with a second self: it steers from corner to corner, brakes, and must come to rest behind the cover. Feet decide where a man stops, so several paces are tried
  const run = (m, spot, face) => {
    const from = where(m), W = m.start ? [spot.at] : way(from, spot.at); if (!W) return null; let best = null
    for (const [brake, slower, pace] of m.start ? [[150, 110, 1.75]] : [[150, 110, 1.75], [130, 260, 1.3], [170, 40, 1.75], [130, 180, 1.3], [130, 340, 1.3], [110, 260, 1.55], [130, 100, 1.2], [130, 420, 1.45]]) { // (his left foot decides: another pace on the last metres, other footfalls)
      const plan = m.plan.slice(0, -1).map((e) => [...e]), twin = { ...m, plan }, add = (t, ...e) => { t = n2(t); let i = plan.length; while (i > 0 && plan[i - 1][0] > t) i--; plan.splice(i, 0, [t, ...e]) }, end = [90, 'end'], n0 = plan.length
      plan.push(end); const P = (twin.P = man(g, m.role, m.army, JSON.stringify(plan).slice(1, -1), m.seed).P), at = () => where(twin), say = (...e) => { let i = P.plan.length - 1; P.plan.splice(i, 0, [n2(P.t + 0.02), ...e]) }, track = []
      while (P.t < T - 1e-6) P.tick(1 / 60)
      const t0 = P.t, tick = () => { P.tick(1 / 60), track.push([...at(), faces(twin)]) }, wait = (s) => { const e = P.t + s; while (P.t < e) tick() }, turn = (a, s) => { const d = wrap(a - faces(twin)); Math.abs(d) > 0.02 && say('turn', [n2(d), s]); return Math.abs(d) }
      if (!m.start) { say('hold', 'low'), say('post', 'rise'), wait(1.0), say('hold', 'port'); const d = turn(to(at(), W[0]), 0.55); wait(d > 0.05 ? 0.6 : 0.1), say('go', 2.5), say('low', 0.6) }
      let k = 0, fixed = 0, slow = false; while (P.t < t0 + 9) { const p = at(), last = k === W.length - 1, l = far(p, W[k]); if (!last && l < 72) { k++, turn(to(p, W[k]), 0.35), fixed = P.t + 0.42; continue } if (P.t > fixed && l > 120 && Math.abs(wrap(to(p, W[k]) - faces(twin))) > 0.05) turn(to(p, W[k]), 0.25), fixed = P.t + 0.4; if (last && !slow && l < brake + slower) say('go', pace), slow = true; if (last && l < brake) break; tick() }
      say('stop'); wait(1.15); const d = turn(face, 0.5); wait(d > 0.05 ? 0.55 : 0.05), say('low', 0), say('hold', 'low'), say('post', 'kneel'), wait(0.95); const p = at(), q = turned([p[0] - spot.at[0], p[1] - spot.at[1]], -spot.face), miss = Math.max(q[1] > 0 ? q[1] * 2 : -q[1] * 0.6, Math.abs(q[0]) * 0.6)
      if (track.some((p) => things.some((t) => cuts(p, p, t.box(27))))) continue // (he would brush a corner)
      if (!best || miss < best.miss) best = { miss, track, t0, ends: P.t, events: P.plan.slice(n0, -1) }; if (miss < 14 || m.start) break
    }
    return best && (best.miss < 24 || m.start) ? best : null
  }
  const placeAt = (m, t) => (m.track && t < m.track.ends ? m.track.track[clamp(Math.round((t - m.track.t0) * 60), 0, m.track.track.length - 1)] : where(m))
  const hips = (v) => { const B = v.P.d.B, [x, , z] = v.P.world([B[3] + B[1] * 100, 0, B[11] + B[9] * 100]), q = turned([x, z], v.a); return [v.at[0] + q[0], v.at[1] + q[1]] } // (where the fallen really lie)
  const meets = (m, w) => men.some((v) => v !== m && w.track.some((p, i) => i % 6 === 0 && far(p, v.dead ? hips(v) : placeAt(v, w.t0 + i / 60)) < (v.dead ? 135 : 82)))
  // Does cover stand between: low things near him who is shot at
  const hidden = (a, v) => things.some((t) => far(t.mid, where(v)) < 150 && cuts(a, where(v), t.box(0)))
  const inLine = (m, p) => men.some((v) => { if (v === m || v.team !== m.team) return false; const [u, d] = offLine(placeAt(v, T), where(m), p); return u > 0 && u < 4000 && d < 58 })
  // Another's cover close before his muzzle: he would fire into it
  const blocked = (m, p) => { const a = where(m), l = far(a, p), e = [a[0] + (p[0] - a[0]) / l * Math.min(l, 410), a[1] + (p[1] - a[1]) / l * Math.min(l, 410)]; return things.some((t, i) => i !== m.spot.i && t.n !== 'rfHedgehog' && cuts(a, e, t.box(12))) }
  const foes = (m) => men.filter((v) => v.team !== m.team && !v.dead), sees = (m, v) => v.pose !== 'hid' && !things.some((t) => t.tall && cuts(where(m), where(v), t.box(5)))
  const down = (m, by) => { m.dead = T, m.plan.splice(m.P.i, m.plan.length, [n2(T + 0.02), 'die', m.pose === 'run' ? (r() < 0.6 ? 'run' : 'sink') : Math.abs(wrap(faces(m) - m.spot.face)) < 0.12 && r() < 0.6 ? 'slump' : 'knock'], [90, 'end']), m.track = null, m.mind = null, log.push([n2(T), `${m.name} falls to ${by.name}`]) }
  const shoot = (m, v) => {
    put(m, T, 'fire'), m.shots++, m.mag--; const p = where(m), q = where(v), l = far(p, q), s = (AIM[m.role] + 1.7 * m.fear + (v.pose === 'run' ? 1.6 : 0)) * rad, bell = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()), x = l * Math.tan(wrap(faces(m) - to(p, q)) + bell() * s), low = hidden(p, v) ? 86 : 10, high = v.pose === 'run' ? 158 : v.pose === 'hid' ? 90 : 122, y = (Math.max(low, 60) + high) / 2 + l * Math.tan(bell() * s * 0.8)
    if (v.dead) return; if (Math.abs(x) < 19 && y > low && y < high) { if (r() < 0.58) down(v, m); else v.fear = Math.min(1, v.fear + 0.7), put(v, T + 0.03, 'jolt', r() < 0.5 ? -0.8 : 0.8), log.push([n2(T), `${v.name} is grazed`]) } else if (Math.abs(x) < 90 && y < 230) v.fear = Math.min(1, v.fear + (m.role === 'gunner' ? 0.17 : 0.24)), r() < 0.5 && put(v, T + 0.03, 'snap')
  }
  // ----- One man's mind -----
  function* mind(m) {
    const S = side[m.team], wait = function* (s) { const e = T + s; while (T < e) yield }, hide = function* () { if (m.pose !== 'hid') m.pose = 'hid', put(m, T, 'hold', 'hug'), put(m, T, 'post', 'hide'), yield* wait(0.4) }, up = function* () { if (m.pose === 'hid') put(m, T, 'hold', 'low'), put(m, T + 0.1, 'post', 'over'), put(m, T + 0.35, 'hold', 'aim'), yield* wait(0.3), m.pose = 'aim', yield* wait(0.75); else if (!m.aims) put(m, T, 'hold', 'aim'), yield* wait(0.8); m.aims = true }
    const goTo = function* (spot, w) { m.spot = spot, m.track = w, m.pose = m.start ? 'run' : 'aim', m.aims = false, m.bored = 0, m.start = false; for (const e of w.events) put(m, ...e); m.moves++; const rise = T + 0.6; while (T < w.ends) { if (T > rise) m.pose = 'run'; yield } m.track = null, m.pose = 'aim' }
    yield* goTo(m.spot, m.first); while (true) {
      const E = foes(m); if (!E.length) { yield* wait(0.5 + r()); if (m.pose === 'hid') { put(m, T, 'hold', 'low'), put(m, T + 0.1, 'post', 'over'), yield* wait(0.8) } else put(m, T, 'hold', 'low'); if (m.role === 'leader') put(m, T + 0.5, 'hand', 'ahead'); while (true) yield* wait(1.4 + r() * 1.5), put(m, T, 'look', n2((r() - 0.5) * 0.9)) }
      if (m.mag <= 0) { log.push([n2(T), `${m.name} reloads`]); if (m.pose === 'hid') put(m, T, 'post', 'over'), yield* wait(0.5), m.pose = 'aim'; put(m, T, 'hold', 'work'), put(m, T + 0.1, 'mag'), yield* wait(3.3), m.mag = MAG[m.role] || 30, m.aims = false; continue }
      if (m.fear > 0.55 / S.care ** 0.5 && m.pose !== 'hid') { yield* hide(), yield* wait(0.7 + r() * 1.3 * S.care); continue } if (m.pose === 'hid' && m.fear > 0.32) { yield* wait(0.25); continue }
      const here = where(m), out = E.filter((v) => sees(m, v)), front = Math.min(...E.map((v) => -along(where(v), m.team) * -1))
      // Go on? Ground won and a free view of somebody's side against the seconds in the open
      if (T > m.rest && men.filter((v) => v.team === m.team && v.track).length < (S.push > 1.0 ? 3 : 2)) {
        const free = spots.filter((s) => s.team === m.team && s.i !== m.spot.i && !men.some((v) => !v.dead && v.spot.i === s.i) && far(s.at, here) < 620 && along(s.at, m.team) < front - 200 && !men.some((v) => v.dead && far(where(v), s.at) < 130)), view = (p) => E.filter((v) => !hidden(p, v)).length, shots = (p, f, i) => E.filter((v) => Math.abs(wrap(to(p, where(v)) - f)) < 0.42 && !things.some((t) => t.tall && cuts(p, where(v), t.box(5)))).length, now = shots(here, m.spot.face)
        const L = free.map((s) => { const l = far(s.at, here), won = (along(s.at, m.team) - along(here, m.team)) / 290; return [S.push * won + S.flank * (view(s.at) - view(here)) + 0.45 * (shots(s.at, s.face) - now) + m.bored * 0.16 - S.care * 0.22 * out.length * (l / 380 + 0.5) + (E.length < men.filter((v) => v.team === m.team && !v.dead).length ? 0.5 : 0) + (r() - 0.5) * 1.1, s] }).sort((a, b) => b[0] - a[0])
        m.rest = T + 1.5 + r() * 2.5; let gone = false; for (const [worth, s] of L.slice(0, 4)) { if (worth < 0.35) break; const v = [...E].sort((a, b) => far(where(a), s.at) - far(where(b), s.at))[0], face = s.face + clamp(wrap(to(s.at, where(v)) - s.face), -0.33, 0.33); if (m.pose === 'hid') yield* up(); const w = run(m, s, face); if (w && !meets(m, w)) { yield* goTo(s, w), gone = true; break } } if (gone) continue
      }
      const L = out.filter((v) => Math.abs(wrap(to(here, where(v)) - m.spot.face)) < 0.42 && !inLine(m, where(v)) && !blocked(m, where(v))).map((v) => [far(here, where(v)) / 900 + (hidden(here, v) ? 0.5 : 0) - (v.pose === 'run' ? 0.5 : 0) + r() * 0.5, v]).sort((a, b) => a[0] - b[0]); if (!L.length) { const w = 0.3 + r() * 0.4; m.bored += w, m.rest = Math.min(m.rest, T + 1.5); yield* wait(w); if (m.pose !== 'hid' && r() < 0.12 * S.care) yield* hide(), yield* wait(0.5 + r()); continue }
      const v = L[0][1]; m.bored = 0; yield* up(); const d = wrap(to(where(m), where(v)) - faces(m)); if (Math.abs(d) > 0.012) put(m, T, 'turn', [+d.toFixed(3), n2(0.25 + Math.abs(d))]), yield* wait(0.35 + Math.abs(d)); yield* wait(0.15 + r() * 0.35 / S.fire)
      const n = m.role === 'gunner' ? 4 + Math.floor(r() * 5) : m.role === 'marksman' ? 1 : 1 + Math.floor(r() * 3); for (let i = 0; i < n && m.mag > 0 && !v.dead && v.pose !== 'hid' && m.fear < 0.9; i++) { if (inLine(m, where(v)) || blocked(m, where(v))) break; shoot(m, v), yield* wait(m.role === 'gunner' ? 0.1 : 0.3 + r() * 0.12) } yield* wait((0.35 + r() * 0.9) / S.fire); if (r() < 0.22 * S.care) yield* hide(), yield* wait(0.6 + r())
    }
  }
  // They come running, each to a cover of the first two rows
  for (const team of [0, 1]) { const S = spots.filter((s) => s.team === team).sort((a, b) => along(a.at, team) - along(b.at, team) + (r() - 0.5) * 420 * side[team].push), used = new Set()
    for (let n = 0; n < each; n++) { const m = { team, role: ROLES[n], army: armies[team], seed: 7 + men.length * 4, start: true, fear: 0, shots: 0, moves: 0, bored: 0, rest: 6 + r() * 4, pose: 'run', name: `${armies[team]} ${ROLES[n]}${men.length}` }; m.mag = MAG[m.role] || 30; let ok = false
      for (const spot of [...S, ...S]) { if (used.has(spot.i) || along(spot.at, team) > -110) continue; const back = turned([spot.at[0], spot.at[1]], -A), u = (team ? 1 : -1) * (930 + r() * 90), p = turned([back[0] + (r() - 0.5) * 60, u], A); m.at = p.map((v) => +(v * CM).toFixed(2) / CM), m.a = Math.round(to(m.at, spot.at) / rad) * rad, m.plan = [[0, 'go', 2.5], [0, 'low', 0.6], [0, 'hold', 'port'], [90, 'end']]; if (things.some((t) => cuts(m.at, spot.at, t.box(45)))) continue; m.P = { t: 0, x: 0, z: 0, yaw: 0, i: 0 };
        // The feet decide where he stops: so he sets out as much earlier or later as he would miss it by
        let w = null; for (let k = 0; k < 3; k++) { w = run(m, spot, spot.face); if (!w || w.miss < 6) break; const e = w.track.at(-1); m.at = m.at.map((v, c) => +((v + spot.at[c] - e[c]) * CM).toFixed(2) / CM) } if (!w || w.miss > 14 || meets(m, w)) continue; m.first = w, m.spot = spot, m.track = w, used.add(spot.i), ok = true; break }
      if (ok) men.push(m) } }
  if (men.length < 2 * each) return null // (not everybody found a place: another ground)
  for (const m of men) { m.track = null, m.plan = [[0, 'go', 2.5], [0, 'low', 0.6], [0, 'hold', 'port'], [90, 'end']]; const { P, F } = man(g, m.role, m.army, JSON.stringify(m.plan).slice(1, -1), m.seed); m.P = P, m.F = F, m.plan = P.plan; P.walls = () => { const p = where(m); m.walls = things.filter((t) => Math.hypot(t.w, (t.z1 - t.z0) / 2) + 190 > far(t.mid, p)).map((t) => { const q = turned([t.mid[0] - m.at[0], t.mid[1] - m.at[1]], -m.a); return [Math.round(q[0]), Math.round(q[1]), +wrap(t.a - m.a).toFixed(3), Math.round(t.w), Math.round((t.z1 - t.z0) / 2), Math.round(t.h)] }); return X('rfCoverOf')(P, { walls: m.walls }, []) }; m.mind = mind(m) }
  const alive = (t) => men.filter((m) => m.team === t && !m.dead).length; let over = 0; while (T < most && !(over && T > over + 3.5)) { for (const m of men) m.mind?.next(), m.fear = Math.max(0, m.fear - 0.32 / 60); for (const m of men) m.P.tick(1 / 60); T = men[0].P.t; if (!over && (!alive(0) || !alive(1))) over = T }
  const score = [0, 1].map((t) => alive(t) * 10 + Math.max(-900, ...men.filter((m) => m.team === t && !m.dead).map((m) => along(where(m), t))) / 100), won = !over && Math.abs(score[0] - score[1]) < 3 ? -1 : score[0] > score[1] ? 0 : 1
  return { men, things, side, log, secs: T, over, won, left: [alive(0), alive(1)] }
}
const PRINTS = { west: { oasis: 2, fjord: 3 }, east: { fjord: 3, caldera: 1 }, rebel: { fjord: 5 }, hired: { oasis: 2 } }
// Round the fight: ruins along the far side, one house with two floors among them, rubble and scraps. Nobody goes there
const round = (seed) => { const r = dice(seed * 57 + 3), t = (v) => +(v * CM).toFixed(2), j = () => (r() - 0.5) * 40, mid = Math.floor(r() * 3); return [...[-800, 0, 800].map((x, i) => (i === mid ? ['rfBlock', t(x + j()), t(-800), 0] : ['rfHouse', t(x + j()), t(-1130 + j()), 90 * Math.floor(r() * 4)])), ['rfRubble', t(-760 + j()), t(800 + j()), Math.round(r() * 360)], ['rfRubble', t(560 + j()), t(800 + j()), Math.round(r() * 360)], ['rfRuts', t(j()), t(60 + j()), 88]] }
export function sceneOf(f, seed, land, armies, word) {
  const P = f.men.flatMap((m) => [m.at]), t = (v) => +(v * CM).toFixed(3)
  return { from: 0.3, secs: Math.floor(f.secs - 0.6), pitch: 0.72, span: 7.4, up: 0.4, still: [0, 0], js: 'rsLook="mix";rsRoles.marksman??={look:1}', word, ...(land === 'river' ? {} : { map: land }), armies, prints: armies.map((a) => PRINTS[a]?.[land] ?? { west: 0, east: 1, rebel: 5, hired: 4 }[a]), battle: { seed, won: f.won < 0 ? 'nobody' : armies[f.won], left: f.left, minds: f.side, log: f.log }, props: [...f.things.map((q) => [q.n, t(q.at[0]), t(q.at[1]), +(q.a / rad).toFixed(1)]), ...round(seed)],
    men: f.men.map((m) => [0, t(m.at[0]), t(m.at[1]), Math.round(m.a / rad), { plan: JSON.stringify(m.plan).slice(1, -1), role: m.role, team: m.team, ...(m.walls ? { walls: m.walls } : {}) }]) }
}
const check = (scene) => { const f = path.join(dir, `_bat${process.pid}.json`); fs.writeFileSync(f, JSON.stringify(scene)); try { return ['touch', 'weight'].map((q) => { const a = spawnSync(process.execPath, [path.resolve(root, `eras/tools/${q}.mjs`), `scenes=_bat${process.pid}`, ...(q === 'touch' ? ['step=0.1'] : [])], { encoding: 'utf8', maxBuffer: 1e8 }); return a.status === 0 ? '' : a.stdout + a.stderr }).join('') } finally { fs.rmSync(f, { force: true }) } }
const land = o.land || 'oasis', armies = (o.armies || 'west,rebel').split(','), opt = { armies, men: +(o.men || 5) }, tell = (f) => `${f.won < 0 ? 'nobody wins' : armies[f.won] + ' wins'} after ${f.secs.toFixed(0)} s, ${f.left.join(' : ')} left, ${f.men.reduce((n, m) => n + m.shots, 0)} shots, ${f.men.reduce((n, m) => n + m.moves, 0) - f.men.length} runs under fire`
if (names[0] === 'stats') { const sum = {}; for (let s = +(o.seed || 1), i = 0; i < +(o.n || 12); i++, s++) { const t0 = Date.now(), f = fight(s, opt); if (!f) { console.log(s, 'not everybody found a place'); continue } const bad = o.check ? check(sceneOf(f, s, land, armies, 'round')) : ''; sum[f.won] = (sum[f.won] || 0) + 1, console.log(s, f.men.length, 'men,', tell(f), bad ? `| ${bad.split('\n').filter((l) => /^ {3}/.test(l)).length} faults\n${bad.split('\n').filter((l) => /^ {3}/.test(l)).slice(0, 8).join('\n')}` : '', `(${((Date.now() - t0) / 1000).toFixed(0)} s)`) } console.log(armies[0], sum[0] || 0, armies[1], sum[1] || 0, 'nobody', sum[-1] || 0) }
else if (names.length) {
  const match = names[0] === 'match', name = names[match ? 1 : 0], r = dice(+(o.seed || 1) * 31 + 5), wins = [0, 0]; let minds = [tactics(r), tactics(r)]
  for (let k = 1; k <= (match ? +(o.rounds || 5) : 1); k++) { let f, s, bad, n = 0; do s = +(o.seed || 1) * 1000 + k * 40 + n, f = fight(s, { ...opt, minds }), bad = f ? check(sceneOf(f, s, land, armies, '')) : 'not everybody found a place'; while (bad && ++n < 30)
    if (bad) { console.log(`round ${k}: thirty fights, in each of them somebody goes through something\n${bad.slice(0, 900)}`), process.exitCode = 1; break }
    const file = name + (match ? k : ''); fs.writeFileSync(path.join(dir, file + '.json'), JSON.stringify(sceneOf(f, s, land, armies, match ? `round ${k}` : 'the round'), null, 1)); if (f.won >= 0) wins[f.won]++; console.log(`round ${k}: ${armies.map((a, i) => `${a} ${calls(minds[i])}`).join(' | ')}\n   ${tell(f)}${n ? ` (${n} fights thrown away for a fault)` : ''}`); if (f.won >= 0) minds = minds.map((m, i) => (i === f.won ? m : tactics(r))); else minds = [tactics(r), tactics(r)] }
  if (match) console.log(`${armies[0]} ${wins[0]} : ${wins[1]} ${armies[1]}`)
}
