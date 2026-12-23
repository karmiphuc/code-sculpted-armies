  // ===== Quiet marks: all that the interface lays on the world =====
  // Picked men, orders, ranges and building plots are thin, soft lines on the ground, and bodies cover them.
  // Over the men there is nothing but a slim bar for those who are picked, pointed at, or badly hurt in the player's own army.
  // An order shows for about two seconds. Shift held for a third of a second explains the field: full routes, the reach of the
  // men in hand, and names. A tap, as for adding men or queueing an order, shows nothing.
  var qtV = { n: 0, room: 0, mesh: null, hold: 0, held: false, heldAt: 0, at: -1e5, always: false, picked: new Set(), over: 0, said: "", saidAt: 0 };
  var qtInk = { own: 0xf6ecd2, war: 0xe9ab85, foe: 0xe2796a, ally: 0x9fd6c4, bad: 0xdc6f5c, good: 0xcfe0b4 };
  function qtTone(ink) {
    const key = typeof ink === "number" ? ink : qtInk[ink] ?? ink;
    return (qtV.tones ??= new Map()).get(key) || (qtV.tones.set(key, new et(key)), qtV.tones.get(key));
  }

  // ----- One instanced sheet of lines: 0 ring (or a part of one), 1 stroke, 2 plot, 3 tick, 4 chevron -----
  function qtSheet(scene, room) {
    const geometry = new li(), old = qtV.mesh;
    geometry.setAttribute("position", new qt([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3)), geometry.isInstancedBufferGeometry = true, geometry.instanceCount = 0;
    for (const [name, size] of [["qa", 4], ["qb", 4], ["qc", 4], ["qd", 2]]) {
      const a = new Cl(new Float32Array(room * size), size);
      qtV[name] && old?.parent === scene && a.array.set(qtV[name].array.subarray(0, qtV.n * size)), a.setUsage(35048), qtV[name] = a, geometry.setAttribute(name, a);
    }
    qtV.paint ??= new Qn({
      uniforms: { grain: { value: 0.03 } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: `
        attribute vec4 qa; // x, y, z, heading
        attribute vec4 qb; // half width, half length, kind, line in pixels
        attribute vec4 qc; // colour, strength
        attribute vec2 qd;
        uniform float grain; // one pixel in tiles
        varying vec2 vP;
        flat varying vec4 vB,vC;
        flat varying vec2 vD;
        void main(){
          vP=position.xz*(qb.xy+(qb.w+5.)*grain*1.5);
          float s=sin(qa.w),c=cos(qa.w);
          vB=qb;vC=qc;vD=qd;
          gl_Position=projectionMatrix*viewMatrix*vec4(qa.xyz+vec3(vP.x*c+vP.y*s,0.,vP.y*c-vP.x*s),1.);
        }`,
      fragmentShader: `
        varying vec2 vP;
        flat varying vec4 vB,vC;
        flat varying vec2 vD;
        void main(){
          vec2 p=vP,h=vB.xy,q=abs(p);
          float d,f,fade=1.;
          if(vB.z<.5){
            float k=length(p/h);
            d=k*(k-1.)/max(length(p/(h*h)),.0001);f=fwidth(d);
            if(vD.y>0.)fade=1.-smoothstep(vD.y-.004,vD.y+.004,fract(atan(p.x,-p.y)/6.28318+vD.x));
          }else if(vB.z<1.5){
            float past=max(q.y-h.y,0.);
            d=length(vec2(p.x,past));f=max(fwidth(p.x),.0001);
            fade=mix(vD.x,vD.y,clamp(p.y/h.y*.5+.5,0.,1.));
          }else if(vB.z<2.5){
            vec2 e=q-h+.14;
            d=length(max(e,0.))+min(max(e.x,e.y),0.)-.14;f=fwidth(d);
            // Clear at the corners, faint along the sides.
            float side=min(h.x-min(q.x,h.x),h.y-min(q.y,h.y)),along=max(min(q.x/h.x,1.),0.)*max(min(q.y/h.y,1.),0.);
            fade=mix(vD.x,1.,smoothstep(.45,.8,along));
          }else if(vB.z<3.5){
            float x=p.x/h.x;
            d=(p.y-h.y*(.5-x*x))/sqrt(1.+4.*h.y*h.y*x*x/(h.x*h.x));f=fwidth(p.y);
            fade=1.-smoothstep(.55,1.,abs(x));
          }else{
            float s=2.*h.y/h.x;
            d=(p.y-h.y+s*q.x)/sqrt(1.+s*s);f=max(fwidth(p.x),fwidth(p.y))*.8;
            fade=1.-smoothstep(.7,1.05,q.x/h.x);
          }
          float r=abs(d)/max(f,.00001),w=vB.w*.5,line=1.-smoothstep(w-.35,w+.85,r),shade=(vB.z<.5&&vD.y<=0.?1.-vD.x:1.)*.42*exp(-r*r/((w+1.9)*(w+1.9)))*(1.-line);
          float a=(line+shade)*vC.a*fade;
          if(a<.006)discard;
          gl_FragColor=vec4(mix(vec3(.018,.02,.014),vC.rgb,line/(line+shade)),a);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = qtV.mesh = new ci(geometry, qtV.paint);
    mesh.frustumCulled = mesh.matrixAutoUpdate = false, mesh.renderOrder = 3, qtV.room = room, scene.add(mesh), old && (old.removeFromParent(), old.geometry.dispose());
  }
  function qtPut(kind, x, y, z, a, b, yaw, width, ink, alpha, p0 = 0, p1 = 0) {
    if (alpha < 0.01) return;
    qtV.n === qtV.room && qtSheet(qtV.mesh.parent, qtV.room * 2);
    const i = qtV.n++ * 4, { qa, qb, qc, qd } = qtV, c = qtTone(ink), A = qa.array, B = qb.array, C = qc.array;
    A[i] = x, A[i + 1] = y, A[i + 2] = z, A[i + 3] = yaw, B[i] = a, B[i + 1] = b, B[i + 2] = kind, B[i + 3] = width * qtV.ratio, C[i] = c.r, C[i + 1] = c.g, C[i + 2] = c.b, C[i + 3] = alpha, qd.array[i / 2] = p0, qd.array[i / 2 + 1] = p1;
  }
  var qtRim = (p, r, ink, alpha, width = 1.2, y = 0.05) => qtPut(0, p.x, y, p.z, r, r, 0, width, ink, alpha);
  var qtArc = (p, r, part, ink, alpha, width = 2) => qtPut(0, p.x, 0.055, p.z, r, r, 0, width, ink, alpha, 0, Ie(part, 0.002, 1));
  var qtStroke = (a, b, ink, alpha, width = 1.2, p0 = 1, p1 = 1) => qtPut(1, (a.x + b.x) / 2, 0.05, (a.z + b.z) / 2, 0.01, Math.hypot(b.x - a.x, b.z - a.z) / 2, Math.atan2(b.x - a.x, b.z - a.z), width, ink, alpha, p0, p1);
  var qtBox = (p, w, d, ink, alpha, width = 1.3, sides = 0.45, yaw = 0) => qtPut(2, p.x, 0.045, p.z, w / 2, d / 2, yaw, width, ink, alpha, sides);
  // Where a man will stand: a short, shallow arc along his front.
  var qtTick = (p, yaw, size, ink, alpha, rider) => rider ? qtPut(4, p.x, 0.05, p.z, size * 0.62, size * 0.42, yaw, 1.3, ink, alpha) : qtPut(3, p.x, 0.05, p.z, size, size * 0.34, yaw, 1.4, ink, alpha);
  // A route: short soft strokes, like a path that many feet have worn, faint at the men and clearer at the goal.
  function qtTrail(points, ink, alpha, start = 0.9, stop = 0) {
    let L = points.filter((p, i) => !i || Math.hypot(p.x - points[i - 1].x, p.z - points[i - 1].z) > 0.2);
    if (L.length < 2 || alpha < 0.01) return;
    for (let k = 0; k < 3 && L.length > 2 && L.length < 160; k++) {
      const M = [L[0]];
      for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1]; M.push({ x: a.x * 0.72 + b.x * 0.28, z: a.z * 0.72 + b.z * 0.28 }, { x: a.x * 0.28 + b.x * 0.72, z: a.z * 0.28 + b.z * 0.72 }); }
      M.push(L[L.length - 1]), L = M;
    }
    let long = 0;
    for (let i = 1; i < L.length; i++) long += Math.hypot(L[i].x - L[i - 1].x, L[i].z - L[i - 1].z);
    const step = Math.max(0.92 * Ie(0.028 / qtV.grain * 1.0, 0.75, 1) * Math.max(1, qtV.grain / 0.03), long / 90), part = 0.5;
    let at = 0, i = 1, a = L[0];
    const place = (s) => { // the point s tiles along, walking forward only
      while (i < L.length - 1 && at + Math.hypot(L[i].x - a.x, L[i].z - a.z) < s) at += Math.hypot(L[i].x - a.x, L[i].z - a.z), a = L[i++];
      const h = Math.hypot(L[i].x - a.x, L[i].z - a.z) || 1, k = Ie((s - at) / h, 0, 1);
      return { x: a.x + (L[i].x - a.x) * k, z: a.z + (L[i].z - a.z) * k };
    };
    long -= stop;
    for (let s = start; s < long - 0.25; s += step) {
      const p = place(s), q = place(Math.min(long, s + step * part)), k = s / long;
      qtStroke(p, q, ink, alpha * (0.34 + 0.66 * k) * Math.min(1, (s - start) / 1.6 + 0.35), 1.35);
    }
  }

  // ----- The frame: begin before anything is laid down, end after the last module has spoken -----
  function qtBegin(view, app) {
    if (!qtV.mesh || qtV.mesh.parent !== view.scene) qtV.n = 0, qtSheet(view.scene, qtV.room || 1024);
    qtV.n = 0, qtV.grain = 1 / view.heightPx, qtV.ratio = view.gl.getPixelRatio(), qtV.paint.uniforms.grain.value = qtV.grain / Math.max(0.5, Math.min(1, qtV.ratio));
    qtFlagBegin(view), qtV.picked.clear();
    for (const id of app?.selected || []) qtV.picked.add(id);
    qtV.over = app?.selected ? app.hover?.id || 0 : 0;
    const n = qtV.picked.size;
    qtShadeFrame(view);
    // A whole army needs only a breath of a line: the light on the men themselves says who is picked (03zq-shade.js).
    qtV.crowd = Ie((n - 36) / 34, 0, 1), qtV.line = n <= 4 ? 1.7 : n <= 14 ? 1.45 : 1.2, qtV.strong = n <= 4 ? 0.95 : n <= 14 ? 0.8 : 0.6 - 0.32 * qtV.crowd;
    qtV.strong = Math.min(1, qtV.strong + 0.18 * (1 - qtV.crowd) * Ie((view.view.span - 24) / 16, 0, 1));
  }
  function qtEnd(view) {
    qtFlagEnd();
    const n = qtV.n, m = qtV.mesh;
    m.geometry.instanceCount = n, m.visible = n > 0;
    if (n) for (const a of [qtV.qa, qtV.qb, qtV.qc, qtV.qd]) a.clearUpdateRanges(), a.addUpdateRange(0, n * a.itemSize), a.needsUpdate = true;
  }
  var qtSide = (g, team) => g.hostile(0, team) ? "foe" : team ? "ally" : "own";
  // The line round a picked man's feet. T is his model, so it follows him smoothly and up on a wall.
  function qtRing(view, g, T) {
    const on = qtV.picked.has(g.id), over = qtV.over === g.id;
    if (!on && !over || g.hp <= 0) return;
    const d = te[g.kind], k = 1 + 0.3 * Ie((view.view.span - 22) / 26, 0, 1), [a, b] = d.large ? [0.62, 0.92] : d.role === "Siege" ? [0.66, 0.86] : d.mounted ? [0.36, 0.62] : [0.31, 0.31];
    qtPut(0, T.position.x, T.position.y + 0.02, T.position.z, a * k, b * k, T.rotation.y, over ? 1.7 : qtV.line, qtSide(view.game, g.team), over ? on ? 1 : 0.8 : qtV.strong, over ? 0 : qtV.crowd);
  }
  function qtPlot(view, b, app) {
    const on = qtV.picked.has(b.id);
    if (!on && qtV.over !== b.id) return;
    qtBox(b, b.size + 0.3, b.size + 0.3, qtSide(view.game, b.team), on ? 0.8 : 0.6, 1.5, 0.3);
  }

  // ----- Orders -----
  function qtShow() {
    const a = (performance.now() - qtV.at) / 1000;
    return Math.max(qtV.hold, a < 1.5 ? 1 : a < 2.2 ? 1 - (a - 1.5) / 0.7 : 0);
  }
  function qtRoute(g, band, from) {
    let s = band.travel;
    for (const gate of band.gates) {
      if (s < gate.begin) break;
      if (s < gate.end + gate.duration) { s = Math.min(s, gate.end); break; }
      s -= gate.duration;
    }
    const L = [from];
    for (let i = 1; i < band.path.length; i++) band.path[i].start >= s && g.seen(band.path[i]) && L.push(band.path[i]);
    return L;
  }
  function qtLeg(from, legs, show) {
    let a = from;
    for (const q of legs) {
      const ink = q.order === "move" ? "own" : "war";
      qtTrail([a, q.point], ink, 0.62 * show, 0.5), qtRim(q.point, 0.2, ink, 0.7 * show, 1.4), a = q.point;
    }
  }
  function qtAimed(view, e, show, ink = "foe") {
    e.size ? qtBox(e, e.size + 0.5, e.size + 0.5, ink, 0.8 * show, 1.5, 0.35) : qtRim(e, te[e.kind]?.large ? 0.85 : te[e.kind]?.mounted ? 0.62 : 0.42, ink, 0.85 * show, 1.5);
  }
  // Focused fire, siege lines, flank marches.
  function qtTactics(view, men, show) {
    const g = view.game, bands = new Map(), line = [], areas = new Map(), marks = new Map();
    for (const u of men) {
      u.tactic === "breach" && u.guard && !u.post && line.push(u);
      if (u.barrage) { const k = u.barrage.x + "/" + u.barrage.z; (!areas.has(k) || te[u.kind].splash > te[areas.get(k).kind].splash) && areas.set(k, u); }
      else if (u.tactic === "focus" || u.tactic === "breach") { const e = g.get(u.post ? u.focus : u.target); e && g.seen(e) && marks.set(e, [...(marks.get(e) || []), u]); }
      else u.tactic && u.band && bands.set(u.band, [...(bands.get(u.band) || []), u]);
    }
    if (!areas.size && !bands.size && !marks.size && !line.length) return false;
    for (const u of line) u.onWatch || (qtBox(u.guard, 1.1, 1.5, "own", 0.5 * show, 1.2, 0, u.front ?? u.angle), line.length < 3 && qtTrail([u, u.guard], "own", 0.5 * show));
    for (const [e, L] of marks) qtAimed(view, e, show), qtTrail([Mi(L), e], "foe", 0.5 * show);
    for (const u of areas.values()) qtRim(u.barrage, te[u.kind].splash, "foe", 0.7 * show, 1.4);
    for (const [id, L] of bands) {
      const b = g.bands.find((q) => q.id === id), c = Mi(L);
      b && (qtTrail([...qtRoute(g, b, c), b.point], "war", 0.62 * show), qtRim(b.point, 0.24, "war", 0.7 * show, 1.4), qtLeg(b.point, b.queue, show));
    }
    return true;
  }
  function qtPlans(view, app) {
    const g = view.game, drag = app.drag?.ranks, show = drag ? 1 : qtShow() * (1 - tfFade(46, 57, tfReach(view))); // further out the map draws the roads
    if (!app.selected?.length || app.preview || show <= 0 || tmFar(view) && !drag) return;
    const men = app.troops;
    if (!men?.length) {
      const b = app.selected.length === 1 && g.get(app.selected[0]);
      b && b.team === 0 && b.rally && qtTrail([b, b.rally], "own", 0.6 * show, b.size * 0.6);
      return;
    }
    if (!drag && qtTactics(view, men, show)) return;
    const band = go(g, men), plan = drag || band, c = Mi(men);
    if (!plan || !drag && !band.manual) {
      // The Steward's own errands: only when the player asks.
      const e = ad(g, men), one = men.length === 1 && !men[0].post && men[0], goal = e?.point || one && (one.survey || one.destination || g.get(one.target));
      goal && (one?.manual || qtV.hold > 0.01) && !(goal.team != null && g.hostile(goal.team, 0) && !g.seen(goal)) && $(c, goal) > 4 && (qtTrail([c, goal], "own", 0.55 * (one?.manual ? show : qtV.hold)), qtRim(goal, 0.24, "own", 0.6 * (one?.manual ? show : qtV.hold), 1.4));
      return;
    }
    const ink = plan.order === "attack" || plan.order === "march" ? "war" : "own", foe = plan.order === "attack" && g.get(plan.target), end = foe && g.seen(foe) ? foe : plan.point;
    if (plan.order === "attack") { $(c, end) > 2 && qtTrail([...qtRoute(g, band, c), end], foe ? "foe" : ink, 0.62 * show, 0.9, foe ? (foe.size || 1) / 2 : 0), foe && qtAimed(view, foe, show), qtLeg(end, band.queue, show); return; }
    // The ground the company will stand on, measured along its front and its depth.
    const s = Math.sin(plan.yaw), o = Math.cos(plan.yaw), L = drag ? plan.slots : plan.slots.filter((q) => g.get(q.id)?.band === band.id), road = drag ? [c, end] : [...qtRoute(g, band, c), end];
    let deep = 0, back = 0, left = 0, right = 0, stop = 0, face = false;
    const last = road[road.length - 2], far = Math.hypot(end.x - last.x, end.z - last.z) || 1, ex = (end.x - last.x) / far, ez = (end.z - last.z) / far;
    for (const q of L) deep = Math.max(deep, q.depth), back = Math.min(back, q.depth), left = Math.min(left, q.side), right = Math.max(right, q.side), face ||= !!q.face, stop = Math.max(stop, (end.x - q.x) * ex + (end.z - q.z) * ez);
    $(c, end) > 2 && qtTrail(road, ink, 0.62 * show, 0.9, stop + 0.7);
    !drag && band.queue.length && qtLeg(end, band.queue, show);
    const at = (side, depth) => ({ x: plan.point.x + s * depth + o * side, z: plan.point.z + o * depth - s * side }), big = L.length > 16;
    if (big) {
      // A large company shows its front as one thin line that bends back at the wings, not a mark for every man.
      const k = (drag ? 0.75 : 0.58) * show, wide = drag ? 1.6 : 1.4;
      if (face) qtPut(0, plan.point.x, 0.05, plan.point.z, right, Math.max(deep, -back), plan.yaw, wide, ink, k * 0.8);
      else {
        const l = left - 0.3, r = right + 0.3, f = deep + 0.42, m = Math.min(2.6, deep - back);
        qtStroke(at(l, f), at(r, f), ink, k, wide), qtStroke(at(l, f), at(l, f - 0.4 - m), ink, k, wide, 0.9, 0), qtStroke(at(r, f), at(r, f - 0.4 - m), ink, k, wide, 0.9, 0);
      }
      for (const q of L) q.blocked && qtTick(q, plan.yaw, 0.3, "bad", 0.8 * show);
    } else {
      const k = 0.75 * show;
      for (const q of L) {
        const d = te[q.kind];
        d.role === "Siege" ? qtBox(q, 1, 1.4, q.blocked ? "bad" : ink, k, 1.3, 0.1, plan.yaw + (q.face || 0)) : qtTick(q, plan.yaw + (q.face || 0), Ie(ht[q.kind] * 0.95, 0.2, 0.42), q.blocked ? "bad" : ink, k, d.mounted);
      }
    }
    // The way they will face.
    const f = at(0, deep + (big ? 1.1 : 0.95));
    qtPut(4, f.x, 0.05, f.z, drag || big ? 0.36 : 0.26, drag || big ? 0.24 : 0.17, plan.yaw, drag || big ? 1.9 : 1.6, ink, 0.9 * show);
  }
  // One mark where the order fell, no larger than a man, gone in a second.
  function qtPings(view) {
    for (const p of view.pings) {
      const k = p.age / 0.95;
      if (k >= 1) continue;
      const a = Math.min(1, 1.5 * (1 - k)), ease = 1 - (1 - k) ** 3, at = { x: p.tx ?? p.x, z: p.tz ?? p.z }, ink = p.say === "attack" || /^#ff[4-9a]/i.test(p.color) ? "foe" : p.say === "march" ? "war" : "own";
      if (p.size) qtBox(at, p.size + 0.75 - 0.4 * ease, p.size + 0.75 - 0.4 * ease, ink, 0.85 * a, 1.6, 0.25);
      else if (p.say === "attack") qtRim(at, 0.72 - 0.3 * ease, ink, 0.95 * a, 1.8);
      else qtRim(at, 0.44 - 0.2 * ease, ink, 0.9 * a, 1.7), qtRim(at, 0.07, ink, 0.7 * a, 1.7);
    }
  }

  // ----- Reach: while aiming, while placing, or on Shift. One thin line, never a set of hoops. -----
  function qtReach(view, app) {
    const g = view.game, ask = qtV.hold, plan = app.preview, mode = app.mode, aim = mode === "breach" || mode === "focus";
    if (plan?.points.length) {
      const b = Me[plan.kind], p = plan.points[0], ink = plan.issue ? "bad" : plan.unknown ? "war" : "good", size = b.size;
      if (plan.issue && b.line && plan.points.length > 1) {
        // A refused wall: one line round the whole run, no slab.
        const on = new Set(plan.points.map((q) => q.x + "/" + q.z));
        for (const q of plan.points) for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) on.has(q.x + x + "/" + (q.z + z)) || qtStroke({ x: q.x + (x - z) / 2, z: q.z + (z - x) / 2 }, { x: q.x + (x + z) / 2, z: q.z + (z + x) / 2 }, ink, 0.9, 1.6);
      } else for (const q of plan.points) qtBox(q, size, size, ink, 0.9, 1.6, plan.points.length > 1 ? 0.7 : 0.55);
      if (b.range || b.vision) qtRim(p, b.key === "lookout" ? lcWatch(g.me) : b.range || b.vision, ink, 0.5);
      if (plan.points.length === 1) {
        // A breath of the building grid round the plot, gone after two tiles.
        const x0 = p.x - size / 2, z0 = p.z - size / 2, n = Math.round(size) + 2, r = size / 2 + 2;
        for (let i = -2; i <= n; i++) {
          const k = 0.2 * (1 - Math.max(0, Math.abs(i - size / 2) - size / 2) / 3);
          for (const [a, b] of [[{ x: x0 + i, z: p.z }, { x: x0 + i, z: p.z - r }], [{ x: x0 + i, z: p.z }, { x: x0 + i, z: p.z + r }], [{ x: p.x, z: z0 + i }, { x: p.x - r, z: z0 + i }], [{ x: p.x, z: z0 + i }, { x: p.x + r, z: z0 + i }]]) qtStroke(a, b, "own", k, 0.9, 1, 0);
        }
      }
      return;
    }
    if (!aim && ask < 0.02 || !app.selected?.length) return;
    const k = aim ? 0.55 : 0.5 * ask, kinds = new Map(), many = app.selected.length;
    for (const id of app.selected) {
      const e = g.get(id);
      if (!e || e.team !== 0) continue;
      if (e.type === "unit") {
        if (e.post || !(te[e.kind].range > 2) || mode === "breach" && te[e.kind].role !== "Siege") continue;
        kinds.has(e.kind) ? kinds.get(e.kind).push(e) : kinds.set(e.kind, [e]);
      } else if (ask > 0.02 && many === 1) {
        // A tower shows how far its men shoot, and its gun; a post without archers how far it sees.
        const s = g.stats(e), d = Me[e.kind];
        let far = e.kind === "lookout" ? s.range : 0, gun = 0;
        if (d.seats && !us(g, e)) {
          gun = cvEmplacementRange(g.teams[0], e.upgrade) || 0, far = s.range;
          for (const i of e.seats) { const u = g.get(i); if (u && !(e.site && Jt(u.kind))) { const r = g.stats(u).range; Jt(u.kind) ? gun = Math.max(gun, r) : far = Math.max(far, r); } }
        }
        far && qtRim(e, far, "own", k), gun && qtRim(e, gun, "war", k);
        !far && !gun && d.vision && qtRim(e, e.kind === "lookout" && e.done ? lcWatch(g.teams[0]) : d.vision, "ally", k * 0.8);
      }
    }
    // The kind that shoots furthest speaks for the group. A large mixed army has no reach of its own.
    if (kinds.size && (aim || kinds.size === 1 || many <= 24)) {
      let far = 0, L = null;
      for (const q of kinds.values()) { const r = g.stats(q[0]).range; r > far && (far = r, L = q); }
      const c = Mi(L);
      L.every((u) => $(u, c) < 150) && qtRim(c, far, "own", k);
    }
    if (mode === "breach" && app.cursor) {
      const p = view.at(app.cursor.x, app.cursor.y), r = Math.max(0, ...[...kinds.keys()].map((q) => te[q].splash || 0));
      r && gi(p.x, p.z, g.height) && qtRim(p, r, "foe", 0.8, 1.5);
    }
  }
  // Circles that belong to places: a town being taken, a camp on the road.
  function qtPlaces(view, app) {
    const g = view.game;
    if (tmFar(view)) return;
    const near = tmNear(view);
    for (const s of g.sites) {
      if (!view.inFrame(s, 10)) continue;
      const on = qtV.picked.has(s.id) || s.fort && qtV.picked.has(s.fort), over = qtV.over === s.id || s.fort && qtV.over === s.fort, hot = s.contested || s.progress > 0;
      if (!on && !over && !hot) continue;
      qtRim(s, Ur, s.owner === -1 ? "own" : qtSide(g, s.owner), (hot ? 0.5 : 0.4) * near, 1.2);
      s.progress > 0 && qtArc(s, Ur, s.progress, s.claimant >= 0 ? qtSide(g, s.claimant) : "own", 0.95 * near, 2.2);
    }
    for (const s of g.camps || []) {
      if (!view.inFrame(s, 7)) continue;
      const live = rdVision(g, g.me, s), over = s.fort && (qtV.picked.has(s.fort) || qtV.over === s.fort), hot = live && (s.contested || s.claim >= 0);
      if (!over && !hot && qtV.hold < 0.02) continue;
      qtRim(s, 6, live && s.owner >= 0 ? qtSide(g, s.owner) : "own", (hot ? 0.55 : over ? 0.45 : 0.4 * qtV.hold) * near, 1.2);
      hot && s.claim >= 0 && qtArc(s, 6, s.seconds / 10, qtSide(g, s.claim), 0.95 * near, 2.2);
    }
  }
  function qtScene(view, app) {
    if (!app.selected) return;
    qtReach(view, app), qtPlaces(view, app), qtPlans(view, app), qtPings(view);
    if (app.mode === "exclude" || app.mode === "restore") for (const b of view.game.towns[0]) {
      if (!Me[b.kind].seats || !view.inFrame(b, 4)) continue;
      const inside = app.box?.posts?.includes(b), off = inside ? app.box.mode === "off" : b.postMode === "off";
      qtBox(b, b.size + 0.2, b.size + 0.2, off ? "war" : inside ? "good" : "own", inside ? 1 : off ? 0.9 : 0.45, inside ? 2.2 : 1.4, 0.6);
    }
    // The stair-linked wall that shares one crew, while a post is being chosen or on Shift.
    const b = app.selected.length === 1 && view.game.get(app.selected[0]);
    if (b && b.team === 0 && Me[b.kind]?.line && (app.mode === "post" || qtV.hold > 0.02)) for (const id of Yn(view.game, b) || []) { const w = view.game.get(id); w && qtBox(w, 1.1, 1.1, "good", 0.7 * Math.max(qtV.hold, app.mode === "post" ? 1 : 0), 1.3, 0.8); }
  }

  // ----- Over the men: slim bars -----
  function qtBar(ctx, x, y, w, h, part, ink, alpha, back = "#0b1114") {
    x = Math.round(x - w / 2), y = Math.round(y);
    ctx.globalAlpha = alpha * 0.62, ctx.fillStyle = back, ctx.beginPath(), ctx.roundRect(x - 1, y - 1, w + 2, h + 2, h / 2 + 1), ctx.fill();
    ctx.globalAlpha = alpha, ctx.fillStyle = ink, ctx.beginPath(), ctx.roundRect(x, y, Math.max(h, w * Ie(part, 0, 1)), h, h / 2), ctx.fill();
  }
  var qtLife = (g, team, part) => g.hostile(0, team) ? "#c8695a" : team ? "#8cc3b6" : part < 0.35 ? "#ff8a62" : part < 0.65 ? "#d9b063" : "#b4c99b";
  function qtBars(view, app, ctx) {
    const g = view.game, px = view.heightPx, many = qtV.picked.size, far = tmFar(view), done = new Set(), time = g.time;
    const top = (e, m) => e.type === "unit" ? m.position.y + (e.kind === "trebuchet" || e.kind === "siegeTower" ? 2.65 : te[e.kind].large ? 2.4 : te[e.kind].mounted ? 1.72 : te[e.kind].role === "Siege" ? 1.84 : 1.3) : (m.userData.height || cb(e)) * m.scale.y + 0.33;
    const bar = (e, how) => { // how: 2 slim, 1 light
      const m = view.models.get(e.id);
      if (!m?.visible || done.has(e.id)) return;
      done.add(e.id);
      const p = view.project(m.position, top(e, m)), unit = e.type === "unit", life = e.hp / e.max;
      if (p.x < -40 || p.y < -10 || p.x > view.width + 40 || p.y > view.height + 10) return;
      const work = unit ? e.setting ? e.setting === 1 ? e.setup : 1 - e.setup : null : e.install ? 1 - e.install.left / hn[e.install.key].time : e.done ? e.queue[0] ? 1 - e.queue[0].left / e.queue[0].duration : null : e.progress;
      const wide = unit ? Ie(0.46 * px, 12, 28) * (te[e.kind].mounted || te[e.kind].role === "Siege" ? 1.25 : 1) : Ie(e.size * px * 0.5, 34, 74);
      if (how === 1) return qtBar(ctx, p.x, p.y, wide * 0.82, 2, Math.max(0.2, life), qtLife(g, e.team, life), 0.85, life < 0.35 && !g.hostile(0, e.team) ? "#4a1a12" : "#0b1114");
      let y = p.y;
      (life < 1 || work === null) && (qtBar(ctx, p.x, y, wide, unit ? 2.5 : 3, life, qtLife(g, e.team, life), 0.95), y -= 6);
      work !== null && qtBar(ctx, p.x, y, wide, 2.5, work, "#d9bf83", 0.9);
      !unit && us(g, e) && !e.site && qtWord(ctx, "Fire suppressed", p.x, y - 10, { size: 12, ink: "#f0c79a" });
    };
    ctx.save();
    const over = app.hover && g.get(app.hover.id);
    over && over.hp > 0 && (over.type === "unit" || over.type === "building") && !(over.wagon) && bar(over, 2);
    for (const id of app.selected) {
      const e = g.get(id);
      if (!e || !(e.hp > 0) || e.type !== "unit" && e.type !== "building") continue;
      const life = e.hp / e.max, work = e.setting || e.install || e.type === "building" && (!e.done || e.queue.length);
      many <= 4 ? (e.type === "unit" || life < 1 || work) && bar(e, 2) : many <= 12 ? (life < 0.98 || work) && bar(e, 2) : life < 0.7 && bar(e, 1);
    }
    for (const u of g.units) u.hp > 0 && u.hp < u.max && g.ticks - u.healedTick <= 4 && !g.hostile(0, u.team) && g.seen(u) && bar(u, 1);
    // What the picked men are striking: one bar, so the player sees it fall.
    if (many && !far) { const goal = go(g, app.troops), e = goal?.manual && goal.order === "attack" && g.get(goal.target); e && e.hp > 0 && e.type === "building" && g.seen(e) && bar(e, 2); }
    const near = 1 - Ie((view.view.span - 30) / 8, 0, 1);
    if (qtV.always) for (const id of view.models.keys()) { const e = g.get(id); e && e.hp > 0 && e.hp < e.max && time - e.hit < 5 && !tmHush(view, app, id) && bar(e, e.type === "unit" ? 1 : 2); }
    else if (near > 0.05) for (const e of g.armies[0]) e.hp > 0 && e.hp < e.max * 0.35 && view.inFrame(e, 1) && bar(e, 1);
    ctx.restore();
  }

  // ----- Names, only for the place that is pointed at, picked or fought over -----
  function qtWord(ctx, text, x, y, { size = 13, ink = "#f6ecd2", alpha = 1, serif = false } = {}) {
    ctx.save(), ctx.globalAlpha *= alpha, ctx.font = serif ? `640 ${size}px Cinzel, Georgia, serif` : `600 ${size}px Inter, sans-serif`, ctx.textAlign = "center", ctx.textBaseline = "middle";
    ctx.shadowColor = "#070c0ef0", ctx.shadowBlur = 5, ctx.fillStyle = ink, ctx.fillText(text, x, y), ctx.fillText(text, x, y), ctx.restore();
  }
  // Every name on the field goes through here, so that no two lie on each other and none hides behind the bar at the top.
  // t: { text, say (second line), x, y, size, ink, alpha, rank, site }
  var qtTag = (t) => { t.alpha > 0.02 && (qtV.tags ??= []).push(t); };
  function qtTags(view) {
    const L = qtV.tags, ctx = view.ctx, labels = view.townLabels;
    if (!L?.length) return;
    const now = performance.now();
    if (!(now - qtV.barAt < 900)) qtV.barAt = now, qtV.bar = Math.max(0, ...[...document.querySelectorAll("#hud > header > *, header .panel")].map((e) => e.offsetParent ? e.getBoundingClientRect().bottom : 0));
    const top = Math.min(130, qtV.bar || 0) + 16, taken = [];
    L.sort((a, b) => (b.rank || 0) - (a.rank || 0) || a.y - b.y);
    ctx.save(), ctx.globalAlpha = tmNear(view);
    for (const t of L) {
      const size = t.size || 14, high = size + 4 + (t.say ? 17 : 0);
      ctx.font = `640 ${size}px Cinzel, Georgia, serif`;
      let w = ctx.measureText(t.text).width;
      t.say && (ctx.font = "600 12px Inter, sans-serif", w = Math.max(w, ctx.measureText(t.say).width));
      w = w / 2 + 6;
      if (t.y < top - 90) continue;
      const x = Ie(t.x, w + 8, Math.max(w + 8, view.width - w - 8)), y0 = Math.max(top, t.y), free = (y) => y >= top && !taken.some((q) => Math.abs(q.x - x) < q.w + w && y - size / 2 < q.b && y - size / 2 + high > q.a);
      const y = [0, -1, 1, -2, 2].map((k) => y0 + k * (high + 2)).find(free);
      if (y === undefined) continue;
      taken.push({ x, w, a: y - size / 2, b: y - size / 2 + high });
      t.site && labels?.set(t.site, { x, y, w: Math.max(120, 2 * w), detailed: !!t.say });
      qtWord(ctx, t.text, x, y, { size, serif: true, alpha: t.alpha }), t.say && qtWord(ctx, t.say, x, y + 17, { size: 12, ink: t.ink || "#f6ecd2", alpha: t.alpha });
    }
    ctx.restore(), L.length = 0;
  }
  function qtNames(view, app, ctx) {
    const g = view.game, labels = view.townLabels ??= new Map(), ask = qtV.hold;
    labels.clear();
    if (tmFar(view)) return;
    for (const s of g.sites) {
      if (!view.inFrame(s, 10)) continue;
      const over = qtV.over === s.id || s.fort && qtV.over === s.fort, on = over || qtV.picked.has(s.id) || s.fort && qtV.picked.has(s.fort), fort = g.get(s.fort), ruin = s.rebuild > g.time, hot = s.contested || s.progress > 0;
      if (!on && !hot && ask < 0.05) continue;
      const p = B6(view, s), quiet = us(g, fort), ink = hot ? s.contested && s.owner === 0 ? "#f2b59a" : "#f3dcae" : "#f6ecd2", alpha = on || hot ? 1 : ask;
      const say = ruin ? "Ruins, " + Math.ceil(s.rebuild - g.time) + " s" : s.fort && s.progress && !s.guarded ? "Retaking, " + Math.floor(s.progress * 100) + "%" : quiet ? "Its archers are silenced" : fort?.invaders?.some((x) => !g.get(x)?.climb?.out) ? "Climbing the walls" : s.contested ? "Contested" : s.progress > 0 ? Math.floor(s.progress * 100) + "% taken" :
        on ? s.rebuild ? "Rebuild from the council" : s.fort && !s.guarded ? "Unguarded" : "+" + lcTownIncome(g, s) + " " + s.resource + " a minute, room for " + wrShownBeds(g, s) : "";
      qtTag({ text: s.name, say, x: p.x, y: p.y, size: 15, ink, alpha, rank: on ? 5 : hot ? 4 : 2, site: s });
    }
    for (const s of g.camps || []) {
      const live = rdVision(g, g.me, s), over = s.fort && (qtV.picked.has(s.fort) || qtV.over === s.fort), hot = live && (s.contested || s.claim >= 0);
      if (!over && !hot && ask < 0.05 || !view.inFrame(s, 8)) continue;
      const p = view.project(s, 3), alpha = over || hot ? 1 : ask;
      qtTag({ text: rdName(s) + ["", ", mercenaries", ", guild"][rdKind(s)], say: rdSummary(g, s, live), x: p.x, y: p.y - 34, alpha, ink: hot ? "#f3dcae" : "#f6ecd2", rank: over ? 5 : hot ? 3 : 1 });
    }
    for (const b of g.buildings) {
      if (b.team !== 0 || Me[b.kind].lcIndex == null || b.hp <= 0) continue;
      // A landmark says its name only when it is pointed at or picked.
      if (!qtV.picked.has(b.id) && qtV.over !== b.id || !view.inFrame(b, 2)) continue;
      const p = view.project(b, 3.7);
      qtTag({ text: Me[b.kind].name, x: p.x, y: p.y, alpha: 1, rank: 5 });
    }
    if (ask > 0.05 || app.mode === "forward") g.me.fob && view.inFrame(g.me.fob, 2) && ((p) => qtWord(ctx, "Forward base", p.x, p.y, { alpha: Math.max(ask, app.mode === "forward" ? 1 : 0) }))(view.project(g.me.fob, 2.3));
    if (ask > 0.05) for (const k of ["claim", "march"]) { const f = g.me.cvFlags?.[k]; if (f && view.inFrame(f, 2)) { const p = view.project(f, 2.3); qtWord(ctx, cvFlagDefs[k].label, p.x, p.y, { alpha: ask }); } }
    // Queued legs are numbered while the player looks at the plan.
    if (ask > 0.05 && app.troops?.length) { const b = go(g, app.troops); b?.manual && b.queue.forEach((q, i) => { const p = view.project(q.point, 0.1); qtWord(ctx, String(i + 2), p.x, p.y - 13, { alpha: ask }); }); }
  }
  // Healing: a breath of incense drifts from the healer to the hurt man, warm motes rise from him, and his bar climbs.
  function qtMend(view, dt) {
    const g = view.game, air = view.ln?.air;
    if (!air || !(dt > 0) || view.view.span > 46) return;
    let n = 0;
    for (const u of g.units) {
      if (!(g.ticks - u.healedTick <= 2) || u.hp <= 0 || !g.seen(u) || !view.inFrame(u, 2) || ++n > 20) continue;
      const m = view.models.get(u.id), h = g.get(u.healer);
      if (!m?.visible) continue;
      const { x, y, z } = m.position, turn = Math.random() * 6.283, r = 0.30 + 0.12 * Math.random();
      if (Math.random() < dt * 15) air.puff(3, x + Math.sin(turn) * r, y + 0.10 + 0.5 * Math.random(), z + Math.cos(turn) * r, 0, 0.55 + 0.35 * Math.random(), 0, 1.0 + 0.6 * Math.random(), 0.12, 0.05, 0xffffff, 1);
      if (h && Math.random() < dt * 13) {
        const o = view.models.get(h.id)?.position || h, k = 1.5 + 0.35 * Math.random(); // dust slows down: this carries it to the man
        air.puff(1, o.x + (x - o.x) * 0.10, (o.y || 0) + 0.80, o.z + (z - o.z) * 0.10, (x - o.x) * k, -0.10, (z - o.z) * k, 1.7, 0.16, 0.62, 0xe9d3a0, 0.62);
      }
    }
  }
  // What a single picked man says stands by his panel, not over his head.
  function qtSay(view, app) {
    const el = Bt("qtSay"), u = app.selected.length === 1 && !app.mode && !app.preview && view.game.get(app.selected[0]), now = performance.now();
    if (!el) return;
    if (u && u.type === "unit" && u.team === 0) { const g = view.game, key = cvReaction(u, g.time, g); key && cvBrief(u, key, g.time) && (qtV.said = cvSpeak(g, u, key), qtV.saidAt = now, qtV.saidBy = u.id); }
    const on = !!u && qtV.saidBy === u.id && now - qtV.saidAt < 1800;
    on && el.textContent !== qtV.said && (el.textContent = qtV.said), el.classList.toggle("on", on);
  }
  // Nobody can guess what Shift shows. A player who has troops in hand and never held it is told so, three times at most.
  function qtTell(view, app) {
    const el = Bt("qtHint"), now = performance.now(), g = view.game, past = Math.min(100, now - (qtV.tellAt || now)) / 1e3;
    qtV.tellAt = now;
    if (!el) return;
    if (qtV.hold > 0.9 && !qtV.knows) qtV.knows = 9, qtKeep();
    if (qtV.knows >= 3 || g.trial || g.spectating) return void (qtV.hintAt || el.classList.remove("on"), qtV.hintAt && now - qtV.hintAt > 7e3 && (qtV.hintAt = 0));
    const idle = app.troops?.length > 1 && !app.preview && !app.mode && !app.drag && !app.hud?.modal && g.time > 40;
    qtV.wait = idle ? (qtV.wait || 0) + past : 0;
    if (!qtV.hintAt && qtV.wait > 5 && now - (qtV.toldAt ?? -1e9) > 24e4) qtV.hintAt = qtV.toldAt = now, qtV.knows = (qtV.knows || 0) + 1, qtKeep();
    const on = !!qtV.hintAt && now - qtV.hintAt < 7e3 && idle;
    on || (qtV.hintAt = 0), el.classList.toggle("on", on);
  }
  var qtKeep = () => Tb("quiet", { bars: qtV.always, knows: qtV.knows || 0 });
  function qtOverlay(view, app, ctx, dt) {
    view.pings = view.pings.filter((p) => (p.age += dt, p.age < 0.95));
    if (!app.selected) return;
    qtBars(view, app, ctx), qtNames(view, app, ctx), qtRest(view, app, ctx, dt), qtSay(view, app), qtTell(view, app);
    const c = app.box;
    if (c) ctx.save(), ctx.fillStyle = "#f6ecd20d", ctx.strokeStyle = c.mode === "off" ? "#e9ab85c0" : "#f6ecd2a8", ctx.lineWidth = 1, ctx.beginPath(), ctx.roundRect(c.x, c.y, c.w, c.h, 2), ctx.fill(), ctx.stroke(), ctx.restore();
  }
  // How our best man would fare against the enemy under a resting pointer: one line by the panel of the picked men, off the field.
  // The full table stands beside the enemy only while Shift is held. An order closes both until the pointer finds somebody else.
  function qtRest(view, app, ctx, dt) {
    const id = app.hover?.id || 0, el = Bt("qtFare");
    qtV.restOn === id ? qtV.rest += dt || 1 / 60 : (qtV.restOn = id, qtV.rest = 0);
    const on = qtV.rest > 0.45 && id > 0;
    if (on && qtV.hold > 0.02) ctx.save(), ctx.globalAlpha = qtV.hold, lb(view, app), ctx.restore();
    if (!el) return;
    const say = on && qtV.hold < 0.5 ? qtFare(view, app) : "";
    say && el.textContent !== say && (el.textContent = say), el.classList.toggle("on", !!say);
  }
  function qtFare(view, app) {
    const g = view.game, foe = g.get(app.hover?.id);
    if (!foe || foe.hp <= 0 || !app.troops?.length || app.drag || app.preview || !g.hostile(0, foe.team) || !g.seen(foe) || foe.post) return "";
    if (qtV.fareOf === foe.id && performance.now() - qtV.fareAt < 700) return qtV.fare;
    let best = null, seen = new Set();
    for (const u of app.troops) {
      if (seen.has(u.kind) || !te[u.kind].damage || u.kind === "villager") continue;
      seen.add(u.kind);
      const hit = ed(g, u, foe);
      (!best || hit.damage > best.hit.damage) && (best = { u, hit });
    }
    const name = (q) => te[q.kind] ? troopLabel(g.teams[q.team].faction, q.kind) : Me[q.kind].name;
    return qtV.fareOf = foe.id, qtV.fareAt = performance.now(), qtV.fare = best ? `${name(best.u)}: about ${Math.round(best.hit.damage)} a blow against ${name(foe)}` + (best.hit.counter > 1 ? `, strong against them` : "") : "";
  }

  if (typeof document !== "undefined") gwOn("quiet", {
    install(app) {
      const kept = j0("quiet");
      qtV.always = kept?.bars === true, qtV.knows = Ie(Number(kept?.knows) || 0, 0, 9);
      const shift = (e) => { const on = !!e.shiftKey && !e.target?.matches?.("input,select"); on && !qtV.held && (qtV.heldAt = performance.now()), qtV.held = on; };
      window.addEventListener("keydown", shift), window.addEventListener("keyup", shift), window.addEventListener("blur", () => { qtV.held = false; });
      const say = document.createElement("div"), fare = document.createElement("div"), hint = document.createElement("div"), css = document.createElement("style");
      say.id = "qtSay", fare.id = "qtFare", hint.id = "qtHint", hint.innerHTML = "Hold <kbd>Shift</kbd> to see reach, orders and names", css.textContent = `#hud>#qtFare{position:absolute;left:50%;bottom:calc(var(--tray) + var(--gap) + 10px);transform:translateX(-50%);max-width:min(460px,46vw);font:560 13px/1.35 Inter,sans-serif;color:#efe6cf;text-shadow:0 1px 3px #050b11,0 0 8px #050b11;opacity:0;transition:opacity .2s;pointer-events:none;text-align:center;white-space:nowrap}
#hud>#qtHint{position:absolute;left:50%;bottom:calc(var(--tray) + var(--gap) + 10px);transform:translateX(-50%);font:560 13px/1.35 Inter,sans-serif;color:#efe6cf;padding:5px 11px;border-radius:7px;background:#131d23d9;opacity:0;transition:opacity .4s;pointer-events:none;white-space:nowrap}
#hud>#qtHint kbd{font:600 12px Inter,sans-serif;padding:1px 6px;border:1px solid #cdb07a99;border-radius:4px;background:#0d181dcc;color:#f0cd8d;text-shadow:none}
#hud>#qtHint.on{opacity:1}#hud:has(#prompt:not(:empty))>#qtHint,#hud:has(#qtSay.on)>#qtHint,#hud:has(#qtFare.on)>#qtHint{opacity:0}
#hud>#qtFare.on{opacity:1}#hud:has(#prompt:not(:empty))>#qtFare,#hud:has(#qtSay.on)>#qtFare{opacity:0}#hud:has(.huStrip)>#qtFare,#hud:has(.huStrip)>#qtHint,#hud:has(.huStrip)>#qtSay{bottom:calc(var(--tray) + var(--gap) + 72px)!important}
#hud>#qtSay{position:absolute;left:50%;bottom:calc(var(--tray) + var(--gap) + 12px);transform:translateX(-50%);max-width:min(420px,46vw);font:italic 560 14px/1.35 Georgia,serif;color:#f6ecd2;text-shadow:0 1px 3px #050b11,0 0 9px #050b11;opacity:0;transition:opacity .25s;pointer-events:none;text-align:center}
#hud>#qtSay.on{opacity:1}#hud:has(#prompt:not(:empty))>#qtSay{opacity:0}`, document.head.append(css), Bt("hud").append(say, fare, hint);
      window.addEventListener("pointermove", (e) => { e.shiftKey || (qtV.held = false); }, { passive: true });
    },
    loaded() { qtV.at = -1e5, qtV.hold = 0, qtV.held = false; },
    frame(app, dt) {
      qtV.hold += ((qtV.held && performance.now() - qtV.heldAt > 340 && !app.hud?.modal ? 1 : 0) - qtV.hold) * (1 - Math.exp(-dt * 12)), qtV.hold < 0.004 && (qtV.hold = 0);
    },
    order() { qtV.at = performance.now(), qtV.rest = -1e9; },
    act(app, name) {
      if (name !== "qtBars") return;
      return qtV.always = !qtV.always, qtKeep(), app.hud.lastDrawer = null, app.hud.modal && app.hud.dialog(app.hud.modal), true;
    },
    settings: (app, row) => row("Health bars over everyone", frSwitch("qtBars", qtV.always, "Health bars over everyone"), "Off shows them for soldiers you pick, point at, or are about to lose."),
    scene(view, app, tools, time, dt) { qtScene(view, app), qtMend(view, dt); },
  });
