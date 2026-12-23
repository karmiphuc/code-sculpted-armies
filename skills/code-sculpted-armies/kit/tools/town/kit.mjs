// The whole kit on one lawn: every part of 04ta-parts.js with a soldier beside it, in rows, with its name. Look here before you build a part of your own.
// node tools/town/kit.mjs TAG ['{"rows":["walls","roofs","south"],"far":false,"time":20,"span":15}'] [src]     Pictures: shots/town/TAG/ROW.jpg
// "near": true: larger, a few parts to a picture. "eye": true: every part through a man's eyes, side: from how far round (0 the front, 0.5 a little from the right), away: steps. "only": "dome" takes the parts with that word in their name.
import fs from 'node:fs'
import { studio } from '../units/studio.mjs'
const [tag = 'kit', json = '{}', src = 'src'] = process.argv.slice(2)
const o = { rows: ['stuff', 'walls', 'round', 'arches', 'openings', 'roofs', 'domes', 'tops', 'south', 'cloth', 'yard', 'yard2'], far: false, time: 20, span: 13, realm: 'vale', dye: '#2871c4', map: 'river', near: false, eye: false, side: 0.45, away: 2.7, only: '', ...JSON.parse(json) }
// name: [width it needs, what is drawn]
const ROWS = {
  stuff: ['rubble', 'ashlar', 'plaster', 'brick', 'mud', 'oak', 'board', 'cobble', 'rock', 'soil', 'turf', 'lacquer', 'glaze', 'gilt', 'iron', 'cloth'].map((k, i) => [k, 1.1, `p.use('${k}',${[0xa69c87, 0xb9ad95, 0xdccfb0, 0xa0634a, 0xc2a47a, 0x5c4833, 0x7a664b, 0x9b917e, 0x7a766d, 0x7d6a50, 0x6a7a40, 0x7a2f22, 0x3e7f86, 0xc79a3e, 0x55585a, 0xc0a878][i]}),p.box(0,0,0,.9,1.4,.9)`]),
  walls: [
    ['wall + quoins + foot', 2.6, `p.use('rubble',0xa69c87),p.foot(2,1.4,.4,.12,.86),p.room(2,1.4,1.7,(l,k)=>k?[]:[{x:0,y:0,w:.7,h:1.35,arch:'round',as:'door',dye:1}]),p.use('ashlar',0xb5aa94),p.quoins(2,1.4,1.7)`],
    ['block, jetty, roof', 2.8, `p.block(2,1.4,[{h:1.4,stuff:['ashlar',0xb9ad95],open:k=>k?[]:[{x:-.4,y:0,w:.62,h:1.25,as:'door',arch:'point',dye:1},{x:.5,y:.5,w:.5,h:.5,as:'window',shutters:1}]},{h:1.1,jet:.16,jetSides:'f',stuff:['plaster',0xdccfb0],frame:{bays:3,rails:[.5],brace:'arch'},open:k=>k?[]:[{x:0,y:.3,w:.5,h:.5,as:'window'}]}],{cover:['slate',0x71746f],rise:1.1})`],
    ['frame: foot, head, cross', 3.4, `['foot','head','cross'].forEach((b,i)=>p.at(i*1.05-1.05,0,0,()=>{p.use('plaster',0xdccfb0),p.wall(1,1.5),p.frame(1,1.5,{bays:2,brace:b})}))`],
    ['studs, gableFrame', 1.8, `p.use('plaster',0xc9ae7c),p.wall(1.5,1.4),p.studs(1.5,1.4),p.at(0,1.4,0,()=>{p.use('plaster',0xc9ae7c),p.gable(1.5,.9),p.gableFrame(1.5,.9)})`],
    ['round tower, cone, slots', 1.8, `p.round(.6,2.6,{stuff:['rubble',0xa69c87],trim:['ashlar',0xb9b1a0],strings:[1.3],slits:[[.4,.7],[-.3,1.7]],top:'cone',rise:1.3,cover:['slate',0x656a69]})`],
    ['round tower, teeth, crosses, door', 1.8, `p.round(.6,2.6,{stuff:['ashlar',0xb7ab94],trim:['ashlar',0xc4b8a0],strings:[1.5],slit:'cross',slits:[[.9,.7],[.1,1.75],[-.7,.8]],top:'teeth',open:[{a:.1,y:0,w:.5,h:1.2,arch:'round',as:'door',dye:1}]})`],
    ['round tower, gun ports', 1.8, `p.round(.7,1.9,{stuff:['ashlar',0xb7ab94],strings:[1.1],slit:'gun',slits:[[.9,.5],[.1,.5],[-.7,.5]],top:'teeth'})`],
    ['buttress, rock', 2.2, `p.use('ashlar',0xb5aa94),p.at(-.5,0,0,()=>p.buttress(.3,.5,1.8)),p.at(.5,0,0,()=>p.rock(1.1,1,1.3))`]],
  round: [
    ['mill: roundWall, top, door, windows', 2.6, `p.use('rubble',0xa69c87),p.roundWall(1.0,2.8,{top:.68,seg:18,open:[{a:0,y:0,w:.62,h:1.28,arch:'round',as:'door',dye:1,ring:['ashlar',0xbfb49d,{size:.12}]},{a:.75,y:.8,w:.34,h:.5,arch:'round',as:'window',stone:true},{a:.05,y:1.75,w:.32,h:.46,arch:'round',as:'window',stone:true},{a:-.8,y:1.2,w:.3,h:.44,as:'window',stone:true}]})`],
    ['minaret: prof, foil door', 1.8, `p.use('brick',0xc39a68),p.roundWall(.55,3.4,{prof:[[.62,0],[.55,.3],[.46,1.8],[.40,3.4]],seg:18,open:[{a:0,y:0,w:.5,h:1.2,arch:'four:.5',as:'door',ring:['glaze',0x3e7f86,{size:.07}]},{a:.5,y:1.9,w:.18,h:.5,arch:'ogee',as:'dark'},{a:-.6,y:1.5,w:.18,h:.5,arch:'ogee',as:'dark'},{a:0,y:2.5,w:.24,h:.46,arch:'horse',as:'dark'}]})`],
    ['apse: arc', 2.2, `p.use('ashlar',0xbcb099),p.roundWall(.95,1.9,{arc:Math.PI,from:-Math.PI/2,seg:12,open:[-.95,0,.95].map(a=>({a,y:.6,w:.34,h:.9,arch:'point:1.1',as:'window',stone:true,ring:['ashlar',0xc9bea8,{size:.08}]}))}),p.use('slate',0x71746f),p.at(0,1.9,0,()=>p.cone(.95,.8,{flare:0}))`],
    ['stair turret, slots', 1.2, `p.use('ashlar',0xb9ad95),p.roundWall(.36,3,{seg:12,open:[{a:.3,y:0,w:.42,h:1.15,arch:'point',as:'door',dye:1},...[1.5,2,2.5].map((y,i)=>({a:.2+i*.35,y,w:.05,h:.3,as:'slit',deep:.08}))]}),p.use('slate',0x71746f),p.at(0,3,0,()=>p.cone(.36,.8,{eave:.08,flare:.05,tall:.13}))`],
    ['prism: 8 sides, lean', 1.8, `p.use('ashlar',0xcbbfa4),p.prism(8,.62,2.2,(l,k)=>k%2?[{x:0,y:1.1,w:.2,h:.6,arch:'foil:3',as:'dark'}]:k?[]:[{x:0,y:0,w:.36,h:1.15,arch:'horse',as:'door'}],{lean:.1}),p.use('tile',0xa85a3c),p.at(0,2.2,0,()=>p.cone(.54,.7,{sides:8,flare:.04,eave:.1}))`],
    ['room with lean', 2.4, `p.use('mud',0xc2a47a),p.room(2,1.6,1.9,(l,k)=>k?[{x:0,y:1,w:.2,h:.3,as:'dark'}]:[{x:0,y:0,w:.6,h:1.25,as:'door',dye:1},{x:.6,y:.9,w:.24,h:.36,as:'dark'}],{lean:.22}),p.at(0,1.9,0,()=>p.sides(1.56,1.16,l=>p.merlons(l)))`]],
  arches: [
    ['round, flat', 2.2, `['round','flat'].forEach((a,i)=>p.at(i*1-.5,0,0,()=>{p.use('ashlar',0xb9ad95),p.wall(1,1.8,{open:[{x:0,y:0,w:.62,h:1.3,arch:a,as:'door',deep:.16,ring:['ashlar',0xc4b9a2,{}]}]})}))`],
    ['point, point:1.2, four', 3.2, `['point','point:1.2','four'].forEach((a,i)=>p.at(i*1-1,0,0,()=>{p.use('ashlar',0xb9ad95),p.wall(1,1.8,{open:[{x:0,y:0,w:.62,h:1.36,arch:a,as:'door',deep:.16,dye:i===1?1:0,ring:i?['ashlar',0xc4b9a2,{}]:null}]})}))`],
    ['horse, foil:5, foil:3, ogee, four:.6', 5.2, `['horse','foil:5','foil:3','ogee','four:.6'].forEach((a,i)=>p.at(i*1-2,0,0,()=>{p.use('plaster',0xdccfb0),p.wall(1,1.9,{open:[{x:0,y:0,w:.66,h:1.36,arch:a,as:'door',deep:.16,ring:i===0?['ashlar',0xd8cdb4,{hex2:0xa0503a,size:.13}]:i===1?['ashlar',0xd2c4a4,{size:.15}]:null}]})}))`],
    ['windows: horse, foil, ogee, disc', 4.2, `['horse','foil:5','ogee','disc'].forEach((a,i)=>p.at(i*1-1.5,0,0,()=>{p.use('ashlar',0xc9b48a),p.wall(1,1.6,{open:[{x:0,y:.55,w:.5,h:i===3?.5:.8,arch:a,as:'window',stone:true,mullion:i%2?0:1,deep:.12}]})}))`],
    ['slits: slot, cross, key', 1.6, `[['',.05],['cross',.19],['key',.17]].forEach(([a,w],i)=>p.at(i*.5-.5,0,0,()=>{p.use('ashlar',0xb9ad95),p.wall(.5,1.4,{open:[{x:0,y:.6,w,h:.42,arch:a,as:'slit',deep:.1}]})}))`]],
  openings: [
    ['door: plank, arch, 2 leaves, ajar', 4.6, `[{},{arch:'round',dye:1},{arch:'point',leaves:2,dye:1},{ajar:.7,dye:1}].forEach((d,i)=>p.at(i*1.1-1.65,0,0,()=>{p.use('ashlar',0xb9ad95),p.wall(1.1,1.8,{open:[{x:0,y:0,w:i===2?.85:.66,h:1.35,as:'door',deep:.16,...d}]})}))`],
    ['window: leaded, shutters, stone, paper', 4.8, `[{},{shutters:1},{arch:'point',stone:true,mullion:1,h:.9},{paper:true,mullion:3,transom:.5}].forEach((d,i)=>p.at(i*1.15-1.7,0,0,()=>{p.use('plaster',0xdccfb0),p.wall(1.15,1.8,{open:[{x:0,y:.6,w:.55,h:.62,as:'window',deep:.1,...d}]})}))`],
    ['rose, clock', 2.4, `p.use('ashlar',0xb9ad95),p.wall(2.2,1.9),p.at(-.55,1.0,.02,()=>p.rose(.42)),p.at(.55,1.0,.02,()=>p.clock(.42))`],
    ['lattice: grid, slant, bars', 2.8, `['grid','slant','bars'].forEach((s,i)=>p.at(i*.9-.9,.4,0,()=>{p.use('paper',0xe6dcc0),p.box(0,0,-.03,.8,1,.02),p.lattice(.8,1,{style:s})}))`]],
  roofs: [
    ['slate, gable', 2.4, `p.use('slate',0x71746f),p.at(0,1,0,()=>p.roof(1.6,1.3,{rise:.9}))`], ['shingle, half hip, sag', 2.4, `p.use('shingle',0x83725e),p.at(0,1,0,()=>p.roof(1.6,1.3,{rise:.9,hip:.4,sag:.08}))`], ['tile, hip', 2.4, `p.use('tile',0xa85a3c),p.at(0,1,0,()=>p.roof(1.6,1.3,{rise:.6,hip:1}))`],
    ['lift and flare, .22', 2.6, `p.use('tile',0x53575b),p.at(0,1,0,()=>p.roof(1.7,1.4,{rise:.8,hip:1,flare:.12,lift:.22,eave:.38}))`], ['glaze, 3 wide, rafters', 4, `p.use('glaze',0x5d7a4a),p.at(0,1,0,()=>p.roof(3,1.6,{rise:.8,hip:1,flare:.12,lift:.3,eave:.4,rafters:true}))`], ['lifted gable', 2.4, `p.use('tile',0x53575b),p.at(0,1,0,()=>p.roof(1.6,1.3,{rise:.8,flare:.1,lift:.14,eave:.32}))`], ['thatch', 2.6, `p.at(0,1,0,()=>p.thatch(1.7,1.3,{rise:1.1}))`], ['turf', 2.4, `p.use('turf',0x65713f),p.at(0,1,0,()=>p.roof(1.6,1.3,{rise:.6}))`],
    ['turf, crossed boards', 2.6, `p.at(0,1,0,()=>p.turf(1.8,1.5,{cross:.2}))`]],
  domes: [
    ['dome tiled, plain', 2.8, `p.at(-.72,1,0,()=>{p.use('glaze',0x3e7f86),p.dome(.6,.6)}),p.at(.72,1,0,()=>{p.use('plaster',0xe0d6c0),p.dome(.6,.55,{plain:true})})`],
    ['bulb: bulge .5, 1, 1 plain', 4.2, `[['glaze',0x3e7f86,.5],['glaze',0x3e7f86,1],['iron',0x8d9496,1]].forEach(([m,c,b],i)=>p.at(i*1.35-1.35,0,0,()=>{p.use('ashlar',0xc9b48a),p.roundWall(.42,.8,{seg:14}),p.use(m,c),p.at(0,.8,0,()=>p.dome(.42,.95,{bulge:b,plain:i===2,tall:.12}))}))`],
    ['cone: slate, bell, 8 sides', 4, `[{},{bell:.34},{sides:8,rise:1.6}].forEach((c,i)=>p.at(i*1.3-1.3,1,0,()=>{p.use(['slate','shingle','slate'][i],[0x71746f,0x7c6d5a,0x6d6a64][i]),p.cone(.5,c.rise||1,{tall:.14,...c})}))`]],
  tops: [
    ['crenels + corbels', 2.4, `p.use('ashlar',0xb7ab94),p.box(0,0,-.5,2,1,1),p.at(0,1,0,()=>p.corbels(2,.2,.3)),p.at(0,1.3,.2,()=>p.crenels(2))`], ['merlons (stepped)', 2.2, `p.use('mud',0xc2a47a),p.box(0,0,-.3,1.9,1.1,.6),p.at(0,1.1,0,()=>p.merlons(1.9))`], ['hoarding', 2.2, `p.use('rubble',0xa69c87),p.box(0,0,-.5,1.9,1.3,1),p.at(0,1.3,0,()=>p.hoarding(1.9,.7,.3))`],
    ['chimney', 1.2, `p.chimney(.4,.6,1.6,{stuff:['brick',0xa0634a],pots:2})`], ['dormer', 1.4, `p.dormer(.6,.55,.8,{roof:{cover:['slate',0x656a69]}})`], ['stairhead', 1.4, `p.use('ashlar',0xb7ab94),p.stairhead()`], ['trapdoor', 1, `p.trapdoor()`], ['brazier', .9, `p.brazier()`], ['quiver, stones', 1.3, `p.at(-.3,0,0,()=>p.quiver()),p.at(.3,0,0,()=>p.stones(9))`], ['steps', 1.4, `p.use('ashlar',0xb0a590),p.steps(1,5,.14,.22)`]],
  south: [
    ['column: plain, leaf, block', 2, `['plain','leaf','block'].forEach((h,i)=>p.at(i*.6-.6,0,0,()=>{p.use('ashlar',0xcfc4ab),p.column(1.6,.12,{head:h})}))`], ['arcade: round', 3, `p.use('plaster',0xdccfb0),p.arcade(2.7,1.9,3)`], ['arcade: horse, two colours', 3, `p.use('plaster',0xdccfb0),p.arcade(2.7,1.9,3,{arch:'horse',head:'leaf',ring:['ashlar',0xd8cdb4,{hex2:0xa0503a,size:.13}]})`], ['arcade: foil:5, piers', 3, `p.use('plaster',0xd8c49c),p.arcade(2.7,2.1,3,{arch:'foil:5',head:'leaf',ends:'pier'})`], ['arcade: point', 3, `p.use('ashlar',0xc9b48a),p.arcade(2.7,1.9,3,{arch:'point'})`],
    ['brackets', 2.4, `p.use('plaster',0xe0d8c4),p.box(0,0,-.3,2.1,1.2,.6),p.at(0,1.2,0,()=>p.brackets(2.1,.35,.4))`]],
  cloth: [
    ['banner: swallow, point, square', 2.6, `['swallow','point','square'].forEach((t,i)=>p.at(i*.8-.8,1.8,0,()=>p.banner(.6,1.5,{tail:t})))`], ['flag, pennon', 2.6, `p.at(-1,0,0,()=>p.flag(2,1)),p.at(.3,0,0,()=>p.flag(2,1,{kind:'pennon'}))`], ['awning', 1.8, `p.at(0,1.4,0,()=>p.awning(1.4,.8,.3))`], ['shield, round', 1.6, `p.at(-.35,1,0,()=>p.shield(.55)),p.at(.4,1,0,()=>p.shield(.5,{round:true}))`], ['washing', 1.8, `p.washing(1.5)`], ['stall', 1.8, `p.stall(1.5)`], ['twTent(p, r, h)', 1.6, `twTent(p,.6,1.6,{door:true,ropes:true})`]],
  yard: [['barrel', .8, `p.barrel()`], ['crate', .8, `p.crate()`], ['sack', .7, `p.sack()`], ['basket', .8, `p.basket(.16,0xa04a2c)`], ['stores', 1.2, `p.stores(4)`], ['heap', .9, `p.heap(.6,.4,0xa04a2c)`], ['rolls', 1, `p.rolls(.7,.4,[0x9c2f35,0x2f6f6a,0xc79a3e])`], ['woodpile', 1.2, `p.woodpile(.9,.7)`], ['logs', 1.5, `p.logs(1.2,4)`], ['planks', 1.3, `p.planks(1,.5,.4)`], ['cart: hay', 1.3, `p.cart({load:'hay'})`], ['wheel', .9, `p.at(0,.35,0,()=>p.wheel(.35))`], ['hay', 1.1, `p.hay(.45,.6)`], ['horse', 1.0, `p.horse()`], ['hens', 1, `p.hens([[-.2,0],[.2,.1]])`]],
  yard2: [['bed', 1.2, `p.bed(1,.7)`], ['wattle', 1.2, `p.wattle(1,.5)`], ['rail', 1.4, `p.rail(1.2)`], ['well', 1.2, `p.well()`], ['trough', 1.1, `p.trough()`], ['bench', 1, `p.bench()`], ['table', 1.2, `p.table()`], ['ladder', .7, `p.ladder(1.8)`], ['butt', 1, `p.butt()`], ['rack', 1.1, `p.rack()`], ['anvil', .8, `p.anvil()`], ['grindstone', .8, `p.grindstone()`], ['pell', .9, `p.pell()`], ['beehive', .7, `p.beehive()`], ['bush', .8, `p.bush(.3)`], ['ground', 1.6, `p.ground(1.4,.9)`]],
}
const s = await studio({ out: `out/town/${tag}.html`, src, width: 1920, height: 560 })
fs.mkdirSync(`shots/town/${tag}`, { recursive: true })
await s.scene({ map: o.map, realms: [o.realm, 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], time: o.time }); await s.put([])
await s.page.addStyleTag({ content: '.kitname{position:fixed;transform:translate(-50%,0);font:13px/1.2 sans-serif;color:#fff;background:#0009;padding:2px 6px;border-radius:3px;z-index:99;display:block!important}' })
const jobs = []
for (const row of o.rows) {
  const list = ROWS[row].filter((q) => q[0].includes(o.only)); if (!list.length) continue
  if (!o.near && !o.eye) { jobs.push([row, list]); continue }
  let part = [], w = 0, k = 1
  for (const q of list) { if (part.length && w + q[1] + 0.35 > (o.eye ? 99 : 7.6)) jobs.push([`${row}-${k++}`, part]), part = [], w = 0; part.push(q), w += q[1] + 0.35 }
  jobs.push([k > 1 ? `${row}-${k}` : row, part])
}
if (o.near || o.eye) await s.page.setViewportSize({ width: 1600, height: 900 })
for (const [row, list] of jobs) {
  const wide = list.reduce((a, q) => a + q[1] + 0.35, 0), span = o.near ? 5 : Math.max(4, Math.min(o.span, wide * 0.36 + 0.8))
  const out = await s.X(`(()=>{const g=lab.game,A=0,L=${JSON.stringify(list)},wide=${wide};for(const m of window.shown||[])m.removeFromParent();window.shown=[];document.querySelectorAll('.kitname').forEach(e=>e.remove());
    Object.assign(lab.view.view,{angle:0,pitch:.55,x:C.x,z:C.z-${o.near ? 1.2 : 0.6},span:${span}});lab.view.syncCamera();
    for(const u of g.units)g.objects.delete(u.id);g.units.length=0;for(const m of lab.view.models.values())m.removeFromParent();lab.view.models.clear();
    let x=C.x-wide/2;window.spots=[];const bad=[];L.forEach(([name,w,code],i)=>{w+=.35;const X=x+w/2;x+=w;const p=twPen(${o.far},i*31+7);p.realm='${o.realm}';try{Function('p','twTent',code)(p,twTent)}catch(e){bad.push(name+': '+e.message)}
      const n=p.count,t=p.tris,m=new ci(p.done({}),twPaint('${o.dye}'));for(const v of m.geometry.attributes.position.array)if(!Number.isFinite(v)){bad.push(name+': NaN');break}
      m.castShadow=m.receiveShadow=true;m.position.set(X,.012,C.z);spots.push([name,X,w]);lab.view.scene.add(m);shown.push(m);const e=document.createElement('div');e.className='kitname';e.textContent=name+' '+t;document.documentElement.append(e);
      const v=new ie(X,0,C.z+1.0).project(lab.view.camera);e.style.left=(v.x+1)*50+'%';e.style.top=(1-v.y)*50+2+(i%2)*3.4+'%'});
    for(const k of [-1,1]){const u=g.spawn(g.teams[0],'swordsman',C.x+k*(wide/2+.1),C.z+.3);if(u)u.x=u.px=C.x+k*(wide/2+.1),u.z=u.pz=C.z+.3,u.angle=u.front=.2}g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);return bad.join('; ')})()`)
  out && console.log(row, out)
  if (!o.eye) { await s.page.waitForTimeout(700); await s.page.screenshot({ path: `shots/town/${tag}/${row}.jpg`, type: 'jpeg', quality: 92 }); continue }
  for (const [name, X, w] of JSON.parse(await s.X('JSON.stringify(spots)'))) {
    await s.X(`(()=>{document.querySelectorAll('.kitname').forEach(e=>e.remove());const g=lab.game,d=${o.away}+${w}*.35,a=${o.side},x=${X}+Math.sin(a)*d,z=C.z+Math.cos(a)*d;const u=window.eyeMan&&g.get(window.eyeMan)||g.spawn(g.me,'spearman',x,z);u.x=u.px=x;u.z=u.pz=z;u.angle=u.front=Math.atan2(${X}-x,C.z-z);window.eyeMan=u.id;g.refresh();g.visible.fill(1);rideStart(lab,u)})()`)
    await s.page.waitForFunction(() => window.X('ride.phase') === 'on', null, { timeout: 9000 }); await s.X(`ride.front=${Math.PI + o.side};ride.hint=10;ride.zoom=${o.zoom ?? 0};ride.tilt=${o.tilt ?? 0}`)
    await s.page.waitForTimeout(600); await s.page.screenshot({ path: `shots/town/${tag}/eye-${row}-${name.replace(/[^\w]+/g, '_').slice(0, 30)}.jpg`, type: 'jpeg', quality: 92 }); await s.X('rideStop()'); await s.page.waitForTimeout(400)
  }
}
console.log('errors', JSON.stringify([...new Set(s.errors || [])].slice(0, 6).map((e) => e.slice(0, 700)))); await s.close()
