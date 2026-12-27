// The timetable of a scene without the screen: who does what when, and where he is then (tiles to the side and ahead of the middle). About two seconds.
// node eras/tools/dry.mjs fight
import { openGame } from '../../tools/look/gauge.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { placed, played, CM } from './stage.mjs'
const g = openGame(process.env.SRC || bundle()), c = placed(scenes[process.argv[2] || 'fight'], JSON.parse(g.X('rfPosts()'))), S = played(g, c, { until: (c.from || 0) + c.secs }), put = g.X('rfPlaced'), tiles = (p) => [p[0], p[2]].map((v) => (v * CM).toFixed(1)).join(',')
for (const M of S.men) {
  const at = (t) => { const w = M.raw[Math.max(0, Math.min(Math.round(t * 60) - 1, M.raw.length - 1))]; return tiles(put([w[0], 0, w[1]], M.a, M.at)) }
  const out = M.P.log.filter(([, e]) => /^(post|throw|burst|launch|hit|fall|take|draw|sheath|tubeoff|right|hand)/.test(e)).map(([t, e]) => (t + M.lag).toFixed(1) + ' ' + e + ' @' + at(t))
  console.log(`${M.i} ${M.q.team ? 'red' : 'blue'} ${M.d.role}: ` + out.join('; ') + M.P.fx.map((f) => ` | ${f.kind} ${(f.t + M.lag).toFixed(2)} @${tiles(put(f.at, M.a, M.at))}`).join('') + ` | end @${at(99)}`)
}
for (const q of S.things) console.log(`${q.n} @${tiles(q.at)} turned ${(q.a * 180 / Math.PI).toFixed(0)}${q.own == null ? '' : `, cover of man ${q.own}`}`)
