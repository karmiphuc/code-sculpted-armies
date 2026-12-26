// The film of the riflemen, in real Chrome over real grass, real speed, with sound.
// node eras/tools/film.mjs TAG [scenes=near,game] [stills=1.2,7.3,...]   with stills: only a sheet of these moments (seconds of the plan), no film
// from=8 secs=2 films only a part of a scene. Writes shots/eras/TAG.mp4 or TAG.jpg
import path from 'node:path'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'
import { studio } from '../../tools/units/studio.mjs'
import { root } from '../../tools/core.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { placed } from './stage.mjs'
const [tag = 'gate0', ...more] = process.argv.slice(2), o = Object.fromEntries(more.map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])), W = +(o.w0 || 2560), H = W * 9 / 16, FPS = +(o.fps || 60)
// What an event sounds like when it is more than one sound, or goes by another name
const HEARD = { snap: [[0, 'snap'], [0.05, 'dirt']], 'post slide': [[0, 'slide'], [0.62, 'post kneel']], 'post dive': [[0, 'post x'], [0.42, 'fall'], [0.45, 'slide']], 'post drop': [[0, 'post x'], [0.42, 'fall']], sheath: [[0, 'draw']], tubeoff: [[0, 'draw']], forty: [[0, 'launch']], mortar: [[0, 'launch'], [0.02, 'burst']], howitzer: [[0, 'burst'], [0.01, 'launch'], [0.05, 'burst']], take: [[0, 'grab']] }
const heard = ([t, e]) => (HEARD[e] || [[0, e]]).map(([d, n]) => [t + d, n])
const use = (o.scenes || 'near,game').split(','), stills = o.stills?.split(',').map(Number), dir = path.resolve(root, 'shots/eras'), tmp = path.resolve(root, 'out/look'); fs.mkdirSync(dir, { recursive: true }), fs.mkdirSync(tmp, { recursive: true })
const src = bundle(), parts = [], marks = [], sheet = []; let at = 0
for (const name of use) {
  let c = { ...scenes[name], ...(o.from ? { from: +o.from } : {}), ...(o.secs ? { secs: +o.secs } : {}) }, s = await studio({ out: `out/look/eras${process.pid}.html`, src, width: W, height: H })
  try {
    await s.X(`rfWarLight(),rfLand=${JSON.stringify(['oasis', 'caldera', 'fjord'].includes(o.map || c.map) ? o.map || c.map : '')},1`)
    await s.scene({ map: o.map || c.map || 'river', realms: ['vale', 'fjord'], time: 20 })
    await s.X('rfGrounded(lab.view),1')
    await s.X(`(()=>{const move=knMove,heed=knHeed;knMove=(d,...a)=>d.gaFixed?void 0:move(d,...a);knHeed=(T,g)=>{l0.get(T)?.gaFixed||heed(T,g)};knNearForce=${c.pitch < 0.7 ? 'true' : 'null'};knRoom=()=>null;
      tmSync=(v)=>{const e=v.camera,t=v.view,n=t.span,s=v.width/v.height,far=60,r=Math.cos(t.pitch)*far;e.top=n/2,e.bottom=-n/2,e.left=-n*s/2,e.right=-e.left,e.near=${c.near || (c.follow ? 58.6 : 1)},e.far=160;const y=t.lift||0;e.position.set(t.x+Math.sin(t.angle)*r,y+Math.sin(t.pitch)*far,t.z+Math.cos(t.angle)*r),e.lookAt(t.x,y,t.z),e.updateProjectionMatrix(),e.updateMatrixWorld(true),v.land.cameraChanged=true,tfShadow(v)};return 1})()`)
    // No medieval banner over them
    await s.X('(()=>{const q=qtFlagEnd;qtFlagEnd=(...a)=>{q(...a);qtFlag.mesh&&(qtFlag.mesh.visible=false)};tmStandards=()=>{};return 1})()')
    c.js && await s.X(`(()=>{${c.js};return 1})()`)
    c = placed(c, JSON.parse(await s.X('rfPosts()')))
    const more = c.men.map((m) => m[4] || {}), covers = c.men.flatMap((m, i) => m[4]?.cover ? [[i, m[4].cover, m[4].at, m[4].ahead ?? 44]] : []), props = c.props || [], count = c.men.length + covers.length + props.length
    if (more.some((m) => m.role)) await s.X(`(()=>{const R=${JSON.stringify(more.map((m) => m.role || 'rifle'))};rsRoleOf=(s)=>R[(s-7)/4]||'rifle';return 1})()`)
    if (more.some((m) => m.post)) await s.X(`(()=>{const D=${JSON.stringify(more.map((m) => m.post || null))};rsPostOf=(s)=>D[(s-7)/4]||null;return 1})()`)
    // Whose men they are: `army` of one man, or `armies` of the two sides; `prints` says what each side's field cloth looks like (rsField)
    const army = more.map((m) => m.army || c.armies?.[m.team || 0] || 'west'); if (army.some((a) => a !== 'west')) await s.X(`(()=>{const A=${JSON.stringify(army)};rsArmyOf=(s)=>A[(s-7)/4]||'west';return 1})()`)
    if (c.prints) await s.X(`(()=>{rsField.value=[0,...${JSON.stringify(c.prints)},0,0,0,0,0,0].slice(0,9);return 1})()`)
    await s.put([...c.men.map((m, i) => ({ team: m[4]?.team || 0, kind: 'militia', r: m[1], d: m[2], v: i, a: 0.53 + m[3] * Math.PI / 180 })), ...covers.map((q, i) => ({ team: 0, kind: 'militia', r: i * 0.6, d: 0, v: 50 + i, a: 0.53 })), ...props.map((q, i) => ({ team: 0, kind: 'militia', r: q[1], d: q[2], v: 80 + i, a: 0.53 + q[3] * Math.PI / 180 }))])
    await s.cam({ span: 30, pitch: 0.765 }), await s.page.waitForFunction((n) => window.X('lab.game.units.filter(u=>{const T=lab.view.models.get(u.id);return T&&l0.get(T)}).length') === n, count, { timeout: 30000 }), await s.X('(()=>{lab.loop=()=>{};return 1})()')
    const log = JSON.parse(await s.X(`((men,covers,props)=>{knSeldom=knCoarse=false,knSharp=true;/* every pose of every man is worked out, however small the picture: a preview 640 wide used to get one in four, and moved otherwise than the film and the checks */const g=lab.game,V=lab.view,K=[];window.reelC=null;window.camS=null;
      const all=g.units.map((u,i)=>({u,T:V.models.get(u.id),i}));window.reel=all.slice(0,men.length).map(({u,T,i})=>{const m=men[i][4]||{},c=Object.assign(Object.create(Object.getPrototypeOf(l0.get(T).c)),l0.get(T).c,{faction:'vale'});knRig(T,c,7+i*4);const d=l0.get(T),plan=m.plan?rfPlans[m.plan]||eval('['+m.plan+']'):rfPlans[d.rf.plan||'rifle'],P=(m.ride&&m.ride.hands&&(d.rf.restAt=m.ride.hands),rfPlayer(d,plan)),r={u,T,d,B:[],way:[],m};
      if(m.far)P.throwTo=m.far;if(m.cover){r.stand=()=>r.way[Math.round(m.at*60)];P.walls=()=>{const w=r.stand();if(!w)return null;const q=P.man([w[0]+Math.sin(w[2])*(m.ahead??44),0,w[1]+Math.cos(w[2])*(m.ahead??44)]);return [{x0:q[0]-85,x1:q[0]+85,z0:q[2],z1:q[2]+40,h:62}]}}
      while(P.t<P.end){P.tick(1/60);const B=Float32Array.from(d.B);let w=[P.x,P.z,P.yaw];/* a fallen man's place goes with his body, or his shadow stays where he was hit */if(d.rf.dead){const x=B[1]*94+B[3],z=B[9]*94+B[11],q=P.world([x,0,z]);w=[q[0],q[2],P.yaw];for(let b=0;b<26;b++)B[b*12+3]-=x,B[b*12+11]-=z}r.B.push(B),r.way.push(w)}
      r.log=P.log,r.P=P,r.k=P.k,r.lag=men[i][0],d.gaFixed=true,r.x=u.x,r.z=u.z,r.a=u.angle;for(const q of d.pieces)q.piece.near||knCut(q.piece,${c.pitch < 0.7});return r});
      // a place in the world of a man (cm) in tiles of the land
      window.reelAtLand=(r,p)=>{const s=Math.sin(r.a),c=Math.cos(r.a),x=r.x+(p[0]*c+p[2]*s)*r.k,z=r.z+(p[2]*c-p[0]*s)*r.k;return [x,lab.view.elevation({x,z})+.024+p[1]*r.k,z]};
      covers.forEach(([m,build,at,ahead],i)=>{const {u,T}=all[men.length+i],r=reel[m],w=r.way[Math.round(at*60)],p=reelAtLand(r,[w[0]+Math.sin(w[2])*ahead,0,w[1]+Math.cos(w[2])*ahead]);knRig(T,l0.get(T).c,901+i);const d=l0.get(T);d.B.fill(0);for(let b=0;b<26;b++)for(const k of [0,5,10])d.B[b*12+k]=1;d.pieces=[{piece:{key:'cover/'+build,build:rfSnowed(({rfBags,rfWall,rfLog})[build]),body:3},shot:false,hand:false}];d.gaFixed=true;for(const q of d.pieces)knCut(q.piece,${c.pitch < 0.7});u.x=u.px=p[0],u.z=u.pz=p[2],u.angle=r.a+w[2],T.rotation.y=u.angle;K.push({u,T,a:u.angle})});
      props.forEach(([build,,,turn],i)=>{const {u,T}=all[men.length+covers.length+i];knRig(T,l0.get(T).c,951+i);const d=l0.get(T);d.B.fill(0);for(let b=0;b<26;b++)for(const k of [0,5,10])d.B[b*12+k]=1;d.pieces=[{piece:{key:'cover/'+build,build:rfSnowed(({rfPrints,rfHouse,rfYard,rfRubble,rfRuts,rfDebris,rfWreck,rfPole,rfDrone,rfTank,rfMortar,rfBombCrate,rfHowitzer,rfPallet,rfMapTable,rfLane,rfTrodden,rfPath,rfCrater,rfCraterBig,rfCraterSmall,rfHedgehog,rfCrates,rfBrass,rfBags,rfWall,rfLog})[build]),body:3},shot:false,hand:false}];d.gaFixed=true;for(const q of d.pieces)knCut(q.piece,${c.pitch < 0.7});K.push({u,T,a:u.angle,d,move:rfPropMoves[build],by:props[i][4]})});
      // No tuft stands in a crater: what grows there goes under the ground (each scene has a land of its own)
      rfDig(props.map(([n],i)=>{const u=all[men.length+covers.length+i].u;return [n,u.x,u.z]}),reel[0].k);
      {const holes=props.map(([n],i)=>[all[men.length+covers.length+i].u,{rfCraterBig:96,rfCrater:70,rfCraterSmall:38,rfMortar:34,rfBombCrate:36,rfHowitzer:70,rfPallet:60,rfMapTable:50,rfTank:250,rfHouse:290,rfYard:120,rfRubble:90,rfRuts:150,rfWreck:150}[n]]).filter(q=>q[1]).map(([u,r])=>[u.x,u.z,(r*1.35*reel[0].k)**2]);
        if(holes.length)for(const o of V.land.grass){const g=o.isMesh&&o.geometry.attributes,P=g&&g.tuft&&g.position;if(!P)continue;o.updateMatrixWorld();const e=o.matrixWorld.elements;let n=0;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),X=e[0]*x+e[4]*y+e[8]*z+e[12],Z=e[2]*x+e[6]*y+e[10]*z+e[14];if(holes.some(q=>(q[0]-X)**2+(q[1]-Z)**2<q[2]))P.setY(i,y-3),n++}n&&(P.needsUpdate=true)}}
      // Who must be at a place at a time (at: [second, side, ahead]) starts where that brings him there; who is carried goes with the first of his bearers
      for(const r of reel){const a=r.m.be;if(a){const w=r.way[Math.min(Math.round(a*60),r.way.length-1)],s=Math.sin(r.a),c=Math.cos(r.a);r.x-=(w[0]*c+w[1]*s)*r.k;r.z-=(w[1]*c-w[0]*s)*r.k}}
      for(const r of reel){const q=r.m.ride;if(!q)continue;if(q.prop!=null){const g=K[covers.length+q.prop];r.x=g.u.x,r.z=g.u.z,r.a=g.a;for(const B of r.B)for(let b=0;b<26;b++)B[b*12+7]+=q.at[1];r.way=r.way.map(w=>[w[0]+q.at[0],w[1]+q.at[2],w[2]]);continue}const h=reel[q.on];r.x=h.x,r.z=h.z,r.a=h.a,r.lag=h.lag;r.B=h.B.map((H,i)=>{const B=Float32Array.from(r.B[Math.min(i,r.B.length-1)]),y=(q.y||0);for(let b=0;b<26;b++)B[b*12+7]+=y;return B});r.way=h.way.map(w=>[w[0]+Math.sin(w[2])*q.ahead,w[1]+Math.cos(w[2])*q.ahead,w[2]])}
      window.reelStand=(t)=>{for(const q of K){q.u.angle=q.T.rotation.y=q.a;if(q.move)q.move(q.d.B,t,reel[q.by||0].P.fx.filter(f=>f.kind==='boom').map(f=>f.t+reel[q.by||0].lag))}};
      // (the first pose is that of a sixtieth of a second: so man and thing are shown at the same moment, as the checks see them)
      window.reelAt=(r,t)=>{const i=Math.max(0,Math.min(Math.round((t-r.lag)*60)-1,r.B.length-1)),u=r.u,w=r.way[i],p=reelAtLand(r,[w[0],0,w[1]]);r.d.B.set(r.B[i]);u.angle=r.a+w[2];r.T.rotation.y=u.angle;u.x=u.px=p[0];u.z=u.pz=p[2];return i};
      // What is seen of shots, strikes and bursts between two pictures
      window.reelFlash=(r,t0,t1)=>{const v=lab.view,air=v.ln.air,at=(i,b,q)=>{const B=r.B[i],o=b*12,w=r.way[i],p=[0,4,8].map(k=>B[o+k]*q[0]+B[o+k+1]*q[1]+B[o+k+2]*q[2]+B[o+k+3]),s=Math.sin(w[2]),c=Math.cos(w[2]);return reelAtLand(r,[w[0]+p[0]*c+p[2]*s,p[1],w[1]+p[2]*c-p[0]*s])},dice=(n)=>(Math.sin(n*127.1+r.x*31.7)*43758.5453%1+1)%1;
        for(const [t,e] of r.log){if(t+r.lag<=t0||t+r.lag>t1)continue;const i=Math.min(Math.round(t*60),r.B.length-1),a=r.a+r.way[i][2],n=Math.round(t*100);
          if(e==='fire'||e==='dmr'||e==='pistol'||e==='forty'){const b=e==='pistol'||e==='forty'?22:21,m=b===22?[0,e==='forty'?25:15,7]:r.d.rf.gun.muzzle,p=at(i,b,m),q=at(i,b,[m[0],m[1]+20,m[2]]),l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),X=(q[0]-p[0])/l,Y=(q[1]-p[1])/l,Z=(q[2]-p[2])/l,g=e==='pistol'?.6:e==='dmr'?1.2:1;
            air.puff(6,p[0]+X*.03,p[1]+Y*.03,p[2]+Z*.03,0,0,0,.05,.09*g,.20*g,0xffffff,.9);for(let i=0;i<2;i++)air.puff(3,p[0]+X*(.03+.06*i)*g,p[1]+Y*.05,p[2]+Z*(.03+.06*i)*g,X*.5,Y*.5,Z*.5,.05,(.085-.02*i)*g,.02,0xffffff,1);for(let i=0;i<2;i++)air.puff(0,p[0]+X*.08,p[1],p[2]+Z*.08,X*.25+(i-.5)*.05,.10,Z*.25,.55,.04,.15*g,0xdad6ce,.22,.02*i)}
          if((e==='fire'||e==='dmr')&&r.B[i][2*12+5]<.55&&n%2){const m=r.d.rf.gun.muzzle,p=at(i,21,[m[0],m[1]+26,m[2]]),y=v.elevation({x:p[0],z:p[2]});for(let j=0;j<2;j++)air.puff(1,p[0]+(dice(n+j)-.5)*.10,y+.05,p[2]+(dice(n+j+5)-.5)*.10,Math.sin(a)*.22,.10+.08*j,Math.cos(a)*.22,.9+.3*j,.07,.34+.10*j,rfSoil(air)[1],.26,.03*j)} // a gun low over the ground blows up the dust before it
          else if(e==='snap'){const w=r.way[i],f=r.m.cover?60+20*dice(n):25+90*dice(n+1),x=(dice(n+2)<.5?-1:1)*(38+45*dice(n+3)),s=Math.sin(w[2]),c=Math.cos(w[2]),p=reelAtLand(r,[w[0]+x*c+f*s,0,w[1]+f*c-x*s]);rfDirt(air,...p,n)}
          else if(e==='post slide'){for(let j=0;j<7;j++){const w=r.way[Math.min(i+6+j*5,r.way.length-1)],s=Math.sin(w[2]),c=Math.cos(w[2]),p=reelAtLand(r,[w[0]+(j%2?9:-9)*c+8*s,0,w[1]+8*c]);air.puff(1,p[0],p[1]+.16,p[2],-s*.1+(j%2?.12:-.12)*c,.16,-c*.1,.7+.08*j,.16,.55,rfSoil(air)[1],.55,.10+.083*j)}}
          else if(e==='hit'){const p=at(i,2,[0,132,0]);r.log.some(q=>q[1]==='post blown')||rfHit(air,...p,-Math.sin(a),-Math.cos(a))}}
        // the grenade draws a thin pale line behind it, gone in a third of a second
        {const T=r.log.find(q=>q[1]==='throw'),Z=r.log.find(q=>q[1]==='burst');if(T&&Z&&2*t0-t1>T[0]+r.lag+.02&&t1<Math.min(Z[0],T[0]+1.3)+r.lag){const p=at(Math.min(Math.round((t0-r.lag)*60),r.B.length-1),18,rfHigh),q=at(Math.max(0,Math.round((2*t0-t1-r.lag)*60)),18,rfHigh);for(let j=0;j<4;j++)air.puff(0,...p.map((v,k)=>v+(q[k]-v)*j/4),0,0,0,.30,.085,.05,0xf2eee2,.55)}}
        for(const f of r.P.fx){const t=f.t+r.lag;if(f.kind==='boom'&&t>t0&&t<=t1){const g=r.m.gun!=null?K[covers.length+r.m.gun]:null,big=f.big;let p,w,s;if(g){s=Math.sin(g.a);const c0=Math.cos(g.a),M=rfHowMouth;p=[g.u.x+M[2]*s*r.k,lab.view.elevation(g.u)+M[1]*r.k,g.u.z+M[2]*c0*r.k];w=[f.way[2]*s,f.way[1],f.way[2]*c0]}else{p=reelAtLand(r,f.at);const y=r.a+f.yaw,S=Math.sin(y),C=Math.cos(y);w=[f.way[0]*C+f.way[2]*S,f.way[1],f.way[2]*C-f.way[0]*S]}{const G=g?[g.u.x+w[0]*.8,0,g.u.z+w[2]*.8]:[p[0],0,p[2]];G[1]=lab.view.elevation({x:G[0],z:G[2]});rfReport(air,p[0],p[1],p[2],w,big,G)}}if(f.kind==='burst'&&t>t0&&t<=t1){const p=reelAtLand(r,f.at);rfBurst_(air,p[0],p[1]+.02,p[2],Math.round(f.t*50))}
          if(f.kind==='launch'){const a=r.a+f.dir,X=Math.sin(a),Z=Math.cos(a),p=reelAtLand(r,f.at),far=(r.m.to||2600)*r.k,V=34,q=(t_)=>{const s=Math.min(far,Math.max(0,(t_-t)*V));return [p[0]+X*s,p[1]-(p[1]-lab.view.elevation({x:p[0]+X*s,z:p[2]+Z*s})-.2)*(s/far)**2,p[2]+Z*s]};
            if(t>t0&&t<=t1)rfBack(air,p[0]-X*100*r.k,p[1],p[2]-Z*100*r.k,-X,-Z,2),air.puff(6,p[0]+X*.05,p[1],p[2]+Z*.05,0,0,0,.05,.12,.28,0xffffff,.9);
            if(t1>t&&t0<t+far/V)rfTrail(air,...q(t0),...q(t1),Math.round(t0*60));if(r.m.to&&t+far/V>t0&&t+far/V<=t1){const e=q(t1);rfBurst_(air,e[0],e[1]-.1,e[2],7);rfBurst_(air,e[0]-X*.12,e[1]+.22,e[2]-Z*.12,9);air.puff(6,e[0],e[1]+.35,e[2],0,0,0,.09,2.0,2.9,0xffffff,1)}}}};
      window.reelFrame=(t,dt,word)=>{const v=lab.view,C=${c.follow};if(C)for(const o of v.land.grass)for(const m of [o.material].flat())m&&(m.visible=false);reelStand(t);for(const r of reel)reelAt(r,t),dt&&reelFlash(r,t,t+dt);let x=0,z=0,n=0;for(const r of reel)x+=r.u.x,z+=r.u.z,n++;x/=n,z/=n;
        if(C){const r=reel[0],k=.19;window.camS={x:x+Math.sin(r.a)*k,z:z+Math.cos(r.a)*k}}
        const S=${JSON.stringify(c.still || null)};if(S)window.camS={x:window.C.x+S[0]*Math.cos(.53)+S[1]*Math.sin(.53),z:window.C.z-S[0]*Math.sin(.53)+S[1]*Math.cos(.53)};const y=S?v.elevation(camS):v.elevation({x,z});if(!C&&!window.camS)window.camS={x,z};if(!C&&!S){const e=1-Math.exp(-(dt||9)*${c.quick||1.6});camS.x+=(x-camS.x)*e,camS.z+=(z-camS.z)*e}
        Object.assign(v.view,{x:camS.x,z:camS.z,lift:${c.up}+y,span:${c.span},pitch:${c.pitch},angle:.53});v.syncCamera();v.draw(20+t,1,dt||1/60,lab);if(!C)return v.gl.domElement.toDataURL('image/jpeg',.96).slice(23);
        // The same moment from both sides
        const c=window.reelC??=Object.assign(document.createElement('canvas'),{width:${W},height:${H}}),X=c.getContext('2d');const g=v.gl.domElement,gw=g.width,gh=g.height;X.imageSmoothingQuality='high';X.drawImage(g,gw/4,0,gw/2,gh,0,0,${W / 2},${H});v.view.angle=.53+${c.other || 2.1};v.syncCamera();v.draw(20+t,1,0,lab);X.drawImage(g,gw/4,0,gw/2,gh,${W / 2},0,${W / 2},${H});X.fillStyle='#111';X.fillRect(${W / 2 - 3},0,6,${H});return c.toDataURL('image/jpeg',.96).slice(23)};
      return JSON.stringify(reel.map(r=>[...r.log,...r.P.fx.filter(f=>f.kind==='launch'&&r.m.to).map(f=>[f.t+r.m.to*r.k/34,'burst'])].map(([t,e])=>[t+r.lag,e])))})(${JSON.stringify(c.men)},${JSON.stringify(covers)},${JSON.stringify(props)})`)); if (o.log) log.forEach((L, i) => console.log(i, L.filter((e) => /throw|burst|launch|hit|fall|post|die/.test(e[1])).map((e) => e[0].toFixed(2) + ' ' + e[1]).join('; ')))
    if (stills) { for (const t of stills) sheet.push(await s.X(`reelFrame(${t},0)`)) }
    else {
      // Who fires what, how far away: for mix.mjs. With soundonly=1 nothing is drawn, only this list is written
      const guns = JSON.parse(await s.X(`JSON.stringify(reel.map((r,i)=>({role:r.d.role,skin:typeof rfSkinOf==='function'?rfSkinOf(7+i*4):0})))`))
      const file = path.join(tmp, `eras${process.pid}-${name}.mjpeg`), out = fs.openSync(file, 'w'), n = Math.round(c.secs * FPS)
      if (!o.soundonly) for (let f = 0; f < n; f++) fs.writeSync(out, Buffer.from(await s.X(`reelFrame(${(c.from || 0) + f / FPS},${1 / FPS})`), 'base64'))
      fs.closeSync(out), parts.push(file), log.forEach((L, i) => { for (const [t, e] of L.flatMap(heard)) t >= (c.from || 0) && t < (c.from || 0) + c.secs && marks.push([at + t - (c.from || 0), e, c.follow ? 1 : 0.45, c.follow ? 0 : (c.men[i][1]) / 4, { scene: name, man: i, ...guns[i], team: more[i].team || 0, span: c.span || 9, r: c.men[i][1], d: c.men[i][2] }]) }), at += n / FPS
    }
    console.log(name, await s.X('lab.view.gl.domElement.width+"x"+lab.view.gl.domElement.height+" ratio "+lab.view.gl.getPixelRatio()')); s.errors.length && console.log('ERRORS', s.errors.slice(0, 3))
    if (stills) { const p = await s.page.context().newPage(), cols = +(o.cols || 4), w = +(o.w || 440), crop = +(o.crop || 0.62), h = Math.round(H * w / (W * crop)); await p.setViewportSize({ width: w * cols, height: h * Math.ceil(sheet.length / cols) }); await p.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;background:#111">${sheet.map((q, i) => `<div style="width:${w}px;height:${h}px;background:url(data:image/jpeg;base64,${q}) center/auto 100%;color:#fff;font:600 13px Segoe UI">&nbsp;${stills[i % stills.length]} s</div>`).join('')}`), await p.waitForTimeout(500), await p.screenshot({ path: path.join(dir, tag + '.jpg'), type: 'jpeg', quality: 88 }) }
  } finally { await s.close(), fs.rmSync(path.resolve(root, `out/look/eras${process.pid}.html`), { force: true }) }
}
if (stills) { console.log(path.join(dir, tag + '.jpg')); process.exit(0) }
fs.writeFileSync(path.join(dir, tag + '.marks.json'), JSON.stringify({ secs: at, marks }))
if (o.soundonly) { for (const f of parts) fs.rmSync(f, { force: true }); console.log(path.join(dir, tag + '.marks.json'), marks.length, 'sounds'); process.exit(0) }
const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...parts.flatMap((f) => ['-f', 'mjpeg', '-framerate', String(FPS), '-i', f]), '-filter_complex', parts.map((_, i) => `[${i}:v]`).join('') + `concat=n=${parts.length}:v=1:a=0,scale=${W}:-2:out_range=tv,format=yuv420p[v]`, '-map', '[v]', '-c:v', 'libx264', '-crf', o.crf || '19', '-preset', 'slow', '-tune', 'film', '-movflags', '+faststart', path.join(dir, tag + '.mp4')], { encoding: 'utf8' })
for (const f of parts) fs.rmSync(f, { force: true })
if (r.status) { console.error(r.stderr || r.error); process.exit(1) }
// The recorded sounds go under it; mix.mjs does the same again in seconds when only the sound changes
const m = spawnSync(process.execPath, [path.resolve(root, 'eras/tools/mix.mjs'), tag], { stdio: 'inherit' }); if (m.status) process.exit(1)
console.log(path.join(dir, tag + '.mp4'), at.toFixed(1) + ' s')
