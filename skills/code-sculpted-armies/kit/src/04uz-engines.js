  // ===== Engines in the materials of the men =====
  // The old pen (vr) still carves the bodies of siege engines and loose things. Here its flat colours become grained oak with a
  // tone for every plank, dark smithy iron, dull bronze, rough stone, hide, and team panels painted on wood. The shape is untouched.
  vr.prototype.geometry = function () {
    const V = this.vertices, B = this.base || [], n = B.length / 8, g = new li(), P = new Float32Array(V.slice(0, n * 3)), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), U = new Float32Array(n * 2), K = new Uint8Array(n * 4), X = new Uint8Array(n * 4), I = new Uint32Array(n), at = new Map();
    const spot = (v) => Math.round(V[v * 3] * 30) + "," + Math.round(V[v * 3 + 1] * 30) + "," + Math.round(V[v * 3 + 2] * 30), fract = (x) => x - Math.floor(x);
    let top = 1;
    for (let v = 0; v < n; v++) { const k = spot(v), l = at.get(k); l ? l.push(v) : at.set(k, [v]), top = Math.max(top, V[v * 3 + 1]); }
    // Triangles that share corners belong to one board: they get one tone. Large thin sheets in the army's colour are canvas, not planks
    const board = new Int32Array(n / 3).fill(-1), sum = [], area = [];
    const size = (t) => { const a = V[t * 9 + 3] - V[t * 9], b = V[t * 9 + 4] - V[t * 9 + 1], c = V[t * 9 + 5] - V[t * 9 + 2], d = V[t * 9 + 6] - V[t * 9], e = V[t * 9 + 7] - V[t * 9 + 1], f = V[t * 9 + 8] - V[t * 9 + 2]; return Math.hypot(b * f - c * e, c * d - a * f, a * e - b * d) / 2; };
    for (let t = 0; t < n / 3; t++) if (board[t] < 0) {
      const id = sum.length, stack = [t], c = B[t * 24] * 7 + B[t * 24 + 1];
      board[t] = id, area.push(0), sum.push(fract(Math.sin((V[t * 9] + V[t * 9 + 1] * 1.7 + V[t * 9 + 2] * 2.3 + c * 31) * 12.9898) * 43758.5453));
      while (stack.length) { const q = stack.pop(); area[id] += size(q); for (let j = 0; j < 3; j++) for (const w of at.get(spot(q * 3 + j))) { const o = w / 3 | 0; board[o] < 0 && Math.abs(B[o * 24] * 7 + B[o * 24 + 1] - c) < 1e-4 && (board[o] = id, stack.push(o)); } }
    }
    for (let v = 0; v < n; v++) {
      const b = v * 8, x = B[b + 5], y = B[b + 6], z = B[b + 7];
      let sx = 0, sy = 0, sz = 0;
      for (const w of at.get(spot(v))) { const j = w * 8; x * B[j + 5] + y * B[j + 6] + z * B[j + 7] > 0.6 && (sx += B[j + 5], sy += B[j + 6], sz += B[j + 7]); }
      const l = Math.hypot(sx, sy, sz) || 1, t = v - v % 3, ax = Math.abs(B[t * 8 + 5]), ay = Math.abs(B[t * 8 + 6]), az = Math.abs(B[t * 8 + 7]), p = v * 3, r = B[b], q = B[b + 1], e = B[b + 2], team = this.dyed?.[v], metal = B[b + 3] > 0.5, own = sum[board[v / 3 | 0]], grey = Math.max(r, q, e) - Math.min(r, q, e) < 0.09;
      N[v * 4] = Math.round(sx / l * 127), N[v * 4 + 1] = Math.round(sy / l * 127), N[v * 4 + 2] = Math.round(sz / l * 127);
      const sheet = team && area[board[v / 3 | 0]] > 260, gold = (metal || r > 0.42 && q > r * 0.52 && q < r * 0.86) && r > e * 2.1, wood = !team && !metal && !gold && r > q * 1.15 && q > e * 1.05 && r < 0.72, stone = !team && !metal && !wood && grey, tone = 0.72 + 0.5 * own, l0_ = 0.3 * r + 0.55 * q + 0.15 * e;
      const c = team ? [0.84 + 0.22 * own, 0.84 + 0.22 * own, 0.84 + 0.22 * own] : gold ? [0.52, 0.34, 0.12] : metal ? [0.17, 0.16, 0.15] : wood ? [(0.052 + l0_ * 0.86) * tone * 1.18, (0.037 + l0_ * 0.63) * tone, (0.017 + l0_ * 0.29) * tone * 0.85] : stone ? [0.22 * tone + l0_ * 0.12, 0.21 * tone + l0_ * 0.11, 0.19 * tone + l0_ * 0.10] : [r * 0.62 * tone, q * 0.58 * tone, e * 0.5 * tone];
      for (let j = 0; j < 3; j++) C[v * 4 + j] = Math.round(Math.sqrt(knClamp(c[j] / 1.6)) * 255);
      C[v * 4 + 3] = team ? 250 : 0;
      // The grain runs along the longest side of the board
      ay > ax && ay > az ? (U[v * 2] = V[p], U[v * 2 + 1] = V[p + 2]) : ax > az ? (U[v * 2] = V[p + 1], U[v * 2 + 1] = V[p + 2]) : (U[v * 2] = V[p + 1], U[v * 2 + 1] = V[p]);
      U[v * 2] += own * 34, U[v * 2 + 1] += own * 71;
      K[v * 4 + 3] = sheet ? knMat.linen : team || wood && !gold ? knMat.wood : gold ? knMat.brass : metal ? knMat.steel : stone ? knMat.leather : knMat.leather;
      X[v * 4] = Math.round(255 * knClamp((0.70 + 0.26 * sy / l) * knMix(0.72, 1, knStep(0, top * 0.35, V[p + 1])))), X[v * 4 + 2] = 130, I[v] = v;
    }
    g.setAttribute("position", new un(P, 3)), g.setAttribute("normal", new un(N, 4, true)), g.setAttribute("color", new un(C, 4, true)), g.setAttribute("uv", new un(U, 2)), g.setAttribute("skin", new un(K, 4)), g.setAttribute("extra", new un(X, 4, true)), g.setAttribute("bold", new un(new Int8Array(n * 4), 4, true)), g.setIndex(new un(I, 1));
    return this.splitAt && (g.userData.splitAt = this.splitAt), this.missileAt && (g.userData.missileAt = this.missileAt), g.computeBoundingSphere(), g;
  };

  // ===== Siege engines in true carpentry =====
  // One unit of an engine is 2.3 cm beside a soldier: he is 77 units tall, a plank 9 wide, a beam 6 thick, a rung every 10. The names of
  // the parts (front, back, frame, engine, crown ...), their pivots, lengths and heights are those of the old models, because the
  // movements, the fall, the crew at the bar and the hits depend on them. Every part is a piece like those of the men: cut by knCut in
  // the same levels, with the same oak, hide and iron. Front is +z, the men push at -z, wheels have radius 15 and stand at x = 28.
  var engUnit = 2.3, engTimber = { vale: 0x96703f, fjord: 0x8f7a5c, dune: 0xb08a56, jade: 0x936444, japan: 0x7d664c, france: 0x9d7a4e, spain: 0xa2764a, rome: 0x74543a };
  var engShieldOf = { vale: "heater", fjord: "round", dune: "round", jade: "kite", japan: "tower", france: "heater", spain: "rodela", rome: "scutum" };
  var engLuck = (a, b = 0, c = 0) => { const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + 1.7) * 43758.5453; return x - Math.floor(x); };
  // Rivets, pegs and nails are for the close view only
  var engFine = (p) => p.level === 2 && !p.mid;
  // A squared timber from a to b, w across and h high, the edges taken off with the axe. Each one has its own tone and grain.
  function engBeam(p, a, b, w, h = w, { hex = null, mat = "wood", dye = 0, roll = 0, cut = 0.14, shade = 1, ends = 1 } = {}) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz), own = engLuck(a[0] + b[0] * 1.1, a[1] + b[1] * 1.3, a[2] + b[2] * 1.7), tone = shade * (mat === "steel" ? 0.9 + 0.2 * own : dye ? 0.86 + 0.24 * own : 0.76 + 0.46 * own);
    p.use(mat, hex ?? p.timber, dye);
    return p.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, -Math.asin(knClamp(dy / L, -1, 1)), Math.atan2(dx, dz), roll, () => {
      const x = w / 2, y = h / 2, c = engFine(p) && mat !== "steel" ? Math.min(w, h) * cut : 0, R = c ? [[c - x, -y], [x - c, -y], [x, c - y], [x, y - c], [x - c, y], [c - x, y], [-x, y - c], [-x, c - y]] : [[-x, -y], [x, -y], [x, y], [-x, y]];
      R.forEach((q, i) => { const r = R[(i + 1) % R.length], l = Math.hypot(r[0] - q[0], r[1] - q[1]); p.grid(1, 1, (s, t, o) => { o.x = knMix(q[0], r[0], s), o.y = knMix(q[1], r[1], s), o.z = (t - 0.5) * L, o.shade = tone, o.u = own * 71 + i * 9 + s * l, o.v = own * 131 + t * L; }); });
      if (ends) for (const k of xe) p.grid(1, 1, (s, t, o) => { o.x = (s - 0.5) * (w - c) * k, o.y = (t - 0.5) * (h - c), o.z = k * L / 2, o.shade = tone * 0.82, o.u = own * 17 + s * w, o.v = own * 23 + t * h; });
    });
  }
  // A flat iron band round a beam that runs from a to b, at the share t of its length
  function engBand(p, a, b, t, w, h, wide = 2.4) {
    const d = [0, 1, 2].map((i) => b[i] - a[i]), l = Math.hypot(...d), c = [0, 1, 2].map((i) => a[i] + d[i] * t);
    return engBeam(p, c.map((v, i) => v - d[i] / l * wide / 2), c.map((v, i) => v + d[i] / l * wide / 2), w + 0.9, h + 0.9, { mat: "steel", hex: knPot.black });
  }
  // Boards laid side by side from z0 to z1, across the engine from x0 to x1. No two are of one width, and the ends are not in line.
  function engFloor(p, y, x0, x1, z0, z1, { wide = 9, thick = 1.9, hole = null, seed = 0 } = {}) {
    for (let z = z0, i = 0; z < z1 - 3; i++) {
      const w = Math.min(z1 - z, wide * (0.82 + 0.36 * engLuck(i, seed, y))), m = z + w / 2, e = (n) => 1.6 * engLuck(i, n, seed), up = y + 0.35 * engLuck(i, 5, seed);
      if (hole && m > hole[2] && m < hole[3]) engBeam(p, [x0 - e(1), up, m], [hole[0], up, m], w - 0.8, thick), engBeam(p, [hole[1], up, m], [x1 + e(2), up, m], w - 0.8, thick);
      else engBeam(p, [x0 - e(1), up, m], [x1 + e(2), up, m], w - 0.8, thick);
      z += w;
    }
    return p;
  }
  // A band round the x axis: outer and inner side and both faces
  function engRing(p, n, r0, r1, x0, x1, inside = 1) {
    const at = (o, s, r, x) => { const a = s * 2 * Math.PI; o.x = x, o.y = r * Math.sin(a), o.z = r * Math.cos(a), o.u = x, o.v = a * r; };
    p.grid(n, 1, (s, t, o) => at(o, s, r1, knMix(x0, x1, t)), { flip: true });
    inside && p.grid(n, 1, (s, t, o) => at(o, s, r0, knMix(x0, x1, t)));
    return p.grid(n, 1, (s, t, o) => at(o, s, knMix(r0, r1, t), x1)).grid(n, 1, (s, t, o) => at(o, s, knMix(r0, r1, t), x0), { flip: true });
  }
  // A cartwright's wheel: nave, spokes, felloes and an iron tyre
  function engWheel(p, k) {
    const n = p.level === 2 ? 20 : p.level ? 14 : 10, m = p.level ? 8 : 6;
    p.at(k * 28, 0, 0, 0, 0, 0, () => {
      p.use("steel", 0x55575c), engRing(p, n, 13.9, 15, -2.7, 2.7, 0), p.use("wood", 0.82, 1), engRing(p, n, 10.4, 14.1, -2.4, 2.4);
      for (let i = 0; i < m; i++) { const a = i / m * 2 * Math.PI + 0.2, y = Math.sin(a), z = Math.cos(a); engBeam(p, [0, 2.6 * y, 2.6 * z], [0, 11.6 * y, 11.6 * z], 2.5, 2.1, { ends: 0, hex: knPot.ash }); }
      p.use("wood", p.timber), p.tube([[-5, 0, 0], [-2.6, 0, 0], [2.6, 0, 0], [5, 0, 0]], [3.1, 4.1, 4.1, 3.1], { seg: 9, cap: "bt" });
      p.use("steel", 0x55575c); for (const j of xe) p.tube([[j * 3.6, 0, 0], [j * 4.9, 0, 0]], 3.75, { seg: 9 }); p.tube([[k * 4, 0, 0], [k * 7.4, 0, 0]], 1.8, { seg: 7 });
      if (engFine(p)) { engBeam(p, [k * 6.4, -3, 0], [k * 6.4, 3, 0], 1, 1, { mat: "steel", hex: knPot.black }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6, y = Math.sin(a), z = Math.cos(a); engBeam(p, [k * 2.5, 12.4 * y - 1.8 * z, 12.4 * z + 1.8 * y], [k * 2.5, 12.4 * y + 1.8 * z, 12.4 * z - 1.8 * y], 0.6, 1.6, { mat: "steel", hex: knPot.black }); } }
    });
  }
  function engRope(p, points, r = 1, hex = knPot.rope) { return p.use("straw", hex).tube(points, r, { seg: 6, cap: "" }); }
  // Turns of rope round a round timber along x
  function engCoil(p, y, z, x0, x1, r) { p.use("straw", knPot.rope), p.tube(engFine(p) ? Array.from({ length: 13 }, (_, i) => [knMix(x0, x1, i / 12), y, z]) : [[x0, y, z], [x1, y, z]], engFine(p) ? Array.from({ length: 13 }, (_, i) => r + (i % 2 ? 0.75 : 0)) : r + 0.5, { seg: 9 }); }
  // An ox hide, nailed at its upper edge at y = 0, hanging down in slack folds. The skin of the legs makes the corners long.
  function engHide(p, W, H, seed) {
    const a = engLuck(seed, 1), b = engLuck(seed, 2), c = engLuck(seed, 3), hex = [0x5f4431, 0x70503a, 0x4d392c, 0x7d5f45, 0x67513f, 0x84694e][Math.floor(a * 6)], n = p.level === 2 ? 10 : 6;
    p.use("leather", hex), p.grid(n, n - 2, (s, t, o) => {
      const e = s * 2 - 1, v = 1 - t;
      o.x = e * W / 2 * (0.95 + 0.09 * Math.cos(v * 6.2) + 0.05 * Math.sin(v * 9 + a * 6)) + 0.03 * W * Math.sin(v * 5 + b * 6) * v;
      o.y = -H * v * (0.93 - 0.07 * Math.cos(e * 6.2) + 0.05 * Math.sin(e * 9 + a * 9)) - 0.6 * Math.abs(Math.sin(e * 7.5)) * (1 - v);
      o.z = 0.8 + 1.5 * Math.sin(v * 3.1) * (0.5 + 0.5 * Math.cos(e * 5 + b * 6)) + 0.9 * v * Math.sin(e * 6 + c * 6);
      o.shade = 1 + 0.30 * Math.sin(e * 3.1 + a * 7) * Math.sin(v * 4.3 + b * 7) - 0.12 * v;
    }, { thick: 0.7, back: ["leather", 0x8a6c4e, 0] });
    if (engFine(p)) { p.use("steel", knPot.black); for (let i = 0; i < 5; i++) p.ball((i / 4 - 0.5) * W * 0.88, -1.4, 1.5, 0.7, 0.7, 0.5, 5, 4); }
  }
  // The shield of his realm in the size of the men's, hung with its foot down; the face looks along ry, lean lays it on a slope
  function engShield(p, o, x, y, z, ry, { lean = 0, size = 1, roll = 0 } = {}) {
    const kind = engShieldOf[o.realm] || "heater", make = knBooks[o.realm]?.shields?.[kind] || knShield[kind] || knShield.heater, k = size / engUnit;
    p.at(x, y, z, lean, ry, roll, () => p.scaled(k, k, k, () => p.with({ uvs: 1, dirt: 0.2 }, () => p.at(0, 0, -5, 0, 0, 0, () => make(p, { horse: 0, faction: o.realm }, o.row)))));
  }
  // A strip of painted canvas nailed under a rail, cut into tongues at its lower edge: half as long as W, H deep, facing ry
  function engValance(p, x, y, W, H, ry) {
    p.at(x, y, 0, 0, ry, 0, () => p.with({ dirt: 0.3 }, () => (p.use("wool", 0.86, 1), p.grid(p.level ? 30 : 15, 3, (s, t, o) => {
      const e = s * 5, v = 1 - t, dag = Math.abs(e - Math.floor(e) - 0.5) * 2;
      o.x = (s * 2 - 1) * W, o.y = -H * v * (1 - 0.42 * dag * dag), o.z = 0.6 + 1.0 * v * Math.cos(e * 2 * Math.PI) + 0.7 * v, o.shade = 1 + 0.12 * Math.cos(e * 2 * Math.PI) * v;
    }, { thick: 0.5, back: ["wool", 0.7, 1] }))));
  }
  // A lance lashed to a post. Its flag is a part of its own (engFlag), because it turns with the wind and not with the engine
  function engLance(p, x, y0, y1, z) {
    p.use("wood", knPot.ash), p.tube([[x, y0, z], [x, y1, z]], [1.3, 1.0], { seg: 6 }), p.use("steel", knPot.steel), p.at(x, y1, z, 0, 0.6, 0, () => p.blade([[0, 0.8, 0.6], [2, 1.7, 0.5], [7, 0.1, 0.1]]));
    engFine(p) && (engRope(p, [[x + 1.4, y0 + 4, z], [x - 1.4, y0 + 5, z]], 1.5), engRope(p, [[x + 1.4, y0 + 9, z], [x - 1.4, y0 + 10, z]], 1.5));
  }
  var engFlag = (w, h) => (p, o) => knBanner(p, w, h, { picture: 2, realm: o.row, tail: w * 0.3, n: 6 });
  // The carriage: two long sills on two axles, head beams whose tenons come out at the sides, iron stirrups that hold the axles
  function engCarriage(p, l, { floor = [[-1, 1]], x = 19 } = {}) {
    for (const k of xe) {
      // The outer board of each sill is painted in the army's colour
      p.with({ dirt: 0.4 }, () => engBeam(p, [k * (x + 4), 21.4, -l + 5], [k * (x + 4), 21.4, l - 5], 1.7, 7.6, { hex: 0.78, dye: 1 }));
      engBeam(p, [k * x, 20, -l - 12], [k * x, 20, l + 12], 6.4, 8), engBeam(p, [-27, 15, k * l], [27, 15, k * l], 5, 5, { shade: 0.85 });
      engBeam(p, [-x - 5.5, 20.4, k * (l + 7.5)], [x + 5.5, 20.4, k * (l + 7.5)], 5.6, 6.2);
      for (const j of xe) {
        engBeam(p, [j * x, 18.5, k * l - 1.6], [j * x, 18.5, k * l + 1.6], 7.6, 12, { mat: "steel", hex: knPot.black }), engBand(p, [k * x, 20, -l - 12], [k * x, 20, l + 12], j > 0 ? 0.985 : 0.015, 6.4, 8, 2.2);
        engFine(p) && engBeam(p, [j * (x + 4.4), 15.6, k * (l + 7.5)], [j * (x + 4.4), 25.4, k * (l + 7.5)], 1.5, 2.2, { shade: 1.3 });
      }
    }
    for (const [a, b] of floor) engFloor(p, 25, -x - 2, x + 2, a * (l + 3), b * (l + 3), { seed: l });
  }
  // Round stones for the thrower, heaped
  function engStones(p, x, y, z, r, list = [[0, 0, 0], [1.7, 0, 0.5], [0.7, 0, 1.6], [0.8, 1.35, 0.6]]) {
    p.use("bone", 0x8b867b); for (const [a, b, c] of list) p.ball(x + a * r, y + b * r, z + c * r, r, r * 0.94, r, 8, 6, (u, v) => 1 + 0.06 * Math.sin(u * 3 + a * 5) * Math.cos(v * 7 + c));
  }

  // ----- The tower -----
  function engTower(p, o) {
    const X = (y) => knMix(23, 20, (y - 22) / 118), Z = (y) => knMix(30, 25, (y - 22) / 118);
    engCarriage(p, 32);
    // Four posts that lean together, tied by rails whose ends stand out, and stiffened with crosses
    for (const k of xe) for (const j of xe) engBeam(p, [k * X(22), 21, j * Z(22)], [k * X(140), j > 0 ? 134 : 140, j * Z(140)], 6.6, 6.6);
    for (const y of [30, 72, 115]) for (const k of xe) engBeam(p, [-X(y) - 6, y, k * Z(y)], [X(y) + 6, y, k * Z(y)], 5, 5.4), engBeam(p, [k * X(y), y - 5.2, -Z(y) - 6], [k * X(y), y - 5.2, Z(y) + 6], 5, 5);
    for (const k of xe) {
      engBeam(p, [k * (X(30) + 0.8), 29, -Z(30) + 3], [k * (X(68) + 0.8), 66, Z(68) - 3], 2.6, 4), engBeam(p, [k * (X(30) - 1.8), 29, Z(30) - 3], [k * (X(68) - 1.8), 66, -Z(68) + 3], 2.6, 4);
      // Weather boards on the upper storey, with a slit for the crossbows
      for (let i = 0; i < 4; i++) { const y = 74.6 + i * 9.6, x = k * (X(y) + 4.1), e = (n) => Z(y) + 1 + 2.4 * engLuck(i, n, k); i === 2 ? (engBeam(p, [x, y, -e(1)], [x, y, -3.4], 1.8, 9), engBeam(p, [x, y, 3.4], [x, y, e(2)], 1.8, 9)) : engBeam(p, [x, y, -e(1)], [x, y, e(2)], 1.8, 9); }
      // The breast wall on the deck: two boards and a row of mantlets with gaps to shoot through
      for (let i = 0; i < 2; i++) { const y = 122.4 + i * 9.4; engBeam(p, [k * (X(y) + 4), y, -26 - engLuck(i, 7, k) * 2], [k * (X(y) + 4), y, 27 + engLuck(i, 8, k) * 2], 1.8, 8.8); }
      for (const z of [-18, 0, 18]) engBeam(p, [k * (X(140) + 4), 135, z], [k * (X(140) + 4), 147 + 2 * engLuck(z, k), z], 12, 1.8, { roll: Math.PI / 2, hex: 0.84, dye: 1 });
      engValance(p, k * (X(116) + 5.6), 118, 22, 17, k * Math.PI / 2);
      for (const z of [-13.5, 13.5]) engShield(p, o, k * (X(130) + 7), 128, z + k, k * Math.PI / 2, { size: 0.92 });
      // The gallows that carry the ropes of the bridge
      engBeam(p, [k * 19, 112, 0], [k * 19, 156, 0], 5, 5), engBeam(p, [k * 19, 124, -17], [k * 19, 148, -2], 3.4, 3.4), p.use("steel", knPot.black), p.at(k * 15.4, 151, 1.5, 0, 0, 0, () => engRing(p, p.level === 2 ? 10 : 7, 0.6, 3, -0.9, 0.9, 0));
    }
    engBeam(p, [-23, 157.5, 0], [23, 157.5, 0], 5, 5);
    // The front: planks, and on them three rows of wet hides against fire
    for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 7.6; engBeam(p, [x, 24 - 2 * engLuck(i, 3), Z(24) + 3.9], [x, 117, Z(117) + 3.9], 7, 1.8); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 2; i++) { const y = 62 + r * 28, k = i ? 1 : -1; p.at(k * (10.6 + engLuck(r, i) * 1.5) + (r % 2 ? 1.4 : -1), y + 2 * engLuck(r, i, 4), Z(y) + 4.6 + r * 0.7 + i * 0.5, -0.043, 0, k * 0.04 * (engLuck(i, r, 9) - 0.3), () => engHide(p, 25, 36, r * 7 + i * 3 + o.row)); }
    // The ladder in the open back, through the hatch to the deck
    for (const k of xe) engBeam(p, [k * 6.8, 24, -35], [k * 6.8, 129, -14.5], 2.2, 3.4, { hex: knPot.ash });
    for (let i = 0; i < 10; i++) { const t = 0.05 + i * 0.099; engBeam(p, [-7.8, knMix(24, 129, t), knMix(-35, -14.5, t)], [7.8, knMix(24, 129, t), knMix(-35, -14.5, t)], 2, 2, { hex: knPot.ash, shade: 0.9 }); }
    engFloor(p, 118.5, -22, 22, -27, 29, { hole: [-9, 9, -25, -7], seed: 3 }), engBeam(p, [-X(136) - 5, 136, -Z(136)], [X(136) + 5, 136, -Z(136)], 3.6, 4);
    // The windlass for the bridge
    p.use("wood", p.timber), p.tube([[-17, 125, 8], [17, 125, 8]], 2.6, { seg: 8 }), engCoil(p, 125, 8, -13, -5, 3), engCoil(p, 125, 8, 5, 13, 3);
    for (const k of xe) engBeam(p, [k * 15.6, 119, 8], [k * 15.6, 129, 8], 3, 6), engBeam(p, [k * 10.5 - 1, 118.6 + (k > 0 ? 0 : 3), 8 - k * 7], [k * 10.5 - 1, 131.4 - (k > 0 ? 0 : 3), 8 + k * 7], 1.5, 1.5, { hex: knPot.ash });
    // The lance for the flag stands on the right gallows; the flag itself is the part that turns
    p.use("wood", knPot.ash), p.tube([[19, 150, 0], [19, 187, 0]], [1.3, 1], { seg: 6 }), p.use("brass", knPot.brass), p.ball(19, 188, 0, 2, 2.4, 2, 7, 5);
  }
  // Hinged at the origin, 40 long. Its under side looks at the enemy when it is up, and there it bears the arms
  function engBridge(p, o) {
    for (let i = 0; i < 4; i++) engBeam(p, [(i - 1.5) * 8.2, 0, 0.5], [(i - 1.5) * 8.2, 0, 39 + 2 * engLuck(i, 6)], 7.7, 2, i % 3 ? {} : { hex: 0.8, dye: 1 });
    for (const z of [5, 20, 35]) engBeam(p, [-17.5, -2.2, z], [17.5, -2.2, z], 2.2, 4.4, { roll: Math.PI / 2 });
    for (const k of xe) engBeam(p, [k * 12, 0.4, 36], [k * 12, 0.4, 44], 2.4, 1.2, { mat: "steel", hex: knPot.black }), engBeam(p, [k * 12, 0.6, 43.4], [k * 12, -5, 45], 2, 1.2, { mat: "steel", hex: knPot.black }), p.use("steel", knPot.black), p.at(k * 15.4, 1.6, 35, 0, Math.PI / 2, 0, () => engRing(p, 8, 1.2, 2.1, -0.5, 0.5));
    engShield(p, o, 0, -4.6, 19.5, 0, { lean: Math.PI / 2, size: 1.12 });
  }
  var engBridgeAt = [0, 120, 32], engPulley = [153, 2];
  // One unit long: the movement stretches it from the pulley to the end of the bridge
  function engBridgeRopes(p) { for (const k of xe) engRope(p, [[k * 15.4, 0, 0], [k * 15.4, 0, 1]], 0.95); }
  function engTowerFlag(p, o) { p.at(0, 31, 0, 0, 0, 0, () => engFlag(48, 31)(p, o)); }

  // ----- The ram under its roof -----
  var engRoof = { ridge: 73, eave: 46, out: 29 };
  function engRam(p, o) {
    const { ridge, eave, out } = engRoof, lean = Math.atan2(out, ridge - eave), up = (k, t) => [k * out * t, ridge - (ridge - eave) * t];
    engCarriage(p, 32, { floor: [[-1.18, -0.62], [0.72, 1.18]] });
    for (const z of [-34, 0, 34]) {
      for (const k of xe) { engBeam(p, [k * 19, 22, z], [k * 17.6, 54, z], 5.6, 5.6), engBeam(p, [k * 1, ridge - 2.6, z], [k * (out + 3), eave - 5.4, z], 3.6, 4.4), z && engBeam(p, [k * 18.6, 28, z * 0.94], [k * 18, 50, z * 0.42], 3, 3.4); }
      engBeam(p, [-22, 53, z], [22, 53, z], 4.4, 5), engBeam(p, [0, 54, z], [0, ridge - 4, z], 4, 4);
    }
    for (const k of xe) engBeam(p, [k * 17.8, 49, -45], [k * 17.8, 49, 45], 4.6, 5);
    engBeam(p, [0, ridge - 1, -47], [0, ridge - 1, 47], 5, 5.4), engBeam(p, [0, ridge + 2.2, -45], [0, ridge + 2.2, 45], 7.4, 2.4, { hex: 0.82, dye: 1 });
    for (const k of xe) {
      // Boards from the ridge to the eaves, the lowest painted in the army's colour
      for (let i = 0; i < 4; i++) { const [x, y] = up(k, 0.14 + i * 0.245), e = (n) => 43 + 2.6 * engLuck(i, n, k); p.at(x + k * 1.4, y + 1.6, 0, 0, 0, -k * (Math.PI / 2 - lean), () => engBeam(p, [0, 0, -e(1)], [0, 0, e(2)], 9.2, 1.7, i > 1 ? { hex: 0.8, dye: 1 } : {})); }
      // Wet hides over them, two rows like tiles. A bare strip is left at the front
      for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const [x, y] = up(k, r ? 0.02 : 0.40); p.at(x + k * (2.2 + r * 0.5), y + 2.6 + r * 0.6, (i - 1) * 26 - 3 + 3 * engLuck(i, r, k), -lean, k * Math.PI / 2, 0.05 * (engLuck(r, i, k + 4) - 0.5), () => engHide(p, 28, r ? 19 : 14, i * 5 + r * 2 + k + o.row * 3)); }
      for (const z of [-24, 3, 30]) { const [x, y] = up(k, 0.56); engShield(p, o, x + k * 4.4, y + 4.4, z, k * Math.PI / 2, { lean: -lean, size: 0.98 }); }
    }
    for (const z of [-26, 26]) p.use("steel", knPot.black), engBeam(p, [-3.4, ridge - 0.6, z], [3.4, ridge - 0.6, z], 3, 7.4, { mat: "steel", hex: knPot.black });
    engLance(p, -20, 30, 116, -37);
  }
  // The slings turn about the ridge, 30 above the middle of the trunk
  var engHang = 30;
  function engSling(p) {
    for (const k of xe) engRope(p, [[k * 2.8, 2, -1.4], [k * 8.4, 2 - engHang * 0.72, -1.4], [k * 9.8, -engHang, -1.4], [k * 6.6, -engHang - 7.6, -1.4], [0, -engHang - 10.2, -1.4]], 1.05), engRope(p, [[k * 2.8, 2, 1.4], [k * 8.4, 2 - engHang * 0.72, 1.4], [k * 9.8, -engHang, 1.4], [k * 6.6, -engHang - 7.6, 1.4], [0, -engHang - 10.2, 1.4]], 1.05);
  }
  function engTrunk(p, o) {
    p.use("wood", p.timber), p.tube([[0, 0, -50], [0, 0, -46], [0, 0, 0], [0, 0, 53]], [7.4, 8.2, 8.7, 9.2], { seg: 11 });
    for (const z of [-42, -20, 20, 38]) p.use("steel", knPot.black), p.tube([[0, 0, z - 1.6], [0, 0, z + 1.6]], 9.6, { seg: 11, cap: "bt" });
    for (const z of [-46, -36]) engBeam(p, [-17, 0, z], [17, 0, z], 2.2, 2.2, { hex: knPot.ash });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, x = Math.cos(a) * 9.4, y = Math.sin(a) * 9.4; engBeam(p, [x, y, 36], [x, y, 56], 3, 1, { mat: "steel", hex: 0x55575c, roll: a - Math.PI / 2 }); }
    if (o.realm === "rome" || o.realm === "spain") {
      // Aries: the head of a ram in bronze
      const m = ["brass", 0xa2743a]; p.use(...m), p.tube([[0, 0, 51], [0, 1.6, 58], [0, 0.6, 65], [0, -3.4, 72], [0, -4.6, 75]], [[10.4, 10.4], [10, 10.6], [8, 9.4], [6.2, 6.6], [4.4, 4.6]], { seg: 11 });
      for (const k of xe) p.use("brass", 0x8a6030), p.tube(Array.from({ length: 11 }, (_, i) => { const a = -0.9 - i * 0.52, r = 8.6 - i * 0.55; return [k * (6 + i * 0.75), 5 + Math.sin(a) * -r - 1, 58 + Math.cos(a) * -r * 0.9 + 4]; }), Array.from({ length: 11 }, (_, i) => 3.3 - i * 0.25), { seg: 7 }), engFine(p) && (p.use("steel", knPot.black), p.ball(k * 6.4, 3.4, 67, 1.1, 1.1, 1.1, 6, 4));
    } else {
      // An iron cap forged to a blunt four-sided point
      p.use("steel", 0x6a6d72), p.tube([[0, 0, 50], [0, 0, 60], [0, 0, 60], [0, 0, 66], [0, 0, 74]], [10.4, 10.9, 10.9, 8.6, 2], { seg: 11 });
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, x = Math.cos(a), y = Math.sin(a); engBeam(p, [x * 10.6, y * 10.6, 59], [x * 2, y * 2, 74.6], 2.4, 1.4, { mat: "steel", hex: knPot.iron, roll: 0 }); }
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, x = Math.cos(a), y = Math.sin(a); p.use("steel", knPot.iron), p.ball(x * 10.6, y * 10.6, 55, 1.8, 1.8, 1.8, 6, 4); }
    }
  }

  // ----- The trebuchet: posts and arches fold, the arm swings, the weight hangs -----
  function engTrebuchet(p, o) {
    engCarriage(p, 32, { floor: [[-1.22, -0.72], [0.72, 1.2]] });
    // Windlass at the back that hauls the arm down
    p.use("wood", p.timber), p.tube([[-18, 33, -40], [18, 33, -40]], 3, { seg: 8 }), engCoil(p, 33, -40, -8, 8, 3.4);
    for (const k of xe) engBeam(p, [k * 16, 24, -40], [k * 16, 38, -40], 4, 7), [0, 1].forEach((i) => { const a = 0.5 + i * Math.PI / 2; engBeam(p, [k * 20.5, 33 - 10 * Math.sin(a), -40 - 10 * Math.cos(a)], [k * 20.5, 33 + 10 * Math.sin(a), -40 + 10 * Math.cos(a)], 1.6, 1.6, { hex: knPot.ash }); }), [-9, 9].forEach((z) => engShield(p, o, k * 25.5, 27, z, k * Math.PI / 2, { size: 0.78, lean: -0.3 }));
    engStones(p, -13, 30, 30, 4.6);
  }
  function engTrebuchetPost(p) {
    for (const k of xe) { const a = [k * 16, -1, 0], b = [k * 16, Cs.lower + 1, 0]; engBeam(p, a, b, 7, 7), engBand(p, a, b, 0.86, 7, 7, 3), p.use("steel", knPot.iron), p.tube([[k * 11, Cs.lower, 0], [k * 21.5, Cs.lower, 0]], 2.4, { seg: 8 }); }
    engBeam(p, [-20, 4, 0], [20, 4, 0], 5, 5);
  }
  function engTrebuchetArch(p) {
    for (const k of xe) { const a = [k * 16, -2, 0], b = [k * 16, Cs.upper, 0]; engBeam(p, a, b, 6.4, 6.4), engBand(p, a, b, 0.94, 6.4, 6.4, 3), engBand(p, a, b, 0.10, 6.4, 6.4, 3), engBeam(p, [k * 19.6, 12, -1.6], [k * 19.6, 32, 1.6], 1.4, 3.4, { shade: 1.15 }); }
  }
  function engTrebuchetCrown(p) {
    p.use("steel", knPot.black), p.tube([[-23, 0, 0], [23, 0, 0]], 2.6, { seg: 8 });
    for (const k of xe) engBeam(p, [k * 16, -6, 0], [k * 16, 5, 0], 8.4, 11), engBeam(p, [k * 16, 5, -6], [k * 16, 5, 6], 9, 1.6, { mat: "steel", hex: knPot.black }), p.use("steel", knPot.iron), p.tube([[k * 21, 0, 0], [k * 23.6, 0, 0]], 4, { seg: 8 });
  }
  function engTrebuchetArm(p) {
    const b = Cs.basket, w = Cs.weight;
    // A long spar, fished with a second one near the pivot, lashed with rope and iron
    engBeam(p, [0, 0, -26], [0, 0, w + 4], 8, 10), engBeam(p, [0, 0.6, -58], [0, 0.4, -24], 6.6, 7.4), engBeam(p, [0, 1, -b - 3], [0, 0.6, -56], 4.8, 5.2), engBeam(p, [0, 7, -30], [0, 7, 18], 5, 4.4);
    for (const z of [-28, -20, 14]) engBeam(p, [0, 1.6, z - 1.8], [0, 1.6, z + 1.8], 9.4, 14.6, { mat: "straw", hex: knPot.rope }); for (const z of [-57, -42]) engBeam(p, [0, 0.6, z - 1.6], [0, 0.6, z + 1.6], 7.6, 8.6, { mat: "straw", hex: knPot.rope });
    engBeam(p, [0, 0, -5], [0, 0, 5], 9.6, 12.4, { mat: "steel", hex: knPot.black }), engBand(p, [0, 0, 0], [0, 0, w + 4], 0.93, 8, 10, 6), engBand(p, [0, 1, -b - 3], [0, 1, -56], 0.04, 4.8, 5.2, 3);
    p.use("steel", knPot.iron), p.tube([[-10, 0, w], [10, 0, w]], 1.7, { seg: 7 }), p.tube([[0, 1, -b - 2], [0, 3, -b - 7]], [1.2, 0.7], { seg: 5 });
  }
  // The box of stones hangs under its bolt
  function engTrebuchetWeight(p, o) {
    for (const k of xe) engBeam(p, [k * 9, -6, 0], [k * 9, 2.4, 0], 1.4, 5, { mat: "steel", hex: knPot.black });
    for (let i = 0; i < 3; i++) for (const k of xe) engBeam(p, [-11.5, -20.6 + i * 7, k * 10], [11.5, -20.6 + i * 7, k * 10], 1.8, 6.6), engBeam(p, [k * 11, -20.6 + i * 7, -10], [k * 11, -20.6 + i * 7, 10], 1.8, 6.6);
    engBeam(p, [0, -24, -10.6], [0, -24, 10.6], 23, 2); for (const k of xe) for (const j of xe) engBeam(p, [k * 11.6, -25.4, j * 6], [k * 11.6, -2, j * 6], 1.2, 2.6, { mat: "steel", hex: knPot.black });
    p.use("bone", 0x77736a); for (let i = 0; i < 7; i++) p.ball(((i * 7) % 5 - 2) * 3.8, -4.6 + (i % 2), ((i * 3) % 4 - 1.5) * 4.6, 4.4, 3.8, 4.4, 7, 5);
    for (const k of xe) engShield(p, o, 0, -12.6, k * 12.6, k > 0 ? 0 : Math.PI, { size: 0.6 });
  }
  // The sling: a leather pouch between two ropes under the end of the arm
  function engTrebuchetPouch(p) {
    for (const k of xe) engRope(p, [[k * 0.8, 1, 0], [k * 6, -7, 0], [k * 8, -11, 0]], 0.85);
    p.use("leather", knPot.leather), p.grid(8, 6, (s, t, o) => { const a = s * 2 - 1, b = t * 2 - 1; o.x = a * 8.4, o.z = b * 6, o.y = -11 - 5.4 * (1 - a * a) * (1 - 0.25 * b * b); }, { thick: 0.8, flip: true });
  }
  function engTrebuchetFoot(p) {
    for (const z of [-Cs.half, Cs.half]) engBeam(p, [0, 0, z], [14, -9.6, z], 4, 4.6), engBeam(p, [15.5, -12, z - 10], [15.5, -12, z + 10], 9, 4.4), engFine(p) && (engBand(p, [0, 0, z], [14, -9.6, z], 0.8, 4, 4.6, 2));
  }
  function engTrebuchetFlag(p, o) { engLance(p, 0, 6, 82, 0); }

  // ----- Stone throwers that live by twisted rope -----
  function engSkein(p, y, z, r, x) {
    p.use("straw", knPot.rope), p.tube([[-x, y, z], [-x * 0.3, y, z], [x * 0.3, y, z], [x, y, z]], [r, r * 0.8, r * 0.8, r], { seg: 9 });
    for (const k of xe) { p.use("steel", knPot.black), p.tube([[k * (x + 2.4), y, z], [k * (x + 4.6), y, z]], r + 1.6, { seg: 9 }), engBeam(p, [k * (x + 5.6), y - r - 3.4, z - 2], [k * (x + 5.6), y + r + 3.4, z + 2], 1.6, 2, { mat: "steel", hex: knPot.iron }); }
  }
  function engBowl(p, y, z, r) {
    p.use("wood", p.timber), p.loft([[y, r * 0.5, r * 0.5, r * 0.5, z], [y + r * 0.35, r * 0.92, r * 0.92, r * 0.92, z], [y + r * 0.62, r, r, r, z]], { seg: 12, thick: 1.4, cap: "b" }), p.use("steel", knPot.black), p.loft([[y + r * 0.46, r * 1.03, r * 1.03, r * 1.03, z], [y + r * 0.64, r * 1.06, r * 1.06, r * 1.06, z]], { seg: 12, thick: 0.6 });
  }
  function engDrum(p, y, z) {
    p.use("wood", p.timber), p.tube([[-18, y, z], [18, y, z]], 2.5, { seg: 8 }), engCoil(p, y, z, -6, 6, 2.9);
    for (const k of xe) engBeam(p, [k * 20.5, y - 7, z - 5], [k * 20.5, y + 7, z + 5], 1.5, 1.5, { hex: knPot.ash }), engBeam(p, [k * 20.5, y + 5, z - 7], [k * 20.5, y - 5, z + 7], 1.5, 1.5, { hex: knPot.ash }), engBeam(p, [k * 15.6, y - 4, z], [k * 15.6, y + 4, z], 3, 5);
  }
  function engSacking(p, y, z, x, r) { p.use("linen", 0x9a8458), p.tube([[-x, y, z], [-x * 0.9, y, z], [-x * 0.4, y, z], [x * 0.3, y, z], [x * 0.9, y, z], [x, y, z]], [r * 0.6, r, r * 1.08, r, r * 1.04, r * 0.6], { seg: 9 }); for (const k of [-0.62, 0, 0.62]) engRope(p, [[k * x - 0.8, y, z], [k * x + 0.8, y, z]], r * 1.14); }
  // A breastwork of upright boards, painted in turn, leaning from z0 at the foot to z1 at the top
  function engMantlet(p, y0, y1, z0, z1) {
    for (let i = 0; i < 5; i++) engBeam(p, [(i - 2) * 8.6, y0, z0], [(i - 2) * 8.6, y1 + 1.8 * engLuck(i, 4), z1], 8.1, 1.7, { hex: i % 2 ? 0xc2b48e : 0.8, dye: i % 2 ? 0 : 1 });
    const t = 0.36; engBeam(p, [-22, knMix(y0, y1, t), knMix(z0, z1, t) - 2.2], [22, knMix(y0, y1, t), knMix(z0, z1, t) - 2.2], 2.6, 3);
  }
  function engMangonel(p, o) {
    engCarriage(p, 24, { floor: [[-1.25, -0.75], [0.62, 1.2]] });
    for (const k of xe) { engBeam(p, [k * 19, 27, -17], [k * 19, 27, 17], 6, 7), engBeam(p, [k * 19, 34, -7], [k * 19, 34, 7], 6.4, 15), engBeam(p, [k * 19, 23, 16], [k * 19, 57, 16], 5.6, 5.6), engBeam(p, [k * 19, 28, -16], [k * 19, 50, 13], 4, 4.6), engBand(p, [k * 19, 23, 16], [k * 19, 57, 16], 0.9, 5.6, 5.6, 3), engShield(p, o, k * 25.5, 27, 0, k * Math.PI / 2, { size: 0.78, lean: -0.3 }); }
    engBeam(p, [-24, 54, 16], [24, 54, 16], 6, 6), engSacking(p, 53, 11.6, 13, 4), engSkein(p, 34, 0, 5.4, 15), engDrum(p, 30, -30), engStones(p, 6, 29.5, 24, 3.6), engMantlet(p, 23, 40, 35, 31), engLance(p, -19, 40, 100, 20);
  }
  function engMangonelArm(p) { engBeam(p, [0, 0, 6], [0, 0.6, -27], 6, 6.6), engBand(p, [0, 0, 6], [0, 0.6, -27], 0.45, 6, 6.6, 3), engBand(p, [0, 0, 6], [0, 0.6, -27], 0.82, 6, 6.6, 2.4), engBowl(p, 2, -32, 12); }
  function engMangonelLoad(p) { engStones(p, -3.6, 8.6, -34.6, 4.6, [[0, 0, 0], [1.6, 0.1, 0.1], [0.8, 0.2, 1.2], [0.8, 1.1, 0.4]]); }
  function engOnager(p, o) {
    engCarriage(p, 24, { floor: [[-1.25, -0.7], [0.68, 1.2]] });
    for (const k of xe) {
      // Two frames like the letter A carry the twisted rope; before them the beam that stops the arm
      engBeam(p, [k * 19, 22, -23], [k * 16, 56, -1], 5.4, 5.8), engBeam(p, [k * 19, 22, 20], [k * 16, 56, 1], 5.4, 5.8), engBeam(p, [k * 17, 53, -6], [k * 17, 53, 6], 7, 13), engBeam(p, [k * 18.6, 34, -16], [k * 18.4, 34, 15], 3.6, 4);
      engBeam(p, [k * 19.4, 22, 24], [k * 19.4, 70, 21], 5.6, 5.6), engBeam(p, [k * 19, 27, 5], [k * 19.2, 58, 19], 4, 4.4), engBand(p, [k * 19.4, 22, 24], [k * 19.4, 70, 21], 0.93, 5.6, 5.6, 3), engShield(p, o, k * 25.5, 28, 0, k * Math.PI / 2, { size: 0.78, lean: -0.3 });
    }
    engBeam(p, [-25, 66, 21], [25, 66, 21], 6.4, 6.6), engSacking(p, 65, 16.4, 13, 4.4), engSkein(p, 53, 0, 5.2, 12), engDrum(p, 31, -30), engMantlet(p, 23, 41, 35, 31), engLance(p, -19.4, 58, 108, 24);
  }
  function engOnagerArm(p) { const a = [0, 0, 16], b = [0, 0, -54]; engBeam(p, [0, 0, -18], [0, 0, 16], 7, 8.4), engBeam(p, b, [0, 0, -16], 5.4, 6), engBand(p, a, b, 0.24, 7, 8.4, 4), engBeam(p, [0, 0, -21], [0, 0, -14], 8, 9.2, { mat: "straw", hex: knPot.rope }), engBand(p, a, b, 0.9, 5.4, 6, 2.4), engBowl(p, 2, -60, 13); }
  function engOnagerLoad(p) { p.use("bone", 0x8b867b), p.ball(0, 11, -60, 8.4, 8, 8.4, 11, 8, (u, v) => 1 + 0.05 * Math.sin(u * 3 + 1) * Math.cos(v * 7)); }

  // ----- Bolt throwers: two bundles of twisted cord, two arms, one string. k is the size: 1 the ballista, 0.74 the scorpion -----
  function engBolter(p, o, k, l) {
    engCarriage(p, l, { floor: k > 0.9 ? [[-1.25, -0.8], [0.8, 1.25]] : [[-1.2, -0.8]] });
    const y = 33, z = 30 * k, X = 12.5 * k + 1, tip = [k > 0.9 ? 51 : 35, y + 3, k > 0.9 ? 12 : 8], end = k > 0.9 ? -40 : -31;
    engBeam(p, [0, 22, 2], [0, y - 3, 2], 9, 9), engBeam(p, [-19, 24, 2], [19, 24, 2], 6, 6); for (const j of xe) engBeam(p, [0, y - 6, 2 + j * 3], [0, 24, 2 + j * 17 * k], 4, 4.4), engBeam(p, [j * 17, 25, 2], [j * 3, y - 4, 2], 3.6, 4);
    engBeam(p, [0, y, end], [0, y, z + 8], 9 * k + 1, 6), engBeam(p, [0, y + 3.6, end + 4], [0, y + 3.6, z + 9], 4.6, 1.6, { shade: 1.2 });
    for (const j of xe) {
      // The spring frame: two plates, two cheeks, the cord between them, held by bronze washers
      for (const h of [y - 12 * k, y + 13 * k]) engBeam(p, [j * (X - 7 * k), h, z], [j * (X + 8 * k), h, z], 9 * k, 3), engBeam(p, [j * (X - 6.6 * k), h, z - 4.8 * k], [j * (X + 7.6 * k), h, z - 4.8 * k], 0.7, 3.2, { mat: "steel", hex: knPot.black });
      for (const e of xe) engBeam(p, [j * X + e * 6.4 * k, y - 12 * k, z + (e === j ? 0 : 1.5)], [j * X + e * 6.4 * k, y + 13 * k, z + (e === j ? 0 : 1.5)], 2.6 * k, 7 * k);
      p.use("straw", 0xa38e62), p.tube([[j * X, y - 14 * k, z], [j * X, y + 15 * k, z]], 3.4 * k, { seg: 9 }); for (const h of [y - 14.6 * k, y + 15.6 * k]) p.use("brass", knPot.bronze), p.tube([[j * X, h - 1.2, z], [j * X, h + 1.2, z]], 4.2 * k, { seg: 9 });
      // The arm, thick at the cord and thin at the string
      p.use("wood", knPot.ash), p.tube([[j * X, y + 1, z], [j * knMix(X, tip[0], 0.5), y + 2, knMix(z, tip[2], 0.36)], tip.map((v, i) => i ? v : j * v)], [[2.6 * k, 3.2 * k], [2.4 * k, 2.8 * k], [1.4 * k, 1.8 * k]], { seg: 7 });
      engRope(p, [tip.map((v, i) => i ? v : j * v), [0, y + 5.4, -19 * k]], 0.8, 0xc2b189), k > 0.9 && engShield(p, o, j * 25.5, 25, 0, j * Math.PI / 2, { size: 0.76, lean: -0.3 });
    }
    // Slider lock and windlass with four spokes
    engBeam(p, [0, y + 5.6, -19 * k - 4], [0, y + 5.6, -19 * k], 4, 3, { mat: "steel", hex: knPot.iron }), p.use("wood", p.timber), p.tube([[-9 * k, y, end + 2], [9 * k, y, end + 2]], 2.2, { seg: 8 });
    for (const j of xe) for (let i = 0; i < 2; i++) { const a = 0.6 + i * Math.PI / 2; engBeam(p, [j * 9.6 * k, y - 8 * Math.sin(a) * k, end + 2 - 8 * Math.cos(a) * k], [j * 9.6 * k, y + 8 * Math.sin(a) * k, end + 2 + 8 * Math.cos(a) * k], 1.4, 1.4, { hex: knPot.ash }); }
    engLance(p, -19, 26, k > 0.9 ? 100 : 94, -l - 4);
  }
  function engBolt(p, k) {
    p.use("wood", knPot.ash), p.tube([[0, 3.6, -24 * k], [0, 3.6, 40 * k]], 1.5, { seg: 6 }), p.use("steel", knPot.steel), p.at(0, 3.6, 40 * k, Math.PI / 2, 0, 0, () => p.blade([[-3, 1.4, 1.2], [2, 3.6, 1.4], [6, 2.4, 1.2], [13, 0.1, 0.1]]));
    for (let i = 0; i < 3; i++) p.at(0, 3.6, -20 * k, 0, 0, i * 2.094 + Math.PI / 2, () => { p.use("wool", 1, 1), p.grid(1, 3, (s, t, o) => { o.x = 0, o.y = 1 + s * 4.6 * Math.sin(Math.PI * Math.min(0.96, 0.12 + t * 0.8)), o.z = t * 15; }, { thick: 0.5 }); });
  }

  // ----- Gunpowder -----
  function engBombard(p, o) {
    engCarriage(p, 24);
    for (const k of xe) { engBeam(p, [k * 16.4, 30, -25], [k * 16.4, 30, 22], 6, 9), engBeam(p, [k * 16.4, 39, -9], [k * 16.4, 39, 15], 5.8, 9.4), engBand(p, [k * 16.4, 39, -9], [k * 16.4, 39, 15], 0.12, 5.8, 9.4), engBand(p, [k * 16.4, 39, -9], [k * 16.4, 39, 15], 0.88, 5.8, 9.4), engShield(p, o, k * 25.5, 30, 0, k * Math.PI / 2, { size: 0.8, lean: -0.3 }); }
    engBeam(p, [-19, 30, -20], [19, 30, -20], 8, 6), engBeam(p, [-10, 29, 17], [10, 29, 17], 6, 5); // Ropes over the barrel, from cheek to cheek, close to the iron: it lies tilted, so its middle is higher in front
    for (const [z, r] of [[-17, 13.2], [6, 17]]) { const y = 37 + z * 0.255; for (const e of [-1, 1]) engRope(p, Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i / 8 * 1.16 - 0.08); return [r * Math.cos(a), y + r * Math.sin(a), z + e - 0.25 * r * Math.sin(a)]; }), 0.95); }
    p.use("bone", 0x8b867b); for (const [x, z] of [[-12, 30], [-3, 31], [6, 30], [-7.6, 24.6]]) p.ball(x, 30.6, z, 4.6, 4.6, 4.6, 9, 7);
    engLance(p, -19, 28, 98, -30);
  }
  function engBombardBarrel(p, o) {
    p.at(0, 0, 0, -0.25, 0, 0, () => {
      const m = o.realm === "jade" ? ["brass", 0x8d6532] : ["steel", 0x4b4d52], hoop = o.realm === "jade" ? ["brass", 0xa87a3e] : ["steel", 0x65686e];
      // A narrow chamber and a wide barrel of welded staves, held by hoops
      p.use(...m), p.tube([[0, 0, -33], [0, 0, -31], [0, 0, -10]], [8.6, 10.4, 10.8], { seg: 14 }), p.tube([[0, 0, -10], [0, 0, 42]], [15, 14], { seg: 14, cap: "b" });
      p.use(...hoop); for (const z of [-29, -21, -13]) p.tube([[0, 0, z - 1.5], [0, 0, z + 1.5]], 12, { seg: 14 }); for (const z of [-6, 2, 10, 18, 26, 34]) p.tube([[0, 0, z - 1.5], [0, 0, z + 1.5]], 15.8, { seg: 14 });
      p.at(0, 0, 0, 0, -Math.PI / 2, 0, () => { p.use(...hoop), engRing(p, 14, 9.4, 16.8, 39, 43.4); }), p.use("leather", 0x0d0c0b), p.tube([[0, 0, 33], [0, 0, 34]], 10, { seg: 14 });
      p.use(...hoop), p.tube([[-22, 0, 3], [22, 0, 3]], 4, { seg: 9 }); for (const k of xe) p.at(k * 11, 13.4, 12, 0, 0, 0, () => p.at(0, 0, 0, 0, Math.PI / 2, 0, () => engRing(p, 9, 2.2, 3.6, -0.8, 0.8)));
    });
  }
  function engOrgan(p, o) {
    engCarriage(p, 24);
    for (const k of xe) { engBeam(p, [k * 21, 27, -22], [k * 21, 27, 22], 4, 5), engBeam(p, [k * 21, 28, 0], [k * 21, 46, 0], 5, 9), engBeam(p, [k * 21, 28, -14], [k * 21, 43, -1], 3.6, 4), engBeam(p, [k * 21, 28, 14], [k * 21, 43, 1], 3.6, 4), p.use("steel", knPot.black), p.tube([[k * 17, 38, 0], [k * 25, 38, 0]], 3, { seg: 8 }); }
    // A sloping mantlet of painted boards shelters the gunners; the mouths look out over it
    engMantlet(p, 25, 41, 30, 24);
    for (const k of xe) engShield(p, o, k * 27, 28, 0, k * Math.PI / 2, { size: 0.78, lean: -0.3 });
    engBeam(p, [-15, 30, -24], [15, 30, -24], 9, 8), engLance(p, -19, 28, 98, -30);
  }
  function engOrganGuns(p) {
    p.at(0, 0, 0, -0.17, 0, 0, () => {
      engBeam(p, [0, -4.6, -21], [0, -4.6, 24], 36, 2.4), engBeam(p, [-18.4, -1, -21], [18.4, -1, -21], 4, 8);
      for (let i = 0; i < 7; i++) { const x = (i - 3) * 5.2, z = 38 - Math.abs(i - 3) * 1.6; p.use("steel", 0x5a5d62), p.tube([[x, 0, -19], [x, 0, z]], [2.6, 2.2], { seg: 8, cap: "b" }), p.use("steel", 0x74777d), p.tube([[x, 0, z - 3], [x, 0, z]], 2.9, { seg: 8 }), p.use("leather", 0x0d0c0b), p.tube([[x, 0, z - 0.4], [x, 0, z + 0.15]], 1.6, { seg: 7 }); }
      for (const z of [-14, 4, 20]) engBeam(p, [-19.4, 2.4, z], [19.4, 2.4, z], 2.6, 1.6, { mat: "steel", hex: knPot.black });
    });
  }

  // What every engine is made of: [name of the part, parent, x, y, z, builder]. The heights of "engine" are those of the old models.
  var engParts = {
    ram: () => [["frame", 0, 0, 0, 0, engRam], ["slingA", "frame", 0, 39 + engHang, -26, engSling, "sling"], ["slingB", "frame", 0, 39 + engHang, 26, engSling, "sling"], ["engine", 0, 0, 39, 0, engTrunk], ["flag", "frame", -20, 114.5, -37, engFlag(44, 29)]],
    siegeTower: () => [["frame", 0, 0, 0, 0, engTower], ["bridge", "frame", ...engBridgeAt, engBridge], ["bridgeRopes", "frame", 0, ...engPulley, engBridgeRopes], ["engine", 0, 19, 154, 0, engTowerFlag]],
    trebuchet: () => [["frame", 0, 0, 0, 0, engTrebuchet], ["standard", "frame", 24, 17, -32, engTrebuchetFlag], ["flag", "standard", 0, 80.5, 0, engFlag(44, 29)], ["crown", "frame", 0, Cs.raised, 0, engTrebuchetCrown], ["frontPost", "frame", 0, Cs.base, Cs.half, engTrebuchetPost, "post"], ["rearPost", "frame", 0, Cs.base, -Cs.half, engTrebuchetPost, "post"], ["frontArch", "frame", 0, Cs.raised, 0, engTrebuchetArch, "arch"], ["rearArch", "frame", 0, Cs.raised, 0, engTrebuchetArch, "arch"], ["engine", 0, 0, Cs.raised, 0, engTrebuchetArm], ["basket", "engine", 0, 0, -Cs.basket, engTrebuchetPouch], ["basketLoad", "basket", 0, 0, 0, (p) => { p.use("bone", 0x8b867b), p.ball(0, -10.4, 0, 5.4, 5.2, 5.4, 10, 7); }], ["counterweight", "engine", 0, 0, Cs.weight, engTrebuchetWeight], ["rightBrace", 0, 33, 15, 0, engTrebuchetFoot, "foot"], ["leftBrace", 0, -33, 15, 0, engTrebuchetFoot, "foot"]],
    mangonel: () => [["frame", 0, 0, 0, 0, engMangonel], ["engine", 0, 0, 34, 0, engMangonelArm], ["load", "engine", 0, 0, 0, engMangonelLoad], ["flag", "frame", -19, 98.5, 20, engFlag(40, 26)]],
    onager: () => [["frame", 0, 0, 0, 0, engOnager], ["engine", 0, 0, 53, 0, engOnagerArm], ["load", "engine", 0, 0, 0, engOnagerLoad], ["flag", "frame", -19.4, 106.5, 24, engFlag(40, 26)]],
    ballista: () => [["frame", 0, 0, 0, 0, (p, o) => engBolter(p, o, 1, 24)], ["engine", 0, 0, 35, 0, (p) => engBolt(p, 1)], ["flag", "frame", -19, 98.5, -28, engFlag(40, 26)]],
    scorpion: () => [["frame", 0, 0, 0, 0, (p, o) => engBolter(p, o, 0.74, 18)], ["engine", 0, 0, 35, 0, (p) => engBolt(p, 0.74)], ["flag", "frame", -19, 92.5, -22, engFlag(36, 24)]],
    bombard: () => [["frame", 0, 0, 0, 0, engBombard], ["engine", 0, 0, 37, 0, engBombardBarrel], ["flag", "frame", -19, 96.5, -30, engFlag(40, 26)]],
    organCart: () => [["frame", 0, 0, 0, 0, engOrgan], ["engine", 0, 0, 38, 0, engOrganGuns], ["flag", "frame", -19, 96.5, -30, engFlag(40, 26)]],
  };
  function engPiece(key, realm, build) {
    let q = knPieces.get(key);
    const o = { realm, row: knArmsRow[realm] ?? 0 };
    // Only the frame and the wheels stand in the mud; the other parts are built round a hinge of their own
    return q || knPieces.set(key, q = { key, body: 0, beast: 1, unit: engUnit, clean: !/frame$|wheel/.test(key), build: (p) => { p.timber = engTimber[realm] ?? knPot.oak, p.uvs = engUnit, build(p, o); } }), q;
  }
  OT = function (i, e) {
    const { kind, faction: realm } = e, l = kind === "trebuchet" || kind === "ram" || kind === "siegeTower" ? 32 : kind === "scorpion" ? 18 : 24, made = {};
    for (const k of xe) Hl(i, k > 0 ? "front" : "back", knShape(engPiece("engine/wheels/" + realm, realm, (p) => { engWheel(p, -1), engWheel(p, 1); }), 1), 0, 15, k * l);
    for (const [name, to, x, y, z, build, shared] of engParts[kind]()) made[name] = Hl(to ? made[to] : i, name, knShape(engPiece(["engine", kind, realm, shared || name].join("/"), realm, build), 1), x, y, z);
    kind === "trebuchet" && made.leftBrace.rotation.set(0, ut, 0, "YXZ"), kind === "trebuchet" && made.rightBrace.rotation.set(0, 0, 0, "YXZ");
  };
  // The level of an engine follows its distance like that of a man: every part changes to the shape for it as soon as that is cut
  function engDress(d, px) {
    if (d.fall) return;
    const was = d.level ?? 1, level = px > knCloseAt * (was === 2 ? 0.94 : 1) ? 2 : px > knNearAt * (was > 1 ? 0.94 : 1) ? 3 : px < knFarAt * (was < 1 ? 1.06 : 1) ? 0 : 1;
    if (level === was && d.dressed && knShape.budget !== Infinity) return;
    d.level = level, d.dressed = true, d.skins ??= Object.values(d).filter((m) => m?.isMesh && m.geometry.userData.piece);
    for (const m of d.skins) { const q = knPieces.get(m.geometry.userData.piece); q && (m.geometry = knShape(q, level), q.cut[level] || (d.dressed = false)); }
    d.tris = d.skins.reduce((n, m) => n + m.geometry.index.count / 3, 0);
  }
  {
    // The moving parts the old models did not have
    const move = qT, fall = ZT;
    qT = function (d, dist, t, n, loco, hit, setup) {
      move(d, dist, t, n, loco, hit, setup);
      const f = d.engine;
      if (d.slingA) {
        // The trunk hangs: what goes forward also goes up, and on the march it sways
        const z = f.position.z + loco * 2.2 * Math.sin(dist * 5.5), a = Math.asin(knClamp(z / engHang, -0.95, 0.95));
        f.position.z = z, f.position.y = 39 + engHang * (1 - Math.cos(a)), d.slingA.rotation.x = d.slingB.rotation.x = -a;
      } else if (d.bridge) {
        // It falls by its own weight and strikes the wall twice; to haul it up takes two seconds
        const dt = knClamp(t - (d.bridgeTime ?? t), 0, 0.1);
        d.bridgeTime = t, d.open ??= 0, d.speed ??= 0;
        if (d.assault) { d.speed += 5.5 * dt * (0.15 + d.open), d.open += d.speed * dt, d.open > 1 && (d.open = 1, d.speed = d.speed > 0.5 ? -0.30 * d.speed : 0); } else d.speed = 0, d.open = Math.max(0, d.open - 0.5 * dt);
        const a = d.bridge.rotation.x = knMix(-1.49, 0.13, d.open), y = engBridgeAt[1] - 35 * Math.sin(a) + 1.6 * Math.cos(a) - engPulley[0], z = engBridgeAt[2] + 35 * Math.cos(a) + 1.6 * Math.sin(a) - engPulley[1];
        d.bridgeRopes.rotation.x = Math.atan2(-y, z), d.bridgeRopes.scale.z = Math.hypot(y, z);
      } else if (d.counterweight) d.counterweight.rotation.x = -f.rotation.x;
      else if (d.load) d.load.visible = n < zi || n > 0.86;
      // Every flag flies down the one wind of the world, whichever way the engine looks
      const cloth = d.bridge ? f : d.flag;
      cloth && (cloth.rotation.y = Math.atan2(-knWind.z, knWind.x) - (d.model.parent?.rotation.y || 0) + 0.10 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 4.1));
    };
    // The fall takes the axles apart: left wheel and right wheel each get their own shape
    ZT = function (d, e) {
      if (d.engine && d.front) {
        const realm = d.c.faction, level = Math.max(0, knPieces.get(d.front.geometry.userData.piece)?.cut.indexOf(d.front.geometry) ?? 1), one = xe.map((k) => [k, engPiece("engine/wheel" + k + "/" + realm, realm, (p) => engWheel(p, k))]).sort((a, b) => a[0] - b[0]).map(([, q]) => q.cut?.[level] || knCut(q, level));
        for (const m of [d.front, d.back]) bm.set(m.geometry, one);
      }
      return fall(d, e);
    };
    // What the frame carried slides off it nose first and comes to lie on the earth: how high is measured on its own shape
    const lay = XT;
    XT = function (d, e, t) {
      lay(d, e, t);
      const f = d.engine;
      if (d.bridge || d.crown || !f?.geometry) return;
      const X = /mangonel|onager/.test(d.c.kind) ? 0.03 : 0.17, Z = e.direction * 0.66, l = fi(0.17, 0.77, t);
      if (e.rest == null) {
        const at = f.geometry.attributes.position, sz = Math.sin(Z), cz = Math.cos(Z), sx = Math.sin(X), cx = Math.cos(X);
        let low = 0;
        for (let i = 0; i < at.count; i++) low = Math.min(low, cx * (sz * at.getX(i) + cz * at.getY(i)) - sx * at.getZ(i));
        e.rest = -low - 0.8;
      }
      f.rotation.x = Ut(e.engine.r.x, X, l), f.position.y = Ut(e.engine.p.y, e.rest, l) + 4 * Math.sin(ut * fi(0.79, 0.98, t));
    };
  }
