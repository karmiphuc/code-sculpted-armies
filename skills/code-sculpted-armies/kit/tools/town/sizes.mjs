// Size, triangles (far and near) and build time of every building model; NAN marks a broken shape: node tools/town/sizes.mjs [realm] [src]
import { open, build } from '../lab.mjs'
const [realm = 'vale', src = 'src'] = process.argv.slice(2)
const l = await open({ file: build('out/town/sizes.html', src), width: 640, height: 400 })
const rows = await l.X(`(()=>{const out=[];for(const k of Object.keys(Me).filter(k=>!Me[k].wk&&!Me[k].lcModel).concat(['bombard','arrows','ballista','catapult','oreHouse','freeCompany','silkHall','merchantWagon']))for(const a of [1,2,3,4]){
  const t=performance.now(),up=k==='x';let m;try{m=Zl(k,'${realm}',a,'#326ee4',0,Me[k]?.line||k==='gate'?0:0)}catch(e){out.push([k,a,'ERR '+e.message]);continue}const ms=performance.now()-t,b=new an().setFromObject(m),f=(v)=>+v.toFixed(2);let n=0,bad=0,near=0,nt=0;m.traverse(o=>{if(o.geometry?.index)n+=o.geometry.index.count/3;if(o.geometry)for(const v of o.geometry.attributes.position.array)if(!(Math.abs(v)<99)){bad++;break}const r=o.userData?.tw&&twKeep.get(o.userData.tw);if(r&&!o.userData.part){const t0=performance.now();twNearly(r);nt=performance.now()-t0;for(const g of r.near.geo){near+=g.index.count/3;for(const v of g.attributes.position.array)if(!(Math.abs(v)<99)){bad++;break}}}});
  out.push([k,a,'x '+f(b.min.x)+' '+f(b.max.x),'z '+f(b.min.z)+' '+f(b.max.z),'y '+f(b.min.y)+' '+f(b.max.y),'h '+f(m.userData.height||0),'tris '+n,'ms '+f(ms),'near '+near+' '+f(nt)+' ms',bad?'NAN':'','smoke '+JSON.stringify((m.userData.smoke||[]).map(s=>s.map(f)))])}return out})()`)
for (const r of rows) console.log(r.join(' | '))
await l.close()
