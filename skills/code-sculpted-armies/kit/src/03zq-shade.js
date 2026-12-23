  // ===== Men behind roofs and trees, and the light on a picked man =====
  // This sits on top of the soldiers' own paint (03z-clarity.js) and works with either kind of soldier: it only needs his army
  // and whether he is picked.
  // A hidden man is one flat, muted shape in the dye of his army with a single thin edge. The soldiers' silhouette pass writes a
  // number into the picture's alpha and leaves the colour alone; the screen pass lays the shape over the finished roof. So parts
  // of one man never add up, nothing of his inside is seen, and blue stays blue on an orange roof.
  // The number: 400 for a hidden man, 8 more for the player's own, 16 for a picked man, and the army 1 to 8.
  var qtShade = { tint: { value: Array.from({ length: 9 }, () => new ie()) }, pix: typeof clPixelNow === "undefined" ? { value: 1 } : clPixelNow, direct: { value: 0 }, warm: { value: new Pt() }, dyes: null };
  {
    const P = clGhostPaint, old = P.vertexShader;
    // vArmy: army 1 to 8, plus a quarter for a picked man; below a half nobody.
    P.vertexShader = /knInst/.test(old) ? old.replace("if(kI.w>.5)", "if(kI.y>.5&&kI.w>-.5)").replace("vArmy=kI.y;", "vArmy=kI.y+.25*step(.5,kI.w);") :
      old.replace("varying vec4 vTeam; varying vec3 vN;", "flat varying float vArmy;").replace("vTeam=vec4(0.);vN=vec3(0.,0.,1.);", "vArmy=0.;").replace("vTeam=getBatchingColor(getIndirectIndex(gl_DrawID));", "vArmy=getBatchingColor(getIndirectIndex(gl_DrawID)).a;").replace(/vN=normalMatrix[^;]*;/, "");
    P.uniforms = { ...P.uniforms, qtTint: qtShade.tint, qtDirect: qtShade.direct };
    P.fragmentShader = `
      flat varying float vArmy; uniform vec3 qtTint[9]; uniform float qtDirect;
      void main(){
        if(vArmy<.5)discard;
        float army=floor(vArmy+.1),pick=step(.15,vArmy-army),own=1.-step(1.5,army);
        if(qtDirect<.5){gl_FragColor=vec4(0.,0.,0.,400.+army+8.*max(own,pick*2.));return;}
        // Laid straight on the finished picture: a deeper, purer dye and a thicker coat, or blue on a warm roof turns to grey.
        vec3 dye=qtTint[int(army)];dye=max(dye-.45*min(dye.r,min(dye.g,dye.b)),0.)*1.15;
        gl_FragColor=vec4(mix(dye,vec3(.50,.40,.22),.16*pick),mix(mix(.78,.66,own),.84,pick));
        #include <colorspace_fragment>
      }`;
    P.stencilRef = 1, P.stencilFunc = 517, P.stencilZPass = 7681; // each pixel takes one coat, whatever lies behind it
  }
  clOutlineCode = clOutlineCode.replace("a-=1.;", "a=a>40.?0.:a-1.;"); // those numbers name no soldier in the open
  // Performance mode has no screen pass: there the shape is laid down at once, one coat for each pixel.
  function qtShadeFrame(view) {
    const direct = view.pipeline.mode === "direct", P = clGhostPaint, span = view.view.span, n = qtV.picked.size;
    qtShade.direct.value = direct ? 1 : 0, qtShade.pix.value = Math.max(1, Math.round(view.gl.getPixelRatio()));
    P.blending = 5, P.blendEquation = 100, P.blendSrc = direct ? 204 : 200, P.blendDst = direct ? 205 : 201, P.blendEquationAlpha = 104, P.blendSrcAlpha = P.blendDstAlpha = 201, P.stencilWrite = direct;
    if (qtShade.dyes !== clTints) {
      qtShade.dyes = clTints; // every army equally strong, whatever its dye
      clTints.forEach((c, i) => { const g = c.r * 0.3 + c.g * 0.55 + c.b * 0.15, k = 0.19 / Math.max(0.05, c.r, c.g, c.b); qtShade.tint.value[i].set((c.r * 0.93 + g * 0.07) * k + 0.004, (c.g * 0.93 + g * 0.07) * k + 0.004, (c.b * 0.93 + g * 0.07) * k + 0.004); });
    }
    // Small men need the plainer light, and in a large company it does the work of the lines on the ground.
    const far = Ie((span - 13) / 27, 0, 1), many = Ie((n - 30) / 40, 0, 1);
    qtShade.warm.value.set(0.05 + 0.2 * far + 0.04 * many, 0.42 + 0.44 * Math.min(1, far * 1.6) + 0.12 * many);
  }
  var qtShadeCode = `
  uniform vec3 qtTint[9];
  uniform vec2 qtWarm;
  uniform int qtPix;
  bool qtChosen(float a){
    float cover,army=clArmy(a,cover);
    return cover>0.&&abs(fract(army)-.125)<.045;
  }
  vec3 qtShadeOver(vec3 c,float a){
    if(a<5.)return c;
    ivec2 at=ivec2(gl_FragCoord.xy),far=textureSize(image,0)-1;
    if(a<40.){
      // Low light along the head and shoulders of a picked man, where he stands clear of what is behind him.
      if(!qtChosen(a))return c;
      float rim=0.;
      for(int i=0;i<3;i++){
        ivec2 o=(i==0?ivec2(0,1):i==1?ivec2(1,0):ivec2(-1,0))*qtPix;
        if(!qtChosen(texelFetch(image,clamp(at+o,ivec2(0),far),0).a))rim+=i==0?1.:.6;
      }
      return mix(c,vec3(1.,.74,.32)*(.62+.45*dot(c,vec3(.3,.55,.15))+.2*qtWarm.y),min(rim,1.)*qtWarm.y);
    }
    float code=a>399.5?a:0.,open=0.;
    for(int i=0;i<4;i++){
      ivec2 o=(i<2?ivec2(1,0):ivec2(0,1))*(i%2==0?qtPix:-qtPix);
      float n=texelFetch(image,clamp(at+o,ivec2(0),far),0).a;
      if(n>399.5)code=max(code,n);else if(n<20.)open+=1.;
    }
    if(code<399.5)return c;
    float k=floor(code-400.+.5),rank=floor((k-1.)/8.),army=k-8.*rank,cover=clamp(a/code,0.,1.),edge=min(1.,open*.6);
    vec3 dye=qtTint[int(clamp(army+.5,1.,8.))];
    // Dark behind a pale wall, a little lighter behind a dark one, so the shape stands out from both.
    float lum=dot(c,vec3(.3,.55,.15)),lift=1.-smoothstep(.015,.10,lum);
    vec3 body=dye*(1.+1.1*lift),line=dye*2.6+vec3(.03,.031,.033)*(1.+lift);
    float fill=rank>1.5?.62:rank>.5?.46:.62;
    if(rank>1.5)line=mix(line,vec3(.56,.49,.34),.62);
    c=mix(sqrt(max(c,0.)),sqrt(body),fill*cover);c*=c; // mixed as the eye sees it, so pale stone does not wash the dye out
    return mix(c,line,edge*cover*(rank>1.5?.85:rank>.5?.42:.55));
  }`;
  // The light on a picked man himself, stronger from far out, where the line round his feet is lost.
  {
    const before = Y4.onBeforeCompile, key = Y4.customProgramCacheKey();
    Y4.onBeforeCompile = (s) => {
      before(s), s.uniforms.qtWarm = qtShade.warm;
      const picked = /vKi/.test(s.fragmentShader) ? "vKi.w>.5" : "vTeam.a>.5&&fract(vTeam.a)>.15";
      // The new soldiers bring a warm light of their own: one is enough.
      s.fragmentShader = "uniform vec2 qtWarm;\n" + s.fragmentShader.replace(/if\(vKi\.w>\.5\)outgoingLight\+=[^;]*;/, "").replace("#include <opaque_fragment>", `
        if(${picked}){
          outgoingLight+=(outgoingLight*.75+.05)*vec3(1.,.80,.46)*(qtWarm.x+.3*pow(1.-saturate(dot(normal,normalize(geometryViewDir))),1.8)*smoothstep(-.6,.5,normal.y));
        }
        #include <opaque_fragment>`).replace("24.+floor(vTeam.a+.5)", "24.+floor(vTeam.a+.5)+.125*step(.15,fract(vTeam.a))").replace("24.+floor(vKi.y+.5)", "24.+floor(vKi.y+.5)+.125*step(.5,vKi.w)"); // the screen pass finds him by that eighth
    };
    Y4.customProgramCacheKey = () => key + "-warm";
  }
  // Performance mode draws the outline as a dark shell: a picked man's is lit.
  if (typeof clShellPaint !== "undefined") clShellPaint.fragmentShader = clShellPaint.fragmentShader.replace("#include <colorspace_fragment>", "if(fract(vTeam.a)>.15)gl_FragColor.rgb=vec3(.52,.38,.16);\n        #include <colorspace_fragment>");
