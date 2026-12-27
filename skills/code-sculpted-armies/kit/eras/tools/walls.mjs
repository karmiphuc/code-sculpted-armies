// Does anyone in the fight walk through a cover? How near each man's path comes to each cover (cm; below 0: through it). node eras/tools/walls.mjs
import { openGame } from '../../tools/look/gauge.mjs'
import { bundle } from './bundle.mjs'
import { scenes } from './scenes.mjs'
import { placed, played } from './stage.mjs'
// (scene=winter: another scene than the first fight)
const g=openGame(process.env.SRC||bundle()),c=placed(scenes[(process.argv[2]||'scene=fight').split('=')[1]],JSON.parse(g.X('rfPosts()'))),put=g.X('rfPlaced'),K=g.X('rfCM'),S=played(g,c,{until:c.from+c.secs})
const tr=S.men.map((M)=>({w:M.raw.map((w,f)=>{const p=put([w[0],0,w[1]],M.a,M.at);return[(f+1)/60+M.lag,p[0]*K,p[2]*K,w[2]]}),k:K,T:M.a,m:M.q}))
console.log('cm in a tile',(1/tr[0].k).toFixed(0))
const cov=tr.filter(r=>r.m.cover).map(r=>{const p=r.w[Math.round(r.m.at*60)],a=r.m.ahead??58;return{n:r.m.cover,T:r.T,x:p[1],y:p[2],a:a,k:r.k}})
tr.forEach((r,i)=>cov.forEach(q=>{let best=[9e9];for(const[t,x,y]of r.w){const dx=x-q.x,dy=y-q.y,f=(dx*Math.sin(q.T)+dy*Math.cos(q.T))/q.k-q.a,s=(dx*Math.cos(q.T)-dy*Math.sin(q.T))/q.k;const e=Math.max(Math.abs(f)-14,Math.abs(s)-90);if(e<best[0])best=[e,t.toFixed(1),'ahead',f.toFixed(0),'side',s.toFixed(0)]}if(best[0]<70)console.log(i,q.n,'free cm',best[0].toFixed(0),...best.slice(1))}))
// and how near do two men come to each other (cm between their middles; under 75 standing or 110 with one of them lying they touch)
tr.forEach((p, i) => tr.forEach((q, j) => { if (j <= i) return; let b = [9e9]; for (let k = 120; k < 22 * 60; k++) { const a = p.w[k - Math.round(c.men[i][0] * 60)], e = q.w[k - Math.round(c.men[j][0] * 60)]; if (!a || !e) continue; const l = Math.hypot(a[1] - e[1], a[2] - e[2]) / p.k; if (l < b[0]) b = [l, (k / 60).toFixed(1)] } if (b[0] < 130) console.log('men', i, j, b[0].toFixed(0), 'cm at', b[1]) }))
