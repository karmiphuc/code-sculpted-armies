  // ===== Ride with your men, part 1: the country as a man on the ground sees it =====
  // Sky, clouds, far hills, haze, mist over unknown land, near grass, close ground, water that mirrors the sky.
  // Nothing here exists until the first ride of a match (see 08r-ride.js), and nothing here is drawn when nobody rides.

  // top, low: the sky overhead and at its edge. hill: the farthest ridge. haze: how much each tile of air hides.
  // high: how far the country beyond the border climbs. wood: how much of it is forest. lawn: grass cover, length, dryness.
  var rideLooks = {
    river: { top: 0x3a76ba, low: 0xc3d8e4, hill: 0x55727e, haze: 0.0040, high: 13, wood: 0.62, far: 70, lawn: [1.0, 1.0, 0.0] },
    woods: { top: 0x4a7cb4, low: 0xd8d8cc, hill: 0x6e7068, haze: 0.0046, high: 15, wood: 0.80, far: 80, lawn: [0.8, 0.85, 0.5] },
    ridge: { top: 0x356fb6, low: 0xccdbe6, hill: 0x5c7389, haze: 0.0036, high: 34, wood: 0.45, far: 42, lawn: [0.8, 0.8, 0.15] },
    mere: { top: 0x3876bc, low: 0xc4dce4, hill: 0x4c717a, haze: 0.0044, high: 11, wood: 0.66, far: 70, lawn: [1.0, 1.1, 0.0] },
    oasis: { top: 0x3c84c2, low: 0xe6d8b8, hill: 0xb08d68, haze: 0.0046, high: 12, wood: 0.05, far: 45, lawn: [0.16, 0.9, 1.0] },
    fjord: { top: 0x5d8dbb, low: 0xdbe5ec, hill: 0x8298ab, haze: 0.0050, high: 40, wood: 0.50, far: 45, lawn: [0.13, 0.8, 0.8] },
    bloom: { top: 0x4688cc, low: 0xd9e0e8, hill: 0x64798a, haze: 0.0040, high: 13, wood: 0.70, far: 60, lawn: [1.0, 1.0, 0.0] },
    caldera: { top: 0x4c566c, low: 0xb89c86, hill: 0x4e4644, haze: 0.0064, high: 30, wood: 0.22, far: 42, lawn: [0.35, 0.8, 0.8] },
  };

  // Everything the ride's shaders share. One object, so one write a frame serves them all.
  function rideU() {
    return rideU.all ??= {
      rideEye: { value: new ie() }, rideAhead: { value: new ie() }, rideRight: { value: new ie() }, rideUp: { value: new ie() },
      rideLens: { value: new Oi(0.12, 500, 0.5, 1.7) }, // near, far, tangent of half the view, width over height
      rideSun: { value: new ie(0, 1, 0) }, rideSunTint: { value: new et() }, rideTop: { value: new et() }, rideLow: { value: new et() }, rideHill: { value: new et() }, rideGlow: { value: new et(0xf0a468) },
      rideK: { value: 0 }, rideDusk: { value: 0 }, rideDawn: { value: 0 }, rideHaze: { value: 0.004 }, rideHigh: { value: 1 }, ridePixel: { value: 0.001 }, rideClock: { value: 0 },
      rideNoise: { value: m0 }, rideSoil: { value: null }, rideLawn: { value: null }, rideRise: { value: null }, rideLand: { value: new Pt(128, 128) }, rideCentre: { value: new Pt() }, rideReach: { value: 15 },
      rideDry: { value: new ie(1, 1, 0) }, ridePath: { value: new et() }, rideTurfA: { value: new et() }, rideTurfB: { value: new et() }, rideWay: { value: new ie() },
      rideCloudMap: { value: null },
      rideMen: { value: Array.from({ length: 16 }, () => new Oi(1, 0, 0, 0)) }, rideHero: { value: new Oi() }, rideFine: { value: new Oi() }, rideLeaves: { value: Array.from({ length: 12 }, () => new Oi()) }, rideLeafCount: { value: 0 }, // who stands near the lens: x, z, reach, how much of him shows
    };
  }
  var rideNames = `
    uniform vec3 rideEye,rideAhead,rideRight,rideUp,rideSun,rideSunTint,rideTop,rideLow,rideHill,rideGlow;
    uniform vec4 rideLens;
    uniform float rideK,rideDusk,rideDawn,rideHaze,rideHigh,ridePixel,rideClock;
    uniform sampler2D rideNoise;
    uniform vec2 rideLand;
    // Window depth to distance along the way the camera looks.
    float rideDepth(float d){return 2.*rideLens.x*rideLens.y/(rideLens.y+rideLens.x-(2.*d-1.)*(rideLens.y-rideLens.x));}`;

  // Where on the ring a direction lies: round the compass, and up by the root of the height, so the horizon is sharpest.
  var rideCloudCode = `
    uniform sampler2D rideCloudMap;
    vec4 rideClouds(vec3 r){
      if(r.y<=0.)return vec4(0.);
      return textureLod(rideCloudMap,vec2(atan(r.z,r.x)*.15915494,sqrt(min(1.,asin(min(r.y,1.))*.81851))),0.);
    }`;

  // The sky: colour by height, a warm side at the ends of the day, the clouds of 08qc-ridesky.js, and three ridges of far
  // hills. Looking down it answers with the colour of the haze.
  var rideSkyCode = `
    vec3 rideHeaven(vec3 r){
      float up=max(r.y,0.),s=max(dot(r,rideSun),0.);
      float side=dot(normalize(r.xz+vec2(1e-5)),normalize(rideSun.xz))*.5+.5;
      vec3 low=mix(rideLow,mix(rideLow*vec3(.74,.72,.86),rideGlow,side*side*(3.-2.*side)),rideDusk*.85);
      vec3 c=mix(low,mix(rideTop,rideTop*vec3(.62,.60,.80),rideDusk),1.-exp(-up*mix(3.6,2.7,rideDusk)));
      c+=rideSunTint*(.045*pow(s,4.)+.07*pow(s,28.)+.22*pow(s,420.))*mix(1.,1.6,rideDusk);
      return c;
    }
    vec3 rideAir(vec3 r){return rideHeaven(normalize(vec3(r.x,.035,r.z)));}
    float rideRidge(float turn,float a,float b,float row){
      return smoothstep(.24,.76,textureLod(rideNoise,vec2(turn*a,row),1.).b*.62+textureLod(rideNoise,vec2(turn*b,row+.31),0.).b*.26+textureLod(rideNoise,vec2(turn*b*3.,row+.57),0.).b*.12);
    }
    ${rideCloudCode}
    vec3 rideSky(vec3 r){
      vec3 c=rideHeaven(r),low=rideAir(r);
      float s=max(dot(r,rideSun),0.);
      vec4 cloud=rideClouds(r);
      c+=rideSunTint*9.*smoothstep(.99990,.99997,s)*(1.-min(1.,cloud.a*1.3))*step(0.,r.y);
      c=c*(1.-cloud.a)+cloud.rgb;
      // Far hills. A whole number of repeats around the circle, so there is no seam.
      float turn=atan(r.z,r.x)*.1591549;
      float one=.030+.205*rideHigh*rideRidge(turn,2.,7.,.13),two=.022+.135*rideHigh*rideRidge(turn,3.,11.,.47),three=.012+.070*rideHigh*rideRidge(turn,5.,17.,.79);
      float e=ridePixel*1.2;
      vec3 far_=mix(rideHill,low,.84),mid=mix(rideHill*.90,low,.74),near_=mix(rideHill*.76,low,.60);
      c=mix(c,far_,smoothstep(one+e,one-e,r.y));
      c=mix(c,mid,smoothstep(two+e,two-e,r.y));
      c=mix(c,near_,smoothstep(three+e,three-e,r.y));
      return mix(c,low,smoothstep(.012,-.02,r.y));
    }`;

  // The last pass of a ride: the same light, shade and calm ground as the play view, then air instead of a chart.
  function ridePass() {
    return `
    varying vec2 uvScreen;
    uniform sampler2D image,depthField,weather;
    #ifdef SHADE
      uniform highp sampler2DShadow sunDepth;
    #endif
    uniform mat4 shadow,toClip;
    uniform vec3 light,fireA,fireB;
    uniform vec2 texel;
    uniform float clock;
    uniform vec4 lnFires[8];
    uniform int lnFireCount;
    ${rideNames}
    ${lnCommon()}
    ${rideSkyCode}
    vec3 rideAt(vec2 uv){
      vec2 n=uv*2.-1.;
      return (rideAhead+rideRight*n.x*rideLens.z*rideLens.w+rideUp*n.y*rideLens.z)*rideDepth(texture2D(depthField,uv).r);
    }
    float sunlit(vec3 p){
      #ifdef SHADE
        vec3 s=(shadow*vec4(p,1.)).xyz;
        if(s.x<.005||s.y<.005||s.x>.995||s.y>.995||s.z>1.)return 1.;
        return texture(sunDepth,s);
      #else
        return 1.;
      #endif
    }
    // Soft contact shade where things meet.
    float cavity(vec3 q,vec3 ray,float z){
      vec3 a=rideAt(uvScreen+vec2(texel.x,0.))-q,b=q-rideAt(uvScreen-vec2(texel.x,0.));
      vec3 e=rideAt(uvScreen+vec2(0.,texel.y))-q,f=q-rideAt(uvScreen-vec2(0.,texel.y));
      vec3 n=normalize(cross(dot(a,a)<dot(b,b)?a:b,dot(e,e)<dot(f,f)?e:f));
      if(dot(n,ray)>0.)n=-n;
      float reach=mix(.34,1.1,smoothstep(3.,30.,z)),wide=clamp(reach/(z*rideLens.z*2.),texel.y*3.,.11),sum=0.;
      float turn=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      #ifdef HIGH
        const int count=20;
      #else
        const int count=12;
      #endif
      for(int i=0;i<count;i++){
        float k=float(i)*2.399963+turn;
        vec2 o=vec2(cos(k),sin(k))*sqrt((float(i)+.6)/float(count))*wide;
        o.x/=rideLens.w;
        vec3 v=rideAt(uvScreen+o)-q;
        float l=dot(v,v);
        sum+=max(0.,dot(v,n)-.010-z*.0016)*inversesqrt(l+1e-4)*(1.-smoothstep(.1,1.7,l/(reach*reach)));
      }
      return 1.-min(.62,sum/float(count)*1.75);
    }
    vec4 veilAt(vec2 xz){
      vec4 v=textureLod(lnVeil,xz/vec2(textureSize(lnVeil,0)),0.);
      return vec4(mix(v.ba,v.rg,lnMix),0.,0.);
    }
    void main(){
      vec2 ndc=uvScreen*2.-1.;
      vec3 ray=rideAhead+rideRight*ndc.x*rideLens.z*rideLens.w+rideUp*ndc.y*rideLens.z;
      float len=length(ray),d=texture2D(depthField,uvScreen).r,z=rideDepth(d);
      vec3 r=ray/len,p=rideEye+ray*z,chart=vec3(0.);
      vec4 s=texture2D(image,uvScreen);
      vec3 c=s.rgb;
      float cover=clamp((s.a-1.)/22.,0.,1.),dist=z*len,grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      bool open_=d>.999995;
      vec2 sight=vec2(1.);
      if(!open_){
        sight=lnSight(p.xz,weather);
        // Water mirrors what stands beyond it, and the sky.
        if(s.a<.8&&abs(p.y+.08)<.02+dist*.0004){
          vec4 w1=texture2D(weather,p.xz*vec2(.063,.118)+clock*vec2(-.012,.005)),w2=texture2D(weather,p.xz*vec2(.31,.43)+clock*vec2(.021,-.013)),w3=texture2D(weather,p.zx*1.13+clock*vec2(-.03,.02));
          float calm=1.-smoothstep(4.,70.,dist);
          vec3 n=normalize(vec3((w1.r-.5)*.16+(w2.r-.5)*.16*calm+(w3.r-.5)*.10*calm*calm,1.,(w1.g-.5)*.16+(w2.g-.5)*.16*calm+(w3.g-.5)*.10*calm*calm));
          float face=max(0.,dot(-r,n)),fresnel=.03+.90*pow(1.-face,4.2);
          vec3 back=reflect(r,n);back.y=abs(back.y)+.002;
          vec3 mirror=rideSky(normalize(back));
          float step_=.10+dist*.010,far_=step_*(.4+.6*grain);
          for(int i=0;i<18;i++){
            vec3 q=p+back*far_;
            vec4 h=toClip*vec4(q,1.);
            if(h.w<=0.)break;
            vec2 uv=h.xy/h.w*.5+.5;
            if(uv.x<=0.||uv.x>=1.||uv.y>=1.||uv.y<=0.)break;
            float gap=h.w-rideDepth(texture2D(depthField,uv).r);
            if(gap>0.&&gap<step_*2.2+.25){
              float edge=min(min(uv.x,1.-uv.x)*9.,(1.-uv.y)*9.);
              mirror=mix(mirror,min(texture2D(image,uv).rgb,vec3(1.4))*vec3(.80,.90,.96),clamp(edge,0.,1.));
              break;
            }
            step_*=1.24;far_+=step_;
          }
          c=mix(c,mirror,fresnel);
        }
        #ifdef CAVITY
          c*=mix(1.,cavity(ray*z,r,z),1.-smoothstep(45.,80.,z));
        #endif
        vec2 above=p.xz*.013+clock*vec2(-.0029,.0018);
        float cloud=smoothstep(.36,.72,textureLod(weather,above,2.6).b);
        c*=mix(vec3(1.05,1.025,.985),vec3(.74,.83,.95),cloud*(1.-.6*cover));
        if(fireA.y>0.){
          vec3 a=p-fireA,b=p-fireB;
          float r2=min(dot(a,a),dot(b,b)),ember=.96+.062*sin(clock*9.+p.x*1.1)+.047*sin(clock*17.);
          c+=ember*(vec3(1.,.31,.056)*max(0.,1./(.33+r2)-.113)*(.028+2.8*c)+vec3(1.,.59,.21)*exp2(-11.*r2)*(.025+6.*c.r));
        }
        for(int i=0;i<lnFireCount;i++){
          vec3 v=p-lnFires[i].xyz;
          float r2=dot(v,v)+.5,flick=.86+.10*sin(clock*11.+float(i)*2.1)+.06*sin(clock*23.+float(i));
          c+=flick*lnFires[i].w*max(0.,1./r2-.012)*vec3(1.,.36,.075)*(.05+1.6*c);
        }
        c=mix(lnCalm(c,1.-.45*smoothstep(.5,1.6,p.y)),c*vec3(1.05,1.04,1.02),cover);
      }
      // On the way down and up the picture melts between the chart and the open country.
      if(rideK<.999){
        vec2 seen=open_?vec2(0.):sight;
        vec2 flat_=open_?p.xz:p.xz-r.xz*(p.y/r.y);
        if(!open_&&p.y>.3)seen.y=max(seen.y,lnSight(flat_,weather).y);
        chart=lnShoulder(mix(lnVeiled(open_?vec3(0.):c,seen,flat_,0.,weather),c,cover));
      }
      if(rideK>.001){
        if(open_)c=rideSky(r);
        vec3 low=rideAir(r);
        float run=open_?400.:dist,past=open_?0.:1.-sight.x;
        // Land seen once and not now: paler and quieter, so nobody takes it for news.
        c=mix(c,mix(vec3(dot(c,vec3(.24,.62,.14))),low,.26),past*.34*(1.-cover)*(.55+.45*smoothstep(6.,40.,run)));
        // Air. Thicker near the ground at first light.
        float thick=rideHaze*(1.+.8*rideDusk)*run*(r.y>.004?(1.-exp(-run*r.y*.05))/(run*r.y*.05):1.);
        vec2 over=open_?vec2(0.):abs(p.xz-rideLand*.5)-rideLand*.5;
        float past_=max(0.,max(over.x,over.y));
        thick+=.0085*min(past_,70.);
        // The open country fades into the nearest of the painted hills, not into white, or it would stand before them as a pale line.
        vec3 far_=mix(low,mix(rideHill*.76,low,.60),.9*smoothstep(10.,55.,past_));
        if(!open_)c=mix(far_,c,exp(-thick*rideK));
        // Mist lies over land nobody has walked: heaps and hollows with a lit and a dark side, torn to shreds over the last
        // tiles of the land one knows. It is walked through in small steps, so nothing behind it shows.
        const float roof=5.2;
        // Sky and far land are walked equally far, or a pale strip would stand where one turns into the other.
        float end=min(run,170.),from=0.;
        if(r.y>.0005)end=min(end,max(0.,(roof-rideEye.y)/r.y));
        if(r.y<-.0005){end=min(end,(rideEye.y+.1)/-r.y);from=max(0.,(rideEye.y-roof)/-r.y);}
        from=min(end,from);
        #ifdef HIGH
          const int steps=28;
        #else
          const int steps=18;
        #endif
        // Long strides first, to find where the unknown begins. The small steps start there.
        float stride=(end-from)/9.;
        if(stride>1.5)for(int i=0;i<9;i++){
          vec2 q=rideEye.xz+r.xz*(from+stride);
          if(textureLod(lnVeil,q/vec2(textureSize(lnVeil,0)),0.).a<.97||textureLod(lnVeil,q/vec2(textureSize(lnVeil,0)),0.).g<.97)break;
          from+=stride;
        }
        from=min(from,end);
        float mist=0.,lit_=0.,sum_=1e-4,walk=min(end-from,58.+stride),here=from,first=walk/float(steps)*.36;
        vec2 sun_=normalize(rideSun.xz)*1.5;
        for(int i=0;i<steps;i++){
          if(mist>4.5)break;
          float part=first*(1.+3.56*float(i)/float(steps));
          float at_=here;here+=part;at_+=part*grain;
          if(at_>end)break;
          vec3 q=rideEye+r*at_;
          vec2 drift_=clock*vec2(.0021,-.0013);
          vec4 n=textureLod(weather,q.xz*.019+drift_,2.),m=textureLod(weather,q.xz*.083-drift_*2.+q.y*.02,1.);
          float heap=n.b*.72+m.b*.28,behind=textureLod(weather,(q.xz+sun_)*.019+drift_,2.).b*.72+textureLod(weather,(q.xz+sun_)*.083-drift_*2.+q.y*.02,1.).b*.28;
          float hid=1.-smoothstep(.16,.80,veilAt(q.xz+(n.rg-.5)*7.+(m.rg-.5)*3.).g);
          // Shreds that have blown over into known land.
          hid=max(hid,smoothstep(.44,.66,m.b)*.42*(1.-smoothstep(.16,.80,veilAt(q.xz+(n.gr-.5)*19.).g)));
          float top=.5+roof*1.05*smoothstep(.26,.74,heap),high=smoothstep(top,top*.45,q.y);
          float lump=hid*part*.30*high;
          float side_=clamp(.50+(heap-behind)*4.2+(q.y/roof-.35)*.45,0.,1.);
          float seen_=lump*exp(-mist*.9);
          lit_+=seen_*side_;sum_+=seen_;
          mist+=lump;
        }
        // Ground mist at first light, over the whole country.
        if(rideDawn>0.)for(int i=0;i<5;i++){
          float t=(float(i)+grain)/5.,far_=min(end,60.)*t*t;
          vec3 q=rideEye+r*far_;
          mist+=rideDawn*min(end,60.)*2.*t*.2*.0075*exp(-max(q.y,0.)*.85)*(.35+1.5*smoothstep(.38,.72,textureLod(weather,q.xz*.019+clock*vec2(.0021,-.0013),2.).b));
        }
        float hidden=1.-exp(-mist);
        // Thick mist is a wall: a last tenth of the far horizon showing through it would be a ruled line.
        hidden+=(1.-hidden)*smoothstep(.55,.95,hidden);
        // Whatever stands on unknown ground is gone, however thin the mist in front of it is.
        // The hills past the border are made up and tell nobody anything, so they may rise out of it.
        // What shows through the mist there is the sky at the horizon, so no line runs where the ground ends.
        float gone_=open_?0.:(1.-smoothstep(.10,.62,sight.y))*(1.-smoothstep(1.,9.,past_));
        if(gone_>0.)c=mix(c,rideSky(normalize(vec3(r.x,max(r.y,.012),r.z))),gone_*rideK);
        float side=mix(.5,lit_/sum_,smoothstep(0.,.05,sum_));
        vec3 bank=mix(low*mix(vec3(.60,.68,.80),vec3(.62,.60,.74),rideDusk),low*1.02+rideSunTint*.075,smoothstep(.12,.88,side));
        bank=mix(bank,mix(low,mix(rideHill*.76,low,.60),.45*smoothstep(40.,120.,run)),.60*(1.-exp(-min(run,end)*.012)));
        c=mix(c,bank,hidden*rideK);
        // Sunbeams, cut by whatever stands in them.
        float beam=min(open_?26.:dist,26.),lit=0.;
        #ifdef HIGH
          const int slices=12;
        #else
          const int slices=7;
        #endif
        for(int i=0;i<slices;i++)lit+=sunlit(rideEye+r*beam*(float(i)+grain)/float(slices));
        float toward=max(dot(r,rideSun),0.);
        c+=rideSunTint*rideK*(lit/float(slices))*beam*(.00035+.0021*pow(toward,5.))*(1.+2.2*rideDusk+1.5*rideDawn);
        float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.05);
        c*=1.-.16*dot(ndc*vec2(.62,.70),ndc*vec2(.62,.70))*rideK;
        c=lnShoulder(max(c,vec3(0.)));
      }
      c=mix(chart,c,smoothstep(0.,1.,rideK));
      gl_FragColor=vec4(c+(grain-.5)/255.,1.);
      #include <colorspace_fragment>
    }`;
  }

  // ----- Ground, water and trees seen from close by: twins of the land's own paints, worn only during a ride -----
  function rideDress(paint, land, key, change) {
    const twin = land.tint(paint), dye = twin.onBeforeCompile;
    twin.onBeforeCompile = (s, r) => { dye.call(twin, s, r), Object.assign(s.uniforms, rideU()), change(s); };
    twin.customProgramCacheKey = () => "crownvale-ride-" + key;
    return twin;
  }
  // The turf from close by: clods, grit, small light and shade. The meadow and the slopes past the border share it.
  var rideNearTurf = `
        float rideClose=1.-smoothstep(4.,26.,distance(vec3(mapXZ.x,0.,mapXZ.y),rideEye));
        if(rideClose>0.){
          vec4 ra=texture2D(meadow,mapXZ*1.13+fine.ba*.05),rb=texture2D(fieldTexture,mapXZ*2.3+ra.ba*.06),rc=texture2D(meadow,mapXZ.yx*3.9);
          slope+=((ra.rg-.5)*.95+(rb.rg-.5)*.60+(rc.rg-.5)*.45)*rideClose*mix(1.,.45,snow);
          soil*=1.+rideClose*((ra.a-.47)*.62+(rb.a-.5)*.42+(rc.b-.45)*.30)*mix(1.,.35,snow);
          float grit=smoothstep(.70,.86,rb.b*.55+rc.a*.5)*(1.-sod);
          soil=mix(soil,soil*1.35+.02,grit*rideClose*.6);
        }`;
  function rideGround(land) {
    const old = land.ground.material, paint = new Ms({ map: old.map });
    paint.defines = { ...old.defines };
    return rideDress(paint, land, "ground" + (old.defines.SAND ? "-sand" : ""), (s) => {
      s.fragmentShader = "uniform vec3 rideEye; uniform vec2 rideLand;\n" + s.fragmentShader.replace("#include <map_fragment>", `
        // The painted map has sixteen dots a tile. From close by its edges are torn by noise instead of blurred.
        vec2 rideTear=(texture2D(fieldTexture,mapXZ*.37).rg-.5)*.30+(texture2D(fieldTexture,mapXZ*1.9).rg-.5)*.14;
        diffuseColor*=texture2D(map,vMapUv+rideTear*vec2(1.,-1.)/rideLand);`).replace("diffuseColor.rgb=max(soil,vec3(0.));", `
        ${rideNearTurf}
        diffuseColor.rgb=max(soil,vec3(0.));`);
    });
  }
  function rideWater(land) {
    const old = land.surface.material;
    return new Qn({ lights: true, uniforms: Object.assign(old.uniforms, rideU()), vertexShader: old.vertexShader, fragmentShader: "uniform sampler2D rideSoil; uniform vec2 rideLand;\n" + old.fragmentShader
      .replace("vec3 eye=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);", "vec3 eye=normalize(cameraPosition-vec3(world.x,-.08,world.y));")
      .replace("vec3 c=mix(bed,sky,fresnel)", "vec3 c=mix(bed,sky,fresnel*.08)")
      .replace("foam*.80);", "foam*.42);")
      // The painted land ends in steps of half a tile. The water's own edge is smooth, so the wet bank is drawn on this side of it.
      .replace("gl_FragColor=vec4(c,", `
        float rideWet=depth+(chop.a-.5)*.10+(longWave.b-.5)*.14,rideBank=smoothstep(.17,.07,rideWet);
        vec3 rideMud=texture2D(rideSoil,vec2(world.x,rideLand.y-world.y)/rideLand).rgb;
        rideMud*=(.62+.55*texture2D(ripples,world*1.3).a+.35*(texture2D(ripples,world*.31).b-.5))*mix(1.,.56,smoothstep(-.35,.12,rideWet));
        rideMud*=vec3(.42,.47,.58)+sunTint*.92*sun*max(sunDir.y,0.);
        c=mix(c,rideMud,rideBank);
        gl_FragColor=vec4(c,rideBank>.5?1.:`) });
  }
  // The slopes beyond the border. The painted ground runs on over the line, mirrored, and gives way to the colours of the
  // open country bit by bit, so no edge shows where the map ends.
  function rideSlope(land) {
    const paint = new Ms({ vertexColors: true, side: pn });
    paint.defines = { TERRAIN: 1 };
    return rideDress(paint, land, "slope", (s) => {
      s.fragmentShader = "uniform vec3 rideEye; uniform vec2 rideLand; uniform sampler2D rideSoil;\n" + s.fragmentShader.replace("#include <color_fragment>", `
        vec2 rideM=1.-abs(1.-abs(mapXZ/rideLand)),rideTear=(texture2D(fieldTexture,mapXZ*.37).rg-.5)*.30+(texture2D(fieldTexture,mapXZ*1.9).rg-.5)*.14;
        float rideOut=max(max(-mapXZ.x,mapXZ.x-rideLand.x),max(-mapXZ.y,mapXZ.y-rideLand.y));
        float rideMix=smoothstep(.8,7.,rideOut+(texture2D(fieldTexture,mapXZ*.047).b-.5)*9.+(texture2D(fieldTexture,mapXZ*.31).a-.5)*2.)*smoothstep(0.,1.6,rideOut);
        diffuseColor.rgb*=mix(texture2D(rideSoil,vec2(rideM.x,1.-rideM.y)+rideTear*vec2(1.,-1.)/rideLand).rgb,vColor.rgb,rideMix);`)
        .replace("diffuseColor.rgb=max(soil,vec3(0.));", `
        ${rideNearTurf}
        diffuseColor.rgb=max(soil,vec3(0.));`);
    });
  }
  // Crowns from below: broken light, ragged edges, leaves that get finer the closer one stands.
  // Cliffs and loose rock. The pattern lies on the side each face shows, so no wall of rock is drawn out into streaks, and the
  // layers of the stone lie flat, broken by cracks.
  function rideRock(land) {
    const old = land.foundations.material;
    return rideDress(new Ms({ vertexColors: true, side: old.side }), land, "rock", (s) => {
      s.fragmentShader = "uniform vec3 rideEye; uniform float rideK;\n" + s.fragmentShader.replace("#include <normal_fragment_maps>", `
        vec3 rideAt=vec3(mapXZ.x,elevation,mapXZ.y),rideF=abs(cross(dFdx(rideAt),dFdy(rideAt)));
        vec2 rideUv=rideF.y>max(rideF.x,rideF.z)*1.15?mapXZ:rideF.x>rideF.z?vec2(mapXZ.y,elevation):vec2(mapXZ.x,elevation);
        float rideUp_=rideF.y/max(1e-9,length(rideF)),rideNear=1.-smoothstep(8.,45.,distance(rideAt,rideEye));
        vec4 k1=texture2D(meadow,rideUv*.29+.1),k2=texture2D(meadow,rideUv.yx*.93+k1.rg*.10),k3=texture2D(fieldTexture,rideUv*2.3+k1.ba*.1),k4=texture2D(fieldTexture,rideUv*vec2(.075,.21)+.3);
        // Layers wander a little; cracks run between them.
        float rideLay=elevation*2.1+(k4.b-.5)*3.2+(k1.b-.5)*.9,rideStep=abs(fract(rideLay)-.5)*2.;
        float rideCrack=(1.-smoothstep(.0,.16+.8*fwidth(rideLay),rideStep))*(1.-smoothstep(.55,.9,rideUp_))*smoothstep(.34,.52,k4.a*.6+k1.a*.4);
        normal=normalize(normal+(viewMatrix*vec4((k1.r-.5)*1.1+(k2.r-.5)*.8+(k3.r-.5)*.35*rideNear,(k1.g-.5)*.9+(k2.g-.5)*.7,(k1.g-.5)*1.1+(k2.b-.5)*.8+(k3.g-.5)*.35*rideNear,0.)).xyz*rideK);
        #include <normal_fragment_maps>`)
        .replace("vec2 rockUV=mapXZ+elevation*vec2(.48,.61);", "vec2 rockUV=mix(mapXZ+elevation*vec2(.48,.61),rideUv,step(.5,rideK));")
        .replace("float strata=dot(mapXZ,vec2(7.,-8.))+elevation*46.+fleck.b*17.+grit.a*3.;", "float strata=0.;")
        .replace("-seam*.17,mineral);", `-seam*.17,mineral);
          outgoingLight*=mix(1.,(.86+.28*k2.a+.18*(k3.a-.5)*rideNear)*(.70+.60*smoothstep(.25,.75,k4.b))*(1.-.55*rideCrack)*(.90+.20*smoothstep(.45,.55,fract(rideLay*.5+.25))),mineral*rideK);`);
    });
  }
  function rideWood(land) {
    return rideDress(new Ms({ vertexColors: true, side: pn }), land, "wood", (s) => {
      rideMelt(s);
      s.fragmentShader = "uniform vec3 rideEye,rideWay,rideSun,rideSunTint; uniform float rideK;\n" + s.fragmentShader
        // Ore and boulders: the grain on the side that shows, layers that lie flat.
        .replace("vec2 rockUV=mapXZ+elevation*vec2(.48,.61);", "vec3 rideG=vec3(mapXZ.x,elevation,mapXZ.y),rideH=abs(cross(dFdx(rideG),dFdy(rideG)));vec2 rockUV=rideH.y>max(rideH.x,rideH.z)?mapXZ:rideH.x>rideH.z?vec2(mapXZ.y,elevation):vec2(mapXZ.x,elevation);")
        .replace("float strata=dot(mapXZ,vec2(7.,-8.))+elevation*46.+fleck.b*17.+grit.a*3.;", "float strata=elevation*13.+fleck.b*21.+grit.a*5.;")
        .replace("#include <normal_fragment_maps>", `
        vec3 rideAt=vec3(mapXZ.x,elevation,mapXZ.y),rideTo=rideWay-rideEye;
        float rideBy=distance(rideAt,rideEye),rideNear=(1.-smoothstep(24.,80.,rideBy))*rideK,rideLum=dot(vColor.rgb,vec3(.3,.6,.1));
        bool rideBark=vColor.r>vColor.g*1.12&&rideLum<.15;
        float rideLeaf=.5;
        if(rideNear>.01&&!rideBark){
          // The side the leaf faces picks the plane the pattern lies on, so it is never drawn out into streaks.
          vec3 flat_=abs(cross(dFdx(rideAt),dFdy(rideAt)));
          vec2 rideUv=flat_.y>max(flat_.x,flat_.z)?mapXZ:flat_.x>flat_.z?vec2(mapXZ.y,elevation*1.2):vec2(mapXZ.x,elevation*1.2);
          float rideFine=1.-smoothstep(3.,16.,rideBy);
          vec4 l1=texture2D(fieldTexture,rideUv*.21),l2=texture2D(fieldTexture,rideUv.yx*.53+.3),l3=texture2D(meadow,rideUv*1.7+l2.rg*.1),l4=texture2D(meadow,rideUv.yx*4.3+l3.rg*.1);
          rideLeaf=smoothstep(.22,.78,mix(l1.a*.6+l2.a*.4,l1.a*.22+l2.a*.22+l3.a*.30+l4.a*.26,rideFine));
          float face=abs(dot(normal,normalize(vViewPosition)));
          if(rideLeaf<(.62-.80*smoothstep(.0,.60,face))*rideNear)discard;
          normal=normalize(normal+(viewMatrix*vec4((l1.r-.5)*1.5+(l2.r-.5)*1.1+(l3.r-.5)*1.3*rideFine,(l2.b-.5)*.6,(l1.g-.5)*1.5+(l2.g-.5)*1.1+(l4.g-.5)*1.3*rideFine,0.)).xyz*rideNear*.75);
          diffuseColor.rgb*=mix(1.,.60+.80*rideLeaf,rideNear);
          float through=pow(max(0.,dot(normalize(rideAt-rideEye),rideSun)),2.);
          diffuseColor.rgb*=1.+through*.7*rideNear*smoothstep(.35,.7,rideLeaf);
        }
        #ifndef USE_INSTANCING
          // Trees past the border are one piece: there the part in the way goes.
          if(rideK>.5){
            float along=clamp(dot(rideAt-rideEye,rideTo)/dot(rideTo,rideTo),0.,.86);
            if(min(distance(rideAt,rideEye+rideTo*along)-.10*along,rideBy)<.55+.5*${rideGrain})discard;
          }
        #endif
        #include <normal_fragment_maps>`);
    });
  }

  // ----- Grass near the camera: real blades, twelve thousand tufts that follow the rider -----
  function rideLawnMap(view, tex) {
    const g = view.game, W = roadW, H = g.height, d = tex.image.data;
    for (let i = 0; i < d.length; i++) d[i] = g.grid[i] || g.nav.occ[i]?.type === "building" || g.nav.occ[i]?.type === "lot" ? 0 : 255;
    for (const s of g.sites || []) { // the trodden court of a town
      const r = Math.ceil(s.size / 2 + 1);
      for (let z = Math.max(0, Math.floor(s.z - r)); z < Math.min(H, s.z + r); z++) for (let x = Math.max(0, Math.floor(s.x - r)); x < Math.min(W, s.x + r); x++) d[x + z * W] = Math.min(d[x + z * W], 60);
    }
    tex.needsUpdate = true;
  }
  function rideGrass(view, look) {
    const reach = 15, step = 0.245, n = Math.floor(2 * reach / step), blades = 7, shape = [], seedling = [], index = [];
    // One tuft: seven blades of three triangles. x runs across the blade, y along it, z is the blade's number.
    for (let b = 0; b < blades; b++) {
      const k = shape.length / 3;
      for (const [x, y] of [[-1, 0], [1, 0], [-0.72, 0.5], [0.72, 0.5], [0, 1]]) shape.push(x, y, b), seedling.push(0, 1, 0);
      index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3, k + 2, k + 3, k + 4);
    }
    const geometry = new li(), r = ji(4021), spot = new Float32Array(n * n * 4);
    for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k += 4) spot[k] = (i + r()) * step, spot[k + 1] = (j + r()) * step, spot[k + 2] = r(), spot[k + 3] = r();
    geometry.setAttribute("position", new qt(shape, 3)), geometry.setAttribute("normal", new qt(seedling, 3)), geometry.setIndex(index);
    geometry.setAttribute("spot", new Cl(spot, 4)), geometry.isInstancedBufferGeometry = true, geometry.instanceCount = n * n;
    const paint = new Ms({ side: pn }), u = rideU(), bloom = Wl[view.game.options.map][5].slice(0, 3);
    paint.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u, lnU(), { rideBloom: { value: bloom.map((c) => new et(c)) } });
      s.vertexShader = `attribute vec4 spot;
        uniform sampler2D rideSoil,rideLawn,lnScar,rideNoise,rideRise; uniform vec2 rideLand,rideCentre; uniform float rideReach,ridePixel,lnTime,rideK;
        uniform vec3 rideDry,ridePath,rideTurfA,rideTurfB,rideBloom[3],rideEye; varying vec3 rideTone; varying vec2 rideBlade;
        float rideDot(float n){return fract(sin(n*12.9898)*43758.5453);}
        ` + s.vertexShader.replace("#include <begin_vertex>", `
          // The field is a tile that repeats. Every tuft stands on the copy nearest to the rider.
          float wide=2.*rideReach;
          vec2 at=spot.xy+wide*floor((rideCentre-spot.xy)/wide+.5);
          vec2 uv=at/rideLand;
          float edge=length(at-rideCentre)/rideReach,seed=spot.z,kind=spot.w,no=position.z;
          float out_=max(max(-at.x,at.x-rideLand.x),max(-at.y,at.y-rideLand.y));
          vec2 back=1.-abs(1.-abs(uv));
          vec3 soil=textureLod(rideSoil,vec2(back.x,1.-back.y),1.).rgb;
          vec4 far_=textureLod(rideRise,(at+24.)/(rideLand+48.),0.);
          vec3 scar=textureLod(lnScar,uv,0.).rgb;
          vec4 wave=textureLod(rideNoise,at*.043,1.),broad=textureLod(rideNoise,at*.0117+.37,0.);
          vec3 line=rideTurfB-rideTurfA;
          float along=clamp(dot(soil-rideTurfA,line)/dot(line,line),0.,1.);
          float off=distance(soil,rideTurfA+line*along),way=distance(soil,ridePath);
          float grow=smoothstep(-.02,.055,way-off*1.25)*(out_>0.?smoothstep(.55,.95,far_.g):smoothstep(.45,.95,textureLod(rideLawn,uv,0.).r));
          grow*=1.-.93*smoothstep(.10,.45,scar.g+scar.r*1.4+scar.b*2.);
          if(out_>0.){
            // Past the border it goes on, thinner by and by, in the colours of the country there.
            grow=mix(grow,smoothstep(.55,.95,far_.g),smoothstep(0.,5.,out_))*(1.-smoothstep(7.,21.,out_+(wave.b-.5)*22.));
            soil=mix(soil,mix(rideTurfA*.86,rideTurfB*.90,far_.b),smoothstep(.8,7.,out_));
          }
          float patchy=smoothstep(.30,.62,wave.b*.62+broad.b*.46);
          float lush=grow*mix(.40,1.,patchy);
          // Fewer tufts where the cover is thin, shorter ones at the rim of the field.
          float stand=step(rideDot(seed*71.+3.),rideDry.x*(.35+.65*lush))*smoothstep(1.,.72,edge)*smoothstep(.02,.2,grow);
          bool flower=kind>.968&&rideDry.z<.6,bud=flower&&no>2.5&&no<5.5;
          float stem=bud?no-3.:no,up=bud?1.:position.y;
          float turn=seed*6.2832+stem*2.399963,lean=(flower?.10:.16)+(flower?.28:.55)*rideDot(seed*13.+stem),tall=(.085+.135*rideDot(seed*37.+stem*1.7))*(.55+.75*patchy)*rideDry.y*lush*stand;
          if(flower)tall*=no>5.5?1.:1.25;
          vec2 away=vec2(cos(turn),sin(turn));
          vec2 foot=at+away*.075*rideDot(seed*5.+stem*3.1);
          float gap=distance(vec3(foot.x,.1+far_.r*4.*step(0.,out_),foot.y),rideEye);
          float thin=max(.0062+.0035*rideDot(no+seed*9.),gap*ridePixel*.62);
          float wind=(.5+.5*sin(lnTime*.55-foot.x*.085+foot.y*.05))*(.5+.5*sin(lnTime*2.3+foot.x*.8+foot.y*.55+seed*3.))+.22*sin(lnTime*5.1+seed*40.);
          float bend=up*up;
          float lift=out_>-1.?textureLod(rideRise,(foot+24.)/(rideLand+48.),0.).r*4.:0.;
          vec3 transformed=vec3(foot.x,0.,foot.y);
          transformed.xz+=away*bend*tall*(lean+.0)+vec2(.86,.30)*bend*tall*wind*.62;
          transformed.xz+=vec2(-away.y,away.x)*position.x*thin*(bud?0.:flower&&no<3.?.6:1.);
          transformed.y=up*tall*(1.-.22*lean)-.004;
          if(bud){
            vec2 side=normalize(vec2(rideEye.z-foot.y,foot.x-rideEye.x)+1e-4);
            float size=(.011+.007*rideDot(seed*3.+no))*smoothstep(.02,.08,tall);
            transformed.xz+=side*position.x*size;transformed.y+=(position.y-.35)*size*2.2;
          }
          transformed.y=transformed.y*smoothstep(.30,.75,gap)+lift;
          if(tall<.012)transformed=vec3(0.,-9.,0.);
          float fresh=rideDot(seed*17.+no*.3);
          rideTone=soil*mix(vec3(.50,.56,.42),mix(vec3(1.32,1.30,.92),vec3(1.62,1.46,.80),fresh*fresh),position.y);
          rideTone=mix(rideTone,vec3(dot(soil,vec3(.33)))*vec3(1.75,1.45,.86)*(.45+.75*position.y),rideDry.z*.75);
          if(bud)rideTone=rideBloom[int(kind*997.)%3]*mix(.6,.95,position.y);
          rideBlade=vec2(position.y,gap);
          #ifdef USE_SHADOWMAP
          #endif`);
      s.fragmentShader = `varying vec3 rideTone; varying vec2 rideBlade; uniform vec3 rideSun,rideSunTint;
        ` + s.fragmentShader.replace("#include <color_fragment>", "diffuseColor.rgb=rideTone;").replace("#include <normal_fragment_maps>", `
          // Blades take the light of the meadow, not of their own thin faces.
          normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz+normal*.18);`).replace("#include <opaque_fragment>", `
          float rideThrough=pow(max(0.,dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(rideSun,0.)).xyz))),3.);
          outgoingLight+=rideTone*rideSunTint*rideThrough*rideBlade.x*.55*clamp(dot(outgoingLight,vec3(1.))*2.,0.,1.);
          #include <opaque_fragment>`);
    };
    paint.customProgramCacheKey = () => "crownvale-ride-grass";
    const mesh = new ci(geometry, paint);
    mesh.frustumCulled = false, mesh.receiveShadow = true, mesh.matrixAutoUpdate = false;
    u.rideReach.value = reach, u.rideDry.value.set(...look.lawn);
    return mesh;
  }

  // ----- The country beyond the border: slopes, then hills, with woods on them. Made up, and the same for everyone. -----
  function rideCountry(view, look, wood) {
    const g = view.game, W = roadW, H = g.height, map = g.options.map, land = view.land, noise = Z3(g.options.seed % 9973 + 77), [dark, light] = Wl[map], group = new zn();
    const depth = map === "river" ? (x, z) => Math.abs(z - Hn(x, H)) - 1.62 : land.surface ? Y3(g.grid, 1) : null;
    const wet = (x, z) => depth ? 1 - cs(Ie(depth(Ie(x, 0.5, W - 0.5), Ie(z, 0.5, H - 0.5)) + 0.1, 0, 1)) : 0, near = (x, z) => 1.07 + _n(x, z) * 0.73 + _n(2.1 * x, 2.1 * z) * 0.29;
    const rough = (x, z) => 0.55 * noise(x * 0.013 + 9, z * 0.013 + 4) + 0.3 * noise(x * 0.034, z * 0.034) + 0.15 * noise(x * 0.09, z * 0.09);
    const past = (x, z) => Math.max(-x, x - W, -z, z - H);
    const high = (x, z, d) => {
      const far = Ie((d - 15) / 150, 0, 1), rise = far * far * (3 - 2 * far), w = wet(x, z) * (1 - Ie((d - 40) / 60, 0, 1));
      // The first steps climb gently; from there on it is the slope the map has always had, with the trees that stand on it.
      const p = past(x, z), first = d < 16 ? Math.min(1, Math.max(0, p) * 0.18) * cs(Ie(p / 2.6, 0, 1)) : 1;
      return (near(x, z) * first * (1 - Ie((d - 20) / 30, 0, 1)) + 0.08 * (d < 16 && p < 1 ? Math.max(0, p) : 1) + 1.1 * Ie((d - 18) / 30, 0, 1) + look.high * (0.35 * rise + 1.9 * rise * Math.max(0, rough(x, z) - 0.32) ** 1.25) * 1.5) * (1 - w) - 0.08 * w;
    };
    // Rings of points around the rectangle of the map, fanned at the corners.
    const ring = [], step = 5, sides = [[0, 0, 1, 0, 0, -1, W], [W, 0, 0, 1, 1, 0, H], [W, H, -1, 0, 0, 1, W], [0, H, 0, -1, -1, 0, H]];
    for (const [x, z, dx, dz, nx, nz, long] of sides) {
      const n = Math.ceil(long / step);
      for (let i = 0; i < n; i++) ring.push([x + dx * long * i / n, z + dz * long * i / n, nx, nz]);
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); ring.push([x + dx * long, z + dz * long, nx * c + dx * s, nz * c + dz * s]); }
    }
    const paint = rideSlope(land);
    const rows = [13.6, 16, 18, 21, 25, 30, 36, 43, 51, 60, 70, 82, 96, 112, 130, 150, 172, 198, 228, 262, 300], xyz = [], rgb = [], index = [], n = ring.length, tone = new et(), a = new et().setRGB(...dark.map((c) => c / 255 * 0.86), Sn), b = new et().setRGB(...light.map((c) => c / 255 * 0.9), Sn), deep = bn(0x2f5f73), rock = bn(Wl[map][3]), leaf = bn(Wl[map][6][0]).multiplyScalar(0.42);
    const shade = (x, z, y, d) => {
      const q = rough(x * 1.7 + 40, z * 1.7);
      tone.copy(a).lerp(b, Ie(q * 1.5 - 0.25, 0, 1)).multiplyScalar(0.86 + 0.28 * noise(x * 0.2, z * 0.2));
      // Under far woods the hill itself is dark, so their crowns stand on something.
      d > 25 && look.wood > 0.1 && tone.lerp(leaf, 0.62 * Ie((0.34 + 0.5 * look.wood - noise(x * 0.05 + 3, z * 0.05 + 8)) * 4, 0, 1) * Ie((d - 25) / 25, 0, 1));
      look.high > 25 && tone.lerp(rock, Ie((y - 12) / 16, 0, 0.8)), tone.lerp(deep, wet(x, z) * (1 - Ie((d - 40) / 60, 0, 1)));
      return [tone.r, tone.g, tone.b];
    };
    for (const [k, d] of rows.entries()) for (const [px, pz, nx, nz] of ring) {
      const x = px + nx * d, z = pz + nz * d, y = high(x, z, d) - (k ? 0 : 0.9);
      xyz.push(x, y, z), rgb.push(...shade(x, z, y, d));
    }
    // The first sixteen tiles in fine steps, from the very edge of the map.
    const verge = (() => {
      const line = [], steps = [0, 0.35, 0.8, 1.4, 2.1, 3, 4, 5.2, 6.5, 8, 9.6, 11.3, 13, 14.6, 16.4], p = [], c = [], ix = [];
      for (const [x, z, dx, dz, nx, nz, long] of sides) {
        const n = Math.ceil(long / 1.1);
        for (let i = 0; i < n; i++) line.push([x + dx * long * i / n, z + dz * long * i / n, nx, nz]);
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI / 2, u = Math.cos(a), v = Math.sin(a); line.push([x + dx * long, z + dz * long, nx * u + dx * v, nz * u + dz * v]); }
      }
      const m = line.length;
      for (const d of steps) for (const [px, pz, nx, nz] of line) { const x = px + nx * d, z = pz + nz * d, y = high(x, z, Math.min(d, 15.9)); p.push(x, y, z), c.push(...shade(x, z, y, d)); }
      for (let k = 0; k + 1 < steps.length; k++) for (let i = 0; i < m; i++) { const a = k * m + i, b = k * m + (i + 1) % m; ix.push(a, b, a + m, b, b + m, a + m); }
      const shape = new li();
      shape.setAttribute("position", new qt(p, 3)), shape.setAttribute("color", new qt(c, 3)), shape.setIndex(ix), shape.computeVertexNormals();
      // At the edge the slope takes the light of the flat meadow it grows out of.
      const N = shape.attributes.normal;
      for (let k = 0; k < steps.length; k++) for (let i = 0; i < m; i++) { const q = k * m + i, f = cs(Ie(steps[k] / 4, 0, 1)), y = N.getY(q); xn.set(N.getX(q) * f, y + (1 - y) * (1 - f), N.getZ(q) * f).normalize(), N.setXYZ(q, xn.x, xn.y, xn.z); }
      const mesh = new ci(shape, paint);
      return mesh.frustumCulled = false, mesh.receiveShadow = true, mesh;
    })();
    // The same heights as a small picture, for the grass; and as a question, for the camera.
    const RW = W + 48, RH = H + 48, rise = new Uint8Array(RW * RH * 4);
    for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) {
      const x = i + 0.5 - 24, z = j + 0.5 - 24, k = (i + j * RW) * 4, d = past(x, z);
      d > -2 && (rise[k] = Ie(high(x, z, Math.min(15.9, Math.max(0, d))) / 4, 0, 1) * 255), rise[k + 1] = 255 * (1 - wet(x, z)), rise[k + 2] = 255 * Ie(rough(x * 1.7 + 40, z * 1.7) * 1.5 - 0.25, 0, 1), rise[k + 3] = 255;
    }
    const riseMap = new ns(rise, RW, RH, vs, On);
    riseMap.minFilter = riseMap.magFilter = Ji, riseMap.generateMipmaps = false, riseMap.needsUpdate = true, rideU().rideRise.value = riseMap;
    for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) { const p = k * n + i, q = k * n + (i + 1) % n; index.push(p, q, p + n, q, q + n, p + n); }
    const geometry = new li();
    geometry.setAttribute("position", new qt(xyz, 3)), geometry.setAttribute("color", new qt(rgb, 3)), geometry.setIndex(index), geometry.computeVertexNormals();
    const slopes = new ci(geometry, paint);
    slopes.frustumCulled = false, group.add(slopes);
    // Woods. Whole crowns close to the border, clumps further out.
    const kinds = land.groups.filter((o) => o.items[0]?.node.kind === "wood" && o.clump), r = ji(g.options.seed + 5150), near_ = kinds.map(() => []), far_ = kinds.map(() => []);
    if (kinds.length) {
      const total = Math.round((W + H) * 2 * 6.4 * look.wood);
      for (let i = 0, tries = 0; i < total && tries < total * 5; tries++) {
        const [px, pz, nx, nz] = ring[Math.floor(r() * n)], d = 15 + (look.far || 105) * r() ** 1.5, side = (r() - 0.5) * 6, x = px + nx * d - nz * side, z = pz + nz * d + nx * side;
        if (Math.max(-x, x - W, -z, z - H) < 14.5 || wet(x, z) * (d < 70 ? 1 : 0) > 0.05 || noise(x * 0.05 + 3, z * 0.05 + 8) > 0.30 + 0.5 * look.wood) continue;
        const k = Math.floor(r() * kinds.length), s = (0.85 + 0.75 * r()) * (d > 45 ? 1.25 : 1);
        gn.makeRotationY(r() * ks), gn.scale(xn.set(s * (d > 45 ? 1.2 : 1), s, s * (d > 45 ? 1.2 : 1))), gn.setPosition(x, high(x, z, d) - (d > 45 ? 0.55 * s : 0.15), z), (d < 30 ? near_ : far_)[k].push(gn.clone()), i++;
      }
      for (const [k, o] of kinds.entries()) for (const [list, shape, dye] of [[near_[k], o.meshes[land.woods ? 1 : 0].geometry, wood], [far_[k], land.woods ? o.meshes[1].geometry : o.clump.geometry, wood]]) {
        if (!list.length) continue;
        const m = new Ki(shape, dye, list.length);
        // The leafy trees of 04g-woods.js know by this small number that they stand past the border.
        list.forEach((q, i) => { land.woods && (q.elements[4] = 3e-4), m.setMatrixAt(i, q); }), m.frustumCulled = false, group.add(m);
      }
    }
    // Bushes and stones across the line, thick here and thin there.
    const low = kinds.map(() => []), stones = [], stone = bn(Wl[map][3]);
    for (let i = 0; i < (W + H) * 2.6; i++) {
      const [px, pz, nx, nz] = ring[Math.floor(r() * n)], d = -0.25 + 10 * r() ** 1.6, side = (r() - 0.5) * 5, x = px + nx * d - nz * side, z = pz + nz * d + nx * side, p = past(x, z);
      if (p < -0.3 || wet(x, z) > 0.05 || noise(x * 0.11 + 30, z * 0.11) < 0.50) continue;
      if (r() < 0.62 && kinds.length && look.wood > 0.1) {
        const s = 0.26 + 0.26 * r();
        gn.makeRotationY(r() * ks), gn.scale(xn.set(s * 1.15, s, s * 1.15)), gn.setPosition(x, high(x, z, Math.max(0, p)) - s * 1.15, z), low[Math.floor(r() * kinds.length)].push(gn.clone());
      } else stones.push([x, high(x, z, Math.max(0, p)), z, 0.07 + 0.24 * r() ** 2.4]);
    }
    for (const [k, o] of kinds.entries()) if (low[k].length) {
      const m = new Ki(o.meshes[0].geometry, wood, low[k].length);
      low[k].forEach((q, i) => m.setMatrixAt(i, q)), m.castShadow = m.receiveShadow = true, m.frustumCulled = false, group.add(m);
    }
    if (stones.length) {
      const ball = new Jr(1, 1).attributes.position, p = [], c = [];
      for (const [x, y, z, s] of stones) {
        const turn = r() * ks, cut = r() * 40, flat = 0.55 + 0.3 * r(), wide = 0.8 + 0.6 * r(), t = 0.75 + 0.4 * r();
        for (let i = 0; i < ball.count; i++) {
          const bx = ball.getX(i), by = ball.getY(i), bz = ball.getZ(i), q = s * (0.78 + 0.42 * noise(bx * 1.3 + cut, by * 1.3 + bz * 1.7 + cut)), ux = bx * q * wide, uz = bz * q;
          p.push(x + ux * Math.cos(turn) + uz * Math.sin(turn), y + by * q * flat + s * 0.12, z + uz * Math.cos(turn) - ux * Math.sin(turn));
          const g = t * (0.8 + 0.25 * by); c.push(stone.r * g, stone.g * g, stone.b * g);
        }
      }
      const shape = new li();
      shape.setAttribute("position", new qt(p, 3)), shape.setAttribute("color", new qt(c, 3)), shape.computeVertexNormals();
      const m = new ci(shape, rideDress(new Ms({ vertexColors: true }), land, "stone", () => {}));
      m.castShadow = m.receiveShadow = true, m.frustumCulled = false, group.add(m);
    }
    return { group, verge, riseMap, rise: (x, z) => high(x, z, Math.max(0, past(x, z))), crag: map === "ridge" ? Y3(g.grid, 3) : null };
  }

  // Smoke, fire and dust: drawn over the finished picture, so they learn the lens, the haze and the mist by themselves.
  function rideSmoke(air) {
    const old = air.paint;
    return new Qn({ uniforms: Object.assign(old.uniforms, rideU()), transparent: true, depthWrite: false, depthTest: true, blending: 5, blendEquation: 100, blendSrc: 201, blendDst: 205,
      // Dust lies low and rolls: seen from beside it is a long flat bank about the feet, not a ball.
      vertexShader: old.vertexShader.replace("void main(){", "varying vec3 rideWhere; uniform float rideK;\nvoid main(){rideWhere=lnA.xyz;")
        .replace("if(kind==2.)q.y=q.y*1.75+size*.5;", "if(kind==2.)q.y=q.y*1.75+size*.5;\n          if(kind==1.){q*=mix(vec2(1.),vec2(1.35,.72),rideK);p.y=mix(p.y,p.y*.55+size*.10,rideK);}\n          if(kind==2.){q*=mix(1.,.62+.66*fract(seed*7.3),rideK);p.y+=rideK*size*(fract(seed*3.7)-.62)*.55;}"),
      fragmentShader: old.fragmentShader.replace("void main(){", `varying vec3 rideWhere;\n${rideNames}\n${rideSkyCode}\nvoid main(){`)
        .replace("(texture2D(depthField,uv).r-gl_FragCoord.z)*range", "(rideDepth(texture2D(depthField,uv).r)-rideDepth(gl_FragCoord.z))")
        // The colour of the earth it comes from, with less of the sun's yellow in it.
        .replace("if(kind==1.)c*=1.22;", "if(kind==1.){c*=1.22;c=mix(c,mix(vec3(dot(c,vec3(.30,.55,.15))),c,.42)*vec3(.80,.78,.76),rideK);a*=mix(1.,1.45,rideK);}")
        // Flames have no foot and no rim from close by: many thin tongues, one before the other.
        .replace("smoothstep(0.,.05,q.y)", "smoothstep(0.,mix(.05,.34,rideK),q.y)").replace("a=smoothstep(.03,.20,heat)", "a=mix(smoothstep(.03,.20,heat),smoothstep(.0,.62,heat)*.80,rideK)")
        .replace("gl_FragColor*=dim;", `gl_FragColor*=dim;
          float rideGap=rideDepth(gl_FragCoord.z);
          gl_FragColor*=kind==3.?smoothstep(.15,.5,rideGap):smoothstep(.5,2.6,rideGap);
          vec3 rideTo=normalize(rideWhere-rideEye);
          gl_FragColor.rgb=mix(rideAir(rideTo)*gl_FragColor.a,gl_FragColor.rgb,exp(-rideHaze*(1.+.8*rideDusk)*rideGap*rideK));`) });
  }
