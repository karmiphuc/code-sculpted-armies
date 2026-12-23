// Buildings side by side: one row for each age (or each way they face), soldiers beside them for scale.
// node tools/town/look.mjs TAG '{"realm":"vale","kinds":["house","house","house"],"ages":[1,2,3,4],"spans":[24,13],"time":20,"near":8,"eye":true}' [src]
// kinds: names, or "house:1" for the second sort of house, "tower+bombard" for a fitting. rot: quarter turns. team: colour. map. near: one picture of each building at that span. eye: one from a man's eyes.
// at: [right, down] moves the camera. Pictures: shots/town/TAG/NAME.jpg
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'look', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { realm: 'vale', kinds: ['house:0', 'house:1', 'house:2'], ages: [1, 2, 3, 4], spans: [24], time: 20, rot: 0, map: 'river', w: 1920, h: 1080, gap: 1.0, ...JSON.parse(json) }
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], team = o.team ?? all.indexOf(o.realm)
const s = await studio({ out: `out/town/${tag}.html`, src, width: o.w, height: o.h })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
const realms = [...all]; if (o.team != null) realms[team] = o.realm
await s.scene({ map: o.map, realms, time: o.time }); await s.put([])
const places = JSON.parse(await s.X(`(()=>{const g=lab.game,o=${JSON.stringify(o)},t=g.teams[${team}],A=lab.view.view.angle,c=Math.cos(A),n=Math.sin(A),out=[],size=(k)=>(Me[k.split(/[:+]/)[0]]?.size??3);
  const wide=o.kinds.reduce((a,k)=>a+Math.max(size(k),1.2)*1.18+o.gap,0),deep=Math.max(...o.kinds.map(size))*1.12+1.6;
  o.ages.forEach((age,row)=>{let r=-wide/2;const d=(row-(o.ages.length-1)/2)*deep;for(const K of o.kinds){const [,k,v,f]=K.match(/^(\\w+)(?::(\\d))?(?:\\+(\\w+))?$/),w=Math.max(size(k),1.2)*1.18+o.gap,R=r+w/2;r+=w;const x=C.x+R*c+d*n,z=C.z-R*n+d*c;
    const m=Zl(k,'${o.realm}',age,E0(t),+(v||0),o.links||0,f||'');m.position.set(x,.012,z);m.rotation.y=o.rot*Math.PI/2;lab.view.scene.add(m);(window.shown??=[]).push(m);out.push({k:K,age,x,z,size:size(k),h:m.userData.height})}});
  window.hold=()=>{lab.view.shownTick=1};const old=lab.view.draw;lab.view.draw=function(...a){for(const m of window.shown)y0(m,a[0],false,0,1);return old.apply(this,a)};
  const men=['swordsman','spearman','villager','archer','knight'];out.forEach((q,i)=>{const e=q.size/2+.55,u=g.spawn(t,men[i%5],q.x+e*c+(q.size/2-.3)*n*.4,q.z-e*n+(q.size/2-.3)*c*.4);if(u){u.x=u.px=q.x+e*c+.3*n,u.z=u.pz=q.z-e*n+.3*c;u.angle=u.front=1.1}});g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);return JSON.stringify(out)})()`))
const shot = async (name) => { await s.page.waitForTimeout(700); await s.page.screenshot({ path: `shots/town/${tag}/${name}.jpg`, type: 'jpeg', quality: 92 }) }
const [ar, ad] = o.at || [0, 0]
for (const span of o.spans) { await s.X(`(()=>{const A=lab.view.view.angle,c=Math.cos(A),n=Math.sin(A);Object.assign(lab.view.view,{x:C.x+${ar}*c+${ad}*n,z:C.z-${ar}*n+${ad}*c,span:${span}});lab.view.syncCamera()})()`); await shot(`all-${span}`) }
if (o.near) for (const [i, q] of places.entries()) { await s.X(`(()=>{Object.assign(lab.view.view,{x:${q.x},z:${q.z - q.h * 0.35},span:${o.near}});lab.view.syncCamera()})()`); await shot(`near-${q.k.replace(/\W/g, '_')}-${q.age}`) }
if (o.eye) for (const q of places) {
  // A man stands a few steps before the door and looks at the house
  await s.X(`(()=>{const g=lab.game,q=${JSON.stringify(q)},d=q.size*.5+${o.away ?? 2.6},a=${o.side ?? 0.45},x=q.x+Math.sin(a)*d,z=q.z+Math.cos(a)*d;const u=window.eyeMan&&g.get(window.eyeMan)||g.spawn(g.me,'spearman',x,z);u.x=u.px=x;u.z=u.pz=z;u.angle=u.front=Math.atan2(q.x-x,q.z-z);window.eyeMan=u.id;g.refresh();g.visible.fill(1);rideStart(lab,u)})()`)
  await s.page.waitForFunction(() => window.X('ride.phase') === 'on', null, { timeout: 9000 }); await s.X(`ride.front=${Math.PI + (o.side ?? 0.45)};ride.hint=10;ride.zoom=${o.zoom ?? 0};ride.tilt=${o.tilt ?? 0}`)
  await shot(`eye-${q.k.replace(/\W/g, '_')}-${q.age}`); await s.X('rideStop()'); await s.page.waitForTimeout(500)
}
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 6).map((e) => e.slice(0, 700)))); await s.close()
