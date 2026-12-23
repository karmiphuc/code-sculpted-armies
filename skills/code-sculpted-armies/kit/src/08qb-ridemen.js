  // ===== Ride with your men, part 4: men and trees within arm's reach of the lens =====
  // A twin of the soldiers' paint, worn only during a ride. It leaves out the black cartoon hull, keeps the fallen in their own
  // colours, and lets whoever stands in the way melt out of the picture. Their shadows stay: they are still there.

  // A twin of any paint: the same shader, with a few lines of ours on top.
  function rideTwin(base, key, change) {
    const twin = base.clone();
    twin.defines = base.defines && { ...base.defines };
    twin.onBeforeCompile = (s, r) => { base.onBeforeCompile.call(base, s, r), Object.assign(s.uniforms, rideU()), change(s); };
    twin.customProgramCacheKey = () => base.customProgramCacheKey() + "/ride-" + key;
    return twin;
  }
  var rideGrain = "fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))";
  function rideCloth() {
    return rideTwin(Y4, "cloth", (s) => {
      s.vertexShader = `uniform vec4 rideMen[16],rideHero; varying float rideShown,rideInked,rideLed; varying vec3 rideSpot;
        ` + s.vertexShader.replace("#include <batching_vertex>", `
          #include <batching_vertex>
          #ifdef USE_BATCHING
            float rideWho=batchingMatrix[0][3];batchingMatrix[0][3]=0.;
          #endif`).replace("#include <project_vertex>", `
          #include <project_vertex>
          rideShown=1.;rideLed=0.;
          rideInked=all(lessThan(abs(color.rgb-vec3(24.,19.,17.)/255.),vec3(.0017)))?1.:0.;
          vec4 rideP=vec4(transformed,1.);
          #ifdef USE_BATCHING
            rideP=batchingMatrix*rideP;
            // Whose limb is it? Every part of a man on the list carries his number (see rideOwner). Zero: nobody of note.
            int rideMan=int(rideWho*1e8+.5);
            if(rideMan>0&&rideMan<17)rideShown=rideMen[rideMan-1].x;
            if(rideMan==1)rideLed=rideHero.w;
          #endif
          rideSpot=(modelMatrix*rideP).xyz;`);
      s.fragmentShader = `uniform vec3 rideEye,rideSunTint; uniform float rideK; uniform sampler2D rideNoise; varying float rideShown,rideInked,rideLed; varying vec3 rideSpot;
        ` + s.fragmentShader.replace("void main() {", `void main() {
          if(rideInked>.99)discard;
          // A blade or a banner right at the lens dissolves too, whoever holds it.
          float rideSee=rideShown*mix(1.,smoothstep(.36,.82,distance(rideSpot,rideEye)),rideK);
          if(rideSee<.999&&${rideGrain}>=rideSee)discard;`)
        // The man one follows stands a little clear of the crowd: light along his outline, warmer and stronger for a marshal.
        .replace("#include <opaque_fragment>", `
          if(rideLed>0.){
            float rideRim=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);
            outgoingLight+=rideLed*(rideRim*(.30+.5*outgoingLight)*mix(vec3(1.),rideSunTint,.6)+.05*outgoingLight);
          }
          #include <opaque_fragment>`)
        // The realistic soldiers ask how many centimetres one pixel covers. From above that is one number; down here it goes with distance.
        .replace(/uniform float knCalm;\s*uniform float knPix;/, `uniform vec4 rideFine;
          #define knPix max(.05,distance(rideSpot,rideEye)*rideFine.x)
          #define knCalm (1.-smoothstep(28.,70.,152./knPix))`)
        // The fallen: their own cloth, steel and skin, a little paler, with the dirt of the field on them. Not black rubber.
        .replace(/if\((vTeam\.a)<-\.5\)\{[^}]*\}/, (_, state) => `if(${state}<-.5){
          float rideGone=(-${state}-1.)*.125,rideGrey=dot(outgoingLight,vec3(.3,.55,.15));
          vec4 rideDirt=texture2D(rideNoise,rideSpot.xz*.83+rideSpot.y*vec2(.41,.27));
          outgoingLight=mix(vec3(rideGrey)*vec3(1.03,.99,.92),outgoingLight,mix(.78,.62,rideGone))*mix(.92,.78,rideGone);
          outgoingLight=mix(outgoingLight,vec3(1.02,.78,.55)*(rideGrey*.55+.02),smoothstep(.40,.72,rideDirt.a*.6+rideDirt.b*.4)*mix(.45,.68,rideGone));
        }`);
    });
  }
  // Every page of soldiers wears it while the ride lasts. Pages come and go, so this asks each frame.
  function rideWear(view, kit) {
    for (const { mesh } of view.actors?.pages || []) mesh.material === Y4 && (mesh.material = kit.cloth);
  }
  function rideStrip(view) {
    const cloth = ride.kit?.cloth;
    for (const { mesh } of view.actors?.pages || []) mesh.material === cloth && (mesh.material = Y4);
  }

  // Who stands in the way, eased over four tenths of a second, so nobody pops in or out.
  function ridePeople(view, dt) {
    const R = ride, g = view.game, list = rideU().rideMen.value, eye = R.camera.position, m = R.camera.matrixWorld.elements, shown = R.shown || new Map(), next = R.shown = new Map(), near = [], ax = -m[8], az = -m[10], af = Math.hypot(ax, az) || 1, wide = R.tan * R.camera.aspect;
    const wx = R.pose.x - eye.x, wz = R.pose.z - eye.z, wl = Math.hypot(wx, wz) || 1;
    for (const u of g.units) {
      const dx = u.x - eye.x, dz = u.z - eye.z;
      if (dx * dx + dz * dz > 25) continue;
      const model = view.models.get(u.id);
      if (!model?.visible) continue;
      const d = te[u.kind], p = model.position, x = p.x - eye.x, z = p.z - eye.z, far = Math.hypot(x, z), was = shown.get(u.id), slack = was < 0.6 ? 1.18 : 1;
      let see = 1;
      if (R.e > 0.72) {
        if (u === R.unit) see = R.arm < (d.large || d.role === "Siege" ? 2 : d.mounted ? 1.5 : 0.95) * slack ? 0 : 1;
        else {
          const high = eye.y - p.y;
          if (high > -0.6 && high < (d.large ? 2.9 : d.mounted ? 2.4 : 1.7)) {
            const along = (x * wx + z * wz) / wl, beside = Math.abs(x * wz - z * wx) / wl, deep = (x * ax + z * az) / af, off = Math.abs(x * az - z * ax) / af;
            // Too close; or between the lens and the man it follows; or out of the picture himself, with only his spear in it.
            if (far < (d.large ? 2.6 : d.mounted ? 1.9 : 1.2) * slack) see = 0;
            else if (along > 0 && along < wl - 0.35 && beside < (d.mounted ? 0.72 : 0.42) * slack) see = 0;
            else if (far < 3.4 && (deep < 0.3 || off > deep * wide + 0.25 * slack)) see = 0;
          }
        }
      }
      const now = was === undefined ? see : was + Math.sign(see - was) * Math.min(Math.abs(see - was), dt / 0.4);
      next.set(u.id, now), near.push([u === R.unit ? -1 : now < 1 ? far : 99, u.id, now, p, d.role === "Siege" ? 2.2 : 0.5]);
    }
    rideU().rideFine.value.x = 304 * R.tan / view.gl.getContext().drawingBufferHeight;
    rideU().rideHero.value.w = R.unit?.hp > 0 ? R.e * (R.unit.star ? 1.5 : 0.85) : 0;
    // Number one is the man one follows; the others are those on their way out or back. A man keeps his number while he has one.
    const had = R.numbers || new Map(), numbers = R.numbers = new Map(), taken = new Set([1]);
    near.sort((a, b) => a[0] - b[0]), R.fading = near.filter((q) => q[0] < 99).slice(0, 16);
    for (const q of R.fading) { const n = q[0] < 0 ? 1 : had.get(q[1]) > 1 ? had.get(q[1]) : 0; n && (numbers.set(q[1], n), taken.add(n)); }
    for (const q of R.fading) {
      let n = numbers.get(q[1]);
      if (!n) { for (n = 2; taken.has(n); n++); if (n > 16) continue; numbers.set(q[1], n), taken.add(n); }
      list[n - 1].x = q[2];
    }
    for (let n = 1; n <= 16; n++) taken.has(n) && (n > 1 || numbers.size && R.fading[0]?.[0] < 0) || (list[n - 1].x = 1);
  }

  // Every part a soldier is made of is drawn with its own matrix, whose last row says nothing: 0 0 0 1. The first of those zeros
  // carries the number of the man, small enough (a hundred-millionth) that a shadow drawn with it does not move.
  function rideOwner(actors) {
    const draw = actors.draw, submit = actors.submit, add = actors.add;
    let who = 0;
    // The realistic soldiers hand over each piece with one matrix for the whole man, so his place says who he is.
    if (add) return void rideSwap(actors, "add", function (shape, matrix, bone, army, seed, state) {
      const m = matrix.elements;
      let n = 0;
      if (state >= 0) for (const q of ride.fading) { const x = q[3].x - m[12], z = q[3].z - m[14]; if (x * x + z * z < (q[4] > 1 ? q[4] : 4e-4)) { n = ride.numbers.get(q[1]) || 0; break; } }
      m[3] = n * 1e-8;
      try { return add.call(this, shape, matrix, bone, army, seed, state); } finally { m[3] = 0; }
    });
    rideSwap(actors, "submit", (t) => {
      if (!who || !t.isMesh) return submit(t);
      const m = t.matrixWorld.elements;
      m[3] = who * 1e-8;
      try { submit(t); } finally { m[3] = 0; }
    });
    rideSwap(actors, "draw", function (e, tint) {
      const id = e.userData.entity, numbers = ride.numbers;
      who = tint < 0 || !numbers ? 0 : numbers.get(id) || 0;
      // The crew of an engine has no name of its own: it goes with the engine.
      if (!who && tint > 0 && id === undefined) for (const q of ride.fading) if ((q[3].x - e.position.x) ** 2 + (q[3].z - e.position.z) ** 2 < q[4]) { who = numbers.get(q[1]) || 0; break; }
      try { return draw.call(this, e, tint); } finally { who = 0; }
    });
  }

  // The standard of a legion. From above it stands in front of its marshal; down here he wears it, fixed at the shoulder and
  // small enough to look past, so one knows him by it in any crowd.
  function rideStandards(view) {
    const S = view.lgField, g = view.game;
    if (!S || S.scene !== view.scene) return;
    for (const l of g.war?.legion?.l || []) {
      const m = S.map.get(l.id), u = m?.group.visible && l.star && g.get(l.star), model = u && view.models.get(u.id);
      if (!model) continue;
      const a = model.rotation.y, d = te[u.kind], k = ride.e, back = d.mounted ? 0.34 : 0.17, side = d.mounted ? 0.30 : 0.24, p = m.group.position;
      const x = model.position.x - Math.sin(a) * back + Math.cos(a) * side, y = model.position.y + (d.mounted ? 0.62 : 0.34), z = model.position.z - Math.cos(a) * back - Math.sin(a) * side;
      p.set(rideLerp(p.x, x, k), rideLerp(p.y, y, k), rideLerp(p.z, z, k)), m.group.rotation.y += rideTurn(a - m.group.rotation.y) * k, m.group.scale.setScalar(rideLerp(m.group.scale.x, 0.70, k));
      // It goes when he goes, and never hangs before the lens.
      const e = ride.camera.position;
      k > 0.9 && ((ride.shown?.get(u.id) ?? 1) < 0.6 || Math.hypot(p.x - e.x, p.z - e.z) < 1.2) && (m.group.visible = false);
    }
  }

  // ----- Trees and rocks at the lens -----
  // The whole tree goes, trunk and crown together, when it stands at the lens or on the line to the man. Like the men, it is
  // either there or gone; the change takes four tenths of a second.
  function rideGrove(view, dt) {
    const R = ride, u = rideU(), land = view.land, eye = R.camera.position, now = performance.now(), wx = R.pose.x - eye.x, wz = R.pose.z - eye.z, flat = Math.max(1e-4, wx * wx + wz * wz), drop = Math.max(0.01, eye.y - R.pose.y);
    let G = R.grove;
    if (!G || G.land !== land || now - G.t > 600 || Math.hypot(eye.x - G.x, eye.z - G.z) > 1.5) {
      const list = [], far = (4 + Math.sqrt(flat)) ** 2;
      for (const o of land.groups) {
        const wood = o.items[0]?.node.kind === "wood";
        for (const q of o.items) if (q.node.amount) {
          const x = q.node.x + (q.dx || 0), z = q.node.z + (q.dz || 0), d = (x - eye.x) ** 2 + (z - eye.z) ** 2;
          d < far && list.push({ id: q.node.id, x, z, high: (wood ? 2.9 : 1.0) * q.scale, wide: (wood ? (land.woods ? 1.8 : 1.45) : 0.95) * q.scale });
        }
      }
      G = R.grove = { land, list, t: now, x: eye.x, z: eye.z, shown: G?.land === land ? G.shown : new Map() };
    }
    const next = new Map(), out = [];
    for (const q of G.list) {
      // Only the part of the line that runs lower than its top counts, and nothing beside or behind the man.
      const was = G.shown.get(q.id), slack = was < 0.6 ? 1.2 : 1, from = Ie((eye.y - q.high) / drop, 0, 1), t = Math.max(from, Ie(((q.x - eye.x) * wx + (q.z - eye.z) * wz) / flat, 0, 1));
      const at = eye.y < q.high && Math.hypot(q.x - eye.x, q.z - eye.z) < q.wide * 1.2 * slack, see = R.e > 0.72 && (at || t < 0.88 && Math.hypot(q.x - eye.x - wx * t, q.z - eye.z - wz * t) < q.wide * (1 - 0.45 * t) * slack) ? 0 : 1;
      const shown = was === undefined ? see : was + Math.sign(see - was) * Math.min(Math.abs(see - was), dt / 0.4);
      next.set(q.id, shown), shown < 1 && out.push([q, shown]);
    }
    G.shown = next, u.rideLeafCount.value = Math.min(12, out.length);
    for (let i = 0; i < u.rideLeafCount.value; i++) u.rideLeaves.value[i].set(out[i][0].x, out[i][0].z, 0.04, out[i][1]);
  }
  function rideMelt(s) {
    s.vertexShader = "uniform vec4 rideLeaves[12]; uniform int rideLeafCount; varying float rideTree;\n" + s.vertexShader.replace("#include <project_vertex>", `
      #include <project_vertex>
      rideTree=1.;
      #ifdef USE_INSTANCING
        for(int i=0;i<rideLeafCount;i++){vec2 d=rideLeaves[i].xy-instanceMatrix[3].xz;if(dot(d,d)<rideLeaves[i].z)rideTree=rideLeaves[i].w;}
      #endif`);
    s.fragmentShader = "varying float rideTree;\n" + s.fragmentShader.replace("void main() {", `void main() {
      if(rideTree<.999&&${rideGrain}>=rideTree)discard;`);
  }
