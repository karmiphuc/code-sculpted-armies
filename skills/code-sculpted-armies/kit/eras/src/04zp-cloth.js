  // ===== Eras: field cloth. Camouflage, webbing and suede as materials of their own =====
  // The pattern is computed for every pixel, in centimetres of cloth, so its edges stay sharp however near one looks and it costs no triangle.
  // It lies in the texture coordinates of each sheet: sleeve, pouch and flap are cut from different places of the bolt, as in real kit.
  // MultiCam: the seven colours and the order of the layers as published (see docs/RESEARCH-MODERN.md).
  var rfGrit = { value: [0.43, 0.31, 0.15] }; // what the wind blows over a road: the colour of the land (linear)
  Object.assign(knMat, { tar: 15, camo: 24, gear: 25, suede: 26, tape: 27, knit: 28, soil: 29, paint: 30, wall: 31 });
  knTable[15] = [0, 9, 0.98, 0, 0, 0.02, 0.20], knTable[24] = [0, 13, 0.90, 0, 0.55, 0.06, 0.32], knTable[25] = [0, 8, 0.78, 0, 0.85, 0.03, 0.26], knTable[26] = [1, 9, 0.97, 0, 0.45, 0.20, 0.32], knTable[27] = [0, 21, 0.46, 0, 0.14, 0.02, 0.24], knTable[28] = [0, 9, 0.95, 0, 0.12, 0.14, 0.36], knTable[31] = [1, 40, 0.96, 0, 0.30, 0.02, 0.30], knTable[30] = [0, 30, 0.80, 0, 0.30, 0.03, 0.10], knTable[29] = [1, 26, 0.98, 0, 1.1, 0.02, 0.22];
  // Which pattern an army wears: 0 MultiCam, 1 the digital flora of the east, 2 arid, 3 snow, 4 plain green, 5 old woodland
  var rfLand = ""; // the land the scene lies on ("oasis", "caldera", "fjord"): bare earth takes its colour, in "fjord" snow lies on everything
  var rsSoilPaint, rsSoiled = false; // is there bare earth in the scene at all
  // The kit lifts whatever of a man comes under the grass (2.5 cm). In a land with a trench one may stand lower: how low, in cm
  var rfDepth = { value: -2.5 }, rfDeepText = (s) => { const a = "max(0.,-2.5-dot("; if (s.vertexShader.split(a).length !== 2) throw Error("the skin of the men has changed: the ground"); s.uniforms.rfDepth = rfDepth, s.vertexShader = "uniform float rfDepth;\n" + s.vertexShader.replace(a, "max(0.,rfDepth-dot("); };
  var rfNearNow = { value: 0 }; // 1 in the near scenes of this layer (rfGrounded): the men and towns of the kit keep their light
  var rsField = { value: [0, 0, 1, 0, 1, 0, 1, 0, 1] };
  // A colour from 0x1000000 up means camouflage: the last two digits are its strength in hundredths. So the paint pots below can hold cloth as well as colours
  var rsCam = (tint = 100) => 0x1000000 + tint, rsWeb = (hex) => 0x2000000 + hex, rsIsCam = (hex) => typeof hex === "number" && hex >= 0x1000000 && hex < 0x2000000;
  {
    const use = KnPen.prototype.use;
    KnPen.prototype.use = function (mat, hex, dye = 0) {
      if (typeof hex === "number" && hex >= 0x1000000) return hex < 0x2000000 ? use.call(this, mat === "bone" ? "gear" === mat ? 25 : 24 : 24, [1, 1, 1].map(() => (hex & 255) / 100), 0) : use.call(this, "gear", hex - 0x2000000, dye);
      if (mat === "soil") rsSoiled = true; if (mat === "tar") rfGrit.value = knCol({ oasis: 0xb0976c, caldera: 0x86735a, fjord: 0x6b6156 }[rfLand] || 0x8a7a5c);
      if (mat === "soil" && rfLand && typeof hex === "number") { const a = knCol(hex), b = knCol({ oasis: 0xb0976c, caldera: 0x86735a, fjord: 0x6b6156 }[rfLand] || hex), l = (a[0] + a[1] + a[2]) / 0.55; return use.call(this, mat, b.map((v, i) => knMix(a[i], v * (0.55 + 0.45 * Math.min(1.6, l)), 0.8)), dye); }
      return use.call(this, mat, hex, dye);
    };
    const lin = (h) => `vec3(${knCol(h).map((v) => v.toFixed(4)).join(",")})`, before = Y4.onBeforeCompile;
    Y4.onBeforeCompile = (s) => {
      before(s); s.uniforms.rsField = rsField, s.uniforms.rfGrit = rfGrit, s.uniforms.rfNearNow = rfNearNow;
      const table = (at) => Array.from({ length: 8 }, (_, i) => { const r = knTable[24 + i], q = at ? [r[4], r[5], r[6], 0] : [r[0], 1 / r[1], r[2], r[3]]; return `vec4(${q.map((v) => v.toFixed(5)).join(",")})`; }).join(","), must = (a, b) => { if (s.fragmentShader.split(a).length !== 2) throw Error("the paint of the men has changed: " + a.slice(0, 40)); s.fragmentShader = s.fragmentShader.replace(a, () => b); };
      for (const [n, at] of [["knA", 0], ["knB", 1]]) s.fragmentShader = s.fragmentShader.replace(new RegExp(`const vec4 ${n}\\[24\\]=vec4\\[24\\]\\(([^;]*)\\);`), (_, q) => `const vec4 ${n}[32]=vec4[32](${q},${table(at)});`);
      must("float knHang(vec3 o,float s,int k){", `
      uniform float rsField[9],rfNearNow;uniform vec3 rfGrit;float rsThick=1.;
      #ifndef RS_EDGE
        #define RS_EDGE false
      #endif
      // Slow noise, the same everywhere: x coarse, y fine
      vec2 rsNoise(vec2 p){return texture(knSquares,vec3(p,15.)).ba;}
      float rsCut(float v,float at,float soft){float w=max(fwidth(v)*.7,soft);return smoothstep(at-w,at+w,v);}
      vec3 rsCamoAt(vec2 q,float kind){
        q*=1.28;
        if(kind>.5&&kind<1.5){ // small squares that gather into large blots
          vec2 g=floor(q/.95)*.95;float near=1.-smoothstep(.30,1.1,knPix);g=mix(q,g,near);
          float a=rsNoise(g*vec2(.0165,.0215)).x+.30*(rsNoise(g*.052+.4).y-.5),b=rsNoise(g*vec2(.0190,.0245)+vec2(.37,.61)).x+.34*(rsNoise(g*.058+.1).y-.5),c=rsNoise(g*vec2(.0230,.0290)+vec2(.71,.23)).x+.36*(rsNoise(g*.066+.7).y-.5);
          vec3 k=${lin(0x8e9762)};
          k=mix(k,${lin(0x53663f)},rsCut(a,.485,.004));k=mix(k,${lin(0x5f5138)},rsCut(b,.635,.004));k=mix(k,${lin(0x272b22)},rsCut(c,.645,.004));
          return mix(k,mix(k,${lin(0x64744a)},.80),smoothstep(.35,1.25,knPix));
        }
        if(kind>2.5&&kind<3.5){ // an oversuit against snow, with a few cold twigs
          float a=rsNoise(q*vec2(.009,.012)).x,b=rsNoise(q*vec2(.016,.011)+.3).x;vec3 k=mix(${lin(0xd8dadb)},${lin(0xb9bfc2)},smoothstep(.35,.7,a));
          k=mix(k,${lin(0x6d7468)},rsCut(b,.665,.006));return mix(k,${lin(0x8f968f)},rsCut(a,.68,.006));
        }
        if(kind>3.5&&kind<4.5)return ${lin(0x6a6b4e)}*(.93+.14*rsNoise(q*.006).x);
        if(kind>4.5){ // four colours in large blots
          float a=rsNoise(q*vec2(.0075,.0095)).x+.10*(rsNoise(q*.024).y-.5),b=rsNoise(q*vec2(.0082,.0104)+vec2(.41,.17)).x+.10*(rsNoise(q*.026+.2).y-.5),c=rsNoise(q*vec2(.013,.017)+vec2(.13,.77)).x+.12*(rsNoise(q*.03+.6).y-.5);
          vec3 k=mix(${lin(0x9a8a63)},${lin(0x566140)},rsCut(a,.45,.005));k=mix(k,${lin(0x5a4331)},rsCut(b,.56,.005));return mix(k,${lin(0x262621)},rsCut(c,.65,.005));
        }
        bool dry=kind>1.5;
        // The ground runs from brown to tan. Over it a print that runs from dark through olive to pale green. On top small hard shapes, dark brown and cream
        float slow=rsNoise(q*vec2(.0031,.0043)+.13).x,run=rsNoise(q*vec2(.0036,.0050)+.57).x;
        float a=rsNoise(q*vec2(.0060,.0118)).x+.24*(rsNoise(q*vec2(.015,.034)+.31).y-.5),b=rsNoise(q*vec2(.0070,.0132)+vec2(.29,.53)).x+.26*(rsNoise(q*vec2(.016,.036)+.77).y-.5);
        float d=rsNoise(q*vec2(.0102,.0215)+vec2(.61,.09)).x+.30*(rsNoise(q*vec2(.024,.052)+.17).y-.5),e=rsNoise(q*vec2(.0100,.0270)+vec2(.07,.83)).x+.30*(rsNoise(q*vec2(.024,.058)+.51).y-.5);
        vec3 tan=${lin(0x967860)},brown=${lin(0x6f573f)},deep=${lin(0x5a613f)},olive=${lin(0x8c7d50)},pale=${lin(0x85755c)},cream=${lin(0xb8a78b)},dark=${lin(0x48352f)};
        if(dry)tan=${lin(0xb79b77)},brown=${lin(0x9a7d5c)},deep=${lin(0x8c7d50)},olive=${lin(0xa3916a)},pale=${lin(0xc0ab86)},cream=${lin(0xd6c6a6)},dark=${lin(0x6f573f)};
        vec3 k=mix(brown,tan,smoothstep(.34,.60,slow));
        vec3 g=run<.5?mix(deep,olive,smoothstep(.40,.50,run)):mix(olive,pale,smoothstep(.50,.64,run));
        k=mix(k,g,mix(rsCut(a,.485,.006),smoothstep(.36,.60,a),.22));
        k=mix(k,mix(deep,brown,step(.5,slow)),rsCut(b,.605,.006)*.85);
        k=mix(k,dark,rsCut(d,.655,.005));k=mix(k,cream,rsCut(e,.672,.005)*.90);
        // From afar the eye mixes the print: small pale shapes must not glitter
        return mix(k,mix(k,mix(olive,tan,.62)*1.10,.78),smoothstep(.35,1.25,knPix));
      }
      // Creases of worn cloth, in centimetres: they run round the limb, long ones and short ones, and no two men have the same
      float rsCrease(vec2 q,float s){
        vec2 o=fract(s*vec2(5.1,9.7));float slow=rsNoise(q*vec2(.0052,.0066)+o.yx).x,flat_=smoothstep(.36,.62,rsNoise(q*vec2(.0061,.0078)+o+.4).x);q.y+=52.*(slow-.5);q.x+=26.*(rsNoise(q*.0049+o).x-.5);
        float a=rsNoise(q*vec2(.0078,.0190)+o).x,b=rsNoise(q*vec2(.0190,.0290)+o.yx).x;
        a=1.-abs(a*2.-1.)*2.6,b=1.-abs(b*2.-1.)*3.0;return (max(a,0.)*max(a,0.)*1.75+max(b,0.)*.55)*mix(.22,1.,flat_)*mix(1.,.45,smoothstep(.45,1.4,knPix));
      }
      float knHang(vec3 o,float s,int k){`);
      must("vec4 kA=knA[kM],kB=knB[kM];", "vec4 kA=knA[kM],kB=knB[kM];bool rsCloth=kM==24||kM==28||kM==27;if(rsCloth)kFold=rsCrease(vKn.xy,vKi.z)*(kM==27?.40:1.);");
      must("if(kM<2||kM==12||kM==18){", "if(kM<2||kM==12||kM==18||kM>23&&kM!=27||kM==15){if(kM==15)kT=vec4(.5,.5,1.,.5);");
      // The dye value of camouflage is the earth on it: mud covers a print, it does not tint it
      must("if(kM==10){vec3 lace", `
        if(kM==29){ // bare earth: it frays out into the grass, clod by clod
          // Where it lies thick it is solid; its edge is laid over the ground half transparent, by a second drawing (rsSoilPaint): no hard dots, and no colour to guess
          // (each layer of it turned another way and pushed about by the one before: on one grid they showed as squares from a high camera)
          vec2 eg=vObj.xz,eh=mat2(.79,.61,-.61,.79)*eg,ei=mat2(.41,-.91,.91,.41)*eg;float e0=rsNoise(eh*.0063+.21).x,e1=rsNoise(ei*.0140+.43+e0*.05).y;
          float keep=vColor.a,n=e0*.40+e1*.32+rsNoise(eh*.047+.6+e1*.06).y*.28,e=clamp((n-.5)*2.0+.42,.02,.94);rsThick=max(smoothstep(.0,.46,keep-e),step(.97,keep));
          if(rsThick<=0.||(rsThick<1.||vObj.y<-45.&&keep<.97 /* (on the boards of a trench a patch is drawn in one piece) */)!=RS_EDGE)discard;kDyed=0.;kC=kTint*(.72+.62*rsNoise(vObj.xz*.021).x)*(.90+.20*rsNoise(vObj.xz*.19).y);{float lum=dot(kC,vec3(.3,.59,.11));vec3 up=max(vec3(0.),mix(vec3(lum),kC,1.55))*vec3(1.10,1.,.84);up.gb=max(up.gb,up.r*vec2(.60,.15)); /* (never yellower than sand: the colours of light sand lost all their blue, and it lay there like yolk) */
            vec3 down=max(vec3(0.),mix(vec3(lum),kC,1.30))*vec3(.72,.49,.37); /* (in the blue shade of a trench sand is grey as ash unless it is warmer, and it lies there darker) */ kC=mix(up,down,smoothstep(-18.,-70.,vObj.y));} // (the ground is toned cooler and paler than men are, lnCalm)
          {float nr=1.-smoothstep(.45,1.5,knPix);vec2 g1=eh+.6*vObj.y,g2=ei-.5*vObj.y;float a=rsNoise(g1*.021+.3).y,b=rsNoise(g2*.047+.7).y,c=rsNoise(g1*.130+.1).y,clod=smoothstep(.36,.70,a*.6+b*.4);kFold=nr*(.62*clod+.15*b);kC*=1.+nr*(.26*(clod-.5)+.20*(b-.5)+.22*(c-.5));} // clods, crumbs, grains
        }
        if(kM==15){kFold=0.; // asphalt: broken stone in tar, worn pale where wheels run; patches with a seam of fresh tar round them, cracks, and the land blown over it. In cm of the road, which lies along z
          vec2 q=vObj.xz;float big=rsNoise(q*.0013+.31).x,mid=rsNoise(q*.0083+.1).x,fine=rsNoise(q*.041+.6).y,near=1.-smoothstep(.35,1.1,knPix);
          kDyed=0.;kC=kTint*(.84+.34*mid)*(.93+.14*fine);kC*=1.+.26*smoothstep(38.,8.,abs(abs(abs(q.x)-85.)-38.))*(.5+mid);kC*=1.-.34*smoothstep(.55,.80,rsNoise(q*vec2(.021,.006)+.7).x)*smoothstep(34.,10.,abs(abs(q.x)-85.)); // (oil drips between the wheels)
          // patches: squares cut out and filled, no two alike
          vec2 pw=vec2(q.x+170.,q.y)/vec2(170.,310.),pg=floor(pw),ph=fract(sin(vec2(dot(pg,vec2(127.1,311.7)),dot(pg,vec2(269.5,183.3))))*43758.5453),pc=(fract(pw)-.5-.22*(ph-.5))*vec2(170.,310.),pe=vec2(24.+44.*ph.y,30.+80.*fract(ph.x*7.3));float pd=max(abs(pc.x)-pe.x,abs(pc.y)-pe.y)+4.*(rsNoise(q*.017).x-.5),has=step(.56,fract(ph.x*3.7+ph.y*5.1)),in_=has*smoothstep(.8,-.8,pd),seal=has*smoothstep(3.2,1.8,abs(pd)+1.5*(fine-.5));
          kC=mix(kC,kTint*(ph.y>.5?.62:1.24)*(.90+.20*fine),in_*.85);
          // broken stone, each a little otherwise; it fades before it would flicker
          vec2 q1=mat2(.83,.56,-.56,.83)*q,q2=mat2(.34,-.94,.94,.34)*q;float s1=rsNoise(q1*.137+.3).y,s2=rsNoise(q2*.211+.7).y,stone=smoothstep(.50,.66,s1*.55+s2*.45),pit=smoothstep(.44,.32,s1*.4+s2*.6);kC*=1.+near*(.55*stone-.38*pit);kFold+=near*(.30*stone-.25*pit);
          kC=mix(kC,vec3(.017,.016,.016)*(.8+.6*fine),seal*.88);
          // cracks: long ones that meet, and a close net of them where the bed has given way
          float line=0.,torn=0.;for(int n=0;n<2;n++){float c=n<1?118.:15.;vec2 w=q/c+(n<1?.16:.10)*vec2(rsNoise(q*(n<1?.0095:.040)).x-.5,rsNoise(q*(n<1?.0095:.040)+.5).x-.5)*2.,g=floor(w);float f1=9.,f2=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=g+vec2(i,j),r=o+fract(sin(vec2(dot(o,vec2(127.1,311.7)),dot(o,vec2(269.5,183.3))))*43758.5453)-w;float d=length(r);if(d<f1)f2=f1,f1=d;else f2=min(f2,d);}
            float here=n<1?smoothstep(.36,.50,rsNoise(q*.0047+.2).x):smoothstep(.58,.70,rsNoise(q*.0052+.75).x)*(1.-in_);line=max(line,smoothstep((n<1?1.5:.75)+knPix*.8,.2,(f2-f1)*c)*here);if(n>0)torn=here;}
          kC=mix(kC,vec3(.020,.018,.016),line*.80*(1.-smoothstep(1.2,3.6,knPix)*.6));kC*=1.-.12*torn;kFold-=line*.8;
          // the line in the middle, most of it worn off
          float dash=step(abs(q.x-4.),5.5)*step(fract((q.y+1605.)/230.),.478)*step(.5,abs(mod(floor((q.y+1605.)/230.),3.)-1.));kC=mix(kC,vec3(.46,.44,.37)*(.8+.3*fine),dash*(1.-line)*(1.-in_)*smoothstep(.40,.56,rsNoise(q*.026+.3).x*.6+fine*.4)*.8);
          // sand: thin veils everywhere, thick by the kerbs and in cracks
          float edge_=smoothstep(105.,172.,abs(q.x)+44.*(rsNoise(q*.0060+.4).x-.5)),veil=clamp((big+.35*(mid-.5)+.22*(fine-.5)-.53)*2.4,0.,.50),sand=clamp(max(veil,edge_*(.55+.8*fine))+.30*line*edge_,0.,.96);vec3 grit=max(vec3(0.),mix(vec3(dot(rfGrit,vec3(.3,.59,.11))),rfGrit,1.45))*vec3(1.08,1.,.86);kC=mix(kC,grit*(.80+.34*mid)*(.92+.16*fine),sand);kFold=mix(kFold,.5*fine,sand);
          kFold*=near;if(rsNoise(q*.0088+.57).x+.10*(fine-.5)>.815)discard; // holes, down to the bed
        }
        if(kM==24){
          float soil=vColor.a;kDyed=0.;kC=rsCamoAt(vKn.xy+kSeed*vec2(311.,173.),rsField[int(vKi.y+.5)]);
          // No two issues are washed alike
          kC=mix(kC,vec3(dot(kC,vec3(.3,.59,.11)))*vec3(1.10,1.0,.86),.02+.12*fract(kSeed*29.7))*vec3(1.05,1.02,.90)*(1.14+.20*fract(kSeed*31.7))*kTint;
          // ripstop: a fine square net in the weave, for who stands before him
          float net=max(smoothstep(.10,.02,abs(fract(vKn.x*1.7)-.5)*.6),smoothstep(.10,.02,abs(fract(vKn.y*1.7)-.5)*.6));kC*=1.+.07*net*(1.-smoothstep(.05,.13,knPix));
          kC=mix(kC,vec3(.150,.108,.062)*(.75+.6*kW.b),soil);
        }
        else if(kM==27){float off_=smoothstep(.35,1.25,knPix)*(1.-.8*rfNearNow);kC=knDye[int(vKi.y+.5)]*kTint*(1.20+.16*fract(kSeed*31.7))*mix(.88,1.45,off_),kC=mix(kC,mix(vec3(dot(kC,vec3(.3,.59,.11))),vec3(.165,.130,.085),.5),(.34+.14*rfNearNow+.22*smoothstep(.40,.70,kW.a))*(1.-off_));} // tape comes off one roll: it does not fade like wool, but it takes the dirt
        else if(kM==30){ // paint on steel: two tones laid on with a wide gun, sun, streaks of rain, chips down to the primer, and the road on top of it all
          vec3 o=vObj;vec2 q=vec2(o.x+o.y*.6,o.z+o.y*.8);float up=abs(normalize(cross(dFdx(o),dFdy(o))+vec3(1e-6)).y); /* (seen from above a deck lies in x and z: any other pair of them drew it out into streaks like wood) */ float big=rsNoise(vec2(o.x*.0010+o.y*.0014+.31,o.z*.0011+.17)).x,mid=rsNoise(q*.0062+.4).x,fine=rsNoise(q*.031).y;
          kDyed=0.;kC=kTint*mix(1.,.62,smoothstep(.50,.53,big+.05*(fine-.5)))*(.90+.22*mid);
          kC*=1.-.30*(1.-smoothstep(.45,.8,up))*smoothstep(.55,.78,rsNoise(vec2((o.x+o.z*.7)*.021,o.y*.0021+.6)).x);kC*=1.+up*(.24*(rsNoise(q*.0105+.13).x-.5)+.16*(fine-.5));
          float chip=rsCut(rsNoise(q*.047+.7).y,.735,.02)*smoothstep(.50,.62,rsNoise(q*.0058+.9).x);kC=mix(kC,vec3(.085,.062,.045),chip*.85);
          float soil=vColor.a;soil=clamp(soil*1.5*(.35+1.3*rsNoise(q*.013+.2).x)-.12+.10*soil*fine,0.,.92);kC=mix(kC,vec3(.235,.180,.112)*(.70+.6*mid),soil);
        }
        else if(kM==31){kFold=0.; // plaster over brick: damp from below, streaks from above, cracks, marks of bullets, and the bricks where it has come off
          vec2 q=vKn.xy;float big=rsNoise(q*.0024+.37).x,mid=rsNoise(q*.011).x,fine=rsNoise(q*.043+.2).y,bare=max(smoothstep(.605,.625,big+.05*(fine-.5)+.03*(mid-.5)),rsCut(vColor.a+.30*(fine-.5)+.18*(mid-.5),.56,.03));
          kDyed=0.;kC=kTint*(.80+.36*mid)*(.95+.10*fine);kC*=1.-.34*smoothstep(58.,0.,vObj.y+40.*(mid-.5));kC*=1.-.26*smoothstep(.56,.76,rsNoise(vec2(q.x*.030,q.y*.0034)).x);
          // Cracks: the seams between sheets of plaster that have come loose, straight pieces that meet, wide in some places and gone in others
          {vec2 w=q/52.+.05*vec2(rsNoise(q*.021).x-.5,rsNoise(q*.021+.5).x-.5)*2.,g=floor(w);float f1=9.,f2=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=g+vec2(i,j),r=o+fract(sin(vec2(dot(o,vec2(127.1,311.7)),dot(o,vec2(269.5,183.3))))*43758.5453)-w;float d=length(r);if(d<f1)f2=f1,f1=d;else f2=min(f2,d);}
          float seam=(f2-f1)*52.,here=smoothstep(.47,.60,rsNoise(q*.0052+.7).x),line=smoothstep(max(.55,knPix*1.2)+.5*here,.12,seam)*here*(1.-bare);kC*=1.-.62*line*(1.-smoothstep(1.6,3.,knPix));kFold-=line*.5;}
          vec2 g=floor(q/19.),h=fract(sin(vec2(dot(g,vec2(127.1,311.7)),dot(g,vec2(269.5,183.3))))*43758.5453),c=q-(g+.25+.5*h)*19.;float hit=step(.80,fract(h.x*7.7+h.y*3.1))*smoothstep(.5,.62,rsNoise(q*.0046+.6).x),r=length(c)*(1.+.5*(fine-.5));kC=mix(kC,vec3(.52,.46,.36),hit*smoothstep(4.6,3.4,r));kC=mix(kC,vec3(.07,.055,.045),hit*smoothstep(1.9,1.3,r));
          float row=floor(q.y/8.2);vec2 b=vec2((q.x+mod(row,2.)*12.5)/25.,q.y/8.2),e=fract(b);float mortar=max(smoothstep(.05,.02,min(e.x,1.-e.x)),smoothstep(.13,.06,min(e.y,1.-e.y))),id=fract(sin(dot(floor(b),vec2(41.3,289.1)))*9173.3);
          vec3 brick=mix(vec3(.300,.128,.070),vec3(.225,.100,.062),id)*(.78+.5*fine);brick=mix(brick,vec3(.40,.35,.27)*(.8+.4*mid),mortar*(1.-smoothstep(.6,2.2,knPix)));kC=mix(kC,brick,bare);
          // Relief in cm: joints lie back, plaster stands out; each brick a little otherwise
          kFold+=(1.-bare)*1.3+bare*((1.-mortar)*(.55+.25*id)+.25*fine);kFold*=1.-smoothstep(.45,1.5,knPix);kC*=1.-.35*bare*smoothstep(.72,.60,big+.05*(fine-.5))*smoothstep(.60,.64,big);
        }
        else if(kM==25)kC=kTint*mix(vec3(1.),kDye,kDyed)*(.90+.20*kW.b);
        if(kM==10){vec3 lace`);
      // Cloth is pale on a ridge and dark in the valley beside it; pressed flat from afar
      must("if(!kPlate)kC=max(vec3(0.),mix(vec3(dot(kC", "if(rsCloth)kC*=mix(mix(mix(.68,.86,vCalm),1.,kM==27?.6:smoothstep(.45,1.6,knPix)*.6),1.12,smoothstep(.05,1.25,kFold));\n        if(!kPlate)kC=max(vec3(0.),mix(vec3(dot(kC");
      // No single pixel of a man flashes white: cloth gives back what falls on it and no more, and a glint on gear far away is a gleam, not a star
      must("float top=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));", "if(rsCloth||kM==25||kM==26||kM==30||kM==31)outgoingLight=min(outgoingLight,kC*2.8+.10);float top=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)),rsFar=rsCloth?1.9:mix(1.9,6.5,rfNearNow*smoothstep(.22,.60,knPix));");
      must("(.50+(top-.50)/(1.+(top-.50)*1.9))", "(.50+(top-.50)/(1.+(top-.50)*rsFar))");
      must(`if(kHang>0&&kHang!=4){
          vec3 pu`, `if(kHang>0&&kHang!=4||rsCloth||kM==31||kM==15||kM==29){
          vec3 pu`);
    };
    const must0 = Y4.onBeforeCompile; Y4.onBeforeCompile = (s) => { must0(s), rfDeepText(s); const a = "gl_FragColor.a=24.+floor(vKi.y+.5)+.125*step(.5,vKi.w);"; if (s.fragmentShader.split(a).length !== 2) throw Error("the paint of the men has changed: alpha"); s.fragmentShader = s.fragmentShader.replace(a, a + "if(kM==29&&vObj.y>-45./* (deeper down it lies on the boards of a trench, and has their light: its middle was grey and its rim yellow, like lichen) */||kM==15)gl_FragColor.a=1.;"); }; // earth is ground, not a man: it takes the light of the ground
    // The edge of the earth: the same pages once more, only their soil, blended
    const edge = rsSoilPaint = new fa({ vertexColors: true, specular: 0, shininess: 1, side: 2, transparent: true });
    edge.onBeforeCompile = (s) => { Y4.onBeforeCompile(s); s.fragmentShader = "#define RS_EDGE true\nflat varying float rsDeep;\n" + s.fragmentShader.replace(/if\(kM==29&&vObj\.y>-45\..*?\|\|kM==15\)gl_FragColor\.a=1\.;/, () => "gl_FragColor.a=1.-pow(1.-rsThick,2.4);gl_FragDepth=gl_FragCoord.z+rsDeep*(1.-rsThick)*(.0015+.95*clamp(vObj.y,0.,4.)*.00655)/max(.2,abs(viewMatrix[1][2]));"), s.vertexShader = "flat varying float rsDeep;\n" + s.vertexShader.replace("#include <project_vertex>", "rsDeep=-.5*projectionMatrix[2][2];if(abs(mod(skin.w,32.)-29.)>.5)transformed=vec3(0.,-4000.,0.);\n#include <project_vertex>"); }; // (the thin layer sinks to the ground as it fades, or the shade of the screen pass draws its edge as a step)
    edge.customProgramCacheKey = () => Y4.customProgramCacheKey() + "-edge";
    // Bare earth throws no shadow on the grass that shows between its clods
    const shade = knShadowPaint; knShadowPaint = () => { const m = shade(); if (!m.rsSoil) { m.rsSoil = true; const first = m.onBeforeCompile, name = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { first(s, r), rfDeepText(s); s.vertexShader = s.vertexShader.replace("#include <project_vertex>", "if(abs(mod(skin.w,32.)-29.)<.5)transformed=vec3(0.,-4000.,0.);\n#include <project_vertex>"); }; m.customProgramCacheKey = () => name() + "-soil-3"; } return m; };
    const key = Y4.customProgramCacheKey; Y4.customProgramCacheKey = () => key() + "-field-21";
  }
