  // ===== Theatre: one wheel from a single soldier to the whole war =====
  // Camera, symbols for troops and places, company standards, names, order arrows, picking on symbols, minimap.
  // The far land, the realm colours and the front are in 05u-far.js. Nothing here touches the simulation.
  // Fairness: only what g.seen shows now, what gwIntel(g, 0) remembers, and what is public (capitals, town owners).

  // ----- 1. Camera -----
  // v.view is what you see now. v.tm holds what the player asked for; tmFrame moves one towards the other.
  // pitch, angle: the close view. tilt, north: the map view far out. The two are mixed by span.
  var tmClosest = 5.4, tmStart = { angle: 0.53, pitch: 0.765, span: 21.4 }, tmTilt = 1.16;
  var tmPrefs = { edge: false, turn: true };
  function tmCam(v) {
    return v.tm ??= { angle: tmStart.angle, pitch: tmStart.pitch, tilt: tmTilt, north: 0, span: v.view.span, anchor: null, dive: null, goal: null, vx: 0, vz: 0, va: 0, seen: null, close: null };
  }
  // Span that shows the whole map between the top bar and the bottom panel.
  function tmFit(v, angle, pitch) {
    const s = Math.abs(Math.sin(angle)), c = Math.abs(Math.cos(angle)), W = roadW, H = v.game.height, free = Math.max(0.55, 1 - 238 / v.height);
    return Math.max((W * s + H * c) * Math.sin(pitch) / free, (W * c + H * s) * v.height / v.width * 1.2);
  }
  function tmLimit(v) {
    const c = tmCam(v);
    return tmFit(v, tmPrefs.turn ? c.north : c.angle, Math.max(c.pitch, c.tilt));
  }
  // Which way the whole map lies: upright, or on its side when that fills the screen much better.
  function tmNorth(v, angle) {
    const q = Math.PI / 2, up = tmFit(v, 0, tmTilt), side = tmFit(v, q, tmTilt), near = Math.round(angle / q);
    if (Math.max(up, side) < Math.min(up, side) * 1.15) return near * q;
    const odd = side < up ? 1 : 0;
    return (2 * Math.round((angle / q - odd) / 2) + odd) * q;
  }
  function tmLean(v, span) {
    return tfFade(40, Math.max(90, tmLimit(v) * 0.62), span * Ie(900 / v.height, 0.8, 1.2));
  }
  function tmPose(v) {
    const c = tmCam(v), w = v.view, k = tmLean(v, w.span);
    k === 0 && (c.north = tmNorth(v, c.angle));
    w.pitch = c.pitch + (Math.max(c.pitch, c.tilt) - c.pitch) * k;
    w.angle = tmPrefs.turn ? c.angle + (c.north - c.angle) * k : c.angle;
  }
  // Someone else set v.view (a load, a scenario, a test): take it as the new wish.
  function tmAdopt(v) {
    const c = tmCam(v), w = v.view, limit = tmLimit(v);
    w.span = Ie(w.span, 5, limit), c.span = w.span, c.anchor = c.dive = c.goal = null;
    const k = tmLean(v, w.span);
    if (k < 0.5) c.north = tmNorth(v, w.angle), c.angle = tmPrefs.turn ? (w.angle - c.north * k) / (1 - k) : w.angle, c.pitch = Ie((w.pitch - c.tilt * k) / (1 - k), 0.52, 1.27);
    else c.north = w.angle, c.tilt = Math.max(w.pitch, 0.9), c.angle = Number.isFinite(w.turn) ? w.turn : tmStart.angle, c.pitch = Number.isFinite(w.lean) ? Ie(w.lean, 0.52, 1.27) : tmStart.pitch;
  }
  function tmMark(v) {
    const c = tmCam(v), w = v.view;
    w.turn = c.angle, w.lean = c.pitch, c.seen = [w.x, w.z, w.span, w.angle, w.pitch];
  }
  function tmMoved(v) {
    const s = tmCam(v).seen, w = v.view;
    return !s || s[0] !== w.x || s[1] !== w.z || s[2] !== w.span || s[3] !== w.angle || s[4] !== w.pitch;
  }
  // Replaces k0.syncCamera: frustum, distance, far plane and shadows for any span.
  function tmSync(v) {
    const e = v.camera, t = v.view, H = v.game.height, limit = tmLimit(v), s = v.width / v.height;
    t.span = Ie(t.span, 5, limit), t.pitch = Ie(t.pitch, 0.52, 1.27);
    // The further out, the closer the centre keeps to the middle of the map.
    // At full span the map sits a little high, clear of the bottom panel.
    const room = Math.min(1, (limit - t.span) / (limit * 0.6)), low = (1 - room) * t.span * 0.036, mx = roadW / 2 + Math.sin(t.angle) * low, mz = H / 2 + Math.cos(t.angle) * low;
    t.x = Ie(t.x, mx - mx * room, mx + mx * room), t.z = Ie(t.z, mz - mz * room, mz + mz * room);
    const n = t.span, reach = n / 2 / Math.tan(t.pitch), far = Math.max(76, reach + 34), r = Math.cos(t.pitch) * far;
    e.top = n / 2, e.bottom = -n / 2, e.left = -n * s / 2, e.right = -e.left, e.far = Math.max(185, far + reach + 60);
    e.position.set(t.x + Math.sin(t.angle) * r, Math.sin(t.pitch) * far, t.z + Math.cos(t.angle) * r), e.lookAt(t.x, 0, t.z);
    e.updateProjectionMatrix(), e.updateMatrixWorld(true), v.land.cameraChanged = true, tfShadow(v);
  }
  function tmApply(v) {
    tmSync(v), tmMark(v);
  }
  // Wheel and buttons. e < 0 moves in. The ground under (x, y) stays under (x, y).
  function tmZoom(v, e, x = v.width / 2, y = v.height / 2) {
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v), w = v.view, p = v.at(x, y);
    c.span = Ie(c.span * Math.exp(e * (1.25 + 0.9 * tfFade(30, 200, c.span))), tmClosest, tmLimit(v));
    c.anchor = { sx: x, sy: y, x: p.x, z: p.z }, c.dive = c.goal = null, tmMark(v);
  }
  function tmPan(v, px, py) {
    const n = v.view, s = Math.cos(n.angle), r = Math.sin(n.angle), o = n.span / v.height;
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v), dx = o * (s * px + r * py / Math.sin(n.pitch)), dz = o * (-r * px + s * py / Math.sin(n.pitch));
    n.x += dx, n.z += dz, c.anchor && (c.anchor.x += dx, c.anchor.z += dz), c.goal = c.dive = null, tmApply(v);
  }
  function tmOrbit(v, turn, lean) {
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v);
    c.angle += turn, c.north += turn, c.pitch = Ie(c.pitch + lean, 0.52, 1.27), c.tilt = Ie(c.tilt + lean, 0.7, 1.27);
    tmPose(v), tmApply(v);
  }
  // Glide to a place. Far places are reached by a cut to their edge, so nobody gets seasick.
  function tmFocus(v, e, fast = false) {
    if (!e || !Number.isFinite(e.x + e.z)) return;
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v), w = v.view, dx = e.x - w.x, dz = e.z - w.z, d = Math.hypot(dx, dz), most = w.span * 0.85;
    c.anchor = c.dive = null, c.goal = { x: e.x, z: e.z, rate: fast ? 17 : 9 };
    if (d > most && !fast) w.x = e.x - dx / d * most, w.z = e.z - dz / d * most;
    d > 0.01 ? tmApply(v) : c.goal = null;
  }
  // Zoom and travel in one movement: the place slides to the middle of the screen while the span changes.
  function tmDive(v, p, span = 24) {
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v), w = v.view;
    c.anchor = c.goal = null, c.span = Ie(span, tmClosest, tmLimit(v)), c.dive = { x: p.x, z: p.z, ox: (p.x - w.x) / w.span, oz: (p.z - w.z) / w.span };
    tmMark(v);
  }
  // Backspace: the whole war, and back to where you were.
  function tmToggle(v) {
    tmMoved(v) && tmAdopt(v);
    const c = tmCam(v), w = v.view;
    if (c.span > tmLimit(v) * 0.88) {
      const p = c.close || { x: v.game.me.home.x, z: v.game.me.home.z, span: tmStart.span };
      return tmDive(v, p, p.span);
    }
    c.close = { x: w.x, z: w.z, span: w.span };
    c.span = tmLimit(v), c.anchor = { sx: v.width / 2, sy: v.height / 2, x: w.x, z: w.z }, c.dive = c.goal = null;
  }
  function tmReset(v) {
    const c = tmCam(v);
    c.angle = tmStart.angle, c.pitch = tmStart.pitch, c.tilt = tmTilt, c.north = tmNorth(v, c.angle), c.span = tmStart.span;
    c.anchor = c.goal = null, c.dive = { x: v.view.x, z: v.view.z, ox: 0, oz: 0 }, tmPose(v), tmApply(v);
  }
  // Once per frame, from LA.moveCamera.
  function tmFrame(app, dt) {
    const v = app.view, w = v.view, c = tmCam(v), keys = app.keys, on = (...o) => Number(o.some((a) => keys.has(a)));
    tmMoved(v) && (tmAdopt(v), tmMark(v));
    let kx = 0, kz = 0, ka = 0, moved = false;
    if (!app.hud.modal) {
      kx = on("KeyD", "ArrowRight") - on("KeyA", "ArrowLeft"), kz = on("KeyS", "ArrowDown") - on("KeyW", "ArrowUp"), ka = on("KeyE") - on("KeyQ");
      const m = app.tmMouse;
      if (tmPrefs.edge && m?.free && !app.drag && document.hasFocus()) {
        kx ||= m.x <= 2 ? -1 : m.x >= innerWidth - 3 ? 1 : 0, kz ||= m.y <= 2 ? -1 : m.y >= innerHeight - 3 ? 1 : 0;
      }
    }
    // Speed rises and falls within a few frames: soft edges, no drift.
    const soft = 1 - Math.exp(-dt * (kx || kz || ka ? 20 : 42)), pace = v.height * 0.86 * (app.tmShift && (kx || kz) ? 1.9 : 1), many = kx && kz ? Math.SQRT1_2 : 1;
    c.vx += (kx * pace * many - c.vx) * soft, c.vz += (kz * pace * many - c.vz) * soft, c.va += (ka * 1.53 - c.va) * soft;
    Math.abs(c.vx) < 2 && !kx && (c.vx = 0), Math.abs(c.vz) < 2 && !kz && (c.vz = 0), Math.abs(c.va) < 0.01 && !ka && (c.va = 0);
    if (c.va) tmOrbit(v, c.va * dt, 0), moved = true;
    if (c.vx || c.vz) tmPan(v, c.vx * dt, c.vz * dt), moved = true;
    const left = Math.log(c.span / w.span);
    if (Math.abs(left) > 4e-4 || c.dive && Math.hypot(c.dive.ox, c.dive.oz) > 1e-3) {
      w.span = Math.abs(left) > 4e-4 ? w.span * Math.exp(left * (1 - Math.exp(-dt * (c.dive ? 7.5 : 13)))) : c.span, tmPose(v);
      if (c.dive) {
        const k = Math.exp(-dt * 9);
        c.dive.ox *= k, c.dive.oz *= k, w.x = c.dive.x - c.dive.ox * w.span, w.z = c.dive.z - c.dive.oz * w.span;
      } else if (c.anchor) {
        const p = v.at(c.anchor.sx, c.anchor.sy);
        w.x += c.anchor.x - p.x, w.z += c.anchor.z - p.z;
      }
      tmApply(v), moved = true;
    } else c.anchor = c.dive = null;
    if (c.goal) {
      const k = 1 - Math.exp(-dt * c.goal.rate), dx = c.goal.x - w.x, dz = c.goal.z - w.z, x = w.x, z = w.z;
      if (Math.hypot(dx, dz) < w.span * 4e-4) w.x = c.goal.x, w.z = c.goal.z, c.goal = null;
      else w.x += dx * k, w.z += dz * k;
      tmApply(v), moved = true;
      // Held back by the edge of the map: arrived.
      c.goal && Math.hypot(w.x - x, w.z - z) < w.span * 1e-5 && (c.goal = null);
    }
    if (tfReach(v) < 45 && c.span < 48 && !c.dive) c.close = { x: w.x, z: w.z, span: w.span };
    if (!moved) return;
    app.building && app.cursor && app.placePreview(app.cursor.x, app.cursor.y);
    app.drag?.aim && app.cursor && app.previewRanks(v.at(app.cursor.x, app.cursor.y));
    app.pendingHover = true;
  }

  // ----- 2. The symbol layer: drawn by the graphics card over the finished picture -----
  // One quad per symbol. Shapes are computed in the shader, so they stay sharp at every size.
  var tmShapes = { disc: 0, diamond: 1, arrow: 2, square: 3, dot: 4, plate: 5, banner: 6, spot: 7, tile: 8, ring: 9, glow: 10, star: 11 };
  var tmGlyphs = [...Object.keys(gwRoles), ...Object.keys(gwPlaces), "gold", "stone", "food", "swords"];
  var tmDrawn = {
    gold: "M12 3L19 7V17L12 21L5 17V7Z", stone: "M4 19L2.4 12L8 5L17 4L22 12L19.4 19Z", food: "M12 3C16 3 20 7 20 12C20 17 16.4 21 12 21C7.6 21 4 17 4 12C4 7 8 3 12 3Z",
    swords: "M2.4 2.4L6.2 3.2L13 10L10 13L3.2 6.2ZM21.6 2.4L20.8 6.2L8.6 18.4L10.4 20.2L8.8 21.8L6.2 19.2L3.6 21.8L2.2 20.4L4.8 17.8L2.2 15.2L3.8 13.6L5.6 15.4L17.8 3.2ZM14.4 15.8L18.4 19.8L21 21.8L21.8 21L19.8 18.4L15.8 14.4Z",
  };
  var tmFlag = { selected: 1, hover: 2, pale: 4, fight: 8, star: 16, foe: 32, ally: 64 };
  function tmAtlas() {
    const S = 128, c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = S * 5, c.height = S * 4, x.fillStyle = "#fff";
    tmGlyphs.forEach((key, i) => {
      x.save(), x.translate(i % 5 * S + S * 0.12, Math.floor(i / 5) * S + S * 0.12), x.scale(S * 0.76 / 24, S * 0.76 / 24);
      x.fill(new Path2D(gwRoles[key]?.glyph || gwPlaces[key] || tmDrawn[key])), x.restore();
    });
    const t = new la(c);
    return t.generateMipmaps = true, t.minFilter = Ss, t.magFilter = Ji, t.anisotropy = 4, t;
  }
  function tmLayer(v) {
    const max = 2600, geo = new jn(1, 1), a = [4, 4, 4].map((n) => new Cl(new Float32Array(max * n), n));
    geo.setAttribute("spotA", a[0]), geo.setAttribute("spotB", a[1]), geo.setAttribute("spotC", a[2]);
    const shared = { view: { value: new Pt(1, 1) }, ratio: { value: 1 }, clock: { value: 0 } };
    const look = new Qn({
      transparent: true, depthTest: false, depthWrite: false, uniforms: { ...shared, atlas: { value: tmAtlas() } },
      vertexShader: `
        attribute vec4 spotA,spotB,spotC;
        uniform vec2 view;
        varying vec2 q; varying vec4 a,b; flat varying float half0;
        void main(){
          a=spotB;b=spotC;half0=spotA.z;
          float pad=spotB.x==10.||spotB.x==9.?0.:12.;
          vec2 box=spotB.x==6.?vec2(spotA.z+pad,spotA.w+pad):vec2(spotA.z+pad);
          q=vec2(position.x,-position.y)*2.*box;
          vec2 p=(spotA.xy+q)/view*2.-1.;
          gl_Position=vec4(p.x,-p.y,0.,1.);
        }`,
      fragmentShader: `
        varying vec2 q; varying vec4 a,b; flat varying float half0;
        uniform sampler2D atlas; uniform float ratio,clock;
        float box(vec2 p,vec2 s,float r){vec2 d=abs(p)-s+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
        float tri(vec2 p,float r){
          const float k=1.7320508;
          p.y=-p.y;p.x=abs(p.x)-r;p.y=p.y+r/k;
          if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;
          p.x-=clamp(p.x,-2.*r,0.);
          return -length(p)*sign(p.y);
        }
        vec4 over(vec4 base,vec3 c,float k){k=clamp(k,0.,1.);return vec4(mix(base.rgb*base.a,c,k)/max(base.a+k-base.a*k,1e-4),base.a+k-base.a*k);}
        float glyph(vec2 p,float size,float index){
          vec2 u=p/size+.5;
          if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;
          vec2 cell=vec2(mod(index,5.),floor(index/5.));
          u=u*.76+.12;
          return textureLod(atlas,vec2((cell.x+u.x)/5.,1.-(cell.y+u.y)/4.),clamp(log2(97./(size*ratio))-.35,0.,6.)).a;
        }
        void main(){
          int shape=int(a.x+.5),flags=int(b.w+.5);
          bool sel=(flags&1)>0,hov=(flags&2)>0,pale=(flags&4)>0,fight=(flags&8)>0,star=(flags&16)>0,foe=(flags&32)>0;
          float R=half0,w=1.15/ratio;
          vec3 hue=b.rgb,cream=vec3(1.,.965,.875),ink=vec3(.035,.05,.065),gold=vec3(1.,.83,.44);
          if(pale)hue=mix(vec3(dot(hue,vec3(.3,.6,.1))),hue,.45)*.8+.12;
          vec4 c=vec4(0.);
          if(shape==9){
            float d=abs(length(q)-R*a.z*.92)-1.1;
            c=vec4(hue,smoothstep(w+.6,0.,d)*(1.-a.z)+.5*(1.-a.z)*smoothstep(7.,0.,d));
          }else if(shape==10){
            float l=length(q)/R;c=vec4(hue,pow(max(0.,1.-l),1.8));
          }else if(shape==6){
            // Company standard: a hanging cloth, the count under it, health along the foot.
            vec2 H=vec2(R*.86,R);
            float y=q.y+4.;
            float notch=foe?abs(q.x)*.62:(H.x-abs(q.x))*.42;
            float cloth=max(box(vec2(q.x,y),H,2.5),y-H.y+(foe?H.x*.62-notch:notch));
            float plate=box(q-vec2(0.,R+4.5),vec2(R*.9,7.2),3.4);
            float all=min(cloth,plate);
            float halo=sel?1.:hov?.75:0.;
            if(fight){float beat=.62+.38*sin(clock*7.+b.x*5.);c=over(c,vec3(1.,.36,.08),beat*.85*exp(-max(all,0.)/4.6));}
            c=over(c,ink,.62*smoothstep(5.,0.,all+.5));
            c=over(c,sel?gold:hov?cream:ink,smoothstep(w,0.,all-(sel?3.:2.1)));
            c=over(c,ink,smoothstep(w,0.,all-1.1));
            float fold=.9+.13*sin(q.x*.42+1.2)+.2*(-y/H.y);
            vec3 dye=hue*fold;
            c=over(c,dye,smoothstep(w,0.,cloth+.2));
            c=over(c,mix(dye,cream,.34),smoothstep(w,0.,abs(cloth+2.4)-.35)*.8);
            float g=glyph(vec2(q.x,y+1.2),R*1.42,a.y),gs=glyph(vec2(q.x-.7,y+.1),R*1.42,a.y);
            c=over(c,ink,gs*.5);c=over(c,pale?cream*.86:cream,g);
            // Crossbar: gold is yours, mint an ally, red a rival.
            float bar=box(vec2(q.x,y+H.y+.6),vec2(H.x+3.,1.5),1.4);
            vec3 rail=foe?vec3(.96,.36,.28):(flags&64)>0?vec3(.5,.92,.78):gold;
            c=over(c,ink,smoothstep(w,0.,bar-1.1));c=over(c,pale?mix(rail,vec3(.6),.5):rail,smoothstep(w,0.,bar));
            c=over(c,ink*1.5,smoothstep(w,0.,plate));
            if(a.z>=0.){
              float base=box(q-vec2(0.,R+10.2),vec2(R*.8,1.15),.8),x=(q.x/(R*.8)+1.)*.5;
              vec3 life=a.z>.6?vec3(.45,.86,.55):a.z>.3?vec3(.98,.72,.3):vec3(.95,.33,.24);
              c=over(c,x<a.z?life:vec3(.19,.22,.24),smoothstep(w,0.,base));
            }
            if(star){
              vec2 s=q+vec2(0.,R+6.);float an=atan(s.x,-s.y),l=length(s);
              float five=l*cos(mod(an+.6283,1.2566)-.6283)-(3.1+2.2*cos(5.*an)*.5);
              c=over(c,ink,smoothstep(w,0.,l-6.4));c=over(c,gold,smoothstep(w,0.,l*(1.+.32*cos(5.*an+3.1416))-4.6));
            }
          }else{
            float d,size=R*1.28;vec2 at=q;
            if(shape==1)d=(abs(q.x)+abs(q.y))*.7071-R*.80,size=R*1.18;
            else if(shape==2)d=tri(q-vec2(0.,R*.10),R*.92)-R*.20,size=R*1.10,at.y-=R*.20;
            else if(shape==3)d=box(q,vec2(R*.86),R*.16),size=R*1.26;
            else if(shape==5)d=box(q,vec2(R*.92),R*.30),size=R*1.42;
            else if(shape==8)d=box(q,vec2(R),R*.2);
            else d=length(q)-R*.94;
            bool small=shape==4||shape==7||shape==8;
            if(small){
              c=over(c,ink,.8*smoothstep(w+.4,0.,d-1.05));
              c=over(c,sel?gold:hue,smoothstep(w,0.,d)*(pale?.75:1.));
            }else{
              if(fight){float beat=.62+.38*sin(clock*7.+b.x*5.);c=over(c,vec3(1.,.36,.08),beat*.8*exp(-max(d,0.)/3.6));}
              c=over(c,ink,.5*smoothstep(4.,0.,d));
              c=over(c,sel?gold:hov?cream:ink,smoothstep(w,0.,d-(sel||hov?2.6:1.6)));
              c=over(c,ink,smoothstep(w,0.,d-1.));
              if(shape==5){
                vec3 lamp=mix(hue,vec3(1.),.30);
                c=over(c,mix(ink*1.35,hue*.34,.5),smoothstep(w,0.,d));
                c=over(c,lamp,smoothstep(w,0.,abs(d+1.5)-.55));
                c=over(c,mix(lamp,cream,.35),glyph(at,size,a.y));
              }else{
                c=over(c,hue*(1.05-.22*q.y/R),smoothstep(w,0.,d+.2));
                c=over(c,mix(hue,cream,.5),smoothstep(w,0.,abs(d+1.5)-.3)*.6);
                float see=smoothstep(4.6,7.,R);
                c=over(c,ink,glyph(at-vec2(.6,.8),size,a.y)*.55*see);c=over(c,cream,glyph(at,size,a.y)*see);
              }
              if(a.z>=0.){
                float base=box(q-vec2(0.,R+3.4),vec2(R*.92,1.5),1.),x=(q.x/(R*.92)+1.)*.5;
                vec3 life=a.z>.6?vec3(.45,.86,.55):a.z>.3?vec3(.98,.72,.3):vec3(.95,.33,.24);
                c=over(c,ink,smoothstep(w,0.,base-1.));c=over(c,x<a.z?life:vec3(.19,.22,.24),smoothstep(w,0.,base));
              }
            }
          }
          gl_FragColor=vec4(c.rgb,c.a*a.w*(pale&&shape!=9?.86:1.));
          if(gl_FragColor.a<.004)discard;
        }`,
    });
    const mesh = new Ki(geo, look, max), id = new St();
    for (let i = 0; i < max; i++) mesh.setMatrixAt(i, id);
    mesh.frustumCulled = false, mesh.renderOrder = 2;
    // Ribbons: march arrows, supply lines and the poles of the standards, below every symbol.
    const cap = 9000, strip = new li(), pos = new qt(new Float32Array(cap * 3), 3), run = new qt(new Float32Array(cap * 4), 4), dye = new qt(new Float32Array(cap * 4), 4);
    strip.setAttribute("position", pos), strip.setAttribute("run", run), strip.setAttribute("dye", dye);
    const lines = new ci(strip, new Qn({
      transparent: true, depthTest: false, depthWrite: false, side: pn, uniforms: shared,
      vertexShader: `
        attribute vec4 run,dye; uniform vec2 view; varying vec4 r,c;
        void main(){r=run;c=dye;vec2 p=position.xy/view*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);}`,
      fragmentShader: `
        varying vec4 r,c; uniform float clock,ratio;
        void main(){
          float side=r.y/max(r.z,.001),e=(1.-abs(side))*r.z;
          int kind=int(r.w+.5);
          vec3 col=c.rgb;float al=smoothstep(0.,1.3/ratio,e);
          if(kind==1){
            float flow=fract((r.x-clock*26.)/15.+abs(side)*.34);
            col=mix(col,vec3(1.,.96,.86),.42*smoothstep(.55,.75,flow)*smoothstep(1.,.86,flow));
            col=mix(vec3(.03,.04,.055),col,smoothstep(.7,2.,e));
          }else if(kind==2){
            float dash=fract((r.x-clock*16.)/11.);
            al*=smoothstep(.02,.12,dash)*smoothstep(.62,.52,dash);
            col=mix(vec3(.03,.04,.055),col,smoothstep(.4,1.3,e));
          }else if(kind==3){
            al=exp(-side*side*5.);col=mix(col,vec3(1.,.93,.75),exp(-side*side*60.));
          }else col=mix(vec3(.03,.04,.055),col,smoothstep(.5,1.4,e));
          gl_FragColor=vec4(col,al*c.a);
        }`,
    }));
    lines.frustumCulled = false, lines.renderOrder = 1;
    const scene = new Po();
    scene.add(lines, mesh);
    return {
      scene, camera: new ha(), mesh, spots: a, n: 0, max, shared, lines, pos, run, dye, m: 0, cap, clock: 0,
      companies: new Map(), of: new Map(), troops: [], folk: [], tick: -1, next: 0, hits: [], boxes: [], labels: new Map(), words: new Map(), asked: [], serial: 1,
    };
  }
  // A symbol at screen point x, y. size is its half height in pixels.
  function tmPut(S, x, y, size, shape, glyph, hue, alpha, flags = 0, health = -1) {
    if (S.n >= S.max || alpha <= 0.004) return;
    const k = S.n++ * 4, [a, b, c] = S.spots.map((q) => q.array);
    a[k] = x, a[k + 1] = y, a[k + 2] = size, a[k + 3] = shape === 6 ? size + 13 : size;
    b[k] = shape, b[k + 1] = glyph, b[k + 2] = health, b[k + 3] = alpha;
    c[k] = hue[0], c[k + 1] = hue[1], c[k + 2] = hue[2], c[k + 3] = flags;
  }
  // points: screen pixels. Arrow grows from a thread to a head, as on an old campaign map.
  function tmRibbon(S, points, hue, alpha, kind, wide, head = 0) {
    const P = S.pos.array, Q = S.run.array, D = S.dye.array;
    let total = 0;
    const at = points.map((p, i) => i ? total += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) : 0);
    if (total < 2) return;
    const neck = head ? Math.max(0, total - head * 1.25) : total, cuts = [];
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], s0 = at[i - 1], s1 = at[i];
      if (s1 - s0 < 0.01 || s0 >= neck) continue;
      cuts.length || cuts.push({ x: a.x, y: a.y, s: s0 });
      const k = Math.min(1, (neck - s0) / (s1 - s0));
      cuts.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s: s0 + (s1 - s0) * k });
    }
    const width = (s) => head ? wide * (0.32 + 0.68 * Math.min(1, s / Math.max(40, neck * 0.7))) : wide, vertex = (x, y, s, side, w) => {
      const m = S.m++;
      P[m * 3] = x, P[m * 3 + 1] = y, Q[m * 4] = s, Q[m * 4 + 1] = side, Q[m * 4 + 2] = Math.abs(w), Q[m * 4 + 3] = kind, D[m * 4] = hue[0], D[m * 4 + 1] = hue[1], D[m * 4 + 2] = hue[2], D[m * 4 + 3] = alpha;
    };
    const rows = cuts.map((p, i) => {
      const a = cuts[Math.max(0, i - 1)], b = cuts[Math.min(cuts.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      return { ...p, nx: -(b.y - a.y) / l, ny: (b.x - a.x) / l, w: width(p.s) };
    });
    for (let i = 1; i < rows.length && S.m + 9 < S.cap; i++) {
      const a = rows[i - 1], b = rows[i], q = (p, side) => vertex(p.x + p.nx * p.w * side, p.y + p.ny * p.w * side, p.s, side * p.w, p.w);
      q(a, -1), q(a, 1), q(b, -1), q(b, -1), q(a, 1), q(b, 1);
    }
    if (head && rows.length && S.m + 9 < S.cap) {
      const p = rows.at(-1), end = points.at(-1), w = head * 0.72, b = { x: p.x - (end.x - p.x) * 0.22, y: p.y - (end.y - p.y) * 0.22 };
      for (const side of [-1, 1]) {
        vertex(b.x + p.nx * w * side, b.y + p.ny * w * side, p.s, 0.001, w * 0.02), vertex(end.x, end.y, total, 0.001, 0.02), vertex(p.x, p.y, p.s, 0, w * 0.55);
      }
    }
  }
  var tmHues = [];
  function tmHue(team) {
    return tmHues[team] ??= (() => {
      const n = parseInt((Ui[team] || "#d9b36a").slice(1), 16);
      return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    })();
  }

  // ----- 3. Companies: troops close together march under one standard -----
  function tmRoll(S, g, app) {
    if (S.tick === g.ticks && S.game === g) return;
    if (S.game !== g) S.game = g, S.companies.clear(), S.of.clear(), S.labels.clear(), S.next = 0;
    S.tick = g.ticks, S.troops.length = S.folk.length = 0, S.bands = new Map();
    for (const u of g.units) {
      if (u.hp <= 0 || u.team < 0 || u.post || u.kind === "guildCart" || !g.seen(u) || sbHost(g, u)) continue;
      const role = gwRole(u.kind);
      if (role === "worker") S.folk.push(u);
      else {
        S.troops.push(u);
        if (u.band && g.friendly(0, u.team)) S.bands.has(u.band) ? S.bands.get(u.band).push(u) : S.bands.set(u.band, [u]);
      }
    }
  }
  // gap: tiles between two standards. Runs a few times a second; the standards glide to their new places.
  function tmMuster(S, g, gap) {
    const bins = new Map(), sel = S.sel;
    for (const u of S.troops) {
      const key = (u.team * 2 + (sel.has(u.id) ? 1 : 0)) * 4e6 + Math.floor(u.x / gap) * 2000 + Math.floor(u.z / gap);
      let b = bins.get(key);
      b || bins.set(key, b = { x: 0, z: 0, units: [], team: u.team, sel: sel.has(u.id) }), b.x += u.x, b.z += u.z, b.units.push(u);
    }
    const heaps = [];
    for (const b of [...bins.values()].sort((a, c) => c.units.length - a.units.length)) {
      const n = b.units.length, x = b.x / n, z = b.z / n;
      let best = null, near = (gap * 1.05) ** 2;
      for (const h of heaps) if (h.team === b.team && h.sel === b.sel) {
        const d = (h.x / h.units.length - x) ** 2 + (h.z / h.units.length - z) ** 2;
        d < near && (near = d, best = h);
      }
      best ? (best.x += b.x, best.z += b.z, best.units.push(...b.units)) : heaps.push(b);
    }
    // Each heap takes over the standard most of its soldiers stood under.
    const free = new Set(S.companies.keys()), was = S.of;
    S.of = new Map();
    for (const h of heaps.sort((a, c) => c.units.length - a.units.length)) {
      const votes = new Map();
      for (const u of h.units) { const c = was.get(u.id); c && votes.set(c, (votes.get(c) || 0) + 1); }
      let id = 0, top = 0, from = null;
      for (const [c, n] of votes) if (n > top) { const o = S.companies.get(c); if (!o) continue; top = n, from = o; free.has(c) && (id = c); }
      if (!id) id = S.serial++, S.companies.set(id, { id, a: 0, ox: 0, oy: 0, x: from ? from.x : h.x / h.units.length, z: from ? from.z : h.z / h.units.length });
      free.delete(id);
      const c = S.companies.get(id);
      c.units = h.units, c.team = h.team, c.sel = h.sel, c.gone = false;
      for (const u of h.units) S.of.set(u.id, id);
      const roles = {};
      let most = 0;
      for (const u of h.units) { const r = gwRole(u.kind); roles[r] = (roles[r] || 0) + 1; }
      for (const r in roles) roles[r] > most && (most = roles[r], c.role = r);
      c.roles = roles;
    }
    for (const id of free) S.companies.get(id).gone = true;
  }

  // ----- 4. Compose one frame -----
  function tmLight(v) {
    const R = tfReach(v);
    // Men stay men until they are too small to know. Holding Shift asks for the signs a little earlier.
    return { R, icon: Math.max(tfFade(44, 55, R), qtV.hold * tfFade(26, 32, R)), band: tfFade(56, 74, R), place: tfFade(48, 66, R), names: tfFade(52, 70, R) };
  }
  // True once names and symbols speak for the theatre, so close-up cards and bars step back.
  function tmFar(v) {
    return !!v.scene && tfReach(v) > 58;
  }
  // Bars and rings over single things at far zoom: only for what the player points at or has selected.
  function tmHush(v, app, id) {
    return tmFar(v) && app.hover?.id !== id && !app.selected?.includes(id);
  }
  function tmCompose(v, app, dt) {
    const g = v.game, S = v.tmLayer ??= tmLayer(v), L = S.light = tmLight(v);
    if (S.warm) return S.warm = false, S;
    S.n = S.m = 0, S.hits.length = S.boxes.length = 0, S.asked.length = 0, S.clock += dt;
    if (L.icon <= 0) { S.companies.size && (S.companies.clear(), S.of.clear()); return S; }
    S.shared.view.value.set(v.width, v.height), S.shared.ratio.value = v.gl.getPixelRatio(), S.shared.clock.value = S.clock;
    S.sel = new Set(app.selected || []), tmRoll(S, g, app);
    // World to screen for points on the ground, once per frame.
    const o = v.project({ x: 0, z: 0 }), ex = v.project({ x: 1, z: 0 }), ez = v.project({ x: 0, z: 1 }), up = v.project({ x: 0, z: 0 }, 1);
    const ax = ex.x - o.x, ay = ex.y - o.y, bx = ez.x - o.x, by = ez.y - o.y, rise = up.y - o.y, t = v.alpha ?? 1, P = S.at = (x, z, y = 0) => ({ x: o.x + x * ax + z * bx, y: o.y + x * ay + z * by + rise * y });
    const W = v.width, H = v.height, hp = v.heightPx, out = (p, m = 30) => p.x < -m || p.y < -m || p.x > W + m || p.y > H + m, hoverId = app.hover?.id, back = 1 - L.band;
    tmArrows(v, S, g, app, L);

    // Buildings: small tiles in the realm's colour once they are hard to see, remembered ones pale.
    const tile = L.place * 0.9, intel = gwIntel(g, 0);
    if (tile > 0) {
      for (const b of g.buildings) {
        if (b.team < 0 || b.site != null && b.site < 0 || Me[b.kind].line || !g.seen(b)) continue;
        const p = P(b.x, b.z);
        out(p) || tmPut(S, p.x, p.y, Ie(b.size * hp * 0.3, 1.5, 7), 8, 0, tmHue(b.team), tile * tfFade(62, 42, hp * 10) * 0.9, 0);
      }
      for (const id in intel.b) {
        const r = intel.b[id], b = g.objects.get(Number(id));
        if (b && g.seen(b) || Me[r.kind].line || g.teams[r.team].out) continue;
        const p = P(r.x, r.z);
        out(p) || tmPut(S, p.x, p.y, Ie(r.size * hp * 0.28, 1.5, 5.4), 8, 0, tmHue(r.team), tile * 0.75, 4);
      }
    }

    // Villagers: dots. Soldiers: role badges that shrink to dots as their standard rises.
    const badge = Ie(hp * 0.42, 6.2, 9.5), pip = Ie(hp * 0.3, 1.7, 3.2), size = badge + (pip - badge) * L.band, dot = Ie(hp * 0.2, 1.3, 3), lift = 0.45 * back, crowd = S.troops;
    for (const u of S.folk) {
      const x = u.px + (u.x - u.px) * t, z = u.pz + (u.z - u.pz) * t, p = P(x, z, lift);
      out(p) || tmPut(S, p.x, p.y, dot, 4, 0, tmHue(u.team), L.icon * (1 - 0.35 * L.band), S.sel.has(u.id) ? 1 : 0);
    }
    if (S.sorted !== S.tick) S.sorted = S.tick, crowd.sort((a, b) => a.x * ay + a.z * by - b.x * ay - b.z * by);
    for (const u of crowd) {
      const x = u.px + (u.x - u.px) * t, z = u.pz + (u.z - u.pz) * t, p = P(x, z, lift);
      if (out(p)) continue;
      const role = gwRole(u.kind), hot = g.time - u.hit < 1.2, f = (S.sel.has(u.id) ? 1 : 0) | (u.id === hoverId && L.band < 0.5 ? 2 : 0) | (hot && L.band < 0.6 ? 8 : 0);
      size < 4.4 ? tmPut(S, p.x, p.y, size, 7, 0, tmHue(u.team), L.icon, f) : tmPut(S, p.x, p.y, role === "horse" ? size * 1.12 : size, tmShapes[gwRoles[role].mark], tmGlyphs.indexOf(role), tmHue(u.team), L.icon, f, u.hp < u.max * 0.98 && L.band < 0.3 ? u.hp / u.max : -1);
    }

    tmPlaces(v, S, g, app, L, P, out, intel, dt);

    // Symbols from other systems: wagons, works, legions.
    const add = (q) => {
      if (!q || !Number.isFinite(q.x + q.z)) return;
      const p = P(q.x, q.z), role = gwRoles[q.glyph], i = tmGlyphs.indexOf(q.glyph), s = (q.size || (role ? 20 : 22)) / 2;
      if (out(p)) return;
      if (q.name) return void S.asked.push({ key: "n" + q.label, text: q.label, style: "note", x: p.x, y: p.y, r: 13, pri: 30 + (q.priority || 0), hue: "#ffe6b0" }); // a name alone: the company already has its standard
      const a = L.icon * (q.alpha ?? 1);
      q.pulse && tmPut(S, p.x, p.y, s * 3, 9, 0, tmHue(q.team), a, 0, (S.clock * 0.7) % 1);
      tmPut(S, p.x, p.y, s, role ? tmShapes[role.mark] : 5, i < 0 ? tmGlyphs.indexOf("work") : i, tmHue(q.team ?? -1), a, q.pale ? 4 : 0, q.health ?? -1);
      S.boxes.push([p.x - s, p.y - s, p.x + s, p.y + s]), q.id != null && S.hits.push({ x: p.x, y: p.y, w: s + 3, h: s + 3, place: q });
      q.label && S.asked.push({ key: "m" + q.glyph + q.label, text: q.label, style: "note", x: p.x, y: p.y, r: s + 3, pri: 40 + (q.priority || 0), hue: "#ffe6b0" });
    };
    gwRun("icons", v, app, add);

    tmStandards(v, S, g, app, L, P, out, intel, dt);
    // Rings: word from the front, and any attack on us.
    const now = performance.now(), hit = g.attackPing;
    if (g.tmPings) g.tmPings = g.tmPings.filter((q) => now - q.at < 5200);
    for (const q of [...g.tmPings || [], ...hit ? [{ x: hit.x, z: hit.z, at: hit.at, type: "danger" }] : []]) {
      const p = P(q.x, q.z), age = (now - q.at) / 1000, hue = tmPingHue[q.type] || tmPingHue.news;
      for (const k of [0, 0.5]) { const s = (age * 0.8 + k) % 1; age + k < 4.8 && tmPut(S, p.x, p.y, q.type === "danger" ? 42 : 34, 9, 0, hue, L.icon, 0, s); }
    }
    return S;
  }

  // Capitals, forts, towns, camps. Dark plates, so they never look like troops.
  function tmPlaces(v, S, g, app, L, P, out, intel, dt) {
    if (L.place <= 0) return;
    const R = L.R, sel = S.sel, hover = app.hover?.id, small = Ie(1.12 - 0.3 * tfFade(180, 460, R), 0.8, 1.12);
    const put = (x, z, size, glyph, team, flags, hit, health = -1) => {
      const p = P(x, z);
      if (out(p, 60)) return null;
      size *= small, tmPut(S, p.x, p.y, size, 5, tmGlyphs.indexOf(glyph), team < 0 ? [0.86, 0.68, 0.36] : tmHue(team), L.place, flags, health);
      S.boxes.push([p.x - size, p.y - size, p.x + size, p.y + size]), hit && S.hits.push({ x: p.x, y: p.y, w: size + 2, h: size + 2, ...hit });
      return p;
    };
    const mark = (b) => (sel.has(b.id) ? 1 : 0) | (hover === b.id ? 2 : 0) | (g.time - b.hit < 2.5 ? 8 : 0), life = (b) => b.hp < b.max * 0.97 ? b.hp / b.max : -1;
    for (const b of g.buildings) {
      const glyph = b.kind === "keep" ? "keep" : b.kind === "tower" ? "tower" : null;
      if (!glyph || b.team < 0 || b.site != null || b.outpost != null || !g.seen(b) || !b.done) continue;
      if (R > 210 && glyph === "tower") continue;
      put(b.x, b.z, glyph === "keep" ? 10 : 7.5, glyph, b.team, mark(b), { entity: b }, life(b));
    }
    for (const id in intel.b) {
      const r = intel.b[id], b = g.objects.get(Number(id));
      if (b && g.seen(b) || !["keep", "tower"].includes(r.kind) || g.teams[r.team].out || g.sites.some((s) => s.x === r.x && s.z === r.z) || g.camps?.some((s) => (s.x - r.x) ** 2 + (s.z - r.z) ** 2 < 16)) continue;
      R > 210 && r.kind === "tower" || put(r.x, r.z, r.kind === "keep" ? 10 : 7.5, r.kind, r.team, 4, { ghost: { x: r.x, z: r.z, team: r.team, name: Me[r.kind].name, at: r.at } });
    }
    for (const s of g.sites) {
      const fort = g.get(s.fort), shown = fort && g.seen(fort), p = put(s.x, s.z, s.kind === "keep" ? 11.5 : 10, "town", s.owner, (sel.has(s.id) || sel.has(s.fort) ? 1 : 0) | (hover === s.id || s.fort && hover === s.fort ? 2 : 0) | (s.contested ? 8 : 0), { entity: s }, s.progress > 0 ? s.progress : shown ? life(fort) : -1);
      if (!p) continue;
      const word = s.contested ? "contested" : s.progress > 0 ? Math.floor(s.progress * 100) + "%" : s.rebuild > g.time ? "in ruins" : "";
      S.asked.push({ key: "s" + s.id, text: s.name, sub: word, style: "town", x: p.x, y: p.y, r: 13 * small, pri: 70 + (word ? 20 : 0) + (s.kind === "keep" ? 5 : 0) + (hover === s.id ? 200 : 0), hue: s.contested ? "#ffb08a" : s.owner < 0 ? "#f3dcae" : g.hostile(0, s.owner) ? "#ffc4b4" : "#dcefff" });
    }
    if (g.camps) for (const s of g.camps) {
      const live = rdVision(g, g.me, s), known = live ? s.owner : g.me.roadAI.seen[s.k]?.owner ?? -1, b = g.get(s.fort);
      const p = put(s.x, s.z, 9, "camp", known, live ? s.contested ? 8 : 0 : known >= 0 && known !== 0 ? 4 : 0, b && g.seen(b) ? { entity: b } : { ghost: { x: s.x, z: s.z, team: known, name: rdName(s), about: rdSummary(g, s, live), open: true } });
      p && S.asked.push({ key: "c" + s.k, text: rdName(s), style: "quiet", x: p.x, y: p.y, r: 11 * small, pri: 30, hue: "#e9cf98" });
    }
    for (const t of g.teams) {
      if (t.out || g.trial) continue;
      const hall = g.get(t.hall), shown = hall && g.seen(hall);
      const p = put(hall && shown ? hall.x : t.home.x, hall && shown ? hall.z : t.home.z, 14, "hall", t.id, shown ? mark(hall) : t.alliance ? 4 : 0, shown ? { entity: hall } : { ghost: { x: t.home.x, z: t.home.z, team: t.id, name: Ht[t.faction].short, about: t.alliance ? "Rival capital" : "Allied capital", open: true } }, shown ? life(hall) : -1);
      p && S.asked.push({ key: "t" + t.id, text: Ht[t.faction].short, style: "realm", x: p.x, y: p.y, r: 17 * small, pri: 100, hue: t.id === 0 ? "#fff0c4" : t.alliance === 0 ? "#d9f6ea" : "#ffd5c6" });
    }
  }

  // Standards over companies, and pale ones where rivals were last seen.
  function tmStandards(v, S, g, app, L, P, out, intel, dt) {
    const show = L.band;
    if (show <= 0) { S.companies.size && (S.companies.clear(), S.of.clear()); return; }
    const now = performance.now(), t = v.alpha ?? 1, tall = Ie(12.2 - 1.6 * tfFade(150, 420, L.R), 10.5, 12.2), gapPx = tall * 3.5, raw = gapPx / v.heightPx, gap = 2 ** (Math.round(Math.log2(raw) * 3) / 3);
    const pick = [...S.sel].join();
    if (now > S.next || S.gap !== gap || S.pick !== pick) S.next = now + 320, S.gap = gap, S.pick = pick, tmMuster(S, g, gap);
    const list = [], ease = 1 - Math.exp(-dt * 9), hover = app.hover?.id;
    for (const c of S.companies.values()) {
      let x = 0, z = 0, n = 0, hp = 0, max = 0, hit = 0, star = false;
      for (const u of c.units) if (u.hp > 0) n++, x += u.px + (u.x - u.px) * t, z += u.pz + (u.z - u.pz) * t, hp += u.hp, max += u.max, hit = Math.max(hit, u.hit || 0), star ||= !!u.star;
      const live = !c.gone && n >= (c.sel || star ? 1 : 3);
      if (n) c.x += (x / n - c.x) * (c.a < 0.05 ? 1 : ease), c.z += (z / n - c.z) * (c.a < 0.05 ? 1 : ease);
      c.n = n, c.health = max ? hp / max : 0, c.a += ((live ? 1 : 0) - c.a) * (1 - Math.exp(-dt * 10));
      if (c.gone && c.a < 0.02) { S.companies.delete(c.id); continue; }
      if (c.a < 0.02) continue;
      const p = P(c.x, c.z), hostile = g.hostile(0, c.team);
      if (out(p, 40)) continue;
      c.p = p, c.fight = g.time - hit < 2.2, c.star = star;
      list.push({ c, p, n, a: c.a * show, team: c.team, role: c.role, health: c.health, o: c, flags: (c.sel ? 1 : 0) | (hover && S.of.get(hover) === c.id ? 2 : 0) | (c.fight ? 8 : 0) | (star ? 16 : 0) | (hostile ? 32 : c.team ? 64 : 0) });
    }
    // Reports of companies no longer in view.
    S.ghosts ??= new Map();
    const heaps = [], seen = new Set();
    for (const h of intel.h) {
      if (!tmGone(g, h)) continue;
      const old = heaps.find((q) => q.team === h.team && (q.x - h.x) ** 2 + (q.z - h.z) ** 2 < gap * gap * 1.4);
      old ? (old.n += h.n, h.at > old.at && (old.at = h.at)) : heaps.push({ ...h });
    }
    for (const h of heaps) {
      const p = P(h.x, h.z), key = h.team + "/" + Math.round(h.x) + "/" + Math.round(h.z);
      if (out(p, 40)) continue;
      seen.add(key);
      const o = S.ghosts.get(key) || { ox: 0, oy: 0, a: 0 };
      S.ghosts.set(key, o), o.a += (1 - o.a) * ease;
      list.push({ p, n: h.n, a: o.a * show * Ie(1.1 - (g.time - h.at) / gwForget * 0.6, 0.5, 1), team: h.team, role: h.role, health: -1, o, flags: 4 | 32, ghost: { x: h.x, z: h.z, team: h.team, n: h.n, role: h.role, at: h.at, name: "Company" }, age: g.time - h.at });
    }
    for (const key of S.ghosts.keys()) seen.has(key) || S.ghosts.delete(key);
    // Push standards apart, off the plates and off each other. Each stays tied to its ground by a pole.
    const w = tall * 0.86 + 4, h = tall + 12, cy = -(tall + 16);
    for (const q of list) q.o.ox *= 1 - ease * 0.35, q.o.oy *= 1 - ease * 0.35;
    for (let round = 0; round < 3; round++) for (let i = 0; i < list.length; i++) {
      const a = list[i], x = a.p.x + a.o.ox, y = a.p.y + cy + a.o.oy;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j], dx = b.p.x + b.o.ox - x, dy = b.p.y + cy + b.o.oy - y, px = 2 * w - Math.abs(dx), py = 2 * h - Math.abs(dy);
        if (px <= 0 || py <= 0) continue;
        if (px < py * 1.4) { const k = px * 0.26 * (dx < 0 || !dx && i & 1 ? -1 : 1); a.o.ox -= k, b.o.ox += k; }
        else { const k = py * 0.26 * (dy < 0 ? -1 : 1); a.o.oy -= k, b.o.oy += k; }
      }
      for (const [x0, y0, x1, y1] of S.boxes) {
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = a.p.x + a.o.ox - mx, dy = a.p.y + cy + a.o.oy - my, px = w + (x1 - x0) / 2 - Math.abs(dx), py = h + (y1 - y0) / 2 - Math.abs(dy);
        if (px <= 0 || py <= 0) continue;
        px < py * 1.2 ? a.o.ox += px * 0.4 * (dx < 0 ? -1 : 1) : a.o.oy += py * 0.4 * (dy < 0 ? -1 : 1);
      }
    }
    list.sort((a, b) => a.p.y + a.o.oy - b.p.y - b.o.oy);
    S.standards = list;
    for (const q of list) {
      const x = q.p.x + q.o.ox, y = q.p.y + cy + q.o.oy, hue = tmHue(q.team);
      tmRibbon(S, [{ x: q.p.x, y: q.p.y }, { x, y: y + 6 }], q.flags & 4 ? [0.62, 0.62, 0.6] : [0.93, 0.8, 0.52], q.a * 0.95, 0, 1.5);
      tmPut(S, q.p.x, q.p.y, 2.4, 7, 0, hue, q.a, q.flags & 5);
      tmPut(S, x, y, tall, 6, tmGlyphs.indexOf(q.role || "foot"), hue, q.a, q.flags, q.health);
      q.x = x, q.y = y, q.tall = tall;
      S.hits.push({ x, y: y + 2, w: w - 1, h: h - 1, company: q.c, ghost: q.ghost, team: q.team });
    }
    for (const q of list) S.boxes.push([q.x - w, q.y - h + 6, q.x + w, q.y + h]);
    for (const q of list) q.age > 4 && S.asked.push({ key: "g" + Math.round(q.ghost.x) + "/" + Math.round(q.ghost.z), text: tmAge(q.age), style: "note", x: q.x, y: q.y + 6, r: tall + 9, pri: 20, hue: "#c9cdcb" });
  }
  // A report worth drawing: a rival company that is out of sight now. Those in sight have their own standard.
  function tmGone(g, h) {
    return g.hostile(0, h.team) && !g.teams[h.team]?.out && g.time - h.at > 1.6 && !g.visible[Le(h.x, h.z)];
  }
  function tmAge(s) {
    return s < 60 ? Math.max(1, Math.round(s)) + "s ago" : Math.round(s / 60) + "m ago";
  }

  // Marching orders of the player's side, plus lines from other systems.
  function tmArrows(v, S, g, app, L) {
    const P = S.at, a0 = L.band;
    if (L.icon <= 0) return;
    const hp = v.heightPx;
    if (a0 > 0 && app.selected) for (const b of g.bands || []) {
      const men = S.bands.get(b.id);
      if (!men || b.order === "guard" || !b.point) continue;
      const own = b.team === 0, sel = own && men.some((u) => S.sel.has(u.id));
      if (men.length < 3 && !sel) continue;
      const m = Mi(men), rest = Math.hypot(m.x - b.point.x, m.z - b.point.z);
      if (rest * hp < 34) continue;
      const way = [P(m.x, m.z)];
      for (const q of b.path || []) q.start > b.travel && way.push(P(q.x, q.z));
      way.push(P(b.point.x, b.point.z));
      const hue = b.order === "attack" || b.order === "march" ? [0.96, 0.5, 0.26] : tmHue(b.team), w = sel ? 5.6 : own ? 4.6 : 3.2;
      tmRibbon(S, tmSoft(way), sel ? hue.map((x) => x * 0.8 + 0.2) : hue, a0 * (sel ? 0.97 : own ? 0.82 : 0.42), 1, w, w * 3.4);
      if (sel) { let from = b.point; for (const q of b.queue || []) tmRibbon(S, [P(from.x, from.z), P(q.point.x, q.point.z)], hue, a0 * 0.7, 1, 3, 11), from = q.point; }
    }
    gwRun("lines", v, app, (q) => {
      if (!q?.points || q.points.length < 2) return;
      const way = q.points.map((p) => P(p.x, p.z)), a = L.icon * (q.alpha ?? 0.8), hue = q.hue || tmHue(q.team ?? -1);
      q.kind === "march" ? tmRibbon(S, tmSoft(way), hue, a, 1, 3.6, 12) : q.kind === "front" ? tmRibbon(S, way, [1, 0.5, 0.16], a, 3, 9) : tmRibbon(S, way, hue.map((x) => x * 0.65 + 0.33), a, 2, 1.9);
    });
  }
  // Round the corners of a route.
  function tmSoft(p) {
    p = p.filter((q, i) => !i || Math.hypot(q.x - p[i - 1].x, q.y - p[i - 1].y) > 3 || i === p.length - 1);
    if (p.length === 2) {
      const [a, b] = p, bow = 0.09, mx = (a.x + b.x) / 2 - (b.y - a.y) * bow, my = (a.y + b.y) / 2 + (b.x - a.x) * bow;
      return Array.from({ length: 9 }, (_, i) => { const t = i / 8, s = 1 - t; return { x: s * s * a.x + 2 * s * t * mx + t * t * b.x, y: s * s * a.y + 2 * s * t * my + t * t * b.y }; });
    }
    for (let k = 0; k < 2; k++) {
      const n = [p[0]];
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i];
        i > 1 && n.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 }), i < p.length - 1 && n.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 });
      }
      n.push(p.at(-1)), p = n;
    }
    return p;
  }
  function tmRender(v, S) {
    if (!S.n && !S.m) return;
    const gl = v.gl, auto = gl.autoClear, info = gl.info.autoReset;
    S.mesh.count = S.n;
    for (const a of S.spots) a.clearUpdateRanges(), a.addUpdateRange(0, S.n * 4), a.needsUpdate = true;
    S.lines.geometry.setDrawRange(0, S.m), S.lines.visible = S.m > 0, S.mesh.visible = S.n > 0;
    if (S.m) for (const [a, k] of [[S.pos, 3], [S.run, 4], [S.dye, 4]]) a.clearUpdateRanges(), a.addUpdateRange(0, S.m * k), a.needsUpdate = true;
    gl.autoClear = false, gl.info.autoReset = false;
    try { gl.render(S.scene, S.camera); } finally { gl.autoClear = auto, gl.info.autoReset = info; }
  }

  // ----- 5. Names and numbers -----
  // Every word is drawn once into its own small canvas, then stamped. Important words choose their place first.
  var tmFonts = {
    realm: { font: "700 19px Cinzel, serif", gap: "3px", caps: true, halo: 4.5 }, town: { font: "650 13.5px Cinzel, serif", gap: ".5px", halo: 3.6 },
    note: { font: "650 11px Inter, sans-serif", gap: "0px", halo: 3 }, quiet: { font: "600 11px Cinzel, serif", gap: ".5px", halo: 3 }, count: { font: "750 11.5px Inter, sans-serif", gap: "0px", halo: 0 },
  };
  function tmWord(S, text, style, hue, ratio) {
    const key = style + hue + ratio + text;
    let w = S.words.get(key);
    if (w) return w;
    if (S.words.size > 420) S.words.clear();
    const f = tmFonts[style], c = document.createElement("canvas"), x = c.getContext("2d"), say = f.caps ? text.toUpperCase() : text, high = parseFloat(f.font.match(/([\d.]+)px/)[1]);
    x.font = f.font, "letterSpacing" in x && (x.letterSpacing = f.gap);
    const wide = Math.ceil(x.measureText(say).width) + 10, tall = Math.ceil(high * 1.25) + 8;
    c.width = wide * ratio, c.height = tall * ratio, x.scale(ratio, ratio), x.font = f.font, "letterSpacing" in x && (x.letterSpacing = f.gap);
    x.textBaseline = "middle", x.textAlign = "left", x.lineJoin = "round";
    if (f.halo) x.strokeStyle = "#0a1116d8", x.lineWidth = f.halo, x.strokeText(say, 5, tall / 2 + 0.5);
    x.fillStyle = hue, x.fillText(say, 5, tall / 2 + 0.5);
    S.words.set(key, w = { c, w: wide, h: tall });
    return w;
  }
  function tmNames(v, S, ctx, dt) {
    const L = S.light, ratio = v.ratio, boxes = S.boxes, W = v.width, H = v.height, hit = (x0, y0, x1, y1) => {
      for (const b of boxes) if (x0 < b[2] && x1 > b[0] && y0 < b[3] && y1 > b[1]) return true;
      return false;
    };
    const ask = S.asked.sort((a, b) => b.pri + (S.labels.get(b.key)?.a > 0.5 ? 6 : 0) - a.pri - (S.labels.get(a.key)?.a > 0.5 ? 6 : 0)), used = new Set();
    for (const q of ask) {
      if (used.has(q.key) || q.style === "quiet" && L.R > 260) continue;
      const w = tmWord(S, q.text, q.style, q.hue, ratio), sub = q.sub ? tmWord(S, q.sub, "note", q.hue, ratio) : null, wide = Math.max(w.w, sub?.w || 0) - 8, tall = w.h - 7 + (sub ? 12 : 0);
      const st = S.labels.get(q.key) || { a: 0, slot: 0 };
      S.labels.set(q.key, st), used.add(q.key);
      // Below, above, right, left. The last good place is tried first, so names do not hop about.
      let spot = null;
      for (const s of [st.slot, 0, 1, 2, 3, 4, 5]) {
        const x = s === 2 ? q.x + q.r + wide / 2 + 2 : s === 3 ? q.x - q.r - wide / 2 - 2 : q.x, y = s === 0 ? q.y + q.r + tall / 2 : s === 1 ? q.y - q.r - tall / 2 : s === 4 ? q.y + q.r + tall / 2 + 21 : s === 5 ? q.y - q.r - tall / 2 - 40 : q.y;
        if (s > 3 && q.pri < 60 || q.pri < 200 && hit(x - wide / 2, y - tall / 2, x + wide / 2, y + tall / 2)) continue;
        spot = { x, y, s };
        break;
      }
      st.a += ((spot ? 1 : 0) - st.a) * (1 - Math.exp(-dt * 9));
      if (spot) st.slot = spot.s, st.dx = spot.x - q.x, st.dy = spot.y - q.y, boxes.push([spot.x - wide / 2, spot.y - tall / 2, spot.x + wide / 2, spot.y + tall / 2]);
      if (st.a < 0.03 || st.dx == null) continue;
      const x = q.x + st.dx, y = q.y + st.dy - (sub ? 6 : 0), a = st.a * (q.style === "note" ? L.icon : L.names);
      if (a <= 0.01) continue;
      ctx.globalAlpha = a, ctx.drawImage(w.c, Math.round((x - w.w / 2) * ratio) / ratio, Math.round((y - w.h / 2) * ratio) / ratio, w.w, w.h);
      sub && ctx.drawImage(sub.c, x - sub.w / 2, y + w.h / 2 - 11, sub.w, sub.h);
    }
    for (const [key, st] of S.labels) used.has(key) || (st.a -= dt * 5) > 0 || S.labels.delete(key);
    // Numbers on the standards.
    if (S.standards && L.band > 0) for (const q of S.standards) {
      const w = tmWord(S, String(q.n), "count", q.flags & 4 ? "#c4c8c6" : q.flags & 1 ? "#ffe28f" : "#fff6de", ratio);
      ctx.globalAlpha = q.a, ctx.drawImage(w.c, Math.round((q.x - w.w / 2) * ratio) / ratio, Math.round((q.y + q.tall + 3.4 - w.h / 2) * ratio) / ratio, w.w, w.h);
    }
    ctx.globalAlpha = 1;
  }
  // Close-up cards of towns and camps: how strongly they show, and a free height for each, so none covers another.
  function tmNear(v) {
    return 1 - tfFade(47, 58, tfReach(v));
  }
  function tmSeat(v, x, y, w, h, keep) {
    const s = v.tmSeats ??= [], put = (y) => (s.push([x - w / 2, y - h / 2, x + w / 2, y + h / 2]), y);
    if (keep) return put(y);
    for (const d of [0, -h, h, -2 * h, 2 * h]) if (!s.some((b) => x - w / 2 < b[2] && x + w / 2 > b[0] && y + d - h / 2 < b[3] && y + d + h / 2 > b[1])) return put(y + d);
    return put(y);
  }
  // What is under the pointer, in words.
  function tmCard(v, app, S, ctx) {
    const hit = app.hover || v.tmHit?.ghost ? v.tmHit : null, g = v.game, m = app.cursor;
    if (!hit || !m || app.drag || app.box || app.preview || S.light.band < 0.5) return;
    let title = "", rows = [], hue = "#e6c987";
    const c = hit.company, q = hit.ghost;
    if (c && c.n) {
      const t = g.teams[c.team];
      title = Ht[t.faction].short + " \xB7 " + c.n + (c.n === 1 ? " soldier" : " soldiers");
      rows.push(Object.entries(c.roles).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([r, n]) => gwRoles[r].name + " " + n).join(" \xB7 "));
      const walk = c.units.filter((u) => u.action === "walk").length > c.n / 2;
      rows.push((c.fight ? "Fighting" : walk ? "On the march" : "Standing by") + " \xB7 " + Math.round(c.health * 100) + "% health");
      hue = c.team === 0 ? "#ffe19a" : g.hostile(0, c.team) ? "#ff9d88" : "#94edcd";
    } else if (q) {
      title = q.name === "Company" ? Ht[g.teams[q.team].faction].short + " \xB7 about " + q.n : q.name;
      q.about && rows.push(q.about), q.role && rows.push("Mostly " + gwRoles[q.role].name.toLowerCase());
      q.at != null && rows.push("Last seen " + tmAge(g.time - q.at)), hue = "#c9cdcb";
    } else if (hit.entity?.type === "site") {
      const s = hit.entity;
      title = s.name, rows.push(s.owner < 0 ? "Neutral town" : s.owner === 0 ? "Yours" : (g.hostile(0, s.owner) ? "Rival" : "Ally") + " \xB7 " + Ht[g.teams[s.owner].faction].short);
      rows.push("+" + lcTownIncome(g, s) + " " + s.resource + "/min \xB7 +" + lcTownBeds(g, s) + " population");
    } else if (hit.entity?.type === "building") {
      const b = hit.entity;
      title = b.kind === "hall" ? Ht[g.teams[b.team].faction].short : Me[b.kind].name;
      rows.push((b.team === 0 ? "Yours" : g.hostile(0, b.team) ? "Rival" : "Ally") + " \xB7 " + Math.round(b.hp / b.max * 100) + "% health");
    }
    if (!title) return;
    rows = rows.filter(Boolean);
    ctx.save(), ctx.font = "650 13px Cinzel, serif";
    let w = ctx.measureText(title).width;
    ctx.font = "550 11.5px Inter, sans-serif";
    for (const r of rows) w = Math.max(w, ctx.measureText(r).width);
    w = Math.ceil(w) + 24;
    const h = 27 + rows.length * 16, edge = hit.y < 360 ? v.width - 270 : v.width - 10, x = hit.x + hit.w + 12 + w < edge ? hit.x + hit.w + 12 : hit.x - hit.w - 12 - w, y = Ie(hit.y - h / 2, 96, v.height - h - 160);
    ob(ctx, x, y, w, h, hue + "99"), ctx.textAlign = "left", ctx.textBaseline = "middle", ctx.font = "650 13px Cinzel, serif", ctx.fillStyle = hue, ctx.fillText(title, x + 12, y + 15);
    ctx.font = "550 11.5px Inter, sans-serif", ctx.fillStyle = "#e7ece6", rows.forEach((r, i) => ctx.fillText(r, x + 12, y + 33 + i * 16)), ctx.restore();
  }

  // ----- 6. Pointing, selecting and ordering on symbols -----
  // undefined: nothing of ours there, use the close-up rules. null: a report, not a thing.
  function tmPick(v, x, y) {
    v.tmHit = null;
    const S = v.tmLayer;
    if (!S?.light || S.light.band < 0.5) return;
    for (let i = S.hits.length - 1; i >= 0; i--) {
      const h = S.hits[i];
      if (Math.abs(x - h.x) > h.w || Math.abs(y - h.y) > h.h) continue;
      v.tmHit = h;
      if (h.company) {
        const c = h.company, near = c.units.filter((u) => u.hp > 0);
        return near.length ? near.reduce((a, b) => $(a, c) < $(b, c) ? a : b) : undefined;
      }
      if (h.entity) return h.entity;
      if (h.place?.pick) return h.place.pick();
      return null;
    }
  }
  // A left click in the far view. True when it is dealt with.
  function tmClick(app, e) {
    const v = app.view, hit = v.tmHit, now = performance.now(), again = now - (app.tmAt || 0) < 340 && Math.hypot(e.clientX - app.tmX, e.clientY - app.tmY) < 9;
    app.tmAt = again ? 0 : now, app.tmX = e.clientX, app.tmY = e.clientY;
    if (!tmFar(v)) return false;
    if (again) {
      const p = hit?.company || hit?.ghost || hit?.entity || hit?.place || v.at(e.clientX, e.clientY);
      return tmDive(v, p, tmCam(v).close?.span ? Ie(tmCam(v).close.span, 18, 30) : 24), true;
    }
    if (hit?.company && hit.company.team === 0) return app.select(hit.company.units.filter((u) => u.hp > 0), false, e.shiftKey), true;
    return false;
  }
  // Box select far out: whole companies by their standard, soldiers before villagers.
  function tmBox(app, list, x0, y0, x1, y1) {
    const v = app.view, S = v.tmLayer;
    if (!tmFar(v) || !S?.standards) return list;
    const all = new Set(list), inside = (x, y) => (x - x0) * (x - x1) <= 0 && (y - y0) * (y - y1) <= 0;
    for (const q of S.standards) if (q.c && q.team === 0 && inside(q.x, q.y)) for (const u of q.c.units) u.hp > 0 && !u.post && all.add(u);
    const men = [...all].filter((u) => gwRole(u.kind) !== "worker");
    return men.length ? men : [...all];
  }
  // Orders on a rival standard or a pale report: march there and fight what stands in the way.
  function tmOrder(app, point, target, o) {
    const v = app.view, hit = v.tmHit;
    if (o.order || o.fromMap || app.mode || !hit || !tmFar(v) || !app.troops.some((u) => u.kind !== "villager")) return false;
    const to = hit.company && app.game.hostile(0, hit.company.team) ? hit.company : hit.ghost && !(hit.ghost.team === 0 || app.game.friendly(0, hit.ghost.team) && hit.ghost.team >= 0) ? hit.ghost : null;
    if (!to) return false;
    v.tmHit = null, app.issue({ x: to.x, z: to.z }, null, "march", false, { append: o.append });
    return true;
  }

  // ----- 7. Minimap -----
  // Still layers (ground, fog, realm colours) are rebuilt about twice a second, the troops with each HUD refresh,
  // the view frame whenever the camera moves. Drawing units stay 360 per map width, whatever the screen density.
  var tmPingHue = { danger: [1, 0.3, 0.22], alert: [1, 0.68, 0.25], gain: [1, 0.86, 0.45], news: [0.55, 0.93, 0.8], order: [1, 0.95, 0.72] };
  function tmPing(g, x, z, type = "news") {
    if (!Number.isFinite(x + z)) return;
    const now = performance.now(), list = g.tmPings ??= [], old = list.find((q) => q.type === type && (q.x - x) ** 2 + (q.z - z) ** 2 < 100);
    old && now - old.at < 2500 || (list.length > 11 && list.shift(), list.push({ x, z, type, at: now }));
  }
  function tmCanvas(w, h) {
    const c = document.createElement("canvas");
    return c.width = w, c.height = h, c;
  }
  function tmMini(hud) {
    const g = hud.g, el = Bt("minimap"), v = hud.view, r = 360 / roadW, now = performance.now(), dpr = window.devicePixelRatio || 1;
    let M = hud.tmMini;
    // As many pixels as the screen really shows.
    const wide = Math.round(Ie((hud.tmWide ||= el.clientWidth || 200) * dpr, 120, 1000)), tall = Math.round(wide * g.height / roadW);
    if (!M || M.game !== g || M.w !== wide) {
      M = hud.tmMini = { game: g, w: wide, h: tall, land: tmCanvas(wide, tall), base: tmCanvas(wide, tall), top: tmCanvas(wide, tall), fog: tmCanvas(roadW, g.height), next: 0, woods: 0 };
      M.fogInk = M.fog.getContext("2d"), M.image = M.fogInk.createImageData(roadW, g.height), M.bits = new Uint32Array(M.image.data.buffer);
      M.held = tmCanvas(roadW / 4, g.height / 4), M.heldInk = M.held.getContext("2d"), M.heldImage = M.heldInk.createImageData(roadW / 4, g.height / 4), M.heldBits = new Uint32Array(M.heldImage.data.buffer);
      el.width = wide, el.height = tall;
    }
    const k = wide / 360;
    if (M.woods === 0 || M.version !== g.version && now > M.woods) {
      M.woods = now + 6000, M.version = g.version;
      const u = M.land.getContext("2d");
      u.setTransform(1, 0, 0, 1, 0, 0), u.imageSmoothingQuality = "high", u.drawImage(hud.mapBg, 0, 0, wide, tall), u.setTransform(k, 0, 0, k, 0, 0);
      for (const [kind, hue, size] of [["wood", "#2f5535", 1.7], ["food", "#b9504a", 2.5], ["stone", "#b6c4c0", 2.5], ["gold", "#ffdc55", 2.6]]) {
        u.fillStyle = hue, u.beginPath();
        for (const n of g.nodes) n.kind === kind && n.amount && (u.moveTo(n.x * r + size, n.z * r), u.arc(n.x * r, n.z * r, size, 0, Math.PI * 2));
        u.fill();
      }
    }
    if (now >= M.next) {
      M.next = now + 440;
      const u = M.base.getContext("2d"), bits = M.bits, vis = g.visible, old = g.explored;
      for (let i = 0; i < bits.length; i++) bits[i] = vis[i] ? 0 : old[i] ? 0x6a25190c : 0xda2a210e;
      M.fogInk.putImageData(M.image, 0, 0);
      u.setTransform(1, 0, 0, 1, 0, 0), u.imageSmoothingEnabled = true, u.imageSmoothingQuality = "low", u.drawImage(M.land, 0, 0);
      tmHeld(M, g), u.globalAlpha = 0.9, u.drawImage(M.held, 0, 0, wide, tall), u.globalAlpha = 1, u.drawImage(M.fog, 0, 0, wide, tall);
      u.setTransform(k, 0, 0, k, 0, 0), u.lineCap = u.lineJoin = "round";
      for (const [w, hue] of [[6.5, "#3a0f0899"], [3.6, "#ff6a35e0"], [1.4, "#ffe9b8"]]) {
        u.beginPath();
        for (const [ax, az, bx, bz] of M.front) u.moveTo(ax * r, az * r), u.lineTo(bx * r, bz * r);
        u.lineWidth = w, u.strokeStyle = hue, u.stroke();
      }
    }
    const n = M.top.getContext("2d");
    n.setTransform(1, 0, 0, 1, 0, 0), n.globalAlpha = 1, n.clearRect(0, 0, wide, tall), n.drawImage(M.base, 0, 0), n.setTransform(k, 0, 0, k, 0, 0);
    tmMiniTop(hud, g, n, r, now);
    M.frame = "", tmMiniView(hud);
  }
  // Realm colours at one texel per four tiles, and the lines where hostile land meets.
  function tmHeld(M, g) {
    const c = tfClaims(g), f = gwFront(g, 0), w = M.held.width, h = M.held.height, bits = M.heldBits;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const t = c.team[(i >> 1) + (j >> 1) * c.w], hue = t >= 0 && tmHue(t);
      bits[i + j * w] = hue ? 0x5c000000 | Math.round(hue[2] * 255) << 16 | Math.round(hue[1] * 255) << 8 | Math.round(hue[0] * 255) : 0;
    }
    M.heldInk.putImageData(M.heldImage, 0, 0);
    // Marching squares on (my side minus the strongest other side).
    const lines = M.front = [], n = f.w * f.h;
    for (let a = 0; a < f.power.length; a++) {
      const d = M.gap?.length === n ? M.gap : M.gap = new Float32Array(n), P = f.power, low = new Float32Array(n);
      for (let k = 0; k < n; k++) {
        let o = 0;
        for (let s = a + 1; s < P.length; s++) o = Math.max(o, P[s][k]);
        let third = 0;
        for (let s = 0; s < a; s++) third = Math.max(third, P[s][k]);
        d[k] = P[a][k] - o, low[k] = Math.min(P[a][k], o) - (third > Math.max(P[a][k], o) ? 9 : 0);
      }
      for (let j = 0; j + 1 < f.h; j++) for (let i = 0; i + 1 < f.w; i++) {
        const k = i + j * f.w, q = [k, k + 1, k + 1 + f.w, k + f.w];
        if (Math.max(low[q[0]], low[q[1]], low[q[2]], low[q[3]]) < 0.7) continue;
        const cut = [], put = (m, o, x0, z0, x1, z1) => { const s = d[m], e = d[o]; if (s < 0 !== e < 0) { const t = s / (s - e); cut.push(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t); } };
        const x = i * 8 + 4, z = j * 8 + 4;
        put(q[0], q[1], x, z, x + 8, z), put(q[1], q[2], x + 8, z, x + 8, z + 8), put(q[2], q[3], x + 8, z + 8, x, z + 8), put(q[3], q[0], x, z + 8, x, z);
        cut.length >= 4 && lines.push(cut);
      }
    }
  }
  function tmMiniTop(hud, e, n, r, now) {
    const app = hud.app, sel = new Set(app.selected), own = "#8cc2ff", far = Math.max(0.8, Math.min(1.25, 224 / roadW + 0.3));
    const intel = gwIntel(e, 0);
    n.globalAlpha = 0.55;
    for (const id in intel.b) {
      const b = intel.b[id], o = e.objects.get(Number(id)), l = Math.max(3, b.size * r);
      if (o && e.seen(o) || e.teams[b.team].out) continue;
      n.fillStyle = Ui[b.team], n.fillRect(b.x * r - l / 2, b.z * r - l / 2, l, l);
    }
    n.globalAlpha = 1, n.lineWidth = 1.2;
    for (const u of e.buildings) {
      if (!e.seen(u)) continue;
      const l = Math.max(Me[u.kind].line ? 1.5 : 3, u.size * r);
      n.fillStyle = Ui[u.team] || pu, n.fillRect(u.x * r - l / 2, u.z * r - l / 2, l, l);
      Me[u.kind].line || (n.strokeStyle = e.hostile(u.team, 0) ? "#681e21" : "#133246", n.strokeRect(u.x * r - l / 2, u.z * r - l / 2, l, l));
    }
    // Troops by role: villagers small, foot round, horse larger, engines square.
    const spots = new Map();
    for (const u of e.units) {
      if (!e.seen(u)) continue;
      const role = gwRole(u.kind), hue = sel.has(u.id) ? "#fff08c" : u.team === 0 ? own : Ui[u.team] || "#d9b36a", key = hue + (role === "worker" ? "w" : role === "siege" ? "s" : role === "horse" ? "h" : "f");
      spots.has(key) ? spots.get(key).push(u) : spots.set(key, [u]);
    }
    for (const pass of [0, 1]) for (const [key, list] of spots) {
      const kind = key.at(-1), s = { w: 1.35, f: 2.5, h: 2.9, s: 3 }[kind] * far + (pass ? 0 : 1);
      if (!pass && kind === "w") continue;
      n.fillStyle = pass ? key.slice(0, -1) : "#0b1418cc", n.beginPath();
      for (const u of list) kind === "s" ? n.rect(u.x * r - s, u.z * r - s, 2 * s, 2 * s) : (n.moveTo(u.x * r + s, u.z * r), n.arc(u.x * r, u.z * r, s, 0, Math.PI * 2));
      n.fill();
    }
    n.lineWidth = 1.6;
    for (const h of intel.h) {
      if (!tmGone(e, h)) continue;
      const s = Math.min(9, 3.2 + Math.sqrt(h.n)) * far;
      n.globalAlpha = Math.max(0.3, 1 - (e.time - h.at) / gwForget), n.strokeStyle = Ui[h.team], n.setLineDash([3, 2.4]), n.beginPath(), n.arc(h.x * r, h.z * r, s, 0, Math.PI * 2), n.stroke(), n.setLineDash([]);
    }
    n.globalAlpha = 1;
    for (const u of e.sites) {
      const l = u.x * r, h = u.z * r, p = u.kind === "keep", A = (p ? 10 : 7.8) * far;
      n.save(), n.translate(l, h), n.rotate(Math.PI / 4), n.lineWidth = 2.6, n.strokeStyle = u.contested ? "#ff8068" : u.owner >= 0 ? e.hostile(0, u.owner) ? "#ffa595" : "#a1ffe0" : "#ffdd95", n.fillStyle = u.owner >= 0 ? Ui[u.owner] : "#30261c";
      n.fillRect(-A, -A, 2 * A, 2 * A), n.strokeRect(-A, -A, 2 * A, 2 * A), n.fillStyle = "#fff1ce", p && n.fillRect(-3.4, -3.4, 6.8, 6.8), n.rotate(-Math.PI / 4);
      (u.progress || u.contested) && (n.beginPath(), n.arc(0, 0, A + 7, -Math.PI / 2, (u.contested ? 1 : u.progress) * 2 * Math.PI - Math.PI / 2), n.lineWidth = 4.2, n.strokeStyle = u.contested ? "#ff8964" : Ui[u.claimant], n.stroke()), n.restore();
    }
    if (e.camps) rdMini(e, n, r);
    e.me.fob && (n.save(), n.translate(e.me.fob.x * r, e.me.fob.z * r), n.fillStyle = "#ffdf7e", n.shadowColor = "#102320", n.shadowBlur = 4, n.fillRect(-1, -18, 3, 20), n.fillRect(1, -18, 13, 9), n.restore());
    if (e.me.cvFlags) cvFlagDraw(e, n, (p) => ({ x: p.x * r, y: p.z * r }), () => true, true);
    const a = app.troops, f = go(e, a), c = ad(e, a)?.point;
    if (f?.manual || c) {
      n.save(), n.strokeStyle = c ? "#89ffe1" : "#ffe29d", n.lineWidth = 2.6, n.setLineDash([5, 3]), n.beginPath();
      const u = Mi(a);
      n.moveTo(u.x * r, u.z * r);
      for (const l of c ? [c] : [f.point, ...f.queue.map((h) => h.point)]) n.lineTo(l.x * r, l.z * r), n.fillStyle = c ? "#92ffde" : "#ffdc76", n.fillRect(l.x * r - 4, l.z * r - 4, 8, 8);
      n.stroke(), n.restore();
    }
    const d = e.targetFor(), R = 12.5 * far;
    if (!e.trial) for (const u of e.teams) {
      if (u.out) continue;
      const l = u.home.x * r, h = u.home.z * r;
      n.beginPath(), n.arc(l, h, R, 0, Math.PI * 2), n.fillStyle = Ui[u.id], n.fill(), n.lineWidth = 5.5, n.strokeStyle = "#071827cd", n.stroke(), n.lineWidth = 2.8, n.strokeStyle = u.id === 0 ? "#fff2b0" : u.alliance === 0 ? "#69ffdf" : "#ff9080", n.stroke();
      n.textAlign = "center", n.textBaseline = "middle", n.font = "800 " + 17 * far + "px Inter", n.lineWidth = 3, n.strokeStyle = "#111c2aba", n.strokeText(u.id + 1, l, h + 0.8), n.fillStyle = "#fff7de", n.fillText(u.id + 1, l, h + 0.8);
      u === d && e.winner === null && (n.beginPath(), n.arc(l, h, R + 6.5, 0, Math.PI * 2), n.lineWidth = 2.5, n.strokeStyle = "#ffa283", n.stroke());
    }
    gwRun("minimap", hud, n, r, now);
  }
  // The last touch: the frame of the view and the pings. Cheap enough for every frame.
  function tmMiniView(hud) {
    const M = hud.tmMini, v = hud.view, g = hud.g;
    if (!M || M.game !== g || hud.app.hide) return;
    const w = v.view, now = performance.now(), ping = g.attackPing, live = ping || g.tmPings?.length, frame = [w.x, w.z, w.span, w.angle, w.pitch, v.width, v.height].join();
    if (M.frame === frame && !live && !M.live) return;
    M.frame = frame, M.live = live;
    const n = Bt("minimap").getContext("2d"), r = 360 / roadW, k = M.w / 360;
    n.setTransform(1, 0, 0, 1, 0, 0), n.globalAlpha = 1, n.drawImage(M.top, 0, 0), n.setTransform(k, 0, 0, k, 0, 0), n.lineJoin = "round", n.beginPath();
    for (const [x, y] of [[0, 0], [v.width, 0], [v.width, v.height], [0, v.height]]) { const h = v.at(x, y); n.lineTo(h.x * r, h.z * r); }
    n.closePath(), n.strokeStyle = "#081421a0", n.lineWidth = 4.6, n.stroke(), n.strokeStyle = "#fffbdd", n.lineWidth = 2.2, n.stroke(), n.fillStyle = "#f8edca10", n.fill();
    const ring = (x, z, hue, age, life) => {
      const c = hue.map((q) => Math.round(q * 255)).join();
      n.globalAlpha = Math.min(1, life - age);
      for (const s of [4, 5 + 24 * (age * 0.9 % 1)]) n.beginPath(), n.arc(x * r, z * r, s, 0, 2 * Math.PI), n.lineWidth = 6, n.strokeStyle = "#0c1116b0", n.stroke(), n.lineWidth = 3, n.strokeStyle = "rgb(" + c + ")", n.stroke();
      n.globalAlpha = 1;
    };
    if (ping) {
      const age = (now - ping.at) / 1000;
      if (age >= 6) delete g.attackPing;
      else {
        ring(ping.x, ping.z, tmPingHue.danger, age, 6);
        n.fillStyle = "#ce1325", n.beginPath(), n.arc(ping.x * r, ping.z * r, 8, 0, 2 * Math.PI), n.fill(), n.fillStyle = "#fff", n.fillRect(ping.x * r - 1.7, ping.z * r - 6, 3.4, 7), n.fillRect(ping.x * r - 1.7, ping.z * r + 2.4, 3.4, 3.4);
      }
    }
    for (const q of g.tmPings || []) { const age = (now - q.at) / 1000; age < 5 && ring(q.x, q.z, tmPingHue[q.type] || tmPingHue.news, age, 5); }
  }

  // ----- 8. Input that is not in 09-main.js: pinch, edge, marks -----
  function tmListen(app) {
    const v = app.view, canvas = v.canvas, touch = new Map();
    let pinch = null;
    window.addEventListener("pointermove", (e) => { app.tmMouse = { x: e.clientX, y: e.clientY, free: e.pointerType === "mouse" && (e.target === canvas || e.target === document.documentElement || e.target === document.body) }; }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { app.tmMouse && innerWidth !== screen.width && (app.tmMouse.free = false); });
    // A pinch on a touchpad arrives as a wheel with Ctrl. Over the panels it must not scale the page.
    window.addEventListener("wheel", (e) => { e.ctrlKey && e.preventDefault(); }, { passive: false });
    Bt("minimap").addEventListener("wheel", (e) => {
      e.preventDefault();
      const d = e.currentTarget.getBoundingClientRect(), p = { x: (e.clientX - d.x) / d.width * roadW, z: (e.clientY - d.y) / d.height * app.game.height }, c = tmCam(v);
      tmDive(v, p, c.span * Math.exp(Ie(e.deltaY * 11e-4, -0.25, 0.25) * 2));
    }, { passive: false });
    const mid = () => { const [a, b] = [...touch.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      touch.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touch.size === 2) app.drag = app.box = null, pinch = mid(), e.stopImmediatePropagation();
    }, { capture: true });
    canvas.addEventListener("pointermove", (e) => {
      if (!touch.has(e.pointerId)) return;
      touch.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!pinch || touch.size < 2) return;
      e.stopImmediatePropagation();
      const m = mid(), c = tmCam(v);
      tmPan(v, pinch.x - m.x, pinch.y - m.y);
      const p = v.at(m.x, m.y);
      v.view.span = c.span = Ie(c.span * pinch.d / m.d, tmClosest, tmLimit(v)), tmPose(v);
      const q = v.at(m.x, m.y);
      v.view.x += p.x - q.x, v.view.z += p.z - q.z, tmApply(v), pinch = m;
    }, { capture: true });
    for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, (e) => {
      if (!touch.delete(e.pointerId) || !pinch) return;
      e.stopImmediatePropagation(), app.drag = app.box = null, touch.size || (pinch = null);
    }, { capture: true });
    window.addEventListener("keydown", (e) => {
      app.tmShift = e.shiftKey;
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || app.hud.modal || e.target.matches?.("input,select,textarea")) return;
      if (e.code === "Backspace") e.preventDefault(), tmToggle(v);
      else if (/^F[234]$/.test(e.code)) e.preventDefault(), tmMarks(app, e.code, e.shiftKey);
    }), window.addEventListener("keyup", (e) => { app.tmShift = e.shiftKey; });
  }
  // F2 to F4: go to a mark, with Shift: set it. Kept with the match for as long as it is open.
  function tmMarks(app, code, shift) {
    const v = app.view, n = Number(code.slice(1)), marks = app.game.tmMarks ??= {}, w = v.view;
    if (shift) marks[n] = { x: w.x, z: w.z, span: w.span }, app.hud.notice("View " + (n - 1) + " marked. F" + n + " returns here.", "MapPin");
    else if (marks[n]) tmDive(v, marks[n], marks[n].span);
    else app.hud.notice("Shift + F" + n + " marks this view.", "MapPin");
  }
  // Two switches for the menu page.
  function tmSettings() {
    const row = (key, name, about) => `<label class="between" title="${about}">${De(key === "edge" ? "Move" : "Compass", 17)}<span class="flex">${name}</span><input type="checkbox" class="tmSwitch" data-tm="${key}" ${tmPrefs[key] ? "checked" : ""}></label>`;
    return row("edge", "Scroll at the screen edge", "Move the view by pushing the pointer against the edge of the screen") + row("turn", "Straighten the map far out", "Turn the map upright as you zoom out");
  }

  gwOn("theatre", {
    install(app) {
      const saved = j0("theatre");
      saved && Object.assign(tmPrefs, { edge: saved.edge === true, turn: saved.turn !== false });
      const style = document.createElement("style");
      style.textContent = ".tmSwitch{appearance:none;width:34px;height:19px;border-radius:10px;background:#26343a;border:1px solid #6f7f7a;position:relative;cursor:pointer;transition:background .14s;flex:none}.tmSwitch::after{content:'';position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#dfe7e0;transition:left .14s}.tmSwitch:checked{background:#2f8f6c;border-color:#7fd9b2}.tmSwitch:checked::after{left:17px}.tmSwitch:focus-visible{outline:2px solid var(--gold);outline-offset:2px}";
      document.head.append(style);
      Bt("modal").addEventListener("change", (e) => {
        const key = e.target.dataset?.tm;
        if (!key) return;
        tmPrefs[key] = e.target.checked, Tb("theatre", tmPrefs), key === "turn" && (tmPose(app.view), tmApply(app.view));
      });
      window.addEventListener("resize", () => { app.hud.tmWide = 0; });
      tmListen(app);
    },
    loaded(app) {
      app.hud.tmMini = null, app.hud.tmWide = 0, app.tmAt = 0;
      const c = app.view.tm;
      c && (c.close = c.goal = c.dive = c.anchor = null, c.vx = c.vz = c.va = 0);
      tmAdopt(app.view), tmMark(app.view);
    },
    frame(app) { tmMiniView(app.hud); },
    after(v, app, time, dt) { tmRender(v, tmCompose(v, app, dt)); },
    underlay(v, app, ctx) { v.tmSeats = null, v.tmLayer?.light?.icon > 0 && tmNames(v, v.tmLayer, ctx, 1 / 60); },
    overlay(v, app, ctx) { v.tmLayer && app.selected && tmCard(v, app, v.tmLayer, ctx); },
    order: tmOrder,
    // Rings on the map and the minimap: gold for a town won, amber for a town lost, stormed or urgent word, green for other word.
    // An ordinary attack already has its red ring (g.attackPing).
    news(app, e) {
      if (e.x == null || !e.text || e.team !== 0) return;
      const g = app.game, p = g.attackPing;
      e.name === "word" ? tmPing(g, e.x, e.z, e.alert ? "alert" : "news") : e.name === "alarm" && !(p && p.x === e.x && p.z === e.z) && tmPing(g, e.x, e.z, "alert");
    },
    captured(g, site, to, from) {
      g.friendly(0, to) || to === 0 ? tmPing(g, site.x, site.z, to === 0 ? "gain" : "news") : from >= 0 && (from === 0 || g.friendly(0, from)) && tmPing(g, site.x, site.z, "alert");
    },
    pack() { },
  });
