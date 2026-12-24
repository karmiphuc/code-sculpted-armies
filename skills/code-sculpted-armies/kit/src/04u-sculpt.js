  // ===== The sculptor's bench =====
  // Men are modelled in centimetres: feet on the ground at y = 0, face to +z, shield hand at +x, 178 cm to the crown.
  // A KnPen collects smooth, indexed surfaces with a texture coordinate in centimetres, a material, a dye and two bones per vertex.
  var knLin = /* @__PURE__ */ new Map();
  function knCol(hex) {
    let c = knLin.get(hex);
    if (!c) { const q = new et(hex); knLin.set(hex, c = [q.r, q.g, q.b]); }
    return c;
  }
  var knClamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, knMix = (a, b, t) => a + (b - a) * t, knStep = (a, b, x) => { x = knClamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  function knRand(seed) {
    let s = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
    return () => (s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x6d2b79f5 >>> 0, ((s ^ (s >>> 14)) >>> 0) / 4294967296);
  }
  var KnPen = class {
    constructor(q = 1) {
      this.q = q, this.P = [], this.U = [], this.C = [], this.K = [], this.X = [], this.G = [], this.I = [], this.group = 0;
      this.mat = 0, this.col = [1, 1, 1], this.dye = 0, this.bone = [0, 0, 0], this.ao = 1, this.flutter = 0, this.dirt = 1, this.frame = null, this.uvs = 1;
    }
    // far: seen from play distance. mass: a man is some forty dots high, only his big shapes count
    get far() { return this.q < 0.8; }
    get mass() { return this.q < 0.5; }
    // Choose a material and colour. dye 1: the colour is a factor on the army's dye.
    use(mat, hex, dye = 0) {
      this.mat = typeof mat === "string" ? knMat[mat] : mat;
      this.col = typeof hex === "number" ? hex <= 2 ? [hex, hex, hex] : knCol(hex) : hex || [1, 1, 1], this.dye = dye;
      return this;
    }
    on(...bone) { this.bone = typeof bone[0] === "function" ? bone[0] : [bone[0], bone[1] ?? bone[0], bone[2] ?? 0]; return this; }
    // Run fn with some settings changed, then put them back.
    // Cloth that hangs gets its folds from the light: see knHang
    hang(k, fn) { const m = this.mat; ([0, 1, 12, 18].includes(m) || k === 4) && (this.mat = m + 32 * k), fn(), this.mat = m; return this; }
    with(o, fn) { const old = {}; for (const k in o) old[k] = this[k], this[k] = o[k]; fn(), Object.assign(this, old); return this; }
    at(x, y, z, rx, ry, rz, fn) {
      const f = this.frame, m = new St().makeRotationFromEuler(new Ei(rx, ry, rz, "YXZ")).setPosition(x, y, z);
      this.frame = f ? f.clone().multiply(m) : m, fn(), this.frame = f;
      return this;
    }
    scaled(x, y, z, fn) { const f = this.frame, m = new St().makeScale(x, y, z); this.frame = f ? f.clone().multiply(m) : m, fn(), this.frame = f; return this; }
    seg(n, least = 5) { return this.mass ? Math.max(least > 4 ? least - 1 : least, Math.round(n * 0.42)) : Math.max(least, Math.round(n * (this.far ? 0.56 : 1))); }
    vert(x, y, z, u, v, shade = 1, ao = 1, flutter = null) {
      if (this.frame) { const e = this.frame.elements, a = x, b = y, c = z; x = e[0] * a + e[4] * b + e[8] * c + e[12], y = e[1] * a + e[5] * b + e[9] * c + e[13], z = e[2] * a + e[6] * b + e[10] * c + e[14]; }
      const n = this.P.length / 3, k = typeof this.bone === "function" ? this.bone(x, y, z) : this.bone;
      this.P.push(x, y, z), this.U.push(u * this.uvs, v * this.uvs), this.C.push(this.col[0] * shade, this.col[1] * shade, this.col[2] * shade, this.dye), this.K.push(k[0], k[1], k[2], this.mat), this.X.push(ao * this.ao, flutter ?? this.flutter, this.dirt), this.G.push(this.group);
      return n;
    }
    // A sheet f(s, t, out) with s and t in 0..1. Faces look along ds x dt. thick gives it a back and an edge.
    grid(nu, nv, f, { uv = null, thick = 0, back = null, flip = false, ref = null } = {}) {
      this.group++;
      const W = nu + 1, pts = [], o = {};
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) o.x = o.y = o.z = 0, o.shade = 1, o.ao = 1, o.flutter = null, o.u = o.v = null, f(i / nu, j / nv, o, i, j), pts.push({ x: o.x, y: o.y, z: o.z, shade: o.shade, ao: o.ao, flutter: o.flutter, u: o.u, v: o.v });
      if (!uv && pts[0].u == null) {
        // Texture coordinates in centimetres along the sheet
        let wide = 0;
        for (let j = 0; j <= nv; j++) { let l = 0; for (let i = 1; i <= nu; i++) { const a = pts[j * W + i], b = pts[j * W + i - 1]; l += Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z); } wide = Math.max(wide, l); }
        wide = ref || wide;
        let tall = 0;
        for (let j = 0; j <= nv; j++) {
          if (j) { let l = 0; for (let i = 0; i <= nu; i++) { const a = pts[j * W + i], b = pts[(j - 1) * W + i]; l += Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z); } tall += l / W; }
          for (let i = 0; i <= nu; i++) pts[j * W + i].u = i / nu * wide, pts[j * W + i].v = tall;
        }
      }
      const put = (p) => this.vert(p.x, p.y, p.z, p.u, p.v, p.shade, p.ao, p.flutter), base = this.P.length / 3, face = (a, b, c, d, r) => {
        const P = this.P, same = (m, n) => Math.abs(P[m * 3] - P[n * 3]) + Math.abs(P[m * 3 + 1] - P[n * 3 + 1]) + Math.abs(P[m * 3 + 2] - P[n * 3 + 2]) < 1e-4;
        same(a, b) || (r ? this.I.push(a, c, b) : this.I.push(a, b, c)), same(c, d) || (r ? this.I.push(a, d, c) : this.I.push(a, c, d));
      };
      pts.forEach(put);
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) face(base + j * W + i, base + j * W + i + 1, base + (j + 1) * W + i + 1, base + (j + 1) * W + i, flip);
      // A lining of the same cloth is not worth its triangles in the smallest figures: there the sheet shows its own back
      this.sheet = { base, W, H: nv + 1, lined: false, I: null, J: null }; // where the last sheet lies in the list of corners (see knTuck, 04v)
      if (!thick || this.mass && !back) return this;
      this.sheet.lined = true;
      const N = pts.map((_, k) => {
        const i = k % W, j = k / W | 0, a = pts[j * W + Math.max(0, i - 1)], b = pts[j * W + Math.min(nu, i + 1)], c = pts[Math.max(0, j - 1) * W + i], d = pts[Math.min(nv, j + 1) * W + i];
        const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = d.x - c.x, vy = d.y - c.y, vz = d.z - c.z, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = (Math.hypot(x, y, z) || 1) * (flip ? -1 : 1);
        return [x / l, y / l, z / l];
      }), inner = pts.map((p, k) => ({ ...p, x: p.x - N[k][0] * thick, y: p.y - N[k][1] * thick, z: p.z - N[k][2] * thick, ao: p.ao * 0.7 }));
      this.group++;
      const old = [this.mat, this.col, this.dye];
      back && this.use(...back);
      const b2 = this.P.length / 3;
      // The lining waves with the cloth it lines: its normal looks the other way, so its share is negative
      inner.forEach((p) => this.vert(p.x, p.y, p.z, p.u, p.v, p.shade, p.ao, -(p.flutter ?? this.flutter)));
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) face(b2 + j * W + i, b2 + j * W + i + 1, b2 + (j + 1) * W + i + 1, b2 + (j + 1) * W + i, !flip);
      [this.mat, this.col, this.dye] = old;
      // The edge
      const rim = (list, r) => { this.group++; const b = this.P.length / 3; list.forEach((k) => (put(pts[k]), put(inner[k]))); for (let i = 0; i + 1 < list.length; i++) face(b + i * 2, b + i * 2 + 2, b + i * 2 + 3, b + i * 2 + 1, r); };
      const row = (j) => Array.from({ length: W }, (_, i) => j * W + i), column = (i) => Array.from({ length: nv + 1 }, (_, j) => j * W + i);
      rim(row(0), !flip), rim(row(nv), flip), rim(column(0), flip), rim(column(nu), !flip);
      return this;
    }
    // A closed or open form round the vertical. rows: [y, side, front, back, cz, cx]. A row given twice makes a hard edge.
    loft(rows, { seg = 14, arc = null, square = 2, fold = null, cap = "", smooth = 1, thick = 0, back = null, flutter = null, tilt = 0, shade = null, ref = null } = {}) {
      if (rows.at(-1)[0] < rows[0][0]) rows = rows.slice().reverse();
      const n = arc ? Math.max(3, this.seg(seg)) : this.seg(seg, 6), from = arc ? arc[0] : Math.PI, to = arc ? arc[1] : 3 * Math.PI, R = rows.map((r) => [r[0], r[1], r[2] ?? r[1], r[3] ?? r[2] ?? r[1], r[4] ?? 0, r[5] ?? 0]), list = [];
      const sub = this.far ? 1 : smooth;
      for (let k = 0; k < R.length; k++) {
        list.push({ r: R[k], t: k / (R.length - 1) });
        if (k + 1 < R.length && sub > 1 && Math.abs(R[k][0] - R[k + 1][0]) + Math.abs(R[k][1] - R[k + 1][1]) > 1e-3) {
          const a = R[Math.max(0, k - 1)], b = R[k], c = R[k + 1], d = R[Math.min(R.length - 1, k + 2)];
          for (let s = 1; s < sub; s++) { const t = s / sub; list.push({ r: b.map((_, i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t)), t: (k + t) / (R.length - 1) }); }
        }
      }
      const pw = 2 / square, S = (v) => pw === 1 ? v : Math.sign(v) * Math.pow(Math.abs(v), pw);
      const spot = (th, { r, t }, o) => {
        const s = Math.sin(th), c = Math.cos(th), add = fold ? fold(th, t, r[0]) : 0;
        o.x = r[5] + Math.max(0, r[1] + add) * S(s), o.y = r[0] + (tilt ? tilt * c * r[2] : 0), o.z = r[4] + Math.max(0, (c > 0 ? r[2] : r[3]) + add) * S(c);
        if (fold) o.shade = 1 + knClamp(add * 0.05, -0.24, 0.1);
        shade && (o.shade *= shade(th, t, r[0])), flutter && (o.flutter = flutter(th, t));
      };
      // Runs between repeated rows are separate sheets, so their edge stays crisp
      let start = 0;
      for (let k = 1; k <= list.length; k++) {
        const cut = k === list.length || Math.abs(list[k].r[0] - list[k - 1].r[0]) + Math.abs(list[k].r[1] - list[k - 1].r[1]) + Math.abs(list[k].r[2] - list[k - 1].r[2]) + Math.abs(list[k].r[4] - list[k - 1].r[4]) < 1e-6;
        if (!cut) continue;
        const run = list.slice(start, k);
        start = k;
        run.length > 1 && this.grid(n, run.length - 1, (s, t, o, i, j) => spot(from + (to - from) * s, run[j], o), { thick, back, ref });
      }
      if (cap && !arc) for (const end of cap) {
        const top = end === "t", row = list[top ? list.length - 1 : 0], o = {};
        this.group++;
        const c = this.vert(row.r[5], row.r[0], row.r[4], 0, 0), b = this.P.length / 3;
        for (let i = 0; i <= n; i++) spot(from + (to - from) * i / n, row, o), this.vert(o.x, o.y, o.z, o.x, o.z);
        for (let i = 0; i < n; i++) top ? this.I.push(c, b + i, b + i + 1) : this.I.push(c, b + i + 1, b + i);
      }
      return this;
    }
    // A rounded bar along points. radii: number or [across, through] per point.
    tube(points, radii, { seg = 6, cap = "bt", up = null, hard = false, smooth = 1 } = {}) {
      const n = Math.max(3, this.mass ? Math.round(seg * 0.55) : this.far && seg > 5 ? Math.round(seg * 0.62) : seg), L = points.length, R = points.map((_, i) => { const r = Array.isArray(radii) ? radii[Math.min(i, radii.length - 1)] : radii; return Array.isArray(r) ? r : [r, r]; });
      const V = points.map((p) => new ie(...p)), side = new ie(), nor = new ie(), d = new ie(), rings = [];
      for (let i = 0; i < L; i++) {
        d.subVectors(V[Math.min(L - 1, i + 1)], V[Math.max(0, i - 1)]).normalize();
        if (i === 0) up ? nor.set(...up) : nor.set(0, 0, 1), Math.abs(nor.dot(d)) > 0.95 && nor.set(1, 0, 0);
        nor.addScaledVector(d, -nor.dot(d)).normalize(), side.crossVectors(d, nor).normalize();
        rings.push([V[i], side.clone(), nor.clone()]);
      }
      this.grid(n, L - 1, (s, t, o, i, j) => {
        const a = s * 2 * Math.PI, [p, x, z] = rings[j], [ra, rb] = R[j], c = -Math.sin(a) * ra, e = Math.cos(a) * rb;
        o.x = p.x + x.x * c + z.x * e, o.y = p.y + x.y * c + z.y * e, o.z = p.z + x.z * c + z.z * e;
      }, { flip: true });
      for (const end of cap) {
        const j = end === "t" ? L - 1 : 0, [p, x, z] = rings[j], [ra, rb] = R[j];
        if (ra < 0.05) continue;
        this.group++;
        const c = this.vert(p.x, p.y, p.z, 0, 0), b = this.P.length / 3;
        for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, u = -Math.sin(a) * ra, v = Math.cos(a) * rb; this.vert(p.x + x.x * u + z.x * v, p.y + x.y * u + z.y * v, p.z + x.z * u + z.z * v, u, v); }
        for (let i = 0; i < n; i++) end === "t" ? this.I.push(c, b + i + 1, b + i) : this.I.push(c, b + i, b + i + 1);
      }
      return this;
    }
    ball(x, y, z, rx, ry = rx, rz = rx, nu = 9, nv = 6, bump = null) {
      return this.grid(this.seg(nu), Math.max(3, this.seg(nv, 3)), (s, t, o) => { const a = s * 2 * Math.PI + Math.PI, b = (t - 0.5) * Math.PI, c = Math.cos(b), k = bump ? bump(a, t) : 1; o.x = x + rx * Math.sin(a) * c * k, o.y = y + ry * Math.sin(b) * k, o.z = z + rz * Math.cos(a) * c * k; });
    }
    box(x, y, z, w, h, d) {
      const a = w / 2, b = h / 2, c = d / 2, side = (f, l, k) => this.grid(1, 1, (s, t, o) => { f(s * 2 - 1, t * 2 - 1, o), o.x += x, o.y += y, o.z += z, o.u = s * l, o.v = t * k; });
      side((s, t, o) => { o.x = s * a, o.y = t * b, o.z = c; }, w, h), side((s, t, o) => { o.x = -s * a, o.y = t * b, o.z = -c; }, w, h), side((s, t, o) => { o.x = a, o.y = t * b, o.z = -s * c; }, d, h), side((s, t, o) => { o.x = -a, o.y = t * b, o.z = s * c; }, d, h), side((s, t, o) => { o.x = s * a, o.y = b, o.z = -t * c; }, w, d), side((s, t, o) => { o.x = s * a, o.y = -b, o.z = t * c; }, w, d);
      return this;
    }
    // A flat cut-out in the xy plane with two faces and an edge. bulge lifts the middle; map gives picture coordinates.
    slab(poly, z = 0, thick = 1, { map = null, bevel = 0, scale = 1 } = {}) {
      const p = poly.map(([a, b]) => new Pt(a * scale, b * scale)), cw = Rl.isClockWise(p), T = Rl.triangulateShape(p, []);
      for (const s of [1, -1]) {
        this.group++;
        const b = this.P.length / 3, h = z + s * thick / 2;
        p.forEach((v) => { const m = map ? map(v.x, v.y) : [v.x, v.y]; this.vert(v.x, v.y, h, m[0], m[1]); });
        for (const [i, j, k] of T) s > 0 ? this.I.push(b + i, b + j, b + k) : this.I.push(b + i, b + k, b + j);
      }
      for (let i = 0; i < p.length; i++) {
        this.group++;
        const a = p[i], c = p[(i + 1) % p.length], b = this.P.length / 3, l = a.distanceTo(c);
        this.vert(a.x, a.y, z + thick / 2, 0, 0), this.vert(c.x, c.y, z + thick / 2, l, 0), this.vert(c.x, c.y, z - thick / 2, l, thick), this.vert(a.x, a.y, z - thick / 2, 0, thick);
        cw ? this.I.push(b, b + 1, b + 2, b, b + 2, b + 3) : this.I.push(b, b + 2, b + 1, b, b + 3, b + 2);
      }
      return this;
    }
    // A blade along +y: ridge in the middle, edges at +-z, thickness along x. rows: [y, half width, half thickness, shift of the edge]
    // Seen from the height of the game a blade of true size is a hair: the far mesh carries a broader and thicker one
    blade(rows) {
      const wide = this.far ? 1.4 : 1.08, thick = this.far ? 2.4 : 1.4;
      for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) this.grid(1, rows.length - 1, (s, t, o, i, j) => {
        const [y, w, h, dz = 0] = rows[j], k = (i ? b : a) % 4;
        o.x = k === 0 ? h * thick : k === 2 ? -h * thick : 0, o.z = dz + (k === 1 ? -w : k === 3 ? w : 0) * wide, o.y = y;
      }, { flip: false });
      return this;
    }
    // Shelter from the sky, measured in a coarse grid of filled cells. body: also count a plain man standing there.
    shelter(body) {
      const S = 4.5, X = 44, Y = 66, Z = 72, x0 = -X * S / 2, y0 = -9, z0 = -Z * S / 2, cells = KnPen.cells ??= new Uint8Array(X * Y * Z), P = this.P, I = this.I;
      cells.fill(0);
      const mark = (x, y, z) => { const i = (x - x0) / S | 0, j = (y - y0) / S | 0, k = (z - z0) / S | 0; i >= 0 && i < X && j >= 0 && j < Y && k >= 0 && k < Z && (cells[i + X * (j + Y * k)] = 1); };
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, l = Math.max(Math.hypot(P[a] - P[b], P[a + 1] - P[b + 1], P[a + 2] - P[b + 2]), Math.hypot(P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2]), Math.hypot(P[a] - P[c], P[a + 1] - P[c + 1], P[a + 2] - P[c + 2])), n = Math.min(9, Math.ceil(l / S));
        for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = n ? i / n : 0, v = n ? j / n : 0, w = 1 - u - v; mark(P[a] * w + P[b] * u + P[c] * v, P[a + 1] * w + P[b + 1] * u + P[c + 1] * v, P[a + 2] * w + P[b + 2] * u + P[c + 2] * v); }
      }
      if (body) for (const [cx, cy, cz, rx, ry, rz] of body) for (let y = -ry; y <= ry; y += S) for (let x = -rx; x <= rx; x += S) for (let z = -rz; z <= rz; z += S) (x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2 < 1 && mark(cx + x, cy + y, cz + z);
      const D = KnPen.rays ??= (() => { const d = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) { const l = Math.hypot(x, y, z); d.push([x / l, y / l, z / l]); } return d; })();
      const N = this.N, reach = this.far ? [6.5, 13, 22] : [5.5, 10, 16, 25], out = new Float32Array(P.length / 3);
      for (let v = 0; v < out.length; v++) {
        const k = v * 3, nx = N[k], ny = N[k + 1], nz = N[k + 2], px = P[k] + nx * 3.4, py = P[k + 1] + ny * 3.4, pz = P[k + 2] + nz * 3.4;
        let sum = 0, lost = 0;
        for (const [dx, dy, dz] of D) {
          const c = dx * nx + dy * ny + dz * nz;
          if (c < 0.12) continue;
          const w = c * (0.7 + 0.55 * dy);
          sum += w;
          for (const r of reach) {
            const i = (px + dx * r - x0) / S | 0, j = (py + dy * r - y0) / S | 0, q = (pz + dz * r - z0) / S | 0;
            if (i >= 0 && i < X && j >= 0 && j < Y && q >= 0 && q < Z && cells[i + X * (j + Y * q)]) { lost += w * (1.12 - r / 32); break; }
          }
        }
        out[v] = sum ? knClamp(1 - 0.92 * lost / sum, 0.16, 1) : 1;
      }
      return out;
    }
    normals() {
      const P = this.P, I = this.I, n = P.length / 3, N = new Float32Array(n * 3);
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
        for (const k of [a, b, c]) N[k] += x, N[k + 1] += y, N[k + 2] += z;
      }
      // Seams of one sheet share their light
      const spots = new Map();
      for (let v = 0; v < n; v++) { const key = ((this.G[v] * 32768 + Math.round(P[v * 3] * 20) + 16384) * 32768 + Math.round(P[v * 3 + 1] * 20) + 8192) * 32768 + Math.round(P[v * 3 + 2] * 20) + 16384, g = spots.get(key); g ? g.push(v) : spots.set(key, [v]); }
      for (const g of spots.values()) if (g.length > 1) { let x = 0, y = 0, z = 0; for (const v of g) x += N[v * 3], y += N[v * 3 + 1], z += N[v * 3 + 2]; for (const v of g) N[v * 3] = x, N[v * 3 + 1] = y, N[v * 3 + 2] = z; }
      for (let v = 0; v < n; v++) { const k = v * 3, l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1; N[k] /= l, N[k + 1] /= l, N[k + 2] /= l; }
      return this.N = N;
    }
    geometry(body = null, shelter = true) {
      if (!this.P.length) this.vert(0, 0, 0, 0, 0), this.I.push(0, 0, 0);
      this.normals();
      const n = this.P.length / 3, ao = shelter ? this.shelter(body) : null, g = new li(), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), K = new Uint8Array(n * 4), X = new Uint8Array(n * 4);
      for (let v = 0; v < n; v++) {
        for (let j = 0; j < 3; j++) N[v * 4 + j] = Math.round(this.N[v * 3 + j] * 127), C[v * 4 + j] = Math.round(Math.sqrt(knClamp(this.C[v * 4 + j] / 1.6)) * 255);
        C[v * 4 + 3] = Math.round(this.C[v * 4 + 3] * 255);
        K[v * 4] = this.K[v * 4], K[v * 4 + 1] = this.K[v * 4 + 1], K[v * 4 + 2] = Math.round(knClamp(this.K[v * 4 + 2]) * 255), K[v * 4 + 3] = this.K[v * 4 + 3];
        X[v * 4] = Math.round(knClamp(this.X[v * 3] * (ao ? ao[v] : 1)) * 255), X[v * 4 + 1] = this.X[v * 3 + 1] < 0 ? 128 + Math.round(Math.min(0.49, -this.X[v * 3 + 1]) * 255) : Math.round(knClamp(this.X[v * 3 + 1], 0, 0.49) * 255), X[v * 4 + 2] = Math.round(knClamp(this.X[v * 3 + 2]) * 255);
      }
      return g.setAttribute("position", new un(new Float32Array(this.P), 3)), g.setAttribute("normal", new un(N, 4, true)), g.setAttribute("color", new un(C, 4, true)), g.setAttribute("uv", new un(new Float32Array(this.U), 2)), g.setAttribute("skin", new un(K, 4)), g.setAttribute("extra", new un(X, 4, true)), g.setIndex(new un(new Uint32Array(this.I), 1)), g;
    }
  };

  // The old pen still carves engines, elephants and loose things. Its shapes come out as the same kind of geometry.
  vr.prototype.geometry = function () {
    const V = this.vertices, B = this.base || [], n = B.length / 8, g = new li(), P = new Float32Array(V.slice(0, n * 3)), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), U = new Float32Array(n * 2), K = new Uint8Array(n * 4), X = new Uint8Array(n * 4), I = new Uint32Array(n), at = new Map();
    const spot = (v) => Math.round(V[v * 3] * 30) + "," + Math.round(V[v * 3 + 1] * 30) + "," + Math.round(V[v * 3 + 2] * 30);
    for (let v = 0; v < n; v++) { const k = spot(v), l = at.get(k); l ? l.push(v) : at.set(k, [v]); }
    for (let v = 0; v < n; v++) {
      const b = v * 8, x = B[b + 5], y = B[b + 6], z = B[b + 7];
      let sx = 0, sy = 0, sz = 0;
      for (const w of at.get(spot(v))) { const j = w * 8; x * B[j + 5] + y * B[j + 6] + z * B[j + 7] > 0.6 && (sx += B[j + 5], sy += B[j + 6], sz += B[j + 7]); }
      const l = Math.hypot(sx, sy, sz) || 1, t = v - v % 3, ax = Math.abs(B[t * 8 + 5]), ay = Math.abs(B[t * 8 + 6]), az = Math.abs(B[t * 8 + 7]), p = v * 3, r = B[b], q = B[b + 1], e = B[b + 2], team = this.dyed?.[v], metal = B[b + 3] > 0.5;
      N[v * 4] = Math.round(sx / l * 127), N[v * 4 + 1] = Math.round(sy / l * 127), N[v * 4 + 2] = Math.round(sz / l * 127);
      const wood = !team && !metal && r > q * 1.25 && q > e * 1.1 && r < 0.62;
      const c = team ? [1, 1, 1] : metal ? r > e * 2 ? [0.55, 0.36, 0.12] : [0.42, 0.42, 0.42] : wood ? [r * 0.72 + 0.02, q * 0.78 + 0.02, e * 0.8 + 0.02] : [r * 0.8, q * 0.77, e * 0.7];
      for (let j = 0; j < 3; j++) C[v * 4 + j] = Math.round(Math.sqrt(knClamp(c[j] / 1.6)) * 255);
      C[v * 4 + 3] = team ? 255 : 0;
      // Planks run along the longest side of the engine
      ay > ax && ay > az ? (U[v * 2] = V[p], U[v * 2 + 1] = V[p + 2]) : ax > az ? (U[v * 2] = V[p + 1], U[v * 2 + 1] = V[p + 2]) : (U[v * 2] = V[p + 1], U[v * 2 + 1] = V[p]);
      K[v * 4 + 3] = team ? knMat.wool : metal ? r > e * 2 ? knMat.brass : knMat.steel : wood ? knMat.wood : knMat.linen;
      X[v * 4] = Math.round(255 * knClamp(0.72 + 0.24 * sy / l)), X[v * 4 + 2] = 90, I[v] = v;
    }
    g.setAttribute("position", new un(P, 3)), g.setAttribute("normal", new un(N, 4, true)), g.setAttribute("color", new un(C, 4, true)), g.setAttribute("uv", new un(U, 2)), g.setAttribute("skin", new un(K, 4)), g.setAttribute("extra", new un(X, 4, true)), g.setIndex(new un(I, 1));
    return this.splitAt && (g.userData.splitAt = this.splitAt), this.missileAt && (g.userData.missileAt = this.missileAt), g.computeBoundingSphere(), g;
  };
  {
    const tri = vr.prototype.tri;
    vr.prototype.tri = function (dye, a, b, c) {
      const n = (this.base?.length || 0) / 8;
      tri.call(this, dye, a, b, c);
      if (typeof dye === "string") for (let i = 0; i < 3; i++) (this.dyed ??= [])[n + i] = true;
    };
  }
