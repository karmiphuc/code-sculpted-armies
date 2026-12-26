// How fast is one source folder against another? Two pages in one Chrome play the same battle; blocks of frames alternate,
// so a busy machine slows both alike.   node tools/look/pace.mjs [A=src] B=OTHER/src [n=600] [span=21.4] [blocks=30] [act=fight|march|stand|clash]
//   fight  a real battle: the front ranks strike, others walk or shoot      march  all walk in formation     clash  every man strikes at once
// jsA= jsB=  code run in that page first, to try a change       info=1  counts of triangles and draws
// poses=1  what one pose costs in this battle, by what the man does. speed.mjs cannot see this: there all men are alike, here each has his own story
// prof=1  which function the script time goes to
// To get the start of a branch as B:  git archive COMMIT src | tar -x -C out/base
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, launch } from '../lab.mjs'
import { root } from '../core.mjs'
import { screen } from '../gate.mjs'
import { field, settle, start } from './field.mjs'
const o = { jsA: '', jsB: '', A: 'src', B: '', blocks: 30, ...start, ...Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, n = +o.n
for (const src of [o.A, o.B]) if (!fs.existsSync(path.resolve(root, src)) || !src) { console.error(`no folder ${src}. Name two source folders: A=src B=OTHER/src`); process.exit(1) }
const leave = await screen()
const browser = await launch(), P = []
const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1], mean = (a) => a.reduce((x, y) => x + y, 0) / a.length
for (const src of [o.A, o.B]) {
  const file = build(`out/look/pace${process.pid}-${P.length}.html`, src), ctx = await browser.newContext({ offline: true, viewport: { width: +o.w, height: +o.h } }), page = await ctx.newPage(), errors = []
  page.on('pageerror', (e) => errors.push(e.message)), await page.goto(pathToFileURL(file).href + '#notitle'), await page.waitForFunction(() => window.lab && document.getElementById('veil')?.hidden, null, { timeout: 60000 })
  await page.addStyleTag({ content: 'body>*:not(#world):not(#markers){display:none!important}' }); const X = (c) => page.evaluate((c) => window.X(c), c)
  await X(field(o, (P.length ? o.jsB : o.jsA) || ''))
  await page.waitForTimeout(600), await X(settle); P.push({ src, page, X, errors, file, t: [], q: [] })
}
if (o.info) for (const p of P) await p.X(`paceRun(44)`), console.log(p.src, await p.X(`(()=>{const i=lab.view.gl.info,R=i.autoReset;i.autoReset=false;i.reset();lab.view.draw(lab.game.time,.5,1/60,lab);const r=JSON.stringify({calls:i.render.calls,tris:i.render.triangles,rows:lab.view.actors.bones?.rows,pages:lab.view.actors.pages?.length,units:lab.game.units.length,q:lab.view.quality});i.autoReset=R;return r})()`))
// poses=1: every call of knMove by the clock, both folders in turns
if (o.poses) {
  for (const p of P) await p.X(`(()=>{const was=knMove;window.poseTable={};window.poseOn=false;knMove=function(d,action,t,dist,s,brace,charge,hit,f){if(!window.poseOn||!f)return was.call(this,d,action,t,dist,s,brace,charge,hit,f);const a=performance.now(),r=was.call(this,d,action,t,dist,s,brace,charge,hit,f),e=performance.now()-a,k=(d.spec?'rider ':'foot ')+(d.last!==t?'left out':(f.attack??-1)>=0?'strikes':f.locomotion>.3?'walks':action==='attack'?'waits to strike':'stands'),q=window.poseTable[k]??=[0,0];q[0]++,q[1]+=e;return r};return 1})()`), await p.X('paceRun(66)')
  let F = 0; const S = [0, 0], turns = +(o.turns || 40), sum = [0, 0]
  for (let b = 0; b < turns; b++) { F += 33; for (const k of b % 2 ? [1, 0] : [0, 1]) await P[k].page.evaluate(() => { window.poseOn = true }), S[k] += mean(JSON.parse(await P[k].X('paceRun(33)')).q) / turns, await P[k].page.evaluate(() => { window.poseOn = false }) }
  const T = []; for (const p of P) T.push(await p.page.evaluate(() => window.poseTable))
  console.log(`script ${S.map((x) => x.toFixed(2)).join(' against ')} ms a picture`)
  for (const k of [...new Set(T.flatMap((t) => Object.keys(t)))].sort((a, b) => (T[0][b]?.[1] || 0) - (T[0][a]?.[1] || 0))) { const a = T[0][k] || [0, 0], c = T[1][k] || [0, 0], each = (v) => v[0] ? v[1] / v[0] * 1000 : NaN, show = (n) => (Number.isFinite(n) ? n.toFixed(2) : '-').padStart(6); sum[0] += a[1] / F, sum[1] += c[1] / F; console.log('  ' + k.padEnd(24), `men ${(a[0] / F).toFixed(1).padStart(6)} ${(c[0] / F).toFixed(1).padStart(6)}   microseconds each ${show(each(a))} ${show(each(c))}   A / B ${show(each(a) / each(c))}`) }
  console.log(`  all poses ${sum.map((x) => x.toFixed(3)).join(' against ')} ms a picture, A / B ${(sum[0] / sum[1]).toFixed(3)}`)
  await browser.close(); for (const p of P) fs.rmSync(p.file, { force: true }); process.exit(0)
}
// prof=1: where the script time goes, function by function (ms per frame, own time), both folders side by side
if (o.prof) {
  const own = P.map(() => new Map()), spent = P.map(() => []), clock = []
  for (const p of P) { const c = await p.page.context().newCDPSession(p.page); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 200 }); clock.push(c); await p.X(`paceRun(44)`) }
  // In turns, and each function by the calmer half of its turns
  const turns = +(o.turns || 14), all = P.map(() => [])
  for (let b = 0; b < turns; b++) for (const k of b % 2 ? [1, 0] : [0, 1]) {
    const c = clock[k]; await c.send('Profiler.start'); await P[k].X(`paceRun(33)`); const { profile } = await c.send('Profiler.stop'), t = new Map(), name = new Map(profile.nodes.map((n) => [n.id, n.callFrame.functionName || '(nameless ' + n.callFrame.lineNumber + ')']))
    profile.samples.forEach((id, i) => t.set(name.get(id), (t.get(name.get(id)) || 0) + profile.timeDeltas[i] / 1000 / 33)); all[k].push(t)
  }
  all.forEach((list, k) => { for (const n of new Set(list.flatMap((t) => [...t.keys()]))) { const v = list.map((t) => t.get(n) || 0).sort((x, y) => x - y).slice(0, Math.ceil(turns * 0.6)); own[k].set(n, v.reduce((x, y) => x + y, 0) / v.length) } })
  const keys = [...new Set(own.flatMap((t) => [...t.keys()]))].sort((x, y) => Math.max(...own.map((t) => t.get(y) || 0)) - Math.max(...own.map((t) => t.get(x) || 0)))
  const idle = /^\((idle|program)\)$|^readPixels$/; console.log('script, all functions'.padEnd(28), ...own.map((t) => [...t].filter(([k]) => !idle.test(k)).reduce((x, [, v]) => x + v, 0).toFixed(3).padStart(8)))
  for (const k of keys.slice(0, +(o.top || 32))) console.log(k.padEnd(28), ...own.map((t) => (t.get(k) || 0).toFixed(3).padStart(8)))
  await browser.close(); for (const p of P) fs.rmSync(p.file, { force: true }); process.exit(0)
}
const run = async (p, keep) => { const r = JSON.parse(await p.X(`paceRun(44)`)); keep && (p.t.push(r.t), p.q.push(r.q)) }
for (const p of P) await run(p), await run(p)
for (let b = 0; b < +o.blocks; b++) for (const i of b % 2 ? [1, 0] : [0, 1]) await run(P[i], true)
const rat = (k, f) => P[0][k].map((t, b) => f(t) / f(P[1][k][b])).sort((x, y) => x - y), a = rat('t', med), c = rat('q', med), at = (l, s) => l[Math.floor(l.length * s)]
for (const p of P) console.log(p.src.padEnd(16), 'frame median', med(p.t.flat()).toFixed(2), 'mean', mean(p.t.flat()).toFixed(2), 'script', med(p.q.flat()).toFixed(2), 'ms; errors', p.errors.length, p.errors.slice(0, 2).join(' '))
console.log(`${o.act} ${n} men, span ${o.span}: A / B frame ${med(a).toFixed(3)} (quartiles ${at(a, .25).toFixed(3)} ${at(a, .75).toFixed(3)}, means ${(mean(P[0].t.flat()) / mean(P[1].t.flat())).toFixed(3)}), script ${med(c).toFixed(3)}`)
await browser.close(); for (const p of P) fs.rmSync(p.file, { force: true })
