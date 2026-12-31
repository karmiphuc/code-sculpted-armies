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
const book = JSON.parse(fs.readFileSync(path.resolve(here, o.book || 'shots.json'), 'utf8')), names = o.shots ? o.shots.split(',') : Object.keys(book.shots).filter((n) => !book.shots[n].card)
for (const [n, q] of Object.entries(book.shots)) if (q.like) book.shots[n] = { ...book.shots[q.like], ...q, look: { ...book.shots[q.like].look, ...q.look } }
if (!['still', 'film', 'check', 'page'].includes(mode) || !/^[\w-][\w.-]*$/.test(tag || '') || names.some((n) => !book.shots[n])) { console.error(`node trailer/shoot.mjs still|film|check TAG [shots=${Object.keys(book.shots)}]`); process.exit(1) }
const W = +(o.w || 1280), H = Math.round(W / 2.353 / 2) * 2, out = path.join(root, 'out/trailer', tag), t0 = Date.now(), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0) + 's', ...a)
fs.mkdirSync(out, { recursive: true })

// A copy of the kit, for this run alone. Near the lens the small flowers of the lawn are plain cones, so they stay away
const kit = path.join(root, 'out/trailer', 'kit' + process.pid)
process.on('exit', () => fs.rmSync(kit, { recursive: true, force: true })); for (const end of ['SIGINT', 'SIGTERM']) process.on(end, () => process.exit(1)) // the copy goes, however the run ends
fs.cpSync(path.join(root, 'skills/code-sculpted-armies/kit'), kit, { recursive: true, filter: (f) => !/[\\/](out|shots|node_modules|eras)$/.test(f) })
{ const f = path.join(kit, 'src/08q-rideland.js'), s = fs.readFileSync(f, 'utf8'), a = 'bool flower=kind>.968&&rideDry.z<.6'; if (!s.includes(a)) throw new Error('the lawn has changed: ' + a); fs.writeFileSync(f, s.replace(a, 'bool flower=false')) }
// The Skeld sail under a longship here: far off, the rune of the game could be taken for something it is not
const swap = (file, from, to) => { const f = path.join(kit, 'src', file), s = fs.readFileSync(f, 'utf8'); if (s.split(from).length !== 2) throw new Error(`${file} has changed: ${from}`); fs.writeFileSync(f, s.replace(from, () => to)) }
const ship = [[-15, 6], [-12.4, 7], [-11, 0], [-8, -4], [-0.8, -4], [-0.8, -1.4], [-9, 0], [-7.6, 12.4], [-0.8, 12.4], [-0.8, 14.5], [0.8, 14.5], [0.8, 12.4], [7.6, 12.4], [9, 0], [0.8, -1.4], [0.8, -4], [8, -4], [11, 0], [12.4, 7], [15, 6], [13.4, -4], [9, -10.5], [-9, -10.5], [-13.4, -4]]
swap('04-models.js', 'rT = [[0, 13], [8, 5], [4, 1], [11, -6], [8, -9], [0, -1], [-8, -9], [-11, -6], [-4, 1], [-8, 5]]', 'rT = ' + JSON.stringify(ship)) // shields, coats, walls
swap('05q-standard.js', `const art = nr(name).split('stroke-width=".45">')[1] || "";`, `const art = name === "fjord" ? '<path d="M4 25C5 36 13 42 25 42C37 42 45 36 46 25L42 21C42 31 36 34.500 25 34.500C14 34.500 8 31 8 21ZM24 7h2v28h-2zM11 10h6v18h-6zM19 10h4v18h-4zM27 10h4v18h-4zM33 10h6v18h-6z"/>' : nr(name).split('stroke-width=".45">')[1] || "";`) // flags
// In the game men near the lens fade away, to clear the view of the rider
swap('08qb-ridemen.js', 'float rideSee=rideShown*mix(1.,smoothstep(.36,.82,distance(rideSpot,rideEye)),rideK);', 'float rideSee=smoothstep(.10,.25,distance(rideSpot,rideEye));')
// Smoke and fire go through the lens too (film.js). A flame has no height above its tip, and what is no number is left out
swap('05l-land.js', 'lnCap = 1500', `lnCap = ${mode === 'page' ? 4000 : 9000}`) // so many puffs of smoke and dust at once: four hundred horses at a gallop used them all up, and nothing was left for the mine
swap('05l-land.js', 'pow(1.-q.y,.72)', 'pow(clamp(1.-q.y,0.,1.),.72)')
swap('08q-rideland.js', '.replace("gl_FragColor*=dim;", `', '.replace("gl_FragColor.rgb*=k;", "gl_FragColor.rgb*=k;gl_FragColor=k>=0.&&k<=1.5&&dot(gl_FragColor.rgb,vec3(1.))<1e3?gl_FragColor:vec4(0.);").replace("gl_FragColor*=dim;", `')
swap('05l-land.js', 'float age=look.x,seed=look.y,kind=look.z,', 'float age=look.x,seed=look.y,kind=floor(look.z+.5),') // the kind of a puff comes a hair beside its number, and squares of flame were painted as smoke
// Who stands on the hill is looked for up there, not on the flat land below, when the game decides whom the lens can see
swap('08r-ride.js', 'deep = -(e.x * s[2] + e.z * s[10] + s[14]), tan', 'up = window.filmHill ? filmHill(e.x, e.z) : 0, deep = -(e.x * s[2] + up * s[6] + e.z * s[10] + s[14]), tan')
swap('08r-ride.js', 'y = e.x * s[1] + e.z * s[9] + s[13], d = Math.max(0, deep)', 'y = e.x * s[1] + up * s[5] + e.z * s[9] + s[13], d = Math.max(0, deep)')
// The dead lie on the hill where they fell
swap('04-models.js', ': 0.017, P = Ie((g-3)/10,0,1)', ': 0.017 + (window.filmHill ? filmHill(d, u) : 0), P = window.filmKeep ? 0 : Ie((g-3)/10,0,1)')
// The great guns: in the game they toss a stone one can follow with the eye. Here no ball of lead or iron is seen, they are too fast, and the powder makes the cloud of a siege gun
swap('02-sim.js', 'e.volley ? 31 : e.big', "e.volley ? 31 : i.get(e.from)?.kind === 'bombard' ? 34 : e.big")
swap('05n-shots.js', '"organCart" ? 1.6 : 2.6 : 1', '"organCart" ? 1.6 : 5.2 : 1')
swap('05-view.js', 'if (T > 0.6 && r.visible[Le(g.tx, g.tz)] && (!v', "if (['bombard', 'handgunner'].includes(r.get(g.from)?.kind)) continue;\n          if (T > 0.6 && r.visible[Le(g.tx, g.tz)] && (!v")
// The land is flat. "hill" on a shot raises it behind the camp; whoever stands there is lifted with it
swap('05-view.js', 'T.position.set(se, _, le);\n        let re', '_ += window.filmHill ? filmHill(se, le) : 0, T.position.set(se, _, le);\n        let re')
// A gunner of the front rank shoots kneeling: the hips go down, the right knee to the ground, and the gun with them. d.kneel: 0 to 1
swap('04yz-act.js', 'd.shot = fight ? shot : d.xbow ? 1', `if (d.kneel > 0) { const k = d.kneel, m = (i, v) => { Q[i] += (v - Q[i]) * k; }; Q[1] -= 44 * k, Q[23] -= 27 * k, Q[30] -= 27 * k, m(3, 0.02), m(12, 12), m(13, 8.5), m(14, 30), m(15, 0), m(16, 0.05), m(17, -13), m(18, 14), m(19, -38), m(20, 0.95), m(21, -0.35); }
      d.shot = fight ? shot : d.xbow ? 1`)
// He who blows the horn lifts it to his mouth, whatever else his arm was doing. d.horn: 0 to 1
swap('04yz-act.js', 'const P = d.P ??= new Float32Array(knN * 2);', `if (d.horn != null) { const e = Math.max(0, Math.min(1, d.horn)), k = e * e * (3 - 2 * e), m = (i, a, b) => { Q[i] = a + (b - a) * k; }, br = Math.sin(t * 5.2) * 0.5 * k;
      // at rest it hangs in his hand beside the thigh, the bell to the ground; then it swings out and up to his lips and he leans back into the blow
      m(6, 0.02, -0.13 - 0.02 * br), m(9, 0.02, -0.12), m(10, 0, 0), m(11, 0, 0), m(22, -27, -5.5), m(23, 92, 160.5 + br), m(24, 8 + 26 * Math.sin(Math.PI * k), 30.5), m(25, -0.22, -0.06), m(26, -0.93, 0.24), m(27, 0.30, 0.94), m(28, 0, 0), m(36, 0, 0); }
    // A blade raised to the sky. d.cheer: 0 to 1
    if (d.cheer > 0 && !d.bow && !d.gun) { const k = d.cheer, m = (i, v) => { Q[i] += (v - Q[i]) * k; }, up = Math.sin(t * 6.1 + d.seed) * 5; m(6, -0.10), m(9, -0.22), m(22, -22), m(23, 189 + up), m(24, 12), m(25, -0.06 + 0.02 * up), m(26, 0.98), m(27, 0.18), m(28, 0), Q[36] > .5 || m(36, 0); }
    const P = d.P ??= new Float32Array(knN * 2);`)
swap('04yz-act.js', 'const poise = d.fight ? 0 : ', 'const poise = d.fight || d.kneel > 0 ? 0 : ')
swap('08q-rideland.js', 'gl_FragColor.rgb,exp(-rideHaze*(1.+.8*rideDusk)*rideGap*rideK)', 'gl_FragColor.rgb,exp(-.35*rideHaze*(1.+.8*rideDusk)*rideGap*rideK)') // smoke far off took on the blue of the noon sky
// The game draws gear thicker the farther off the picture is taken. Beside the lens a spear is as thick as a spear
swap('04z-troops.js', 'knBolden.value = 16 * knGrown(span)', '(window.wasBold = 16 * knGrown(span)), knBolden.value = ride.phase ? 0.6 : 16 * knGrown(span)')
// Bows that shoot high, over their own men, and arrows that need their time ("lob" on a shot)
swap('05n-shots.js', '(mzFlat ? 0.36 : 0.70) * k', '(window.filmLob ? (mzFlat ? 0.55 : 1.45) * L / 6 : (mzFlat ? 0.36 : 0.70) * k)')
swap('02-sim.js', 'e.big ? 9.8 : 15.5) / n)', 'e.big ? 9.8 : window.filmLob || 15.5) / n)')
swap('05l-land.js', 'mix(vec3(.50,.56,.70),sunTint*1.12,lit)', 'mix(vec3(.64,.61,.60),sunTint*1.12,lit)') // the shaded side of smoke, in the evening
// "terrain" in the book: the real hills, a meadow of blades and leafy woods (land.js). The flat field of the game gets the same ground, clouds lay their shade on it, and the painted ridges at the edge of the sky make way
if (book.terrain) {
  swap('08q-rideland.js', 'soil=mix(soil,soil*1.35+.02,grit*rideClose*.6);\n        }`', `soil=mix(soil,soil*1.35+.02,grit*rideClose*.6);
        }
        #ifdef FILMLAND
        {float fBump,fFar=distance(vec3(mapXZ.x,0.,mapXZ.y),rideEye);soil=fGround(mapXZ,soil,0.,sod,(1.-sod)*.72,0.,fFar,fBump);float fNear=1.-smoothstep(8.,50.,fFar);slope+=clamp(vec2(dFdx(fBump),dFdy(fBump))*.35,-.5,.5)*fNear+rideSun.xz*FSTAND*sod;}
        #endif\``)
  swap('08q-rideland.js', 's.fragmentShader = "uniform vec3 rideEye; uniform vec2 rideLand;\\n" + s.fragmentShader', 'window.filmTurfCode && Object.assign(s.uniforms, window.filmLandU()); s.fragmentShader = "uniform vec3 rideEye; uniform vec2 rideLand;\\n" + (window.filmTurfCode || "") + s.fragmentShader')
  swap('08q-rideland.js', '    float rideRidge(float turn,', '    uniform sampler2D fSkyline;uniform float fTurn;\n    float rideRidge(float turn,')
  swap('08q-rideland.js', 'vec3 far_=mix(rideHill,low,.84),mid=mix(rideHill*.90,low,.74)', 'vec3 far_=mix(rideHill,low,.80),mid=mix(rideHill*.90,low,.62)')
  swap('08q-rideland.js', 'vec3 far_=mix(low,mix(rideHill*.76,low,.60),.9*smoothstep(10.,55.,past_));', 'vec3 far_=mix(low*vec3(1.12,1.0,.86),mix(rideHill,low,.80),.7*smoothstep(10.,55.,past_));')
  // A larger sky: heaped clouds, painted finer; gold along the horizon instead of violet
  swap('08qc-ridesky.js', 'river: { cover: 0.31, size: 1.00, deep: 0.62, firm: 7.0, soft: 0.20, long: 1.0, high: 0.22', 'river: { cover: 0.33, size: 1.10, deep: 0.95, firm: 7.5, soft: 0.17, long: 1.0, high: 0.30')
  swap('08qc-ridesky.js', 'rideGlow*.30+rideTop*.40', 'rideLow*vec3(.50,.47,.46)+rideTop*.10+rideGlow*.05')
  swap('08qc-ridesky.js', 'rideRing = { wide: 2048, high: 512, strips: 32 }', 'rideRing = { wide: 4096, high: 1024, strips: 32 }')
  swap('08q-rideland.js', 'mix(rideTop,rideTop*vec3(.62,.60,.80),rideDusk)', 'mix(rideTop,rideTop*vec3(.62,.74,.86),rideDusk)')
  swap('08q-rideland.js', 'vec3 low=mix(rideLow,mix(rideLow*vec3(.74,.72,.86),rideGlow,side*side*(3.-2.*side)),rideDusk*.85);', 'vec3 low=mix(rideLow,mix(rideLow*vec3(1.04,.87,.74),rideGlow*1.15,side*side*(3.-2.*side)),rideDusk*.85);')
  swap('08q-rideland.js', 'thick+=.0085*min(past_,70.);', 'thick+=open_?0.:.0000072*pow(max(run-70.,0.),2.);')
  swap('08q-rideland.js', 'c*=mix(vec3(1.05,1.025,.985),vec3(.74,.83,.95),cloud*(1.-.6*cover));', 'cloud=smoothstep(.47,.63,textureLod(weather,p.xz*.0062+clock*vec2(-.0042,.0021),1.6).b*.72+textureLod(weather,p.xz*.019+clock*vec2(-.0060,.0030),1.).b*.28);c*=mix(vec3(1.12,1.06,.97),vec3(.50,.58,.72),cloud*(1.-.45*cover));')
  swap('08q-rideland.js', 'float one=.030+.205*rideHigh*rideRidge(turn,2.,7.,.13),two=.022+.135*rideHigh*rideRidge(turn,3.,11.,.47),three=.012+.070*rideHigh*rideRidge(turn,5.,17.,.79);', 'vec2 fDir=vec2(r.x*cos(fTurn)-r.z*sin(fTurn),r.x*sin(fTurn)+r.z*cos(fTurn));vec2 fLine=texture2D(fSkyline,vec2(atan(fDir.y,fDir.x)*.1591549,.5)).rg*2.5-.5;float one=.0175*3.4*fLine.y+.006,two=.0175*3.0*fLine.x+.004,three=-1.;')
}
// "land": "grand" on a shot: the widest map of the game, for armies that stand far apart
{ const f = path.join(kit, 'tools/units/studio.mjs'), t = fs.readFileSync(f, 'utf8'), a = "new Bs({players:8,"; if (t.split(a).length !== 2) throw new Error('studio.mjs has changed'); fs.writeFileSync(f, t.replace(a, a + 'worldSize:window.filmLand||undefined,')) }
const { studio } = await import(pathToFileURL(path.join(kit, 'tools/units/studio.mjs')).href), { given } = await import(pathToFileURL(path.join(kit, 'tools/look/clash.mjs')).href)
const s = await studio({ out: path.join(kit, 'out/film.html'), width: W, height: H }), X = s.X
// "page": the stage of one shot, written down step by step, so that a page can set it up again by itself: out/trailer/TAG/SHOT.html, the battle to watch and to play (live.js)
const tape = []; if (mode === 'page') { const run = s.page.evaluate.bind(s.page), pause = s.page.waitForFunction.bind(s.page); s.page.evaluate = (f, a) => { if (typeof a === 'string') tape.push(a); return run(f, a) }; s.page.waitForFunction = (...a) => { tape.push('@ride'); return pause(...a) } }
const REALMS = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], TURN = 0.53
const at = (r, d) => `C.x+(${r})*${c}+(${d})*${n_},C.z-(${r})*${n_}+(${d})*${c}`
let A = TURN, c = Math.cos(A), n_ = Math.sin(A) // a shot with "square" lies along the squares of the map, as walls do
const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => mix(x, b[i], t)) : typeof a === 'number' ? a + (b - a) * t : a

await X(fs.readFileSync(path.join(here, 'film.js'), 'utf8')); await X(given); await X(fs.readFileSync(path.join(here, 'moves.js'), 'utf8'));
if (book.terrain) {
  const url = (f) => `data:image/${/png$/.test(f) ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64'), scans = Object.fromEntries(['grass', 'dry', 'soil', 'leaf'].map((n) => [n, path.join(root, 'out/trailer/scans', n + '.jpg')]).filter(([, f]) => fs.existsSync(f)))
  if (book.battle) for (const f of ['battle.js', 'battle-view.js']) await X(fs.readFileSync(path.join(here, f), 'utf8') + ';1')
  await X(fs.readFileSync(path.join(here, 'land.js'), 'utf8')); say('terrain', await X(`filmDem(${JSON.stringify(url(path.join(here, book.terrain)))},${JSON.stringify(url(path.join(here, 'skyline.png')))})`), 'ground', await X(`filmScans(${JSON.stringify(Object.fromEntries(Object.entries(scans).map(([n, f]) => [n, url(f)])))})`) || 'made here')
}
 if (book.dress) say('dressed:', await X(fs.readFileSync(path.join(here, book.dress), 'utf8')))

async function stage(shot) {
  A = shot.field?.[2] ?? (shot.square ? 0 : TURN); c = Math.cos(A); n_ = Math.sin(A)
  if (shot.game) return game(shot)
  await s.page.setViewportSize({ width: W, height: H }); await s.page.evaluate(() => { document.body.classList.add('plain'); window.copy?.remove(); window.copy = null })
  await X(`ride.phase&&rideStop(),1`); await X(`delete lab.loop,1`)
  await X(`window.wallFoes=undefined,window.filmLand=${JSON.stringify(shot.land || null)},1`)
  await s.scene({ map: shot.map || 'river', realms: REALMS, time: 20, ...(Array.isArray(shot.field) ? { x: shot.field[0], z: shot.field[1] } : {}) }); if (Array.isArray(shot.field)) await X(`lab.view.view.angle=${A},1`); await s.put([]); await s.time(20) // the clock and the steps of the game agree, or nothing falls down in its own time
  // Trees in the way of the riders or the camera
  if (shot.clear) await X(`(()=>{const g=lab.game,[r0,d0,r1,d1,wide]=${JSON.stringify(shot.clear)},p=[${at('r0', 'd0')}],q=[${at('r1', 'd1')}],x=q[0]-p[0],z=q[1]-p[1],l=x*x+z*z;for(const o of [...g.nodes]){const k=Math.min(1,Math.max(0,((o.x-p[0])*x+(o.z-p[1])*z)/l));if(Math.hypot(o.x-p[0]-k*x,o.z-p[1]-k*z)<wide)g.nav.mark(o,true),o.amount=0,g.objects.delete(o.id)}g.nodes=g.nodes.filter(o=>o.amount>0);g.version++;lab.view.land.cameraChanged=true;return 1})()`)
  if (book.against) await X(`(()=>{const R=${JSON.stringify(REALMS)};for(const t of lab.game.teams)t.alliance=R[t.id]===${JSON.stringify(book.against)}?1:0;const n=lab.game.nav;if(n?.alliances)for(const t of lab.game.teams)n.alliances[t.id]=t.alliance;return 1})()`)
  await X('lab.game.eliminate=()=>{},1') // nobody gives up the war while the camera runs
  if (shot.raze) await X(`(()=>{const g=lab.game,[r0,d0,r1,d1]=${JSON.stringify(shot.raze)};for(const b of [...g.buildings]){const x=b.x-C.x,z=b.z-C.z,r=x*${c}-z*${n_},d=x*${n_}+z*${c};if(r>r0&&r<r1&&d>d0&&d<d1){g.nav.mark(b,true);b.hp=0;g.objects.delete(b.id)}}g.buildings=g.buildings.filter(b=>b.hp>0);g.refresh();g.version++;g.dirty=true;return g.buildings.length})()`).then((n)=>say('buildings left', n))
  const missing = await X(`(()=>{const g=lab.game,bad=[];for(const t of g.teams)t.orders={economy:false,research:false,army:false};const t=g.teams[${REALMS.indexOf(shot.realm || 'vale')}];t.age=4;if(${!!shot.ages})for(const t of g.teams)t.age=4;
    for(const [k,r,d,who] of ${JSON.stringify(shot.town || [])}){const p=[${at('r', 'd')}],T=who?g.teams[${JSON.stringify(REALMS)}.indexOf(who)]:t;T.age=4;try{g.structure(T,k,Math.round(p[0]),Math.round(p[1]),0,true).age=4}catch(e){bad.push(k+': '+e.message)}}return bad.join()})()`)
  if (missing) say('not built:', missing)
  // Walls, towers and what else stands on the squares: [kind, right, down, { realm, life, rot, up: how far it is built }]. "walls": [from, to, down, [gates]]
  const fort = [...(shot.fort || []), ...(shot.walls || []).flatMap(([a, b, d, gates = [], more = {}]) => Array.from({ length: b - a + 1 }, (_, i) => a + i).map((r) => [gates.includes(r) ? 'gate' : 'wall', r + 0.5, d + 0.5, more]))]
  const poor = await X(`(()=>{const g=lab.game,bad=[];window.forts=[];for(const [k,r,d,m={}] of ${JSON.stringify(fort)}){const p=[${at('r', 'd')}],z=Me[k].size,f=v=>Math.round(v-z/2)+z/2,t=g.teams[m.realm?${JSON.stringify(REALMS)}.indexOf(m.realm):${REALMS.indexOf(shot.realm || 'vale')}];t.age=4;try{const b=g.structure(t,k,f(p[0]),f(p[1]),m.rot||0,true);b.age=4;if(m.life)b.hp=b.max*m.life;if(m.up!=null)b.done=false,b.progress=m.up;b.tag=m.tag;forts.push(b)}catch(e){bad.push(k+' '+r+','+d+': '+e.message)}}return bad.join()})()`)
  if (poor) say('not built:', poor)
  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
  let toss = 5; const men = [], own = [], mixed = (g) => { if (!g.mix) return null; let x = (toss = (toss * 16807) % 2147483647) / 2147483647; for (const m of g.mix) { if (x < m[2]) return m; x -= m[2] } return null } // "mix": [[realm, kind, share], ...]: so many in the body are others
  for (const [gi, g] of (shot.men || []).entries()) {
    const turn = (g.turn || 0) * Math.PI / 180, kinds = [].concat(g.kind), gap = g.gap || 0.62, row = g.row || 0.78, loose = g.loose ?? 0.15
    const add = (side, back, i, rank) => { const x = side + rnd() * loose, y = -back + rnd() * loose; const odd = mixed(g); men.push({ team: REALMS.indexOf(odd?.[0] || g.realm || shot.realm || 'vale'), kind: odd?.[1] || kinds[rank % kinds.length], r: (g.at?.[0] || 0) + x * Math.cos(turn) + y * Math.sin(turn), d: (g.at?.[1] || 0) - x * Math.sin(turn) + y * Math.cos(turn), v: i % 4, a: A + turn + rnd() * 0.08, walk: g.speed ? 1 : 0, rank: g.elite || 0 }), own.push(gi) }
    if (g.wedge) for (let q = 0, i = 0; q < g.wedge; q++) for (let k = 0; k <= q; k++) add((k - q / 2) * gap * 2, q * row, i++, k)
    else for (let q = 0; q < g.ranks; q++) for (let f = 0; f < g.files; f++) add((f - (g.files - 1) / 2) * gap, q * row, f + q, q)
  }
  const ids = JSON.parse(await s.put(men)); if (ids.includes(0)) say('NOT PLACED:', [...new Set(men.filter((_, i) => !ids[i]).map((m) => m.kind))].join())
  await X(`(()=>{const g=lab.game,p=[${at(...(shot.anchor || [0, 17]))}],u=g.spawn(g.teams[0],'spearman',p[0],p[1]);u.x=u.px=p[0];u.z=u.pz=p[1];window.anchor=u;
    const ids=${JSON.stringify(ids)},own=${JSON.stringify(own)},G=${JSON.stringify((shot.men || []).map((g) => ({ speed: g.speed || 0, turn: A + (g.turn || 0) * Math.PI / 180, hits: g.hits, storm: g.storm, post: g.post, wait: g.wait || 0, go: g.go, pour: g.pour, ride: g.ride, quiet: g.quiet, level: g.level, glide: g.glide, keep: g.keep, charge: g.charge, kneel: g.kneel, path: g.path, start: g.turn || 0, files: g.files, gap: g.gap || 0.62, row: g.row || 0.78, loose: g.loose ?? 0.15, snake: g.snake, skein: g.skein, holds: g.holds, pokes: g.pokes, mix: !!g.mix, hp: g.hp, doom: g.doom, relief: g.relief, top: g.top, shoots: g.shoots, ram: g.ram, reach: g.reach, backs: g.backs, fights: g.fights, faces: g.faces, horn: g.horn, cheer: g.cheer })))};window.troops=ids.map((id,i)=>({u:g.get(id),g:G[own[i]],o:own[i]})).filter(q=>q.u);
    for(const q of troops)q.x=q.u.x,q.z=q.u.z;const see=g.sight.bind(g);g.sight=()=>{see();g.visible.fill(1)};g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.view.quality=2;lab.view.resize();return 1})()`)
  // "from": the shot looks into the one battle at that second (battle.js), instead of staging men of its own
  if (shot.from != null) say('battle', await X(`battleOpen(${JSON.stringify({ from: shot.from - (shot.pre || 0), turn: A, realms: REALMS, seed: book.battle, lens: mode === 'page' ? null : [shot.eye, shot.eye2 || shot.eye, shot.clearlens ?? 3.6, shot.secs + (shot.pre || 0)] })})`))
  await X('lab.view.scene.traverse(o=>{o.isPoints&&o.geometry.setDrawRange(0,0)}),1') // the pollen over the meadow is as big as a head in a wide picture
  // [crest: down, how high, where the slope begins, half width]
  await X(`(()=>{window.hillMesh?.removeFromParent();window.hillMesh=null;window.filmHill=null;const H=${JSON.stringify(shot.hill && !book.terrain ? shot.hill : null)};if(!H)return 0;const [d0,high,d1,wide]=H,A=${A},c=Math.cos(A),n=Math.sin(A),st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
    const at=(r,d)=>high*st(d1,d0,d)*(1-.55*st(wide*.45,wide,Math.abs(r)))*(1-.8*st(-d0+9,-d0+30,-d))+.35*Math.sin(r*.21+d*.13)*st(d1,d0,d);window.filmHill=(x,z)=>{x-=C.x;z-=C.z;return Math.max(0,at(x*c-z*n,x*n+z*c))};
    const wideHill=wide>60,N=wideHill?240:90,M=wideHill?140:70,g=new li(),pos=[],col=[],idx=[],R0=-wide*1.5,R1=wide*1.5,D0=d1+1,D1=d0-34;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const r=R0+(R1-R0)*i/N,d=D0+(D1-D0)*j/M,x=C.x+r*c+d*n,z=C.z-r*n+d*c,k=.5+.5*Math.sin(r*.7+Math.sin(d*.5)*2)*Math.sin(d*.9+Math.cos(r*.4)*2),h=at(r,d);pos.push(x,h-.02-(h<.03?.1:0),z);if(wideHill){const f=.5+.5*Math.sin(r*1.9+3*Math.sin(d*.31))*Math.sin(d*1.7+2*Math.sin(r*.23)),dry=Math.max(0,Math.sin(r*.17+1.3*Math.sin(d*.09))*Math.sin(d*.13+.8)-.45)*1.5;col.push(.15+.05*k+.03*f+.16*dry,.205+.045*k+.03*f+.07*dry,.058+.015*k+.03*dry)}else col.push(.105+.05*k,.17+.045*k,.045+.015*k)}
    for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,e=a+N+1,f=e+1;idx.push(a,b,e,b,f,e)}g.setAttribute('position',new qt(new Float32Array(pos),3));g.setAttribute('color',new qt(new Float32Array(col),3));g.setIndex(idx);g.computeVertexNormals();const m=new Ms({vertexColors:true});m.side=2;const q=new ci(g,m);q.receiveShadow=true;q.frustumCulled=false;lab.view.scene.add(q);window.hillMesh=q; // (it throws no shadow: the evening sun would leave the whole camp in the dark)
    // Grass on the wide slope, thick near the lens and thin farther off (the meadow of the game lies below, at the foot)
    if(wideHill){let h=91;const R=()=>(h=h*16807%2147483647)/2147483647,e0=${JSON.stringify(shot.eye || [0, 0, 1])},e1=${JSON.stringify(shot.eye2 || shot.eye || [0, 0, 1])},to=${JSON.stringify(shot.to || [0, 1, 0])},dl=Math.hypot(to[0]-e0[0],to[1]-e0[1])||1,fx=(to[0]-e0[0])/dl,fy=(to[1]-e0[1])/dl,B=[],pp=[];
      for(let i=0;i<6;i++){const a=i*1.05,o=.05+.05*(i%3),w=.016+.006*(i%2),hh=.13+.05*((i*7)%3),x=Math.sin(a)*o,z=Math.cos(a)*o,lx=Math.sin(a)*.06,lz=Math.cos(a)*.06;pp.push(x-w*Math.cos(a),0,z+w*Math.sin(a),x+w*Math.cos(a),0,z-w*Math.sin(a),x+lx,hh,z+lz)}
      const gg=new li();gg.setAttribute('position',new qt(new Float32Array(pp),3));gg.setAttribute('normal',new qt(new Float32Array(pp.length).map((_,i)=>i%3===1?1:0),3));
      for(let i=0;i<90000&&B.length<26000;i++){const k=R(),q=1+30*Math.pow(R(),.62),a=R()*6.283,r=e0[0]+(e1[0]-e0[0])*k+Math.sin(a)*q,d=e0[1]+(e1[1]-e0[1])*k+Math.cos(a)*q;if((Math.sin(a)*fx+Math.cos(a)*fy)<.45||at(r,d)<.25)continue;B.push([r,d,(.34+R()*.42)*(1-Math.pow(q/31,2.2)*.92),R()*6.283,R()])}
      if(B.length){const mt2=new Ms({color:0xffffff});mt2.side=2;const I=new Ki(gg,mt2,B.length),mx=new St(),sc=new St(),cl=new et();B.forEach(([r,d,k,a,u],i)=>{mx.makeRotationY(a);sc.makeScale(k,k,k);mx.multiply(sc);mx.setPosition(C.x+r*c+d*n,at(r,d)-.03,C.z-r*n+d*c);I.setMatrixAt(i,mx);cl.setRGB(.20+.12*u,.265+.08*u,.075+.04*u);I.setColorAt(i,cl)});I.receiveShadow=true;I.frustumCulled=false;q.add(I)}}
    // Woods on the slope, a bare crest, and the way down in the middle left open
    {let h=77;const R=()=>(h=h*16807%2147483647)/2147483647,L=[];const many=wide>60?1700:430;for(let i=0;i<many*3.5&&L.length<many;i++){const r=(R()-.5)*2*wide*1.25,d=d1-3-(d1-3-d0-9)*R(),lane=Math.abs(r+3*Math.sin(d*.2))<(wide>60?51:9)+R()*5,clump=Math.sin(r*.33+1)*Math.sin(d*.4+r*.12)>-.25;if(lane||!clump)continue;L.push([r,d,.8+R()*.75,R()*6.28,R()])}
     const crown=new jc(1,1),pine=new li(),pp=[];for(const [y0,y1,w] of[[.25,1.15,.62],[.75,1.65,.48],[1.25,2.2,.32]])for(let i=0;i<7;i++){const a=i/7*6.283,b=(i+1)/7*6.283;pp.push(Math.sin(a)*w,y0,Math.cos(a)*w,Math.sin(b)*w,y0,Math.cos(b)*w,0,y1,0)}pine.setAttribute('position',new qt(new Float32Array(pp),3));pine.computeVertexNormals();
     for(const [geo,pick,cols] of[[crown,(e)=>e<.55,[0x4c6a2c,0x5d7a33,0x6f7f34,0x86803a]],[pine,(e)=>e>=.55,[0x27432a,0x2f4e2f,0x385532]]]){const T=L.filter(t=>pick(t[4])),I=new Ki(geo,new Ms({color:0xffffff}),T.length),mt=new St(),cl=new et();T.forEach(([r,d,k,a],i)=>{const x=C.x+r*c+d*n,z=C.z-r*n+d*c,y=at(r,d);geo===crown?mt.makeScale(k*.85,k*.95,k*.85).setPosition(x,y+k*.95,z):mt.makeScale(k*1.15,k*1.25,k*1.15).setPosition(x,y-.1,z);I.setMatrixAt(i,mt);I.setColorAt(i,cl.setHex(cols[i%cols.length]))});I.castShadow=true;I.receiveShadow=true;I.frustumCulled=false;q.add(I)}}
    return 1})()`)
  if (book.terrain && shot.eye) say('land', await X(`filmCountry(${JSON.stringify({ turn: A, hill: shot.hill, eye: shot.eye, eye2: shot.eye2 || shot.eye, to: shot.to, fov: shot.look?.fov || book.look.fov, meadow: shot.meadow, live: mode === 'page', blades: +(o.blades || 1) })})`))
  // No standard is planted before the lens: whoever stands near the way of the camera carries none
  if (shot.eye && !shot.game) await X(`(()=>{const e=[${[0, .25, .5, .75, 1].map((k) => { const p = mix(shot.eye, shot.eye2 || shot.eye, k); return `[${at(p[0], p[1])}]` }).join()}],ban=window.noFlag=new Set;for(const q of troops)for(const [x,z] of e)if(Math.hypot(q.u.x-x,q.u.z-z)<${shot.clearlens ?? 3.2})ban.add(q.u.id);for(const q of troops)if(q.lens)ban.add(q.u.id);/* "noflag" of the book: realms that stand in for others and must not show their own arms */for(const q of troops)if(${JSON.stringify((book.noflag || []).map((r) => REALMS.indexOf(r)))}.includes(q.u.team))ban.add(q.u.id);if(!qtFlag.men.film){const m=qtFlag.men,set=m.set.bind(m);m.film=1;m.set=(k,v)=>window.noFlag?.has(k)?m:set(k,v)}for(const k of ban)qtFlag.men.delete(k);return ban.size})()`)
  if (shot.stumps === 0) say('stumps away:', await X(`(()=>{const d=lab.view.land.woods?.down||[];for(const m of d)m.position.y=-60,m.updateMatrix(),m.updateMatrixWorld(true);return d.length})()`))
  // "lob": how far bows reach here; they stand behind the line and shoot high
  await X(`(()=>{window.farBows??=Object.fromEntries(['archer','longbow','yeoman','crossbow','arbalest','pavise','yumi','handgunner'].filter(k=>te[k]).map(k=>[k,te[k].range]));for(const k in farBows)te[k].range=(k==='handgunner'?${shot.guns || 0}:${shot.lob || 0})||farBows[k];window.filmLob=${shot.lob ? 9.5 : 0};window.farGun??=te.bombard.range;te.bombard.range=${shot.battery || 0}||farGun;/* "battery": how far the great guns reach here */return 1})()`)
  if (shot.rules) say('orders', await X(`(()=>{const g=lab.game;ckGive(g);let n=0;for(const q of troops){if(q.g.path)continue;if(q.g.post){const b=forts.filter(b=>b.tag===q.g.post||b.kind===q.g.post).sort((a,b)=>a.seats.length-b.seats.length||Math.hypot(a.x-q.x,a.z-q.z)-Math.hypot(b.x-q.x,b.z-q.z))[0];if(b)q.u.manual=true,Wf(g,b,q.u,[b.id]);continue}if(q.g.wait||q.g.storm||q.g.go||q.g.pour||q.g.ride||q.g.charge||q.g.keep===0){q.u.order='hold';continue}const foes=troops.filter(e=>e.o===q.g.hits);if(!foes.length){q.u.order='hold';continue}n+=g.hostile(q.u.team,foes[0].u.team)?1:0;const near=foes.sort((a,b)=>Math.hypot(a.x-q.x,a.z-q.z)-Math.hypot(b.x-q.x,b.z-q.z));g.command(q.u,'attack',near[0].u)}window.sent=new Set;window.moveStep=null;window.filmTick=null;moves(g,${A});let dirt=11;window.cues=${JSON.stringify(shot.cues || [])};const step=${shot.from != null}?battleTick:g.step.bind(g);window.tick0=g.ticks;
    // What the players order, and when: seconds from the first step
    g.step=()=>{const T=(g.ticks-tick0)/10;for(const q of troops){if(sent.has(q)||!(q.u.hp>0)||T<q.g.wait||!(q.g.wait||q.g.storm||q.g.go||q.g.ride))continue;sent.add(q);const near=l=>l.sort((a,b)=>Math.hypot(a.x-q.u.x,a.z-q.u.z)-Math.hypot(b.x-q.u.x,b.z-q.u.z))[0];
        if(q.g.storm){const b=near(forts.filter(b=>b.hp>0&&(b.tag===q.g.storm||b.kind===q.g.storm)));b&&g.command(q.u,'attack',b)}
        else if(q.g.ride){const c=Math.cos(${A}),n=Math.sin(${A}),[r,d]=q.g.ride;g.command(q.u,'march',{x:q.x+r*c+d*n,z:q.z-r*n+d*c})}
        else if(q.g.go){const A=${A},c=Math.cos(A),n=Math.sin(A),[r,d]=q.g.go;g.command(q.u,'march',{x:C.x+r*c+d*n+(q.x-C.x)*.0,z:C.z-r*n+d*c})}
        else{const f=near(troops.filter(e=>e.o===q.g.hits&&e.u.hp>0).map(e=>e.u));f&&g.command(q.u,'attack',f)}}
      // Musketeers on a wall choose a foe and shoot at him for as long as he stands, each in his own time
      if(${shot.guns || 0})for(const q of troops){const u=q.u;if(!q.g.post||!(u.hp>0)||!u.post||T<.2)continue;const f=g.get(u.focus);if(!(f?.hp>0)){q.pick=((q.pick||u.id)*16807)%2147483647;const l=window.wallFoes??=troops.filter(e=>g.hostile(e.u.team,u.team));const e=l[q.pick%l.length];if(e?.u.hp>0&&g.command(u,'attack',e.u)&&!q.aimed){q.aimed=1;u.cd=(u.id%11)*.17}}}
      // Horses at a full gallop tear up the ground
      {const air=lab.view.ln?.air,R=()=>(dirt=dirt*16807%2147483647)/2147483647-.5;if(air)for(const q of troops){const u=q.u,x=u.x-u.px,z=u.z-u.pz,v=Math.hypot(x,z)*10;if(!(u.hp>0)||!te[u.kind].mounted||v<5.5||R()>.12)continue;air.puff(1,u.x-x*5+R()*.6,.10,u.z-z*5+R()*.6,x*2.2+R()*.7,.55+R()*.5,z*2.2+R()*.7,1.5+R()*.9,.30,1.5+R()*.6,R()>0?0xb39c70:0x8f8156,.20)}}
      // "loose": a group of archers holds its arrows until then, and lets them go together
      for(const q of cues)if(q.loose!=null&&T<=q.at)for(const m of troops)if(m.o===q.loose&&m.u.hp>0)m.u.cd=Math.max(m.u.cd,q.at-T+(m.u.id%4)*.05);
      for(const q of cues)if(!q.done&&T>=q.at){q.done=true;const b=forts.find(b=>b.tag===q.fall&&b.hp>0);if(q.fall&&b)g.destroy(b,b.team?0:5),q.was=b;if(q.blow){q.blown=forts.filter(b=>b.tag===q.blow&&b.hp>0)}if(q.rush!=null)for(const m of troops)if(m.o===q.rush&&m.u.hp>0){const f=troops.filter(e=>e.u.team!==m.u.team&&e.u.hp>0&&!e.u.post).map(e=>e.u).sort((a,b)=>Math.hypot(a.x-m.u.x,a.z-m.u.z)-Math.hypot(b.x-m.u.x,b.z-m.u.z))[0];if(q.to){const A=${A},c=Math.cos(A),n=Math.sin(A),r=q.to[0]+(m.u.id%9-4)*.55,d=q.to[1]-m.u.id%5*.7;g.command(m.u,'march',{x:C.x+r*c+d*n,z:C.z-r*n+d*c})}else f&&g.command(m.u,'attack',f)}if(q.burn){const h=forts.find(b=>b.tag===q.burn);h&&(h.hp=h.max*.2)}}
      // "burst": [right, down, height, size]: a ball strikes there
      {const air=lab.view.ln?.air,R=()=>(dirt=dirt*16807%2147483647)/2147483647-.5;if(air)for(const q of cues)if(q.burst&&q.done&&T<q.at+1.1){const raw=air.raw||air.puff.bind(air),[r,d,h,z]=q.burst,A=${A},c=Math.cos(A),n=Math.sin(A),x=C.x+r*c+d*n,y=h,w=C.z-r*n+d*c,t=T-q.at;for(let i=0;i<(t<.35?12:3);i++){const a=R()*6.283,v=(R()+.6)*2.2*z;raw(0,x+R()*.5,y+R()*.4,w+R()*.5,Math.sin(a)*v,(1.2+2.4*(R()+.5))*z,Math.cos(a)*v,.9+(R()+.5)*1.2,.35*z,1.5*z,[0xcbb68c,0xa8926c,0x8d7656][i%3],t<.35?.62:.25)}if(!q.st&&window.filmStones)q.st=filmStones([{x,z:w,id:1,small:1,h}],T-${shot.pre || 0})}}
      // "blow": a mine. Fire and earth first; behind them the wall is gone at once, it does not sink
      {const air=lab.view.ln?.air,R=()=>(dirt=dirt*16807%2147483647)/2147483647-.5;if(air)for(const q of cues)if(q.blown&&T<q.at+2.6){if(q.hush&&q.gone)continue;const t=T-q.at;if((t>=.18||q.hush)&&!q.gone){q.gone=1;for(const b of q.blown){g.nav.mark(b,true);b.hp=0;g.objects.delete(b.id)}for(const b of q.blown)if(window.filmRubble){b.heap=filmRubble(b)}g.buildings=g.buildings.filter(b=>b.hp>0);g.refresh();g.version++;g.dirty=true}
        if(q.hush)continue; // (it happened long ago)
        // The earth goes up in a column that widens at the top, dark at first; low clouds roll out from its foot
        const raw=air.raw||air.puff.bind(air),nb=q.blown.length;for(const b of q.blown){const mid=1-Math.abs(q.blown.indexOf(b)-(nb-1)/2)/nb*1.3;
          if(t<.09){raw(6,b.x+1.1,.8,b.z,0,0,0,.18,2.2*mid+.8,4.4*mid+1,0xffffff,.9);for(let i=0;i<6;i++)raw(3,b.x+1+R()*.6,.4+R()*.5,b.z+R(),1.5+R()*3,3+8*(R()+.5)*mid,R()*5,.4+.3*(R()+.5),.6,.14,0xffffff,.95)}if(t<.22)for(let i=0;i<20;i++){const a=R()*6.283,v=(R()+.5)*3;raw(0,b.x+.95+R()*.7,.1+(R()+.5)*(t<.09?2.3:1.2),b.z+R()*1.3,Math.abs(Math.sin(a)*v)+.6,(2.0+9.5*(R()+.5))*mid,Math.cos(a)*v,1.1+(R()+.5)*1.1,.75+.5*(R()+.5),1.8+1.3*(R()+.5),[0x3a2c20,0x54402e,0x7a4a26,0x42352a,0x8e5426,0x4a3a2c][i%6],.72)}
          if(t<.7)for(let i=0;i<9;i++){const a=R()*6.283,v=(R()+.5)*1.5,up=(1.8+9.2*(R()+.5)*mid)*(1-t*.9);raw(0,b.x+R()*1.1,.3+(R()+.5)*1.2,b.z+R()*1.1,Math.sin(a)*v,up,Math.cos(a)*v,1.9+(R()+.5)*2.4,.9,2.8+(R()+.5)*2.0,[0x3d332a,0x5c4d3c,0x7a6850,0x4a3d30][i%4],.62)}
          if(t<2.2)for(let i=0;i<4;i++){const a=R()*6.283,v=(t<.6?3.2:1)*(R()+.6);raw(0,b.x+R()*1.6,.35,b.z+R()*1.6,Math.sin(a)*v,.35+.4*(R()+.5),Math.cos(a)*v,2.2+(R()+.5)*1.8,.8,2.4,i%2?0x8f7d63:0x6f5f4b,.40*Math.max(0,1-t/2.3)+.04)}}
        if(!q.stones&&window.filmStones)q.stones=filmStones(q.blown,T-${shot.pre || 0})}}
      // Stone that comes down throws up far more dust than the game, seen from high above, needs
      const air=lab.view.ln?.air,R=()=>(dirt=dirt*16807%2147483647)/2147483647-.5;if(air)for(const q of cues)if(q.was&&T<q.at+2.2){const b=q.was,z=b.size,k=1-(T-q.at)/2.4;for(let i=0;i<Math.round(10+z*9);i++){const a=R()*6.283,r=z*(.1+(R()+.5)*.6),up=R()+.5;air.puff(1,b.x+Math.sin(a)*r,.05+up*up*z*.7*k,b.z+Math.cos(a)*r,Math.sin(a)*(.3+z*.3),.25+up*.8,Math.cos(a)*(.3+z*.3),1.8+R()*1.4,.22*Math.sqrt(z),(.7+up*.5)*Math.sqrt(z),i%3?0xf0cf98:0xcaa877,.30*k+.05)}}
      window.moveStep?.(T,true);step();window.moveStep?.(T);
      // "pour": [second, tiles a second, line]: a group that runs straight on through a gap and spreads out behind that line, whatever stands beside it
      // "kneel": down until that second, then up again to load
      for(const q of troops)if(q.g.kneel&&q.u.hp>0){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m);if(k)k.kneel=Math.min(1,Math.max(0,(q.g.kneel-T)/.5+.5))}
      // "keep": [forward, aside]: a man leaves his place in the ranks no further than that, so two lines meet and do not mix
      // Who holds his place looks for the nearest man he can reach, again and again
      if(g.ticks%6===0)for(const q of troops)if(q.g.keep&&q.g.hits!=null&&te[q.u.kind].range<2.2&&q.u.hp>0&&!q.u.swing){const h=q.g.hits,foe=troops[h]&&g.get(q.u.target);if(foe&&foe.hp>0&&Math.hypot(foe.x-q.u.x,foe.z-q.u.z)<1.2)continue;let best=null,least=9;for(const e of troops)if(e.u.team!==q.u.team&&e.u.hp>0){const w=Math.hypot(e.u.x-q.u.x,e.u.z-q.u.z);if(w<least)least=w,best=e.u}best&&g.command(q.u,'attack',best)}
      for(const q of troops)if(q.g.keep&&q.u.hp>0){const u=q.u,a=q.g.turn,S=Math.sin(a),K=Math.cos(a),x=u.x-q.x,z=u.z-q.z,f=x*S+z*K,l=x*K-z*S,F=Math.min(q.g.keep[0],Math.max(-.7,f)),L=Math.min(q.g.keep[1],Math.max(-q.g.keep[1],l));if(F!==f||L!==l){const nx=q.x+S*F+K*L,nz=q.z+K*F-S*L;if(Math.hypot(nx-u.px,nz-u.pz)<.02){u.px=nx;u.pz=nz;if(!u.swing&&u.action==='walk')u.action='idle'}u.x=nx;u.z=nz;u.vx=u.x-u.px;u.vz=u.z-u.pz}}
      // "charge": [second, tiles a second, groups]: riders at a full gallop. Whom they ride into goes down; every man costs a rider speed, and when he has none left he fights on by the rules
      for(const q of troops)if(q.g.charge&&q.u.hp>0&&!q.spent){const u=q.u,a=q.g.turn,[t0,v0,who]=q.g.charge,S=Math.sin(a),K=Math.cos(a);if(q.v==null)q.v=0,q.cx=u.x,q.cz=u.z,q.lag=(u.id%5)*.06;
        if(T>=t0+q.lag)q.v=Math.min(v0*(1+(u.id%7-3)*.015),q.v+v0*.14)*(q.slow??1);u.px=q.cx;u.pz=q.cz;q.cx+=S*q.v*.1;q.cz+=K*q.v*.1;u.x=q.cx;u.z=q.cz;u.vx=u.x-u.px;u.vz=u.z-u.pz;u.angle=u.front=a;u.cd=9;u.swing=null;u.target=0;u.action=q.v>.1?'walk':'idle';u.walk=(q.walk0??=u.walk||0)+(q.way=(q.way||0)+q.v*.1);
        for(const e of troops){if(!who.includes(e.o)||!(e.u.hp>0))continue;const x=e.u.x-u.x,z=e.u.z-u.z,f=x*S+z*K,l=x*K-z*S,pike=e.u.kind==='pikeman';if(f>-.1&&f<(pike?1.5:.95)&&Math.abs(l)<.5){if(pike){q.stuck=(q.stuck||0)+1;q.slow=.45;if(q.stuck===1&&u.id%3===0)g.hurt(u,999,e.u.team,e.u)}else{g.hurt(e.u,999,u.team,u);q.hits=(q.hits||0)+1;q.slow=1-.045*q.hits}break}}
        if(q.v<1&&(q.stuck||q.hits)){q.spent=true;const f=troops.filter(e=>who.includes(e.o)&&e.u.hp>0).map(e=>e.u).sort((m,n)=>Math.hypot(m.x-u.x,m.z-u.z)-Math.hypot(n.x-u.x,n.z-u.z))[0];u.cd=.2;f&&g.command(u,'attack',f)}}
      // "glide": tiles a second straight on, the way the group faces, while each man shoots by the rules at whom he likes
      for(const q of troops)if(q.g.glide&&q.u.hp>0){const u=q.u,v=q.g.glide*(1+(u.id%7-3)*.006),a=q.g.turn,w=k=>[q.x+Math.sin(a)*v*k,q.z+Math.cos(a)*v*k],p=w(T),n=w(T+.1);u.px=p[0];u.pz=p[1];u.x=n[0];u.z=n[1];u.vx=n[0]-p[0];u.vz=n[1]-p[1];u.angle=u.front=a;if(u.swing)u.swing.mobile=true;u.action='walk';u.walk=(q.walk0??=u.walk||0)+(q.way=(q.way||0)+v*.1)}
      for(const q of troops)if(q.g.cheer&&q.u.hp>0){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m),[a,b]=q.g.cheer,w=(q.u.id%7)*.11;if(k)k.cheer=Math.max(0,Math.min(1,(T-a-w)/.35,(b-T)/.4))}
      // "level": they keep their pikes down while they walk forward
      for(const q of troops)if(q.g.level){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m);if(k)k.pikesDown=true}
      for(const q of troops)if(q.g.quiet!=null){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m);if(k)k.quiet=T>=q.g.quiet}
      // a drawn sabre is swung over the head in the charge
      for(const q of troops)if(q.u.kind==='rider'&&q.g.mix&&q.u.hp>0){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m),v=Math.hypot(q.u.x-q.u.px,q.u.z-q.u.pz)*10,w=.5+.5*Math.sin(T*3.1+q.u.id*1.7);if(k)k.cheer=(k.cheer||0)+((v>4?.35+.65*w:0)-(k.cheer||0))*.35}
      for(const q of troops)if(q.g.horn&&q.u.hp>0){const m=lab.view.models.get(q.u.id),k=m&&l0.get(m),[a,b]=q.g.horn;if(k)k.horn=Math.max(0,Math.min(1,(T-a)/.6,(b-T)/.5))}
      for(const q of troops)if(q.g.pour&&q.u.hp>0){const [t0,v,line]=q.g.pour,u=q.u,A=${A},c=Math.cos(A),n=Math.sin(A),on=k=>{const go=Math.max(0,k-t0-(u.id%5)*.03)*v*(1+(u.id%7-3)*.02),x=q.x-C.x,z=q.z-C.z,r=x*c-z*n,d=x*n+z*c-go,w=Math.max(0,line-d),R=1+(r-1)*(1+w*.42);return [C.x+R*c+d*n,C.z-R*n+d*c]},a=on(T),b=on(T+.1),s=Math.hypot(b[0]-a[0],b[1]-a[1]);u.px=a[0];u.pz=a[1];u.x=b[0];u.z=b[1];u.vx=b[0]-a[0];u.vz=b[1]-a[1];u.cd=9;u.target=0;if(s>.01){u.swing=null;u.action='walk';u.angle=u.front=Math.atan2(u.vx,u.vz);u.walk=(q.walk0??=u.walk||0)+(q.way=(q.way||0)+s)}else u.action='idle'}};
    for(let i=0;i<${Math.round((shot.pre || 0) * 10)};i++){g.step();g.winner=null;g.events.length=0}return n+' attack'})()`))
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
async function game(shot) { // the real game with its own screen, in one of its own ready battles
  await s.page.setViewportSize({ width: 1920, height: 816 }); await s.page.evaluate(() => document.body.classList.remove('plain'))
  await X(`(()=>{const p=${shot.game}();lab.loadGame(p,p.game);window.filmView={...p.view};${shot.where === 'home' ? 'Object.assign(filmView,{x:p.game.me.home.x,z:p.game.me.home.z});' : ''}lab.game.spectating=false;lab.paused=false;lab.select((p.groups[${shot.group || 1}]||[]).map(id=>p.game.get(id)).filter(Boolean));${shot.first || ''};lab.view.quality=2;lab.view.resize();window.real=Object.getPrototypeOf(lab).loop;lab.loop=()=>{};lab.moveCamera=()=>{};lab.acc=0;lab.last=1e6;window.clock=0;window.did=new Set;const g=lab.game;for(let i=0;i<${Math.round((shot.pre || 0) * 10)};i++){g.step();g.winner=null}return 1})()`)
}
async function frame(shot, t, type = 'image/png') {
  if (shot.game) {
    const k = Math.min(1, Math.max(0, t / shot.secs)), v = mix(shot.view, shot.view2 || shot.view, shot.ease ? k * k * (3 - 2 * k) : k)
    await X(`(()=>{const v=lab.view;clock=Math.max(clock,${t});${(shot.does || []).map(([at, js], i) => `if(${t}>=${at}&&!did.has(${i})){did.add(${i});${js}}`).join('')};Object.assign(v.view,{x:filmView.x+(${v[0]}),z:filmView.z+(${v[1]}),span:${v[2]},pitch:${v[3] || 0.85},angle:${v[4] || 0.03}});v.syncCamera();lab.game.winner=null;real.call(lab,1e6+clock*1000);
      // Chrome drops the picture of the world before it can be photographed with the screen round it: a copy stands in its place
      const w=v.gl.domElement,i=window.copy??=(()=>{const i=new Image;i.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none';w.after(i);return i})();i.style.zIndex=getComputedStyle(w).zIndex;i.src=w.toDataURL('image/jpeg',.96);return 1})()`)
    await s.page.evaluate(() => window.copy.decode())
    return 'data:image/jpeg;base64,' + (await s.page.screenshot({ type: 'jpeg', quality: 95 })).toString('base64')
  }
  t = shot.slow ? t * shot.slow : t
  const k = Math.min(1, Math.max(0, t / (shot.secs * (shot.slow || 1)))), e = shot.ease ? k * k * (3 - 2 * k) : k, V = { ...book.look, ...shot.look }, look = shot.look2 ? Object.fromEntries(Object.entries(V).map(([a, v]) => [a, a in shot.look2 ? mix(v, shot.look2[a], e) : v])) : V
  const eye = mix(shot.eye, shot.eye2 || shot.eye, e), to = mix(shot.to, shot.to2 || shot.to, e), g = shot.men?.[shot.follow], go = g ? g.speed * t : 0, turn = (g?.turn || 0) * Math.PI / 180, dr = Math.sin(turn) * go, dd = Math.cos(turn) * go
  // A blow that shakes the ground: "jolt": [second, how hard]
  if (shot.jolt) { const j = t - shot.jolt[0]; if (j > 0 && j < 1.6) { const q = shot.jolt[1] * Math.exp(-j * 3.4); eye[2] += q * 0.09 * Math.sin(j * 61); to[2] += q * 0.16 * Math.sin(j * 53 + 1); to[0] += q * 0.12 * Math.sin(j * 47 + 2) } }
  // A camera carried along on horseback
  const sh = shot.shake || 0, w = (a, b, p) => Math.sin(t * a + p) * 0.6 + Math.sin(t * b + p * 2.3) * 0.4; eye[2] += sh * 0.05 * w(17, 29, 0.4), to[2] += sh * 0.05 * w(19, 31, 1.7), to[0] += sh * 0.05 * w(13, 23, 2.9)
  if (shot.plain) return X(`(()=>{const v=lab.view,q=v.view,p=[${at(to[0], to[1])}],n=Math.max(0,${t}-clock);clock=${t};Object.assign(q,{x:p[0],z:p[1],span:${mix(shot.span, shot.span2 || shot.span, e)},pitch:.765,angle:${A}});v.syncCamera();lab.game.winner=null;real.call(lab,1e6+clock*1000);return v.gl.domElement.toDataURL('${type}',.94)})()`)
  return X(`(()=>{const F=cine,v=lab.view,e=[${at(eye[0] + dr, eye[1] + dd)}],l=[${at(to[0] + dr, to[1] + dd)}];F.eye=[e[0],${eye[2]},e[1]];F.look=[l[0],${to[2]},l[1]];Object.assign(F,${JSON.stringify(look)});F.sunYaw=${A}+Math.PI+(${look.sun})*Math.PI/180;F.sunUp=${look.up}*Math.PI/180;F.f24=${Math.round(t * FPS)};
    ${shot.rules ? `{const n=Math.max(0,${t}-clock);clock=${t};window.filmTick?.(${t});ride.dt=0;lab.paused=false;lab.game.winner=null;real.call(lab,1e6+clock*1000)}` : `{const a=march(${t}+(${shot.start || 1}));ride.dt=0;hooves(${shot.hooves || 0});v.draw(lab.game.time,a,1/${FPS},lab)}`}
    return v.gl.domElement.toDataURL('${type}',.94)})()`)
}
const save = (f, u) => fs.writeFileSync(path.join(out, f), Buffer.from(u.split(',')[1], 'base64'))
let bad = 0
for (const name of names) {
  const shot = book.shots[name]
  try {
    await stage(shot)
    if (mode === 'page') {
      const look = { ...book.look, ...shot.look }, safe = (t) => t.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--'), html = fs.readFileSync(path.join(kit, 'out/film.html'), 'utf8'), f = path.join(out, name + '.html')
      fs.writeFileSync(f, html.replace(/<script>/g, '<script type="text/plain" data-game>').replace(/<head[^>]*>/i, (h) => h + '<script>if(!/notitle/.test(location.hash))location.hash="notitle";for(const t of ["keydown","keyup","pointerdown","pointermove","pointerup","pointercancel","wheel","contextmenu"])window.addEventListener(t,e=>{e.stopImmediatePropagation();window.liveInput?.(e)},{capture:true,passive:false})</script>').replace(/<title>[^<]*<\/title>/i, '<title>Vienna 1683: the battle</title><meta name="claude:search" content="A 3D battle to watch and to play, drawn with three.js: the relief of Vienna in 1683 with the Winged Hussars. Fly freely over the field while almost two thousand soldiers fight, lose heart and flee, or command the nine banners of hussars from a live map and choose the moment of the charge. A strategy game and battle simulation in golden evening light.">').replace(/<\/body>\s*<\/html>\s*$/i, '') + `\n<script>const LOOK=${JSON.stringify(look)},TAPE=${safe(JSON.stringify(tape))};\n${safe(fs.readFileSync(path.join(here, 'live.js'), 'utf8'))}</script></body></html>`); say(name, tape.length + ' steps', (fs.statSync(f).size / 1e6).toFixed(1) + ' MB'); continue
    }
    // How does everybody move? The fight without pictures: out/trailer/TAG/SHOT.json for check.py
    if (mode === 'check') {
      const ticks = Math.round(shot.secs * (shot.slow || 1) * 10)
      const log = JSON.parse(await X(`(()=>{const g=lab.game,out=[],c=Math.cos(${A}),n=Math.sin(${A}),kinds={};let last=null;const swings=new Map;for(let i=0;i<${ticks};i++){g.step();g.winner=null;const row=[];for(const q of troops){const u=q.u;if(!(u.hp>0))continue;kinds[q.o]=u.kind;const x=u.x-C.x,z=u.z-C.z;row.push([u.id,q.o,+(x*c-z*n).toFixed(3),+(x*n+z*c).toFixed(3),+(u.angle-(${A})).toFixed(3),u.action[0],u.swing?1:0,+Math.hypot(u.px-u.x,u.pz-u.z).toFixed(4),+(u.px).toFixed(3),+(u.pz).toFixed(3),+(u.x).toFixed(3),+(u.z).toFixed(3)])}out.push(row)}return JSON.stringify({kinds,mounted:Object.fromEntries(Object.entries(kinds).map(([o,k])=>[o,te[k].mounted?1:0])),ticks:out,pre:${Math.round((shot.pre || 0) * 10)}})})()`))
      const cam = (k) => [mix(shot.eye, shot.eye2 || shot.eye, k), mix(shot.to, shot.to2 || shot.to, k)]
      fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify({ ...log, cams: [0, 0.5, 1].map(cam), fov: shot.look?.fov || book.look.fov })); say(name, 'checked'); continue
    }
    if (shot.rules && (mode === 'still' || shot.blaze)) await frame(shot, 0) // what falls must have been seen standing
    // Near the lens each ball of smoke is seen for itself: more of them, larger and thinner, make one cloud
    if (!shot.game) await X(`(()=>{const a=lab.view.ln?.air;if(!a||a.soft)return 0;a.soft=true;const old=a.puff.bind(a);a.raw=old;const _=0,R=()=>Math.random()-.5;a.puff=(k,x,y,z,vx,vy,vz,life,from,to,tint,alpha,...m)=>{if(window.filmHill&&y<6)y+=filmHill(x,z);/* dust and powder rise from the slope, too */if(k===0&&tint===0xdad6ce){old(k,x,y,z,vx,vy,vz,life*2.6,from*1.4,to*2.1,0xe6e0d6,alpha*.8,...m);return}/* powder smoke hangs in the air */if(k!==4&&k!==0)return old(k,x,y,z,vx,vy,vz,life,from,to,tint,alpha,...m);for(let i=0;i<4;i++)old(0,x+R()*from*1.6,y+R()*.7,z+R()*from*1.6,vx+.22+R()*.25,vy*(1+R()*.4),vz+R()*.25,life*.8,from*1.7,to*1.5,0x57504a,alpha*.24,...m)};return 1})()`)
    // Fires grow only while somebody looks: here they have burnt for a while when the shot begins
    if (shot.blaze) await X(`(()=>{const v=lab.view,s=v.ln,now=s.air.now;for(let i=0;i<${shot.blaze * 10};i++){s.air.now=now-${shot.blaze}+i*.1;lnCheckFires(v,s);lnBlaze(v,s,.1)}s.air.now=now;return 1})()`)
    if (mode === 'still' && shot.game) { let q = 0; for (const t of shot.stills) { for (; q < t; q += 0.1) await X(`(()=>{lab.game.step();lab.game.winner=null;return 1})()`); await X(`clock=${t},lab.acc=0,lab.last=1e6+${t}*1000,1`); await frame(shot, t); save(`${name}-${t}.jpg`, await frame(shot, t)); say(name, t) } }
    else if (mode === 'still') for (const t of shot.stills || [shot.secs / 2]) {
      // By the rules the fight has to be played up to the moment; otherwise a few pictures bring legs and cloth into their stride
      if (shot.rules) { for (let q = Math.max(0, await X('clock')) + 0.1; q < t * (shot.slow || 1); q += 0.1) await X(`(()=>{const g=lab.game;clock=${q};lab.acc=0;lab.last=1e6+clock*1000;g.step();g.winner=null;return 1})()`); for (let i = +(o.warm || 4); i > 0; i--) await frame(shot, Math.max(await X('clock') / (shot.slow || 1), t - i / FPS)) }
      else for (let i = +(o.warm || 5); i > 0; i--) await frame(shot, t - i / FPS)
      save(`${name}-${t}.png`, await frame(shot, t)); say(name, t)
    } else {
      const all = Math.round(shot.secs * FPS), from = +(o.from || 0), to = Math.min(all, +(o.to || all)), dir = path.join(out, name); fs.mkdirSync(dir, { recursive: true })
      for (const f of fs.readdirSync(dir)) if (/^\d+\.jpg$/.test(f) && parseInt(f) >= all) fs.rmSync(path.join(dir, f)) // left from a longer take
      if ((shot.rules || shot.game) && from) throw new Error('a shot by the rules is played from its beginning')
      if (!shot.game) for (let i = 0; i < 6; i++) { await frame(shot, 0); await s.page.waitForTimeout(60) } // the clouds are painted while the first pictures are drawn; nobody shall see them appear
      const slip = [[], []]
      for (let f = shot.rules || shot.game ? 0 : from - 24; f < to; f++) { // a second before the first picture brings legs and cloth into their stride
        const u = await frame(shot, f / FPS, 'image/jpeg'); if (f >= from) save(`${name}/${String(f).padStart(4, '0')}.jpg`, u)
        if (!shot.rules && !shot.game) { const l = JSON.parse(await X('filmLegs()')); if (f > from) l.forEach((v, i) => slip[i].push(...v.map(Math.abs))) }
      }
      for (const [i, who] of ['horses', 'men on foot'].entries()) if (slip[i].length) { const v = slip[i].sort((a, b) => a - b), q = (k) => v[Math.floor((v.length - 1) * k)]; say(name, `${who}: legs and ground differ by ${q(0.5).toFixed(2)} cm a picture, ${q(0.99).toFixed(2)} at the 99th of 100, ${q(1).toFixed(2)} at most`); if (q(0.99) > 3) throw new Error('they slide') }
      if (fs.readdirSync(dir).filter((f) => /^\d+\.jpg$/.test(f)).length === all) { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, name + '.mp4')], { encoding: 'utf8' }); if (r.status !== 0) throw new Error(r.stderr || r.error?.message || 'ffmpeg failed') }
      say(name, `${to - from} frames of ${all}`)
    }
  } catch (e) { bad = 1; say(name, 'FAILED', e.message.slice(0, 900)) }
}
const errors = [...new Set(s.errors)]; say(errors.length + ' page errors', errors.slice(0, 3).join('\n').slice(0, 1500))
await s.close(); process.exit(bad || errors.length ? 1 : 0)
