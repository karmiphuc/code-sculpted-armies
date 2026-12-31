(()=>{
// The film look on top of the kit's wide lens. Adapted from threejs-cinematic-skill-for-agents by Michael Heina (MIT, LICENSE-cinematic-skill); the unit here is a tile, not a metre
const F=window.cine={on:true,fov:27,eye:[0,1,0],look:[0,1,0],sunYaw:0,sunUp:12.5*Math.PI/180,exposure:1.0,vol:1.0,shaft:1.0,dof:[30,7,9],bloom:1,haze:1,grain:.05,frame:0,dusk:.8,f24:0,key:2,fill:.7,back:.5,dust:1,curve:.6,sat:1.15,black:.004,rush:0,blur:.5,cut:true,/* a look may also set: gain, brighter all over; soft, less out of focus; sharp; flare, the streak of a low sun */gain:1,soft:1,sharp:0,flare:0};
const oldCam=rideCamera;rideCamera=function(v,a,d){oldCam(v,a,d);const c=ride.camera;
  c.fov=F.fov;c.aspect=v.width/v.height;c.near=.12;c.far=560;c.position.set(...F.eye);c.up.set(0,1,0);c.lookAt(...F.look);c.updateProjectionMatrix();c.updateMatrixWorld(true);
  ride.tan=Math.tan(F.fov*Math.PI/360);for(const f of v.game?.fallen||[])if(f.fly){const k=Math.max(0,Math.min(1,(v.game.time+a*.1-f.at)/.75)),e=1-(1-k)*(1-k);f.x=f.fly[0]+f.fly[2]*e;f.z=f.fly[1]+f.fly[3]*e;/* up from the ground in a low arc, and down again; the game itself lets the height run out as 1-(g/.86)^2 */const g=Math.max(0,v.game.time+a*.1-f.at);f.above=g<.62?f.fly[4]*Math.sin(Math.PI*g/.62)/(1-(g/.86)**2):0}
  ride.e=1;ride.k=1;ride.far=480;/* the game draws nobody beyond 150 tiles; here armies stand farther apart */const dx=F.look[0]-F.eye[0],dz=F.look[2]-F.eye[2],l=Math.hypot(dx,dz)||1,reach=F.reach||17;
  ride.shade=reach;v.view.x=F.eye[0]+dx/l*reach*.72;v.view.z=F.eye[2]+dz/l*reach*.72;return c};
const oldHour=rideHour;rideHour=function(view,time,e){oldHour(view,time,e);const u=rideU(),c=Math.cos(F.sunUp);
  rideA.set(Math.sin(F.sunYaw)*c,Math.sin(F.sunUp),Math.cos(F.sunYaw)*c).normalize();u.rideSun.value.copy(rideA);
  u.rideSunTint.value.setRGB(1.0,.70,.40);u.rideDusk.value=F.dusk;u.rideDawn.value=0;u.rideHaze.value*=F.haze;return F.dusk};
const oldLight=rideLight;rideLight=function(view,time){oldLight(view,time);if(F.live)view.gl.shadowMap.autoUpdate=!(F.lean&&turnNo&1);view.sun.intensity*=F.key;view.sun.shadow.normalBias=.055;view.sun.shadow.bias=-.0007;view.sky.intensity*=F.fill;view.scene.traverse(o=>{if(o.isDirectionalLight&&o!==view.sun){o.i0??=o.intensity;o.intensity=o.i0*F.back}})};
// In the game men far off get a new pose only in every second or third picture. At 24 pictures a second that is a stutter: here everybody gets one in each
const oldBegin=trBegin;trBegin=function(...a){const r=oldBegin(...a);if(!F.live){knSeldom=false;knCoarse=false;knSharp=true}return r};
// Buildings come one by one in the game, so that no picture is late. Here none may be missing
tfLater=()=>false;
const oldLevel=knLevel;knLevel=function(d,px){d.tall=px;return oldLevel(d,px)};
// The battle keeps the men apart already; the page does not work out every elbow
const oldRoom=knRoom;knRoom=function(actor,g,x,z,game){return F.live?null:oldRoom(actor,g,x,z,game)};
// How the men of a page move. Two thousand new poses in every picture are too much work, and fewer poses would look choppy. So the army is parted into three
// groups that take turns: in each picture one of them gets new poses, about twenty times a second. And in every picture each man is blended from the pose he showed
// to his newest one: limbs, horse, place and flag together. He is a twentieth of a second late, and nobody can tell
const SETS=3,ROOM=[64e3,40e3,40e3],store={},sets=[];let turnNo=0,mixed=-1;F.k=0;F.now=0;F.dt=0;
F.start=(view)=>{let base=0;const total=ROOM.reduce((a,b)=>a+b),rows=Math.ceil(total/128),data=new Float32Array(128*rows*12),tex=new ns(data,384,rows,1023,1015);/* four floats a dot */tex.minFilter=tex.magFilter=1003;tex.needsUpdate=true;Object.assign(store,{data,tex,rows});knBones.value=tex;
  for(let k=0;k<SETS;k++){const at=base;base+=ROOM[k];const a=new v0(view.scene);a.list=[];a.at=0;a.span=.05;a.fresh=true;a.first=at;a.used=0;a.quiet=0;
    a.bones={count:0,put(B){const n=B.length/12;if(this.count+n>ROOM[k])this.count=0;/* never in this battle: there is room for all of them */const w=at+this.count;data.set(B,w*12);this.count+=n;return w},send(){a.used=this.count;this.count=0;knBones.value=tex}};sets.push(a)}
  for(const p of view.actors.pages)p.mesh.visible=false,p.mesh.ghost.visible=false;view.actors=sets[0];
  // The dead belong to the first group, and whoever has just fallen waits for it
  const rest=view.remains.update;view.remains.update=function(...a){if(F.k===0)return rest.apply(this,a)};const seen=view.inFrame;view.inFrame=(e,pad)=>{const t=ride.tan;ride.tan=t*1.12;try{return seen.call(view,e,pad)}finally{ride.tan=t}}};
F.sets=sets;F.store=store;const share=(a)=>Math.max(0,Math.min(1,(F.now-a.at)/a.span));
const limb=(q)=>Math.max(0,Math.min(1,(F.now-q.t)/q.span));
const oldUnits=tfUnits;tfUnits=function(v,g,alpha){const l=oldUnits(v,g,alpha);return F.live&&sets.length?l.filter(u=>u.id%SETS===F.k):l};
const count=[];const oldDraw=knDraw;knDraw=function(batch,actor,army,state){if(!F.live||!batch.list)return oldDraw(batch,actor,army,state);
  const P=batch.pages,n0=P.length,base=batch.first+batch.bones.count;for(let i=0;i<n0;i++)count[i]=P[i].count;oldDraw(batch,actor,army,state);const d=l0.get(actor);if(!d?.kn)return;
  let q=d.mix;const n=d.B.length;if(!q||q.a.length!==n)q=d.mix={a:new Float32Array(n),b:new Float32Array(n),m:new Float32Array(16),e:new Float32Array(16),no:-9,base:0,on:[],set:batch};
  let first=null;q.on.length=0;for(let i=0;i<P.length;i++){const o=P[i];for(let k=i<n0?count[i]:0;k<o.count;k++){q.on.push(o,k);first??=[o,k]}}if(!first)return;
  const M=first[0].mesh._matricesTexture.image.data,j=first[1]*16,follow=q.no>=turnNo-SETS-1&&Math.abs(M[j+12]-q.e[12])+Math.abs(M[j+14]-q.e[14])<1.6;
  // who lies still needs no blending: his last pose is on the card already
  if(state<0&&follow&&M[j+12]===q.e[12]&&M[j+13]===q.e[13]&&d.B[3]===q.b[3]&&d.B[n-1]===q.b[n-1]&&d.B[n>>1]===q.b[n>>1]&&q.lies>2){q.no=turnNo;return}q.lies=state<0?(q.lies||0)+1:0;
  if(follow){const s=batch.was;for(let i=0;i<16;i++)q.m[i]+=(q.e[i]-q.m[i])*s}
  if(d.posed!==false||!follow){if(follow){const s=limb(q),a=q.a,b=q.b;for(let i=0;i<n;i++)a[i]+=(b[i]-a[i])*s}q.b.set(d.B);q.t=F.now;q.span=batch.span*(d.fall?1:every(d))}
  for(let i=0;i<16;i++)q.e[i]=M[j+i];if(!follow){q.a.set(q.b);q.m.set(q.e)}q.no=turnNo;q.base=base*12;q.set=batch;batch.list.push(q)};
// Which group is it this time, and what does the game believe meanwhile
F.turn=(view,now,dt)=>{turnNo++;F.k=turnNo%SETS;F.now=now;F.dt=dt;const a=sets[F.k];a.was=share(a);a.span=Math.max(.02,a.span+(Math.max(.02,now-a.at)-a.span)*.35);if(now-a.at>.4*Math.max(1,F.speed||1)||now<a.at)a.was=1,a.span=.05;a.at=now;a.list.length=0;view.actors=a;const o=view.game.objects;if(F.k)o.has=()=>true;else delete o.has};
F.done=(view)=>{delete view.game.objects.has};
F.mix=(view)=>{if(mixed===turnNo)return;mixed=turnNo;const D=store.data;for(const a of sets){const s=share(a);let lo=1e9,hi=0;for(const q of a.list){const A=q.a,B=q.b,n=A.length,w=q.base,l=limb(q);for(let i=0;i<n;i++)D[w+i]=A[i]+(B[i]-A[i])*l;if(w<lo)lo=w;if(w+n>hi)hi=w+n;
      const m=q.m,e=q.e,x=m[12]+(e[12]-m[12])*s,y=m[13]+(e[13]-m[13])*s,z=m[14]+(e[14]-m[14])*s,on=q.on;q.x=x;q.y=y;q.z=z;
      for(let i=0;i<on.length;i+=2){const M=on[i].mesh._matricesTexture.image.data,j=on[i+1]*16;for(let c=0;c<11;c++)M[j+c]=m[c]+(e[c]-m[c])*s;M[j+3]=M[j+7]=0;M[j+12]=x;M[j+13]=y;M[j+14]=z}}
    for(const p of a.pages)if(p.drawn)p.mesh._matricesTexture.needsUpdate=true;if(a===sets[F.k])lo=a.first*12,hi=Math.max(hi,(a.first+a.used)*12);send(view,lo,hi)}};
// Only the rows that have changed travel to the card
const send=(view,lo,hi)=>{if(hi<=lo)return;const gl=view.gl,t=gl.properties?.get(store.tex)?.__webglTexture,g=gl.getContext();if(!t||store.tex.version<1){store.tex.needsUpdate=true;return}const row=384*4,y=Math.floor(lo/row),h=Math.min(store.rows,Math.ceil(hi/row))-y;gl.state.activeTexture(g.TEXTURE0);gl.state.bindTexture(g.TEXTURE_2D,t);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.pixelStorei(g.UNPACK_ROW_LENGTH,0);g.pixelStorei(g.UNPACK_SKIP_PIXELS,0);g.pixelStorei(g.UNPACK_SKIP_ROWS,0);g.texSubImage2D(g.TEXTURE_2D,0,0,y,384,h,g.RGBA,g.FLOAT,store.data,y*row)};
// Where a man is seen, which is not quite where the battle has him already
F.shown=(id)=>{const m=lab.view.models.get(id),q=m&&l0.get(m)?.mix;return q&&q.x!==undefined&&turnNo-q.no<9?q:null};
// A flag goes with the man as he is seen, and with the hand that holds it
const oldFly=qtFly;qtFly=function(view,time,dt){if(!F.live||!sets.length)return oldFly(view,time,dt);F.mix(view);const back=[];for(const id of qtFlag.men.keys()){const m=view.models.get(id),d=m&&l0.get(m),q=d?.mix;if(!q||q.x===undefined)continue;const p=m.position;back.push(m,p.x,p.y,p.z,d,d.B);p.set(q.x,q.y,q.z);d.B=store.data.subarray(q.base,q.base+q.a.length)}
  try{oldFly(view,time,F.dt)}finally{for(let i=0;i<back.length;i+=6){back[i].position.set(back[i+1],back[i+2],back[i+3]);back[i+4].B=back[i+5]}}};
const oldRun=gwRun;gwRun=function(name,...a){if(F.live&&sets.length&&(name==='scene'||name==='after'||name==='overlay')&&typeof a[a.length-1]==='number')a[a.length-1]=F.dt;return oldRun(name,...a)};
// Small things that never move, such as rocks, become one piece for each material and region, so that those behind the camera are left out: a few orders to draw instead of hundreds
F.merge=(scene,which)=>{const by=new Map;scene.updateMatrixWorld(true);scene.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&which(o)&&!Array.isArray(o.material)){const w=o.matrixWorld.elements,k=o.material.uuid+(o.castShadow?1:0)+'/'+Math.floor(w[12]/64)+'/'+Math.floor(w[14]/64)+Object.keys(o.geometry.attributes).sort().join();by.has(k)?by.get(k).push(o):by.set(k,[o])}});let n=0;
  for(const l of by.values()){if(l.length<3)continue;const names=Object.keys(l[0].geometry.attributes),sum=l.reduce((s,o)=>s+o.geometry.attributes.position.count,0),out={},ix=[];for(const k of names){const a=l[0].geometry.attributes[k];out[k]=[new a.array.constructor(sum*a.itemSize),a.itemSize,a.normalized]}
    let at=0;const v=new ie(),N=new (l[0].normalMatrix.constructor)();for(const o of l){const g=o.geometry,c=g.attributes.position.count;N.getNormalMatrix(o.matrixWorld);for(const k of names){const a=g.attributes[k],[to,s]=out[k];if(k==='position'||k==='normal'){for(let i=0;i<c;i++){v.fromBufferAttribute(a,i);k==='position'?v.applyMatrix4(o.matrixWorld):v.applyMatrix3(N).normalize();const q=a.normalized?(to instanceof Int8Array?127:32767):1;to[(at+i)*s]=v.x*q;to[(at+i)*s+1]=v.y*q;to[(at+i)*s+2]=v.z*q}}else to.set(a.array.subarray(0,c*s),at*s)}
      if(g.index)for(let i=0;i<g.index.count;i++)ix.push(g.index.array[i]+at);else for(let i=0;i<c;i++)ix.push(at+i);at+=c;o.layers.disableAll();n++}
    const g=new li();for(const k of names)g.setAttribute(k,new un(out[k][0],out[k][1],out[k][2]));g.setIndex(new un(new Uint32Array(ix),1));const m=new ci(g,l[0].material);m.castShadow=l[0].castShadow;m.receiveShadow=l[0].receiveShadow;m.name='merged';g.computeBoundingSphere();scene.add(m)}return n};
F.shades=(view)=>{for(const p of view.actors?.pages||[]){const m=p.mesh;if(m.liveShade||!Object.prototype.hasOwnProperty.call(m,'onBeforeShadow'))continue;m.liveShade=1;const f=m.onBeforeShadow;let cut=new Int32Array(64);m.onBeforeShadow=function(...a){f.apply(this,a);const N=this._multiDrawCounts,n=this._multiDrawCount,M=this._matricesTexture.image.data,R=(ride.shade||60)*1.5+4,x=view.view.x,z=view.view.z;if(cut.length!==N.length)cut=new Int32Array(N.length);for(let i=0,j=0;i<n;i++,j+=16)cut[i]=Math.abs(M[j+12]-x)<R&&Math.abs(M[j+14]-z)<R?N[i]:0;this._multiDrawCounts=cut}}};
// Who is only a few dots tall gets a new pose at every second or third turn, and is blended towards it for as long. He moves in every picture all the same
const every=(d)=>(d.tall>42?1:d.tall>20?2:3)+(F.lean&&d.tall<=90?F.lean>1?2:1:0);
const oldMove=knMove;knMove=function(d,action,t,dist,q,brace,charge,...more){const f_=more[1];d.posed=true;if(F.live&&f_&&d.mix&&!d.fall&&!d.loose&&!f_.climbing&&t>d.last&&t-d.last<.3){const n=every(d);if(n>1&&((turnNo/SETS|0)+d.seed)%n){d.posed=false;f_.landed=false;return}}if(d.pikesDown)brace=true;if(d.quiet){brace=false;d.alert=0;if(action!=="walk")action="idle"}return oldMove(d,action,t,dist,q,brace,d.charging===false?false:(F.rush||d.charging)&&action==="walk"?true:charge,...more)};
// The game paints its clouds strip by strip over many pictures. Here the whole sky is painted at once, when a shot begins and when the light changes: no picture shows half a sky
// look.sky: another set of clouds; the number says how far the pattern is shifted
rideSkyStep=function(view,maker){if((maker.sky||0)!==(F.sky||0)){maker.uniforms.rideWhere.value.x+=(F.sky||0)-(maker.sky||0);maker.sky=F.sky||0;maker.mark=null}const sun=rideU().rideSun.value,gl=view.gl;if(maker.mark&&maker.mark.dot(sun)>.99999&&Math.abs(view.time-maker.time)<(F.live?20:60))return true;
  maker.mark=(maker.mark||new ie()).copy(sun);maker.uniforms.rideWhere.value.z=maker.time=view.time;const was=gl.getRenderTarget(),reset=gl.info.autoReset;
  try{gl.info.autoReset=false;maker.back.scissorTest=false;gl.setRenderTarget(maker.back);gl.render(maker.mesh,maker.eye)}finally{gl.info.autoReset=reset;gl.setRenderTarget(was)}
  [maker.front,maker.back]=[maker.back,maker.front];rideU().rideCloudMap.value=maker.front.texture;maker.at=0;maker.warm=0;return maker.whole=true};
const vs="varying vec2 uvS;void main(){uvS=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
const geo=new li();geo.setAttribute("position",new qt([-1,-1,0,3,-1,0,-1,3,0],3));
const pass=(fs,un)=>{const m=new ci(geo,new Qn({uniforms:un,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:vs,fragmentShader:"varying vec2 uvS;\n"+fs}));m.frustumCulled=false;return m};
let R=null;const V=(v)=>({value:v});
// F.live: a page that must draw sixty pictures a second. It leaves out what only a film can wait for: the depth of field, the smear of a moving camera, and most of the steps through the hazy air
function make(gl,w,h){const live=!!F.live;
  const rt=(k)=>new Rn(Math.max(2,Math.round(w*k)),Math.max(2,Math.round(h*k)),{type:Ts,depthBuffer:false});
  const r={w,h,live,a:rt(1),air:rt(live?.5:1),vol:rt(live?.25:.5),vol2:rt(live?.25:.5),shaft:rt(.25),comp:rt(1),moved:rt(1),dof:rt(1),b:[.5,.25,.125,.0625,.03125].map(k=>[rt(k),rt(k)])};
  const D="uniform vec4 lens;float dep(float d){return 2.*lens.x*lens.y/(lens.y+lens.x-(2.*d-1.)*(lens.y-lens.x));}";
  const U=rideU(),cam={rideEye:U.rideEye,rideAhead:U.rideAhead,rideRight:U.rideRight,rideUp:U.rideUp,lens:U.rideLens,rideSun:U.rideSun,sunCol:U.rideSunTint};
  r.pv=pass(`${D}uniform sampler2D dt;uniform highp sampler2DShadow sh;uniform mat4 shM;uniform vec3 rideEye,rideAhead,rideRight,rideUp,rideSun,sunCol;uniform float amount,dust,seed;
   float lit(vec3 p){vec3 s=(shM*vec4(p,1.)).xyz;if(s.x<.004||s.y<.004||s.x>.996||s.y>.996||s.z>1.)return 1.;return texture(sh,s);}
   float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+1.),f.x),f.y),f.z);}
   void main(){vec2 n=uvS*2.-1.;vec3 ray=rideAhead+rideRight*n.x*lens.z*lens.w+rideUp*n.y*lens.z;float d=texture2D(dt,uvS).r,z=min(dep(d),60.),len=length(ray);vec3 r=ray/len;float L=z*len;
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),inn=0.,ext=0.,pt=0.;
    for(int i=0;i<${live?10:36};i++){float q=(float(i)+j)/${live?10:36}.,t=L*q*q;float ds=t-pt;pt=t;vec3 p=rideEye+r*t;
      float puff=ns(p*vec3(.55,.9,.55)+vec3(0.,0.,seed*.25))${live?'':'*.65+ns(p*1.7+seed*.1)*.35'};
      float den=(.016*amount+.17*dust*exp(-max(p.y,0.)/.42)*smoothstep(.34,.80,puff));float v=lit(p);v*=v;
      float tr=exp(-ext);inn+=tr*den*ds*v;ext+=den*ds*.55;}
    float mu=dot(r,rideSun),g=.62,ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.30;
    gl_FragColor=vec4(sunCol*inn*(.10+ph),exp(-ext));}`,{...cam,dt:V(null),sh:V(null),shM:V(new St()),amount:V(1),dust:V(1),seed:V(0)});
  r.pvb=pass(`${D}uniform sampler2D im,dt;uniform vec2 dir;void main(){float z=dep(texture2D(dt,uvS).r);vec4 s=vec4(0.);float w=0.;for(int i=-4;i<=4;i++){vec2 u=uvS+dir*float(i);float k=exp(-float(i*i)*.10)/(1.+abs(dep(texture2D(dt,u).r)-z)*2.);s+=texture2D(im,u)*k;w+=k;}gl_FragColor=s/w;}`,{lens:U.rideLens,im:V(null),dt:V(null),dir:V(new Pt())});
  r.ps=pass(`uniform sampler2D im,dt;uniform vec2 sun;void main(){vec2 d=(sun-uvS)/${live?16:40}.;float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))),k=1.;vec2 u=uvS+d*j;vec3 s=vec3(0.);for(int i=0;i<${live?16:40};i++){if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){float sky=step(.99999,texture2D(dt,u).r);vec3 c=texture2D(im,u).rgb;s+=sky*max(c-.62,0.)*k;}k*=${live?.89:.955};u+=d;}gl_FragColor=vec4(s/${live?'7.6':'18.'},1.);}`,{im:V(null),dt:V(null),sun:V(new Pt())});
  // The air is worked out at half size. Each point takes it from those of its neighbours that are as far away as itself, so no pale blocks stand round legs and grass
  r.pc=pass(`${D}uniform sampler2D im,vol,sf,dt;uniform float sk;uniform vec2 half_;void main(){float z=dep(texture2D(dt,uvS).r),w=0.;vec4 v=vec4(0.);vec2 b=(floor(uvS/half_-.5)+.5)*half_,f=uvS/half_-b/half_;
    for(int j=${live?'0;j<2':'-1;j<3'};j++)for(int i=${live?'0;i<2':'-1;i<3'};i++){vec2 o=vec2(float(i),float(j)),u=b+o*half_,g=o-f;float k=exp(-dot(g,g)*.8)/(.003+abs(dep(texture2D(dt,u).r)-z)/z);v+=texture2D(vol,u)*k;w+=k;}v/=w;vec3 c=texture2D(im,uvS).rgb;c=min(c,vec3(14.))*v.a+v.rgb+texture2D(sf,uvS).rgb*vec3(1.,.84,.62)*sk;gl_FragColor=vec4(c,1.);}`,{lens:U.rideLens,dt:V(null),half_:V(new Pt()),im:V(null),vol:V(null),sf:V(null),sk:V(1)});
  // The camera's own movement smears the land. Men keep sharp: they mostly go with the camera, and their alpha marks them
  r.pm=pass(`${D}uniform sampler2D im,dt,who;uniform mat4 before;uniform vec3 rideEye,rideAhead,rideRight,rideUp;uniform float shut;uniform vec2 res;
   void main(){vec3 c=texture2D(im,uvS).rgb;float me=texture2D(who,uvS).a;if(me>12.||shut<=0.){gl_FragColor=vec4(c,1.);return;}
    vec2 n=uvS*2.-1.;float z=dep(texture2D(dt,uvS).r);vec4 q=before*vec4(rideEye+(rideAhead+rideRight*n.x*lens.z*lens.w+rideUp*n.y*lens.z)*z,1.);vec2 v=(uvS-(q.xy/q.w*.5+.5))*shut;float l=length(v*res);if(q.w<=0.||l<.6){gl_FragColor=vec4(c,1.);return;}v*=min(1.,res.y*.075/l);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=0.;vec3 s=vec3(0.);for(int i=0;i<16;i++){vec2 u=uvS+v*((float(i)+j)/16.-.5);float k=step(texture2D(who,u).a,12.)*step(z*.93,dep(texture2D(dt,u).r))+1e-4;s+=texture2D(im,u).rgb*k;w+=k;}gl_FragColor=vec4(w>.5?s/w:c,1.);}`,{...cam,im:V(null),dt:V(null),who:V(null),before:V(new St()),shut:V(0),res:V(new Pt(w,h))});
  r.pd=pass(`${D}uniform sampler2D im,dt;uniform vec3 dof;uniform vec2 px;float coc(vec2 u){float z=dep(texture2D(dt,u).r);vec2 p=u*2.-1.;return min(dof.x*abs(1./z-1./dof.y)+px.y*0.+2.2*smoothstep(.45,1.3,p.x*p.x+p.y*p.y*.26),dof.z);}
   void main(){float c0=coc(uvS),z0=dep(texture2D(dt,uvS).r);vec3 s=texture2D(im,uvS).rgb;float w=1.,rad=.6;for(int i=0;i<56;i++){float a=float(i)*2.399963;rad=sqrt((float(i)+.5)/56.)*dof.z;vec2 u=uvS+vec2(cos(a)*.62,sin(a))*rad*px;float zs=dep(texture2D(dt,u).r),cs=coc(u);if(zs>z0)cs=min(cs,c0*2.);float k=smoothstep(rad-.7,rad+.7,cs);s+=texture2D(im,u).rgb*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`,{lens:U.rideLens,im:V(null),dt:V(null),dof:V(new ie()),px:V(new Pt())});
  r.pb=pass(`uniform sampler2D im;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)*.09);vec3 c=min(texture2D(im,uvS+dir*float(i)).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}`,{im:V(null),dir:V(new Pt()),th:V(0)});
  r.pf=pass(`uniform sampler2D im,b0,b1,b2,b3,b4,air;uniform float ex,bl,gr,f24,curve,sat,black,warm,sharp;uniform vec2 res;uniform vec3 flare;
   float hable(float x){return (x*(.15*x+.05)+.004)/(x*(.15*x+.5)+.06)-.0666667;}vec3 hv(vec3 c){return vec3(hable(c.r),hable(c.g),hable(c.b));}
   float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
   void main(){vec2 p=uvS*2.-1.;float r2=p.x*p.x+p.y*p.y*.26;vec2 u=.5+.5*p*(1.+.03*(r2-1.2));vec2 ca=p*r2*.0009;
    vec3 c=vec3(texture2D(im,u+ca).r,texture2D(im,u).g,texture2D(im,u-ca).b);
    if(sharp>0.){vec2 o=1./res;vec3 a=texture2D(im,u+vec2(o.x,0.)).rgb,b=texture2D(im,u-vec2(o.x,0.)).rgb,d=texture2D(im,u+vec2(0.,o.y)).rgb,e=texture2D(im,u-vec2(0.,o.y)).rgb,lo=min(c,min(min(a,b),min(d,e))),hi=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*sharp*.25,lo*.92,hi*1.08);}
    vec3 bb=texture2D(b0,u).rgb*.30+texture2D(b1,u).rgb*.26+texture2D(b2,u).rgb*.22+texture2D(b3,u).rgb*.18+texture2D(b4,u).rgb*.16;
    if(flare.z>0.){vec3 s0=min(texture2D(b3,clamp(flare.xy,.002,.998)).rgb,vec3(3.));float lit=max(dot(s0,vec3(.33))-.35,0.);vec2 q=(uvS-flare.xy)*vec2(res.x/res.y,1.);
      c+=flare.z*lit*(vec3(1.,.62,.30)*.16*exp(-abs(q.y)*190.)*exp(-abs(q.x)*1.5)+vec3(1.,.55,.22)*.10*exp(-length(q)*3.2));
      for(int i=1;i<5;i++){float k=float(i)*.42;vec2 g=(.5+(.5-flare.xy)*k-uvS)*vec2(res.x/res.y,1.);float r=.03+.028*float(i);c+=flare.z*lit*.011*smoothstep(r,r*.72,length(g))*(i==2?vec3(.4,.8,1.):vec3(1.,.7,.4));}}
    c+=bb*bl*.34+vec3(1.,.33,.12)*max(dot(bb,vec3(.33))-.25,0.)*.10*bl;c*=ex;
    c=hv(c*1.9)/hable(11.2)*1.32;float l=dot(c,vec3(.2126,.7152,.0722));
    c*=mix(vec3(.98,1.,1.03),vec3(1.045,1.,.91),smoothstep(.12,.70,l));c=mix(c,c*vec3(.90,.985,1.10),(1.-smoothstep(0.,.38,l))*.65);
    c*=mix(vec3(1.),vec3(1.16,.99,.74),warm);c=pow(max(c,0.),vec3(.97));c=max(c-black,0.)/(1.-black);c=clamp(c,0.,1.);
    vec3 s=pow(c,vec3(1./2.2));s=mix(s,s*s*(3.-2.*s),curve);s=max(mix(vec3(dot(s,vec3(.2126,.7152,.0722))),s,sat),0.);
    vec4 am=texture2D(air,u);s=s*(1.-min(am.a,1.))+am.rgb;
    s*=1.-.26*smoothstep(.35,1.5,r2);
    vec2 gp=gl_FragCoord.xy*(1080./res.y)/1.35+vec2(h2(vec2(f24,2.3)),h2(vec2(f24,7.9)))*977.;float a=gn(gp)+gn(gp*1.93+17.)*.62+gn(gp*3.71+51.)*.38,sl=clamp(dot(s,vec3(.3,.6,.1)),0.,1.);
    s+=(a-1.)*1.35*gr*mix(.35,1.,4.*sl*(1.-sl));gl_FragColor=vec4(s,1.);}`,{im:V(null),air:V(null),b0:V(null),b1:V(null),b2:V(null),b3:V(null),b4:V(null),ex:V(1),bl:V(1),gr:V(.05),f24:V(0),curve:V(.5),sat:V(1.1),black:V(0),warm:V(0),sharp:V(0),flare:V(new ie()),res:V(new Pt(w,h))});
  return r}
F.render=function(view){
  const gl=view.gl,cam=ride.camera,T=view.pipeline.target,w=T.width,h=T.height;
  if(!R||R.w!==w||R.h!==h||R.live!==!!F.live){if(R)for(const v of[...Object.values(R),...R.b.flat()])v?.isRenderTarget&&v.dispose();R=make(gl,w,h)}
  if(!F.on)return rideRender(view);if(F.live&&sets.length)F.mix(view);
  const eye=view.pipeline.camera,go=(m,t,un)=>{for(const k in un)m.material.uniforms[k].value=un[k];gl.setRenderTarget(t);gl.render(m,eye)},was=gl.getRenderTarget(),au=gl.info.autoReset;gl.info.autoReset=false;
  window.filmLandTick?.();gl.setRenderTarget(R.a);rideRender(view);
  // The game lays smoke and fire over the finished picture. Here they get a picture of their own that goes through the lens with the rest, or they would stand beside what hides them
  const air=view.ln?.air,cc=gl.getClearColor(new et()),ca=gl.getClearAlpha();gl.setRenderTarget(R.air);gl.setClearColor(0,0);gl.clear(true,false,false);gl.setClearColor(cc,ca);
  if(air){if(!air.over){air.over=air.draw;air.draw=(v,t)=>{ride.phase&&F.on||air.over(v,t)}}air.over(view,air.now)}
  const dt=T.depthTexture,sun=view.sun;
  go(R.pv,R.vol,{dt,sh:sun.shadow.map.depthTexture,shM:sun.shadow.matrix,amount:F.vol,dust:F.dust,seed:view.time||0});
  go(R.pvb,R.vol2,{im:R.vol.texture,dt,dir:new Pt(2/w,0)});go(R.pvb,R.vol,{im:R.vol2.texture,dir:new Pt(0,2/h)});
  const s=new ie().copy(rideU().rideSun.value).multiplyScalar(400).add(cam.position).project(cam);F.sunAt=[s.x*.5+.5,s.y*.5+.5,s.z];
  const vis=s.z<1?Math.max(0,1-Math.max(0,Math.max(Math.abs(s.x),Math.abs(s.y))-1)*1.4):0;
  go(R.ps,R.shaft,{im:R.a.texture,dt,sun:new Pt(s.x*.5+.5,s.y*.5+.5)});
  go(R.pc,R.comp,{dt,half_:new Pt(1/R.vol.width,1/R.vol.height),im:R.a.texture,vol:R.vol.texture,sf:R.shaft.texture,sk:F.shaft*vis});
  const now=new St().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  let clear=R.comp;if(!R.live){go(R.pm,R.moved,{im:R.comp.texture,dt,who:T.texture,before:R.before&&!F.cut?R.before:now,shut:F.blur});R.before=now;F.cut=false;
  go(R.pd,R.dof,{im:R.moved.texture,dt,dof:new ie(F.dof[0]*F.soft*h/816,F.dof[1],Math.max(1.2,F.dof[2]*F.soft)*h/816),px:new Pt(1/w,1/h)});clear=R.dof}
  let src=clear.texture;R.b.forEach(([a,b],i)=>{const W=a.width,H=a.height;go(R.pb,b,{im:src,dir:new Pt(1/W,0),th:i?0:.72});go(R.pb,a,{im:b.texture,dir:new Pt(0,1/H),th:0});src=a.texture});
  go(R.pf,was,{im:clear.texture,air:R.air.texture,b0:R.b[0][0].texture,b1:R.b[1][0].texture,b2:R.b[2][0].texture,b3:R.b[3][0].texture,b4:R.b[4][0].texture,ex:F.exposure*F.gain,sharp:F.sharp,flare:new ie(s.x*.5+.5,s.y*.5+.5,F.flare*vis),bl:F.bloom,gr:F.grain,f24:F.f24,curve:F.curve,sat:F.sat,black:F.black,warm:F.warm||0});
  gl.setRenderTarget(was);gl.info.autoReset=au};
return 1})()
