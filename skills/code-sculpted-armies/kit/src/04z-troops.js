  // ===== Soldiers on the field =====
  // Every soldier, rider and villager is a rig: a costume, a set of shared pieces (04x-roster.js), a pose (04y-motion.js)
  // and a list of bones. The batch draws the pieces; portraits and the kit stage get real meshes. Engines keep their models.

  // ----- Pieces, cut when first seen, in three levels: 2 close up, 1 the usual distance of play, 0 far away -----
  // One builder makes all three. The pen leaves out what nobody can see from there (inner sides of cloth, rivets, caps).
  // Thin gear is drawn bolder from afar, so a sword still reads as a sword when the man is sixty pixels tall. The size of
  // that is a smooth function of the height of the picture (knGrown) and the same in all levels: every piece of gear is built
  // once in true size and once twice as thick, and the shader stands between the two. So nothing jumps when a level changes.
  var knPieces = /* @__PURE__ */ new Map(), knWaiting = new Set(), knSpent = 0, knCostumes = new Map();
  // Thickness of gear above its true size when the picture is span units high: 0 none, 1 twice as thick
  var knGrown = (span) => knClamp(0.10 + (span - 8) * 0.080, 0.06, 1.85);
  // The middle level (3): the close-up without its hidden linings, and pared down to half a pixel at the distance where it is used
  var knLite = { tol: 0.3, pare: 0.6 };
  var KnLevelPen = class extends KnPen {
    // gear: a weapon. bold: 0 true size, 1 twice as thick. ways: the rows a first cut of the same piece kept, so both cuts have the same corners
    constructor(level, gear = false, bold = 0, ways = null) { super([0.4, 0.5, 1, 1][level]), this.level = Math.min(level, 2), this.mid = level === 3, this.tol = [2.6, 1.5, 0, knLite.tol][level], this.gear = gear, this.bold = bold, this.thicker = gear ? bold : 0, this.ways = ways || [], this.way = ways ? 0 : -1; }
    seg(n, least = 5) { return this.level === 2 ? Math.max(least, Math.round(n)) : Math.max(this.level ? least : Math.min(least, 4), Math.round(n * (this.level ? 0.40 : 0.34))); }
    // Away from the camera a sheet keeps only the rows and columns that change its shape or its joints by more than a fraction of a pixel
    grid(nu, nv, f, opt = {}) {
      if (!this.tol) return super.grid(nu, nv, f, opt);
      const { thick = 0, uv = null, ref = null } = opt, W = nu + 1, H = nv + 1, tol = this.tol * (this.gear || this.shaft ? 0.35 : 1), P = [], e = this.frame?.elements, fn = typeof this.bone === "function" ? this.bone : null;
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const o = { x: 0, y: 0, z: 0, shade: 1, ao: 1, flutter: null, u: null, v: null };
        f(i / nu, j / nv, o, i, j), P.push(o);
        if (fn) o.k = e ? fn(e[0] * o.x + e[4] * o.y + e[8] * o.z + e[12], e[1] * o.x + e[5] * o.y + e[9] * o.z + e[13], e[2] * o.x + e[6] * o.y + e[10] * o.z + e[14]) : fn(o.x, o.y, o.z);
      }
      const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (!uv && P[0].u == null) {
        let wide = 0, tall = 0;
        for (let j = 0; j < H; j++) { let l = 0; for (let i = 1; i < W; i++) l += gap(P[j * W + i], P[j * W + i - 1]); wide = Math.max(wide, l); }
        for (let j = 0; j < H; j++) { if (j) { let l = 0; for (let i = 0; i < W; i++) l += gap(P[j * W + i], P[(j - 1) * W + i]); tall += l / W; } for (let i = 0; i < W; i++) P[j * W + i].u = i / nu * (ref || wide), P[j * W + i].v = tall; }
      }
      // How far m lies from the line between a and b
      const off = (a, m, b) => {
        const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = x * x + y * y + z * z || 1e-9, t = knClamp(((m.x - a.x) * x + (m.y - a.y) * y + (m.z - a.z) * z) / l), d = Math.hypot(a.x + x * t - m.x, a.y + y * t - m.y, a.z + z * t - m.z);
        return m.k ? m.k[0] !== a.k[0] || m.k[1] !== a.k[1] || m.k[0] !== b.k[0] || m.k[1] !== b.k[1] ? 99 : d + 7 * Math.abs(m.k[2] - a.k[2] - (b.k[2] - a.k[2]) * t) : d;
      };
      const thin = (n, m, at) => { if (this.way >= 0) return this.ways[this.way++]; const keep = [0]; for (let a = 0, b = 2; b < n; b++) { let bad = false; for (let c = a + 1; c < b && !bad; c++) for (let q = 0; q < m && !bad; q++) bad = off(at(a, q), at(c, q), at(b, q)) > tol; bad && (keep.push(a = b - 1)); } return keep.push(n - 1), this.ways.push(keep), keep; };
      // One face only, and it must look outwards: see knFacing (04wz)
      const closed = gap(P[0], P[nu]) + gap(P[(nv >> 1) * W], P[(nv >> 1) * W + nu]) < 0.1;
      if (this.outward && thick < 1.3 && !closed) {
        let sum = 0;
        for (const [a, b] of [[0.5, 0.5], [0.2, 0.3], [0.8, 0.3], [0.2, 0.7], [0.8, 0.7]]) {
          const i = Math.min(nu - 1, a * nu | 0), j = Math.min(nv - 1, b * nv | 0), p = P[j * W + i], q = P[j * W + i + 1], r = P[(j + 1) * W + i], ux = q.x - p.x, uy = q.y - p.y, uz = q.z - p.z, vx = r.x - p.x, vy = r.y - p.y, vz = r.z - p.z, n = knSlope(this.outward, (p.x + q.x + r.x) / 3, (p.y + q.y + r.y) / 3, (p.z + q.z + r.z) / 3);
          sum += n[0] * (uy * vz - uz * vy) + n[1] * (uz * vx - ux * vz) + n[2] * (ux * vy - uy * vx);
        }
        opt = { ...opt, flip: sum < 0 };
      }
      const I = thin(W, H, (i, j) => P[j * W + i]), J = thin(H, W, (j, i) => P[j * W + i]);
      // A sheet that has lost its second face, or a thin bar that has become a strip, is as bright from behind as it was
      const lined = thick >= 1.3 || this.mid && opt.back, flat = this.mat < 32 && !lined && (thick > 0 || this.outward && !closed || closed && I.length < 4), draw = () => super.grid(I.length - 1, J.length - 1, (s, t, o, i, j) => { const p = P[J[j] * W + I[i]]; o.x = p.x, o.y = p.y, o.z = p.z, o.shade = p.shade, o.ao = p.ao, o.flutter = p.flutter, o.u = p.u, o.v = p.v; }, { ...opt, thick: lined ? thick : 0 });
      flat ? this.hang(4, draw) : draw();
      return this.sheet.I = I, this.sheet.J = J, this;
    }
    tube(points, radii, o = {}) {
      const big = Array.isArray(radii) ? Math.max(...radii.flat()) : radii;
      // A long thin rod on the back is a shaft, not a lace: without it the points of the javelins hang in the air
      const shaft = this.sign && !this.gear && big < 1.6 && points.length < 4 && Math.hypot(...points[0].map((v, i) => v - points.at(-1)[i])) > 35, k = shaft ? this.bold * 0.8 : this.thicker;
      if (this.level < 2 && big < (this.level ? 0.45 : 0.8) && !this.gear && !shaft) return this;
      if (k) { const f = (r) => r * (1 + k * knClamp(1 - (r - 3) / 6)); radii = Array.isArray(radii) ? radii.map((r) => Array.isArray(r) ? r.map(f) : f(r)) : f(radii); }
      this.shaft = shaft, super.tube(points, radii, this.level < 2 && big < 2.4 && o.cap === undefined ? { ...o, cap: "" } : o), this.shaft = false;
      return this;
    }
    ball(x, y, z, rx, ry = rx, rz = rx, nu, nv, bump) {
      if (this.level < 2 && Math.max(rx, ry, rz) < (this.level ? 1.45 : 2.6)) return this;
      return super.ball(x, y, z, rx, ry, rz, nu, nv, bump);
    }
    box(x, y, z, w, h, d) { const k = 1 + this.thicker; return super.box(x, y, z, w < 5 ? w * k : w, h < 5 ? h * k : h, d < 5 ? d * k : d); }
    // As in KnPen, but of one size in all levels
    blade(rows) {
      const wide = 1.08 * (1 + this.thicker), thick = 1.4 * (1 + 2 * this.thicker); // (seen on its edge a blade would be gone at the distance of play)
      for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) this.grid(1, rows.length - 1, (s, t, o, i, j) => {
        const [y, w, h, dz = 0] = rows[j], k = (i ? b : a) % 4;
        o.x = k === 0 ? h * thick : k === 2 ? -h * thick : 0, o.z = dz + (k === 1 ? -w : k === 3 ? w : 0) * wide, o.y = y;
      }, { flip: false });
      return this;
    }
    slab(poly, z = 0, thick = 1, o = {}) {
      // The feathers of arrows in a quiver are the sign of an archer: they grow, so they are more than a dot
      const k = 1 + (this.gear ? this.thicker * 0.5 : this.mat === knMat.plume ? this.bold * 0.55 : 0);
      if (k !== 1) { const m = o.map; o = { ...o, scale: (o.scale || 1) * k, ...(m ? { map: (x, y) => m(x / k, y / k) } : 0) }, this.gear && (thick *= 1 + 0.6 * this.thicker); }
      if (this.level === 2) return super.slab(poly, z, thick, o);
      // Two faces without the edge between them
      const q = poly.map(([a, b]) => new Pt(a * (o.scale || 1), b * (o.scale || 1))), T = Rl.triangulateShape(q, []);
      for (const s of [1, -1]) {
        this.group++;
        const b = this.P.length / 3;
        q.forEach((v) => { const m = o.map ? o.map(v.x, v.y) : [v.x, v.y]; this.vert(v.x, v.y, z + s * thick / 2, m[0], m[1]); });
        for (const [i, j, l] of T) s > 0 ? this.I.push(b + i, b + j, b + l) : this.I.push(b + i, b + l, b + j);
      }
      return this;
    }
  };
  // The same light in the folds and the same normals as in KnPen, to the last bit, but without a small array for each corner and
  // ray: two thirds of the time to cut a shape went there
  KnLevelPen.prototype.shelter = function (body) {
    const S = 4.5, X = 44, Y = 66, Z = 72, x0 = -X * S / 2, y0 = -9, z0 = -Z * S / 2, cells = KnPen.cells ??= new Uint8Array(X * Y * Z), P = this.P, I = this.I;
    cells.fill(0);
    const mark = (x, y, z) => { const i = (x - x0) / S | 0, j = (y - y0) / S | 0, k = (z - z0) / S | 0; i >= 0 && i < X && j >= 0 && j < Y && k >= 0 && k < Z && (cells[i + X * (j + Y * k)] = 1); };
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ax = P[a], ay = P[a + 1], az = P[a + 2], bx = P[b], by = P[b + 1], bz = P[b + 2], cx = P[c], cy = P[c + 1], cz = P[c + 2];
      const l = Math.max((ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2, (cx - bx) ** 2 + (cy - by) ** 2 + (cz - bz) ** 2, (ax - cx) ** 2 + (ay - cy) ** 2 + (az - cz) ** 2), n = Math.min(9, Math.ceil(Math.sqrt(l) / S));
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = n ? i / n : 0, v = n ? j / n : 0, w = 1 - u - v; mark(ax * w + bx * u + cx * v, ay * w + by * u + cy * v, az * w + bz * u + cz * v); }
    }
    if (body) for (const [cx, cy, cz, rx, ry, rz] of body) for (let y = -ry; y <= ry; y += S) for (let x = -rx; x <= rx; x += S) for (let z = -rz; z <= rz; z += S) (x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2 < 1 && mark(cx + x, cy + y, cz + z);
    // Rays: direction, its weight, and the place of each stop along it
    const reach = this.far ? [6.5, 13, 22] : [5.5, 10, 16, 25], n = reach.length, D = knRays[n] ??= (() => {
      const d = [];
      for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) { const l = Math.hypot(x, y, z), e = [x / l, y / l, z / l]; d.push(...e, 0.7 + 0.55 * e[1]); for (const r of reach) d.push(e[0] * r, e[1] * r, e[2] * r); }
      return Float64Array.from(d);
    })(), wide = 4 + n * 3, less = reach.map((r) => 1.12 - r / 32), N = this.N, out = new Float32Array(P.length / 3);
    for (let v = 0; v < out.length; v++) {
      const k = v * 3, nx = N[k], ny = N[k + 1], nz = N[k + 2], px = P[k] + nx * 3.4, py = P[k + 1] + ny * 3.4, pz = P[k + 2] + nz * 3.4;
      let sum = 0, lost = 0;
      for (let d = 0; d < D.length; d += wide) {
        const c = D[d] * nx + D[d + 1] * ny + D[d + 2] * nz;
        if (c < 0.12) continue;
        const w = c * D[d + 3];
        sum += w;
        for (let r = 0, e = d + 4; r < n; r++, e += 3) {
          const i = (px + D[e] - x0) / S | 0, j = (py + D[e + 1] - y0) / S | 0, q = (pz + D[e + 2] - z0) / S | 0;
          if (i >= 0 && i < X && j >= 0 && j < Y && q >= 0 && q < Z && cells[i + X * (j + Y * q)]) { lost += w * less[r]; break; }
        }
      }
      out[v] = sum ? knClamp(1 - 0.92 * lost / sum, 0.16, 1) : 1;
    }
    return out;
  };
  var knRays = [];
  KnLevelPen.prototype.normals = function () {
    const P = this.P, I = this.I, G = this.G, n = P.length / 3, N = new Float32Array(n * 3);
    for (let t = 0; t < I.length; t += 3) {
      const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      N[a] += x, N[a + 1] += y, N[a + 2] += z, N[b] += x, N[b + 1] += y, N[b + 2] += z, N[c] += x, N[c + 1] += y, N[c + 2] += z;
    }
    // Seams of one sheet share their light
    let size = 64; while (size < n * 2) size *= 2;
    const hash = new Int32Array(size).fill(-1), head = new Int32Array(n), sum = new Float64Array(n * 3), R = new Int32Array(n * 3);
    for (let v = 0; v < n * 3; v++) R[v] = Math.round(P[v] * 20);
    for (let v = 0; v < n; v++) {
      const g = G[v], k = v * 3, x = R[k], y = R[k + 1], z = R[k + 2];
      let h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791) ^ Math.imul(g, 39916801)) & size - 1, o;
      while ((o = hash[h]) >= 0 && (G[o] !== g || R[o * 3] !== x || R[o * 3 + 1] !== y || R[o * 3 + 2] !== z)) h = h + 1 & size - 1;
      o < 0 && (hash[h] = o = v), head[v] = o, sum[o * 3] += N[k], sum[o * 3 + 1] += N[k + 1], sum[o * 3 + 2] += N[k + 2];
    }
    for (let v = 0; v < n; v++) { const k = v * 3, o = head[v] * 3, x = Math.fround(sum[o]), y = Math.fround(sum[o + 1]), z = Math.fround(sum[o + 2]), l = Math.hypot(x, y, z) || 1; N[k] = x / l, N[k + 1] = y / l, N[k + 2] = z / l; }
    return this.N = N;
  };
  var knBodyHead = [[0, 168, 1, 7, 10, 8]], knBodyAll = [[0, 168, 1, 7, 10, 8], [0, 128, 0, 16, 26, 9], [0, 92, 0, 14, 16, 9], [11, 48, 0, 6, 44, 6], [-11, 48, 0, 6, 44, 6], [24, 118, 0, 5, 24, 5], [-24, 118, 0, 5, 24, 5]];
  // Weapons, and the other things that are drawn bolder from afar: feathers and javelins on the back, the bird on the fist
  var knGear = /^(arm|axe2|bow|xbow|gun|sling|bolt|arrow|standard|banner)/, knSign = /^(back|falcon)\b/;
  function knCut(piece, level) {
    level = level === true ? 2 : level === false ? 1 : level;
    const gear = knGear.test(piece.key), p = new KnLevelPen(level, gear), from = performance.now();
    p.sign = knSign.test(piece.key), piece.unit && (p.tol /= piece.unit);
    try { piece.build(p); } catch (e) { knFault("piece " + piece.key + " (level " + level + ") cannot be cut: " + e.message, e), knStub(p); }
    // The same piece twice as thick: only the way each corner moves is kept, 16 cm at most
    let big = null;
    if ((gear || knSign.test(piece.key)) && !p.stub) {
      const q = new KnLevelPen(level, gear, 1, p.ways); q.sign = p.sign;
      try { piece.build(q); } catch (e) { knFault("piece " + piece.key + " cannot be cut bold: " + e.message, e); }
      q.P.length === p.P.length ? big = q.P : knFault("piece " + piece.key + " (level " + level + ") has other corners when it is bold: " + p.P.length / 3 + " and " + q.P.length / 3);
    }
    for (let i = 0; i < p.P.length; i++) if (!(Math.abs(p.P[i]) < 2000)) { knFault("piece " + piece.key + " has a point that is not a number"), p.P[i] = 0; }
    piece.girth ??= gvGirth(p.P, p.K);
    let g = p.geometry(piece.body === 2 || piece.body === 1 && !/^(body|worker)/.test(piece.key) ? knBodyAll : piece.body ? knBodyHead : null, !!piece.body || !!piece.beast || /^(shield|bow|xbow)/.test(piece.key));
    // What is held is built round the hand at zero: it must not take the mud of the feet
    if (gear || piece.clean || /^(shield|falcon)/.test(piece.key)) { const e = g.attributes.extra.array; for (let i = 2; i < e.length; i += 4) e[i] *= 0.16; }
    const more = new Int8Array(p.P.length / 3 * 4);
    if (big) for (let v = 0, n = more.length / 4; v < n; v++) for (let j = 0; j < 3; j++) more[v * 4 + j] = Math.round(knClamp((big[v * 3 + j] - p.P[v * 3 + j]) / 16, -1, 1) * 127);
    g.setAttribute("bold", new un(more, 4, true)), g.userData.piece = piece.key;
    // The middle level: what the pen left goes under the knife (04za-pare.js). Weapons are thin, hats lie close on the skull
    // and a horse has a painted face: they lose less
    if (level === 3 && !p.stub && knLite.pare) g = knPare(g, knLite.pare / (piece.unit || 1) * (gear || /^(w?head|face|falcon)/.test(piece.key) ? 0.4 : /^(horse|camel|shield)/.test(piece.key) ? 0.6 : 1));
    return level === 1 && (piece.took = performance.now() - from), (piece.cut ??= [])[level] = g;
  }
  // A piece that cannot be cut shows as a bright post, so nobody misses it
  function knStub(p) { p.stub = true, p.P.length = p.U.length = p.C.length = p.K.length = p.X.length = p.G.length = p.I.length = 0, p.frame = null, p.on(2).use("wool", [1.6, 0, 1.6]), p.box(0, 130, 0, 12, 60, 12); }
  // The geometry to draw now. What is not cut yet is replaced by the next best level until there is time.
  function knShape(piece, level) {
    const cut = piece.cut ??= [];
    if (cut[level]) return cut[level];
    let other = null;
    for (const q of knNext[level]) if (other = cut[q]) break;
    // Who waits is remembered with the number of men who wait, so the shape that most of them wear is cut first
    if (other && knShape.budget !== Infinity) return knWaiting.add(piece), piece.want = level, piece.asked = (piece.asked || 0) + 1, other;
    const t = performance.now(), g = knCut(piece, other || level < 2 ? level : 1);
    return knPaid(performance.now() - t), g;
  }
  // How long cutting may lengthen a picture. The picture itself takes knBare ms; cutting may fill it up to 14.5 ms, so 60 pictures a
  // second stay 60, but it always gets 4 ms, or a slow machine would show coarse men for many seconds after a zoom. What was cut in excess is a debt that the next
  // pictures pay. An endless budget (the picture tools set it) means that every man always wears the shapes of his own level at once.
  var knDebt = 0, knWall = 0, knBare = 8, knAllow = 4, knLazy = 0;
  function knPaid(ms) { knSpent += ms, knDebt += ms; }
  function knPauseEnd() {
    const now = performance.now(), took = now - knWall - knSpent;
    took > 0 && took < 100 && (knBare += (took - knBare) * 0.06), knAllow = Math.max(4, Math.min(knShape.budget, 14.5 - knBare)), knDebt = Math.max(0, knDebt - knAllow), knWall = now, knSpent = 0;
  }
  knShape.budget = 7;
  var knNext = [[1, 3, 2], [0, 3, 2], [3, 1, 0], [2, 1, 0]];
  // Which level a rig is drawn at. It depends on how many units of the world the picture is high, not on the pixels of the
  // screen: px is 1080 / span. So the usual game (span 21.4, 50) is all play level on every screen, and closer than a span of
  // about 15 everybody is a close-up. Every man changes at a slightly different distance, so a company never switches at once.
  // A budget guards the card: if the men of the last picture had more triangles than knBudget allows for this quality, the
  // close level draws back a little with each picture (at most to where a span of 6 begins), and returns when there is room. As every man
  // has his own distance they change one by one, and at these distances the two levels differ by less than a dot.
  var knCloseAt = 110, knNearAt = 72, knFarAt = 30, knBudget = [1.2e6, 2.6e6, 5e6], knLoad = 0, knPress = 0;
  function knWeigh(quality) {
    const room = knLoad / (knBudget[quality] ?? knBudget[1]);
    room > 1 ? knPress = Math.min(1, knPress + 0.006 * Math.min(3, room)) : room < 0.6 && (knPress = Math.max(0, knPress - 0.004)), knLoad = 0;
  }
  function knLevel(d, px) {
    if (knNearForce !== null) return knNearForce === true ? 2 : knNearForce === false ? 1 : knNearForce;
    const own = 0.90 + 0.2 * (d.seed % 101) / 100, was = d.level ?? 1, c = knCloseAt * (1 + 0.65 * knPress) * own * (was === 2 ? 0.94 : 1), a = knNearAt * own * (was > 1 ? 0.94 : 1), b = knFarAt * own * (was < 1 ? 1.06 : 1);
    return d.level = px > c ? 2 : px > a ? 3 : px < b ? 0 : 1;
  }

  // ----- One soldier -----
  var knScaleFoot = 0.00655, knScaleHorse = 0.0062, knScaleBeast = 0.0069;
  function knRig(actor, c, seed) {
    c = knArmed(c);
    const look = knLook(c, seed), mount = look.mount, r = knRand(seed * 131 + 5), kind = te[c.kind], style = mount && knMoves["r-" + look.style] ? "r-" + look.style : look.style;
    const d = {
      kn: true, c, seed: Math.floor(r() * 9973), B: new Float32Array((mount ? knBones2 : knBones1) * 12), style: knMoves[style] ? style : mount ? "r-one" : "one", mount, wears: look.wears, spec: mount ? knBeast[look.wears?.mount || mount] : null,
      big: mount ? 1 : look.big, wide: mount ? 1 : look.wide, cm: mount === "elephant" ? knScaleBeast : mount ? knScaleHorse : knScaleFoot, sway: look.sway, jp: look.jp, bearer: look.bearer, slung: look.back ? mount ? 2 : 1 : 0,
      xbow: look.style === "xbow", gun: look.style === "gun", hipQuiver: look.hip, flag: look.style === "banner" ? 21 : look.bearer ? 22 : look.pennon ? 21 : 0, cape: 1,
      rest: Math.max(0.3, (kind?.interval || 1.2) - ja(c.kind) / zi), lift: 0, shot: 1, crest: 0, aim: 0, guard: null, fall: null, loose: null, carry: false, pieces: [], windX: 0, windZ: -1, cosA: 1, sinA: 0,
      // What only a battle gives him. All men must have the same fields in the same order, or the engine looks each of them up anew: a pose was a quarter dearer in a battle
      stop: 0, behind: 0, ahead: 0, beside: 0, mark: 0, markX: 0, foe: 0, foeX: 0, foeAt: 0, met: 0, threat: -1, wait: null, hurtAt: -1, hurtX: 0, hurtZ: 0, hurtF: 0, recoilAt: 0, jolts: 0, jolted: 0, way: undefined, cuts: 0, layUp: 0, layOff: 0, beat: undefined, ownFlag: undefined, bearAt: null, bearUp: 0, bear: undefined, bearing: undefined, mood: undefined,
      atX: 0, atY: 0, atZ: 0, his: null, wood: undefined, meet: null, meets: 0, close: 0, past: 0, slid: 0,
    };
    for (const q of look.list) {
      let piece = knPieces.get(q.key);
      piece || knPieces.set(q.key, piece = { key: q.key, build: q.build, body: q.body, beast: q.beast });
      piece.worn = (piece.worn || 0) + 1;
      d.pieces.push({ piece, shot: !!q.shot, hand: /^(arm|bow|xbow|gun|sling|falcon|banner|standard|shield|axe2|bolt|arrow)/.test(q.key) });
    }
    const keys = look.list.map((q) => q.key.split("/")[0]);
    d.mainItem = keys.includes("arm") || keys.includes("xbow") || keys.includes("gun") || keys.includes("banner") || keys.includes("sling") ? 1 : 0, d.offItem = keys.some((k) => ["shield", "axe2", "standard", "bow"].includes(k)) ? 1 : 0, d.pack = c.kind === "pathfinder" || !!look.back || keys.includes("back") && (look.style === "gun" || look.style === "throw" || c.faction === "japan" && /^(monk|samurai|pikeman)$/.test(c.kind)); // (too much on his back to lie on it)
    if (d.style === "spear" && !d.offItem) d.style = "pole"; // (in Japan nobody has a shield: then both hands take the shaft)
    d.round = ["round", "buckler", "rodela", "kite", "heater", "tower", "pavise", "scutum", "jade"].includes(c.shield) ? 1 : 0, d.long = ["pike", "spear", "pole", "lance", "banner", "staff", "throw"].includes(look.style) ? 1 : 0, d.flatEdge = c.prop === "axe" || c.prop === "greataxe" ? 1 : 0, d.hews = d.long || /axe|mace|club|maul|hammer/.test(c.prop) ? 1 : 0; // (hews: his iron stays where it struck, knMeets)
    if (c.kind === "villager") { let pack = knPieces.get("pack"); pack || knPieces.set("pack", pack = { key: "pack", build: knPack, body: 0 }); d.pieces.push({ piece: pack, pack: true }); }
    return l0.set(actor, d), d;
  }
  // A villager's load: a tied sack over a wooden frame
  function knPack(p) {
    p.on(knB.chest).use("linen", 0xa8895a), p.ball(0, 122, -25, 17, 22, 13, 12, 9, (a, t) => 1 + 0.06 * Math.sin(a * 5 + t * 9)), p.loft([[142, 5, 5, 5, -25], [146, 3, 3, 3, -25], [152, 6, 6, 6, -25]], { seg: 9 });
    p.use("linen", knPot.rope), p.tube([[-17.6, 122, -25], [0, 121, -11.6], [17.6, 122, -25], [0, 121, -38.6], [-17.6, 122, -25]], 0.8, { seg: 4 }), p.use("wood", knPot.ash);
    for (const k of [1, -1]) p.tube([[k * 13, 96, -13], [k * 13, 150, -13]], 1.3, { seg: 5 }), p.use("leather", knPot.leather), p.tube([[k * 12, 144, -13], [k * 13, 151, -2], [k * 13, 140, 13], [k * 14, 118, 13], [k * 13, 106, -11]], [[1.8, 0.6]], { seg: 4, up: [0, 0, 1] }), p.use("wood", knPot.ash);
    p.tube([[-14, 100, -12], [14, 100, -12]], 1.2, { seg: 5 });
  }
  function knStone(p) {
    p.on(knB.main).use("bone", 0x77736a), p.ball(0, 15, 12, 17, 15, 15, 9, 7, (a, t) => 1 + 0.10 * Math.sin(a * 3 + 1) * Math.cos(t * 7) + 0.06 * Math.sin(a * 7));
  }
  function knGuard(d, on) {
    if (on) { const role = te[d.c.kind]?.role; if (role !== "Infantry" && role !== "Shock") return; }
    d.guard = on ? 1 : null, d.stone = false;
  }
  // Which pieces show in this moment
  var knShown = (d, q) => q.pack ? d.carry && !d.fall : q.shot ? d.shot > 0 && !d.guard : q.hand && d.guard ? false : true;

  // ----- Real meshes for the portraits and the kit stage (and for browsers without the batch) -----
  function knLoosen(actor, army = 1) {
    const d = l0.get(actor);
    if (!d?.kn) { actor.traverse((m) => { if (m.isMesh && !m.knOwn) { m.knOwn = true, m.geometry = m.geometry.clone(); const e = m.geometry.attributes.extra; if (e) for (let i = 3; i < e.array.length; i += 4) e.array[i] = army; } }); return actor; }
    if (d.loose) return actor;
    const box = new zn();
    box.scale.set(d.cm * d.big * d.wide, d.cm * d.big, d.cm * d.big * d.wide), box.name = "man", actor.add(box), d.loose = [];
    const list = d.pieces.slice();
    if (te[d.c.kind]?.role === "Infantry" || te[d.c.kind]?.role === "Shock") { let s = knPieces.get("stone"); s || knPieces.set("stone", s = { key: "stone", build: knStone, body: 0 }); list.push({ piece: s, stone: true }); }
    for (const q of list) {
      const src = q.piece.cut?.[2] || knCut(q.piece, 2), g = src.clone(), e = g.attributes.extra.array, m = new ci(g, Y4);
      for (let i = 3; i < e.length; i += 4) e[i] = army;
      m.knSrc = src, m.knPiece = q, m.frustumCulled = false, m.name = q.piece.key, box.add(m), d.loose.push(m);
    }
    return knShed(d), actor;
  }
  // The same mean of two bones as in the shader (knSkin, 03z)
  function knBlend(m, B, i, j, w) {
    const a = i * 12, b = j * 12;
    if (w < 0.003) { for (let n = 0; n < 12; n++) m[n] = B[a + n]; return m; }
    if (i < 26 && j < 26) {
      const e = 1.5 - 0.5 * (B[a] * B[b] + B[a + 1] * B[b + 1] + B[a + 2] * B[b + 2] + B[a + 4] * B[b + 4] + B[a + 5] * B[b + 5] + B[a + 6] * B[b + 6] + B[a + 8] * B[b + 8] + B[a + 9] * B[b + 9] + B[a + 10] * B[b + 10]);
      w += w * (1 - w) * (1 - 2 * w) * 0.35 * e / (1 - 0.27 * Math.min(e, 2));
    }
    const u = 1 - w;
    for (let n = 0; n < 12; n++) m[n] = B[a + n] * u + B[b + n] * w;
    const J = knJoint[i > j ? i : j];
    if (!J) return m;
    const [p, q, r, , s, t, v, , x, y, z] = m, c0 = t * z - v * y, c1 = v * x - s * z, c2 = s * y - t * x, k = Math.sqrt(Math.max(p * c0 + q * c1 + r * c2, 0.04)), e = 1 / (1 + k), f = e / k;
    m[0] = p * e + c0 * f, m[1] = q * e + c1 * f, m[2] = r * e + c2 * f, m[4] = s * e + (r * y - q * z) * f, m[5] = t * e + (p * z - r * x) * f, m[6] = v * e + (q * x - p * y) * f, m[8] = x * e + (q * v - r * t) * f, m[9] = y * e + (r * s - p * v) * f, m[10] = z * e + (p * t - q * s) * f;
    m[3] += (p - m[0]) * J[0] + (q - m[1]) * J[1] + (r - m[2]) * J[2], m[7] += (s - m[4]) * J[0] + (t - m[5]) * J[1] + (v - m[6]) * J[2], m[11] += (x - m[8]) * J[0] + (y - m[9]) * J[1] + (z - m[10]) * J[2];
    return m;
  }
  // Cloth keeps outside the limb under it, as in the shader (knClear, 03z). m: the matrix of the point, x y z: its place in the bind pose
  var knCj = [0, 0, 0], knCk = [0, 0, 0], knCl = [0, 0, 0], knCo = [0, 0, 0];
  function knOut(px, py, pz, nx, ny, nz, a, b, r0, r1, gap) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], l = ux * ux + uy * uy + uz * uz;
    let qx = px - a[0], qy = py - a[1], qz = pz - a[2];
    const h = (qx * ux + qy * uy + qz * uz) / l, e = (nx * ux + ny * uy + nz * uz) / l, r = r0 + (r1 - r0) * knClamp(h), kx = nx - ux * e, ky = ny - uy * e, kz = nz - uz * e;
    qx -= ux * h, qy -= uy * h, qz -= uz * h;
    const A = kx * kx + ky * ky + kz * kz + 0.02, B = qx * kx + qy * ky + qz * kz, d = qx * qx + qy * qy + qz * qz - B * B / A, t = Math.sqrt(Math.max(r * r - d, 0) / A) - B / A + gap;
    if (t <= 0) return;
    const w = Math.min(t * 0.88, 22) * knSmooth(-0.12, 0.06, h) * knSmooth(1.16, 1, h) * (1 - knSmooth(r, r + 8, Math.sqrt(Math.max(d, 0)))), o = knCo;
    if (w * w * (A - 0.02) > o[0] * o[0] + o[1] * o[1] + o[2] * o[2]) o[0] = kx * w, o[1] = ky * w, o[2] = kz * w;
  }
  function knClear(m, B, i, j, w, x, y, z) {
    const c = i > 16 && i < 21 ? i : w > 0.003 ? j : 0, o = knCo;
    o[0] = o[1] = o[2] = 0;
    const t = i > j ? i : j;
    if (w > 0.003 && (t === 6 || t === 9 || t === 12 || t === 15)) { // a bent elbow shows its point and a bent knee its cap: the bone stands out on the outer side, as in the shader (knSkin, 03z)
      const a = i * 12, b = j * 12, e = 1.5 - 0.5 * (B[a] * B[b] + B[a + 1] * B[b + 1] + B[a + 2] * B[b + 2] + B[a + 4] * B[b + 4] + B[a + 5] * B[b + 5] + B[a + 6] * B[b + 6] + B[a + 8] * B[b + 8] + B[a + 9] * B[b + 9] + B[a + 10] * B[b + 10]);
      const g = 4 * w * (1 - w), q = z - knJoint[t][2], k = Math.min(e, 1.0) * g * (t < 10 ? 0.30 * g * Math.max(Math.min(q, 0), -4) : 0.20 * Math.min(Math.max(q, 0), 4.5));
      o[0] = m[2] * k, o[1] = m[6] * k, o[2] = m[10] * k;
      return o;
    }
    if (c === 17 || c === 18) { // the skirt of a man who lies sinks down on his legs
      const t = knSmooth(0.75, 0.2, Math.abs(B[5]));
      if (t > 0) { const k = 1 - 0.35 * t * knSmooth(94, 45, y), g = B[5] * 94 + B[7] - 13; m[4] *= k, m[5] *= k, m[6] *= k, m[7] = g + (m[7] - g) * k; }
    }
    if (c < 17 || c > 20 || y > (c > 18 ? 148 : 94)) return o;
    const cape = c > 18, gap = cape ? 1.6 : 1 + 0.3 * Math.max(0, Math.hypot(x * 0.77, z) - 13), ex = x * (cape ? 0.45 : 0.8), ez = z + (cape ? 0 : 1), px = m[0] * x + m[1] * y + m[2] * z + m[3], py = m[4] * x + m[5] * y + m[6] * z + m[7], pz = m[8] * x + m[9] * y + m[10] * z + m[11];
    let nx = m[0] * ex + m[2] * ez, ny = m[4] * ex + m[6] * ez, nz = m[8] * ex + m[10] * ez;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l, ny /= l, nz /= l;
    const J = (o, i) => { const p = knJoint[i], e = i * 12; for (let c = 0; c < 3; c++) o[c] = B[e + c * 4] * p[0] + B[e + c * 4 + 1] * p[1] + B[e + c * 4 + 2] * p[2] + B[e + c * 4 + 3]; return o; };
    for (let s = 0; s < 2; s++) {
      if ((s ? -x : x) < -7) continue;
      const b = (cape ? 5 : 11) + 3 * s;
      J(knCj, b), J(knCk, b + 1), cape ? knOut(px, py, pz, nx, ny, nz, knCj, knCk, 8, 6.8, gap) : knOut(px, py, pz, nx, ny, nz, knCj, knCk, 10.8, 9.8, gap);
      if (cape || y < 64) J(knCl, b + 2), cape ? knOut(px, py, pz, nx, ny, nz, knCk, knCl, 6.6, 5, gap) : knOut(px, py, pz, nx, ny, nz, knCk, knCl, 9.2, 5.4, gap);
    }
    if (cape) { const e = Math.min(1, 10 / (Math.hypot(o[0], o[1], o[2]) + 0.01)) * knSmooth(149, 139, y); o[0] *= e, o[1] *= e, o[2] *= e; }
    return o;
  }
  function knShed(d) {
    const B = d.B, m = new Float32Array(12);
    for (const mesh of d.loose) {
      const q = mesh.knPiece;
      mesh.visible = q.stone ? !!d.guard && !!d.stone : knShown(d, q);
      if (!mesh.visible) continue;
      const s = mesh.knSrc.attributes, g = mesh.geometry, P = s.position.array, N = s.normal.array, K = s.skin.array, p = g.attributes.position.array, n = g.attributes.normal.array;
      for (let v = 0, k = 0, j = 0; v < K.length; v += 4, k += 3, j += 4) {
        knBlend(m, B, K[v], K[v + 1], K[v + 2] / 255);
        const x = P[k], y = P[k + 1], z = P[k + 2], nx = N[j], ny = N[j + 1], nz = N[j + 2], c = knClear(m, B, K[v], K[v + 1], K[v + 2] / 255, x, y, z);
        m[3] += c[0], m[7] += c[1], m[11] += c[2], K[v] < 20.5 && (m[7] += Math.max(0, -2.5 - (m[4] * x + m[5] * y + m[6] * z + m[7]))), p[k] = m[0] * x + m[1] * y + m[2] * z + m[3], p[k + 1] = m[4] * x + m[5] * y + m[6] * z + m[7], p[k + 2] = m[8] * x + m[9] * y + m[10] * z + m[11];
        n[j] = Math.max(-127, Math.min(127, m[0] * nx + m[1] * ny + m[2] * nz)), n[j + 1] = Math.max(-127, Math.min(127, m[4] * nx + m[5] * ny + m[6] * nz)), n[j + 2] = Math.max(-127, Math.min(127, m[8] * nx + m[9] * ny + m[10] * nz));
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true, g.boundingBox = g.boundingSphere = null;
    }
  }
  // What a portrait should show: the man and the business end of what he holds
  function knFrameBox(actor, box) {
    const d = l0.get(actor);
    // An engine is shown whole, but its flag may leave the picture
    if (d?.engine) {
      d.flag && d.flag.removeFromParent(), box.setFromObject(actor), d.flag && (d.standard || d.frame).add(d.flag);
      return d.flag && (box.max.y -= 0.17 * (box.max.y - box.min.y)), box;
    }
    if (!d?.kn) return box.setFromObject(actor);
    actor.updateMatrixWorld(true), box.makeEmpty();
    const one = new an();
    for (const m of d.loose) if (m.visible && !(m.knPiece.hand && d.long) && !/^(banner|standard)/.test(m.name)) one.setFromObject(m), box.union(one);
    // Close enough to see the face: a man from the hips up, a rider with the neck of his horse
    const high = box.max.y - box.min.y;
    box.min.y += high * (d.mount ? 0.30 : 0.42), box.max.y += high * 0.03;
    if (!d.mount) { const w = high * 0.24, x = (box.min.x + box.max.x) / 2, z = (box.min.z + box.max.z) / 2; box.min.x = Math.max(box.min.x, x - w), box.max.x = Math.min(box.max.x, x + w), box.min.z = Math.max(box.min.z, z - w), box.max.z = Math.min(box.max.z, z + w); }
    return box;
  }

  // ----- Bones on their way to the graphics card -----
  var KnBuffer = class {
    constructor() { this.count = 0, this.grow(256); }
    grow(rows) {
      const old = this.data, wide = 128;
      this.data = new Float32Array(wide * rows * 12), old && this.data.set(old), this.rows = rows, this.room = wide * rows;
      this.tex?.dispose(), this.tex = new ns(this.data, wide * 3, rows, vs, ss), this.tex.minFilter = this.tex.magFilter = Tn, this.tex.needsUpdate = true, knBones.value = this.tex;
    }
    put(B) {
      const n = B.length / 12, at = this.count;
      at + n > this.room && this.grow(this.rows * 2);
      return this.data.set(B, at * 12), this.count += n, at;
    }
    send() { this.count && (this.tex.needsUpdate = true), knBones.value = this.tex, this.count = 0; }
  };
  // Draw one rig through the batch. state: 0 alive, 1 chosen, below 0 fallen.
  function knDraw(batch, actor, army, state) {
    const d = l0.get(actor), base = (batch.bones ??= new KnBuffer()).put(d.B);
    actor.updateMatrixWorld();
    const M = batch.knM ??= new St(), e = M.elements, w = actor.matrixWorld.elements, sx = d.cm * d.big * d.wide, sy = d.cm * d.big;
    for (let i = 0; i < 4; i++) e[i] = w[i] * sx, e[4 + i] = w[4 + i] * sy, e[8 + i] = w[8 + i] * sx, e[12 + i] = w[12 + i];
    const level = knLevel(d, batch.px || 50), seed = (d.seed % 997) / 997, code = (d.carry ? 1 : 0) | (d.shot > 0 ? 2 : 0) | (d.guard ? 4 : 0) | (d.fall ? 8 : 0), kit = d.kit;
    // As long as he shows the same things at the same level, the batch remembers where his shapes lie (wear, 05s-shade.js)
    if (kit && kit.level === level && kit.code === code && kit.batch === batch && kit.age === batch.age && batch.add === v0.prototype.add) batch.wear(kit, e, base, army, seed, state), knLoad += kit.tris;
    else {
      const pages = [], ids = [];
      let whole = true, tris = 0;
      for (const q of d.pieces) if (knShown(d, q)) {
        const g = knShape(q.piece, level);
        batch.add(g, M, base, army, seed, state), tris += g.index.count / 3, whole &&= g === q.piece.cut[level] && !!g.inPage, whole && (pages.push(g.inPage.page), ids.push(g.inPage.id));
      }
      knLoad += tris, d.kit = whole ? { level, code, batch, age: batch.age, pages, ids, tris } : null;
    }
    if (d.guard && d.stone) { let s = knPieces.get("stone"); s || knPieces.set("stone", s = { key: "stone", build: knStone, body: 0 }); batch.add(knShape(s, 1), M, base, 0, 0.5, state); }
  }

  // ----- The chosen: a thin, soft line round the feet, lying on the ground. Bodies stand in front of it. -----
  var KnRings = class {
    constructor(scene) {
      this.scene = scene, this.count = 0, this.picked = new Set(), this.faint = 1;
      this.paint = new Qn({
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
        vertexShader: `
          attribute vec4 spot; attribute vec4 look; varying vec2 vAt; flat varying vec4 vLook;
          void main(){ vAt=position.xz;vLook=look;gl_Position=projectionMatrix*viewMatrix*vec4(spot.xyz+position*spot.w,1.); }`,
        fragmentShader: `
          varying vec2 vAt; flat varying vec4 vLook;
          void main(){
            float d=length(vAt)-.82,aa=max(fwidth(d),.002),w=max(.012,aa*.55);
            float line=1.-smoothstep(w-aa*.4,w+aa*.9,abs(d)),glow=exp(-d*d*130.)*.20;
            float a=vLook.w*max(line*.72,glow);
            if(a<.004)discard;
            gl_FragColor=vec4(vLook.rgb,a);
            #include <colorspace_fragment>
          }`,
      });
      this.room(128);
    }
    room(n) {
      const g = new li(), old = this.mesh;
      g.setAttribute("position", new qt([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3)), g.isInstancedBufferGeometry = true, g.instanceCount = 0;
      for (const name of ["spot", "look"]) { const a = new Cl(new Float32Array(n * 4), 4); this[name] && a.array.set(this[name].array), a.setUsage(35048), this[name] = a, g.setAttribute(name, a); }
      this.max = n, this.mesh = new ci(g, this.paint), this.mesh.frustumCulled = false, this.mesh.renderOrder = 3, this.mesh.matrixAutoUpdate = false, this.scene.add(this.mesh), old && (old.removeFromParent(), old.geometry.dispose());
    }
    begin(view, ui) {
      this.mesh.parent !== view.scene && (this.scene = view.scene).add(this.mesh), this.count = 0, this.picked.clear(), this.hover = ui?.hover?.id;
      for (const id of ui?.selected || []) this.picked.add(id);
      this.faint = knMix(0.95, 0.38, knStep(4, 40, this.picked.size));
    }
    chosen(g) { return this.picked.has(g.id) || this.hover === g.id; }
    add(view, g, T) {
      if (g.hp <= 0 || !this.chosen(g)) return;
      this.count === this.max && this.room(this.max * 2);
      const i = this.count++ * 4, p = T.position, d = te[g.kind], foe = view.game.hostile(0, g.team), ally = !foe && g.team !== 0, size = d.large ? 1.0 : d.role === "Siege" ? 0.95 : d.mounted ? 0.74 : 0.36;
      this.spot.array[i] = p.x, this.spot.array[i + 1] = p.y + 0.012, this.spot.array[i + 2] = p.z, this.spot.array[i + 3] = size;
      foe ? this.look.array.set([0.78, 0.16, 0.08], i) : ally ? this.look.array.set([0.20, 0.55, 0.42], i) : this.look.array.set([0.90, 0.74, 0.42], i), this.look.array[i + 3] = this.picked.has(g.id) ? this.faint : 0.7;
    }
    end() {
      const n = this.count;
      this.mesh.geometry.instanceCount = n, this.mesh.visible = n > 0;
      if (n) for (const a of [this.spot, this.look]) a.clearUpdateRanges(), a.addUpdateRange(0, n * 4), a.needsUpdate = true;
    }
  };

  // ----- Calls from the view -----
  var knNearForce = null;
  // Seen from above a span of 40 a man is some twenty dots high, and a foot moves by one dot in a twentieth of a second. There
  // each man gets a new pose in every third picture (knMove itself leaves out every second one already at a span of 20). His
  // place on the ground still moves in every picture, and the men take turns.
  var knFrameNo = 0, knSeldom = false, knPosed = 0, knMen = 0; // knMen: how many men have been in view lately
  {
    const move = knMove;
    knMove = function (d, action, t, dist, s, brace, charge, hit0, f) {
      f && knPosed++;
      if (knSeldom && f && d.known && !d.fall && !d.loose && !d.guard && !f.climbing && t > d.last && t - d.last < 0.058 && (knFrameNo + d.seed) % 3) return void (f.landed = false);
      return move(d, action, t, dist, s, brace, charge, hit0, f);
    };
  }
  function trBegin(view, ui, time) {
    const a = view.actors, span = view.view.span, px = view.gl.getContext().drawingBufferHeight / span, high = 1080 / span;
    a && (a.px = high);
    knEye.on = true, knEye.x = Math.sin(view.view.angle + 3.58), knEye.z = Math.cos(view.view.angle + 3.58);
    knRoomBegin(time), knNow.value = time, knOpen.value = knClamp((span - 6) / 13, 0, 1), knCalm.value = knStep(70, 28, px), knPix.value = 152 / px, knBolden.value = 16 * knGrown(span), knPauseEnd(), knWeigh(view.quality), knFrameNo++;
    // How often a man gets a new pose follows the real dots of the screen (which shape he wears does not) and the crowd. Blows and shots
    // come first: a skirmish moves in every picture at every usual zoom, and in a great battle the walkers are the ones who save time.
    knMen += (knPosed - knMen) * 0.1, knPosed = 0;
    const crowd = knClamp((knMen - 220) / 180, 0, 1);
    knSharp = px > knMix(44, 90, crowd), knCoarse = px < knMix(38, 50, crowd), knSeldom = px < 27;
    [knClock, knClockNext] = [knClockNext, knClock], knClockNext.clear();
    knWind.x = 0.8 + 0.25 * Math.sin(time * 0.37), knWind.z = 0.35 + 0.35 * Math.sin(time * 0.23 + 1);
    a && knAhead(high);
    (view.trMarks ??= new KnRings(view.scene)).begin(view, ui);
  }
  // Cut shapes before they are needed. What is on the screen in the wrong level comes first, a few milliseconds in each frame.
  // Everything else waits for the time the browser has left between two frames, so it never lengthens one: first the level the
  // player is moving towards, then the other. A company is ready for the close view a few seconds after it is first seen.
  var knTodo = [[], [], [], []], knKnown = 0, knQueued = false, knPxNow = 50;
  function knAhead(px) {
    knPxNow = px;
    while (knWaiting.size && knDebt < knAllow) {
      // First the men in a play shape who should have a better one. They get the close shape, even for the middle level: it is cut in two
      // thirds of the time and looks the same, and the lighter middle one follows when nobody is left who shows.
      let best = null, most = -1;
      for (const piece of knWaiting) { const c = piece.cut; if (c[piece.want]) { knWaiting.delete(piece), piece.asked = 0; continue; } const w = piece.asked + (piece.want > 1 && !c[2] && !c[3] ? 1e9 : 0); w > most && (most = w, best = piece); }
      if (!best) break;
      const t = performance.now(); knCut(best, most >= 1e9 ? 2 : best.want), knPaid(performance.now() - t);
    }
    if (knKnown < knPieces.size) { let i = 0; for (const piece of knPieces.values()) i++ >= knKnown && (knTodo[0].push(piece), knTodo[2].push(piece), knTodo[3].push(piece)); knKnown = knPieces.size; }
    // In a calm moment one shape of the level the player will meet first when he comes closer. A fast screen leaves the browser no idle
    // time at all, so this may not depend on it; it takes an eighth of the time, begins with what most men wear and stops when all are cut.
    if (!knWaiting.size && knDebt <= 0 && knWall > knLazy) {
      const next = px > knNearAt ? 2 : 3;
      let best = null;
      for (const piece of knTodo[next]) piece.cut && !piece.cut[next] && !((piece.worn || 0) <= (best?.worn ?? -1)) && (best = piece);
      if (best) { const t = performance.now(); knCut(best, next); const ms = performance.now() - t; knPaid(ms), knLazy = knWall + ms * 5; }
    }
    if (knQueued || !knTodo[0].length && !knTodo[2].length && !knTodo[3].length) return;
    knQueued = true;
    globalThis.requestIdleCallback ? requestIdleCallback(knIdleCut) : setTimeout(() => knIdleCut({ timeRemaining: () => 5 }), 60);
  }
  function knIdleCut(deadline) {
    knQueued = false;
    for (const level of knPxNow > knNearAt ? [2, 3, 0] : knPxNow > knFarAt * 1.3 ? [3, 0, 2] : [0, 3, 2]) {
      const list = knTodo[level];
      while (list.length) {
        const piece = list[0], guess = Math.min(9, (piece.took || 1) * (level ? 5 : 1)), left = deadline.timeRemaining();
        if (piece.cut?.[level]) { list.shift(); continue; }
        if (left < guess + 1) return;
        list.shift(), knCut(piece, level);
      }
    }
  }
  // Before the pose: what the soldier knows about himself this frame
  function knHeed(actor, g) {
    const d = l0.get(actor);
    d?.kn && (d.band = g.band ? g.team * 100000 + (+g.band || 0) : 0, d.carry = g.action === "carry", d.cosA = Math.cos(actor.rotation.y), d.sinA = Math.sin(actor.rotation.y), d.spec || knShove(d, actor), knFeels(d, g, actor), cxHeed(d, g, actor));
  }
  function knShow(view, g, actor) {
    const d = l0.get(actor), chosen = view.trMarks.chosen(g) ? 1 : 0;
    if (d?.engine) { const aim = d.bridge && g.action === "attack" ? view.game.get(g.swing?.to || g.focus || g.target) : null; d.assault = !!aim && aim.type !== "unit", engDress(d, knPxNow), knLoad += d.tris || 0; }
    d?.cx && !d.cx[cxRest] && cxSoil(view, actor, d);
    view.actors && (d?.kn ? knDraw(view.actors, actor, 1 + g.team, chosen) : (view.actors.state = chosen, view.actors.draw(actor, 1 + g.team), view.actors.state = 0));
  }
  // The men behind an engine hold its push bar. at: the point on the bar in the world, or null when there is no room for him.
  function knCrewman(view, g, engine, index, at, time, distance, motion, fall) {
    const men = engine.userData.crew ??= [];
    if (!at) return void (men[index] = null);
    let man = men[index];
    if (!man) {
      const t = view.game.teams[g.team], key = ["crew", t.faction, g.team, index].join("/");
      let c = knCostumes.get(key);
      c || knCostumes.set(key, c = { ...sT("militia", t.faction, Ui[g.team] ?? Ui[0], 1, index, 0), prop: null, shield: null, crew: 1 }), man = men[index] = new zn(), man.name = "crew", knRig(man, c, g.id * 2 + index), man.userData.motion = { locomotion: 0, attack: null };
    }
    const d = l0.get(man), yaw = engine.rotation.y, sy = d.cm * d.big, reach = 47, floor = view.elevation(g) + 0.024;
    man.rotation.y = yaw, man.position.set(at.x - Math.sin(yaw) * reach * sy, floor, at.z - Math.cos(yaw) * reach * sy), d.cosA = Math.cos(yaw), d.sinA = Math.sin(yaw);
    if (fall > 0) d.grip = null, knFall(d, Math.min(1, fall * 1.15), g.id + index);
    else {
      const m = man.userData.motion;
      m.locomotion = motion?.locomotion || 0, m.attack = motion?.attack ?? null, d.grip ??= [0, 0, 0], d.grip[0] = -13, d.grip[1] = knClamp((at.y - floor) / sy, 70, 128), d.grip[2] = reach, d.windZ = -1;
      knMove(d, m.locomotion > 0.1 ? "walk" : "idle", time + index * 1.7, distance, 0, false, false, motion?.hit || 0, m);
    }
    knDraw(view.actors, man, 1 + g.team, fall > 0 ? -1 : 0);
  }
  gwOn("troops", { scene(view) { view.trMarks?.end(), view.knSoil?.end(); } });

  // ----- The fallen lie where they fell, grow dusty and sink into trampled earth. They are never drawn thin. -----
  // The earth under them: one soft, torn patch for each body, all in one draw
  var KnSoil = class {
    constructor(scene) {
      this.max = 192, this.count = 0, this.at = new Float32Array(this.max * 4), this.look = new Float32Array(this.max * 4);
      const g = new li();
      g.setAttribute("position", new qt([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3)), g.isInstancedBufferGeometry = true, g.instanceCount = 0;
      for (const [name, a] of [["spot", this.at], ["look", this.look]]) this[name + "_"] = new Cl(a, 4), this[name + "_"].setUsage(35048), g.setAttribute(name, this[name + "_"]);
      this.mesh = new ci(g, new Qn({
        transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { knSquares }, glslVersion: null,
        vertexShader: `
          attribute vec4 spot; attribute vec4 look; varying vec2 vAt; varying vec2 vOn; flat varying vec4 vLook;
          void main(){ float c=cos(look.x),s=sin(look.x);vec2 q=vec2(position.x*look.y,position.z)*spot.w;vAt=position.xz;vOn=spot.xz+vec2(c*q.x+s*q.y,c*q.y-s*q.x);vLook=look;gl_Position=projectionMatrix*viewMatrix*vec4(vOn.x,spot.y,vOn.y,1.); }`,
        fragmentShader: `
          precision highp sampler2DArray;
          uniform sampler2DArray knSquares; varying vec2 vAt; varying vec2 vOn; flat varying vec4 vLook;
          void main(){
            vec4 a=texture(knSquares,vec3(vOn*.55,15.)),b=texture(knSquares,vec3(vOn*1.9,15.));
            // No two bodies fall alike: lobes where a knee, a heel or an elbow tore the turf, and it heals from the rim inwards
            float w=vLook.w,t=atan(vAt.y,vAt.x),lobe=.17*sin(t*2.+w*6.3)+.13*sin(t*3.+w*19.)+.08*sin(t*5.+w*41.);
            vec4 e=texture(knSquares,vec3(vAt*.31+w*7.7,15.));
            float edge=length(vAt)+lobe+(a.b-.5)*.8+(b.a-.5)*.55+(e.a-.5)*.9+(1.-vLook.z)*.75,k=(1.-smoothstep(.30,.88,edge))*smoothstep(0.,.25,vLook.z)*(.55+.45*smoothstep(.38,.62,b.a+e.b-.5));
            if(k<.01)discard;
            vec3 c=mix(vec3(.118,.086,.050),vec3(.225,.172,.100),smoothstep(.35,.7,b.b*.6+a.a*.4));
            gl_FragColor=vec4(c,k*(.52+.30*fract(w*3.7)));
            #include <colorspace_fragment>
          }`,
      })), this.mesh.frustumCulled = false, this.mesh.renderOrder = 1, this.mesh.matrixAutoUpdate = false, scene.add(this.mesh);
    }
    add(x, y, z, size, turn, strength, own = 0) {
      if (this.count >= this.max || strength <= 0) return;
      const i = this.count++ * 4;
      this.at.set([x, y, z, size], i), this.look.set([turn, 0.62 + 0.55 * (own * 7.13 % 1), strength, own], i);
    }
    end() {
      const n = this.count;
      this.mesh.geometry.instanceCount = n, this.mesh.visible = n > 0, this.count = 0;
      if (n) for (const a of [this.spot_, this.look_]) a.clearUpdateRanges(), a.addUpdateRange(0, n * 4), a.needsUpdate = true;
    }
  };
  function trFallen(x, px, y, z) {
    const p = x.actor.position;
    x.still && Math.abs(p.y - y) < 0.02 && p.x === px && p.z === z || (p.set(px, y, z), x.moved = true);
  }
  function trStill(actor) {
    const parts = [];
    return l0.get(actor)?.kn || actor.traverseVisible((m) => { m.isMesh && parts.push(m); }), parts;
  }
  function trBury(view, x, team, age) {
    const a = view.actors, step = Math.min(8, Math.floor(age * 9)), p = x.actor.position, d = l0.get(x.actor);
    x.soil ??= { y: p.y, from: knNow.value };
    if (view.knSoil?.mesh.parent !== view.scene) view.knSoil = new KnSoil(view.scene);
    // Trodden earth grows out from under him and heals again when he is gone
    const large = d?.kn ? d.mount ? 1.12 : 0.66 : 1.25, own = ((d?.seed || Math.abs(p.x * 91 + p.z * 57)) * 0.6180339) % 1, on = knClamp((knNow.value - x.soil.from) / 1.2) * knStep(0.86, 0.42, age), aside = large * 0.22;
    view.knSoil.add(p.x + aside * Math.sin(own * 40), x.soil.y + 0.012, p.z + aside * Math.cos(own * 40), large * (0.92 + 0.5 * (own * 3.31 % 1)), x.actor.rotation.y + Math.PI / 2 + (own - 0.5) * 1.3, on, own);
    if (l0.get(x.actor)?.kn) return knDraw(a, x.actor, 1 + team, -1 - step);
    const tint = -1 - (team << 4) - step;
    if (x.still) for (const man of x.actor.userData.crew || []) man && knDraw(a, man, 1 + team, -1 - step);
    if (!x.still) return a.draw(x.actor, tint);
    x.moved && (x.actor.updateMatrixWorld(), x.moved = false), a.tint = tint;
    for (const m of x.still) a.submit(m);
  }
