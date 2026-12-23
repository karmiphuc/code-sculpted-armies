// One battlefield for all speed tools (pace.mjs, where.mjs, load.mjs): the same 600 men of eight realms on the same lawn, every time.
export const all = ['vale', 'fjord', 'dune', 'jade', 'japan', 'france', 'spain', 'rome']
export const start = { n: 600, span: 21.4, act: 'fight', w: 1440, h: 900 }
// act: fight  a real battle: the front ranks strike, others walk or shoot   march  all walk in formation   clash  every man strikes at once   stand
// js: code run in the page at the end. Makes window.paceRun(frames), which gives { t: ms per frame until the card is done, q: ms of script }
export function field(o, js = '') {
  const n = +o.n
  return `(()=>{const all=${JSON.stringify(all)},g=new Bs({players:8,alliances:2,map:'river',seed:7,faction:'vale',enemy:'fjord',realms:all});g.spectating=true;for(const u of [...g.units])g.objects.delete(u.id);g.units.length=0;
    const W=roadW,H=g.height;let best=null;for(let z=20;z<H-20;z+=3)for(let x=24;x<W-24;x+=3){let q=0;for(let b=-14;b<=14;b++)for(let a=-18;a<=18;a++){const i=(z+b)*W+x+a;g.grid[i]&&q++,g.nav.occ[i]&&q++}for(const t of g.teams)Math.hypot(t.home.x-x,t.home.z-z)<28&&(q+=200);for(const s of g.sites||[])Math.hypot(s.x-x,s.z-z)<18&&(q+=100);if(!best||q<best.q)best={x,z,q}}
    window.C=best;g.time=20;g.refresh();g.sight();lab.loadGame({groups:{},speed:1,view:{x:C.x,z:C.z,pitch:.765,span:${o.span},angle:.53}},g);lab.paused=true;lab.selected=[];const v=lab.view;v.quality=1;v.resize();
    const want=['swordsman','spearman','pikeman','archer','crossbow','guard','knight','scout','longbow','halberdier'],ro=Object.fromEntries(all.map(r=>[r,[...Ht[r].roster]])),w=${n > 1100 ? 60 : n > 800 ? 50 : n > 400 ? 40 : 32},c=Math.cos(.53),s=Math.sin(.53);
    for(let i=0;i<${n};i++){const row=i/w|0,rows=Math.ceil(${n}/w),half=row<rows/2?0:1,t=(i%4)*2+half,k=want[(i>>3)%10],r=(i%w-(w-1)/2)*.85,d=(row-(rows-1)/2)*.95+(half?.6:-.6),u=g.spawn(g.teams[t],ro[all[t]].includes(k)?k:'swordsman',C.x+r*c+d*s,C.z-r*s+d*c);if(!u)continue;u.x=C.x+r*c+d*s,u.z=C.z-r*s+d*c,u.px=u.x,u.pz=u.z,u.angle=u.front=half?.53+Math.PI:.53,u.variant=i%4,u.hp=u.max=u.max*30}
    g.refresh();g.visible.fill(1);g.explored.fill(1);v.land.fog(true);
    ${o.act === 'fight' ? `const a=[0,1].map(h=>g.units.filter(u=>u.team%2===h));a.forEach((m,h)=>m.forEach((u,i)=>g.command(u,'attack',a[1-h][i%a[1-h].length])));` : o.act === 'march' ? `for(const t of g.teams)g.formation(g.units.filter(u=>u.team===t.id),{x:C.x+9*Math.sin(.53)*(t.id%2?-1:1),z:C.z+9*Math.cos(.53)*(t.id%2?-1:1)},'move',true,{shape:'line'});` : ''}
    lab.loop=()=>{};window.paceT={acc:0,px:new Uint8Array(4)};
    ${js};
    window.paceRun=async(k,keep)=>{const g=lab.game,v=lab.view,gl=v.gl.getContext(),T=paceT,t=[],q=[];for(let i=0;i<k;i++){T.acc+=1/60;while(T.acc>=.1-1e-9){${o.act === 'stand' || o.act === 'clash' ? 'g.time+=.1;g.ticks++' : 'g.step()'};g.events.length=0;g.visible.fill(1);T.acc-=.1}${o.act === 'clash' ? `for(const u of g.units){const d=ja(u.kind);if(!u.swing||g.time-u.swing.at>d/zi)u.swing={at:g.time,delay:d,spent:false,to:0},u.action='attack'}` : ''}
      const a=performance.now();v.draw(g.time+T.acc,Math.max(0,T.acc/.1),1/60,lab);const m=performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,T.px);i>3&&(t.push(performance.now()-a),q.push(m-a));if(i%11===10)await new Promise(r=>setTimeout(r,1))}return JSON.stringify({t,q})};return 1})()`
}
// Play on until every shape is cut and on the card, in the old sources (near, far, mass) and the new ones (cut) alike.
// Without this the first seconds of cutting are counted as the price of a frame. load.mjs measures those by themselves.
export const settle = `(async()=>{for(let r=0;r<9;r++){await paceRun(22);let n=0;for(const p of knPieces.values())if(p.cut||p.key&&!('near' in p)){for(const q of typeof knLite==='object'?[1,0,3,2]:[1,0,2])(p.cut??=[])[q]||(knCut(p,q),n++)}else for(const [k,...a] of [['far',false],['near',true],['mass',false,true]])k in p&&!p[k]&&(p[k]=knCut(p,...a)||p[k],n++);if(!n&&r>1)break}for(let i=0;i<4;i++)await paceRun(33);return 1})()`
