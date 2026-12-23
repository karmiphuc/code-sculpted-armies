// A film through the zoom: does anybody see the levels change? node tools/look/zoom.mjs OUT.jpg [from=17] [to=8] [n=12] [realm=vale] [act=stand] [src=src] [w=640] [h=360]
// One moment stands still (time does not move) while the camera comes closer, so every difference between two pictures is the zoom or a level.
// Prints for each step how much two neighbouring pictures differ when the second is scaled to the first: a jump stands out.
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const arg = process.argv.slice(2), o = { from: 17, to: 8, n: 12, steps: 90, realm: 'vale', act: 'idle', src: 'src', w: 640, h: 360, js: '', ...Object.fromEntries(arg.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, out = arg.find((a) => !/^\w+=/.test(a)) || 'shots/look/tmp/zoom.jpg'
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], s = await studio({ src: o.src, out: `out/look/zoom${process.pid}.html`, width: 1600, height: 900 })
await s.scene({ map: 'river', realms: all, time: 20 })
const roster = JSON.parse(await s.X(`JSON.stringify([...Ht['${o.realm}'].roster].filter(k=>!J4.has(k)&&k!=='villager'))`)), L = []
for (let i = 0; i < 77; i++) L.push({ team: all.indexOf(o.realm), kind: roster[i % roster.length], r: (i % 11 - 5) * 1.15, d: (Math.floor(i / 11) - 3) * 1.35, v: i % 4, a: 0.53 + (i % 3 - 1) * 0.5, act: o.act })
await s.put(L)
await s.X(`(()=>{lab.loop=()=>{};${o.js};window.Z=(sp)=>{const v=lab.view;Object.assign(v.view,{x:C.x,z:C.z,span:sp});v.syncCamera();for(let i=0;i<2;i++){knSpent=-1e9;v.draw(20,1,0,lab)}return v.gl.domElement};
  window.T=document.createElement('canvas');T.width=480;T.height=270;window.was=null;
  // The part of the picture that both spans show, in the size of the smaller one
  window.step=(a,b)=>{const g=T.getContext('2d',{willReadFrequently:true}),take=(e,k)=>{const w=e.width*k,h=e.height*k;g.drawImage(e,(e.width-w)/2,(e.height-h)/2,w,h,0,0,480,270);return g.getImageData(0,0,480,270).data};const p=take(Z(a),b/a*.999),q=take(Z(b),.999);let d=0;for(let i=0;i<p.length;i+=4)d+=Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2]);const c=[0,0,0,0];for(const u of lab.game.units){const l=l0.get(lab.view.models.get(u.id))?.level;c[l]++}return JSON.stringify([d/(480*270*3),...c])};
  for(let i=0;i<30;i++)Z(${o.from});return 1})()`)
const k = (i) => o.from * (o.to / o.from) ** (i / o.steps), rows = []
for (let i = 0; i < +o.steps; i++) rows.push([k(i + 1), ...JSON.parse(await s.X(`step(${k(i)},${k(i + 1)})`))])
const med = [...rows].map((r) => r[1]).sort((a, b) => a - b)[rows.length >> 1]
for (let i = 0; i < rows.length; i += 6) { const g = rows.slice(i, i + 6), top = g.reduce((a, b) => b[1] > a[1] ? b : a); console.log('span', g[0][0].toFixed(1), 'largest step', top[1].toFixed(2), 'x' + (top[1] / med).toFixed(2), ' far/play/middle/close', top[2], top[3], top[5], top[4]) }
const pics = []; for (let i = 0; i < +o.n; i++) pics.push([o.from * (o.to / o.from) ** (i / (o.n - 1)), await s.X(`Z(${o.from * (o.to / o.from) ** (i / (o.n - 1))}).toDataURL('image/jpeg',.94)`)])
const cols = 4, page = await s.page.context().newPage(); await page.setViewportSize({ width: +o.w * cols, height: +o.h * Math.ceil(o.n / cols) })
await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${o.w}px)">${pics.map(([q, p]) => `<div style="position:relative"><img src="${p}" style="display:block;width:${o.w}px;height:${o.h}px;object-fit:cover"><b style="position:absolute;left:6px;top:4px;color:#fff;font:15px Segoe UI;text-shadow:0 0 3px #000">${(+q).toFixed(1)}</b></div>`).join('')}</body>`)
await page.waitForFunction(() => [...document.images].every((q) => q.complete)); const f = path.resolve(root, out); fs.mkdirSync(path.dirname(f), { recursive: true }); await page.screenshot({ path: f, ...(f.endsWith('.jpg') ? { type: 'jpeg', quality: 90 } : {}) })
console.log(f, 'errors', s.errors.length, s.errors.slice(0, 2).join('\n').slice(0, 500)); await s.close(); fs.rmSync(path.resolve(root, `out/look/zoom${process.pid}.html`), { force: true })
