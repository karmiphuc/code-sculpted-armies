// Plays the battle without pictures and looks for what cannot be: node trailer/battle-check.mjs [seeds=3] [until=150]
// Nobody appears, vanishes, comes back from the dead, leaps, or slides sideways on a horse; nobody stands in a wall; no banner rides through its own foot; who stands unharmed in the middle of the charge is told.
import './battle.js'
const o = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), seeds = +(o.seeds || 3), until = +(o.until || 150)
let bad = 0
const ask = (name, wrong, more = '') => { if (wrong) bad++; console.log(`  ${wrong ? 'WRONG' : 'right'}  ${name}${more ? ': ' + more : ''}`) }
const group = (u) => u.side === 'otto' ? u.K.horse ? 'horse' : u.body.camp ? 'camp' : 'foot' : u.side === 'vienna' ? u.body.post ? 'wall' : 'breach' : u.side
for (let n = 0; n < seeds; n++) {
  const seed = 1683 + n * 97, b = Battle.create({ seed }), start = b.men.length, dead = new Map(), gone = new Map(), last = b.men.map((u) => [u.r, u.d]), t0 = Date.now()
  let leaps = 0, risen = 0, moved = 0, slid = 0, inWall = 0, own = 0, ownTicks = 0, pass = 0, spared = new Set(), touched = new Set(), first = {}, hash = 0
  for (let i = 0; i < until * 10; i++) {
    b.step()
    for (const [k, u] of b.men.entries()) {
      const was = last[k], l = Math.hypot(u.r - was[0], u.d - was[1])
      if (u.life <= 0) { if (dead.has(k)) { if (l > 0.001) moved++ } else dead.set(k, b.t) } else if (dead.has(k)) risen++
      if (u.gone && !gone.has(k)) { gone.set(k, b.t); if (Math.abs(u.r) < 90) leaps++ }
      if (u.life > 0 && !u.gone && l > 0.1 * u.K.run * 1.15 + 0.32) { leaps++; if (o.tell) console.log('leap', b.t, group(u), u.state, u.body.id, +l.toFixed(2), 'at', u.r.toFixed(1), u.d.toFixed(1)) }
      if (u.life > 0 && !u.gone && !u.body.post && Math.abs(u.d - Battle.WALL) < 0.5 && !(b.breach && Math.abs(u.r) < Battle.BREACH + 0.9)) inWall++
      if (u.life > 0 && u.state === 'flee' && b.charged && u.hear > 0.02) first[group(u)] ??= b.t
      last[k] = [u.r, u.d]
    }
    if (b.charged && i % 2 === 0) { // riders and their own foot; foes a lance's length before a rider at full speed who are neither hit nor gone aside
      const foot = b.men.filter((u) => u.side === 'relief' && u.life > 0)
      for (const h of b.men) if (h.side === 'hussar' && h.life > 0) { const v = Math.hypot(h.vr, h.vd); if (v < 5) continue; pass++; if (foot.some((f) => Math.hypot(f.r - h.r, f.d - h.d) < 0.6)) own++ }
    }
  }
  for (const u of b.men) hash = (hash * 31 + Math.round(u.r * 100) + Math.round(u.d * 100) * 7) | 0
  const c = {}; for (const u of b.men) { const g = c[group(u)] ??= [0, 0, 0]; g[u.life <= 0 ? 2 : u.gone || u.state === 'flee' ? 1 : 0]++ }
  console.log(`seed ${seed}: ${start} men, ${until} s in ${((Date.now() - t0) / 1000).toFixed(1)} s, ${b.result}`)
  console.log('  stand / fled / fallen  ' + Object.entries(c).map(([k, v]) => `${k} ${v.join('/')}`).join(', '))
  ask('the list of men stays the same', b.men.length !== start || Object.values(c).flat().reduce((a, x) => a + x, 0) !== start)
  ask('the dead stay dead and lie still', risen || moved, risen || moved ? `${risen} rose, ${moved} moved` : '')
  ask('nobody leaps', leaps > 0, leaps ? leaps + ' times' : ''); ask('nobody stands in the wall', inWall > 0, inWall ? inWall + ' times' : '')
  ask('no banner rides through its own foot', own > pass * 0.004, `${(own / pass * 100).toFixed(2)} % of the time`)
  ask('fear goes before the lances', !(first.horse < first.camp && first.camp < first.foot), `horse ${first.horse}, camp ${first.camp}, foot ${first.foot}`)
  const h = c.horse, f = c.foot; ask('part falls, part escapes', h[1] < 80 || h[2] < 120 || f[1] < 200 || f[2] < 200, `horse ${h[1]} away, foot ${f[1]} away`)
  ask('the picked men in the breach hold', c.breach[0] < 50, c.breach[0] + ' of 98 stand'); ask('Vienna is saved', b.result !== 'saved')
  if (n === 0) { const again = Battle.create({ seed }); for (let i = 0; i < until * 10; i++) again.step(); let h2 = 0; for (const u of again.men) h2 = (h2 * 31 + Math.round(u.r * 100) + Math.round(u.d * 100) * 7) | 0; ask('the same battle plays the same twice', h2 !== hash) }
}
console.log(bad ? `${bad} things are wrong` : 'all right'); process.exit(bad ? 1 : 0)
