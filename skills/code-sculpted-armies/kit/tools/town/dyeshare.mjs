// How much of a building shows the army's colour at the height of play? Each is drawn for a blue and for a red owner; the pixels that change are the share.
// node tools/town/dyeshare.mjs DIR [age=3] [src]     raw pictures in out/town/DIR, count them with tools/town/dyeshare.py DIR
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [dir = 'dye', age = '3', src = 'src'] = process.argv.slice(2), all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
const s = await studio({ out: `out/town/${dir}.html`, src, width: 1920, height: 1080 }), d = `out/town/${dir}`; fs.mkdirSync(d, { recursive: true })
await s.scene({ map: 'river', realms: all, time: 20 }); await s.put([])
await s.X(`(()=>{const old=lab.view.draw;window.shown=[];lab.view.draw=function(...a){for(const m of window.shown)y0(m,a[0],false,0,1);return old.apply(this,a)};Object.assign(lab.view.view,{x:C.x,z:C.z,span:21.4});lab.view.syncCamera();lab.game.visible.fill(1);lab.game.explored.fill(1);lab.view.land.fog(true)})()`)
const kinds = ['house:0', 'house:1', 'house:2', 'mill', 'camp', 'mine', 'smith', 'lookout', 'tower', 'farm', 'market', 'barracks', 'range', 'stable', 'abbey', 'workshop', 'keep', 'hall'], clip = { x: 700, y: 250, width: 520, height: 520 }
await s.page.waitForTimeout(500); await s.page.screenshot({ path: `${d}/empty.png`, clip })
for (const realm of all) for (const K of kinds) for (const rot of [0, 2]) for (const dye of [0, 1]) {
  const [k, v = 0] = K.split(':')
  await s.X(`(()=>{for(const m of shown)m.removeFromParent();shown.length=0;const m=Zl('${k}','${realm}',${age},Ui[${dye}],${+v},0,'');m.traverse(o=>{o.castShadow=false});m.position.set(C.x,.012,C.z);m.rotation.y=${rot}*Math.PI/2;lab.view.scene.add(m);shown.push(m)})()`)
  await s.page.waitForTimeout(170); await s.page.screenshot({ path: `${d}/${realm}-${K.replace(':', '_')}-${rot}-${dye}.png`, clip })
}
console.log('errors', (s.errors || []).length); await s.close()
