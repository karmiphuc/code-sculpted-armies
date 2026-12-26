  // ===== Eras: what the war has left of a village =====
  // Walls stand on bone 0, in cm, ground at 0. A wall is laid course by course: what lies above its broken top or inside a hole is not there, and every raw edge shows the brick.
  // The plaster itself (cracks, damp, bullet marks, bricks where it has fallen) is made for each pixel: material "wall", its colour value is the plaster, its dye value how much brick shows.
  // o: long, thick, top(x) height, holes [[x0, x1, y0, y1], ...], hex; at: where a point x along, y up, z through the wall comes to lie
  function rfWallOf(p, { long, thick = 22, top, holes = [], hex = 0xeedbb4, cell = 14, seed = 1 }, at) {
    const c = p.far ? cell * 2.4 : cell, nx = Math.max(2, Math.round(long / c)), dx = long / nx, high = 330, ny = Math.round(high / c), dy = high / ny, R = knRand(seed * 97 + 5), J = Array.from({ length: (nx + 1) * (ny + 1) }, () => [R() - 0.5, R() - 0.5, R() - 0.5]);
    const solid = (i, j) => { if (i < 0 || i >= nx || j < 0 || j >= ny) return false; const x = (i + 0.5) * dx, y = (j + 0.5) * dy; return y < top(x) && !holes.some(([a, b, e, f]) => x > a && x < b && y > e && y < f); };
    const raw = (i, j) => { let n = 0; for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) solid(i + a, j + b) || n++; return j === 0 ? 0 : n; }, open = (i, j) => i > 0 && i < nx && raw(i, j) > 0;
    const spot = (i, j, side) => { const q = J[j * (nx + 1) + i], k = open(i, j) ? 0.62 : 0.0; return at(i * dx + q[0] * c * k, j * dy + q[1] * c * k, side * thick / 2 + q[2] * 1.2); };
    p.on(0).use("wall", hex);
    for (const side of [1, -1]) { p.group++; const id = new Map(), v = (i, j) => { const k = j * (nx + 1) + i; if (!id.has(k)) { const q = spot(i, j, side), e = raw(i, j) ? 1 : (raw(i - 1, j) || raw(i + 1, j) || raw(i, j - 1) || raw(i, j + 1)) ? 0.55 : 0; id.set(k, p.vert(...q, i * dx + (side < 0 ? 700 : 0) + seed * 211, j * dy, 1)), p.C[p.C.length - 1] = e; } return id.get(k); };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (solid(i, j)) { const a = v(i, j), b = v(i + 1, j), d = v(i + 1, j + 1), e = v(i, j + 1); side > 0 ? p.I.push(a, b, d, a, d, e) : p.I.push(a, d, b, a, e, d); } }
    // The raw edges between both faces
    const edge = (i0, j0, i1, j1) => { p.group++; const a = spot(i0, j0, 1), b = spot(i1, j1, 1), d = spot(i1, j1, -1), e = spot(i0, j0, -1), k = p.P.length / 3; [[a, 0], [b, 1], [d, 2], [e, 3]].forEach(([q, n]) => { p.vert(...q, (n === 1 || n === 2 ? c : 0) + i0 * dx, (n > 1 ? thick : 0) + j0 * dy, 0.82), p.C[p.C.length - 1] = 1; }); p.I.push(k, k + 2, k + 1, k, k + 3, k + 2); };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (!solid(i, j)) continue; solid(i, j + 1) || edge(i, j + 1, i + 1, j + 1); j && !solid(i, j - 1) && edge(i + 1, j, i, j); solid(i + 1, j) || edge(i + 1, j + 1, i + 1, j); solid(i - 1, j) || edge(i, j, i, j + 1); }
  }
  // Rubble: bricks, lumps of wall with plaster on one face, dust between. n pieces in a heap w by d, h high
  function rfHeap(p, x, z, w, d, h, n, seed, hex = 0xeedbb4) {
    const R = knRand(seed * 53 + 3), N = p.far ? Math.ceil(n / 4) : n; p.on(0).use("wool", 0x9d8763), p.grid(p.far ? 8 : 18, p.far ? 2 : 6, (s, t, o) => { const a = s * knTau, r = 1 - t, e = 1 + 0.22 * Math.sin(a * 3 + seed) + 0.12 * Math.sin(a * 7 + seed * 2); o.x = x + Math.cos(a) * w / 2 * r * e, o.z = z + Math.sin(a) * d / 2 * r * e, o.y = -2 + h * 0.62 * (1 - r * r) * (0.8 + 0.3 * Math.sin(a * 2 + t * 5 + seed)), o.shade = 0.85 + 0.25 * Math.sin(a * 5 + t * 9); }, { flip: true });
    for (let i = 0; i < N; i++) { const a = R() * knTau, r = Math.sqrt(R()) * 1.08, X = x + Math.cos(a) * w / 2 * r, Z = z + Math.sin(a) * d / 2 * r, y = h * 0.62 * Math.max(0, 1 - r * r) + 1.5, big = R(); p.use(...(big > 0.72 ? ["wall", hex] : big > 0.30 ? ["wool", [0x9c5f42, 0x8a5238, 0xa87350][R() * 3 | 0]] : ["wool", [0xa59678, 0x8f8268][R() * 2 | 0]])); const b = big > 0.72 ? [14 + 24 * R(), 10 + 12 * R(), 9 + 9 * R()] : big > 0.30 ? [22, 6.6, 10.5] : [6 + 9 * R(), 5 + 6 * R(), 6 + 8 * R()]; p.at(X, y, Z, R() * 1.4 - 0.7, R() * 6.3, R() * 1.4 - 0.7, () => p.box(0, 0, 0, ...b)); }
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
    for (let v = from, n = p.P.length / 3, k = 0; v < n; v++, k++) p.C[v * 4 + 3] = knClamp(keep((k % (nu + 1)) / nu, Math.floor(k / (nu + 1)) / nv), 0, 0.96);
  }
  // The kit draws every man and thing 0.024 above the land, 3.7 cm: nobody sees it from the high camera of the game. Near, all soles hang in the air and every shadow
  // begins beside its foot. For near scenes the land comes up to the soles.
var rfHoles = { value: Array.from({ length: 16 }, () => new ie(0, 0, 0)) }; // holes in the land: x, z, radius in tiles
  function rfGrounded(view) {
    const g = view.land.ground, m = g.material; g.position.y = 0.0222, g.updateMatrixWorld(true); for (const h of rfHoles.value) h.set(0, 0, 0);
    if (m.rfHoles) return; m.rfHoles = true; const first = m.onBeforeCompile, key = m.customProgramCacheKey;
    m.onBeforeCompile = function (s, r) { first.call(this, s, r), s.uniforms.rfHoles = rfHoles, s.fragmentShader = "uniform vec3 rfHoles[16];\n" + s.fragmentShader.replace("void main() {", "void main() {\nfor(int i=0;i<16;i++)if(distance(mapXZ,rfHoles[i].xy)<rfHoles[i].z)discard;"); };
    m.customProgramCacheKey = function () { return key.call(this) + "-holes"; }, m.needsUpdate = true;
  }
  // Craters open the land. list: [name, x, z] in tiles, k: tiles per cm
  function rfDig(list, k) { let n = 0; for (const [name, x, z] of list) { const r = { rfCraterBig: 96, rfCrater: 70, rfCraterSmall: 38 }[name]; r && n < 16 && rfHoles.value[n++].set(x, z, r * 0.93 * k); } }
  // Ruts of a truck: two wheels, each a pair of tyres, and the earth thrown up beside them. 14 m long, a little bent
  function rfRuts(p) {
    const near = !p.far, bend = (z) => 60 * Math.sin(z * 0.0024) + 14 * Math.sin(z * 0.011); for (const k of xe) for (const e of xe) rfEarthed(p, 0x86704e, near ? 90 : 12, near ? 6 : 2, (s, t) => { const z = (s - 0.5) * 1400; return [k * 96 + e * 15 + bend(z) + (t - 0.5) * 34, z]; }, (s, t) => (0.80 - 0.74 * Math.abs(t * 2 - 1) ** 2.2) * Math.min(1, Math.min(s, 1 - s) * 5) * (0.80 + 0.25 * Math.sin(s * 31 + k * 2 + e)), () => 1.0 + e * 0.05 + k * 0.03, (s, t) => 0.80 + 0.13 * Math.sin(s * 420) * (Math.abs(t * 2 - 1) < 0.6 ? 1 : 0));
    rfEarthed(p, 0x9a835e, near ? 60 : 8, near ? 6 : 2, (s, t) => { const z = (s - 0.5) * 1380; return [bend(z) + (t - 0.5) * 330, z]; }, (s, t) => 0.44 * (1 - Math.abs(t * 2 - 1) ** 2) * Math.min(1, Math.min(s, 1 - s) * 4), () => 0.5);
  }
  // Things a village loses: bricks, papers, a tyre, a jerry can, a chair, a plate of iron
  function rfDebris(p) {
    const R = knRand(41), near = !p.far; p.on(0); for (let i = 0; i < (near ? 46 : 8); i++) { const a = R() * knTau, r = 30 + 250 * Math.sqrt(R()), x = Math.cos(a) * r, z = Math.sin(a) * r; if (i % 3 === 0) p.use("linen", [0xd9d4c4, 0xc9c2ae, 0xb8b09a][i % 3]), p.at(x, 0.8, z, 0.05, R() * 6, 0.05, () => p.grid(2, 2, (s, t, o) => { o.x = (s - 0.5) * 14, o.z = (t - 0.5) * 19, o.y = 1.6 * Math.sin(s * 3 + i) * t; }, { flip: true })); else p.use("wool", [0x9c5f42, 0x8f8268, 0x77694f][R() * 3 | 0]), p.at(x, 1.6, z, R(), R() * 6, R(), () => p.box(0, 0, 0, 5 + 13 * R(), 4 + 4 * R(), 5 + 7 * R())); }
    p.use("bone", 0x242220), p.at(90, 8, 60, 0.12, 0, 0.1, () => p.grid(near ? 22 : 9, near ? 8 : 4, (s, t, o) => { const a = s * knTau, b = t * knTau; o.x = Math.cos(a) * (26 + 9 * Math.cos(b)), o.z = Math.sin(a) * (26 + 9 * Math.cos(b)), o.y = 8 * Math.sin(b); }, {})), p.use("paint", 0x6b7350), p.at(-110, 11, 40, 1.5, 0.6, 0, () => p.box(0, 0, 0, 34, 46, 17));
  }
  // ----- A car that has burnt out: thin rusty steel on bare rims, sunk in, no glass, the bonnet sprung -----
  function rfWreck(p) {
    const near = !p.far, rust = 0x6f4934, from = p.P.length / 3, N = near ? 26 : 10, F = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
    // Skins are drawn along the car: rows [z, half breadth, lowest y, highest y], corners rounded; dents by chance
    const skin = (rows, a0, a1, e, thick, hole = null, dent = 1) => p.on(0).grid(N, rows.length - 1, (s, t, o, i, j) => { const [z, w, lo, hi] = rows[j], a = a0 + (a1 - a0) * s, c = Math.cos(a), sn = Math.sin(a), m = (lo + hi) / 2, d = near ? dent * (1.1 * Math.sin(z * 0.05 + a * 3) + 1.4 * Math.max(0, Math.sin(z * 0.031 + 2) * Math.sin(a * 2 + 1)) ** 3) : 0; o.x = F(sn, e) * (w - d), o.y = m + F(c, e) * ((hi - lo) / 2 - d * 0.6), o.z = z; o.shade = 0.84 + 0.2 * Math.max(0, c); }, { thick, flip: true });
    p.use("wool", rust), skin([[-206, 40, 34, 60], [-204, 66, 27, 70], [-190, 74, 24, 76], [-150, 78, 23, 79], [-80, 79, 22, 80], [0, 80, 22, 80], [80, 79, 22, 80], [140, 77, 23, 76], [190, 73, 24, 70], [206, 66, 26, 63], [210, 42, 32, 56]], -2.15, 2.15, 0.45, 1.2);
    p.use("bone", 0x15110e), p.box(0, 73, -8, 132, 3, 158), p.box(0, 66, 146, 118, 3, 104); // dark within
    // The cabin: a roof that sags, posts, the frames of doors
    p.use("wool", rust), p.grid(near ? 12 : 4, near ? 10 : 4, (s, t, o) => { const u = s * 2 - 1, v = t * 2 - 1; o.x = 62 * F(u, 0.9), o.z = -14 + 58 * v, o.y = 128 + 7 * (1 - u ** 4) * (1 - 0.5 * v ** 4) - 7 * Math.exp(-(((u - 0.2) / 0.5) ** 2) - (((v - 0.1) / 0.5) ** 2)); o.shade = 1; }, { thick: 1.4, flip: true });
    for (const k of xe) { const P = (a, b, r) => p.tube([a, b], [[r, r * 0.7]], { seg: 6 }); P([k * 74, 77, 74], [k * 61, 129, 42], 3.2), P([k * 76, 78, -6], [k * 63, 130, -10], 3.0), P([k * 75, 78, -96], [k * 61, 129, -70], 4.2), P([k * 61, 129, 42], [k * 61, 129, -70], 2.6); }
    // Springs of the seats, the wheel, the lump of the engine
    p.use("steel", 0x5a4a3e); for (const x of [-34, 34]) for (let i = 0; i < (near ? 5 : 2); i++) p.tube([[x - 20 + i * 10, 76, -22], [x - 20 + i * 10, 106, -34], [x - 20 + i * 10, 116, -40]], 1.1, { seg: 5 }); p.tube(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * knTau; return [-34 + Math.sin(a) * 15, 94 + Math.cos(a) * 13, 34 - Math.cos(a) * 7]; }), 1.3, { seg: 5, cap: "" }); p.use("wool", 0x3a322c), p.box(4, 74, 142, 50, 22, 58), p.ball(-20, 82, 132, 13, 10, 16, 10, 6), p.tube([[22, 84, 118], [26, 90, 150], [18, 80, 172]], 4, { seg: 7 });
    p.use("wool", 0x7a5038), p.at(0, 82, 88, -0.52, 0.06, 0.05, () => p.grid(near ? 10 : 3, near ? 8 : 3, (s, t, o) => { const u = s * 2 - 1; o.x = 70 * u * (1 - 0.06 * t), o.z = 104 * t, o.y = 5 * (1 - u * u) + 3 * Math.sin(t * 3 + u * 2) - 6 * t * t * u * u; }, { thick: 1.2, flip: true }));
    // Arches, bare rims that have sunk in, what is left of the tyres
    for (const k of xe) for (const z of [-132, 136]) { p.use("bone", 0x120f0d), p.tube([[k * 68, 29, z], [k * 77.4, 29, z]], 32, { seg: near ? 22 : 9, cap: "bt" }), p.use("steel", 0x6e5a4a), rfTurnedX(p, 21, z, [[k * 60, 23], [k * 62, 26], [k * 66, 22], [k * 76, 21], [k * 80, 26], [k * 82, 25], [k * 82, 24], [k * 79, 16], [k * 81, 7], [k * 81, 0.1]], near ? 20 : 9), near && [0, 1, 2, 3, 4].forEach((i) => { const a = i * knTau / 5; p.use("bone", 0x14100e), p.tube([[k * 79.2, 21 + Math.cos(a) * 12, z + Math.sin(a) * 12], [k * 81.6, 21 + Math.cos(a) * 12, z + Math.sin(a) * 12]], 3.2, { seg: 7, cap: "bt" }); }), p.use("wool", 0x211d1a), p.ball(k * 74, 2, z + 14, 12, 4, 20, 8, 5); }
    if (near) { p.use("bone", 0x15110e); for (const k of xe) { p.tube([[k * 50, 58, 204], [k * 50, 58, 210]], 10, { seg: 14, cap: "bt" }); for (const z of [-98, -8, 70]) p.tube([[k * 79.6, 74, z], [k * 80.4, 50, z], [k * 77.6, 27, z]], 0.8, { seg: 4 }); } p.box(0, 56, 209.4, 66, 10, 2), p.use("steel", 0x6e5a4a), p.tube([[-70, 38, 212], [0, 37, 219], [70, 34, 210]], [[2.2, 5]], { seg: 6, up: [0, 0, 1], smooth: 3 }), p.tube([[-70, 40, -208], [0, 40, -214], [68, 40, -209]], [[2.2, 5]], { seg: 6, up: [0, 0, 1], smooth: 3 }); }
    rsPaint(p, from, (x, y, z) => { if (Math.abs(x) > 57 && Math.min(Math.hypot(y - 27, z + 132), Math.hypot(y - 27, z - 136)) < 33) return [0.55, 0x2a211b, 1]; const n = Math.sin(x * 0.07 + y * 0.09) + Math.sin(z * 0.043 - y * 0.05 + 1) + 0.7 * Math.sin(z * 0.11 + x * 0.05), soot = knSmooth(70, 10, Math.abs(z - 90)) * knSmooth(60, 85, y); return soot > 0.35 ? [0.7 * soot, 0x231d19, 1] : n > 0.4 ? [0.62, 0x4a352a, 1] : n < -0.9 ? [0.55, 0xb0815a, 1] : null; });
    rfEarthed(p, 0x3a322b, near ? 30 : 9, near ? 8 : 3, (s, t) => { const a = s * knTau; return [Math.cos(a) * 210 * t, Math.sin(a) * 330 * t]; }, (s, t) => 0.98 * (1 - t ** 1.4), (s, t) => 3.0 * (1 - t) + 0.5);
  }
  // Turned on the lathe about a line along x at height y, place z. rows [x, radius]
  function rfTurnedX(p, y, z, rows, n) { p.on(0).grid(n, rows.length - 1, (s, t, o, i, j) => { const a = s * knTau; o.x = rows[j][0], o.y = y + Math.cos(a) * rows[j][1], o.z = z + Math.sin(a) * rows[j][1]; }, { flip: rows.at(-1)[0] > 0 }); }
  // ----- Boots that went before: a trail of prints, side by side, now and then a stumble. In snow they are deep and blue, in sand shallow -----
  function rfPrints(p) {
    const R = knRand(61), near = !p.far; if (!near) return; for (let i = 0; i < 26; i++) { const z = -760 + i * 61 + 12 * R(), k = i % 2 ? 1 : -1, x = 34 * Math.sin(z * 0.006) + k * (11 + 4 * R()), turn = k * 0.14 + 0.2 * (R() - 0.5) + 0.2 * Math.cos(z * 0.006), c = Math.cos(turn), s_ = Math.sin(turn);
      for (const [o0, L, W] of [[7, 11.5, 6.2], [-11, 6.5, 5.2]]) rfEarthed(p, knCol({ fjord: 0x9fb1c8, oasis: 0xbd9f70 }[rfLand] || 0x6f6250), 10, 3, (s, t) => { const a = s * knTau, X = Math.cos(a) * W * t, Z = Math.sin(a) * L * t + o0; return [x + X * c + Z * s_, z + Z * c - X * s_]; }, (s, t) => 0.96 - 0.55 * t ** 6, () => 1.1, (s, t) => 0.72 + 0.5 * Math.max(0, Math.sin(s * knTau)) * t); }
  }
  // Snow lies on what looks up. Runs after a thing is built: every corner between faces that look up turns white, bricks go under
  function rfSnowed(build) { return (p) => {
    build(p); if (rfLand !== "fjord") return; const n = p.P.length / 3, N = new Float32Array(n * 3), P = p.P; for (let t = 0; t < p.I.length; t += 3) { const [a, b, c] = [p.I[t], p.I[t + 1], p.I[t + 2]], u = [0, 1, 2].map((q) => P[b * 3 + q] - P[a * 3 + q]), v = [0, 1, 2].map((q) => P[c * 3 + q] - P[a * 3 + q]), m = rfX(u, v); for (const i of [a, b, c]) for (let q = 0; q < 3; q++) N[i * 3 + q] += m[q]; }
    const w = knCol(0xe9eef3); for (let i = 0; i < n; i++) { if (p.K[i * 4 + 3] === knMat.soil) continue; const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1, up = N[i * 3 + 1] / l, x = P[i * 3], z = P[i * 3 + 2], k = knSmooth(0.52, 0.78, up + 0.16 * Math.sin(x * 0.11 + z * 0.07) * Math.sin(z * 0.09)); if (k <= 0) continue; for (let q = 0; q < 3; q++) p.C[i * 4 + q] = knMix(p.C[i * 4 + q], w[q], k); if (p.K[i * 4 + 3] === knMat.wall || p.K[i * 4 + 3] === knMat.paint) p.C[i * 4 + 3] *= 1 - k; }
  }; }
  // A pole of the power line, leaning, its wires torn
  function rfPole(p) { p.on(0).use("wood", 0x6b5a47), p.tube([[0, -10, 0], [8, 300, 4], [18, 620, 8]], [13, 11, 8], { seg: p.far ? 6 : 10 }), p.at(17, 578, 8, 0, 0.3, 0.05, () => { p.box(0, 0, 0, 150, 9, 9), p.use("bone", 0xc9c4b4), [-64, -30, 30, 64].forEach((x) => p.tube([[x, 4, 0], [x, 16, 0]], 4, { seg: 7, cap: "t" })); }); p.use("bone", 0x1f1f1f); for (const [x, e] of [[-46, 0], [78, 1]]) p.tube(Array.from({ length: p.far ? 7 : 30 }, (_, i, L) => { const t = i / (p.far ? 6 : 29), u = Math.min(1, t / 0.55), r = Math.max(0, t - 0.55) / 0.45; return [x + 74 * u + 90 * r + 26 * Math.sin(r * 7 + e) * r, Math.max(1.4, 592 * (1 - u) ** 1.5), 8 + e * 10 + 60 * u ** 2 + 110 * Math.sin(r * 4.4 + e * 2) * r]; }), 1.3, { seg: 4 }); }
  // ----- The light and the ground of a war: sand without gold in it, burnt steppe, a hard winter sun. Only this layer changes them -----
  function rfWarLight() { // (called before the land is made: its table of lights is read later than this file)
    Object.assign(lnLooks.oasis, { ground: [0.80, 0.60, 0.40], key: [0xffe9c8, 4.0], sky: [0xb9cbe6, 1.70], bounce: 0xb59d7c, warm: [1.02, 1.0, 0.95], dust: 0xcdb48c, mud: 0x7a5f40 });
    Object.assign(lnLooks.caldera, { ground: [0.88, 0.62, 0.20], key: [0xffe2c0, 3.9], bounce: 0x8a7a68, dust: 0xa8977e, mud: 0x4a3c30 });
    Object.assign(lnLooks.fjord, { key: [0xfff0da, 2.9], ground: [0.92, 0.55, 0.40] });
  }
