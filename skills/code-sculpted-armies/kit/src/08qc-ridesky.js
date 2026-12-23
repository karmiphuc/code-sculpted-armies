  // ===== Ride with your men, part 5: the clouds =====
  // Real clouds, walked through ray by ray, but not once a frame: they are painted into a ring around the horizon, a narrow
  // strip at a time, and the whole ring is new again every half second. The sky and the water both look it up.
  // Every map has its own weather.

  // cover: share of the sky. size: width of a mass. deep: how tall it stands. firm: how dense. soft: how gently it begins.
  // long: how far drawn out by the wind. high: thin veil far above. lit, shade: tints of the sunny and the dark side.
  // ember: fire under the smoke.
  var rideWeather = {
    river: { cover: 0.31, size: 1.00, deep: 0.62, firm: 7.0, soft: 0.20, long: 1.0, high: 0.22, lit: [1.10, 1.08, 1.04], shade: [0.86, 0.92, 1.00], ember: 0 },
    woods: { cover: 0.38, size: 1.30, deep: 0.60, firm: 6.0, soft: 0.26, long: 1.3, high: 0.38, lit: [1.08, 1.03, 0.95], shade: [0.88, 0.89, 0.92], ember: 0 },
    ridge: { cover: 0.33, size: 1.15, deep: 0.95, firm: 8.0, soft: 0.18, long: 1.0, high: 0.30, lit: [1.10, 1.09, 1.07], shade: [0.80, 0.88, 0.99], ember: 0 },
    mere: { cover: 0.36, size: 1.45, deep: 0.55, firm: 5.0, soft: 0.30, long: 1.2, high: 0.30, lit: [1.06, 1.06, 1.05], shade: [0.88, 0.94, 0.99], ember: 0 },
    oasis: { cover: 0.05, size: 1.60, deep: 0.25, firm: 3.0, soft: 0.40, long: 2.2, high: 0.75, lit: [1.08, 1.03, 0.94], shade: [0.98, 0.95, 0.90], ember: 0 },
    fjord: { cover: 0.62, size: 1.50, deep: 0.34, firm: 6.0, soft: 0.34, long: 2.4, high: 0.45, lit: [0.92, 0.95, 0.99], shade: [0.74, 0.80, 0.87], ember: 0 },
    bloom: { cover: 0.28, size: 0.72, deep: 0.52, firm: 7.0, soft: 0.20, long: 1.0, high: 0.25, lit: [1.12, 1.08, 1.06], shade: [0.90, 0.92, 1.00], ember: 0 },
    caldera: { cover: 0.60, size: 1.35, deep: 0.85, firm: 8.0, soft: 0.28, long: 1.7, high: 0.30, lit: [0.66, 0.52, 0.42], shade: [0.50, 0.45, 0.46], ember: 1 },
  };
  var rideRing = { wide: 2048, high: 512, strips: 32 };
  function rideCloudMaker(view) {
    const w = rideWeather[view.game.options.map] || rideWeather.river, seed = ji(view.game.options.seed % 99991 + 1213), n = 128, d = new Uint8Array(n * n * 4), white = Float32Array.from({ length: n * n }, seed);
    // Two slices of one block of noise side by side in every dot, so one look gives a value anywhere in the block.
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d[(x + y * n) * 4] = white[x + y * n] * 255, d[(x + y * n) * 4 + 1] = white[(x + 37) % n + (y + 17) % n * n] * 255;
    const grain = new ns(d, n, n, vs, On);
    grain.wrapS = grain.wrapT = Io, grain.minFilter = grain.magFilter = Ji, grain.generateMipmaps = false, grain.needsUpdate = true;
    const ring = () => { const t = new Rn(rideRing.wide, rideRing.high, { type: Ts, depthBuffer: false }); t.texture.wrapS = Io; return t; };
    const uniforms = { ...rideU(), rideBlock: { value: grain }, rideKind: { value: new Oi(w.cover, 1 / w.size, w.deep, w.firm) }, rideMore: { value: new Oi(w.soft, 1 / w.long, w.high, w.ember) }, rideLit: { value: new ie(...w.lit) }, rideShade: { value: new ie(...w.shade) }, rideWhere: { value: new ie(seed() * 90, seed() * 6.28, 0) } };
    const shape = new li();
    shape.setAttribute("position", new qt([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const mesh = new ci(shape, new Qn({ uniforms, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 at;\nvoid main(){at=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: `
      varying vec2 at;
      uniform vec3 rideSun,rideSunTint,rideTop,rideLow,rideGlow,rideLit,rideShade,rideWhere;
      uniform float rideDusk;
      uniform vec4 rideKind,rideMore;
      uniform sampler2D rideBlock;
      float grain(vec3 p){
        vec3 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        vec2 uv=i.xy+vec2(37.,17.)*i.z+f.xy,v=textureLod(rideBlock,(uv+.5)/128.,0.).rg;
        return mix(v.x,v.y,f.z);
      }
      vec2 wind;
      // How much cloud there could be over a place: wide masses and wide clear lanes.
      float mass(vec2 q){
        q=mat2(cos(rideWhere.y),sin(rideWhere.y),-sin(rideWhere.y),cos(rideWhere.y))*q;
        q=q*vec2(rideMore.y,1.)*rideKind.y+rideWhere.x+wind;
        float a=grain(vec3(q*.42,3.1)),b=grain(vec3(q*1.05+7.,11.7)),c=grain(vec3(q*2.3+3.,23.3));
        return a*.52+b*.33+c*.15;
      }
      float thick(vec3 p,float h,bool fine){
        float m=smoothstep(1.-rideKind.x-rideMore.x,1.-rideKind.x+rideMore.x,mass(p.xz)*1.5-.25);
        if(m<=.001)return 0.;
        // Flat below, heaped above; the middle of a mass stands tallest.
        float body=m-h*(1.12-.35*m)-.05;
        vec3 q=p*vec3(rideMore.y,1.25,1.)*rideKind.y*3.3+vec3(wind.x*2.,0.,wind.y*2.)+rideWhere.x;
        float n=grain(q)*.56+grain(q*2.13+5.)*.28;
        if(fine)n+=grain(q*4.4+1.7)*.12+grain(q*9.1+9.)*.05;else n+=.085;
        return clamp((body+(n-.50)*mix(.62,.95,h))*2.2,0.,1.)*smoothstep(0.,.10,h);
      }
      float reach(float up,float h){const float R=46.;return -R*up+sqrt(R*R*up*up+2.*R*h+h*h);}
      void main(){
        float az=at.x*6.2831853,el=at.y*at.y*1.2217;
        vec3 r=vec3(cos(az)*cos(el),sin(el),sin(az)*cos(el));
        wind=rideWhere.z*vec2(.0052,.0031);
        float deep=rideKind.z,from=reach(r.y,1.),to=reach(r.y,1.+deep),walk=min(to-from,3.2);
        const int steps=30;
        float seedling=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float left=1.,lit=0.,sum=0.,away=0.;
        float s=max(dot(r,rideSun),0.),bright=.64+.50*pow(s,6.);
        for(int i=0;i<steps;i++){
          float t=from+walk*(float(i)+seedling)/float(steps);
          vec3 p=r*t;
          float h=(sqrt(dot(p.xz,p.xz)+(p.y+46.)*(p.y+46.))-47.)/deep;
          if(h<0.||h>1.)continue;
          float d=thick(p,h,true);
          if(d<.004)continue;
          float shade=0.;
          for(int j=1;j<=4;j++){
            float k=float(j)*float(j)*.028;
            vec3 q=p+rideSun*k;
            shade+=thick(q,h+rideSun.y*k/deep,j<2)*(float(j)*2.-1.)*.028;
          }
          float sunny=exp(-shade*rideKind.w*1.5)*.82+exp(-shade*rideKind.w*.32)*.18;
          sunny*=1.-.55*exp(-d*7.); // thin edges give less light back, except against the sun
          float block=exp(-d*rideKind.w*walk/float(steps)*2.6),part=left*(1.-block);
          // Even the dark side is not one tone: light comes in from below and through the thinner parts.
          float soft_=grain(p*vec3(rideMore.y,1.,1.)*rideKind.y*2.1+rideWhere.x*2.+vec3(wind.x*2.,0.,wind.y*2.));
          lit+=part*(sunny*bright+.16*h+.34*(soft_-.32));sum+=part;away+=part*t;left*=block;
          if(left<.015){left=0.;break;}
        }
        float body=1.-left;
        vec4 c=vec4(0.);
        // Lit and dark side take the colours of the hour.
        vec3 dark=mix(rideTop*.42+rideLow*.44,rideGlow*.30+rideTop*.40,rideDusk)*rideShade,light=mix(vec3(1.),rideSunTint*.86+rideGlow*.16,rideDusk*.92)*rideLit;
        if(sum>1e-4){
          float l=clamp(lit/sum,0.,1.35);
          vec3 cloud=mix(dark,light,smoothstep(.04,.92,l))+rideSunTint*.34*pow(s,14.)*(1.-smoothstep(.25,.95,body))*rideLit;
          // Fire under the smoke of the mountain.
          cloud+=rideMore.w*vec3(.95,.25,.05)*(.05+.20*rideDusk)*smoothstep(.30,.02,el)*smoothstep(.2,.9,body);
          float air=1.-exp(-.030*pow(max(away/sum-1.2,0.),1.25));
          vec3 low=mix(rideLow,mix(rideLow*vec3(.74,.72,.86),rideGlow,.45),rideDusk*.85);
          cloud=mix(cloud,low,clamp(air,0.,.92));
          c=vec4(cloud*body,body);
        }
        // A thin veil, very high, drawn out by the wind. It hides little and lifts the blue.
        float far=reach(r.y,3.4);
        vec2 q=mat2(.83,.56,-.56,.83)*(r.xz*far)*vec2(.34,.95)*.55+rideWhere.x*1.7+wind*.6;
        float veil=grain(vec3(q,1.7))*.5+grain(vec3(q*2.2+3.,9.7))*.27+grain(vec3(q*4.7+1.,17.7))*.15+grain(vec3(q*9.7+1.,5.7))*.08;
        veil=smoothstep(.40,.78,veil)*rideMore.z*.62*exp(-far*.022);
        c+=(1.-c.a)*vec4(mix(rideLow,light,.62)*veil,veil);
        // Overhead the ring is pulled together into a point, and nothing may be seen of that.
        c*=1.-smoothstep(.62,.95,at.y);
        c*=smoothstep(.0,.055,at.y);
        gl_FragColor=c;
      }` }));
    mesh.frustumCulled = false;
    const maker = { mesh, uniforms, grain, front: ring(), back: ring(), at: 0, time: null, sun: new ie(), eye: new ha(), warm: 1 };
    rideU().rideCloudMap.value = maker.front.texture;
    return maker;
  }
  // A few strips a frame. When the ring is whole it takes the place of the old one.
  function rideSkyStep(view, maker, strips) {
    const gl = view.gl, u = maker.uniforms, was = gl.getRenderTarget(), reset = gl.info.autoReset, auto = gl.autoClear, { wide, high, strips: all } = rideRing, one = wide / all;
    // A leap of the clock (a loaded game, a long pause) wants a new ring at once.
    if (maker.at === 0) {
      maker.sun.copy(rideU().rideSun.value), u.rideWhere.value.z = maker.time = view.time;
    } else if (Math.abs(view.time - maker.time) > 6 || maker.sun.dot(rideU().rideSun.value) < 0.9995) maker.at = 0, maker.warm = 1, u.rideWhere.value.z = maker.time = view.time, maker.sun.copy(rideU().rideSun.value);
    const n = Math.min(all - maker.at, maker.warm ? Math.max(strips, 8) : strips);
    try {
      gl.info.autoReset = false, gl.autoClear = false;
      maker.back.scissorTest = true, maker.back.scissor.set(maker.at * one, 0, n * one, high);
      gl.setRenderTarget(maker.back), gl.render(maker.mesh, maker.eye);
    } finally { gl.autoClear = auto, gl.info.autoReset = reset, gl.setRenderTarget(was); }
    if ((maker.at += n) >= all) maker.at = 0, maker.warm = 0, [maker.front, maker.back] = [maker.back, maker.front], rideU().rideCloudMap.value = maker.front.texture, maker.whole = true;
    return maker.whole;
  }
  function rideCloudsGone(maker) {
    maker.front.dispose(), maker.back.dispose(), maker.grain.dispose(), maker.mesh.geometry.dispose(), maker.mesh.material.dispose();
  }
