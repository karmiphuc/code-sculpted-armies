// The other arms, the cover and the effects in real Chrome, all in one opening. node eras/tools/try-arms.mjs TAG [show=arms,cover,burst,dirt,back,hit] [w=480]
// Writes shots/eras/TAG-WHAT.jpg. Nothing here belongs to the game: men and cover are set down by hand.
import path from 'node:path'
import fs from 'node:fs'
import { studio } from '../../tools/units/studio.mjs'
import { root } from '../../tools/core.mjs'
import { bundle } from './bundle.mjs'
const [tag = 'arms', ...more] = process.argv.slice(2), o = Object.fromEntries(more.map((a) => a.split('='))), show = (o.show || 'arms,cover,burst,dirt,back,hit').split(','), w = +(o.w || 480), h = Math.round(w * 0.75), dir = path.resolve(root, 'shots/eras'); fs.mkdirSync(dir, { recursive: true })
const s = await studio({ out: `out/look/try${process.pid}.html`, src: bundle(), width: 1440, height: 1080 })
try {
  await s.scene({ map: 'river', realms: ['vale', 'fjord'], time: 20 })
  await s.X(`(()=>{const move=knMove,heed=knHeed;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knRoom=()=>null;knNearForce=true;
    tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=1,e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};
    const q=qtFlagEnd;qtFlagEnd=(...a)=>{q(...a);qtFlag.mesh&&(qtFlag.mesh.visible=false)};tmStandards=()=>{};rsLook=1;return 1})()`)
  // Six men in a row, 1.9 tiles apart: marksman, pistol, launcher; then three that kneel behind their cover, and the three covers themselves
  const at = (i) => (i - 2.5) * 1.9, men = [0, 1, 2, 3, 4, 5].map((i) => ({ team: 0, kind: 'militia', r: at(i), d: 0, v: i, a: 0.53 })), cover = [3, 4, 5].map((i) => ({ team: 0, kind: 'militia', r: at(i), d: 0.36, v: i, a: 0.53 }))
  await s.put([...men, ...cover]), await s.cam({ span: 30, pitch: 0.765 }), await s.page.waitForFunction(() => window.X('lab.game.units.filter(u=>{const T=lab.view.models.get(u.id);return T&&l0.get(T)}).length') === 9, null, { timeout: 30000 })
  console.log(await s.X(`(()=>{lab.loop=()=>{};const V=lab.view,move=(b)=>(p)=>{const on=p.on;p.on=function(k,...r){return on.call(this,k===22?21:k,...r)};b(p);delete p.on},piece=(key,build,body)=>({piece:{key,build,body},shot:false,hand:key[0]==='a'}),out=[];
    const G=[[rfDMR,rfDMRifle],[{...rfPistolGun,butt:[0,-36,3],back:rfPistolGun.fore,mag:[0,-1,-6],handle:[0,-3,9]},move(rfPistol)],[{...rfTubeGun,butt:[-3.5,-14,4],back:rfTubeGun.fore,mag:[0,-1,-6],handle:[0,-3,9]},move(rfTube)]];
    window.six=lab.game.units.map((u,i)=>{const T=V.models.get(u.id);knRig(T,l0.get(T).c,7+i*4);const d=l0.get(T);
      if(i>5){d.B.fill(0);for(let b=0;b<26;b++)for(const k of [0,5,10])d.B[b*12+k]=1;d.pieces=[piece('cover/'+i,[rfBags,rfWall,rfLog][i-6],3)]}
      else{if(i<3)d.rf.gun=G[i][0],d.pieces[d.pieces.length-1]=piece('arm/try'+i,G[i][1],0);
        const P=rfPlayer(d,i===0||i===3?[[0,'war',1],[0,'hold','aim'],[1,'post','kneel'],[9,'x']]:i<3?[[0,'war',1],[0,'hold','aim'],[9,'x']]:[[0,'war',1],[0,'hold','low'],[.3,'post','kneel'],[1,'hold','aim'],[9,'x']]);while(P.t<4)P.tick(1/60)}
      d.gaFixed=true;for(const q of d.pieces){const g=knCut(q.piece,2);i<3&&q===d.pieces[d.pieces.length-1]&&out.push(q.piece.key+' '+g.index.count/3)}u.angle=.53;T.rotation.y=.53;return {u,T,d}});
    window.take=(x,d,span,pitch,turn,lift,t,W,H)=>{const v=lab.view,A=.53,X=C.x+x*Math.cos(A)+d*Math.sin(A),Z=C.z-x*Math.sin(A)+d*Math.cos(A);Object.assign(v.view,{x:X,z:Z,lift:lift+v.elevation({x:X,z:Z}),span,pitch,angle:A+turn*Math.PI/180});v.syncCamera(),v.draw(t,1,0,lab);const c=document.createElement('canvas');c.width=W,c.height=H;const g=c.getContext('2d');g.imageSmoothingQuality='high',g.drawImage(v.gl.domElement,0,0,W,H);return c.toDataURL('image/jpeg',.92)};
    window.spot=(x,d,up)=>{const A=.53,X=C.x+x*Math.cos(A)+d*Math.sin(A),Z=C.z-x*Math.sin(A)+d*Math.cos(A);return [X,lab.view.elevation({x:X,z:Z})+up,Z]};return out.join(', ')})()`))
  const shot = (x, d, span, pitch, turn, lift = 0.5, t = 20) => s.X(`take(${[x, d, span, pitch, turn, lift, t, w, h]})`), shots = {}
  const air = 'lab.view.ln.air', DX = 'Math.sin(.53)', DZ = 'Math.cos(.53)'
  await s.X('take(0,0,8,.5,0,.5,20,64,48)')
  if (show.includes('arms')) { shots.arms = []; for (const i of [0, 1, 2]) for (const turn of [-55, 60]) shots.arms.push(await shot(at(i), 0.15, i ? 1.25 : 1.35, 0.25, turn, i ? 0.95 : 0.6)); }
  if (show.includes('cover')) { shots.cover = []; for (const turn of [150, 25]) for (const i of [3, 4, 5]) shots.cover.push(await shot(at(i), 0.3, 1.35, 0.42, turn, 0.32)); for (const turn of [150, 25, -60]) shots.cover.push(await shot(at(4), 0.3, 5, 0.765, turn, 0.3)) }
  // Effects: each is born at a second of its own, then seen after so many hundredths
  const fx = async (name, born, birth, times, view) => { if (!show.includes(name)) return; shots[name] = []; await s.X(`(()=>{const a=${air};a.clear();lab.view.draw(${born},1,0,lab);${birth};return 1})()`); for (const t of times) shots[name].push(await shot(...view, born + t)) }
  await fx('burst', 40, `{const p=spot(0,2.2,.03);rfBurst_(${air},...p,3)}`, [0.02, 0.06, 0.12, 0.25, 0.45, 0.8, 1.3, 1.7, 2.02], [0, 2.2, 4.4, 0.62, 0, 0.7])
  await fx('dirt', 60, `for(let i=0;i<5;i++)rfDirt(${air},...spot((i-2)*.42,2.2,.0),i+1)`, [0.03, 0.08, 0.16, 0.28, 0.42, 0.7], [0, 2.2, 1.9, 0.5, 0, 0.2])
  await fx('back', 80, `{const d=six[2].d,B=d.B,m=(q)=>[0,4,8].map(k=>B[252+k]*q[0]+B[253+k]*q[1]+B[254+k]*q[2]+B[255+k]),w=(q)=>{const c=d.cm,s=Math.sin(.53),k=Math.cos(.53),u=six[2].u;return [u.x+(q[0]*k+q[2]*s)*c,lab.view.elevation(u)+.024+q[1]*c,u.z+(q[2]*k-q[0]*s)*c]},a=w(m(rfTubeGun.rear)),b=w(m(rfTubeGun.muzzle));rfBack(${air},...a,-${DX},-${DZ},2);for(let i=0;i<4;i++)rfTrail(${air},b[0]+${DX}*i*.5,b[1],b[2]+${DZ}*i*.5,b[0]+${DX}*(i+1)*.5,b[1],b[2]+${DZ}*(i+1)*.5,i+1)}`, [0.02, 0.06, 0.15, 0.35, 0.7, 1.1], [at(2), 0, 3.6, 0.5, -80, 0.8])
  await fx('hit', 100, `{const d=six[3].d,B=d.B,q=knGo([0,0,0],[B[27],B[31],B[35]],[B[24],B[28],B[32],B[25],B[29],B[33],B[26],B[30],B[34]],[0,132,0],[0,0,0]),c=d.cm,s=Math.sin(.53),k=Math.cos(.53),u=six[3].u;rfHit(${air},u.x+(q[0]*k+q[2]*s)*c,lab.view.elevation(u)+.024+q[1]*c,u.z+(q[2]*k-q[0]*s)*c,-${DX},-${DZ})}`, [0.03, 0.08, 0.15, 0.25, 0.4], [at(3), 0, 1.5, 0.45, -50, 0.5]), show.includes('hit') && shots.hit.push(await shot(at(3), 0, 1.5, 0.45, 35, 0.5, 100.08))
  for (const [name, list] of Object.entries(shots)) {
    const p = await s.page.context().newPage(), n = 3, cols = name === 'arms' ? 2 : n; await p.setViewportSize({ width: w * cols, height: h * Math.ceil(list.length / cols) }), await p.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;background:#111">${list.map((q) => `<img src="${q}" width=${w} height=${h}>`).join('')}`), await p.waitForTimeout(300)
    const f = path.join(dir, `${tag}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 88 }), await p.close(), console.log(f)
  }
  s.errors.length && console.log('ERRORS', s.errors.slice(0, 3))
} finally { await s.close(), fs.rmSync(path.resolve(root, `out/look/try${process.pid}.html`), { force: true }) }
