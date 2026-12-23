  // ===== Stone, ore and berries: weathered rock instead of facets =====
  // Every boulder is a round block cut by a dozen soft planes, so it has faces and worn edges like real stone.
  // Grain, cracks, moss, snow, sand and veins of gold are laid on in the shader from the world position: no two look the same.
  // Same names and rules as 04g-woods.js. View only.

  // Seamless stone: R and G slope, B tone, A cracks (0 in the crack).
  function woStoneMap() {
    if (woStoneMap.map) return woStoneMap.map;
    const N = 256, M = N - 1, r = ji(40961), h = new Float32Array(N * N), crack = new Float32Array(N * N), out = new Uint8Array(N * N * 4);
    for (const [n, amp] of [[5, 0.30], [11, 0.26], [27, 0.2], [64, 0.14], [128, 0.10]]) {
      const v = Float32Array.from({ length: n * n }, () => r());
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = x * n / N, b = y * n / N, i = Math.floor(a), j = Math.floor(b), f = cs(a - i), g = cs(b - j), i1 = (i + 1) % n, j1 = (j + 1) % n; h[x + y * N] += amp * ti(ti(v[i + j * n], v[i1 + j * n], f), ti(v[i + j1 * n], v[i1 + j1 * n], f), g); }
    }
    // Cracks run between uneven cells, bent by the noise.
    const C = 6, px = Array.from({ length: C * C * 2 }, () => r());
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const w = h[x + y * N], a = (x / N * C + (w - 0.5) * 1.6 + C) % C, b = (y / N * C + (h[(x + 90 & M) + (y + 40 & M) * N] - 0.5) * 1.6 + C) % C, i = Math.floor(a), j = Math.floor(b);
      let d1 = 9, d2 = 9;
      for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const k = ((i + p + C) % C + (j + q + C) % C * C) * 2, d = Math.hypot(i + p + px[k] - a, j + q + px[k + 1] - b); d < d1 ? (d2 = d1, d1 = d) : d < d2 && (d2 = d); }
      crack[x + y * N] = Ie((d2 - d1) * 11, 0, 1);
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = x + y * N, at = (a, b) => { const q = (a & M) + (b & M) * N; return h[q] + 0.10 * crack[q]; };
      out[k * 4] = Ie(128 + (at(x + 1, y) - at(x - 1, y)) * 900, 0, 255), out[k * 4 + 1] = Ie(128 + (at(x, y + 1) - at(x, y - 1)) * 900, 0, 255), out[k * 4 + 2] = Ie(h[k] * 255, 0, 255), out[k * 4 + 3] = crack[k] * 255;
    }
    const map = new ns(out, N, N);
    return map.wrapS = map.wrapT = Io, map.magFilter = Ji, map.minFilter = Ss, map.generateMipmaps = map.needsUpdate = true, map.anisotropy = 2, woStoneMap.map = map;
  }
  // What lies on the rock of each map: colour of the bare stone, of what grows or settles on top, and how much of it.
  var woRocks = {
    river: { soil: 0x6a5f42, stone: 0x85837a, top: 0x626f3a, cover: 0.46 }, woods: { soil: 0x6f5a38, stone: 0x86806f, top: 0x7d7436, cover: 0.55 }, ridge: { bed: 0.62, soil: 0x6a6044, stone: 0x7d7c78, top: 0xdfe5ea, cover: 0.62, snow: 1, line: 0.9 }, mere: { soil: 0x5c5a3c, stone: 0x7d8078, top: 0x586d3a, cover: 0.54 },
    oasis: { bed: 0.8, soil: 0xb58a5a, stone: 0xb0835a, top: 0xd9b27c, cover: 0.42, lichen: 0.3 }, fjord: { soil: 0x8d929a, stone: 0x6f7780, top: 0xeef3f7, cover: 0.86, snow: 1 }, bloom: { soil: 0x67603f, stone: 0x8b877f, top: 0x647a40, cover: 0.44 }, caldera: { bed: 0.12, soil: 0x5a5040, stone: 0x565049, top: 0x5a4c3c, cover: 0.30, lichen: 0 },
  };
  function woRockPaint(land) {
    const look = woRocks[land.game.options.map] || woRocks.river, paint = land.tint(new Ms({ vertexColors: true })), tint = paint.onBeforeCompile;
    paint.defines = { WOROCK: 1 };
    paint.onBeforeCompile = (s, r) => {
      tint.call(paint, s, r);
      Object.assign(s.uniforms, { woStone: { value: woStoneMap() }, woTop: { value: new et(look.top) }, woSoil: { value: new et(look.soil) }, woBed: { value: look.bed ?? 0.5 }, woCover: { value: new Oi(look.cover, look.snow || 0, look.line ?? -9, look.lichen ?? 1) }, woZoom: woU().woZoom });
      s.vertexShader = "attribute vec4 rockTrait; varying vec4 vRock; varying vec3 vStone; uniform vec4 woZoom;\n" + s.vertexShader
        .replace("#include <begin_vertex>", `#include <begin_vertex>
        #ifdef USE_INSTANCING
          if(abs(instanceMatrix[1].x-3e-4)>1e-4)transformed*=1.-woZoom.w;
          // A soldier stands behind it: the whole lode sinks to knee height instead of breaking into dots.
          if(lnPatchBox.w>.5){
            vec2 e=lnEye.xz/(lnEye.y*lnPatchBox.z),c=(instanceMatrix[3].xz-lnPatchBox.xy)/lnPatchBox.z;
            float low=max(texture2D(lnPatch,c-e*.35).r,max(texture2D(lnPatch,c-e*.75).r,texture2D(lnPatch,c-e*1.15).r));
            transformed.y*=1.-.62*smoothstep(.05,.60,low);
          }
        #endif`)
        .replace("transformed.xz+=vec2(sway*.036", "if(false)transformed.xz+=vec2(sway*.036").replace("lnTree=1.;", "lnTree=0.;").replace(lnTreeShy(), "")
        .replace("elevation=wp.y;", "elevation=wp.y;vRock=rockTrait;vStone=(modelMatrix*wp).xyz;");
      s.fragmentShader = "varying vec4 vRock; varying vec3 vStone; uniform sampler2D woStone; uniform vec3 woTop; uniform vec4 woCover; uniform vec3 woSoil; uniform float woBed; float woGlint=0.;\n" + s.fragmentShader
        .replace("#include <color_fragment>", "diffuseColor.rgb=vColor.rgb*vColor.rgb*2.;")
        .replace("#include <emissivemap_fragment>", `
        {
          // vRock: ore, worn edge, open sky, own number
          vec3 up=normalize((vec4(normal,0.)*viewMatrix).xyz),part=pow(abs(up),vec3(5.));
          part/=part.x+part.y+part.z;
          vec3 q=vStone*.62+vRock.w*vec3(7.3,3.1,5.7);
          vec4 a=texture2D(woStone,q.zy),b=texture2D(woStone,q.xz),c=texture2D(woStone,q.xy),t=a*part.x+b*part.y+c*part.z;
          vec4 wide=texture2D(fieldTexture,vStone.xz*.11+vStone.y*vec2(.13,.17)+vRock.w);
          vec3 bump=vec3(0.,a.g-.5,a.r-.5)*part.x+vec3(b.r-.5,0.,b.g-.5)*part.y+vec3(c.r-.5,c.g-.5,0.)*part.z;
          float keen=mix(.55,1.,lnNear);
          vec3 stone=diffuseColor.rgb*(.62+.78*t.b)*mix(vec3(1.),mix(vec3(.93,.98,1.06),vec3(1.09,1.01,.90),wide.b),.8);
          if(vRock.x>.01)stone*=vec3(1.05,1.,.86);
          stone*=mix(.52,1.,smoothstep(.0,.55,t.a));
          stone=mix(stone,stone*1.5+.014,vRock.y*(.35+.65*t.b));
          // Pale lichen on old faces.
          // Living rock: layers across the steep faces, dark where water runs, no two bands alike.
          float crag=step(.002,vRock.x)*step(vRock.x,.01),steep=smoothstep(.88,.50,up.y);
          if(crag>.5){
            vec2 bed=vec2((vStone.x+vStone.z)*.035,vStone.y*.46+(wide.b-.5)*.30+vStone.x*.05);
            float band=texture2D(woStone,bed).b,thin=texture2D(woStone,bed*vec2(2.,3.1)+.3).b;
            stone*=mix(1.,.40+1.15*smoothstep(.34,.66,band)*(.55+.9*thin),steep*woBed)*mix(1.10,.86,steep);
            stone=mix(stone,woSoil*(.55+.8*t.b),smoothstep(.30,.02,elevation-.24*(t.b-.4))*.85);
          }
          stone=mix(stone,vec3(.36,.36,.27)*(.6+.7*t.b),.5*woCover.w*smoothstep(.60,.74,wide.a+.35*(t.b-.5))*(1.-woCover.y)*(1.-min(1.,vRock.x*1.2))*(1.-.6*crag));
          // Ore: a net of veins between blocks of dark rock, swelling into crusts here and running dry there.
          if(vRock.x>.01){
            vec3 o=vStone*.46+vRock.w*vec3(3.1,5.3,1.7)+(t.b-.5)*.06;
            float net=1.-(texture2D(woStone,o.zy,-1.).a*part.x+texture2D(woStone,o.xz,-1.).a*part.y+texture2D(woStone,o.xy,-1.).a*part.z);
            float lump=step(.95,vRock.x),fork=1.-(texture2D(woStone,o.zy*2.3+.4).a*part.x+texture2D(woStone,o.xz*2.3+.4).a*part.y+texture2D(woStone,o.xy*2.3+.4).a*part.z);
            // Thin branching veins, here and there; where two meet the ore spreads a little.
            float rich=smoothstep(.36,.66,wide.a*.6+wide.b*.5+.30*(t.b-.5));
            float vein=max(smoothstep(.50,.92,net),.75*smoothstep(.62,.98,fork)*smoothstep(.2,.7,rich))*(.18+.82*rich)*(1.-lump);
            stone=mix(stone,vec3(.50,.33,.13)*(.6+.8*t.b),(.35*rich+.16*(1.-lnNear))*(1.-lump));
            // From afar the veins run together into a warm sheen, so a lode is still known for what it is.
            vein=min(1.,vein*mix(1.9,1.,lnNear));
            stone=mix(stone,mix(vec3(.62,.38,.09),vec3(.95,.64,.18),t.b),vein*.85);
            vein=max(vein*.35,lump);
            woGlint=vein;
          }
          // Moss, snow, sand or ash settles where the stone faces the sky, and creeps up from the damp foot.
          float sky=up.y+1.1*(t.b-.5)+.8*(wide.b-.5)-.24*(1.-t.a),lie=smoothstep(.98-.62*woCover.x,1.50-.62*woCover.x,sky+.18)*mix(.82,1.,woCover.y);
          // On living rock it keeps to the ledges.
          if(crag>.5)lie=smoothstep(.62,.84,up.y+.34*(t.b-.5)+.30*(wide.b-.5)-.16+.16*woCover.y+.05*elevation)*mix(smoothstep(.25,.62,wide.a+woCover.x*.4),1.,woCover.y)*mix(.85,1.,woCover.y);
          lie=max(lie,(1.-woCover.y)*woCover.x*smoothstep(.20,.0,elevation-.10*wide.a)*.8)*(1.-min(.9,1.4*vRock.x));
          // Above the snow line only: wind keeps the low rocks bare.
          lie*=smoothstep(-.35,.45,elevation-woCover.z+1.6*(wide.b-.5)+.8*(wide.a-.5));
          stone=mix(stone,woTop*(.66+.62*t.b),lie);
          bump*=1.-.6*lie;
          diffuseColor.rgb=stone;
          normal=normalize(normal-mat3(viewMatrix)*bump*2.3*keen);
        }`)
        .replace("#if defined(LAMBERT) && defined(USE_COLOR) && !defined(WIND_GRASS)", `
        outgoingLight*=mix(.42,1.,vRock.z)*mix(vec3(.60,.63,.68),vec3(1.),smoothstep(-.02,.30,elevation));
        {
          vec3 half_=normalize(directionalLights[0].direction+vec3(0.,0.,1.));
          float shine=pow(max(0.,dot(normal,half_)),14.);
          outgoingLight+=woGlint*woGlint*(vec3(1.,.64,.18)*(.04+.60*shine)+vec3(.9,.8,.5)*pow(shine,4.)*.8)+step(.9,woGlint)*diffuseColor.rgb*mix(.55,.22,lnNear);
        }
        #if 0`);
    };
    paint.customProgramCacheKey = () => "crownvale-woods-rock";
    return paint;
  }

  // A round block cut by soft planes. The same block can be drawn fine or coarse: far copies keep its outline.
  var woBalls = [];
  function woBall(detail) {
    if (woBalls[detail]) return woBalls[detail];
    const p = new Jr(1, detail).attributes.position, dirs = [], index = [], seen = new Map();
    for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 4096)).join(); seen.has(k) || (seen.set(k, dirs.length), dirs.push([p.getX(i), p.getY(i), p.getZ(i)])); index.push(seen.get(k)); }
    return woBalls[detail] = { dirs, index };
  }
  class WoRock {
    constructor(seed) { this.r = ji(seed * 6151 + 5), this.p = [], this.n = [], this.c = [], this.t = [], this.i = []; }
    // size [x, y, z], turn: heading and lean, ore 0..1, detail 0..4
    block(x, y, z, [sx, sy, sz], tint, { detail = 2, ore = 0, lean = 0.16, planes = 11, soft = 20, sky = 1, turn, tip = 0 } = {}) {
      const r = this.r, cuts = [], base = this.p.length / 3;
      for (let k = 0; k < planes; k++) { const v = 1 - 2 * (k + 0.5) / planes + (r() - 0.5) * 0.2, a = k * 2.39996 + r() * 0.9, q = Math.sqrt(Math.max(0, 1 - v * v)); cuts.push([Math.cos(a) * q, v, Math.sin(a) * q, 0.70 + 0.32 * r()]); }
      const reach = (d) => { let sum = 0, top = 0; for (const c of cuts) { const q = (d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / c[3]; if (q > 0) { const e = q ** soft; sum += e, e > top && (top = e); } } return [Math.min(1.35, (sum || 1e-3) ** (-1 / soft)), sum / (top || 1)]; };
      const m = new St().compose(new ie(x, y, z), W3.setFromEuler(new Ei((r() - 0.5) * 2 * lean + tip, turn ?? r() * 6.283, (r() - 0.5) * 2 * lean, "YXZ")), new ie(sx, sy, sz)), own = r(), ball = woBall(detail), v = new ie(), a = new ie(), b = new ie(), inv = new Rt().getNormalMatrix(m);
      for (const d of ball.dirs) {
        const [R, edge] = reach(d), e = 0.05, s = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], w = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
        const at = (o, k, out) => { const q = [d[0] + o[0] * k, d[1] + o[1] * k, d[2] + o[2] * k], l = Math.hypot(...q), n = q.map((f) => f / l), R1 = reach(n)[0]; return out.set(n[0] * R1, n[1] * R1, n[2] * R1); };
        at(u, e, a), at(u, -e, v), a.sub(v), at(w, e, b), at(w, -e, v), b.sub(v), a.cross(b), a.x * d[0] + a.y * d[1] + a.z * d[2] < 0 && a.negate();
        a.applyMatrix3(inv).normalize(), v.set(d[0] * R, d[1] * R, d[2] * R).applyMatrix4(m);
        this.p.push(v.x, Math.max(v.y, -0.12), v.z), this.n.push(a.x * 127, a.y * 127, a.z * 127), this.c.push(...tint.map((q) => Math.min(255, Math.sqrt(q) * 180.3)));
        this.t.push(ore * 255, 255 * cs(Ie((edge - 1.25) / 0.8, 0, 1)), 255 * Ie(sky * (0.52 + 0.48 * Ie((v.y - y) / sy + 0.4, 0, 1)), 0, 1), own * 255);
      }
      for (const k of ball.index) this.i.push(base + k);
    }
    // Broken stone: a leaning prism with a slanted top, a chipped shoulder and flat faces.
    shard(x, y, z, [sx, sy, sz], tint, { sides = 5, ore = 0, lean = 0.2, turn, tip = 0, taper = 0.78, slant = 0.35, sky = 1 } = {}) {
      const r = this.r, own = r(), m = new St().compose(new ie(x, y, z), W3.setFromEuler(new Ei((r() - 0.5) * 2 * lean + tip, turn ?? r() * 6.283, (r() - 0.5) * 2 * lean, "YXZ")), new ie(sx, sy, sz)), hx = (r() - 0.5) * 2 * slant, hz = (r() - 0.5) * 2 * slant, spin = r() * 6.283;
      const rim = Array.from({ length: sides }, (_, k) => { const a = spin + (k + 0.62 * (r() - 0.5)) * 6.283 / sides, d = 0.80 + 0.32 * r(); return [Math.cos(a) * d, Math.sin(a) * d]; }), chip = rim.map(() => 0.10 + 0.24 * r() * r());
      const at = (px, py, pz) => new ie(px, py, pz).applyMatrix4(m), low = rim.map(([a, b]) => at(a, -0.6, b)), mid = rim.map(([a, b], k) => at(a * taper, 0.62 + hx * a + hz * b - chip[k], b * taper)), top = rim.map(([a, b], k) => { const f = taper * (1 - chip[k] * 1.3); return at(a * f, 0.62 + hx * a * f + hz * b * f, b * f); });
      const e = new ie(), f = new ie(), n = new ie(), heart = at(0, 0, 0), face = (q, edge, dim) => {
        n.crossVectors(e.subVectors(q[1], q[0]), f.subVectors(q[2], q[0])).normalize();
        const flip = n.dot(e.subVectors(q[0], heart)) < 0, base = this.p.length / 3;
        flip && n.negate();
        for (const v of q) this.p.push(v.x, Math.max(v.y, -0.12), v.z), this.n.push(n.x * 127, n.y * 127, n.z * 127), this.c.push(...tint.map((o) => Math.min(255, Math.sqrt(o * dim) * 180.3))), this.t.push(ore * 255, 255 * edge, 255 * Ie(sky * (0.55 + 0.45 * Ie((v.y - y) / sy + 0.5, 0, 1)), 0, 1), own * 255);
        for (let k = 1; k < q.length - 1; k++) flip ? this.i.push(base, base + k + 1, base + k) : this.i.push(base, base + k, base + k + 1);
      };
      for (let k = 0; k < sides; k++) { const j = (k + 1) % sides, dim = 0.88 + 0.24 * r(); face([low[k], low[j], mid[j], mid[k]], 0, dim), face([mid[k], mid[j], top[j], top[k]], 0.55, dim * 1.06); }
      face(top, 0.10, 1.04);
    }
    geometry() {
      const g = new li(), byte = (a) => new Uint8Array(a.map((v) => Math.round(Ie(v, 0, 255))));
      return g.setAttribute("position", new qt(this.p, 3)), g.setAttribute("normal", new Ar(new Int8Array(this.n.map(Math.round)), 3, true)), g.setAttribute("color", new Xr(byte(this.c), 3, true)), g.setAttribute("rockTrait", new Xr(byte(this.t), 4, true)), g.setIndex(this.i), g;
    }
  }

  // Outcrops. level 0 near, 1 far, 2 clump: the same blocks with fewer corners.
  // Gold: grey brown rock with thin veins, and nuggets that sit in nests along them. The rock is dull; only the nuggets catch the light.
  function woOutcrop(map, gold, seed, level) {
    const pen = new WoRock(seed * 97 + (gold ? 40 : 11)), r = pen.r, look = woRocks[map] || woRocks.river, stone = gold ? woRGB({ oasis: 0x8a6a48, caldera: 0x6c5d4a, fjord: 0x7f7666, ridge: 0x827660 }[map] || 0x857352) : woRGB(look.stone).map((v) => v * 1.12);
    const fine = (d) => Math.max(0, d - level - (level === 2 ? 1 : 0)), dye = () => stone.map((v) => v * (0.82 + 0.34 * r())), rich = gold ? 0.62 : 0, spin = r() * 6, lay = r() * 6, gilt = () => woRGB(0xd9a640).map((v) => v * (0.8 + 0.4 * r()));
    pen.block(0, 0.20, 0, [0.42, 0.50 + 0.12 * r(), 0.36], dye(), { detail: fine(3), ore: rich, lean: 0.25, planes: 9, soft: 44 });
    for (let k = 0; k < 4; k++) { const a = spin + k * 1.65 + r() * 0.5, s = 0.21 + 0.13 * r(), d = 0.36 + 0.10 * r(); pen.shard(Math.cos(a) * d, s * 0.45, Math.sin(a) * d, [s * 1.1, s * (1.1 + 0.8 * r()), s * 0.95], dye(), { ore: rich * (k & 1 ? 1 : 0.8), lean: 0.22, turn: lay + (r() - 0.5) * 0.8, tip: 0.22, sides: 5 + (k & 1), slant: 0.5 }); }
    if (gold) for (let k = 0; k < 6; k++) {
      // Nests of small crystals where the blocks meet.
      const a = spin + 0.8 + k * 2.39996, v = 0.20 + 0.62 * ((k * 0.618) % 1), q = Math.sqrt(1 - v * v), nest = [Math.cos(a) * q * 0.40, 0.14 + v * 0.50, Math.sin(a) * q * 0.36];
      for (let j = 0; j < 5; j++) {
        const s = (j ? 0.036 : 0.064) + 0.026 * r(), w = [r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5, r()], tint = gilt();
        (level < 2 ? level < 1 || j < 3 : j < 1) && pen.shard(nest[0] + w[0] * 0.15, nest[1] + w[1] * 0.12, nest[2] + w[2] * 0.15, [s * (level === 2 ? 1.7 : 1), s * (1.3 + w[4]) * (level === 2 ? 1.4 : 1), s * (level === 2 ? 1.7 : 1)], tint, { ore: 1, lean: 0.9, tip: w[3], sides: 4 + (j & 1), slant: 0.6 });
      }
    }
    const crumbs = level === 2 ? 0 : level ? 9 : 18;
    for (let k = 0; k < 18; k++) {
      const a = k * 2.4 + spin, d = 0.50 + 0.36 * r(), s = 0.035 + 0.08 * r() * r(), nugget = gold && k % 3 === 0, x = Math.cos(a) * d, z = Math.sin(a) * d, shade = nugget ? gilt() : dye(), t = r();
      k < crumbs && pen.shard(x, s * 0.3, z, nugget ? [0.044, 0.040, 0.036] : [s * 1.3, s, s], shade, { ore: nugget ? 1 : 0, lean: 0.3 + 0.7 * t, sides: 4 + (k & 1), slant: 0.5 });
    }
    return pen.geometry();
  }
  // A berry bush: arching canes, dark leaves turning russet, many small bunches of dull red fruit. Known by its shape and its colour, not by dots.
  function woBerries(map, seed) {
    const pen = new WoPen(seed * 53 + 7), r = pen.r, tint = woRGB({ fjord: 0x66704e, oasis: 0x7f8a4e, woods: 0x6c6e38, caldera: 0x68683c }[map] || 0x5a7a3c), rust = tint.map((v, i) => v * [1.12, 0.92, 0.8][i]), fruit = woRGB(0xa03030), list = [], turn = r() * 6;
    for (let k = 0; k < 16; k++) { const a = turn + k * 2.4, t = k / 15, d = ti(0.42, 0.08, t) * (0.78 + 0.40 * r()); list.push([[Math.cos(a) * 0.06, 0.03, Math.sin(a) * 0.06], [Math.cos(a) * d, ti(0.20, 0.46, t) + 0.07 * (r() - 0.5), Math.sin(a) * d], 4, 0.86 + 0.28 * r()]); }
    woBoughs(pen, list, { sort: "berry", alt: ["linden", 0.45, rust], tint, bark: woRGB(0x5d4a38), r0: 0.013, l: 0.33, w: 0.18, start: 0.36, droop: 0.16, fan: 1.15, arch: 0.28, mid: [0, 0.24, 0], high: 0.34, wide: 0.54, sway: 0.5, heart: 5, sides: 3 });
    pen.rank();
    // Bunches among the leaves, no bigger than a fist.
    const tips = pen.cards.filter((c) => c.axis && c.d[1] > -0.2);
    for (let k = 0; k < 24; k++) {
      const q = tips[k * 7 % tips.length], f = 0.35 + 0.35 * r(), n = Math.hypot(...q.d), x = q.x + q.d[0] / n * q.l * f, y = q.y + q.d[1] / n * q.l * f + 0.03, z = q.z + q.d[2] / n * q.l * f, rank = (k + 0.5) / 24;
      for (let j = 0; j < 5; j++) { const s = 0.015 + 0.006 * r(); pen.fruit(x + (r() - 0.5) * 0.055, y + (r() - 0.5) * 0.045, z + (r() - 0.5) * 0.055, s, fruit.map((v) => v * (0.8 + 0.5 * r())), rank); }
    }
    return [0, 1, 2].map((l) => pen.mesh(l));
  }
  WoPen.prototype.fruit = function (x, y, z, s, tint, rank) { (this.fruits ??= []).push({ x, y, z, s, tint, rank }); };
  var woOre = new Map();
  function woNode(map, kind, seed) {
    const key = [map, kind, seed].join("/");
    if (!woOre.has(key)) woOre.set(key, kind === "food" ? woBerries(map, seed) : [0, 1, 2].map((l) => woOutcrop(map, kind === "gold", seed, l)));
    return woOre.get(key);
  }
