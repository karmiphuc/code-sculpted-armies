// All landmarks and Great Works on contact sheets: node tools/town/landmarks.mjs TAG [src]     pictures shots/town/TAG/landmarks-N.jpg and works.jpg
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'landmarks', src = 'src'] = process.argv.slice(2), all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], dir = `shots/town/${tag}`; fs.mkdirSync(dir, { recursive: true })
const s = await studio({ out: `out/town/${tag}.html`, src, width: 960, height: 800 })
await s.scene({ map: 'river', realms: all, time: 20 }); await s.put([])
await s.X(`(()=>{const old=lab.view.draw;window.shown=[];lab.view.draw=function(...a){for(const m of window.shown)y0(m,a[0],false,0,1);return old.apply(this,a)};lab.game.visible.fill(1);lab.game.explored.fill(1);lab.view.land.fog(true)})()`)
const kinds = JSON.parse(await s.X(`JSON.stringify(Object.keys(Me).filter(k=>Me[k].lcModel||Me[k].wk).map(k=>({k,realm:Me[k].lcRealm||Me[k].wk?.realm||'vale',age:Me[k].age||4,size:Me[k].size,wk:!!Me[k].wk,name:Me[k].name,model:Me[k].lcModel||''})))`))
const sheets = { landmarks: [], works: [] }
for (const q of kinds) {
  const ok = await s.X(`(()=>{for(const m of shown)m.removeFromParent();shown.length=0;let m;try{m=Zl('${q.k}','${q.realm}',${Math.max(1, q.age)},Ui[${Math.max(0, all.indexOf(q.realm))}],0,0)}catch(e){return String(e)};m.position.set(C.x,.012,C.z);lab.view.scene.add(m);shown.push(m);lab.game.time=20;lab.game.ticks=200;const h=m.userData.height||3,c=Math.cos(.53),n=Math.sin(.53),d=-h*.32;Object.assign(lab.view.view,{x:C.x+d*n,z:C.z+d*c,span:Math.max(${q.size}*1.75,h*1.35),angle:.53,pitch:.765});lab.view.syncCamera();return 'ok '+h.toFixed(1)})()`)
  await s.page.waitForTimeout(450); console.log(q.k, q.realm, q.age, q.name, q.model, ok); sheets[q.wk ? 'works' : 'landmarks'].push([q, (await s.page.screenshot({ type: 'jpeg', quality: 88 })).toString('base64')])
}
for (const [name, list] of Object.entries(sheets)) for (let i = 0; i * 16 < list.length; i++) { const L = list.slice(i * 16, i * 16 + 16), p = await s.browser.newPage({ viewport: { width: 1920, height: 400 * Math.ceil(L.length / 4) } })
  await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,480px);font:bold 14px sans-serif}div{position:relative;height:400px}img{width:480px;height:400px;display:block}b{position:absolute;left:0;top:0;background:#000b;color:#fff;padding:2px 6px}</style>` + L.map(([q, d]) => `<div><img src="data:image/jpeg;base64,${d}"><b>${q.realm} ${q.age} ${q.name}</b></div>`).join('')); await p.screenshot({ path: `${dir}/${name}-${i}.jpg`, type: 'jpeg', quality: 90 }); await p.close() }
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 4))); await s.close()
