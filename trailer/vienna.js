(()=>{
// Vienna, September 1683, out of the game's own pieces: the winged hussars of the King of Poland, the camp of the besiegers, the colours of the three armies
const P=knPot,xx=[-1,1];
// The dyes of the armies: rome rides as Poland (crimson), spain stands for the men of Vienna (blue), dune for the Ottomans (green)
clTints[8].set(0xa81222);clTints[7].set(0x2f4f92);clTints[3].set(0x3f6b45);
// The foot of the relief army, regiments of the Empire: the pikes and muskets of the west, in coats of undyed, pearl-grey wool
clTints[6].set(0xc4bca6);
// Two wooden wings behind the shoulders, bent forward over the head, a comb of eagle feathers along each
const arc=(t)=>{const y=106+134*Math.pow(t,.86),z=-19-13*Math.sin(Math.PI*Math.min(1,t*.92))+34*Math.pow(t,3.2);return[y,z]};
const wings=(p)=>{for(const k of xx){const n=p.far?5:11,at=(t)=>{const [y,z]=arc(t);return[k*(7.5+15*Math.pow(t,1.15)),y,z]};
  p.on(knB.chest).use("wool",0xa81222,0),p.tube(Array.from({length:n+1},(_,i)=>at(i/n)),1.7,{seg:p.far?4:6});
  p.use("gild",P.gold);for(const t of[.02,.34,.68,1])p.ball(...at(t),2.3,2.3,2.3,6,4);
  const m=p.far?11:24;for(let i=0;i<m;i++){const t=.10+.90*i/(m-1),[y,z]=arc(t),[y2,z2]=arc(Math.min(1,t+.02)),[y1,z1]=arc(Math.max(0,t-.02)),dir=Math.atan2(z2-z1,y2-y1),lean=dir-1.18+.22*t,L=(29+5*Math.sin(t*3))*(p.far?1.05:1),w=p.far?9.5:4.6,q=at(t);
    const a=k*(.85+.25*t),D=[k*.46,Math.cos(lean)*.888,Math.sin(lean)*.888],U=[Math.cos(a),0,-Math.sin(a)],h=(f,b=0)=>[q[0]+D[0]*L*f,q[1]+D[1]*L*f+b,q[2]+D[2]*L*f];
    p.use("plume",i%4===3?0xc9c2b4:0xf6f2e8),p.tube([h(-.02),h(.35),h(.78),h(1)],[[w*.30,.45],[w*.52,.40],[w*.46,.32],[w*.10,.15]],{seg:4,up:U,cap:""});}
}};
// The skin of a leopard over the shoulder
const skin=(p)=>knCape(p,{hem:88,wide:17,hex:0xb98a45,dye:0,fur:0});
// The kopia: twice as long as a common lance, hollow and light, a long pennon of plain crimson (no colours of any country)
const kopiaOf=(o={})=>(p,c)=>{p.on(knB.main),knHaft(p,-64,300,o.gold?1.9:1.5,o.gold?0xd8ac45:0xb7502f,4);p.use("gild",P.gold),p.ball(0,9,0,6.2,6.2,6.2,10,6);o.gold&&[40,95,150,205,260].forEach(y=>p.ball(0,y,0,3.1,2.2,3.1,8,5)),p.use("leather",P.dark),p.tube([[0,-14,0],[0,6,0]],1.9,{seg:6});knSocket(p,296,306,1.9);p.use("steel",P.edge),p.blade([[305,1.3,1],[311,2.6,.9],[328,.1,.1]]);
  for(const [h,hex] of o.gold?[[0,0xd8ac45],[1,0xb98a2e]]:[[0,0xa81222],[1,0x7d0e1a]])p.use("wool",hex,0),p.on(knB.flag),p.with({flutter:.25,bone:[knB.flag,knB.flag,0]},()=>p.grid(p.far?5:10,1,(s,t,o)=>{const Lg=118*(1-.12*h),H=10.5*(1-.55*s);o.x=Math.sin(s*7+h)*2.2*s,o.y=290-h*H-t*H+0*s,o.z=-1.5-s*Lg},{thick:.5}));},kopia=kopiaOf();
const horse={cloth:1,long:1,tassels:1,seat:2},plate=(o={})=>()=>["harness",{school:"france",trim:P.gold,coat:0,hex:P.bright,skirt:["damask",1,1],hem:74,s:1.02,...o}];
const pot=()=>knHat((p)=>{knNasal(p,{hex:P.bright,trim:P.gold,tall:1.05});},"rim",{plume:1}),plumed=()=>knHat((p)=>{knNasal(p,{hex:P.bright,trim:P.gold,tall:1.1});knPlume(p,183,-4,{len:24,tip:P.white});},"rim",{plume:1});
const hussar={looks:2,suit:plate(),over:(p)=>{knSash(p,{mat:"damask",off:5.6,wide:4});knScabbard(p,64)},back:(p)=>{wings(p);skin(p)},hats:[pot(),plumed()],weapon:kopia,shield:()=>{},horse};
knBooks.rome.kit.lancer=hussar;
// The leader, an elite of the game: gilded from helmet to spur, a tall plume, the same wings, a gilded lance, his horse in gilded plate
const royal=()=>knHat((p)=>{knNasal(p,{hex:P.gold,trim:P.bright,tall:1.15});p.use("plume",0xf3efe4),p.on(knB.head);for(let i=0;i<(p.far?3:6);i++)p.tube([[0,184,-2],[(i-2.5)*1.6,200-i*.6,-5],[(i-2.5)*3,204-i,-16],[(i-2.5)*3.4,194,-26]],[[1.6,.8],[2.6,.9],[2.4,.7],[.6,.2]],{seg:4});},"rim",{plume:1});
knBooks.rome.kit.gendarme=knBooks.rome.kit.knight={...hussar,suit:plate({hex:P.gold,trim:P.bright}),hats:[royal()],weapon:kopiaOf({gold:1}),horse:{...horse,long:1,bard:2,bardHex:0xd0a23e}};
// His lieutenant with the war horn: an ox horn as long as an arm, bound with gold
const warHorn=(p)=>{p.on(knB.main);const c=[[0,-17,0],[0,-6,0],[0,8,-.6],[0,21,-3.4],[0,33,-9],[0,43,-17.5],[0,49,-27]],r=[1.0,1.5,2.3,3.4,4.7,6.2,7.8];p.use("wood",0x3b2415),p.tube(c,r,{seg:p.far?6:12});p.use("gild",P.gold);for(const [i,w] of[[1,2.1],[3,4.0],[5,6.8]]){const a=c[i],b=[(c[i][0]+c[i+1][0])/2,a[1]+(c[i+1][1]-a[1])*.22,a[2]+(c[i+1][2]-a[2])*.22];p.tube([a,b],w,{seg:p.far?6:12})}
  p.tube([[0,-19,0],[0,-16,0]],[1.7,1.3],{seg:8});p.tube([c[6],[0,50.5,-29.5]],[8.4,8.9],{seg:p.far?7:14});};
knBooks.rome.kit.hussar={...hussar,suit:plate({trim:P.gold}),hats:[plumed()],weapon:warHorn};
// Some have left the lance and drawn the szabla: a curved sabre, broad towards the point, a guard of brass
const szabla=(p)=>{p.on(knB.main).use("steel",P.edge);p.blade([[4,2.5,.8,0],[24,2.7,.75,-1.2],[46,3.0,.7,-5],[64,3.4,.6,-11],[80,3.0,.45,-19],[92,.3,.1,-27]]);p.use("gild",P.gold);p.tube([[-7,2,0],[7,2,0]],1.1,{seg:6});p.tube([[0,2,5],[0,-7,8],[0,-15,3]],.8,{seg:5});p.use("leather",P.dark);p.tube([[0,-15,1],[0,2,0]],1.6,{seg:6})};
knBooks.rome.kit.rider={...hussar,weapon:szabla};
// Janissaries: the tall white cap of felt that falls down the back
const bork=()=>knHat((p)=>{p.on(4).use("wool",0xf0eadc,0);p.loft([[169,11.2,12.1,13,0],[176,10.6,11.4,12.2,0],[188,9.4,9.4,9.8,-1],[197,8.6,7.2,8.2,-4],[199.5,3,2.4,3,-6]],{seg:14,smooth:2,cap:"t"});p.grid(p.seg(6,3),p.far?3:6,(u,v,o)=>{o.x=(u-.5)*17*(1-.12*v),o.y=197-v*45,o.z=-9.5-7.5*Math.sin(Math.min(1,v*1.5)*1.4)+Math.abs(u-.5)*3},{thick:1});p.use("gild",P.gold);p.loft([[168.6,11.4,12.4,13.3,0],[172.2,11.2,12.1,13,0]],{seg:14,thick:.5});p.at(0,172,12.6,0,0,0,()=>p.slab([[-1,0],[-.8,9],[0,11],[.8,9],[1,0]],0,1));},"rim",{plume:1});
// The game has no Ottoman man-at-arms and would dress him as a man of the north, horns and all: here he is a janissary in a quilted coat
knBooks.dune.kit.manatarms={...knBooks.dune.kit.spearman,weapon:knBooks.dune.kit.swordsman.weapon};
for(const k of["handgunner","swordsman"]){const e=knEntry("dune",k);knBooks.dune.kit[k]={...e,hats:k==="handgunner"?[bork()]:[bork(),...(e.hats||[])]}}
knBooks.dune.kit.manatarms.hats=[bork()];
// Janissaries on horseback: the white cap, the coat of the foot, a curved sword
{const f=knBooks.dune.kit.handgunner,e=knEntry("dune","rider");knBooks.dune.kit.rider={...e,suit:f.suit||e.suit,looks:f.looks||e.looks,over:f.over,hats:[bork()]}}
// (only now: who has no dress of his own in the game borrows it from another realm, and must not borrow this one)
for(const k of["handgunner","pikeman"])knBooks.france.kit[k]=knEntry("spain",k);
// The camp: round tents of striped cloth, great ones for the pashas, a pole with horse tails before them
const tug=(p,x,z,h)=>p.at(x,0,z,()=>{p.use("oak",0x7a2c20);p.beam([0,0,0],[0,h,0],.06,.05);p.use("gilt",0xc9a040);p.at(0,h,0,()=>p.turn([[.06,-.06],[.09,.04],[0,.16]],8,{cap:false}));p.use("cloth",0xb8281f,{vary:0});for(const s of[-1,0,1])p.beam([s*.05,h-.08,.04],[s*.12,h-.72,.08],.07,.03)});
const cols=[[1,0xe6dcc2],[1,0xc9a040],[0,0xe2d6ba],[1,0xb8281f]];
twBooks.dune.house=(p,o)=>{const v=(o.v??o.seed??0)%4,[dye,pale]=cols[v],r=[1.25,1.45,1.15,1.35][v];p.at(0,0,0,(v*1.3)%.6-.3,()=>twTent(p,r,r*1.55,{dye,pale,door:1,wall:.42}));p.at(1.45,0,1.3,()=>p.crate(.4));if(v%2)p.at(-1.45,0,1.2,()=>p.sack());tug(p,-1.5,1.5,1.9);p.height=r*1.6};
twBooks.dune.barracks=(p,o)=>{twTent(p,2.05,3.5,{dye:1,pale:0xc9a040,door:1,wall:.40});for(const s of[-1,1]){tug(p,s*1.75,1.9,3.0);p.at(s*2.0,0,-.6,()=>twTent(p,.62,1.25,{dye:0,pale:0xb8281f,wall:.45}))}p.at(0,0,2.2,()=>p.carpet?.());p.height=3.6};
// Stone and brick of a wall that has been blown up: a low heap, deeper at its ends
const heap=(()=>{let geo;return()=>{if(geo)return geo;const pos=[],nor=[],col=[];let q=7;const R=()=>(q=q*16807%2147483647)/2147483647;
  for(let i=0;i<46;i++){const x=(R()-.5)*1.5,z=(R()-.5)*3.4*(.5+R()*.5),k=.05+.17*R()*R()+.03,h=k*(.6+R()*.7),y=.02+Math.max(0,.13-Math.abs(z)*.06)*R(),a=R()*6.28,b=(R()-.5)*.9,c=[[.62,.55,.43],[.70,.62,.48],[.55,.36,.27],[.47,.43,.37]][i%4],C=Math.cos(a),S=Math.sin(a),D=Math.cos(b),E=Math.sin(b);
    const V=[];for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1]){const u=sx*k,v=sy*h*.5,w=sz*k*.8,u2=u*D-v*E,v2=u*E+v*D;V.push([x+u2*C+w*S,Math.max(-.02,y+h*.4+v2),z-u2*S+w*C])}
    for(const f of[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]){const A=V[f[0]],B=V[f[1]],K=V[f[2]],e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],g=[K[0]-A[0],K[1]-A[1],K[2]-A[2]],n=[e[1]*g[2]-e[2]*g[1],e[2]*g[0]-e[0]*g[2],e[0]*g[1]-e[1]*g[0]],L=Math.hypot(...n)||1;for(const t of[0,1,2,0,2,3]){pos.push(...V[f[t]]);nor.push(n[0]/L,n[1]/L,n[2]/L);col.push(...c)}}}
  geo=new li();geo.setAttribute("position",new qt(new Float32Array(pos),3));geo.setAttribute("normal",new qt(new Float32Array(nor),3));geo.setAttribute("color",new qt(new Float32Array(col),3));return geo}})();
window.filmRubble=(b)=>{const v=lab.view,m=new ci(heap(),new Ms({vertexColors:true}));m.position.set(b.x,0,b.z);m.rotation.y=(b.id%2)*Math.PI+(b.id%5)*.1;m.castShadow=m.receiveShadow=true;v.scene.add(m);return m};
// Stones and beams that fly, each on its own arc; they turn, fall and lie
window.filmStones=(walls,now=0)=>{const v=lab.view,g=new Js(1,1,1),L=[];let q=11;const R=()=>(q=q*16807%2147483647)/2147483647;for(const b of walls)for(let i=0;i<10;i++){const wood=false,k=(.05+.17*R()*R())*(b.small?.6:1),m=new ci(g,new Ms({color:wood?0x5a4029:[0xb09a74,0x9a8562,0x8a5a42,0x7d7260][i%4]}));m.scale.set(wood?.09:k,wood?.75:k*(.6+.6*R()),wood?.09:k*(.8+.5*R()));m.castShadow=true;v.scene.add(m);const a=R()*6.283,o=1+R()*3.4;L.push({m,x:b.x+(R()-.5),y:(b.h??.4)+R()*(b.small?.3:1.3),z:b.z+(R()-.5)*.6,vx:Math.sin(a)*o,vy:3.4+R()*6.2,vz:Math.cos(a)*o,w:[R()*9-4.5,R()*9-4.5,R()*9-4.5],h:k*.4})}
  const before=window.filmTick;window.filmTick=(t)=>{before?.(t);const s=Math.max(0,t-now);for(const o of L){const end=(o.vy+Math.sqrt(o.vy*o.vy+2*9.2*(o.y-o.h)))/9.2,u=Math.min(s,end);o.m.position.set(o.x+o.vx*u,Math.max(o.h,o.y+o.vy*u-4.6*u*u),o.z+o.vz*u);o.m.rotation.set(o.w[0]*u,o.w[1]*u,o.w[2]*u)}};return L};
return Object.keys(twBooks).join()+' '+typeof knSuit.harness})()
