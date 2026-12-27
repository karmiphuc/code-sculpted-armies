// Keep relief coherent in motion. Sample the kit's tileable material library in
// piece UVs. A distant thread or scratch blends into one colour at play distance.
if(studioInk>.5 && kFine>.005 && !studioEye){
  float inspectDetail=1.-smoothstep(.055,.36,knPix);
  vec4 weave=texture(knSquares,vec3(vKn.xy*.086,15.));
  vec4 fleck=texture(knSquares,vec3(vKn.xy*.175,7.));
  if(kM==4 || kM==16 || kM==17 || kM==23){
    vec4 fineSteel=texture(knSquares,vec3(vKn.xy*.082,4.));
    float flakes=smoothstep(.62,.81,weave.a)*smoothstep(.37,.59,fineSteel.a);
    float rub=knPix<.40 ? .25*(fineSteel.b-.65)+.14*(fleck.r-.51) : 0.;
    kC*=1.+kFine*(rub-.24*flakes+.18*(weave.b-.69));
    kC=mix(kC,vec3(.14,.102,.071),.35*kFine*flakes);
    kRough=clamp(kRough+kFine*(.085-.10*rub+.19*(weave.a-.52)),.28,.86);
    kT.xy+=.16*(fineSteel.xy-.5)*inspectDetail;
    if(kM==16||kM==23)kC*=vec3(1.0,.94,.85);
  }
  if(kM==3 || kM==10 || kM==14){
    kC*=.88+.17*weave.a;
    kRough+=.063*kFine;
    kT.xy=mix(kT.xy,vec2(.5),inspectDetail*(kM==3?.37:.22));
  }
  if(kM==0 || kM==1 || kM==2 || kM==11 || kM==22){
    float fading=smoothstep(.21,.88,weave.a);
    kC*=1.+kFine*(.225*(fading-.52)+.117*(fleck.b-.76));
    kT.xy=mix(kT.xy,vec2(.5),(kM==2?.69:.38)*inspectDetail);
    kRough=mix(kRough,.74,kFine*.32);
  }
  if(kM==8 || kM==20){
    kRough=.91;
    kT.xy=mix(kT.xy,vec2(.5),.52*kFine);
    kC*=.79+weave.a*.23;
    kB.y*=mix(1.,.28,inspectDetail);
    kB.x*=mix(1.,.72,inspectDetail);
  }
}
// Fibre strips use their own hair pigment. Reserve a narrow chart for
// the individual strands and a broader chart for locks and beard masses.
// Texture follows the guide. Integrate the finer streaks at distance.
if(studioInk>.5 && studioCast<.5 && kM==8 && vKn.x>75. && vKn.x<239.){
  bool fineHair=vKn.x<87.;
  bool lock=vKn.x>199.;
  float v=vKn.y;
  float u=lock?(vKn.x-202.)*1.418:((vKn.x-86.)*(fineHair?8.:1.));
  float path=u+.017*sin(v*1.27+5.*u)+.009*sin(v*3.24+u);
  vec4 body=texture(knSquares,vec3(path*1.927,v*.032,8.));
  float stripe=cos(path*62.+sin(v*1.16))*.142+sin(path*135.+.13*v)*.093;
  stripe*=1.-smoothstep(.019,.061,fwidth(path));
  float h=(1.+stripe+.453*(body.b-.716))*(.87+.18*body.a);
  kC=kTint*h*(fineHair?1.014:.897);
  kT=vec4(.5+.266*(body.r-.5)+.209*stripe,.5+.064*(body.g-.5),1.,1.);
  kRough=fineHair?.521:lock?.462:.627;
  kB.y=fineHair?.086:.067;
  kB.x=.783;
  kB.z=.167;
}
if(studioInk>.5 && studioCast<.5 && kM==8 && vKn.x>133. && vKn.x<189.){
  vec2 q=vec2(vKn.x-160.,vKn.y);
  bool shortBeard=q.y>97.;
  bool small=q.y>32.;
  if(small)q.y-=63.;
  q*=small?1.715:1.;
  vec2 warp=q+.166*sin(q.yx*3.02)+.129*cos(q.yx*2.42+3.*q);
  float contour=cos(warp.x*3.)*.621+sin(warp.y*2.764)+.33*cos(warp.y*2.16-warp.x*4.973);
  float strand=.1*sin(31.*contour)+.069*cos(16.*contour+q.y*11.);
  strand*=1.-smoothstep(.054,.247,fwidth(contour));
  kC*=.74+.221*contour+strand;
  kT=vec4(.5+.126*cos(5.7*warp.x),.5+.132*sin(7.*warp.y),1.,1.);
  kRough=.642;
  if(shortBeard){
    vec4 grain=texture(knSquares,vec3(q*.734,15.));
    kC=kTint*(.927+strand*1.719+1.519*(grain.z-.62)+.512*(grain.w-.5));
    kRough=.888;
    kT=vec4(.5+(grain.xy-.5)*.67,1.,1.);
    kB.z=.038;
  }
}
if(studioInk>.5 && studioCast<.5 && kM==8 && vKn.x>248. && vKn.x<335.){
  float u=vKn.x+.127*sin(vKn.y*2.)+.22*cos(vKn.y*.611);
  vec4 tip=texture(knSquares,vec3(u*1.7,vKn.y*.324,8.));
  vec4 grain=texture(knSquares,vec3(u*1.137,vKn.y*.839,15.));
  kC=kTint*(.782+.78*(tip.b-.667)+.473*(grain.a-.52));
  kT=vec4(.5+.177*(grain.g-.5),.5+.213*(tip.r-.5),1.,1.);
  kRough=.715;
}
// Use coordinates fixed on the hair base. The spaces between the
// last rows of follicles show the underlying scalp at every angle.
if(studioInk>.5 && studioCast<.5 && kM==8 &&
   ((vKn.x>133. && vKn.x<189. && vKn.y<97.) ||
   (vKn.x>248. && vKn.x<335.))){
  vec2 hairUV=vKn.xy;
  bool clipped=vKn.x>248. && vKn.x<290.;
  bool curled=vKn.x<189.;
  vec2 follicle=curled ? hairUV*1.37 : vec2(hairUV.x*2.57+.096*sin(hairUV.y*3.7+hairUV.x),hairUV.y*.471);
  vec4 s=texture(knSquares,vec3(follicle,15.));
  vec4 g=texture(knSquares,vec3(follicle*vec2(.572,.441),8.));
  float pick=.53*sin(follicle.x*36.39+3.742*g.z+sin(follicle.y*12.74))+.43*sin(follicle.x*83.1+3.164*g.x+follicle.y*.9);
  float screen=.519+1.217*(s.z-.65)+.91*(g.x-.5)+.31*pick+.494*(s.a-.53)+.164*sin(follicle.x*5.392+follicle.y*7.219);
  if(curled&&vKn.y>32.){
    float bundle=sin(hairUV.x*5.429+.94*cos(hairUV.y*5.22))*cos(5.617*hairUV.y+sin(hairUV.x*4.272));
    screen+=.432*bundle+.179*cos(2.682*hairUV.x+2.54*hairUV.y);
  }
  // A thin hair gets a partial share of a pixel at the fringe.
  float tip=smoothstep(-.098,.192,1.034*vKn.w-.032-screen);
  if(vKn.w<.999 && (vKn.w<.012 || tip<.031))discard;
  float edge=(1.-smoothstep(.31,.98,vKn.w))*(.43+.57*(1.-tip));
  kC+=edge*kTint*1.371;
  kC*=.984+.134*pick+.279*(s.z-.652);
  if(clipped)kC*=.854;
  if(curled){
    // A bundle turns at the same centre as its neighbours but with a
    // shorter arc. Keep each swirl fixed to the surface during a turn.
    vec2 u=(hairUV-vec2(160.,hairUV.y>32.?63.:0.))*(hairUV.y>32.?5.66:2.681);
    vec2 v=u+.842*sin(u.yx*vec2(1.,.82))+.373*cos(1.73*u+.622*u.yx);
    float lock=sin(v.x)*cos(v.y*.864)+.527*sin(v.x*1.467-v.y*1.336);
    float ring=.23*sin(lock*17.2+v.x)+.132*cos(lock*29.3+v.y);
    float fuzz=1.141*(s.r-.5)+.872*(s.b-.68)+.574*(g.b-.736);
    float q=.806+.37*lock+.257*pick+ring*(1.-smoothstep(.069,.219,fwidth(lock)))+fuzz;
    kC=kTint*max(.087,q);
    kT=vec4(vec2(.5)+.328*(s.rg-.5)+.209*vec2(sin(v.x+lock),cos(v.y-lock)),1.,1.);
    kRough=.793;
    kB.y=.023;
  }
}
// Sample the finest hairs in the underlying shape's own coordinates.
// Their sheen changes across the light. The grooves are dimmer between
// locks and continue down each curved guard hair to its tip.
float studioHairLight=0.;
if(studioUseRelief>.5&&studioCast<.5&&studioInk>.5&&kM==8&&vKn.x>75.&&vKn.x<336.){
  bool bed=vKn.x>133.&&vKn.x<189.&&vKn.y<97.;
  bool strand=vKn.x<87.;
  bool crop=vKn.x>248.&&vKn.x<290.;
  bool combed=vKn.x>290.;
  bool bunch=vKn.x>199.&&vKn.x<239.;
  if(vKn.x>94.&&vKn.x<133.){
    // Gravity along V, wavy locks across U. A second field of shorter
    // curls crosses the first. Both remain attached when the head turns.
    float x=vKn.x-113.;
    float y=mod(vKn.y,32.);
    bool silver=vKn.y>31.&&vKn.y<60.;
    bool red=vKn.y>63.&&vKn.y<91.;
    bool knot=vKn.y>=96.;
    vec2 g=vec2(x,y)/(red?7.74:silver?9.71:knot?6.411:9.764);
    float jaw=red?smoothstep(15.78,18.86,y):0.;
    vec2 under=vObj.xz*vec2(.167,.119);
    float phi=(red?36.:silver?23.:13.)*g.y+2.71*sin(7.314*g.x);
    g.x+=.0133*sin(phi)+.006*cos(1.861*phi+g.x*12.)+.013*sin(6.8*g.y+g.x*8.);
    vec4 flow=texture(studioStrands,vec3(g,0.));
    vec4 fly=texture(studioStrands,vec3(g*vec2(1.51,1.34)+.113,0.));
    float thread=(flow.a-.487)*2.87+(fly.a-.487)*1.716;
    float twist=(flow.r-.485)*2.139+(fly.g-.487)*1.611;
    studioHairLight=red?twist*.724+thread*.715:thread*.803+twist*(silver?.862:.559);
    vec4 whorl=texture(studioStrands,vec3(under,0.));
    studioHairLight=mix(studioHairLight,2.643*(whorl.r-.486)+1.65*(whorl.g-.481),jaw);
    float cover=1.01*vKn.w-.372+studioHairLight*.354;
    if(vKn.w<.999&&cover<0.)discard;
    kC=kTint*(.856+studioHairLight*.209+.087*cos(3.*x+phi*.37)*(1.-jaw));
    kT.xy=vec2(.5)+.314*(flow.rg-.5);
    kB.y=.025;
    kRough=.773;
  }else if(bed){
    bool close=vKn.y>32.;
    vec2 q=vec2(vKn.x-160.,vKn.y-(close?63.:0.));
    q+=.167*sin(q.yx*vec2(1.612,1.173)+q*vec2(.781,.943));
    vec2 v=q/(close?7.814:12.717);
    vec2 u=vec2(.84*v.x-.53*v.y,.53*v.x+.84*v.y);
    vec4 shadows=texture(studioStrands,vec3(v,0.));
    vec4 fly=texture(studioStrands,vec3(u*1.69,0.));
    studioHairLight=close?(shadows.g-.476)*2.17+(fly.g-.475)*1.866:
       (shadows.r-.485)*2.653+(fly.r-.481)*1.793;
  }else if(vKn.x>190.&&vKn.x<198.){
    // Fine fibres on the inside of the moustache sweep under the
    // longer, free-standing hairs. Their roots stay in shadow.
    float x=(vKn.x-191.)*.169;
    float t=vKn.y/2.1;
    float s=x-.094*t*(1.-x)+.022*sin(21.71*x+4.361*t);
    vec2 q=vec2(s,t*.268);
    vec4 streak=texture(studioStrands,vec3(q,0.));
    vec4 tips=texture(studioStrands,vec3(q*vec2(1.579,1.926),0.));
    studioHairLight=2.63*(streak.a-.49)+1.36*(tips.b-.483)+.961*(tips.a-.487);
    kC*=.811+.393*smoothstep(.193,.691,t);
  }else if(strand||crop||combed||bunch){
    float x=bunch?(vKn.x-202.)*.257:strand?(vKn.x-86.)*1.28:vKn.x*.197;
    float y=vKn.y*(bunch?.116:strand?.039:.131);
    float u=x+(bunch||strand?.0091:.064)*sin(y*6.26+sin(x*6.17)+y*1.43);
    vec4 a=texture(studioStrands,vec3(u,y,0.));
    float lift=texture(studioStrands,vec3(1.539*u+y*.083,y*1.67,0.)).a;
    studioHairLight=crop?(a.b-.48)*2.867+(a.a-.487)*1.034:
       (a.a-.487)*(bunch?2.72:strand?1.19:2.13)+1.228*(lift-.49);
  }
  studioHairLight=clamp(studioHairLight,-1.53,1.531);
  if(bed && vKn.y>32.)studioHairLight*=.887;
  kRough=clamp(kRough-studioHairLight*.119,.34,.966);
}
bool studioLens=kM==17 && vKn.x < -175. && vKn.x > -195.;
if(studioLens){
  kRough=.19;
  kMetal=.62;
  kT.xy=vec2(.5);
  kC=vKn.x < -185.?vec3(.028,.046,.051):vec3(.126,.056,.012);
}

// On a blade the grind runs with the length. Small scratches cross it, while
// the edge and fuller stay distinct even when the sky reflection turns away.
bool studioPolish=studioInk>.5 && kM==4 && abs(vKn.x+240.)<14.;
if(studioPolish){
  vec2 st=vec2(vKn.x+240.,vKn.y);
  vec4 grain=texture(knSquares,vec3(st*vec2(.52,.011),4.));
  vec4 scrape=texture(knSquares,vec3((st+vec2(st.y*.32,0.))*vec2(.17,.40),7.));
  kT.xy=mix(vec2(.50),grain.xy,.078);
  kC=kTint*(.94+.12*(grain.b-.54)+.06*(scrape.r-.5));
  kRough=.31+.14*grain.a+.07*scrape.a;
  kMetal=.72;
}

// Paint softens the relief of the boards underneath. Squared chips and
// narrow scratches expose timber without obscuring the company device.
if(kM==19 && studioInk>.5 && kFine>.004){
  vec2 field=vKn.xy*vec2(37.,75.);
  vec4 scuff=texture(knSquares,vec3(field*.78,15.));
  vec4 chip=texture(knSquares,vec3(field*1.97,7.));
  kT.xy=mix(vec2(.5),kT.xy,.26);
  float chisel=smoothstep(.866,.963,scuff.a*.43+chip.r*.56+.081);
  kC*=vec3(.87,.846,.817)*(.914+.15*scuff.a+.075*(chip.b-.53));
  kC=mix(kC,vec3(.253,.153,.081),.66*chisel);
  kRough=.66+.14*scuff.a;
}

// Fine-grained molded housings are separate from the kit's bone tile.
// The offset is written only by the inspection equipment builders.
if(studioInk>.5 && kM==22 && vKn.x < -270.){
  vec2 mold=vec2(vKn.x+340.,vKn.y);
  vec4 chip=texture(knSquares,vec3(mold*.117,4.));
  vec4 micro=texture(knSquares,vec3(mold*.282,7.));
  float rub=smoothstep(.79,.96,chip.a)*smoothstep(.42,.83,micro.g);
  kC=kTint*(.94+.09*(micro.g-.43)+.14*(chip.b-.53))+vec3(.042,.037,.033)*rub;
  kT.xy=mix(vec2(.5),micro.rg,.18);
  kRough=.62+.146*(micro.b-.55)-.11*rub;
  kMetal=.13;
}
