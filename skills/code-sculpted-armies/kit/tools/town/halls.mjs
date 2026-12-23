// One building through the four ages, alone on open ground, always from the same place: for sheets that set versions side by side.
// node tools/town/halls.mjs TAG '{"realms":["jade","vale"],"kind":"hall","ages":[1,2,3,4],"span":11,"time":20,"map":"river","eye":false}' [src]
// Pictures: shots/halls/TAG/REALM-AGE.jpg
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'now', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { realms: ['jade', 'vale'], kind: 'hall', ages: [1, 2, 3, 4], span: 11, lift: 1.6, time: 20, map: 'river', w: 1200, h: 900, men: true, ...JSON.parse(json) }
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
const s = await studio({ out: `out/halls-${tag}.html`, src, width: o.w, height: o.h })
fs.mkdirSync(`shots/halls/${tag}`, { recursive: true })
for (const realm of o.realms) for (const age of o.ages) {
  const team = all.indexOf(realm)
  await s.scene({ map: o.map, realms: all, time: o.time }); await s.put([])
  const said = await s.X(`(()=>{const g=lab.game,t=g.teams[${team}],size=Me['${o.kind}'].size,f=(v)=>Math.round(v-size/2)+size/2,x=f(C.x),z=f(C.z);t.age=${age};
    const b=g.structure(t,'${o.kind}',x,z,0,true);b.age=${age};
    if(${o.men}){const K=['villager','swordsman','spearman','villager','archer'],P=[[-2.3,4.3,2.6],[2.7,4.0,.3],[3.5,4.5,-.2],[4.4,.9,1.6],[-3.9,3.5,.9]];P.forEach(([a,c,r],i)=>{const u=g.spawn(t,K[i],x+a,z+c);if(u){u.x=u.px=x+a;u.z=u.pz=z+c;u.angle=u.front=r}})}
    g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.selected=[];
    const A=lab.view.view.angle;Object.assign(lab.view.view,{x:x+Math.sin(A)*${o.d ?? 0.6}-${o.lift}*Math.sin(A),z:z+Math.cos(A)*${o.d ?? 0.6}-${o.lift}*Math.cos(A),span:${o.span}});lab.view.syncCamera();return realmName(b)
    function realmName(b){return '${realm} '+b.age+' at '+x+','+z}})()`)
  console.log(said)
  await s.page.waitForTimeout(o.wait ?? 1600)
  await s.page.screenshot({ path: `shots/halls/${tag}/${realm}-${age}.jpg`, type: 'jpeg', quality: 94 })
}
if (o.sheet) { const url = await s.X(`(()=>{const m=woSheet(),q=m.mipmaps?.[0]||m.image,c=document.createElement('canvas');c.width=q.width;c.height=q.height;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(q.data),q.width,q.height),0,0);const d=document.createElement('canvas');d.width=1024;d.height=512;const k=d.getContext('2d');k.fillStyle='#557';k.fillRect(0,0,1024,512);k.drawImage(c,0,0,1024,512);return d.toDataURL('image/png')})()`); fs.writeFileSync(`shots/halls/${tag}/sheet.png`, Buffer.from(url.split(',')[1], 'base64')) }
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 5).map((e) => e.slice(0, 500)))); await s.close()
