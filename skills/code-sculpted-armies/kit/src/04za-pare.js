  // ===== A paring knife for finished shapes =====
  // A close-up of a man has some nine thousand triangles. Many lie flat beside each other, and at the distance where one
  // watches a fight a pixel is wider than most of them. knPare takes corners away one after the other, always the one that
  // moves the surface least (quadric error, half-edge collapse), until the next would move it by more than tol centimetres.
  // No corner is moved or made: each one left keeps its own place, light, bones and picture coordinates, so the figure
  // bends, shines and folds as before. Seams close up on both sides at once, free edges keep their line, joints keep their
  // rings, and cloth that waves or lies on a limb keeps enough corners for it.
  var knPareStat = { ms: 0, from: 0, to: 0 };
  function knPare(g, tol) {
    const t0_ = performance.now(), A = g.attributes, P = A.position.array, K = A.skin.array, X = A.extra.array, C = A.color.array, src = g.index.array, n = P.length / 3, sight = tol * tol * 11 / 65025;
    // Corners at the same place are one spot, whatever sheet they belong to
    let size = 64; while (size < n * 2) size *= 2;
    const hash = new Int32Array(size).fill(-1), spot = new Int32Array(n);
    for (let v = 0; v < n; v++) {
      const x = Math.round(P[v * 3] * 50), y = Math.round(P[v * 3 + 1] * 50), z = Math.round(P[v * 3 + 2] * 50);
      let h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & size - 1;
      for (;;) {
        const o = hash[h];
        if (o < 0) { hash[h] = v, spot[v] = v; break; }
        if (Math.round(P[o * 3] * 50) === x && Math.round(P[o * 3 + 1] * 50) === y && Math.round(P[o * 3 + 2] * 50) === z) { spot[v] = o; break; }
        h = h + 1 & size - 1;
      }
    }
    let I = new Uint32Array(src.length), m = 0;
    for (let t = 0; t < src.length; t += 3) { const a = src[t], b = src[t + 1], c = src[t + 2]; spot[a] !== spot[b] && spot[b] !== spot[c] && spot[a] !== spot[c] && (I[m] = a, I[m + 1] = b, I[m + 2] = c, m += 3); }
    // Quadrics: the sum of the squared distances to the planes that met at this spot, weighted by their area
    const Q = new Float64Array(n * 11), worn = new Float32Array(n);
    const plane = (v, a, b, c, d, w) => { const q = v * 11; Q[q] += a * a * w, Q[q + 1] += b * b * w, Q[q + 2] += c * c * w, Q[q + 3] += a * b * w, Q[q + 4] += a * c * w, Q[q + 5] += b * c * w, Q[q + 6] += a * d * w, Q[q + 7] += b * d * w, Q[q + 8] += c * d * w, Q[q + 9] += d * d * w, Q[q + 10] += w; };
    const first = new Int32Array(n + 1), list = new Int32Array(m), chain = () => {
      first.fill(0);
      for (let i = 0; i < m; i++) first[spot[I[i]] + 1]++;
      for (let v = 0; v < n; v++) first[v + 1] += first[v];
      const at = first.slice();
      for (let i = 0; i < m; i++) list[at[spot[I[i]]]++] = i / 3 | 0;
    };
    chain();
    for (let t = 0; t < m; t += 3) {
      const s = [spot[I[t]], spot[I[t + 1]], spot[I[t + 2]]], a = s[0] * 3, b = s[1] * 3, c = s[2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
      let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      const l = Math.hypot(x, y, z) || 1e-9; x /= l, y /= l, z /= l;
      for (const v of s) plane(v, x, y, z, -(x * P[a] + y * P[a + 1] + z * P[a + 2]), l);
      // An edge with nobody on the other side is an outline: a second plane stands on it
      for (let e = 0; e < 3; e++) {
        const p = s[e], q = s[(e + 1) % 3]; let mates = 0;
        for (let k = first[p]; k < first[p + 1]; k++) { const r = list[k] * 3; (spot[I[r]] === q || spot[I[r + 1]] === q || spot[I[r + 2]] === q) && mates++; }
        if (mates !== 1) continue;
        const ex = P[q * 3] - P[p * 3], ey = P[q * 3 + 1] - P[p * 3 + 1], ez = P[q * 3 + 2] - P[p * 3 + 2], h = Math.hypot(ex, ey, ez) || 1e-9, i = (ey * z - ez * y) / h, j = (ez * x - ex * z) / h, k = (ex * y - ey * x) / h, d = -(i * P[p * 3] + j * P[p * 3 + 1] + k * P[p * 3 + 2]);
        plane(p, i, j, k, d, h * h * 3), plane(q, i, j, k, d, h * h * 3);
      }
    }
    const far2 = (u, v) => { // squared distance of place v to the planes of u and v, in square centimetres
      const q = u * 11, r = v * 11, x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
      return Math.abs((Q[q] + Q[r]) * x * x + (Q[q + 1] + Q[r + 1]) * y * y + (Q[q + 2] + Q[r + 2]) * z * z + 2 * ((Q[q + 3] + Q[r + 3]) * x * y + (Q[q + 4] + Q[r + 4]) * x * z + (Q[q + 5] + Q[r + 5]) * y * z + (Q[q + 6] + Q[r + 6]) * x + (Q[q + 7] + Q[r + 7]) * y + (Q[q + 8] + Q[r + 8]) * z) + Q[q + 9] + Q[r + 9]) / (Q[q + 10] || 1e-9);
    };
    // A strap, a ring or a lace is thin: what is little for a coat would swallow it. So each part has its own limit, half of its
    // girth, told by its skin and its length
    const root = new Int32Array(n), lims = new Float32Array(n), box = new Float32Array(n * 7);
    for (let v = 0; v < n; v++) root[v] = v, box[v * 7] = box[v * 7 + 1] = box[v * 7 + 2] = 1e9, box[v * 7 + 3] = box[v * 7 + 4] = box[v * 7 + 5] = -1e9;
    const top = (v) => { while (root[v] !== v) v = root[v] = root[root[v]]; return v; };
    for (let t = 0; t < m; t += 3) { const a = top(spot[I[t]]), b = top(spot[I[t + 1]]); a !== b && (root[a] = b); const c = top(spot[I[t + 2]]), d = top(b); c !== d && (root[c] = d); }
    for (let i = 0; i < m; i++) { const s = spot[I[i]], b = top(s) * 7; for (let j = 0; j < 3; j++) box[b + j] = Math.min(box[b + j], P[s * 3 + j]), box[b + 3 + j] = Math.max(box[b + 3 + j], P[s * 3 + j]); }
    for (let t = 0; t < m; t += 3) {
      const a = spot[I[t]] * 3, b = spot[I[t + 1]] * 3, c = spot[I[t + 2]] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
      box[top(a / 3) * 7 + 6] += Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
    }
    for (let v = 0; v < n; v++) if (root[v] === v) { const b = v * 7, long = Math.hypot(box[b + 3] - box[b], box[b + 4] - box[b + 1], box[b + 5] - box[b + 2]) || 1; lims[v] = Math.min(tol, 0.5 * box[b + 6] / (Math.PI * long)) ** 2; }
    const part = new Int32Array(n); for (let v = 0; v < n; v++) part[v] = top(v);
    // How differently two corners hang on the bones, and how differently they are lit and dyed, told in centimetres
    const share = (v, b) => { const k = v * 4, w = K[k + 2] / 255; return (K[k] === b ? 1 - w : 0) + (K[k + 1] === b ? w : 0); };
    const apart = (u, v) => {
      const a = u * 4, b = v * 4;
      if (K[a + 3] !== K[b + 3]) return 99;
      let s = 0;
      if (K[a] !== K[b] || K[a + 1] !== K[b + 1] || K[a + 2] !== K[b + 2]) s = 1 - Math.min(share(u, K[a]), share(v, K[a])) - (K[a + 1] !== K[a] ? Math.min(share(u, K[a + 1]), share(v, K[a + 1])) : 0);
      const l = X[a] - X[b], r = C[a] - C[b], e = C[a + 1] - C[b + 1], h = C[a + 2] - C[b + 2], d = C[a + 3] - C[b + 3];
      return s * s * 9 + (l * l * 0.81 + (r * r + e * e + h * h + d * d) * 5.76) * sight;
    };
    const loose = (v) => { const k = v * 4, a = K[k], b = K[k + 1]; return X[k + 1] > 1 || a > 16 && a < 21 || K[k + 2] > 1 && b > 16 && b < 21; };
    const go = new Int32Array(n), busy = new Uint8Array(n), from = new Int32Array(8), into = new Int32Array(8);
    // Where the corners of spot u go when it moves to spot v. 0: one of them has no partner there
    const U = new Int32Array(m), V = new Int32Array(m), order = new Int32Array(m), key = new Uint16Array(m), bin = new Int32Array(1026);
    const pairs = (u, v) => {
      let c = 0;
      for (let k = first[u]; k < first[u + 1]; k++) {
        const t = list[k] * 3; let a = -1, b = -1;
        for (let j = 0; j < 3; j++) { const w = I[t + j], s = spot[w]; s === u ? a = w : s === v && (b = w); }
        let i = 0; while (i < c && from[i] !== a) i++;
        if (i === c) { if (c === 8) return 0; from[c] = a, into[c++] = -1; }
        b >= 0 && into[i] < 0 && (into[i] = b);
      }
      for (let i = 0; i < c; i++) if (into[i] < 0) return 0;
      return c;
    };
    // Would a triangle turn over, or a loose piece of cloth lose the corners it waves with? The neighbours may have moved already
    const folds = (u, v) => {
      const X_ = P[v * 3], Y_ = P[v * 3 + 1], Z_ = P[v * 3 + 2], x0 = P[u * 3], y0 = P[u * 3 + 1], z0 = P[u * 3 + 2], soft = loose(u);
      for (let k = first[u]; k < first[u + 1]; k++) {
        const t = list[k] * 3, p = spot[go[I[t]]], q = spot[go[I[t + 1]]], r = spot[go[I[t + 2]]];
        if (p === v || q === v || r === v || p === q || q === r || p === r) continue;
        const [b, c] = p === u ? [q, r] : q === u ? [r, p] : [p, q], bx = P[b * 3], by = P[b * 3 + 1], bz = P[b * 3 + 2], cx = P[c * 3], cy = P[c * 3 + 1], cz = P[c * 3 + 2];
        const ex = cx - bx, ey = cy - by, ez = cz - bz, ax = x0 - bx, ay = y0 - by, az = z0 - bz, dx = X_ - bx, dy = Y_ - by, dz = Z_ - bz;
        const nx = ey * az - ez * ay, ny = ez * ax - ex * az, nz = ex * ay - ey * ax, mx = ey * dz - ez * dy, my = ez * dx - ex * dz, mz = ex * dy - ey * dx;
        if (nx * mx + ny * my + nz * mz <= 0.3 * Math.sqrt((nx * nx + ny * ny + nz * nz) * (mx * mx + my * my + mz * mz))) return true;
        if (soft && (dx * dx + dy * dy + dz * dz > 80 || (X_ - cx) ** 2 + (Y_ - cy) ** 2 + (Z_ - cz) ** 2 > 80)) return true;
      }
      return false;
    };
    let E = new Float64Array(m);
    for (let round = 0; round < 14; round++) {
      let c = 0;
      for (let t = 0; t < m; t += 3) for (let e = 0; e < 3; e++) {
        const i = I[t + e], j = I[t + (e + 1) % 3], a = spot[i], b = spot[j];
        // Each edge is seen from both of its triangles; an outline only once, and then both ways are tried
        const lim = lims[part[a]], s = apart(i, j);
        if (s > lim) continue;
        const x = far2(a, b) + worn[a], y = far2(b, a) + worn[b], best = Math.min(x, y) + s;
        if (best > lim) continue;
        E[c] = best / lim, x <= y ? (U[c] = a, V[c] = b) : (U[c] = b, V[c] = a), c++;
      }
      if (!c) break;
      // Order without comparing: the error says in which of a thousand drawers a pair lies
      bin.fill(0);
      for (let i = 0; i < c; i++) bin[(key[i] = Math.min(1023, Math.sqrt(E[i]) * 1023 | 0)) + 1]++;
      for (let i = 0; i < 1025; i++) bin[i + 1] += bin[i];
      for (let i = 0; i < c; i++) order[bin[key[i]]++] = i;
      for (let v = 0; v < n; v++) go[v] = v;
      busy.fill(0);
      let done = 0;
      for (let q = 0; q < c; q++) {
        const i = order[q], u = U[i], v = V[i];
        if (busy[u] || busy[v]) continue;
        const k = pairs(u, v);
        if (!k || folds(u, v)) continue;
        let s = 0; for (let j = 0; j < k; j++) s = Math.max(s, apart(from[j], into[j]));
        const lim = lims[part[u]];
        if (E[i] * lim + s > lim * 1.5) continue;
        for (let j = 0; j < k; j++) go[from[j]] = into[j];
        for (let j = 0; j < 11; j++) Q[v * 11 + j] += Q[u * 11 + j];
        worn[v] = Math.max(worn[v], worn[u] + s), done++, busy[u] = busy[v] = 1;
      }
      if (!done) break;
      let w = 0;
      for (let t = 0; t < m; t += 3) { const a = go[I[t]], b = go[I[t + 1]], d = go[I[t + 2]]; spot[a] !== spot[b] && spot[b] !== spot[d] && spot[a] !== spot[d] && (I[w] = a, I[w + 1] = b, I[w + 2] = d, w += 3); }
      const less = m - w; m = w, chain();
      if (less < m * 0.012) break;
    }
    // What is left, in the order in which the triangles ask for it: the card reads it faster
    const at = new Int32Array(n).fill(-1), keep = []; const J = new Uint32Array(m || 3);
    for (let i = 0; i < m; i++) { const v = I[i]; at[v] < 0 && (at[v] = keep.length, keep.push(v)), J[i] = at[v]; }
    keep.length || keep.push(0);
    const out = new li();
    for (const name in A) { const a = A[name], k = a.itemSize, array = new a.array.constructor(keep.length * k); for (let i = 0; i < keep.length; i++) for (let j = 0; j < k; j++) array[i * k + j] = a.array[keep[i] * k + j]; out.setAttribute(name, new un(array, k, a.normalized)); }
    out.setIndex(new un(J, 1)), out.userData = { ...g.userData };
    knPareStat.ms += performance.now() - t0_, knPareStat.from += src.length / 3, knPareStat.to += m / 3;
    return out;
  }
