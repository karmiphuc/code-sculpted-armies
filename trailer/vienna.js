(()=>{
// Vienna, September 1683, out of the game's own pieces: the winged hussars of the King of Poland, the camp of the besiegers, the colours of the three armies
const P=knPot,xx=[-1,1];
// The dyes of the armies: rome rides as Poland (crimson), spain stands for the men of Vienna (blue), dune for the Ottomans (green)
clTints[8].set(0xa81222);clTints[7].set(0x2f4f92);clTints[3].set(0x2c7a3e);
// Two wooden wings behind the shoulders, bent forward over the head, a comb of eagle feathers along each
const arc=(t)=>{const y=106+134*Math.pow(t,.86),z=-19-13*Math.sin(Math.PI*Math.min(1,t*.92))+34*Math.pow(t,3.2);return[y,z]};
const wings=(p)=>{for(const k of xx){const n=p.far?5:11,at=(t)=>{const [y,z]=arc(t);return[k*(8.5+6.5*t),y,z]};
  p.on(knB.chest).use("wool",0xa81222,0),p.tube(Array.from({length:n+1},(_,i)=>at(i/n)),1.7,{seg:p.far?4:6});
  p.use("gild",P.gold);for(const t of[.02,.34,.68,1])p.ball(...at(t),2.3,2.3,2.3,6,4);
  const m=p.far?9:19;for(let i=0;i<m;i++){const t=.10+.90*i/(m-1),[y,z]=arc(t),[y2,z2]=arc(Math.min(1,t+.02)),[y1,z1]=arc(Math.max(0,t-.02)),dir=Math.atan2(z2-z1,y2-y1),lean=dir-1.18+.22*t,L=(25+5*Math.sin(t*3))*(p.far?1.05:1),w=p.far?8:4.9,q=at(t);
    p.use("plume",i%5===4?0xb9b2a4:0xf3efe4),p.at(q[0],q[1],q[2],lean,0,-k*.10,()=>p.slab([[-.35,0],[-.45,L*.62],[0,L],[.45,L*.62],[.35,0]],0,w));}
}};
// The skin of a leopard over the shoulder
const skin=(p)=>knCape(p,{hem:88,wide:17,hex:0xb98a45,dye:0,fur:0});
// The kopia: twice as long as a common lance, hollow and light, a long pennon of red and white
const kopia=(p,c)=>{p.on(knB.main),knHaft(p,-64,300,1.5,0xb7502f,4);p.use("gild",P.gold),p.ball(0,9,0,6.2,6.2,6.2,10,6);p.use("leather",P.dark),p.tube([[0,-14,0],[0,6,0]],1.9,{seg:6});knSocket(p,296,306,1.9);p.use("steel",P.edge),p.blade([[305,1.3,1],[311,2.6,.9],[328,.1,.1]]);
  for(const [h,hex] of[[0,0xece6d8],[1,0xa81222]])p.use("wool",hex,0),p.on(knB.flag),p.with({flutter:.25,bone:[knB.flag,knB.flag,0]},()=>p.grid(p.far?5:10,1,(s,t,o)=>{const Lg=118*(1-.12*h),H=10.5*(1-.55*s);o.x=Math.sin(s*7+h)*2.2*s,o.y=290-h*H-t*H+0*s,o.z=-1.5-s*Lg},{thick:.5}));};
const horse={cloth:1,long:1,tassels:1,seat:2},plate=(o={})=>()=>["harness",{school:"france",trim:P.gold,coat:0,hex:P.bright,skirt:["damask",1,1],hem:74,s:1.02,...o}];
const pot=()=>knHat((p)=>{knNasal(p,{hex:P.bright,trim:P.gold,tall:1.05});},"rim",{plume:1}),plumed=()=>knHat((p)=>{knNasal(p,{hex:P.bright,trim:P.gold,tall:1.1});knPlume(p,183,-4,{len:24,tip:P.white});},"rim",{plume:1});
const hussar={looks:2,suit:plate(),over:(p)=>{knSash(p,{mat:"damask",off:5.6,wide:4});knScabbard(p,64)},back:(p)=>{wings(p);skin(p)},hats:[pot(),plumed()],weapon:kopia,shield:()=>{},horse};
for(const k of["lancer","knight"])knBooks.rome.kit[k]=hussar;
// The king: gilded, with the same wings, a sabre in his hand
knBooks.rome.kit.cataphract={...hussar,suit:plate({hex:P.gold,trim:P.bright}),hats:[plumed()],weapon:undefined,horse:{...horse,bard:2}};
// Janissaries: the tall white cap of felt that falls down the back
const bork=()=>knHat((p)=>{p.on(4).use("wool",0xf0eadc,0);p.loft([[169,11.2,12.1,13,0],[176,10.6,11.4,12.2,0],[188,9.4,9.4,9.8,-1],[197,8.6,7.2,8.2,-4],[199.5,3,2.4,3,-6]],{seg:14,smooth:2,cap:"t"});p.grid(p.seg(6,3),p.far?3:6,(u,v,o)=>{o.x=(u-.5)*17*(1-.12*v),o.y=197-v*45,o.z=-9.5-7.5*Math.sin(Math.min(1,v*1.5)*1.4)+Math.abs(u-.5)*3},{thick:1});p.use("gild",P.gold);p.loft([[168.6,11.4,12.4,13.3,0],[172.2,11.2,12.1,13,0]],{seg:14,thick:.5});p.at(0,172,12.6,0,0,0,()=>p.slab([[-1,0],[-.8,9],[0,11],[.8,9],[1,0]],0,1));},"rim",{plume:1});
for(const k of["handgunner","swordsman","manatarms"]){const e=knEntry("dune",k);knBooks.dune.kit[k]={...e,hats:k==="handgunner"?[bork()]:[bork(),...(e.hats||[])]}}
// The camp: round tents of striped cloth, great ones for the pashas, a pole with horse tails before them
const tug=(p,x,z,h)=>p.at(x,0,z,()=>{p.use("oak",0x7a2c20);p.beam([0,0,0],[0,h,0],.06,.05);p.use("gilt",0xc9a040);p.at(0,h,0,()=>p.turn([[.06,-.06],[.09,.04],[0,.16]],8,{cap:false}));p.use("cloth",0xb8281f,{vary:0});for(const s of[-1,0,1])p.beam([s*.05,h-.08,.04],[s*.12,h-.72,.08],.07,.03)});
const cols=[[1,0xe6dcc2],[1,0xc9a040],[0,0xe2d6ba],[1,0xb8281f]];
twBooks.dune.house=(p,o)=>{const v=(o.v??o.seed??0)%4,[dye,pale]=cols[v],r=[1.25,1.45,1.15,1.35][v];p.at(0,0,0,(v*1.3)%.6-.3,()=>twTent(p,r,r*1.55,{dye,pale,door:1,wall:.42}));p.at(1.45,0,1.3,()=>p.crate(.4));if(v%2)p.at(-1.45,0,1.2,()=>p.sack());tug(p,-1.5,1.5,1.9);p.height=r*1.6};
twBooks.dune.barracks=(p,o)=>{twTent(p,2.05,3.5,{dye:1,pale:0xc9a040,door:1,wall:.40});for(const s of[-1,1]){tug(p,s*1.75,1.9,3.0);p.at(s*2.0,0,-.6,()=>twTent(p,.62,1.25,{dye:0,pale:0xb8281f,wall:.45}))}p.at(0,0,2.2,()=>p.carpet?.());p.height=3.6};
return Object.keys(twBooks).join()+' '+typeof knSuit.harness})()
