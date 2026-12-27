// Films shots of the trailer with the kit's own soldiers, towns and rules, through a cine lens (film.js).
//   node trailer/shoot.mjs still TAG [shots=ride,host] [w=1280]        one or more real frames of each shot, at the moments in its "stills"
//   node trailer/shoot.mjs film TAG shots=ride [w=1280] [from=0 to=48]  every frame, 24 a second, and an mp4 when all are there
// The shots stand in shots.json. Writes out/trailer/TAG. The kit is copied first; nothing in skills/ is changed.
// Places are given as right, down, height, seen from the play camera, in tiles from the middle of the field.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), FPS = 24
const [mode, tag, ...rest] = process.argv.slice(2), o = Object.fromEntries(rest.map((a) => a.split('=')))
const book = JSON.parse(fs.readFileSync(path.join(here, 'shots.json'), 'utf8')), names = o.shots ? o.shots.split(',') : Object.keys(book.shots)
if (!['still', 'film'].includes(mode) || !tag || names.some((n) => !book.shots[n])) { console.error(`node trailer/shoot.mjs still|film TAG [shots=${Object.keys(book.shots)}]`); process.exit(1) }
const W = +(o.w || 1280), H = Math.round(W / 2.353 / 2) * 2, out = path.join(root, 'out/trailer', tag), t0 = Date.now(), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0) + 's', ...a)
fs.mkdirSync(out, { recursive: true })

// A copy of the kit, for this run alone. Near the lens the small flowers of the lawn are plain cones, so they stay away
const kit = path.join(root, 'out/trailer', 'kit' + process.pid)
fs.cpSync(path.join(root, 'skills/code-sculpted-armies/kit'), kit, { recursive: true, filter: (f) => !/[\\/](out|shots|node_modules|eras)$/.test(f) })
{ const f = path.join(kit, 'src/08q-rideland.js'), s = fs.readFileSync(f, 'utf8'), a = 'bool flower=kind>.968&&rideDry.z<.6'; if (!s.includes(a)) throw new Error('the lawn has changed: ' + a); fs.writeFileSync(f, s.replace(a, 'bool flower=false')) }
// The Skeld sail under a longship here: far off, the rune of the game could be taken for something it is not
const swap = (file, from, to) => { const f = path.join(kit, 'src', file), s = fs.readFileSync(f, 'utf8'); if (s.split(from).length !== 2) throw new Error(`${file} has changed: ${from}`); fs.writeFileSync(f, s.replace(from, () => to)) }
const ship = [[-15, 6], [-12.4, 7], [-11, 0], [-8, -4], [-0.8, -4], [-0.8, -1.4], [-9, 0], [-7.6, 12.4], [-0.8, 12.4], [-0.8, 14.5], [0.8, 14.5], [0.8, 12.4], [7.6, 12.4], [9, 0], [0.8, -1.4], [0.8, -4], [8, -4], [11, 0], [12.4, 7], [15, 6], [13.4, -4], [9, -10.5], [-9, -10.5], [-13.4, -4]]
swap('04-models.js', 'rT = [[0, 13], [8, 5], [4, 1], [11, -6], [8, -9], [0, -1], [-8, -9], [-11, -6], [-4, 1], [-8, 5]]', 'rT = ' + JSON.stringify(ship)) // shields, coats, walls
swap('05q-standard.js', `const art = nr(name).split('stroke-width=".45">')[1] || "";`, `const art = name === "fjord" ? '<path d="M${ship.map(([a, b]) => `${25 + a * 1.18} ${25.4 - b * 1.18}`).join('L')}Z"/>' : nr(name).split('stroke-width=".45">')[1] || "";`) // flags
const { studio } = await import(pathToFileURL(path.join(kit, 'tools/units/studio.mjs')).href), { given } = await import(pathToFileURL(path.join(kit, 'tools/look/clash.mjs')).href)
const s = await studio({ out: path.join(kit, 'out/film.html'), width: W, height: H }), X = s.X
const REALMS = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], A = 0.53, c = Math.cos(A), n_ = Math.sin(A)
const at = (r, d) => `C.x+(${r})*${c}+(${d})*${n_},C.z-(${r})*${n_}+(${d})*${c}`
const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => mix(x, b[i], t)) : typeof a === 'number' ? a + (b - a) * t : a

await X(fs.readFileSync(path.join(here, 'film.js'), 'utf8')); await X(given)

async function stage(shot) {
  await X(`ride.phase&&rideStop(),1`); await X(`delete lab.loop,1`)
  await s.scene({ map: shot.map || 'river', realms: REALMS, time: 20 }); await s.put([])
  // Trees in the way of the riders or the camera
  if (shot.clear) await X(`(()=>{const g=lab.game,[r0,d0,r1,d1,wide]=${JSON.stringify(shot.clear)},p=[${at('r0', 'd0')}],q=[${at('r1', 'd1')}],x=q[0]-p[0],z=q[1]-p[1],l=x*x+z*z;for(const o of [...g.nodes]){const k=Math.min(1,Math.max(0,((o.x-p[0])*x+(o.z-p[1])*z)/l));if(Math.hypot(o.x-p[0]-k*x,o.z-p[1]-k*z)<wide)g.nav.mark(o,true),o.amount=0,g.objects.delete(o.id)}g.nodes=g.nodes.filter(o=>o.amount>0);g.version++;lab.view.land.cameraChanged=true;return 1})()`)
  const missing = await X(`(()=>{const g=lab.game,bad=[];for(const t of g.teams)t.orders={economy:false,research:false,army:false};const t=g.teams[${REALMS.indexOf(shot.realm || 'vale')}];t.age=4;
    for(const [k,r,d] of ${JSON.stringify(shot.town || [])}){const p=[${at('r', 'd')}];try{g.structure(t,k,Math.round(p[0]),Math.round(p[1]),0,true).age=4}catch(e){bad.push(k+': '+e.message)}}return bad.join()})()`)
  if (missing) say('not built:', missing)
  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
  const men = [], own = []
  for (const [gi, g] of (shot.men || []).entries()) {
    const turn = (g.turn || 0) * Math.PI / 180, kinds = [].concat(g.kind), gap = g.gap || 0.62, row = g.row || 0.78, loose = g.loose ?? 0.15
    const add = (side, back, i, rank) => { const x = side + rnd() * loose, y = -back + rnd() * loose; men.push({ team: REALMS.indexOf(g.realm || shot.realm || 'vale'), kind: kinds[rank % kinds.length], r: (g.at?.[0] || 0) + x * Math.cos(turn) + y * Math.sin(turn), d: (g.at?.[1] || 0) - x * Math.sin(turn) + y * Math.cos(turn), v: i % 4, a: A + turn + rnd() * 0.08, walk: g.speed ? 1 : 0, rank: 0 }), own.push(gi) }
    if (g.wedge) for (let q = 0, i = 0; q < g.wedge; q++) for (let k = 0; k <= q; k++) add((k - q / 2) * gap * 2, q * row, i++, k)
    else for (let q = 0; q < g.ranks; q++) for (let f = 0; f < g.files; f++) add((f - (g.files - 1) / 2) * gap, q * row, f + q, q)
  }
  const ids = JSON.parse(await s.put(men)); if (ids.includes(0)) say('NOT PLACED:', [...new Set(men.filter((_, i) => !ids[i]).map((m) => m.kind))].join())
  await X(`(()=>{const g=lab.game,p=[${at(...(shot.anchor || [0, 17]))}],u=g.spawn(g.teams[0],'spearman',p[0],p[1]);u.x=u.px=p[0];u.z=u.pz=p[1];window.anchor=u;
    const ids=${JSON.stringify(ids)},own=${JSON.stringify(own)},G=${JSON.stringify((shot.men || []).map((g) => ({ speed: g.speed || 0, turn: A + (g.turn || 0) * Math.PI / 180, hits: g.hits })))};window.troops=ids.map((id,i)=>({u:g.get(id),g:G[own[i]],o:own[i]})).filter(q=>q.u);
    for(const q of troops)q.x=q.u.x,q.z=q.u.z;const see=g.sight.bind(g);g.sight=()=>{see();g.visible.fill(1)};g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.view.quality=2;lab.view.resize();return 1})()`)
  if (shot.rules) say('orders', await X(`(()=>{const g=lab.game;ckGive(g);let n=0;for(const q of troops){const foes=troops.filter(e=>e.o===q.g.hits);if(!foes.length){q.u.order='hold';continue}n+=g.hostile(q.u.team,foes[0].u.team)?1:0;const near=foes.sort((a,b)=>Math.hypot(a.x-q.x,a.z-q.z)-Math.hypot(b.x-q.x,b.z-q.z));g.command(q.u,'attack',near[0].u)}for(let i=0;i<${Math.round((shot.pre || 0) * 10)};i++){g.step();g.winner=null;g.events.length=0}return n+' attack'})()`))
  await X('cine.cut=true,cine.rush=0,1')
  if (shot.plain) { await X(`(()=>{window.real=Object.getPrototypeOf(lab).loop;lab.loop=()=>{};lab.moveCamera=()=>{};lab.paused=false;lab.acc=0;lab.last=1e6;window.clock=0;return 1})()`); return }
  await X('cine.on=true,rideStart(lab,anchor),1'); await s.page.waitForFunction(() => ['in', 'on'].includes(window.X('ride.phase')), null, { timeout: 120000 })
  await X(`(()=>{ride.k=1;ride.phase='on';delete lab.moveCamera;window.real=Object.getPrototypeOf(lab).loop;lab.loop=()=>{};lab.view.pipeline.render=()=>cine.render(lab.view);window.filmAt=null;
    lab.paused=false;lab.acc=0;lab.last=1e6;window.clock=0;
    // Without the rules every man goes straight on, a pure function of the time of the film
    window.march=(T)=>{const n=Math.floor(T*10);for(const q of troops){const u=q.u,v=q.g.speed;if(!v)continue;const s=Math.sin(q.g.turn),k=Math.cos(q.g.turn);u.px=q.x+s*v*(n-1)*.1;u.pz=q.z+k*v*(n-1)*.1;u.x=q.x+s*v*n*.1;u.z=q.z+k*v*n*.1;u.action='walk';u.vx=u.x-u.px;u.vz=u.z-u.pz;u.walk=(q.walk0??=u.walk)+v*n*.1/* the legs go by the way he has walked */}lab.game.ticks=200+n;lab.game.time=20+T;return T*10-n};
    // Do the legs keep up with the ground? For every man: the way he was carried in this picture, less the way his legs made, in cm
    window.filmLegs=()=>{const out=[[],[]];for(const q of troops){const m=lab.view.models.get(q.u.id),d=m&&l0.get(m);if(!d||d.phase==null||!q.g.speed)continue;const p=m.position,o=q.leg;q.leg=[p.x,p.z,d.phase];if(o)out[d.spec?0:1].push((Math.hypot(p.x-o[0],p.z-o[1])-(d.phase-o[2])*d.step)/d.cm)}return JSON.stringify(out)};
    // Hooves throw up the ground. The same dust as in the game, only more of it and lower
    let grit=7;const any=()=>(grit=grit*16807%2147483647)/2147483647-.5;window.hooves=(much)=>{const air=lab.view.ln?.air;if(!air)return;for(const q of troops){if(!te[q.u.kind].mounted||!q.g.speed||any()+.5>much)continue;const s=Math.sin(q.g.turn),k=Math.cos(q.g.turn),v=q.g.speed;air.puff(1,q.u.x-s*.55+any()*.5,.06,q.u.z-k*.55+any()*.5,s*v*.35+any()*.5,.35+any()*.3,k*v*.35+any()*.5,1.1+any()*.6,.18,1.15,0xa08a62,.13)}};return 1})()`)
}
// One picture at second t of the shot
async function frame(shot, t, type = 'image/png') {
  const k = Math.min(1, Math.max(0, t / shot.secs)), e = shot.ease ? k * k * (3 - 2 * k) : k, V = { ...book.look, ...shot.look }, look = shot.look2 ? Object.fromEntries(Object.entries(V).map(([a, v]) => [a, a in shot.look2 ? mix(v, shot.look2[a], e) : v])) : V
  const eye = mix(shot.eye, shot.eye2 || shot.eye, e), to = mix(shot.to, shot.to2 || shot.to, e), g = shot.men?.[shot.follow], go = g ? g.speed * t : 0, turn = (g?.turn || 0) * Math.PI / 180, dr = Math.sin(turn) * go, dd = Math.cos(turn) * go
  // A camera carried along on horseback
  const sh = shot.shake || 0, w = (a, b, p) => Math.sin(t * a + p) * 0.6 + Math.sin(t * b + p * 2.3) * 0.4; eye[2] += sh * 0.05 * w(17, 29, 0.4), to[2] += sh * 0.05 * w(19, 31, 1.7), to[0] += sh * 0.05 * w(13, 23, 2.9)
  if (shot.plain) return X(`(()=>{const v=lab.view,q=v.view,p=[${at(to[0], to[1])}],n=Math.max(0,${t}-clock);clock=${t};Object.assign(q,{x:p[0],z:p[1],span:${mix(shot.span, shot.span2 || shot.span, e)},pitch:.765,angle:${A}});v.syncCamera();lab.game.winner=null;real.call(lab,1e6+clock*1000);return v.gl.domElement.toDataURL('${type}',.94)})()`)
  return X(`(()=>{const F=cine,v=lab.view,e=[${at(eye[0] + dr, eye[1] + dd)}],l=[${at(to[0] + dr, to[1] + dd)}];F.eye=[e[0],${eye[2]},e[1]];F.look=[l[0],${to[2]},l[1]];Object.assign(F,${JSON.stringify(look)});F.sunYaw=${A}+Math.PI+(${look.sun})*Math.PI/180;F.sunUp=${look.up}*Math.PI/180;F.f24=${Math.round(t * FPS)};
    ${shot.rules ? `{const n=Math.max(0,${t}-clock);clock=${t};ride.dt=0;lab.paused=false;lab.game.winner=null;real.call(lab,1e6+clock*1000)}` : `{const a=march(${t}+(${shot.start || 1}));ride.dt=0;hooves(${shot.hooves || 0});v.draw(lab.game.time,a,1/${FPS},lab)}`}
    return v.gl.domElement.toDataURL('${type}',.94)})()`)
}
const save = (f, u) => fs.writeFileSync(path.join(out, f), Buffer.from(u.split(',')[1], 'base64'))
let bad = 0
for (const name of names) {
  const shot = book.shots[name]
  try {
    await stage(shot)
    if (mode === 'still') for (const t of shot.stills || [shot.secs / 2]) {
      // By the rules the fight has to be played up to the moment; otherwise a few pictures bring legs and cloth into their stride
      if (shot.rules) { for (let q = Math.max(0, await X('clock')) + 0.1; q < t; q += 0.1) await X(`(()=>{const g=lab.game;clock=${q};lab.acc=0;lab.last=1e6+clock*1000;g.step();g.winner=null;return 1})()`); for (let i = 4; i > 0; i--) await frame(shot, Math.max(await X('clock'), t - i / FPS)) }
      else for (let i = 5; i > 0; i--) await frame(shot, t - i / FPS)
      save(`${name}-${t}.png`, await frame(shot, t)); say(name, t)
    } else {
      const all = Math.round(shot.secs * FPS), from = +(o.from || 0), to = Math.min(all, +(o.to || all)), dir = path.join(out, name); fs.mkdirSync(dir, { recursive: true })
      if (shot.rules && from) throw new Error('a shot by the rules is played from its beginning')
      const slip = [[], []]
      for (let f = shot.rules ? 0 : from - 24; f < to; f++) { // a second before the first picture brings legs and cloth into their stride
        const u = await frame(shot, f / FPS, 'image/jpeg'); if (f >= from) save(`${name}/${String(f).padStart(4, '0')}.jpg`, u)
        if (!shot.rules) { const l = JSON.parse(await X('filmLegs()')); if (f > from) l.forEach((v, i) => slip[i].push(...v.map(Math.abs))) }
      }
      for (const [i, who] of ['horses', 'men on foot'].entries()) if (slip[i].length) { const v = slip[i].sort((a, b) => a - b), q = (k) => v[Math.floor((v.length - 1) * k)]; say(name, `${who}: legs and ground differ by ${q(0.5).toFixed(2)} cm a picture, ${q(0.99).toFixed(2)} at the 99th of 100, ${q(1).toFixed(2)} at most`); if (q(0.99) > 3) throw new Error('they slide') }
      if (fs.readdirSync(dir).filter((f) => /^\d+\.jpg$/.test(f)).length === all) { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, name + '.mp4')], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr || 'ffmpeg failed') }
      say(name, `${to - from} frames of ${all}`)
    }
  } catch (e) { bad = 1; say(name, 'FAILED', e.message.slice(0, 900)) }
}
const errors = [...new Set(s.errors)]; say(errors.length + ' page errors', errors.slice(0, 3).join('\n').slice(0, 1500))
await s.close(); fs.rmSync(kit, { recursive: true, force: true }); process.exit(bad || errors.length ? 1 : 0)
