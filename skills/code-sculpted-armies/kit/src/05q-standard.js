  // ===== Standards: every company carries its cloth on a pole =====
  // One man in about fourteen is the bearer. He is chosen by his number, keeps the standard while he lives, and stands for the
  // spirit of the men round him: the cloth flies while they hold, hangs when they waver, and falls when he does.
  // qtBearer(unit) answers for the soldiers' own drawing: null, or { spirit, droop, up, show } for a man who carries one.
  // A soldier model that has its own standard may set qtFlag.hold = (unit, model) => null (not drawn here) or { x, y, z, yaw, high }: the foot
  // of the pole and how far above it the fist is, so that the pole leans through his hand (knHoldStandard, 04yzz-stance.js).
  // The same cloth on a short pole marks a rally point, a map order or a forward base: a pennon planted in the ground.
  var qtFlag = { men: new Map(), down: [], n: 0, spots: [], mesh: null, room: 0, at: -1e9, now: 0, hold: knHoldStandard };
  function qtBearer(u) {
    return qtFlag.men.get(u.id) || null;
  }
  // The arms of each realm, read from its crest: white where the charge is, black for the cloth.
  function qtArms() {
    const names = Object.keys(Ht), cv = document.createElement("canvas"), x = cv.getContext("2d"), s = 128;
    cv.width = s * 8, cv.height = s, x.fillStyle = "#000", x.fillRect(0, 0, cv.width, s), x.fillStyle = x.strokeStyle = "#fff";
    names.slice(0, 8).forEach((name, i) => {
      const art = nr(name).split('stroke-width=".45">')[1] || "";
      x.save(), x.translate(i * s + s / 2, s / 2), x.scale(s / 42, s / 42), x.translate(-25, -25.5);
      for (const [, d] of art.matchAll(/<path d="([^"]+)"/g)) x.fill(new Path2D(d), "evenodd");
      for (const [, cx, cy, r, rest] of art.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"([^>]*)>/g)) x.beginPath(), x.arc(+cx, +cy, +r, 0, 7), /fill="none"/.test(rest) ? (x.lineWidth = 2, x.stroke()) : x.fill();
      x.restore();
    });
    const map = new la(cv);
    return map.anisotropy = 4, map;
  }
  var qtClothCode = `
    attribute vec4 fa; // place, heading of the cloth
    attribute vec4 fb; // size, droop, phase, tilt
    attribute vec4 fc; // dye, realm
    attribute vec4 fd; // cloth: long, high; pace of the wind; pole
    attribute float part;
    uniform float qtTime;
    varying vec3 vFlag; varying vec4 vDye; varying float vDown;
    vec3 qtLay(vec2 q){ // q.x along the cloth, q.y down from the head
      float d=fb.y>1.5?.35:fb.y,u=q.x,a=.10+d*.72,b=d*.92+.0001,L=fd.x*mix(1.,.90,d);
      vec3 p=vec3(sin(a+b*u)-sin(a),cos(a+b*u)-cos(a),0.)*L/b;
      float w=qtTime*(3.2+4.6*fd.z)*(1.-.35*d)+fb.z,go=u*(1.-.72*d);
      p.z+=(.17*sin(w-u*5.2)+.055*sin(w*1.7-u*9.7+q.y*2.6))*go*fd.x*(.55+.6*fd.z)+.085*d*u*sin(u*8.6+fb.z+q.y*1.1+.5*sin(w*.35));
      p.y+=.05*sin(w-u*4.4+1.)*go;
      p.y-=q.y*fd.y*(1.-.06*d*u);
      p.x-=q.y*d*u*.12*fd.x;
      return p;
    }
    vec3 qtTurn(vec3 p,float grow){ // lean with the pole, turn to the wind
      float c=cos(fb.w),s=sin(fb.w);
      p=vec3(p.x*c+p.y*s,p.y*c-p.x*s,p.z);
      float cy=cos(fa.w),sy=sin(fa.w);
      return vec3(p.x*sy+p.z*cy,p.y,p.x*cy-p.z*sy)*grow;
    }
    // Where a point of the cloth is, from the foot of the pole. A droop of 2 to 3 is a standard that falls: the cloth folds over the
    // grass beside the pole, each in its own way.
    vec3 qtAt(vec2 q){
      vec3 p=qtTurn(qtLay(q)+vec3(.012,fd.w-.05,0.),fb.x);
      if(fb.y<1.5)return p;
      float k=fract(fb.z*.731),m=fract(fb.z*.317),u=q.x,v=q.y,go=smoothstep(.45,1.,fb.y-2.),side=k>.5?1.:-1.;
      vec2 l=vec2(sin(fa.w),cos(fa.w)),a=vec2(l.y,-l.x);
      float s=fd.w-.05-v*fd.y*(1.-.45*u*m)+u*(m-.6)*.62+.07*sin(u*6.+k*9.)*u;
      float o=side*fd.x*(u*(.42+.30*k)-.20*u*u*sin(v*3.+m*6.)+.075*sin(u*11.+k*20.+v*2.)*u)+.06*sin(v*7.+m*9.)*u;
      float h=.030+min(u*3.,1.)*(.115*pow(abs(sin(u*7.+v*2.6*(m-.4)+k*8.)),1.6)+.055*abs(sin(v*6.5+u*3.7+m*7.)));
      return mix(p,vec3(l.x*s+a.x*o,h,l.y*s+a.y*o)*fb.x,go);
    }`;
  function qtStandards(scene, room) {
    const cols = 11, rows = 3, P = [], N = [], K = [], I = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) P.push(i / cols, j / rows, 0), N.push(0, 0, 1), K.push(1);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + cols + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const add = (geo, part) => { const q = geo.index ? geo.toNonIndexed() : geo, base = P.length / 3, p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) P.push(p.getX(i), p.getY(i), p.getZ(i)), N.push(n.getX(i), n.getY(i), n.getZ(i)), K.push(part), I.push(base + i); };
    add(new Qr(0.014, 0.022, 1, 6).translate(0, 0.5, 0), 0), add(new Qr(0, 0.036, 0.13, 6).translate(0, 0.065, 0), 2), add(new Qr(0.034, 0.034, 0.03, 6), 2);
    const geo = new li();
    geo.setAttribute("position", new qt(P, 3)), geo.setAttribute("normal", new qt(N, 3)), geo.setAttribute("part", new qt(K, 1)), geo.setIndex(I), geo.isInstancedBufferGeometry = true, geo.instanceCount = 0;
    for (const name of ["fa", "fb", "fc", "fd"]) { const a = new Cl(new Float32Array(room * 4), 4); a.setUsage(35048), qtFlag[name] && a.array.set(qtFlag[name].array.subarray(0, qtFlag.n * 4)), qtFlag[name] = a, geo.setAttribute(name, a); }
    if (!qtFlag.paint) {
      qtFlag.clock = { value: 0 }, qtFlag.arms = { value: qtArms() };
      const begin = `
        float tall=fd.w,grow=fb.x;
        vec3 transformed;
        if(part>.5&&part<1.5)transformed=qtAt(position.xy);
        else transformed=qtTurn(part<.5?vec3(position.x,position.y*tall,position.z):position+vec3(0.,tall,0.),grow);
        transformed+=fa.xyz;
        vFlag=vec3(position.xy,part);vDye=fc;vDown=smoothstep(2.6,3.,fb.y);`;
      const paint = qtFlag.paint = new Ms({ side: pn });
      paint.onBeforeCompile = (s) => {
        s.uniforms.qtTime = qtFlag.clock, s.uniforms.qtArms = qtFlag.arms;
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + qtClothCode)
          .replace("#include <beginnormal_vertex>", `
            vec3 objectNormal=normal;
            if(part>.5&&part<1.5){vec3 at=qtAt(position.xy);objectNormal=normalize(cross(qtAt(position.xy+vec2(0.,.04))-at,qtAt(position.xy+vec2(.04,0.))-at)+vec3(0.,0.,.00001));if(fb.y>2.9&&objectNormal.y<0.)objectNormal=-objectNormal;}
            else objectNormal=qtTurn(objectNormal,1.);`)
          .replace("#include <begin_vertex>", begin);
        s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vFlag; varying vec4 vDye; varying float vDown; uniform sampler2D qtArms;")
          .replace("#include <color_fragment>", `
            if(vFlag.z>.5&&vFlag.z<1.5){
              float u=vFlag.x,v=vFlag.y,cut=abs(v-.5);
              // A swallow's tail, with a frayed edge.
              if(u>.74+.52*cut+.012*sin(v*61.+vDye.r*30.))discard;
              vec2 mark=vec2((u-.34)*1.36+.5,.5-(v-.5)*1.06);
              float arms=mark.x>0.&&mark.x<1.?texture2D(qtArms,vec2((mark.x+floor(vDye.a+.5))/8.,mark.y)).r:0.;
              float hem=max(smoothstep(.435,.452,cut),smoothstep(.06,.045,u));
              vec3 pale=vec3(.60,.50,.32);
              diffuseColor.rgb=mix(vDye.rgb,pale,arms*.86);
              diffuseColor.rgb=mix(diffuseColor.rgb,mix(vDye.rgb*.42,pale*.8,.25),hem*.8);
              diffuseColor.rgb*=.90+.16*sin(u*37.+v*3.)*sin(v*53.);
              diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.075,.045),vDown*(.30+.35*smoothstep(-.2,.7,sin(u*9.+vDye.r*70.)*sin(v*7.+u*4.)))); // trodden into the mud
            }else diffuseColor.rgb=vFlag.z<.5?vec3(.105,.062,.032):vec3(.50,.33,.11);`)
          .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nif(vFlag.z>.5&&vFlag.z<1.5)totalEmissiveRadiance+=diffuseColor.rgb*.13;");
      };
      // Its shadow moves with the cloth.
      const cast = qtFlag.cast = new $d({ side: pn });
      cast.onBeforeCompile = (s) => {
        s.uniforms.qtTime = qtFlag.clock;
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + qtClothCode).replace("#include <begin_vertex>", begin);
        s.fragmentShader = s.fragmentShader.replace("void main() {", "varying vec3 vFlag;\nvoid main() {\nif(vFlag.z>.5&&vFlag.z<1.5&&vFlag.x>.74+.52*abs(vFlag.y-.5))discard;");
      };
    }
    const old = qtFlag.mesh, mesh = qtFlag.mesh = new ci(geo, qtFlag.paint);
    mesh.customDepthMaterial = qtFlag.cast, mesh.frustumCulled = mesh.matrixAutoUpdate = false, mesh.castShadow = true, mesh.renderOrder = 2, qtFlag.room = room, scene.add(mesh), old && (old.removeFromParent(), old.geometry.dispose());
  }
  function qtFlagBegin(view) {
    if (!qtFlag.mesh || qtFlag.mesh.parent !== view.scene) qtFlag.n = 0, qtStandards(view.scene, qtFlag.room || 64);
    qtFlag.n = 0;
  }
  function qtFlagEnd() {
    const n = qtFlag.n, m = qtFlag.mesh;
    m.geometry.instanceCount = n, m.visible = n > 0;
    if (n) for (const a of [qtFlag.fa, qtFlag.fb, qtFlag.fc, qtFlag.fd]) a.clearUpdateRanges(), a.addUpdateRange(0, n * 4), a.needsUpdate = true;
  }
  // One standard: place, heading of the cloth, size, droop 0..1, lean of the pole, side, realm, cloth long and high, pole.
  function qtPlant(x, y, z, yaw, size, droop, phase, tilt, dye, realm, long, high, wind, pole) {
    if (qtFlag.n === qtFlag.room) qtStandards(qtFlag.mesh.parent, qtFlag.room * 2);
    const i = qtFlag.n++ * 4, A = qtFlag.fa.array, B = qtFlag.fb.array, C = qtFlag.fc.array, D = qtFlag.fd.array;
    A[i] = x, A[i + 1] = y, A[i + 2] = z, A[i + 3] = yaw, B[i] = size, B[i + 1] = droop, B[i + 2] = phase, B[i + 3] = tilt, C[i] = dye.r, C[i + 1] = dye.g, C[i + 2] = dye.b, C[i + 3] = realm, D[i] = long, D[i + 1] = high, D[i + 2] = wind, D[i + 3] = pole;
  }
  // Dyed wool, not paint.
  function qtDye(team) {
    const L = qtFlag.dyes ??= [];
    if (L[team]) return L[team];
    const dye = typeof knDyes !== "undefined" && knDyes[team + 1];
    if (dye) return L[team] = dye.clone(); // the wool the new soldiers wear
    const c = new et(Ui[team]), g = c.r * 0.3 + c.g * 0.55 + c.b * 0.15;
    return L[team] = c.setRGB((c.r * 0.82 + g * 0.18) * 0.74, (c.g * 0.82 + g * 0.18) * 0.74, (c.b * 0.82 + g * 0.18) * 0.74);
  }
  var qtOrder = (u) => (Math.imul(u.id ^ 0x5bd1, 0x9e3779b1) >>> 0) / 4294967296;
  // Who takes it: not a man who needs both hands for a spear, a pike or a bow, while there is another.
  var qtHands = (u) => qtOrder(u) + (te[u.kind].range > 2 ? 0.6 : gwRole(u.kind) === "spear" ? 0.75 : te[u.kind].mounted ? 0.3 : 0);
  function qtMuster(view) {
    const g = view.game, men = [], F = qtFlag.men, near = new Set();
    for (const u of g.units) {
      if (u.hp <= 0 || u.post || u.climb || u.star || !moKind(u.kind).fight || te[u.kind].role === "Siege" || te[u.kind].large || !g.seen(u) || !view.inFrame(u, 5)) continue;
      men.push(u);
    }
    for (const [id, f] of F) {
      const u = g.objects.get(id);
      if (!u || u.hp <= 0 || u.rout > 0 || u.post || u.climb) {
        // He is down or running: the standard falls where he stood.
        F.delete(id), f.seen && f.at && qtFlag.down.filter((q) => $(q, f.at) < 60).length < 3 && qtFlag.down.push({ x: f.at.x, y: f.at.y, z: f.at.z, yaw: qu(id, 5) * 6.283, lean: 1.50 + 0.06 * qu(id, 11), team: f.team, id, t: qtFlag.now, realm: f.realm });
      } else near.add(u), f.men = 1, f.run = 0, f.sum = u.morale ?? 100;
    }
    const alone = [];
    for (const u of men) {
      if (near.has(u)) continue;
      let best = null, d = 34;
      for (const [id, f] of F) if (f.team === u.team && f.men < 19) { const b = g.objects.get(id), q = $(u, b); q < d && (d = q, best = f); }
      best ? u.rout > 0 ? best.run++ : (best.men++, best.sum += u.morale ?? 100) : u.rout > 0 || alone.push(u);
    }
    for (const [id, f] of F) {
      f.spirit = f.sum / f.men / 100 * (1 - f.run / (f.men + f.run));
      const u = g.objects.get(id);
      near.has(u) && men.includes(u) && f.men < 3 ? (f.thin = (f.thin || 0) + 1) > 12 && (f.out = true) : (f.thin = 0, f.out = false);
      f.out && f.show <= 0 && F.delete(id);
    }
    if (F.size >= 60) return;
    alone.sort((a, b) => qtHands(a) - qtHands(b));
    const taken = new Set();
    // A new man takes the standard up a breath after it fell. Two bearers do not stand side by side.
    const now = qtFlag.now, fell = (u) => qtFlag.down.some((q) => q.team === u.team && now >= q.t && now - q.t < 1.1 && $(q, u) < 40), beside = (u) => { for (const [id, f] of F) if (f.team === u.team && $(g.objects.get(id), u) < 9) return true; return false; };
    for (const u of alone) {
      if (taken.has(u) || F.size >= 60 || u.kind === "champion") continue; // the owner: champions carry no flags
      const mine = alone.filter((v) => v.team === u.team && !taken.has(v) && $(u, v) < 34);
      if (mine.length < 5 || fell(u) || beside(u)) continue;
      mine.sort((a, b) => $(a, u) - $(b, u)), mine.length = Math.min(mine.length, 16);
      for (const v of mine) taken.add(v);
      const again = qtFlag.down.some((q) => q.team === u.team && now >= q.t && now - q.t < 6 && $(q, u) < 60);
      F.set(u.id, { team: u.team, realm: Math.max(0, Object.keys(Ht).indexOf(g.teams[u.team].faction)), spirit: mine.reduce((s, v) => s + (v.morale ?? 100), 0) / mine.length / 100, men: mine.length, run: 0, sum: 0, droop: 0.4, show: again ? 0 : 1, yaw: view.view.angle + 1.5, vx: 0, vz: 0, wind: 0.6 });
    }
  }
  // The company gathers again: its standard goes up high.
  function qtCheer(view, e) {
    for (const [id, f] of qtFlag.men) { const b = view.game.objects.get(id); b?.team === e.team && $(b, e) < 40 && (f.up = qtFlag.now + 1.6); }
  }
  function qtFly(view, time, dt) {
    const g = view.game, span = view.view.span, F = qtFlag.men;
    qtFlag.now = time, qtFlag.clock.value = time % 1e4;
    if (performance.now() - qtFlag.at > 230) qtFlag.at = performance.now(), qtMuster(view);
    // The wind blows across the picture, so the arms can be read, and wanders a little; a marching man adds his own.
    const blow = view.view.angle + 1.42 + 0.33 * Math.sin(time * 0.11), gust = 0.55 + 0.3 * Math.sin(time * 0.43) + 0.15 * Math.sin(time * 1.31), wx = Math.sin(blow) * gust, wz = Math.cos(blow) * gust, big = Ie(1 + (span - 21) / 30, 1, 1.65);
    for (const [id, f] of F) {
      const u = g.objects.get(id), m = view.models.get(id);
      if (!u || !(f.seen = !!m?.visible)) continue;
      const own = qtFlag.hold?.(u, m), a = m.rotation.y, horse = te[u.kind].mounted, k = Math.min(1, dt * 5);
      if (own === null) continue;
      if (dt > 0 && f.at) { const vx = (m.position.x - f.at.x) / dt, vz = (m.position.z - f.at.z) / dt; f.vx += (Ie(vx, -4, 4) - f.vx) * k, f.vz += (Ie(vz, -4, 4) - f.vz) * k; }
      const sx = wx - f.vx * 0.5, sz = wz - f.vz * 0.5, pull = Math.min(1, Math.hypot(sx, sz)), to = Math.atan2(sx, sz), low = Ie(1.05 - f.spirit * 1.3, 0, 1);
      f.yaw += Math.atan2(Math.sin(to - f.yaw), Math.cos(to - f.yaw)) * Math.min(1, dt * 2.4), f.wind += (pull - f.wind) * k;
      f.droop += (Ie(Math.max(low, 0.62 - 0.55 * pull), 0.04, 1) - f.droop) * Math.min(1, dt * 2), f.show = Ie(f.show + (f.out ? -dt : dt) * 2.2, 0, 1);
      const cheer = f.up > time ? Math.sin(Math.PI * Math.min(1, (f.up - time) / 1.6)) : 0, side = own?.side ?? 0.19, x = own?.x ?? m.position.x + Math.cos(a) * side - Math.sin(a) * 0.13, z = own?.z ?? m.position.z - Math.sin(a) * side - Math.cos(a) * 0.13, y = own?.y ?? m.position.y + (horse ? 0.62 : 0.24);
      f.at ??= { x: 0, y: 0, z: 0 }, f.at.x = m.position.x, f.at.y = m.position.y, f.at.z = m.position.z;
      const sway = 0.035 * Math.sin(time * 1.3 + id) + (u.swing ? 0.05 * Math.sin(time * 5 + id) : 0) + low * 0.10;
      const yaw = own?.yaw ?? f.yaw + 0.18 * Math.sin(time * 0.7 + id), lean = sway + 0.12 * cheer * Math.sin(time * 9), off = (own?.high || 0) * Math.tan(lean);
      if (span < 60) qtPlant(x - Math.sin(yaw) * off, y + (own?.held ? 0 : 0.3 * cheer), z - Math.cos(yaw) * off, yaw, big * (0.4 + 0.6 * f.show), f.droop, id * 1.7, lean, qtDye(u.team), f.realm, 0.80, 0.60, f.wind, horse ? 2.05 : 2.25);
    }
    // A fallen standard tips over, lies a while in the grass, and is gone.
    qtFlag.down = qtFlag.down.filter((q) => {
      const t = time - q.t;
      if (t < 0 || t > 26) return false;
      const drop = Math.min(1, (t / 0.75) ** 2), bounce = t > 0.75 ? 0.07 * Math.exp(-(t - 0.75) * 5) * Math.abs(Math.sin((t - 0.75) * 9)) : 0;
      if (g.visible[Le(q.x, q.z)] && view.inFrame(q, 2) && span < 60) qtPlant(q.x, q.y + 0.045 - Math.max(0, t - 22) * 0.05, q.z, q.yaw, big, 2 + drop, q.id * 1.7, (q.lean - bounce) * drop, qtDye(q.team), q.realm, 0.80, 0.60, 0.02, 2.25);
      return true;
    });
  }
  // Pennons planted by the player's own orders: where new men gather, map orders, the forward base.
  function qtPennons(view, app, time) {
    const g = view.game;
    if (!app.selected || view.view.span > 60) return;
    const big = Ie(view.view.span / 22, 1, 1.7), realm = Math.max(0, Object.keys(Ht).indexOf(g.me.faction)), wind = 0.5, yaw = view.view.angle + 1.42 + 0.2 * Math.sin(time * 0.3);
    // Beside a wood or a house the pole is a tall one, and the leaves give way round it as they do for men (05l-land.js).
    qtFlag.spots.length = 0;
    const put = (p, size, team = 0) => {
      if (!view.inFrame(p, 2)) return;
      let tall = 1.32;
      for (const o of g.nodes) if (o.kind === "wood" && o.amount && (o.x - p.x) ** 2 + (o.z - p.z) ** 2 < 5.3) { tall = 2.3, size *= 1.15; break; }
      tall < 2 && g.towns[0].some((b) => Math.abs(b.x - p.x) < b.size / 2 + 1.4 && p.z < b.z && b.z - p.z < b.size / 2 + 2) && (tall = 2.3);
      qtFlag.spots.push({ x: p.x, z: p.z }), qtPlant(p.x, 0, p.z, yaw, size * big, 0.22 + 0.1 * Math.sin(time * 0.8 + p.x), p.x * 3 + p.z, 0.05, qtDye(team), realm, 0.56, 0.34, wind, tall);
    };
    for (const b of g.towns[0]) if (b.rally && b.hp > 0 && (qtV.picked.has(b.id) || qtV.over === b.id || qtV.hold > 0.3)) put(b.rally, 0.8);
    for (const k of ["claim", "march"]) { const f = g.me.cvFlags?.[k]; f && put(f, 1); }
    g.me.fob && put(g.me.fob, 1.15);
  }
  if (typeof document !== "undefined") gwOn("standards", {
    leaving() { qtFlag.men.clear(), qtFlag.down.length = 0, qtFlag.dyes = null; },
    loaded() { qtFlag.men.clear(), qtFlag.down.length = 0, qtFlag.dyes = null; },
    scene(view, app, tools, time, dt) { qtFly(view, time, dt), qtPennons(view, app, time); },
  });
