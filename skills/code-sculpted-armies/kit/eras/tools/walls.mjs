// Does anyone in the fight walk through a cover? How near each man's path comes to each cover (cm; below 0: through it). node eras/tools/walls.mjs
import { openGame } from '../../tools/look/gauge.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { man } from './hands.mjs'
const c=scenes.fight,g=openGame(bundle());g.X('rsLook="mix";rsRoles.rocket??={look:1};rsRoles.marksman??={look:1}');g.X(`rsRoleOf=(s)=>${JSON.stringify(c.men.map(m=>m[4]?.role||'rifle'))}[(s-7)/4]||'rifle'`)
const tr=c.men.map(([lag,side,on,turn,m={}],i)=>{const {P}=man(g,m.role||'rifle',m.army||c.armies?.[m.team||0]||'west',`[0,"sink"],${m.plan}`,7+i*4);if(m.far)P.throwTo=m.far;const T=turn*Math.PI/180,w=[];while(P.t<c.from+c.secs-lag){P.tick(1/60);w.push([P.t+lag,side+(P.x*Math.cos(T)+P.z*Math.sin(T))*P.k,on+(P.z*Math.cos(T)-P.x*Math.sin(T))*P.k,P.yaw])}return{w,k:P.k,T,side,on,m}})
console.log('cm in a tile',(1/tr[0].k).toFixed(0))
const cov=tr.filter(r=>r.m.cover).map(r=>{const p=r.w[Math.round(r.m.at*60)],a=r.m.ahead??58;return{n:r.m.cover,T:r.T,x:p[1],y:p[2],a:a,k:r.k}})
tr.forEach((r,i)=>cov.forEach(q=>{let best=[9e9];for(const[t,x,y]of r.w){const dx=x-q.x,dy=y-q.y,f=(dx*Math.sin(q.T)+dy*Math.cos(q.T))/q.k-q.a,s=(dx*Math.cos(q.T)-dy*Math.sin(q.T))/q.k;const e=Math.max(Math.abs(f)-14,Math.abs(s)-90);if(e<best[0])best=[e,t.toFixed(1),'ahead',f.toFixed(0),'side',s.toFixed(0)]}if(best[0]<70)console.log(i,q.n,'free cm',best[0].toFixed(0),...best.slice(1))}))
// and how near do two men come to each other (cm between their middles; under 75 standing or 110 with one of them lying they touch)
tr.forEach((p, i) => tr.forEach((q, j) => { if (j <= i) return; let b = [9e9]; for (let k = 120; k < 22 * 60; k++) { const a = p.w[k - Math.round(c.men[i][0] * 60)], e = q.w[k - Math.round(c.men[j][0] * 60)]; if (!a || !e) continue; const l = Math.hypot(a[1] - e[1], a[2] - e[2]) / p.k; if (l < b[0]) b = [l, (k / 60).toFixed(1)] } if (b[0] < 130) console.log('men', i, j, b[0].toFixed(0), 'cm at', b[1]) }))
