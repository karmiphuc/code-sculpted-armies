// How weapons are held and where shots begin, in real Chrome: small fights by the rules, caught in the very picture in which a blow lands or a shot is first seen. About a minute
// node tools/look/holds.mjs TAG [SRC] [halberd,guard,march,rest,shot,wall,engine,ride]     writes shots/holds/raw/TAG-*.png, from close and at span 13 and 21.4
//   The rules are the same in every build, so two runs (before OLDSRC, after src) show the same moments; python tools/look/holds.py lays them into one sheet
import fs from 'node:fs'
import path from 'node:path'
import { studio } from '../units/studio.mjs'
const [, , tag, src = 'src', only = ''] = process.argv, dir = path.resolve('shots/holds/raw'), t0 = Date.now()
fs.mkdirSync(dir, { recursive: true })
const s = await studio({ src, out: `out/holds/look-${tag}.html`, width: 1440, height: 900 })
const R = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
await s.scene({ map: 'river', realms: R, time: 20 })
await s.page.evaluate(() => (async () => {
  window.lkReal = Object.getPrototypeOf(lab).loop; lab.loop = () => {}; await new Promise((r) => setTimeout(r, 120)); window.lkN = 0
  X(`(()=>{const f=lab.game.sight.bind(lab.game);lab.game.sight=()=>{f();lab.game.visible.fill(1)};lab.game.winner=null;return 1})()`)
})())
const X = s.X
await X(`(()=>{
  const g=lab.game; window.lkA=lab.view.view.angle;for(const t of g.teams)t.orders={economy:false,research:false,army:false},t.tech=['leather'];
  // rows: [realm, kind, right, down, facing(1 right, -1 left), hold]
  window.lkPut=(list)=>{for(const u of g.units)g.objects.delete(u.id);g.units.length=0;g.projectiles.length=0;lab.view.ln?.air?.clear();for(const m of lab.view.models.values())m.removeFromParent();lab.view.models.clear();
    const A=lkA,c=Math.cos(A),s=Math.sin(A);window.lkHome=window.lkHome||{...C};window.lkMen=list.map(([realm,kind,r,d,f=1,hold=0,hp=0])=>{const t=g.teams[${JSON.stringify(R)}.indexOf(realm)],x=C.x+r*c+d*s,z=C.z-r*s+d*c,u=g.spawn(t,kind,x,z);if(!u)return null;const a=Math.atan2(f*c,-f*s);Object.assign(u,{x,z,px:x,pz:z,angle:a,front:a});if(hp)u.hp=u.max=hp;if(hold)u.order='hold';return u});
    g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.selected=[];lab.paused=false;lab.acc=0;return lkMen.map(u=>u&&u.id).join()};
  window.lkGo=(i,r,d)=>{const A=lkA,c=Math.cos(A),s=Math.sin(A);g.command(lkMen[i],'move',{x:C.x+r*c+d*s,z:C.z-r*s+d*c})};
  window.lkCam=(o)=>{Object.assign(lab.view.view,{x:C.x,z:C.z,span:13,pitch:.765,angle:lkA},o);lab.view.syncCamera()};
  window.lkStep=(n,hz=60)=>{for(let i=0;i<n;i++){if(!lkN)lab.last=1e6;lkN+=1000/hz;g.winner=null;lkReal.call(lab,1e6+lkN)}};
  // the same moment again with another camera, cut round a point: size in css pixels
  window.lkCut=(at,cam,w,h,up=.7)=>{const v=lab.view,deck=mxDeck(g.get(at.post))||0,far=deck/Math.tan(cam.pitch||.765);up+=deck;lkCam({x:at.x-far*Math.sin(cam.angle??lkA),z:at.z-far*Math.cos(cam.angle??lkA),...cam});for(let i=0;i<3;i++)v.draw(g.time+lab.acc,lab.acc/Wt,0,{});const cv=v.gl.domElement,q=cv.width/innerWidth,o=document.createElement('canvas');o.width=w*q,o.height=h*q;
    const p=v.camera.position.clone().set(at.x+(cam.dx||0),up,at.z+(cam.dz||0)).project(v.camera),x=(p.x*.5+.5)*cv.width,y=(.5-p.y*.5)*cv.height;o.getContext('2d').drawImage(cv,Math.round(x-w*q/2),Math.round(y-h*q/2),w*q,h*q,0,0,w*q,h*q);return o.toDataURL('image/png').split(',')[1]};
  return g.teams.map(t=>t.faction+':'+t.alliance).join(' ')})()`).then((r) => console.log(r))
const cut = async (name, at, cam, w, h, up) => { const f = path.join(dir, `${tag}-${name}.png`); fs.writeFileSync(f, Buffer.from(await X(`lkCut(${at},${JSON.stringify(cam)},${w},${h},${up ?? 0.7})`), 'base64')); return f }
const both = async (name, at, close = 4.2, spans = [13]) => { await cut(name + '-close', at, { span: close, pitch: 0.5 }, 700, 620); for (const p of spans) await cut(name + '-' + p, at, { span: p }, 460, 400) }
// Steps until the condition holds, at most n pictures
const until = (cond, n = 900) => X(`(()=>{for(let i=0;i<${n};i++){lkStep(1);if(${cond})return i}return -1})()`)
const scenes = {
  async halberd() { // single combats, the very picture in which a blow lands
    await X(`lkPut([...[-3.6,0,3.6].map(d=>['france','halberdier',-1.1,d,1,0,1e5]),...[-3.6,0,3.6].map(d=>['japan','swordsman',1.1,d,-1,0,1e5])])`)
    await X(`lkCam({span:9});lkMen.forEach((u,i)=>lab.game.command(u,'attack',lkMen[(i+3)%6]));lkStep(90)`)
    for (let k = 0; k < 9; k++) { const n = await until(`(window.lkU=lkMen.slice(0,3).find(u=>u.swing&&!u.swing.spent&&u.swing.at>(u.lkWas||0)&&lab.game.time+lab.acc>=u.swing.at+u.swing.delay-.017))`, 400); if (n < 0) break; await X(`lkU.lkWas=lkU.swing.at`)
      await cut('halberd' + k + '-close', 'lkU', { span: 4.2, pitch: 0.5 }, 700, 620); await cut('halberd' + k + '-13', 'lkU', { span: 13 }, 460, 400) }
  },
  async guard() { // pikes and two-handed spears before the first thrust, the foe comes on
    const near = (n, m) => `Math.min(...lkMen.slice(${n}).map(u=>Math.hypot(u.x-lkMen[${m}].x,u.z-lkMen[${m}].z)))`
    await X(`lkPut([...[0,1,2,3].flatMap(i=>[['spain','pikeman',-1.5,-1.5+i,1,1,1e5],['spain','pikeman',-2.5,-1.5+i,1,1,1e5]]),...[0,1,2,3].map(i=>['france','swordsman',5,-1.5+i,-1,0,1e5])])`)
    await X(`lkCam({span:9});lkMen.slice(8).forEach((u,i)=>lab.game.command(u,'attack',lkMen[i*2]))`)
    console.log('pikes', await until(`${near(8, 4)}<2.7`, 900), await X(`l0.get(lab.view.models.get(lkMen[4].id)).war`)); await both('pike', 'lkMen[4]', 5.5, [13, 21.4])
    await X(`lkPut([...[0,1,2,3].map(i=>['jade','spearman',-1.5,-1.8+i*1.2,1,1,1e5]),...[0,1,2,3].map(i=>['vale','swordsman',4,-1.8+i*1.2,-1,0,1e5])])`)
    await X(`lkCam({span:9});lkMen.slice(4).forEach((u,i)=>lab.game.command(u,'attack',lkMen[i]))`)
    console.log('spears', await until(`${near(4, 2)}<2.3`, 900)); await both('spear', 'lkMen[2]', 4.2)
  },
  async march() {
    await X(`lkPut([0,1,2,3,4,5].map(i=>['vale','halberdier',-6-(i>2)*1.2,-1.2+(i%3)*1.2,1,0,1e5]))`)
    await X(`lkCam({span:9});lkStep(20);lkMen.forEach((u,i)=>lkGo(i,9-(i>2)*1.2,-1.2+(i%3)*1.2));lkStep(230)`); await both('march', 'lkMen[1]', 5, [13, 21.4])
  },
  async rest() {
    await X(`lkPut([['japan','swordsman',-1.1,0,-1],['japan','swordsman',0,.1,-1],['japan','swordsman',1.1,0,-1],['vale','halberdier',-1.6,1.6,-1],['spain','pikeman',-.5,1.6,-1],['dune','axeman',.6,1.6,-1],['japan','spearman',1.7,1.6,-1]])`)
    await X(`lkCam({span:9});lkStep(200)`); const cam = { angle: 0.53 - 1.1 }; await cut('sword-close', 'lkMen[1]', { span: 4.2, pitch: 0.5, ...cam }, 700, 620); await cut('sword-13', 'lkMen[1]', { span: 13, ...cam }, 460, 400)
  },
  async wall() { // from a tower down on men who stand below
    for (const kind of ['handgunner', 'crossbow', 'archer']) {
      console.log(kind, await X(`(()=>{const g=lab.game,b=g.buildings.find(b=>b.team===0&&b.kind==='tower'),C0={...C};if(!b)return 'no tower';window.lkHome??={...C0};C.x=b.x,C.z=b.z;lkPut([...[0,1,2].map(i=>['vale','${kind}',2.6,-1+i,1,0,1e5]),...[-1.5,-.5,.5,1.5].map(d=>['france','swordsman',5.5,d,-1,1,1e5])]);for(const u of lkMen.slice(0,3))Wf(g,b,u,[b.id]);window.lkB=b;return b.id+' '+lkMen.length})()`))
      await X(`C.x=lkHome.x,C.z=lkHome.z;lkCam({span:10,x:lkB.x,z:lkB.z});lkStep(260)`); await until(`!lab.game.projectiles.length`, 300)
      const n = await until(`(window.lkP=lab.game.projectiles.find(p=>lkMen.slice(0,3).some(u=>u&&u.id===p.from)))&&(window.lkU=lab.game.get(lkP.from))`, 900); if (n < 0) { console.log('no shot', kind, await X(`lkMen.slice(0,3).map(u=>[u.post,u.order,u.action].join()).join(' ')`)); continue }
      await cut('wall-' + kind, 'lkU', { span: 6, pitch: 0.5 }, 760, 620, 0.7); await X('lkStep(4)'); await cut('wall-' + kind + '-f4', 'lkU', { span: 6, pitch: 0.5 }, 760, 620, 0.7)
    }
    await X('C.x=lkHome.x,C.z=lkHome.z') // (the next scene stands on the lawn again)
  },
  async engine() {
    for (const [realm, kind, foe] of [['france', 'organCart', 'vale'], ['france', 'ballista', 'vale'], ['france', 'bombard', 'vale'], ['france', 'mangonel', 'vale'], ['dune', 'towerElephant', 'france']]) {
      await X(`lkPut([['${realm}','${kind}',-3.5,0,1,1,1e5],...[-1.5,-.5,.5,1.5].map(d=>['${foe}','swordsman',4,d,-1,1,1e5])])`); await X(`lkCam({span:12});lab.game.command(lkMen[0],'attack',lkMen[2])`)
      const n = await until(`(window.lkP=lab.game.projectiles.find(p=>p.from===lkMen[0]?.id))&&(window.lkU=lkMen[0])`, 900); if (n < 0) { console.log('no shot', kind); continue }
      await cut('eng-' + kind, 'lkU', { span: 7, pitch: 0.5 }, 760, 620, 0.9); await X('lkStep(5)'); await cut('eng-' + kind + '-f5', 'lkU', { span: 7, pitch: 0.5 }, 760, 620, 0.9)
    }
  },
  async shot() { // the first pictures of a shot
    for (const [name, realm, kind, gap] of [['gun', 'france', 'handgunner', 5], ['xbow', 'france', 'crossbow', 5], ['bow', 'vale', 'longbow', 6], ['dart', 'vale', 'skirmisher', 4.5], ['rider', 'japan', 'horsebow', 5.5], ['dragoon', 'spain', 'conquistador', 5]]) {
      const foe = ['vale', 'japan', 'spain', 'dune'].includes(realm) ? 'rome' : 'vale'
      console.log(name, await X(`lkPut([...[-1.2,0,1.2].map(d=>['${realm}','${kind}',-2,d*(${/rider|dragoon/.test(name)}?1.6:1),1,1,1e5]),...[-1.2,0,1.2].map(d=>['${foe}','swordsman',${gap}-2,d,-1,1,1e5])])`))
      await X(`lkCam({span:9});lkStep(40);lkMen.slice(0,3).forEach((u,i)=>u&&lab.game.command(u,'attack',lkMen[3+i]));lkMen.slice(3).forEach(u=>{u.order='hold'})`)
      // the first volley is let go by, the next one is caught in the very picture that first shows it
      await until(`lab.game.projectiles.length`, 900); await until(`!lab.game.projectiles.length`, 200)
      const n = await until(`(window.lkP=lab.game.projectiles.find(p=>lkMen.slice(0,3).some(u=>u&&u.id===p.from)))&&(window.lkU=lab.game.get(lkP.from))`, 900); if (n < 0) { console.log('no shot', name); continue }
      await both(name, 'lkU', /rider|dragoon/.test(name) ? 5 : 4.2, [13, 21.4])
      let was = 0; for (const f of [2, 5, 12, 30]) { await X(`lkStep(${f - was})`); was = f; await cut(name + '-f' + f, 'lkU', { span: 5, pitch: 0.5 }, 700, 420) }
    }
  },
  async ride() { // the camera behind the shoulder of a shooter. The last scene: nobody gets off again
    for (const [realm, kind] of [['vale', 'handgunner']]) {
      await X(`lkPut([...[-2.4,-1.2,0,1.2].map(d=>['${realm}','${kind}',-2,d,1,1,1e5]),...[-2.4,-1.2,0,1.2].map(d=>['france','swordsman',5,d,-1,1,1e5])])`)
      await X(`lkCam({span:12});lkMen.slice(0,4).forEach((u,i)=>lab.game.command(u,'attack',lkMen[4+i]));lkStep(5);rideStart(lab,lkMen[1])`); for (let i = 0; i < 240 && await X('ride.phase') === 'warm'; i++) { await X('lkStep(1)'); await s.page.waitForTimeout(40) } await X('lkStep(150)')
      await until(`!lab.game.projectiles.length`, 300)
      const n = await until(`(window.lkP=lab.game.projectiles.find(p=>p.from===lkMen[1].id))`, 900); console.log(kind, 'ride', n, await X('ride.phase'))
      const grab = async (t) => fs.writeFileSync(path.join(dir, `${tag}-ride-${kind}${t}.jpg`), Buffer.from(await X(`lkStep(1),lab.view.gl.domElement.toDataURL('image/jpeg',.9).split(',')[1]`), 'base64'))
      await grab(''); await X('lkStep(3)'); await grab('-f4')
    }
  },
}
for (const k of Object.keys(scenes)) if (!only || only.split(',').includes(k)) { try { await scenes[k]() } catch (e) { console.log(k, e.message.slice(0, 300)) } }
console.log('errors', JSON.stringify([...new Set(s.errors)].slice(0, 4)), Math.round((Date.now() - t0) / 1000), 's'); await s.close()
