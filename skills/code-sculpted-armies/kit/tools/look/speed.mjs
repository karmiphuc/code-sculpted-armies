// What does the pose of a man cost? Script time of knMove alone, in Node, for 300 men on foot of all realms and trades.
// node tools/look/speed.mjs [SRC SRC ...] [rounds=5]      no browser, about 15 seconds for each folder and round. The folders take turns; the first is the one the others are measured against.
//   Prints microseconds for one pose: near (every joint exact) and far (knCoarse, the usual game), standing, walking, marching, running, fighting, all.
//   Nobody here has an enemy, a wound or a neighbour, so it can miss what a battle costs. Before you believe it: node tools/look/pace.mjs A=src B=OLDSRC poses=1
//   Other programs disturb it: with few rounds two runs of the same folder can differ by 15 %. Run a folder against itself first, and take more rounds until that is level.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const words = process.argv.slice(2).filter((a) => !a.startsWith('rounds=')), mode = words[0] === 'child' ? words.shift() : +(process.argv.find((a) => a.startsWith('rounds=')) || 'rounds=5').slice(7), srcs = words.length ? words : ['src']
if (mode === 'child') { const { openGame } = await import('./gauge.mjs'), g = openGame(srcs[0]), { X } = g
  X(`globalThis.spRun=(near)=>{
    const men=globalThis.spMen??=(()=>{const L=[];for(let i=0;L.length<${process.env.MEN||300};i++){const r=Object.keys(Ht)[i%8],K=[...Ht[r].roster].filter(k=>te[k].role!=="Siege"&&!te[k].mounted),k=K[(i>>3)%K.length];L.push({d:l0.get(ya(k,r,Ui[0],1,i&3,0,false,i)),f:{attack:null,locomotion:0,hit:0,guard:0,aimYaw:0,climb:0},dist:0})}return L})();
    knSharp=near,knCoarse=!near;const out=[];let t=globalThis.spT??=20;
    for(const [act,v,w] of [["idle",0,0],["walk",1.25,.8],["walk",1.8,1],["walk",2.6,1],["attack",0,0]]){let best=1e9;for(let i=0;i<60*300/${process.env.MEN||300};i++){t+=1/30;const a=performance.now();for(const m of men){m.dist+=v/30;m.f.locomotion=w;m.f.attack=act==="attack"?(q=>q<.8?q/.8:null)((t*.8+m.d.seed*.13)%1):null;m.d.cosA=1;m.d.sinA=0;knMove(m.d,act,t,m.dist,0,false,false,0,m.f)}const b=performance.now()-a;if(i>12&&i%2===0){(globalThis.L??=[]).push(b)}}
      const S=globalThis.L.sort((x,y)=>x-y);out.push(S[S.length>>2]*1000/${process.env.MEN||300});globalThis.L=[]}
    spT=t;return out}`)
  spRun(true), spRun(false), spRun(true), spRun(false), spRun(true), spRun(false)
  const A = [], B = []; for (let i = 0; i < 3; i++) A.push(spRun(true)), B.push(spRun(false)); const least = (R) => R[0].map((_, i) => Math.min(...R.map((r) => r[i])))
  console.log(JSON.stringify([least(A), least(B)]))
} else { const got = srcs.map(() => null), n = +mode
  for (let r = 0; r < n; r++) for (const i of srcs.keys()) { const q = spawnSync(process.execPath, [fileURLToPath(import.meta.url), 'child', srcs[i]], { encoding: 'utf8' }), v = JSON.parse(q.stdout.trim().split('\n').at(-1)); got[i] = got[i] ? got[i].map((a, k) => a.map((x, j) => Math.min(x, v[k][j]))) : v }
  const sum = (a) => a.reduce((x, y) => x + y, 0) / a.length
  for (const k of [0, 1]) srcs.forEach((s, i) => console.log((k ? 'far  ' : 'near ') + s.padEnd(30), got[i][k].map((x) => x.toFixed(2).padStart(6)).join(' '), sum(got[i][k]).toFixed(2).padStart(7), ((sum(got[i][k]) / sum(got[0][k]) - 1) * 100).toFixed(1) + ' %')) }
