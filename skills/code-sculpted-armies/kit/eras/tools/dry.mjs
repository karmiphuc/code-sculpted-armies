// The timetable of a scene without the screen: who does what when, and where he is then (tiles to the side and ahead of the middle). About two seconds.
// node eras/tools/dry.mjs fight
import { openGame } from '../../tools/look/gauge.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { placed } from './stage.mjs'
import { man } from './hands.mjs'
const g = openGame(bundle()), c = placed(scenes[process.argv[2] || 'fight'], JSON.parse(g.X('rfPosts()'))); g.X('rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}'), g.X(`rsRoleOf=(s)=>${JSON.stringify(c.men.map((m) => m[4]?.role || 'rifle'))}[(s-7)/4]||'rifle'`)
c.men.forEach(([lag, side, on, turn, m = {}], i) => {
  const { F, P } = man(g, m.role || 'rifle', m.army || c.armies?.[m.team || 0] || 'west', !m.plan ? 'rifle' : g.X('rfPlans')[m.plan] || m.plan.startsWith('[') ? m.plan : `[0,"sink"],${m.plan}`, 7 + i * 4), d = F.d; if (m.far) P.throwTo = m.far
  const T = turn * Math.PI / 180, at = (x, z) => [(side + (x * Math.cos(T) + z * Math.sin(T)) * P.k).toFixed(1), (on + (z * Math.cos(T) - x * Math.sin(T)) * P.k).toFixed(1)].join(','), out = []; let n = 0
  while (P.t < Math.min(P.end, (c.from || 0) + c.secs)) { P.tick(1 / 60); for (; n < P.log.length; n++) { const [t, e] = P.log[n]; /^(post|throw|burst|launch|hit|fall|take|draw|sheath|tubeoff|right|hand)/.test(e) && out.push((t + lag).toFixed(1) + ' ' + e + ' @' + at(P.x, P.z)) } }
  console.log(`${i} ${m.team ? 'red' : 'blue'} ${d.role}: ` + out.join('; ') + P.fx.map((f) => ` | ${f.kind} ${(f.t + lag).toFixed(2)} @${at(f.at[0], f.at[2])}`).join('') + ` | end @${at(P.x, P.z)}`)
})
