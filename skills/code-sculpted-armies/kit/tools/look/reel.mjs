// A film of soldiers in movement, side by side, in real Chrome: real speed, then a quarter of it. Two sources: before above, after below.
// node tools/look/reel.mjs TAG REALM:KIND:ACT[:TURN[:SEED]] [more ...] [option=value ...]
//   ACT    any movement of play.mjs: walk jog run carry stand1 ready fight (three blows) start stop turn shift1 alarm calm attack1 shoot hit fall1 ... walk@1.5 sets the speed in tiles a second
//   TURN   0 he faces the viewer, 90 his right side goes to the left edge, 180 his back. Default 62
//   against=DIR  the older source, shown above       src=DIR  the newer one (src)
//   secs=3 real speed    slow=4 seconds of the quarter speed    cell=240x330    pitch=0.28 (0.765 is the game's camera)    span=1.5 height of a cell in tiles   up=0.62
//   again=1 what ends (fight, hit, falls) is played again after a rest of 0.6 s      crf=20 a higher number makes a smaller file
//   cols=5 men in one row of the film (more go on the next)      sheet=10 pictures of each man on the contact sheet
// Writes shots/look/reel/TAG.mp4 (30 pictures a second) and TAG.jpg, one row for each man: his movement from left to right, before above after.
// What grows more than a step in front of him is cut away.
// Every man walks over real grass and the camera goes with him, so a foot that slides is seen. The poses are played first at 120 a second.
import path from 'node:path'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
import { playSource } from './play.mjs'
const args = process.argv.slice(2), o = Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), [tag = 'reel', ...words] = args.filter((a) => !/^\w+=/.test(a))
const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], men = words.map((w) => { const [realm, kind, act = 'walk', turn = 62, seed = 7] = w.split(':'); return { realm, kind, act, turn: +turn, seed: +seed } })
if (!men.length) { console.log('node tools/look/reel.mjs TAG vale:swordsman:walk vale:swordsman:jog [against=out/motion-start-src]'); process.exit(1) }
const [cw, ch] = (o.cell || '240x330').split('x').map(Number), secs = +(o.secs || 3), slow = +(o.slow ?? 4), pitch = +(o.pitch || 0.28), span = +(o.span || 1.5), up = +(o.up ?? 0.62), cols = Math.min(men.length, +(o.cols || 5)), rows = Math.ceil(men.length / cols), show = +(o.sheet || 10), srcs = [...(o.against ? [o.against] : []), o.src || 'src'], dir = path.resolve(root, 'shots/look/reel'), tmp = path.resolve(root, 'out/look'), strips = [], t0 = Date.now()
fs.mkdirSync(dir, { recursive: true }), fs.mkdirSync(tmp, { recursive: true })
for (const [n, src] of srcs.entries()) {
  const s = await studio({ out: `out/look/reel${process.pid}.html`, src, width: cw, height: ch }), last = n === srcs.length - 1
  try {
    await s.scene({ map: 'river', realms: all, time: 20 }), await s.X(playSource)
    await s.X(`(()=>{const move=knMove,heed=knHeed,fall=knFall;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knFall=(d,...a)=>d.gaFixed?void 0:fall(d,...a);knNearForce=${pitch < 0.7 ? 'true' : 'null'};knRoom=()=>null;
      tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=60-${Math.max(0.9, 0.2 / Math.sin(pitch)).toFixed(2)},e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};return 1})()`)
    await s.put(men.map((m, i) => ({ team: all.indexOf(m.realm), kind: m.kind, r: (i % 8 - 3.5) * 3.2, d: (i >> 3) * 9 - 2, v: m.seed & 3, a: 0.53 + m.turn * Math.PI / 180 })))
    await s.cam({ span: 30, pitch: 0.765 }), await s.page.waitForFunction((n) => window.X('lab.game.units.filter(u=>{const T=lab.view.models.get(u.id);return T&&l0.get(T)}).length') === n, men.length, { timeout: 30000 }), await s.X('(()=>{lab.loop=()=>{};return 1})()')
    // Every man plays his movement once; what goes round goes on from the end to the start
    const long = JSON.parse(await s.X(`((men)=>{const g=lab.game,V=lab.view;window.reel=g.units.map((u,i)=>{const T=V.models.get(u.id),c=l0.get(T).c,m=men[i],loop=/^(walk|jog|run|carry|trot|gallop|charge|work|rideshoot|shoot|ready|brace|attack)/.test(m.act);
      let gone=0,all=0;knRig(T,c,m.seed);knGa.play(T,m.act,4,()=>{},(dt)=>{all+=dt});knRig(T,c,m.seed);const D=l0.get(T),N=Math.max(4,Math.round(all*120)),rec={u,T,m,loop,B:[],shot:[],way:[],turn:[]};
      try{knGa.play(T,m.act,N,(k)=>{rec.B.push(Float32Array.from(D.B)),rec.shot.push(D.shot),rec.way.push(gone),rec.turn.push(Math.atan2(D.sinA,D.cosA));if(rec.B.length>${Math.ceil(Math.max(secs, slow / 4) * 120) + 2}&&!loop)throw 'enough'},(dt,go)=>{gone+=go})}catch(e){if(e!=='enough')throw e}
      rec.gone=gone,rec.d=D,D.gaFixed=true,rec.x=u.x,rec.z=u.z,rec.a=u.angle;for(const q of D.pieces)q.piece.near||knCut(q.piece,${pitch < 0.7});return rec});
      window.reelAt=(r,f)=>{const n=r.B.length,k=r.loop?Math.floor(f/n):0,i=r.loop?f%n:Math.min(${o.again ? 'f%(n+72)' : 'f'},n-1),way=r.way[i]+k*r.gone,u=r.u,mid=${secs / 2}*(r.gone/n*120);r.d.B.set(r.B[i]);r.d.shot=r.shot[i];u.angle=r.a+r.turn[i];r.T.rotation.y=u.angle;u.x=u.px=r.x+Math.sin(r.a)*(way-mid),u.z=u.pz=r.z+Math.cos(r.a)*(way-mid)};
      // One man in the middle of a small picture
      window.reelOne=(r,t)=>{const v=lab.view,u=r.u,y=v.elevation({x:u.x,z:u.z});Object.assign(v.view,{x:u.x,z:u.z,lift:${up}+y,span:${span},pitch:${pitch},angle:.53});v.syncCamera();v.draw(20+t,1,1/60,lab)};
      const c=document.createElement('canvas');c.width=${cw * cols},c.height=${ch * rows};window.reelC=c.getContext('2d');
      window.reelFrame=(f,t,word)=>{reel.forEach((r,i)=>reelAt(r,f));reel.forEach((r,i)=>{const x=i%${cols}*${cw},y=(i/${cols}|0)*${ch},C=reelC;reelOne(r,t);C.drawImage(lab.view.gl.domElement,x,y,${cw},${ch});C.font='600 14px Segoe UI';C.fillStyle='#fff';C.shadowColor='#000';C.shadowBlur=4;C.fillText(r.m.kind+' '+r.m.act,x+8,y+18);i||C.fillText(word,x+8,y+${ch}-10);C.shadowBlur=0});return reelC.canvas.toDataURL('image/jpeg',.92).slice(23)};
      return JSON.stringify(reel.map(r=>[r.B.length/120,r.gone]))})(${JSON.stringify(men)})`))
    const file = path.join(tmp, `reel${process.pid}-${n}.mjpeg`), out = fs.openSync(file, 'w'), name = srcs.length > 1 ? (last ? 'after' : 'before') : ''
    for (let f = 0; f < Math.round(secs * 30); f++) fs.writeSync(out, Buffer.from(await s.X(`reelFrame(${f * 4},${f / 30},'${name}')`), 'base64'))
    for (let f = 0; f < Math.round(slow * 30); f++) fs.writeSync(out, Buffer.from(await s.X(`reelFrame(${f},${f / 120},'${name} quarter speed')`), 'base64'))
    fs.closeSync(out)
    // The contact sheet: one stride, or the whole of a movement that ends, in equal steps
    for (let i = 0; i < men.length; i++) (strips[i] ||= []).push(await s.X(`(()=>{const r=reel[${i}],n=r.B.length,w=${Math.round(cw * 0.72)},h=${Math.round(ch * 0.72)},c=document.createElement('canvas'),C=c.getContext('2d');c.width=w*${show},c.height=h;for(let k=0;k<${show};k++){reelAt(r,Math.floor(n*k/${show}));reelOne(r,k*.05);C.drawImage(lab.view.gl.domElement,k*w,0,w,h)}C.font='600 15px Segoe UI';C.fillStyle='#fff';C.shadowColor='#000';C.shadowBlur=4;C.fillText('${men[i].realm} ${men[i].kind} ${men[i].act} ${name}',8,18);return c.toDataURL('image/jpeg',.92)})()`))
    console.log(src, long.map(([t, g], i) => `${men[i].kind} ${men[i].act} ${t.toFixed(2)} s ${g.toFixed(2)} tiles`).join(', '), s.errors.length ? 'ERRORS ' + s.errors.slice(0, 2) : '')
    if (last) {
      const sheet = await s.page.context().newPage(), W = Math.round(cw * 0.72) * show, h = Math.round(ch * 0.72)
      const flat = strips.flat(), side = Math.max(1, Math.min(flat.length, Math.floor(1800 / W))), wide = srcs.length > 1 && side > 1 ? side >> 1 << 1 : side // short strips go side by side, before left of after
      await sheet.setViewportSize({ width: W * wide, height: h * Math.ceil(flat.length / wide) }), await sheet.setContent(`<body style="margin:0;background:#111;display:flex;flex-wrap:wrap;align-content:flex-start">${flat.map((q) => `<img style="display:block;width:${W}px;height:${h}px" src="${q}">`).join('')}`)
      await sheet.waitForFunction(() => [...document.images].every((i) => i.complete)), await sheet.screenshot({ path: path.join(dir, tag + '.jpg'), type: 'jpeg', quality: 86 }), await sheet.close()
    }
  } finally { await s.close(), fs.rmSync(path.resolve(root, `out/look/reel${process.pid}.html`), { force: true }) }
}
const files = srcs.map((_, n) => path.join(tmp, `reel${process.pid}-${n}.mjpeg`)), W = cw * cols, fit = `scale=${Math.min(1280, W) >> 1 << 1}:-2:flags=lanczos:out_range=tv,format=yuv420p`
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap((f) => ['-f', 'mjpeg', '-framerate', '30', '-i', f]), '-filter_complex', srcs.length > 1 ? `[0:v][1:v]vstack,${fit}[v]` : `[0:v]${fit}[v]`, '-map', '[v]', '-c:v', 'libx264', '-crf', o.crf || '20', '-preset', 'veryfast', '-r', '30', '-movflags', '+faststart', path.join(dir, tag + '.mp4')], { encoding: 'utf8' })
for (const f of files) fs.rmSync(f, { force: true })
if (r.status) { console.error(r.stderr || r.error); process.exit(1) }
console.log(path.join(dir, tag + '.mp4'), '\n' + path.join(dir, tag + '.jpg'), `\n${((Date.now() - t0) / 1000).toFixed(0)} s`)
