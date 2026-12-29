  // ===== Eras: what the war has left of a village =====
  // Walls stand on bone 0, in cm, ground at 0. A wall is laid course by course: what lies above its broken top or inside a hole is not there, and every raw edge shows the brick.
  // The plaster itself (cracks, damp, bullet marks, bricks where it has fallen) is made for each pixel: material "wall", its colour value is the plaster, its dye value how much brick shows.
  // o: long, thick, top(x) height, holes [[x0, x1, y0, y1], ...], hex; at: where a point x along, y up, z through the wall comes to lie
  // Laid in bricks of 25 by 8.2 cm with their joints, every second course half a brick over, as the paint draws them (04zp-cloth.js, kM==31): so it breaks along the joints, whole bricks or halves
  function rfWallOf(p, { long, thick = 22, top, holes = [], hex = 0xeedbb4, seed = 1, high = 330 }, at) {
    const far = p.far ? 3 : 1, dx = 12.5 * far, dy = 8.2 * far, nx = Math.max(2, Math.round(long / dx)), ny = Math.ceil(high / dy), R = knRand(seed * 97 + 5), J = Array.from({ length: (nx + 3) * (ny + 1) }, () => R() - 0.5), wide = long / nx / dx;
    const solid = (i, j) => { if (i < 0 || i >= nx || j < 0 || j >= ny) return false; const m = far > 1 ? 0 : (i + j % 2) & 1, x = (i - m + (far > 1 ? 0.5 : 1)) * dx, y = (j + 0.5) * dy + 9 * J[j * (nx + 3) + i - m + 1]; return y < top(knClamp(x, 0, long)) && !holes.some(([a, b, e, f]) => (i + 0.5) * dx > a && (i + 0.5) * dx < b && (j + 0.5) * dy > e && (j + 0.5) * dy < f); };
    // How near a corner lies to a broken edge, in cells: there the plaster has come off
    const S = Uint8Array.from({ length: nx * ny }, (_, k) => solid(k % nx, Math.floor(k / nx)) ? 1 : 0);
    { const held = [], seen = new Uint8Array(nx * ny); for (let i = 0; i < nx; i++) S[i] && (seen[i] = 1, held.push(i)); for (const k of held) { const i = k % nx, j = (k - i) / nx; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) { const q = b * nx + a; a >= 0 && a < nx && b >= 0 && b < ny && S[q] && !seen[q] && (seen[q] = 1, held.push(q)); } } S.set(seen); } // (no brick hangs in the air: what is not joined to the ground has fallen)
    const is = (i, j) => i >= 0 && i < nx && j >= 0 && j < ny && S[j * nx + i] === 1, gone = (i, j) => i >= 0 && i < nx && j >= 0 && !is(i, j), bare = new Float32Array((nx + 1) * (ny + 1)), reach = far > 1 ? 1 : 3;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { let d = 9; for (let b = -reach - 1; b <= reach; b++) for (let a = -reach - 1; a <= reach; a++) if (gone(i + a, j + b)) d = Math.min(d, Math.hypot(Math.max(0, a < 0 ? -1 - a : a), Math.max(0, b < 0 ? -1 - b : b) * 0.7)); bare[j * (nx + 1) + i] = d > 8 ? 0 : Math.max(0, 1 - d * 0.24 * far); }
    const spot = (i, j, side) => at(i * dx * wide, j * dy, side * (thick / 2 - 1.1 * knSmooth(0.45, 0.65, bare[j * (nx + 1) + i])));
    p.on(0).use("wall", hex);
    for (const side of [1, -1]) { p.group++; const id = new Map(), v = (i, j) => { const k = j * (nx + 1) + i; if (!id.has(k)) id.set(k, p.vert(...spot(i, j, side), i * dx + (side < 0 ? 700 : 0) + seed * 225, j * dy, 1)), p.C[p.C.length - 1] = bare[k]; return id.get(k); };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (is(i, j)) { const a = v(i, j), b = v(i + 1, j), d = v(i + 1, j + 1), e = v(i, j + 1); side > 0 ? p.I.push(a, b, d, a, d, e) : p.I.push(a, d, b, a, e, d); } }
    // The raw edges between both faces: beds and heads of bricks
    const edge = (i0, j0, i1, j1) => { p.group++; const a = spot(i0, j0, 1), b = spot(i1, j1, 1), d = spot(i1, j1, -1), e = spot(i0, j0, -1), k = p.P.length / 3, flat = j0 === j1; [[a, 0], [b, 1], [d, 2], [e, 3]].forEach(([q, n]) => { const u = n === 1 || n === 2, z = n > 1; flat ? p.vert(...q, (z ? thick : 0) + 50 * (i0 + j0), 8.2 * 40 + 1.2 + (u ? 5.6 : 0) + 8.2 * (i0 & 1), 0.86) : p.vert(...q, (z ? thick : 0) + (j0 & 1) * 12.5, (u ? j1 : j0) * dy, 0.80); p.C[p.C.length - 1] = 1; }); p.I.push(k, k + 2, k + 1, k, k + 3, k + 2); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (!is(i, j)) continue; is(i, j + 1) || edge(i, j + 1, i + 1, j + 1); j && !is(i, j - 1) && edge(i + 1, j, i, j); is(i + 1, j) || edge(i + 1, j + 1, i + 1, j); is(i - 1, j) || edge(i, j, i, j + 1); }
  }
  // Rubble: whole bricks and halves, lumps that still hold together by their mortar, slabs of plaster, and between them grit in many sizes. n pieces in a heap w by d, h high
  // (Its lumps had the stuff of the walls, which on so small a thing shows as a pattern of squares: a judge took it for camouflage cloth)
  function rfHeap(p, x, z, w, d, h, n, seed, hex = 0xeedbb4) {
    const near = !p.far, R = knRand(seed * 53 + 3), rim = (a) => 1 + 0.20 * Math.sin(a * 3 + seed) + 0.11 * Math.sin(a * 7 + seed * 2) + 0.06 * Math.sin(a * 13 + seed * 5), up = (a, r) => h * 0.60 * Math.pow(Math.max(0, 1 - r), 1.15) * (0.85 + 0.25 * Math.sin(a * 2 + r * 5 + seed)) + (near ? 1.5 * Math.sin(a * 9 + r * 11 + seed) * Math.sin(r * 23 + a * 3) * Math.min(1, (1 - r) * 4) * Math.min(1, r * 3) : 0), at = (a, r) => [x + Math.cos(a) * w / 2 * r * rim(a), z + Math.sin(a) * d / 2 * r * rim(a)];
    const from = p.P.length / 3; p.on(0).use("wool", 0x8f7f63), p.grid(near ? 44 : 10, near ? 12 : 3, (s, t, o) => { const a = s * knTau, r = 1 - t, q = at(a, r); o.x = q[0], o.z = q[1], o.y = -1.2 + up(a, r), o.shade = 0.86 + 0.2 * Math.sin(a * 5 + t * 9) * Math.sin(t * 17 + a); }, { flip: true });
    near && rsPaint(p, from, (u, v, k) => { const q = Math.sin(u * 0.21 + k * 0.13) + Math.sin(k * 0.27 - u * 0.09); return q > 0.7 ? [0.5, 0x9a5f45, 1] : q < -0.9 ? [0.45, 0xb9ab8e, 1] : null; });
    const reds = [0x9c5f42, 0x8a5238, 0xa87350, 0x7a4a36, 0xa5664a, 0x5f4a40], pale = [0xc3b596, 0xb2a486, 0xd0c3a5], tone = (L) => rsShadeOf(L[R() * L.length | 0], 0.86 + 0.24 * R()), m = near ? n : Math.ceil(n / 4);
    // lay: at a, r, sunk into the heap by its own half; flat at the foot of it, steep on its back
    const lay = (tall, fn) => { const a = R() * knTau, r = Math.sqrt(R()) * 1.06, q = at(a, r), e = 0.22 + 0.55 * Math.max(0, 1 - r); p.at(q[0], Math.max(0, up(a, Math.min(1, r))) + tall * 0.26, q[1], (R() * 2 - 1) * e, R() * 6.3, (R() * 2 - 1) * e, fn); };
    const brick = (l) => { p.use("wool", tone(reds)), p.box(0, 0, 0, l, 6.6, 10.5); if (near && R() < 0.4) p.use("wool", tone(pale)), p.box((R() - 0.5) * l * 0.3, 3.5, 0, l * (0.35 + 0.5 * R()), 0.9, 9 * (0.6 + 0.4 * R())); };
    for (let i = 0; i < m; i++) { const k = R();
      if (k < 0.46) lay(6.6, () => brick(22)); else if (k < 0.70) lay(6.6, () => brick(8 + 5 * R()));
      else if (k < 0.84) { const c = 2 + (R() * 2 | 0), g = R(); lay(6.6 * c, () => { p.use("wool", tone(pale)), p.box(0, 0, 0, 25, 7.6 * c - 2.4, 9.6); for (let j = 0; j < c; j++) for (const e of [-1, 1]) (j === c - 1 && e > 0 && g < 0.6) || (p.use("wool", tone(reds)), p.box(e * (j % 2 ? 11.6 : 8.4) + (j % 2 ? 0 : 3), (j - (c - 1) / 2) * 7.7, 0, j % 2 ? 21 : 15, 6.5, 10.6)); }); }
      else lay(2.6, () => { p.use("wool", rsShadeOf(hex, 0.74 + 0.16 * R())), p.box(0, 0, 0, 12 + 18 * R(), 2.6, 9 + 12 * R()); }); }
    if (near) for (let i = 0; i < n * 2.2; i++) { const b = 1.4 + 3.6 * R() ** 2; lay(b, () => { p.use("wool", R() < 0.6 ? tone(reds) : tone(pale)), p.box(0, 0, 0, b * (1 + 0.8 * R()), b * 0.8, b * (0.8 + 0.5 * R())); }); }
  }
  var rfRag_ = (seed, base, amp) => { const R = knRand(seed * 31 + 9), P = Array.from({ length: 40 }, () => R()); return (x) => { const u = x / 46, i = Math.floor(u), f = u - i, a = P[i % 40], b = P[(i + 1) % 40]; return base + amp * ((a + (b - a) * f * f * (3 - 2 * f)) * 2 - 1) + 14 * (P[(i * 7 + 3) % 40] - 0.5); }; };
  // ----- A house whose roof has come down: two walls stand high, the others low; tiled floor, a door, windows, beams that slant -----
  function rfHouse(p) {
    const near = !p.far, L = 620, D = 500, hex = 0xf2dfb8, back = rfRag_(3, 262, 34), left = (x) => knMix(258, 120, knSmooth(180, D, x)) + 26 * Math.sin(x * 0.045), front = (x) => knMix(188, 66, knSmooth(120, 420, x)) + 22 * Math.sin(x * 0.05 + 1), right = rfRag_(5, 70, 40);
    p.on(0).use("wool", 0x8f7d60), p.box(0, 1.5, 0, L - 10, 5, D - 10); // floor: earth, on it tiles, many gone
    const R = knRand(77); for (let i = 0; i < (near ? 15 : 6); i++) for (let j = 0; j < (near ? 12 : 5); j++) { if (R() < 0.34) continue; const s = near ? 40 : 100; p.use("bone", [0xb9ac90, 0xa79a80, 0x9b6d52][R() * 3 | 0]), p.at(-L / 2 + 28 + i * s, 4.6 + R() * 0.8, -D / 2 + 26 + j * s, R() * 0.05, 0, R() * 0.05, () => p.box(0, 0, 0, s - 1.6, 2, s - 1.6)); }
    rfWallOf(p, { long: L, top: back, holes: [[120, 214, 96, 206], [400, 494, 96, 206]], hex, seed: 1 }, (x, y, z) => [-L / 2 + x, y, -D / 2 - z]);
    rfWallOf(p, { long: D, top: left, holes: [[190, 276, 96, 200]], hex, seed: 2 }, (x, y, z) => [-L / 2 + z, y, -D / 2 + x]);
    rfWallOf(p, { long: L, top: front, holes: [[60, 150, 98, 204], [262, 358, 0, 400]], hex, seed: 3 }, (x, y, z) => [-L / 2 + x, y, D / 2 - z]);
    rfWallOf(p, { long: D, top: right, holes: [[210, 330, 0, 400]], hex, seed: 4 }, (x, y, z) => [L / 2 + z, y, -D / 2 + x]);
    // Frames, the beams of the roof, a sheet of iron
    p.use("wood", 0x5f4a34); for (const x of [-L / 2 + 167, -L / 2 + 447]) p.box(x, 95, -D / 2, 104, 5, 26), p.box(x, 207, -D / 2, 112, 8, 24), near && p.box(x + 20, 150, -D / 2, 4, 110, 5); for (const [a, b] of [[[-250, 262, -232], [-190, 8, 60]], [[-120, 258, -238], [-60, 6, 20]], [[70, 262, -240], [40, 10, -20]], [[190, 250, -240], [230, 6, 40]], [[-296, 236, -90], [-60, 12, -60]]]) p.tube([a, rfMix(a, b, 0.5).map((v, i) => v + (i === 1 ? -6 : 0)), b], [[8, 9]], { seg: 5, up: [0, 1, 0] });
    p.use("steel", 0x8a7a68), p.at(-150, 74, -110, 0.62, 0.3, 0.1, () => p.grid(near ? 26 : 6, 2, (s, t, o) => { o.x = (s - 0.5) * 150, o.z = (t - 0.5) * 190, o.y = 4 * Math.sin(s * 60) + 10 * Math.sin(t * 3 + s * 2); }, { thick: 0.6, flip: true }));
    rfHeap(p, 130, 40, 250, 190, 62, 90, 1, hex), rfHeap(p, 250, 250, 190, 150, 44, 60, 2, hex), rfHeap(p, -210, 180, 140, 120, 34, 34, 3, hex), rfHeap(p, 330, -80, 150, 210, 40, 50, 4, hex);
  }
  // A garden wall, waist high, breached
  function rfYard(p) { const top = (x) => 104 + 14 * Math.sin(x * 0.03) - 96 * Math.exp(-(((x - 310) / 52) ** 2)) - 60 * knSmooth(470, 540, x); rfWallOf(p, { long: 540, thick: 20, top, hex: 0xe9d6ae, seed: 6 }, (x, y, z) => [-270 + x, y, z]), rfHeap(p, 44, 26, 150, 90, 26, 44, 5, 0xe9d6ae), rfHeap(p, 244, 0, 90, 80, 20, 18, 6, 0xe9d6ae); }
  function rfRubble(p) { rfHeap(p, 0, 0, 210, 160, 46, 80, 9); }
  // Bare earth in a strip or a patch that frays out at its edge. at(s, t) gives x, z; keep(s, t) how much of it is left (0 to 1), high how far up
  function rfEarthed(p, hex, nu, nv, at, keep, high = () => 0.8, shade = () => 1) {
    p.on(0).use("soil", hex); const from = p.P.length / 3; p.grid(nu, nv, (s, t, o) => { const q = at(s, t); o.x = q[0], o.z = q[1], o.y = high(s, t), o.shade = shade(s, t); }, { flip: true });
    for (let v = from, n = p.P.length / 3, k = 0; v < n; v++, k++) { const u = keep((k % (nu + 1)) / nu, Math.floor(k / (nu + 1)) / nv); p.C[v * 4 + 3] = u > 1 ? 1 : knClamp(u, 0, 0.96); } // (more than 1: solid, nothing shows through)
  }
  // The kit draws every man and thing 0.024 above the land, 3.7 cm: nobody sees it from the high camera of the game. Near, all soles hang in the air and every shadow
  // begins beside its foot. For near scenes the land comes up to the soles.
  var rfCuts = { value: new Float32Array(16 * 8) }; // and straight cuts: middle x and z, cosine and sine of its way, half its length and breadth
  var rfHoles = { value: Array.from({ length: 16 }, () => new ie(0, 0, 0)) }; // holes in the land: x, z, radius in tiles
  // What lies on the ground of each land: how many pebbles, how much crust with cracks, how strong the relief, how much of the grass texture goes
  var rfGrains = { oasis: [0.42, 0.55, 0.62, 1], caldera: [0.55, 0.35, 0.62, 0.9], fjord: [0.05, 0.0, 0.35, 0.55], "": [0.10, 0.0, 0.40, 0.8] }, rfGrain = { value: [0, 0, 0, 0] };
  // The colour bare earth has there (linear), how far it takes the place of the soft clouds of the land, and how many clods as big as a fist lie on it
  var rfLoams = { caldera: [0.40, 0.295, 0.185, 0.80, 0.75], oasis: [0.52, 0.375, 0.232, 0.55, 0.10], "": [0.27, 0.195, 0.122, 0.92, 0.20] }, rfLoam = { value: [0, 0, 0, 0] }, rfClods = { value: 0 }, rfDunes = { value: 0 }, rfMeadow = { value: 0 };
  // Height in cm at q (cm); tone: how much lighter or darker than the soil it is
  var rfGritCode = `
    vec4 rfHash(vec2 p){vec4 a=fract(p.xyxy*vec4(.1031,.1030,.0973,.1099));a+=dot(a,a.wzxy+33.33);return fract((a.xxyz+a.yzzw)*a.zywx);}
    float rfSoft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rfHash(i).x,rfHash(i+vec2(1.,0.)).x,f.x),mix(rfHash(i+vec2(0.,1.)).x,rfHash(i+1.).x,f.x),f.y);}
    // One stone at most to a cell of w cm, wholly inside it
    float rfStone(vec2 q,float w,float r0,float r1,float share,inout float tone){vec2 i=floor(q/w);vec4 h=rfHash(i),k=rfHash(i+71.3);float thick=rfSoft(i*w/46.)*1.5+.25;if(h.z>share*thick)return 0.;float r=mix(r0,r1,k.x*k.x);vec2 d=q-(i+.5)*w-(h.xy-.5)*(w-2.2*r);float a=k.y*6.28;d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;d.y*=1.15+.5*k.z;d+=.16*r*sin(d.yx*3.1/r+k.w*9.);float l=length(d)/r;if(l>1.)return 0.;tone=(k.w-.55)*.55;return r*.62*sqrt(1.-l*l);}
    // Short grass from above: blades that lean this way and that, four to a cell of w cm. x how high the topmost one here is, y a number of its own
    vec2 rfBlades(vec2 q,float w){vec2 i=floor(q/w),best=vec2(0.);for(int b=-1;b<2;b++)for(int a=-1;a<2;a++)for(int n=0;n<2;n++){vec2 g=i+vec2(a,b);vec4 h=rfHash(g+float(n)*37.7),k=rfHash(g+float(n)*19.1+5.5);vec2 p=(g+h.xy)*w;float t=h.z*6.28+1.6*rfSoft(g*w/60.),l=w*(.55+.75*h.w);vec2 d=vec2(cos(t),sin(t));vec2 v=q-p;float s=clamp(dot(v,d)/l,0.,1.),r=w*.085*(1.15-s)*(.8+.7*k.x),c=length(v-d*s*l);float on=smoothstep(r*1.5,r*.6,c)*(.35+.65*s)*(.6+.4*k.y);if(on>best.x)best=vec2(on,k.z);}return best;}
    float rfGritAt(vec2 q,float px,out float tone){
      tone=0.;float h=0.,big=1.-smoothstep(1.2,2.6,px),small_=1.-smoothstep(.45,1.1,px),grain=1.-smoothstep(.22,.6,px);
      h+=(rfSoft(q/17.)*.9+rfSoft(q/6.1)*.42)*(1.-smoothstep(1.5,5.,px));
      if(grain>0.){float n=rfSoft(q*1.7)+.6*rfSoft(q*3.9);h+=.16*n*grain;tone+=(n-.8)*.17*grain;}
      if(rfGrain.y>0.&&small_>0.){ // crust: plates a hand wide, their edges open
        vec2 w=q/13.+.12*vec2(rfSoft(q/4.),rfSoft(q/4.+9.)),g=floor(w);float f1=9.,f2=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=g+vec2(i,j);float d=length(o+rfHash(o).xy-w);if(d<f1)f2=f1,f1=d;else f2=min(f2,d);}
        float here=smoothstep(.56,.74,rfSoft(q/88.+3.))*rfGrain.y,gap=smoothstep(.085,.02,f2-f1)*here*small_;h-=.5*gap;tone-=.42*gap;}
      if(rfDunes>0.){ // desert is not one stuff: here gravel lies close, there wind has laid the sand in ripples, between them it is trodden hard
        float bed=rfSoft(q/170.+2.7)+.45*rfSoft(q/61.+8.1)-.22,g=smoothstep(.62,.80,bed),r=smoothstep(.44,.26,bed);
        if(g>0.){float t1=0.,c=rfStone(q+17.3,6.6,.8,2.5,3.2*g,t1)*big;if(c>.02)h+=c,tone+=t1*.8-.05;t1=0.;c=rfStone(q+52.9,3.1,.35,1.1,3.2*g,t1)*small_;if(c>.02)h+=c,tone+=t1*.7;tone-=.10*g;}
        if(r>0.){float w=dot(q,vec2(.83,.56))/8.6+1.9*rfSoft(q/34.)+.7*rfSoft(q/12.),s=fract(w);h+=r*rfDunes*1.05*(s<.68?s/.68:(1.-s)/.32)*(1.-smoothstep(1.6,3.6,px))*(.45+.8*rfSoft(q/47.+4.));tone+=.05*r;}}
      if(rfClods>0.){float t0=0.,c=rfStone(q+31.7,27.,2.2,7.5,rfClods*.55,t0)*(1.-smoothstep(3.,6.,px));if(c>.02){h+=c*(.75+.45*rfSoft(q*.9));tone+=t0*.5-.05;}c=rfStone(q+3.1,13.,1.2,3.6,rfClods*.8,t0)*big;if(c>.02)h+=c*(.8+.4*rfSoft(q*1.7)),tone+=t0*.4;}
      float t=0.,s=rfStone(q,11.,.9,3.1,rfGrain.x*.42,t);if(s*big>.02)h+=s*big,tone+=t*big;
      t=0.;s=rfStone(q+5.3,4.1,.35,1.15,rfGrain.x*.8,t);if(s*small_>.02)h+=s*small_,tone+=t*small_;
      // From far the grains are gone and the land was one even sheet: there it is worn, damp and trodden in wide patches, with stones as big as a head
      float far=smoothstep(1.1,2.6,px);if(far>0.){float a=rfSoft(q/430.+1.3)*.58+rfSoft(q/140.+4.)*.42,b=rfSoft(q/37.+9.),c=rfSoft(q/11.+2.);tone-=far*.42*smoothstep(.42,.72,a+.34*(b-.5)+.16*(c-.5));tone+=far*(.20*(b-.5)+.24*(c-.5));t=0.;s=rfStone(q+77.,58.,3.5,12.,.42*smoothstep(.35,.65,a),t);if(s>.02)h+=s*far,tone+=t*.9*far;}
      return h;
    }
`;
  function rfGrounded(view) {
    rfGrain.value = rfGrains[rfLand] || rfGrains[""]; { const q = rfLoams[rfLand] || [0, 0, 0, 0, 0]; rfLoam.value = q.slice(0, 4), rfClods.value = q[4], rfDunes.value = rfLand === "oasis" ? 1 : 0, rfMeadow.value = rfLand ? 0 : 1; }
    const g = view.land.ground, m = g.material; rfNearNow.value = 1, g.position.y = 0.0222, g.updateMatrixWorld(true); for (const h of rfHoles.value) h.set(0, 0, 0); rfCuts.value.fill(0), rfTracksAt.value = [0, 0, 1, 0];
    if (m.rfHoles) return; m.rfHoles = true; m.polygonOffset = true, m.polygonOffsetFactor = 1.5, m.polygonOffsetUnits = 60; /* what lies flat on it wins, millimetres above: from a high camera the two took turns in blocks */ const first = m.onBeforeCompile, key = m.customProgramCacheKey;
    m.onBeforeCompile = function (s, r) {
      first.call(this, s, r), s.uniforms.rfHoles = rfHoles, s.uniforms.rfCuts = rfCuts, s.uniforms.rfGrain = rfGrain, s.uniforms.rfLoam = rfLoam, s.uniforms.rfClods = rfClods, s.uniforms.rfDunes = rfDunes, s.uniforms.rfMeadow = rfMeadow, s.uniforms.rfTracks = rfTracks, s.uniforms.rfTracksAt = rfTracksAt, s.uniforms.rfTracksNow = rfTracksNow; const at = "diffuseColor.rgb=max(soil,vec3(0.));"; if (s.fragmentShader.split(at).length !== 2) throw Error("rfGrounded: the paint of the land has changed");
      s.fragmentShader = "uniform vec3 rfHoles[16];uniform vec4 rfCuts[32];uniform vec4 rfGrain,rfTracksAt;uniform sampler2D rfTracks;uniform float rfTracksNow,rfClods,rfDunes,rfMeadow;uniform vec4 rfLoam;\n" + s.fragmentShader.replace("void main() {", rfGritCode + rfTrackCode + "void main() {\nfor(int i=0;i<16;i++)if(distance(mapXZ,rfHoles[i].xy)<rfHoles[i].z)discard;\nfor(int i=0;i<16;i++){vec4 a=rfCuts[i*2],b=rfCuts[i*2+1];if(b.x<=0.)break;vec2 v=mapXZ-a.xy;if(abs(v.x*a.z+v.y*a.w)<b.x&&abs(v.y*a.z-v.x*a.w)<b.y)discard;}").replace(at, `
            { // Near, bare ground is grit: the soft grass texture of the high camera steps back, grains, pebbles and a crust with cracks take its place (cm of the land)
              vec2 q=mapXZ/.00655;float px=max(length(dFdx(q)),length(dFdy(q))),dry;
              if(rfMeadow>0.){ // the painted meadow was felt: near, it is short grass, green and straw, thin in places, bare in some
                float thin=rfSoft(q/150.+1.7)*.62+rfSoft(q/47.+3.1)*.38,bare=smoothstep(.33,.22,thin+.10*(rfSoft(q/9.)-.5)),far_=smoothstep(1.6,4.,px),clump=rfSoft(q/23.+6.);vec4 tr=rfTrackAt(q);bare=max(bare,clamp(-tr.x*.30-.25,0.,.9));
                vec2 a_=rfBlades(q,9.),b_=rfBlades(q+4.7,5.6);if(b_.x>a_.x)a_=b_;float hi=mix(mix(.40+.30*(rfSoft(q/3.3)-.5),a_.x,.28),.42,far_),straw=clamp(rfSoft(q/95.+7.)*.9-.12+.55*(a_.y-.5)*(1.-far_)+.25*(clump-.5),0.,1.);
                vec3 grass=mix(vec3(.118,.150,.044),vec3(.34,.285,.140),straw)*(.55+1.30*hi)*(.80+.40*clump),earth=vec3(.27,.195,.122)*(.75+.5*rfSoft(q/6.));
                soil=mix(soil,mix(grass,earth,bare*(1.-.55*step(.5,a_.x))),rfMeadow*sod);slope*=.35;sod*=1.-bare*.9;
              }
              dry=(1.-.85*sod)*rfGrain.w;
              vec3 loam=mix(diffuseColor.rgb,rfLoam.rgb*(.72+.62*rfSoft(q/210.)*.7+.36*rfSoft(q/37.+5.)),rfLoam.a);soil=mix(soil,loam*(1.+.16*(broad.b-.5)+.12*(coarse.a-.5)),.75*dry);slope*=1.-.72*dry;
              vec3 sun=vec3(.5,.8,.2);
              #if NUM_DIR_LIGHTS > 0
                sun=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
              #endif
              vec2 fall_=sun.xz/max(.25,sun.y);float tone,c0=rfGritAt(q,px,tone),e=max(.18,px*.7),t1;vec2 g=vec2(rfGritAt(q+vec2(e,0.),px,t1)-c0,rfGritAt(q+vec2(0.,e),px,t1)-c0)/e;
              slope-=clamp(g,-1.6,1.6)*rfGrain.z*mix(.25,1.,dry);
              float t2,shade=clamp((rfGritAt(q+fall_*.9,px,t2)-c0-.25)*1.1,0.,1.);
              soil*=(1.+tone*mix(.3,1.,dry))*(1.-.42*shade*mix(.3,1.,dry));
              { // what has been pressed into it: its own slope, its own shadow, darker at the bottom
                float d=max(.55,px*.8);vec4 k0=rfTrackAt(q);vec2 kg=vec2(rfTrackAt(q+vec2(d,0.)).x-rfTrackAt(q-vec2(d,0.)).x,rfTrackAt(q+vec2(0.,d)).x-rfTrackAt(q-vec2(0.,d)).x)/(2.*d);
                slope-=clamp(kg,-1.5,1.5)*.95;float ks=clamp((max(rfTrackAt(q+fall_*1.2).x,rfTrackAt(q+fall_*2.8).x-.9)-k0.x-.35)*.55,0.,1.);soil*=(1.+k0.y)*(1.-.40*ks)*(1.+clamp(k0.x,-5.,0.)*.035);
              }
            }
            ` + at);
    };
    m.customProgramCacheKey = function () { return key.call(this) + "-grit-5"; }, m.needsUpdate = true;
  }
  // Craters open the land. list: [name, x, z] in tiles, k: tiles per cm
  function rfDig(list, k) {
    rfDepth.value = list.some((q) => q[0] === "rfTrench") ? -400 : -2.5;
    let n = 0, m = 0; for (const [name, x, z, turn = 0] of list) if (name === "rfTrench") { const { P, w } = rfTrenchWay, s = Math.sin(turn), c = Math.cos(turn); for (let i = 0; i < P.length - 1 && m < 16; i++, m++) { const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, bend = w * 0.45 /* (as far as the outer corner of a bend of 45 degrees reaches, and a little more, or the land stands into the trench there) */, before = i ? bend : 2, after = i < P.length - 2 ? bend : 2, more = before + after, X = (a[0] + b[0]) / 2 + dx * (after - before) / 2, Z = (a[1] + b[1]) / 2 + dz * (after - before) / 2; rfCuts.value.set([x + (X * c + Z * s) * k, z + (Z * c - X * s) * k, dx * c + dz * s, dz * c - dx * s, (l + more) / 2 * k, w * k, 0, 0], m * 8); } }
    for (const [name, x, z] of list) { const r = { rfCraterBig: 96, rfCrater: 70, rfCraterSmall: 38 }[name]; r && n < 16 && rfHoles.value[n++].set(x, z, r * 0.93 * k); } }
  // Ruts of a truck: two wheels, each a pair of tyres, and the earth thrown up beside them. 14 m long, a little bent. Near, they are pressed into the land itself (04zw5-tracks.js)
  var rfRutBend = (z) => 60 * Math.sin(z * 0.0024) + 14 * Math.sin(z * 0.011);
  function rfRuts(p) {
    const near = !p.far, bend = rfRutBend; if (rfNearNow.value) return void p.on(0).use("soil", 0x86704e).box(0, -40, 0, 2, 2, 2); for (const k of xe) for (const e of xe) rfEarthed(p, 0x86704e, near ? 90 : 12, near ? 6 : 2, (s, t) => { const z = (s - 0.5) * 1400; return [k * 96 + e * 15 + bend(z) + (t - 0.5) * 34, z]; }, (s, t) => (1.02 - 0.80 * Math.abs(t * 2 - 1) ** 2.6) * Math.min(1, Math.min(s, 1 - s) * 5) * (0.80 + 0.25 * Math.sin(s * 31 + k * 2 + e)), () => 1.0 + e * 0.05 + k * 0.03, (s, t) => 0.80 + 0.13 * Math.sin(s * 420) * (Math.abs(t * 2 - 1) < 0.6 ? 1 : 0));
    rfEarthed(p, 0x9a835e, near ? 60 : 8, near ? 6 : 2, (s, t) => { const z = (s - 0.5) * 1380; return [bend(z) + (t - 0.5) * 330, z]; }, (s, t) => 0.66 * (1 - Math.abs(t * 2 - 1) ** 2) * Math.min(1, Math.min(s, 1 - s) * 4), () => 0.5);
  }
  // Things a village loses: bricks, papers, a tyre, a jerry can, a chair, a plate of iron
  function rfDebris(p) {
    const R = knRand(41), near = !p.far; p.on(0); for (let i = 0; i < (near ? 46 : 8); i++) { const a = R() * knTau, r = 30 + 250 * Math.sqrt(R()), x = Math.cos(a) * r, z = Math.sin(a) * r; if (i % 3 === 0) p.use("linen", [0xd9d4c4, 0xc9c2ae, 0xb8b09a][i % 3]), p.at(x, 0.8, z, 0.05, R() * 6, 0.05, () => p.grid(2, 2, (s, t, o) => { o.x = (s - 0.5) * 14, o.z = (t - 0.5) * 19, o.y = 1.6 * Math.sin(s * 3 + i) * t; }, { flip: true })); else p.use("wool", [0x9c5f42, 0x8f8268, 0x77694f][R() * 3 | 0]), p.at(x, 1.6, z, R(), R() * 6, R(), () => p.box(0, 0, 0, 5 + 13 * R(), 4 + 4 * R(), 5 + 7 * R())); }
    p.use("bone", 0x242220), p.at(90, 8, 60, 0.12, 0, 0.1, () => p.grid(near ? 22 : 9, near ? 8 : 4, (s, t, o) => { const a = s * knTau, b = t * knTau; o.x = Math.cos(a) * (26 + 9 * Math.cos(b)), o.z = Math.sin(a) * (26 + 9 * Math.cos(b)), o.y = 8 * Math.sin(b); }, {})), p.use("paint", 0x6b7350), p.at(-110, 11, 40, 1.5, 0.6, 0, () => p.box(0, 0, 0, 34, 46, 17));
  }
  // ----- A car that has burnt out: thin rusty steel on bare rims, sunk in, no glass, the bonnet sprung -----
  function rfTurnedZ(p, x, y, z, r, h, n) { p.tube([[x, y - h / 2, z], [x, y + h / 2, z]], r, { seg: n, cap: "bt" }); }
  // Every panel is a sheet of its own with a gap round it. The front lid stands open on its hinge over the bay of the engine, a front door hangs open, inside are floor, seats of bare springs, wheel and dashboard
  function rfWreck(p) {
    const near = !p.far, rust = 0x5f4538, DARK = 0x15110e, from = p.P.length / 3, mixAt = (L, v) => { let i = 0; while (i < L.length - 2 && v > L[i + 1][0]) i++; const [a, x] = L[i], [b, y] = L[i + 1]; return x + (y - x) * knClamp((v - a) / (b - a)); };
    const wide = [[24, 71], [28, 77], [40, 79.5], [56, 80], [70, 78], [77, 75], [80, 72]], nose = (z) => 1 - 0.13 * knSmooth(150, 208, Math.abs(z)), belt = (z) => 80 - 9 * knSmooth(96, 206, z) - 5 * knSmooth(120, 204, -z), dent = (y, z, k) => near ? 1.5 * Math.sin(z * 0.06 + y * 0.09 + k) + 0.8 * Math.sin(z * 0.17 - y * 0.12 + 2 * k) + 2.4 * Math.max(0, Math.sin(z * 0.034 + 2 * k) * Math.sin(y * 0.06 + 1)) ** 3 : 0;
    const side = (y, z, k) => k * (mixAt(wide, 24 + (y - 24) * 56 / (belt(z) - 24)) * nose(z) - dent(y, z, k)), low = (z) => { let y = 25; for (const c of [-132, 136]) { const d = Math.abs(z - c); if (d < 37) y = Math.max(y, 27 + Math.sqrt(37 * 37 - d * d)); } return y; };
    const leaf = (k, z0, z1, n, floor = low) => p.grid(near ? Math.round(n * 1.8) : Math.max(3, n >> 2), near ? 14 : 4, (s, t, o) => { const z = knMix(z0, z1, s), y = knMix(floor(z), belt(z), t); o.x = side(y, z, k), o.y = y, o.z = z, o.shade = 0.80 + 0.22 * t; }, { thick: 1.3, flip: k < 0 });
    p.on(0).use("wool", rust); for (const k of xe) { leaf(k, -203, -99, 26), leaf(k, -97, -9, 16, () => 31), leaf(k, 73, 204, 32), p.box(k * 72, 27, -12, 8, 7, 168); if (k < 0) leaf(k, -7, 71, 14, () => 31); }
    // The door on the driver's side, open on its hinges, hanging a little; its inside has lost the lining
    p.at(76, 0, 71, 0, -0.92, 0, () => p.at(0, -2.5, 0, 0.03, 0, 0, () => { const L = 78; p.use("wool", rust), p.grid(near ? 14 : 4, near ? 9 : 4, (s, t, o) => { const z = -L * s, y = knMix(31, 80, t); o.x = mixAt(wide, y) - 76 - dent(y, z, 1), o.y = y, o.z = z, o.shade = 0.8 + 0.22 * t; }, { thick: 1.3, flip: false }), p.use("wool", 0x4a3628), p.grid(near ? 10 : 3, 4, (s, t, o) => { o.x = -5.5, o.y = knMix(34, 76, t), o.z = -4 - (L - 9) * s; }, { thick: 0.8 }), p.use("bone", DARK), p.box(-6.2, 52, -40, 0.8, 16, 36), p.box(-6.2, 66, -18, 0.8, 7, 12), p.use("steel", 0x6e5a4a), p.tube([[-2, 79, -2], [-13, 110, -24], [-16, 119, -34], [-14, 119, -66], [-3, 79, -76]], 1.5, { seg: 6, smooth: near ? 2 : 1 }); }));
    // Floor, tunnel, the wall before the feet, the bulkhead behind the seats
    p.use("wool", 0x33271f), p.box(0, 25, -14, 142, 3, 178), p.box(0, 31, -10, 24, 12, 168), p.box(0, 52, 82, 142, 54, 2.4), p.box(0, 54, -104, 140, 50, 2); for (const k of xe) p.box(k * 65, 48, 142, 2, 42, 118), p.box(k * 65, 50, -152, 2, 44, 92), p.ball(k * 54, 58, 134, 12, 14, 16, 10, 6);
    // Lid of the boot, sprung, and what is behind the cabin
    p.use("wool", rust), p.grid(near ? 28 : 4, near ? 18 : 3, (s, t, o) => { const u = s * 2 - 1, z = -124 - 78 * t; o.x = 69 * u * nose(z), o.z = z, o.y = belt(z) + 2.2 + 3.4 * (1 - u * u) + 3.4 * t * (near ? 1 + 0.4 * u : 1) + (near ? 1.3 * Math.sin(z * 0.11 + u * 3) + 1.0 * Math.sin(u * 7 + z * 0.05) * Math.sin(z * 0.09) : 0); }, { thick: 1.2, flip: true }), p.grid(near ? 10 : 3, 3, (s, t, o) => { const u = s * 2 - 1; o.x = 70 * u, o.y = 80 + 2 * (1 - u * u), o.z = -102 - 20 * t; }, { thick: 1.2, flip: true });
    // The roof: it has sagged in the heat, a rail runs round it, the posts are flat steel
    p.grid(near ? 32 : 5, near ? 28 : 4, (s, t, o) => { const u = s * 2 - 1, v = t * 2 - 1; o.x = 60 * u * (1 - 0.04 * v * v), o.z = -20 + 56 * v, o.y = 131 + 6 * (1 - u ** 4) * (1 - 0.5 * v ** 4) - 13 * Math.exp(-(((u - 0.15) / 0.55) ** 2) - (((v + 0.05) / 0.55) ** 2)) + (near ? 1.5 * Math.sin(u * 7 + v * 4) * Math.sin(v * 6) + 0.6 * Math.sin(u * 15 - v * 9) : 0); o.shade = 1; }, { thick: 1.4, flip: true });
    const post = (L, w, d) => { for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], v = rfAdd(b, a, -1), l = rfLen(v); p.at(...rfMix(a, b, 0.5), Math.acos(knClamp(v[1] / l, -1, 1)) * (v[2] < 0 ? -1 : 1), 0, -Math.asin(knClamp(v[0] / l, -1, 1)) * 0.98, () => p.box(0, 0, 0, w, l + 1.5, d)); } };
    for (const k of xe) { post([[k * 72, 79, 78], [k * 67, 104, 57], [k * 60, 129, 35]], 4.2, 5.4), post([[k * 74, 79, -8], [k * 61, 131, -14]], 3.4, 8), post([[k * 71, 80, -104], [k * 66, 108, -88], [k * 60, 129, -74]], 5, 9), p.tube([[k * 60, 130, 36], [k * 61.5, 132.4, -18], [k * 60, 130, -75]], 2.1, { seg: 6 }); } p.tube([[-60, 129.5, 36], [0, 135.5, 38], [60, 129.5, 36]], 2.2, { seg: 6, smooth: 3 }), p.tube([[-60, 129.5, -75], [0, 135, -78], [60, 129.5, -75]], 2.2, { seg: 6, smooth: 3 }), p.tube([[-71, 80, 80], [0, 82, 85], [71, 80, 80]], 2, { seg: 6, smooth: 3 });
    // Dashboard, wheel on its column, the seats: frames and springs
    p.use("bone", 0x211c18), p.box(0, 70, 68, 132, 14, 14), p.box(-30, 76, 64, 34, 5, 12), p.use("steel", 0x5a4a3e), p.tube([[34, 66, 66], [34, 82, 42]], 1.6, { seg: 6 }), p.tube(Array.from({ length: near ? 19 : 9 }, (_, i) => { const a = i / (near ? 18 : 8) * knTau; return [34 + Math.sin(a) * 18, 83 + Math.cos(a) * 15, 40 + Math.cos(a) * 9.6]; }), 1.2, { seg: 6, cap: "" }); for (const a of [0.5, 2.6, 4.7]) p.tube([[34, 83, 40], [34 + Math.sin(a) * 17, 83 + Math.cos(a) * 14, 40 + Math.cos(a) * 9]], 0.8, { seg: 4 });
    for (const [x, z, w] of near ? [[34, -6, 46], [-34, -10, 46], [0, -78, 122]] : [[0, -10, 110], [0, -78, 122]]) {
      const n = Math.round(w / 7.6), h = w / 2, back = -26; p.tube([[x - h, 44, z + 22], [x + h, 44, z + 22], [x + h, 41, z - 20], [x + h - 3, 100, z + back - 12], [x - h + 3, 100, z + back - 12], [x - h, 41, z - 20], [x - h, 44, z + 22]], 1.5, { seg: 6 }); p.tube([[x - h, 41, z - 20], [x + h, 41, z - 20]], 1.3, { seg: 5 }); for (const e of xe) p.tube([[x + e * (h - 5), 27, z + 14], [x + e * (h - 5), 43, z + 14]], 1.4, { seg: 5 }), p.tube([[x + e * (h - 5), 27, z - 14], [x + e * (h - 5), 42, z - 14]], 1.4, { seg: 5 });
      for (let i = 1; i < n; i++) { const X = x - h + w * i / n; p.tube(Array.from({ length: near ? 9 : 3 }, (_, q) => { const t = q / (near ? 8 : 2); return [X + (near ? 1.6 * (q % 2 ? 1 : -1) : 0), 43 - 2 * Math.sin(t * 3.1), z + 21 - 40 * t]; }), 0.6, { seg: 4 }), p.tube(Array.from({ length: near ? 9 : 3 }, (_, q) => { const t = q / (near ? 8 : 2); return [X * 1 + (near ? 1.6 * (q % 2 ? 1 : -1) : 0), 45 + 54 * t, z - 21 - 16 * t - 2 * Math.sin(t * 3.1)]; }), 0.6, { seg: 4 }); }
    }
    // The bay: engine with its head and pipes, a box that was the battery, the cooler behind the grille
    p.use("wool", 0x3a322c), p.box(0, 47, 138, 42, 26, 62), p.box(0, 63, 138, 26, 9, 58), p.use("steel", 0x5d534a), p.box(0, 69, 138, 20, 4, 54); if (near) for (let i = 0; i < 4; i++) p.tube([[13, 60, 118 + i * 13], [25, 56, 119 + i * 12], [27, 44, 124 + i * 9]], 2.3, { seg: 7, smooth: 3 }), p.tube([[0, 71, 117 + i * 14], [-9, 74, 116 + i * 14], [-20, 68, 108 + i * 10]], 0.8, { seg: 4, smooth: 3 }); p.use("wool", 0x4a3a2e), rfTurnedZ(p, -8, 78, 112, 13, 5.5, near ? 16 : 8), p.box(-44, 56, 172, 22, 16, 17), p.use("bone", 0x24201c), p.box(0, 52, 188, 96, 34, 4), p.use("steel", 0x6b5d50), near && p.tube([[18, 66, 186], [24, 72, 172], [10, 70, 164]], 2.4, { seg: 7, smooth: 3 });
    // The lid over it, up on its hinge, the two ribs of its underside bare
    p.use("wool", 0x64493a), p.at(0, 82, 86, -0.86, 0, 0.03, () => { p.grid(near ? 28 : 3, near ? 24 : 3, (s, t, o) => { const u = s * 2 - 1; o.x = 68 * u * (1 - 0.10 * t), o.z = 112 * t, o.y = 4 * (1 - u * u) + (near ? 2.2 * Math.sin(t * 4 + u * 2) + 1.2 * Math.sin(u * 8 + t * 5) * t : 0) - 5 * t * t * u * u; }, { thick: 1.2, flip: true }), p.use("wool", 0x4a3628); for (const k of xe) p.tube([[k * 48, -1.5, 4], [k * 14, 0.5, 100]], 2, { seg: 5 }); p.tube([[-58, -2.5, 103], [0, 1, 106], [58, -2.5, 103]], 2.2, { seg: 5, smooth: 3 }), p.tube([[-62, -2, 5], [0, 0.6, 3], [62, -2, 5]], 2.2, { seg: 5, smooth: 3 }); }), p.use("steel", 0x5a4a3e), p.tube([[-58, 72, 178], [-50, 128, 146]], 0.8, { seg: 5 });
    // Nose and tail: frames round what is gone, lamps as empty bowls
    p.use("wool", rust), p.box(0, 70, 201, 122, 4, 8), p.box(0, 33, 203, 128, 13, 4); for (const k of xe) p.box(k * 66, 52, 202, 9, 34, 5), p.box(k * 31, 52, 202, 4, 30, 4), p.box(k * 62, 60, -203, 18, 24, 4); p.box(0, 72, -203, 112, 5, 4), p.box(0, 38, -203, 134, 22, 4), p.box(0, 57, -202.4, 108, 26, 2.4); if (near) { p.use("steel", 0x5a4a3e); for (let i = 0; i < 5; i++) p.box(0, 43 + i * 5, 203, 58, 1.2, 2.4); for (const k of xe) { const bowl = (x, y, z, r, w) => { p.use("steel", 0x7d6a58), p.tube(Array.from({ length: 15 }, (_, i) => [x + Math.cos(i / 14 * knTau) * r, y + Math.sin(i / 14 * knTau) * r, z]), 1.1, { seg: 5, cap: "" }), p.use("bone", DARK), p.tube([[x, y, z - w], [x, y, z - w + 1]], r * 0.86, { seg: 14, cap: "bt" }); }; bowl(k * 48.5, 53, 204, 10.5, 9), p.use("bone", DARK), p.box(k * 62, 59, -205.4, 12, 14, 0.6); } p.use("bone", DARK), p.box(0, 57, -205.4, 40, 11, 0.5); }
    // Arches, bare rims that have sunk in, what is left of the tyres
    for (const k of xe) for (const z of [-132, 136]) { p.use("bone", 0x120f0d), p.tube([[k * 52, 30, z], [k * 57, 30, z]], 35, { seg: near ? 22 : 9, cap: "bt" }), p.grid(near ? 16 : 6, 1, (s, t, o) => { const a = -1.75 + 3.5 * s; o.x = k * knMix(56, 76, t), o.y = 29 + Math.cos(a) * 36, o.z = z + Math.sin(a) * 36; }, { thick: 0.8, flip: k > 0 }), p.use("steel", 0x6e5a4a), rfTurnedX(p, 21, z, [[k * 60, 23], [k * 62, 26], [k * 66, 22], [k * 76, 21], [k * 80, 26], [k * 82, 25], [k * 82, 24], [k * 79, 16], [k * 81, 7], [k * 81, 0.1]], near ? 20 : 9), near && [0, 1, 2, 3, 4].forEach((i) => { const a = i * knTau / 5; p.use("bone", 0x14100e), p.tube([[k * 79.2, 21 + Math.cos(a) * 12, z + Math.sin(a) * 12], [k * 81.6, 21 + Math.cos(a) * 12, z + Math.sin(a) * 12]], 3.2, { seg: 7, cap: "bt" }); }), p.use("wool", 0x211d1a), p.ball(k * 74, 2, z + 14, 12, 4, 20, 8, 5); }
    p.use("steel", 0x6e5a4a), p.tube([[-72, 40, 198], [-70, 38, 211], [0, 37, 217], [70, 34, 209], [73, 38, 196]], [[2.2, 5.4]], { seg: 6, up: [0, 1, 0], smooth: near ? 3 : 1 }), p.tube([[-72, 40, -194], [-69, 40, -209], [0, 40, -214], [67, 40, -210], [71, 39, -196]], [[2.2, 5.4]], { seg: 6, up: [0, 1, 0], smooth: near ? 3 : 1 }); for (const k of xe) for (const z of [-1, 1]) p.box(k * 42, 38, z * 204, 6, 5, 14); if (near) for (const k of xe) p.use("steel", 0x6e5a4a), k < 0 && p.box(k * 80.6, 66, 6, 1.6, 2.4, 11), p.box(k * 80.6, 66, -84, 1.6, 2.4, 11);
    // What fire leaves: black where it burned longest, ash grey and white where the paint has gone to powder, fresh rust in runs and freckles, a rest of the paint low on the doors
    const nz = (x, y, z, w, q) => 2 * (0.62 * rfSoftJS((x + y * 0.8) / w + q * 7.3, (z - y * 0.6) / w + q * 3.1) + 0.38 * rfSoftJS((x - y * 0.5) / w * 2.3 + q, (z + y) / w * 2.3 + q * 5.7)) - 1; // (-1 to 1, w: how wide its blots are, in cm)
    rsPaint(p, from, (x, y, z) => {
      if (Math.abs(x) > 57 && Math.min(Math.hypot(y - 27, z + 132), Math.hypot(y - 27, z - 136)) < 33) return [0.55, 0x2a211b, 1];
      const a = nz(x, y, z, 62, 1.1), b = nz(x, y, z, 21, 2.7), c = nz(x, y, z, 7.5, 4.2), up = y > 78, hot = Math.exp(-(((z - 60) / 95) ** 2)) + (y > 100 ? 0.5 : 0), soot = hot * 0.55 + 0.45 * a + 0.22 * b;
      const ash = knSmooth(-0.15, 0.55, b + 0.6 * c + 0.4 * a) * (up ? 1 : 0.35) * knSmooth(0.6, 0.2, soot); if (ash > 0.12) return [0.62 * ash, 0x9a9186, 1];
      if (soot > 0.62) return [Math.min(0.9, 0.45 + 0.5 * soot), 0x1c1815, 1];
      if (!up && z < 70 && y > 30 && Math.abs(x) > 60 && a + 0.4 * b > 0.75) return [0.62, 0x77858a, 1];
      const v = b + 0.7 * c; return v > 0.25 ? [Math.min(0.7, v), 0x85522f, 1] : v < -0.2 ? [Math.min(0.7, -v * 1.1), 0x33291f, 1] : null; });
    rfEarthed(p, 0x3a322b, near ? 30 : 9, near ? 8 : 3, (s, t) => { const a = s * knTau; return [Math.cos(a) * 210 * t, Math.sin(a) * 330 * t]; }, (s, t) => 0.98 * (1 - t ** 1.4), (s, t) => 3.0 * (1 - t) + 0.5);
  }
  rfObject("rfWreck", { build: rfWreck, touch: "solid", loose: 6.2 /* burnt sheets that came apart */, grips: "none", stands: "none", openings: "none", moves: "none" });
  // Turned on the lathe about a line along x at height y, place z. rows [x, radius]
  function rfTurnedX(p, y, z, rows, n) { p.on(0).grid(n, rows.length - 1, (s, t, o, i, j) => { const a = s * knTau; o.x = rows[j][0], o.y = y + Math.cos(a) * rows[j][1], o.z = z + Math.sin(a) * rows[j][1]; }, { flip: rows.at(-1)[0] > 0 }); }
  // ----- Boots that went before: a trail of prints, side by side, now and then a stumble. In snow they are deep and blue, in sand shallow -----
  function rfPrints(p) {
    const R = knRand(61), near = !p.far; if (!near) return; for (let i = 0; i < 26; i++) { const z = -760 + i * 61 + 12 * R(), k = i % 2 ? 1 : -1, x = 34 * Math.sin(z * 0.006) + k * (11 + 4 * R()), turn = k * 0.14 + 0.2 * (R() - 0.5) + 0.2 * Math.cos(z * 0.006), c = Math.cos(turn), s_ = Math.sin(turn);
      for (const [o0, L, W] of [[7, 11.5, 6.2], [-11, 6.5, 5.2]]) rfEarthed(p, knCol({ fjord: 0x9fb1c8, oasis: 0xbd9f70 }[rfLand] || 0x6f6250), 10, 3, (s, t) => { const a = s * knTau, X = Math.cos(a) * W * t, Z = Math.sin(a) * L * t + o0; return [x + X * c + Z * s_, z + Z * c - X * s_]; }, (s, t) => 0.96 - 0.55 * t ** 6, () => 1.1, (s, t) => 0.72 + 0.5 * Math.max(0, Math.sin(s * knTau)) * t); }
  }
  // Snow lies on what looks up. Runs after a thing is built: every corner between faces that look up turns white, bricks go under
  function rfSnowed(build, wiped = []) { return (p) => {
    build(p); if (rfLand !== "fjord") return; const n = p.P.length / 3, N = new Float32Array(n * 3), P = p.P; for (let t = 0; t < p.I.length; t += 3) { const [a, b, c] = [p.I[t], p.I[t + 1], p.I[t + 2]], u = [0, 1, 2].map((q) => P[b * 3 + q] - P[a * 3 + q]), v = [0, 1, 2].map((q) => P[c * 3 + q] - P[a * 3 + q]), m = rfX(u, v); for (const i of [a, b, c]) for (let q = 0; q < 3; q++) N[i * 3 + q] += m[q]; }
    // (dents make every second corner of a sloping sheet look up a little more, and the snow on it became a chessboard: each corner takes the mean of its faces)
    for (let round = 0; round < 2; round++) { const M = new Float32Array(n * 3); for (let t = 0; t < p.I.length; t += 3) for (let q = 0; q < 3; q++) { const e = N[p.I[t] * 3 + q] + N[p.I[t + 1] * 3 + q] + N[p.I[t + 2] * 3 + q]; for (let c = 0; c < 3; c++) M[p.I[t + c] * 3 + q] += e; } N.set(M); }
    const w = knCol(0xe9eef3); for (let i = 0; i < n; i++) { if (p.K[i * 4 + 3] === knMat.soil) continue; const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1, up = N[i * 3 + 1] / l, x = P[i * 3], z = P[i * 3 + 2], k = knSmooth(0.52, 0.78, up + 0.16 * Math.sin(x * 0.11 + z * 0.07) * Math.sin(z * 0.09)); if (k <= 0) continue; for (let q = 0; q < 3; q++) p.C[i * 4 + q] = knMix(p.C[i * 4 + q], w[q], p.far ? k : 0.3 * k); /* (near, the snow that lies on it does this: paint on wide triangles ended in teeth) */ if (p.K[i * 4 + 3] === knMat.wall || p.K[i * 4 + 3] === knMat.paint) p.C[i * 4 + 3] *= 1 - k; }
    // (bare iron out in the snow has rusted dull: white on it shone like chrome)
    for (let i = 0; i < n; i++) if (p.K[i * 4 + 3] === knMat.steel) { const g = (p.C[i * 4] + p.C[i * 4 + 1] + p.C[i * 4 + 2]) / 3; p.K[i * 4 + 3] = knMat.bone; if (g < 0.5) for (let q = 0; q < 3; q++) p.C[i * 4 + q] = knMix(p.C[i * 4 + q], [0.14, 0.085, 0.055][q], 0.6); }
    p.far || rfSnowOn(p, wiped);
  }; }
  // Snow as a layer of its own: up to nine centimetres on every place that lies open to the sky, round at its edges, thinner here and gone there. White paint alone lay flat like enamel.
  // The thing is seen from above in cells of 3 cm; only what is topmost there and looks up carries any
  // wiped: places [x, z] in cm where somebody lays his gun and shoots: he has brushed it off there
  function rfSnowOn(p, wiped = []) {
    const swept = new Set(); for (const [x, z] of wiped) { const r = 11 + 2.5 * Math.sin(x * 0.21 + z * 0.17); for (let i = Math.floor((x - r) / 3); i <= (x + r) / 3; i++) for (let j = Math.floor((z - r) / 3); j <= (z + r) / 3; j++) if (Math.hypot((i + 0.5) * 3 - x, (j + 0.5) * 3 - z) < r) swept.add((i + 2048) * 4096 + j + 2048); }
    const cell = 3, bones = new Map(), top = new Map(), P = p.P, key = (i, j) => i * 4096 + j, soil = knMat.soil;
    for (let t = 0; t < p.I.length; t += 3) {
      const [a, b, c] = [p.I[t] * 3, p.I[t + 1] * 3, p.I[t + 2] * 3], k = p.I[t] * 4; if (p.K[k + 3] === soil) continue; const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-3 || Math.abs(ny) < 0.05 * l) continue;
      const det = ux * vz - uz * vx, x0 = Math.min(P[a], P[b], P[c]), x1 = Math.max(P[a], P[b], P[c]), z0 = Math.min(P[a + 2], P[b + 2], P[c + 2]), z1 = Math.max(P[a + 2], P[b + 2], P[c + 2]);
      for (let i = Math.ceil(x0 / cell - 0.5); (i + 0.5) * cell <= x1; i++) for (let j = Math.ceil(z0 / cell - 0.5); (j + 0.5) * cell <= z1; j++) { const x = (i + 0.5) * cell - P[a], z = (j + 0.5) * cell - P[a + 2], s = (x * vz - z * vx) / det, q = (z * ux - x * uz) / det; if (s < 0 || q < 0 || s + q > 1) continue; const y = P[a + 1] + s * uy + q * vy, h = key(i + 2048, j + 2048), o = top.get(h); if (!o || y > o.y) top.set(h, { i, j, y, up: Math.abs(ny) / l, bone: p.K[k] }); }
    }
    for (const o of top.values()) { let w = 0, n = 0; for (let a = -3; a < 4; a++) for (let b = -3; b < 4; b++) { const q = top.get(key(o.i + a + 2048, o.j + b + 2048)); if (q && q.bone === o.bone && Math.abs(q.y - o.y) < 16) w += q.up, n++; } o.lies = w / n; } // (how it lies as a whole: a dent does not shed snow)
    const soft = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.043 + 1.3 + Math.sin(z * 0.031)) + 0.25 * Math.sin(z * 0.057 + 0.7 + 1.7 * Math.sin(x * 0.023)), on = (h) => { const o = top.get(h); return o && !swept.has(h) && o.lies > 0.76 /* (steeper, and it slides off) */ && o.y > 9 && soft(o.i * cell, o.j * cell) > 0.13 ? o : null; }, snow = new Map(); for (const [h, o] of top) on(h) && snow.set(h, o);
    // How far each cell is from the edge of its patch: seven steps at most
    let rim = []; const near = [[1, 0], [-1, 0], [0, 1], [0, -1]], next = (o, a, b) => { const q = snow.get(key(o.i + a + 2048, o.j + b + 2048)); return q && q.bone === o.bone && Math.abs(q.y - o.y) < 7.5 ? q : null; }; for (const o of snow.values()) near.some(([a, b]) => !next(o, a, b)) && (o.d = 1, rim.push(o)); for (let d = 2; d < 9; d++) { const L = []; for (const o of rim) for (const [a, b] of near) { const q = next(o, a, b); q && !q.d && (q.d = d, L.push(q)); } rim = L; }
    const seen = new Map(), corner = (o, a, b) => { const x = o.i + a, z = o.j + b, h = key(x + 2048, z + 2048) + ":" + o.bone + ":" + Math.round(o.y / 14), was = seen.get(h); if (was != null && Math.abs(P[was * 3 + 1] - o.y) < 18) return was; let y = 0, n = 0, d = 9; for (const e of [-1, 0]) for (const f of [-1, 0]) { const q = snow.get(key(x + e + 2048, z + f + 2048)); if (q && q.bone === o.bone && Math.abs(q.y - o.y) < 7.5) y += q.y, n++, d = Math.min(d, q.d || 9); else d = 0; } y /= n; const u = Math.min(1, d / 8), X = x * cell, Z = z * cell, lump = 0.5 + 0.22 * Math.sin(X * 0.17 + 2.1 * Math.sin(Z * 0.09)) + 0.18 * Math.sin(Z * 0.21 + 1.6 * Math.sin(X * 0.13 + 2)) + 0.10 * Math.sin((X + Z) * 0.41), thick = 9.0 * (0.40 + 0.55 * soft(X * 1.7 + 40, Z * 1.7) + 0.35 * lump) * Math.sqrt(1 - (1 - u) ** 2) - (d ? 0 : 0.5), v = p.vert(X + (d ? 0.5 * Math.sin(X + Z) : 1.4 * Math.sin(Z * 0.13 + X * 0.09)), y + thick, Z + (d ? 0.5 * Math.cos(X * 1.3) : 1.4 * Math.cos(X * 0.11 + Z * 0.07)), X, Z, 1); { const e = d ? knClamp(0.80 + 0.045 * d + 0.12 * (lump - 0.5), 0.8, 1.1) : 0.66, C = [0.93, 0.975, 1.03]; for (let q = 0; q < 3; q++) p.C[v * 4 + q] = Math.min(0.985, p.C[v * 4 + q] * (e + (1 - e) * 0.55 * (C[q] - 0.93) * 10)); } /* (blue and dark where it curls under) */ seen.set(h, v); return v; };
    p.use("bone", 0xe6ebf1), p.group++; const from = p.I.length; for (const o of snow.values()) { p.on(o.bone); const a = corner(o, 0, 0), b = corner(o, 1, 0), c = corner(o, 1, 1), d = corner(o, 0, 1); p.I.push(a, d, c, a, c, b); }
    // Its rim ran in steps from cell to cell: every point of the rim is drawn towards its two neighbours, till it is a line
    { const E = new Map(), link = new Map(); for (let t = from; t < p.I.length; t += 3) for (let q = 0; q < 3; q++) { const a = p.I[t + q], b = p.I[t + (q + 1) % 3], h = a < b ? a * 1e6 + b : b * 1e6 + a; E.set(h, (E.get(h) || 0) + 1); } for (const [h, n] of E) if (n === 1) { const a = Math.floor(h / 1e6), b = h % 1e6; (link.get(a) || link.set(a, []).get(a)).push(b), (link.get(b) || link.set(b, []).get(b)).push(a); }
      for (let round = 0; round < 12; round++) { const to = []; for (const [v, L] of link) if (L.length === 2) for (const q of [0, 1, 2]) to.push([v * 3 + q, P[v * 3 + q] * 0.4 + (P[L[0] * 3 + q] + P[L[1] * 3 + q]) * 0.3]); for (const [i, x] of to) P[i] = x; } }
  }
  // A pole of the power line, leaning, its wires torn
  function rfPole(p) { p.on(0).use("wood", 0x6b5a47), p.tube([[0, -10, 0], [8, 300, 4], [18, 620, 8]], [13, 11, 8], { seg: p.far ? 6 : 10 }), p.at(17, 578, 8, 0, 0.3, 0.05, () => { p.box(0, 0, 0, 150, 9, 9), p.use("bone", 0xc9c4b4), [-64, -30, 30, 64].forEach((x) => p.tube([[x, 4, 0], [x, 16, 0]], 4, { seg: 7, cap: "t" })); }); p.use("bone", 0x1f1f1f); for (const [x, e] of [[-46, 0], [78, 1]]) p.tube(Array.from({ length: p.far ? 7 : 30 }, (_, i, L) => { const t = i / (p.far ? 6 : 29), u = Math.min(1, t / 0.55), r = Math.max(0, t - 0.55) / 0.45; return [x + 74 * u + 90 * r + 26 * Math.sin(r * 7 + e) * r, Math.max(1.4, 592 * (1 - u) ** 1.5), 8 + e * 10 + 60 * u ** 2 + 110 * Math.sin(r * 4.4 + e * 2) * r]; }), 1.3, { seg: 4 }); }
  // ----- The light and the ground of a war: sand without gold in it, burnt steppe, a hard winter sun. Only this layer changes them -----
  function rfWarLight() { // (called before the land is made: its table of lights is read later than this file)
    Object.assign(lnLooks.oasis, { ground: [0.80, 0.60, 0.40], key: [0xffe2b8, 5.3], sky: [0x9ab8ea, 1.00], bounce: 0xb59d7c, warm: [1.02, 1.0, 0.95], dust: 0xcdb48c, mud: 0x7a5f40 });
    Object.assign(lnLooks.caldera, { ground: [0.88, 0.62, 0.20], key: [0xffdcaa, 7.6], sky: [0x92b0ec, 1.12], bounce: 0x9a8468, dust: 0xb8a586, mud: 0x5a4a38 });
    Object.assign(lnLooks.river, { ground: [0.86, 0.60, 0.20], key: [0xffdcaa, 5.0], sky: [0xb4c0dc, 1.30], bounce: 0x8c8062, cool: [1.02, 0.98, 0.96], warm: [1.08, 1.0, 0.86], dust: 0xb5a588, mud: 0x57483a });
    Object.assign(lnLooks.fjord, { key: [0xffeccf, 3.5], sky: [0xa4c4ff, 1.28], ground: [0.92, 0.55, 0.40] });
  }
