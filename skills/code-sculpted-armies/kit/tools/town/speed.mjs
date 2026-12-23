// The town of two builds against each other in one Chrome, turn by turn, because other programs disturb the measurement.
// node tools/town/speed.mjs OLD.html NEW.html ['{"realm":"vale","age":4,"men":600,"spans":[21.4],"rounds":16,"time":20,"wall":true,"eye":false}']
// Both must be debug builds (python tools/build.py OUT.html --debug [--src DIR]). The same walled town (tools/town/lay.mjs) with 600 men in its streets.
// Prints for each span the middle frame time with a wait for the graphics card, the page's own share, draw calls and triangles, and the ratio of the paired rounds.
// "appear": every kind and age is made for the first time, one a frame: the longest frame of each build.
// "start": how long each build takes from an empty tab to a picture, taken in turns.
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { open } from '../lab.mjs'
import { root } from '../core.mjs'
import { layTown } from './lay.mjs'
const [a, b, json = '{}'] = process.argv.slice(2)
const o = { realm: 'vale', age: 4, men: 600, spans: [21.4], rounds: 16, time: 20, wall: true, eye: false, appear: true, start: 5, w: 1920, h: 1080, ...JSON.parse(json) }
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], team = all.indexOf(o.realm)
const url = (f) => pathToFileURL(path.resolve(root, f)).href + '#notitle'
const l = await open({ file: path.resolve(root, a), width: o.w, height: o.h }), context = l.page.context()
const ready = (p) => p.waitForFunction(() => window.lab && document.getElementById('veil')?.hidden, null, { timeout: 60000 })
const load = async (f) => { const p = await context.newPage(); p.on('pageerror', (e) => l.errors.push(e.message)); const t = Date.now(); await p.goto(url(f)); await ready(p); return [p, Date.now() - t] }
const mid = (q) => [...q].sort((x, y) => x - y)[q.length >> 1], X = (p, code) => p.evaluate((c) => window.X(c), code)
if (o.start) {
  const t = [[], []]
  for (let r = 0; r < o.start; r++) for (const i of r % 2 ? [1, 0] : [0, 1]) { const [p, ms] = await load([a, b][i]); t[i].push(ms); await p.close() }
  console.log(`start: old ${mid(t[0])} ms, new ${mid(t[1])} ms (each ${t.map((q) => q.join(' ')).join(' | ')})`)
}
const [second] = await load(b), pages = [l.page, second]
const scene = `(async()=>{lab.loop=()=>{};
  const g=new Bs({players:8,alliances:2,map:'river',seed:7,faction:'vale',enemy:'fjord',realms:${JSON.stringify(all)}});g.spectating=true;const W=roadW,H=g.height;let best=null;
  for(let cz=18;cz<H-18;cz+=3)for(let cx=22;cx<W-22;cx+=3){let n=0;for(let b=-11;b<=11;b++)for(let a=-14;a<=14;a++){const i=(cz+b)*W+cx+a;if(g.grid[i])n+=4;if(g.nav.occ[i])n++}
    for(const t of g.teams)if(Math.hypot(t.home.x-cx,t.home.z-cz)<26)n+=240;for(const s of g.sites||[])if(Math.hypot(s.x-cx,s.z-cz)<18)n+=240;if(!best||n<best.n)best={x:cx,z:cz,n}}
  for(const q of [...g.nodes])if(Math.hypot(q.x-best.x,(q.z-best.z)*1.2)<21)g.objects.delete(q.id);g.nodes=g.nodes.filter(q=>g.objects.has(q.id));
  for(const u of [...g.units])g.objects.delete(u.id);g.units.length=0;g.time=${o.time};
  for(const t of g.teams)for(const k of Object.keys(t.orders))t.orders[k]=false;
  g.refresh();lab.loadGame({groups:{},speed:1,view:{x:best.x,z:best.z,pitch:.765,span:21.4,angle:.53}},g);lab.paused=true;lab.hud.dialog('');lab.view.quality=1;lab.view.resize();window.C=best;return 'ok'})()`
const after = `(async()=>{const g=lab.game;
  const gl=lab.view.gl.getContext(),px=new Uint8Array(4),all=lab.view.gl.info;
  window.frame=(k,read)=>{gwRun('frame',lab,1/30);const m=performance.now();lab.view.draw(g.time+k/30,(k+1)/3,1/30,lab);const n=performance.now();if(read)gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return [performance.now()-m,n-m]};
  const own=g.units.filter(u=>u.team===${team});for(const [i,u] of own.entries())if(i%2)g.command(u,'move',{x:u.x+(i%3-1)*3,z:u.z+(i%5-2)*2});
  window.step=()=>{g.step();g.visible.fill(1);g.explored.fill(1);lab.processEvents()};
  for(let i=0;i<30;i++){step();for(let k=0;k<3;k++)frame(k,true);await new Promise(r=>setTimeout(r,8))}
  return g.units.length+' men, '+g.buildings.length+' buildings'})()`
for (const p of pages) { await X(p, scene); console.log(await X(p, layTown(team, o.age, o)), '|', await X(p, after)) }
const round = `(()=>{const f=[],c=[],i=lab.view.gl.info;i.autoReset=false;let calls=0,tris=0;for(let n=0;n<6;n++){step();for(let k=0;k<3;k++){i.reset();const t=frame(k,true);calls=i.render.calls;tris=i.render.triangles;if(n>0){f.push(t[0]);c.push(t[1])}}}const m=a=>a.sort((x,y)=>x-y)[a.length>>1];return JSON.stringify([m(f),m(c),calls,tris])})()`
const compare = async (name) => {
  const seen = [[], []]
  for (const p of pages) await X(p, round), await X(p, round)
  for (let r = 0; r < o.rounds; r++) for (const i of r % 2 ? [1, 0] : [0, 1]) seen[i].push(JSON.parse(await X(pages[i], round)))
  const f = seen.map((q) => mid(q.map((v) => v[0]))), c = seen.map((q) => mid(q.map((v) => v[1]))), ratio = seen[0].map((v, i) => seen[1][i][0] / v[0])
  console.log(`${name}: old ${f[0].toFixed(2)} ms (page ${c[0].toFixed(2)}, ${seen[0][0][2]} calls, ${Math.round(seen[0][0][3] / 1000)}k tris), new ${f[1].toFixed(2)} ms (page ${c[1].toFixed(2)}, ${seen[1][0][2]} calls, ${Math.round(seen[1][0][3] / 1000)}k tris), paired ratio ${mid(ratio).toFixed(3)}`)
}
for (const span of o.spans) {
  for (const p of pages) await X(p, `(()=>{Object.assign(lab.view.view,{x:C.x,z:C.z,span:${span}});lab.view.syncCamera();for(let k=0;k<40;k++)frame(k%3,true)})()`)
  await compare(`span ${span}`)
}
if (o.appear) for (const [i, p] of pages.entries()) {
  // One new building every third frame, each of a sort this page has not drawn yet
  console.log(['old', 'new'][i], await X(p, `(async()=>{const g=lab.game,t=g.teams[${(team + 1) % 8}],u=g.teams[${team}],out=[],K=['house','hall','mill','farm','market','barracks','range','stable','smith','abbey','tower','keep','workshop','camp','mine','lookout'];lab.view.view.span=21.4;lab.view.syncCamera();
    for(let k=0;k<12;k++)frame(k%3,true);
    for(const [T,L] of [[t,[3]],[u,[1,2,3]]])for(const age of L)for(const kind of K){const old=T.age;T.age=age;let b;try{b=g.structure(T,kind,C.x+Me[kind].size%2/2,C.z+Me[kind].size%2/2,0,false)}catch(e){T.age=old;continue}b.age=age;b.progress=.5;g.visible.fill(1);const a=performance.now();lab.processEvents();const f=frame(0,true);out.push([f[0],T.faction+' '+kind+' '+age]);T.age=old;frame(1,true);frame(2,true);b.done=true;b.progress=1;out.push([frame(0,true)[0],T.faction+' '+kind+' '+age+' done']);g.objects.delete(b.id);g.buildings=g.buildings.filter(q=>q!==b);const m=lab.view.models.get(b.id);m&&(m.removeFromParent(),lab.view.models.delete(b.id));frame(1,true);await new Promise(r=>setTimeout(r,2))}
    out.sort((x,y)=>y[0]-x[0]);return 'longest frames when a building appears: '+out.slice(0,6).map(q=>q[0].toFixed(1)+' ms '+q[1]).join(', ')+' | middle '+out[out.length>>1][0].toFixed(1)})()`))
}
if (l.errors.length) console.log('errors', [...new Set(l.errors)].slice(0, 4))
await l.close()
