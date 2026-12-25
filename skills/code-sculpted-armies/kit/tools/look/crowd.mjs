// Whose weapon goes through whose body in a real battle? clip.mjs and pierce.mjs see one man alone; this one plays 600 men in real Chrome.
// node tools/look/crowd.mjs [src=src] [act=fight|march|stand] [n=600] [secs=12] [out=FILE] [against=FILE]     about 40 seconds
// Long axis of every main weapon against trunk, head, thighs, shins and upper arms (round limbs, a little thinner than they are) of all others.
// cm = length of the weapon inside other men, for one man in one picture. men% = share of pictures in which at least 12 cm are inside.
import fs from 'node:fs'
import path from 'node:path'
import { root } from '../core.mjs'
import { studio } from '../units/studio.mjs'
import { field, settle, start } from './field.mjs'
const o = { src: 'src', secs: 12, ...start, ...Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }, t0 = performance.now()
const s = await studio({ out: `out/look/crowd${process.pid}.html`, src: o.src, width: 1440, height: 900 })
await s.X(field(o)), await s.X(`window.crowdT={};window.crowdLook=()=>{const g=lab.game,v=lab.view,L=[],near=new Map();
  for(const u of g.units){const a=v.models.get(u.id),d=a&&l0.get(a);if(!d?.kn||!d.B||u.hp<=0||d.fall)continue;a.updateMatrixWorld();const w=a.matrixWorld.elements,k=d.cm*d.big*d.wide,h=d.cm*d.big,B=d.B,J=(b,o=[0,0,0])=>{const j=b<26?knJoint[b]:d.spec.joint[b-26],e=b*12,x=B[e]*(j[0]+o[0])+B[e+1]*(j[1]+o[1])+B[e+2]*(j[2]+o[2])+B[e+3],y=B[e+4]*(j[0]+o[0])+B[e+5]*(j[1]+o[1])+B[e+6]*(j[2]+o[2])+B[e+7],z=B[e+8]*(j[0]+o[0])+B[e+9]*(j[1]+o[1])+B[e+10]*(j[2]+o[2])+B[e+11];return[(w[0]*x*k+w[4]*y*h+w[8]*z*k+w[12]),(w[1]*x*k+w[5]*y*h+w[9]*z*k+w[13]),(w[2]*x*k+w[6]*y*h+w[10]*z*k+w[14])]};
    const c=[['trunk',J(0),J(2,[0,14,0]),12.5],['head',J(4),J(4,[0,14,0]),8.5]];for(const i of[11,14])c.push(['leg',J(i),J(i+1),7.5],['leg',J(i+1),J(i+2),5]);for(const i of[5,8])c.push(['arm',J(i),J(i+1),4.6]);if(d.spec)c.push(['mount',J(26),J(27),d.spec.trunk?40:22]);
    const m={u,d,k,c,p:a.position,J,held:d.bar&&!d.mainBack};L.push(m);const q=Math.floor(m.p.x/3)+','+Math.floor(m.p.z/3);(near.get(q)||near.set(q,[]).get(q)).push(m)}
  for(const m of L){if(!m.held)continue;const{u,d}=m,f=v.models.get(u.id).userData.motion||{},act=(f.attack??-1)>=0?'strikes':(f.locomotion??0)>.3?'walks':(d.war||0)>.3?'on guard':'stands',aim=u.swing?.to||u.focus||u.target,lo=d.bar[0],hi=d.bar[1],n=Math.ceil((hi-lo)/4),hit={};
    const qx=Math.floor(m.p.x/3),qz=Math.floor(m.p.z/3),A=m.J(21,[0,lo,0]),Z=m.J(21,[0,hi,0]);
    for(let x=qx-1;x<=qx+1;x++)for(let z=qz-1;z<=qz+1;z++)for(const e of near.get(x+','+z)||[]){if(e===m)continue;const who=e.u.team===u.team||g.friendly(e.u.team,u.team)?'comrade':e.u.id===aim?'his foe':'other foe';let far=0;
      for(let i=0;i<=n;i++){const t=i/n,p=[A[0]+(Z[0]-A[0])*t,A[1]+(Z[1]-A[1])*t,A[2]+(Z[2]-A[2])*t];for(const[name,a,b,r]of e.c){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],s=Math.max(0,Math.min(1,((p[0]-a[0])*ux+(p[1]-a[1])*uy+(p[2]-a[2])*uz)/(ux*ux+uy*uy+uz*uz))),l=Math.hypot(p[0]-a[0]-ux*s,p[1]-a[1]-uy*s,p[2]-a[2]-uz*s);if(l<r*e.k){hit[who+'|'+name]=(hit[who+'|'+name]||0)+(hi-lo)/n;break}}}}
    const T=crowdT,K=d.style+'|'+act,e=T[K]??={n:0,men:0,cm:0,by:{}};e.n++;let all=0;for(const k in hit)all+=hit[k],e.by[k]=(e.by[k]||0)+hit[k];e.cm+=all;all>=12&&e.men++}return L.length};1`)
await s.page.waitForTimeout(300); await s.X(settle); await s.X('paceRun(240)')
const shots = Math.round(+o.secs * 3); let men = 0
for (let i = 0; i < shots; i++) await s.X('paceRun(20)'), men = await s.X('crowdLook()')
const T = JSON.parse(await s.X('JSON.stringify(crowdT)')); await s.close?.(); fs.rmSync(path.resolve(root, `out/look/crowd${process.pid}.html`), { force: true })
const was = o.against && JSON.parse(fs.readFileSync(path.resolve(root, o.against), 'utf8')), sum = (T, f) => { const r = { n: 0, men: 0, cm: 0, by: {} }; for (const k in T) if (f(k)) { r.n += T[k].n, r.men += T[k].men, r.cm += T[k].cm; for (const b in T[k].by) r.by[b] = (r.by[b] || 0) + T[k].by[b] } return r }
const line = (name, f) => { const e = sum(T, f), w = was && sum(was, f); if (!e.n) return; console.log(`${name.padEnd(22)} ${String(e.n).padStart(6)} ${(100 * e.men / e.n).toFixed(1).padStart(6)}% ${(e.cm / e.n).toFixed(1).padStart(6)} cm${w?.n ? `   was ${(100 * w.men / w.n).toFixed(1)}% ${(w.cm / w.n).toFixed(1)} cm` : ''}   ${Object.entries(e.by).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k} ${(v / e.n).toFixed(1)}`).join('  ')}`) }
console.log(`${men} men in the last picture, ${shots} pictures\n${'who'.padEnd(22)}  looks    men%  inside others`); line('ALL', () => true)
for (const a of ['stands', 'walks', 'on guard', 'strikes']) line('  ' + a, (k) => k.endsWith('|' + a))
for (const st of [...new Set(Object.keys(T).map((k) => k.split('|')[0]))]) { line(st, (k) => k.startsWith(st + '|')); for (const a of ['stands', 'walks', 'on guard', 'strikes']) line('    ' + a, (k) => k === st + '|' + a) }
if (o.out) fs.writeFileSync(path.resolve(root, o.out), JSON.stringify(T)); console.log(((performance.now() - t0) / 1000).toFixed(0) + ' s'); process.exit(0)
