// Every state a building goes through, in the real game: rising, whole, hurt, burning, falling, fallen, as a placing ghost, remembered in the fog; and how gates and walls join.
// node tools/town/states.mjs TAG '{"realm":"vale","age":3,"kinds":["house","barracks","keep"],"span":16,"time":20}' [src]
// Pictures: shots/town/TAG/rise.jpg fire.jpg fall-0.4.jpg fall-1.5.jpg fall-6.jpg ghost.jpg ghost-bad.jpg join.jpg siege.jpg siege-tower.jpg siege-keep.jpg siege-wall.jpg fog.jpg (the last only when team is not 0, the player)
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'states', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { realm: 'vale', age: 3, kinds: ['house', 'barracks', 'tower'], span: 17, time: 20, map: 'river', ...JSON.parse(json) }
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], team = o.team ?? all.indexOf(o.realm), realms = [...all]
realms[team] = o.realm
const s = await studio({ out: `out/town/${tag}.html`, src, width: 1920, height: 1080 })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
await s.scene({ map: o.map, realms, time: o.time }); await s.put([])
const wait = (ms) => s.page.waitForTimeout(ms), shot = async (name) => { await s.page.screenshot({ path: `shots/town/${tag}/${name}.jpg`, type: 'jpeg', quality: 92 }) }
const look = (span, r = 0, d = 0) => s.X(`(()=>{const A=lab.view.view.angle,c=Math.cos(A),n=Math.sin(A);Object.assign(lab.view.view,{x:C.x+(${r})*c+(${d})*n,z:C.z-(${r})*n+(${d})*c,span:${span}});lab.view.syncCamera()})()`)
await s.X(`(()=>{const g=lab.game,t=g.teams[${team}];t.age=${o.age};window.made=[];
  window.wipe=()=>{for(const u of g.units)g.objects.delete(u.id);g.units.length=0;const near=b=>Math.hypot(b.x-C.x,b.z-C.z)<26;for(const b of g.buildings)if(near(b)){g.objects.delete(b.id);for(const i in g.nav.occ)g.nav.occ[i]===b&&(g.nav.occ[i]=null)}g.buildings=g.buildings.filter(b=>!near(b));g.ruins=[];g.refresh();for(const [id,m] of lab.view.models)if(!g.objects.get(id))m.removeFromParent(),lab.view.models.delete(id);made.length=0};
  window.put=(k,r,d,more={})=>{const A=lab.view.view.angle,c=Math.cos(A),n=Math.sin(A),s=Me[k].size,f=v=>Math.round(v-s/2)+s/2,b=g.structure(more.team??t,k,f(C.x+r*c+d*n),f(C.z-r*n+d*c),more.rot||0,true);Object.assign(b,more);if(more.life)b.hp=b.max*more.life;made.push(b);return b};
  window.shows=()=>{g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true)}})()`)
// Rising, then hurt
const list = JSON.stringify(o.kinds)
await s.X(`(()=>{wipe();${list}.forEach((k,row)=>[.05,.3,.55,.8,.97,1].forEach((p,i)=>put(k,(i-2.5)*${o.gap ?? 6},(row-1)*6.4,p<1?{done:false,progress:p}:{})));shows()})()`)
await look(o.span + 8); await wait(900); await shot('rise')
await s.X(`(()=>{wipe();${list}.forEach((k,row)=>[1,.7,.45,.3,.1].forEach((p,i)=>put(k,(i-2)*${o.gap ?? 6},(row-1)*6.4,{life:p})));shows()})()`)
await s.X("lab.paused=false"); await wait(4200); await s.X("lab.paused=true"); await shot("fire")
// Falling: an enemy brought it down (a town that pulls down its own house leaves no ruin)
await s.X(`(()=>{lab.game.ticks=Math.round(lab.game.time*10);for(const b of made.slice())lab.game.destroy(b,b.team?0:1);lab.game.prune?.();shows();lab.paused=false})()`)
let t0 = Date.now(); for (const t of [0.4, 1.5, 6]) { await wait(Math.max(0, t * 1000 - (Date.now() - t0))); await s.X('shows()'); await shot('fall-' + t) }
await s.X('lab.paused=true')
// The ghost in the hand of the player
const G = (issue) => `(()=>{wipe();shows();const p=(k,r,d)=>{const s=Me[k].size,f=v=>Math.round(v-s/2)+s/2;return{kind:k,points:[{x:f(C.x+r),z:f(C.z+d),rot:0}],issue:${issue}}};lab.preview=p('${o.kinds[1] || 'barracks'}',0,0);lab.game.me.age=${o.age}})()`
await look(12); await s.X(G('""')); await wait(500); await shot('ghost'); await s.X(G('"No room"')); await wait(400); await shot('ghost-bad'); await s.X('lab.preview=null')
// How walls, gates, towers and the keep join
await s.X(`(()=>{wipe();const c=[Math.round(C.x),Math.round(C.z)],g=lab.game,t=g.teams[${team}],P=(k,x,z,rot=0)=>{const s=Me[k].size,f=v=>Math.round(v-s/2)+s/2;return g.structure(t,k,f(c[0]+x),f(c[1]+z),rot,true)},L=${o.age}<2?'palisade':'wall';
  for(let i=-6;i<=6;i++)i===0||i===1||i===4?0:P(L,i+.5,4.5);P('gate',.5,4.5);P('gate',1.5,4.5);P('gate',4.5,4.5);P('tower',-7.5,4.5);P('tower',8.5,4.5);for(let j=0;j<=3;j++)P(L,-7.5,j-1+.5);for(let j=-1;j<=2;j++)P(L,8.5,j+.5);P(L,7.5,-.5);P(L,6.5,-.5);P(L,6.5,-1.5);P(L,6.5,-2.5);P(L,5.5,-1.5);P('keep',-7.5,-4.5);P(L,-4.5,-4.5);P(L,-3.5,-4.5);P(L,-2.5,-4.5);P(L,-2.5,-3.5);P(L,-1.5,-3.5);P(L,1.5,-4.5);P(L,3.5,-4.5);P(L,3.5,-3.5);shows()})()`)
await look(17); await wait(900); await shot('join')
// Men in their seats, and an enemy coming up the ladders: feet must stand on the deck, ladders must lean on the wall
await s.X(`(()=>{wipe();const c=[Math.round(C.x),Math.round(C.z)],g=lab.game,t=g.teams[${team}],foe=g.teams[${team ? 0 : 1}],P=(k,x,z)=>{const s=Me[k].size,f=v=>Math.round(v-s/2)+s/2;return g.structure(t,k,f(c[0]+x),f(c[1]+z),0,true)},L=${o.age}<2?'palisade':'wall';
  const T=P('tower',-6,1),K=P('keep',0,0),G=[];for(let i=0;i<5;i++)G.push(P(i===2?'gate':L,5.5+i,1.5));shows();
  const men=(b,kinds)=>{for(const k of kinds){const u=g.spawn(t,k,b.x,b.z+b.size);g.refresh();Wf(g,b,u,[b.id])}},up=(b,n)=>{for(let i=0;i<n;i++){const u=g.spawn(foe,'swordsman',b.x+(i%3-1)*.8,b.z+b.size/2+1.1);g.refresh();if(kg(g,u,b)&&u.climb){const q=u.climb;q.wait=false;q.rise=[.45,.8,.2][i%3];u.x=u.px=q.from.x;u.z=u.pz=q.from.z}}};
  men(T,['archer','archer','spearman']);men(K,['archer','archer','archer','archer','spearman','spearman','spearman']);for(const w of G)men(w,['archer']);up(T,2);up(K,3);up(G[0],1);up(G[4],1);shows();return ''})()`)
await look(13, 0, 1); await wait(1200); await shot('siege'); await look(6.5, -5.7, -1.6); await wait(700); await shot('siege-tower'); await look(6.5, 0, 3); await wait(700); await shot('siege-keep'); await look(6.5, 7, 2); await wait(700); await shot('siege-wall')
// The enemy town as I last saw it
await s.X(`(()=>{wipe();const g=lab.game;g.spectating=false;${list}.forEach((k,i)=>put(k,(i-1)*6,0));shows();window.seenOnce=1})()`)
await look(15); await wait(700)
await s.X(`(()=>{const g=lab.game,I=gwIntel(g,g.teams[0].alliance);for(const b of made)I.b[b.id]={kind:b.kind,team:b.team,x:b.x,z:b.z,size:b.size,at:0},I.t[b.team]={age:${o.age},at:0};g.seen=()=>false;g.visible.fill(0);lab.view.land.fog(true)})()`)
if (team) { await wait(1200); await shot('fog') }
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 6).map((e) => e.slice(0, 700)))); await s.close()
