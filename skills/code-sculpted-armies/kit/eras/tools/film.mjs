// The film of the riflemen, in real Chrome over real grass, real speed, with sound.
// node eras/tools/film.mjs TAG [scenes=near,game] [stills=1.2,7.3,...]   with stills: only a sheet of these moments (seconds of the plan), no film
// Before it draws, every check looks at the scenes (ready.mjs). One fault, and there is no picture. To look at a fault: anyway=1, which paints a red bar over every picture and calls the file FAULTY
// close=rfMortar stills=2,5 [sides=4] [span=1.1] [up=0.5] [pitch=0.3]: near pictures of a thing with its crew, or of one man (close=mortar2), from so many sides, without grass or houses before them; a row for every second
// from=8 secs=2 films only a part of a scene. Writes shots/eras/TAG.mp4 or TAG.jpg
import path from 'node:path'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { studio } from '../../tools/units/studio.mjs'
import { root } from '../../tools/core.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { placed, played } from './stage.mjs'
import { apart, faults } from './ready.mjs'
import { openGame } from '../../tools/look/gauge.mjs'
const [tag = 'gate0', ...more] = process.argv.slice(2), o = Object.fromEntries(more.map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), W = +(o.w0 || 2560), H = W * 9 / 16, FPS = +(o.fps || 60)
// What an event sounds like when it is more than one sound, or goes by another name
const HEARD = { snap: [[0, 'snap'], [0.05, 'dirt']], 'post slide': [[0, 'slide'], [0.62, 'post kneel']], 'post dive': [[0, 'post x'], [0.42, 'fall'], [0.45, 'slide']], 'post drop': [[0, 'post x'], [0.42, 'fall']], sheath: [[0, 'draw']], tubeoff: [[0, 'draw']], forty: [[0, 'launch']], mortar: [[0, 'launch'], [0.02, 'burst']], howitzer: [[0, 'burst'], [0.01, 'launch'], [0.05, 'burst']], take: [[0, 'grab']] }
const heard = ([t, e]) => (HEARD[e] || [[0, e]]).map(([d, n]) => [t + d, n])
const use = (o.scenes || 'near,game').split(','), stills = o.stills?.split(',').map(Number), dir = path.resolve(root, 'shots/eras'), tmp = path.resolve(root, 'out/look'); fs.mkdirSync(dir, { recursive: true }), fs.mkdirSync(tmp, { recursive: true })
{ const no = use.filter((n) => !scenes[n]); if (no.length) { console.error('There is no scene ' + no.join(', ')); process.exit(1) } }
// The seconds this film shows, of the longest of its scenes: the checks look at them all, and at the whole of every scene besides
const shown = use.map((n) => { const f = +(o.from ?? scenes[n].from ?? 0); return stills ? [Math.min(...stills), Math.max(...stills)] : [f, f + +(o.secs ?? scenes[n].secs)] }), span = `${Math.max(0, Math.min(...shown.map((q) => q[0])))}-${Math.max(...shown.map((q) => q[1]))}`
const bad = await faults(use.join(','), o.from || o.secs || stills ? span : null); if (bad.length) { console.log(bad.join('\n')); if (!o.anyway) { console.error(`\nREFUSED: ${use.join(', ')} ${use.length > 1 ? 'have' : 'has'} faults. Repair them; to look at them: anyway=1`); process.exit(2) } }
const src = bundle(), g = openGame(src), posts = JSON.parse(g.X('rfPosts()')), parts = [], marks = [], sheet = [], name_ = tag + (bad.length ? '-FAULTY' : ''); let at = 0, refused = false
for (const name of use) {
  let c = { ...scenes[name], ...(o.from ? { from: +o.from } : {}), ...(o.secs ? { secs: +o.secs } : {}) }, s = await studio({ out: `out/look/eras${process.pid}.html`, src, width: W, height: H })
  try {
    await s.X(`rfWarLight(),rfLand=${JSON.stringify(['oasis', 'caldera', 'fjord'].includes(o.map || c.map) ? o.map || c.map : '')},1`)
    await s.scene({ map: o.map || c.map || 'river', realms: ['vale', 'fjord'], time: 20 })
    await s.X('rfGrounded(lab.view),1')
    await s.X(`(()=>{const move=knMove,heed=knHeed;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knNearForce=${c.pitch < 0.7 ? 'true' : 'null'};knRoom=()=>null;
      tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=t.near||${c.near || (c.follow ? 58.6 : 1)},e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};return 1})()`)
    // No medieval banner over them
    await s.X('(()=>{const q=qtFlagEnd;qtFlagEnd=(...a)=>{q(...a);qtFlag.mesh&&(qtFlag.mesh.visible=false)};tmStandards=()=>{};return 1})()')
    c = placed(c, posts)
    // Actors of the game stand in for men, things and the covers men bring along; who stands where is worked out in eras/src/04zx-stage.js, and eras/src/05zz-reel.js draws it
    const covers = c.men.filter((m) => m[4]?.cover).length, count = c.men.length + c.props.length + covers
    await s.put([...c.men.map((m, i) => ({ team: m[4]?.team || 0, kind: 'militia', r: m[1], d: m[2], v: i })), ...c.props.map((q, i) => ({ team: 0, kind: 'militia', r: q[1], d: q[2], v: 80 + i })), ...Array.from({ length: covers }, (_, i) => ({ team: 0, kind: 'militia', r: i * 0.6, d: 0, v: 50 + i }))])
    await s.cam({ span: 30, pitch: 0.765 }), await s.page.waitForFunction((n) => window.X('lab.game.units.filter(u=>{const T=lab.view.models.get(u.id);return T&&l0.get(T)}).length') === n, count, { timeout: 30000 }), await s.X('(()=>{lab.loop=()=>{};return 1})()')
    c.js && await s.X(`(()=>{${c.js};return 1})()`); await s.X(`rfCast(${JSON.stringify(c)}),1`)
    const { heard: log, guns } = JSON.parse(await s.X(`(()=>{const c=${JSON.stringify(c)};window.reel=rfReel(lab,c,window.C,${JSON.stringify([W, H])});return JSON.stringify({heard:reel.heard,guns:reel.guns})})()`)); if (o.log) log.forEach((L, i) => console.log(i, L.filter((e) => /throw|burst|launch|hit|fall|post|die/.test(e[1])).map((e) => e[0].toFixed(2) + ' ' + e[1]).join('; ')))
    // Do the actors show what the checks have seen? Every joint of every man and every part of every thing, at 25 moments, and once more after a picture was drawn
    { const mine = JSON.parse(await s.X(`JSON.stringify(reel.print(${c.from || 0},${c.secs}))`)), S = played(g, c), theirs = g.X('rfPrint')(S, c.from || 0, c.secs); theirs.push(theirs[0]); const off = apart(mine, theirs)
      console.log(name, `film and checks differ by at most ${off.toFixed(3)} cm`); if (!(off <= 0.1)) { console.error(`REFUSED: ${name}: the film would show something else than the checks have looked at`); for (const f of parts) fs.rmSync(f, { force: true }); refused = true; break } }
    if (stills && o.close) { const n = +(o.sides || 4); for (const t of stills) for (let i = 0; i < n; i++) sheet.push(await s.X(`reel.frame(${t},0,${JSON.stringify({ on: o.close, with: 1, turn: i * 360 / n, span: +(o.span || 1.1), up: +(o.up || 0.5), pitch: +(o.pitch || 0.3) })})`)) }
    else if (stills) { for (const t of stills) sheet.push(await s.X(`${o.live ? `reel.live(${t})` : `reel.frame(${t},0)`}`)) }
    else {
      // Who fires what, how far away: for mix.mjs. With soundonly=1 nothing is drawn, only this list is written
      const file = path.join(tmp, `eras${process.pid}-${name}.mjpeg`), out = fs.openSync(file, 'w'), n = Math.round(c.secs * FPS)
      if (!o.soundonly) for (let f = 0; f < n; f++) fs.writeSync(out, Buffer.from(await s.X(`reel.frame(${(c.from || 0) + f / FPS},${1 / FPS})`), 'base64'))
      fs.closeSync(out), parts.push(file), log.forEach((L, i) => { for (const [t, e] of L.flatMap(heard)) t >= (c.from || 0) && t < (c.from || 0) + c.secs && marks.push([at + t - (c.from || 0), e, c.follow ? 1 : 0.45, c.follow ? 0 : (c.men[i][1]) / 4, { scene: name, man: i, ...guns[i], team: c.men[i][4]?.team || 0, span: c.span || 9, r: c.men[i][1], d: c.men[i][2] }]) }), at += n / FPS
    }
    console.log(name, await s.X('lab.view.gl.domElement.width+"x"+lab.view.gl.domElement.height+" ratio "+lab.view.gl.getPixelRatio()')); s.errors.length && console.log('ERRORS', s.errors.slice(0, 3))
    if (stills) { const p = await s.page.context().newPage(), cols = +(o.cols || (o.close && o.sides) || 4), w = +(o.w || 440), crop = +(o.crop || 0.62), h = Math.round(H * w / (W * crop)); await p.setViewportSize({ width: w * cols, height: h * Math.ceil(sheet.length / cols) }); await p.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;background:#111">${sheet.map((q, i) => `<div style="width:${w}px;height:${h}px;background:url(data:image/jpeg;base64,${q}) center/auto 100%;${bad.length ? 'box-sizing:border-box;border-top:14px solid #e00;' : ''}color:#fff;font:600 13px Segoe UI">&nbsp;${o.close ? `${stills[Math.floor(i / +(o.sides || 4)) % stills.length]} s, side ${i % +(o.sides || 4) + 1}` : stills[i % stills.length] + ' s'}</div>`).join('')}`), await p.waitForTimeout(500), await p.screenshot({ path: path.join(dir, name_ + '.jpg'), type: 'jpeg', quality: 88 }) }
  } finally { await s.close(), fs.rmSync(path.resolve(root, `out/look/eras${process.pid}.html`), { force: true }) }
}
if (refused) process.exit(2)
if (stills) { console.log(path.join(dir, name_ + '.jpg')); process.exit(0) }
fs.writeFileSync(path.join(dir, name_ + '.marks.json'), JSON.stringify({ secs: at, marks }))
if (o.soundonly) { for (const f of parts) fs.rmSync(f, { force: true }); console.log(path.join(dir, name_ + '.marks.json'), marks.length, 'sounds'); process.exit(0) }
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...parts.flatMap((f) => ['-f', 'mjpeg', '-framerate', String(FPS), '-i', f]), '-filter_complex', parts.map((_, i) => `[${i}:v]`).join('') + `concat=n=${parts.length}:v=1:a=0,${bad.length ? 'drawbox=x=0:y=0:w=iw:h=ih/40:color=red:t=fill,' : ''}scale=${W}:-2:out_range=tv,format=yuv420p[v]`, '-map', '[v]', '-c:v', 'libx264', '-crf', o.crf || '19', '-preset', 'slow', '-tune', 'film', '-movflags', '+faststart', path.join(dir, name_ + '.mp4')], { encoding: 'utf8' })
for (const f of parts) fs.rmSync(f, { force: true })
if (r.status) { console.error(r.stderr || r.error); process.exit(1) }
// The recorded sounds go under it; mix.mjs does the same again in seconds when only the sound changes
const m = spawnSync(process.execPath, [path.resolve(root, 'eras/tools/mix.mjs'), name_], { stdio: 'inherit' }); if (m.status) process.exit(1)
console.log(path.join(dir, name_ + '.mp4'), at.toFixed(1) + ' s')
