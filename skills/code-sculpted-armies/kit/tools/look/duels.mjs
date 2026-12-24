// Single combats by the real rules in real Chrome, each blow as four moments side by side: the end of the wind-up, half way, the hit, 0.15 s after it.
// node tools/look/duels.mjs view TAG [PAIR ...] [option=value ...]     the older source above, the newer below, all on one sheet: shots/holds/duels/TAG.jpg. About a minute
// node tools/look/duels.mjs room DIR [option=value ...]                the fourteen pairs for a blind critic: 01-a.jpg, 01-b.jpg ... and nothing else in the folder. The key is told here only
//   PAIR   realm:kind:foe's realm:foe's kind:blow:distance[:way]     blow 1, 2, 3 as in the list of his trade (knFights), distance in cm from middle to middle as it is drawn,
//          way r he fights towards the right (or l). Without a pair: the fourteen of the room
//   old=DIR the source shown above (out/holds/old/src: put an earlier kit/src there, for example with git archive; version 1.0.0 is too old for it), old=0 leaves it out     src=DIR
//   at=0.08/0.27/0.45/0.6 other moments, as places in the blow (0.45 is the hit)
//   tile=262 points for one tile (a man is 250 high)     span=4 of the camera (less: finer)     pitch=0.765 (the game's camera)     w=640 h=430 of one moment     seed=24 of the shuffle     cols=1     tell=1 also says where hand and iron are, in his own cm
// Both sources get the same men (number, look), the same places and the same camera. The rules strike; they stand near enough to each other for both to strike, and the picture shows
// them as far apart as the pair says (a real fight has everything from 105 to 290, see docs/ART.md). Of a trade with several blows the blow is chosen here, not by the number of the man
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { studio } from '../units/studio.mjs'
import { root } from '../core.mjs'
const args = process.argv.slice(2), o = { old: 'out/holds/old/src', src: 'src', tile: 262, span: 4, pitch: 0.765, w: 640, h: 430, seed: 24, cols: 1, ...Object.fromEntries(args.filter((a) => /^\w+=/.test(a)).map((a) => { const i = a.indexOf('='), v = a.slice(i + 1); return [a.slice(0, i), v !== '' && !isNaN(v) ? +v : v] })) }, [mode = 'view', tag = 'duels', ...words] = args.filter((a) => !/^\w+=/.test(a))
const ROOM = ['spain:pikeman:vale:pikeman:1:262:r', 'spain:pikeman:vale:swordsman:2:250:l', 'spain:pikeman:vale:swordsman:1:126:r', 'jade:spearman:vale:swordsman:1:181:r', 'jade:spearman:vale:swordsman:2:150:l', 'fjord:spearman:france:swordsman:1:165:l', 'rome:spearman:dune:axeman:1:185:r',
  'france:halberdier:japan:swordsman:2:150:r', 'france:halberdier:japan:swordsman:3:148:l', 'vale:billman:france:swordsman:1:150:r', 'jade:halberdier:vale:swordsman:3:155:l', 'japan:samurai:vale:swordsman:1:150:r', 'japan:spearman:vale:swordsman:1:181:l', 'dune:axeman:vale:swordsman:1:145:r']
const jobs = (words.length ? words : ROOM).map((s, i) => { const [realm, kind, foe, other, blow = 1, far = 150, way = 'r'] = s.split(':'); return { i, realm, kind, foe, other, blow: +blow, far: +far, f: way === 'l' ? -1 : 1, name: s } })
const R = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], t0 = Date.now(), tmp = path.resolve(root, 'out/holds/duels' + process.pid); fs.mkdirSync(tmp, { recursive: true })
const run = async (src, side) => {
  const s = await studio({ src, out: `out/holds/duel${process.pid}.html`, width: 1440, height: 900 }), X = s.X, said = []
  try {
    await s.scene({ map: 'river', realms: R, time: 20 })
    await s.page.evaluate(() => (async () => { window.lkReal = Object.getPrototypeOf(lab).loop; lab.loop = () => {}; await new Promise((r) => setTimeout(r, 120)); window.lkN = 0 })())
    await X(`(()=>{
      const g=lab.game;window.lkA=.53;window.lkPin=[];g.winner=null;for(const t of g.teams)t.orders={economy:false,research:false,army:false},t.tech=['leather'];
      const sight=g.sight.bind(g);g.sight=()=>{sight();g.visible.fill(1)};
      // They stay where they stand; the rules say when they strike. The picture draws each of them a little further back (as knWatch does, but told here)
      const step=g.step;g.step=function(){step.call(this);for(const [u,x,z,a] of lkPin)u.x=u.px=x,u.z=u.pz=z,u.hp=u.max,u.angle=u.front=a};
      for(const k in knKeeps)knKeeps[k]=0;
      const room=knRoom;knRoom=(T,u,x,z,q)=>{const p=lkPin.find(p=>p[0]===u);return p?room(T,u,x+p[4],z+p[5],q)&&((s)=>(lkOut.x=s.x+p[4],lkOut.z=s.z+p[5],lkOut.back=s.back||0,lkOut))(room.last=T.userData.room):room(T,u,x,z,q)};window.lkOut={x:0,z:0,back:0};
      const blow=knBlowOf;knBlowOf=(d,n)=>lkBlow&&d===lkBlow[0]?lkBlow[1]:blow(d,n);window.lkBlow=null;typeof blG!=='undefined'&&(blG.on=false); // (no blood: it hides the pose)
      // (two realms of one alliance do not fight: then another team takes the colours of the second)
      window.lkOwn=${JSON.stringify(R)};let first=null;window.lkTeam=(realm,n)=>{let t=g.teams[lkOwn.indexOf(realm)];if(!n){g.teams.forEach((t,i)=>t.faction=lkOwn[i]);return first=t}if(!g.hostile(t.id,first.id))t=g.teams.find(q=>g.hostile(q.id,first.id)&&q.id>1)||g.teams.find(q=>g.hostile(q.id,first.id)),t.faction=realm;return t};
      window.lkPut=(j)=>{for(const u of g.units)g.objects.delete(u.id);g.units.length=0;g.projectiles.length=0;for(const m of lab.view.models.values())m.removeFromParent();lab.view.models.clear();lkPin.length=0;lkBlow=null;
        g.time=40,g.ticks=400,g.id=90000+j.i*16+(j.no||0);const A=lkA,c=Math.cos(A),s=Math.sin(A),near=.31,tile=.00655*1.0219,far=j.far*tile/2;
        te[j.kind].range=Math.max(te[j.kind].range,.6);/* (within a step the rules put a man back on the middle of his field; an axeman's reach does not span that) */window.lkMen=[[j.realm,j.kind,-1],[j.foe,j.other,1]].map(([realm,kind,side],n)=>{const r=side*j.f,x=C.x+r*near*c,z=C.z-r*near*s,u=g.spawn(lkTeam(realm,n),kind,x,z),a=Math.atan2(-r*c,r*s);u.variant=(j.i+n+(j.no||0))&3;/* (his own life, filled up at every step: how hard a blow shakes him is counted from it) */Object.assign(u,{x,z,px:x,pz:z,angle:a,front:a});lkPin.push([u,x,z,a,r*(far-near)*c,-r*(far-near)*s]);return u});
        g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.selected=[];lab.paused=false;lab.acc=0;lab.last=1e6;lkN=0;lkCam({});g.command(lkMen[0],'attack',lkMen[1]);g.command(lkMen[1],'attack',lkMen[0]);return 1};
      window.lkCam=(o)=>{Object.assign(lab.view.view,{x:C.x,z:C.z,span:${o.span},pitch:${o.pitch},angle:lkA},o);lab.view.syncCamera()};
      window.lkStep=(n,hz)=>{for(let i=0;i<n;i++){lkN+=1000/hz;g.winner=null;lkReal.call(lab,1e6+lkN)}};
      window.lkRig=()=>l0.get(lab.view.models.get(lkMen[0].id));
      window.lkCut=()=>{const v=lab.view;lkCam({});v.draw(g.time+lab.acc,lab.acc/Wt,0,{});const cv=v.gl.domElement,at=v.camera.position.clone(),two=[-.5,.5].map(e=>at.set(C.x+e*Math.cos(lkA),0,C.z-e*Math.sin(lkA)).project(v.camera).x*.5*cv.width),k=(two[1]-two[0])/${o.tile},w=${o.w}*k,h=${o.h}*k,o=document.createElement('canvas');o.width=${o.w},o.height=${o.h};
        const p=v.camera.position.clone().set(C.x,.62,C.z).project(v.camera),x=(p.x*.5+.5)*cv.width,y=(.5-p.y*.5)*cv.height,O=o.getContext('2d');O.imageSmoothingQuality='high';O.drawImage(cv,Math.round(x-w/2),Math.round(y-h/2),w,h,0,0,${o.w},${o.h});return o.toDataURL('image/png').split(',')[1]};return 1})()`)
    for (const j of jobs) {
      await X(`(()=>{const j=${JSON.stringify(j)};for(j.no=0;j.no<8;j.no++){lkPut(j);lkStep(4,60);window.lkD=lkRig();if(j.kind!=='spearman'||!lkD.offItem)break}})(); // (every second spearman has a shield: here it is one who holds his spear with both hands)
        lkBlow=[lkD,${j.blow - 1}];lkStep(120,60);1`)
      // The blow that begins after two seconds: its hit is known (when it falls by the rules), its four moments are caught as they come
      const w = JSON.parse(await X(`(()=>{const u=lkMen[0],now=()=>lab.game.time+lab.acc,every=te[u.kind].interval;let was=u.swing?.at,n=0;while(!(u.swing&&!u.swing.spent&&u.swing.at!==was)&&n++<900)lkStep(1,120);if(n>=900)return '{"none":1}';window.lkHit=u.swing.at+u.swing.delay;return JSON.stringify({delay:u.swing.delay,at:u.swing.at,now:now()})})()`))
      if (w.none) { console.log(`${j.name}: nobody struck`); process.exitCode = 1; continue }
      // zi of the table is the hit: 0.08 the end of the wind-up, 0.27 half way
      const D = w.delay / 0.45, told = []
      for (const [n, at] of (o.at ? String(o.at).split('/').map((b) => (b - 0.45) * D) : [-0.37 * D, -0.16 * D, 0, 0.15]).entries()) {
        await X(`(()=>{const now=()=>lab.game.time+lab.acc,goal=lkHit+${at};let n=0;while(now()<goal-.0005&&n++<400)lkStep(1,Math.max(60,1/Math.max(.0011,Math.min(1/120,goal-now()))));return 1})()`)
        fs.writeFileSync(path.join(tmp, `${j.i}-${side}-${n}.png`), Buffer.from(await X('lkCut()'), 'base64'))
        told.push(await X(`(()=>{const [a,b]=lkMen.map(u=>lab.view.models.get(u.id).position);return (Math.hypot(a.x-b.x,a.z-b.z)/lkD.cm/lkD.big).toFixed(0)+' cm b '+(lkD.lastB??-1).toFixed(2)${o.tell ? `+' '+(()=>{const d=lkD,B=d.B,f=(i,x,y,z)=>[0,4,8].map(r=>Math.round((B[i*12+r]*x+B[i*12+r+1]*y+B[i*12+r+2]*z+B[i*12+r+3])*.983));return '[hand '+f(21,0,0,0)+' iron '+f(21,0,(d.fight&&d.fight.keen||100)-0,0)+' chest '+f(2,0,124,-1)+' meets '+(d.meets||0).toFixed(1)+' gives '+(d.gives||0).toFixed(0)+'/'+(d.given||0).toFixed(0)+' mark '+(d.mark||0).toFixed(0)+' M '+(d.meet?[...d.meet].slice(0,3).map(Math.round):'')+' kind '+(d.meet?d.meet[7]:'')+' beat '+(l0.get(lab.view.models.get(lkMen[1].id)).bowed||0).toFixed(3)+' threat '+(l0.get(lab.view.models.get(lkMen[1].id)).threat||0).toFixed(2)+' met '+(l0.get(lab.view.models.get(lkMen[1].id)).met||0).toFixed(2)+']'})()` : ''}})()`))
      }
      said.push(`${j.name}  ${side}  ${told.join(', ')}`)
    }
    s.errors.length && console.log('ERRORS', [...new Set(s.errors)].slice(0, 3).join('\n').slice(0, 900))
  } finally { await s.close(), fs.rmSync(path.resolve(root, `out/holds/duel${process.pid}.html`), { force: true }) }
  return said
}
const ff = (...a) => { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr) }
const N = o.at ? String(o.at).split('/').length : 4, all = Array.from({ length: N }, (_, n) => n)
const strip = (j, side, out) => ff(...all.flatMap((n) => ['-i', path.join(tmp, `${j.i}-${side}-${n}.png`)]), '-filter_complex', `${all.map((n) => `[${n}]`).join('')}hstack=${N}[v]`, '-map', '[v]', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:v', '+bitexact', '-q:v', '2', out)
try {
  if (mode === 'room') {
    const dir = path.resolve(tag); if (/[\\/](src|docs)([\\/]|$)/.test(path.relative(root, dir))) throw new Error('not into src or docs'); if (fs.existsSync(dir) && fs.readdirSync(dir).some((f) => !/^\d\d-[ab]\.jpg$/.test(f))) throw new Error('there is something else in ' + dir)
    for (const [src, side] of [[o.old, 'old'], [o.src, 'new']]) (await run(src, side)).forEach((l) => console.log(l))
    if (process.exitCode) throw new Error('not every pair struck: the room stays as it was')
    fs.rmSync(dir, { recursive: true, force: true }), fs.mkdirSync(dir, { recursive: true })
    // Half of the new ones are a; the pairs come in another order too. One seed gives one room
    let q = o.seed >>> 0; const dice = () => { q = Math.imul(q ^ q >>> 15, 0x2c1b3c6d) + 0x9e3779b9 >>> 0; let s = Math.imul(q ^ q >>> 12, 0x297a2d39); return ((s ^ s >>> 15) >>> 0) / 4294967296 }, mix = (l) => { for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(dice() * (i + 1));[l[i], l[k]] = [l[k], l[i]] } return l }
    const order = mix([...jobs]), sides = mix(order.map((_, i) => (i & 1 ? 'a' : 'b'))), key = []
    order.forEach((j, i) => { const pair = String(i + 1).padStart(2, '0'); for (const x of ['a', 'b']) strip(j, x === sides[i] ? 'new' : 'old', path.join(dir, `${pair}-${x}.jpg`)); key.push({ pair, newIs: sides[i], scene: j.name }) })
    const same = new Date('2026-12-24T12:00:00Z'); for (const f of fs.readdirSync(dir)) fs.utimesSync(path.join(dir, f), same, same)
    console.log(dir + '\n' + key.map((k) => JSON.stringify(k)).join('\n'))
  } else {
    const dir = path.resolve(root, 'shots/holds/duels'), sides = [...(o.old && o.old !== '0' ? [[o.old, 'old']] : []), [o.src, 'new']]; fs.mkdirSync(dir, { recursive: true })
    for (const [src, side] of sides) (await run(src, side)).forEach((l) => console.log(l))
    const rows = jobs.filter((j) => fs.existsSync(path.join(tmp, `${j.i}-new-${N - 1}.png`))).flatMap((j) => sides.map(([, side]) => { const f = path.join(tmp, `${j.i}-${side}.png`); strip(j, side, f); return f })), out = path.join(dir, tag + '.jpg'), cols = Math.min(o.cols, rows.length)
    if (o.each) rows.forEach((f, i) => ff('-i', f, '-q:v', '3', path.join(dir, `${tag}-${i + 1}.jpg`)))
    ff(...rows.flatMap((f) => ['-i', f]), '-filter_complex', rows.length > 1 ? `${rows.map((_, i) => `[${i}]`).join('')}xstack=inputs=${rows.length}:layout=${rows.map((_, i) => `${i % cols * (o.w * N + 8)}_${Math.floor(i / cols) * (o.h + 4)}`).join('|')}:fill=black[v]` : '[0]null[v]', '-map', '[v]', '-q:v', '3', out); console.log(out)
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }) }
console.log(((Date.now() - t0) / 1000).toFixed(0), 's')
