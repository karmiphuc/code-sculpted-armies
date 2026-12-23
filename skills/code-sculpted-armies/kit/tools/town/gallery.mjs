// Every ordinary building of a realm on a cleared lawn, with a few soldiers beside them for scale.
// node tools/town/gallery.mjs TAG realms [age] [src] [spans]     pictures: shots/town/TAG/REALM-SPAN.jpg (and REALM-eye.jpg close up)
import { studio } from '../units/studio.mjs'
const [tag = 'now', realms = 'vale,fjord,dune,jade,japan,france,spain,rome', age = '4', src = 'src', spans = '24,11'] = process.argv.slice(2)
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
const s = await studio({ out: `out/town/${tag}.html`, src })
await s.page.setViewportSize({ width: 2560, height: 1440 })
for (const realm of realms.split(',')) {
  const team = all.indexOf(realm)
  await s.scene({ map: 'river', realms: all, time: 20 }); await s.put([])
  const n = await s.X(`(()=>{const g=lab.game,t=g.teams[${team}];t.age=${age};
    const kinds=${JSON.stringify(process.env.KINDS?.split(',') || null)}||['hall','house','house','mill','farm','market','barracks','range','stable','smith','abbey','tower','keep','workshop','camp','mine'].filter(k=>Me[k]);
    const A=lab.view.view.angle,c=Math.cos(A),s=Math.sin(A);let r=-13,d=-7,row=0;const made=[];
    for(const k of kinds){const w=Me[k].size*1.12+.6;if(r+w>14){r=-13,d+=6.4}const R=r+w/2,x=Math.round(C.x+R*c+d*s),z=Math.round(C.z-R*s+d*c);r+=w;
      try{const b=g.structure(t,k,x,z,0,true);b.age=${age};made.push(k)}catch(e){made.push(k+'!'+e.message)}}
    g.visible.fill(1);g.explored.fill(1);return made.join()})()`)
  console.log(realm, n)
  await s.X(`(()=>{const R=[...Ht['${realm}'].roster].filter(k=>gwRole(k)!=='siege');for(let i=0;i<9;i++){const A=lab.view.view.angle,c=Math.cos(A),s=Math.sin(A),r=-9+i*2,d=-3.6;const u=lab.game.spawn(lab.game.teams[${team}],R[(i*3)%R.length],C.x+r*c+d*s,C.z-r*s+d*c);u.angle=u.front=1.2}lab.game.visible.fill(1);return 1})()`)
  for (const span of spans.split(',').map(Number)) { await s.cam({ span }); await s.page.waitForTimeout(900); await s.page.screenshot({ path: (await import('node:fs')).mkdirSync(`shots/town/${tag}`, { recursive: true }) && 0 || `shots/town/${tag}/${realm}-${span}.jpg`, type: 'jpeg', quality: 90 }) }
}
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 5))); await s.close?.()
