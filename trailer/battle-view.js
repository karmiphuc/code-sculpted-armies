(()=>{
// Shows the battle of battle.js with the soldiers of the game. The rules of the game do not decide anything here: they are told where each man is, which way he looks, whether he walks, strikes, shoots or falls
const LOOKS={vienna:{pike:['spain','pikeman'],shot:['spain','handgunner'],sword:['spain',['swordsman','halberdier','rodelero']]},relief:{pike:['france','pikeman'],shot:['france','handgunner']},
  otto:{shot:['dune','handgunner'],foot:['dune',['swordsman','manatarms','spearman','swordsman','raider']],sword:['dune','swordsman'],crew:['dune','swordsman'],janrider:['dune','rider']},hussar:{hussar:['rome','lancer'],knight:['france','gendarme'],sabre:['rome','rider']}};
window.battleLook=(u)=>{if(u.body.leader)return['rome','gendarme'];if(u.body.horn)return['rome','hussar'];if(u.look)return['france',u.look];const [realm,k]=LOOKS[u.side][u.kind];return[realm,Array.isArray(k)?k[(u.dice*97|0)%k.length]:k]};
// turn: how the field lies on the map. from: the second of the battle at which the picture opens. realms: the teams in their order
window.battleOpen=(o)=>{
  const g=lab.game,B=window.battle=Battle.create({seed:o.seed||1683,player:!!o.player}),A=o.turn,c=Math.cos(A),n=Math.sin(A),X=(r,d)=>C.x+r*c+d*n,Z=(r,d)=>C.z-r*n+d*c,men=[];
  while(B.t<o.from-.05)B.step();
  // lens: [eye, eye at the end, how near, seconds]. The battle is played ahead once to learn who will come close to the lens in this shot: he carries no flag, or it would hang before the picture
  const near=new Set;if(o.lens){const [a,b,far,secs]=o.lens,P=Battle.create({seed:o.seed||1683,player:false});while(P.t<o.from-.05)P.step();while(P.t<o.from+secs){P.step();const k=(P.t-o.from)/secs,r=a[0]+(b[0]-a[0])*k,d=a[1]+(b[1]-a[1])*k;for(const u of P.men)if(u.life>0&&Math.hypot(u.r-r,u.d-d)<far)near.add(u.id)}}
  // who flees farther than the map of the game reaches is still drawn, and the game does not look him up in its squares
  if(!g.battleWide){g.battleWide=1;/* men who flee leave the land of the game, and its register of who stands where has no page for them: they are left out while it is written */const near=g.nearby.bind(g),out=(u)=>!(u.x>=0&&u.z>=0&&u.x<roadW&&u.z<g.height);g.nearby=(e,...a)=>{if(g.nextSectors!==g.ticks){const away=g.units.filter(u=>!u.post&&out(u));for(const u of away)u.post=true;try{near({x:20,z:20},0,()=>{})}finally{for(const u of away)u.post=false}}return near(e,...a)};g.seen=()=>true}
  Xu=4000;window.filmKeep=true;g.fallen.length=0;
  // Spawn whoever lives. The game puts men where there is room; here they go exactly where the battle has them
  const deck=(()=>{const w=g.buildings.find(b=>b.kind==='wall'&&b.team!==undefined);return w?mxDeck(w):2.2})();
  for(const u of B.men){const [realm,kind]=battleLook(u),t=g.teams[o.realms.indexOf(realm)];
    if(u.life<=0){g.fallen.push({id:900000+u.id,kind,team:t.id,x:X(u.r,u.d),z:Z(u.r,u.d),angle:A+u.a,variant:u.id%4,rank:u.elite,age:4,at:g.time-Math.max(1.2,B.t-u.diedAt),above:0});continue}
    if(u.gone)continue;const e=g.spawn(t,kind,X(u.r,u.d),Z(u.r,u.d));if(!e)continue;Object.assign(e,{x:X(u.r,u.d),z:Z(u.r,u.d),angle:A+u.a,front:A+u.a,variant:u.id%4,vrk:u.elite,manual:true,order:'hold',sim:u,cd:1});e.px=e.x;e.pz=e.z;if(u.body.post)e.gallery={path:[],at:0,out:false,y:deck};/* he stands up there */e.walk=u.dice*9;men[u.id]=e}
  // the great guns. They are things, not men: nobody counts them, and they stay where they are
  const guns=B.guns=Battle.GUNS.map(([r])=>{const t=g.teams[o.realms.indexOf('dune')],e=g.spawn(t,'bombard',X(r,Battle.GUNLINE),Z(r,Battle.GUNLINE));if(e){Object.assign(e,{x:X(r,Battle.GUNLINE),z:Z(r,Battle.GUNLINE),angle:A,front:A,manual:true,order:'hold',cd:1});e.px=e.x;e.pz=e.z}return e}),shots=[];let grit=77;const any=()=>(grit=grit*16807%2147483647)/2147483647-.5;
  const fire=(v)=>{const e=guns[v.gun];if(!e)return;const [r,d,h]=v.to,tx=X(r,d),tz=Z(r,d),wall=g.buildings.filter(b=>b.hp>0&&/wall|tower|gate/i.test(b.kind)).sort((a,b)=>Math.hypot(a.x-tx,a.z-tz)-Math.hypot(b.x-tx,b.z-tz))[0];e.angle=e.front=Math.atan2(tx-e.x,tz-e.z);if(!wall)return;e.swing={at:g.time-.4,delay:.4,to:wall.id,mobile:false,spent:true};
    g.strike(e,wall,{...g.stats(e),range:90,interval:9});const p=g.projectiles[g.projectiles.length-1];if(p){p.damage=0;p.splash=0}shots.push({at:g.time+(p?.duration||1),x:tx,y:h,z:tz})};
  // where a ball strikes, dust and splinters of stone fly
  const strike=()=>{const air=lab.view.ln?.air;if(!air)return;const raw=air.raw||air.puff.bind(air);for(const s of shots){const t=g.time-s.at;if(t<0||t>1.1)continue;for(let i=0;i<(t<.35?12:3);i++){const a=any()*6.283,v=(any()+.6)*2.0;raw(0,s.x+any()*.5,s.y+any()*.4,s.z+any()*.5,Math.sin(a)*v,(t<.35?.5:.15)+1.0*(any()+.5),Math.cos(a)*v,.7+(any()+.5)*.8,.4,1.6,[0xcbb68c,0xa8926c,0x8d7656][i%3],t<.35?.62:.25)}}while(shots[0]&&g.time-shots[0].at>1.2)shots.shift()};
  g.refresh();g.visible.fill(1);g.explored.fill(1);
  window.troops=men.filter(Boolean).map(e=>({u:e,g:{},lens:near.has(e.sim.id),o:0,x:e.x,z:e.z,sim:e.sim}));
  window.battleMan=(id)=>men[id];
  const pose=(e)=>{const m=lab.view.models.get(e.id);return m&&l0.get(m)};
  const seen=new Set(B.events);
  // battleAhead: works on the next step of the battle for so many milliseconds, between two pictures. battleTick does what is left of it, and shows it
  let ahead=null;window.battleAhead=(ms)=>{const t=performance.now();ahead??=B.slices();if(ahead===true)return;while(performance.now()-t<ms)if(ahead.next().done){ahead=true;return}};
  window.battleTick=()=>{
    if(ahead!==true){ahead??=B.slices();while(!ahead.next().done);}ahead=null;g.ticks++;g.time=g.ticks*.1;let away=false;
    for(const u of B.men){const e=men[u.id];if(!e)continue;
      if(u.life<=0){men[u.id]=null;away=true;e.x=X(u.r,u.d);e.z=Z(u.r,u.d);g.casualty(e,0);const f=g.fallen[g.fallen.length-1];if(u.thrown){const [a,b,v]=u.thrown,k=v*(.12+.12*u.dice);f.fly=[f.x,f.z,(a*c+b*n)*k,(-a*n+b*c)*k,.10+.32*u.dice]}g.objects.delete(e.id);e.hp=0;continue}
      if(u.gone){men[u.id]=null;away=true;g.objects.delete(e.id);e.hp=0;continue}
      const x=X(u.r,u.d),z=Z(u.r,u.d),l=Math.hypot(x-e.x,z-e.z),v=l*10,go=v>(e.went?.10:.28)&&!u.body.post;e.went=go;e.px=e.x;e.pz=e.z;e.x=x;e.z=z;e.vx=x-e.px;e.vz=z-e.pz;e.angle=e.front=A+u.a;e.walk+=l;e.hp=e.max;e.steady=10;e.cd=1;
      e.action=go?'walk':'idle';
      if(u.blow&&u.blow!==e.blow){e.blow=u.blow;const to=men[u.blow.to.id];e.swing={at:g.time,delay:u.blow.delay,to:to?.id||0,mobile:go||e.sim.K.horse,spent:false}}
      else if(e.swing){const s=e.swing;if(!s.spent&&g.time-s.at>=s.delay-.001){s.spent=true;if(e.blow?.shot){const to=g.get(s.to);if(to){g.strike(e,to,{...g.stats(e),range:60,interval:9});const p=g.projectiles[g.projectiles.length-1];if(p)p.damage=0}}}else if(s.spent&&g.time-s.at>s.delay/zi)e.swing=null;if(!go&&e.swing)e.action='attack'}
      const d=pose(e),over=B.result==='saved'&&B.events.find(q=>q.type==='saved');if(d){if(over&&u.side==='vienna'&&B.t>over.t+6)d.quiet=true;/* or the game lowers the pikes of all who stand *//* the lance comes down only at a full gallop, each man in his own moment, and stays down while he rides */if(u.side==='hussar'){const on=u.body.order.type==='charge';d.charging=on&&v>(d.charging?4.2:7.5+u.dice*1.2)}d.pikesDown=u.kind==='pike'&&u.side!=='otto'&&(u.body.order.type==='press'||u.body.id==='v-pike'&&B.t>38&&!(over&&B.t>over.t+6));/* the friends who come are not met with lowered pikes */
        if(u.kind==='sabre'){const w=.5+.5*Math.sin(B.t*3.1+u.id*1.7);d.cheer=(d.cheer||0)+((v>4&&B.charged?.35+.65*w:0)-(d.cheer||0))*.35}
        if(u.body.horn){const h=B.events.find(q=>q.type==='horn');d.horn=h?clamp01((B.t-h.t)/.7)*clamp01((h.t+3.2-B.t)/.5):0}
        if(B.result==='saved'&&(u.side==='vienna'||u.side==='hussar')&&u.kind!=='shot'){const s=over.t+8.6+(u.id%7)*.15;d.cheer=clamp01((B.t-s)/.35)}}}
    if(away)g.units=g.units.filter(e=>e.hp>0);
    // balls fly by themselves; they hit nobody, the battle has decided that already
    g.projectiles=g.projectiles.filter(p=>(p.left-=.1)>.03);
    for(const e of B.events)if(!seen.has(e)){seen.add(e);if(e.type==='gun')fire(e);window.battleEvent?.(e)}
    for(const e of guns)if(e){e.hp=e.max;e.cd=1;e.steady=10;e.action=e.swing?'attack':'idle';if(e.swing&&g.time-e.swing.at>1.3)e.swing=null}strike()
    g.dirty=false;g.winner=null;g.events.length=0};
  const clamp01=(x)=>Math.max(0,Math.min(1,x));
  return JSON.stringify({t:B.t,alive:men.filter(Boolean).length,fallen:g.fallen.length,deck})};
return 1})()
