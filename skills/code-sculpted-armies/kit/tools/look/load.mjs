// The first seconds after a battle appears: does it stutter while the shapes are cut? node tools/look/load.mjs [A=src] [B=OTHER/src] [n=600] [rounds=2]
// Real time, real pictures (requestAnimationFrame). From second 4 the camera goes from 21.4 to 13, from second 6 to 8, as a player would.
// 'Men still coarse': how many of a hundred men near the camera wear at least one shape of the play or far level: no stutter is worth little if that takes long.
// Two gaps are told for each second: the longest one between two pictures, and how many were longer than 34 ms (two pictures lost).
import fs from 'node:fs'
import { build, open } from '../lab.mjs'
import { field, start } from './field.mjs'
const o = { A: 'src', B: '', rounds: 2, secs: 9, ...start, ...Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }
for (const src of [o.A, o.B].filter(Boolean)) {
  const file = build(`out/look/load${process.pid}.html`, src), T = []
  for (let r = 0; r < +o.rounds; r++) {
    const l = await open({ file, width: +o.w, height: +o.h })
    await l.page.addStyleTag({ content: 'body>*:not(#world):not(#markers){display:none!important}' })
    // The timing starts with the very first picture of the men
    await l.X(field({ ...o, act: 'fight' }, `window.first=new Promise((done)=>{const v=lab.view,g=lab.game,L=[];let t0=0,last=0,acc=0,from=0;const go=(now)=>{const t=performance.now();if(!from)from=last=t;const at=(t-from)/1000,dt=Math.min(.1,(t-last)/1000);L.push([at,t-last]);last=t;
      const sp=at<4?21.4:at<5?21.4-(at-4)*8.4:at<6?13:at<7?13-(at-6)*5:8;if(v.view.span!==sp){v.view.span=sp;v.syncCamera()}
      acc+=dt;while(acc>=.1){g.step();g.events.length=0;g.visible.fill(1);acc-=.1}v.draw(g.time+acc,acc/.1,dt,lab);const w=performance.now()-t;let near=0,poor=0;if(typeof knLevel==='function')for(const u of g.units){const d=l0.get(v.models.get(u.id));if(!d?.kn||d.level<2)continue;near++;d.pieces.some(q=>q.piece.cut&&!q.piece.cut[2]&&!q.piece.cut[3])&&poor++}L[L.length-1].push(w,near?Math.round(poor/near*100):0);at<${o.secs}?requestAnimationFrame(go):done(JSON.stringify(L))};requestAnimationFrame(go)})`))
    T.push(JSON.parse(await l.page.evaluate(() => window.first)))
    l.errors.length && console.log('errors', l.errors.slice(0, 2)); await l.close()
  }
  console.log(src)
  for (let s = 0; s < +o.secs; s++) console.log('  second', s + 1, ['', '', '', '', '(to span 13)', '', '(to span 8)', '', ''][s].padEnd(13), T.map((L) => { const g = L.filter((f) => f[0] >= s && f[0] < s + 1); return 'pictures ' + String(g.length).padStart(3) + ' longest gap ' + Math.max(...g.map((f) => f[1])).toFixed(0).padStart(5) + ' longest draw ' + Math.max(...g.map((f) => f[2])).toFixed(0).padStart(5) + ' over 34 ms ' + String(g.filter((f) => f[1] > 34).length).padStart(3) + ' near men still coarse, most ' + String(Math.max(0, ...g.map((f) => f[3]))).padStart(3) + '% at the end ' + String(g.at(-1)?.[3] ?? 0).padStart(3) + '%' }).join('   |   '))
  fs.rmSync(file, { force: true })
}
