// Blind test: single soldiers at real play size in random order. node tools/troops/blind.mjs TAG SRC SEED   then look at the sheet, guess, and open the key.
import { studio } from '../units/studio.mjs'
import fs from 'node:fs'
const [, , tag = 'now', src = 'src', seed = '11'] = process.argv, s = await studio({ src, out: 'out/troops/blind-' + process.pid + '.html' })
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
await s.scene({ map: 'river', realms: all, time: 20 })
const ro = JSON.parse(await s.X(`JSON.stringify(Object.fromEntries(Object.entries(Ht).map(([k,v])=>[k,[...v.roster]])))`))
let q = +seed; for (let i = 0; i < 9; i++) q = (q * 16807) % 2147483647
const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647, L = []
const skip = new Set(['elephant', 'towerElephant', 'camel', 'marshal'])
for (let i = 0; i < 40; i++) { const t = Math.floor(rnd() * 8), r = ro[all[t]].filter((k) => !skip.has(k)); L.push({ team: t, kind: r[Math.floor(rnd() * r.length)], r: (i % 10 - 4.5) * 2.4, d: ((i / 10 | 0) - 1.5) * 3.2, a: rnd() * 6.28, v: Math.floor(rnd() * 4) }) }
await s.put(L); await s.cam({ span: 21.4 }); await s.take(`../troops/${tag}/blind.png`)
const at = JSON.parse(await s.X(`JSON.stringify(lab.game.units.map(u=>{const p=lab.view.project(u);return [Math.round(p.x),Math.round(p.y)]}))`))
fs.writeFileSync(`out/troops/blind-${tag}.json`, JSON.stringify(L.map((u, i) => ({ n: i + 1, realm: all[u.team], kind: u.kind, at: at[i] })))); await s.close()
