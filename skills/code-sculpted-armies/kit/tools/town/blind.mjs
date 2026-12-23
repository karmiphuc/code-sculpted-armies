// Blind test of the towns: single buildings at the height of play, in an order drawn by chance, on sheets without names. The key goes to a file that is not to be opened before the guesses are written.
// node tools/town/blind.mjs TAG [n=64] [grey=0|1] [src]     pictures: shots/town/TAG/sheet-1.jpg ..., key: out/town/TAG.key.json. Then: node tools/town/blind.mjs score TAG GUESSES.json
import fs from 'node:fs'
import crypto from 'node:crypto'
import { studio } from '../units/studio.mjs'
const [tag, n = '64', grey = '0', src = 'src'] = process.argv.slice(2)
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], seed = crypto.randomInt(1 << 30)
let q = seed; const rnd = () => (q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((q ^ q >>> 13) >>> 0) / 4294967296)
const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a }
const kinds = { hall: 1, house: 1, mill: 1, farm: 1, market: 2, barracks: 1, range: 1, stable: 2, smith: 2, abbey: 3, workshop: 3, tower: 1, keep: 3, camp: 1, mine: 1, lookout: 1 }
// every realm equally often, every kind nearly equally often, ages 2 to 4, front mostly towards the player
const R = mix([...Array(+n)].map((_, i) => all[i % 8])); let bag = []; const next = () => { if (!bag.length) bag = mix(Object.keys(kinds)); return bag.pop() }
const key = R.map((realm) => { const kind = next(), lo = Math.max(2, kinds[kind]); return { realm, kind, age: lo + (rnd() * (5 - lo) | 0), team: rnd() * 8 | 0, v: rnd() * 6 | 0, rot: rnd() < 0.6 ? 0 : 1 + (rnd() * 3 | 0) } })
const s = await studio({ out: `out/town/${tag}.html`, src, width: 1920, height: 1080 })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
await s.scene({ map: 'river', realms: all, time: 20 }); await s.put([])
await s.X(`(()=>{const old=lab.view.draw;window.shown=[];lab.view.draw=function(...a){for(const m of window.shown)y0(m,a[0],false,0,1);return old.apply(this,a)};Object.assign(lab.view.view,{x:C.x,z:C.z,span:21.4});lab.view.syncCamera();lab.game.visible.fill(1);lab.game.explored.fill(1);lab.view.land.fog(true)})()`)
const W = 384, H = 340, shots = []
for (const b of key) {
  await s.X(`(()=>{const b=${JSON.stringify(b)};for(const m of shown)m.removeFromParent();shown.length=0;const m=Zl(b.kind,b.realm,b.age,Ui[b.team],b.v,0,'');m.position.set(C.x,.012,C.z);m.rotation.y=b.rot*Math.PI/2;lab.view.scene.add(m);shown.push(m)})()`)
  await s.page.waitForTimeout(260)
  const o = b.kind === 'hall' || b.kind === 'keep' || b.kind === 'abbey' ? 40 : 18
  shots.push((await s.page.screenshot({ type: 'png', clip: { x: 960 - W / 2, y: 540 - H / 2 - o, width: W, height: H } })).toString('base64'))
}
const per = 12, errors = [...new Set(s.errors || [])]
for (let k = 0; k * per < shots.length; k++) {
  const p = await s.browser.newPage({ viewport: { width: W * 4, height: H * 3 } })
  await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,${W}px);${+grey ? 'filter:grayscale(1)' : ''}}div{position:relative;height:${H}px}img{display:block}b{position:absolute;left:0;top:0;font:bold 22px sans-serif;color:#fff;background:#000a;padding:2px 8px}</style>` + shots.slice(k * per, k * per + per).map((d, i) => `<div><img src="data:image/png;base64,${d}"><b>${k * per + i + 1}</b></div>`).join(''))
  await p.screenshot({ path: `shots/town/${tag}/sheet-${k + 1}.jpg`, type: 'jpeg', quality: 94 }); await p.close()
}
fs.writeFileSync(`out/town/${tag}.key.json`, JSON.stringify(key.map((b, i) => ({ i: i + 1, ...b }))))
console.log('done', key.length, 'pictures; errors', errors.length); await s.close()
