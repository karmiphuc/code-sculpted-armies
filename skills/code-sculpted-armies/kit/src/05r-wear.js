  // ===== Ground wear: what men, horses and wheels leave behind =====
  // Prints first; where many pass, torn turf; where they fight, mud (the trodden ground texture of 05l-land.js). Arrows that
  // missed stand in the ground, shields lie where they were dropped. All of it is left only where the player can see it happen,
  // stays when he looks away, and goes within minutes. Nothing here is read by the rules of the game.
  // Three ring buffers of instances, written once each and faded by the shader, so an old battlefield costs nothing to keep.
  var qwG = { scene: null, seed: 1, fell: [], last: new Map(), cells: new Map(), sweep: 0, beat: -1 };
  // How the ground answers, as a tint on its own colour: prints, torn turf, the light lip of a clod.
  var qwLooks = {
    grass: { print: [0.72, 0.66, 0.64], torn: [0.78, 0.60, 0.50], lip: 0.26, clod: [0.25, 0.30, 0.12] },
    sand: { print: [0.80, 0.73, 0.66], torn: [0.88, 0.80, 0.72], lip: 0.30, clod: [0.52, 0.37, 0.20] },
    snow: { print: [0.72, 0.78, 0.88], torn: [0.70, 0.66, 0.63], lip: 0.12, clod: [0.50, 0.54, 0.60] },
    ash: { print: [0.70, 0.66, 0.64], torn: [0.74, 0.64, 0.60], lip: 0.22, clod: [0.13, 0.12, 0.11] },
  };
  var qwRand = () => qu(77, qwG.seed = qwG.seed + 1 & 0xfffffff);
  function qwRing(view, geometry, material, cap, sizes, order) {
    geometry.isInstancedBufferGeometry = true, geometry.instanceCount = 0;
    const ring = { cap, at: 0, n: 0, a: {}, from: 1e9, to: -1, mesh: new ci(geometry, material) };
    for (const [name, size] of sizes) { const a = new Cl(new Float32Array(cap * size).fill(name === "wt" ? -1e6 : 0), size); a.setUsage(35048), ring.a[name] = a, geometry.setAttribute(name, a); }
    ring.mesh.frustumCulled = ring.mesh.matrixAutoUpdate = false, ring.mesh.renderOrder = order, view.scene.add(ring.mesh);
    return ring;
  }
  function qwPut(ring, values) {
    const i = ring.at;
    ring.at = (i + 1) % ring.cap, ring.n = Math.max(ring.n, i + 1), ring.from = Math.min(ring.from, i), ring.to = Math.max(ring.to, i);
    for (const name in values) ring.a[name].array.set(values[name], i * ring.a[name].itemSize);
  }
  function qwSend(ring) {
    ring.mesh.geometry.instanceCount = ring.n, ring.mesh.visible = ring.n > 0;
    if (ring.to < ring.from) return;
    for (const name in ring.a) { const a = ring.a[name]; a.clearUpdateRanges(), a.addUpdateRange(ring.from * a.itemSize, (ring.to - ring.from + 1) * a.itemSize), a.needsUpdate = true; }
    ring.from = 1e9, ring.to = -1;
  }
  function qwFlat() {
    const g = new li();
    return g.setAttribute("position", new qt([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3)), g;
  }
  // Prints and torn turf only tint the ground, so sun and shade stay as they are.
  function qwMarkPaint(look) {
    return new Qn({
      uniforms: { now: qwG.now, press: qwG.press, noise: { value: m0 }, print: { value: new ie(...look.print) }, torn: { value: new ie(...look.torn) }, lip: { value: look.lip } },
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, blending: 5, blendEquation: 100, blendSrc: 208, blendDst: 200, blendSrcAlpha: 200, blendDstAlpha: 201,
      vertexShader: `
        attribute vec4 wa; // x, z, heading, kind
        attribute vec4 wb; // half width, half length, seed, strength
        attribute vec2 wt; // born, life
        uniform float now;
        varying vec2 vP; varying vec3 vWorld; flat varying vec4 vK;
        void main(){
          float age=(now-wt.x)/wt.y;
          vP=position.xz*1.25;vK=vec4(wa.w,wb.z,wb.w*smoothstep(0.,.004,age)*(1.-smoothstep(.45,1.,age)),wb.x/wb.y);
          if(age<0.||age>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
          float s=sin(wa.z),c=cos(wa.z);vec2 p=vP*wb.xy;
          vWorld=vec3(wa.x+p.x*c+p.y*s,.022,wa.y+p.y*c-p.x*s);
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
        }`,
      fragmentShader: `
        uniform sampler2D noise; uniform vec3 print,torn; uniform float lip,press;
        varying vec2 vP; varying vec3 vWorld; flat varying vec4 vK;
        float dent(vec2 p){ // depth of the mark at p
          if(vK.x<.5){ // a boot: sole and heel
            vec2 a=(p-vec2(0.,.32))/vec2(.62,.58),b=(p+vec2(0.,.62))/vec2(.5,.3);
            return max(1.-smoothstep(.72,1.05,length(a)),1.-smoothstep(.7,1.05,length(b)));
          }
          if(vK.x<1.5){ // a hoof: an open horseshoe, deep at the toe
            float r=length(p*vec2(1.,.92));
            return (smoothstep(.34,.62,r)*(1.-smoothstep(.86,1.05,r))*(1.-smoothstep(-.35,-.8,p.y)*(1.-smoothstep(.2,.5,abs(p.x))))+.35*(1.-smoothstep(.2,.9,r)))*(.75+.25*p.y);
          }
          if(vK.x<2.5){ // torn turf: ragged, never round
            vec4 n=texture2D(noise,vWorld.xz*.31+vK.y),m=texture2D(noise,vWorld.xz*.9+vK.y*3.1),h=texture2D(noise,vWorld.xz*2.7+vK.y*1.7);
            float r=length(p*vec2(1.,.94)+(m.ba-.5)*1.1)+(n.b-.5)*1.3+(h.a-.5)*1.1;
            return (1.-smoothstep(.26,.78,r))*clamp(.35+1.3*h.b,.3,1.);
          }
          float e=abs(p.x); // a wheel: two soft edges and a pressed bed
          return (1.-smoothstep(.55,.95,e))*(1.-smoothstep(.82,1.12,abs(p.y)))*(.7+.6*(texture2D(noise,vWorld.xz*.9).a-.4));
        }
        void main(){
          float d=dent(vP),at=d*vK.z;
          if(vK.z<.01)discard;
          // The far lip catches the light, the near one lies in shade.
          float rim=dent(vP+vec2(.0,.13))-dent(vP-vec2(.0,.13));
          if(d<.004&&abs(rim)<.01)discard;
          vec3 c=mix(vec3(1.),vK.x>1.5&&vK.x<2.5?torn:print,at)*(1.+rim*lip*vK.z);
          gl_FragColor=vec4(pow(c,vec3(press)),1.);
        }`,
    });
  }
  // Arrows and shields are lit like everything else that stands on the ground, and sink away when their time is up.
  function qwThingPaint(cast) {
    const m = cast ? new $d({ side: pn }) : new Ms({ vertexColors: true, side: pn });
    m.onBeforeCompile = (s) => {
      s.uniforms.now = qwG.now;
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
        attribute vec4 ta; // place, heading
        attribute vec4 tb; // lean, size, twist, 1 for a shield, 2 for a broken one
        attribute vec4 tc; // dye, seen
        attribute vec2 wt;
        uniform float now;
        varying vec3 vFace; flat varying vec3 vPick;
        vec3 qwTurn(vec3 p){
          float c=cos(tb.z),s=sin(tb.z);p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);
          c=cos(tb.x);s=sin(tb.x);p=vec3(p.x,p.y*c-p.z*s,p.z*c+p.y*s);
          c=cos(ta.w);s=sin(ta.w);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);
        }`)
        .replace("#include <beginnormal_vertex>", "vec3 objectNormal=qwTurn(normal);")
        .replace("#include <color_vertex>", `#include <color_vertex>
          float mark=step(.98,min(color.r,color.b));vColor.rgb=mix(vColor.rgb,tc.rgb,mark);
          vFace.z=mark*step(.5,tb.w);`)
        .replace("#include <begin_vertex>", `
          float age=(now-wt.x)/wt.y;
          vFace.xy=position.xz;vPick=vec3(fract(tb.z*7.31+ta.w),step(1.6,abs(tb.x)),tb.w);
          vec3 transformed=qwTurn(position*tb.y)*step(0.,age)*step(age,1.)*tc.a+ta.xyz;
          transformed.y-=smoothstep(.97,1.,age)*.42*tb.y;`);
      // A broken shield has lost a part of every plank.
      const split = "if(vPick.z>1.5&&vFace.y>.03+.17*(fract(sin(floor(vFace.x*13.+.5)*7.7+vPick.x*61.)*91.7)-.45)+.02*sin(vFace.x*190.))discard;";
      if (cast) return void (s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vFace; flat varying vec3 vPick;\nvoid main() {\n" + split));
      s.uniforms.dim = qwG.dim;
      // A shield face: planks under worn paint, four plain patterns, bare boards on the back.
      s.uniforms.noise = { value: m0 };
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vFace; flat varying vec3 vPick; uniform sampler2D noise; uniform float dim;")
        .replace("#include <color_fragment>", `#include <color_fragment>
          ${split}
          if(vFace.z>.5){
            vec2 q=vFace.xy;float b=floor(q.x*13.+.5),gap=abs(fract(q.x*13.+.5)-.5),kind=floor(vPick.x*4.),wear=texture2D(noise,q*.9+vPick.x*5.).a,fine=texture2D(noise,q*vec2(7.,1.6)+vPick.x*3.).a;
            vec3 wood=vec3(.150,.100,.056)*(.75+.5*fract(sin(b*12.9+vPick.x*78.)*437.5))*(.7+.6*fine);
            float on=kind<1.?1.:kind<2.?smoothstep(-.004,.004,q.x):kind<3.?smoothstep(.030,.036,min(abs(q.x),abs(q.y))):1.-smoothstep(.070,.076,abs(q.x));
            on*=smoothstep(.54,.78,wear*.8+fine*.5)*.86*(1.-vPick.y);
            diffuseColor.rgb=mix(wood,mix(vec3(dot(vColor.rgb,vec3(.33))),vColor.rgb,.86)*(.42+.4*fine),on)*(1.-.5*smoothstep(.43,.48,gap));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.062,.038),.75*smoothstep(.38,.72,texture2D(noise,q*2.6-vPick.x*9.).b)); // mud
          }
          if(vPick.z>.5){
            diffuseColor.rgb*=dim;
          }`);
    };
    return m;
  }
  function qwPiece(P, N, C, I) {
    const g = new li();
    return g.setAttribute("position", new qt(P, 3)), g.setAttribute("normal", new qt(N, 3)), g.setAttribute("color", new qt(C, 3)), I && g.setIndex(I), g;
  }
  function qwArrow() {
    const P = [], N = [], C = [], add = (geo, c) => { const q = geo.toNonIndexed(), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) P.push(p.getX(i), p.getY(i), p.getZ(i)), N.push(n.getX(i), n.getY(i), n.getZ(i)), C.push(...c); };
    add(new Qr(0.0085, 0.0085, 0.40, 3, 1, true).translate(0, 0.17, 0), [0.40, 0.27, 0.15]);
    for (const a of [0.4, 2.0]) add(new jn(0.062, 0.095).translate(0, 0.325, 0).rotateY(a), [0.62, 0.59, 0.52]);
    return qwPiece(P, N, C);
  }
  // A round shield, a heater and the tall bent shield of Rome, all a little hollow.
  function qwShield(shape) {
    const P = [], N = [], C = [], I = [], rows = 5, n = 18, rim = (a) => shape === "round" ? [Math.cos(a), Math.sin(a)] : shape === "tall" ? [Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.35 * 0.72, Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.35 * 1.18] : ((x, y) => [x * 0.78, y > 0 ? Math.min(y * 1.2, 0.86) : y * 1.14 * (1 - 0.0 * x)])(Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** (Math.sin(a) > 0 ? 0.55 : 0.95), Math.sin(a));
    for (let r = 0; r <= rows; r++) for (let i = 0; i < n; i++) {
      const k = [0.001, 0.17, 0.22, 0.86, 0.9, 1][r], [x, z] = rim(i / n * Math.PI * 2), high = (shape === "tall" ? 0.15 * (0.52 - (x * k) ** 2) : 0.07 * (1 - k * k)) + (r < 2 ? 0.035 : 0);
      P.push(x * k * 0.27, high + 0.02, z * k * 0.27), N.push(x * (shape === "tall" ? 0.9 : 0.35) * k, 1, z * (shape === "tall" ? 0 : 0.35) * k), C.push(...r < 2 ? [0.17, 0.18, 0.20] : r > 3 ? [0.13, 0.105, 0.075] : [1, 1, 1]);
      if (r) { const a = (r - 1) * n + i, b = (r - 1) * n + (i + 1) % n; I.push(a, b, a + n, b, b + n, a + n); }
    }
    return qwPiece(P, N, C, I);
  }
  // Clods of sod: a few lumps, dark below, with grass still on them.
  function qwClods(top) { // a few crumbs of sod and earth, none like another
    const P = [], N = [], C = [], small = [0.040, 0.021, 0.027, 0.014, 0.018, 0.011];
    small.forEach((w, k) => {
      const q = new jc(1, 0), p = q.toNonIndexed ? q.toNonIndexed() : q, at = p.attributes.position, a = k * 2.4 + 0.7 * qu(k, 3), r = k ? 0.05 + 0.13 * qu(k, 9) : 0, turn = 6 * qu(k, 21), c = Math.cos(turn), d = Math.sin(turn);
      for (let i = 0; i < at.count; i++) {
        const x = at.getX(i), y = at.getY(i), z = at.getZ(i), lump = 0.62 + 0.62 * qu(Math.round(x * 9) + k * 31, Math.round(y * 9) * 7 + Math.round(z * 9) * 57), u = x * 1.5 * lump, v = z * 0.9 * lump;
        at.setXYZ(i, u * c + v * d, y * lump, v * c - u * d);
      }
      p.computeVertexNormals();
      const n = p.attributes.normal;
      for (let i = 0; i < at.count; i++) {
        const y = at.getY(i), l = Math.hypot(n.getX(i), n.getY(i) + 0.7, n.getZ(i)) || 1;
        P.push(Math.cos(a) * r + at.getX(i) * w, y * w * 0.55 + w * 0.12, Math.sin(a) * r + at.getZ(i) * w), N.push(n.getX(i) / l, (n.getY(i) + 0.7) / l, n.getZ(i) / l), C.push(...k % 3 || y < 0.35 ? [1, 1, 1] : top);
      }
    });
    return qwPiece(P, N, C);
  }
  function qwStart(view) {
    if (qwG.scene === view.scene) return;
    for (const k of ["marks", "arrows", "round", "heater", "tall", "clods"]) qwG[k]?.mesh.removeFromParent(), qwG[k]?.mesh.geometry.dispose();
    qwG.scene = view.scene, qwG.now ??= { value: 0 }, qwG.press ??= { value: 1 }, qwG.dim ??= { value: 1 }, qwG.fell.length = 0, qwG.last.clear(), qwG.cells.clear();
    const map = view.game.options.map, look = qwG.look = qwLooks[map === "oasis" ? "sand" : map === "fjord" ? "snow" : map === "caldera" ? "ash" : "grass"];
    qwG.marks = qwRing(view, qwFlat(), qwMarkPaint(look), 7000, [["wa", 4], ["wb", 4], ["wt", 2]], 1);
    const things = (geo, cap) => { const r = qwRing(view, geo, qwG.lit ??= qwThingPaint(false), cap, [["ta", 4], ["tb", 4], ["tc", 4], ["wt", 2]], 2); r.mesh.castShadow = r.mesh.receiveShadow = true, r.mesh.customDepthMaterial = qwG.cast ??= qwThingPaint(true); return r; };
    qwG.arrows = things(qwArrow(), 1000), qwG.round = things(qwShield("round"), 40), qwG.heater = things(qwShield("heater"), 40), qwG.tall = things(qwShield("tall"), 40), qwG.clods = things(qwClods(look.clod), 800), qwG.clods.mesh.castShadow = false, qwG.soil = new et((lnLooks[map] || lnLooks.river).mud);
  }
  function qwMark(kind, x, z, yaw, wide, long, strength, life) {
    qwPut(qwG.marks, { wa: [x, z, yaw, kind], wb: [wide, long, qwRand() * 9, strength], wt: [qwG.now.value, life] });
  }
  var qwGround = (g, x, z) => gi(x, z, g.height) && !g.grid[Le(x, z)] && g.visible[Le(x, z)];
  function qwArrowAt(g, x, z, angle, y = 0) {
    if (!qwGround(g, x, z)) return;
    qwPut(qwG.arrows, { ta: [x, y + 0.02 - 0.05 * qwRand(), z, angle + (qwRand() - 0.5) * 0.7], tb: [-0.35 - 0.62 * qwRand(), 0.92 + 0.2 * qwRand(), qwRand() * 3, 0], tc: [1, 1, 1, 1], wt: [qwG.now.value, 130 + 130 * qwRand()] });
  }
  // A shield falls from a man who dies or throws it away to run faster. Few are left lying: most are picked up, and a field
  // strewn with them reads as a field of discs. Nearly all lie broken, on edge, or half in the mud.
  function qwDrop(view, u, chance) {
    const g = view.game, d = u && te[u.kind];
    if (!d || !qwG.marks || d.role === "Siege" || d.role === "Worker" || d.range > 2 || u.post || qwRand() > chance || !qwGround(g, u.x, u.z)) return;
    const realm = g.teams[u.team]?.faction, now = qwG.now.value;
    if (realm === "japan" || d.mounted) return;
    qwG.fell = qwG.fell.filter((q) => now - q.t < 170 && now >= q.t);
    let near = 0;
    for (const q of qwG.fell) { const far = (q.x - u.x) ** 2 + (q.z - u.z) ** 2; if (far < 4) return; near += far < 30; }
    if (near > 1) return;
    qwG.fell.push({ x: u.x, z: u.z, t: now });
    const a = qwRand() * 6.28, c = qtDye(u.team), k = (typeof knDyes === "undefined" ? 0.30 : 0.52) + 0.20 * qwRand(), ring = realm === "rome" ? qwG.tall : realm === "vale" || realm === "france" ? qwG.heater : qwG.round;
    const way = qwRand(), edge = way < 0.45, over = way > 0.78, lean = (qwRand() < 0.5 ? -1 : 1) * (edge ? 0.75 + 0.45 * qwRand() : 0.12 + 0.25 * qwRand()), broken = !edge || qwRand() < 0.62 ? 2 : 1; // stuck on edge, or flat, or face down; a whole one never lies flat, for that is a disc
    qwPut(ring, { ta: [u.x + Math.cos(a) * 0.45, edge ? 0.03 + 0.05 * qwRand() : (over ? 0.085 : -0.02) + Math.abs(Math.sin(lean)) * 0.20, u.z + Math.sin(a) * 0.45, qwRand() * 6.28], tb: [lean + (over ? Math.PI : 0), 0.80 + 0.14 * qwRand(), edge && broken > 1 ? (lean > 0 ? 0 : Math.PI) + 0.5 * (qwRand() - 0.5) : qwRand() * 6.28, broken], tc: [c.r * k, c.g * k, c.b * k, 1], wt: [qwG.now.value, 170 + 120 * qwRand()] });
  }
  // Three times a second: every moving man the player sees leaves a print now and then; a crowd tears the turf.
  function qwTread(view, s) {
    const g = view.game, now = qwG.now.value, wide = view.view.span < 46, snow = g.options.map === "fjord";
    for (const u of g.units) {
      if (u.post || u.climb || u.hp <= 0 || !g.seen(u) || !view.inFrame(u, 9)) continue;
      const q = qwG.last.get(u.id) || (qwG.last.set(u.id, { x: u.x, z: u.z, s: u.id & 1 }), qwG.last.get(u.id)), d = te[u.kind], dx = u.x - q.x, dz = u.z - q.z, far = dx * dx + dz * dz, wheel = d.role === "Siege" || !!u.wagon || wrCart(u.kind), fighting = !!u.swing, w = wheel ? 3 : d.mounted ? 2 : 1;
      if (far > 9) { q.x = u.x, q.z = u.z; continue; }
      const step = wheel ? 0.62 : d.mounted ? 0.5 : 0.44;
      if (far < step * step && !(fighting && qwRand() < 0.10)) continue;
      const yaw = far > 0.002 ? Math.atan2(dx, dz) : u.angle, sx = Math.cos(yaw), sz = -Math.sin(yaw), x = u.x, z = u.z, cell = Le(x, z);
      if (g.grid[cell]) { q.x = x, q.z = z; continue; }
      let c = qwG.cells.get(cell);
      c || qwG.cells.set(cell, c = { heat: 0, at: now, torn: 0 });
      // The ground forgets slowly.
      const past = now - c.at;
      c.heat *= Math.exp(-past / 90), c.torn = Math.max(0, c.torn - past / 45), c.at = now, c.heat += w * (fighting ? 1.6 : 1);
      far >= step * step && (q.s = -q.s || 1, q.x = x, q.z = z);
      if (u.kind !== "villager" || qwRand() < 0.25) s.scars.stamp(0, x + (qwRand() - 0.5) * 0.4, z + (qwRand() - 0.5) * 0.4, 0.36 + 0.14 * w + 0.24 * qwRand(), (fighting ? 0.17 : 0.07) * Math.min(w, 2.2) * (snow ? 0.7 : 1));
      if (!wide) continue;
      const life = 110 + 90 * qwRand();
      if (wheel) for (const e of [-0.34, 0.34]) qwMark(3, x + sx * e, z + sz * e, yaw, 0.075, 0.36, 0.62, life);
      else if (c.heat < 26 && qwRand() < (d.mounted ? 0.75 : 0.5)) {
        const side = q.s * (d.mounted ? 0.13 : 0.085), turn = yaw + (qwRand() - 0.5) * 0.35;
        d.mounted ? (qwMark(1, x + sx * side, z + sz * side, turn, 0.078, 0.088, 0.75, life), qwRand() < 0.6 && qwMark(1, x - sx * side - Math.sin(yaw) * 0.26, z - sz * side - Math.cos(yaw) * 0.26, turn, 0.078, 0.088, 0.68, life)) : qwMark(0, x + sx * side, z + sz * side, turn, 0.048, 0.105, 0.62, life);
      }
      // Hooves at speed and struggling feet rip the sod.
      if ((c.heat > 12 || fighting && c.heat > 5 || d.mounted && u.momentum > 1.4) && c.torn < 4.4 && qwRand() < (fighting ? 0.5 : 0.24)) {
        const tx = x + (qwRand() - 0.5) * 0.9, tz = z + (qwRand() - 0.5) * 0.9, size = 0.8 + 0.7 * qwRand(), k = 0.75 + 0.5 * qwRand();
        c.torn++, qwMark(2, tx, tz, yaw + (qwRand() - 0.5), 0.27 * size, 0.46 * size, 0.6 + 0.4 * qwRand(), 160 + 130 * qwRand());
        qwRand() < 0.42 && qwPut(qwG.clods, { ta: [tx + Math.sin(yaw) * -0.22, 0.004, tz + Math.cos(yaw) * -0.22, qwRand() * 6.28], tb: [0, 0.7 + 0.75 * qwRand(), 0, 0], tc: [qwG.soil.r * k, qwG.soil.g * k, qwG.soil.b * k, 1], wt: [now, 150 + 110 * qwRand()] });
      }
    }
    if (now - qwG.sweep > 20 || now < qwG.sweep) {
      qwG.sweep = now;
      for (const [k, c] of qwG.cells) now - c.at > 240 && qwG.cells.delete(k);
      for (const id of qwG.last.keys()) g.objects.has(id) || qwG.last.delete(id);
    }
  }
  if (typeof document !== "undefined") gwOn("wear", {
    loaded() { qwG.scene && [qwG.marks, qwG.arrows, qwG.round, qwG.heater, qwG.tall, qwG.clods].forEach((r) => r.a.wt.array.fill(-1e6)), qwG.scene = null, qwG.beat = -1; },
    effect(view, e) {
      if (!qwG.marks || qwG.scene !== view.scene) return;
      const g = view.game, fx = e.fx;
      if (fx && fx.style === "light") {
        // One that missed stands where it fell. Of those that struck home, some had a second arrow beside them.
        if (fx.result === "ground") qwArrowAt(g, fx.x, fx.z, fx.angle);
        else if (fx.result !== "structure" && qwRand() < 0.3) { const k = 0.35 + 0.9 * qwRand(), a = fx.angle + (qwRand() - 0.5) * 1.1; qwArrowAt(g, fx.x + Math.sin(a) * k, fx.z + Math.cos(a) * k, fx.angle); }
      } else if (e.name === "fall" && e.id) qwDrop(view, g.objects.get(e.id) || e, 0.24);
    },
    scene(view) {
      qwStart(view);
      const g = view.game;
      qwG.now.value = g.time, qwG.dim.value = view.quality === 0 ? 0.78 : 1, qwG.press.value = view.quality === 0 ? 0.42 : 1; // Performance mode darkens finished colour, not light
      if (qwG.beat !== g.ticks) qwG.beat = g.ticks, g.ticks % 3 === 2 && qwTread(view, lnState(view));
      for (const r of [qwG.marks, qwG.arrows, qwG.round, qwG.heater, qwG.tall, qwG.clods]) qwSend(r);
      view.view.span < 34 || (qwG.clods.mesh.visible = false); // too small to see from further up
    },
  });
