  // ===== Far detail: what the land is made of when you stand back =====
  // 1. Trees, ore and grass thin out one by one instead of all at once.
  // 2. The sheet: a painted campaign map laid over the ground, with the land each realm holds and the living front.
  // 3. Shadows that fit any span, and stand still once the soldiers have become symbols.
  // Everything here is view only. Land held comes from gwFront(g, 0): what the player's side believes.

  var tfHash = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  // Reach: the span this view would have on a 900 px high window, so one number means one size in pixels.
  function tfReach(v) {
    return v.view.span * Ie(900 / v.height, 0.8, 1.2);
  }
  // Eased 0..1 between two spans, even per wheel notch.
  function tfFade(a, b, span) {
    const x = Ie(Math.log(span / a) / Math.log(b / a), 0, 1);
    return x * x * (3 - 2 * x);
  }

  // ----- Soldiers melt away under their symbols -----
  var tfModel = { value: 1 };
  if (typeof Y4 !== "undefined") {
    const before = Y4.onBeforeCompile, key = Y4.customProgramCacheKey;
    Y4.onBeforeCompile = function (s, r) {
      before.call(this, s, r);
      s.uniforms.tfModel = tfModel;
      s.fragmentShader = "uniform float tfModel;\n" + s.fragmentShader.replace("void main() {", `void main() {
        if(tfModel<.999&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>=tfModel)discard;`);
    };
    Y4.customProgramCacheKey = function () { return key.call(this) + "-far"; };
  }
  // The unit loop of k0.draw asks for its list here. Empty once every soldier is a symbol.
  var tfNone = [];
  function tfUnits(v, g, alpha) {
    v.alpha = alpha;
    const R = tfReach(v);
    tfModel.value = 1 - tfFade(44, 57, R);
    if (tfModel.value > 0) return v.tfHidden = false, g.units;
    if (!v.tfHidden) {
      v.tfHidden = true;
      for (const [id, m] of v.models) g.get(id)?.type === "unit" && (m.visible = false);
    }
    return tfNone;
  }

  // ----- Trees, ore and grass -----
  // Near, far and clump. Every tree has its own switching distance, so no zoom step changes the whole wood.
  var tfTree = { value: 1 }, tfGrass = { value: 1 }, tfMatrix = new St();
  function tfClump(source, wood) {
    // A light stand-in with the outline and colours of the far tree: six sides, five rings.
    const p = source.attributes.position, c = source.attributes.color, rings = 5, sides = 7, box = [1e9, -1e9];
    for (let i = 0; i < p.count; i++) box[0] = Math.min(box[0], p.getY(i)), box[1] = Math.max(box[1], p.getY(i));
    const base = Math.max(0, box[0]), high = Math.max(0.1, box[1] - base), ring = Array.from({ length: rings }, () => ({ r: 0.02, x: 0, z: 0, n: 0, c: [0, 0, 0] }));
    for (let i = 0; i < p.count; i++) {
      const k = Ie(Math.floor((p.getY(i) - base) / high * rings), 0, rings - 1), q = ring[k];
      // Leaves stand further out than the trunk: weigh the colour by that.
      const w = p.getX(i) ** 2 + p.getZ(i) ** 2 + 1e-4;
      q.x += p.getX(i), q.z += p.getZ(i), q.n++, q.w = (q.w || 0) + w, q.c[0] += c.getX(i) * w, q.c[1] += c.getY(i) * w, q.c[2] += c.getZ(i) * w;
    }
    for (const q of ring) if (q.n) q.x /= q.n, q.z /= q.n, q.c = q.c.map((x) => x / q.w);
    for (let i = 0; i < p.count; i++) {
      const q = ring[Ie(Math.floor((p.getY(i) - base) / high * rings), 0, rings - 1)];
      q.r = Math.max(q.r, Math.hypot(p.getX(i) - q.x, p.getZ(i) - q.z) * 0.94);
    }
    // Solid crowns read browner than loose leaves: lean the colour back to green.
    if (wood) for (const q of ring) q.c = [q.c[0] * 0.92, q.c[1] * 1.24, q.c[2] * 0.95];
    for (let k = 1; k < rings; k++) ring[k].n || (ring[k] = { ...ring[k - 1] });
    const xyz = [], rgb = [], at = (k, j) => {
      const q = ring[Math.min(k, rings - 1)], a = (j + k * 0.5) / sides * Math.PI * 2, r = (k === rings ? q.r * 0.25 : q.r) * (wood ? 0.84 + 0.3 * tfHash(k * 13 + j % sides * 5) : 1);
      return [q.x + Math.cos(a) * r, base + high * Math.min(1, (k + 0.35) / rings), q.z + Math.sin(a) * r];
    }, put = (k, light, ...v) => {
      for (const q of v) xyz.push(...q), rgb.push(...ring[Math.min(k, rings - 1)].c.map((x) => x * light));
    };
    for (let k = 0; k < rings; k++) for (let j = 0; j < sides; j++) {
      const light = 0.9 + 0.2 * tfHash(k * 7 + j * 3), a = at(k, j), b = at(k, j + 1), d = at(k + 1, j), e = at(k + 1, j + 1);
      put(k, light, a, d, b), put(k, light * 1.05, b, d, e);
    }
    for (let j = 0; j < sides; j++) put(rings - 1, 1.15, at(rings, j), [ring[rings - 1].x, base + high, ring[rings - 1].z], at(rings, j + 1));
    const g = new li();
    const mid = base + high * 0.42, up = [];
    for (let i = 0; i < xyz.length; i += 3) {
      const x = xyz[i], y = (xyz[i + 1] - mid) * 1.15 + 0.12, z = xyz[i + 2], l = Math.hypot(x, y, z) || 1;
      up.push(x / l, y / l, z / l);
    }
    g.setAttribute("position", new qt(xyz, 3)), g.setAttribute("normal", new qt(up, 3)), g.setAttribute("color", new qt(rgb, 3));
    return g;
  }
  function tfFarWood(land) {
    const paint = land.tint(new Ms({ vertexColors: true, side: pn, transparent: true })), tint = paint.onBeforeCompile;
    paint.onBeforeCompile = (s, r) => {
      tint.call(paint, s, r), s.uniforms.tfTree = tfTree;
      // Leaves: light and dark flecks, darker towards the foot, so a clump reads like the full tree.
      s.fragmentShader = "uniform float tfTree;\n" + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        diffuseColor.a*=tfTree;
        vec2 leafAt=mapXZ*.47+elevation*vec2(.31,.23);
        diffuseColor.rgb*=(.40+.17*smoothstep(.3,2.2,elevation))*(.35+.9*texture2D(fieldTexture,leafAt).a+.42*smoothstep(.35,.7,texture2D(fieldTexture,leafAt*.31).a));`);
      s.vertexShader = "uniform float tfTree;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed*=.8+.2*tfTree;");
    };
    paint.customProgramCacheKey = () => "crownvale-far-wood";
    for (const o of land.groups) {
      const m = o.clump = new Ki(tfClump(o.meshes[1].geometry, o.items[0].node.kind === "wood"), paint, o.items.length);
      m.castShadow = true, m.receiveShadow = false, m.frustumCulled = false, m.visible = false, m.renderOrder = 1.6, land.scene.add(m);
      for (const q of o.items) q.at = 0.78 + 0.44 * tfHash(q.node.id * 1.7);
    }
    // Grass tufts leave the ground a few at a time.
    const lawn = land.grass.find((o) => o.material.defines?.WIND_GRASS)?.material;
    if (lawn) {
      const dye = lawn.onBeforeCompile;
      lawn.onBeforeCompile = (s, r) => {
        dye.call(lawn, s, r), s.uniforms.tfGrass = tfGrass;
        s.vertexShader = "uniform float tfGrass;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
          if(fract(sin(dot(floor(transformed.xz*1.7),vec2(12.9898,78.233)))*43758.5453)>=tfGrass)transformed.y=-1.;`);
      };
      lawn.customProgramCacheKey = () => "crownvale-far-lawn";
    }
  }
  function tfRefresh(land, camera) {
    if (land.woods) return woRefresh(land, camera);
    land.groups.length && !land.groups[0].clump && tfFarWood(land);
    const top = camera.top, river = land.game.options.map === "river", stale = land.game.version !== land.version,
      swap = land.quality === 0 ? 5.8 : land.quality === 2 ? 17 : 13, wood = river ? Math.min(swap, 8.5) : swap, thin = land.quality === 0 ? 24 : 37,
      all = top > thin * 1.24, n = tfMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements, rim = 1 + 3.5 / top;
    tfGrass.value = 1 - tfFade(swap * 0.72, swap * 1.12, top);
    for (const o of land.grass) o.visible = tfGrass.value > 0;
    // The whole wood as clumps: written once, then only when trees fall.
    if (all && land.tfAll && (!stale || tfTree.value <= 0)) return;
    land.tfAll = all, land.version = land.game.version;
    let shade = 0;
    for (const o of land.groups) {
      const [near, far] = o.meshes, clump = o.clump, first = o.items[0].node.kind === "wood" ? wood : swap, high = o.items[0].node.kind === "wood" ? 2.69 : 2.12;
      let a = 0, b = 0, c = 0;
      for (const { node: q, scale: d, angle: u, at } of o.items) {
        if (!q.amount) continue;
        if (!all) {
          const x = n[0] * q.x + n[4] + n[8] * q.z + n[12], y = n[1] * q.x + n[5] + n[9] * q.z + n[13];
          if (x > rim || x < -rim || y > rim || y < -rim) continue;
        }
        gn.makeRotationY(u), gn.scale(xn.set(d, d, d)), gn.setPosition(q.x, 0, q.z);
        all || top > thin * at ? clump.setMatrixAt(c++, gn) : top > first * at ? far.setMatrixAt(b++, gn) : near.setMatrixAt(a++, gn);
        gn.makeScale(high * d, 1, high * d), gn.setPosition(q.x, 8e-3, q.z), land.nodeShade.setMatrixAt(shade++, gn);
      }
      for (const [m, k] of [[near, a], [far, b], [clump, c]]) m.visible = k > 0, m.count = k, k && (m.instanceMatrix.needsUpdate = true), m.boundingSphere = null;
    }
    land.nodeShade.count = shade, land.nodeShade.instanceMatrix.needsUpdate = true, land.nodeShade.boundingSphere = null;
  }

  // Zooming out brings many towns into view at once, and a new age changes every roof. Models are built a few per
  // frame, not all in one. True: not this frame. old: there is a model to show in the meantime.
  function tfLater(v, old) {
    if (!old && tfReach(v) < 30) return false;
    const t = performance.now();
    return t > (v.tfUntil ||= t + 5);
  }

  // ----- Sun and shadows at any span -----
  function tfSun(v) {
    v.tfUntil = 0;
    const sun = v.sun, cam = sun.shadow.camera, map = v.gl.shadowMap, still = tfFade(44, 57, tfReach(v)) >= 1, w = v.view;
    if (!still) {
      v.tfStill && (tfShadow(v), v.tfStill = 0), map.autoUpdate = true;
      const k = v.sunK || 1;
      if (k > 1) sun.position.set(w.x + (sun.position.x - w.x) * k, sun.position.y * k, w.z + (sun.position.z - w.z) * k);
      return;
    }
    // Symbols only: one shadow map of the whole land, renewed now and then. The sun stands over the middle of the map.
    const W = roadW, H = v.game.height, f = Math.hypot(W, H) / 2 + 6, k = f / 40, x = sun.position.x - w.x, z = sun.position.z - w.z, now = performance.now();
    sun.target.position.set(W / 2, 0, H / 2), sun.position.set(W / 2 + x * k, sun.position.y * k, H / 2 + z * k);
    cam.left = cam.bottom = -f, cam.top = cam.right = f, cam.far = 130 * k, sun.shadow.normalBias = 0.018 * f / 52, cam.updateProjectionMatrix();
    map.autoUpdate = false;
    // Under the full sheet nobody sees a shadow.
    const wait = now - (v.tfStill || 0);
    if (!v.tfStill || !sun.shadow.map || tfTree.value > 0 && (wait > 4000 || wait > 1500 && v.tfStillAt !== v.game.version)) map.needsUpdate = true, v.tfStill = now, v.tfStillAt = v.game.version;
  }
  // Called by the camera: shadow frustum and light distance for this span.
  function tfShadow(v) {
    const e = v.camera, t = v.view, o = v.sun, a = o.shadow.camera, f = Math.max(11, Math.hypot(e.right, e.top / Math.sin(t.pitch)) + 2);
    v.sunK = Math.max(1, f / 52);
    a.left = a.bottom = -f, a.top = a.right = f, a.far = 165 * v.sunK, a.updateProjectionMatrix();
    o.shadow.normalBias = 0.018 * v.sunK, o.target.position.set(t.x, 0, t.z);
  }

  // ----- Who holds what -----
  // Eight numbers per 8x8 cell, one per realm. The strongest realm of the strongest side stands for its side.
  function tfHalf(x) {
    if (x <= 0) return 0;
    const e = Math.max(-14, Math.floor(Math.log2(x)));
    return e >= 16 ? 31743 : (e + 15) * 1024 + Math.round((x / 2 ** e - 1) * 1024);
  }
  function tfClaims(g) {
    const f = gwFront(g, 0), c = g.tfClaims;
    if (c && c.tick === f.tick && c.w === f.w) return c;
    const n = f.w * f.h, out = c?.w === f.w ? c : { w: f.w, h: f.h, goal: new Float32Array(n * 8), now: new Float32Array(n * 8), fresh: true, team: new Int8Array(n) };
    out.tick = f.tick;
    const posts = g.teams.map((t) => t.out ? null : [{ x: t.home.x, z: t.home.z, v: 1.6 }]);
    for (const s of g.sites) s.owner >= 0 && posts[s.owner]?.push({ x: s.x, z: s.z, v: 1 });
    const sides = Array.from({ length: g.options.alliances }, (_, a) => g.teams.filter((t) => t.alliance === a && !t.out));
    out.goal.fill(0);
    for (let j = 0; j < f.h; j++) for (let i = 0; i < f.w; i++) {
      const k = i + j * f.w, x = i * 8 + 4, z = j * 8 + 4;
      out.team[k] = -1;
      for (let a = 0; a < sides.length; a++) {
        const p = f.power[a][k];
        if (p < 0.02) continue;
        let top = 0, best = -1;
        const share = sides[a].map((t) => {
          let s = 0;
          for (const q of posts[t.id]) s += q.v / (1 + ((q.x - x) ** 2 + (q.z - z) ** 2) / 500);
          return s > top && (top = s, best = t.id), s;
        });
        sides[a].forEach((t, m) => out.goal[k * 8 + t.id] = p * (share[m] / top) ** 2);
        f.own[k] === a && (out.team[k] = best);
      }
    }
    if (out.fresh) out.fresh = false, out.now.set(out.goal);
    return g.tfClaims = out;
  }

  // ----- The sheet -----
  var tfSheetLook = {
    vertex: `
      varying vec2 at;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        at=p.xz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragment: `
      varying vec2 at;
      uniform sampler2D ground,land,wood,mist,grain,swayA,swayB;
      uniform vec2 extent,cells;
      uniform float show,clock,px,ratio,canopy;
      uniform vec3 team[8],sea;
      uniform float side[8];

      vec4 spline(sampler2D t,vec2 uv,vec2 size){
        vec2 p=uv*size-.5,f=fract(p);p-=f;
        vec2 i=1.-f,w0=i*i*i/6.,w1=2./3.-.5*f*f*(2.-f),w2=2./3.-.5*i*i*(1.+f),w3=f*f*f/6.;
        vec2 g0=w0+w1,g1=w2+w3,a=(p+w1/g0-.5)/size,b=(p+w3/g1+1.5)/size;
        return g0.y*(g0.x*texture2D(t,a)+g1.x*texture2D(t,vec2(b.x,a.y)))
              +g1.y*(g0.x*texture2D(t,vec2(a.x,b.y))+g1.x*texture2D(t,b));
      }
      float chance(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}

      // Round crowns, lit from the west. Returns shade (0 dark, 1 lit) and cover.
      vec2 crowns(vec2 p,float size,float thick){
        vec2 q=p/size,cell=floor(q);
        float best=-9.,light=0.,cover=0.;
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
          vec2 id=cell+vec2(i,j);
          float h=chance(id);
          if(h>thick*1.25)continue;
          vec2 c=id+.5+.38*(vec2(chance(id+7.3),chance(id+3.1))*2.-1.);
          float r=.46+.26*chance(id+1.7);
          vec2 d=(q-c)/r;
          float l=length(d);
          if(l<1.&&c.y>best){
            best=c.y;cover=smoothstep(1.,.82,l);
            float dome=sqrt(max(0.,1.-l*l));
            light=clamp(.5+.62*dot(normalize(vec3(d.x,dome+.25,d.y)),normalize(vec3(-.72,.62,-.34)))-.32*smoothstep(.6,1.,l),0.,1.);
          }
        }
        return vec2(light,cover);
      }

      // Mountains: the rock cells rounded off, broken into ridges.
      float hill(vec2 p){
        float r=textureLod(land,p/extent,0.).g,a=textureLod(grain,p*.047,clamp(log2(px*12.),0.,5.)).b,b=textureLod(grain,p*.113+.3,clamp(log2(px*29.),0.,5.)).b;
        return r*(.42+.9*(1.-abs(2.4*a-1.2))+.55*(b-.5));
      }

      void main(){
        vec2 q=clamp(at,vec2(.02),extent-.02),uv=q/extent;
        vec4 n1=texture2D(grain,at*.0093),n2=texture2D(grain,at*.041+n1.rg*.05),n3=texture2D(grain,at*.17);
        float outside=max(max(-at.x,at.x-extent.x),max(-at.y,at.y-extent.y));

        // Fields of influence, bent a little so no border is ruled with a ruler.
        vec2 bend=2.3*vec2(sin(at.y*.29+1.4*sin(at.x*.13)),sin(at.x*.26+1.3*sin(at.y*.15+2.)))+1.05*vec2(sin(at.y*.71+at.x*.23+1.),sin(at.x*.67-at.y*.31))+.34*vec2(sin(at.y*1.83+at.x*.9),sin(at.x*1.71-at.y*.8+3.));
        vec2 suv=clamp((q+bend)/extent,vec2(.001),vec2(.999));
        vec4 A=spline(swayA,suv,cells),B=spline(swayB,suv,cells);
        float held[8];
        held[0]=A.x;held[1]=A.y;held[2]=A.z;held[3]=A.w;held[4]=B.x;held[5]=B.y;held[6]=B.z;held[7]=B.w;
        vec4 Ax=dFdx(A),Ay=dFdy(A),Bx=dFdx(B),By=dFdy(B);
        vec2 grad[8];
        grad[0]=vec2(Ax.x,Ay.x);grad[1]=vec2(Ax.y,Ay.y);grad[2]=vec2(Ax.z,Ay.z);grad[3]=vec2(Ax.w,Ay.w);
        grad[4]=vec2(Bx.x,By.x);grad[5]=vec2(Bx.y,By.y);grad[6]=vec2(Bx.z,By.z);grad[7]=vec2(Bx.w,By.w);
        int one=0,ally=-1,foe=-1;
        for(int i=1;i<8;i++)if(held[i]>held[one])one=i;
        for(int i=0;i<8;i++)if(i!=one&&held[i]>0.){
          if(side[i]==side[one]){if(ally<0||held[i]>held[ally])ally=i;}
          else if(foe<0||held[i]>held[foe])foe=i;
        }
        // Distances to a border in screen pixels. Where two fields run level the border stays a line, not a cloud.
        float power=held[one],least=.055*px;

        // The land: the real ground through a wide soft brush, warmed like old paper.
        float lod=clamp(log2(16.*max(px,.12)*1.7),3.4,6.2);
        vec3 soil=textureLod(ground,vec2(uv.x,1.-uv.y),lod).rgb;
        float lum=dot(soil,vec3(.26,.62,.12));
        vec3 paper=vec3(.50,.405,.262);
        vec3 c=mix(mix(vec3(lum),soil,.82)*mix(1.,1.42,canopy),paper*(.62+1.5*lum)*mix(.72,1.,canopy),.42);
        c*=.93+.22*(n2.a-.5)+.16*(n1.b-.5)+.05*(n3.a-.5);

        vec4 f=texture2D(land,uv);
        float shore=(f.r*255.-128.)/12.;
        float rock=f.g;
        c*=1.-.4*smoothstep(.12,.6,textureLod(land,(q-vec2(1.5,1.2))/extent,0.).g);
        if(rock>.05){
          float s=max(px*1.4,.55);vec2 d=vec2(.79,.61)*s;
          float high=hill(q),rise=(hill(q+d)-hill(q-d))/s,sun=clamp(.48+rise*1.6,0.,1.);
          vec3 stone=mix(vec3(.085,.09,.105),vec3(.46,.43,.375),sun*sun*(3.-2.*sun))*mix(vec3(1.),soil/max(lum,.03),.25);
          stone=mix(stone,vec3(.80,.83,.88),.75*sun*smoothstep(.58,.92,high));
          c=mix(c,stone,.95*smoothstep(.2,.42,rock));
        }

        // Woods.
        float thick=texture2D(wood,uv).r;
        float lv=log2(max(px,.09)*8.5),size=exp2(floor(lv)),t=smoothstep(.25,.75,fract(lv));
        vec2 k=crowns(at,size,thick);
        if(t>.01)k=mix(k,crowns(at+31.7,size*2.,thick),t);
        vec3 leaf=mix(vec3(.035,.062,.036),vec3(.22,.275,.115),k.x);
        leaf=mix(leaf,leaf*(soil/max(lum,.02)),.45);
        c=mix(c*(1.-.34*smoothstep(.02,.6,thick)*canopy),leaf,k.y*canopy);

        // Water with shore lines, as an engraver draws them.
        float deep=-shore;
        vec3 water=mix(sea*1.55,sea,smoothstep(.0,3.4,deep))*(.94+.2*(texture2D(grain,at*.03+clock*vec2(.0035,.0015)).b-.5));
        float fine=.35*smoothstep(.62,.25,px)+.65*smoothstep(.19,.09,px);
        for(int i=0;i<3;i++){
          float ring=.55+float(i)*.95+.16*sin(clock*.7+float(i)*1.9+n1.b*9.);
          water+=vec3(.13,.17,.16)*(1.-float(i)*.27)*fine*smoothstep(max(px*.8,.07)*1.6,0.,abs(deep-ring)-.03);
        }
        float edge=max(px*.8,.06);
        c=mix(c,vec3(.10,.085,.06),.62*smoothstep(edge*2.6,edge*.4,abs(shore-.05)));
        c=mix(water,c,smoothstep(-edge,edge,shore));
        c=mix(c,vec3(.36,.29,.19)*(.85+.3*n3.a),f.b);

        // Realm colours: strong along the border, a breath of colour inside.
        float dist=(power-.8)/max(length(grad[one])*ratio,least);
        float own=smoothstep(-.7,.7,dist);
        float inner=exp(-max(dist,0.)/17.);
        if(ally>=0){
          float da=(power-held[ally])/max(length(grad[one]-grad[ally])*ratio,least);
          inner=max(inner,.8*exp(-max(da,0.)/9.));
          c*=1.-own*.42*exp(-da*da*1.1);
        }
        float hot=0.,df=99.,glow=99.;
        if(foe>=0){
          float gap=length(grad[one]-grad[foe])*ratio;
          glow=(power-held[foe])/max(gap,.12*px);
          df=(power-held[foe])/max(gap,least);
          hot=smoothstep(.45,1.3,held[foe])*smoothstep(.45,1.3,power);
          inner=max(inner,hot*exp(-max(glow,0.)/20.));
        }
        vec3 hue=team[one];
        float dry=smoothstep(-.4,.4,shore);
        float wash=own*mix(.50,.82,inner)*mix(.45,1.,dry);
        float ink=dot(c,vec3(.26,.62,.12));
        c=mix(c,hue*(ink*2.15+.05),wash);
        // Border against no man's land: a clear line in the realm's colour.
        float line=smoothstep(1.7,.5,abs(dist-.9))*(1.-hot);
        c=mix(c,vec3(.02,.022,.03),.55*smoothstep(3.6,1.4,abs(dist+.6))*(1.-hot));
        c=mix(c,mix(hue,vec3(1.),.42)*.95,.88*line);

        // Fog: land not in view is dimmer, land never seen is bare dark paper under drifting mist.
        float vision=texture2D(mist,uv).r,lit=smoothstep(.42,.92,vision),known=smoothstep(.1,.27,vision);
        float haze=texture2D(grain,at*.0085+clock*vec2(.0011,-.0007)).b*.6+texture2D(grain,at*.021-clock*vec2(.0016,.0009)).a*.4;
        vec3 veil=vec3(.095,.115,.135)*(.72+.8*haze);
        float grey=dot(c,vec3(.26,.62,.12));
        vec3 dim=mix(c,vec3(grey)*vec3(.9,.98,1.08),.22)*.60+veil*.12;
        vec3 blank=mix(mix(c,vec3(grey)*vec3(.86,.98,1.12),.3)*.40,veil,.44);
        c=mix(mix(blank,dim,known),c*1.12,lit);

        // The front: embers where hostile land meets. Drawn over the fog, because the player's side knows of it.
        if(hot>.01){
          float burn=texture2D(grain,at*.071+clock*vec2(.017,-.013)).b*.7+texture2D(grain,at*.021-clock*vec2(.011,.008)).b*.6;
          burn=smoothstep(.25,1.05,burn)*1.3;
          float w=1.+.5*burn;
          c*=1.-.5*hot*exp(-glow*glow/70.);
          c+=hot*vec3(1.,.27,.05)*.62*burn*exp(-glow*glow/(90.*w));
          c+=hot*vec3(1.,.55,.18)*1.05*exp(-glow*glow/(7.5*w));
          c=mix(c,vec3(1.,.90,.66)*(.92+.25*burn),hot*smoothstep(1.5,.55,abs(df)));
        }

        // Frame: a double rule in gold, then the dark table the map lies on.
        float off=outside/px;
        vec3 table=vec3(.0105,.0165,.022)*(.8+.5*n2.a);
        float rule=max(smoothstep(1.3,.4,abs(off-1.2)),.75*smoothstep(1.,.3,abs(off-6.)));
        float in1=smoothstep(.6,-.6,off);
        c*=1.-.3*smoothstep(-26.,0.,off)*in1;
        c=mix(mix(table*(1.+2.2*exp(-max(off,0.)/40.)),vec3(.56,.40,.17),rule),c,in1);
        gl_FragColor=vec4(c,show);
        #include <colorspace_fragment>
      }`,
  };
  var tfLook = null, tfSeas = { river: [0.075, 0.155, 0.165], mere: [0.06, 0.15, 0.17], fjord: [0.09, 0.17, 0.21], oasis: [0.05, 0.19, 0.2] };
  // A field at two samples per tile, blurred with a running mean.
  function tfSoft(w, h, f, rounds) {
    let a = new Float32Array(w * h), b = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[i + j * w] = f((i + 0.5) / 2, (j + 0.5) / 2);
    const R = 2, n = 2 * R + 1;
    for (let k = 0; k < rounds; k++) for (const [N, M, step, row] of [[w, h, 1, w], [h, w, w, 1]]) {
      for (let j = 0; j < M; j++) {
        let sum = 0;
        for (let i = -R; i <= R; i++) sum += a[Ie(i, 0, N - 1) * step + j * row];
        for (let i = 0; i < N; i++) b[i * step + j * row] = sum / n, sum += a[Math.min(N - 1, i + R + 1) * step + j * row] - a[Math.max(0, i - R) * step + j * row];
      }
      [a, b] = [b, a];
    }
    return a;
  }
  function tfSheet(v) {
    const g = v.game, land = v.land, W = roadW, H = g.height, water = Y3(g.grid.slice ? Array.from(g.grid) : g.grid, 1), river = g.options.map === "river";
    // Shore distance, rock and bridges at two texels per tile. The shore is smoothed, or lakes would show the grid.
    const w = W * 2, h = H * 2, px = new Uint8Array(w * h * 4), shore = tfSoft(w, h, (x, z) => {
      let d = water ? water(x, z) : 10;
      river && Math.abs(z - H / 2) < 14 && (d = Math.abs(z - Hn(x, H)) - 1.62);
      return Ie(d, -9, 9);
    }, river ? 0 : 2), rock = tfSoft(w, h, (x, z) => g.grid[Le(x, z)] === 3 ? 1 : 0, 2);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = (i + 0.5) / 2, z = (j + 0.5) / 2, k = (i + j * w) * 4, cell = g.grid[Le(x, z)];
      px[k] = Ie(128 + shore[i + j * w] * 12, 0, 255), px[k + 1] = rock[i + j * w] * 255, px[k + 2] = cell === 2 ? 255 : 0, px[k + 3] = 255;
    }
    const tex = (data, a, b, format, type = 1009) => {
      const t = new ns(data, a, b, format, type);
      return t.minFilter = t.magFilter = Ji, t.needsUpdate = true, t;
    }, c = tfClaims(g), wood = new Uint8Array(W * H);
    const s = {
      land: tex(px, w, h, 1023), wood: tex(wood, W, H, No), a: tex(new Uint16Array(c.w * c.h * 4), c.w, c.h, 1023, 1016), b: tex(new Uint16Array(c.w * c.h * 4), c.w, c.h, 1023, 1016),
      clock: 0, woodAt: -1,
    };
    // One material for every match: compiling it takes a third of a second.
    s.look = tfLook ??= new Qn({ transparent: true, depthWrite: false, vertexShader: tfSheetLook.vertex, fragmentShader: tfSheetLook.fragment });
    // Kept as one set of uniforms too: the renderer holds on to the first it sees.
    const start = {
        ground: { value: land.ground.material.map }, land: { value: s.land }, wood: { value: s.wood }, mist: { value: land.shroud }, grain: { value: m0 }, swayA: { value: s.a }, swayB: { value: s.b },
        extent: { value: new Pt(W, H) }, cells: { value: new Pt(c.w, c.h) }, show: { value: 0 }, clock: { value: 0 }, px: { value: 1 }, ratio: { value: 1 }, canopy: { value: 0 },
        team: { value: Array.from({ length: 8 }, (_, i) => new et(Ui[i])) }, side: { value: Array.from({ length: 8 }, (_, i) => g.teams[i]?.alliance ?? -1 - i) }, sea: { value: new ie(...tfSeas[g.options.map] || tfSeas.river) },
    };
    for (const k in start) s.look.uniforms[k] ? s.look.uniforms[k].value = start[k].value : s.look.uniforms[k] = start[k];
    const pad = 900, geo = new jn(W + pad * 2, H + pad * 2).rotateX(-Math.PI / 2);
    geo.translate(W / 2, 0.03, H / 2);
    s.mesh = new ci(geo, s.look), s.mesh.renderOrder = 1.5, s.mesh.frustumCulled = false, s.mesh.visible = false, v.scene.add(s.mesh);
    // The border wood stands outside the map. The sheet replaces it.
    s.rim = v.scene.children.filter((m) => m.isMesh && m.material?.type === "MeshBasicMaterial" && m.material.vertexColors && !m.isInstancedMesh);
    // Boulders, cliffs and bridges: the sheet draws them, so the real ones sink flat as it takes over.
    s.flat = v.scene.children.filter((m) => m.isMesh && !m.isInstancedMesh && m.material?.type === "MeshLambertMaterial" && m.material.vertexColors && !land.grass.includes(m) && m !== land.ground);
    s.warm = 2;
    return s;
  }
  // Everything the far view needs is compiled while the match loads, in the background where the browser can.
  function tfWarm(v) {
    const gl = v.gl, was = gl.getRenderTarget();
    try {
      v.pipeline.target && gl.setRenderTarget(v.pipeline.target), gl.compile(v.scene, v.camera), gl.setRenderTarget(null);
      const S = v.tmLayer ??= tmLayer(v);
      // Some drivers finish a program only when it is used, so draw one speck off the screen.
      S.n = S.m = 0, S.shared.view.value.set(v.width, v.height), tmPut(S, -60, -60, 2, 5, 0, [0, 0, 0], 1), tmRibbon(S, [{ x: -90, y: -60 }, { x: -60, y: -60 }], [0, 0, 0], 1, 1, 2);
      S.warm = true;
    } finally { gl.setRenderTarget(was); }
  }
  function tfWoodMap(s, g) {
    const W = roadW, H = g.height, a = s.wood.image.data, b = new Float32Array(W * H);
    for (const n of g.nodes) n.kind === "wood" && n.amount && (b[Le(n.x, n.z)] = 1);
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      let sum = 0, all = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (x + i >= 0 && x + i < W && z + j >= 0 && z + j < H) {
        const w = (i ? 1 : 2) * (j ? 1 : 2);
        sum += w * b[x + i + (z + j) * W], all += w;
      }
      a[x + z * W] = 255 * Math.min(1, sum / all * 1.5);
    }
    s.wood.needsUpdate = true, s.woodAt = g.time;
  }
  function tfDraw(v, dt) {
    const g = v.game, R = tfReach(v);
    if (v.tfSheet?.scene !== v.scene) v.tfSheet = tfSheet(v), v.tfSheet.scene = v.scene;
    const s = v.tfSheet, u = s.look.uniforms, show = tfFade(46, 104, R), canopy = tfFade(90, 146, R);
    tfTree.value = 1 - canopy, tfThin(v, canopy);
    s.mesh.visible = show > 0 || s.warm > 0;
    // Drawn invisibly for the first two frames of a match, so the first zoom out never waits for the graphics card.
    s.warm > 0 && s.warm-- === 2 && tfWarm(v);
    // The wood outside the border sinks flat, and the sheet closes over it.
    if (s.rimLow !== show) {
      s.rimLow = show;
      for (const m of s.rim) m.scale.y = Math.max(0.001, 1 - Math.min(1, show * 1.35)), m.position.y = -0.12 * Math.min(1, show * 1.35), m.visible = show < 1;
    }
    if (s.low !== canopy) {
      s.low = canopy;
      for (const m of s.flat) m.scale.y = Math.max(0.001, 1 - canopy), m.position.y = -0.25 * canopy, m.visible = canopy < 1;
    }
    u.show.value = show * 0.985;
    if (!show) return;
    s.clock += dt, u.clock.value = s.clock, u.canopy.value = canopy, u.px.value = v.view.span / v.height, u.ratio.value = v.gl.getPixelRatio();
    if (g.time - s.woodAt > 20 || s.woodAt < 0 || g.time < s.woodAt) tfWoodMap(s, g);
    // Land changes hands smoothly: the drawn field follows the counted one.
    const c = tfClaims(g), k = s.seen ? 1 - Math.exp(-dt * 2.2) : 1, a = s.a.image.data, b = s.b.image.data;
    s.beat = (s.beat || 0) + dt;
    if (s.beat < 0.045 && s.seen) return;
    const step = s.seen ? 1 - Math.exp(-s.beat * 2.2) : k;
    s.beat = 0, s.seen = true;
    let moved = false;
    for (let i = 0; i < c.goal.length; i++) {
      const d = c.goal[i] - c.now[i];
      if (d < 4e-3 && d > -4e-3 && s.full) continue;
      c.now[i] += d * step, moved = true;
      const cell = i >> 3, t = i & 7;
      t < 4 ? a[cell * 4 + t] = tfHalf(c.now[i]) : b[cell * 4 + t - 4] = tfHalf(c.now[i]);
    }
    s.full = true, moved && (s.a.needsUpdate = s.b.needsUpdate = true);
  }
  function tfThin(v, canopy) {
    const land = v.land, shade = land.nodeShade;
    shade.material.opacity = 0.54 * (1 - canopy), shade.visible = canopy < 1;
    for (const o of land.groups) if (o.clump) {
      if (canopy >= 1) o.clump.visible = false;
      else if (o.clump.count && !o.clump.visible) o.clump.visible = true;
    }
  }
  function tfDrop(v) {
    const s = v.tfSheet;
    if (!s) return;
    s.mesh.removeFromParent(), s.mesh.geometry.dispose();
    for (const t of [s.land, s.wood, s.a, s.b]) t.dispose();
    v.tfSheet = null;
  }

  gwOn("far", {
    leaving(app) { tfDrop(app.view); },
    scene(v, app, tools, time, dt) { tfDraw(v, dt); },
    // Portraits and the kit room use the same soldier material: they always see it whole.
    after() { tfModel.value = 1; },
    pack() { },
  });
