// The same men at the same moment in two or more versions, side by side or one after the other, to see whether a change can be seen.
// node tools/look/twins.mjs OUT.png js1 js2 [js3] [span=13] [realm=vale] [kinds=a,b,c] [act=idle] [zoom=2] [crop=600x340] [src=src] [turn=0]
// js: code run before that version is drawn, for example knNearForce=2   Each version is one row; the last row shows where the first two differ.
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const arg = process.argv.slice(2), opts = arg.filter((a) => /^(span|realm|kinds|act|zoom|crop|src|turn|gap|w|h)=/.test(a)), o = { span: 13, realm: 'vale', kinds: '', act: 'idle', zoom: 2, crop: '900x320', src: 'src', turn: 0, gap: 1, w: 1920, h: 1080, ...Object.fromEntries(opts.map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, [out, ...js] = arg.filter((a) => !opts.includes(a))
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], s = await studio({ src: o.src, out: `out/look/twins${process.pid}.html`, width: +o.w, height: +o.h }), [cw, ch] = o.crop.split('x').map(Number)
await s.scene({ map: 'river', realms: all, time: 20 })
const big = (k) => /scout|rider|lancer|knight|cataph|serg|gend|conq|horse|drag|sunl|camel|wind|huss|outr|eleph|Eleph|pala|marsh/.test(k), roster = o.kinds ? o.kinds.split(',') : JSON.parse(await s.X(`JSON.stringify([...Ht['${o.realm}'].roster].slice(0,12))`))
let x = 0; const L = roster.map((k, i) => { const w = (big(k) ? 1.5 : 0.9) * o.gap, q = { team: all.indexOf(o.realm), kind: k, r: x + w / 2, d: 0, v: i % 4, a: 0.53 + o.turn * Math.PI / 180, act: o.act, rank: 0 }; x += w; return q }); L.forEach((q) => q.r -= x / 2)
await s.put(L); await s.X(`(()=>{const v=lab.view.view;v.x=C.x-Math.sin(.53)*.65;v.z=C.z-Math.cos(.53)*.65;v.span=${o.span};lab.view.syncCamera();lab.loop=()=>{};return 1})()`)
const pics = []
for (const j of js) pics.push(await s.X(`(()=>{${j};const v=lab.view;v.actors.age=(v.actors.age||0)+1;for(let i=0;i<40;i++){knSpent=-1e9;v.draw(20,1,0,lab)};v.draw(20,1,0,lab);const c=document.createElement('canvas'),e=v.gl.domElement,k=e.width/${o.w},w=${cw}/${o.zoom},h=${ch}/${o.zoom};c.width=${cw}*k;c.height=${ch}*k;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(e,(${o.w}-w)/2*k,(${o.h}-h)/2*k,w*k,h*k,0,0,c.width,c.height);return c.toDataURL()})()`))
const page = await s.page.context().newPage(); await page.setViewportSize({ width: cw, height: ch * (js.length + (js.length > 1 ? 1 : 0)) })
await page.setContent(`<body style="margin:0;background:#000">${pics.map((p, i) => `<div style="position:relative;height:${ch}px"><img src="${p}" style="display:block;width:${cw}px;image-rendering:pixelated"><b style="position:absolute;left:6px;top:4px;color:#fff;font:14px Segoe UI;text-shadow:0 0 3px #000">${js[i].replace(/</g, '&lt;').slice(0, 80)}</b></div>`).join('')}${pics.length > 1 ? `<div style="position:relative;height:${ch}px;filter:brightness(3)"><img src="${pics[0]}" style="position:absolute;width:${cw}px"><img src="${pics[1]}" style="position:absolute;width:${cw}px;mix-blend-mode:difference"></div>` : ''}</body>`)
await page.waitForFunction(() => [...document.images].every((q) => q.complete)); const f = path.resolve(root, out); fs.mkdirSync(path.dirname(f), { recursive: true }); await page.screenshot({ path: f })
console.log(f, 'errors', s.errors.length, s.errors.slice(0, 2).join('\n').slice(0, 800)); await s.close(); fs.rmSync(path.resolve(root, `out/look/twins${process.pid}.html`), { force: true })
