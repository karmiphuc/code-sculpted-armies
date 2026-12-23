// Whole companies as the player sees them: marching up in the game's own formation, then standing in it. For what one man alone does
// not show: bows and shafts against the neighbour, how many flags stand in one place, whether a trade is known in the mass.
// node tools/look/company.mjs NAME REALM:KIND[:MEN[:RANK]] [more companies ...] [spans=21.4/13/8] [away=0] [src=DIR]
//   Companies stand beside one another. away=1: they march away from the viewer. Writes shots/look/company/NAME-march-SPAN.png and -stand-
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => a.split('='))), [name = 'company', ...jobs] = args.filter((a) => !/^\w+=/.test(a))
const realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], spans = (opt.spans || '21.4/13').split('/').map(Number), way = +(opt.away || 0) ? -1 : 1
const s = await studio({ src: opt.src || 'src', out: `out/look/company${process.pid}.html`, width: 1920, height: 1080 })
await s.scene({ map: 'river', realms, time: 20 })
const list = jobs.map((j) => { const [realm, kind, men = 20, rank = 0] = j.split(':'); return { realm, kind, men: +men, rank: +rank, team: realms.indexOf(realm) } }), gap = 7.2, L = [], ends = []
list.forEach((c, j) => { const x = (j - (list.length - 1) / 2) * gap; ends.push([x, L.length, L.length + c.men]); for (let i = 0; i < c.men; i++) L.push({ team: c.team, kind: c.kind, r: x + (i % 5 - 2) * 1.05, d: (Math.floor(i / 5) - 1.5) * 1.1 - 4 * way, v: i % 4, a: way > 0 ? 0.53 : 0.53 + Math.PI, rank: c.rank }) })
const ids = await s.put(L), step = async (n) => { for (let i = 0; i < n; i++) { await s.X(`(()=>{for(let i=0;i<5;i++){lab.game.step();lab.game.events.length=0}lab.game.visible.fill(1);return 1})()`); await s.page.waitForTimeout(60) } }
// r runs to the right of the picture, d towards the viewer
await s.X(`(()=>{const g=lab.game,U=g.units.slice(-${L.length}),a=lab.view.view.angle,go=(r,d)=>({x:C.x+r*Math.cos(a)+d*Math.sin(a),z:C.z-r*Math.sin(a)+d*Math.cos(a)});for(const [x,f,t] of ${JSON.stringify(ends)})g.formation(U.slice(f,t),go(x,${2.5 * way}),'move',true,{shape:'line'});return 1})()`)
const save = async (what) => { for (const span of spans) { await s.cam({ span }); await s.page.waitForTimeout(450); const f = path.resolve(root, 'shots/look/company', `${name}-${what}-${span}.png`); fs.mkdirSync(path.dirname(f), { recursive: true }); await s.page.screenshot({ path: f }); console.log(f) } }
await step(5), await save('march'), await step(26), await s.page.waitForTimeout(1500), await save('stand')
console.log('errors', s.errors.slice(0, 3)); await s.close()
