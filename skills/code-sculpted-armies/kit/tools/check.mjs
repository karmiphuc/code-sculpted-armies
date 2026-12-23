// Regression check used by everyone: node tools/check.mjs [dir] [seconds] [json options]
// Plays a pinned match headless, saves it, validates the save with the game's own validator, reloads, plays on, and checks invariants.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { root, rng } from './core.mjs'
const [dir = 'src', seconds = '300', opts = '{}'] = process.argv.slice(2)
export function loadFull(dir = 'src') {
  globalThis.location ??= { search: '' }
  const base = path.resolve(root, dir)
  const code = fs.readdirSync(base).filter((f) => /^0[2-7].*\.js$/.test(f)).sort().map((f) => fs.readFileSync(path.join(base, f), 'utf8')).join('\n')
  const main = fs.readFileSync(path.join(base, '09-main.js'), 'utf8'), a = main.indexOf('function BA(i)'), b = main.indexOf('function lcInstall(app)')
  return new Function(code + '\nvar kb=1e7,Cb=500/te.villager.pop;' + main.slice(a, b) + ';return (c)=>eval(c)')()
}
export function pin(seed) {
  Math.random = rng(seed)
  const next = rng(seed ^ 0x5bd1e995)
  Object.defineProperty(globalThis, 'crypto', { configurable: true, value: { getRandomValues: (a) => { for (let i = 0; i < a.length; i++) a[i] = next() * 256; return a } } })
}
export function start(X, o) {
  const g = new (X('Bs'))(o)
  for (const k of Object.keys(g.me.orders)) g.me.orders[k] = true
  g.me.policy.army = 'campaign'
  return g
}
export function play(X, g, seconds, each) {
  for (let i = 0; i < seconds * 10 && g.winner === null; i++) {
    g.step()
    if (each) each(g)
    g.events.length = 0
    if (g.lcPrompt) { const a = g.lcPrompt; delete g.lcPrompt; X('lcPlace')(g, g.me, 2 * (a - 2)) }
  }
  return g
}
export const envelope = (g, view = {}) => JSON.parse(JSON.stringify({ saved: 1, state: g.pack(), groups: {}, view: { x: 64, z: 64, span: 20, angle: 0.5, pitch: 0.7, ...view }, speed: 1 }))
export function sound(g) {
  const bad = []
  for (const u of g.units) if (!Number.isFinite(u.x + u.z + u.hp + u.max) || u.hp > u.max + 1e-3) bad.push(`unit ${u.id} ${u.kind} x${u.x} z${u.z} hp${u.hp}/${u.max}`)
  for (const b of g.buildings) if (!Number.isFinite(b.x + b.z + b.hp + b.max) || b.hp > b.max + 1e-3) bad.push(`building ${b.id} ${b.kind} hp${b.hp}/${b.max}`)
  for (const t of g.teams) for (const [k, v] of Object.entries(t.res)) if (!Number.isFinite(v) || v < 0) bad.push(`team ${t.id} ${k} ${v}`)
  return bad
}
export const hash = (g) => crypto.createHash('sha1').update(JSON.stringify(g.units.map((u) => [u.id, u.kind, u.x, u.z, u.hp, u.order, u.target]))).digest('hex').slice(0, 10)
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const o = { players: 2, alliances: 2, map: 'river', mode: 'normal', faction: 'vale', enemy: 'fjord', seed: 31415, ...JSON.parse(opts) }
  pin(o.seed)
  const X = loadFull(dir), g = start(X, o), n = Number(seconds), t0 = performance.now()
  play(X, g, n)
  const ms = (performance.now() - t0) / g.ticks, h = hash(g)
  let bad = sound(g)
  const save = envelope(g), size = JSON.stringify(save).length
  X('BA')(save)
  const again = X('Bs').load(JSON.parse(JSON.stringify(save.state)))
  play(X, again, 20)
  bad = bad.concat(sound(again))
  X('BA')(envelope(again))
  console.log(bad.length ? 'FAIL' : 'ok', JSON.stringify(o), `t${Math.round(g.time)} winner ${g.winner} ${ms.toFixed(2)}ms/tick hash ${h} save ${(size / 1e6).toFixed(2)}MB`, g.teams.map((t) => `${t.faction}${t.out ? ' out' : ''} age${t.age} pop${t.pop} k${t.totals.kills} l${t.totals.lost}`).join(' | '))
  if (bad.length) { console.log(bad.slice(0, 10).join('\n')); process.exit(1) }
}
