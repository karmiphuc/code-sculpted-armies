// A drill book page: soldiers side by side, each in one movement at one phase, seen from several sides, in real Chrome.
// node tools/look/stance.mjs NAME REALM:KIND:ACT[:PHASE[:SEED]] [more men ...] [option=value ...]
//   ACT    any movement of clip.mjs (stand1 stand2 ready walk shoot attack1 fall1 ...). "stands" gives every way this trade has to stand
//   PHASE  0 to 7 of eight, default 3
//   turns=0/90/180/270  one row for each: 0 he faces the viewer, 180 his back   pitch=0.765 (the game's camera)   up=0.62 middle of the picture, in tiles
//   row=18 no more than so many men in a line, the rest in the next lines
//   flag=1 every man carries the standard of a company
//   zoom=1 (2 for portraits)   cell=300x380 size of one man in pixels   level=2 (1: the cut of play distance, 0: the far one)   src=DIR
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
import { playSource } from './play.mjs'

const args = process.argv.slice(2), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), [name = 'page', ...words] = args.filter((a) => !/^\w+=/.test(a))
const [cw, ch] = (opt.cell || '300x380').split('x').map(Number), turns = (opt.turns || '0/90/180/270').split('/').map(Number), pitch = +(opt.pitch || 0.765), zoom = +(opt.zoom || 1), level = +(opt.level ?? 2), realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
const s = await studio({ out: `out/look/stance${process.pid}.html`, src: opt.src || 'src', width: 1200, height: ch })
await s.scene({ map: 'river', realms, time: 20 }); await s.X(playSource)
await s.X(`(()=>{const move=knMove,heed=knHeed,fall=knFall;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knFall=(d,...a)=>d.gaFixed?void 0:fall(d,...a);${level > 1 ? 'knNearForce=true;' : ''}
  tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=.1,e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};return 1})()`)
const men = []
for (const w of words) {
  const [realm, kind, act, phase = 3, seed = 7] = w.split(':')
  if (act !== 'stands') men.push({ realm, kind, act, phase: +phase, seed: +seed })
  else { const n = +(await s.X(`(()=>{const T=knGa.make('${realm}','${kind}',7);return knMoves[l0.get(T).style].stand.length})()`)); for (let i = 1; i <= n; i++) men.push({ realm, kind, act: 'stand' + i, phase: +phase, seed: +seed + i - 1 }) }
}
const big = men.some((m) => /scout|rider|lancer|knight|cataph|gend|horse|sunl|camel|wind|outr|eleph|Eleph|pala|marsh|hussar/i.test(m.kind)), step = (big ? 2.1 : 1.12) / zoom, per = Math.min(men.length, +(opt.row || 1e9)), W = cw * per, pics = [], parts = Array.from({ length: Math.ceil(men.length / per) }, (_, i) => men.slice(i * per, i * per + per))
await s.page.setViewportSize({ width: W, height: ch }); await s.page.waitForTimeout(150)
for (const part of parts) for (const turn of turns) {
  await s.put(part.map((m, i) => ({ team: realms.indexOf(m.realm), kind: m.kind, r: (i - (per - 1) / 2) * step, d: 0, v: m.seed & 3, a: 0.53 + turn * Math.PI / 180 })))
  await s.X(`(()=>{const v=lab.view.view;v.x=C.x;v.z=C.z;v.lift=${+(opt.up || (big ? 0.9 : 0.62))}+lab.view.elevation({x:C.x,z:C.z});v.span=${step / cw * ch};v.pitch=${pitch};lab.view.syncCamera();return 1})()`)
  await s.page.waitForTimeout(200)
  await s.X(`(()=>{const M=${JSON.stringify(part)};qtFlag.at=1e18;qtFlag.men.clear();qtFlag.down.length=0;lab.game.units.forEach((u,i)=>{const T=lab.view.models.get(u.id),m=M[i],c=l0.get(T).c;knRig(T,c,m.seed);const d=l0.get(T);${opt.flag ? 'd.bearAt=1e18;' : ''}
    try{knGa.play(T,m.act,8,(n)=>{if(n===m.phase)throw 'here'})}catch(e){if(e!=='here')throw e}d.gaFixed=true;${opt.flag ? 'qtFlag.men.set(u.id,{team:u.team,realm:u.team,spirit:1,men:8,run:0,sum:0,droop:.2,show:1,yaw:2,vx:0,vz:0,wind:.6});' : ''}T.rotation.y=u.angle;${level > 1 ? 'for(const q of d.pieces)q.piece.near||knCut(q.piece,true);' : ''}T.updateMatrixWorld()});return 1})()`)
  await s.page.waitForTimeout(400); pics.push((await s.page.screenshot({ type: 'png' })).toString('base64'))
}
const f = path.resolve(root, 'shots/look/stance', name + '.jpg'); fs.mkdirSync(path.dirname(f), { recursive: true })
const sheet = await s.page.context().newPage(); await sheet.setViewportSize({ width: W, height: ch * pics.length })
await sheet.setContent(`<body style="margin:0;background:#1d211a">${pics.map((q) => `<img style="display:block" src="data:image/png;base64,${q}">`).join('')}</body>`)
await sheet.waitForFunction(() => [...document.images].every((i) => i.complete)); await sheet.screenshot({ path: f, type: 'jpeg', quality: 90, fullPage: true })
console.log(f, 'errors', s.errors.length, s.errors.slice(0, 3).join('\n').slice(0, 1200)); await s.close(); fs.rmSync(path.resolve(root, `out/look/stance${process.pid}.html`), { force: true })
