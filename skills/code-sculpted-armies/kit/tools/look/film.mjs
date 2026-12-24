// A real battle, filmed: the simulation runs, the game draws sixty pictures a second, twelve of them go on contact sheets.
// node tools/look/film.mjs TAG [REALM] [FOE] [option=value ...]
//   span=5,8,13    how close (a new film for each)          from=5 secs=4   seconds of fight before the film, its length
//   n=44           men on each side                          fps=12          pictures kept for each second
//   a=kind,kind b=kind,kind   who fights (default: a mixed army)              files=11 gap=0.95 room=4.4   how they stand
//   at=0,0         middle of the picture, right and down from the middle of the field, in tiles
//   act=attack|move|march|stand     what they are told: move is through each other, march is all the same way               turn=0 pitch=0.765 angle=0.53   the camera
//   big=1          one large picture for each moment instead of sheets        src=DIR       near=1/0 force fine or far figures
//   follow=KIND or KIND:3 the camera stays with this man (the third of his kind) and with his body; best with cols=8 rows=5 w=300 h=300 span=1.9
//   mp4=1          a film as well, h264, at fps=30 or whatever fps says
//   probe=CODE     run this inside the game after the film and print what it gives
import path from 'node:path'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const words = process.argv.slice(2).filter((a) => !/^\w+=/.test(a)), o = Object.fromEntries(process.argv.slice(2).filter((a) => /^\w+=/.test(a)).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)]))
const [tag = 'film', realm = 'vale', foe = realm === 'fjord' ? 'vale' : 'fjord'] = words, all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], A = all.indexOf(realm), B = all.indexOf(foe)
const n = +(o.n || 44), fps = +(o.fps || 12), secs = +(o.secs || 4), from = +(o.from || 5), files = +(o.files || 11), gap = +(o.gap || 0.95), room = +(o.room || 4.4), [ar, ad] = (o.at || '0,0').split(',').map(Number), W = +(o.w || (o.big ? 1600 : 600)), H = +(o.h || (o.big ? 1000 : 430)), cols = +(o.cols || 4), rows = +(o.rows || 3), [who, nth = 0] = (o.follow || '').split(':')
const s = await studio({ out: `out/look/film${process.pid}.html`, src: o.src || 'src', width: W, height: H }), out = path.resolve(root, 'shots/look/film'); fs.mkdirSync(out, { recursive: true })
const role = (r) => s.X(`JSON.stringify([...Ht['${r}'].roster].map(k=>[k,gwRole(k)]))`).then(JSON.parse), army = async (r, want) => {
  if (want) return want.split(',')
  const q = await role(r), pick = (x) => q.filter((e) => e[1] === x).map((e) => e[0]), f = pick('foot').slice(1), p = pick('spear'), b = pick('bow'), h = pick('horse'), x = pick('shock')
  return Array.from({ length: n }, (_, i) => i < n * 0.32 ? f[i % f.length] : i < n * 0.5 ? p[i % p.length] : i < n * 0.6 ? x[i % x.length] : i < n * 0.85 ? b[i % b.length] : h[i % h.length])
}
for (const span of (o.span || '5').split(',').map(Number)) {
  await s.scene({ map: 'river', realms: all, time: 20 })
  const L = [], one = await army(realm, o.a), two = await army(foe, o.b), side = (list, team, k) => { for (let i = 0; i < n; i++) L.push({ team, kind: list[i % list.length], r: k * (room / 2 + Math.floor(i / files) * gap * 1.15), d: (i % files - (files - 1) / 2) * gap, v: i % 4, a: k < 0 ? 2.1 : -1.04, rank: i % 9 === 0 ? 2 : i % 5 === 0 ? 1 : 0 }) }
  side(one, A, -1), side(two, B, 1); await s.put(L)
  if ((o.act || 'attack') === 'attack') await s.X(`(()=>{const g=lab.game,a=g.units.filter(u=>u.team===${A}),b=g.units.filter(u=>u.team===${B});for(const [m,n] of [[a,b],[b,a]])m.forEach((u,i)=>g.command(u,'attack',n[i%n.length]));return 1})()`)
  if (o.act === 'march') await s.X(`(()=>{const g=lab.game;for(const t of [${A},${B}])g.formation(g.units.filter(u=>u.team===t),{x:C.x+(t===${A}?9:17)*Math.cos(.53),z:C.z-(t===${A}?9:17)*Math.sin(.53)},'move',true,{shape:'line'});return 1})()`)
  if (o.act === 'move') await s.X(`(()=>{const g=lab.game;for(const t of [${A},${B}])g.formation(g.units.filter(u=>u.team===t),{x:C.x+(t===${A}?9:-9)*Math.cos(.53),z:C.z-(t===${A}?9:-9)*Math.sin(.53)},'move',true,{shape:'line'});return 1})()`)
  // The game keeps its camera high and at a distance. This one may go closer.
  if (span < 4) await s.X(`(()=>{tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=.1,e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};return 1})()`)
  await s.X(`(()=>{lab.loop=()=>{};window.filmT={acc:0};
    window.filmX=(k,sp,quiet)=>{const g=lab.game,v=lab.view,a=${o.angle || 0.53}+${o.turn || 0}*Math.PI/180;
      if('${who}'&&!filmT.man)filmT.man=g.units.filter(u=>u.kind==='${who}')[${+nth}]?.id;
      const M=filmT.man&&(v.models.get(filmT.man)?.position||[...(v.remains?.entries||[])].find(e=>e[0]===filmT.man)?.[1].actor.position||g.units.find(u=>u.id===filmT.man));if(M)filmT.at={x:M.x,z:M.z};
      Object.assign(v.view,filmT.at?{...filmT.at,span:sp,pitch:${o.pitch || 0.765},angle:a}:{x:C.x+${ar}*Math.cos(.53)+${ad}*Math.sin(.53),z:C.z-${ar}*Math.sin(.53)+${ad}*Math.cos(.53),span:sp,pitch:${o.pitch || 0.765},angle:a});v.syncCamera();
      for(let i=0;i<k;i++){filmT.acc+=1/60;while(filmT.acc>=.1-1e-9){g.step();g.events.length=0;g.visible.fill(1);filmT.acc-=.1}if(!quiet)v.draw(g.time+filmT.acc,Math.max(0,filmT.acc/.1),1/60,lab)}};
    ${o.near ? `knNearForce=${o.near === '1'};` : ''}return 1})()`)
  // The approach is played without pictures but for the last second
  await s.X(`(()=>{filmX(${Math.round(Math.max(0, from - 1) * 60)},${span},true);filmX(60,${span});for(const p of knPieces.values())p.near||knCut(p,true);filmX(1,${span});return 1})()`)
  const shots = [], total = Math.round(secs * fps)
  for (let f = 0; f < total; f++) {
    // The picture is taken in the same breath: the canvas is empty afterwards
    shots.push((await s.X(`(()=>{filmX(${Math.round(60 / fps)},${span});return lab.view.gl.domElement.toDataURL('image/jpeg',.93)})()`)).slice(23))
  }
  if (o.mp4) { const f = path.join(out, `${tag}-${span}.mp4`), q = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'mjpeg', '-framerate', String(fps), '-i', '-', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-r', '30', '-movflags', '+faststart', f], { input: Buffer.concat(shots.map((q) => Buffer.from(q, 'base64'))) }); console.log(q.status ? String(q.stderr) : f) }
  if (o.probe) console.log(span, await s.X(o.probe))
  if (o.big) { for (const [i, q] of shots.entries()) { const f = path.join(out, `${tag}-${span}-${String(i).padStart(2, '0')}.jpg`); fs.writeFileSync(f, Buffer.from(q, 'base64')); console.log(f) } continue }
  const sheet = await s.page.context().newPage(); await sheet.setViewportSize({ width: W * cols, height: H * rows })
  for (let i = 0; i < (o.mp4 ? cols * rows : total); i += cols * rows) {
    await sheet.setContent(`<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(${cols},${W}px)">${shots.slice(i, i + cols * rows).map((q, k) => `<div style="position:relative;height:${H}px;outline:1px solid #000"><img style="display:block" src="data:image/jpeg;base64,${q}"><b style="position:absolute;left:8px;top:4px;color:#fff;font:700 18px Segoe UI;text-shadow:0 0 4px #000">${i + k}</b></div>`).join('')}</body>`)
    await sheet.waitForFunction(() => [...document.images].every((q) => q.complete)); const f = path.join(out, `${tag}-${span}-${i / (cols * rows)}.jpg`); await sheet.screenshot({ path: f, type: 'jpeg', quality: 88 }); console.log(f)
  }
  await sheet.close()
}
console.log('errors', s.errors.length, s.errors.slice(0, 3).join('\n').slice(0, 1200)); await s.close(); fs.rmSync(path.resolve(root, `out/look/film${process.pid}.html`), { force: true })
