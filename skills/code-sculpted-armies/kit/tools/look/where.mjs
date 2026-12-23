// Where does the frame time go? One page plays the battle of pace.mjs; suspects are switched off one at a time, in turns with the
// untouched game, so a busy machine slows all alike.   node tools/look/where.mjs [src=src] [n=600] [span=13] [act=fight] [rounds=8] [only=noshadow,flat]
// card=1: the graphics card's own clock for the whole frame, the men in the picture and the men in the shadow map, in ms.
// A line says: frame time with the suspect gone, as a share of the untouched game. 0.70 means that it costs 30 percent of the frame.
import fs from 'node:fs'
import { build, open } from '../lab.mjs'
import { field, settle, start } from './field.mjs'
const o = { src: 'src', rounds: 8, ...start, span: 13, ...Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf('=')), a.slice(a.indexOf('=') + 1)])) }
// name: [what is switched off, code on, code off]
const S = {
  nomen: ['no men at all', 'W.draw=knDraw;knDraw=()=>{}', 'knDraw=W.draw'],
  noshadow: ['men throw no shadow', 'W.sh=1', 'W.sh=0'],
  noshadowmap: ['nothing throws a shadow', 'lab.view.gl.shadowMap.autoUpdate=false;W.tf=tfSun;tfSun=(v)=>{W.tf(v);v.gl.shadowMap.autoUpdate=false}', 'tfSun=W.tf;lab.view.gl.shadowMap.autoUpdate=true'],
  far: ['all men at the far level', 'W.f=knNearForce;knNearForce=0', 'knNearForce=W.f'],
  play: ['all men at the play level', 'W.f=knNearForce;knNearForce=1', 'knNearForce=W.f'],
  close: ['all men at the close level', 'W.f=knNearForce;knNearForce=2', 'knNearForce=W.f'],
  middle: ['all men at the middle level', 'W.f=knNearForce;knNearForce=3', 'knNearForce=W.f'],
  flat: ['men painted in one flat colour', 'W.flat=1', 'W.flat=0'],
  still: ['men not skinned', 'W.flat=2', 'W.flat=0'],
  small: ['a picture of a sixteenth of the size', 'lab.view.gl.setSize(360,225,false)', 'lab.view.resize()'],
  first: ['flat values from the first corner', "W.pv=lab.view.gl.getContext().getExtension('WEBGL_provoking_vertex');W.pv.provokingVertexWEBGL(0x8E4D)", 'W.pv.provokingVertexWEBGL(0x8E4E)'],
  onetri: ['one triangle for each piece, as many draws', 'W.one=1', 'W.one=0'],
  onedraw: ['a tenth of the draws', 'W.one=2', 'W.one=0'],
  nopose: ['no new poses', 'W.mv=knMove;knMove=()=>{}', 'knMove=W.mv'],
}
const file = build(`out/look/where${process.pid}.html`, o.src), l = await open({ file, width: +o.w, height: +o.h })
await l.page.addStyleTag({ content: 'body>*:not(#world):not(#markers){display:none!important}' })
await l.X(field(o, `window.W={sh:0,flat:0};
  { const f=v0.prototype.finish; v0.prototype.finish=function(){f.call(this);for(const p of this.pages){p.mesh.castShadow=!W.sh;if(!p.oned){p.oned=1;const M=p.mesh,b=M.onBeforeRender,s=M.onBeforeShadow,z=M.onAfterShadow,cut=(m)=>{if(!W.one)return;m.keepC=m._multiDrawCounts;m.keepN=m._multiDrawCount;m._multiDrawCounts=W.one===1?m._multiDrawCounts.map(x=>x&&3):m._multiDrawCounts;W.one===2&&(m._multiDrawCount=Math.ceil(m._multiDrawCount/10))},back=(m)=>{if(m.keepC){m._multiDrawCounts=m.keepC;m._multiDrawCount=m.keepN;m.keepC=null}};M.onBeforeRender=function(...a){b.apply(this,a);cut(this)};M.onAfterRender=function(){back(this)};M.onBeforeShadow=function(...a){s.apply(this,a);cut(this)};M.onAfterShadow=function(...a){back(this);z.apply(this,a)}}
    const m=W.flat===2?(W.m2??=mk(2)):W.flat?(W.m1??=mk(1)):Y4;p.mesh.material!==m&&(p.mesh.material=m)}};
    const mk=(k)=>{const m=new fa({vertexColors:true,specular:0,shininess:1,side:2});m.onBeforeCompile=(s)=>{Y4.onBeforeCompile(s);s.fragmentShader='precision highp float;void main(){gl_FragColor=vec4(.3,.2,.1,1.);}';if(k===2)s.vertexShader=s.vertexShader.replace('mat4 kM=knSkin(kI.x);','mat4 kM=mat4(1.);')};m.customProgramCacheKey=()=>'where-'+k;return m} }`))
await l.page.waitForTimeout(600); await l.X(settle)
const count = () => l.X(`(()=>{const v=lab.view,i=v.gl.info,R=i.autoReset;i.autoReset=false;i.reset();const n=[0,0,0,0],K=typeof knLevel==='function'?knLevel:0;K&&(knLevel=(d,p)=>{const l=K(d,p);n[+l]++;return l});v.draw(lab.game.time,.5,1/60,lab);K&&(knLevel=K);let d=0,t=0,s=0,V=0;for(const p of v.actors.pages){const m=p.mesh;d+=m._multiDrawCount;for(let i=0;i<m._multiDrawCount;i++)t+=m._multiDrawCounts[i]/3;if(p.N)for(let i=0;i<m._multiDrawCount;i++)s+=p.N[i]/3;for(const q of m._instanceInfo)q.visible&&q.active&&(V+=m._geometryInfo[q.geometryIndex].vertexCount)}const r=JSON.stringify({calls:i.render.calls,Mtris:+(i.render.triangles/1e6).toFixed(2),pieces:d,menMtris:+(t/1e6).toFixed(2),shadowMtris:+(s/1e6).toFixed(2),menMcorners:+(V/1e6).toFixed(2),levels:n,pages:v.actors.pages.length,kept:v.actors.parts.size});i.autoReset=R;return r})()`)
console.log('card', await l.X(`(()=>{const g=lab.view.gl.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e.UNMASKED_RENDERER_WEBGL)})()`))
console.log(`span ${o.span}, ${o.n} men, ${o.act}`, await count())
if (o.card) {
  // One clock may run at a time, so the three parts are taken in turns
  console.log(await l.X(`(()=>{const v=lab.view,gl=v.gl.getContext(),e=gl.getExtension('EXT_disjoint_timer_query_webgl2');if(!e)return 'no clock on this card';
    const C=window.cardT={what:'frame',open:null,all:{frame:[],men:[],shadow:[]},wait:[],n:0};
    C.on=()=>{if(C.open)return;C.open=gl.createQuery();gl.beginQuery(e.TIME_ELAPSED_EXT,C.open)};C.off=()=>{if(!C.open)return;gl.endQuery(e.TIME_ELAPSED_EXT);C.wait.push([C.what,C.n,C.open]);C.open=null};
    C.read=()=>{const bad=gl.getParameter(e.GPU_DISJOINT_EXT);C.wait=C.wait.filter(([w,n,q])=>{if(!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))return true;if(!bad)C.all[w][n]=(C.all[w][n]||0)+gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6;gl.deleteQuery(q);return false})};
    const fin=v0.prototype.finish;v0.prototype.finish=function(){fin.call(this);for(const p of this.pages)if(!p.clocked){p.clocked=1;const m=p.mesh,b=m.onBeforeRender,a=m.onBeforeShadow,z=m.onAfterShadow;m.onBeforeRender=function(...x){b.apply(this,x);C.what==='men'&&C.on()};m.onAfterRender=()=>{C.what==='men'&&C.off()};m.onBeforeShadow=function(...x){a.apply(this,x);C.what==='shadow'&&C.on()};m.onAfterShadow=function(...x){C.what==='shadow'&&C.off();z.apply(this,x)}}};
    const draw=v.draw;v.draw=function(...x){C.read();C.n++;C.what==='frame'&&C.on();const r=draw.apply(this,x);C.what==='frame'&&C.off();return r};return 'clock ready'})()`))
  for (let i = 0; i < 12; i++) for (const w of ['frame', 'men', 'shadow']) await l.X(`cardT.what='${w}';paceRun(16)`)
  await l.page.waitForTimeout(300); await l.X('cardT.read()')
  console.log(await l.X(`(()=>{const C=cardT,md=(a)=>{const b=Object.values(a).sort((x,y)=>x-y);return(b[b.length*.3|0]??0).toFixed(2)};return 'card ms: whole '+md(C.all.frame)+'  men in the picture '+md(C.all.men)+'  men in the shadow '+md(C.all.shadow)+'  ('+Object.keys(C.all.frame).length+' frames)'})()`))
}
const at = (a, s) => [...a].sort((x, y) => x - y)[Math.floor(a.length * s)], med = (a) => at(a, .5), names = o.only ? o.only.split(',') : Object.keys(S), R = Object.fromEntries(names.map((k) => [k, []]))
const card = async () => { if (!o.card) return 0; await l.page.waitForTimeout(60); return +(await l.X(`(()=>{cardT.read();const b=Object.values(cardT.all.men).sort((x,y)=>x-y);cardT.all.men={};return b[b.length*.3|0]||0})()`)) }
const run = async () => { o.card && await l.X(`cardT.what='men';cardT.all.men={};1`); const r = JSON.parse(await l.X('paceRun(26)')); return [at(r.t, .3), at(r.q, .3), await card()] } // the calmer frames: the PC is shared
const base = []
for (let r = 0; r < +o.rounds; r++) for (const k of names) {
  const a = await run(); await l.X(`${S[k][1]};1`); await run(); const b = await run(); await l.X(`${S[k][2]};1`); await run(); const c = await run()
  base.push(a, c); R[k].push([b[0] / ((a[0] + c[0]) / 2), b[1] / ((a[1] + c[1]) / 2), b[0], b[2]])
}
if (names.length && +o.rounds) console.log('untouched: frame', med(base.map((x) => x[0])).toFixed(2), 'ms, script', med(base.map((x) => x[1])).toFixed(2), o.card ? 'men on the card ' + med(base.map((x) => x[2])).toFixed(2) : '')
if (+o.rounds) for (const k of names) console.log(S[k][0].padEnd(40), 'frame x' + med(R[k].map((x) => x[0])).toFixed(2), ' script x' + med(R[k].map((x) => x[1])).toFixed(2), ' (' + med(R[k].map((x) => x[2])).toFixed(2) + ' ms)', o.card ? 'men on the card ' + med(R[k].map((x) => x[3])).toFixed(2) + ' ms' : '')
console.log('errors', l.errors.length, l.errors.slice(0, 2).join(' ')); await l.close(); fs.rmSync(file, { force: true })
