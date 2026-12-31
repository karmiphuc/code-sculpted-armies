(()=>{
// The land of the film: the real hills round Vienna (terrain.png), a meadow of real blades, leafy woods. shoot.mjs calls filmCountry for every shot of a book with "terrain"
// Its rules come from the skill living-terrain (github.com/karmiphuc/webgamedev-bootstrap): water decides where it is green, ground and grass ask one function for their colour, nothing is thinner than a dot, no clean bare holes
// Places are [right, down] in tiles as everywhere in the film. Heights are tiles too
const st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const rng=(s)=>()=>(s=s*16807%2147483647)/2147483647;
const P=[];{const R=rng(4711);for(let i=0;i<4096;i++)P.push(R())}
const n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>P[((a*73856093)^(b*19349663))>>>0&4095];return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
const fbm=(x,y)=>n2(x,y)*.5+n2(x*2.1+7,y*2.1+3)*.28+n2(x*4.3+1,y*4.3+9)*.15+n2(x*9.1+5,y*9.1+2)*.07;
let dem=null,scans=null;const RISE=1.35,SEA=168,TILE=38.5; // the plain by the river is the zero; the hills stand a third higher than in truth, or the lens would lose them
// terrain.png as metres
window.filmDem=async(url,line)=>{{const s=new Image;s.src=line;await s.decode();const c=document.createElement('canvas');c.width=s.width;c.height=1;const g=c.getContext('2d');g.drawImage(s,0,0);const t=new ns(new Uint8Array(g.getImageData(0,0,s.width,1).data.buffer),s.width,1,1023,1009);t.wrapS=1e3;t.magFilter=t.minFilter=1006;t.needsUpdate=true;Object.assign(rideU(),{fSkyline:{value:t},fTurn:{value:0}})}
  const i=new Image;i.src=url;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data,m=new Float32Array(i.width*i.height);for(let k=0;k<m.length;k++)m[k]=d[k*4]*256+d[k*4+1];dem={m,w:i.width,h:i.height};return[i.width,i.height]};
const metres=(r,d)=>{const x=Math.max(0,Math.min(dem.w-1.001,(r+560)/2)),y=Math.max(0,Math.min(dem.h-1.001,(d+620)/2)),i=x|0,j=y|0,f=x-i,g=y-j,m=dem.m,w=dem.w,k=j*w+i;return(m[k]*(1-f)+m[k+1]*f)*(1-g)+(m[k+w]*(1-f)+m[k+w+1]*f)*g};
const real=(r,d)=>Math.max(0,(metres(r,d)-SEA)/TILE*RISE);
// Water runs downhill and gathers: 0 a dry ridge, 1 a wet gully (after moisture() of living-terrain). From the true heights, over the whole land
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const blur=(A,W,H,r,times)=>{const T=new Float32Array(A.length);for(let n=0;n<times;n++)for(const [from,to,L,S,dl,ds] of[[A,T,H,W,W,1],[T,A,W,H,1,W]])for(let l=0;l<L;l++){const at=(p)=>from[l*dl+clamp(p,0,S-1)*ds];let s=0;for(let p=-r;p<=r;p++)s+=at(p);for(let p=0;p<S;p++){to[l*dl+p*ds]=s/(2*r+1);s+=at(p+r+1)-at(p-r)}}return A};
let wetMap=null;const wetness=()=>{if(wetMap)return wetMap;const {w:W,h:H}=dem,h=blur(Float32Array.from(dem.m,(m,i)=>m/9+.12*n2((i%W)*.31,((i/W)|0)*.31)),W,H,1,1),flow=new Float32Array(W*H).fill(1),order=Uint32Array.from({length:W*H},(_,i)=>i).sort((a,b)=>h[b]-h[a]),to=new Int32Array(8),part=new Float64Array(8);
  for(const k of order){const i=k%W,j=(k/W)|0;if(i<1||j<1||i>W-2||j>H-2)continue;let sum=0,n=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const drop=h[k]-h[k+b*W+a];if(drop>0){to[n]=k+b*W+a;sum+=part[n++]=Math.pow(drop/Math.hypot(a,b),1.3)}}for(let m=0;m<n;m++)flow[to[m]]+=flow[k]*part[m]/sum}
  const wet=blur(Float32Array.from(flow,(a)=>clamp((Math.log2(a)-2.2)/7)),W,H,2,2),mean=blur(Float32Array.from(h),W,H,7,2);for(let i=0;i<wet.length;i++)wet[i]=clamp(wet[i]+clamp((mean[i]-h[i])*.22,-.35,.35));blur(wet,W,H,1,1);
  const d=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++)d[i*4]=wet[i]*255,d[i*4+3]=255;const t=new ns(d,W,H,1023,1009);t.magFilter=t.minFilter=1006;t.needsUpdate=true;return wetMap={wet,t,w:W}};
const wetAt=(r,d)=>{const {wet,w}=wetness(),x=clamp(Math.round((r+560)/2),0,w-1),y=clamp(Math.round((d+620)/2),0,dem.h-1);return wet[y*w+x]};
// Pictures: photographs of the ground if there are any, each with its mean, so that the colour of the land stays ours and only the grain is theirs
const tex=(data,w,h)=>{const t=new ns(data,w,h,1023,1009);t.wrapS=t.wrapT=1e3;t.magFilter=1006;t.minFilter=1008;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t};
window.filmScans=async(list)=>{scans={};for(const [name,url] of Object.entries(list)){const i=new Image;i.src=url;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=new Uint8Array(g.getImageData(0,0,i.width,i.height).data.buffer);let a=0,b=0,e=0;const lin=(v)=>Math.pow(v/255,2.2),n=d.length/4;for(let k=0;k<d.length;k+=4)a+=lin(d[k]),b+=lin(d[k+1]),e+=lin(d[k+2]);scans[name]={map:tex(d,i.width,i.height),mean:new ie(a/n,b/n,e/n)}}return Object.keys(scans).join()};
// Without photographs: a grain made here
const grain=(seed)=>{const n=512,d=new Uint8Array(n*n*4),R=rng(seed),f=new Float32Array(n*n);for(let i=0;i<26000;i++){let x=R()*n,y=R()*n,a=R()*6.283,v=R()*.9-.35;for(let s=0;s<14+R()*18;s++){f[((y|0)&511)*n+((x|0)&511)]+=v*.5;x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.25}}for(let i=0;i<n*n;i++){const v=Math.max(0,Math.min(1,.5+.22*f[i]));d[i*4]=d[i*4+1]=d[i*4+2]=Math.round(255*Math.pow(v,.9));d[i*4+3]=255}return{map:tex(d,n,n),mean:new ie(.25,.25,.25)}};
const scan=(name)=>(scans??={})[name]??=grain({grass:11,dry:23,soil:37,leaf:51}[name]);
// Shared by every ground of the film: grain at three sizes that never repeats visibly, wind that runs over the grass, clouds that drift over the land
const U=()=>window.filmU??=(()=>{const u={fEven:{value:0},fDim:{value:.62},fWind:{value:0},fWet:{value:wetness().t},fPlace:{value:new Oi(0,0,1,0)},fNoise:{value:m0}};for(const n of['grass','dry','soil','leaf'])u['f_'+n]={value:scan(n).map},u['m_'+n]={value:scan(n).mean};return u})();
// The colour of the grass anywhere, for the ground and for every blade: straw on the dry backs, olive between, green where water stands
const TONE=`
uniform sampler2D fWet,fNoise;uniform vec4 fPlace;uniform float fEven,fDim;
vec4 fGrass(vec2 p){vec2 q=p-fPlace.xy;float wet=textureLod(fWet,(vec2(q.x*fPlace.z-q.y*fPlace.w,q.x*fPlace.w+q.y*fPlace.z)+vec2(560.,620.))/vec2(1120.,1240.),0.).r;
  vec4 a=textureLod(fNoise,p/173.,0.),b=textureLod(fNoise,p.yx/47.,0.),c=textureLod(fNoise,p/13.,0.);
  vec3 straw=mix(vec3(.225,.172,.066),vec3(.345,.268,.110),smoothstep(.36,.62,a.b*.45+b.a*.35+c.b*.2))*mix(.84,1.14,c.a);
  float g=smoothstep(.24,.76,wet*1.25+(c.b-.5)*.75+(b.b-.5)*.95+(a.a-.5)*1.1+.42);
  vec3 lush=mix(vec3(.178,.188,.042),vec3(.088,.146,.026),smoothstep(.35,.7,g*.6+c.a*.4));
  return vec4(mix(straw,lush,g)*mix(.80,1.16,b.a),g);}`;
const TURF=`
uniform sampler2D f_grass,f_dry,f_soil,f_leaf;uniform vec3 m_grass,m_dry,m_soil,m_leaf,rideSun;uniform float fWind;
#define FSTAND .46 /* standing grass catches the low sun that only grazes the flat earth */
float fH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fH(i),fH(i+vec2(1.,0.)),f.x),mix(fH(i+vec2(0.,1.)),fH(i+1.),f.x),f.y);}
float fF(vec2 p){return fN(p)*.52+fN(p*2.13+7.)*.28+fN(p*4.41+3.)*.14+fN(p*9.3+1.)*.06;}
// one picture laid down in patches, each shifted by its own amount, with soft seams
vec2 fDx,fDy;
vec3 fT(sampler2D t,vec2 p,float size,vec3 mean){float k=fN(p*.23+11.)*7.,i=floor(k),f=fract(k);vec2 a=sin(vec2(3.,7.)*i)*3.1,b=sin(vec2(3.,7.)*(i+1.))*3.1,dx=fDx*size,dy=fDy*size;vec3 u=textureGrad(t,p+a,dx,dy).rgb,v=textureGrad(t,p+b,dx,dy).rgb;return pow(mix(u,v,smoothstep(.25,.75,f)),vec3(2.2))/mean;}
float fGust(vec2 p){vec2 q=p*.055-vec2(fWind*.16,fWind*.05);return smoothstep(.35,.75,fN(q)*.65+fN(q*2.7+4.)*.35);}
// c: the colour of the place. wild: how much meadow, bare: how much earth, wood: forest floor. far: how far off
vec3 fGround(vec2 p,vec3 c,float own,float wild,float bare,float wood,float far,out float bump){
  fDx=dFdx(p);fDy=dFdy(p);float n3=fF(p*.41+5.);vec4 t=fGrass(p);
  float fine=1.-smoothstep(14.,60.,far),mid=1.-smoothstep(60.,240.,far);
  // a photograph is only looked at where it can be seen
  float see=max(fine,mid*.5),green=mix(t.w,.7,own);vec3 g=vec3(1.),y=vec3(1.),e=vec3(1.);if(see>.02){if(green>.04)g=(fine>.02?fT(f_grass,p*.33,.33,m_grass)*.55:vec3(.55))+fT(f_grass,p.yx*.071+.3,.071,m_grass)*.45;if(green<.96)y=fT(f_dry,p*.27+.5,.27,m_dry);}
  // only the grain of the photographs counts, their colour is divided out
  vec3 grass=mix(t.rgb,c,own)*mix(vec3(1.),clamp(mix(y,g,green),.25,2.2),.35+.55*see);
  grass*=(.78+.44*n3)*mix(mix(.80,.92,fEven),1.,smoothstep(20.,120.,far));
  if(bare>.01&&see>.02)e=fT(f_soil,p*.29+.2,.29,m_soil);
  vec3 soil=vec3(.128,.088,.052)*mix(vec3(1.),e,.75)*(.75+.5*n3);
  float edge=smoothstep(.25,.75,bare+(dot(e,vec3(.33))-1.)*.25*fine+(n3-.5)*.5*bare);
  vec3 o=mix(grass,mix(soil,grass*1.05,.30),edge*step(.001,bare)); // nobody sweeps a field: stubble stays
  if(wood>.01)o=mix(o,vec3(.040,.043,.018)*(see>.02?fT(f_leaf,p*.31,.31,m_leaf):vec3(1.))*(.7+.7*n3),wood);
  // the wind lays the grass over, and it shines where it bends
  o*=1.+.20*wild*(fGust(p)-.4)*(1.-edge);
  bump=dot(g,vec3(.33))*(1.-edge)+dot(e,vec3(.33))*edge;
  return max(o,vec3(0.));}`;
window.filmTurfCode='#define FILMLAND\n'+TONE+TURF;window.filmLandU=U;
const wear=(paint,key,vert,frag)=>{paint.onBeforeCompile=(s)=>{Object.assign(s.uniforms,rideU(),lnU(),U());vert&&(s.vertexShader=vert(s.vertexShader));s.fragmentShader=frag(s.fragmentShader)};paint.customProgramCacheKey=()=>'film-'+key;return paint};
let group=null;
window.filmCountry=(o)=>{
  group?.removeFromParent();group?.traverse(m=>{m.geometry?.dispose();m.userData.spots?.dispose();m.isInstancedMesh&&m.dispose()});group=new zn();
  const v=lab.view,g=lab.game,A=o.turn,c=Math.cos(A),n=Math.sin(A),W=roadW,H=g.height,X=(r,d)=>C.x+r*c+d*n,Z=(r,d)=>C.z-r*n+d*c,Rr=(x,z)=>(x-C.x)*c-(z-C.z)*n,Dd=(x,z)=>(x-C.x)*n+(z-C.z)*c;
  const past=(r,d)=>{const x=X(r,d),z=Z(r,d);return Math.max(-x,x-W,-z,z-H)};
  const hill=o.hill,[d0,high,d1,wide]=hill||[-1e4,0,-1e4,1];
  // The hill the armies ride down keeps the shape they were staged on; to both sides, behind and all round the true land takes over
  const staged=(r,d)=>hill?high*st(d1,d0,d)*(1-.55*st(wide*.45,wide,Math.abs(r)))*(1-.8*st(-d0+9,-d0+30,-d))+.35*Math.sin(r*.21+d*.13)*st(d1,d0,d):0;
  const share=(r,d)=>Math.max(hill?st(56,86,Math.abs(r))*st(-126,-172,d):0,st(0,34,past(r,d)));
  const up=(r,d)=>{const w=share(r,d);return staged(r,d)*(1-w)+(w>0?real(r,d)*w:0)};
  U().fEven.value=o.live?1:0;U().fPlace.value.set(C.x,C.z,c,n);window.filmUp=up;rideU().fTurn.value=A;if(hill)window.filmHill=(x,z)=>{const r=Rr(x,z),d=Dd(x,z);return d>d1?0:Math.max(0,up(r,d))};
  const lane=(r,d)=>Math.abs(r+3*Math.sin(d*.2))<(d<-100?54:0)+6*n2(r*.1,d*.1);
  // what grows where: woods on the heights, vines on the lower slopes as in 1683, fields on the plain
  const wood=(r,d)=>{const p=past(r,d),onHill=hill&&d<-124;if(p<2&&!onHill)return 0;if(onHill&&lane(r,d))return 0;const m=metres(r,d),k=fbm(r*.022+3,d*.022+8);return Math.max(st(215,275,m+(k-.5)*150),p>2?st(.60,.66,k)*.9:0,onHill&&p<20?st(.36,.46,k):0)};
  const vine=(r,d)=>past(r,d)>2||d<-124?st(178,200,metres(r,d))*(1-st(250,300,metres(r,d)))*st(.42,.55,fbm(r*.03+40,d*.03)):0;
  // ----- The ground -----
  const line=(a,b,s0,mid,grow)=>{const l=[];let s=s0;for(let x=mid;x<b;x+=s){l.push(x);s=s0*(1+Math.max(0,Math.abs(x-mid)-grow)*.018)}s=s0;for(let x=mid-s0;x>a;x-=s){l.unshift(x);s=s0*(1+Math.max(0,Math.abs(x-mid)-grow)*.018)}l.unshift(a);l.push(b);return l};
  const rs=line(-556,556,1.5,0,95),ds=line(-616,616,1.5,-182,68),N=rs.length,M=ds.length,pos=new Float32Array(N*M*3),col=new Float32Array(N*M*3),kind=new Float32Array(N*M*4),idx=[];
  for(let j=0,k=0;j<M;j++)for(let i=0;i<N;i++,k++){const r=rs[i],d=ds[j],h=up(r,d),p=past(r,d),flat=p<0&&h<.03;pos[k*3]=X(r,d);pos[k*3+1]=flat?-.6:h-.02;pos[k*3+2]=Z(r,d);
    const w=wood(r,d),q=fbm(r*.05,d*.05),lush=.8+.5*q;col[k*3]=.098*lush+.03*q;col[k*3+1]=.142*lush;col[k*3+2]=.042*lush;kind[k*4]=w;kind[k*4+1]=vine(r,d)*(1-w);kind[k*4+2]=p>4?st(4,30,p)*(1-st(205,235,metres(r,d))):0;kind[k*4+3]=metres(r,d)<160.5&&p>4?1:0}
  for(let j=0;j<M-1;j++)for(let i=0;i<N-1;i++){const a=j*N+i,b=a+1,e=a+N,f=e+1;if(pos[a*3+1]<-.5&&pos[b*3+1]<-.5&&pos[e*3+1]<-.5&&pos[f*3+1]<-.5)continue;idx.push(a,b,e,b,f,e)}
  const geo=new li();geo.setAttribute('position',new qt(pos,3));geo.setAttribute('color',new qt(col,3));geo.setAttribute('kind',new qt(kind,4));geo.setIndex(idx);geo.computeVertexNormals();{const a=geo.attributes.normal;let s=0;for(let i=0;i<a.count;i++)s+=a.getY(i);if(s<0)for(let i=0;i<a.array.length;i++)a.array[i]*=-1}
  const soilPaint=wear(new Ms({vertexColors:true,side:2}),'country',(s)=>'attribute vec4 kind;varying vec4 vKind;varying vec3 vAt;\n'+s.replace('#include <begin_vertex>','#include <begin_vertex>\nvKind=kind;vAt=position;'),(s)=>`varying vec4 vKind;varying vec3 vAt;uniform vec3 rideEye,rideSunTint;\n${TONE}${TURF}\n`+s.replace('#include <color_fragment>',`
    float far=distance(vAt,rideEye),bump;vec2 p=vAt.xz;vec3 base=vec3(0.);float bare=0.,wild=1.,own=0.;
    // Fields: strips of stubble, green and ploughed land, each its own
    {vec2 q=mat2(.87,.5,-.5,.87)*p/vec2(26.,11.);q.x+=floor(q.y)*.37;vec2 id=floor(q);float k=fH(id);vec3 f=k<.34?vec3(.21,.165,.070):k<.62?vec3(.105,.135,.040):k<.80?vec3(.105,.078,.046):vec3(.15,.155,.055);f*=.85+.3*fH(id+3.);f*=.93+.14*sin((q.x+fH(id))*90.)*(1.-smoothstep(40.,130.,far));vec2 e=abs(fract(q)-.5);f=mix(f,vec3(.055,.075,.026),smoothstep(.455,.49,max(e.x*.99,e.y)));base=f;own=vKind.z*.92;wild*=1.-.8*vKind.z;}
    // Vines in rows down the slope
    {float w=sin(dot(p,vec2(.93,.36))*3.6)*.5+.5;vec3 f=mix(vec3(.135,.105,.060),vec3(.060,.092,.026),smoothstep(.35,.7,w+(fN(p*1.7)-.5)*.5));f=mix(f,vec3(.092,.105,.040),smoothstep(70.,190.,far));vec2 id=floor(p/17.+fN(p*.05)*1.5);f*=.8+.4*fH(id);base=mix(base,f,vKind.y);own=max(own,vKind.y);wild*=1.-vKind.y;}
    vec3 land_=fGround(p,base,own,wild,bare,clamp(vKind.x*1.25-.1,0.,1.),far,bump);
    // Woods too far off for single trees: heaps of crowns
    float heaps=fN(p*.55)*.6+fN(p*1.3)*.4;land_=mix(land_,mix(vec3(.022,.034,.012),vec3(.082,.098,.032),heaps)*(.8+.5*fF(p*.03)),smoothstep(150.,260.,far)*vKind.x);
    diffuseColor.rgb=land_;`).replace('#include <normal_fragment_maps>',`
    {float near_=1.-smoothstep(10.,70.,far),amp=.55*near_+.5*vKind.x*smoothstep(120.,240.,far);float a=vKind.x>.4?fN(p*.9)*2.:bump;vec3 dx=dFdx(vAt),dy=dFdy(vAt);float ax=dFdx(a),ay=dFdy(a);vec3 N_=normalize(cross(dx,dy));if(N_.y<0.)N_=-N_;vec3 r1=cross(dy,N_),r2=cross(N_,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(ax*r1+ay*r2)/max(abs(det),1e-6);gr*=.055*amp;gr*=min(1.,1.2/max(length(gr),1e-4));normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz+(viewMatrix*vec4(rideSun.x,0.,rideSun.z,0.)).xyz*FSTAND*(1.-.5*own));
     // fEven: a player looks down on the meadow, and then dark ground between bright blades looks like coarse grain. So the ground takes the light of the grass that stands on it
     float even_=fEven*mix(.15,1.,smoothstep(.12,.55,(rideEye.y-vAt.y)/far))*wild*(1.-clamp(vKind.x,0.,1.))*(1.-smoothstep(90.,190.,far));normal=normalize(mix(normal,normalize((viewMatrix*vec4(vec3(0.,1.,0.)+vec3(rideSun.x,0.,rideSun.z)*.5,0.)).xyz),even_));}`).replace('#include <opaque_fragment>',`
    if(fEven>0.){vec3 w=normalize(vAt-rideEye);float even2=fEven*smoothstep(.12,.55,-w.y)*wild*(1.-clamp(vKind.x,0.,1.))*(1.-smoothstep(90.,190.,far));float t=pow(max(0.,dot(w,rideSun)),2.5),lit=clamp(dot(outgoingLight,vec3(1.))*2.6,0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.15,1.05,.45)*rideSunTint*t*.40*lit*even2;outgoingLight*=mix(1.,fDim,even2);/* a little darker than the blades, so that they still show */}
    #include <opaque_fragment>`));
  const ground=new ci(geo,soilPaint);ground.receiveShadow=true;ground.frustumCulled=false;group.add(ground);
  // the ground comes last: what men, blades and trees hide is then never painted. The flat field of the game lies under the hill and comes after that
  ground.renderOrder=3;v.land.ground.renderOrder=4;
  // ----- The woods -----
  const leafMap=window.filmLeaf??=(()=>{const q=256,k=document.createElement('canvas');k.width=k.height=q;const g=k.getContext('2d'),R=rng(91);for(let i=0;i<84;i++){const a=R()*6.283,e=(1-i/84)**.55*100,x=128+Math.cos(a)*e,y=128+Math.sin(a)*e,l=15+R()*12,t=a+(R()-.5)*1.9,s=70+150*(i/84)+R()*35|0;/* the inner ones lie on top and catch the light */g.save();g.translate(x,y);g.rotate(t);g.fillStyle=`rgb(${s},${s},${s})`;g.beginPath();g.ellipse(0,0,l,l*.46,0,0,6.283);g.fill();g.restore()}const d=new Uint8Array(g.getImageData(0,0,q,q).data.buffer);for(let i=0;i<d.length;i+=4)if(d[i+3]<8)d[i]=d[i+1]=d[i+2]=190;return tex(d,q,q)})();
  const crown=(seed,cards,pine,large=1.25)=>{const R=rng(seed),p=[],nn=[],uv=[],sh=[],ix=[];const lumps=[];if(pine)for(let i=0;i<7;i++)lumps.push([0,.62+i*.26,0,.60*(1-i/7.6)+.07,.17]);else{lumps.push([0,1.35,0,.62,.60]);for(let i=0;i<7;i++){const a=i/7*6.283+R()*.7,e=.30+.24*R();lumps.push([Math.cos(a)*e,1.02+R()*.72,Math.sin(a)*e,.34+.16*R(),.32+.12*R()])}}
    const total=lumps.reduce((s,l)=>s+l[3]*l[3],0);for(const [lx,ly,lz,lr,lh] of lumps){const m=Math.max(4,Math.round(cards*lr*lr/total));for(let i=0;i<m;i++){const u=R()*2-.85,a=R()*6.283,w=Math.sqrt(Math.max(0,1-Math.min(1,u)*Math.min(1,u))),dx=w*Math.cos(a),dy=Math.min(1,u),dz=w*Math.sin(a),f=.80+.26*R(),x=lx+dx*lr*f,y=ly+dy*lh*f,z=lz+dz*lr*f,s=(pine?.17:.235)*(.8+.5*R())*Math.min(large,Math.pow(230/cards,.42));
      // a card that faces outward, tipped at random
      const nx=dx+(R()-.5)*1.1,ny=dy+(R()-.5)*1.1+.25,nz=dz+(R()-.5)*1.1,l=Math.hypot(nx,ny,nz)||1,ax=[nx/l,ny/l,nz/l],tt=Math.abs(ax[1])<.9?[0,1,0]:[1,0,0];let b1=[tt[1]*ax[2]-tt[2]*ax[1],tt[2]*ax[0]-tt[0]*ax[2],tt[0]*ax[1]-tt[1]*ax[0]];const bl=Math.hypot(...b1);b1=b1.map(q=>q/bl);const b2=[ax[1]*b1[2]-ax[2]*b1[1],ax[2]*b1[0]-ax[0]*b1[2],ax[0]*b1[1]-ax[1]*b1[0]],k=p.length/3;
      const ox=x,oy=y-1.25,oz=z,ol=Math.hypot(ox,oy*1.1,oz)||1,shade=Math.max(.12,Math.min(1.25,(.25+.55*Math.min(1,ol/.95)+.28*(y-1.0))*(.62+.66*R())));
      for(const [e,q] of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x+(b1[0]*e+b2[0]*q)*s,y+(b1[1]*e+b2[1]*q)*s,z+(b1[2]*e+b2[2]*q)*s);nn.push(ox/ol*.8+dx*.4,oy/ol*.8+dy*.4+.25,oz/ol*.8+dz*.4);uv.push(e*.5+.5,q*.5+.5);sh.push(shade,1)}ix.push(k,k+1,k+2,k,k+2,k+3)}}
    // the trunk
    const k=p.length/3;for(let j=0;j<2;j++)for(let i=0;i<6;i++){const a=i/6*6.283,w=j?.035:.075;p.push(Math.cos(a)*w,j?1.25:-.1,Math.sin(a)*w);nn.push(Math.cos(a),.1,Math.sin(a));uv.push(.5,.5);sh.push(.5,0)}for(let i=0;i<6;i++){const a=k+i,b=k+(i+1)%6;ix.push(a,b,a+6,b,b+6,a+6)}
    const q=new li();q.setAttribute('position',new qt(new Float32Array(p),3));q.setAttribute('normal',new qt(new Float32Array(nn),3));q.setAttribute('uv',new qt(new Float32Array(uv),2));q.setAttribute('leafy',new qt(new Float32Array(sh),2));q.setIndex(ix);return q};
  const leafPaint=wear(new Ms({map:leafMap,alphaTest:.42,side:2}),'leaf',(s)=>'attribute vec2 leafy;varying vec2 vLeafy;varying vec3 vAt;uniform float fWind;\n'+s.replace('#include <begin_vertex>',`#include <begin_vertex>
    vLeafy=leafy;vec3 root=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float gust=.5+.5*sin(fWind*1.1+root.x*.07+root.z*.05);transformed.x+=leafy.y*(.018*sin(fWind*2.3+position.y*3.+root.x)+.03*gust)*position.y;transformed.z+=leafy.y*.012*sin(fWind*3.1+position.x*5.+root.z);
    vAt=(instanceMatrix*vec4(transformed,1.)).xyz;`),(s)=>'varying vec2 vLeafy;varying vec3 vAt;uniform vec3 rideEye,rideSun,rideSunTint;\n'+s.replace('#include <map_fragment>',`
    vec4 leaf=texture2D(map,vMapUv);if(vLeafy.y<.5){diffuseColor.rgb=vec3(.065,.048,.032);}else{diffuseColor.a=leaf.a*(1.+.35*max(0.,textureQueryLodFilm(vMapUv)));diffuseColor.rgb*=mix(1.,clamp((leaf.r-.12)*1.65,.22,1.5),.85);
    // sprays of leaves, lit and shaded, at two sizes: a crown is no smooth ball, near or far
    float sprays=lN(vAt*2.3)*.55+lN(vAt*5.7+3.)*.45;diffuseColor.rgb*=mix(.42,1.55,smoothstep(.22,.78,sprays));}`).replace('#include <color_fragment>',`if(vLeafy.y>.5){diffuseColor.rgb*=vColor.rgb*mix(.34,1.12,vLeafy.x);}`).replace('void main() {','float lH(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}\nfloat lN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(lH(i),lH(i+vec3(1.,0.,0.)),f.x),mix(lH(i+vec3(0.,1.,0.)),lH(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(lH(i+vec3(0.,0.,1.)),lH(i+vec3(1.,0.,1.)),f.x),mix(lH(i+vec3(0.,1.,1.)),lH(i+1.),f.x),f.y),f.z);}\nfloat textureQueryLodFilm(vec2 u){vec2 a=dFdx(u)*256.,b=dFdy(u)*256.;return .5*log2(max(max(dot(a,a),dot(b,b)),1e-6));}\nvoid main() {').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>',`
    // light that comes through the leaves when the sun stands behind them
    {float t=pow(max(0.,dot(normalize(vAt-rideEye),rideSun)),3.);outgoingLight+=diffuseColor.rgb*rideSunTint*t*vLeafy.y*vLeafy.x*1.5;}
    #include <opaque_fragment>`));
  const near=[crown(5,620),crown(17,620),crown(29,360,true)],thin=[crown(7,104),crown(19,104),crown(31,80,true)];
  const eyes=o.live?[[0,-215],[0,-120],[0,-20]]:[0,.5,1].map(k=>[0,1].map(i=>o.eye[i]+(o.eye2[i]-o.eye[i])*k)),look=[o.to[0]-o.eye[0],o.to[1]-o.eye[1]],ll=Math.hypot(...look)||1,fx=look[0]/ll,fy=look[1]/ll,cone=o.live?-1.1:Math.cos(Math.min(1.45,Math.atan(Math.tan(o.fov*Math.PI/360)*2.36)+.32));
  const seen=(r,d,m)=>eyes.some(([a,b])=>{const x=r-a,y=d-b,l=Math.hypot(x,y);return l<m||(x*fx+y*fy)/l>cone}),off=(r,d)=>Math.min(...eyes.map(([a,b])=>Math.hypot(r-a,d-b)));
  const trees=[[],[],[],[],[],[]],plant=(r,d,k,R)=>{const y=up(r,d);if(!seen(r,d,14))return;const q=off(r,d),pine=R()<.10?2:R()<.5?0:1;trees[(q<120?0:3)+pine].push([r,d,y,k,R(),R()])};
  {const R=rng(77);let tries=0,all=0;while(tries++<150000&&all<15000){const q=2+430*Math.pow(R(),.72),a=(R()-.5)*Math.PI*2,e=eyes[(R()*3)|0],r=e[0]+Math.cos(a)*q,d=e[1]+Math.sin(a)*q;if(Math.abs(r)>550||Math.abs(d)>610||q>300)continue;const w=wood(r,d);if(w<.5||R()>w)continue;if(off(r,d)<9)continue;all++;plant(r,d,2.0+1.5*R(),R)}
    // lone trees and hedges on the plain
    for(let i=0;i<5200;i++){const q=30+300*R(),a=R()*6.283,r=eyes[1][0]+Math.cos(a)*q,d=eyes[1][1]+Math.sin(a)*q;if(past(r,d)<4||wood(r,d)>.3||fbm(r*.06+9,d*.06)<.53)continue;plant(r,d,1.3+1.1*R(),R)}}
  // the woods of the game give way to these, tree for tree
  if(v.land.woods){let k=0;const R=rng(3);for(const q of v.land.groups){if(!q.wood)continue;for(const it of q.items){const b=it.node,x=b.x+(it.dx||0),z=b.z+(it.dz||0);if(!b.amount)continue;const r=Rr(x,z),d=Dd(x,z);if(hill&&d<d1&&lane(r,d))continue;if(R()<.75&&seen(r,d,14)){plant(r+(R()-.5),d+(R()-.5),1.35+.9*R(),R);k++}}for(const m of[...q.meshes,q.clump])if(m)o.live&&m.layers.disableAll(),m.scale.setScalar(1e-6),m.updateMatrix(),m.matrixAutoUpdate=false,m.updateMatrixWorld(true)}group.userData.game=k}
  const mt=new St(),mr=new St(),cl=new et(),tones=[[.105,.150,.036],[.082,.128,.034],[.138,.158,.040],[.165,.150,.042],[.178,.122,.036]],pines=[[.036,.066,.030],[.046,.076,.034]];
  // For a camera that flies: the trees are chosen anew when it has moved or turned. Full crowns near by, lighter ones behind them, a handful of large leaves on the horizon, and none behind the back of the one who looks
  if(o.live){const far=[crown(9,30,false,2.1),crown(23,30,false,2.1),crown(37,26,true,2.0)],all=[];trees.forEach((l,i)=>l.forEach(([r,d,y,k,a,b])=>{mr.makeRotationY(a*6.283);mt.makeScale(k*(.88+.24*b),k*(.90+.3*a),k*(.88+.24*b));mr.multiply(mt);mr.setPosition(X(r,d),y-.05,Z(r,d));const t=i%3===2?pines[b>.5?1:0]:tones[b<.36?0:b<.70?1:b<.93?2:b<.985?3:4];all.push({r,d,kind:i%3,m:Float32Array.from(mr.elements),c:t.map(q=>q*(.8+.45*a))})}));
    const share=[0,1,2].map(k=>all.filter(t=>t.kind===k).length),sets=[near,thin,far].map((g,lod)=>g.map((geo,k)=>{const m=new Ki(geo,leafPaint,Math.max(1,share[k]));m.setColorAt(0,cl.setRGB(1,1,1));m.frustumCulled=false;m.castShadow=lod<2;m.receiveShadow=lod===0;m.count=0;m.name='trees'+lod;group.add(m);return m}));let was=null;
    window.filmTrees=(r,d,yaw,half)=>{if(was&&Math.hypot(r-was[0],d-was[1])<3&&Math.abs(Math.atan2(Math.sin(yaw-was[2]),Math.cos(yaw-was[2])))<.14&&Math.abs(half-was[3])<.05)return false;was=[r,d,yaw,half];const c=Math.cos(Math.min(3.1,half+.3)),fx=Math.sin(yaw),fy=Math.cos(yaw),n=[[0,0,0],[0,0,0],[0,0,0]];
      for(const t of all){const x=t.r-r,y=t.d-d,l=Math.sqrt(x*x+y*y);if(l>45&&x*fx+y*fy<c*l)continue;const lod=l<34?0:l<115?1:2,k=t.kind,m=sets[lod][k],i=n[lod][k]++;m.instanceMatrix.array.set(t.m,i*16);m.instanceColor.array.set(t.c,i*3)}
      sets.forEach((g,lod)=>g.forEach((m,k)=>{const q=n[lod][k];m.count=q;m.visible=q>0;for(const [a,z]of[[m.instanceMatrix,16],[m.instanceColor,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,q)*z),a.needsUpdate=true}));return true}}
  else trees.forEach((l,i)=>{if(!l.length)return;const m=new Ki((i<3?near:thin)[i%3],leafPaint,l.length);l.forEach(([r,d,y,k,a,b],j)=>{mr.makeRotationY(a*6.283);mt.makeScale(k*(.88+.24*b),k*(.90+.3*a),k*(.88+.24*b));mr.multiply(mt);mr.setPosition(X(r,d),y-.05,Z(r,d));m.setMatrixAt(j,mr);const t=i%3===2?pines[b>.5?1:0]:tones[b<.36?0:b<.70?1:b<.93?2:b<.985?3:4];m.setColorAt(j,cl.setRGB(...t.map(q=>q*(.8+.45*a))))});m.frustumCulled=false;m.castShadow=i<3;m.receiveShadow=i<3;group.add(m)});
  // ----- The meadow: tufts of bent blades, thick before the lens, fewer and broader farther off -----
  // The blades are no instances: a renderer without a graphics card takes those one after another. Each point finds its tuft, its blade and its place on the blade from its own number, and the tufts lie in a picture
  const bladePaint=(key,blades,parts,seed,spread,spots)=>{const m=wear(new Ms({side:2}),'blade'+key,(s)=>`uniform highp sampler2D fSpots;uniform float fWind,ridePixel;uniform vec3 rideEye;uniform sampler2D rideSoil,rideLawn;uniform vec2 rideLand;varying vec3 vTone,vAt;varying vec3 vBlade;${TONE}
    float bH(float n){return fract(sin(n*12.9898)*43758.5453);}
    float bN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=bH(dot(i,vec2(1.,57.))),b=bH(dot(i+vec2(1.,0.),vec2(1.,57.))),c=bH(dot(i+vec2(0.,1.),vec2(1.,57.))),d=bH(dot(i+1.,vec2(1.,57.)));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
    `+s.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);').replace('#include <begin_vertex>',`
    int id=gl_VertexID,one_=${parts*2+1},all_=one_*${blades},n_=id/all_,k_=id-n_*all_,b_=k_/one_,j_=k_-b_*one_;
    vec4 spot=texelFetch(fSpots,ivec2(n_%1024,n_/1024),0);float height=fract(spot.w),bi=float(b_);spot.w=floor(spot.w)/255.;
    vec3 place=vec3(j_==one_-1?0.:float(j_&1)*2.-1.,float(j_>>1)/${parts}.,bi);float ba=bi*2.399963+bH(bi*3.1+${seed}.)*.9,be=${spread}*sqrt((bi+.5)/${blades}.);vec4 blade=vec4(cos(ba)*be,sin(ba)*be,ba,.62+.38*bH(bi*7.7+${seed}.));
    float s_=bH(spot.x*3.17+spot.z*7.31+place.z*1.7),turn=blade.z+spot.w*6.283,t=place.y,grow=1.;vec4 own_=fGrass(spot.xz);vec3 tint=own_.rgb*1.12;vec2 uv_=spot.xz/rideLand;
    if(spot.y<.02&&uv_.x>0.&&uv_.x<1.&&uv_.y>0.&&uv_.y<1.){vec3 soil=textureLod(rideSoil,vec2(uv_.x,1.-uv_.y),1.).rgb;grow=smoothstep(.55,.95,textureLod(rideLawn,uv_,0.).r)*smoothstep(-.006,.026,soil.g-soil.r);}
    vec2 foot=spot.xz+mat2(cos(spot.w),sin(spot.w),-sin(spot.w),cos(spot.w))*blade.xy;
    float gap=distance(vec3(foot.x,spot.y,foot.y),rideEye),tall=height*blade.w*(.72+.56*s_)*grow;
    float head=step(.955,bH(s_*91.7));tall*=1.+.45*head; // some stand out with a seed head
    vec2 q=foot*.055-vec2(fWind*.16,fWind*.05);float gust=smoothstep(.35,.75,bN(q)*.65+bN(q*2.7+4.)*.35);
    float sway=(.10+.42*gust)+(.05+.10*gust)*sin(fWind*(2.6+s_)+foot.x*1.3+foot.y*.9+s_*6.)+.03*sin(fWind*7.1+s_*40.);
    vec2 out_=vec2(cos(turn),sin(turn)),lean=out_*(.18+.55*s_*s_)+vec2(.94,.30)*sway;
    float b2=t*t;vec3 transformed=vec3(foot.x,spot.y-.01,foot.y);
    transformed.xz+=lean*b2*tall;transformed.y+=tall*t*(1.-.30*dot(lean,lean)*t);
    // never thinner than a dot, or the meadow glitters
    float thin=max((.0052+.0042*s_)*(1.-head*.5),gap*ridePixel*.95)*(1.-pow(t,2.6)*(1.-head*1.4)*.92);
    vec3 way=normalize(vec3(foot.x,spot.y,foot.y)-rideEye);vec2 face=normalize(mix(vec2(-out_.y,out_.x),vec2(-way.z,way.x),.55+.4*smoothstep(4.,20.,gap)));
    if(dot(face,vec2(-way.z,way.x))<0.)face=-face;transformed.xz+=face*place.x*thin;
    if(tall<.02||gap<.35)transformed=vec3(0.,-9.,0.);
    float dry=smoothstep(.72,.98,bH(s_*17.3))*(1.-.5*own_.w);float down=fEven*smoothstep(.12,.55,-way.y);/* seen from above the blades keep closer to the colour of their ground */tint=mix(tint,tint*vec3(1.45,1.18,.80),(dry*.7+head*.3)*(1.-.7*down));
    vTone=tint*mix(mix(.36,.70,down),mix(1.34,1.22,down),pow(t,.75))*mix(.76+.46*bH(s_*5.1),1.,down*.6);vTone=mix(vTone,vec3(.27,.20,.095),head*smoothstep(.72,.86,t));
    vBlade=vec3(t,gust,s_);vAt=transformed;`),(s)=>'varying vec3 vTone,vAt;varying vec3 vBlade;uniform vec3 rideEye,rideSun,rideSunTint;\n'+s.replace('#include <color_fragment>','diffuseColor.rgb=vTone;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(vec3(.18*vBlade.y,1.,.07)+vec3(rideSun.x,0.,rideSun.z)*mix(.34,.62,vBlade.x),0.)).xyz+normal*.25);').replace('#include <opaque_fragment>',`
    {vec3 w=normalize(vAt-rideEye);float t=pow(max(0.,dot(w,rideSun)),2.5),lit=clamp(dot(outgoingLight,vec3(1.))*2.6,0.,1.);outgoingLight+=vTone*vec3(1.15,1.05,.45)*rideSunTint*t*vBlade.x*1.35*lit;
     vec3 h=normalize(rideSun-w);outgoingLight+=rideSunTint*.050*pow(max(0.,h.y),24.)*vBlade.x*lit*(.5+vBlade.y);}
    #include <opaque_fragment>`)),old=m.onBeforeCompile;m.onBeforeCompile=(q)=>{old(q);q.uniforms.fSpots={value:spots}};return m};
  // Every tuft has its place in the world: the land is laid out in small squares, and each square always holds the same tuft. So the same grass stands there in every shot, and a camera that flies about finds it again
  const meadow=o.meadow??1,many=o.blades??1,cell=(i,j,k)=>P[(((i*73856093)^(j*19349663)^(k*83492791))>>>0)&4095];
  const field=(step,[lo,full,thin_,hi],[blades,parts,seed,spread],key,size,room)=>{/* a ring of grass begins and ends blade by blade, or a line stands in the meadow */
    const rows=Math.ceil(room/1024),f=new Float32Array(1024*rows*4),spots=new ns(f,1024,rows,1023,1015),v1=parts*2+1,all=v1*blades,per=(parts*2-1)*3,ix=new Uint32Array(room*blades*per);
    for(let i=0,k=0;i<room;i++)for(let b=0;b<blades;b++){const o=i*all+b*v1;for(let j=0;j<parts;j++){const u=o+j*2;if(j<parts-1){ix[k++]=u;ix[k++]=u+1;ix[k++]=u+2;ix[k++]=u+1;ix[k++]=u+3;ix[k++]=u+2}else{ix[k++]=u;ix[k++]=u+1;ix[k++]=u+2}}}
    const g=new li();g.setIndex(new un(ix,1));const m=new ci(g,bladePaint(key,blades,parts,seed,spread,spots));m.frustumCulled=false;m.receiveShadow=true;m.renderOrder=1;m.userData.spots=spots;group.add(m);
    // eyes: where the camera stands on its way. fx, fy: where it looks; cone: the cosine of half the picture's width and a little more
    const back=o.live?new Float32Array(f.length):f,grow=function*(eyes,fx,fy,cone){const f_=back;let n=0,r0=1e9,r1=-1e9,d0=1e9,d1_=-1e9;for(const [a,b] of eyes){r0=Math.min(r0,a-hi);r1=Math.max(r1,a+hi);d0=Math.min(d0,b-hi);d1_=Math.max(d1_,b+hi)}
      for(let j=Math.floor(d0/step);j<=d1_/step&&n<room;j++){yield;for(let i=Math.floor(r0/step);i<=r1/step&&n<room;i++){const r=(i+cell(i,j,seed))*step,d=(j+cell(i,j,seed+1))*step,rank=cell(i,j,seed+2);let q=1e9,in_=false;for(const [a,b] of eyes){const x=r-a,y=d-b,l=Math.hypot(x,y);if(l<q)q=l;if(!in_&&(l<lo+2.5||(x*fx+y*fy)>cone*l))in_=true}
        if(!in_||q>hi||rank>st(lo,full,q+.01)*(1-st(thin_,hi,q))*Math.min(1,Math.pow(full/Math.max(q,.1),.4)*1.05)*many)continue;
        const h=up(r,d),p=past(r,d);if(p<0&&h<.03&&d>d1+1){/* the flat field of the game: the shader looks where grass may stand */}else if(wood(r,d)>.5||vine(r,d)>.4&&p>4||p>14&&metres(r,d)<205)continue;
        const k=fbm(r*.083+19,d*.083),m_=fbm(r*.41,d*.41+5),tall=(.105+.15*st(.30,.72,k)+.05*m_+.07*wetAt(r,d))*size*meadow,o=n*4;f_[o]=X(r,d);f_[o+1]=h>.03?h:0;f_[o+2]=Z(r,d);f_[o+3]=Math.floor(cell(i,j,seed+3)*255)+Math.min(.95,tall);n++}}
      if(back!==f)f.set(back);      g.setDrawRange(0,n*blades*per);spots.needsUpdate=true;return n};const sow=(...a)=>{const g=grow(...a);let v;while(!(v=g.next()).done);return v.value};return{sow,grow,hi}};
  const rings=[field(.125,[.3,.5,6,20],[8,4,31,'.10'],'a',1,o.live?60000:90000),field(.34,[3,16,28,70],[6,2,47,'.20'],'b',1.05,o.live?70000:90000),field(.98,[24,64,100,175],[5,1,59,'.42'],'c',1.15,o.live?50000:60000)];
  const sown=o.live?0:rings.map(q=>q.sow(eyes,fx,fy,cone));
  // For a camera that flies where it likes: a ring is sown anew when the camera has moved or turned enough. One ring at a time, a few rows of it in every picture (ms), and the old one stands until the new one is complete
  let job=null;window.filmMeadow=(r,d,x,y,cos,ms=1e9)=>{const now=window.filmSown??=[],end=performance.now()+ms;for(;;){
    if(!job){let worst=-1,most=1;for(let i=0;i<3;i++){const w=now[i],need=w?Math.max(Math.hypot(r-w[0],d-w[1])/(rings[i].hi*.14),(1-(x*w[2]+y*w[3]))/.10,Math.abs(cos-w[4])/.08):9;if(need>most)most=need,worst=i}if(worst<0)return;job=[worst,rings[worst].grow([[r,d]],x,y,Math.max(-1,cos-.3)),[r,d,x,y,cos]]}
    do{if(job[1].next().done){now[job[0]]=job[2];job=null;break}}while(performance.now()<end);if(performance.now()>=end)return}};window.filmSown=null;
  v.scene.add(group);window.filmLandOn=true;
  // the made-up country of the game stays away
  return JSON.stringify({ground:[N,M,idx.length/3],trees:trees.map(l=>l.length),grass:sown,map:[W,H],crest:+up(0,d0).toFixed(1),west:+up(-120,d0).toFixed(1)})};
// The game's own grass, slopes and painted ridges are not drawn while this land stands
const tick=window.filmLandTick=()=>{const k=ride.kit;if(!k||!window.filmLandOn)return;k.grass.visible=k.country.visible=k.verge.visible=false;k.crag&&(k.crag.visible=false);U().fWind.value=lab.view.time||0};
return 1})()
