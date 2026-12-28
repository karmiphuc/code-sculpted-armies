(()=>{
// Who goes where. Every man has a place in his body of men (file and rank), the body goes along its path, and he walks to his place as a man or a horse can:
// he gathers speed, slows down and turns. The rules of the game only strike and shoot; they never move him. So nobody is pulled two ways
const turnTo=(a,b,most)=>{const d=Math.atan2(Math.sin(b-a),Math.cos(b-a));return a+Math.max(-most,Math.min(most,d))};
const hash=(i,k)=>{const s=Math.sin(i*12.9898+k*78.233)*43758.5453;return s-Math.floor(s)};
window.moves=(g,A)=>{
  const c=Math.cos(A),n=Math.sin(A),W=(r,d)=>[C.x+r*c+d*n,C.z-r*n+d*c],men=troops.filter(q=>q.g.path);if(!men.length)return;
  const groups=new Map;for(const q of men){const l=groups.get(q.o)??[];l.push(q);groups.set(q.o,l)}
  // Where the head of a body is at second t: [right, down, turn]
  const along=(P,t)=>{let i=0;while(i<P.length-1&&P[i+1][0]<=t)i++;const a=P[i],b=P[i+1];if(!b||t<=a[0])return[a[1],a[2],a[3]];const k=(t-a[0])/(b[0]-a[0]),w=Math.atan2(Math.sin((b[3]-a[3])*Math.PI/180),Math.cos((b[3]-a[3])*Math.PI/180))*180/Math.PI;return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+w*k]};
  for(const [o,l] of groups){const G=l[0].g,P=G.path.map(p=>p.slice()),t0=G.start;P.forEach((p,i)=>p[3]??=i?P[i-1][3]:t0);l.P=P;
    l.forEach((q,i)=>{const u=q.u,h=te[u.kind].mounted;q.i=i;q.file=i%G.files;q.rank=Math.floor(i/G.files);q.loose=[(hash(u.id,1)-.5)*G.loose,(hash(u.id,2)-.5)*G.loose];q.back=q.rank;q.late=hash(u.id,3)*(h?.12:.22);q.horse=h;q.vx=q.vz=0;q.off=0;const s=place(q,l,0,0);q.X=s[0];q.Z=s[1];q.a=A+(s[2])*Math.PI/180;u.x=u.px=q.X;u.z=u.pz=q.Z;u.angle=u.front=q.a;u.hp=u.max*(G.hp??.45);u.steady=10;g.command(u,'hold')})}
  function place(q,l,t,back){const G=q.g,m=q.back*G.row+back,s=(q.file-(G.files-1)/2)*G.gap+q.loose[0],lag=q.late+(G.snake?m/G.snake:q.back*(q.horse?.05:.07)),[r,d,w]=along(l.P,Math.max(0,t-lag-q.off)),y=(G.snake?0:-m)+q.loose[1]-(G.skein?Math.abs(s)*G.skein:0)/* like geese: the middle ahead, the arms trailing back */,a=w*Math.PI/180;return[...W(r+s*Math.cos(a)+y*Math.sin(a),d-s*Math.sin(a)+y*Math.cos(a)),w]}
  const doomed=[];for(const [o,l] of groups)for(const D of l[0].g.doom||[])for(const q of l)if(hash(q.u.id,7+D[0])<D[2]&&(D[3]==null||q.rank<=D[3]))doomed.push([D[0]+hash(q.u.id,9)*(D[1]-D[0]),q]);
  window.moveStep=(T,before)=>{
    if(before){for(const q of men){const u=q.u;if(!(u.hp>0))continue;u.steady=10;if(q.foe&&q.foe.hp>0&&q.inn){if(!u.swing&&u.cd<.05&&(u.order!=='attack'||u.target!==q.foe.id))g.command(u,'attack',q.foe)}else if(u.order!=='hold'&&!u.swing)g.command(u,'hold');if(q.g.pokes){/* he rides up, cuts at whoever stands nearest and is gone again */let b=null,l=2.5;for(const e of troops)if(e.u.hp>0&&g.hostile(e.u.team,u.team)){const y=Math.hypot(e.u.x-u.x,e.u.z-u.z);if(y<l)l=y,b=e.u}if(b){if(!u.swing&&u.cd<.05)g.command(u,'attack',b)}else if(!u.swing&&u.order!=='hold')g.command(u,'hold');continue}
      if(q.g.wait!=null&&T<q.g.wait||q.fast){u.cd=Math.max(u.cd,.12)}}return}
    for(const d of doomed)if(d&&!d.done&&T>=d[0]){d.done=1;const q=d[1];if(q.u.hp>0){const by=troops.find(e=>e.u.hp>0&&e.u.team!==q.u.team&&g.hostile(e.u.team,q.u.team));by&&g.hurt(q.u,999,by.u.team,by.u)}}
    for(const [o,l] of groups){const G=l[0].g;
      // When a man falls, the one behind him steps up into his place
      if(G.relief!==0)for(const q of l)if(!(q.u.hp>0)&&!q.gone){q.gone=1;for(const e of l)if(e.u.hp>0&&e.file===q.file&&e.rank>q.rank)e.up=(e.up||0)+1,e.upAt=T+.5+hash(e.u.id,4)*.5}
      for(const q of l){const u=q.u;if(!(u.hp>0))continue;if(q.up&&T>=q.upAt)q.back=Math.max(0,q.back-q.up),q.up=0;
        const s=place(q,l,T,0),e=place(q,l,T+.1,0),h=q.horse,dt=.1;let tx=(e[0]-s[0])/dt,tz=(e[1]-s[1])/dt;
        // In the press he picks a foe before him, steps in, strikes and steps back again. No two do it at the same moment
        if(!h&&!G.shoots&&te[u.kind].range<2.2&&G.fights!==0){const w=.50+.12*Math.min(3,te[u.kind].range);if(T>=(q.look||0)){q.look=T+.4+.3*hash(u.id,T);let best=null,least=1.9+w*.5;if(!(Math.hypot(tx,tz)>.8))for(const e2 of troops)if(e2.u.hp>0&&e2.u.team!==u.team&&g.hostile(e2.u.team,u.team)){const y=Math.hypot(e2.u.x-s[0],e2.u.z-s[1]);if(y<least)least=y,best=e2.u}q.foe=best;q.beat??=T+hash(u.id,5)*1.6}
          if(q.foe&&q.foe.hp>0){if(T>=q.beat){q.beat=T+1.5+1.3*hash(u.id,T+1);q.inTill=T+1.05}q.inn=T<q.inTill;const x=s[0]-q.foe.x,z=s[1]-q.foe.z,y=Math.hypot(x,z)||1;if(G.holds){/* he keeps his ground: he strikes at whoever comes, and does not take a step */}else if(q.inn){const k=Math.max(0,Math.min(.55,y-w));s[0]-=x/y*k;s[1]-=z/y*k}else if(!u.swing){s[0]+=x/y*.12;s[1]+=z/y*.12}}else q.inn=false}
        const strike=u.swing&&!q.fast,kp=h?3.2:5,kd=h?3.6:4.4;let ax=kp*(s[0]-q.X)+kd*(tx-q.vx),az=kp*(s[1]-q.Z)+kd*(tz-q.vz);
        const most=h?(G.top?15:6):7,m=Math.hypot(ax,az);if(m>most)ax*=most/m,az*=most/m;q.vx+=ax*dt;q.vz+=az*dt;if(strike&&!h)q.vx*=.3,q.vz*=.3;
        let v=Math.hypot(q.vx,q.vz);const top=G.top||(h?7.2:3.1);if(v>top)q.vx*=top/v,q.vz*=top/v,v=top;
        const near=Math.hypot(s[0]-q.X,s[1]-q.Z),wants=Math.hypot(tx,tz);
        // He does not shuffle: a small difference is left alone until it is worth a step
        if(wants<.05&&(q.still?near<(h?.35:q.foe?(q.inn?.04:.1):.22):near<(h?.2:q.inn?.04:.1)&&v<(h?1:.6)))q.still=1,q.vx=q.vz=v=0;else q.still=0;
        const px=q.X,pz=q.Z;q.X+=q.vx*dt;q.Z+=q.vz*dt;u.px=px;u.pz=pz;u.x=q.X;u.z=q.Z;u.vx=q.vx*dt;u.vz=q.vz*dt;q.fast=h&&v>1.2&&!G.shoots||!h&&v>.5;
        const go=v>(q.went?.08:.2);q.went=go;let fd=s[2];if(G.faces)for(const [t9,w9] of G.faces)if(T>=t9+hash(u.id,6)*.7)fd=w9;let face=A+fd*Math.PI/180;if(q.foe&&q.foe.hp>0&&!h&&wants<.8)face=Math.atan2(q.foe.x-u.x,q.foe.z-u.z);else if(v>(G.backs?99:.45))face=Math.atan2(q.vx,q.vz);if(strike){const foe=g.get(u.swing.to);if(foe&&!(h&&go))face=Math.atan2(foe.x-u.x,foe.z-u.z)}
        q.a=turnTo(q.a,face,(h?2.8:5)*dt);u.angle=u.front=q.a;
        if(G.shoots&&u.swing)u.swing.mobile=true;
        if(go&&(!u.swing||G.shoots||h)){if(u.swing&&!G.shoots&&!G.pokes&&v>1.2)u.swing=null;else if(u.swing&&G.pokes)u.swing.mobile=true;u.action='walk'}else if(!u.swing)u.action='idle';
        u.walk=(q.walk0??=u.walk||0)+(q.way=(q.way||0)+v*dt);
        // Riders at speed ride down whoever stands before them; each costs time
        if(G.ram&&v>(h?2:.9))for(const e of troops)if(G.ram.includes(e.o)&&e.u.hp>0&&g.hostile(e.u.team,u.team)){const x=e.u.x-u.x,z=e.u.z-u.z,S=Math.sin(q.a),K=Math.cos(q.a),f=x*S+z*K,w=x*K-z*S;if(f>-.2&&f<(G.reach||1)&&Math.abs(w)<(G.reach?.62:.46)){g.hurt(e.u,999,u.team,u);if(h){const c9=g.fallen?.find(c=>c.id===e.u.id);if(c9){const r9=hash(e.u.id,8);c9.fly=[c9.x,c9.z,Math.sin(q.a+(r9-.5)*1.3)*v*(.16+.14*r9),Math.cos(q.a+(r9-.5)*1.3)*v*(.16+.14*r9),.12+.36*r9]}}/* a horse at full speed throws him */q.off+=G.top?.02:.07;q.vx*=G.top?.98:.93;q.vz*=G.top?.98:.93}}
      }}
  };
  window.moveStep(-1,true);
};
return 1})()
