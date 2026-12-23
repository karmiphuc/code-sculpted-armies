// The parts that several realms share, on one lawn: draws the very examples of docs/ARCHITECTURE-SHARED.md, so an example that does not work is seen at once.
// node tools/town/shared.mjs TAG ['{"rows":["roofs","garden"],"far":false,"time":20,"eye":true,"only":"palm"}'] [src]     Pictures: shots/town/TAG/ROW.jpg from above, ROW-1.jpg ... each part low and close, ROW-eye1.jpg ... through a man's eyes
// doc: another page with examples, such as docs/ARCHITECTURE-NORTH-ROME.md. far: the plain shapes. time 200: night. side, away, high, look: where the eye stands. exact with span 21.4: the height of play. pitch: how steeply the camera looks down (0.765 in play). only: a word in the names. tris: true prints near and far triangles and the time to build
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'shared', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { rows: null, far: false, time: 20, span: 13, realm: 'vale', dye: '#2871c4', map: 'river', eye: true, close: true, pitch: 0.70, angle: 0.4, doc: 'docs/ARCHITECTURE-SHARED.md', ...JSON.parse(json) }
const ROWS = {}; let row = ''
for (const m of fs.readFileSync(o.doc, 'utf8').replace(/\r/g, '').matchAll(/^## (\w+)|^```js draw ([\d.]+) (.+)\n([\s\S]*?)^```/gm)) m[1] ? row = m[1].toLowerCase() : (ROWS[row] ??= []).push([m[3], +m[2], m[4]])
const s = await studio({ out: `out/town/${tag}.html`, src, width: 1920, height: 900 })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
await s.scene({ map: o.map, realms: [o.realm, 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], time: o.time }); await s.put([])
await s.page.addStyleTag({ content: '.kitname{position:fixed;transform:translate(-50%,0);font:13px/1.2 sans-serif;color:#fff;background:#0009;padding:2px 6px;border-radius:3px;z-index:99;display:block!important}' })
for (const row of o.rows || Object.keys(ROWS)) {
  const list = ROWS[row].filter((q) => !o.only || q[0].includes(o.only)), wide = list.reduce((a, q) => a + q[1] + 0.7, 0), span = o.exact ? o.span : Math.max(5, Math.min(o.span, wide * 0.52 + 0.8))
  const out = JSON.parse(await s.X(`(()=>{const g=lab.game,L=${JSON.stringify(list)},wide=${wide};for(const m of window.shown||[])m.removeFromParent();window.shown=[];document.querySelectorAll('.kitname').forEach(e=>e.remove());
    Object.assign(lab.view.view,{angle:${o.angle},pitch:${o.pitch},x:C.x,z:C.z-.6,span:${span}});lab.view.syncCamera();
    for(const u of g.units)g.objects.delete(u.id);g.units.length=0;for(const m of lab.view.models.values())m.removeFromParent();lab.view.models.clear();
    const men=['swordsman','spearman','archer'],ca=Math.cos(${o.angle}),sa=Math.sin(${o.angle}),pt=(r,d)=>[C.x+r*ca+d*sa,C.z-r*sa+d*ca];let x=-wide/2;const bad=[],at=[],num=[];L.forEach(([name,w,code],i)=>{w+=.7;const X=x+w/2;x+=w;const draw=(far)=>{const p=twPen(far,i*31+7),t=performance.now();p.realm='${o.realm}';try{Function('p',code)(p)}catch(e){bad.push(name+': '+e.message)}const q=p.done({});return[q,performance.now()-t]};draw(false);
      const A=draw(${o.far}),B=draw(${!o.far}),m=new ci(A[0],twPaint('${o.dye}'));for(const k of [A,B]){const G=k[0];for(const v of G.attributes.position.array)if(!Number.isFinite(v)){bad.push(name+': NaN');break}}
      num.push([name,A[0].index.count/3,B[0].index.count/3,+A[1].toFixed(1),+B[1].toFixed(1)]);
      m.castShadow=m.receiveShadow=true;{const[a,b]=pt(X,0);m.position.set(a,.012,b);at.push([a,w,b])};lab.view.scene.add(m);shown.push(m);const e=document.createElement('div');e.className='kitname';e.textContent=name+' '+num[i][1];document.documentElement.append(e);
      const[lx,lz]=pt(X,1.7),v=new ie(lx,0,lz).project(lab.view.camera);e.style.left=(v.x+1)*50+'%';e.style.top=(1-v.y)*50+2+(i%2)*2.6+'%';
      const[mx,mz]=pt(X-w/2+.08,.5),u=g.spawn(g.teams[0],men[i%3],mx,mz);if(u)u.x=u.px=mx,u.z=u.pz=mz,u.angle=u.front=.4});
    g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);return JSON.stringify({bad,at,num})})()`))
  out.bad.length && console.log(row, 'BROKEN', out.bad.join('; '))
  o.tris && out.num.forEach((q) => console.log(row, '|', q[0], '| triangles', q[1], 'other shape', q[2], '| ms', q[3], q[4]))
  await s.page.waitForTimeout(700); await s.page.screenshot({ path: `shots/town/${tag}/${row}.jpg`, type: 'jpeg', quality: 92 })
  await s.X(`document.querySelectorAll('.kitname').forEach(e=>e.remove())`)
  // each part by itself, from the height of a man's eyes: a rider's camera is borrowed and set down before it
  if (o.close) {
    const c = out.at[0]
    await s.X(`(()=>{const g=lab.game,u=window.eyeMan&&g.get(window.eyeMan)||g.spawn(g.me,'spearman',${c[0]},${c[2]}+9);u.x=u.px=${c[0]}-3;u.z=u.pz=${c[2]}+9;u.angle=u.front=Math.PI;window.eyeMan=u.id;g.refresh();g.visible.fill(1);rideStart(lab,u);
if(!window.eyed){window.eyed=1;const old=rideCamera;rideCamera=function(v,a,d){old(v,a,d);const e=window.eyeCam,c=ride.camera;if(e){c.position.set(e[0],e[1],e[2]);c.up.set(0,1,0);c.lookAt(e[3],e[4],e[5]);c.updateMatrixWorld(true)}}}})()`)
    await s.page.waitForFunction(() => window.X('ride.phase') === 'on', null, { timeout: 9000 })
    for (const [i, a] of out.at.entries()) {
      const side = o.side ?? 0.5, d = o.away ?? Math.max(2.0, a[1] * 0.95), y = o.look ?? 1.0
      await s.X(`window.eyeCam=[${a[0] + Math.sin(side) * d},${o.high ?? 1.12},${a[2] + Math.cos(side) * d},${a[0]},${y},${a[2]},${o.fov ?? 50}]`)
      await s.page.waitForTimeout(450); await s.page.screenshot({ path: `shots/town/${tag}/${row}-${i + 1}.jpg`, type: 'jpeg', quality: 90, clip: { x: 260, y: 0, width: 1400, height: 900 } })
    }
    await s.X('window.eyeCam=null;rideStop()'); await s.page.waitForTimeout(450)
  }
  if (!o.eye) continue
  // two parts to a picture, seen from a few steps away
  for (let i = 0; i < out.at.length; i += 2) {
    const a = out.at[i], b = out.at[i + 1] || a, side = 0.42 * (o.side ?? 1), mx = (a[0] + b[0]) / 2, mz = (a[2] + b[2]) / 2, w = Math.abs(b[0] - a[0]) + (a[1] + b[1]) / 2, d = Math.max(2.4, w * 0.60) + 0.7, x = mx + Math.sin(side) * d, z = mz + Math.cos(side) * d
    await s.X(`(()=>{const g=lab.game,u=window.eyeMan&&g.get(window.eyeMan)||g.spawn(g.me,'spearman',${x},${z});u.x=u.px=${x};u.z=u.pz=${z};u.angle=u.front=${Math.PI + side};window.eyeMan=u.id;g.refresh();g.visible.fill(1);rideStart(lab,u)})()`)
    await s.page.waitForFunction(() => window.X('ride.phase') === 'on', null, { timeout: 9000 }); await s.X(`ride.front=${Math.PI + side};ride.hint=10;ride.zoom=0;ride.tilt=0.02`)
    await s.page.waitForTimeout(700); await s.page.screenshot({ path: `shots/town/${tag}/${row}-eye${i / 2 + 1}.jpg`, type: 'jpeg', quality: 92 }); await s.X('rideStop()'); await s.page.waitForTimeout(450)
  }
}
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 6).map((e) => e.slice(0, 700)))); await s.close()
