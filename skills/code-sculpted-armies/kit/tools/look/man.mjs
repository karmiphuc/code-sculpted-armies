// Close studies of soldiers while modelling. node tools/look/man.mjs JOB [JOB...]
// JOB: name:realm:kind,kind,...:span[:turn in degrees[:act[:pitch[:gap]]]]   act: idle, walk, attack, dead, ready, carry, heal, build ...
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], jobs = process.argv.slice(2).filter((a) => a.includes(':') && !/^\w+=/.test(a)), opt = Object.fromEntries(process.argv.slice(2).filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]))
const s = await studio({ src: opt.src || 'src', out: 'out/look/man.html', width: +(opt.w || 1920), height: +(opt.h || 1080) })
await s.scene({ map: 'river', realms: all, time: 20 })
if (opt.js) console.log(await s.X(opt.js))
if (opt.dbg) await s.X(`(()=>{const p=Y4.onBeforeCompile,k=Y4.customProgramCacheKey();Y4.side=2;Y4.onBeforeCompile=s=>{p(s);s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','if(!gl_FrontFacing)outgoingLight=vec3(1.,0.,1.);\\n#include <opaque_fragment>')};Y4.customProgramCacheKey=()=>k+'-dbg';Y4.needsUpdate=true;return 1})()`)
if (opt.q) await s.X(`(()=>{const v=lab.view;v.quality=${opt.q};v.resize();return 1})()`)
for (const job of jobs) {
  const [name, realm, kinds, span = '4', turn = '0', act = 'idle', pitch = '0.765', gap = ''] = job.split(':'), team = opt.team ? +opt.team : all.indexOf(realm), t0 = Date.now()
  const roster = JSON.parse(await s.X(`JSON.stringify([...Ht['${realm}'].roster])`)), list = kinds === '*' ? roster : kinds.split(','), big = (k) => /scout|rider|lancer|knight|cataph|serg|gend|conq|horse|drag|sunl|camel|wind|huss|outr|eleph|Eleph|pala|marsh/.test(k)
  let x = 0; const L = [], g = +(gap || 1)
  list.forEach((k, i) => { const w = (big(k) ? 1.5 : 0.95) * g; L.push({ team, kind: k.replace(/\d$/, ''), r: x + w / 2, d: 0, v: i % 4, a: 0.53 + (+turn) * Math.PI / 180, act: act === 'dead' ? 'idle' : act, rank: 0 }); x += w })
  L.forEach((q) => q.r -= x / 2)
  await s.X(`lab.game.fallen.length=0;1`); await s.put(L)
  if (act === 'attack') await s.X(`(()=>{const g=lab.game;g.units.forEach((u,i)=>{u.swing={at:g.time-ja(u.kind)*(${opt.b || .45}+i*0*.1)/zi,delay:ja(u.kind),spent:false,to:0}})})()`)
  if (act === 'dead') { await s.page.waitForTimeout(400); await s.X(`(()=>{const g=lab.game;for(const u of [...g.units])g.destroy(u);g.units=g.units.filter(u=>u.hp>0&&g.objects.has(u.id));for(const c of g.fallen)c.at-=${opt.fell||3}-.9})()`) }
  await s.X(`(()=>{const v=lab.view.view,k=${opt.up || .62}/Math.tan(${pitch});v.x=C.x-Math.sin(.53)*k;v.z=C.z-Math.cos(.53)*k;v.span=${span};v.pitch=${pitch};lab.view.syncCamera();return 1})()`)
  await s.page.waitForTimeout(+(opt.wait || 900))
  const f = path.resolve(root, 'shots/look/tmp', name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true })
  await s.page.screenshot({ path: f, ...(opt.clip ? { clip: Object.fromEntries(opt.clip.split(',').map((v, i) => [['x', 'y', 'width', 'height'][i], +v])) } : {}) })
  console.log(name, Date.now() - t0, 'ms')
}
if (opt.end) console.log(await s.X(opt.end))
console.log('errors', s.errors.length, s.errors.slice(0, 4).join('\n').slice(0, 3000)); await s.close()
