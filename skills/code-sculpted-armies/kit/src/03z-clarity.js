  // ===== How a soldier takes the light =====
  // One material draws every man, horse and engine. Bones, army, a seed and a state travel per instance in the batch
  // colour texture: r = first bone (or -1), g = army 1 to 8, b = seed 0..1, a = 1 chosen, 0 alive, below 0 fallen.
  // Dyes: what woad, madder, weld and their mixtures give on wool. Indexed like the army colours, 0 is undyed.
  var knDyes = [0x8d8168, 0x2d4f97, 0xa02c24, 0x3b8438, 0x68408c, 0x1f8482, 0xd4691a, 0xab487b, 0xd2a01e].map((c) => new et(c)), clTints = knDyes;
  var knNow = { value: 0 }, knBones = { value: null }, knPivots = { value: null }, knCalm = { value: 0 }, knPix = { value: 3 }, knBolden = { value: 0 }, knOpen = { value: 0 }, knSquares = { value: null }, knArms = { value: null }, knSolo = [0, 0, 0, 0];
  function knReady() {
    knSquares.value ??= knWeaves(), knArms.value ??= knHeraldry();
  }
  function clPaint(page, slot, base, army, seed, state) {
    const tex = page.mesh._colorsTexture, d = tex.image.data, k = slot * 4;
    d[k] = base, d[k + 1] = army, d[k + 2] = seed, d[k + 3] = state, tex.needsUpdate = true;
  }
  // Vertex half, shared by the picture, the shadow and the silhouette. Positions are centimetres in the bind pose.
  var knSkinCode = `
    attribute vec4 skin;   // first bone, second bone, share of the second (0..255), material
    attribute vec4 extra;  // shelter from the sky, flutter, dirt, army of a lone figure
    uniform highp sampler2D knBones;
    uniform vec3 knPivots[26]; // joints of a man in the bind pose
    uniform float knNow;
    #ifdef USE_BATCHING
      attribute vec4 bold;      // where the corner goes when gear is twice as thick
      uniform float knBolden;   // 16 cm times the thickness wanted at this distance
      vec3 knPoint(){return position+bold.xyz*knBolden;}
    #else
      vec3 knPoint(){return position;}
    #endif
    vec4 knInst(){
      #if defined(USE_BATCHING)&&defined(USE_BATCHING_COLOR)
        return getBatchingColor(getIndirectIndex(gl_DrawID));
      #else
        return vec4(-1.,floor(extra.w*255.+.5),.37,0.);
      #endif
    }
    mat4 knBone(float i){
      int w=textureSize(knBones,0).x/3,n=int(i+.5);
      ivec2 p=ivec2((n%w)*3,n/w);
      vec4 a=texelFetch(knBones,p,0),b=texelFetch(knBones,p+ivec2(1,0),0),c=texelFetch(knBones,p+ivec2(2,0),0);
      return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);
    }
    // Cloth keeps outside the limb under it. The way out of the tapered limb from a to b for a point that would like to go along n
    vec3 knOut(vec3 p,vec3 n,vec3 a,vec3 b,float r0,float r1,float gap){
      vec3 u=b-a,q=p-a,k=n;
      float l=dot(u,u),h=dot(q,u)/l,r=mix(r0,r1,clamp(h,0.,1.));
      q-=u*h,k-=u*dot(n,u)/l;
      float A=dot(k,k)+.02,B=dot(q,k),d=dot(q,q)-B*B/A,t=(sqrt(max(r*r-d,0.)/A)-B/A)+gap;
      return t<=0.?vec3(0.):k*(min(t*.88,22.)*smoothstep(-.12,.06,h)*smoothstep(1.16,1.,h)*(1.-smoothstep(r,r+8.,sqrt(max(d,0.)))));
    }
    vec3 knJoint3(float base,int i){return(knBone(base+float(i))*vec4(knPivots[i],1.)).xyz;}
    vec3 knClear(float base,mat4 m,float cloth){
      bool cape=cloth>18.5;
      if(position.y>(cape?148.:94.))return vec3(0.);
      vec3 p=(m*vec4(position,1.)).xyz,n=normalize(mat3(m)*(cape?vec3(position.x*.45,0.,position.z):vec3(position.x*.8,0.,position.z+1.))),o=vec3(0.),t;
      // the outer of two coats stands off further
      float gap=cape?1.6:1.+.3*max(0.,length(vec2(position.x*.77,position.z))-13.);
      for(int s=0;s<2;s++){
        // no limb comes far over to the other side
        if((s==0?position.x:-position.x)<-7.)continue;
        int i=cape?5+3*s:11+3*s;
        vec3 a=knJoint3(base,i),b=knJoint3(base,i+1);
        t=cape?knOut(p,n,a,b,8.,6.8,gap):knOut(p,n,a,b,10.8,9.8,gap);
        if(dot(t,t)>dot(o,o))o=t;
        if(cape||position.y<64.){t=cape?knOut(p,n,b,knJoint3(base,i+2),6.6,5.,gap):knOut(p,n,b,knJoint3(base,i+2),9.2,5.4,gap);if(dot(t,t)>dot(o,o))o=t;}
      }
      return cape?o*min(1.,10./(length(o)+.01))*smoothstep(149.,139.,position.y):o;
    }
    // The mean of two bones is a turn that has lost some of its size across the hinge, so a bent elbow would shrink. The
    // cofactors give the size back, and the part turns about the joint: skin keeps its distance from the bone.
    mat4 knSkin(float base){
      if(base<-.5)return mat4(1.);
      mat4 m=knBone(base+skin.x);
      float s=skin.z/255.;
      if(s>.003){
        mat4 q=knBone(base+skin.y);
        float j=max(skin.x,skin.y),k=0.;
        if(j<25.5){
          // half the share is half the turn, however far the joint is bent
          float e=1.5-.5*(dot(m[0].xyz,q[0].xyz)+dot(m[1].xyz,q[1].xyz)+dot(m[2].xyz,q[2].xyz));
          // a bent elbow (6, 9) shows its point and a bent knee (12, 15) its cap: the bone stands out on the outer side (see knClear, 04z)
          if(j==6.||j==9.||j==12.||j==15.){float g=4.*s*(1.-s),z=position.z-knPivots[int(j+.5)].z;k=min(e,1.)*g*(j<10.?.30*g*clamp(z,-4.,0.):.20*clamp(z,0.,4.5));}
          s+=s*(1.-s)*(1.-2.*s)*.35*e/(1.-.27*min(e,2.));
        }
        m=m*(1.-s)+q*s;
        if(j<25.5){
          mat3 a=mat3(m),c=mat3(cross(a[1],a[2]),cross(a[2],a[0]),cross(a[0],a[1]));
          float l=sqrt(max(dot(a[0],c[0]),.04));
          mat3 r=(a+c/l)/(1.+l);
          m=mat4(vec4(r[0],0.),vec4(r[1],0.),vec4(r[2],0.),vec4(m[3].xyz+(a-r)*knPivots[int(j+.5)]+r[2]*k,1.));
        }
      }
      float w=skin.x>16.5&&skin.x<20.5?skin.x:s>.003?skin.y:0.;
      // The skirt of a man who lies sinks down on his legs
      if(w>16.5&&w<18.5){
        mat4 h=knBone(base);
        float t=smoothstep(.75,.2,abs(h[1].y));
        if(t>0.){float k=1.-.35*t*smoothstep(94.,45.,position.y),g=dot(vec4(h[0].y,h[1].y,h[2].y,h[3].y),vec4(0.,94.,0.,1.))-13.;m[0].y*=k,m[1].y*=k,m[2].y*=k,m[3].y=g+(m[3].y-g)*k;}
      }
      #ifndef KN_SHADOW
      if(w>16.5&&w<20.5)m[3].xyz+=knClear(base,m,w);
      #endif
      // cloth, sheaths and limbs lie on the ground, not in it
      if(skin.x<20.5)m[3].y+=max(0.,-2.5-dot(vec4(m[0].y,m[1].y,m[2].y,m[3].y),vec4(position,1.)));
      return m;
    }
    vec3 knWave(vec3 p,vec3 n,float seed){
      float f=extra.y>.5?.50196-extra.y:extra.y; // from 128 up: the lining of a cloth
      if(abs(f)<.003)return p;
      float a=f*22.,t=knNow*5.2+seed*40.;
      return p+n*a*(sin(p.z*.115+p.x*.07+p.y*.045-t)*.62+sin(p.z*.21-p.y*.08+p.x*.09-t*1.63)*.28+sin(p.x*.13-t*1.2)*.2);
    }
    // The light follows the waves
    vec3 knWaveN(vec3 p,vec3 n,float seed){
      if(extra.y<.004||extra.y>.5&&extra.y<.505)return n;
      vec3 a=normalize(abs(n.y)>.9?cross(n,vec3(1.,0.,0.)):cross(vec3(0.,1.,0.),n)),b=cross(n,a),o=knWave(p,n,seed);
      return normalize(cross(knWave(p+a*2.,n,seed)-o,knWave(p+b*2.,n,seed)-o));
    }`;
  var Y4 = new fa({ vertexColors: true, specular: 0, shininess: 1, side: 2 });
  Y4.onBeforeCompile = (s) => {
    knReady();
    const a = [], b = [];
    for (let i = 0; i < 24; i++) { const r = knTable[i]; a.push(`vec4(${r[0].toFixed(1)},${(1 / r[1]).toFixed(5)},${r[2].toFixed(3)},${r[3].toFixed(1)})`), b.push(`vec4(${r[4].toFixed(3)},${r[5].toFixed(3)},${r[6].toFixed(3)},${(r[7] || 0).toFixed(3)})`); }
    Object.assign(s.uniforms, { knBones, knPivots, knNow, knBolden, knCalm, knPix, knOpen, knSquares, knArms, knDye: { value: knDyes } });
    s.vertexShader = `uniform float knOpen; varying vec4 vKn; varying vec3 vObj; flat varying vec4 vKi; flat varying float vCalm;\n` + s.vertexShader
      .replace("#include <batching_pars_vertex>", "#include <batching_pars_vertex>\n" + knSkinCode)
      .replace("#include <color_vertex>", "vColor=color;")
      .replace("#include <beginnormal_vertex>", `
        vec4 kI=knInst();
        mat4 kM=knSkin(kI.x);
        vec3 objectNormal=mat3(kM)*knWaveN(position,normalize(normal),kI.z);`)
      .replace("#include <begin_vertex>", `
        vec3 transformed=(kM*vec4(knWave(knPoint(),normalize(normal),kI.z),1.)).xyz;
        vKn=vec4(uv,extra.x,extra.z);vObj=position;vKi=vec4(skin.w,kI.yzw);vCalm=kI.x<-.5?0.:knOpen; // not for portraits`);
    s.fragmentShader = `
      precision highp sampler2DArray;
      varying vec4 vKn; varying vec3 vObj; flat varying vec4 vKi; flat varying float vCalm;
      uniform sampler2DArray knSquares; uniform sampler2D knArms; uniform vec3 knDye[9]; uniform float knCalm; uniform float knPix; // centimetres in one pixel
      const vec4 knA[24]=vec4[24](${a.join(",")});
      const vec4 knB[24]=vec4[24](${b.join(",")});
      // How cloth hangs, in centimetres: 1 a coat gathered by a belt, 2 a cloak from the shoulders, 3 the cloth of a horse,
      // 5 a sleeve and 6 the leg of a pair of hose: drawn from the pit, bunched where the limb bends and above the band that ends it.
      float knHang(vec3 o,float s,int k){
        if(k==3){
          float c=o.z*.21+o.x*.23+s*9.,d=clamp((122.-o.y)/76.,0.,1.);
          float f=.5+.5*sin(c+.8*sin(o.z*.07+s*5.)+o.y*.012),g=.5+.5*sin(c*1.9+s*4.-o.y*.03);
          return (f*f*.72+g*.28)*4.4*d;
        }
        if(k==5){
          float d=o.x<0.?-1.:1.,x=abs(o.x)-17.4,y=142.4-o.y,u=y*.97+x*.242,a=atan(x*.97-y*.242,o.z+1.);
          float bend=exp(-(u-28.5)*(u-28.5)*.013)*(.45+.55*cos(a)),band=smoothstep(39.,50.,u)*.85,pit=smoothstep(17.,3.,u)*(.55-.45*sin(a));
          float ring=.5+.5*sin(u*1.02+1.7*cos(a+s*3.)+1.3*sin(a*2.+s*9.)+s*7.+d),drag=.5+.5*sin(a*4.-u*.44+s*5.+d*2.),slow=.5+.5*sin(a*3.+u*.15+s*11.+d*2.);
          return mix(mix(.7+1.5*slow*slow,3.1*ring,max(bend,band)),3.2*drag,pit);
        }
        if(k==6){
          float d=o.x<0.?-1.:1.,x=abs(o.x)-9.7,y=o.y,a=atan(x,o.z);
          float bend=exp(-(y-49.)*(y-49.)*.017)*(.42-.30*cos(a))*(.6+.5*sin(a*2.+s*13.)),band=smoothstep(27.,14.,y)*.8,pit=smoothstep(64.,86.,y)*(.5-.5*sin(a));
          float ring=.5+.5*sin(y*.74+2.4*sin(a+s*5.+d)+1.5*sin(a*2.+s*9.)+s*7.),drag=.5+.5*sin(y*.40+a*3.4+s*5.+d*2.),slow=.5+.5*sin(a*4.+s*9.+d*2.+.9*sin(y*.055+s*6.));
          return mix(mix(.8+1.6*slow*slow,3.0*ring,max(bend,band)),3.1*drag,pit*.8);
        }
        float a=atan(o.x,o.z),y=o.y;
        if(k==2){
          float d=clamp((150.-y)/90.,0.,1.2),f=.5+.5*sin(a*13.+s*6.+.6*sin(a*3.+s*8.)),g=.5+.5*sin(a*23.+s*3.+y*.03);
          return (f*f*.7+g*.3)*(.8+4.*d);
        }
        float d=clamp((106.-y)/46.,0.,1.4),up=y-106.;
        float f=.5+.5*sin(a*9.+s*6.+.7*sin(a*2.+s*9.)+.55*sin(y*.05+a*3.)),g=.5+.5*sin(a*17.+s*11.-y*.045);
        float fall=(f*f*.72+g*.28)*(1.1+3.2*d);
        float gather=(.5+.5*sin(a*21.+s*5.))*exp(-max(up,0.)*.13)*1.3+(.5+.5*sin(y*.36+sin(a*2.+s*7.)*2.6+cos(a)*1.4+s*8.))*smoothstep(2.,12.,up)*smoothstep(46.,30.,up)*1.5;
        return mix(fall,gather,smoothstep(-2.,2.,up));
      }
      mat3 knFrame(vec3 p,vec3 n,vec2 q){
        vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(q),t=dFdy(q);
        vec3 u=cross(b,n),v=cross(n,a),T=u*s.x+v*t.x,B=u*s.y+v*t.y;
        float m=max(max(dot(T,T),dot(B,B)),1e-12);
        return mat3(T*inversesqrt(m),B*inversesqrt(m),n);
      }\n` + s.fragmentShader
      .replace("#include <lights_phong_pars_fragment>", `
        varying vec3 vViewPosition;
        struct BlinnPhongMaterial{vec3 diffuseColor;vec3 f0;float rough;float metal;float wrap;float sheen;float ao;};
        void RE_Direct_BlinnPhong(const in IncidentLight L,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 C,const in BlinnPhongMaterial m,inout ReflectedLight o){
          float raw=dot(N,L.direction),nl=saturate(raw),soft=saturate((raw+m.wrap)/(1.+m.wrap));
          vec3 H=normalize(L.direction+V);
          float nh=saturate(dot(N,H)),nv=saturate(dot(N,V))+1e-4,vh=saturate(dot(V,H));
          float a=m.rough*m.rough,a2=max(a*a,.0016),d=nh*nh*(a2-1.)+1.,D=a2/(PI*d*d);
          float G=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-4);
          vec3 F=m.f0+(1.-m.f0)*pow(1.-vh,5.);
          float open=mix(1.,m.ao,.6);
          o.directDiffuse+=L.color*soft*soft*open*(1.-m.metal)*BRDF_Lambert(m.diffuseColor);
          o.directSpecular+=L.color*nl*open*min(D*G,mix(1.9,1.05,knCalm))*F;
          o.directDiffuse+=L.color*m.diffuseColor*m.sheen*pow(1.-nv,3.)*(.15+.5*soft)*open;
        }
        void RE_IndirectDiffuse_BlinnPhong(const in vec3 I,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 C,const in BlinnPhongMaterial m,inout ReflectedLight o){
          float side=dot(N,vec3(-.62,.42,.66));
          o.indirectDiffuse+=I*(1.-m.metal)*m.ao*(.84+.60*smoothstep(-.7,1.,side)+.14*max(side,0.))*BRDF_Lambert(m.diffuseColor);
        }
        #define RE_Direct RE_Direct_BlinnPhong
        #define RE_IndirectDiffuse RE_IndirectDiffuse_BlinnPhong
        // The world a piece of steel sees: pale horizon, deeper zenith, a dark belt of men and trees, warm ground.
        vec3 knSky(vec3 r,float rough,vec3 sky,vec3 land,float side){
          float w=.04+rough*.6;
          vec3 up=mix(sky*1.22+vec3(.10,.075,.03),sky*vec3(.50,.62,.84),smoothstep(.02,.72,r.y));
          float belt=exp(-pow((r.y+.02)/(.15+rough*.34),2.))*(.74-.40*rough);
          vec3 low=mix(land,vec3(dot(land,vec3(.3,.6,.1)))*vec3(.96,.98,1.04),.80)*mix(1.25,.30,smoothstep(-.20,-.98,r.y));
          return mix(low,up,smoothstep(-w,w,r.y-.01))*(1.-belt)*mix(.46,1.40,smoothstep(-.75,.85,side));
        }`)
      .replace("#include <color_fragment>", `
        int kM=int(vKi.x+.5),kHang=kM/32;kM-=kHang*32;
        float kFold=kHang>0&&kHang!=4?knHang(vObj,vKi.z,kHang):0.;
        vec4 kA=knA[kM],kB=knB[kM];
        float kSeed=vKi.z,kFine=1.-smoothstep(.35,.95,knPix),kOwn=fract(kSeed*17.3+float(kM)*.37+step(.5,vColor.a)*.5);
        vec3 kDye=knDye[int(vKi.y+.5)],kTint=vColor.rgb*vColor.rgb*1.6,kIvory=vec3(.56,.49,.36),kGold=vec3(.62,.38,.095);
        bool kArm=kM==18||kM==19;
        vec2 kQ=(kArm?vObj.xy:vKn.xy)*kA.y,kO=fract(kSeed*vec2(7.31,3.77));
        vec4 kT;
        // Rings, quilting and scales are drawn larger from afar, in half octaves, so they stay two to three pixels wide
        if(kB.w>0.){
          float t=clamp(log2(knPix*2.9/kB.w)*2.,0.,2.),f=floor(t);
          kQ*=exp2(-.5*f);kT=mix(texture(knSquares,vec3(kQ+kO,kA.x)),texture(knSquares,vec3(kQ*.70711+kO,kA.x)),smoothstep(.3,.7,t-f));
        }else kT=texture(knSquares,vec3(kQ+kO,kA.x));
        // Single threads are for those who stand before the man. A step back the weave is one soft tone, never a net of squares
        if(kM<2||kM==12||kM==18){float k=1.-smoothstep(.09,.34,knPix);kT.xy=mix(vec2(.5),kT.xy,k);if(kM!=12)kT.b=mix(.79,kT.b,.25+.75*k);}
        vec4 kW=texture(knSquares,vec3(vec2(vObj.x+vObj.z*.8,vObj.y+vObj.z*.35)*.0125+fract(kSeed*vec2(13.7,5.3)),15.));
        float kRough=kA.z,kMetal=kA.w,kShade=kT.b*1.26,kDyed=kM==9?0.:vColor.a;
        // No two dye pots and no two summers are alike: every man's cloth has its own strength and its own fading
        kDye*=.80+.42*fract(kSeed*31.7);
        kDye=mix(kDye,vec3(dot(kDye,vec3(.3,.59,.11)))*vec3(1.16,1.04,.84),.10+.20*fract(kSeed*29.7));
        vec3 kC=kTint*mix(vec3(1.),kDye,kDyed);
        if(kM==10){vec3 lace=mix(kIvory*.9,kDye*1.5+.01,vColor.a);kC=mix(kTint,lace,kT.a);kRough=mix(.24,.80,kT.a);}
        else if(kM==12)kC*=mix(.84,1.26,kT.a);
        else if(kM==5){kC=mix(kC,vec3(.55,.42,.20),kT.a);kMetal=kT.a;kRough=mix(kRough,.34,kT.a);}
        else if(kArm){
          vec3 h=texture(knArms,vKn.xy*vec2(.5,1.)).rgb;
          // Paint and applied cloth have edges: sharpen the picture when it is seen larger than it was drawn
          vec2 z=vec2(length(dFdx(vKn.xy*vec2(1024.,2048.))),length(dFdy(vKn.xy*vec2(1024.,2048.))));
          h=clamp((h-.5)/clamp(max(z.x,z.y),.3,1.)+.5,0.,1.);
          kC=mix(mix(mix(kDye,kIvory,h.g),kDye*.52,h.b),kGold,h.r)*kTint;
          if(kM==19){float chip=smoothstep(.83,.89,kW.a+.16*kT.a);kC=mix(kC,vec3(.20,.125,.065),chip*.8);kRough=mix(kRough,.85,chip);}
          kShade=mix(1.,kShade,kM==19?.35:.7);
        }
        else if(kM==9)kC*=1.+(.10+.75*vColor.a)*(kT.a-.45); // on a coat the dye value is the strength of the dapples
        else if(kM==7){float s=fract(kSeed*23.7);kC*=mix(vec3(.70,.63,.57),vec3(1.10,1.08,1.05),s);}
        else if(kM==8){float s=fract(kSeed*47.9);kC*=.7+1.0*s*s;kC=mix(kC,vec3(.27,.25,.22),smoothstep(.86,.98,fract(kSeed*61.3))*.7);}
        else if(kM==20)kC*=.72+.6*fract(kSeed*53.1);
        else if(kM<3||kM==11){
          // Undyed stuff: straw, ash, tan, walnut, chalk
          float e=kOwn*5.;
          vec3 k=e<1.?vec3(1.10,.99,.80):e<2.?vec3(.78,.77,.76):e<3.?vec3(.98,.87,.72):e<4.?vec3(.70,.63,.55):vec3(1.05,1.02,.97);
          kC*=mix(k,vec3(1.),max(kDyed,kM==2?.5:.12));
        }
        bool kPlate=kA.w>.5;
        if(kPlate){
          float rust=kT.a*smoothstep(.25,.95,kSeed+.45*kW.a)*(kM==3?.25:.42);
          kC=mix(kC,vec3(.17,.10,.06),rust);kRough=mix(kRough+.10*(kW.b-.5)+(kM==3||kM==14?.16*smoothstep(1.,3.,knPix):0.),.75,rust);kMetal*=1.-.5*rust;
        }else if(kM!=7){
          kC*=(.78+.48*kW.b)*(1.+.26*(kOwn-.5));
          kC=mix(kC,vec3(dot(kC,vec3(.3,.59,.11)))*vec3(1.08,1.,.86),.10*(1.-kDyed)+.05);
        }
        // Seen small, a man is a few dots of paint: the painter opens the shadows and lets the dyes speak
        kC*=mix(kShade,1.,.5*vCalm);if(!gl_FrontFacing)kC*=kHang==4?.82:.42;
        if(kHang>0&&kHang!=4)kC*=mix(mix(.54,.78,vCalm),1.16,smoothstep(.2,3.2,kFold));
        if(!kPlate)kC=max(vec3(0.),mix(vec3(dot(kC,vec3(.3,.59,.11))),kC,1.+.10*vCalm))*(1.+.22*vCalm);
        // Side seams and their stitches, for those who come close
        if(kHang==1&&kFine>.01){float d=abs(abs(atan(vObj.x,vObj.z))-1.42)*19.;kC*=1.-kFine*(.45*smoothstep(.55,.2,d)+.22*smoothstep(.35,.1,abs(d-1.1))*step(.5,fract(vObj.y*.9)));}
        // Wet mud climbs from the feet, dry dust higher up
        float kHem=vObj.y+(kW.a-.5)*50.+(kW.b-.5)*22.,kWalk=vKn.w*(.45+.55*fract(kSeed*41.1)),kDry=kWalk*smoothstep(92.,18.,kHem)*.42,kMud=kWalk*smoothstep(46.,4.,kHem);
        kC=mix(kC,vec3(.235,.185,.115)*(.8+.4*kW.b),kDry);kC=mix(kC,vec3(.105,.074,.044),kMud*.80);
        kRough=mix(kRough,.95,max(kMud,kDry*.7));kMetal*=1.-max(kMud*.9,kDry*.6);
        // Nothing in daylight is black: old lacquer is blue-black or brown-black under a clear sheen
        kC=max(kC,kM==17||kM==10?vec3(.026,.029,.037):vec3(.020,.018,.016));
        diffuseColor.rgb=kC;`)
      .replace("#include <normal_fragment_maps>", `
        vec3 kN=kT.xyz*2.-1.,kG0x=dFdx(normal),kG0y=dFdy(normal);
        normal=normalize(knFrame(-vViewPosition,normal,kQ)*vec3(kN.xy*kB.x,max(kN.z,.35)));
        if(kHang>0&&kHang!=4){
          vec3 pu=dFdx(-vViewPosition),pv=dFdy(-vViewPosition),ru=cross(pv,normal),rv=cross(normal,pu);
          float det=dot(pu,ru),k=.0066;
          vec3 gr=sign(det)*(dFdx(kFold)*k*ru+dFdy(kFold)*k*rv);
          normal=normalize(abs(det)*normal-gr);
        }
        vec3 kDx=dFdx(normal),kDy=dFdy(normal);
        {
          // Where a surface bends away sharply the finish is gone: bare hide, bright steel, pale threads
          vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
          float bend=(dot(kG0x,px)+dot(kG0y,py))/max(dot(px,px)+dot(py,py),1e-9),worn=smoothstep(45.,170.,bend)*(.35+.9*kW.a)*(1.-.75*knCalm);
          if(kM==2||kM==19||kM==17||kM==6)kC=mix(kC,kC*1.9+vec3(.035,.026,.016),worn*.7);
          else if(kPlate)kC*=1.+.30*worn,kRough*=1.-.25*worn;
          else if(kM!=7&&kM!=9&&kM!=8)kC=mix(kC,kC*1.25+.012,worn*.6);
          float up=inverseTransformDirection(normal,viewMatrix).y;
          if(vKi.w<-.5){
            // The fallen: the same man, trodden into the earth. He grows dull and brown, never thin.
            float gone=(-vKi.w-1.)*.125,soil=clamp(.26+.42*kW.a+.40*gone-.20*up,0.,.92);
            kC=mix(kC*.86,vec3(.150,.112,.066)*(.65+.8*kW.b),soil*soil*1.15+.10+.25*gone);kC*=1.-.45*kMetal;kMetal*=1.-min(1.,soil*1.1);kRough=mix(kRough,.95,.45+.5*soil);
          }else kC=mix(kC,vec3(.25,.20,.13),.10*vKn.w*smoothstep(.35,1.,up)*kW.a);
        }
        kRough=sqrt(min(1.,kRough*kRough+min(.35,.55*(dot(kDx,kDx)+dot(kDy,kDy)))));`)
      .replace("#include <lights_phong_fragment>", `
        BlinnPhongMaterial material;
        material.diffuseColor=kC;material.metal=kMetal;material.f0=mix(vec3(.038),kC,kMetal);material.rough=kRough;
        material.wrap=kB.z+.16*vCalm;material.sheen=kB.y;material.ao=mix(vKn.z,1.,.38*vCalm);`)
      .replace("#include <opaque_fragment>", `
        {
          float nv=saturate(dot(normal,geometryViewDir));
          vec3 kV=reflect(-geometryViewDir,normal),kR=inverseTransformDirection(kV,viewMatrix),kSky=vec3(.6),kLand=vec3(.25);
          #if NUM_HEMI_LIGHTS > 0
            kSky=hemisphereLights[0].skyColor*RECIPROCAL_PI;kLand=hemisphereLights[0].groundColor*RECIPROCAL_PI*vec3(.75,.8,.55);
          #endif
          vec3 kF=material.f0+(max(vec3(1.-kRough),material.f0)-material.f0)*pow(1.-nv,5.);
          float kCalmS=smoothstep(1.3,2.8,knPix),kOcc=saturate(pow(nv+vKn.z,1.6)-1.+vKn.z);
          vec3 kSee=knSky(kR,kRough,kSky,kLand,dot(kV,vec3(-.80,.35,.48)));
          // Rings and scales look every way at once: they gather a grey light, never a clean blue one
          if(kM==3||kM==14||kM==10)kSee=mix(kSee,vec3(dot(kSee,vec3(.35,.5,.15)))*vec3(1.04,1.,.95),.72);
          // Far away one flat face is one pixel: it never falls to black, so an axe or a halberd keeps its shape
          if(kM==4)kSee=max(kSee,vec3(dot(kSky,vec3(.3,.5,.2)))*vec3(1.03,1.,.94)*mix(.14,.40,kCalmS)*(.7+.6*saturate(normal.y+.3)));
          outgoingLight+=kSee*kF*mix(kOcc*.75,mix(.25,1.,kOcc)*1.18,kMetal);
          outgoingLight+=kSky*kC*kB.y*pow(1.-nv,3.)*vKn.z;
        }
        if(vKi.w>.5)outgoingLight+=(kC*.5+.02)*vec3(1.,.86,.55)*(.16+.7*pow(1.-saturate(dot(normal,geometryViewDir)),2.));
        { // A soft shoulder: no helmet burns out to white
          float top=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          if(top>.50)outgoingLight*=(.50+(top-.50)/(1.+(top-.50)*1.9))/top;
        }
        #include <opaque_fragment>
        gl_FragColor.a=24.+floor(vKi.y+.5);`);
  };
  Y4.customProgramCacheKey = () => "crownvale-men-20";

  // Shadows need the same bones.
  var knShadow = null;
  function knShadowPaint() {
    if (knShadow) return knShadow;
    knShadow = new $d();
    knShadow.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { knBones, knPivots, knNow, knBolden });
      s.vertexShader = s.vertexShader.replace("#include <batching_pars_vertex>", "#include <batching_pars_vertex>\n#define KN_SHADOW\n" + knSkinCode)
        .replace("#include <begin_vertex>", "vec4 kI=knInst();vec3 transformed=(knSkin(kI.x)*vec4(knWave(knPoint(),vec3(extra.y>.5?-1.:1.,0.,0.),kI.z),1.)).xyz;");
    };
    knShadow.customProgramCacheKey = () => "crownvale-men-shadow-16";
    return knShadow;
  }

  // The picture's alpha tells the screen pass how much of a pixel is a soldier: 1 for the world, 25 to 32 for a man of army
  // 1 to 8. The spacing survives the smoothing of edges. Nothing is drawn from it but the light (see 05l-land.js).
  var clOutlineCode = `
  float clArmy(float a,out float cover){
    a-=1.;
    cover=a<5.?0.:a<10.?.25:a<16.7?.5:a<23.6?.75:1.;
    return cover>0.?a/cover-23.:0.;
  }`;
  // Smoke, dust and glows draw over soldiers. While the world is drawn they may change colours but never that alpha.
  function clSeal(renderer, on) {
    const gl = renderer.getContext(), state = renderer.state;
    if (!gl.clBlend) {
      const real = gl.clBlend = gl.blendFuncSeparate.bind(gl);
      gl.blendFuncSeparate = (a, b, c, d) => gl.clSealed && a === gl.SRC_ALPHA && c === gl.ONE && (b === gl.ONE || b === gl.ONE_MINUS_SRC_ALPHA) ? real(a, b, gl.ZERO, gl.ONE) : real(a, b, c, d);
    }
    gl.clSealed = on, state.setBlending(5, 100, 204, 205, null, null, null, clTints[0], 0), state.setBlending(0);
  }

  // A chosen man behind a roof or a wall: a calm, dim shape with a soft edge. Drawn after the scenery and before the
  // soldiers, so only scenery can hide him; the brighter of both is kept, so overlapping parts never add up.
  var clGhostPaint = new Qn({
    depthWrite: false, depthFunc: 6, blending: 5, blendEquation: 104, blendSrc: 201, blendDst: 201, uniforms: { knBones, knPivots, knNow, knBolden, knDye: { value: knDyes } },
    vertexShader: `
      #include <common>
      #include <batching_pars_vertex>
      ${knSkinCode}
      varying vec3 vN; flat varying float vArmy;
      void main(){
        vec4 kI=knInst();
        gl_Position=vec4(2.,2.,2.,1.);vN=vec3(0.,0.,1.);vArmy=kI.y;
        #ifdef USE_BATCHING
          if(kI.w>.5){
            #include <batching_vertex>
            mat4 kM=knSkin(kI.x);
            vN=normalize(normalMatrix*(mat3(batchingMatrix)*(mat3(kM)*normal)));
            gl_Position=projectionMatrix*modelViewMatrix*(batchingMatrix*(kM*vec4(knPoint(),1.)));
            gl_Position.z-=.0052*gl_Position.w;
          }
        #endif
      }`,
    fragmentShader: `
      varying vec3 vN; flat varying float vArmy; uniform vec3 knDye[9];
      void main(){
        float edge=pow(1.-abs(normalize(vN).z),2.);
        gl_FragColor=vec4(mix(vec3(.11,.10,.085)+knDye[int(vArmy+.5)]*.35,vec3(.46,.42,.33),edge),1.);
        #include <colorspace_fragment>
      }`,
  });
  var ClGhost = class extends ci {
    constructor(host, paint = clGhostPaint) {
      super(host.geometry, paint), this.host = host, this.isBatchedMesh = true, this.frustumCulled = false, this.renderOrder = 1;
    }
    onBeforeRender(...args) {
      this.host.onBeforeRender(...args);
    }
  };
  for (const key of ["_matricesTexture", "_indirectTexture", "_colorsTexture", "_multiDrawStarts", "_multiDrawCounts", "_multiDrawCount", "_multiDrawInstances", "_multiDrawBytesPerElement"])
    Object.defineProperty(ClGhost.prototype, key, { get() { return this.host[key]; } });
