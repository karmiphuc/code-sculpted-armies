// Shell holes for fought rounds, where nobody walks, lies or crawls and nothing stands: two big ones, three of middle size, two small. The same round always gets the same holes.
// node eras/tools/craters.mjs NAME [NAME ...]    rewrites eras/scenes/NAME.json; holes that were there before are taken out first. Then: touch.mjs scenes=NAME
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../../tools/core.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
import { bundle } from './bundle.mjs'
import { CM, placed, played } from './stage.mjs'
const g = openGame(bundle()), posts = JSON.parse(g.X('rfPosts()')), MOST = 7, ROOM = 95 /* cm between the rim and the way of a man */
const kept = (n) => (/House|Block/.test(n) ? 540 /* (to the corner of the largest) */ : /Wreck/.test(n) ? 280 : /Trench|Ruts/.test(n) ? 0 : 170) // how far from the middle of a thing
for (const name of process.argv.slice(2)) {
  const file = path.resolve(root, `eras/scenes/${name}.json`), d = JSON.parse(fs.readFileSync(file, 'utf8')); d.props = d.props.filter((p) => !/^rfCrater/.test(p[0]))
  const c = placed(d, posts), Q = played(g, c, { until: (c.from || 0) + c.secs }), ways = Q.men.flatMap((M) => M.way.filter((_, i) => i % 8 === 0).map((w) => [M.at[0] + w[0] * Math.cos(M.a) + w[1] * Math.sin(M.a), M.at[2] + w[1] * Math.cos(M.a) - w[0] * Math.sin(M.a)]))
  let s = d.battle?.seed || 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, out = [], aside = (n, x, z, across) => { const t = Q.things.find((q) => q.n === n); if (!t) return 1e9; const X = x - t.at[0], Z = z - t.at[2]; return Math.abs(across ? Z * Math.cos(t.a) + X * Math.sin(t.a) : X * Math.cos(t.a) - Z * Math.sin(t.a)) }
  for (let k = 0; k < 4000 && out.length < MOST; k++) {
    const R = out.length < 2 ? 96 : out.length < 5 ? 66 : 36, x = (r() - 0.5) * 2100, z = (r() - 0.5) * 1700
    if (ways.some((p) => Math.hypot(p[0] - x, p[1] - z) < R + ROOM) || Q.things.some((t) => Math.hypot(t.at[0] - x, t.at[2] - z) < R + kept(t.n)) || out.some((o) => Math.hypot(o[1] - x, o[2] - z) < R + 260) || aside('rfTrench', x, z, true) < 420 || aside('rfStreet', x, z, false) < 400) continue
    out.push([R > 90 ? 'rfCraterBig' : R > 50 ? 'rfCrater' : 'rfCraterSmall', x, z, Math.round(r() * 360)])
  }
  d.props.push(...out.map(([n, x, z, a]) => [n, +(x * CM).toFixed(4), +(z * CM).toFixed(4), a])), fs.writeFileSync(file, JSON.stringify(d, null, 1)); console.log(name, out.length, 'shell holes')
}
