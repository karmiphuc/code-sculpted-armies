// One movement as a strip of pictures, in real Chrome, with the gauge's findings ringed in red.
// node tools/look/strip.mjs REALM KIND ACT [TURN] [more strips: REALM KIND ACT TURN, separated by commas] [option=value ...]
//   ACT   any movement of clip.mjs: stand1 ready walk run trot gallop charge attack1 attack2 shoot rideshoot brace guard carry work heal hit fall1 ...
//         not in clip.mjs: shift1 (from one way to stand to the next), alarm (a fight begins), calm (a fight ends)
//   TURN  degrees: 0 the soldier faces the viewer, 90 and -90 his sides, 180 his back. Default 0. Several: 0/90/180
//   n=8 phases, only=2/3 (just these phases), up=1.0 (height of the middle of the picture, in tiles; zoom=3 up=0.95 shows the shoulders),
//   seed=7, pitch=0.3 (0.765 is the game's camera, 1.45 from above), zoom=1, marks=0 hides the rings, min=4 rings from this many cm, out=NAME, src=DIR
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
import { playSource } from './play.mjs'
import { openGame, fit, measure } from './gauge.mjs'

const args = process.argv.slice(2).flatMap((a) => (/^\w+=.*,$/.test(a) ? [a.slice(0, -1), ','] : [a])), opt = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), jobs = args.filter((a) => !/^\w+=/.test(a)).join(' ').split(',').map((s) => s.trim().split(/\s+/)).filter((j) => j.length > 2)
if (!jobs.length) { console.log('node tools/look/strip.mjs REALM KIND ACT [TURN][, REALM KIND ACT TURN ...] [n=8 seed=7 pitch=0.3 zoom=1 marks=1 min=4]'); process.exit(1) }
const N = +(opt.n || 8), seed = +(opt.seed || 7), pitch = +(opt.pitch || 0.3), src = opt.src || 'src', least = +(opt.min || 4), realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
const game = opt.marks === '0' ? null : openGame(src)
const s = await studio({ out: `out/look/strip${process.pid}.html`, src, width: 1920, height: 620 })
await s.scene({ map: 'river', realms, time: 20 })
await s.X(playSource)
// A soldier with a fixed phase is posed once and then left alone
await s.X(`(()=>{const move=knMove,heed=knHeed,fall=knFall;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knFall=(d,...a)=>d.gaFixed?void 0:fall(d,...a);knNearForce=true;
  // The game keeps its camera high and at a distance. This one may go low and close.
  tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=.1,e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};
  return 1})()`)
for (const [realm, kind, act, turns = '0'] of jobs) for (const turn of turns.split('/')) {
  const legend = new Map(), seen = Array.from({ length: N }, () => [])
  if (game) {
    const F = fit(game, realm, kind, { seed })
    measure(F, { acts: [act], phases: N, each: (phase, f) => { if (f.cm >= least) seen[phase].push(f) } })
    for (const list of seen) for (const f of list) { const k = `${f.what} / ${f.against.replace(/\d+ (degrees|percent)/, '# $1')}`, e = legend.get(k) || { cm: 0 }; legend.set(k, { cm: Math.max(e.cm, f.cm), cat: f.cat }) }
  }
  const names = [...legend].sort((a, b) => b[1].cm - a[1].cm).slice(0, 16).map(([k, v], i) => ({ k, ...v, i: i + 1 }))
  const T = JSON.parse(await s.X(`JSON.stringify({m:!!te['${kind}'].mounted,big:!!te['${kind}'].large})`)), step = (T.big ? 3.3 : T.m ? 1.95 : 1.12) / +(opt.zoom || 1), tall = T.big ? 2.9 : T.m ? 1.95 : 1.42, show = opt.only ? opt.only.split('/').map(Number) : Array.from({ length: N }, (_, i) => i), cols = Math.min(4, show.length), rows = Math.ceil(show.length / 4), W = 480 * cols, H = Math.round(Math.min(700, tall / (step * cols) * W)), pics = []
  await s.page.setViewportSize({ width: W, height: H }); await s.page.waitForTimeout(150)
  for (let row = 0; row < rows; row++) {
    const at = show.slice(row * 4, row * 4 + 4), span = step * cols / W * H
    await s.page.evaluate(() => document.getElementById('gauge')?.remove())
    await s.put(at.map((n, i) => ({ team: realms.indexOf(realm), kind, r: (i - (cols - 1) / 2) * step, d: 0, v: seed & 3, a: 0.53 + turn * Math.PI / 180 })))
    await s.X(`(()=>{const v=lab.view.view;v.x=C.x;v.z=C.z;v.lift=${+(opt.up || (T.big ? 1.15 : T.m ? 0.82 : 0.60))}+lab.view.elevation({x:C.x,z:C.z});v.span=${span};v.pitch=${pitch};lab.view.syncCamera();return 1})()`)
    await s.page.waitForTimeout(250)
    // Each man plays up to his own phase and stops there
    const men = await s.X(`((seen,at)=>{const g=lab.game,V=lab.view,out=[];g.units.forEach((u,i)=>{const T=V.models.get(u.id),c=l0.get(T).c;knRig(T,c,${seed});const d=l0.get(T);
      try{knGa.play(T,'${act}',${N},(n)=>{if(n===at[i])throw 'here'})}catch(e){if(e!=='here')throw e}d.gaFixed=true;T.rotation.y=u.angle;for(const q of d.pieces)q.piece.near||knCut(q.piece,true);
      T.updateMatrixWorld();const w=T.matrixWorld.elements,k=d.cm*d.big,x0=k*d.wide,q=(p)=>{const a=p[0]*x0,b=p[1]*k,e=p[2]*x0;const W={x:w[0]*a+w[4]*b+w[8]*e+w[12],y:w[1]*a+w[5]*b+w[9]*e+w[13],z:w[2]*a+w[6]*b+w[10]*e+w[14]};return V.project(W,W.y)};
      out.push({n:at[i],...q([0,-14,0]),m:seen[at[i]].map(f=>({...q(f.at),k:f.k,cm:f.cm}))})});return JSON.stringify(out)})(${JSON.stringify(seen.map((l) => l.map((f) => ({ at: f.at, cm: f.cm, k: `${f.what} / ${f.against.replace(/\d+ (degrees|percent)/, '# $1')}` }))))},${JSON.stringify(at)})`)
    await s.page.waitForTimeout(500)
    await s.page.evaluate(({ men, names, H }) => {
      const box = document.createElement('div'); box.id = 'gauge'; box.style.cssText = 'position:fixed;inset:0;z-index:99999;pointer-events:none;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000;display:block!important'
      box.innerHTML = men.map((m) => `<div style="position:absolute;left:${m.x - 30}px;top:${Math.min(H - 26, m.y + 6)}px;width:60px;text-align:center;font:700 17px Segoe UI">${m.n}</div>` + m.m.map((f) => { const n = names.find((n) => n.k === f.k); return n ? `<div style="position:absolute;left:${f.x - 9}px;top:${f.y - 9}px;width:16px;height:16px;border:1.5px solid #f22;border-radius:50%"></div><div style="position:absolute;left:${f.x + 9}px;top:${f.y - 17}px;font:700 13px Segoe UI;color:#ffcfc4">${n.i}</div>` : '' }).join('')).join('')
      document.body.append(box)
    }, { men: JSON.parse(men), names, H })
    pics.push((await s.page.screenshot({ type: 'png' })).toString('base64'))
  }
  const f = path.resolve(root, 'shots/look/strip', `${opt.out || [realm, kind, act, turn].join('-')}.jpg`); fs.mkdirSync(path.dirname(f), { recursive: true })
  // Both rows and the list of findings on one sheet
  const sheet = await s.page.context().newPage(), words = names.map((n) => `<div style="break-inside:avoid">${n.i} &nbsp;${n.k} &nbsp;<b>${n.cm.toFixed(0)} cm</b></div>`).join('')
  await sheet.setViewportSize({ width: W, height: H * rows + 40 }); await sheet.setContent(`<body style="margin:0;background:#1d211a;color:#e8e4d8;font:14px/1.4 Segoe UI"><div style="padding:8px 12px"><b style="font-size:17px">${realm} ${kind} ${act}, turn ${turn}</b><div style="columns:${cols}">${words}</div></div>${pics.map((q) => `<img style="display:block" src="data:image/png;base64,${q}">`).join('')}</body>`)
  await sheet.waitForFunction(() => [...document.images].every((i) => i.complete)); await sheet.screenshot({ path: f, type: 'jpeg', quality: 88, fullPage: true }); await sheet.close(); console.log(f)
}
console.log('errors', s.errors.length, s.errors.slice(0, 3).join('\n').slice(0, 1200)); await s.close(); fs.rmSync(path.resolve(root, `out/look/strip${process.pid}.html`), { force: true })
