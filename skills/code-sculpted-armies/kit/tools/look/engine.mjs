// Engines from near: node tools/look/engine.mjs OUT.png kinds=ram,siegeTower realms=vale,dune [span=6] [turns=35,125,215,305] [act=idle] [phase=0] [v=0] [w=560] [h=460] [src=src] [fall=1: the wreck, at phase 0 to 1] [zoom=1: the middle of a picture that many times larger, for the camera has a nearest distance]
// One row for each kind and realm, one picture for each side. phase: where in the blow (0 to 1) the engine stands when act=attack.
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const arg = process.argv.slice(2), o = { kinds: 'ram,siegeTower', realms: 'vale', span: 6, turns: '35,125,215,305', act: 'idle', phase: 0, v: 0, w: 560, h: 460, src: 'src', up: 0.75, zoom: 1, fall: 0, each: '', js: '', pitch: .765, ...Object.fromEntries(arg.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, out = arg.find((a) => !/^\w+=/.test(a)) || 'shots/look/tmp/engine.png'
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], s = await studio({ src: o.src, out: `out/look/engine${process.pid}.html`, width: Math.round(o.w * o.zoom), height: Math.round(o.h * o.zoom) }), turns = o.turns.split(','), pics = []
await s.scene({ map: 'river', realms: all, time: 20 })
if (o.js) await s.X(`(()=>{${o.js};return 1})()`)
for (const kind of o.kinds.split(',')) for (const realm of o.realms.split(',')) for (const [turn, phase] of turns.flatMap((t) => String(o.phase).split(',').map((p) => [t, +p]))) {
  await s.put([{ team: all.indexOf(realm), kind, r: 0, d: 0, v: +o.v, a: 0.53 + turn * Math.PI / 180, act: o.act }])
  pics.push([`${realm} ${kind} ${turn}${o.act === 'attack' ? ' blow ' + phase : +o.fall ? ' fall ' + phase : ''}`, await s.X(`(()=>{lab.loop=()=>{};const v=lab.view,u=lab.game.units[0];lab.game.fallen.length=0;Object.assign(v.view,{x:C.x-Math.sin(.53)*${o.up},z:C.z-Math.cos(.53)*${o.up},span:${o.span},pitch:${o.pitch}});v.syncCamera();
    ${o.act === 'attack' ? `u.swing={at:20-${phase}*te[u.kind].interval,delay:ja(u.kind),spent:false,to:0};` : ''}for(let i=0;i<6;i++)v.draw(20,1,0,lab);${o.each}${+o.fall ? `const g=lab.game;g.fallen.length=0;v.draw(20,1,0,lab);g.ticks=200;g.destroy(u,1);g.step();g.visible.fill(1);g.explored.fill(1);v.draw(20,1,0,lab);const T=Rm(te[u.kind],u.variant);for(let i=0;i<=12;i++){g.fallen[0].at=20-${phase}*T*i/12;v.draw(20,1,0,lab)}` : ''}const e=v.gl.domElement,c=document.createElement('canvas');c.width=e.width/${o.zoom};c.height=e.height/${o.zoom};c.getContext('2d').drawImage(e,(c.width-e.width)/2,(c.height-e.height)/2);return c.toDataURL()})()`)])
}
const page = await s.page.context().newPage(), cols = turns.length * String(o.phase).split(',').length, rows = Math.ceil(pics.length / cols); await page.setViewportSize({ width: o.w * cols, height: o.h * rows })
await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${o.w}px)">${pics.map(([t, p]) => `<div style="position:relative"><img src="${p}" style="display:block;width:${o.w}px;height:${o.h}px"><b style="position:absolute;left:6px;top:4px;color:#fff;font:13px Segoe UI;text-shadow:0 0 3px #000">${t}</b></div>`).join('')}</body>`)
await page.waitForFunction(() => [...document.images].every((q) => q.complete)); const f = path.resolve(root, out); fs.mkdirSync(path.dirname(f), { recursive: true }); await page.screenshot({ path: f })
console.log(f, 'errors', s.errors.length, s.errors.slice(0, 2).join('\n').slice(0, 600)); await s.close(); fs.rmSync(path.resolve(root, `out/look/engine${process.pid}.html`), { force: true })
