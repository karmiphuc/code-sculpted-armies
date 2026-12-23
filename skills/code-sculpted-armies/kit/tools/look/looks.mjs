// Every look of a kind side by side, from the front and from behind, cropped tight. The hats and bodies of a book are drawn by lot;
// here each version is shown once, so nothing is missed.
// node tools/look/looks.mjs OUT REALM KIND,KIND,... [span=8] [turns=15/195] [n=4] [act=idle] [cols=14] [h=1080] [scale=1] [src=src] [pitch=0.765]
//   turns  degrees, one block of rows for each. n: versions of each kind. scale: 2 is a screen of twice the pixels
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]))
const jobs = args.filter((a) => !/^\w+=/.test(a)).join(' ').split(' , ').map((s) => s.trim().split(/\s+/))
const s = await studio({ src: opt.src || 'src', out: `out/look/looks-${jobs[0][0]}.html`, width: 1920, height: 1080 })
await s.scene({ map: 'river', realms: all, time: 20 })
await s.X(`(()=>{const L=knLook;window.LQ={};window.LI={};knLook=(c,q)=>{const k=c.faction+'/'+c.kind,l=window.LQ[k];if(!l)return L(c,q);const i=window.LI[k]=(window.LI[k]??-1)+1;return L(c,l[i%l.length])};
 window.pickLooks=(realm,kind,n)=>{const c=sT(kind,realm,'#326ee4',1,0,0),seen=new Map();let V=0,H=0;for(let q=1;q<900;q++){const l=L(kind==='villager'?{...c,female:q%2===0}:c,q).list,b=l.find(p=>/^(body|worker)/.test(p.key)).key.split('/'),h=l.find(p=>/^w?head/.test(p.key)),v=+b[3]||0,g=h?+h.key.split('/')[3]||0:9;V=Math.max(V,v+1);H=Math.max(H,h?g+1:0);const id=v+'/'+g;if(!seen.has(id)&&q%17!==5)seen.set(id,q)}
  const all=[...seen.entries()].map(([k,q])=>({v:+k.split('/')[0],h:+k.split('/')[1],q})),out=[],hv={},hh={};while(out.length<n&&all.length){all.sort((a,b)=>(hv[a.v]||0)*3+(hh[a.h]||0)-(hv[b.v]||0)*3-(hh[b.h]||0)||a.v-b.v||a.h-b.h);const p=all.shift();hv[p.v]=(hv[p.v]||0)+1;hh[p.h]=(hh[p.h]||0)+1;out.push(p.q)}while(out.length<n)out.push(out[out.length%Math.max(1,seen.size)]||7);return out};1})()`)
for (const [name, realm, kinds] of jobs) {
  const span = +(opt.span || 8), n = +(opt.n || 4), h = +(opt.h || 1080), scale = +(opt.scale || 1), pitch = +(opt.pitch || 0.765), act = opt.act || 'idle', turns = (opt.turns || '15/195').split('/').map(Number), ppt = h * scale / span, team = all.indexOf(realm)
  const roster = JSON.parse(await s.X(`JSON.stringify([...Ht['${realm}'].roster].filter(k=>!J4.has(k)))`)), list = !kinds || kinds === '*' ? roster : kinds.split(','), mounted = JSON.parse(await s.X(`JSON.stringify(Object.keys(te).filter(k=>te[k].mounted))`))
  const queue = {}; for (const k of list) queue[k] = JSON.parse(await s.X(`JSON.stringify(window.pickLooks('${realm}','${k}',${n}))`))
  const men = list.flatMap((k) => Array.from({ length: n }, () => k)), cols = Math.min(+(opt.cols || 14), men.length), stepX = list.some((k) => mounted.includes(k)) ? 1.75 : 1.0, stepD = list.some((k) => mounted.includes(k)) ? 2.6 : +(opt.deep || 1.9), blocks = Math.ceil(men.length / cols)
  const L = []; let row = 0
  for (let b = 0; b < blocks; b++) for (const t of turns) { men.slice(b * cols, b * cols + cols).forEach((k, i) => L.push({ team, kind: k, r: (i - (cols - 1) / 2) * stepX, d: row * stepD, v: (b * cols + i) % 4, a: 0.53 + t * Math.PI / 180, act, rank: +(opt.rank || 0) })); row++ }
  L.forEach((q) => q.d -= (row - 1) * stepD / 2)
  // The seeds in the order in which the men are put down: for every block and turn the same men
  const q2 = {}; for (let b = 0; b < blocks; b++) { const part = men.map((k, i) => [k, i % n]).slice(b * cols, b * cols + cols); for (const t of turns) for (const [k, i] of part) (q2[realm + '/' + k] ??= []).push(queue[k][i]) }
  await s.X(`(()=>{window.LQ=${JSON.stringify(q2)};window.LI={};lab.game.fallen.length=0;return 1})()`)
  // A whole screen of the true span is drawn, and the men are cut out of its middle
  const need = [Math.ceil((cols * stepX + 0.5) * ppt), Math.ceil(((row - 1) * stepD * Math.sin(pitch) + (stepX > 1 ? 2.7 : 2.0) * Math.cos(pitch) + 0.45) * ppt)], W = Math.max(Math.ceil(h * scale * 16 / 9), need[0]), H = Math.max(h * scale, need[1])
  await s.page.setViewportSize({ width: W, height: H })
  await s.X(`(()=>{const g=knGrown,cam=lab.view;window.trueSpan=${span};if(!window.grew){window.grew=1;knGrown=(q)=>g(window.trueSpan)}knNearForce=${span < 15 ? 2 : span > 36 ? 0 : 1};return 1})()`)
  await s.put(L)
  await s.X(`(()=>{const v=lab.view.view,k=.5/Math.tan(${pitch});v.x=C.x-Math.sin(.53)*k;v.z=C.z-Math.cos(.53)*k;v.span=${span * H / (h * scale)};v.pitch=${pitch};lab.view.syncCamera();qtFlag.hold=()=>null;return 1})()`)
  await s.page.waitForTimeout(+(opt.wait || 1200))
  const f = path.isAbsolute(name) ? name : path.resolve(root, 'shots/look/tmp', name + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true })
  await s.page.screenshot({ path: f, clip: { x: Math.floor((W - need[0]) / 2), y: Math.floor((H - need[1]) / 2), width: need[0], height: need[1] } }); console.log(name, need.join('x'), 'men', L.length)
}
const bad = await s.X('JSON.stringify(knFaults)'); console.log('faults', bad, 'errors', s.errors.length, s.errors.slice(0, 3).join('\n').slice(0, 800)); await s.close()
