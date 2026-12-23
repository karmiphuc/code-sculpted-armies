// Studio helpers for judging troop readability in the real renderer.
// import { studio } from './studio.mjs'; const s = await studio(); await s.scene({map:'river'}); await s.put([...]); await s.cam({span:21}); await s.shot('x')
import path from 'node:path'
import { build, open } from '../lab.mjs'
export async function studio({ out = 'out/units/debug.html', src = 'src', width = 1440, height = 900, rebuild = true, patch = '' } = {}) {
  const file = rebuild ? build(out, src) : path.resolve(out)
  const l = await open({ file, width, height })
  await l.page.addStyleTag({ content: 'body.plain>*:not(#world):not(#markers){display:none!important}' })
  await l.page.evaluate(() => document.body.classList.add('plain'))
  if (patch) console.log('patch', await l.X(patch))
  const X = l.X
  // Pictures must show the shapes they claim to show: without this the game hands out coarser ones while it cuts the right ones bit by bit
  await X(`(()=>{typeof knShape==='function'&&(knShape.budget=Infinity);return 1})()`)
  // Mask uniform: 1 paints every troop pixel flat magenta so a script can find them.
  await X(`(()=>{const p=Y4.onBeforeCompile,k=Y4.customProgramCacheKey();window.uMask={value:0};
    Y4.onBeforeCompile=s=>{p(s);s.uniforms.uMask=window.uMask;s.fragmentShader='uniform float uMask;\\n'+s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\\n if(uMask>.5)gl_FragColor=vec4(4.,0.,4.,1.);')};
    Y4.customProgramCacheKey=()=>k+'-mask';Y4.needsUpdate=true})()`)
  const api = {
    ...l,
    // A full-vision skirmish with an empty lawn at the centre of attention.
    async scene({ map = 'river', seed = 7, realms = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome'], x = null, z = null, time = 0 } = {}) {
      return X(`(()=>{const g=new Bs({players:8,alliances:2,map:'${map}',seed:${seed},faction:'${realms[0]}',enemy:'${realms[1]}',realms:${JSON.stringify(realms)}});
        g.spectating=true;const W=roadW,H=g.height;let best=null;
        // Clearest 34 by 24 patch of open ground, away from homes, water and sites
        const free=(a,b)=>g.nav.occ[b*W+a]==null&&!(g.grid[b*W+a]);
        const px=${x},pz=${z};
        if(px!=null)best={x:px,z:pz};else for(let cz=18;cz<H-18;cz+=3)for(let cx=22;cx<W-22;cx+=3){let n=0,blocked=0;
          for(let b=-11;b<=11;b+=1)for(let a=-14;a<=14;a+=1){const i=(cz+b)*W+cx+a;if(g.grid[i])blocked++;if(g.nav.occ[i])n++}
          for(const t of g.teams)if(Math.hypot(t.home.x-cx,t.home.z-cz)<26)blocked+=60;
          for(const s of g.sites||[])if(Math.hypot(s.x-cx,s.z-cz)<18)blocked+=60;
          const score=blocked*4+n;if(!best||score<best.score)best={x:cx,z:cz,score,blocked,n}}
        for(const o of [...g.nodes])if(Math.hypot(o.x-best.x,(o.z-best.z)*1.2)<17){o.amount=0;try{g.remove?g.remove(o):0}catch(e){}}
        g.nodes=g.nodes.filter(o=>Math.hypot(o.x-best.x,(o.z-best.z)*1.2)>=17);
        for(const o of [...g.objects.values()])if(o.type==='node'&&!g.nodes.includes(o)){g.objects.delete(o.id)}
        for(const u of [...g.units])g.objects.delete(u.id);g.units.length=0;
        g.time=${time};g.refresh();g.sight();
        lab.loadGame({groups:{},speed:1,view:{x:best.x,z:best.z,pitch:.765,span:21.4,angle:.53}},g);lab.paused=true;lab.selected=[];
        lab.hud.dialog&&lab.hud.dialog('');window.C=best;return JSON.stringify(best)})()`)
    },
    // Put troops down relative to the centre in screen axes: right, down. list of {team,kind,r,d,a,v,rank,act,hp}
    async put(list, clear = true) {
      return X(`((list)=>{const g=lab.game;if(${clear}){for(const u of g.units)g.objects.delete(u.id);g.units.length=0;for(const m of lab.view.models.values())m.removeFromParent();lab.view.models.clear()}
        const A=lab.view.view.angle,c=Math.cos(A),s=Math.sin(A);const ids=[];
        for(const q of list){const x=C.x+q.r*c+q.d*s,z=C.z-q.r*s+q.d*c,t=g.teams[q.team];
          const home=[t.home.sign];const u=g.spawn(t,q.kind,x,z);if(!u){ids.push(0);continue}
          Object.assign(u,{x,z,px:x,pz:z,angle:q.a??A,front:q.a??A,variant:q.v??u.variant,vrk:q.rank||0});
          if(q.act)u.action=q.act;if(q.walk){u.action='walk'}if(q.hp){u.hp=u.max*q.hp}ids.push(u.id)}
        g.refresh();g.visible.fill(1);g.explored.fill(1);lab.view.land.fog(true);lab.selected=[];return JSON.stringify(ids)})(${JSON.stringify(list)})`)
    },
    async cam(v) { return X(`(()=>{Object.assign(lab.view.view,{x:C.x,z:C.z},${JSON.stringify(v)});lab.view.syncCamera()})()`) },
    async time(t) { return X(`(()=>{lab.game.time=${t};lab.game.ticks=${Math.round(t * 10)}})()`) },
    async take(name, opt = {}) { await l.page.waitForTimeout(opt.wait ?? 350); return l.shot('units/' + name, opt.clip ? { clip: opt.clip } : {}) },
    async mask(name, opt = {}) { await X('window.uMask.value=1'); await l.page.waitForTimeout(250); const f = await l.shot('units/' + name, opt.clip ? { clip: opt.clip } : {}); await X('window.uMask.value=0'); await l.page.waitForTimeout(120); return f },
  }
  return api
}
