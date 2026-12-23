  // ===== Land: light, colour, fog of war, weather, fire and the marks war leaves =====
  // The big files carry one-line calls: 04-models.js (lights, screen shader, landscape class) and 05-view.js (building loop).
  // Everything here is view only. The simulation never reads it, and nothing is drawn that the player's side does not see or remember.

  // ----- One look per map -----
  // light: sky, bounce, key, back as colour and strength. ground: contrast, saturation and the calm mid value it leans to.
  // cool and warm split shadows from lit ground. dust, mud: what feet and wheels raise and leave.
  var lnLooks = {
    river: { sky: [0xa8cdff, 2.02], bounce: 0x8d8a68, key: [0xffdfa6, 3.35], back: [0x8fc4ff, 1.15], ground: [0.79, 0.90, 0.17], cool: [0.90, 0.98, 1.14], warm: [1.05, 1.01, 0.91], water: [0x1b5068, 0x5fb0ae], dust: 0xb9a27c, mud: 0x5b4a35 },
    woods: { sky: [0xb0c8f4, 1.95], bounce: 0x9a7f58, key: [0xffd796, 3.30], back: [0x9cc0f5, 1.10], ground: [0.79, 0.84, 0.18], cool: [0.93, 0.97, 1.12], warm: [1.05, 1.01, 0.90], dust: 0xc3a272, mud: 0x5c4327 },
    ridge: { sky: [0xa9ccff, 2.10], bounce: 0x8a8a7c, key: [0xffdfb0, 3.20], back: [0x9cc4f4, 1.05], ground: [0.79, 0.90, 0.19], cool: [0.95, 0.99, 1.08], warm: [1.05, 1.01, 0.91], dust: 0xb8a888, mud: 0x5a4c3c },
    mere: { sky: [0xa6d0ff, 2.00], bounce: 0x82905e, key: [0xffe0a8, 3.30], back: [0x8cc8ff, 1.10], ground: [0.79, 0.86, 0.17], cool: [0.89, 0.98, 1.13], warm: [1.05, 1.01, 0.90], water: [0x14466e, 0x5ab6b0], dust: 0xbca67e, mud: 0x57482f },
    oasis: { sky: [0xbcd4f4, 1.95], bounce: 0xc8a672, key: [0xffe2ae, 3.75], back: [0xa8c8f4, 1.00], ground: [0.76, 0.92, 0.46], cool: [0.95, 0.99, 1.08], warm: [1.02, 1.01, 0.94], water: [0x0a6a80, 0x62cbb6], dust: 0xe0c08e, mud: 0x8a623a },
    fjord: { sky: [0xb4d2ff, 1.72], bounce: 0xaeb8c4, key: [0xffe6c4, 2.35], back: [0xa4c8ff, 0.95], ground: [0.86, 0.80, 0.42], cool: [0.90, 0.97, 1.13], warm: [1.03, 1.00, 0.95], water: [0x255276, 0x9ccbe0], dust: 0xf0f3f6, mud: 0x75695c },
    bloom: { sky: [0xb0d0ff, 1.95], bounce: 0x92965f, key: [0xffe2b4, 3.20], back: [0x9cc6ff, 1.10], ground: [0.79, 0.82, 0.18], cool: [0.91, 0.98, 1.13], warm: [1.05, 1.01, 0.92], dust: 0xc2ab84, mud: 0x5e4a33 },
    caldera: { sky: [0xb0bce8, 2.35], bounce: 0x9c6c4c, key: [0xffcf98, 4.10], back: [0x98acf0, 1.20], ground: [0.80, 0.82, 0.13], cool: [0.93, 0.97, 1.12], warm: [1.04, 1.00, 0.92], dust: 0x9a8876, mud: 0x3f322a },
  };
  // Ground paint: [dark, light, path], calmer and closer together than before. Foliage for Silverwater's new crowns.
  for (const [map, dark, light, path] of [
    ["river", [98, 128, 72], [148, 160, 96], [184, 160, 114]], ["woods", [128, 122, 68], [180, 158, 88], [188, 154, 106]],
    ["ridge", [112, 132, 86], [164, 168, 112], [180, 160, 112]], ["mere", [80, 126, 76], [142, 166, 90], [184, 160, 120]],
    ["oasis", [212, 180, 126], [240, 216, 162], [184, 144, 98]], ["fjord", [188, 202, 210], [238, 242, 244], [160, 150, 138]],
    ["bloom", [98, 142, 80], [164, 178, 98], [190, 160, 116]], ["caldera", [84, 86, 74], [126, 120, 90], [158, 136, 104]],
  ]) Wl[map].splice(0, 3, dark, light, path);
  Wl.river[6] = [0x6d8f45, 0x5c8248, 0x84994a, 0x53794f, 0x9aa04e, 0x718b52];

  function lnU() {
    return lnU.all ??= {
      lnVeil: { value: null }, lnMix: { value: 1 }, lnTime: { value: 0 }, lnMode: { value: 0 }, lnPixel: { value: 0.03 }, lnBlade: { value: 1 }, lnNear: { value: 1 },
      lnGround: { value: new Oi(0.85, 0.85, 0.18, 0) }, lnCool: { value: new ie(1, 1, 1) }, lnWarm: { value: new ie(1, 1, 1) }, lnMud: { value: new et(0x5b4a35) },
      lnEye: { value: new ie(0, 1, 0) }, lnPatch: { value: null }, lnPatchBox: { value: new Oi(0, 0, 1, 0) }, lnScar: { value: null },
      lnFires: { value: Array.from({ length: 8 }, () => new Oi(0, -99, 0, 0)) }, lnFireCount: { value: 0 },
    };
  }

  // ----- Shader text shared by the screen pass and, in Performance mode, by the ground materials -----
  function lnCommon() {
    return `
    uniform sampler2D lnVeil;
    uniform float lnMix,lnTime,lnMode,lnPixel,lnNear;
    uniform vec3 lnGround,lnCool,lnWarm,lnEye;
    // x: in sight now, y: ever explored. Both soft, with an edge that wanders and slowly breathes.
    vec2 lnSight(vec2 xz,sampler2D noise){
      vec2 size=vec2(textureSize(lnVeil,0));
      vec4 n=textureLod(noise,xz*.031+lnTime*vec2(.0021,-.0013),2.),m=textureLod(noise,xz.yx*.0117-lnTime*vec2(.0011,.0007),1.);
      vec2 q=xz+vec2(n.b-.5,m.b-.5)*2.6;
      vec4 v=texture2D(lnVeil,q/size)*.28;
      v+=.18*(texture2D(lnVeil,(q+vec2(1.55,.45))/size)+texture2D(lnVeil,(q+vec2(-.45,1.55))/size)
             +texture2D(lnVeil,(q+vec2(-1.55,-.45))/size)+texture2D(lnVeil,(q+vec2(.45,-1.55))/size));
      vec2 s=mix(v.ba,v.rg,lnMix);
      vec2 over=max(-xz,xz-size);
      float beyond=max(0.,max(over.x,over.y)),grain=(n.b-.5)*.30+(n.a-.5)*.10;
      s-=vec2(.055,.075)*beyond;
      return smoothstep(vec2(.16,.10),vec2(.78,.86),s+grain*(1.-abs(s*2.-1.)));
    }
    // Ground and scenery keep to a calm middle: less contrast and colour than a soldier, cool shade, warm light.
    vec3 lnCalm(vec3 c,float hold){
      float l=max(1e-4,dot(c,vec3(.2126,.7152,.0722)));
      c=mix(vec3(l),c,mix(1.,lnGround.y,hold));
      c*=pow(l/lnGround.z,(lnGround.x-1.)*hold);
      return c*mix(vec3(1.),mix(lnCool,lnWarm,smoothstep(.25,1.5,l/lnGround.z)),hold);
    }
    // Remembered land: a quiet wash of colour on paper. Unknown land: a night chart, drawn in fine gold line.
    vec3 lnVeiled(vec3 c,vec2 sight,vec2 xz,float line,sampler2D noise){
      if(sight.x>.996)return c;
      float l=dot(c,vec3(.2126,.7152,.0722));
      vec4 paper=texture2D(noise,xz*.083),wide=texture2D(noise,xz*.0137+lnTime*vec2(.0009,-.0006));
      float tone=.016+.46*lnGround.z*pow(clamp(l/lnGround.z,0.,4.),.82);
      vec3 past=mix(vec3(tone),c*tone/max(l,.004),.42)*vec3(.84,.94,1.04)*(.84+.20*paper.a+.22*wide.b);
      past*=1.-.42*line;
      vec3 night=vec3(.0068,.0142,.0190)*(.58+.95*wide.b+.32*(paper.a-.5));
      vec2 cell=abs(fract(xz/16.+.5)-.5)*16.;
      vec2 rule=1.-smoothstep(lnPixel*.35,lnPixel*1.25,cell);
      night+=vec3(.040,.033,.019)*max(rule.x,rule.y)*(.45+.55*paper.b);
      night+=vec3(.150,.116,.060)*line*(.55+.75*paper.a)*mix(.55,1.,lnNear)*mix(1.,.35,smoothstep(.045,.115,lnPixel));
      float shore=1.-smoothstep(0.,.30,abs(sight.y-.46));
      vec3 hidden=mix(night,past,sight.y)+vec3(.050,.039,.020)*shore*shore;
      return mix(hidden,c,sight.x);
    }
    vec3 lnShoulder(vec3 c){
      float peak=max(c.r,max(c.g,c.b)),over=max(peak-.62,0.);
      return c*(peak-over+over/(1.+over*2.3))/max(peak,.0001);
    }`;
  }
  // The painted ground: broad, slow changes of colour, fine grain that fades out with distance, then the scars of war.
  function lnTurf() {
    return `${lnOpen()}
          #ifdef TERRAIN
            vec2 field=mapXZ;
            vec4 coarse=texture2D(fieldTexture,field*.059);
            vec4 fine=texture2D(fieldTexture,field*vec2(.161,.197)+coarse.bb*.11);
            vec4 broad=texture2D(fieldTexture,field*.0117+.37);
            vec4 turf=texture2D(meadow,mat2(.172,.119,-.119,.172)*field+coarse.ba*.014);
            vec3 soil=diffuseColor.rgb;
            float sod=smoothstep(-.012,.045,soil.g-soil.r),snow=smoothstep(.42,.66,min(soil.r,min(soil.g,soil.b)));
            float hush=mix(.45,1.,lnNear);
            vec2 slope=(coarse.rg-.502)*.20+(fine.rg-.502)*.34*hush+(turf.rg-.50)*mix(.20,.40,sod)*hush;
            float drift=smoothstep(.30,.70,broad.b*.55+coarse.b*.45);
            soil*=mix(vec3(1.),mix(vec3(.90,.97,.95),vec3(1.09,1.03,.88),drift),sod);
            soil*=1.+hush*(1.-.6*snow)*(sod*(turf.a-.47)*.44+(1.-sod)*(turf.b-.46)*.40+.17*(fine.a-.5)+.10*(coarse.a-.5));
            #ifdef SAND
              float sand=smoothstep(.19,.43,soil.g)*smoothstep(.064,.22,soil.r-soil.g);
              float dune=dot(field,vec2(-4.28,11.26))+coarse.b*5.9+coarse.r*.36;
              float ripple=sin(dune)*smoothstep(.28,.61,coarse.b)*sand*(1.-smoothstep(.12,.42,fwidth(dune)));
              slope+=ripple*vec2(-.040,.105);
              soil*=1.+ripple*.045;
            #endif
            // R scorch, G trodden ground, B crater depth, A heat still in the ash
            vec2 land=vec2(textureSize(lnVeil,0));
            vec4 scar=texture2D(lnScar,mapXZ/land);
            if(scar.r+scar.g+scar.b>.004){
              float rough=(fine.a-.5)*.62+(turf.a-.47)*.55+(coarse.a-.5)*.3;
              float trod=smoothstep(.16,.80,scar.g+rough*.62*smoothstep(0.,.2,scar.g));
              soil=mix(soil,mix(lnMud,soil,.30)*(.92+.4*rough),trod*.80);
              float pit=scar.b;
              vec2 s=vec2(.16,0.);
              vec2 lean=vec2(texture2D(lnScar,(mapXZ+s)/land).b-texture2D(lnScar,(mapXZ-s)/land).b,texture2D(lnScar,(mapXZ+s.yx)/land).b-texture2D(lnScar,(mapXZ-s.yx)/land).b);
              slope+=lean*2.3;
              soil=mix(soil,lnMud*.62,smoothstep(.10,.75,pit+rough*.3)*.85);
              float char_=smoothstep(.20,.72,scar.r+rough*.75*smoothstep(0.,.25,scar.r));
              soil=mix(soil,vec3(.026,.023,.022)+soil*.07,char_*.93);
              float vein=smoothstep(.55,.80,fine.a*.6+turf.a*.5)*scar.a;
              lnGlow=vein*(.65+.35*sin(lnTime*2.1+coarse.b*40.));
            }
            diffuseColor.rgb=max(soil,vec3(0.));
            normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
          #endif`;
  }
  // Last step of every landscape material. The screen pass does the rest, except in Performance mode, which has none.
  function lnFinish() {
    return `
        outgoingLight+=vec3(1.,.27,.045)*lnGlow*1.6;
        if(lnMode<.5){
          vec2 lnS=lnSight(mapXZ,fieldTexture);
          float lnCloud=smoothstep(.36,.72,textureLod(fieldTexture,mapXZ*.013+lnTime*vec2(-.0029,.0018),2.6).b);
          outgoingLight*=mix(vec3(1.05,1.025,.985),vec3(.79,.87,.97),lnCloud*lnS.x);
          outgoingLight=lnShoulder(lnVeiled(lnCalm(outgoingLight,1.),lnS,mapXZ,0.,fieldTexture));
        }`;
  }

  // ----- Fog of war texture: sight now, explored now, and both half a second ago -----
  function lnFogStep(land, force) {
    const g = land.game, n = g.visible.length, h = n / roadW;
    let veil = land.veil;
    if (!veil) {
      veil = land.veil = new ns(new Uint8Array(n * 4), roadW, h, vs, On), veil.minFilter = veil.magFilter = Ji, force = true;
      lnU().lnVeil.value?.dispose?.(), lnU().lnVeil.value = veil;
    }
    const d = veil.image.data, now = lnSoft(land, g.visible, h, 0), ever = lnSoft(land, lnPools(land, g, h), h, 1);
    for (let i = 0, k = 0; i < n; i++, k += 4) {
      const a = now[i], b = ever[i];
      d[k + 2] = force ? a : d[k], d[k + 3] = force ? b : d[k + 1], d[k] = a, d[k + 1] = b;
    }
    veil.needsUpdate = true, land.veilAt = -1;
  }

  // A few unseen tiles of open water between known shores are drawn as known: there is nothing to find there, and no dark eye in the lake.
  function lnPools(land, g, h) {
    const w = roadW, known = g.explored, grid = g.grid, n = known.length, out = (land.pools ??= new Uint8Array(n));
    for (let i = 0; i < n; i++) {
      if (out[i] = known[i] ? 1 : 0) continue;
      if (grid[i] !== 1) continue;
      const x = i % w, z = (i - x) / w;
      let sides = 0;
      for (let k = 1; k <= 5; k++) x + k < w && known[i + k] && (sides |= 1), x >= k && known[i - k] && (sides |= 2), z + k < h && known[i + k * w] && (sides |= 4), z >= k && known[i - k * w] && (sides |= 8);
      if (sides === 15) out[i] = 1;
    }
    return out;
  }
  // Tiles are square, sight is not: one soft pass over the tiles rounds their corners off.
  function lnSoft(land, tiles, h, which) {
    const w = roadW, n = w * h, all = land.soft ??= [], row = all[2] ??= new Uint8Array(n), out = all[which] ??= new Uint8Array(n);
    for (let j = 0, i = 0; j < h; j++) for (let x = 0; x < w; x++, i++) row[i] = 63 * ((x ? tiles[i - 1] : tiles[i]) + 2 * tiles[i] + (x < w - 1 ? tiles[i + 1] : tiles[i]));
    for (let i = 0; i < n; i++) out[i] = Math.min(255, (row[i < w ? i : i - w] + 2 * row[i] + row[i >= n - w ? i : i + w]) * (which ? 0.36 : 0.253));
    return out;
  }

  // ----- Light -----
  function lnSun(map, sun, sky, dusk) {
    const look = lnLooks[map] || lnLooks.river, u = lnU();
    sun.color.setHex(look.key[0]).lerp(lnTmp.setHex(0xffa75c), dusk * 0.55), sun.intensity = look.key[1] * (1 - 0.06 * dusk);
    sky.color.setHex(look.sky[0]).lerp(lnTmp.setHex(0x9aa8f0), dusk * 0.6), sky.groundColor.setHex(look.bounce), sky.intensity = look.sky[1] * (1 - 0.05 * dusk);
    sun.back && (sun.back.color.setHex(look.back[0]), sun.back.intensity = look.back[1]);
    u.lnGround.value.set(...look.ground, 0), u.lnCool.value.set(...look.cool), u.lnWarm.value.set(...look.warm), u.lnMud.value.setHex(look.mud);
  }
  var lnTmp = new et();

  // The screen pass between the scene and the soldiers' outline: contact shade, clouds, sun shafts, fire light, calm ground, fog of war.
  function lnScreen() {
    return `
    vec3 p=(fromClip*vec4(uvScreen*2.-1.,d*2.-1.,1.)).xyz;
    vec2 flat_=p.xz-toEye.xz*(p.y/toEye.y);
    if(d<.9999) {
      vec2 sight=lnSight(p.xz,weather);
      float visible=sight.x;
      if(sampleColor.a<.8&&visible>.05&&abs(p.y+.08)<.015)
        c=reflection(c,d,(sampleColor.a-.42)/.37,visible);
      vec2 drift=p.xz*.013+clock*vec2(-.0029,.0018);
      float cloud=smoothstep(.36,.72,textureLod(weather,drift,2.6).b);
      c=mix(illuminate(d,c),c,cover*.45);
      c*=mix(vec3(1.),mix(vec3(1.05,1.025,.985),vec3(.79,.87,.97),cloud*(1.-.7*cover)),visible);
      c+=light*scattering(p)*(1.-.72*cloud)*visible*(.004+.010*uvScreen.y*uvScreen.y);
      if(fireA.y>0. && visible>.01) {
        vec3 a=p-fireA,b=p-fireB;
        float r2=min(dot(a,a),dot(b,b));
        float ember=.96+.062*sin(clock*9.+p.x*1.1)+.047*sin(clock*17.);
        float spill=max(0.,1./(.33+r2)-.113);
        c+=visible*ember*(vec3(1.,.31,.056)*spill*(.028+2.8*c)
                  +vec3(1.,.59,.21)*exp2(-11.*r2)*(.025+6.*c.r));
      }
      for(int i=0;i<lnFireCount;i++){
        vec3 v=p-lnFires[i].xyz;
        float r2=dot(v,v)+.5,flick=.86+.10*sin(clock*11.+float(i)*2.1)+.06*sin(clock*23.+float(i));
        c+=visible*flick*lnFires[i].w*max(0.,1./r2-.012)*vec3(1.,.36,.075)*(.05+1.6*c);
      }
      c=mix(lnCalm(c,1.-.45*smoothstep(.5,1.6,p.y)),c*vec3(1.09,1.08,1.06),cover);
      if(sight.x*sight.y<.996){
        // A crown on the border takes the light of the ground behind it, so no dark tree stands in front of known land.
        if(p.y>.3)sight.y=max(sight.y,lnSight(flat_,weather).y);
        // Where land is only drawn, anything that stands up is drawn in line.
        float dx=texture2D(depthField,uvScreen+vec2(texel.x,0.)).r+texture2D(depthField,uvScreen-vec2(texel.x,0.)).r-2.*d;
        float dy=texture2D(depthField,uvScreen+vec2(0.,texel.y)).r+texture2D(depthField,uvScreen-vec2(0.,texel.y)).r-2.*d;
        float line=smoothstep(.26,.80,max(abs(dx),abs(dy))*range);
        c=mix(lnVeiled(c,sight,flat_,line,weather),c,cover);
      }
      c=lnShoulder(c);
    } else c=lnVeiled(vec3(0.),vec2(0.),flat_,0.,weather);
`;
  }

  // ----- Trees, grass and the country beyond the border -----
  function lnBorderSoil(map) {
    const [a, b] = Wl[map];
    return new et().setRGB(...[0, 1, 2].map((i) => (a[i] * 0.55 + b[i] * 0.45) / 255 * 0.94), Sn);
  }
  function lnBorderAdd(scene, geometry, paint) {
    geometry.attributes.normal || geometry.computeVertexNormals();
    const mesh = new ci(geometry, paint);
    mesh.receiveShadow = true, mesh.name = "border", scene.add(mesh);
  }
  function lnBorderCrown(pen, x, y, z, size, colour, random) {
    pen.mesh(va, x, y + 0.35 * size, z, 0.1 * size, 0.9 * size, 0.1 * size, 0x5b4632, 0, random());
    pen.mesh(Vn, x, y + 1.1 * size, z, 0.72 * size, 0.66 * size, 0.7 * size, colour, random(), random() * 6, 0, 0.16, 0.12);
    pen.mesh(Vn, x + (random() - 0.5) * size, y + 1.35 * size, z + (random() - 0.5) * size, 0.5 * size, 0.48 * size, 0.5 * size, colour.clone().multiplyScalar(1.16), random(), random() * 6, 0, 0.16, 0.12);
  }
  // Near and far trees need their own fade value, so the far copies get a twin of the shared landscape paint.
  function lnTreePaint(land, paint, far) {
    if (!far) return land.nearPaint = paint;
    return land.farPaint ??= land.tint(new Ms({ vertexColors: true, side: pn }));
  }
  // Grass sinks into the ground between spans 21 and 31. Trees cross-fade for a third of a second when the level changes.
  function lnLevel(land, camera, far) {
    const blade = camera ? 1 - Ie((camera.top * 2 - 21) / 10, 0, 1) : 1;
    for (const o of land.grass) o.visible = blade > 0.02 && !(far && land.quality === 0);
    if (land.level === undefined || !camera) land.level = far, land.levelAt = -9;
    if (land.level !== far) land.level = far, land.levelAt = performance.now();
    return far;
  }
  var lnSwap = 340;
  function lnTwin(land, group, far, count) {
    if (performance.now() - land.levelAt > lnSwap) return;
    const from = group.meshes[far], to = group.meshes[1 - far];
    to.instanceMatrix.array.set(from.instanceMatrix.array.subarray(0, count * 16)), to.count = count, to.visible = true, to.instanceMatrix.needsUpdate = true, to.boundingSphere = null;
  }
  function lnFadeTrees(land) {
    if (!land.nearPaint?.lnFade || !land.farPaint?.lnFade) return;
    const t = (performance.now() - land.levelAt) / lnSwap, near = land.nearPaint.lnFade, far = land.farPaint.lnFade;
    if (t < 1) {
      const k = Ie(land.level ? t : 1 - t, 0.004, 0.996);
      near.value = k, far.value = -k, land.swapping = true;
    } else if (land.swapping) {
      near.value = far.value = 0, land.swapping = false;
      for (const o of land.groups) o.meshes[1 - land.level].visible = false;
    }
  }
  // First lines of every landscape material: the level swap, and crowns that open up where they would hide a soldier.
  function lnOpen() {
    return `
          #ifdef WIND_GRASS
            normal*=faceDirection;
          #endif
          if(lnTree>.5){
            float lnDot=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
            if(lnFade>0.?lnDot<lnFade:(lnFade<0.&&lnDot>=-lnFade))discard;
            // Leaves and snow give way down to the lowest bough; the trunk stays, so a tree is never cut to a plate.
            #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
              bool lnBark=vColor.r>vColor.g*1.16&&vColor.r>vColor.b*1.25;
            #else
              const bool lnBark=false;
            #endif
            if(elevation>mix(lnBark?.45:.05,.12,min(1.,lnShy*4.))&&(!lnBark||elevation>.58||lnShy>.02)&&lnPatchBox.w>.5){
              vec2 lnUnder=mapXZ-lnEye.xz*(max(0.,elevation-.45)/lnEye.y);
              float lnHide=texture2D(lnPatch,(lnUnder-lnPatchBox.xy)/lnPatchBox.z).r;
              lnHide=max(lnHide,lnShy);
              if(lnHide>.02){
                vec4 lnLeaf=texture2D(fieldTexture,(mapXZ+elevation*vec2(.73,1.19))*.23);
                if(lnHide*1.12>.10+.62*lnDot+.40*lnLeaf.b)discard;
              }
            }
          }`;
  }

  // Where soldiers stand, as a small moving picture under the camera. Each soldier eases in and out, so nothing pops.
  var lnPatchN = 128;
  function lnPatches(view, dt) {
    const u = lnU(), g = view.game, box = u.lnPatchBox.value;
    if (view.view.span > 48) { box.w = 0; return; }
    const tex = u.lnPatch.value ??= Object.assign(new ns(new Uint8Array(lnPatchN * lnPatchN), lnPatchN, lnPatchN, No, On), { minFilter: Ji, magFilter: Ji }), d = tex.image.data;
    const camera = view.camera, size = 2 * Math.hypot(camera.right, camera.top / Math.sin(view.view.pitch)) + 5, cell = size / lnPatchN, x0 = Math.round((view.view.x - size / 2) / cell) * cell, z0 = Math.round((view.view.z - size / 2) / cell) * cell;
    if (view.lnFor !== g) view.lnFor = g, view.lnHere = new Map();
    const here = view.lnHere, step = Math.min(1, dt / 0.35);
    for (const h of here.values()) h.on = false;
    for (const [id, m] of view.models) {
      if (!m.visible) continue;
      const e = g.objects.get(id);
      if (e?.type !== "unit" || e.kind === "villager" || e.post || e.climb) continue;
      let h = here.get(id);
      h || here.set(id, h = { x: 0, z: 0, r: te[e.kind].role === "Siege" ? 1.7 : te[e.kind].mounted ? 1.35 : 1.02, w: 0 });
      h.x = m.position.x, h.z = m.position.z, h.on = true;
    }
    for (const p of qtFlag.spots) { // a pennon the player planted
      const key = "p" + Math.round(p.x * 4) + "/" + Math.round(p.z * 4), h = here.get(key) || { r: 1.25, w: 0 };
      here.set(key, h), h.x = p.x, h.z = p.z, h.on = true;
    }
    d.fill(0), box.set(x0, z0, size, 1);
    for (const [id, h] of here) {
      h.w = Math.min(1, Math.max(0, h.w + (h.on ? step : -step)));
      if (!h.w && !h.on) { here.delete(id); continue; }
      const cx = (h.x - x0) / cell - 0.5, cz = (h.z - z0) / cell - 0.5, r = h.r / cell;
      for (let j = Math.max(0, Math.ceil(cz - r)); j <= Math.min(lnPatchN - 1, cz + r); j++) for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(lnPatchN - 1, cx + r); i++) {
        const v = 255 * h.w * Math.min(1, 1.7 * (1 - ((i - cx) ** 2 + (j - cz) ** 2) / (r * r))), k = i + j * lnPatchN;
        v > d[k] && (d[k] = v);
      }
    }
    tex.needsUpdate = true;
  }

  // ----- Smoke, fire, dust and embers: one pool, one draw call. The graphics card moves every puff, so a puff costs work only when it is born. -----
  // Kinds: 0 smoke, 1 dust, 2 flame, 3 ember, 4 smoke lit from below by fire.
  var lnCap = 1500, lnWind = [0.86, 0.30];
  class LnAir {
    constructor(view) {
      this.view = view, this.scene = new Po(), this.dies = new Float32Array(lnCap), this.at = 0, this.live = 0;
      const plane = new jn(1, 1);
      this.data = ["lnA", "lnB", "lnC", "lnD"].map((name) => {
        const a = new Cl(new Float32Array(lnCap * 4), 4);
        return plane.setAttribute(name, a), a;
      });
      this.data[0].array.fill(-1e6);
      const u = this.uniforms = { noise: { value: m0 }, clock: { value: 0 }, wind: { value: new Pt(...lnWind) }, right: { value: new ie() }, up: { value: new ie() }, eye: { value: new ie() }, sun: { value: new ie() }, grow: { value: 1 }, pixel: { value: 0.03 }, depthField: { value: null }, image: { value: null }, texel: { value: new Pt() }, range: { value: 0 }, sunTint: { value: new et() }, dim: { value: 1 } };
      this.paint = new Qn({ uniforms: u, transparent: true, depthWrite: false, depthTest: true, blending: 5, blendEquation: 100, blendSrc: 201, blendDst: 205, vertexShader: `
        attribute vec4 lnA,lnB,lnC,lnD;
        uniform float clock,grow,pixel; uniform vec2 wind; uniform vec3 right,up;
        varying vec2 at; varying vec4 tint; varying vec3 look;
        void main(){
          float t=clock-lnA.w,age=t/lnB.w,kind=lnC.w,seed=lnC.z;
          at=position.xy*2.;tint=lnD;look=vec3(age,seed,kind);
          if(age<0.||age>=1.){gl_Position=vec4(0.,0.,9.,1.);return;}
          float slow=kind==1.?(1.-exp(-1.6*t))/1.6:t;
          vec3 p=lnA.xyz+lnB.xyz*slow;
          if(kind==0.||kind==4.){
            // Smoke leans further the higher it climbs, and slows as it cools.
            p.y-=lnB.y*.022*t*t;
            p.xz+=wind*(.10*t+.050*t*t)+vec2(sin(t*.9+seed*6.),cos(t*.7+seed*9.))*.05*t;
          }else if(kind==3.){
            p.xz+=wind*.42*t+vec2(sin(t*3.1+seed*40.),cos(t*2.6+seed*23.))*.22*min(1.,t);
          }else p.xz+=wind*.22*t;
          float size=mix(lnC.x,lnC.y,1.-(1.-age)*(1.-age));
          if(kind==3.)size=max(size*(1.-.6*age),pixel*2.2);else if(kind!=2.)size*=grow;
          float turn=kind==2.?0.:seed*6.28+(seed-.5)*t*.35,s=sin(turn),c=cos(turn);
          vec2 q=mat2(c,s,-s,c)*position.xy*size;
          if(kind==2.)q.y=q.y*1.75+size*.5;
          gl_Position=projectionMatrix*viewMatrix*vec4(p+right*q.x+up*q.y,1.);
          look.y=seed+turn*0.;at=kind==2.?at:mat2(c,s,-s,c)*at;
        }`, fragmentShader: `
        uniform sampler2D noise,depthField,image; uniform vec2 texel; uniform float range,clock,dim; uniform vec3 right,up,eye,sun,sunTint;
        varying vec2 at; varying vec4 tint; varying vec3 look;
        void main(){
          float age=look.x,seed=look.y,kind=look.z,r=length(at),a;
          vec3 c=tint.rgb;
          if(r>1.&&kind!=2.)discard;
          float air=1.;
          vec2 uv=gl_FragCoord.xy*texel;
          if(range>0.){
            air=clamp((texture2D(depthField,uv).r-gl_FragCoord.z)*range*(kind==2.||kind==3.?6.:1.5)+(kind==3.?.5:0.),0.,1.);
            if(air<=0.)discard;
          }
          if(kind==3.){
            a=smoothstep(1.,.1,r)*(1.-age*age)*(.72+.28*sin(clock*19.+seed*50.));
            gl_FragColor=vec4(mix(vec3(1.,.22,.03),vec3(1.,.74,.30),1.-age)*a*tint.a*air*1.5,a*.15);
          }else if(kind==2.){
            // Tongues of flame: a tapering body torn by noise that races upward.
            vec2 q=vec2(at.x,at.y*.5+.5);
            float up_=clock*(.34+.10*seed);
            vec4 n=texture2D(noise,vec2(q.x*.17+seed*.7,q.y*.15-up_)),m=texture2D(noise,vec2(q.x*.41+seed*.3,q.y*.33-up_*1.9));
            float x=q.x+((n.b-.5)*1.25+(m.b-.5)*.5)*q.y;
            float wide=.66*pow(1.-q.y,.72)*smoothstep(-.10,.16,q.y);
            float heat=1.-abs(x)/max(.03,wide)-(m.a-.42)*1.15*(.35+q.y)-(n.a-.45)*.9*q.y;
            heat=clamp(heat,0.,1.)*smoothstep(0.,.18,age)*(1.-smoothstep(.45,1.,age))*smoothstep(0.,.05,q.y)*(1.-smoothstep(.78,1.,q.y));
            vec3 fire=mix(vec3(.42,.035,.004),vec3(1.,.27,.022),smoothstep(.04,.34,heat));
            fire=mix(fire,vec3(1.,.66,.17),smoothstep(.36,.80,heat));
            a=smoothstep(.03,.20,heat)*tint.a*air;
            gl_FragColor=vec4(fire*a*1.08,a*.86);
          }else{
            vec4 n=texture2D(noise,at*.085+vec2(seed*3.7,seed*1.9-age*.11)),m=texture2D(noise,at*.21+vec2(seed*1.3,seed*5.1-age*.2));
            float billow=(n.b-.5)*1.05+(m.b-.5)*.55+(m.a-.5)*.12;
            float body=smoothstep(.96,.34,r+billow*.62+age*.06);
            a=body*smoothstep(0.,kind==1.?.10:.06,age)*pow(1.-age,kind==1.?1.3:.70)*tint.a*air;
            vec3 bump=normalize(vec3(at*.75+(n.rg-.5)*1.7+(m.rg-.5)*1.1,.55));
            vec3 l=vec3(dot(sun,right),dot(sun,up),dot(sun,eye));
            float lit=clamp(dot(bump,l)*.62+.42,0.,1.);
            c*=mix(vec3(.50,.56,.70),sunTint*1.12,lit);
            if(kind==1.)c*=1.22;
            if(kind!=1.)c=mix(c,vec3(.20,.20,.205)*mix(.55,1.1,lit),.75*smoothstep(.05,.8,age)*step(max(c.r,c.b),.3));
            if(kind==4.)c+=vec3(1.,.30,.05)*pow(1.-age,22.)*(.4+.6*n.b)*.42;
            gl_FragColor=vec4(c*a,a);
          }
          // Soldiers stay readable: smoke and dust thin out over them.
          if(range>0.&&kind!=3.)gl_FragColor*=1.-.72*clamp(texture2D(image,uv).a-1.,0.,1.);
          gl_FragColor*=dim;
          float k=gl_FragColor.a;
          gl_FragColor=sRGBTransferOETF(vec4(gl_FragColor.rgb/max(k,1e-4),k));
          gl_FragColor.rgb*=k;
        }` });
      this.mesh = new Ki(plane, this.paint, lnCap), this.mesh.frustumCulled = false, this.scene.add(this.mesh);
    }
    puff(kind, x, y, z, vx, vy, vz, life, from, to, colour, alpha, late = 0) {
      const now = this.now + late;
      let i = this.at, tries = 0;
      for (; this.dies[i] > this.now && tries < 60; tries++) i = (i + 1) % lnCap;
      if (tries === 60) return;
      this.at = (i + 1) % lnCap, this.dies[i] = now + life;
      const [a, b, c, d] = this.data, k = i * 4, t = lnTmp.setHex(colour);
      a.array.set([x, y, z, now], k), b.array.set([vx, vy, vz, life], k), c.array.set([from, to, Math.random(), kind], k), d.array.set([t.r, t.g, t.b, alpha], k);
      this.fresh = true;
    }
    clear() {
      this.dies.fill(0), this.data[0].array.fill(-1e6), this.fresh = true;
    }
    draw(view, time) {
      const u = this.uniforms, gl = view.gl, pipe = view.pipeline, camera = view.camera, target = pipe.target;
      if (this.fresh) for (const a of this.data) a.needsUpdate = true;
      this.fresh = false, u.clock.value = time;
      u.right.value.setFromMatrixColumn(camera.matrixWorld, 0), u.up.value.setFromMatrixColumn(camera.matrixWorld, 1), u.eye.value.setFromMatrixColumn(camera.matrixWorld, 2);
      u.sun.value.subVectors(view.sun.position, view.sun.target.position).normalize(), u.sunTint.value.copy(view.sun.color);
      u.grow.value = Ie(view.view.span / 30, 0.85, 1.7), u.pixel.value = view.view.span / view.height, u.range.value = target ? camera.far - camera.near : 0;
      u.depthField.value = target?.depthTexture || null, u.image.value = target?.texture || null, target && u.texel.value.set(1 / target.width, 1 / target.height);
      u.dim.value = target ? 1 : 0.8, this.paint.depthTest = !target;
      const clear = gl.autoClear;
      gl.autoClear = false;
      try { gl.render(this.scene, camera); } finally { gl.autoClear = clear; }
    }
  }

  // ----- Marks of war: one texture over the whole map. R scorch, G trodden ground, B craters, A heat. It fades by itself. -----
  class LnScars {
    constructor(view) {
      const g = view.game, k = Math.max(roadW, g.height) <= 160 ? 8 : Math.max(roadW, g.height) <= 260 ? 6 : 4;
      this.pipeline = view.pipeline, this.target = new Rn(roadW * k, g.height * k, { depthBuffer: false, generateMipmaps: false }), this.queue = [], this.faded = g.time, this.wide = 1 / k;
      this.camera = new gr(0, roadW, g.height, 0, -1, 1), this.scene = new Po(), this.cap = 256;
      const plane = new jn(1, 1);
      plane.setAttribute("spot", this.spot = new Cl(new Float32Array(this.cap * 4), 4)), plane.setAttribute("sort", this.sort = new Cl(new Float32Array(this.cap * 4), 4));
      const add = { transparent: true, depthTest: false, depthWrite: false, blending: 5, blendSrc: 201, blendDst: 201, blendSrcAlpha: 201, blendDstAlpha: 201 };
      this.mesh = new Ki(plane, new Qn({ ...add, blendEquation: 100, uniforms: { noise: { value: m0 } }, vertexShader: `
        attribute vec4 spot,sort; varying vec2 at; varying vec4 kind;
        void main(){at=position.xy*2.;kind=sort;float c=cos(spot.w),s=sin(spot.w);gl_Position=projectionMatrix*viewMatrix*vec4(spot.xy+mat2(c,s,-s,c)*position.xy*spot.z*2.,0.,1.);}`, fragmentShader: `
        uniform sampler2D noise; varying vec2 at; varying vec4 kind;
        void main(){
          float r=length(at),a=atan(at.y,at.x),seed=kind.z;
          if(r>1.)discard;
          float rag=texture2D(noise,at*.11+seed).b-.5,ray=texture2D(noise,vec2(a*.31+seed,seed*.7)).a-.5;
          vec4 c=vec4(0.);
          if(kind.x<.5)c.g=smoothstep(1.,.1,r+rag*.5);
          else if(kind.x<1.5)c.ra=vec2(smoothstep(1.,.25,r+rag*.75+ray*.35),smoothstep(.85,.1,r+rag*.8));
          else{
            float bowl=smoothstep(.55,.12,r+rag*.12);
            c.b=bowl*.62;c.r=.62*smoothstep(1.,.30,r+ray*1.05+rag*.3)*step(.0,1.-bowl*.6);c.g=.55*smoothstep(1.,.45,r+ray*.5);
          }
          gl_FragColor=c*vec4(kind.y,kind.y,kind.y,kind.w);
        }` }), this.cap), this.mesh.frustumCulled = false, this.scene.add(this.mesh);
      const quad = new ci(new jn(roadW, g.height).translate(roadW / 2, g.height / 2, 0), new Qn({ ...add, blendEquation: 102, uniforms: { less: { value: new Oi() } }, vertexShader: "void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec4 less;void main(){gl_FragColor=less;}" }));
      this.fader = new Po(), this.fade = quad.material.uniforms.less.value, this.fader.add(quad), this.empty = true;
    }
    stamp(kind, x, z, size, strength, heat = 0) {
      this.queue.length < 2000 && this.queue.push([x, z, size, Math.random() * 6.28, kind, strength, Math.random() * 7, heat]);
    }
    draw(view) {
      const g = view.game, gl = view.gl;
      let wipe = 0;
      if (g.time - this.faded > 2) wipe = Math.min(200, Math.floor((g.time - this.faded) / 2)), this.faded += wipe * 2;
      if (!this.queue.length && !wipe && !this.empty) return;
      const old = gl.getRenderTarget(), auto = gl.autoClear, reset = gl.info.autoReset;
      gl.setRenderTarget(this.target), gl.autoClear = false, gl.info.autoReset = false;
      try {
        if (this.empty) { const c = gl.getClearColor(new et()), a = gl.getClearAlpha(); gl.setClearColor(0, 0), gl.clear(), gl.setClearColor(c, a), this.empty = false; }
        // Out of 255 every two seconds: scorch lasts about nine minutes, trodden ground four, heat one.
        if (wipe) this.fade.set(wipe / 255, 2 * wipe / 255, wipe / 255, 8 * wipe / 255), gl.render(this.fader, this.camera);
        while (this.queue.length) {
          const some = this.queue.splice(0, this.cap);
          some.forEach((q, i) => { this.spot.array.set(q.slice(0, 4), i * 4), this.sort.array.set(q.slice(4), i * 4); });
          this.mesh.count = some.length, this.spot.needsUpdate = this.sort.needsUpdate = true, gl.render(this.scene, this.camera);
        }
      } finally { gl.setRenderTarget(old), gl.autoClear = auto, gl.info.autoReset = reset; }
    }
    dispose() {
      this.target.dispose(), C0(this.scene), C0(this.fader);
    }
  }

  // ----- Birds: a flock lifts from the trees when steel meets nearby, and now and then on a quiet day -----
  class LnBirds {
    constructor() {
      const wing = new li();
      wing.setAttribute("position", new qt([0, 0, 0.09, 0.17, 0, 0.05, 0.10, 0, -0.07, 0.17, 0, 0.05, 0.40, 0, -0.08, 0.10, 0, -0.07, 0, 0, 0.09, -0.10, 0, -0.07, -0.17, 0, 0.05, -0.17, 0, 0.05, -0.10, 0, -0.07, -0.40, 0, -0.08, 0, 0, 0.17, 0.035, 0, -0.14, -0.035, 0, -0.14], 3));
      this.cap = 90, this.at = 0;
      wing.setAttribute("from", this.from = new Cl(new Float32Array(this.cap * 4).fill(-1e6), 4)), wing.setAttribute("way", this.way = new Cl(new Float32Array(this.cap * 4), 4));
      this.clock = { value: 0 };
      this.mesh = new Ki(wing, new Qn({ side: pn, uniforms: { clock: this.clock, colour: { value: new et(0x2b2a2c) } }, vertexShader: `
        attribute vec4 from,way; uniform float clock; varying float tone;
        void main(){
          float t=clock-from.w,life=way.w,seed=fract(from.x*3.7+from.z*1.3);
          if(t<0.||t>life){gl_Position=vec4(0.,0.,9.,1.);return;}
          vec2 f=normalize(way.xz);
          float beat=sin(t*(17.+5.*seed)+seed*40.),glide=smoothstep(.2,.8,sin(t*.9+seed*9.));
          tone=.35+.65*smoothstep(.06,.36,abs(position.x))+.25*seed;
          vec3 p=position*(.60+.16*seed)*smoothstep(0.,.25,t)*(1.-smoothstep(life-1.6,life,t));
          p.y+=abs(p.x)*mix(beat,.35,glide)*1.05;
          vec3 at=from.xyz+vec3(way.x,0.,way.z)*t+vec3(f.y,0.,-f.x)*sin(t*1.1+seed*7.)*.5;
          at.y+=way.y*(1.-exp(-.55*t))/.55+.16*beat*(1.-glide);
          vec3 q=vec3(p.x*f.y+p.z*f.x,p.y,-p.x*f.x+p.z*f.y);
          gl_Position=projectionMatrix*viewMatrix*vec4(at+q,1.);
        }`, fragmentShader: "uniform vec3 colour;varying float tone;void main(){gl_FragColor=vec4(mix(colour,vec3(.20,.19,.18),tone*.75),1.);\n#include <colorspace_fragment>\n}" }), this.cap);
      this.mesh.frustumCulled = false, this.mesh.castShadow = false;
    }
    fly(time, x, y, z, angle, speed) {
      const i = this.at * 4;
      this.at = (this.at + 1) % this.cap;
      this.from.array.set([x, y, z, time], i), this.way.array.set([Math.sin(angle) * speed, 2.1 + Math.random() * 0.9, Math.cos(angle) * speed, 3.6 + Math.random() * 1.2], i), this.from.needsUpdate = this.way.needsUpdate = true;
    }
    flock(view, tree, angle, n) {
      for (let i = 0; i < n; i++) this.fly(view.time + Math.random() * 0.7, tree.x + (Math.random() - 0.5) * 1.5, 1.7 + Math.random(), tree.z + (Math.random() - 0.5) * 1.5, angle + (Math.random() - 0.5) * 0.5, 3.4 + Math.random() * 1.2);
    }
  }

  // ----- The running state of one view -----
  function lnState(view) {
    let s = view.ln;
    if (s?.scene === view.scene && s.game === view.game) return s;
    s?.scars.dispose(), s?.air.scene && C0(s.air.scene);
    s = view.ln = { game: view.game, scene: view.scene, air: new LnAir(view), scars: new LnScars(view), birds: new LnBirds(), fires: new Map(), ghosts: new Map(), looks: new Map(), ruins: new Map(), beat: -1, due: 0, quiet: 12, flocks: new Map() };
    view.scene.background?.set?.(0x121e25), s.air.now = view.game.time, view.scene.add(s.birds.mesh);
    for (const m of view.game.war?.land?.s || []) lnMark(s, m, view.game.time);
    return s;
  }
  // Large marks are kept with the match: [x*10, z*10, radius*10, kind, time]. Trodden ground is not worth the space.
  function lnMark(s, [x, z, r, kind, at], now) {
    const left = 1 - (now - at) / 510;
    left > 0.05 && s.scars.stamp(kind, x / 10, z / 10, r / 10, left, now - at < 20 ? 0.9 : 0);
  }
  function lnScarred(view, kind, x, z, r) {
    const g = view.game, keep = g.war.land ??= { s: [] }, m = [Math.round(x * 10), Math.round(z * 10), Math.round(r * 10), kind, Math.round(g.time)];
    keep.s = keep.s.filter((o) => g.time - o[4] < 500), keep.s.push(m), keep.s.length > 80 && keep.s.shift();
    lnMark(lnState(view), m, g.time);
  }

  // What burns: every damaged building the player can see, and those he saw burning a moment ago.
  function lnCheckFires(view, s) {
    const g = view.game;
    for (const f of s.fires.values()) f.on = false;
    for (const b of g.buildings) {
      if (!b.done || b.hp >= b.max * 0.72 || b.hp <= 0 || !g.seen(b)) continue;
      let f = s.fires.get(b.id);
      f || s.fires.set(b.id, f = { x: b.x, z: b.z, size: b.size, high: Math.max(0.5, cb(b) * 0.8), due: 0, lick: 0, glow: 0, marks: 0 });
      f.on = true, f.last = g.time, f.heat = Ie((0.58 - b.hp / b.max) * 2.2, 0, 1), f.wear = Ie((0.74 - b.hp / b.max) * 2.4, 0.12, 1);
      const m = view.models.get(b.id);
      m?.visible && (f.vents = m.userData.vents ??= D6(b, m));
    }
    for (const [id, f] of s.fires) !f.on && (g.time - f.last > 25 || g.visible[Le(f.x, f.z)]) && s.fires.delete(id);
    for (const r of g.ruins) !s.ruins.has(r.id) && g.time - r.at < 100 && g.visible[Le(r.x, r.z)] && s.ruins.set(r.id, { x: r.x, z: r.z, size: r.size, at: r.at, due: 0 });
    for (const [id, r] of s.ruins) (g.time - r.at > 105 || g.visible[Le(r.x, r.z)] && !g.ruins.some((o) => o.id === id)) && s.ruins.delete(id);
  }
  function lnBlaze(view, s, dt) {
    const air = s.air, half = view.quality === 0 ? 0.7 : 1, night = view.game.options.map === "caldera" ? 1.7 : 1;
    const fires = [...s.fires.values()].sort((a, b) => b.size * (0.3 + b.heat) - a.size * (0.3 + a.heat)).slice(0, 16), room = Math.min(1, 9 / Math.max(1, fires.length)) * half;
    for (const f of fires) {
      const spots = f.vents || [{ x: f.x, z: f.z, high: f.high }], n = Math.min(spots.length, f.heat > 0.6 ? 4 : f.heat > 0.2 ? 2 : 1), big = Ie(f.size * 0.24 + 0.32, 0.6, 1.5);
      // The column. Hotter fires make darker, taller smoke.
      for (f.due += dt * (0.7 + 1.9 * f.wear) * (f.size > 1 ? 1 : 0.45) * room; f.due > 1; f.due--) {
        const v = spots[Math.floor(Math.random() * n)], hot = f.heat, tall = 1.0 + 0.75 * hot, life = (7 + 8 * hot) * (0.85 + 0.3 * Math.random());
        air.puff(hot > 0.08 ? 4 : 0, v.x + (Math.random() - 0.5) * big * 0.5, v.high + 0.25 + big * 0.5 * hot, v.z + (Math.random() - 0.5) * big * 0.5, 0, tall * (0.9 + 0.35 * Math.random()), 0, life, big * 0.75, big * (2.4 + 2.2 * hot), hot > 0.45 ? 0x2a2624 : hot > 0.1 ? 0x47413c : 0x9a958e, 0.36 + 0.42 * hot);
      }
      if (f.heat <= 0) continue;
      for (f.lick += dt * n * 8.5 * room; f.lick > 1; f.lick--) {
        const v = spots[Math.floor(Math.random() * n)], w = big * (0.55 + 0.55 * f.heat) * (0.6 + 0.6 * Math.random());
        air.puff(2, v.x + (Math.random() - 0.5) * big * 0.62, Math.max(0.05, v.high - 0.12), v.z + (Math.random() - 0.5) * big * 0.62, 0, 0.25, 0, 0.6 + 0.4 * Math.random(), w, w * 1.1, 0xffffff, 0.92);
      }
      for (f.glow += dt * (1.2 + 4 * f.heat) * room * night; f.glow > 1; f.glow--) {
        const v = spots[Math.floor(Math.random() * n)];
        air.puff(3, v.x + (Math.random() - 0.5) * big, v.high + 0.3, v.z + (Math.random() - 0.5) * big, (Math.random() - 0.5) * 0.4, 0.9 + Math.random() * 0.9, (Math.random() - 0.5) * 0.4, 1.6 + 1.7 * Math.random(), 0.085, 0.05, 0xffffff, 1);
      }
      if (f.on && f.heat > 0.25 * (f.marks + 1) && f.marks < 3) f.marks++, s.scars.stamp(1, f.x + (Math.random() - 0.5) * f.size * 0.7, f.z + (Math.random() - 0.5) * f.size * 0.7, f.size * 0.62, 0.42, 0);
    }
    for (const r of s.ruins.values()) {
      const t = view.game.time - r.at, k = 1 - t / 105, big = Ie(r.size * 0.24 + 0.3, 0.5, 1.4);
      if (t < 0.6) continue;
      for (r.due += dt * (0.5 + 1.5 * k) * half * (r.size > 1 ? 1 : 0.4); r.due > 1; r.due--) {
        const x = r.x + (Math.random() - 0.5) * r.size * 0.6, z = r.z + (Math.random() - 0.5) * r.size * 0.6;
        air.puff(k > 0.75 ? 4 : 0, x, 0.25, z, 0, 0.55 + 0.35 * k, 0, 5 + 5 * k, big * 0.45, big * (1.3 + k), k > 0.6 ? 0x35302d : 0x77716b, 0.16 + 0.26 * k);
        k > 0.35 && Math.random() < 0.8 * night && air.puff(3, x, 0.2, z, 0, 0.7 + Math.random() * 0.5, 0, 1.4 + Math.random(), 0.07, 0.04, 0xffffff, 0.9);
        k > 0.6 && Math.random() < 0.55 && air.puff(2, x, 0.04, z, 0, 0.1, 0, 0.8, big * 0.5, big * 0.4, 0xffffff, 0.8);
      }
    }
    // The eight strongest fires near the camera light the ground around them.
    const u = lnU(), list = [];
    for (const f of fires) f.heat > 0.05 && list.push([f.x, (f.vents?.[0].high ?? f.high) + 0.35, f.z, (0.35 + 0.9 * f.heat) * Ie(f.size * 0.4, 0.5, 1.5)]);
    for (const r of s.ruins.values()) { const k = 1 - (view.game.time - r.at) / 45; k > 0 && list.push([r.x, 0.5, r.z, 0.7 * k * Ie(r.size * 0.4, 0.4, 1.3)]); }
    const { x, z } = view.view, far = (f) => (f[0] - x) ** 2 + (f[2] - z) ** 2;
    list.sort((a, b) => far(a) - far(b)), list.length = Math.min(8, list.length), list.forEach((f, i) => u.lnFires.value[i].set(...f)), u.lnFireCount.value = list.length;
  }

  // Dust over columns on the march and over a press of men, birds out of the trees near a fight. The ground under them: 05r-wear.js.
  function lnTread(view, s) {
    const g = view.game, look = lnLooks[g.options.map] || lnLooks.river, air = s.air, cells = new Map(), snow = g.options.map === "fjord";
    for (const u of g.units) {
      if (u.post || u.climb || u.hp <= 0 || !g.seen(u) || !view.inFrame(u, 9)) continue;
      const dx = u.x - u.px, dz = u.z - u.pz, moving = dx * dx + dz * dz > 0.0012, fighting = !!u.swing;
      if (!moving && !fighting) continue;
      const d = te[u.kind], w = d.role === "Siege" ? 3 : d.mounted ? 2 : 1, key = (u.x / 3.5 | 0) * 4096 + (u.z / 3.5 | 0);
      let c = cells.get(key);
      c || cells.set(key, c = { x: 0, z: 0, n: 0, march: 0, fight: 0, dx: 0, dz: 0 });
      c.x += u.x, c.z += u.z, c.n++, fighting ? c.fight += w : (c.march += w, c.dx += dx, c.dz += dz);
    }
    let press = null;
    for (const c of cells.values()) {
      const x = c.x / c.n, z = c.z / c.n, dry = snow ? 0.7 : 1;
      if (c.fight >= 3 && (!press || c.fight > press.fight)) press = { x, z, fight: c.fight };
      const n = c.fight >= 4 ? 1 + Math.min(2, c.fight / 6) : c.march >= 4 ? Math.min(3, c.march / 4) : 0;
      for (let i = 0; i < n; i++) {
        const fight = c.fight >= 4, r = 1.4, pace = Math.hypot(c.dx, c.dz) || 1, back = fight ? 0 : 1.6; // a column trails its dust
        air.puff(1, x - c.dx / pace * back + (Math.random() - 0.5) * 2 * r, 0.30, z - c.dz / pace * back + (Math.random() - 0.5) * 2 * r, -c.dx / c.n * 3 + (Math.random() - 0.5) * 0.5, 0.20 + 0.22 * Math.random(), -c.dz / c.n * 3 + (Math.random() - 0.5) * 0.5, 2.6 + 2.0 * Math.random(), 0.8, fight ? 3.2 : 2.9, look.dust, (fight ? 0.36 : 0.33) * dry, Math.random() * 0.3);
      }
    }
    if (press) {
      const key = (press.x >> 4) + "/" + (press.z >> 4);
      if (!(g.time - s.flocks.get(key) < 150) && !(g.time - s.flocks.get("last") < 40)) lnStartle(view, s, press, 9, 1, 4) && (s.flocks.set(key, g.time), s.flocks.set("last", g.time));
      s.quiet = 30;
    } else if ((s.quiet -= 0.3) < 0) s.quiet = 26 + Math.random() * 30, lnStartle(view, s, { x: view.view.x, z: view.view.z }, 16, 1, 2);
  }
  function lnStartle(view, s, from, reach, flocks, n) {
    const g = view.game, trees = g.nodes.filter((o) => o.kind === "wood" && o.amount && (o.x - from.x) ** 2 + (o.z - from.z) ** 2 < reach * reach && g.visible[Le(o.x, o.z)]);
    if (trees.length < 3 || view.view.span > 60) return false;
    for (let i = 0; i < flocks; i++) {
      const t = trees[Math.floor(Math.random() * trees.length)];
      s.birds.flock(view, t, Math.atan2(t.x - from.x, t.z - from.z) + (Math.random() - 0.5) * 0.6, n + Math.floor(Math.random() * 3));
    }
    return true;
  }

  // Rival buildings the player remembers stay on the map. The fog pass turns them into a quiet drawing.
  function lnMemories(view, s) {
    const g = view.game, seen = gwIntel(g, 0).b, plain = !view.pipeline.target;
    for (const [id, m] of s.ghosts) (!seen[id] || m.plain !== plain) && (m.model.removeFromParent(), s.ghosts.delete(id));
    if (g.spectating) return;
    for (const id in seen) {
      const b = seen[id], real = g.objects.get(Number(id)), now = real && real.hp > 0 && g.seen(real);
      let m = s.ghosts.get(id);
      if (now) s.looks.set(id, { rot: real.rot || 0, tier: nu(g, real), upgrade: real.upgrade || "", model: real.outpost != null ? mxModel(g, real) : b.kind });
      if (now || real?.site || g.sites.some((o) => o.x === b.x && o.z === b.z) || !view.inFrame(b, b.size + 5)) { m && (m.model.visible = false); continue; }
      const team = g.teams[b.team], look = s.looks.get(id) || { rot: real?.rot || 0, tier: 0, upgrade: "", model: b.kind }, age = Ie(gwIntel(g, 0).t[b.team]?.age || 1, 1, 4);
      if (!m || m.age !== age || m.team !== b.team) {
        m?.model.removeFromParent();
        const model = Zl(look.model, team.faction, age, E0(team), Number(id), look.tier, look.upgrade);
        model.position.set(b.x, 0.012, b.z), model.rotation.y = look.rot * Math.PI / 2;
        if (plain) { const paint = s.memory ??= view.land.tint(new Ms({ vertexColors: true, side: pn, color: 0xb9b2a4 })); model.traverse((o) => { o.isMesh && (o.material = paint); }); }
        view.scene.add(model), s.ghosts.set(id, m = { model, age, team: b.team, plain });
      }
      m.model.visible = true;
    }
  }
  // Smoke over a living town: thin wisps that lean with the wind.
  function lnChimneys(view, s, dt) {
    if (view.view.span > 60) return;
    const g = view.game, puff = (x, y, z, k) => s.air.puff(0, x, y, z, 0, 0.42 + 0.1 * Math.random(), 0, 4.2 + 1.8 * Math.random(), 0.22, 1.05 * k, 0xe2dfda, 0.50, Math.random() * 0.4);
    const from = (model, x, z, turn, k) => {
      for (const [a, y, b] of model.userData.smoke || []) Math.random() < dt * 1.5 * k && puff(x + a * Math.cos(turn) + b * Math.sin(turn), y + 0.05, z + b * Math.cos(turn) - a * Math.sin(turn), k);
    };
    for (const b of g.buildings) {
      const m = b.done && b.hp > b.max * 0.72 && view.models.get(b.id);
      m && m.visible && from(m, b.x, b.z, m.rotation.y, 1);
    }
    for (const v of g.sites) {
      const a = view.villages.get(v.id);
      if (a?.visible && g.visible[Le(v.x, v.z)]) for (const l of v.lots) from(a.children[l.variant], l.x, l.z, 0, 0.9);
    }
  }

  gwOn("land", {
    init(g, saved) {
      const s = Array.isArray(saved?.s) ? saved.s.filter((m) => Array.isArray(m) && m.length === 5 && m.every(Number.isFinite) && (m[3] === 1 || m[3] === 2) && m[2] > 0 && m[2] < 80).slice(-80) : [];
      s.length ? g.war.land = { s } : delete g.war.land;
    },
    pack: (g) => g.war.land?.s?.length ? g.war.land : undefined,
    install() {
      const style = document.createElement("style");
      style.textContent = `#shade{background:radial-gradient(ellipse at 50% 46%,transparent 62%,#0d161816 86%,#0912183a 114%),linear-gradient(#0610182b,transparent 13%,transparent 82%,#07131a30)}`;
      document.head.append(style);
    },
    effect(view, e) {
      const g = view.game;
      if (e.x === undefined || !gi(e.x, e.z, g.height) || !g.visible[Le(e.x, e.z)]) return;
      if (e.name === "collapse") {
        const size = g.ruins.find((r) => r.id === e.id)?.size || 1.4;
        lnScarred(view, 1, e.x, e.z, size * (size > 1 ? 0.95 : 1.1));
      } else if (e.name === "blast" && e.fx && e.fx.style !== "bolt" && e.fx.result !== "structure") lnScarred(view, 2, e.fx.x, e.fx.z, e.fx.style === "powder" ? 0.95 : 1.25);
    },
    scene(view, app, tools, time, dt) {
      const s = lnState(view), g = view.game;
      if (s.scars.pipeline !== view.pipeline) { s.scars.dispose(), s.scars = new LnScars(view); for (const m of g.war.land?.s || []) lnMark(s, m, g.time); }
      lnPatches(view, dt || 0.016), lnFadeTrees(view.land);
      if (time < s.air.now - 0.5 || time > s.air.now + 30) s.air.clear();
      s.air.now = time, s.birds.clock.value = time;
      if (s.beat !== g.ticks) {
        s.beat = g.ticks;
        g.ticks % 3 === 0 && lnCheckFires(view, s), g.ticks % 3 === 1 && dt > 0 && lnTread(view, s);
      }
      lnMemories(view, s);
      if (dt > 0) lnBlaze(view, s, Math.min(dt, 0.2)), lnChimneys(view, s, Math.min(dt, 0.2));
      lnU().lnMode.value = view.pipeline.target ? 1 : 0;
      s.scars.draw(view), lnU().lnScar.value = s.scars.target.texture;
    },
    after(view, app, time) {
      view.ln?.air.draw(view, time);
    },
  });

  // Called by the landscape once a frame, before anything is drawn.
  function lnFrame(land, camera, time) {
    const u = lnU();
    if (land.veilAt < 0) land.veilAt = time;
    u.lnMix.value = Math.min(1, Math.max(0, (time - land.veilAt) / 0.5)), u.lnTime.value = time, u.lnVeil.value = land.veil;
    if (!camera) return;
    u.lnEye.value.setFromMatrixColumn(camera.matrixWorld, 2);
    const span = camera.top * 2;
    u.lnNear.value = 1 - Ie((span - 13) / 24, 0, 1), u.lnBlade.value = 1 - Ie((span - 21) / 10, 0, 1), u.lnPixel.value = span / Math.max(300, window.innerHeight);
  }
  // The old puffs and flames in the building loop step aside while this system runs.
  function lnOn(view) {
    return !!view.ln && !!gwHooks.scene?.some((m) => m.key === "land");
  }

  // Water: clear over the shallows, deep further out, small waves that lap at the shore, a few glints instead of a storm of them.
  function lnWater() {
    return `
      void main(){
        float sun=1.;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          DirectionalLightShadow s=directionalLightShadows[0];
          sun=getShadow(directionalShadowMap[0],s.shadowMapSize,s.shadowIntensity,s.shadowBias,s.shadowRadius,vDirectionalShadowCoord[0]);
        #endif
        vec3 eye=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
        vec2 flow=vec2(-clock*.012,clock*.005);
        vec4 swell=texture2D(ripples,world*vec2(.031,.071)+flow*.5);
        vec4 longWave=texture2D(ripples,mat2(.94,.34,-.34,.94)*world*vec2(.063,.118)+flow);
        vec4 chop=texture2D(ripples,mat2(.82,-.57,.57,.82)*world*vec2(.121,.203)-flow.yx*1.3+longWave.bg*.02);
        vec2 slope=(swell.rg-.5)*.45+(longWave.rg-.5)*.62+(chop.rg-.5)*.40;
        vec3 n=normalize(vec3(slope.x*.52,1.,slope.y*.80));
        float shoal=depth+(longWave.b-.5)*.22+(chop.a-.5)*.07;
        vec3 skyRay=reflect(-eye,n);
        float fresnel=.05+.72*pow(1.-max(.0,dot(n,eye)),4.);
        float clouds=textureLod(ripples,world*.021+skyRay.xz*.11+flow*.3,1.5).b;
        vec3 sky=mix(vec3(.90,.93,.96),vec3(.24,.52,.86),clamp(skyRay.y,0.,1.))*(.72+.62*clouds);
        vec3 bed=mix(clearWater*1.18+vec3(.055,.050,.022),mix(clearWater,deep,.60),smoothstep(-.05,.95,shoal));
        bed=mix(bed,deep,smoothstep(.7,3.4,shoal)*.82);
        bed*=.90+.34*(longWave.b-.5)+.22*(swell.b-.5);
        float net=1.-smoothstep(.008,.085,abs(longWave.a+chop.b-1.02));
        bed+=vec3(.075,.090,.056)*net*(1.-smoothstep(.1,1.5,shoal))*sun;
        vec3 c=mix(bed,sky,fresnel)*mix(vec3(.62,.72,.86),mix(vec3(.98,1.05,1.10),sunTint,.35),sun);
        // Laps run in to the shore, break into lace and slide back.
        float lap=fract(shoal*1.35+clock*.115+swell.b*.6),near_=1.-smoothstep(.10,.92,shoal);
        float crest=smoothstep(.80,.96,lap)*(1.-smoothstep(.96,1.,lap))*near_*smoothstep(.34,.62,chop.a*.6+longWave.b*.5);
        float rim=1.-smoothstep(.0,.085+.05*sin(clock*.8+swell.b*9.),shoal);
        float foam=clamp(rim*(.55+.6*chop.a)+crest*.75,0.,1.);
        c=mix(c,vec3(.80,.87,.88)*mix(.62,1.,sun),foam*.80);
        float glint=smoothstep(.80,.93,chop.g)*smoothstep(.56,.76,longWave.b)*lnNear;
        c+=sunTint*sun*(.62*specularWater(n,eye)+.34*glint);
        if(lnMode<.5)c=lnShoulder(lnVeiled(c,lnSight(world,ripples),world,0.,ripples));
        gl_FragColor=vec4(c,lnMode<.5?1.:.42+n.z*.37);`;
  }

  // A village nobody has found yet stays off the map.
  function lnKnown(g, site) {
    return !!g.explored[Le(site.x, site.z)] || site.lots.some((l) => g.explored[Le(l.x, l.z)]);
  }
  // Gold, stone and berries in unknown land are not on the chart either: finding them is the scouts' work.
  function lnHidden() {
    return `
        #ifdef USE_INSTANCING
          #ifndef WIND_GRASS
            if(instanceMatrix[1].x<0.&&texture2D(lnVeil,instanceMatrix[3].xz/vec2(textureSize(lnVeil,0))).g<.2)gl_Position=vec4(0.,0.,9.,1.);
          #endif
        #endif`;
  }

  // A tree that covers a soldier also thins as a whole, so no torn half of a crown is left standing.
  function lnTreeShy() {
    return `if(lnPatchBox.w>.5&&instanceMatrix[1].x>0.){
            vec2 lnAt=(instanceMatrix[3].xz-lnEye.xz*(1.05/lnEye.y)-lnPatchBox.xy)/lnPatchBox.z,lnO=vec2(.62/lnPatchBox.z,0.);
            lnShy=.30*(texture2D(lnPatch,lnAt).r+texture2D(lnPatch,lnAt+lnO).r+texture2D(lnPatch,lnAt-lnO).r+texture2D(lnPatch,lnAt+lnO.yx).r+texture2D(lnPatch,lnAt-lnO.yx).r);
            lnShy=min(.80,lnShy);
          }`;
  }
