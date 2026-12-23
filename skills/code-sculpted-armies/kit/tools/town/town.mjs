// Pictures of a whole walled town: from above at the usual heights, by day and at dusk, and through the eyes of a man in its streets.
// node tools/town/town.mjs TAG '{"realm":"vale","age":4,"spans":[24,21.4,13,8],"dusk":true,"eye":true,"team":0,"map":"river"}' [src]     pictures: shots/town/TAG/
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { layTown } from './lay.mjs'
const [tag = 'town', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { realm: 'vale', age: 4, spans: [24, 21.4, 13, 8], dusk: true, eye: true, map: 'river', w: 1920, h: 1080, at: [0, 0], time: 20, ...JSON.parse(json) }
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], team = o.team ?? all.indexOf(o.realm), realms = [...all]; if (o.team != null) realms[team] = o.realm
const s = await studio({ out: `out/town/${tag}.html`, src, width: o.w, height: o.h })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
await s.scene({ map: o.map, realms, time: o.time }); await s.put([])
console.log(await s.X(layTown(team, o.age, o)))
const cam = (span, r = 0, d = 0) => s.X(`(()=>{const A=lab.view.view.angle,c=Math.cos(A),n=Math.sin(A);Object.assign(lab.view.view,{x:C.x+${o.at[0] + r}*c+${o.at[1] + d}*n,z:C.z-${o.at[0] + r}*n+${o.at[1] + d}*c,span:${span}});lab.view.syncCamera()})()`)
const shot = async (name) => { await s.page.waitForTimeout(900); await s.page.screenshot({ path: `shots/town/${tag}/${name}.jpg`, type: 'jpeg', quality: 92 }) }
const hour = (t) => s.X(`(()=>{lab.game.time=${t};lab.game.ticks=${t * 10}})()`)
for (const [name, t] of [['day', o.time], ...(o.dusk ? [['dusk', 200]] : [])]) {
  await hour(t)
  for (const span of o.spans) await cam(span, span < 12 ? 2 : 0, span < 12 ? 2 : 0), await shot(`${name}-${span}`)
  if (o.eye) for (const [i, [x, z, a]] of [[-1.5, 15.5, 3.3], [2, 5.2, 3.6], [-3, -5.6, 2.2], [13, 0, 4.4]].entries()) {
    await s.X(`(()=>{const g=lab.game,x=C.x+${x},z=C.z+${z};const u=window.eyeMan&&g.get(window.eyeMan)||g.spawn(g.teams[0],'spearman',x,z);u.x=u.px=x;u.z=u.pz=z;u.angle=u.front=${a};window.eyeMan=u.id;g.refresh();g.visible.fill(1);g.me=g.teams[0];rideStart(lab,u)})()`)
    try { await s.page.waitForFunction(() => window.X('ride.phase') === 'on', null, { timeout: 9000 }) } catch { console.log('no ride', i); continue }
    await s.X(`ride.front=${a};ride.hint=10`); await shot(`${name}-eye${i}`); await s.X('rideStop()'); await s.page.waitForTimeout(500)
  }
}
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 6).map((e) => e.slice(0, 700)))); await s.close()
