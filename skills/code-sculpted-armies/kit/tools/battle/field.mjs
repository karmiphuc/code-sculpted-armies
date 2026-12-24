// Open-field battles for tuning. import { arena, fight } from './field.mjs'
// Two sides (teams 0 and 1) meet on empty ground; both commanders are off, so only the soldiers' own rules act.
import { loadFull } from '../check.mjs'
const cost = (P, k) => { const c = P.te[k].cost; return Math.max(50, c.food + c.wood + c.gold + c.stone) }
const cache = new Map()
// every name of the game scope: P.te, P.Bs, P.moSpirit; undefined when it does not exist
export const lib = (dir) => cache.get(dir) || (cache.set(dir, wrap(loadFull(dir))), cache.get(dir))
const wrap = (X) => new Proxy({ X }, { get: (o, k) => typeof k !== 'string' || k === 'then' ? undefined : k === 'X' ? X : k === 'roadW' ? X(k) : o[k] ??= X(`typeof ${k}==='undefined'?undefined:${k}`) })
export function arena(P, { age = 3, tech = ['leather', 'mail', 'steel', 'fletch'], seed = 1, faction = 'vale', enemy = 'vale', map = 'river' } = {}) {
  const g = new P.Bs({ players: 3, alliances: 3, map, mode: 'normal', realms: [faction, faction, enemy], seed, sites: false })
  for (const n of [...g.nodes]) { g.nav.mark(n, true); g.objects.delete(n.id); n.amount = 0 }
  g.nodes.length = 0
  for (const t of g.teams) { t.faction = t.id === 2 ? enemy : faction; t.orders = { economy: false, research: false, army: false }; t.age = age; t.tech = [...tech]; t.res = { food: 9000, wood: 9000, gold: 9000, stone: 9000 } }
  // the open spot furthest from both homes
  let best = null
  for (let z = 20; z < g.height - 20; z += 2) for (let x = 24; x < P.roadW - 24; x += 2) {
    let ok = true
    for (let j = -14; j <= 14 && ok; j += 2) for (let i = -20; i <= 20 && ok; i += 2) ok = g.nav.fits(x + i, z + j, 0, .44)
    if (!ok) continue
    const d = Math.min(...g.teams.map((t) => Math.hypot(t.home.x - x, t.home.z - z)))
    if (!best || d > best.d) best = { x, z, d }
  }
  g.spot = best
  return g
}
// list: [[kind, count], ...]; side -1 left (faces +x), 1 right
export function place(P, g, team, list, side, gap = 9, jitter = 0) {
  const t = g.teams[team], us = [], a = side < 0 ? Math.PI / 2 : -Math.PI / 2, c = { x: g.spot.x + side * gap, z: g.spot.z }
  let i = 0
  for (const [kind, n] of list) for (let k = 0; k < n; k++, i++) { const u = g.spawn(t, kind, c.x + side * (i % 5) * .9, c.z + (Math.floor(i / 5) - 4) * .9 + jitter); if (u) { u.variant = k % 4; u.max = g.stats(u).hp; u.hp = u.max; us.push(u) } }
  const d = P.Nr(g.nav, us, c, 'move', 'block', a, g.units)
  for (const s of d.slots) { const u = g.get(s.id); u.x = u.px = s.x; u.z = u.pz = s.z; u.angle = a }
  return us
}
export function fight(P, a, b, { seconds = 90, seed = 1, swap = false, gap = 9, attack = 'both', manual = false, teams = [1, 2], each, ...o } = {}) {
  const g = arena(P, { seed, ...o }), first = (seed >> 1) & 1, one = () => place(P, g, teams[0], a, swap ? 1 : -1, gap, (seed % 7) * .05), two = () => place(P, g, teams[1], b, swap ? -1 : 1, gap, (seed % 5) * .05)
  let A, B
  if (first) A = one(), B = two(); else B = two(), A = one()
  g.refresh(); g.sight()
  // alternate who is ordered first
  const go = [[A, B], [B, A]]; if (seed & 1) go.reverse()
  for (const [us, foe] of go) if (attack === 'both' || (attack === 'a') === (us === A)) g.formation(us, { x: foe[0].x * .5 + g.spot.x * .5, z: g.spot.z }, 'march', manual, { shape: 'block' })
  const ev = {}, out = { g, A, B, ev, trace: [] }
  let end = 0, quiet = 0
  const event = g.event; g.event = function (n) { ev[n] = (ev[n] || 0) + 1; return event.apply(this, arguments) }
  for (let i = 1; i <= seconds * 10; i++) {
    g.step(); each?.(g, A, B, i); g.events.length = 0
    if (i % 10 === 0) {
      const la = A.filter((u) => u.hp > 0), lb = B.filter((u) => u.hp > 0), busy = [...la, ...lb].some((u) => g.time - u.hit < 5)
      quiet = busy ? 0 : quiet + 1
      if (!la.length || !lb.length) { end = i / 10; break }
      if (quiet > 14 && i > 250) { end = i / 10 - 14; break }
    }
  }
  const live = (l) => l.filter((u) => u.hp > 0), pow = (l) => live(l).reduce((s, u) => s + u.hp / u.max * cost(P, u.kind), 0)
  // The field belongs to whoever has more standing troops near the middle.
  const held = (l) => live(l).reduce((s, u) => s + ((u.rout || 0) > g.time || Math.hypot(u.x - g.spot.x, u.z - g.spot.z) > 16 ? 0 : u.hp / u.max * cost(P, u.kind)), 0)
  const ha = held(A), hb = held(B)
  return { ...out, time: end || seconds, a: live(A).length, b: live(B).length, pa: pow(A), pb: pow(B), ha, hb, win: ha > hb * 1.15 ? 'a' : hb > ha * 1.15 ? 'b' : '-' }
}
